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

  // ../tmp/pf-build-phaser-shim-Lzrt0b/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-Lzrt0b/phaser-global-shim.cjs"(exports, module) {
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

  // src/audioManager.ts
  var AUDIO_TRACKS = {
    bgm: "assets/audio/runnymede_bgm.mp3",
    parchment: "assets/audio/sfx_parchment.wav",
    wax_stamp: "assets/audio/sfx_wax_stamp.wav",
    quill: "assets/audio/sfx_quill.wav",
    crisis_horn: "assets/audio/sfx_crisis_horn.wav",
    victory: "assets/audio/sfx_victory.wav",
    defeat: "assets/audio/sfx_defeat.wav",
    click: "assets/audio/sfx_click.wav",
    clout: "assets/audio/sfx_clout.wav"
  };
  var RunnymedeAudio = class {
    kit;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.kit = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.72,
        muteStorageKey: "seals_of_runnymede_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.kit.load(AUDIO_TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      try {
        this.kit.unlock();
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.kit.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 600 });
        }
      } catch {
      }
    }
    playSfx(key, volume = 0.75, jitter = 0.04) {
      try {
        this.kit.unlock();
        this.kit.playSfx(key, { volume, jitter });
      } catch {
      }
    }
    toggleMute() {
      try {
        return this.kit.toggleMute();
      } catch {
        return false;
      }
    }
    isMuted() {
      try {
        return this.kit.isMuted();
      } catch {
        return false;
      }
    }
    dispose() {
      try {
        this.kit.dispose();
      } catch {
      }
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/charterData.ts
  var NEGOTIATION_ROUNDS = [
    {
      roundNumber: 1,
      articleNumeral: "I",
      title: "Article I: Scutage & Consent for Taxation",
      prompt: "Rebellious barons refuse arbitrary war taxes, while the Crown warns that border garrisons need silver.",
      options: [
        {
          id: "tax_common_counsel",
          title: "Consent by Common Counsel",
          stance: "barons",
          stanceLabel: "Barons Charter",
          description: "No extraordinary scutage or aid may be levied without the Common Counsel of the realm.",
          effects: { barons: 18, merchants: 8, authority: -16, defense: -14 },
          cloutGain: 0,
          tag: "tax_consent"
        },
        {
          id: "tax_capped_levy",
          title: "Capped Scutage & Three Aids",
          stance: "compromise",
          stanceLabel: "Compromise",
          description: "Allow three customary royal aids at fixed rates; all further taxes require baronial consent.",
          effects: { barons: 10, merchants: 5, authority: -10, defense: -4 },
          cloutGain: 1,
          tag: "tax_compromise"
        },
        {
          id: "tax_royal_writ",
          title: "Emergency Crown Levies",
          stance: "crown",
          stanceLabel: "Crown Writ",
          description: "Preserve unilateral royal war levies whenever castles face threat, funding strong garrisons.",
          effects: { barons: -18, merchants: -8, authority: 14, defense: 16 },
          cloutGain: 0,
          tag: "tax_crown"
        }
      ]
    },
    {
      roundNumber: 2,
      articleNumeral: "II",
      title: "Article II: Due Process & Trial by Peers",
      prompt: "Nobles and townsfolk alike demand an end to secret arrests and seized estates without lawful trial.",
      options: [
        {
          id: "justice_peers",
          title: "Lawful Judgment of Equals",
          stance: "barons",
          stanceLabel: "Rule of Law",
          description: "No free person shall be imprisoned or dispossessed except by judgment of peers and the law of the land.",
          effects: { barons: 16, merchants: 12, church: 8, authority: -18, defense: -8 },
          cloutGain: 0,
          tag: "trial_peers"
        },
        {
          id: "justice_circuit",
          title: "Fixed Westminster Assizes",
          stance: "compromise",
          stanceLabel: "Compromise",
          description: "Hold regular public courts at fixed places with royal judges overseen by local knights.",
          effects: { barons: 8, merchants: 10, church: 6, authority: -10, defense: -2 },
          cloutGain: 1,
          tag: "fixed_courts"
        },
        {
          id: "justice_fines",
          title: "Crown Bench & Royal Fines",
          stance: "crown",
          stanceLabel: "Crown Writ",
          description: "Keep swift royal justices answering solely to the monarch, replenishing the royal exchequer.",
          effects: { barons: -14, merchants: -12, church: -6, authority: 14, defense: 14 },
          cloutGain: 0,
          tag: "crown_courts"
        }
      ]
    },
    {
      roundNumber: 3,
      articleNumeral: "III",
      title: "Article III: Trade, Tolls & Uniform Measures",
      prompt: "London merchants protest erratic river tolls and inconsistent weights that choke commerce.",
      options: [
        {
          id: "trade_measures",
          title: "Uniform Weights & Safe Passage",
          stance: "compromise",
          stanceLabel: "Compromise",
          description: "Establish one measure of wine, ale, and grain across England and guarantee safe passage for traders.",
          effects: { merchants: 18, barons: 4, authority: -8, defense: 4 },
          cloutGain: 1,
          tag: "uniform_weights"
        },
        {
          id: "trade_london_free",
          title: "Abolish All River Tolls",
          stance: "barons",
          stanceLabel: "Guild Charter",
          description: "Confirm London\u2019s ancient liberties and dismantle all royal river weirs and customs duties.",
          effects: { merchants: 22, barons: 6, authority: -12, defense: -16 },
          cloutGain: 0,
          tag: "free_trade"
        },
        {
          id: "trade_crown_customs",
          title: "Royal Port Tariffs",
          stance: "crown",
          stanceLabel: "Crown Writ",
          description: "Standardize weights but collect a fixed royal tariff at every port to pay the realm\u2019s archers.",
          effects: { merchants: -16, barons: -4, authority: 10, defense: 18 },
          cloutGain: 0,
          tag: "royal_tariffs"
        }
      ]
    },
    {
      roundNumber: 4,
      articleNumeral: "IV",
      title: "Article IV: Liberties of the English Church",
      prompt: "The Archbishop of Canterbury insists the Church remain free from royal meddling in its elections.",
      options: [
        {
          id: "church_free",
          title: "Freedom of Canonical Elections",
          stance: "church",
          stanceLabel: "Church Charter",
          description: "Declare the English Church free, with inviolable rights and independent election of bishops.",
          effects: { church: 20, barons: 6, authority: -14, defense: -10 },
          cloutGain: 0,
          tag: "church_free"
        },
        {
          id: "church_concordat",
          title: "Concordat of Canterbury",
          stance: "compromise",
          stanceLabel: "Compromise",
          description: "Guarantee free church elections while retaining customary feudal homage for church estates.",
          effects: { church: 12, barons: 4, merchants: 4, authority: -8, defense: -2 },
          cloutGain: 1,
          tag: "church_concordat"
        },
        {
          id: "church_revenues",
          title: "Crown Custody of Vacant Sees",
          stance: "crown",
          stanceLabel: "Crown Writ",
          description: "Allow the Crown to collect revenues from vacant bishoprics to bolster frontier castles.",
          effects: { church: -20, barons: -4, authority: 12, defense: 16 },
          cloutGain: 0,
          tag: "church_crown"
        }
      ]
    },
    {
      roundNumber: 5,
      articleNumeral: "V",
      title: "Article V: Royal Forests & Sheriffs\u2019 Conduct",
      prompt: "County sheriffs seize livestock and timber under harsh Forest Laws, sparking unrest in the shires.",
      options: [
        {
          id: "forest_disafforest",
          title: "Disafforest New Royal Lands",
          stance: "barons",
          stanceLabel: "Shire Charter",
          description: "Return all lands newly enclosed as royal forest and strip sheriffs of arbitrary seizure powers.",
          effects: { barons: 16, merchants: 10, church: 4, authority: -12, defense: -12 },
          cloutGain: 0,
          tag: "forest_reform"
        },
        {
          id: "forest_inquest",
          title: "Twelve-Knight Shire Inquest",
          stance: "compromise",
          stanceLabel: "Compromise",
          description: "Swear twelve elected knights per county to audit corrupt bailiffs while preserving lawful royal dues.",
          effects: { barons: 10, merchants: 8, church: 4, authority: -8, defense: -2 },
          cloutGain: 1,
          tag: "shire_inquest"
        },
        {
          id: "forest_crown",
          title: "Uphold Royal Forest Fines",
          stance: "crown",
          stanceLabel: "Crown Writ",
          description: "Maintain royal forest courts and timber rights to finance ships and border forts.",
          effects: { barons: -14, merchants: -10, church: -6, authority: 12, defense: 15 },
          cloutGain: 0,
          tag: "forest_crown"
        }
      ]
    },
    {
      roundNumber: 6,
      articleNumeral: "VI",
      title: "Article VI: Feudal Reliefs, Wards & Widows",
      prompt: "Heirs and widows face ruinous inheritance fees when estates pass under royal wardship.",
      options: [
        {
          id: "wards_cap",
          title: "Fixed Reliefs & Widows\u2019 Dower",
          stance: "barons",
          stanceLabel: "Family Rights",
          description: "Cap inheritance fees at ancient custom and forbid forcing any widow to remarry against her will.",
          effects: { barons: 14, church: 12, merchants: 6, authority: -12, defense: -12 },
          cloutGain: 0,
          tag: "widows_rights"
        },
        {
          id: "wards_stewards",
          title: "Accountable Estate Stewards",
          stance: "compromise",
          stanceLabel: "Compromise",
          description: "Keep moderate inheritance dues but require sworn stewards to maintain wards\u2019 lands without waste.",
          effects: { barons: 8, church: 8, merchants: 6, authority: -6, defense: 2 },
          cloutGain: 1,
          tag: "steward_reform"
        },
        {
          id: "wards_auction",
          title: "Royal Wardship Charters",
          stance: "crown",
          stanceLabel: "Crown Writ",
          description: "Permit the Crown to sell lucrative wardships to fund loyal knights and coastal defenses.",
          effects: { barons: -16, church: -10, authority: 12, defense: 16 },
          cloutGain: 0,
          tag: "wardship_crown"
        }
      ]
    },
    {
      roundNumber: 7,
      articleNumeral: "VII",
      title: "Article VII: The Security Clause & Enforcement",
      prompt: "The final hurdle: how shall the realm guarantee that even the monarch obeys the sealed Charter?",
      options: [
        {
          id: "security_council_25",
          title: "Council of 25 Barons",
          stance: "barons",
          stanceLabel: "Enforcement",
          description: "Empower 25 elected barons to petition the Crown and seize royal castles if the Charter is breached.",
          effects: { barons: 22, merchants: 8, church: 6, authority: -22, defense: -14 },
          cloutGain: 0,
          tag: "council_25"
        },
        {
          id: "security_joint_court",
          title: "Charter Council & Oath of Peace",
          stance: "compromise",
          stanceLabel: "Compromise",
          description: "Form a mixed council of barons, London elders, and prelates to enforce violations before any seizure.",
          effects: { barons: 12, merchants: 12, church: 10, authority: -14, defense: -4 },
          cloutGain: 1,
          tag: "joint_council"
        },
        {
          id: "security_royal_oath",
          title: "Monarch\u2019s Sole Oath",
          stance: "crown",
          stanceLabel: "Crown Writ",
          description: "Rely solely on the royal oath without an enforcement council, preserving swift command of the army.",
          effects: { barons: -22, merchants: -10, church: -8, authority: 18, defense: 14 },
          cloutGain: 0,
          tag: "sole_oath"
        }
      ]
    }
  ];
  function createFactionCrisis(faction) {
    if (faction === "barons") {
      return {
        id: "crisis_barons",
        kicker: "Faction Walkout \u2022 Crisis Summit",
        title: "Armed Barons Surround the Pavilion!",
        description: "Baronial approval has collapsed! Steel-clad lords are mounting their warhorses outside Runnymede. De-escalate the standoff before civil war erupts.",
        triggerFaction: "barons",
        choices: [
          {
            id: "barons_clout",
            title: "Invoke Past Compromises",
            description: "Spend 2 Political Clout to remind the barons of sealed guarantees and restore trust cleanly.",
            cloutCost: 2,
            effects: { barons: 28, authority: -8 }
          },
          {
            id: "barons_gold",
            title: "Remit Unpaid Scutage",
            description: "Forgive back-taxes from the royal treasury to bring the barons back to the table.",
            cloutCost: 0,
            effects: { barons: 24, defense: -16 }
          },
          {
            id: "barons_force",
            title: "Summon Royal Mercenaries",
            description: "Hold the pavilion by force of arms\u2014keeping silver intact, but inflaming royal tyranny.",
            cloutCost: 0,
            effects: { barons: 14, authority: 15, defense: 4 }
          }
        ]
      };
    }
    if (faction === "merchants") {
      return {
        id: "crisis_merchants",
        kicker: "Faction Walkout \u2022 Crisis Summit",
        title: "London Closes Its Gates!",
        description: "Merchant approval has hit zero! Guildmasters threaten to cut off supplies and silver loans to Runnymede unless their grievances are answered immediately.",
        triggerFaction: "merchants",
        choices: [
          {
            id: "merchants_clout",
            title: "Broker Guild Mediation",
            description: "Spend 2 Political Clout to bring London elders back under sworn safe-conduct.",
            cloutCost: 2,
            effects: { merchants: 28, authority: -6 }
          },
          {
            id: "merchants_rebate",
            title: "Issue Treasury Rebates",
            description: "Refund disputed port tolls directly from the defense chest.",
            cloutCost: 0,
            effects: { merchants: 24, defense: -15 }
          },
          {
            id: "merchants_seize",
            title: "Commandeer Supply Barges",
            description: "Assert royal prerogative over Thames trade, escalating Crown authority.",
            cloutCost: 0,
            effects: { merchants: 14, authority: 14, defense: 5 }
          }
        ]
      };
    }
    return {
      id: "crisis_church",
      kicker: "Faction Walkout \u2022 Crisis Summit",
      title: "Archbishop Threatens Interdict!",
      description: "Church approval has fallen to zero! Prelates prepare to withdraw their blessing from the Charter, which would shatter the legitimacy of the talks.",
      triggerFaction: "church",
      choices: [
        {
          id: "church_clout",
          title: "Appeal to Canon Mediation",
          description: "Spend 2 Political Clout to reconcile Canterbury and the Crown peacefully.",
          cloutCost: 2,
          effects: { church: 28, authority: -6 }
        },
        {
          id: "church_almonry",
          title: "Restore Abbey Revenues",
          description: "Pay restitution to Canterbury from the royal treasury.",
          cloutCost: 0,
          effects: { church: 24, defense: -15 }
        },
        {
          id: "church_decree",
          title: "Invoke Royal Supremacy",
          description: "Pressure the clergy to stay through royal decree, raising Crown power dangerously.",
          cloutCost: 0,
          effects: { church: 14, authority: 15, defense: 4 }
        }
      ]
    };
  }
  function createMidpointCrisis(roundNumber) {
    if (roundNumber === 3) {
      return {
        id: "crisis_runnymede_rumor",
        kicker: "Sudden Crisis Summit \u2022 Runnymede Meadow",
        title: "Rumor of Royal Mercenaries at Dover!",
        description: "Word sweeps the meadow that foreign soldiers are landing at Dover. Barons and merchants shout betrayal inside the pavilion!",
        choices: [
          {
            id: "mid1_clout",
            title: "Deploy Diplomatic Clout",
            description: "Spend 1 Political Clout to read sworn dispatches and calm every delegation.",
            cloutCost: 1,
            effects: { barons: 12, merchants: 10, authority: -8 }
          },
          {
            id: "mid1_disband",
            title: "Dismiss Border Levies",
            description: "Order the Dover garrison home immediately to prove good faith, weakening defense.",
            cloutCost: 0,
            effects: { barons: 14, authority: -10, defense: -14 }
          },
          {
            id: "mid1_defy",
            title: "Defend the Royal Garrison",
            description: "Insist the monarch needs loyal troops, angering the barons and raising Crown power.",
            cloutCost: 0,
            effects: { barons: -10, authority: 10, defense: 10 }
          }
        ]
      };
    }
    return {
      id: "crisis_papal_envoy",
      kicker: "Sudden Crisis Summit \u2022 Runnymede Meadow",
      title: "Envoy Arrives With Urgent Letters!",
      description: "An envoy warns that Rome questions the barons\u2019 demands while the treasury runs low. Tensions threaten to derail the final articles.",
      choices: [
        {
          id: "mid2_clout",
          title: "Rally the Mediators",
          description: "Spend 2 Political Clout to draft a joint pledge of lawful peace backed by all sides.",
          cloutCost: 2,
          effects: { barons: 10, merchants: 10, church: 12, authority: -8 }
        },
        {
          id: "mid2_tribute",
          title: "Pay Diplomatic Tribute",
          description: "Fund an embassy to Rome from the royal coffers to buy time for the Charter.",
          cloutCost: 0,
          effects: { church: 14, barons: 6, defense: -14 }
        },
        {
          id: "mid2_assert",
          title: "Declare Royal Prerogative",
          description: "Back the Crown\u2019s objection to baronial oversight, strengthening authority.",
          cloutCost: 0,
          effects: { barons: -12, church: 6, authority: 12, defense: 8 }
        }
      ]
    };
  }
  function buildEpilogueReport(state) {
    const { meters, outcome, sealedArticles } = state;
    if (outcome === "civil_war") {
      return {
        kicker: "Negotiations Failed \u2022 1215",
        title: "Civil War Ignites Across England",
        subtitle: "Unchecked Crown Power drove the barons from Runnymede to open rebellion.",
        entries: [
          {
            faction: "The Barons",
            icon: "assets/sprites/emblem_barons.png",
            text: "Convinced the monarch would never honor unwritten promises, the barons raised their banners and marched on royal castles."
          },
          {
            faction: "Merchants & Townsfolk",
            icon: "assets/sprites/emblem_merchants.png",
            text: "London\u2019s guilds barricaded the city gates as trade along the Thames ground to a halt amid the First Barons\u2019 War."
          },
          {
            faction: "The Church",
            icon: "assets/sprites/emblem_church.png",
            text: "Archbishop Stephen Langton mourned the collapse of peace, urging both sides back to the rule of law."
          },
          {
            faction: "The English Crown",
            icon: "assets/sprites/emblem_crown.png",
            text: "By clinging to unchecked authority, the monarch sparked a bitter civil war that devastated the shires."
          }
        ],
        historyNote: "Historical Lesson: Without enforceable limits on royal power, distrust between crown and subjects erupted into civil war in 1215."
      };
    }
    if (outcome === "defense_collapse") {
      return {
        kicker: "Negotiations Failed \u2022 1215",
        title: "Realm Defense Collapses",
        subtitle: "With the royal treasury stripped bare, England\u2019s castles and coast stood undefended.",
        entries: [
          {
            faction: "The Barons",
            icon: "assets/sprites/emblem_barons.png",
            text: "Though the barons won sweeping concessions, rival lords soon quarreled over undefended borderlands."
          },
          {
            faction: "Merchants & Townsfolk",
            icon: "assets/sprites/emblem_merchants.png",
            text: "Without royal patrols on the roads and seas, bandits and raiders disrupted fairs across the kingdom."
          },
          {
            faction: "The Church",
            icon: "assets/sprites/emblem_church.png",
            text: "Monasteries sheltered displaced villagers as the Crown lacked the funds to uphold order."
          },
          {
            faction: "The English Crown",
            icon: "assets/sprites/emblem_crown.png",
            text: "Stripped of all lawful revenue, the monarchy could neither pay garrisons nor enforce the very Charter it signed."
          }
        ],
        historyNote: "Historical Lesson: Constitutional government requires balance\u2014limiting arbitrary taxation while preserving lawful revenue to defend the realm."
      };
    }
    const avgApproval = Math.round((meters.barons + meters.merchants + meters.church) / 3);
    const hasCouncil = sealedArticles.some((a) => a.tag === "council_25" || a.tag === "joint_council");
    const hasTrial = sealedArticles.some((a) => a.tag === "trial_peers" || a.tag === "fixed_courts");
    const hasTaxConsent = sealedArticles.some((a) => a.tag === "tax_consent" || a.tag === "tax_compromise");
    let title = "The Enduring Great Charter";
    let subtitle = "All seven articles are sealed in crimson wax. The Rule of Law takes root at Runnymede.";
    if (avgApproval < 45 || meters.authority > 78) {
      title = "A Fragile Peace at Runnymede";
      subtitle = "The Charter is sealed, though lingering tensions will test the realm in the years ahead.";
    } else if (avgApproval >= 62 && meters.authority <= 55 && meters.defense >= 40) {
      title = "Triumph of the Rule of Law";
      subtitle = "A masterwork of medieval diplomacy\u2014balancing liberty, justice, and a resilient realm!";
    }
    const baronsText = meters.barons >= 60 ? `Triumphant and reassured${hasCouncil ? " by the Enforcement Council" : ""}, the barons sheathed their swords and swore renewed fealty under the law.` : meters.barons >= 35 ? "The barons accepted the sealed parchment with watchful eyes, ready to hold royal sheriffs to every written promise." : "Grumbling over lingering royal privileges, the barons returned to their estates\u2014bound to peace for now, yet restless.";
    const merchantsText = meters.merchants >= 60 ? "London\u2019s guilds flourished under fair weights, safe river passage, and predictable tolls, bringing prosperity to the towns." : meters.merchants >= 35 ? "Townsfolk welcomed calmer markets and clearer rules, gradually rebuilding trade along the Thames." : "Merchants chafed under remaining tariffs, petitioning future councils for broader commercial freedoms.";
    const churchText = meters.church >= 60 ? "Cathedrals rang their bells across England as the Church preserved its liberties and championed copies of the Charter in every shire." : meters.church >= 35 ? "The Archbishop of Canterbury endorsed the settlement, safeguarding sacred customs and mediating local disputes." : "Clergy remained wary of Crown influence over church estates, yet honored the peace forged on the meadow.";
    const crownText = meters.defense >= 45 && meters.authority <= 65 ? "Though bound beneath the law for the first time, the Crown retained steady lawful revenue to guard castles and keep the King\u2019s Peace." : meters.defense < 30 ? "The monarch\u2019s authority was firmly checked, though tight royal coffers forced careful budgeting across frontier garrisons." : "The Crown preserved formidable executive power, but the sealed articles set a lasting precedent that even a king is not above the law.";
    const pillars = [];
    if (hasTaxConsent) pillars.push("taxation by consent");
    if (hasTrial) pillars.push("due process and trial by peers");
    if (hasCouncil) pillars.push("enforceable accountability");
    const pillarStr = pillars.length > 0 ? pillars.join(", ") : "written legal limits";
    return {
      kicker: "Great Charter Sealed \u2022 June 15, 1215",
      title,
      subtitle,
      entries: [
        { faction: "The Barons", icon: "assets/sprites/emblem_barons.png", text: baronsText },
        { faction: "Merchants & Townsfolk", icon: "assets/sprites/emblem_merchants.png", text: merchantsText },
        { faction: "The Church", icon: "assets/sprites/emblem_church.png", text: churchText },
        { faction: "Crown & Realm", icon: "assets/sprites/emblem_crown.png", text: crownText }
      ],
      historyNote: `Historical Legacy (Magna Carta, 1215): Your sealed charter established ${pillarStr}\u2014foundational principles of the Rule of Law and constitutional limits on government power.`
    };
  }

  // src/gameController.ts
  var BEST_SCORE_KEY = "seals_of_runnymede_best_score_v1";
  function clampMeter(v) {
    return Math.max(0, Math.min(100, Math.round(v)));
  }
  var GameController = class extends eventemitter3_default {
    state;
    triggeredMidCrises = /* @__PURE__ */ new Set();
    constructor() {
      super();
      this.state = this.createInitialState(0);
      this.hydrateBestScore();
    }
    async hydrateBestScore() {
      try {
        const saved = await loadState(BEST_SCORE_KEY, 0);
        if (typeof saved === "number" && saved > this.state.bestScore) {
          this.state.bestScore = saved;
          this.emit("stateChanged", this.state);
        }
      } catch {
      }
    }
    createInitialState(bestScore) {
      return {
        screen: "title",
        outcome: "none",
        roundIndex: 0,
        totalRounds: NEGOTIATION_ROUNDS.length,
        meters: {
          barons: 48,
          merchants: 52,
          church: 52,
          authority: 66,
          defense: 56
        },
        clout: 2,
        score: 0,
        bestScore,
        lives: 1,
        crisesResolved: 0,
        sealedArticles: [],
        activeCrisis: null,
        player: {
          role: "Royal Clerk at Runnymede",
          clausesSealed: 0,
          clout: 2
        }
      };
    }
    getCurrentRound() {
      if (this.state.roundIndex < 0 || this.state.roundIndex >= NEGOTIATION_ROUNDS.length) {
        return null;
      }
      return NEGOTIATION_ROUNDS[this.state.roundIndex];
    }
    startGame() {
      const best = this.state.bestScore;
      this.triggeredMidCrises.clear();
      this.state = this.createInitialState(best);
      this.state.screen = "playing";
      this.emit("stateChanged", this.state);
    }
    restartGame() {
      this.startGame();
    }
    selectClause(optionIndex) {
      if (this.state.screen !== "playing") return;
      const round = this.getCurrentRound();
      if (!round) return;
      const option = round.options[optionIndex];
      if (!option) return;
      this.applyDelta(option.effects);
      if (option.cloutGain > 0) {
        this.state.clout += option.cloutGain;
        this.state.player.clout = this.state.clout;
      }
      const sealed = {
        roundNumber: round.roundNumber,
        articleNumeral: round.articleNumeral,
        clauseId: option.id,
        clauseTitle: option.title,
        stance: option.stance,
        tag: option.tag
      };
      this.state.sealedArticles.push(sealed);
      this.state.player.clausesSealed = this.state.sealedArticles.length;
      this.state.score = this.computeScore();
      this.emit("clauseSealed", sealed, option.cloutGain);
      if (option.cloutGain > 0) {
        this.emit("toast", `Article ${round.articleNumeral} Sealed! +${option.cloutGain} Political Clout earned.`);
      } else {
        this.emit("toast", `Article ${round.articleNumeral} Sealed in Crimson Wax!`);
      }
      if (this.checkLossConditions()) {
        return;
      }
      this.state.roundIndex += 1;
      const zeroFaction = this.findCollapsedFaction();
      if (zeroFaction) {
        this.triggerCrisis(createFactionCrisis(zeroFaction));
        return;
      }
      if (this.state.roundIndex >= this.state.totalRounds) {
        this.finishVictory();
        return;
      }
      if (round.roundNumber === 3 && !this.triggeredMidCrises.has(3) || round.roundNumber === 5 && !this.triggeredMidCrises.has(5) && (this.state.meters.authority >= 70 || this.minFaction() <= 35)) {
        this.triggeredMidCrises.add(round.roundNumber);
        this.triggerCrisis(createMidpointCrisis(round.roundNumber));
        return;
      }
      this.emit("stateChanged", this.state);
    }
    resolveCrisis(choiceIndex) {
      if (this.state.screen !== "crisis" || !this.state.activeCrisis) return;
      const choice = this.state.activeCrisis.choices[choiceIndex];
      if (!choice) return;
      if (choice.cloutCost > this.state.clout) return;
      this.state.clout -= choice.cloutCost;
      this.state.player.clout = this.state.clout;
      this.applyDelta(choice.effects);
      this.state.crisesResolved += 1;
      this.state.activeCrisis = null;
      this.state.score = this.computeScore();
      this.emit("crisisResolved", choice.cloutCost);
      this.emit(
        "toast",
        choice.cloutCost > 0 ? `Crisis de-escalated with ${choice.cloutCost} Political Clout!` : "Crisis Summit concluded."
      );
      if (this.checkLossConditions()) {
        return;
      }
      ["barons", "merchants", "church"].forEach((f) => {
        if (this.state.meters[f] <= 0) {
          this.state.meters[f] = 10;
        }
      });
      if (this.state.roundIndex >= this.state.totalRounds) {
        this.finishVictory();
        return;
      }
      this.state.screen = "playing";
      this.emit("stateChanged", this.state);
    }
    applyDelta(delta) {
      const m = this.state.meters;
      if (delta.barons) m.barons = clampMeter(m.barons + delta.barons);
      if (delta.merchants) m.merchants = clampMeter(m.merchants + delta.merchants);
      if (delta.church) m.church = clampMeter(m.church + delta.church);
      if (delta.authority) m.authority = clampMeter(m.authority + delta.authority);
      if (delta.defense) m.defense = clampMeter(m.defense + delta.defense);
    }
    findCollapsedFaction() {
      if (this.state.meters.barons <= 0) return "barons";
      if (this.state.meters.merchants <= 0) return "merchants";
      if (this.state.meters.church <= 0) return "church";
      return null;
    }
    minFaction() {
      return Math.min(this.state.meters.barons, this.state.meters.merchants, this.state.meters.church);
    }
    triggerCrisis(crisis) {
      this.state.activeCrisis = crisis;
      this.state.screen = "crisis";
      this.emit("crisisStarted", crisis);
      this.emit("stateChanged", this.state);
    }
    checkLossConditions() {
      if (this.state.meters.authority >= 100) {
        this.state.outcome = "civil_war";
        this.state.screen = "gameover";
        this.state.lives = 0;
        this.state.activeCrisis = null;
        this.state.score = this.computeScore();
        this.emit("stateChanged", this.state);
        this.emit("gameEnded", this.state);
        return true;
      }
      if (this.state.meters.defense <= 0) {
        this.state.outcome = "defense_collapse";
        this.state.screen = "gameover";
        this.state.lives = 0;
        this.state.activeCrisis = null;
        this.state.score = this.computeScore();
        this.emit("stateChanged", this.state);
        this.emit("gameEnded", this.state);
        return true;
      }
      return false;
    }
    finishVictory() {
      this.state.outcome = "victory";
      this.state.screen = "gameover";
      this.state.lives = 1;
      this.state.activeCrisis = null;
      this.state.score = this.computeScore() + 300;
      if (this.state.score > this.state.bestScore) {
        this.state.bestScore = this.state.score;
        saveState(BEST_SCORE_KEY, this.state.bestScore).catch(() => {
        });
      }
      this.emit("stateChanged", this.state);
      this.emit("gameEnded", this.state);
    }
    computeScore() {
      const m = this.state.meters;
      const sealedBonus = this.state.sealedArticles.length * 100;
      const factionAvg = Math.round((m.barons + m.merchants + m.church) / 3);
      const crownCheckBonus = Math.max(0, 100 - m.authority);
      const defenseBonus = m.defense;
      const cloutBonus = this.state.clout * 35;
      return sealedBonus + factionAvg * 3 + crownCheckBonus * 2 + defenseBonus * 2 + cloutBonus;
    }
  };

  // src/scenes/PavilionScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var PavilionScene = class extends import_phaser.default.Scene {
    bg;
    scrollGroup;
    charterScroll;
    scrollHeading;
    scrollSubheading;
    quillSprite;
    candleLeft;
    candleRight;
    crisisTint;
    sealSlots = [];
    sealedSprites = [];
    dustMotes = [];
    elapsed = 0;
    crisisMode = false;
    onReadyCallback;
    resizeHandler;
    constructor(onReady) {
      super({ key: "PavilionScene" });
      this.onReadyCallback = onReady;
    }
    preload() {
      this.load.image("pavilion_table", "assets/backgrounds/pavilion_table.png");
      this.load.image("charter_scroll", "assets/sprites/charter_scroll.png");
      this.load.image("wax_seal", "assets/sprites/wax_seal.png");
      this.load.image("quill_inkwell", "assets/sprites/quill_inkwell.png");
    }
    create() {
      this.elapsed = 0;
      this.crisisMode = false;
      this.sealSlots = [];
      this.sealedSprites = [];
      this.dustMotes = [];
      this.bg = this.add.image(0, 0, "pavilion_table").setOrigin(0.5, 0.5).setDepth(0);
      this.candleLeft = this.add.circle(0, 0, 140, 16758861, 0.14).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(1);
      this.candleRight = this.add.circle(0, 0, 140, 16758861, 0.14).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(1);
      this.scrollGroup = this.add.container(0, 0).setDepth(3);
      this.charterScroll = this.add.image(0, 0, "charter_scroll").setOrigin(0.5, 0.5);
      this.scrollGroup.add(this.charterScroll);
      this.scrollHeading = this.add.text(0, -100, "MAGNA CARTA \u2022 1215", {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "17px",
        color: "#4a2614",
        align: "center"
      }).setOrigin(0.5, 0.5);
      this.scrollGroup.add(this.scrollHeading);
      this.scrollSubheading = this.add.text(0, -79, "Seven Articles of the Great Charter", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12.5px",
        color: "#6e4a2b",
        align: "center"
      }).setOrigin(0.5, 0.5);
      this.scrollGroup.add(this.scrollSubheading);
      const slotCoords = this.getSealSlotCoords();
      for (let i = 0; i < slotCoords.length; i++) {
        const { x, y } = slotCoords[i];
        const ring = this.add.circle(x, y, 27, 9380386, 0.08);
        ring.setStrokeStyle(1.5, 10253362, 0.45);
        this.scrollGroup.add(ring);
        this.sealSlots.push(ring);
        const roman = ["I", "II", "III", "IV", "V", "VI", "VII"][i];
        const lbl = this.add.text(x, y, roman, {
          fontFamily: "MedievalSharp, Georgia, serif",
          fontSize: "15px",
          color: "#8c693a"
        }).setOrigin(0.5, 0.5).setAlpha(0.65);
        this.scrollGroup.add(lbl);
      }
      this.quillSprite = this.add.image(0, 0, "quill_inkwell").setOrigin(0.5, 0.5).setDepth(4);
      for (let i = 0; i < 18; i++) {
        const m = this.add.circle(
          import_phaser.default.Math.Between(40, Math.max(400, this.scale.width - 40)),
          import_phaser.default.Math.Between(40, Math.max(300, this.scale.height - 40)),
          import_phaser.default.Math.FloatBetween(1.4, 3),
          16769704,
          0.22
        ).setDepth(5);
        this.dustMotes.push({
          sprite: m,
          vx: import_phaser.default.Math.FloatBetween(-6, 6),
          vy: import_phaser.default.Math.FloatBetween(-9, -2),
          baseAlpha: import_phaser.default.Math.FloatBetween(0.12, 0.34),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.crisisTint = this.add.rectangle(0, 0, 100, 100, 8195598, 0).setOrigin(0.5, 0.5).setDepth(6);
      this.layout(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
      this.onReadyCallback?.();
    }
    getSealSlotCoords() {
      return [
        { x: -120, y: -22 },
        { x: -40, y: -22 },
        { x: 40, y: -22 },
        { x: 120, y: -22 },
        { x: -80, y: 52 },
        { x: 0, y: 52 },
        { x: 80, y: 52 }
      ];
    }
    layout(width, height) {
      if (!this.bg || !this.scrollGroup) return;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const bgScale = Math.max(width / 2048, height / 1024);
      this.bg.setPosition(cx, cy).setScale(bgScale);
      this.candleLeft.setPosition(width * 0.08, height * 0.14);
      this.candleRight.setPosition(width * 0.92, height * 0.14);
      const isShort = height < 500;
      const scrollY = isShort ? height * 0.45 : height * 0.46;
      const targetScrollW = Math.min(width * 0.4, height * (isShort ? 0.46 : 0.47));
      const scrollScale = import_phaser.default.Math.Clamp(targetScrollW / 512, 0.34, 0.88);
      this.scrollGroup.setPosition(cx, scrollY).setScale(scrollScale);
      const quillX = cx + 325 * scrollScale;
      const quillY = scrollY + 32 * scrollScale;
      this.quillSprite.setPosition(quillX, quillY).setScale(scrollScale * 0.62);
      this.quillSprite.setVisible(width > 680 && height > 440);
      this.crisisTint.setPosition(cx, cy).setSize(width, height);
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.stepVisuals(dt);
    }
    stepVisuals(dt) {
      this.elapsed += dt;
      if (this.candleLeft && this.candleRight) {
        const f1 = 0.13 + Math.sin(this.elapsed * 5.2) * 0.025 + Math.cos(this.elapsed * 11.7) * 0.012;
        const f2 = 0.13 + Math.cos(this.elapsed * 4.8) * 0.025 + Math.sin(this.elapsed * 10.3) * 0.012;
        this.candleLeft.setAlpha(f1);
        this.candleRight.setAlpha(f2);
      }
      const w = this.scale.width;
      const h = this.scale.height;
      for (const m of this.dustMotes) {
        m.sprite.x += m.vx * dt;
        m.sprite.y += m.vy * dt;
        m.sprite.setAlpha(m.baseAlpha * (0.65 + 0.35 * Math.sin(this.elapsed * 1.8 + m.phase)));
        if (m.sprite.y < -10) {
          m.sprite.y = h + 10;
          m.sprite.x = import_phaser.default.Math.Between(20, Math.max(100, w - 20));
        }
        if (m.sprite.x < -10) m.sprite.x = w + 10;
        if (m.sprite.x > w + 10) m.sprite.x = -10;
      }
      if (this.crisisTint) {
        if (this.crisisMode) {
          this.crisisTint.setAlpha(0.16 + 0.08 * Math.sin(this.elapsed * 5.5));
        } else {
          this.crisisTint.setAlpha(Math.max(0, this.crisisTint.alpha - dt * 0.8));
        }
      }
    }
    clearSeals() {
      for (const s of this.sealedSprites) {
        s.destroy();
      }
      this.sealedSprites = [];
      this.crisisMode = false;
    }
    playQuillFlourish() {
      if (!this.quillSprite) return;
      this.tweens.killTweensOf(this.quillSprite);
      this.tweens.add({
        targets: this.quillSprite,
        angle: { from: 0, to: -10 },
        duration: 120,
        yoyo: true,
        ease: "Sine.easeInOut"
      });
    }
    stampWaxSeal(article) {
      const idx = article.roundNumber - 1;
      const coords = this.getSealSlotCoords()[idx];
      if (!coords || !this.scrollGroup) return;
      const sealWrap = this.add.container(coords.x, coords.y);
      const wax = this.add.image(0, 0, "wax_seal").setOrigin(0.5, 0.5).setScale(0.24);
      const roman = this.add.text(0, 26, article.articleNumeral, {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "13px",
        color: "#fdf2d6",
        stroke: "#3a110a",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5);
      sealWrap.add([wax, roman]);
      sealWrap.setScale(2.1).setAlpha(0);
      this.scrollGroup.add(sealWrap);
      this.sealedSprites.push(sealWrap);
      this.tweens.add({
        targets: sealWrap,
        scale: 1,
        alpha: 1,
        duration: 240,
        ease: "Back.easeOut",
        onComplete: () => {
          this.cameras.main.shake(110, 4e-3);
          this.spawnSealSparkles(coords.x, coords.y);
        }
      });
      this.playQuillFlourish();
    }
    spawnSealSparkles(localX, localY) {
      for (let i = 0; i < 10; i++) {
        const angle = Math.PI * 2 * i / 10 + import_phaser.default.Math.FloatBetween(-0.2, 0.2);
        const dist = import_phaser.default.Math.FloatBetween(26, 52);
        const p = this.add.circle(localX, localY, import_phaser.default.Math.FloatBetween(2.2, 4.2), 15978100, 0.95);
        this.scrollGroup.add(p);
        this.tweens.add({
          targets: p,
          x: localX + Math.cos(angle) * dist,
          y: localY + Math.sin(angle) * dist,
          alpha: 0,
          scale: 0.2,
          duration: 420,
          ease: "Cubic.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
    setCrisisMode(active) {
      this.crisisMode = active;
      if (active) {
        this.cameras.main.shake(180, 6e-3);
      }
    }
    playVictoryCelebration() {
      this.crisisMode = false;
      if (!this.scrollGroup) return;
      for (let i = 0; i < 24; i++) {
        const px = import_phaser.default.Math.Between(-200, 200);
        const py = import_phaser.default.Math.Between(-120, 120);
        const p = this.add.circle(px, py, import_phaser.default.Math.FloatBetween(3, 5.5), i % 2 === 0 ? 16110714 : 14042437, 0.95);
        this.scrollGroup.add(p);
        this.tweens.add({
          targets: p,
          y: py - import_phaser.default.Math.Between(40, 110),
          alpha: 0,
          duration: import_phaser.default.Math.Between(650, 1100),
          delay: import_phaser.default.Math.Between(0, 350),
          ease: "Cubic.easeOut",
          onComplete: () => p.destroy()
        });
      }
    }
  };

  // src/uiManager.ts
  var METER_LABELS = {
    barons: "Barons",
    merchants: "Merchants",
    church: "Church",
    authority: "Crown Power",
    defense: "Defense"
  };
  var UIManager = class {
    controller;
    audio;
    hudTop = document.getElementById("hud-top");
    articleBanner = document.getElementById("article-banner");
    articleTitle = document.getElementById("article-title");
    articlePrompt = document.getElementById("article-prompt");
    clauseTray = document.getElementById("clause-tray");
    hudRound = document.getElementById("hud-round");
    hudClout = document.getElementById("hud-clout");
    btnMute = document.getElementById("btn-mute");
    titleOverlay = document.getElementById("title-overlay");
    btnStart = document.getElementById("btn-start");
    crisisOverlay = document.getElementById("crisis-overlay");
    crisisKicker = document.getElementById("crisis-kicker");
    crisisTitle = document.getElementById("crisis-title");
    crisisDesc = document.getElementById("crisis-desc");
    crisisClout = document.getElementById("crisis-clout");
    crisisChoices = document.getElementById("crisis-choices");
    epilogueOverlay = document.getElementById("epilogue-overlay");
    epilogueKicker = document.getElementById("epilogue-kicker");
    epilogueTitle = document.getElementById("epilogue-title");
    epilogueSubtitle = document.getElementById("epilogue-subtitle");
    epilogueGrid = document.getElementById("epilogue-grid");
    epilogueHistory = document.getElementById("epilogue-history");
    epilogueScore = document.getElementById("epilogue-score");
    btnRestart = document.getElementById("btn-restart");
    toastBanner = document.getElementById("toast-banner");
    toastTimer = null;
    selectedCardIndex = null;
    sceneReady = false;
    constructor(controller, audio) {
      this.controller = controller;
      this.audio = audio;
      this.bindEvents();
      this.syncMuteButton();
    }
    setSceneReady() {
      this.sceneReady = true;
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Enter the Pavilion";
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        if (!this.sceneReady) return;
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("parchment", 0.75);
        this.controller.startGame();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("parchment", 0.75);
        this.controller.restartGame();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.syncMuteButton();
      });
      window.addEventListener("keydown", (ev) => {
        if (ev.key === "m" || ev.key === "M") {
          this.audio.toggleMute();
          this.syncMuteButton();
          return;
        }
        const screen = this.controller.state.screen;
        if (screen === "title" && (ev.key === "Enter" || ev.key === " ")) {
          if (this.sceneReady) {
            ev.preventDefault();
            this.btnStart.click();
          }
          return;
        }
        if (screen === "playing") {
          if (ev.key === "1" || ev.key === "2" || ev.key === "3") {
            const idx = Number(ev.key) - 1;
            this.highlightCard(idx);
            this.audio.playSfx("click", 0.5);
          } else if ((ev.key === "Enter" || ev.key === " ") && this.selectedCardIndex !== null) {
            ev.preventDefault();
            this.controller.selectClause(this.selectedCardIndex);
          }
        }
      });
      this.controller.on("stateChanged", (state) => this.render(state));
      this.controller.on("toast", (msg) => this.showToast(msg));
    }
    syncMuteButton() {
      const muted = this.audio.isMuted();
      this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      this.btnMute.setAttribute("aria-label", muted ? "Unmute Audio" : "Mute Audio");
    }
    render(state) {
      const isTitle = state.screen === "title";
      const isPlaying = state.screen === "playing";
      const isCrisis = state.screen === "crisis";
      const isGameOver = state.screen === "gameover";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", isTitle);
      this.articleBanner.classList.toggle("hidden", !isPlaying);
      this.clauseTray.classList.toggle("hidden", !isPlaying);
      this.crisisOverlay.classList.toggle("hidden", !isCrisis);
      this.epilogueOverlay.classList.toggle("hidden", !isGameOver);
      this.renderMeters(state);
      this.clearDeltaPreviews();
      if (isPlaying) {
        this.renderRound(state);
      } else if (isCrisis) {
        this.renderCrisis(state);
      } else if (isGameOver) {
        this.renderEpilogue(state);
      }
    }
    renderMeters(state) {
      const keys = ["barons", "merchants", "church", "authority", "defense"];
      for (const key of keys) {
        const val = state.meters[key];
        const valEl = document.getElementById(`val-${key}`);
        const fillEl = document.getElementById(`fill-${key}`);
        const itemEl = document.querySelector(`.meter-item[data-meter="${key}"]`);
        if (valEl) valEl.textContent = String(val);
        if (fillEl) fillEl.style.width = `${val}%`;
        if (itemEl) {
          const isWarning = key === "authority" ? val >= 80 : val <= 20;
          itemEl.classList.toggle("warning", isWarning);
        }
      }
      const displayRound = Math.min(state.roundIndex + 1, state.totalRounds);
      this.hudRound.textContent = `${displayRound} / ${state.totalRounds}`;
      this.hudClout.textContent = String(state.clout);
    }
    renderRound(state) {
      const round = this.controller.getCurrentRound();
      if (!round) return;
      this.selectedCardIndex = null;
      this.articleTitle.textContent = round.title;
      this.articlePrompt.textContent = round.prompt;
      this.clauseTray.innerHTML = "";
      round.options.forEach((opt, idx) => {
        const card = this.createClauseCard(opt, idx);
        this.clauseTray.appendChild(card);
      });
    }
    createClauseCard(opt, idx) {
      const card = document.createElement("div");
      card.className = "clause-card";
      card.dataset.index = String(idx);
      const effectsHtml = Object.keys(opt.effects).map((k) => {
        const d = opt.effects[k] ?? 0;
        if (d === 0) return "";
        const good = k === "authority" ? d < 0 : d > 0;
        const sign = d > 0 ? `+${d}` : String(d);
        return `<span class="effect-chip ${good ? "pos" : "neg"}">${METER_LABELS[k]} ${sign}</span>`;
      }).join("");
      const cloutHtml = opt.cloutGain > 0 ? `<span class="clout-pill">+${opt.cloutGain} Clout</span>` : "";
      card.innerHTML = `
      <div>
        <div class="clause-top">
          <span class="clause-stance stance-${opt.stance}">${opt.stanceLabel}</span>
          ${cloutHtml}
        </div>
        <h3 class="clause-name">${opt.title}</h3>
        <p class="clause-desc">${opt.description}</p>
      </div>
      <div style="display:flex; flex-direction:column; gap:7px;">
        <div class="effects-row">${effectsHtml}</div>
        <button class="seal-btn" type="button">
          <img src="assets/sprites/wax_seal.png" alt="" />
          <span>Seal Clause</span>
        </button>
      </div>
    `;
      card.addEventListener("mouseenter", () => {
        this.previewDeltas(opt.effects);
      });
      card.addEventListener("mouseleave", () => {
        if (this.selectedCardIndex === null) {
          this.clearDeltaPreviews();
        } else {
          const round = this.controller.getCurrentRound();
          if (round) this.previewDeltas(round.options[this.selectedCardIndex].effects);
        }
      });
      card.addEventListener("click", (ev) => {
        const target = ev.target;
        if (target.closest(".seal-btn")) {
          this.audio.unlockAndStartBgm();
          this.controller.selectClause(idx);
          return;
        }
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("quill", 0.45);
        this.highlightCard(idx);
      });
      return card;
    }
    highlightCard(idx) {
      const round = this.controller.getCurrentRound();
      if (!round || !round.options[idx]) return;
      this.selectedCardIndex = idx;
      const cards = this.clauseTray.querySelectorAll(".clause-card");
      cards.forEach((el, i) => {
        el.classList.toggle("selected", i === idx);
      });
      this.previewDeltas(round.options[idx].effects);
    }
    previewDeltas(effects) {
      const keys = ["barons", "merchants", "church", "authority", "defense"];
      for (const k of keys) {
        const el = document.getElementById(`delta-${k}`);
        if (!el) continue;
        const d = effects[k] ?? 0;
        if (d === 0) {
          el.textContent = "";
          el.className = "meter-delta";
        } else {
          const good = k === "authority" ? d < 0 : d > 0;
          el.textContent = d > 0 ? `+${d}` : String(d);
          el.className = `meter-delta visible ${good ? "good" : "bad"}`;
        }
      }
    }
    clearDeltaPreviews() {
      const keys = ["barons", "merchants", "church", "authority", "defense"];
      for (const k of keys) {
        const el = document.getElementById(`delta-${k}`);
        if (el) {
          el.textContent = "";
          el.className = "meter-delta";
        }
      }
    }
    renderCrisis(state) {
      const crisis = state.activeCrisis;
      if (!crisis) return;
      this.crisisKicker.textContent = crisis.kicker;
      this.crisisTitle.textContent = crisis.title;
      this.crisisDesc.textContent = crisis.description;
      this.crisisClout.textContent = String(state.clout);
      this.crisisChoices.innerHTML = "";
      crisis.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "crisis-btn";
        const affordable = state.clout >= choice.cloutCost;
        btn.disabled = !affordable;
        const effectsHtml = Object.keys(choice.effects).map((k) => {
          const d = choice.effects[k] ?? 0;
          if (d === 0) return "";
          const good = k === "authority" ? d < 0 : d > 0;
          const sign = d > 0 ? `+${d}` : String(d);
          return `<span class="effect-chip ${good ? "pos" : "neg"}">${METER_LABELS[k]} ${sign}</span>`;
        }).join("");
        const costBadge = choice.cloutCost > 0 ? `<span class="clout-pill">Cost: ${choice.cloutCost} Clout</span>` : `<span class="clause-stance stance-crown">No Clout Cost</span>`;
        btn.innerHTML = `
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:5px;">
            <span class="crisis-btn-title">${choice.title}</span>
          </div>
          <div style="margin-bottom:6px;">${costBadge}</div>
          <div class="crisis-btn-desc">${choice.description}</div>
        </div>
        <div class="effects-row" style="margin-top:6px;">${effectsHtml}</div>
      `;
        btn.addEventListener("mouseenter", () => {
          if (affordable) this.previewDeltas(choice.effects);
        });
        btn.addEventListener("mouseleave", () => this.clearDeltaPreviews());
        btn.addEventListener("click", () => {
          if (!affordable) return;
          this.audio.unlockAndStartBgm();
          this.controller.resolveCrisis(idx);
        });
        this.crisisChoices.appendChild(btn);
      });
    }
    renderEpilogue(state) {
      const report = buildEpilogueReport(state);
      this.epilogueKicker.textContent = report.kicker;
      this.epilogueTitle.textContent = report.title;
      this.epilogueSubtitle.textContent = report.subtitle;
      this.epilogueHistory.textContent = report.historyNote;
      this.epilogueScore.textContent = `Charter Score: ${state.score}  \u2022  Best: ${state.bestScore}`;
      this.epilogueGrid.innerHTML = report.entries.map(
        (entry) => `
        <div class="epilogue-card">
          <div class="epilogue-card-head">
            <img src="${entry.icon}" alt="${entry.faction}" />
            <h3>${entry.faction}</h3>
          </div>
          <p>${entry.text}</p>
        </div>
      `
      ).join("");
    }
    showToast(message) {
      this.toastBanner.textContent = message;
      this.toastBanner.classList.add("show");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.remove("show");
        this.toastTimer = null;
      }, 2400);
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
    const audio = new RunnymedeAudio();
    void audio.preload();
    const controller = new GameController();
    const ui = new UIManager(controller, audio);
    const pavilionScene = new PavilionScene(() => {
      ui.setSceneReady();
      ui.render(controller.state);
    });
    controller.on("clauseSealed", (article, cloutGain) => {
      pavilionScene.stampWaxSeal(article);
      audio.playSfx("wax_stamp", 0.85);
      if (cloutGain > 0) {
        window.setTimeout(() => audio.playSfx("clout", 0.65), 180);
      }
    });
    controller.on("crisisStarted", () => {
      pavilionScene.setCrisisMode(true);
      audio.playSfx("crisis_horn", 0.8);
    });
    controller.on("crisisResolved", (usedClout) => {
      pavilionScene.setCrisisMode(false);
      audio.playSfx(usedClout > 0 ? "clout" : "parchment", 0.78);
    });
    controller.on("gameEnded", (state) => {
      if (state.outcome === "victory") {
        pavilionScene.playVictoryCelebration();
        audio.playSfx("victory", 0.85);
      } else {
        pavilionScene.setCrisisMode(true);
        audio.playSfx("defeat", 0.85);
      }
    });
    const origStart = controller.startGame.bind(controller);
    controller.startGame = () => {
      pavilionScene.clearSeals();
      origStart();
    };
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1a110a",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [pavilionScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (ev) => {
          ev.preventDefault();
        });
      }
    });
    window.game = {
      get state() {
        return controller.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          pavilionScene.stepVisuals(dt);
        }
      },
      pause() {
        game.scene.pause("PavilionScene");
      },
      resume() {
        game.scene.resume("PavilionScene");
      },
      startGame() {
        controller.startGame();
      },
      selectClause(index) {
        controller.selectClause(index);
      },
      resolveCrisis(choiceIndex) {
        controller.resolveCrisis(choiceIndex);
      },
      restartGame() {
        controller.restartGame();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUx6cnQwYi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvTWFuYWdlci50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2NoYXJ0ZXJEYXRhLnRzIiwgIi4uL3NyYy9nYW1lQ29udHJvbGxlci50cyIsICIuLi9zcmMvc2NlbmVzL1BhdmlsaW9uU2NlbmUudHMiLCAiLi4vc3JjL3VpTWFuYWdlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgUnVubnltZWRlQXVkaW8gfSBmcm9tICcuL2F1ZGlvTWFuYWdlcic7XG5pbXBvcnQgeyBHYW1lQ29udHJvbGxlciB9IGZyb20gJy4vZ2FtZUNvbnRyb2xsZXInO1xuaW1wb3J0IHsgUGF2aWxpb25TY2VuZSB9IGZyb20gJy4vc2NlbmVzL1BhdmlsaW9uU2NlbmUnO1xuaW1wb3J0IHsgVUlNYW5hZ2VyIH0gZnJvbSAnLi91aU1hbmFnZXInO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBidW5kbGVkIGxvY2FsIE9GTCBmb250cyBiZWZvcmUgcmVuZGVyaW5nIGNhbnZhcyB0ZXh0XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IHJlYWRpbmVzcyByZWplY3RzXG4gICAgfVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgUnVubnltZWRlQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3QgY29udHJvbGxlciA9IG5ldyBHYW1lQ29udHJvbGxlcigpO1xuICBjb25zdCB1aSA9IG5ldyBVSU1hbmFnZXIoY29udHJvbGxlciwgYXVkaW8pO1xuXG4gIGNvbnN0IHBhdmlsaW9uU2NlbmUgPSBuZXcgUGF2aWxpb25TY2VuZSgoKSA9PiB7XG4gICAgdWkuc2V0U2NlbmVSZWFkeSgpO1xuICAgIHVpLnJlbmRlcihjb250cm9sbGVyLnN0YXRlKTtcbiAgfSk7XG5cbiAgLy8gV2lyZSBzaW11bGF0aW9uIGV2ZW50cyAtPiBQaGFzZXIgdmlzdWFscyArIGF1ZGlvXG4gIGNvbnRyb2xsZXIub24oJ2NsYXVzZVNlYWxlZCcsIChhcnRpY2xlLCBjbG91dEdhaW4pID0+IHtcbiAgICBwYXZpbGlvblNjZW5lLnN0YW1wV2F4U2VhbChhcnRpY2xlKTtcbiAgICBhdWRpby5wbGF5U2Z4KCd3YXhfc3RhbXAnLCAwLjg1KTtcbiAgICBpZiAoY2xvdXRHYWluID4gMCkge1xuICAgICAgd2luZG93LnNldFRpbWVvdXQoKCkgPT4gYXVkaW8ucGxheVNmeCgnY2xvdXQnLCAwLjY1KSwgMTgwKTtcbiAgICB9XG4gIH0pO1xuXG4gIGNvbnRyb2xsZXIub24oJ2NyaXNpc1N0YXJ0ZWQnLCAoKSA9PiB7XG4gICAgcGF2aWxpb25TY2VuZS5zZXRDcmlzaXNNb2RlKHRydWUpO1xuICAgIGF1ZGlvLnBsYXlTZngoJ2NyaXNpc19ob3JuJywgMC44KTtcbiAgfSk7XG5cbiAgY29udHJvbGxlci5vbignY3Jpc2lzUmVzb2x2ZWQnLCB1c2VkQ2xvdXQgPT4ge1xuICAgIHBhdmlsaW9uU2NlbmUuc2V0Q3Jpc2lzTW9kZShmYWxzZSk7XG4gICAgYXVkaW8ucGxheVNmeCh1c2VkQ2xvdXQgPiAwID8gJ2Nsb3V0JyA6ICdwYXJjaG1lbnQnLCAwLjc4KTtcbiAgfSk7XG5cbiAgY29udHJvbGxlci5vbignZ2FtZUVuZGVkJywgc3RhdGUgPT4ge1xuICAgIGlmIChzdGF0ZS5vdXRjb21lID09PSAndmljdG9yeScpIHtcbiAgICAgIHBhdmlsaW9uU2NlbmUucGxheVZpY3RvcnlDZWxlYnJhdGlvbigpO1xuICAgICAgYXVkaW8ucGxheVNmeCgndmljdG9yeScsIDAuODUpO1xuICAgIH0gZWxzZSB7XG4gICAgICBwYXZpbGlvblNjZW5lLnNldENyaXNpc01vZGUodHJ1ZSk7XG4gICAgICBhdWRpby5wbGF5U2Z4KCdkZWZlYXQnLCAwLjg1KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIENsZWFyIHRhYmxlIHNlYWxzIG9uIGZyZXNoIHJ1blxuICBjb25zdCBvcmlnU3RhcnQgPSBjb250cm9sbGVyLnN0YXJ0R2FtZS5iaW5kKGNvbnRyb2xsZXIpO1xuICBjb250cm9sbGVyLnN0YXJ0R2FtZSA9ICgpID0+IHtcbiAgICBwYXZpbGlvblNjZW5lLmNsZWFyU2VhbHMoKTtcbiAgICBvcmlnU3RhcnQoKTtcbiAgfTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxYTExMGEnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtwYXZpbGlvblNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgZXYgPT4ge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcblxuICAvLyBSZWdpc3RlciBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZVxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gY29udHJvbGxlci5zdGF0ZTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzICogNjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHBhdmlsaW9uU2NlbmUuc3RlcFZpc3VhbHMoZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdQYXZpbGlvblNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBnYW1lLnNjZW5lLnJlc3VtZSgnUGF2aWxpb25TY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgY29udHJvbGxlci5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHNlbGVjdENsYXVzZShpbmRleDogbnVtYmVyKSB7XG4gICAgICBjb250cm9sbGVyLnNlbGVjdENsYXVzZShpbmRleCk7XG4gICAgfSxcbiAgICByZXNvbHZlQ3Jpc2lzKGNob2ljZUluZGV4OiBudW1iZXIpIHtcbiAgICAgIGNvbnRyb2xsZXIucmVzb2x2ZUNyaXNpcyhjaG9pY2VJbmRleCk7XG4gICAgfSxcbiAgICByZXN0YXJ0R2FtZSgpIHtcbiAgICAgIGNvbnRyb2xsZXIucmVzdGFydEdhbWUoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIGFzIEtpdEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdwYXJjaG1lbnQnXG4gIHwgJ3dheF9zdGFtcCdcbiAgfCAncXVpbGwnXG4gIHwgJ2NyaXNpc19ob3JuJ1xuICB8ICd2aWN0b3J5J1xuICB8ICdkZWZlYXQnXG4gIHwgJ2NsaWNrJ1xuICB8ICdjbG91dCc7XG5cbmNvbnN0IEFVRElPX1RSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL3J1bm55bWVkZV9iZ20ubXAzJyxcbiAgcGFyY2htZW50OiAnYXNzZXRzL2F1ZGlvL3NmeF9wYXJjaG1lbnQud2F2JyxcbiAgd2F4X3N0YW1wOiAnYXNzZXRzL2F1ZGlvL3NmeF93YXhfc3RhbXAud2F2JyxcbiAgcXVpbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3F1aWxsLndhdicsXG4gIGNyaXNpc19ob3JuOiAnYXNzZXRzL2F1ZGlvL3NmeF9jcmlzaXNfaG9ybi53YXYnLFxuICB2aWN0b3J5OiAnYXNzZXRzL2F1ZGlvL3NmeF92aWN0b3J5LndhdicsXG4gIGRlZmVhdDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVmZWF0LndhdicsXG4gIGNsaWNrOiAnYXNzZXRzL2F1ZGlvL3NmeF9jbGljay53YXYnLFxuICBjbG91dDogJ2Fzc2V0cy9hdWRpby9zZnhfY2xvdXQud2F2Jyxcbn07XG5cbmV4cG9ydCBjbGFzcyBSdW5ueW1lZGVBdWRpbyB7XG4gIHByaXZhdGUga2l0OiBLaXRBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMua2l0ID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM2LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzZWFsc19vZl9ydW5ueW1lZGVfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgdGhpcy5raXQubG9hZChBVURJT19UUkFDS1MpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gTm9uLWZhdGFsIGluIGhlYWRsZXNzIG9yIGF1ZGlvLXJlc3RyaWN0ZWQgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICB0aGlzLmtpdC51bmxvY2soKTtcbiAgICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICAgIHRoaXMua2l0LnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM2LCBmYWRlTXM6IDYwMCB9KTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdWRpbyB1bmxvY2sgZXJyb3JzXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNzUsIGppdHRlciA9IDAuMDQpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgdGhpcy5raXQudW5sb2NrKCk7XG4gICAgICB0aGlzLmtpdC5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlciB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBhdWRpbyBlcnJvcnNcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIHRoaXMua2l0LnRvZ2dsZU11dGUoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIHRoaXMua2l0LmlzTXV0ZWQoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0cnkge1xuICAgICAgdGhpcy5raXQuZGlzcG9zZSgpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlXG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHsgQ3Jpc2lzRXZlbnQsIEVwaWxvZ3VlUmVwb3J0LCBGYWN0aW9uS2V5LCBHYW1lU3RhdGUsIE5lZ290aWF0aW9uUm91bmQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBORUdPVElBVElPTl9ST1VORFM6IE5lZ290aWF0aW9uUm91bmRbXSA9IFtcbiAge1xuICAgIHJvdW5kTnVtYmVyOiAxLFxuICAgIGFydGljbGVOdW1lcmFsOiAnSScsXG4gICAgdGl0bGU6ICdBcnRpY2xlIEk6IFNjdXRhZ2UgJiBDb25zZW50IGZvciBUYXhhdGlvbicsXG4gICAgcHJvbXB0OiAnUmViZWxsaW91cyBiYXJvbnMgcmVmdXNlIGFyYml0cmFyeSB3YXIgdGF4ZXMsIHdoaWxlIHRoZSBDcm93biB3YXJucyB0aGF0IGJvcmRlciBnYXJyaXNvbnMgbmVlZCBzaWx2ZXIuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAndGF4X2NvbW1vbl9jb3Vuc2VsJyxcbiAgICAgICAgdGl0bGU6ICdDb25zZW50IGJ5IENvbW1vbiBDb3Vuc2VsJyxcbiAgICAgICAgc3RhbmNlOiAnYmFyb25zJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdCYXJvbnMgQ2hhcnRlcicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnTm8gZXh0cmFvcmRpbmFyeSBzY3V0YWdlIG9yIGFpZCBtYXkgYmUgbGV2aWVkIHdpdGhvdXQgdGhlIENvbW1vbiBDb3Vuc2VsIG9mIHRoZSByZWFsbS4nLFxuICAgICAgICBlZmZlY3RzOiB7IGJhcm9uczogMTgsIG1lcmNoYW50czogOCwgYXV0aG9yaXR5OiAtMTYsIGRlZmVuc2U6IC0xNCB9LFxuICAgICAgICBjbG91dEdhaW46IDAsXG4gICAgICAgIHRhZzogJ3RheF9jb25zZW50JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndGF4X2NhcHBlZF9sZXZ5JyxcbiAgICAgICAgdGl0bGU6ICdDYXBwZWQgU2N1dGFnZSAmIFRocmVlIEFpZHMnLFxuICAgICAgICBzdGFuY2U6ICdjb21wcm9taXNlJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDb21wcm9taXNlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdBbGxvdyB0aHJlZSBjdXN0b21hcnkgcm95YWwgYWlkcyBhdCBmaXhlZCByYXRlczsgYWxsIGZ1cnRoZXIgdGF4ZXMgcmVxdWlyZSBiYXJvbmlhbCBjb25zZW50LicsXG4gICAgICAgIGVmZmVjdHM6IHsgYmFyb25zOiAxMCwgbWVyY2hhbnRzOiA1LCBhdXRob3JpdHk6IC0xMCwgZGVmZW5zZTogLTQgfSxcbiAgICAgICAgY2xvdXRHYWluOiAxLFxuICAgICAgICB0YWc6ICd0YXhfY29tcHJvbWlzZScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3RheF9yb3lhbF93cml0JyxcbiAgICAgICAgdGl0bGU6ICdFbWVyZ2VuY3kgQ3Jvd24gTGV2aWVzJyxcbiAgICAgICAgc3RhbmNlOiAnY3Jvd24nLFxuICAgICAgICBzdGFuY2VMYWJlbDogJ0Nyb3duIFdyaXQnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1ByZXNlcnZlIHVuaWxhdGVyYWwgcm95YWwgd2FyIGxldmllcyB3aGVuZXZlciBjYXN0bGVzIGZhY2UgdGhyZWF0LCBmdW5kaW5nIHN0cm9uZyBnYXJyaXNvbnMuJyxcbiAgICAgICAgZWZmZWN0czogeyBiYXJvbnM6IC0xOCwgbWVyY2hhbnRzOiAtOCwgYXV0aG9yaXR5OiAxNCwgZGVmZW5zZTogMTYgfSxcbiAgICAgICAgY2xvdXRHYWluOiAwLFxuICAgICAgICB0YWc6ICd0YXhfY3Jvd24nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgcm91bmROdW1iZXI6IDIsXG4gICAgYXJ0aWNsZU51bWVyYWw6ICdJSScsXG4gICAgdGl0bGU6ICdBcnRpY2xlIElJOiBEdWUgUHJvY2VzcyAmIFRyaWFsIGJ5IFBlZXJzJyxcbiAgICBwcm9tcHQ6ICdOb2JsZXMgYW5kIHRvd25zZm9sayBhbGlrZSBkZW1hbmQgYW4gZW5kIHRvIHNlY3JldCBhcnJlc3RzIGFuZCBzZWl6ZWQgZXN0YXRlcyB3aXRob3V0IGxhd2Z1bCB0cmlhbC4nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdqdXN0aWNlX3BlZXJzJyxcbiAgICAgICAgdGl0bGU6ICdMYXdmdWwgSnVkZ21lbnQgb2YgRXF1YWxzJyxcbiAgICAgICAgc3RhbmNlOiAnYmFyb25zJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdSdWxlIG9mIExhdycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnTm8gZnJlZSBwZXJzb24gc2hhbGwgYmUgaW1wcmlzb25lZCBvciBkaXNwb3NzZXNzZWQgZXhjZXB0IGJ5IGp1ZGdtZW50IG9mIHBlZXJzIGFuZCB0aGUgbGF3IG9mIHRoZSBsYW5kLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYmFyb25zOiAxNiwgbWVyY2hhbnRzOiAxMiwgY2h1cmNoOiA4LCBhdXRob3JpdHk6IC0xOCwgZGVmZW5zZTogLTggfSxcbiAgICAgICAgY2xvdXRHYWluOiAwLFxuICAgICAgICB0YWc6ICd0cmlhbF9wZWVycycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2p1c3RpY2VfY2lyY3VpdCcsXG4gICAgICAgIHRpdGxlOiAnRml4ZWQgV2VzdG1pbnN0ZXIgQXNzaXplcycsXG4gICAgICAgIHN0YW5jZTogJ2NvbXByb21pc2UnLFxuICAgICAgICBzdGFuY2VMYWJlbDogJ0NvbXByb21pc2UnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0hvbGQgcmVndWxhciBwdWJsaWMgY291cnRzIGF0IGZpeGVkIHBsYWNlcyB3aXRoIHJveWFsIGp1ZGdlcyBvdmVyc2VlbiBieSBsb2NhbCBrbmlnaHRzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYmFyb25zOiA4LCBtZXJjaGFudHM6IDEwLCBjaHVyY2g6IDYsIGF1dGhvcml0eTogLTEwLCBkZWZlbnNlOiAtMiB9LFxuICAgICAgICBjbG91dEdhaW46IDEsXG4gICAgICAgIHRhZzogJ2ZpeGVkX2NvdXJ0cycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2p1c3RpY2VfZmluZXMnLFxuICAgICAgICB0aXRsZTogJ0Nyb3duIEJlbmNoICYgUm95YWwgRmluZXMnLFxuICAgICAgICBzdGFuY2U6ICdjcm93bicsXG4gICAgICAgIHN0YW5jZUxhYmVsOiAnQ3Jvd24gV3JpdCcsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnS2VlcCBzd2lmdCByb3lhbCBqdXN0aWNlcyBhbnN3ZXJpbmcgc29sZWx5IHRvIHRoZSBtb25hcmNoLCByZXBsZW5pc2hpbmcgdGhlIHJveWFsIGV4Y2hlcXVlci4nLFxuICAgICAgICBlZmZlY3RzOiB7IGJhcm9uczogLTE0LCBtZXJjaGFudHM6IC0xMiwgY2h1cmNoOiAtNiwgYXV0aG9yaXR5OiAxNCwgZGVmZW5zZTogMTQgfSxcbiAgICAgICAgY2xvdXRHYWluOiAwLFxuICAgICAgICB0YWc6ICdjcm93bl9jb3VydHMnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgcm91bmROdW1iZXI6IDMsXG4gICAgYXJ0aWNsZU51bWVyYWw6ICdJSUknLFxuICAgIHRpdGxlOiAnQXJ0aWNsZSBJSUk6IFRyYWRlLCBUb2xscyAmIFVuaWZvcm0gTWVhc3VyZXMnLFxuICAgIHByb21wdDogJ0xvbmRvbiBtZXJjaGFudHMgcHJvdGVzdCBlcnJhdGljIHJpdmVyIHRvbGxzIGFuZCBpbmNvbnNpc3RlbnQgd2VpZ2h0cyB0aGF0IGNob2tlIGNvbW1lcmNlLicsXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3RyYWRlX21lYXN1cmVzJyxcbiAgICAgICAgdGl0bGU6ICdVbmlmb3JtIFdlaWdodHMgJiBTYWZlIFBhc3NhZ2UnLFxuICAgICAgICBzdGFuY2U6ICdjb21wcm9taXNlJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDb21wcm9taXNlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdFc3RhYmxpc2ggb25lIG1lYXN1cmUgb2Ygd2luZSwgYWxlLCBhbmQgZ3JhaW4gYWNyb3NzIEVuZ2xhbmQgYW5kIGd1YXJhbnRlZSBzYWZlIHBhc3NhZ2UgZm9yIHRyYWRlcnMuJyxcbiAgICAgICAgZWZmZWN0czogeyBtZXJjaGFudHM6IDE4LCBiYXJvbnM6IDQsIGF1dGhvcml0eTogLTgsIGRlZmVuc2U6IDQgfSxcbiAgICAgICAgY2xvdXRHYWluOiAxLFxuICAgICAgICB0YWc6ICd1bmlmb3JtX3dlaWdodHMnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0cmFkZV9sb25kb25fZnJlZScsXG4gICAgICAgIHRpdGxlOiAnQWJvbGlzaCBBbGwgUml2ZXIgVG9sbHMnLFxuICAgICAgICBzdGFuY2U6ICdiYXJvbnMnLFxuICAgICAgICBzdGFuY2VMYWJlbDogJ0d1aWxkIENoYXJ0ZXInLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0NvbmZpcm0gTG9uZG9uXHUyMDE5cyBhbmNpZW50IGxpYmVydGllcyBhbmQgZGlzbWFudGxlIGFsbCByb3lhbCByaXZlciB3ZWlycyBhbmQgY3VzdG9tcyBkdXRpZXMuJyxcbiAgICAgICAgZWZmZWN0czogeyBtZXJjaGFudHM6IDIyLCBiYXJvbnM6IDYsIGF1dGhvcml0eTogLTEyLCBkZWZlbnNlOiAtMTYgfSxcbiAgICAgICAgY2xvdXRHYWluOiAwLFxuICAgICAgICB0YWc6ICdmcmVlX3RyYWRlJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndHJhZGVfY3Jvd25fY3VzdG9tcycsXG4gICAgICAgIHRpdGxlOiAnUm95YWwgUG9ydCBUYXJpZmZzJyxcbiAgICAgICAgc3RhbmNlOiAnY3Jvd24nLFxuICAgICAgICBzdGFuY2VMYWJlbDogJ0Nyb3duIFdyaXQnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1N0YW5kYXJkaXplIHdlaWdodHMgYnV0IGNvbGxlY3QgYSBmaXhlZCByb3lhbCB0YXJpZmYgYXQgZXZlcnkgcG9ydCB0byBwYXkgdGhlIHJlYWxtXHUyMDE5cyBhcmNoZXJzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgbWVyY2hhbnRzOiAtMTYsIGJhcm9uczogLTQsIGF1dGhvcml0eTogMTAsIGRlZmVuc2U6IDE4IH0sXG4gICAgICAgIGNsb3V0R2FpbjogMCxcbiAgICAgICAgdGFnOiAncm95YWxfdGFyaWZmcycsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICByb3VuZE51bWJlcjogNCxcbiAgICBhcnRpY2xlTnVtZXJhbDogJ0lWJyxcbiAgICB0aXRsZTogJ0FydGljbGUgSVY6IExpYmVydGllcyBvZiB0aGUgRW5nbGlzaCBDaHVyY2gnLFxuICAgIHByb21wdDogJ1RoZSBBcmNoYmlzaG9wIG9mIENhbnRlcmJ1cnkgaW5zaXN0cyB0aGUgQ2h1cmNoIHJlbWFpbiBmcmVlIGZyb20gcm95YWwgbWVkZGxpbmcgaW4gaXRzIGVsZWN0aW9ucy4nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjaHVyY2hfZnJlZScsXG4gICAgICAgIHRpdGxlOiAnRnJlZWRvbSBvZiBDYW5vbmljYWwgRWxlY3Rpb25zJyxcbiAgICAgICAgc3RhbmNlOiAnY2h1cmNoJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDaHVyY2ggQ2hhcnRlcicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRGVjbGFyZSB0aGUgRW5nbGlzaCBDaHVyY2ggZnJlZSwgd2l0aCBpbnZpb2xhYmxlIHJpZ2h0cyBhbmQgaW5kZXBlbmRlbnQgZWxlY3Rpb24gb2YgYmlzaG9wcy4nLFxuICAgICAgICBlZmZlY3RzOiB7IGNodXJjaDogMjAsIGJhcm9uczogNiwgYXV0aG9yaXR5OiAtMTQsIGRlZmVuc2U6IC0xMCB9LFxuICAgICAgICBjbG91dEdhaW46IDAsXG4gICAgICAgIHRhZzogJ2NodXJjaF9mcmVlJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2h1cmNoX2NvbmNvcmRhdCcsXG4gICAgICAgIHRpdGxlOiAnQ29uY29yZGF0IG9mIENhbnRlcmJ1cnknLFxuICAgICAgICBzdGFuY2U6ICdjb21wcm9taXNlJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDb21wcm9taXNlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdHdWFyYW50ZWUgZnJlZSBjaHVyY2ggZWxlY3Rpb25zIHdoaWxlIHJldGFpbmluZyBjdXN0b21hcnkgZmV1ZGFsIGhvbWFnZSBmb3IgY2h1cmNoIGVzdGF0ZXMuJyxcbiAgICAgICAgZWZmZWN0czogeyBjaHVyY2g6IDEyLCBiYXJvbnM6IDQsIG1lcmNoYW50czogNCwgYXV0aG9yaXR5OiAtOCwgZGVmZW5zZTogLTIgfSxcbiAgICAgICAgY2xvdXRHYWluOiAxLFxuICAgICAgICB0YWc6ICdjaHVyY2hfY29uY29yZGF0JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY2h1cmNoX3JldmVudWVzJyxcbiAgICAgICAgdGl0bGU6ICdDcm93biBDdXN0b2R5IG9mIFZhY2FudCBTZWVzJyxcbiAgICAgICAgc3RhbmNlOiAnY3Jvd24nLFxuICAgICAgICBzdGFuY2VMYWJlbDogJ0Nyb3duIFdyaXQnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0FsbG93IHRoZSBDcm93biB0byBjb2xsZWN0IHJldmVudWVzIGZyb20gdmFjYW50IGJpc2hvcHJpY3MgdG8gYm9sc3RlciBmcm9udGllciBjYXN0bGVzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgY2h1cmNoOiAtMjAsIGJhcm9uczogLTQsIGF1dGhvcml0eTogMTIsIGRlZmVuc2U6IDE2IH0sXG4gICAgICAgIGNsb3V0R2FpbjogMCxcbiAgICAgICAgdGFnOiAnY2h1cmNoX2Nyb3duJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHJvdW5kTnVtYmVyOiA1LFxuICAgIGFydGljbGVOdW1lcmFsOiAnVicsXG4gICAgdGl0bGU6ICdBcnRpY2xlIFY6IFJveWFsIEZvcmVzdHMgJiBTaGVyaWZmc1x1MjAxOSBDb25kdWN0JyxcbiAgICBwcm9tcHQ6ICdDb3VudHkgc2hlcmlmZnMgc2VpemUgbGl2ZXN0b2NrIGFuZCB0aW1iZXIgdW5kZXIgaGFyc2ggRm9yZXN0IExhd3MsIHNwYXJraW5nIHVucmVzdCBpbiB0aGUgc2hpcmVzLicsXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2ZvcmVzdF9kaXNhZmZvcmVzdCcsXG4gICAgICAgIHRpdGxlOiAnRGlzYWZmb3Jlc3QgTmV3IFJveWFsIExhbmRzJyxcbiAgICAgICAgc3RhbmNlOiAnYmFyb25zJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdTaGlyZSBDaGFydGVyJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdSZXR1cm4gYWxsIGxhbmRzIG5ld2x5IGVuY2xvc2VkIGFzIHJveWFsIGZvcmVzdCBhbmQgc3RyaXAgc2hlcmlmZnMgb2YgYXJiaXRyYXJ5IHNlaXp1cmUgcG93ZXJzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYmFyb25zOiAxNiwgbWVyY2hhbnRzOiAxMCwgY2h1cmNoOiA0LCBhdXRob3JpdHk6IC0xMiwgZGVmZW5zZTogLTEyIH0sXG4gICAgICAgIGNsb3V0R2FpbjogMCxcbiAgICAgICAgdGFnOiAnZm9yZXN0X3JlZm9ybScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2ZvcmVzdF9pbnF1ZXN0JyxcbiAgICAgICAgdGl0bGU6ICdUd2VsdmUtS25pZ2h0IFNoaXJlIElucXVlc3QnLFxuICAgICAgICBzdGFuY2U6ICdjb21wcm9taXNlJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDb21wcm9taXNlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdTd2VhciB0d2VsdmUgZWxlY3RlZCBrbmlnaHRzIHBlciBjb3VudHkgdG8gYXVkaXQgY29ycnVwdCBiYWlsaWZmcyB3aGlsZSBwcmVzZXJ2aW5nIGxhd2Z1bCByb3lhbCBkdWVzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYmFyb25zOiAxMCwgbWVyY2hhbnRzOiA4LCBjaHVyY2g6IDQsIGF1dGhvcml0eTogLTgsIGRlZmVuc2U6IC0yIH0sXG4gICAgICAgIGNsb3V0R2FpbjogMSxcbiAgICAgICAgdGFnOiAnc2hpcmVfaW5xdWVzdCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2ZvcmVzdF9jcm93bicsXG4gICAgICAgIHRpdGxlOiAnVXBob2xkIFJveWFsIEZvcmVzdCBGaW5lcycsXG4gICAgICAgIHN0YW5jZTogJ2Nyb3duJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDcm93biBXcml0JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdNYWludGFpbiByb3lhbCBmb3Jlc3QgY291cnRzIGFuZCB0aW1iZXIgcmlnaHRzIHRvIGZpbmFuY2Ugc2hpcHMgYW5kIGJvcmRlciBmb3J0cy4nLFxuICAgICAgICBlZmZlY3RzOiB7IGJhcm9uczogLTE0LCBtZXJjaGFudHM6IC0xMCwgY2h1cmNoOiAtNiwgYXV0aG9yaXR5OiAxMiwgZGVmZW5zZTogMTUgfSxcbiAgICAgICAgY2xvdXRHYWluOiAwLFxuICAgICAgICB0YWc6ICdmb3Jlc3RfY3Jvd24nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgcm91bmROdW1iZXI6IDYsXG4gICAgYXJ0aWNsZU51bWVyYWw6ICdWSScsXG4gICAgdGl0bGU6ICdBcnRpY2xlIFZJOiBGZXVkYWwgUmVsaWVmcywgV2FyZHMgJiBXaWRvd3MnLFxuICAgIHByb21wdDogJ0hlaXJzIGFuZCB3aWRvd3MgZmFjZSBydWlub3VzIGluaGVyaXRhbmNlIGZlZXMgd2hlbiBlc3RhdGVzIHBhc3MgdW5kZXIgcm95YWwgd2FyZHNoaXAuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnd2FyZHNfY2FwJyxcbiAgICAgICAgdGl0bGU6ICdGaXhlZCBSZWxpZWZzICYgV2lkb3dzXHUyMDE5IERvd2VyJyxcbiAgICAgICAgc3RhbmNlOiAnYmFyb25zJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdGYW1pbHkgUmlnaHRzJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdDYXAgaW5oZXJpdGFuY2UgZmVlcyBhdCBhbmNpZW50IGN1c3RvbSBhbmQgZm9yYmlkIGZvcmNpbmcgYW55IHdpZG93IHRvIHJlbWFycnkgYWdhaW5zdCBoZXIgd2lsbC4nLFxuICAgICAgICBlZmZlY3RzOiB7IGJhcm9uczogMTQsIGNodXJjaDogMTIsIG1lcmNoYW50czogNiwgYXV0aG9yaXR5OiAtMTIsIGRlZmVuc2U6IC0xMiB9LFxuICAgICAgICBjbG91dEdhaW46IDAsXG4gICAgICAgIHRhZzogJ3dpZG93c19yaWdodHMnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3YXJkc19zdGV3YXJkcycsXG4gICAgICAgIHRpdGxlOiAnQWNjb3VudGFibGUgRXN0YXRlIFN0ZXdhcmRzJyxcbiAgICAgICAgc3RhbmNlOiAnY29tcHJvbWlzZScsXG4gICAgICAgIHN0YW5jZUxhYmVsOiAnQ29tcHJvbWlzZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnS2VlcCBtb2RlcmF0ZSBpbmhlcml0YW5jZSBkdWVzIGJ1dCByZXF1aXJlIHN3b3JuIHN0ZXdhcmRzIHRvIG1haW50YWluIHdhcmRzXHUyMDE5IGxhbmRzIHdpdGhvdXQgd2FzdGUuJyxcbiAgICAgICAgZWZmZWN0czogeyBiYXJvbnM6IDgsIGNodXJjaDogOCwgbWVyY2hhbnRzOiA2LCBhdXRob3JpdHk6IC02LCBkZWZlbnNlOiAyIH0sXG4gICAgICAgIGNsb3V0R2FpbjogMSxcbiAgICAgICAgdGFnOiAnc3Rld2FyZF9yZWZvcm0nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3YXJkc19hdWN0aW9uJyxcbiAgICAgICAgdGl0bGU6ICdSb3lhbCBXYXJkc2hpcCBDaGFydGVycycsXG4gICAgICAgIHN0YW5jZTogJ2Nyb3duJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDcm93biBXcml0JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdQZXJtaXQgdGhlIENyb3duIHRvIHNlbGwgbHVjcmF0aXZlIHdhcmRzaGlwcyB0byBmdW5kIGxveWFsIGtuaWdodHMgYW5kIGNvYXN0YWwgZGVmZW5zZXMuJyxcbiAgICAgICAgZWZmZWN0czogeyBiYXJvbnM6IC0xNiwgY2h1cmNoOiAtMTAsIGF1dGhvcml0eTogMTIsIGRlZmVuc2U6IDE2IH0sXG4gICAgICAgIGNsb3V0R2FpbjogMCxcbiAgICAgICAgdGFnOiAnd2FyZHNoaXBfY3Jvd24nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgcm91bmROdW1iZXI6IDcsXG4gICAgYXJ0aWNsZU51bWVyYWw6ICdWSUknLFxuICAgIHRpdGxlOiAnQXJ0aWNsZSBWSUk6IFRoZSBTZWN1cml0eSBDbGF1c2UgJiBFbmZvcmNlbWVudCcsXG4gICAgcHJvbXB0OiAnVGhlIGZpbmFsIGh1cmRsZTogaG93IHNoYWxsIHRoZSByZWFsbSBndWFyYW50ZWUgdGhhdCBldmVuIHRoZSBtb25hcmNoIG9iZXlzIHRoZSBzZWFsZWQgQ2hhcnRlcj8nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzZWN1cml0eV9jb3VuY2lsXzI1JyxcbiAgICAgICAgdGl0bGU6ICdDb3VuY2lsIG9mIDI1IEJhcm9ucycsXG4gICAgICAgIHN0YW5jZTogJ2Jhcm9ucycsXG4gICAgICAgIHN0YW5jZUxhYmVsOiAnRW5mb3JjZW1lbnQnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0VtcG93ZXIgMjUgZWxlY3RlZCBiYXJvbnMgdG8gcGV0aXRpb24gdGhlIENyb3duIGFuZCBzZWl6ZSByb3lhbCBjYXN0bGVzIGlmIHRoZSBDaGFydGVyIGlzIGJyZWFjaGVkLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYmFyb25zOiAyMiwgbWVyY2hhbnRzOiA4LCBjaHVyY2g6IDYsIGF1dGhvcml0eTogLTIyLCBkZWZlbnNlOiAtMTQgfSxcbiAgICAgICAgY2xvdXRHYWluOiAwLFxuICAgICAgICB0YWc6ICdjb3VuY2lsXzI1JyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnc2VjdXJpdHlfam9pbnRfY291cnQnLFxuICAgICAgICB0aXRsZTogJ0NoYXJ0ZXIgQ291bmNpbCAmIE9hdGggb2YgUGVhY2UnLFxuICAgICAgICBzdGFuY2U6ICdjb21wcm9taXNlJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDb21wcm9taXNlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdGb3JtIGEgbWl4ZWQgY291bmNpbCBvZiBiYXJvbnMsIExvbmRvbiBlbGRlcnMsIGFuZCBwcmVsYXRlcyB0byBlbmZvcmNlIHZpb2xhdGlvbnMgYmVmb3JlIGFueSBzZWl6dXJlLicsXG4gICAgICAgIGVmZmVjdHM6IHsgYmFyb25zOiAxMiwgbWVyY2hhbnRzOiAxMiwgY2h1cmNoOiAxMCwgYXV0aG9yaXR5OiAtMTQsIGRlZmVuc2U6IC00IH0sXG4gICAgICAgIGNsb3V0R2FpbjogMSxcbiAgICAgICAgdGFnOiAnam9pbnRfY291bmNpbCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3NlY3VyaXR5X3JveWFsX29hdGgnLFxuICAgICAgICB0aXRsZTogJ01vbmFyY2hcdTIwMTlzIFNvbGUgT2F0aCcsXG4gICAgICAgIHN0YW5jZTogJ2Nyb3duJyxcbiAgICAgICAgc3RhbmNlTGFiZWw6ICdDcm93biBXcml0JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdSZWx5IHNvbGVseSBvbiB0aGUgcm95YWwgb2F0aCB3aXRob3V0IGFuIGVuZm9yY2VtZW50IGNvdW5jaWwsIHByZXNlcnZpbmcgc3dpZnQgY29tbWFuZCBvZiB0aGUgYXJteS4nLFxuICAgICAgICBlZmZlY3RzOiB7IGJhcm9uczogLTIyLCBtZXJjaGFudHM6IC0xMCwgY2h1cmNoOiAtOCwgYXV0aG9yaXR5OiAxOCwgZGVmZW5zZTogMTQgfSxcbiAgICAgICAgY2xvdXRHYWluOiAwLFxuICAgICAgICB0YWc6ICdzb2xlX29hdGgnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUZhY3Rpb25DcmlzaXMoZmFjdGlvbjogRmFjdGlvbktleSk6IENyaXNpc0V2ZW50IHtcbiAgaWYgKGZhY3Rpb24gPT09ICdiYXJvbnMnKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiAnY3Jpc2lzX2Jhcm9ucycsXG4gICAgICBraWNrZXI6ICdGYWN0aW9uIFdhbGtvdXQgXHUyMDIyIENyaXNpcyBTdW1taXQnLFxuICAgICAgdGl0bGU6ICdBcm1lZCBCYXJvbnMgU3Vycm91bmQgdGhlIFBhdmlsaW9uIScsXG4gICAgICBkZXNjcmlwdGlvbjogJ0Jhcm9uaWFsIGFwcHJvdmFsIGhhcyBjb2xsYXBzZWQhIFN0ZWVsLWNsYWQgbG9yZHMgYXJlIG1vdW50aW5nIHRoZWlyIHdhcmhvcnNlcyBvdXRzaWRlIFJ1bm55bWVkZS4gRGUtZXNjYWxhdGUgdGhlIHN0YW5kb2ZmIGJlZm9yZSBjaXZpbCB3YXIgZXJ1cHRzLicsXG4gICAgICB0cmlnZ2VyRmFjdGlvbjogJ2Jhcm9ucycsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2Jhcm9uc19jbG91dCcsXG4gICAgICAgICAgdGl0bGU6ICdJbnZva2UgUGFzdCBDb21wcm9taXNlcycsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdTcGVuZCAyIFBvbGl0aWNhbCBDbG91dCB0byByZW1pbmQgdGhlIGJhcm9ucyBvZiBzZWFsZWQgZ3VhcmFudGVlcyBhbmQgcmVzdG9yZSB0cnVzdCBjbGVhbmx5LicsXG4gICAgICAgICAgY2xvdXRDb3N0OiAyLFxuICAgICAgICAgIGVmZmVjdHM6IHsgYmFyb25zOiAyOCwgYXV0aG9yaXR5OiAtOCB9LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdiYXJvbnNfZ29sZCcsXG4gICAgICAgICAgdGl0bGU6ICdSZW1pdCBVbnBhaWQgU2N1dGFnZScsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdGb3JnaXZlIGJhY2stdGF4ZXMgZnJvbSB0aGUgcm95YWwgdHJlYXN1cnkgdG8gYnJpbmcgdGhlIGJhcm9ucyBiYWNrIHRvIHRoZSB0YWJsZS4nLFxuICAgICAgICAgIGNsb3V0Q29zdDogMCxcbiAgICAgICAgICBlZmZlY3RzOiB7IGJhcm9uczogMjQsIGRlZmVuc2U6IC0xNiB9LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdiYXJvbnNfZm9yY2UnLFxuICAgICAgICAgIHRpdGxlOiAnU3VtbW9uIFJveWFsIE1lcmNlbmFyaWVzJyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ0hvbGQgdGhlIHBhdmlsaW9uIGJ5IGZvcmNlIG9mIGFybXNcdTIwMTRrZWVwaW5nIHNpbHZlciBpbnRhY3QsIGJ1dCBpbmZsYW1pbmcgcm95YWwgdHlyYW5ueS4nLFxuICAgICAgICAgIGNsb3V0Q29zdDogMCxcbiAgICAgICAgICBlZmZlY3RzOiB7IGJhcm9uczogMTQsIGF1dGhvcml0eTogMTUsIGRlZmVuc2U6IDQgfSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfTtcbiAgfVxuXG4gIGlmIChmYWN0aW9uID09PSAnbWVyY2hhbnRzJykge1xuICAgIHJldHVybiB7XG4gICAgICBpZDogJ2NyaXNpc19tZXJjaGFudHMnLFxuICAgICAga2lja2VyOiAnRmFjdGlvbiBXYWxrb3V0IFx1MjAyMiBDcmlzaXMgU3VtbWl0JyxcbiAgICAgIHRpdGxlOiAnTG9uZG9uIENsb3NlcyBJdHMgR2F0ZXMhJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnTWVyY2hhbnQgYXBwcm92YWwgaGFzIGhpdCB6ZXJvISBHdWlsZG1hc3RlcnMgdGhyZWF0ZW4gdG8gY3V0IG9mZiBzdXBwbGllcyBhbmQgc2lsdmVyIGxvYW5zIHRvIFJ1bm55bWVkZSB1bmxlc3MgdGhlaXIgZ3JpZXZhbmNlcyBhcmUgYW5zd2VyZWQgaW1tZWRpYXRlbHkuJyxcbiAgICAgIHRyaWdnZXJGYWN0aW9uOiAnbWVyY2hhbnRzJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbWVyY2hhbnRzX2Nsb3V0JyxcbiAgICAgICAgICB0aXRsZTogJ0Jyb2tlciBHdWlsZCBNZWRpYXRpb24nLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnU3BlbmQgMiBQb2xpdGljYWwgQ2xvdXQgdG8gYnJpbmcgTG9uZG9uIGVsZGVycyBiYWNrIHVuZGVyIHN3b3JuIHNhZmUtY29uZHVjdC4nLFxuICAgICAgICAgIGNsb3V0Q29zdDogMixcbiAgICAgICAgICBlZmZlY3RzOiB7IG1lcmNoYW50czogMjgsIGF1dGhvcml0eTogLTYgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbWVyY2hhbnRzX3JlYmF0ZScsXG4gICAgICAgICAgdGl0bGU6ICdJc3N1ZSBUcmVhc3VyeSBSZWJhdGVzJyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ1JlZnVuZCBkaXNwdXRlZCBwb3J0IHRvbGxzIGRpcmVjdGx5IGZyb20gdGhlIGRlZmVuc2UgY2hlc3QuJyxcbiAgICAgICAgICBjbG91dENvc3Q6IDAsXG4gICAgICAgICAgZWZmZWN0czogeyBtZXJjaGFudHM6IDI0LCBkZWZlbnNlOiAtMTUgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbWVyY2hhbnRzX3NlaXplJyxcbiAgICAgICAgICB0aXRsZTogJ0NvbW1hbmRlZXIgU3VwcGx5IEJhcmdlcycsXG4gICAgICAgICAgZGVzY3JpcHRpb246ICdBc3NlcnQgcm95YWwgcHJlcm9nYXRpdmUgb3ZlciBUaGFtZXMgdHJhZGUsIGVzY2FsYXRpbmcgQ3Jvd24gYXV0aG9yaXR5LicsXG4gICAgICAgICAgY2xvdXRDb3N0OiAwLFxuICAgICAgICAgIGVmZmVjdHM6IHsgbWVyY2hhbnRzOiAxNCwgYXV0aG9yaXR5OiAxNCwgZGVmZW5zZTogNSB9LFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBpZDogJ2NyaXNpc19jaHVyY2gnLFxuICAgIGtpY2tlcjogJ0ZhY3Rpb24gV2Fsa291dCBcdTIwMjIgQ3Jpc2lzIFN1bW1pdCcsXG4gICAgdGl0bGU6ICdBcmNoYmlzaG9wIFRocmVhdGVucyBJbnRlcmRpY3QhJyxcbiAgICBkZXNjcmlwdGlvbjogJ0NodXJjaCBhcHByb3ZhbCBoYXMgZmFsbGVuIHRvIHplcm8hIFByZWxhdGVzIHByZXBhcmUgdG8gd2l0aGRyYXcgdGhlaXIgYmxlc3NpbmcgZnJvbSB0aGUgQ2hhcnRlciwgd2hpY2ggd291bGQgc2hhdHRlciB0aGUgbGVnaXRpbWFjeSBvZiB0aGUgdGFsa3MuJyxcbiAgICB0cmlnZ2VyRmFjdGlvbjogJ2NodXJjaCcsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2NodXJjaF9jbG91dCcsXG4gICAgICAgIHRpdGxlOiAnQXBwZWFsIHRvIENhbm9uIE1lZGlhdGlvbicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3BlbmQgMiBQb2xpdGljYWwgQ2xvdXQgdG8gcmVjb25jaWxlIENhbnRlcmJ1cnkgYW5kIHRoZSBDcm93biBwZWFjZWZ1bGx5LicsXG4gICAgICAgIGNsb3V0Q29zdDogMixcbiAgICAgICAgZWZmZWN0czogeyBjaHVyY2g6IDI4LCBhdXRob3JpdHk6IC02IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NodXJjaF9hbG1vbnJ5JyxcbiAgICAgICAgdGl0bGU6ICdSZXN0b3JlIEFiYmV5IFJldmVudWVzJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdQYXkgcmVzdGl0dXRpb24gdG8gQ2FudGVyYnVyeSBmcm9tIHRoZSByb3lhbCB0cmVhc3VyeS4nLFxuICAgICAgICBjbG91dENvc3Q6IDAsXG4gICAgICAgIGVmZmVjdHM6IHsgY2h1cmNoOiAyNCwgZGVmZW5zZTogLTE1IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NodXJjaF9kZWNyZWUnLFxuICAgICAgICB0aXRsZTogJ0ludm9rZSBSb3lhbCBTdXByZW1hY3knLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1ByZXNzdXJlIHRoZSBjbGVyZ3kgdG8gc3RheSB0aHJvdWdoIHJveWFsIGRlY3JlZSwgcmFpc2luZyBDcm93biBwb3dlciBkYW5nZXJvdXNseS4nLFxuICAgICAgICBjbG91dENvc3Q6IDAsXG4gICAgICAgIGVmZmVjdHM6IHsgY2h1cmNoOiAxNCwgYXV0aG9yaXR5OiAxNSwgZGVmZW5zZTogNCB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlTWlkcG9pbnRDcmlzaXMocm91bmROdW1iZXI6IG51bWJlcik6IENyaXNpc0V2ZW50IHtcbiAgaWYgKHJvdW5kTnVtYmVyID09PSAzKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiAnY3Jpc2lzX3J1bm55bWVkZV9ydW1vcicsXG4gICAgICBraWNrZXI6ICdTdWRkZW4gQ3Jpc2lzIFN1bW1pdCBcdTIwMjIgUnVubnltZWRlIE1lYWRvdycsXG4gICAgICB0aXRsZTogJ1J1bW9yIG9mIFJveWFsIE1lcmNlbmFyaWVzIGF0IERvdmVyIScsXG4gICAgICBkZXNjcmlwdGlvbjogJ1dvcmQgc3dlZXBzIHRoZSBtZWFkb3cgdGhhdCBmb3JlaWduIHNvbGRpZXJzIGFyZSBsYW5kaW5nIGF0IERvdmVyLiBCYXJvbnMgYW5kIG1lcmNoYW50cyBzaG91dCBiZXRyYXlhbCBpbnNpZGUgdGhlIHBhdmlsaW9uIScsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ21pZDFfY2xvdXQnLFxuICAgICAgICAgIHRpdGxlOiAnRGVwbG95IERpcGxvbWF0aWMgQ2xvdXQnLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnU3BlbmQgMSBQb2xpdGljYWwgQ2xvdXQgdG8gcmVhZCBzd29ybiBkaXNwYXRjaGVzIGFuZCBjYWxtIGV2ZXJ5IGRlbGVnYXRpb24uJyxcbiAgICAgICAgICBjbG91dENvc3Q6IDEsXG4gICAgICAgICAgZWZmZWN0czogeyBiYXJvbnM6IDEyLCBtZXJjaGFudHM6IDEwLCBhdXRob3JpdHk6IC04IH0sXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ21pZDFfZGlzYmFuZCcsXG4gICAgICAgICAgdGl0bGU6ICdEaXNtaXNzIEJvcmRlciBMZXZpZXMnLFxuICAgICAgICAgIGRlc2NyaXB0aW9uOiAnT3JkZXIgdGhlIERvdmVyIGdhcnJpc29uIGhvbWUgaW1tZWRpYXRlbHkgdG8gcHJvdmUgZ29vZCBmYWl0aCwgd2Vha2VuaW5nIGRlZmVuc2UuJyxcbiAgICAgICAgICBjbG91dENvc3Q6IDAsXG4gICAgICAgICAgZWZmZWN0czogeyBiYXJvbnM6IDE0LCBhdXRob3JpdHk6IC0xMCwgZGVmZW5zZTogLTE0IH0sXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ21pZDFfZGVmeScsXG4gICAgICAgICAgdGl0bGU6ICdEZWZlbmQgdGhlIFJveWFsIEdhcnJpc29uJyxcbiAgICAgICAgICBkZXNjcmlwdGlvbjogJ0luc2lzdCB0aGUgbW9uYXJjaCBuZWVkcyBsb3lhbCB0cm9vcHMsIGFuZ2VyaW5nIHRoZSBiYXJvbnMgYW5kIHJhaXNpbmcgQ3Jvd24gcG93ZXIuJyxcbiAgICAgICAgICBjbG91dENvc3Q6IDAsXG4gICAgICAgICAgZWZmZWN0czogeyBiYXJvbnM6IC0xMCwgYXV0aG9yaXR5OiAxMCwgZGVmZW5zZTogMTAgfSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgaWQ6ICdjcmlzaXNfcGFwYWxfZW52b3knLFxuICAgIGtpY2tlcjogJ1N1ZGRlbiBDcmlzaXMgU3VtbWl0IFx1MjAyMiBSdW5ueW1lZGUgTWVhZG93JyxcbiAgICB0aXRsZTogJ0Vudm95IEFycml2ZXMgV2l0aCBVcmdlbnQgTGV0dGVycyEnLFxuICAgIGRlc2NyaXB0aW9uOiAnQW4gZW52b3kgd2FybnMgdGhhdCBSb21lIHF1ZXN0aW9ucyB0aGUgYmFyb25zXHUyMDE5IGRlbWFuZHMgd2hpbGUgdGhlIHRyZWFzdXJ5IHJ1bnMgbG93LiBUZW5zaW9ucyB0aHJlYXRlbiB0byBkZXJhaWwgdGhlIGZpbmFsIGFydGljbGVzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ21pZDJfY2xvdXQnLFxuICAgICAgICB0aXRsZTogJ1JhbGx5IHRoZSBNZWRpYXRvcnMnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1NwZW5kIDIgUG9saXRpY2FsIENsb3V0IHRvIGRyYWZ0IGEgam9pbnQgcGxlZGdlIG9mIGxhd2Z1bCBwZWFjZSBiYWNrZWQgYnkgYWxsIHNpZGVzLicsXG4gICAgICAgIGNsb3V0Q29zdDogMixcbiAgICAgICAgZWZmZWN0czogeyBiYXJvbnM6IDEwLCBtZXJjaGFudHM6IDEwLCBjaHVyY2g6IDEyLCBhdXRob3JpdHk6IC04IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21pZDJfdHJpYnV0ZScsXG4gICAgICAgIHRpdGxlOiAnUGF5IERpcGxvbWF0aWMgVHJpYnV0ZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRnVuZCBhbiBlbWJhc3N5IHRvIFJvbWUgZnJvbSB0aGUgcm95YWwgY29mZmVycyB0byBidXkgdGltZSBmb3IgdGhlIENoYXJ0ZXIuJyxcbiAgICAgICAgY2xvdXRDb3N0OiAwLFxuICAgICAgICBlZmZlY3RzOiB7IGNodXJjaDogMTQsIGJhcm9uczogNiwgZGVmZW5zZTogLTE0IH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ21pZDJfYXNzZXJ0JyxcbiAgICAgICAgdGl0bGU6ICdEZWNsYXJlIFJveWFsIFByZXJvZ2F0aXZlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdCYWNrIHRoZSBDcm93blx1MjAxOXMgb2JqZWN0aW9uIHRvIGJhcm9uaWFsIG92ZXJzaWdodCwgc3RyZW5ndGhlbmluZyBhdXRob3JpdHkuJyxcbiAgICAgICAgY2xvdXRDb3N0OiAwLFxuICAgICAgICBlZmZlY3RzOiB7IGJhcm9uczogLTEyLCBjaHVyY2g6IDYsIGF1dGhvcml0eTogMTIsIGRlZmVuc2U6IDggfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkRXBpbG9ndWVSZXBvcnQoc3RhdGU6IEdhbWVTdGF0ZSk6IEVwaWxvZ3VlUmVwb3J0IHtcbiAgY29uc3QgeyBtZXRlcnMsIG91dGNvbWUsIHNlYWxlZEFydGljbGVzIH0gPSBzdGF0ZTtcblxuICBpZiAob3V0Y29tZSA9PT0gJ2NpdmlsX3dhcicpIHtcbiAgICByZXR1cm4ge1xuICAgICAga2lja2VyOiAnTmVnb3RpYXRpb25zIEZhaWxlZCBcdTIwMjIgMTIxNScsXG4gICAgICB0aXRsZTogJ0NpdmlsIFdhciBJZ25pdGVzIEFjcm9zcyBFbmdsYW5kJyxcbiAgICAgIHN1YnRpdGxlOiAnVW5jaGVja2VkIENyb3duIFBvd2VyIGRyb3ZlIHRoZSBiYXJvbnMgZnJvbSBSdW5ueW1lZGUgdG8gb3BlbiByZWJlbGxpb24uJyxcbiAgICAgIGVudHJpZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGZhY3Rpb246ICdUaGUgQmFyb25zJyxcbiAgICAgICAgICBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvZW1ibGVtX2Jhcm9ucy5wbmcnLFxuICAgICAgICAgIHRleHQ6ICdDb252aW5jZWQgdGhlIG1vbmFyY2ggd291bGQgbmV2ZXIgaG9ub3IgdW53cml0dGVuIHByb21pc2VzLCB0aGUgYmFyb25zIHJhaXNlZCB0aGVpciBiYW5uZXJzIGFuZCBtYXJjaGVkIG9uIHJveWFsIGNhc3RsZXMuJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGZhY3Rpb246ICdNZXJjaGFudHMgJiBUb3duc2ZvbGsnLFxuICAgICAgICAgIGljb246ICdhc3NldHMvc3ByaXRlcy9lbWJsZW1fbWVyY2hhbnRzLnBuZycsXG4gICAgICAgICAgdGV4dDogJ0xvbmRvblx1MjAxOXMgZ3VpbGRzIGJhcnJpY2FkZWQgdGhlIGNpdHkgZ2F0ZXMgYXMgdHJhZGUgYWxvbmcgdGhlIFRoYW1lcyBncm91bmQgdG8gYSBoYWx0IGFtaWQgdGhlIEZpcnN0IEJhcm9uc1x1MjAxOSBXYXIuJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGZhY3Rpb246ICdUaGUgQ2h1cmNoJyxcbiAgICAgICAgICBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvZW1ibGVtX2NodXJjaC5wbmcnLFxuICAgICAgICAgIHRleHQ6ICdBcmNoYmlzaG9wIFN0ZXBoZW4gTGFuZ3RvbiBtb3VybmVkIHRoZSBjb2xsYXBzZSBvZiBwZWFjZSwgdXJnaW5nIGJvdGggc2lkZXMgYmFjayB0byB0aGUgcnVsZSBvZiBsYXcuJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGZhY3Rpb246ICdUaGUgRW5nbGlzaCBDcm93bicsXG4gICAgICAgICAgaWNvbjogJ2Fzc2V0cy9zcHJpdGVzL2VtYmxlbV9jcm93bi5wbmcnLFxuICAgICAgICAgIHRleHQ6ICdCeSBjbGluZ2luZyB0byB1bmNoZWNrZWQgYXV0aG9yaXR5LCB0aGUgbW9uYXJjaCBzcGFya2VkIGEgYml0dGVyIGNpdmlsIHdhciB0aGF0IGRldmFzdGF0ZWQgdGhlIHNoaXJlcy4nLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICAgIGhpc3RvcnlOb3RlOiAnSGlzdG9yaWNhbCBMZXNzb246IFdpdGhvdXQgZW5mb3JjZWFibGUgbGltaXRzIG9uIHJveWFsIHBvd2VyLCBkaXN0cnVzdCBiZXR3ZWVuIGNyb3duIGFuZCBzdWJqZWN0cyBlcnVwdGVkIGludG8gY2l2aWwgd2FyIGluIDEyMTUuJyxcbiAgICB9O1xuICB9XG5cbiAgaWYgKG91dGNvbWUgPT09ICdkZWZlbnNlX2NvbGxhcHNlJykge1xuICAgIHJldHVybiB7XG4gICAgICBraWNrZXI6ICdOZWdvdGlhdGlvbnMgRmFpbGVkIFx1MjAyMiAxMjE1JyxcbiAgICAgIHRpdGxlOiAnUmVhbG0gRGVmZW5zZSBDb2xsYXBzZXMnLFxuICAgICAgc3VidGl0bGU6ICdXaXRoIHRoZSByb3lhbCB0cmVhc3VyeSBzdHJpcHBlZCBiYXJlLCBFbmdsYW5kXHUyMDE5cyBjYXN0bGVzIGFuZCBjb2FzdCBzdG9vZCB1bmRlZmVuZGVkLicsXG4gICAgICBlbnRyaWVzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBmYWN0aW9uOiAnVGhlIEJhcm9ucycsXG4gICAgICAgICAgaWNvbjogJ2Fzc2V0cy9zcHJpdGVzL2VtYmxlbV9iYXJvbnMucG5nJyxcbiAgICAgICAgICB0ZXh0OiAnVGhvdWdoIHRoZSBiYXJvbnMgd29uIHN3ZWVwaW5nIGNvbmNlc3Npb25zLCByaXZhbCBsb3JkcyBzb29uIHF1YXJyZWxlZCBvdmVyIHVuZGVmZW5kZWQgYm9yZGVybGFuZHMuJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGZhY3Rpb246ICdNZXJjaGFudHMgJiBUb3duc2ZvbGsnLFxuICAgICAgICAgIGljb246ICdhc3NldHMvc3ByaXRlcy9lbWJsZW1fbWVyY2hhbnRzLnBuZycsXG4gICAgICAgICAgdGV4dDogJ1dpdGhvdXQgcm95YWwgcGF0cm9scyBvbiB0aGUgcm9hZHMgYW5kIHNlYXMsIGJhbmRpdHMgYW5kIHJhaWRlcnMgZGlzcnVwdGVkIGZhaXJzIGFjcm9zcyB0aGUga2luZ2RvbS4nLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgZmFjdGlvbjogJ1RoZSBDaHVyY2gnLFxuICAgICAgICAgIGljb246ICdhc3NldHMvc3ByaXRlcy9lbWJsZW1fY2h1cmNoLnBuZycsXG4gICAgICAgICAgdGV4dDogJ01vbmFzdGVyaWVzIHNoZWx0ZXJlZCBkaXNwbGFjZWQgdmlsbGFnZXJzIGFzIHRoZSBDcm93biBsYWNrZWQgdGhlIGZ1bmRzIHRvIHVwaG9sZCBvcmRlci4nLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgZmFjdGlvbjogJ1RoZSBFbmdsaXNoIENyb3duJyxcbiAgICAgICAgICBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvZW1ibGVtX2Nyb3duLnBuZycsXG4gICAgICAgICAgdGV4dDogJ1N0cmlwcGVkIG9mIGFsbCBsYXdmdWwgcmV2ZW51ZSwgdGhlIG1vbmFyY2h5IGNvdWxkIG5laXRoZXIgcGF5IGdhcnJpc29ucyBub3IgZW5mb3JjZSB0aGUgdmVyeSBDaGFydGVyIGl0IHNpZ25lZC4nLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICAgIGhpc3RvcnlOb3RlOiAnSGlzdG9yaWNhbCBMZXNzb246IENvbnN0aXR1dGlvbmFsIGdvdmVybm1lbnQgcmVxdWlyZXMgYmFsYW5jZVx1MjAxNGxpbWl0aW5nIGFyYml0cmFyeSB0YXhhdGlvbiB3aGlsZSBwcmVzZXJ2aW5nIGxhd2Z1bCByZXZlbnVlIHRvIGRlZmVuZCB0aGUgcmVhbG0uJyxcbiAgICB9O1xuICB9XG5cbiAgLy8gVmljdG9yeSBFcGlsb2d1ZSFcbiAgY29uc3QgYXZnQXBwcm92YWwgPSBNYXRoLnJvdW5kKChtZXRlcnMuYmFyb25zICsgbWV0ZXJzLm1lcmNoYW50cyArIG1ldGVycy5jaHVyY2gpIC8gMyk7XG4gIGNvbnN0IGhhc0NvdW5jaWwgPSBzZWFsZWRBcnRpY2xlcy5zb21lKGEgPT4gYS50YWcgPT09ICdjb3VuY2lsXzI1JyB8fCBhLnRhZyA9PT0gJ2pvaW50X2NvdW5jaWwnKTtcbiAgY29uc3QgaGFzVHJpYWwgPSBzZWFsZWRBcnRpY2xlcy5zb21lKGEgPT4gYS50YWcgPT09ICd0cmlhbF9wZWVycycgfHwgYS50YWcgPT09ICdmaXhlZF9jb3VydHMnKTtcbiAgY29uc3QgaGFzVGF4Q29uc2VudCA9IHNlYWxlZEFydGljbGVzLnNvbWUoYSA9PiBhLnRhZyA9PT0gJ3RheF9jb25zZW50JyB8fCBhLnRhZyA9PT0gJ3RheF9jb21wcm9taXNlJyk7XG5cbiAgbGV0IHRpdGxlID0gJ1RoZSBFbmR1cmluZyBHcmVhdCBDaGFydGVyJztcbiAgbGV0IHN1YnRpdGxlID0gJ0FsbCBzZXZlbiBhcnRpY2xlcyBhcmUgc2VhbGVkIGluIGNyaW1zb24gd2F4LiBUaGUgUnVsZSBvZiBMYXcgdGFrZXMgcm9vdCBhdCBSdW5ueW1lZGUuJztcbiAgaWYgKGF2Z0FwcHJvdmFsIDwgNDUgfHwgbWV0ZXJzLmF1dGhvcml0eSA+IDc4KSB7XG4gICAgdGl0bGUgPSAnQSBGcmFnaWxlIFBlYWNlIGF0IFJ1bm55bWVkZSc7XG4gICAgc3VidGl0bGUgPSAnVGhlIENoYXJ0ZXIgaXMgc2VhbGVkLCB0aG91Z2ggbGluZ2VyaW5nIHRlbnNpb25zIHdpbGwgdGVzdCB0aGUgcmVhbG0gaW4gdGhlIHllYXJzIGFoZWFkLic7XG4gIH0gZWxzZSBpZiAoYXZnQXBwcm92YWwgPj0gNjIgJiYgbWV0ZXJzLmF1dGhvcml0eSA8PSA1NSAmJiBtZXRlcnMuZGVmZW5zZSA+PSA0MCkge1xuICAgIHRpdGxlID0gJ1RyaXVtcGggb2YgdGhlIFJ1bGUgb2YgTGF3JztcbiAgICBzdWJ0aXRsZSA9ICdBIG1hc3Rlcndvcmsgb2YgbWVkaWV2YWwgZGlwbG9tYWN5XHUyMDE0YmFsYW5jaW5nIGxpYmVydHksIGp1c3RpY2UsIGFuZCBhIHJlc2lsaWVudCByZWFsbSEnO1xuICB9XG5cbiAgY29uc3QgYmFyb25zVGV4dCA9IG1ldGVycy5iYXJvbnMgPj0gNjBcbiAgICA/IGBUcml1bXBoYW50IGFuZCByZWFzc3VyZWQke2hhc0NvdW5jaWwgPyAnIGJ5IHRoZSBFbmZvcmNlbWVudCBDb3VuY2lsJyA6ICcnfSwgdGhlIGJhcm9ucyBzaGVhdGhlZCB0aGVpciBzd29yZHMgYW5kIHN3b3JlIHJlbmV3ZWQgZmVhbHR5IHVuZGVyIHRoZSBsYXcuYFxuICAgIDogbWV0ZXJzLmJhcm9ucyA+PSAzNVxuICAgID8gJ1RoZSBiYXJvbnMgYWNjZXB0ZWQgdGhlIHNlYWxlZCBwYXJjaG1lbnQgd2l0aCB3YXRjaGZ1bCBleWVzLCByZWFkeSB0byBob2xkIHJveWFsIHNoZXJpZmZzIHRvIGV2ZXJ5IHdyaXR0ZW4gcHJvbWlzZS4nXG4gICAgOiAnR3J1bWJsaW5nIG92ZXIgbGluZ2VyaW5nIHJveWFsIHByaXZpbGVnZXMsIHRoZSBiYXJvbnMgcmV0dXJuZWQgdG8gdGhlaXIgZXN0YXRlc1x1MjAxNGJvdW5kIHRvIHBlYWNlIGZvciBub3csIHlldCByZXN0bGVzcy4nO1xuXG4gIGNvbnN0IG1lcmNoYW50c1RleHQgPSBtZXRlcnMubWVyY2hhbnRzID49IDYwXG4gICAgPyAnTG9uZG9uXHUyMDE5cyBndWlsZHMgZmxvdXJpc2hlZCB1bmRlciBmYWlyIHdlaWdodHMsIHNhZmUgcml2ZXIgcGFzc2FnZSwgYW5kIHByZWRpY3RhYmxlIHRvbGxzLCBicmluZ2luZyBwcm9zcGVyaXR5IHRvIHRoZSB0b3ducy4nXG4gICAgOiBtZXRlcnMubWVyY2hhbnRzID49IDM1XG4gICAgPyAnVG93bnNmb2xrIHdlbGNvbWVkIGNhbG1lciBtYXJrZXRzIGFuZCBjbGVhcmVyIHJ1bGVzLCBncmFkdWFsbHkgcmVidWlsZGluZyB0cmFkZSBhbG9uZyB0aGUgVGhhbWVzLidcbiAgICA6ICdNZXJjaGFudHMgY2hhZmVkIHVuZGVyIHJlbWFpbmluZyB0YXJpZmZzLCBwZXRpdGlvbmluZyBmdXR1cmUgY291bmNpbHMgZm9yIGJyb2FkZXIgY29tbWVyY2lhbCBmcmVlZG9tcy4nO1xuXG4gIGNvbnN0IGNodXJjaFRleHQgPSBtZXRlcnMuY2h1cmNoID49IDYwXG4gICAgPyAnQ2F0aGVkcmFscyByYW5nIHRoZWlyIGJlbGxzIGFjcm9zcyBFbmdsYW5kIGFzIHRoZSBDaHVyY2ggcHJlc2VydmVkIGl0cyBsaWJlcnRpZXMgYW5kIGNoYW1waW9uZWQgY29waWVzIG9mIHRoZSBDaGFydGVyIGluIGV2ZXJ5IHNoaXJlLidcbiAgICA6IG1ldGVycy5jaHVyY2ggPj0gMzVcbiAgICA/ICdUaGUgQXJjaGJpc2hvcCBvZiBDYW50ZXJidXJ5IGVuZG9yc2VkIHRoZSBzZXR0bGVtZW50LCBzYWZlZ3VhcmRpbmcgc2FjcmVkIGN1c3RvbXMgYW5kIG1lZGlhdGluZyBsb2NhbCBkaXNwdXRlcy4nXG4gICAgOiAnQ2xlcmd5IHJlbWFpbmVkIHdhcnkgb2YgQ3Jvd24gaW5mbHVlbmNlIG92ZXIgY2h1cmNoIGVzdGF0ZXMsIHlldCBob25vcmVkIHRoZSBwZWFjZSBmb3JnZWQgb24gdGhlIG1lYWRvdy4nO1xuXG4gIGNvbnN0IGNyb3duVGV4dCA9IG1ldGVycy5kZWZlbnNlID49IDQ1ICYmIG1ldGVycy5hdXRob3JpdHkgPD0gNjVcbiAgICA/ICdUaG91Z2ggYm91bmQgYmVuZWF0aCB0aGUgbGF3IGZvciB0aGUgZmlyc3QgdGltZSwgdGhlIENyb3duIHJldGFpbmVkIHN0ZWFkeSBsYXdmdWwgcmV2ZW51ZSB0byBndWFyZCBjYXN0bGVzIGFuZCBrZWVwIHRoZSBLaW5nXHUyMDE5cyBQZWFjZS4nXG4gICAgOiBtZXRlcnMuZGVmZW5zZSA8IDMwXG4gICAgPyAnVGhlIG1vbmFyY2hcdTIwMTlzIGF1dGhvcml0eSB3YXMgZmlybWx5IGNoZWNrZWQsIHRob3VnaCB0aWdodCByb3lhbCBjb2ZmZXJzIGZvcmNlZCBjYXJlZnVsIGJ1ZGdldGluZyBhY3Jvc3MgZnJvbnRpZXIgZ2Fycmlzb25zLidcbiAgICA6ICdUaGUgQ3Jvd24gcHJlc2VydmVkIGZvcm1pZGFibGUgZXhlY3V0aXZlIHBvd2VyLCBidXQgdGhlIHNlYWxlZCBhcnRpY2xlcyBzZXQgYSBsYXN0aW5nIHByZWNlZGVudCB0aGF0IGV2ZW4gYSBraW5nIGlzIG5vdCBhYm92ZSB0aGUgbGF3Lic7XG5cbiAgY29uc3QgcGlsbGFyczogc3RyaW5nW10gPSBbXTtcbiAgaWYgKGhhc1RheENvbnNlbnQpIHBpbGxhcnMucHVzaCgndGF4YXRpb24gYnkgY29uc2VudCcpO1xuICBpZiAoaGFzVHJpYWwpIHBpbGxhcnMucHVzaCgnZHVlIHByb2Nlc3MgYW5kIHRyaWFsIGJ5IHBlZXJzJyk7XG4gIGlmIChoYXNDb3VuY2lsKSBwaWxsYXJzLnB1c2goJ2VuZm9yY2VhYmxlIGFjY291bnRhYmlsaXR5Jyk7XG4gIGNvbnN0IHBpbGxhclN0ciA9IHBpbGxhcnMubGVuZ3RoID4gMCA/IHBpbGxhcnMuam9pbignLCAnKSA6ICd3cml0dGVuIGxlZ2FsIGxpbWl0cyc7XG5cbiAgcmV0dXJuIHtcbiAgICBraWNrZXI6ICdHcmVhdCBDaGFydGVyIFNlYWxlZCBcdTIwMjIgSnVuZSAxNSwgMTIxNScsXG4gICAgdGl0bGUsXG4gICAgc3VidGl0bGUsXG4gICAgZW50cmllczogW1xuICAgICAgeyBmYWN0aW9uOiAnVGhlIEJhcm9ucycsIGljb246ICdhc3NldHMvc3ByaXRlcy9lbWJsZW1fYmFyb25zLnBuZycsIHRleHQ6IGJhcm9uc1RleHQgfSxcbiAgICAgIHsgZmFjdGlvbjogJ01lcmNoYW50cyAmIFRvd25zZm9saycsIGljb246ICdhc3NldHMvc3ByaXRlcy9lbWJsZW1fbWVyY2hhbnRzLnBuZycsIHRleHQ6IG1lcmNoYW50c1RleHQgfSxcbiAgICAgIHsgZmFjdGlvbjogJ1RoZSBDaHVyY2gnLCBpY29uOiAnYXNzZXRzL3Nwcml0ZXMvZW1ibGVtX2NodXJjaC5wbmcnLCB0ZXh0OiBjaHVyY2hUZXh0IH0sXG4gICAgICB7IGZhY3Rpb246ICdDcm93biAmIFJlYWxtJywgaWNvbjogJ2Fzc2V0cy9zcHJpdGVzL2VtYmxlbV9jcm93bi5wbmcnLCB0ZXh0OiBjcm93blRleHQgfSxcbiAgICBdLFxuICAgIGhpc3RvcnlOb3RlOiBgSGlzdG9yaWNhbCBMZWdhY3kgKE1hZ25hIENhcnRhLCAxMjE1KTogWW91ciBzZWFsZWQgY2hhcnRlciBlc3RhYmxpc2hlZCAke3BpbGxhclN0cn1cdTIwMTRmb3VuZGF0aW9uYWwgcHJpbmNpcGxlcyBvZiB0aGUgUnVsZSBvZiBMYXcgYW5kIGNvbnN0aXR1dGlvbmFsIGxpbWl0cyBvbiBnb3Zlcm5tZW50IHBvd2VyLmAsXG4gIH07XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQge1xuICBORUdPVElBVElPTl9ST1VORFMsXG4gIGNyZWF0ZUZhY3Rpb25DcmlzaXMsXG4gIGNyZWF0ZU1pZHBvaW50Q3Jpc2lzLFxufSBmcm9tICcuL2RhdGEvY2hhcnRlckRhdGEnO1xuaW1wb3J0IHtcbiAgQ3Jpc2lzRXZlbnQsXG4gIEZhY3Rpb25LZXksXG4gIEdhbWVTdGF0ZSxcbiAgTWV0ZXJEZWx0YSxcbiAgTWV0ZXJzLFxuICBOZWdvdGlhdGlvblJvdW5kLFxuICBTZWFsZWRBcnRpY2xlLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBHYW1lRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc3RhdGU6IEdhbWVTdGF0ZSkgPT4gdm9pZDtcbiAgY2xhdXNlU2VhbGVkOiAoYXJ0aWNsZTogU2VhbGVkQXJ0aWNsZSwgY2xvdXRHYWluOiBudW1iZXIpID0+IHZvaWQ7XG4gIGNyaXNpc1N0YXJ0ZWQ6IChjcmlzaXM6IENyaXNpc0V2ZW50KSA9PiB2b2lkO1xuICBjcmlzaXNSZXNvbHZlZDogKHVzZWRDbG91dDogbnVtYmVyKSA9PiB2b2lkO1xuICBnYW1lRW5kZWQ6IChzdGF0ZTogR2FtZVN0YXRlKSA9PiB2b2lkO1xuICB0b2FzdDogKG1lc3NhZ2U6IHN0cmluZykgPT4gdm9pZDtcbn1cblxuY29uc3QgQkVTVF9TQ09SRV9LRVkgPSAnc2VhbHNfb2ZfcnVubnltZWRlX2Jlc3Rfc2NvcmVfdjEnO1xuXG5mdW5jdGlvbiBjbGFtcE1ldGVyKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQodikpKTtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVDb250cm9sbGVyIGV4dGVuZHMgRXZlbnRFbWl0dGVyPEdhbWVFdmVudHM+IHtcbiAgcHVibGljIHN0YXRlOiBHYW1lU3RhdGU7XG4gIHByaXZhdGUgdHJpZ2dlcmVkTWlkQ3Jpc2VzID0gbmV3IFNldDxudW1iZXI+KCk7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnN0YXRlID0gdGhpcy5jcmVhdGVJbml0aWFsU3RhdGUoMCk7XG4gICAgdGhpcy5oeWRyYXRlQmVzdFNjb3JlKCk7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIGh5ZHJhdGVCZXN0U2NvcmUoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNhdmVkID0gYXdhaXQgbG9hZFN0YXRlPG51bWJlcj4oQkVTVF9TQ09SRV9LRVksIDApO1xuICAgICAgaWYgKHR5cGVvZiBzYXZlZCA9PT0gJ251bWJlcicgJiYgc2F2ZWQgPiB0aGlzLnN0YXRlLmJlc3RTY29yZSkge1xuICAgICAgICB0aGlzLnN0YXRlLmJlc3RTY29yZSA9IHNhdmVkO1xuICAgICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIHN0b3JhZ2UgZXJyb3JzXG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUoYmVzdFNjb3JlOiBudW1iZXIpOiBHYW1lU3RhdGUge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICBvdXRjb21lOiAnbm9uZScsXG4gICAgICByb3VuZEluZGV4OiAwLFxuICAgICAgdG90YWxSb3VuZHM6IE5FR09USUFUSU9OX1JPVU5EUy5sZW5ndGgsXG4gICAgICBtZXRlcnM6IHtcbiAgICAgICAgYmFyb25zOiA0OCxcbiAgICAgICAgbWVyY2hhbnRzOiA1MixcbiAgICAgICAgY2h1cmNoOiA1MixcbiAgICAgICAgYXV0aG9yaXR5OiA2NixcbiAgICAgICAgZGVmZW5zZTogNTYsXG4gICAgICB9LFxuICAgICAgY2xvdXQ6IDIsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGJlc3RTY29yZSxcbiAgICAgIGxpdmVzOiAxLFxuICAgICAgY3Jpc2VzUmVzb2x2ZWQ6IDAsXG4gICAgICBzZWFsZWRBcnRpY2xlczogW10sXG4gICAgICBhY3RpdmVDcmlzaXM6IG51bGwsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgcm9sZTogJ1JveWFsIENsZXJrIGF0IFJ1bm55bWVkZScsXG4gICAgICAgIGNsYXVzZXNTZWFsZWQ6IDAsXG4gICAgICAgIGNsb3V0OiAyLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIGdldEN1cnJlbnRSb3VuZCgpOiBOZWdvdGlhdGlvblJvdW5kIHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuc3RhdGUucm91bmRJbmRleCA8IDAgfHwgdGhpcy5zdGF0ZS5yb3VuZEluZGV4ID49IE5FR09USUFUSU9OX1JPVU5EUy5sZW5ndGgpIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICByZXR1cm4gTkVHT1RJQVRJT05fUk9VTkRTW3RoaXMuc3RhdGUucm91bmRJbmRleF07XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIGNvbnN0IGJlc3QgPSB0aGlzLnN0YXRlLmJlc3RTY29yZTtcbiAgICB0aGlzLnRyaWdnZXJlZE1pZENyaXNlcy5jbGVhcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZShiZXN0KTtcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHJlc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhcnRHYW1lKCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Q2xhdXNlKG9wdGlvbkluZGV4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHJvdW5kID0gdGhpcy5nZXRDdXJyZW50Um91bmQoKTtcbiAgICBpZiAoIXJvdW5kKSByZXR1cm47XG4gICAgY29uc3Qgb3B0aW9uID0gcm91bmQub3B0aW9uc1tvcHRpb25JbmRleF07XG4gICAgaWYgKCFvcHRpb24pIHJldHVybjtcblxuICAgIC8vIEFwcGx5IG1ldGVyIGRlbHRhc1xuICAgIHRoaXMuYXBwbHlEZWx0YShvcHRpb24uZWZmZWN0cyk7XG5cbiAgICAvLyBFYXJuIFBvbGl0aWNhbCBDbG91dCBmcm9tIGNvbXByb21pc2UgY2xhdXNlc1xuICAgIGlmIChvcHRpb24uY2xvdXRHYWluID4gMCkge1xuICAgICAgdGhpcy5zdGF0ZS5jbG91dCArPSBvcHRpb24uY2xvdXRHYWluO1xuICAgICAgdGhpcy5zdGF0ZS5wbGF5ZXIuY2xvdXQgPSB0aGlzLnN0YXRlLmNsb3V0O1xuICAgIH1cblxuICAgIC8vIFJlY29yZCBzZWFsZWQgYXJ0aWNsZVxuICAgIGNvbnN0IHNlYWxlZDogU2VhbGVkQXJ0aWNsZSA9IHtcbiAgICAgIHJvdW5kTnVtYmVyOiByb3VuZC5yb3VuZE51bWJlcixcbiAgICAgIGFydGljbGVOdW1lcmFsOiByb3VuZC5hcnRpY2xlTnVtZXJhbCxcbiAgICAgIGNsYXVzZUlkOiBvcHRpb24uaWQsXG4gICAgICBjbGF1c2VUaXRsZTogb3B0aW9uLnRpdGxlLFxuICAgICAgc3RhbmNlOiBvcHRpb24uc3RhbmNlLFxuICAgICAgdGFnOiBvcHRpb24udGFnLFxuICAgIH07XG4gICAgdGhpcy5zdGF0ZS5zZWFsZWRBcnRpY2xlcy5wdXNoKHNlYWxlZCk7XG4gICAgdGhpcy5zdGF0ZS5wbGF5ZXIuY2xhdXNlc1NlYWxlZCA9IHRoaXMuc3RhdGUuc2VhbGVkQXJ0aWNsZXMubGVuZ3RoO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgPSB0aGlzLmNvbXB1dGVTY29yZSgpO1xuXG4gICAgdGhpcy5lbWl0KCdjbGF1c2VTZWFsZWQnLCBzZWFsZWQsIG9wdGlvbi5jbG91dEdhaW4pO1xuICAgIGlmIChvcHRpb24uY2xvdXRHYWluID4gMCkge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBBcnRpY2xlICR7cm91bmQuYXJ0aWNsZU51bWVyYWx9IFNlYWxlZCEgKyR7b3B0aW9uLmNsb3V0R2Fpbn0gUG9saXRpY2FsIENsb3V0IGVhcm5lZC5gKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbWl0KCd0b2FzdCcsIGBBcnRpY2xlICR7cm91bmQuYXJ0aWNsZU51bWVyYWx9IFNlYWxlZCBpbiBDcmltc29uIFdheCFgKTtcbiAgICB9XG5cbiAgICAvLyBDaGVjayBpbW1lZGlhdGUgY3JpdGljYWwgbG9zc2VzXG4gICAgaWYgKHRoaXMuY2hlY2tMb3NzQ29uZGl0aW9ucygpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSByb3VuZCBpbmRleFxuICAgIHRoaXMuc3RhdGUucm91bmRJbmRleCArPSAxO1xuXG4gICAgLy8gQ2hlY2sgZmFjdGlvbiB3YWxrb3V0IGNyaXNpcyAoYW55IGZhY3Rpb24gPT0gMClcbiAgICBjb25zdCB6ZXJvRmFjdGlvbiA9IHRoaXMuZmluZENvbGxhcHNlZEZhY3Rpb24oKTtcbiAgICBpZiAoemVyb0ZhY3Rpb24pIHtcbiAgICAgIHRoaXMudHJpZ2dlckNyaXNpcyhjcmVhdGVGYWN0aW9uQ3Jpc2lzKHplcm9GYWN0aW9uKSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgdmljdG9yeSBpZiBhbGwgNyBhcnRpY2xlcyBhcmUgc2VhbGVkXG4gICAgaWYgKHRoaXMuc3RhdGUucm91bmRJbmRleCA+PSB0aGlzLnN0YXRlLnRvdGFsUm91bmRzKSB7XG4gICAgICB0aGlzLmZpbmlzaFZpY3RvcnkoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBTY3JpcHRlZCBtaWQtY2hhcnRlciBSdW5ueW1lZGUgQ3Jpc2lzIFN1bW1pdCBhZnRlciByb3VuZCAzIG9yIDUgd2hlbiB0ZW5zaW9uIGlzIGhpZ2hcbiAgICBpZiAoXG4gICAgICAocm91bmQucm91bmROdW1iZXIgPT09IDMgJiYgIXRoaXMudHJpZ2dlcmVkTWlkQ3Jpc2VzLmhhcygzKSkgfHxcbiAgICAgIChyb3VuZC5yb3VuZE51bWJlciA9PT0gNSAmJiAhdGhpcy50cmlnZ2VyZWRNaWRDcmlzZXMuaGFzKDUpICYmICh0aGlzLnN0YXRlLm1ldGVycy5hdXRob3JpdHkgPj0gNzAgfHwgdGhpcy5taW5GYWN0aW9uKCkgPD0gMzUpKVxuICAgICkge1xuICAgICAgdGhpcy50cmlnZ2VyZWRNaWRDcmlzZXMuYWRkKHJvdW5kLnJvdW5kTnVtYmVyKTtcbiAgICAgIHRoaXMudHJpZ2dlckNyaXNpcyhjcmVhdGVNaWRwb2ludENyaXNpcyhyb3VuZC5yb3VuZE51bWJlcikpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUNyaXNpcyhjaG9pY2VJbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAnY3Jpc2lzJyB8fCAhdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMpIHJldHVybjtcbiAgICBjb25zdCBjaG9pY2UgPSB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcy5jaG9pY2VzW2Nob2ljZUluZGV4XTtcbiAgICBpZiAoIWNob2ljZSkgcmV0dXJuO1xuICAgIGlmIChjaG9pY2UuY2xvdXRDb3N0ID4gdGhpcy5zdGF0ZS5jbG91dCkgcmV0dXJuO1xuXG4gICAgdGhpcy5zdGF0ZS5jbG91dCAtPSBjaG9pY2UuY2xvdXRDb3N0O1xuICAgIHRoaXMuc3RhdGUucGxheWVyLmNsb3V0ID0gdGhpcy5zdGF0ZS5jbG91dDtcbiAgICB0aGlzLmFwcGx5RGVsdGEoY2hvaWNlLmVmZmVjdHMpO1xuICAgIHRoaXMuc3RhdGUuY3Jpc2VzUmVzb2x2ZWQgKz0gMTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcyA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IHRoaXMuY29tcHV0ZVNjb3JlKCk7XG5cbiAgICB0aGlzLmVtaXQoJ2NyaXNpc1Jlc29sdmVkJywgY2hvaWNlLmNsb3V0Q29zdCk7XG4gICAgdGhpcy5lbWl0KFxuICAgICAgJ3RvYXN0JyxcbiAgICAgIGNob2ljZS5jbG91dENvc3QgPiAwXG4gICAgICAgID8gYENyaXNpcyBkZS1lc2NhbGF0ZWQgd2l0aCAke2Nob2ljZS5jbG91dENvc3R9IFBvbGl0aWNhbCBDbG91dCFgXG4gICAgICAgIDogJ0NyaXNpcyBTdW1taXQgY29uY2x1ZGVkLidcbiAgICApO1xuXG4gICAgaWYgKHRoaXMuY2hlY2tMb3NzQ29uZGl0aW9ucygpKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gRW5zdXJlIG5vIGZhY3Rpb24gcmVtYWlucyBzdHVjayBhdCAwIGFmdGVyIGRlLWVzY2FsYXRpb25cbiAgICAoWydiYXJvbnMnLCAnbWVyY2hhbnRzJywgJ2NodXJjaCddIGFzIEZhY3Rpb25LZXlbXSkuZm9yRWFjaChmID0+IHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLm1ldGVyc1tmXSA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3RhdGUubWV0ZXJzW2ZdID0gMTA7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBJZiBhbGwgNyBhcnRpY2xlcyB3ZXJlIGFscmVhZHkgc2VhbGVkIGJlZm9yZSB0aGUgd2Fsa291dCBjcmlzaXMsIGZpbmlzaCB3aXRoIHZpY3RvcnlcbiAgICBpZiAodGhpcy5zdGF0ZS5yb3VuZEluZGV4ID49IHRoaXMuc3RhdGUudG90YWxSb3VuZHMpIHtcbiAgICAgIHRoaXMuZmluaXNoVmljdG9yeSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5RGVsdGEoZGVsdGE6IE1ldGVyRGVsdGEpOiB2b2lkIHtcbiAgICBjb25zdCBtOiBNZXRlcnMgPSB0aGlzLnN0YXRlLm1ldGVycztcbiAgICBpZiAoZGVsdGEuYmFyb25zKSBtLmJhcm9ucyA9IGNsYW1wTWV0ZXIobS5iYXJvbnMgKyBkZWx0YS5iYXJvbnMpO1xuICAgIGlmIChkZWx0YS5tZXJjaGFudHMpIG0ubWVyY2hhbnRzID0gY2xhbXBNZXRlcihtLm1lcmNoYW50cyArIGRlbHRhLm1lcmNoYW50cyk7XG4gICAgaWYgKGRlbHRhLmNodXJjaCkgbS5jaHVyY2ggPSBjbGFtcE1ldGVyKG0uY2h1cmNoICsgZGVsdGEuY2h1cmNoKTtcbiAgICBpZiAoZGVsdGEuYXV0aG9yaXR5KSBtLmF1dGhvcml0eSA9IGNsYW1wTWV0ZXIobS5hdXRob3JpdHkgKyBkZWx0YS5hdXRob3JpdHkpO1xuICAgIGlmIChkZWx0YS5kZWZlbnNlKSBtLmRlZmVuc2UgPSBjbGFtcE1ldGVyKG0uZGVmZW5zZSArIGRlbHRhLmRlZmVuc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kQ29sbGFwc2VkRmFjdGlvbigpOiBGYWN0aW9uS2V5IHwgbnVsbCB7XG4gICAgaWYgKHRoaXMuc3RhdGUubWV0ZXJzLmJhcm9ucyA8PSAwKSByZXR1cm4gJ2Jhcm9ucyc7XG4gICAgaWYgKHRoaXMuc3RhdGUubWV0ZXJzLm1lcmNoYW50cyA8PSAwKSByZXR1cm4gJ21lcmNoYW50cyc7XG4gICAgaWYgKHRoaXMuc3RhdGUubWV0ZXJzLmNodXJjaCA8PSAwKSByZXR1cm4gJ2NodXJjaCc7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwcml2YXRlIG1pbkZhY3Rpb24oKTogbnVtYmVyIHtcbiAgICByZXR1cm4gTWF0aC5taW4odGhpcy5zdGF0ZS5tZXRlcnMuYmFyb25zLCB0aGlzLnN0YXRlLm1ldGVycy5tZXJjaGFudHMsIHRoaXMuc3RhdGUubWV0ZXJzLmNodXJjaCk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJDcmlzaXMoY3Jpc2lzOiBDcmlzaXNFdmVudCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzID0gY3Jpc2lzO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2NyaXNpcyc7XG4gICAgdGhpcy5lbWl0KCdjcmlzaXNTdGFydGVkJywgY3Jpc2lzKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0xvc3NDb25kaXRpb25zKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLm1ldGVycy5hdXRob3JpdHkgPj0gMTAwKSB7XG4gICAgICB0aGlzLnN0YXRlLm91dGNvbWUgPSAnY2l2aWxfd2FyJztcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUubGl2ZXMgPSAwO1xuICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMgPSBudWxsO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSA9IHRoaXMuY29tcHV0ZVNjb3JlKCk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgdGhpcy5lbWl0KCdnYW1lRW5kZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5tZXRlcnMuZGVmZW5zZSA8PSAwKSB7XG4gICAgICB0aGlzLnN0YXRlLm91dGNvbWUgPSAnZGVmZW5zZV9jb2xsYXBzZSc7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLmxpdmVzID0gMDtcbiAgICAgIHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzID0gbnVsbDtcbiAgICAgIHRoaXMuc3RhdGUuc2NvcmUgPSB0aGlzLmNvbXB1dGVTY29yZSgpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHRoaXMuZW1pdCgnZ2FtZUVuZGVkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hWaWN0b3J5KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUub3V0Y29tZSA9ICd2aWN0b3J5JztcbiAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy5zdGF0ZS5saXZlcyA9IDE7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMgPSBudWxsO1xuICAgIHRoaXMuc3RhdGUuc2NvcmUgPSB0aGlzLmNvbXB1dGVTY29yZSgpICsgMzAwO1xuICAgIGlmICh0aGlzLnN0YXRlLnNjb3JlID4gdGhpcy5zdGF0ZS5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuc3RhdGUuYmVzdFNjb3JlID0gdGhpcy5zdGF0ZS5zY29yZTtcbiAgICAgIHNhdmVTdGF0ZShCRVNUX1NDT1JFX0tFWSwgdGhpcy5zdGF0ZS5iZXN0U2NvcmUpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmVtaXQoJ2dhbWVFbmRlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlU2NvcmUoKTogbnVtYmVyIHtcbiAgICBjb25zdCBtID0gdGhpcy5zdGF0ZS5tZXRlcnM7XG4gICAgY29uc3Qgc2VhbGVkQm9udXMgPSB0aGlzLnN0YXRlLnNlYWxlZEFydGljbGVzLmxlbmd0aCAqIDEwMDtcbiAgICBjb25zdCBmYWN0aW9uQXZnID0gTWF0aC5yb3VuZCgobS5iYXJvbnMgKyBtLm1lcmNoYW50cyArIG0uY2h1cmNoKSAvIDMpO1xuICAgIGNvbnN0IGNyb3duQ2hlY2tCb251cyA9IE1hdGgubWF4KDAsIDEwMCAtIG0uYXV0aG9yaXR5KTtcbiAgICBjb25zdCBkZWZlbnNlQm9udXMgPSBtLmRlZmVuc2U7XG4gICAgY29uc3QgY2xvdXRCb251cyA9IHRoaXMuc3RhdGUuY2xvdXQgKiAzNTtcbiAgICByZXR1cm4gc2VhbGVkQm9udXMgKyBmYWN0aW9uQXZnICogMyArIGNyb3duQ2hlY2tCb251cyAqIDIgKyBkZWZlbnNlQm9udXMgKiAyICsgY2xvdXRCb251cztcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFNlYWxlZEFydGljbGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBEdXN0TW90ZSB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgYmFzZUFscGhhOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBQYXZpbGlvblNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBiZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzY3JvbGxHcm91cCE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgY2hhcnRlclNjcm9sbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBzY3JvbGxIZWFkaW5nITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc2Nyb2xsU3ViaGVhZGluZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHF1aWxsU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNhbmRsZUxlZnQhOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBwcml2YXRlIGNhbmRsZVJpZ2h0ITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgcHJpdmF0ZSBjcmlzaXNUaW50ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBzZWFsU2xvdHM6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmNbXSA9IFtdO1xuICBwcml2YXRlIHNlYWxlZFNwcml0ZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXJbXSA9IFtdO1xuICBwcml2YXRlIGR1c3RNb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIGNyaXNpc01vZGUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBvblJlYWR5Q2FsbGJhY2s/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3Iob25SZWFkeT86ICgpID0+IHZvaWQpIHtcbiAgICBzdXBlcih7IGtleTogJ1BhdmlsaW9uU2NlbmUnIH0pO1xuICAgIHRoaXMub25SZWFkeUNhbGxiYWNrID0gb25SZWFkeTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgncGF2aWxpb25fdGFibGUnLCAnYXNzZXRzL2JhY2tncm91bmRzL3BhdmlsaW9uX3RhYmxlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2hhcnRlcl9zY3JvbGwnLCAnYXNzZXRzL3Nwcml0ZXMvY2hhcnRlcl9zY3JvbGwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXhfc2VhbCcsICdhc3NldHMvc3ByaXRlcy93YXhfc2VhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3F1aWxsX2lua3dlbGwnLCAnYXNzZXRzL3Nwcml0ZXMvcXVpbGxfaW5rd2VsbC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLmNyaXNpc01vZGUgPSBmYWxzZTtcbiAgICB0aGlzLnNlYWxTbG90cyA9IFtdO1xuICAgIHRoaXMuc2VhbGVkU3ByaXRlcyA9IFtdO1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG5cbiAgICAvLyAxLiBCYWNrZ3JvdW5kIG9hayBkcmFmdGluZyB0YWJsZVxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncGF2aWxpb25fdGFibGUnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gV2FybSBmbGlja2VyaW5nIGNhbmRsZWxpZ2h0IGdsb3dzIG5lYXIgdXBwZXIgY2FuZGxlc3RpY2tzXG4gICAgdGhpcy5jYW5kbGVMZWZ0ID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDE0MCwgMHhmZmI4NGQsIDAuMTQpLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpLnNldERlcHRoKDEpO1xuICAgIHRoaXMuY2FuZGxlUmlnaHQgPSB0aGlzLmFkZC5jaXJjbGUoMCwgMCwgMTQwLCAweGZmYjg0ZCwgMC4xNCkuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERCkuc2V0RGVwdGgoMSk7XG5cbiAgICAvLyAzLiBDZW50cmFsIFJveWFsIENoYXJ0ZXIgU2Nyb2xsIGNvbnRhaW5lclxuICAgIHRoaXMuc2Nyb2xsR3JvdXAgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMyk7XG4gICAgdGhpcy5jaGFydGVyU2Nyb2xsID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NoYXJ0ZXJfc2Nyb2xsJykuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICB0aGlzLnNjcm9sbEdyb3VwLmFkZCh0aGlzLmNoYXJ0ZXJTY3JvbGwpO1xuXG4gICAgdGhpcy5zY3JvbGxIZWFkaW5nID0gdGhpcy5hZGQudGV4dCgwLCAtMTAwLCAnTUFHTkEgQ0FSVEEgXHUyMDIyIDEyMTUnLCB7XG4gICAgICBmb250RmFtaWx5OiAnTWVkaWV2YWxTaGFycCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxN3B4JyxcbiAgICAgIGNvbG9yOiAnIzRhMjYxNCcsXG4gICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgfSkuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICB0aGlzLnNjcm9sbEdyb3VwLmFkZCh0aGlzLnNjcm9sbEhlYWRpbmcpO1xuXG4gICAgdGhpcy5zY3JvbGxTdWJoZWFkaW5nID0gdGhpcy5hZGQudGV4dCgwLCAtNzksICdTZXZlbiBBcnRpY2xlcyBvZiB0aGUgR3JlYXQgQ2hhcnRlcicsIHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxMi41cHgnLFxuICAgICAgY29sb3I6ICcjNmU0YTJiJyxcbiAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICB9KS5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHRoaXMuc2Nyb2xsR3JvdXAuYWRkKHRoaXMuc2Nyb2xsU3ViaGVhZGluZyk7XG5cbiAgICAvLyA3IGZhaW50IHNlYWwgdGFyZ2V0IG1lZGFsbGlvbnMgYXJyYW5nZWQgY2xlYW5seSBpbiAyIHJvd3MgKDQgdG9wLCAzIGJvdHRvbSlcbiAgICBjb25zdCBzbG90Q29vcmRzID0gdGhpcy5nZXRTZWFsU2xvdENvb3JkcygpO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc2xvdENvb3Jkcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgeyB4LCB5IH0gPSBzbG90Q29vcmRzW2ldO1xuICAgICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCAyNywgMHg4ZjIyMjIsIDAuMDgpO1xuICAgICAgcmluZy5zZXRTdHJva2VTdHlsZSgxLjUsIDB4OWM3NDMyLCAwLjQ1KTtcbiAgICAgIHRoaXMuc2Nyb2xsR3JvdXAuYWRkKHJpbmcpO1xuICAgICAgdGhpcy5zZWFsU2xvdHMucHVzaChyaW5nKTtcblxuICAgICAgY29uc3Qgcm9tYW4gPSBbJ0knLCAnSUknLCAnSUlJJywgJ0lWJywgJ1YnLCAnVkknLCAnVklJJ11baV07XG4gICAgICBjb25zdCBsYmwgPSB0aGlzLmFkZC50ZXh0KHgsIHksIHJvbWFuLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdNZWRpZXZhbFNoYXJwLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGNvbG9yOiAnIzhjNjkzYScsXG4gICAgICB9KS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldEFscGhhKDAuNjUpO1xuICAgICAgdGhpcy5zY3JvbGxHcm91cC5hZGQobGJsKTtcbiAgICB9XG5cbiAgICAvLyA0LiBRdWlsbCAmIElua3dlbGwgcHJvcCBvbiB0aGUgdGFibGUgdG8gdGhlIHJpZ2h0IG9mIHRoZSBjaGFydGVyXG4gICAgdGhpcy5xdWlsbFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdxdWlsbF9pbmt3ZWxsJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCg0KTtcblxuICAgIC8vIDUuIEZsb2F0aW5nIGNhbmRsZWxpdCBkdXN0IG1vdGVzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxODsgaSsrKSB7XG4gICAgICBjb25zdCBtID0gdGhpcy5hZGQuY2lyY2xlKFxuICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDQwLCBNYXRoLm1heCg0MDAsIHRoaXMuc2NhbGUud2lkdGggLSA0MCkpLFxuICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDQwLCBNYXRoLm1heCgzMDAsIHRoaXMuc2NhbGUuaGVpZ2h0IC0gNDApKSxcbiAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuNCwgMy4wKSxcbiAgICAgICAgMHhmZmUyYTgsXG4gICAgICAgIDAuMjJcbiAgICAgICkuc2V0RGVwdGgoNSk7XG4gICAgICB0aGlzLmR1c3RNb3Rlcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlOiBtLFxuICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC02LCA2KSxcbiAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtOSwgLTIpLFxuICAgICAgICBiYXNlQWxwaGE6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjEyLCAwLjM0KSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA2LiBDcmlzaXMgY3JpbXNvbiB2aWduZXR0ZSBvdmVybGF5XG4gICAgdGhpcy5jcmlzaXNUaW50ID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIDEwMCwgMTAwLCAweDdkMGUwZSwgMCkuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCg2KTtcblxuICAgIC8vIEluaXRpYWwgbGF5b3V0ICYgcmVzaXplIGxpc3RlbmVyXG4gICAgdGhpcy5sYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXQoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgICAgdGhpcy5yZXNpemVIYW5kbGVyID0gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5vblJlYWR5Q2FsbGJhY2s/LigpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXRTZWFsU2xvdENvb3JkcygpOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0+IHtcbiAgICByZXR1cm4gW1xuICAgICAgeyB4OiAtMTIwLCB5OiAtMjIgfSxcbiAgICAgIHsgeDogLTQwLCB5OiAtMjIgfSxcbiAgICAgIHsgeDogNDAsIHk6IC0yMiB9LFxuICAgICAgeyB4OiAxMjAsIHk6IC0yMiB9LFxuICAgICAgeyB4OiAtODAsIHk6IDUyIH0sXG4gICAgICB7IHg6IDAsIHk6IDUyIH0sXG4gICAgICB7IHg6IDgwLCB5OiA1MiB9LFxuICAgIF07XG4gIH1cblxuICBwcml2YXRlIGxheW91dCh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5iZyB8fCAhdGhpcy5zY3JvbGxHcm91cCkgcmV0dXJuO1xuXG4gICAgY29uc3QgY3ggPSB3aWR0aCAqIDAuNTtcbiAgICBjb25zdCBjeSA9IGhlaWdodCAqIDAuNTtcblxuICAgIC8vIENvdmVyLXNjYWxlIGJhY2tncm91bmQgdGFibGVcbiAgICBjb25zdCBiZ1NjYWxlID0gTWF0aC5tYXgod2lkdGggLyAyMDQ4LCBoZWlnaHQgLyAxMDI0KTtcbiAgICB0aGlzLmJnLnNldFBvc2l0aW9uKGN4LCBjeSkuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICAvLyBDYW5kbGVsaWdodCBnbG93cyBhbGlnbmVkIHdpdGggdG9wLWxlZnQgJiB0b3AtcmlnaHQgY2FuZGxlc3RpY2tzXG4gICAgdGhpcy5jYW5kbGVMZWZ0LnNldFBvc2l0aW9uKHdpZHRoICogMC4wOCwgaGVpZ2h0ICogMC4xNCk7XG4gICAgdGhpcy5jYW5kbGVSaWdodC5zZXRQb3NpdGlvbih3aWR0aCAqIDAuOTIsIGhlaWdodCAqIDAuMTQpO1xuXG4gICAgLy8gUG9zaXRpb24gdGhlIGNoYXJ0ZXIgc2Nyb2xsIGNsZWFubHkgaW4gdGhlIG9wZW4gYmFuZCBiZXR3ZWVuICNhcnRpY2xlLWJhbm5lciBhbmQgI2NsYXVzZS10cmF5XG4gICAgY29uc3QgaXNTaG9ydCA9IGhlaWdodCA8IDUwMDtcbiAgICBjb25zdCBzY3JvbGxZID0gaXNTaG9ydCA/IGhlaWdodCAqIDAuNDUgOiBoZWlnaHQgKiAwLjQ2O1xuICAgIGNvbnN0IHRhcmdldFNjcm9sbFcgPSBNYXRoLm1pbih3aWR0aCAqIDAuNDAsIGhlaWdodCAqIChpc1Nob3J0ID8gMC40NiA6IDAuNDcpKTtcbiAgICBjb25zdCBzY3JvbGxTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKHRhcmdldFNjcm9sbFcgLyA1MTIsIDAuMzQsIDAuODgpO1xuXG4gICAgdGhpcy5zY3JvbGxHcm91cC5zZXRQb3NpdGlvbihjeCwgc2Nyb2xsWSkuc2V0U2NhbGUoc2Nyb2xsU2NhbGUpO1xuXG4gICAgLy8gUGxhY2UgcXVpbGwgJiBpbmt3ZWxsIGNsZWFubHkgdG8gdGhlIHJpZ2h0IG9mIHRoZSB3b29kZW4gc2Nyb2xsIHJvbGxlclxuICAgIGNvbnN0IHF1aWxsWCA9IGN4ICsgMzI1ICogc2Nyb2xsU2NhbGU7XG4gICAgY29uc3QgcXVpbGxZID0gc2Nyb2xsWSArIDMyICogc2Nyb2xsU2NhbGU7XG4gICAgdGhpcy5xdWlsbFNwcml0ZS5zZXRQb3NpdGlvbihxdWlsbFgsIHF1aWxsWSkuc2V0U2NhbGUoc2Nyb2xsU2NhbGUgKiAwLjYyKTtcbiAgICB0aGlzLnF1aWxsU3ByaXRlLnNldFZpc2libGUod2lkdGggPiA2ODAgJiYgaGVpZ2h0ID4gNDQwKTtcblxuICAgIC8vIENyaXNpcyB0aW50IGNvdmVycyBlbnRpcmUgdmlld3BvcnRcbiAgICB0aGlzLmNyaXNpc1RpbnQuc2V0UG9zaXRpb24oY3gsIGN5KS5zZXRTaXplKHdpZHRoLCBoZWlnaHQpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSwgNTApIC8gMTAwMDtcbiAgICB0aGlzLnN0ZXBWaXN1YWxzKGR0KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwVmlzdWFscyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuXG4gICAgLy8gU3VidGxlIGNhbmRsZWxpZ2h0IGZsaWNrZXJcbiAgICBpZiAodGhpcy5jYW5kbGVMZWZ0ICYmIHRoaXMuY2FuZGxlUmlnaHQpIHtcbiAgICAgIGNvbnN0IGYxID0gMC4xMyArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDUuMikgKiAwLjAyNSArIE1hdGguY29zKHRoaXMuZWxhcHNlZCAqIDExLjcpICogMC4wMTI7XG4gICAgICBjb25zdCBmMiA9IDAuMTMgKyBNYXRoLmNvcyh0aGlzLmVsYXBzZWQgKiA0LjgpICogMC4wMjUgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxMC4zKSAqIDAuMDEyO1xuICAgICAgdGhpcy5jYW5kbGVMZWZ0LnNldEFscGhhKGYxKTtcbiAgICAgIHRoaXMuY2FuZGxlUmlnaHQuc2V0QWxwaGEoZjIpO1xuICAgIH1cblxuICAgIC8vIERyaWZ0IGR1c3QgbW90ZXNcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuZHVzdE1vdGVzKSB7XG4gICAgICBtLnNwcml0ZS54ICs9IG0udnggKiBkdDtcbiAgICAgIG0uc3ByaXRlLnkgKz0gbS52eSAqIGR0O1xuICAgICAgbS5zcHJpdGUuc2V0QWxwaGEobS5iYXNlQWxwaGEgKiAoMC42NSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxLjggKyBtLnBoYXNlKSkpO1xuICAgICAgaWYgKG0uc3ByaXRlLnkgPCAtMTApIHtcbiAgICAgICAgbS5zcHJpdGUueSA9IGggKyAxMDtcbiAgICAgICAgbS5zcHJpdGUueCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMjAsIE1hdGgubWF4KDEwMCwgdyAtIDIwKSk7XG4gICAgICB9XG4gICAgICBpZiAobS5zcHJpdGUueCA8IC0xMCkgbS5zcHJpdGUueCA9IHcgKyAxMDtcbiAgICAgIGlmIChtLnNwcml0ZS54ID4gdyArIDEwKSBtLnNwcml0ZS54ID0gLTEwO1xuICAgIH1cblxuICAgIC8vIENyaXNpcyBjcmltc29uIHB1bHNlXG4gICAgaWYgKHRoaXMuY3Jpc2lzVGludCkge1xuICAgICAgaWYgKHRoaXMuY3Jpc2lzTW9kZSkge1xuICAgICAgICB0aGlzLmNyaXNpc1RpbnQuc2V0QWxwaGEoMC4xNiArIDAuMDggKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA1LjUpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuY3Jpc2lzVGludC5zZXRBbHBoYShNYXRoLm1heCgwLCB0aGlzLmNyaXNpc1RpbnQuYWxwaGEgLSBkdCAqIDAuOCkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjbGVhclNlYWxzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnNlYWxlZFNwcml0ZXMpIHtcbiAgICAgIHMuZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLnNlYWxlZFNwcml0ZXMgPSBbXTtcbiAgICB0aGlzLmNyaXNpc01vZGUgPSBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5UXVpbGxGbG91cmlzaCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucXVpbGxTcHJpdGUpIHJldHVybjtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy5xdWlsbFNwcml0ZSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMucXVpbGxTcHJpdGUsXG4gICAgICBhbmdsZTogeyBmcm9tOiAwLCB0bzogLTEwIH0sXG4gICAgICBkdXJhdGlvbjogMTIwLFxuICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc3RhbXBXYXhTZWFsKGFydGljbGU6IFNlYWxlZEFydGljbGUpOiB2b2lkIHtcbiAgICBjb25zdCBpZHggPSBhcnRpY2xlLnJvdW5kTnVtYmVyIC0gMTtcbiAgICBjb25zdCBjb29yZHMgPSB0aGlzLmdldFNlYWxTbG90Q29vcmRzKClbaWR4XTtcbiAgICBpZiAoIWNvb3JkcyB8fCAhdGhpcy5zY3JvbGxHcm91cCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgc2VhbFdyYXAgPSB0aGlzLmFkZC5jb250YWluZXIoY29vcmRzLngsIGNvb3Jkcy55KTtcbiAgICBjb25zdCB3YXggPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnd2F4X3NlYWwnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldFNjYWxlKDAuMjQpO1xuICAgIGNvbnN0IHJvbWFuID0gdGhpcy5hZGQudGV4dCgwLCAyNiwgYXJ0aWNsZS5hcnRpY2xlTnVtZXJhbCwge1xuICAgICAgZm9udEZhbWlseTogJ01lZGlldmFsU2hhcnAsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICBjb2xvcjogJyNmZGYyZDYnLFxuICAgICAgc3Ryb2tlOiAnIzNhMTEwYScsXG4gICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgfSkuc2V0T3JpZ2luKDAuNSwgMC41KTtcblxuICAgIHNlYWxXcmFwLmFkZChbd2F4LCByb21hbl0pO1xuICAgIHNlYWxXcmFwLnNldFNjYWxlKDIuMSkuc2V0QWxwaGEoMCk7XG4gICAgdGhpcy5zY3JvbGxHcm91cC5hZGQoc2VhbFdyYXApO1xuICAgIHRoaXMuc2VhbGVkU3ByaXRlcy5wdXNoKHNlYWxXcmFwKTtcblxuICAgIC8vIFRhY3RpbGUgc3RhbXAgc2xhbSB0d2VlblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBzZWFsV3JhcCxcbiAgICAgIHNjYWxlOiAxLFxuICAgICAgYWxwaGE6IDEsXG4gICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDExMCwgMC4wMDQpO1xuICAgICAgICB0aGlzLnNwYXduU2VhbFNwYXJrbGVzKGNvb3Jkcy54LCBjb29yZHMueSk7XG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy5wbGF5UXVpbGxGbG91cmlzaCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNlYWxTcGFya2xlcyhsb2NhbFg6IG51bWJlciwgbG9jYWxZOiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDEwOyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZ2xlID0gKE1hdGguUEkgKiAyICogaSkgLyAxMCArIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMC4yLCAwLjIpO1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigyNiwgNTIpO1xuICAgICAgY29uc3QgcCA9IHRoaXMuYWRkLmNpcmNsZShsb2NhbFgsIGxvY2FsWSwgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDIuMiwgNC4yKSwgMHhmM2NlNzQsIDAuOTUpO1xuICAgICAgdGhpcy5zY3JvbGxHcm91cC5hZGQocCk7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBwLFxuICAgICAgICB4OiBsb2NhbFggKyBNYXRoLmNvcyhhbmdsZSkgKiBkaXN0LFxuICAgICAgICB5OiBsb2NhbFkgKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0LFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgc2NhbGU6IDAuMixcbiAgICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBwLmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRDcmlzaXNNb2RlKGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuY3Jpc2lzTW9kZSA9IGFjdGl2ZTtcbiAgICBpZiAoYWN0aXZlKSB7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxODAsIDAuMDA2KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVZpY3RvcnlDZWxlYnJhdGlvbigpOiB2b2lkIHtcbiAgICB0aGlzLmNyaXNpc01vZGUgPSBmYWxzZTtcbiAgICBpZiAoIXRoaXMuc2Nyb2xsR3JvdXApIHJldHVybjtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI0OyBpKyspIHtcbiAgICAgIGNvbnN0IHB4ID0gUGhhc2VyLk1hdGguQmV0d2VlbigtMjAwLCAyMDApO1xuICAgICAgY29uc3QgcHkgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKC0xMjAsIDEyMCk7XG4gICAgICBjb25zdCBwID0gdGhpcy5hZGQuY2lyY2xlKHB4LCBweSwgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDMsIDUuNSksIGkgJSAyID09PSAwID8gMHhmNWQ0N2EgOiAweGQ2NDU0NSwgMC45NSk7XG4gICAgICB0aGlzLnNjcm9sbEdyb3VwLmFkZChwKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHAsXG4gICAgICAgIHk6IHB5IC0gUGhhc2VyLk1hdGguQmV0d2Vlbig0MCwgMTEwKSxcbiAgICAgICAgYWxwaGE6IDAsXG4gICAgICAgIGR1cmF0aW9uOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDY1MCwgMTEwMCksXG4gICAgICAgIGRlbGF5OiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIDM1MCksXG4gICAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gcC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBSdW5ueW1lZGVBdWRpbyB9IGZyb20gJy4vYXVkaW9NYW5hZ2VyJztcbmltcG9ydCB7IGJ1aWxkRXBpbG9ndWVSZXBvcnQgfSBmcm9tICcuL2RhdGEvY2hhcnRlckRhdGEnO1xuaW1wb3J0IHsgR2FtZUNvbnRyb2xsZXIgfSBmcm9tICcuL2dhbWVDb250cm9sbGVyJztcbmltcG9ydCB7IENsYXVzZU9wdGlvbiwgR2FtZVN0YXRlLCBNZXRlckRlbHRhLCBNZXRlcktleSB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBNRVRFUl9MQUJFTFM6IFJlY29yZDxNZXRlcktleSwgc3RyaW5nPiA9IHtcbiAgYmFyb25zOiAnQmFyb25zJyxcbiAgbWVyY2hhbnRzOiAnTWVyY2hhbnRzJyxcbiAgY2h1cmNoOiAnQ2h1cmNoJyxcbiAgYXV0aG9yaXR5OiAnQ3Jvd24gUG93ZXInLFxuICBkZWZlbnNlOiAnRGVmZW5zZScsXG59O1xuXG5leHBvcnQgY2xhc3MgVUlNYW5hZ2VyIHtcbiAgcHJpdmF0ZSBjb250cm9sbGVyOiBHYW1lQ29udHJvbGxlcjtcbiAgcHJpdmF0ZSBhdWRpbzogUnVubnltZWRlQXVkaW87XG5cbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBhcnRpY2xlQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FydGljbGUtYmFubmVyJykhO1xuICBwcml2YXRlIGFydGljbGVUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhcnRpY2xlLXRpdGxlJykhO1xuICBwcml2YXRlIGFydGljbGVQcm9tcHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXJ0aWNsZS1wcm9tcHQnKSE7XG4gIHByaXZhdGUgY2xhdXNlVHJheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjbGF1c2UtdHJheScpITtcbiAgcHJpdmF0ZSBodWRSb3VuZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtcm91bmQnKSE7XG4gIHByaXZhdGUgaHVkQ2xvdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNsb3V0JykhO1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgY3Jpc2lzT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBjcmlzaXNLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLWtpY2tlcicpITtcbiAgcHJpdmF0ZSBjcmlzaXNUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtdGl0bGUnKSE7XG4gIHByaXZhdGUgY3Jpc2lzRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtZGVzYycpITtcbiAgcHJpdmF0ZSBjcmlzaXNDbG91dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtY2xvdXQnKSE7XG4gIHByaXZhdGUgY3Jpc2lzQ2hvaWNlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtY2hvaWNlcycpITtcblxuICBwcml2YXRlIGVwaWxvZ3VlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlcGlsb2d1ZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGVwaWxvZ3VlS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VwaWxvZ3VlLWtpY2tlcicpITtcbiAgcHJpdmF0ZSBlcGlsb2d1ZVRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VwaWxvZ3VlLXRpdGxlJykhO1xuICBwcml2YXRlIGVwaWxvZ3VlU3VidGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXBpbG9ndWUtc3VidGl0bGUnKSE7XG4gIHByaXZhdGUgZXBpbG9ndWVHcmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VwaWxvZ3VlLWdyaWQnKSE7XG4gIHByaXZhdGUgZXBpbG9ndWVIaXN0b3J5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VwaWxvZ3VlLWhpc3RvcnknKSE7XG4gIHByaXZhdGUgZXBpbG9ndWVTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlcGlsb2d1ZS1zY29yZScpITtcbiAgcHJpdmF0ZSBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB0b2FzdEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b2FzdC1iYW5uZXInKSE7XG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgc2VsZWN0ZWRDYXJkSW5kZXg6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNjZW5lUmVhZHkgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3Rvcihjb250cm9sbGVyOiBHYW1lQ29udHJvbGxlciwgYXVkaW86IFJ1bm55bWVkZUF1ZGlvKSB7XG4gICAgdGhpcy5jb250cm9sbGVyID0gY29udHJvbGxlcjtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zeW5jTXV0ZUJ1dHRvbigpO1xuICB9XG5cbiAgcHVibGljIHNldFNjZW5lUmVhZHkoKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZVJlYWR5ID0gdHJ1ZTtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdFbnRlciB0aGUgUGF2aWxpb24nO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuc2NlbmVSZWFkeSkgcmV0dXJuO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXJjaG1lbnQnLCAwLjc1KTtcbiAgICAgIHRoaXMuY29udHJvbGxlci5zdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmVzdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGFyY2htZW50JywgMC43NSk7XG4gICAgICB0aGlzLmNvbnRyb2xsZXIucmVzdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5zeW5jTXV0ZUJ1dHRvbigpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZXY6IEtleWJvYXJkRXZlbnQpID0+IHtcbiAgICAgIGlmIChldi5rZXkgPT09ICdtJyB8fCBldi5rZXkgPT09ICdNJykge1xuICAgICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5zeW5jTXV0ZUJ1dHRvbigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHNjcmVlbiA9IHRoaXMuY29udHJvbGxlci5zdGF0ZS5zY3JlZW47XG4gICAgICBpZiAoc2NyZWVuID09PSAndGl0bGUnICYmIChldi5rZXkgPT09ICdFbnRlcicgfHwgZXYua2V5ID09PSAnICcpKSB7XG4gICAgICAgIGlmICh0aGlzLnNjZW5lUmVhZHkpIHtcbiAgICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuYnRuU3RhcnQuY2xpY2soKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmIChzY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBpZiAoZXYua2V5ID09PSAnMScgfHwgZXYua2V5ID09PSAnMicgfHwgZXYua2V5ID09PSAnMycpIHtcbiAgICAgICAgICBjb25zdCBpZHggPSBOdW1iZXIoZXYua2V5KSAtIDE7XG4gICAgICAgICAgdGhpcy5oaWdobGlnaHRDYXJkKGlkeCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNSk7XG4gICAgICAgIH0gZWxzZSBpZiAoKGV2LmtleSA9PT0gJ0VudGVyJyB8fCBldi5rZXkgPT09ICcgJykgJiYgdGhpcy5zZWxlY3RlZENhcmRJbmRleCAhPT0gbnVsbCkge1xuICAgICAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgdGhpcy5jb250cm9sbGVyLnNlbGVjdENsYXVzZSh0aGlzLnNlbGVjdGVkQ2FyZEluZGV4KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5jb250cm9sbGVyLm9uKCdzdGF0ZUNoYW5nZWQnLCBzdGF0ZSA9PiB0aGlzLnJlbmRlcihzdGF0ZSkpO1xuICAgIHRoaXMuY29udHJvbGxlci5vbigndG9hc3QnLCBtc2cgPT4gdGhpcy5zaG93VG9hc3QobXNnKSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNNdXRlQnV0dG9uKCk6IHZvaWQge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIHRoaXMuYnRuTXV0ZS5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBtdXRlZCA/ICdVbm11dGUgQXVkaW8nIDogJ011dGUgQXVkaW8nKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZSc7XG4gICAgY29uc3QgaXNQbGF5aW5nID0gc3RhdGUuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgY29uc3QgaXNDcmlzaXMgPSBzdGF0ZS5zY3JlZW4gPT09ICdjcmlzaXMnO1xuICAgIGNvbnN0IGlzR2FtZU92ZXIgPSBzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3Zlcic7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5hcnRpY2xlQmFubmVyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgIHRoaXMuY2xhdXNlVHJheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNQbGF5aW5nKTtcbiAgICB0aGlzLmNyaXNpc092ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzQ3Jpc2lzKTtcbiAgICB0aGlzLmVwaWxvZ3VlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNHYW1lT3Zlcik7XG5cbiAgICB0aGlzLnJlbmRlck1ldGVycyhzdGF0ZSk7XG4gICAgdGhpcy5jbGVhckRlbHRhUHJldmlld3MoKTtcblxuICAgIGlmIChpc1BsYXlpbmcpIHtcbiAgICAgIHRoaXMucmVuZGVyUm91bmQoc3RhdGUpO1xuICAgIH0gZWxzZSBpZiAoaXNDcmlzaXMpIHtcbiAgICAgIHRoaXMucmVuZGVyQ3Jpc2lzKHN0YXRlKTtcbiAgICB9IGVsc2UgaWYgKGlzR2FtZU92ZXIpIHtcbiAgICAgIHRoaXMucmVuZGVyRXBpbG9ndWUoc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTWV0ZXJzKHN0YXRlOiBHYW1lU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBrZXlzOiBNZXRlcktleVtdID0gWydiYXJvbnMnLCAnbWVyY2hhbnRzJywgJ2NodXJjaCcsICdhdXRob3JpdHknLCAnZGVmZW5zZSddO1xuICAgIGZvciAoY29uc3Qga2V5IG9mIGtleXMpIHtcbiAgICAgIGNvbnN0IHZhbCA9IHN0YXRlLm1ldGVyc1trZXldO1xuICAgICAgY29uc3QgdmFsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgdmFsLSR7a2V5fWApO1xuICAgICAgY29uc3QgZmlsbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGZpbGwtJHtrZXl9YCk7XG4gICAgICBjb25zdCBpdGVtRWwgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKGAubWV0ZXItaXRlbVtkYXRhLW1ldGVyPVwiJHtrZXl9XCJdYCk7XG4gICAgICBpZiAodmFsRWwpIHZhbEVsLnRleHRDb250ZW50ID0gU3RyaW5nKHZhbCk7XG4gICAgICBpZiAoZmlsbEVsKSBmaWxsRWwuc3R5bGUud2lkdGggPSBgJHt2YWx9JWA7XG4gICAgICBpZiAoaXRlbUVsKSB7XG4gICAgICAgIGNvbnN0IGlzV2FybmluZyA9IGtleSA9PT0gJ2F1dGhvcml0eScgPyB2YWwgPj0gODAgOiB2YWwgPD0gMjA7XG4gICAgICAgIGl0ZW1FbC5jbGFzc0xpc3QudG9nZ2xlKCd3YXJuaW5nJywgaXNXYXJuaW5nKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBkaXNwbGF5Um91bmQgPSBNYXRoLm1pbihzdGF0ZS5yb3VuZEluZGV4ICsgMSwgc3RhdGUudG90YWxSb3VuZHMpO1xuICAgIHRoaXMuaHVkUm91bmQudGV4dENvbnRlbnQgPSBgJHtkaXNwbGF5Um91bmR9IC8gJHtzdGF0ZS50b3RhbFJvdW5kc31gO1xuICAgIHRoaXMuaHVkQ2xvdXQudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuY2xvdXQpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJSb3VuZChzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3Qgcm91bmQgPSB0aGlzLmNvbnRyb2xsZXIuZ2V0Q3VycmVudFJvdW5kKCk7XG4gICAgaWYgKCFyb3VuZCkgcmV0dXJuO1xuXG4gICAgdGhpcy5zZWxlY3RlZENhcmRJbmRleCA9IG51bGw7XG4gICAgdGhpcy5hcnRpY2xlVGl0bGUudGV4dENvbnRlbnQgPSByb3VuZC50aXRsZTtcbiAgICB0aGlzLmFydGljbGVQcm9tcHQudGV4dENvbnRlbnQgPSByb3VuZC5wcm9tcHQ7XG4gICAgdGhpcy5jbGF1c2VUcmF5LmlubmVySFRNTCA9ICcnO1xuXG4gICAgcm91bmQub3B0aW9ucy5mb3JFYWNoKChvcHQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgY2FyZCA9IHRoaXMuY3JlYXRlQ2xhdXNlQ2FyZChvcHQsIGlkeCk7XG4gICAgICB0aGlzLmNsYXVzZVRyYXkuYXBwZW5kQ2hpbGQoY2FyZCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUNsYXVzZUNhcmQob3B0OiBDbGF1c2VPcHRpb24sIGlkeDogbnVtYmVyKTogSFRNTEVsZW1lbnQge1xuICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICBjYXJkLmNsYXNzTmFtZSA9ICdjbGF1c2UtY2FyZCc7XG4gICAgY2FyZC5kYXRhc2V0LmluZGV4ID0gU3RyaW5nKGlkeCk7XG5cbiAgICBjb25zdCBlZmZlY3RzSHRtbCA9IChPYmplY3Qua2V5cyhvcHQuZWZmZWN0cykgYXMgTWV0ZXJLZXlbXSlcbiAgICAgIC5tYXAoayA9PiB7XG4gICAgICAgIGNvbnN0IGQgPSBvcHQuZWZmZWN0c1trXSA/PyAwO1xuICAgICAgICBpZiAoZCA9PT0gMCkgcmV0dXJuICcnO1xuICAgICAgICBjb25zdCBnb29kID0gayA9PT0gJ2F1dGhvcml0eScgPyBkIDwgMCA6IGQgPiAwO1xuICAgICAgICBjb25zdCBzaWduID0gZCA+IDAgPyBgKyR7ZH1gIDogU3RyaW5nKGQpO1xuICAgICAgICByZXR1cm4gYDxzcGFuIGNsYXNzPVwiZWZmZWN0LWNoaXAgJHtnb29kID8gJ3BvcycgOiAnbmVnJ31cIj4ke01FVEVSX0xBQkVMU1trXX0gJHtzaWdufTwvc3Bhbj5gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIGNvbnN0IGNsb3V0SHRtbCA9IG9wdC5jbG91dEdhaW4gPiAwXG4gICAgICA/IGA8c3BhbiBjbGFzcz1cImNsb3V0LXBpbGxcIj4rJHtvcHQuY2xvdXRHYWlufSBDbG91dDwvc3Bhbj5gXG4gICAgICA6ICcnO1xuXG4gICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2xhdXNlLXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2xhdXNlLXN0YW5jZSBzdGFuY2UtJHtvcHQuc3RhbmNlfVwiPiR7b3B0LnN0YW5jZUxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAke2Nsb3V0SHRtbH1cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxoMyBjbGFzcz1cImNsYXVzZS1uYW1lXCI+JHtvcHQudGl0bGV9PC9oMz5cbiAgICAgICAgPHAgY2xhc3M9XCJjbGF1c2UtZGVzY1wiPiR7b3B0LmRlc2NyaXB0aW9ufTwvcD5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDsgZmxleC1kaXJlY3Rpb246Y29sdW1uOyBnYXA6N3B4O1wiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZWZmZWN0cy1yb3dcIj4ke2VmZmVjdHNIdG1sfTwvZGl2PlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwic2VhbC1idG5cIiB0eXBlPVwiYnV0dG9uXCI+XG4gICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy93YXhfc2VhbC5wbmdcIiBhbHQ9XCJcIiAvPlxuICAgICAgICAgIDxzcGFuPlNlYWwgQ2xhdXNlPC9zcGFuPlxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjYXJkLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZW50ZXInLCAoKSA9PiB7XG4gICAgICB0aGlzLnByZXZpZXdEZWx0YXMob3B0LmVmZmVjdHMpO1xuICAgIH0pO1xuICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignbW91c2VsZWF2ZScsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNlbGVjdGVkQ2FyZEluZGV4ID09PSBudWxsKSB7XG4gICAgICAgIHRoaXMuY2xlYXJEZWx0YVByZXZpZXdzKCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCByb3VuZCA9IHRoaXMuY29udHJvbGxlci5nZXRDdXJyZW50Um91bmQoKTtcbiAgICAgICAgaWYgKHJvdW5kKSB0aGlzLnByZXZpZXdEZWx0YXMocm91bmQub3B0aW9uc1t0aGlzLnNlbGVjdGVkQ2FyZEluZGV4XS5lZmZlY3RzKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZXY6IE1vdXNlRXZlbnQpID0+IHtcbiAgICAgIGNvbnN0IHRhcmdldCA9IGV2LnRhcmdldCBhcyBIVE1MRWxlbWVudDtcbiAgICAgIGlmICh0YXJnZXQuY2xvc2VzdCgnLnNlYWwtYnRuJykpIHtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLmNvbnRyb2xsZXIuc2VsZWN0Q2xhdXNlKGlkeCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncXVpbGwnLCAwLjQ1KTtcbiAgICAgIHRoaXMuaGlnaGxpZ2h0Q2FyZChpZHgpO1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIGNhcmQ7XG4gIH1cblxuICBwcml2YXRlIGhpZ2hsaWdodENhcmQoaWR4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCByb3VuZCA9IHRoaXMuY29udHJvbGxlci5nZXRDdXJyZW50Um91bmQoKTtcbiAgICBpZiAoIXJvdW5kIHx8ICFyb3VuZC5vcHRpb25zW2lkeF0pIHJldHVybjtcbiAgICB0aGlzLnNlbGVjdGVkQ2FyZEluZGV4ID0gaWR4O1xuXG4gICAgY29uc3QgY2FyZHMgPSB0aGlzLmNsYXVzZVRyYXkucXVlcnlTZWxlY3RvckFsbCgnLmNsYXVzZS1jYXJkJyk7XG4gICAgY2FyZHMuZm9yRWFjaCgoZWwsIGkpID0+IHtcbiAgICAgIGVsLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgaSA9PT0gaWR4KTtcbiAgICB9KTtcbiAgICB0aGlzLnByZXZpZXdEZWx0YXMocm91bmQub3B0aW9uc1tpZHhdLmVmZmVjdHMpO1xuICB9XG5cbiAgcHJpdmF0ZSBwcmV2aWV3RGVsdGFzKGVmZmVjdHM6IE1ldGVyRGVsdGEpOiB2b2lkIHtcbiAgICBjb25zdCBrZXlzOiBNZXRlcktleVtdID0gWydiYXJvbnMnLCAnbWVyY2hhbnRzJywgJ2NodXJjaCcsICdhdXRob3JpdHknLCAnZGVmZW5zZSddO1xuICAgIGZvciAoY29uc3QgayBvZiBrZXlzKSB7XG4gICAgICBjb25zdCBlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBkZWx0YS0ke2t9YCk7XG4gICAgICBpZiAoIWVsKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGQgPSBlZmZlY3RzW2tdID8/IDA7XG4gICAgICBpZiAoZCA9PT0gMCkge1xuICAgICAgICBlbC50ZXh0Q29udGVudCA9ICcnO1xuICAgICAgICBlbC5jbGFzc05hbWUgPSAnbWV0ZXItZGVsdGEnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZ29vZCA9IGsgPT09ICdhdXRob3JpdHknID8gZCA8IDAgOiBkID4gMDtcbiAgICAgICAgZWwudGV4dENvbnRlbnQgPSBkID4gMCA/IGArJHtkfWAgOiBTdHJpbmcoZCk7XG4gICAgICAgIGVsLmNsYXNzTmFtZSA9IGBtZXRlci1kZWx0YSB2aXNpYmxlICR7Z29vZCA/ICdnb29kJyA6ICdiYWQnfWA7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckRlbHRhUHJldmlld3MoKTogdm9pZCB7XG4gICAgY29uc3Qga2V5czogTWV0ZXJLZXlbXSA9IFsnYmFyb25zJywgJ21lcmNoYW50cycsICdjaHVyY2gnLCAnYXV0aG9yaXR5JywgJ2RlZmVuc2UnXTtcbiAgICBmb3IgKGNvbnN0IGsgb2Yga2V5cykge1xuICAgICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgZGVsdGEtJHtrfWApO1xuICAgICAgaWYgKGVsKSB7XG4gICAgICAgIGVsLnRleHRDb250ZW50ID0gJyc7XG4gICAgICAgIGVsLmNsYXNzTmFtZSA9ICdtZXRlci1kZWx0YSc7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDcmlzaXMoc3RhdGU6IEdhbWVTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNyaXNpcyA9IHN0YXRlLmFjdGl2ZUNyaXNpcztcbiAgICBpZiAoIWNyaXNpcykgcmV0dXJuO1xuXG4gICAgdGhpcy5jcmlzaXNLaWNrZXIudGV4dENvbnRlbnQgPSBjcmlzaXMua2lja2VyO1xuICAgIHRoaXMuY3Jpc2lzVGl0bGUudGV4dENvbnRlbnQgPSBjcmlzaXMudGl0bGU7XG4gICAgdGhpcy5jcmlzaXNEZXNjLnRleHRDb250ZW50ID0gY3Jpc2lzLmRlc2NyaXB0aW9uO1xuICAgIHRoaXMuY3Jpc2lzQ2xvdXQudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuY2xvdXQpO1xuICAgIHRoaXMuY3Jpc2lzQ2hvaWNlcy5pbm5lckhUTUwgPSAnJztcblxuICAgIGNyaXNpcy5jaG9pY2VzLmZvckVhY2goKGNob2ljZSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2NyaXNpcy1idG4nO1xuICAgICAgY29uc3QgYWZmb3JkYWJsZSA9IHN0YXRlLmNsb3V0ID49IGNob2ljZS5jbG91dENvc3Q7XG4gICAgICBidG4uZGlzYWJsZWQgPSAhYWZmb3JkYWJsZTtcblxuICAgICAgY29uc3QgZWZmZWN0c0h0bWwgPSAoT2JqZWN0LmtleXMoY2hvaWNlLmVmZmVjdHMpIGFzIE1ldGVyS2V5W10pXG4gICAgICAgIC5tYXAoayA9PiB7XG4gICAgICAgICAgY29uc3QgZCA9IGNob2ljZS5lZmZlY3RzW2tdID8/IDA7XG4gICAgICAgICAgaWYgKGQgPT09IDApIHJldHVybiAnJztcbiAgICAgICAgICBjb25zdCBnb29kID0gayA9PT0gJ2F1dGhvcml0eScgPyBkIDwgMCA6IGQgPiAwO1xuICAgICAgICAgIGNvbnN0IHNpZ24gPSBkID4gMCA/IGArJHtkfWAgOiBTdHJpbmcoZCk7XG4gICAgICAgICAgcmV0dXJuIGA8c3BhbiBjbGFzcz1cImVmZmVjdC1jaGlwICR7Z29vZCA/ICdwb3MnIDogJ25lZyd9XCI+JHtNRVRFUl9MQUJFTFNba119ICR7c2lnbn08L3NwYW4+YDtcbiAgICAgICAgfSlcbiAgICAgICAgLmpvaW4oJycpO1xuXG4gICAgICBjb25zdCBjb3N0QmFkZ2UgPSBjaG9pY2UuY2xvdXRDb3N0ID4gMFxuICAgICAgICA/IGA8c3BhbiBjbGFzcz1cImNsb3V0LXBpbGxcIj5Db3N0OiAke2Nob2ljZS5jbG91dENvc3R9IENsb3V0PC9zcGFuPmBcbiAgICAgICAgOiBgPHNwYW4gY2xhc3M9XCJjbGF1c2Utc3RhbmNlIHN0YW5jZS1jcm93blwiPk5vIENsb3V0IENvc3Q8L3NwYW4+YDtcblxuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZGlzcGxheTpmbGV4OyBqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjsgYWxpZ24taXRlbXM6Y2VudGVyOyBnYXA6NnB4OyBtYXJnaW4tYm90dG9tOjVweDtcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY3Jpc2lzLWJ0bi10aXRsZVwiPiR7Y2hvaWNlLnRpdGxlfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwibWFyZ2luLWJvdHRvbTo2cHg7XCI+JHtjb3N0QmFkZ2V9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy1idG4tZGVzY1wiPiR7Y2hvaWNlLmRlc2NyaXB0aW9ufTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImVmZmVjdHMtcm93XCIgc3R5bGU9XCJtYXJnaW4tdG9wOjZweDtcIj4ke2VmZmVjdHNIdG1sfTwvZGl2PlxuICAgICAgYDtcblxuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZW50ZXInLCAoKSA9PiB7XG4gICAgICAgIGlmIChhZmZvcmRhYmxlKSB0aGlzLnByZXZpZXdEZWx0YXMoY2hvaWNlLmVmZmVjdHMpO1xuICAgICAgfSk7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignbW91c2VsZWF2ZScsICgpID0+IHRoaXMuY2xlYXJEZWx0YVByZXZpZXdzKCkpO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBpZiAoIWFmZm9yZGFibGUpIHJldHVybjtcbiAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLmNvbnRyb2xsZXIucmVzb2x2ZUNyaXNpcyhpZHgpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMuY3Jpc2lzQ2hvaWNlcy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJFcGlsb2d1ZShzdGF0ZTogR2FtZVN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgcmVwb3J0ID0gYnVpbGRFcGlsb2d1ZVJlcG9ydChzdGF0ZSk7XG4gICAgdGhpcy5lcGlsb2d1ZUtpY2tlci50ZXh0Q29udGVudCA9IHJlcG9ydC5raWNrZXI7XG4gICAgdGhpcy5lcGlsb2d1ZVRpdGxlLnRleHRDb250ZW50ID0gcmVwb3J0LnRpdGxlO1xuICAgIHRoaXMuZXBpbG9ndWVTdWJ0aXRsZS50ZXh0Q29udGVudCA9IHJlcG9ydC5zdWJ0aXRsZTtcbiAgICB0aGlzLmVwaWxvZ3VlSGlzdG9yeS50ZXh0Q29udGVudCA9IHJlcG9ydC5oaXN0b3J5Tm90ZTtcbiAgICB0aGlzLmVwaWxvZ3VlU2NvcmUudGV4dENvbnRlbnQgPSBgQ2hhcnRlciBTY29yZTogJHtzdGF0ZS5zY29yZX0gIFx1MjAyMiAgQmVzdDogJHtzdGF0ZS5iZXN0U2NvcmV9YDtcblxuICAgIHRoaXMuZXBpbG9ndWVHcmlkLmlubmVySFRNTCA9IHJlcG9ydC5lbnRyaWVzXG4gICAgICAubWFwKFxuICAgICAgICBlbnRyeSA9PiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJlcGlsb2d1ZS1jYXJkXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImVwaWxvZ3VlLWNhcmQtaGVhZFwiPlxuICAgICAgICAgICAgPGltZyBzcmM9XCIke2VudHJ5Lmljb259XCIgYWx0PVwiJHtlbnRyeS5mYWN0aW9ufVwiIC8+XG4gICAgICAgICAgICA8aDM+JHtlbnRyeS5mYWN0aW9ufTwvaDM+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHA+JHtlbnRyeS50ZXh0fTwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnRvYXN0QmFubmVyLnRleHRDb250ZW50ID0gbWVzc2FnZTtcbiAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Nob3cnKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMudG9hc3RUaW1lcik7XG4gICAgfVxuICAgIHRoaXMudG9hc3RUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMudG9hc3RCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnc2hvdycpO1xuICAgICAgdGhpcy50b2FzdFRpbWVyID0gbnVsbDtcbiAgICB9LCAyNDAwKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FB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QUVBLFVBQU0sT0FBTyxJQUFJLGVBQUFDLFFBQU8sS0FBSztBQUFBLE1BQzNCLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxNQUNmLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxPQUFPLENBQUMsYUFBYTtBQUFBLElBQ3ZCLENBQUM7QUFHRCxTQUFLLE9BQU8sS0FBSyxTQUFTLE1BQU07QUFDOUIsWUFBTSxTQUFTLEtBQUs7QUFDcEIsVUFBSSxRQUFRO0FBQ1YsZUFBTyxpQkFBaUIsb0JBQW9CLFFBQU07QUFDaEQsYUFBRyxlQUFlO0FBQUEsUUFDcEIsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sV0FBVztBQUFBLE1BQ3BCO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLHdCQUFjLFlBQVksRUFBRTtBQUFBLFFBQzlCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGFBQUssTUFBTSxNQUFNLGVBQWU7QUFBQSxNQUNsQztBQUFBLE1BQ0EsU0FBUztBQUNQLGFBQUssTUFBTSxPQUFPLGVBQWU7QUFBQSxNQUNuQztBQUFBLE1BQ0EsWUFBWTtBQUNWLG1CQUFXLFVBQVU7QUFBQSxNQUN2QjtBQUFBLE1BQ0EsYUFBYSxPQUFlO0FBQzFCLG1CQUFXLGFBQWEsS0FBSztBQUFBLE1BQy9CO0FBQUEsTUFDQSxjQUFjLGFBQXFCO0FBQ2pDLG1CQUFXLGNBQWMsV0FBVztBQUFBLE1BQ3RDO0FBQUEsTUFDQSxjQUFjO0FBQ1osbUJBQVcsWUFBWTtBQUFBLE1BQ3pCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
