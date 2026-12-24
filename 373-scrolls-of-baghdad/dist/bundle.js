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

  // ../tmp/pf-build-phaser-shim-YTNqgk/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-YTNqgk/phaser-global-shim.cjs"(exports, module) {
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
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "scrolls_of_baghdad_muted",
        defaultSfxMinGapMs: 65
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_baghdad.mp3",
        parchment: "assets/audio/sfx_parchment.wav",
        quill: "assets/audio/sfx_quill.wav",
        complete: "assets/audio/sfx_complete.wav",
        breakthrough: "assets/audio/sfx_breakthrough.wav",
        alert: "assets/audio/sfx_alert.wav",
        press: "assets/audio/sfx_press.wav",
        click: "assets/audio/sfx_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 900 });
      }
    }
    play(key, opts) {
      this.audio.playSfx(key, opts);
    }
    toggleMute() {
      const next = this.audio.toggleMute();
      return next;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/HallScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var TRADITIONS = ["greek", "indian", "persian", "arab"];
  var TRADITION_META = {
    greek: {
      id: "greek",
      label: "Greek",
      deskName: "Greek Arch",
      scholarTitle: "Optics & Geometry Scholar",
      specialty: "Optics & Geometry",
      spriteKey: "scholar_greek",
      colorHex: "#2f6fc4",
      colorInt: 3108804,
      accentInt: 8174079,
      scrollTitles: [
        { title: "Treatise on Light Rays", topic: "Optics" },
        { title: "Elements of Geometry", topic: "Geometry" },
        { title: "Mirrors & Refraction", topic: "Optics" },
        { title: "Spherical Harmonies", topic: "Astronomy" }
      ]
    },
    indian: {
      id: "indian",
      label: "Indian",
      deskName: "Indian Arch",
      scholarTitle: "Numerals & Calculation Scholar",
      specialty: "Hindu-Arabic Numerals",
      spriteKey: "scholar_indian",
      colorHex: "#d49626",
      colorInt: 13932070,
      accentInt: 16769162,
      scrollTitles: [
        { title: "Scroll of Positional Zero", topic: "Numerals" },
        { title: "Decimal Place-Value", topic: "Arithmetic" },
        { title: "Astronomical Sine Tables", topic: "Trigonometry" },
        { title: "Herbal Compounding", topic: "Botany" }
      ]
    },
    persian: {
      id: "persian",
      label: "Persian",
      deskName: "Persian Arch",
      scholarTitle: "Astronomy & Medicine Scholar",
      specialty: "Astronomy & Medicine",
      spriteKey: "scholar_persian",
      colorHex: "#1f8a70",
      colorInt: 2067056,
      accentInt: 7401678,
      scrollTitles: [
        { title: "Royal Star Catalog", topic: "Astronomy" },
        { title: "Clinical Remedies", topic: "Medicine" },
        { title: "Distillation & Elixirs", topic: "Pharmacy" },
        { title: "Planetary Orbits", topic: "Astronomy" }
      ]
    },
    arab: {
      id: "arab",
      label: "Arab",
      deskName: "Arab Arch",
      scholarTitle: "Algebra & Synthesis Scholar",
      specialty: "Algebra & Synthesis",
      spriteKey: "scholar_arab",
      colorHex: "#b83a44",
      colorInt: 12073540,
      accentInt: 16749725,
      scrollTitles: [
        { title: "Balancing Equations", topic: "Algebra" },
        { title: "Experimental Optics", topic: "Method" },
        { title: "Bimaristan Ward Guide", topic: "Hospitals" },
        { title: "Geographic Atlas", topic: "Synthesis" }
      ]
    }
  };
  var BREAKTHROUGHS = [
    {
      id: "decimal_system",
      title: "Hindu-Arabic Decimal System",
      traditions: ["indian", "arab"],
      eraNote: "Fusing Indian zero & place-value numerals with Arabic mathematical treatises.",
      networkImpact: "Spread across Abbasid trade routes to C\xF3rdoba and Mediterranean Europe.",
      bonusLabel: "+20% Knowledge from every translation",
      bonusType: "knowledge"
    },
    {
      id: "algebra_foundations",
      title: "Al-Jabr (Foundations of Algebra)",
      traditions: ["arab", "greek"],
      eraNote: "Uniting geometric proofs with systematic equation balancing.",
      networkImpact: "Established algebra as an independent branch of mathematics.",
      bonusLabel: "+20% faster translation speed at all desks",
      bonusType: "speed"
    },
    {
      id: "camera_obscura",
      title: "Camera Obscura & Optics",
      traditions: ["greek", "arab"],
      eraNote: "Testing Greek light-ray theories through darkened-chamber experiments.",
      networkImpact: "Proved vision occurs when light enters the eye, pioneering scientific testing.",
      bonusLabel: "Scholars tire 22% more slowly",
      bonusType: "stamina"
    },
    {
      id: "clinical_medicine",
      title: "Clinical Hospital Medicine",
      traditions: ["persian", "arab"],
      eraNote: "Combining Persian medical lore with organized Baghdad teaching hospitals.",
      networkImpact: "Standardized clinical diagnosis, quarantine, and medical encyclopedias.",
      bonusLabel: "Resolving debates grants double stamina",
      bonusType: "debate"
    },
    {
      id: "planispheric_astrolabe",
      title: "Planispheric Astrolabe",
      traditions: ["greek", "persian"],
      eraNote: "Merging spherical geometry with Persian star catalogs in engraved brass.",
      networkImpact: "Guided navigators and astronomers from Baghdad to Al-Andalus.",
      bonusLabel: "Paper Mill yields +2 extra sheets per press",
      bonusType: "paper"
    },
    {
      id: "botanical_pharmacopoeia",
      title: "Botanical Pharmacopoeia",
      traditions: ["indian", "persian"],
      eraNote: "Cataloging medicinal herbs and distillation methods across Asia.",
      networkImpact: "Created the first licensed pharmacies and standardized drug dosages.",
      bonusLabel: "Gathering cotton rags yields +1 extra rag",
      bonusType: "rag"
    }
  ];
  var DEBATE_PROMPTS = [
    {
      id: "deb_zero",
      tradition: "indian",
      question: 'Scholars debate how to render the Sanskrit symbol for emptiness ("shunya"):',
      options: [
        'Translate as "sifr" (zero) to preserve positional place-value',
        "Omit the symbol and leave a blank space in tables"
      ],
      bestIndex: 0,
      explanation: 'Naming zero "sifr" preserved exact place-value arithmetic across Baghdad and Europe.'
    },
    {
      id: "deb_optics",
      tradition: "greek",
      question: "Translators argue over how light travels in a Greek optics scroll:",
      options: [
        "Test with a pinhole beam to verify straight-line light rays",
        "Copy the older theory that eyes shoot out invisible rays"
      ],
      bestIndex: 0,
      explanation: "Baghdad scholars tested Greek texts experimentally instead of copying errors blindly."
    },
    {
      id: "deb_algebra",
      tradition: "arab",
      question: "How should we title the method of restoring negative terms across an equation?",
      options: [
        'Use "al-jabr" (restoration) paired with "al-muqabala" (balancing)',
        "List every arithmetic example separately without general rules"
      ],
      bestIndex: 0,
      explanation: 'General rules for balancing equations gave the world the word "algebra".'
    },
    {
      id: "deb_medicine",
      tradition: "persian",
      question: "Physicians debate organizing a Persian clinical compendium:",
      options: [
        "Group symptoms, remedies, and clinical observations systematically",
        "Keep remedies unindexed as oral notes for senior healers"
      ],
      bestIndex: 0,
      explanation: "Systematic medical encyclopedias became standard textbooks for centuries."
    },
    {
      id: "deb_stars",
      tradition: "persian",
      question: "Astronomers notice a slight shift in older Persian star tables:",
      options: [
        "Re-measure star altitudes from the Baghdad observatory courtyard",
        "Keep the outdated coordinates unchanged to finish faster"
      ],
      bestIndex: 0,
      explanation: "Fresh observations refined planetary tables and navigation across the Islamic world."
    },
    {
      id: "deb_geometry",
      tradition: "greek",
      question: "Two scribes disagree on a Greek term for curved mirror focus:",
      options: [
        "Add a labeled geometric diagram alongside the Arabic definition",
        "Leave the Greek word untranslated in the margin"
      ],
      bestIndex: 0,
      explanation: "Clear diagrams and precise Arabic terminology made texts accessible to new students."
    }
  ];
  var VISITING_QUESTIONS = [
    {
      id: "vis_paper",
      visitorOrigin: "Visiting Envoy from Samarkand",
      question: "Why did Samarkand rag-paper revolutionize scholarship at the House of Wisdom?",
      choices: [
        "It was far more affordable and abundant than parchment or papyrus, scaling book copying.",
        "It could only be written on with gold leaf during winter.",
        "It replaced the need for translators altogether."
      ],
      correctIndex: 0,
      insight: "Rag-paper mills turned Baghdad and C\xF3rdoba into booming centers of libraries and books."
    },
    {
      id: "vis_numerals",
      visitorOrigin: "Visiting Mathematician from C\xF3rdoba",
      question: "What key advantage did Hindu-Arabic numerals bring to Abbasid merchants and scientists?",
      choices: [
        "Place-value notation with zero made complex calculations much faster and clearer.",
        "They used only symbols for tens and hundreds without smaller digits.",
        "They were carved exclusively into heavy marble tablets."
      ],
      correctIndex: 0,
      insight: "Positional notation with zero transformed accounting, astronomy, and algebra."
    },
    {
      id: "vis_optics",
      visitorOrigin: "Visiting Scholar from Cairo",
      question: "How did Golden Age optics scholars advance beyond earlier Greek light theories?",
      choices: [
        "They ran controlled experiments with darkened chambers and lenses to test hypotheses.",
        "They relied purely on poetry to describe sunlight.",
        "They banned the use of glass lenses in courtyards."
      ],
      correctIndex: 0,
      insight: "Controlled observation and repeatable experiments helped lay foundations for the scientific method."
    },
    {
      id: "vis_hospitals",
      visitorOrigin: "Visiting Physician from Damascus",
      question: "What made medieval Baghdad\u2019s bimaristans (hospitals) remarkable for their era?",
      choices: [
        "They offered specialized wards, medical training, pharmacies, and care for all citizens.",
        "They admitted only royal astronomers.",
        "They avoided recording patient case histories."
      ],
      correctIndex: 0,
      insight: "Bimaristans combined compassionate clinical care with formal medical education and licensing."
    },
    {
      id: "vis_exchange",
      visitorOrigin: "Visiting Librarian from Al-Andalus",
      question: "How did the House of Wisdom foster breakthroughs across cultures?",
      choices: [
        "By translating Greek, Indian, and Persian works into Arabic and synthesizing new ideas.",
        "By isolating each region\u2019s manuscripts in locked vaults.",
        "By discarding foreign texts after reading them once."
      ],
      correctIndex: 0,
      insight: "Cross-cultural exchange preserved ancient wisdom and sparked original medieval science."
    }
  ];
  var COURTYARD_EXPERIMENTS = [
    {
      id: "exp_optics",
      title: "Camera Obscura Pinhole Test",
      discipline: "Courtyard Optics Workshop",
      instruction: "Stop the moving beam inside the golden lens aperture to verify straight-line light refraction.",
      rewardText: "+45 Knowledge & 20s Inspired Speed Boost!"
    },
    {
      id: "exp_astrolabe",
      title: "Brass Astrolabe Sighting",
      discipline: "Courtyard Observatory",
      instruction: "Align the moving alidade pointer inside the golden meridian arc to calibrate star tables.",
      rewardText: "+45 Knowledge & 20s Inspired Speed Boost!"
    },
    {
      id: "exp_distill",
      title: "Alembic Herbal Distillation",
      discipline: "Courtyard Apothecary",
      instruction: "Stabilize the heat gauge inside the golden boiling band to verify a clinical tincture.",
      rewardText: "+45 Knowledge & 20s Inspired Speed Boost!"
    }
  ];
  var PACT_COSTS = [60, 120, 200];
  var PAPER_PER_TRANSLATION = 2;
  var RAGS_PER_PRESS = 2;
  var BASE_PAPER_PER_PRESS = 6;

  // src/scenes/HallScene.ts
  var HallScene = class extends import_phaser.default.Scene {
    sim;
    sfx;
    cb;
    bgImage;
    dryOverlay;
    tetherGfx;
    deskVisuals = {};
    archivePanel;
    archiveBg;
    archiveTitle;
    scrollCards = [];
    astrolabeContainer;
    astrolabeAura;
    astrolabeSprite;
    astrolabeBadge;
    astrolabeBadgeText;
    courtyardBtn;
    courtyardBtnLabel;
    visitorBtn;
    millContainer;
    millSprite;
    millLabel;
    pressBtn;
    pressBtnLabel;
    millModalBtn;
    selectedScrollId = null;
    draggingScrollId = null;
    dragPointerPos = { x: 0, y: 0 };
    animTime = 0;
    dustParticles = [];
    resizeHandler;
    constructor() {
      super({ key: "HallScene" });
    }
    configure(sim, sfx, cb) {
      this.sim = sim;
      this.sfx = sfx;
      this.cb = cb;
    }
    preload() {
      this.load.image("hall_bg", "assets/backgrounds/hall_bg.png");
      this.load.image("scholar_greek", "assets/sprites/scholar_greek.png");
      this.load.image("scholar_indian", "assets/sprites/scholar_indian.png");
      this.load.image("scholar_persian", "assets/sprites/scholar_persian.png");
      this.load.image("scholar_arab", "assets/sprites/scholar_arab.png");
      this.load.image("paper_mill", "assets/sprites/paper_mill.png");
      this.load.image("astrolabe_pedestal", "assets/sprites/astrolabe_pedestal.png");
      this.load.image("scroll_icon", "assets/sprites/scroll_icon.png");
    }
    create() {
      this.selectedScrollId = null;
      this.draggingScrollId = null;
      this.scrollCards = [];
      this.dustParticles = [];
      this.bgImage = this.add.image(0, 0, "hall_bg").setOrigin(0.5, 0.5).setDepth(0);
      for (let i = 0; i < 18; i++) {
        const c = this.add.circle(
          import_phaser.default.Math.Between(40, Math.max(80, this.scale.width - 40)),
          import_phaser.default.Math.Between(60, Math.max(120, this.scale.height - 60)),
          import_phaser.default.Math.FloatBetween(1.8, 3.6),
          16770723,
          import_phaser.default.Math.FloatBetween(0.18, 0.45)
        ).setDepth(2);
        this.dustParticles.push({
          circle: c,
          vx: import_phaser.default.Math.FloatBetween(-5, 9),
          vy: import_phaser.default.Math.FloatBetween(-6, -14),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.dryOverlay = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 14252587, 0).setOrigin(0, 0).setDepth(3);
      this.buildDesks();
      this.buildArchivePanel();
      this.buildAstrolabeStation();
      this.buildPaperMillStation();
      this.tetherGfx = this.add.graphics().setDepth(30);
      this.input.on("pointermove", (pointer) => {
        this.dragPointerPos.x = pointer.x;
        this.dragPointerPos.y = pointer.y;
      });
      this.input.on("pointerup", (pointer) => {
        if (this.draggingScrollId) {
          this.finishScrollDrag(pointer.x, pointer.y);
        }
      });
      this.bindSimEvents();
      this.layoutAll(this.scale.width, this.scale.height);
      this.rebuildScrollCards();
      this.resizeHandler = (gameSize) => {
        this.layoutAll(gameSize.width, gameSize.height);
        this.rebuildScrollCards();
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        this.unbindSimEvents();
      });
    }
    simListeners = [];
    onSim(event, fn) {
      this.sim.on(event, fn);
      this.simListeners.push({ event, fn });
    }
    unbindSimEvents() {
      for (const l of this.simListeners) {
        this.sim.off(l.event, l.fn);
      }
      this.simListeners = [];
    }
    bindSimEvents() {
      this.unbindSimEvents();
      this.onSim("scrollArrived", () => {
        this.rebuildScrollCards();
      });
      this.onSim("manuscriptAssigned", ({ deskTradition }) => {
        this.sfx.play("quill", { jitter: 0.08 });
        this.rebuildScrollCards();
        const dv = this.deskVisuals[deskTradition];
        if (dv) {
          this.spawnGoldBurst(dv.container.x, dv.container.y - 50, TRADITION_META[deskTradition].accentInt, 10);
        }
      });
      this.onSim(
        "translationCompleted",
        ({ deskTradition, earned, smudged }) => {
          this.sfx.play("complete");
          const dv = this.deskVisuals[deskTradition];
          if (dv) {
            this.spawnGoldBurst(dv.container.x, dv.container.y - 60, smudged ? 16032353 : 16769162, 18);
            this.spawnFloatingText(
              dv.container.x,
              dv.container.y - 90,
              smudged ? `+${earned} KP (Smudged)` : `+${earned} KP \u2022 +1 Codex!`,
              smudged ? "#f4a261" : "#ffe08a"
            );
          }
        }
      );
      this.onSim("debateStarted", ({ deskTradition }) => {
        this.sfx.play("alert");
        const dv = this.deskVisuals[deskTradition];
        if (dv) {
          this.spawnFloatingText(dv.container.x, dv.container.y - 110, "Scholarly Debate!", "#ffb74d");
        }
      });
      this.onSim("debateResolved", ({ deskTradition, bonusKnowledge }) => {
        this.sfx.play("complete");
        const dv = this.deskVisuals[deskTradition];
        if (dv) {
          this.spawnGoldBurst(dv.container.x, dv.container.y - 65, 3388845, 14);
          this.spawnFloatingText(dv.container.x, dv.container.y - 95, `+${bonusKnowledge} KP \u2022 Restored!`, "#70f0ce");
        }
      });
      this.onSim("paperPressed", ({ gained }) => {
        this.sfx.play("press");
        if (this.millContainer) {
          this.spawnGoldBurst(this.millContainer.x, this.millContainer.y - 55, 16248534, 12);
          this.spawnFloatingText(this.millContainer.x, this.millContainer.y - 95, `+${gained} Paper!`, "#f7eed6");
        }
      });
      this.onSim("pactDelivered", ({ delivered }) => {
        if (this.millContainer) {
          this.spawnFloatingText(this.millContainer.x, this.millContainer.y - 115, `Pact: +${delivered} Paper`, "#a8e0dc");
        }
      });
      this.onSim("breakthroughUnlocked", (def) => {
        this.sfx.play("breakthrough");
        if (this.astrolabeContainer) {
          this.spawnGoldBurst(this.astrolabeContainer.x, this.astrolabeContainer.y - 65, 16769162, 32);
          this.spawnFloatingText(this.astrolabeContainer.x, this.astrolabeContainer.y - 115, `Breakthrough: ${def.title}!`, "#ffe08a");
        }
      });
      this.onSim("visitorArrived", () => {
        this.sfx.play("alert", { rate: 1.15 });
        if (this.astrolabeContainer) {
          this.spawnFloatingText(this.astrolabeContainer.x, this.astrolabeContainer.y - 105, "Visiting Scholar Arrived!", "#ffe08a");
        }
      });
      this.onSim("stateChanged", () => {
        this.rebuildScrollCards();
      });
    }
    buildDesks() {
      for (const t of TRADITIONS) {
        const meta = TRADITION_META[t];
        const container = this.add.container(0, 0).setDepth(10);
        const archGlow = this.add.graphics();
        const sprite = this.add.image(0, 0, meta.spriteKey).setOrigin(0.5, 0.96);
        const hitZone = this.add.zone(0, -60, 145, 165).setInteractive({ useHandCursor: true });
        hitZone.on("pointerdown", () => {
          this.sfx.unlockAndStartBgm();
          const desk = this.sim.desks[t];
          if (desk.debate) {
            this.sfx.play("click");
            this.cb.onOpenDebate(t);
            return;
          }
          if (this.selectedScrollId) {
            const res = this.sim.assignManuscript(this.selectedScrollId, t);
            if (res.ok) {
              this.selectedScrollId = null;
            } else if (res.reason) {
              this.sfx.play("alert", { volume: 0.45 });
              this.cb.onToast(res.reason);
            }
          } else if (desk.waitingForPaper) {
            this.cb.onOpenPaperMill();
          }
        });
        const namePlate = this.add.graphics();
        const nameText = this.add.text(0, 11, meta.deskName, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "14px",
          fontStyle: "bold",
          color: "#f7eed6"
        }).setOrigin(0.5, 0.5);
        const staminaBg = this.add.rectangle(0, 27, 94, 8, 727595).setStrokeStyle(1, 15120476, 0.8);
        const staminaFill = this.add.rectangle(-46, 27, 92, 6, 3388845).setOrigin(0, 0.5);
        const progressBg = this.add.rectangle(0, 39, 94, 7, 727595).setStrokeStyle(1, 16769162, 0.8).setVisible(false);
        const progressFill = this.add.rectangle(-46, 39, 0, 5, 16769162).setOrigin(0, 0.5).setVisible(false);
        const restBtn = this.add.container(0, 56);
        const restBg = this.add.graphics();
        const restLabel = this.add.text(0, 0, "Rest", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#ffe08a"
        }).setOrigin(0.5, 0.5);
        restBtn.add([restBg, restLabel]);
        restBtn.setSize(68, 26).setInteractive({ useHandCursor: true });
        restBtn.on("pointerdown", (_p, _x, _y, ev) => {
          ev.stopPropagation();
          this.sfx.unlockAndStartBgm();
          this.sfx.play("click");
          this.sim.toggleRest(t);
        });
        const alertChip = this.add.container(0, -135).setVisible(false);
        const alertBg = this.add.graphics();
        const alertText = this.add.text(0, 0, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#1b1106"
        }).setOrigin(0.5, 0.5);
        alertChip.add([alertBg, alertText]);
        alertChip.setSize(120, 30).setInteractive({ useHandCursor: true });
        alertChip.on("pointerdown", (_p, _x, _y, ev) => {
          ev.stopPropagation();
          this.sfx.unlockAndStartBgm();
          this.sfx.play("click");
          const d = this.sim.desks[t];
          if (d.debate) {
            this.cb.onOpenDebate(t);
          } else if (d.waitingForPaper) {
            this.cb.onOpenPaperMill();
          } else {
            this.sim.toggleRest(t);
          }
        });
        container.add([
          archGlow,
          sprite,
          hitZone,
          namePlate,
          nameText,
          staminaBg,
          staminaFill,
          progressBg,
          progressFill,
          restBtn,
          alertChip
        ]);
        this.deskVisuals[t] = {
          tradition: t,
          container,
          archGlow,
          sprite,
          hitZone,
          namePlate,
          nameText,
          staminaBg,
          staminaFill,
          progressBg,
          progressFill,
          restBtn,
          restBg,
          restLabel,
          alertChip,
          alertBg,
          alertText,
          baseY: 0,
          baseScale: 0.42
        };
      }
    }
    buildArchivePanel() {
      this.archivePanel = this.add.container(0, 0).setDepth(14);
      this.archiveBg = this.add.graphics();
      this.archiveTitle = this.add.text(0, 0, "ENTRANCE ARCHIVE \u2022 Drag or Tap Scrolls", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffe08a"
      }).setOrigin(0.5, 0.5);
      this.archivePanel.add([this.archiveBg, this.archiveTitle]);
    }
    buildAstrolabeStation() {
      this.astrolabeContainer = this.add.container(0, 0).setDepth(13);
      this.astrolabeAura = this.add.graphics();
      this.astrolabeSprite = this.add.image(0, 0, "astrolabe_pedestal").setOrigin(0.5, 0.96).setInteractive({ useHandCursor: true });
      this.astrolabeSprite.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.cb.onOpenBreakthroughs();
      });
      this.astrolabeBadge = this.add.container(0, -125);
      const badgeBg = this.add.graphics();
      badgeBg.fillStyle(1059398, 0.94);
      badgeBg.lineStyle(2, 15120476, 1);
      badgeBg.fillRoundedRect(-68, -14, 136, 28, 10);
      badgeBg.strokeRoundedRect(-68, -14, 136, 28, 10);
      this.astrolabeBadgeText = this.add.text(0, 0, "Grand Hall", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffe08a"
      }).setOrigin(0.5, 0.5);
      this.astrolabeBadge.add([badgeBg, this.astrolabeBadgeText]);
      this.astrolabeBadge.setSize(136, 28).setInteractive({ useHandCursor: true });
      this.astrolabeBadge.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.cb.onOpenBreakthroughs();
      });
      this.courtyardBtn = this.makePillButton(0, 18, 126, 30, 1728099, "Test Theory", () => {
        if (this.sim.screen !== "playing") return;
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.cb.onOpenCourtyard();
      });
      this.courtyardBtnLabel = this.courtyardBtn.getAt(1);
      this.visitorBtn = this.makePillButton(0, -160, 146, 30, 13209390, "Visiting Scholar!", () => {
        if (this.sim.screen !== "playing") return;
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.cb.onOpenVisitor();
      }).setVisible(false);
      this.astrolabeContainer.add([
        this.astrolabeAura,
        this.astrolabeSprite,
        this.astrolabeBadge,
        this.courtyardBtn,
        this.visitorBtn
      ]);
    }
    buildPaperMillStation() {
      this.millContainer = this.add.container(0, 0).setDepth(13);
      this.millSprite = this.add.image(0, 0, "paper_mill").setOrigin(0.5, 0.96).setInteractive({ useHandCursor: true });
      this.millSprite.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.cb.onOpenPaperMill();
      });
      const titleBg = this.add.graphics();
      titleBg.fillStyle(1059398, 0.92);
      titleBg.lineStyle(1.5, 15120476, 0.95);
      titleBg.fillRoundedRect(-72, -138, 144, 26, 8);
      titleBg.strokeRoundedRect(-72, -138, 144, 26, 8);
      this.millLabel = this.add.text(0, -125, "Samarkand Mill", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffe08a"
      }).setOrigin(0.5, 0.5);
      this.pressBtn = this.makePillButton(-42, 18, 90, 30, 13209390, "Press +6", () => {
        if (this.sim.screen !== "playing") return;
        this.sfx.unlockAndStartBgm();
        const res = this.sim.pressPaper();
        if (!res.ok && res.reason) {
          this.sfx.play("alert", { volume: 0.4 });
          this.cb.onToast(res.reason);
          this.cb.onOpenPaperMill();
        }
      });
      this.pressBtnLabel = this.pressBtn.getAt(1);
      this.millModalBtn = this.makePillButton(48, 18, 84, 30, 1456476, "Mill & Pacts", () => {
        if (this.sim.screen !== "playing") return;
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.cb.onOpenPaperMill();
      });
      this.millContainer.add([
        this.millSprite,
        titleBg,
        this.millLabel,
        this.pressBtn,
        this.millModalBtn
      ]);
    }
    makePillButton(x, y, w, h, fillColor, label, onClick) {
      const c = this.add.container(x, y);
      const g = this.add.graphics();
      g.fillStyle(fillColor, 0.96);
      g.lineStyle(1.5, 16769162, 1);
      g.fillRoundedRect(-w / 2, -h / 2, w, h, 9);
      g.strokeRoundedRect(-w / 2, -h / 2, w, h, 9);
      const textColor = fillColor === 13209390 ? "#1c1207" : "#f7eed6";
      const txt = this.add.text(0, 0, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12.5px",
        fontStyle: "bold",
        color: textColor
      }).setOrigin(0.5, 0.5);
      c.add([g, txt]);
      c.setSize(w, h).setInteractive({ useHandCursor: true });
      c.on("pointerdown", (_p, _lx, _ly, ev) => {
        ev.stopPropagation();
        onClick();
      });
      return c;
    }
    layoutAll(w, h) {
      const bgScale = Math.max(w / 2048, h / 1024);
      this.bgImage.setPosition(w / 2, h / 2).setScale(bgScale);
      this.dryOverlay.setSize(w, h);
      const compact = h < 500 || w < 860;
      const deskY = compact ? h * 0.51 : h * 0.54;
      const stationY = compact ? h * 0.9 : h * 0.91;
      const targetDeskHeight = import_phaser.default.Math.Clamp(h * (compact ? 0.27 : 0.25), 95, 168);
      const spriteScale = targetDeskHeight / 315;
      const leftPad = Math.max(70, w * 0.14);
      const rightPad = w - leftPad;
      const stepX = (rightPad - leftPad) / 3;
      TRADITIONS.forEach((t, idx) => {
        const dv = this.deskVisuals[t];
        const dx = leftPad + stepX * idx;
        dv.container.setPosition(dx, deskY);
        dv.baseY = deskY;
        dv.baseScale = spriteScale;
        dv.sprite.setScale(spriteScale);
        const meta = TRADITION_META[t];
        dv.namePlate.clear();
        dv.namePlate.fillStyle(meta.colorInt, 0.92);
        dv.namePlate.lineStyle(1.5, 15120476, 1);
        dv.namePlate.fillRoundedRect(-52, 0, 104, 22, 7);
        dv.namePlate.strokeRoundedRect(-52, 0, 104, 22, 7);
        dv.restBg.clear();
        dv.restBg.fillStyle(1190986, 0.92);
        dv.restBg.lineStyle(1.2, 15120476, 0.9);
        dv.restBg.fillRoundedRect(-34, -12, 68, 24, 7);
        dv.restBg.strokeRoundedRect(-34, -12, 68, 24, 7);
        dv.alertChip.setPosition(0, -targetDeskHeight - 10);
      });
      const trayW = import_phaser.default.Math.Clamp(w * 0.38, 260, 440);
      const trayH = compact ? 92 : 112;
      const trayX = Math.max(trayW / 2 + 14, w * 0.23);
      const trayY = stationY - trayH / 2 + 12;
      this.archivePanel.setPosition(trayX, trayY);
      this.archiveBg.clear();
      this.archiveBg.fillStyle(860730, 0.88);
      this.archiveBg.lineStyle(2, 15120476, 0.95);
      this.archiveBg.fillRoundedRect(-trayW / 2, -trayH / 2, trayW, trayH, 12);
      this.archiveBg.strokeRoundedRect(-trayW / 2, -trayH / 2, trayW, trayH, 12);
      this.archiveTitle.setPosition(0, -trayH / 2 + 13);
      this.archivePanel.setData("trayW", trayW);
      this.archivePanel.setData("trayH", trayH);
      const astroScale = spriteScale * 0.88;
      this.astrolabeContainer.setPosition(w * 0.54, stationY - 10);
      this.astrolabeSprite.setScale(astroScale);
      const astroH = 318 * astroScale;
      this.astrolabeBadge.setPosition(0, -astroH - 8);
      this.visitorBtn.setPosition(0, -astroH - 42);
      const millScale = spriteScale * 0.94;
      this.millContainer.setPosition(w * 0.84, stationY - 12);
      this.millSprite.setScale(millScale);
    }
    rebuildScrollCards() {
      for (const c of this.scrollCards) {
        c.container.destroy();
      }
      this.scrollCards = [];
      if (!this.archivePanel) return;
      const trayW = this.archivePanel.getData("trayW") || 340;
      const trayH = this.archivePanel.getData("trayH") || 104;
      const slotCount = 4;
      const cardW = Math.floor((trayW - 26) / slotCount) - 4;
      const cardH = trayH - 30;
      const startX = -trayW / 2 + 13 + cardW / 2;
      this.sim.queue.forEach((ms, idx) => {
        const meta = TRADITION_META[ms.tradition];
        const cx = this.archivePanel.x + startX + idx * (cardW + 4);
        const cy = this.archivePanel.y + 10;
        const container = this.add.container(cx, cy).setDepth(20);
        const bg = this.add.graphics();
        const icon = this.add.image(0, -10, "scroll_icon").setScale(Math.min(0.18, cardH / 420));
        const tagBg = this.add.graphics();
        tagBg.fillStyle(meta.colorInt, 0.96);
        tagBg.fillRoundedRect(-cardW / 2 + 4, 8, cardW - 8, 17, 5);
        const tagText = this.add.text(0, 16.5, meta.label.toUpperCase(), {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "10.5px",
          fontStyle: "bold",
          color: "#ffffff"
        }).setOrigin(0.5, 0.5);
        const titleText = this.add.text(0, 31, ms.topic, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "10px",
          color: "#241a10"
        }).setOrigin(0.5, 0.5);
        container.add([bg, icon, tagBg, tagText, titleText]);
        container.setSize(cardW, cardH).setInteractive({ useHandCursor: true });
        container.on("pointerdown", (pointer) => {
          this.sfx.unlockAndStartBgm();
          this.sfx.play("parchment");
          this.selectedScrollId = ms.id;
          this.draggingScrollId = ms.id;
          this.dragPointerPos.x = pointer.x;
          this.dragPointerPos.y = pointer.y;
          container.setDepth(35);
        });
        this.scrollCards.push({
          manuscript: ms,
          container,
          bg,
          icon,
          tagBg,
          tagText,
          titleText,
          homeX: cx,
          homeY: cy
        });
      });
    }
    finishScrollDrag(px, py) {
      const id = this.draggingScrollId;
      this.draggingScrollId = null;
      if (!id) return;
      let bestTradition = null;
      let bestDist = 115;
      for (const t of TRADITIONS) {
        const dv = this.deskVisuals[t];
        const dist = import_phaser.default.Math.Distance.Between(px, py, dv.container.x, dv.container.y - 55);
        if (dist < bestDist) {
          bestDist = dist;
          bestTradition = t;
        }
      }
      if (bestTradition) {
        const res = this.sim.assignManuscript(id, bestTradition);
        if (res.ok) {
          this.selectedScrollId = null;
        } else if (res.reason) {
          this.sfx.play("alert", { volume: 0.45 });
          this.cb.onToast(res.reason);
        }
      }
      for (const c of this.scrollCards) {
        c.container.setPosition(c.homeX, c.homeY).setDepth(20);
      }
    }
    selectFirstScroll() {
      if (this.sim.queue.length === 0) return false;
      this.selectedScrollId = this.sim.queue[0].id;
      return true;
    }
    spawnGoldBurst(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const angle = Math.PI * 2 * i / count + import_phaser.default.Math.FloatBetween(-0.2, 0.2);
        const speed = import_phaser.default.Math.FloatBetween(35, 110);
        const p = this.add.circle(x, y, import_phaser.default.Math.FloatBetween(2.5, 5), color, 0.95).setDepth(40);
        this.tweens.add({
          targets: p,
          x: x + Math.cos(angle) * speed,
          y: y + Math.sin(angle) * speed - 18,
          alpha: 0,
          scale: 0.2,
          duration: import_phaser.default.Math.Between(480, 820),
          ease: "Cubic.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
    spawnFloatingText(x, y, message, color) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        stroke: "#0d1b2a",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(45);
      this.tweens.add({
        targets: txt,
        y: y - 42,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      this.sim.step(dt);
      for (const d of this.dustParticles) {
        d.circle.x += (d.vx + Math.sin(this.animTime + d.phase) * 4) * dt;
        d.circle.y += d.vy * dt;
        if (d.circle.y < 30) {
          d.circle.y = this.scale.height - 20;
          d.circle.x = import_phaser.default.Math.Between(30, Math.max(60, this.scale.width - 30));
        }
        if (d.circle.x < 10) d.circle.x = this.scale.width - 10;
        if (d.circle.x > this.scale.width - 10) d.circle.x = 10;
      }
      const targetDryAlpha = this.sim.getSeason() === "dry" ? 0.14 : 0;
      this.dryOverlay.alpha += (targetDryAlpha - this.dryOverlay.alpha) * Math.min(1, dt * 3);
      const activeScroll = this.sim.queue.find((m) => m.id === this.selectedScrollId);
      for (const t of TRADITIONS) {
        const desk = this.sim.desks[t];
        const dv = this.deskVisuals[t];
        const meta = TRADITION_META[t];
        if (desk.activeManuscript && !desk.waitingForPaper && !desk.resting && !desk.debate) {
          const bob = Math.sin(this.animTime * 6.5 + TRADITIONS.indexOf(t)) * 0.018;
          dv.sprite.setScale(dv.baseScale * (1 + bob * 0.5), dv.baseScale * (1 - bob));
        } else if (desk.resting) {
          dv.sprite.setScale(dv.baseScale * 0.98, dv.baseScale * 0.96);
        } else {
          const idle = Math.sin(this.animTime * 2.1 + TRADITIONS.indexOf(t)) * 8e-3;
          dv.sprite.setScale(dv.baseScale, dv.baseScale * (1 + idle));
        }
        dv.archGlow.clear();
        if (activeScroll && activeScroll.tradition === t && !desk.activeManuscript && !desk.debate) {
          const pulse = 0.45 + 0.35 * Math.sin(this.animTime * 7);
          dv.archGlow.fillStyle(meta.accentInt, pulse * 0.25);
          dv.archGlow.lineStyle(3, 16769162, pulse);
          dv.archGlow.fillRoundedRect(-72, -148, 144, 152, 24);
          dv.archGlow.strokeRoundedRect(-72, -148, 144, 152, 24);
        } else if (this.sim.inspiredTimer > 0) {
          dv.archGlow.lineStyle(2, 16769162, 0.45);
          dv.archGlow.strokeRoundedRect(-68, -144, 136, 146, 22);
        }
        const ratio = import_phaser.default.Math.Clamp(desk.stamina / 100, 0, 1);
        dv.staminaFill.width = 92 * ratio;
        dv.staminaFill.fillColor = ratio > 0.55 ? 3388845 : ratio > 0.3 ? 15120476 : 14239816;
        if (desk.activeManuscript) {
          dv.progressBg.setVisible(true);
          dv.progressFill.setVisible(true);
          dv.progressFill.width = 92 * import_phaser.default.Math.Clamp(desk.progress, 0, 1);
        } else {
          dv.progressBg.setVisible(false);
          dv.progressFill.setVisible(false);
        }
        dv.restLabel.setText(desk.resting ? "Resume" : "Rest");
        if (desk.debate) {
          this.showDeskAlert(dv, "Debate! Mediate", 16762967, "#1b1106");
        } else if (desk.waitingForPaper) {
          this.showDeskAlert(dv, "Need Paper!", 15167313, "#ffffff");
        } else if (desk.resting) {
          this.showDeskAlert(dv, "Resting...", 2792847, "#ffffff");
        } else if (desk.stamina < 30 && desk.activeManuscript) {
          this.showDeskAlert(dv, "Fatigued! Rest", 14239816, "#ffffff");
        } else {
          dv.alertChip.setVisible(false);
        }
      }
      this.tetherGfx.clear();
      for (const c of this.scrollCards) {
        const isSelected = c.manuscript.id === this.selectedScrollId;
        const isDragging = c.manuscript.id === this.draggingScrollId;
        const w = c.container.width;
        const h = c.container.height;
        c.bg.clear();
        c.bg.fillStyle(16248534, 0.96);
        c.bg.lineStyle(isSelected ? 3 : 1.5, isSelected ? 16769162 : 10253355, 1);
        c.bg.fillRoundedRect(-w / 2, -h / 2, w, h, 8);
        c.bg.strokeRoundedRect(-w / 2, -h / 2, w, h, 8);
        if (isDragging) {
          c.container.setPosition(this.dragPointerPos.x, this.dragPointerPos.y);
          const targetDesk = this.deskVisuals[c.manuscript.tradition];
          if (targetDesk) {
            this.tetherGfx.lineStyle(3, 16769162, 0.7);
            this.tetherGfx.beginPath();
            this.tetherGfx.moveTo(this.dragPointerPos.x, this.dragPointerPos.y);
            this.tetherGfx.lineTo(targetDesk.container.x, targetDesk.container.y - 55);
            this.tetherGfx.strokePath();
          }
        }
      }
      const readyCount = this.sim.getReadyBreakthroughs().length;
      this.astrolabeAura.clear();
      if (readyCount > 0) {
        const p = 0.4 + 0.35 * Math.sin(this.animTime * 5.5);
        this.astrolabeAura.fillStyle(16769162, p * 0.25);
        this.astrolabeAura.lineStyle(3, 16769162, p);
        this.astrolabeAura.fillCircle(0, -64, 58);
        this.astrolabeAura.strokeCircle(0, -64, 58);
        this.astrolabeBadgeText.setText(`Combine! (${readyCount})`);
      } else {
        this.astrolabeBadgeText.setText(`Grand Hall (${this.sim.unlockedBreakthroughs.size}/6)`);
      }
      if (this.sim.courtyardCooldown > 0) {
        this.courtyardBtnLabel.setText(`Workshop (${Math.ceil(this.sim.courtyardCooldown)}s)`);
      } else if (this.sim.inspiredTimer > 0) {
        this.courtyardBtnLabel.setText(`Inspired! ${Math.ceil(this.sim.inspiredTimer)}s`);
      } else {
        this.courtyardBtnLabel.setText("Test Theory");
      }
      this.visitorBtn.setVisible(Boolean(this.sim.activeVisitor));
      if (this.sim.activeVisitor) {
        this.visitorBtn.scale = 1 + 0.04 * Math.sin(this.animTime * 6);
      }
      this.pressBtnLabel.setText(`Press +${this.sim.getPaperPerPress()}`);
      this.millLabel.setText(
        `Mill \u2022 ${this.sim.paper} Paper${this.sim.tradePacts > 0 ? ` \u2022 ${this.sim.tradePacts}P` : ""}`
      );
    }
    showDeskAlert(dv, label, bgHex, textHex) {
      dv.alertChip.setVisible(true);
      dv.alertText.setText(label).setColor(textHex);
      const w = Math.max(96, dv.alertText.width + 20);
      dv.alertBg.clear();
      dv.alertBg.fillStyle(bgHex, 0.96);
      dv.alertBg.lineStyle(1.5, 16774084, 1);
      dv.alertBg.fillRoundedRect(-w / 2, -14, w, 28, 9);
      dv.alertBg.strokeRoundedRect(-w / 2, -14, w, 28, 9);
      dv.alertChip.setSize(w, 28);
      dv.alertChip.y = -dv.baseScale * 315 - 12 + Math.sin(this.animTime * 6) * 2.5;
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/state.ts
  var SAVE_KEY = "baghdad_run_v1";
  var HIGH_SCORE_KEY = "baghdad_high_score_v1";
  var HallSimulation = class extends eventemitter3_default {
    screen = "title";
    paused = false;
    endlessMode = false;
    score = 0;
    highScore = 0;
    knowledge = 40;
    paper = 14;
    rags = 4;
    tradePacts = 0;
    day = 1;
    dayProgress = 0;
    // 0..1, each day = 28s
    dayLengthSec = 28;
    codices = {
      greek: 0,
      indian: 0,
      persian: 0,
      arab: 0
    };
    unlockedBreakthroughs = /* @__PURE__ */ new Set();
    totalCompleted = 0;
    queue = [];
    desks;
    inspiredTimer = 0;
    ragGatherCooldown = 0;
    courtyardCooldown = 0;
    visitorTimer = 18;
    activeVisitor = null;
    activeExperimentIndex = 0;
    scrollSpawnTimer = 1.5;
    pactDeliveryTimer = 6;
    naturalRagTimer = 9;
    nextScrollId = 1;
    rngSeed = 1337;
    hasSavedRun = false;
    unsubscribeAutoSave = null;
    constructor() {
      super();
      this.desks = this.createInitialDesks();
    }
    createInitialDesks() {
      const out = {};
      for (const t of TRADITIONS) {
        out[t] = {
          tradition: t,
          scholarTitle: TRADITION_META[t].scholarTitle,
          stamina: 100,
          resting: false,
          activeManuscript: null,
          progress: 0,
          copyErrors: 0,
          waitingForPaper: false,
          debate: null,
          completedCount: 0
        };
      }
      return out;
    }
    rand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967295;
    }
    async initStorage() {
      const savedHigh = await loadState(HIGH_SCORE_KEY, 0);
      if (Number.isFinite(savedHigh) && savedHigh > 0) {
        this.highScore = savedHigh;
      }
      const savedRun = await loadState(SAVE_KEY, null);
      if (savedRun && typeof savedRun === "object" && savedRun.schemaVersion === 1 && Array.isArray(savedRun.unlockedIds)) {
        this.hasSavedRun = true;
      }
      return this.hasSavedRun;
    }
    canContinue() {
      return this.hasSavedRun;
    }
    async continueSavedRun() {
      const savedRun = await loadState(SAVE_KEY, null);
      if (!savedRun || savedRun.schemaVersion !== 1) {
        this.startNewRun();
        return;
      }
      this.resetInternal();
      this.score = Number.isFinite(savedRun.score) ? savedRun.score : 0;
      this.knowledge = Number.isFinite(savedRun.knowledge) ? savedRun.knowledge : 40;
      this.paper = Number.isFinite(savedRun.paper) ? savedRun.paper : 14;
      this.rags = Number.isFinite(savedRun.rags) ? savedRun.rags : 4;
      this.tradePacts = Number.isFinite(savedRun.tradePacts) ? Math.min(3, Math.max(0, savedRun.tradePacts)) : 0;
      this.day = Number.isFinite(savedRun.day) ? Math.max(1, savedRun.day) : 1;
      this.dayProgress = Number.isFinite(savedRun.dayProgress) ? Math.min(0.99, Math.max(0, savedRun.dayProgress)) : 0;
      this.totalCompleted = Number.isFinite(savedRun.totalCompleted) ? savedRun.totalCompleted : 0;
      for (const t of TRADITIONS) {
        const val = savedRun.codices?.[t];
        this.codices[t] = Number.isFinite(val) ? Math.max(0, val) : 0;
      }
      for (const id of savedRun.unlockedIds) {
        if (BREAKTHROUGHS.some((b) => b.id === id)) {
          this.unlockedBreakthroughs.add(id);
        }
      }
      this.screen = "playing";
      this.seedStartingQueue();
      this.setupAutoSave();
      this.emit("stateChanged");
    }
    startNewRun() {
      this.resetInternal();
      this.screen = "playing";
      this.seedStartingQueue();
      void deleteState(SAVE_KEY);
      this.hasSavedRun = false;
      this.setupAutoSave();
      this.emit("stateChanged");
    }
    resetInternal() {
      this.paused = false;
      this.endlessMode = false;
      this.score = 0;
      this.knowledge = 40;
      this.paper = 14;
      this.rags = 4;
      this.tradePacts = 0;
      this.day = 1;
      this.dayProgress = 0;
      this.codices = { greek: 0, indian: 0, persian: 0, arab: 0 };
      this.unlockedBreakthroughs.clear();
      this.totalCompleted = 0;
      this.queue = [];
      this.desks = this.createInitialDesks();
      this.inspiredTimer = 0;
      this.ragGatherCooldown = 0;
      this.courtyardCooldown = 0;
      this.visitorTimer = 20;
      this.activeVisitor = null;
      this.scrollSpawnTimer = 4.5;
      this.pactDeliveryTimer = 6;
      this.naturalRagTimer = 8;
      this.nextScrollId = 1;
    }
    seedStartingQueue() {
      this.spawnManuscript("indian");
      this.spawnManuscript("arab");
      this.spawnManuscript("greek");
    }
    setupAutoSave() {
      if (this.unsubscribeAutoSave) {
        this.unsubscribeAutoSave();
        this.unsubscribeAutoSave = null;
      }
      this.unsubscribeAutoSave = registerAutoSave(
        () => {
          if (this.screen !== "playing") return {};
          return {
            [HIGH_SCORE_KEY]: Math.max(this.highScore, this.score),
            [SAVE_KEY]: this.buildPersistedRun()
          };
        },
        { intervalMs: 12e3 }
      );
    }
    buildPersistedRun() {
      return {
        schemaVersion: 1,
        score: Math.round(this.score),
        knowledge: Math.round(this.knowledge),
        paper: Math.round(this.paper),
        rags: Math.round(this.rags),
        tradePacts: this.tradePacts,
        day: this.day,
        dayProgress: Math.round(this.dayProgress * 100) / 100,
        codices: { ...this.codices },
        unlockedIds: Array.from(this.unlockedBreakthroughs),
        totalCompleted: this.totalCompleted
      };
    }
    saveCheckpoint() {
      if (this.score > this.highScore) {
        this.highScore = Math.round(this.score);
        void saveState(HIGH_SCORE_KEY, this.highScore);
      }
      if (this.screen === "playing") {
        void saveState(SAVE_KEY, this.buildPersistedRun());
      }
    }
    getSeason() {
      const cycleDay = (this.day - 1) % 7 + 1;
      if (cycleDay <= 3) return "lush";
      if (cycleDay <= 5) return "harvest";
      return "dry";
    }
    getSeasonLabel() {
      const s = this.getSeason();
      const name = s === "lush" ? "Lush Season" : s === "harvest" ? "Harvest Season" : "Dry Season";
      return `${name} \u2022 Day ${this.day}`;
    }
    hasBonus(type) {
      for (const b of BREAKTHROUGHS) {
        if (b.bonusType === type && this.unlockedBreakthroughs.has(b.id)) {
          return true;
        }
      }
      return false;
    }
    getReadyBreakthroughs() {
      return BREAKTHROUGHS.filter((b) => {
        if (this.unlockedBreakthroughs.has(b.id)) return false;
        const [t1, t2] = b.traditions;
        return this.codices[t1] >= 1 && this.codices[t2] >= 1;
      });
    }
    getNextPactCost() {
      if (this.tradePacts >= PACT_COSTS.length) return null;
      return PACT_COSTS[this.tradePacts];
    }
    getPaperPerPress() {
      return BASE_PAPER_PER_PRESS + (this.hasBonus("paper") ? 2 : 0);
    }
    getCurrentExperiment() {
      return COURTYARD_EXPERIMENTS[this.activeExperimentIndex % COURTYARD_EXPERIMENTS.length];
    }
    spawnManuscript(forcedTradition) {
      if (this.queue.length >= 4) return null;
      let tradition = forcedTradition;
      if (!tradition) {
        const needed = [];
        for (const b of BREAKTHROUGHS) {
          if (!this.unlockedBreakthroughs.has(b.id)) {
            for (const t of b.traditions) {
              if (this.codices[t] === 0) needed.push(t);
            }
          }
        }
        if (needed.length > 0 && this.rand() < 0.65) {
          tradition = needed[Math.floor(this.rand() * needed.length)];
        } else {
          tradition = TRADITIONS[Math.floor(this.rand() * TRADITIONS.length)];
        }
      }
      const meta = TRADITION_META[tradition];
      const pick = meta.scrollTitles[Math.floor(this.rand() * meta.scrollTitles.length)];
      const scroll = {
        id: `ms_${this.nextScrollId++}`,
        tradition,
        title: pick.title,
        topic: pick.topic,
        durationSec: 7.5 + this.rand() * 2.5,
        baseKnowledge: 30
      };
      this.queue.push(scroll);
      this.emit("scrollArrived", scroll);
      return scroll;
    }
    assignManuscript(manuscriptId, deskTradition) {
      if (this.screen !== "playing") return { ok: false, reason: "Game not active" };
      const idx = this.queue.findIndex((m) => m.id === manuscriptId);
      if (idx === -1) return { ok: false, reason: "Scroll no longer in archive" };
      const scroll = this.queue[idx];
      if (scroll.tradition !== deskTradition) {
        return {
          ok: false,
          reason: `Route ${TRADITION_META[scroll.tradition].label} scrolls to the ${TRADITION_META[scroll.tradition].deskName}!`
        };
      }
      const desk = this.desks[deskTradition];
      if (desk.activeManuscript) {
        return { ok: false, reason: `${TRADITION_META[deskTradition].deskName} is already translating!` };
      }
      if (desk.debate) {
        return { ok: false, reason: "Mediate the scholarly debate at this desk first!" };
      }
      this.queue.splice(idx, 1);
      desk.resting = false;
      desk.activeManuscript = scroll;
      desk.progress = 0;
      desk.copyErrors = 0;
      if (this.paper >= PAPER_PER_TRANSLATION) {
        this.paper -= PAPER_PER_TRANSLATION;
        desk.waitingForPaper = false;
      } else {
        desk.waitingForPaper = true;
        this.emit("alert", `${TRADITION_META[deskTradition].deskName} needs ${PAPER_PER_TRANSLATION} Paper! Press cotton rags at the Mill.`);
      }
      this.emit("manuscriptAssigned", { deskTradition, scroll });
      this.emit("stateChanged");
      return { ok: true };
    }
    toggleRest(deskTradition) {
      const desk = this.desks[deskTradition];
      if (desk.debate) return;
      desk.resting = !desk.resting;
      this.emit("stateChanged");
    }
    resolveDebate(deskTradition, optionIndex) {
      const desk = this.desks[deskTradition];
      if (!desk.debate) {
        return { ok: false, best: false, explanation: "", bonusKnowledge: 0 };
      }
      const prompt = desk.debate;
      const best = optionIndex === prompt.bestIndex;
      const bonusKnowledge = best ? 25 : 10;
      const staminaGain = (best ? 22 : 10) * (this.hasBonus("debate") ? 2 : 1);
      this.knowledge += bonusKnowledge;
      this.score += bonusKnowledge;
      desk.stamina = Math.min(100, desk.stamina + staminaGain);
      desk.debate = null;
      this.emit("debateResolved", { deskTradition, best, bonusKnowledge });
      this.emit("stateChanged");
      return { ok: true, best, explanation: prompt.explanation, bonusKnowledge };
    }
    gatherCottonRags() {
      if (this.ragGatherCooldown > 0) {
        return { ok: false, gained: 0, reason: "Scouts are gathering rags \u2014 wait a moment." };
      }
      const isDry = this.getSeason() === "dry";
      const base = isDry ? 2 : 3;
      const gained = base + (this.hasBonus("rag") ? 1 : 0);
      this.rags += gained;
      this.ragGatherCooldown = isDry ? 5 : 3.5;
      this.emit("ragsGathered", { gained, isDry });
      this.emit("stateChanged");
      return { ok: true, gained };
    }
    buyCottonRags() {
      const cost = this.getSeason() === "dry" ? 30 : 20;
      if (this.knowledge < cost) {
        return { ok: false, gained: 0, reason: `Need ${cost} Knowledge to trade for cotton rags.` };
      }
      this.knowledge -= cost;
      const gained = 4;
      this.rags += gained;
      this.emit("ragsGathered", { gained, isDry: false });
      this.emit("stateChanged");
      return { ok: true, gained };
    }
    pressPaper() {
      if (this.rags < RAGS_PER_PRESS) {
        return { ok: false, gained: 0, reason: `Need ${RAGS_PER_PRESS} Cotton Rags to press Samarkand paper.` };
      }
      this.rags -= RAGS_PER_PRESS;
      const gained = this.getPaperPerPress();
      this.paper += gained;
      this.tryResumePaperStarvedDesks();
      this.emit("paperPressed", { gained });
      this.emit("stateChanged");
      return { ok: true, gained };
    }
    signTradePact() {
      const cost = this.getNextPactCost();
      if (cost === null) {
        return { ok: false, reason: "All 3 Samarkand Paper Trade Pacts are active!" };
      }
      if (this.knowledge < cost) {
        return { ok: false, reason: `Need ${cost} Knowledge to sign this Trade Pact.` };
      }
      this.knowledge -= cost;
      this.tradePacts += 1;
      this.paper += 4;
      this.tryResumePaperStarvedDesks();
      this.saveCheckpoint();
      this.emit("pactSigned", { tradePacts: this.tradePacts });
      this.emit("stateChanged");
      return { ok: true };
    }
    unlockBreakthrough(id) {
      const def = BREAKTHROUGHS.find((b) => b.id === id);
      if (!def) return { ok: false, reason: "Unknown breakthrough." };
      if (this.unlockedBreakthroughs.has(id)) {
        return { ok: false, reason: "Already unlocked!" };
      }
      const [t1, t2] = def.traditions;
      if (this.codices[t1] < 1 || this.codices[t2] < 1) {
        return {
          ok: false,
          reason: `Requires 1 ${TRADITION_META[t1].label} and 1 ${TRADITION_META[t2].label} translated codex.`
        };
      }
      this.codices[t1] -= 1;
      this.codices[t2] -= 1;
      this.unlockedBreakthroughs.add(id);
      this.knowledge += 85;
      this.score += 200;
      this.emit("breakthroughUnlocked", def);
      if (this.unlockedBreakthroughs.size >= BREAKTHROUGHS.length && !this.endlessMode) {
        this.screen = "victory";
        void deleteState(SAVE_KEY);
        this.hasSavedRun = false;
        if (this.score > this.highScore) {
          this.highScore = Math.round(this.score);
          void saveState(HIGH_SCORE_KEY, this.highScore);
        }
        this.emit("victory");
      } else {
        this.saveCheckpoint();
      }
      this.emit("stateChanged");
      return { ok: true, def };
    }
    continueEndless() {
      this.endlessMode = true;
      this.screen = "playing";
      this.emit("stateChanged");
    }
    completeCourtyardExperiment(success) {
      this.courtyardCooldown = 22;
      this.activeExperimentIndex += 1;
      const knowledgeGained = success ? 45 : 15;
      this.knowledge += knowledgeGained;
      this.score += knowledgeGained;
      if (success) {
        this.inspiredTimer = 20;
      }
      this.emit("experimentCompleted", { success, knowledgeGained });
      this.emit("stateChanged");
      return { knowledgeGained, inspired: success };
    }
    answerVisitor(choiceIndex) {
      if (!this.activeVisitor) {
        return { ok: false, correct: false, insight: "", knowledgeGained: 0, paperGained: 0 };
      }
      const q = this.activeVisitor;
      const correct = choiceIndex === q.correctIndex;
      const knowledgeGained = correct ? 75 : 25;
      const paperGained = correct ? 6 : 2;
      this.knowledge += knowledgeGained;
      this.score += knowledgeGained;
      this.paper += paperGained;
      this.tryResumePaperStarvedDesks();
      this.activeVisitor = null;
      this.visitorTimer = 42;
      this.emit("visitorAnswered", { correct, knowledgeGained, paperGained });
      this.emit("stateChanged");
      return { ok: true, correct, insight: q.insight, knowledgeGained, paperGained };
    }
    tryResumePaperStarvedDesks() {
      for (const t of TRADITIONS) {
        const desk = this.desks[t];
        if (desk.activeManuscript && desk.waitingForPaper && this.paper >= PAPER_PER_TRANSLATION) {
          this.paper -= PAPER_PER_TRANSLATION;
          desk.waitingForPaper = false;
        }
      }
    }
    step(dt) {
      if (this.screen !== "playing" || this.paused || dt <= 0) return;
      const clamped = Math.min(dt, 0.25);
      if (this.inspiredTimer > 0) this.inspiredTimer = Math.max(0, this.inspiredTimer - clamped);
      if (this.ragGatherCooldown > 0) this.ragGatherCooldown = Math.max(0, this.ragGatherCooldown - clamped);
      if (this.courtyardCooldown > 0) this.courtyardCooldown = Math.max(0, this.courtyardCooldown - clamped);
      const prevSeason = this.getSeason();
      this.dayProgress += clamped / this.dayLengthSec;
      if (this.dayProgress >= 1) {
        this.dayProgress -= 1;
        this.day += 1;
        const newSeason = this.getSeason();
        if (newSeason !== prevSeason) {
          if (newSeason === "dry") {
            this.emit("seasonChanged", {
              season: newSeason,
              message: "Dry Season has arrived! Cotton rags are scarce \u2014 use Trade Pacts or gather quickly."
            });
          } else if (newSeason === "lush") {
            this.emit("seasonChanged", {
              season: newSeason,
              message: "Lush Season returns! Samarkand cotton rag caravans flow steadily."
            });
          } else {
            this.emit("seasonChanged", {
              season: newSeason,
              message: "Harvest Season begins \u2014 prepare paper stocks before the Dry Season!"
            });
          }
        }
      }
      const isDry = this.getSeason() === "dry";
      this.scrollSpawnTimer -= clamped;
      if (this.scrollSpawnTimer <= 0) {
        this.spawnManuscript();
        this.scrollSpawnTimer = this.queue.length <= 1 ? 4.5 : 7.5;
      }
      this.naturalRagTimer -= clamped;
      if (this.naturalRagTimer <= 0) {
        this.rags += isDry ? 1 : 2;
        this.naturalRagTimer = isDry ? 16 : 9;
      }
      if (this.tradePacts > 0) {
        this.pactDeliveryTimer -= clamped;
        if (this.pactDeliveryTimer <= 0) {
          const delivered = this.tradePacts * 3;
          this.paper += delivered;
          this.tryResumePaperStarvedDesks();
          this.emit("pactDelivered", { delivered });
          this.pactDeliveryTimer = 9;
        }
      }
      if (!this.activeVisitor) {
        this.visitorTimer -= clamped;
        if (this.visitorTimer <= 0) {
          const q = VISITING_QUESTIONS[Math.floor(this.rand() * VISITING_QUESTIONS.length)];
          this.activeVisitor = q;
          this.emit("visitorArrived", q);
        }
      }
      const speedMult = (this.hasBonus("speed") ? 1.2 : 1) * (this.inspiredTimer > 0 ? 1.35 : 1);
      const staminaDrainMult = this.hasBonus("stamina") ? 0.78 : 1;
      for (const t of TRADITIONS) {
        const desk = this.desks[t];
        if (desk.debate) {
          continue;
        }
        if (desk.resting) {
          desk.stamina = Math.min(100, desk.stamina + clamped * 16);
          if (desk.stamina >= 100 && desk.activeManuscript) {
            desk.resting = false;
          }
          continue;
        }
        if (!desk.activeManuscript) {
          desk.stamina = Math.min(100, desk.stamina + clamped * 6.5);
          continue;
        }
        if (desk.waitingForPaper) {
          continue;
        }
        const fatigued = desk.stamina < 30;
        const effectiveSpeed = speedMult * (fatigued ? 0.58 : 1);
        desk.progress += clamped * effectiveSpeed / desk.activeManuscript.durationSec;
        desk.stamina = Math.max(0, desk.stamina - clamped * 4.4 * staminaDrainMult);
        if (fatigued) {
          desk.copyErrors += clamped * 0.45;
        }
        if (desk.progress > 0.35 && desk.progress < 0.72 && this.totalCompleted >= 1 && this.rand() < clamped * (fatigued ? 0.085 : 0.032)) {
          const pool = DEBATE_PROMPTS.filter((p) => p.tradition === t);
          const prompt = pool.length > 0 ? pool[Math.floor(this.rand() * pool.length)] : DEBATE_PROMPTS[Math.floor(this.rand() * DEBATE_PROMPTS.length)];
          desk.debate = prompt;
          this.emit("debateStarted", { deskTradition: t, prompt });
          continue;
        }
        if (desk.progress >= 1) {
          this.finishTranslation(desk);
        }
      }
    }
    finishTranslation(desk) {
      const ms = desk.activeManuscript;
      if (!ms) return;
      const smudged = desk.copyErrors >= 1.2;
      const knowledgeMult = (this.hasBonus("knowledge") ? 1.2 : 1) * (smudged ? 0.65 : 1);
      const earned = Math.round(ms.baseKnowledge * knowledgeMult);
      this.knowledge += earned;
      this.score += earned + (smudged ? 10 : 25);
      this.codices[desk.tradition] += 1;
      desk.completedCount += 1;
      this.totalCompleted += 1;
      desk.activeManuscript = null;
      desk.progress = 0;
      desk.copyErrors = 0;
      this.saveCheckpoint();
      this.emit("translationCompleted", {
        deskTradition: desk.tradition,
        manuscript: ms,
        earned,
        smudged
      });
      this.emit("stateChanged");
    }
    getSnapshot() {
      const desksSnap = {};
      for (const t of TRADITIONS) {
        const d = this.desks[t];
        desksSnap[t] = {
          stamina: Math.round(d.stamina),
          resting: d.resting,
          busy: Boolean(d.activeManuscript),
          progress: Math.round(d.progress * 100) / 100,
          waitingForPaper: d.waitingForPaper,
          hasDebate: Boolean(d.debate),
          fatigued: d.stamina < 30
        };
      }
      return {
        screen: this.screen,
        score: Math.round(this.score),
        knowledge: Math.round(this.knowledge),
        paper: Math.round(this.paper),
        rags: Math.round(this.rags),
        tradePacts: this.tradePacts,
        day: this.day,
        season: this.getSeason(),
        dayProgress: Math.round(this.dayProgress * 100) / 100,
        breakthroughsUnlocked: this.unlockedBreakthroughs.size,
        totalBreakthroughs: BREAKTHROUGHS.length,
        codices: { ...this.codices },
        queueCount: this.queue.length,
        inspiredTimer: Math.round(this.inspiredTimer * 10) / 10,
        visitorPresent: Boolean(this.activeVisitor),
        ragGatherCooldown: Math.round(this.ragGatherCooldown * 10) / 10,
        courtyardCooldown: Math.round(this.courtyardCooldown * 10) / 10,
        desks: desksSnap,
        highScore: Math.round(this.highScore)
      };
    }
  };

  // src/ui.ts
  var HallUI = class {
    sim;
    sfx;
    hudTop = document.getElementById("hud-top");
    valPaper = document.getElementById("val-paper");
    valRags = document.getElementById("val-rags");
    valKnowledge = document.getElementById("val-knowledge");
    valBreakthroughs = document.getElementById("val-breakthroughs");
    valSeason = document.getElementById("val-season");
    hudPaper = document.getElementById("hud-paper");
    hudBreakthroughs = document.getElementById("hud-breakthroughs");
    hudSeason = document.getElementById("hud-season");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnStart = document.getElementById("btn-start");
    btnContinue = document.getElementById("btn-continue");
    titleOverlay = document.getElementById("title-overlay");
    objectiveBanner = document.getElementById("objective-banner");
    objectiveText = document.getElementById("objective-text");
    objectiveClose = document.getElementById("objective-close");
    modalBackdrop = document.getElementById("modal-backdrop");
    modalContent = document.getElementById("modal-content");
    toastBar = document.getElementById("toast-bar");
    objectiveDismissed = false;
    activeModal = { kind: "none" };
    toastTimer = null;
    // Courtyard mini-game animation state
    calibRafId = null;
    calibPos = 0.15;
    calibDir = 1;
    calibZoneStart = 0.38;
    calibZoneWidth = 0.24;
    constructor(sim, sfx) {
      this.sim = sim;
      this.sfx = sfx;
      this.bindDOM();
      this.bindSimEvents();
    }
    bindDOM() {
      this.btnStart.addEventListener("click", () => {
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.objectiveDismissed = false;
        this.sim.startNewRun();
        this.syncHUD();
      });
      this.btnContinue.addEventListener("click", () => {
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.objectiveDismissed = false;
        void this.sim.continueSavedRun().then(() => this.syncHUD());
      });
      this.btnMute.addEventListener("click", () => {
        this.sfx.unlockAndStartBgm();
        const muted = this.sfx.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.btnHelp.addEventListener("click", () => {
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.openModal({ kind: "guide" });
      });
      this.hudPaper.addEventListener("click", () => {
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.openModal({ kind: "paper_mill" });
      });
      this.hudBreakthroughs.addEventListener("click", () => {
        this.sfx.unlockAndStartBgm();
        this.sfx.play("click");
        this.openModal({ kind: "breakthroughs" });
      });
      this.objectiveClose.addEventListener("click", () => {
        this.objectiveDismissed = true;
        this.objectiveBanner.classList.remove("visible");
      });
      this.modalBackdrop.addEventListener("click", (e) => {
        if (e.target === this.modalBackdrop && this.activeModal.kind !== "victory") {
          this.closeModal();
        }
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.activeModal.kind !== "none" && this.activeModal.kind !== "victory") {
          this.closeModal();
        } else if (e.key.toLowerCase() === "m") {
          const muted = this.sfx.toggleMute();
          this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
        }
      });
    }
    bindSimEvents() {
      this.sim.on("stateChanged", () => {
        this.syncHUD();
        if (this.activeModal.kind === "paper_mill" || this.activeModal.kind === "breakthroughs") {
          this.renderModal();
        }
      });
      this.sim.on("seasonChanged", ({ message }) => {
        this.sfx.play("alert", { volume: 0.55 });
        this.showToast(message);
      });
      this.sim.on("alert", (msg) => {
        this.sfx.play("alert", { volume: 0.55 });
        this.showToast(msg);
      });
      this.sim.on("victory", () => {
        this.openModal({ kind: "victory" });
      });
    }
    refreshContinueButton() {
      this.btnContinue.style.display = this.sim.canContinue() ? "inline-flex" : "none";
      this.btnMute.textContent = this.sfx.isMuted() ? "Sound: Off" : "Sound: On";
    }
    showToast(message) {
      this.toastBar.textContent = message;
      this.toastBar.classList.add("show");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastBar.classList.remove("show");
        this.toastTimer = null;
      }, 3200);
    }
    syncHUD() {
      const isPlaying = this.sim.screen === "playing";
      const modalOpen = this.activeModal.kind !== "none";
      this.titleOverlay.classList.toggle("hidden", this.sim.screen !== "title");
      this.hudTop.classList.toggle("visible", this.sim.screen !== "title" && !modalOpen);
      this.valPaper.textContent = String(this.sim.paper);
      this.valRags.textContent = String(this.sim.rags);
      this.valKnowledge.textContent = String(this.sim.knowledge);
      this.valBreakthroughs.textContent = `${this.sim.unlockedBreakthroughs.size} / ${BREAKTHROUGHS.length}`;
      this.valSeason.textContent = this.sim.getSeasonLabel();
      this.hudPaper.classList.toggle("alert", this.sim.paper <= 4);
      this.hudBreakthroughs.classList.toggle("alert", this.sim.getReadyBreakthroughs().length > 0);
      this.hudSeason.classList.toggle("season-dry", this.sim.getSeason() === "dry");
      if (isPlaying && !this.objectiveDismissed && !modalOpen) {
        this.objectiveBanner.classList.add("visible");
        this.objectiveText.innerHTML = this.computeObjectiveHint();
      } else {
        this.objectiveBanner.classList.remove("visible");
      }
    }
    computeObjectiveHint() {
      const ready = this.sim.getReadyBreakthroughs();
      if (ready.length > 0) {
        return `<strong>Breakthrough Ready!</strong> Click the golden <strong>Astrolabe</strong> to unlock <em>${ready[0].title}</em>.`;
      }
      for (const t of TRADITIONS) {
        if (this.sim.desks[t].debate) {
          return `<strong>Debate at ${TRADITION_META[t].deskName}:</strong> Click the golden Debate badge to mediate and restore scholar focus.`;
        }
      }
      if (this.sim.paper < PAPER_PER_TRANSLATION) {
        return `<strong>Low Paper!</strong> Click <strong>Press +${this.sim.getPaperPerPress()}</strong> at the Samarkand Paper Mill or gather cotton rags.`;
      }
      if (this.sim.activeVisitor) {
        return `<strong>Visiting Scholar Arrived!</strong> Click the golden <strong>Visiting Scholar</strong> badge above the Astrolabe to verify findings.`;
      }
      if (this.sim.totalCompleted === 0) {
        const coarse = window.matchMedia("(pointer: coarse)").matches;
        const verb = coarse ? "Tap or drag" : "Drag or click";
        return `<strong>Step 1:</strong> ${verb} a parchment scroll from the Entrance Archive to its matching colored Translation Desk.`;
      }
      if (this.sim.unlockedBreakthroughs.size === 0) {
        return `<strong>Step 2:</strong> Complete 2 cross-regional translations (e.g. Indian + Arab) to unlock your first scientific Breakthrough at the Astrolabe.`;
      }
      if (this.sim.getSeason() === "dry") {
        return `<strong>Dry Season:</strong> Cotton rags are scarce! Open the <strong>Paper Mill</strong> to gather rags or sign Trade Pacts.`;
      }
      return `<strong>Goal:</strong> Unlock all ${BREAKTHROUGHS.length} Golden Age Breakthroughs (${this.sim.unlockedBreakthroughs.size}/${BREAKTHROUGHS.length}) and keep scholars rested.`;
    }
    openPaperMill() {
      this.openModal({ kind: "paper_mill" });
    }
    openBreakthroughs() {
      this.openModal({ kind: "breakthroughs" });
    }
    openCourtyard() {
      if (this.sim.courtyardCooldown > 0) {
        this.showToast(`Courtyard instruments cooling (${Math.ceil(this.sim.courtyardCooldown)}s).`);
        return;
      }
      this.openModal({ kind: "courtyard" });
    }
    openVisitor() {
      if (!this.sim.activeVisitor) return;
      this.openModal({ kind: "visitor" });
    }
    openDebate(tradition) {
      if (!this.sim.desks[tradition].debate) return;
      this.openModal({ kind: "debate", tradition });
    }
    openModal(modal) {
      this.stopCalibLoop();
      this.activeModal = modal;
      this.sim.paused = modal.kind !== "none";
      this.modalBackdrop.classList.add("visible");
      this.syncHUD();
      this.renderModal();
    }
    closeModal() {
      this.stopCalibLoop();
      this.activeModal = { kind: "none" };
      this.sim.paused = false;
      this.modalBackdrop.classList.remove("visible");
      this.syncHUD();
    }
    stopCalibLoop() {
      if (this.calibRafId !== null) {
        cancelAnimationFrame(this.calibRafId);
        this.calibRafId = null;
      }
    }
    renderModal() {
      const m = this.activeModal;
      if (m.kind === "none") return;
      if (m.kind === "paper_mill") {
        const nextPact = this.sim.getNextPactCost();
        const isDry = this.sim.getSeason() === "dry";
        const ragCost = isDry ? 30 : 20;
        const gatherReady = this.sim.ragGatherCooldown <= 0;
        this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>Samarkand Paper Mill</h2>
          <button class="modal-close" id="m-close" type="button">\xD7</button>
        </div>
        <p class="box-desc">
          Samarkand rag-paper technology scaled book production across Abbasid Baghdad.
          Each manuscript translation consumes <strong>${PAPER_PER_TRANSLATION} Paper</strong>.
          ${isDry ? '<strong style="color:#ffb74d;">Dry Season active: cotton rags are scarce!</strong>' : ""}
        </p>
        <div class="codex-strip">
          <div class="codex-chip" style="background:rgba(247,238,214,0.14);">Paper Stock: <strong>${this.sim.paper}</strong></div>
          <div class="codex-chip" style="background:rgba(247,238,214,0.14);">Cotton Rags: <strong>${this.sim.rags}</strong></div>
          <div class="codex-chip" style="background:rgba(29,138,138,0.28);">Trade Pacts: <strong>${this.sim.tradePacts} / 3</strong></div>
        </div>
        <div class="grid-2">
          <div class="parchment-box">
            <div class="box-title">Press Samarkand Paper</div>
            <p class="box-desc">Convert ${RAGS_PER_PRESS} Cotton Rags into <strong>+${this.sim.getPaperPerPress()} Paper sheets</strong>.</p>
            <button class="action-btn" id="btn-mill-press" type="button" ${this.sim.rags < RAGS_PER_PRESS ? "disabled" : ""}>
              Press Paper (+${this.sim.getPaperPerPress()})
            </button>
          </div>
          <div class="parchment-box">
            <div class="box-title">Scramble for Cotton Rags</div>
            <p class="box-desc">Send apprentices to gather linen & cotton scraps (${isDry ? "+2 during Dry Season" : "+3 rags"}).</p>
            <button class="action-btn" id="btn-mill-gather" type="button" ${gatherReady ? "" : "disabled"}>
              ${gatherReady ? "Gather Cotton Rags" : `Scouting (${Math.ceil(this.sim.ragGatherCooldown)}s)`}
            </button>
          </div>
          <div class="parchment-box">
            <div class="box-title">Bazaar Rag Exchange</div>
            <p class="box-desc">Trade <strong>${ragCost} Knowledge</strong> for an urgent bundle of <strong>+4 Cotton Rags</strong>.</p>
            <button class="action-btn" id="btn-mill-buy" type="button" ${this.sim.knowledge < ragCost ? "disabled" : ""}>
              Buy 4 Rags (${ragCost} KP)
            </button>
          </div>
          <div class="parchment-box ${nextPact !== null && this.sim.knowledge >= nextPact ? "ready" : ""}">
            <div class="box-title">Paper-Maker Trade Pact</div>
            <p class="box-desc">Steady deliveries of <strong>+3 Paper</strong> every 9s \u2014 even during Dry Seasons!</p>
            <button class="action-btn" id="btn-mill-pact" type="button" ${nextPact === null || this.sim.knowledge < nextPact ? "disabled" : ""}>
              ${nextPact === null ? "All 3 Pacts Active" : `Sign Pact (${nextPact} KP)`}
            </button>
          </div>
        </div>
      `;
        this.bindClose();
        document.getElementById("btn-mill-press")?.addEventListener("click", () => {
          this.sim.pressPaper();
          this.renderModal();
        });
        document.getElementById("btn-mill-gather")?.addEventListener("click", () => {
          const res = this.sim.gatherCottonRags();
          if (res.ok) {
            this.sfx.play("parchment");
            this.showToast(`Gathered +${res.gained} Cotton Rags!`);
          }
          this.renderModal();
        });
        document.getElementById("btn-mill-buy")?.addEventListener("click", () => {
          const res = this.sim.buyCottonRags();
          if (res.ok) {
            this.sfx.play("parchment");
            this.showToast("Purchased +4 Cotton Rags from the bazaar!");
          }
          this.renderModal();
        });
        document.getElementById("btn-mill-pact")?.addEventListener("click", () => {
          const res = this.sim.signTradePact();
          if (res.ok) {
            this.sfx.play("complete");
            this.showToast("Trade Pact signed! Steady Samarkand paper deliveries unlocked.");
          }
          this.renderModal();
        });
        return;
      }
      if (m.kind === "breakthroughs") {
        const codexChips = TRADITIONS.map((t) => {
          const meta = TRADITION_META[t];
          return `<div class="codex-chip trad-${t}">${meta.label} Codices: ${this.sim.codices[t]}</div>`;
        }).join("");
        const cards = BREAKTHROUGHS.map((b) => {
          const unlocked = this.sim.unlockedBreakthroughs.has(b.id);
          const [t1, t2] = b.traditions;
          const canUnlock = !unlocked && this.sim.codices[t1] >= 1 && this.sim.codices[t2] >= 1;
          return `
          <div class="parchment-box ${unlocked ? "unlocked" : canUnlock ? "ready" : ""}">
            <div class="box-title">
              <span>${b.title}</span>
              ${unlocked ? '<span style="color:#70f0ce;font-size:13px;">Unlocked \u2713</span>' : ""}
            </div>
            <div class="tag-row">
              <span class="trad-tag trad-${t1}">1 ${TRADITION_META[t1].label}</span>
              <span class="trad-tag trad-${t2}">1 ${TRADITION_META[t2].label}</span>
            </div>
            <p class="box-desc">${b.eraNote} <em>${b.networkImpact}</em></p>
            <p class="box-desc" style="color:#ffe08a;font-size:13px;">Bonus: ${b.bonusLabel}</p>
            ${unlocked ? "" : `<button class="action-btn btn-unlock-bt" data-bt="${b.id}" type="button" ${canUnlock ? "" : "disabled"}>
                    ${canUnlock ? "Combine Texts & Unlock!" : "Translate Required Codices"}
                  </button>`}
          </div>
        `;
        }).join("");
        this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>Grand Hall Breakthroughs (${this.sim.unlockedBreakthroughs.size} / ${BREAKTHROUGHS.length})</h2>
          <button class="modal-close" id="m-close" type="button">\xD7</button>
        </div>
        <div class="codex-strip">${codexChips}</div>
        <div class="grid-2">${cards}</div>
      `;
        this.bindClose();
        this.modalContent.querySelectorAll(".btn-unlock-bt").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.bt;
            if (!id) return;
            const res = this.sim.unlockBreakthrough(id);
            if (res.ok && res.def) {
              this.showToast(`Breakthrough Unlocked: ${res.def.title}!`);
              if (this.sim.screen !== "victory") {
                this.renderModal();
              }
            }
          });
        });
        return;
      }
      if (m.kind === "courtyard") {
        const exp = this.sim.getCurrentExperiment();
        this.calibPos = 0.1;
        this.calibDir = 1;
        this.calibZoneStart = 0.34 + Math.random() * 0.14;
        this.calibZoneWidth = 0.24;
        this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>${exp.discipline}</h2>
          <button class="modal-close" id="m-close" type="button">\xD7</button>
        </div>
        <div class="parchment-box">
          <div class="box-title">${exp.title}</div>
          <p class="box-desc">${exp.instruction}</p>
          <div class="calib-track">
            <div class="calib-zone" style="left:${this.calibZoneStart * 100}%;width:${this.calibZoneWidth * 100}%;"></div>
            <div class="calib-marker" id="calib-marker" style="left:10%;"></div>
          </div>
          <p class="box-desc" style="color:#ffe08a;">Reward: ${exp.rewardText}</p>
          <button class="action-btn" id="btn-calib-stop" type="button">Verify Measurement!</button>
        </div>
      `;
        this.bindClose();
        const markerEl = document.getElementById("calib-marker");
        let lastTs = performance.now();
        const tick = (now) => {
          const dt = Math.min((now - lastTs) / 1e3, 0.05);
          lastTs = now;
          this.calibPos += this.calibDir * dt * 1.15;
          if (this.calibPos >= 0.96) {
            this.calibPos = 0.96;
            this.calibDir = -1;
          } else if (this.calibPos <= 0.04) {
            this.calibPos = 0.04;
            this.calibDir = 1;
          }
          if (markerEl) {
            markerEl.style.left = `${this.calibPos * 100}%`;
          }
          this.calibRafId = requestAnimationFrame(tick);
        };
        this.calibRafId = requestAnimationFrame(tick);
        document.getElementById("btn-calib-stop")?.addEventListener("click", () => {
          this.stopCalibLoop();
          const hit = this.calibPos >= this.calibZoneStart && this.calibPos <= this.calibZoneStart + this.calibZoneWidth;
          const res = this.sim.completeCourtyardExperiment(hit);
          this.sfx.play(hit ? "complete" : "alert");
          this.showToast(
            hit ? `Experiment Verified! +${res.knowledgeGained} Knowledge & 20s Inspired Speed Boost!` : `Partial reading \u2014 earned +${res.knowledgeGained} Knowledge. Try calibrating closer to center!`
          );
          this.closeModal();
        });
        return;
      }
      if (m.kind === "visitor" && this.sim.activeVisitor) {
        const q = this.sim.activeVisitor;
        const choicesHtml = q.choices.map((c, idx) => `<button class="choice-btn" data-idx="${idx}" type="button">${c}</button>`).join("");
        this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>${q.visitorOrigin}</h2>
          <button class="modal-close" id="m-close" type="button">\xD7</button>
        </div>
        <p class="box-desc" style="font-size:16px;color:#ffe08a;">${q.question}</p>
        <div>${choicesHtml}</div>
      `;
        this.bindClose();
        this.modalContent.querySelectorAll(".choice-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.idx);
            const res = this.sim.answerVisitor(idx);
            this.sfx.play(res.correct ? "breakthrough" : "parchment");
            this.showToast(
              `${res.correct ? "Verified!" : "Good discussion!"} +${res.knowledgeGained} KP, +${res.paperGained} Paper \u2014 ${res.insight}`
            );
            this.closeModal();
          });
        });
        return;
      }
      if (m.kind === "debate") {
        const desk = this.sim.desks[m.tradition];
        const prompt = desk.debate;
        if (!prompt) {
          this.closeModal();
          return;
        }
        this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>Scholarly Debate \u2022 ${TRADITION_META[m.tradition].deskName}</h2>
          <button class="modal-close" id="m-close" type="button">\xD7</button>
        </div>
        <p class="box-desc" style="font-size:16px;color:#ffe08a;">${prompt.question}</p>
        <button class="choice-btn" data-opt="0" type="button">${prompt.options[0]}</button>
        <button class="choice-btn" data-opt="1" type="button">${prompt.options[1]}</button>
      `;
        this.bindClose();
        this.modalContent.querySelectorAll(".choice-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.opt);
            const res = this.sim.resolveDebate(m.tradition, idx);
            this.showToast(`${res.best ? "Wise mediation!" : "Debate settled."} +${res.bonusKnowledge} KP \u2014 ${res.explanation}`);
            this.closeModal();
          });
        });
        return;
      }
      if (m.kind === "guide") {
        this.modalContent.innerHTML = `
        <div class="modal-header">
          <h2>Curator's Guide to Bayt al-Hikma</h2>
          <button class="modal-close" id="m-close" type="button">\xD7</button>
        </div>
        <div class="grid-2">
          <div class="parchment-box">
            <div class="box-title">1. Route Manuscripts</div>
            <p class="box-desc">Drag or tap incoming Greek, Indian, Persian, and Arab scrolls onto their matching color-coded arches.</p>
          </div>
          <div class="parchment-box">
            <div class="box-title">2. Fatigue & Debates</div>
            <p class="box-desc">Low stamina causes smudged copies. Click <strong>Rest</strong> to recover focus, and click <strong>Debate!</strong> badges to mediate word meanings.</p>
          </div>
          <div class="parchment-box">
            <div class="box-title">3. Samarkand Paper Mill</div>
            <p class="box-desc">Translations use 2 Paper. Press cotton rags, gather extra rags during Dry Seasons, and sign <strong>Trade Pacts</strong> for steady supply.</p>
          </div>
          <div class="parchment-box">
            <div class="box-title">4. Breakthroughs & Courtyard</div>
            <p class="box-desc">Combine cross-regional codices at the golden <strong>Astrolabe</strong>, test theories in the Courtyard Workshop, and debate Visiting Scholars.</p>
          </div>
        </div>
      `;
        this.bindClose();
        return;
      }
      if (m.kind === "victory") {
        this.modalContent.innerHTML = `
        <div style="text-align:center;">
          <div class="title-emblem">Abbasid & Andalusian Networks Illuminated</div>
          <h2 style="font-size:30px;color:#ffe08a;margin:8px 0;">Grand Legacy Achieved!</h2>
          <p class="box-desc" style="max-width:480px;margin:0 auto 16px;">
            Under your guidance, the House of Wisdom united Greek, Indian, Persian, and Arab scholarship \u2014
            unlocking all ${BREAKTHROUGHS.length} Golden Age scientific breakthroughs by Day ${this.sim.day}.
          </p>
          <div class="codex-strip" style="justify-content:center;">
            <div class="codex-chip" style="background:rgba(230,184,92,0.2);">Score: <strong>${this.sim.score}</strong></div>
            <div class="codex-chip" style="background:rgba(29,138,138,0.25);">Best Score: <strong>${this.sim.highScore}</strong></div>
            <div class="codex-chip" style="background:rgba(247,238,214,0.14);">Translations: <strong>${this.sim.totalCompleted}</strong></div>
          </div>
          <div class="cta-row" style="margin-top:16px;">
            <button class="primary-cta" id="btn-vic-replay" type="button">New Archive</button>
            <button class="secondary-cta" id="btn-vic-endless" type="button">Continue Endless Mode</button>
          </div>
        </div>
      `;
        document.getElementById("btn-vic-replay")?.addEventListener("click", () => {
          this.sfx.play("click");
          this.closeModal();
          this.sim.startNewRun();
          this.syncHUD();
        });
        document.getElementById("btn-vic-endless")?.addEventListener("click", () => {
          this.sfx.play("click");
          this.sim.continueEndless();
          this.closeModal();
        });
      }
    }
    bindClose() {
      document.getElementById("m-close")?.addEventListener("click", () => {
        this.sfx.play("click");
        this.closeModal();
      });
    }
  };

  // src/main.ts
  async function bootstrap() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const sim = new HallSimulation();
    const sfx = new SoundController();
    const ui = new HallUI(sim, sfx);
    void sfx.preload();
    await sim.initStorage();
    ui.refreshContinueButton();
    ui.syncHUD();
    const hallScene = new HallScene();
    hallScene.configure(sim, sfx, {
      onOpenPaperMill: () => ui.openPaperMill(),
      onOpenBreakthroughs: () => ui.openBreakthroughs(),
      onOpenCourtyard: () => ui.openCourtyard(),
      onOpenVisitor: () => ui.openVisitor(),
      onOpenDebate: (tradition) => ui.openDebate(tradition),
      onToast: (msg) => ui.showToast(msg)
    });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#0b1a2b",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [hallScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.paused = true;
    });
    game.canvas?.addEventListener("webglcontextrestored", () => {
      sim.paused = false;
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        ui.syncHUD();
      },
      pause() {
        sim.paused = true;
      },
      resume() {
        sim.paused = false;
      },
      start() {
        sfx.unlockAndStartBgm();
        sim.startNewRun();
        ui.syncHUD();
      },
      assignFirstScroll() {
        if (sim.queue.length === 0) return false;
        const ms = sim.queue[0];
        const res = sim.assignManuscript(ms.id, ms.tradition);
        return res.ok;
      },
      unlockBreakthrough(id) {
        return sim.unlockBreakthrough(id).ok;
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVlUTnFnay9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvSGFsbFNjZW5lLnRzIiwgIi4uL3NyYy9kYXRhLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL3N0YXRlLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBIYWxsU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9IYWxsU2NlbmUnO1xuaW1wb3J0IHsgSGFsbFNpbXVsYXRpb24gfSBmcm9tICcuL3N0YXRlJztcbmltcG9ydCB7IEhhbGxVSSB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIENvbnRpbnVlIGlmIEZvbnQgTG9hZGluZyBBUEkgaXMgdW5hdmFpbGFibGVcbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBIYWxsU2ltdWxhdGlvbigpO1xuICBjb25zdCBzZnggPSBuZXcgU291bmRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHVpID0gbmV3IEhhbGxVSShzaW0sIHNmeCk7XG5cbiAgdm9pZCBzZngucHJlbG9hZCgpO1xuICBhd2FpdCBzaW0uaW5pdFN0b3JhZ2UoKTtcbiAgdWkucmVmcmVzaENvbnRpbnVlQnV0dG9uKCk7XG4gIHVpLnN5bmNIVUQoKTtcblxuICBjb25zdCBoYWxsU2NlbmUgPSBuZXcgSGFsbFNjZW5lKCk7XG4gIGhhbGxTY2VuZS5jb25maWd1cmUoc2ltLCBzZngsIHtcbiAgICBvbk9wZW5QYXBlck1pbGw6ICgpID0+IHVpLm9wZW5QYXBlck1pbGwoKSxcbiAgICBvbk9wZW5CcmVha3Rocm91Z2hzOiAoKSA9PiB1aS5vcGVuQnJlYWt0aHJvdWdocygpLFxuICAgIG9uT3BlbkNvdXJ0eWFyZDogKCkgPT4gdWkub3BlbkNvdXJ0eWFyZCgpLFxuICAgIG9uT3BlblZpc2l0b3I6ICgpID0+IHVpLm9wZW5WaXNpdG9yKCksXG4gICAgb25PcGVuRGViYXRlOiAodHJhZGl0aW9uKSA9PiB1aS5vcGVuRGViYXRlKHRyYWRpdGlvbiksXG4gICAgb25Ub2FzdDogKG1zZykgPT4gdWkuc2hvd1RvYXN0KG1zZyksXG4gIH0pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGIxYTJiJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW2hhbGxTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICB9KTtcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dHJlc3RvcmVkJywgKCkgPT4ge1xuICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMSkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgICAgdWkuc3luY0hVRCgpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9LFxuICAgIHN0YXJ0KCkge1xuICAgICAgc2Z4LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaW0uc3RhcnROZXdSdW4oKTtcbiAgICAgIHVpLnN5bmNIVUQoKTtcbiAgICB9LFxuICAgIGFzc2lnbkZpcnN0U2Nyb2xsKCkge1xuICAgICAgaWYgKHNpbS5xdWV1ZS5sZW5ndGggPT09IDApIHJldHVybiBmYWxzZTtcbiAgICAgIGNvbnN0IG1zID0gc2ltLnF1ZXVlWzBdO1xuICAgICAgY29uc3QgcmVzID0gc2ltLmFzc2lnbk1hbnVzY3JpcHQobXMuaWQsIG1zLnRyYWRpdGlvbik7XG4gICAgICByZXR1cm4gcmVzLm9rO1xuICAgIH0sXG4gICAgdW5sb2NrQnJlYWt0aHJvdWdoKGlkOiBzdHJpbmcpIHtcbiAgICAgIHJldHVybiBzaW0udW5sb2NrQnJlYWt0aHJvdWdoKGlkKS5vaztcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3RzdHJhcCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeEtleSA9XG4gIHwgJ3BhcmNobWVudCdcbiAgfCAncXVpbGwnXG4gIHwgJ2NvbXBsZXRlJ1xuICB8ICdicmVha3Rocm91Z2gnXG4gIHwgJ2FsZXJ0J1xuICB8ICdwcmVzcydcbiAgfCAnY2xpY2snO1xuXG5leHBvcnQgY2xhc3MgU291bmRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM2LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzY3JvbGxzX29mX2JhZ2hkYWRfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2JhZ2hkYWQubXAzJyxcbiAgICAgIHBhcmNobWVudDogJ2Fzc2V0cy9hdWRpby9zZnhfcGFyY2htZW50LndhdicsXG4gICAgICBxdWlsbDogJ2Fzc2V0cy9hdWRpby9zZnhfcXVpbGwud2F2JyxcbiAgICAgIGNvbXBsZXRlOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb21wbGV0ZS53YXYnLFxuICAgICAgYnJlYWt0aHJvdWdoOiAnYXNzZXRzL2F1ZGlvL3NmeF9icmVha3Rocm91Z2gud2F2JyxcbiAgICAgIGFsZXJ0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGVydC53YXYnLFxuICAgICAgcHJlc3M6ICdhc3NldHMvYXVkaW8vc2Z4X3ByZXNzLndhdicsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM2LCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IHJhdGU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgb3B0cyk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG5leHQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gbmV4dDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLmRpc3Bvc2UoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFRSQURJVElPTl9NRVRBLCBUUkFESVRJT05TIH0gZnJvbSAnLi4vZGF0YSc7XG5pbXBvcnQgeyBIYWxsU2ltdWxhdGlvbiB9IGZyb20gJy4uL3N0YXRlJztcbmltcG9ydCB7IFNvdW5kQ29udHJvbGxlciB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IE1hbnVzY3JpcHQsIFRyYWRpdGlvbiB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIERlc2tWaXN1YWwge1xuICB0cmFkaXRpb246IFRyYWRpdGlvbjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBhcmNoR2xvdzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaGl0Wm9uZTogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU7XG4gIG5hbWVQbGF0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHN0YW1pbmFCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgc3RhbWluYUZpbGw6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByb2dyZXNzQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByb2dyZXNzRmlsbDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcmVzdEJ0bjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcmVzdEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHJlc3RMYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGFsZXJ0Q2hpcDogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgYWxlcnRCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBhbGVydFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBiYXNlWTogbnVtYmVyO1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNjcm9sbENhcmRWaXN1YWwge1xuICBtYW51c2NyaXB0OiBNYW51c2NyaXB0O1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGJnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGljb246IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgdGFnQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgdGFnVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHRpdGxlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGhvbWVYOiBudW1iZXI7XG4gIGhvbWVZOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgSGFsbFNjZW5lQ2FsbGJhY2tzIHtcbiAgb25PcGVuUGFwZXJNaWxsOiAoKSA9PiB2b2lkO1xuICBvbk9wZW5CcmVha3Rocm91Z2hzOiAoKSA9PiB2b2lkO1xuICBvbk9wZW5Db3VydHlhcmQ6ICgpID0+IHZvaWQ7XG4gIG9uT3BlblZpc2l0b3I6ICgpID0+IHZvaWQ7XG4gIG9uT3BlbkRlYmF0ZTogKHRyYWRpdGlvbjogVHJhZGl0aW9uKSA9PiB2b2lkO1xuICBvblRvYXN0OiAobXNnOiBzdHJpbmcpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBIYWxsU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IEhhbGxTaW11bGF0aW9uO1xuICBwcml2YXRlIHNmeCE6IFNvdW5kQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBjYiE6IEhhbGxTY2VuZUNhbGxiYWNrcztcblxuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZHJ5T3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgdGV0aGVyR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgZGVza1Zpc3VhbHMgPSB7fSBhcyBSZWNvcmQ8VHJhZGl0aW9uLCBEZXNrVmlzdWFsPjtcbiAgcHJpdmF0ZSBhcmNoaXZlUGFuZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGFyY2hpdmVCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBhcmNoaXZlVGl0bGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBzY3JvbGxDYXJkczogU2Nyb2xsQ2FyZFZpc3VhbFtdID0gW107XG5cbiAgcHJpdmF0ZSBhc3Ryb2xhYmVDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGFzdHJvbGFiZUF1cmEhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgYXN0cm9sYWJlU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGFzdHJvbGFiZUJhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBhc3Ryb2xhYmVCYWRnZVRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBjb3VydHlhcmRCdG4hOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGNvdXJ0eWFyZEJ0bkxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgdmlzaXRvckJ0biE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG5cbiAgcHJpdmF0ZSBtaWxsQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBtaWxsU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIG1pbGxMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHByZXNzQnRuITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBwcmVzc0J0bkxhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgbWlsbE1vZGFsQnRuITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcblxuICBwcml2YXRlIHNlbGVjdGVkU2Nyb2xsSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdnaW5nU2Nyb2xsSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdQb2ludGVyUG9zID0geyB4OiAwLCB5OiAwIH07XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuXG4gIHByaXZhdGUgZHVzdFBhcnRpY2xlczogQXJyYXk8e1xuICAgIGNpcmNsZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgICB2eDogbnVtYmVyO1xuICAgIHZ5OiBudW1iZXI7XG4gICAgcGhhc2U6IG51bWJlcjtcbiAgfT4gPSBbXTtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdIYWxsU2NlbmUnIH0pO1xuICB9XG5cbiAgY29uZmlndXJlKHNpbTogSGFsbFNpbXVsYXRpb24sIHNmeDogU291bmRDb250cm9sbGVyLCBjYjogSGFsbFNjZW5lQ2FsbGJhY2tzKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5zZnggPSBzZng7XG4gICAgdGhpcy5jYiA9IGNiO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2hhbGxfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL2hhbGxfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzY2hvbGFyX2dyZWVrJywgJ2Fzc2V0cy9zcHJpdGVzL3NjaG9sYXJfZ3JlZWsucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzY2hvbGFyX2luZGlhbicsICdhc3NldHMvc3ByaXRlcy9zY2hvbGFyX2luZGlhbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NjaG9sYXJfcGVyc2lhbicsICdhc3NldHMvc3ByaXRlcy9zY2hvbGFyX3BlcnNpYW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzY2hvbGFyX2FyYWInLCAnYXNzZXRzL3Nwcml0ZXMvc2Nob2xhcl9hcmFiLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGFwZXJfbWlsbCcsICdhc3NldHMvc3ByaXRlcy9wYXBlcl9taWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYXN0cm9sYWJlX3BlZGVzdGFsJywgJ2Fzc2V0cy9zcHJpdGVzL2FzdHJvbGFiZV9wZWRlc3RhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Njcm9sbF9pY29uJywgJ2Fzc2V0cy9zcHJpdGVzL3Njcm9sbF9pY29uLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRTY3JvbGxJZCA9IG51bGw7XG4gICAgdGhpcy5kcmFnZ2luZ1Njcm9sbElkID0gbnVsbDtcbiAgICB0aGlzLnNjcm9sbENhcmRzID0gW107XG4gICAgdGhpcy5kdXN0UGFydGljbGVzID0gW107XG5cbiAgICAvLyBCYWNrZ3JvdW5kXG4gICAgdGhpcy5iZ0ltYWdlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2hhbGxfYmcnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gU3VidGxlIHdhcm0gc3VuYmVhbSBkdXN0IG1vdGVzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxODsgaSsrKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZShcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDQwLCBNYXRoLm1heCg4MCwgdGhpcy5zY2FsZS53aWR0aCAtIDQwKSksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2Vlbig2MCwgTWF0aC5tYXgoMTIwLCB0aGlzLnNjYWxlLmhlaWdodCAtIDYwKSksXG4gICAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuOCwgMy42KSxcbiAgICAgICAgICAweGZmZTZhMyxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4xOCwgMC40NSlcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoMik7XG4gICAgICB0aGlzLmR1c3RQYXJ0aWNsZXMucHVzaCh7XG4gICAgICAgIGNpcmNsZTogYyxcbiAgICAgICAgdng6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtNSwgOSksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTYsIC0xNCksXG4gICAgICAgIHBoYXNlOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSAqIDIpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gRHJ5IHNlYXNvbiBkZXNlcnQtYW1iZXIgd2FzaFxuICAgIHRoaXMuZHJ5T3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0LCAweGQ5N2EyYiwgMClcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXREZXB0aCgzKTtcblxuICAgIC8vIDQgVHJhbnNsYXRpb24gRGVza3NcbiAgICB0aGlzLmJ1aWxkRGVza3MoKTtcblxuICAgIC8vIExvd2VyIENvdXJ0eWFyZCBTdGF0aW9uc1xuICAgIHRoaXMuYnVpbGRBcmNoaXZlUGFuZWwoKTtcbiAgICB0aGlzLmJ1aWxkQXN0cm9sYWJlU3RhdGlvbigpO1xuICAgIHRoaXMuYnVpbGRQYXBlck1pbGxTdGF0aW9uKCk7XG5cbiAgICAvLyBEcmFnIHRldGhlciBncmFwaGljc1xuICAgIHRoaXMudGV0aGVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzMCk7XG5cbiAgICAvLyBQb2ludGVyIGRyYWcvZHJvcCBoYW5kbGVyc1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICB0aGlzLmRyYWdQb2ludGVyUG9zLnggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLmRyYWdQb2ludGVyUG9zLnkgPSBwb2ludGVyLnk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLmRyYWdnaW5nU2Nyb2xsSWQpIHtcbiAgICAgICAgdGhpcy5maW5pc2hTY3JvbGxEcmFnKHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIExpc3RlbiB0byBzaW11bGF0aW9uIGV2ZW50cyBmb3IganVpY3kgZmVlZGJhY2tcbiAgICB0aGlzLmJpbmRTaW1FdmVudHMoKTtcblxuICAgIC8vIEluaXRpYWwgbGF5b3V0ICYgcmVzaXplIHN1YnNjcmlwdGlvblxuICAgIHRoaXMubGF5b3V0QWxsKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlYnVpbGRTY3JvbGxDYXJkcygpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dEFsbChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICAgIHRoaXMucmVidWlsZFNjcm9sbENhcmRzKCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgdGhpcy51bmJpbmRTaW1FdmVudHMoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc2ltTGlzdGVuZXJzOiBBcnJheTx7IGV2ZW50OiBzdHJpbmc7IGZuOiAoLi4uYXJnczogYW55W10pID0+IHZvaWQgfT4gPSBbXTtcblxuICBwcml2YXRlIG9uU2ltKGV2ZW50OiBzdHJpbmcsIGZuOiAoLi4uYXJnczogYW55W10pID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbihldmVudCwgZm4pO1xuICAgIHRoaXMuc2ltTGlzdGVuZXJzLnB1c2goeyBldmVudCwgZm4gfSk7XG4gIH1cblxuICBwcml2YXRlIHVuYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGwgb2YgdGhpcy5zaW1MaXN0ZW5lcnMpIHtcbiAgICAgIHRoaXMuc2ltLm9mZihsLmV2ZW50LCBsLmZuKTtcbiAgICB9XG4gICAgdGhpcy5zaW1MaXN0ZW5lcnMgPSBbXTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnVuYmluZFNpbUV2ZW50cygpO1xuXG4gICAgdGhpcy5vblNpbSgnc2Nyb2xsQXJyaXZlZCcsICgpID0+IHtcbiAgICAgIHRoaXMucmVidWlsZFNjcm9sbENhcmRzKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm9uU2ltKCdtYW51c2NyaXB0QXNzaWduZWQnLCAoeyBkZXNrVHJhZGl0aW9uIH06IHsgZGVza1RyYWRpdGlvbjogVHJhZGl0aW9uIH0pID0+IHtcbiAgICAgIHRoaXMuc2Z4LnBsYXkoJ3F1aWxsJywgeyBqaXR0ZXI6IDAuMDggfSk7XG4gICAgICB0aGlzLnJlYnVpbGRTY3JvbGxDYXJkcygpO1xuICAgICAgY29uc3QgZHYgPSB0aGlzLmRlc2tWaXN1YWxzW2Rlc2tUcmFkaXRpb25dO1xuICAgICAgaWYgKGR2KSB7XG4gICAgICAgIHRoaXMuc3Bhd25Hb2xkQnVyc3QoZHYuY29udGFpbmVyLngsIGR2LmNvbnRhaW5lci55IC0gNTAsIFRSQURJVElPTl9NRVRBW2Rlc2tUcmFkaXRpb25dLmFjY2VudEludCwgMTApO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5vblNpbShcbiAgICAgICd0cmFuc2xhdGlvbkNvbXBsZXRlZCcsXG4gICAgICAoeyBkZXNrVHJhZGl0aW9uLCBlYXJuZWQsIHNtdWRnZWQgfTogeyBkZXNrVHJhZGl0aW9uOiBUcmFkaXRpb247IGVhcm5lZDogbnVtYmVyOyBzbXVkZ2VkOiBib29sZWFuIH0pID0+IHtcbiAgICAgICAgdGhpcy5zZngucGxheSgnY29tcGxldGUnKTtcbiAgICAgICAgY29uc3QgZHYgPSB0aGlzLmRlc2tWaXN1YWxzW2Rlc2tUcmFkaXRpb25dO1xuICAgICAgICBpZiAoZHYpIHtcbiAgICAgICAgICB0aGlzLnNwYXduR29sZEJ1cnN0KGR2LmNvbnRhaW5lci54LCBkdi5jb250YWluZXIueSAtIDYwLCBzbXVkZ2VkID8gMHhmNGEyNjEgOiAweGZmZTA4YSwgMTgpO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoXG4gICAgICAgICAgICBkdi5jb250YWluZXIueCxcbiAgICAgICAgICAgIGR2LmNvbnRhaW5lci55IC0gOTAsXG4gICAgICAgICAgICBzbXVkZ2VkID8gYCske2Vhcm5lZH0gS1AgKFNtdWRnZWQpYCA6IGArJHtlYXJuZWR9IEtQIFx1MjAyMiArMSBDb2RleCFgLFxuICAgICAgICAgICAgc211ZGdlZCA/ICcjZjRhMjYxJyA6ICcjZmZlMDhhJ1xuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICApO1xuXG4gICAgdGhpcy5vblNpbSgnZGViYXRlU3RhcnRlZCcsICh7IGRlc2tUcmFkaXRpb24gfTogeyBkZXNrVHJhZGl0aW9uOiBUcmFkaXRpb24gfSkgPT4ge1xuICAgICAgdGhpcy5zZngucGxheSgnYWxlcnQnKTtcbiAgICAgIGNvbnN0IGR2ID0gdGhpcy5kZXNrVmlzdWFsc1tkZXNrVHJhZGl0aW9uXTtcbiAgICAgIGlmIChkdikge1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGR2LmNvbnRhaW5lci54LCBkdi5jb250YWluZXIueSAtIDExMCwgJ1NjaG9sYXJseSBEZWJhdGUhJywgJyNmZmI3NGQnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMub25TaW0oJ2RlYmF0ZVJlc29sdmVkJywgKHsgZGVza1RyYWRpdGlvbiwgYm9udXNLbm93bGVkZ2UgfTogeyBkZXNrVHJhZGl0aW9uOiBUcmFkaXRpb247IGJvbnVzS25vd2xlZGdlOiBudW1iZXIgfSkgPT4ge1xuICAgICAgdGhpcy5zZngucGxheSgnY29tcGxldGUnKTtcbiAgICAgIGNvbnN0IGR2ID0gdGhpcy5kZXNrVmlzdWFsc1tkZXNrVHJhZGl0aW9uXTtcbiAgICAgIGlmIChkdikge1xuICAgICAgICB0aGlzLnNwYXduR29sZEJ1cnN0KGR2LmNvbnRhaW5lci54LCBkdi5jb250YWluZXIueSAtIDY1LCAweDMzYjVhZCwgMTQpO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGR2LmNvbnRhaW5lci54LCBkdi5jb250YWluZXIueSAtIDk1LCBgKyR7Ym9udXNLbm93bGVkZ2V9IEtQIFx1MjAyMiBSZXN0b3JlZCFgLCAnIzcwZjBjZScpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5vblNpbSgncGFwZXJQcmVzc2VkJywgKHsgZ2FpbmVkIH06IHsgZ2FpbmVkOiBudW1iZXIgfSkgPT4ge1xuICAgICAgdGhpcy5zZngucGxheSgncHJlc3MnKTtcbiAgICAgIGlmICh0aGlzLm1pbGxDb250YWluZXIpIHtcbiAgICAgICAgdGhpcy5zcGF3bkdvbGRCdXJzdCh0aGlzLm1pbGxDb250YWluZXIueCwgdGhpcy5taWxsQ29udGFpbmVyLnkgLSA1NSwgMHhmN2VlZDYsIDEyKTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aGlzLm1pbGxDb250YWluZXIueCwgdGhpcy5taWxsQ29udGFpbmVyLnkgLSA5NSwgYCske2dhaW5lZH0gUGFwZXIhYCwgJyNmN2VlZDYnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMub25TaW0oJ3BhY3REZWxpdmVyZWQnLCAoeyBkZWxpdmVyZWQgfTogeyBkZWxpdmVyZWQ6IG51bWJlciB9KSA9PiB7XG4gICAgICBpZiAodGhpcy5taWxsQ29udGFpbmVyKSB7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQodGhpcy5taWxsQ29udGFpbmVyLngsIHRoaXMubWlsbENvbnRhaW5lci55IC0gMTE1LCBgUGFjdDogKyR7ZGVsaXZlcmVkfSBQYXBlcmAsICcjYThlMGRjJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLm9uU2ltKCdicmVha3Rocm91Z2hVbmxvY2tlZCcsIChkZWY6IHsgdGl0bGU6IHN0cmluZyB9KSA9PiB7XG4gICAgICB0aGlzLnNmeC5wbGF5KCdicmVha3Rocm91Z2gnKTtcbiAgICAgIGlmICh0aGlzLmFzdHJvbGFiZUNvbnRhaW5lcikge1xuICAgICAgICB0aGlzLnNwYXduR29sZEJ1cnN0KHRoaXMuYXN0cm9sYWJlQ29udGFpbmVyLngsIHRoaXMuYXN0cm9sYWJlQ29udGFpbmVyLnkgLSA2NSwgMHhmZmUwOGEsIDMyKTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aGlzLmFzdHJvbGFiZUNvbnRhaW5lci54LCB0aGlzLmFzdHJvbGFiZUNvbnRhaW5lci55IC0gMTE1LCBgQnJlYWt0aHJvdWdoOiAke2RlZi50aXRsZX0hYCwgJyNmZmUwOGEnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMub25TaW0oJ3Zpc2l0b3JBcnJpdmVkJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZngucGxheSgnYWxlcnQnLCB7IHJhdGU6IDEuMTUgfSk7XG4gICAgICBpZiAodGhpcy5hc3Ryb2xhYmVDb250YWluZXIpIHtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aGlzLmFzdHJvbGFiZUNvbnRhaW5lci54LCB0aGlzLmFzdHJvbGFiZUNvbnRhaW5lci55IC0gMTA1LCAnVmlzaXRpbmcgU2Nob2xhciBBcnJpdmVkIScsICcjZmZlMDhhJyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLm9uU2ltKCdzdGF0ZUNoYW5nZWQnLCAoKSA9PiB7XG4gICAgICB0aGlzLnJlYnVpbGRTY3JvbGxDYXJkcygpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZERlc2tzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgdCBvZiBUUkFESVRJT05TKSB7XG4gICAgICBjb25zdCBtZXRhID0gVFJBRElUSU9OX01FVEFbdF07XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTApO1xuXG4gICAgICBjb25zdCBhcmNoR2xvdyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCBtZXRhLnNwcml0ZUtleSkuc2V0T3JpZ2luKDAuNSwgMC45Nik7XG5cbiAgICAgIGNvbnN0IGhpdFpvbmUgPSB0aGlzLmFkZFxuICAgICAgICAuem9uZSgwLCAtNjAsIDE0NSwgMTY1KVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5zZngudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgY29uc3QgZGVzayA9IHRoaXMuc2ltLmRlc2tzW3RdO1xuICAgICAgICBpZiAoZGVzay5kZWJhdGUpIHtcbiAgICAgICAgICB0aGlzLnNmeC5wbGF5KCdjbGljaycpO1xuICAgICAgICAgIHRoaXMuY2Iub25PcGVuRGViYXRlKHQpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5zZWxlY3RlZFNjcm9sbElkKSB7XG4gICAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0uYXNzaWduTWFudXNjcmlwdCh0aGlzLnNlbGVjdGVkU2Nyb2xsSWQsIHQpO1xuICAgICAgICAgIGlmIChyZXMub2spIHtcbiAgICAgICAgICAgIHRoaXMuc2VsZWN0ZWRTY3JvbGxJZCA9IG51bGw7XG4gICAgICAgICAgfSBlbHNlIGlmIChyZXMucmVhc29uKSB7XG4gICAgICAgICAgICB0aGlzLnNmeC5wbGF5KCdhbGVydCcsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgICAgICAgdGhpcy5jYi5vblRvYXN0KHJlcy5yZWFzb24pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChkZXNrLndhaXRpbmdGb3JQYXBlcikge1xuICAgICAgICAgIHRoaXMuY2Iub25PcGVuUGFwZXJNaWxsKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBuYW1lUGxhdGUgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAxMSwgbWV0YS5kZXNrTmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZjdlZWQ2JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAgIGNvbnN0IHN0YW1pbmFCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAyNywgOTQsIDgsIDB4MGIxYTJiKS5zZXRTdHJva2VTdHlsZSgxLCAweGU2Yjg1YywgMC44KTtcbiAgICAgIGNvbnN0IHN0YW1pbmFGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKC00NiwgMjcsIDkyLCA2LCAweDMzYjVhZCkuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICAgIGNvbnN0IHByb2dyZXNzQmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKDAsIDM5LCA5NCwgNywgMHgwYjFhMmIpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLCAweGZmZTA4YSwgMC44KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICBjb25zdCBwcm9ncmVzc0ZpbGwgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKC00NiwgMzksIDAsIDUsIDB4ZmZlMDhhKVxuICAgICAgICAuc2V0T3JpZ2luKDAsIDAuNSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICAvLyBSZXN0IHRvZ2dsZSBidXR0b25cbiAgICAgIGNvbnN0IHJlc3RCdG4gPSB0aGlzLmFkZC5jb250YWluZXIoMCwgNTYpO1xuICAgICAgY29uc3QgcmVzdEJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIGNvbnN0IHJlc3RMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICdSZXN0Jywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZlMDhhJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgICByZXN0QnRuLmFkZChbcmVzdEJnLCByZXN0TGFiZWxdKTtcbiAgICAgIHJlc3RCdG4uc2V0U2l6ZSg2OCwgMjYpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIHJlc3RCdG4ub24oJ3BvaW50ZXJkb3duJywgKF9wOiBhbnksIF94OiBhbnksIF95OiBhbnksIGV2OiBQaGFzZXIuVHlwZXMuSW5wdXQuRXZlbnREYXRhKSA9PiB7XG4gICAgICAgIGV2LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICB0aGlzLnNmeC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNmeC5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLnNpbS50b2dnbGVSZXN0KHQpO1xuICAgICAgfSk7XG5cbiAgICAgIC8vIEZsb2F0aW5nIGFsZXJ0IGNoaXAgKERlYmF0ZSAvIE5lZWQgUGFwZXIgLyBGYXRpZ3VlZClcbiAgICAgIGNvbnN0IGFsZXJ0Q2hpcCA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAtMTM1KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnN0IGFsZXJ0QmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgY29uc3QgYWxlcnRUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzFiMTEwNicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgYWxlcnRDaGlwLmFkZChbYWxlcnRCZywgYWxlcnRUZXh0XSk7XG4gICAgICBhbGVydENoaXAuc2V0U2l6ZSgxMjAsIDMwKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBhbGVydENoaXAub24oJ3BvaW50ZXJkb3duJywgKF9wOiBhbnksIF94OiBhbnksIF95OiBhbnksIGV2OiBQaGFzZXIuVHlwZXMuSW5wdXQuRXZlbnREYXRhKSA9PiB7XG4gICAgICAgIGV2LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICB0aGlzLnNmeC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNmeC5wbGF5KCdjbGljaycpO1xuICAgICAgICBjb25zdCBkID0gdGhpcy5zaW0uZGVza3NbdF07XG4gICAgICAgIGlmIChkLmRlYmF0ZSkge1xuICAgICAgICAgIHRoaXMuY2Iub25PcGVuRGViYXRlKHQpO1xuICAgICAgICB9IGVsc2UgaWYgKGQud2FpdGluZ0ZvclBhcGVyKSB7XG4gICAgICAgICAgdGhpcy5jYi5vbk9wZW5QYXBlck1pbGwoKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnNpbS50b2dnbGVSZXN0KHQpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgY29udGFpbmVyLmFkZChbXG4gICAgICAgIGFyY2hHbG93LFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGhpdFpvbmUsXG4gICAgICAgIG5hbWVQbGF0ZSxcbiAgICAgICAgbmFtZVRleHQsXG4gICAgICAgIHN0YW1pbmFCZyxcbiAgICAgICAgc3RhbWluYUZpbGwsXG4gICAgICAgIHByb2dyZXNzQmcsXG4gICAgICAgIHByb2dyZXNzRmlsbCxcbiAgICAgICAgcmVzdEJ0bixcbiAgICAgICAgYWxlcnRDaGlwLFxuICAgICAgXSk7XG5cbiAgICAgIHRoaXMuZGVza1Zpc3VhbHNbdF0gPSB7XG4gICAgICAgIHRyYWRpdGlvbjogdCxcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBhcmNoR2xvdyxcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBoaXRab25lLFxuICAgICAgICBuYW1lUGxhdGUsXG4gICAgICAgIG5hbWVUZXh0LFxuICAgICAgICBzdGFtaW5hQmcsXG4gICAgICAgIHN0YW1pbmFGaWxsLFxuICAgICAgICBwcm9ncmVzc0JnLFxuICAgICAgICBwcm9ncmVzc0ZpbGwsXG4gICAgICAgIHJlc3RCdG4sXG4gICAgICAgIHJlc3RCZyxcbiAgICAgICAgcmVzdExhYmVsLFxuICAgICAgICBhbGVydENoaXAsXG4gICAgICAgIGFsZXJ0QmcsXG4gICAgICAgIGFsZXJ0VGV4dCxcbiAgICAgICAgYmFzZVk6IDAsXG4gICAgICAgIGJhc2VTY2FsZTogMC40MixcbiAgICAgIH07XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEFyY2hpdmVQYW5lbCgpOiB2b2lkIHtcbiAgICB0aGlzLmFyY2hpdmVQYW5lbCA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxNCk7XG4gICAgdGhpcy5hcmNoaXZlQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuYXJjaGl2ZVRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICdFTlRSQU5DRSBBUkNISVZFIFx1MjAyMiBEcmFnIG9yIFRhcCBTY3JvbGxzJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTA4YScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgdGhpcy5hcmNoaXZlUGFuZWwuYWRkKFt0aGlzLmFyY2hpdmVCZywgdGhpcy5hcmNoaXZlVGl0bGVdKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRBc3Ryb2xhYmVTdGF0aW9uKCk6IHZvaWQge1xuICAgIHRoaXMuYXN0cm9sYWJlQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEzKTtcbiAgICB0aGlzLmFzdHJvbGFiZUF1cmEgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuYXN0cm9sYWJlU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnYXN0cm9sYWJlX3BlZGVzdGFsJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk2KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIHRoaXMuYXN0cm9sYWJlU3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgdGhpcy5zZngudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2Z4LnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNiLm9uT3BlbkJyZWFrdGhyb3VnaHMoKTtcbiAgICB9KTtcblxuICAgIC8vIENvbWJpbmUgLyBHcmFuZCBIYWxsIGJhZGdlIGFib3ZlIGFzdHJvbGFiZVxuICAgIHRoaXMuYXN0cm9sYWJlQmFkZ2UgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgLTEyNSk7XG4gICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgYmFkZ2VCZy5maWxsU3R5bGUoMHgxMDJhNDYsIDAuOTQpO1xuICAgIGJhZGdlQmcubGluZVN0eWxlKDIsIDB4ZTZiODVjLCAxKTtcbiAgICBiYWRnZUJnLmZpbGxSb3VuZGVkUmVjdCgtNjgsIC0xNCwgMTM2LCAyOCwgMTApO1xuICAgIGJhZGdlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLTY4LCAtMTQsIDEzNiwgMjgsIDEwKTtcbiAgICB0aGlzLmFzdHJvbGFiZUJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnR3JhbmQgSGFsbCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmUwOGEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHRoaXMuYXN0cm9sYWJlQmFkZ2UuYWRkKFtiYWRnZUJnLCB0aGlzLmFzdHJvbGFiZUJhZGdlVGV4dF0pO1xuICAgIHRoaXMuYXN0cm9sYWJlQmFkZ2Uuc2V0U2l6ZSgxMzYsIDI4KS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5hc3Ryb2xhYmVCYWRnZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMuc2Z4LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNmeC5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5jYi5vbk9wZW5CcmVha3Rocm91Z2hzKCk7XG4gICAgfSk7XG5cbiAgICAvLyBDb3VydHlhcmQgV29ya3Nob3AgVGVzdCBUaGVvcnkgYnV0dG9uXG4gICAgdGhpcy5jb3VydHlhcmRCdG4gPSB0aGlzLm1ha2VQaWxsQnV0dG9uKDAsIDE4LCAxMjYsIDMwLCAweDFhNWU2MywgJ1Rlc3QgVGhlb3J5JywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLnNmeC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zZngucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2Iub25PcGVuQ291cnR5YXJkKCk7XG4gICAgfSk7XG4gICAgdGhpcy5jb3VydHlhcmRCdG5MYWJlbCA9IHRoaXMuY291cnR5YXJkQnRuLmdldEF0KDEpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gICAgLy8gVmlzaXRpbmcgU2Nob2xhciBidXR0b24gKHNob3duIG9ubHkgd2hlbiB2aXNpdG9yIHByZXNlbnQpXG4gICAgdGhpcy52aXNpdG9yQnRuID0gdGhpcy5tYWtlUGlsbEJ1dHRvbigwLCAtMTYwLCAxNDYsIDMwLCAweGM5OGYyZSwgJ1Zpc2l0aW5nIFNjaG9sYXIhJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLnNmeC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zZngucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2Iub25PcGVuVmlzaXRvcigpO1xuICAgIH0pLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy5hc3Ryb2xhYmVDb250YWluZXIuYWRkKFtcbiAgICAgIHRoaXMuYXN0cm9sYWJlQXVyYSxcbiAgICAgIHRoaXMuYXN0cm9sYWJlU3ByaXRlLFxuICAgICAgdGhpcy5hc3Ryb2xhYmVCYWRnZSxcbiAgICAgIHRoaXMuY291cnR5YXJkQnRuLFxuICAgICAgdGhpcy52aXNpdG9yQnRuLFxuICAgIF0pO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFBhcGVyTWlsbFN0YXRpb24oKTogdm9pZCB7XG4gICAgdGhpcy5taWxsQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDEzKTtcbiAgICB0aGlzLm1pbGxTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdwYXBlcl9taWxsJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjk2KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIHRoaXMubWlsbFNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMuc2Z4LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNmeC5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5jYi5vbk9wZW5QYXBlck1pbGwoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IHRpdGxlQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRpdGxlQmcuZmlsbFN0eWxlKDB4MTAyYTQ2LCAwLjkyKTtcbiAgICB0aXRsZUJnLmxpbmVTdHlsZSgxLjUsIDB4ZTZiODVjLCAwLjk1KTtcbiAgICB0aXRsZUJnLmZpbGxSb3VuZGVkUmVjdCgtNzIsIC0xMzgsIDE0NCwgMjYsIDgpO1xuICAgIHRpdGxlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLTcyLCAtMTM4LCAxNDQsIDI2LCA4KTtcblxuICAgIHRoaXMubWlsbExhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0xMjUsICdTYW1hcmthbmQgTWlsbCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmUwOGEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgdGhpcy5wcmVzc0J0biA9IHRoaXMubWFrZVBpbGxCdXR0b24oLTQyLCAxOCwgOTAsIDMwLCAweGM5OGYyZSwgJ1ByZXNzICs2JywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLnNmeC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0ucHJlc3NQYXBlcigpO1xuICAgICAgaWYgKCFyZXMub2sgJiYgcmVzLnJlYXNvbikge1xuICAgICAgICB0aGlzLnNmeC5wbGF5KCdhbGVydCcsIHsgdm9sdW1lOiAwLjQgfSk7XG4gICAgICAgIHRoaXMuY2Iub25Ub2FzdChyZXMucmVhc29uKTtcbiAgICAgICAgdGhpcy5jYi5vbk9wZW5QYXBlck1pbGwoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLnByZXNzQnRuTGFiZWwgPSB0aGlzLnByZXNzQnRuLmdldEF0KDEpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gICAgdGhpcy5taWxsTW9kYWxCdG4gPSB0aGlzLm1ha2VQaWxsQnV0dG9uKDQ4LCAxOCwgODQsIDMwLCAweDE2Mzk1YywgJ01pbGwgJiBQYWN0cycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgdGhpcy5zZngudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2Z4LnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmNiLm9uT3BlblBhcGVyTWlsbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5taWxsQ29udGFpbmVyLmFkZChbXG4gICAgICB0aGlzLm1pbGxTcHJpdGUsXG4gICAgICB0aXRsZUJnLFxuICAgICAgdGhpcy5taWxsTGFiZWwsXG4gICAgICB0aGlzLnByZXNzQnRuLFxuICAgICAgdGhpcy5taWxsTW9kYWxCdG4sXG4gICAgXSk7XG4gIH1cblxuICBwcml2YXRlIG1ha2VQaWxsQnV0dG9uKFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgdzogbnVtYmVyLFxuICAgIGg6IG51bWJlcixcbiAgICBmaWxsQ29sb3I6IG51bWJlcixcbiAgICBsYWJlbDogc3RyaW5nLFxuICAgIG9uQ2xpY2s6ICgpID0+IHZvaWRcbiAgKTogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB7XG4gICAgY29uc3QgYyA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KTtcbiAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBnLmZpbGxTdHlsZShmaWxsQ29sb3IsIDAuOTYpO1xuICAgIGcubGluZVN0eWxlKDEuNSwgMHhmZmUwOGEsIDEpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KC13IC8gMiwgLWggLyAyLCB3LCBoLCA5KTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KC13IC8gMiwgLWggLyAyLCB3LCBoLCA5KTtcblxuICAgIGNvbnN0IHRleHRDb2xvciA9IGZpbGxDb2xvciA9PT0gMHhjOThmMmUgPyAnIzFjMTIwNycgOiAnI2Y3ZWVkNic7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIGxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEyLjVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogdGV4dENvbG9yLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgYy5hZGQoW2csIHR4dF0pO1xuICAgIGMuc2V0U2l6ZSh3LCBoKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgYy5vbigncG9pbnRlcmRvd24nLCAoX3A6IGFueSwgX2x4OiBhbnksIF9seTogYW55LCBldjogUGhhc2VyLlR5cGVzLklucHV0LkV2ZW50RGF0YSkgPT4ge1xuICAgICAgZXYuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICBvbkNsaWNrKCk7XG4gICAgfSk7XG4gICAgcmV0dXJuIGM7XG4gIH1cblxuICBwcml2YXRlIGxheW91dEFsbCh3OiBudW1iZXIsIGg6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIENvdmVyLWZpdCBiYWNrZ3JvdW5kXG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHcgLyAyMDQ4LCBoIC8gMTAyNCk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldFBvc2l0aW9uKHcgLyAyLCBoIC8gMikuc2V0U2NhbGUoYmdTY2FsZSk7XG4gICAgdGhpcy5kcnlPdmVybGF5LnNldFNpemUodywgaCk7XG5cbiAgICBjb25zdCBjb21wYWN0ID0gaCA8IDUwMCB8fCB3IDwgODYwO1xuICAgIGNvbnN0IGRlc2tZID0gY29tcGFjdCA/IGggKiAwLjUxIDogaCAqIDAuNTQ7XG4gICAgY29uc3Qgc3RhdGlvblkgPSBjb21wYWN0ID8gaCAqIDAuOTAgOiBoICogMC45MTtcblxuICAgIC8vIFVuaWZvcm0gc2NhbGUgZGVyaXZlZCBmcm9tIG9wYXF1ZSBib2R5IGhlaWdodCAofjMxNXB4KVxuICAgIGNvbnN0IHRhcmdldERlc2tIZWlnaHQgPSBQaGFzZXIuTWF0aC5DbGFtcChoICogKGNvbXBhY3QgPyAwLjI3IDogMC4yNSksIDk1LCAxNjgpO1xuICAgIGNvbnN0IHNwcml0ZVNjYWxlID0gdGFyZ2V0RGVza0hlaWdodCAvIDMxNTtcblxuICAgIGNvbnN0IGxlZnRQYWQgPSBNYXRoLm1heCg3MCwgdyAqIDAuMTQpO1xuICAgIGNvbnN0IHJpZ2h0UGFkID0gdyAtIGxlZnRQYWQ7XG4gICAgY29uc3Qgc3RlcFggPSAocmlnaHRQYWQgLSBsZWZ0UGFkKSAvIDM7XG5cbiAgICBUUkFESVRJT05TLmZvckVhY2goKHQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgZHYgPSB0aGlzLmRlc2tWaXN1YWxzW3RdO1xuICAgICAgY29uc3QgZHggPSBsZWZ0UGFkICsgc3RlcFggKiBpZHg7XG4gICAgICBkdi5jb250YWluZXIuc2V0UG9zaXRpb24oZHgsIGRlc2tZKTtcbiAgICAgIGR2LmJhc2VZID0gZGVza1k7XG4gICAgICBkdi5iYXNlU2NhbGUgPSBzcHJpdGVTY2FsZTtcbiAgICAgIGR2LnNwcml0ZS5zZXRTY2FsZShzcHJpdGVTY2FsZSk7XG5cbiAgICAgIGNvbnN0IG1ldGEgPSBUUkFESVRJT05fTUVUQVt0XTtcbiAgICAgIGR2Lm5hbWVQbGF0ZS5jbGVhcigpO1xuICAgICAgZHYubmFtZVBsYXRlLmZpbGxTdHlsZShtZXRhLmNvbG9ySW50LCAwLjkyKTtcbiAgICAgIGR2Lm5hbWVQbGF0ZS5saW5lU3R5bGUoMS41LCAweGU2Yjg1YywgMSk7XG4gICAgICBkdi5uYW1lUGxhdGUuZmlsbFJvdW5kZWRSZWN0KC01MiwgMCwgMTA0LCAyMiwgNyk7XG4gICAgICBkdi5uYW1lUGxhdGUuc3Ryb2tlUm91bmRlZFJlY3QoLTUyLCAwLCAxMDQsIDIyLCA3KTtcblxuICAgICAgZHYucmVzdEJnLmNsZWFyKCk7XG4gICAgICBkdi5yZXN0QmcuZmlsbFN0eWxlKDB4MTIyYzRhLCAwLjkyKTtcbiAgICAgIGR2LnJlc3RCZy5saW5lU3R5bGUoMS4yLCAweGU2Yjg1YywgMC45KTtcbiAgICAgIGR2LnJlc3RCZy5maWxsUm91bmRlZFJlY3QoLTM0LCAtMTIsIDY4LCAyNCwgNyk7XG4gICAgICBkdi5yZXN0Qmcuc3Ryb2tlUm91bmRlZFJlY3QoLTM0LCAtMTIsIDY4LCAyNCwgNyk7XG5cbiAgICAgIGR2LmFsZXJ0Q2hpcC5zZXRQb3NpdGlvbigwLCAtdGFyZ2V0RGVza0hlaWdodCAtIDEwKTtcbiAgICB9KTtcblxuICAgIC8vIEJvdHRvbS1sZWZ0IEVudHJhbmNlIEFyY2hpdmUgdHJheVxuICAgIGNvbnN0IHRyYXlXID0gUGhhc2VyLk1hdGguQ2xhbXAodyAqIDAuMzgsIDI2MCwgNDQwKTtcbiAgICBjb25zdCB0cmF5SCA9IGNvbXBhY3QgPyA5MiA6IDExMjtcbiAgICBjb25zdCB0cmF5WCA9IE1hdGgubWF4KHRyYXlXIC8gMiArIDE0LCB3ICogMC4yMyk7XG4gICAgY29uc3QgdHJheVkgPSBzdGF0aW9uWSAtIHRyYXlIIC8gMiArIDEyO1xuXG4gICAgdGhpcy5hcmNoaXZlUGFuZWwuc2V0UG9zaXRpb24odHJheVgsIHRyYXlZKTtcbiAgICB0aGlzLmFyY2hpdmVCZy5jbGVhcigpO1xuICAgIHRoaXMuYXJjaGl2ZUJnLmZpbGxTdHlsZSgweDBkMjIzYSwgMC44OCk7XG4gICAgdGhpcy5hcmNoaXZlQmcubGluZVN0eWxlKDIsIDB4ZTZiODVjLCAwLjk1KTtcbiAgICB0aGlzLmFyY2hpdmVCZy5maWxsUm91bmRlZFJlY3QoLXRyYXlXIC8gMiwgLXRyYXlIIC8gMiwgdHJheVcsIHRyYXlILCAxMik7XG4gICAgdGhpcy5hcmNoaXZlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLXRyYXlXIC8gMiwgLXRyYXlIIC8gMiwgdHJheVcsIHRyYXlILCAxMik7XG4gICAgdGhpcy5hcmNoaXZlVGl0bGUuc2V0UG9zaXRpb24oMCwgLXRyYXlIIC8gMiArIDEzKTtcbiAgICB0aGlzLmFyY2hpdmVQYW5lbC5zZXREYXRhKCd0cmF5VycsIHRyYXlXKTtcbiAgICB0aGlzLmFyY2hpdmVQYW5lbC5zZXREYXRhKCd0cmF5SCcsIHRyYXlIKTtcblxuICAgIC8vIEJvdHRvbS1jZW50ZXIgR3JhbmQgSGFsbCBBc3Ryb2xhYmUgKGNlbnRlcmVkIG92ZXIgZmxvb3Igc3RhciBtZWRhbGxpb24pXG4gICAgY29uc3QgYXN0cm9TY2FsZSA9IHNwcml0ZVNjYWxlICogMC44ODtcbiAgICB0aGlzLmFzdHJvbGFiZUNvbnRhaW5lci5zZXRQb3NpdGlvbih3ICogMC41NCwgc3RhdGlvblkgLSAxMCk7XG4gICAgdGhpcy5hc3Ryb2xhYmVTcHJpdGUuc2V0U2NhbGUoYXN0cm9TY2FsZSk7XG4gICAgY29uc3QgYXN0cm9IID0gMzE4ICogYXN0cm9TY2FsZTtcbiAgICB0aGlzLmFzdHJvbGFiZUJhZGdlLnNldFBvc2l0aW9uKDAsIC1hc3Ryb0ggLSA4KTtcbiAgICB0aGlzLnZpc2l0b3JCdG4uc2V0UG9zaXRpb24oMCwgLWFzdHJvSCAtIDQyKTtcblxuICAgIC8vIEJvdHRvbS1yaWdodCBTYW1hcmthbmQgUGFwZXIgTWlsbFxuICAgIGNvbnN0IG1pbGxTY2FsZSA9IHNwcml0ZVNjYWxlICogMC45NDtcbiAgICB0aGlzLm1pbGxDb250YWluZXIuc2V0UG9zaXRpb24odyAqIDAuODQsIHN0YXRpb25ZIC0gMTIpO1xuICAgIHRoaXMubWlsbFNwcml0ZS5zZXRTY2FsZShtaWxsU2NhbGUpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWJ1aWxkU2Nyb2xsQ2FyZHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc2Nyb2xsQ2FyZHMpIHtcbiAgICAgIGMuY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy5zY3JvbGxDYXJkcyA9IFtdO1xuXG4gICAgaWYgKCF0aGlzLmFyY2hpdmVQYW5lbCkgcmV0dXJuO1xuICAgIGNvbnN0IHRyYXlXID0gKHRoaXMuYXJjaGl2ZVBhbmVsLmdldERhdGEoJ3RyYXlXJykgYXMgbnVtYmVyKSB8fCAzNDA7XG4gICAgY29uc3QgdHJheUggPSAodGhpcy5hcmNoaXZlUGFuZWwuZ2V0RGF0YSgndHJheUgnKSBhcyBudW1iZXIpIHx8IDEwNDtcbiAgICBjb25zdCBzbG90Q291bnQgPSA0O1xuICAgIGNvbnN0IGNhcmRXID0gTWF0aC5mbG9vcigodHJheVcgLSAyNikgLyBzbG90Q291bnQpIC0gNDtcbiAgICBjb25zdCBjYXJkSCA9IHRyYXlIIC0gMzA7XG4gICAgY29uc3Qgc3RhcnRYID0gLXRyYXlXIC8gMiArIDEzICsgY2FyZFcgLyAyO1xuXG4gICAgdGhpcy5zaW0ucXVldWUuZm9yRWFjaCgobXMsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgbWV0YSA9IFRSQURJVElPTl9NRVRBW21zLnRyYWRpdGlvbl07XG4gICAgICBjb25zdCBjeCA9IHRoaXMuYXJjaGl2ZVBhbmVsLnggKyBzdGFydFggKyBpZHggKiAoY2FyZFcgKyA0KTtcbiAgICAgIGNvbnN0IGN5ID0gdGhpcy5hcmNoaXZlUGFuZWwueSArIDEwO1xuXG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoY3gsIGN5KS5zZXREZXB0aCgyMCk7XG4gICAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBpY29uID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTEwLCAnc2Nyb2xsX2ljb24nKS5zZXRTY2FsZShNYXRoLm1pbigwLjE4LCBjYXJkSCAvIDQyMCkpO1xuXG4gICAgICBjb25zdCB0YWdCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICB0YWdCZy5maWxsU3R5bGUobWV0YS5jb2xvckludCwgMC45Nik7XG4gICAgICB0YWdCZy5maWxsUm91bmRlZFJlY3QoLWNhcmRXIC8gMiArIDQsIDgsIGNhcmRXIC0gOCwgMTcsIDUpO1xuXG4gICAgICBjb25zdCB0YWdUZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMTYuNSwgbWV0YS5sYWJlbC50b1VwcGVyQ2FzZSgpLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMC41cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb25zdCB0aXRsZVRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAzMSwgbXMudG9waWMsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEwcHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzI0MWExMCcsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtiZywgaWNvbiwgdGFnQmcsIHRhZ1RleHQsIHRpdGxlVGV4dF0pO1xuICAgICAgY29udGFpbmVyLnNldFNpemUoY2FyZFcsIGNhcmRIKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgICAgdGhpcy5zZngudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zZngucGxheSgncGFyY2htZW50Jyk7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRTY3JvbGxJZCA9IG1zLmlkO1xuICAgICAgICB0aGlzLmRyYWdnaW5nU2Nyb2xsSWQgPSBtcy5pZDtcbiAgICAgICAgdGhpcy5kcmFnUG9pbnRlclBvcy54ID0gcG9pbnRlci54O1xuICAgICAgICB0aGlzLmRyYWdQb2ludGVyUG9zLnkgPSBwb2ludGVyLnk7XG4gICAgICAgIGNvbnRhaW5lci5zZXREZXB0aCgzNSk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5zY3JvbGxDYXJkcy5wdXNoKHtcbiAgICAgICAgbWFudXNjcmlwdDogbXMsXG4gICAgICAgIGNvbnRhaW5lcixcbiAgICAgICAgYmcsXG4gICAgICAgIGljb24sXG4gICAgICAgIHRhZ0JnLFxuICAgICAgICB0YWdUZXh0LFxuICAgICAgICB0aXRsZVRleHQsXG4gICAgICAgIGhvbWVYOiBjeCxcbiAgICAgICAgaG9tZVk6IGN5LFxuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaFNjcm9sbERyYWcocHg6IG51bWJlciwgcHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGlkID0gdGhpcy5kcmFnZ2luZ1Njcm9sbElkO1xuICAgIHRoaXMuZHJhZ2dpbmdTY3JvbGxJZCA9IG51bGw7XG4gICAgaWYgKCFpZCkgcmV0dXJuO1xuXG4gICAgLy8gRmluZCBjbG9zZXN0IGRlc2sgd2l0aGluIGRyb3AgcmFkaXVzXG4gICAgbGV0IGJlc3RUcmFkaXRpb246IFRyYWRpdGlvbiB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IDExNTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgVFJBRElUSU9OUykge1xuICAgICAgY29uc3QgZHYgPSB0aGlzLmRlc2tWaXN1YWxzW3RdO1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4ocHgsIHB5LCBkdi5jb250YWluZXIueCwgZHYuY29udGFpbmVyLnkgLSA1NSk7XG4gICAgICBpZiAoZGlzdCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZGlzdDtcbiAgICAgICAgYmVzdFRyYWRpdGlvbiA9IHQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGJlc3RUcmFkaXRpb24pIHtcbiAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLmFzc2lnbk1hbnVzY3JpcHQoaWQsIGJlc3RUcmFkaXRpb24pO1xuICAgICAgaWYgKHJlcy5vaykge1xuICAgICAgICB0aGlzLnNlbGVjdGVkU2Nyb2xsSWQgPSBudWxsO1xuICAgICAgfSBlbHNlIGlmIChyZXMucmVhc29uKSB7XG4gICAgICAgIHRoaXMuc2Z4LnBsYXkoJ2FsZXJ0JywgeyB2b2x1bWU6IDAuNDUgfSk7XG4gICAgICAgIHRoaXMuY2Iub25Ub2FzdChyZXMucmVhc29uKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTbmFwIHJlbWFpbmluZyBjYXJkcyBob21lXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuc2Nyb2xsQ2FyZHMpIHtcbiAgICAgIGMuY29udGFpbmVyLnNldFBvc2l0aW9uKGMuaG9tZVgsIGMuaG9tZVkpLnNldERlcHRoKDIwKTtcbiAgICB9XG4gIH1cblxuICBzZWxlY3RGaXJzdFNjcm9sbCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zaW0ucXVldWUubGVuZ3RoID09PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5zZWxlY3RlZFNjcm9sbElkID0gdGhpcy5zaW0ucXVldWVbMF0uaWQ7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHNwYXduR29sZEJ1cnN0KHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmdsZSA9IChNYXRoLlBJICogMiAqIGkpIC8gY291bnQgKyBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTAuMiwgMC4yKTtcbiAgICAgIGNvbnN0IHNwZWVkID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDM1LCAxMTApO1xuICAgICAgY29uc3QgcCA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMi41LCA1KSwgY29sb3IsIDAuOTUpLnNldERlcHRoKDQwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHAsXG4gICAgICAgIHg6IHggKyBNYXRoLmNvcyhhbmdsZSkgKiBzcGVlZCxcbiAgICAgICAgeTogeSArIE1hdGguc2luKGFuZ2xlKSAqIHNwZWVkIC0gMTgsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBzY2FsZTogMC4yLFxuICAgICAgICBkdXJhdGlvbjogUGhhc2VyLk1hdGguQmV0d2Vlbig0ODAsIDgyMCksXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gcC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtZXNzYWdlOiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgbWVzc2FnZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMGQxYjJhJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoNDUpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHkgLSA0MixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDE0NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLmFuaW1UaW1lICs9IGR0O1xuXG4gICAgLy8gQWR2YW5jZSBkZXRlcm1pbmlzdGljIHNpbXVsYXRpb25cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIC8vIEFtYmllbnQgc3VuYmVhbSBkdXN0IG1vdGVzXG4gICAgZm9yIChjb25zdCBkIG9mIHRoaXMuZHVzdFBhcnRpY2xlcykge1xuICAgICAgZC5jaXJjbGUueCArPSAoZC52eCArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKyBkLnBoYXNlKSAqIDQpICogZHQ7XG4gICAgICBkLmNpcmNsZS55ICs9IGQudnkgKiBkdDtcbiAgICAgIGlmIChkLmNpcmNsZS55IDwgMzApIHtcbiAgICAgICAgZC5jaXJjbGUueSA9IHRoaXMuc2NhbGUuaGVpZ2h0IC0gMjA7XG4gICAgICAgIGQuY2lyY2xlLnggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDMwLCBNYXRoLm1heCg2MCwgdGhpcy5zY2FsZS53aWR0aCAtIDMwKSk7XG4gICAgICB9XG4gICAgICBpZiAoZC5jaXJjbGUueCA8IDEwKSBkLmNpcmNsZS54ID0gdGhpcy5zY2FsZS53aWR0aCAtIDEwO1xuICAgICAgaWYgKGQuY2lyY2xlLnggPiB0aGlzLnNjYWxlLndpZHRoIC0gMTApIGQuY2lyY2xlLnggPSAxMDtcbiAgICB9XG5cbiAgICAvLyBEcnkgc2Vhc29uIGdvbGRlbi1hbWJlciBhdG1vc3BoZXJpYyB0aW50XG4gICAgY29uc3QgdGFyZ2V0RHJ5QWxwaGEgPSB0aGlzLnNpbS5nZXRTZWFzb24oKSA9PT0gJ2RyeScgPyAwLjE0IDogMDtcbiAgICB0aGlzLmRyeU92ZXJsYXkuYWxwaGEgKz0gKHRhcmdldERyeUFscGhhIC0gdGhpcy5kcnlPdmVybGF5LmFscGhhKSAqIE1hdGgubWluKDEsIGR0ICogMyk7XG5cbiAgICAvLyBTZWxlY3RlZCBzY3JvbGwgdHJhZGl0aW9uIChmb3IgbWF0Y2hpbmcgYXJjaCBoaWdobGlnaHQpXG4gICAgY29uc3QgYWN0aXZlU2Nyb2xsID0gdGhpcy5zaW0ucXVldWUuZmluZCgobSkgPT4gbS5pZCA9PT0gdGhpcy5zZWxlY3RlZFNjcm9sbElkKTtcblxuICAgIC8vIFVwZGF0ZSA0IFRyYW5zbGF0aW9uIERlc2tzXG4gICAgZm9yIChjb25zdCB0IG9mIFRSQURJVElPTlMpIHtcbiAgICAgIGNvbnN0IGRlc2sgPSB0aGlzLnNpbS5kZXNrc1t0XTtcbiAgICAgIGNvbnN0IGR2ID0gdGhpcy5kZXNrVmlzdWFsc1t0XTtcbiAgICAgIGNvbnN0IG1ldGEgPSBUUkFESVRJT05fTUVUQVt0XTtcblxuICAgICAgLy8gU3VidGxlIHNjaG9sYXIgbGlmZSBhbmltYXRpb25cbiAgICAgIGlmIChkZXNrLmFjdGl2ZU1hbnVzY3JpcHQgJiYgIWRlc2sud2FpdGluZ0ZvclBhcGVyICYmICFkZXNrLnJlc3RpbmcgJiYgIWRlc2suZGViYXRlKSB7XG4gICAgICAgIGNvbnN0IGJvYiA9IE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2LjUgKyBUUkFESVRJT05TLmluZGV4T2YodCkpICogMC4wMTg7XG4gICAgICAgIGR2LnNwcml0ZS5zZXRTY2FsZShkdi5iYXNlU2NhbGUgKiAoMSArIGJvYiAqIDAuNSksIGR2LmJhc2VTY2FsZSAqICgxIC0gYm9iKSk7XG4gICAgICB9IGVsc2UgaWYgKGRlc2sucmVzdGluZykge1xuICAgICAgICBkdi5zcHJpdGUuc2V0U2NhbGUoZHYuYmFzZVNjYWxlICogMC45OCwgZHYuYmFzZVNjYWxlICogMC45Nik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBpZGxlID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuMSArIFRSQURJVElPTlMuaW5kZXhPZih0KSkgKiAwLjAwODtcbiAgICAgICAgZHYuc3ByaXRlLnNldFNjYWxlKGR2LmJhc2VTY2FsZSwgZHYuYmFzZVNjYWxlICogKDEgKyBpZGxlKSk7XG4gICAgICB9XG5cbiAgICAgIC8vIEhpZ2hsaWdodCBhcmNoIGlmIG1hdGNoaW5nIHNjcm9sbCBpcyBzZWxlY3RlZC9kcmFnZ2VkXG4gICAgICBkdi5hcmNoR2xvdy5jbGVhcigpO1xuICAgICAgaWYgKGFjdGl2ZVNjcm9sbCAmJiBhY3RpdmVTY3JvbGwudHJhZGl0aW9uID09PSB0ICYmICFkZXNrLmFjdGl2ZU1hbnVzY3JpcHQgJiYgIWRlc2suZGViYXRlKSB7XG4gICAgICAgIGNvbnN0IHB1bHNlID0gMC40NSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNyk7XG4gICAgICAgIGR2LmFyY2hHbG93LmZpbGxTdHlsZShtZXRhLmFjY2VudEludCwgcHVsc2UgKiAwLjI1KTtcbiAgICAgICAgZHYuYXJjaEdsb3cubGluZVN0eWxlKDMsIDB4ZmZlMDhhLCBwdWxzZSk7XG4gICAgICAgIGR2LmFyY2hHbG93LmZpbGxSb3VuZGVkUmVjdCgtNzIsIC0xNDgsIDE0NCwgMTUyLCAyNCk7XG4gICAgICAgIGR2LmFyY2hHbG93LnN0cm9rZVJvdW5kZWRSZWN0KC03MiwgLTE0OCwgMTQ0LCAxNTIsIDI0KTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zaW0uaW5zcGlyZWRUaW1lciA+IDApIHtcbiAgICAgICAgZHYuYXJjaEdsb3cubGluZVN0eWxlKDIsIDB4ZmZlMDhhLCAwLjQ1KTtcbiAgICAgICAgZHYuYXJjaEdsb3cuc3Ryb2tlUm91bmRlZFJlY3QoLTY4LCAtMTQ0LCAxMzYsIDE0NiwgMjIpO1xuICAgICAgfVxuXG4gICAgICAvLyBTdGFtaW5hIGJhclxuICAgICAgY29uc3QgcmF0aW8gPSBQaGFzZXIuTWF0aC5DbGFtcChkZXNrLnN0YW1pbmEgLyAxMDAsIDAsIDEpO1xuICAgICAgZHYuc3RhbWluYUZpbGwud2lkdGggPSA5MiAqIHJhdGlvO1xuICAgICAgZHYuc3RhbWluYUZpbGwuZmlsbENvbG9yID0gcmF0aW8gPiAwLjU1ID8gMHgzM2I1YWQgOiByYXRpbyA+IDAuMyA/IDB4ZTZiODVjIDogMHhkOTQ4NDg7XG5cbiAgICAgIC8vIFRyYW5zbGF0aW9uIHByb2dyZXNzIGJhclxuICAgICAgaWYgKGRlc2suYWN0aXZlTWFudXNjcmlwdCkge1xuICAgICAgICBkdi5wcm9ncmVzc0JnLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIGR2LnByb2dyZXNzRmlsbC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICBkdi5wcm9ncmVzc0ZpbGwud2lkdGggPSA5MiAqIFBoYXNlci5NYXRoLkNsYW1wKGRlc2sucHJvZ3Jlc3MsIDAsIDEpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZHYucHJvZ3Jlc3NCZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgZHYucHJvZ3Jlc3NGaWxsLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuXG4gICAgICAvLyBSZXN0IGJ1dHRvbiBsYWJlbFxuICAgICAgZHYucmVzdExhYmVsLnNldFRleHQoZGVzay5yZXN0aW5nID8gJ1Jlc3VtZScgOiAnUmVzdCcpO1xuXG4gICAgICAvLyBBbGVydCBjaGlwIChEZWJhdGUgLyBOZWVkIFBhcGVyIC8gRmF0aWd1ZWQgLyBSZXN0aW5nKVxuICAgICAgaWYgKGRlc2suZGViYXRlKSB7XG4gICAgICAgIHRoaXMuc2hvd0Rlc2tBbGVydChkdiwgJ0RlYmF0ZSEgTWVkaWF0ZScsIDB4ZmZjODU3LCAnIzFiMTEwNicpO1xuICAgICAgfSBlbHNlIGlmIChkZXNrLndhaXRpbmdGb3JQYXBlcikge1xuICAgICAgICB0aGlzLnNob3dEZXNrQWxlcnQoZHYsICdOZWVkIFBhcGVyIScsIDB4ZTc2ZjUxLCAnI2ZmZmZmZicpO1xuICAgICAgfSBlbHNlIGlmIChkZXNrLnJlc3RpbmcpIHtcbiAgICAgICAgdGhpcy5zaG93RGVza0FsZXJ0KGR2LCAnUmVzdGluZy4uLicsIDB4MmE5ZDhmLCAnI2ZmZmZmZicpO1xuICAgICAgfSBlbHNlIGlmIChkZXNrLnN0YW1pbmEgPCAzMCAmJiBkZXNrLmFjdGl2ZU1hbnVzY3JpcHQpIHtcbiAgICAgICAgdGhpcy5zaG93RGVza0FsZXJ0KGR2LCAnRmF0aWd1ZWQhIFJlc3QnLCAweGQ5NDg0OCwgJyNmZmZmZmYnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGR2LmFsZXJ0Q2hpcC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgU2Nyb2xsIENhcmRzICYgRHJhZyBUZXRoZXJcbiAgICB0aGlzLnRldGhlckdmeC5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLnNjcm9sbENhcmRzKSB7XG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gYy5tYW51c2NyaXB0LmlkID09PSB0aGlzLnNlbGVjdGVkU2Nyb2xsSWQ7XG4gICAgICBjb25zdCBpc0RyYWdnaW5nID0gYy5tYW51c2NyaXB0LmlkID09PSB0aGlzLmRyYWdnaW5nU2Nyb2xsSWQ7XG4gICAgICBjb25zdCB3ID0gYy5jb250YWluZXIud2lkdGg7XG4gICAgICBjb25zdCBoID0gYy5jb250YWluZXIuaGVpZ2h0O1xuXG4gICAgICBjLmJnLmNsZWFyKCk7XG4gICAgICBjLmJnLmZpbGxTdHlsZSgweGY3ZWVkNiwgMC45Nik7XG4gICAgICBjLmJnLmxpbmVTdHlsZShpc1NlbGVjdGVkID8gMyA6IDEuNSwgaXNTZWxlY3RlZCA/IDB4ZmZlMDhhIDogMHg5Yzc0MmIsIDEpO1xuICAgICAgYy5iZy5maWxsUm91bmRlZFJlY3QoLXcgLyAyLCAtaCAvIDIsIHcsIGgsIDgpO1xuICAgICAgYy5iZy5zdHJva2VSb3VuZGVkUmVjdCgtdyAvIDIsIC1oIC8gMiwgdywgaCwgOCk7XG5cbiAgICAgIGlmIChpc0RyYWdnaW5nKSB7XG4gICAgICAgIGMuY29udGFpbmVyLnNldFBvc2l0aW9uKHRoaXMuZHJhZ1BvaW50ZXJQb3MueCwgdGhpcy5kcmFnUG9pbnRlclBvcy55KTtcbiAgICAgICAgY29uc3QgdGFyZ2V0RGVzayA9IHRoaXMuZGVza1Zpc3VhbHNbYy5tYW51c2NyaXB0LnRyYWRpdGlvbl07XG4gICAgICAgIGlmICh0YXJnZXREZXNrKSB7XG4gICAgICAgICAgdGhpcy50ZXRoZXJHZngubGluZVN0eWxlKDMsIDB4ZmZlMDhhLCAwLjcpO1xuICAgICAgICAgIHRoaXMudGV0aGVyR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHRoaXMudGV0aGVyR2Z4Lm1vdmVUbyh0aGlzLmRyYWdQb2ludGVyUG9zLngsIHRoaXMuZHJhZ1BvaW50ZXJQb3MueSk7XG4gICAgICAgICAgdGhpcy50ZXRoZXJHZngubGluZVRvKHRhcmdldERlc2suY29udGFpbmVyLngsIHRhcmdldERlc2suY29udGFpbmVyLnkgLSA1NSk7XG4gICAgICAgICAgdGhpcy50ZXRoZXJHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQXN0cm9sYWJlIEJyZWFrdGhyb3VnaCBnbG93ICYgYmFkZ2VzXG4gICAgY29uc3QgcmVhZHlDb3VudCA9IHRoaXMuc2ltLmdldFJlYWR5QnJlYWt0aHJvdWdocygpLmxlbmd0aDtcbiAgICB0aGlzLmFzdHJvbGFiZUF1cmEuY2xlYXIoKTtcbiAgICBpZiAocmVhZHlDb3VudCA+IDApIHtcbiAgICAgIGNvbnN0IHAgPSAwLjQgKyAwLjM1ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDUuNSk7XG4gICAgICB0aGlzLmFzdHJvbGFiZUF1cmEuZmlsbFN0eWxlKDB4ZmZlMDhhLCBwICogMC4yNSk7XG4gICAgICB0aGlzLmFzdHJvbGFiZUF1cmEubGluZVN0eWxlKDMsIDB4ZmZlMDhhLCBwKTtcbiAgICAgIHRoaXMuYXN0cm9sYWJlQXVyYS5maWxsQ2lyY2xlKDAsIC02NCwgNTgpO1xuICAgICAgdGhpcy5hc3Ryb2xhYmVBdXJhLnN0cm9rZUNpcmNsZSgwLCAtNjQsIDU4KTtcbiAgICAgIHRoaXMuYXN0cm9sYWJlQmFkZ2VUZXh0LnNldFRleHQoYENvbWJpbmUhICgke3JlYWR5Q291bnR9KWApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmFzdHJvbGFiZUJhZGdlVGV4dC5zZXRUZXh0KGBHcmFuZCBIYWxsICgke3RoaXMuc2ltLnVubG9ja2VkQnJlYWt0aHJvdWdocy5zaXplfS82KWApO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNpbS5jb3VydHlhcmRDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMuY291cnR5YXJkQnRuTGFiZWwuc2V0VGV4dChgV29ya3Nob3AgKCR7TWF0aC5jZWlsKHRoaXMuc2ltLmNvdXJ0eWFyZENvb2xkb3duKX1zKWApO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zaW0uaW5zcGlyZWRUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuY291cnR5YXJkQnRuTGFiZWwuc2V0VGV4dChgSW5zcGlyZWQhICR7TWF0aC5jZWlsKHRoaXMuc2ltLmluc3BpcmVkVGltZXIpfXNgKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5jb3VydHlhcmRCdG5MYWJlbC5zZXRUZXh0KCdUZXN0IFRoZW9yeScpO1xuICAgIH1cblxuICAgIHRoaXMudmlzaXRvckJ0bi5zZXRWaXNpYmxlKEJvb2xlYW4odGhpcy5zaW0uYWN0aXZlVmlzaXRvcikpO1xuICAgIGlmICh0aGlzLnNpbS5hY3RpdmVWaXNpdG9yKSB7XG4gICAgICB0aGlzLnZpc2l0b3JCdG4uc2NhbGUgPSAxICsgMC4wNCAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2KTtcbiAgICB9XG5cbiAgICAvLyBQYXBlciBNaWxsIGxpdmUgbGFiZWxcbiAgICB0aGlzLnByZXNzQnRuTGFiZWwuc2V0VGV4dChgUHJlc3MgKyR7dGhpcy5zaW0uZ2V0UGFwZXJQZXJQcmVzcygpfWApO1xuICAgIHRoaXMubWlsbExhYmVsLnNldFRleHQoXG4gICAgICBgTWlsbCBcdTIwMjIgJHt0aGlzLnNpbS5wYXBlcn0gUGFwZXIke3RoaXMuc2ltLnRyYWRlUGFjdHMgPiAwID8gYCBcdTIwMjIgJHt0aGlzLnNpbS50cmFkZVBhY3RzfVBgIDogJyd9YFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHNob3dEZXNrQWxlcnQoZHY6IERlc2tWaXN1YWwsIGxhYmVsOiBzdHJpbmcsIGJnSGV4OiBudW1iZXIsIHRleHRIZXg6IHN0cmluZyk6IHZvaWQge1xuICAgIGR2LmFsZXJ0Q2hpcC5zZXRWaXNpYmxlKHRydWUpO1xuICAgIGR2LmFsZXJ0VGV4dC5zZXRUZXh0KGxhYmVsKS5zZXRDb2xvcih0ZXh0SGV4KTtcbiAgICBjb25zdCB3ID0gTWF0aC5tYXgoOTYsIGR2LmFsZXJ0VGV4dC53aWR0aCArIDIwKTtcbiAgICBkdi5hbGVydEJnLmNsZWFyKCk7XG4gICAgZHYuYWxlcnRCZy5maWxsU3R5bGUoYmdIZXgsIDAuOTYpO1xuICAgIGR2LmFsZXJ0QmcubGluZVN0eWxlKDEuNSwgMHhmZmYzYzQsIDEpO1xuICAgIGR2LmFsZXJ0QmcuZmlsbFJvdW5kZWRSZWN0KC13IC8gMiwgLTE0LCB3LCAyOCwgOSk7XG4gICAgZHYuYWxlcnRCZy5zdHJva2VSb3VuZGVkUmVjdCgtdyAvIDIsIC0xNCwgdywgMjgsIDkpO1xuICAgIGR2LmFsZXJ0Q2hpcC5zZXRTaXplKHcsIDI4KTtcbiAgICBkdi5hbGVydENoaXAueSA9IC1kdi5iYXNlU2NhbGUgKiAzMTUgLSAxMiArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2KSAqIDIuNTtcbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIEJyZWFrdGhyb3VnaERlZixcbiAgQ291cnR5YXJkRXhwZXJpbWVudCxcbiAgRGViYXRlUHJvbXB0LFxuICBUcmFkaXRpb24sXG4gIFZpc2l0aW5nUXVlc3Rpb24sXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFRyYWRpdGlvbk1ldGEge1xuICBpZDogVHJhZGl0aW9uO1xuICBsYWJlbDogc3RyaW5nO1xuICBkZXNrTmFtZTogc3RyaW5nO1xuICBzY2hvbGFyVGl0bGU6IHN0cmluZztcbiAgc3BlY2lhbHR5OiBzdHJpbmc7XG4gIHNwcml0ZUtleTogc3RyaW5nO1xuICBjb2xvckhleDogc3RyaW5nO1xuICBjb2xvckludDogbnVtYmVyO1xuICBhY2NlbnRJbnQ6IG51bWJlcjtcbiAgc2Nyb2xsVGl0bGVzOiBBcnJheTx7IHRpdGxlOiBzdHJpbmc7IHRvcGljOiBzdHJpbmcgfT47XG59XG5cbmV4cG9ydCBjb25zdCBUUkFESVRJT05TOiBUcmFkaXRpb25bXSA9IFsnZ3JlZWsnLCAnaW5kaWFuJywgJ3BlcnNpYW4nLCAnYXJhYiddO1xuXG5leHBvcnQgY29uc3QgVFJBRElUSU9OX01FVEE6IFJlY29yZDxUcmFkaXRpb24sIFRyYWRpdGlvbk1ldGE+ID0ge1xuICBncmVlazoge1xuICAgIGlkOiAnZ3JlZWsnLFxuICAgIGxhYmVsOiAnR3JlZWsnLFxuICAgIGRlc2tOYW1lOiAnR3JlZWsgQXJjaCcsXG4gICAgc2Nob2xhclRpdGxlOiAnT3B0aWNzICYgR2VvbWV0cnkgU2Nob2xhcicsXG4gICAgc3BlY2lhbHR5OiAnT3B0aWNzICYgR2VvbWV0cnknLFxuICAgIHNwcml0ZUtleTogJ3NjaG9sYXJfZ3JlZWsnLFxuICAgIGNvbG9ySGV4OiAnIzJmNmZjNCcsXG4gICAgY29sb3JJbnQ6IDB4MmY2ZmM0LFxuICAgIGFjY2VudEludDogMHg3Y2I5ZmYsXG4gICAgc2Nyb2xsVGl0bGVzOiBbXG4gICAgICB7IHRpdGxlOiAnVHJlYXRpc2Ugb24gTGlnaHQgUmF5cycsIHRvcGljOiAnT3B0aWNzJyB9LFxuICAgICAgeyB0aXRsZTogJ0VsZW1lbnRzIG9mIEdlb21ldHJ5JywgdG9waWM6ICdHZW9tZXRyeScgfSxcbiAgICAgIHsgdGl0bGU6ICdNaXJyb3JzICYgUmVmcmFjdGlvbicsIHRvcGljOiAnT3B0aWNzJyB9LFxuICAgICAgeyB0aXRsZTogJ1NwaGVyaWNhbCBIYXJtb25pZXMnLCB0b3BpYzogJ0FzdHJvbm9teScgfSxcbiAgICBdLFxuICB9LFxuICBpbmRpYW46IHtcbiAgICBpZDogJ2luZGlhbicsXG4gICAgbGFiZWw6ICdJbmRpYW4nLFxuICAgIGRlc2tOYW1lOiAnSW5kaWFuIEFyY2gnLFxuICAgIHNjaG9sYXJUaXRsZTogJ051bWVyYWxzICYgQ2FsY3VsYXRpb24gU2Nob2xhcicsXG4gICAgc3BlY2lhbHR5OiAnSGluZHUtQXJhYmljIE51bWVyYWxzJyxcbiAgICBzcHJpdGVLZXk6ICdzY2hvbGFyX2luZGlhbicsXG4gICAgY29sb3JIZXg6ICcjZDQ5NjI2JyxcbiAgICBjb2xvckludDogMHhkNDk2MjYsXG4gICAgYWNjZW50SW50OiAweGZmZTA4YSxcbiAgICBzY3JvbGxUaXRsZXM6IFtcbiAgICAgIHsgdGl0bGU6ICdTY3JvbGwgb2YgUG9zaXRpb25hbCBaZXJvJywgdG9waWM6ICdOdW1lcmFscycgfSxcbiAgICAgIHsgdGl0bGU6ICdEZWNpbWFsIFBsYWNlLVZhbHVlJywgdG9waWM6ICdBcml0aG1ldGljJyB9LFxuICAgICAgeyB0aXRsZTogJ0FzdHJvbm9taWNhbCBTaW5lIFRhYmxlcycsIHRvcGljOiAnVHJpZ29ub21ldHJ5JyB9LFxuICAgICAgeyB0aXRsZTogJ0hlcmJhbCBDb21wb3VuZGluZycsIHRvcGljOiAnQm90YW55JyB9LFxuICAgIF0sXG4gIH0sXG4gIHBlcnNpYW46IHtcbiAgICBpZDogJ3BlcnNpYW4nLFxuICAgIGxhYmVsOiAnUGVyc2lhbicsXG4gICAgZGVza05hbWU6ICdQZXJzaWFuIEFyY2gnLFxuICAgIHNjaG9sYXJUaXRsZTogJ0FzdHJvbm9teSAmIE1lZGljaW5lIFNjaG9sYXInLFxuICAgIHNwZWNpYWx0eTogJ0FzdHJvbm9teSAmIE1lZGljaW5lJyxcbiAgICBzcHJpdGVLZXk6ICdzY2hvbGFyX3BlcnNpYW4nLFxuICAgIGNvbG9ySGV4OiAnIzFmOGE3MCcsXG4gICAgY29sb3JJbnQ6IDB4MWY4YTcwLFxuICAgIGFjY2VudEludDogMHg3MGYwY2UsXG4gICAgc2Nyb2xsVGl0bGVzOiBbXG4gICAgICB7IHRpdGxlOiAnUm95YWwgU3RhciBDYXRhbG9nJywgdG9waWM6ICdBc3Ryb25vbXknIH0sXG4gICAgICB7IHRpdGxlOiAnQ2xpbmljYWwgUmVtZWRpZXMnLCB0b3BpYzogJ01lZGljaW5lJyB9LFxuICAgICAgeyB0aXRsZTogJ0Rpc3RpbGxhdGlvbiAmIEVsaXhpcnMnLCB0b3BpYzogJ1BoYXJtYWN5JyB9LFxuICAgICAgeyB0aXRsZTogJ1BsYW5ldGFyeSBPcmJpdHMnLCB0b3BpYzogJ0FzdHJvbm9teScgfSxcbiAgICBdLFxuICB9LFxuICBhcmFiOiB7XG4gICAgaWQ6ICdhcmFiJyxcbiAgICBsYWJlbDogJ0FyYWInLFxuICAgIGRlc2tOYW1lOiAnQXJhYiBBcmNoJyxcbiAgICBzY2hvbGFyVGl0bGU6ICdBbGdlYnJhICYgU3ludGhlc2lzIFNjaG9sYXInLFxuICAgIHNwZWNpYWx0eTogJ0FsZ2VicmEgJiBTeW50aGVzaXMnLFxuICAgIHNwcml0ZUtleTogJ3NjaG9sYXJfYXJhYicsXG4gICAgY29sb3JIZXg6ICcjYjgzYTQ0JyxcbiAgICBjb2xvckludDogMHhiODNhNDQsXG4gICAgYWNjZW50SW50OiAweGZmOTQ5ZCxcbiAgICBzY3JvbGxUaXRsZXM6IFtcbiAgICAgIHsgdGl0bGU6ICdCYWxhbmNpbmcgRXF1YXRpb25zJywgdG9waWM6ICdBbGdlYnJhJyB9LFxuICAgICAgeyB0aXRsZTogJ0V4cGVyaW1lbnRhbCBPcHRpY3MnLCB0b3BpYzogJ01ldGhvZCcgfSxcbiAgICAgIHsgdGl0bGU6ICdCaW1hcmlzdGFuIFdhcmQgR3VpZGUnLCB0b3BpYzogJ0hvc3BpdGFscycgfSxcbiAgICAgIHsgdGl0bGU6ICdHZW9ncmFwaGljIEF0bGFzJywgdG9waWM6ICdTeW50aGVzaXMnIH0sXG4gICAgXSxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBCUkVBS1RIUk9VR0hTOiBCcmVha3Rocm91Z2hEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnZGVjaW1hbF9zeXN0ZW0nLFxuICAgIHRpdGxlOiAnSGluZHUtQXJhYmljIERlY2ltYWwgU3lzdGVtJyxcbiAgICB0cmFkaXRpb25zOiBbJ2luZGlhbicsICdhcmFiJ10sXG4gICAgZXJhTm90ZTogJ0Z1c2luZyBJbmRpYW4gemVybyAmIHBsYWNlLXZhbHVlIG51bWVyYWxzIHdpdGggQXJhYmljIG1hdGhlbWF0aWNhbCB0cmVhdGlzZXMuJyxcbiAgICBuZXR3b3JrSW1wYWN0OiAnU3ByZWFkIGFjcm9zcyBBYmJhc2lkIHRyYWRlIHJvdXRlcyB0byBDXHUwMEYzcmRvYmEgYW5kIE1lZGl0ZXJyYW5lYW4gRXVyb3BlLicsXG4gICAgYm9udXNMYWJlbDogJysyMCUgS25vd2xlZGdlIGZyb20gZXZlcnkgdHJhbnNsYXRpb24nLFxuICAgIGJvbnVzVHlwZTogJ2tub3dsZWRnZScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2FsZ2VicmFfZm91bmRhdGlvbnMnLFxuICAgIHRpdGxlOiAnQWwtSmFiciAoRm91bmRhdGlvbnMgb2YgQWxnZWJyYSknLFxuICAgIHRyYWRpdGlvbnM6IFsnYXJhYicsICdncmVlayddLFxuICAgIGVyYU5vdGU6ICdVbml0aW5nIGdlb21ldHJpYyBwcm9vZnMgd2l0aCBzeXN0ZW1hdGljIGVxdWF0aW9uIGJhbGFuY2luZy4nLFxuICAgIG5ldHdvcmtJbXBhY3Q6ICdFc3RhYmxpc2hlZCBhbGdlYnJhIGFzIGFuIGluZGVwZW5kZW50IGJyYW5jaCBvZiBtYXRoZW1hdGljcy4nLFxuICAgIGJvbnVzTGFiZWw6ICcrMjAlIGZhc3RlciB0cmFuc2xhdGlvbiBzcGVlZCBhdCBhbGwgZGVza3MnLFxuICAgIGJvbnVzVHlwZTogJ3NwZWVkJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FtZXJhX29ic2N1cmEnLFxuICAgIHRpdGxlOiAnQ2FtZXJhIE9ic2N1cmEgJiBPcHRpY3MnLFxuICAgIHRyYWRpdGlvbnM6IFsnZ3JlZWsnLCAnYXJhYiddLFxuICAgIGVyYU5vdGU6ICdUZXN0aW5nIEdyZWVrIGxpZ2h0LXJheSB0aGVvcmllcyB0aHJvdWdoIGRhcmtlbmVkLWNoYW1iZXIgZXhwZXJpbWVudHMuJyxcbiAgICBuZXR3b3JrSW1wYWN0OiAnUHJvdmVkIHZpc2lvbiBvY2N1cnMgd2hlbiBsaWdodCBlbnRlcnMgdGhlIGV5ZSwgcGlvbmVlcmluZyBzY2llbnRpZmljIHRlc3RpbmcuJyxcbiAgICBib251c0xhYmVsOiAnU2Nob2xhcnMgdGlyZSAyMiUgbW9yZSBzbG93bHknLFxuICAgIGJvbnVzVHlwZTogJ3N0YW1pbmEnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjbGluaWNhbF9tZWRpY2luZScsXG4gICAgdGl0bGU6ICdDbGluaWNhbCBIb3NwaXRhbCBNZWRpY2luZScsXG4gICAgdHJhZGl0aW9uczogWydwZXJzaWFuJywgJ2FyYWInXSxcbiAgICBlcmFOb3RlOiAnQ29tYmluaW5nIFBlcnNpYW4gbWVkaWNhbCBsb3JlIHdpdGggb3JnYW5pemVkIEJhZ2hkYWQgdGVhY2hpbmcgaG9zcGl0YWxzLicsXG4gICAgbmV0d29ya0ltcGFjdDogJ1N0YW5kYXJkaXplZCBjbGluaWNhbCBkaWFnbm9zaXMsIHF1YXJhbnRpbmUsIGFuZCBtZWRpY2FsIGVuY3ljbG9wZWRpYXMuJyxcbiAgICBib251c0xhYmVsOiAnUmVzb2x2aW5nIGRlYmF0ZXMgZ3JhbnRzIGRvdWJsZSBzdGFtaW5hJyxcbiAgICBib251c1R5cGU6ICdkZWJhdGUnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwbGFuaXNwaGVyaWNfYXN0cm9sYWJlJyxcbiAgICB0aXRsZTogJ1BsYW5pc3BoZXJpYyBBc3Ryb2xhYmUnLFxuICAgIHRyYWRpdGlvbnM6IFsnZ3JlZWsnLCAncGVyc2lhbiddLFxuICAgIGVyYU5vdGU6ICdNZXJnaW5nIHNwaGVyaWNhbCBnZW9tZXRyeSB3aXRoIFBlcnNpYW4gc3RhciBjYXRhbG9ncyBpbiBlbmdyYXZlZCBicmFzcy4nLFxuICAgIG5ldHdvcmtJbXBhY3Q6ICdHdWlkZWQgbmF2aWdhdG9ycyBhbmQgYXN0cm9ub21lcnMgZnJvbSBCYWdoZGFkIHRvIEFsLUFuZGFsdXMuJyxcbiAgICBib251c0xhYmVsOiAnUGFwZXIgTWlsbCB5aWVsZHMgKzIgZXh0cmEgc2hlZXRzIHBlciBwcmVzcycsXG4gICAgYm9udXNUeXBlOiAncGFwZXInLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib3RhbmljYWxfcGhhcm1hY29wb2VpYScsXG4gICAgdGl0bGU6ICdCb3RhbmljYWwgUGhhcm1hY29wb2VpYScsXG4gICAgdHJhZGl0aW9uczogWydpbmRpYW4nLCAncGVyc2lhbiddLFxuICAgIGVyYU5vdGU6ICdDYXRhbG9naW5nIG1lZGljaW5hbCBoZXJicyBhbmQgZGlzdGlsbGF0aW9uIG1ldGhvZHMgYWNyb3NzIEFzaWEuJyxcbiAgICBuZXR3b3JrSW1wYWN0OiAnQ3JlYXRlZCB0aGUgZmlyc3QgbGljZW5zZWQgcGhhcm1hY2llcyBhbmQgc3RhbmRhcmRpemVkIGRydWcgZG9zYWdlcy4nLFxuICAgIGJvbnVzTGFiZWw6ICdHYXRoZXJpbmcgY290dG9uIHJhZ3MgeWllbGRzICsxIGV4dHJhIHJhZycsXG4gICAgYm9udXNUeXBlOiAncmFnJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBERUJBVEVfUFJPTVBUUzogRGViYXRlUHJvbXB0W10gPSBbXG4gIHtcbiAgICBpZDogJ2RlYl96ZXJvJyxcbiAgICB0cmFkaXRpb246ICdpbmRpYW4nLFxuICAgIHF1ZXN0aW9uOiAnU2Nob2xhcnMgZGViYXRlIGhvdyB0byByZW5kZXIgdGhlIFNhbnNrcml0IHN5bWJvbCBmb3IgZW1wdGluZXNzIChcInNodW55YVwiKTonLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgICdUcmFuc2xhdGUgYXMgXCJzaWZyXCIgKHplcm8pIHRvIHByZXNlcnZlIHBvc2l0aW9uYWwgcGxhY2UtdmFsdWUnLFxuICAgICAgJ09taXQgdGhlIHN5bWJvbCBhbmQgbGVhdmUgYSBibGFuayBzcGFjZSBpbiB0YWJsZXMnLFxuICAgIF0sXG4gICAgYmVzdEluZGV4OiAwLFxuICAgIGV4cGxhbmF0aW9uOiAnTmFtaW5nIHplcm8gXCJzaWZyXCIgcHJlc2VydmVkIGV4YWN0IHBsYWNlLXZhbHVlIGFyaXRobWV0aWMgYWNyb3NzIEJhZ2hkYWQgYW5kIEV1cm9wZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkZWJfb3B0aWNzJyxcbiAgICB0cmFkaXRpb246ICdncmVlaycsXG4gICAgcXVlc3Rpb246ICdUcmFuc2xhdG9ycyBhcmd1ZSBvdmVyIGhvdyBsaWdodCB0cmF2ZWxzIGluIGEgR3JlZWsgb3B0aWNzIHNjcm9sbDonLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgICdUZXN0IHdpdGggYSBwaW5ob2xlIGJlYW0gdG8gdmVyaWZ5IHN0cmFpZ2h0LWxpbmUgbGlnaHQgcmF5cycsXG4gICAgICAnQ29weSB0aGUgb2xkZXIgdGhlb3J5IHRoYXQgZXllcyBzaG9vdCBvdXQgaW52aXNpYmxlIHJheXMnLFxuICAgIF0sXG4gICAgYmVzdEluZGV4OiAwLFxuICAgIGV4cGxhbmF0aW9uOiAnQmFnaGRhZCBzY2hvbGFycyB0ZXN0ZWQgR3JlZWsgdGV4dHMgZXhwZXJpbWVudGFsbHkgaW5zdGVhZCBvZiBjb3B5aW5nIGVycm9ycyBibGluZGx5LicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2RlYl9hbGdlYnJhJyxcbiAgICB0cmFkaXRpb246ICdhcmFiJyxcbiAgICBxdWVzdGlvbjogJ0hvdyBzaG91bGQgd2UgdGl0bGUgdGhlIG1ldGhvZCBvZiByZXN0b3JpbmcgbmVnYXRpdmUgdGVybXMgYWNyb3NzIGFuIGVxdWF0aW9uPycsXG4gICAgb3B0aW9uczogW1xuICAgICAgJ1VzZSBcImFsLWphYnJcIiAocmVzdG9yYXRpb24pIHBhaXJlZCB3aXRoIFwiYWwtbXVxYWJhbGFcIiAoYmFsYW5jaW5nKScsXG4gICAgICAnTGlzdCBldmVyeSBhcml0aG1ldGljIGV4YW1wbGUgc2VwYXJhdGVseSB3aXRob3V0IGdlbmVyYWwgcnVsZXMnLFxuICAgIF0sXG4gICAgYmVzdEluZGV4OiAwLFxuICAgIGV4cGxhbmF0aW9uOiAnR2VuZXJhbCBydWxlcyBmb3IgYmFsYW5jaW5nIGVxdWF0aW9ucyBnYXZlIHRoZSB3b3JsZCB0aGUgd29yZCBcImFsZ2VicmFcIi4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkZWJfbWVkaWNpbmUnLFxuICAgIHRyYWRpdGlvbjogJ3BlcnNpYW4nLFxuICAgIHF1ZXN0aW9uOiAnUGh5c2ljaWFucyBkZWJhdGUgb3JnYW5pemluZyBhIFBlcnNpYW4gY2xpbmljYWwgY29tcGVuZGl1bTonLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgICdHcm91cCBzeW1wdG9tcywgcmVtZWRpZXMsIGFuZCBjbGluaWNhbCBvYnNlcnZhdGlvbnMgc3lzdGVtYXRpY2FsbHknLFxuICAgICAgJ0tlZXAgcmVtZWRpZXMgdW5pbmRleGVkIGFzIG9yYWwgbm90ZXMgZm9yIHNlbmlvciBoZWFsZXJzJyxcbiAgICBdLFxuICAgIGJlc3RJbmRleDogMCxcbiAgICBleHBsYW5hdGlvbjogJ1N5c3RlbWF0aWMgbWVkaWNhbCBlbmN5Y2xvcGVkaWFzIGJlY2FtZSBzdGFuZGFyZCB0ZXh0Ym9va3MgZm9yIGNlbnR1cmllcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkZWJfc3RhcnMnLFxuICAgIHRyYWRpdGlvbjogJ3BlcnNpYW4nLFxuICAgIHF1ZXN0aW9uOiAnQXN0cm9ub21lcnMgbm90aWNlIGEgc2xpZ2h0IHNoaWZ0IGluIG9sZGVyIFBlcnNpYW4gc3RhciB0YWJsZXM6JyxcbiAgICBvcHRpb25zOiBbXG4gICAgICAnUmUtbWVhc3VyZSBzdGFyIGFsdGl0dWRlcyBmcm9tIHRoZSBCYWdoZGFkIG9ic2VydmF0b3J5IGNvdXJ0eWFyZCcsXG4gICAgICAnS2VlcCB0aGUgb3V0ZGF0ZWQgY29vcmRpbmF0ZXMgdW5jaGFuZ2VkIHRvIGZpbmlzaCBmYXN0ZXInLFxuICAgIF0sXG4gICAgYmVzdEluZGV4OiAwLFxuICAgIGV4cGxhbmF0aW9uOiAnRnJlc2ggb2JzZXJ2YXRpb25zIHJlZmluZWQgcGxhbmV0YXJ5IHRhYmxlcyBhbmQgbmF2aWdhdGlvbiBhY3Jvc3MgdGhlIElzbGFtaWMgd29ybGQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGViX2dlb21ldHJ5JyxcbiAgICB0cmFkaXRpb246ICdncmVlaycsXG4gICAgcXVlc3Rpb246ICdUd28gc2NyaWJlcyBkaXNhZ3JlZSBvbiBhIEdyZWVrIHRlcm0gZm9yIGN1cnZlZCBtaXJyb3IgZm9jdXM6JyxcbiAgICBvcHRpb25zOiBbXG4gICAgICAnQWRkIGEgbGFiZWxlZCBnZW9tZXRyaWMgZGlhZ3JhbSBhbG9uZ3NpZGUgdGhlIEFyYWJpYyBkZWZpbml0aW9uJyxcbiAgICAgICdMZWF2ZSB0aGUgR3JlZWsgd29yZCB1bnRyYW5zbGF0ZWQgaW4gdGhlIG1hcmdpbicsXG4gICAgXSxcbiAgICBiZXN0SW5kZXg6IDAsXG4gICAgZXhwbGFuYXRpb246ICdDbGVhciBkaWFncmFtcyBhbmQgcHJlY2lzZSBBcmFiaWMgdGVybWlub2xvZ3kgbWFkZSB0ZXh0cyBhY2Nlc3NpYmxlIHRvIG5ldyBzdHVkZW50cy4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFZJU0lUSU5HX1FVRVNUSU9OUzogVmlzaXRpbmdRdWVzdGlvbltdID0gW1xuICB7XG4gICAgaWQ6ICd2aXNfcGFwZXInLFxuICAgIHZpc2l0b3JPcmlnaW46ICdWaXNpdGluZyBFbnZveSBmcm9tIFNhbWFya2FuZCcsXG4gICAgcXVlc3Rpb246ICdXaHkgZGlkIFNhbWFya2FuZCByYWctcGFwZXIgcmV2b2x1dGlvbml6ZSBzY2hvbGFyc2hpcCBhdCB0aGUgSG91c2Ugb2YgV2lzZG9tPycsXG4gICAgY2hvaWNlczogW1xuICAgICAgJ0l0IHdhcyBmYXIgbW9yZSBhZmZvcmRhYmxlIGFuZCBhYnVuZGFudCB0aGFuIHBhcmNobWVudCBvciBwYXB5cnVzLCBzY2FsaW5nIGJvb2sgY29weWluZy4nLFxuICAgICAgJ0l0IGNvdWxkIG9ubHkgYmUgd3JpdHRlbiBvbiB3aXRoIGdvbGQgbGVhZiBkdXJpbmcgd2ludGVyLicsXG4gICAgICAnSXQgcmVwbGFjZWQgdGhlIG5lZWQgZm9yIHRyYW5zbGF0b3JzIGFsdG9nZXRoZXIuJyxcbiAgICBdLFxuICAgIGNvcnJlY3RJbmRleDogMCxcbiAgICBpbnNpZ2h0OiAnUmFnLXBhcGVyIG1pbGxzIHR1cm5lZCBCYWdoZGFkIGFuZCBDXHUwMEYzcmRvYmEgaW50byBib29taW5nIGNlbnRlcnMgb2YgbGlicmFyaWVzIGFuZCBib29rcy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd2aXNfbnVtZXJhbHMnLFxuICAgIHZpc2l0b3JPcmlnaW46ICdWaXNpdGluZyBNYXRoZW1hdGljaWFuIGZyb20gQ1x1MDBGM3Jkb2JhJyxcbiAgICBxdWVzdGlvbjogJ1doYXQga2V5IGFkdmFudGFnZSBkaWQgSGluZHUtQXJhYmljIG51bWVyYWxzIGJyaW5nIHRvIEFiYmFzaWQgbWVyY2hhbnRzIGFuZCBzY2llbnRpc3RzPycsXG4gICAgY2hvaWNlczogW1xuICAgICAgJ1BsYWNlLXZhbHVlIG5vdGF0aW9uIHdpdGggemVybyBtYWRlIGNvbXBsZXggY2FsY3VsYXRpb25zIG11Y2ggZmFzdGVyIGFuZCBjbGVhcmVyLicsXG4gICAgICAnVGhleSB1c2VkIG9ubHkgc3ltYm9scyBmb3IgdGVucyBhbmQgaHVuZHJlZHMgd2l0aG91dCBzbWFsbGVyIGRpZ2l0cy4nLFxuICAgICAgJ1RoZXkgd2VyZSBjYXJ2ZWQgZXhjbHVzaXZlbHkgaW50byBoZWF2eSBtYXJibGUgdGFibGV0cy4nLFxuICAgIF0sXG4gICAgY29ycmVjdEluZGV4OiAwLFxuICAgIGluc2lnaHQ6ICdQb3NpdGlvbmFsIG5vdGF0aW9uIHdpdGggemVybyB0cmFuc2Zvcm1lZCBhY2NvdW50aW5nLCBhc3Ryb25vbXksIGFuZCBhbGdlYnJhLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Zpc19vcHRpY3MnLFxuICAgIHZpc2l0b3JPcmlnaW46ICdWaXNpdGluZyBTY2hvbGFyIGZyb20gQ2Fpcm8nLFxuICAgIHF1ZXN0aW9uOiAnSG93IGRpZCBHb2xkZW4gQWdlIG9wdGljcyBzY2hvbGFycyBhZHZhbmNlIGJleW9uZCBlYXJsaWVyIEdyZWVrIGxpZ2h0IHRoZW9yaWVzPycsXG4gICAgY2hvaWNlczogW1xuICAgICAgJ1RoZXkgcmFuIGNvbnRyb2xsZWQgZXhwZXJpbWVudHMgd2l0aCBkYXJrZW5lZCBjaGFtYmVycyBhbmQgbGVuc2VzIHRvIHRlc3QgaHlwb3RoZXNlcy4nLFxuICAgICAgJ1RoZXkgcmVsaWVkIHB1cmVseSBvbiBwb2V0cnkgdG8gZGVzY3JpYmUgc3VubGlnaHQuJyxcbiAgICAgICdUaGV5IGJhbm5lZCB0aGUgdXNlIG9mIGdsYXNzIGxlbnNlcyBpbiBjb3VydHlhcmRzLicsXG4gICAgXSxcbiAgICBjb3JyZWN0SW5kZXg6IDAsXG4gICAgaW5zaWdodDogJ0NvbnRyb2xsZWQgb2JzZXJ2YXRpb24gYW5kIHJlcGVhdGFibGUgZXhwZXJpbWVudHMgaGVscGVkIGxheSBmb3VuZGF0aW9ucyBmb3IgdGhlIHNjaWVudGlmaWMgbWV0aG9kLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3Zpc19ob3NwaXRhbHMnLFxuICAgIHZpc2l0b3JPcmlnaW46ICdWaXNpdGluZyBQaHlzaWNpYW4gZnJvbSBEYW1hc2N1cycsXG4gICAgcXVlc3Rpb246ICdXaGF0IG1hZGUgbWVkaWV2YWwgQmFnaGRhZFx1MjAxOXMgYmltYXJpc3RhbnMgKGhvc3BpdGFscykgcmVtYXJrYWJsZSBmb3IgdGhlaXIgZXJhPycsXG4gICAgY2hvaWNlczogW1xuICAgICAgJ1RoZXkgb2ZmZXJlZCBzcGVjaWFsaXplZCB3YXJkcywgbWVkaWNhbCB0cmFpbmluZywgcGhhcm1hY2llcywgYW5kIGNhcmUgZm9yIGFsbCBjaXRpemVucy4nLFxuICAgICAgJ1RoZXkgYWRtaXR0ZWQgb25seSByb3lhbCBhc3Ryb25vbWVycy4nLFxuICAgICAgJ1RoZXkgYXZvaWRlZCByZWNvcmRpbmcgcGF0aWVudCBjYXNlIGhpc3Rvcmllcy4nLFxuICAgIF0sXG4gICAgY29ycmVjdEluZGV4OiAwLFxuICAgIGluc2lnaHQ6ICdCaW1hcmlzdGFucyBjb21iaW5lZCBjb21wYXNzaW9uYXRlIGNsaW5pY2FsIGNhcmUgd2l0aCBmb3JtYWwgbWVkaWNhbCBlZHVjYXRpb24gYW5kIGxpY2Vuc2luZy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd2aXNfZXhjaGFuZ2UnLFxuICAgIHZpc2l0b3JPcmlnaW46ICdWaXNpdGluZyBMaWJyYXJpYW4gZnJvbSBBbC1BbmRhbHVzJyxcbiAgICBxdWVzdGlvbjogJ0hvdyBkaWQgdGhlIEhvdXNlIG9mIFdpc2RvbSBmb3N0ZXIgYnJlYWt0aHJvdWdocyBhY3Jvc3MgY3VsdHVyZXM/JyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICAnQnkgdHJhbnNsYXRpbmcgR3JlZWssIEluZGlhbiwgYW5kIFBlcnNpYW4gd29ya3MgaW50byBBcmFiaWMgYW5kIHN5bnRoZXNpemluZyBuZXcgaWRlYXMuJyxcbiAgICAgICdCeSBpc29sYXRpbmcgZWFjaCByZWdpb25cdTIwMTlzIG1hbnVzY3JpcHRzIGluIGxvY2tlZCB2YXVsdHMuJyxcbiAgICAgICdCeSBkaXNjYXJkaW5nIGZvcmVpZ24gdGV4dHMgYWZ0ZXIgcmVhZGluZyB0aGVtIG9uY2UuJyxcbiAgICBdLFxuICAgIGNvcnJlY3RJbmRleDogMCxcbiAgICBpbnNpZ2h0OiAnQ3Jvc3MtY3VsdHVyYWwgZXhjaGFuZ2UgcHJlc2VydmVkIGFuY2llbnQgd2lzZG9tIGFuZCBzcGFya2VkIG9yaWdpbmFsIG1lZGlldmFsIHNjaWVuY2UuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDT1VSVFlBUkRfRVhQRVJJTUVOVFM6IENvdXJ0eWFyZEV4cGVyaW1lbnRbXSA9IFtcbiAge1xuICAgIGlkOiAnZXhwX29wdGljcycsXG4gICAgdGl0bGU6ICdDYW1lcmEgT2JzY3VyYSBQaW5ob2xlIFRlc3QnLFxuICAgIGRpc2NpcGxpbmU6ICdDb3VydHlhcmQgT3B0aWNzIFdvcmtzaG9wJyxcbiAgICBpbnN0cnVjdGlvbjogJ1N0b3AgdGhlIG1vdmluZyBiZWFtIGluc2lkZSB0aGUgZ29sZGVuIGxlbnMgYXBlcnR1cmUgdG8gdmVyaWZ5IHN0cmFpZ2h0LWxpbmUgbGlnaHQgcmVmcmFjdGlvbi4nLFxuICAgIHJld2FyZFRleHQ6ICcrNDUgS25vd2xlZGdlICYgMjBzIEluc3BpcmVkIFNwZWVkIEJvb3N0IScsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2V4cF9hc3Ryb2xhYmUnLFxuICAgIHRpdGxlOiAnQnJhc3MgQXN0cm9sYWJlIFNpZ2h0aW5nJyxcbiAgICBkaXNjaXBsaW5lOiAnQ291cnR5YXJkIE9ic2VydmF0b3J5JyxcbiAgICBpbnN0cnVjdGlvbjogJ0FsaWduIHRoZSBtb3ZpbmcgYWxpZGFkZSBwb2ludGVyIGluc2lkZSB0aGUgZ29sZGVuIG1lcmlkaWFuIGFyYyB0byBjYWxpYnJhdGUgc3RhciB0YWJsZXMuJyxcbiAgICByZXdhcmRUZXh0OiAnKzQ1IEtub3dsZWRnZSAmIDIwcyBJbnNwaXJlZCBTcGVlZCBCb29zdCEnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdleHBfZGlzdGlsbCcsXG4gICAgdGl0bGU6ICdBbGVtYmljIEhlcmJhbCBEaXN0aWxsYXRpb24nLFxuICAgIGRpc2NpcGxpbmU6ICdDb3VydHlhcmQgQXBvdGhlY2FyeScsXG4gICAgaW5zdHJ1Y3Rpb246ICdTdGFiaWxpemUgdGhlIGhlYXQgZ2F1Z2UgaW5zaWRlIHRoZSBnb2xkZW4gYm9pbGluZyBiYW5kIHRvIHZlcmlmeSBhIGNsaW5pY2FsIHRpbmN0dXJlLicsXG4gICAgcmV3YXJkVGV4dDogJys0NSBLbm93bGVkZ2UgJiAyMHMgSW5zcGlyZWQgU3BlZWQgQm9vc3QhJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBQQUNUX0NPU1RTID0gWzYwLCAxMjAsIDIwMF07XG5leHBvcnQgY29uc3QgUEFQRVJfUEVSX1RSQU5TTEFUSU9OID0gMjtcbmV4cG9ydCBjb25zdCBSQUdTX1BFUl9QUkVTUyA9IDI7XG5leHBvcnQgY29uc3QgQkFTRV9QQVBFUl9QRVJfUFJFU1MgPSA2O1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQge1xuICBsb2FkU3RhdGUsXG4gIHNhdmVTdGF0ZSxcbiAgZGVsZXRlU3RhdGUsXG4gIHJlZ2lzdGVyQXV0b1NhdmUsXG59IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHtcbiAgQkFTRV9QQVBFUl9QRVJfUFJFU1MsXG4gIEJSRUFLVEhST1VHSFMsXG4gIENPVVJUWUFSRF9FWFBFUklNRU5UUyxcbiAgREVCQVRFX1BST01QVFMsXG4gIFBBQ1RfQ09TVFMsXG4gIFBBUEVSX1BFUl9UUkFOU0xBVElPTixcbiAgUkFHU19QRVJfUFJFU1MsXG4gIFRSQURJVElPTl9NRVRBLFxuICBUUkFESVRJT05TLFxuICBWSVNJVElOR19RVUVTVElPTlMsXG59IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQge1xuICBCcmVha3Rocm91Z2hEZWYsXG4gIENvdXJ0eWFyZEV4cGVyaW1lbnQsXG4gIERlc2tTdGF0ZSxcbiAgSGFsbFN0YXRlU25hcHNob3QsXG4gIE1hbnVzY3JpcHQsXG4gIFNjcmVlbk1vZGUsXG4gIFNlYXNvblR5cGUsXG4gIFRyYWRpdGlvbixcbiAgVmlzaXRpbmdRdWVzdGlvbixcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBQZXJzaXN0ZWRSdW4ge1xuICBzY2hlbWFWZXJzaW9uOiBudW1iZXI7XG4gIHNjb3JlOiBudW1iZXI7XG4gIGtub3dsZWRnZTogbnVtYmVyO1xuICBwYXBlcjogbnVtYmVyO1xuICByYWdzOiBudW1iZXI7XG4gIHRyYWRlUGFjdHM6IG51bWJlcjtcbiAgZGF5OiBudW1iZXI7XG4gIGRheVByb2dyZXNzOiBudW1iZXI7XG4gIGNvZGljZXM6IFJlY29yZDxUcmFkaXRpb24sIG51bWJlcj47XG4gIHVubG9ja2VkSWRzOiBzdHJpbmdbXTtcbiAgdG90YWxDb21wbGV0ZWQ6IG51bWJlcjtcbn1cblxuY29uc3QgU0FWRV9LRVkgPSAnYmFnaGRhZF9ydW5fdjEnO1xuY29uc3QgSElHSF9TQ09SRV9LRVkgPSAnYmFnaGRhZF9oaWdoX3Njb3JlX3YxJztcblxuZXhwb3J0IGNsYXNzIEhhbGxTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyIHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcbiAgcHVibGljIGVuZGxlc3NNb2RlID0gZmFsc2U7XG5cbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIGhpZ2hTY29yZSA9IDA7XG4gIHB1YmxpYyBrbm93bGVkZ2UgPSA0MDtcbiAgcHVibGljIHBhcGVyID0gMTQ7XG4gIHB1YmxpYyByYWdzID0gNDtcbiAgcHVibGljIHRyYWRlUGFjdHMgPSAwO1xuXG4gIHB1YmxpYyBkYXkgPSAxO1xuICBwdWJsaWMgZGF5UHJvZ3Jlc3MgPSAwOyAvLyAwLi4xLCBlYWNoIGRheSA9IDI4c1xuICBwdWJsaWMgcmVhZG9ubHkgZGF5TGVuZ3RoU2VjID0gMjg7XG5cbiAgcHVibGljIGNvZGljZXM6IFJlY29yZDxUcmFkaXRpb24sIG51bWJlcj4gPSB7XG4gICAgZ3JlZWs6IDAsXG4gICAgaW5kaWFuOiAwLFxuICAgIHBlcnNpYW46IDAsXG4gICAgYXJhYjogMCxcbiAgfTtcbiAgcHVibGljIHVubG9ja2VkQnJlYWt0aHJvdWdocyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwdWJsaWMgdG90YWxDb21wbGV0ZWQgPSAwO1xuXG4gIHB1YmxpYyBxdWV1ZTogTWFudXNjcmlwdFtdID0gW107XG4gIHB1YmxpYyBkZXNrczogUmVjb3JkPFRyYWRpdGlvbiwgRGVza1N0YXRlPjtcblxuICBwdWJsaWMgaW5zcGlyZWRUaW1lciA9IDA7XG4gIHB1YmxpYyByYWdHYXRoZXJDb29sZG93biA9IDA7XG4gIHB1YmxpYyBjb3VydHlhcmRDb29sZG93biA9IDA7XG4gIHB1YmxpYyB2aXNpdG9yVGltZXIgPSAxODtcbiAgcHVibGljIGFjdGl2ZVZpc2l0b3I6IFZpc2l0aW5nUXVlc3Rpb24gfCBudWxsID0gbnVsbDtcbiAgcHVibGljIGFjdGl2ZUV4cGVyaW1lbnRJbmRleCA9IDA7XG5cbiAgcHJpdmF0ZSBzY3JvbGxTcGF3blRpbWVyID0gMS41O1xuICBwcml2YXRlIHBhY3REZWxpdmVyeVRpbWVyID0gNjtcbiAgcHJpdmF0ZSBuYXR1cmFsUmFnVGltZXIgPSA5O1xuICBwcml2YXRlIG5leHRTY3JvbGxJZCA9IDE7XG4gIHByaXZhdGUgcm5nU2VlZCA9IDEzMzc7XG4gIHByaXZhdGUgaGFzU2F2ZWRSdW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSB1bnN1YnNjcmliZUF1dG9TYXZlOiAoKCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuZGVza3MgPSB0aGlzLmNyZWF0ZUluaXRpYWxEZXNrcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsRGVza3MoKTogUmVjb3JkPFRyYWRpdGlvbiwgRGVza1N0YXRlPiB7XG4gICAgY29uc3Qgb3V0ID0ge30gYXMgUmVjb3JkPFRyYWRpdGlvbiwgRGVza1N0YXRlPjtcbiAgICBmb3IgKGNvbnN0IHQgb2YgVFJBRElUSU9OUykge1xuICAgICAgb3V0W3RdID0ge1xuICAgICAgICB0cmFkaXRpb246IHQsXG4gICAgICAgIHNjaG9sYXJUaXRsZTogVFJBRElUSU9OX01FVEFbdF0uc2Nob2xhclRpdGxlLFxuICAgICAgICBzdGFtaW5hOiAxMDAsXG4gICAgICAgIHJlc3Rpbmc6IGZhbHNlLFxuICAgICAgICBhY3RpdmVNYW51c2NyaXB0OiBudWxsLFxuICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgY29weUVycm9yczogMCxcbiAgICAgICAgd2FpdGluZ0ZvclBhcGVyOiBmYWxzZSxcbiAgICAgICAgZGViYXRlOiBudWxsLFxuICAgICAgICBjb21wbGV0ZWRDb3VudDogMCxcbiAgICAgIH07XG4gICAgfVxuICAgIHJldHVybiBvdXQ7XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICB0aGlzLnJuZ1NlZWQgPSAodGhpcy5ybmdTZWVkICogMTY2NDUyNSArIDEwMTM5MDQyMjMpID4+PiAwO1xuICAgIHJldHVybiB0aGlzLnJuZ1NlZWQgLyAweGZmZmZmZmZmO1xuICB9XG5cbiAgYXN5bmMgaW5pdFN0b3JhZ2UoKTogUHJvbWlzZTxib29sZWFuPiB7XG4gICAgY29uc3Qgc2F2ZWRIaWdoID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oSElHSF9TQ09SRV9LRVksIDApO1xuICAgIGlmIChOdW1iZXIuaXNGaW5pdGUoc2F2ZWRIaWdoKSAmJiBzYXZlZEhpZ2ggPiAwKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IHNhdmVkSGlnaDtcbiAgICB9XG4gICAgY29uc3Qgc2F2ZWRSdW4gPSBhd2FpdCBsb2FkU3RhdGU8UGVyc2lzdGVkUnVuIHwgbnVsbD4oU0FWRV9LRVksIG51bGwpO1xuICAgIGlmIChcbiAgICAgIHNhdmVkUnVuICYmXG4gICAgICB0eXBlb2Ygc2F2ZWRSdW4gPT09ICdvYmplY3QnICYmXG4gICAgICBzYXZlZFJ1bi5zY2hlbWFWZXJzaW9uID09PSAxICYmXG4gICAgICBBcnJheS5pc0FycmF5KHNhdmVkUnVuLnVubG9ja2VkSWRzKVxuICAgICkge1xuICAgICAgdGhpcy5oYXNTYXZlZFJ1biA9IHRydWU7XG4gICAgfVxuICAgIHJldHVybiB0aGlzLmhhc1NhdmVkUnVuO1xuICB9XG5cbiAgY2FuQ29udGludWUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuaGFzU2F2ZWRSdW47XG4gIH1cblxuICBhc3luYyBjb250aW51ZVNhdmVkUnVuKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGNvbnN0IHNhdmVkUnVuID0gYXdhaXQgbG9hZFN0YXRlPFBlcnNpc3RlZFJ1biB8IG51bGw+KFNBVkVfS0VZLCBudWxsKTtcbiAgICBpZiAoIXNhdmVkUnVuIHx8IHNhdmVkUnVuLnNjaGVtYVZlcnNpb24gIT09IDEpIHtcbiAgICAgIHRoaXMuc3RhcnROZXdSdW4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5yZXNldEludGVybmFsKCk7XG4gICAgdGhpcy5zY29yZSA9IE51bWJlci5pc0Zpbml0ZShzYXZlZFJ1bi5zY29yZSkgPyBzYXZlZFJ1bi5zY29yZSA6IDA7XG4gICAgdGhpcy5rbm93bGVkZ2UgPSBOdW1iZXIuaXNGaW5pdGUoc2F2ZWRSdW4ua25vd2xlZGdlKSA/IHNhdmVkUnVuLmtub3dsZWRnZSA6IDQwO1xuICAgIHRoaXMucGFwZXIgPSBOdW1iZXIuaXNGaW5pdGUoc2F2ZWRSdW4ucGFwZXIpID8gc2F2ZWRSdW4ucGFwZXIgOiAxNDtcbiAgICB0aGlzLnJhZ3MgPSBOdW1iZXIuaXNGaW5pdGUoc2F2ZWRSdW4ucmFncykgPyBzYXZlZFJ1bi5yYWdzIDogNDtcbiAgICB0aGlzLnRyYWRlUGFjdHMgPSBOdW1iZXIuaXNGaW5pdGUoc2F2ZWRSdW4udHJhZGVQYWN0cykgPyBNYXRoLm1pbigzLCBNYXRoLm1heCgwLCBzYXZlZFJ1bi50cmFkZVBhY3RzKSkgOiAwO1xuICAgIHRoaXMuZGF5ID0gTnVtYmVyLmlzRmluaXRlKHNhdmVkUnVuLmRheSkgPyBNYXRoLm1heCgxLCBzYXZlZFJ1bi5kYXkpIDogMTtcbiAgICB0aGlzLmRheVByb2dyZXNzID0gTnVtYmVyLmlzRmluaXRlKHNhdmVkUnVuLmRheVByb2dyZXNzKSA/IE1hdGgubWluKDAuOTksIE1hdGgubWF4KDAsIHNhdmVkUnVuLmRheVByb2dyZXNzKSkgOiAwO1xuICAgIHRoaXMudG90YWxDb21wbGV0ZWQgPSBOdW1iZXIuaXNGaW5pdGUoc2F2ZWRSdW4udG90YWxDb21wbGV0ZWQpID8gc2F2ZWRSdW4udG90YWxDb21wbGV0ZWQgOiAwO1xuICAgIGZvciAoY29uc3QgdCBvZiBUUkFESVRJT05TKSB7XG4gICAgICBjb25zdCB2YWwgPSBzYXZlZFJ1bi5jb2RpY2VzPy5bdF07XG4gICAgICB0aGlzLmNvZGljZXNbdF0gPSBOdW1iZXIuaXNGaW5pdGUodmFsKSA/IE1hdGgubWF4KDAsIHZhbCkgOiAwO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGlkIG9mIHNhdmVkUnVuLnVubG9ja2VkSWRzKSB7XG4gICAgICBpZiAoQlJFQUtUSFJPVUdIUy5zb21lKChiKSA9PiBiLmlkID09PSBpZCkpIHtcbiAgICAgICAgdGhpcy51bmxvY2tlZEJyZWFrdGhyb3VnaHMuYWRkKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgdGhpcy5zZWVkU3RhcnRpbmdRdWV1ZSgpO1xuICAgIHRoaXMuc2V0dXBBdXRvU2F2ZSgpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBzdGFydE5ld1J1bigpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0SW50ZXJuYWwoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnNlZWRTdGFydGluZ1F1ZXVlKCk7XG4gICAgdm9pZCBkZWxldGVTdGF0ZShTQVZFX0tFWSk7XG4gICAgdGhpcy5oYXNTYXZlZFJ1biA9IGZhbHNlO1xuICAgIHRoaXMuc2V0dXBBdXRvU2F2ZSgpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwcml2YXRlIHJlc2V0SW50ZXJuYWwoKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVuZGxlc3NNb2RlID0gZmFsc2U7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5rbm93bGVkZ2UgPSA0MDtcbiAgICB0aGlzLnBhcGVyID0gMTQ7XG4gICAgdGhpcy5yYWdzID0gNDtcbiAgICB0aGlzLnRyYWRlUGFjdHMgPSAwO1xuICAgIHRoaXMuZGF5ID0gMTtcbiAgICB0aGlzLmRheVByb2dyZXNzID0gMDtcbiAgICB0aGlzLmNvZGljZXMgPSB7IGdyZWVrOiAwLCBpbmRpYW46IDAsIHBlcnNpYW46IDAsIGFyYWI6IDAgfTtcbiAgICB0aGlzLnVubG9ja2VkQnJlYWt0aHJvdWdocy5jbGVhcigpO1xuICAgIHRoaXMudG90YWxDb21wbGV0ZWQgPSAwO1xuICAgIHRoaXMucXVldWUgPSBbXTtcbiAgICB0aGlzLmRlc2tzID0gdGhpcy5jcmVhdGVJbml0aWFsRGVza3MoKTtcbiAgICB0aGlzLmluc3BpcmVkVGltZXIgPSAwO1xuICAgIHRoaXMucmFnR2F0aGVyQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuY291cnR5YXJkQ29vbGRvd24gPSAwO1xuICAgIHRoaXMudmlzaXRvclRpbWVyID0gMjA7XG4gICAgdGhpcy5hY3RpdmVWaXNpdG9yID0gbnVsbDtcbiAgICB0aGlzLnNjcm9sbFNwYXduVGltZXIgPSA0LjU7XG4gICAgdGhpcy5wYWN0RGVsaXZlcnlUaW1lciA9IDY7XG4gICAgdGhpcy5uYXR1cmFsUmFnVGltZXIgPSA4O1xuICAgIHRoaXMubmV4dFNjcm9sbElkID0gMTtcbiAgfVxuXG4gIHByaXZhdGUgc2VlZFN0YXJ0aW5nUXVldWUoKTogdm9pZCB7XG4gICAgLy8gU2VlZCAzIGRpdmVyc2UgbWFudXNjcmlwdHMgcmlnaHQgYXdheSBzbyB0aGUgcGxheWVyIGhhcyBpbW1lZGlhdGUgYWN0aW9uXG4gICAgdGhpcy5zcGF3bk1hbnVzY3JpcHQoJ2luZGlhbicpO1xuICAgIHRoaXMuc3Bhd25NYW51c2NyaXB0KCdhcmFiJyk7XG4gICAgdGhpcy5zcGF3bk1hbnVzY3JpcHQoJ2dyZWVrJyk7XG4gIH1cblxuICBwcml2YXRlIHNldHVwQXV0b1NhdmUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMudW5zdWJzY3JpYmVBdXRvU2F2ZSkge1xuICAgICAgdGhpcy51bnN1YnNjcmliZUF1dG9TYXZlKCk7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUgPSByZWdpc3RlckF1dG9TYXZlKFxuICAgICAgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHt9O1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIFtISUdIX1NDT1JFX0tFWV06IE1hdGgubWF4KHRoaXMuaGlnaFNjb3JlLCB0aGlzLnNjb3JlKSxcbiAgICAgICAgICBbU0FWRV9LRVldOiB0aGlzLmJ1aWxkUGVyc2lzdGVkUnVuKCksXG4gICAgICAgIH07XG4gICAgICB9LFxuICAgICAgeyBpbnRlcnZhbE1zOiAxMjAwMCB9XG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRQZXJzaXN0ZWRSdW4oKTogUGVyc2lzdGVkUnVuIHtcbiAgICByZXR1cm4ge1xuICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgIHNjb3JlOiBNYXRoLnJvdW5kKHRoaXMuc2NvcmUpLFxuICAgICAga25vd2xlZGdlOiBNYXRoLnJvdW5kKHRoaXMua25vd2xlZGdlKSxcbiAgICAgIHBhcGVyOiBNYXRoLnJvdW5kKHRoaXMucGFwZXIpLFxuICAgICAgcmFnczogTWF0aC5yb3VuZCh0aGlzLnJhZ3MpLFxuICAgICAgdHJhZGVQYWN0czogdGhpcy50cmFkZVBhY3RzLFxuICAgICAgZGF5OiB0aGlzLmRheSxcbiAgICAgIGRheVByb2dyZXNzOiBNYXRoLnJvdW5kKHRoaXMuZGF5UHJvZ3Jlc3MgKiAxMDApIC8gMTAwLFxuICAgICAgY29kaWNlczogeyAuLi50aGlzLmNvZGljZXMgfSxcbiAgICAgIHVubG9ja2VkSWRzOiBBcnJheS5mcm9tKHRoaXMudW5sb2NrZWRCcmVha3Rocm91Z2hzKSxcbiAgICAgIHRvdGFsQ29tcGxldGVkOiB0aGlzLnRvdGFsQ29tcGxldGVkLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNhdmVDaGVja3BvaW50KCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjb3JlID4gdGhpcy5oaWdoU2NvcmUpIHtcbiAgICAgIHRoaXMuaGlnaFNjb3JlID0gTWF0aC5yb3VuZCh0aGlzLnNjb3JlKTtcbiAgICAgIHZvaWQgc2F2ZVN0YXRlKEhJR0hfU0NPUkVfS0VZLCB0aGlzLmhpZ2hTY29yZSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB2b2lkIHNhdmVTdGF0ZShTQVZFX0tFWSwgdGhpcy5idWlsZFBlcnNpc3RlZFJ1bigpKTtcbiAgICB9XG4gIH1cblxuICBnZXRTZWFzb24oKTogU2Vhc29uVHlwZSB7XG4gICAgY29uc3QgY3ljbGVEYXkgPSAoKHRoaXMuZGF5IC0gMSkgJSA3KSArIDE7XG4gICAgaWYgKGN5Y2xlRGF5IDw9IDMpIHJldHVybiAnbHVzaCc7XG4gICAgaWYgKGN5Y2xlRGF5IDw9IDUpIHJldHVybiAnaGFydmVzdCc7XG4gICAgcmV0dXJuICdkcnknO1xuICB9XG5cbiAgZ2V0U2Vhc29uTGFiZWwoKTogc3RyaW5nIHtcbiAgICBjb25zdCBzID0gdGhpcy5nZXRTZWFzb24oKTtcbiAgICBjb25zdCBuYW1lID0gcyA9PT0gJ2x1c2gnID8gJ0x1c2ggU2Vhc29uJyA6IHMgPT09ICdoYXJ2ZXN0JyA/ICdIYXJ2ZXN0IFNlYXNvbicgOiAnRHJ5IFNlYXNvbic7XG4gICAgcmV0dXJuIGAke25hbWV9IFx1MjAyMiBEYXkgJHt0aGlzLmRheX1gO1xuICB9XG5cbiAgaGFzQm9udXModHlwZTogQnJlYWt0aHJvdWdoRGVmWydib251c1R5cGUnXSk6IGJvb2xlYW4ge1xuICAgIGZvciAoY29uc3QgYiBvZiBCUkVBS1RIUk9VR0hTKSB7XG4gICAgICBpZiAoYi5ib251c1R5cGUgPT09IHR5cGUgJiYgdGhpcy51bmxvY2tlZEJyZWFrdGhyb3VnaHMuaGFzKGIuaWQpKSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBnZXRSZWFkeUJyZWFrdGhyb3VnaHMoKTogQnJlYWt0aHJvdWdoRGVmW10ge1xuICAgIHJldHVybiBCUkVBS1RIUk9VR0hTLmZpbHRlcigoYikgPT4ge1xuICAgICAgaWYgKHRoaXMudW5sb2NrZWRCcmVha3Rocm91Z2hzLmhhcyhiLmlkKSkgcmV0dXJuIGZhbHNlO1xuICAgICAgY29uc3QgW3QxLCB0Ml0gPSBiLnRyYWRpdGlvbnM7XG4gICAgICByZXR1cm4gdGhpcy5jb2RpY2VzW3QxXSA+PSAxICYmIHRoaXMuY29kaWNlc1t0Ml0gPj0gMTtcbiAgICB9KTtcbiAgfVxuXG4gIGdldE5leHRQYWN0Q29zdCgpOiBudW1iZXIgfCBudWxsIHtcbiAgICBpZiAodGhpcy50cmFkZVBhY3RzID49IFBBQ1RfQ09TVFMubGVuZ3RoKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gUEFDVF9DT1NUU1t0aGlzLnRyYWRlUGFjdHNdO1xuICB9XG5cbiAgZ2V0UGFwZXJQZXJQcmVzcygpOiBudW1iZXIge1xuICAgIHJldHVybiBCQVNFX1BBUEVSX1BFUl9QUkVTUyArICh0aGlzLmhhc0JvbnVzKCdwYXBlcicpID8gMiA6IDApO1xuICB9XG5cbiAgZ2V0Q3VycmVudEV4cGVyaW1lbnQoKTogQ291cnR5YXJkRXhwZXJpbWVudCB7XG4gICAgcmV0dXJuIENPVVJUWUFSRF9FWFBFUklNRU5UU1t0aGlzLmFjdGl2ZUV4cGVyaW1lbnRJbmRleCAlIENPVVJUWUFSRF9FWFBFUklNRU5UUy5sZW5ndGhdO1xuICB9XG5cbiAgc3Bhd25NYW51c2NyaXB0KGZvcmNlZFRyYWRpdGlvbj86IFRyYWRpdGlvbik6IE1hbnVzY3JpcHQgfCBudWxsIHtcbiAgICBpZiAodGhpcy5xdWV1ZS5sZW5ndGggPj0gNCkgcmV0dXJuIG51bGw7XG4gICAgLy8gU2xpZ2h0bHkgYmlhcyB0b3dhcmQgdHJhZGl0aW9ucyBuZWVkZWQgZm9yIHJlbWFpbmluZyBicmVha3Rocm91Z2hzXG4gICAgbGV0IHRyYWRpdGlvbiA9IGZvcmNlZFRyYWRpdGlvbjtcbiAgICBpZiAoIXRyYWRpdGlvbikge1xuICAgICAgY29uc3QgbmVlZGVkOiBUcmFkaXRpb25bXSA9IFtdO1xuICAgICAgZm9yIChjb25zdCBiIG9mIEJSRUFLVEhST1VHSFMpIHtcbiAgICAgICAgaWYgKCF0aGlzLnVubG9ja2VkQnJlYWt0aHJvdWdocy5oYXMoYi5pZCkpIHtcbiAgICAgICAgICBmb3IgKGNvbnN0IHQgb2YgYi50cmFkaXRpb25zKSB7XG4gICAgICAgICAgICBpZiAodGhpcy5jb2RpY2VzW3RdID09PSAwKSBuZWVkZWQucHVzaCh0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmIChuZWVkZWQubGVuZ3RoID4gMCAmJiB0aGlzLnJhbmQoKSA8IDAuNjUpIHtcbiAgICAgICAgdHJhZGl0aW9uID0gbmVlZGVkW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBuZWVkZWQubGVuZ3RoKV07XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0cmFkaXRpb24gPSBUUkFESVRJT05TW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBUUkFESVRJT05TLmxlbmd0aCldO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IG1ldGEgPSBUUkFESVRJT05fTUVUQVt0cmFkaXRpb25dO1xuICAgIGNvbnN0IHBpY2sgPSBtZXRhLnNjcm9sbFRpdGxlc1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogbWV0YS5zY3JvbGxUaXRsZXMubGVuZ3RoKV07XG4gICAgY29uc3Qgc2Nyb2xsOiBNYW51c2NyaXB0ID0ge1xuICAgICAgaWQ6IGBtc18ke3RoaXMubmV4dFNjcm9sbElkKyt9YCxcbiAgICAgIHRyYWRpdGlvbixcbiAgICAgIHRpdGxlOiBwaWNrLnRpdGxlLFxuICAgICAgdG9waWM6IHBpY2sudG9waWMsXG4gICAgICBkdXJhdGlvblNlYzogNy41ICsgdGhpcy5yYW5kKCkgKiAyLjUsXG4gICAgICBiYXNlS25vd2xlZGdlOiAzMCxcbiAgICB9O1xuICAgIHRoaXMucXVldWUucHVzaChzY3JvbGwpO1xuICAgIHRoaXMuZW1pdCgnc2Nyb2xsQXJyaXZlZCcsIHNjcm9sbCk7XG4gICAgcmV0dXJuIHNjcm9sbDtcbiAgfVxuXG4gIGFzc2lnbk1hbnVzY3JpcHQobWFudXNjcmlwdElkOiBzdHJpbmcsIGRlc2tUcmFkaXRpb246IFRyYWRpdGlvbik6IHsgb2s6IGJvb2xlYW47IHJlYXNvbj86IHN0cmluZyB9IHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdHYW1lIG5vdCBhY3RpdmUnIH07XG4gICAgY29uc3QgaWR4ID0gdGhpcy5xdWV1ZS5maW5kSW5kZXgoKG0pID0+IG0uaWQgPT09IG1hbnVzY3JpcHRJZCk7XG4gICAgaWYgKGlkeCA9PT0gLTEpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnU2Nyb2xsIG5vIGxvbmdlciBpbiBhcmNoaXZlJyB9O1xuXG4gICAgY29uc3Qgc2Nyb2xsID0gdGhpcy5xdWV1ZVtpZHhdO1xuICAgIGlmIChzY3JvbGwudHJhZGl0aW9uICE9PSBkZXNrVHJhZGl0aW9uKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBvazogZmFsc2UsXG4gICAgICAgIHJlYXNvbjogYFJvdXRlICR7VFJBRElUSU9OX01FVEFbc2Nyb2xsLnRyYWRpdGlvbl0ubGFiZWx9IHNjcm9sbHMgdG8gdGhlICR7VFJBRElUSU9OX01FVEFbc2Nyb2xsLnRyYWRpdGlvbl0uZGVza05hbWV9IWAsXG4gICAgICB9O1xuICAgIH1cblxuICAgIGNvbnN0IGRlc2sgPSB0aGlzLmRlc2tzW2Rlc2tUcmFkaXRpb25dO1xuICAgIGlmIChkZXNrLmFjdGl2ZU1hbnVzY3JpcHQpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiBgJHtUUkFESVRJT05fTUVUQVtkZXNrVHJhZGl0aW9uXS5kZXNrTmFtZX0gaXMgYWxyZWFkeSB0cmFuc2xhdGluZyFgIH07XG4gICAgfVxuICAgIGlmIChkZXNrLmRlYmF0ZSkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdNZWRpYXRlIHRoZSBzY2hvbGFybHkgZGViYXRlIGF0IHRoaXMgZGVzayBmaXJzdCEnIH07XG4gICAgfVxuXG4gICAgdGhpcy5xdWV1ZS5zcGxpY2UoaWR4LCAxKTtcbiAgICBkZXNrLnJlc3RpbmcgPSBmYWxzZTtcbiAgICBkZXNrLmFjdGl2ZU1hbnVzY3JpcHQgPSBzY3JvbGw7XG4gICAgZGVzay5wcm9ncmVzcyA9IDA7XG4gICAgZGVzay5jb3B5RXJyb3JzID0gMDtcblxuICAgIGlmICh0aGlzLnBhcGVyID49IFBBUEVSX1BFUl9UUkFOU0xBVElPTikge1xuICAgICAgdGhpcy5wYXBlciAtPSBQQVBFUl9QRVJfVFJBTlNMQVRJT047XG4gICAgICBkZXNrLndhaXRpbmdGb3JQYXBlciA9IGZhbHNlO1xuICAgIH0gZWxzZSB7XG4gICAgICBkZXNrLndhaXRpbmdGb3JQYXBlciA9IHRydWU7XG4gICAgICB0aGlzLmVtaXQoJ2FsZXJ0JywgYCR7VFJBRElUSU9OX01FVEFbZGVza1RyYWRpdGlvbl0uZGVza05hbWV9IG5lZWRzICR7UEFQRVJfUEVSX1RSQU5TTEFUSU9OfSBQYXBlciEgUHJlc3MgY290dG9uIHJhZ3MgYXQgdGhlIE1pbGwuYCk7XG4gICAgfVxuXG4gICAgdGhpcy5lbWl0KCdtYW51c2NyaXB0QXNzaWduZWQnLCB7IGRlc2tUcmFkaXRpb24sIHNjcm9sbCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlIH07XG4gIH1cblxuICB0b2dnbGVSZXN0KGRlc2tUcmFkaXRpb246IFRyYWRpdGlvbik6IHZvaWQge1xuICAgIGNvbnN0IGRlc2sgPSB0aGlzLmRlc2tzW2Rlc2tUcmFkaXRpb25dO1xuICAgIGlmIChkZXNrLmRlYmF0ZSkgcmV0dXJuO1xuICAgIGRlc2sucmVzdGluZyA9ICFkZXNrLnJlc3Rpbmc7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHJlc29sdmVEZWJhdGUoZGVza1RyYWRpdGlvbjogVHJhZGl0aW9uLCBvcHRpb25JbmRleDogbnVtYmVyKToge1xuICAgIG9rOiBib29sZWFuO1xuICAgIGJlc3Q6IGJvb2xlYW47XG4gICAgZXhwbGFuYXRpb246IHN0cmluZztcbiAgICBib251c0tub3dsZWRnZTogbnVtYmVyO1xuICB9IHtcbiAgICBjb25zdCBkZXNrID0gdGhpcy5kZXNrc1tkZXNrVHJhZGl0aW9uXTtcbiAgICBpZiAoIWRlc2suZGViYXRlKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIGJlc3Q6IGZhbHNlLCBleHBsYW5hdGlvbjogJycsIGJvbnVzS25vd2xlZGdlOiAwIH07XG4gICAgfVxuICAgIGNvbnN0IHByb21wdCA9IGRlc2suZGViYXRlO1xuICAgIGNvbnN0IGJlc3QgPSBvcHRpb25JbmRleCA9PT0gcHJvbXB0LmJlc3RJbmRleDtcbiAgICBjb25zdCBib251c0tub3dsZWRnZSA9IGJlc3QgPyAyNSA6IDEwO1xuICAgIGNvbnN0IHN0YW1pbmFHYWluID0gKGJlc3QgPyAyMiA6IDEwKSAqICh0aGlzLmhhc0JvbnVzKCdkZWJhdGUnKSA/IDIgOiAxKTtcblxuICAgIHRoaXMua25vd2xlZGdlICs9IGJvbnVzS25vd2xlZGdlO1xuICAgIHRoaXMuc2NvcmUgKz0gYm9udXNLbm93bGVkZ2U7XG4gICAgZGVzay5zdGFtaW5hID0gTWF0aC5taW4oMTAwLCBkZXNrLnN0YW1pbmEgKyBzdGFtaW5hR2Fpbik7XG4gICAgZGVzay5kZWJhdGUgPSBudWxsO1xuXG4gICAgdGhpcy5lbWl0KCdkZWJhdGVSZXNvbHZlZCcsIHsgZGVza1RyYWRpdGlvbiwgYmVzdCwgYm9udXNLbm93bGVkZ2UgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgYmVzdCwgZXhwbGFuYXRpb246IHByb21wdC5leHBsYW5hdGlvbiwgYm9udXNLbm93bGVkZ2UgfTtcbiAgfVxuXG4gIGdhdGhlckNvdHRvblJhZ3MoKTogeyBvazogYm9vbGVhbjsgZ2FpbmVkOiBudW1iZXI7IHJlYXNvbj86IHN0cmluZyB9IHtcbiAgICBpZiAodGhpcy5yYWdHYXRoZXJDb29sZG93biA+IDApIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgZ2FpbmVkOiAwLCByZWFzb246ICdTY291dHMgYXJlIGdhdGhlcmluZyByYWdzIFx1MjAxNCB3YWl0IGEgbW9tZW50LicgfTtcbiAgICB9XG4gICAgY29uc3QgaXNEcnkgPSB0aGlzLmdldFNlYXNvbigpID09PSAnZHJ5JztcbiAgICBjb25zdCBiYXNlID0gaXNEcnkgPyAyIDogMztcbiAgICBjb25zdCBnYWluZWQgPSBiYXNlICsgKHRoaXMuaGFzQm9udXMoJ3JhZycpID8gMSA6IDApO1xuICAgIHRoaXMucmFncyArPSBnYWluZWQ7XG4gICAgdGhpcy5yYWdHYXRoZXJDb29sZG93biA9IGlzRHJ5ID8gNS4wIDogMy41O1xuICAgIHRoaXMuZW1pdCgncmFnc0dhdGhlcmVkJywgeyBnYWluZWQsIGlzRHJ5IH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIGdhaW5lZCB9O1xuICB9XG5cbiAgYnV5Q290dG9uUmFncygpOiB7IG9rOiBib29sZWFuOyBnYWluZWQ6IG51bWJlcjsgcmVhc29uPzogc3RyaW5nIH0ge1xuICAgIGNvbnN0IGNvc3QgPSB0aGlzLmdldFNlYXNvbigpID09PSAnZHJ5JyA/IDMwIDogMjA7XG4gICAgaWYgKHRoaXMua25vd2xlZGdlIDwgY29zdCkge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBnYWluZWQ6IDAsIHJlYXNvbjogYE5lZWQgJHtjb3N0fSBLbm93bGVkZ2UgdG8gdHJhZGUgZm9yIGNvdHRvbiByYWdzLmAgfTtcbiAgICB9XG4gICAgdGhpcy5rbm93bGVkZ2UgLT0gY29zdDtcbiAgICBjb25zdCBnYWluZWQgPSA0O1xuICAgIHRoaXMucmFncyArPSBnYWluZWQ7XG4gICAgdGhpcy5lbWl0KCdyYWdzR2F0aGVyZWQnLCB7IGdhaW5lZCwgaXNEcnk6IGZhbHNlIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIGdhaW5lZCB9O1xuICB9XG5cbiAgcHJlc3NQYXBlcigpOiB7IG9rOiBib29sZWFuOyBnYWluZWQ6IG51bWJlcjsgcmVhc29uPzogc3RyaW5nIH0ge1xuICAgIGlmICh0aGlzLnJhZ3MgPCBSQUdTX1BFUl9QUkVTUykge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBnYWluZWQ6IDAsIHJlYXNvbjogYE5lZWQgJHtSQUdTX1BFUl9QUkVTU30gQ290dG9uIFJhZ3MgdG8gcHJlc3MgU2FtYXJrYW5kIHBhcGVyLmAgfTtcbiAgICB9XG4gICAgdGhpcy5yYWdzIC09IFJBR1NfUEVSX1BSRVNTO1xuICAgIGNvbnN0IGdhaW5lZCA9IHRoaXMuZ2V0UGFwZXJQZXJQcmVzcygpO1xuICAgIHRoaXMucGFwZXIgKz0gZ2FpbmVkO1xuICAgIHRoaXMudHJ5UmVzdW1lUGFwZXJTdGFydmVkRGVza3MoKTtcbiAgICB0aGlzLmVtaXQoJ3BhcGVyUHJlc3NlZCcsIHsgZ2FpbmVkIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIGdhaW5lZCB9O1xuICB9XG5cbiAgc2lnblRyYWRlUGFjdCgpOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0TmV4dFBhY3RDb3N0KCk7XG4gICAgaWYgKGNvc3QgPT09IG51bGwpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnQWxsIDMgU2FtYXJrYW5kIFBhcGVyIFRyYWRlIFBhY3RzIGFyZSBhY3RpdmUhJyB9O1xuICAgIH1cbiAgICBpZiAodGhpcy5rbm93bGVkZ2UgPCBjb3N0KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogYE5lZWQgJHtjb3N0fSBLbm93bGVkZ2UgdG8gc2lnbiB0aGlzIFRyYWRlIFBhY3QuYCB9O1xuICAgIH1cbiAgICB0aGlzLmtub3dsZWRnZSAtPSBjb3N0O1xuICAgIHRoaXMudHJhZGVQYWN0cyArPSAxO1xuICAgIHRoaXMucGFwZXIgKz0gNDtcbiAgICB0aGlzLnRyeVJlc3VtZVBhcGVyU3RhcnZlZERlc2tzKCk7XG4gICAgdGhpcy5zYXZlQ2hlY2twb2ludCgpO1xuICAgIHRoaXMuZW1pdCgncGFjdFNpZ25lZCcsIHsgdHJhZGVQYWN0czogdGhpcy50cmFkZVBhY3RzIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbiAgfVxuXG4gIHVubG9ja0JyZWFrdGhyb3VnaChpZDogc3RyaW5nKTogeyBvazogYm9vbGVhbjsgZGVmPzogQnJlYWt0aHJvdWdoRGVmOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gICAgY29uc3QgZGVmID0gQlJFQUtUSFJPVUdIUy5maW5kKChiKSA9PiBiLmlkID09PSBpZCk7XG4gICAgaWYgKCFkZWYpIHJldHVybiB7IG9rOiBmYWxzZSwgcmVhc29uOiAnVW5rbm93biBicmVha3Rocm91Z2guJyB9O1xuICAgIGlmICh0aGlzLnVubG9ja2VkQnJlYWt0aHJvdWdocy5oYXMoaWQpKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0FscmVhZHkgdW5sb2NrZWQhJyB9O1xuICAgIH1cbiAgICBjb25zdCBbdDEsIHQyXSA9IGRlZi50cmFkaXRpb25zO1xuICAgIGlmICh0aGlzLmNvZGljZXNbdDFdIDwgMSB8fCB0aGlzLmNvZGljZXNbdDJdIDwgMSkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgb2s6IGZhbHNlLFxuICAgICAgICByZWFzb246IGBSZXF1aXJlcyAxICR7VFJBRElUSU9OX01FVEFbdDFdLmxhYmVsfSBhbmQgMSAke1RSQURJVElPTl9NRVRBW3QyXS5sYWJlbH0gdHJhbnNsYXRlZCBjb2RleC5gLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0aGlzLmNvZGljZXNbdDFdIC09IDE7XG4gICAgdGhpcy5jb2RpY2VzW3QyXSAtPSAxO1xuICAgIHRoaXMudW5sb2NrZWRCcmVha3Rocm91Z2hzLmFkZChpZCk7XG4gICAgdGhpcy5rbm93bGVkZ2UgKz0gODU7XG4gICAgdGhpcy5zY29yZSArPSAyMDA7XG5cbiAgICB0aGlzLmVtaXQoJ2JyZWFrdGhyb3VnaFVubG9ja2VkJywgZGVmKTtcblxuICAgIGlmICh0aGlzLnVubG9ja2VkQnJlYWt0aHJvdWdocy5zaXplID49IEJSRUFLVEhST1VHSFMubGVuZ3RoICYmICF0aGlzLmVuZGxlc3NNb2RlKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHZvaWQgZGVsZXRlU3RhdGUoU0FWRV9LRVkpO1xuICAgICAgdGhpcy5oYXNTYXZlZFJ1biA9IGZhbHNlO1xuICAgICAgaWYgKHRoaXMuc2NvcmUgPiB0aGlzLmhpZ2hTY29yZSkge1xuICAgICAgICB0aGlzLmhpZ2hTY29yZSA9IE1hdGgucm91bmQodGhpcy5zY29yZSk7XG4gICAgICAgIHZvaWQgc2F2ZVN0YXRlKEhJR0hfU0NPUkVfS0VZLCB0aGlzLmhpZ2hTY29yZSk7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXQoJ3ZpY3RvcnknKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zYXZlQ2hlY2twb2ludCgpO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIGRlZiB9O1xuICB9XG5cbiAgY29udGludWVFbmRsZXNzKCk6IHZvaWQge1xuICAgIHRoaXMuZW5kbGVzc01vZGUgPSB0cnVlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBjb21wbGV0ZUNvdXJ0eWFyZEV4cGVyaW1lbnQoc3VjY2VzczogYm9vbGVhbik6IHsga25vd2xlZGdlR2FpbmVkOiBudW1iZXI7IGluc3BpcmVkOiBib29sZWFuIH0ge1xuICAgIHRoaXMuY291cnR5YXJkQ29vbGRvd24gPSAyMjtcbiAgICB0aGlzLmFjdGl2ZUV4cGVyaW1lbnRJbmRleCArPSAxO1xuICAgIGNvbnN0IGtub3dsZWRnZUdhaW5lZCA9IHN1Y2Nlc3MgPyA0NSA6IDE1O1xuICAgIHRoaXMua25vd2xlZGdlICs9IGtub3dsZWRnZUdhaW5lZDtcbiAgICB0aGlzLnNjb3JlICs9IGtub3dsZWRnZUdhaW5lZDtcbiAgICBpZiAoc3VjY2Vzcykge1xuICAgICAgdGhpcy5pbnNwaXJlZFRpbWVyID0gMjA7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnZXhwZXJpbWVudENvbXBsZXRlZCcsIHsgc3VjY2Vzcywga25vd2xlZGdlR2FpbmVkIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHsga25vd2xlZGdlR2FpbmVkLCBpbnNwaXJlZDogc3VjY2VzcyB9O1xuICB9XG5cbiAgYW5zd2VyVmlzaXRvcihjaG9pY2VJbmRleDogbnVtYmVyKToge1xuICAgIG9rOiBib29sZWFuO1xuICAgIGNvcnJlY3Q6IGJvb2xlYW47XG4gICAgaW5zaWdodDogc3RyaW5nO1xuICAgIGtub3dsZWRnZUdhaW5lZDogbnVtYmVyO1xuICAgIHBhcGVyR2FpbmVkOiBudW1iZXI7XG4gIH0ge1xuICAgIGlmICghdGhpcy5hY3RpdmVWaXNpdG9yKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIGNvcnJlY3Q6IGZhbHNlLCBpbnNpZ2h0OiAnJywga25vd2xlZGdlR2FpbmVkOiAwLCBwYXBlckdhaW5lZDogMCB9O1xuICAgIH1cbiAgICBjb25zdCBxID0gdGhpcy5hY3RpdmVWaXNpdG9yO1xuICAgIGNvbnN0IGNvcnJlY3QgPSBjaG9pY2VJbmRleCA9PT0gcS5jb3JyZWN0SW5kZXg7XG4gICAgY29uc3Qga25vd2xlZGdlR2FpbmVkID0gY29ycmVjdCA/IDc1IDogMjU7XG4gICAgY29uc3QgcGFwZXJHYWluZWQgPSBjb3JyZWN0ID8gNiA6IDI7XG4gICAgdGhpcy5rbm93bGVkZ2UgKz0ga25vd2xlZGdlR2FpbmVkO1xuICAgIHRoaXMuc2NvcmUgKz0ga25vd2xlZGdlR2FpbmVkO1xuICAgIHRoaXMucGFwZXIgKz0gcGFwZXJHYWluZWQ7XG4gICAgdGhpcy50cnlSZXN1bWVQYXBlclN0YXJ2ZWREZXNrcygpO1xuICAgIHRoaXMuYWN0aXZlVmlzaXRvciA9IG51bGw7XG4gICAgdGhpcy52aXNpdG9yVGltZXIgPSA0MjtcbiAgICB0aGlzLmVtaXQoJ3Zpc2l0b3JBbnN3ZXJlZCcsIHsgY29ycmVjdCwga25vd2xlZGdlR2FpbmVkLCBwYXBlckdhaW5lZCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBjb3JyZWN0LCBpbnNpZ2h0OiBxLmluc2lnaHQsIGtub3dsZWRnZUdhaW5lZCwgcGFwZXJHYWluZWQgfTtcbiAgfVxuXG4gIHByaXZhdGUgdHJ5UmVzdW1lUGFwZXJTdGFydmVkRGVza3MoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCB0IG9mIFRSQURJVElPTlMpIHtcbiAgICAgIGNvbnN0IGRlc2sgPSB0aGlzLmRlc2tzW3RdO1xuICAgICAgaWYgKGRlc2suYWN0aXZlTWFudXNjcmlwdCAmJiBkZXNrLndhaXRpbmdGb3JQYXBlciAmJiB0aGlzLnBhcGVyID49IFBBUEVSX1BFUl9UUkFOU0xBVElPTikge1xuICAgICAgICB0aGlzLnBhcGVyIC09IFBBUEVSX1BFUl9UUkFOU0xBVElPTjtcbiAgICAgICAgZGVzay53YWl0aW5nRm9yUGFwZXIgPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCB8fCBkdCA8PSAwKSByZXR1cm47XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWluKGR0LCAwLjI1KTtcblxuICAgIC8vIENvb2xkb3ducyAmIGJ1ZmZzXG4gICAgaWYgKHRoaXMuaW5zcGlyZWRUaW1lciA+IDApIHRoaXMuaW5zcGlyZWRUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuaW5zcGlyZWRUaW1lciAtIGNsYW1wZWQpO1xuICAgIGlmICh0aGlzLnJhZ0dhdGhlckNvb2xkb3duID4gMCkgdGhpcy5yYWdHYXRoZXJDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMucmFnR2F0aGVyQ29vbGRvd24gLSBjbGFtcGVkKTtcbiAgICBpZiAodGhpcy5jb3VydHlhcmRDb29sZG93biA+IDApIHRoaXMuY291cnR5YXJkQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmNvdXJ0eWFyZENvb2xkb3duIC0gY2xhbXBlZCk7XG5cbiAgICAvLyBTZWFzb24gJiBEYXkgQ3ljbGVcbiAgICBjb25zdCBwcmV2U2Vhc29uID0gdGhpcy5nZXRTZWFzb24oKTtcbiAgICB0aGlzLmRheVByb2dyZXNzICs9IGNsYW1wZWQgLyB0aGlzLmRheUxlbmd0aFNlYztcbiAgICBpZiAodGhpcy5kYXlQcm9ncmVzcyA+PSAxKSB7XG4gICAgICB0aGlzLmRheVByb2dyZXNzIC09IDE7XG4gICAgICB0aGlzLmRheSArPSAxO1xuICAgICAgY29uc3QgbmV3U2Vhc29uID0gdGhpcy5nZXRTZWFzb24oKTtcbiAgICAgIGlmIChuZXdTZWFzb24gIT09IHByZXZTZWFzb24pIHtcbiAgICAgICAgaWYgKG5ld1NlYXNvbiA9PT0gJ2RyeScpIHtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NlYXNvbkNoYW5nZWQnLCB7XG4gICAgICAgICAgICBzZWFzb246IG5ld1NlYXNvbixcbiAgICAgICAgICAgIG1lc3NhZ2U6ICdEcnkgU2Vhc29uIGhhcyBhcnJpdmVkISBDb3R0b24gcmFncyBhcmUgc2NhcmNlIFx1MjAxNCB1c2UgVHJhZGUgUGFjdHMgb3IgZ2F0aGVyIHF1aWNrbHkuJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIGlmIChuZXdTZWFzb24gPT09ICdsdXNoJykge1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2Vhc29uQ2hhbmdlZCcsIHtcbiAgICAgICAgICAgIHNlYXNvbjogbmV3U2Vhc29uLFxuICAgICAgICAgICAgbWVzc2FnZTogJ0x1c2ggU2Vhc29uIHJldHVybnMhIFNhbWFya2FuZCBjb3R0b24gcmFnIGNhcmF2YW5zIGZsb3cgc3RlYWRpbHkuJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NlYXNvbkNoYW5nZWQnLCB7XG4gICAgICAgICAgICBzZWFzb246IG5ld1NlYXNvbixcbiAgICAgICAgICAgIG1lc3NhZ2U6ICdIYXJ2ZXN0IFNlYXNvbiBiZWdpbnMgXHUyMDE0IHByZXBhcmUgcGFwZXIgc3RvY2tzIGJlZm9yZSB0aGUgRHJ5IFNlYXNvbiEnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgaXNEcnkgPSB0aGlzLmdldFNlYXNvbigpID09PSAnZHJ5JztcblxuICAgIC8vIEluY29taW5nIG1hbnVzY3JpcHQgYXJyaXZhbFxuICAgIHRoaXMuc2Nyb2xsU3Bhd25UaW1lciAtPSBjbGFtcGVkO1xuICAgIGlmICh0aGlzLnNjcm9sbFNwYXduVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5zcGF3bk1hbnVzY3JpcHQoKTtcbiAgICAgIHRoaXMuc2Nyb2xsU3Bhd25UaW1lciA9IHRoaXMucXVldWUubGVuZ3RoIDw9IDEgPyA0LjUgOiA3LjU7XG4gICAgfVxuXG4gICAgLy8gTmF0dXJhbCByYWcgdHJpY2tsZSAoc2xvd2VyIGluIGRyeSBzZWFzb24pXG4gICAgdGhpcy5uYXR1cmFsUmFnVGltZXIgLT0gY2xhbXBlZDtcbiAgICBpZiAodGhpcy5uYXR1cmFsUmFnVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5yYWdzICs9IGlzRHJ5ID8gMSA6IDI7XG4gICAgICB0aGlzLm5hdHVyYWxSYWdUaW1lciA9IGlzRHJ5ID8gMTYgOiA5O1xuICAgIH1cblxuICAgIC8vIFRyYWRlIHBhY3Qgc3RlYWR5IHBhcGVyIGRlbGl2ZXJpZXMgKHJlbGlhYmxlIGV2ZW4gZHVyaW5nIERyeSBTZWFzb24hKVxuICAgIGlmICh0aGlzLnRyYWRlUGFjdHMgPiAwKSB7XG4gICAgICB0aGlzLnBhY3REZWxpdmVyeVRpbWVyIC09IGNsYW1wZWQ7XG4gICAgICBpZiAodGhpcy5wYWN0RGVsaXZlcnlUaW1lciA8PSAwKSB7XG4gICAgICAgIGNvbnN0IGRlbGl2ZXJlZCA9IHRoaXMudHJhZGVQYWN0cyAqIDM7XG4gICAgICAgIHRoaXMucGFwZXIgKz0gZGVsaXZlcmVkO1xuICAgICAgICB0aGlzLnRyeVJlc3VtZVBhcGVyU3RhcnZlZERlc2tzKCk7XG4gICAgICAgIHRoaXMuZW1pdCgncGFjdERlbGl2ZXJlZCcsIHsgZGVsaXZlcmVkIH0pO1xuICAgICAgICB0aGlzLnBhY3REZWxpdmVyeVRpbWVyID0gOTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBWaXNpdGluZyBTY2hvbGFyIGFycml2YWxcbiAgICBpZiAoIXRoaXMuYWN0aXZlVmlzaXRvcikge1xuICAgICAgdGhpcy52aXNpdG9yVGltZXIgLT0gY2xhbXBlZDtcbiAgICAgIGlmICh0aGlzLnZpc2l0b3JUaW1lciA8PSAwKSB7XG4gICAgICAgIGNvbnN0IHEgPSBWSVNJVElOR19RVUVTVElPTlNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIFZJU0lUSU5HX1FVRVNUSU9OUy5sZW5ndGgpXTtcbiAgICAgICAgdGhpcy5hY3RpdmVWaXNpdG9yID0gcTtcbiAgICAgICAgdGhpcy5lbWl0KCd2aXNpdG9yQXJyaXZlZCcsIHEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFRyYW5zbGF0aW9uIERlc2tzIHVwZGF0ZVxuICAgIGNvbnN0IHNwZWVkTXVsdCA9XG4gICAgICAodGhpcy5oYXNCb251cygnc3BlZWQnKSA/IDEuMiA6IDEuMCkgKiAodGhpcy5pbnNwaXJlZFRpbWVyID4gMCA/IDEuMzUgOiAxLjApO1xuICAgIGNvbnN0IHN0YW1pbmFEcmFpbk11bHQgPSB0aGlzLmhhc0JvbnVzKCdzdGFtaW5hJykgPyAwLjc4IDogMS4wO1xuXG4gICAgZm9yIChjb25zdCB0IG9mIFRSQURJVElPTlMpIHtcbiAgICAgIGNvbnN0IGRlc2sgPSB0aGlzLmRlc2tzW3RdO1xuXG4gICAgICBpZiAoZGVzay5kZWJhdGUpIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGlmIChkZXNrLnJlc3RpbmcpIHtcbiAgICAgICAgZGVzay5zdGFtaW5hID0gTWF0aC5taW4oMTAwLCBkZXNrLnN0YW1pbmEgKyBjbGFtcGVkICogMTYpO1xuICAgICAgICBpZiAoZGVzay5zdGFtaW5hID49IDEwMCAmJiBkZXNrLmFjdGl2ZU1hbnVzY3JpcHQpIHtcbiAgICAgICAgICBkZXNrLnJlc3RpbmcgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgaWYgKCFkZXNrLmFjdGl2ZU1hbnVzY3JpcHQpIHtcbiAgICAgICAgLy8gUGFzc2l2ZSBnZW50bGUgcmVjb3Zlcnkgd2hlbiBpZGxlXG4gICAgICAgIGRlc2suc3RhbWluYSA9IE1hdGgubWluKDEwMCwgZGVzay5zdGFtaW5hICsgY2xhbXBlZCAqIDYuNSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoZGVzay53YWl0aW5nRm9yUGFwZXIpIHtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGZhdGlndWVkID0gZGVzay5zdGFtaW5hIDwgMzA7XG4gICAgICBjb25zdCBlZmZlY3RpdmVTcGVlZCA9IHNwZWVkTXVsdCAqIChmYXRpZ3VlZCA/IDAuNTggOiAxLjApO1xuICAgICAgZGVzay5wcm9ncmVzcyArPSAoY2xhbXBlZCAqIGVmZmVjdGl2ZVNwZWVkKSAvIGRlc2suYWN0aXZlTWFudXNjcmlwdC5kdXJhdGlvblNlYztcbiAgICAgIGRlc2suc3RhbWluYSA9IE1hdGgubWF4KDAsIGRlc2suc3RhbWluYSAtIGNsYW1wZWQgKiA0LjQgKiBzdGFtaW5hRHJhaW5NdWx0KTtcblxuICAgICAgaWYgKGZhdGlndWVkKSB7XG4gICAgICAgIGRlc2suY29weUVycm9ycyArPSBjbGFtcGVkICogMC40NTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hhbmNlIGZvciBzY2hvbGFybHkgZGViYXRlIG1pZC10cmFuc2xhdGlvbiB3aGVuIGRlc2sgaGFzIGRvbmUgd29ya1xuICAgICAgaWYgKFxuICAgICAgICBkZXNrLnByb2dyZXNzID4gMC4zNSAmJlxuICAgICAgICBkZXNrLnByb2dyZXNzIDwgMC43MiAmJlxuICAgICAgICB0aGlzLnRvdGFsQ29tcGxldGVkID49IDEgJiZcbiAgICAgICAgdGhpcy5yYW5kKCkgPCBjbGFtcGVkICogKGZhdGlndWVkID8gMC4wODUgOiAwLjAzMilcbiAgICAgICkge1xuICAgICAgICBjb25zdCBwb29sID0gREVCQVRFX1BST01QVFMuZmlsdGVyKChwKSA9PiBwLnRyYWRpdGlvbiA9PT0gdCk7XG4gICAgICAgIGNvbnN0IHByb21wdCA9IHBvb2wubGVuZ3RoID4gMFxuICAgICAgICAgID8gcG9vbFtNYXRoLmZsb29yKHRoaXMucmFuZCgpICogcG9vbC5sZW5ndGgpXVxuICAgICAgICAgIDogREVCQVRFX1BST01QVFNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIERFQkFURV9QUk9NUFRTLmxlbmd0aCldO1xuICAgICAgICBkZXNrLmRlYmF0ZSA9IHByb21wdDtcbiAgICAgICAgdGhpcy5lbWl0KCdkZWJhdGVTdGFydGVkJywgeyBkZXNrVHJhZGl0aW9uOiB0LCBwcm9tcHQgfSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoZGVzay5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHRoaXMuZmluaXNoVHJhbnNsYXRpb24oZGVzayk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hUcmFuc2xhdGlvbihkZXNrOiBEZXNrU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBtcyA9IGRlc2suYWN0aXZlTWFudXNjcmlwdDtcbiAgICBpZiAoIW1zKSByZXR1cm47XG5cbiAgICBjb25zdCBzbXVkZ2VkID0gZGVzay5jb3B5RXJyb3JzID49IDEuMjtcbiAgICBjb25zdCBrbm93bGVkZ2VNdWx0ID0gKHRoaXMuaGFzQm9udXMoJ2tub3dsZWRnZScpID8gMS4yIDogMS4wKSAqIChzbXVkZ2VkID8gMC42NSA6IDEuMCk7XG4gICAgY29uc3QgZWFybmVkID0gTWF0aC5yb3VuZChtcy5iYXNlS25vd2xlZGdlICoga25vd2xlZGdlTXVsdCk7XG5cbiAgICB0aGlzLmtub3dsZWRnZSArPSBlYXJuZWQ7XG4gICAgdGhpcy5zY29yZSArPSBlYXJuZWQgKyAoc211ZGdlZCA/IDEwIDogMjUpO1xuICAgIHRoaXMuY29kaWNlc1tkZXNrLnRyYWRpdGlvbl0gKz0gMTtcbiAgICBkZXNrLmNvbXBsZXRlZENvdW50ICs9IDE7XG4gICAgdGhpcy50b3RhbENvbXBsZXRlZCArPSAxO1xuICAgIGRlc2suYWN0aXZlTWFudXNjcmlwdCA9IG51bGw7XG4gICAgZGVzay5wcm9ncmVzcyA9IDA7XG4gICAgZGVzay5jb3B5RXJyb3JzID0gMDtcblxuICAgIHRoaXMuc2F2ZUNoZWNrcG9pbnQoKTtcbiAgICB0aGlzLmVtaXQoJ3RyYW5zbGF0aW9uQ29tcGxldGVkJywge1xuICAgICAgZGVza1RyYWRpdGlvbjogZGVzay50cmFkaXRpb24sXG4gICAgICBtYW51c2NyaXB0OiBtcyxcbiAgICAgIGVhcm5lZCxcbiAgICAgIHNtdWRnZWQsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIGdldFNuYXBzaG90KCk6IEhhbGxTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBkZXNrc1NuYXAgPSB7fSBhcyBIYWxsU3RhdGVTbmFwc2hvdFsnZGVza3MnXTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgVFJBRElUSU9OUykge1xuICAgICAgY29uc3QgZCA9IHRoaXMuZGVza3NbdF07XG4gICAgICBkZXNrc1NuYXBbdF0gPSB7XG4gICAgICAgIHN0YW1pbmE6IE1hdGgucm91bmQoZC5zdGFtaW5hKSxcbiAgICAgICAgcmVzdGluZzogZC5yZXN0aW5nLFxuICAgICAgICBidXN5OiBCb29sZWFuKGQuYWN0aXZlTWFudXNjcmlwdCksXG4gICAgICAgIHByb2dyZXNzOiBNYXRoLnJvdW5kKGQucHJvZ3Jlc3MgKiAxMDApIC8gMTAwLFxuICAgICAgICB3YWl0aW5nRm9yUGFwZXI6IGQud2FpdGluZ0ZvclBhcGVyLFxuICAgICAgICBoYXNEZWJhdGU6IEJvb2xlYW4oZC5kZWJhdGUpLFxuICAgICAgICBmYXRpZ3VlZDogZC5zdGFtaW5hIDwgMzAsXG4gICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiBNYXRoLnJvdW5kKHRoaXMuc2NvcmUpLFxuICAgICAga25vd2xlZGdlOiBNYXRoLnJvdW5kKHRoaXMua25vd2xlZGdlKSxcbiAgICAgIHBhcGVyOiBNYXRoLnJvdW5kKHRoaXMucGFwZXIpLFxuICAgICAgcmFnczogTWF0aC5yb3VuZCh0aGlzLnJhZ3MpLFxuICAgICAgdHJhZGVQYWN0czogdGhpcy50cmFkZVBhY3RzLFxuICAgICAgZGF5OiB0aGlzLmRheSxcbiAgICAgIHNlYXNvbjogdGhpcy5nZXRTZWFzb24oKSxcbiAgICAgIGRheVByb2dyZXNzOiBNYXRoLnJvdW5kKHRoaXMuZGF5UHJvZ3Jlc3MgKiAxMDApIC8gMTAwLFxuICAgICAgYnJlYWt0aHJvdWdoc1VubG9ja2VkOiB0aGlzLnVubG9ja2VkQnJlYWt0aHJvdWdocy5zaXplLFxuICAgICAgdG90YWxCcmVha3Rocm91Z2hzOiBCUkVBS1RIUk9VR0hTLmxlbmd0aCxcbiAgICAgIGNvZGljZXM6IHsgLi4udGhpcy5jb2RpY2VzIH0sXG4gICAgICBxdWV1ZUNvdW50OiB0aGlzLnF1ZXVlLmxlbmd0aCxcbiAgICAgIGluc3BpcmVkVGltZXI6IE1hdGgucm91bmQodGhpcy5pbnNwaXJlZFRpbWVyICogMTApIC8gMTAsXG4gICAgICB2aXNpdG9yUHJlc2VudDogQm9vbGVhbih0aGlzLmFjdGl2ZVZpc2l0b3IpLFxuICAgICAgcmFnR2F0aGVyQ29vbGRvd246IE1hdGgucm91bmQodGhpcy5yYWdHYXRoZXJDb29sZG93biAqIDEwKSAvIDEwLFxuICAgICAgY291cnR5YXJkQ29vbGRvd246IE1hdGgucm91bmQodGhpcy5jb3VydHlhcmRDb29sZG93biAqIDEwKSAvIDEwLFxuICAgICAgZGVza3M6IGRlc2tzU25hcCxcbiAgICAgIGhpZ2hTY29yZTogTWF0aC5yb3VuZCh0aGlzLmhpZ2hTY29yZSksXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCB7XG4gIEJSRUFLVEhST1VHSFMsXG4gIFBBUEVSX1BFUl9UUkFOU0xBVElPTixcbiAgUkFHU19QRVJfUFJFU1MsXG4gIFRSQURJVElPTl9NRVRBLFxuICBUUkFESVRJT05TLFxufSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgSGFsbFNpbXVsYXRpb24gfSBmcm9tICcuL3N0YXRlJztcbmltcG9ydCB7IFNvdW5kQ29udHJvbGxlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgVHJhZGl0aW9uIH0gZnJvbSAnLi90eXBlcyc7XG5cbnR5cGUgQWN0aXZlTW9kYWwgPVxuICB8IHsga2luZDogJ25vbmUnIH1cbiAgfCB7IGtpbmQ6ICdwYXBlcl9taWxsJyB9XG4gIHwgeyBraW5kOiAnYnJlYWt0aHJvdWdocycgfVxuICB8IHsga2luZDogJ2NvdXJ0eWFyZCcgfVxuICB8IHsga2luZDogJ3Zpc2l0b3InIH1cbiAgfCB7IGtpbmQ6ICdkZWJhdGUnOyB0cmFkaXRpb246IFRyYWRpdGlvbiB9XG4gIHwgeyBraW5kOiAnZ3VpZGUnIH1cbiAgfCB7IGtpbmQ6ICd2aWN0b3J5JyB9O1xuXG5leHBvcnQgY2xhc3MgSGFsbFVJIHtcbiAgcHJpdmF0ZSBzaW06IEhhbGxTaW11bGF0aW9uO1xuICBwcml2YXRlIHNmeDogU291bmRDb250cm9sbGVyO1xuXG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxQYXBlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtcGFwZXInKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxSYWdzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1yYWdzJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdmFsS25vd2xlZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1rbm93bGVkZ2UnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxCcmVha3Rocm91Z2hzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1icmVha3Rocm91Z2hzJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdmFsU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zZWFzb24nKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRQYXBlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcGFwZXInKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRCcmVha3Rocm91Z2hzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1icmVha3Rocm91Z2hzJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFzb24nKSBhcyBIVE1MRWxlbWVudDtcblxuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5IZWxwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ29udGludWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG9iamVjdGl2ZUJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvYmplY3RpdmUtYmFubmVyJykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgb2JqZWN0aXZlVGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvYmplY3RpdmUtdGV4dCcpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG9iamVjdGl2ZUNsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29iamVjdGl2ZS1jbG9zZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgbW9kYWxCYWNrZHJvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1iYWNrZHJvcCcpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIG1vZGFsQ29udGVudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2RhbC1jb250ZW50JykgYXMgSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdG9hc3RCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYmFyJykgYXMgSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBvYmplY3RpdmVEaXNtaXNzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBhY3RpdmVNb2RhbDogQWN0aXZlTW9kYWwgPSB7IGtpbmQ6ICdub25lJyB9O1xuICBwcml2YXRlIHRvYXN0VGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIENvdXJ0eWFyZCBtaW5pLWdhbWUgYW5pbWF0aW9uIHN0YXRlXG4gIHByaXZhdGUgY2FsaWJSYWZJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY2FsaWJQb3MgPSAwLjE1O1xuICBwcml2YXRlIGNhbGliRGlyID0gMTtcbiAgcHJpdmF0ZSBjYWxpYlpvbmVTdGFydCA9IDAuMzg7XG4gIHByaXZhdGUgY2FsaWJab25lV2lkdGggPSAwLjI0O1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogSGFsbFNpbXVsYXRpb24sIHNmeDogU291bmRDb250cm9sbGVyKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5zZnggPSBzZng7XG4gICAgdGhpcy5iaW5kRE9NKCk7XG4gICAgdGhpcy5iaW5kU2ltRXZlbnRzKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRET00oKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2Z4LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNmeC5wbGF5KCdjbGljaycpO1xuICAgICAgdGhpcy5vYmplY3RpdmVEaXNtaXNzZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0TmV3UnVuKCk7XG4gICAgICB0aGlzLnN5bmNIVUQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQ29udGludWUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNmeC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zZngucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMub2JqZWN0aXZlRGlzbWlzc2VkID0gZmFsc2U7XG4gICAgICB2b2lkIHRoaXMuc2ltLmNvbnRpbnVlU2F2ZWRSdW4oKS50aGVuKCgpID0+IHRoaXMuc3luY0hVRCgpKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2Z4LnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuc2Z4LnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNmeC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zZngucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMub3Blbk1vZGFsKHsga2luZDogJ2d1aWRlJyB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMuaHVkUGFwZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNmeC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zZngucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMub3Blbk1vZGFsKHsga2luZDogJ3BhcGVyX21pbGwnIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5odWRCcmVha3Rocm91Z2hzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZngudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2Z4LnBsYXkoJ2NsaWNrJyk7XG4gICAgICB0aGlzLm9wZW5Nb2RhbCh7IGtpbmQ6ICdicmVha3Rocm91Z2hzJyB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMub2JqZWN0aXZlQ2xvc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLm9iamVjdGl2ZURpc21pc3NlZCA9IHRydWU7XG4gICAgICB0aGlzLm9iamVjdGl2ZUJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLm1vZGFsQmFja2Ryb3AgJiYgdGhpcy5hY3RpdmVNb2RhbC5raW5kICE9PSAndmljdG9yeScpIHtcbiAgICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAoZS5rZXkgPT09ICdFc2NhcGUnICYmIHRoaXMuYWN0aXZlTW9kYWwua2luZCAhPT0gJ25vbmUnICYmIHRoaXMuYWN0aXZlTW9kYWwua2luZCAhPT0gJ3ZpY3RvcnknKSB7XG4gICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleS50b0xvd2VyQ2FzZSgpID09PSAnbScpIHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNmeC50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRTaW1FdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsICgpID0+IHtcbiAgICAgIHRoaXMuc3luY0hVRCgpO1xuICAgICAgaWYgKHRoaXMuYWN0aXZlTW9kYWwua2luZCA9PT0gJ3BhcGVyX21pbGwnIHx8IHRoaXMuYWN0aXZlTW9kYWwua2luZCA9PT0gJ2JyZWFrdGhyb3VnaHMnKSB7XG4gICAgICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzZWFzb25DaGFuZ2VkJywgKHsgbWVzc2FnZSB9OiB7IG1lc3NhZ2U6IHN0cmluZyB9KSA9PiB7XG4gICAgICB0aGlzLnNmeC5wbGF5KCdhbGVydCcsIHsgdm9sdW1lOiAwLjU1IH0pO1xuICAgICAgdGhpcy5zaG93VG9hc3QobWVzc2FnZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignYWxlcnQnLCAobXNnOiBzdHJpbmcpID0+IHtcbiAgICAgIHRoaXMuc2Z4LnBsYXkoJ2FsZXJ0JywgeyB2b2x1bWU6IDAuNTUgfSk7XG4gICAgICB0aGlzLnNob3dUb2FzdChtc2cpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ3ZpY3RvcnknLCAoKSA9PiB7XG4gICAgICB0aGlzLm9wZW5Nb2RhbCh7IGtpbmQ6ICd2aWN0b3J5JyB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHJlZnJlc2hDb250aW51ZUJ1dHRvbigpOiB2b2lkIHtcbiAgICB0aGlzLmJ0bkNvbnRpbnVlLnN0eWxlLmRpc3BsYXkgPSB0aGlzLnNpbS5jYW5Db250aW51ZSgpID8gJ2lubGluZS1mbGV4JyA6ICdub25lJztcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLnNmeC5pc011dGVkKCkgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcbiAgfVxuXG4gIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0QmFyLnRleHRDb250ZW50ID0gbWVzc2FnZTtcbiAgICB0aGlzLnRvYXN0QmFyLmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RCYXIuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgdGhpcy50b2FzdFRpbWVyID0gbnVsbDtcbiAgICB9LCAzMjAwKTtcbiAgfVxuXG4gIHN5bmNIVUQoKTogdm9pZCB7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgbW9kYWxPcGVuID0gdGhpcy5hY3RpdmVNb2RhbC5raW5kICE9PSAnbm9uZSc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgdGhpcy5zaW0uc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmh1ZFRvcC5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgdGhpcy5zaW0uc2NyZWVuICE9PSAndGl0bGUnICYmICFtb2RhbE9wZW4pO1xuXG4gICAgdGhpcy52YWxQYXBlci50ZXh0Q29udGVudCA9IFN0cmluZyh0aGlzLnNpbS5wYXBlcik7XG4gICAgdGhpcy52YWxSYWdzLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuc2ltLnJhZ3MpO1xuICAgIHRoaXMudmFsS25vd2xlZGdlLnRleHRDb250ZW50ID0gU3RyaW5nKHRoaXMuc2ltLmtub3dsZWRnZSk7XG4gICAgdGhpcy52YWxCcmVha3Rocm91Z2hzLnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0udW5sb2NrZWRCcmVha3Rocm91Z2hzLnNpemV9IC8gJHtCUkVBS1RIUk9VR0hTLmxlbmd0aH1gO1xuICAgIHRoaXMudmFsU2Vhc29uLnRleHRDb250ZW50ID0gdGhpcy5zaW0uZ2V0U2Vhc29uTGFiZWwoKTtcblxuICAgIHRoaXMuaHVkUGFwZXIuY2xhc3NMaXN0LnRvZ2dsZSgnYWxlcnQnLCB0aGlzLnNpbS5wYXBlciA8PSA0KTtcbiAgICB0aGlzLmh1ZEJyZWFrdGhyb3VnaHMuY2xhc3NMaXN0LnRvZ2dsZSgnYWxlcnQnLCB0aGlzLnNpbS5nZXRSZWFkeUJyZWFrdGhyb3VnaHMoKS5sZW5ndGggPiAwKTtcbiAgICB0aGlzLmh1ZFNlYXNvbi5jbGFzc0xpc3QudG9nZ2xlKCdzZWFzb24tZHJ5JywgdGhpcy5zaW0uZ2V0U2Vhc29uKCkgPT09ICdkcnknKTtcblxuICAgIC8vIER5bmFtaWMgY29tcGFjdCBvYmplY3RpdmUgYmFubmVyXG4gICAgaWYgKGlzUGxheWluZyAmJiAhdGhpcy5vYmplY3RpdmVEaXNtaXNzZWQgJiYgIW1vZGFsT3Blbikge1xuICAgICAgdGhpcy5vYmplY3RpdmVCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgICAgdGhpcy5vYmplY3RpdmVUZXh0LmlubmVySFRNTCA9IHRoaXMuY29tcHV0ZU9iamVjdGl2ZUhpbnQoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5vYmplY3RpdmVCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZU9iamVjdGl2ZUhpbnQoKTogc3RyaW5nIHtcbiAgICBjb25zdCByZWFkeSA9IHRoaXMuc2ltLmdldFJlYWR5QnJlYWt0aHJvdWdocygpO1xuICAgIGlmIChyZWFkeS5sZW5ndGggPiAwKSB7XG4gICAgICByZXR1cm4gYDxzdHJvbmc+QnJlYWt0aHJvdWdoIFJlYWR5ITwvc3Ryb25nPiBDbGljayB0aGUgZ29sZGVuIDxzdHJvbmc+QXN0cm9sYWJlPC9zdHJvbmc+IHRvIHVubG9jayA8ZW0+JHtyZWFkeVswXS50aXRsZX08L2VtPi5gO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IHQgb2YgVFJBRElUSU9OUykge1xuICAgICAgaWYgKHRoaXMuc2ltLmRlc2tzW3RdLmRlYmF0ZSkge1xuICAgICAgICByZXR1cm4gYDxzdHJvbmc+RGViYXRlIGF0ICR7VFJBRElUSU9OX01FVEFbdF0uZGVza05hbWV9Ojwvc3Ryb25nPiBDbGljayB0aGUgZ29sZGVuIERlYmF0ZSBiYWRnZSB0byBtZWRpYXRlIGFuZCByZXN0b3JlIHNjaG9sYXIgZm9jdXMuYDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKHRoaXMuc2ltLnBhcGVyIDwgUEFQRVJfUEVSX1RSQU5TTEFUSU9OKSB7XG4gICAgICByZXR1cm4gYDxzdHJvbmc+TG93IFBhcGVyITwvc3Ryb25nPiBDbGljayA8c3Ryb25nPlByZXNzICske3RoaXMuc2ltLmdldFBhcGVyUGVyUHJlc3MoKX08L3N0cm9uZz4gYXQgdGhlIFNhbWFya2FuZCBQYXBlciBNaWxsIG9yIGdhdGhlciBjb3R0b24gcmFncy5gO1xuICAgIH1cbiAgICBpZiAodGhpcy5zaW0uYWN0aXZlVmlzaXRvcikge1xuICAgICAgcmV0dXJuIGA8c3Ryb25nPlZpc2l0aW5nIFNjaG9sYXIgQXJyaXZlZCE8L3N0cm9uZz4gQ2xpY2sgdGhlIGdvbGRlbiA8c3Ryb25nPlZpc2l0aW5nIFNjaG9sYXI8L3N0cm9uZz4gYmFkZ2UgYWJvdmUgdGhlIEFzdHJvbGFiZSB0byB2ZXJpZnkgZmluZGluZ3MuYDtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2ltLnRvdGFsQ29tcGxldGVkID09PSAwKSB7XG4gICAgICBjb25zdCBjb2Fyc2UgPSB3aW5kb3cubWF0Y2hNZWRpYSgnKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgICAgY29uc3QgdmVyYiA9IGNvYXJzZSA/ICdUYXAgb3IgZHJhZycgOiAnRHJhZyBvciBjbGljayc7XG4gICAgICByZXR1cm4gYDxzdHJvbmc+U3RlcCAxOjwvc3Ryb25nPiAke3ZlcmJ9IGEgcGFyY2htZW50IHNjcm9sbCBmcm9tIHRoZSBFbnRyYW5jZSBBcmNoaXZlIHRvIGl0cyBtYXRjaGluZyBjb2xvcmVkIFRyYW5zbGF0aW9uIERlc2suYDtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2ltLnVubG9ja2VkQnJlYWt0aHJvdWdocy5zaXplID09PSAwKSB7XG4gICAgICByZXR1cm4gYDxzdHJvbmc+U3RlcCAyOjwvc3Ryb25nPiBDb21wbGV0ZSAyIGNyb3NzLXJlZ2lvbmFsIHRyYW5zbGF0aW9ucyAoZS5nLiBJbmRpYW4gKyBBcmFiKSB0byB1bmxvY2sgeW91ciBmaXJzdCBzY2llbnRpZmljIEJyZWFrdGhyb3VnaCBhdCB0aGUgQXN0cm9sYWJlLmA7XG4gICAgfVxuICAgIGlmICh0aGlzLnNpbS5nZXRTZWFzb24oKSA9PT0gJ2RyeScpIHtcbiAgICAgIHJldHVybiBgPHN0cm9uZz5EcnkgU2Vhc29uOjwvc3Ryb25nPiBDb3R0b24gcmFncyBhcmUgc2NhcmNlISBPcGVuIHRoZSA8c3Ryb25nPlBhcGVyIE1pbGw8L3N0cm9uZz4gdG8gZ2F0aGVyIHJhZ3Mgb3Igc2lnbiBUcmFkZSBQYWN0cy5gO1xuICAgIH1cbiAgICByZXR1cm4gYDxzdHJvbmc+R29hbDo8L3N0cm9uZz4gVW5sb2NrIGFsbCAke0JSRUFLVEhST1VHSFMubGVuZ3RofSBHb2xkZW4gQWdlIEJyZWFrdGhyb3VnaHMgKCR7dGhpcy5zaW0udW5sb2NrZWRCcmVha3Rocm91Z2hzLnNpemV9LyR7QlJFQUtUSFJPVUdIUy5sZW5ndGh9KSBhbmQga2VlcCBzY2hvbGFycyByZXN0ZWQuYDtcbiAgfVxuXG4gIG9wZW5QYXBlck1pbGwoKTogdm9pZCB7XG4gICAgdGhpcy5vcGVuTW9kYWwoeyBraW5kOiAncGFwZXJfbWlsbCcgfSk7XG4gIH1cblxuICBvcGVuQnJlYWt0aHJvdWdocygpOiB2b2lkIHtcbiAgICB0aGlzLm9wZW5Nb2RhbCh7IGtpbmQ6ICdicmVha3Rocm91Z2hzJyB9KTtcbiAgfVxuXG4gIG9wZW5Db3VydHlhcmQoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2ltLmNvdXJ0eWFyZENvb2xkb3duID4gMCkge1xuICAgICAgdGhpcy5zaG93VG9hc3QoYENvdXJ0eWFyZCBpbnN0cnVtZW50cyBjb29saW5nICgke01hdGguY2VpbCh0aGlzLnNpbS5jb3VydHlhcmRDb29sZG93bil9cykuYCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMub3Blbk1vZGFsKHsga2luZDogJ2NvdXJ0eWFyZCcgfSk7XG4gIH1cblxuICBvcGVuVmlzaXRvcigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltLmFjdGl2ZVZpc2l0b3IpIHJldHVybjtcbiAgICB0aGlzLm9wZW5Nb2RhbCh7IGtpbmQ6ICd2aXNpdG9yJyB9KTtcbiAgfVxuXG4gIG9wZW5EZWJhdGUodHJhZGl0aW9uOiBUcmFkaXRpb24pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2ltLmRlc2tzW3RyYWRpdGlvbl0uZGViYXRlKSByZXR1cm47XG4gICAgdGhpcy5vcGVuTW9kYWwoeyBraW5kOiAnZGViYXRlJywgdHJhZGl0aW9uIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBvcGVuTW9kYWwobW9kYWw6IEFjdGl2ZU1vZGFsKTogdm9pZCB7XG4gICAgdGhpcy5zdG9wQ2FsaWJMb29wKCk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9IG1vZGFsO1xuICAgIHRoaXMuc2ltLnBhdXNlZCA9IG1vZGFsLmtpbmQgIT09ICdub25lJztcbiAgICB0aGlzLm1vZGFsQmFja2Ryb3AuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIHRoaXMuc3luY0hVRCgpO1xuICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgfVxuXG4gIGNsb3NlTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5zdG9wQ2FsaWJMb29wKCk7XG4gICAgdGhpcy5hY3RpdmVNb2RhbCA9IHsga2luZDogJ25vbmUnIH07XG4gICAgdGhpcy5zaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5tb2RhbEJhY2tkcm9wLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLnN5bmNIVUQoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RvcENhbGliTG9vcCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5jYWxpYlJhZklkICE9PSBudWxsKSB7XG4gICAgICBjYW5jZWxBbmltYXRpb25GcmFtZSh0aGlzLmNhbGliUmFmSWQpO1xuICAgICAgdGhpcy5jYWxpYlJhZklkID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLmFjdGl2ZU1vZGFsO1xuICAgIGlmIChtLmtpbmQgPT09ICdub25lJykgcmV0dXJuO1xuXG4gICAgaWYgKG0ua2luZCA9PT0gJ3BhcGVyX21pbGwnKSB7XG4gICAgICBjb25zdCBuZXh0UGFjdCA9IHRoaXMuc2ltLmdldE5leHRQYWN0Q29zdCgpO1xuICAgICAgY29uc3QgaXNEcnkgPSB0aGlzLnNpbS5nZXRTZWFzb24oKSA9PT0gJ2RyeSc7XG4gICAgICBjb25zdCByYWdDb3N0ID0gaXNEcnkgPyAzMCA6IDIwO1xuICAgICAgY29uc3QgZ2F0aGVyUmVhZHkgPSB0aGlzLnNpbS5yYWdHYXRoZXJDb29sZG93biA8PSAwO1xuXG4gICAgICB0aGlzLm1vZGFsQ29udGVudC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1oZWFkZXJcIj5cbiAgICAgICAgICA8aDI+U2FtYXJrYW5kIFBhcGVyIE1pbGw8L2gyPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtb2RhbC1jbG9zZVwiIGlkPVwibS1jbG9zZVwiIHR5cGU9XCJidXR0b25cIj5cdTAwRDc8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxwIGNsYXNzPVwiYm94LWRlc2NcIj5cbiAgICAgICAgICBTYW1hcmthbmQgcmFnLXBhcGVyIHRlY2hub2xvZ3kgc2NhbGVkIGJvb2sgcHJvZHVjdGlvbiBhY3Jvc3MgQWJiYXNpZCBCYWdoZGFkLlxuICAgICAgICAgIEVhY2ggbWFudXNjcmlwdCB0cmFuc2xhdGlvbiBjb25zdW1lcyA8c3Ryb25nPiR7UEFQRVJfUEVSX1RSQU5TTEFUSU9OfSBQYXBlcjwvc3Ryb25nPi5cbiAgICAgICAgICAke2lzRHJ5ID8gJzxzdHJvbmcgc3R5bGU9XCJjb2xvcjojZmZiNzRkO1wiPkRyeSBTZWFzb24gYWN0aXZlOiBjb3R0b24gcmFncyBhcmUgc2NhcmNlITwvc3Ryb25nPicgOiAnJ31cbiAgICAgICAgPC9wPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29kZXgtc3RyaXBcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY29kZXgtY2hpcFwiIHN0eWxlPVwiYmFja2dyb3VuZDpyZ2JhKDI0NywyMzgsMjE0LDAuMTQpO1wiPlBhcGVyIFN0b2NrOiA8c3Ryb25nPiR7dGhpcy5zaW0ucGFwZXJ9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvZGV4LWNoaXBcIiBzdHlsZT1cImJhY2tncm91bmQ6cmdiYSgyNDcsMjM4LDIxNCwwLjE0KTtcIj5Db3R0b24gUmFnczogPHN0cm9uZz4ke3RoaXMuc2ltLnJhZ3N9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvZGV4LWNoaXBcIiBzdHlsZT1cImJhY2tncm91bmQ6cmdiYSgyOSwxMzgsMTM4LDAuMjgpO1wiPlRyYWRlIFBhY3RzOiA8c3Ryb25nPiR7dGhpcy5zaW0udHJhZGVQYWN0c30gLyAzPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZ3JpZC0yXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBhcmNobWVudC1ib3hcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJib3gtdGl0bGVcIj5QcmVzcyBTYW1hcmthbmQgUGFwZXI8L2Rpdj5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwiYm94LWRlc2NcIj5Db252ZXJ0ICR7UkFHU19QRVJfUFJFU1N9IENvdHRvbiBSYWdzIGludG8gPHN0cm9uZz4rJHt0aGlzLnNpbS5nZXRQYXBlclBlclByZXNzKCl9IFBhcGVyIHNoZWV0czwvc3Ryb25nPi48L3A+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWJ0blwiIGlkPVwiYnRuLW1pbGwtcHJlc3NcIiB0eXBlPVwiYnV0dG9uXCIgJHt0aGlzLnNpbS5yYWdzIDwgUkFHU19QRVJfUFJFU1MgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICBQcmVzcyBQYXBlciAoKyR7dGhpcy5zaW0uZ2V0UGFwZXJQZXJQcmVzcygpfSlcbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYXJjaG1lbnQtYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYm94LXRpdGxlXCI+U2NyYW1ibGUgZm9yIENvdHRvbiBSYWdzPC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cImJveC1kZXNjXCI+U2VuZCBhcHByZW50aWNlcyB0byBnYXRoZXIgbGluZW4gJiBjb3R0b24gc2NyYXBzICgke2lzRHJ5ID8gJysyIGR1cmluZyBEcnkgU2Vhc29uJyA6ICcrMyByYWdzJ30pLjwvcD5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJhY3Rpb24tYnRuXCIgaWQ9XCJidG4tbWlsbC1nYXRoZXJcIiB0eXBlPVwiYnV0dG9uXCIgJHtnYXRoZXJSZWFkeSA/ICcnIDogJ2Rpc2FibGVkJ30+XG4gICAgICAgICAgICAgICR7Z2F0aGVyUmVhZHkgPyAnR2F0aGVyIENvdHRvbiBSYWdzJyA6IGBTY291dGluZyAoJHtNYXRoLmNlaWwodGhpcy5zaW0ucmFnR2F0aGVyQ29vbGRvd24pfXMpYH1cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYXJjaG1lbnQtYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYm94LXRpdGxlXCI+QmF6YWFyIFJhZyBFeGNoYW5nZTwvZGl2PlxuICAgICAgICAgICAgPHAgY2xhc3M9XCJib3gtZGVzY1wiPlRyYWRlIDxzdHJvbmc+JHtyYWdDb3N0fSBLbm93bGVkZ2U8L3N0cm9uZz4gZm9yIGFuIHVyZ2VudCBidW5kbGUgb2YgPHN0cm9uZz4rNCBDb3R0b24gUmFnczwvc3Ryb25nPi48L3A+XG4gICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWJ0blwiIGlkPVwiYnRuLW1pbGwtYnV5XCIgdHlwZT1cImJ1dHRvblwiICR7dGhpcy5zaW0ua25vd2xlZGdlIDwgcmFnQ29zdCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgIEJ1eSA0IFJhZ3MgKCR7cmFnQ29zdH0gS1ApXG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFyY2htZW50LWJveCAke25leHRQYWN0ICE9PSBudWxsICYmIHRoaXMuc2ltLmtub3dsZWRnZSA+PSBuZXh0UGFjdCA/ICdyZWFkeScgOiAnJ31cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJib3gtdGl0bGVcIj5QYXBlci1NYWtlciBUcmFkZSBQYWN0PC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cImJveC1kZXNjXCI+U3RlYWR5IGRlbGl2ZXJpZXMgb2YgPHN0cm9uZz4rMyBQYXBlcjwvc3Ryb25nPiBldmVyeSA5cyBcdTIwMTQgZXZlbiBkdXJpbmcgRHJ5IFNlYXNvbnMhPC9wPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImFjdGlvbi1idG5cIiBpZD1cImJ0bi1taWxsLXBhY3RcIiB0eXBlPVwiYnV0dG9uXCIgJHtuZXh0UGFjdCA9PT0gbnVsbCB8fCB0aGlzLnNpbS5rbm93bGVkZ2UgPCBuZXh0UGFjdCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgICR7bmV4dFBhY3QgPT09IG51bGwgPyAnQWxsIDMgUGFjdHMgQWN0aXZlJyA6IGBTaWduIFBhY3QgKCR7bmV4dFBhY3R9IEtQKWB9XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuXG4gICAgICB0aGlzLmJpbmRDbG9zZSgpO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1taWxsLXByZXNzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5wcmVzc1BhcGVyKCk7XG4gICAgICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICAgIH0pO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1taWxsLWdhdGhlcicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0uZ2F0aGVyQ290dG9uUmFncygpO1xuICAgICAgICBpZiAocmVzLm9rKSB7XG4gICAgICAgICAgdGhpcy5zZngucGxheSgncGFyY2htZW50Jyk7XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QoYEdhdGhlcmVkICske3Jlcy5nYWluZWR9IENvdHRvbiBSYWdzIWApO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVuZGVyTW9kYWwoKTtcbiAgICAgIH0pO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1taWxsLWJ1eScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0uYnV5Q290dG9uUmFncygpO1xuICAgICAgICBpZiAocmVzLm9rKSB7XG4gICAgICAgICAgdGhpcy5zZngucGxheSgncGFyY2htZW50Jyk7XG4gICAgICAgICAgdGhpcy5zaG93VG9hc3QoJ1B1cmNoYXNlZCArNCBDb3R0b24gUmFncyBmcm9tIHRoZSBiYXphYXIhJyk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5yZW5kZXJNb2RhbCgpO1xuICAgICAgfSk7XG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1pbGwtcGFjdCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0uc2lnblRyYWRlUGFjdCgpO1xuICAgICAgICBpZiAocmVzLm9rKSB7XG4gICAgICAgICAgdGhpcy5zZngucGxheSgnY29tcGxldGUnKTtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdCgnVHJhZGUgUGFjdCBzaWduZWQhIFN0ZWFkeSBTYW1hcmthbmQgcGFwZXIgZGVsaXZlcmllcyB1bmxvY2tlZC4nKTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLnJlbmRlck1vZGFsKCk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAobS5raW5kID09PSAnYnJlYWt0aHJvdWdocycpIHtcbiAgICAgIGNvbnN0IGNvZGV4Q2hpcHMgPSBUUkFESVRJT05TLm1hcCgodCkgPT4ge1xuICAgICAgICBjb25zdCBtZXRhID0gVFJBRElUSU9OX01FVEFbdF07XG4gICAgICAgIHJldHVybiBgPGRpdiBjbGFzcz1cImNvZGV4LWNoaXAgdHJhZC0ke3R9XCI+JHttZXRhLmxhYmVsfSBDb2RpY2VzOiAke3RoaXMuc2ltLmNvZGljZXNbdF19PC9kaXY+YDtcbiAgICAgIH0pLmpvaW4oJycpO1xuXG4gICAgICBjb25zdCBjYXJkcyA9IEJSRUFLVEhST1VHSFMubWFwKChiKSA9PiB7XG4gICAgICAgIGNvbnN0IHVubG9ja2VkID0gdGhpcy5zaW0udW5sb2NrZWRCcmVha3Rocm91Z2hzLmhhcyhiLmlkKTtcbiAgICAgICAgY29uc3QgW3QxLCB0Ml0gPSBiLnRyYWRpdGlvbnM7XG4gICAgICAgIGNvbnN0IGNhblVubG9jayA9ICF1bmxvY2tlZCAmJiB0aGlzLnNpbS5jb2RpY2VzW3QxXSA+PSAxICYmIHRoaXMuc2ltLmNvZGljZXNbdDJdID49IDE7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBhcmNobWVudC1ib3ggJHt1bmxvY2tlZCA/ICd1bmxvY2tlZCcgOiBjYW5VbmxvY2sgPyAncmVhZHknIDogJyd9XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYm94LXRpdGxlXCI+XG4gICAgICAgICAgICAgIDxzcGFuPiR7Yi50aXRsZX08L3NwYW4+XG4gICAgICAgICAgICAgICR7dW5sb2NrZWQgPyAnPHNwYW4gc3R5bGU9XCJjb2xvcjojNzBmMGNlO2ZvbnQtc2l6ZToxM3B4O1wiPlVubG9ja2VkIFx1MjcxMzwvc3Bhbj4nIDogJyd9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0YWctcm93XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJhZC10YWcgdHJhZC0ke3QxfVwiPjEgJHtUUkFESVRJT05fTUVUQVt0MV0ubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyYWQtdGFnIHRyYWQtJHt0Mn1cIj4xICR7VFJBRElUSU9OX01FVEFbdDJdLmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPHAgY2xhc3M9XCJib3gtZGVzY1wiPiR7Yi5lcmFOb3RlfSA8ZW0+JHtiLm5ldHdvcmtJbXBhY3R9PC9lbT48L3A+XG4gICAgICAgICAgICA8cCBjbGFzcz1cImJveC1kZXNjXCIgc3R5bGU9XCJjb2xvcjojZmZlMDhhO2ZvbnQtc2l6ZToxM3B4O1wiPkJvbnVzOiAke2IuYm9udXNMYWJlbH08L3A+XG4gICAgICAgICAgICAke1xuICAgICAgICAgICAgICB1bmxvY2tlZFxuICAgICAgICAgICAgICAgID8gJydcbiAgICAgICAgICAgICAgICA6IGA8YnV0dG9uIGNsYXNzPVwiYWN0aW9uLWJ0biBidG4tdW5sb2NrLWJ0XCIgZGF0YS1idD1cIiR7Yi5pZH1cIiB0eXBlPVwiYnV0dG9uXCIgJHtjYW5VbmxvY2sgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgICAgICAgICAke2NhblVubG9jayA/ICdDb21iaW5lIFRleHRzICYgVW5sb2NrIScgOiAnVHJhbnNsYXRlIFJlcXVpcmVkIENvZGljZXMnfVxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+YFxuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgfSkuam9pbignJyk7XG5cbiAgICAgIHRoaXMubW9kYWxDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlclwiPlxuICAgICAgICAgIDxoMj5HcmFuZCBIYWxsIEJyZWFrdGhyb3VnaHMgKCR7dGhpcy5zaW0udW5sb2NrZWRCcmVha3Rocm91Z2hzLnNpemV9IC8gJHtCUkVBS1RIUk9VR0hTLmxlbmd0aH0pPC9oMj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibW9kYWwtY2xvc2VcIiBpZD1cIm0tY2xvc2VcIiB0eXBlPVwiYnV0dG9uXCI+XHUwMEQ3PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY29kZXgtc3RyaXBcIj4ke2NvZGV4Q2hpcHN9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJncmlkLTJcIj4ke2NhcmRzfTwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuYmluZENsb3NlKCk7XG4gICAgICB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yQWxsKCcuYnRuLXVubG9jay1idCcpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgaWQgPSAoYnRuIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0LmJ0O1xuICAgICAgICAgIGlmICghaWQpIHJldHVybjtcbiAgICAgICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS51bmxvY2tCcmVha3Rocm91Z2goaWQpO1xuICAgICAgICAgIGlmIChyZXMub2sgJiYgcmVzLmRlZikge1xuICAgICAgICAgICAgdGhpcy5zaG93VG9hc3QoYEJyZWFrdGhyb3VnaCBVbmxvY2tlZDogJHtyZXMuZGVmLnRpdGxlfSFgKTtcbiAgICAgICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICd2aWN0b3J5Jykge1xuICAgICAgICAgICAgICB0aGlzLnJlbmRlck1vZGFsKCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChtLmtpbmQgPT09ICdjb3VydHlhcmQnKSB7XG4gICAgICBjb25zdCBleHAgPSB0aGlzLnNpbS5nZXRDdXJyZW50RXhwZXJpbWVudCgpO1xuICAgICAgdGhpcy5jYWxpYlBvcyA9IDAuMTtcbiAgICAgIHRoaXMuY2FsaWJEaXIgPSAxO1xuICAgICAgdGhpcy5jYWxpYlpvbmVTdGFydCA9IDAuMzQgKyBNYXRoLnJhbmRvbSgpICogMC4xNDtcbiAgICAgIHRoaXMuY2FsaWJab25lV2lkdGggPSAwLjI0O1xuXG4gICAgICB0aGlzLm1vZGFsQ29udGVudC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1oZWFkZXJcIj5cbiAgICAgICAgICA8aDI+JHtleHAuZGlzY2lwbGluZX08L2gyPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtb2RhbC1jbG9zZVwiIGlkPVwibS1jbG9zZVwiIHR5cGU9XCJidXR0b25cIj5cdTAwRDc8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwYXJjaG1lbnQtYm94XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImJveC10aXRsZVwiPiR7ZXhwLnRpdGxlfTwvZGl2PlxuICAgICAgICAgIDxwIGNsYXNzPVwiYm94LWRlc2NcIj4ke2V4cC5pbnN0cnVjdGlvbn08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNhbGliLXRyYWNrXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FsaWItem9uZVwiIHN0eWxlPVwibGVmdDoke3RoaXMuY2FsaWJab25lU3RhcnQgKiAxMDB9JTt3aWR0aDoke3RoaXMuY2FsaWJab25lV2lkdGggKiAxMDB9JTtcIj48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYWxpYi1tYXJrZXJcIiBpZD1cImNhbGliLW1hcmtlclwiIHN0eWxlPVwibGVmdDoxMCU7XCI+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJib3gtZGVzY1wiIHN0eWxlPVwiY29sb3I6I2ZmZTA4YTtcIj5SZXdhcmQ6ICR7ZXhwLnJld2FyZFRleHR9PC9wPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJhY3Rpb24tYnRuXCIgaWQ9XCJidG4tY2FsaWItc3RvcFwiIHR5cGU9XCJidXR0b25cIj5WZXJpZnkgTWVhc3VyZW1lbnQhPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuYmluZENsb3NlKCk7XG5cbiAgICAgIGNvbnN0IG1hcmtlckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhbGliLW1hcmtlcicpO1xuICAgICAgbGV0IGxhc3RUcyA9IHBlcmZvcm1hbmNlLm5vdygpO1xuICAgICAgY29uc3QgdGljayA9IChub3c6IG51bWJlcikgPT4ge1xuICAgICAgICBjb25zdCBkdCA9IE1hdGgubWluKChub3cgLSBsYXN0VHMpIC8gMTAwMCwgMC4wNSk7XG4gICAgICAgIGxhc3RUcyA9IG5vdztcbiAgICAgICAgdGhpcy5jYWxpYlBvcyArPSB0aGlzLmNhbGliRGlyICogZHQgKiAxLjE1O1xuICAgICAgICBpZiAodGhpcy5jYWxpYlBvcyA+PSAwLjk2KSB7XG4gICAgICAgICAgdGhpcy5jYWxpYlBvcyA9IDAuOTY7XG4gICAgICAgICAgdGhpcy5jYWxpYkRpciA9IC0xO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuY2FsaWJQb3MgPD0gMC4wNCkge1xuICAgICAgICAgIHRoaXMuY2FsaWJQb3MgPSAwLjA0O1xuICAgICAgICAgIHRoaXMuY2FsaWJEaXIgPSAxO1xuICAgICAgICB9XG4gICAgICAgIGlmIChtYXJrZXJFbCkge1xuICAgICAgICAgIG1hcmtlckVsLnN0eWxlLmxlZnQgPSBgJHt0aGlzLmNhbGliUG9zICogMTAwfSVgO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuY2FsaWJSYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aWNrKTtcbiAgICAgIH07XG4gICAgICB0aGlzLmNhbGliUmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGljayk7XG5cbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2FsaWItc3RvcCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zdG9wQ2FsaWJMb29wKCk7XG4gICAgICAgIGNvbnN0IGhpdCA9XG4gICAgICAgICAgdGhpcy5jYWxpYlBvcyA+PSB0aGlzLmNhbGliWm9uZVN0YXJ0ICYmXG4gICAgICAgICAgdGhpcy5jYWxpYlBvcyA8PSB0aGlzLmNhbGliWm9uZVN0YXJ0ICsgdGhpcy5jYWxpYlpvbmVXaWR0aDtcbiAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0uY29tcGxldGVDb3VydHlhcmRFeHBlcmltZW50KGhpdCk7XG4gICAgICAgIHRoaXMuc2Z4LnBsYXkoaGl0ID8gJ2NvbXBsZXRlJyA6ICdhbGVydCcpO1xuICAgICAgICB0aGlzLnNob3dUb2FzdChcbiAgICAgICAgICBoaXRcbiAgICAgICAgICAgID8gYEV4cGVyaW1lbnQgVmVyaWZpZWQhICske3Jlcy5rbm93bGVkZ2VHYWluZWR9IEtub3dsZWRnZSAmIDIwcyBJbnNwaXJlZCBTcGVlZCBCb29zdCFgXG4gICAgICAgICAgICA6IGBQYXJ0aWFsIHJlYWRpbmcgXHUyMDE0IGVhcm5lZCArJHtyZXMua25vd2xlZGdlR2FpbmVkfSBLbm93bGVkZ2UuIFRyeSBjYWxpYnJhdGluZyBjbG9zZXIgdG8gY2VudGVyIWBcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAobS5raW5kID09PSAndmlzaXRvcicgJiYgdGhpcy5zaW0uYWN0aXZlVmlzaXRvcikge1xuICAgICAgY29uc3QgcSA9IHRoaXMuc2ltLmFjdGl2ZVZpc2l0b3I7XG4gICAgICBjb25zdCBjaG9pY2VzSHRtbCA9IHEuY2hvaWNlc1xuICAgICAgICAubWFwKChjLCBpZHgpID0+IGA8YnV0dG9uIGNsYXNzPVwiY2hvaWNlLWJ0blwiIGRhdGEtaWR4PVwiJHtpZHh9XCIgdHlwZT1cImJ1dHRvblwiPiR7Y308L2J1dHRvbj5gKVxuICAgICAgICAuam9pbignJyk7XG5cbiAgICAgIHRoaXMubW9kYWxDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlclwiPlxuICAgICAgICAgIDxoMj4ke3EudmlzaXRvck9yaWdpbn08L2gyPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtb2RhbC1jbG9zZVwiIGlkPVwibS1jbG9zZVwiIHR5cGU9XCJidXR0b25cIj5cdTAwRDc8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxwIGNsYXNzPVwiYm94LWRlc2NcIiBzdHlsZT1cImZvbnQtc2l6ZToxNnB4O2NvbG9yOiNmZmUwOGE7XCI+JHtxLnF1ZXN0aW9ufTwvcD5cbiAgICAgICAgPGRpdj4ke2Nob2ljZXNIdG1sfTwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuYmluZENsb3NlKCk7XG4gICAgICB0aGlzLm1vZGFsQ29udGVudC5xdWVyeVNlbGVjdG9yQWxsKCcuY2hvaWNlLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKChidG4gYXMgSFRNTEVsZW1lbnQpLmRhdGFzZXQuaWR4KTtcbiAgICAgICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS5hbnN3ZXJWaXNpdG9yKGlkeCk7XG4gICAgICAgICAgdGhpcy5zZngucGxheShyZXMuY29ycmVjdCA/ICdicmVha3Rocm91Z2gnIDogJ3BhcmNobWVudCcpO1xuICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KFxuICAgICAgICAgICAgYCR7cmVzLmNvcnJlY3QgPyAnVmVyaWZpZWQhJyA6ICdHb29kIGRpc2N1c3Npb24hJ30gKyR7cmVzLmtub3dsZWRnZUdhaW5lZH0gS1AsICske3Jlcy5wYXBlckdhaW5lZH0gUGFwZXIgXHUyMDE0ICR7cmVzLmluc2lnaHR9YFxuICAgICAgICAgICk7XG4gICAgICAgICAgdGhpcy5jbG9zZU1vZGFsKCk7XG4gICAgICAgIH0pO1xuICAgICAgfSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKG0ua2luZCA9PT0gJ2RlYmF0ZScpIHtcbiAgICAgIGNvbnN0IGRlc2sgPSB0aGlzLnNpbS5kZXNrc1ttLnRyYWRpdGlvbl07XG4gICAgICBjb25zdCBwcm9tcHQgPSBkZXNrLmRlYmF0ZTtcbiAgICAgIGlmICghcHJvbXB0KSB7XG4gICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLm1vZGFsQ29udGVudC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtb2RhbC1oZWFkZXJcIj5cbiAgICAgICAgICA8aDI+U2Nob2xhcmx5IERlYmF0ZSBcdTIwMjIgJHtUUkFESVRJT05fTUVUQVttLnRyYWRpdGlvbl0uZGVza05hbWV9PC9oMj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibW9kYWwtY2xvc2VcIiBpZD1cIm0tY2xvc2VcIiB0eXBlPVwiYnV0dG9uXCI+XHUwMEQ3PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8cCBjbGFzcz1cImJveC1kZXNjXCIgc3R5bGU9XCJmb250LXNpemU6MTZweDtjb2xvcjojZmZlMDhhO1wiPiR7cHJvbXB0LnF1ZXN0aW9ufTwvcD5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNob2ljZS1idG5cIiBkYXRhLW9wdD1cIjBcIiB0eXBlPVwiYnV0dG9uXCI+JHtwcm9tcHQub3B0aW9uc1swXX08L2J1dHRvbj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNob2ljZS1idG5cIiBkYXRhLW9wdD1cIjFcIiB0eXBlPVwiYnV0dG9uXCI+JHtwcm9tcHQub3B0aW9uc1sxXX08L2J1dHRvbj5cbiAgICAgIGA7XG4gICAgICB0aGlzLmJpbmRDbG9zZSgpO1xuICAgICAgdGhpcy5tb2RhbENvbnRlbnQucXVlcnlTZWxlY3RvckFsbCgnLmNob2ljZS1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcigoYnRuIGFzIEhUTUxFbGVtZW50KS5kYXRhc2V0Lm9wdCk7XG4gICAgICAgICAgY29uc3QgcmVzID0gdGhpcy5zaW0ucmVzb2x2ZURlYmF0ZShtLnRyYWRpdGlvbiwgaWR4KTtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdChgJHtyZXMuYmVzdCA/ICdXaXNlIG1lZGlhdGlvbiEnIDogJ0RlYmF0ZSBzZXR0bGVkLid9ICske3Jlcy5ib251c0tub3dsZWRnZX0gS1AgXHUyMDE0ICR7cmVzLmV4cGxhbmF0aW9ufWApO1xuICAgICAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChtLmtpbmQgPT09ICdndWlkZScpIHtcbiAgICAgIHRoaXMubW9kYWxDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWhlYWRlclwiPlxuICAgICAgICAgIDxoMj5DdXJhdG9yJ3MgR3VpZGUgdG8gQmF5dCBhbC1IaWttYTwvaDI+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1vZGFsLWNsb3NlXCIgaWQ9XCJtLWNsb3NlXCIgdHlwZT1cImJ1dHRvblwiPlx1MDBENzwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImdyaWQtMlwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYXJjaG1lbnQtYm94XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiYm94LXRpdGxlXCI+MS4gUm91dGUgTWFudXNjcmlwdHM8L2Rpdj5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwiYm94LWRlc2NcIj5EcmFnIG9yIHRhcCBpbmNvbWluZyBHcmVlaywgSW5kaWFuLCBQZXJzaWFuLCBhbmQgQXJhYiBzY3JvbGxzIG9udG8gdGhlaXIgbWF0Y2hpbmcgY29sb3ItY29kZWQgYXJjaGVzLjwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFyY2htZW50LWJveFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJveC10aXRsZVwiPjIuIEZhdGlndWUgJiBEZWJhdGVzPC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cImJveC1kZXNjXCI+TG93IHN0YW1pbmEgY2F1c2VzIHNtdWRnZWQgY29waWVzLiBDbGljayA8c3Ryb25nPlJlc3Q8L3N0cm9uZz4gdG8gcmVjb3ZlciBmb2N1cywgYW5kIGNsaWNrIDxzdHJvbmc+RGViYXRlITwvc3Ryb25nPiBiYWRnZXMgdG8gbWVkaWF0ZSB3b3JkIG1lYW5pbmdzLjwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFyY2htZW50LWJveFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJveC10aXRsZVwiPjMuIFNhbWFya2FuZCBQYXBlciBNaWxsPC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cImJveC1kZXNjXCI+VHJhbnNsYXRpb25zIHVzZSAyIFBhcGVyLiBQcmVzcyBjb3R0b24gcmFncywgZ2F0aGVyIGV4dHJhIHJhZ3MgZHVyaW5nIERyeSBTZWFzb25zLCBhbmQgc2lnbiA8c3Ryb25nPlRyYWRlIFBhY3RzPC9zdHJvbmc+IGZvciBzdGVhZHkgc3VwcGx5LjwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFyY2htZW50LWJveFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImJveC10aXRsZVwiPjQuIEJyZWFrdGhyb3VnaHMgJiBDb3VydHlhcmQ8L2Rpdj5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwiYm94LWRlc2NcIj5Db21iaW5lIGNyb3NzLXJlZ2lvbmFsIGNvZGljZXMgYXQgdGhlIGdvbGRlbiA8c3Ryb25nPkFzdHJvbGFiZTwvc3Ryb25nPiwgdGVzdCB0aGVvcmllcyBpbiB0aGUgQ291cnR5YXJkIFdvcmtzaG9wLCBhbmQgZGViYXRlIFZpc2l0aW5nIFNjaG9sYXJzLjwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgdGhpcy5iaW5kQ2xvc2UoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAobS5raW5kID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMubW9kYWxDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBzdHlsZT1cInRleHQtYWxpZ246Y2VudGVyO1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1lbWJsZW1cIj5BYmJhc2lkICYgQW5kYWx1c2lhbiBOZXR3b3JrcyBJbGx1bWluYXRlZDwvZGl2PlxuICAgICAgICAgIDxoMiBzdHlsZT1cImZvbnQtc2l6ZTozMHB4O2NvbG9yOiNmZmUwOGE7bWFyZ2luOjhweCAwO1wiPkdyYW5kIExlZ2FjeSBBY2hpZXZlZCE8L2gyPlxuICAgICAgICAgIDxwIGNsYXNzPVwiYm94LWRlc2NcIiBzdHlsZT1cIm1heC13aWR0aDo0ODBweDttYXJnaW46MCBhdXRvIDE2cHg7XCI+XG4gICAgICAgICAgICBVbmRlciB5b3VyIGd1aWRhbmNlLCB0aGUgSG91c2Ugb2YgV2lzZG9tIHVuaXRlZCBHcmVlaywgSW5kaWFuLCBQZXJzaWFuLCBhbmQgQXJhYiBzY2hvbGFyc2hpcCBcdTIwMTRcbiAgICAgICAgICAgIHVubG9ja2luZyBhbGwgJHtCUkVBS1RIUk9VR0hTLmxlbmd0aH0gR29sZGVuIEFnZSBzY2llbnRpZmljIGJyZWFrdGhyb3VnaHMgYnkgRGF5ICR7dGhpcy5zaW0uZGF5fS5cbiAgICAgICAgICA8L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNvZGV4LXN0cmlwXCIgc3R5bGU9XCJqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvZGV4LWNoaXBcIiBzdHlsZT1cImJhY2tncm91bmQ6cmdiYSgyMzAsMTg0LDkyLDAuMik7XCI+U2NvcmU6IDxzdHJvbmc+JHt0aGlzLnNpbS5zY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjb2RleC1jaGlwXCIgc3R5bGU9XCJiYWNrZ3JvdW5kOnJnYmEoMjksMTM4LDEzOCwwLjI1KTtcIj5CZXN0IFNjb3JlOiA8c3Ryb25nPiR7dGhpcy5zaW0uaGlnaFNjb3JlfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNvZGV4LWNoaXBcIiBzdHlsZT1cImJhY2tncm91bmQ6cmdiYSgyNDcsMjM4LDIxNCwwLjE0KTtcIj5UcmFuc2xhdGlvbnM6IDxzdHJvbmc+JHt0aGlzLnNpbS50b3RhbENvbXBsZXRlZH08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY3RhLXJvd1wiIHN0eWxlPVwibWFyZ2luLXRvcDoxNnB4O1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInByaW1hcnktY3RhXCIgaWQ9XCJidG4tdmljLXJlcGxheVwiIHR5cGU9XCJidXR0b25cIj5OZXcgQXJjaGl2ZTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInNlY29uZGFyeS1jdGFcIiBpZD1cImJ0bi12aWMtZW5kbGVzc1wiIHR5cGU9XCJidXR0b25cIj5Db250aW51ZSBFbmRsZXNzIE1vZGU8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi12aWMtcmVwbGF5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNmeC5wbGF5KCdjbGljaycpO1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnROZXdSdW4oKTtcbiAgICAgICAgdGhpcy5zeW5jSFVEKCk7XG4gICAgICB9KTtcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdmljLWVuZGxlc3MnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2Z4LnBsYXkoJ2NsaWNrJyk7XG4gICAgICAgIHRoaXMuc2ltLmNvbnRpbnVlRW5kbGVzcygpO1xuICAgICAgICB0aGlzLmNsb3NlTW9kYWwoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZENsb3NlKCk6IHZvaWQge1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtLWNsb3NlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zZngucGxheSgnY2xpY2snKTtcbiAgICAgIHRoaXMuY2xvc2VNb2RhbCgpO1xuICAgIH0pO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FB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QzlDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxZQUFZLENBQUMsVUFBVSxNQUFNO0FBQUEsTUFDN0IsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLElBQ2I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxZQUFZLENBQUMsUUFBUSxPQUFPO0FBQUEsTUFDNUIsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLElBQ2I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxZQUFZLENBQUMsU0FBUyxNQUFNO0FBQUEsTUFDNUIsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLElBQ2I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxZQUFZLENBQUMsV0FBVyxNQUFNO0FBQUEsTUFDOUIsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLElBQ2I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxZQUFZLENBQUMsU0FBUyxTQUFTO0FBQUEsTUFDL0IsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLElBQ2I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxZQUFZLENBQUMsVUFBVSxTQUFTO0FBQUEsTUFDaEMsU0FBUztBQUFBLE1BQ1QsZUFBZTtBQUFBLE1BQ2YsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLElBQ2I7QUFBQSxFQUNGO0FBRU8sTUFBTSxpQkFBaUM7QUFBQSxJQUM1QztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1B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
