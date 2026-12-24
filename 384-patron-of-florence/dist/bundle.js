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

  // ../tmp/pf-build-phaser-shim-QhvbIG/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-QhvbIG/phaser-global-shim.cjs"(exports, module) {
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
  var FlorenceAudio = class {
    mgr;
    loaded = false;
    startedBgm = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.7,
        muteStorageKey: "patron_florence_mute"
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.mgr.load({
        bgm: "assets/audio/bgm_florence.mp3"
      });
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.startedBgm) {
        this.startedBgm = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    toggleMute() {
      const muted = this.mgr.toggleMute();
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    getCtx() {
      if (this.mgr.isMuted()) return null;
      this.mgr.unlock();
      if (!this.mgr.context || !this.mgr.sfxGain) return null;
      return { ctx: this.mgr.context, out: this.mgr.sfxGain };
    }
    playCoin() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      [1318.5, 1760, 2637].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = i === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.035);
        gain.gain.setValueAtTime(1e-3, now + i * 0.035);
        gain.gain.exponentialRampToValueAtTime(0.14 / (i + 1), now + i * 0.035 + 0.01);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.035 + 0.22);
        osc.connect(gain);
        gain.connect(out);
        osc.start(now + i * 0.035);
        osc.stop(now + i * 0.035 + 0.25);
      });
    }
    playParchment() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const dur = 0.14;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin(i / data.length * Math.PI);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.Q.setValueAtTime(1.2, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      src.start(now);
    }
    playChisel() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(540, now);
      osc.frequency.exponentialRampToValueAtTime(180, now + 0.06);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.08);
      osc.connect(gain);
      gain.connect(out);
      osc.start(now);
      osc.stop(now + 0.09);
    }
    playSnap() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const notes = [587.33, 880];
      notes.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.05);
        gain.gain.setValueAtTime(1e-3, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.18, now + idx * 0.05 + 0.015);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + idx * 0.05 + 0.24);
        osc.connect(gain);
        gain.connect(out);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.26);
      });
    }
    playBell() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      [392, 784, 1174.66].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.16 / (idx + 1), now);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.75 / (idx * 0.6 + 1));
        osc.connect(gain);
        gain.connect(out);
        osc.start(now);
        osc.stop(now + 0.8);
      });
    }
    playFanfare() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const chord = [440, 554.37, 659.25, 880];
      chord.forEach((freq, i) => {
        const t = now + i * 0.085;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(1e-3, t);
        gain.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.52);
        osc.connect(gain);
        gain.connect(out);
        osc.start(t);
        osc.stop(t + 0.55);
      });
    }
    playWarning() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      [293.66, 261.63].forEach((freq, i) => {
        const t = now + i * 0.16;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(850, t);
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.25);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(out);
        osc.start(t);
        osc.stop(t + 0.28);
      });
    }
  };

  // src/scenes/CourtyardScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data.ts
  var STARTING_SCHOLARS = {
    architecture: {
      id: "app_arch",
      name: "Maestro Matteo Rinaldi",
      origin: "Florence",
      specialty: "architecture",
      stipend: 25,
      bonusProgress: 24,
      bonusScholarship: 2,
      bonusPrestige: 2
    },
    anatomy: {
      id: "app_anat",
      name: "Dottoressa Elena Corsi",
      origin: "Bologna",
      specialty: "anatomy",
      stipend: 20,
      bonusProgress: 20,
      bonusScholarship: 6,
      bonusPrestige: 1
    },
    translation: {
      id: "app_trans",
      name: "Fra Tommaso Verri",
      origin: "Padua",
      specialty: "translation",
      stipend: 20,
      bonusProgress: 22,
      bonusScholarship: 8,
      bonusPrestige: 2
    },
    sculpture: {
      id: "app_sculp",
      name: "Signor Paolo Moretti",
      origin: "Carrara",
      specialty: "sculpture",
      stipend: 25,
      bonusProgress: 22,
      bonusScholarship: 1,
      bonusPrestige: 4
    }
  };
  var RENOWNED_SCHOLARS = {
    sch_van_dijk: {
      id: "sch_van_dijk",
      name: "Master Willem van Dijk",
      origin: "Antwerp",
      specialty: "architecture",
      stipend: 40,
      bonusProgress: 36,
      bonusScholarship: 4,
      bonusPrestige: 5
    },
    sch_katerina: {
      id: "sch_katerina",
      name: "Magistra Katerina Solis",
      origin: "Constantinople",
      specialty: "translation",
      stipend: 35,
      bonusProgress: 34,
      bonusScholarship: 14,
      bonusPrestige: 5
    },
    sch_lindner: {
      id: "sch_lindner",
      name: "Dr. Heinrich Lindner",
      origin: "Nuremberg",
      specialty: "anatomy",
      stipend: 38,
      bonusProgress: 32,
      bonusScholarship: 12,
      bonusPrestige: 4
    },
    sch_belluomo: {
      id: "sch_belluomo",
      name: "Maestro Sandro Belluomo",
      origin: "Siena",
      specialty: "sculpture",
      stipend: 42,
      bonusProgress: 36,
      bonusScholarship: 3,
      bonusPrestige: 8
    }
  };
  function createInitialWorkshops() {
    return {
      architecture: {
        id: "architecture",
        name: "Architecture",
        italianName: "Bottega di Architettura",
        level: 1,
        funded: true,
        poachedQuarters: 0,
        baseCost: 35,
        upgradeCosts: [110, 200],
        scholar: { ...STARTING_SCHOLARS.architecture },
        description: "Drafts linear-perspective elevations and octagonal dome supports."
      },
      anatomy: {
        id: "anatomy",
        name: "Anatomy",
        italianName: "Studio di Anatomia",
        level: 1,
        funded: false,
        poachedQuarters: 0,
        baseCost: 30,
        upgradeCosts: [100, 185],
        scholar: { ...STARTING_SCHOLARS.anatomy },
        description: "Studies natural proportion, elevating Scholarship and sculptural realism."
      },
      translation: {
        id: "translation",
        name: "Translation",
        italianName: "Scriptorium Umanista",
        level: 1,
        funded: true,
        poachedQuarters: 0,
        baseCost: 30,
        upgradeCosts: [100, 185],
        scholar: { ...STARTING_SCHOLARS.translation },
        description: "Recovers classical Greek & Latin codices, attracting European humanists."
      },
      sculpture: {
        id: "sculpture",
        name: "Sculpture",
        italianName: "Bottega di Scultura",
        level: 1,
        funded: false,
        poachedQuarters: 0,
        baseCost: 35,
        upgradeCosts: [110, 200],
        scholar: { ...STARTING_SCHOLARS.sculpture },
        description: "Carves Carrara marble masterworks that build Florentine Civic Prestige."
      }
    };
  }
  var COMMISSIONS = [
    {
      id: "loggia",
      title: "Civic Loggia Perspective",
      subtitle: "Vanishing-Point Blueprint",
      description: "Design a sunlit arched colonnade using true linear perspective to frame the merchant square.",
      primaryWorkshops: ["architecture"],
      requiredScholarship: 10,
      puzzleKind: "perspective",
      puzzleVariant: 0,
      rewardFlorins: 190,
      rewardPrestige: 24,
      rewardScholarship: 8,
      attractedScholarId: "sch_van_dijk",
      plinthStage: 1
    },
    {
      id: "codex",
      title: "Classical Codex Recovery",
      subtitle: "Cloister Perspective Study",
      description: "Restore an ancient treatise on geometry and proportion, drawing scholars from across Europe.",
      primaryWorkshops: ["translation", "anatomy"],
      requiredScholarship: 18,
      puzzleKind: "perspective",
      puzzleVariant: 1,
      rewardFlorins: 170,
      rewardPrestige: 22,
      rewardScholarship: 18,
      attractedScholarId: "sch_katerina",
      plinthStage: 1
    },
    {
      id: "statue",
      title: "Piazza Marble Statue",
      subtitle: "Load-Bearing Arch & Plinth",
      description: "Engineer a balanced marble pedestal and heroic figure for the civic piazza.",
      primaryWorkshops: ["sculpture", "anatomy"],
      requiredScholarship: 24,
      puzzleKind: "dome",
      puzzleVariant: 0,
      rewardFlorins: 230,
      rewardPrestige: 28,
      rewardScholarship: 10,
      attractedScholarId: "sch_belluomo",
      plinthStage: 1
    },
    {
      id: "cupola",
      title: "Grand Cathedral Cupola",
      subtitle: "Octagonal Dome Engineering",
      description: "Crown Florence with a self-supporting octagonal herringbone-brick dome without wooden centering.",
      primaryWorkshops: ["architecture", "sculpture"],
      requiredScholarship: 35,
      puzzleKind: "dome",
      puzzleVariant: 1,
      rewardFlorins: 360,
      rewardPrestige: 42,
      rewardScholarship: 16,
      attractedScholarId: "sch_lindner",
      plinthStage: 2
    }
  ];
  var WORKSHOP_ORDER = ["architecture", "anatomy", "translation", "sculpture"];

  // src/scenes/CourtyardScene.ts
  var CourtyardScene = class extends import_phaser.default.Scene {
    sim;
    onOpenCommissions;
    bg;
    plinth;
    plinthBadge;
    patron;
    patronShadow;
    workshops = {};
    dustMotes = [];
    patronTarget = { nx: 0.5, ny: 0.62 };
    patronPos = { nx: 0.5, ny: 0.62 };
    unbindFns = [];
    constructor() {
      super({ key: "CourtyardScene" });
    }
    bindExternal(sim, onOpenCommissions) {
      this.sim = sim;
      this.onOpenCommissions = onOpenCommissions;
    }
    preload() {
      this.load.image("courtyard", "assets/backgrounds/courtyard.png");
      this.load.image("ws_architecture", "assets/sprites/ws_architecture.png");
      this.load.image("ws_anatomy", "assets/sprites/ws_anatomy.png");
      this.load.image("ws_translation", "assets/sprites/ws_translation.png");
      this.load.image("ws_sculpture", "assets/sprites/ws_sculpture.png");
      this.load.image("patron", "assets/sprites/patron.png");
      this.load.spritesheet("plinth_model", "assets/sprites/plinth_model_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
    }
    create() {
      this.workshops = {};
      this.dustMotes = [];
      this.patronPos = { nx: 0.5, ny: 0.63 };
      this.patronTarget = { nx: 0.5, ny: 0.63 };
      this.bg = this.add.image(0, 0, "courtyard").setOrigin(0.5, 0.5).setDepth(0);
      const placements = {
        architecture: { nx: 0.25, ny: 0.34, tex: "ws_architecture" },
        anatomy: { nx: 0.75, ny: 0.34, tex: "ws_anatomy" },
        translation: { nx: 0.25, ny: 0.68, tex: "ws_translation" },
        sculpture: { nx: 0.75, ny: 0.68, tex: "ws_sculpture" }
      };
      for (const id of WORKSHOP_ORDER) {
        const p = placements[id];
        const shadow = this.add.ellipse(0, 0, 170, 76, 2824716, 0.26).setDepth(2);
        const ring = this.add.ellipse(0, 0, 195, 92, 15186252, 0).setStrokeStyle(3, 15186252, 0).setDepth(3);
        const sprite = this.add.image(0, 0, p.tex).setOrigin(0.5, 0.62).setDepth(5).setInteractive({ useHandCursor: true });
        const labelBg = this.add.rectangle(0, 0, 146, 26, 2891284, 0.84).setStrokeStyle(1.5, 13210156, 0.9).setDepth(12);
        const labelText = this.add.text(0, 0, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#f8ecd2"
        }).setOrigin(0.5, 0.5).setDepth(13);
        sprite.on("pointerover", () => {
          ring.setStrokeStyle(3, 15186252, 0.95);
        });
        sprite.on("pointerout", () => {
          const isSel = this.sim?.state.selectedWorkshop === id;
          ring.setStrokeStyle(3, 15186252, isSel ? 1 : 0);
        });
        sprite.on("pointerdown", () => {
          if (!this.sim || this.sim.state.screen !== "playing") return;
          this.sim.selectWorkshop(id);
        });
        this.workshops[id] = { id, sprite, shadow, ring, labelBg, labelText, nx: p.nx, ny: p.ny };
      }
      this.plinth = this.add.sprite(0, 0, "plinth_model", 0).setOrigin(0.5, 0.62).setDepth(6).setInteractive({ useHandCursor: true });
      this.plinth.on("pointerdown", () => {
        if (!this.sim || this.sim.state.screen !== "playing") return;
        this.patronTarget = { nx: 0.5, ny: 0.63 };
        this.onOpenCommissions?.();
      });
      const badgeBg = this.add.rectangle(0, 0, 148, 26, 12077866, 0.94).setStrokeStyle(1.5, 16245685, 1);
      const badgeTxt = this.add.text(0, 0, "Blueprint Ready!", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#fff8ea"
      }).setOrigin(0.5, 0.5);
      this.plinthBadge = this.add.container(0, 0, [badgeBg, badgeTxt]).setDepth(14).setVisible(false);
      this.patronShadow = this.add.ellipse(0, 0, 34, 14, 2824716, 0.32).setDepth(7);
      this.patron = this.add.image(0, 0, "patron").setOrigin(0.5, 0.92).setDepth(9);
      for (let i = 0; i < 18; i++) {
        const arc = this.add.circle(
          import_phaser.default.Math.Between(40, Math.max(200, this.scale.width - 40)),
          import_phaser.default.Math.Between(40, Math.max(200, this.scale.height - 40)),
          import_phaser.default.Math.FloatBetween(1.8, 3.6),
          16773314,
          import_phaser.default.Math.FloatBetween(0.25, 0.55)
        ).setDepth(11);
        this.dustMotes.push({
          obj: arc,
          vx: import_phaser.default.Math.FloatBetween(6, 16),
          vy: import_phaser.default.Math.FloatBetween(-6, 4),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      if (this.sim) {
        const onChange = () => this.refreshWorkshopVisuals();
        const onPlinth = (stage) => {
          if (this.plinth && this.plinth.active) {
            this.plinth.setFrame(import_phaser.default.Math.Clamp(stage, 0, 2));
          }
        };
        const onSelect = (id) => {
          const w = this.workshops[id];
          if (w) {
            this.patronTarget = {
              nx: w.nx + (w.nx < 0.5 ? 0.08 : -0.08),
              ny: w.ny + 0.08
            };
          }
        };
        const onFloat = (payload) => {
          this.spawnFloatingText(payload.target, payload.text, payload.color);
        };
        this.sim.on("change", onChange);
        this.sim.on("plinthUpgrade", onPlinth);
        this.sim.on("workshopSelect", onSelect);
        this.sim.on("floatText", onFloat);
        this.unbindFns = [
          () => this.sim.off("change", onChange),
          () => this.sim.off("plinthUpgrade", onPlinth),
          () => this.sim.off("workshopSelect", onSelect),
          () => this.sim.off("floatText", onFloat)
        ];
      }
      const onResize = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        this.unbindFns.forEach((fn) => fn());
        this.unbindFns = [];
      });
      this.layoutScene(this.scale.width, this.scale.height);
      this.refreshWorkshopVisuals();
    }
    layoutScene(w, h) {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const coverScale = Math.max(w / 2048, h / 1024);
      this.bg.setPosition(cx, cy).setScale(coverScale);
      const unit = Math.min(w, h);
      const wsScale = import_phaser.default.Math.Clamp(unit * 0.29 / 320, 0.32, 0.72);
      const plinthScale = import_phaser.default.Math.Clamp(unit * 0.22 / 256, 0.28, 0.62);
      const patronScale = import_phaser.default.Math.Clamp(unit * 0.14 / 200, 0.25, 0.52);
      for (const id of WORKSHOP_ORDER) {
        const vis = this.workshops[id];
        if (!vis) continue;
        const x = w * vis.nx;
        const y = h * vis.ny;
        vis.sprite.setPosition(x, y).setScale(wsScale);
        vis.shadow.setPosition(x, y + 34 * wsScale).setScale(wsScale * 1.15);
        vis.ring.setPosition(x, y + 34 * wsScale).setScale(wsScale * 1.18);
        vis.labelBg.setPosition(x, y + 132 * wsScale);
        vis.labelText.setPosition(x, y + 132 * wsScale);
      }
      this.plinth.setPosition(cx, cy - h * 0.01).setScale(plinthScale);
      this.plinthBadge.setPosition(cx, cy - h * 0.01 - 125 * plinthScale);
      this.patron.setScale(patronScale);
      this.patronShadow.setScale(patronScale * 1.4);
    }
    refreshWorkshopVisuals() {
      if (!this.sim) return;
      const st = this.sim.state;
      for (const id of WORKSHOP_ORDER) {
        const vis = this.workshops[id];
        const ws = st.workshops[id];
        if (!vis || !ws) continue;
        const status = ws.poachedQuarters > 0 ? "Poached" : ws.funded ? "Funded" : "Idle";
        vis.labelText.setText(`${ws.name} Lv.${ws.level} \xB7 ${status}`);
        const pillW = Math.max(148, Math.ceil(vis.labelText.width) + 22);
        vis.labelBg.setSize(pillW, 26);
        vis.labelBg.updateDisplayOrigin();
        const isSel = st.selectedWorkshop === id;
        vis.ring.setStrokeStyle(3, ws.poachedQuarters > 0 ? 12071474 : 15186252, isSel ? 1 : ws.funded ? 0.45 : 0);
        if (ws.poachedQuarters > 0) {
          vis.sprite.setTint(13936037);
        } else {
          vis.sprite.clearTint();
        }
      }
      const ready = this.sim.getReadyCommission();
      this.plinthBadge.setVisible(Boolean(ready) && st.screen === "playing");
      this.plinth.setFrame(import_phaser.default.Math.Clamp(st.plinthStage, 0, 2));
    }
    spawnFloatingText(target, text, color) {
      let x = this.scale.width * 0.5;
      let y = this.scale.height * 0.45;
      if (target !== "plinth" && this.workshops[target]) {
        x = this.workshops[target].sprite.x;
        y = this.workshops[target].sprite.y - 44;
      }
      const txt = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "16px",
        fontStyle: "bold",
        color,
        stroke: "#fff7e5",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(20);
      this.tweens.add({
        targets: txt,
        y: y - 48,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.Out",
        onComplete: () => txt.destroy()
      });
    }
    update(time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      const w = this.scale.width;
      const h = this.scale.height;
      const dx = this.patronTarget.nx - this.patronPos.nx;
      const dy = this.patronTarget.ny - this.patronPos.ny;
      const dist = Math.hypot(dx, dy);
      if (dist > 4e-3) {
        const speed = 0.28 * dt;
        const step = Math.min(dist, speed);
        this.patronPos.nx += dx / dist * step;
        this.patronPos.ny += dy / dist * step;
        if (Math.abs(dx) > 2e-3) {
          this.patron.setFlipX(dx < 0);
        }
      }
      const walkBob = dist > 4e-3 ? Math.abs(Math.sin(time * 0.014)) * 5 : Math.sin(time * 3e-3) * 1.5;
      const px = this.patronPos.nx * w;
      const py = this.patronPos.ny * h;
      this.patron.setPosition(px, py - walkBob);
      this.patronShadow.setPosition(px, py - 2);
      if (this.sim) {
        this.sim.state.player.x = Math.round(px);
        this.sim.state.player.y = Math.round(py);
      }
      if (this.plinthBadge.visible) {
        this.plinthBadge.setScale(1 + Math.sin(time * 5e-3) * 0.045);
      }
      for (const m of this.dustMotes) {
        m.obj.x += m.vx * dt;
        m.obj.y += (m.vy + Math.sin(time * 15e-4 + m.phase) * 5) * dt;
        if (m.obj.x > w + 12) m.obj.x = -12;
        if (m.obj.y < -12) m.obj.y = h + 12;
        if (m.obj.y > h + 12) m.obj.y = -12;
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var GameSimulation = class extends eventemitter3_default {
    state;
    constructor() {
      super();
      this.state = this.createFreshState("title");
    }
    createFreshState(screen) {
      const commissions = {};
      for (const c of COMMISSIONS) {
        commissions[c.id] = {
          id: c.id,
          progress: c.id === "loggia" ? 35 : 0,
          completed: false
        };
      }
      return {
        screen,
        outcome: "none",
        quarter: 1,
        maxQuarters: 12,
        florins: 420,
        prestige: 15,
        targetPrestige: 100,
        scholarship: 12,
        selectedWorkshop: null,
        activeCommissionId: "loggia",
        workshops: createInitialWorkshops(),
        commissions,
        loan: {
          active: false,
          principal: 200,
          repaymentAmount: 260,
          quartersLeft: 0
        },
        pendingEvent: null,
        scholarsAttracted: [],
        wageMilestonesTriggered: [],
        plinthStage: 0,
        score: 15,
        lives: 1,
        player: { x: 0, y: 0 }
      };
    }
    startNewGame() {
      this.state = this.createFreshState("playing");
      this.emit("sfx", "bell");
      this.emit("plinthUpgrade", 0);
      this.emit("change", this.state);
    }
    selectWorkshop(id) {
      this.state.selectedWorkshop = id;
      if (id) {
        this.emit("sfx", "parchment");
        this.emit("workshopSelect", id);
      }
      this.emit("change", this.state);
    }
    setActiveCommission(id) {
      const def = COMMISSIONS.find((c) => c.id === id);
      if (!def || this.state.commissions[id]?.completed) return;
      if (this.state.scholarship < def.requiredScholarship) {
        this.emit("toast", `Requires ${def.requiredScholarship} Humanist Scholarship first.`);
        return;
      }
      this.state.activeCommissionId = id;
      this.emit("sfx", "parchment");
      this.emit("toast", `Active commission: ${def.title}`);
      this.emit("change", this.state);
    }
    getWorkshopQuarterCost(id) {
      const ws = this.state.workshops[id];
      return ws.baseCost + (ws.level - 1) * 20 + ws.scholar.stipend;
    }
    toggleWorkshopFunding(id) {
      if (this.state.screen !== "playing") return;
      const ws = this.state.workshops[id];
      if (ws.poachedQuarters > 0) {
        this.emit("toast", `${ws.name} is under House Ferranti's contract for ${ws.poachedQuarters} more quarter(s).`);
        return;
      }
      ws.funded = !ws.funded;
      this.emit("sfx", "parchment");
      this.emit("change", this.state);
    }
    boostWorkshop(id) {
      if (this.state.screen !== "playing") return;
      const ws = this.state.workshops[id];
      if (ws.poachedQuarters > 0) {
        this.emit("toast", `${ws.name} is currently poached by House Ferranti.`);
        return;
      }
      const cost = 50;
      if (this.state.florins < cost) {
        this.emit("toast", "Not enough Florins! Consider an Emergency Loan.");
        this.emit("sfx", "warning");
        return;
      }
      this.state.florins -= cost;
      const activeDef = this.getActiveCommissionDef();
      const activeState = this.state.commissions[activeDef.id];
      const matches = activeDef.primaryWorkshops.includes(id);
      const gain = matches ? 28 + ws.level * 6 : 14 + ws.level * 4;
      if (!activeState.completed) {
        activeState.progress = Math.min(100, activeState.progress + gain);
      }
      if (id === "translation" || id === "anatomy") {
        const schGain = 4 + ws.level;
        this.state.scholarship += schGain;
        this.emit("floatText", { target: id, text: `+${gain}% \xB7 +${schGain} Sch`, color: "#2b5e4e" });
      } else if (id === "sculpture") {
        const presGain = 3 + ws.level;
        this.state.prestige += presGain;
        this.emit("floatText", { target: id, text: `+${gain}% \xB7 +${presGain} Prs`, color: "#8f3a1b" });
      } else {
        this.emit("floatText", { target: id, text: `+${gain}% Progress`, color: "#8f3a1b" });
      }
      this.emit("sfx", "chisel");
      this.syncScore();
      if (activeState.progress >= 100 && !activeState.completed) {
        this.emit("toast", `${activeDef.title} blueprint is ready to solve!`);
      }
      this.emit("change", this.state);
    }
    upgradeWorkshop(id) {
      if (this.state.screen !== "playing") return;
      const ws = this.state.workshops[id];
      if (ws.level >= 3) {
        this.emit("toast", `${ws.name} is already at Master Level 3.`);
        return;
      }
      const cost = ws.upgradeCosts[ws.level - 1];
      if (this.state.florins < cost) {
        this.emit("toast", `Need ${cost} Florins to upgrade ${ws.name}.`);
        this.emit("sfx", "warning");
        return;
      }
      this.state.florins -= cost;
      ws.level += 1;
      ws.funded = true;
      this.state.prestige += 4;
      this.emit("sfx", "coin");
      this.emit("floatText", { target: id, text: `Lv.${ws.level}! +4 Prestige`, color: "#b87414" });
      this.emit("toast", `${ws.name} expanded to Level ${ws.level}!`);
      this.syncScore();
      this.emit("change", this.state);
    }
    getActiveCommissionDef() {
      return COMMISSIONS.find((c) => c.id === this.state.activeCommissionId) || COMMISSIONS[0];
    }
    getReadyCommission() {
      for (const def of COMMISSIONS) {
        const st = this.state.commissions[def.id];
        if (!st.completed && st.progress >= 100 && this.state.scholarship >= def.requiredScholarship) {
          return def;
        }
      }
      return null;
    }
    completeCommission(commissionId) {
      const def = COMMISSIONS.find((c) => c.id === commissionId);
      const st = this.state.commissions[commissionId];
      if (!def || !st || st.completed) return;
      st.progress = 100;
      st.completed = true;
      this.state.florins += def.rewardFlorins;
      this.state.prestige += def.rewardPrestige;
      this.state.scholarship += def.rewardScholarship;
      this.state.plinthStage = Math.max(this.state.plinthStage, def.plinthStage);
      const renowned = RENOWNED_SCHOLARS[def.attractedScholarId];
      if (renowned && !this.state.scholarsAttracted.includes(renowned.id)) {
        this.state.scholarsAttracted.push(renowned.id);
        this.state.workshops[renowned.specialty].scholar = { ...renowned };
        this.emit("toast", `${renowned.name} (${renowned.origin}) joined your ${this.state.workshops[renowned.specialty].name} workshop!`);
      }
      const nextDef = COMMISSIONS.find((c) => !this.state.commissions[c.id].completed);
      if (nextDef) {
        this.state.activeCommissionId = nextDef.id;
      }
      this.emit("sfx", "fanfare");
      this.emit("plinthUpgrade", this.state.plinthStage);
      this.emit("floatText", {
        target: "plinth",
        text: `+${def.rewardFlorins} Fl \xB7 +${def.rewardPrestige} Prestige`,
        color: "#a3640a"
      });
      this.syncScore();
      this.checkWinOrLoss();
      this.emit("change", this.state);
    }
    takeEmergencyLoan() {
      if (this.state.screen !== "playing" || this.state.loan.active) return;
      this.state.loan = {
        active: true,
        principal: 200,
        repaymentAmount: 260,
        quartersLeft: 3
      };
      this.state.florins += 200;
      this.emit("sfx", "coin");
      this.emit("toast", "Emergency Loan accepted: +200 Florins (repay 260 Fl within 3 quarters).");
      this.emit("floatText", { target: "plinth", text: "+200 Fl Loan", color: "#8f2424" });
      this.emit("change", this.state);
    }
    repayLoan() {
      if (!this.state.loan.active) return;
      if (this.state.florins < this.state.loan.repaymentAmount) {
        this.emit("toast", `Need ${this.state.loan.repaymentAmount} Florins to repay the syndicate.`);
        this.emit("sfx", "warning");
        return;
      }
      this.state.florins -= this.state.loan.repaymentAmount;
      this.state.loan.active = false;
      this.state.loan.quartersLeft = 0;
      this.state.prestige += 5;
      this.emit("sfx", "coin");
      this.emit("toast", "Emergency loan repaid in full! +5 Civic Prestige.");
      this.syncScore();
      this.emit("change", this.state);
    }
    resolveRivalBid(choice) {
      const ev = this.state.pendingEvent;
      if (!ev || ev.type !== "rival_bid") return;
      const ws = this.state.workshops[ev.workshopId];
      if (choice === "counter") {
        if (this.state.florins < ev.counterCost) {
          this.emit("toast", "Not enough Florins to counter-bid!");
          return;
        }
        this.state.florins -= ev.counterCost;
        this.state.prestige += 8;
        this.emit("sfx", "coin");
        this.emit("toast", `Counter-bid succeeded! Kept ${ws.name} (+8 Prestige).`);
      } else if (choice === "prestige") {
        if (this.state.prestige < ev.prestigeCost) {
          this.emit("toast", "Not enough Civic Prestige to sway the guild!");
          return;
        }
        this.state.prestige -= ev.prestigeCost;
        this.emit("sfx", "parchment");
        this.emit("toast", `Guild council upheld your contract for ${ws.name}.`);
      } else {
        ws.poachedQuarters = 2;
        ws.funded = false;
        this.emit("sfx", "warning");
        this.emit("toast", `House Ferranti poached ${ws.name} for 2 quarters!`);
      }
      this.state.pendingEvent = null;
      this.syncScore();
      this.emit("change", this.state);
    }
    resolveWageDemand(grant) {
      const ev = this.state.pendingEvent;
      if (!ev || ev.type !== "wage_demand") return;
      const ws = this.state.workshops[ev.workshopId];
      if (grant) {
        ws.scholar.stipend += ev.raiseAmount;
        this.state.prestige += 4;
        this.emit("sfx", "coin");
        this.emit("toast", `Granted ${ev.scholarName} +${ev.raiseAmount} Fl/qtr stipend (+4 Prestige).`);
      } else {
        ws.scholar.bonusProgress = Math.max(12, Math.floor(ws.scholar.bonusProgress * 0.72));
        ws.funded = false;
        this.emit("sfx", "warning");
        this.emit("toast", `${ev.scholarName} scaled back work in ${ws.name}.`);
      }
      this.state.pendingEvent = null;
      this.syncScore();
      this.emit("change", this.state);
    }
    advanceQuarter() {
      if (this.state.screen !== "playing") return;
      if (this.state.pendingEvent) {
        this.emit("eventModal");
        return;
      }
      const bankIncome = Math.round(95 + this.state.prestige * 0.9);
      let totalExpenses = 0;
      let scholarshipGained = 0;
      let prestigeGained = 0;
      const activeDef = this.getActiveCommissionDef();
      const activeComm = this.state.commissions[activeDef.id];
      let progressGain = 0;
      for (const id of WORKSHOP_ORDER) {
        const ws = this.state.workshops[id];
        if (ws.poachedQuarters > 0) {
          ws.poachedQuarters -= 1;
          continue;
        }
        if (!ws.funded) continue;
        const cost = this.getWorkshopQuarterCost(id);
        totalExpenses += cost;
        const levelMult = 1 + (ws.level - 1) * 0.45;
        const wsSch = Math.round(ws.scholar.bonusScholarship * levelMult);
        const wsPres = Math.round(ws.scholar.bonusPrestige * levelMult);
        scholarshipGained += wsSch;
        prestigeGained += wsPres;
        const matches = activeDef.primaryWorkshops.includes(id);
        const wsProg = Math.round(ws.scholar.bonusProgress * levelMult * (matches ? 1.15 : 0.35));
        progressGain += wsProg;
        this.emit("floatText", {
          target: id,
          text: `-${cost} Fl \xB7 +${wsProg}%`,
          color: "#5a3818"
        });
      }
      const netFlorins = bankIncome - totalExpenses;
      this.state.florins += netFlorins;
      this.state.scholarship += scholarshipGained;
      this.state.prestige += prestigeGained;
      if (!activeComm.completed && progressGain > 0) {
        activeComm.progress = Math.min(100, activeComm.progress + progressGain);
      }
      this.state.quarter += 1;
      this.emit("sfx", "bell");
      if (this.state.loan.active) {
        this.state.loan.quartersLeft -= 1;
        if (this.state.loan.quartersLeft <= 0) {
          if (this.state.florins >= this.state.loan.repaymentAmount) {
            this.state.florins -= this.state.loan.repaymentAmount;
            this.state.loan.active = false;
            this.emit("toast", `Emergency loan auto-repaid (-${this.state.loan.repaymentAmount} Fl).`);
          } else {
            this.state.screen = "gameover";
            this.state.outcome = "foreclosure";
            this.state.lives = 0;
            this.emit("sfx", "warning");
            this.syncScore();
            this.emit("change", this.state);
            return;
          }
        }
      }
      this.syncScore();
      if (this.checkWinOrLoss()) {
        this.emit("change", this.state);
        return;
      }
      const wageMilestones = [35, 65, 90];
      let triggered = false;
      for (const m of wageMilestones) {
        if (this.state.prestige >= m && !this.state.wageMilestonesTriggered.includes(m)) {
          this.state.wageMilestonesTriggered.push(m);
          const fundedIds = WORKSHOP_ORDER.filter((id) => this.state.workshops[id].funded);
          const targetId = fundedIds[0] || "architecture";
          const ws = this.state.workshops[targetId];
          this.state.pendingEvent = {
            type: "wage_demand",
            workshopId: targetId,
            scholarName: ws.scholar.name,
            raiseAmount: 15 + Math.floor(m / 6)
          };
          this.emit("sfx", "warning");
          this.emit("eventModal");
          triggered = true;
          break;
        }
      }
      if (!triggered && this.state.quarter >= 3 && this.state.quarter % 2 === 1) {
        const candidates = WORKSHOP_ORDER.filter((id) => this.state.workshops[id].poachedQuarters === 0);
        if (candidates.length > 0) {
          const pick = candidates[(this.state.quarter + this.state.prestige) % candidates.length];
          this.state.pendingEvent = {
            type: "rival_bid",
            workshopId: pick,
            counterCost: 85 + this.state.workshops[pick].level * 20,
            prestigeCost: 12
          };
          this.emit("sfx", "warning");
          this.emit("eventModal");
        }
      }
      this.emit(
        "toast",
        `Quarter ${this.state.quarter}: Bank +${bankIncome} Fl, Workshops -${totalExpenses} Fl (${netFlorins >= 0 ? "+" : ""}${netFlorins} Fl).`
      );
      if (activeComm.progress >= 100 && !activeComm.completed) {
        this.emit("toast", `Blueprint ready: ${activeDef.title}! Click Commissions to solve.`);
      }
      this.emit("change", this.state);
    }
    checkWinOrLoss() {
      const cupolaDone = this.state.commissions.cupola?.completed;
      if (cupolaDone && this.state.prestige >= this.state.targetPrestige) {
        this.state.screen = "gameover";
        this.state.outcome = "victory";
        this.emit("sfx", "fanfare");
        return true;
      }
      if (this.state.florins < 0) {
        this.state.screen = "gameover";
        this.state.outcome = "bankruptcy";
        this.state.lives = 0;
        this.emit("sfx", "warning");
        return true;
      }
      if (this.state.quarter > this.state.maxQuarters) {
        this.state.screen = "gameover";
        this.state.outcome = cupolaDone && this.state.prestige >= 85 ? "victory" : "expired";
        if (this.state.outcome !== "victory") {
          this.state.lives = 0;
          this.emit("sfx", "warning");
        }
        return true;
      }
      return false;
    }
    syncScore() {
      const completedCount = Object.values(this.state.commissions).filter((c) => c.completed).length;
      this.state.score = this.state.prestige + this.state.scholarship + completedCount * 50;
    }
  };

  // src/puzzles.ts
  var DOME_PARTS = {
    rib: {
      id: "rib",
      label: "Herringbone Rib",
      stability: 28,
      thrustDelta: -10,
      weight: 14,
      maxLoadBonus: 0,
      color: "#b84b2a"
    },
    chain: {
      id: "chain",
      label: "Iron Tension Chain",
      stability: 18,
      thrustDelta: -26,
      weight: 7,
      maxLoadBonus: 0,
      color: "#4f5d6b"
    },
    buttress: {
      id: "buttress",
      label: "Marble Buttress",
      stability: 24,
      thrustDelta: -12,
      weight: 20,
      maxLoadBonus: 24,
      color: "#9c7c48"
    }
  };
  var BlueprintPuzzleController = class {
    canvas;
    ctx;
    gaugesEl;
    paletteEl;
    verifyBtn;
    onSolved;
    onSfx;
    activeDef = null;
    showHint = false;
    // Perspective puzzle state (normalized 0..1 coordinates)
    targetHorizonY = 0.42;
    targetVPX = 0.5;
    horizonY = 0.62;
    vpX = 0.32;
    leftRayY = 0.24;
    // left cornice handle at x=0.14
    rightRayY = 0.28;
    // right cornice handle at x=0.86
    targetLeftY = 0.14;
    targetRightY = 0.14;
    dragging = null;
    lockedFlags = { horizon: false, vp: false, rays: false };
    // Dome puzzle state
    selectedPart = "rib";
    domeSlots = [null, null, null, null, null, null];
    domeSlotCoords = [];
    constructor(canvas, gaugesEl, paletteEl, verifyBtn, onSolved, onSfx) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.gaugesEl = gaugesEl;
      this.paletteEl = paletteEl;
      this.verifyBtn = verifyBtn;
      this.onSolved = onSolved;
      this.onSfx = onSfx;
      this.bindPointerEvents();
    }
    open(def) {
      this.activeDef = def;
      this.showHint = false;
      this.resizeCanvas();
      if (def.puzzleKind === "perspective") {
        this.setupPerspective(def.puzzleVariant);
      } else {
        this.setupDome(def.puzzleVariant);
      }
      this.render();
    }
    triggerHint() {
      this.showHint = true;
      this.onSfx("snap");
      this.render();
    }
    resizeCanvas() {
      const rect = this.canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width * dpr));
      const h = Math.max(180, Math.floor(rect.height * dpr));
      if (this.canvas.width !== w || this.canvas.height !== h) {
        this.canvas.width = w;
        this.canvas.height = h;
      }
    }
    setupPerspective(variant) {
      this.targetHorizonY = variant === 0 ? 0.44 : 0.38;
      this.targetVPX = variant === 0 ? 0.5 : 0.54;
      this.targetLeftY = variant === 0 ? 0.14 : 0.12;
      this.targetRightY = variant === 0 ? 0.14 : 0.16;
      this.horizonY = variant === 0 ? 0.64 : 0.62;
      this.vpX = variant === 0 ? 0.28 : 0.3;
      this.leftRayY = 0.32;
      this.rightRayY = 0.34;
      this.lockedFlags = { horizon: false, vp: false, rays: false };
      this.paletteEl.innerHTML = `<span style="font-size:13px;color:#5a402c;">Drag the <strong>Horizon</strong>, <strong>Vanishing Point (VP)</strong>, and <strong>Cornice Rays</strong> to align the blueprint.</span>`;
      this.updatePerspectiveUI();
    }
    setupDome(variant) {
      this.selectedPart = "rib";
      this.domeSlots = [null, null, null, null, null, null];
      if (variant === 0) {
        this.domeSlotCoords = [
          { x: 0.34, y: 0.34, zone: "Upper Arch L" },
          { x: 0.66, y: 0.34, zone: "Upper Arch R" },
          { x: 0.27, y: 0.56, zone: "Tie-Ring L" },
          { x: 0.73, y: 0.56, zone: "Tie-Ring R" },
          { x: 0.22, y: 0.78, zone: "Plinth Base L" },
          { x: 0.78, y: 0.78, zone: "Plinth Base R" }
        ];
      } else {
        this.domeSlotCoords = [
          { x: 0.36, y: 0.28, zone: "Crown Rib L" },
          { x: 0.64, y: 0.28, zone: "Crown Rib R" },
          { x: 0.26, y: 0.52, zone: "Drum Chain L" },
          { x: 0.74, y: 0.52, zone: "Drum Chain R" },
          { x: 0.21, y: 0.76, zone: "Pier Base L" },
          { x: 0.79, y: 0.76, zone: "Pier Base R" }
        ];
      }
      this.buildDomePalette();
      this.updateDomeUI();
    }
    buildDomePalette() {
      this.paletteEl.innerHTML = "";
      ["rib", "chain", "buttress"].forEach((partId) => {
        const spec = DOME_PARTS[partId];
        const btn = document.createElement("button");
        btn.className = `btn palette-btn ${this.selectedPart === partId ? "selected" : ""}`;
        btn.textContent = spec.label;
        btn.addEventListener("click", () => {
          this.selectedPart = partId;
          this.onSfx("chisel");
          this.buildDomePalette();
        });
        this.paletteEl.appendChild(btn);
      });
    }
    computeDomeMetrics() {
      const isGrand = this.activeDef?.puzzleVariant === 1;
      let stability = 0;
      let thrust = isGrand ? 92 : 76;
      let weight = 0;
      let maxLoad = isGrand ? 74 : 70;
      let filled = 0;
      this.domeSlots.forEach((p, idx) => {
        if (!p) return;
        filled += 1;
        const spec = DOME_PARTS[p];
        const zoneBonus = idx < 2 && p === "rib" || idx >= 2 && idx < 4 && p === "chain" || idx >= 4 && p === "buttress" ? 6 : 0;
        stability += spec.stability + zoneBonus;
        thrust += spec.thrustDelta - (idx >= 2 && idx < 4 && p === "chain" ? 4 : 0);
        weight += spec.weight;
        maxLoad += spec.maxLoadBonus;
      });
      thrust = Math.max(0, thrust);
      const targetStability = isGrand ? 115 : 100;
      const maxThrust = 20;
      const solved = filled >= 4 && stability >= targetStability && thrust <= maxThrust && weight <= maxLoad;
      return { stability, thrust, weight, maxLoad, filled, solved };
    }
    updatePerspectiveUI() {
      const hOk = Math.abs(this.horizonY - this.targetHorizonY) <= 0.045;
      const vpOk = Math.abs(this.vpX - this.targetVPX) <= 0.045 && hOk;
      const raysOk = Math.abs(this.leftRayY - this.targetLeftY) <= 0.055 && Math.abs(this.rightRayY - this.targetRightY) <= 0.055;
      if (hOk && !this.lockedFlags.horizon) this.onSfx("snap");
      if (vpOk && !this.lockedFlags.vp) this.onSfx("snap");
      if (raysOk && !this.lockedFlags.rays) this.onSfx("snap");
      this.lockedFlags = { horizon: hOk, vp: vpOk, rays: raysOk };
      const accuracy = Math.round(
        (hOk ? 34 : Math.max(0, 34 - Math.abs(this.horizonY - this.targetHorizonY) * 140)) + (vpOk ? 33 : Math.max(0, 33 - Math.abs(this.vpX - this.targetVPX) * 130)) + (raysOk ? 33 : Math.max(
          0,
          33 - (Math.abs(this.leftRayY - this.targetLeftY) + Math.abs(this.rightRayY - this.targetRightY)) * 90
        ))
      );
      this.gaugesEl.innerHTML = `
      <div class="gauge-item">Horizon: <strong style="color:${hOk ? "#3b6b28" : "#8f2424"}">${hOk ? "Aligned \u2713" : "Adjust"}</strong></div>
      <div class="gauge-item">Vanishing Pt: <strong style="color:${vpOk ? "#3b6b28" : "#8f2424"}">${vpOk ? "Locked \u2713" : "Adjust"}</strong></div>
      <div class="gauge-item">Cornice Rays: <strong style="color:${raysOk ? "#3b6b28" : "#8f2424"}">${raysOk ? "Converged \u2713" : "Adjust"}</strong></div>
      <div class="gauge-item">Precision: <strong>${Math.min(100, accuracy)}%</strong></div>
    `;
      const allOk = hOk && vpOk && raysOk;
      this.verifyBtn.textContent = allOk ? "Seal Perspective Blueprint \u2713" : "Align All Guides";
      this.verifyBtn.disabled = !allOk;
    }
    updateDomeUI() {
      const m = this.computeDomeMetrics();
      const targetStability = this.activeDef?.puzzleVariant === 1 ? 115 : 100;
      const stabOk = m.stability >= targetStability;
      const thrustOk = m.thrust <= 20;
      const weightOk = m.weight <= m.maxLoad;
      this.gaugesEl.innerHTML = `
      <div class="gauge-item">Stability: <strong style="color:${stabOk ? "#3b6b28" : "#8f2424"}">${m.stability}/${targetStability}</strong></div>
      <div class="gauge-item">Outward Thrust: <strong style="color:${thrustOk ? "#3b6b28" : "#8f2424"}">${m.thrust}% (\u226420%)</strong></div>
      <div class="gauge-item">Weight Load: <strong style="color:${weightOk ? "#3b6b28" : "#8f2424"}">${m.weight}/${m.maxLoad}</strong></div>
    `;
      this.verifyBtn.textContent = m.solved ? "Verify & Seal Engineering \u2713" : "Balance Dome Forces";
      this.verifyBtn.disabled = !m.solved;
    }
    verifyAndComplete() {
      if (!this.activeDef) return;
      if (this.activeDef.puzzleKind === "perspective") {
        if (this.lockedFlags.horizon && this.lockedFlags.vp && this.lockedFlags.rays) {
          this.onSolved(this.activeDef.id);
        } else {
          this.onSfx("warning");
        }
      } else {
        const m = this.computeDomeMetrics();
        if (m.solved) {
          this.onSolved(this.activeDef.id);
        } else {
          this.onSfx("warning");
        }
      }
    }
    autoSolveForTest() {
      if (!this.activeDef) return;
      if (this.activeDef.puzzleKind === "perspective") {
        this.horizonY = this.targetHorizonY;
        this.vpX = this.targetVPX;
        this.leftRayY = this.targetLeftY;
        this.rightRayY = this.targetRightY;
        this.updatePerspectiveUI();
      } else {
        this.domeSlots = ["rib", "rib", "chain", "chain", "buttress", "buttress"];
        this.updateDomeUI();
      }
      this.render();
      this.verifyAndComplete();
    }
    bindPointerEvents() {
      const getNorm = (e) => {
        const r = this.canvas.getBoundingClientRect();
        return {
          x: Math.max(0.04, Math.min(0.96, (e.clientX - r.left) / r.width)),
          y: Math.max(0.06, Math.min(0.94, (e.clientY - r.top) / r.height))
        };
      };
      this.canvas.addEventListener("pointerdown", (e) => {
        if (!this.activeDef) return;
        this.canvas.setPointerCapture(e.pointerId);
        const pt = getNorm(e);
        if (this.activeDef.puzzleKind === "perspective") {
          const dVP = Math.hypot(pt.x - this.vpX, pt.y - this.horizonY);
          const dLeft = Math.hypot(pt.x - 0.14, pt.y - this.leftRayY);
          const dRight = Math.hypot(pt.x - 0.86, pt.y - this.rightRayY);
          const dHor = Math.abs(pt.y - this.horizonY);
          if (dVP < 0.075) this.dragging = "vp";
          else if (dLeft < 0.085) this.dragging = "left";
          else if (dRight < 0.085) this.dragging = "right";
          else if (dHor < 0.06) this.dragging = "horizon";
          else {
            if (pt.x < 0.28) {
              this.leftRayY = pt.y;
              this.dragging = "left";
            } else if (pt.x > 0.72) {
              this.rightRayY = pt.y;
              this.dragging = "right";
            } else {
              this.vpX = pt.x;
              this.horizonY = pt.y;
              this.dragging = "vp";
            }
            this.updatePerspectiveUI();
            this.render();
          }
        } else {
          for (let i = 0; i < this.domeSlotCoords.length; i++) {
            const sc = this.domeSlotCoords[i];
            if (Math.hypot(pt.x - sc.x, pt.y - sc.y) < 0.085) {
              this.domeSlots[i] = this.domeSlots[i] === this.selectedPart ? null : this.selectedPart;
              this.onSfx("chisel");
              this.updateDomeUI();
              this.render();
              break;
            }
          }
        }
      });
      this.canvas.addEventListener("pointermove", (e) => {
        if (!this.dragging || !this.activeDef || this.activeDef.puzzleKind !== "perspective") return;
        const pt = getNorm(e);
        if (this.dragging === "vp") {
          this.vpX = Math.max(0.24, Math.min(0.76, pt.x));
          this.horizonY = Math.max(0.22, Math.min(0.74, pt.y));
        } else if (this.dragging === "horizon") {
          this.horizonY = Math.max(0.22, Math.min(0.74, pt.y));
        } else if (this.dragging === "left") {
          this.leftRayY = Math.max(0.08, Math.min(0.45, pt.y));
        } else if (this.dragging === "right") {
          this.rightRayY = Math.max(0.08, Math.min(0.45, pt.y));
        }
        this.updatePerspectiveUI();
        this.render();
      });
      const endDrag = () => {
        this.dragging = null;
      };
      this.canvas.addEventListener("pointerup", endDrag);
      this.canvas.addEventListener("pointercancel", endDrag);
    }
    render() {
      if (!this.activeDef) return;
      this.resizeCanvas();
      const { ctx, canvas } = this;
      const W = canvas.width;
      const H = canvas.height;
      ctx.fillStyle = "#f2e3c2";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "rgba(130, 92, 50, 0.14)";
      ctx.lineWidth = 1;
      const step = Math.max(24, Math.round(W / 24));
      for (let x = step; x < W; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = step; y < H; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(92, 60, 28, 0.55)";
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, W - 20, H - 20);
      if (this.activeDef.puzzleKind === "perspective") {
        this.drawPerspectiveBlueprint(W, H);
      } else {
        this.drawDomeBlueprint(W, H);
      }
    }
    drawPerspectiveBlueprint(W, H) {
      const ctx = this.ctx;
      const tvx = this.targetVPX * W;
      const tvy = this.targetHorizonY * H;
      const lx = 0.14 * W;
      const rx = 0.86 * W;
      const tly = this.targetLeftY * H;
      const tryY = this.targetRightY * H;
      ctx.strokeStyle = "rgba(72, 46, 24, 0.72)";
      ctx.lineWidth = 2;
      for (let i = 0; i <= 6; i++) {
        const fx = W * (0.08 + i / 6 * 0.84);
        ctx.beginPath();
        ctx.moveTo(fx, H * 0.94);
        ctx.lineTo(tvx + (fx - tvx) * 0.25, tvy + (H * 0.94 - tvy) * 0.25);
        ctx.stroke();
      }
      for (let row = 1; row <= 4; row++) {
        const t = row / 5;
        const y = tvy + (H * 0.94 - tvy) * (0.28 + t * 0.72);
        ctx.beginPath();
        ctx.moveTo(W * 0.08, y);
        ctx.lineTo(W * 0.92, y);
        ctx.stroke();
      }
      const drawArcadeSide = (startX, topY, dir) => {
        const baseBottom = H * 0.88;
        ctx.strokeStyle = "rgba(110, 68, 32, 0.85)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(startX, topY);
        ctx.lineTo(tvx + (startX - tvx) * 0.22, tvy + (topY - tvy) * 0.22);
        ctx.stroke();
        [0, 0.24, 0.46, 0.64].forEach((depth) => {
          const px = startX + (tvx - startX) * depth;
          const pyTop = topY + (tvy - topY) * depth;
          const pyBot = baseBottom + (tvy - baseBottom) * depth;
          const colW = Math.max(5, 16 * (1 - depth * 0.72));
          ctx.fillStyle = "rgba(186, 152, 108, 0.45)";
          ctx.fillRect(px - colW / 2, pyTop, colW, pyBot - pyTop);
          ctx.strokeStyle = "rgba(72, 46, 24, 0.85)";
          ctx.lineWidth = 1.6;
          ctx.strokeRect(px - colW / 2, pyTop, colW, pyBot - pyTop);
        });
        ctx.strokeStyle = this.showHint ? "#2f7a2c" : "rgba(140, 82, 34, 0.45)";
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(startX + dir * 0, topY, 13, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      };
      drawArcadeSide(lx, tly, 1);
      drawArcadeSide(rx, tryY, -1);
      if (this.showHint) {
        ctx.strokeStyle = "rgba(47, 122, 44, 0.65)";
        ctx.setLineDash([6, 5]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(20, tvy);
        ctx.lineTo(W - 20, tvy);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(tvx, tvy, 16, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      const hy = this.horizonY * H;
      const vx = this.vpX * W;
      const ply = this.leftRayY * H;
      const pry = this.rightRayY * H;
      ctx.strokeStyle = this.lockedFlags.horizon ? "#3b7a2c" : "#b84b2a";
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 6]);
      ctx.beginPath();
      ctx.moveTo(18, hy);
      ctx.lineTo(W - 18, hy);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = this.lockedFlags.rays && this.lockedFlags.vp ? "#3b7a2c" : "#c9861c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(lx, ply);
      ctx.lineTo(vx, hy);
      ctx.lineTo(rx, pry);
      ctx.stroke();
      const drawHandle = (x, y, label, locked) => {
        ctx.fillStyle = locked ? "#4a8a36" : "#c95633";
        ctx.beginPath();
        ctx.arc(x, y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fff6e0";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = "#2b190d";
        ctx.font = `700 ${Math.max(12, Math.round(W * 0.017))}px Spectral, Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillText(label, x, y - 18);
      };
      drawHandle(vx, hy, "VP / Horizon", this.lockedFlags.vp);
      drawHandle(lx, ply, "Left Cornice", Math.abs(this.leftRayY - this.targetLeftY) <= 0.055);
      drawHandle(rx, pry, "Right Cornice", Math.abs(this.rightRayY - this.targetRightY) <= 0.055);
    }
    drawDomeBlueprint(W, H) {
      const ctx = this.ctx;
      const m = this.computeDomeMetrics();
      const cx = W * 0.5;
      ctx.strokeStyle = "#4a3019";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(W * 0.16, H * 0.88);
      ctx.lineTo(W * 0.16, H * 0.56);
      ctx.quadraticCurveTo(W * 0.24, H * 0.14, cx, H * 0.11);
      ctx.quadraticCurveTo(W * 0.76, H * 0.14, W * 0.84, H * 0.56);
      ctx.lineTo(W * 0.84, H * 0.88);
      ctx.stroke();
      ctx.strokeStyle = "rgba(74, 48, 25, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W * 0.25, H * 0.88);
      ctx.lineTo(W * 0.25, H * 0.58);
      ctx.quadraticCurveTo(W * 0.31, H * 0.24, cx, H * 0.2);
      ctx.quadraticCurveTo(W * 0.69, H * 0.24, W * 0.75, H * 0.58);
      ctx.lineTo(W * 0.75, H * 0.88);
      ctx.stroke();
      ctx.strokeStyle = "#4a3019";
      ctx.strokeRect(cx - W * 0.035, H * 0.04, W * 0.07, H * 0.07);
      const thrustColor = m.thrust > 20 ? "#b82b2b" : "#4a8a36";
      const arrowLen = Math.max(18, Math.min(72, m.thrust * 0.85));
      ctx.strokeStyle = thrustColor;
      ctx.fillStyle = thrustColor;
      ctx.lineWidth = 3;
      [
        { x: W * 0.23, y: H * 0.53, dir: -1 },
        { x: W * 0.77, y: H * 0.53, dir: 1 }
      ].forEach(({ x, y, dir }) => {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + dir * arrowLen, y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + dir * arrowLen, y);
        ctx.lineTo(x + dir * (arrowLen - 10), y - 6);
        ctx.lineTo(x + dir * (arrowLen - 10), y + 6);
        ctx.closePath();
        ctx.fill();
      });
      if (this.showHint) {
        ctx.fillStyle = "#2d6a27";
        ctx.font = `700 ${Math.max(13, Math.round(W * 0.018))}px Spectral, Georgia, serif`;
        ctx.textAlign = "center";
        ctx.fillText("Tip: Herringbone Ribs at Crown \xB7 Iron Chains at Drum \xB7 Marble Buttresses at Base", cx, H * 0.94);
      }
      this.domeSlotCoords.forEach((sc, idx) => {
        const sx = sc.x * W;
        const sy = sc.y * H;
        const placed = this.domeSlots[idx];
        const spec = placed ? DOME_PARTS[placed] : null;
        ctx.fillStyle = spec ? spec.color : "rgba(255, 248, 230, 0.85)";
        ctx.beginPath();
        ctx.arc(sx, sy, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = spec ? "#fff5dc" : "#7d562d";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.fillStyle = spec ? "#fff8ea" : "#5a402c";
        ctx.font = `700 ${Math.max(11, Math.round(W * 0.015))}px Spectral, Georgia, serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        const shortCode = spec ? spec.id === "rib" ? "RIB" : spec.id === "chain" ? "CHN" : "BTR" : "+";
        ctx.fillText(shortCode, sx, sy);
        ctx.textBaseline = "alphabetic";
        ctx.fillStyle = "#2c1e14";
        ctx.font = `700 ${Math.max(11, Math.round(W * 0.014))}px Spectral, Georgia, serif`;
        ctx.fillText(sc.zone, sx, sy + 36);
      });
    }
  };

  // src/ui.ts
  var UIManager = class {
    sim;
    audio;
    puzzle;
    hudFlorins = document.getElementById("hud-florins");
    hudPrestige = document.getElementById("hud-prestige");
    hudScholarship = document.getElementById("hud-scholarship");
    hudQuarter = document.getElementById("hud-quarter");
    objectiveStrip = document.getElementById("objective-strip");
    toastArea = document.getElementById("toast-area");
    btnCommissions = document.getElementById("btn-commissions");
    btnLoan = document.getElementById("btn-loan");
    btnNextQuarter = document.getElementById("btn-next-quarter");
    btnHelp = document.getElementById("btn-help");
    btnMute = document.getElementById("btn-mute");
    drawerEl = document.getElementById("workshop-drawer");
    quickDockEl = document.getElementById("quick-dock");
    modalTitle = document.getElementById("modal-title");
    modalCommissions = document.getElementById("modal-commissions");
    commissionsList = document.getElementById("commissions-list");
    modalPuzzle = document.getElementById("modal-puzzle");
    puzzleTitle = document.getElementById("puzzle-title");
    puzzleInstructions = document.getElementById("puzzle-instructions");
    modalEvent = document.getElementById("modal-event");
    eventTitle = document.getElementById("event-title");
    eventSubtitle = document.getElementById("event-subtitle");
    eventBody = document.getElementById("event-body");
    eventActions = document.getElementById("event-actions");
    btnEventClose = document.getElementById("btn-event-close");
    modalEndgame = document.getElementById("modal-endgame");
    endgameCrest = document.getElementById("endgame-crest");
    endgameTitle = document.getElementById("endgame-title");
    endgameDesc = document.getElementById("endgame-desc");
    endgameStats = document.getElementById("endgame-stats");
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.puzzle = new BlueprintPuzzleController(
        document.getElementById("puzzle-canvas"),
        document.getElementById("puzzle-gauges"),
        document.getElementById("puzzle-palette"),
        document.getElementById("btn-puzzle-verify"),
        (commissionId) => {
          this.modalPuzzle.classList.add("hidden");
          this.sim.completeCommission(commissionId);
        },
        (sfx) => this.playSfx(sfx)
      );
      this.bindControls();
      this.bindSimEvents();
      this.render(this.sim.state);
    }
    playSfx(name) {
      switch (name) {
        case "coin":
          this.audio.playCoin();
          break;
        case "parchment":
          this.audio.playParchment();
          break;
        case "chisel":
          this.audio.playChisel();
          break;
        case "snap":
          this.audio.playSnap();
          break;
        case "fanfare":
          this.audio.playFanfare();
          break;
        case "warning":
          this.audio.playWarning();
          break;
        case "bell":
          this.audio.playBell();
          break;
      }
    }
    bindControls() {
      const startBtn = document.getElementById("btn-start-game");
      startBtn.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
      });
      const playAgainBtn = document.getElementById("btn-play-again");
      playAgainBtn.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.modalEndgame.classList.add("hidden");
        this.sim.startNewGame();
      });
      this.btnCommissions.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.openCommissionsModal();
      });
      this.btnLoan.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.openLoanModal();
      });
      this.btnNextQuarter.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.advanceQuarter();
      });
      this.btnHelp.addEventListener("click", () => {
        this.openHelpModal();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u2715\u266A" : "\u266A";
      });
      document.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-close-modal");
          if (id) document.getElementById(id)?.classList.add("hidden");
        });
      });
      document.getElementById("btn-close-puzzle").addEventListener("click", () => {
        this.modalPuzzle.classList.add("hidden");
      });
      document.getElementById("btn-puzzle-hint").addEventListener("click", () => {
        this.puzzle.triggerHint();
      });
      document.getElementById("btn-puzzle-verify").addEventListener("click", () => {
        this.puzzle.verifyAndComplete();
      });
      this.btnEventClose.addEventListener("click", () => {
        if (!this.sim.state.pendingEvent) {
          this.modalEvent.classList.add("hidden");
        }
      });
      window.addEventListener("resize", () => {
        if (!this.modalPuzzle.classList.contains("hidden")) {
          this.puzzle.render();
        }
      });
    }
    bindSimEvents() {
      this.sim.on("change", (state) => this.render(state));
      this.sim.on("sfx", (name) => this.playSfx(name));
      this.sim.on("toast", (msg) => this.showToast(msg));
      this.sim.on("eventModal", () => this.showPendingEventModal());
    }
    showToast(msg) {
      const el = document.createElement("div");
      el.className = "toast";
      el.textContent = msg;
      this.toastArea.appendChild(el);
      window.setTimeout(() => {
        el.remove();
      }, 3400);
    }
    openCommissionsModal() {
      this.audio.playParchment();
      this.renderCommissionsList();
      this.modalCommissions.classList.remove("hidden");
    }
    openPuzzleModal(commissionId) {
      const def = COMMISSIONS.find((c) => c.id === commissionId);
      if (!def) return;
      this.modalCommissions.classList.add("hidden");
      this.puzzleTitle.textContent = `${def.title} \u2014 ${def.subtitle}`;
      this.puzzleInstructions.textContent = def.puzzleKind === "perspective" ? "Drag the Horizon, Vanishing Point (VP), and Left/Right Cornice rays so all orthogonal lines converge accurately." : "Select structural pieces below and tap the 6 blueprint slots to stabilize the dome while keeping outward thrust \u2264 20% and weight within load limits.";
      this.modalPuzzle.classList.remove("hidden");
      requestAnimationFrame(() => {
        this.puzzle.open(def);
      });
    }
    openLoanModal() {
      const loan = this.sim.state.loan;
      this.eventTitle.textContent = "Lombard Banking Syndicate";
      this.eventSubtitle.textContent = "Emergency Credit & Repayment Ledger";
      this.btnEventClose.style.display = "";
      this.eventActions.innerHTML = "";
      if (loan.active) {
        this.eventBody.innerHTML = `
        <p>You currently owe <strong>${loan.repaymentAmount} Florins</strong> to the syndicate, due in <strong>${loan.quartersLeft} quarter(s)</strong>.</p>
        <p>Failing to repay before the deadline triggers immediate <strong>Foreclosure</strong>.</p>
      `;
        const repayBtn = document.createElement("button");
        repayBtn.className = "btn btn-primary";
        repayBtn.textContent = `Repay ${loan.repaymentAmount} Fl`;
        repayBtn.disabled = this.sim.state.florins < loan.repaymentAmount;
        repayBtn.addEventListener("click", () => {
          this.sim.repayLoan();
          this.modalEvent.classList.add("hidden");
        });
        this.eventActions.appendChild(repayBtn);
      } else {
        this.eventBody.innerHTML = `
        <p>Need urgent capital to fund workshops or counter House Ferranti?</p>
        <p>Borrow <strong>+200 Florins</strong> immediately. You must repay <strong>260 Florins</strong> (30% interest) within <strong>3 quarters</strong> or face foreclosure.</p>
      `;
        const borrowBtn = document.createElement("button");
        borrowBtn.className = "btn btn-danger";
        borrowBtn.textContent = "Borrow +200 Florins";
        borrowBtn.addEventListener("click", () => {
          this.sim.takeEmergencyLoan();
          this.modalEvent.classList.add("hidden");
        });
        this.eventActions.appendChild(borrowBtn);
      }
      const cancelBtn = document.createElement("button");
      cancelBtn.className = "btn";
      cancelBtn.textContent = "Close";
      cancelBtn.addEventListener("click", () => this.modalEvent.classList.add("hidden"));
      this.eventActions.appendChild(cancelBtn);
      this.modalEvent.classList.remove("hidden");
    }
    openHelpModal() {
      this.eventTitle.textContent = "Patron\u2019s Handbook";
      this.eventSubtitle.textContent = "How to Triumph in Renaissance Florence";
      this.btnEventClose.style.display = "";
      this.eventBody.innerHTML = `
      <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:6px;">
        <li><strong>Goal:</strong> Complete the <em>Grand Cathedral Cupola</em> and reach <strong>100 Civic Prestige</strong> within 12 Quarters without going bankrupt.</li>
        <li><strong>Workshops:</strong> Click any courtyard pavilion (or bottom pill) to Fund, Boost (+50 Fl), or Upgrade it.</li>
        <li><strong>Commissions &amp; Puzzles:</strong> Once a commission reaches 100%, open <em>Commissions</em> (or click the central marble plinth) to solve its hands-on Perspective or Dome blueprint!</li>
        <li><strong>Scholars &amp; Rivals:</strong> Rising Prestige brings Scholar Wage Demands and House Ferranti buyouts. Use Emergency Loans wisely!</li>
      </ul>
    `;
      this.eventActions.innerHTML = "";
      const ok = document.createElement("button");
      ok.className = "btn btn-primary";
      ok.textContent = "Understood";
      ok.addEventListener("click", () => this.modalEvent.classList.add("hidden"));
      this.eventActions.appendChild(ok);
      this.modalEvent.classList.remove("hidden");
    }
    showPendingEventModal() {
      const ev = this.sim.state.pendingEvent;
      if (!ev) return;
      this.btnEventClose.style.display = "none";
      this.eventActions.innerHTML = "";
      if (ev.type === "rival_bid") {
        const ws = this.sim.state.workshops[ev.workshopId];
        this.eventTitle.textContent = "House Ferranti Buyout Attempt!";
        this.eventSubtitle.textContent = `Rival Banking House Targets ${ws.name}`;
        this.eventBody.innerHTML = `
        <p>Envoys from <strong>House Ferranti</strong> have offered double wages to poach your <strong>${ws.name}</strong> contract (${ws.scholar.name}).</p>
        <p>How will your banking house respond?</p>
      `;
        const bCounter = document.createElement("button");
        bCounter.className = "btn btn-primary";
        bCounter.textContent = `Counter-Bid (-${ev.counterCost} Fl, +8 Prs)`;
        bCounter.disabled = this.sim.state.florins < ev.counterCost;
        bCounter.addEventListener("click", () => {
          this.sim.resolveRivalBid("counter");
          this.modalEvent.classList.add("hidden");
        });
        const bPres = document.createElement("button");
        bPres.className = "btn btn-gold";
        bPres.textContent = `Guild Influence (-${ev.prestigeCost} Prs)`;
        bPres.disabled = this.sim.state.prestige < ev.prestigeCost;
        bPres.addEventListener("click", () => {
          this.sim.resolveRivalBid("prestige");
          this.modalEvent.classList.add("hidden");
        });
        const bConcede = document.createElement("button");
        bConcede.className = "btn";
        bConcede.textContent = "Concede (Poached 2 Qtrs)";
        bConcede.addEventListener("click", () => {
          this.sim.resolveRivalBid("concede");
          this.modalEvent.classList.add("hidden");
        });
        this.eventActions.append(bConcede, bPres, bCounter);
      } else {
        const ws = this.sim.state.workshops[ev.workshopId];
        this.eventTitle.textContent = "Scholar Stipend Demand";
        this.eventSubtitle.textContent = `${ev.scholarName} \xB7 ${ws.name}`;
        this.eventBody.innerHTML = `
        <p>As Florence's fame spreads across Italy, <strong>${ev.scholarName}</strong> has received rival offers from Venice and Rome.</p>
        <p>They request a permanent stipend raise of <strong>+${ev.raiseAmount} Florins/quarter</strong>.</p>
      `;
        const bDecline = document.createElement("button");
        bDecline.className = "btn";
        bDecline.textContent = "Decline (-Output)";
        bDecline.addEventListener("click", () => {
          this.sim.resolveWageDemand(false);
          this.modalEvent.classList.add("hidden");
        });
        const bGrant = document.createElement("button");
        bGrant.className = "btn btn-primary";
        bGrant.textContent = `Grant +${ev.raiseAmount} Fl/qtr (+4 Prs)`;
        bGrant.addEventListener("click", () => {
          this.sim.resolveWageDemand(true);
          this.modalEvent.classList.add("hidden");
        });
        this.eventActions.append(bDecline, bGrant);
      }
      this.modalEvent.classList.remove("hidden");
    }
    renderCommissionsList() {
      const st = this.sim.state;
      this.commissionsList.innerHTML = "";
      for (const def of COMMISSIONS) {
        const cs = st.commissions[def.id];
        const isActive = st.activeCommissionId === def.id && !cs.completed;
        const locked = st.scholarship < def.requiredScholarship && !cs.completed;
        const ready = !cs.completed && cs.progress >= 100 && !locked;
        const card = document.createElement("div");
        card.className = `comm-card ${cs.completed ? "done" : isActive ? "active" : ""}`;
        card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
          <h3 class="comm-name">${def.title}</h3>
          <span class="tag ${cs.completed ? "funded" : ""}">${cs.completed ? "Completed" : `${cs.progress}%`}</span>
        </div>
        <p class="comm-desc">${def.description}</p>
        <div style="font-size:12px;color:#5a402c;">
          Workshops: <strong>${def.primaryWorkshops.map((w) => st.workshops[w].name).join(" + ")}</strong> \xB7
          Min Scholarship: <strong>${def.requiredScholarship}</strong>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${cs.progress}%"></div></div>
        <div style="font-size:12px;font-weight:700;color:#6e4315;">
          Reward: +${def.rewardFlorins} Fl \xB7 +${def.rewardPrestige} Prestige \xB7 +${def.rewardScholarship} Scholarship
        </div>
      `;
        const row = document.createElement("div");
        row.style.cssText = "display:flex;justify-content:flex-end;gap:6px;margin-top:4px;";
        if (cs.completed) {
          row.innerHTML = `<span style="font-size:12px;font-weight:700;color:#345e22;">\u2713 Installed in Florence</span>`;
        } else if (ready) {
          const solveBtn = document.createElement("button");
          solveBtn.className = "btn btn-primary pulse-badge";
          solveBtn.textContent = "Solve Blueprint Puzzle";
          solveBtn.addEventListener("click", () => this.openPuzzleModal(def.id));
          row.appendChild(solveBtn);
        } else if (locked) {
          const lockBtn = document.createElement("button");
          lockBtn.className = "btn";
          lockBtn.disabled = true;
          lockBtn.textContent = `Need ${def.requiredScholarship} Scholarship`;
          row.appendChild(lockBtn);
        } else if (!isActive) {
          const focusBtn = document.createElement("button");
          focusBtn.className = "btn btn-gold";
          focusBtn.textContent = "Prioritize Commission";
          focusBtn.addEventListener("click", () => {
            this.sim.setActiveCommission(def.id);
            this.renderCommissionsList();
          });
          row.appendChild(focusBtn);
        } else {
          row.innerHTML = `<span style="font-size:12px;font-weight:700;color:#9c381b;">Active \u2014 Fund Workshops to 100%</span>`;
        }
        card.appendChild(row);
        this.commissionsList.appendChild(card);
      }
    }
    renderWorkshopDrawer(st) {
      if (!st.selectedWorkshop || st.screen !== "playing") {
        this.drawerEl.classList.add("hidden");
        return;
      }
      const ws = st.workshops[st.selectedWorkshop];
      const qCost = this.sim.getWorkshopQuarterCost(ws.id);
      const upgCost = ws.level < 3 ? ws.upgradeCosts[ws.level - 1] : null;
      const tagClass = ws.poachedQuarters > 0 ? "poached" : ws.funded ? "funded" : "";
      const tagLabel = ws.poachedQuarters > 0 ? `Poached (${ws.poachedQuarters}q)` : ws.funded ? "Funded" : "Idle";
      this.drawerEl.classList.remove("hidden");
      this.drawerEl.innerHTML = `
      <div class="ws-info">
        <div class="ws-title-row">
          <h3 class="ws-title">${ws.name} (Lv.${ws.level})</h3>
          <span class="tag ${tagClass}">${tagLabel}</span>
        </div>
        <div class="ws-meta"><strong>${ws.scholar.name}</strong> (${ws.scholar.origin}) \xB7 Cost: <strong>${qCost} Fl/qtr</strong> \xB7 ${ws.description}</div>
      </div>
      <div class="ws-controls" id="drawer-btns"></div>
    `;
      const controls = this.drawerEl.querySelector("#drawer-btns");
      const fundBtn = document.createElement("button");
      fundBtn.className = `btn ${ws.funded ? "btn-olive" : "btn-gold"}`;
      fundBtn.textContent = ws.funded ? "Funded \u2713" : "Fund Workshop";
      fundBtn.disabled = ws.poachedQuarters > 0;
      fundBtn.addEventListener("click", () => this.sim.toggleWorkshopFunding(ws.id));
      const boostBtn = document.createElement("button");
      boostBtn.className = "btn btn-primary";
      boostBtn.textContent = "Boost (-50 Fl)";
      boostBtn.disabled = ws.poachedQuarters > 0 || st.florins < 50;
      boostBtn.addEventListener("click", () => this.sim.boostWorkshop(ws.id));
      const upgBtn = document.createElement("button");
      upgBtn.className = "btn";
      upgBtn.textContent = upgCost ? `Upgrade (-${upgCost} Fl)` : "Max Level";
      upgBtn.disabled = !upgCost || st.florins < upgCost;
      upgBtn.addEventListener("click", () => this.sim.upgradeWorkshop(ws.id));
      const closeBtn = document.createElement("button");
      closeBtn.className = "btn btn-icon";
      closeBtn.textContent = "\u2715";
      closeBtn.addEventListener("click", () => this.sim.selectWorkshop(null));
      controls.append(fundBtn, boostBtn, upgBtn, closeBtn);
    }
    renderQuickDock(st) {
      this.quickDockEl.innerHTML = "";
      if (st.screen !== "playing") return;
      for (const id of WORKSHOP_ORDER) {
        const ws = st.workshops[id];
        const btn = document.createElement("button");
        btn.className = `btn dock-pill ${st.selectedWorkshop === id ? "active" : ""}`;
        const dot = ws.poachedQuarters > 0 ? "\u25CF" : ws.funded ? "\u25C6" : "\u25C7";
        btn.textContent = `${dot} ${ws.name} Lv.${ws.level}`;
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.sim.selectWorkshop(st.selectedWorkshop === id ? null : id);
        });
        this.quickDockEl.appendChild(btn);
      }
    }
    renderEndgame(st) {
      if (st.screen !== "gameover") {
        this.modalEndgame.classList.add("hidden");
        return;
      }
      const completed = Object.values(st.commissions).filter((c) => c.completed).length;
      if (st.outcome === "victory") {
        this.endgameCrest.textContent = "Triumph of the Renaissance";
        this.endgameTitle.textContent = "Premier Patron of Florence";
        this.endgameDesc.textContent = "Your sunlit cupola crowns the skyline of Florence, and humanist scholars from across Europe gather in your courtyard.";
      } else if (st.outcome === "foreclosure") {
        this.endgameCrest.textContent = "Syndicate Foreclosure";
        this.endgameTitle.textContent = "Loan Defaulted";
        this.endgameDesc.textContent = "The Lombard Syndicate seized your banking house when the emergency loan went unpaid.";
      } else if (st.outcome === "bankruptcy") {
        this.endgameCrest.textContent = "Treasury Exhausted";
        this.endgameTitle.textContent = "Banking House Bankrupt";
        this.endgameDesc.textContent = "Rising workshop stipends drained your Florins below zero. Balance solvency and patronage on your next run!";
      } else {
        this.endgameCrest.textContent = "Twelve Quarters Elapsed";
        this.endgameTitle.textContent = "The Civic Council Moves On";
        this.endgameDesc.textContent = "The twelve-quarter charter ended before the Grand Cathedral Cupola and 100 Civic Prestige were achieved.";
      }
      this.endgameStats.innerHTML = `
      <div><strong>Final Civic Prestige:</strong> ${st.prestige} / ${st.targetPrestige}</div>
      <div><strong>Humanist Scholarship:</strong> ${st.scholarship}</div>
      <div><strong>Commissions Completed:</strong> ${completed} / ${COMMISSIONS.length}</div>
      <div><strong>Renowned Scholars Attracted:</strong> ${st.scholarsAttracted.length}</div>
      <div><strong>Treasury Remaining:</strong> ${st.florins} Florins</div>
    `;
      this.modalEndgame.classList.remove("hidden");
    }
    render(st) {
      const uiLayer = document.getElementById("ui-layer");
      uiLayer?.classList.toggle("hidden", st.screen === "title");
      this.modalTitle.classList.toggle("hidden", st.screen !== "title");
      this.hudFlorins.textContent = `${st.florins} Fl`;
      this.hudFlorins.className = `stat-val ${st.florins < 90 ? "low" : ""}`;
      this.hudPrestige.textContent = `${st.prestige}/${st.targetPrestige}`;
      this.hudPrestige.className = `stat-val ${st.prestige >= st.targetPrestige ? "good" : ""}`;
      this.hudScholarship.textContent = `${st.scholarship}`;
      this.hudQuarter.textContent = `${Math.min(st.quarter, st.maxQuarters)}/${st.maxQuarters}`;
      if (st.loan.active) {
        this.btnLoan.className = "btn btn-danger pulse-badge";
        this.btnLoan.textContent = `Loan: ${st.loan.repaymentAmount} Fl (${st.loan.quartersLeft}q)`;
      } else {
        this.btnLoan.className = "btn";
        this.btnLoan.textContent = "Bank Loan";
      }
      const ready = this.sim.getReadyCommission();
      if (ready) {
        this.btnCommissions.className = "btn btn-gold pulse-badge";
        this.btnCommissions.textContent = "Solve Blueprint!";
      } else {
        this.btnCommissions.className = "btn btn-gold";
        this.btnCommissions.textContent = "Commissions";
      }
      const activeDef = this.sim.getActiveCommissionDef();
      const activeSt = st.commissions[activeDef.id];
      if (ready) {
        this.objectiveStrip.innerHTML = `<span><strong>${ready.title}</strong> is ready \u2014 open <strong>Solve Blueprint!</strong> or click the central plinth!</span>`;
      } else {
        this.objectiveStrip.innerHTML = `<span>Active: <strong>${activeDef.title}</strong> (${activeSt.progress}%) \xB7 Goal: <strong>Grand Cupola</strong> &amp; <strong>100 Prestige</strong></span>`;
      }
      this.renderWorkshopDrawer(st);
      this.renderQuickDock(st);
      this.renderEndgame(st);
      if (!this.modalCommissions.classList.contains("hidden")) {
        this.renderCommissionsList();
      }
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new FlorenceAudio();
    void audio.init();
    const sim = new GameSimulation();
    const ui = new UIManager(sim, audio);
    const scene = new CourtyardScene();
    scene.bindExternal(sim, () => ui.openCommissionsModal());
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "phaser-container",
      backgroundColor: "#2b1d12",
      width: window.innerWidth,
      height: window.innerHeight,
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
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return sim.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          phaserGame.step(performance.now() + i * 16.67, 16.67);
        }
      },
      pause() {
        phaserGame.scene.pause("CourtyardScene");
      },
      resume() {
        phaserGame.scene.resume("CourtyardScene");
      },
      startGame() {
        audio.unlockAndStartBgm();
        sim.startNewGame();
      },
      advanceQuarter() {
        sim.advanceQuarter();
      },
      openPuzzle(commissionId) {
        ui.openPuzzleModal(commissionId);
      },
      completeActivePuzzle() {
        ui.puzzle.autoSolveForTest();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVFodmJJRy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zY2VuZXMvQ291cnR5YXJkU2NlbmUudHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvcHV6emxlcy50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEZsb3JlbmNlQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IENvdXJ0eWFyZFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQ291cnR5YXJkU2NlbmUnO1xuaW1wb3J0IHsgR2FtZVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgVUlNYW5hZ2VyIH0gZnJvbSAnLi91aSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIHRyeSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIFByb2NlZWQgY2xlYW5seSBldmVuIGlmIGZvbnQgQVBJIGlzIHVuYXZhaWxhYmxlXG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBGbG9yZW5jZUF1ZGlvKCk7XG4gIHZvaWQgYXVkaW8uaW5pdCgpO1xuXG4gIGNvbnN0IHNpbSA9IG5ldyBHYW1lU2ltdWxhdGlvbigpO1xuICBjb25zdCB1aSA9IG5ldyBVSU1hbmFnZXIoc2ltLCBhdWRpbyk7XG4gIGNvbnN0IHNjZW5lID0gbmV3IENvdXJ0eWFyZFNjZW5lKCk7XG4gIHNjZW5lLmJpbmRFeHRlcm5hbChzaW0sICgpID0+IHVpLm9wZW5Db21taXNzaW9uc01vZGFsKCkpO1xuXG4gIGNvbnN0IHBoYXNlckdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ3BoYXNlci1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyYjFkMTInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgcGhhc2VyR2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5zdGF0ZTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBwaGFzZXJHYW1lLnN0ZXAocGVyZm9ybWFuY2Uubm93KCkgKyBpICogMTYuNjcsIDE2LjY3KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5wYXVzZSgnQ291cnR5YXJkU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHBoYXNlckdhbWUuc2NlbmUucmVzdW1lKCdDb3VydHlhcmRTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9LFxuICAgIGFkdmFuY2VRdWFydGVyKCkge1xuICAgICAgc2ltLmFkdmFuY2VRdWFydGVyKCk7XG4gICAgfSxcbiAgICBvcGVuUHV6emxlKGNvbW1pc3Npb25JZDogc3RyaW5nKSB7XG4gICAgICB1aS5vcGVuUHV6emxlTW9kYWwoY29tbWlzc2lvbklkKTtcbiAgICB9LFxuICAgIGNvbXBsZXRlQWN0aXZlUHV6emxlKCkge1xuICAgICAgdWkucHV6emxlLmF1dG9Tb2x2ZUZvclRlc3QoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBGbG9yZW5jZUF1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzdGFydGVkQmdtID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tZ3IgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNyxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAncGF0cm9uX2Zsb3JlbmNlX211dGUnLFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2Zsb3JlbmNlLm1wMycsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuc3RhcnRlZEJnbSkge1xuICAgICAgdGhpcy5zdGFydGVkQmdtID0gdHJ1ZTtcbiAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZ2V0Q3R4KCk6IHsgY3R4OiBBdWRpb0NvbnRleHQ7IG91dDogR2Fpbk5vZGUgfSB8IG51bGwge1xuICAgIGlmICh0aGlzLm1nci5pc011dGVkKCkpIHJldHVybiBudWxsO1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5tZ3IuY29udGV4dCB8fCAhdGhpcy5tZ3Iuc2Z4R2FpbikgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHsgY3R4OiB0aGlzLm1nci5jb250ZXh0LCBvdXQ6IHRoaXMubWdyLnNmeEdhaW4gfTtcbiAgfVxuXG4gIHBsYXlDb2luKCk6IHZvaWQge1xuICAgIGNvbnN0IGF1ZGlvID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIWF1ZGlvKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gYXVkaW87XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIFsxMzE4LjUsIDE3NjAsIDI2MzddLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gaSA9PT0gMCA/ICd0cmlhbmdsZScgOiAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIG5vdyArIGkgKiAwLjAzNSk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIGkgKiAwLjAzNSk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjE0IC8gKGkgKyAxKSwgbm93ICsgaSAqIDAuMDM1ICsgMC4wMSk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgaSAqIDAuMDM1ICsgMC4yMik7XG4gICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KG5vdyArIGkgKiAwLjAzNSk7XG4gICAgICBvc2Muc3RvcChub3cgKyBpICogMC4wMzUgKyAwLjI1KTtcbiAgICB9KTtcbiAgfVxuXG4gIHBsYXlQYXJjaG1lbnQoKTogdm9pZCB7XG4gICAgY29uc3QgYXVkaW8gPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghYXVkaW8pIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBhdWRpbztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgZHVyID0gMC4xNDtcbiAgICBjb25zdCBidWYgPSBjdHguY3JlYXRlQnVmZmVyKDEsIE1hdGguZmxvb3IoY3R4LnNhbXBsZVJhdGUgKiBkdXIpLCBjdHguc2FtcGxlUmF0ZSk7XG4gICAgY29uc3QgZGF0YSA9IGJ1Zi5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGRhdGEubGVuZ3RoOyBpKyspIHtcbiAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIE1hdGguc2luKChpIC8gZGF0YS5sZW5ndGgpICogTWF0aC5QSSk7XG4gICAgfVxuICAgIGNvbnN0IHNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBzcmMuYnVmZmVyID0gYnVmO1xuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxNDAwLCBub3cpO1xuICAgIGZpbHRlci5RLnNldFZhbHVlQXRUaW1lKDEuMiwgbm93KTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xOCwgbm93KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgZHVyKTtcbiAgICBzcmMuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChvdXQpO1xuICAgIHNyYy5zdGFydChub3cpO1xuICB9XG5cbiAgcGxheUNoaXNlbCgpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDU0MCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMTgwLCBub3cgKyAwLjA2KTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yMiwgbm93KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC4wOCk7XG4gICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KG91dCk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4wOSk7XG4gIH1cblxuICBwbGF5U25hcCgpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBub3RlcyA9IFs1ODcuMzMsIDg4MF07XG4gICAgbm90ZXMuZm9yRWFjaCgoZiwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZiwgbm93ICsgaWR4ICogMC4wNSk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIGlkeCAqIDAuMDUpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4xOCwgbm93ICsgaWR4ICogMC4wNSArIDAuMDE1KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBpZHggKiAwLjA1ICsgMC4yNCk7XG4gICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KG5vdyArIGlkeCAqIDAuMDUpO1xuICAgICAgb3NjLnN0b3Aobm93ICsgaWR4ICogMC4wNSArIDAuMjYpO1xuICAgIH0pO1xuICB9XG5cbiAgcGxheUJlbGwoKTogdm9pZCB7XG4gICAgY29uc3QgYXVkaW8gPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghYXVkaW8pIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBhdWRpbztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgWzM5MiwgNzg0LCAxMTc0LjY2XS5mb3JFYWNoKChmcmVxLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTYgLyAoaWR4ICsgMSksIG5vdyk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC43NSAvIChpZHggKiAwLjYgKyAxKSk7XG4gICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgICBvc2Muc3RvcChub3cgKyAwLjgpO1xuICAgIH0pO1xuICB9XG5cbiAgcGxheUZhbmZhcmUoKTogdm9pZCB7XG4gICAgY29uc3QgYXVkaW8gPSB0aGlzLmdldEN0eCgpO1xuICAgIGlmICghYXVkaW8pIHJldHVybjtcbiAgICBjb25zdCB7IGN0eCwgb3V0IH0gPSBhdWRpbztcbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgY2hvcmQgPSBbNDQwLCA1NTQuMzcsIDY1OS4yNSwgODgwXTtcbiAgICBjaG9yZC5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBjb25zdCB0ID0gbm93ICsgaSAqIDAuMDg1O1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCB0KTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjAwMSwgdCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjE4LCB0ICsgMC4wMik7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuNTIpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjU1KTtcbiAgICB9KTtcbiAgfVxuXG4gIHBsYXlXYXJuaW5nKCk6IHZvaWQge1xuICAgIGNvbnN0IGF1ZGlvID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIWF1ZGlvKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gYXVkaW87XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIFsyOTMuNjYsIDI2MS42M10uZm9yRWFjaCgoZnJlcSwgaSkgPT4ge1xuICAgICAgY29uc3QgdCA9IG5vdyArIGkgKiAwLjE2O1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgZmlsdGVyLnR5cGUgPSAnbG93cGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDg1MCwgdCk7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTQsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyAwLjI1KTtcbiAgICAgIG9zYy5jb25uZWN0KGZpbHRlcik7XG4gICAgICBmaWx0ZXIuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChvdXQpO1xuICAgICAgb3NjLnN0YXJ0KHQpO1xuICAgICAgb3NjLnN0b3AodCArIDAuMjgpO1xuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgR2FtZVNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFdPUktTSE9QX09SREVSIH0gZnJvbSAnLi4vZGF0YSc7XG5pbXBvcnQgeyBXb3Jrc2hvcElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgV29ya3Nob3BWaXN1YWwge1xuICBpZDogV29ya3Nob3BJZDtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHNoYWRvdzogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICBsYWJlbEJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBsYWJlbFRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBueDogbnVtYmVyO1xuICBueTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQ291cnR5YXJkU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IEdhbWVTaW11bGF0aW9uO1xuICBwcml2YXRlIG9uT3BlbkNvbW1pc3Npb25zITogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIGJnITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHBsaW50aCE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgcGxpbnRoQmFkZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHBhdHJvbiE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBwYXRyb25TaGFkb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgcHJpdmF0ZSB3b3Jrc2hvcHM6IFBhcnRpYWw8UmVjb3JkPFdvcmtzaG9wSWQsIFdvcmtzaG9wVmlzdWFsPj4gPSB7fTtcbiAgcHJpdmF0ZSBkdXN0TW90ZXM6IEFycmF5PHsgb2JqOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBwaGFzZTogbnVtYmVyIH0+ID0gW107XG4gIHByaXZhdGUgcGF0cm9uVGFyZ2V0ID0geyBueDogMC41LCBueTogMC42MiB9O1xuICBwcml2YXRlIHBhdHJvblBvcyA9IHsgbng6IDAuNSwgbnk6IDAuNjIgfTtcblxuICBwcml2YXRlIHVuYmluZEZuczogQXJyYXk8KCkgPT4gdm9pZD4gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0NvdXJ0eWFyZFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kRXh0ZXJuYWwoc2ltOiBHYW1lU2ltdWxhdGlvbiwgb25PcGVuQ29tbWlzc2lvbnM6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uT3BlbkNvbW1pc3Npb25zID0gb25PcGVuQ29tbWlzc2lvbnM7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvdXJ0eWFyZCcsICdhc3NldHMvYmFja2dyb3VuZHMvY291cnR5YXJkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd3NfYXJjaGl0ZWN0dXJlJywgJ2Fzc2V0cy9zcHJpdGVzL3dzX2FyY2hpdGVjdHVyZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dzX2FuYXRvbXknLCAnYXNzZXRzL3Nwcml0ZXMvd3NfYW5hdG9teS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dzX3RyYW5zbGF0aW9uJywgJ2Fzc2V0cy9zcHJpdGVzL3dzX3RyYW5zbGF0aW9uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd3Nfc2N1bHB0dXJlJywgJ2Fzc2V0cy9zcHJpdGVzL3dzX3NjdWxwdHVyZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BhdHJvbicsICdhc3NldHMvc3ByaXRlcy9wYXRyb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdwbGludGhfbW9kZWwnLCAnYXNzZXRzL3Nwcml0ZXMvcGxpbnRoX21vZGVsXzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLndvcmtzaG9wcyA9IHt9O1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG4gICAgdGhpcy5wYXRyb25Qb3MgPSB7IG54OiAwLjUsIG55OiAwLjYzIH07XG4gICAgdGhpcy5wYXRyb25UYXJnZXQgPSB7IG54OiAwLjUsIG55OiAwLjYzIH07XG5cbiAgICAvLyBTdW5saXQgRmxvcmVudGluZSBjb3VydHlhcmQgYmFja2dyb3VuZFxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY291cnR5YXJkJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIDQgUmVuYWlzc2FuY2UgV29ya3Nob3BzIHBvc2l0aW9uZWQgb24gdGhlIDQgc3VubGl0IG1hcmJsZSBxdWFkcmFudHNcbiAgICBjb25zdCBwbGFjZW1lbnRzOiBSZWNvcmQ8V29ya3Nob3BJZCwgeyBueDogbnVtYmVyOyBueTogbnVtYmVyOyB0ZXg6IHN0cmluZyB9PiA9IHtcbiAgICAgIGFyY2hpdGVjdHVyZTogeyBueDogMC4yNSwgbnk6IDAuMzQsIHRleDogJ3dzX2FyY2hpdGVjdHVyZScgfSxcbiAgICAgIGFuYXRvbXk6IHsgbng6IDAuNzUsIG55OiAwLjM0LCB0ZXg6ICd3c19hbmF0b215JyB9LFxuICAgICAgdHJhbnNsYXRpb246IHsgbng6IDAuMjUsIG55OiAwLjY4LCB0ZXg6ICd3c190cmFuc2xhdGlvbicgfSxcbiAgICAgIHNjdWxwdHVyZTogeyBueDogMC43NSwgbnk6IDAuNjgsIHRleDogJ3dzX3NjdWxwdHVyZScgfSxcbiAgICB9O1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBXT1JLU0hPUF9PUkRFUikge1xuICAgICAgY29uc3QgcCA9IHBsYWNlbWVudHNbaWRdO1xuICAgICAgY29uc3Qgc2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgwLCAwLCAxNzAsIDc2LCAweDJiMWEwYywgMC4yNikuc2V0RGVwdGgoMik7XG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuZWxsaXBzZSgwLCAwLCAxOTUsIDkyLCAweGU3Yjk0YywgMCkuc2V0U3Ryb2tlU3R5bGUoMywgMHhlN2I5NGMsIDApLnNldERlcHRoKDMpO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgcC50ZXgpLnNldE9yaWdpbigwLjUsIDAuNjIpLnNldERlcHRoKDUpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgICAgY29uc3QgbGFiZWxCZyA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMTQ2LCAyNiwgMHgyYzFlMTQsIDAuODQpXG4gICAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4Yzk5MjJjLCAwLjkpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG4gICAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZjhlY2QyJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDEzKTtcblxuICAgICAgc3ByaXRlLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgcmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGU3Yjk0YywgMC45NSk7XG4gICAgICB9KTtcbiAgICAgIHNwcml0ZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgY29uc3QgaXNTZWwgPSB0aGlzLnNpbT8uc3RhdGUuc2VsZWN0ZWRXb3Jrc2hvcCA9PT0gaWQ7XG4gICAgICAgIHJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhlN2I5NGMsIGlzU2VsID8gMSA6IDApO1xuICAgICAgfSk7XG4gICAgICBzcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuc2ltIHx8IHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdFdvcmtzaG9wKGlkKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLndvcmtzaG9wc1tpZF0gPSB7IGlkLCBzcHJpdGUsIHNoYWRvdywgcmluZywgbGFiZWxCZywgbGFiZWxUZXh0LCBueDogcC5ueCwgbnk6IHAubnkgfTtcbiAgICB9XG5cbiAgICAvLyBDZW50cmFsIE9jdGFnb25hbCBQbGludGggTW9kZWwgKGZyYW1lcyAwLCAxLCAyKVxuICAgIHRoaXMucGxpbnRoID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoMCwgMCwgJ3BsaW50aF9tb2RlbCcsIDApXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC42MilcbiAgICAgIC5zZXREZXB0aCg2KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLnBsaW50aC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuc2ltIHx8IHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLnBhdHJvblRhcmdldCA9IHsgbng6IDAuNSwgbnk6IDAuNjMgfTtcbiAgICAgIHRoaXMub25PcGVuQ29tbWlzc2lvbnM/LigpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCAxNDgsIDI2LCAweGI4NGIyYSwgMC45NCkuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGY3ZTNiNSwgMSk7XG4gICAgY29uc3QgYmFkZ2VUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ0JsdWVwcmludCBSZWFkeSEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmOGVhJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICB0aGlzLnBsaW50aEJhZGdlID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDAsIFtiYWRnZUJnLCBiYWRnZVR4dF0pLnNldERlcHRoKDE0KS5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIC8vIEZsb3JlbnRpbmUgQ2l2aWMgUGF0cm9uIHN0cm9sbGluZyBhcm91bmQgdGhlIGNvdXJ0eWFyZFxuICAgIHRoaXMucGF0cm9uU2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSgwLCAwLCAzNCwgMTQsIDB4MmIxYTBjLCAwLjMyKS5zZXREZXB0aCg3KTtcbiAgICB0aGlzLnBhdHJvbiA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdwYXRyb24nKS5zZXRPcmlnaW4oMC41LCAwLjkyKS5zZXREZXB0aCg5KTtcblxuICAgIC8vIFdhcm0gc3VubGl0IGR1c3QgbW90ZXMgZHJpZnRpbmcgYWNyb3NzIHRoZSBjb3VydHlhcmRcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE4OyBpKyspIHtcbiAgICAgIGNvbnN0IGFyYyA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2Vlbig0MCwgTWF0aC5tYXgoMjAwLCB0aGlzLnNjYWxlLndpZHRoIC0gNDApKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDQwLCBNYXRoLm1heCgyMDAsIHRoaXMuc2NhbGUuaGVpZ2h0IC0gNDApKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS44LCAzLjYpLFxuICAgICAgICAgIDB4ZmZmMGMyLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjI1LCAwLjU1KVxuICAgICAgICApXG4gICAgICAgIC5zZXREZXB0aCgxMSk7XG4gICAgICB0aGlzLmR1c3RNb3Rlcy5wdXNoKHtcbiAgICAgICAgb2JqOiBhcmMsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oNiwgMTYpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC02LCA0KSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBCaW5kIHNpbXVsYXRpb24gbGlzdGVuZXJzXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICBjb25zdCBvbkNoYW5nZSA9ICgpID0+IHRoaXMucmVmcmVzaFdvcmtzaG9wVmlzdWFscygpO1xuICAgICAgY29uc3Qgb25QbGludGggPSAoc3RhZ2U6IG51bWJlcikgPT4ge1xuICAgICAgICBpZiAodGhpcy5wbGludGggJiYgdGhpcy5wbGludGguYWN0aXZlKSB7XG4gICAgICAgICAgdGhpcy5wbGludGguc2V0RnJhbWUoUGhhc2VyLk1hdGguQ2xhbXAoc3RhZ2UsIDAsIDIpKTtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIGNvbnN0IG9uU2VsZWN0ID0gKGlkOiBXb3Jrc2hvcElkKSA9PiB7XG4gICAgICAgIGNvbnN0IHcgPSB0aGlzLndvcmtzaG9wc1tpZF07XG4gICAgICAgIGlmICh3KSB7XG4gICAgICAgICAgdGhpcy5wYXRyb25UYXJnZXQgPSB7XG4gICAgICAgICAgICBueDogdy5ueCArICh3Lm54IDwgMC41ID8gMC4wOCA6IC0wLjA4KSxcbiAgICAgICAgICAgIG55OiB3Lm55ICsgMC4wOCxcbiAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgY29uc3Qgb25GbG9hdCA9IChwYXlsb2FkOiB7IHRhcmdldDogV29ya3Nob3BJZCB8ICdwbGludGgnOyB0ZXh0OiBzdHJpbmc7IGNvbG9yOiBzdHJpbmcgfSkgPT4ge1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHBheWxvYWQudGFyZ2V0LCBwYXlsb2FkLnRleHQsIHBheWxvYWQuY29sb3IpO1xuICAgICAgfTtcblxuICAgICAgdGhpcy5zaW0ub24oJ2NoYW5nZScsIG9uQ2hhbmdlKTtcbiAgICAgIHRoaXMuc2ltLm9uKCdwbGludGhVcGdyYWRlJywgb25QbGludGgpO1xuICAgICAgdGhpcy5zaW0ub24oJ3dvcmtzaG9wU2VsZWN0Jywgb25TZWxlY3QpO1xuICAgICAgdGhpcy5zaW0ub24oJ2Zsb2F0VGV4dCcsIG9uRmxvYXQpO1xuXG4gICAgICB0aGlzLnVuYmluZEZucyA9IFtcbiAgICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdjaGFuZ2UnLCBvbkNoYW5nZSksXG4gICAgICAgICgpID0+IHRoaXMuc2ltLm9mZigncGxpbnRoVXBncmFkZScsIG9uUGxpbnRoKSxcbiAgICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCd3b3Jrc2hvcFNlbGVjdCcsIG9uU2VsZWN0KSxcbiAgICAgICAgKCkgPT4gdGhpcy5zaW0ub2ZmKCdmbG9hdFRleHQnLCBvbkZsb2F0KSxcbiAgICAgIF07XG4gICAgfVxuXG4gICAgY29uc3Qgb25SZXNpemUgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0U2NlbmUoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgICAgdGhpcy51bmJpbmRGbnMuZm9yRWFjaCgoZm4pID0+IGZuKCkpO1xuICAgICAgdGhpcy51bmJpbmRGbnMgPSBbXTtcbiAgICB9KTtcblxuICAgIHRoaXMubGF5b3V0U2NlbmUodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMucmVmcmVzaFdvcmtzaG9wVmlzdWFscygpO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSh3OiBudW1iZXIsIGg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGN4ID0gdyAqIDAuNTtcbiAgICBjb25zdCBjeSA9IGggKiAwLjU7XG4gICAgY29uc3QgY292ZXJTY2FsZSA9IE1hdGgubWF4KHcgLyAyMDQ4LCBoIC8gMTAyNCk7XG4gICAgdGhpcy5iZy5zZXRQb3NpdGlvbihjeCwgY3kpLnNldFNjYWxlKGNvdmVyU2NhbGUpO1xuXG4gICAgY29uc3QgdW5pdCA9IE1hdGgubWluKHcsIGgpO1xuICAgIGNvbnN0IHdzU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCgodW5pdCAqIDAuMjkpIC8gMzIwLCAwLjMyLCAwLjcyKTtcbiAgICBjb25zdCBwbGludGhTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKCh1bml0ICogMC4yMikgLyAyNTYsIDAuMjgsIDAuNjIpO1xuICAgIGNvbnN0IHBhdHJvblNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoKHVuaXQgKiAwLjE0KSAvIDIwMCwgMC4yNSwgMC41Mik7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIFdPUktTSE9QX09SREVSKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLndvcmtzaG9wc1tpZF07XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICBjb25zdCB4ID0gdyAqIHZpcy5ueDtcbiAgICAgIGNvbnN0IHkgPSBoICogdmlzLm55O1xuICAgICAgdmlzLnNwcml0ZS5zZXRQb3NpdGlvbih4LCB5KS5zZXRTY2FsZSh3c1NjYWxlKTtcbiAgICAgIHZpcy5zaGFkb3cuc2V0UG9zaXRpb24oeCwgeSArIDM0ICogd3NTY2FsZSkuc2V0U2NhbGUod3NTY2FsZSAqIDEuMTUpO1xuICAgICAgdmlzLnJpbmcuc2V0UG9zaXRpb24oeCwgeSArIDM0ICogd3NTY2FsZSkuc2V0U2NhbGUod3NTY2FsZSAqIDEuMTgpO1xuICAgICAgdmlzLmxhYmVsQmcuc2V0UG9zaXRpb24oeCwgeSArIDEzMiAqIHdzU2NhbGUpO1xuICAgICAgdmlzLmxhYmVsVGV4dC5zZXRQb3NpdGlvbih4LCB5ICsgMTMyICogd3NTY2FsZSk7XG4gICAgfVxuXG4gICAgdGhpcy5wbGludGguc2V0UG9zaXRpb24oY3gsIGN5IC0gaCAqIDAuMDEpLnNldFNjYWxlKHBsaW50aFNjYWxlKTtcbiAgICB0aGlzLnBsaW50aEJhZGdlLnNldFBvc2l0aW9uKGN4LCBjeSAtIGggKiAwLjAxIC0gMTI1ICogcGxpbnRoU2NhbGUpO1xuICAgIHRoaXMucGF0cm9uLnNldFNjYWxlKHBhdHJvblNjYWxlKTtcbiAgICB0aGlzLnBhdHJvblNoYWRvdy5zZXRTY2FsZShwYXRyb25TY2FsZSAqIDEuNCk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hXb3Jrc2hvcFZpc3VhbHMoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgZm9yIChjb25zdCBpZCBvZiBXT1JLU0hPUF9PUkRFUikge1xuICAgICAgY29uc3QgdmlzID0gdGhpcy53b3Jrc2hvcHNbaWRdO1xuICAgICAgY29uc3Qgd3MgPSBzdC53b3Jrc2hvcHNbaWRdO1xuICAgICAgaWYgKCF2aXMgfHwgIXdzKSBjb250aW51ZTtcblxuICAgICAgY29uc3Qgc3RhdHVzID0gd3MucG9hY2hlZFF1YXJ0ZXJzID4gMCA/ICdQb2FjaGVkJyA6IHdzLmZ1bmRlZCA/ICdGdW5kZWQnIDogJ0lkbGUnO1xuICAgICAgdmlzLmxhYmVsVGV4dC5zZXRUZXh0KGAke3dzLm5hbWV9IEx2LiR7d3MubGV2ZWx9IFx1MDBCNyAke3N0YXR1c31gKTtcbiAgICAgIGNvbnN0IHBpbGxXID0gTWF0aC5tYXgoMTQ4LCBNYXRoLmNlaWwodmlzLmxhYmVsVGV4dC53aWR0aCkgKyAyMik7XG4gICAgICB2aXMubGFiZWxCZy5zZXRTaXplKHBpbGxXLCAyNik7XG4gICAgICB2aXMubGFiZWxCZy51cGRhdGVEaXNwbGF5T3JpZ2luKCk7XG5cbiAgICAgIGNvbnN0IGlzU2VsID0gc3Quc2VsZWN0ZWRXb3Jrc2hvcCA9PT0gaWQ7XG4gICAgICB2aXMucmluZy5zZXRTdHJva2VTdHlsZSgzLCB3cy5wb2FjaGVkUXVhcnRlcnMgPiAwID8gMHhiODMyMzIgOiAweGU3Yjk0YywgaXNTZWwgPyAxIDogd3MuZnVuZGVkID8gMC40NSA6IDApO1xuXG4gICAgICBpZiAod3MucG9hY2hlZFF1YXJ0ZXJzID4gMCkge1xuICAgICAgICB2aXMuc3ByaXRlLnNldFRpbnQoMHhkNGE1YTUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLnNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByZWFkeSA9IHRoaXMuc2ltLmdldFJlYWR5Q29tbWlzc2lvbigpO1xuICAgIHRoaXMucGxpbnRoQmFkZ2Uuc2V0VmlzaWJsZShCb29sZWFuKHJlYWR5KSAmJiBzdC5zY3JlZW4gPT09ICdwbGF5aW5nJyk7XG4gICAgdGhpcy5wbGludGguc2V0RnJhbWUoUGhhc2VyLk1hdGguQ2xhbXAoc3QucGxpbnRoU3RhZ2UsIDAsIDIpKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQodGFyZ2V0OiBXb3Jrc2hvcElkIHwgJ3BsaW50aCcsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGxldCB4ID0gdGhpcy5zY2FsZS53aWR0aCAqIDAuNTtcbiAgICBsZXQgeSA9IHRoaXMuc2NhbGUuaGVpZ2h0ICogMC40NTtcbiAgICBpZiAodGFyZ2V0ICE9PSAncGxpbnRoJyAmJiB0aGlzLndvcmtzaG9wc1t0YXJnZXRdKSB7XG4gICAgICB4ID0gdGhpcy53b3Jrc2hvcHNbdGFyZ2V0XSEuc3ByaXRlLng7XG4gICAgICB5ID0gdGhpcy53b3Jrc2hvcHNbdGFyZ2V0XSEuc3ByaXRlLnkgLSA0NDtcbiAgICB9XG5cbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjZmZmN2U1JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHkgLSA0OCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDEzNTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKHRpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEsIDUwKSAvIDEwMDA7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gU21vb3RobHkgd2FsayBQYXRyb24gdG93YXJkIGluc3BlY3RlZCB3b3Jrc2hvcCBvciBjZW50cmFsIHBsaW50aFxuICAgIGNvbnN0IGR4ID0gdGhpcy5wYXRyb25UYXJnZXQubnggLSB0aGlzLnBhdHJvblBvcy5ueDtcbiAgICBjb25zdCBkeSA9IHRoaXMucGF0cm9uVGFyZ2V0Lm55IC0gdGhpcy5wYXRyb25Qb3Mubnk7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBpZiAoZGlzdCA+IDAuMDA0KSB7XG4gICAgICBjb25zdCBzcGVlZCA9IDAuMjggKiBkdDtcbiAgICAgIGNvbnN0IHN0ZXAgPSBNYXRoLm1pbihkaXN0LCBzcGVlZCk7XG4gICAgICB0aGlzLnBhdHJvblBvcy5ueCArPSAoZHggLyBkaXN0KSAqIHN0ZXA7XG4gICAgICB0aGlzLnBhdHJvblBvcy5ueSArPSAoZHkgLyBkaXN0KSAqIHN0ZXA7XG4gICAgICBpZiAoTWF0aC5hYnMoZHgpID4gMC4wMDIpIHtcbiAgICAgICAgdGhpcy5wYXRyb24uc2V0RmxpcFgoZHggPCAwKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCB3YWxrQm9iID0gZGlzdCA+IDAuMDA0ID8gTWF0aC5hYnMoTWF0aC5zaW4odGltZSAqIDAuMDE0KSkgKiA1IDogTWF0aC5zaW4odGltZSAqIDAuMDAzKSAqIDEuNTtcbiAgICBjb25zdCBweCA9IHRoaXMucGF0cm9uUG9zLm54ICogdztcbiAgICBjb25zdCBweSA9IHRoaXMucGF0cm9uUG9zLm55ICogaDtcbiAgICB0aGlzLnBhdHJvbi5zZXRQb3NpdGlvbihweCwgcHkgLSB3YWxrQm9iKTtcbiAgICB0aGlzLnBhdHJvblNoYWRvdy5zZXRQb3NpdGlvbihweCwgcHkgLSAyKTtcblxuICAgIGlmICh0aGlzLnNpbSkge1xuICAgICAgdGhpcy5zaW0uc3RhdGUucGxheWVyLnggPSBNYXRoLnJvdW5kKHB4KTtcbiAgICAgIHRoaXMuc2ltLnN0YXRlLnBsYXllci55ID0gTWF0aC5yb3VuZChweSk7XG4gICAgfVxuXG4gICAgLy8gR2VudGxlIHB1bHNlIG9uIHBsaW50aCByZWFkeSBiYWRnZVxuICAgIGlmICh0aGlzLnBsaW50aEJhZGdlLnZpc2libGUpIHtcbiAgICAgIHRoaXMucGxpbnRoQmFkZ2Uuc2V0U2NhbGUoMSArIE1hdGguc2luKHRpbWUgKiAwLjAwNSkgKiAwLjA0NSk7XG4gICAgfVxuXG4gICAgLy8gRHJpZnQgZ29sZGVuIHN1bmxpdCBkdXN0IG1vdGVzXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdE1vdGVzKSB7XG4gICAgICBtLm9iai54ICs9IG0udnggKiBkdDtcbiAgICAgIG0ub2JqLnkgKz0gKG0udnkgKyBNYXRoLnNpbih0aW1lICogMC4wMDE1ICsgbS5waGFzZSkgKiA1KSAqIGR0O1xuICAgICAgaWYgKG0ub2JqLnggPiB3ICsgMTIpIG0ub2JqLnggPSAtMTI7XG4gICAgICBpZiAobS5vYmoueSA8IC0xMikgbS5vYmoueSA9IGggKyAxMjtcbiAgICAgIGlmIChtLm9iai55ID4gaCArIDEyKSBtLm9iai55ID0gLTEyO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IENvbW1pc3Npb25EZWYsIFNjaG9sYXIsIFdvcmtzaG9wSWQsIFdvcmtzaG9wU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFNUQVJUSU5HX1NDSE9MQVJTOiBSZWNvcmQ8V29ya3Nob3BJZCwgU2Nob2xhcj4gPSB7XG4gIGFyY2hpdGVjdHVyZToge1xuICAgIGlkOiAnYXBwX2FyY2gnLFxuICAgIG5hbWU6ICdNYWVzdHJvIE1hdHRlbyBSaW5hbGRpJyxcbiAgICBvcmlnaW46ICdGbG9yZW5jZScsXG4gICAgc3BlY2lhbHR5OiAnYXJjaGl0ZWN0dXJlJyxcbiAgICBzdGlwZW5kOiAyNSxcbiAgICBib251c1Byb2dyZXNzOiAyNCxcbiAgICBib251c1NjaG9sYXJzaGlwOiAyLFxuICAgIGJvbnVzUHJlc3RpZ2U6IDIsXG4gIH0sXG4gIGFuYXRvbXk6IHtcbiAgICBpZDogJ2FwcF9hbmF0JyxcbiAgICBuYW1lOiAnRG90dG9yZXNzYSBFbGVuYSBDb3JzaScsXG4gICAgb3JpZ2luOiAnQm9sb2duYScsXG4gICAgc3BlY2lhbHR5OiAnYW5hdG9teScsXG4gICAgc3RpcGVuZDogMjAsXG4gICAgYm9udXNQcm9ncmVzczogMjAsXG4gICAgYm9udXNTY2hvbGFyc2hpcDogNixcbiAgICBib251c1ByZXN0aWdlOiAxLFxuICB9LFxuICB0cmFuc2xhdGlvbjoge1xuICAgIGlkOiAnYXBwX3RyYW5zJyxcbiAgICBuYW1lOiAnRnJhIFRvbW1hc28gVmVycmknLFxuICAgIG9yaWdpbjogJ1BhZHVhJyxcbiAgICBzcGVjaWFsdHk6ICd0cmFuc2xhdGlvbicsXG4gICAgc3RpcGVuZDogMjAsXG4gICAgYm9udXNQcm9ncmVzczogMjIsXG4gICAgYm9udXNTY2hvbGFyc2hpcDogOCxcbiAgICBib251c1ByZXN0aWdlOiAyLFxuICB9LFxuICBzY3VscHR1cmU6IHtcbiAgICBpZDogJ2FwcF9zY3VscCcsXG4gICAgbmFtZTogJ1NpZ25vciBQYW9sbyBNb3JldHRpJyxcbiAgICBvcmlnaW46ICdDYXJyYXJhJyxcbiAgICBzcGVjaWFsdHk6ICdzY3VscHR1cmUnLFxuICAgIHN0aXBlbmQ6IDI1LFxuICAgIGJvbnVzUHJvZ3Jlc3M6IDIyLFxuICAgIGJvbnVzU2Nob2xhcnNoaXA6IDEsXG4gICAgYm9udXNQcmVzdGlnZTogNCxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBSRU5PV05FRF9TQ0hPTEFSUzogUmVjb3JkPHN0cmluZywgU2Nob2xhcj4gPSB7XG4gIHNjaF92YW5fZGlqazoge1xuICAgIGlkOiAnc2NoX3Zhbl9kaWprJyxcbiAgICBuYW1lOiAnTWFzdGVyIFdpbGxlbSB2YW4gRGlqaycsXG4gICAgb3JpZ2luOiAnQW50d2VycCcsXG4gICAgc3BlY2lhbHR5OiAnYXJjaGl0ZWN0dXJlJyxcbiAgICBzdGlwZW5kOiA0MCxcbiAgICBib251c1Byb2dyZXNzOiAzNixcbiAgICBib251c1NjaG9sYXJzaGlwOiA0LFxuICAgIGJvbnVzUHJlc3RpZ2U6IDUsXG4gIH0sXG4gIHNjaF9rYXRlcmluYToge1xuICAgIGlkOiAnc2NoX2thdGVyaW5hJyxcbiAgICBuYW1lOiAnTWFnaXN0cmEgS2F0ZXJpbmEgU29saXMnLFxuICAgIG9yaWdpbjogJ0NvbnN0YW50aW5vcGxlJyxcbiAgICBzcGVjaWFsdHk6ICd0cmFuc2xhdGlvbicsXG4gICAgc3RpcGVuZDogMzUsXG4gICAgYm9udXNQcm9ncmVzczogMzQsXG4gICAgYm9udXNTY2hvbGFyc2hpcDogMTQsXG4gICAgYm9udXNQcmVzdGlnZTogNSxcbiAgfSxcbiAgc2NoX2xpbmRuZXI6IHtcbiAgICBpZDogJ3NjaF9saW5kbmVyJyxcbiAgICBuYW1lOiAnRHIuIEhlaW5yaWNoIExpbmRuZXInLFxuICAgIG9yaWdpbjogJ051cmVtYmVyZycsXG4gICAgc3BlY2lhbHR5OiAnYW5hdG9teScsXG4gICAgc3RpcGVuZDogMzgsXG4gICAgYm9udXNQcm9ncmVzczogMzIsXG4gICAgYm9udXNTY2hvbGFyc2hpcDogMTIsXG4gICAgYm9udXNQcmVzdGlnZTogNCxcbiAgfSxcbiAgc2NoX2JlbGx1b21vOiB7XG4gICAgaWQ6ICdzY2hfYmVsbHVvbW8nLFxuICAgIG5hbWU6ICdNYWVzdHJvIFNhbmRybyBCZWxsdW9tbycsXG4gICAgb3JpZ2luOiAnU2llbmEnLFxuICAgIHNwZWNpYWx0eTogJ3NjdWxwdHVyZScsXG4gICAgc3RpcGVuZDogNDIsXG4gICAgYm9udXNQcm9ncmVzczogMzYsXG4gICAgYm9udXNTY2hvbGFyc2hpcDogMyxcbiAgICBib251c1ByZXN0aWdlOiA4LFxuICB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxXb3Jrc2hvcHMoKTogUmVjb3JkPFdvcmtzaG9wSWQsIFdvcmtzaG9wU3RhdGU+IHtcbiAgcmV0dXJuIHtcbiAgICBhcmNoaXRlY3R1cmU6IHtcbiAgICAgIGlkOiAnYXJjaGl0ZWN0dXJlJyxcbiAgICAgIG5hbWU6ICdBcmNoaXRlY3R1cmUnLFxuICAgICAgaXRhbGlhbk5hbWU6ICdCb3R0ZWdhIGRpIEFyY2hpdGV0dHVyYScsXG4gICAgICBsZXZlbDogMSxcbiAgICAgIGZ1bmRlZDogdHJ1ZSxcbiAgICAgIHBvYWNoZWRRdWFydGVyczogMCxcbiAgICAgIGJhc2VDb3N0OiAzNSxcbiAgICAgIHVwZ3JhZGVDb3N0czogWzExMCwgMjAwXSxcbiAgICAgIHNjaG9sYXI6IHsgLi4uU1RBUlRJTkdfU0NIT0xBUlMuYXJjaGl0ZWN0dXJlIH0sXG4gICAgICBkZXNjcmlwdGlvbjogJ0RyYWZ0cyBsaW5lYXItcGVyc3BlY3RpdmUgZWxldmF0aW9ucyBhbmQgb2N0YWdvbmFsIGRvbWUgc3VwcG9ydHMuJyxcbiAgICB9LFxuICAgIGFuYXRvbXk6IHtcbiAgICAgIGlkOiAnYW5hdG9teScsXG4gICAgICBuYW1lOiAnQW5hdG9teScsXG4gICAgICBpdGFsaWFuTmFtZTogJ1N0dWRpbyBkaSBBbmF0b21pYScsXG4gICAgICBsZXZlbDogMSxcbiAgICAgIGZ1bmRlZDogZmFsc2UsXG4gICAgICBwb2FjaGVkUXVhcnRlcnM6IDAsXG4gICAgICBiYXNlQ29zdDogMzAsXG4gICAgICB1cGdyYWRlQ29zdHM6IFsxMDAsIDE4NV0sXG4gICAgICBzY2hvbGFyOiB7IC4uLlNUQVJUSU5HX1NDSE9MQVJTLmFuYXRvbXkgfSxcbiAgICAgIGRlc2NyaXB0aW9uOiAnU3R1ZGllcyBuYXR1cmFsIHByb3BvcnRpb24sIGVsZXZhdGluZyBTY2hvbGFyc2hpcCBhbmQgc2N1bHB0dXJhbCByZWFsaXNtLicsXG4gICAgfSxcbiAgICB0cmFuc2xhdGlvbjoge1xuICAgICAgaWQ6ICd0cmFuc2xhdGlvbicsXG4gICAgICBuYW1lOiAnVHJhbnNsYXRpb24nLFxuICAgICAgaXRhbGlhbk5hbWU6ICdTY3JpcHRvcml1bSBVbWFuaXN0YScsXG4gICAgICBsZXZlbDogMSxcbiAgICAgIGZ1bmRlZDogdHJ1ZSxcbiAgICAgIHBvYWNoZWRRdWFydGVyczogMCxcbiAgICAgIGJhc2VDb3N0OiAzMCxcbiAgICAgIHVwZ3JhZGVDb3N0czogWzEwMCwgMTg1XSxcbiAgICAgIHNjaG9sYXI6IHsgLi4uU1RBUlRJTkdfU0NIT0xBUlMudHJhbnNsYXRpb24gfSxcbiAgICAgIGRlc2NyaXB0aW9uOiAnUmVjb3ZlcnMgY2xhc3NpY2FsIEdyZWVrICYgTGF0aW4gY29kaWNlcywgYXR0cmFjdGluZyBFdXJvcGVhbiBodW1hbmlzdHMuJyxcbiAgICB9LFxuICAgIHNjdWxwdHVyZToge1xuICAgICAgaWQ6ICdzY3VscHR1cmUnLFxuICAgICAgbmFtZTogJ1NjdWxwdHVyZScsXG4gICAgICBpdGFsaWFuTmFtZTogJ0JvdHRlZ2EgZGkgU2N1bHR1cmEnLFxuICAgICAgbGV2ZWw6IDEsXG4gICAgICBmdW5kZWQ6IGZhbHNlLFxuICAgICAgcG9hY2hlZFF1YXJ0ZXJzOiAwLFxuICAgICAgYmFzZUNvc3Q6IDM1LFxuICAgICAgdXBncmFkZUNvc3RzOiBbMTEwLCAyMDBdLFxuICAgICAgc2Nob2xhcjogeyAuLi5TVEFSVElOR19TQ0hPTEFSUy5zY3VscHR1cmUgfSxcbiAgICAgIGRlc2NyaXB0aW9uOiAnQ2FydmVzIENhcnJhcmEgbWFyYmxlIG1hc3RlcndvcmtzIHRoYXQgYnVpbGQgRmxvcmVudGluZSBDaXZpYyBQcmVzdGlnZS4nLFxuICAgIH0sXG4gIH07XG59XG5cbmV4cG9ydCBjb25zdCBDT01NSVNTSU9OUzogQ29tbWlzc2lvbkRlZltdID0gW1xuICB7XG4gICAgaWQ6ICdsb2dnaWEnLFxuICAgIHRpdGxlOiAnQ2l2aWMgTG9nZ2lhIFBlcnNwZWN0aXZlJyxcbiAgICBzdWJ0aXRsZTogJ1ZhbmlzaGluZy1Qb2ludCBCbHVlcHJpbnQnLFxuICAgIGRlc2NyaXB0aW9uOiAnRGVzaWduIGEgc3VubGl0IGFyY2hlZCBjb2xvbm5hZGUgdXNpbmcgdHJ1ZSBsaW5lYXIgcGVyc3BlY3RpdmUgdG8gZnJhbWUgdGhlIG1lcmNoYW50IHNxdWFyZS4nLFxuICAgIHByaW1hcnlXb3Jrc2hvcHM6IFsnYXJjaGl0ZWN0dXJlJ10sXG4gICAgcmVxdWlyZWRTY2hvbGFyc2hpcDogMTAsXG4gICAgcHV6emxlS2luZDogJ3BlcnNwZWN0aXZlJyxcbiAgICBwdXp6bGVWYXJpYW50OiAwLFxuICAgIHJld2FyZEZsb3JpbnM6IDE5MCxcbiAgICByZXdhcmRQcmVzdGlnZTogMjQsXG4gICAgcmV3YXJkU2Nob2xhcnNoaXA6IDgsXG4gICAgYXR0cmFjdGVkU2Nob2xhcklkOiAnc2NoX3Zhbl9kaWprJyxcbiAgICBwbGludGhTdGFnZTogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29kZXgnLFxuICAgIHRpdGxlOiAnQ2xhc3NpY2FsIENvZGV4IFJlY292ZXJ5JyxcbiAgICBzdWJ0aXRsZTogJ0Nsb2lzdGVyIFBlcnNwZWN0aXZlIFN0dWR5JyxcbiAgICBkZXNjcmlwdGlvbjogJ1Jlc3RvcmUgYW4gYW5jaWVudCB0cmVhdGlzZSBvbiBnZW9tZXRyeSBhbmQgcHJvcG9ydGlvbiwgZHJhd2luZyBzY2hvbGFycyBmcm9tIGFjcm9zcyBFdXJvcGUuJyxcbiAgICBwcmltYXJ5V29ya3Nob3BzOiBbJ3RyYW5zbGF0aW9uJywgJ2FuYXRvbXknXSxcbiAgICByZXF1aXJlZFNjaG9sYXJzaGlwOiAxOCxcbiAgICBwdXp6bGVLaW5kOiAncGVyc3BlY3RpdmUnLFxuICAgIHB1enpsZVZhcmlhbnQ6IDEsXG4gICAgcmV3YXJkRmxvcmluczogMTcwLFxuICAgIHJld2FyZFByZXN0aWdlOiAyMixcbiAgICByZXdhcmRTY2hvbGFyc2hpcDogMTgsXG4gICAgYXR0cmFjdGVkU2Nob2xhcklkOiAnc2NoX2thdGVyaW5hJyxcbiAgICBwbGludGhTdGFnZTogMSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3RhdHVlJyxcbiAgICB0aXRsZTogJ1BpYXp6YSBNYXJibGUgU3RhdHVlJyxcbiAgICBzdWJ0aXRsZTogJ0xvYWQtQmVhcmluZyBBcmNoICYgUGxpbnRoJyxcbiAgICBkZXNjcmlwdGlvbjogJ0VuZ2luZWVyIGEgYmFsYW5jZWQgbWFyYmxlIHBlZGVzdGFsIGFuZCBoZXJvaWMgZmlndXJlIGZvciB0aGUgY2l2aWMgcGlhenphLicsXG4gICAgcHJpbWFyeVdvcmtzaG9wczogWydzY3VscHR1cmUnLCAnYW5hdG9teSddLFxuICAgIHJlcXVpcmVkU2Nob2xhcnNoaXA6IDI0LFxuICAgIHB1enpsZUtpbmQ6ICdkb21lJyxcbiAgICBwdXp6bGVWYXJpYW50OiAwLFxuICAgIHJld2FyZEZsb3JpbnM6IDIzMCxcbiAgICByZXdhcmRQcmVzdGlnZTogMjgsXG4gICAgcmV3YXJkU2Nob2xhcnNoaXA6IDEwLFxuICAgIGF0dHJhY3RlZFNjaG9sYXJJZDogJ3NjaF9iZWxsdW9tbycsXG4gICAgcGxpbnRoU3RhZ2U6IDEsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2N1cG9sYScsXG4gICAgdGl0bGU6ICdHcmFuZCBDYXRoZWRyYWwgQ3Vwb2xhJyxcbiAgICBzdWJ0aXRsZTogJ09jdGFnb25hbCBEb21lIEVuZ2luZWVyaW5nJyxcbiAgICBkZXNjcmlwdGlvbjogJ0Nyb3duIEZsb3JlbmNlIHdpdGggYSBzZWxmLXN1cHBvcnRpbmcgb2N0YWdvbmFsIGhlcnJpbmdib25lLWJyaWNrIGRvbWUgd2l0aG91dCB3b29kZW4gY2VudGVyaW5nLicsXG4gICAgcHJpbWFyeVdvcmtzaG9wczogWydhcmNoaXRlY3R1cmUnLCAnc2N1bHB0dXJlJ10sXG4gICAgcmVxdWlyZWRTY2hvbGFyc2hpcDogMzUsXG4gICAgcHV6emxlS2luZDogJ2RvbWUnLFxuICAgIHB1enpsZVZhcmlhbnQ6IDEsXG4gICAgcmV3YXJkRmxvcmluczogMzYwLFxuICAgIHJld2FyZFByZXN0aWdlOiA0MixcbiAgICByZXdhcmRTY2hvbGFyc2hpcDogMTYsXG4gICAgYXR0cmFjdGVkU2Nob2xhcklkOiAnc2NoX2xpbmRuZXInLFxuICAgIHBsaW50aFN0YWdlOiAyLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFdPUktTSE9QX09SREVSOiBXb3Jrc2hvcElkW10gPSBbJ2FyY2hpdGVjdHVyZScsICdhbmF0b215JywgJ3RyYW5zbGF0aW9uJywgJ3NjdWxwdHVyZSddO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBDT01NSVNTSU9OUywgUkVOT1dORURfU0NIT0xBUlMsIFdPUktTSE9QX09SREVSLCBjcmVhdGVJbml0aWFsV29ya3Nob3BzIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IENvbW1pc3Npb25EZWYsIEdhbWVTdGF0ZSwgV29ya3Nob3BJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50cyB7XG4gIGNoYW5nZTogKHN0YXRlOiBHYW1lU3RhdGUpID0+IHZvaWQ7XG4gIHRvYXN0OiAobXNnOiBzdHJpbmcpID0+IHZvaWQ7XG4gIGZsb2F0VGV4dDogKHBheWxvYWQ6IHsgdGFyZ2V0OiBXb3Jrc2hvcElkIHwgJ3BsaW50aCc7IHRleHQ6IHN0cmluZzsgY29sb3I6IHN0cmluZyB9KSA9PiB2b2lkO1xuICBzZng6IChuYW1lOiAnY29pbicgfCAncGFyY2htZW50JyB8ICdjaGlzZWwnIHwgJ3NuYXAnIHwgJ2ZhbmZhcmUnIHwgJ3dhcm5pbmcnIHwgJ2JlbGwnKSA9PiB2b2lkO1xuICBldmVudE1vZGFsOiAoKSA9PiB2b2lkO1xuICBwbGludGhVcGdyYWRlOiAoc3RhZ2U6IG51bWJlcikgPT4gdm9pZDtcbiAgd29ya3Nob3BTZWxlY3Q6IChpZDogV29ya3Nob3BJZCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwdWJsaWMgc3RhdGU6IEdhbWVTdGF0ZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoJ3RpdGxlJyk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUZyZXNoU3RhdGUoc2NyZWVuOiBHYW1lU3RhdGVbJ3NjcmVlbiddKTogR2FtZVN0YXRlIHtcbiAgICBjb25zdCBjb21taXNzaW9uczogR2FtZVN0YXRlWydjb21taXNzaW9ucyddID0ge307XG4gICAgZm9yIChjb25zdCBjIG9mIENPTU1JU1NJT05TKSB7XG4gICAgICBjb21taXNzaW9uc1tjLmlkXSA9IHtcbiAgICAgICAgaWQ6IGMuaWQsXG4gICAgICAgIHByb2dyZXNzOiBjLmlkID09PSAnbG9nZ2lhJyA/IDM1IDogMCxcbiAgICAgICAgY29tcGxldGVkOiBmYWxzZSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbixcbiAgICAgIG91dGNvbWU6ICdub25lJyxcbiAgICAgIHF1YXJ0ZXI6IDEsXG4gICAgICBtYXhRdWFydGVyczogMTIsXG4gICAgICBmbG9yaW5zOiA0MjAsXG4gICAgICBwcmVzdGlnZTogMTUsXG4gICAgICB0YXJnZXRQcmVzdGlnZTogMTAwLFxuICAgICAgc2Nob2xhcnNoaXA6IDEyLFxuICAgICAgc2VsZWN0ZWRXb3Jrc2hvcDogbnVsbCxcbiAgICAgIGFjdGl2ZUNvbW1pc3Npb25JZDogJ2xvZ2dpYScsXG4gICAgICB3b3Jrc2hvcHM6IGNyZWF0ZUluaXRpYWxXb3Jrc2hvcHMoKSxcbiAgICAgIGNvbW1pc3Npb25zLFxuICAgICAgbG9hbjoge1xuICAgICAgICBhY3RpdmU6IGZhbHNlLFxuICAgICAgICBwcmluY2lwYWw6IDIwMCxcbiAgICAgICAgcmVwYXltZW50QW1vdW50OiAyNjAsXG4gICAgICAgIHF1YXJ0ZXJzTGVmdDogMCxcbiAgICAgIH0sXG4gICAgICBwZW5kaW5nRXZlbnQ6IG51bGwsXG4gICAgICBzY2hvbGFyc0F0dHJhY3RlZDogW10sXG4gICAgICB3YWdlTWlsZXN0b25lc1RyaWdnZXJlZDogW10sXG4gICAgICBwbGludGhTdGFnZTogMCxcbiAgICAgIHNjb3JlOiAxNSxcbiAgICAgIGxpdmVzOiAxLFxuICAgICAgcGxheWVyOiB7IHg6IDAsIHk6IDAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHN0YXJ0TmV3R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVGcmVzaFN0YXRlKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgIHRoaXMuZW1pdCgncGxpbnRoVXBncmFkZScsIDApO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0V29ya3Nob3AoaWQ6IFdvcmtzaG9wSWQgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZFdvcmtzaG9wID0gaWQ7XG4gICAgaWYgKGlkKSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXJjaG1lbnQnKTtcbiAgICAgIHRoaXMuZW1pdCgnd29ya3Nob3BTZWxlY3QnLCBpZCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0QWN0aXZlQ29tbWlzc2lvbihpZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gQ09NTUlTU0lPTlMuZmluZCgoYykgPT4gYy5pZCA9PT0gaWQpO1xuICAgIGlmICghZGVmIHx8IHRoaXMuc3RhdGUuY29tbWlzc2lvbnNbaWRdPy5jb21wbGV0ZWQpIHJldHVybjtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY2hvbGFyc2hpcCA8IGRlZi5yZXF1aXJlZFNjaG9sYXJzaGlwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYFJlcXVpcmVzICR7ZGVmLnJlcXVpcmVkU2Nob2xhcnNoaXB9IEh1bWFuaXN0IFNjaG9sYXJzaGlwIGZpcnN0LmApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUNvbW1pc3Npb25JZCA9IGlkO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhcmNobWVudCcpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgQWN0aXZlIGNvbW1pc3Npb246ICR7ZGVmLnRpdGxlfWApO1xuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0V29ya3Nob3BRdWFydGVyQ29zdChpZDogV29ya3Nob3BJZCk6IG51bWJlciB7XG4gICAgY29uc3Qgd3MgPSB0aGlzLnN0YXRlLndvcmtzaG9wc1tpZF07XG4gICAgcmV0dXJuIHdzLmJhc2VDb3N0ICsgKHdzLmxldmVsIC0gMSkgKiAyMCArIHdzLnNjaG9sYXIuc3RpcGVuZDtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVXb3Jrc2hvcEZ1bmRpbmcoaWQ6IFdvcmtzaG9wSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHdzID0gdGhpcy5zdGF0ZS53b3Jrc2hvcHNbaWRdO1xuICAgIGlmICh3cy5wb2FjaGVkUXVhcnRlcnMgPiAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7d3MubmFtZX0gaXMgdW5kZXIgSG91c2UgRmVycmFudGkncyBjb250cmFjdCBmb3IgJHt3cy5wb2FjaGVkUXVhcnRlcnN9IG1vcmUgcXVhcnRlcihzKS5gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgd3MuZnVuZGVkID0gIXdzLmZ1bmRlZDtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXJjaG1lbnQnKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGJvb3N0V29ya3Nob3AoaWQ6IFdvcmtzaG9wSWQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHdzID0gdGhpcy5zdGF0ZS53b3Jrc2hvcHNbaWRdO1xuICAgIGlmICh3cy5wb2FjaGVkUXVhcnRlcnMgPiAwKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7d3MubmFtZX0gaXMgY3VycmVudGx5IHBvYWNoZWQgYnkgSG91c2UgRmVycmFudGkuYCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGNvc3QgPSA1MDtcbiAgICBpZiAodGhpcy5zdGF0ZS5mbG9yaW5zIDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdOb3QgZW5vdWdoIEZsb3JpbnMhIENvbnNpZGVyIGFuIEVtZXJnZW5jeSBMb2FuLicpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2FybmluZycpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuZmxvcmlucyAtPSBjb3N0O1xuICAgIGNvbnN0IGFjdGl2ZURlZiA9IHRoaXMuZ2V0QWN0aXZlQ29tbWlzc2lvbkRlZigpO1xuICAgIGNvbnN0IGFjdGl2ZVN0YXRlID0gdGhpcy5zdGF0ZS5jb21taXNzaW9uc1thY3RpdmVEZWYuaWRdO1xuICAgIGNvbnN0IG1hdGNoZXMgPSBhY3RpdmVEZWYucHJpbWFyeVdvcmtzaG9wcy5pbmNsdWRlcyhpZCk7XG4gICAgY29uc3QgZ2FpbiA9IG1hdGNoZXMgPyAyOCArIHdzLmxldmVsICogNiA6IDE0ICsgd3MubGV2ZWwgKiA0O1xuXG4gICAgaWYgKCFhY3RpdmVTdGF0ZS5jb21wbGV0ZWQpIHtcbiAgICAgIGFjdGl2ZVN0YXRlLnByb2dyZXNzID0gTWF0aC5taW4oMTAwLCBhY3RpdmVTdGF0ZS5wcm9ncmVzcyArIGdhaW4pO1xuICAgIH1cblxuICAgIGlmIChpZCA9PT0gJ3RyYW5zbGF0aW9uJyB8fCBpZCA9PT0gJ2FuYXRvbXknKSB7XG4gICAgICBjb25zdCBzY2hHYWluID0gNCArIHdzLmxldmVsO1xuICAgICAgdGhpcy5zdGF0ZS5zY2hvbGFyc2hpcCArPSBzY2hHYWluO1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdFRleHQnLCB7IHRhcmdldDogaWQsIHRleHQ6IGArJHtnYWlufSUgXHUwMEI3ICske3NjaEdhaW59IFNjaGAsIGNvbG9yOiAnIzJiNWU0ZScgfSk7XG4gICAgfSBlbHNlIGlmIChpZCA9PT0gJ3NjdWxwdHVyZScpIHtcbiAgICAgIGNvbnN0IHByZXNHYWluID0gMyArIHdzLmxldmVsO1xuICAgICAgdGhpcy5zdGF0ZS5wcmVzdGlnZSArPSBwcmVzR2FpbjtcbiAgICAgIHRoaXMuZW1pdCgnZmxvYXRUZXh0JywgeyB0YXJnZXQ6IGlkLCB0ZXh0OiBgKyR7Z2Fpbn0lIFx1MDBCNyArJHtwcmVzR2Fpbn0gUHJzYCwgY29sb3I6ICcjOGYzYTFiJyB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCdmbG9hdFRleHQnLCB7IHRhcmdldDogaWQsIHRleHQ6IGArJHtnYWlufSUgUHJvZ3Jlc3NgLCBjb2xvcjogJyM4ZjNhMWInIH0pO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NoaXNlbCcpO1xuICAgIHRoaXMuc3luY1Njb3JlKCk7XG4gICAgaWYgKGFjdGl2ZVN0YXRlLnByb2dyZXNzID49IDEwMCAmJiAhYWN0aXZlU3RhdGUuY29tcGxldGVkKSB7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7YWN0aXZlRGVmLnRpdGxlfSBibHVlcHJpbnQgaXMgcmVhZHkgdG8gc29sdmUhYCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgdXBncmFkZVdvcmtzaG9wKGlkOiBXb3Jrc2hvcElkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBjb25zdCB3cyA9IHRoaXMuc3RhdGUud29ya3Nob3BzW2lkXTtcbiAgICBpZiAod3MubGV2ZWwgPj0gMykge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke3dzLm5hbWV9IGlzIGFscmVhZHkgYXQgTWFzdGVyIExldmVsIDMuYCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IGNvc3QgPSB3cy51cGdyYWRlQ29zdHNbd3MubGV2ZWwgLSAxXTtcbiAgICBpZiAodGhpcy5zdGF0ZS5mbG9yaW5zIDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBOZWVkICR7Y29zdH0gRmxvcmlucyB0byB1cGdyYWRlICR7d3MubmFtZX0uYCk7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXJuaW5nJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhdGUuZmxvcmlucyAtPSBjb3N0O1xuICAgIHdzLmxldmVsICs9IDE7XG4gICAgd3MuZnVuZGVkID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLnByZXN0aWdlICs9IDQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgIHRoaXMuZW1pdCgnZmxvYXRUZXh0JywgeyB0YXJnZXQ6IGlkLCB0ZXh0OiBgTHYuJHt3cy5sZXZlbH0hICs0IFByZXN0aWdlYCwgY29sb3I6ICcjYjg3NDE0JyB9KTtcbiAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYCR7d3MubmFtZX0gZXhwYW5kZWQgdG8gTGV2ZWwgJHt3cy5sZXZlbH0hYCk7XG4gICAgdGhpcy5zeW5jU2NvcmUoKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGdldEFjdGl2ZUNvbW1pc3Npb25EZWYoKTogQ29tbWlzc2lvbkRlZiB7XG4gICAgcmV0dXJuIENPTU1JU1NJT05TLmZpbmQoKGMpID0+IGMuaWQgPT09IHRoaXMuc3RhdGUuYWN0aXZlQ29tbWlzc2lvbklkKSB8fCBDT01NSVNTSU9OU1swXTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSZWFkeUNvbW1pc3Npb24oKTogQ29tbWlzc2lvbkRlZiB8IG51bGwge1xuICAgIGZvciAoY29uc3QgZGVmIG9mIENPTU1JU1NJT05TKSB7XG4gICAgICBjb25zdCBzdCA9IHRoaXMuc3RhdGUuY29tbWlzc2lvbnNbZGVmLmlkXTtcbiAgICAgIGlmICghc3QuY29tcGxldGVkICYmIHN0LnByb2dyZXNzID49IDEwMCAmJiB0aGlzLnN0YXRlLnNjaG9sYXJzaGlwID49IGRlZi5yZXF1aXJlZFNjaG9sYXJzaGlwKSB7XG4gICAgICAgIHJldHVybiBkZWY7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBudWxsO1xuICB9XG5cbiAgcHVibGljIGNvbXBsZXRlQ29tbWlzc2lvbihjb21taXNzaW9uSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGRlZiA9IENPTU1JU1NJT05TLmZpbmQoKGMpID0+IGMuaWQgPT09IGNvbW1pc3Npb25JZCk7XG4gICAgY29uc3Qgc3QgPSB0aGlzLnN0YXRlLmNvbW1pc3Npb25zW2NvbW1pc3Npb25JZF07XG4gICAgaWYgKCFkZWYgfHwgIXN0IHx8IHN0LmNvbXBsZXRlZCkgcmV0dXJuO1xuXG4gICAgc3QucHJvZ3Jlc3MgPSAxMDA7XG4gICAgc3QuY29tcGxldGVkID0gdHJ1ZTtcblxuICAgIHRoaXMuc3RhdGUuZmxvcmlucyArPSBkZWYucmV3YXJkRmxvcmlucztcbiAgICB0aGlzLnN0YXRlLnByZXN0aWdlICs9IGRlZi5yZXdhcmRQcmVzdGlnZTtcbiAgICB0aGlzLnN0YXRlLnNjaG9sYXJzaGlwICs9IGRlZi5yZXdhcmRTY2hvbGFyc2hpcDtcbiAgICB0aGlzLnN0YXRlLnBsaW50aFN0YWdlID0gTWF0aC5tYXgodGhpcy5zdGF0ZS5wbGludGhTdGFnZSwgZGVmLnBsaW50aFN0YWdlKTtcblxuICAgIGNvbnN0IHJlbm93bmVkID0gUkVOT1dORURfU0NIT0xBUlNbZGVmLmF0dHJhY3RlZFNjaG9sYXJJZF07XG4gICAgaWYgKHJlbm93bmVkICYmICF0aGlzLnN0YXRlLnNjaG9sYXJzQXR0cmFjdGVkLmluY2x1ZGVzKHJlbm93bmVkLmlkKSkge1xuICAgICAgdGhpcy5zdGF0ZS5zY2hvbGFyc0F0dHJhY3RlZC5wdXNoKHJlbm93bmVkLmlkKTtcbiAgICAgIHRoaXMuc3RhdGUud29ya3Nob3BzW3Jlbm93bmVkLnNwZWNpYWx0eV0uc2Nob2xhciA9IHsgLi4ucmVub3duZWQgfTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgJHtyZW5vd25lZC5uYW1lfSAoJHtyZW5vd25lZC5vcmlnaW59KSBqb2luZWQgeW91ciAke3RoaXMuc3RhdGUud29ya3Nob3BzW3Jlbm93bmVkLnNwZWNpYWx0eV0ubmFtZX0gd29ya3Nob3AhYCk7XG4gICAgfVxuXG4gICAgLy8gU2VsZWN0IG5leHQgdW5jb21wbGV0ZWQgY29tbWlzc2lvbiBhdXRvbWF0aWNhbGx5XG4gICAgY29uc3QgbmV4dERlZiA9IENPTU1JU1NJT05TLmZpbmQoKGMpID0+ICF0aGlzLnN0YXRlLmNvbW1pc3Npb25zW2MuaWRdLmNvbXBsZXRlZCk7XG4gICAgaWYgKG5leHREZWYpIHtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlQ29tbWlzc2lvbklkID0gbmV4dERlZi5pZDtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdmYW5mYXJlJyk7XG4gICAgdGhpcy5lbWl0KCdwbGludGhVcGdyYWRlJywgdGhpcy5zdGF0ZS5wbGludGhTdGFnZSk7XG4gICAgdGhpcy5lbWl0KCdmbG9hdFRleHQnLCB7XG4gICAgICB0YXJnZXQ6ICdwbGludGgnLFxuICAgICAgdGV4dDogYCske2RlZi5yZXdhcmRGbG9yaW5zfSBGbCBcdTAwQjcgKyR7ZGVmLnJld2FyZFByZXN0aWdlfSBQcmVzdGlnZWAsXG4gICAgICBjb2xvcjogJyNhMzY0MGEnLFxuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jU2NvcmUoKTtcbiAgICB0aGlzLmNoZWNrV2luT3JMb3NzKCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyB0YWtlRW1lcmdlbmN5TG9hbigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLmxvYW4uYWN0aXZlKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5sb2FuID0ge1xuICAgICAgYWN0aXZlOiB0cnVlLFxuICAgICAgcHJpbmNpcGFsOiAyMDAsXG4gICAgICByZXBheW1lbnRBbW91bnQ6IDI2MCxcbiAgICAgIHF1YXJ0ZXJzTGVmdDogMyxcbiAgICB9O1xuICAgIHRoaXMuc3RhdGUuZmxvcmlucyArPSAyMDA7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgIHRoaXMuZW1pdCgndG9hc3QnLCAnRW1lcmdlbmN5IExvYW4gYWNjZXB0ZWQ6ICsyMDAgRmxvcmlucyAocmVwYXkgMjYwIEZsIHdpdGhpbiAzIHF1YXJ0ZXJzKS4nKTtcbiAgICB0aGlzLmVtaXQoJ2Zsb2F0VGV4dCcsIHsgdGFyZ2V0OiAncGxpbnRoJywgdGV4dDogJysyMDAgRmwgTG9hbicsIGNvbG9yOiAnIzhmMjQyNCcgfSk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyByZXBheUxvYW4oKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnN0YXRlLmxvYW4uYWN0aXZlKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUuZmxvcmlucyA8IHRoaXMuc3RhdGUubG9hbi5yZXBheW1lbnRBbW91bnQpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgTmVlZCAke3RoaXMuc3RhdGUubG9hbi5yZXBheW1lbnRBbW91bnR9IEZsb3JpbnMgdG8gcmVwYXkgdGhlIHN5bmRpY2F0ZS5gKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3dhcm5pbmcnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5mbG9yaW5zIC09IHRoaXMuc3RhdGUubG9hbi5yZXBheW1lbnRBbW91bnQ7XG4gICAgdGhpcy5zdGF0ZS5sb2FuLmFjdGl2ZSA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUubG9hbi5xdWFydGVyc0xlZnQgPSAwO1xuICAgIHRoaXMuc3RhdGUucHJlc3RpZ2UgKz0gNTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgdGhpcy5lbWl0KCd0b2FzdCcsICdFbWVyZ2VuY3kgbG9hbiByZXBhaWQgaW4gZnVsbCEgKzUgQ2l2aWMgUHJlc3RpZ2UuJyk7XG4gICAgdGhpcy5zeW5jU2NvcmUoKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHJlc29sdmVSaXZhbEJpZChjaG9pY2U6ICdjb3VudGVyJyB8ICdwcmVzdGlnZScgfCAnY29uY2VkZScpOiB2b2lkIHtcbiAgICBjb25zdCBldiA9IHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50O1xuICAgIGlmICghZXYgfHwgZXYudHlwZSAhPT0gJ3JpdmFsX2JpZCcpIHJldHVybjtcbiAgICBjb25zdCB3cyA9IHRoaXMuc3RhdGUud29ya3Nob3BzW2V2LndvcmtzaG9wSWRdO1xuXG4gICAgaWYgKGNob2ljZSA9PT0gJ2NvdW50ZXInKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5mbG9yaW5zIDwgZXYuY291bnRlckNvc3QpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdOb3QgZW5vdWdoIEZsb3JpbnMgdG8gY291bnRlci1iaWQhJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUuZmxvcmlucyAtPSBldi5jb3VudGVyQ29zdDtcbiAgICAgIHRoaXMuc3RhdGUucHJlc3RpZ2UgKz0gODtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NvaW4nKTtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgQ291bnRlci1iaWQgc3VjY2VlZGVkISBLZXB0ICR7d3MubmFtZX0gKCs4IFByZXN0aWdlKS5gKTtcbiAgICB9IGVsc2UgaWYgKGNob2ljZSA9PT0gJ3ByZXN0aWdlJykge1xuICAgICAgaWYgKHRoaXMuc3RhdGUucHJlc3RpZ2UgPCBldi5wcmVzdGlnZUNvc3QpIHtcbiAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsICdOb3QgZW5vdWdoIENpdmljIFByZXN0aWdlIHRvIHN3YXkgdGhlIGd1aWxkIScpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICB0aGlzLnN0YXRlLnByZXN0aWdlIC09IGV2LnByZXN0aWdlQ29zdDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3BhcmNobWVudCcpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBHdWlsZCBjb3VuY2lsIHVwaGVsZCB5b3VyIGNvbnRyYWN0IGZvciAke3dzLm5hbWV9LmApO1xuICAgIH0gZWxzZSB7XG4gICAgICB3cy5wb2FjaGVkUXVhcnRlcnMgPSAyO1xuICAgICAgd3MuZnVuZGVkID0gZmFsc2U7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXJuaW5nJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYEhvdXNlIEZlcnJhbnRpIHBvYWNoZWQgJHt3cy5uYW1lfSBmb3IgMiBxdWFydGVycyFgKTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnBlbmRpbmdFdmVudCA9IG51bGw7XG4gICAgdGhpcy5zeW5jU2NvcmUoKTtcbiAgICB0aGlzLmVtaXQoJ2NoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHJlc29sdmVXYWdlRGVtYW5kKGdyYW50OiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgZXYgPSB0aGlzLnN0YXRlLnBlbmRpbmdFdmVudDtcbiAgICBpZiAoIWV2IHx8IGV2LnR5cGUgIT09ICd3YWdlX2RlbWFuZCcpIHJldHVybjtcbiAgICBjb25zdCB3cyA9IHRoaXMuc3RhdGUud29ya3Nob3BzW2V2LndvcmtzaG9wSWRdO1xuXG4gICAgaWYgKGdyYW50KSB7XG4gICAgICB3cy5zY2hvbGFyLnN0aXBlbmQgKz0gZXYucmFpc2VBbW91bnQ7XG4gICAgICB0aGlzLnN0YXRlLnByZXN0aWdlICs9IDQ7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgICB0aGlzLmVtaXQoJ3RvYXN0JywgYEdyYW50ZWQgJHtldi5zY2hvbGFyTmFtZX0gKyR7ZXYucmFpc2VBbW91bnR9IEZsL3F0ciBzdGlwZW5kICgrNCBQcmVzdGlnZSkuYCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHdzLnNjaG9sYXIuYm9udXNQcm9ncmVzcyA9IE1hdGgubWF4KDEyLCBNYXRoLmZsb29yKHdzLnNjaG9sYXIuYm9udXNQcm9ncmVzcyAqIDAuNzIpKTtcbiAgICAgIHdzLmZ1bmRlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2FybmluZycpO1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGAke2V2LnNjaG9sYXJOYW1lfSBzY2FsZWQgYmFjayB3b3JrIGluICR7d3MubmFtZX0uYCk7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5wZW5kaW5nRXZlbnQgPSBudWxsO1xuICAgIHRoaXMuc3luY1Njb3JlKCk7XG4gICAgdGhpcy5lbWl0KCdjaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlUXVhcnRlcigpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnN0YXRlLnBlbmRpbmdFdmVudCkge1xuICAgICAgdGhpcy5lbWl0KCdldmVudE1vZGFsJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gMS4gQmFua2luZyBob3VzZSBpbmNvbWVcbiAgICBjb25zdCBiYW5rSW5jb21lID0gTWF0aC5yb3VuZCg5NSArIHRoaXMuc3RhdGUucHJlc3RpZ2UgKiAwLjkpO1xuICAgIGxldCB0b3RhbEV4cGVuc2VzID0gMDtcbiAgICBsZXQgc2Nob2xhcnNoaXBHYWluZWQgPSAwO1xuICAgIGxldCBwcmVzdGlnZUdhaW5lZCA9IDA7XG5cbiAgICBjb25zdCBhY3RpdmVEZWYgPSB0aGlzLmdldEFjdGl2ZUNvbW1pc3Npb25EZWYoKTtcbiAgICBjb25zdCBhY3RpdmVDb21tID0gdGhpcy5zdGF0ZS5jb21taXNzaW9uc1thY3RpdmVEZWYuaWRdO1xuICAgIGxldCBwcm9ncmVzc0dhaW4gPSAwO1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBXT1JLU0hPUF9PUkRFUikge1xuICAgICAgY29uc3Qgd3MgPSB0aGlzLnN0YXRlLndvcmtzaG9wc1tpZF07XG4gICAgICBpZiAod3MucG9hY2hlZFF1YXJ0ZXJzID4gMCkge1xuICAgICAgICB3cy5wb2FjaGVkUXVhcnRlcnMgLT0gMTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoIXdzLmZ1bmRlZCkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGNvc3QgPSB0aGlzLmdldFdvcmtzaG9wUXVhcnRlckNvc3QoaWQpO1xuICAgICAgdG90YWxFeHBlbnNlcyArPSBjb3N0O1xuXG4gICAgICBjb25zdCBsZXZlbE11bHQgPSAxICsgKHdzLmxldmVsIC0gMSkgKiAwLjQ1O1xuICAgICAgY29uc3Qgd3NTY2ggPSBNYXRoLnJvdW5kKHdzLnNjaG9sYXIuYm9udXNTY2hvbGFyc2hpcCAqIGxldmVsTXVsdCk7XG4gICAgICBjb25zdCB3c1ByZXMgPSBNYXRoLnJvdW5kKHdzLnNjaG9sYXIuYm9udXNQcmVzdGlnZSAqIGxldmVsTXVsdCk7XG4gICAgICBzY2hvbGFyc2hpcEdhaW5lZCArPSB3c1NjaDtcbiAgICAgIHByZXN0aWdlR2FpbmVkICs9IHdzUHJlcztcblxuICAgICAgY29uc3QgbWF0Y2hlcyA9IGFjdGl2ZURlZi5wcmltYXJ5V29ya3Nob3BzLmluY2x1ZGVzKGlkKTtcbiAgICAgIGNvbnN0IHdzUHJvZyA9IE1hdGgucm91bmQod3Muc2Nob2xhci5ib251c1Byb2dyZXNzICogbGV2ZWxNdWx0ICogKG1hdGNoZXMgPyAxLjE1IDogMC4zNSkpO1xuICAgICAgcHJvZ3Jlc3NHYWluICs9IHdzUHJvZztcblxuICAgICAgdGhpcy5lbWl0KCdmbG9hdFRleHQnLCB7XG4gICAgICAgIHRhcmdldDogaWQsXG4gICAgICAgIHRleHQ6IGAtJHtjb3N0fSBGbCBcdTAwQjcgKyR7d3NQcm9nfSVgLFxuICAgICAgICBjb2xvcjogJyM1YTM4MTgnLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3QgbmV0RmxvcmlucyA9IGJhbmtJbmNvbWUgLSB0b3RhbEV4cGVuc2VzO1xuICAgIHRoaXMuc3RhdGUuZmxvcmlucyArPSBuZXRGbG9yaW5zO1xuICAgIHRoaXMuc3RhdGUuc2Nob2xhcnNoaXAgKz0gc2Nob2xhcnNoaXBHYWluZWQ7XG4gICAgdGhpcy5zdGF0ZS5wcmVzdGlnZSArPSBwcmVzdGlnZUdhaW5lZDtcblxuICAgIGlmICghYWN0aXZlQ29tbS5jb21wbGV0ZWQgJiYgcHJvZ3Jlc3NHYWluID4gMCkge1xuICAgICAgYWN0aXZlQ29tbS5wcm9ncmVzcyA9IE1hdGgubWluKDEwMCwgYWN0aXZlQ29tbS5wcm9ncmVzcyArIHByb2dyZXNzR2Fpbik7XG4gICAgfVxuXG4gICAgdGhpcy5zdGF0ZS5xdWFydGVyICs9IDE7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuXG4gICAgLy8gMi4gTG9hbiBjb3VudGRvd25cbiAgICBpZiAodGhpcy5zdGF0ZS5sb2FuLmFjdGl2ZSkge1xuICAgICAgdGhpcy5zdGF0ZS5sb2FuLnF1YXJ0ZXJzTGVmdCAtPSAxO1xuICAgICAgaWYgKHRoaXMuc3RhdGUubG9hbi5xdWFydGVyc0xlZnQgPD0gMCkge1xuICAgICAgICBpZiAodGhpcy5zdGF0ZS5mbG9yaW5zID49IHRoaXMuc3RhdGUubG9hbi5yZXBheW1lbnRBbW91bnQpIHtcbiAgICAgICAgICB0aGlzLnN0YXRlLmZsb3JpbnMgLT0gdGhpcy5zdGF0ZS5sb2FuLnJlcGF5bWVudEFtb3VudDtcbiAgICAgICAgICB0aGlzLnN0YXRlLmxvYW4uYWN0aXZlID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBFbWVyZ2VuY3kgbG9hbiBhdXRvLXJlcGFpZCAoLSR7dGhpcy5zdGF0ZS5sb2FuLnJlcGF5bWVudEFtb3VudH0gRmwpLmApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgICB0aGlzLnN0YXRlLm91dGNvbWUgPSAnZm9yZWNsb3N1cmUnO1xuICAgICAgICAgIHRoaXMuc3RhdGUubGl2ZXMgPSAwO1xuICAgICAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3dhcm5pbmcnKTtcbiAgICAgICAgICB0aGlzLnN5bmNTY29yZSgpO1xuICAgICAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gQ2hlY2sgYmFua3J1cHRjeSBvciB3aW4vdGltZSBleHBpcnlcbiAgICB0aGlzLnN5bmNTY29yZSgpO1xuICAgIGlmICh0aGlzLmNoZWNrV2luT3JMb3NzKCkpIHtcbiAgICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gNC4gVHJpZ2dlciBXYWdlIERlbWFuZHMgb3IgSG91c2UgRmVycmFudGkgQnV5b3V0XG4gICAgY29uc3Qgd2FnZU1pbGVzdG9uZXMgPSBbMzUsIDY1LCA5MF07XG4gICAgbGV0IHRyaWdnZXJlZCA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgbSBvZiB3YWdlTWlsZXN0b25lcykge1xuICAgICAgaWYgKHRoaXMuc3RhdGUucHJlc3RpZ2UgPj0gbSAmJiAhdGhpcy5zdGF0ZS53YWdlTWlsZXN0b25lc1RyaWdnZXJlZC5pbmNsdWRlcyhtKSkge1xuICAgICAgICB0aGlzLnN0YXRlLndhZ2VNaWxlc3RvbmVzVHJpZ2dlcmVkLnB1c2gobSk7XG4gICAgICAgIGNvbnN0IGZ1bmRlZElkcyA9IFdPUktTSE9QX09SREVSLmZpbHRlcigoaWQpID0+IHRoaXMuc3RhdGUud29ya3Nob3BzW2lkXS5mdW5kZWQpO1xuICAgICAgICBjb25zdCB0YXJnZXRJZCA9IGZ1bmRlZElkc1swXSB8fCAnYXJjaGl0ZWN0dXJlJztcbiAgICAgICAgY29uc3Qgd3MgPSB0aGlzLnN0YXRlLndvcmtzaG9wc1t0YXJnZXRJZF07XG4gICAgICAgIHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50ID0ge1xuICAgICAgICAgIHR5cGU6ICd3YWdlX2RlbWFuZCcsXG4gICAgICAgICAgd29ya3Nob3BJZDogdGFyZ2V0SWQsXG4gICAgICAgICAgc2Nob2xhck5hbWU6IHdzLnNjaG9sYXIubmFtZSxcbiAgICAgICAgICByYWlzZUFtb3VudDogMTUgKyBNYXRoLmZsb29yKG0gLyA2KSxcbiAgICAgICAgfTtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2FybmluZycpO1xuICAgICAgICB0aGlzLmVtaXQoJ2V2ZW50TW9kYWwnKTtcbiAgICAgICAgdHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCF0cmlnZ2VyZWQgJiYgdGhpcy5zdGF0ZS5xdWFydGVyID49IDMgJiYgdGhpcy5zdGF0ZS5xdWFydGVyICUgMiA9PT0gMSkge1xuICAgICAgY29uc3QgY2FuZGlkYXRlcyA9IFdPUktTSE9QX09SREVSLmZpbHRlcigoaWQpID0+IHRoaXMuc3RhdGUud29ya3Nob3BzW2lkXS5wb2FjaGVkUXVhcnRlcnMgPT09IDApO1xuICAgICAgaWYgKGNhbmRpZGF0ZXMubGVuZ3RoID4gMCkge1xuICAgICAgICBjb25zdCBwaWNrID0gY2FuZGlkYXRlc1sodGhpcy5zdGF0ZS5xdWFydGVyICsgdGhpcy5zdGF0ZS5wcmVzdGlnZSkgJSBjYW5kaWRhdGVzLmxlbmd0aF07XG4gICAgICAgIHRoaXMuc3RhdGUucGVuZGluZ0V2ZW50ID0ge1xuICAgICAgICAgIHR5cGU6ICdyaXZhbF9iaWQnLFxuICAgICAgICAgIHdvcmtzaG9wSWQ6IHBpY2ssXG4gICAgICAgICAgY291bnRlckNvc3Q6IDg1ICsgdGhpcy5zdGF0ZS53b3Jrc2hvcHNbcGlja10ubGV2ZWwgKiAyMCxcbiAgICAgICAgICBwcmVzdGlnZUNvc3Q6IDEyLFxuICAgICAgICB9O1xuICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXJuaW5nJyk7XG4gICAgICAgIHRoaXMuZW1pdCgnZXZlbnRNb2RhbCcpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZW1pdChcbiAgICAgICd0b2FzdCcsXG4gICAgICBgUXVhcnRlciAke3RoaXMuc3RhdGUucXVhcnRlcn06IEJhbmsgKyR7YmFua0luY29tZX0gRmwsIFdvcmtzaG9wcyAtJHt0b3RhbEV4cGVuc2VzfSBGbCAoJHtuZXRGbG9yaW5zID49IDAgPyAnKycgOiAnJ30ke25ldEZsb3JpbnN9IEZsKS5gXG4gICAgKTtcblxuICAgIGlmIChhY3RpdmVDb21tLnByb2dyZXNzID49IDEwMCAmJiAhYWN0aXZlQ29tbS5jb21wbGV0ZWQpIHtcbiAgICAgIHRoaXMuZW1pdCgndG9hc3QnLCBgQmx1ZXByaW50IHJlYWR5OiAke2FjdGl2ZURlZi50aXRsZX0hIENsaWNrIENvbW1pc3Npb25zIHRvIHNvbHZlLmApO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnY2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrV2luT3JMb3NzKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IGN1cG9sYURvbmUgPSB0aGlzLnN0YXRlLmNvbW1pc3Npb25zLmN1cG9sYT8uY29tcGxldGVkO1xuICAgIGlmIChjdXBvbGFEb25lICYmIHRoaXMuc3RhdGUucHJlc3RpZ2UgPj0gdGhpcy5zdGF0ZS50YXJnZXRQcmVzdGlnZSkge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS5vdXRjb21lID0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnZmFuZmFyZScpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUuZmxvcmlucyA8IDApIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUub3V0Y29tZSA9ICdiYW5rcnVwdGN5JztcbiAgICAgIHRoaXMuc3RhdGUubGl2ZXMgPSAwO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2FybmluZycpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUucXVhcnRlciA+IHRoaXMuc3RhdGUubWF4UXVhcnRlcnMpIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUub3V0Y29tZSA9IGN1cG9sYURvbmUgJiYgdGhpcy5zdGF0ZS5wcmVzdGlnZSA+PSA4NSA/ICd2aWN0b3J5JyA6ICdleHBpcmVkJztcbiAgICAgIGlmICh0aGlzLnN0YXRlLm91dGNvbWUgIT09ICd2aWN0b3J5Jykge1xuICAgICAgICB0aGlzLnN0YXRlLmxpdmVzID0gMDtcbiAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnd2FybmluZycpO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jU2NvcmUoKTogdm9pZCB7XG4gICAgY29uc3QgY29tcGxldGVkQ291bnQgPSBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGUuY29tbWlzc2lvbnMpLmZpbHRlcigoYykgPT4gYy5jb21wbGV0ZWQpLmxlbmd0aDtcbiAgICB0aGlzLnN0YXRlLnNjb3JlID0gdGhpcy5zdGF0ZS5wcmVzdGlnZSArIHRoaXMuc3RhdGUuc2Nob2xhcnNoaXAgKyBjb21wbGV0ZWRDb3VudCAqIDUwO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ29tbWlzc2lvbkRlZiB9IGZyb20gJy4vdHlwZXMnO1xuXG50eXBlIERvbWVQYXJ0ID0gJ3JpYicgfCAnY2hhaW4nIHwgJ2J1dHRyZXNzJztcblxuaW50ZXJmYWNlIERvbWVQYXJ0U3BlYyB7XG4gIGlkOiBEb21lUGFydDtcbiAgbGFiZWw6IHN0cmluZztcbiAgc3RhYmlsaXR5OiBudW1iZXI7XG4gIHRocnVzdERlbHRhOiBudW1iZXI7IC8vIG5lZ2F0aXZlIHJlZHVjZXMgb3V0d2FyZCB0aHJ1c3RcbiAgd2VpZ2h0OiBudW1iZXI7XG4gIG1heExvYWRCb251czogbnVtYmVyO1xuICBjb2xvcjogc3RyaW5nO1xufVxuXG5jb25zdCBET01FX1BBUlRTOiBSZWNvcmQ8RG9tZVBhcnQsIERvbWVQYXJ0U3BlYz4gPSB7XG4gIHJpYjoge1xuICAgIGlkOiAncmliJyxcbiAgICBsYWJlbDogJ0hlcnJpbmdib25lIFJpYicsXG4gICAgc3RhYmlsaXR5OiAyOCxcbiAgICB0aHJ1c3REZWx0YTogLTEwLFxuICAgIHdlaWdodDogMTQsXG4gICAgbWF4TG9hZEJvbnVzOiAwLFxuICAgIGNvbG9yOiAnI2I4NGIyYScsXG4gIH0sXG4gIGNoYWluOiB7XG4gICAgaWQ6ICdjaGFpbicsXG4gICAgbGFiZWw6ICdJcm9uIFRlbnNpb24gQ2hhaW4nLFxuICAgIHN0YWJpbGl0eTogMTgsXG4gICAgdGhydXN0RGVsdGE6IC0yNixcbiAgICB3ZWlnaHQ6IDcsXG4gICAgbWF4TG9hZEJvbnVzOiAwLFxuICAgIGNvbG9yOiAnIzRmNWQ2YicsXG4gIH0sXG4gIGJ1dHRyZXNzOiB7XG4gICAgaWQ6ICdidXR0cmVzcycsXG4gICAgbGFiZWw6ICdNYXJibGUgQnV0dHJlc3MnLFxuICAgIHN0YWJpbGl0eTogMjQsXG4gICAgdGhydXN0RGVsdGE6IC0xMixcbiAgICB3ZWlnaHQ6IDIwLFxuICAgIG1heExvYWRCb251czogMjQsXG4gICAgY29sb3I6ICcjOWM3YzQ4JyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjbGFzcyBCbHVlcHJpbnRQdXp6bGVDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBjYW52YXM6IEhUTUxDYW52YXNFbGVtZW50O1xuICBwcml2YXRlIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJEO1xuICBwcml2YXRlIGdhdWdlc0VsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBwYWxldHRlRWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHZlcmlmeUJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgb25Tb2x2ZWQ6IChjb21taXNzaW9uSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblNmeDogKG5hbWU6ICdzbmFwJyB8ICdjaGlzZWwnIHwgJ3dhcm5pbmcnIHwgJ2ZhbmZhcmUnKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgYWN0aXZlRGVmOiBDb21taXNzaW9uRGVmIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2hvd0hpbnQgPSBmYWxzZTtcblxuICAvLyBQZXJzcGVjdGl2ZSBwdXp6bGUgc3RhdGUgKG5vcm1hbGl6ZWQgMC4uMSBjb29yZGluYXRlcylcbiAgcHJpdmF0ZSB0YXJnZXRIb3Jpem9uWSA9IDAuNDI7XG4gIHByaXZhdGUgdGFyZ2V0VlBYID0gMC41O1xuICBwcml2YXRlIGhvcml6b25ZID0gMC42MjtcbiAgcHJpdmF0ZSB2cFggPSAwLjMyO1xuICBwcml2YXRlIGxlZnRSYXlZID0gMC4yNDsgLy8gbGVmdCBjb3JuaWNlIGhhbmRsZSBhdCB4PTAuMTRcbiAgcHJpdmF0ZSByaWdodFJheVkgPSAwLjI4OyAvLyByaWdodCBjb3JuaWNlIGhhbmRsZSBhdCB4PTAuODZcbiAgcHJpdmF0ZSB0YXJnZXRMZWZ0WSA9IDAuMTQ7XG4gIHByaXZhdGUgdGFyZ2V0UmlnaHRZID0gMC4xNDtcbiAgcHJpdmF0ZSBkcmFnZ2luZzogJ2hvcml6b24nIHwgJ3ZwJyB8ICdsZWZ0JyB8ICdyaWdodCcgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsb2NrZWRGbGFncyA9IHsgaG9yaXpvbjogZmFsc2UsIHZwOiBmYWxzZSwgcmF5czogZmFsc2UgfTtcblxuICAvLyBEb21lIHB1enpsZSBzdGF0ZVxuICBwcml2YXRlIHNlbGVjdGVkUGFydDogRG9tZVBhcnQgPSAncmliJztcbiAgcHJpdmF0ZSBkb21lU2xvdHM6IEFycmF5PERvbWVQYXJ0IHwgbnVsbD4gPSBbbnVsbCwgbnVsbCwgbnVsbCwgbnVsbCwgbnVsbCwgbnVsbF07XG4gIHByaXZhdGUgZG9tZVNsb3RDb29yZHM6IEFycmF5PHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHpvbmU6IHN0cmluZyB9PiA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsXG4gICAgZ2F1Z2VzRWw6IEhUTUxFbGVtZW50LFxuICAgIHBhbGV0dGVFbDogSFRNTEVsZW1lbnQsXG4gICAgdmVyaWZ5QnRuOiBIVE1MQnV0dG9uRWxlbWVudCxcbiAgICBvblNvbHZlZDogKGNvbW1pc3Npb25JZDogc3RyaW5nKSA9PiB2b2lkLFxuICAgIG9uU2Z4OiAobmFtZTogJ3NuYXAnIHwgJ2NoaXNlbCcgfCAnd2FybmluZycgfCAnZmFuZmFyZScpID0+IHZvaWRcbiAgKSB7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgdGhpcy5jdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKSE7XG4gICAgdGhpcy5nYXVnZXNFbCA9IGdhdWdlc0VsO1xuICAgIHRoaXMucGFsZXR0ZUVsID0gcGFsZXR0ZUVsO1xuICAgIHRoaXMudmVyaWZ5QnRuID0gdmVyaWZ5QnRuO1xuICAgIHRoaXMub25Tb2x2ZWQgPSBvblNvbHZlZDtcbiAgICB0aGlzLm9uU2Z4ID0gb25TZng7XG5cbiAgICB0aGlzLmJpbmRQb2ludGVyRXZlbnRzKCk7XG4gIH1cblxuICBwdWJsaWMgb3BlbihkZWY6IENvbW1pc3Npb25EZWYpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZURlZiA9IGRlZjtcbiAgICB0aGlzLnNob3dIaW50ID0gZmFsc2U7XG4gICAgdGhpcy5yZXNpemVDYW52YXMoKTtcblxuICAgIGlmIChkZWYucHV6emxlS2luZCA9PT0gJ3BlcnNwZWN0aXZlJykge1xuICAgICAgdGhpcy5zZXR1cFBlcnNwZWN0aXZlKGRlZi5wdXp6bGVWYXJpYW50KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zZXR1cERvbWUoZGVmLnB1enpsZVZhcmlhbnQpO1xuICAgIH1cbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJIaW50KCk6IHZvaWQge1xuICAgIHRoaXMuc2hvd0hpbnQgPSB0cnVlO1xuICAgIHRoaXMub25TZngoJ3NuYXAnKTtcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHVibGljIHJlc2l6ZUNhbnZhcygpOiB2b2lkIHtcbiAgICBjb25zdCByZWN0ID0gdGhpcy5jYW52YXMuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgY29uc3QgZHByID0gTWF0aC5taW4od2luZG93LmRldmljZVBpeGVsUmF0aW8gfHwgMSwgMik7XG4gICAgY29uc3QgdyA9IE1hdGgubWF4KDMyMCwgTWF0aC5mbG9vcihyZWN0LndpZHRoICogZHByKSk7XG4gICAgY29uc3QgaCA9IE1hdGgubWF4KDE4MCwgTWF0aC5mbG9vcihyZWN0LmhlaWdodCAqIGRwcikpO1xuICAgIGlmICh0aGlzLmNhbnZhcy53aWR0aCAhPT0gdyB8fCB0aGlzLmNhbnZhcy5oZWlnaHQgIT09IGgpIHtcbiAgICAgIHRoaXMuY2FudmFzLndpZHRoID0gdztcbiAgICAgIHRoaXMuY2FudmFzLmhlaWdodCA9IGg7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cFBlcnNwZWN0aXZlKHZhcmlhbnQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudGFyZ2V0SG9yaXpvblkgPSB2YXJpYW50ID09PSAwID8gMC40NCA6IDAuMzg7XG4gICAgdGhpcy50YXJnZXRWUFggPSB2YXJpYW50ID09PSAwID8gMC41IDogMC41NDtcbiAgICB0aGlzLnRhcmdldExlZnRZID0gdmFyaWFudCA9PT0gMCA/IDAuMTQgOiAwLjEyO1xuICAgIHRoaXMudGFyZ2V0UmlnaHRZID0gdmFyaWFudCA9PT0gMCA/IDAuMTQgOiAwLjE2O1xuXG4gICAgdGhpcy5ob3Jpem9uWSA9IHZhcmlhbnQgPT09IDAgPyAwLjY0IDogMC42MjtcbiAgICB0aGlzLnZwWCA9IHZhcmlhbnQgPT09IDAgPyAwLjI4IDogMC4zO1xuICAgIHRoaXMubGVmdFJheVkgPSAwLjMyO1xuICAgIHRoaXMucmlnaHRSYXlZID0gMC4zNDtcbiAgICB0aGlzLmxvY2tlZEZsYWdzID0geyBob3Jpem9uOiBmYWxzZSwgdnA6IGZhbHNlLCByYXlzOiBmYWxzZSB9O1xuXG4gICAgdGhpcy5wYWxldHRlRWwuaW5uZXJIVE1MID0gYDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEzcHg7Y29sb3I6IzVhNDAyYztcIj5EcmFnIHRoZSA8c3Ryb25nPkhvcml6b248L3N0cm9uZz4sIDxzdHJvbmc+VmFuaXNoaW5nIFBvaW50IChWUCk8L3N0cm9uZz4sIGFuZCA8c3Ryb25nPkNvcm5pY2UgUmF5czwvc3Ryb25nPiB0byBhbGlnbiB0aGUgYmx1ZXByaW50Ljwvc3Bhbj5gO1xuICAgIHRoaXMudXBkYXRlUGVyc3BlY3RpdmVVSSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cERvbWUodmFyaWFudDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZFBhcnQgPSAncmliJztcbiAgICB0aGlzLmRvbWVTbG90cyA9IFtudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsLCBudWxsXTtcbiAgICBpZiAodmFyaWFudCA9PT0gMCkge1xuICAgICAgLy8gUGlhenphIFN0YXR1ZSBBcmNoICYgUGxpbnRoXG4gICAgICB0aGlzLmRvbWVTbG90Q29vcmRzID0gW1xuICAgICAgICB7IHg6IDAuMzQsIHk6IDAuMzQsIHpvbmU6ICdVcHBlciBBcmNoIEwnIH0sXG4gICAgICAgIHsgeDogMC42NiwgeTogMC4zNCwgem9uZTogJ1VwcGVyIEFyY2ggUicgfSxcbiAgICAgICAgeyB4OiAwLjI3LCB5OiAwLjU2LCB6b25lOiAnVGllLVJpbmcgTCcgfSxcbiAgICAgICAgeyB4OiAwLjczLCB5OiAwLjU2LCB6b25lOiAnVGllLVJpbmcgUicgfSxcbiAgICAgICAgeyB4OiAwLjIyLCB5OiAwLjc4LCB6b25lOiAnUGxpbnRoIEJhc2UgTCcgfSxcbiAgICAgICAgeyB4OiAwLjc4LCB5OiAwLjc4LCB6b25lOiAnUGxpbnRoIEJhc2UgUicgfSxcbiAgICAgIF07XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEdyYW5kIENhdGhlZHJhbCBPY3RhZ29uYWwgQ3Vwb2xhXG4gICAgICB0aGlzLmRvbWVTbG90Q29vcmRzID0gW1xuICAgICAgICB7IHg6IDAuMzYsIHk6IDAuMjgsIHpvbmU6ICdDcm93biBSaWIgTCcgfSxcbiAgICAgICAgeyB4OiAwLjY0LCB5OiAwLjI4LCB6b25lOiAnQ3Jvd24gUmliIFInIH0sXG4gICAgICAgIHsgeDogMC4yNiwgeTogMC41Miwgem9uZTogJ0RydW0gQ2hhaW4gTCcgfSxcbiAgICAgICAgeyB4OiAwLjc0LCB5OiAwLjUyLCB6b25lOiAnRHJ1bSBDaGFpbiBSJyB9LFxuICAgICAgICB7IHg6IDAuMjEsIHk6IDAuNzYsIHpvbmU6ICdQaWVyIEJhc2UgTCcgfSxcbiAgICAgICAgeyB4OiAwLjc5LCB5OiAwLjc2LCB6b25lOiAnUGllciBCYXNlIFInIH0sXG4gICAgICBdO1xuICAgIH1cbiAgICB0aGlzLmJ1aWxkRG9tZVBhbGV0dGUoKTtcbiAgICB0aGlzLnVwZGF0ZURvbWVVSSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZERvbWVQYWxldHRlKCk6IHZvaWQge1xuICAgIHRoaXMucGFsZXR0ZUVsLmlubmVySFRNTCA9ICcnO1xuICAgIChbJ3JpYicsICdjaGFpbicsICdidXR0cmVzcyddIGFzIERvbWVQYXJ0W10pLmZvckVhY2goKHBhcnRJZCkgPT4ge1xuICAgICAgY29uc3Qgc3BlYyA9IERPTUVfUEFSVFNbcGFydElkXTtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9IGBidG4gcGFsZXR0ZS1idG4gJHt0aGlzLnNlbGVjdGVkUGFydCA9PT0gcGFydElkID8gJ3NlbGVjdGVkJyA6ICcnfWA7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBzcGVjLmxhYmVsO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNlbGVjdGVkUGFydCA9IHBhcnRJZDtcbiAgICAgICAgdGhpcy5vblNmeCgnY2hpc2VsJyk7XG4gICAgICAgIHRoaXMuYnVpbGREb21lUGFsZXR0ZSgpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnBhbGV0dGVFbC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlRG9tZU1ldHJpY3MoKToge1xuICAgIHN0YWJpbGl0eTogbnVtYmVyO1xuICAgIHRocnVzdDogbnVtYmVyO1xuICAgIHdlaWdodDogbnVtYmVyO1xuICAgIG1heExvYWQ6IG51bWJlcjtcbiAgICBmaWxsZWQ6IG51bWJlcjtcbiAgICBzb2x2ZWQ6IGJvb2xlYW47XG4gIH0ge1xuICAgIGNvbnN0IGlzR3JhbmQgPSB0aGlzLmFjdGl2ZURlZj8ucHV6emxlVmFyaWFudCA9PT0gMTtcbiAgICBsZXQgc3RhYmlsaXR5ID0gMDtcbiAgICBsZXQgdGhydXN0ID0gaXNHcmFuZCA/IDkyIDogNzY7XG4gICAgbGV0IHdlaWdodCA9IDA7XG4gICAgbGV0IG1heExvYWQgPSBpc0dyYW5kID8gNzQgOiA3MDtcbiAgICBsZXQgZmlsbGVkID0gMDtcblxuICAgIHRoaXMuZG9tZVNsb3RzLmZvckVhY2goKHAsIGlkeCkgPT4ge1xuICAgICAgaWYgKCFwKSByZXR1cm47XG4gICAgICBmaWxsZWQgKz0gMTtcbiAgICAgIGNvbnN0IHNwZWMgPSBET01FX1BBUlRTW3BdO1xuICAgICAgLy8gWm9uZSBzeW5lcmd5IGJvbnVzIGZvciBhcmNoaXRlY3R1cmFsIGFjY3VyYWN5IVxuICAgICAgY29uc3Qgem9uZUJvbnVzID1cbiAgICAgICAgKGlkeCA8IDIgJiYgcCA9PT0gJ3JpYicpIHx8IChpZHggPj0gMiAmJiBpZHggPCA0ICYmIHAgPT09ICdjaGFpbicpIHx8IChpZHggPj0gNCAmJiBwID09PSAnYnV0dHJlc3MnKSA/IDYgOiAwO1xuICAgICAgc3RhYmlsaXR5ICs9IHNwZWMuc3RhYmlsaXR5ICsgem9uZUJvbnVzO1xuICAgICAgdGhydXN0ICs9IHNwZWMudGhydXN0RGVsdGEgLSAoaWR4ID49IDIgJiYgaWR4IDwgNCAmJiBwID09PSAnY2hhaW4nID8gNCA6IDApO1xuICAgICAgd2VpZ2h0ICs9IHNwZWMud2VpZ2h0O1xuICAgICAgbWF4TG9hZCArPSBzcGVjLm1heExvYWRCb251cztcbiAgICB9KTtcblxuICAgIHRocnVzdCA9IE1hdGgubWF4KDAsIHRocnVzdCk7XG4gICAgY29uc3QgdGFyZ2V0U3RhYmlsaXR5ID0gaXNHcmFuZCA/IDExNSA6IDEwMDtcbiAgICBjb25zdCBtYXhUaHJ1c3QgPSAyMDtcbiAgICBjb25zdCBzb2x2ZWQgPSBmaWxsZWQgPj0gNCAmJiBzdGFiaWxpdHkgPj0gdGFyZ2V0U3RhYmlsaXR5ICYmIHRocnVzdCA8PSBtYXhUaHJ1c3QgJiYgd2VpZ2h0IDw9IG1heExvYWQ7XG4gICAgcmV0dXJuIHsgc3RhYmlsaXR5LCB0aHJ1c3QsIHdlaWdodCwgbWF4TG9hZCwgZmlsbGVkLCBzb2x2ZWQgfTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGVyc3BlY3RpdmVVSSgpOiB2b2lkIHtcbiAgICBjb25zdCBoT2sgPSBNYXRoLmFicyh0aGlzLmhvcml6b25ZIC0gdGhpcy50YXJnZXRIb3Jpem9uWSkgPD0gMC4wNDU7XG4gICAgY29uc3QgdnBPayA9IE1hdGguYWJzKHRoaXMudnBYIC0gdGhpcy50YXJnZXRWUFgpIDw9IDAuMDQ1ICYmIGhPaztcbiAgICBjb25zdCByYXlzT2sgPVxuICAgICAgTWF0aC5hYnModGhpcy5sZWZ0UmF5WSAtIHRoaXMudGFyZ2V0TGVmdFkpIDw9IDAuMDU1ICYmXG4gICAgICBNYXRoLmFicyh0aGlzLnJpZ2h0UmF5WSAtIHRoaXMudGFyZ2V0UmlnaHRZKSA8PSAwLjA1NTtcblxuICAgIGlmIChoT2sgJiYgIXRoaXMubG9ja2VkRmxhZ3MuaG9yaXpvbikgdGhpcy5vblNmeCgnc25hcCcpO1xuICAgIGlmICh2cE9rICYmICF0aGlzLmxvY2tlZEZsYWdzLnZwKSB0aGlzLm9uU2Z4KCdzbmFwJyk7XG4gICAgaWYgKHJheXNPayAmJiAhdGhpcy5sb2NrZWRGbGFncy5yYXlzKSB0aGlzLm9uU2Z4KCdzbmFwJyk7XG4gICAgdGhpcy5sb2NrZWRGbGFncyA9IHsgaG9yaXpvbjogaE9rLCB2cDogdnBPaywgcmF5czogcmF5c09rIH07XG5cbiAgICBjb25zdCBhY2N1cmFjeSA9IE1hdGgucm91bmQoXG4gICAgICAoaE9rID8gMzQgOiBNYXRoLm1heCgwLCAzNCAtIE1hdGguYWJzKHRoaXMuaG9yaXpvblkgLSB0aGlzLnRhcmdldEhvcml6b25ZKSAqIDE0MCkpICtcbiAgICAgICAgKHZwT2sgPyAzMyA6IE1hdGgubWF4KDAsIDMzIC0gTWF0aC5hYnModGhpcy52cFggLSB0aGlzLnRhcmdldFZQWCkgKiAxMzApKSArXG4gICAgICAgIChyYXlzT2tcbiAgICAgICAgICA/IDMzXG4gICAgICAgICAgOiBNYXRoLm1heChcbiAgICAgICAgICAgICAgMCxcbiAgICAgICAgICAgICAgMzMgLSAoTWF0aC5hYnModGhpcy5sZWZ0UmF5WSAtIHRoaXMudGFyZ2V0TGVmdFkpICsgTWF0aC5hYnModGhpcy5yaWdodFJheVkgLSB0aGlzLnRhcmdldFJpZ2h0WSkpICogOTBcbiAgICAgICAgICAgICkpXG4gICAgKTtcblxuICAgIHRoaXMuZ2F1Z2VzRWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImdhdWdlLWl0ZW1cIj5Ib3Jpem9uOiA8c3Ryb25nIHN0eWxlPVwiY29sb3I6JHtoT2sgPyAnIzNiNmIyOCcgOiAnIzhmMjQyNCd9XCI+JHtoT2sgPyAnQWxpZ25lZCBcdTI3MTMnIDogJ0FkanVzdCd9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZ2F1Z2UtaXRlbVwiPlZhbmlzaGluZyBQdDogPHN0cm9uZyBzdHlsZT1cImNvbG9yOiR7dnBPayA/ICcjM2I2YjI4JyA6ICcjOGYyNDI0J31cIj4ke3ZwT2sgPyAnTG9ja2VkIFx1MjcxMycgOiAnQWRqdXN0J308L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJnYXVnZS1pdGVtXCI+Q29ybmljZSBSYXlzOiA8c3Ryb25nIHN0eWxlPVwiY29sb3I6JHtyYXlzT2sgPyAnIzNiNmIyOCcgOiAnIzhmMjQyNCd9XCI+JHtyYXlzT2sgPyAnQ29udmVyZ2VkIFx1MjcxMycgOiAnQWRqdXN0J308L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJnYXVnZS1pdGVtXCI+UHJlY2lzaW9uOiA8c3Ryb25nPiR7TWF0aC5taW4oMTAwLCBhY2N1cmFjeSl9JTwvc3Ryb25nPjwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBhbGxPayA9IGhPayAmJiB2cE9rICYmIHJheXNPaztcbiAgICB0aGlzLnZlcmlmeUJ0bi50ZXh0Q29udGVudCA9IGFsbE9rID8gJ1NlYWwgUGVyc3BlY3RpdmUgQmx1ZXByaW50IFx1MjcxMycgOiAnQWxpZ24gQWxsIEd1aWRlcyc7XG4gICAgdGhpcy52ZXJpZnlCdG4uZGlzYWJsZWQgPSAhYWxsT2s7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZURvbWVVSSgpOiB2b2lkIHtcbiAgICBjb25zdCBtID0gdGhpcy5jb21wdXRlRG9tZU1ldHJpY3MoKTtcbiAgICBjb25zdCB0YXJnZXRTdGFiaWxpdHkgPSB0aGlzLmFjdGl2ZURlZj8ucHV6emxlVmFyaWFudCA9PT0gMSA/IDExNSA6IDEwMDtcbiAgICBjb25zdCBzdGFiT2sgPSBtLnN0YWJpbGl0eSA+PSB0YXJnZXRTdGFiaWxpdHk7XG4gICAgY29uc3QgdGhydXN0T2sgPSBtLnRocnVzdCA8PSAyMDtcbiAgICBjb25zdCB3ZWlnaHRPayA9IG0ud2VpZ2h0IDw9IG0ubWF4TG9hZDtcblxuICAgIHRoaXMuZ2F1Z2VzRWwuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImdhdWdlLWl0ZW1cIj5TdGFiaWxpdHk6IDxzdHJvbmcgc3R5bGU9XCJjb2xvcjoke3N0YWJPayA/ICcjM2I2YjI4JyA6ICcjOGYyNDI0J31cIj4ke20uc3RhYmlsaXR5fS8ke3RhcmdldFN0YWJpbGl0eX08L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJnYXVnZS1pdGVtXCI+T3V0d2FyZCBUaHJ1c3Q6IDxzdHJvbmcgc3R5bGU9XCJjb2xvcjoke3RocnVzdE9rID8gJyMzYjZiMjgnIDogJyM4ZjI0MjQnfVwiPiR7bS50aHJ1c3R9JSAoXHUyMjY0MjAlKTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImdhdWdlLWl0ZW1cIj5XZWlnaHQgTG9hZDogPHN0cm9uZyBzdHlsZT1cImNvbG9yOiR7d2VpZ2h0T2sgPyAnIzNiNmIyOCcgOiAnIzhmMjQyNCd9XCI+JHttLndlaWdodH0vJHttLm1heExvYWR9PC9zdHJvbmc+PC9kaXY+XG4gICAgYDtcbiAgICB0aGlzLnZlcmlmeUJ0bi50ZXh0Q29udGVudCA9IG0uc29sdmVkID8gJ1ZlcmlmeSAmIFNlYWwgRW5naW5lZXJpbmcgXHUyNzEzJyA6ICdCYWxhbmNlIERvbWUgRm9yY2VzJztcbiAgICB0aGlzLnZlcmlmeUJ0bi5kaXNhYmxlZCA9ICFtLnNvbHZlZDtcbiAgfVxuXG4gIHB1YmxpYyB2ZXJpZnlBbmRDb21wbGV0ZSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlRGVmKSByZXR1cm47XG4gICAgaWYgKHRoaXMuYWN0aXZlRGVmLnB1enpsZUtpbmQgPT09ICdwZXJzcGVjdGl2ZScpIHtcbiAgICAgIGlmICh0aGlzLmxvY2tlZEZsYWdzLmhvcml6b24gJiYgdGhpcy5sb2NrZWRGbGFncy52cCAmJiB0aGlzLmxvY2tlZEZsYWdzLnJheXMpIHtcbiAgICAgICAgdGhpcy5vblNvbHZlZCh0aGlzLmFjdGl2ZURlZi5pZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLm9uU2Z4KCd3YXJuaW5nJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IG0gPSB0aGlzLmNvbXB1dGVEb21lTWV0cmljcygpO1xuICAgICAgaWYgKG0uc29sdmVkKSB7XG4gICAgICAgIHRoaXMub25Tb2x2ZWQodGhpcy5hY3RpdmVEZWYuaWQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5vblNmeCgnd2FybmluZycpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhdXRvU29sdmVGb3JUZXN0KCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hY3RpdmVEZWYpIHJldHVybjtcbiAgICBpZiAodGhpcy5hY3RpdmVEZWYucHV6emxlS2luZCA9PT0gJ3BlcnNwZWN0aXZlJykge1xuICAgICAgdGhpcy5ob3Jpem9uWSA9IHRoaXMudGFyZ2V0SG9yaXpvblk7XG4gICAgICB0aGlzLnZwWCA9IHRoaXMudGFyZ2V0VlBYO1xuICAgICAgdGhpcy5sZWZ0UmF5WSA9IHRoaXMudGFyZ2V0TGVmdFk7XG4gICAgICB0aGlzLnJpZ2h0UmF5WSA9IHRoaXMudGFyZ2V0UmlnaHRZO1xuICAgICAgdGhpcy51cGRhdGVQZXJzcGVjdGl2ZVVJKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZG9tZVNsb3RzID0gWydyaWInLCAncmliJywgJ2NoYWluJywgJ2NoYWluJywgJ2J1dHRyZXNzJywgJ2J1dHRyZXNzJ107XG4gICAgICB0aGlzLnVwZGF0ZURvbWVVSSgpO1xuICAgIH1cbiAgICB0aGlzLnJlbmRlcigpO1xuICAgIHRoaXMudmVyaWZ5QW5kQ29tcGxldGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFBvaW50ZXJFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3QgZ2V0Tm9ybSA9IChlOiBQb2ludGVyRXZlbnQpID0+IHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLmNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHg6IE1hdGgubWF4KDAuMDQsIE1hdGgubWluKDAuOTYsIChlLmNsaWVudFggLSByLmxlZnQpIC8gci53aWR0aCkpLFxuICAgICAgICB5OiBNYXRoLm1heCgwLjA2LCBNYXRoLm1pbigwLjk0LCAoZS5jbGllbnRZIC0gci50b3ApIC8gci5oZWlnaHQpKSxcbiAgICAgIH07XG4gICAgfTtcblxuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICghdGhpcy5hY3RpdmVEZWYpIHJldHVybjtcbiAgICAgIHRoaXMuY2FudmFzLnNldFBvaW50ZXJDYXB0dXJlKGUucG9pbnRlcklkKTtcbiAgICAgIGNvbnN0IHB0ID0gZ2V0Tm9ybShlKTtcblxuICAgICAgaWYgKHRoaXMuYWN0aXZlRGVmLnB1enpsZUtpbmQgPT09ICdwZXJzcGVjdGl2ZScpIHtcbiAgICAgICAgY29uc3QgZFZQID0gTWF0aC5oeXBvdChwdC54IC0gdGhpcy52cFgsIHB0LnkgLSB0aGlzLmhvcml6b25ZKTtcbiAgICAgICAgY29uc3QgZExlZnQgPSBNYXRoLmh5cG90KHB0LnggLSAwLjE0LCBwdC55IC0gdGhpcy5sZWZ0UmF5WSk7XG4gICAgICAgIGNvbnN0IGRSaWdodCA9IE1hdGguaHlwb3QocHQueCAtIDAuODYsIHB0LnkgLSB0aGlzLnJpZ2h0UmF5WSk7XG4gICAgICAgIGNvbnN0IGRIb3IgPSBNYXRoLmFicyhwdC55IC0gdGhpcy5ob3Jpem9uWSk7XG5cbiAgICAgICAgaWYgKGRWUCA8IDAuMDc1KSB0aGlzLmRyYWdnaW5nID0gJ3ZwJztcbiAgICAgICAgZWxzZSBpZiAoZExlZnQgPCAwLjA4NSkgdGhpcy5kcmFnZ2luZyA9ICdsZWZ0JztcbiAgICAgICAgZWxzZSBpZiAoZFJpZ2h0IDwgMC4wODUpIHRoaXMuZHJhZ2dpbmcgPSAncmlnaHQnO1xuICAgICAgICBlbHNlIGlmIChkSG9yIDwgMC4wNikgdGhpcy5kcmFnZ2luZyA9ICdob3Jpem9uJztcbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgLy8gQ2xpY2sgZGlyZWN0bHkgdG8gbW92ZSBjbG9zZXN0IGhhbmRsZSBmb3IgZWZmb3J0bGVzcyB0b3VjaCBwbGF5XG4gICAgICAgICAgaWYgKHB0LnggPCAwLjI4KSB7XG4gICAgICAgICAgICB0aGlzLmxlZnRSYXlZID0gcHQueTtcbiAgICAgICAgICAgIHRoaXMuZHJhZ2dpbmcgPSAnbGVmdCc7XG4gICAgICAgICAgfSBlbHNlIGlmIChwdC54ID4gMC43Mikge1xuICAgICAgICAgICAgdGhpcy5yaWdodFJheVkgPSBwdC55O1xuICAgICAgICAgICAgdGhpcy5kcmFnZ2luZyA9ICdyaWdodCc7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMudnBYID0gcHQueDtcbiAgICAgICAgICAgIHRoaXMuaG9yaXpvblkgPSBwdC55O1xuICAgICAgICAgICAgdGhpcy5kcmFnZ2luZyA9ICd2cCc7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRoaXMudXBkYXRlUGVyc3BlY3RpdmVVSSgpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIERvbWUgc2xvdCBjbGlja1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuZG9tZVNsb3RDb29yZHMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICBjb25zdCBzYyA9IHRoaXMuZG9tZVNsb3RDb29yZHNbaV07XG4gICAgICAgICAgaWYgKE1hdGguaHlwb3QocHQueCAtIHNjLngsIHB0LnkgLSBzYy55KSA8IDAuMDg1KSB7XG4gICAgICAgICAgICB0aGlzLmRvbWVTbG90c1tpXSA9IHRoaXMuZG9tZVNsb3RzW2ldID09PSB0aGlzLnNlbGVjdGVkUGFydCA/IG51bGwgOiB0aGlzLnNlbGVjdGVkUGFydDtcbiAgICAgICAgICAgIHRoaXMub25TZngoJ2NoaXNlbCcpO1xuICAgICAgICAgICAgdGhpcy51cGRhdGVEb21lVUkoKTtcbiAgICAgICAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJtb3ZlJywgKGUpID0+IHtcbiAgICAgIGlmICghdGhpcy5kcmFnZ2luZyB8fCAhdGhpcy5hY3RpdmVEZWYgfHwgdGhpcy5hY3RpdmVEZWYucHV6emxlS2luZCAhPT0gJ3BlcnNwZWN0aXZlJykgcmV0dXJuO1xuICAgICAgY29uc3QgcHQgPSBnZXROb3JtKGUpO1xuICAgICAgaWYgKHRoaXMuZHJhZ2dpbmcgPT09ICd2cCcpIHtcbiAgICAgICAgdGhpcy52cFggPSBNYXRoLm1heCgwLjI0LCBNYXRoLm1pbigwLjc2LCBwdC54KSk7XG4gICAgICAgIHRoaXMuaG9yaXpvblkgPSBNYXRoLm1heCgwLjIyLCBNYXRoLm1pbigwLjc0LCBwdC55KSk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuZHJhZ2dpbmcgPT09ICdob3Jpem9uJykge1xuICAgICAgICB0aGlzLmhvcml6b25ZID0gTWF0aC5tYXgoMC4yMiwgTWF0aC5taW4oMC43NCwgcHQueSkpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmRyYWdnaW5nID09PSAnbGVmdCcpIHtcbiAgICAgICAgdGhpcy5sZWZ0UmF5WSA9IE1hdGgubWF4KDAuMDgsIE1hdGgubWluKDAuNDUsIHB0LnkpKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5kcmFnZ2luZyA9PT0gJ3JpZ2h0Jykge1xuICAgICAgICB0aGlzLnJpZ2h0UmF5WSA9IE1hdGgubWF4KDAuMDgsIE1hdGgubWluKDAuNDUsIHB0LnkpKTtcbiAgICAgIH1cbiAgICAgIHRoaXMudXBkYXRlUGVyc3BlY3RpdmVVSSgpO1xuICAgICAgdGhpcy5yZW5kZXIoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGVuZERyYWcgPSAoKSA9PiB7XG4gICAgICB0aGlzLmRyYWdnaW5nID0gbnVsbDtcbiAgICB9O1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIGVuZERyYWcpO1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLCBlbmREcmFnKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFjdGl2ZURlZikgcmV0dXJuO1xuICAgIHRoaXMucmVzaXplQ2FudmFzKCk7XG4gICAgY29uc3QgeyBjdHgsIGNhbnZhcyB9ID0gdGhpcztcbiAgICBjb25zdCBXID0gY2FudmFzLndpZHRoO1xuICAgIGNvbnN0IEggPSBjYW52YXMuaGVpZ2h0O1xuXG4gICAgLy8gV2FybSBzZXBpYSBwYXJjaG1lbnQgcGFwZXIgKyBzdWJ0bGUgZHJhZnRpbmcgZ3JpZFxuICAgIGN0eC5maWxsU3R5bGUgPSAnI2YyZTNjMic7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIFcsIEgpO1xuXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTMwLCA5MiwgNTAsIDAuMTQpJztcbiAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICBjb25zdCBzdGVwID0gTWF0aC5tYXgoMjQsIE1hdGgucm91bmQoVyAvIDI0KSk7XG4gICAgZm9yIChsZXQgeCA9IHN0ZXA7IHggPCBXOyB4ICs9IHN0ZXApIHtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oeCwgMCk7XG4gICAgICBjdHgubGluZVRvKHgsIEgpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cbiAgICBmb3IgKGxldCB5ID0gc3RlcDsgeSA8IEg7IHkgKz0gc3RlcCkge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbygwLCB5KTtcbiAgICAgIGN0eC5saW5lVG8oVywgeSk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuXG4gICAgLy8gU2VwaWEgZHJhZnRpbmcgYm9yZGVyXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoOTIsIDYwLCAyOCwgMC41NSknO1xuICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgIGN0eC5zdHJva2VSZWN0KDEwLCAxMCwgVyAtIDIwLCBIIC0gMjApO1xuXG4gICAgaWYgKHRoaXMuYWN0aXZlRGVmLnB1enpsZUtpbmQgPT09ICdwZXJzcGVjdGl2ZScpIHtcbiAgICAgIHRoaXMuZHJhd1BlcnNwZWN0aXZlQmx1ZXByaW50KFcsIEgpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmRyYXdEb21lQmx1ZXByaW50KFcsIEgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1BlcnNwZWN0aXZlQmx1ZXByaW50KFc6IG51bWJlciwgSDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgdHZ4ID0gdGhpcy50YXJnZXRWUFggKiBXO1xuICAgIGNvbnN0IHR2eSA9IHRoaXMudGFyZ2V0SG9yaXpvblkgKiBIO1xuICAgIGNvbnN0IGx4ID0gMC4xNCAqIFc7XG4gICAgY29uc3QgcnggPSAwLjg2ICogVztcbiAgICBjb25zdCB0bHkgPSB0aGlzLnRhcmdldExlZnRZICogSDtcbiAgICBjb25zdCB0cnlZID0gdGhpcy50YXJnZXRSaWdodFkgKiBIO1xuXG4gICAgLy8gRHJhdyBhcmNoaXRlY3R1cmFsIHJlY2VkaW5nIEZsb3JlbnRpbmUgY29sb25uYWRlICYgdHJhdmVydGluZSBmbG9vciBpbiBzZXBpYSBpbmtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg3MiwgNDYsIDI0LCAwLjcyKSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDI7XG5cbiAgICAvLyBGbG9vciBwZXJzcGVjdGl2ZSB0aWxlcyBjb252ZXJnaW5nIG9uIHRydWUgdGFyZ2V0IFZQXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPD0gNjsgaSsrKSB7XG4gICAgICBjb25zdCBmeCA9IFcgKiAoMC4wOCArIChpIC8gNikgKiAwLjg0KTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oZngsIEggKiAwLjk0KTtcbiAgICAgIGN0eC5saW5lVG8odHZ4ICsgKGZ4IC0gdHZ4KSAqIDAuMjUsIHR2eSArIChIICogMC45NCAtIHR2eSkgKiAwLjI1KTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG4gICAgLy8gSG9yaXpvbnRhbCBmbG9vciBjb3Vyc2VzXG4gICAgZm9yIChsZXQgcm93ID0gMTsgcm93IDw9IDQ7IHJvdysrKSB7XG4gICAgICBjb25zdCB0ID0gcm93IC8gNTtcbiAgICAgIGNvbnN0IHkgPSB0dnkgKyAoSCAqIDAuOTQgLSB0dnkpICogKDAuMjggKyB0ICogMC43Mik7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHgubW92ZVRvKFcgKiAwLjA4LCB5KTtcbiAgICAgIGN0eC5saW5lVG8oVyAqIDAuOTIsIHkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgIH1cblxuICAgIC8vIExlZnQgYW5kIHJpZ2h0IHJlY2VkaW5nIGNvbG9ubmFkZSBwaWxsYXJzICYgYXJjaGVzXG4gICAgY29uc3QgZHJhd0FyY2FkZVNpZGUgPSAoc3RhcnRYOiBudW1iZXIsIHRvcFk6IG51bWJlciwgZGlyOiBudW1iZXIpID0+IHtcbiAgICAgIGNvbnN0IGJhc2VCb3R0b20gPSBIICogMC44ODtcbiAgICAgIC8vIFRvcCBjb3JuaWNlIGxpbmUgKHRhcmdldCBndWlkZSlcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDExMCwgNjgsIDMyLCAwLjg1KSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMi41O1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyhzdGFydFgsIHRvcFkpO1xuICAgICAgY3R4LmxpbmVUbyh0dnggKyAoc3RhcnRYIC0gdHZ4KSAqIDAuMjIsIHR2eSArICh0b3BZIC0gdHZ5KSAqIDAuMjIpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICAvLyBQaWxsYXJzIGF0IHJlY2VkaW5nIGRlcHRoc1xuICAgICAgWzAuMCwgMC4yNCwgMC40NiwgMC42NF0uZm9yRWFjaCgoZGVwdGgpID0+IHtcbiAgICAgICAgY29uc3QgcHggPSBzdGFydFggKyAodHZ4IC0gc3RhcnRYKSAqIGRlcHRoO1xuICAgICAgICBjb25zdCBweVRvcCA9IHRvcFkgKyAodHZ5IC0gdG9wWSkgKiBkZXB0aDtcbiAgICAgICAgY29uc3QgcHlCb3QgPSBiYXNlQm90dG9tICsgKHR2eSAtIGJhc2VCb3R0b20pICogZGVwdGg7XG4gICAgICAgIGNvbnN0IGNvbFcgPSBNYXRoLm1heCg1LCAxNiAqICgxIC0gZGVwdGggKiAwLjcyKSk7XG4gICAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgxODYsIDE1MiwgMTA4LCAwLjQ1KSc7XG4gICAgICAgIGN0eC5maWxsUmVjdChweCAtIGNvbFcgLyAyLCBweVRvcCwgY29sVywgcHlCb3QgLSBweVRvcCk7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDcyLCA0NiwgMjQsIDAuODUpJztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuNjtcbiAgICAgICAgY3R4LnN0cm9rZVJlY3QocHggLSBjb2xXIC8gMiwgcHlUb3AsIGNvbFcsIHB5Qm90IC0gcHlUb3ApO1xuICAgICAgfSk7XG5cbiAgICAgIC8vIFRhcmdldCBjb3JuaWNlIGFuY2hvciByaW5nIChzdWJ0bGUgaW5rIG1hcmspXG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSB0aGlzLnNob3dIaW50ID8gJyMyZjdhMmMnIDogJ3JnYmEoMTQwLCA4MiwgMzQsIDAuNDUpJztcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNCwgNF0pO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyhzdGFydFggKyBkaXIgKiAwLCB0b3BZLCAxMywgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LnNldExpbmVEYXNoKFtdKTtcbiAgICB9O1xuXG4gICAgZHJhd0FyY2FkZVNpZGUobHgsIHRseSwgMSk7XG4gICAgZHJhd0FyY2FkZVNpZGUocngsIHRyeVksIC0xKTtcblxuICAgIC8vIE9wdGlvbmFsIFNjaG9sYXIgSGludCBnaG9zdCBjcm9zc2hhaXJzXG4gICAgaWYgKHRoaXMuc2hvd0hpbnQpIHtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDQ3LCAxMjIsIDQ0LCAwLjY1KSc7XG4gICAgICBjdHguc2V0TGluZURhc2goWzYsIDVdKTtcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbygyMCwgdHZ5KTtcbiAgICAgIGN0eC5saW5lVG8oVyAtIDIwLCB0dnkpO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyh0dngsIHR2eSwgMTYsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbXSk7XG4gICAgfVxuXG4gICAgLy8gUGxheWVyJ3MgSG9yaXpvbiBMaW5lXG4gICAgY29uc3QgaHkgPSB0aGlzLmhvcml6b25ZICogSDtcbiAgICBjb25zdCB2eCA9IHRoaXMudnBYICogVztcbiAgICBjb25zdCBwbHkgPSB0aGlzLmxlZnRSYXlZICogSDtcbiAgICBjb25zdCBwcnkgPSB0aGlzLnJpZ2h0UmF5WSAqIEg7XG5cbiAgICBjdHguc3Ryb2tlU3R5bGUgPSB0aGlzLmxvY2tlZEZsYWdzLmhvcml6b24gPyAnIzNiN2EyYycgOiAnI2I4NGIyYSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDIuNTtcbiAgICBjdHguc2V0TGluZURhc2goWzEwLCA2XSk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oMTgsIGh5KTtcbiAgICBjdHgubGluZVRvKFcgLSAxOCwgaHkpO1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHguc2V0TGluZURhc2goW10pO1xuXG4gICAgLy8gUGxheWVyJ3MgT3J0aG9nb25hbCBQZXJzcGVjdGl2ZSBSYXlzIGZyb20gTGVmdC9SaWdodCBDb3JuaWNlcyB0byBWUFxuICAgIGN0eC5zdHJva2VTdHlsZSA9IHRoaXMubG9ja2VkRmxhZ3MucmF5cyAmJiB0aGlzLmxvY2tlZEZsYWdzLnZwID8gJyMzYjdhMmMnIDogJyNjOTg2MWMnO1xuICAgIGN0eC5saW5lV2lkdGggPSAzO1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKGx4LCBwbHkpO1xuICAgIGN0eC5saW5lVG8odngsIGh5KTtcbiAgICBjdHgubGluZVRvKHJ4LCBwcnkpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIERyYXcgaW50ZXJhY3RpdmUgYnJhc3MgaGFuZGxlc1xuICAgIGNvbnN0IGRyYXdIYW5kbGUgPSAoeDogbnVtYmVyLCB5OiBudW1iZXIsIGxhYmVsOiBzdHJpbmcsIGxvY2tlZDogYm9vbGVhbikgPT4ge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9IGxvY2tlZCA/ICcjNGE4YTM2JyA6ICcjYzk1NjMzJztcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoeCwgeSwgMTMsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2ZmZjZlMCc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMi41O1xuICAgICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gJyMyYjE5MGQnO1xuICAgICAgY3R4LmZvbnQgPSBgNzAwICR7TWF0aC5tYXgoMTIsIE1hdGgucm91bmQoVyAqIDAuMDE3KSl9cHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmYDtcbiAgICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICAgIGN0eC5maWxsVGV4dChsYWJlbCwgeCwgeSAtIDE4KTtcbiAgICB9O1xuXG4gICAgZHJhd0hhbmRsZSh2eCwgaHksICdWUCAvIEhvcml6b24nLCB0aGlzLmxvY2tlZEZsYWdzLnZwKTtcbiAgICBkcmF3SGFuZGxlKGx4LCBwbHksICdMZWZ0IENvcm5pY2UnLCBNYXRoLmFicyh0aGlzLmxlZnRSYXlZIC0gdGhpcy50YXJnZXRMZWZ0WSkgPD0gMC4wNTUpO1xuICAgIGRyYXdIYW5kbGUocngsIHByeSwgJ1JpZ2h0IENvcm5pY2UnLCBNYXRoLmFicyh0aGlzLnJpZ2h0UmF5WSAtIHRoaXMudGFyZ2V0UmlnaHRZKSA8PSAwLjA1NSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdEb21lQmx1ZXByaW50KFc6IG51bWJlciwgSDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgbSA9IHRoaXMuY29tcHV0ZURvbWVNZXRyaWNzKCk7XG4gICAgY29uc3QgY3ggPSBXICogMC41O1xuXG4gICAgLy8gRHJhdyBvY3RhZ29uYWwgZG9tZSBjcm9zcy1zZWN0aW9uIGluIHNlcGlhIGlua1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjNGEzMDE5JztcbiAgICBjdHgubGluZVdpZHRoID0gMztcblxuICAgIC8vIEJhc2UgZHJ1bSAmIHBpZXJzXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oVyAqIDAuMTYsIEggKiAwLjg4KTtcbiAgICBjdHgubGluZVRvKFcgKiAwLjE2LCBIICogMC41Nik7XG4gICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oVyAqIDAuMjQsIEggKiAwLjE0LCBjeCwgSCAqIDAuMTEpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKFcgKiAwLjc2LCBIICogMC4xNCwgVyAqIDAuODQsIEggKiAwLjU2KTtcbiAgICBjdHgubGluZVRvKFcgKiAwLjg0LCBIICogMC44OCk7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gSW5uZXIgc2hlbGxcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg3NCwgNDgsIDI1LCAwLjU1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oVyAqIDAuMjUsIEggKiAwLjg4KTtcbiAgICBjdHgubGluZVRvKFcgKiAwLjI1LCBIICogMC41OCk7XG4gICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oVyAqIDAuMzEsIEggKiAwLjI0LCBjeCwgSCAqIDAuMik7XG4gICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oVyAqIDAuNjksIEggKiAwLjI0LCBXICogMC43NSwgSCAqIDAuNTgpO1xuICAgIGN0eC5saW5lVG8oVyAqIDAuNzUsIEggKiAwLjg4KTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBMYW50ZXJuIGF0b3AgY3Vwb2xhXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyM0YTMwMTknO1xuICAgIGN0eC5zdHJva2VSZWN0KGN4IC0gVyAqIDAuMDM1LCBIICogMC4wNCwgVyAqIDAuMDcsIEggKiAwLjA3KTtcblxuICAgIC8vIE91dHdhcmQgdGhydXN0IHN0cmVzcyBhcnJvd3NcbiAgICBjb25zdCB0aHJ1c3RDb2xvciA9IG0udGhydXN0ID4gMjAgPyAnI2I4MmIyYicgOiAnIzRhOGEzNic7XG4gICAgY29uc3QgYXJyb3dMZW4gPSBNYXRoLm1heCgxOCwgTWF0aC5taW4oNzIsIG0udGhydXN0ICogMC44NSkpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IHRocnVzdENvbG9yO1xuICAgIGN0eC5maWxsU3R5bGUgPSB0aHJ1c3RDb2xvcjtcbiAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICBbXG4gICAgICB7IHg6IFcgKiAwLjIzLCB5OiBIICogMC41MywgZGlyOiAtMSB9LFxuICAgICAgeyB4OiBXICogMC43NywgeTogSCAqIDAuNTMsIGRpcjogMSB9LFxuICAgIF0uZm9yRWFjaCgoeyB4LCB5LCBkaXIgfSkgPT4ge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4Lm1vdmVUbyh4LCB5KTtcbiAgICAgIGN0eC5saW5lVG8oeCArIGRpciAqIGFycm93TGVuLCB5KTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oeCArIGRpciAqIGFycm93TGVuLCB5KTtcbiAgICAgIGN0eC5saW5lVG8oeCArIGRpciAqIChhcnJvd0xlbiAtIDEwKSwgeSAtIDYpO1xuICAgICAgY3R4LmxpbmVUbyh4ICsgZGlyICogKGFycm93TGVuIC0gMTApLCB5ICsgNik7XG4gICAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgICBjdHguZmlsbCgpO1xuICAgIH0pO1xuXG4gICAgLy8gSGludCB0ZXh0IG9uIGJsdWVwcmludCBpZiByZXF1ZXN0ZWRcbiAgICBpZiAodGhpcy5zaG93SGludCkge1xuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjMmQ2YTI3JztcbiAgICAgIGN0eC5mb250ID0gYDcwMCAke01hdGgubWF4KDEzLCBNYXRoLnJvdW5kKFcgKiAwLjAxOCkpfXB4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZmA7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHguZmlsbFRleHQoJ1RpcDogSGVycmluZ2JvbmUgUmlicyBhdCBDcm93biBcdTAwQjcgSXJvbiBDaGFpbnMgYXQgRHJ1bSBcdTAwQjcgTWFyYmxlIEJ1dHRyZXNzZXMgYXQgQmFzZScsIGN4LCBIICogMC45NCk7XG4gICAgfVxuXG4gICAgLy8gRHJhdyA2IGludGVyYWN0aXZlIHN0cnVjdHVyYWwgc2xvdHNcbiAgICB0aGlzLmRvbWVTbG90Q29vcmRzLmZvckVhY2goKHNjLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHN4ID0gc2MueCAqIFc7XG4gICAgICBjb25zdCBzeSA9IHNjLnkgKiBIO1xuICAgICAgY29uc3QgcGxhY2VkID0gdGhpcy5kb21lU2xvdHNbaWR4XTtcbiAgICAgIGNvbnN0IHNwZWMgPSBwbGFjZWQgPyBET01FX1BBUlRTW3BsYWNlZF0gOiBudWxsO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gc3BlYyA/IHNwZWMuY29sb3IgOiAncmdiYSgyNTUsIDI0OCwgMjMwLCAwLjg1KSc7XG4gICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICBjdHguYXJjKHN4LCBzeSwgMjIsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBzcGVjID8gJyNmZmY1ZGMnIDogJyM3ZDU2MmQnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDIuNTtcbiAgICAgIGN0eC5zdHJva2UoKTtcblxuICAgICAgY3R4LmZpbGxTdHlsZSA9IHNwZWMgPyAnI2ZmZjhlYScgOiAnIzVhNDAyYyc7XG4gICAgICBjdHguZm9udCA9IGA3MDAgJHtNYXRoLm1heCgxMSwgTWF0aC5yb3VuZChXICogMC4wMTUpKX1weCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWZgO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgY29uc3Qgc2hvcnRDb2RlID0gc3BlYyA/IChzcGVjLmlkID09PSAncmliJyA/ICdSSUInIDogc3BlYy5pZCA9PT0gJ2NoYWluJyA/ICdDSE4nIDogJ0JUUicpIDogJysnO1xuICAgICAgY3R4LmZpbGxUZXh0KHNob3J0Q29kZSwgc3gsIHN5KTtcblxuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdhbHBoYWJldGljJztcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzJjMWUxNCc7XG4gICAgICBjdHguZm9udCA9IGA3MDAgJHtNYXRoLm1heCgxMSwgTWF0aC5yb3VuZChXICogMC4wMTQpKX1weCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWZgO1xuICAgICAgY3R4LmZpbGxUZXh0KHNjLnpvbmUsIHN4LCBzeSArIDM2KTtcbiAgICB9KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEZsb3JlbmNlQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IENPTU1JU1NJT05TLCBXT1JLU0hPUF9PUkRFUiB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgeyBCbHVlcHJpbnRQdXp6bGVDb250cm9sbGVyIH0gZnJvbSAnLi9wdXp6bGVzJztcbmltcG9ydCB7IEdhbWVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IENvbW1pc3Npb25EZWYsIEdhbWVTdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgVUlNYW5hZ2VyIHtcbiAgcHJpdmF0ZSBzaW06IEdhbWVTaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvOiBGbG9yZW5jZUF1ZGlvO1xuICBwdWJsaWMgcHV6emxlOiBCbHVlcHJpbnRQdXp6bGVDb250cm9sbGVyO1xuXG4gIHByaXZhdGUgaHVkRmxvcmlucyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZmxvcmlucycpITtcbiAgcHJpdmF0ZSBodWRQcmVzdGlnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcHJlc3RpZ2UnKSE7XG4gIHByaXZhdGUgaHVkU2Nob2xhcnNoaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjaG9sYXJzaGlwJykhO1xuICBwcml2YXRlIGh1ZFF1YXJ0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXF1YXJ0ZXInKSE7XG4gIHByaXZhdGUgb2JqZWN0aXZlU3RyaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2JqZWN0aXZlLXN0cmlwJykhO1xuICBwcml2YXRlIHRvYXN0QXJlYSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1hcmVhJykhO1xuXG4gIHByaXZhdGUgYnRuQ29tbWlzc2lvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbW1pc3Npb25zJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTG9hbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbG9hbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk5leHRRdWFydGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LXF1YXJ0ZXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5IZWxwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgZHJhd2VyRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd29ya3Nob3AtZHJhd2VyJykhO1xuICBwcml2YXRlIHF1aWNrRG9ja0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3F1aWNrLWRvY2snKSE7XG5cbiAgcHJpdmF0ZSBtb2RhbFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXRpdGxlJykhO1xuICBwcml2YXRlIG1vZGFsQ29tbWlzc2lvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtY29tbWlzc2lvbnMnKSE7XG4gIHByaXZhdGUgY29tbWlzc2lvbnNMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbW1pc3Npb25zLWxpc3QnKSE7XG4gIHByaXZhdGUgbW9kYWxQdXp6bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtcHV6emxlJykhO1xuICBwcml2YXRlIHB1enpsZVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3B1enpsZS10aXRsZScpITtcbiAgcHJpdmF0ZSBwdXp6bGVJbnN0cnVjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLWluc3RydWN0aW9ucycpITtcbiAgcHJpdmF0ZSBtb2RhbEV2ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWV2ZW50JykhO1xuICBwcml2YXRlIGV2ZW50VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZXZlbnRTdWJ0aXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1zdWJ0aXRsZScpITtcbiAgcHJpdmF0ZSBldmVudEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtYm9keScpITtcbiAgcHJpdmF0ZSBldmVudEFjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtYWN0aW9ucycpITtcbiAgcHJpdmF0ZSBidG5FdmVudENsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1ldmVudC1jbG9zZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgbW9kYWxFbmRnYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLWVuZGdhbWUnKSE7XG4gIHByaXZhdGUgZW5kZ2FtZUNyZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGdhbWUtY3Jlc3QnKSE7XG4gIHByaXZhdGUgZW5kZ2FtZVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGdhbWUtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kZ2FtZURlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kZ2FtZS1kZXNjJykhO1xuICBwcml2YXRlIGVuZGdhbWVTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmRnYW1lLXN0YXRzJykhO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogR2FtZVNpbXVsYXRpb24sIGF1ZGlvOiBGbG9yZW5jZUF1ZGlvKSB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5wdXp6bGUgPSBuZXcgQmx1ZXByaW50UHV6emxlQ29udHJvbGxlcihcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwdXp6bGUtY2FudmFzJykgYXMgSFRNTENhbnZhc0VsZW1lbnQsXG4gICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHV6emxlLWdhdWdlcycpISxcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwdXp6bGUtcGFsZXR0ZScpISxcbiAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcHV6emxlLXZlcmlmeScpIGFzIEhUTUxCdXR0b25FbGVtZW50LFxuICAgICAgKGNvbW1pc3Npb25JZCkgPT4ge1xuICAgICAgICB0aGlzLm1vZGFsUHV6emxlLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgICB0aGlzLnNpbS5jb21wbGV0ZUNvbW1pc3Npb24oY29tbWlzc2lvbklkKTtcbiAgICAgIH0sXG4gICAgICAoc2Z4KSA9PiB0aGlzLnBsYXlTZngoc2Z4KVxuICAgICk7XG5cbiAgICB0aGlzLmJpbmRDb250cm9scygpO1xuICAgIHRoaXMuYmluZFNpbUV2ZW50cygpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheVNmeChuYW1lOiAnY29pbicgfCAncGFyY2htZW50JyB8ICdjaGlzZWwnIHwgJ3NuYXAnIHwgJ2ZhbmZhcmUnIHwgJ3dhcm5pbmcnIHwgJ2JlbGwnKTogdm9pZCB7XG4gICAgc3dpdGNoIChuYW1lKSB7XG4gICAgICBjYXNlICdjb2luJzpcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5Q29pbigpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3BhcmNobWVudCc6XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVBhcmNobWVudCgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2NoaXNlbCc6XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUNoaXNlbCgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3NuYXAnOlxuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTbmFwKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnZmFuZmFyZSc6XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheUZhbmZhcmUoKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICd3YXJuaW5nJzpcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5V2FybmluZygpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2JlbGwnOlxuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCZWxsKCk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZENvbnRyb2xzKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydC1nYW1lJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgc3RhcnRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IHBsYXlBZ2FpbkJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGxheS1hZ2FpbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHBsYXlBZ2FpbkJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMubW9kYWxFbmRnYW1lLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbW1pc3Npb25zLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5vcGVuQ29tbWlzc2lvbnNNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Mb2FuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5vcGVuTG9hbk1vZGFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk5leHRRdWFydGVyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uYWR2YW5jZVF1YXJ0ZXIoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMub3BlbkhlbHBNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1MjcxNVx1MjY2QScgOiAnXHUyNjZBJztcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoJ1tkYXRhLWNsb3NlLW1vZGFsXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZCA9IGJ0bi5nZXRBdHRyaWJ1dGUoJ2RhdGEtY2xvc2UtbW9kYWwnKTtcbiAgICAgICAgaWYgKGlkKSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk/LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLXB1enpsZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMubW9kYWxQdXp6bGUuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wdXp6bGUtaGludCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMucHV6emxlLnRyaWdnZXJIaW50KCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wdXp6bGUtdmVyaWZ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5wdXp6bGUudmVyaWZ5QW5kQ29tcGxldGUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRXZlbnRDbG9zZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5zaW0uc3RhdGUucGVuZGluZ0V2ZW50KSB7XG4gICAgICAgIHRoaXMubW9kYWxFdmVudC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMubW9kYWxQdXp6bGUuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgICB0aGlzLnB1enpsZS5yZW5kZXIoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZFNpbUV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5vbignY2hhbmdlJywgKHN0YXRlKSA9PiB0aGlzLnJlbmRlcihzdGF0ZSkpO1xuICAgIHRoaXMuc2ltLm9uKCdzZngnLCAobmFtZSkgPT4gdGhpcy5wbGF5U2Z4KG5hbWUpKTtcbiAgICB0aGlzLnNpbS5vbigndG9hc3QnLCAobXNnKSA9PiB0aGlzLnNob3dUb2FzdChtc2cpKTtcbiAgICB0aGlzLnNpbS5vbignZXZlbnRNb2RhbCcsICgpID0+IHRoaXMuc2hvd1BlbmRpbmdFdmVudE1vZGFsKCkpO1xuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgZWwuY2xhc3NOYW1lID0gJ3RvYXN0JztcbiAgICBlbC50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLnRvYXN0QXJlYS5hcHBlbmRDaGlsZChlbCk7XG4gICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgZWwucmVtb3ZlKCk7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwdWJsaWMgb3BlbkNvbW1pc3Npb25zTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5UGFyY2htZW50KCk7XG4gICAgdGhpcy5yZW5kZXJDb21taXNzaW9uc0xpc3QoKTtcbiAgICB0aGlzLm1vZGFsQ29tbWlzc2lvbnMuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgb3BlblB1enpsZU1vZGFsKGNvbW1pc3Npb25JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gQ09NTUlTU0lPTlMuZmluZCgoYykgPT4gYy5pZCA9PT0gY29tbWlzc2lvbklkKTtcbiAgICBpZiAoIWRlZikgcmV0dXJuO1xuICAgIHRoaXMubW9kYWxDb21taXNzaW9ucy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnB1enpsZVRpdGxlLnRleHRDb250ZW50ID0gYCR7ZGVmLnRpdGxlfSBcdTIwMTQgJHtkZWYuc3VidGl0bGV9YDtcbiAgICB0aGlzLnB1enpsZUluc3RydWN0aW9ucy50ZXh0Q29udGVudCA9XG4gICAgICBkZWYucHV6emxlS2luZCA9PT0gJ3BlcnNwZWN0aXZlJ1xuICAgICAgICA/ICdEcmFnIHRoZSBIb3Jpem9uLCBWYW5pc2hpbmcgUG9pbnQgKFZQKSwgYW5kIExlZnQvUmlnaHQgQ29ybmljZSByYXlzIHNvIGFsbCBvcnRob2dvbmFsIGxpbmVzIGNvbnZlcmdlIGFjY3VyYXRlbHkuJ1xuICAgICAgICA6ICdTZWxlY3Qgc3RydWN0dXJhbCBwaWVjZXMgYmVsb3cgYW5kIHRhcCB0aGUgNiBibHVlcHJpbnQgc2xvdHMgdG8gc3RhYmlsaXplIHRoZSBkb21lIHdoaWxlIGtlZXBpbmcgb3V0d2FyZCB0aHJ1c3QgXHUyMjY0IDIwJSBhbmQgd2VpZ2h0IHdpdGhpbiBsb2FkIGxpbWl0cy4nO1xuICAgIHRoaXMubW9kYWxQdXp6bGUuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKCgpID0+IHtcbiAgICAgIHRoaXMucHV6emxlLm9wZW4oZGVmKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgb3BlbkxvYW5Nb2RhbCgpOiB2b2lkIHtcbiAgICBjb25zdCBsb2FuID0gdGhpcy5zaW0uc3RhdGUubG9hbjtcbiAgICB0aGlzLmV2ZW50VGl0bGUudGV4dENvbnRlbnQgPSAnTG9tYmFyZCBCYW5raW5nIFN5bmRpY2F0ZSc7XG4gICAgdGhpcy5ldmVudFN1YnRpdGxlLnRleHRDb250ZW50ID0gJ0VtZXJnZW5jeSBDcmVkaXQgJiBSZXBheW1lbnQgTGVkZ2VyJztcbiAgICB0aGlzLmJ0bkV2ZW50Q2xvc2Uuc3R5bGUuZGlzcGxheSA9ICcnO1xuICAgIHRoaXMuZXZlbnRBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuXG4gICAgaWYgKGxvYW4uYWN0aXZlKSB7XG4gICAgICB0aGlzLmV2ZW50Qm9keS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxwPllvdSBjdXJyZW50bHkgb3dlIDxzdHJvbmc+JHtsb2FuLnJlcGF5bWVudEFtb3VudH0gRmxvcmluczwvc3Ryb25nPiB0byB0aGUgc3luZGljYXRlLCBkdWUgaW4gPHN0cm9uZz4ke2xvYW4ucXVhcnRlcnNMZWZ0fSBxdWFydGVyKHMpPC9zdHJvbmc+LjwvcD5cbiAgICAgICAgPHA+RmFpbGluZyB0byByZXBheSBiZWZvcmUgdGhlIGRlYWRsaW5lIHRyaWdnZXJzIGltbWVkaWF0ZSA8c3Ryb25nPkZvcmVjbG9zdXJlPC9zdHJvbmc+LjwvcD5cbiAgICAgIGA7XG4gICAgICBjb25zdCByZXBheUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgcmVwYXlCdG4uY2xhc3NOYW1lID0gJ2J0biBidG4tcHJpbWFyeSc7XG4gICAgICByZXBheUJ0bi50ZXh0Q29udGVudCA9IGBSZXBheSAke2xvYW4ucmVwYXltZW50QW1vdW50fSBGbGA7XG4gICAgICByZXBheUJ0bi5kaXNhYmxlZCA9IHRoaXMuc2ltLnN0YXRlLmZsb3JpbnMgPCBsb2FuLnJlcGF5bWVudEFtb3VudDtcbiAgICAgIHJlcGF5QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5yZXBheUxvYW4oKTtcbiAgICAgICAgdGhpcy5tb2RhbEV2ZW50LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmV2ZW50QWN0aW9ucy5hcHBlbmRDaGlsZChyZXBheUJ0bik7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZXZlbnRCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPHA+TmVlZCB1cmdlbnQgY2FwaXRhbCB0byBmdW5kIHdvcmtzaG9wcyBvciBjb3VudGVyIEhvdXNlIEZlcnJhbnRpPzwvcD5cbiAgICAgICAgPHA+Qm9ycm93IDxzdHJvbmc+KzIwMCBGbG9yaW5zPC9zdHJvbmc+IGltbWVkaWF0ZWx5LiBZb3UgbXVzdCByZXBheSA8c3Ryb25nPjI2MCBGbG9yaW5zPC9zdHJvbmc+ICgzMCUgaW50ZXJlc3QpIHdpdGhpbiA8c3Ryb25nPjMgcXVhcnRlcnM8L3N0cm9uZz4gb3IgZmFjZSBmb3JlY2xvc3VyZS48L3A+XG4gICAgICBgO1xuICAgICAgY29uc3QgYm9ycm93QnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBib3Jyb3dCdG4uY2xhc3NOYW1lID0gJ2J0biBidG4tZGFuZ2VyJztcbiAgICAgIGJvcnJvd0J0bi50ZXh0Q29udGVudCA9ICdCb3Jyb3cgKzIwMCBGbG9yaW5zJztcbiAgICAgIGJvcnJvd0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0udGFrZUVtZXJnZW5jeUxvYW4oKTtcbiAgICAgICAgdGhpcy5tb2RhbEV2ZW50LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmV2ZW50QWN0aW9ucy5hcHBlbmRDaGlsZChib3Jyb3dCdG4pO1xuICAgIH1cblxuICAgIGNvbnN0IGNhbmNlbEJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGNhbmNlbEJ0bi5jbGFzc05hbWUgPSAnYnRuJztcbiAgICBjYW5jZWxCdG4udGV4dENvbnRlbnQgPSAnQ2xvc2UnO1xuICAgIGNhbmNlbEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMubW9kYWxFdmVudC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKSk7XG4gICAgdGhpcy5ldmVudEFjdGlvbnMuYXBwZW5kQ2hpbGQoY2FuY2VsQnRuKTtcbiAgICB0aGlzLm1vZGFsRXZlbnQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5IZWxwTW9kYWwoKTogdm9pZCB7XG4gICAgdGhpcy5ldmVudFRpdGxlLnRleHRDb250ZW50ID0gJ1BhdHJvblx1MjAxOXMgSGFuZGJvb2snO1xuICAgIHRoaXMuZXZlbnRTdWJ0aXRsZS50ZXh0Q29udGVudCA9ICdIb3cgdG8gVHJpdW1waCBpbiBSZW5haXNzYW5jZSBGbG9yZW5jZSc7XG4gICAgdGhpcy5idG5FdmVudENsb3NlLnN0eWxlLmRpc3BsYXkgPSAnJztcbiAgICB0aGlzLmV2ZW50Qm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8dWwgc3R5bGU9XCJtYXJnaW46MDtwYWRkaW5nLWxlZnQ6MThweDtkaXNwbGF5OmZsZXg7ZmxleC1kaXJlY3Rpb246Y29sdW1uO2dhcDo2cHg7XCI+XG4gICAgICAgIDxsaT48c3Ryb25nPkdvYWw6PC9zdHJvbmc+IENvbXBsZXRlIHRoZSA8ZW0+R3JhbmQgQ2F0aGVkcmFsIEN1cG9sYTwvZW0+IGFuZCByZWFjaCA8c3Ryb25nPjEwMCBDaXZpYyBQcmVzdGlnZTwvc3Ryb25nPiB3aXRoaW4gMTIgUXVhcnRlcnMgd2l0aG91dCBnb2luZyBiYW5rcnVwdC48L2xpPlxuICAgICAgICA8bGk+PHN0cm9uZz5Xb3Jrc2hvcHM6PC9zdHJvbmc+IENsaWNrIGFueSBjb3VydHlhcmQgcGF2aWxpb24gKG9yIGJvdHRvbSBwaWxsKSB0byBGdW5kLCBCb29zdCAoKzUwIEZsKSwgb3IgVXBncmFkZSBpdC48L2xpPlxuICAgICAgICA8bGk+PHN0cm9uZz5Db21taXNzaW9ucyAmYW1wOyBQdXp6bGVzOjwvc3Ryb25nPiBPbmNlIGEgY29tbWlzc2lvbiByZWFjaGVzIDEwMCUsIG9wZW4gPGVtPkNvbW1pc3Npb25zPC9lbT4gKG9yIGNsaWNrIHRoZSBjZW50cmFsIG1hcmJsZSBwbGludGgpIHRvIHNvbHZlIGl0cyBoYW5kcy1vbiBQZXJzcGVjdGl2ZSBvciBEb21lIGJsdWVwcmludCE8L2xpPlxuICAgICAgICA8bGk+PHN0cm9uZz5TY2hvbGFycyAmYW1wOyBSaXZhbHM6PC9zdHJvbmc+IFJpc2luZyBQcmVzdGlnZSBicmluZ3MgU2Nob2xhciBXYWdlIERlbWFuZHMgYW5kIEhvdXNlIEZlcnJhbnRpIGJ1eW91dHMuIFVzZSBFbWVyZ2VuY3kgTG9hbnMgd2lzZWx5ITwvbGk+XG4gICAgICA8L3VsPlxuICAgIGA7XG4gICAgdGhpcy5ldmVudEFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG4gICAgY29uc3Qgb2sgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBvay5jbGFzc05hbWUgPSAnYnRuIGJ0bi1wcmltYXJ5JztcbiAgICBvay50ZXh0Q29udGVudCA9ICdVbmRlcnN0b29kJztcbiAgICBvay5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMubW9kYWxFdmVudC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKSk7XG4gICAgdGhpcy5ldmVudEFjdGlvbnMuYXBwZW5kQ2hpbGQob2spO1xuICAgIHRoaXMubW9kYWxFdmVudC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc2hvd1BlbmRpbmdFdmVudE1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IGV2ID0gdGhpcy5zaW0uc3RhdGUucGVuZGluZ0V2ZW50O1xuICAgIGlmICghZXYpIHJldHVybjtcbiAgICB0aGlzLmJ0bkV2ZW50Q2xvc2Uuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB0aGlzLmV2ZW50QWN0aW9ucy5pbm5lckhUTUwgPSAnJztcblxuICAgIGlmIChldi50eXBlID09PSAncml2YWxfYmlkJykge1xuICAgICAgY29uc3Qgd3MgPSB0aGlzLnNpbS5zdGF0ZS53b3Jrc2hvcHNbZXYud29ya3Nob3BJZF07XG4gICAgICB0aGlzLmV2ZW50VGl0bGUudGV4dENvbnRlbnQgPSAnSG91c2UgRmVycmFudGkgQnV5b3V0IEF0dGVtcHQhJztcbiAgICAgIHRoaXMuZXZlbnRTdWJ0aXRsZS50ZXh0Q29udGVudCA9IGBSaXZhbCBCYW5raW5nIEhvdXNlIFRhcmdldHMgJHt3cy5uYW1lfWA7XG4gICAgICB0aGlzLmV2ZW50Qm9keS5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxwPkVudm95cyBmcm9tIDxzdHJvbmc+SG91c2UgRmVycmFudGk8L3N0cm9uZz4gaGF2ZSBvZmZlcmVkIGRvdWJsZSB3YWdlcyB0byBwb2FjaCB5b3VyIDxzdHJvbmc+JHt3cy5uYW1lfTwvc3Ryb25nPiBjb250cmFjdCAoJHt3cy5zY2hvbGFyLm5hbWV9KS48L3A+XG4gICAgICAgIDxwPkhvdyB3aWxsIHlvdXIgYmFua2luZyBob3VzZSByZXNwb25kPzwvcD5cbiAgICAgIGA7XG5cbiAgICAgIGNvbnN0IGJDb3VudGVyID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBiQ291bnRlci5jbGFzc05hbWUgPSAnYnRuIGJ0bi1wcmltYXJ5JztcbiAgICAgIGJDb3VudGVyLnRleHRDb250ZW50ID0gYENvdW50ZXItQmlkICgtJHtldi5jb3VudGVyQ29zdH0gRmwsICs4IFBycylgO1xuICAgICAgYkNvdW50ZXIuZGlzYWJsZWQgPSB0aGlzLnNpbS5zdGF0ZS5mbG9yaW5zIDwgZXYuY291bnRlckNvc3Q7XG4gICAgICBiQ291bnRlci5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0ucmVzb2x2ZVJpdmFsQmlkKCdjb3VudGVyJyk7XG4gICAgICAgIHRoaXMubW9kYWxFdmVudC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBiUHJlcyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYlByZXMuY2xhc3NOYW1lID0gJ2J0biBidG4tZ29sZCc7XG4gICAgICBiUHJlcy50ZXh0Q29udGVudCA9IGBHdWlsZCBJbmZsdWVuY2UgKC0ke2V2LnByZXN0aWdlQ29zdH0gUHJzKWA7XG4gICAgICBiUHJlcy5kaXNhYmxlZCA9IHRoaXMuc2ltLnN0YXRlLnByZXN0aWdlIDwgZXYucHJlc3RpZ2VDb3N0O1xuICAgICAgYlByZXMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnJlc29sdmVSaXZhbEJpZCgncHJlc3RpZ2UnKTtcbiAgICAgICAgdGhpcy5tb2RhbEV2ZW50LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IGJDb25jZWRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBiQ29uY2VkZS5jbGFzc05hbWUgPSAnYnRuJztcbiAgICAgIGJDb25jZWRlLnRleHRDb250ZW50ID0gJ0NvbmNlZGUgKFBvYWNoZWQgMiBRdHJzKSc7XG4gICAgICBiQ29uY2VkZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0ucmVzb2x2ZVJpdmFsQmlkKCdjb25jZWRlJyk7XG4gICAgICAgIHRoaXMubW9kYWxFdmVudC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLmV2ZW50QWN0aW9ucy5hcHBlbmQoYkNvbmNlZGUsIGJQcmVzLCBiQ291bnRlcik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHdzID0gdGhpcy5zaW0uc3RhdGUud29ya3Nob3BzW2V2LndvcmtzaG9wSWRdO1xuICAgICAgdGhpcy5ldmVudFRpdGxlLnRleHRDb250ZW50ID0gJ1NjaG9sYXIgU3RpcGVuZCBEZW1hbmQnO1xuICAgICAgdGhpcy5ldmVudFN1YnRpdGxlLnRleHRDb250ZW50ID0gYCR7ZXYuc2Nob2xhck5hbWV9IFx1MDBCNyAke3dzLm5hbWV9YDtcbiAgICAgIHRoaXMuZXZlbnRCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPHA+QXMgRmxvcmVuY2UncyBmYW1lIHNwcmVhZHMgYWNyb3NzIEl0YWx5LCA8c3Ryb25nPiR7ZXYuc2Nob2xhck5hbWV9PC9zdHJvbmc+IGhhcyByZWNlaXZlZCByaXZhbCBvZmZlcnMgZnJvbSBWZW5pY2UgYW5kIFJvbWUuPC9wPlxuICAgICAgICA8cD5UaGV5IHJlcXVlc3QgYSBwZXJtYW5lbnQgc3RpcGVuZCByYWlzZSBvZiA8c3Ryb25nPiske2V2LnJhaXNlQW1vdW50fSBGbG9yaW5zL3F1YXJ0ZXI8L3N0cm9uZz4uPC9wPlxuICAgICAgYDtcblxuICAgICAgY29uc3QgYkRlY2xpbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJEZWNsaW5lLmNsYXNzTmFtZSA9ICdidG4nO1xuICAgICAgYkRlY2xpbmUudGV4dENvbnRlbnQgPSAnRGVjbGluZSAoLU91dHB1dCknO1xuICAgICAgYkRlY2xpbmUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnJlc29sdmVXYWdlRGVtYW5kKGZhbHNlKTtcbiAgICAgICAgdGhpcy5tb2RhbEV2ZW50LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IGJHcmFudCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYkdyYW50LmNsYXNzTmFtZSA9ICdidG4gYnRuLXByaW1hcnknO1xuICAgICAgYkdyYW50LnRleHRDb250ZW50ID0gYEdyYW50ICske2V2LnJhaXNlQW1vdW50fSBGbC9xdHIgKCs0IFBycylgO1xuICAgICAgYkdyYW50LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5yZXNvbHZlV2FnZURlbWFuZCh0cnVlKTtcbiAgICAgICAgdGhpcy5tb2RhbEV2ZW50LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuZXZlbnRBY3Rpb25zLmFwcGVuZChiRGVjbGluZSwgYkdyYW50KTtcbiAgICB9XG5cbiAgICB0aGlzLm1vZGFsRXZlbnQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNvbW1pc3Npb25zTGlzdCgpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLnN0YXRlO1xuICAgIHRoaXMuY29tbWlzc2lvbnNMaXN0LmlubmVySFRNTCA9ICcnO1xuXG4gICAgZm9yIChjb25zdCBkZWYgb2YgQ09NTUlTU0lPTlMpIHtcbiAgICAgIGNvbnN0IGNzID0gc3QuY29tbWlzc2lvbnNbZGVmLmlkXTtcbiAgICAgIGNvbnN0IGlzQWN0aXZlID0gc3QuYWN0aXZlQ29tbWlzc2lvbklkID09PSBkZWYuaWQgJiYgIWNzLmNvbXBsZXRlZDtcbiAgICAgIGNvbnN0IGxvY2tlZCA9IHN0LnNjaG9sYXJzaGlwIDwgZGVmLnJlcXVpcmVkU2Nob2xhcnNoaXAgJiYgIWNzLmNvbXBsZXRlZDtcbiAgICAgIGNvbnN0IHJlYWR5ID0gIWNzLmNvbXBsZXRlZCAmJiBjcy5wcm9ncmVzcyA+PSAxMDAgJiYgIWxvY2tlZDtcblxuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgY29tbS1jYXJkICR7Y3MuY29tcGxldGVkID8gJ2RvbmUnIDogaXNBY3RpdmUgPyAnYWN0aXZlJyA6ICcnfWA7XG4gICAgICBjYXJkLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjZweDtcIj5cbiAgICAgICAgICA8aDMgY2xhc3M9XCJjb21tLW5hbWVcIj4ke2RlZi50aXRsZX08L2gzPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGFnICR7Y3MuY29tcGxldGVkID8gJ2Z1bmRlZCcgOiAnJ31cIj4ke2NzLmNvbXBsZXRlZCA/ICdDb21wbGV0ZWQnIDogYCR7Y3MucHJvZ3Jlc3N9JWB9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPHAgY2xhc3M9XCJjb21tLWRlc2NcIj4ke2RlZi5kZXNjcmlwdGlvbn08L3A+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTJweDtjb2xvcjojNWE0MDJjO1wiPlxuICAgICAgICAgIFdvcmtzaG9wczogPHN0cm9uZz4ke2RlZi5wcmltYXJ5V29ya3Nob3BzLm1hcCgodykgPT4gc3Qud29ya3Nob3BzW3ddLm5hbWUpLmpvaW4oJyArICcpfTwvc3Ryb25nPiBcdTAwQjdcbiAgICAgICAgICBNaW4gU2Nob2xhcnNoaXA6IDxzdHJvbmc+JHtkZWYucmVxdWlyZWRTY2hvbGFyc2hpcH08L3N0cm9uZz5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwcm9ncmVzcy10cmFja1wiPjxkaXYgY2xhc3M9XCJwcm9ncmVzcy1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke2NzLnByb2dyZXNzfSVcIj48L2Rpdj48L2Rpdj5cbiAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojNmU0MzE1O1wiPlxuICAgICAgICAgIFJld2FyZDogKyR7ZGVmLnJld2FyZEZsb3JpbnN9IEZsIFx1MDBCNyArJHtkZWYucmV3YXJkUHJlc3RpZ2V9IFByZXN0aWdlIFx1MDBCNyArJHtkZWYucmV3YXJkU2Nob2xhcnNoaXB9IFNjaG9sYXJzaGlwXG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3cuc3R5bGUuY3NzVGV4dCA9ICdkaXNwbGF5OmZsZXg7anVzdGlmeS1jb250ZW50OmZsZXgtZW5kO2dhcDo2cHg7bWFyZ2luLXRvcDo0cHg7JztcblxuICAgICAgaWYgKGNzLmNvbXBsZXRlZCkge1xuICAgICAgICByb3cuaW5uZXJIVE1MID0gYDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiMzNDVlMjI7XCI+XHUyNzEzIEluc3RhbGxlZCBpbiBGbG9yZW5jZTwvc3Bhbj5gO1xuICAgICAgfSBlbHNlIGlmIChyZWFkeSkge1xuICAgICAgICBjb25zdCBzb2x2ZUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBzb2x2ZUJ0bi5jbGFzc05hbWUgPSAnYnRuIGJ0bi1wcmltYXJ5IHB1bHNlLWJhZGdlJztcbiAgICAgICAgc29sdmVCdG4udGV4dENvbnRlbnQgPSAnU29sdmUgQmx1ZXByaW50IFB1enpsZSc7XG4gICAgICAgIHNvbHZlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5vcGVuUHV6emxlTW9kYWwoZGVmLmlkKSk7XG4gICAgICAgIHJvdy5hcHBlbmRDaGlsZChzb2x2ZUJ0bik7XG4gICAgICB9IGVsc2UgaWYgKGxvY2tlZCkge1xuICAgICAgICBjb25zdCBsb2NrQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICAgIGxvY2tCdG4uY2xhc3NOYW1lID0gJ2J0bic7XG4gICAgICAgIGxvY2tCdG4uZGlzYWJsZWQgPSB0cnVlO1xuICAgICAgICBsb2NrQnRuLnRleHRDb250ZW50ID0gYE5lZWQgJHtkZWYucmVxdWlyZWRTY2hvbGFyc2hpcH0gU2Nob2xhcnNoaXBgO1xuICAgICAgICByb3cuYXBwZW5kQ2hpbGQobG9ja0J0bik7XG4gICAgICB9IGVsc2UgaWYgKCFpc0FjdGl2ZSkge1xuICAgICAgICBjb25zdCBmb2N1c0J0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICBmb2N1c0J0bi5jbGFzc05hbWUgPSAnYnRuIGJ0bi1nb2xkJztcbiAgICAgICAgZm9jdXNCdG4udGV4dENvbnRlbnQgPSAnUHJpb3JpdGl6ZSBDb21taXNzaW9uJztcbiAgICAgICAgZm9jdXNCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zaW0uc2V0QWN0aXZlQ29tbWlzc2lvbihkZWYuaWQpO1xuICAgICAgICAgIHRoaXMucmVuZGVyQ29tbWlzc2lvbnNMaXN0KCk7XG4gICAgICAgIH0pO1xuICAgICAgICByb3cuYXBwZW5kQ2hpbGQoZm9jdXNCdG4pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcm93LmlubmVySFRNTCA9IGA8c3BhbiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojOWMzODFiO1wiPkFjdGl2ZSBcdTIwMTQgRnVuZCBXb3Jrc2hvcHMgdG8gMTAwJTwvc3Bhbj5gO1xuICAgICAgfVxuXG4gICAgICBjYXJkLmFwcGVuZENoaWxkKHJvdyk7XG4gICAgICB0aGlzLmNvbW1pc3Npb25zTGlzdC5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcldvcmtzaG9wRHJhd2VyKHN0OiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAoIXN0LnNlbGVjdGVkV29ya3Nob3AgfHwgc3Quc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuZHJhd2VyRWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHdzID0gc3Qud29ya3Nob3BzW3N0LnNlbGVjdGVkV29ya3Nob3BdO1xuICAgIGNvbnN0IHFDb3N0ID0gdGhpcy5zaW0uZ2V0V29ya3Nob3BRdWFydGVyQ29zdCh3cy5pZCk7XG4gICAgY29uc3QgdXBnQ29zdCA9IHdzLmxldmVsIDwgMyA/IHdzLnVwZ3JhZGVDb3N0c1t3cy5sZXZlbCAtIDFdIDogbnVsbDtcbiAgICBjb25zdCB0YWdDbGFzcyA9IHdzLnBvYWNoZWRRdWFydGVycyA+IDAgPyAncG9hY2hlZCcgOiB3cy5mdW5kZWQgPyAnZnVuZGVkJyA6ICcnO1xuICAgIGNvbnN0IHRhZ0xhYmVsID0gd3MucG9hY2hlZFF1YXJ0ZXJzID4gMCA/IGBQb2FjaGVkICgke3dzLnBvYWNoZWRRdWFydGVyc31xKWAgOiB3cy5mdW5kZWQgPyAnRnVuZGVkJyA6ICdJZGxlJztcblxuICAgIHRoaXMuZHJhd2VyRWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy5kcmF3ZXJFbC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwid3MtaW5mb1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwid3MtdGl0bGUtcm93XCI+XG4gICAgICAgICAgPGgzIGNsYXNzPVwid3MtdGl0bGVcIj4ke3dzLm5hbWV9IChMdi4ke3dzLmxldmVsfSk8L2gzPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwidGFnICR7dGFnQ2xhc3N9XCI+JHt0YWdMYWJlbH08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwid3MtbWV0YVwiPjxzdHJvbmc+JHt3cy5zY2hvbGFyLm5hbWV9PC9zdHJvbmc+ICgke3dzLnNjaG9sYXIub3JpZ2lufSkgXHUwMEI3IENvc3Q6IDxzdHJvbmc+JHtxQ29zdH0gRmwvcXRyPC9zdHJvbmc+IFx1MDBCNyAke3dzLmRlc2NyaXB0aW9ufTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwid3MtY29udHJvbHNcIiBpZD1cImRyYXdlci1idG5zXCI+PC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IGNvbnRyb2xzID0gdGhpcy5kcmF3ZXJFbC5xdWVyeVNlbGVjdG9yKCcjZHJhd2VyLWJ0bnMnKSE7XG5cbiAgICBjb25zdCBmdW5kQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgZnVuZEJ0bi5jbGFzc05hbWUgPSBgYnRuICR7d3MuZnVuZGVkID8gJ2J0bi1vbGl2ZScgOiAnYnRuLWdvbGQnfWA7XG4gICAgZnVuZEJ0bi50ZXh0Q29udGVudCA9IHdzLmZ1bmRlZCA/ICdGdW5kZWQgXHUyNzEzJyA6ICdGdW5kIFdvcmtzaG9wJztcbiAgICBmdW5kQnRuLmRpc2FibGVkID0gd3MucG9hY2hlZFF1YXJ0ZXJzID4gMDtcbiAgICBmdW5kQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0udG9nZ2xlV29ya3Nob3BGdW5kaW5nKHdzLmlkKSk7XG5cbiAgICBjb25zdCBib29zdEJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGJvb3N0QnRuLmNsYXNzTmFtZSA9ICdidG4gYnRuLXByaW1hcnknO1xuICAgIGJvb3N0QnRuLnRleHRDb250ZW50ID0gJ0Jvb3N0ICgtNTAgRmwpJztcbiAgICBib29zdEJ0bi5kaXNhYmxlZCA9IHdzLnBvYWNoZWRRdWFydGVycyA+IDAgfHwgc3QuZmxvcmlucyA8IDUwO1xuICAgIGJvb3N0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uYm9vc3RXb3Jrc2hvcCh3cy5pZCkpO1xuXG4gICAgY29uc3QgdXBnQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgdXBnQnRuLmNsYXNzTmFtZSA9ICdidG4nO1xuICAgIHVwZ0J0bi50ZXh0Q29udGVudCA9IHVwZ0Nvc3QgPyBgVXBncmFkZSAoLSR7dXBnQ29zdH0gRmwpYCA6ICdNYXggTGV2ZWwnO1xuICAgIHVwZ0J0bi5kaXNhYmxlZCA9ICF1cGdDb3N0IHx8IHN0LmZsb3JpbnMgPCB1cGdDb3N0O1xuICAgIHVwZ0J0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLnVwZ3JhZGVXb3Jrc2hvcCh3cy5pZCkpO1xuXG4gICAgY29uc3QgY2xvc2VCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBjbG9zZUJ0bi5jbGFzc05hbWUgPSAnYnRuIGJ0bi1pY29uJztcbiAgICBjbG9zZUJ0bi50ZXh0Q29udGVudCA9ICdcdTI3MTUnO1xuICAgIGNsb3NlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zaW0uc2VsZWN0V29ya3Nob3AobnVsbCkpO1xuXG4gICAgY29udHJvbHMuYXBwZW5kKGZ1bmRCdG4sIGJvb3N0QnRuLCB1cGdCdG4sIGNsb3NlQnRuKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUXVpY2tEb2NrKHN0OiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnF1aWNrRG9ja0VsLmlubmVySFRNTCA9ICcnO1xuICAgIGlmIChzdC5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuXG4gICAgZm9yIChjb25zdCBpZCBvZiBXT1JLU0hPUF9PUkRFUikge1xuICAgICAgY29uc3Qgd3MgPSBzdC53b3Jrc2hvcHNbaWRdO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gYGJ0biBkb2NrLXBpbGwgJHtzdC5zZWxlY3RlZFdvcmtzaG9wID09PSBpZCA/ICdhY3RpdmUnIDogJyd9YDtcbiAgICAgIGNvbnN0IGRvdCA9IHdzLnBvYWNoZWRRdWFydGVycyA+IDAgPyAnXHUyNUNGJyA6IHdzLmZ1bmRlZCA/ICdcdTI1QzYnIDogJ1x1MjVDNyc7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBgJHtkb3R9ICR7d3MubmFtZX0gTHYuJHt3cy5sZXZlbH1gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdFdvcmtzaG9wKHN0LnNlbGVjdGVkV29ya3Nob3AgPT09IGlkID8gbnVsbCA6IGlkKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5xdWlja0RvY2tFbC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kZ2FtZShzdDogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgaWYgKHN0LnNjcmVlbiAhPT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5tb2RhbEVuZGdhbWUuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgY29tcGxldGVkID0gT2JqZWN0LnZhbHVlcyhzdC5jb21taXNzaW9ucykuZmlsdGVyKChjKSA9PiBjLmNvbXBsZXRlZCkubGVuZ3RoO1xuICAgIGlmIChzdC5vdXRjb21lID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMuZW5kZ2FtZUNyZXN0LnRleHRDb250ZW50ID0gJ1RyaXVtcGggb2YgdGhlIFJlbmFpc3NhbmNlJztcbiAgICAgIHRoaXMuZW5kZ2FtZVRpdGxlLnRleHRDb250ZW50ID0gJ1ByZW1pZXIgUGF0cm9uIG9mIEZsb3JlbmNlJztcbiAgICAgIHRoaXMuZW5kZ2FtZURlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnWW91ciBzdW5saXQgY3Vwb2xhIGNyb3ducyB0aGUgc2t5bGluZSBvZiBGbG9yZW5jZSwgYW5kIGh1bWFuaXN0IHNjaG9sYXJzIGZyb20gYWNyb3NzIEV1cm9wZSBnYXRoZXIgaW4geW91ciBjb3VydHlhcmQuJztcbiAgICB9IGVsc2UgaWYgKHN0Lm91dGNvbWUgPT09ICdmb3JlY2xvc3VyZScpIHtcbiAgICAgIHRoaXMuZW5kZ2FtZUNyZXN0LnRleHRDb250ZW50ID0gJ1N5bmRpY2F0ZSBGb3JlY2xvc3VyZSc7XG4gICAgICB0aGlzLmVuZGdhbWVUaXRsZS50ZXh0Q29udGVudCA9ICdMb2FuIERlZmF1bHRlZCc7XG4gICAgICB0aGlzLmVuZGdhbWVEZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1RoZSBMb21iYXJkIFN5bmRpY2F0ZSBzZWl6ZWQgeW91ciBiYW5raW5nIGhvdXNlIHdoZW4gdGhlIGVtZXJnZW5jeSBsb2FuIHdlbnQgdW5wYWlkLic7XG4gICAgfSBlbHNlIGlmIChzdC5vdXRjb21lID09PSAnYmFua3J1cHRjeScpIHtcbiAgICAgIHRoaXMuZW5kZ2FtZUNyZXN0LnRleHRDb250ZW50ID0gJ1RyZWFzdXJ5IEV4aGF1c3RlZCc7XG4gICAgICB0aGlzLmVuZGdhbWVUaXRsZS50ZXh0Q29udGVudCA9ICdCYW5raW5nIEhvdXNlIEJhbmtydXB0JztcbiAgICAgIHRoaXMuZW5kZ2FtZURlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnUmlzaW5nIHdvcmtzaG9wIHN0aXBlbmRzIGRyYWluZWQgeW91ciBGbG9yaW5zIGJlbG93IHplcm8uIEJhbGFuY2Ugc29sdmVuY3kgYW5kIHBhdHJvbmFnZSBvbiB5b3VyIG5leHQgcnVuISc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kZ2FtZUNyZXN0LnRleHRDb250ZW50ID0gJ1R3ZWx2ZSBRdWFydGVycyBFbGFwc2VkJztcbiAgICAgIHRoaXMuZW5kZ2FtZVRpdGxlLnRleHRDb250ZW50ID0gJ1RoZSBDaXZpYyBDb3VuY2lsIE1vdmVzIE9uJztcbiAgICAgIHRoaXMuZW5kZ2FtZURlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnVGhlIHR3ZWx2ZS1xdWFydGVyIGNoYXJ0ZXIgZW5kZWQgYmVmb3JlIHRoZSBHcmFuZCBDYXRoZWRyYWwgQ3Vwb2xhIGFuZCAxMDAgQ2l2aWMgUHJlc3RpZ2Ugd2VyZSBhY2hpZXZlZC4nO1xuICAgIH1cblxuICAgIHRoaXMuZW5kZ2FtZVN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXY+PHN0cm9uZz5GaW5hbCBDaXZpYyBQcmVzdGlnZTo8L3N0cm9uZz4gJHtzdC5wcmVzdGlnZX0gLyAke3N0LnRhcmdldFByZXN0aWdlfTwvZGl2PlxuICAgICAgPGRpdj48c3Ryb25nPkh1bWFuaXN0IFNjaG9sYXJzaGlwOjwvc3Ryb25nPiAke3N0LnNjaG9sYXJzaGlwfTwvZGl2PlxuICAgICAgPGRpdj48c3Ryb25nPkNvbW1pc3Npb25zIENvbXBsZXRlZDo8L3N0cm9uZz4gJHtjb21wbGV0ZWR9IC8gJHtDT01NSVNTSU9OUy5sZW5ndGh9PC9kaXY+XG4gICAgICA8ZGl2PjxzdHJvbmc+UmVub3duZWQgU2Nob2xhcnMgQXR0cmFjdGVkOjwvc3Ryb25nPiAke3N0LnNjaG9sYXJzQXR0cmFjdGVkLmxlbmd0aH08L2Rpdj5cbiAgICAgIDxkaXY+PHN0cm9uZz5UcmVhc3VyeSBSZW1haW5pbmc6PC9zdHJvbmc+ICR7c3QuZmxvcmluc30gRmxvcmluczwvZGl2PlxuICAgIGA7XG4gICAgdGhpcy5tb2RhbEVuZGdhbWUuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0OiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICAvLyBUaXRsZSBzY3JlZW4gdmlzaWJpbGl0eSAoaGlkZSBIVUQgbGF5ZXIgYmVoaW5kIHRpdGxlIG1vZGFsKVxuICAgIGNvbnN0IHVpTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktbGF5ZXInKTtcbiAgICB1aUxheWVyPy5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdC5zY3JlZW4gPT09ICd0aXRsZScpO1xuICAgIHRoaXMubW9kYWxUaXRsZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdC5zY3JlZW4gIT09ICd0aXRsZScpO1xuXG4gICAgLy8gVG9wIHN0YXRzXG4gICAgdGhpcy5odWRGbG9yaW5zLnRleHRDb250ZW50ID0gYCR7c3QuZmxvcmluc30gRmxgO1xuICAgIHRoaXMuaHVkRmxvcmlucy5jbGFzc05hbWUgPSBgc3RhdC12YWwgJHtzdC5mbG9yaW5zIDwgOTAgPyAnbG93JyA6ICcnfWA7XG4gICAgdGhpcy5odWRQcmVzdGlnZS50ZXh0Q29udGVudCA9IGAke3N0LnByZXN0aWdlfS8ke3N0LnRhcmdldFByZXN0aWdlfWA7XG4gICAgdGhpcy5odWRQcmVzdGlnZS5jbGFzc05hbWUgPSBgc3RhdC12YWwgJHtzdC5wcmVzdGlnZSA+PSBzdC50YXJnZXRQcmVzdGlnZSA/ICdnb29kJyA6ICcnfWA7XG4gICAgdGhpcy5odWRTY2hvbGFyc2hpcC50ZXh0Q29udGVudCA9IGAke3N0LnNjaG9sYXJzaGlwfWA7XG4gICAgdGhpcy5odWRRdWFydGVyLnRleHRDb250ZW50ID0gYCR7TWF0aC5taW4oc3QucXVhcnRlciwgc3QubWF4UXVhcnRlcnMpfS8ke3N0Lm1heFF1YXJ0ZXJzfWA7XG5cbiAgICAvLyBMb2FuIGJ1dHRvblxuICAgIGlmIChzdC5sb2FuLmFjdGl2ZSkge1xuICAgICAgdGhpcy5idG5Mb2FuLmNsYXNzTmFtZSA9ICdidG4gYnRuLWRhbmdlciBwdWxzZS1iYWRnZSc7XG4gICAgICB0aGlzLmJ0bkxvYW4udGV4dENvbnRlbnQgPSBgTG9hbjogJHtzdC5sb2FuLnJlcGF5bWVudEFtb3VudH0gRmwgKCR7c3QubG9hbi5xdWFydGVyc0xlZnR9cSlgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0bkxvYW4uY2xhc3NOYW1lID0gJ2J0bic7XG4gICAgICB0aGlzLmJ0bkxvYW4udGV4dENvbnRlbnQgPSAnQmFuayBMb2FuJztcbiAgICB9XG5cbiAgICAvLyBDb21taXNzaW9ucyBidXR0b24gYmFkZ2VcbiAgICBjb25zdCByZWFkeTogQ29tbWlzc2lvbkRlZiB8IG51bGwgPSB0aGlzLnNpbS5nZXRSZWFkeUNvbW1pc3Npb24oKTtcbiAgICBpZiAocmVhZHkpIHtcbiAgICAgIHRoaXMuYnRuQ29tbWlzc2lvbnMuY2xhc3NOYW1lID0gJ2J0biBidG4tZ29sZCBwdWxzZS1iYWRnZSc7XG4gICAgICB0aGlzLmJ0bkNvbW1pc3Npb25zLnRleHRDb250ZW50ID0gJ1NvbHZlIEJsdWVwcmludCEnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJ0bkNvbW1pc3Npb25zLmNsYXNzTmFtZSA9ICdidG4gYnRuLWdvbGQnO1xuICAgICAgdGhpcy5idG5Db21taXNzaW9ucy50ZXh0Q29udGVudCA9ICdDb21taXNzaW9ucyc7XG4gICAgfVxuXG4gICAgLy8gT2JqZWN0aXZlIHN0cmlwXG4gICAgY29uc3QgYWN0aXZlRGVmID0gdGhpcy5zaW0uZ2V0QWN0aXZlQ29tbWlzc2lvbkRlZigpO1xuICAgIGNvbnN0IGFjdGl2ZVN0ID0gc3QuY29tbWlzc2lvbnNbYWN0aXZlRGVmLmlkXTtcbiAgICBpZiAocmVhZHkpIHtcbiAgICAgIHRoaXMub2JqZWN0aXZlU3RyaXAuaW5uZXJIVE1MID0gYDxzcGFuPjxzdHJvbmc+JHtyZWFkeS50aXRsZX08L3N0cm9uZz4gaXMgcmVhZHkgXHUyMDE0IG9wZW4gPHN0cm9uZz5Tb2x2ZSBCbHVlcHJpbnQhPC9zdHJvbmc+IG9yIGNsaWNrIHRoZSBjZW50cmFsIHBsaW50aCE8L3NwYW4+YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5vYmplY3RpdmVTdHJpcC5pbm5lckhUTUwgPSBgPHNwYW4+QWN0aXZlOiA8c3Ryb25nPiR7YWN0aXZlRGVmLnRpdGxlfTwvc3Ryb25nPiAoJHthY3RpdmVTdC5wcm9ncmVzc30lKSBcdTAwQjcgR29hbDogPHN0cm9uZz5HcmFuZCBDdXBvbGE8L3N0cm9uZz4gJmFtcDsgPHN0cm9uZz4xMDAgUHJlc3RpZ2U8L3N0cm9uZz48L3NwYW4+YDtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlcldvcmtzaG9wRHJhd2VyKHN0KTtcbiAgICB0aGlzLnJlbmRlclF1aWNrRG9jayhzdCk7XG4gICAgdGhpcy5yZW5kZXJFbmRnYW1lKHN0KTtcblxuICAgIGlmICghdGhpcy5tb2RhbENvbW1pc3Npb25zLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJykpIHtcbiAgICAgIHRoaXMucmVuZGVyQ29tbWlzc2lvbnNMaXN0KCk7XG4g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cUJBQVcsS0FBSyxZQUFZLElBQUksSUFBSSxJQUFJLE9BQU8sS0FBSztBQUFBLFFBQ3REO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLG1CQUFXLE1BQU0sTUFBTSxnQkFBZ0I7QUFBQSxNQUN6QztBQUFBLE1BQ0EsU0FBUztBQUNQLG1CQUFXLE1BQU0sT0FBTyxnQkFBZ0I7QUFBQSxNQUMxQztBQUFBLE1BQ0EsWUFBWTtBQUNWLGNBQU0sa0JBQWtCO0FBQ3hCLFlBQUksYUFBYTtBQUFBLE1BQ25CO0FBQUEsTUFDQSxpQkFBaUI7QUFDZixZQUFJLGVBQWU7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsV0FBVyxjQUFzQjtBQUMvQixXQUFHLGdCQUFnQixZQUFZO0FBQUEsTUFDakM7QUFBQSxNQUNBLHVCQUF1QjtBQUNyQixXQUFHLE9BQU8saUJBQWlCO0FBQUEsTUFDN0I7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
