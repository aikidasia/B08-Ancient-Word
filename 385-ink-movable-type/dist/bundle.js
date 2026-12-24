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

  // ../tmp/pf-build-phaser-shim-rNEkeu/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-rNEkeu/phaser-global-shim.cjs"(exports, module) {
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
  var WorkshopAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "ink_movable_type_mute",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/workshop_bgm.mp3",
        sizzle: "assets/audio/sfx_sizzle.wav",
        clink: "assets/audio/sfx_type_clink.wav",
        press: "assets/audio/sfx_press_thud.wav",
        parchment: "assets/audio/sfx_parchment.wav",
        coin: "assets/audio/sfx_coin.wav",
        bell: "assets/audio/sfx_inspector_bell.wav",
        wave: "assets/audio/sfx_wave_chime.wav",
        click: "assets/audio/sfx_ui_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      this.audio.unlock();
      this.audio.playSfx(key, {
        volume: opts?.volume ?? 0.65,
        jitter: opts?.jitter ?? 0.06
      });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/mapRenderer.ts
  var EuropeMapRenderer = class {
    canvas;
    ctx;
    pulseTime = 0;
    constructor(canvas) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Could not acquire 2D context for Europe map");
      this.ctx = ctx;
    }
    render(state, dt) {
      this.pulseTime += dt;
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      const bgGrad = ctx.createRadialGradient(w * 0.48, h * 0.45, 40, w * 0.5, h * 0.5, w * 0.65);
      bgGrad.addColorStop(0, "#f4e4bf");
      bgGrad.addColorStop(1, "#d3b581");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.strokeStyle = "rgba(92, 58, 34, 0.12)";
      ctx.lineWidth = 1;
      const cx = w * 0.49;
      const cy = h * 0.44;
      for (let i = 0; i < 16; i++) {
        const ang = i / 16 * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(ang) * w, cy + Math.sin(ang) * w);
        ctx.stroke();
      }
      ctx.restore();
      ctx.save();
      ctx.fillStyle = "#ead5a6";
      ctx.strokeStyle = "#6c492b";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, h * 0.72);
      ctx.lineTo(w * 0.14, h * 0.56);
      ctx.lineTo(w * 0.22, h * 0.46);
      ctx.lineTo(w * 0.34, h * 0.26);
      ctx.lineTo(w * 0.48, h * 0.14);
      ctx.lineTo(w * 0.74, h * 0.14);
      ctx.lineTo(w * 0.88, h * 0.32);
      ctx.lineTo(w * 0.86, h * 0.76);
      ctx.lineTo(w * 0.72, h * 0.88);
      ctx.lineTo(w * 0.6, h * 0.86);
      ctx.lineTo(w * 0.56, h * 0.72);
      ctx.lineTo(w * 0.44, h * 0.75);
      ctx.lineTo(w * 0.28, h * 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.09, h * 0.34);
      ctx.lineTo(w * 0.14, h * 0.12);
      ctx.lineTo(w * 0.22, h * 0.18);
      ctx.lineTo(w * 0.22, h * 0.33);
      ctx.lineTo(w * 0.12, h * 0.36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = "rgba(72, 110, 128, 0.45)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w * 0.36, h * 0.31);
      ctx.quadraticCurveTo(w * 0.47, h * 0.39, w * 0.49, h * 0.44);
      ctx.quadraticCurveTo(w * 0.46, h * 0.52, w * 0.44, h * 0.62);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      for (const city of state.cities) {
        const x1 = city.nx * w;
        const y1 = city.ny * h;
        for (const nId of city.neighbors) {
          const nb = state.cities.find((c) => c.id === nId);
          if (!nb) continue;
          const x2 = nb.nx * w;
          const y2 = nb.ny * h;
          ctx.strokeStyle = "rgba(58, 36, 21, 0.42)";
          ctx.lineWidth = 2.5;
          ctx.setLineDash([6, 5]);
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }
      ctx.setLineDash([]);
      ctx.restore();
      const mainz = state.cities.find((c) => c.id === "mainz");
      if (mainz) {
        const mx = mainz.nx * w;
        const my = mainz.ny * h;
        for (let i = 0; i < 3; i++) {
          const phase = (this.pulseTime * 0.35 + i * 0.33) % 1;
          const r = 18 + phase * (160 + state.europeLiteracy * 2.2);
          ctx.strokeStyle = `rgba(184, 56, 47, ${(1 - phase) * 0.42})`;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.arc(mx, my, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      for (const wave of state.waves) {
        const from = state.cities.find((c) => c.id === wave.fromId);
        const to = state.cities.find((c) => c.id === wave.toId);
        if (!from || !to) continue;
        const x = (from.nx + (to.nx - from.nx) * wave.progress) * w;
        const y = (from.ny + (to.ny - from.ny) * wave.progress) * h;
        const color = wave.edition === "vernacular" ? "#2f7a41" : "#b8382f";
        ctx.save();
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#fdf3d6";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.strokeStyle = wave.edition === "vernacular" ? "rgba(47, 122, 65, 0.45)" : "rgba(184, 56, 47, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, 13 + Math.sin(this.pulseTime * 8) * 2, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      for (const city of state.cities) {
        const x = city.nx * w;
        const y = city.ny * h;
        const radius = city.isOrigin ? 18 : 14;
        ctx.fillStyle = city.isOrigin ? "#8f241e" : "#3a2415";
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
        const pct = Math.min(1, city.literacy / 100);
        ctx.strokeStyle = city.literacy >= 50 ? "#4ca85d" : "#e9b244";
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.arc(x, y, radius + 4, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "#f8ecd0";
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        const label = `${city.name} (${Math.round(city.literacy)}%)`;
        ctx.font = "700 13px Spectral, Georgia, serif";
        const tw = ctx.measureText(label).width;
        const px = x - tw / 2 - 6;
        const py = y + radius + 10;
        ctx.fillStyle = "rgba(246, 233, 204, 0.92)";
        ctx.strokeStyle = "#3a2415";
        ctx.lineWidth = 1.4;
        ctx.fillRect(px, py, tw + 12, 20);
        ctx.strokeRect(px, py, tw + 12, 20);
        ctx.fillStyle = "#24180f";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(label, x, py + 10.5);
      }
      this.drawCostChart(ctx, state, 16, h - 118, 215, 102);
      ctx.strokeStyle = "#3a2415";
      ctx.lineWidth = 6;
      ctx.strokeRect(3, 3, w - 6, h - 6);
    }
    drawCostChart(ctx, state, x, y, w, h) {
      ctx.save();
      ctx.fillStyle = "rgba(246, 233, 204, 0.94)";
      ctx.strokeStyle = "#3a2415";
      ctx.lineWidth = 2;
      ctx.fillRect(x, y, w, h);
      ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = "#24180f";
      ctx.font = "700 12px Spectral, Georgia, serif";
      ctx.textAlign = "left";
      ctx.fillText("Per-Book Cost (Florins)", x + 8, y + 15);
      const hist = state.costHistory;
      const gx = x + 12;
      const gy = y + 26;
      const gw = w - 24;
      const gh = h - 42;
      ctx.strokeStyle = "rgba(58, 36, 21, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx, gy + gh);
      ctx.lineTo(gx + gw, gy + gh);
      ctx.stroke();
      ctx.strokeStyle = "#8f241e";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let i = 0; i < hist.length; i++) {
        const px = gx + (hist.length === 1 ? 0 : i / (hist.length - 1) * gw);
        const py = gy + gh - Math.min(120, hist[i]) / 120 * gh;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = "#553b27";
      ctx.font = "700 11px Spectral, Georgia, serif";
      ctx.fillText(`120 fl. -> ${state.bookCost} fl.`, x + 8, y + h - 6);
      ctx.restore();
    }
  };

  // src/scenes/WorkshopScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/config.ts
  var WORLD_WIDTH = 2160;
  var WORLD_HEIGHT = 720;
  var FLOOR_Y = 530;
  var DOOR_X = 110;
  var STATIONS = [
    {
      id: "foundry",
      name: "Type Foundry",
      shortName: "Foundry",
      desc: "Pour molten lead-tin-antimony alloy into brass hand-molds to cast reusable letter sorts.",
      worldX: 390,
      spriteKey: "foundry_furnace",
      displayHeight: 205
    },
    {
      id: "composing",
      name: "Composing Desk",
      shortName: "Composing",
      desc: "Arrange letter sorts in reverse and lock the wooden chase for Latin or Vernacular runs.",
      worldX: 785,
      spriteKey: "composing_desk",
      displayHeight: 205
    },
    {
      id: "press",
      name: "Oak Screw Press",
      shortName: "Screw Press",
      desc: "Ink the type frame with leather daubers and pull the wooden bar to stamp crisp parchment sheets.",
      worldX: 1185,
      spriteKey: "screw_press",
      displayHeight: 258
    },
    {
      id: "supplies",
      name: "Apprentice Trade Bench",
      shortName: "Trade Bench",
      desc: "Dispatch your apprentice to Mainz merchants for lead ingots, rag paper, and linseed oil ink.",
      worldX: 1580,
      spriteKey: "supply_chest",
      displayHeight: 165
    },
    {
      id: "hiding",
      name: "Bookbinding & Secret Drawer",
      shortName: "Book Stacks",
      desc: "Conceal vernacular pamphlets inside bound Latin liturgy folios or lock suspect type blocks away.",
      worldX: 1930,
      spriteKey: "book_stack_hide",
      displayHeight: 210
    }
  ];
  var INITIAL_CITIES = [
    { id: "mainz", name: "Mainz", nx: 0.49, ny: 0.44, literacy: 14, isOrigin: true, neighbors: ["strasbourg", "nuremberg", "antwerp"] },
    { id: "strasbourg", name: "Strasbourg", nx: 0.44, ny: 0.56, literacy: 10, neighbors: ["paris", "venice"] },
    { id: "nuremberg", name: "Nuremberg", nx: 0.62, ny: 0.49, literacy: 10, neighbors: ["venice"] },
    { id: "antwerp", name: "Antwerp", nx: 0.36, ny: 0.31, literacy: 11, neighbors: ["london", "paris"] },
    { id: "paris", name: "Paris", nx: 0.27, ny: 0.53, literacy: 9, neighbors: ["london"] },
    { id: "venice", name: "Venice", nx: 0.65, ny: 0.76, literacy: 11, neighbors: [] },
    { id: "london", name: "London", nx: 0.16, ny: 0.26, literacy: 7, neighbors: [] }
  ];
  var SUPPLY_OFFERS = {
    metal: { label: "Metal Ingots", cost: 18, amount: 26 },
    paper: { label: "Rag Paper", cost: 16, amount: 30 },
    ink: { label: "Oil-Based Ink", cost: 14, amount: 26 }
  };
  var UPGRADE_COSTS = {
    castingMold: [45, 95, 165],
    oilInk: [55, 110, 185],
    oakScrew: [70, 135, 220]
  };
  function createInitialState() {
    const cities = INITIAL_CITIES.map((c) => ({ ...c, neighbors: [...c.neighbors] }));
    const avgLit = Math.round(cities.reduce((s, c) => s + c.literacy, 0) / cities.length);
    return {
      screen: "title",
      week: 1,
      weekTimer: 0,
      florins: 60,
      metal: 32,
      paper: 36,
      ink: 32,
      sorts: 12,
      lockedFrame: null,
      frameDurability: 0,
      selectedEdition: "vernacular",
      booksPrinted: 0,
      latinPrinted: 0,
      vernacularPrinted: 0,
      efficiency: 1,
      bookCost: 120,
      costHistory: [120],
      suspicion: 0,
      hiddenBlocks: false,
      europeLiteracy: avgLit,
      score: 0,
      tutorialStep: 0,
      victoryShown: false,
      mapOpen: false,
      player: {
        x: STATIONS[0].worldX + 60,
        targetX: null,
        facing: 1,
        moving: false,
        workTimer: 0,
        activeStation: "foundry"
      },
      apprentice: {
        status: "idle",
        x: STATIONS[3].worldX - 75,
        facing: 1,
        order: null,
        timer: 0,
        duration: 6.5
      },
      inspector: {
        active: false,
        phase: "absent",
        x: DOOR_X - 40,
        facing: 1,
        timer: 0,
        cooldown: 34,
        fineApplied: false
      },
      upgrades: {
        castingMold: 0,
        oilInk: 0,
        oakScrew: 0
      },
      pressPull: {
        holding: false,
        charge: 0,
        lastQuality: "none",
        cooldown: 0
      },
      cities,
      waves: []
    };
  }

  // src/scenes/WorkshopScene.ts
  var ANIM_KEYS = [
    "printer_idle",
    "printer_walk",
    "printer_work",
    "apprentice_idle",
    "apprentice_walk",
    "inspector_idle",
    "inspector_walk"
  ];
  var WorkshopScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    bgTile;
    stationSprites = /* @__PURE__ */ new Map();
    stationBadges = /* @__PURE__ */ new Map();
    stationGlow;
    printerSprite;
    apprenticeSprite;
    inspectorSprite;
    animMeta = /* @__PURE__ */ new Map();
    currentPrinterAnim = "";
    currentApprenticeAnim = "";
    currentInspectorAnim = "";
    cursors;
    keyA;
    keyD;
    keySpace;
    keyE;
    keyM;
    resizeHandler;
    floatHandler;
    vfxHandler;
    candleGlows = [];
    dustMotes = [];
    constructor(sim, audio) {
      super("WorkshopScene");
      this.sim = sim;
      this.audio = audio;
    }
    init() {
      this.currentPrinterAnim = "";
      this.currentApprenticeAnim = "";
      this.currentInspectorAnim = "";
      this.stationSprites.clear();
      this.stationBadges.clear();
      this.candleGlows = [];
      this.dustMotes = [];
    }
    preload() {
      this.load.image("workshop_bg", "assets/backgrounds/workshop_bg.png");
      for (const st of STATIONS) {
        this.load.image(st.spriteKey, `assets/sprites/${st.spriteKey}.png`);
      }
      for (const key of ANIM_KEYS) {
        this.load.pack(`${key}_pack`, `assets/${key}/pack.json`);
      }
    }
    create() {
      for (const key of ANIM_KEYS) {
        const data = this.cache.json.get(`${key}__anims`);
        this.animMeta.set(key, {
          origin: data?.origin ?? [0.5, 0.9844],
          cycleSeconds: data?.cycleSeconds,
          strideHeights: data?.strideHeights
        });
      }
      if (!this.textures.exists("soft_spark")) {
        const tex = this.textures.createCanvas("soft_spark", 16, 16);
        if (tex) {
          const ctx = tex.getContext();
          const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 8);
          grad.addColorStop(0, "rgba(255, 244, 200, 1)");
          grad.addColorStop(0.5, "rgba(240, 170, 60, 0.7)");
          grad.addColorStop(1, "rgba(240, 120, 20, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 16, 16);
          tex.refresh();
        }
      }
      const bgScale = WORLD_HEIGHT / 1024;
      this.add.rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT - 40, WORLD_WIDTH, 220, 2233612).setDepth(0);
      this.bgTile = this.add.tileSprite(0, -68, WORLD_WIDTH, WORLD_HEIGHT, "workshop_bg").setOrigin(0, 0).setTileScale(bgScale, bgScale).setDepth(0);
      const candleXs = [215, 620, 1020, 1460, 1840];
      for (const cx of candleXs) {
        const glow = this.add.circle(cx, 305, 88, 16758861, 0.11).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(1);
        this.candleGlows.push(glow);
      }
      for (let i = 0; i < 28; i++) {
        const mote = this.add.circle(
          import_phaser.default.Math.Between(80, WORLD_WIDTH - 80),
          import_phaser.default.Math.Between(110, FLOOR_Y - 60),
          import_phaser.default.Math.FloatBetween(1.4, 2.8),
          16311216,
          import_phaser.default.Math.FloatBetween(0.18, 0.42)
        ).setDepth(12);
        this.dustMotes.push({
          obj: mote,
          vx: import_phaser.default.Math.FloatBetween(-6, 10),
          vy: import_phaser.default.Math.FloatBetween(-4, 5),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.stationGlow = this.add.ellipse(STATIONS[0].worldX, FLOOR_Y + 6, 230, 34, 15911003, 0.28).setDepth(2);
      for (const st of STATIONS) {
        const img = this.add.image(st.worldX, FLOOR_Y + 4, st.spriteKey).setOrigin(0.5, 1).setDepth(3);
        const rawH = img.height || 512;
        const scale = st.displayHeight / rawH * (st.spriteKey === "supply_chest" ? 1.08 : 1.38);
        img.setScale(scale);
        img.setInteractive({ useHandCursor: true });
        img.on("pointerdown", () => {
          if (this.sim.state.screen !== "playing") return;
          this.audio.unlockAndStartBgm();
          this.sim.walkToStation(st.id);
        });
        this.stationSprites.set(st.id, img);
        const plaqueBg = this.add.rectangle(0, 0, 142, 26, 2824976, 0.88).setStrokeStyle(1.5, 14201194);
        const plaqueTxt = this.add.text(0, 0, st.shortName, {
          fontFamily: "MedievalSharp, Georgia, serif",
          fontSize: "15px",
          color: "#f6e7c5"
        }).setOrigin(0.5);
        const badge = this.add.container(st.worldX, FLOOR_Y - st.displayHeight - 28, [plaqueBg, plaqueTxt]).setDepth(14);
        this.stationBadges.set(st.id, badge);
      }
      this.apprenticeSprite = this.add.sprite(this.sim.state.apprentice.x, FLOOR_Y + 4, "apprentice_idle__f000").setDepth(6);
      this.playCharAnim(this.apprenticeSprite, "apprentice_idle", "apprentice");
      this.inspectorSprite = this.add.sprite(this.sim.state.inspector.x, FLOOR_Y + 8, "inspector_idle__f000").setDepth(7);
      this.inspectorSprite.setVisible(false);
      this.playCharAnim(this.inspectorSprite, "inspector_idle", "inspector");
      this.printerSprite = this.add.sprite(this.sim.state.player.x, FLOOR_Y + 12, "printer_idle__f000").setDepth(9);
      this.playCharAnim(this.printerSprite, "printer_idle", "printer");
      this.input.on("pointerdown", (pointer, currentlyOver) => {
        if (this.sim.state.screen !== "playing" || this.sim.state.mapOpen) return;
        if (currentlyOver.length > 0) return;
        this.audio.unlockAndStartBgm();
        this.sim.walkToX(pointer.worldX);
      });
      if (this.input.keyboard) {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.keyA = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A);
        this.keyD = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D);
        this.keySpace = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE);
        this.keyE = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E);
        this.keyM = this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.M);
        this.keyM.on("down", () => {
          if (this.sim.state.screen === "playing") {
            this.sim.toggleMap();
          }
        });
        const handleActionDown = () => {
          if (this.sim.state.screen !== "playing" || this.sim.state.mapOpen) return;
          this.audio.unlockAndStartBgm();
          const st = this.sim.state.player.activeStation;
          if (st === "press") {
            this.sim.startPressPull();
          } else if (st === "foundry") {
            this.sim.castSorts();
          } else if (st === "composing") {
            this.sim.lockFrame();
          } else if (st === "hiding") {
            this.sim.mixInLatin();
          }
        };
        const handleActionUp = () => {
          if (this.sim.state.pressPull.holding) {
            this.sim.releasePressPull(false);
          }
        };
        this.keySpace.on("down", handleActionDown);
        this.keySpace.on("up", handleActionUp);
        this.keyE.on("down", handleActionDown);
        this.keyE.on("up", handleActionUp);
      }
      this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      this.cameras.main.startFollow(this.printerSprite, true, 0.1, 0.1, 0, 20);
      this.updateCameraLayout(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.updateCameraLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.floatHandler = (ev) => this.spawnFloatingText(ev);
      this.vfxHandler = (ev) => this.spawnWorkshopVfx(ev.type, ev.x);
      this.sim.on("floatingText", this.floatHandler);
      this.sim.on("vfx", this.vfxHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) this.scale.off("resize", this.resizeHandler);
        if (this.floatHandler) this.sim.off("floatingText", this.floatHandler);
        if (this.vfxHandler) this.sim.off("vfx", this.vfxHandler);
      });
      this.game.events.emit("workshopReady");
    }
    updateCameraLayout(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam) return;
      const zoom = Math.max(0.55, Math.min(1.45, viewH / WORLD_HEIGHT));
      cam.setZoom(zoom);
      cam.setViewport(0, 0, viewW, viewH);
    }
    playCharAnim(sprite, animKey, role, timeScale = 1) {
      const cur = role === "printer" ? this.currentPrinterAnim : role === "apprentice" ? this.currentApprenticeAnim : this.currentInspectorAnim;
      if (cur !== animKey) {
        if (role === "printer") this.currentPrinterAnim = animKey;
        else if (role === "apprentice") this.currentApprenticeAnim = animKey;
        else this.currentInspectorAnim = animKey;
        const meta = this.animMeta.get(animKey);
        const origin = meta?.origin ?? [0.5, 0.9844];
        sprite.setOrigin(origin[0], origin[1]);
        sprite.play(animKey);
      }
      sprite.anims.timeScale = timeScale;
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.05);
      const s = this.sim.state;
      let dir = 0;
      if (s.screen === "playing" && !s.mapOpen) {
        if (this.cursors?.left?.isDown || this.keyA?.isDown) dir -= 1;
        if (this.cursors?.right?.isDown || this.keyD?.isDown) dir += 1;
        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        const pad = pads[0];
        if (pad) {
          if (pad.axes[0] < -0.3 || pad.buttons[14]?.pressed) dir = -1;
          else if (pad.axes[0] > 0.3 || pad.buttons[15]?.pressed) dir = 1;
        }
      }
      this.sim.setMoveInput(dir);
      this.sim.step(dt);
      this.printerSprite.setPosition(s.player.x, FLOOR_Y + 12);
      this.printerSprite.setFlipX(s.player.facing < 0);
      if (s.player.workTimer > 0) {
        this.playCharAnim(this.printerSprite, "printer_work", "printer", 1);
      } else if (s.player.moving) {
        const meta = this.animMeta.get("printer_walk");
        const cycle = meta?.cycleSeconds ?? 1.5;
        const stride = meta?.strideHeights ?? 0.9;
        const rate = import_phaser.default.Math.Clamp(290 * cycle / (stride * 215), 0.6, 2);
        this.playCharAnim(this.printerSprite, "printer_walk", "printer", rate);
      } else {
        this.playCharAnim(this.printerSprite, "printer_idle", "printer", 1);
      }
      const app = s.apprentice;
      this.apprenticeSprite.setVisible(app.status !== "away");
      this.apprenticeSprite.setPosition(app.x, FLOOR_Y + 6);
      this.apprenticeSprite.setFlipX(app.facing < 0);
      if (app.status === "departing" || app.status === "returning") {
        const meta = this.animMeta.get("apprentice_walk");
        const cycle = meta?.cycleSeconds ?? 1.4;
        const stride = meta?.strideHeights ?? 0.66;
        const rate = import_phaser.default.Math.Clamp(240 * cycle / (stride * 182), 0.6, 2);
        this.playCharAnim(this.apprenticeSprite, "apprentice_walk", "apprentice", rate);
      } else {
        this.playCharAnim(this.apprenticeSprite, "apprentice_idle", "apprentice", 1);
      }
      const insp = s.inspector;
      this.inspectorSprite.setVisible(insp.active);
      if (insp.active) {
        this.inspectorSprite.setPosition(insp.x, FLOOR_Y + 10);
        this.inspectorSprite.setFlipX(insp.facing < 0);
        if (insp.phase === "entering" || insp.phase === "leaving") {
          const meta = this.animMeta.get("inspector_walk");
          const cycle = meta?.cycleSeconds ?? 1.4;
          const stride = meta?.strideHeights ?? 0.9;
          const rate = import_phaser.default.Math.Clamp(145 * cycle / (stride * 224), 0.6, 2);
          this.playCharAnim(this.inspectorSprite, "inspector_walk", "inspector", rate);
        } else {
          this.playCharAnim(this.inspectorSprite, "inspector_idle", "inspector", 1);
        }
      }
      const activeCfg = STATIONS.find((st) => st.id === s.player.activeStation);
      if (activeCfg) {
        this.stationGlow.x = import_phaser.default.Math.Linear(this.stationGlow.x, activeCfg.worldX, 0.16);
        this.stationGlow.alpha = 0.24 + Math.sin(this.time.now * 5e-3) * 0.07;
      }
      for (let i = 0; i < this.candleGlows.length; i++) {
        this.candleGlows[i].alpha = 0.1 + Math.sin(this.time.now * 6e-3 + i * 1.7) * 0.03;
      }
      for (const m of this.dustMotes) {
        m.obj.x += m.vx * dt;
        m.obj.y += (m.vy + Math.sin(this.time.now * 2e-3 + m.phase) * 4) * dt;
        if (m.obj.x > WORLD_WIDTH - 40) m.obj.x = 40;
        if (m.obj.x < 40) m.obj.x = WORLD_WIDTH - 40;
        if (m.obj.y < 90) m.obj.y = FLOOR_Y - 70;
        if (m.obj.y > FLOOR_Y - 50) m.obj.y = 100;
      }
    }
    spawnFloatingText(ev) {
      const txt = this.add.text(ev.x, ev.y, ev.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: ev.color,
        stroke: "#1d120a",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(25);
      this.tweens.add({
        targets: txt,
        y: ev.y - 54,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.Out",
        onComplete: () => txt.destroy()
      });
    }
    spawnWorkshopVfx(type, x) {
      if (type === "press") {
        this.cameras.main.shake(120, 3e-3);
        const pressImg = this.stationSprites.get("press");
        if (pressImg) {
          const baseScaleY = pressImg.scaleY;
          this.tweens.add({
            targets: pressImg,
            scaleY: baseScaleY * 0.94,
            duration: 85,
            yoyo: true,
            ease: "Quad.Out"
          });
        }
        for (let i = 0; i < 6; i++) {
          const page = this.add.rectangle(x + import_phaser.default.Math.Between(-25, 25), FLOOR_Y - 125, 16, 20, 16181708).setStrokeStyle(1, 3810325).setDepth(20);
          this.tweens.add({
            targets: page,
            x: page.x + import_phaser.default.Math.Between(-65, 65),
            y: page.y - import_phaser.default.Math.Between(45, 95),
            angle: import_phaser.default.Math.Between(-45, 45),
            alpha: 0,
            duration: 750,
            ease: "Cubic.Out",
            onComplete: () => page.destroy()
          });
        }
      } else if (type === "foundry") {
        for (let i = 0; i < 10; i++) {
          const spark = this.add.image(x - 35 + import_phaser.default.Math.Between(-18, 18), FLOOR_Y - 115, "soft_spark").setScale(import_phaser.default.Math.FloatBetween(0.5, 1.1)).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(20);
          this.tweens.add({
            targets: spark,
            x: spark.x + import_phaser.default.Math.Between(-35, 35),
            y: spark.y - import_phaser.default.Math.Between(35, 85),
            alpha: 0,
            duration: import_phaser.default.Math.Between(450, 750),
            ease: "Quad.Out",
            onComplete: () => spark.destroy()
          });
        }
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/simulation.ts
  var WorkshopSim = class extends eventemitter3_default {
    state;
    nextWaveId = 1;
    moveInput = 0;
    // -1, 0, 1
    paused = false;
    constructor() {
      super();
      this.state = createInitialState();
    }
    reset(startImmediately = false) {
      this.state = createInitialState();
      this.nextWaveId = 1;
      this.moveInput = 0;
      this.paused = false;
      if (startImmediately) {
        this.state.screen = "playing";
      }
      this.emit("screenChange", this.state.screen);
      this.emit("stateChange", this.state);
    }
    startGame() {
      if (this.state.screen === "playing") return;
      this.state.screen = "playing";
      this.paused = false;
      this.emit("screenChange", this.state.screen);
      this.emit("stateChange", this.state);
    }
    setPaused(p) {
      this.paused = p;
    }
    setMoveInput(dir) {
      this.moveInput = Math.max(-1, Math.min(1, dir));
      if (dir !== 0) {
        this.state.player.targetX = null;
      }
    }
    walkToStation(stationId) {
      const st = STATIONS.find((s) => s.id === stationId);
      if (!st) return;
      this.state.player.targetX = st.worldX;
      this.emit("sfx", "click");
    }
    walkToX(worldX) {
      this.state.player.targetX = Math.max(150, Math.min(WORLD_WIDTH - 120, worldX));
    }
    toggleMap(force) {
      const next = force !== void 0 ? force : !this.state.mapOpen;
      this.state.mapOpen = next;
      if (next && this.state.tutorialStep === 3) {
        this.state.tutorialStep = 4;
      }
      this.emit("sfx", "parchment");
      this.emit("stateChange", this.state);
    }
    setEdition(edition) {
      this.state.selectedEdition = edition;
      this.emit("sfx", "click");
      this.emit("stateChange", this.state);
    }
    castSorts() {
      const s = this.state;
      if (s.screen !== "playing") return false;
      if (s.metal < 8) {
        this.emitFloat(STATIONS[0].worldX, 370, "Need 8 Metal! Send Apprentice.", "#b6322a");
        return false;
      }
      s.metal -= 8;
      const gained = 12 + s.upgrades.castingMold * 4;
      s.sorts += gained;
      s.efficiency = Number((s.efficiency + 0.14 + s.upgrades.castingMold * 0.05).toFixed(2));
      this.recalcBookCost();
      s.player.workTimer = 0.6;
      if (s.tutorialStep === 0) s.tutorialStep = 1;
      this.emit("sfx", "sizzle");
      this.emitFloat(STATIONS[0].worldX, 365, `+${gained} Lead Sorts`, "#e9b244");
      this.emit("vfx", { type: "foundry", x: STATIONS[0].worldX });
      this.emit("stateChange", s);
      return true;
    }
    lockFrame(edition) {
      const s = this.state;
      if (s.screen !== "playing") return false;
      const ed = edition ?? s.selectedEdition;
      s.selectedEdition = ed;
      if (ed === "vernacular" && s.hiddenBlocks) {
        if (s.inspector.active) {
          this.emitFloat(STATIONS[1].worldX, 365, "Blocks hidden from Inspector!", "#b6322a");
          return false;
        }
        s.hiddenBlocks = false;
      }
      if (s.sorts < 10) {
        this.emitFloat(STATIONS[1].worldX, 365, "Need 10 Sorts! Cast at Foundry.", "#b6322a");
        return false;
      }
      s.sorts -= 10;
      s.lockedFrame = ed;
      s.frameDurability = 4 + s.upgrades.oakScrew * 2;
      s.player.workTimer = 0.55;
      if (s.tutorialStep === 1) s.tutorialStep = 2;
      this.emit("sfx", "clink");
      this.emitFloat(
        STATIONS[1].worldX,
        365,
        ed === "latin" ? "Locked Latin Folio Frame" : "Locked Vernacular Frame",
        ed === "latin" ? "#d4a346" : "#58b86a"
      );
      this.emit("stateChange", s);
      return true;
    }
    startPressPull() {
      const s = this.state;
      if (s.screen !== "playing") return;
      if (s.pressPull.cooldown > 0) return;
      if (!s.lockedFrame || s.frameDurability <= 0) {
        this.emitFloat(STATIONS[2].worldX, 340, "Lock a Type Frame first!", "#b6322a");
        return;
      }
      const paperCost = 4;
      const inkCost = Math.max(1, 3 - Math.floor(s.upgrades.oilInk / 2));
      if (s.paper < paperCost || s.ink < inkCost) {
        this.emitFloat(STATIONS[2].worldX, 340, "Low Paper/Ink! Send Apprentice.", "#b6322a");
        return;
      }
      s.pressPull.holding = true;
      s.pressPull.charge = 0;
      this.emit("stateChange", s);
    }
    releasePressPull(forceSweetSpot = false) {
      const s = this.state;
      if (!s.pressPull.holding && !forceSweetSpot) return false;
      const charge = forceSweetSpot ? 0.78 : s.pressPull.charge;
      s.pressPull.holding = false;
      s.pressPull.charge = 0;
      if (!s.lockedFrame || s.frameDurability <= 0) return false;
      const paperCost = 4;
      const inkCost = Math.max(1, 3 - Math.floor(s.upgrades.oilInk / 2));
      if (s.paper < paperCost || s.ink < inkCost) return false;
      s.paper -= paperCost;
      s.ink -= inkCost;
      s.frameDurability -= 1;
      s.pressPull.cooldown = 0.45;
      s.player.workTimer = 0.6;
      let mult = 1;
      let qualityLabel = "Stamped!";
      if (charge >= 0.65 && charge <= 0.89) {
        mult = 1.5;
        s.pressPull.lastQuality = "perfect";
        qualityLabel = "Crisp Master Pull!";
      } else if (charge > 0.89) {
        mult = 0.85;
        s.pressPull.lastQuality = "over";
        qualityLabel = "Heavy Ink Blot";
      } else {
        mult = 1;
        s.pressPull.lastQuality = "good";
        qualityLabel = "Clean Impression";
      }
      const baseBooks = 6 + s.upgrades.oakScrew * 3 + s.upgrades.oilInk * 2;
      const produced = Math.max(4, Math.round(baseBooks * mult));
      s.booksPrinted += produced;
      const edition = s.lockedFrame;
      if (edition === "latin") {
        s.latinPrinted += produced;
        const coinGain = Math.round((40 + s.efficiency * 4.5) * mult);
        s.florins += coinGain;
        s.suspicion = Math.max(0, s.suspicion - 6);
        this.emitFloat(STATIONS[2].worldX, 325, `${qualityLabel} +${produced} Latin (+${coinGain} fl.)`, "#f2c85b");
        this.emit("sfx", "coin");
      } else {
        s.vernacularPrinted += produced;
        const coinGain = Math.round((16 + s.efficiency * 2.5) * mult);
        s.florins += coinGain;
        s.suspicion = Math.min(100, s.suspicion + 14);
        this.emitFloat(STATIONS[2].worldX, 325, `${qualityLabel} +${produced} Vernacular (+${coinGain} fl.)`, "#7ce08f");
      }
      s.efficiency = Number((s.efficiency + 0.12).toFixed(2));
      this.recalcBookCost();
      const wavePower = edition === "vernacular" ? (6.5 + s.efficiency * 0.9) * mult : (2.6 + s.efficiency * 0.35) * mult;
      this.spawnWavesFrom("mainz", edition, wavePower, 0);
      const mainz = s.cities.find((c) => c.id === "mainz");
      if (mainz) {
        mainz.literacy = Math.min(100, mainz.literacy + wavePower * 0.65);
      }
      this.recalcEuropeLiteracy();
      if (s.frameDurability <= 0) {
        s.lockedFrame = null;
      }
      if (s.tutorialStep === 2) s.tutorialStep = 3;
      this.emit("sfx", "press");
      this.emit("vfx", { type: "press", x: STATIONS[2].worldX });
      this.emit("stateChange", s);
      return true;
    }
    buyUpgrade(key) {
      const s = this.state;
      const level = s.upgrades[key];
      const costs = UPGRADE_COSTS[key];
      if (level >= costs.length) return false;
      const cost = costs[level];
      if (s.florins < cost) {
        this.emitFloat(s.player.x, 360, `Need ${cost} Florins`, "#b6322a");
        return false;
      }
      s.florins -= cost;
      s.upgrades[key] = level + 1;
      s.efficiency = Number((s.efficiency + 0.85).toFixed(2));
      this.recalcBookCost();
      this.emit("sfx", "coin");
      const names = {
        castingMold: "Precision Hand-Mold",
        oilInk: "Linseed Oil Ink",
        oakScrew: "Reinforced Oak Screw"
      };
      this.emitFloat(s.player.x, 345, `Upgraded ${names[key]} Lv.${level + 1}!`, "#f2c85b");
      this.emit("stateChange", s);
      return true;
    }
    dispatchApprentice(supply) {
      const s = this.state;
      if (s.screen !== "playing") return false;
      if (s.apprentice.status !== "idle") {
        this.emitFloat(STATIONS[3].worldX, 375, "Apprentice is on an errand!", "#d4a346");
        return false;
      }
      const offer = SUPPLY_OFFERS[supply];
      if (s.florins < offer.cost) {
        this.emitFloat(STATIONS[3].worldX, 375, `Need ${offer.cost} Florins!`, "#b6322a");
        return false;
      }
      s.florins -= offer.cost;
      s.apprentice.status = "departing";
      s.apprentice.order = supply;
      s.apprentice.timer = 0;
      s.apprentice.facing = -1;
      this.emit("sfx", "coin");
      this.emitFloat(STATIONS[3].worldX, 370, `Sent for ${offer.label}`, "#f3e4c3");
      this.emit("stateChange", s);
      return true;
    }
    mixInLatin() {
      const s = this.state;
      if (s.screen !== "playing") return false;
      if (s.suspicion <= 0) {
        this.emitFloat(STATIONS[4].worldX, 365, "Suspicion is already 0%!", "#7ce08f");
        return false;
      }
      const freeWithLatin = s.latinPrinted >= 6;
      if (!freeWithLatin && s.florins < 10) {
        this.emitFloat(STATIONS[4].worldX, 365, "Need 10 fl. or Latin folios!", "#b6322a");
        return false;
      }
      if (!freeWithLatin) s.florins -= 10;
      s.suspicion = Math.max(0, s.suspicion - 38);
      s.player.workTimer = 0.5;
      this.emit("sfx", "parchment");
      this.emitFloat(STATIONS[4].worldX, 360, "Mixed tracts into Latin stacks! (-38% Suspicion)", "#7ce08f");
      this.emit("stateChange", s);
      return true;
    }
    toggleHideBlocks() {
      const s = this.state;
      if (s.screen !== "playing") return false;
      s.hiddenBlocks = !s.hiddenBlocks;
      s.player.workTimer = 0.45;
      if (s.hiddenBlocks) {
        s.suspicion = Math.max(0, s.suspicion - 48);
        if (s.lockedFrame === "vernacular") {
          s.lockedFrame = null;
          s.frameDurability = 0;
        }
        this.emit("sfx", "clink");
        this.emitFloat(STATIONS[4].worldX, 360, "Type blocks hidden in drawer! (-48%)", "#7ce08f");
      } else {
        this.emit("sfx", "clink");
        this.emitFloat(STATIONS[4].worldX, 360, "Type blocks restored to desk", "#e9b244");
      }
      this.emit("stateChange", s);
      return true;
    }
    step(dt) {
      if (this.paused || this.state.screen !== "playing") return;
      const s = this.state;
      const clampedDt = Math.min(dt, 0.1);
      s.weekTimer += clampedDt;
      if (s.weekTimer >= 8) {
        s.weekTimer -= 8;
        s.week += 1;
        if (s.suspicion > 0 && !s.inspector.active) {
          s.suspicion = Math.max(0, s.suspicion - 2);
        }
      }
      const speed = 290;
      if (s.player.workTimer > 0) {
        s.player.workTimer = Math.max(0, s.player.workTimer - clampedDt);
      }
      let moved = false;
      if (this.moveInput !== 0) {
        s.player.x = Math.max(150, Math.min(WORLD_WIDTH - 120, s.player.x + this.moveInput * speed * clampedDt));
        s.player.facing = this.moveInput > 0 ? 1 : -1;
        moved = true;
      } else if (s.player.targetX !== null) {
        const dx = s.player.targetX - s.player.x;
        if (Math.abs(dx) <= 10) {
          s.player.x = s.player.targetX;
          s.player.targetX = null;
        } else {
          const dir = dx > 0 ? 1 : -1;
          s.player.x += dir * speed * clampedDt;
          s.player.facing = dir;
          moved = true;
        }
      }
      s.player.moving = moved;
      let closest = STATIONS[0];
      let bestDist = Infinity;
      for (const st of STATIONS) {
        const d = Math.abs(s.player.x - st.worldX);
        if (d < bestDist) {
          bestDist = d;
          closest = st;
        }
      }
      if (s.player.activeStation !== closest.id) {
        s.player.activeStation = closest.id;
      }
      if (s.pressPull.cooldown > 0) {
        s.pressPull.cooldown = Math.max(0, s.pressPull.cooldown - clampedDt);
      }
      if (s.pressPull.holding) {
        s.pressPull.charge = Math.min(1, s.pressPull.charge + clampedDt * 0.92);
        if (s.pressPull.charge >= 1) {
          this.releasePressPull(false);
        }
      }
      this.updateApprentice(clampedDt);
      this.updateInspector(clampedDt);
      this.updateWaves(clampedDt);
      this.emit("stateChange", s);
    }
    updateApprentice(dt) {
      const a = this.state.apprentice;
      const benchX = STATIONS[3].worldX - 75;
      const walkSpeed = 240;
      if (a.status === "departing") {
        a.facing = -1;
        a.x -= walkSpeed * dt;
        if (a.x <= DOOR_X) {
          a.x = DOOR_X;
          a.status = "away";
          a.timer = a.duration;
        }
      } else if (a.status === "away") {
        a.timer -= dt;
        if (a.timer <= 0) {
          a.status = "returning";
          a.facing = 1;
        }
      } else if (a.status === "returning") {
        a.facing = 1;
        a.x += walkSpeed * dt;
        if (a.x >= benchX) {
          a.x = benchX;
          a.status = "idle";
          if (a.order) {
            const offer = SUPPLY_OFFERS[a.order];
            this.state[a.order] += offer.amount;
            this.emit("sfx", "parchment");
            this.emitFloat(STATIONS[3].worldX, 365, `+${offer.amount} ${offer.label} delivered!`, "#7ce08f");
            a.order = null;
          }
        }
      }
    }
    updateInspector(dt) {
      const s = this.state;
      const insp = s.inspector;
      const inspectX = STATIONS[1].worldX + 95;
      const walkSpeed = 145;
      if (!insp.active) {
        if (s.booksPrinted > 0) {
          const rate = 1 + s.suspicion / 60;
          insp.cooldown -= dt * rate;
          if (insp.cooldown <= 0) {
            insp.active = true;
            insp.phase = "entering";
            insp.x = DOOR_X;
            insp.facing = 1;
            insp.fineApplied = false;
            this.emit("sfx", "bell");
            this.emit("inspectorEvent", {
              type: "arriving",
              message: "Church Inspector approaching! Hide vernacular type or mix stacks at Book Stacks!"
            });
          }
        }
        return;
      }
      if (insp.phase === "entering") {
        insp.x += walkSpeed * dt;
        if (insp.x >= inspectX) {
          insp.x = inspectX;
          insp.phase = "inspecting";
          insp.timer = 11.5;
        }
      } else if (insp.phase === "inspecting") {
        insp.timer -= dt;
        if (insp.timer <= 0) {
          if (!insp.fineApplied) {
            insp.fineApplied = true;
            if (s.suspicion >= 45 && !s.hiddenBlocks) {
              const fine = Math.min(s.florins, 30);
              s.florins -= fine;
              s.suspicion = Math.max(10, s.suspicion - 35);
              if (s.lockedFrame === "vernacular") {
                s.lockedFrame = null;
                s.frameDurability = 0;
              }
              this.emit("sfx", "bell");
              this.emit("inspectorEvent", {
                type: "fined",
                message: `Inspector fined you ${fine} Florins for unlicensed vernacular pamphlets!`
              });
              this.emitFloat(inspectX, 340, `Fined -${fine} fl.!`, "#e05248");
            } else {
              const bonus = s.lockedFrame === "latin" ? 20 : 0;
              if (bonus > 0) {
                s.florins += bonus;
                this.emit("sfx", "coin");
              }
              this.emit("inspectorEvent", {
                type: "cleared",
                message: bonus > 0 ? "Inspector praised your Latin liturgy folios! (+20 fl. Abbey Patronage)" : "Inspector found nothing amiss and departed peacefully."
              });
              this.emitFloat(inspectX, 340, bonus > 0 ? "+20 fl. Patronage!" : "Inspection Passed!", "#7ce08f");
            }
          }
          insp.phase = "leaving";
          insp.facing = -1;
        }
      } else if (insp.phase === "leaving") {
        insp.x -= walkSpeed * dt;
        if (insp.x <= DOOR_X - 20) {
          insp.active = false;
          insp.phase = "absent";
          insp.cooldown = 36;
          this.emit("inspectorEvent", { type: "gone", message: "" });
        }
      }
    }
    spawnWavesFrom(fromId, edition, power, hop) {
      const origin = this.state.cities.find((c) => c.id === fromId);
      if (!origin) return;
      for (const neighborId of origin.neighbors) {
        this.state.waves.push({
          id: this.nextWaveId++,
          fromId,
          toId: neighborId,
          edition,
          progress: 0,
          speed: 0.28 + Math.min(0.25, this.state.efficiency * 0.03),
          power,
          hop
        });
      }
    }
    updateWaves(dt) {
      const s = this.state;
      const remaining = [];
      for (const w of s.waves) {
        w.progress += w.speed * dt;
        if (w.progress >= 1) {
          const dest = s.cities.find((c) => c.id === w.toId);
          if (dest) {
            const prevLit = dest.literacy;
            dest.literacy = Math.min(100, dest.literacy + w.power);
            if (prevLit < 50 && dest.literacy >= 50) {
              this.emit("waveArrived", `${dest.name} reached 50% literacy \u2014 printing guilds booming!`);
              this.emit("sfx", "wave");
            } else if (w.hop === 0) {
              this.emit("waveArrived", `Ideas reached ${dest.name}! (${Math.round(dest.literacy)}% literacy)`);
            }
            if (w.hop < 2 && dest.neighbors.length > 0) {
              this.spawnWavesFrom(dest.id, w.edition, w.power * 0.72, w.hop + 1);
            }
          }
          this.recalcEuropeLiteracy();
        } else {
          remaining.push(w);
        }
      }
      s.waves = remaining;
    }
    recalcBookCost() {
      const s = this.state;
      const divisor = 1 + (s.efficiency - 1) * 1.55 + s.booksPrinted / 55;
      const newCost = Math.max(4, Math.round(120 / divisor));
      if (newCost !== s.bookCost) {
        s.bookCost = newCost;
        s.costHistory.push(newCost);
        if (s.costHistory.length > 24) s.costHistory.shift();
      }
    }
    recalcEuropeLiteracy() {
      const s = this.state;
      const avg = s.cities.reduce((sum, c) => sum + c.literacy, 0) / s.cities.length;
      s.europeLiteracy = Math.round(avg);
      s.score = Math.round(s.booksPrinted * 5 + s.europeLiteracy * 25 + (120 - s.bookCost) * 4);
      if (s.europeLiteracy >= 75 && !s.victoryShown) {
        s.victoryShown = true;
        s.screen = "victory";
        this.emit("sfx", "wave");
        this.emit("screenChange", s.screen);
      }
    }
    emitFloat(x, y, text, color) {
      this.emit("floatingText", { x, y, text, color });
    }
  };

  // src/ui.ts
  var WorkshopUI = class {
    sim;
    audio;
    lastRenderedStation = null;
    lastControlSignature = "";
    waveBannerTimer = 0;
    // DOM refs
    titleOverlay = document.getElementById("title-overlay");
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    valFlorins = document.getElementById("val-florins");
    valBookCost = document.getElementById("val-bookcost");
    valSupplies = document.getElementById("val-supplies");
    valType = document.getElementById("val-type");
    valLiteracy = document.getElementById("val-literacy");
    valSuspicion = document.getElementById("val-suspicion");
    valDate = document.getElementById("val-date");
    tutorialRibbon = document.getElementById("tutorial-ribbon");
    inspectorRibbon = document.getElementById("inspector-ribbon");
    waveRibbon = document.getElementById("wave-ribbon");
    stationName = document.getElementById("station-name");
    stationDesc = document.getElementById("station-desc");
    stationControls = document.getElementById("station-controls");
    pressGaugeWrap = document.getElementById("press-gauge-wrap");
    pressGaugeFill = document.getElementById("press-gauge-fill");
    pressGaugeLabel = document.getElementById("press-gauge-label");
    mapModal = document.getElementById("map-modal");
    mapCost = document.getElementById("map-cost");
    mapEff = document.getElementById("map-eff");
    mapBooks = document.getElementById("map-books");
    mapLit = document.getElementById("map-lit");
    helpModal = document.getElementById("help-modal");
    endModal = document.getElementById("end-modal");
    endTitle = document.getElementById("end-title");
    endBody = document.getElementById("end-body");
    btnMute = document.getElementById("btn-mute");
    navChips = [];
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.navChips = Array.from(document.querySelectorAll(".nav-chip"));
      this.bindEvents();
      this.sync(sim.state);
    }
    bindEvents() {
      document.getElementById("btn-start").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click");
        this.sim.startGame();
      });
      document.getElementById("btn-map").addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.toggleMap();
      });
      document.getElementById("btn-close-map").addEventListener("click", () => {
        this.sim.toggleMap(false);
      });
      document.getElementById("btn-help").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.helpModal.classList.toggle("open");
      });
      document.getElementById("btn-close-help").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.helpModal.classList.remove("open");
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "Sound";
      });
      document.getElementById("btn-continue").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.endModal.classList.remove("open");
        this.sim.state.screen = "playing";
        this.sim.emit("screenChange", "playing");
      });
      document.getElementById("btn-restart").addEventListener("click", () => {
        this.audio.playSfx("click");
        this.endModal.classList.remove("open");
        this.sim.reset(true);
      });
      for (const chip of this.navChips) {
        chip.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          const st = chip.dataset.station;
          this.sim.walkToStation(st);
        });
      }
      this.sim.on("stateChange", (s) => this.sync(s));
      this.sim.on("screenChange", (screen) => {
        if (screen === "victory") {
          this.endTitle.textContent = "European Mass Literacy Achieved!";
          const s = this.sim.state;
          this.endBody.innerHTML = `Meister Kaspar's Mainz workshop transformed Europe in just <b>${s.week} weeks</b>!<br/>Per-book cost plunged from <b>120 fl.</b> to <b>${s.bookCost} fl.</b>, with <b>${s.booksPrinted}</b> books printed and <b>${s.europeLiteracy}%</b> average European literacy.`;
          this.endModal.classList.add("open");
        } else {
          this.endModal.classList.remove("open");
        }
        this.sync(this.sim.state);
      });
      this.sim.on("inspectorEvent", (ev) => {
        if (ev.type === "gone" || !ev.message) {
          this.inspectorRibbon.classList.remove("show");
        } else {
          this.inspectorRibbon.textContent = ev.message;
          this.inspectorRibbon.classList.add("show");
        }
      });
      this.sim.on("waveArrived", (msg) => {
        this.waveRibbon.textContent = msg;
        this.waveRibbon.classList.add("show");
        this.waveBannerTimer = 4.2;
      });
    }
    tick(dt) {
      if (this.waveBannerTimer > 0) {
        this.waveBannerTimer -= dt;
        if (this.waveBannerTimer <= 0) {
          this.waveRibbon.classList.remove("show");
        }
      }
    }
    sync(s) {
      const playing = s.screen === "playing" || s.screen === "victory";
      this.titleOverlay.classList.toggle("hidden", s.screen !== "title");
      this.hudTop.classList.toggle("visible", playing);
      this.hudBottom.classList.toggle("visible", playing);
      this.mapModal.classList.toggle("open", s.mapOpen && playing);
      this.valFlorins.textContent = `${s.florins} fl.`;
      this.valBookCost.textContent = `${s.bookCost} fl.`;
      this.valBookCost.classList.toggle("cost-low", s.bookCost <= 40);
      this.valSupplies.textContent = `${s.metal} / ${s.paper} / ${s.ink}`;
      this.valSupplies.classList.toggle("warn", s.metal < 8 || s.paper < 4 || s.ink < 3);
      const frameText = s.lockedFrame ? `${s.lockedFrame === "latin" ? "Latin" : "Vernac."} (${s.frameDurability})` : "None";
      this.valType.textContent = `${s.sorts} / ${frameText}`;
      this.valLiteracy.textContent = `${s.europeLiteracy}%`;
      this.valSuspicion.textContent = `${Math.round(s.suspicion)}%`;
      this.valSuspicion.classList.toggle("warn", s.suspicion >= 45);
      const year = 1450 + Math.floor((s.week - 1) / 52);
      const wk = (s.week - 1) % 52 + 1;
      this.valDate.textContent = `${year} Wk ${wk}`;
      if (s.mapOpen) {
        this.mapCost.textContent = `120 fl. -> ${s.bookCost} fl.`;
        this.mapEff.textContent = `${s.efficiency.toFixed(1)}x`;
        this.mapBooks.textContent = `${s.booksPrinted} (${s.vernacularPrinted} Vernac.)`;
        this.mapLit.textContent = `${s.europeLiteracy}% / 75% Goal`;
      }
      const tutorialPrompts = [
        'Step 1: At the Type Foundry, click "Cast Letter Sorts" to pour molten lead-tin-antimony.',
        "Step 2: Move right to the Composing Desk and lock a Latin or Vernacular type frame.",
        'Step 3: Walk to the Oak Screw Press and hold "Pull Press Bar" (or Space) into the gold zone!',
        'Step 4: Open "Europe Map (M)" to watch your books lower prices & ripple literacy across cities!'
      ];
      if (playing && s.tutorialStep < tutorialPrompts.length) {
        this.tutorialRibbon.textContent = tutorialPrompts[s.tutorialStep];
        this.tutorialRibbon.classList.add("show");
      } else {
        this.tutorialRibbon.classList.remove("show");
      }
      const activeSt = s.player.activeStation;
      for (const chip of this.navChips) {
        chip.classList.toggle("current", chip.dataset.station === activeSt);
      }
      const isPress = activeSt === "press";
      this.pressGaugeWrap.classList.toggle("show", isPress);
      if (isPress) {
        this.pressGaugeFill.style.width = `${Math.round(s.pressPull.charge * 100)}%`;
        this.pressGaugeLabel.textContent = s.pressPull.holding ? s.pressPull.charge >= 0.65 && s.pressPull.charge <= 0.89 ? "RELEASE!" : "Pulling..." : s.lockedFrame ? "Hold Bar" : "No Frame";
      }
      const sig = [
        activeSt,
        s.metal >= 8,
        s.sorts >= 10,
        s.paper >= 4,
        s.ink >= 1,
        s.lockedFrame ?? "none",
        s.selectedEdition,
        s.apprentice.status,
        s.hiddenBlocks,
        s.upgrades.castingMold,
        s.upgrades.oilInk,
        s.upgrades.oakScrew,
        s.florins >= 10,
        s.florins >= 18,
        s.florins >= 45,
        s.florins >= 70
      ].join("|");
      if (activeSt !== this.lastRenderedStation || sig !== this.lastControlSignature) {
        this.lastRenderedStation = activeSt;
        this.lastControlSignature = sig;
        this.renderStationControls(s, activeSt);
      }
    }
    renderStationControls(s, stationId) {
      const cfg = STATIONS.find((st) => st.id === stationId);
      this.stationName.textContent = cfg.name;
      this.stationDesc.textContent = cfg.desc;
      this.stationControls.innerHTML = "";
      const addBtn = (label, cls, disabled, onClick) => {
        const b = document.createElement("button");
        b.className = `woodcut-btn ${cls}`.trim();
        b.textContent = label;
        b.disabled = disabled;
        b.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          onClick();
        });
        this.stationControls.appendChild(b);
        return b;
      };
      if (stationId === "foundry") {
        const yieldAmt = 12 + s.upgrades.castingMold * 4;
        addBtn(
          `Cast Letter Sorts (-8 Metal -> +${yieldAmt})`,
          "primary",
          s.metal < 8,
          () => this.sim.castSorts()
        );
        const lv = s.upgrades.castingMold;
        if (lv < UPGRADE_COSTS.castingMold.length) {
          const cost = UPGRADE_COSTS.castingMold[lv];
          addBtn(
            `Upgrade Hand-Mold Lv.${lv + 1} (${cost} fl.)`,
            "gold",
            s.florins < cost,
            () => this.sim.buyUpgrade("castingMold")
          );
        }
      } else if (stationId === "composing") {
        addBtn(
          "Latin Scholarly (+44 fl., Safe)",
          s.selectedEdition === "latin" ? "active" : "",
          false,
          () => this.sim.setEdition("latin")
        );
        addBtn(
          "Vernacular Handbook (High Literacy!)",
          s.selectedEdition === "vernacular" ? "active" : "",
          false,
          () => this.sim.setEdition("vernacular")
        );
        addBtn(
          `Lock ${s.selectedEdition === "latin" ? "Latin" : "Vernacular"} Frame (-10 Sorts)`,
          "primary",
          s.sorts < 10,
          () => this.sim.lockFrame(s.selectedEdition)
        );
        const lv = s.upgrades.oilInk;
        if (lv < UPGRADE_COSTS.oilInk.length) {
          const cost = UPGRADE_COSTS.oilInk[lv];
          addBtn(
            `Oil-Based Ink Lv.${lv + 1} (${cost} fl.)`,
            "gold",
            s.florins < cost,
            () => this.sim.buyUpgrade("oilInk")
          );
        }
      } else if (stationId === "press") {
        const pullBtn = document.createElement("button");
        pullBtn.className = "woodcut-btn primary";
        pullBtn.textContent = "Hold to Pull Press Bar (Space)";
        pullBtn.disabled = !s.lockedFrame || s.paper < 4 || s.ink < 1;
        const startPull = (e) => {
          e.preventDefault();
          this.audio.unlockAndStartBgm();
          this.sim.startPressPull();
        };
        const endPull = (e) => {
          e.preventDefault();
          this.sim.releasePressPull(false);
        };
        pullBtn.addEventListener("pointerdown", startPull);
        pullBtn.addEventListener("pointerup", endPull);
        pullBtn.addEventListener("pointerleave", () => {
          if (this.sim.state.pressPull.holding) this.sim.releasePressPull(false);
        });
        this.stationControls.appendChild(pullBtn);
        const lv = s.upgrades.oakScrew;
        if (lv < UPGRADE_COSTS.oakScrew.length) {
          const cost = UPGRADE_COSTS.oakScrew[lv];
          addBtn(
            `Upgrade Oak Screw Lv.${lv + 1} (${cost} fl.)`,
            "gold",
            s.florins < cost,
            () => this.sim.buyUpgrade("oakScrew")
          );
        }
      } else if (stationId === "supplies") {
        const busy = s.apprentice.status !== "idle";
        ["metal", "paper", "ink"].forEach((key) => {
          const offer = SUPPLY_OFFERS[key];
          addBtn(
            busy ? `Apprentice ${s.apprentice.status}...` : `Trade ${offer.label} (${offer.cost} fl. -> +${offer.amount})`,
            "primary",
            busy || s.florins < offer.cost,
            () => this.sim.dispatchApprentice(key)
          );
        });
      } else if (stationId === "hiding") {
        const freeLatin = s.latinPrinted >= 6;
        addBtn(
          freeLatin ? "Mix in Latin Folios (Free, -38% Suspicion)" : "Mix in Latin Folios (10 fl., -38% Susp.)",
          "primary",
          s.suspicion <= 0 || !freeLatin && s.florins < 10,
          () => this.sim.mixInLatin()
        );
        addBtn(
          s.hiddenBlocks ? "Unhide Vernacular Type Blocks" : "Hide Type Blocks in Drawer (-48% Susp.)",
          s.hiddenBlocks ? "gold" : "",
          false,
          () => this.sim.toggleHideBlocks()
        );
      }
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
      if (submitter._renderOptions) {
        submitter._renderOptions.wrapFrame = !hwRepeat;
      }
      if (hwRepeat && this.uvMatrix) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function boot() {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    const audio = new WorkshopAudio();
    void audio.preload();
    const sim = new WorkshopSim();
    sim.on("sfx", (key) => {
      audio.playSfx(key);
    });
    const ui = new WorkshopUI(sim, audio);
    const mapCanvas = document.getElementById("europe-map-canvas");
    const mapRenderer = new EuropeMapRenderer(mapCanvas);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1c120b",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: "100%",
        height: "100%"
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: (g) => {
          enableTileSpriteHardwareRepeat(g);
          g.canvas?.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }
      },
      scene: [new WorkshopScene(sim, audio)]
    });
    game.events.on("workshopReady", () => {
      const startBtn = document.getElementById("btn-start");
      if (startBtn) {
        startBtn.disabled = false;
        startBtn.textContent = "Enter the Workshop";
      }
    });
    let lastTime = performance.now();
    const overlayLoop = (now) => {
      const dt = Math.min((now - lastTime) / 1e3, 0.1);
      lastTime = now;
      ui.tick(dt);
      if (sim.state.mapOpen) {
        mapRenderer.render(sim.state, dt);
      }
      requestAnimationFrame(overlayLoop);
    };
    requestAnimationFrame(overlayLoop);
    const stateProxy = {
      get screen() {
        return sim.state.screen;
      },
      get score() {
        return sim.state.score;
      },
      get lives() {
        return Math.max(0, Math.round(100 - sim.state.suspicion));
      },
      get player() {
        return { x: Math.round(sim.state.player.x), station: sim.state.player.activeStation };
      },
      get florins() {
        return sim.state.florins;
      },
      get bookCost() {
        return sim.state.bookCost;
      },
      get europeLiteracy() {
        return sim.state.europeLiteracy;
      },
      get booksPrinted() {
        return sim.state.booksPrinted;
      },
      get suspicion() {
        return Math.round(sim.state.suspicion);
      }
    };
    window.game = {
      state: stateProxy,
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        if (sim.state.mapOpen) {
          mapRenderer.render(sim.state, seconds);
        }
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        sim.startGame();
      },
      toggleMap(open) {
        sim.toggleMap(open);
        if (sim.state.mapOpen) {
          mapRenderer.render(sim.state, 0.016);
        }
      },
      doAction(action, arg) {
        if (action === "walk" && arg) sim.walkToStation(arg);
        else if (action === "cast") sim.castSorts();
        else if (action === "compose") sim.lockFrame(arg || "vernacular");
        else if (action === "press") sim.releasePressPull(true);
        else if (action === "dispatch" && arg) sim.dispatchApprentice(arg);
        else if (action === "mix") sim.mixInLatin();
        else if (action === "hide") sim.toggleHideBlocks();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXJORWtldS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9tYXBSZW5kZXJlci50cyIsICIuLi9zcmMvc2NlbmVzL1dvcmtzaG9wU2NlbmUudHMiLCAiLi4vc3JjL2NvbmZpZy50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgV29ya3Nob3BBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgRXVyb3BlTWFwUmVuZGVyZXIgfSBmcm9tICcuL21hcFJlbmRlcmVyJztcbmltcG9ydCB7IFdvcmtzaG9wU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Xb3Jrc2hvcFNjZW5lJztcbmltcG9ydCB7IFdvcmtzaG9wU2ltIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFdvcmtzaG9wVUkgfSBmcm9tICcuL3VpJztcbmltcG9ydCB7IEVkaXRpb25UeXBlLCBTdGF0aW9uSWQsIFN1cHBseVR5cGUgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgdW5rbm93biBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKG5hbWU6IHN0cmluZykgPT4gdW5rbm93biB9IH0pPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpIGFzIHsgX3JlbmRlck9wdGlvbnM/OiB7IHdyYXBGcmFtZTogYm9vbGVhbiB9IH0gfCB1bmRlZmluZWQ7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJykgYXNcbiAgICB8IHtcbiAgICAgICAgX2h3UmVwZWF0UGF0Y2hlZD86IGJvb2xlYW47XG4gICAgICAgIHJ1bjogKGN0eDogdW5rbm93biwgZ286IHsgaXNDcm9wcGVkPzogYm9vbGVhbiB9LCBlbDogdW5rbm93bikgPT4gdm9pZDtcbiAgICAgICAgZnJhbWU/OiB7XG4gICAgICAgICAgc291cmNlPzogeyBnbFRleHR1cmU/OiB7IHdyYXBTOiBudW1iZXI7IHdyYXBUOiBudW1iZXIgfSB9O1xuICAgICAgICAgIHUwOiBudW1iZXI7XG4gICAgICAgICAgdjA6IG51bWJlcjtcbiAgICAgICAgICB1MTogbnVtYmVyO1xuICAgICAgICAgIHYxOiBudW1iZXI7XG4gICAgICAgIH07XG4gICAgICAgIHV2TWF0cml4PzogeyBxdWFkOiBudW1iZXJbXSB9O1xuICAgICAgfVxuICAgIHwgdW5kZWZpbmVkO1xuXG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAoY3R4LCBnbywgZWwpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgaWYgKHN1Ym1pdHRlci5fcmVuZGVyT3B0aW9ucykge1xuICAgICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICB9XG4gICAgaWYgKGh3UmVwZWF0ICYmIHRoaXMudXZNYXRyaXgpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBXb3Jrc2hvcEF1ZGlvKCk7XG4gIHZvaWQgYXVkaW8ucHJlbG9hZCgpO1xuXG4gIGNvbnN0IHNpbSA9IG5ldyBXb3Jrc2hvcFNpbSgpO1xuICBzaW0ub24oJ3NmeCcsIChrZXk6ICdzaXp6bGUnIHwgJ2NsaW5rJyB8ICdwcmVzcycgfCAncGFyY2htZW50JyB8ICdjb2luJyB8ICdiZWxsJyB8ICd3YXZlJyB8ICdjbGljaycpID0+IHtcbiAgICBhdWRpby5wbGF5U2Z4KGtleSk7XG4gIH0pO1xuXG4gIGNvbnN0IHVpID0gbmV3IFdvcmtzaG9wVUkoc2ltLCBhdWRpbyk7XG4gIGNvbnN0IG1hcENhbnZhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldXJvcGUtbWFwLWNhbnZhcycpIGFzIEhUTUxDYW52YXNFbGVtZW50O1xuICBjb25zdCBtYXBSZW5kZXJlciA9IG5ldyBFdXJvcGVNYXBSZW5kZXJlcihtYXBDYW52YXMpO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFjMTIwYicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogJzEwMCUnLFxuICAgICAgaGVpZ2h0OiAnMTAwJScsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgcG9zdEJvb3Q6IChnKSA9PiB7XG4gICAgICAgIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnKTtcbiAgICAgICAgZy5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH0sXG4gICAgc2NlbmU6IFtuZXcgV29ya3Nob3BTY2VuZShzaW0sIGF1ZGlvKV0sXG4gIH0pO1xuXG4gIGdhbWUuZXZlbnRzLm9uKCd3b3Jrc2hvcFJlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IHN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoc3RhcnRCdG4pIHtcbiAgICAgIHN0YXJ0QnRuLmRpc2FibGVkID0gZmFsc2U7XG4gICAgICBzdGFydEJ0bi50ZXh0Q29udGVudCA9ICdFbnRlciB0aGUgV29ya3Nob3AnO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gRHJpdmUgVUkgYmFubmVyIHRpbWVyIGFuZCBsaXZlIEV1cm9wZSBtYXAgY2FudmFzIHdoZW4gb3BlblxuICBsZXQgbGFzdFRpbWUgPSBwZXJmb3JtYW5jZS5ub3coKTtcbiAgY29uc3Qgb3ZlcmxheUxvb3AgPSAobm93OiBudW1iZXIpID0+IHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKChub3cgLSBsYXN0VGltZSkgLyAxMDAwLCAwLjEpO1xuICAgIGxhc3RUaW1lID0gbm93O1xuICAgIHVpLnRpY2soZHQpO1xuICAgIGlmIChzaW0uc3RhdGUubWFwT3Blbikge1xuICAgICAgbWFwUmVuZGVyZXIucmVuZGVyKHNpbS5zdGF0ZSwgZHQpO1xuICAgIH1cbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUob3ZlcmxheUxvb3ApO1xuICB9O1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUob3ZlcmxheUxvb3ApO1xuXG4gIC8vIEV4cG9zZSB0eXBlZCB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGRldGVybWluaXN0aWMgcGxheXRlc3QgJiBpbnNwZWN0aW9uXG4gIGNvbnN0IHN0YXRlUHJveHkgPSB7XG4gICAgZ2V0IHNjcmVlbigpIHtcbiAgICAgIHJldHVybiBzaW0uc3RhdGUuc2NyZWVuO1xuICAgIH0sXG4gICAgZ2V0IHNjb3JlKCkge1xuICAgICAgcmV0dXJuIHNpbS5zdGF0ZS5zY29yZTtcbiAgICB9LFxuICAgIGdldCBsaXZlcygpIHtcbiAgICAgIHJldHVybiBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKDEwMCAtIHNpbS5zdGF0ZS5zdXNwaWNpb24pKTtcbiAgICB9LFxuICAgIGdldCBwbGF5ZXIoKSB7XG4gICAgICByZXR1cm4geyB4OiBNYXRoLnJvdW5kKHNpbS5zdGF0ZS5wbGF5ZXIueCksIHN0YXRpb246IHNpbS5zdGF0ZS5wbGF5ZXIuYWN0aXZlU3RhdGlvbiB9O1xuICAgIH0sXG4gICAgZ2V0IGZsb3JpbnMoKSB7XG4gICAgICByZXR1cm4gc2ltLnN0YXRlLmZsb3JpbnM7XG4gICAgfSxcbiAgICBnZXQgYm9va0Nvc3QoKSB7XG4gICAgICByZXR1cm4gc2ltLnN0YXRlLmJvb2tDb3N0O1xuICAgIH0sXG4gICAgZ2V0IGV1cm9wZUxpdGVyYWN5KCkge1xuICAgICAgcmV0dXJuIHNpbS5zdGF0ZS5ldXJvcGVMaXRlcmFjeTtcbiAgICB9LFxuICAgIGdldCBib29rc1ByaW50ZWQoKSB7XG4gICAgICByZXR1cm4gc2ltLnN0YXRlLmJvb2tzUHJpbnRlZDtcbiAgICB9LFxuICAgIGdldCBzdXNwaWNpb24oKSB7XG4gICAgICByZXR1cm4gTWF0aC5yb3VuZChzaW0uc3RhdGUuc3VzcGljaW9uKTtcbiAgICB9LFxuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiBzdGF0ZVByb3h5LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgIH1cbiAgICAgIGlmIChzaW0uc3RhdGUubWFwT3Blbikge1xuICAgICAgICBtYXBSZW5kZXJlci5yZW5kZXIoc2ltLnN0YXRlLCBzZWNvbmRzKTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnQoKSB7XG4gICAgICBzaW0uc3RhcnRHYW1lKCk7XG4gICAgfSxcbiAgICB0b2dnbGVNYXAob3Blbj86IGJvb2xlYW4pIHtcbiAgICAgIHNpbS50b2dnbGVNYXAob3Blbik7XG4gICAgICBpZiAoc2ltLnN0YXRlLm1hcE9wZW4pIHtcbiAgICAgICAgbWFwUmVuZGVyZXIucmVuZGVyKHNpbS5zdGF0ZSwgMC4wMTYpO1xuICAgICAgfVxuICAgIH0sXG4gICAgZG9BY3Rpb24oYWN0aW9uOiBzdHJpbmcsIGFyZz86IHN0cmluZykge1xuICAgICAgaWYgKGFjdGlvbiA9PT0gJ3dhbGsnICYmIGFyZykgc2ltLndhbGtUb1N0YXRpb24oYXJnIGFzIFN0YXRpb25JZCk7XG4gICAgICBlbHNlIGlmIChhY3Rpb24gPT09ICdjYXN0Jykgc2ltLmNhc3RTb3J0cygpO1xuICAgICAgZWxzZSBpZiAoYWN0aW9uID09PSAnY29tcG9zZScpIHNpbS5sb2NrRnJhbWUoKGFyZyBhcyBFZGl0aW9uVHlwZSkgfHwgJ3Zlcm5hY3VsYXInKTtcbiAgICAgIGVsc2UgaWYgKGFjdGlvbiA9PT0gJ3ByZXNzJykgc2ltLnJlbGVhc2VQcmVzc1B1bGwodHJ1ZSk7XG4gICAgICBlbHNlIGlmIChhY3Rpb24gPT09ICdkaXNwYXRjaCcgJiYgYXJnKSBzaW0uZGlzcGF0Y2hBcHByZW50aWNlKGFyZyBhcyBTdXBwbHlUeXBlKTtcbiAgICAgIGVsc2UgaWYgKGFjdGlvbiA9PT0gJ21peCcpIHNpbS5taXhJbkxhdGluKCk7XG4gICAgICBlbHNlIGlmIChhY3Rpb24gPT09ICdoaWRlJykgc2ltLnRvZ2dsZUhpZGVCbG9ja3MoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBXb3Jrc2hvcEF1ZGlvIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdpbmtfbW92YWJsZV90eXBlX211dGUnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA1NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vd29ya3Nob3BfYmdtLm1wMycsXG4gICAgICBzaXp6bGU6ICdhc3NldHMvYXVkaW8vc2Z4X3NpenpsZS53YXYnLFxuICAgICAgY2xpbms6ICdhc3NldHMvYXVkaW8vc2Z4X3R5cGVfY2xpbmsud2F2JyxcbiAgICAgIHByZXNzOiAnYXNzZXRzL2F1ZGlvL3NmeF9wcmVzc190aHVkLndhdicsXG4gICAgICBwYXJjaG1lbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3BhcmNobWVudC53YXYnLFxuICAgICAgY29pbjogJ2Fzc2V0cy9hdWRpby9zZnhfY29pbi53YXYnLFxuICAgICAgYmVsbDogJ2Fzc2V0cy9hdWRpby9zZnhfaW5zcGVjdG9yX2JlbGwud2F2JyxcbiAgICAgIHdhdmU6ICdhc3NldHMvYXVkaW8vc2Z4X3dhdmVfY2hpbWUud2F2JyxcbiAgICAgIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF91aV9jbGljay53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngoXG4gICAga2V5OiAnc2l6emxlJyB8ICdjbGluaycgfCAncHJlc3MnIHwgJ3BhcmNobWVudCcgfCAnY29pbicgfCAnYmVsbCcgfCAnd2F2ZScgfCAnY2xpY2snLFxuICAgIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH1cbiAgKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7XG4gICAgICB2b2x1bWU6IG9wdHM/LnZvbHVtZSA/PyAwLjY1LFxuICAgICAgaml0dGVyOiBvcHRzPy5qaXR0ZXIgPz8gMC4wNixcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBXb3Jrc2hvcFN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBFdXJvcGVNYXBSZW5kZXJlciB7XG4gIHByaXZhdGUgY2FudmFzOiBIVE1MQ2FudmFzRWxlbWVudDtcbiAgcHJpdmF0ZSBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRDtcbiAgcHJpdmF0ZSBwdWxzZVRpbWUgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQpIHtcbiAgICB0aGlzLmNhbnZhcyA9IGNhbnZhcztcbiAgICBjb25zdCBjdHggPSBjYW52YXMuZ2V0Q29udGV4dCgnMmQnKTtcbiAgICBpZiAoIWN0eCkgdGhyb3cgbmV3IEVycm9yKCdDb3VsZCBub3QgYWNxdWlyZSAyRCBjb250ZXh0IGZvciBFdXJvcGUgbWFwJyk7XG4gICAgdGhpcy5jdHggPSBjdHg7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHN0YXRlOiBXb3Jrc2hvcFN0YXRlLCBkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5wdWxzZVRpbWUgKz0gZHQ7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgdyA9IHRoaXMuY2FudmFzLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLmNhbnZhcy5oZWlnaHQ7XG5cbiAgICAvLyAxLiBBZ2VkIHBhcmNobWVudCBvY2VhbiAmIGxhbmQgYmFja2Ryb3BcbiAgICBjb25zdCBiZ0dyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQodyAqIDAuNDgsIGggKiAwLjQ1LCA0MCwgdyAqIDAuNSwgaCAqIDAuNSwgdyAqIDAuNjUpO1xuICAgIGJnR3JhZC5hZGRDb2xvclN0b3AoMCwgJyNmNGU0YmYnKTtcbiAgICBiZ0dyYWQuYWRkQ29sb3JTdG9wKDEsICcjZDNiNTgxJyk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGJnR3JhZDtcbiAgICBjdHguZmlsbFJlY3QoMCwgMCwgdywgaCk7XG5cbiAgICAvLyBTdWJ0bGUgY2FydG9ncmFwaGljIHJodW1iIGxpbmVzXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg5MiwgNTgsIDM0LCAwLjEyKSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY29uc3QgY3ggPSB3ICogMC40OTtcbiAgICBjb25zdCBjeSA9IGggKiAwLjQ0O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTY7IGkrKykge1xuICAgICAgY29uc3QgYW5nID0gKGkgLyAxNikgKiBNYXRoLlBJICogMjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8oY3gsIGN5KTtcbiAgICAgIGN0eC5saW5lVG8oY3ggKyBNYXRoLmNvcyhhbmcpICogdywgY3kgKyBNYXRoLnNpbihhbmcpICogdyk7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgfVxuICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAvLyAyLiBTdHlsaXplZCAxNXRoLWNlbnR1cnkgV2VzdGVybi9DZW50cmFsIEV1cm9wZSBsYW5kbWFzcyBzaWxob3VldHRlXG4gICAgY3R4LnNhdmUoKTtcbiAgICBjdHguZmlsbFN0eWxlID0gJyNlYWQ1YTYnO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjNmM0OTJiJztcbiAgICBjdHgubGluZVdpZHRoID0gMi4yO1xuXG4gICAgLy8gQ29udGluZW50YWwgRXVyb3BlXG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8odyAqIDAuMDgsIGggKiAwLjcyKTtcbiAgICBjdHgubGluZVRvKHcgKiAwLjE0LCBoICogMC41Nik7XG4gICAgY3R4LmxpbmVUbyh3ICogMC4yMiwgaCAqIDAuNDYpO1xuICAgIGN0eC5saW5lVG8odyAqIDAuMzQsIGggKiAwLjI2KTtcbiAgICBjdHgubGluZVRvKHcgKiAwLjQ4LCBoICogMC4xNCk7XG4gICAgY3R4LmxpbmVUbyh3ICogMC43NCwgaCAqIDAuMTQpO1xuICAgIGN0eC5saW5lVG8odyAqIDAuODgsIGggKiAwLjMyKTtcbiAgICBjdHgubGluZVRvKHcgKiAwLjg2LCBoICogMC43Nik7XG4gICAgY3R4LmxpbmVUbyh3ICogMC43MiwgaCAqIDAuODgpO1xuICAgIGN0eC5saW5lVG8odyAqIDAuNjAsIGggKiAwLjg2KTtcbiAgICBjdHgubGluZVRvKHcgKiAwLjU2LCBoICogMC43Mik7XG4gICAgY3R4LmxpbmVUbyh3ICogMC40NCwgaCAqIDAuNzUpO1xuICAgIGN0eC5saW5lVG8odyAqIDAuMjgsIGggKiAwLjgwKTtcbiAgICBjdHguY2xvc2VQYXRoKCk7XG4gICAgY3R4LmZpbGwoKTtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBCcml0YWluIGlzbGFuZFxuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHgubW92ZVRvKHcgKiAwLjA5LCBoICogMC4zNCk7XG4gICAgY3R4LmxpbmVUbyh3ICogMC4xNCwgaCAqIDAuMTIpO1xuICAgIGN0eC5saW5lVG8odyAqIDAuMjIsIGggKiAwLjE4KTtcbiAgICBjdHgubGluZVRvKHcgKiAwLjIyLCBoICogMC4zMyk7XG4gICAgY3R4LmxpbmVUbyh3ICogMC4xMiwgaCAqIDAuMzYpO1xuICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICBjdHguZmlsbCgpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIFJoaW5lICYgRGFudWJlIHJpdmVyIHN0cm9rZXNcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg3MiwgMTEwLCAxMjgsIDAuNDUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMztcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyh3ICogMC4zNiwgaCAqIDAuMzEpO1xuICAgIGN0eC5xdWFkcmF0aWNDdXJ2ZVRvKHcgKiAwLjQ3LCBoICogMC4zOSwgdyAqIDAuNDksIGggKiAwLjQ0KTtcbiAgICBjdHgucXVhZHJhdGljQ3VydmVUbyh3ICogMC40NiwgaCAqIDAuNTIsIHcgKiAwLjQ0LCBoICogMC42Mik7XG4gICAgY3R4LnN0cm9rZSgpO1xuICAgIGN0eC5yZXN0b3JlKCk7XG5cbiAgICAvLyAzLiBUcmFkZSAmIFByaW50IE5ldHdvcmsgUm91dGVzXG4gICAgY3R4LnNhdmUoKTtcbiAgICBmb3IgKGNvbnN0IGNpdHkgb2Ygc3RhdGUuY2l0aWVzKSB7XG4gICAgICBjb25zdCB4MSA9IGNpdHkubnggKiB3O1xuICAgICAgY29uc3QgeTEgPSBjaXR5Lm55ICogaDtcbiAgICAgIGZvciAoY29uc3QgbklkIG9mIGNpdHkubmVpZ2hib3JzKSB7XG4gICAgICAgIGNvbnN0IG5iID0gc3RhdGUuY2l0aWVzLmZpbmQoKGMpID0+IGMuaWQgPT09IG5JZCk7XG4gICAgICAgIGlmICghbmIpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCB4MiA9IG5iLm54ICogdztcbiAgICAgICAgY29uc3QgeTIgPSBuYi5ueSAqIGg7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDU4LCAzNiwgMjEsIDAuNDIpJztcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDIuNTtcbiAgICAgICAgY3R4LnNldExpbmVEYXNoKFs2LCA1XSk7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4Lm1vdmVUbyh4MSwgeTEpO1xuICAgICAgICBjdHgubGluZVRvKHgyLCB5Mik7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIH1cbiAgICB9XG4gICAgY3R4LnNldExpbmVEYXNoKFtdKTtcbiAgICBjdHgucmVzdG9yZSgpO1xuXG4gICAgLy8gNC4gQ29uY2VudHJpYyBsaXRlcmFjeSByaXBwbGUgZnJvbSBNYWluelxuICAgIGNvbnN0IG1haW56ID0gc3RhdGUuY2l0aWVzLmZpbmQoKGMpID0+IGMuaWQgPT09ICdtYWlueicpO1xuICAgIGlmIChtYWlueikge1xuICAgICAgY29uc3QgbXggPSBtYWluei5ueCAqIHc7XG4gICAgICBjb25zdCBteSA9IG1haW56Lm55ICogaDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHBoYXNlID0gKHRoaXMucHVsc2VUaW1lICogMC4zNSArIGkgKiAwLjMzKSAlIDE7XG4gICAgICAgIGNvbnN0IHIgPSAxOCArIHBoYXNlICogKDE2MCArIHN0YXRlLmV1cm9wZUxpdGVyYWN5ICogMi4yKTtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gYHJnYmEoMTg0LCA1NiwgNDcsICR7KDEgLSBwaGFzZSkgKiAwLjQyfSlgO1xuICAgICAgICBjdHgubGluZVdpZHRoID0gMi4yO1xuICAgICAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgICAgIGN0eC5hcmMobXgsIG15LCByLCAwLCBNYXRoLlBJICogMik7XG4gICAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA1LiBBY3RpdmUgSWRlYSAmIExpdGVyYWN5IFdhdmVzIHRyYXZlbGluZyBhbG9uZyBlZGdlc1xuICAgIGZvciAoY29uc3Qgd2F2ZSBvZiBzdGF0ZS53YXZlcykge1xuICAgICAgY29uc3QgZnJvbSA9IHN0YXRlLmNpdGllcy5maW5kKChjKSA9PiBjLmlkID09PSB3YXZlLmZyb21JZCk7XG4gICAgICBjb25zdCB0byA9IHN0YXRlLmNpdGllcy5maW5kKChjKSA9PiBjLmlkID09PSB3YXZlLnRvSWQpO1xuICAgICAgaWYgKCFmcm9tIHx8ICF0bykgY29udGludWU7XG4gICAgICBjb25zdCB4ID0gKGZyb20ubnggKyAodG8ubnggLSBmcm9tLm54KSAqIHdhdmUucHJvZ3Jlc3MpICogdztcbiAgICAgIGNvbnN0IHkgPSAoZnJvbS5ueSArICh0by5ueSAtIGZyb20ubnkpICogd2F2ZS5wcm9ncmVzcykgKiBoO1xuICAgICAgY29uc3QgY29sb3IgPSB3YXZlLmVkaXRpb24gPT09ICd2ZXJuYWN1bGFyJyA/ICcjMmY3YTQxJyA6ICcjYjgzODJmJztcblxuICAgICAgY3R4LnNhdmUoKTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBjb2xvcjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoeCwgeSwgNy41LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyNmZGYzZDYnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDI7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIC8vIFRyYWlsaW5nIGdsb3cgcmluZ1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gd2F2ZS5lZGl0aW9uID09PSAndmVybmFjdWxhcicgPyAncmdiYSg0NywgMTIyLCA2NSwgMC40NSknIDogJ3JnYmEoMTg0LCA1NiwgNDcsIDAuNDUpJztcbiAgICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyh4LCB5LCAxMyArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogOCkgKiAyLCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguc3Ryb2tlKCk7XG4gICAgICBjdHgucmVzdG9yZSgpO1xuICAgIH1cblxuICAgIC8vIDYuIENpdHkgTm9kZXMgJiBMaXRlcmFjeSBQcm9ncmVzcyBSaW5nc1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiBzdGF0ZS5jaXRpZXMpIHtcbiAgICAgIGNvbnN0IHggPSBjaXR5Lm54ICogdztcbiAgICAgIGNvbnN0IHkgPSBjaXR5Lm55ICogaDtcbiAgICAgIGNvbnN0IHJhZGl1cyA9IGNpdHkuaXNPcmlnaW4gPyAxOCA6IDE0O1xuXG4gICAgICAvLyBCYXNlIGRpc2NcbiAgICAgIGN0eC5maWxsU3R5bGUgPSBjaXR5LmlzT3JpZ2luID8gJyM4ZjI0MWUnIDogJyMzYTI0MTUnO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyh4LCB5LCByYWRpdXMsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5maWxsKCk7XG5cbiAgICAgIC8vIExpdGVyYWN5IHByb2dyZXNzIGFyY1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5taW4oMSwgY2l0eS5saXRlcmFjeSAvIDEwMCk7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSBjaXR5LmxpdGVyYWN5ID49IDUwID8gJyM0Y2E4NWQnIDogJyNlOWIyNDQnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDQuNTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoeCwgeSwgcmFkaXVzICsgNCwgLU1hdGguUEkgLyAyLCAtTWF0aC5QSSAvIDIgKyBwY3QgKiBNYXRoLlBJICogMik7XG4gICAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAgIC8vIElubmVyIGRvdFxuICAgICAgY3R4LmZpbGxTdHlsZSA9ICcjZjhlY2QwJztcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMoeCwgeSwgNC41LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbCgpO1xuXG4gICAgICAvLyBDaXR5IE5hbWUgKyBMaXRlcmFjeSAlIHBsYXRlXG4gICAgICBjb25zdCBsYWJlbCA9IGAke2NpdHkubmFtZX0gKCR7TWF0aC5yb3VuZChjaXR5LmxpdGVyYWN5KX0lKWA7XG4gICAgICBjdHguZm9udCA9ICc3MDAgMTNweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgICAgY29uc3QgdHcgPSBjdHgubWVhc3VyZVRleHQobGFiZWwpLndpZHRoO1xuICAgICAgY29uc3QgcHggPSB4IC0gdHcgLyAyIC0gNjtcbiAgICAgIGNvbnN0IHB5ID0geSArIHJhZGl1cyArIDEwO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMjQ2LCAyMzMsIDIwNCwgMC45MiknO1xuICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJyMzYTI0MTUnO1xuICAgICAgY3R4LmxpbmVXaWR0aCA9IDEuNDtcbiAgICAgIGN0eC5maWxsUmVjdChweCwgcHksIHR3ICsgMTIsIDIwKTtcbiAgICAgIGN0eC5zdHJva2VSZWN0KHB4LCBweSwgdHcgKyAxMiwgMjApO1xuXG4gICAgICBjdHguZmlsbFN0eWxlID0gJyMyNDE4MGYnO1xuICAgICAgY3R4LnRleHRBbGlnbiA9ICdjZW50ZXInO1xuICAgICAgY3R4LnRleHRCYXNlbGluZSA9ICdtaWRkbGUnO1xuICAgICAgY3R4LmZpbGxUZXh0KGxhYmVsLCB4LCBweSArIDEwLjUpO1xuICAgIH1cblxuICAgIC8vIDcuIE1pbmkgUGVyLUJvb2sgQ29zdCBQbHVuZ2UgSW5zZXQgKGJvdHRvbS1sZWZ0IG9mIG1hcClcbiAgICB0aGlzLmRyYXdDb3N0Q2hhcnQoY3R4LCBzdGF0ZSwgMTYsIGggLSAxMTgsIDIxNSwgMTAyKTtcblxuICAgIC8vIDguIE9ybmF0ZSBXb29kY3V0IEJvcmRlclxuICAgIGN0eC5zdHJva2VTdHlsZSA9ICcjM2EyNDE1JztcbiAgICBjdHgubGluZVdpZHRoID0gNjtcbiAgICBjdHguc3Ryb2tlUmVjdCgzLCAzLCB3IC0gNiwgaCAtIDYpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q29zdENoYXJ0KFxuICAgIGN0eDogQ2FudmFzUmVuZGVyaW5nQ29udGV4dDJELFxuICAgIHN0YXRlOiBXb3Jrc2hvcFN0YXRlLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgdzogbnVtYmVyLFxuICAgIGg6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjdHguc2F2ZSgpO1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgyNDYsIDIzMywgMjA0LCAwLjk0KSc7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJyMzYTI0MTUnO1xuICAgIGN0eC5saW5lV2lkdGggPSAyO1xuICAgIGN0eC5maWxsUmVjdCh4LCB5LCB3LCBoKTtcbiAgICBjdHguc3Ryb2tlUmVjdCh4LCB5LCB3LCBoKTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSAnIzI0MTgwZic7XG4gICAgY3R4LmZvbnQgPSAnNzAwIDEycHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICBjdHgudGV4dEFsaWduID0gJ2xlZnQnO1xuICAgIGN0eC5maWxsVGV4dCgnUGVyLUJvb2sgQ29zdCAoRmxvcmlucyknLCB4ICsgOCwgeSArIDE1KTtcblxuICAgIGNvbnN0IGhpc3QgPSBzdGF0ZS5jb3N0SGlzdG9yeTtcbiAgICBjb25zdCBneCA9IHggKyAxMjtcbiAgICBjb25zdCBneSA9IHkgKyAyNjtcbiAgICBjb25zdCBndyA9IHcgLSAyNDtcbiAgICBjb25zdCBnaCA9IGggLSA0MjtcblxuICAgIC8vIEJhc2VsaW5lIGdyaWRcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg1OCwgMzYsIDIxLCAwLjI1KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8oZ3gsIGd5KTtcbiAgICBjdHgubGluZVRvKGd4LCBneSArIGdoKTtcbiAgICBjdHgubGluZVRvKGd4ICsgZ3csIGd5ICsgZ2gpO1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIFBsb3QgY3VydmVcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzhmMjQxZSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDIuNTtcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBoaXN0Lmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBweCA9IGd4ICsgKGhpc3QubGVuZ3RoID09PSAxID8gMCA6IChpIC8gKGhpc3QubGVuZ3RoIC0gMSkpICogZ3cpO1xuICAgICAgY29uc3QgcHkgPSBneSArIGdoIC0gKE1hdGgubWluKDEyMCwgaGlzdFtpXSkgLyAxMjApICogZ2g7XG4gICAgICBpZiAoaSA9PT0gMCkgY3R4Lm1vdmVUbyhweCwgcHkpO1xuICAgICAgZWxzZSBjdHgubGluZVRvKHB4LCBweSk7XG4gICAgfVxuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSAnIzU1M2IyNyc7XG4gICAgY3R4LmZvbnQgPSAnNzAwIDExcHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICBjdHguZmlsbFRleHQoYDEyMCBmbC4gLT4gJHtzdGF0ZS5ib29rQ29zdH0gZmwuYCwgeCArIDgsIHkgKyBoIC0gNik7XG4gICAgY3R4LnJlc3RvcmUoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEZMT09SX1ksIFNUQVRJT05TLCBXT1JMRF9IRUlHSFQsIFdPUkxEX1dJRFRIIH0gZnJvbSAnLi4vY29uZmlnJztcbmltcG9ydCB7IEZsb2F0aW5nVGV4dEV2ZW50LCBXb3Jrc2hvcFNpbSB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgV29ya3Nob3BBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IFN0YXRpb25JZCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEFuaW1NZXRhIHtcbiAgb3JpZ2luOiBbbnVtYmVyLCBudW1iZXJdO1xuICBjeWNsZVNlY29uZHM/OiBudW1iZXI7XG4gIHN0cmlkZUhlaWdodHM/OiBudW1iZXI7XG59XG5cbmNvbnN0IEFOSU1fS0VZUyA9IFtcbiAgJ3ByaW50ZXJfaWRsZScsXG4gICdwcmludGVyX3dhbGsnLFxuICAncHJpbnRlcl93b3JrJyxcbiAgJ2FwcHJlbnRpY2VfaWRsZScsXG4gICdhcHByZW50aWNlX3dhbGsnLFxuICAnaW5zcGVjdG9yX2lkbGUnLFxuICAnaW5zcGVjdG9yX3dhbGsnLFxuXSBhcyBjb25zdDtcblxuZXhwb3J0IGNsYXNzIFdvcmtzaG9wU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFdvcmtzaG9wU2ltO1xuICBwcml2YXRlIGF1ZGlvITogV29ya3Nob3BBdWRpbztcblxuICBwcml2YXRlIGJnVGlsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIHN0YXRpb25TcHJpdGVzID0gbmV3IE1hcDxTdGF0aW9uSWQsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBzdGF0aW9uQmFkZ2VzID0gbmV3IE1hcDxTdGF0aW9uSWQsIFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI+KCk7XG4gIHByaXZhdGUgc3RhdGlvbkdsb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcblxuICBwcml2YXRlIHByaW50ZXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIGFwcHJlbnRpY2VTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIGluc3BlY3RvclNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG5cbiAgcHJpdmF0ZSBhbmltTWV0YSA9IG5ldyBNYXA8c3RyaW5nLCBBbmltTWV0YT4oKTtcbiAgcHJpdmF0ZSBjdXJyZW50UHJpbnRlckFuaW0gPSAnJztcbiAgcHJpdmF0ZSBjdXJyZW50QXBwcmVudGljZUFuaW0gPSAnJztcbiAgcHJpdmF0ZSBjdXJyZW50SW5zcGVjdG9yQW5pbSA9ICcnO1xuXG4gIHByaXZhdGUgY3Vyc29ycyE6IFBoYXNlci5UeXBlcy5JbnB1dC5LZXlib2FyZC5DdXJzb3JLZXlzO1xuICBwcml2YXRlIGtleUEhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleUQhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICBwcml2YXRlIGtleVNwYWNlITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlFITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlNITogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG4gIHByaXZhdGUgZmxvYXRIYW5kbGVyPzogKGV2OiBGbG9hdGluZ1RleHRFdmVudCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSB2ZnhIYW5kbGVyPzogKGV2OiB7IHR5cGU6IHN0cmluZzsgeDogbnVtYmVyIH0pID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBjYW5kbGVHbG93czogUGhhc2VyLkdhbWVPYmplY3RzLkFyY1tdID0gW107XG4gIHByaXZhdGUgZHVzdE1vdGVzOiB7IG9iajogUGhhc2VyLkdhbWVPYmplY3RzLkFyYzsgdng6IG51bWJlcjsgdnk6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9W10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcihzaW06IFdvcmtzaG9wU2ltLCBhdWRpbzogV29ya3Nob3BBdWRpbykge1xuICAgIHN1cGVyKCdXb3Jrc2hvcFNjZW5lJyk7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICB9XG5cbiAgcHVibGljIGluaXQoKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50UHJpbnRlckFuaW0gPSAnJztcbiAgICB0aGlzLmN1cnJlbnRBcHByZW50aWNlQW5pbSA9ICcnO1xuICAgIHRoaXMuY3VycmVudEluc3BlY3RvckFuaW0gPSAnJztcbiAgICB0aGlzLnN0YXRpb25TcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5zdGF0aW9uQmFkZ2VzLmNsZWFyKCk7XG4gICAgdGhpcy5jYW5kbGVHbG93cyA9IFtdO1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dvcmtzaG9wX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy93b3Jrc2hvcF9iZy5wbmcnKTtcbiAgICBmb3IgKGNvbnN0IHN0IG9mIFNUQVRJT05TKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2Uoc3Quc3ByaXRlS2V5LCBgYXNzZXRzL3Nwcml0ZXMvJHtzdC5zcHJpdGVLZXl9LnBuZ2ApO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IGtleSBvZiBBTklNX0tFWVMpIHtcbiAgICAgIHRoaXMubG9hZC5wYWNrKGAke2tleX1fcGFja2AsIGBhc3NldHMvJHtrZXl9L3BhY2suanNvbmApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gUGFyc2UgYW5pbWF0aW9uLmpzb24gb3JpZ2lucyAmIGdhaXQgdGltaW5nc1xuICAgIGZvciAoY29uc3Qga2V5IG9mIEFOSU1fS0VZUykge1xuICAgICAgY29uc3QgZGF0YSA9IHRoaXMuY2FjaGUuanNvbi5nZXQoYCR7a2V5fV9fYW5pbXNgKSBhc1xuICAgICAgICB8IHsgb3JpZ2luPzogW251bWJlciwgbnVtYmVyXTsgY3ljbGVTZWNvbmRzPzogbnVtYmVyOyBzdHJpZGVIZWlnaHRzPzogbnVtYmVyIH1cbiAgICAgICAgfCB1bmRlZmluZWQ7XG4gICAgICB0aGlzLmFuaW1NZXRhLnNldChrZXksIHtcbiAgICAgICAgb3JpZ2luOiBkYXRhPy5vcmlnaW4gPz8gWzAuNSwgMC45ODQ0XSxcbiAgICAgICAgY3ljbGVTZWNvbmRzOiBkYXRhPy5jeWNsZVNlY29uZHMsXG4gICAgICAgIHN0cmlkZUhlaWdodHM6IGRhdGE/LnN0cmlkZUhlaWdodHMsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBDcmVhdGUgc29mdCBwYXJ0aWNsZSB0ZXh0dXJlIGlmIG5vdCBhbHJlYWR5IGNyZWF0ZWRcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdzb2Z0X3NwYXJrJykpIHtcbiAgICAgIGNvbnN0IHRleCA9IHRoaXMudGV4dHVyZXMuY3JlYXRlQ2FudmFzKCdzb2Z0X3NwYXJrJywgMTYsIDE2KTtcbiAgICAgIGlmICh0ZXgpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gdGV4LmdldENvbnRleHQoKTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCg4LCA4LCAxLCA4LCA4LCA4KTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LCAyNDQsIDIwMCwgMSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC41LCAncmdiYSgyNDAsIDE3MCwgNjAsIDAuNyknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoMjQwLCAxMjAsIDIwLCAwKScpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIDE2LCAxNik7XG4gICAgICAgIHRleC5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMS4gSG9yaXpvbnRhbGx5IHNlYW1sZXNzIHdvcmtzaG9wIGJhY2tncm91bmQgYWxpZ25lZCB0byBGTE9PUl9ZXG4gICAgY29uc3QgYmdTY2FsZSA9IFdPUkxEX0hFSUdIVCAvIDEwMjQ7XG4gICAgdGhpcy5hZGQucmVjdGFuZ2xlKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC0gNDAsIFdPUkxEX1dJRFRILCAyMjAsIDB4MjIxNTBjKS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmJnVGlsZSA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZSgwLCAtNjgsIFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQsICd3b3Jrc2hvcF9iZycpXG4gICAgICAuc2V0T3JpZ2luKDAsIDApXG4gICAgICAuc2V0VGlsZVNjYWxlKGJnU2NhbGUsIGJnU2NhbGUpXG4gICAgICAuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgd2FybSBjYW5kbGVsaWdodCBhbWJpZW50IHBvb2xzXG4gICAgY29uc3QgY2FuZGxlWHMgPSBbMjE1LCA2MjAsIDEwMjAsIDE0NjAsIDE4NDBdO1xuICAgIGZvciAoY29uc3QgY3ggb2YgY2FuZGxlWHMpIHtcbiAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZC5jaXJjbGUoY3gsIDMwNSwgODgsIDB4ZmZiODRkLCAwLjExKS5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKS5zZXREZXB0aCgxKTtcbiAgICAgIHRoaXMuY2FuZGxlR2xvd3MucHVzaChnbG93KTtcbiAgICB9XG5cbiAgICAvLyBGbG9hdGluZyBzdW5saXQgZHVzdCBtb3Rlc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjg7IGkrKykge1xuICAgICAgY29uc3QgbW90ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2Vlbig4MCwgV09STERfV0lEVEggLSA4MCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigxMTAsIEZMT09SX1kgLSA2MCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuNCwgMi44KSxcbiAgICAgICAgICAweGY4ZTNiMCxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4xOCwgMC40MilcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoMTIpO1xuICAgICAgdGhpcy5kdXN0TW90ZXMucHVzaCh7XG4gICAgICAgIG9iajogbW90ZSxcbiAgICAgICAgdng6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtNiwgMTApLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC00LCA1KSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgc3RhdGlvbiB3YXJtIGZsb29yIGhpZ2hsaWdodFxuICAgIHRoaXMuc3RhdGlvbkdsb3cgPSB0aGlzLmFkZFxuICAgICAgLmVsbGlwc2UoU1RBVElPTlNbMF0ud29ybGRYLCBGTE9PUl9ZICsgNiwgMjMwLCAzNCwgMHhmMmM4NWIsIDAuMjgpXG4gICAgICAuc2V0RGVwdGgoMik7XG5cbiAgICAvLyAyLiBJbnRlcmFjdGl2ZSBXb3Jrc2hvcCBTdGF0aW9uc1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgU1RBVElPTlMpIHtcbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuYWRkLmltYWdlKHN0LndvcmxkWCwgRkxPT1JfWSArIDQsIHN0LnNwcml0ZUtleSkuc2V0T3JpZ2luKDAuNSwgMSkuc2V0RGVwdGgoMyk7XG4gICAgICAvLyBTY2FsZSB1bmlmb3JtbHkgYmFzZWQgb24gb3BhcXVlIHZpc3VhbCBoZWlnaHQgYXBwcm94aW1hdGlvblxuICAgICAgY29uc3QgcmF3SCA9IGltZy5oZWlnaHQgfHwgNTEyO1xuICAgICAgY29uc3Qgc2NhbGUgPSAoc3QuZGlzcGxheUhlaWdodCAvIHJhd0gpICogKHN0LnNwcml0ZUtleSA9PT0gJ3N1cHBseV9jaGVzdCcgPyAxLjA4IDogMS4zOCk7XG4gICAgICBpbWcuc2V0U2NhbGUoc2NhbGUpO1xuICAgICAgaW1nLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGltZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc2ltLndhbGtUb1N0YXRpb24oc3QuaWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnN0YXRpb25TcHJpdGVzLnNldChzdC5pZCwgaW1nKTtcblxuICAgICAgLy8gRGllZ2V0aWMgd29vZGN1dCBzaWduIHBsYXF1ZSBhYm92ZSBzdGF0aW9uXG4gICAgICBjb25zdCBwbGFxdWVCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCAxNDIsIDI2LCAweDJiMWIxMCwgMC44OCkuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGQ4YjE2YSk7XG4gICAgICBjb25zdCBwbGFxdWVUeHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBzdC5zaG9ydE5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnTWVkaWV2YWxTaGFycCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgICAgY29sb3I6ICcjZjZlN2M1JyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZC5jb250YWluZXIoc3Qud29ybGRYLCBGTE9PUl9ZIC0gc3QuZGlzcGxheUhlaWdodCAtIDI4LCBbcGxhcXVlQmcsIHBsYXF1ZVR4dF0pLnNldERlcHRoKDE0KTtcbiAgICAgIHRoaXMuc3RhdGlvbkJhZGdlcy5zZXQoc3QuaWQsIGJhZGdlKTtcbiAgICB9XG5cbiAgICAvLyAzLiBBbmltYXRlZCBDYXN0ICh1bmlmb3JtIHNjYWxlID0gMSwgb3JpZ2luIHN5bmNlZCBmcm9tIGFuaW1hdGlvbi5qc29uKVxuICAgIHRoaXMuYXBwcmVudGljZVNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSh0aGlzLnNpbS5zdGF0ZS5hcHByZW50aWNlLngsIEZMT09SX1kgKyA0LCAnYXBwcmVudGljZV9pZGxlX19mMDAwJykuc2V0RGVwdGgoNik7XG4gICAgdGhpcy5wbGF5Q2hhckFuaW0odGhpcy5hcHByZW50aWNlU3ByaXRlLCAnYXBwcmVudGljZV9pZGxlJywgJ2FwcHJlbnRpY2UnKTtcblxuICAgIHRoaXMuaW5zcGVjdG9yU3ByaXRlID0gdGhpcy5hZGQuc3ByaXRlKHRoaXMuc2ltLnN0YXRlLmluc3BlY3Rvci54LCBGTE9PUl9ZICsgOCwgJ2luc3BlY3Rvcl9pZGxlX19mMDAwJykuc2V0RGVwdGgoNyk7XG4gICAgdGhpcy5pbnNwZWN0b3JTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5wbGF5Q2hhckFuaW0odGhpcy5pbnNwZWN0b3JTcHJpdGUsICdpbnNwZWN0b3JfaWRsZScsICdpbnNwZWN0b3InKTtcblxuICAgIHRoaXMucHJpbnRlclNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZSh0aGlzLnNpbS5zdGF0ZS5wbGF5ZXIueCwgRkxPT1JfWSArIDEyLCAncHJpbnRlcl9pZGxlX19mMDAwJykuc2V0RGVwdGgoOSk7XG4gICAgdGhpcy5wbGF5Q2hhckFuaW0odGhpcy5wcmludGVyU3ByaXRlLCAncHJpbnRlcl9pZGxlJywgJ3ByaW50ZXInKTtcblxuICAgIC8vIENsaWNrIGZsb29yIHRvIHdhbGsgYW55d2hlcmUgaW4gdGhlIHdvcmtzaG9wXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIGN1cnJlbnRseU92ZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5HYW1lT2JqZWN0W10pID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnNpbS5zdGF0ZS5tYXBPcGVuKSByZXR1cm47XG4gICAgICBpZiAoY3VycmVudGx5T3Zlci5sZW5ndGggPiAwKSByZXR1cm47XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS53YWxrVG9YKHBvaW50ZXIud29ybGRYKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIGJpbmRpbmdzXG4gICAgaWYgKHRoaXMuaW5wdXQua2V5Ym9hcmQpIHtcbiAgICAgIHRoaXMuY3Vyc29ycyA9IHRoaXMuaW5wdXQua2V5Ym9hcmQuY3JlYXRlQ3Vyc29yS2V5cygpO1xuICAgICAgdGhpcy5rZXlBID0gdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkEpO1xuICAgICAgdGhpcy5rZXlEID0gdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkQpO1xuICAgICAgdGhpcy5rZXlTcGFjZSA9IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TUEFDRSk7XG4gICAgICB0aGlzLmtleUUgPSB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRSk7XG4gICAgICB0aGlzLmtleU0gPSB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuTSk7XG5cbiAgICAgIHRoaXMua2V5TS5vbignZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgdGhpcy5zaW0udG9nZ2xlTWFwKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBoYW5kbGVBY3Rpb25Eb3duID0gKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zaW0uc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zaW0uc3RhdGUubWFwT3BlbikgcmV0dXJuO1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIGNvbnN0IHN0ID0gdGhpcy5zaW0uc3RhdGUucGxheWVyLmFjdGl2ZVN0YXRpb247XG4gICAgICAgIGlmIChzdCA9PT0gJ3ByZXNzJykge1xuICAgICAgICAgIHRoaXMuc2ltLnN0YXJ0UHJlc3NQdWxsKCk7XG4gICAgICAgIH0gZWxzZSBpZiAoc3QgPT09ICdmb3VuZHJ5Jykge1xuICAgICAgICAgIHRoaXMuc2ltLmNhc3RTb3J0cygpO1xuICAgICAgICB9IGVsc2UgaWYgKHN0ID09PSAnY29tcG9zaW5nJykge1xuICAgICAgICAgIHRoaXMuc2ltLmxvY2tGcmFtZSgpO1xuICAgICAgICB9IGVsc2UgaWYgKHN0ID09PSAnaGlkaW5nJykge1xuICAgICAgICAgIHRoaXMuc2ltLm1peEluTGF0aW4oKTtcbiAgICAgICAgfVxuICAgICAgfTtcblxuICAgICAgY29uc3QgaGFuZGxlQWN0aW9uVXAgPSAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5wcmVzc1B1bGwuaG9sZGluZykge1xuICAgICAgICAgIHRoaXMuc2ltLnJlbGVhc2VQcmVzc1B1bGwoZmFsc2UpO1xuICAgICAgICB9XG4gICAgICB9O1xuXG4gICAgICB0aGlzLmtleVNwYWNlLm9uKCdkb3duJywgaGFuZGxlQWN0aW9uRG93bik7XG4gICAgICB0aGlzLmtleVNwYWNlLm9uKCd1cCcsIGhhbmRsZUFjdGlvblVwKTtcbiAgICAgIHRoaXMua2V5RS5vbignZG93bicsIGhhbmRsZUFjdGlvbkRvd24pO1xuICAgICAgdGhpcy5rZXlFLm9uKCd1cCcsIGhhbmRsZUFjdGlvblVwKTtcbiAgICB9XG5cbiAgICAvLyBDYW1lcmEgc2V0dXAgJiByZXNwb25zaXZlIGxheW91dFxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCBXT1JMRF9XSURUSCwgV09STERfSEVJR0hUKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zdGFydEZvbGxvdyh0aGlzLnByaW50ZXJTcHJpdGUsIHRydWUsIDAuMSwgMC4xLCAwLCAyMCk7XG4gICAgdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLnVwZGF0ZUNhbWVyYUxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICAvLyBTaW11bGF0aW9uIGV2ZW50IGhvb2tzIGZvciBmbG9hdGluZyB0ZXh0ICYgdGFjdGlsZSBWRlhcbiAgICB0aGlzLmZsb2F0SGFuZGxlciA9IChldjogRmxvYXRpbmdUZXh0RXZlbnQpID0+IHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZXYpO1xuICAgIHRoaXMudmZ4SGFuZGxlciA9IChldjogeyB0eXBlOiBzdHJpbmc7IHg6IG51bWJlciB9KSA9PiB0aGlzLnNwYXduV29ya3Nob3BWZngoZXYudHlwZSwgZXYueCk7XG4gICAgdGhpcy5zaW0ub24oJ2Zsb2F0aW5nVGV4dCcsIHRoaXMuZmxvYXRIYW5kbGVyKTtcbiAgICB0aGlzLnNpbS5vbigndmZ4JywgdGhpcy52ZnhIYW5kbGVyKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICBpZiAodGhpcy5mbG9hdEhhbmRsZXIpIHRoaXMuc2ltLm9mZignZmxvYXRpbmdUZXh0JywgdGhpcy5mbG9hdEhhbmRsZXIpO1xuICAgICAgaWYgKHRoaXMudmZ4SGFuZGxlcikgdGhpcy5zaW0ub2ZmKCd2ZngnLCB0aGlzLnZmeEhhbmRsZXIpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5nYW1lLmV2ZW50cy5lbWl0KCd3b3Jrc2hvcFJlYWR5Jyk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNhbWVyYUxheW91dCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICAvLyBTY2FsZSB2ZXJ0aWNhbGx5IHRvIGZpdCB0aGUgNzIwcHggd29ya3Nob3AgY2xlYW5seSB3aXRoIHNsaWdodCBicmVhdGhpbmcgcm9vbVxuICAgIGNvbnN0IHpvb20gPSBNYXRoLm1heCgwLjU1LCBNYXRoLm1pbigxLjQ1LCB2aWV3SCAvIFdPUkxEX0hFSUdIVCkpO1xuICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgIGNhbS5zZXRWaWV3cG9ydCgwLCAwLCB2aWV3Vywgdmlld0gpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5Q2hhckFuaW0oXG4gICAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlLFxuICAgIGFuaW1LZXk6IHN0cmluZyxcbiAgICByb2xlOiAncHJpbnRlcicgfCAnYXBwcmVudGljZScgfCAnaW5zcGVjdG9yJyxcbiAgICB0aW1lU2NhbGUgPSAxXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGN1ciA9XG4gICAgICByb2xlID09PSAncHJpbnRlcidcbiAgICAgICAgPyB0aGlzLmN1cnJlbnRQcmludGVyQW5pbVxuICAgICAgICA6IHJvbGUgPT09ICdhcHByZW50aWNlJ1xuICAgICAgICA/IHRoaXMuY3VycmVudEFwcHJlbnRpY2VBbmltXG4gICAgICAgIDogdGhpcy5jdXJyZW50SW5zcGVjdG9yQW5pbTtcblxuICAgIGlmIChjdXIgIT09IGFuaW1LZXkpIHtcbiAgICAgIGlmIChyb2xlID09PSAncHJpbnRlcicpIHRoaXMuY3VycmVudFByaW50ZXJBbmltID0gYW5pbUtleTtcbiAgICAgIGVsc2UgaWYgKHJvbGUgPT09ICdhcHByZW50aWNlJykgdGhpcy5jdXJyZW50QXBwcmVudGljZUFuaW0gPSBhbmltS2V5O1xuICAgICAgZWxzZSB0aGlzLmN1cnJlbnRJbnNwZWN0b3JBbmltID0gYW5pbUtleTtcblxuICAgICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGEuZ2V0KGFuaW1LZXkpO1xuICAgICAgY29uc3Qgb3JpZ2luID0gbWV0YT8ub3JpZ2luID8/IFswLjUsIDAuOTg0NF07XG4gICAgICBzcHJpdGUuc2V0T3JpZ2luKG9yaWdpblswXSwgb3JpZ2luWzFdKTtcbiAgICAgIHNwcml0ZS5wbGF5KGFuaW1LZXkpO1xuICAgIH1cbiAgICBzcHJpdGUuYW5pbXMudGltZVNjYWxlID0gdGltZVNjYWxlO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjA1KTtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG5cbiAgICAvLyBLZXlib2FyZCAmIGhhcmR3YXJlIGdhbWVwYWQgZGlyZWN0aW9uYWwgaW5wdXRcbiAgICBsZXQgZGlyID0gMDtcbiAgICBpZiAocy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhcy5tYXBPcGVuKSB7XG4gICAgICBpZiAodGhpcy5jdXJzb3JzPy5sZWZ0Py5pc0Rvd24gfHwgdGhpcy5rZXlBPy5pc0Rvd24pIGRpciAtPSAxO1xuICAgICAgaWYgKHRoaXMuY3Vyc29ycz8ucmlnaHQ/LmlzRG93biB8fCB0aGlzLmtleUQ/LmlzRG93bikgZGlyICs9IDE7XG5cbiAgICAgIC8vIEhhcmR3YXJlIGdhbWVwYWQgcG9sbGluZ1xuICAgICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgICBjb25zdCBwYWQgPSBwYWRzWzBdO1xuICAgICAgaWYgKHBhZCkge1xuICAgICAgICBpZiAocGFkLmF4ZXNbMF0gPCAtMC4zIHx8IHBhZC5idXR0b25zWzE0XT8ucHJlc3NlZCkgZGlyID0gLTE7XG4gICAgICAgIGVsc2UgaWYgKHBhZC5heGVzWzBdID4gMC4zIHx8IHBhZC5idXR0b25zWzE1XT8ucHJlc3NlZCkgZGlyID0gMTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5zaW0uc2V0TW92ZUlucHV0KGRpcik7XG5cbiAgICAvLyBTdGVwIHNpbXVsYXRpb25cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIC8vIFVwZGF0ZSBNZWlzdGVyIEthc3BhciBzcHJpdGVcbiAgICB0aGlzLnByaW50ZXJTcHJpdGUuc2V0UG9zaXRpb24ocy5wbGF5ZXIueCwgRkxPT1JfWSArIDEyKTtcbiAgICB0aGlzLnByaW50ZXJTcHJpdGUuc2V0RmxpcFgocy5wbGF5ZXIuZmFjaW5nIDwgMCk7XG4gICAgaWYgKHMucGxheWVyLndvcmtUaW1lciA+IDApIHtcbiAgICAgIHRoaXMucGxheUNoYXJBbmltKHRoaXMucHJpbnRlclNwcml0ZSwgJ3ByaW50ZXJfd29yaycsICdwcmludGVyJywgMSk7XG4gICAgfSBlbHNlIGlmIChzLnBsYXllci5tb3ZpbmcpIHtcbiAgICAgIGNvbnN0IG1ldGEgPSB0aGlzLmFuaW1NZXRhLmdldCgncHJpbnRlcl93YWxrJyk7XG4gICAgICBjb25zdCBjeWNsZSA9IG1ldGE/LmN5Y2xlU2Vjb25kcyA/PyAxLjU7XG4gICAgICBjb25zdCBzdHJpZGUgPSBtZXRhPy5zdHJpZGVIZWlnaHRzID8/IDAuOTtcbiAgICAgIGNvbnN0IHJhdGUgPSBQaGFzZXIuTWF0aC5DbGFtcCgoMjkwICogY3ljbGUpIC8gKHN0cmlkZSAqIDIxNSksIDAuNiwgMi4wKTtcbiAgICAgIHRoaXMucGxheUNoYXJBbmltKHRoaXMucHJpbnRlclNwcml0ZSwgJ3ByaW50ZXJfd2FsaycsICdwcmludGVyJywgcmF0ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGxheUNoYXJBbmltKHRoaXMucHJpbnRlclNwcml0ZSwgJ3ByaW50ZXJfaWRsZScsICdwcmludGVyJywgMSk7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIEFwcHJlbnRpY2Ugc3ByaXRlXG4gICAgY29uc3QgYXBwID0gcy5hcHByZW50aWNlO1xuICAgIHRoaXMuYXBwcmVudGljZVNwcml0ZS5zZXRWaXNpYmxlKGFwcC5zdGF0dXMgIT09ICdhd2F5Jyk7XG4gICAgdGhpcy5hcHByZW50aWNlU3ByaXRlLnNldFBvc2l0aW9uKGFwcC54LCBGTE9PUl9ZICsgNik7XG4gICAgdGhpcy5hcHByZW50aWNlU3ByaXRlLnNldEZsaXBYKGFwcC5mYWNpbmcgPCAwKTtcbiAgICBpZiAoYXBwLnN0YXR1cyA9PT0gJ2RlcGFydGluZycgfHwgYXBwLnN0YXR1cyA9PT0gJ3JldHVybmluZycpIHtcbiAgICAgIGNvbnN0IG1ldGEgPSB0aGlzLmFuaW1NZXRhLmdldCgnYXBwcmVudGljZV93YWxrJyk7XG4gICAgICBjb25zdCBjeWNsZSA9IG1ldGE/LmN5Y2xlU2Vjb25kcyA/PyAxLjQ7XG4gICAgICBjb25zdCBzdHJpZGUgPSBtZXRhPy5zdHJpZGVIZWlnaHRzID8/IDAuNjY7XG4gICAgICBjb25zdCByYXRlID0gUGhhc2VyLk1hdGguQ2xhbXAoKDI0MCAqIGN5Y2xlKSAvIChzdHJpZGUgKiAxODIpLCAwLjYsIDIuMCk7XG4gICAgICB0aGlzLnBsYXlDaGFyQW5pbSh0aGlzLmFwcHJlbnRpY2VTcHJpdGUsICdhcHByZW50aWNlX3dhbGsnLCAnYXBwcmVudGljZScsIHJhdGUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBsYXlDaGFyQW5pbSh0aGlzLmFwcHJlbnRpY2VTcHJpdGUsICdhcHByZW50aWNlX2lkbGUnLCAnYXBwcmVudGljZScsIDEpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBDaHVyY2ggSW5zcGVjdG9yIHNwcml0ZVxuICAgIGNvbnN0IGluc3AgPSBzLmluc3BlY3RvcjtcbiAgICB0aGlzLmluc3BlY3RvclNwcml0ZS5zZXRWaXNpYmxlKGluc3AuYWN0aXZlKTtcbiAgICBpZiAoaW5zcC5hY3RpdmUpIHtcbiAgICAgIHRoaXMuaW5zcGVjdG9yU3ByaXRlLnNldFBvc2l0aW9uKGluc3AueCwgRkxPT1JfWSArIDEwKTtcbiAgICAgIHRoaXMuaW5zcGVjdG9yU3ByaXRlLnNldEZsaXBYKGluc3AuZmFjaW5nIDwgMCk7XG4gICAgICBpZiAoaW5zcC5waGFzZSA9PT0gJ2VudGVyaW5nJyB8fCBpbnNwLnBoYXNlID09PSAnbGVhdmluZycpIHtcbiAgICAgICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGEuZ2V0KCdpbnNwZWN0b3Jfd2FsaycpO1xuICAgICAgICBjb25zdCBjeWNsZSA9IG1ldGE/LmN5Y2xlU2Vjb25kcyA/PyAxLjQ7XG4gICAgICAgIGNvbnN0IHN0cmlkZSA9IG1ldGE/LnN0cmlkZUhlaWdodHMgPz8gMC45O1xuICAgICAgICBjb25zdCByYXRlID0gUGhhc2VyLk1hdGguQ2xhbXAoKDE0NSAqIGN5Y2xlKSAvIChzdHJpZGUgKiAyMjQpLCAwLjYsIDIuMCk7XG4gICAgICAgIHRoaXMucGxheUNoYXJBbmltKHRoaXMuaW5zcGVjdG9yU3ByaXRlLCAnaW5zcGVjdG9yX3dhbGsnLCAnaW5zcGVjdG9yJywgcmF0ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnBsYXlDaGFyQW5pbSh0aGlzLmluc3BlY3RvclNwcml0ZSwgJ2luc3BlY3Rvcl9pZGxlJywgJ2luc3BlY3RvcicsIDEpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFjdGl2ZSBzdGF0aW9uIGZsb29yIGdsb3dcbiAgICBjb25zdCBhY3RpdmVDZmcgPSBTVEFUSU9OUy5maW5kKChzdCkgPT4gc3QuaWQgPT09IHMucGxheWVyLmFjdGl2ZVN0YXRpb24pO1xuICAgIGlmIChhY3RpdmVDZmcpIHtcbiAgICAgIHRoaXMuc3RhdGlvbkdsb3cueCA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLnN0YXRpb25HbG93LngsIGFjdGl2ZUNmZy53b3JsZFgsIDAuMTYpO1xuICAgICAgdGhpcy5zdGF0aW9uR2xvdy5hbHBoYSA9IDAuMjQgKyBNYXRoLnNpbih0aGlzLnRpbWUubm93ICogMC4wMDUpICogMC4wNztcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgY2FuZGxlbGlnaHQgZmxpY2tlciAmIGZsb2F0aW5nIHN1bmxpdCBkdXN0IG1vdGVzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmNhbmRsZUdsb3dzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLmNhbmRsZUdsb3dzW2ldLmFscGhhID0gMC4xICsgTWF0aC5zaW4odGhpcy50aW1lLm5vdyAqIDAuMDA2ICsgaSAqIDEuNykgKiAwLjAzO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5kdXN0TW90ZXMpIHtcbiAgICAgIG0ub2JqLnggKz0gbS52eCAqIGR0O1xuICAgICAgbS5vYmoueSArPSAobS52eSArIE1hdGguc2luKHRoaXMudGltZS5ub3cgKiAwLjAwMiArIG0ucGhhc2UpICogNCkgKiBkdDtcbiAgICAgIGlmIChtLm9iai54ID4gV09STERfV0lEVEggLSA0MCkgbS5vYmoueCA9IDQwO1xuICAgICAgaWYgKG0ub2JqLnggPCA0MCkgbS5vYmoueCA9IFdPUkxEX1dJRFRIIC0gNDA7XG4gICAgICBpZiAobS5vYmoueSA8IDkwKSBtLm9iai55ID0gRkxPT1JfWSAtIDcwO1xuICAgICAgaWYgKG0ub2JqLnkgPiBGTE9PUl9ZIC0gNTApIG0ub2JqLnkgPSAxMDA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dChldjogRmxvYXRpbmdUZXh0RXZlbnQpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoZXYueCwgZXYueSwgZXYudGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBldi5jb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzFkMTIwYScsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgyNSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogZXYueSAtIDU0LFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTM1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5PdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Xb3Jrc2hvcFZmeCh0eXBlOiBzdHJpbmcsIHg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0eXBlID09PSAncHJlc3MnKSB7XG4gICAgICAvLyBUYWN0aWxlIGNhbWVyYSBtaWNyby10aHVkIGFuZCBmbHlpbmcgY3JlYW0gcGFyY2htZW50IGltcHJlc3Npb24gc2hlZXRzXG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxMjAsIDAuMDAzKTtcbiAgICAgIGNvbnN0IHByZXNzSW1nID0gdGhpcy5zdGF0aW9uU3ByaXRlcy5nZXQoJ3ByZXNzJyk7XG4gICAgICBpZiAocHJlc3NJbWcpIHtcbiAgICAgICAgY29uc3QgYmFzZVNjYWxlWSA9IHByZXNzSW1nLnNjYWxlWTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBwcmVzc0ltZyxcbiAgICAgICAgICBzY2FsZVk6IGJhc2VTY2FsZVkgKiAwLjk0LFxuICAgICAgICAgIGR1cmF0aW9uOiA4NSxcbiAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgIGVhc2U6ICdRdWFkLk91dCcsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgICAgY29uc3QgcGFnZSA9IHRoaXMuYWRkXG4gICAgICAgICAgLnJlY3RhbmdsZSh4ICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMjUsIDI1KSwgRkxPT1JfWSAtIDEyNSwgMTYsIDIwLCAweGY2ZTljYylcbiAgICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMSwgMHgzYTI0MTUpXG4gICAgICAgICAgLnNldERlcHRoKDIwKTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBwYWdlLFxuICAgICAgICAgIHg6IHBhZ2UueCArIFBoYXNlci5NYXRoLkJldHdlZW4oLTY1LCA2NSksXG4gICAgICAgICAgeTogcGFnZS55IC0gUGhhc2VyLk1hdGguQmV0d2Vlbig0NSwgOTUpLFxuICAgICAgICAgIGFuZ2xlOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKC00NSwgNDUpLFxuICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgIGR1cmF0aW9uOiA3NTAsXG4gICAgICAgICAgZWFzZTogJ0N1YmljLk91dCcsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gcGFnZS5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ2ZvdW5kcnknKSB7XG4gICAgICAvLyBXYXJtIG1vbHRlbiBjcnVjaWJsZSBzcGFya3NcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTA7IGkrKykge1xuICAgICAgICBjb25zdCBzcGFyayA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKHggLSAzNSArIFBoYXNlci5NYXRoLkJldHdlZW4oLTE4LCAxOCksIEZMT09SX1kgLSAxMTUsICdzb2Z0X3NwYXJrJylcbiAgICAgICAgICAuc2V0U2NhbGUoUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuNSwgMS4xKSlcbiAgICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgICAuc2V0RGVwdGgoMjApO1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHNwYXJrLFxuICAgICAgICAgIHg6IHNwYXJrLnggKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0zNSwgMzUpLFxuICAgICAgICAgIHk6IHNwYXJrLnkgLSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDM1LCA4NSksXG4gICAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgICAgZHVyYXRpb246IFBoYXNlci5NYXRoLkJldHdlZW4oNDUwLCA3NTApLFxuICAgICAgICAgIGVhc2U6ICdRdWFkLk91dCcsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gc3BhcmsuZGVzdHJveSgpLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDaXR5Tm9kZSwgU3RhdGlvbkNvbmZpZywgV29ya3Nob3BTdGF0ZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgV09STERfV0lEVEggPSAyMTYwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IDcyMDtcbmV4cG9ydCBjb25zdCBGTE9PUl9ZID0gNTMwO1xuZXhwb3J0IGNvbnN0IERPT1JfWCA9IDExMDtcblxuZXhwb3J0IGNvbnN0IFNUQVRJT05TOiBTdGF0aW9uQ29uZmlnW10gPSBbXG4gIHtcbiAgICBpZDogJ2ZvdW5kcnknLFxuICAgIG5hbWU6ICdUeXBlIEZvdW5kcnknLFxuICAgIHNob3J0TmFtZTogJ0ZvdW5kcnknLFxuICAgIGRlc2M6ICdQb3VyIG1vbHRlbiBsZWFkLXRpbi1hbnRpbW9ueSBhbGxveSBpbnRvIGJyYXNzIGhhbmQtbW9sZHMgdG8gY2FzdCByZXVzYWJsZSBsZXR0ZXIgc29ydHMuJyxcbiAgICB3b3JsZFg6IDM5MCxcbiAgICBzcHJpdGVLZXk6ICdmb3VuZHJ5X2Z1cm5hY2UnLFxuICAgIGRpc3BsYXlIZWlnaHQ6IDIwNSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29tcG9zaW5nJyxcbiAgICBuYW1lOiAnQ29tcG9zaW5nIERlc2snLFxuICAgIHNob3J0TmFtZTogJ0NvbXBvc2luZycsXG4gICAgZGVzYzogJ0FycmFuZ2UgbGV0dGVyIHNvcnRzIGluIHJldmVyc2UgYW5kIGxvY2sgdGhlIHdvb2RlbiBjaGFzZSBmb3IgTGF0aW4gb3IgVmVybmFjdWxhciBydW5zLicsXG4gICAgd29ybGRYOiA3ODUsXG4gICAgc3ByaXRlS2V5OiAnY29tcG9zaW5nX2Rlc2snLFxuICAgIGRpc3BsYXlIZWlnaHQ6IDIwNSxcbiAgfSxcbiAge1xuICAgIGlkOiAncHJlc3MnLFxuICAgIG5hbWU6ICdPYWsgU2NyZXcgUHJlc3MnLFxuICAgIHNob3J0TmFtZTogJ1NjcmV3IFByZXNzJyxcbiAgICBkZXNjOiAnSW5rIHRoZSB0eXBlIGZyYW1lIHdpdGggbGVhdGhlciBkYXViZXJzIGFuZCBwdWxsIHRoZSB3b29kZW4gYmFyIHRvIHN0YW1wIGNyaXNwIHBhcmNobWVudCBzaGVldHMuJyxcbiAgICB3b3JsZFg6IDExODUsXG4gICAgc3ByaXRlS2V5OiAnc2NyZXdfcHJlc3MnLFxuICAgIGRpc3BsYXlIZWlnaHQ6IDI1OCxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3VwcGxpZXMnLFxuICAgIG5hbWU6ICdBcHByZW50aWNlIFRyYWRlIEJlbmNoJyxcbiAgICBzaG9ydE5hbWU6ICdUcmFkZSBCZW5jaCcsXG4gICAgZGVzYzogJ0Rpc3BhdGNoIHlvdXIgYXBwcmVudGljZSB0byBNYWlueiBtZXJjaGFudHMgZm9yIGxlYWQgaW5nb3RzLCByYWcgcGFwZXIsIGFuZCBsaW5zZWVkIG9pbCBpbmsuJyxcbiAgICB3b3JsZFg6IDE1ODAsXG4gICAgc3ByaXRlS2V5OiAnc3VwcGx5X2NoZXN0JyxcbiAgICBkaXNwbGF5SGVpZ2h0OiAxNjUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2hpZGluZycsXG4gICAgbmFtZTogJ0Jvb2tiaW5kaW5nICYgU2VjcmV0IERyYXdlcicsXG4gICAgc2hvcnROYW1lOiAnQm9vayBTdGFja3MnLFxuICAgIGRlc2M6ICdDb25jZWFsIHZlcm5hY3VsYXIgcGFtcGhsZXRzIGluc2lkZSBib3VuZCBMYXRpbiBsaXR1cmd5IGZvbGlvcyBvciBsb2NrIHN1c3BlY3QgdHlwZSBibG9ja3MgYXdheS4nLFxuICAgIHdvcmxkWDogMTkzMCxcbiAgICBzcHJpdGVLZXk6ICdib29rX3N0YWNrX2hpZGUnLFxuICAgIGRpc3BsYXlIZWlnaHQ6IDIxMCxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBJTklUSUFMX0NJVElFUzogQ2l0eU5vZGVbXSA9IFtcbiAgeyBpZDogJ21haW56JywgbmFtZTogJ01haW56Jywgbng6IDAuNDksIG55OiAwLjQ0LCBsaXRlcmFjeTogMTQsIGlzT3JpZ2luOiB0cnVlLCBuZWlnaGJvcnM6IFsnc3RyYXNib3VyZycsICdudXJlbWJlcmcnLCAnYW50d2VycCddIH0sXG4gIHsgaWQ6ICdzdHJhc2JvdXJnJywgbmFtZTogJ1N0cmFzYm91cmcnLCBueDogMC40NCwgbnk6IDAuNTYsIGxpdGVyYWN5OiAxMCwgbmVpZ2hib3JzOiBbJ3BhcmlzJywgJ3ZlbmljZSddIH0sXG4gIHsgaWQ6ICdudXJlbWJlcmcnLCBuYW1lOiAnTnVyZW1iZXJnJywgbng6IDAuNjIsIG55OiAwLjQ5LCBsaXRlcmFjeTogMTAsIG5laWdoYm9yczogWyd2ZW5pY2UnXSB9LFxuICB7IGlkOiAnYW50d2VycCcsIG5hbWU6ICdBbnR3ZXJwJywgbng6IDAuMzYsIG55OiAwLjMxLCBsaXRlcmFjeTogMTEsIG5laWdoYm9yczogWydsb25kb24nLCAncGFyaXMnXSB9LFxuICB7IGlkOiAncGFyaXMnLCBuYW1lOiAnUGFyaXMnLCBueDogMC4yNywgbnk6IDAuNTMsIGxpdGVyYWN5OiA5LCBuZWlnaGJvcnM6IFsnbG9uZG9uJ10gfSxcbiAgeyBpZDogJ3ZlbmljZScsIG5hbWU6ICdWZW5pY2UnLCBueDogMC42NSwgbnk6IDAuNzYsIGxpdGVyYWN5OiAxMSwgbmVpZ2hib3JzOiBbXSB9LFxuICB7IGlkOiAnbG9uZG9uJywgbmFtZTogJ0xvbmRvbicsIG54OiAwLjE2LCBueTogMC4yNiwgbGl0ZXJhY3k6IDcsIG5laWdoYm9yczogW10gfSxcbl07XG5cbmV4cG9ydCBjb25zdCBTVVBQTFlfT0ZGRVJTID0ge1xuICBtZXRhbDogeyBsYWJlbDogJ01ldGFsIEluZ290cycsIGNvc3Q6IDE4LCBhbW91bnQ6IDI2IH0sXG4gIHBhcGVyOiB7IGxhYmVsOiAnUmFnIFBhcGVyJywgY29zdDogMTYsIGFtb3VudDogMzAgfSxcbiAgaW5rOiAgIHsgbGFiZWw6ICdPaWwtQmFzZWQgSW5rJywgY29zdDogMTQsIGFtb3VudDogMjYgfSxcbn0gYXMgY29uc3Q7XG5cbmV4cG9ydCBjb25zdCBVUEdSQURFX0NPU1RTID0ge1xuICBjYXN0aW5nTW9sZDogWzQ1LCA5NSwgMTY1XSxcbiAgb2lsSW5rOiAgICAgIFs1NSwgMTEwLCAxODVdLFxuICBvYWtTY3JldzogICAgWzcwLCAxMzUsIDIyMF0sXG59IGFzIGNvbnN0O1xuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSW5pdGlhbFN0YXRlKCk6IFdvcmtzaG9wU3RhdGUge1xuICBjb25zdCBjaXRpZXMgPSBJTklUSUFMX0NJVElFUy5tYXAoKGMpID0+ICh7IC4uLmMsIG5laWdoYm9yczogWy4uLmMubmVpZ2hib3JzXSB9KSk7XG4gIGNvbnN0IGF2Z0xpdCA9IE1hdGgucm91bmQoY2l0aWVzLnJlZHVjZSgocywgYykgPT4gcyArIGMubGl0ZXJhY3ksIDApIC8gY2l0aWVzLmxlbmd0aCk7XG4gIHJldHVybiB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHdlZWs6IDEsXG4gICAgd2Vla1RpbWVyOiAwLFxuICAgIGZsb3JpbnM6IDYwLFxuICAgIG1ldGFsOiAzMixcbiAgICBwYXBlcjogMzYsXG4gICAgaW5rOiAzMixcbiAgICBzb3J0czogMTIsXG4gICAgbG9ja2VkRnJhbWU6IG51bGwsXG4gICAgZnJhbWVEdXJhYmlsaXR5OiAwLFxuICAgIHNlbGVjdGVkRWRpdGlvbjogJ3Zlcm5hY3VsYXInLFxuICAgIGJvb2tzUHJpbnRlZDogMCxcbiAgICBsYXRpblByaW50ZWQ6IDAsXG4gICAgdmVybmFjdWxhclByaW50ZWQ6IDAsXG4gICAgZWZmaWNpZW5jeTogMS4wLFxuICAgIGJvb2tDb3N0OiAxMjAsXG4gICAgY29zdEhpc3Rvcnk6IFsxMjBdLFxuICAgIHN1c3BpY2lvbjogMCxcbiAgICBoaWRkZW5CbG9ja3M6IGZhbHNlLFxuICAgIGV1cm9wZUxpdGVyYWN5OiBhdmdMaXQsXG4gICAgc2NvcmU6IDAsXG4gICAgdHV0b3JpYWxTdGVwOiAwLFxuICAgIHZpY3RvcnlTaG93bjogZmFsc2UsXG4gICAgbWFwT3BlbjogZmFsc2UsXG4gICAgcGxheWVyOiB7XG4gICAgICB4OiBTVEFUSU9OU1swXS53b3JsZFggKyA2MCxcbiAgICAgIHRhcmdldFg6IG51bGwsXG4gICAgICBmYWNpbmc6IDEsXG4gICAgICBtb3Zpbmc6IGZhbHNlLFxuICAgICAgd29ya1RpbWVyOiAwLFxuICAgICAgYWN0aXZlU3RhdGlvbjogJ2ZvdW5kcnknLFxuICAgIH0sXG4gICAgYXBwcmVudGljZToge1xuICAgICAgc3RhdHVzOiAnaWRsZScsXG4gICAgICB4OiBTVEFUSU9OU1szXS53b3JsZFggLSA3NSxcbiAgICAgIGZhY2luZzogMSxcbiAgICAgIG9yZGVyOiBudWxsLFxuICAgICAgdGltZXI6IDAsXG4gICAgICBkdXJhdGlvbjogNi41LFxuICAgIH0sXG4gICAgaW5zcGVjdG9yOiB7XG4gICAgICBhY3RpdmU6IGZhbHNlLFxuICAgICAgcGhhc2U6ICdhYnNlbnQnLFxuICAgICAgeDogRE9PUl9YIC0gNDAsXG4gICAgICBmYWNpbmc6IDEsXG4gICAgICB0aW1lcjogMCxcbiAgICAgIGNvb2xkb3duOiAzNCxcbiAgICAgIGZpbmVBcHBsaWVkOiBmYWxzZSxcbiAgICB9LFxuICAgIHVwZ3JhZGVzOiB7XG4gICAgICBjYXN0aW5nTW9sZDogMCxcbiAgICAgIG9pbEluazogMCxcbiAgICAgIG9ha1NjcmV3OiAwLFxuICAgIH0sXG4gICAgcHJlc3NQdWxsOiB7XG4gICAgICBob2xkaW5nOiBmYWxzZSxcbiAgICAgIGNoYXJnZTogMCxcbiAgICAgIGxhc3RRdWFsaXR5OiAnbm9uZScsXG4gICAgICBjb29sZG93bjogMCxcbiAgICB9LFxuICAgIGNpdGllcyxcbiAgICB3YXZlczogW10sXG4gIH07XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIGNyZWF0ZUluaXRpYWxTdGF0ZSxcbiAgRE9PUl9YLFxuICBTVEFUSU9OUyxcbiAgU1VQUExZX09GRkVSUyxcbiAgVVBHUkFERV9DT1NUUyxcbiAgV09STERfV0lEVEgsXG59IGZyb20gJy4vY29uZmlnJztcbmltcG9ydCB7IEVkaXRpb25UeXBlLCBTdGF0aW9uSWQsIFN1cHBseVR5cGUsIFdvcmtzaG9wU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBGbG9hdGluZ1RleHRFdmVudCB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB0ZXh0OiBzdHJpbmc7XG4gIGNvbG9yOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjbGFzcyBXb3Jrc2hvcFNpbSBleHRlbmRzIEV2ZW50RW1pdHRlciB7XG4gIHB1YmxpYyBzdGF0ZTogV29ya3Nob3BTdGF0ZTtcbiAgcHJpdmF0ZSBuZXh0V2F2ZUlkID0gMTtcbiAgcHJpdmF0ZSBtb3ZlSW5wdXQgPSAwOyAvLyAtMSwgMCwgMVxuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IGNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0KHN0YXJ0SW1tZWRpYXRlbHkgPSBmYWxzZSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgICB0aGlzLm5leHRXYXZlSWQgPSAxO1xuICAgIHRoaXMubW92ZUlucHV0ID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIGlmIChzdGFydEltbWVkaWF0ZWx5KSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzY3JlZW5DaGFuZ2UnLCB0aGlzLnN0YXRlLnNjcmVlbik7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0KCdzY3JlZW5DaGFuZ2UnLCB0aGlzLnN0YXRlLnNjcmVlbik7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICB9XG5cbiAgcHVibGljIHNldE1vdmVJbnB1dChkaXI6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMubW92ZUlucHV0ID0gTWF0aC5tYXgoLTEsIE1hdGgubWluKDEsIGRpcikpO1xuICAgIGlmIChkaXIgIT09IDApIHtcbiAgICAgIHRoaXMuc3RhdGUucGxheWVyLnRhcmdldFggPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB3YWxrVG9TdGF0aW9uKHN0YXRpb25JZDogU3RhdGlvbklkKTogdm9pZCB7XG4gICAgY29uc3Qgc3QgPSBTVEFUSU9OUy5maW5kKChzKSA9PiBzLmlkID09PSBzdGF0aW9uSWQpO1xuICAgIGlmICghc3QpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBsYXllci50YXJnZXRYID0gc3Qud29ybGRYO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NsaWNrJyk7XG4gIH1cblxuICBwdWJsaWMgd2Fsa1RvWCh3b3JsZFg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUucGxheWVyLnRhcmdldFggPSBNYXRoLm1heCgxNTAsIE1hdGgubWluKFdPUkxEX1dJRFRIIC0gMTIwLCB3b3JsZFgpKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNYXAoZm9yY2U/OiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgbmV4dCA9IGZvcmNlICE9PSB1bmRlZmluZWQgPyBmb3JjZSA6ICF0aGlzLnN0YXRlLm1hcE9wZW47XG4gICAgdGhpcy5zdGF0ZS5tYXBPcGVuID0gbmV4dDtcbiAgICBpZiAobmV4dCAmJiB0aGlzLnN0YXRlLnR1dG9yaWFsU3RlcCA9PT0gMykge1xuICAgICAgdGhpcy5zdGF0ZS50dXRvcmlhbFN0ZXAgPSA0O1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXJjaG1lbnQnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc2V0RWRpdGlvbihlZGl0aW9uOiBFZGl0aW9uVHlwZSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRFZGl0aW9uID0gZWRpdGlvbjtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGljaycpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBjYXN0U29ydHMoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgaWYgKHMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAocy5tZXRhbCA8IDgpIHtcbiAgICAgIHRoaXMuZW1pdEZsb2F0KFNUQVRJT05TWzBdLndvcmxkWCwgMzcwLCAnTmVlZCA4IE1ldGFsISBTZW5kIEFwcHJlbnRpY2UuJywgJyNiNjMyMmEnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcy5tZXRhbCAtPSA4O1xuICAgIGNvbnN0IGdhaW5lZCA9IDEyICsgcy51cGdyYWRlcy5jYXN0aW5nTW9sZCAqIDQ7XG4gICAgcy5zb3J0cyArPSBnYWluZWQ7XG4gICAgcy5lZmZpY2llbmN5ID0gTnVtYmVyKChzLmVmZmljaWVuY3kgKyAwLjE0ICsgcy51cGdyYWRlcy5jYXN0aW5nTW9sZCAqIDAuMDUpLnRvRml4ZWQoMikpO1xuICAgIHRoaXMucmVjYWxjQm9va0Nvc3QoKTtcbiAgICBzLnBsYXllci53b3JrVGltZXIgPSAwLjY7XG4gICAgaWYgKHMudHV0b3JpYWxTdGVwID09PSAwKSBzLnR1dG9yaWFsU3RlcCA9IDE7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2l6emxlJyk7XG4gICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbMF0ud29ybGRYLCAzNjUsIGArJHtnYWluZWR9IExlYWQgU29ydHNgLCAnI2U5YjI0NCcpO1xuICAgIHRoaXMuZW1pdCgndmZ4JywgeyB0eXBlOiAnZm91bmRyeScsIHg6IFNUQVRJT05TWzBdLndvcmxkWCB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgcyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgbG9ja0ZyYW1lKGVkaXRpb24/OiBFZGl0aW9uVHlwZSk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGlmIChzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZWQgPSBlZGl0aW9uID8/IHMuc2VsZWN0ZWRFZGl0aW9uO1xuICAgIHMuc2VsZWN0ZWRFZGl0aW9uID0gZWQ7XG5cbiAgICBpZiAoZWQgPT09ICd2ZXJuYWN1bGFyJyAmJiBzLmhpZGRlbkJsb2Nrcykge1xuICAgICAgaWYgKHMuaW5zcGVjdG9yLmFjdGl2ZSkge1xuICAgICAgICB0aGlzLmVtaXRGbG9hdChTVEFUSU9OU1sxXS53b3JsZFgsIDM2NSwgJ0Jsb2NrcyBoaWRkZW4gZnJvbSBJbnNwZWN0b3IhJywgJyNiNjMyMmEnKTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgcy5oaWRkZW5CbG9ja3MgPSBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHMuc29ydHMgPCAxMCkge1xuICAgICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbMV0ud29ybGRYLCAzNjUsICdOZWVkIDEwIFNvcnRzISBDYXN0IGF0IEZvdW5kcnkuJywgJyNiNjMyMmEnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgcy5zb3J0cyAtPSAxMDtcbiAgICBzLmxvY2tlZEZyYW1lID0gZWQ7XG4gICAgcy5mcmFtZUR1cmFiaWxpdHkgPSA0ICsgcy51cGdyYWRlcy5vYWtTY3JldyAqIDI7XG4gICAgcy5wbGF5ZXIud29ya1RpbWVyID0gMC41NTtcbiAgICBpZiAocy50dXRvcmlhbFN0ZXAgPT09IDEpIHMudHV0b3JpYWxTdGVwID0gMjtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGluaycpO1xuICAgIHRoaXMuZW1pdEZsb2F0KFxuICAgICAgU1RBVElPTlNbMV0ud29ybGRYLFxuICAgICAgMzY1LFxuICAgICAgZWQgPT09ICdsYXRpbicgPyAnTG9ja2VkIExhdGluIEZvbGlvIEZyYW1lJyA6ICdMb2NrZWQgVmVybmFjdWxhciBGcmFtZScsXG4gICAgICBlZCA9PT0gJ2xhdGluJyA/ICcjZDRhMzQ2JyA6ICcjNThiODZhJ1xuICAgICk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0UHJlc3NQdWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGlmIChzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHMucHJlc3NQdWxsLmNvb2xkb3duID4gMCkgcmV0dXJuO1xuICAgIGlmICghcy5sb2NrZWRGcmFtZSB8fCBzLmZyYW1lRHVyYWJpbGl0eSA8PSAwKSB7XG4gICAgICB0aGlzLmVtaXRGbG9hdChTVEFUSU9OU1syXS53b3JsZFgsIDM0MCwgJ0xvY2sgYSBUeXBlIEZyYW1lIGZpcnN0IScsICcjYjYzMjJhJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHBhcGVyQ29zdCA9IDQ7XG4gICAgY29uc3QgaW5rQ29zdCA9IE1hdGgubWF4KDEsIDMgLSBNYXRoLmZsb29yKHMudXBncmFkZXMub2lsSW5rIC8gMikpO1xuICAgIGlmIChzLnBhcGVyIDwgcGFwZXJDb3N0IHx8IHMuaW5rIDwgaW5rQ29zdCkge1xuICAgICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbMl0ud29ybGRYLCAzNDAsICdMb3cgUGFwZXIvSW5rISBTZW5kIEFwcHJlbnRpY2UuJywgJyNiNjMyMmEnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgcy5wcmVzc1B1bGwuaG9sZGluZyA9IHRydWU7XG4gICAgcy5wcmVzc1B1bGwuY2hhcmdlID0gMDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgcyk7XG4gIH1cblxuICBwdWJsaWMgcmVsZWFzZVByZXNzUHVsbChmb3JjZVN3ZWV0U3BvdCA9IGZhbHNlKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgaWYgKCFzLnByZXNzUHVsbC5ob2xkaW5nICYmICFmb3JjZVN3ZWV0U3BvdCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNoYXJnZSA9IGZvcmNlU3dlZXRTcG90ID8gMC43OCA6IHMucHJlc3NQdWxsLmNoYXJnZTtcbiAgICBzLnByZXNzUHVsbC5ob2xkaW5nID0gZmFsc2U7XG4gICAgcy5wcmVzc1B1bGwuY2hhcmdlID0gMDtcblxuICAgIGlmICghcy5sb2NrZWRGcmFtZSB8fCBzLmZyYW1lRHVyYWJpbGl0eSA8PSAwKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcGFwZXJDb3N0ID0gNDtcbiAgICBjb25zdCBpbmtDb3N0ID0gTWF0aC5tYXgoMSwgMyAtIE1hdGguZmxvb3Iocy51cGdyYWRlcy5vaWxJbmsgLyAyKSk7XG4gICAgaWYgKHMucGFwZXIgPCBwYXBlckNvc3QgfHwgcy5pbmsgPCBpbmtDb3N0KSByZXR1cm4gZmFsc2U7XG5cbiAgICBzLnBhcGVyIC09IHBhcGVyQ29zdDtcbiAgICBzLmluayAtPSBpbmtDb3N0O1xuICAgIHMuZnJhbWVEdXJhYmlsaXR5IC09IDE7XG4gICAgcy5wcmVzc1B1bGwuY29vbGRvd24gPSAwLjQ1O1xuICAgIHMucGxheWVyLndvcmtUaW1lciA9IDAuNjtcblxuICAgIGxldCBtdWx0ID0gMS4wO1xuICAgIGxldCBxdWFsaXR5TGFiZWwgPSAnU3RhbXBlZCEnO1xuICAgIGlmIChjaGFyZ2UgPj0gMC42NSAmJiBjaGFyZ2UgPD0gMC44OSkge1xuICAgICAgbXVsdCA9IDEuNTtcbiAgICAgIHMucHJlc3NQdWxsLmxhc3RRdWFsaXR5ID0gJ3BlcmZlY3QnO1xuICAgICAgcXVhbGl0eUxhYmVsID0gJ0NyaXNwIE1hc3RlciBQdWxsISc7XG4gICAgfSBlbHNlIGlmIChjaGFyZ2UgPiAwLjg5KSB7XG4gICAgICBtdWx0ID0gMC44NTtcbiAgICAgIHMucHJlc3NQdWxsLmxhc3RRdWFsaXR5ID0gJ292ZXInO1xuICAgICAgcXVhbGl0eUxhYmVsID0gJ0hlYXZ5IEluayBCbG90JztcbiAgICB9IGVsc2Uge1xuICAgICAgbXVsdCA9IDEuMDtcbiAgICAgIHMucHJlc3NQdWxsLmxhc3RRdWFsaXR5ID0gJ2dvb2QnO1xuICAgICAgcXVhbGl0eUxhYmVsID0gJ0NsZWFuIEltcHJlc3Npb24nO1xuICAgIH1cblxuICAgIGNvbnN0IGJhc2VCb29rcyA9IDYgKyBzLnVwZ3JhZGVzLm9ha1NjcmV3ICogMyArIHMudXBncmFkZXMub2lsSW5rICogMjtcbiAgICBjb25zdCBwcm9kdWNlZCA9IE1hdGgubWF4KDQsIE1hdGgucm91bmQoYmFzZUJvb2tzICogbXVsdCkpO1xuICAgIHMuYm9va3NQcmludGVkICs9IHByb2R1Y2VkO1xuXG4gICAgY29uc3QgZWRpdGlvbiA9IHMubG9ja2VkRnJhbWU7XG4gICAgaWYgKGVkaXRpb24gPT09ICdsYXRpbicpIHtcbiAgICAgIHMubGF0aW5QcmludGVkICs9IHByb2R1Y2VkO1xuICAgICAgY29uc3QgY29pbkdhaW4gPSBNYXRoLnJvdW5kKCg0MCArIHMuZWZmaWNpZW5jeSAqIDQuNSkgKiBtdWx0KTtcbiAgICAgIHMuZmxvcmlucyArPSBjb2luR2FpbjtcbiAgICAgIHMuc3VzcGljaW9uID0gTWF0aC5tYXgoMCwgcy5zdXNwaWNpb24gLSA2KTtcbiAgICAgIHRoaXMuZW1pdEZsb2F0KFNUQVRJT05TWzJdLndvcmxkWCwgMzI1LCBgJHtxdWFsaXR5TGFiZWx9ICske3Byb2R1Y2VkfSBMYXRpbiAoKyR7Y29pbkdhaW59IGZsLilgLCAnI2YyYzg1YicpO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICBzLnZlcm5hY3VsYXJQcmludGVkICs9IHByb2R1Y2VkO1xuICAgICAgY29uc3QgY29pbkdhaW4gPSBNYXRoLnJvdW5kKCgxNiArIHMuZWZmaWNpZW5jeSAqIDIuNSkgKiBtdWx0KTtcbiAgICAgIHMuZmxvcmlucyArPSBjb2luR2FpbjtcbiAgICAgIHMuc3VzcGljaW9uID0gTWF0aC5taW4oMTAwLCBzLnN1c3BpY2lvbiArIDE0KTtcbiAgICAgIHRoaXMuZW1pdEZsb2F0KFNUQVRJT05TWzJdLndvcmxkWCwgMzI1LCBgJHtxdWFsaXR5TGFiZWx9ICske3Byb2R1Y2VkfSBWZXJuYWN1bGFyICgrJHtjb2luR2Fpbn0gZmwuKWAsICcjN2NlMDhmJyk7XG4gICAgfVxuXG4gICAgcy5lZmZpY2llbmN5ID0gTnVtYmVyKChzLmVmZmljaWVuY3kgKyAwLjEyKS50b0ZpeGVkKDIpKTtcbiAgICB0aGlzLnJlY2FsY0Jvb2tDb3N0KCk7XG5cbiAgICAvLyBMYXVuY2ggbGl0ZXJhY3kgJiBpZGVhIHdhdmVzIG91dHdhcmQgZnJvbSBNYWluelxuICAgIGNvbnN0IHdhdmVQb3dlciA9IGVkaXRpb24gPT09ICd2ZXJuYWN1bGFyJ1xuICAgICAgPyAoNi41ICsgcy5lZmZpY2llbmN5ICogMC45KSAqIG11bHRcbiAgICAgIDogKDIuNiArIHMuZWZmaWNpZW5jeSAqIDAuMzUpICogbXVsdDtcbiAgICB0aGlzLnNwYXduV2F2ZXNGcm9tKCdtYWlueicsIGVkaXRpb24sIHdhdmVQb3dlciwgMCk7XG5cbiAgICAvLyBNYWlueiBpdHNlbGYgZ2FpbnMgaW1tZWRpYXRlIGxvY2FsIGxpdGVyYWN5XG4gICAgY29uc3QgbWFpbnogPSBzLmNpdGllcy5maW5kKChjKSA9PiBjLmlkID09PSAnbWFpbnonKTtcbiAgICBpZiAobWFpbnopIHtcbiAgICAgIG1haW56LmxpdGVyYWN5ID0gTWF0aC5taW4oMTAwLCBtYWluei5saXRlcmFjeSArIHdhdmVQb3dlciAqIDAuNjUpO1xuICAgIH1cbiAgICB0aGlzLnJlY2FsY0V1cm9wZUxpdGVyYWN5KCk7XG5cbiAgICBpZiAocy5mcmFtZUR1cmFiaWxpdHkgPD0gMCkge1xuICAgICAgcy5sb2NrZWRGcmFtZSA9IG51bGw7XG4gICAgfVxuXG4gICAgaWYgKHMudHV0b3JpYWxTdGVwID09PSAyKSBzLnR1dG9yaWFsU3RlcCA9IDM7XG5cbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdwcmVzcycpO1xuICAgIHRoaXMuZW1pdCgndmZ4JywgeyB0eXBlOiAncHJlc3MnLCB4OiBTVEFUSU9OU1syXS53b3JsZFggfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGJ1eVVwZ3JhZGUoa2V5OiBrZXlvZiB0eXBlb2YgVVBHUkFERV9DT1NUUyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IGxldmVsID0gcy51cGdyYWRlc1trZXldO1xuICAgIGNvbnN0IGNvc3RzID0gVVBHUkFERV9DT1NUU1trZXldO1xuICAgIGlmIChsZXZlbCA+PSBjb3N0cy5sZW5ndGgpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gY29zdHNbbGV2ZWxdO1xuICAgIGlmIChzLmZsb3JpbnMgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXRGbG9hdChzLnBsYXllci54LCAzNjAsIGBOZWVkICR7Y29zdH0gRmxvcmluc2AsICcjYjYzMjJhJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHMuZmxvcmlucyAtPSBjb3N0O1xuICAgIHMudXBncmFkZXNba2V5XSA9IGxldmVsICsgMTtcbiAgICBzLmVmZmljaWVuY3kgPSBOdW1iZXIoKHMuZWZmaWNpZW5jeSArIDAuODUpLnRvRml4ZWQoMikpO1xuICAgIHRoaXMucmVjYWxjQm9va0Nvc3QoKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsICdjb2luJyk7XG4gICAgY29uc3QgbmFtZXMgPSB7XG4gICAgICBjYXN0aW5nTW9sZDogJ1ByZWNpc2lvbiBIYW5kLU1vbGQnLFxuICAgICAgb2lsSW5rOiAnTGluc2VlZCBPaWwgSW5rJyxcbiAgICAgIG9ha1NjcmV3OiAnUmVpbmZvcmNlZCBPYWsgU2NyZXcnLFxuICAgIH07XG4gICAgdGhpcy5lbWl0RmxvYXQocy5wbGF5ZXIueCwgMzQ1LCBgVXBncmFkZWQgJHtuYW1lc1trZXldfSBMdi4ke2xldmVsICsgMX0hYCwgJyNmMmM4NWInKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgcyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZGlzcGF0Y2hBcHByZW50aWNlKHN1cHBseTogU3VwcGx5VHlwZSk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGlmIChzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHMuYXBwcmVudGljZS5zdGF0dXMgIT09ICdpZGxlJykge1xuICAgICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbM10ud29ybGRYLCAzNzUsICdBcHByZW50aWNlIGlzIG9uIGFuIGVycmFuZCEnLCAnI2Q0YTM0NicpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBvZmZlciA9IFNVUFBMWV9PRkZFUlNbc3VwcGx5XTtcbiAgICBpZiAocy5mbG9yaW5zIDwgb2ZmZXIuY29zdCkge1xuICAgICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbM10ud29ybGRYLCAzNzUsIGBOZWVkICR7b2ZmZXIuY29zdH0gRmxvcmlucyFgLCAnI2I2MzIyYScpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBzLmZsb3JpbnMgLT0gb2ZmZXIuY29zdDtcbiAgICBzLmFwcHJlbnRpY2Uuc3RhdHVzID0gJ2RlcGFydGluZyc7XG4gICAgcy5hcHByZW50aWNlLm9yZGVyID0gc3VwcGx5O1xuICAgIHMuYXBwcmVudGljZS50aW1lciA9IDA7XG4gICAgcy5hcHByZW50aWNlLmZhY2luZyA9IC0xO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NvaW4nKTtcbiAgICB0aGlzLmVtaXRGbG9hdChTVEFUSU9OU1szXS53b3JsZFgsIDM3MCwgYFNlbnQgZm9yICR7b2ZmZXIubGFiZWx9YCwgJyNmM2U0YzMnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgcyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgbWl4SW5MYXRpbigpOiBib29sZWFuIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBpZiAocy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmIChzLnN1c3BpY2lvbiA8PSAwKSB7XG4gICAgICB0aGlzLmVtaXRGbG9hdChTVEFUSU9OU1s0XS53b3JsZFgsIDM2NSwgJ1N1c3BpY2lvbiBpcyBhbHJlYWR5IDAlIScsICcjN2NlMDhmJyk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIGNvbnN0IGZyZWVXaXRoTGF0aW4gPSBzLmxhdGluUHJpbnRlZCA+PSA2O1xuICAgIGlmICghZnJlZVdpdGhMYXRpbiAmJiBzLmZsb3JpbnMgPCAxMCkge1xuICAgICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbNF0ud29ybGRYLCAzNjUsICdOZWVkIDEwIGZsLiBvciBMYXRpbiBmb2xpb3MhJywgJyNiNjMyMmEnKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKCFmcmVlV2l0aExhdGluKSBzLmZsb3JpbnMgLT0gMTA7XG4gICAgcy5zdXNwaWNpb24gPSBNYXRoLm1heCgwLCBzLnN1c3BpY2lvbiAtIDM4KTtcbiAgICBzLnBsYXllci53b3JrVGltZXIgPSAwLjU7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAncGFyY2htZW50Jyk7XG4gICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbNF0ud29ybGRYLCAzNjAsICdNaXhlZCB0cmFjdHMgaW50byBMYXRpbiBzdGFja3MhICgtMzglIFN1c3BpY2lvbiknLCAnIzdjZTA4ZicpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2UnLCBzKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVIaWRlQmxvY2tzKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGlmIChzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgcy5oaWRkZW5CbG9ja3MgPSAhcy5oaWRkZW5CbG9ja3M7XG4gICAgcy5wbGF5ZXIud29ya1RpbWVyID0gMC40NTtcbiAgICBpZiAocy5oaWRkZW5CbG9ja3MpIHtcbiAgICAgIHMuc3VzcGljaW9uID0gTWF0aC5tYXgoMCwgcy5zdXNwaWNpb24gLSA0OCk7XG4gICAgICBpZiAocy5sb2NrZWRGcmFtZSA9PT0gJ3Zlcm5hY3VsYXInKSB7XG4gICAgICAgIHMubG9ja2VkRnJhbWUgPSBudWxsO1xuICAgICAgICBzLmZyYW1lRHVyYWJpbGl0eSA9IDA7XG4gICAgICB9XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGluaycpO1xuICAgICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbNF0ud29ybGRYLCAzNjAsICdUeXBlIGJsb2NrcyBoaWRkZW4gaW4gZHJhd2VyISAoLTQ4JSknLCAnIzdjZTA4ZicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICdjbGluaycpO1xuICAgICAgdGhpcy5lbWl0RmxvYXQoU1RBVElPTlNbNF0ud29ybGRYLCAzNjAsICdUeXBlIGJsb2NrcyByZXN0b3JlZCB0byBkZXNrJywgJyNlOWIyNDQnKTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZScsIHMpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCB8fCB0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgY29uc3QgY2xhbXBlZER0ID0gTWF0aC5taW4oZHQsIDAuMSk7XG5cbiAgICAvLyBDYWxlbmRhciB3ZWVrcyBhZHZhbmNlICgxIHdlZWsgcGVyIDggc2Vjb25kcyBcdTIwMTQgd2Vla3MgaW5zdGVhZCBvZiBkZWNhZGVzISlcbiAgICBzLndlZWtUaW1lciArPSBjbGFtcGVkRHQ7XG4gICAgaWYgKHMud2Vla1RpbWVyID49IDgpIHtcbiAgICAgIHMud2Vla1RpbWVyIC09IDg7XG4gICAgICBzLndlZWsgKz0gMTtcbiAgICAgIC8vIFBhc3NpdmUgZGVjYXkgb2Ygc3VzcGljaW9uIHNsaWdodGx5IGVhY2ggd2VlayBpZiBxdWlldFxuICAgICAgaWYgKHMuc3VzcGljaW9uID4gMCAmJiAhcy5pbnNwZWN0b3IuYWN0aXZlKSB7XG4gICAgICAgIHMuc3VzcGljaW9uID0gTWF0aC5tYXgoMCwgcy5zdXNwaWNpb24gLSAyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQbGF5ZXIgbW92ZW1lbnRcbiAgICBjb25zdCBzcGVlZCA9IDI5MDtcbiAgICBpZiAocy5wbGF5ZXIud29ya1RpbWVyID4gMCkge1xuICAgICAgcy5wbGF5ZXIud29ya1RpbWVyID0gTWF0aC5tYXgoMCwgcy5wbGF5ZXIud29ya1RpbWVyIC0gY2xhbXBlZER0KTtcbiAgICB9XG5cbiAgICBsZXQgbW92ZWQgPSBmYWxzZTtcbiAgICBpZiAodGhpcy5tb3ZlSW5wdXQgIT09IDApIHtcbiAgICAgIHMucGxheWVyLnggPSBNYXRoLm1heCgxNTAsIE1hdGgubWluKFdPUkxEX1dJRFRIIC0gMTIwLCBzLnBsYXllci54ICsgdGhpcy5tb3ZlSW5wdXQgKiBzcGVlZCAqIGNsYW1wZWREdCkpO1xuICAgICAgcy5wbGF5ZXIuZmFjaW5nID0gdGhpcy5tb3ZlSW5wdXQgPiAwID8gMSA6IC0xO1xuICAgICAgbW92ZWQgPSB0cnVlO1xuICAgIH0gZWxzZSBpZiAocy5wbGF5ZXIudGFyZ2V0WCAhPT0gbnVsbCkge1xuICAgICAgY29uc3QgZHggPSBzLnBsYXllci50YXJnZXRYIC0gcy5wbGF5ZXIueDtcbiAgICAgIGlmIChNYXRoLmFicyhkeCkgPD0gMTApIHtcbiAgICAgICAgcy5wbGF5ZXIueCA9IHMucGxheWVyLnRhcmdldFg7XG4gICAgICAgIHMucGxheWVyLnRhcmdldFggPSBudWxsO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZGlyID0gZHggPiAwID8gMSA6IC0xO1xuICAgICAgICBzLnBsYXllci54ICs9IGRpciAqIHNwZWVkICogY2xhbXBlZER0O1xuICAgICAgICBzLnBsYXllci5mYWNpbmcgPSBkaXI7XG4gICAgICAgIG1vdmVkID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG4gICAgcy5wbGF5ZXIubW92aW5nID0gbW92ZWQ7XG5cbiAgICAvLyBEZXRlcm1pbmUgYWN0aXZlIHN0YXRpb24gKGNsb3Nlc3Qgc3RhdGlvbilcbiAgICBsZXQgY2xvc2VzdCA9IFNUQVRJT05TWzBdO1xuICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3Qgc3Qgb2YgU1RBVElPTlMpIHtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLmFicyhzLnBsYXllci54IC0gc3Qud29ybGRYKTtcbiAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBjbG9zZXN0ID0gc3Q7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChzLnBsYXllci5hY3RpdmVTdGF0aW9uICE9PSBjbG9zZXN0LmlkKSB7XG4gICAgICBzLnBsYXllci5hY3RpdmVTdGF0aW9uID0gY2xvc2VzdC5pZDtcbiAgICB9XG5cbiAgICAvLyBQcmVzcyBwdWxsIGdhdWdlXG4gICAgaWYgKHMucHJlc3NQdWxsLmNvb2xkb3duID4gMCkge1xuICAgICAgcy5wcmVzc1B1bGwuY29vbGRvd24gPSBNYXRoLm1heCgwLCBzLnByZXNzUHVsbC5jb29sZG93biAtIGNsYW1wZWREdCk7XG4gICAgfVxuICAgIGlmIChzLnByZXNzUHVsbC5ob2xkaW5nKSB7XG4gICAgICBzLnByZXNzUHVsbC5jaGFyZ2UgPSBNYXRoLm1pbigxLCBzLnByZXNzUHVsbC5jaGFyZ2UgKyBjbGFtcGVkRHQgKiAwLjkyKTtcbiAgICAgIGlmIChzLnByZXNzUHVsbC5jaGFyZ2UgPj0gMSkge1xuICAgICAgICB0aGlzLnJlbGVhc2VQcmVzc1B1bGwoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFwcHJlbnRpY2UgZXJyYW5kIHN0YXRlIG1hY2hpbmVcbiAgICB0aGlzLnVwZGF0ZUFwcHJlbnRpY2UoY2xhbXBlZER0KTtcblxuICAgIC8vIENodXJjaCBJbnNwZWN0b3Igc3RhdGUgbWFjaGluZVxuICAgIHRoaXMudXBkYXRlSW5zcGVjdG9yKGNsYW1wZWREdCk7XG5cbiAgICAvLyBFdXJvcGVhbiBEaWZmdXNpb24gV2F2ZXNcbiAgICB0aGlzLnVwZGF0ZVdhdmVzKGNsYW1wZWREdCk7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlJywgcyk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUFwcHJlbnRpY2UoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGEgPSB0aGlzLnN0YXRlLmFwcHJlbnRpY2U7XG4gICAgY29uc3QgYmVuY2hYID0gU1RBVElPTlNbM10ud29ybGRYIC0gNzU7XG4gICAgY29uc3Qgd2Fsa1NwZWVkID0gMjQwO1xuXG4gICAgaWYgKGEuc3RhdHVzID09PSAnZGVwYXJ0aW5nJykge1xuICAgICAgYS5mYWNpbmcgPSAtMTtcbiAgICAgIGEueCAtPSB3YWxrU3BlZWQgKiBkdDtcbiAgICAgIGlmIChhLnggPD0gRE9PUl9YKSB7XG4gICAgICAgIGEueCA9IERPT1JfWDtcbiAgICAgICAgYS5zdGF0dXMgPSAnYXdheSc7XG4gICAgICAgIGEudGltZXIgPSBhLmR1cmF0aW9uO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoYS5zdGF0dXMgPT09ICdhd2F5Jykge1xuICAgICAgYS50aW1lciAtPSBkdDtcbiAgICAgIGlmIChhLnRpbWVyIDw9IDApIHtcbiAgICAgICAgYS5zdGF0dXMgPSAncmV0dXJuaW5nJztcbiAgICAgICAgYS5mYWNpbmcgPSAxO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoYS5zdGF0dXMgPT09ICdyZXR1cm5pbmcnKSB7XG4gICAgICBhLmZhY2luZyA9IDE7XG4gICAgICBhLnggKz0gd2Fsa1NwZWVkICogZHQ7XG4gICAgICBpZiAoYS54ID49IGJlbmNoWCkge1xuICAgICAgICBhLnggPSBiZW5jaFg7XG4gICAgICAgIGEuc3RhdHVzID0gJ2lkbGUnO1xuICAgICAgICBpZiAoYS5vcmRlcikge1xuICAgICAgICAgIGNvbnN0IG9mZmVyID0gU1VQUExZX09GRkVSU1thLm9yZGVyXTtcbiAgICAgICAgICB0aGlzLnN0YXRlW2Eub3JkZXJdICs9IG9mZmVyLmFtb3VudDtcbiAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdwYXJjaG1lbnQnKTtcbiAgICAgICAgICB0aGlzLmVtaXRGbG9hdChTVEFUSU9OU1szXS53b3JsZFgsIDM2NSwgYCske29mZmVyLmFtb3VudH0gJHtvZmZlci5sYWJlbH0gZGVsaXZlcmVkIWAsICcjN2NlMDhmJyk7XG4gICAgICAgICAgYS5vcmRlciA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUluc3BlY3RvcihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgY29uc3QgaW5zcCA9IHMuaW5zcGVjdG9yO1xuICAgIGNvbnN0IGluc3BlY3RYID0gU1RBVElPTlNbMV0ud29ybGRYICsgOTU7XG4gICAgY29uc3Qgd2Fsa1NwZWVkID0gMTQ1O1xuXG4gICAgaWYgKCFpbnNwLmFjdGl2ZSkge1xuICAgICAgLy8gT25seSB0cmlnZ2VyIGFmdGVyIHRoZSBwbGF5ZXIgaGFzIHByaW50ZWQgYXQgbGVhc3Qgb25jZVxuICAgICAgaWYgKHMuYm9va3NQcmludGVkID4gMCkge1xuICAgICAgICBjb25zdCByYXRlID0gMSArIChzLnN1c3BpY2lvbiAvIDYwKTtcbiAgICAgICAgaW5zcC5jb29sZG93biAtPSBkdCAqIHJhdGU7XG4gICAgICAgIGlmIChpbnNwLmNvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICBpbnNwLmFjdGl2ZSA9IHRydWU7XG4gICAgICAgICAgaW5zcC5waGFzZSA9ICdlbnRlcmluZyc7XG4gICAgICAgICAgaW5zcC54ID0gRE9PUl9YO1xuICAgICAgICAgIGluc3AuZmFjaW5nID0gMTtcbiAgICAgICAgICBpbnNwLmZpbmVBcHBsaWVkID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnYmVsbCcpO1xuICAgICAgICAgIHRoaXMuZW1pdCgnaW5zcGVjdG9yRXZlbnQnLCB7XG4gICAgICAgICAgICB0eXBlOiAnYXJyaXZpbmcnLFxuICAgICAgICAgICAgbWVzc2FnZTogJ0NodXJjaCBJbnNwZWN0b3IgYXBwcm9hY2hpbmchIEhpZGUgdmVybmFjdWxhciB0eXBlIG9yIG1peCBzdGFja3MgYXQgQm9vayBTdGFja3MhJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChpbnNwLnBoYXNlID09PSAnZW50ZXJpbmcnKSB7XG4gICAgICBpbnNwLnggKz0gd2Fsa1NwZWVkICogZHQ7XG4gICAgICBpZiAoaW5zcC54ID49IGluc3BlY3RYKSB7XG4gICAgICAgIGluc3AueCA9IGluc3BlY3RYO1xuICAgICAgICBpbnNwLnBoYXNlID0gJ2luc3BlY3RpbmcnO1xuICAgICAgICBpbnNwLnRpbWVyID0gMTEuNTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGluc3AucGhhc2UgPT09ICdpbnNwZWN0aW5nJykge1xuICAgICAgaW5zcC50aW1lciAtPSBkdDtcbiAgICAgIGlmIChpbnNwLnRpbWVyIDw9IDApIHtcbiAgICAgICAgLy8gUmVzb2x2ZSBpbnNwZWN0aW9uXG4gICAgICAgIGlmICghaW5zcC5maW5lQXBwbGllZCkge1xuICAgICAgICAgIGluc3AuZmluZUFwcGxpZWQgPSB0cnVlO1xuICAgICAgICAgIGlmIChzLnN1c3BpY2lvbiA+PSA0NSAmJiAhcy5oaWRkZW5CbG9ja3MpIHtcbiAgICAgICAgICAgIGNvbnN0IGZpbmUgPSBNYXRoLm1pbihzLmZsb3JpbnMsIDMwKTtcbiAgICAgICAgICAgIHMuZmxvcmlucyAtPSBmaW5lO1xuICAgICAgICAgICAgcy5zdXNwaWNpb24gPSBNYXRoLm1heCgxMCwgcy5zdXNwaWNpb24gLSAzNSk7XG4gICAgICAgICAgICBpZiAocy5sb2NrZWRGcmFtZSA9PT0gJ3Zlcm5hY3VsYXInKSB7XG4gICAgICAgICAgICAgIHMubG9ja2VkRnJhbWUgPSBudWxsO1xuICAgICAgICAgICAgICBzLmZyYW1lRHVyYWJpbGl0eSA9IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICdiZWxsJyk7XG4gICAgICAgICAgICB0aGlzLmVtaXQoJ2luc3BlY3RvckV2ZW50Jywge1xuICAgICAgICAgICAgICB0eXBlOiAnZmluZWQnLFxuICAgICAgICAgICAgICBtZXNzYWdlOiBgSW5zcGVjdG9yIGZpbmVkIHlvdSAke2ZpbmV9IEZsb3JpbnMgZm9yIHVubGljZW5zZWQgdmVybmFjdWxhciBwYW1waGxldHMhYCxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgdGhpcy5lbWl0RmxvYXQoaW5zcGVjdFgsIDM0MCwgYEZpbmVkIC0ke2ZpbmV9IGZsLiFgLCAnI2UwNTI0OCcpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBjb25zdCBib251cyA9IHMubG9ja2VkRnJhbWUgPT09ICdsYXRpbicgPyAyMCA6IDA7XG4gICAgICAgICAgICBpZiAoYm9udXMgPiAwKSB7XG4gICAgICAgICAgICAgIHMuZmxvcmlucyArPSBib251cztcbiAgICAgICAgICAgICAgdGhpcy5lbWl0KCdzZngnLCAnY29pbicpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdGhpcy5lbWl0KCdpbnNwZWN0b3JFdmVudCcsIHtcbiAgICAgICAgICAgICAgdHlwZTogJ2NsZWFyZWQnLFxuICAgICAgICAgICAgICBtZXNzYWdlOiBib251cyA+IDBcbiAgICAgICAgICAgICAgICA/ICdJbnNwZWN0b3IgcHJhaXNlZCB5b3VyIExhdGluIGxpdHVyZ3kgZm9saW9zISAoKzIwIGZsLiBBYmJleSBQYXRyb25hZ2UpJ1xuICAgICAgICAgICAgICAgIDogJ0luc3BlY3RvciBmb3VuZCBub3RoaW5nIGFtaXNzIGFuZCBkZXBhcnRlZCBwZWFjZWZ1bGx5LicsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIHRoaXMuZW1pdEZsb2F0KGluc3BlY3RYLCAzNDAsIGJvbnVzID4gMCA/ICcrMjAgZmwuIFBhdHJvbmFnZSEnIDogJ0luc3BlY3Rpb24gUGFzc2VkIScsICcjN2NlMDhmJyk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGluc3AucGhhc2UgPSAnbGVhdmluZyc7XG4gICAgICAgIGluc3AuZmFjaW5nID0gLTE7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChpbnNwLnBoYXNlID09PSAnbGVhdmluZycpIHtcbiAgICAgIGluc3AueCAtPSB3YWxrU3BlZWQgKiBkdDtcbiAgICAgIGlmIChpbnNwLnggPD0gRE9PUl9YIC0gMjApIHtcbiAgICAgICAgaW5zcC5hY3RpdmUgPSBmYWxzZTtcbiAgICAgICAgaW5zcC5waGFzZSA9ICdhYnNlbnQnO1xuICAgICAgICBpbnNwLmNvb2xkb3duID0gMzY7XG4gICAgICAgIHRoaXMuZW1pdCgnaW5zcGVjdG9yRXZlbnQnLCB7IHR5cGU6ICdnb25lJywgbWVzc2FnZTogJycgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bldhdmVzRnJvbShmcm9tSWQ6IHN0cmluZywgZWRpdGlvbjogRWRpdGlvblR5cGUsIHBvd2VyOiBudW1iZXIsIGhvcDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgb3JpZ2luID0gdGhpcy5zdGF0ZS5jaXRpZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gZnJvbUlkKTtcbiAgICBpZiAoIW9yaWdpbikgcmV0dXJuO1xuICAgIGZvciAoY29uc3QgbmVpZ2hib3JJZCBvZiBvcmlnaW4ubmVpZ2hib3JzKSB7XG4gICAgICB0aGlzLnN0YXRlLndhdmVzLnB1c2goe1xuICAgICAgICBpZDogdGhpcy5uZXh0V2F2ZUlkKyssXG4gICAgICAgIGZyb21JZCxcbiAgICAgICAgdG9JZDogbmVpZ2hib3JJZCxcbiAgICAgICAgZWRpdGlvbixcbiAgICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICAgIHNwZWVkOiAwLjI4ICsgTWF0aC5taW4oMC4yNSwgdGhpcy5zdGF0ZS5lZmZpY2llbmN5ICogMC4wMyksXG4gICAgICAgIHBvd2VyLFxuICAgICAgICBob3AsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVdhdmVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCByZW1haW5pbmc6IHR5cGVvZiBzLndhdmVzID0gW107XG4gICAgZm9yIChjb25zdCB3IG9mIHMud2F2ZXMpIHtcbiAgICAgIHcucHJvZ3Jlc3MgKz0gdy5zcGVlZCAqIGR0O1xuICAgICAgaWYgKHcucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBjb25zdCBkZXN0ID0gcy5jaXRpZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gdy50b0lkKTtcbiAgICAgICAgaWYgKGRlc3QpIHtcbiAgICAgICAgICBjb25zdCBwcmV2TGl0ID0gZGVzdC5saXRlcmFjeTtcbiAgICAgICAgICBkZXN0LmxpdGVyYWN5ID0gTWF0aC5taW4oMTAwLCBkZXN0LmxpdGVyYWN5ICsgdy5wb3dlcik7XG4gICAgICAgICAgaWYgKHByZXZMaXQgPCA1MCAmJiBkZXN0LmxpdGVyYWN5ID49IDUwKSB7XG4gICAgICAgICAgICB0aGlzLmVtaXQoJ3dhdmVBcnJpdmVkJywgYCR7ZGVzdC5uYW1lfSByZWFjaGVkIDUwJSBsaXRlcmFjeSBcdTIwMTQgcHJpbnRpbmcgZ3VpbGRzIGJvb21pbmchYCk7XG4gICAgICAgICAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXZlJyk7XG4gICAgICAgICAgfSBlbHNlIGlmICh3LmhvcCA9PT0gMCkge1xuICAgICAgICAgICAgdGhpcy5lbWl0KCd3YXZlQXJyaXZlZCcsIGBJZGVhcyByZWFjaGVkICR7ZGVzdC5uYW1lfSEgKCR7TWF0aC5yb3VuZChkZXN0LmxpdGVyYWN5KX0lIGxpdGVyYWN5KWApO1xuICAgICAgICAgIH1cbiAgICAgICAgICAvLyBDYXNjYWRlIG9ud2FyZCBpZiBob3AgPCAyXG4gICAgICAgICAgaWYgKHcuaG9wIDwgMiAmJiBkZXN0Lm5laWdoYm9ycy5sZW5ndGggPiAwKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduV2F2ZXNGcm9tKGRlc3QuaWQsIHcuZWRpdGlvbiwgdy5wb3dlciAqIDAuNzIsIHcuaG9wICsgMSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVjYWxjRXVyb3BlTGl0ZXJhY3koKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHJlbWFpbmluZy5wdXNoKHcpO1xuICAgICAgfVxuICAgIH1cbiAgICBzLndhdmVzID0gcmVtYWluaW5nO1xuICB9XG5cbiAgcHJpdmF0ZSByZWNhbGNCb29rQ29zdCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICAvLyBNb25hc3RpYyBtYW51c2NyaXB0IGJhc2VsaW5lOiAxMjAgRmxvcmlucyAtPiBwbHVtbWV0cyBhcyBtb3ZhYmxlIHR5cGUgZWZmaWNpZW5jeSByaXNlc1xuICAgIGNvbnN0IGRpdmlzb3IgPSAxICsgKHMuZWZmaWNpZW5jeSAtIDEpICogMS41NSArIHMuYm9va3NQcmludGVkIC8gNTU7XG4gICAgY29uc3QgbmV3Q29zdCA9IE1hdGgubWF4KDQsIE1hdGgucm91bmQoMTIwIC8gZGl2aXNvcikpO1xuICAgIGlmIChuZXdDb3N0ICE9PSBzLmJvb2tDb3N0KSB7XG4gICAgICBzLmJvb2tDb3N0ID0gbmV3Q29zdDtcbiAgICAgIHMuY29zdEhpc3RvcnkucHVzaChuZXdDb3N0KTtcbiAgICAgIGlmIChzLmNvc3RIaXN0b3J5Lmxlbmd0aCA+IDI0KSBzLmNvc3RIaXN0b3J5LnNoaWZ0KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWNhbGNFdXJvcGVMaXRlcmFjeSgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCBhdmcgPSBzLmNpdGllcy5yZWR1Y2UoKHN1bSwgYykgPT4gc3VtICsgYy5saXRlcmFjeSwgMCkgLyBzLmNpdGllcy5sZW5ndGg7XG4gICAgcy5ldXJvcGVMaXRlcmFjeSA9IE1hdGgucm91bmQoYXZnKTtcbiAgICBzLnNjb3JlID0gTWF0aC5yb3VuZChzLmJvb2tzUHJpbnRlZCAqIDUgKyBzLmV1cm9wZUxpdGVyYWN5ICogMjUgKyAoMTIwIC0gcy5ib29rQ29zdCkgKiA0KTtcblxuICAgIGlmIChzLmV1cm9wZUxpdGVyYWN5ID49IDc1ICYmICFzLnZpY3RvcnlTaG93bikge1xuICAgICAgcy52aWN0b3J5U2hvd24gPSB0cnVlO1xuICAgICAgcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICB0aGlzLmVtaXQoJ3NmeCcsICd3YXZlJyk7XG4gICAgICB0aGlzLmVtaXQoJ3NjcmVlbkNoYW5nZScsIHMuc2NyZWVuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGVtaXRGbG9hdCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5lbWl0KCdmbG9hdGluZ1RleHQnLCB7IHgsIHksIHRleHQsIGNvbG9yIH0gc2F0aXNmaWVzIEZsb2F0aW5nVGV4dEV2ZW50KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFNUQVRJT05TLCBTVVBQTFlfT0ZGRVJTLCBVUEdSQURFX0NPU1RTIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHsgV29ya3Nob3BBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgV29ya3Nob3BTaW0gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgU3RhdGlvbklkLCBXb3Jrc2hvcFN0YXRlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBXb3Jrc2hvcFVJIHtcbiAgcHJpdmF0ZSBzaW06IFdvcmtzaG9wU2ltO1xuICBwcml2YXRlIGF1ZGlvOiBXb3Jrc2hvcEF1ZGlvO1xuICBwcml2YXRlIGxhc3RSZW5kZXJlZFN0YXRpb246IFN0YXRpb25JZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RDb250cm9sU2lnbmF0dXJlID0gJyc7XG4gIHByaXZhdGUgd2F2ZUJhbm5lclRpbWVyID0gMDtcblxuICAvLyBET00gcmVmc1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICBwcml2YXRlIGh1ZEJvdHRvbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm90dG9tJykhO1xuICBwcml2YXRlIHZhbEZsb3JpbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWZsb3JpbnMnKSE7XG4gIHByaXZhdGUgdmFsQm9va0Nvc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWJvb2tjb3N0JykhO1xuICBwcml2YXRlIHZhbFN1cHBsaWVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zdXBwbGllcycpITtcbiAgcHJpdmF0ZSB2YWxUeXBlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC10eXBlJykhO1xuICBwcml2YXRlIHZhbExpdGVyYWN5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1saXRlcmFjeScpITtcbiAgcHJpdmF0ZSB2YWxTdXNwaWNpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXN1c3BpY2lvbicpITtcbiAgcHJpdmF0ZSB2YWxEYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1kYXRlJykhO1xuXG4gIHByaXZhdGUgdHV0b3JpYWxSaWJib24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndHV0b3JpYWwtcmliYm9uJykhO1xuICBwcml2YXRlIGluc3BlY3RvclJpYmJvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwZWN0b3ItcmliYm9uJykhO1xuICBwcml2YXRlIHdhdmVSaWJib24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnd2F2ZS1yaWJib24nKSE7XG5cbiAgcHJpdmF0ZSBzdGF0aW9uTmFtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0aW9uLW5hbWUnKSE7XG4gIHByaXZhdGUgc3RhdGlvbkRlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdGlvbi1kZXNjJykhO1xuICBwcml2YXRlIHN0YXRpb25Db250cm9scyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0aW9uLWNvbnRyb2xzJykhO1xuICBwcml2YXRlIHByZXNzR2F1Z2VXcmFwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ByZXNzLWdhdWdlLXdyYXAnKSE7XG4gIHByaXZhdGUgcHJlc3NHYXVnZUZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJlc3MtZ2F1Z2UtZmlsbCcpITtcbiAgcHJpdmF0ZSBwcmVzc0dhdWdlTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncHJlc3MtZ2F1Z2UtbGFiZWwnKSE7XG5cbiAgcHJpdmF0ZSBtYXBNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXAtbW9kYWwnKSE7XG4gIHByaXZhdGUgbWFwQ29zdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXAtY29zdCcpITtcbiAgcHJpdmF0ZSBtYXBFZmYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFwLWVmZicpITtcbiAgcHJpdmF0ZSBtYXBCb29rcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYXAtYm9va3MnKSE7XG4gIHByaXZhdGUgbWFwTGl0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcC1saXQnKSE7XG5cbiAgcHJpdmF0ZSBoZWxwTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbmRNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtbW9kYWwnKSE7XG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWJvZHknKSE7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpITtcblxuICBwcml2YXRlIG5hdkNoaXBzOiBIVE1MQnV0dG9uRWxlbWVudFtdID0gW107XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBXb3Jrc2hvcFNpbSwgYXVkaW86IFdvcmtzaG9wQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5uYXZDaGlwcyA9IEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5uYXYtY2hpcCcpKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnN5bmMoc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1hcCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZU1hcCgpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtbWFwJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0udG9nZ2xlTWFwKGZhbHNlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ29wZW4nKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWhlbHAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NvdW5kJztcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGludWUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ29wZW4nKTtcbiAgICAgIHRoaXMuc2ltLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMuc2ltLmVtaXQoJ3NjcmVlbkNoYW5nZScsICdwbGF5aW5nJyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgICB0aGlzLnNpbS5yZXNldCh0cnVlKTtcbiAgICB9KTtcblxuICAgIGZvciAoY29uc3QgY2hpcCBvZiB0aGlzLm5hdkNoaXBzKSB7XG4gICAgICBjaGlwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIGNvbnN0IHN0ID0gY2hpcC5kYXRhc2V0LnN0YXRpb24gYXMgU3RhdGlvbklkO1xuICAgICAgICB0aGlzLnNpbS53YWxrVG9TdGF0aW9uKHN0KTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZScsIChzOiBXb3Jrc2hvcFN0YXRlKSA9PiB0aGlzLnN5bmMocykpO1xuICAgIHRoaXMuc2ltLm9uKCdzY3JlZW5DaGFuZ2UnLCAoc2NyZWVuOiBzdHJpbmcpID0+IHtcbiAgICAgIGlmIChzY3JlZW4gPT09ICd2aWN0b3J5Jykge1xuICAgICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ0V1cm9wZWFuIE1hc3MgTGl0ZXJhY3kgQWNoaWV2ZWQhJztcbiAgICAgICAgY29uc3QgcyA9IHRoaXMuc2ltLnN0YXRlO1xuICAgICAgICB0aGlzLmVuZEJvZHkuaW5uZXJIVE1MID1cbiAgICAgICAgICBgTWVpc3RlciBLYXNwYXIncyBNYWlueiB3b3Jrc2hvcCB0cmFuc2Zvcm1lZCBFdXJvcGUgaW4ganVzdCA8Yj4ke3Mud2Vla30gd2Vla3M8L2I+ITxici8+YCArXG4gICAgICAgICAgYFBlci1ib29rIGNvc3QgcGx1bmdlZCBmcm9tIDxiPjEyMCBmbC48L2I+IHRvIDxiPiR7cy5ib29rQ29zdH0gZmwuPC9iPiwgYCArXG4gICAgICAgICAgYHdpdGggPGI+JHtzLmJvb2tzUHJpbnRlZH08L2I+IGJvb2tzIHByaW50ZWQgYW5kIDxiPiR7cy5ldXJvcGVMaXRlcmFjeX0lPC9iPiBhdmVyYWdlIEV1cm9wZWFuIGxpdGVyYWN5LmA7XG4gICAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnb3BlbicpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgICB9XG4gICAgICB0aGlzLnN5bmModGhpcy5zaW0uc3RhdGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub24oJ2luc3BlY3RvckV2ZW50JywgKGV2OiB7IHR5cGU6IHN0cmluZzsgbWVzc2FnZTogc3RyaW5nIH0pID0+IHtcbiAgICAgIGlmIChldi50eXBlID09PSAnZ29uZScgfHwgIWV2Lm1lc3NhZ2UpIHtcbiAgICAgICAgdGhpcy5pbnNwZWN0b3JSaWJib24uY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5pbnNwZWN0b3JSaWJib24udGV4dENvbnRlbnQgPSBldi5tZXNzYWdlO1xuICAgICAgICB0aGlzLmluc3BlY3RvclJpYmJvbi5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbignd2F2ZUFycml2ZWQnLCAobXNnOiBzdHJpbmcpID0+IHtcbiAgICAgIHRoaXMud2F2ZVJpYmJvbi50ZXh0Q29udGVudCA9IG1zZztcbiAgICAgIHRoaXMud2F2ZVJpYmJvbi5jbGFzc0xpc3QuYWRkKCdzaG93Jyk7XG4gICAgICB0aGlzLndhdmVCYW5uZXJUaW1lciA9IDQuMjtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0aWNrKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy53YXZlQmFubmVyVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLndhdmVCYW5uZXJUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLndhdmVCYW5uZXJUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMud2F2ZVJpYmJvbi5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN5bmMoczogV29ya3Nob3BTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IHBsYXlpbmcgPSBzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnIHx8IHMuc2NyZWVuID09PSAndmljdG9yeSc7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgcy5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBwbGF5aW5nKTtcbiAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgcGxheWluZyk7XG4gICAgdGhpcy5tYXBNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdvcGVuJywgcy5tYXBPcGVuICYmIHBsYXlpbmcpO1xuXG4gICAgdGhpcy52YWxGbG9yaW5zLnRleHRDb250ZW50ID0gYCR7cy5mbG9yaW5zfSBmbC5gO1xuICAgIHRoaXMudmFsQm9va0Nvc3QudGV4dENvbnRlbnQgPSBgJHtzLmJvb2tDb3N0fSBmbC5gO1xuICAgIHRoaXMudmFsQm9va0Nvc3QuY2xhc3NMaXN0LnRvZ2dsZSgnY29zdC1sb3cnLCBzLmJvb2tDb3N0IDw9IDQwKTtcblxuICAgIHRoaXMudmFsU3VwcGxpZXMudGV4dENvbnRlbnQgPSBgJHtzLm1ldGFsfSAvICR7cy5wYXBlcn0gLyAke3MuaW5rfWA7XG4gICAgdGhpcy52YWxTdXBwbGllcy5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuJywgcy5tZXRhbCA8IDggfHwgcy5wYXBlciA8IDQgfHwgcy5pbmsgPCAzKTtcblxuICAgIGNvbnN0IGZyYW1lVGV4dCA9IHMubG9ja2VkRnJhbWVcbiAgICAgID8gYCR7cy5sb2NrZWRGcmFtZSA9PT0gJ2xhdGluJyA/ICdMYXRpbicgOiAnVmVybmFjLid9ICgke3MuZnJhbWVEdXJhYmlsaXR5fSlgXG4gICAgICA6ICdOb25lJztcbiAgICB0aGlzLnZhbFR5cGUudGV4dENvbnRlbnQgPSBgJHtzLnNvcnRzfSAvICR7ZnJhbWVUZXh0fWA7XG5cbiAgICB0aGlzLnZhbExpdGVyYWN5LnRleHRDb250ZW50ID0gYCR7cy5ldXJvcGVMaXRlcmFjeX0lYDtcbiAgICB0aGlzLnZhbFN1c3BpY2lvbi50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQocy5zdXNwaWNpb24pfSVgO1xuICAgIHRoaXMudmFsU3VzcGljaW9uLmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCBzLnN1c3BpY2lvbiA+PSA0NSk7XG5cbiAgICBjb25zdCB5ZWFyID0gMTQ1MCArIE1hdGguZmxvb3IoKHMud2VlayAtIDEpIC8gNTIpO1xuICAgIGNvbnN0IHdrID0gKChzLndlZWsgLSAxKSAlIDUyKSArIDE7XG4gICAgdGhpcy52YWxEYXRlLnRleHRDb250ZW50ID0gYCR7eWVhcn0gV2sgJHt3a31gO1xuXG4gICAgLy8gTWFwIHN1bW1hcnkgc3RhdHNcbiAgICBpZiAocy5tYXBPcGVuKSB7XG4gICAgICB0aGlzLm1hcENvc3QudGV4dENvbnRlbnQgPSBgMTIwIGZsLiAtPiAke3MuYm9va0Nvc3R9IGZsLmA7XG4gICAgICB0aGlzLm1hcEVmZi50ZXh0Q29udGVudCA9IGAke3MuZWZmaWNpZW5jeS50b0ZpeGVkKDEpfXhgO1xuICAgICAgdGhpcy5tYXBCb29rcy50ZXh0Q29udGVudCA9IGAke3MuYm9va3NQcmludGVkfSAoJHtzLnZlcm5hY3VsYXJQcmludGVkfSBWZXJuYWMuKWA7XG4gICAgICB0aGlzLm1hcExpdC50ZXh0Q29udGVudCA9IGAke3MuZXVyb3BlTGl0ZXJhY3l9JSAvIDc1JSBHb2FsYDtcbiAgICB9XG5cbiAgICAvLyBUdXRvcmlhbCBndWlkZWQgcHJvbXB0IHJpYmJvblxuICAgIGNvbnN0IHR1dG9yaWFsUHJvbXB0cyA9IFtcbiAgICAgICdTdGVwIDE6IEF0IHRoZSBUeXBlIEZvdW5kcnksIGNsaWNrIFwiQ2FzdCBMZXR0ZXIgU29ydHNcIiB0byBwb3VyIG1vbHRlbiBsZWFkLXRpbi1hbnRpbW9ueS4nLFxuICAgICAgJ1N0ZXAgMjogTW92ZSByaWdodCB0byB0aGUgQ29tcG9zaW5nIERlc2sgYW5kIGxvY2sgYSBMYXRpbiBvciBWZXJuYWN1bGFyIHR5cGUgZnJhbWUuJyxcbiAgICAgICdTdGVwIDM6IFdhbGsgdG8gdGhlIE9hayBTY3JldyBQcmVzcyBhbmQgaG9sZCBcIlB1bGwgUHJlc3MgQmFyXCIgKG9yIFNwYWNlKSBpbnRvIHRoZSBnb2xkIHpvbmUhJyxcbiAgICAgICdTdGVwIDQ6IE9wZW4gXCJFdXJvcGUgTWFwIChNKVwiIHRvIHdhdGNoIHlvdXIgYm9va3MgbG93ZXIgcHJpY2VzICYgcmlwcGxlIGxpdGVyYWN5IGFjcm9zcyBjaXRpZXMhJyxcbiAgICBdO1xuICAgIGlmIChwbGF5aW5nICYmIHMudHV0b3JpYWxTdGVwIDwgdHV0b3JpYWxQcm9tcHRzLmxlbmd0aCkge1xuICAgICAgdGhpcy50dXRvcmlhbFJpYmJvbi50ZXh0Q29udGVudCA9IHR1dG9yaWFsUHJvbXB0c1tzLnR1dG9yaWFsU3RlcF07XG4gICAgICB0aGlzLnR1dG9yaWFsUmliYm9uLmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50dXRvcmlhbFJpYmJvbi5jbGFzc0xpc3QucmVtb3ZlKCdzaG93Jyk7XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIG5hdiBjaGlwXG4gICAgY29uc3QgYWN0aXZlU3QgPSBzLnBsYXllci5hY3RpdmVTdGF0aW9uO1xuICAgIGZvciAoY29uc3QgY2hpcCBvZiB0aGlzLm5hdkNoaXBzKSB7XG4gICAgICBjaGlwLmNsYXNzTGlzdC50b2dnbGUoJ2N1cnJlbnQnLCBjaGlwLmRhdGFzZXQuc3RhdGlvbiA9PT0gYWN0aXZlU3QpO1xuICAgIH1cblxuICAgIC8vIFByZXNzIGdhdWdlXG4gICAgY29uc3QgaXNQcmVzcyA9IGFjdGl2ZVN0ID09PSAncHJlc3MnO1xuICAgIHRoaXMucHJlc3NHYXVnZVdyYXAuY2xhc3NMaXN0LnRvZ2dsZSgnc2hvdycsIGlzUHJlc3MpO1xuICAgIGlmIChpc1ByZXNzKSB7XG4gICAgICB0aGlzLnByZXNzR2F1Z2VGaWxsLnN0eWxlLndpZHRoID0gYCR7TWF0aC5yb3VuZChzLnByZXNzUHVsbC5jaGFyZ2UgKiAxMDApfSVgO1xuICAgICAgdGhpcy5wcmVzc0dhdWdlTGFiZWwudGV4dENvbnRlbnQgPSBzLnByZXNzUHVsbC5ob2xkaW5nXG4gICAgICAgID8gcy5wcmVzc1B1bGwuY2hhcmdlID49IDAuNjUgJiYgcy5wcmVzc1B1bGwuY2hhcmdlIDw9IDAuODlcbiAgICAgICAgICA/ICdSRUxFQVNFISdcbiAgICAgICAgICA6ICdQdWxsaW5nLi4uJ1xuICAgICAgICA6IHMubG9ja2VkRnJhbWVcbiAgICAgICAgPyAnSG9sZCBCYXInXG4gICAgICAgIDogJ05vIEZyYW1lJztcbiAgICB9XG5cbiAgICAvLyBSZWJ1aWxkIHN0YXRpb24gY29udHJvbHMgb25seSB3aGVuIHN0YXRpb24gb3Iga2V5IGF2YWlsYWJpbGl0eSBjaGFuZ2VzXG4gICAgY29uc3Qgc2lnID0gW1xuICAgICAgYWN0aXZlU3QsXG4gICAgICBzLm1ldGFsID49IDgsXG4gICAgICBzLnNvcnRzID49IDEwLFxuICAgICAgcy5wYXBlciA+PSA0LFxuICAgICAgcy5pbmsgPj0gMSxcbiAgICAgIHMubG9ja2VkRnJhbWUgPz8gJ25vbmUnLFxuICAgICAgcy5zZWxlY3RlZEVkaXRpb24sXG4gICAgICBzLmFwcHJlbnRpY2Uuc3RhdHVzLFxuICAgICAgcy5oaWRkZW5CbG9ja3MsXG4gICAgICBzLnVwZ3JhZGVzLmNhc3RpbmdNb2xkLFxuICAgICAgcy51cGdyYWRlcy5vaWxJbmssXG4gICAgICBzLnVwZ3JhZGVzLm9ha1NjcmV3LFxuICAgICAgcy5mbG9yaW5zID49IDEwLFxuICAgICAgcy5mbG9yaW5zID49IDE4LFxuICAgICAgcy5mbG9yaW5zID49IDQ1LFxuICAgICAgcy5mbG9yaW5zID49IDcwLFxuICAgIF0uam9pbignfCcpO1xuXG4gICAgaWYgKGFjdGl2ZVN0ICE9PSB0aGlzLmxhc3RSZW5kZXJlZFN0YXRpb24gfHwgc2lnICE9PSB0aGlzLmxhc3RDb250cm9sU2lnbmF0dXJlKSB7XG4gICAgICB0aGlzLmxhc3RSZW5kZXJlZFN0YXRpb24gPSBhY3RpdmVTdDtcbiAgICAgIHRoaXMubGFzdENvbnRyb2xTaWduYXR1cmUgPSBzaWc7XG4gICAgICB0aGlzLnJlbmRlclN0YXRpb25Db250cm9scyhzLCBhY3RpdmVTdCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTdGF0aW9uQ29udHJvbHMoczogV29ya3Nob3BTdGF0ZSwgc3RhdGlvbklkOiBTdGF0aW9uSWQpOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBTVEFUSU9OUy5maW5kKChzdCkgPT4gc3QuaWQgPT09IHN0YXRpb25JZCkhO1xuICAgIHRoaXMuc3RhdGlvbk5hbWUudGV4dENvbnRlbnQgPSBjZmcubmFtZTtcbiAgICB0aGlzLnN0YXRpb25EZXNjLnRleHRDb250ZW50ID0gY2ZnLmRlc2M7XG4gICAgdGhpcy5zdGF0aW9uQ29udHJvbHMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBjb25zdCBhZGRCdG4gPSAoXG4gICAgICBsYWJlbDogc3RyaW5nLFxuICAgICAgY2xzOiBzdHJpbmcsXG4gICAgICBkaXNhYmxlZDogYm9vbGVhbixcbiAgICAgIG9uQ2xpY2s6ICgpID0+IHZvaWRcbiAgICApOiBIVE1MQnV0dG9uRWxlbWVudCA9PiB7XG4gICAgICBjb25zdCBiID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBiLmNsYXNzTmFtZSA9IGB3b29kY3V0LWJ0biAke2Nsc31gLnRyaW0oKTtcbiAgICAgIGIudGV4dENvbnRlbnQgPSBsYWJlbDtcbiAgICAgIGIuZGlzYWJsZWQgPSBkaXNhYmxlZDtcbiAgICAgIGIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgb25DbGljaygpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnN0YXRpb25Db250cm9scy5hcHBlbmRDaGlsZChiKTtcbiAgICAgIHJldHVybiBiO1xuICAgIH07XG5cbiAgICBpZiAoc3RhdGlvbklkID09PSAnZm91bmRyeScpIHtcbiAgICAgIGNvbnN0IHlpZWxkQW10ID0gMTIgKyBzLnVwZ3JhZGVzLmNhc3RpbmdNb2xkICogNDtcbiAgICAgIGFkZEJ0bihgQ2FzdCBMZXR0ZXIgU29ydHMgKC04IE1ldGFsIC0+ICske3lpZWxkQW10fSlgLCAncHJpbWFyeScsIHMubWV0YWwgPCA4LCAoKSA9PlxuICAgICAgICB0aGlzLnNpbS5jYXN0U29ydHMoKVxuICAgICAgKTtcbiAgICAgIGNvbnN0IGx2ID0gcy51cGdyYWRlcy5jYXN0aW5nTW9sZDtcbiAgICAgIGlmIChsdiA8IFVQR1JBREVfQ09TVFMuY2FzdGluZ01vbGQubGVuZ3RoKSB7XG4gICAgICAgIGNvbnN0IGNvc3QgPSBVUEdSQURFX0NPU1RTLmNhc3RpbmdNb2xkW2x2XTtcbiAgICAgICAgYWRkQnRuKGBVcGdyYWRlIEhhbmQtTW9sZCBMdi4ke2x2ICsgMX0gKCR7Y29zdH0gZmwuKWAsICdnb2xkJywgcy5mbG9yaW5zIDwgY29zdCwgKCkgPT5cbiAgICAgICAgICB0aGlzLnNpbS5idXlVcGdyYWRlKCdjYXN0aW5nTW9sZCcpXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChzdGF0aW9uSWQgPT09ICdjb21wb3NpbmcnKSB7XG4gICAgICBhZGRCdG4oXG4gICAgICAgICdMYXRpbiBTY2hvbGFybHkgKCs0NCBmbC4sIFNhZmUpJyxcbiAgICAgICAgcy5zZWxlY3RlZEVkaXRpb24gPT09ICdsYXRpbicgPyAnYWN0aXZlJyA6ICcnLFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgKCkgPT4gdGhpcy5zaW0uc2V0RWRpdGlvbignbGF0aW4nKVxuICAgICAgKTtcbiAgICAgIGFkZEJ0bihcbiAgICAgICAgJ1Zlcm5hY3VsYXIgSGFuZGJvb2sgKEhpZ2ggTGl0ZXJhY3khKScsXG4gICAgICAgIHMuc2VsZWN0ZWRFZGl0aW9uID09PSAndmVybmFjdWxhcicgPyAnYWN0aXZlJyA6ICcnLFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgKCkgPT4gdGhpcy5zaW0uc2V0RWRpdGlvbigndmVybmFjdWxhcicpXG4gICAgICApO1xuICAgICAgYWRkQnRuKFxuICAgICAgICBgTG9jayAke3Muc2VsZWN0ZWRFZGl0aW9uID09PSAnbGF0aW4nID8gJ0xhdGluJyA6ICdWZXJuYWN1bGFyJ30gRnJhbWUgKC0xMCBTb3J0cylgLFxuICAgICAgICAncHJpbWFyeScsXG4gICAgICAgIHMuc29ydHMgPCAxMCxcbiAgICAgICAgKCkgPT4gdGhpcy5zaW0ubG9ja0ZyYW1lKHMuc2VsZWN0ZWRFZGl0aW9uKVxuICAgICAgKTtcbiAgICAgIGNvbnN0IGx2ID0gcy51cGdyYWRlcy5vaWxJbms7XG4gICAgICBpZiAobHYgPCBVUEdSQURFX0NPU1RTLm9pbEluay5sZW5ndGgpIHtcbiAgICAgICAgY29uc3QgY29zdCA9IFVQR1JBREVfQ09TVFMub2lsSW5rW2x2XTtcbiAgICAgICAgYWRkQnRuKGBPaWwtQmFzZWQgSW5rIEx2LiR7bHYgKyAxfSAoJHtjb3N0fSBmbC4pYCwgJ2dvbGQnLCBzLmZsb3JpbnMgPCBjb3N0LCAoKSA9PlxuICAgICAgICAgIHRoaXMuc2ltLmJ1eVVwZ3JhZGUoJ29pbEluaycpXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChzdGF0aW9uSWQgPT09ICdwcmVzcycpIHtcbiAgICAgIGNvbnN0IHB1bGxCdG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIHB1bGxCdG4uY2xhc3NOYW1lID0gJ3dvb2RjdXQtYnRuIHByaW1hcnknO1xuICAgICAgcHVsbEJ0bi50ZXh0Q29udGVudCA9ICdIb2xkIHRvIFB1bGwgUHJlc3MgQmFyIChTcGFjZSknO1xuICAgICAgcHVsbEJ0bi5kaXNhYmxlZCA9ICFzLmxvY2tlZEZyYW1lIHx8IHMucGFwZXIgPCA0IHx8IHMuaW5rIDwgMTtcbiAgICAgIGNvbnN0IHN0YXJ0UHVsbCA9IChlOiBFdmVudCkgPT4ge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnRQcmVzc1B1bGwoKTtcbiAgICAgIH07XG4gICAgICBjb25zdCBlbmRQdWxsID0gKGU6IEV2ZW50KSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0ucmVsZWFzZVByZXNzUHVsbChmYWxzZSk7XG4gICAgICB9O1xuICAgICAgcHVsbEJ0bi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIHN0YXJ0UHVsbCk7XG4gICAgICBwdWxsQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIGVuZFB1bGwpO1xuICAgICAgcHVsbEJ0bi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybGVhdmUnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5wcmVzc1B1bGwuaG9sZGluZykgdGhpcy5zaW0ucmVsZWFzZVByZXNzUHVsbChmYWxzZSk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuc3RhdGlvbkNvbnRyb2xzLmFwcGVuZENoaWxkKHB1bGxCdG4pO1xuXG4gICAgICBjb25zdCBsdiA9IHMudXBncmFkZXMub2FrU2NyZXc7XG4gICAgICBpZiAobHYgPCBVUEdSQURFX0NPU1RTLm9ha1NjcmV3Lmxlbmd0aCkge1xuICAgICAgICBjb25zdCBjb3N0ID0gVVBHUkFERV9DT1NUUy5vYWtTY3Jld1tsdl07XG4gICAgICAgIGFkZEJ0bihgVXBncmFkZSBPYWsgU2NyZXcgTHYuJHtsdiArIDF9ICgke2Nvc3R9IGZsLilgLCAnZ29sZCcsIHMuZmxvcmlucyA8IGNvc3QsICgpID0+XG4gICAgICAgICAgdGhpcy5zaW0uYnV5VXBncmFkZSgnb2FrU2NyZXcnKVxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoc3RhdGlvbklkID09PSAnc3VwcGxpZXMnKSB7XG4gICAgICBjb25zdCBidXN5ID0gcy5hcHByZW50aWNlLnN0YXR1cyAhPT0gJ2lkbGUnO1xuICAgICAgKFsnbWV0YWwnLCAncGFwZXInLCAnaW5rJ10gYXMgY29uc3QpLmZvckVhY2goKGtleSkgPT4ge1xuICAgICAgICBjb25zdCBvZmZlciA9IFNVUFBMWV9PRkZFUlNba2V5XTtcbiAgICAgICAgYWRkQnRuKFxuICAgICAgICAgIGJ1c3lcbiAgICAgICAgICAgID8gYEFwcHJlbnRpY2UgJHtzLmFwcHJlbnRpY2Uuc3RhdHVzfS4uLmBcbiAgICAgICAgICAgIDogYFRyYWRlICR7b2ZmZXIubGFiZWx9ICgke29mZmVyLmNvc3R9IGZsLiAtPiArJHtvZmZlci5hbW91bnR9KWAsXG4gICAgICAgICAgJ3ByaW1hcnknLFxuICAgICAgICAgIGJ1c3kgfHwgcy5mbG9yaW5zIDwgb2ZmZXIuY29zdCxcbiAgICAgICAgICAoKSA9PiB0aGlzLnNpbS5kaXNwYXRjaEFwcHJlbnRpY2Uoa2V5KVxuICAgICAgICApO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChzdGF0aW9uSWQgPT09ICdoaWRpbmcnKSB7XG4gICAgICBjb25zdCBmcmVlTGF0aW4gPSBzLmxhdGluUHJpbnRlZCA+PSA2O1xuICAgICAgYWRkQnRuKFxuICAgICAgICBmcmVlTGF0aW4gPyAnTWl4IGluIExhdGluIEZvbGlvcyAoRnJlZSwgLTM4JSBTdXNwaWNpb24pJyA6ICdNaXggaW4gTGF0aW4gRm9saW9zICgxMCBmbC4sIC0zOCUgU3VzcC4pJyxcbiAgICAgICAgJ3ByaW1hcnknLFxuICAgICAgICBzLnN1c3BpY2lvbiA8PSAwIHx8ICghZnJlZUxhdGluICYmIHMuZmxvcmlucyA8IDEwKSxcbiAgICAgICAgKCkgPT4gdGhpcy5zaW0ubWl4SW5MYXRpbigpXG4gICAgICApO1xuICAgICAgYWRkQnRuKFxuICAgICAgICBzLmhpZGRlbkJsb2NrcyA/ICdVbmhpZGUgVmVybmFjdWxhciBUeXBlIEJsb2NrcycgOiAnSGlkZSBUeXBlIEJsb2NrcyBpbiBEcmF3ZXIgKC00OCUgU3VzcC4pJyxcbiAgICAgICAgcy5oaWRkZW5CbG9ja3MgPyAnZ29sZCcgOiAnJyxcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICgpID0+IHRoaXMuc2ltLnRvZ2dsZUhpZGVCbG9ja3MoKVxuICAgICAgKTtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRSxHQUFJLFNBQVEsUUFBUSxHQUFHLEVBQUUsS0FBSyxRQUFRO0FBQUEsWUFDaEUsU0FBUSxRQUFRLEdBQUcsSUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEdBQUcsUUFBUTtBQUUzRCxlQUFPO0FBQUEsTUFDVDtBQVNBLGVBQVMsV0FBVyxTQUFTLEtBQUs7QUFDaEMsWUFBSSxFQUFFLFFBQVEsaUJBQWlCLEVBQUcsU0FBUSxVQUFVLElBQUksT0FBTztBQUFBLFlBQzFELFFBQU8sUUFBUSxRQUFRLEdBQUc7QUFBQSxNQUNqQztBQVNBLGVBQVNBLGdCQUFlO0FBQ3RCLGFBQUssVUFBVSxJQUFJLE9BQU87QUFDMUIsYUFBSyxlQUFlO0FBQUEsTUFDdEI7QUFTQSxNQUFBQSxjQUFhLFVBQVUsYUFBYSxTQUFTLGFBQWE7QUFDeEQsWUFBSSxRQUFRLENBQUMsR0FDVCxRQUNBO0FBRUosWUFBSSxLQUFLLGlCQUFpQixFQUFHLFFBQU87QUFFcEMsYUFBSyxRQUFTLFNBQVMsS0FBSyxTQUFVO0FBQ3BDLGNBQUksSUFBSSxLQUFLLFFBQVEsSUFBSSxFQUFHLE9BQU0sS0FBSyxTQUFTLEtBQUssTUFBTSxDQUFDLElBQUksSUFBSTtBQUFBLFFBQ3RFO0FBRUEsWUFBSSxPQUFPLHVCQUF1QjtBQUNoQyxpQkFBTyxNQUFNLE9BQU8sT0FBTyxzQkFBc0IsTUFBTSxDQUFDO0FBQUEsUUFDMUQ7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVNBLE1BQUFBLGNBQWEsVUFBVSxZQUFZLFNBQVMsVUFBVSxPQUFPO0FBQzNELFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUSxPQUNoQyxXQUFXLEtBQUssUUFBUSxHQUFHO0FBRS9CLFlBQUksQ0FBQyxTQUFVLFFBQU8sQ0FBQztBQUN2QixZQUFJLFNBQVMsR0FBSSxRQUFPLENBQUMsU0FBUyxFQUFFO0FBRXBDLGlCQUFTLElBQUksR0FBRyxJQUFJLFNBQVMsUUFBUSxLQUFLLElBQUksTUFBTSxDQUFDLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDbEUsYUFBRyxDQUFDLElBQUksU0FBUyxDQUFDLEVBQUU7QUFBQSxRQUN0QjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLGdCQUFnQixTQUFTLGNBQWMsT0FBTztBQUNuRSxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVEsT0FDaEMsWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxZQUFJLENBQUMsVUFBVyxRQUFPO0FBQ3ZCLFlBQUksVUFBVSxHQUFJLFFBQU87QUFDekIsZUFBTyxVQUFVO0FBQUEsTUFDbkI7QUFTQSxNQUFBQSxjQUFhLFVBQVUsT0FBTyxTQUFTLEtBQUssT0FBTyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFDckUsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxLQUFLLFFBQVEsR0FBRyxFQUFHLFFBQU87QUFFL0IsWUFBSSxZQUFZLEtBQUssUUFBUSxHQUFHLEdBQzVCLE1BQU0sVUFBVSxRQUNoQixNQUNBO0FBRUosWUFBSSxVQUFVLElBQUk7QUFDaEIsY0FBSSxVQUFVLEtBQU0sTUFBSyxlQUFlLE9BQU8sVUFBVSxJQUFJLFFBQVcsSUFBSTtBQUU1RSxrQkFBUSxLQUFLO0FBQUEsWUFDWCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxPQUFPLEdBQUc7QUFBQSxZQUNyRCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLEVBQUUsR0FBRztBQUFBLFlBQ3pELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxFQUFFLEdBQUc7QUFBQSxZQUM3RCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxZQUNqRSxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQ3JFLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxVQUMzRTtBQUVBLGVBQUssSUFBSSxHQUFHLE9BQU8sSUFBSSxNQUFNLE1BQUssQ0FBQyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQ2xELGlCQUFLLElBQUksQ0FBQyxJQUFJLFVBQVUsQ0FBQztBQUFBLFVBQzNCO0FBRUEsb0JBQVUsR0FBRyxNQUFNLFVBQVUsU0FBUyxJQUFJO0FBQUEsUUFDNUMsT0FBTztBQUNMLGNBQUksU0FBUyxVQUFVLFFBQ25CO0FBRUosZUFBSyxJQUFJLEdBQUcsSUFBSSxRQUFRLEtBQUs7QUFDM0IsZ0JBQUksVUFBVSxDQUFDLEVBQUUsS0FBTSxNQUFLLGVBQWUsT0FBTyxVQUFVLENBQUMsRUFBRSxJQUFJLFFBQVcsSUFBSTtBQUVsRixvQkFBUSxLQUFLO0FBQUEsY0FDWCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxPQUFPO0FBQUc7QUFBQSxjQUNwRCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLEVBQUU7QUFBRztBQUFBLGNBQ3hELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSSxFQUFFO0FBQUc7QUFBQSxjQUM1RCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLElBQUksSUFBSSxFQUFFO0FBQUc7QUFBQSxjQUNoRTtBQUNFLG9CQUFJLENBQUMsS0FBTSxNQUFLLElBQUksR0FBRyxPQUFPLElBQUksTUFBTSxNQUFLLENBQUMsR0FBRyxJQUFJLEtBQUssS0FBSztBQUM3RCx1QkFBSyxJQUFJLENBQUMsSUFBSSxVQUFVLENBQUM7QUFBQSxnQkFDM0I7QUFFQSwwQkFBVSxDQUFDLEVBQUUsR0FBRyxNQUFNLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSTtBQUFBLFlBQ3BEO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVdBLE1BQUFBLGNBQWEsVUFBVSxLQUFLLFNBQVMsR0FBRyxPQUFPLElBQUksU0FBUztBQUMxRCxlQUFPLFlBQVksTUFBTSxPQUFPLElBQUksU0FBUyxLQUFLO0FBQUEsTUFDcEQ7QUFXQSxNQUFBQSxjQUFhLFVBQVUsT0FBTyxTQUFTLEtBQUssT0FBTyxJQUFJLFNBQVM7QUFDOUQsZUFBTyxZQUFZLE1BQU0sT0FBTyxJQUFJLFNBQVMsSUFBSTtBQUFBLE1BQ25EO0FBWUEsTUFBQUEsY0FBYSxVQUFVLGlCQUFpQixTQUFTLGVBQWUsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN4RixZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLEtBQUssUUFBUSxHQUFHLEVBQUcsUUFBTztBQUMvQixZQUFJLENBQUMsSUFBSTtBQUNQLHFCQUFXLE1BQU0sR0FBRztBQUNwQixpQkFBTztBQUFBLFFBQ1Q7QUFFQSxZQUFJLFlBQVksS0FBSyxRQUFRLEdBQUc7QUFFaEMsWUFBSSxVQUFVLElBQUk7QUFDaEIsY0FDRSxVQUFVLE9BQU8sT0FDaEIsQ0FBQyxRQUFRLFVBQVUsVUFDbkIsQ0FBQyxXQUFXLFVBQVUsWUFBWSxVQUNuQztBQUNBLHVCQUFXLE1BQU0sR0FBRztBQUFBLFVBQ3RCO0FBQUEsUUFDRixPQUFPO0FBQ0wsbUJBQVMsSUFBSSxHQUFHLFNBQVMsQ0FBQyxHQUFHLFNBQVMsVUFBVSxRQUFRLElBQUksUUFBUSxLQUFLO0FBQ3ZFLGdCQUNFLFVBQVUsQ0FBQyxFQUFFLE9BQU8sTUFDbkIsUUFBUSxDQUFDLFVBQVUsQ0FBQyxFQUFFLFFBQ3RCLFdBQVcsVUFBVSxDQUFDLEVBQUUsWUFBWSxTQUNyQztBQUNBLHFCQUFPLEtBQUssVUFBVSxDQUFDLENBQUM7QUFBQSxZQUMxQjtBQUFBLFVBQ0Y7QUFLQSxjQUFJLE9BQU8sT0FBUSxNQUFLLFFBQVEsR0FBRyxJQUFJLE9BQU8sV0FBVyxJQUFJLE9BQU8sQ0FBQyxJQUFJO0FBQUEsY0FDcEUsWUFBVyxNQUFNLEdBQUc7QUFBQSxRQUMzQjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLHFCQUFxQixTQUFTLG1CQUFtQixPQUFPO0FBQzdFLFlBQUk7QUFFSixZQUFJLE9BQU87QUFDVCxnQkFBTSxTQUFTLFNBQVMsUUFBUTtBQUNoQyxjQUFJLEtBQUssUUFBUSxHQUFHLEVBQUcsWUFBVyxNQUFNLEdBQUc7QUFBQSxRQUM3QyxPQUFPO0FBQ0wsZUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixlQUFLLGVBQWU7QUFBQSxRQUN0QjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBS0EsTUFBQUEsY0FBYSxVQUFVLE1BQU1BLGNBQWEsVUFBVTtBQUNwRCxNQUFBQSxjQUFhLFVBQVUsY0FBY0EsY0FBYSxVQUFVO0FBSzVELE1BQUFBLGNBQWEsV0FBVztBQUt4QixNQUFBQSxjQUFhLGVBQWVBO0FBSzVCLFVBQUksZ0JBQWdCLE9BQU8sUUFBUTtBQUNqQyxlQUFPLFVBQVVBO0FBQUEsTUFDbkI7QUFBQTtBQUFBOzs7QUMvVUEsTUFBQUMsaUJBQW1COzs7QUM0RG5CLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1QjtBQUUxQixjQUFRLFFBQVEsRUFDYixLQUFLLEVBQUUsRUFDUDtBQUFBLFFBQ0MsQ0FBQyxVQUFVO0FBQ1QsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1Ysb0JBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsUUFDQSxDQUFDLFFBQVE7QUFDUCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixtQkFBTyxHQUFHO0FBQUEsVUFDWjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDSixDQUFDO0FBQUEsRUFDSDtBQUVBLFdBQVMsaUJBQW9CLEtBQWEsY0FBb0I7QUFDNUQsUUFBSTtBQUNGLFlBQU0sTUFBTSxXQUFXLGNBQWMsUUFBUSxHQUFHO0FBQ2hELFVBQUksUUFBUSxRQUFRLFFBQVEsT0FBVyxRQUFPO0FBQzlDLGFBQU8sS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUN2QixRQUFRO0FBQ04sYUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGO0FBRUEsV0FBUyxrQkFBa0IsS0FBYSxPQUFzQjtBQUM1RCxRQUFJO0FBQ0YsVUFBSSxVQUFVLFFBQVc7QUFDdkIsbUJBQVcsY0FBYyxXQUFXLEdBQUc7QUFDdkM7QUFBQSxNQUNGO0FBQ0EsWUFBTSxhQUFhLEtBQUssVUFBVSxLQUFLO0FBQ3ZDLFVBQUksZUFBZSxRQUFXO0FBQzVCLG1CQUFXLGNBQWMsUUFBUSxLQUFLLFVBQVU7QUFBQSxNQUNsRDtBQUFBLElBQ0YsUUFBUTtBQUFBLElBRVI7QUFBQSxFQUNGO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxjQUE2QjtBQUMzRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixjQUFNLFFBQVEsTUFBTTtBQUFBLFVBQWdCO0FBQUEsVUFBUyxNQUMzQyxRQUFRLElBQU8sS0FBSyxZQUFZO0FBQUEsUUFDbEM7QUFDQSxlQUFPLFVBQVUsUUFBUSxVQUFVLFNBQVksZUFBZTtBQUFBLE1BQ2hFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLFdBQU8saUJBQWlCLEtBQUssWUFBWTtBQUFBLEVBQzNDO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxPQUFzQjtBQUNwRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixlQUFPLE1BQU0sZ0JBQWdCLFNBQVMsTUFBTSxRQUFRLElBQUksS0FBSyxLQUFLLENBQUM7QUFBQSxNQUNyRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxzQkFBa0IsS0FBSyxLQUFLO0FBQzVCLFdBQU87QUFBQSxFQUNUOzs7QUN4RkEsV0FBUyxRQUFRLEdBQW1CO0FBQ2xDLFdBQU8sT0FBTyxTQUFTLENBQUMsSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxDQUFDLENBQUMsSUFBSTtBQUFBLEVBQzVEO0FBRUEsaUJBQWUsY0FBYyxLQUFzQztBQUNqRSxVQUFNLE1BQU0sTUFBTSxVQUEwQixLQUFLLElBQUk7QUFDckQsV0FBTyxPQUFPLFFBQVEsWUFBWSxNQUFNO0FBQUEsRUFDMUM7QUFFQSxXQUFTLGVBQWUsS0FBYSxPQUFzQjtBQUN6RCxTQUFLLFVBQVUsS0FBSyxLQUFLO0FBQUEsRUFDM0I7QUFHTyxXQUFTLFlBQVksVUFBd0IsQ0FBQyxHQUFpQjtBQUNwRSxRQUFJLFlBQVksUUFBUSxRQUFRLGFBQWEsR0FBRztBQUNoRCxRQUFJLFlBQVksUUFBUSxRQUFRLGFBQWEsR0FBRztBQUNoRCxRQUFJLFFBQVEsUUFBUSxRQUFRLFNBQVMsS0FBSztBQUMxQyxVQUFNLGlCQUFpQixRQUFRO0FBQy9CLFVBQU0scUJBQXFCLEtBQUssSUFBSSxHQUFHLFFBQVEsc0JBQXNCLEVBQUU7QUFDdkUsVUFBTSxNQUFNLFFBQVEsUUFBUSxNQUFNLFlBQVksSUFBSTtBQUVsRCxRQUFJLE1BQTJCO0FBQy9CLFFBQUksYUFBOEI7QUFDbEMsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFVBQTJCO0FBQy9CLFFBQUksV0FBVztBQUNmLFFBQUksb0JBQW9CO0FBRXhCLFVBQU0sV0FBVyxvQkFBSSxJQUF5QjtBQUM5QyxVQUFNLFVBQVUsb0JBQUksSUFBeUI7QUFDN0MsVUFBTSxlQUFlLG9CQUFJLElBQTJCO0FBQ3BELFVBQU0saUJBQWlCLG9CQUFJLElBQVk7QUFDdkMsVUFBTSxpQkFBaUIsb0JBQUksSUFBeUM7QUFDcEUsVUFBTSxZQUFZLG9CQUFJLElBQW9CO0FBRTFDLFFBQUksYUFJTztBQUNYLFFBQUksYUFBeUQ7QUFDN0QsUUFBSSxnQkFBK0I7QUFDbkMsUUFBSSxnQkFBZ0I7QUFFcEIsUUFBSSxnQkFBZ0I7QUFDbEIsV0FBSyxjQUFjLGNBQWMsRUFBRSxLQUFLLENBQUMsVUFBVTtBQUNqRCxZQUFJLENBQUMsWUFBWSxDQUFDLHFCQUFxQixVQUFVLE1BQU07QUFDckQsa0JBQVE7QUFDUixvQkFBVTtBQUFBLFFBQ1o7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBRUEsYUFBUyxZQUFrQjtBQUN6QixVQUFJLFdBQVksWUFBVyxLQUFLLFFBQVEsUUFBUSxJQUFJO0FBQ3BELFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUNsQyxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFBQSxJQUNwQztBQUVBLGFBQVMsZ0JBQXFDO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBQ3JCLFVBQUksSUFBSyxRQUFPO0FBQ2hCLFlBQU0sT0FDSixRQUFRLGtCQUNQLE1BQU07QUFDTCxjQUFNLFdBQ0osV0FBVyxnQkFDVixXQUNFO0FBQ0wsWUFBSSxDQUFDLFNBQVUsT0FBTSxJQUFJLE1BQU0sMEJBQTBCO0FBQ3pELGVBQU8sSUFBSSxTQUFTO0FBQUEsTUFDdEI7QUFDRixVQUFJO0FBQ0YsY0FBTSxLQUFLO0FBQ1gscUJBQWEsSUFBSSxXQUFXO0FBQzVCLGtCQUFVLElBQUksV0FBVztBQUN6QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixtQkFBVyxRQUFRLElBQUksV0FBVztBQUNsQyxrQkFBVTtBQUNWLGVBQU87QUFBQSxNQUNULFFBQVE7QUFDTixjQUFNO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsV0FBVyxLQUFnRDtBQUN4RSxVQUFJO0FBRUYsY0FBTSxNQUFNLE1BQU0sTUFBTSxPQUFPLEdBQUcsQ0FBQztBQUNuQyxZQUFJLENBQUMsSUFBSSxHQUFJLFFBQU87QUFDcEIsZUFBTyxNQUFNLElBQUksWUFBWTtBQUFBLE1BQy9CLFFBQVE7QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxjQUFjLFVBQStDO0FBQzFFLFVBQUksU0FBVSxRQUFPO0FBQ3JCLFlBQU0sU0FBUyxRQUFRLElBQUksUUFBUTtBQUNuQyxVQUFJLE9BQVEsUUFBTztBQUNuQixZQUFNLFdBQVcsZUFBZSxJQUFJLFFBQVE7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFFckIsWUFBTSxRQUFRLFlBQVk7QUFDeEIsWUFBSTtBQUNGLGdCQUFNLGNBQWMsYUFBYSxJQUFJLFFBQVE7QUFDN0MsY0FBSSxhQUFhO0FBQ2Ysa0JBQU07QUFDTixnQkFBSSxTQUFVLFFBQU87QUFDckIsa0JBQU0sWUFBWSxRQUFRLElBQUksUUFBUTtBQUN0QyxnQkFBSSxVQUFXLFFBQU87QUFBQSxVQUN4QjtBQUNBLGdCQUFNLFdBQVcsY0FBYztBQUMvQixjQUFJLENBQUMsU0FBVSxRQUFPO0FBQ3RCLGNBQUksUUFBUSxTQUFTLElBQUksUUFBUTtBQUNqQyxjQUFJLENBQUMsT0FBTztBQUNWLGdCQUFJLGVBQWUsSUFBSSxRQUFRLEVBQUcsUUFBTztBQUN6QyxrQkFBTSxVQUFVLE1BQU0sV0FBVyxRQUFRO0FBQ3pDLGdCQUFJLENBQUMsV0FBVyxTQUFVLFFBQU87QUFDakMsb0JBQVE7QUFBQSxVQUNWO0FBRUEsZ0JBQU0sTUFBTSxNQUFNLFNBQVMsZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDekQsY0FBSSxTQUFVLFFBQU87QUFDckIsbUJBQVMsT0FBTyxRQUFRO0FBQ3hCLGtCQUFRLElBQUksVUFBVSxHQUFHO0FBQ3pCLGlCQUFPO0FBQUEsUUFDVCxRQUFRO0FBQ04sbUJBQVMsT0FBTyxRQUFRO0FBQ3hCLGlCQUFPO0FBQUEsUUFDVCxVQUFFO0FBQ0EseUJBQWUsT0FBTyxRQUFRO0FBQUEsUUFDaEM7QUFBQSxNQUNGLEdBQUc7QUFDSCxxQkFBZSxJQUFJLFVBQVUsSUFBSTtBQUNqQyxhQUFPO0FBQUEsSUFDVDtBQUVBLGFBQVMsUUFBUSxTQUFTLEdBQVM7QUFDakM7QUFDQSxtQkFBYTtBQUNiLHNCQUFnQjtBQUNoQixVQUFJLENBQUMsV0FBWTtBQUNqQixZQUFNLFNBQVM7QUFDZixtQkFBYTtBQUNiLFVBQUk7QUFDRixZQUFJLFNBQVMsS0FBSyxPQUFPLE9BQU8sS0FBSyxLQUFLLHlCQUF5QjtBQUNqRSxnQkFBTSxJQUFJLElBQUk7QUFDZCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLENBQUM7QUFDMUMsaUJBQU8sS0FBSyxLQUFLLGlCQUFpQixPQUFPLEtBQUssS0FBSyxPQUFPLENBQUM7QUFDM0QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixHQUFHLElBQUksU0FBUyxHQUFJO0FBQzdELGlCQUFPLE9BQU8sS0FBSyxJQUFJLFNBQVMsR0FBSTtBQUFBLFFBQ3RDLE9BQU87QUFDTCxpQkFBTyxPQUFPLEtBQUs7QUFBQSxRQUNyQjtBQUFBLE1BQ0YsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBRUEsYUFBUyxZQUFZLEtBQWEsTUFBc0IsS0FBbUI7QUFDekUsc0JBQWdCO0FBQ2hCLFdBQUssY0FBYyxHQUFHLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDdkMsWUFBSSxRQUFRLGlCQUFpQixrQkFBa0IsS0FBSztBQUNsRCwwQkFBZ0I7QUFBQSxRQUNsQjtBQUNBLFlBQUksWUFBWSxRQUFRLGlCQUFpQixDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsU0FBUztBQUNwRTtBQUFBLFFBQ0Y7QUFDQSxZQUFJLElBQUksVUFBVSxhQUFhO0FBQzdCLHVCQUFhLEVBQUMsS0FBSyxLQUFJO0FBQ3ZCO0FBQUEsUUFDRjtBQUNBLGNBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxjQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLGNBQU0sWUFBWSxRQUFRLEtBQUssVUFBVSxDQUFDO0FBQzFDLGVBQU8sU0FBUztBQUNoQixlQUFPLE9BQU8sS0FBSyxRQUFRO0FBQzNCLGVBQU8sUUFBUSxJQUFJO0FBQ25CLGFBQUssUUFBUSxPQUFPO0FBQ3BCLGNBQU0sU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLFVBQVUsQ0FBQztBQUMzQyxZQUFJLFNBQVMsS0FBSyxLQUFLLEtBQUsseUJBQXlCO0FBQ25ELGdCQUFNLElBQUksSUFBSTtBQUNkLGVBQUssS0FBSyxpQkFBaUIsR0FBRyxDQUFDO0FBQy9CLGVBQUssS0FBSyx3QkFBd0IsV0FBVyxJQUFJLFNBQVMsR0FBSTtBQUFBLFFBQ2hFLE9BQU87QUFDTCxlQUFLLEtBQUssUUFBUTtBQUFBLFFBQ3BCO0FBQ0EsZUFBTyxVQUFVLE1BQU07QUFDckIsY0FBSSxZQUFZLFdBQVcsUUFBUTtBQUNqQyx5QkFBYTtBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQ0EsZUFBTyxNQUFNO0FBQ2IscUJBQWEsRUFBQyxLQUFLLFFBQVEsS0FBSTtBQUFBLE1BQ2pDLENBQUM7QUFBQSxJQUNIO0FBRUEsYUFBUyxRQUFRLFVBQWtCLE9BQXVCLENBQUMsR0FBUztBQUNsRSxVQUFJLFNBQVU7QUFDZCxVQUFJLFlBQVksUUFBUSxZQUFZLGtCQUFrQixTQUFVO0FBQ2hFLGNBQVEsS0FBSyxVQUFVLENBQUM7QUFDeEIsWUFBTSxNQUFNLEVBQUU7QUFDZCxZQUFNLFdBQVcsY0FBYztBQUMvQixVQUFJLENBQUMsWUFBWSxTQUFTLFVBQVUsYUFBYTtBQUMvQyxxQkFBYSxFQUFDLEtBQUssVUFBVSxLQUFJO0FBQ2pDO0FBQUEsTUFDRjtBQUNBLGtCQUFZLFVBQVUsTUFBTSxHQUFHO0FBQUEsSUFDakM7QUFFQSxtQkFBZSxTQUF3QjtBQUNyQyxVQUFJLFNBQVU7QUFDZCxZQUFNLFdBQVcsY0FBYztBQUMvQixVQUFJLENBQUMsU0FBVTtBQUNmLFVBQUksU0FBUyxVQUFVLGFBQWE7QUFDbEMsWUFBSTtBQUNGLGdCQUFNLFNBQVMsT0FBTztBQUFBLFFBQ3hCLFFBQVE7QUFDTjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQ0EsVUFBSSxTQUFTLFVBQVUsV0FBVztBQUNoQyxjQUFNLE1BQU07QUFDWixZQUFJLGNBQWMsQ0FBQyxVQUFVO0FBQzNCLGdCQUFNLEVBQUMsS0FBSyxLQUFJLElBQUk7QUFDcEIsdUJBQWE7QUFDYixzQkFBWSxLQUFLLE1BQU0sYUFBYTtBQUFBLFFBQ3RDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxVQUFNLFFBQVEsSUFBSSxnQkFBZ0I7QUFDbEMsVUFBTSxNQUFPLFdBQWlDO0FBQzlDLFFBQUksS0FBSyxrQkFBa0I7QUFDekIsWUFBTSxZQUFZLE1BQU07QUFDdEIsYUFBSyxPQUFPO0FBQUEsTUFDZDtBQUNBLFVBQUksaUJBQWlCLGVBQWUsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFDckUsVUFBSSxpQkFBaUIsV0FBVyxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUFBLElBQ25FO0FBRUEsV0FBTztBQUFBLE1BQ0wsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0E7QUFBQSxNQUNBLE1BQU0sS0FBSyxRQUFRO0FBQ2pCLFlBQUksU0FBVSxRQUFPLEVBQUMsUUFBUSxDQUFDLEdBQUcsUUFBUSxPQUFPLEtBQUssTUFBTSxFQUFDO0FBQzdELGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxRQUFRO0FBQUEsVUFDWixPQUFPLFFBQVEsTUFBTSxFQUFFLElBQUksQ0FBQyxDQUFDLEtBQUssR0FBRyxNQUFNO0FBQ3pDLDJCQUFlLElBQUksR0FBRztBQUN0QixrQkFBTSxRQUFRLFlBQVk7QUFDeEIsb0JBQU0sUUFBUSxNQUFNLFdBQVcsR0FBRztBQUNsQyxrQkFBSSxDQUFDLFNBQVMsVUFBVTtBQUN0Qix1QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGNBQ0Y7QUFDQSxrQkFBSSxLQUFLO0FBQ1Asb0JBQUk7QUFDRix3QkFBTSxNQUFNLE1BQU0sSUFBSSxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUNwRCxzQkFBSSxVQUFVO0FBQ1osMkJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxrQkFDRjtBQUNBLDBCQUFRLElBQUksS0FBSyxHQUFHO0FBQ3BCLHlCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsZ0JBQ0YsUUFBUTtBQUNOLHlCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsZ0JBQ0Y7QUFBQSxjQUNGO0FBQ0EsdUJBQVMsSUFBSSxLQUFLLEtBQUs7QUFDdkIscUJBQU8sS0FBSyxHQUFHO0FBQUEsWUFDakIsR0FBRztBQUNILGtCQUFNLFVBQVUsS0FBSyxRQUFRLE1BQU07QUFDakMsa0JBQUksYUFBYSxJQUFJLEdBQUcsTUFBTSxTQUFTO0FBQ3JDLDZCQUFhLE9BQU8sR0FBRztBQUFBLGNBQ3pCO0FBQUEsWUFDRixDQUFDO0FBQ0QseUJBQWEsSUFBSSxLQUFLLE9BQU87QUFDN0IsbUJBQU87QUFBQSxVQUNULENBQUM7QUFBQSxRQUNIO0FBQ0EsZUFBTyxFQUFDLFFBQVEsT0FBTTtBQUFBLE1BQ3hCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBLFFBQVEsVUFBVSxPQUFPLENBQUMsR0FBRztBQUMzQixZQUFJLFlBQVksTUFBTztBQUN2QixjQUFNLFdBQVcsY0FBYztBQUMvQixZQUFJLENBQUMsWUFBWSxTQUFTLFVBQVUsZUFBZSxDQUFDLFFBQVM7QUFDN0QsY0FBTSxTQUFTLEtBQUssWUFBWTtBQUNoQyxjQUFNLElBQUksSUFBSTtBQUNkLGNBQU0sT0FBTyxVQUFVLElBQUksUUFBUTtBQUNuQyxZQUFJLFNBQVMsS0FBSyxTQUFTLFVBQWEsSUFBSSxPQUFPLE9BQVE7QUFDM0Qsa0JBQVUsSUFBSSxVQUFVLENBQUM7QUFFekIsYUFBSyxjQUFjLFFBQVEsRUFBRSxLQUFLLENBQUMsV0FBVztBQUM1QyxjQUFJLFlBQVksU0FBUyxDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsUUFBUztBQUN0RCxnQkFBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGdCQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLGlCQUFPLFNBQVM7QUFDaEIsZ0JBQU0sV0FBVyxLQUFLLFFBQVE7QUFDOUIsZ0JBQU0sU0FBUyxLQUFLLFVBQVU7QUFDOUIsY0FBSSxPQUFPLGNBQWM7QUFDdkIsbUJBQU8sYUFBYSxRQUNsQixTQUFTLElBQ0wsS0FBSyxJQUFJLE1BQU0sWUFBWSxLQUFLLE9BQU8sSUFBSSxJQUFJLEtBQUssTUFBTSxJQUMxRDtBQUFBLFVBQ1I7QUFDQSxlQUFLLEtBQUssUUFBUSxRQUFRLEtBQUssVUFBVSxDQUFDO0FBQzFDLGlCQUFPLFFBQVEsSUFBSTtBQUNuQixlQUFLLFFBQVEsT0FBTztBQUNwQixpQkFBTyxNQUFNO0FBQUEsUUFDZixDQUFDO0FBQUEsTUFDSDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQ2IsNEJBQW9CO0FBQ3BCLGdCQUFRLFFBQVEsSUFBSTtBQUNwQixrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFBQSxNQUMxRDtBQUFBLE1BQ0EsYUFBYTtBQUNYLDRCQUFvQjtBQUNwQixnQkFBUSxDQUFDO0FBQ1Qsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQ3hELGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFBQSxNQUNmLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsVUFBVTtBQUNSLG1CQUFXO0FBQ1gsZ0JBQVE7QUFDUixjQUFNLE1BQU07QUFDWixjQUFNLFVBQVU7QUFDaEIsY0FBTTtBQUNOLHFCQUFhO0FBQ2Isa0JBQVU7QUFDVixrQkFBVTtBQUNWLGFBQUssU0FBUyxRQUFRLEVBQUUsTUFBTSxNQUFNO0FBQUEsUUFBQyxDQUFDO0FBQUEsTUFDeEM7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDMWJPLE1BQU0sZ0JBQU4sTUFBb0I7QUFBQSxJQUNqQjtBQUFBLElBQ0EsU0FBUztBQUFBLElBQ1QsYUFBYTtBQUFBLElBRXJCLGNBQWM7QUFDWixXQUFLLFFBQVEsWUFBWTtBQUFBLFFBQ3ZCLFdBQVc7QUFBQSxRQUNYLFdBQVc7QUFBQSxRQUNYLGdCQUFnQjtBQUFBLFFBQ2hCLG9CQUFvQjtBQUFBLE1BQ3RCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFQSxNQUFNLFVBQXlCO0FBQzdCLFVBQUksS0FBSyxPQUFRO0FBQ2pCLFdBQUssU0FBUztBQUNkLFlBQU0sS0FBSyxNQUFNLEtBQUs7QUFBQSxRQUNwQixLQUFLO0FBQUEsUUFDTCxRQUFRO0FBQUEsUUFDUixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxXQUFXO0FBQUEsUUFDWCxNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsTUFDVCxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsb0JBQTBCO0FBQ3hCLFdBQUssTUFBTSxPQUFPO0FBQ2xCLFVBQUksQ0FBQyxLQUFLLFlBQVk7QUFDcEIsYUFBSyxhQUFhO0FBQ2xCLGFBQUssTUFBTSxRQUFRLE9BQU8sRUFBRSxNQUFNLE1BQU0sUUFBUSxNQUFNLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDckU7QUFBQSxJQUNGO0FBQUEsSUFFQSxRQUNFLEtBQ0EsTUFDTTtBQUNOLFdBQUssTUFBTSxPQUFPO0FBQ2xCLFdBQUssTUFBTSxRQUFRLEtBQUs7QUFBQSxRQUN0QixRQUFRLE1BQU0sVUFBVTtBQUFBLFFBQ3hCLFFBQVEsTUFBTSxVQUFVO0FBQUEsTUFDMUIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVBLGFBQXNCO0FBQ3BCLFdBQUssTUFBTSxXQUFXO0FBQ3RCLGFBQU8sS0FBSyxNQUFNLFFBQVE7QUFBQSxJQUM1QjtBQUFBLElBRUEsVUFBbUI7QUFDakIsYUFBTyxLQUFLLE1BQU0sUUFBUTtBQUFBLElBQzVCO0FBQUEsRUFDRjs7O0FDekRPLE1BQU0sb0JBQU4sTUFBd0I7QUFBQSxJQUNyQjtBQUFBLElBQ0E7QUFBQSxJQUNBLFlBQVk7QUFBQSxJQUVwQixZQUFZLFFBQTJCO0FBQ3JDLFdBQUssU0FBUztBQUNkLFlBQU0sTUFBTSxPQUFPLFdBQVcsSUFBSTtBQUNsQyxVQUFJLENBQUMsSUFBSyxPQUFNLElBQUksTUFBTSw2Q0FBNkM7QUFDdkUsV0FBSyxNQUFNO0FBQUEsSUFDYjtBQUFBLElBRU8sT0FBTyxPQUFzQixJQUFrQjtBQUNwRCxXQUFLLGFBQWE7QUFDbEIsWUFBTSxNQUFNLEtBQUs7QUFDakIsWUFBTSxJQUFJLEtBQUssT0FBTztBQUN0QixZQUFNLElBQUksS0FBSyxPQUFPO0FBR3RCLFlBQU0sU0FBUyxJQUFJLHFCQUFxQixJQUFJLE1BQU0sSUFBSSxNQUFNLElBQUksSUFBSSxLQUFLLElBQUksS0FBSyxJQUFJLElBQUk7QUFDMUYsYUFBTyxhQUFhLEdBQUcsU0FBUztBQUNoQyxhQUFPLGFBQWEsR0FBRyxTQUFTO0FBQ2hDLFVBQUksWUFBWTtBQUNoQixVQUFJLFNBQVMsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUd2QixVQUFJLEtBQUs7QUFDVCxVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFlBQU0sS0FBSyxJQUFJO0FBQ2YsWUFBTSxLQUFLLElBQUk7QUFDZixlQUFTLElBQUksR0FBRyxJQUFJLElBQUksS0FBSztBQUMzQixjQUFNLE1BQU8sSUFBSSxLQUFNLEtBQUssS0FBSztBQUNqQyxZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU8sSUFBSSxFQUFFO0FBQ2pCLFlBQUksT0FBTyxLQUFLLEtBQUssSUFBSSxHQUFHLElBQUksR0FBRyxLQUFLLEtBQUssSUFBSSxHQUFHLElBQUksQ0FBQztBQUN6RCxZQUFJLE9BQU87QUFBQSxNQUNiO0FBQ0EsVUFBSSxRQUFRO0FBR1osVUFBSSxLQUFLO0FBQ1QsVUFBSSxZQUFZO0FBQ2hCLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFHaEIsVUFBSSxVQUFVO0FBQ2QsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksS0FBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLEdBQUk7QUFDN0IsVUFBSSxVQUFVO0FBQ2QsVUFBSSxLQUFLO0FBQ1QsVUFBSSxPQUFPO0FBR1gsVUFBSSxVQUFVO0FBQ2QsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxPQUFPLElBQUksTUFBTSxJQUFJLElBQUk7QUFDN0IsVUFBSSxVQUFVO0FBQ2QsVUFBSSxLQUFLO0FBQ1QsVUFBSSxPQUFPO0FBR1gsVUFBSSxjQUFjO0FBQ2xCLFVBQUksWUFBWTtBQUNoQixVQUFJLFVBQVU7QUFDZCxVQUFJLE9BQU8sSUFBSSxNQUFNLElBQUksSUFBSTtBQUM3QixVQUFJLGlCQUFpQixJQUFJLE1BQU0sSUFBSSxNQUFNLElBQUksTUFBTSxJQUFJLElBQUk7QUFDM0QsVUFBSSxpQkFBaUIsSUFBSSxNQUFNLElBQUksTUFBTSxJQUFJLE1BQU0sSUFBSSxJQUFJO0FBQzNELFVBQUksT0FBTztBQUNYLFVBQUksUUFBUTtBQUdaLFVBQUksS0FBSztBQUNULGlCQUFXLFFBQVEsTUFBTSxRQUFRO0FBQy9CLGNBQU0sS0FBSyxLQUFLLEtBQUs7QUFDckIsY0FBTSxLQUFLLEtBQUssS0FBSztBQUNyQixtQkFBVyxPQUFPLEtBQUssV0FBVztBQUNoQyxnQkFBTSxLQUFLLE1BQU0sT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sR0FBRztBQUNoRCxjQUFJLENBQUMsR0FBSTtBQUNULGdCQUFNLEtBQUssR0FBRyxLQUFLO0FBQ25CLGdCQUFNLEtBQUssR0FBRyxLQUFLO0FBQ25CLGNBQUksY0FBYztBQUNsQixjQUFJLFlBQVk7QUFDaEIsY0FBSSxZQUFZLENBQUMsR0FBRyxDQUFDLENBQUM7QUFDdEIsY0FBSSxVQUFVO0FBQ2QsY0FBSSxPQUFPLElBQUksRUFBRTtBQUNqQixjQUFJLE9BQU8sSUFBSSxFQUFFO0FBQ2pCLGNBQUksT0FBTztBQUFBLFFBQ2I7QUFBQSxNQUNGO0FBQ0EsVUFBSSxZQUFZLENBQUMsQ0FBQztBQUNsQixVQUFJLFFBQVE7QUFHWixZQUFNLFFBQVEsTUFBTSxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxPQUFPO0FBQ3ZELFVBQUksT0FBTztBQUNULGNBQU0sS0FBSyxNQUFNLEtBQUs7QUFDdEIsY0FBTSxLQUFLLE1BQU0sS0FBSztBQUN0QixpQkFBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDMUIsZ0JBQU0sU0FBUyxLQUFLLFlBQVksT0FBTyxJQUFJLFFBQVE7QUFDbkQsZ0JBQU0sSUFBSSxLQUFLLFNBQVMsTUFBTSxNQUFNLGlCQUFpQjtBQUNyRCxjQUFJLGNBQWMsc0JBQXNCLElBQUksU0FBUyxJQUFJO0FBQ3pELGNBQUksWUFBWTtBQUNoQixjQUFJLFVBQVU7QUFDZCxjQUFJLElBQUksSUFBSSxJQUFJLEdBQUcsR0FBRyxLQUFLLEtBQUssQ0FBQztBQUNqQyxjQUFJLE9BQU87QUFBQSxRQUNiO0FBQUEsTUFDRjtBQUdBLGlCQUFXLFFBQVEsTUFBTSxPQUFPO0FBQzlCLGNBQU0sT0FBTyxNQUFNLE9BQU8sS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLEtBQUssTUFBTTtBQUMxRCxjQUFNLEtBQUssTUFBTSxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxLQUFLLElBQUk7QUFDdEQsWUFBSSxDQUFDLFFBQVEsQ0FBQyxHQUFJO0FBQ2xCLGNBQU0sS0FBSyxLQUFLLE1BQU0sR0FBRyxLQUFLLEtBQUssTUFBTSxLQUFLLFlBQVk7QUFDMUQsY0FBTSxLQUFLLEtBQUssTUFBTSxHQUFHLEtBQUssS0FBSyxNQUFNLEtBQUssWUFBWTtBQUMxRCxjQUFNLFFBQVEsS0FBSyxZQUFZLGVBQWUsWUFBWTtBQUUxRCxZQUFJLEtBQUs7QUFDVCxZQUFJLFlBQVk7QUFDaEIsWUFBSSxVQUFVO0FBQ2QsWUFBSSxJQUFJLEdBQUcsR0FBRyxLQUFLLEdBQUcsS0FBSyxLQUFLLENBQUM7QUFDakMsWUFBSSxLQUFLO0FBQ1QsWUFBSSxjQUFjO0FBQ2xCLFlBQUksWUFBWTtBQUNoQixZQUFJLE9BQU87QUFHWCxZQUFJLGNBQWMsS0FBSyxZQUFZLGVBQWUsNEJBQTRCO0FBQzlFLFlBQUksWUFBWTtBQUNoQixZQUFJLFVBQVU7QUFDZCxZQUFJLElBQUksR0FBRyxHQUFHLEtBQUssS0FBSyxJQUFJLEtBQUssWUFBWSxDQUFDLElBQUksR0FBRyxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQ25FLFlBQUksT0FBTztBQUNYLFlBQUksUUFBUTtBQUFBLE1BQ2Q7QUFHQSxpQkFBVyxRQUFRLE1BQU0sUUFBUTtBQUMvQixjQUFNLElBQUksS0FBSyxLQUFLO0FBQ3BCLGNBQU0sSUFBSSxLQUFLLEtBQUs7QUFDcEIsY0FBTSxTQUFTLEtBQUssV0FBVyxLQUFLO0FBR3BDLFlBQUksWUFBWSxLQUFLLFdBQVcsWUFBWTtBQUM1QyxZQUFJLFVBQVU7QUFDZCxZQUFJLElBQUksR0FBRyxHQUFHLFFBQVEsR0FBRyxLQUFLLEtBQUssQ0FBQztBQUNwQyxZQUFJLEtBQUs7QUFHVCxjQUFNLE1BQU0sS0FBSyxJQUFJLEdBQUcsS0FBSyxXQUFXLEdBQUc7QUFDM0MsWUFBSSxjQUFjLEtBQUssWUFBWSxLQUFLLFlBQVk7QUFDcEQsWUFBSSxZQUFZO0FBQ2hCLFlBQUksVUFBVTtBQUNkLFlBQUksSUFBSSxHQUFHLEdBQUcsU0FBUyxHQUFHLENBQUMsS0FBSyxLQUFLLEdBQUcsQ0FBQyxLQUFLLEtBQUssSUFBSSxNQUFNLEtBQUssS0FBSyxDQUFDO0FBQ3hFLFlBQUksT0FBTztBQUdYLFlBQUksWUFBWTtBQUNoQixZQUFJLFVBQVU7QUFDZCxZQUFJLElBQUksR0FBRyxHQUFHLEtBQUssR0FBRyxLQUFLLEtBQUssQ0FBQztBQUNqQyxZQUFJLEtBQUs7QUFHVCxjQUFNLFFBQVEsR0FBRyxLQUFLLElBQUksS0FBSyxLQUFLLE1BQU0sS0FBSyxRQUFRLENBQUM7QUFDeEQsWUFBSSxPQUFPO0FBQ1gsY0FBTSxLQUFLLElBQUksWUFBWSxLQUFLLEVBQUU7QUFDbEMsY0FBTSxLQUFLLElBQUksS0FBSyxJQUFJO0FBQ3hCLGNBQU0sS0FBSyxJQUFJLFNBQVM7QUFFeEIsWUFBSSxZQUFZO0FBQ2hCLFlBQUksY0FBYztBQUNsQixZQUFJLFlBQVk7QUFDaEIsWUFBSSxTQUFTLElBQUksSUFBSSxLQUFLLElBQUksRUFBRTtBQUNoQyxZQUFJLFdBQVcsSUFBSSxJQUFJLEtBQUssSUFBSSxFQUFFO0FBRWxDLFlBQUksWUFBWTtBQUNoQixZQUFJLFlBQVk7QUFDaEIsWUFBSSxlQUFlO0FBQ25CLFlBQUksU0FBUyxPQUFPLEdBQUcsS0FBSyxJQUFJO0FBQUEsTUFDbEM7QUFHQSxXQUFLLGNBQWMsS0FBSyxPQUFPLElBQUksSUFBSSxLQUFLLEtBQUssR0FBRztBQUdwRCxVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksV0FBVyxHQUFHLEdBQUcsSUFBSSxHQUFHLElBQUksQ0FBQztBQUFBLElBQ25DO0FBQUEsSUFFUSxjQUNOLEtBQ0EsT0FDQSxHQUNBLEdBQ0EsR0FDQSxHQUNNO0FBQ04sVUFBSSxLQUFLO0FBQ1QsVUFBSSxZQUFZO0FBQ2hCLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxTQUFTLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFDdkIsVUFBSSxXQUFXLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFFekIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksT0FBTztBQUNYLFVBQUksWUFBWTtBQUNoQixVQUFJLFNBQVMsMkJBQTJCLElBQUksR0FBRyxJQUFJLEVBQUU7QUFFckQsWUFBTSxPQUFPLE1BQU07QUFDbkIsWUFBTSxLQUFLLElBQUk7QUFDZixZQUFNLEtBQUssSUFBSTtBQUNmLFlBQU0sS0FBSyxJQUFJO0FBQ2YsWUFBTSxLQUFLLElBQUk7QUFHZixVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksVUFBVTtBQUNkLFVBQUksT0FBTyxJQUFJLEVBQUU7QUFDakIsVUFBSSxPQUFPLElBQUksS0FBSyxFQUFFO0FBQ3RCLFVBQUksT0FBTyxLQUFLLElBQUksS0FBSyxFQUFFO0FBQzNCLFVBQUksT0FBTztBQUdYLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxVQUFVO0FBQ2QsZUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLFFBQVEsS0FBSztBQUNwQyxjQUFNLEtBQUssTUFBTSxLQUFLLFdBQVcsSUFBSSxJQUFLLEtBQUssS0FBSyxTQUFTLEtBQU07QUFDbkUsY0FBTSxLQUFLLEtBQUssS0FBTSxLQUFLLElBQUksS0FBSyxLQUFLLENBQUMsQ0FBQyxJQUFJLE1BQU87QUFDdEQsWUFBSSxNQUFNLEVBQUcsS0FBSSxPQUFPLElBQUksRUFBRTtBQUFBLFlBQ3pCLEtBQUksT0FBTyxJQUFJLEVBQUU7QUFBQSxNQUN4QjtBQUNBLFVBQUksT0FBTztBQUVYLFVBQUksWUFBWTtBQUNoQixVQUFJLE9BQU87QUFDWCxVQUFJLFNBQVMsY0FBYyxNQUFNLFFBQVEsUUFBUSxJQUFJLEdBQUcsSUFBSSxJQUFJLENBQUM7QUFDakUsVUFBSSxRQUFRO0FBQUEsSUFDZDtBQUFBLEVBQ0Y7OztBQ25RQSxzQkFBbUI7OztBQ0VaLE1BQU0sY0FBYztBQUNwQixNQUFNLGVBQWU7QUFDckIsTUFBTSxVQUFVO0FBQ2hCLE1BQU0sU0FBUztBQUVmLE1BQU0sV0FBNEI7QUFBQSxJQUN2QztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLElBQ2pCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLElBQ2pCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLElBQ2pCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLElBQ2pCO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLElBQ2pCO0FBQUEsRUFDRjtBQUVPLE1BQU0saUJBQTZCO0FBQUEsSUFDeEMsRUFBRSxJQUFJLFNBQVMsTUFBTSxTQUFTLElBQUksTUFBTSxJQUFJLE1BQU0sVUFBVSxJQUFJLFVBQVUsTUFBTSxXQUFXLENBQUMsY0FBYyxhQUFhLFNBQVMsRUFBRTtBQUFBLElBQ2xJLEVBQUUsSUFBSSxjQUFjLE1BQU0sY0FBYyxJQUFJLE1BQU0sSUFBSSxNQUFNLFVBQVUsSUFBSSxXQUFXLENBQUMsU0FBUyxRQUFRLEVBQUU7QUFBQSxJQUN6RyxFQUFFLElBQUksYUFBYSxNQUFNLGFBQWEsSUFBSSxNQUFNLElBQUksTUFBTSxVQUFVLElBQUksV0FBVyxDQUFDLFFBQVEsRUFBRTtBQUFBLElBQzlGLEVBQUUsSUFBSSxXQUFXLE1BQU0sV0FBVyxJQUFJLE1BQU0sSUFBSSxNQUFNLFVBQVUsSUFBSSxXQUFXLENBQUMsVUFBVSxPQUFPLEVBQUU7QUFBQSxJQUNuRyxFQUFFLElBQUksU0FBUyxNQUFNLFNBQVMsSUFBSSxNQUFNLElBQUksTUFBTSxVQUFVLEdBQUcsV0FBVyxDQUFDLFFBQVEsRUFBRTtBQUFBLElBQ3JGLEVBQUUsSUFBSSxVQUFVLE1BQU0sVUFBVSxJQUFJLE1BQU0sSUFBSSxNQUFNLFVBQVUsSUFBSSxXQUFXLENBQUMsRUFBRTtBQUFBLElBQ2hGLEVBQUUsSUFBSSxVQUFVLE1BQU0sVUFBVSxJQUFJLE1BQU0sSUFBSSxNQUFNLFVBQVUsR0FBRyxXQUFXLENBQUMsRUFBRTtBQUFBLEVBQ2pGO0FBRU8sTUFBTSxnQkFBZ0I7QUFBQSxJQUMzQixPQUFPLEVBQUUsT0FBTyxnQkFBZ0IsTUFBTSxJQUFJLFFBQVEsR0FBRztBQUFBLElBQ3JELE9BQU8sRUFBRSxPQUFPLGFBQWEsTUFBTSxJQUFJLFFBQVEsR0FBRztBQUFBLElBQ2xELEtBQU8sRUFBRSxPQUFPLGlCQUFpQixNQUFNLElBQUksUUFBUSxHQUFHO0FBQUEsRUFDeEQ7QUFFTyxNQUFNLGdCQUFnQjtBQUFBLElBQzNCLGFBQWEsQ0FBQyxJQUFJLElBQUksR0FBRztBQUFBLElBQ3pCLFFBQWEsQ0FBQyxJQUFJLEtBQUssR0FBRztBQUFBLElBQzFCLFVBQWEsQ0FBQyxJQUFJLEtBQUssR0FBRztBQUFBLEVBQzVCO0FBRU8sV0FBUyxxQkFBb0M7QUFDbEQsVUFBTSxTQUFTLGVBQWUsSUFBSSxDQUFDLE9BQU8sRUFBRSxHQUFHLEdBQUcsV0FBVyxDQUFDLEdBQUcsRUFBRSxTQUFTLEVBQUUsRUFBRTtBQUNoRixVQUFNLFNBQVMsS0FBSyxNQUFNLE9BQU8sT0FBTyxDQUFDLEdBQUcsTUFBTSxJQUFJLEVBQUUsVUFBVSxDQUFDLElBQUksT0FBTyxNQUFNO0FBQ3BGLFdBQU87QUFBQSxNQUNMLFFBQVE7QUFBQSxNQUNSLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxNQUNYLFNBQVM7QUFBQSxNQUNULE9BQU87QUFBQSxNQUNQLE9BQU87QUFBQSxNQUNQLEtBQUs7QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQLGFBQWE7QUFBQSxNQUNiLGlCQUFpQjtBQUFBLE1BQ2pCLGlCQUFpQjtBQUFBLE1BQ2pCLGNBQWM7QUFBQSxNQUNkLGNBQWM7QUFBQSxNQUNkLG1CQUFtQjtBQUFBLE1BQ25CLFlBQVk7QUFBQSxNQUNaLFVBQVU7QUFBQSxNQUNWLGFBQWEsQ0FBQyxHQUFHO0FBQUEsTUFDakIsV0FBVztBQUFBLE1BQ1gsY0FBYztBQUFBLE1BQ2QsZ0JBQWdCO0FBQUEsTUFDaEIsT0FBTztBQUFBLE1BQ1AsY0FBYztBQUFBLE1BQ2QsY0FBYztBQUFBLE1BQ2QsU0FBUztBQUFBLE1BQ1QsUUFBUTtBQUFBLFFBQ04sR0FBRyxTQUFTLENBQUMsRUFBRSxTQUFTO0FBQUEsUUFDeEIsU0FBUztBQUFBLFFBQ1QsUUFBUTtBQUFBLFFBQ1IsUUFBUTtBQUFBLFFBQ1IsV0FBVztBQUFBLFFBQ1gsZUFBZTtBQUFBLE1BQ2pCO0FBQUEsTUFDQSxZQUFZO0FBQUEsUUFDVixRQUFRO0FBQUEsUUFDUixHQUFHLFNBQVMsQ0FBQyxFQUFFLFNBQVM7QUFBQSxRQUN4QixRQUFRO0FBQUEsUUFDUixPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsV0FBVztBQUFBLFFBQ1QsUUFBUTtBQUFBLFFBQ1IsT0FBTztBQUFBLFFBQ1AsR0FBRyxTQUFTO0FBQUEsUUFDWixRQUFRO0FBQUEsUUFDUixPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixhQUFhO0FBQUEsTUFDZjtBQUFBLE1BQ0EsVUFBVTtBQUFBLFFBQ1IsYUFBYTtBQUFBLFFBQ2IsUUFBUTtBQUFBLFFBQ1IsVUFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFdBQVc7QUFBQSxRQUNULFNBQVM7QUFBQSxRQUNULFFBQVE7QUFBQSxRQUNSLGFBQWE7QUFBQSxRQUNiLFVBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQTtBQUFBLE1BQ0EsT0FBTyxDQUFDO0FBQUEsSUFDVjtBQUFBLEVBQ0Y7OztBRHBJQSxNQUFNLFlBQVk7QUFBQSxJQUNoQjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGdCQUFOLGNBQTRCLGNBQUFDLFFBQU8sTUFBTTtBQUFBLElBQ3RDO0FBQUEsSUFDQTtBQUFBLElBRUE7QUFBQSxJQUNBLGlCQUFpQixvQkFBSSxJQUF5QztBQUFBLElBQzlELGdCQUFnQixvQkFBSSxJQUE2QztBQUFBLElBQ2pFO0FBQUEsSUFFQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFFQSxXQUFXLG9CQUFJLElBQXNCO0FBQUEsSUFDckMscUJBQXFCO0FBQUEsSUFDckIsd0JBQXdCO0FBQUEsSUFDeEIsdUJBQXVCO0FBQUEsSUFFdkI7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBRUE7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBRUEsY0FBd0MsQ0FBQztBQUFBLElBQ3pDLFlBQXNGLENBQUM7QUFBQSxJQUUvRixZQUFZLEtBQWtCLE9BQXNCO0FBQ2xELFlBQU0sZUFBZTtBQUNyQixXQUFLLE1BQU07QUFDWCxXQUFLLFFBQVE7QUFBQSxJQUNmO0FBQUEsSUFFTyxPQUFhO0FBQ2xCLFdBQUsscUJBQXFCO0FBQzFCLFdBQUssd0JBQXdCO0FBQzdCLFdBQUssdUJBQXVCO0FBQzVCLFdBQUssZUFBZSxNQUFNO0FBQzFCLFdBQUssY0FBYyxNQUFNO0FBQ3pCLFdBQUssY0FBYyxDQUFDO0FBQ3BCLFdBQUssWUFBWSxDQUFDO0FBQUEsSUFDcEI7QUFBQSxJQUVPLFVBQWdCO0FBQ3JCLFdBQUssS0FBSyxNQUFNLGVBQWUsb0NBQW9DO0FBQ25FLGlCQUFXLE1BQU0sVUFBVTtBQUN6QixhQUFLLEtBQUssTUFBTSxHQUFHLFdBQVcsa0JBQWtCLEdBQUcsU0FBUyxNQUFNO0FBQUEsTUFDcEU7QUFDQSxpQkFBVyxPQUFPLFdBQVc7QUFDM0IsYUFBSyxLQUFLLEtBQUssR0FBRyxHQUFHLFNBQVMsVUFBVSxHQUFHLFlBQVk7QUFBQSxNQUN6RDtBQUFBLElBQ0Y7QUFBQSxJQUVPLFNBQWU7QUFFcEIsaUJBQVcsT0FBTyxXQUFXO0FBQzNCLGNBQU0sT0FBTyxLQUFLLE1BQU0sS0FBSyxJQUFJLEdBQUcsR0FBRyxTQUFTO0FBR2hELGFBQUssU0FBUyxJQUFJLEtBQUs7QUFBQSxVQUNyQixRQUFRLE1BQU0sVUFBVSxDQUFDLEtBQUssTUFBTTtBQUFBLFVBQ3BDLGNBQWMsTUFBTTtBQUFBLFVBQ3BCLGVBQWUsTUFBTTtBQUFBLFFBQ3ZCLENBQUM7QUFBQSxNQUNIO0FBR0EsVUFBSSxDQUFDLEtBQUssU0FBUyxPQUFPLFlBQVksR0FBRztBQUN2QyxjQUFNLE1BQU0sS0FBSyxTQUFTLGFBQWEsY0FBYyxJQUFJLEVBQUU7QUFDM0QsWUFBSSxLQUFLO0FBQ1AsZ0JBQU0sTUFBTSxJQUFJLFdBQVc7QUFDM0IsZ0JBQU0sT0FBTyxJQUFJLHFCQUFxQixHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUN0RCxlQUFLLGFBQWEsR0FBRyx3QkFBd0I7QUFDN0MsZUFBSyxhQUFhLEtBQUsseUJBQXlCO0FBQ2hELGVBQUssYUFBYSxHQUFHLHVCQUF1QjtBQUM1QyxjQUFJLFlBQVk7QUFDaEIsY0FBSSxTQUFTLEdBQUcsR0FBRyxJQUFJLEVBQUU7QUFDekIsY0FBSSxRQUFRO0FBQUEsUUFDZDtBQUFBLE1BQ0Y7QUFHQSxZQUFNLFVBQVUsZUFBZTtBQUMvQixXQUFLLElBQUksVUFBVSxjQUFjLEdBQUcsZUFBZSxJQUFJLGFBQWEsS0FBSyxPQUFRLEVBQUUsU0FBUyxDQUFDO0FBQzdGLFdBQUssU0FBUyxLQUFLLElBQ2hCLFdBQVcsR0FBRyxLQUFLLGFBQWEsY0FBYyxhQUFhLEVBQzNELFVBQVUsR0FBRyxDQUFDLEVBQ2QsYUFBYSxTQUFTLE9BQU8sRUFDN0IsU0FBUyxDQUFDO0FBR2IsWUFBTSxXQUFXLENBQUMsS0FBSyxLQUFLLE1BQU0sTUFBTSxJQUFJO0FBQzVDLGlCQUFXLE1BQU0sVUFBVTtBQUN6QixjQUFNLE9BQU8sS0FBSyxJQUFJLE9BQU8sSUFBSSxLQUFLLElBQUksVUFBVSxJQUFJLEVBQUUsYUFBYSxjQUFBQSxRQUFPLFdBQVcsR0FBRyxFQUFFLFNBQVMsQ0FBQztBQUN4RyxhQUFLLFlBQVksS0FBSyxJQUFJO0FBQUEsTUFDNUI7QUFHQSxlQUFTLElBQUksR0FBRyxJQUFJLElBQUksS0FBSztBQUMzQixjQUFNLE9BQU8sS0FBSyxJQUNmO0FBQUEsVUFDQyxjQUFBQSxRQUFPLEtBQUssUUFBUSxJQUFJLGNBQWMsRUFBRTtBQUFBLFVBQ3hDLGNBQUFBLFFBQU8sS0FBSyxRQUFRLEtBQUssVUFBVSxFQUFFO0FBQUEsVUFDckMsY0FBQUEsUUFBTyxLQUFLLGFBQWEsS0FBSyxHQUFHO0FBQUEsVUFDakM7QUFBQSxVQUNBLGNBQUFBLFFBQU8sS0FBSyxhQUFhLE1BQU0sSUFBSTtBQUFBLFFBQ3JDLEVBQ0MsU0FBUyxFQUFFO0FBQ2QsYUFBSyxVQUFVLEtBQUs7QUFBQSxVQUNsQixLQUFLO0FBQUEsVUFDTCxJQUFJLGNBQUFBLFFBQU8sS0FBSyxhQUFhLElBQUksRUFBRTtBQUFBLFVBQ25DLElBQUksY0FBQUEsUUFBTyxLQUFLLGFBQWEsSUFBSSxDQUFDO0FBQUEsVUFDbEMsT0FBTyxjQUFBQSxRQUFPLEtBQUssYUFBYSxHQUFHLEtBQUssS0FBSyxDQUFDO0FBQUEsUUFDaEQsQ0FBQztBQUFBLE1BQ0g7QUFHQSxXQUFLLGNBQWMsS0FBSyxJQUNyQixRQUFRLFNBQVMsQ0FBQyxFQUFFLFFBQVEsVUFBVSxHQUFHLEtBQUssSUFBSSxVQUFVLElBQUksRUFDaEUsU0FBUyxDQUFDO0FBR2IsaUJBQVcsTUFBTSxVQUFVO0FBQ3pCLGNBQU0sTUFBTSxLQUFLLElBQUksTUFBTSxHQUFHLFFBQVEsVUFBVSxHQUFHLEdBQUcsU0FBUyxFQUFFLFVBQVUsS0FBSyxDQUFDLEVBQUUsU0FBUyxDQUFDO0FBRTdGLGNBQU0sT0FBTyxJQUFJLFVBQVU7QUFDM0IsY0FBTSxRQUFTLEdBQUcsZ0JBQWdCLFFBQVMsR0FBRyxjQUFjLGlCQUFpQixPQUFPO0FBQ3BGLFlBQUksU0FBUyxLQUFLO0FBQ2xCLFlBQUksZUFBZSxFQUFFLGVBQWUsS0FBSyxDQUFDO0FBQzFDLFlBQUksR0FBRyxlQUFlLE1BQU07QUFDMUIsY0FBSSxLQUFLLElBQUksTUFBTSxXQUFXLFVBQVc7QUFDekMsZUFBSyxNQUFNLGtCQUFrQjtBQUM3QixlQUFLLElBQUksY0FBYyxHQUFHLEVBQUU7QUFBQSxRQUM5QixDQUFDO0FBQ0QsYUFBSyxlQUFlLElBQUksR0FBRyxJQUFJLEdBQUc7QUFHbEMsY0FBTSxXQUFXLEtBQUssSUFBSSxVQUFVLEdBQUcsR0FBRyxLQUFLLElBQUksU0FBVSxJQUFJLEVBQUUsZUFBZSxLQUFLLFFBQVE7QUFDL0YsY0FBTSxZQUFZLEtBQUssSUFDcEIsS0FBSyxHQUFHLEdBQUcsR0FBRyxXQUFXO0FBQUEsVUFDeEIsWUFBWTtBQUFBLFVBQ1osVUFBVTtBQUFBLFVBQ1YsT0FBTztBQUFBLFFBQ1QsQ0FBQyxFQUNBLFVBQVUsR0FBRztBQUNoQixjQUFNLFFBQVEsS0FBSyxJQUFJLFVBQVUsR0FBRyxRQUFRLFVBQVUsR0FBRyxnQkFBZ0IsSUFBSSxDQUFDLFVBQVUsU0FBUyxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBQy9HLGFBQUssY0FBYyxJQUFJLEdBQUcsSUFBSSxLQUFLO0FBQUEsTUFDckM7QUFHQSxXQUFLLG1CQUFtQixLQUFLLElBQUksT0FBTyxLQUFLLElBQUksTUFBTSxXQUFXLEdBQUcsVUFBVSxHQUFHLHVCQUF1QixFQUFFLFNBQVMsQ0FBQztBQUNySCxXQUFLLGFBQWEsS0FBSyxrQkFBa0IsbUJBQW1CLFlBQVk7QUFFeEUsV0FBSyxrQkFBa0IsS0FBSyxJQUFJLE9BQU8sS0FBSyxJQUFJLE1BQU0sVUFBVSxHQUFHLFVBQVUsR0FBRyxzQkFBc0IsRUFBRSxTQUFTLENBQUM7QUFDbEgsV0FBSyxnQkFBZ0IsV0FBVyxLQUFLO0FBQ3JDLFdBQUssYUFBYSxLQUFLLGlCQUFpQixrQkFBa0IsV0FBVztBQUVyRSxXQUFLLGdCQUFnQixLQUFLLElBQUksT0FBTyxLQUFLLElBQUksTUFBTSxPQUFPLEdBQUcsVUFBVSxJQUFJLG9CQUFvQixFQUFFLFNBQVMsQ0FBQztBQUM1RyxXQUFLLGFBQWEsS0FBSyxlQUFlLGdCQUFnQixTQUFTO0FBRy9ELFdBQUssTUFBTSxHQUFHLGVBQWUsQ0FBQyxTQUErQixrQkFBbUQ7QUFDOUcsWUFBSSxLQUFLLElBQUksTUFBTSxXQUFXLGFBQWEsS0FBSyxJQUFJLE1BQU0sUUFBUztBQUNuRSxZQUFJLGNBQWMsU0FBUyxFQUFHO0FBQzlCLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxJQUFJLFFBQVEsUUFBUSxNQUFNO0FBQUEsTUFDakMsQ0FBQztBQUdELFVBQUksS0FBSyxNQUFNLFVBQVU7QUFDdkIsYUFBSyxVQUFVLEtBQUssTUFBTSxTQUFTLGlCQUFpQjtBQUNwRCxhQUFLLE9BQU8sS0FBSyxNQUFNLFNBQVMsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFDdkUsYUFBSyxPQUFPLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxDQUFDO0FBQ3ZFLGFBQUssV0FBVyxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSztBQUMvRSxhQUFLLE9BQU8sS0FBSyxNQUFNLFNBQVMsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFDdkUsYUFBSyxPQUFPLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxDQUFDO0FBRXZFLGFBQUssS0FBSyxHQUFHLFFBQVEsTUFBTTtBQUN6QixjQUFJLEtBQUssSUFBSSxNQUFNLFdBQVcsV0FBVztBQUN2QyxpQkFBSyxJQUFJLFVBQVU7QUFBQSxVQUNyQjtBQUFBLFFBQ0YsQ0FBQztBQUVELGNBQU0sbUJBQW1CLE1BQU07QUFDN0IsY0FBSSxLQUFLLElBQUksTUFBTSxXQUFXLGFBQWEsS0FBSyxJQUFJLE1BQU0sUUFBUztBQUNuRSxlQUFLLE1BQU0sa0JBQWtCO0FBQzdCLGdCQUFNLEtBQUssS0FBSyxJQUFJLE1BQU0sT0FBTztBQUNqQyxjQUFJLE9BQU8sU0FBUztBQUNsQixpQkFBSyxJQUFJLGVBQWU7QUFBQSxVQUMxQixXQUFXLE9BQU8sV0FBVztBQUMzQixpQkFBSyxJQUFJLFVBQVU7QUFBQSxVQUNyQixXQUFXLE9BQU8sYUFBYTtBQUM3QixpQkFBSyxJQUFJLFVBQVU7QUFBQSxVQUNyQixXQUFXLE9BQU8sVUFBVTtBQUMxQixpQkFBSyxJQUFJLFdBQVc7QUFBQSxVQUN0QjtBQUFBLFFBQ0Y7QUFFQSxjQUFNLGlCQUFpQixNQUFNO0FBQzNCLGNBQUksS0FBSyxJQUFJLE1BQU0sVUFBVSxTQUFTO0FBQ3BDLGlCQUFLLElBQUksaUJBQWlCLEtBQUs7QUFBQSxVQUNqQztBQUFBLFFBQ0Y7QUFFQSxhQUFLLFNBQVMsR0FBRyxRQUFRLGdCQUFnQjtBQUN6QyxhQUFLLFNBQVMsR0FBRyxNQUFNLGNBQWM7QUFDckMsYUFBSyxLQUFLLEdBQUcsUUFBUSxnQkFBZ0I7QUFDckMsYUFBSyxLQUFLLEdBQUcsTUFBTSxjQUFjO0FBQUEsTUFDbkM7QUFHQSxXQUFLLFFBQVEsS0FBSyxVQUFVLEdBQUcsR0FBRyxhQUFhLFlBQVk7QUFDM0QsV0FBSyxRQUFRLEtBQUssWUFBWSxLQUFLLGVBQWUsTUFBTSxLQUFLLEtBQUssR0FBRyxFQUFFO0FBQ3ZFLFdBQUssbUJBQW1CLEtBQUssTUFBTSxPQUFPLEtBQUssTUFBTSxNQUFNO0FBRTNELFdBQUssZ0JBQWdCLENBQUMsYUFBa0M7QUFDdEQsYUFBSyxtQkFBbUIsU0FBUyxPQUFPLFNBQVMsTUFBTTtBQUFBLE1BQ3pEO0FBQ0EsV0FBSyxNQUFNLEdBQUcsVUFBVSxLQUFLLGFBQWE7QUFHMUMsV0FBSyxlQUFlLENBQUMsT0FBMEIsS0FBSyxrQkFBa0IsRUFBRTtBQUN4RSxXQUFLLGFBQWEsQ0FBQyxPQUFvQyxLQUFLLGlCQUFpQixHQUFHLE1BQU0sR0FBRyxDQUFDO0FBQzFGLFdBQUssSUFBSSxHQUFHLGdCQUFnQixLQUFLLFlBQVk7QUFDN0MsV0FBSyxJQUFJLEdBQUcsT0FBTyxLQUFLLFVBQVU7QUFFbEMsV0FBSyxPQUFPLEtBQUssWUFBWSxNQUFNO0FBQ2pDLFlBQUksS0FBSyxjQUFlLE1BQUssTUFBTSxJQUFJLFVBQVUsS0FBSyxhQUFhO0FBQ25FLFlBQUksS0FBSyxhQUFjLE1BQUssSUFBSSxJQUFJLGdCQUFnQixLQUFLLFlBQVk7QUFDckUsWUFBSSxLQUFLLFdBQVksTUFBSyxJQUFJLElBQUksT0FBTyxLQUFLLFVBQVU7QUFBQSxNQUMxRCxDQUFDO0FBRUQsV0FBSyxLQUFLLE9BQU8sS0FBSyxlQUFlO0FBQUEsSUFDdkM7QUFBQSxJQUVRLG1CQUFtQixPQUFlLE9BQXFCO0FBQzdELFlBQU0sTUFBTSxLQUFLLFFBQVE7QUFDekIsVUFBSSxDQUFDLElBQUs7QUFFVixZQUFNLE9BQU8sS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLE1BQU0sUUFBUSxZQUFZLENBQUM7QUFDaEUsVUFBSSxRQUFRLElBQUk7QUFDaEIsVUFBSSxZQUFZLEdBQUcsR0FBRyxPQUFPLEtBQUs7QUFBQSxJQUNwQztBQUFBLElBRVEsYUFDTixRQUNBLFNBQ0EsTUFDQSxZQUFZLEdBQ047QUFDTixZQUFNLE1BQ0osU0FBUyxZQUNMLEtBQUsscUJBQ0wsU0FBUyxlQUNULEtBQUssd0JBQ0wsS0FBSztBQUVYLFVBQUksUUFBUSxTQUFTO0FBQ25CLFlBQUksU0FBUyxVQUFXLE1BQUsscUJBQXFCO0FBQUEsaUJBQ3pDLFNBQVMsYUFBYyxNQUFLLHdCQUF3QjtBQUFBLFlBQ3hELE1BQUssdUJBQXVCO0FBRWpDLGNBQU0sT0FBTyxLQUFLLFNBQVMsSUFBSSxPQUFPO0FBQ3RDLGNBQU0sU0FBUyxNQUFNLFVBQVUsQ0FBQyxLQUFLLE1BQU07QUFDM0MsZUFBTyxVQUFVLE9BQU8sQ0FBQyxHQUFHLE9BQU8sQ0FBQyxDQUFDO0FBQ3JDLGVBQU8sS0FBSyxPQUFPO0FBQUEsTUFDckI7QUFDQSxhQUFPLE1BQU0sWUFBWTtBQUFBLElBQzNCO0FBQUEsSUFFTyxPQUFPLE9BQWUsU0FBdUI7QUFDbEQsWUFBTSxLQUFLLEtBQUssSUFBSSxVQUFVLEtBQU0sSUFBSTtBQUN4QyxZQUFNLElBQUksS0FBSyxJQUFJO0FBR25CLFVBQUksTUFBTTtBQUNWLFVBQUksRUFBRSxXQUFXLGFBQWEsQ0FBQyxFQUFFLFNBQVM7QUFDeEMsWUFBSSxLQUFLLFNBQVMsTUFBTSxVQUFVLEtBQUssTUFBTSxPQUFRLFFBQU87QUFDNUQsWUFBSSxLQUFLLFNBQVMsT0FBTyxVQUFVLEtBQUssTUFBTSxPQUFRLFFBQU87QUFHN0QsY0FBTSxPQUFPLFVBQVUsY0FBYyxVQUFVLFlBQVksSUFBSSxDQUFDO0FBQ2hFLGNBQU0sTUFBTSxLQUFLLENBQUM7QUFDbEIsWUFBSSxLQUFLO0FBQ1AsY0FBSSxJQUFJLEtBQUssQ0FBQyxJQUFJLFFBQVEsSUFBSSxRQUFRLEVBQUUsR0FBRyxRQUFTLE9BQU07QUFBQSxtQkFDakQsSUFBSSxLQUFLLENBQUMsSUFBSSxPQUFPLElBQUksUUFBUSxFQUFFLEdBQUcsUUFBUyxPQUFNO0FBQUEsUUFDaEU7QUFBQSxNQUNGO0FBQ0EsV0FBSyxJQUFJLGFBQWEsR0FBRztBQUd6QixXQUFLLElBQUksS0FBSyxFQUFFO0FBR2hCLFdBQUssY0FBYyxZQUFZLEVBQUUsT0FBTyxHQUFHLFVBQVUsRUFBRTtBQUN2RCxXQUFLLGNBQWMsU0FBUyxFQUFFLE9BQU8sU0FBUyxDQUFDO0FBQy9DLFVBQUksRUFBRSxPQUFPLFlBQVksR0FBRztBQUMxQixhQUFLLGFBQWEsS0FBSyxlQUFlLGdCQUFnQixXQUFXLENBQUM7QUFBQSxNQUNwRSxXQUFXLEVBQUUsT0FBTyxRQUFRO0FBQzFCLGNBQU0sT0FBTyxLQUFLLFNBQVMsSUFBSSxjQUFjO0FBQzdDLGNBQU0sUUFBUSxNQUFNLGdCQUFnQjtBQUNwQyxjQUFNLFNBQVMsTUFBTSxpQkFBaUI7QUFDdEMsY0FBTSxPQUFPLGNBQUFBLFFBQU8sS0FBSyxNQUFPLE1BQU0sU0FBVSxTQUFTLE1BQU0sS0FBSyxDQUFHO0FBQ3ZFLGFBQUssYUFBYSxLQUFLLGVBQWUsZ0JBQWdCLFdBQVcsSUFBSTtBQUFBLE1BQ3ZFLE9BQU87QUFDTCxhQUFLLGFBQWEsS0FBSyxlQUFlLGdCQUFnQixXQUFXLENBQUM7QUFBQSxNQUNwRTtBQUdBLFlBQU0sTUFBTSxFQUFFO0FBQ2QsV0FBSyxpQkFBaUIsV0FBVyxJQUFJLFdBQVcsTUFBTTtBQUN0RCxXQUFLLGlCQUFpQixZQUFZLElBQUksR0FBRyxVQUFVLENBQUM7QUFDcEQsV0FBSyxpQkFBaUIsU0FBUyxJQUFJLFNBQVMsQ0FBQztBQUM3QyxVQUFJLElBQUksV0FBVyxlQUFlLElBQUksV0FBVyxhQUFhO0FBQzVELGNBQU0sT0FBTyxLQUFLLFNBQVMsSUFBSSxpQkFBaUI7QUFDaEQsY0FBTSxRQUFRLE1BQU0sZ0JBQWdCO0FBQ3BDLGNBQU0sU0FBUyxNQUFNLGlCQUFpQjtBQUN0QyxjQUFNLE9BQU8sY0FBQUEsUUFBTyxLQUFLLE1BQU8sTUFBTSxTQUFVLFNBQVMsTUFBTSxLQUFLLENBQUc7QUFDdkUsYUFBSyxhQUFhLEtBQUssa0JBQWtCLG1CQUFtQixjQUFjLElBQUk7QUFBQSxNQUNoRixPQUFPO0FBQ0wsYUFBSyxhQUFhLEtBQUssa0JBQWtCLG1CQUFtQixjQUFjLENBQUM7QUFBQSxNQUM3RTtBQUdBLFlBQU0sT0FBTyxFQUFFO0FBQ2YsV0FBSyxnQkFBZ0IsV0FBVyxLQUFLLE1BQU07QUFDM0MsVUFBSSxLQUFLLFFBQVE7QUFDZixhQUFLLGdCQUFnQixZQUFZLEtBQUssR0FBRyxVQUFVLEVBQUU7QUFDckQsYUFBSyxnQkFBZ0IsU0FBUyxLQUFLLFNBQVMsQ0FBQztBQUM3QyxZQUFJLEtBQUssVUFBVSxjQUFjLEtBQUssVUFBVSxXQUFXO0FBQ3pELGdCQUFNLE9BQU8sS0FBSyxTQUFTLElBQUksZ0JBQWdCO0FBQy9DLGdCQUFNLFFBQVEsTUFBTSxnQkFBZ0I7QUFDcEMsZ0JBQU0sU0FBUyxNQUFNLGlCQUFpQjtBQUN0QyxnQkFBTSxPQUFPLGNBQUFBLFFBQU8sS0FBSyxNQUFPLE1BQU0sU0FBVSxTQUFTLE1BQU0sS0FBSyxDQUFHO0FBQ3ZFLGVBQUssYUFBYSxLQUFLLGlCQUFpQixrQkFBa0IsYUFBYSxJQUFJO0FBQUEsUUFDN0UsT0FBTztBQUNMLGVBQUssYUFBYSxLQUFLLGlCQUFpQixrQkFBa0IsYUFBYSxDQUFDO0FBQUEsUUFDMUU7QUFBQSxNQUNGO0FBR0EsWUFBTSxZQUFZLFNBQVMsS0FBSyxDQUFDLE9BQU8sR0FBRyxPQUFPLEVBQUUsT0FBTyxhQUFhO0FBQ3hFLFVBQUksV0FBVztBQUNiLGFBQUssWUFBWSxJQUFJLGNBQUFBLFFBQU8sS0FBSyxPQUFPLEtBQUssWUFBWSxHQUFHLFVBQVUsUUFBUSxJQUFJO0FBQ2xGLGFBQUssWUFBWSxRQUFRLE9BQU8sS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNLElBQUssSUFBSTtBQUFBLE1BQ3BFO0FBR0EsZUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLFlBQVksUUFBUSxLQUFLO0FBQ2hELGFBQUssWUFBWSxDQUFDLEVBQUUsUUFBUSxNQUFNLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxPQUFRLElBQUksR0FBRyxJQUFJO0FBQUEsTUFDaEY7QUFDQSxpQkFBVyxLQUFLLEtBQUssV0FBVztBQUM5QixVQUFFLElBQUksS0FBSyxFQUFFLEtBQUs7QUFDbEIsVUFBRSxJQUFJLE1BQU0sRUFBRSxLQUFLLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxPQUFRLEVBQUUsS0FBSyxJQUFJLEtBQUs7QUFDcEUsWUFBSSxFQUFFLElBQUksSUFBSSxjQUFjLEdBQUksR0FBRSxJQUFJLElBQUk7QUFDMUMsWUFBSSxFQUFFLElBQUksSUFBSSxHQUFJLEdBQUUsSUFBSSxJQUFJLGNBQWM7QUFDMUMsWUFBSSxFQUFFLElBQUksSUFBSSxHQUFJLEdBQUUsSUFBSSxJQUFJLFVBQVU7QUFDdEMsWUFBSSxFQUFFLElBQUksSUFBSSxVQUFVLEdBQUksR0FBRSxJQUFJLElBQUk7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUFrQixJQUE2QjtBQUNyRCxZQUFNLE1BQU0sS0FBSyxJQUNkLEtBQUssR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU07QUFBQSxRQUN6QixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxPQUFPLEdBQUc7QUFBQSxRQUNWLFFBQVE7QUFBQSxRQUNSLGlCQUFpQjtBQUFBLE1BQ25CLENBQUMsRUFDQSxVQUFVLEdBQUcsRUFDYixTQUFTLEVBQUU7QUFFZCxXQUFLLE9BQU8sSUFBSTtBQUFBLFFBQ2QsU0FBUztBQUFBLFFBQ1QsR0FBRyxHQUFHLElBQUk7QUFBQSxRQUNWLE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxRQUNWLE1BQU07QUFBQSxRQUNOLFlBQVksTUFBTSxJQUFJLFFBQVE7QUFBQSxNQUNoQyxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsaUJBQWlCLE1BQWMsR0FBaUI7QUFDdEQsVUFBSSxTQUFTLFNBQVM7QUFFcEIsYUFBSyxRQUFRLEtBQUssTUFBTSxLQUFLLElBQUs7QUFDbEMsY0FBTSxXQUFXLEtBQUssZUFBZSxJQUFJLE9BQU87QUFDaEQsWUFBSSxVQUFVO0FBQ1osZ0JBQU0sYUFBYSxTQUFTO0FBQzVCLGVBQUssT0FBTyxJQUFJO0FBQUEsWUFDZCxTQUFTO0FBQUEsWUFDVCxRQUFRLGFBQWE7QUFBQSxZQUNyQixVQUFVO0FBQUEsWUFDVixNQUFNO0FBQUEsWUFDTixNQUFNO0FBQUEsVUFDUixDQUFDO0FBQUEsUUFDSDtBQUNBLGlCQUFTLElBQUksR0FBRyxJQUFJLEdBQUcsS0FBSztBQUMxQixnQkFBTSxPQUFPLEtBQUssSUFDZixVQUFVLElBQUksY0FBQUEsUUFBTyxLQUFLLFFBQVEsS0FBSyxFQUFFLEdBQUcsVUFBVSxLQUFLLElBQUksSUFBSSxRQUFRLEVBQzNFLGVBQWUsR0FBRyxPQUFRLEVBQzFCLFNBQVMsRUFBRTtBQUNkLGVBQUssT0FBTyxJQUFJO0FBQUEsWUFDZCxTQUFTO0FBQUEsWUFDVCxHQUFHLEtBQUssSUFBSSxjQUFBQSxRQUFPLEtBQUssUUFBUSxLQUFLLEVBQUU7QUFBQSxZQUN2QyxHQUFHLEtBQUssSUFBSSxjQUFBQSxRQUFPLEtBQUssUUFBUSxJQUFJLEVBQUU7QUFBQSxZQUN0QyxPQUFPLGNBQUFBLFFBQU8sS0FBSyxRQUFRLEtBQUssRUFBRTtBQUFBLFlBQ2xDLE9BQU87QUFBQSxZQUNQLFVBQVU7QUFBQSxZQUNWLE1BQU07QUFBQSxZQUNOLFlBQVksTUFBTSxLQUFLLFFBQVE7QUFBQSxVQUNqQyxDQUFDO0FBQUEsUUFDSDtBQUFBLE1BQ0YsV0FBVyxTQUFTLFdBQVc7QUFFN0IsaUJBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxLQUFLO0FBQzNCLGdCQUFNLFFBQVEsS0FBSyxJQUNoQixNQUFNLElBQUksS0FBSyxjQUFBQSxRQUFPLEtBQUssUUFBUSxLQUFLLEVBQUUsR0FBRyxVQUFVLEtBQUssWUFBWSxFQUN4RSxTQUFTLGNBQUFBLFFBQU8sS0FBSyxhQUFhLEtBQUssR0FBRyxDQUFDLEVBQzNDLGFBQWEsY0FBQUEsUUFBTyxXQUFXLEdBQUcsRUFDbEMsU0FBUyxFQUFFO0FBQ2QsZUFBSyxPQUFPLElBQUk7QUFBQSxZQUNkLFNBQVM7QUFBQSxZQUNULEdBQUcsTUFBTSxJQUFJLGNBQUFBLFFBQU8sS0FBSyxRQUFRLEtBQUssRUFBRTtBQUFBLFlBQ3hDLEdBQUcsTUFBTSxJQUFJLGNBQUFBLFFBQU8sS0FBSyxRQUFRLElBQUksRUFBRTtBQUFBLFlBQ3ZDLE9BQU87QUFBQSxZQUNQLFVBQVUsY0FBQUEsUUFBTyxLQUFLLFFBQVEsS0FBSyxHQUFHO0FBQUEsWUFDdEMsTUFBTTtBQUFBLFlBQ04sWUFBWSxNQUFNLE1BQU0sUUFBUTtBQUFBLFVBQ2xDLENBQUM7QUFBQSxRQUNIO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUU5Y0EscUJBQXlCO0FBR3pCLE1BQU8sd0JBQVEsYUFBQUM7OztBQ2VSLE1BQU0sY0FBTixjQUEwQixzQkFBYTtBQUFBLElBQ3JDO0FBQUEsSUFDQyxhQUFhO0FBQUEsSUFDYixZQUFZO0FBQUE7QUFBQSxJQUNaLFNBQVM7QUFBQSxJQUVqQixjQUFjO0FBQ1osWUFBTTtBQUNOLFdBQUssUUFBUSxtQkFBbUI7QUFBQSxJQUNsQztBQUFBLElBRU8sTUFBTSxtQkFBbUIsT0FBYTtBQUMzQyxXQUFLLFFBQVEsbUJBQW1CO0FBQ2hDLFdBQUssYUFBYTtBQUNsQixXQUFLLFlBQVk7QUFDakIsV0FBSyxTQUFTO0FBQ2QsVUFBSSxrQkFBa0I7QUFDcEIsYUFBSyxNQUFNLFNBQVM7QUFBQSxNQUN0QjtBQUNBLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxNQUFNLE1BQU07QUFDM0MsV0FBSyxLQUFLLGVBQWUsS0FBSyxLQUFLO0FBQUEsSUFDckM7QUFBQSxJQUVPLFlBQWtCO0FBQ3ZCLFVBQUksS0FBSyxNQUFNLFdBQVcsVUFBVztBQUNyQyxXQUFLLE1BQU0sU0FBUztBQUNwQixXQUFLLFNBQVM7QUFDZCxXQUFLLEtBQUssZ0JBQWdCLEtBQUssTUFBTSxNQUFNO0FBQzNDLFdBQUssS0FBSyxlQUFlLEtBQUssS0FBSztBQUFBLElBQ3JDO0FBQUEsSUFFTyxVQUFVLEdBQWtCO0FBQ2pDLFdBQUssU0FBUztBQUFBLElBQ2hCO0FBQUEsSUFFTyxhQUFhLEtBQW1CO0FBQ3JDLFdBQUssWUFBWSxLQUFLLElBQUksSUFBSSxLQUFLLElBQUksR0FBRyxHQUFHLENBQUM7QUFDOUMsVUFBSSxRQUFRLEdBQUc7QUFDYixhQUFLLE1BQU0sT0FBTyxVQUFVO0FBQUEsTUFDOUI7QUFBQSxJQUNGO0FBQUEsSUFFTyxjQUFjLFdBQTRCO0FBQy9DLFlBQU0sS0FBSyxTQUFTLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxTQUFTO0FBQ2xELFVBQUksQ0FBQyxHQUFJO0FBQ1QsV0FBSyxNQUFNLE9BQU8sVUFBVSxHQUFHO0FBQy9CLFdBQUssS0FBSyxPQUFPLE9BQU87QUFBQSxJQUMxQjtBQUFBLElBRU8sUUFBUSxRQUFzQjtBQUNuQyxXQUFLLE1BQU0sT0FBTyxVQUFVLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSSxjQUFjLEtBQUssTUFBTSxDQUFDO0FBQUEsSUFDL0U7QUFBQSxJQUVPLFVBQVUsT0FBdUI7QUFDdEMsWUFBTSxPQUFPLFVBQVUsU0FBWSxRQUFRLENBQUMsS0FBSyxNQUFNO0FBQ3ZELFdBQUssTUFBTSxVQUFVO0FBQ3JCLFVBQUksUUFBUSxLQUFLLE1BQU0saUJBQWlCLEdBQUc7QUFDekMsYUFBSyxNQUFNLGVBQWU7QUFBQSxNQUM1QjtBQUNBLFdBQUssS0FBSyxPQUFPLFdBQVc7QUFDNUIsV0FBSyxLQUFLLGVBQWUsS0FBSyxLQUFLO0FBQUEsSUFDckM7QUFBQSxJQUVPLFdBQVcsU0FBNEI7QUFDNUMsV0FBSyxNQUFNLGtCQUFrQjtBQUM3QixXQUFLLEtBQUssT0FBTyxPQUFPO0FBQ3hCLFdBQUssS0FBSyxlQUFlLEtBQUssS0FBSztBQUFBLElBQ3JDO0FBQUEsSUFFTyxZQUFxQjtBQUMxQixZQUFNLElBQUksS0FBSztBQUNmLFVBQUksRUFBRSxXQUFXLFVBQVcsUUFBTztBQUNuQyxVQUFJLEVBQUUsUUFBUSxHQUFHO0FBQ2YsYUFBSyxVQUFVLFNBQVMsQ0FBQyxFQUFFLFFBQVEsS0FBSyxrQ0FBa0MsU0FBUztBQUNuRixlQUFPO0FBQUEsTUFDVDtBQUNBLFFBQUUsU0FBUztBQUNYLFlBQU0sU0FBUyxLQUFLLEVBQUUsU0FBUyxjQUFjO0FBQzdDLFFBQUUsU0FBUztBQUNYLFFBQUUsYUFBYSxRQUFRLEVBQUUsYUFBYSxPQUFPLEVBQUUsU0FBUyxjQUFjLE1BQU0sUUFBUSxDQUFDLENBQUM7QUFDdEYsV0FBSyxlQUFlO0FBQ3BCLFFBQUUsT0FBTyxZQUFZO0FBQ3JCLFVBQUksRUFBRSxpQkFBaUIsRUFBRyxHQUFFLGVBQWU7QUFDM0MsV0FBSyxLQUFLLE9BQU8sUUFBUTtBQUN6QixXQUFLLFVBQVUsU0FBUyxDQUFDLEVBQUUsUUFBUSxLQUFLLElBQUksTUFBTSxlQUFlLFNBQVM7QUFDMUUsV0FBSyxLQUFLLE9BQU8sRUFBRSxNQUFNLFdBQVcsR0FBRyxTQUFTLENBQUMsRUFBRSxPQUFPLENBQUM7QUFDM0QsV0FBSyxLQUFLLGVBQWUsQ0FBQztBQUMxQixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sVUFBVSxTQUFnQztBQUMvQyxZQUFNLElBQUksS0FBSztBQUNmLFVBQUksRUFBRSxXQUFXLFVBQVcsUUFBTztBQUNuQyxZQUFNLEtBQUssV0FBVyxFQUFFO0FBQ3hCLFFBQUUsa0JBQWtCO0FBRXBCLFVBQUksT0FBTyxnQkFBZ0IsRUFBRSxjQUFjO0FBQ3pDLFlBQUksRUFBRSxVQUFVLFFBQVE7QUFDdEIsZUFBSyxVQUFVLFNBQVMsQ0FBQyxFQUFFLFFBQVEsS0FBSyxpQ0FBaUMsU0FBUztBQUNsRixpQkFBTztBQUFBLFFBQ1Q7QUFDQSxVQUFFLGVBQWU7QUFBQSxNQUNuQjtBQUNBLFVBQUksRUFBRSxRQUFRLElBQUk7QUFDaEIsYUFBSyxVQUFVLFNBQVMsQ0FBQyxFQUFFLFFBQVEsS0FBSyxtQ0FBbUMsU0FBUztBQUNwRixlQUFPO0FBQUEsTUFDVDtBQUNBLFFBQUUsU0FBUztBQUNYLFFBQUUsY0FBYztBQUNoQixRQUFFLGtCQUFrQixJQUFJLEVBQUUsU0FBUyxXQUFXO0FBQzlDLFFBQUUsT0FBTyxZQUFZO0FBQ3JCLFVBQUksRUFBRSxpQkFBaUIsRUFBRyxHQUFFLGVBQWU7QUFDM0MsV0FBSyxLQUFLLE9BQU8sT0FBTztBQUN4QixXQUFLO0FBQUEsUUFDSCxTQUFTLENBQUMsRUFBRTtBQUFBLFFBQ1o7QUFBQSxRQUNBLE9BQU8sVUFBVSw2QkFBNkI7QUFBQSxRQUM5QyxPQUFPLFVBQVUsWUFBWTtBQUFBLE1BQy9CO0FBQ0EsV0FBSyxLQUFLLGVBQWUsQ0FBQztBQUMxQixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8saUJBQXVCO0FBQzVCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsVUFBSSxFQUFFLFdBQVcsVUFBVztBQUM1QixVQUFJLEVBQUUsVUFBVSxXQUFXLEVBQUc7QUFDOUIsVUFBSSxDQUFDLEVBQUUsZUFBZSxFQUFFLG1CQUFtQixHQUFHO0FBQzVDLGFBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxRQUFRLEtBQUssNEJBQTRCLFNBQVM7QUFDN0U7QUFBQSxNQUNGO0FBQ0EsWUFBTSxZQUFZO0FBQ2xCLFlBQU0sVUFBVSxLQUFLLElBQUksR0FBRyxJQUFJLEtBQUssTUFBTSxFQUFFLFNBQVMsU0FBUyxDQUFDLENBQUM7QUFDakUsVUFBSSxFQUFFLFFBQVEsYUFBYSxFQUFFLE1BQU0sU0FBUztBQUMxQyxhQUFLLFVBQVUsU0FBUyxDQUFDLEVBQUUsUUFBUSxLQUFLLG1DQUFtQyxTQUFTO0FBQ3BGO0FBQUEsTUFDRjtBQUNBLFFBQUUsVUFBVSxVQUFVO0FBQ3RCLFFBQUUsVUFBVSxTQUFTO0FBQ3JCLFdBQUssS0FBSyxlQUFlLENBQUM7QUFBQSxJQUM1QjtBQUFBLElBRU8saUJBQWlCLGlCQUFpQixPQUFnQjtBQUN2RCxZQUFNLElBQUksS0FBSztBQUNmLFVBQUksQ0FBQyxFQUFFLFVBQVUsV0FBVyxDQUFDLGVBQWdCLFFBQU87QUFDcEQsWUFBTSxTQUFTLGlCQUFpQixPQUFPLEVBQUUsVUFBVTtBQUNuRCxRQUFFLFVBQVUsVUFBVTtBQUN0QixRQUFFLFVBQVUsU0FBUztBQUVyQixVQUFJLENBQUMsRUFBRSxlQUFlLEVBQUUsbUJBQW1CLEVBQUcsUUFBTztBQUNyRCxZQUFNLFlBQVk7QUFDbEIsWUFBTSxVQUFVLEtBQUssSUFBSSxHQUFHLElBQUksS0FBSyxNQUFNLEVBQUUsU0FBUyxTQUFTLENBQUMsQ0FBQztBQUNqRSxVQUFJLEVBQUUsUUFBUSxhQUFhLEVBQUUsTUFBTSxRQUFTLFFBQU87QUFFbkQsUUFBRSxTQUFTO0FBQ1gsUUFBRSxPQUFPO0FBQ1QsUUFBRSxtQkFBbUI7QUFDckIsUUFBRSxVQUFVLFdBQVc7QUFDdkIsUUFBRSxPQUFPLFlBQVk7QUFFckIsVUFBSSxPQUFPO0FBQ1gsVUFBSSxlQUFlO0FBQ25CLFVBQUksVUFBVSxRQUFRLFVBQVUsTUFBTTtBQUNwQyxlQUFPO0FBQ1AsVUFBRSxVQUFVLGNBQWM7QUFDMUIsdUJBQWU7QUFBQSxNQUNqQixXQUFXLFNBQVMsTUFBTTtBQUN4QixlQUFPO0FBQ1AsVUFBRSxVQUFVLGNBQWM7QUFDMUIsdUJBQWU7QUFBQSxNQUNqQixPQUFPO0FBQ0wsZUFBTztBQUNQLFVBQUUsVUFBVSxjQUFjO0FBQzFCLHVCQUFlO0FBQUEsTUFDakI7QUFFQSxZQUFNLFlBQVksSUFBSSxFQUFFLFNBQVMsV0FBVyxJQUFJLEVBQUUsU0FBUyxTQUFTO0FBQ3BFLFlBQU0sV0FBVyxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sWUFBWSxJQUFJLENBQUM7QUFDekQsUUFBRSxnQkFBZ0I7QUFFbEIsWUFBTSxVQUFVLEVBQUU7QUFDbEIsVUFBSSxZQUFZLFNBQVM7QUFDdkIsVUFBRSxnQkFBZ0I7QUFDbEIsY0FBTSxXQUFXLEtBQUssT0FBTyxLQUFLLEVBQUUsYUFBYSxPQUFPLElBQUk7QUFDNUQsVUFBRSxXQUFXO0FBQ2IsVUFBRSxZQUFZLEtBQUssSUFBSSxHQUFHLEVBQUUsWUFBWSxDQUFDO0FBQ3pDLGFBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxRQUFRLEtBQUssR0FBRyxZQUFZLEtBQUssUUFBUSxZQUFZLFFBQVEsU0FBUyxTQUFTO0FBQzFHLGFBQUssS0FBSyxPQUFPLE1BQU07QUFBQSxNQUN6QixPQUFPO0FBQ0wsVUFBRSxxQkFBcUI7QUFDdkIsY0FBTSxXQUFXLEtBQUssT0FBTyxLQUFLLEVBQUUsYUFBYSxPQUFPLElBQUk7QUFDNUQsVUFBRSxXQUFXO0FBQ2IsVUFBRSxZQUFZLEtBQUssSUFBSSxLQUFLLEVBQUUsWUFBWSxFQUFFO0FBQzVDLGFBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxRQUFRLEtBQUssR0FBRyxZQUFZLEtBQUssUUFBUSxpQkFBaUIsUUFBUSxTQUFTLFNBQVM7QUFBQSxNQUNqSDtBQUVBLFFBQUUsYUFBYSxRQUFRLEVBQUUsYUFBYSxNQUFNLFFBQVEsQ0FBQyxDQUFDO0FBQ3RELFdBQUssZUFBZTtBQUdwQixZQUFNLFlBQVksWUFBWSxnQkFDekIsTUFBTSxFQUFFLGFBQWEsT0FBTyxRQUM1QixNQUFNLEVBQUUsYUFBYSxRQUFRO0FBQ2xDLFdBQUssZUFBZSxTQUFTLFNBQVMsV0FBVyxDQUFDO0FBR2xELFlBQU0sUUFBUSxFQUFFLE9BQU8sS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLE9BQU87QUFDbkQsVUFBSSxPQUFPO0FBQ1QsY0FBTSxXQUFXLEtBQUssSUFBSSxLQUFLLE1BQU0sV0FBVyxZQUFZLElBQUk7QUFBQSxNQUNsRTtBQUNBLFdBQUsscUJBQXFCO0FBRTFCLFVBQUksRUFBRSxtQkFBbUIsR0FBRztBQUMxQixVQUFFLGNBQWM7QUFBQSxNQUNsQjtBQUVBLFVBQUksRUFBRSxpQkFBaUIsRUFBRyxHQUFFLGVBQWU7QUFFM0MsV0FBSyxLQUFLLE9BQU8sT0FBTztBQUN4QixXQUFLLEtBQUssT0FBTyxFQUFFLE1BQU0sU0FBUyxHQUFHLFNBQVMsQ0FBQyxFQUFFLE9BQU8sQ0FBQztBQUN6RCxXQUFLLEtBQUssZUFBZSxDQUFDO0FBQzFCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxXQUFXLEtBQTBDO0FBQzFELFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxRQUFRLEVBQUUsU0FBUyxHQUFHO0FBQzVCLFlBQU0sUUFBUSxjQUFjLEdBQUc7QUFDL0IsVUFBSSxTQUFTLE1BQU0sT0FBUSxRQUFPO0FBQ2xDLFlBQU0sT0FBTyxNQUFNLEtBQUs7QUFDeEIsVUFBSSxFQUFFLFVBQVUsTUFBTTtBQUNwQixhQUFLLFVBQVUsRUFBRSxPQUFPLEdBQUcsS0FBSyxRQUFRLElBQUksWUFBWSxTQUFTO0FBQ2pFLGVBQU87QUFBQSxNQUNUO0FBQ0EsUUFBRSxXQUFXO0FBQ2IsUUFBRSxTQUFTLEdBQUcsSUFBSSxRQUFRO0FBQzFCLFFBQUUsYUFBYSxRQUFRLEVBQUUsYUFBYSxNQUFNLFFBQVEsQ0FBQyxDQUFDO0FBQ3RELFdBQUssZUFBZTtBQUNwQixXQUFLLEtBQUssT0FBTyxNQUFNO0FBQ3ZCLFlBQU0sUUFBUTtBQUFBLFFBQ1osYUFBYTtBQUFBLFFBQ2IsUUFBUTtBQUFBLFFBQ1IsVUFBVTtBQUFBLE1BQ1o7QUFDQSxXQUFLLFVBQVUsRUFBRSxPQUFPLEdBQUcsS0FBSyxZQUFZLE1BQU0sR0FBRyxDQUFDLE9BQU8sUUFBUSxDQUFDLEtBQUssU0FBUztBQUNwRixXQUFLLEtBQUssZUFBZSxDQUFDO0FBQzFCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxtQkFBbUIsUUFBNkI7QUFDckQsWUFBTSxJQUFJLEtBQUs7QUFDZixVQUFJLEVBQUUsV0FBVyxVQUFXLFFBQU87QUFDbkMsVUFBSSxFQUFFLFdBQVcsV0FBVyxRQUFRO0FBQ2xDLGFBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxRQUFRLEtBQUssK0JBQStCLFNBQVM7QUFDaEYsZUFBTztBQUFBLE1BQ1Q7QUFDQSxZQUFNLFFBQVEsY0FBYyxNQUFNO0FBQ2xDLFVBQUksRUFBRSxVQUFVLE1BQU0sTUFBTTtBQUMxQixhQUFLLFVBQVUsU0FBUyxDQUFDLEVBQUUsUUFBUSxLQUFLLFFBQVEsTUFBTSxJQUFJLGFBQWEsU0FBUztBQUNoRixlQUFPO0FBQUEsTUFDVDtBQUNBLFFBQUUsV0FBVyxNQUFNO0FBQ25CLFFBQUUsV0FBVyxTQUFTO0FBQ3RCLFFBQUUsV0FBVyxRQUFRO0FBQ3JCLFFBQUUsV0FBVyxRQUFRO0FBQ3JCLFFBQUUsV0FBVyxTQUFTO0FBQ3RCLFdBQUssS0FBSyxPQUFPLE1BQU07QUFDdkIsV0FBSyxVQUFVLFNBQVMsQ0FBQyxFQUFFLFFBQVEsS0FBSyxZQUFZLE1BQU0sS0FBSyxJQUFJLFNBQVM7QUFDNUUsV0FBSyxLQUFLLGVBQWUsQ0FBQztBQUMxQixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sYUFBc0I7QUFDM0IsWUFBTSxJQUFJLEtBQUs7QUFDZixVQUFJLEVBQUUsV0FBVyxVQUFXLFFBQU87QUFDbkMsVUFBSSxFQUFFLGFBQWEsR0FBRztBQUNwQixhQUFLLFVBQVUsU0FBUyxDQUFDLEVBQUUsUUFBUSxLQUFLLDRCQUE0QixTQUFTO0FBQzdFLGVBQU87QUFBQSxNQUNUO0FBQ0EsWUFBTSxnQkFBZ0IsRUFBRSxnQkFBZ0I7QUFDeEMsVUFBSSxDQUFDLGlCQUFpQixFQUFFLFVBQVUsSUFBSTtBQUNwQyxhQUFLLFVBQVUsU0FBUyxDQUFDLEVBQUUsUUFBUSxLQUFLLGdDQUFnQyxTQUFTO0FBQ2pGLGVBQU87QUFBQSxNQUNUO0FBQ0EsVUFBSSxDQUFDLGNBQWUsR0FBRSxXQUFXO0FBQ2pDLFFBQUUsWUFBWSxLQUFLLElBQUksR0FBRyxFQUFFLFlBQVksRUFBRTtBQUMxQyxRQUFFLE9BQU8sWUFBWTtBQUNyQixXQUFLLEtBQUssT0FBTyxXQUFXO0FBQzVCLFdBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxRQUFRLEtBQUssb0RBQW9ELFNBQVM7QUFDckcsV0FBSyxLQUFLLGVBQWUsQ0FBQztBQUMxQixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sbUJBQTRCO0FBQ2pDLFlBQU0sSUFBSSxLQUFLO0FBQ2YsVUFBSSxFQUFFLFdBQVcsVUFBVyxRQUFPO0FBQ25DLFFBQUUsZUFBZSxDQUFDLEVBQUU7QUFDcEIsUUFBRSxPQUFPLFlBQVk7QUFDckIsVUFBSSxFQUFFLGNBQWM7QUFDbEIsVUFBRSxZQUFZLEtBQUssSUFBSSxHQUFHLEVBQUUsWUFBWSxFQUFFO0FBQzFDLFlBQUksRUFBRSxnQkFBZ0IsY0FBYztBQUNsQyxZQUFFLGNBQWM7QUFDaEIsWUFBRSxrQkFBa0I7QUFBQSxRQUN0QjtBQUNBLGFBQUssS0FBSyxPQUFPLE9BQU87QUFDeEIsYUFBSyxVQUFVLFNBQVMsQ0FBQyxFQUFFLFFBQVEsS0FBSyx3Q0FBd0MsU0FBUztBQUFBLE1BQzNGLE9BQU87QUFDTCxhQUFLLEtBQUssT0FBTyxPQUFPO0FBQ3hCLGFBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxRQUFRLEtBQUssZ0NBQWdDLFNBQVM7QUFBQSxNQUNuRjtBQUNBLFdBQUssS0FBSyxlQUFlLENBQUM7QUFDMUIsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVPLEtBQUssSUFBa0I7QUFDNUIsVUFBSSxLQUFLLFVBQVUsS0FBSyxNQUFNLFdBQVcsVUFBVztBQUNwRCxZQUFNLElBQUksS0FBSztBQUNmLFlBQU0sWUFBWSxLQUFLLElBQUksSUFBSSxHQUFHO0FBR2xDLFFBQUUsYUFBYTtBQUNmLFVBQUksRUFBRSxhQUFhLEdBQUc7QUFDcEIsVUFBRSxhQUFhO0FBQ2YsVUFBRSxRQUFRO0FBRVYsWUFBSSxFQUFFLFlBQVksS0FBSyxDQUFDLEVBQUUsVUFBVSxRQUFRO0FBQzFDLFlBQUUsWUFBWSxLQUFLLElBQUksR0FBRyxFQUFFLFlBQVksQ0FBQztBQUFBLFFBQzNDO0FBQUEsTUFDRjtBQUdBLFlBQU0sUUFBUTtBQUNkLFVBQUksRUFBRSxPQUFPLFlBQVksR0FBRztBQUMxQixVQUFFLE9BQU8sWUFBWSxLQUFLLElBQUksR0FBRyxFQUFFLE9BQU8sWUFBWSxTQUFTO0FBQUEsTUFDakU7QUFFQSxVQUFJLFFBQVE7QUFDWixVQUFJLEtBQUssY0FBYyxHQUFHO0FBQ3hCLFVBQUUsT0FBTyxJQUFJLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSSxjQUFjLEtBQUssRUFBRSxPQUFPLElBQUksS0FBSyxZQUFZLFFBQVEsU0FBUyxDQUFDO0FBQ3ZHLFVBQUUsT0FBTyxTQUFTLEtBQUssWUFBWSxJQUFJLElBQUk7QUFDM0MsZ0JBQVE7QUFBQSxNQUNWLFdBQVcsRUFBRSxPQUFPLFlBQVksTUFBTTtBQUNwQyxjQUFNLEtBQUssRUFBRSxPQUFPLFVBQVUsRUFBRSxPQUFPO0FBQ3ZDLFlBQUksS0FBSyxJQUFJLEVBQUUsS0FBSyxJQUFJO0FBQ3RCLFlBQUUsT0FBTyxJQUFJLEVBQUUsT0FBTztBQUN0QixZQUFFLE9BQU8sVUFBVTtBQUFBLFFBQ3JCLE9BQU87QUFDTCxnQkFBTSxNQUFNLEtBQUssSUFBSSxJQUFJO0FBQ3pCLFlBQUUsT0FBTyxLQUFLLE1BQU0sUUFBUTtBQUM1QixZQUFFLE9BQU8sU0FBUztBQUNsQixrQkFBUTtBQUFBLFFBQ1Y7QUFBQSxNQUNGO0FBQ0EsUUFBRSxPQUFPLFNBQVM7QUFHbEIsVUFBSSxVQUFVLFNBQVMsQ0FBQztBQUN4QixVQUFJLFdBQVc7QUFDZixpQkFBVyxNQUFNLFVBQVU7QUFDekIsY0FBTSxJQUFJLEtBQUssSUFBSSxFQUFFLE9BQU8sSUFBSSxHQUFHLE1BQU07QUFDekMsWUFBSSxJQUFJLFVBQVU7QUFDaEIscUJBQVc7QUFDWCxvQkFBVTtBQUFBLFFBQ1o7QUFBQSxNQUNGO0FBQ0EsVUFBSSxFQUFFLE9BQU8sa0JBQWtCLFFBQVEsSUFBSTtBQUN6QyxVQUFFLE9BQU8sZ0JBQWdCLFFBQVE7QUFBQSxNQUNuQztBQUdBLFVBQUksRUFBRSxVQUFVLFdBQVcsR0FBRztBQUM1QixVQUFFLFVBQVUsV0FBVyxLQUFLLElBQUksR0FBRyxFQUFFLFVBQVUsV0FBVyxTQUFTO0FBQUEsTUFDckU7QUFDQSxVQUFJLEVBQUUsVUFBVSxTQUFTO0FBQ3ZCLFVBQUUsVUFBVSxTQUFTLEtBQUssSUFBSSxHQUFHLEVBQUUsVUFBVSxTQUFTLFlBQVksSUFBSTtBQUN0RSxZQUFJLEVBQUUsVUFBVSxVQUFVLEdBQUc7QUFDM0IsZUFBSyxpQkFBaUIsS0FBSztBQUFBLFFBQzdCO0FBQUEsTUFDRjtBQUdBLFdBQUssaUJBQWlCLFNBQVM7QUFHL0IsV0FBSyxnQkFBZ0IsU0FBUztBQUc5QixXQUFLLFlBQVksU0FBUztBQUUxQixXQUFLLEtBQUssZUFBZSxDQUFDO0FBQUEsSUFDNUI7QUFBQSxJQUVRLGlCQUFpQixJQUFrQjtBQUN6QyxZQUFNLElBQUksS0FBSyxNQUFNO0FBQ3JCLFlBQU0sU0FBUyxTQUFTLENBQUMsRUFBRSxTQUFTO0FBQ3BDLFlBQU0sWUFBWTtBQUVsQixVQUFJLEVBQUUsV0FBVyxhQUFhO0FBQzVCLFVBQUUsU0FBUztBQUNYLFVBQUUsS0FBSyxZQUFZO0FBQ25CLFlBQUksRUFBRSxLQUFLLFFBQVE7QUFDakIsWUFBRSxJQUFJO0FBQ04sWUFBRSxTQUFTO0FBQ1gsWUFBRSxRQUFRLEVBQUU7QUFBQSxRQUNkO0FBQUEsTUFDRixXQUFXLEVBQUUsV0FBVyxRQUFRO0FBQzlCLFVBQUUsU0FBUztBQUNYLFlBQUksRUFBRSxTQUFTLEdBQUc7QUFDaEIsWUFBRSxTQUFTO0FBQ1gsWUFBRSxTQUFTO0FBQUEsUUFDYjtBQUFBLE1BQ0YsV0FBVyxFQUFFLFdBQVcsYUFBYTtBQUNuQyxVQUFFLFNBQVM7QUFDWCxVQUFFLEtBQUssWUFBWTtBQUNuQixZQUFJLEVBQUUsS0FBSyxRQUFRO0FBQ2pCLFlBQUUsSUFBSTtBQUNOLFlBQUUsU0FBUztBQUNYLGNBQUksRUFBRSxPQUFPO0FBQ1gsa0JBQU0sUUFBUSxjQUFjLEVBQUUsS0FBSztBQUNuQyxpQkFBSyxNQUFNLEVBQUUsS0FBSyxLQUFLLE1BQU07QUFDN0IsaUJBQUssS0FBSyxPQUFPLFdBQVc7QUFDNUIsaUJBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxRQUFRLEtBQUssSUFBSSxNQUFNLE1BQU0sSUFBSSxNQUFNLEtBQUssZUFBZSxTQUFTO0FBQy9GLGNBQUUsUUFBUTtBQUFBLFVBQ1o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGdCQUFnQixJQUFrQjtBQUN4QyxZQUFNLElBQUksS0FBSztBQUNmLFlBQU0sT0FBTyxFQUFFO0FBQ2YsWUFBTSxXQUFXLFNBQVMsQ0FBQyxFQUFFLFNBQVM7QUFDdEMsWUFBTSxZQUFZO0FBRWxCLFVBQUksQ0FBQyxLQUFLLFFBQVE7QUFFaEIsWUFBSSxFQUFFLGVBQWUsR0FBRztBQUN0QixnQkFBTSxPQUFPLElBQUssRUFBRSxZQUFZO0FBQ2hDLGVBQUssWUFBWSxLQUFLO0FBQ3RCLGNBQUksS0FBSyxZQUFZLEdBQUc7QUFDdEIsaUJBQUssU0FBUztBQUNkLGlCQUFLLFFBQVE7QUFDYixpQkFBSyxJQUFJO0FBQ1QsaUJBQUssU0FBUztBQUNkLGlCQUFLLGNBQWM7QUFDbkIsaUJBQUssS0FBSyxPQUFPLE1BQU07QUFDdkIsaUJBQUssS0FBSyxrQkFBa0I7QUFBQSxjQUMxQixNQUFNO0FBQUEsY0FDTixTQUFTO0FBQUEsWUFDWCxDQUFDO0FBQUEsVUFDSDtBQUFBLFFBQ0Y7QUFDQTtBQUFBLE1BQ0Y7QUFFQSxVQUFJLEtBQUssVUFBVSxZQUFZO0FBQzdCLGFBQUssS0FBSyxZQUFZO0FBQ3RCLFlBQUksS0FBSyxLQUFLLFVBQVU7QUFDdEIsZUFBSyxJQUFJO0FBQ1QsZUFBSyxRQUFRO0FBQ2IsZUFBSyxRQUFRO0FBQUEsUUFDZjtBQUFBLE1BQ0YsV0FBVyxLQUFLLFVBQVUsY0FBYztBQUN0QyxhQUFLLFNBQVM7QUFDZCxZQUFJLEtBQUssU0FBUyxHQUFHO0FBRW5CLGNBQUksQ0FBQyxLQUFLLGFBQWE7QUFDckIsaUJBQUssY0FBYztBQUNuQixnQkFBSSxFQUFFLGFBQWEsTUFBTSxDQUFDLEVBQUUsY0FBYztBQUN4QyxvQkFBTSxPQUFPLEtBQUssSUFBSSxFQUFFLFNBQVMsRUFBRTtBQUNuQyxnQkFBRSxXQUFXO0FBQ2IsZ0JBQUUsWUFBWSxLQUFLLElBQUksSUFBSSxFQUFFLFlBQVksRUFBRTtBQUMzQyxrQkFBSSxFQUFFLGdCQUFnQixjQUFjO0FBQ2xDLGtCQUFFLGNBQWM7QUFDaEIsa0JBQUUsa0JBQWtCO0FBQUEsY0FDdEI7QUFDQSxtQkFBSyxLQUFLLE9BQU8sTUFBTTtBQUN2QixtQkFBSyxLQUFLLGtCQUFrQjtBQUFBLGdCQUMxQixNQUFNO0FBQUEsZ0JBQ04sU0FBUyx1QkFBdUIsSUFBSTtBQUFBLGNBQ3RDLENBQUM7QUFDRCxtQkFBSyxVQUFVLFVBQVUsS0FBSyxVQUFVLElBQUksU0FBUyxTQUFTO0FBQUEsWUFDaEUsT0FBTztBQUNMLG9CQUFNLFFBQVEsRUFBRSxnQkFBZ0IsVUFBVSxLQUFLO0FBQy9DLGtCQUFJLFFBQVEsR0FBRztBQUNiLGtCQUFFLFdBQVc7QUFDYixxQkFBSyxLQUFLLE9BQU8sTUFBTTtBQUFBLGNBQ3pCO0FBQ0EsbUJBQUssS0FBSyxrQkFBa0I7QUFBQSxnQkFDMUIsTUFBTTtBQUFBLGdCQUNOLFNBQVMsUUFBUSxJQUNiLDJFQUNBO0FBQUEsY0FDTixDQUFDO0FBQ0QsbUJBQUssVUFBVSxVQUFVLEtBQUssUUFBUSxJQUFJLHVCQUF1QixzQkFBc0IsU0FBUztBQUFBLFlBQ2xHO0FBQUEsVUFDRjtBQUNBLGVBQUssUUFBUTtBQUNiLGVBQUssU0FBUztBQUFBLFFBQ2hCO0FBQUEsTUFDRixXQUFXLEtBQUssVUFBVSxXQUFXO0FBQ25DLGFBQUssS0FBSyxZQUFZO0FBQ3RCLFlBQUksS0FBSyxLQUFLLFNBQVMsSUFBSTtBQUN6QixlQUFLLFNBQVM7QUFDZCxlQUFLLFFBQVE7QUFDYixlQUFLLFdBQVc7QUFDaEIsZUFBSyxLQUFLLGtCQUFrQixFQUFFLE1BQU0sUUFBUSxTQUFTLEdBQUcsQ0FBQztBQUFBLFFBQzNEO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGVBQWUsUUFBZ0IsU0FBc0IsT0FBZSxLQUFtQjtBQUM3RixZQUFNLFNBQVMsS0FBSyxNQUFNLE9BQU8sS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLE1BQU07QUFDNUQsVUFBSSxDQUFDLE9BQVE7QUFDYixpQkFBVyxjQUFjLE9BQU8sV0FBVztBQUN6QyxhQUFLLE1BQU0sTUFBTSxLQUFLO0FBQUEsVUFDcEIsSUFBSSxLQUFLO0FBQUEsVUFDVDtBQUFBLFVBQ0EsTUFBTTtBQUFBLFVBQ047QUFBQSxVQUNBLFVBQVU7QUFBQSxVQUNWLE9BQU8sT0FBTyxLQUFLLElBQUksTUFBTSxLQUFLLE1BQU0sYUFBYSxJQUFJO0FBQUEsVUFDekQ7QUFBQSxVQUNBO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUVRLFlBQVksSUFBa0I7QUFDcEMsWUFBTSxJQUFJLEtBQUs7QUFDZixZQUFNLFlBQTRCLENBQUM7QUFDbkMsaUJBQVcsS0FBSyxFQUFFLE9BQU87QUFDdkIsVUFBRSxZQUFZLEVBQUUsUUFBUTtBQUN4QixZQUFJLEVBQUUsWUFBWSxHQUFHO0FBQ25CLGdCQUFNLE9BQU8sRUFBRSxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxFQUFFLElBQUk7QUFDakQsY0FBSSxNQUFNO0FBQ1Isa0JBQU0sVUFBVSxLQUFLO0FBQ3JCLGlCQUFLLFdBQVcsS0FBSyxJQUFJLEtBQUssS0FBSyxXQUFXLEVBQUUsS0FBSztBQUNyRCxnQkFBSSxVQUFVLE1BQU0sS0FBSyxZQUFZLElBQUk7QUFDdkMsbUJBQUssS0FBSyxlQUFlLEdBQUcsS0FBSyxJQUFJLHVEQUFrRDtBQUN2RixtQkFBSyxLQUFLLE9BQU8sTUFBTTtBQUFBLFlBQ3pCLFdBQVcsRUFBRSxRQUFRLEdBQUc7QUFDdEIsbUJBQUssS0FBSyxlQUFlLGlCQUFpQixLQUFLLElBQUksTUFBTSxLQUFLLE1BQU0sS0FBSyxRQUFRLENBQUMsYUFBYTtBQUFBLFlBQ2pHO0FBRUEsZ0JBQUksRUFBRSxNQUFNLEtBQUssS0FBSyxVQUFVLFNBQVMsR0FBRztBQUMxQyxtQkFBSyxlQUFlLEtBQUssSUFBSSxFQUFFLFNBQVMsRUFBRSxRQUFRLE1BQU0sRUFBRSxNQUFNLENBQUM7QUFBQSxZQUNuRTtBQUFBLFVBQ0Y7QUFDQSxlQUFLLHFCQUFxQjtBQUFBLFFBQzVCLE9BQU87QUFDTCxvQkFBVSxLQUFLLENBQUM7QUFBQSxRQUNsQjtBQUFBLE1BQ0Y7QUFDQSxRQUFFLFFBQVE7QUFBQSxJQUNaO0FBQUEsSUFFUSxpQkFBdUI7QUFDN0IsWUFBTSxJQUFJLEtBQUs7QUFFZixZQUFNLFVBQVUsS0FBSyxFQUFFLGFBQWEsS0FBSyxPQUFPLEVBQUUsZUFBZTtBQUNqRSxZQUFNLFVBQVUsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLE1BQU0sT0FBTyxDQUFDO0FBQ3JELFVBQUksWUFBWSxFQUFFLFVBQVU7QUFDMUIsVUFBRSxXQUFXO0FBQ2IsVUFBRSxZQUFZLEtBQUssT0FBTztBQUMxQixZQUFJLEVBQUUsWUFBWSxTQUFTLEdBQUksR0FBRSxZQUFZLE1BQU07QUFBQSxNQUNyRDtBQUFBLElBQ0Y7QUFBQSxJQUVRLHVCQUE2QjtBQUNuQyxZQUFNLElBQUksS0FBSztBQUNmLFlBQU0sTUFBTSxFQUFFLE9BQU8sT0FBTyxDQUFDLEtBQUssTUFBTSxNQUFNLEVBQUUsVUFBVSxDQUFDLElBQUksRUFBRSxPQUFPO0FBQ3hFLFFBQUUsaUJBQWlCLEtBQUssTUFBTSxHQUFHO0FBQ2pDLFFBQUUsUUFBUSxLQUFLLE1BQU0sRUFBRSxlQUFlLElBQUksRUFBRSxpQkFBaUIsTUFBTSxNQUFNLEVBQUUsWUFBWSxDQUFDO0FBRXhGLFVBQUksRUFBRSxrQkFBa0IsTUFBTSxDQUFDLEVBQUUsY0FBYztBQUM3QyxVQUFFLGVBQWU7QUFDakIsVUFBRSxTQUFTO0FBQ1gsYUFBSyxLQUFLLE9BQU8sTUFBTTtBQUN2QixhQUFLLEtBQUssZ0JBQWdCLEVBQUUsTUFBTTtBQUFBLE1BQ3BDO0FBQUEsSUFDRjtBQUFBLElBRVEsVUFBVSxHQUFXLEdBQVcsTUFBYyxPQUFxQjtBQUN6RSxXQUFLLEtBQUssZ0JBQWdCLEVBQUUsR0FBRyxHQUFHLE1BQU0sTUFBTSxDQUE2QjtBQUFBLElBQzdFO0FBQUEsRUFDRjs7O0FDdmxCTyxNQUFNLGFBQU4sTUFBaUI7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLElBQ0Esc0JBQXdDO0FBQUEsSUFDeEMsdUJBQXVCO0FBQUEsSUFDdkIsa0JBQWtCO0FBQUE7QUFBQSxJQUdsQixlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsU0FBUyxTQUFTLGVBQWUsU0FBUztBQUFBLElBQzFDLFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFFNUMsaUJBQWlCLFNBQVMsZUFBZSxpQkFBaUI7QUFBQSxJQUMxRCxrQkFBa0IsU0FBUyxlQUFlLGtCQUFrQjtBQUFBLElBQzVELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUVsRCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGtCQUFrQixTQUFTLGVBQWUsa0JBQWtCO0FBQUEsSUFDNUQsaUJBQWlCLFNBQVMsZUFBZSxrQkFBa0I7QUFBQSxJQUMzRCxpQkFBaUIsU0FBUyxlQUFlLGtCQUFrQjtBQUFBLElBQzNELGtCQUFrQixTQUFTLGVBQWUsbUJBQW1CO0FBQUEsSUFFN0QsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsSUFDMUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFNBQVMsU0FBUyxlQUFlLFNBQVM7QUFBQSxJQUUxQyxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBRTVDLFdBQWdDLENBQUM7QUFBQSxJQUV6QyxZQUFZLEtBQWtCLE9BQXNCO0FBQ2xELFdBQUssTUFBTTtBQUNYLFdBQUssUUFBUTtBQUNiLFdBQUssV0FBVyxNQUFNLEtBQUssU0FBUyxpQkFBb0MsV0FBVyxDQUFDO0FBQ3BGLFdBQUssV0FBVztBQUNoQixXQUFLLEtBQUssSUFBSSxLQUFLO0FBQUEsSUFDckI7QUFBQSxJQUVRLGFBQW1CO0FBQ3pCLGVBQVMsZUFBZSxXQUFXLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUNwRSxhQUFLLE1BQU0sa0JBQWtCO0FBQzdCLGFBQUssTUFBTSxRQUFRLE9BQU87QUFDMUIsYUFBSyxJQUFJLFVBQVU7QUFBQSxNQUNyQixDQUFDO0FBRUQsZUFBUyxlQUFlLFNBQVMsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ2xFLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxJQUFJLFVBQVU7QUFBQSxNQUNyQixDQUFDO0FBQ0QsZUFBUyxlQUFlLGVBQWUsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3hFLGFBQUssSUFBSSxVQUFVLEtBQUs7QUFBQSxNQUMxQixDQUFDO0FBRUQsZUFBUyxlQUFlLFVBQVUsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ25FLGFBQUssTUFBTSxRQUFRLE9BQU87QUFDMUIsYUFBSyxVQUFVLFVBQVUsT0FBTyxNQUFNO0FBQUEsTUFDeEMsQ0FBQztBQUNELGVBQVMsZUFBZSxnQkFBZ0IsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3pFLGFBQUssTUFBTSxRQUFRLE9BQU87QUFDMUIsYUFBSyxVQUFVLFVBQVUsT0FBTyxNQUFNO0FBQUEsTUFDeEMsQ0FBQztBQUVELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsY0FBTSxRQUFRLEtBQUssTUFBTSxXQUFXO0FBQ3BDLGFBQUssUUFBUSxjQUFjLFFBQVEsVUFBVTtBQUFBLE1BQy9DLENBQUM7QUFFRCxlQUFTLGVBQWUsY0FBYyxFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDdkUsYUFBSyxNQUFNLFFBQVEsT0FBTztBQUMxQixhQUFLLFNBQVMsVUFBVSxPQUFPLE1BQU07QUFDckMsYUFBSyxJQUFJLE1BQU0sU0FBUztBQUN4QixhQUFLLElBQUksS0FBSyxnQkFBZ0IsU0FBUztBQUFBLE1BQ3pDLENBQUM7QUFDRCxlQUFTLGVBQWUsYUFBYSxFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDdEUsYUFBSyxNQUFNLFFBQVEsT0FBTztBQUMxQixhQUFLLFNBQVMsVUFBVSxPQUFPLE1BQU07QUFDckMsYUFBSyxJQUFJLE1BQU0sSUFBSTtBQUFBLE1BQ3JCLENBQUM7QUFFRCxpQkFBVyxRQUFRLEtBQUssVUFBVTtBQUNoQyxhQUFLLGlCQUFpQixTQUFTLE1BQU07QUFDbkMsZUFBSyxNQUFNLGtCQUFrQjtBQUM3QixnQkFBTSxLQUFLLEtBQUssUUFBUTtBQUN4QixlQUFLLElBQUksY0FBYyxFQUFFO0FBQUEsUUFDM0IsQ0FBQztBQUFBLE1BQ0g7QUFFQSxXQUFLLElBQUksR0FBRyxlQUFlLENBQUMsTUFBcUIsS0FBSyxLQUFLLENBQUMsQ0FBQztBQUM3RCxXQUFLLElBQUksR0FBRyxnQkFBZ0IsQ0FBQyxXQUFtQjtBQUM5QyxZQUFJLFdBQVcsV0FBVztBQUN4QixlQUFLLFNBQVMsY0FBYztBQUM1QixnQkFBTSxJQUFJLEtBQUssSUFBSTtBQUNuQixlQUFLLFFBQVEsWUFDWCxpRUFBaUUsRUFBRSxJQUFJLG1FQUNwQixFQUFFLFFBQVEscUJBQ2xELEVBQUUsWUFBWSw2QkFBNkIsRUFBRSxjQUFjO0FBQ3hFLGVBQUssU0FBUyxVQUFVLElBQUksTUFBTTtBQUFBLFFBQ3BDLE9BQU87QUFDTCxlQUFLLFNBQVMsVUFBVSxPQUFPLE1BQU07QUFBQSxRQUN2QztBQUNBLGFBQUssS0FBSyxLQUFLLElBQUksS0FBSztBQUFBLE1BQzFCLENBQUM7QUFFRCxXQUFLLElBQUksR0FBRyxrQkFBa0IsQ0FBQyxPQUEwQztBQUN2RSxZQUFJLEdBQUcsU0FBUyxVQUFVLENBQUMsR0FBRyxTQUFTO0FBQ3JDLGVBQUssZ0JBQWdCLFVBQVUsT0FBTyxNQUFNO0FBQUEsUUFDOUMsT0FBTztBQUNMLGVBQUssZ0JBQWdCLGNBQWMsR0FBRztBQUN0QyxlQUFLLGdCQUFnQixVQUFVLElBQUksTUFBTTtBQUFBLFFBQzNDO0FBQUEsTUFDRixDQUFDO0FBRUQsV0FBSyxJQUFJLEdBQUcsZUFBZSxDQUFDLFFBQWdCO0FBQzFDLGFBQUssV0FBVyxjQUFjO0FBQzlCLGFBQUssV0FBVyxVQUFVLElBQUksTUFBTTtBQUNwQyxhQUFLLGtCQUFrQjtBQUFBLE1BQ3pCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFTyxLQUFLLElBQWtCO0FBQzVCLFVBQUksS0FBSyxrQkFBa0IsR0FBRztBQUM1QixhQUFLLG1CQUFtQjtBQUN4QixZQUFJLEtBQUssbUJBQW1CLEdBQUc7QUFDN0IsZUFBSyxXQUFXLFVBQVUsT0FBTyxNQUFNO0FBQUEsUUFDekM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRU8sS0FBSyxHQUF3QjtBQUNsQyxZQUFNLFVBQVUsRUFBRSxXQUFXLGFBQWEsRUFBRSxXQUFXO0FBQ3ZELFdBQUssYUFBYSxVQUFVLE9BQU8sVUFBVSxFQUFFLFdBQVcsT0FBTztBQUNqRSxXQUFLLE9BQU8sVUFBVSxPQUFPLFdBQVcsT0FBTztBQUMvQyxXQUFLLFVBQVUsVUFBVSxPQUFPLFdBQVcsT0FBTztBQUNsRCxXQUFLLFNBQVMsVUFBVSxPQUFPLFFBQVEsRUFBRSxXQUFXLE9BQU87QUFFM0QsV0FBSyxXQUFXLGNBQWMsR0FBRyxFQUFFLE9BQU87QUFDMUMsV0FBSyxZQUFZLGNBQWMsR0FBRyxFQUFFLFFBQVE7QUFDNUMsV0FBSyxZQUFZLFVBQVUsT0FBTyxZQUFZLEVBQUUsWUFBWSxFQUFFO0FBRTlELFdBQUssWUFBWSxjQUFjLEdBQUcsRUFBRSxLQUFLLE1BQU0sRUFBRSxLQUFLLE1BQU0sRUFBRSxHQUFHO0FBQ2pFLFdBQUssWUFBWSxVQUFVLE9BQU8sUUFBUSxFQUFFLFFBQVEsS0FBSyxFQUFFLFFBQVEsS0FBSyxFQUFFLE1BQU0sQ0FBQztBQUVqRixZQUFNLFlBQVksRUFBRSxjQUNoQixHQUFHLEVBQUUsZ0JBQWdCLFVBQVUsVUFBVSxTQUFTLEtBQUssRUFBRSxlQUFlLE1BQ3hFO0FBQ0osV0FBSyxRQUFRLGNBQWMsR0FBRyxFQUFFLEtBQUssTUFBTSxTQUFTO0FBRXBELFdBQUssWUFBWSxjQUFjLEdBQUcsRUFBRSxjQUFjO0FBQ2xELFdBQUssYUFBYSxjQUFjLEdBQUcsS0FBSyxNQUFNLEVBQUUsU0FBUyxDQUFDO0FBQzFELFdBQUssYUFBYSxVQUFVLE9BQU8sUUFBUSxFQUFFLGFBQWEsRUFBRTtBQUU1RCxZQUFNLE9BQU8sT0FBTyxLQUFLLE9BQU8sRUFBRSxPQUFPLEtBQUssRUFBRTtBQUNoRCxZQUFNLE1BQU8sRUFBRSxPQUFPLEtBQUssS0FBTTtBQUNqQyxXQUFLLFFBQVEsY0FBYyxHQUFHLElBQUksT0FBTyxFQUFFO0FBRzNDLFVBQUksRUFBRSxTQUFTO0FBQ2IsYUFBSyxRQUFRLGNBQWMsY0FBYyxFQUFFLFFBQVE7QUFDbkQsYUFBSyxPQUFPLGNBQWMsR0FBRyxFQUFFLFdBQVcsUUFBUSxDQUFDLENBQUM7QUFDcEQsYUFBSyxTQUFTLGNBQWMsR0FBRyxFQUFFLFlBQVksS0FBSyxFQUFFLGlCQUFpQjtBQUNyRSxhQUFLLE9BQU8sY0FBYyxHQUFHLEVBQUUsY0FBYztBQUFBLE1BQy9DO0FBR0EsWUFBTSxrQkFBa0I7QUFBQSxRQUN0QjtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFDQSxVQUFJLFdBQVcsRUFBRSxlQUFlLGdCQUFnQixRQUFRO0FBQ3RELGFBQUssZUFBZSxjQUFjLGdCQUFnQixFQUFFLFlBQVk7QUFDaEUsYUFBSyxlQUFlLFVBQVUsSUFBSSxNQUFNO0FBQUEsTUFDMUMsT0FBTztBQUNMLGFBQUssZUFBZSxVQUFVLE9BQU8sTUFBTTtBQUFBLE1BQzdDO0FBR0EsWUFBTSxXQUFXLEVBQUUsT0FBTztBQUMxQixpQkFBVyxRQUFRLEtBQUssVUFBVTtBQUNoQyxhQUFLLFVBQVUsT0FBTyxXQUFXLEtBQUssUUFBUSxZQUFZLFFBQVE7QUFBQSxNQUNwRTtBQUdBLFlBQU0sVUFBVSxhQUFhO0FBQzdCLFdBQUssZUFBZSxVQUFVLE9BQU8sUUFBUSxPQUFPO0FBQ3BELFVBQUksU0FBUztBQUNYLGFBQUssZUFBZSxNQUFNLFFBQVEsR0FBRyxLQUFLLE1BQU0sRUFBRSxVQUFVLFNBQVMsR0FBRyxDQUFDO0FBQ3pFLGFBQUssZ0JBQWdCLGNBQWMsRUFBRSxVQUFVLFVBQzNDLEVBQUUsVUFBVSxVQUFVLFFBQVEsRUFBRSxVQUFVLFVBQVUsT0FDbEQsYUFDQSxlQUNGLEVBQUUsY0FDRixhQUNBO0FBQUEsTUFDTjtBQUdBLFlBQU0sTUFBTTtBQUFBLFFBQ1Y7QUFBQSxRQUNBLEVBQUUsU0FBUztBQUFBLFFBQ1gsRUFBRSxTQUFTO0FBQUEsUUFDWCxFQUFFLFNBQVM7QUFBQSxRQUNYLEVBQUUsT0FBTztBQUFBLFFBQ1QsRUFBRSxlQUFlO0FBQUEsUUFDakIsRUFBRTtBQUFBLFFBQ0YsRUFBRSxXQUFXO0FBQUEsUUFDYixFQUFFO0FBQUEsUUFDRixFQUFFLFNBQVM7QUFBQSxRQUNYLEVBQUUsU0FBUztBQUFBLFFBQ1gsRUFBRSxTQUFTO0FBQUEsUUFDWCxFQUFFLFdBQVc7QUFBQSxRQUNiLEVBQUUsV0FBVztBQUFBLFFBQ2IsRUFBRSxXQUFXO0FBQUEsUUFDYixFQUFFLFdBQVc7QUFBQSxNQUNmLEVBQUUsS0FBSyxHQUFHO0FBRVYsVUFBSSxhQUFhLEtBQUssdUJBQXVCLFFBQVEsS0FBSyxzQkFBc0I7QUFDOUUsYUFBSyxzQkFBc0I7QUFDM0IsYUFBSyx1QkFBdUI7QUFDNUIsYUFBSyxzQkFBc0IsR0FBRyxRQUFRO0FBQUEsTUFDeEM7QUFBQSxJQUNGO0FBQUEsSUFFUSxzQkFBc0IsR0FBa0IsV0FBNEI7QUFDMUUsWUFBTSxNQUFNLFNBQVMsS0FBSyxDQUFDLE9BQU8sR0FBRyxPQUFPLFNBQVM7QUFDckQsV0FBSyxZQUFZLGNBQWMsSUFBSTtBQUNuQyxXQUFLLFlBQVksY0FBYyxJQUFJO0FBQ25DLFdBQUssZ0JBQWdCLFlBQVk7QUFFakMsWUFBTSxTQUFTLENBQ2IsT0FDQSxLQUNBLFVBQ0EsWUFDc0I7QUFDdEIsY0FBTSxJQUFJLFNBQVMsY0FBYyxRQUFRO0FBQ3pDLFVBQUUsWUFBWSxlQUFlLEdBQUcsR0FBRyxLQUFLO0FBQ3hDLFVBQUUsY0FBYztBQUNoQixVQUFFLFdBQVc7QUFDYixVQUFFLGlCQUFpQixTQUFTLE1BQU07QUFDaEMsZUFBSyxNQUFNLGtCQUFrQjtBQUM3QixrQkFBUTtBQUFBLFFBQ1YsQ0FBQztBQUNELGFBQUssZ0JBQWdCLFlBQVksQ0FBQztBQUNsQyxlQUFPO0FBQUEsTUFDVDtBQUVBLFVBQUksY0FBYyxXQUFXO0FBQzNCLGNBQU0sV0FBVyxLQUFLLEVBQUUsU0FBUyxjQUFjO0FBQy9DO0FBQUEsVUFBTyxtQ0FBbUMsUUFBUTtBQUFBLFVBQUs7QUFBQSxVQUFXLEVBQUUsUUFBUTtBQUFBLFVBQUcsTUFDN0UsS0FBSyxJQUFJLFVBQVU7QUFBQSxRQUNyQjtBQUNBLGNBQU0sS0FBSyxFQUFFLFNBQVM7QUFDdEIsWUFBSSxLQUFLLGNBQWMsWUFBWSxRQUFRO0FBQ3pDLGdCQUFNLE9BQU8sY0FBYyxZQUFZLEVBQUU7QUFDekM7QUFBQSxZQUFPLHdCQUF3QixLQUFLLENBQUMsS0FBSyxJQUFJO0FBQUEsWUFBUztBQUFBLFlBQVEsRUFBRSxVQUFVO0FBQUEsWUFBTSxNQUMvRSxLQUFLLElBQUksV0FBVyxhQUFhO0FBQUEsVUFDbkM7QUFBQSxRQUNGO0FBQUEsTUFDRixXQUFXLGNBQWMsYUFBYTtBQUNwQztBQUFBLFVBQ0U7QUFBQSxVQUNBLEVBQUUsb0JBQW9CLFVBQVUsV0FBVztBQUFBLFVBQzNDO0FBQUEsVUFDQSxNQUFNLEtBQUssSUFBSSxXQUFXLE9BQU87QUFBQSxRQUNuQztBQUNBO0FBQUEsVUFDRTtBQUFBLFVBQ0EsRUFBRSxvQkFBb0IsZUFBZSxXQUFXO0FBQUEsVUFDaEQ7QUFBQSxVQUNBLE1BQU0sS0FBSyxJQUFJLFdBQVcsWUFBWTtBQUFBLFFBQ3hDO0FBQ0E7QUFBQSxVQUNFLFFBQVEsRUFBRSxvQkFBb0IsVUFBVSxVQUFVLFlBQVk7QUFBQSxVQUM5RDtBQUFBLFVBQ0EsRUFBRSxRQUFRO0FBQUEsVUFDVixNQUFNLEtBQUssSUFBSSxVQUFVLEVBQUUsZUFBZTtBQUFBLFFBQzVDO0FBQ0EsY0FBTSxLQUFLLEVBQUUsU0FBUztBQUN0QixZQUFJLEtBQUssY0FBYyxPQUFPLFFBQVE7QUFDcEMsZ0JBQU0sT0FBTyxjQUFjLE9BQU8sRUFBRTtBQUNwQztBQUFBLFlBQU8sb0JBQW9CLEtBQUssQ0FBQyxLQUFLLElBQUk7QUFBQSxZQUFTO0FBQUEsWUFBUSxFQUFFLFVBQVU7QUFBQSxZQUFNLE1BQzNFLEtBQUssSUFBSSxXQUFXLFFBQVE7QUFBQSxVQUM5QjtBQUFBLFFBQ0Y7QUFBQSxNQUNGLFdBQVcsY0FBYyxTQUFTO0FBQ2hDLGNBQU0sVUFBVSxTQUFTLGNBQWMsUUFBUTtBQUMvQyxnQkFBUSxZQUFZO0FBQ3BCLGdCQUFRLGNBQWM7QUFDdEIsZ0JBQVEsV0FBVyxDQUFDLEVBQUUsZUFBZSxFQUFFLFFBQVEsS0FBSyxFQUFFLE1BQU07QUFDNUQsY0FBTSxZQUFZLENBQUMsTUFBYTtBQUM5QixZQUFFLGVBQWU7QUFDakIsZUFBSyxNQUFNLGtCQUFrQjtBQUM3QixlQUFLLElBQUksZUFBZTtBQUFBLFFBQzFCO0FBQ0EsY0FBTSxVQUFVLENBQUMsTUFBYTtBQUM1QixZQUFFLGVBQWU7QUFDakIsZUFBSyxJQUFJLGlCQUFpQixLQUFLO0FBQUEsUUFDakM7QUFDQSxnQkFBUSxpQkFBaUIsZUFBZSxTQUFTO0FBQ2pELGdCQUFRLGlCQUFpQixhQUFhLE9BQU87QUFDN0MsZ0JBQVEsaUJBQWlCLGdCQUFnQixNQUFNO0FBQzdDLGNBQUksS0FBSyxJQUFJLE1BQU0sVUFBVSxRQUFTLE1BQUssSUFBSSxpQkFBaUIsS0FBSztBQUFBLFFBQ3ZFLENBQUM7QUFDRCxhQUFLLGdCQUFnQixZQUFZLE9BQU87QUFFeEMsY0FBTSxLQUFLLEVBQUUsU0FBUztBQUN0QixZQUFJLEtBQUssY0FBYyxTQUFTLFFBQVE7QUFDdEMsZ0JBQU0sT0FBTyxjQUFjLFNBQVMsRUFBRTtBQUN0QztBQUFBLFlBQU8sd0JBQXdCLEtBQUssQ0FBQyxLQUFLLElBQUk7QUFBQSxZQUFTO0FBQUEsWUFBUSxFQUFFLFVBQVU7QUFBQSxZQUFNLE1BQy9FLEtBQUssSUFBSSxXQUFXLFVBQVU7QUFBQSxVQUNoQztBQUFBLFFBQ0Y7QUFBQSxNQUNGLFdBQVcsY0FBYyxZQUFZO0FBQ25DLGNBQU0sT0FBTyxFQUFFLFdBQVcsV0FBVztBQUNyQyxRQUFDLENBQUMsU0FBUyxTQUFTLEtBQUssRUFBWSxRQUFRLENBQUMsUUFBUTtBQUNwRCxnQkFBTSxRQUFRLGNBQWMsR0FBRztBQUMvQjtBQUFBLFlBQ0UsT0FDSSxjQUFjLEVBQUUsV0FBVyxNQUFNLFFBQ2pDLFNBQVMsTUFBTSxLQUFLLEtBQUssTUFBTSxJQUFJLFlBQVksTUFBTSxNQUFNO0FBQUEsWUFDL0Q7QUFBQSxZQUNBLFFBQVEsRUFBRSxVQUFVLE1BQU07QUFBQSxZQUMxQixNQUFNLEtBQUssSUFBSSxtQkFBbUIsR0FBRztBQUFBLFVBQ3ZDO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSCxXQUFXLGNBQWMsVUFBVTtBQUNqQyxjQUFNLFlBQVksRUFBRSxnQkFBZ0I7QUFDcEM7QUFBQSxVQUNFLFlBQVksK0NBQStDO0FBQUEsVUFDM0Q7QUFBQSxVQUNBLEVBQUUsYUFBYSxLQUFNLENBQUMsYUFBYSxFQUFFLFVBQVU7QUFBQSxVQUMvQyxNQUFNLEtBQUssSUFBSSxXQUFXO0FBQUEsUUFDNUI7QUFDQTtBQUFBLFVBQ0UsRUFBRSxlQUFlLGtDQUFrQztBQUFBLFVBQ25ELEVBQUUsZUFBZSxTQUFTO0FBQUEsVUFDMUI7QUFBQSxVQUNBLE1BQU0sS0FBSyxJQUFJLGlCQUFpQjtBQUFBLFFBQ2xDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QVRuV0EsV0FBUywrQkFBK0IsTUFBeUI7QUFDL0QsVUFBTSxRQUFTLEtBQUssVUFBbUY7QUFDdkcsVUFBTSxZQUFZLE9BQU8sVUFBVSxxQkFBcUI7QUFDeEQsVUFBTSxXQUFXLE9BQU8sVUFBVSxvQkFBb0I7QUFldEQsUUFBSSxDQUFDLGFBQWEsQ0FBQyxZQUFZLFNBQVMsaUJBQWtCO0FBQzFELGFBQVMsbUJBQW1CO0FBQzVCLFVBQU0sVUFBVSxTQUFTO0FBQ3pCLGFBQVMsTUFBTSxTQUFVLEtBQUssSUFBSSxJQUFJO0FBQ3BDLGNBQVEsS0FBSyxNQUFNLEtBQUssSUFBSSxFQUFFO0FBQzlCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxRQUFRLEdBQUcsUUFBUTtBQUN6QixZQUFNLFdBQ0osQ0FBQyxHQUFHLGFBQ0osT0FBTyxVQUFVLGVBQUFDLFFBQU8sU0FBUyxTQUFTLFVBQzFDLE9BQU8sVUFBVSxlQUFBQSxRQUFPLFNBQVMsU0FBUyxVQUMxQyxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU87QUFDWCxVQUFJLFVBQVUsZ0JBQWdCO0FBQzVCLGtCQUFVLGVBQWUsWUFBWSxDQUFDO0FBQUEsTUFDeEM7QUFDQSxVQUFJLFlBQVksS0FBSyxVQUFVO0FBQzdCLGNBQU0sSUFBSSxLQUFLLFNBQVM7QUFDeEIsVUFBRSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7QUFDZCxVQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUNkLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQ2QsVUFBRSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7QUFBQSxNQUNoQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsaUJBQWUsT0FBc0I7QUFDbkMsUUFBSSxTQUFTLE9BQU8sT0FBTztBQUN6QixZQUFNLFNBQVMsTUFBTTtBQUFBLElBQ3ZCO0FBRUEsVUFBTSxRQUFRLElBQUksY0FBYztBQUNoQyxTQUFLLE1BQU0sUUFBUTtBQUVuQixVQUFNLE1BQU0sSUFBSSxZQUFZO0FBQzVCLFFBQUksR0FBRyxPQUFPLENBQUMsUUFBeUY7QUFDdEcsWUFBTSxRQUFRLEdBQUc7QUFBQSxJQUNuQixDQUFDO0FBRUQsVUFBTSxLQUFLLElBQUksV0FBVyxLQUFLLEtBQUs7QUFDcEMsVUFBTSxZQUFZLFNBQVMsZUFBZSxtQkFBbUI7QUFDN0QsVUFBTSxjQUFjLElBQUksa0JBQWtCLFNBQVM7QUFFbkQsVUFBTSxPQUFPLElBQUksZUFBQUEsUUFBTyxLQUFLO0FBQUEsTUFDM0IsTUFBTSxlQUFBQSxRQUFPO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixPQUFPLE9BQU87QUFBQSxNQUNkLFFBQVEsT0FBTztBQUFBLE1BQ2YsaUJBQWlCO0FBQUEsTUFDakIsT0FBTztBQUFBLFFBQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxRQUNuQixPQUFPO0FBQUEsUUFDUCxRQUFRO0FBQUEsTUFDVjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxXQUFXO0FBQUEsUUFDVCxVQUFVLENBQUMsTUFBTTtBQUNmLHlDQUErQixDQUFDO0FBQ2hDLFlBQUUsUUFBUSxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUNwRCxjQUFFLGVBQWU7QUFBQSxVQUNuQixDQUFDO0FBQUEsUUFDSDtBQUFBLE1BQ0Y7QUFBQSxNQUNBLE9BQU8sQ0FBQyxJQUFJLGNBQWMsS0FBSyxLQUFLLENBQUM7QUFBQSxJQUN2QyxDQUFDO0FBRUQsU0FBSyxPQUFPLEdBQUcsaUJBQWlCLE1BQU07QUFDcEMsWUFBTSxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQ3BELFVBQUksVUFBVTtBQUNaLGlCQUFTLFdBQVc7QUFDcEIsaUJBQVMsY0FBYztBQUFBLE1BQ3pCO0FBQUEsSUFDRixDQUFDO0FBR0QsUUFBSSxXQUFXLFlBQVksSUFBSTtBQUMvQixVQUFNLGNBQWMsQ0FBQyxRQUFnQjtBQUNuQyxZQUFNLEtBQUssS0FBSyxLQUFLLE1BQU0sWUFBWSxLQUFNLEdBQUc7QUFDaEQsaUJBQVc7QUFDWCxTQUFHLEtBQUssRUFBRTtBQUNWLFVBQUksSUFBSSxNQUFNLFNBQVM7QUFDckIsb0JBQVksT0FBTyxJQUFJLE9BQU8sRUFBRTtBQUFBLE1BQ2xDO0FBQ0EsNEJBQXNCLFdBQVc7QUFBQSxJQUNuQztBQUNBLDBCQUFzQixXQUFXO0FBR2pDLFVBQU0sYUFBYTtBQUFBLE1BQ2pCLElBQUksU0FBUztBQUNYLGVBQU8sSUFBSSxNQUFNO0FBQUEsTUFDbkI7QUFBQSxNQUNBLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSSxNQUFNO0FBQUEsTUFDbkI7QUFBQSxNQUNBLElBQUksUUFBUTtBQUNWLGVBQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLE1BQU0sSUFBSSxNQUFNLFNBQVMsQ0FBQztBQUFBLE1BQzFEO0FBQUEsTUFDQSxJQUFJLFNBQVM7QUFDWCxlQUFPLEVBQUUsR0FBRyxLQUFLLE1BQU0sSUFBSSxNQUFNLE9BQU8sQ0FBQyxHQUFHLFNBQVMsSUFBSSxNQUFNLE9BQU8sY0FBYztBQUFBLE1BQ3RGO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPLElBQUksTUFBTTtBQUFBLE1BQ25CO0FBQUEsTUFDQSxJQUFJLFdBQVc7QUFDYixlQUFPLElBQUksTUFBTTtBQUFBLE1BQ25CO0FBQUEsTUFDQSxJQUFJLGlCQUFpQjtBQUNuQixlQUFPLElBQUksTUFBTTtBQUFBLE1BQ25CO0FBQUEsTUFDQSxJQUFJLGVBQWU7QUFDakIsZUFBTyxJQUFJLE1BQU07QUFBQSxNQUNuQjtBQUFBLE1BQ0EsSUFBSSxZQUFZO0FBQ2QsZUFBTyxLQUFLLE1BQU0sSUFBSSxNQUFNLFNBQVM7QUFBQSxNQUN2QztBQUFBLElBQ0Y7QUFFQSxXQUFPLE9BQU87QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFBQSxRQUNiO0FBQ0EsWUFBSSxJQUFJLE1BQU0sU0FBUztBQUNyQixzQkFBWSxPQUFPLElBQUksT0FBTyxPQUFPO0FBQUEsUUFDdkM7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxVQUFVLElBQUk7QUFBQSxNQUNwQjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksVUFBVSxLQUFLO0FBQUEsTUFDckI7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVU7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsVUFBVSxNQUFnQjtBQUN4QixZQUFJLFVBQVUsSUFBSTtBQUNsQixZQUFJLElBQUksTUFBTSxTQUFTO0FBQ3JCLHNCQUFZLE9BQU8sSUFBSSxPQUFPLEtBQUs7QUFBQSxRQUNyQztBQUFBLE1BQ0Y7QUFBQSxNQUNBLFNBQVMsUUFBZ0IsS0FBYztBQUNyQyxZQUFJLFdBQVcsVUFBVSxJQUFLLEtBQUksY0FBYyxHQUFnQjtBQUFBLGlCQUN2RCxXQUFXLE9BQVEsS0FBSSxVQUFVO0FBQUEsaUJBQ2pDLFdBQVcsVUFBVyxLQUFJLFVBQVcsT0FBdUIsWUFBWTtBQUFBLGlCQUN4RSxXQUFXLFFBQVMsS0FBSSxpQkFBaUIsSUFBSTtBQUFBLGlCQUM3QyxXQUFXLGNBQWMsSUFBSyxLQUFJLG1CQUFtQixHQUFpQjtBQUFBLGlCQUN0RSxXQUFXLE1BQU8sS0FBSSxXQUFXO0FBQUEsaUJBQ2pDLFdBQVcsT0FBUSxLQUFJLGlCQUFpQjtBQUFBLE1BQ25EO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
