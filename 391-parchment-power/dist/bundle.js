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

  // ../tmp/pf-build-phaser-shim-VVujXd/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-VVujXd/phaser-global-shim.cjs"(exports, module) {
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
  var TRACKS = {
    bgm: "assets/audio/salon_harpsichord.mp3",
    parchment: "assets/audio/sfx_parchment.wav",
    brass_snap: "assets/audio/sfx_brass_snap.wav",
    remove: "assets/audio/sfx_remove.wav",
    quill: "assets/audio/sfx_quill.wav",
    crisis_bell: "assets/audio/sfx_crisis_bell.wav",
    gavel: "assets/audio/sfx_gavel.wav",
    collapse: "assets/audio/sfx_collapse.wav"
  };
  var SalonAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "parchment_and_power_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.manager.load(TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(name, opts) {
      this.manager.unlock();
      this.manager.playSfx(name, {
        volume: opts?.volume ?? 0.8,
        jitter: opts?.jitter ?? 0.05
      });
    }
    toggleMute() {
      this.manager.unlock();
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/data.ts
  var MODULES = [
    {
      id: "rights",
      name: "Natural Rights Charter",
      shortName: "Natural Rights",
      philosopher: "John Locke",
      domain: "civic",
      preferredSlots: ["civic_left", "core", "contract"],
      spriteKey: "mod_rights",
      spritePath: "assets/sprites/mod_rights.png",
      color: 2321230,
      hexColor: "#236b4e",
      tooltip: "Protects citizen life, liberty & property; resists Unfair Arrest and anchors civic consent.",
      roleSummary: "+Liberty, checks Executive overreach"
    },
    {
      id: "separation",
      name: "Three-Branch Separation",
      shortName: "3-Branch Split",
      philosopher: "Montesquieu",
      domain: "keystone",
      preferredSlots: ["core"],
      spriteKey: "mod_separation",
      spritePath: "assets/sprites/mod_separation.png",
      color: 12949048,
      hexColor: "#c59638",
      tooltip: "Divides state authority across branches; caps runaway power and counters Emergency Decrees.",
      roleSummary: "Balances all 3 branches, caps Tyranny"
    },
    {
      id: "courts",
      name: "Independent Courts",
      shortName: "Indep. Courts",
      philosopher: "Judicial Check",
      domain: "judicial",
      preferredSlots: ["jud", "core"],
      spriteKey: "mod_courts",
      spritePath: "assets/sprites/mod_courts.png",
      color: 2775702,
      hexColor: "#2a5a96",
      tooltip: "Adjudicates disputes and checks Executive Veto; essential against Corrupt Ministers & Unfair Arrest.",
      roleSummary: "+Judiciary, checks Executive & Veto"
    },
    {
      id: "legislature",
      name: "Elected Legislature",
      shortName: "Legislature",
      philosopher: "Representative",
      domain: "legislative",
      preferredSlots: ["leg"],
      spriteKey: "mod_legislature",
      spritePath: "assets/sprites/mod_legislature.png",
      color: 2843773,
      hexColor: "#2b647d",
      tooltip: "Balances taxation and lawmaking; checks Executive Veto and resolves Tax Shocks.",
      roleSummary: "+Legislature, checks Executive & Tax"
    },
    {
      id: "veto",
      name: "Executive Veto",
      shortName: "Exec. Veto",
      philosopher: "Executive Check",
      domain: "executive",
      preferredSlots: ["exec"],
      spriteKey: "mod_veto",
      spritePath: "assets/sprites/mod_veto.png",
      color: 11021348,
      hexColor: "#a82c24",
      tooltip: "Checks hasty bills\u2014but if unchecked by Courts & Legislature, fuels Absolute Tyranny!",
      roleSummary: "+Executive (Tyranny risk if unchecked!)"
    },
    {
      id: "press",
      name: "Free Press",
      shortName: "Free Press",
      philosopher: "Voltaire",
      domain: "civic",
      preferredSlots: ["civic_right"],
      spriteKey: "mod_press",
      spritePath: "assets/sprites/mod_press.png",
      color: 12088100,
      hexColor: "#b87324",
      tooltip: "Exposes ministerial corruption and strengthens public accountability across every branch.",
      roleSummary: "+Liberty, exposes Corrupt Ministers"
    },
    {
      id: "general_will",
      name: "General Will Assembly",
      shortName: "General Will",
      philosopher: "J.-J. Rousseau",
      domain: "civic",
      preferredSlots: ["contract", "civic_left", "leg"],
      spriteKey: "mod_general_will",
      spritePath: "assets/sprites/mod_general_will.png",
      color: 2914923,
      hexColor: "#2c7a6b",
      tooltip: "Aligns laws with civic consent; boosts Stability when paired with Natural Rights & resolves Tax Shocks.",
      roleSummary: "+Liberty & Leg., synergy with Rights"
    }
  ];
  var MODULE_BY_ID = Object.fromEntries(
    MODULES.map((m) => [m.id, m])
  );
  var SLOTS = [
    { id: "exec", label: "Executive Seat", domain: "executive", nx: 0.5, ny: 0.14, accentColor: 11021348 },
    { id: "leg", label: "Legislative Hall", domain: "legislative", nx: 0.22, ny: 0.4, accentColor: 2314114 },
    { id: "core", label: "Constitutional Keystone", domain: "keystone", nx: 0.5, ny: 0.44, accentColor: 12949048 },
    { id: "jud", label: "Judicial Bench", domain: "judicial", nx: 0.78, ny: 0.4, accentColor: 2775702 },
    { id: "civic_left", label: "Charter of Rights", domain: "civic", nx: 0.25, ny: 0.74, accentColor: 2321230 },
    { id: "contract", label: "Social Contract", domain: "civic", nx: 0.5, ny: 0.78, accentColor: 2914923 },
    { id: "civic_right", label: "Public Forum", domain: "civic", nx: 0.75, ny: 0.74, accentColor: 12088100 }
  ];
  var SLOT_BY_ID = Object.fromEntries(
    SLOTS.map((s) => [s.id, s])
  );
  var CONDUITS = [
    // Executive flows outward (can become tyranny if unchecked)
    { from: "exec", to: "leg", kind: "executive" },
    { from: "exec", to: "jud", kind: "executive" },
    { from: "exec", to: "core", kind: "keystone" },
    // Branch checks back to Executive & across the Keystone
    { from: "leg", to: "core", kind: "check" },
    { from: "jud", to: "core", kind: "check" },
    { from: "leg", to: "jud", kind: "check" },
    // Civic foundation & Press accountability
    { from: "civic_left", to: "leg", kind: "civic" },
    { from: "civic_left", to: "contract", kind: "civic" },
    { from: "contract", to: "core", kind: "keystone" },
    { from: "civic_right", to: "jud", kind: "civic" },
    { from: "civic_right", to: "contract", kind: "civic" }
  ];
  var CRISES = [
    {
      id: "corrupt_minister",
      title: "Crisis I: The Corrupt Minister",
      summary: "A treasury minister siphons royal funds and intimidates auditors.",
      requiredModules: ["press", "courts"],
      passHeadline: "Corruption Exposed & Tried!",
      passDesc: "Voltaire\u2019s Free Press published the secret ledgers and Independent Courts indicted the minister.",
      failHeadline: "Scandal Unchecked!",
      failDesc: "Without both Free Press and Independent Courts, ministerial corruption fuels Executive overreach.",
      failDelta: { executive: 22, legislature: -8, judiciary: -10, liberty: -22 },
      passDelta: { executive: -4, legislature: 4, judiciary: 6, liberty: 8 },
      sourceSlot: "exec",
      targetSlots: ["civic_right", "jud", "core"]
    },
    {
      id: "unfair_arrest",
      title: "Crisis II: Unfair Arrest",
      summary: "Salon writers are seized at midnight by sealed warrant without trial.",
      requiredModules: ["rights", "courts"],
      passHeadline: "Natural Rights Upheld!",
      passDesc: "Locke\u2019s Natural Rights Charter and Independent Courts voided the arbitrary detention.",
      failHeadline: "Arbitrary Detention!",
      failDesc: "Without Natural Rights and Independent Courts, citizens lose legal protection against the crown.",
      failDelta: { executive: 24, legislature: -6, judiciary: -12, liberty: -26 },
      passDelta: { executive: -4, legislature: 3, judiciary: 6, liberty: 10 },
      sourceSlot: "exec",
      targetSlots: ["civic_left", "jud", "contract"]
    },
    {
      id: "tax_shock",
      title: "Crisis III: The Tax Shock",
      summary: "An emergency levy without consent sparks bread riots across the provinces.",
      requiredModules: ["legislature", "general_will"],
      passHeadline: "Fiscal Accord Reached!",
      passDesc: "The Elected Legislature and Rousseau\u2019s General Will Assembly negotiated fair public taxation.",
      failHeadline: "Tax Revolt!",
      failDesc: "Without an Elected Legislature and General Will consent, public stability fractures.",
      failDelta: { executive: 16, legislature: -14, judiciary: -4, liberty: -26 },
      passDelta: { executive: -2, legislature: 8, judiciary: 2, liberty: 10 },
      sourceSlot: "leg",
      targetSlots: ["contract", "civic_left", "core"]
    },
    {
      id: "emergency_decree",
      title: "Crisis IV: Emergency Decree",
      summary: "During a succession crisis, a regent moves to dissolve parliament and rule alone.",
      requiredModules: ["separation", "veto"],
      passHeadline: "Constitutional Balance Holds!",
      passDesc: "Montesquieu\u2019s Three-Branch Separation contained the Executive Veto and blocked absolute rule.",
      failHeadline: "Executive Seizure!",
      failDesc: "Without Three-Branch Separation checking Executive authority, the state lurches toward Tyranny!",
      failDelta: { executive: 30, legislature: -14, judiciary: -12, liberty: -20 },
      passDelta: { executive: -6, legislature: 6, judiciary: 6, liberty: 10 },
      sourceSlot: "exec",
      targetSlots: ["core", "leg", "jud"]
    }
  ];
  var AMENDMENTS = [
    {
      id: "debate",
      title: "Debate Clauses",
      tactic: "Legislative Bargaining",
      description: "Convene floor debates to codify statutory checks on executive authority and restore parliamentary voice.",
      effectText: "Exec -18  |  Leg +12  |  Liberty +10",
      delta: { executive: -18, legislature: 12, judiciary: 4, liberty: 10 }
    },
    {
      id: "decree",
      title: "Issue Decree",
      tactic: "Executive Override",
      description: "Impose emergency order from the throne\u2014stabilizes unrest swiftly, but concentrates Executive power.",
      effectText: "Exec +14  |  Leg -10  |  Liberty +14",
      delta: { executive: 14, legislature: -10, judiciary: -4, liberty: 14 }
    },
    {
      id: "accords",
      title: "Form Accords",
      tactic: "Public Campaign",
      description: "Publish a civic manifesto uniting salons, jurists, and citizens around shared constitutional liberties.",
      effectText: "Exec -12  |  Jud +8  |  Liberty +20",
      delta: { executive: -12, legislature: 4, judiciary: 8, liberty: 20 }
    }
  ];

  // src/scenes/SalonScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var SalonScene = class extends import_phaser.default.Scene {
    sim;
    bus;
    bgImage;
    candleLeft;
    candleRight;
    blueprintGfx;
    flowGfx;
    slotGfx;
    sealSprite;
    slotVisuals = /* @__PURE__ */ new Map();
    pulses = [];
    callouts = [];
    selectedModule = null;
    hoveredSlot = null;
    draggingFromSlot = null;
    dragGhost = null;
    flowTime = 0;
    shakeTimer = 0;
    shakeIntensity = 0;
    paused = false;
    playRect = { x: 0, y: 0, w: 800, h: 450 };
    constructor(deps) {
      super({ key: "SalonScene" });
      this.sim = deps.sim;
      this.bus = deps.bus;
    }
    init(data) {
      if (data?.sim) this.sim = data.sim;
      if (data?.bus) this.bus = data.bus;
      this.slotVisuals.clear();
      this.pulses = [];
      this.callouts = [];
      this.selectedModule = null;
      this.hoveredSlot = null;
      this.draggingFromSlot = null;
      this.dragGhost = null;
      this.flowTime = 0;
      this.shakeTimer = 0;
      this.paused = false;
    }
    preload() {
      this.load.image("salon_desk", "assets/backgrounds/salon_desk.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
      for (const mod of MODULES) {
        this.load.image(mod.spriteKey, mod.spritePath);
      }
    }
    create() {
      this.bgImage = this.add.image(0, 0, "salon_desk").setOrigin(0.5, 0.5).setDepth(0);
      this.candleLeft = this.add.graphics().setDepth(1);
      this.candleRight = this.add.graphics().setDepth(1);
      this.blueprintGfx = this.add.graphics().setDepth(2);
      this.flowGfx = this.add.graphics().setDepth(3);
      this.slotGfx = this.add.graphics().setDepth(4);
      for (const def of SLOTS) {
        const hitZone = this.add.zone(0, 0, 90, 90).setInteractive({ useHandCursor: true }).setDepth(10);
        const labelText = this.add.text(0, 0, def.label, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#3a2414",
          backgroundColor: "rgba(246, 236, 212, 0.86)",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5, 0).setDepth(8);
        const subText = this.add.text(0, 0, "", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "11px",
          color: "#5f432c"
        }).setOrigin(0.5, 0).setDepth(8);
        const sv = {
          def,
          x: 0,
          y: 0,
          radius: 40,
          hitZone,
          labelText,
          subText,
          sprite: null,
          placedId: null
        };
        this.slotVisuals.set(def.id, sv);
        hitZone.on("pointerover", () => {
          this.hoveredSlot = def.id;
          const placed = this.sim.slots[def.id];
          if (placed) {
            this.bus.emit("ui:hoverModule", placed);
          }
        });
        hitZone.on("pointerout", () => {
          if (this.hoveredSlot === def.id) {
            this.hoveredSlot = null;
          }
        });
        hitZone.on("pointerdown", (pointer) => {
          if (this.sim.screen !== "playing") return;
          const current = this.sim.slots[def.id];
          if (this.selectedModule) {
            this.bus.emit("action:placeModule", { slotId: def.id, moduleId: this.selectedModule });
            this.selectedModule = null;
            this.bus.emit("ui:selectModule", null);
            return;
          }
          if (current) {
            this.draggingFromSlot = def.id;
            this.dragGhost?.destroy();
            const modDef = MODULE_BY_ID[current];
            this.dragGhost = this.add.image(pointer.x, pointer.y, modDef.spriteKey).setDisplaySize(sv.radius * 1.9, sv.radius * 1.9).setAlpha(0.85).setDepth(25);
            this.bus.emit("ui:hoverModule", current);
          }
        });
      }
      this.input.on("pointermove", (pointer) => {
        if (this.dragGhost && this.draggingFromSlot) {
          this.dragGhost.setPosition(pointer.x, pointer.y);
        }
      });
      this.input.on("pointerup", (pointer) => {
        if (!this.draggingFromSlot) return;
        const fromSlot = this.draggingFromSlot;
        const movedMod = this.sim.slots[fromSlot];
        this.draggingFromSlot = null;
        this.dragGhost?.destroy();
        this.dragGhost = null;
        if (!movedMod || this.sim.screen !== "playing") return;
        const targetSlot = this.findNearestSlot(pointer.x, pointer.y, 1.35);
        if (targetSlot && targetSlot !== fromSlot) {
          this.bus.emit("action:placeModule", { slotId: targetSlot, moduleId: movedMod });
        } else if (!targetSlot || targetSlot === fromSlot) {
          this.bus.emit("action:placeModule", { slotId: fromSlot, moduleId: null });
        }
      });
      this.sealSprite = this.add.image(0, 0, "wax_seal").setDepth(22).setVisible(false).setAlpha(0);
      const onSelect = (modId) => {
        this.selectedModule = modId;
      };
      const onSync = () => {
        this.syncSlotSprites();
      };
      const onCrisisEffect = (payload) => {
        this.triggerCrisisPulses(payload.crisis, payload.held);
      };
      const onRatified = () => {
        this.playWaxSealAnimation();
      };
      const onDropFromTray = (payload) => {
        const rect = this.game.canvas.getBoundingClientRect();
        const x = (payload.clientX - rect.left) / rect.width * this.scale.width;
        const y = (payload.clientY - rect.top) / rect.height * this.scale.height;
        const slot = this.findNearestSlot(x, y, 1.65);
        if (slot) {
          this.bus.emit("action:placeModule", { slotId: slot, moduleId: payload.moduleId });
          this.selectedModule = null;
          this.bus.emit("ui:selectModule", null);
        }
      };
      this.bus.on("ui:selectModule", onSelect);
      this.bus.on("sim:updated", onSync);
      this.bus.on("fx:crisis", onCrisisEffect);
      this.bus.on("fx:ratified", onRatified);
      this.bus.on("ui:dropFromTray", onDropFromTray);
      const onResize = (gameSize) => {
        this.layout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        this.bus.off("ui:selectModule", onSelect);
        this.bus.off("sim:updated", onSync);
        this.bus.off("fx:crisis", onCrisisEffect);
        this.bus.off("fx:ratified", onRatified);
        this.bus.off("ui:dropFromTray", onDropFromTray);
      });
      this.layout(this.scale.width, this.scale.height);
      this.syncSlotSprites();
      this.bus.emit("scene:ready");
    }
    setPaused(p) {
      this.paused = p;
    }
    stepManual(dtSeconds) {
      this.advanceVisuals(dtSeconds);
    }
    findNearestSlot(x, y, radiusMult = 1.3) {
      let best = null;
      let bestDist = Infinity;
      for (const [id, sv] of this.slotVisuals) {
        const d = import_phaser.default.Math.Distance.Between(x, y, sv.x, sv.y);
        if (d <= sv.radius * radiusMult && d < bestDist) {
          bestDist = d;
          best = id;
        }
      }
      return best;
    }
    layout(width, height) {
      if (!this.bgImage) return;
      const texW = 2048;
      const texH = 1024;
      const scale = Math.max(width / texW, height / texH);
      this.bgImage.setPosition(width / 2, height / 2).setScale(scale);
      const compactH = height < 480;
      const topSafe = compactH ? 48 : 74;
      const bottomSafe = compactH ? 116 : 182;
      const sideSafe = Math.max(24, width * 0.08);
      const availW = Math.max(300, width - sideSafe * 2);
      const availH = Math.max(170, height - topSafe - bottomSafe);
      const boardW = Math.min(availW, availH * 2.05, 920);
      const boardH = availH;
      this.playRect = {
        x: (width - boardW) / 2,
        y: topSafe,
        w: boardW,
        h: boardH
      };
      const slotRadius = import_phaser.default.Math.Clamp(Math.min(boardW * 0.052, boardH * 0.11), 22, 42);
      const labelSize = compactH ? "10px" : width < 900 ? "11px" : "13px";
      for (const [, sv] of this.slotVisuals) {
        sv.x = this.playRect.x + sv.def.nx * this.playRect.w;
        sv.y = this.playRect.y + sv.def.ny * this.playRect.h;
        sv.radius = slotRadius;
        sv.hitZone.setPosition(sv.x, sv.y);
        sv.hitZone.setSize(slotRadius * 2.3, slotRadius * 2.3);
        sv.labelText.setFontSize(labelSize).setPosition(sv.x, sv.y + slotRadius + (compactH ? 3 : 6));
        sv.subText.setPosition(sv.x, sv.y + slotRadius + (compactH ? 16 : 24)).setVisible(!compactH);
        if (sv.sprite) {
          sv.sprite.setPosition(sv.x, sv.y).setDisplaySize(slotRadius * 1.92, slotRadius * 1.92);
        }
      }
      if (this.sealSprite) {
        this.sealSprite.setPosition(width / 2, this.playRect.y + this.playRect.h * 0.48);
      }
      this.drawStaticBlueprint();
    }
    syncSlotSprites() {
      if (!this.slotVisuals.size) return;
      for (const [slotId, sv] of this.slotVisuals) {
        const modId = this.sim.slots[slotId];
        if (sv.placedId === modId) continue;
        sv.placedId = modId;
        if (sv.sprite) {
          sv.sprite.destroy();
          sv.sprite = null;
        }
        if (modId) {
          const mod = MODULE_BY_ID[modId];
          const img = this.add.image(sv.x, sv.y, mod.spriteKey).setDisplaySize(sv.radius * 1.92, sv.radius * 1.92).setDepth(7);
          const targetScaleX = img.scaleX;
          const targetScaleY = img.scaleY;
          img.setScale(targetScaleX * 1.24, targetScaleY * 1.24);
          this.tweens.add({
            targets: img,
            scaleX: targetScaleX,
            scaleY: targetScaleY,
            duration: 180,
            ease: "Back.easeOut"
          });
          sv.sprite = img;
          sv.subText.setText(mod.shortName);
        } else {
          sv.subText.setText("");
        }
      }
    }
    drawStaticBlueprint() {
      this.blueprintGfx.clear();
      const { x, y, w, h } = this.playRect;
      const cx = x + w * 0.5;
      const cy = y + h * 0.48;
      this.blueprintGfx.lineStyle(1.5, 9135923, 0.28);
      this.blueprintGfx.strokeCircle(cx, cy, Math.min(w, h) * 0.41);
      this.blueprintGfx.lineStyle(1, 7228956, 0.22);
      this.blueprintGfx.strokeCircle(cx, cy, Math.min(w, h) * 0.24);
      const exec = this.slotVisuals.get("exec");
      const leg = this.slotVisuals.get("leg");
      const jud = this.slotVisuals.get("jud");
      if (exec && leg && jud) {
        this.blueprintGfx.lineStyle(1.5, 8149803, 0.24);
        this.blueprintGfx.beginPath();
        this.blueprintGfx.moveTo(exec.x, exec.y);
        this.blueprintGfx.lineTo(leg.x, leg.y);
        this.blueprintGfx.lineTo(jud.x, jud.y);
        this.blueprintGfx.closePath();
        this.blueprintGfx.strokePath();
      }
    }
    triggerCrisisPulses(crisis, held) {
      const color = held ? 3052648 : 13908012;
      for (const target of crisis.targetSlots) {
        for (let i = 0; i < 3; i++) {
          this.pulses.push({
            from: crisis.sourceSlot,
            to: target,
            t: -i * 0.22,
            speed: held ? 1.15 : 1.55,
            color,
            radius: held ? 7 : 10
          });
        }
      }
      if (!held) {
        this.shakeTimer = 0.42;
        this.shakeIntensity = 6;
      }
      const core = this.slotVisuals.get("core");
      if (core) {
        this.spawnCallout(
          core.x,
          core.y - core.radius - 12,
          held ? "CHECKS HELD!" : "POWER SURGE!",
          held ? "#1f6e4c" : "#b8251c"
        );
      }
    }
    spawnCallout(x, y, message, colorHex) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: colorHex,
        backgroundColor: "rgba(249, 240, 218, 0.92)",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5, 0.5).setDepth(20);
      this.callouts.push({ text: txt, life: 0, maxLife: 1.45, vy: -26 });
    }
    playWaxSealAnimation() {
      if (!this.sealSprite) return;
      this.sealSprite.setVisible(true).setAlpha(0).setScale(1.6).setAngle(-14);
      this.tweens.add({
        targets: this.sealSprite,
        alpha: 0.92,
        scale: 0.65,
        angle: 0,
        duration: 380,
        ease: "Cubic.easeOut"
      });
    }
    hideWaxSeal() {
      if (this.sealSprite) {
        this.sealSprite.setVisible(false).setAlpha(0);
      }
    }
    update(_time, deltaMs) {
      if (this.paused) return;
      const dt = Math.min(0.05, deltaMs / 1e3);
      this.sim.step(dt);
      this.advanceVisuals(dt);
    }
    advanceVisuals(dt) {
      this.flowTime += dt;
      if (this.shakeTimer > 0) {
        this.shakeTimer = Math.max(0, this.shakeTimer - dt);
        const amp = this.shakeTimer / 0.42 * this.shakeIntensity;
        this.cameras.main.setScroll(
          Math.sin(this.flowTime * 55) * amp,
          Math.cos(this.flowTime * 48) * amp
        );
      } else if (this.cameras.main.scrollX !== 0 || this.cameras.main.scrollY !== 0) {
        this.cameras.main.setScroll(0, 0);
      }
      this.drawCandlelight();
      this.drawPowerFlows();
      this.drawSlots();
      for (let i = this.pulses.length - 1; i >= 0; i--) {
        const p = this.pulses[i];
        p.t += dt * p.speed;
        if (p.t >= 1) {
          this.pulses.splice(i, 1);
        } else if (p.t >= 0) {
          const a = this.slotVisuals.get(p.from);
          const b = this.slotVisuals.get(p.to);
          if (a && b) {
            const px = import_phaser.default.Math.Linear(a.x, b.x, p.t);
            const py = import_phaser.default.Math.Linear(a.y, b.y, p.t);
            this.flowGfx.fillStyle(p.color, 0.35);
            this.flowGfx.fillCircle(px, py, p.radius * 1.9);
            this.flowGfx.fillStyle(p.color, 0.95);
            this.flowGfx.fillCircle(px, py, p.radius);
          }
        }
      }
      for (let i = this.callouts.length - 1; i >= 0; i--) {
        const c = this.callouts[i];
        c.life += dt;
        c.text.y += c.vy * dt;
        c.text.setAlpha(Math.max(0, 1 - c.life / c.maxLife));
        if (c.life >= c.maxLife) {
          c.text.destroy();
          this.callouts.splice(i, 1);
        }
      }
    }
    drawCandlelight() {
      const w = this.scale.width;
      const flick1 = 0.08 + Math.sin(this.flowTime * 5.2) * 0.018 + Math.sin(this.flowTime * 11.7) * 0.01;
      const flick2 = 0.08 + Math.cos(this.flowTime * 4.6) * 0.018 + Math.sin(this.flowTime * 9.3) * 0.01;
      this.candleLeft.clear();
      this.candleLeft.fillStyle(16758861, flick1);
      this.candleLeft.fillCircle(w * 0.04, 30, Math.min(w * 0.24, 240));
      this.candleRight.clear();
      this.candleRight.fillStyle(16758861, flick2);
      this.candleRight.fillCircle(w * 0.96, 30, Math.min(w * 0.24, 240));
    }
    drawPowerFlows() {
      this.flowGfx.clear();
      const tyrannySurge = this.sim.uncheckedTyranny || this.sim.gauges.executive >= 75;
      const balanced = !tyrannySurge && this.sim.gauges.liberty >= 60 && this.sim.gauges.executive >= 28 && this.sim.gauges.executive <= 68;
      for (const conduit of CONDUITS) {
        const a = this.slotVisuals.get(conduit.from);
        const b = this.slotVisuals.get(conduit.to);
        if (!a || !b) continue;
        const fromWired = this.sim.slots[conduit.from] !== null;
        const toWired = this.sim.slots[conduit.to] !== null;
        const active = fromWired || toWired;
        let color = 8151096;
        let width = 2.2;
        let speed = 0.35;
        let alpha = active ? 0.68 : 0.26;
        if (conduit.kind === "executive") {
          if (tyrannySurge) {
            color = 13184036;
            width = 4.2;
            speed = 0.95;
            alpha = 0.88;
          } else {
            color = active ? 2775702 : 9399102;
            width = active ? 3 : 2;
            speed = 0.45;
          }
        } else if (conduit.kind === "check") {
          color = active ? 2314114 : 8151096;
          width = active ? 3 : 2;
          speed = active ? 0.52 : 0.25;
        } else if (conduit.kind === "civic") {
          color = active ? 2321230 : 8151096;
          width = active ? 3 : 2;
          speed = active ? 0.5 : 0.25;
        } else if (conduit.kind === "keystone") {
          color = balanced ? 12949048 : tyrannySurge ? 11875114 : 9135923;
          width = balanced || tyrannySurge ? 3.6 : 2.4;
          speed = tyrannySurge ? 0.85 : 0.5;
        }
        const angle = import_phaser.default.Math.Angle.Between(a.x, a.y, b.x, b.y);
        const sx = a.x + Math.cos(angle) * (a.radius + 4);
        const sy = a.y + Math.sin(angle) * (a.radius + 4);
        const ex = b.x - Math.cos(angle) * (b.radius + 4);
        const ey = b.y - Math.sin(angle) * (b.radius + 4);
        this.flowGfx.lineStyle(width, color, alpha);
        this.flowGfx.beginPath();
        this.flowGfx.moveTo(sx, sy);
        this.flowGfx.lineTo(ex, ey);
        this.flowGfx.strokePath();
        const count = tyrannySurge && conduit.kind === "executive" ? 3 : 2;
        for (let i = 0; i < count; i++) {
          const u = (this.flowTime * speed + i / count) % 1;
          const px = import_phaser.default.Math.Linear(sx, ex, u);
          const py = import_phaser.default.Math.Linear(sy, ey, u);
          const arrowLen = width * 2.5 + 3;
          const spread = 0.55;
          this.flowGfx.fillStyle(color, Math.min(1, alpha + 0.22));
          this.flowGfx.fillTriangle(
            px + Math.cos(angle) * arrowLen,
            py + Math.sin(angle) * arrowLen,
            px - Math.cos(angle - spread) * arrowLen * 0.8,
            py - Math.sin(angle - spread) * arrowLen * 0.8,
            px - Math.cos(angle + spread) * arrowLen * 0.8,
            py - Math.sin(angle + spread) * arrowLen * 0.8
          );
        }
      }
    }
    drawSlots() {
      this.slotGfx.clear();
      const pulse = 0.5 + 0.5 * Math.sin(this.flowTime * 5);
      for (const [slotId, sv] of this.slotVisuals) {
        const placed = this.sim.slots[slotId];
        const isHovered = this.hoveredSlot === slotId;
        const preferredForSelected = this.selectedModule !== null && MODULE_BY_ID[this.selectedModule].preferredSlots.includes(slotId);
        const harmonized = placed !== null && MODULE_BY_ID[placed].preferredSlots.includes(slotId);
        this.slotGfx.fillStyle(placed ? 16182226 : 15720638, placed ? 0.92 : 0.78);
        this.slotGfx.fillCircle(sv.x, sv.y, sv.radius);
        const ringColor = isHovered ? 13910584 : preferredForSelected ? 14264376 : harmonized ? 3048798 : sv.def.accentColor;
        this.slotGfx.lineStyle(isHovered || preferredForSelected ? 3.5 : 2.5, ringColor, 0.92);
        this.slotGfx.strokeCircle(sv.x, sv.y, sv.radius);
        if (!placed) {
          this.slotGfx.lineStyle(1.2, 8149547, 0.45);
          this.slotGfx.strokeCircle(sv.x, sv.y, sv.radius * 0.72);
          const m = sv.radius * 0.22;
          this.slotGfx.lineStyle(2, 9135923, 0.45 + (this.selectedModule ? pulse * 0.4 : 0));
          this.slotGfx.beginPath();
          this.slotGfx.moveTo(sv.x - m, sv.y);
          this.slotGfx.lineTo(sv.x + m, sv.y);
          this.slotGfx.moveTo(sv.x, sv.y - m);
          this.slotGfx.lineTo(sv.x, sv.y + m);
          this.slotGfx.strokePath();
        }
        if (preferredForSelected) {
          this.slotGfx.lineStyle(2.5, 14727523, 0.45 + pulse * 0.45);
          this.slotGfx.strokeCircle(sv.x, sv.y, sv.radius + 5 + pulse * 3);
        }
        if (slotId === "exec" && this.sim.uncheckedTyranny && this.sim.screen === "playing") {
          this.slotGfx.lineStyle(3, 13908012, 0.35 + pulse * 0.55);
          this.slotGfx.strokeCircle(sv.x, sv.y, sv.radius + 6 + pulse * 4);
        }
      }
    }
  };

  // src/simulation.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  var ConstitutionSim = class {
    screen = "title";
    slots;
    gauges = { executive: 74, legislature: 24, judiciary: 22, liberty: 38 };
    targetGauges = { executive: 74, legislature: 24, judiciary: 22, liberty: 38 };
    /** Cumulative shock/amendment offsets from crises */
    crisisOffset = { executive: 0, legislature: 0, judiciary: 0, liberty: 0 };
    crisisIndex = 0;
    crisisActive = false;
    needsAmendment = false;
    quillsRemaining = 2;
    score = 0;
    outcome = "none";
    outcomeReason = "";
    crisisLog = [];
    uncheckedTyranny = true;
    activeCrisisId = null;
    constructor() {
      this.slots = this.createInitialSlots();
      this.recomputeTargets();
      this.gauges = { ...this.targetGauges };
    }
    createInitialSlots() {
      return {
        exec: "veto",
        // Starts unchecked to visibly demonstrate tyranny risk!
        leg: null,
        jud: null,
        core: null,
        civic_left: null,
        contract: null,
        civic_right: null
      };
    }
    reset(startPlaying) {
      this.screen = startPlaying ? "playing" : "title";
      this.slots = this.createInitialSlots();
      this.crisisOffset = { executive: 0, legislature: 0, judiciary: 0, liberty: 0 };
      this.crisisIndex = 0;
      this.crisisActive = false;
      this.needsAmendment = false;
      this.quillsRemaining = 2;
      this.score = 0;
      this.outcome = "none";
      this.outcomeReason = "";
      this.crisisLog = [];
      this.activeCrisisId = null;
      this.recomputeTargets();
      this.gauges = { ...this.targetGauges };
    }
    getPlacedModules() {
      const set = /* @__PURE__ */ new Set();
      for (const slot of SLOTS) {
        const m = this.slots[slot.id];
        if (m) set.add(m);
      }
      return set;
    }
    findSlotOf(moduleId) {
      for (const slot of SLOTS) {
        if (this.slots[slot.id] === moduleId) return slot.id;
      }
      return null;
    }
    placeModule(slotId, moduleId) {
      if (this.screen !== "playing") return { changed: false, harmonized: false };
      const prev = this.slots[slotId];
      if (prev === moduleId) return { changed: false, harmonized: false };
      if (moduleId) {
        const oldSlot = this.findSlotOf(moduleId);
        if (oldSlot) {
          this.slots[oldSlot] = null;
        }
      }
      this.slots[slotId] = moduleId;
      this.recomputeTargets();
      const harmonized = moduleId ? MODULE_BY_ID[moduleId].preferredSlots.includes(slotId) : false;
      return { changed: true, harmonized };
    }
    recomputeTargets() {
      const placed = this.getPlacedModules();
      let exec = 46;
      let leg = 26;
      let jud = 24;
      let lib = 40;
      const hasRights = placed.has("rights");
      const hasSep = placed.has("separation");
      const hasCourts = placed.has("courts");
      const hasLeg = placed.has("legislature");
      const hasVeto = placed.has("veto");
      const hasPress = placed.has("press");
      const hasWill = placed.has("general_will");
      if (hasRights) {
        lib += 20;
        exec -= 7;
        jud += 6;
      }
      if (hasCourts) {
        jud += 26;
        exec -= 15;
        lib += 8;
      }
      if (hasLeg) {
        leg += 28;
        exec -= 12;
        lib += 10;
      }
      if (hasPress) {
        lib += 16;
        exec -= 9;
        leg += 6;
      }
      if (hasWill) {
        leg += 14;
        lib += 14;
        if (hasRights) lib += 8;
      }
      let unchecked = false;
      if (hasVeto) {
        exec += 26;
        leg -= 6;
        if (hasCourts && hasLeg) {
          exec -= 12;
          lib += 8;
        } else {
          exec += 14;
          lib -= 12;
          unchecked = true;
        }
      } else if (!hasSep && !hasCourts && !hasLeg) {
        exec += 18;
        lib -= 10;
        unchecked = true;
      }
      if (hasSep) {
        const pull = (val) => val + (48 - val) * 0.42;
        exec = pull(exec);
        leg = pull(leg);
        jud = pull(jud);
        lib += 10;
        unchecked = false;
      }
      let harmonyBonus = 0;
      for (const slot of SLOTS) {
        const m = this.slots[slot.id];
        if (m && MODULE_BY_ID[m].preferredSlots.includes(slot.id)) {
          harmonyBonus += 1.5;
        }
      }
      lib += Math.round(harmonyBonus);
      exec += this.crisisOffset.executive;
      leg += this.crisisOffset.legislature;
      jud += this.crisisOffset.judiciary;
      lib += this.crisisOffset.liberty;
      if (hasSep) {
        exec = Math.min(exec, 84);
        leg = Math.min(leg, 84);
        jud = Math.min(jud, 84);
      }
      this.uncheckedTyranny = unchecked || exec >= 78;
      this.targetGauges = {
        executive: Math.round(clamp(exec, 0, 100)),
        legislature: Math.round(clamp(leg, 0, 100)),
        judiciary: Math.round(clamp(jud, 0, 100)),
        liberty: Math.round(clamp(lib, 0, 100))
      };
    }
    step(dtSeconds) {
      const rate = Math.min(1, dtSeconds * 6.5);
      this.gauges.executive += (this.targetGauges.executive - this.gauges.executive) * rate;
      this.gauges.legislature += (this.targetGauges.legislature - this.gauges.legislature) * rate;
      this.gauges.judiciary += (this.targetGauges.judiciary - this.gauges.judiciary) * rate;
      this.gauges.liberty += (this.targetGauges.liberty - this.gauges.liberty) * rate;
      if (Math.abs(this.gauges.executive - this.targetGauges.executive) < 0.25) {
        this.gauges.executive = this.targetGauges.executive;
      }
      if (Math.abs(this.gauges.legislature - this.targetGauges.legislature) < 0.25) {
        this.gauges.legislature = this.targetGauges.legislature;
      }
      if (Math.abs(this.gauges.judiciary - this.targetGauges.judiciary) < 0.25) {
        this.gauges.judiciary = this.targetGauges.judiciary;
      }
      if (Math.abs(this.gauges.liberty - this.targetGauges.liberty) < 0.25) {
        this.gauges.liberty = this.targetGauges.liberty;
      }
    }
    getCurrentCrisis() {
      if (this.crisisIndex >= CRISES.length) return null;
      return CRISES[this.crisisIndex];
    }
    runNextCrisis() {
      if (this.screen !== "playing" || this.crisisIndex >= CRISES.length) return null;
      const crisis = CRISES[this.crisisIndex];
      const placed = this.getPlacedModules();
      const missing = crisis.requiredModules.filter((id) => !placed.has(id));
      const held = missing.length === 0;
      const partial = missing.length === 1;
      this.activeCrisisId = crisis.id;
      this.crisisActive = true;
      const scale = held ? 1 : partial ? 0.65 : 1;
      const d = held ? crisis.passDelta : crisis.failDelta;
      this.crisisOffset.executive += Math.round(d.executive * scale);
      this.crisisOffset.legislature += Math.round(d.legislature * scale);
      this.crisisOffset.judiciary += Math.round(d.judiciary * scale);
      this.crisisOffset.liberty += Math.round(d.liberty * scale);
      this.recomputeTargets();
      const principlesTested = crisis.requiredModules.map((id) => MODULE_BY_ID[id].shortName).join(" & ");
      this.crisisLog.push({
        crisisId: crisis.id,
        title: crisis.title.replace(/^Crisis [IV]+:\s*/, ""),
        held,
        principlesTested
      });
      if (held) {
        this.score += 250;
      } else if (partial) {
        this.score += 100;
      }
      this.crisisIndex += 1;
      const danger = this.targetGauges.executive >= 78 || this.targetGauges.legislature >= 84 || this.targetGauges.judiciary >= 84 || this.targetGauges.liberty <= 28;
      let ended = false;
      if (!held && danger && this.quillsRemaining > 0) {
        this.needsAmendment = true;
      } else {
        this.needsAmendment = false;
        ended = this.checkTerminalState();
      }
      return {
        crisis,
        held,
        partial,
        missingNames: missing.map((id) => MODULE_BY_ID[id].name),
        needsAmendment: this.needsAmendment,
        ended
      };
    }
    applyAmendment(id) {
      if (this.screen !== "playing" || this.quillsRemaining <= 0) {
        return { applied: false, ended: false };
      }
      const def = AMENDMENTS.find((a) => a.id === id);
      if (!def) return { applied: false, ended: false };
      this.quillsRemaining -= 1;
      this.crisisOffset.executive += def.delta.executive;
      this.crisisOffset.legislature += def.delta.legislature;
      this.crisisOffset.judiciary += def.delta.judiciary;
      this.crisisOffset.liberty += def.delta.liberty;
      this.needsAmendment = false;
      this.score += 75;
      this.recomputeTargets();
      const ended = this.checkTerminalState();
      return { applied: true, ended };
    }
    dismissAmendmentAndEvaluate() {
      this.needsAmendment = false;
      return this.checkTerminalState();
    }
    checkTerminalState() {
      const g = this.targetGauges;
      if (g.executive >= 90) {
        this.screen = "gameover";
        this.outcome = "tyranny";
        this.outcomeReason = "Unchecked Executive authority overwhelmed the blueprint and seized Absolute Power.";
        return true;
      }
      if (g.legislature >= 92 || g.judiciary >= 92) {
        this.screen = "gameover";
        this.outcome = "tyranny";
        this.outcomeReason = "A single branch monopolized the state without counterbalancing checks.";
        return true;
      }
      if (g.liberty <= 12) {
        this.screen = "gameover";
        this.outcome = "collapse";
        this.outcomeReason = "Public Liberty and civic consent collapsed under unmitigated crisis shocks.";
        return true;
      }
      if (this.crisisIndex >= CRISES.length) {
        const balanceBonus = Math.round(g.liberty * 3) + Math.max(0, 150 - Math.abs(g.executive - 50) * 3) + this.quillsRemaining * 75;
        this.score += balanceBonus;
        this.screen = "gameover";
        this.outcome = "ratified";
        this.outcomeReason = "Your Enlightenment blueprint withstood every constitutional crisis with balanced powers!";
        return true;
      }
      return false;
    }
    getSnapshot() {
      return {
        screen: this.screen,
        slots: { ...this.slots },
        gauges: {
          executive: Math.round(this.gauges.executive),
          legislature: Math.round(this.gauges.legislature),
          judiciary: Math.round(this.gauges.judiciary),
          liberty: Math.round(this.gauges.liberty)
        },
        targetGauges: { ...this.targetGauges },
        crisisIndex: this.crisisIndex,
        crisisActive: this.crisisActive,
        needsAmendment: this.needsAmendment,
        quillsRemaining: this.quillsRemaining,
        score: this.score,
        outcome: this.outcome,
        outcomeReason: this.outcomeReason,
        crisisLog: [...this.crisisLog],
        uncheckedTyranny: this.uncheckedTyranny,
        activeCrisisId: this.activeCrisisId
      };
    }
  };

  // src/ui.ts
  var SalonUI = class {
    bus;
    selectedModule = null;
    bannerTimer = null;
    hudLayer = document.getElementById("hud-layer");
    titleOverlay = document.getElementById("title-overlay");
    amendmentOverlay = document.getElementById("amendment-overlay");
    endgameOverlay = document.getElementById("endgame-overlay");
    btnStart = document.getElementById("btn-start");
    btnCrisis = document.getElementById("btn-crisis");
    btnAmend = document.getElementById("btn-amend");
    btnAmendCancel = document.getElementById("btn-amend-cancel");
    btnMute = document.getElementById("btn-mute");
    btnRetry = document.getElementById("btn-retry");
    hudCrisisCount = document.getElementById("hud-crisis-count");
    hudQuills = document.getElementById("hud-quills");
    gaugeExec = document.getElementById("gauge-exec");
    gaugeLeg = document.getElementById("gauge-leg");
    gaugeJud = document.getElementById("gauge-jud");
    gaugeLib = document.getElementById("gauge-lib");
    valExec = document.getElementById("val-exec");
    valLeg = document.getElementById("val-leg");
    valJud = document.getElementById("val-jud");
    valLib = document.getElementById("val-lib");
    fillExec = document.getElementById("fill-exec");
    fillLeg = document.getElementById("fill-leg");
    fillJud = document.getElementById("fill-jud");
    fillLib = document.getElementById("fill-lib");
    crisisBanner = document.getElementById("crisis-banner");
    crisisBannerTitle = document.getElementById("crisis-banner-title");
    crisisBannerDesc = document.getElementById("crisis-banner-desc");
    tooltipTitle = document.getElementById("tooltip-title");
    tooltipPhilosopher = document.getElementById("tooltip-philosopher");
    tooltipDesc = document.getElementById("tooltip-desc");
    moduleTray = document.getElementById("module-tray");
    amendmentContext = document.getElementById("amendment-context");
    amendmentOptions = document.getElementById("amendment-options");
    endgameSeal = document.getElementById("endgame-seal");
    endgameTitle = document.getElementById("endgame-title");
    endgameSubtitle = document.getElementById("endgame-subtitle");
    endgameScore = document.getElementById("endgame-score");
    endgamePrinciples = document.getElementById("endgame-principles");
    cardEls = /* @__PURE__ */ new Map();
    draggingModule = null;
    dragGhostEl = null;
    constructor(bus) {
      this.bus = bus;
      this.buildModuleTray();
      this.buildAmendmentCards();
      this.bindEvents();
    }
    buildModuleTray() {
      this.moduleTray.innerHTML = "";
      for (const mod of MODULES) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "mod-card";
        card.dataset.moduleId = mod.id;
        card.innerHTML = `
        <span class="mod-wired-badge hidden">Wired</span>
        <img src="${mod.spritePath}" alt="${mod.name}" draggable="false" />
        <span class="mod-card-name">${mod.shortName}</span>
        <span class="mod-card-tag">${mod.philosopher}</span>
      `;
        card.addEventListener("mouseenter", () => this.showTooltip(mod.id));
        card.addEventListener("focus", () => this.showTooltip(mod.id));
        card.addEventListener("pointerdown", (e) => {
          if (e.button !== 0 && e.pointerType === "mouse") return;
          this.showTooltip(mod.id);
          this.draggingModule = mod.id;
          const startX = e.clientX;
          const startY = e.clientY;
          let dragged = false;
          const onMove = (me) => {
            if (!this.draggingModule) return;
            const dist = Math.hypot(me.clientX - startX, me.clientY - startY);
            if (!dragged && dist > 10) {
              dragged = true;
              this.createDragGhost(mod.spritePath, me.clientX, me.clientY);
            }
            if (dragged && this.dragGhostEl) {
              this.dragGhostEl.style.left = `${me.clientX}px`;
              this.dragGhostEl.style.top = `${me.clientY}px`;
            }
          };
          const onUp = (ue) => {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            const activeMod = this.draggingModule;
            this.draggingModule = null;
            this.removeDragGhost();
            if (!activeMod) return;
            if (dragged) {
              this.bus.emit("ui:dropFromTray", {
                clientX: ue.clientX,
                clientY: ue.clientY,
                moduleId: activeMod
              });
            } else {
              const next = this.selectedModule === activeMod ? null : activeMod;
              this.setSelectedModule(next);
              this.bus.emit("ui:selectModule", next);
            }
          };
          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
        });
        this.moduleTray.appendChild(card);
        this.cardEls.set(mod.id, card);
      }
    }
    createDragGhost(src, x, y) {
      this.removeDragGhost();
      const img = document.createElement("img");
      img.src = src;
      img.style.position = "fixed";
      img.style.left = `${x}px`;
      img.style.top = `${y}px`;
      img.style.width = "64px";
      img.style.height = "64px";
      img.style.transform = "translate(-50%, -50%)";
      img.style.pointerEvents = "none";
      img.style.zIndex = "50";
      img.style.filter = "drop-shadow(0 6px 10px rgba(0,0,0,0.45))";
      document.body.appendChild(img);
      this.dragGhostEl = img;
    }
    removeDragGhost() {
      if (this.dragGhostEl) {
        this.dragGhostEl.remove();
        this.dragGhostEl = null;
      }
    }
    buildAmendmentCards() {
      this.amendmentOptions.innerHTML = "";
      for (const amend of AMENDMENTS) {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "amend-card";
        card.innerHTML = `
        <div>
          <h4>${amend.title}</h4>
          <div class="tactic">${amend.tactic}</div>
          <p>${amend.description}</p>
        </div>
        <div class="amend-effects">${amend.effectText}</div>
      `;
        card.addEventListener("click", () => {
          this.hideAmendmentModal();
          this.bus.emit("action:applyAmendment", amend.id);
        });
        this.amendmentOptions.appendChild(card);
      }
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.bus.emit("action:start");
      });
      this.btnCrisis.addEventListener("click", () => {
        this.bus.emit("action:runCrisis");
      });
      this.btnAmend.addEventListener("click", () => {
        this.showAmendmentModal(
          "Choose how to amend the constitution and restore the balance of power:"
        );
      });
      this.btnAmendCancel.addEventListener("click", () => {
        this.hideAmendmentModal();
        this.bus.emit("action:dismissAmendment");
      });
      this.btnMute.addEventListener("click", () => {
        this.bus.emit("action:toggleMute");
      });
      this.btnRetry.addEventListener("click", () => {
        this.bus.emit("action:restart");
      });
      this.bus.on("ui:hoverModule", (modId) => {
        this.showTooltip(modId);
      });
      this.bus.on("ui:selectModule", (modId) => {
        this.setSelectedModule(modId);
      });
    }
    setSelectedModule(modId) {
      this.selectedModule = modId;
      for (const [id, el] of this.cardEls) {
        el.classList.toggle("selected", id === modId);
      }
      if (modId) {
        this.showTooltip(modId);
      }
    }
    showTooltip(modId) {
      const mod = MODULE_BY_ID[modId];
      if (!mod) return;
      this.tooltipTitle.textContent = mod.name;
      this.tooltipPhilosopher.textContent = `\u2014 ${mod.philosopher}`;
      this.tooltipDesc.textContent = mod.tooltip;
    }
    setMutedIcon(muted) {
      this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
    }
    showBanner(title, desc, tone, ms = 4200) {
      this.crisisBannerTitle.textContent = title;
      this.crisisBannerDesc.textContent = desc;
      this.crisisBanner.classList.remove("hidden", "safe", "danger");
      if (tone !== "neutral") {
        this.crisisBanner.classList.add(tone);
      }
      if (this.bannerTimer !== null) {
        window.clearTimeout(this.bannerTimer);
      }
      if (ms > 0) {
        this.bannerTimer = window.setTimeout(() => {
          this.crisisBanner.classList.add("hidden");
        }, ms);
      }
    }
    hideBanner() {
      this.crisisBanner.classList.add("hidden");
    }
    showAmendmentModal(contextText) {
      this.amendmentContext.textContent = contextText;
      this.amendmentOverlay.classList.remove("hidden");
    }
    hideAmendmentModal() {
      this.amendmentOverlay.classList.add("hidden");
    }
    render(snap) {
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.hudLayer.classList.toggle("hidden", snap.screen !== "playing");
      this.endgameOverlay.classList.toggle("hidden", snap.screen !== "gameover");
      if (snap.screen !== "playing") {
        this.hideAmendmentModal();
      }
      const displayCrisis = Math.min(snap.crisisIndex + 1, CRISES.length);
      this.hudCrisisCount.textContent = `Crisis ${displayCrisis} / ${CRISES.length}`;
      this.hudQuills.textContent = `${snap.quillsRemaining}`;
      this.updateGauge(this.gaugeExec, this.valExec, this.fillExec, snap.gauges.executive, snap.gauges.executive >= 78);
      this.updateGauge(this.gaugeLeg, this.valLeg, this.fillLeg, snap.gauges.legislature, snap.gauges.legislature >= 84 || snap.gauges.legislature <= 15);
      this.updateGauge(this.gaugeJud, this.valJud, this.fillJud, snap.gauges.judiciary, snap.gauges.judiciary >= 84 || snap.gauges.judiciary <= 15);
      this.updateGauge(this.gaugeLib, this.valLib, this.fillLib, snap.gauges.liberty, snap.gauges.liberty <= 28);
      const placedSet = new Set(Object.values(snap.slots).filter(Boolean));
      for (const [id, el] of this.cardEls) {
        const isPlaced = placedSet.has(id);
        el.classList.toggle("placed", isPlaced);
        const badge = el.querySelector(".mod-wired-badge");
        if (badge) badge.classList.toggle("hidden", !isPlaced);
      }
      const nextCrisis = CRISES[snap.crisisIndex];
      const compact = window.innerWidth <= 960;
      this.btnCrisis.textContent = nextCrisis ? compact ? `Run Crisis ${snap.crisisIndex + 1}` : `Run: ${nextCrisis.title.replace(/^Crisis [IV]+:\s*/, "")}` : "Ratify Charter";
      this.btnAmend.textContent = compact ? "Amend" : "Draft Amendment";
      this.btnCrisis.disabled = snap.needsAmendment;
      const showAmendBtn = snap.quillsRemaining > 0 && (snap.needsAmendment || snap.uncheckedTyranny || snap.gauges.liberty <= 35);
      this.btnAmend.classList.toggle("hidden", !showAmendBtn);
      if (snap.screen === "gameover") {
        this.renderEndgame(snap);
      }
    }
    updateGauge(container, valEl, fillEl, value, danger) {
      valEl.textContent = `${value}`;
      fillEl.style.width = `${Math.max(3, Math.min(100, value))}%`;
      container.classList.toggle("danger", danger);
    }
    renderEndgame(snap) {
      if (snap.outcome === "ratified") {
        this.endgameTitle.textContent = "Constitution Ratified!";
        this.endgameTitle.style.color = "#1f5e42";
        this.endgameSeal.style.filter = "drop-shadow(0 4px 10px rgba(31, 94, 66, 0.5))";
      } else if (snap.outcome === "tyranny") {
        this.endgameTitle.textContent = "Fall to Absolute Tyranny";
        this.endgameTitle.style.color = "#9e231b";
        this.endgameSeal.style.filter = "grayscale(0.75) drop-shadow(0 4px 10px rgba(0,0,0,0.4))";
      } else {
        this.endgameTitle.textContent = "Constitutional Collapse";
        this.endgameTitle.style.color = "#8a321a";
        this.endgameSeal.style.filter = "grayscale(0.85) drop-shadow(0 4px 10px rgba(0,0,0,0.4))";
      }
      this.endgameSubtitle.textContent = snap.outcomeReason;
      this.endgameScore.textContent = `Constitutional Score: ${snap.score}  \u2022  Final Liberty: ${snap.gauges.liberty}  \u2022  Exec: ${snap.gauges.executive}`;
      this.endgamePrinciples.innerHTML = "";
      for (const entry of snap.crisisLog) {
        const div = document.createElement("div");
        div.className = `principle-item ${entry.held ? "held" : "failed"}`;
        div.innerHTML = `
        <span><strong>${entry.title}</strong><br/><small>${entry.principlesTested}</small></span>
        <span>${entry.held ? "\u2713 Held" : "\u2717 Breached"}</span>
      `;
        this.endgamePrinciples.appendChild(div);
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
    const bus = new eventemitter3_default();
    const sim = new ConstitutionSim();
    const audio = new SalonAudio();
    const ui = new SalonUI(bus);
    void audio.preload();
    ui.setMutedIcon(audio.isMuted());
    const scene = new SalonScene({ sim, bus });
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#24160e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const syncAll = () => {
      const snap = sim.getSnapshot();
      ui.render(snap);
      bus.emit("sim:updated", snap);
    };
    bus.on("action:start", () => {
      audio.unlockAndStartBgm();
      audio.playSfx("parchment");
      sim.reset(true);
      scene.hideWaxSeal();
      syncAll();
      ui.showBanner(
        "Executive Power Is Unchecked!",
        "Notice Executive Veto surging toward Tyranny. Wire Independent Courts, Legislature & Enlightenment checks, then run Stress Tests.",
        "danger",
        5500
      );
    });
    bus.on("action:restart", () => {
      audio.unlockAndStartBgm();
      audio.playSfx("parchment");
      sim.reset(true);
      scene.hideWaxSeal();
      ui.hideBanner();
      syncAll();
    });
    bus.on("action:placeModule", (payload) => {
      audio.unlockAndStartBgm();
      const res = sim.placeModule(payload.slotId, payload.moduleId);
      if (!res.changed) return;
      if (payload.moduleId) {
        audio.playSfx("brass_snap");
        const mod = MODULE_BY_ID[payload.moduleId];
        if (res.harmonized) {
          ui.showBanner(
            `${mod.name} Wired!`,
            `${mod.philosopher}\u2019s principle resonates with this institutional wing.`,
            "safe",
            2400
          );
        }
      } else {
        audio.playSfx("remove");
        if (sim.uncheckedTyranny) {
          ui.showBanner(
            "Check Removed \u2014 Tyranny Risk!",
            "Removing institutional safeguards lets Executive power surge unchecked!",
            "danger",
            3200
          );
        }
      }
      syncAll();
    });
    bus.on("action:runCrisis", () => {
      audio.unlockAndStartBgm();
      const result = sim.runNextCrisis();
      if (!result) return;
      bus.emit("fx:crisis", { crisis: result.crisis, held: result.held });
      if (result.held) {
        audio.playSfx("gavel");
        ui.showBanner(result.crisis.passHeadline, result.crisis.passDesc, "safe", 4200);
      } else {
        audio.playSfx("crisis_bell");
        const missingText = result.missingNames.length > 0 ? ` Missing: ${result.missingNames.join(" & ")}.` : "";
        ui.showBanner(
          result.crisis.failHeadline,
          `${result.crisis.failDesc}${missingText}`,
          "danger",
          5200
        );
      }
      if (result.needsAmendment) {
        ui.showAmendmentModal(
          `${result.crisis.title} pushed the state into danger! Spend an Amendment Quill to restore balance:`
        );
      } else if (result.ended) {
        if (sim.outcome === "ratified") {
          audio.playSfx("gavel");
          bus.emit("fx:ratified");
        } else {
          audio.playSfx("collapse");
        }
      }
      syncAll();
    });
    bus.on("action:applyAmendment", (id) => {
      audio.unlockAndStartBgm();
      audio.playSfx("quill");
      const res = sim.applyAmendment(id);
      if (res.applied) {
        if (res.ended) {
          if (sim.outcome === "ratified") {
            audio.playSfx("gavel");
            bus.emit("fx:ratified");
          } else {
            audio.playSfx("collapse");
          }
        } else {
          ui.showBanner(
            "Emergency Amendment Enacted",
            "Balance shifted! Adjust your blueprint modules before the next Stress Test.",
            "safe",
            3400
          );
        }
      }
      syncAll();
    });
    bus.on("action:dismissAmendment", () => {
      const ended = sim.dismissAmendmentAndEvaluate();
      if (ended) {
        if (sim.outcome === "ratified") {
          audio.playSfx("gavel");
          bus.emit("fx:ratified");
        } else {
          audio.playSfx("collapse");
        }
      }
      syncAll();
    });
    bus.on("action:toggleMute", () => {
      const muted = audio.toggleMute();
      ui.setMutedIcon(muted);
    });
    let lastRendered = "";
    const uiTick = () => {
      const snap = sim.getSnapshot();
      const key = `${snap.screen}|${snap.gauges.executive}|${snap.gauges.legislature}|${snap.gauges.judiciary}|${snap.gauges.liberty}|${snap.crisisIndex}|${snap.quillsRemaining}|${snap.needsAmendment}|${snap.score}`;
      if (key !== lastRendered) {
        lastRendered = key;
        ui.render(snap);
      }
      requestAnimationFrame(uiTick);
    };
    requestAnimationFrame(uiTick);
    syncAll();
    window.game = {
      get state() {
        const snap = sim.getSnapshot();
        const placedCount = Object.values(snap.slots).filter(Boolean).length;
        return {
          screen: snap.screen,
          score: snap.score,
          lives: snap.quillsRemaining + (snap.outcome === "tyranny" || snap.outcome === "collapse" ? 0 : 1),
          crisisIndex: snap.crisisIndex,
          gauges: snap.gauges,
          placedCount,
          outcome: snap.outcome,
          player: { x: Math.round(window.innerWidth / 2), y: Math.round(window.innerHeight / 2) }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
          scene.stepManual(dt);
        }
        syncAll();
      },
      pause() {
        scene.setPaused(true);
      },
      resume() {
        scene.setPaused(false);
      },
      placeModule(slotId, moduleId) {
        bus.emit("action:placeModule", { slotId, moduleId });
      },
      runCrisis() {
        bus.emit("action:runCrisis");
      },
      applyAmendment(id) {
        bus.emit("action:applyAmendment", id);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVZWdWpYZC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL2RhdGEudHMiLCAiLi4vc3JjL3NjZW5lcy9TYWxvblNjZW5lLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IFNhbG9uQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1PRFVMRV9CWV9JRCB9IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgeyBTYWxvblNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvU2Fsb25TY2VuZSc7XG5pbXBvcnQgeyBDb25zdGl0dXRpb25TaW0gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQW1lbmRtZW50SWQsIE1vZHVsZUlkLCBTbG90SWQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFNhbG9uVUkgfSBmcm9tICcuL3VpJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCBldmVuIGlmIGZvbnQgcmVhZGluZXNzIHJlamVjdHNcbiAgICB9XG4gIH1cblxuICBjb25zdCBidXMgPSBuZXcgRXZlbnRFbWl0dGVyKCk7XG4gIGNvbnN0IHNpbSA9IG5ldyBDb25zdGl0dXRpb25TaW0oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgU2Fsb25BdWRpbygpO1xuICBjb25zdCB1aSA9IG5ldyBTYWxvblVJKGJ1cyk7XG5cbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG4gIHVpLnNldE11dGVkSWNvbihhdWRpby5pc011dGVkKCkpO1xuXG4gIGNvbnN0IHNjZW5lID0gbmV3IFNhbG9uU2NlbmUoeyBzaW0sIGJ1cyB9KTtcbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyNDE2MGUnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0XG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJ1xuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV1cbiAgfSk7XG5cbiAgLy8gV2ViR0wgY29udGV4dCBsb3NzIHJlc2lsaWVuY2VcbiAgZ2FtZS5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICBjb25zdCBzeW5jQWxsID0gKCkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICB1aS5yZW5kZXIoc25hcCk7XG4gICAgYnVzLmVtaXQoJ3NpbTp1cGRhdGVkJywgc25hcCk7XG4gIH07XG5cbiAgLy8gV2lyZSBnYW1lcGxheSBhY3Rpb25zXG4gIGJ1cy5vbignYWN0aW9uOnN0YXJ0JywgKCkgPT4ge1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgYXVkaW8ucGxheVNmeCgncGFyY2htZW50Jyk7XG4gICAgc2ltLnJlc2V0KHRydWUpO1xuICAgIHNjZW5lLmhpZGVXYXhTZWFsKCk7XG4gICAgc3luY0FsbCgpO1xuICAgIHVpLnNob3dCYW5uZXIoXG4gICAgICAnRXhlY3V0aXZlIFBvd2VyIElzIFVuY2hlY2tlZCEnLFxuICAgICAgJ05vdGljZSBFeGVjdXRpdmUgVmV0byBzdXJnaW5nIHRvd2FyZCBUeXJhbm55LiBXaXJlIEluZGVwZW5kZW50IENvdXJ0cywgTGVnaXNsYXR1cmUgJiBFbmxpZ2h0ZW5tZW50IGNoZWNrcywgdGhlbiBydW4gU3RyZXNzIFRlc3RzLicsXG4gICAgICAnZGFuZ2VyJyxcbiAgICAgIDU1MDBcbiAgICApO1xuICB9KTtcblxuICBidXMub24oJ2FjdGlvbjpyZXN0YXJ0JywgKCkgPT4ge1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgYXVkaW8ucGxheVNmeCgncGFyY2htZW50Jyk7XG4gICAgc2ltLnJlc2V0KHRydWUpO1xuICAgIHNjZW5lLmhpZGVXYXhTZWFsKCk7XG4gICAgdWkuaGlkZUJhbm5lcigpO1xuICAgIHN5bmNBbGwoKTtcbiAgfSk7XG5cbiAgYnVzLm9uKCdhY3Rpb246cGxhY2VNb2R1bGUnLCAocGF5bG9hZDogeyBzbG90SWQ6IFNsb3RJZDsgbW9kdWxlSWQ6IE1vZHVsZUlkIHwgbnVsbCB9KSA9PiB7XG4gICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBjb25zdCByZXMgPSBzaW0ucGxhY2VNb2R1bGUocGF5bG9hZC5zbG90SWQsIHBheWxvYWQubW9kdWxlSWQpO1xuICAgIGlmICghcmVzLmNoYW5nZWQpIHJldHVybjtcblxuICAgIGlmIChwYXlsb2FkLm1vZHVsZUlkKSB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdicmFzc19zbmFwJyk7XG4gICAgICBjb25zdCBtb2QgPSBNT0RVTEVfQllfSURbcGF5bG9hZC5tb2R1bGVJZF07XG4gICAgICBpZiAocmVzLmhhcm1vbml6ZWQpIHtcbiAgICAgICAgdWkuc2hvd0Jhbm5lcihcbiAgICAgICAgICBgJHttb2QubmFtZX0gV2lyZWQhYCxcbiAgICAgICAgICBgJHttb2QucGhpbG9zb3BoZXJ9XHUyMDE5cyBwcmluY2lwbGUgcmVzb25hdGVzIHdpdGggdGhpcyBpbnN0aXR1dGlvbmFsIHdpbmcuYCxcbiAgICAgICAgICAnc2FmZScsXG4gICAgICAgICAgMjQwMFxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdyZW1vdmUnKTtcbiAgICAgIGlmIChzaW0udW5jaGVja2VkVHlyYW5ueSkge1xuICAgICAgICB1aS5zaG93QmFubmVyKFxuICAgICAgICAgICdDaGVjayBSZW1vdmVkIFx1MjAxNCBUeXJhbm55IFJpc2shJyxcbiAgICAgICAgICAnUmVtb3ZpbmcgaW5zdGl0dXRpb25hbCBzYWZlZ3VhcmRzIGxldHMgRXhlY3V0aXZlIHBvd2VyIHN1cmdlIHVuY2hlY2tlZCEnLFxuICAgICAgICAgICdkYW5nZXInLFxuICAgICAgICAgIDMyMDBcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG4gICAgc3luY0FsbCgpO1xuICB9KTtcblxuICBidXMub24oJ2FjdGlvbjpydW5DcmlzaXMnLCAoKSA9PiB7XG4gICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICBjb25zdCByZXN1bHQgPSBzaW0ucnVuTmV4dENyaXNpcygpO1xuICAgIGlmICghcmVzdWx0KSByZXR1cm47XG5cbiAgICBidXMuZW1pdCgnZng6Y3Jpc2lzJywgeyBjcmlzaXM6IHJlc3VsdC5jcmlzaXMsIGhlbGQ6IHJlc3VsdC5oZWxkIH0pO1xuXG4gICAgaWYgKHJlc3VsdC5oZWxkKSB7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdnYXZlbCcpO1xuICAgICAgdWkuc2hvd0Jhbm5lcihyZXN1bHQuY3Jpc2lzLnBhc3NIZWFkbGluZSwgcmVzdWx0LmNyaXNpcy5wYXNzRGVzYywgJ3NhZmUnLCA0MjAwKTtcbiAgICB9IGVsc2Uge1xuICAgICAgYXVkaW8ucGxheVNmeCgnY3Jpc2lzX2JlbGwnKTtcbiAgICAgIGNvbnN0IG1pc3NpbmdUZXh0ID1cbiAgICAgICAgcmVzdWx0Lm1pc3NpbmdOYW1lcy5sZW5ndGggPiAwXG4gICAgICAgICAgPyBgIE1pc3Npbmc6ICR7cmVzdWx0Lm1pc3NpbmdOYW1lcy5qb2luKCcgJiAnKX0uYFxuICAgICAgICAgIDogJyc7XG4gICAgICB1aS5zaG93QmFubmVyKFxuICAgICAgICByZXN1bHQuY3Jpc2lzLmZhaWxIZWFkbGluZSxcbiAgICAgICAgYCR7cmVzdWx0LmNyaXNpcy5mYWlsRGVzY30ke21pc3NpbmdUZXh0fWAsXG4gICAgICAgICdkYW5nZXInLFxuICAgICAgICA1MjAwXG4gICAgICApO1xuICAgIH1cblxuICAgIGlmIChyZXN1bHQubmVlZHNBbWVuZG1lbnQpIHtcbiAgICAgIHVpLnNob3dBbWVuZG1lbnRNb2RhbChcbiAgICAgICAgYCR7cmVzdWx0LmNyaXNpcy50aXRsZX0gcHVzaGVkIHRoZSBzdGF0ZSBpbnRvIGRhbmdlciEgU3BlbmQgYW4gQW1lbmRtZW50IFF1aWxsIHRvIHJlc3RvcmUgYmFsYW5jZTpgXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAocmVzdWx0LmVuZGVkKSB7XG4gICAgICBpZiAoc2ltLm91dGNvbWUgPT09ICdyYXRpZmllZCcpIHtcbiAgICAgICAgYXVkaW8ucGxheVNmeCgnZ2F2ZWwnKTtcbiAgICAgICAgYnVzLmVtaXQoJ2Z4OnJhdGlmaWVkJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhdWRpby5wbGF5U2Z4KCdjb2xsYXBzZScpO1xuICAgICAgfVxuICAgIH1cbiAgICBzeW5jQWxsKCk7XG4gIH0pO1xuXG4gIGJ1cy5vbignYWN0aW9uOmFwcGx5QW1lbmRtZW50JywgKGlkOiBBbWVuZG1lbnRJZCkgPT4ge1xuICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgYXVkaW8ucGxheVNmeCgncXVpbGwnKTtcbiAgICBjb25zdCByZXMgPSBzaW0uYXBwbHlBbWVuZG1lbnQoaWQpO1xuICAgIGlmIChyZXMuYXBwbGllZCkge1xuICAgICAgaWYgKHJlcy5lbmRlZCkge1xuICAgICAgICBpZiAoc2ltLm91dGNvbWUgPT09ICdyYXRpZmllZCcpIHtcbiAgICAgICAgICBhdWRpby5wbGF5U2Z4KCdnYXZlbCcpO1xuICAgICAgICAgIGJ1cy5lbWl0KCdmeDpyYXRpZmllZCcpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGF1ZGlvLnBsYXlTZngoJ2NvbGxhcHNlJyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHVpLnNob3dCYW5uZXIoXG4gICAgICAgICAgJ0VtZXJnZW5jeSBBbWVuZG1lbnQgRW5hY3RlZCcsXG4gICAgICAgICAgJ0JhbGFuY2Ugc2hpZnRlZCEgQWRqdXN0IHlvdXIgYmx1ZXByaW50IG1vZHVsZXMgYmVmb3JlIHRoZSBuZXh0IFN0cmVzcyBUZXN0LicsXG4gICAgICAgICAgJ3NhZmUnLFxuICAgICAgICAgIDM0MDBcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG4gICAgc3luY0FsbCgpO1xuICB9KTtcblxuICBidXMub24oJ2FjdGlvbjpkaXNtaXNzQW1lbmRtZW50JywgKCkgPT4ge1xuICAgIGNvbnN0IGVuZGVkID0gc2ltLmRpc21pc3NBbWVuZG1lbnRBbmRFdmFsdWF0ZSgpO1xuICAgIGlmIChlbmRlZCkge1xuICAgICAgaWYgKHNpbS5vdXRjb21lID09PSAncmF0aWZpZWQnKSB7XG4gICAgICAgIGF1ZGlvLnBsYXlTZngoJ2dhdmVsJyk7XG4gICAgICAgIGJ1cy5lbWl0KCdmeDpyYXRpZmllZCcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYXVkaW8ucGxheVNmeCgnY29sbGFwc2UnKTtcbiAgICAgIH1cbiAgICB9XG4gICAgc3luY0FsbCgpO1xuICB9KTtcblxuICBidXMub24oJ2FjdGlvbjp0b2dnbGVNdXRlJywgKCkgPT4ge1xuICAgIGNvbnN0IG11dGVkID0gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHVpLnNldE11dGVkSWNvbihtdXRlZCk7XG4gIH0pO1xuXG4gIC8vIFNtb290aCBIVUQgZ2F1Z2UgcmVmcmVzaCBsb29wXG4gIGxldCBsYXN0UmVuZGVyZWQgPSAnJztcbiAgY29uc3QgdWlUaWNrID0gKCkgPT4ge1xuICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICBjb25zdCBrZXkgPSBgJHtzbmFwLnNjcmVlbn18JHtzbmFwLmdhdWdlcy5leGVjdXRpdmV9fCR7c25hcC5nYXVnZXMubGVnaXNsYXR1cmV9fCR7c25hcC5nYXVnZXMuanVkaWNpYXJ5fXwke3NuYXAuZ2F1Z2VzLmxpYmVydHl9fCR7c25hcC5jcmlzaXNJbmRleH18JHtzbmFwLnF1aWxsc1JlbWFpbmluZ318JHtzbmFwLm5lZWRzQW1lbmRtZW50fXwke3NuYXAuc2NvcmV9YDtcbiAgICBpZiAoa2V5ICE9PSBsYXN0UmVuZGVyZWQpIHtcbiAgICAgIGxhc3RSZW5kZXJlZCA9IGtleTtcbiAgICAgIHVpLnJlbmRlcihzbmFwKTtcbiAgICB9XG4gICAgcmVxdWVzdEFuaW1hdGlvbkZyYW1lKHVpVGljayk7XG4gIH07XG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZSh1aVRpY2spO1xuXG4gIC8vIEluaXRpYWwgcmVuZGVyXG4gIHN5bmNBbGwoKTtcblxuICAvLyBEZXRlcm1pbmlzdGljIGRlYnVnICYgcGxheXRlc3QgaGFuZGxlXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIGNvbnN0IHBsYWNlZENvdW50ID0gT2JqZWN0LnZhbHVlcyhzbmFwLnNsb3RzKS5maWx0ZXIoQm9vbGVhbikubGVuZ3RoO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBzbmFwLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNuYXAuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBzbmFwLnF1aWxsc1JlbWFpbmluZyArIChzbmFwLm91dGNvbWUgPT09ICd0eXJhbm55JyB8fCBzbmFwLm91dGNvbWUgPT09ICdjb2xsYXBzZScgPyAwIDogMSksXG4gICAgICAgIGNyaXNpc0luZGV4OiBzbmFwLmNyaXNpc0luZGV4LFxuICAgICAgICBnYXVnZXM6IHNuYXAuZ2F1Z2VzLFxuICAgICAgICBwbGFjZWRDb3VudCxcbiAgICAgICAgb3V0Y29tZTogc25hcC5vdXRjb21lLFxuICAgICAgICBwbGF5ZXI6IHsgeDogTWF0aC5yb3VuZCh3aW5kb3cuaW5uZXJXaWR0aCAvIDIpLCB5OiBNYXRoLnJvdW5kKHdpbmRvdy5pbm5lckhlaWdodCAvIDIpIH1cbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNpbS5zdGVwKGR0KTtcbiAgICAgICAgc2NlbmUuc3RlcE1hbnVhbChkdCk7XG4gICAgICB9XG4gICAgICBzeW5jQWxsKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNjZW5lLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNjZW5lLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBwbGFjZU1vZHVsZShzbG90SWQ6IFNsb3RJZCwgbW9kdWxlSWQ6IE1vZHVsZUlkIHwgbnVsbCkge1xuICAgICAgYnVzLmVtaXQoJ2FjdGlvbjpwbGFjZU1vZHVsZScsIHsgc2xvdElkLCBtb2R1bGVJZCB9KTtcbiAgICB9LFxuICAgIHJ1bkNyaXNpcygpIHtcbiAgICAgIGJ1cy5lbWl0KCdhY3Rpb246cnVuQ3Jpc2lzJyk7XG4gICAgfSxcbiAgICBhcHBseUFtZW5kbWVudChpZDogQW1lbmRtZW50SWQpIHtcbiAgICAgIGJ1cy5lbWl0KCdhY3Rpb246YXBwbHlBbWVuZG1lbnQnLCBpZCk7XG4gICAgfVxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNmeE5hbWUgPVxuICB8ICdwYXJjaG1lbnQnXG4gIHwgJ2JyYXNzX3NuYXAnXG4gIHwgJ3JlbW92ZSdcbiAgfCAncXVpbGwnXG4gIHwgJ2NyaXNpc19iZWxsJ1xuICB8ICdnYXZlbCdcbiAgfCAnY29sbGFwc2UnO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9zYWxvbl9oYXJwc2ljaG9yZC5tcDMnLFxuICBwYXJjaG1lbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3BhcmNobWVudC53YXYnLFxuICBicmFzc19zbmFwOiAnYXNzZXRzL2F1ZGlvL3NmeF9icmFzc19zbmFwLndhdicsXG4gIHJlbW92ZTogJ2Fzc2V0cy9hdWRpby9zZnhfcmVtb3ZlLndhdicsXG4gIHF1aWxsOiAnYXNzZXRzL2F1ZGlvL3NmeF9xdWlsbC53YXYnLFxuICBjcmlzaXNfYmVsbDogJ2Fzc2V0cy9hdWRpby9zZnhfY3Jpc2lzX2JlbGwud2F2JyxcbiAgZ2F2ZWw6ICdhc3NldHMvYXVkaW8vc2Z4X2dhdmVsLndhdicsXG4gIGNvbGxhcHNlOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2xsYXBzZS53YXYnXG59O1xuXG5leHBvcnQgY2xhc3MgU2Fsb25BdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3BhcmNobWVudF9hbmRfcG93ZXJfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZChUUkFDS1MpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGxvYWQgaXNzdWVzIGluIGhlYWRsZXNzIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KG5hbWU6IFNmeE5hbWUsIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyIH0pOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngobmFtZSwge1xuICAgICAgdm9sdW1lOiBvcHRzPy52b2x1bWUgPz8gMC44LFxuICAgICAgaml0dGVyOiBvcHRzPy5qaXR0ZXIgPz8gMC4wNVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBBbWVuZG1lbnREZWYsIENvbmR1aXREZWYsIENyaXNpc0RlZiwgTW9kdWxlRGVmLCBTbG90RGVmIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBNT0RVTEVTOiBNb2R1bGVEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAncmlnaHRzJyxcbiAgICBuYW1lOiAnTmF0dXJhbCBSaWdodHMgQ2hhcnRlcicsXG4gICAgc2hvcnROYW1lOiAnTmF0dXJhbCBSaWdodHMnLFxuICAgIHBoaWxvc29waGVyOiAnSm9obiBMb2NrZScsXG4gICAgZG9tYWluOiAnY2l2aWMnLFxuICAgIHByZWZlcnJlZFNsb3RzOiBbJ2NpdmljX2xlZnQnLCAnY29yZScsICdjb250cmFjdCddLFxuICAgIHNwcml0ZUtleTogJ21vZF9yaWdodHMnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9tb2RfcmlnaHRzLnBuZycsXG4gICAgY29sb3I6IDB4MjM2YjRlLFxuICAgIGhleENvbG9yOiAnIzIzNmI0ZScsXG4gICAgdG9vbHRpcDogJ1Byb3RlY3RzIGNpdGl6ZW4gbGlmZSwgbGliZXJ0eSAmIHByb3BlcnR5OyByZXNpc3RzIFVuZmFpciBBcnJlc3QgYW5kIGFuY2hvcnMgY2l2aWMgY29uc2VudC4nLFxuICAgIHJvbGVTdW1tYXJ5OiAnK0xpYmVydHksIGNoZWNrcyBFeGVjdXRpdmUgb3ZlcnJlYWNoJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdzZXBhcmF0aW9uJyxcbiAgICBuYW1lOiAnVGhyZWUtQnJhbmNoIFNlcGFyYXRpb24nLFxuICAgIHNob3J0TmFtZTogJzMtQnJhbmNoIFNwbGl0JyxcbiAgICBwaGlsb3NvcGhlcjogJ01vbnRlc3F1aWV1JyxcbiAgICBkb21haW46ICdrZXlzdG9uZScsXG4gICAgcHJlZmVycmVkU2xvdHM6IFsnY29yZSddLFxuICAgIHNwcml0ZUtleTogJ21vZF9zZXBhcmF0aW9uJyxcbiAgICBzcHJpdGVQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbW9kX3NlcGFyYXRpb24ucG5nJyxcbiAgICBjb2xvcjogMHhjNTk2MzgsXG4gICAgaGV4Q29sb3I6ICcjYzU5NjM4JyxcbiAgICB0b29sdGlwOiAnRGl2aWRlcyBzdGF0ZSBhdXRob3JpdHkgYWNyb3NzIGJyYW5jaGVzOyBjYXBzIHJ1bmF3YXkgcG93ZXIgYW5kIGNvdW50ZXJzIEVtZXJnZW5jeSBEZWNyZWVzLicsXG4gICAgcm9sZVN1bW1hcnk6ICdCYWxhbmNlcyBhbGwgMyBicmFuY2hlcywgY2FwcyBUeXJhbm55J1xuICB9LFxuICB7XG4gICAgaWQ6ICdjb3VydHMnLFxuICAgIG5hbWU6ICdJbmRlcGVuZGVudCBDb3VydHMnLFxuICAgIHNob3J0TmFtZTogJ0luZGVwLiBDb3VydHMnLFxuICAgIHBoaWxvc29waGVyOiAnSnVkaWNpYWwgQ2hlY2snLFxuICAgIGRvbWFpbjogJ2p1ZGljaWFsJyxcbiAgICBwcmVmZXJyZWRTbG90czogWydqdWQnLCAnY29yZSddLFxuICAgIHNwcml0ZUtleTogJ21vZF9jb3VydHMnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9tb2RfY291cnRzLnBuZycsXG4gICAgY29sb3I6IDB4MmE1YTk2LFxuICAgIGhleENvbG9yOiAnIzJhNWE5NicsXG4gICAgdG9vbHRpcDogJ0FkanVkaWNhdGVzIGRpc3B1dGVzIGFuZCBjaGVja3MgRXhlY3V0aXZlIFZldG87IGVzc2VudGlhbCBhZ2FpbnN0IENvcnJ1cHQgTWluaXN0ZXJzICYgVW5mYWlyIEFycmVzdC4nLFxuICAgIHJvbGVTdW1tYXJ5OiAnK0p1ZGljaWFyeSwgY2hlY2tzIEV4ZWN1dGl2ZSAmIFZldG8nXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xlZ2lzbGF0dXJlJyxcbiAgICBuYW1lOiAnRWxlY3RlZCBMZWdpc2xhdHVyZScsXG4gICAgc2hvcnROYW1lOiAnTGVnaXNsYXR1cmUnLFxuICAgIHBoaWxvc29waGVyOiAnUmVwcmVzZW50YXRpdmUnLFxuICAgIGRvbWFpbjogJ2xlZ2lzbGF0aXZlJyxcbiAgICBwcmVmZXJyZWRTbG90czogWydsZWcnXSxcbiAgICBzcHJpdGVLZXk6ICdtb2RfbGVnaXNsYXR1cmUnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9tb2RfbGVnaXNsYXR1cmUucG5nJyxcbiAgICBjb2xvcjogMHgyYjY0N2QsXG4gICAgaGV4Q29sb3I6ICcjMmI2NDdkJyxcbiAgICB0b29sdGlwOiAnQmFsYW5jZXMgdGF4YXRpb24gYW5kIGxhd21ha2luZzsgY2hlY2tzIEV4ZWN1dGl2ZSBWZXRvIGFuZCByZXNvbHZlcyBUYXggU2hvY2tzLicsXG4gICAgcm9sZVN1bW1hcnk6ICcrTGVnaXNsYXR1cmUsIGNoZWNrcyBFeGVjdXRpdmUgJiBUYXgnXG4gIH0sXG4gIHtcbiAgICBpZDogJ3ZldG8nLFxuICAgIG5hbWU6ICdFeGVjdXRpdmUgVmV0bycsXG4gICAgc2hvcnROYW1lOiAnRXhlYy4gVmV0bycsXG4gICAgcGhpbG9zb3BoZXI6ICdFeGVjdXRpdmUgQ2hlY2snLFxuICAgIGRvbWFpbjogJ2V4ZWN1dGl2ZScsXG4gICAgcHJlZmVycmVkU2xvdHM6IFsnZXhlYyddLFxuICAgIHNwcml0ZUtleTogJ21vZF92ZXRvJyxcbiAgICBzcHJpdGVQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbW9kX3ZldG8ucG5nJyxcbiAgICBjb2xvcjogMHhhODJjMjQsXG4gICAgaGV4Q29sb3I6ICcjYTgyYzI0JyxcbiAgICB0b29sdGlwOiAnQ2hlY2tzIGhhc3R5IGJpbGxzXHUyMDE0YnV0IGlmIHVuY2hlY2tlZCBieSBDb3VydHMgJiBMZWdpc2xhdHVyZSwgZnVlbHMgQWJzb2x1dGUgVHlyYW5ueSEnLFxuICAgIHJvbGVTdW1tYXJ5OiAnK0V4ZWN1dGl2ZSAoVHlyYW5ueSByaXNrIGlmIHVuY2hlY2tlZCEpJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdwcmVzcycsXG4gICAgbmFtZTogJ0ZyZWUgUHJlc3MnLFxuICAgIHNob3J0TmFtZTogJ0ZyZWUgUHJlc3MnLFxuICAgIHBoaWxvc29waGVyOiAnVm9sdGFpcmUnLFxuICAgIGRvbWFpbjogJ2NpdmljJyxcbiAgICBwcmVmZXJyZWRTbG90czogWydjaXZpY19yaWdodCddLFxuICAgIHNwcml0ZUtleTogJ21vZF9wcmVzcycsXG4gICAgc3ByaXRlUGF0aDogJ2Fzc2V0cy9zcHJpdGVzL21vZF9wcmVzcy5wbmcnLFxuICAgIGNvbG9yOiAweGI4NzMyNCxcbiAgICBoZXhDb2xvcjogJyNiODczMjQnLFxuICAgIHRvb2x0aXA6ICdFeHBvc2VzIG1pbmlzdGVyaWFsIGNvcnJ1cHRpb24gYW5kIHN0cmVuZ3RoZW5zIHB1YmxpYyBhY2NvdW50YWJpbGl0eSBhY3Jvc3MgZXZlcnkgYnJhbmNoLicsXG4gICAgcm9sZVN1bW1hcnk6ICcrTGliZXJ0eSwgZXhwb3NlcyBDb3JydXB0IE1pbmlzdGVycydcbiAgfSxcbiAge1xuICAgIGlkOiAnZ2VuZXJhbF93aWxsJyxcbiAgICBuYW1lOiAnR2VuZXJhbCBXaWxsIEFzc2VtYmx5JyxcbiAgICBzaG9ydE5hbWU6ICdHZW5lcmFsIFdpbGwnLFxuICAgIHBoaWxvc29waGVyOiAnSi4tSi4gUm91c3NlYXUnLFxuICAgIGRvbWFpbjogJ2NpdmljJyxcbiAgICBwcmVmZXJyZWRTbG90czogWydjb250cmFjdCcsICdjaXZpY19sZWZ0JywgJ2xlZyddLFxuICAgIHNwcml0ZUtleTogJ21vZF9nZW5lcmFsX3dpbGwnLFxuICAgIHNwcml0ZVBhdGg6ICdhc3NldHMvc3ByaXRlcy9tb2RfZ2VuZXJhbF93aWxsLnBuZycsXG4gICAgY29sb3I6IDB4MmM3YTZiLFxuICAgIGhleENvbG9yOiAnIzJjN2E2YicsXG4gICAgdG9vbHRpcDogJ0FsaWducyBsYXdzIHdpdGggY2l2aWMgY29uc2VudDsgYm9vc3RzIFN0YWJpbGl0eSB3aGVuIHBhaXJlZCB3aXRoIE5hdHVyYWwgUmlnaHRzICYgcmVzb2x2ZXMgVGF4IFNob2Nrcy4nLFxuICAgIHJvbGVTdW1tYXJ5OiAnK0xpYmVydHkgJiBMZWcuLCBzeW5lcmd5IHdpdGggUmlnaHRzJ1xuICB9XG5dO1xuXG5leHBvcnQgY29uc3QgTU9EVUxFX0JZX0lEOiBSZWNvcmQ8c3RyaW5nLCBNb2R1bGVEZWY+ID0gT2JqZWN0LmZyb21FbnRyaWVzKFxuICBNT0RVTEVTLm1hcCgobSkgPT4gW20uaWQsIG1dKVxuKTtcblxuZXhwb3J0IGNvbnN0IFNMT1RTOiBTbG90RGVmW10gPSBbXG4gIHsgaWQ6ICdleGVjJywgbGFiZWw6ICdFeGVjdXRpdmUgU2VhdCcsIGRvbWFpbjogJ2V4ZWN1dGl2ZScsIG54OiAwLjUsIG55OiAwLjE0LCBhY2NlbnRDb2xvcjogMHhhODJjMjQgfSxcbiAgeyBpZDogJ2xlZycsIGxhYmVsOiAnTGVnaXNsYXRpdmUgSGFsbCcsIGRvbWFpbjogJ2xlZ2lzbGF0aXZlJywgbng6IDAuMjIsIG55OiAwLjQwLCBhY2NlbnRDb2xvcjogMHgyMzRmODIgfSxcbiAgeyBpZDogJ2NvcmUnLCBsYWJlbDogJ0NvbnN0aXR1dGlvbmFsIEtleXN0b25lJywgZG9tYWluOiAna2V5c3RvbmUnLCBueDogMC41LCBueTogMC40NCwgYWNjZW50Q29sb3I6IDB4YzU5NjM4IH0sXG4gIHsgaWQ6ICdqdWQnLCBsYWJlbDogJ0p1ZGljaWFsIEJlbmNoJywgZG9tYWluOiAnanVkaWNpYWwnLCBueDogMC43OCwgbnk6IDAuNDAsIGFjY2VudENvbG9yOiAweDJhNWE5NiB9LFxuICB7IGlkOiAnY2l2aWNfbGVmdCcsIGxhYmVsOiAnQ2hhcnRlciBvZiBSaWdodHMnLCBkb21haW46ICdjaXZpYycsIG54OiAwLjI1LCBueTogMC43NCwgYWNjZW50Q29sb3I6IDB4MjM2YjRlIH0sXG4gIHsgaWQ6ICdjb250cmFjdCcsIGxhYmVsOiAnU29jaWFsIENvbnRyYWN0JywgZG9tYWluOiAnY2l2aWMnLCBueDogMC41LCBueTogMC43OCwgYWNjZW50Q29sb3I6IDB4MmM3YTZiIH0sXG4gIHsgaWQ6ICdjaXZpY19yaWdodCcsIGxhYmVsOiAnUHVibGljIEZvcnVtJywgZG9tYWluOiAnY2l2aWMnLCBueDogMC43NSwgbnk6IDAuNzQsIGFjY2VudENvbG9yOiAweGI4NzMyNCB9XG5dO1xuXG5leHBvcnQgY29uc3QgU0xPVF9CWV9JRDogUmVjb3JkPHN0cmluZywgU2xvdERlZj4gPSBPYmplY3QuZnJvbUVudHJpZXMoXG4gIFNMT1RTLm1hcCgocykgPT4gW3MuaWQsIHNdKVxuKTtcblxuZXhwb3J0IGNvbnN0IENPTkRVSVRTOiBDb25kdWl0RGVmW10gPSBbXG4gIC8vIEV4ZWN1dGl2ZSBmbG93cyBvdXR3YXJkIChjYW4gYmVjb21lIHR5cmFubnkgaWYgdW5jaGVja2VkKVxuICB7IGZyb206ICdleGVjJywgdG86ICdsZWcnLCBraW5kOiAnZXhlY3V0aXZlJyB9LFxuICB7IGZyb206ICdleGVjJywgdG86ICdqdWQnLCBraW5kOiAnZXhlY3V0aXZlJyB9LFxuICB7IGZyb206ICdleGVjJywgdG86ICdjb3JlJywga2luZDogJ2tleXN0b25lJyB9LFxuICAvLyBCcmFuY2ggY2hlY2tzIGJhY2sgdG8gRXhlY3V0aXZlICYgYWNyb3NzIHRoZSBLZXlzdG9uZVxuICB7IGZyb206ICdsZWcnLCB0bzogJ2NvcmUnLCBraW5kOiAnY2hlY2snIH0sXG4gIHsgZnJvbTogJ2p1ZCcsIHRvOiAnY29yZScsIGtpbmQ6ICdjaGVjaycgfSxcbiAgeyBmcm9tOiAnbGVnJywgdG86ICdqdWQnLCBraW5kOiAnY2hlY2snIH0sXG4gIC8vIENpdmljIGZvdW5kYXRpb24gJiBQcmVzcyBhY2NvdW50YWJpbGl0eVxuICB7IGZyb206ICdjaXZpY19sZWZ0JywgdG86ICdsZWcnLCBraW5kOiAnY2l2aWMnIH0sXG4gIHsgZnJvbTogJ2NpdmljX2xlZnQnLCB0bzogJ2NvbnRyYWN0Jywga2luZDogJ2NpdmljJyB9LFxuICB7IGZyb206ICdjb250cmFjdCcsIHRvOiAnY29yZScsIGtpbmQ6ICdrZXlzdG9uZScgfSxcbiAgeyBmcm9tOiAnY2l2aWNfcmlnaHQnLCB0bzogJ2p1ZCcsIGtpbmQ6ICdjaXZpYycgfSxcbiAgeyBmcm9tOiAnY2l2aWNfcmlnaHQnLCB0bzogJ2NvbnRyYWN0Jywga2luZDogJ2NpdmljJyB9XG5dO1xuXG5leHBvcnQgY29uc3QgQ1JJU0VTOiBDcmlzaXNEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnY29ycnVwdF9taW5pc3RlcicsXG4gICAgdGl0bGU6ICdDcmlzaXMgSTogVGhlIENvcnJ1cHQgTWluaXN0ZXInLFxuICAgIHN1bW1hcnk6ICdBIHRyZWFzdXJ5IG1pbmlzdGVyIHNpcGhvbnMgcm95YWwgZnVuZHMgYW5kIGludGltaWRhdGVzIGF1ZGl0b3JzLicsXG4gICAgcmVxdWlyZWRNb2R1bGVzOiBbJ3ByZXNzJywgJ2NvdXJ0cyddLFxuICAgIHBhc3NIZWFkbGluZTogJ0NvcnJ1cHRpb24gRXhwb3NlZCAmIFRyaWVkIScsXG4gICAgcGFzc0Rlc2M6ICdWb2x0YWlyZVx1MjAxOXMgRnJlZSBQcmVzcyBwdWJsaXNoZWQgdGhlIHNlY3JldCBsZWRnZXJzIGFuZCBJbmRlcGVuZGVudCBDb3VydHMgaW5kaWN0ZWQgdGhlIG1pbmlzdGVyLicsXG4gICAgZmFpbEhlYWRsaW5lOiAnU2NhbmRhbCBVbmNoZWNrZWQhJyxcbiAgICBmYWlsRGVzYzogJ1dpdGhvdXQgYm90aCBGcmVlIFByZXNzIGFuZCBJbmRlcGVuZGVudCBDb3VydHMsIG1pbmlzdGVyaWFsIGNvcnJ1cHRpb24gZnVlbHMgRXhlY3V0aXZlIG92ZXJyZWFjaC4nLFxuICAgIGZhaWxEZWx0YTogeyBleGVjdXRpdmU6IDIyLCBsZWdpc2xhdHVyZTogLTgsIGp1ZGljaWFyeTogLTEwLCBsaWJlcnR5OiAtMjIgfSxcbiAgICBwYXNzRGVsdGE6IHsgZXhlY3V0aXZlOiAtNCwgbGVnaXNsYXR1cmU6IDQsIGp1ZGljaWFyeTogNiwgbGliZXJ0eTogOCB9LFxuICAgIHNvdXJjZVNsb3Q6ICdleGVjJyxcbiAgICB0YXJnZXRTbG90czogWydjaXZpY19yaWdodCcsICdqdWQnLCAnY29yZSddXG4gIH0sXG4gIHtcbiAgICBpZDogJ3VuZmFpcl9hcnJlc3QnLFxuICAgIHRpdGxlOiAnQ3Jpc2lzIElJOiBVbmZhaXIgQXJyZXN0JyxcbiAgICBzdW1tYXJ5OiAnU2Fsb24gd3JpdGVycyBhcmUgc2VpemVkIGF0IG1pZG5pZ2h0IGJ5IHNlYWxlZCB3YXJyYW50IHdpdGhvdXQgdHJpYWwuJyxcbiAgICByZXF1aXJlZE1vZHVsZXM6IFsncmlnaHRzJywgJ2NvdXJ0cyddLFxuICAgIHBhc3NIZWFkbGluZTogJ05hdHVyYWwgUmlnaHRzIFVwaGVsZCEnLFxuICAgIHBhc3NEZXNjOiAnTG9ja2VcdTIwMTlzIE5hdHVyYWwgUmlnaHRzIENoYXJ0ZXIgYW5kIEluZGVwZW5kZW50IENvdXJ0cyB2b2lkZWQgdGhlIGFyYml0cmFyeSBkZXRlbnRpb24uJyxcbiAgICBmYWlsSGVhZGxpbmU6ICdBcmJpdHJhcnkgRGV0ZW50aW9uIScsXG4gICAgZmFpbERlc2M6ICdXaXRob3V0IE5hdHVyYWwgUmlnaHRzIGFuZCBJbmRlcGVuZGVudCBDb3VydHMsIGNpdGl6ZW5zIGxvc2UgbGVnYWwgcHJvdGVjdGlvbiBhZ2FpbnN0IHRoZSBjcm93bi4nLFxuICAgIGZhaWxEZWx0YTogeyBleGVjdXRpdmU6IDI0LCBsZWdpc2xhdHVyZTogLTYsIGp1ZGljaWFyeTogLTEyLCBsaWJlcnR5OiAtMjYgfSxcbiAgICBwYXNzRGVsdGE6IHsgZXhlY3V0aXZlOiAtNCwgbGVnaXNsYXR1cmU6IDMsIGp1ZGljaWFyeTogNiwgbGliZXJ0eTogMTAgfSxcbiAgICBzb3VyY2VTbG90OiAnZXhlYycsXG4gICAgdGFyZ2V0U2xvdHM6IFsnY2l2aWNfbGVmdCcsICdqdWQnLCAnY29udHJhY3QnXVxuICB9LFxuICB7XG4gICAgaWQ6ICd0YXhfc2hvY2snLFxuICAgIHRpdGxlOiAnQ3Jpc2lzIElJSTogVGhlIFRheCBTaG9jaycsXG4gICAgc3VtbWFyeTogJ0FuIGVtZXJnZW5jeSBsZXZ5IHdpdGhvdXQgY29uc2VudCBzcGFya3MgYnJlYWQgcmlvdHMgYWNyb3NzIHRoZSBwcm92aW5jZXMuJyxcbiAgICByZXF1aXJlZE1vZHVsZXM6IFsnbGVnaXNsYXR1cmUnLCAnZ2VuZXJhbF93aWxsJ10sXG4gICAgcGFzc0hlYWRsaW5lOiAnRmlzY2FsIEFjY29yZCBSZWFjaGVkIScsXG4gICAgcGFzc0Rlc2M6ICdUaGUgRWxlY3RlZCBMZWdpc2xhdHVyZSBhbmQgUm91c3NlYXVcdTIwMTlzIEdlbmVyYWwgV2lsbCBBc3NlbWJseSBuZWdvdGlhdGVkIGZhaXIgcHVibGljIHRheGF0aW9uLicsXG4gICAgZmFpbEhlYWRsaW5lOiAnVGF4IFJldm9sdCEnLFxuICAgIGZhaWxEZXNjOiAnV2l0aG91dCBhbiBFbGVjdGVkIExlZ2lzbGF0dXJlIGFuZCBHZW5lcmFsIFdpbGwgY29uc2VudCwgcHVibGljIHN0YWJpbGl0eSBmcmFjdHVyZXMuJyxcbiAgICBmYWlsRGVsdGE6IHsgZXhlY3V0aXZlOiAxNiwgbGVnaXNsYXR1cmU6IC0xNCwganVkaWNpYXJ5OiAtNCwgbGliZXJ0eTogLTI2IH0sXG4gICAgcGFzc0RlbHRhOiB7IGV4ZWN1dGl2ZTogLTIsIGxlZ2lzbGF0dXJlOiA4LCBqdWRpY2lhcnk6IDIsIGxpYmVydHk6IDEwIH0sXG4gICAgc291cmNlU2xvdDogJ2xlZycsXG4gICAgdGFyZ2V0U2xvdHM6IFsnY29udHJhY3QnLCAnY2l2aWNfbGVmdCcsICdjb3JlJ11cbiAgfSxcbiAge1xuICAgIGlkOiAnZW1lcmdlbmN5X2RlY3JlZScsXG4gICAgdGl0bGU6ICdDcmlzaXMgSVY6IEVtZXJnZW5jeSBEZWNyZWUnLFxuICAgIHN1bW1hcnk6ICdEdXJpbmcgYSBzdWNjZXNzaW9uIGNyaXNpcywgYSByZWdlbnQgbW92ZXMgdG8gZGlzc29sdmUgcGFybGlhbWVudCBhbmQgcnVsZSBhbG9uZS4nLFxuICAgIHJlcXVpcmVkTW9kdWxlczogWydzZXBhcmF0aW9uJywgJ3ZldG8nXSxcbiAgICBwYXNzSGVhZGxpbmU6ICdDb25zdGl0dXRpb25hbCBCYWxhbmNlIEhvbGRzIScsXG4gICAgcGFzc0Rlc2M6ICdNb250ZXNxdWlldVx1MjAxOXMgVGhyZWUtQnJhbmNoIFNlcGFyYXRpb24gY29udGFpbmVkIHRoZSBFeGVjdXRpdmUgVmV0byBhbmQgYmxvY2tlZCBhYnNvbHV0ZSBydWxlLicsXG4gICAgZmFpbEhlYWRsaW5lOiAnRXhlY3V0aXZlIFNlaXp1cmUhJyxcbiAgICBmYWlsRGVzYzogJ1dpdGhvdXQgVGhyZWUtQnJhbmNoIFNlcGFyYXRpb24gY2hlY2tpbmcgRXhlY3V0aXZlIGF1dGhvcml0eSwgdGhlIHN0YXRlIGx1cmNoZXMgdG93YXJkIFR5cmFubnkhJyxcbiAgICBmYWlsRGVsdGE6IHsgZXhlY3V0aXZlOiAzMCwgbGVnaXNsYXR1cmU6IC0xNCwganVkaWNpYXJ5OiAtMTIsIGxpYmVydHk6IC0yMCB9LFxuICAgIHBhc3NEZWx0YTogeyBleGVjdXRpdmU6IC02LCBsZWdpc2xhdHVyZTogNiwganVkaWNpYXJ5OiA2LCBsaWJlcnR5OiAxMCB9LFxuICAgIHNvdXJjZVNsb3Q6ICdleGVjJyxcbiAgICB0YXJnZXRTbG90czogWydjb3JlJywgJ2xlZycsICdqdWQnXVxuICB9XG5dO1xuXG5leHBvcnQgY29uc3QgQU1FTkRNRU5UUzogQW1lbmRtZW50RGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ2RlYmF0ZScsXG4gICAgdGl0bGU6ICdEZWJhdGUgQ2xhdXNlcycsXG4gICAgdGFjdGljOiAnTGVnaXNsYXRpdmUgQmFyZ2FpbmluZycsXG4gICAgZGVzY3JpcHRpb246ICdDb252ZW5lIGZsb29yIGRlYmF0ZXMgdG8gY29kaWZ5IHN0YXR1dG9yeSBjaGVja3Mgb24gZXhlY3V0aXZlIGF1dGhvcml0eSBhbmQgcmVzdG9yZSBwYXJsaWFtZW50YXJ5IHZvaWNlLicsXG4gICAgZWZmZWN0VGV4dDogJ0V4ZWMgLTE4ICB8ICBMZWcgKzEyICB8ICBMaWJlcnR5ICsxMCcsXG4gICAgZGVsdGE6IHsgZXhlY3V0aXZlOiAtMTgsIGxlZ2lzbGF0dXJlOiAxMiwganVkaWNpYXJ5OiA0LCBsaWJlcnR5OiAxMCB9XG4gIH0sXG4gIHtcbiAgICBpZDogJ2RlY3JlZScsXG4gICAgdGl0bGU6ICdJc3N1ZSBEZWNyZWUnLFxuICAgIHRhY3RpYzogJ0V4ZWN1dGl2ZSBPdmVycmlkZScsXG4gICAgZGVzY3JpcHRpb246ICdJbXBvc2UgZW1lcmdlbmN5IG9yZGVyIGZyb20gdGhlIHRocm9uZVx1MjAxNHN0YWJpbGl6ZXMgdW5yZXN0IHN3aWZ0bHksIGJ1dCBjb25jZW50cmF0ZXMgRXhlY3V0aXZlIHBvd2VyLicsXG4gICAgZWZmZWN0VGV4dDogJ0V4ZWMgKzE0ICB8ICBMZWcgLTEwICB8ICBMaWJlcnR5ICsxNCcsXG4gICAgZGVsdGE6IHsgZXhlY3V0aXZlOiAxNCwgbGVnaXNsYXR1cmU6IC0xMCwganVkaWNpYXJ5OiAtNCwgbGliZXJ0eTogMTQgfVxuICB9LFxuICB7XG4gICAgaWQ6ICdhY2NvcmRzJyxcbiAgICB0aXRsZTogJ0Zvcm0gQWNjb3JkcycsXG4gICAgdGFjdGljOiAnUHVibGljIENhbXBhaWduJyxcbiAgICBkZXNjcmlwdGlvbjogJ1B1Ymxpc2ggYSBjaXZpYyBtYW5pZmVzdG8gdW5pdGluZyBzYWxvbnMsIGp1cmlzdHMsIGFuZCBjaXRpemVucyBhcm91bmQgc2hhcmVkIGNvbnN0aXR1dGlvbmFsIGxpYmVydGllcy4nLFxuICAgIGVmZmVjdFRleHQ6ICdFeGVjIC0xMiAgfCAgSnVkICs4ICB8ICBMaWJlcnR5ICsyMCcsXG4gICAgZGVsdGE6IHsgZXhlY3V0aXZlOiAtMTIsIGxlZ2lzbGF0dXJlOiA0LCBqdWRpY2lhcnk6IDgsIGxpYmVydHk6IDIwIH1cbiAgfVxuXTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHsgQ09ORFVJVFMsIE1PRFVMRV9CWV9JRCwgTU9EVUxFUywgU0xPVFMgfSBmcm9tICcuLi9kYXRhJztcbmltcG9ydCB7IENvbnN0aXR1dGlvblNpbSB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgQ3Jpc2lzRGVmLCBNb2R1bGVJZCwgU2xvdERlZiwgU2xvdElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgU2xvdFZpc3VhbCB7XG4gIGRlZjogU2xvdERlZjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBoaXRab25lOiBQaGFzZXIuR2FtZU9iamVjdHMuWm9uZTtcbiAgbGFiZWxUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgc3ViVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlIHwgbnVsbDtcbiAgcGxhY2VkSWQ6IE1vZHVsZUlkIHwgbnVsbDtcbn1cblxuaW50ZXJmYWNlIENyaXNpc1B1bHNlIHtcbiAgZnJvbTogU2xvdElkO1xuICB0bzogU2xvdElkO1xuICB0OiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRmxvYXRpbmdDYWxsb3V0IHtcbiAgdGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNhbG9uU2NlbmVEZXBzIHtcbiAgc2ltOiBDb25zdGl0dXRpb25TaW07XG4gIGJ1czogRXZlbnRFbWl0dGVyO1xufVxuXG5leHBvcnQgY2xhc3MgU2Fsb25TY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogQ29uc3RpdHV0aW9uU2ltO1xuICBwcml2YXRlIGJ1cyE6IEV2ZW50RW1pdHRlcjtcblxuICBwcml2YXRlIGJnSW1hZ2UhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY2FuZGxlTGVmdCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBjYW5kbGVSaWdodCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBibHVlcHJpbnRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZmxvd0dmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBzbG90R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNlYWxTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG5cbiAgcHJpdmF0ZSBzbG90VmlzdWFsczogTWFwPFNsb3RJZCwgU2xvdFZpc3VhbD4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgcHVsc2VzOiBDcmlzaXNQdWxzZVtdID0gW107XG4gIHByaXZhdGUgY2FsbG91dHM6IEZsb2F0aW5nQ2FsbG91dFtdID0gW107XG4gIHByaXZhdGUgc2VsZWN0ZWRNb2R1bGU6IE1vZHVsZUlkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaG92ZXJlZFNsb3Q6IFNsb3RJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdnaW5nRnJvbVNsb3Q6IFNsb3RJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdHaG9zdDogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSBmbG93VGltZSA9IDA7XG4gIHByaXZhdGUgc2hha2VUaW1lciA9IDA7XG4gIHByaXZhdGUgc2hha2VJbnRlbnNpdHkgPSAwO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHBsYXlSZWN0ID0geyB4OiAwLCB5OiAwLCB3OiA4MDAsIGg6IDQ1MCB9O1xuXG4gIGNvbnN0cnVjdG9yKGRlcHM6IFNhbG9uU2NlbmVEZXBzKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdTYWxvblNjZW5lJyB9KTtcbiAgICB0aGlzLnNpbSA9IGRlcHMuc2ltO1xuICAgIHRoaXMuYnVzID0gZGVwcy5idXM7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhPzogUGFydGlhbDxTYWxvblNjZW5lRGVwcz4pOiB2b2lkIHtcbiAgICBpZiAoZGF0YT8uc2ltKSB0aGlzLnNpbSA9IGRhdGEuc2ltO1xuICAgIGlmIChkYXRhPy5idXMpIHRoaXMuYnVzID0gZGF0YS5idXM7XG4gICAgdGhpcy5zbG90VmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMucHVsc2VzID0gW107XG4gICAgdGhpcy5jYWxsb3V0cyA9IFtdO1xuICAgIHRoaXMuc2VsZWN0ZWRNb2R1bGUgPSBudWxsO1xuICAgIHRoaXMuaG92ZXJlZFNsb3QgPSBudWxsO1xuICAgIHRoaXMuZHJhZ2dpbmdGcm9tU2xvdCA9IG51bGw7XG4gICAgdGhpcy5kcmFnR2hvc3QgPSBudWxsO1xuICAgIHRoaXMuZmxvd1RpbWUgPSAwO1xuICAgIHRoaXMuc2hha2VUaW1lciA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2Fsb25fZGVzaycsICdhc3NldHMvYmFja2dyb3VuZHMvc2Fsb25fZGVzay5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dheF9zZWFsJywgJ2Fzc2V0cy9zcHJpdGVzL3dheF9zZWFsLnBuZycpO1xuICAgIGZvciAoY29uc3QgbW9kIG9mIE1PRFVMRVMpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZShtb2Quc3ByaXRlS2V5LCBtb2Quc3ByaXRlUGF0aCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnc2Fsb25fZGVzaycpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdWJ0bGUgY2FuZGxlbGl0IGZsaWNrZXIgb3ZlcmxheXMgaW4gdG9wIGNvcm5lcnNcbiAgICB0aGlzLmNhbmRsZUxlZnQgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEpO1xuICAgIHRoaXMuY2FuZGxlUmlnaHQgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEpO1xuXG4gICAgLy8gQmx1ZXByaW50IGVuZ3JhdmVkIGd1aWRlcyAmIGNvbmR1aXRzXG4gICAgdGhpcy5ibHVlcHJpbnRHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuZmxvd0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG4gICAgdGhpcy5zbG90R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIENyZWF0ZSBpbnRlcmFjdGl2ZSBzbG90c1xuICAgIGZvciAoY29uc3QgZGVmIG9mIFNMT1RTKSB7XG4gICAgICBjb25zdCBoaXRab25lID0gdGhpcy5hZGQuem9uZSgwLCAwLCA5MCwgOTApLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KS5zZXREZXB0aCgxMCk7XG4gICAgICBjb25zdCBsYWJlbFRleHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAwLCBkZWYubGFiZWwsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzNhMjQxNCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDYsIDIzNiwgMjEyLCAwLjg2KScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH1cbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAgIC5zZXREZXB0aCg4KTtcblxuICAgICAgY29uc3Qgc3ViVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgICBjb2xvcjogJyM1ZjQzMmMnXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwKVxuICAgICAgICAuc2V0RGVwdGgoOCk7XG5cbiAgICAgIGNvbnN0IHN2OiBTbG90VmlzdWFsID0ge1xuICAgICAgICBkZWYsXG4gICAgICAgIHg6IDAsXG4gICAgICAgIHk6IDAsXG4gICAgICAgIHJhZGl1czogNDAsXG4gICAgICAgIGhpdFpvbmUsXG4gICAgICAgIGxhYmVsVGV4dCxcbiAgICAgICAgc3ViVGV4dCxcbiAgICAgICAgc3ByaXRlOiBudWxsLFxuICAgICAgICBwbGFjZWRJZDogbnVsbFxuICAgICAgfTtcbiAgICAgIHRoaXMuc2xvdFZpc3VhbHMuc2V0KGRlZi5pZCwgc3YpO1xuXG4gICAgICBoaXRab25lLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgICAgdGhpcy5ob3ZlcmVkU2xvdCA9IGRlZi5pZDtcbiAgICAgICAgY29uc3QgcGxhY2VkID0gdGhpcy5zaW0uc2xvdHNbZGVmLmlkXTtcbiAgICAgICAgaWYgKHBsYWNlZCkge1xuICAgICAgICAgIHRoaXMuYnVzLmVtaXQoJ3VpOmhvdmVyTW9kdWxlJywgcGxhY2VkKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmhvdmVyZWRTbG90ID09PSBkZWYuaWQpIHtcbiAgICAgICAgICB0aGlzLmhvdmVyZWRTbG90ID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICBjb25zdCBjdXJyZW50ID0gdGhpcy5zaW0uc2xvdHNbZGVmLmlkXTtcbiAgICAgICAgaWYgKHRoaXMuc2VsZWN0ZWRNb2R1bGUpIHtcbiAgICAgICAgICAvLyBQbGFjZSBzZWxlY3RlZCBtb2R1bGUgaW50byB0aGlzIHNsb3RcbiAgICAgICAgICB0aGlzLmJ1cy5lbWl0KCdhY3Rpb246cGxhY2VNb2R1bGUnLCB7IHNsb3RJZDogZGVmLmlkLCBtb2R1bGVJZDogdGhpcy5zZWxlY3RlZE1vZHVsZSB9KTtcbiAgICAgICAgICB0aGlzLnNlbGVjdGVkTW9kdWxlID0gbnVsbDtcbiAgICAgICAgICB0aGlzLmJ1cy5lbWl0KCd1aTpzZWxlY3RNb2R1bGUnLCBudWxsKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGN1cnJlbnQpIHtcbiAgICAgICAgICAvLyBCZWdpbiBwb3RlbnRpYWwgZHJhZyBmcm9tIHNsb3Q7IGlmIHJlbGVhc2VkIG9uIHNhbWUgc2xvdCB3aXRob3V0IG1vdmluZywgcmVtb3ZlIG1vZHVsZVxuICAgICAgICAgIHRoaXMuZHJhZ2dpbmdGcm9tU2xvdCA9IGRlZi5pZDtcbiAgICAgICAgICB0aGlzLmRyYWdHaG9zdD8uZGVzdHJveSgpO1xuICAgICAgICAgIGNvbnN0IG1vZERlZiA9IE1PRFVMRV9CWV9JRFtjdXJyZW50XTtcbiAgICAgICAgICB0aGlzLmRyYWdHaG9zdCA9IHRoaXMuYWRkXG4gICAgICAgICAgICAuaW1hZ2UocG9pbnRlci54LCBwb2ludGVyLnksIG1vZERlZi5zcHJpdGVLZXkpXG4gICAgICAgICAgICAuc2V0RGlzcGxheVNpemUoc3YucmFkaXVzICogMS45LCBzdi5yYWRpdXMgKiAxLjkpXG4gICAgICAgICAgICAuc2V0QWxwaGEoMC44NSlcbiAgICAgICAgICAgIC5zZXREZXB0aCgyNSk7XG4gICAgICAgICAgdGhpcy5idXMuZW1pdCgndWk6aG92ZXJNb2R1bGUnLCBjdXJyZW50KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gUG9pbnRlciBtb3ZlIC8gdXAgZm9yIGRyYWdnaW5nIGJldHdlZW4gc2xvdHNcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuZHJhZ0dob3N0ICYmIHRoaXMuZHJhZ2dpbmdGcm9tU2xvdCkge1xuICAgICAgICB0aGlzLmRyYWdHaG9zdC5zZXRQb3NpdGlvbihwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5kcmFnZ2luZ0Zyb21TbG90KSByZXR1cm47XG4gICAgICBjb25zdCBmcm9tU2xvdCA9IHRoaXMuZHJhZ2dpbmdGcm9tU2xvdDtcbiAgICAgIGNvbnN0IG1vdmVkTW9kID0gdGhpcy5zaW0uc2xvdHNbZnJvbVNsb3RdO1xuICAgICAgdGhpcy5kcmFnZ2luZ0Zyb21TbG90ID0gbnVsbDtcbiAgICAgIHRoaXMuZHJhZ0dob3N0Py5kZXN0cm95KCk7XG4gICAgICB0aGlzLmRyYWdHaG9zdCA9IG51bGw7XG5cbiAgICAgIGlmICghbW92ZWRNb2QgfHwgdGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGNvbnN0IHRhcmdldFNsb3QgPSB0aGlzLmZpbmROZWFyZXN0U2xvdChwb2ludGVyLngsIHBvaW50ZXIueSwgMS4zNSk7XG4gICAgICBpZiAodGFyZ2V0U2xvdCAmJiB0YXJnZXRTbG90ICE9PSBmcm9tU2xvdCkge1xuICAgICAgICB0aGlzLmJ1cy5lbWl0KCdhY3Rpb246cGxhY2VNb2R1bGUnLCB7IHNsb3RJZDogdGFyZ2V0U2xvdCwgbW9kdWxlSWQ6IG1vdmVkTW9kIH0pO1xuICAgICAgfSBlbHNlIGlmICghdGFyZ2V0U2xvdCB8fCB0YXJnZXRTbG90ID09PSBmcm9tU2xvdCkge1xuICAgICAgICAvLyBDbGljay90YXAgb24gYSBwbGFjZWQgc2xvdCByZW1vdmVzIGl0IHNvIHBsYXllcnMgY2FuIGltbWVkaWF0ZWx5IHRlc3QgcmVtb3ZpbmcgY2hlY2tzIVxuICAgICAgICB0aGlzLmJ1cy5lbWl0KCdhY3Rpb246cGxhY2VNb2R1bGUnLCB7IHNsb3RJZDogZnJvbVNsb3QsIG1vZHVsZUlkOiBudWxsIH0pO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gV2F4IHNlYWwgc3ByaXRlIGZvciByYXRpZmljYXRpb24gc3RhbXAgYW5pbWF0aW9uXG4gICAgdGhpcy5zZWFsU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAnd2F4X3NlYWwnKVxuICAgICAgLnNldERlcHRoKDIyKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpXG4gICAgICAuc2V0QWxwaGEoMCk7XG5cbiAgICAvLyBCdXMgbGlzdGVuZXJzIGZyb20gVUkgLyBtYWluXG4gICAgY29uc3Qgb25TZWxlY3QgPSAobW9kSWQ6IE1vZHVsZUlkIHwgbnVsbCkgPT4ge1xuICAgICAgdGhpcy5zZWxlY3RlZE1vZHVsZSA9IG1vZElkO1xuICAgIH07XG4gICAgY29uc3Qgb25TeW5jID0gKCkgPT4ge1xuICAgICAgdGhpcy5zeW5jU2xvdFNwcml0ZXMoKTtcbiAgICB9O1xuICAgIGNvbnN0IG9uQ3Jpc2lzRWZmZWN0ID0gKHBheWxvYWQ6IHsgY3Jpc2lzOiBDcmlzaXNEZWY7IGhlbGQ6IGJvb2xlYW4gfSkgPT4ge1xuICAgICAgdGhpcy50cmlnZ2VyQ3Jpc2lzUHVsc2VzKHBheWxvYWQuY3Jpc2lzLCBwYXlsb2FkLmhlbGQpO1xuICAgIH07XG4gICAgY29uc3Qgb25SYXRpZmllZCA9ICgpID0+IHtcbiAgICAgIHRoaXMucGxheVdheFNlYWxBbmltYXRpb24oKTtcbiAgICB9O1xuICAgIGNvbnN0IG9uRHJvcEZyb21UcmF5ID0gKHBheWxvYWQ6IHsgY2xpZW50WDogbnVtYmVyOyBjbGllbnRZOiBudW1iZXI7IG1vZHVsZUlkOiBNb2R1bGVJZCB9KSA9PiB7XG4gICAgICBjb25zdCByZWN0ID0gdGhpcy5nYW1lLmNhbnZhcy5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKTtcbiAgICAgIGNvbnN0IHggPSAoKHBheWxvYWQuY2xpZW50WCAtIHJlY3QubGVmdCkgLyByZWN0LndpZHRoKSAqIHRoaXMuc2NhbGUud2lkdGg7XG4gICAgICBjb25zdCB5ID0gKChwYXlsb2FkLmNsaWVudFkgLSByZWN0LnRvcCkgLyByZWN0LmhlaWdodCkgKiB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICAgIGNvbnN0IHNsb3QgPSB0aGlzLmZpbmROZWFyZXN0U2xvdCh4LCB5LCAxLjY1KTtcbiAgICAgIGlmIChzbG90KSB7XG4gICAgICAgIHRoaXMuYnVzLmVtaXQoJ2FjdGlvbjpwbGFjZU1vZHVsZScsIHsgc2xvdElkOiBzbG90LCBtb2R1bGVJZDogcGF5bG9hZC5tb2R1bGVJZCB9KTtcbiAgICAgICAgdGhpcy5zZWxlY3RlZE1vZHVsZSA9IG51bGw7XG4gICAgICAgIHRoaXMuYnVzLmVtaXQoJ3VpOnNlbGVjdE1vZHVsZScsIG51bGwpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICB0aGlzLmJ1cy5vbigndWk6c2VsZWN0TW9kdWxlJywgb25TZWxlY3QpO1xuICAgIHRoaXMuYnVzLm9uKCdzaW06dXBkYXRlZCcsIG9uU3luYyk7XG4gICAgdGhpcy5idXMub24oJ2Z4OmNyaXNpcycsIG9uQ3Jpc2lzRWZmZWN0KTtcbiAgICB0aGlzLmJ1cy5vbignZng6cmF0aWZpZWQnLCBvblJhdGlmaWVkKTtcbiAgICB0aGlzLmJ1cy5vbigndWk6ZHJvcEZyb21UcmF5Jywgb25Ecm9wRnJvbVRyYXkpO1xuXG4gICAgY29uc3Qgb25SZXNpemUgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgb25SZXNpemUpO1xuICAgICAgdGhpcy5idXMub2ZmKCd1aTpzZWxlY3RNb2R1bGUnLCBvblNlbGVjdCk7XG4gICAgICB0aGlzLmJ1cy5vZmYoJ3NpbTp1cGRhdGVkJywgb25TeW5jKTtcbiAgICAgIHRoaXMuYnVzLm9mZignZng6Y3Jpc2lzJywgb25DcmlzaXNFZmZlY3QpO1xuICAgICAgdGhpcy5idXMub2ZmKCdmeDpyYXRpZmllZCcsIG9uUmF0aWZpZWQpO1xuICAgICAgdGhpcy5idXMub2ZmKCd1aTpkcm9wRnJvbVRyYXknLCBvbkRyb3BGcm9tVHJheSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5zeW5jU2xvdFNwcml0ZXMoKTtcbiAgICB0aGlzLmJ1cy5lbWl0KCdzY2VuZTpyZWFkeScpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICB9XG5cbiAgcHVibGljIHN0ZXBNYW51YWwoZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmFkdmFuY2VWaXN1YWxzKGR0U2Vjb25kcyk7XG4gIH1cblxuICBwdWJsaWMgZmluZE5lYXJlc3RTbG90KHg6IG51bWJlciwgeTogbnVtYmVyLCByYWRpdXNNdWx0ID0gMS4zKTogU2xvdElkIHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IFNsb3RJZCB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgW2lkLCBzdl0gb2YgdGhpcy5zbG90VmlzdWFscykge1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeCwgeSwgc3YueCwgc3YueSk7XG4gICAgICBpZiAoZCA8PSBzdi5yYWRpdXMgKiByYWRpdXNNdWx0ICYmIGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3QgPSBpZDtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIGJlc3Q7XG4gIH1cblxuICBwdWJsaWMgbGF5b3V0KHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmJnSW1hZ2UpIHJldHVybjtcblxuICAgIC8vIENvdmVyLXNjYWxlIHNhbG9uIGRlc2sgYmFja2dyb3VuZFxuICAgIGNvbnN0IHRleFcgPSAyMDQ4O1xuICAgIGNvbnN0IHRleEggPSAxMDI0O1xuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgod2lkdGggLyB0ZXhXLCBoZWlnaHQgLyB0ZXhIKTtcbiAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24od2lkdGggLyAyLCBoZWlnaHQgLyAyKS5zZXRTY2FsZShzY2FsZSk7XG5cbiAgICAvLyBTYWZlIHBsYXlmaWVsZCBiZXR3ZWVuIFRvcCBIVUQgYmFyIGFuZCBCb3R0b20gVG9vbHRpcCArIE1vZHVsZSBUcmF5XG4gICAgY29uc3QgY29tcGFjdEggPSBoZWlnaHQgPCA0ODA7XG4gICAgY29uc3QgdG9wU2FmZSA9IGNvbXBhY3RIID8gNDggOiA3NDtcbiAgICBjb25zdCBib3R0b21TYWZlID0gY29tcGFjdEggPyAxMTYgOiAxODI7XG4gICAgY29uc3Qgc2lkZVNhZmUgPSBNYXRoLm1heCgyNCwgd2lkdGggKiAwLjA4KTtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDMwMCwgd2lkdGggLSBzaWRlU2FmZSAqIDIpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDE3MCwgaGVpZ2h0IC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuICAgIGNvbnN0IGJvYXJkVyA9IE1hdGgubWluKGF2YWlsVywgYXZhaWxIICogMi4wNSwgOTIwKTtcbiAgICBjb25zdCBib2FyZEggPSBhdmFpbEg7XG5cbiAgICB0aGlzLnBsYXlSZWN0ID0ge1xuICAgICAgeDogKHdpZHRoIC0gYm9hcmRXKSAvIDIsXG4gICAgICB5OiB0b3BTYWZlLFxuICAgICAgdzogYm9hcmRXLFxuICAgICAgaDogYm9hcmRIXG4gICAgfTtcblxuICAgIGNvbnN0IHNsb3RSYWRpdXMgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbihib2FyZFcgKiAwLjA1MiwgYm9hcmRIICogMC4xMSksIDIyLCA0Mik7XG4gICAgY29uc3QgbGFiZWxTaXplID0gY29tcGFjdEggPyAnMTBweCcgOiB3aWR0aCA8IDkwMCA/ICcxMXB4JyA6ICcxM3B4JztcblxuICAgIGZvciAoY29uc3QgWywgc3ZdIG9mIHRoaXMuc2xvdFZpc3VhbHMpIHtcbiAgICAgIHN2LnggPSB0aGlzLnBsYXlSZWN0LnggKyBzdi5kZWYubnggKiB0aGlzLnBsYXlSZWN0Lnc7XG4gICAgICBzdi55ID0gdGhpcy5wbGF5UmVjdC55ICsgc3YuZGVmLm55ICogdGhpcy5wbGF5UmVjdC5oO1xuICAgICAgc3YucmFkaXVzID0gc2xvdFJhZGl1cztcblxuICAgICAgc3YuaGl0Wm9uZS5zZXRQb3NpdGlvbihzdi54LCBzdi55KTtcbiAgICAgIHN2LmhpdFpvbmUuc2V0U2l6ZShzbG90UmFkaXVzICogMi4zLCBzbG90UmFkaXVzICogMi4zKTtcblxuICAgICAgc3YubGFiZWxUZXh0XG4gICAgICAgIC5zZXRGb250U2l6ZShsYWJlbFNpemUpXG4gICAgICAgIC5zZXRQb3NpdGlvbihzdi54LCBzdi55ICsgc2xvdFJhZGl1cyArIChjb21wYWN0SCA/IDMgOiA2KSk7XG4gICAgICBzdi5zdWJUZXh0XG4gICAgICAgIC5zZXRQb3NpdGlvbihzdi54LCBzdi55ICsgc2xvdFJhZGl1cyArIChjb21wYWN0SCA/IDE2IDogMjQpKVxuICAgICAgICAuc2V0VmlzaWJsZSghY29tcGFjdEgpO1xuXG4gICAgICBpZiAoc3Yuc3ByaXRlKSB7XG4gICAgICAgIHN2LnNwcml0ZS5zZXRQb3NpdGlvbihzdi54LCBzdi55KS5zZXREaXNwbGF5U2l6ZShzbG90UmFkaXVzICogMS45Miwgc2xvdFJhZGl1cyAqIDEuOTIpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLnNlYWxTcHJpdGUpIHtcbiAgICAgIHRoaXMuc2VhbFNwcml0ZS5zZXRQb3NpdGlvbih3aWR0aCAvIDIsIHRoaXMucGxheVJlY3QueSArIHRoaXMucGxheVJlY3QuaCAqIDAuNDgpO1xuICAgIH1cblxuICAgIHRoaXMuZHJhd1N0YXRpY0JsdWVwcmludCgpO1xuICB9XG5cbiAgcHVibGljIHN5bmNTbG90U3ByaXRlcygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2xvdFZpc3VhbHMuc2l6ZSkgcmV0dXJuO1xuICAgIGZvciAoY29uc3QgW3Nsb3RJZCwgc3ZdIG9mIHRoaXMuc2xvdFZpc3VhbHMpIHtcbiAgICAgIGNvbnN0IG1vZElkID0gdGhpcy5zaW0uc2xvdHNbc2xvdElkXTtcbiAgICAgIGlmIChzdi5wbGFjZWRJZCA9PT0gbW9kSWQpIGNvbnRpbnVlO1xuXG4gICAgICBzdi5wbGFjZWRJZCA9IG1vZElkO1xuICAgICAgaWYgKHN2LnNwcml0ZSkge1xuICAgICAgICBzdi5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICBzdi5zcHJpdGUgPSBudWxsO1xuICAgICAgfVxuXG4gICAgICBpZiAobW9kSWQpIHtcbiAgICAgICAgY29uc3QgbW9kID0gTU9EVUxFX0JZX0lEW21vZElkXTtcbiAgICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2Uoc3YueCwgc3YueSwgbW9kLnNwcml0ZUtleSlcbiAgICAgICAgICAuc2V0RGlzcGxheVNpemUoc3YucmFkaXVzICogMS45Miwgc3YucmFkaXVzICogMS45MilcbiAgICAgICAgICAuc2V0RGVwdGgoNyk7XG5cbiAgICAgICAgLy8gVGFjdGlsZSBicmFzcyBzbmFwLWluIHBvcCB0d2VlblxuICAgICAgICBjb25zdCB0YXJnZXRTY2FsZVggPSBpbWcuc2NhbGVYO1xuICAgICAgICBjb25zdCB0YXJnZXRTY2FsZVkgPSBpbWcuc2NhbGVZO1xuICAgICAgICBpbWcuc2V0U2NhbGUodGFyZ2V0U2NhbGVYICogMS4yNCwgdGFyZ2V0U2NhbGVZICogMS4yNCk7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogaW1nLFxuICAgICAgICAgIHNjYWxlWDogdGFyZ2V0U2NhbGVYLFxuICAgICAgICAgIHNjYWxlWTogdGFyZ2V0U2NhbGVZLFxuICAgICAgICAgIGR1cmF0aW9uOiAxODAsXG4gICAgICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCdcbiAgICAgICAgfSk7XG5cbiAgICAgICAgc3Yuc3ByaXRlID0gaW1nO1xuICAgICAgICBzdi5zdWJUZXh0LnNldFRleHQobW9kLnNob3J0TmFtZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzdi5zdWJUZXh0LnNldFRleHQoJycpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1N0YXRpY0JsdWVwcmludCgpOiB2b2lkIHtcbiAgICB0aGlzLmJsdWVwcmludEdmeC5jbGVhcigpO1xuICAgIGNvbnN0IHsgeCwgeSwgdywgaCB9ID0gdGhpcy5wbGF5UmVjdDtcbiAgICBjb25zdCBjeCA9IHggKyB3ICogMC41O1xuICAgIGNvbnN0IGN5ID0geSArIGggKiAwLjQ4O1xuXG4gICAgLy8gU3VidGxlIG5lb2NsYXNzaWNhbCBhcmNoaXRlY3R1cmFsIGRyYWZ0aW5nIHJpbmdzICYgYnJhc3MgZGl2aWRlcnNcbiAgICB0aGlzLmJsdWVwcmludEdmeC5saW5lU3R5bGUoMS41LCAweDhiNjczMywgMC4yOCk7XG4gICAgdGhpcy5ibHVlcHJpbnRHZnguc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgTWF0aC5taW4odywgaCkgKiAwLjQxKTtcbiAgICB0aGlzLmJsdWVwcmludEdmeC5saW5lU3R5bGUoMSwgMHg2ZTRlMWMsIDAuMjIpO1xuICAgIHRoaXMuYmx1ZXByaW50R2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIE1hdGgubWluKHcsIGgpICogMC4yNCk7XG5cbiAgICAvLyBTdWJ0bGUgYXJjaGl0ZWN0dXJhbCBmcmFtaW5nIGxpbmVzIGNvbm5lY3RpbmcgdGhlIDMtYnJhbmNoIHRyaWFuZ2xlXG4gICAgY29uc3QgZXhlYyA9IHRoaXMuc2xvdFZpc3VhbHMuZ2V0KCdleGVjJyk7XG4gICAgY29uc3QgbGVnID0gdGhpcy5zbG90VmlzdWFscy5nZXQoJ2xlZycpO1xuICAgIGNvbnN0IGp1ZCA9IHRoaXMuc2xvdFZpc3VhbHMuZ2V0KCdqdWQnKTtcbiAgICBpZiAoZXhlYyAmJiBsZWcgJiYganVkKSB7XG4gICAgICB0aGlzLmJsdWVwcmludEdmeC5saW5lU3R5bGUoMS41LCAweDdjNWIyYiwgMC4yNCk7XG4gICAgICB0aGlzLmJsdWVwcmludEdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuYmx1ZXByaW50R2Z4Lm1vdmVUbyhleGVjLngsIGV4ZWMueSk7XG4gICAgICB0aGlzLmJsdWVwcmludEdmeC5saW5lVG8obGVnLngsIGxlZy55KTtcbiAgICAgIHRoaXMuYmx1ZXByaW50R2Z4LmxpbmVUbyhqdWQueCwganVkLnkpO1xuICAgICAgdGhpcy5ibHVlcHJpbnRHZnguY2xvc2VQYXRoKCk7XG4gICAgICB0aGlzLmJsdWVwcmludEdmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQ3Jpc2lzUHVsc2VzKGNyaXNpczogQ3Jpc2lzRGVmLCBoZWxkOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgY29sb3IgPSBoZWxkID8gMHgyZTk0NjggOiAweGQ0MzgyYztcbiAgICBmb3IgKGNvbnN0IHRhcmdldCBvZiBjcmlzaXMudGFyZ2V0U2xvdHMpIHtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICAgIHRoaXMucHVsc2VzLnB1c2goe1xuICAgICAgICAgIGZyb206IGNyaXNpcy5zb3VyY2VTbG90LFxuICAgICAgICAgIHRvOiB0YXJnZXQsXG4gICAgICAgICAgdDogLWkgKiAwLjIyLFxuICAgICAgICAgIHNwZWVkOiBoZWxkID8gMS4xNSA6IDEuNTUsXG4gICAgICAgICAgY29sb3IsXG4gICAgICAgICAgcmFkaXVzOiBoZWxkID8gNyA6IDEwXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICghaGVsZCkge1xuICAgICAgdGhpcy5zaGFrZVRpbWVyID0gMC40MjtcbiAgICAgIHRoaXMuc2hha2VJbnRlbnNpdHkgPSA2O1xuICAgIH1cblxuICAgIGNvbnN0IGNvcmUgPSB0aGlzLnNsb3RWaXN1YWxzLmdldCgnY29yZScpO1xuICAgIGlmIChjb3JlKSB7XG4gICAgICB0aGlzLnNwYXduQ2FsbG91dChcbiAgICAgICAgY29yZS54LFxuICAgICAgICBjb3JlLnkgLSBjb3JlLnJhZGl1cyAtIDEyLFxuICAgICAgICBoZWxkID8gJ0NIRUNLUyBIRUxEIScgOiAnUE9XRVIgU1VSR0UhJyxcbiAgICAgICAgaGVsZCA/ICcjMWY2ZTRjJyA6ICcjYjgyNTFjJ1xuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3Bhd25DYWxsb3V0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtZXNzYWdlOiBzdHJpbmcsIGNvbG9ySGV4OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgbWVzc2FnZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBjb2xvckhleCxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDksIDI0MCwgMjE4LCAwLjkyKScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMyB9XG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgyMCk7XG4gICAgdGhpcy5jYWxsb3V0cy5wdXNoKHsgdGV4dDogdHh0LCBsaWZlOiAwLCBtYXhMaWZlOiAxLjQ1LCB2eTogLTI2IH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5V2F4U2VhbEFuaW1hdGlvbigpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2VhbFNwcml0ZSkgcmV0dXJuO1xuICAgIHRoaXMuc2VhbFNwcml0ZVxuICAgICAgLnNldFZpc2libGUodHJ1ZSlcbiAgICAgIC5zZXRBbHBoYSgwKVxuICAgICAgLnNldFNjYWxlKDEuNilcbiAgICAgIC5zZXRBbmdsZSgtMTQpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnNlYWxTcHJpdGUsXG4gICAgICBhbHBoYTogMC45MixcbiAgICAgIHNjYWxlOiAwLjY1LFxuICAgICAgYW5nbGU6IDAsXG4gICAgICBkdXJhdGlvbjogMzgwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgaGlkZVdheFNlYWwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2VhbFNwcml0ZSkge1xuICAgICAgdGhpcy5zZWFsU3ByaXRlLnNldFZpc2libGUoZmFsc2UpLnNldEFscGhhKDApO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YU1zIC8gMTAwMCk7XG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG4gICAgdGhpcy5hZHZhbmNlVmlzdWFscyhkdCk7XG4gIH1cblxuICBwcml2YXRlIGFkdmFuY2VWaXN1YWxzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmZsb3dUaW1lICs9IGR0O1xuXG4gICAgLy8gQ2FtZXJhIG1pY3JvLXNoYWtlIG9uIGZhaWxlZCBjcmlzaXMgc2hvY2tcbiAgICBpZiAodGhpcy5zaGFrZVRpbWVyID4gMCkge1xuICAgICAgdGhpcy5zaGFrZVRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5zaGFrZVRpbWVyIC0gZHQpO1xuICAgICAgY29uc3QgYW1wID0gKHRoaXMuc2hha2VUaW1lciAvIDAuNDIpICogdGhpcy5zaGFrZUludGVuc2l0eTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFNjcm9sbChcbiAgICAgICAgTWF0aC5zaW4odGhpcy5mbG93VGltZSAqIDU1KSAqIGFtcCxcbiAgICAgICAgTWF0aC5jb3ModGhpcy5mbG93VGltZSAqIDQ4KSAqIGFtcFxuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFggIT09IDAgfHwgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWSAhPT0gMCkge1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0U2Nyb2xsKDAsIDApO1xuICAgIH1cblxuICAgIC8vIFdhcm0gY2FuZGxlbGlnaHQgZmxpY2tlclxuICAgIHRoaXMuZHJhd0NhbmRsZWxpZ2h0KCk7XG5cbiAgICAvLyBBbmltYXRlZCBwb3dlci1mbG93IGNvbmR1aXRzICYgYXJyb3dzXG4gICAgdGhpcy5kcmF3UG93ZXJGbG93cygpO1xuXG4gICAgLy8gSW50ZXJhY3RpdmUgc2xvdCBicmFzcyBmcmFtZXMgJiBoaWdobGlnaHRzXG4gICAgdGhpcy5kcmF3U2xvdHMoKTtcblxuICAgIC8vIFVwZGF0ZSBjcmlzaXMgc2hvY2t3YXZlIHB1bHNlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnB1bHNlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMucHVsc2VzW2ldO1xuICAgICAgcC50ICs9IGR0ICogcC5zcGVlZDtcbiAgICAgIGlmIChwLnQgPj0gMSkge1xuICAgICAgICB0aGlzLnB1bHNlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9IGVsc2UgaWYgKHAudCA+PSAwKSB7XG4gICAgICAgIGNvbnN0IGEgPSB0aGlzLnNsb3RWaXN1YWxzLmdldChwLmZyb20pO1xuICAgICAgICBjb25zdCBiID0gdGhpcy5zbG90VmlzdWFscy5nZXQocC50byk7XG4gICAgICAgIGlmIChhICYmIGIpIHtcbiAgICAgICAgICBjb25zdCBweCA9IFBoYXNlci5NYXRoLkxpbmVhcihhLngsIGIueCwgcC50KTtcbiAgICAgICAgICBjb25zdCBweSA9IFBoYXNlci5NYXRoLkxpbmVhcihhLnksIGIueSwgcC50KTtcbiAgICAgICAgICB0aGlzLmZsb3dHZnguZmlsbFN0eWxlKHAuY29sb3IsIDAuMzUpO1xuICAgICAgICAgIHRoaXMuZmxvd0dmeC5maWxsQ2lyY2xlKHB4LCBweSwgcC5yYWRpdXMgKiAxLjkpO1xuICAgICAgICAgIHRoaXMuZmxvd0dmeC5maWxsU3R5bGUocC5jb2xvciwgMC45NSk7XG4gICAgICAgICAgdGhpcy5mbG93R2Z4LmZpbGxDaXJjbGUocHgsIHB5LCBwLnJhZGl1cyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgZmxvYXRpbmcgY2FsbG91dHNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5jYWxsb3V0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuY2FsbG91dHNbaV07XG4gICAgICBjLmxpZmUgKz0gZHQ7XG4gICAgICBjLnRleHQueSArPSBjLnZ5ICogZHQ7XG4gICAgICBjLnRleHQuc2V0QWxwaGEoTWF0aC5tYXgoMCwgMSAtIGMubGlmZSAvIGMubWF4TGlmZSkpO1xuICAgICAgaWYgKGMubGlmZSA+PSBjLm1heExpZmUpIHtcbiAgICAgICAgYy50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jYWxsb3V0cy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Q2FuZGxlbGlnaHQoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgZmxpY2sxID0gMC4wOCArIE1hdGguc2luKHRoaXMuZmxvd1RpbWUgKiA1LjIpICogMC4wMTggKyBNYXRoLnNpbih0aGlzLmZsb3dUaW1lICogMTEuNykgKiAwLjAxO1xuICAgIGNvbnN0IGZsaWNrMiA9IDAuMDggKyBNYXRoLmNvcyh0aGlzLmZsb3dUaW1lICogNC42KSAqIDAuMDE4ICsgTWF0aC5zaW4odGhpcy5mbG93VGltZSAqIDkuMykgKiAwLjAxO1xuXG4gICAgdGhpcy5jYW5kbGVMZWZ0LmNsZWFyKCk7XG4gICAgdGhpcy5jYW5kbGVMZWZ0LmZpbGxTdHlsZSgweGZmYjg0ZCwgZmxpY2sxKTtcbiAgICB0aGlzLmNhbmRsZUxlZnQuZmlsbENpcmNsZSh3ICogMC4wNCwgMzAsIE1hdGgubWluKHcgKiAwLjI0LCAyNDApKTtcblxuICAgIHRoaXMuY2FuZGxlUmlnaHQuY2xlYXIoKTtcbiAgICB0aGlzLmNhbmRsZVJpZ2h0LmZpbGxTdHlsZSgweGZmYjg0ZCwgZmxpY2syKTtcbiAgICB0aGlzLmNhbmRsZVJpZ2h0LmZpbGxDaXJjbGUodyAqIDAuOTYsIDMwLCBNYXRoLm1pbih3ICogMC4yNCwgMjQwKSk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdQb3dlckZsb3dzKCk6IHZvaWQge1xuICAgIHRoaXMuZmxvd0dmeC5jbGVhcigpO1xuICAgIGNvbnN0IHR5cmFubnlTdXJnZSA9IHRoaXMuc2ltLnVuY2hlY2tlZFR5cmFubnkgfHwgdGhpcy5zaW0uZ2F1Z2VzLmV4ZWN1dGl2ZSA+PSA3NTtcbiAgICBjb25zdCBiYWxhbmNlZCA9XG4gICAgICAhdHlyYW5ueVN1cmdlICYmXG4gICAgICB0aGlzLnNpbS5nYXVnZXMubGliZXJ0eSA+PSA2MCAmJlxuICAgICAgdGhpcy5zaW0uZ2F1Z2VzLmV4ZWN1dGl2ZSA+PSAyOCAmJlxuICAgICAgdGhpcy5zaW0uZ2F1Z2VzLmV4ZWN1dGl2ZSA8PSA2ODtcblxuICAgIGZvciAoY29uc3QgY29uZHVpdCBvZiBDT05EVUlUUykge1xuICAgICAgY29uc3QgYSA9IHRoaXMuc2xvdFZpc3VhbHMuZ2V0KGNvbmR1aXQuZnJvbSk7XG4gICAgICBjb25zdCBiID0gdGhpcy5zbG90VmlzdWFscy5nZXQoY29uZHVpdC50byk7XG4gICAgICBpZiAoIWEgfHwgIWIpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBmcm9tV2lyZWQgPSB0aGlzLnNpbS5zbG90c1tjb25kdWl0LmZyb21dICE9PSBudWxsO1xuICAgICAgY29uc3QgdG9XaXJlZCA9IHRoaXMuc2ltLnNsb3RzW2NvbmR1aXQudG9dICE9PSBudWxsO1xuICAgICAgY29uc3QgYWN0aXZlID0gZnJvbVdpcmVkIHx8IHRvV2lyZWQ7XG5cbiAgICAgIGxldCBjb2xvciA9IDB4N2M2MDM4O1xuICAgICAgbGV0IHdpZHRoID0gMi4yO1xuICAgICAgbGV0IHNwZWVkID0gMC4zNTtcbiAgICAgIGxldCBhbHBoYSA9IGFjdGl2ZSA/IDAuNjggOiAwLjI2O1xuXG4gICAgICBpZiAoY29uZHVpdC5raW5kID09PSAnZXhlY3V0aXZlJykge1xuICAgICAgICBpZiAodHlyYW5ueVN1cmdlKSB7XG4gICAgICAgICAgY29sb3IgPSAweGM5MmMyNDtcbiAgICAgICAgICB3aWR0aCA9IDQuMjtcbiAgICAgICAgICBzcGVlZCA9IDAuOTU7XG4gICAgICAgICAgYWxwaGEgPSAwLjg4O1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGNvbG9yID0gYWN0aXZlID8gMHgyYTVhOTYgOiAweDhmNmIzZTtcbiAgICAgICAgICB3aWR0aCA9IGFjdGl2ZSA/IDMuMCA6IDIuMDtcbiAgICAgICAgICBzcGVlZCA9IDAuNDU7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoY29uZHVpdC5raW5kID09PSAnY2hlY2snKSB7XG4gICAgICAgIGNvbG9yID0gYWN0aXZlID8gMHgyMzRmODIgOiAweDdjNjAzODtcbiAgICAgICAgd2lkdGggPSBhY3RpdmUgPyAzLjAgOiAyLjA7XG4gICAgICAgIHNwZWVkID0gYWN0aXZlID8gMC41MiA6IDAuMjU7XG4gICAgICB9IGVsc2UgaWYgKGNvbmR1aXQua2luZCA9PT0gJ2NpdmljJykge1xuICAgICAgICBjb2xvciA9IGFjdGl2ZSA/IDB4MjM2YjRlIDogMHg3YzYwMzg7XG4gICAgICAgIHdpZHRoID0gYWN0aXZlID8gMy4wIDogMi4wO1xuICAgICAgICBzcGVlZCA9IGFjdGl2ZSA/IDAuNSA6IDAuMjU7XG4gICAgICB9IGVsc2UgaWYgKGNvbmR1aXQua2luZCA9PT0gJ2tleXN0b25lJykge1xuICAgICAgICBjb2xvciA9IGJhbGFuY2VkID8gMHhjNTk2MzggOiB0eXJhbm55U3VyZ2UgPyAweGI1MzMyYSA6IDB4OGI2NzMzO1xuICAgICAgICB3aWR0aCA9IGJhbGFuY2VkIHx8IHR5cmFubnlTdXJnZSA/IDMuNiA6IDIuNDtcbiAgICAgICAgc3BlZWQgPSB0eXJhbm55U3VyZ2UgPyAwLjg1IDogMC41O1xuICAgICAgfVxuXG4gICAgICAvLyBMaW5lIGZyb20gZWRnZSBvZiBzbG90IEEgdG8gZWRnZSBvZiBzbG90IEJcbiAgICAgIGNvbnN0IGFuZ2xlID0gUGhhc2VyLk1hdGguQW5nbGUuQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgICAgY29uc3Qgc3ggPSBhLnggKyBNYXRoLmNvcyhhbmdsZSkgKiAoYS5yYWRpdXMgKyA0KTtcbiAgICAgIGNvbnN0IHN5ID0gYS55ICsgTWF0aC5zaW4oYW5nbGUpICogKGEucmFkaXVzICsgNCk7XG4gICAgICBjb25zdCBleCA9IGIueCAtIE1hdGguY29zKGFuZ2xlKSAqIChiLnJhZGl1cyArIDQpO1xuICAgICAgY29uc3QgZXkgPSBiLnkgLSBNYXRoLnNpbihhbmdsZSkgKiAoYi5yYWRpdXMgKyA0KTtcblxuICAgICAgdGhpcy5mbG93R2Z4LmxpbmVTdHlsZSh3aWR0aCwgY29sb3IsIGFscGhhKTtcbiAgICAgIHRoaXMuZmxvd0dmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuZmxvd0dmeC5tb3ZlVG8oc3gsIHN5KTtcbiAgICAgIHRoaXMuZmxvd0dmeC5saW5lVG8oZXgsIGV5KTtcbiAgICAgIHRoaXMuZmxvd0dmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIFRyYXZlbGluZyBkaXJlY3Rpb25hbCBjaGV2cm9ucyAvIHBvd2VyLWZsb3cgYXJyb3doZWFkc1xuICAgICAgY29uc3QgY291bnQgPSB0eXJhbm55U3VyZ2UgJiYgY29uZHVpdC5raW5kID09PSAnZXhlY3V0aXZlJyA/IDMgOiAyO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHUgPSAodGhpcy5mbG93VGltZSAqIHNwZWVkICsgaSAvIGNvdW50KSAlIDE7XG4gICAgICAgIGNvbnN0IHB4ID0gUGhhc2VyLk1hdGguTGluZWFyKHN4LCBleCwgdSk7XG4gICAgICAgIGNvbnN0IHB5ID0gUGhhc2VyLk1hdGguTGluZWFyKHN5LCBleSwgdSk7XG4gICAgICAgIGNvbnN0IGFycm93TGVuID0gd2lkdGggKiAyLjUgKyAzO1xuICAgICAgICBjb25zdCBzcHJlYWQgPSAwLjU1O1xuXG4gICAgICAgIHRoaXMuZmxvd0dmeC5maWxsU3R5bGUoY29sb3IsIE1hdGgubWluKDEsIGFscGhhICsgMC4yMikpO1xuICAgICAgICB0aGlzLmZsb3dHZnguZmlsbFRyaWFuZ2xlKFxuICAgICAgICAgIHB4ICsgTWF0aC5jb3MoYW5nbGUpICogYXJyb3dMZW4sXG4gICAgICAgICAgcHkgKyBNYXRoLnNpbihhbmdsZSkgKiBhcnJvd0xlbixcbiAgICAgICAgICBweCAtIE1hdGguY29zKGFuZ2xlIC0gc3ByZWFkKSAqIGFycm93TGVuICogMC44LFxuICAgICAgICAgIHB5IC0gTWF0aC5zaW4oYW5nbGUgLSBzcHJlYWQpICogYXJyb3dMZW4gKiAwLjgsXG4gICAgICAgICAgcHggLSBNYXRoLmNvcyhhbmdsZSArIHNwcmVhZCkgKiBhcnJvd0xlbiAqIDAuOCxcbiAgICAgICAgICBweSAtIE1hdGguc2luKGFuZ2xlICsgc3ByZWFkKSAqIGFycm93TGVuICogMC44XG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U2xvdHMoKTogdm9pZCB7XG4gICAgdGhpcy5zbG90R2Z4LmNsZWFyKCk7XG4gICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmZsb3dUaW1lICogNSk7XG5cbiAgICBmb3IgKGNvbnN0IFtzbG90SWQsIHN2XSBvZiB0aGlzLnNsb3RWaXN1YWxzKSB7XG4gICAgICBjb25zdCBwbGFjZWQgPSB0aGlzLnNpbS5zbG90c1tzbG90SWRdO1xuICAgICAgY29uc3QgaXNIb3ZlcmVkID0gdGhpcy5ob3ZlcmVkU2xvdCA9PT0gc2xvdElkO1xuICAgICAgY29uc3QgcHJlZmVycmVkRm9yU2VsZWN0ZWQgPVxuICAgICAgICB0aGlzLnNlbGVjdGVkTW9kdWxlICE9PSBudWxsICYmXG4gICAgICAgIE1PRFVMRV9CWV9JRFt0aGlzLnNlbGVjdGVkTW9kdWxlXS5wcmVmZXJyZWRTbG90cy5pbmNsdWRlcyhzbG90SWQpO1xuICAgICAgY29uc3QgaGFybW9uaXplZCA9XG4gICAgICAgIHBsYWNlZCAhPT0gbnVsbCAmJiBNT0RVTEVfQllfSURbcGxhY2VkXS5wcmVmZXJyZWRTbG90cy5pbmNsdWRlcyhzbG90SWQpO1xuXG4gICAgICAvLyBQYXJjaG1lbnQgcmVjZXNzZWQgcGxhdGVcbiAgICAgIHRoaXMuc2xvdEdmeC5maWxsU3R5bGUocGxhY2VkID8gMHhmNmViZDIgOiAweGVmZTBiZSwgcGxhY2VkID8gMC45MiA6IDAuNzgpO1xuICAgICAgdGhpcy5zbG90R2Z4LmZpbGxDaXJjbGUoc3YueCwgc3YueSwgc3YucmFkaXVzKTtcblxuICAgICAgLy8gT3V0ZXIgYW50aXF1ZSBicmFzcyByaW5nXG4gICAgICBjb25zdCByaW5nQ29sb3IgPSBpc0hvdmVyZWRcbiAgICAgICAgPyAweGQ0NDIzOFxuICAgICAgICA6IHByZWZlcnJlZEZvclNlbGVjdGVkXG4gICAgICAgICAgPyAweGQ5YTgzOFxuICAgICAgICAgIDogaGFybW9uaXplZFxuICAgICAgICAgICAgPyAweDJlODU1ZVxuICAgICAgICAgICAgOiBzdi5kZWYuYWNjZW50Q29sb3I7XG5cbiAgICAgIHRoaXMuc2xvdEdmeC5saW5lU3R5bGUoaXNIb3ZlcmVkIHx8IHByZWZlcnJlZEZvclNlbGVjdGVkID8gMy41IDogMi41LCByaW5nQ29sb3IsIDAuOTIpO1xuICAgICAgdGhpcy5zbG90R2Z4LnN0cm9rZUNpcmNsZShzdi54LCBzdi55LCBzdi5yYWRpdXMpO1xuXG4gICAgICAvLyBJbm5lciBlbmdyYXZlZCBkb3R0ZWQgY29tcGFzcyByaW5nIHdoZW4gZW1wdHlcbiAgICAgIGlmICghcGxhY2VkKSB7XG4gICAgICAgIHRoaXMuc2xvdEdmeC5saW5lU3R5bGUoMS4yLCAweDdjNWEyYiwgMC40NSk7XG4gICAgICAgIHRoaXMuc2xvdEdmeC5zdHJva2VDaXJjbGUoc3YueCwgc3YueSwgc3YucmFkaXVzICogMC43Mik7XG4gICAgICAgIC8vIFN1YnRsZSAnKycgcGxhY2VtZW50IG1hcmtlclxuICAgICAgICBjb25zdCBtID0gc3YucmFkaXVzICogMC4yMjtcbiAgICAgICAgdGhpcy5zbG90R2Z4LmxpbmVTdHlsZSgyLCAweDhiNjczMywgMC40NSArICh0aGlzLnNlbGVjdGVkTW9kdWxlID8gcHVsc2UgKiAwLjQgOiAwKSk7XG4gICAgICAgIHRoaXMuc2xvdEdmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5zbG90R2Z4Lm1vdmVUbyhzdi54IC0gbSwgc3YueSk7XG4gICAgICAgIHRoaXMuc2xvdEdmeC5saW5lVG8oc3YueCArIG0sIHN2LnkpO1xuICAgICAgICB0aGlzLnNsb3RHZngubW92ZVRvKHN2LngsIHN2LnkgLSBtKTtcbiAgICAgICAgdGhpcy5zbG90R2Z4LmxpbmVUbyhzdi54LCBzdi55ICsgbSk7XG4gICAgICAgIHRoaXMuc2xvdEdmeC5zdHJva2VQYXRoKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIEhpZ2hsaWdodCBnbG93IHJpbmcgd2hlbiBhIG1vZHVsZSBpcyBzZWxlY3RlZCBpbiB0aGUgdHJheVxuICAgICAgaWYgKHByZWZlcnJlZEZvclNlbGVjdGVkKSB7XG4gICAgICAgIHRoaXMuc2xvdEdmeC5saW5lU3R5bGUoMi41LCAweGUwYjk2MywgMC40NSArIHB1bHNlICogMC40NSk7XG4gICAgICAgIHRoaXMuc2xvdEdmeC5zdHJva2VDaXJjbGUoc3YueCwgc3YueSwgc3YucmFkaXVzICsgNSArIHB1bHNlICogMyk7XG4gICAgICB9XG5cbiAgICAgIC8vIFdhcm5pbmcgY3JpbXNvbiBwdWxzZSBvbiBFeGVjdXRpdmUgU2VhdCB3aGVuIHVuY2hlY2tlZCB0eXJhbm55IGxvb21zXG4gICAgICBpZiAoc2xvdElkID09PSAnZXhlYycgJiYgdGhpcy5zaW0udW5jaGVja2VkVHlyYW5ueSAmJiB0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICB0aGlzLnNsb3RHZngubGluZVN0eWxlKDMsIDB4ZDQzODJjLCAwLjM1ICsgcHVsc2UgKiAwLjU1KTtcbiAgICAgICAgdGhpcy5zbG90R2Z4LnN0cm9rZUNpcmNsZShzdi54LCBzdi55LCBzdi5yYWRpdXMgKyA2ICsgcHVsc2UgKiA0KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBBTUVORE1FTlRTLCBDUklTRVMsIE1PRFVMRV9CWV9JRCwgU0xPVFMgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHsgQW1lbmRtZW50SWQsIENyaXNpc0RlZiwgR2F1Z2VzLCBNb2R1bGVJZCwgU2NyZWVuTW9kZSwgU2ltU25hcHNob3QsIFNsb3RJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdikpO1xufVxuXG5leHBvcnQgY2xhc3MgQ29uc3RpdHV0aW9uU2ltIHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuTW9kZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyBzbG90czogUmVjb3JkPFNsb3RJZCwgTW9kdWxlSWQgfCBudWxsPjtcbiAgcHVibGljIGdhdWdlczogR2F1Z2VzID0geyBleGVjdXRpdmU6IDc0LCBsZWdpc2xhdHVyZTogMjQsIGp1ZGljaWFyeTogMjIsIGxpYmVydHk6IDM4IH07XG4gIHB1YmxpYyB0YXJnZXRHYXVnZXM6IEdhdWdlcyA9IHsgZXhlY3V0aXZlOiA3NCwgbGVnaXNsYXR1cmU6IDI0LCBqdWRpY2lhcnk6IDIyLCBsaWJlcnR5OiAzOCB9O1xuICAvKiogQ3VtdWxhdGl2ZSBzaG9jay9hbWVuZG1lbnQgb2Zmc2V0cyBmcm9tIGNyaXNlcyAqL1xuICBwdWJsaWMgY3Jpc2lzT2Zmc2V0OiBHYXVnZXMgPSB7IGV4ZWN1dGl2ZTogMCwgbGVnaXNsYXR1cmU6IDAsIGp1ZGljaWFyeTogMCwgbGliZXJ0eTogMCB9O1xuXG4gIHB1YmxpYyBjcmlzaXNJbmRleCA9IDA7XG4gIHB1YmxpYyBjcmlzaXNBY3RpdmUgPSBmYWxzZTtcbiAgcHVibGljIG5lZWRzQW1lbmRtZW50ID0gZmFsc2U7XG4gIHB1YmxpYyBxdWlsbHNSZW1haW5pbmcgPSAyO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgb3V0Y29tZTogJ25vbmUnIHwgJ3JhdGlmaWVkJyB8ICd0eXJhbm55JyB8ICdjb2xsYXBzZScgPSAnbm9uZSc7XG4gIHB1YmxpYyBvdXRjb21lUmVhc29uID0gJyc7XG4gIHB1YmxpYyBjcmlzaXNMb2c6IFNpbVNuYXBzaG90WydjcmlzaXNMb2cnXSA9IFtdO1xuICBwdWJsaWMgdW5jaGVja2VkVHlyYW5ueSA9IHRydWU7XG4gIHB1YmxpYyBhY3RpdmVDcmlzaXNJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5zbG90cyA9IHRoaXMuY3JlYXRlSW5pdGlhbFNsb3RzKCk7XG4gICAgdGhpcy5yZWNvbXB1dGVUYXJnZXRzKCk7XG4gICAgdGhpcy5nYXVnZXMgPSB7IC4uLnRoaXMudGFyZ2V0R2F1Z2VzIH07XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxTbG90cygpOiBSZWNvcmQ8U2xvdElkLCBNb2R1bGVJZCB8IG51bGw+IHtcbiAgICByZXR1cm4ge1xuICAgICAgZXhlYzogJ3ZldG8nLCAvLyBTdGFydHMgdW5jaGVja2VkIHRvIHZpc2libHkgZGVtb25zdHJhdGUgdHlyYW5ueSByaXNrIVxuICAgICAgbGVnOiBudWxsLFxuICAgICAganVkOiBudWxsLFxuICAgICAgY29yZTogbnVsbCxcbiAgICAgIGNpdmljX2xlZnQ6IG51bGwsXG4gICAgICBjb250cmFjdDogbnVsbCxcbiAgICAgIGNpdmljX3JpZ2h0OiBudWxsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldChzdGFydFBsYXlpbmc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHN0YXJ0UGxheWluZyA/ICdwbGF5aW5nJyA6ICd0aXRsZSc7XG4gICAgdGhpcy5zbG90cyA9IHRoaXMuY3JlYXRlSW5pdGlhbFNsb3RzKCk7XG4gICAgdGhpcy5jcmlzaXNPZmZzZXQgPSB7IGV4ZWN1dGl2ZTogMCwgbGVnaXNsYXR1cmU6IDAsIGp1ZGljaWFyeTogMCwgbGliZXJ0eTogMCB9O1xuICAgIHRoaXMuY3Jpc2lzSW5kZXggPSAwO1xuICAgIHRoaXMuY3Jpc2lzQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5uZWVkc0FtZW5kbWVudCA9IGZhbHNlO1xuICAgIHRoaXMucXVpbGxzUmVtYWluaW5nID0gMjtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLm91dGNvbWUgPSAnbm9uZSc7XG4gICAgdGhpcy5vdXRjb21lUmVhc29uID0gJyc7XG4gICAgdGhpcy5jcmlzaXNMb2cgPSBbXTtcbiAgICB0aGlzLmFjdGl2ZUNyaXNpc0lkID0gbnVsbDtcbiAgICB0aGlzLnJlY29tcHV0ZVRhcmdldHMoKTtcbiAgICB0aGlzLmdhdWdlcyA9IHsgLi4udGhpcy50YXJnZXRHYXVnZXMgfTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRQbGFjZWRNb2R1bGVzKCk6IFNldDxNb2R1bGVJZD4ge1xuICAgIGNvbnN0IHNldCA9IG5ldyBTZXQ8TW9kdWxlSWQ+KCk7XG4gICAgZm9yIChjb25zdCBzbG90IG9mIFNMT1RTKSB7XG4gICAgICBjb25zdCBtID0gdGhpcy5zbG90c1tzbG90LmlkXTtcbiAgICAgIGlmIChtKSBzZXQuYWRkKG0pO1xuICAgIH1cbiAgICByZXR1cm4gc2V0O1xuICB9XG5cbiAgcHVibGljIGZpbmRTbG90T2YobW9kdWxlSWQ6IE1vZHVsZUlkKTogU2xvdElkIHwgbnVsbCB7XG4gICAgZm9yIChjb25zdCBzbG90IG9mIFNMT1RTKSB7XG4gICAgICBpZiAodGhpcy5zbG90c1tzbG90LmlkXSA9PT0gbW9kdWxlSWQpIHJldHVybiBzbG90LmlkO1xuICAgIH1cbiAgICByZXR1cm4gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyBwbGFjZU1vZHVsZShzbG90SWQ6IFNsb3RJZCwgbW9kdWxlSWQ6IE1vZHVsZUlkIHwgbnVsbCk6IHsgY2hhbmdlZDogYm9vbGVhbjsgaGFybW9uaXplZDogYm9vbGVhbiB9IHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHsgY2hhbmdlZDogZmFsc2UsIGhhcm1vbml6ZWQ6IGZhbHNlIH07XG4gICAgY29uc3QgcHJldiA9IHRoaXMuc2xvdHNbc2xvdElkXTtcbiAgICBpZiAocHJldiA9PT0gbW9kdWxlSWQpIHJldHVybiB7IGNoYW5nZWQ6IGZhbHNlLCBoYXJtb25pemVkOiBmYWxzZSB9O1xuXG4gICAgaWYgKG1vZHVsZUlkKSB7XG4gICAgICAvLyBSZW1vdmUgZnJvbSBhbnkgcHJldmlvdXMgc2xvdCBzbyBlYWNoIG1vZHVsZSBleGlzdHMgb25jZSBvbiB0aGUgYmx1ZXByaW50XG4gICAgICBjb25zdCBvbGRTbG90ID0gdGhpcy5maW5kU2xvdE9mKG1vZHVsZUlkKTtcbiAgICAgIGlmIChvbGRTbG90KSB7XG4gICAgICAgIHRoaXMuc2xvdHNbb2xkU2xvdF0gPSBudWxsO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnNsb3RzW3Nsb3RJZF0gPSBtb2R1bGVJZDtcbiAgICB0aGlzLnJlY29tcHV0ZVRhcmdldHMoKTtcblxuICAgIGNvbnN0IGhhcm1vbml6ZWQgPSBtb2R1bGVJZFxuICAgICAgPyBNT0RVTEVfQllfSURbbW9kdWxlSWRdLnByZWZlcnJlZFNsb3RzLmluY2x1ZGVzKHNsb3RJZClcbiAgICAgIDogZmFsc2U7XG4gICAgcmV0dXJuIHsgY2hhbmdlZDogdHJ1ZSwgaGFybW9uaXplZCB9O1xuICB9XG5cbiAgcHVibGljIHJlY29tcHV0ZVRhcmdldHMoKTogdm9pZCB7XG4gICAgY29uc3QgcGxhY2VkID0gdGhpcy5nZXRQbGFjZWRNb2R1bGVzKCk7XG5cbiAgICBsZXQgZXhlYyA9IDQ2O1xuICAgIGxldCBsZWcgPSAyNjtcbiAgICBsZXQganVkID0gMjQ7XG4gICAgbGV0IGxpYiA9IDQwO1xuXG4gICAgY29uc3QgaGFzUmlnaHRzID0gcGxhY2VkLmhhcygncmlnaHRzJyk7XG4gICAgY29uc3QgaGFzU2VwID0gcGxhY2VkLmhhcygnc2VwYXJhdGlvbicpO1xuICAgIGNvbnN0IGhhc0NvdXJ0cyA9IHBsYWNlZC5oYXMoJ2NvdXJ0cycpO1xuICAgIGNvbnN0IGhhc0xlZyA9IHBsYWNlZC5oYXMoJ2xlZ2lzbGF0dXJlJyk7XG4gICAgY29uc3QgaGFzVmV0byA9IHBsYWNlZC5oYXMoJ3ZldG8nKTtcbiAgICBjb25zdCBoYXNQcmVzcyA9IHBsYWNlZC5oYXMoJ3ByZXNzJyk7XG4gICAgY29uc3QgaGFzV2lsbCA9IHBsYWNlZC5oYXMoJ2dlbmVyYWxfd2lsbCcpO1xuXG4gICAgaWYgKGhhc1JpZ2h0cykge1xuICAgICAgbGliICs9IDIwO1xuICAgICAgZXhlYyAtPSA3O1xuICAgICAganVkICs9IDY7XG4gICAgfVxuICAgIGlmIChoYXNDb3VydHMpIHtcbiAgICAgIGp1ZCArPSAyNjtcbiAgICAgIGV4ZWMgLT0gMTU7XG4gICAgICBsaWIgKz0gODtcbiAgICB9XG4gICAgaWYgKGhhc0xlZykge1xuICAgICAgbGVnICs9IDI4O1xuICAgICAgZXhlYyAtPSAxMjtcbiAgICAgIGxpYiArPSAxMDtcbiAgICB9XG4gICAgaWYgKGhhc1ByZXNzKSB7XG4gICAgICBsaWIgKz0gMTY7XG4gICAgICBleGVjIC09IDk7XG4gICAgICBsZWcgKz0gNjtcbiAgICB9XG4gICAgaWYgKGhhc1dpbGwpIHtcbiAgICAgIGxlZyArPSAxNDtcbiAgICAgIGxpYiArPSAxNDtcbiAgICAgIGlmIChoYXNSaWdodHMpIGxpYiArPSA4OyAvLyBMb2NrZSArIFJvdXNzZWF1IGNpdmljIGNvbnNlbnQgc3luZXJneVxuICAgIH1cblxuICAgIC8vIEV4ZWN1dGl2ZSBWZXRvOiBjb25zdHJ1Y3RpdmUgd2hlbiBjaGVja2VkLCB0eXJhbm5pY2FsIHdoZW4gdW5jaGVja2VkIVxuICAgIGxldCB1bmNoZWNrZWQgPSBmYWxzZTtcbiAgICBpZiAoaGFzVmV0bykge1xuICAgICAgZXhlYyArPSAyNjtcbiAgICAgIGxlZyAtPSA2O1xuICAgICAgaWYgKGhhc0NvdXJ0cyAmJiBoYXNMZWcpIHtcbiAgICAgICAgLy8gUHJvcGVybHkgY2hlY2tlZCBFeGVjdXRpdmUgVmV0b1xuICAgICAgICBleGVjIC09IDEyO1xuICAgICAgICBsaWIgKz0gODtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFVuY2hlY2tlZCBFeGVjdXRpdmUgc3VyZ2VzIHRvd2FyZCBBYnNvbHV0ZSBQb3dlciFcbiAgICAgICAgZXhlYyArPSAxNDtcbiAgICAgICAgbGliIC09IDEyO1xuICAgICAgICB1bmNoZWNrZWQgPSB0cnVlO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoIWhhc1NlcCAmJiAhaGFzQ291cnRzICYmICFoYXNMZWcpIHtcbiAgICAgIC8vIFZhY3V1bSBvZiBpbnN0aXR1dGlvbmFsIGNoZWNrc1xuICAgICAgZXhlYyArPSAxODtcbiAgICAgIGxpYiAtPSAxMDtcbiAgICAgIHVuY2hlY2tlZCA9IHRydWU7XG4gICAgfVxuXG4gICAgLy8gTW9udGVzcXVpZXUncyBUaHJlZS1CcmFuY2ggU2VwYXJhdGlvbiBwdWxscyBhbGwgMyBicmFuY2hlcyB0b3dhcmQgZXF1aWxpYnJpdW1cbiAgICBpZiAoaGFzU2VwKSB7XG4gICAgICBjb25zdCBwdWxsID0gKHZhbDogbnVtYmVyKSA9PiB2YWwgKyAoNDggLSB2YWwpICogMC40MjtcbiAgICAgIGV4ZWMgPSBwdWxsKGV4ZWMpO1xuICAgICAgbGVnID0gcHVsbChsZWcpO1xuICAgICAganVkID0gcHVsbChqdWQpO1xuICAgICAgbGliICs9IDEwO1xuICAgICAgdW5jaGVja2VkID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gSGFybW9uaW91cyBzbG90IHBsYWNlbWVudCBib251cyAoc3VidGxlICsyIExpYmVydHkgcGVyIHJlc29uYW50IHNsb3QpXG4gICAgbGV0IGhhcm1vbnlCb251cyA9IDA7XG4gICAgZm9yIChjb25zdCBzbG90IG9mIFNMT1RTKSB7XG4gICAgICBjb25zdCBtID0gdGhpcy5zbG90c1tzbG90LmlkXTtcbiAgICAgIGlmIChtICYmIE1PRFVMRV9CWV9JRFttXS5wcmVmZXJyZWRTbG90cy5pbmNsdWRlcyhzbG90LmlkKSkge1xuICAgICAgICBoYXJtb255Qm9udXMgKz0gMS41O1xuICAgICAgfVxuICAgIH1cbiAgICBsaWIgKz0gTWF0aC5yb3VuZChoYXJtb255Qm9udXMpO1xuXG4gICAgLy8gQXBwbHkgY3VtdWxhdGl2ZSBjcmlzaXMvYW1lbmRtZW50IG9mZnNldHNcbiAgICBleGVjICs9IHRoaXMuY3Jpc2lzT2Zmc2V0LmV4ZWN1dGl2ZTtcbiAgICBsZWcgKz0gdGhpcy5jcmlzaXNPZmZzZXQubGVnaXNsYXR1cmU7XG4gICAganVkICs9IHRoaXMuY3Jpc2lzT2Zmc2V0Lmp1ZGljaWFyeTtcbiAgICBsaWIgKz0gdGhpcy5jcmlzaXNPZmZzZXQubGliZXJ0eTtcblxuICAgIC8vIElmIFNlcGFyYXRpb24gb2YgUG93ZXJzIGlzIGFjdGl2ZSwgY2FwIGV4dHJlbWUgYnJhbmNoIHNwaWtlcyBzbGlnaHRseVxuICAgIGlmIChoYXNTZXApIHtcbiAgICAgIGV4ZWMgPSBNYXRoLm1pbihleGVjLCA4NCk7XG4gICAgICBsZWcgPSBNYXRoLm1pbihsZWcsIDg0KTtcbiAgICAgIGp1ZCA9IE1hdGgubWluKGp1ZCwgODQpO1xuICAgIH1cblxuICAgIHRoaXMudW5jaGVja2VkVHlyYW5ueSA9IHVuY2hlY2tlZCB8fCBleGVjID49IDc4O1xuICAgIHRoaXMudGFyZ2V0R2F1Z2VzID0ge1xuICAgICAgZXhlY3V0aXZlOiBNYXRoLnJvdW5kKGNsYW1wKGV4ZWMsIDAsIDEwMCkpLFxuICAgICAgbGVnaXNsYXR1cmU6IE1hdGgucm91bmQoY2xhbXAobGVnLCAwLCAxMDApKSxcbiAgICAgIGp1ZGljaWFyeTogTWF0aC5yb3VuZChjbGFtcChqdWQsIDAsIDEwMCkpLFxuICAgICAgbGliZXJ0eTogTWF0aC5yb3VuZChjbGFtcChsaWIsIDAsIDEwMCkpXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcmF0ZSA9IE1hdGgubWluKDEsIGR0U2Vjb25kcyAqIDYuNSk7XG4gICAgdGhpcy5nYXVnZXMuZXhlY3V0aXZlICs9ICh0aGlzLnRhcmdldEdhdWdlcy5leGVjdXRpdmUgLSB0aGlzLmdhdWdlcy5leGVjdXRpdmUpICogcmF0ZTtcbiAgICB0aGlzLmdhdWdlcy5sZWdpc2xhdHVyZSArPSAodGhpcy50YXJnZXRHYXVnZXMubGVnaXNsYXR1cmUgLSB0aGlzLmdhdWdlcy5sZWdpc2xhdHVyZSkgKiByYXRlO1xuICAgIHRoaXMuZ2F1Z2VzLmp1ZGljaWFyeSArPSAodGhpcy50YXJnZXRHYXVnZXMuanVkaWNpYXJ5IC0gdGhpcy5nYXVnZXMuanVkaWNpYXJ5KSAqIHJhdGU7XG4gICAgdGhpcy5nYXVnZXMubGliZXJ0eSArPSAodGhpcy50YXJnZXRHYXVnZXMubGliZXJ0eSAtIHRoaXMuZ2F1Z2VzLmxpYmVydHkpICogcmF0ZTtcblxuICAgIGlmIChNYXRoLmFicyh0aGlzLmdhdWdlcy5leGVjdXRpdmUgLSB0aGlzLnRhcmdldEdhdWdlcy5leGVjdXRpdmUpIDwgMC4yNSkge1xuICAgICAgdGhpcy5nYXVnZXMuZXhlY3V0aXZlID0gdGhpcy50YXJnZXRHYXVnZXMuZXhlY3V0aXZlO1xuICAgIH1cbiAgICBpZiAoTWF0aC5hYnModGhpcy5nYXVnZXMubGVnaXNsYXR1cmUgLSB0aGlzLnRhcmdldEdhdWdlcy5sZWdpc2xhdHVyZSkgPCAwLjI1KSB7XG4gICAgICB0aGlzLmdhdWdlcy5sZWdpc2xhdHVyZSA9IHRoaXMudGFyZ2V0R2F1Z2VzLmxlZ2lzbGF0dXJlO1xuICAgIH1cbiAgICBpZiAoTWF0aC5hYnModGhpcy5nYXVnZXMuanVkaWNpYXJ5IC0gdGhpcy50YXJnZXRHYXVnZXMuanVkaWNpYXJ5KSA8IDAuMjUpIHtcbiAgICAgIHRoaXMuZ2F1Z2VzLmp1ZGljaWFyeSA9IHRoaXMudGFyZ2V0R2F1Z2VzLmp1ZGljaWFyeTtcbiAgICB9XG4gICAgaWYgKE1hdGguYWJzKHRoaXMuZ2F1Z2VzLmxpYmVydHkgLSB0aGlzLnRhcmdldEdhdWdlcy5saWJlcnR5KSA8IDAuMjUpIHtcbiAgICAgIHRoaXMuZ2F1Z2VzLmxpYmVydHkgPSB0aGlzLnRhcmdldEdhdWdlcy5saWJlcnR5O1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRDdXJyZW50Q3Jpc2lzKCk6IENyaXNpc0RlZiB8IG51bGwge1xuICAgIGlmICh0aGlzLmNyaXNpc0luZGV4ID49IENSSVNFUy5sZW5ndGgpIHJldHVybiBudWxsO1xuICAgIHJldHVybiBDUklTRVNbdGhpcy5jcmlzaXNJbmRleF07XG4gIH1cblxuICBwdWJsaWMgcnVuTmV4dENyaXNpcygpOiB7XG4gICAgY3Jpc2lzOiBDcmlzaXNEZWY7XG4gICAgaGVsZDogYm9vbGVhbjtcbiAgICBwYXJ0aWFsOiBib29sZWFuO1xuICAgIG1pc3NpbmdOYW1lczogc3RyaW5nW107XG4gICAgbmVlZHNBbWVuZG1lbnQ6IGJvb2xlYW47XG4gICAgZW5kZWQ6IGJvb2xlYW47XG4gIH0gfCBudWxsIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmNyaXNpc0luZGV4ID49IENSSVNFUy5sZW5ndGgpIHJldHVybiBudWxsO1xuXG4gICAgY29uc3QgY3Jpc2lzID0gQ1JJU0VTW3RoaXMuY3Jpc2lzSW5kZXhdO1xuICAgIGNvbnN0IHBsYWNlZCA9IHRoaXMuZ2V0UGxhY2VkTW9kdWxlcygpO1xuICAgIGNvbnN0IG1pc3NpbmcgPSBjcmlzaXMucmVxdWlyZWRNb2R1bGVzLmZpbHRlcigoaWQpID0+ICFwbGFjZWQuaGFzKGlkKSk7XG4gICAgY29uc3QgaGVsZCA9IG1pc3NpbmcubGVuZ3RoID09PSAwO1xuICAgIGNvbnN0IHBhcnRpYWwgPSBtaXNzaW5nLmxlbmd0aCA9PT0gMTtcblxuICAgIHRoaXMuYWN0aXZlQ3Jpc2lzSWQgPSBjcmlzaXMuaWQ7XG4gICAgdGhpcy5jcmlzaXNBY3RpdmUgPSB0cnVlO1xuXG4gICAgY29uc3Qgc2NhbGUgPSBoZWxkID8gMSA6IHBhcnRpYWwgPyAwLjY1IDogMS4wO1xuICAgIGNvbnN0IGQgPSBoZWxkID8gY3Jpc2lzLnBhc3NEZWx0YSA6IGNyaXNpcy5mYWlsRGVsdGE7XG4gICAgdGhpcy5jcmlzaXNPZmZzZXQuZXhlY3V0aXZlICs9IE1hdGgucm91bmQoZC5leGVjdXRpdmUgKiBzY2FsZSk7XG4gICAgdGhpcy5jcmlzaXNPZmZzZXQubGVnaXNsYXR1cmUgKz0gTWF0aC5yb3VuZChkLmxlZ2lzbGF0dXJlICogc2NhbGUpO1xuICAgIHRoaXMuY3Jpc2lzT2Zmc2V0Lmp1ZGljaWFyeSArPSBNYXRoLnJvdW5kKGQuanVkaWNpYXJ5ICogc2NhbGUpO1xuICAgIHRoaXMuY3Jpc2lzT2Zmc2V0LmxpYmVydHkgKz0gTWF0aC5yb3VuZChkLmxpYmVydHkgKiBzY2FsZSk7XG5cbiAgICB0aGlzLnJlY29tcHV0ZVRhcmdldHMoKTtcblxuICAgIGNvbnN0IHByaW5jaXBsZXNUZXN0ZWQgPSBjcmlzaXMucmVxdWlyZWRNb2R1bGVzXG4gICAgICAubWFwKChpZCkgPT4gTU9EVUxFX0JZX0lEW2lkXS5zaG9ydE5hbWUpXG4gICAgICAuam9pbignICYgJyk7XG5cbiAgICB0aGlzLmNyaXNpc0xvZy5wdXNoKHtcbiAgICAgIGNyaXNpc0lkOiBjcmlzaXMuaWQsXG4gICAgICB0aXRsZTogY3Jpc2lzLnRpdGxlLnJlcGxhY2UoL15DcmlzaXMgW0lWXSs6XFxzKi8sICcnKSxcbiAgICAgIGhlbGQsXG4gICAgICBwcmluY2lwbGVzVGVzdGVkXG4gICAgfSk7XG5cbiAgICBpZiAoaGVsZCkge1xuICAgICAgdGhpcy5zY29yZSArPSAyNTA7XG4gICAgfSBlbHNlIGlmIChwYXJ0aWFsKSB7XG4gICAgICB0aGlzLnNjb3JlICs9IDEwMDtcbiAgICB9XG5cbiAgICB0aGlzLmNyaXNpc0luZGV4ICs9IDE7XG5cbiAgICBjb25zdCBkYW5nZXIgPVxuICAgICAgdGhpcy50YXJnZXRHYXVnZXMuZXhlY3V0aXZlID49IDc4IHx8XG4gICAgICB0aGlzLnRhcmdldEdhdWdlcy5sZWdpc2xhdHVyZSA+PSA4NCB8fFxuICAgICAgdGhpcy50YXJnZXRHYXVnZXMuanVkaWNpYXJ5ID49IDg0IHx8XG4gICAgICB0aGlzLnRhcmdldEdhdWdlcy5saWJlcnR5IDw9IDI4O1xuXG4gICAgbGV0IGVuZGVkID0gZmFsc2U7XG4gICAgaWYgKCFoZWxkICYmIGRhbmdlciAmJiB0aGlzLnF1aWxsc1JlbWFpbmluZyA+IDApIHtcbiAgICAgIHRoaXMubmVlZHNBbWVuZG1lbnQgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm5lZWRzQW1lbmRtZW50ID0gZmFsc2U7XG4gICAgICBlbmRlZCA9IHRoaXMuY2hlY2tUZXJtaW5hbFN0YXRlKCk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIGNyaXNpcyxcbiAgICAgIGhlbGQsXG4gICAgICBwYXJ0aWFsLFxuICAgICAgbWlzc2luZ05hbWVzOiBtaXNzaW5nLm1hcCgoaWQpID0+IE1PRFVMRV9CWV9JRFtpZF0ubmFtZSksXG4gICAgICBuZWVkc0FtZW5kbWVudDogdGhpcy5uZWVkc0FtZW5kbWVudCxcbiAgICAgIGVuZGVkXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBhcHBseUFtZW5kbWVudChpZDogQW1lbmRtZW50SWQpOiB7IGFwcGxpZWQ6IGJvb2xlYW47IGVuZGVkOiBib29sZWFuIH0ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucXVpbGxzUmVtYWluaW5nIDw9IDApIHtcbiAgICAgIHJldHVybiB7IGFwcGxpZWQ6IGZhbHNlLCBlbmRlZDogZmFsc2UgfTtcbiAgICB9XG4gICAgY29uc3QgZGVmID0gQU1FTkRNRU5UUy5maW5kKChhKSA9PiBhLmlkID09PSBpZCk7XG4gICAgaWYgKCFkZWYpIHJldHVybiB7IGFwcGxpZWQ6IGZhbHNlLCBlbmRlZDogZmFsc2UgfTtcblxuICAgIHRoaXMucXVpbGxzUmVtYWluaW5nIC09IDE7XG4gICAgdGhpcy5jcmlzaXNPZmZzZXQuZXhlY3V0aXZlICs9IGRlZi5kZWx0YS5leGVjdXRpdmU7XG4gICAgdGhpcy5jcmlzaXNPZmZzZXQubGVnaXNsYXR1cmUgKz0gZGVmLmRlbHRhLmxlZ2lzbGF0dXJlO1xuICAgIHRoaXMuY3Jpc2lzT2Zmc2V0Lmp1ZGljaWFyeSArPSBkZWYuZGVsdGEuanVkaWNpYXJ5O1xuICAgIHRoaXMuY3Jpc2lzT2Zmc2V0LmxpYmVydHkgKz0gZGVmLmRlbHRhLmxpYmVydHk7XG4gICAgdGhpcy5uZWVkc0FtZW5kbWVudCA9IGZhbHNlO1xuICAgIHRoaXMuc2NvcmUgKz0gNzU7XG4gICAgdGhpcy5yZWNvbXB1dGVUYXJnZXRzKCk7XG4gICAgY29uc3QgZW5kZWQgPSB0aGlzLmNoZWNrVGVybWluYWxTdGF0ZSgpO1xuICAgIHJldHVybiB7IGFwcGxpZWQ6IHRydWUsIGVuZGVkIH07XG4gIH1cblxuICBwdWJsaWMgZGlzbWlzc0FtZW5kbWVudEFuZEV2YWx1YXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMubmVlZHNBbWVuZG1lbnQgPSBmYWxzZTtcbiAgICByZXR1cm4gdGhpcy5jaGVja1Rlcm1pbmFsU3RhdGUoKTtcbiAgfVxuXG4gIHB1YmxpYyBjaGVja1Rlcm1pbmFsU3RhdGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZyA9IHRoaXMudGFyZ2V0R2F1Z2VzO1xuICAgIGlmIChnLmV4ZWN1dGl2ZSA+PSA5MCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5vdXRjb21lID0gJ3R5cmFubnknO1xuICAgICAgdGhpcy5vdXRjb21lUmVhc29uID1cbiAgICAgICAgJ1VuY2hlY2tlZCBFeGVjdXRpdmUgYXV0aG9yaXR5IG92ZXJ3aGVsbWVkIHRoZSBibHVlcHJpbnQgYW5kIHNlaXplZCBBYnNvbHV0ZSBQb3dlci4nO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIGlmIChnLmxlZ2lzbGF0dXJlID49IDkyIHx8IGcuanVkaWNpYXJ5ID49IDkyKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLm91dGNvbWUgPSAndHlyYW5ueSc7XG4gICAgICB0aGlzLm91dGNvbWVSZWFzb24gPVxuICAgICAgICAnQSBzaW5nbGUgYnJhbmNoIG1vbm9wb2xpemVkIHRoZSBzdGF0ZSB3aXRob3V0IGNvdW50ZXJiYWxhbmNpbmcgY2hlY2tzLic7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgaWYgKGcubGliZXJ0eSA8PSAxMikge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5vdXRjb21lID0gJ2NvbGxhcHNlJztcbiAgICAgIHRoaXMub3V0Y29tZVJlYXNvbiA9XG4gICAgICAgICdQdWJsaWMgTGliZXJ0eSBhbmQgY2l2aWMgY29uc2VudCBjb2xsYXBzZWQgdW5kZXIgdW5taXRpZ2F0ZWQgY3Jpc2lzIHNob2Nrcy4nO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuY3Jpc2lzSW5kZXggPj0gQ1JJU0VTLmxlbmd0aCkge1xuICAgICAgLy8gU3Vydml2ZWQgYWxsIDQgY3Jpc2VzIVxuICAgICAgY29uc3QgYmFsYW5jZUJvbnVzID1cbiAgICAgICAgTWF0aC5yb3VuZChnLmxpYmVydHkgKiAzKSArXG4gICAgICAgIE1hdGgubWF4KDAsIDE1MCAtIE1hdGguYWJzKGcuZXhlY3V0aXZlIC0gNTApICogMykgK1xuICAgICAgICB0aGlzLnF1aWxsc1JlbWFpbmluZyAqIDc1O1xuICAgICAgdGhpcy5zY29yZSArPSBiYWxhbmNlQm9udXM7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLm91dGNvbWUgPSAncmF0aWZpZWQnO1xuICAgICAgdGhpcy5vdXRjb21lUmVhc29uID1cbiAgICAgICAgJ1lvdXIgRW5saWdodGVubWVudCBibHVlcHJpbnQgd2l0aHN0b29kIGV2ZXJ5IGNvbnN0aXR1dGlvbmFsIGNyaXNpcyB3aXRoIGJhbGFuY2VkIHBvd2VycyEnO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBTaW1TbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzbG90czogeyAuLi50aGlzLnNsb3RzIH0sXG4gICAgICBnYXVnZXM6IHtcbiAgICAgICAgZXhlY3V0aXZlOiBNYXRoLnJvdW5kKHRoaXMuZ2F1Z2VzLmV4ZWN1dGl2ZSksXG4gICAgICAgIGxlZ2lzbGF0dXJlOiBNYXRoLnJvdW5kKHRoaXMuZ2F1Z2VzLmxlZ2lzbGF0dXJlKSxcbiAgICAgICAganVkaWNpYXJ5OiBNYXRoLnJvdW5kKHRoaXMuZ2F1Z2VzLmp1ZGljaWFyeSksXG4gICAgICAgIGxpYmVydHk6IE1hdGgucm91bmQodGhpcy5nYXVnZXMubGliZXJ0eSlcbiAgICAgIH0sXG4gICAgICB0YXJnZXRHYXVnZXM6IHsgLi4udGhpcy50YXJnZXRHYXVnZXMgfSxcbiAgICAgIGNyaXNpc0luZGV4OiB0aGlzLmNyaXNpc0luZGV4LFxuICAgICAgY3Jpc2lzQWN0aXZlOiB0aGlzLmNyaXNpc0FjdGl2ZSxcbiAgICAgIG5lZWRzQW1lbmRtZW50OiB0aGlzLm5lZWRzQW1lbmRtZW50LFxuICAgICAgcXVpbGxzUmVtYWluaW5nOiB0aGlzLnF1aWxsc1JlbWFpbmluZyxcbiAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgb3V0Y29tZTogdGhpcy5vdXRjb21lLFxuICAgICAgb3V0Y29tZVJlYXNvbjogdGhpcy5vdXRjb21lUmVhc29uLFxuICAgICAgY3Jpc2lzTG9nOiBbLi4udGhpcy5jcmlzaXNMb2ddLFxuICAgICAgdW5jaGVja2VkVHlyYW5ueTogdGhpcy51bmNoZWNrZWRUeXJhbm55LFxuICAgICAgYWN0aXZlQ3Jpc2lzSWQ6IHRoaXMuYWN0aXZlQ3Jpc2lzSWRcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IEFNRU5ETUVOVFMsIENSSVNFUywgTU9EVUxFX0JZX0lELCBNT0RVTEVTIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IEFtZW5kbWVudElkLCBNb2R1bGVJZCwgU2ltU25hcHNob3QgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIFNhbG9uVUkge1xuICBwcml2YXRlIGJ1czogRXZlbnRFbWl0dGVyO1xuICBwcml2YXRlIHNlbGVjdGVkTW9kdWxlOiBNb2R1bGVJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGJhbm5lclRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIGh1ZExheWVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1sYXllcicpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBhbWVuZG1lbnRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FtZW5kbWVudC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZGdhbWVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGdhbWUtb3ZlcmxheScpITtcblxuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNyaXNpcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY3Jpc2lzJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQW1lbmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFtZW5kJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQW1lbmRDYW5jZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFtZW5kLWNhbmNlbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXRyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0cnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGh1ZENyaXNpc0NvdW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jcmlzaXMtY291bnQnKSE7XG4gIHByaXZhdGUgaHVkUXVpbGxzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1xdWlsbHMnKSE7XG5cbiAgcHJpdmF0ZSBnYXVnZUV4ZWMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2F1Z2UtZXhlYycpITtcbiAgcHJpdmF0ZSBnYXVnZUxlZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYXVnZS1sZWcnKSE7XG4gIHByaXZhdGUgZ2F1Z2VKdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2F1Z2UtanVkJykhO1xuICBwcml2YXRlIGdhdWdlTGliID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhdWdlLWxpYicpITtcblxuICBwcml2YXRlIHZhbEV4ZWMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWV4ZWMnKSE7XG4gIHByaXZhdGUgdmFsTGVnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1sZWcnKSE7XG4gIHByaXZhdGUgdmFsSnVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1qdWQnKSE7XG4gIHByaXZhdGUgdmFsTGliID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1saWInKSE7XG5cbiAgcHJpdmF0ZSBmaWxsRXhlYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmaWxsLWV4ZWMnKSE7XG4gIHByaXZhdGUgZmlsbExlZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdmaWxsLWxlZycpITtcbiAgcHJpdmF0ZSBmaWxsSnVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZpbGwtanVkJykhO1xuICBwcml2YXRlIGZpbGxMaWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZmlsbC1saWInKSE7XG5cbiAgcHJpdmF0ZSBjcmlzaXNCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLWJhbm5lcicpITtcbiAgcHJpdmF0ZSBjcmlzaXNCYW5uZXJUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtYmFubmVyLXRpdGxlJykhO1xuICBwcml2YXRlIGNyaXNpc0Jhbm5lckRlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLWJhbm5lci1kZXNjJykhO1xuXG4gIHByaXZhdGUgdG9vbHRpcFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2x0aXAtdGl0bGUnKSE7XG4gIHByaXZhdGUgdG9vbHRpcFBoaWxvc29waGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2x0aXAtcGhpbG9zb3BoZXInKSE7XG4gIHByaXZhdGUgdG9vbHRpcERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9vbHRpcC1kZXNjJykhO1xuXG4gIHByaXZhdGUgbW9kdWxlVHJheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtb2R1bGUtdHJheScpITtcbiAgcHJpdmF0ZSBhbWVuZG1lbnRDb250ZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FtZW5kbWVudC1jb250ZXh0JykhO1xuICBwcml2YXRlIGFtZW5kbWVudE9wdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYW1lbmRtZW50LW9wdGlvbnMnKSE7XG5cbiAgcHJpdmF0ZSBlbmRnYW1lU2VhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmRnYW1lLXNlYWwnKSBhcyBIVE1MSW1hZ2VFbGVtZW50O1xuICBwcml2YXRlIGVuZGdhbWVUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmRnYW1lLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZGdhbWVTdWJ0aXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmRnYW1lLXN1YnRpdGxlJykhO1xuICBwcml2YXRlIGVuZGdhbWVTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmRnYW1lLXNjb3JlJykhO1xuICBwcml2YXRlIGVuZGdhbWVQcmluY2lwbGVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZGdhbWUtcHJpbmNpcGxlcycpITtcblxuICBwcml2YXRlIGNhcmRFbHM6IE1hcDxNb2R1bGVJZCwgSFRNTEVsZW1lbnQ+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIGRyYWdnaW5nTW9kdWxlOiBNb2R1bGVJZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdHaG9zdEVsOiBIVE1MSW1hZ2VFbGVtZW50IHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoYnVzOiBFdmVudEVtaXR0ZXIpIHtcbiAgICB0aGlzLmJ1cyA9IGJ1cztcbiAgICB0aGlzLmJ1aWxkTW9kdWxlVHJheSgpO1xuICAgIHRoaXMuYnVpbGRBbWVuZG1lbnRDYXJkcygpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZE1vZHVsZVRyYXkoKTogdm9pZCB7XG4gICAgdGhpcy5tb2R1bGVUcmF5LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgbW9kIG9mIE1PRFVMRVMpIHtcbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGNhcmQudHlwZSA9ICdidXR0b24nO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSAnbW9kLWNhcmQnO1xuICAgICAgY2FyZC5kYXRhc2V0Lm1vZHVsZUlkID0gbW9kLmlkO1xuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxzcGFuIGNsYXNzPVwibW9kLXdpcmVkLWJhZGdlIGhpZGRlblwiPldpcmVkPC9zcGFuPlxuICAgICAgICA8aW1nIHNyYz1cIiR7bW9kLnNwcml0ZVBhdGh9XCIgYWx0PVwiJHttb2QubmFtZX1cIiBkcmFnZ2FibGU9XCJmYWxzZVwiIC8+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwibW9kLWNhcmQtbmFtZVwiPiR7bW9kLnNob3J0TmFtZX08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwibW9kLWNhcmQtdGFnXCI+JHttb2QucGhpbG9zb3BoZXJ9PC9zcGFuPlxuICAgICAgYDtcblxuICAgICAgY2FyZC5hZGRFdmVudExpc3RlbmVyKCdtb3VzZWVudGVyJywgKCkgPT4gdGhpcy5zaG93VG9vbHRpcChtb2QuaWQpKTtcbiAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignZm9jdXMnLCAoKSA9PiB0aGlzLnNob3dUb29sdGlwKG1vZC5pZCkpO1xuXG4gICAgICAvLyBQb2ludGVyIGRyYWctb3ItdGFwIHN1cHBvcnQgc28gYm90aCBtb3VzZSBkcmFnIGFuZCBvbmUtdGFwIHBsYWNlbWVudCB3b3JrIHNtb290aGx5XG4gICAgICBjYXJkLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgKGUpID0+IHtcbiAgICAgICAgaWYgKGUuYnV0dG9uICE9PSAwICYmIGUucG9pbnRlclR5cGUgPT09ICdtb3VzZScpIHJldHVybjtcbiAgICAgICAgdGhpcy5zaG93VG9vbHRpcChtb2QuaWQpO1xuICAgICAgICB0aGlzLmRyYWdnaW5nTW9kdWxlID0gbW9kLmlkO1xuICAgICAgICBjb25zdCBzdGFydFggPSBlLmNsaWVudFg7XG4gICAgICAgIGNvbnN0IHN0YXJ0WSA9IGUuY2xpZW50WTtcbiAgICAgICAgbGV0IGRyYWdnZWQgPSBmYWxzZTtcblxuICAgICAgICBjb25zdCBvbk1vdmUgPSAobWU6IFBvaW50ZXJFdmVudCkgPT4ge1xuICAgICAgICAgIGlmICghdGhpcy5kcmFnZ2luZ01vZHVsZSkgcmV0dXJuO1xuICAgICAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KG1lLmNsaWVudFggLSBzdGFydFgsIG1lLmNsaWVudFkgLSBzdGFydFkpO1xuICAgICAgICAgIGlmICghZHJhZ2dlZCAmJiBkaXN0ID4gMTApIHtcbiAgICAgICAgICAgIGRyYWdnZWQgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5jcmVhdGVEcmFnR2hvc3QobW9kLnNwcml0ZVBhdGgsIG1lLmNsaWVudFgsIG1lLmNsaWVudFkpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoZHJhZ2dlZCAmJiB0aGlzLmRyYWdHaG9zdEVsKSB7XG4gICAgICAgICAgICB0aGlzLmRyYWdHaG9zdEVsLnN0eWxlLmxlZnQgPSBgJHttZS5jbGllbnRYfXB4YDtcbiAgICAgICAgICAgIHRoaXMuZHJhZ0dob3N0RWwuc3R5bGUudG9wID0gYCR7bWUuY2xpZW50WX1weGA7XG4gICAgICAgICAgfVxuICAgICAgICB9O1xuXG4gICAgICAgIGNvbnN0IG9uVXAgPSAodWU6IFBvaW50ZXJFdmVudCkgPT4ge1xuICAgICAgICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIG9uTW92ZSk7XG4gICAgICAgICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIG9uVXApO1xuICAgICAgICAgIGNvbnN0IGFjdGl2ZU1vZCA9IHRoaXMuZHJhZ2dpbmdNb2R1bGU7XG4gICAgICAgICAgdGhpcy5kcmFnZ2luZ01vZHVsZSA9IG51bGw7XG4gICAgICAgICAgdGhpcy5yZW1vdmVEcmFnR2hvc3QoKTtcblxuICAgICAgICAgIGlmICghYWN0aXZlTW9kKSByZXR1cm47XG4gICAgICAgICAgaWYgKGRyYWdnZWQpIHtcbiAgICAgICAgICAgIHRoaXMuYnVzLmVtaXQoJ3VpOmRyb3BGcm9tVHJheScsIHtcbiAgICAgICAgICAgICAgY2xpZW50WDogdWUuY2xpZW50WCxcbiAgICAgICAgICAgICAgY2xpZW50WTogdWUuY2xpZW50WSxcbiAgICAgICAgICAgICAgbW9kdWxlSWQ6IGFjdGl2ZU1vZFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIFRvZ2dsZSBzZWxlY3Rpb24gZm9yIHRhcC1zbG90IHBsYWNlbWVudFxuICAgICAgICAgICAgY29uc3QgbmV4dCA9IHRoaXMuc2VsZWN0ZWRNb2R1bGUgPT09IGFjdGl2ZU1vZCA/IG51bGwgOiBhY3RpdmVNb2Q7XG4gICAgICAgICAgICB0aGlzLnNldFNlbGVjdGVkTW9kdWxlKG5leHQpO1xuICAgICAgICAgICAgdGhpcy5idXMuZW1pdCgndWk6c2VsZWN0TW9kdWxlJywgbmV4dCk7XG4gICAgICAgICAgfVxuICAgICAgICB9O1xuXG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIG9uTW92ZSk7XG4gICAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVydXAnLCBvblVwKTtcbiAgICAgIH0pO1xuXG4gICAgICB0aGlzLm1vZHVsZVRyYXkuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgICB0aGlzLmNhcmRFbHMuc2V0KG1vZC5pZCwgY2FyZCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVEcmFnR2hvc3Qoc3JjOiBzdHJpbmcsIHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5yZW1vdmVEcmFnR2hvc3QoKTtcbiAgICBjb25zdCBpbWcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdpbWcnKTtcbiAgICBpbWcuc3JjID0gc3JjO1xuICAgIGltZy5zdHlsZS5wb3NpdGlvbiA9ICdmaXhlZCc7XG4gICAgaW1nLnN0eWxlLmxlZnQgPSBgJHt4fXB4YDtcbiAgICBpbWcuc3R5bGUudG9wID0gYCR7eX1weGA7XG4gICAgaW1nLnN0eWxlLndpZHRoID0gJzY0cHgnO1xuICAgIGltZy5zdHlsZS5oZWlnaHQgPSAnNjRweCc7XG4gICAgaW1nLnN0eWxlLnRyYW5zZm9ybSA9ICd0cmFuc2xhdGUoLTUwJSwgLTUwJSknO1xuICAgIGltZy5zdHlsZS5wb2ludGVyRXZlbnRzID0gJ25vbmUnO1xuICAgIGltZy5zdHlsZS56SW5kZXggPSAnNTAnO1xuICAgIGltZy5zdHlsZS5maWx0ZXIgPSAnZHJvcC1zaGFkb3coMCA2cHggMTBweCByZ2JhKDAsMCwwLDAuNDUpKSc7XG4gICAgZG9jdW1lbnQuYm9keS5hcHBlbmRDaGlsZChpbWcpO1xuICAgIHRoaXMuZHJhZ0dob3N0RWwgPSBpbWc7XG4gIH1cblxuICBwcml2YXRlIHJlbW92ZURyYWdHaG9zdCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5kcmFnR2hvc3RFbCkge1xuICAgICAgdGhpcy5kcmFnR2hvc3RFbC5yZW1vdmUoKTtcbiAgICAgIHRoaXMuZHJhZ0dob3N0RWwgPSBudWxsO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRBbWVuZG1lbnRDYXJkcygpOiB2b2lkIHtcbiAgICB0aGlzLmFtZW5kbWVudE9wdGlvbnMuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBhbWVuZCBvZiBBTUVORE1FTlRTKSB7XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBjYXJkLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gJ2FtZW5kLWNhcmQnO1xuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGg0PiR7YW1lbmQudGl0bGV9PC9oND5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGFjdGljXCI+JHthbWVuZC50YWN0aWN9PC9kaXY+XG4gICAgICAgICAgPHA+JHthbWVuZC5kZXNjcmlwdGlvbn08L3A+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYW1lbmQtZWZmZWN0c1wiPiR7YW1lbmQuZWZmZWN0VGV4dH08L2Rpdj5cbiAgICAgIGA7XG4gICAgICBjYXJkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmhpZGVBbWVuZG1lbnRNb2RhbCgpO1xuICAgICAgICB0aGlzLmJ1cy5lbWl0KCdhY3Rpb246YXBwbHlBbWVuZG1lbnQnLCBhbWVuZC5pZCBhcyBBbWVuZG1lbnRJZCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMuYW1lbmRtZW50T3B0aW9ucy5hcHBlbmRDaGlsZChjYXJkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYnVzLmVtaXQoJ2FjdGlvbjpzdGFydCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DcmlzaXMuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmJ1cy5lbWl0KCdhY3Rpb246cnVuQ3Jpc2lzJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkFtZW5kLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaG93QW1lbmRtZW50TW9kYWwoXG4gICAgICAgICdDaG9vc2UgaG93IHRvIGFtZW5kIHRoZSBjb25zdGl0dXRpb24gYW5kIHJlc3RvcmUgdGhlIGJhbGFuY2Ugb2YgcG93ZXI6J1xuICAgICAgKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQW1lbmRDYW5jZWwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmhpZGVBbWVuZG1lbnRNb2RhbCgpO1xuICAgICAgdGhpcy5idXMuZW1pdCgnYWN0aW9uOmRpc21pc3NBbWVuZG1lbnQnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYnVzLmVtaXQoJ2FjdGlvbjp0b2dnbGVNdXRlJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJldHJ5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5idXMuZW1pdCgnYWN0aW9uOnJlc3RhcnQnKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnVzLm9uKCd1aTpob3Zlck1vZHVsZScsIChtb2RJZDogTW9kdWxlSWQpID0+IHtcbiAgICAgIHRoaXMuc2hvd1Rvb2x0aXAobW9kSWQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idXMub24oJ3VpOnNlbGVjdE1vZHVsZScsIChtb2RJZDogTW9kdWxlSWQgfCBudWxsKSA9PiB7XG4gICAgICB0aGlzLnNldFNlbGVjdGVkTW9kdWxlKG1vZElkKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTZWxlY3RlZE1vZHVsZShtb2RJZDogTW9kdWxlSWQgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZE1vZHVsZSA9IG1vZElkO1xuICAgIGZvciAoY29uc3QgW2lkLCBlbF0gb2YgdGhpcy5jYXJkRWxzKSB7XG4gICAgICBlbC5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIGlkID09PSBtb2RJZCk7XG4gICAgfVxuICAgIGlmIChtb2RJZCkge1xuICAgICAgdGhpcy5zaG93VG9vbHRpcChtb2RJZCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNob3dUb29sdGlwKG1vZElkOiBNb2R1bGVJZCk6IHZvaWQge1xuICAgIGNvbnN0IG1vZCA9IE1PRFVMRV9CWV9JRFttb2RJZF07XG4gICAgaWYgKCFtb2QpIHJldHVybjtcbiAgICB0aGlzLnRvb2x0aXBUaXRsZS50ZXh0Q29udGVudCA9IG1vZC5uYW1lO1xuICAgIHRoaXMudG9vbHRpcFBoaWxvc29waGVyLnRleHRDb250ZW50ID0gYFx1MjAxNCAke21vZC5waGlsb3NvcGhlcn1gO1xuICAgIHRoaXMudG9vbHRpcERlc2MudGV4dENvbnRlbnQgPSBtb2QudG9vbHRpcDtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZEljb24obXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gIH1cblxuICBwdWJsaWMgc2hvd0Jhbm5lcih0aXRsZTogc3RyaW5nLCBkZXNjOiBzdHJpbmcsIHRvbmU6ICduZXV0cmFsJyB8ICdzYWZlJyB8ICdkYW5nZXInLCBtcyA9IDQyMDApOiB2b2lkIHtcbiAgICB0aGlzLmNyaXNpc0Jhbm5lclRpdGxlLnRleHRDb250ZW50ID0gdGl0bGU7XG4gICAgdGhpcy5jcmlzaXNCYW5uZXJEZXNjLnRleHRDb250ZW50ID0gZGVzYztcbiAgICB0aGlzLmNyaXNpc0Jhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nLCAnc2FmZScsICdkYW5nZXInKTtcbiAgICBpZiAodG9uZSAhPT0gJ25ldXRyYWwnKSB7XG4gICAgICB0aGlzLmNyaXNpc0Jhbm5lci5jbGFzc0xpc3QuYWRkKHRvbmUpO1xuICAgIH1cbiAgICBpZiAodGhpcy5iYW5uZXJUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmJhbm5lclRpbWVyKTtcbiAgICB9XG4gICAgaWYgKG1zID4gMCkge1xuICAgICAgdGhpcy5iYW5uZXJUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGhpcy5jcmlzaXNCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9LCBtcyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGhpZGVCYW5uZXIoKTogdm9pZCB7XG4gICAgdGhpcy5jcmlzaXNCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgc2hvd0FtZW5kbWVudE1vZGFsKGNvbnRleHRUZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmFtZW5kbWVudENvbnRleHQudGV4dENvbnRlbnQgPSBjb250ZXh0VGV4dDtcbiAgICB0aGlzLmFtZW5kbWVudE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgaGlkZUFtZW5kbWVudE1vZGFsKCk6IHZvaWQge1xuICAgIHRoaXMuYW1lbmRtZW50T3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICAvLyBTY3JlZW4gdmlzaWJpbGl0eVxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmh1ZExheWVyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAncGxheWluZycpO1xuICAgIHRoaXMuZW5kZ2FtZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgaWYgKHNuYXAuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuaGlkZUFtZW5kbWVudE1vZGFsKCk7XG4gICAgfVxuXG4gICAgLy8gQ3Jpc2lzIHByb2dyZXNzICYgUXVpbGxzXG4gICAgY29uc3QgZGlzcGxheUNyaXNpcyA9IE1hdGgubWluKHNuYXAuY3Jpc2lzSW5kZXggKyAxLCBDUklTRVMubGVuZ3RoKTtcbiAgICB0aGlzLmh1ZENyaXNpc0NvdW50LnRleHRDb250ZW50ID0gYENyaXNpcyAke2Rpc3BsYXlDcmlzaXN9IC8gJHtDUklTRVMubGVuZ3RofWA7XG4gICAgdGhpcy5odWRRdWlsbHMudGV4dENvbnRlbnQgPSBgJHtzbmFwLnF1aWxsc1JlbWFpbmluZ31gO1xuXG4gICAgLy8gTGl2ZSBCYWxhbmNlIEdhdWdlc1xuICAgIHRoaXMudXBkYXRlR2F1Z2UodGhpcy5nYXVnZUV4ZWMsIHRoaXMudmFsRXhlYywgdGhpcy5maWxsRXhlYywgc25hcC5nYXVnZXMuZXhlY3V0aXZlLCBzbmFwLmdhdWdlcy5leGVjdXRpdmUgPj0gNzgpO1xuICAgIHRoaXMudXBkYXRlR2F1Z2UodGhpcy5nYXVnZUxlZywgdGhpcy52YWxMZWcsIHRoaXMuZmlsbExlZywgc25hcC5nYXVnZXMubGVnaXNsYXR1cmUsIHNuYXAuZ2F1Z2VzLmxlZ2lzbGF0dXJlID49IDg0IHx8IHNuYXAuZ2F1Z2VzLmxlZ2lzbGF0dXJlIDw9IDE1KTtcbiAgICB0aGlzLnVwZGF0ZUdhdWdlKHRoaXMuZ2F1Z2VKdWQsIHRoaXMudmFsSnVkLCB0aGlzLmZpbGxKdWQsIHNuYXAuZ2F1Z2VzLmp1ZGljaWFyeSwgc25hcC5nYXVnZXMuanVkaWNpYXJ5ID49IDg0IHx8IHNuYXAuZ2F1Z2VzLmp1ZGljaWFyeSA8PSAxNSk7XG4gICAgdGhpcy51cGRhdGVHYXVnZSh0aGlzLmdhdWdlTGliLCB0aGlzLnZhbExpYiwgdGhpcy5maWxsTGliLCBzbmFwLmdhdWdlcy5saWJlcnR5LCBzbmFwLmdhdWdlcy5saWJlcnR5IDw9IDI4KTtcblxuICAgIC8vIFVwZGF0ZSBwbGFjZWQgYmFkZ2VzIG9uIG1vZHVsZSB0cmF5XG4gICAgY29uc3QgcGxhY2VkU2V0ID0gbmV3IFNldChPYmplY3QudmFsdWVzKHNuYXAuc2xvdHMpLmZpbHRlcihCb29sZWFuKSBhcyBNb2R1bGVJZFtdKTtcbiAgICBmb3IgKGNvbnN0IFtpZCwgZWxdIG9mIHRoaXMuY2FyZEVscykge1xuICAgICAgY29uc3QgaXNQbGFjZWQgPSBwbGFjZWRTZXQuaGFzKGlkKTtcbiAgICAgIGVsLmNsYXNzTGlzdC50b2dnbGUoJ3BsYWNlZCcsIGlzUGxhY2VkKTtcbiAgICAgIGNvbnN0IGJhZGdlID0gZWwucXVlcnlTZWxlY3RvcignLm1vZC13aXJlZC1iYWRnZScpO1xuICAgICAgaWYgKGJhZGdlKSBiYWRnZS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGFjZWQpO1xuICAgIH1cblxuICAgIC8vIEJ1dHRvbnNcbiAgICBjb25zdCBuZXh0Q3Jpc2lzID0gQ1JJU0VTW3NuYXAuY3Jpc2lzSW5kZXhdO1xuICAgIGNvbnN0IGNvbXBhY3QgPSB3aW5kb3cuaW5uZXJXaWR0aCA8PSA5NjA7XG4gICAgdGhpcy5idG5DcmlzaXMudGV4dENvbnRlbnQgPSBuZXh0Q3Jpc2lzXG4gICAgICA/IGNvbXBhY3RcbiAgICAgICAgPyBgUnVuIENyaXNpcyAke3NuYXAuY3Jpc2lzSW5kZXggKyAxfWBcbiAgICAgICAgOiBgUnVuOiAke25leHRDcmlzaXMudGl0bGUucmVwbGFjZSgvXkNyaXNpcyBbSVZdKzpcXHMqLywgJycpfWBcbiAgICAgIDogJ1JhdGlmeSBDaGFydGVyJztcbiAgICB0aGlzLmJ0bkFtZW5kLnRleHRDb250ZW50ID0gY29tcGFjdCA/ICdBbWVuZCcgOiAnRHJhZnQgQW1lbmRtZW50JztcbiAgICB0aGlzLmJ0bkNyaXNpcy5kaXNhYmxlZCA9IHNuYXAubmVlZHNBbWVuZG1lbnQ7XG5cbiAgICBjb25zdCBzaG93QW1lbmRCdG4gPSBzbmFwLnF1aWxsc1JlbWFpbmluZyA+IDAgJiYgKHNuYXAubmVlZHNBbWVuZG1lbnQgfHwgc25hcC51bmNoZWNrZWRUeXJhbm55IHx8IHNuYXAuZ2F1Z2VzLmxpYmVydHkgPD0gMzUpO1xuICAgIHRoaXMuYnRuQW1lbmQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIXNob3dBbWVuZEJ0bik7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVuZGVyRW5kZ2FtZShzbmFwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUdhdWdlKFxuICAgIGNvbnRhaW5lcjogSFRNTEVsZW1lbnQsXG4gICAgdmFsRWw6IEhUTUxFbGVtZW50LFxuICAgIGZpbGxFbDogSFRNTEVsZW1lbnQsXG4gICAgdmFsdWU6IG51bWJlcixcbiAgICBkYW5nZXI6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgdmFsRWwudGV4dENvbnRlbnQgPSBgJHt2YWx1ZX1gO1xuICAgIGZpbGxFbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWF4KDMsIE1hdGgubWluKDEwMCwgdmFsdWUpKX0lYDtcbiAgICBjb250YWluZXIuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgZGFuZ2VyKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kZ2FtZShzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmIChzbmFwLm91dGNvbWUgPT09ICdyYXRpZmllZCcpIHtcbiAgICAgIHRoaXMuZW5kZ2FtZVRpdGxlLnRleHRDb250ZW50ID0gJ0NvbnN0aXR1dGlvbiBSYXRpZmllZCEnO1xuICAgICAgdGhpcy5lbmRnYW1lVGl0bGUuc3R5bGUuY29sb3IgPSAnIzFmNWU0Mic7XG4gICAgICB0aGlzLmVuZGdhbWVTZWFsLnN0eWxlLmZpbHRlciA9ICdkcm9wLXNoYWRvdygwIDRweCAxMHB4IHJnYmEoMzEsIDk0LCA2NiwgMC41KSknO1xuICAgIH0gZWxzZSBpZiAoc25hcC5vdXRjb21lID09PSAndHlyYW5ueScpIHtcbiAgICAgIHRoaXMuZW5kZ2FtZVRpdGxlLnRleHRDb250ZW50ID0gJ0ZhbGwgdG8gQWJzb2x1dGUgVHlyYW5ueSc7XG4gICAgICB0aGlzLmVuZGdhbWVUaXRsZS5zdHlsZS5jb2xvciA9ICcjOWUyMzFiJztcbiAgICAgIHRoaXMuZW5kZ2FtZVNlYWwuc3R5bGUuZmlsdGVyID0gJ2dyYXlzY2FsZSgwLjc1KSBkcm9wLXNoYWRvdygwIDRweCAxMHB4IHJnYmEoMCwwLDAsMC40KSknO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZGdhbWVUaXRsZS50ZXh0Q29udGVudCA9ICdDb25zdGl0dXRpb25hbCBDb2xsYXBzZSc7XG4gICAgICB0aGlzLmVuZGdhbWVUaXRsZS5zdHlsZS5jb2xvciA9ICcjOGEzMjFhJztcbiAgICAgIHRoaXMuZW5kZ2FtZVNlYWwuc3R5bGUuZmlsdGVyID0gJ2dyYXlzY2FsZSgwLjg1KSBkcm9wLXNoYWRvdygwIDRweCAxMHB4IHJnYmEoMCwwLDAsMC40KSknO1xuICAgIH1cblxuICAgIHRoaXMuZW5kZ2FtZVN1YnRpdGxlLnRleHRDb250ZW50ID0gc25hcC5vdXRjb21lUmVhc29uO1xuICAgIHRoaXMuZW5kZ2FtZVNjb3JlLnRleHRDb250ZW50ID0gYENvbnN0aXR1dGlvbmFsIFNjb3JlOiAke3NuYXAuc2NvcmV9ICBcdTIwMjIgIEZpbmFsIExpYmVydHk6ICR7c25hcC5nYXVnZXMubGliZXJ0eX0gIFx1MjAyMiAgRXhlYzogJHtzbmFwLmdhdWdlcy5leGVjdXRpdmV9YDtcblxuICAgIHRoaXMuZW5kZ2FtZVByaW5jaXBsZXMuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBlbnRyeSBvZiBzbmFwLmNyaXNpc0xvZykge1xuICAgICAgY29uc3QgZGl2ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBkaXYuY2xhc3NOYW1lID0gYHByaW5jaXBsZS1pdGVtICR7ZW50cnkuaGVsZCA/ICdoZWxkJyA6ICdmYWlsZWQnfWA7XG4gICAgICBkaXYuaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3Bhbj48c3Ryb25nPiR7ZW50cnkudGl0bGV9PC9zdHJvbmc+PGJyLz48c21hbGw+JHtlbnRyeS5wcmluY2lwbGVzVGVzdGVkfTwvc21hbGw+PC9zcGFuPlxuICAgICAgICA8c3Bhbj4ke2VudHJ5LmhlbGQgPyAnXHUyNzEzIEhlbGQnIDogJ1x1MjcxNyBCcmVhY2hlZCd9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIHRoaXMuZW5kZ2FtZVByaW5jaXBsZXMuYXBwZW5kQ2hpbGQoZGl2KTtcbiAgICB9XG4gIH1cbn1cbiJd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bkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxVQUFVLEVBQUUsQ0FBQztBQUNqRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBSSxLQUFLLEVBQUU7QUFDWCxnQkFBTSxXQUFXLEVBQUU7QUFBQSxRQUNyQjtBQUNBLGdCQUFRO0FBQUEsTUFDVjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGNBQU0sVUFBVSxJQUFJO0FBQUEsTUFDdEI7QUFBQSxNQUNBLFNBQVM7QUFDUCxjQUFNLFVBQVUsS0FBSztBQUFBLE1BQ3ZCO0FBQUEsTUFDQSxZQUFZLFFBQWdCLFVBQTJCO0FBQ3JELFlBQUksS0FBSyxzQkFBc0IsRUFBRSxRQUFRLFNBQVMsQ0FBQztBQUFBLE1BQ3JEO0FBQUEsTUFDQSxZQUFZO0FBQ1YsWUFBSSxLQUFLLGtCQUFrQjtBQUFBLE1BQzdCO0FBQUEsTUFDQSxlQUFlLElBQWlCO0FBQzlCLFlBQUksS0FBSyx5QkFBeUIsRUFBRTtBQUFBLE1BQ3RDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
