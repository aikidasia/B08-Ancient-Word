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

  // ../tmp/pf-build-phaser-shim-NjqNum/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-NjqNum/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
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
  var IndusAudio = class {
    mgr;
    loaded = false;
    rainNode = null;
    rainGain = null;
    rainActive = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "indus_grid_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async unlockAndStart() {
      await this.mgr.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.mgr.load({ bgm: "assets/audio/bgm_indus.mp3" });
      }
      this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    toggleMute() {
      const muted = this.mgr.toggleMute();
      if (this.rainGain && this.mgr.context) {
        this.rainGain.gain.setTargetAtTime(
          muted || !this.rainActive ? 0 : 0.14,
          this.mgr.context.currentTime,
          0.15
        );
      }
      return muted;
    }
    setMonsoonRain(active) {
      this.rainActive = active;
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus) return;
      if (active && !this.rainNode) {
        const length = ctx.sampleRate * 2;
        const buf = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < length; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + w * 0.029;
          b1 = 0.985 * b1 + w * 0.032;
          b2 = 0.95 * b2 + w * 0.048;
          data[i] = (b0 + b1 + b2 + w * 0.09) * 0.5;
        }
        const src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.value = 1100;
        filter.Q.value = 0.7;
        const g = ctx.createGain();
        g.gain.value = 1e-4;
        src.connect(filter);
        filter.connect(g);
        g.connect(bus);
        src.start();
        this.rainNode = src;
        this.rainGain = g;
      }
      if (this.rainGain) {
        const target = active && !this.mgr.isMuted() ? 0.14 : 1e-4;
        this.rainGain.gain.setTargetAtTime(target, ctx.currentTime, 0.35);
      }
    }
    playBrickPlace() {
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus || this.mgr.isMuted()) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190, t);
      osc.frequency.exponentialRampToValueAtTime(72, t + 0.09);
      g.gain.setValueAtTime(0.32, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.11);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 0.12);
      const osc2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(520, t);
      osc2.frequency.exponentialRampToValueAtTime(240, t + 0.04);
      g2.gain.setValueAtTime(0.14, t);
      g2.gain.exponentialRampToValueAtTime(1e-3, t + 0.05);
      osc2.connect(g2);
      g2.connect(bus);
      osc2.start(t);
      osc2.stop(t + 0.06);
    }
    playWaterPlace() {
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus || this.mgr.isMuted()) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, t);
      osc.frequency.exponentialRampToValueAtTime(680, t + 0.12);
      g.gain.setValueAtTime(0.22, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.15);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 0.16);
    }
    playDredge() {
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus || this.mgr.isMuted()) return;
      const t = ctx.currentTime;
      const len = Math.floor(ctx.sampleRate * 0.18);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = "bandpass";
      filt.frequency.setValueAtTime(420, t);
      filt.frequency.exponentialRampToValueAtTime(1200, t + 0.16);
      filt.Q.value = 1.4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.28, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.18);
      src.connect(filt);
      filt.connect(g);
      g.connect(bus);
      src.start(t);
    }
    playSealStamp() {
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus || this.mgr.isMuted()) return;
      const t = ctx.currentTime;
      const notes = [440, 659.25];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t + idx * 0.05);
        g.gain.setValueAtTime(0.22, t + idx * 0.05);
        g.gain.exponentialRampToValueAtTime(1e-3, t + idx * 0.05 + 0.24);
        osc.connect(g);
        g.connect(bus);
        osc.start(t + idx * 0.05);
        osc.stop(t + idx * 0.05 + 0.26);
      });
    }
    playTradeWin() {
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus || this.mgr.isMuted()) return;
      const t = ctx.currentTime;
      const pentatonic = [392, 440, 523.25, 659.25];
      pentatonic.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "triangle";
        const st = t + idx * 0.065;
        osc.frequency.setValueAtTime(freq, st);
        g.gain.setValueAtTime(0.18, st);
        g.gain.exponentialRampToValueAtTime(1e-3, st + 0.28);
        osc.connect(g);
        g.connect(bus);
        osc.start(st);
        osc.stop(st + 0.3);
      });
    }
    playFloodAlert() {
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus || this.mgr.isMuted()) return;
      const t = ctx.currentTime;
      [310, 245].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        const st = t + idx * 0.11;
        osc.frequency.setValueAtTime(freq, st);
        g.gain.setValueAtTime(0.18, st);
        g.gain.exponentialRampToValueAtTime(1e-3, st + 0.14);
        osc.connect(g);
        g.connect(bus);
        osc.start(st);
        osc.stop(st + 0.15);
      });
    }
    playUiClick() {
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus || this.mgr.isMuted()) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, t);
      osc.frequency.exponentialRampToValueAtTime(420, t + 0.035);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.045);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 0.05);
    }
    playError() {
      const ctx = this.mgr.context;
      const bus = this.mgr.sfxGain;
      if (!ctx || !bus || this.mgr.isMuted()) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(160, t);
      osc.frequency.linearRampToValueAtTime(125, t + 0.11);
      g.gain.setValueAtTime(0.1, t);
      g.gain.exponentialRampToValueAtTime(1e-3, t + 0.12);
      osc.connect(g);
      g.connect(bus);
      osc.start(t);
      osc.stop(t + 0.13);
    }
  };

  // src/types.ts
  var GRID_SIZE = 12;
  var TARGET_PROSPERITY = 1e3;
  var DRY_DURATION = 34;
  var MONSOON_DURATION = 16;
  var TOOL_COSTS = {
    residential: 30,
    well: 40,
    drain: 15,
    granary: 75,
    dredge: 20,
    rod: 0,
    seal: 45,
    demolish: 0
  };

  // src/hud.ts
  var HudController = class {
    constructor(cb) {
      this.cb = cb;
      this.toolBtns = Array.from(document.querySelectorAll("#tool-bar .tool-btn"));
      if (window.matchMedia && window.matchMedia("(pointer: coarse)").matches) {
        this.controlsHint.textContent = "Tap tile to build \xB7 Drag to pan \xB7 Pinch to zoom";
      }
      this.btnStart.addEventListener("click", () => this.cb.onStart());
      this.btnRestart.addEventListener("click", () => this.cb.onRestart());
      this.btnContinue.addEventListener("click", () => this.cb.onContinueEndless());
      this.btnContour.addEventListener("click", () => this.cb.onToggleContour());
      this.btnPause.addEventListener("click", () => this.cb.onTogglePause());
      this.btnMute.addEventListener("click", () => this.cb.onToggleMute());
      this.toolBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          const tool = btn.dataset.tool;
          if (tool) this.cb.onSelectTool(tool);
        });
      });
    }
    cb;
    hudOverlay = document.getElementById("hud-overlay");
    titleOverlay = document.getElementById("title-overlay");
    endOverlay = document.getElementById("end-overlay");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    btnContinue = document.getElementById("btn-continue");
    btnContour = document.getElementById("btn-contour");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    controlsHint = document.getElementById("controls-hint");
    barHealth = document.getElementById("bar-health");
    valHealth = document.getElementById("val-health");
    barProsperity = document.getElementById("bar-prosperity");
    valProsperity = document.getElementById("val-prosperity");
    valBricks = document.getElementById("val-bricks");
    valPop = document.getElementById("val-pop");
    pillSeason = document.getElementById("pill-season");
    valSeason = document.getElementById("val-season");
    valMonsoonTimer = document.getElementById("val-monsoon-timer");
    valBrickRatio = document.getElementById("val-brick-ratio");
    valWeightTier = document.getElementById("val-weight-tier");
    sealCostLabel = document.getElementById("seal-cost-label");
    eventBanner = document.getElementById("event-banner");
    inspectorCard = document.getElementById("inspector-card");
    inspTitle = document.getElementById("insp-title");
    inspElev = document.getElementById("insp-elev");
    inspRows = document.getElementById("insp-rows");
    endTitle = document.getElementById("end-title");
    endSubtitle = document.getElementById("end-subtitle");
    endStats = document.getElementById("end-stats");
    toolBtns;
    toastTimer = null;
    setReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin Planning";
    }
    setMuted(muted) {
      this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
    }
    showToast(text, tone = "info") {
      this.eventBanner.textContent = text;
      this.eventBanner.className = `event-banner ${tone === "info" ? "" : tone}`;
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.eventBanner.classList.add("hidden");
        this.toastTimer = null;
      }, 4200);
    }
    update(snap, weightUpgradeCost) {
      const isTitle = snap.screen === "title";
      const isEnd = snap.screen === "gameover" || snap.screen === "victory";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.hudOverlay.classList.toggle("hidden", isTitle);
      this.endOverlay.classList.toggle("hidden", !isEnd);
      this.valHealth.textContent = `${snap.health}%`;
      this.barHealth.style.width = `${Math.max(0, Math.min(100, snap.health))}%`;
      this.barHealth.classList.toggle("warn", snap.health < 60 && snap.health >= 30);
      this.barHealth.classList.toggle("crit", snap.health < 30);
      const goalText = snap.endless ? `${snap.score}` : `${snap.score}/${TARGET_PROSPERITY}`;
      this.valProsperity.textContent = goalText;
      const pct = snap.endless ? 100 : Math.min(100, snap.score / TARGET_PROSPERITY * 100);
      this.barProsperity.style.width = `${pct}%`;
      this.valBricks.textContent = `${snap.bricks}`;
      this.valPop.textContent = `${snap.population}`;
      this.pillSeason.classList.toggle("monsoon", snap.season === "monsoon");
      if (snap.season === "monsoon") {
        this.valSeason.textContent = `Monsoon Rains \xB7 Cycle ${snap.monsoonCycle}`;
        this.valMonsoonTimer.textContent = `Rains clear in ${snap.seasonTimer}s`;
      } else {
        this.valSeason.textContent = `Dry Season \xB7 Cycle ${snap.monsoonCycle}`;
        this.valMonsoonTimer.textContent = `Monsoon in ${snap.seasonTimer}s`;
      }
      const roman = snap.weightTier === 1 ? "I" : snap.weightTier === 2 ? "II" : "III";
      this.valBrickRatio.textContent = `1:2:4 (${snap.brickCompliance}%)`;
      this.valWeightTier.textContent = `Wt Tier ${roman}`;
      this.sealCostLabel.textContent = weightUpgradeCost > 0 ? `${weightUpgradeCost}\u{1F9F1}` : "Stamp";
      this.btnContour.classList.toggle("active", snap.contourOn);
      this.btnPause.textContent = snap.paused ? "\u25B6" : "\u23F8";
      this.toolBtns.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tool === snap.selectedTool);
      });
    }
    updateInspector(tile, show) {
      if (!show || !tile) {
        this.inspectorCard.classList.add("hidden");
        return;
      }
      this.inspectorCard.classList.remove("hidden");
      const names = {
        none: tile.isRiver ? "Indus Trade Canal" : "Open Terrace",
        residential: "Residential Block",
        well: "Communal Brick Well",
        drain: "Covered Brick Drain",
        granary: "Citadel Granary",
        wall: "Embankment Wall"
      };
      this.inspTitle.textContent = names[tile.building] || "City Tile";
      this.inspElev.textContent = `Elev E${tile.elevation}`;
      const rows = [];
      rows.push({ k: "Grid Coords", v: `(${tile.gx}, ${tile.gy})` });
      if (tile.isRiver) {
        const siltPct = Math.round(tile.silt);
        const cls = siltPct >= 75 ? "bad" : siltPct >= 45 ? "warn" : "ok";
        rows.push({ k: "Canal Silt", v: `${siltPct}%`, cls });
        rows.push({
          k: "Barge Flow",
          v: siltPct >= 75 ? "Blocked! Dredge" : siltPct >= 45 ? "Slowing" : "Clear",
          cls
        });
      } else {
        const slopeLabel = tile.flowDir ? tile.flowDir.dx > 0 ? "Downhill \u2192 SE" : tile.flowDir.dy > 0 ? "Downhill \u2192 SW" : tile.flowDir.dx < 0 ? "Slope \u2192 NW" : "Slope \u2192 NE" : "Flat Terrace";
        rows.push({ k: "Slope Flow", v: slopeLabel });
        rows.push({
          k: "Drainage",
          v: tile.isDrained ? "Gravity Drained" : "No Canal Link",
          cls: tile.isDrained ? "ok" : "warn"
        });
        if (tile.building === "residential") {
          rows.push({
            k: "Well Water",
            v: tile.hasWater ? "Clean Supply" : "Needs Well (\u22642)",
            cls: tile.hasWater ? "ok" : "warn"
          });
        }
        if (tile.floodLevel > 5) {
          const f = Math.round(tile.floodLevel);
          rows.push({ k: "Flooding", v: `${f}%`, cls: f >= 30 ? "bad" : "warn" });
        }
        if (tile.building !== "none") {
          rows.push({
            k: "1:2:4 Seal",
            v: tile.stamped ? "Verified \u2713" : "Unstamped",
            cls: tile.stamped ? "ok" : ""
          });
        }
      }
      this.inspRows.innerHTML = rows.map(
        (r) => `<div class="insp-row"><span class="insp-k">${r.k}</span><span class="insp-v ${r.cls ?? ""}">${r.v}</span></div>`
      ).join("");
    }
    showEndScreen(outcome, snap) {
      if (outcome === "victory") {
        this.endTitle.textContent = "Great Harappan Metropolis!";
        this.endSubtitle.textContent = "Your gravity-fed brick drains, dredged canals, and standardized stone weights made this city a jewel of Indus Valley trade.";
        this.btnContinue.style.display = "inline-block";
      } else {
        this.endTitle.textContent = "Lower Wards Flooded!";
        this.endSubtitle.textContent = "Monsoon runoff overwhelmed the city. Connect higher terraces downhill into dredged outer canals to protect your citizens.";
        this.btnContinue.style.display = "none";
      }
      this.endStats.innerHTML = `
      <div class="end-stat-box"><span class="end-stat-k">Trade Prosperity</span><span class="end-stat-v">${snap.score}</span></div>
      <div class="end-stat-box"><span class="end-stat-k">Citizens Housed</span><span class="end-stat-v">${snap.population}</span></div>
      <div class="end-stat-box"><span class="end-stat-k">Monsoon Cycles</span><span class="end-stat-v">${snap.monsoonCycle}</span></div>
      <div class="end-stat-box"><span class="end-stat-k">Weight Standard</span><span class="end-stat-v">Tier ${snap.weightTier}</span></div>
    `;
    }
  };

  // src/scenes/CityScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var TILE_W = 86;
  var TILE_H = 43;
  var ELEV_STEP = 14;
  var CityScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    hud;
    terrainGfx;
    overlayGfx;
    rainGfx;
    buildingSprites = /* @__PURE__ */ new Map();
    bargeSprites = /* @__PURE__ */ new Map();
    contourTexts = [];
    floodBadges = /* @__PURE__ */ new Map();
    floatingMsgs = [];
    rainDrops = [];
    animTime = 0;
    // Camera pan/drag state
    isDragging = false;
    dragMoved = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartX = 0;
    camStartY = 0;
    hoverTile = null;
    keys;
    resizeHandler;
    constructor() {
      super("CityScene");
    }
    preload() {
      this.load.image("residential", "assets/sprites/residential.png");
      this.load.image("well", "assets/sprites/well.png");
      this.load.image("granary", "assets/sprites/granary.png");
      this.load.image("barge", "assets/sprites/barge.png");
      this.load.image("seal_stamp", "assets/sprites/seal_stamp.png");
    }
    create() {
      this.buildingSprites.clear();
      this.bargeSprites.clear();
      this.contourTexts = [];
      this.floodBadges.clear();
      this.floatingMsgs = [];
      this.animTime = 0;
      this.isDragging = false;
      this.dragMoved = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartX = 0;
      this.camStartY = 0;
      this.hoverTile = null;
      this.sim = this.registry.get("sim");
      this.audio = this.registry.get("audio");
      this.hud = this.registry.get("hud");
      this.cameras.main.setBackgroundColor("#4a3121");
      this.terrainGfx = this.add.graphics().setDepth(1);
      this.overlayGfx = this.add.graphics().setDepth(200);
      this.rainGfx = this.add.graphics().setDepth(500).setScrollFactor(0);
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const t = this.sim.grid[gy][gx];
          const pos = this.gridToScreen(gx, gy, t.elevation);
          const lbl = this.add.text(pos.x, pos.y - 2, `E${t.elevation}`, {
            fontFamily: "VarelaUI, sans-serif",
            fontSize: "12px",
            fontStyle: "bold",
            color: t.isRiver ? "#bdf7f5" : "#fff8e8",
            stroke: "#2a1a12",
            strokeThickness: 3
          }).setOrigin(0.5, 0.5).setDepth(220).setVisible(false);
          this.contourTexts.push(lbl);
        }
      }
      this.rainDrops = [];
      for (let i = 0; i < 85; i++) {
        this.rainDrops.push({
          x: Math.random() * 1400,
          y: Math.random() * 900,
          len: 14 + Math.random() * 14,
          speed: 480 + Math.random() * 220
        });
      }
      this.setupInput();
      this.fitCameraToCity();
      this.resizeHandler = () => this.fitCameraToCity();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.syncSprites();
      this.renderWorld();
      this.hud.setReady();
      this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
    }
    fitCameraToCity() {
      const cam = this.cameras.main;
      if (!cam) return;
      const w = this.scale.width;
      const h = this.scale.height;
      const cityW = GRID_SIZE * TILE_W + 90;
      const cityH = GRID_SIZE * TILE_H + 170;
      const zoom = import_phaser.default.Math.Clamp(Math.min((w - 24) / cityW, (h - 90) / cityH), 0.52, 1.25);
      const centerPos = this.gridToScreen((GRID_SIZE - 1) / 2, (GRID_SIZE - 1) / 2, 1);
      cam.setZoom(zoom);
      cam.centerOn(centerPos.x, centerPos.y - 8);
    }
    setupInput() {
      const kb = this.input.keyboard;
      if (kb) {
        this.keys = {
          W: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          A: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          S: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          D: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          UP: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP),
          DOWN: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.DOWN),
          LEFT: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.LEFT),
          RIGHT: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.RIGHT)
        };
        const toolKeys = [
          ["ONE", "residential"],
          ["TWO", "well"],
          ["THREE", "drain"],
          ["FOUR", "granary"],
          ["FIVE", "dredge"],
          ["SIX", "rod"],
          ["SEVEN", "seal"],
          ["EIGHT", "demolish"]
        ];
        toolKeys.forEach(([k, tool]) => {
          kb.on(`keydown-${k}`, () => {
            if (this.sim.screen !== "playing") return;
            this.sim.selectedTool = tool;
            this.audio.playUiClick();
            this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
          });
        });
        kb.on("keydown-C", () => {
          if (this.sim.screen !== "playing") return;
          this.sim.contourOn = !this.sim.contourOn;
          this.audio.playUiClick();
          this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
        });
        kb.on("keydown-SPACE", () => {
          if (this.sim.screen !== "playing") return;
          this.sim.paused = !this.sim.paused;
          this.audio.playUiClick();
          this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
        });
        kb.on("keydown-M", () => {
          const muted = this.audio.toggleMute();
          this.hud.setMuted(muted);
        });
      }
      this.input.on("pointerdown", (ptr) => {
        if (this.sim.screen !== "playing") return;
        this.isDragging = true;
        this.dragMoved = false;
        this.dragStartX = ptr.x;
        this.dragStartY = ptr.y;
        this.camStartX = this.cameras.main.scrollX;
        this.camStartY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (ptr) => {
        if (this.sim.screen !== "playing") return;
        if (this.isDragging && ptr.isDown) {
          const dx = ptr.x - this.dragStartX;
          const dy = ptr.y - this.dragStartY;
          if (Math.hypot(dx, dy) > 8) {
            this.dragMoved = true;
            const zoom = this.cameras.main.zoom;
            this.cameras.main.scrollX = this.camStartX - dx / zoom;
            this.cameras.main.scrollY = this.camStartY - dy / zoom;
          }
        }
        const worldPt = this.cameras.main.getWorldPoint(ptr.x, ptr.y);
        const picked = this.screenToGrid(worldPt.x, worldPt.y);
        this.hoverTile = picked;
        if (picked) {
          this.sim.hoverTile = picked;
        }
        const showInsp = this.sim.selectedTool === "rod" || this.sim.contourOn;
        const tile = picked ? this.sim.getTile(picked.gx, picked.gy) : null;
        this.hud.updateInspector(tile, showInsp && !!tile);
      });
      this.input.on("pointerup", (ptr) => {
        if (this.sim.screen !== "playing") {
          this.isDragging = false;
          return;
        }
        if (!this.dragMoved) {
          const worldPt = this.cameras.main.getWorldPoint(ptr.x, ptr.y);
          const picked = this.screenToGrid(worldPt.x, worldPt.y);
          if (picked) {
            this.hoverTile = picked;
            this.sim.hoverTile = picked;
            this.sim.applyTool(picked.gx, picked.gy);
            this.processSimEvents();
            this.syncSprites();
            this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
            const tile = this.sim.getTile(picked.gx, picked.gy);
            this.hud.updateInspector(tile, this.sim.selectedTool === "rod" || this.sim.contourOn);
          }
        }
        this.isDragging = false;
        this.dragMoved = false;
      });
      this.input.on(
        "wheel",
        (_ptr, _objs, _dx, dy) => {
          if (this.sim.screen !== "playing") return;
          const cam = this.cameras.main;
          const nextZoom = import_phaser.default.Math.Clamp(cam.zoom - dy * 8e-4, 0.5, 1.55);
          cam.setZoom(nextZoom);
        }
      );
    }
    gridToScreen(gx, gy, elev) {
      return {
        x: (gx - gy) * (TILE_W / 2),
        y: (gx + gy) * (TILE_H / 2) - elev * ELEV_STEP
      };
    }
    screenToGrid(wx, wy) {
      for (let sum = (GRID_SIZE - 1) * 2; sum >= 0; sum--) {
        for (let gx = Math.min(sum, GRID_SIZE - 1); gx >= 0; gx--) {
          const gy = sum - gx;
          if (gy < 0 || gy >= GRID_SIZE) continue;
          const t = this.sim.grid[gy][gx];
          const c = this.gridToScreen(gx, gy, t.elevation);
          const dx = Math.abs(wx - c.x) / (TILE_W / 2);
          const dy = Math.abs(wy - c.y) / (TILE_H / 2);
          if (dx + dy <= 1.02) {
            return { gx, gy };
          }
        }
      }
      return null;
    }
    stepSimulation(dt) {
      this.sim.step(dt);
      this.processSimEvents();
      this.syncSprites();
      this.hud.update(this.sim.getSnapshot(), this.sim.getWeightUpgradeCost());
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.animTime += dt;
      if (this.sim.screen === "playing" && this.keys) {
        const panSpeed = 360 / this.cameras.main.zoom;
        let vx = 0;
        let vy = 0;
        if (this.keys.A.isDown || this.keys.LEFT.isDown) vx -= 1;
        if (this.keys.D.isDown || this.keys.RIGHT.isDown) vx += 1;
        if (this.keys.W.isDown || this.keys.UP.isDown) vy -= 1;
        if (this.keys.S.isDown || this.keys.DOWN.isDown) vy += 1;
        const pads = navigator.getGamepads ? navigator.getGamepads() : [];
        const pad = pads[0];
        if (pad) {
          if (Math.abs(pad.axes[0]) > 0.2) vx += pad.axes[0];
          if (Math.abs(pad.axes[1]) > 0.2) vy += pad.axes[1];
        }
        if (vx !== 0 || vy !== 0) {
          this.cameras.main.scrollX += vx * panSpeed * dt;
          this.cameras.main.scrollY += vy * panSpeed * dt;
        }
      }
      this.stepSimulation(dt);
      this.audio.setMonsoonRain(this.sim.screen === "playing" && !this.sim.paused && this.sim.season === "monsoon");
      this.updateFloatingMsgs(dt);
      this.renderWorld();
      this.renderMonsoonRain(dt);
    }
    processSimEvents() {
      const events = this.sim.consumeEvents();
      for (const ev of events) {
        if (ev.type === "toast" && ev.text) {
          this.hud.showToast(ev.text, ev.tone || "info");
        } else if (ev.type === "sfx") {
          switch (ev.sfx) {
            case "brick":
              this.audio.playBrickPlace();
              break;
            case "water":
              this.audio.playWaterPlace();
              break;
            case "dredge":
              this.audio.playDredge();
              break;
            case "seal":
              this.audio.playSealStamp();
              break;
            case "trade":
              this.audio.playTradeWin();
              break;
            case "flood":
              this.audio.playFloodAlert();
              break;
            case "error":
              this.audio.playError();
              break;
            case "ui":
              this.audio.playUiClick();
              break;
          }
        } else if (ev.type === "floatingText" && ev.gx !== void 0 && ev.gy !== void 0 && ev.text) {
          this.spawnFloatingText(ev.gx, ev.gy, ev.text, ev.color || "#fff6e5");
        } else if (ev.type === "end" && ev.outcome) {
          this.hud.showEndScreen(ev.outcome, this.sim.getSnapshot());
        }
      }
    }
    spawnFloatingText(gx, gy, text, color) {
      const t = this.sim.getTile(gx, gy);
      const pos = this.gridToScreen(gx, gy, t ? t.elevation : 1);
      const txt = this.add.text(pos.x, pos.y - 26, text, {
        fontFamily: "VarelaUI, sans-serif",
        fontSize: "14px",
        fontStyle: "bold",
        color,
        stroke: "#2a1a12",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(350);
      this.floatingMsgs.push({ text: txt, life: 1.35, maxLife: 1.35 });
    }
    updateFloatingMsgs(dt) {
      const kept = [];
      for (const m of this.floatingMsgs) {
        m.life -= dt;
        if (m.life <= 0) {
          m.text.destroy();
        } else {
          m.text.y -= 24 * dt;
          m.text.alpha = Math.min(1, m.life / (m.maxLife * 0.45));
          kept.push(m);
        }
      }
      this.floatingMsgs = kept;
    }
    syncSprites() {
      const activeKeys = /* @__PURE__ */ new Set();
      const activeFloods = /* @__PURE__ */ new Set();
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const t = this.sim.grid[gy][gx];
          const key = `${gx},${gy}`;
          const pos = this.gridToScreen(gx, gy, t.elevation);
          const depthBase = 20 + (gx + gy) * 6;
          if (t.building === "residential" || t.building === "well" || t.building === "granary") {
            activeKeys.add(key);
            let spr = this.buildingSprites.get(key);
            if (!spr || spr.texture.key !== t.building) {
              if (spr) spr.destroy();
              spr = this.add.image(pos.x, pos.y + 6, t.building);
              spr.setOrigin(0.5, 0.78);
              const scale = t.building === "granary" ? 0.37 : t.building === "well" ? 0.28 : 0.33;
              spr.setScale(scale);
              this.buildingSprites.set(key, spr);
            }
            spr.setPosition(pos.x, pos.y + (t.building === "well" ? 8 : 10));
            spr.setDepth(depthBase + 3);
          }
          if (t.floodLevel >= 30) {
            activeFloods.add(key);
            let badge = this.floodBadges.get(key);
            if (!badge) {
              const bg = this.add.circle(0, 0, 12, 14240312, 0.95);
              bg.setStrokeStyle(2, 16774624);
              const ico = this.add.text(0, 0, "\u{1F4A7}!", {
                fontFamily: "VarelaUI, sans-serif",
                fontSize: "11px",
                fontStyle: "bold",
                color: "#ffffff"
              }).setOrigin(0.5, 0.5);
              badge = this.add.container(pos.x, pos.y - 34, [bg, ico]);
              this.floodBadges.set(key, badge);
            }
            const bob = Math.sin(this.animTime * 6 + gx + gy) * 3.5;
            badge.setPosition(pos.x, pos.y - 36 + bob);
            badge.setDepth(300 + gx + gy);
          }
        }
      }
      for (const [k, spr] of this.buildingSprites.entries()) {
        if (!activeKeys.has(k)) {
          spr.destroy();
          this.buildingSprites.delete(k);
        }
      }
      for (const [k, badge] of this.floodBadges.entries()) {
        if (!activeFloods.has(k)) {
          badge.destroy();
          this.floodBadges.delete(k);
        }
      }
      const activeBargeIds = /* @__PURE__ */ new Set();
      for (const b of this.sim.barges) {
        activeBargeIds.add(b.id);
        let spr = this.bargeSprites.get(b.id);
        if (!spr) {
          spr = this.add.image(0, 0, "barge");
          spr.setOrigin(0.5, 0.65);
          spr.setScale(0.28);
          this.bargeSprites.set(b.id, spr);
        }
        const pos = this.gridToScreen(b.x, b.y, 0);
        const bob = Math.sin(this.animTime * 4 + b.id) * 2;
        spr.setPosition(pos.x, pos.y + 4 + bob);
        spr.setFlipX(false);
        spr.setAngle(b.pathIndex >= GRID_SIZE - 1 ? -14 : 0);
        spr.setDepth(24 + (b.x + b.y) * 6 + 4);
        if (b.stamped) {
          spr.setTint(16773577);
        } else {
          spr.clearTint();
        }
      }
      for (const [id, spr] of this.bargeSprites.entries()) {
        if (!activeBargeIds.has(id)) {
          spr.destroy();
          this.bargeSprites.delete(id);
        }
      }
      for (let i = 0; i < this.contourTexts.length; i++) {
        this.contourTexts[i].setVisible(this.sim.contourOn);
      }
    }
    renderWorld() {
      const g = this.terrainGfx;
      const ov = this.overlayGfx;
      g.clear();
      ov.clear();
      const isMonsoon = this.sim.season === "monsoon";
      const hw = TILE_W / 2;
      const hh = TILE_H / 2;
      for (let sum = 0; sum <= (GRID_SIZE - 1) * 2; sum++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const gy = sum - gx;
          if (gy < 0 || gy >= GRID_SIZE) continue;
          const t = this.sim.grid[gy][gx];
          const c = this.gridToScreen(gx, gy, t.elevation);
          if (t.isRiver) {
            this.drawCanalTile(g, t, c.x, c.y, hw, hh, isMonsoon);
          } else {
            this.drawLandTile(g, t, c.x, c.y, hw, hh, isMonsoon);
          }
          if (t.building === "drain") {
            this.drawDrainTile(g, t, c.x, c.y, hw, hh, isMonsoon);
          } else if (t.building === "wall") {
            this.drawWallTile(g, c.x, c.y, hw, hh);
          }
          if (!t.isRiver && t.floodLevel > 8) {
            const alpha = import_phaser.default.Math.Clamp(t.floodLevel / 100 * 0.65, 0.12, 0.65);
            ov.fillStyle(2987189, alpha);
            ov.beginPath();
            ov.moveTo(c.x, c.y - hh);
            ov.lineTo(c.x + hw, c.y);
            ov.lineTo(c.x, c.y + hh);
            ov.lineTo(c.x - hw, c.y);
            ov.closePath();
            ov.fillPath();
          }
          if (t.stamped && t.building !== "none") {
            ov.fillStyle(16239466, 0.95);
            ov.fillCircle(c.x, c.y + hh - 8, 4);
            ov.lineStyle(1.5, 4336414, 1);
            ov.strokeCircle(c.x, c.y + hh - 8, 4);
          }
          if (t.building === "residential" && !t.hasWater && t.floodLevel < 30) {
            ov.fillStyle(16106072, 0.9);
            ov.fillCircle(c.x + 18, c.y - 26, 6);
            ov.lineStyle(1.5, 2759186, 1);
            ov.strokeCircle(c.x + 18, c.y - 26, 6);
          }
          if (this.sim.contourOn && !t.isRiver && t.flowDir) {
            this.drawSlopeArrow(ov, c.x, c.y, t.flowDir.dx, t.flowDir.dy, t.isDrained ? 6279630 : 16037480);
          }
        }
      }
      if (this.hoverTile && this.sim.screen === "playing") {
        const ht = this.sim.getTile(this.hoverTile.gx, this.hoverTile.gy);
        if (ht) {
          const hc = this.gridToScreen(ht.gx, ht.gy, ht.elevation);
          const tool = this.sim.selectedTool;
          if (tool === "well") {
            for (let dy = -2; dy <= 2; dy++) {
              for (let dx = -2; dx <= 2; dx++) {
                if (Math.abs(dx) + Math.abs(dy) > 2) continue;
                const nt = this.sim.getTile(ht.gx + dx, ht.gy + dy);
                if (!nt || nt.isRiver) continue;
                const nc = this.gridToScreen(nt.gx, nt.gy, nt.elevation);
                ov.fillStyle(6279630, 0.2);
                ov.beginPath();
                ov.moveTo(nc.x, nc.y - hh);
                ov.lineTo(nc.x + hw, nc.y);
                ov.lineTo(nc.x, nc.y + hh);
                ov.lineTo(nc.x - hw, nc.y);
                ov.closePath();
                ov.fillPath();
              }
            }
          }
          ov.lineStyle(2.5, tool === "demolish" ? 16743531 : 16774097, 0.95);
          ov.beginPath();
          ov.moveTo(hc.x, hc.y - hh);
          ov.lineTo(hc.x + hw, hc.y);
          ov.lineTo(hc.x, hc.y + hh);
          ov.lineTo(hc.x - hw, hc.y);
          ov.closePath();
          ov.strokePath();
        }
      }
    }
    drawLandTile(g, t, x, y, hw, hh, isMonsoon) {
      const baseDepth = t.elevation * ELEV_STEP + 14;
      const topColors = isMonsoon ? [3894382, 11043924, 12097122, 13084532] : [2853518, 13937006, 14859396, 15585436];
      const topCol = topColors[t.elevation] || 14859396;
      const leftCol = isMonsoon ? 9393460 : 11890243;
      const rightCol = isMonsoon ? 6895392 : 9062699;
      g.fillStyle(leftCol, 1);
      g.beginPath();
      g.moveTo(x - hw, y);
      g.lineTo(x, y + hh);
      g.lineTo(x, y + hh + baseDepth);
      g.lineTo(x - hw, y + baseDepth);
      g.closePath();
      g.fillPath();
      g.fillStyle(rightCol, 1);
      g.beginPath();
      g.moveTo(x, y + hh);
      g.lineTo(x + hw, y);
      g.lineTo(x + hw, y + baseDepth);
      g.lineTo(x, y + hh + baseDepth);
      g.closePath();
      g.fillPath();
      g.fillStyle(topCol, 1);
      g.beginPath();
      g.moveTo(x, y - hh);
      g.lineTo(x + hw, y);
      g.lineTo(x, y + hh);
      g.lineTo(x - hw, y);
      g.closePath();
      g.fillPath();
      g.lineStyle(1, 10251588, 0.45);
      g.strokePath();
    }
    drawCanalTile(g, t, x, y, hw, hh, isMonsoon) {
      const depth = 12;
      const waterCol = isMonsoon ? 2125690 : 2920084;
      const waveShift = Math.sin(this.animTime * 2.8 + t.gx * 0.7 + t.gy * 0.7) * 2.5;
      g.fillStyle(7030061, 1);
      g.beginPath();
      g.moveTo(x - hw, y);
      g.lineTo(x, y + hh);
      g.lineTo(x, y + hh + depth);
      g.lineTo(x - hw, y + depth);
      g.closePath();
      g.fillPath();
      g.fillStyle(5189918, 1);
      g.beginPath();
      g.moveTo(x, y + hh);
      g.lineTo(x + hw, y);
      g.lineTo(x + hw, y + depth);
      g.lineTo(x, y + hh + depth);
      g.closePath();
      g.fillPath();
      g.fillStyle(waterCol, 1);
      g.beginPath();
      g.moveTo(x, y - hh);
      g.lineTo(x + hw, y);
      g.lineTo(x, y + hh);
      g.lineTo(x - hw, y);
      g.closePath();
      g.fillPath();
      if (t.silt > 18) {
        const siltAlpha = import_phaser.default.Math.Clamp((t.silt - 15) / 85, 0.12, 0.85);
        g.fillStyle(12093001, siltAlpha);
        g.fillEllipse(x, y, hw * 1.15 * (t.silt / 100), hh * 1.05 * (t.silt / 100));
      }
      g.lineStyle(1.5, 8184800, 0.48);
      g.beginPath();
      g.moveTo(x - 14 + waveShift, y - 3);
      g.lineTo(x + 12 + waveShift, y + 4);
      g.strokePath();
      if (t.silt >= 65) {
        g.lineStyle(2, 16037480, 0.85);
        g.strokeCircle(x, y, 10);
      }
    }
    drawDrainTile(g, t, x, y, hw, hh, isMonsoon) {
      g.fillStyle(10242089, 0.95);
      g.beginPath();
      g.moveTo(x, y - hh * 0.56);
      g.lineTo(x + hw * 0.56, y);
      g.lineTo(x, y + hh * 0.56);
      g.lineTo(x - hw * 0.56, y);
      g.closePath();
      g.fillPath();
      const dirs = [
        [1, 0, hw * 0.5, hh * 0.5],
        [-1, 0, -hw * 0.5, -hh * 0.5],
        [0, 1, -hw * 0.5, hh * 0.5],
        [0, -1, hw * 0.5, -hh * 0.5]
      ];
      const waterColor = t.isDrained ? isMonsoon ? 6484203 : 4113087 : 7227960;
      g.lineStyle(7, 8008732, 1);
      for (const [dx, dy, ox, oy] of dirs) {
        const n = this.sim.getTile(t.gx + dx, t.gy + dy);
        if (n && (n.building === "drain" || n.isRiver)) {
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x + ox, y + oy);
          g.strokePath();
        }
      }
      g.lineStyle(3.5, waterColor, 0.95);
      for (const [dx, dy, ox, oy] of dirs) {
        const n = this.sim.getTile(t.gx + dx, t.gy + dy);
        if (n && (n.building === "drain" || n.isRiver)) {
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(x + ox, y + oy);
          g.strokePath();
        }
      }
      if (t.isDrained && t.flowDir) {
        const pulse = (this.animTime * (isMonsoon ? 2.6 : 1.3) + (t.gx + t.gy) * 0.25) % 1;
        const sx = (t.flowDir.dx - t.flowDir.dy) * (hw * 0.5);
        const sy = (t.flowDir.dx + t.flowDir.dy) * (hh * 0.5);
        g.fillStyle(12910590, 0.95);
        g.fillCircle(x + sx * (pulse - 0.35), y + sy * (pulse - 0.35), 2.8);
      } else if (!t.isDrained) {
        g.fillStyle(16098882, 0.95);
        g.fillCircle(x, y, 4);
      }
    }
    drawWallTile(g, x, y, hw, hh) {
      const h = 14;
      g.fillStyle(12079667, 1);
      g.beginPath();
      g.moveTo(x - hw * 0.72, y);
      g.lineTo(x, y + hh * 0.72);
      g.lineTo(x, y + hh * 0.72 - h);
      g.lineTo(x - hw * 0.72, y - h);
      g.closePath();
      g.fillPath();
      g.fillStyle(8861727, 1);
      g.beginPath();
      g.moveTo(x, y + hh * 0.72);
      g.lineTo(x + hw * 0.72, y);
      g.lineTo(x + hw * 0.72, y - h);
      g.lineTo(x, y + hh * 0.72 - h);
      g.closePath();
      g.fillPath();
      g.fillStyle(14255954, 1);
      g.beginPath();
      g.moveTo(x, y - hh * 0.72 - h);
      g.lineTo(x + hw * 0.72, y - h);
      g.lineTo(x, y + hh * 0.72 - h);
      g.lineTo(x - hw * 0.72, y - h);
      g.closePath();
      g.fillPath();
    }
    drawSlopeArrow(g, x, y, dx, dy, color) {
      const vx = (dx - dy) * 14;
      const vy = (dx + dy) * 7;
      const ex = x + vx;
      const ey = y + vy + 8;
      g.lineStyle(2, color, 0.9);
      g.beginPath();
      g.moveTo(x, y + 8);
      g.lineTo(ex, ey);
      g.strokePath();
      g.fillStyle(color, 0.95);
      g.fillCircle(ex, ey, 2.5);
    }
    renderMonsoonRain(dt) {
      const g = this.rainGfx;
      g.clear();
      if (this.sim.season !== "monsoon" || this.sim.screen !== "playing") return;
      const w = this.scale.width;
      const h = this.scale.height;
      g.fillStyle(1456199, 0.14);
      g.fillRect(0, 0, w, h);
      g.lineStyle(1.4, 12120319, 0.45);
      for (const r of this.rainDrops) {
        if (!this.sim.paused) {
          r.y += r.speed * dt;
          r.x -= r.speed * 0.22 * dt;
          if (r.y > h + 20) {
            r.y = -20;
            r.x = Math.random() * (w + 180);
          }
          if (r.x < -30) {
            r.x = w + 30;
          }
        }
        g.beginPath();
        g.moveTo(r.x, r.y);
        g.lineTo(r.x - r.len * 0.22, r.y + r.len);
        g.strokePath();
      }
    }
  };

  // src/simulation.ts
  var CitySimulation = class {
    grid = [];
    canalPath = [];
    barges = [];
    screen = "title";
    score = 0;
    // Trade Prosperity
    health = 85;
    bricks = 185;
    population = 0;
    monsoonCycle = 1;
    season = "dry";
    seasonTimer = DRY_DURATION;
    weightTier = 1;
    // 1..3
    brickCompliance = 80;
    contourOn = false;
    selectedTool = "residential";
    paused = false;
    endless = false;
    hoverTile = { gx: 5, gy: 5 };
    nextBargeId = 1;
    bargeSpawnTimer = 3.5;
    incomeTimer = 0;
    floodAlertCooldown = 0;
    events = [];
    constructor() {
      this.reset("title");
    }
    reset(initialScreen = "playing") {
      this.screen = initialScreen;
      this.score = 0;
      this.health = 85;
      this.bricks = 185;
      this.population = 0;
      this.monsoonCycle = 1;
      this.season = "dry";
      this.seasonTimer = DRY_DURATION;
      this.weightTier = 1;
      this.brickCompliance = 82;
      this.paused = false;
      this.endless = false;
      this.barges = [];
      this.bargeSpawnTimer = 2.5;
      this.incomeTimer = 0;
      this.floodAlertCooldown = 0;
      this.events = [];
      this.buildTerrain();
      this.seedStarterCity();
      this.recomputeNetworks();
      this.spawnBarge();
    }
    buildTerrain() {
      this.grid = [];
      this.canalPath = [];
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        const row = [];
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const isRiver = gx === GRID_SIZE - 1 || gy === GRID_SIZE - 1;
          let elevation = 1;
          if (isRiver) {
            elevation = 0;
          } else if (gx <= 3 && gy <= 4) {
            elevation = 3;
          } else if (gx <= 7 && gy <= 8) {
            elevation = 2;
          } else {
            elevation = 1;
          }
          row.push({
            gx,
            gy,
            elevation,
            isRiver,
            building: "none",
            silt: isRiver ? (gx + gy) % 4 === 0 ? 28 : 10 : 0,
            floodLevel: 0,
            hasWater: false,
            isDrained: false,
            flowDir: null,
            stamped: false
          });
        }
        this.grid.push(row);
      }
      for (let gx = 0; gx < GRID_SIZE; gx++) {
        this.canalPath.push({ gx, gy: GRID_SIZE - 1 });
      }
      for (let gy = GRID_SIZE - 2; gy >= 0; gy--) {
        this.canalPath.push({ gx: GRID_SIZE - 1, gy });
      }
    }
    seedStarterCity() {
      this.grid[2][2].building = "granary";
      this.grid[2][2].stamped = true;
      this.grid[5][5].building = "residential";
      this.grid[5][5].stamped = true;
      this.grid[5][7].building = "residential";
      this.grid[4][6].building = "well";
      for (let gx = 5; gx <= 10; gx++) {
        this.grid[6][gx].building = "drain";
      }
      this.grid[8][10].building = "wall";
      this.grid[9][10].building = "wall";
    }
    getTile(gx, gy) {
      if (gx < 0 || gy < 0 || gx >= GRID_SIZE || gy >= GRID_SIZE) return null;
      return this.grid[gy][gx];
    }
    consumeEvents() {
      if (this.events.length === 0) return [];
      const copy = this.events;
      this.events = [];
      return copy;
    }
    emit(ev) {
      this.events.push(ev);
    }
    getWeightUpgradeCost() {
      return this.weightTier === 1 ? 65 : this.weightTier === 2 ? 110 : 0;
    }
    getWeightScore() {
      let granaries = 0;
      let stampedCount = 0;
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const t = this.grid[gy][gx];
          if (t.building === "granary") granaries++;
          if (t.stamped) stampedCount++;
        }
      }
      return this.weightTier * 10 + granaries * 4 + Math.min(12, stampedCount * 2);
    }
    recomputeNetworks() {
      const dirs = [
        { dx: 1, dy: 0 },
        { dx: -1, dy: 0 },
        { dx: 0, dy: 1 },
        { dx: 0, dy: -1 }
      ];
      const wells = [];
      let pop = 0;
      let totalBuilt = 0;
      let stampedBuilt = 0;
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const t = this.grid[gy][gx];
          t.hasWater = false;
          t.isDrained = false;
          t.flowDir = null;
          if (t.building === "well") wells.push(t);
          if (t.building === "residential") pop += 20;
          if (t.building !== "none") {
            totalBuilt++;
            if (t.stamped) stampedBuilt++;
          }
          if (!t.isRiver) {
            let bestDir = null;
            let bestScore = t.elevation * 100 - (gx + gy);
            for (const d of dirs) {
              const n = this.getTile(gx + d.dx, gy + d.dy);
              if (!n) continue;
              const nScore = n.elevation * 100 - (n.gx + n.gy);
              if (n.elevation < t.elevation || n.elevation === t.elevation && nScore < bestScore) {
                if (nScore < bestScore) {
                  bestScore = nScore;
                  bestDir = d;
                }
              }
            }
            t.flowDir = bestDir;
          }
        }
      }
      this.population = pop;
      this.brickCompliance = totalBuilt === 0 ? 100 : Math.min(100, Math.round(70 + stampedBuilt / totalBuilt * 30));
      for (const w of wells) {
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            if (Math.abs(dx) + Math.abs(dy) > 2) continue;
            const n = this.getTile(w.gx + dx, w.gy + dy);
            if (n && !n.isRiver) n.hasWater = true;
          }
        }
      }
      const queue = [];
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const t = this.grid[gy][gx];
          if (t.isRiver && t.silt < 75) {
            t.isDrained = true;
            queue.push(t);
          }
        }
      }
      let head = 0;
      while (head < queue.length) {
        const cur = queue[head++];
        for (const d of dirs) {
          const up = this.getTile(cur.gx + d.dx, cur.gy + d.dy);
          if (!up || up.isRiver || up.isDrained) continue;
          if (up.building === "drain" && up.elevation >= cur.elevation) {
            up.isDrained = true;
            up.flowDir = { dx: cur.gx - up.gx, dy: cur.gy - up.gy };
            queue.push(up);
          }
        }
      }
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const t = this.grid[gy][gx];
          if (t.isRiver || t.building === "drain") continue;
          for (const d of dirs) {
            const n = this.getTile(gx + d.dx, gy + d.dy);
            if (!n) continue;
            if (n.isDrained && n.elevation <= t.elevation && (n.building === "drain" || n.isRiver)) {
              t.isDrained = true;
              break;
            }
          }
        }
      }
    }
    applyTool(gx, gy) {
      if (this.screen !== "playing" || this.paused) return false;
      const t = this.getTile(gx, gy);
      if (!t) return false;
      const tool = this.selectedTool;
      if (tool === "rod") {
        this.hoverTile = { gx, gy };
        this.emit({ type: "sfx", sfx: "ui" });
        return true;
      }
      if (tool === "demolish") {
        if (t.isRiver || t.building === "none") {
          this.emit({ type: "sfx", sfx: "error" });
          return false;
        }
        const refundMap = {
          none: 0,
          residential: 15,
          well: 20,
          drain: 8,
          granary: 38,
          wall: 10
        };
        const refund = refundMap[t.building] || 0;
        t.building = "none";
        t.stamped = false;
        this.bricks += refund;
        this.recomputeNetworks();
        this.emit({ type: "sfx", sfx: "brick" });
        this.emit({ type: "floatingText", gx, gy, text: `+${refund}\u{1F9F1}`, color: "#f4b668" });
        return true;
      }
      if (tool === "dredge") {
        const cost2 = TOOL_COSTS.dredge;
        if (t.isRiver) {
          if (t.silt <= 5) {
            this.emit({ type: "toast", text: "This canal section is already clear.", tone: "info" });
            this.emit({ type: "sfx", sfx: "ui" });
            return false;
          }
          if (this.bricks < cost2) {
            this.emit({ type: "toast", text: `Need ${cost2} bricks to dredge canal.`, tone: "warn" });
            this.emit({ type: "sfx", sfx: "error" });
            return false;
          }
          this.bricks -= cost2;
          t.silt = 0;
          const n1 = this.getTile(gx + 1, gy);
          const n2 = this.getTile(gx - 1, gy);
          const n3 = this.getTile(gx, gy + 1);
          const n4 = this.getTile(gx, gy - 1);
          [n1, n2, n3, n4].forEach((n) => {
            if (n && n.isRiver) n.silt = Math.max(0, n.silt - 35);
          });
          this.recomputeNetworks();
          this.emit({ type: "sfx", sfx: "dredge" });
          this.emit({ type: "floatingText", gx, gy, text: "Dredged!", color: "#5fd1ce" });
          return true;
        } else {
          if (t.building !== "none") {
            this.emit({ type: "toast", text: "Click a silted canal tile to dredge, or empty bank for wall.", tone: "info" });
            this.emit({ type: "sfx", sfx: "error" });
            return false;
          }
          if (this.bricks < cost2) {
            this.emit({ type: "toast", text: `Need ${cost2} bricks for embankment wall.`, tone: "warn" });
            this.emit({ type: "sfx", sfx: "error" });
            return false;
          }
          this.bricks -= cost2;
          t.building = "wall";
          t.floodLevel = Math.max(0, t.floodLevel - 30);
          this.recomputeNetworks();
          this.emit({ type: "sfx", sfx: "brick" });
          this.emit({ type: "floatingText", gx, gy, text: "Bank Wall", color: "#f3e2c3" });
          return true;
        }
      }
      if (tool === "seal") {
        for (const b of this.barges) {
          const seg = this.canalPath[Math.min(this.canalPath.length - 1, Math.floor(b.pathIndex))];
          if (seg && Math.abs(seg.gx - gx) <= 1 && Math.abs(seg.gy - gy) <= 1 && !b.stamped) {
            b.stamped = true;
            this.emit({ type: "sfx", sfx: "seal" });
            this.emit({ type: "floatingText", gx: seg.gx, gy: seg.gy, text: "Seal Stamped!", color: "#f7cb6a" });
            this.emit({ type: "toast", text: "Trade barge stamped with official Harappan weights (+6 Bid Power)!", tone: "good" });
            return true;
          }
        }
        if (!t.isRiver && t.building !== "none" && !t.stamped) {
          const stampCost = 20;
          if (this.bricks < stampCost) {
            this.emit({ type: "toast", text: `Need ${stampCost} bricks to inspect & stamp 1:2:4 bricks.`, tone: "warn" });
            this.emit({ type: "sfx", sfx: "error" });
            return false;
          }
          this.bricks -= stampCost;
          t.stamped = true;
          this.recomputeNetworks();
          this.emit({ type: "sfx", sfx: "seal" });
          this.emit({ type: "floatingText", gx, gy, text: "1:2:4 Sealed", color: "#f7cb6a" });
          return true;
        }
        const upCost = this.getWeightUpgradeCost();
        if (upCost === 0) {
          this.emit({ type: "toast", text: "Stone Weights are at Max Tier III! Stamp buildings or passing barges.", tone: "info" });
          this.emit({ type: "sfx", sfx: "ui" });
          return false;
        }
        if (this.bricks < upCost) {
          this.emit({ type: "toast", text: `Need ${upCost} bricks to upgrade Stone Weights to Tier ${this.weightTier + 1}.`, tone: "warn" });
          this.emit({ type: "sfx", sfx: "error" });
          return false;
        }
        this.bricks -= upCost;
        this.weightTier++;
        this.emit({ type: "sfx", sfx: "seal" });
        this.emit({ type: "floatingText", gx, gy, text: `Weights Tier ${this.weightTier}!`, color: "#f7cb6a" });
        this.emit({
          type: "toast",
          text: `Standardized Stone Weights upgraded to Tier ${this.weightTier}! Outbid tougher rival traders.`,
          tone: "good"
        });
        return true;
      }
      if (t.isRiver) {
        this.emit({ type: "toast", text: "Cannot build on the river! Use Dredge (5) on canal tiles.", tone: "warn" });
        this.emit({ type: "sfx", sfx: "error" });
        return false;
      }
      if (t.building !== "none") {
        this.emit({ type: "toast", text: "Tile occupied. Use Clear (8) first.", tone: "warn" });
        this.emit({ type: "sfx", sfx: "error" });
        return false;
      }
      const cost = TOOL_COSTS[tool];
      if (this.bricks < cost) {
        this.emit({ type: "toast", text: `Not enough bricks (need ${cost}\u{1F9F1}).`, tone: "warn" });
        this.emit({ type: "sfx", sfx: "error" });
        return false;
      }
      this.bricks -= cost;
      t.building = tool;
      t.stamped = false;
      this.recomputeNetworks();
      if (tool === "drain" || tool === "well") {
        this.emit({ type: "sfx", sfx: "water" });
      } else {
        this.emit({ type: "sfx", sfx: "brick" });
      }
      if (tool === "granary" && t.elevation < 2) {
        this.emit({
          type: "toast",
          text: "Tip: Granaries work best on E2\u2013E3 high ground above monsoon floods!",
          tone: "info"
        });
      } else if (tool === "drain" && !t.isDrained) {
        this.emit({
          type: "toast",
          text: "Connect drains downhill toward the E0 canal so water flows out by gravity!",
          tone: "info"
        });
      }
      this.emit({ type: "floatingText", gx, gy, text: `-${cost}\u{1F9F1}`, color: "#f3e2c3" });
      return true;
    }
    spawnBarge() {
      if (this.barges.length >= 3) return;
      const rivalBase = 10 + this.monsoonCycle * 4 + Math.floor(Math.random() * 5);
      this.barges.push({
        id: this.nextBargeId++,
        pathIndex: 0,
        speed: 1.15,
        baseValue: 95 + this.monsoonCycle * 20,
        rivalBid: rivalBase,
        stamped: false,
        resolved: false,
        outbidWon: false,
        x: this.canalPath[0].gx,
        y: this.canalPath[0].gy
      });
    }
    triggerMonsoonNow() {
      this.season = "monsoon";
      this.seasonTimer = MONSOON_DURATION;
      this.emit({
        type: "toast",
        text: `Monsoon Cycle ${this.monsoonCycle} arrives! Gravity drains are now under heavy rain test.`,
        tone: "warn"
      });
    }
    step(dt) {
      if (this.screen === "title") {
        this.updateBarges(dt, true);
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      this.floodAlertCooldown = Math.max(0, this.floodAlertCooldown - dt);
      this.seasonTimer -= dt;
      if (this.seasonTimer <= 0) {
        if (this.season === "dry") {
          this.season = "monsoon";
          this.seasonTimer = MONSOON_DURATION;
          this.emit({
            type: "toast",
            text: `Monsoon Cycle ${this.monsoonCycle} has begun! Keep drains flowing & canals dredged.`,
            tone: "warn"
          });
        } else {
          this.season = "dry";
          this.monsoonCycle++;
          this.seasonTimer = DRY_DURATION;
          const cycleBonus = 40 + this.monsoonCycle * 10;
          this.bricks += cycleBonus;
          this.emit({
            type: "toast",
            text: `Monsoon passed! Dry Season Cycle ${this.monsoonCycle} (+${cycleBonus}\u{1F9F1} harvest).`,
            tone: "good"
          });
          this.emit({ type: "sfx", sfx: "trade" });
        }
      }
      let floodingTiles = 0;
      let healthyHouses = 0;
      let totalHouses = 0;
      let granariesHigh = 0;
      let siltChanged = false;
      const isMonsoon = this.season === "monsoon";
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const t = this.grid[gy][gx];
          if (t.isRiver) {
            const prevBlocked = t.silt >= 75;
            const siltRate = isMonsoon ? 2.4 : 0.75;
            const segFactor = (gx * 3 + gy * 5) % 3 === 0 ? 1.35 : 0.7;
            t.silt = Math.min(100, t.silt + siltRate * segFactor * dt);
            if (!prevBlocked && t.silt >= 75) siltChanged = true;
            continue;
          }
          if (t.building === "granary" && t.elevation >= 2) {
            granariesHigh++;
          }
          const hasWallProtect = t.elevation > 1 || t.building === "wall" || this.hasAdjacentBuilding(gx, gy, "wall");
          if (isMonsoon) {
            if (t.isDrained) {
              t.floodLevel = Math.max(0, t.floodLevel - 10 * dt);
            } else if (t.building === "residential") {
              const elevFactor = t.elevation === 1 ? hasWallProtect ? 0.9 : 1.45 : 0.85;
              t.floodLevel = Math.min(100, t.floodLevel + 13 * elevFactor * dt);
            } else if (t.elevation === 1 && !hasWallProtect && t.building !== "none") {
              t.floodLevel = Math.min(100, t.floodLevel + 8 * dt);
            } else {
              t.floodLevel = Math.max(0, t.floodLevel - 4 * dt);
            }
          } else {
            if (t.isDrained) {
              t.floodLevel = Math.max(0, t.floodLevel - 18 * dt);
            } else if (t.building === "residential") {
              t.floodLevel = Math.min(34, t.floodLevel + 2.2 * dt);
            } else {
              t.floodLevel = Math.max(0, t.floodLevel - 12 * dt);
            }
          }
          if (t.floodLevel >= 30) {
            floodingTiles++;
          }
          if (t.building === "residential") {
            totalHouses++;
            if (t.hasWater && t.isDrained && t.floodLevel < 25) {
              healthyHouses++;
            }
          }
        }
      }
      if (siltChanged) {
        this.recomputeNetworks();
      }
      const resilience = Math.max(0.45, 1 - granariesHigh * 0.14);
      if (floodingTiles > 0) {
        this.health = Math.max(0, this.health - floodingTiles * 1.15 * resilience * dt);
        if (this.floodAlertCooldown <= 0 && isMonsoon) {
          this.floodAlertCooldown = 6;
          this.emit({ type: "sfx", sfx: "flood" });
          this.emit({
            type: "toast",
            text: `${floodingTiles} ward tile(s) flooding! Build downhill Covered Drains to the E0 canal.`,
            tone: "warn"
          });
        }
      } else if (healthyHouses > 0) {
        this.health = Math.min(100, this.health + (0.9 + healthyHouses * 0.25) * dt);
      }
      this.incomeTimer += dt;
      if (this.incomeTimer >= 4) {
        this.incomeTimer -= 4;
        const brickIncome = 6 + healthyHouses * 4 + (totalHouses - healthyHouses) * 1;
        this.bricks += brickIncome;
      }
      this.bargeSpawnTimer -= dt;
      if (this.bargeSpawnTimer <= 0) {
        this.bargeSpawnTimer = isMonsoon ? 13 : 9;
        this.spawnBarge();
      }
      this.updateBarges(dt, false);
      if (this.health <= 0) {
        this.health = 0;
        this.screen = "gameover";
        this.emit({ type: "end", outcome: "gameover" });
      } else if (!this.endless && this.score >= TARGET_PROSPERITY) {
        this.screen = "victory";
        this.emit({ type: "end", outcome: "victory" });
      }
    }
    hasAdjacentBuilding(gx, gy, type) {
      const dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
      for (const [dx, dy] of dirs) {
        const n = this.getTile(gx + dx, gy + dy);
        if (n && n.building === type) return true;
      }
      return false;
    }
    updateBarges(dt, ambientOnly) {
      const maxIdx = this.canalPath.length - 1;
      const remaining = [];
      for (const b of this.barges) {
        const idx = Math.min(maxIdx, Math.floor(b.pathIndex));
        const tile = this.getTile(this.canalPath[idx].gx, this.canalPath[idx].gy);
        const silt = tile ? tile.silt : 0;
        let speedMult = 1;
        if (!ambientOnly) {
          if (silt >= 75) speedMult = 0.08;
          else if (silt >= 45) speedMult = 0.45;
        }
        b.pathIndex += b.speed * speedMult * dt;
        if (b.pathIndex >= maxIdx) {
          if (ambientOnly) {
            b.pathIndex = 0;
            remaining.push(b);
          }
          continue;
        }
        const i0 = Math.floor(b.pathIndex);
        const i1 = Math.min(maxIdx, i0 + 1);
        const frac = b.pathIndex - i0;
        b.x = this.canalPath[i0].gx + (this.canalPath[i1].gx - this.canalPath[i0].gx) * frac;
        b.y = this.canalPath[i0].gy + (this.canalPath[i1].gy - this.canalPath[i0].gy) * frac;
        if (!ambientOnly && !b.resolved && b.pathIndex >= 10.5) {
          b.resolved = true;
          const myScore = this.getWeightScore() + (b.stamped ? 6 : 0);
          const granaryBonus = 1 + this.countBuilding("granary") * 0.25;
          const complianceMult = this.brickCompliance / 100;
          if (myScore >= b.rivalBid) {
            b.outbidWon = true;
            const prosperityGain = Math.round(b.baseValue * granaryBonus * complianceMult);
            const brickGain = Math.round(32 + this.weightTier * 14);
            this.score += prosperityGain;
            this.bricks += brickGain;
            this.emit({ type: "sfx", sfx: "trade" });
            this.emit({
              type: "floatingText",
              gx: Math.round(b.x),
              gy: Math.round(b.y),
              text: `+${prosperityGain} Trade \xB7 +${brickGain}\u{1F9F1}`,
              color: "#f7cb6a"
            });
            this.emit({
              type: "toast",
              text: `Outbid Rival (${myScore} vs ${b.rivalBid})! Seal-stamped barge earned +${prosperityGain} Prosperity.`,
              tone: "good"
            });
          } else {
            const partial = Math.round(b.baseValue * 0.35);
            this.score += partial;
            this.bricks += 15;
            this.emit({
              type: "floatingText",
              gx: Math.round(b.x),
              gy: Math.round(b.y),
              text: `Outbid! +${partial} Trade`,
              color: "#e2c598"
            });
            this.emit({
              type: "toast",
              text: `Rival outbid you (${myScore} vs ${b.rivalBid}). Upgrade Stone Weights or Stamp Barges (7)!`,
              tone: "info"
            });
          }
        }
        remaining.push(b);
      }
      this.barges = remaining;
    }
    countBuilding(type) {
      let c = 0;
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          if (this.grid[gy][gx].building === type) c++;
        }
      }
      return c;
    }
    getSnapshot() {
      let floodingCount = 0;
      let siltedCount = 0;
      for (let gy = 0; gy < GRID_SIZE; gy++) {
        for (let gx = 0; gx < GRID_SIZE; gx++) {
          const t = this.grid[gy][gx];
          if (t.floodLevel >= 30) floodingCount++;
          if (t.isRiver && t.silt >= 55) siltedCount++;
        }
      }
      return {
        screen: this.screen,
        score: this.score,
        lives: Math.ceil(this.health),
        health: Math.round(this.health),
        bricks: Math.floor(this.bricks),
        population: this.population,
        monsoonCycle: this.monsoonCycle,
        season: this.season,
        seasonTimer: Math.max(0, Math.ceil(this.seasonTimer)),
        weightTier: this.weightTier,
        brickCompliance: this.brickCompliance,
        floodingCount,
        siltedCount,
        contourOn: this.contourOn,
        selectedTool: this.selectedTool,
        paused: this.paused,
        endless: this.endless,
        player: {
          gx: this.hoverTile.gx,
          gy: this.hoverTile.gy,
          tool: this.selectedTool
        }
      };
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
    const sim = new CitySimulation();
    const audio = new IndusAudio();
    let sceneRef = null;
    const hud = new HudController({
      onStart: () => {
        audio.unlockAndStart().catch(() => {
        });
        sim.screen = "playing";
        hud.setMuted(audio.isMuted());
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
        hud.showToast(
          "Build Houses (1), Wells (2), and downhill Covered Drains (3) to the E0 Canal!",
          "info"
        );
      },
      onRestart: () => {
        audio.unlockAndStart().catch(() => {
        });
        sim.reset("playing");
        sceneRef?.syncSprites();
        sceneRef?.fitCameraToCity();
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
        hud.showToast("New Harappan city grid ready! Plan for the Monsoon.", "info");
      },
      onContinueEndless: () => {
        sim.endless = true;
        sim.screen = "playing";
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
        hud.showToast("Endless Civic Planner mode active \u2014 expand your Indus metropolis!", "good");
      },
      onSelectTool: (tool) => {
        sim.selectedTool = tool;
        audio.playUiClick();
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
        if (tool === "rod") {
          hud.showToast("Copper Leveling Rod: Hover or tap any tile to inspect elevation & flow.", "info");
        } else if (tool === "seal") {
          hud.showToast("Surveyor Seal: Click a barge or building to stamp, or empty tile to upgrade Weights.", "info");
        }
      },
      onToggleContour: () => {
        sim.contourOn = !sim.contourOn;
        audio.playUiClick();
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      },
      onTogglePause: () => {
        sim.paused = !sim.paused;
        audio.playUiClick();
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      },
      onToggleMute: () => {
        const muted = audio.toggleMute();
        hud.setMuted(muted);
      }
    });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#4a3121",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [CityScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.registry.set("sim", sim);
    game.registry.set("audio", audio);
    game.registry.set("hud", hud);
    game.events.once("ready", () => {
      sceneRef = game.scene.getScene("CityScene");
    });
    window.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds * 20));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          if (sceneRef) {
            sceneRef.stepSimulation(dt);
          } else {
            sim.step(dt);
          }
        }
      },
      pause() {
        sim.paused = true;
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      },
      resume() {
        sim.paused = false;
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      },
      startGame() {
        sim.screen = "playing";
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      },
      restartGame() {
        sim.reset("playing");
        sceneRef?.syncSprites();
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      },
      selectTool(tool) {
        sim.selectedTool = tool;
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      },
      toggleContour() {
        sim.contourOn = !sim.contourOn;
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      },
      placeAt(gx, gy) {
        const ok = sim.applyTool(gx, gy);
        sceneRef?.syncSprites();
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
        return ok;
      },
      triggerMonsoon() {
        sim.triggerMonsoonNow();
        sceneRef?.syncSprites();
        hud.update(sim.getSnapshot(), sim.getWeightUpgradeCost());
      }
    };
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLU5qcU51bS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3R5cGVzLnRzIiwgIi4uL3NyYy9odWQudHMiLCAiLi4vc3JjL3NjZW5lcy9DaXR5U2NlbmUudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgSW5kdXNBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vaHVkJztcbmltcG9ydCB7IENpdHlTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0NpdHlTY2VuZSc7XG5pbXBvcnQgeyBDaXR5U2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBUb29sVHlwZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBJZ25vcmUgZm9udCBsb2FkaW5nIGVycm9ycyBhbmQgcHJvY2VlZCB3aXRoIGZhbGxiYWNrXG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IENpdHlTaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEluZHVzQXVkaW8oKTtcblxuICBsZXQgc2NlbmVSZWY6IENpdHlTY2VuZSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHtcbiAgICBvblN0YXJ0OiAoKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydCgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIHNpbS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICBodWQuc2V0TXV0ZWQoYXVkaW8uaXNNdXRlZCgpKTtcbiAgICAgIGh1ZC51cGRhdGUoc2ltLmdldFNuYXBzaG90KCksIHNpbS5nZXRXZWlnaHRVcGdyYWRlQ29zdCgpKTtcbiAgICAgIGh1ZC5zaG93VG9hc3QoXG4gICAgICAgICdCdWlsZCBIb3VzZXMgKDEpLCBXZWxscyAoMiksIGFuZCBkb3duaGlsbCBDb3ZlcmVkIERyYWlucyAoMykgdG8gdGhlIEUwIENhbmFsIScsXG4gICAgICAgICdpbmZvJ1xuICAgICAgKTtcbiAgICB9LFxuICAgIG9uUmVzdGFydDogKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnQoKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHNjZW5lUmVmPy5zeW5jU3ByaXRlcygpO1xuICAgICAgc2NlbmVSZWY/LmZpdENhbWVyYVRvQ2l0eSgpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgICAgaHVkLnNob3dUb2FzdCgnTmV3IEhhcmFwcGFuIGNpdHkgZ3JpZCByZWFkeSEgUGxhbiBmb3IgdGhlIE1vbnNvb24uJywgJ2luZm8nKTtcbiAgICB9LFxuICAgIG9uQ29udGludWVFbmRsZXNzOiAoKSA9PiB7XG4gICAgICBzaW0uZW5kbGVzcyA9IHRydWU7XG4gICAgICBzaW0uc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgICAgaHVkLnNob3dUb2FzdCgnRW5kbGVzcyBDaXZpYyBQbGFubmVyIG1vZGUgYWN0aXZlIFx1MjAxNCBleHBhbmQgeW91ciBJbmR1cyBtZXRyb3BvbGlzIScsICdnb29kJyk7XG4gICAgfSxcbiAgICBvblNlbGVjdFRvb2w6ICh0b29sOiBUb29sVHlwZSkgPT4ge1xuICAgICAgc2ltLnNlbGVjdGVkVG9vbCA9IHRvb2w7XG4gICAgICBhdWRpby5wbGF5VWlDbGljaygpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgICAgaWYgKHRvb2wgPT09ICdyb2QnKSB7XG4gICAgICAgIGh1ZC5zaG93VG9hc3QoJ0NvcHBlciBMZXZlbGluZyBSb2Q6IEhvdmVyIG9yIHRhcCBhbnkgdGlsZSB0byBpbnNwZWN0IGVsZXZhdGlvbiAmIGZsb3cuJywgJ2luZm8nKTtcbiAgICAgIH0gZWxzZSBpZiAodG9vbCA9PT0gJ3NlYWwnKSB7XG4gICAgICAgIGh1ZC5zaG93VG9hc3QoJ1N1cnZleW9yIFNlYWw6IENsaWNrIGEgYmFyZ2Ugb3IgYnVpbGRpbmcgdG8gc3RhbXAsIG9yIGVtcHR5IHRpbGUgdG8gdXBncmFkZSBXZWlnaHRzLicsICdpbmZvJyk7XG4gICAgICB9XG4gICAgfSxcbiAgICBvblRvZ2dsZUNvbnRvdXI6ICgpID0+IHtcbiAgICAgIHNpbS5jb250b3VyT24gPSAhc2ltLmNvbnRvdXJPbjtcbiAgICAgIGF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCBzaW0uZ2V0V2VpZ2h0VXBncmFkZUNvc3QoKSk7XG4gICAgfSxcbiAgICBvblRvZ2dsZVBhdXNlOiAoKSA9PiB7XG4gICAgICBzaW0ucGF1c2VkID0gIXNpbS5wYXVzZWQ7XG4gICAgICBhdWRpby5wbGF5VWlDbGljaygpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgIH0sXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIGh1ZC5zZXRNdXRlZChtdXRlZCk7XG4gICAgfSxcbiAgfSk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyM0YTMxMjEnLFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgc2NlbmU6IFtDaXR5U2NlbmVdLFxuICB9O1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcbiAgZ2FtZS5yZWdpc3RyeS5zZXQoJ3NpbScsIHNpbSk7XG4gIGdhbWUucmVnaXN0cnkuc2V0KCdhdWRpbycsIGF1ZGlvKTtcbiAgZ2FtZS5yZWdpc3RyeS5zZXQoJ2h1ZCcsIGh1ZCk7XG5cbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgc2NlbmVSZWYgPSBnYW1lLnNjZW5lLmdldFNjZW5lKCdDaXR5U2NlbmUnKSBhcyBDaXR5U2NlbmU7XG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzICogMjApKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIGlmIChzY2VuZVJlZikge1xuICAgICAgICAgIHNjZW5lUmVmLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCBzaW0uZ2V0V2VpZ2h0VXBncmFkZUNvc3QoKSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCBzaW0uZ2V0V2VpZ2h0VXBncmFkZUNvc3QoKSk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBzaW0uc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgIH0sXG4gICAgcmVzdGFydEdhbWUoKSB7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHNjZW5lUmVmPy5zeW5jU3ByaXRlcygpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgIH0sXG4gICAgc2VsZWN0VG9vbCh0b29sOiBUb29sVHlwZSkge1xuICAgICAgc2ltLnNlbGVjdGVkVG9vbCA9IHRvb2w7XG4gICAgICBodWQudXBkYXRlKHNpbS5nZXRTbmFwc2hvdCgpLCBzaW0uZ2V0V2VpZ2h0VXBncmFkZUNvc3QoKSk7XG4gICAgfSxcbiAgICB0b2dnbGVDb250b3VyKCkge1xuICAgICAgc2ltLmNvbnRvdXJPbiA9ICFzaW0uY29udG91ck9uO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgIH0sXG4gICAgcGxhY2VBdChneDogbnVtYmVyLCBneTogbnVtYmVyKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS5hcHBseVRvb2woZ3gsIGd5KTtcbiAgICAgIHNjZW5lUmVmPy5zeW5jU3ByaXRlcygpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgICAgcmV0dXJuIG9rO1xuICAgIH0sXG4gICAgdHJpZ2dlck1vbnNvb24oKSB7XG4gICAgICBzaW0udHJpZ2dlck1vbnNvb25Ob3coKTtcbiAgICAgIHNjZW5lUmVmPy5zeW5jU3ByaXRlcygpO1xuICAgICAgaHVkLnVwZGF0ZShzaW0uZ2V0U25hcHNob3QoKSwgc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgIH0sXG4gIH07XG59XG5cbmJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBJbmR1c0F1ZGlvIHtcbiAgcHJpdmF0ZSBtZ3I6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSByYWluTm9kZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcmFpbkdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcmFpbkFjdGl2ZSA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdpbmR1c19ncmlkX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgdW5sb2NrQW5kU3RhcnQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkge1xuICAgICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgICAgYXdhaXQgdGhpcy5tZ3IubG9hZCh7IGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21faW5kdXMubXAzJyB9KTtcbiAgICB9XG4gICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIGlmICh0aGlzLnJhaW5HYWluICYmIHRoaXMubWdyLmNvbnRleHQpIHtcbiAgICAgIHRoaXMucmFpbkdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUoXG4gICAgICAgIG11dGVkIHx8ICF0aGlzLnJhaW5BY3RpdmUgPyAwIDogMC4xNCxcbiAgICAgICAgdGhpcy5tZ3IuY29udGV4dC5jdXJyZW50VGltZSxcbiAgICAgICAgMC4xNVxuICAgICAgKTtcbiAgICB9XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIHNldE1vbnNvb25SYWluKGFjdGl2ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucmFpbkFjdGl2ZSA9IGFjdGl2ZTtcbiAgICBjb25zdCBjdHggPSB0aGlzLm1nci5jb250ZXh0O1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMubWdyLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWJ1cykgcmV0dXJuO1xuXG4gICAgaWYgKGFjdGl2ZSAmJiAhdGhpcy5yYWluTm9kZSkge1xuICAgICAgY29uc3QgbGVuZ3RoID0gY3R4LnNhbXBsZVJhdGUgKiAyO1xuICAgICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW5ndGgsIGN0eC5zYW1wbGVSYXRlKTtcbiAgICAgIGNvbnN0IGRhdGEgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgICBsZXQgYjAgPSAwLCBiMSA9IDAsIGIyID0gMDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgdyA9IE1hdGgucmFuZG9tKCkgKiAyIC0gMTtcbiAgICAgICAgYjAgPSAwLjk5NyAqIGIwICsgdyAqIDAuMDI5O1xuICAgICAgICBiMSA9IDAuOTg1ICogYjEgKyB3ICogMC4wMzI7XG4gICAgICAgIGIyID0gMC45NTAgKiBiMiArIHcgKiAwLjA0ODtcbiAgICAgICAgZGF0YVtpXSA9IChiMCArIGIxICsgYjIgKyB3ICogMC4wOSkgKiAwLjU7XG4gICAgICB9XG4gICAgICBjb25zdCBzcmMgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBzcmMuYnVmZmVyID0gYnVmO1xuICAgICAgc3JjLmxvb3AgPSB0cnVlO1xuXG4gICAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgICBmaWx0ZXIuZnJlcXVlbmN5LnZhbHVlID0gMTEwMDtcbiAgICAgIGZpbHRlci5RLnZhbHVlID0gMC43O1xuXG4gICAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGcuZ2Fpbi52YWx1ZSA9IDAuMDAwMTtcblxuICAgICAgc3JjLmNvbm5lY3QoZmlsdGVyKTtcbiAgICAgIGZpbHRlci5jb25uZWN0KGcpO1xuICAgICAgZy5jb25uZWN0KGJ1cyk7XG4gICAgICBzcmMuc3RhcnQoKTtcblxuICAgICAgdGhpcy5yYWluTm9kZSA9IHNyYztcbiAgICAgIHRoaXMucmFpbkdhaW4gPSBnO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnJhaW5HYWluKSB7XG4gICAgICBjb25zdCB0YXJnZXQgPSBhY3RpdmUgJiYgIXRoaXMubWdyLmlzTXV0ZWQoKSA/IDAuMTQgOiAwLjAwMDE7XG4gICAgICB0aGlzLnJhaW5HYWluLmdhaW4uc2V0VGFyZ2V0QXRUaW1lKHRhcmdldCwgY3R4LmN1cnJlbnRUaW1lLCAwLjM1KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheUJyaWNrUGxhY2UoKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5tZ3IuY29udGV4dDtcbiAgICBjb25zdCBidXMgPSB0aGlzLm1nci5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFidXMgfHwgdGhpcy5tZ3IuaXNNdXRlZCgpKSByZXR1cm47XG4gICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIC8vIFdhcm0gdGVycmFjb3R0YSBicmljayB0aHVkXG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxOTAsIHQpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg3MiwgdCArIDAuMDkpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjMyLCB0KTtcbiAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMTEpO1xuICAgIG9zYy5jb25uZWN0KGcpO1xuICAgIGcuY29ubmVjdChidXMpO1xuICAgIG9zYy5zdGFydCh0KTtcbiAgICBvc2Muc3RvcCh0ICsgMC4xMik7XG5cbiAgICAvLyBDcmlzcCBjbGF5IGNsaWNrIHRyYW5zaWVudFxuICAgIGNvbnN0IG9zYzIgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcyID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MyLnR5cGUgPSAnc2luZSc7XG4gICAgb3NjMi5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNTIwLCB0KTtcbiAgICBvc2MyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDI0MCwgdCArIDAuMDQpO1xuICAgIGcyLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNCwgdCk7XG4gICAgZzIuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4wNSk7XG4gICAgb3NjMi5jb25uZWN0KGcyKTtcbiAgICBnMi5jb25uZWN0KGJ1cyk7XG4gICAgb3NjMi5zdGFydCh0KTtcbiAgICBvc2MyLnN0b3AodCArIDAuMDYpO1xuICB9XG5cbiAgcHVibGljIHBsYXlXYXRlclBsYWNlKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMubWdyLmNvbnRleHQ7XG4gICAgY29uc3QgYnVzID0gdGhpcy5tZ3Iuc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhYnVzIHx8IHRoaXMubWdyLmlzTXV0ZWQoKSkgcmV0dXJuO1xuICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMzQwLCB0KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNjgwLCB0ICsgMC4xMik7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMjIsIHQpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4xNSk7XG4gICAgb3NjLmNvbm5lY3QoZyk7XG4gICAgZy5jb25uZWN0KGJ1cyk7XG4gICAgb3NjLnN0YXJ0KHQpO1xuICAgIG9zYy5zdG9wKHQgKyAwLjE2KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5RHJlZGdlKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMubWdyLmNvbnRleHQ7XG4gICAgY29uc3QgYnVzID0gdGhpcy5tZ3Iuc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhYnVzIHx8IHRoaXMubWdyLmlzTXV0ZWQoKSkgcmV0dXJuO1xuICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG5cbiAgICBjb25zdCBsZW4gPSBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogMC4xOCk7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBsZW4sIGN0eC5zYW1wbGVSYXRlKTtcbiAgICBjb25zdCBkYXRhID0gYnVmLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGRhdGFbaV0gPSAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqICgxIC0gaSAvIGxlbik7XG4gICAgfVxuICAgIGNvbnN0IHNyYyA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICBzcmMuYnVmZmVyID0gYnVmO1xuXG4gICAgY29uc3QgZmlsdCA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0LnR5cGUgPSAnYmFuZHBhc3MnO1xuICAgIGZpbHQuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDQyMCwgdCk7XG4gICAgZmlsdC5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgxMjAwLCB0ICsgMC4xNik7XG4gICAgZmlsdC5RLnZhbHVlID0gMS40O1xuXG4gICAgY29uc3QgZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMjgsIHQpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4xOCk7XG5cbiAgICBzcmMuY29ubmVjdChmaWx0KTtcbiAgICBmaWx0LmNvbm5lY3QoZyk7XG4gICAgZy5jb25uZWN0KGJ1cyk7XG4gICAgc3JjLnN0YXJ0KHQpO1xuICB9XG5cbiAgcHVibGljIHBsYXlTZWFsU3RhbXAoKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5tZ3IuY29udGV4dDtcbiAgICBjb25zdCBidXMgPSB0aGlzLm1nci5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFidXMgfHwgdGhpcy5tZ3IuaXNNdXRlZCgpKSByZXR1cm47XG4gICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcblxuICAgIC8vIFN0b25lIHN0YW1wIHRodW1wICsgY29wcGVyIGNoaW1lXG4gICAgY29uc3Qgbm90ZXMgPSBbNDQwLCA2NTkuMjVdO1xuICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCB0ICsgaWR4ICogMC4wNSk7XG4gICAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4yMiwgdCArIGlkeCAqIDAuMDUpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHQgKyBpZHggKiAwLjA1ICsgMC4yNCk7XG4gICAgICBvc2MuY29ubmVjdChnKTtcbiAgICAgIGcuY29ubmVjdChidXMpO1xuICAgICAgb3NjLnN0YXJ0KHQgKyBpZHggKiAwLjA1KTtcbiAgICAgIG9zYy5zdG9wKHQgKyBpZHggKiAwLjA1ICsgMC4yNik7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVRyYWRlV2luKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMubWdyLmNvbnRleHQ7XG4gICAgY29uc3QgYnVzID0gdGhpcy5tZ3Iuc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhYnVzIHx8IHRoaXMubWdyLmlzTXV0ZWQoKSkgcmV0dXJuO1xuICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgcGVudGF0b25pYyA9IFszOTIsIDQ0MCwgNTIzLjI1LCA2NTkuMjVdO1xuICAgIHBlbnRhdG9uaWMuZm9yRWFjaCgoZnJlcSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBjb25zdCBzdCA9IHQgKyBpZHggKiAwLjA2NTtcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgc3QpO1xuICAgICAgZy5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTgsIHN0KTtcbiAgICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBzdCArIDAuMjgpO1xuICAgICAgb3NjLmNvbm5lY3QoZyk7XG4gICAgICBnLmNvbm5lY3QoYnVzKTtcbiAgICAgIG9zYy5zdGFydChzdCk7XG4gICAgICBvc2Muc3RvcChzdCArIDAuMyk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheUZsb29kQWxlcnQoKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5tZ3IuY29udGV4dDtcbiAgICBjb25zdCBidXMgPSB0aGlzLm1nci5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFidXMgfHwgdGhpcy5tZ3IuaXNNdXRlZCgpKSByZXR1cm47XG4gICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBbMzEwLCAyNDVdLmZvckVhY2goKGZyZXEsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBjb25zdCBzdCA9IHQgKyBpZHggKiAwLjExO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBzdCk7XG4gICAgICBnLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xOCwgc3QpO1xuICAgICAgZy5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIHN0ICsgMC4xNCk7XG4gICAgICBvc2MuY29ubmVjdChnKTtcbiAgICAgIGcuY29ubmVjdChidXMpO1xuICAgICAgb3NjLnN0YXJ0KHN0KTtcbiAgICAgIG9zYy5zdG9wKHN0ICsgMC4xNSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVVpQ2xpY2soKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5tZ3IuY29udGV4dDtcbiAgICBjb25zdCBidXMgPSB0aGlzLm1nci5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFidXMgfHwgdGhpcy5tZ3IuaXNNdXRlZCgpKSByZXR1cm47XG4gICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGcgPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNjIwLCB0KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNDIwLCB0ICsgMC4wMzUpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjEyLCB0KTtcbiAgICBnLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMDQ1KTtcbiAgICBvc2MuY29ubmVjdChnKTtcbiAgICBnLmNvbm5lY3QoYnVzKTtcbiAgICBvc2Muc3RhcnQodCk7XG4gICAgb3NjLnN0b3AodCArIDAuMDUpO1xuICB9XG5cbiAgcHVibGljIHBsYXlFcnJvcigpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLm1nci5jb250ZXh0O1xuICAgIGNvbnN0IGJ1cyA9IHRoaXMubWdyLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWJ1cyB8fCB0aGlzLm1nci5pc011dGVkKCkpIHJldHVybjtcbiAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZyA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTYwLCB0KTtcbiAgICBvc2MuZnJlcXVlbmN5LmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDEyNSwgdCArIDAuMTEpO1xuICAgIGcuZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjEsIHQpO1xuICAgIGcuZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC4xMik7XG4gICAgb3NjLmNvbm5lY3QoZyk7XG4gICAgZy5jb25uZWN0KGJ1cyk7XG4gICAgb3NjLnN0YXJ0KHQpO1xuICAgIG9zYy5zdG9wKHQgKyAwLjEzKTtcbiAgfVxufVxuIiwgImV4cG9ydCB0eXBlIFRvb2xUeXBlID1cbiAgfCAncmVzaWRlbnRpYWwnXG4gIHwgJ3dlbGwnXG4gIHwgJ2RyYWluJ1xuICB8ICdncmFuYXJ5J1xuICB8ICdkcmVkZ2UnXG4gIHwgJ3JvZCdcbiAgfCAnc2VhbCdcbiAgfCAnZGVtb2xpc2gnO1xuXG5leHBvcnQgdHlwZSBCdWlsZGluZ1R5cGUgPSAnbm9uZScgfCAncmVzaWRlbnRpYWwnIHwgJ3dlbGwnIHwgJ2RyYWluJyB8ICdncmFuYXJ5JyB8ICd3YWxsJztcblxuZXhwb3J0IHR5cGUgU2Vhc29uUGhhc2UgPSAnZHJ5JyB8ICdtb25zb29uJztcblxuZXhwb3J0IHR5cGUgR2FtZVNjcmVlbiA9ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInIHwgJ3ZpY3RvcnknO1xuXG5leHBvcnQgaW50ZXJmYWNlIFRpbGVEYXRhIHtcbiAgZ3g6IG51bWJlcjtcbiAgZ3k6IG51bWJlcjtcbiAgZWxldmF0aW9uOiBudW1iZXI7IC8vIDAgPSByaXZlci9jYW5hbCwgMSA9IGxvd2VyIHdhcmQsIDIgPSBtaWRkbGUgdGVycmFjZSwgMyA9IGNpdGFkZWwgbW91bmRcbiAgaXNSaXZlcjogYm9vbGVhbjtcbiAgYnVpbGRpbmc6IEJ1aWxkaW5nVHlwZTtcbiAgc2lsdDogbnVtYmVyOyAvLyAwLi4xMDAgb24gcml2ZXIvY2FuYWwgdGlsZXNcbiAgZmxvb2RMZXZlbDogbnVtYmVyOyAvLyAwLi4xMDAgb24gbGFuZCB0aWxlc1xuICBoYXNXYXRlcjogYm9vbGVhbjsgLy8gY292ZXJlZCBieSBhIG5lYXJieSB3ZWxsXG4gIGlzRHJhaW5lZDogYm9vbGVhbjsgLy8gY29ubmVjdGVkIGRvd25oaWxsIHZpYSBkcmFpbnMgdG8gYW4gdW5ibG9ja2VkIGNhbmFsL3JpdmVyXG4gIGZsb3dEaXI6IHsgZHg6IG51bWJlcjsgZHk6IG51bWJlciB9IHwgbnVsbDsgLy8gZG93bmhpbGwgZmxvdyB2ZWN0b3IgZm9yIGRyYWlucy9jb250b3Vyc1xuICBzdGFtcGVkOiBib29sZWFuOyAvLyBzdXJ2ZXllZCB3aXRoIDE6Mjo0IGJyaWNrIHNlYWxcbn1cblxuZXhwb3J0IGludGVyZmFjZSBUcmFkZUJhcmdlIHtcbiAgaWQ6IG51bWJlcjtcbiAgcGF0aEluZGV4OiBudW1iZXI7IC8vIGZsb2F0IGluZGV4IGFsb25nIGNhbmFsIHBhdGhcbiAgc3BlZWQ6IG51bWJlcjtcbiAgYmFzZVZhbHVlOiBudW1iZXI7XG4gIHJpdmFsQmlkOiBudW1iZXI7XG4gIHN0YW1wZWQ6IGJvb2xlYW47XG4gIHJlc29sdmVkOiBib29sZWFuO1xuICBvdXRiaWRXb246IGJvb2xlYW47XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIENpdHlTbmFwc2hvdCB7XG4gIHNjcmVlbjogR2FtZVNjcmVlbjtcbiAgc2NvcmU6IG51bWJlcjsgLy8gVHJhZGUgUHJvc3Blcml0eVxuICBsaXZlczogbnVtYmVyOyAvLyBSb3VuZGVkIENpdHkgSGVhbHRoIGZvciBjb250cmFjdCBjaGVja3NcbiAgaGVhbHRoOiBudW1iZXI7IC8vIDAuLjEwMFxuICBicmlja3M6IG51bWJlcjtcbiAgcG9wdWxhdGlvbjogbnVtYmVyO1xuICBtb25zb29uQ3ljbGU6IG51bWJlcjtcbiAgc2Vhc29uOiBTZWFzb25QaGFzZTtcbiAgc2Vhc29uVGltZXI6IG51bWJlcjtcbiAgd2VpZ2h0VGllcjogbnVtYmVyOyAvLyAxLi4zXG4gIGJyaWNrQ29tcGxpYW5jZTogbnVtYmVyOyAvLyAwLi4xMDAlXG4gIGZsb29kaW5nQ291bnQ6IG51bWJlcjtcbiAgc2lsdGVkQ291bnQ6IG51bWJlcjtcbiAgY29udG91ck9uOiBib29sZWFuO1xuICBzZWxlY3RlZFRvb2w6IFRvb2xUeXBlO1xuICBwYXVzZWQ6IGJvb2xlYW47XG4gIGVuZGxlc3M6IGJvb2xlYW47XG4gIHBsYXllcjogeyBneDogbnVtYmVyOyBneTogbnVtYmVyOyB0b29sOiBUb29sVHlwZSB9O1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVIYW5kbGUge1xuICBzdGF0ZTogQ2l0eVNuYXBzaG90O1xuICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZDtcbiAgcGF1c2UoKTogdm9pZDtcbiAgcmVzdW1lKCk6IHZvaWQ7XG4gIHN0YXJ0R2FtZSgpOiB2b2lkO1xuICByZXN0YXJ0R2FtZSgpOiB2b2lkO1xuICBzZWxlY3RUb29sKHRvb2w6IFRvb2xUeXBlKTogdm9pZDtcbiAgdG9nZ2xlQ29udG91cigpOiB2b2lkO1xuICBwbGFjZUF0KGd4OiBudW1iZXIsIGd5OiBudW1iZXIpOiBib29sZWFuO1xuICB0cmlnZ2VyTW9uc29vbigpOiB2b2lkO1xufVxuXG5kZWNsYXJlIGdsb2JhbCB7XG4gIGludGVyZmFjZSBXaW5kb3cge1xuICAgIGdhbWU/OiBHYW1lSGFuZGxlO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBHUklEX1NJWkUgPSAxMjtcbmV4cG9ydCBjb25zdCBUQVJHRVRfUFJPU1BFUklUWSA9IDEwMDA7XG5leHBvcnQgY29uc3QgRFJZX0RVUkFUSU9OID0gMzQ7XG5leHBvcnQgY29uc3QgTU9OU09PTl9EVVJBVElPTiA9IDE2O1xuXG5leHBvcnQgY29uc3QgVE9PTF9DT1NUUzogUmVjb3JkPFRvb2xUeXBlLCBudW1iZXI+ID0ge1xuICByZXNpZGVudGlhbDogMzAsXG4gIHdlbGw6IDQwLFxuICBkcmFpbjogMTUsXG4gIGdyYW5hcnk6IDc1LFxuICBkcmVkZ2U6IDIwLFxuICByb2Q6IDAsXG4gIHNlYWw6IDQ1LFxuICBkZW1vbGlzaDogMCxcbn07XG4iLCAiaW1wb3J0IHsgQ2l0eVNuYXBzaG90LCBUQVJHRVRfUFJPU1BFUklUWSwgVGlsZURhdGEsIFRvb2xUeXBlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSHVkQ2FsbGJhY2tzIHtcbiAgb25TdGFydDogKCkgPT4gdm9pZDtcbiAgb25SZXN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvbkNvbnRpbnVlRW5kbGVzczogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3RUb29sOiAodG9vbDogVG9vbFR5cGUpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlQ29udG91cjogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVQYXVzZTogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgaHVkT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1vdmVybGF5JykhO1xuXG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNvbnRpbnVlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb250aW51ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkNvbnRvdXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRvdXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgY29udHJvbHNIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyb2xzLWhpbnQnKSE7XG5cbiAgcHJpdmF0ZSBiYXJIZWFsdGggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWhlYWx0aCcpITtcbiAgcHJpdmF0ZSB2YWxIZWFsdGggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWhlYWx0aCcpITtcbiAgcHJpdmF0ZSBiYXJQcm9zcGVyaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1wcm9zcGVyaXR5JykhO1xuICBwcml2YXRlIHZhbFByb3NwZXJpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXByb3NwZXJpdHknKSE7XG4gIHByaXZhdGUgdmFsQnJpY2tzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1icmlja3MnKSE7XG4gIHByaXZhdGUgdmFsUG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1wb3AnKSE7XG4gIHByaXZhdGUgcGlsbFNlYXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwaWxsLXNlYXNvbicpITtcbiAgcHJpdmF0ZSB2YWxTZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNlYXNvbicpITtcbiAgcHJpdmF0ZSB2YWxNb25zb29uVGltZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLW1vbnNvb24tdGltZXInKSE7XG4gIHByaXZhdGUgdmFsQnJpY2tSYXRpbyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtYnJpY2stcmF0aW8nKSE7XG4gIHByaXZhdGUgdmFsV2VpZ2h0VGllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtd2VpZ2h0LXRpZXInKSE7XG4gIHByaXZhdGUgc2VhbENvc3RMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFsLWNvc3QtbGFiZWwnKSE7XG5cbiAgcHJpdmF0ZSBldmVudEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1iYW5uZXInKSE7XG4gIHByaXZhdGUgaW5zcGVjdG9yQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwZWN0b3ItY2FyZCcpITtcbiAgcHJpdmF0ZSBpbnNwVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC10aXRsZScpITtcbiAgcHJpdmF0ZSBpbnNwRWxldiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWVsZXYnKSE7XG4gIHByaXZhdGUgaW5zcFJvd3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1yb3dzJykhO1xuXG4gIHByaXZhdGUgZW5kVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXRpdGxlJykhO1xuICBwcml2YXRlIGVuZFN1YnRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdWJ0aXRsZScpITtcbiAgcHJpdmF0ZSBlbmRTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdHMnKSE7XG5cbiAgcHJpdmF0ZSB0b29sQnRuczogSFRNTEJ1dHRvbkVsZW1lbnRbXTtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3Rvcihwcml2YXRlIGNiOiBIdWRDYWxsYmFja3MpIHtcbiAgICB0aGlzLnRvb2xCdG5zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignI3Rvb2wtYmFyIC50b29sLWJ0bicpKTtcblxuICAgIC8vIFRvdWNoLWF3YXJlIGNvbnRyb2wgY29weVxuICAgIGlmICh3aW5kb3cubWF0Y2hNZWRpYSAmJiB3aW5kb3cubWF0Y2hNZWRpYSgnKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzKSB7XG4gICAgICB0aGlzLmNvbnRyb2xzSGludC50ZXh0Q29udGVudCA9ICdUYXAgdGlsZSB0byBidWlsZCBcdTAwQjcgRHJhZyB0byBwYW4gXHUwMEI3IFBpbmNoIHRvIHpvb20nO1xuICAgIH1cblxuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uU3RhcnQoKSk7XG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblJlc3RhcnQoKSk7XG4gICAgdGhpcy5idG5Db250aW51ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Db250aW51ZUVuZGxlc3MoKSk7XG4gICAgdGhpcy5idG5Db250b3VyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblRvZ2dsZUNvbnRvdXIoKSk7XG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVQYXVzZSgpKTtcbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uVG9nZ2xlTXV0ZSgpKTtcblxuICAgIHRoaXMudG9vbEJ0bnMuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHRvb2wgPSBidG4uZGF0YXNldC50b29sIGFzIFRvb2xUeXBlO1xuICAgICAgICBpZiAodG9vbCkgdGhpcy5jYi5vblNlbGVjdFRvb2wodG9vbCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRSZWFkeSgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdCZWdpbiBQbGFubmluZyc7XG4gIH1cblxuICBwdWJsaWMgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gIH1cblxuICBwdWJsaWMgc2hvd1RvYXN0KHRleHQ6IHN0cmluZywgdG9uZTogJ2luZm8nIHwgJ2dvb2QnIHwgJ3dhcm4nID0gJ2luZm8nKTogdm9pZCB7XG4gICAgdGhpcy5ldmVudEJhbm5lci50ZXh0Q29udGVudCA9IHRleHQ7XG4gICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc05hbWUgPSBgZXZlbnQtYmFubmVyICR7dG9uZSA9PT0gJ2luZm8nID8gJycgOiB0b25lfWA7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy50b2FzdFRpbWVyID0gbnVsbDtcbiAgICB9LCA0MjAwKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoc25hcDogQ2l0eVNuYXBzaG90LCB3ZWlnaHRVcGdyYWRlQ29zdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgaXNUaXRsZSA9IHNuYXAuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGNvbnN0IGlzRW5kID0gc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicgfHwgc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JztcblxuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLmh1ZE92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc0VuZCk7XG5cbiAgICAvLyBIZWFsdGhcbiAgICB0aGlzLnZhbEhlYWx0aC50ZXh0Q29udGVudCA9IGAke3NuYXAuaGVhbHRofSVgO1xuICAgIHRoaXMuYmFySGVhbHRoLnN0eWxlLndpZHRoID0gYCR7TWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBzbmFwLmhlYWx0aCkpfSVgO1xuICAgIHRoaXMuYmFySGVhbHRoLmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCBzbmFwLmhlYWx0aCA8IDYwICYmIHNuYXAuaGVhbHRoID49IDMwKTtcbiAgICB0aGlzLmJhckhlYWx0aC5jbGFzc0xpc3QudG9nZ2xlKCdjcml0Jywgc25hcC5oZWFsdGggPCAzMCk7XG5cbiAgICAvLyBQcm9zcGVyaXR5XG4gICAgY29uc3QgZ29hbFRleHQgPSBzbmFwLmVuZGxlc3MgPyBgJHtzbmFwLnNjb3JlfWAgOiBgJHtzbmFwLnNjb3JlfS8ke1RBUkdFVF9QUk9TUEVSSVRZfWA7XG4gICAgdGhpcy52YWxQcm9zcGVyaXR5LnRleHRDb250ZW50ID0gZ29hbFRleHQ7XG4gICAgY29uc3QgcGN0ID0gc25hcC5lbmRsZXNzID8gMTAwIDogTWF0aC5taW4oMTAwLCAoc25hcC5zY29yZSAvIFRBUkdFVF9QUk9TUEVSSVRZKSAqIDEwMCk7XG4gICAgdGhpcy5iYXJQcm9zcGVyaXR5LnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuXG4gICAgLy8gQnJpY2tzICYgUG9wXG4gICAgdGhpcy52YWxCcmlja3MudGV4dENvbnRlbnQgPSBgJHtzbmFwLmJyaWNrc31gO1xuICAgIHRoaXMudmFsUG9wLnRleHRDb250ZW50ID0gYCR7c25hcC5wb3B1bGF0aW9ufWA7XG5cbiAgICAvLyBTZWFzb24gJiBNb25zb29uIHRpbWVyXG4gICAgdGhpcy5waWxsU2Vhc29uLmNsYXNzTGlzdC50b2dnbGUoJ21vbnNvb24nLCBzbmFwLnNlYXNvbiA9PT0gJ21vbnNvb24nKTtcbiAgICBpZiAoc25hcC5zZWFzb24gPT09ICdtb25zb29uJykge1xuICAgICAgdGhpcy52YWxTZWFzb24udGV4dENvbnRlbnQgPSBgTW9uc29vbiBSYWlucyBcdTAwQjcgQ3ljbGUgJHtzbmFwLm1vbnNvb25DeWNsZX1gO1xuICAgICAgdGhpcy52YWxNb25zb29uVGltZXIudGV4dENvbnRlbnQgPSBgUmFpbnMgY2xlYXIgaW4gJHtzbmFwLnNlYXNvblRpbWVyfXNgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnZhbFNlYXNvbi50ZXh0Q29udGVudCA9IGBEcnkgU2Vhc29uIFx1MDBCNyBDeWNsZSAke3NuYXAubW9uc29vbkN5Y2xlfWA7XG4gICAgICB0aGlzLnZhbE1vbnNvb25UaW1lci50ZXh0Q29udGVudCA9IGBNb25zb29uIGluICR7c25hcC5zZWFzb25UaW1lcn1zYDtcbiAgICB9XG5cbiAgICAvLyBTdGFuZGFyZHNcbiAgICBjb25zdCByb21hbiA9IHNuYXAud2VpZ2h0VGllciA9PT0gMSA/ICdJJyA6IHNuYXAud2VpZ2h0VGllciA9PT0gMiA/ICdJSScgOiAnSUlJJztcbiAgICB0aGlzLnZhbEJyaWNrUmF0aW8udGV4dENvbnRlbnQgPSBgMToyOjQgKCR7c25hcC5icmlja0NvbXBsaWFuY2V9JSlgO1xuICAgIHRoaXMudmFsV2VpZ2h0VGllci50ZXh0Q29udGVudCA9IGBXdCBUaWVyICR7cm9tYW59YDtcbiAgICB0aGlzLnNlYWxDb3N0TGFiZWwudGV4dENvbnRlbnQgPSB3ZWlnaHRVcGdyYWRlQ29zdCA+IDAgPyBgJHt3ZWlnaHRVcGdyYWRlQ29zdH1cdUQ4M0VcdURERjFgIDogJ1N0YW1wJztcblxuICAgIC8vIEJ1dHRvbnMgc3RhdGVcbiAgICB0aGlzLmJ0bkNvbnRvdXIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5jb250b3VyT24pO1xuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzbmFwLnBhdXNlZCA/ICdcdTI1QjYnIDogJ1x1MjNGOCc7XG4gICAgdGhpcy50b29sQnRucy5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBidG4uZGF0YXNldC50b29sID09PSBzbmFwLnNlbGVjdGVkVG9vbCk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlSW5zcGVjdG9yKHRpbGU6IFRpbGVEYXRhIHwgbnVsbCwgc2hvdzogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmICghc2hvdyB8fCAhdGlsZSkge1xuICAgICAgdGhpcy5pbnNwZWN0b3JDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmluc3BlY3RvckNhcmQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICBjb25zdCBuYW1lczogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgICAgIG5vbmU6IHRpbGUuaXNSaXZlciA/ICdJbmR1cyBUcmFkZSBDYW5hbCcgOiAnT3BlbiBUZXJyYWNlJyxcbiAgICAgIHJlc2lkZW50aWFsOiAnUmVzaWRlbnRpYWwgQmxvY2snLFxuICAgICAgd2VsbDogJ0NvbW11bmFsIEJyaWNrIFdlbGwnLFxuICAgICAgZHJhaW46ICdDb3ZlcmVkIEJyaWNrIERyYWluJyxcbiAgICAgIGdyYW5hcnk6ICdDaXRhZGVsIEdyYW5hcnknLFxuICAgICAgd2FsbDogJ0VtYmFua21lbnQgV2FsbCcsXG4gICAgfTtcblxuICAgIHRoaXMuaW5zcFRpdGxlLnRleHRDb250ZW50ID0gbmFtZXNbdGlsZS5idWlsZGluZ10gfHwgJ0NpdHkgVGlsZSc7XG4gICAgdGhpcy5pbnNwRWxldi50ZXh0Q29udGVudCA9IGBFbGV2IEUke3RpbGUuZWxldmF0aW9ufWA7XG5cbiAgICBjb25zdCByb3dzOiB7IGs6IHN0cmluZzsgdjogc3RyaW5nOyBjbHM/OiBzdHJpbmcgfVtdID0gW107XG4gICAgcm93cy5wdXNoKHsgazogJ0dyaWQgQ29vcmRzJywgdjogYCgke3RpbGUuZ3h9LCAke3RpbGUuZ3l9KWAgfSk7XG5cbiAgICBpZiAodGlsZS5pc1JpdmVyKSB7XG4gICAgICBjb25zdCBzaWx0UGN0ID0gTWF0aC5yb3VuZCh0aWxlLnNpbHQpO1xuICAgICAgY29uc3QgY2xzID0gc2lsdFBjdCA+PSA3NSA/ICdiYWQnIDogc2lsdFBjdCA+PSA0NSA/ICd3YXJuJyA6ICdvayc7XG4gICAgICByb3dzLnB1c2goeyBrOiAnQ2FuYWwgU2lsdCcsIHY6IGAke3NpbHRQY3R9JWAsIGNscyB9KTtcbiAgICAgIHJvd3MucHVzaCh7XG4gICAgICAgIGs6ICdCYXJnZSBGbG93JyxcbiAgICAgICAgdjogc2lsdFBjdCA+PSA3NSA/ICdCbG9ja2VkISBEcmVkZ2UnIDogc2lsdFBjdCA+PSA0NSA/ICdTbG93aW5nJyA6ICdDbGVhcicsXG4gICAgICAgIGNscyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzbG9wZUxhYmVsID0gdGlsZS5mbG93RGlyXG4gICAgICAgID8gdGlsZS5mbG93RGlyLmR4ID4gMFxuICAgICAgICAgID8gJ0Rvd25oaWxsIFx1MjE5MiBTRSdcbiAgICAgICAgICA6IHRpbGUuZmxvd0Rpci5keSA+IDBcbiAgICAgICAgICAgID8gJ0Rvd25oaWxsIFx1MjE5MiBTVydcbiAgICAgICAgICAgIDogdGlsZS5mbG93RGlyLmR4IDwgMFxuICAgICAgICAgICAgICA/ICdTbG9wZSBcdTIxOTIgTlcnXG4gICAgICAgICAgICAgIDogJ1Nsb3BlIFx1MjE5MiBORSdcbiAgICAgICAgOiAnRmxhdCBUZXJyYWNlJztcbiAgICAgIHJvd3MucHVzaCh7IGs6ICdTbG9wZSBGbG93Jywgdjogc2xvcGVMYWJlbCB9KTtcbiAgICAgIHJvd3MucHVzaCh7XG4gICAgICAgIGs6ICdEcmFpbmFnZScsXG4gICAgICAgIHY6IHRpbGUuaXNEcmFpbmVkID8gJ0dyYXZpdHkgRHJhaW5lZCcgOiAnTm8gQ2FuYWwgTGluaycsXG4gICAgICAgIGNsczogdGlsZS5pc0RyYWluZWQgPyAnb2snIDogJ3dhcm4nLFxuICAgICAgfSk7XG4gICAgICBpZiAodGlsZS5idWlsZGluZyA9PT0gJ3Jlc2lkZW50aWFsJykge1xuICAgICAgICByb3dzLnB1c2goe1xuICAgICAgICAgIGs6ICdXZWxsIFdhdGVyJyxcbiAgICAgICAgICB2OiB0aWxlLmhhc1dhdGVyID8gJ0NsZWFuIFN1cHBseScgOiAnTmVlZHMgV2VsbCAoXHUyMjY0MiknLFxuICAgICAgICAgIGNsczogdGlsZS5oYXNXYXRlciA/ICdvaycgOiAnd2FybicsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgaWYgKHRpbGUuZmxvb2RMZXZlbCA+IDUpIHtcbiAgICAgICAgY29uc3QgZiA9IE1hdGgucm91bmQodGlsZS5mbG9vZExldmVsKTtcbiAgICAgICAgcm93cy5wdXNoKHsgazogJ0Zsb29kaW5nJywgdjogYCR7Zn0lYCwgY2xzOiBmID49IDMwID8gJ2JhZCcgOiAnd2FybicgfSk7XG4gICAgICB9XG4gICAgICBpZiAodGlsZS5idWlsZGluZyAhPT0gJ25vbmUnKSB7XG4gICAgICAgIHJvd3MucHVzaCh7XG4gICAgICAgICAgazogJzE6Mjo0IFNlYWwnLFxuICAgICAgICAgIHY6IHRpbGUuc3RhbXBlZCA/ICdWZXJpZmllZCBcdTI3MTMnIDogJ1Vuc3RhbXBlZCcsXG4gICAgICAgICAgY2xzOiB0aWxlLnN0YW1wZWQgPyAnb2snIDogJycsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuaW5zcFJvd3MuaW5uZXJIVE1MID0gcm93c1xuICAgICAgLm1hcChcbiAgICAgICAgKHIpID0+XG4gICAgICAgICAgYDxkaXYgY2xhc3M9XCJpbnNwLXJvd1wiPjxzcGFuIGNsYXNzPVwiaW5zcC1rXCI+JHtyLmt9PC9zcGFuPjxzcGFuIGNsYXNzPVwiaW5zcC12ICR7ci5jbHMgPz8gJyd9XCI+JHtyLnZ9PC9zcGFuPjwvZGl2PmBcbiAgICAgIClcbiAgICAgIC5qb2luKCcnKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93RW5kU2NyZWVuKG91dGNvbWU6ICd2aWN0b3J5JyB8ICdnYW1lb3ZlcicsIHNuYXA6IENpdHlTbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmIChvdXRjb21lID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnR3JlYXQgSGFyYXBwYW4gTWV0cm9wb2xpcyEnO1xuICAgICAgdGhpcy5lbmRTdWJ0aXRsZS50ZXh0Q29udGVudCA9XG4gICAgICAgICdZb3VyIGdyYXZpdHktZmVkIGJyaWNrIGRyYWlucywgZHJlZGdlZCBjYW5hbHMsIGFuZCBzdGFuZGFyZGl6ZWQgc3RvbmUgd2VpZ2h0cyBtYWRlIHRoaXMgY2l0eSBhIGpld2VsIG9mIEluZHVzIFZhbGxleSB0cmFkZS4nO1xuICAgICAgdGhpcy5idG5Db250aW51ZS5zdHlsZS5kaXNwbGF5ID0gJ2lubGluZS1ibG9jayc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnTG93ZXIgV2FyZHMgRmxvb2RlZCEnO1xuICAgICAgdGhpcy5lbmRTdWJ0aXRsZS50ZXh0Q29udGVudCA9XG4gICAgICAgICdNb25zb29uIHJ1bm9mZiBvdmVyd2hlbG1lZCB0aGUgY2l0eS4gQ29ubmVjdCBoaWdoZXIgdGVycmFjZXMgZG93bmhpbGwgaW50byBkcmVkZ2VkIG91dGVyIGNhbmFscyB0byBwcm90ZWN0IHlvdXIgY2l0aXplbnMuJztcbiAgICAgIHRoaXMuYnRuQ29udGludWUuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB9XG5cbiAgICB0aGlzLmVuZFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1ib3hcIj48c3BhbiBjbGFzcz1cImVuZC1zdGF0LWtcIj5UcmFkZSBQcm9zcGVyaXR5PC9zcGFuPjxzcGFuIGNsYXNzPVwiZW5kLXN0YXQtdlwiPiR7c25hcC5zY29yZX08L3NwYW4+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXQtYm94XCI+PHNwYW4gY2xhc3M9XCJlbmQtc3RhdC1rXCI+Q2l0aXplbnMgSG91c2VkPC9zcGFuPjxzcGFuIGNsYXNzPVwiZW5kLXN0YXQtdlwiPiR7c25hcC5wb3B1bGF0aW9ufTwvc3Bhbj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1ib3hcIj48c3BhbiBjbGFzcz1cImVuZC1zdGF0LWtcIj5Nb25zb29uIEN5Y2xlczwvc3Bhbj48c3BhbiBjbGFzcz1cImVuZC1zdGF0LXZcIj4ke3NuYXAubW9uc29vbkN5Y2xlfTwvc3Bhbj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1ib3hcIj48c3BhbiBjbGFzcz1cImVuZC1zdGF0LWtcIj5XZWlnaHQgU3RhbmRhcmQ8L3NwYW4+PHNwYW4gY2xhc3M9XCJlbmQtc3RhdC12XCI+VGllciAke3NuYXAud2VpZ2h0VGllcn08L3NwYW4+PC9kaXY+XG4gICAgYDtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEluZHVzQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi4vaHVkJztcbmltcG9ydCB7IENpdHlTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBHUklEX1NJWkUsIFRpbGVEYXRhLCBUb29sVHlwZSB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgVElMRV9XID0gODY7XG5jb25zdCBUSUxFX0ggPSA0MztcbmNvbnN0IEVMRVZfU1RFUCA9IDE0O1xuXG5pbnRlcmZhY2UgRmxvYXRpbmdNc2cge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBSYWluRHJvcCB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBsZW46IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIENpdHlTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHB1YmxpYyBzaW0hOiBDaXR5U2ltdWxhdGlvbjtcbiAgcHVibGljIGF1ZGlvITogSW5kdXNBdWRpbztcbiAgcHVibGljIGh1ZCE6IEh1ZENvbnRyb2xsZXI7XG5cbiAgcHJpdmF0ZSB0ZXJyYWluR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG92ZXJsYXlHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcmFpbkdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIGJ1aWxkaW5nU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgYmFyZ2VTcHJpdGVzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBjb250b3VyVGV4dHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcbiAgcHJpdmF0ZSBmbG9vZEJhZGdlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyPigpO1xuICBwcml2YXRlIGZsb2F0aW5nTXNnczogRmxvYXRpbmdNc2dbXSA9IFtdO1xuXG4gIHByaXZhdGUgcmFpbkRyb3BzOiBSYWluRHJvcFtdID0gW107XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuXG4gIC8vIENhbWVyYSBwYW4vZHJhZyBzdGF0ZVxuICBwcml2YXRlIGlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcmFnTW92ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRYID0gMDtcbiAgcHJpdmF0ZSBkcmFnU3RhcnRZID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFggPSAwO1xuICBwcml2YXRlIGNhbVN0YXJ0WSA9IDA7XG4gIHByaXZhdGUgaG92ZXJUaWxlOiB7IGd4OiBudW1iZXI7IGd5OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGtleXMhOiB7XG4gICAgVzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBBOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIFM6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgRDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBVUDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBET1dOOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIExFRlQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgUklHSFQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIH07XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ0NpdHlTY2VuZScpO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyZXNpZGVudGlhbCcsICdhc3NldHMvc3ByaXRlcy9yZXNpZGVudGlhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3dlbGwnLCAnYXNzZXRzL3Nwcml0ZXMvd2VsbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dyYW5hcnknLCAnYXNzZXRzL3Nwcml0ZXMvZ3JhbmFyeS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JhcmdlJywgJ2Fzc2V0cy9zcHJpdGVzL2JhcmdlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2VhbF9zdGFtcCcsICdhc3NldHMvc3ByaXRlcy9zZWFsX3N0YW1wLnBuZycpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmJ1aWxkaW5nU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuYmFyZ2VTcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5jb250b3VyVGV4dHMgPSBbXTtcbiAgICB0aGlzLmZsb29kQmFkZ2VzLmNsZWFyKCk7XG4gICAgdGhpcy5mbG9hdGluZ01zZ3MgPSBbXTtcbiAgICB0aGlzLmFuaW1UaW1lID0gMDtcbiAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IDA7XG4gICAgdGhpcy5kcmFnU3RhcnRZID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0WCA9IDA7XG4gICAgdGhpcy5jYW1TdGFydFkgPSAwO1xuICAgIHRoaXMuaG92ZXJUaWxlID0gbnVsbDtcblxuICAgIHRoaXMuc2ltID0gdGhpcy5yZWdpc3RyeS5nZXQoJ3NpbScpIGFzIENpdHlTaW11bGF0aW9uO1xuICAgIHRoaXMuYXVkaW8gPSB0aGlzLnJlZ2lzdHJ5LmdldCgnYXVkaW8nKSBhcyBJbmR1c0F1ZGlvO1xuICAgIHRoaXMuaHVkID0gdGhpcy5yZWdpc3RyeS5nZXQoJ2h1ZCcpIGFzIEh1ZENvbnRyb2xsZXI7XG5cbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCYWNrZ3JvdW5kQ29sb3IoJyM0YTMxMjEnKTtcblxuICAgIC8vIExheWVyc1xuICAgIHRoaXMudGVycmFpbkdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMSk7XG4gICAgdGhpcy5vdmVybGF5R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMDApO1xuICAgIHRoaXMucmFpbkdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNTAwKS5zZXRTY3JvbGxGYWN0b3IoMCk7XG5cbiAgICAvLyBQcmUtY3JlYXRlIGNvbnRvdXIgZWxldmF0aW9uIGxhYmVscyAoaGlkZGVuIHVubGVzcyBDb250b3VyIE92ZXJsYXkgaXMgb24pXG4gICAgZm9yIChsZXQgZ3kgPSAwOyBneSA8IEdSSURfU0laRTsgZ3krKykge1xuICAgICAgZm9yIChsZXQgZ3ggPSAwOyBneCA8IEdSSURfU0laRTsgZ3grKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5zaW0uZ3JpZFtneV1bZ3hdO1xuICAgICAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihneCwgZ3ksIHQuZWxldmF0aW9uKTtcbiAgICAgICAgY29uc3QgbGJsID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dChwb3MueCwgcG9zLnkgLSAyLCBgRSR7dC5lbGV2YXRpb259YCwge1xuICAgICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVVJLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiB0LmlzUml2ZXIgPyAnI2JkZjdmNScgOiAnI2ZmZjhlOCcsXG4gICAgICAgICAgICBzdHJva2U6ICcjMmExYTEyJyxcbiAgICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAgICAgLnNldERlcHRoKDIyMClcbiAgICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHRoaXMuY29udG91clRleHRzLnB1c2gobGJsKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBSYWluIHBhcnRpY2xlIHBvb2xcbiAgICB0aGlzLnJhaW5Ecm9wcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgODU7IGkrKykge1xuICAgICAgdGhpcy5yYWluRHJvcHMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiAxNDAwLFxuICAgICAgICB5OiBNYXRoLnJhbmRvbSgpICogOTAwLFxuICAgICAgICBsZW46IDE0ICsgTWF0aC5yYW5kb20oKSAqIDE0LFxuICAgICAgICBzcGVlZDogNDgwICsgTWF0aC5yYW5kb20oKSAqIDIyMCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuc2V0dXBJbnB1dCgpO1xuICAgIHRoaXMuZml0Q2FtZXJhVG9DaXR5KCk7XG5cbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLmZpdENhbWVyYVRvQ2l0eSgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jU3ByaXRlcygpO1xuICAgIHRoaXMucmVuZGVyV29ybGQoKTtcbiAgICB0aGlzLmh1ZC5zZXRSZWFkeSgpO1xuICAgIHRoaXMuaHVkLnVwZGF0ZSh0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0aGlzLnNpbS5nZXRXZWlnaHRVcGdyYWRlQ29zdCgpKTtcbiAgfVxuXG4gIHB1YmxpYyBmaXRDYW1lcmFUb0NpdHkoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICAvLyBDaXR5IGlzb21ldHJpYyBzcGFuOiB3aWR0aCB+IDEyICogODYgPSAxMDMycHgsIGhlaWdodCB+IDEyICogNDMgKyA4MCA9IDU5NnB4XG4gICAgY29uc3QgY2l0eVcgPSBHUklEX1NJWkUgKiBUSUxFX1cgKyA5MDtcbiAgICBjb25zdCBjaXR5SCA9IEdSSURfU0laRSAqIFRJTEVfSCArIDE3MDtcbiAgICBjb25zdCB6b29tID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4oKHcgLSAyNCkgLyBjaXR5VywgKGggLSA5MCkgLyBjaXR5SCksIDAuNTIsIDEuMjUpO1xuXG4gICAgY29uc3QgY2VudGVyUG9zID0gdGhpcy5ncmlkVG9TY3JlZW4oKEdSSURfU0laRSAtIDEpIC8gMiwgKEdSSURfU0laRSAtIDEpIC8gMiwgMSk7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKGNlbnRlclBvcy54LCBjZW50ZXJQb3MueSAtIDgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cElucHV0KCk6IHZvaWQge1xuICAgIGNvbnN0IGtiID0gdGhpcy5pbnB1dC5rZXlib2FyZDtcbiAgICBpZiAoa2IpIHtcbiAgICAgIHRoaXMua2V5cyA9IHtcbiAgICAgICAgVzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5XKSxcbiAgICAgICAgQToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5BKSxcbiAgICAgICAgUzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TKSxcbiAgICAgICAgRDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5EKSxcbiAgICAgICAgVVA6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVVApLFxuICAgICAgICBET1dOOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkRPV04pLFxuICAgICAgICBMRUZUOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkxFRlQpLFxuICAgICAgICBSSUdIVDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5SSUdIVCksXG4gICAgICB9O1xuXG4gICAgICBjb25zdCB0b29sS2V5czogW3N0cmluZywgVG9vbFR5cGVdW10gPSBbXG4gICAgICAgIFsnT05FJywgJ3Jlc2lkZW50aWFsJ10sXG4gICAgICAgIFsnVFdPJywgJ3dlbGwnXSxcbiAgICAgICAgWydUSFJFRScsICdkcmFpbiddLFxuICAgICAgICBbJ0ZPVVInLCAnZ3JhbmFyeSddLFxuICAgICAgICBbJ0ZJVkUnLCAnZHJlZGdlJ10sXG4gICAgICAgIFsnU0lYJywgJ3JvZCddLFxuICAgICAgICBbJ1NFVkVOJywgJ3NlYWwnXSxcbiAgICAgICAgWydFSUdIVCcsICdkZW1vbGlzaCddLFxuICAgICAgXTtcbiAgICAgIHRvb2xLZXlzLmZvckVhY2goKFtrLCB0b29sXSkgPT4ge1xuICAgICAgICBrYi5vbihga2V5ZG93bi0ke2t9YCwgKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgICAgIHRoaXMuc2ltLnNlbGVjdGVkVG9vbCA9IHRvb2w7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5VWlDbGljaygpO1xuICAgICAgICAgIHRoaXMuaHVkLnVwZGF0ZSh0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0aGlzLnNpbS5nZXRXZWlnaHRVcGdyYWRlQ29zdCgpKTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcblxuICAgICAga2Iub24oJ2tleWRvd24tQycsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIHRoaXMuc2ltLmNvbnRvdXJPbiA9ICF0aGlzLnNpbS5jb250b3VyT247XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVVpQ2xpY2soKTtcbiAgICAgICAgdGhpcy5odWQudXBkYXRlKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRoaXMuc2ltLmdldFdlaWdodFVwZ3JhZGVDb3N0KCkpO1xuICAgICAgfSk7XG5cbiAgICAgIGtiLm9uKCdrZXlkb3duLVNQQUNFJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgICAgdGhpcy5zaW0ucGF1c2VkID0gIXRoaXMuc2ltLnBhdXNlZDtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5VWlDbGljaygpO1xuICAgICAgICB0aGlzLmh1ZC51cGRhdGUodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdGhpcy5zaW0uZ2V0V2VpZ2h0VXBncmFkZUNvc3QoKSk7XG4gICAgICB9KTtcblxuICAgICAga2Iub24oJ2tleWRvd24tTScsICgpID0+IHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5odWQuc2V0TXV0ZWQobXV0ZWQpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocHRyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5kcmFnTW92ZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuZHJhZ1N0YXJ0WCA9IHB0ci54O1xuICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcHRyLnk7XG4gICAgICB0aGlzLmNhbVN0YXJ0WCA9IHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFg7XG4gICAgICB0aGlzLmNhbVN0YXJ0WSA9IHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwdHI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLmlzRHJhZ2dpbmcgJiYgcHRyLmlzRG93bikge1xuICAgICAgICBjb25zdCBkeCA9IHB0ci54IC0gdGhpcy5kcmFnU3RhcnRYO1xuICAgICAgICBjb25zdCBkeSA9IHB0ci55IC0gdGhpcy5kcmFnU3RhcnRZO1xuICAgICAgICBpZiAoTWF0aC5oeXBvdChkeCwgZHkpID4gOCkge1xuICAgICAgICAgIHRoaXMuZHJhZ01vdmVkID0gdHJ1ZTtcbiAgICAgICAgICBjb25zdCB6b29tID0gdGhpcy5jYW1lcmFzLm1haW4uem9vbTtcbiAgICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYID0gdGhpcy5jYW1TdGFydFggLSBkeCAvIHpvb207XG4gICAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWSA9IHRoaXMuY2FtU3RhcnRZIC0gZHkgLyB6b29tO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHdvcmxkUHQgPSB0aGlzLmNhbWVyYXMubWFpbi5nZXRXb3JsZFBvaW50KHB0ci54LCBwdHIueSk7XG4gICAgICBjb25zdCBwaWNrZWQgPSB0aGlzLnNjcmVlblRvR3JpZCh3b3JsZFB0LngsIHdvcmxkUHQueSk7XG4gICAgICB0aGlzLmhvdmVyVGlsZSA9IHBpY2tlZDtcbiAgICAgIGlmIChwaWNrZWQpIHtcbiAgICAgICAgdGhpcy5zaW0uaG92ZXJUaWxlID0gcGlja2VkO1xuICAgICAgfVxuICAgICAgY29uc3Qgc2hvd0luc3AgPSB0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPT09ICdyb2QnIHx8IHRoaXMuc2ltLmNvbnRvdXJPbjtcbiAgICAgIGNvbnN0IHRpbGUgPSBwaWNrZWQgPyB0aGlzLnNpbS5nZXRUaWxlKHBpY2tlZC5neCwgcGlja2VkLmd5KSA6IG51bGw7XG4gICAgICB0aGlzLmh1ZC51cGRhdGVJbnNwZWN0b3IodGlsZSwgc2hvd0luc3AgJiYgISF0aWxlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsIChwdHI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmICghdGhpcy5kcmFnTW92ZWQpIHtcbiAgICAgICAgY29uc3Qgd29ybGRQdCA9IHRoaXMuY2FtZXJhcy5tYWluLmdldFdvcmxkUG9pbnQocHRyLngsIHB0ci55KTtcbiAgICAgICAgY29uc3QgcGlja2VkID0gdGhpcy5zY3JlZW5Ub0dyaWQod29ybGRQdC54LCB3b3JsZFB0LnkpO1xuICAgICAgICBpZiAocGlja2VkKSB7XG4gICAgICAgICAgdGhpcy5ob3ZlclRpbGUgPSBwaWNrZWQ7XG4gICAgICAgICAgdGhpcy5zaW0uaG92ZXJUaWxlID0gcGlja2VkO1xuICAgICAgICAgIHRoaXMuc2ltLmFwcGx5VG9vbChwaWNrZWQuZ3gsIHBpY2tlZC5neSk7XG4gICAgICAgICAgdGhpcy5wcm9jZXNzU2ltRXZlbnRzKCk7XG4gICAgICAgICAgdGhpcy5zeW5jU3ByaXRlcygpO1xuICAgICAgICAgIHRoaXMuaHVkLnVwZGF0ZSh0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0aGlzLnNpbS5nZXRXZWlnaHRVcGdyYWRlQ29zdCgpKTtcbiAgICAgICAgICBjb25zdCB0aWxlID0gdGhpcy5zaW0uZ2V0VGlsZShwaWNrZWQuZ3gsIHBpY2tlZC5neSk7XG4gICAgICAgICAgdGhpcy5odWQudXBkYXRlSW5zcGVjdG9yKHRpbGUsIHRoaXMuc2ltLnNlbGVjdGVkVG9vbCA9PT0gJ3JvZCcgfHwgdGhpcy5zaW0uY29udG91ck9uKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgICB0aGlzLmRyYWdNb3ZlZCA9IGZhbHNlO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbihcbiAgICAgICd3aGVlbCcsXG4gICAgICAoX3B0cjogUGhhc2VyLklucHV0LlBvaW50ZXIsIF9vYmpzOiB1bmtub3duLCBfZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4ge1xuICAgICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgICAgIGNvbnN0IG5leHRab29tID0gUGhhc2VyLk1hdGguQ2xhbXAoY2FtLnpvb20gLSBkeSAqIDAuMDAwOCwgMC41LCAxLjU1KTtcbiAgICAgICAgY2FtLnNldFpvb20obmV4dFpvb20pO1xuICAgICAgfVxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ3JpZFRvU2NyZWVuKGd4OiBudW1iZXIsIGd5OiBudW1iZXIsIGVsZXY6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IChneCAtIGd5KSAqIChUSUxFX1cgLyAyKSxcbiAgICAgIHk6IChneCArIGd5KSAqIChUSUxFX0ggLyAyKSAtIGVsZXYgKiBFTEVWX1NURVAsXG4gICAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzY3JlZW5Ub0dyaWQod3g6IG51bWJlciwgd3k6IG51bWJlcik6IHsgZ3g6IG51bWJlcjsgZ3k6IG51bWJlciB9IHwgbnVsbCB7XG4gICAgLy8gQ2hlY2sgZnJvbnQtdG8tYmFjayBzbyBlbGV2YXRlZCB0aWxlcyBvY2NsdWRlIHRpbGVzIGJlaGluZCB0aGVtIGFjY3VyYXRlbHlcbiAgICBmb3IgKGxldCBzdW0gPSAoR1JJRF9TSVpFIC0gMSkgKiAyOyBzdW0gPj0gMDsgc3VtLS0pIHtcbiAgICAgIGZvciAobGV0IGd4ID0gTWF0aC5taW4oc3VtLCBHUklEX1NJWkUgLSAxKTsgZ3ggPj0gMDsgZ3gtLSkge1xuICAgICAgICBjb25zdCBneSA9IHN1bSAtIGd4O1xuICAgICAgICBpZiAoZ3kgPCAwIHx8IGd5ID49IEdSSURfU0laRSkgY29udGludWU7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLnNpbS5ncmlkW2d5XVtneF07XG4gICAgICAgIGNvbnN0IGMgPSB0aGlzLmdyaWRUb1NjcmVlbihneCwgZ3ksIHQuZWxldmF0aW9uKTtcbiAgICAgICAgY29uc3QgZHggPSBNYXRoLmFicyh3eCAtIGMueCkgLyAoVElMRV9XIC8gMik7XG4gICAgICAgIGNvbnN0IGR5ID0gTWF0aC5hYnMod3kgLSBjLnkpIC8gKFRJTEVfSCAvIDIpO1xuICAgICAgICBpZiAoZHggKyBkeSA8PSAxLjAyKSB7XG4gICAgICAgICAgcmV0dXJuIHsgZ3gsIGd5IH07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIHRoaXMucHJvY2Vzc1NpbUV2ZW50cygpO1xuICAgIHRoaXMuc3luY1Nwcml0ZXMoKTtcbiAgICB0aGlzLmh1ZC51cGRhdGUodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdGhpcy5zaW0uZ2V0V2VpZ2h0VXBncmFkZUNvc3QoKSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIC8vIENhbWVyYSBrZXlib2FyZCAmIGdhbWVwYWQgcGFubmluZ1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLmtleXMpIHtcbiAgICAgIGNvbnN0IHBhblNwZWVkID0gMzYwIC8gdGhpcy5jYW1lcmFzLm1haW4uem9vbTtcbiAgICAgIGxldCB2eCA9IDA7XG4gICAgICBsZXQgdnkgPSAwO1xuICAgICAgaWYgKHRoaXMua2V5cy5BLmlzRG93biB8fCB0aGlzLmtleXMuTEVGVC5pc0Rvd24pIHZ4IC09IDE7XG4gICAgICBpZiAodGhpcy5rZXlzLkQuaXNEb3duIHx8IHRoaXMua2V5cy5SSUdIVC5pc0Rvd24pIHZ4ICs9IDE7XG4gICAgICBpZiAodGhpcy5rZXlzLlcuaXNEb3duIHx8IHRoaXMua2V5cy5VUC5pc0Rvd24pIHZ5IC09IDE7XG4gICAgICBpZiAodGhpcy5rZXlzLlMuaXNEb3duIHx8IHRoaXMua2V5cy5ET1dOLmlzRG93bikgdnkgKz0gMTtcblxuICAgICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0XG4gICAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICAgIGNvbnN0IHBhZCA9IHBhZHNbMF07XG4gICAgICBpZiAocGFkKSB7XG4gICAgICAgIGlmIChNYXRoLmFicyhwYWQuYXhlc1swXSkgPiAwLjIpIHZ4ICs9IHBhZC5heGVzWzBdO1xuICAgICAgICBpZiAoTWF0aC5hYnMocGFkLmF4ZXNbMV0pID4gMC4yKSB2eSArPSBwYWQuYXhlc1sxXTtcbiAgICAgIH1cblxuICAgICAgaWYgKHZ4ICE9PSAwIHx8IHZ5ICE9PSAwKSB7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFggKz0gdnggKiBwYW5TcGVlZCAqIGR0O1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZICs9IHZ5ICogcGFuU3BlZWQgKiBkdDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICB0aGlzLmF1ZGlvLnNldE1vbnNvb25SYWluKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLnNpbS5wYXVzZWQgJiYgdGhpcy5zaW0uc2Vhc29uID09PSAnbW9uc29vbicpO1xuXG4gICAgdGhpcy51cGRhdGVGbG9hdGluZ01zZ3MoZHQpO1xuICAgIHRoaXMucmVuZGVyV29ybGQoKTtcbiAgICB0aGlzLnJlbmRlck1vbnNvb25SYWluKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgcHJvY2Vzc1NpbUV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBldmVudHMgPSB0aGlzLnNpbS5jb25zdW1lRXZlbnRzKCk7XG4gICAgZm9yIChjb25zdCBldiBvZiBldmVudHMpIHtcbiAgICAgIGlmIChldi50eXBlID09PSAndG9hc3QnICYmIGV2LnRleHQpIHtcbiAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KGV2LnRleHQsIGV2LnRvbmUgfHwgJ2luZm8nKTtcbiAgICAgIH0gZWxzZSBpZiAoZXYudHlwZSA9PT0gJ3NmeCcpIHtcbiAgICAgICAgc3dpdGNoIChldi5zZngpIHtcbiAgICAgICAgICBjYXNlICdicmljayc6XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCcmlja1BsYWNlKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICBjYXNlICd3YXRlcic6XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlXYXRlclBsYWNlKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICBjYXNlICdkcmVkZ2UnOlxuICAgICAgICAgICAgdGhpcy5hdWRpby5wbGF5RHJlZGdlKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICBjYXNlICdzZWFsJzpcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheVNlYWxTdGFtcCgpO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgY2FzZSAndHJhZGUnOlxuICAgICAgICAgICAgdGhpcy5hdWRpby5wbGF5VHJhZGVXaW4oKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIGNhc2UgJ2Zsb29kJzpcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUZsb29kQWxlcnQoKTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIGNhc2UgJ2Vycm9yJzpcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUVycm9yKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICBjYXNlICd1aSc6XG4gICAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlVaUNsaWNrKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnZmxvYXRpbmdUZXh0JyAmJiBldi5neCAhPT0gdW5kZWZpbmVkICYmIGV2Lmd5ICE9PSB1bmRlZmluZWQgJiYgZXYudGV4dCkge1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGV2Lmd4LCBldi5neSwgZXYudGV4dCwgZXYuY29sb3IgfHwgJyNmZmY2ZTUnKTtcbiAgICAgIH0gZWxzZSBpZiAoZXYudHlwZSA9PT0gJ2VuZCcgJiYgZXYub3V0Y29tZSkge1xuICAgICAgICB0aGlzLmh1ZC5zaG93RW5kU2NyZWVuKGV2Lm91dGNvbWUsIHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoZ3g6IG51bWJlciwgZ3k6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdCA9IHRoaXMuc2ltLmdldFRpbGUoZ3gsIGd5KTtcbiAgICBjb25zdCBwb3MgPSB0aGlzLmdyaWRUb1NjcmVlbihneCwgZ3ksIHQgPyB0LmVsZXZhdGlvbiA6IDEpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwb3MueCwgcG9zLnkgLSAyNiwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhVUksIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMyYTFhMTInLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCgzNTApO1xuICAgIHRoaXMuZmxvYXRpbmdNc2dzLnB1c2goeyB0ZXh0OiB0eHQsIGxpZmU6IDEuMzUsIG1heExpZmU6IDEuMzUgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUZsb2F0aW5nTXNncyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qga2VwdDogRmxvYXRpbmdNc2dbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLmZsb2F0aW5nTXNncykge1xuICAgICAgbS5saWZlIC09IGR0O1xuICAgICAgaWYgKG0ubGlmZSA8PSAwKSB7XG4gICAgICAgIG0udGV4dC5kZXN0cm95KCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBtLnRleHQueSAtPSAyNCAqIGR0O1xuICAgICAgICBtLnRleHQuYWxwaGEgPSBNYXRoLm1pbigxLCBtLmxpZmUgLyAobS5tYXhMaWZlICogMC40NSkpO1xuICAgICAgICBrZXB0LnB1c2gobSk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuZmxvYXRpbmdNc2dzID0ga2VwdDtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jU3ByaXRlcygpOiB2b2lkIHtcbiAgICAvLyAxLiBCdWlsZGluZ3MgKHJlc2lkZW50aWFsLCB3ZWxsLCBncmFuYXJ5KVxuICAgIGNvbnN0IGFjdGl2ZUtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBjb25zdCBhY3RpdmVGbG9vZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcblxuICAgIGZvciAobGV0IGd5ID0gMDsgZ3kgPCBHUklEX1NJWkU7IGd5KyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX1NJWkU7IGd4KyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuc2ltLmdyaWRbZ3ldW2d4XTtcbiAgICAgICAgY29uc3Qga2V5ID0gYCR7Z3h9LCR7Z3l9YDtcbiAgICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9TY3JlZW4oZ3gsIGd5LCB0LmVsZXZhdGlvbik7XG4gICAgICAgIGNvbnN0IGRlcHRoQmFzZSA9IDIwICsgKGd4ICsgZ3kpICogNjtcblxuICAgICAgICBpZiAodC5idWlsZGluZyA9PT0gJ3Jlc2lkZW50aWFsJyB8fCB0LmJ1aWxkaW5nID09PSAnd2VsbCcgfHwgdC5idWlsZGluZyA9PT0gJ2dyYW5hcnknKSB7XG4gICAgICAgICAgYWN0aXZlS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBsZXQgc3ByID0gdGhpcy5idWlsZGluZ1Nwcml0ZXMuZ2V0KGtleSk7XG4gICAgICAgICAgaWYgKCFzcHIgfHwgc3ByLnRleHR1cmUua2V5ICE9PSB0LmJ1aWxkaW5nKSB7XG4gICAgICAgICAgICBpZiAoc3ByKSBzcHIuZGVzdHJveSgpO1xuICAgICAgICAgICAgc3ByID0gdGhpcy5hZGQuaW1hZ2UocG9zLngsIHBvcy55ICsgNiwgdC5idWlsZGluZyk7XG4gICAgICAgICAgICBzcHIuc2V0T3JpZ2luKDAuNSwgMC43OCk7XG4gICAgICAgICAgICBjb25zdCBzY2FsZSA9IHQuYnVpbGRpbmcgPT09ICdncmFuYXJ5JyA/IDAuMzcgOiB0LmJ1aWxkaW5nID09PSAnd2VsbCcgPyAwLjI4IDogMC4zMztcbiAgICAgICAgICAgIHNwci5zZXRTY2FsZShzY2FsZSk7XG4gICAgICAgICAgICB0aGlzLmJ1aWxkaW5nU3ByaXRlcy5zZXQoa2V5LCBzcHIpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBzcHIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55ICsgKHQuYnVpbGRpbmcgPT09ICd3ZWxsJyA/IDggOiAxMCkpO1xuICAgICAgICAgIHNwci5zZXREZXB0aChkZXB0aEJhc2UgKyAzKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIEZsb29kIHdhcm5pbmcgdGlsZSBpY29uIG92ZXIgZmxvb2RpbmcgYmxvY2tzXG4gICAgICAgIGlmICh0LmZsb29kTGV2ZWwgPj0gMzApIHtcbiAgICAgICAgICBhY3RpdmVGbG9vZHMuYWRkKGtleSk7XG4gICAgICAgICAgbGV0IGJhZGdlID0gdGhpcy5mbG9vZEJhZGdlcy5nZXQoa2V5KTtcbiAgICAgICAgICBpZiAoIWJhZGdlKSB7XG4gICAgICAgICAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAxMiwgMHhkOTRhMzgsIDAuOTUpO1xuICAgICAgICAgICAgYmcuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmZmY1ZTApO1xuICAgICAgICAgICAgY29uc3QgaWNvID0gdGhpcy5hZGRcbiAgICAgICAgICAgICAgLnRleHQoMCwgMCwgJ1x1RDgzRFx1RENBNyEnLCB7XG4gICAgICAgICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVVJLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgICAgICAgIH0pXG4gICAgICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgICAgICAgYmFkZ2UgPSB0aGlzLmFkZC5jb250YWluZXIocG9zLngsIHBvcy55IC0gMzQsIFtiZywgaWNvXSk7XG4gICAgICAgICAgICB0aGlzLmZsb29kQmFkZ2VzLnNldChrZXksIGJhZGdlKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDYgKyBneCArIGd5KSAqIDMuNTtcbiAgICAgICAgICBiYWRnZS5zZXRQb3NpdGlvbihwb3MueCwgcG9zLnkgLSAzNiArIGJvYik7XG4gICAgICAgICAgYmFkZ2Uuc2V0RGVwdGgoMzAwICsgZ3ggKyBneSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtrLCBzcHJdIG9mIHRoaXMuYnVpbGRpbmdTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVLZXlzLmhhcyhrKSkge1xuICAgICAgICBzcHIuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmJ1aWxkaW5nU3ByaXRlcy5kZWxldGUoayk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBbaywgYmFkZ2VdIG9mIHRoaXMuZmxvb2RCYWRnZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUZsb29kcy5oYXMoaykpIHtcbiAgICAgICAgYmFkZ2UuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmZsb29kQmFkZ2VzLmRlbGV0ZShrKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBUcmFkZSBCYXJnZXNcbiAgICBjb25zdCBhY3RpdmVCYXJnZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgYiBvZiB0aGlzLnNpbS5iYXJnZXMpIHtcbiAgICAgIGFjdGl2ZUJhcmdlSWRzLmFkZChiLmlkKTtcbiAgICAgIGxldCBzcHIgPSB0aGlzLmJhcmdlU3ByaXRlcy5nZXQoYi5pZCk7XG4gICAgICBpZiAoIXNwcikge1xuICAgICAgICBzcHIgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmFyZ2UnKTtcbiAgICAgICAgc3ByLnNldE9yaWdpbigwLjUsIDAuNjUpO1xuICAgICAgICBzcHIuc2V0U2NhbGUoMC4yOCk7XG4gICAgICAgIHRoaXMuYmFyZ2VTcHJpdGVzLnNldChiLmlkLCBzcHIpO1xuICAgICAgfVxuICAgICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9TY3JlZW4oYi54LCBiLnksIDApO1xuICAgICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDQgKyBiLmlkKSAqIDI7XG4gICAgICBzcHIuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55ICsgNCArIGJvYik7XG4gICAgICAvLyBCYXJnZSBzcHJpdGUgZmFjZXMgU0UgbmF0dXJhbGx5IGFsb25nIGd5PTExOyBrZWVwIHVwcmlnaHQgYW5kIGdlbnRseSBhbmdsZSB3aGVuIHR1cm5pbmcgTkVcbiAgICAgIHNwci5zZXRGbGlwWChmYWxzZSk7XG4gICAgICBzcHIuc2V0QW5nbGUoYi5wYXRoSW5kZXggPj0gR1JJRF9TSVpFIC0gMSA/IC0xNCA6IDApO1xuICAgICAgc3ByLnNldERlcHRoKDI0ICsgKGIueCArIGIueSkgKiA2ICsgNCk7XG4gICAgICBpZiAoYi5zdGFtcGVkKSB7XG4gICAgICAgIHNwci5zZXRUaW50KDB4ZmZmMWM5KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNwci5jbGVhclRpbnQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByXSBvZiB0aGlzLmJhcmdlU3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlQmFyZ2VJZHMuaGFzKGlkKSkge1xuICAgICAgICBzcHIuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmJhcmdlU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIENvbnRvdXIgbGFiZWxzIHZpc2liaWxpdHlcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuY29udG91clRleHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICB0aGlzLmNvbnRvdXJUZXh0c1tpXS5zZXRWaXNpYmxlKHRoaXMuc2ltLmNvbnRvdXJPbik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJXb3JsZCgpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy50ZXJyYWluR2Z4O1xuICAgIGNvbnN0IG92ID0gdGhpcy5vdmVybGF5R2Z4O1xuICAgIGcuY2xlYXIoKTtcbiAgICBvdi5jbGVhcigpO1xuXG4gICAgY29uc3QgaXNNb25zb29uID0gdGhpcy5zaW0uc2Vhc29uID09PSAnbW9uc29vbic7XG4gICAgY29uc3QgaHcgPSBUSUxFX1cgLyAyO1xuICAgIGNvbnN0IGhoID0gVElMRV9IIC8gMjtcblxuICAgIC8vIERyYXcgaXNvbWV0cmljIHRpbGVzIGJhY2stdG8tZnJvbnRcbiAgICBmb3IgKGxldCBzdW0gPSAwOyBzdW0gPD0gKEdSSURfU0laRSAtIDEpICogMjsgc3VtKyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX1NJWkU7IGd4KyspIHtcbiAgICAgICAgY29uc3QgZ3kgPSBzdW0gLSBneDtcbiAgICAgICAgaWYgKGd5IDwgMCB8fCBneSA+PSBHUklEX1NJWkUpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5zaW0uZ3JpZFtneV1bZ3hdO1xuICAgICAgICBjb25zdCBjID0gdGhpcy5ncmlkVG9TY3JlZW4oZ3gsIGd5LCB0LmVsZXZhdGlvbik7XG5cbiAgICAgICAgaWYgKHQuaXNSaXZlcikge1xuICAgICAgICAgIHRoaXMuZHJhd0NhbmFsVGlsZShnLCB0LCBjLngsIGMueSwgaHcsIGhoLCBpc01vbnNvb24pO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuZHJhd0xhbmRUaWxlKGcsIHQsIGMueCwgYy55LCBodywgaGgsIGlzTW9uc29vbik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDb3ZlcmVkIEJyaWNrIERyYWluIG9yIEVtYmFua21lbnQgV2FsbFxuICAgICAgICBpZiAodC5idWlsZGluZyA9PT0gJ2RyYWluJykge1xuICAgICAgICAgIHRoaXMuZHJhd0RyYWluVGlsZShnLCB0LCBjLngsIGMueSwgaHcsIGhoLCBpc01vbnNvb24pO1xuICAgICAgICB9IGVsc2UgaWYgKHQuYnVpbGRpbmcgPT09ICd3YWxsJykge1xuICAgICAgICAgIHRoaXMuZHJhd1dhbGxUaWxlKGcsIGMueCwgYy55LCBodywgaGgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gRmxvb2Qgd2F0ZXIgc2hlZW4gb24gbGFuZCB0aWxlc1xuICAgICAgICBpZiAoIXQuaXNSaXZlciAmJiB0LmZsb29kTGV2ZWwgPiA4KSB7XG4gICAgICAgICAgY29uc3QgYWxwaGEgPSBQaGFzZXIuTWF0aC5DbGFtcCgodC5mbG9vZExldmVsIC8gMTAwKSAqIDAuNjUsIDAuMTIsIDAuNjUpO1xuICAgICAgICAgIG92LmZpbGxTdHlsZSgweDJkOTRiNSwgYWxwaGEpO1xuICAgICAgICAgIG92LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIG92Lm1vdmVUbyhjLngsIGMueSAtIGhoKTtcbiAgICAgICAgICBvdi5saW5lVG8oYy54ICsgaHcsIGMueSk7XG4gICAgICAgICAgb3YubGluZVRvKGMueCwgYy55ICsgaGgpO1xuICAgICAgICAgIG92LmxpbmVUbyhjLnggLSBodywgYy55KTtcbiAgICAgICAgICBvdi5jbG9zZVBhdGgoKTtcbiAgICAgICAgICBvdi5maWxsUGF0aCgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU3RhbXBlZCAxOjI6NCBicmljayBzZWFsIGdvbGRlbiBjb3JuZXIgcGlwXG4gICAgICAgIGlmICh0LnN0YW1wZWQgJiYgdC5idWlsZGluZyAhPT0gJ25vbmUnKSB7XG4gICAgICAgICAgb3YuZmlsbFN0eWxlKDB4ZjdjYjZhLCAwLjk1KTtcbiAgICAgICAgICBvdi5maWxsQ2lyY2xlKGMueCwgYy55ICsgaGggLSA4LCA0KTtcbiAgICAgICAgICBvdi5saW5lU3R5bGUoMS41LCAweDQyMmIxZSwgMSk7XG4gICAgICAgICAgb3Yuc3Ryb2tlQ2lyY2xlKGMueCwgYy55ICsgaGggLSA4LCA0KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIE1pc3Npbmcgd2VsbCB3YXRlciBzdWJ0bGUgZHJvcGxldCBpbmRpY2F0b3Igb24gcmVzaWRlbnRpYWwgYmxvY2tzXG4gICAgICAgIGlmICh0LmJ1aWxkaW5nID09PSAncmVzaWRlbnRpYWwnICYmICF0Lmhhc1dhdGVyICYmIHQuZmxvb2RMZXZlbCA8IDMwKSB7XG4gICAgICAgICAgb3YuZmlsbFN0eWxlKDB4ZjVjMjU4LCAwLjkpO1xuICAgICAgICAgIG92LmZpbGxDaXJjbGUoYy54ICsgMTgsIGMueSAtIDI2LCA2KTtcbiAgICAgICAgICBvdi5saW5lU3R5bGUoMS41LCAweDJhMWExMiwgMSk7XG4gICAgICAgICAgb3Yuc3Ryb2tlQ2lyY2xlKGMueCArIDE4LCBjLnkgLSAyNiwgNik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDb250b3VyIE92ZXJsYXkgc2xvcGUgYXJyb3dzXG4gICAgICAgIGlmICh0aGlzLnNpbS5jb250b3VyT24gJiYgIXQuaXNSaXZlciAmJiB0LmZsb3dEaXIpIHtcbiAgICAgICAgICB0aGlzLmRyYXdTbG9wZUFycm93KG92LCBjLngsIGMueSwgdC5mbG93RGlyLmR4LCB0LmZsb3dEaXIuZHksIHQuaXNEcmFpbmVkID8gMHg1ZmQxY2UgOiAweGY0YjY2OCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBIb3ZlciBoaWdobGlnaHQgJiBXZWxsIGNvdmVyYWdlIHByZXZpZXdcbiAgICBpZiAodGhpcy5ob3ZlclRpbGUgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGNvbnN0IGh0ID0gdGhpcy5zaW0uZ2V0VGlsZSh0aGlzLmhvdmVyVGlsZS5neCwgdGhpcy5ob3ZlclRpbGUuZ3kpO1xuICAgICAgaWYgKGh0KSB7XG4gICAgICAgIGNvbnN0IGhjID0gdGhpcy5ncmlkVG9TY3JlZW4oaHQuZ3gsIGh0Lmd5LCBodC5lbGV2YXRpb24pO1xuICAgICAgICBjb25zdCB0b29sID0gdGhpcy5zaW0uc2VsZWN0ZWRUb29sO1xuXG4gICAgICAgIC8vIElmIHBsYWNpbmcgYSBXZWxsLCBwcmV2aWV3IGl0cyAyLXRpbGUgd2F0ZXIgcmFkaXVzXG4gICAgICAgIGlmICh0b29sID09PSAnd2VsbCcpIHtcbiAgICAgICAgICBmb3IgKGxldCBkeSA9IC0yOyBkeSA8PSAyOyBkeSsrKSB7XG4gICAgICAgICAgICBmb3IgKGxldCBkeCA9IC0yOyBkeCA8PSAyOyBkeCsrKSB7XG4gICAgICAgICAgICAgIGlmIChNYXRoLmFicyhkeCkgKyBNYXRoLmFicyhkeSkgPiAyKSBjb250aW51ZTtcbiAgICAgICAgICAgICAgY29uc3QgbnQgPSB0aGlzLnNpbS5nZXRUaWxlKGh0Lmd4ICsgZHgsIGh0Lmd5ICsgZHkpO1xuICAgICAgICAgICAgICBpZiAoIW50IHx8IG50LmlzUml2ZXIpIGNvbnRpbnVlO1xuICAgICAgICAgICAgICBjb25zdCBuYyA9IHRoaXMuZ3JpZFRvU2NyZWVuKG50Lmd4LCBudC5neSwgbnQuZWxldmF0aW9uKTtcbiAgICAgICAgICAgICAgb3YuZmlsbFN0eWxlKDB4NWZkMWNlLCAwLjIpO1xuICAgICAgICAgICAgICBvdi5iZWdpblBhdGgoKTtcbiAgICAgICAgICAgICAgb3YubW92ZVRvKG5jLngsIG5jLnkgLSBoaCk7XG4gICAgICAgICAgICAgIG92LmxpbmVUbyhuYy54ICsgaHcsIG5jLnkpO1xuICAgICAgICAgICAgICBvdi5saW5lVG8obmMueCwgbmMueSArIGhoKTtcbiAgICAgICAgICAgICAgb3YubGluZVRvKG5jLnggLSBodywgbmMueSk7XG4gICAgICAgICAgICAgIG92LmNsb3NlUGF0aCgpO1xuICAgICAgICAgICAgICBvdi5maWxsUGF0aCgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIG92LmxpbmVTdHlsZSgyLjUsIHRvb2wgPT09ICdkZW1vbGlzaCcgPyAweGZmN2M2YiA6IDB4ZmZmM2QxLCAwLjk1KTtcbiAgICAgICAgb3YuYmVnaW5QYXRoKCk7XG4gICAgICAgIG92Lm1vdmVUbyhoYy54LCBoYy55IC0gaGgpO1xuICAgICAgICBvdi5saW5lVG8oaGMueCArIGh3LCBoYy55KTtcbiAgICAgICAgb3YubGluZVRvKGhjLngsIGhjLnkgKyBoaCk7XG4gICAgICAgIG92LmxpbmVUbyhoYy54IC0gaHcsIGhjLnkpO1xuICAgICAgICBvdi5jbG9zZVBhdGgoKTtcbiAgICAgICAgb3Yuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0xhbmRUaWxlKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB0OiBUaWxlRGF0YSxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIGh3OiBudW1iZXIsXG4gICAgaGg6IG51bWJlcixcbiAgICBpc01vbnNvb246IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgY29uc3QgYmFzZURlcHRoID0gdC5lbGV2YXRpb24gKiBFTEVWX1NURVAgKyAxNDtcbiAgICBjb25zdCB0b3BDb2xvcnMgPSBpc01vbnNvb25cbiAgICAgID8gWzB4M2I2YzZlLCAweGE4ODQ1NCwgMHhiODk2NjIsIDB4YzdhNzc0XVxuICAgICAgOiBbMHgyYjhhOGUsIDB4ZDRhOTZlLCAweGUyYmM4NCwgMHhlZGQwOWNdO1xuXG4gICAgY29uc3QgdG9wQ29sID0gdG9wQ29sb3JzW3QuZWxldmF0aW9uXSB8fCAweGUyYmM4NDtcbiAgICBjb25zdCBsZWZ0Q29sID0gaXNNb25zb29uID8gMHg4ZjU1MzQgOiAweGI1NmU0MztcbiAgICBjb25zdCByaWdodENvbCA9IGlzTW9uc29vbiA/IDB4NjkzNzIwIDogMHg4YTQ5MmI7XG5cbiAgICAvLyBMZWZ0IGV4dHJ1ZGVkIGJyaWNrIGNsaWZmIGZhY2VcbiAgICBnLmZpbGxTdHlsZShsZWZ0Q29sLCAxKTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKHggLSBodywgeSk7XG4gICAgZy5saW5lVG8oeCwgeSArIGhoKTtcbiAgICBnLmxpbmVUbyh4LCB5ICsgaGggKyBiYXNlRGVwdGgpO1xuICAgIGcubGluZVRvKHggLSBodywgeSArIGJhc2VEZXB0aCk7XG4gICAgZy5jbG9zZVBhdGgoKTtcbiAgICBnLmZpbGxQYXRoKCk7XG5cbiAgICAvLyBSaWdodCBleHRydWRlZCBicmljayBjbGlmZiBmYWNlXG4gICAgZy5maWxsU3R5bGUocmlnaHRDb2wsIDEpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oeCwgeSArIGhoKTtcbiAgICBnLmxpbmVUbyh4ICsgaHcsIHkpO1xuICAgIGcubGluZVRvKHggKyBodywgeSArIGJhc2VEZXB0aCk7XG4gICAgZy5saW5lVG8oeCwgeSArIGhoICsgYmFzZURlcHRoKTtcbiAgICBnLmNsb3NlUGF0aCgpO1xuICAgIGcuZmlsbFBhdGgoKTtcblxuICAgIC8vIFRvcCBzYW5kc3RvbmUvdGVycmFjb3R0YSBkaWFtb25kIGZhY2VcbiAgICBnLmZpbGxTdHlsZSh0b3BDb2wsIDEpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oeCwgeSAtIGhoKTtcbiAgICBnLmxpbmVUbyh4ICsgaHcsIHkpO1xuICAgIGcubGluZVRvKHgsIHkgKyBoaCk7XG4gICAgZy5saW5lVG8oeCAtIGh3LCB5KTtcbiAgICBnLmNsb3NlUGF0aCgpO1xuICAgIGcuZmlsbFBhdGgoKTtcblxuICAgIC8vIENyaXNwIHJpZ2h0LWFuZ2xlIEhhcmFwcGFuIGdyaWQgYXZlbnVlIGJvcmRlclxuICAgIGcubGluZVN0eWxlKDEsIDB4OWM2ZDQ0LCAwLjQ1KTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NhbmFsVGlsZShcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgdDogVGlsZURhdGEsXG4gICAgeDogbnVtYmVyLFxuICAgIHk6IG51bWJlcixcbiAgICBodzogbnVtYmVyLFxuICAgIGhoOiBudW1iZXIsXG4gICAgaXNNb25zb29uOiBib29sZWFuXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGRlcHRoID0gMTI7XG4gICAgY29uc3Qgd2F0ZXJDb2wgPSBpc01vbnNvb24gPyAweDIwNmY3YSA6IDB4MmM4ZTk0O1xuICAgIGNvbnN0IHdhdmVTaGlmdCA9IE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyLjggKyB0Lmd4ICogMC43ICsgdC5neSAqIDAuNykgKiAyLjU7XG5cbiAgICAvLyBPdXRlciBjYW5hbCB3YWxsIHNpZGVzXG4gICAgZy5maWxsU3R5bGUoMHg2YjQ1MmQsIDEpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oeCAtIGh3LCB5KTtcbiAgICBnLmxpbmVUbyh4LCB5ICsgaGgpO1xuICAgIGcubGluZVRvKHgsIHkgKyBoaCArIGRlcHRoKTtcbiAgICBnLmxpbmVUbyh4IC0gaHcsIHkgKyBkZXB0aCk7XG4gICAgZy5jbG9zZVBhdGgoKTtcbiAgICBnLmZpbGxQYXRoKCk7XG5cbiAgICBnLmZpbGxTdHlsZSgweDRmMzExZSwgMSk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyh4LCB5ICsgaGgpO1xuICAgIGcubGluZVRvKHggKyBodywgeSk7XG4gICAgZy5saW5lVG8oeCArIGh3LCB5ICsgZGVwdGgpO1xuICAgIGcubGluZVRvKHgsIHkgKyBoaCArIGRlcHRoKTtcbiAgICBnLmNsb3NlUGF0aCgpO1xuICAgIGcuZmlsbFBhdGgoKTtcblxuICAgIC8vIFdhdGVyIHN1cmZhY2VcbiAgICBnLmZpbGxTdHlsZSh3YXRlckNvbCwgMSk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyh4LCB5IC0gaGgpO1xuICAgIGcubGluZVRvKHggKyBodywgeSk7XG4gICAgZy5saW5lVG8oeCwgeSArIGhoKTtcbiAgICBnLmxpbmVUbyh4IC0gaHcsIHkpO1xuICAgIGcuY2xvc2VQYXRoKCk7XG4gICAgZy5maWxsUGF0aCgpO1xuXG4gICAgLy8gU2lsdCBzaG9hbCBvdmVybGF5IHByb3BvcnRpb25hbCB0byB0LnNpbHRcbiAgICBpZiAodC5zaWx0ID4gMTgpIHtcbiAgICAgIGNvbnN0IHNpbHRBbHBoYSA9IFBoYXNlci5NYXRoLkNsYW1wKCh0LnNpbHQgLSAxNSkgLyA4NSwgMC4xMiwgMC44NSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGI4ODY0OSwgc2lsdEFscGhhKTtcbiAgICAgIGcuZmlsbEVsbGlwc2UoeCwgeSwgaHcgKiAxLjE1ICogKHQuc2lsdCAvIDEwMCksIGhoICogMS4wNSAqICh0LnNpbHQgLyAxMDApKTtcbiAgICB9XG5cbiAgICAvLyBBbmltYXRlZCB0dXJxdW9pc2Ugc2hpbW1lciBsaW5lXG4gICAgZy5saW5lU3R5bGUoMS41LCAweDdjZTNlMCwgMC40OCk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyh4IC0gMTQgKyB3YXZlU2hpZnQsIHkgLSAzKTtcbiAgICBnLmxpbmVUbyh4ICsgMTIgKyB3YXZlU2hpZnQsIHkgKyA0KTtcbiAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgIC8vIEhpZ2gtc2lsdCB3YXJuaW5nIHJpbmcgc28gcGxheWVyIGtub3dzIHRvIERyZWRnZVxuICAgIGlmICh0LnNpbHQgPj0gNjUpIHtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4ZjRiNjY4LCAwLjg1KTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKHgsIHksIDEwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEcmFpblRpbGUoXG4gICAgZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHQ6IFRpbGVEYXRhLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgaHc6IG51bWJlcixcbiAgICBoaDogbnVtYmVyLFxuICAgIGlzTW9uc29vbjogYm9vbGVhblxuICApOiB2b2lkIHtcbiAgICAvLyBDb3ZlcmVkIHRlcnJhY290dGEgYnJpY2sgY2hhbm5lbCBwbGF0ZVxuICAgIGcuZmlsbFN0eWxlKDB4OWM0ODI5LCAwLjk1KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKHgsIHkgLSBoaCAqIDAuNTYpO1xuICAgIGcubGluZVRvKHggKyBodyAqIDAuNTYsIHkpO1xuICAgIGcubGluZVRvKHgsIHkgKyBoaCAqIDAuNTYpO1xuICAgIGcubGluZVRvKHggLSBodyAqIDAuNTYsIHkpO1xuICAgIGcuY2xvc2VQYXRoKCk7XG4gICAgZy5maWxsUGF0aCgpO1xuXG4gICAgLy8gQ29ubmVjdCBjaGFubmVscyB0byBvcnRob2dvbmFsIG5laWdoYm9yIGRyYWlucyBvciByaXZlcnNcbiAgICBjb25zdCBkaXJzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlciwgbnVtYmVyXVtdID0gW1xuICAgICAgWzEsIDAsIGh3ICogMC41LCBoaCAqIDAuNV0sXG4gICAgICBbLTEsIDAsIC1odyAqIDAuNSwgLWhoICogMC41XSxcbiAgICAgIFswLCAxLCAtaHcgKiAwLjUsIGhoICogMC41XSxcbiAgICAgIFswLCAtMSwgaHcgKiAwLjUsIC1oaCAqIDAuNV0sXG4gICAgXTtcblxuICAgIGNvbnN0IHdhdGVyQ29sb3IgPSB0LmlzRHJhaW5lZCA/IChpc01vbnNvb24gPyAweDYyZjBlYiA6IDB4M2VjMmJmKSA6IDB4NmU0YTM4O1xuICAgIGcubGluZVN0eWxlKDcsIDB4N2EzNDFjLCAxKTtcbiAgICBmb3IgKGNvbnN0IFtkeCwgZHksIG94LCBveV0gb2YgZGlycykge1xuICAgICAgY29uc3QgbiA9IHRoaXMuc2ltLmdldFRpbGUodC5neCArIGR4LCB0Lmd5ICsgZHkpO1xuICAgICAgaWYgKG4gJiYgKG4uYnVpbGRpbmcgPT09ICdkcmFpbicgfHwgbi5pc1JpdmVyKSkge1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyh4LCB5KTtcbiAgICAgICAgZy5saW5lVG8oeCArIG94LCB5ICsgb3kpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBJbm5lciBmbG93aW5nIHdhdGVyIGNoYW5uZWxcbiAgICBnLmxpbmVTdHlsZSgzLjUsIHdhdGVyQ29sb3IsIDAuOTUpO1xuICAgIGZvciAoY29uc3QgW2R4LCBkeSwgb3gsIG95XSBvZiBkaXJzKSB7XG4gICAgICBjb25zdCBuID0gdGhpcy5zaW0uZ2V0VGlsZSh0Lmd4ICsgZHgsIHQuZ3kgKyBkeSk7XG4gICAgICBpZiAobiAmJiAobi5idWlsZGluZyA9PT0gJ2RyYWluJyB8fCBuLmlzUml2ZXIpKSB7XG4gICAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICAgIGcubW92ZVRvKHgsIHkpO1xuICAgICAgICBnLmxpbmVUbyh4ICsgb3gsIHkgKyBveSk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFuaW1hdGVkIGZsb3cgYmVhZCBtb3ZpbmcgYWxvbmcgZmxvd0RpciB3aGVuIGRyYWluZWRcbiAgICBpZiAodC5pc0RyYWluZWQgJiYgdC5mbG93RGlyKSB7XG4gICAgICBjb25zdCBwdWxzZSA9ICh0aGlzLmFuaW1UaW1lICogKGlzTW9uc29vbiA/IDIuNiA6IDEuMykgKyAodC5neCArIHQuZ3kpICogMC4yNSkgJSAxO1xuICAgICAgY29uc3Qgc3ggPSAodC5mbG93RGlyLmR4IC0gdC5mbG93RGlyLmR5KSAqIChodyAqIDAuNSk7XG4gICAgICBjb25zdCBzeSA9ICh0LmZsb3dEaXIuZHggKyB0LmZsb3dEaXIuZHkpICogKGhoICogMC41KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4YzRmZmZlLCAwLjk1KTtcbiAgICAgIGcuZmlsbENpcmNsZSh4ICsgc3ggKiAocHVsc2UgLSAwLjM1KSwgeSArIHN5ICogKHB1bHNlIC0gMC4zNSksIDIuOCk7XG4gICAgfSBlbHNlIGlmICghdC5pc0RyYWluZWQpIHtcbiAgICAgIC8vIEJsb2NrZWQvZGlzY29ubmVjdGVkIGRyYWluIGluZGljYXRvclxuICAgICAgZy5maWxsU3R5bGUoMHhmNWE2NDIsIDAuOTUpO1xuICAgICAgZy5maWxsQ2lyY2xlKHgsIHksIDQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1dhbGxUaWxlKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIGh3OiBudW1iZXIsXG4gICAgaGg6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBjb25zdCBoID0gMTQ7XG4gICAgLy8gTGVmdCB3YWxsIGZhY2VcbiAgICBnLmZpbGxTdHlsZSgweGI4NTIzMywgMSk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyh4IC0gaHcgKiAwLjcyLCB5KTtcbiAgICBnLmxpbmVUbyh4LCB5ICsgaGggKiAwLjcyKTtcbiAgICBnLmxpbmVUbyh4LCB5ICsgaGggKiAwLjcyIC0gaCk7XG4gICAgZy5saW5lVG8oeCAtIGh3ICogMC43MiwgeSAtIGgpO1xuICAgIGcuY2xvc2VQYXRoKCk7XG4gICAgZy5maWxsUGF0aCgpO1xuXG4gICAgLy8gUmlnaHQgd2FsbCBmYWNlXG4gICAgZy5maWxsU3R5bGUoMHg4NzM4MWYsIDEpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oeCwgeSArIGhoICogMC43Mik7XG4gICAgZy5saW5lVG8oeCArIGh3ICogMC43MiwgeSk7XG4gICAgZy5saW5lVG8oeCArIGh3ICogMC43MiwgeSAtIGgpO1xuICAgIGcubGluZVRvKHgsIHkgKyBoaCAqIDAuNzIgLSBoKTtcbiAgICBnLmNsb3NlUGF0aCgpO1xuICAgIGcuZmlsbFBhdGgoKTtcblxuICAgIC8vIFRvcCBicmljayBjYXBcbiAgICBnLmZpbGxTdHlsZSgweGQ5ODc1MiwgMSk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyh4LCB5IC0gaGggKiAwLjcyIC0gaCk7XG4gICAgZy5saW5lVG8oeCArIGh3ICogMC43MiwgeSAtIGgpO1xuICAgIGcubGluZVRvKHgsIHkgKyBoaCAqIDAuNzIgLSBoKTtcbiAgICBnLmxpbmVUbyh4IC0gaHcgKiAwLjcyLCB5IC0gaCk7XG4gICAgZy5jbG9zZVBhdGgoKTtcbiAgICBnLmZpbGxQYXRoKCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdTbG9wZUFycm93KFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIGR4OiBudW1iZXIsXG4gICAgZHk6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHZ4ID0gKGR4IC0gZHkpICogMTQ7XG4gICAgY29uc3QgdnkgPSAoZHggKyBkeSkgKiA3O1xuICAgIGNvbnN0IGV4ID0geCArIHZ4O1xuICAgIGNvbnN0IGV5ID0geSArIHZ5ICsgODtcbiAgICBnLmxpbmVTdHlsZSgyLCBjb2xvciwgMC45KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKHgsIHkgKyA4KTtcbiAgICBnLmxpbmVUbyhleCwgZXkpO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIGcuZmlsbFN0eWxlKGNvbG9yLCAwLjk1KTtcbiAgICBnLmZpbGxDaXJjbGUoZXgsIGV5LCAyLjUpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJNb25zb29uUmFpbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucmFpbkdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgaWYgKHRoaXMuc2ltLnNlYXNvbiAhPT0gJ21vbnNvb24nIHx8IHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICAvLyBTdWJ0bGUgY29vbCBtb25zb29uIGNsb3VkIHZlaWxcbiAgICBnLmZpbGxTdHlsZSgweDE2Mzg0NywgMC4xNCk7XG4gICAgZy5maWxsUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIGcubGluZVN0eWxlKDEuNCwgMHhiOGYwZmYsIDAuNDUpO1xuICAgIGZvciAoY29uc3QgciBvZiB0aGlzLnJhaW5Ecm9wcykge1xuICAgICAgaWYgKCF0aGlzLnNpbS5wYXVzZWQpIHtcbiAgICAgICAgci55ICs9IHIuc3BlZWQgKiBkdDtcbiAgICAgICAgci54IC09IHIuc3BlZWQgKiAwLjIyICogZHQ7XG4gICAgICAgIGlmIChyLnkgPiBoICsgMjApIHtcbiAgICAgICAgICByLnkgPSAtMjA7XG4gICAgICAgICAgci54ID0gTWF0aC5yYW5kb20oKSAqICh3ICsgMTgwKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoci54IDwgLTMwKSB7XG4gICAgICAgICAgci54ID0gdyArIDMwO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oci54LCByLnkpO1xuICAgICAgZy5saW5lVG8oci54IC0gci5sZW4gKiAwLjIyLCByLnkgKyByLmxlbik7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBCdWlsZGluZ1R5cGUsXG4gIENpdHlTbmFwc2hvdCxcbiAgRFJZX0RVUkFUSU9OLFxuICBHYW1lU2NyZWVuLFxuICBHUklEX1NJWkUsXG4gIE1PTlNPT05fRFVSQVRJT04sXG4gIFNlYXNvblBoYXNlLFxuICBUQVJHRVRfUFJPU1BFUklUWSxcbiAgVGlsZURhdGEsXG4gIFRPT0xfQ09TVFMsXG4gIFRvb2xUeXBlLFxuICBUcmFkZUJhcmdlLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBTaW1FdmVudCB7XG4gIHR5cGU6ICd0b2FzdCcgfCAnc2Z4JyB8ICdmbG9hdGluZ1RleHQnIHwgJ2VuZCc7XG4gIHRleHQ/OiBzdHJpbmc7XG4gIHRvbmU/OiAnaW5mbycgfCAnZ29vZCcgfCAnd2Fybic7XG4gIHNmeD86ICdicmljaycgfCAnd2F0ZXInIHwgJ2RyZWRnZScgfCAnc2VhbCcgfCAndHJhZGUnIHwgJ2Zsb29kJyB8ICdlcnJvcicgfCAndWknO1xuICBneD86IG51bWJlcjtcbiAgZ3k/OiBudW1iZXI7XG4gIGNvbG9yPzogc3RyaW5nO1xuICBvdXRjb21lPzogJ3ZpY3RvcnknIHwgJ2dhbWVvdmVyJztcbn1cblxuZXhwb3J0IGNsYXNzIENpdHlTaW11bGF0aW9uIHtcbiAgcHVibGljIGdyaWQ6IFRpbGVEYXRhW11bXSA9IFtdO1xuICBwdWJsaWMgY2FuYWxQYXRoOiB7IGd4OiBudW1iZXI7IGd5OiBudW1iZXIgfVtdID0gW107XG4gIHB1YmxpYyBiYXJnZXM6IFRyYWRlQmFyZ2VbXSA9IFtdO1xuXG4gIHB1YmxpYyBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwdWJsaWMgc2NvcmUgPSAwOyAvLyBUcmFkZSBQcm9zcGVyaXR5XG4gIHB1YmxpYyBoZWFsdGggPSA4NTtcbiAgcHVibGljIGJyaWNrcyA9IDE4NTtcbiAgcHVibGljIHBvcHVsYXRpb24gPSAwO1xuICBwdWJsaWMgbW9uc29vbkN5Y2xlID0gMTtcbiAgcHVibGljIHNlYXNvbjogU2Vhc29uUGhhc2UgPSAnZHJ5JztcbiAgcHVibGljIHNlYXNvblRpbWVyID0gRFJZX0RVUkFUSU9OO1xuICBwdWJsaWMgd2VpZ2h0VGllciA9IDE7IC8vIDEuLjNcbiAgcHVibGljIGJyaWNrQ29tcGxpYW5jZSA9IDgwO1xuICBwdWJsaWMgY29udG91ck9uID0gZmFsc2U7XG4gIHB1YmxpYyBzZWxlY3RlZFRvb2w6IFRvb2xUeXBlID0gJ3Jlc2lkZW50aWFsJztcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuICBwdWJsaWMgZW5kbGVzcyA9IGZhbHNlO1xuICBwdWJsaWMgaG92ZXJUaWxlOiB7IGd4OiBudW1iZXI7IGd5OiBudW1iZXIgfSA9IHsgZ3g6IDUsIGd5OiA1IH07XG5cbiAgcHJpdmF0ZSBuZXh0QmFyZ2VJZCA9IDE7XG4gIHByaXZhdGUgYmFyZ2VTcGF3blRpbWVyID0gMy41O1xuICBwcml2YXRlIGluY29tZVRpbWVyID0gMDtcbiAgcHJpdmF0ZSBmbG9vZEFsZXJ0Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIGV2ZW50czogU2ltRXZlbnRbXSA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMucmVzZXQoJ3RpdGxlJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQoaW5pdGlhbFNjcmVlbjogR2FtZVNjcmVlbiA9ICdwbGF5aW5nJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gaW5pdGlhbFNjcmVlbjtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLmhlYWx0aCA9IDg1O1xuICAgIHRoaXMuYnJpY2tzID0gMTg1O1xuICAgIHRoaXMucG9wdWxhdGlvbiA9IDA7XG4gICAgdGhpcy5tb25zb29uQ3ljbGUgPSAxO1xuICAgIHRoaXMuc2Vhc29uID0gJ2RyeSc7XG4gICAgdGhpcy5zZWFzb25UaW1lciA9IERSWV9EVVJBVElPTjtcbiAgICB0aGlzLndlaWdodFRpZXIgPSAxO1xuICAgIHRoaXMuYnJpY2tDb21wbGlhbmNlID0gODI7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVuZGxlc3MgPSBmYWxzZTtcbiAgICB0aGlzLmJhcmdlcyA9IFtdO1xuICAgIHRoaXMuYmFyZ2VTcGF3blRpbWVyID0gMi41O1xuICAgIHRoaXMuaW5jb21lVGltZXIgPSAwO1xuICAgIHRoaXMuZmxvb2RBbGVydENvb2xkb3duID0gMDtcbiAgICB0aGlzLmV2ZW50cyA9IFtdO1xuXG4gICAgdGhpcy5idWlsZFRlcnJhaW4oKTtcbiAgICB0aGlzLnNlZWRTdGFydGVyQ2l0eSgpO1xuICAgIHRoaXMucmVjb21wdXRlTmV0d29ya3MoKTtcbiAgICB0aGlzLnNwYXduQmFyZ2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRUZXJyYWluKCk6IHZvaWQge1xuICAgIHRoaXMuZ3JpZCA9IFtdO1xuICAgIHRoaXMuY2FuYWxQYXRoID0gW107XG5cbiAgICBmb3IgKGxldCBneSA9IDA7IGd5IDwgR1JJRF9TSVpFOyBneSsrKSB7XG4gICAgICBjb25zdCByb3c6IFRpbGVEYXRhW10gPSBbXTtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX1NJWkU7IGd4KyspIHtcbiAgICAgICAgY29uc3QgaXNSaXZlciA9IGd4ID09PSBHUklEX1NJWkUgLSAxIHx8IGd5ID09PSBHUklEX1NJWkUgLSAxO1xuICAgICAgICBsZXQgZWxldmF0aW9uID0gMTtcbiAgICAgICAgaWYgKGlzUml2ZXIpIHtcbiAgICAgICAgICBlbGV2YXRpb24gPSAwO1xuICAgICAgICB9IGVsc2UgaWYgKGd4IDw9IDMgJiYgZ3kgPD0gNCkge1xuICAgICAgICAgIGVsZXZhdGlvbiA9IDM7IC8vIEVsZXZhdGVkIENpdGFkZWwgTW91bmRcbiAgICAgICAgfSBlbHNlIGlmIChneCA8PSA3ICYmIGd5IDw9IDgpIHtcbiAgICAgICAgICBlbGV2YXRpb24gPSAyOyAvLyBNaWRkbGUgUmVzaWRlbnRpYWwgVGVycmFjZVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGVsZXZhdGlvbiA9IDE7IC8vIExvd2VyIEFsbHV2aWFsIFdhcmRcbiAgICAgICAgfVxuXG4gICAgICAgIHJvdy5wdXNoKHtcbiAgICAgICAgICBneCxcbiAgICAgICAgICBneSxcbiAgICAgICAgICBlbGV2YXRpb24sXG4gICAgICAgICAgaXNSaXZlcixcbiAgICAgICAgICBidWlsZGluZzogJ25vbmUnLFxuICAgICAgICAgIHNpbHQ6IGlzUml2ZXIgPyAoKGd4ICsgZ3kpICUgNCA9PT0gMCA/IDI4IDogMTApIDogMCxcbiAgICAgICAgICBmbG9vZExldmVsOiAwLFxuICAgICAgICAgIGhhc1dhdGVyOiBmYWxzZSxcbiAgICAgICAgICBpc0RyYWluZWQ6IGZhbHNlLFxuICAgICAgICAgIGZsb3dEaXI6IG51bGwsXG4gICAgICAgICAgc3RhbXBlZDogZmFsc2UsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgdGhpcy5ncmlkLnB1c2gocm93KTtcbiAgICB9XG5cbiAgICAvLyBUcmFkZSBiYXJnZSByb3V0ZTogV2VzdC10by1FYXN0IGFsb25nIFNvdXRoIENhbmFsIChtYXRjaGVzIFNFIGJhcmdlIHByb3cpLCB0aGVuIE5vcnRoIGFsb25nIEVhc3QgQ2FuYWxcbiAgICBmb3IgKGxldCBneCA9IDA7IGd4IDwgR1JJRF9TSVpFOyBneCsrKSB7XG4gICAgICB0aGlzLmNhbmFsUGF0aC5wdXNoKHsgZ3gsIGd5OiBHUklEX1NJWkUgLSAxIH0pO1xuICAgIH1cbiAgICBmb3IgKGxldCBneSA9IEdSSURfU0laRSAtIDI7IGd5ID49IDA7IGd5LS0pIHtcbiAgICAgIHRoaXMuY2FuYWxQYXRoLnB1c2goeyBneDogR1JJRF9TSVpFIC0gMSwgZ3kgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZWVkU3RhcnRlckNpdHkoKTogdm9pZCB7XG4gICAgLy8gRWxldmF0ZWQgQ2l0YWRlbCBHcmFuYXJ5IG9uIEUzIG1vdW5kXG4gICAgdGhpcy5ncmlkWzJdWzJdLmJ1aWxkaW5nID0gJ2dyYW5hcnknO1xuICAgIHRoaXMuZ3JpZFsyXVsyXS5zdGFtcGVkID0gdHJ1ZTtcblxuICAgIC8vIFR3byBzdGFydGVyIFJlc2lkZW50aWFsIEJsb2NrcyBvbiBFMiBtaWRkbGUgdGVycmFjZVxuICAgIHRoaXMuZ3JpZFs1XVs1XS5idWlsZGluZyA9ICdyZXNpZGVudGlhbCc7XG4gICAgdGhpcy5ncmlkWzVdWzVdLnN0YW1wZWQgPSB0cnVlO1xuICAgIHRoaXMuZ3JpZFs1XVs3XS5idWlsZGluZyA9ICdyZXNpZGVudGlhbCc7XG5cbiAgICAvLyBTdGFydGVyIENvbW11bmFsIEJyaWNrIFdlbGxcbiAgICB0aGlzLmdyaWRbNF1bNl0uYnVpbGRpbmcgPSAnd2VsbCc7XG5cbiAgICAvLyBTdGFydGVyIGdyYXZpdHktZmVkIENvdmVyZWQgQnJpY2sgRHJhaW4gcnVubmluZyBlYXN0IGZyb20gRTIgKDUsNikgLT4gRTEgLT4gRTAgY2FuYWxcbiAgICBmb3IgKGxldCBneCA9IDU7IGd4IDw9IDEwOyBneCsrKSB7XG4gICAgICB0aGlzLmdyaWRbNl1bZ3hdLmJ1aWxkaW5nID0gJ2RyYWluJztcbiAgICB9XG5cbiAgICAvLyBUd28gc3RhcnRlciBlbWJhbmttZW50IHdhbGxzIGFsb25nIG91dGVyIEUxIGJhbmtcbiAgICB0aGlzLmdyaWRbOF1bMTBdLmJ1aWxkaW5nID0gJ3dhbGwnO1xuICAgIHRoaXMuZ3JpZFs5XVsxMF0uYnVpbGRpbmcgPSAnd2FsbCc7XG4gIH1cblxuICBwdWJsaWMgZ2V0VGlsZShneDogbnVtYmVyLCBneTogbnVtYmVyKTogVGlsZURhdGEgfCBudWxsIHtcbiAgICBpZiAoZ3ggPCAwIHx8IGd5IDwgMCB8fCBneCA+PSBHUklEX1NJWkUgfHwgZ3kgPj0gR1JJRF9TSVpFKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gdGhpcy5ncmlkW2d5XVtneF07XG4gIH1cblxuICBwdWJsaWMgY29uc3VtZUV2ZW50cygpOiBTaW1FdmVudFtdIHtcbiAgICBpZiAodGhpcy5ldmVudHMubGVuZ3RoID09PSAwKSByZXR1cm4gW107XG4gICAgY29uc3QgY29weSA9IHRoaXMuZXZlbnRzO1xuICAgIHRoaXMuZXZlbnRzID0gW107XG4gICAgcmV0dXJuIGNvcHk7XG4gIH1cblxuICBwcml2YXRlIGVtaXQoZXY6IFNpbUV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5ldmVudHMucHVzaChldik7XG4gIH1cblxuICBwdWJsaWMgZ2V0V2VpZ2h0VXBncmFkZUNvc3QoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gdGhpcy53ZWlnaHRUaWVyID09PSAxID8gNjUgOiB0aGlzLndlaWdodFRpZXIgPT09IDIgPyAxMTAgOiAwO1xuICB9XG5cbiAgcHVibGljIGdldFdlaWdodFNjb3JlKCk6IG51bWJlciB7XG4gICAgbGV0IGdyYW5hcmllcyA9IDA7XG4gICAgbGV0IHN0YW1wZWRDb3VudCA9IDA7XG4gICAgZm9yIChsZXQgZ3kgPSAwOyBneSA8IEdSSURfU0laRTsgZ3krKykge1xuICAgICAgZm9yIChsZXQgZ3ggPSAwOyBneCA8IEdSSURfU0laRTsgZ3grKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW2d5XVtneF07XG4gICAgICAgIGlmICh0LmJ1aWxkaW5nID09PSAnZ3JhbmFyeScpIGdyYW5hcmllcysrO1xuICAgICAgICBpZiAodC5zdGFtcGVkKSBzdGFtcGVkQ291bnQrKztcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHRoaXMud2VpZ2h0VGllciAqIDEwICsgZ3JhbmFyaWVzICogNCArIE1hdGgubWluKDEyLCBzdGFtcGVkQ291bnQgKiAyKTtcbiAgfVxuXG4gIHB1YmxpYyByZWNvbXB1dGVOZXR3b3JrcygpOiB2b2lkIHtcbiAgICBjb25zdCBkaXJzID0gW1xuICAgICAgeyBkeDogMSwgZHk6IDAgfSxcbiAgICAgIHsgZHg6IC0xLCBkeTogMCB9LFxuICAgICAgeyBkeDogMCwgZHk6IDEgfSxcbiAgICAgIHsgZHg6IDAsIGR5OiAtMSB9LFxuICAgIF07XG5cbiAgICAvLyAxLiBSZXNldCBmbGFncyAmIGNvbXB1dGUgbmF0dXJhbCBkb3duaGlsbCBzbG9wZSB2ZWN0b3IgZm9yIGV2ZXJ5IGxhbmQgdGlsZVxuICAgIGNvbnN0IHdlbGxzOiBUaWxlRGF0YVtdID0gW107XG4gICAgbGV0IHBvcCA9IDA7XG4gICAgbGV0IHRvdGFsQnVpbHQgPSAwO1xuICAgIGxldCBzdGFtcGVkQnVpbHQgPSAwO1xuXG4gICAgZm9yIChsZXQgZ3kgPSAwOyBneSA8IEdSSURfU0laRTsgZ3krKykge1xuICAgICAgZm9yIChsZXQgZ3ggPSAwOyBneCA8IEdSSURfU0laRTsgZ3grKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW2d5XVtneF07XG4gICAgICAgIHQuaGFzV2F0ZXIgPSBmYWxzZTtcbiAgICAgICAgdC5pc0RyYWluZWQgPSBmYWxzZTtcbiAgICAgICAgdC5mbG93RGlyID0gbnVsbDtcblxuICAgICAgICBpZiAodC5idWlsZGluZyA9PT0gJ3dlbGwnKSB3ZWxscy5wdXNoKHQpO1xuICAgICAgICBpZiAodC5idWlsZGluZyA9PT0gJ3Jlc2lkZW50aWFsJykgcG9wICs9IDIwO1xuICAgICAgICBpZiAodC5idWlsZGluZyAhPT0gJ25vbmUnKSB7XG4gICAgICAgICAgdG90YWxCdWlsdCsrO1xuICAgICAgICAgIGlmICh0LnN0YW1wZWQpIHN0YW1wZWRCdWlsdCsrO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKCF0LmlzUml2ZXIpIHtcbiAgICAgICAgICAvLyBCZXN0IG5hdHVyYWwgZG93bmhpbGwgbmVpZ2hib3IgKHByZWZlciBsb3dlciBlbGV2LCB0aGVuIGNsb3NlciB0byBTRSBjYW5hbClcbiAgICAgICAgICBsZXQgYmVzdERpcjogeyBkeDogbnVtYmVyOyBkeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgICAgICBsZXQgYmVzdFNjb3JlID0gdC5lbGV2YXRpb24gKiAxMDAgLSAoZ3ggKyBneSk7XG4gICAgICAgICAgZm9yIChjb25zdCBkIG9mIGRpcnMpIHtcbiAgICAgICAgICAgIGNvbnN0IG4gPSB0aGlzLmdldFRpbGUoZ3ggKyBkLmR4LCBneSArIGQuZHkpO1xuICAgICAgICAgICAgaWYgKCFuKSBjb250aW51ZTtcbiAgICAgICAgICAgIGNvbnN0IG5TY29yZSA9IG4uZWxldmF0aW9uICogMTAwIC0gKG4uZ3ggKyBuLmd5KTtcbiAgICAgICAgICAgIGlmIChuLmVsZXZhdGlvbiA8IHQuZWxldmF0aW9uIHx8IChuLmVsZXZhdGlvbiA9PT0gdC5lbGV2YXRpb24gJiYgblNjb3JlIDwgYmVzdFNjb3JlKSkge1xuICAgICAgICAgICAgICBpZiAoblNjb3JlIDwgYmVzdFNjb3JlKSB7XG4gICAgICAgICAgICAgICAgYmVzdFNjb3JlID0gblNjb3JlO1xuICAgICAgICAgICAgICAgIGJlc3REaXIgPSBkO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIHQuZmxvd0RpciA9IGJlc3REaXI7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnBvcHVsYXRpb24gPSBwb3A7XG4gICAgdGhpcy5icmlja0NvbXBsaWFuY2UgPVxuICAgICAgdG90YWxCdWlsdCA9PT0gMCA/IDEwMCA6IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCg3MCArIChzdGFtcGVkQnVpbHQgLyB0b3RhbEJ1aWx0KSAqIDMwKSk7XG5cbiAgICAvLyAyLiBXZWxsIHdhdGVyIGNvdmVyYWdlIChNYW5oYXR0YW4gZGlzdGFuY2UgPD0gMilcbiAgICBmb3IgKGNvbnN0IHcgb2Ygd2VsbHMpIHtcbiAgICAgIGZvciAobGV0IGR5ID0gLTI7IGR5IDw9IDI7IGR5KyspIHtcbiAgICAgICAgZm9yIChsZXQgZHggPSAtMjsgZHggPD0gMjsgZHgrKykge1xuICAgICAgICAgIGlmIChNYXRoLmFicyhkeCkgKyBNYXRoLmFicyhkeSkgPiAyKSBjb250aW51ZTtcbiAgICAgICAgICBjb25zdCBuID0gdGhpcy5nZXRUaWxlKHcuZ3ggKyBkeCwgdy5neSArIGR5KTtcbiAgICAgICAgICBpZiAobiAmJiAhbi5pc1JpdmVyKSBuLmhhc1dhdGVyID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFJldmVyc2UgQkZTIGZyb20gdW5ibG9ja2VkIHJpdmVyL2NhbmFsIHRpbGVzIChzaWx0IDwgNzUpIHRocm91Z2ggQ292ZXJlZCBCcmljayBEcmFpbnNcbiAgICBjb25zdCBxdWV1ZTogVGlsZURhdGFbXSA9IFtdO1xuICAgIGZvciAobGV0IGd5ID0gMDsgZ3kgPCBHUklEX1NJWkU7IGd5KyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX1NJWkU7IGd4KyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuZ3JpZFtneV1bZ3hdO1xuICAgICAgICBpZiAodC5pc1JpdmVyICYmIHQuc2lsdCA8IDc1KSB7XG4gICAgICAgICAgdC5pc0RyYWluZWQgPSB0cnVlO1xuICAgICAgICAgIHF1ZXVlLnB1c2godCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgaGVhZCA9IDA7XG4gICAgd2hpbGUgKGhlYWQgPCBxdWV1ZS5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IGN1ciA9IHF1ZXVlW2hlYWQrK107XG4gICAgICBmb3IgKGNvbnN0IGQgb2YgZGlycykge1xuICAgICAgICBjb25zdCB1cCA9IHRoaXMuZ2V0VGlsZShjdXIuZ3ggKyBkLmR4LCBjdXIuZ3kgKyBkLmR5KTtcbiAgICAgICAgaWYgKCF1cCB8fCB1cC5pc1JpdmVyIHx8IHVwLmlzRHJhaW5lZCkgY29udGludWU7XG4gICAgICAgIC8vIEdyYXZpdHktZmVkOiB1cHN0cmVhbSBkcmFpbiBtdXN0IGJlIGF0ID49IGVsZXZhdGlvbiBvZiBkb3duc3RyZWFtIGRyYWluL2NhbmFsXG4gICAgICAgIGlmICh1cC5idWlsZGluZyA9PT0gJ2RyYWluJyAmJiB1cC5lbGV2YXRpb24gPj0gY3VyLmVsZXZhdGlvbikge1xuICAgICAgICAgIHVwLmlzRHJhaW5lZCA9IHRydWU7XG4gICAgICAgICAgdXAuZmxvd0RpciA9IHsgZHg6IGN1ci5neCAtIHVwLmd4LCBkeTogY3VyLmd5IC0gdXAuZ3kgfTtcbiAgICAgICAgICBxdWV1ZS5wdXNoKHVwKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIE1hcmsgbGFuZCB0aWxlcyBhZGphY2VudCB0byBhIGRyYWluZWQgZHJhaW4gKGF0IDw9IGVsZXZhdGlvbikgb3IgY2xlYXIgcml2ZXIgYXMgZHJhaW5lZFxuICAgIGZvciAobGV0IGd5ID0gMDsgZ3kgPCBHUklEX1NJWkU7IGd5KyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX1NJWkU7IGd4KyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuZ3JpZFtneV1bZ3hdO1xuICAgICAgICBpZiAodC5pc1JpdmVyIHx8IHQuYnVpbGRpbmcgPT09ICdkcmFpbicpIGNvbnRpbnVlO1xuICAgICAgICBmb3IgKGNvbnN0IGQgb2YgZGlycykge1xuICAgICAgICAgIGNvbnN0IG4gPSB0aGlzLmdldFRpbGUoZ3ggKyBkLmR4LCBneSArIGQuZHkpO1xuICAgICAgICAgIGlmICghbikgY29udGludWU7XG4gICAgICAgICAgaWYgKG4uaXNEcmFpbmVkICYmIG4uZWxldmF0aW9uIDw9IHQuZWxldmF0aW9uICYmIChuLmJ1aWxkaW5nID09PSAnZHJhaW4nIHx8IG4uaXNSaXZlcikpIHtcbiAgICAgICAgICAgIHQuaXNEcmFpbmVkID0gdHJ1ZTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBhcHBseVRvb2woZ3g6IG51bWJlciwgZ3k6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgdCA9IHRoaXMuZ2V0VGlsZShneCwgZ3kpO1xuICAgIGlmICghdCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgY29uc3QgdG9vbCA9IHRoaXMuc2VsZWN0ZWRUb29sO1xuXG4gICAgaWYgKHRvb2wgPT09ICdyb2QnKSB7XG4gICAgICB0aGlzLmhvdmVyVGlsZSA9IHsgZ3gsIGd5IH07XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAndWknIH0pO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdkZW1vbGlzaCcpIHtcbiAgICAgIGlmICh0LmlzUml2ZXIgfHwgdC5idWlsZGluZyA9PT0gJ25vbmUnKSB7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdlcnJvcicgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHJlZnVuZE1hcDogUmVjb3JkPEJ1aWxkaW5nVHlwZSwgbnVtYmVyPiA9IHtcbiAgICAgICAgbm9uZTogMCxcbiAgICAgICAgcmVzaWRlbnRpYWw6IDE1LFxuICAgICAgICB3ZWxsOiAyMCxcbiAgICAgICAgZHJhaW46IDgsXG4gICAgICAgIGdyYW5hcnk6IDM4LFxuICAgICAgICB3YWxsOiAxMCxcbiAgICAgIH07XG4gICAgICBjb25zdCByZWZ1bmQgPSByZWZ1bmRNYXBbdC5idWlsZGluZ10gfHwgMDtcbiAgICAgIHQuYnVpbGRpbmcgPSAnbm9uZSc7XG4gICAgICB0LnN0YW1wZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMuYnJpY2tzICs9IHJlZnVuZDtcbiAgICAgIHRoaXMucmVjb21wdXRlTmV0d29ya3MoKTtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdicmljaycgfSk7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZmxvYXRpbmdUZXh0JywgZ3gsIGd5LCB0ZXh0OiBgKyR7cmVmdW5kfVx1RDgzRVx1RERGMWAsIGNvbG9yOiAnI2Y0YjY2OCcgfSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAodG9vbCA9PT0gJ2RyZWRnZScpIHtcbiAgICAgIGNvbnN0IGNvc3QgPSBUT09MX0NPU1RTLmRyZWRnZTtcbiAgICAgIGlmICh0LmlzUml2ZXIpIHtcbiAgICAgICAgaWYgKHQuc2lsdCA8PSA1KSB7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogJ1RoaXMgY2FuYWwgc2VjdGlvbiBpcyBhbHJlYWR5IGNsZWFyLicsIHRvbmU6ICdpbmZvJyB9KTtcbiAgICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAndWknIH0pO1xuICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5icmlja3MgPCBjb3N0KSB7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogYE5lZWQgJHtjb3N0fSBicmlja3MgdG8gZHJlZGdlIGNhbmFsLmAsIHRvbmU6ICd3YXJuJyB9KTtcbiAgICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAnZXJyb3InIH0pO1xuICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICB0aGlzLmJyaWNrcyAtPSBjb3N0O1xuICAgICAgICAvLyBEcmVkZ2UgdGhpcyB0aWxlIGFuZCBpdHMgaW1tZWRpYXRlIGNhbmFsIG5laWdoYm9ycyBzbGlnaHRseSBmb3Igc2F0aXNmeWluZyBzd2VlcFxuICAgICAgICB0LnNpbHQgPSAwO1xuICAgICAgICBjb25zdCBuMSA9IHRoaXMuZ2V0VGlsZShneCArIDEsIGd5KTtcbiAgICAgICAgY29uc3QgbjIgPSB0aGlzLmdldFRpbGUoZ3ggLSAxLCBneSk7XG4gICAgICAgIGNvbnN0IG4zID0gdGhpcy5nZXRUaWxlKGd4LCBneSArIDEpO1xuICAgICAgICBjb25zdCBuNCA9IHRoaXMuZ2V0VGlsZShneCwgZ3kgLSAxKTtcbiAgICAgICAgW24xLCBuMiwgbjMsIG40XS5mb3JFYWNoKChuKSA9PiB7XG4gICAgICAgICAgaWYgKG4gJiYgbi5pc1JpdmVyKSBuLnNpbHQgPSBNYXRoLm1heCgwLCBuLnNpbHQgLSAzNSk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmtzKCk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdkcmVkZ2UnIH0pO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZmxvYXRpbmdUZXh0JywgZ3gsIGd5LCB0ZXh0OiAnRHJlZGdlZCEnLCBjb2xvcjogJyM1ZmQxY2UnIH0pO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFBsYWNlIG91dGVyIGJyaWNrIGVtYmFua21lbnQgd2FsbCBvbiBlbXB0eSBFMSB0aWxlIGJvcmRlcmluZyByaXZlclxuICAgICAgICBpZiAodC5idWlsZGluZyAhPT0gJ25vbmUnKSB7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogJ0NsaWNrIGEgc2lsdGVkIGNhbmFsIHRpbGUgdG8gZHJlZGdlLCBvciBlbXB0eSBiYW5rIGZvciB3YWxsLicsIHRvbmU6ICdpbmZvJyB9KTtcbiAgICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAnZXJyb3InIH0pO1xuICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodGhpcy5icmlja3MgPCBjb3N0KSB7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogYE5lZWQgJHtjb3N0fSBicmlja3MgZm9yIGVtYmFua21lbnQgd2FsbC5gLCB0b25lOiAnd2FybicgfSk7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ2Vycm9yJyB9KTtcbiAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5icmlja3MgLT0gY29zdDtcbiAgICAgICAgdC5idWlsZGluZyA9ICd3YWxsJztcbiAgICAgICAgdC5mbG9vZExldmVsID0gTWF0aC5tYXgoMCwgdC5mbG9vZExldmVsIC0gMzApO1xuICAgICAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmtzKCk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdicmljaycgfSk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdmbG9hdGluZ1RleHQnLCBneCwgZ3ksIHRleHQ6ICdCYW5rIFdhbGwnLCBjb2xvcjogJyNmM2UyYzMnIH0pO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodG9vbCA9PT0gJ3NlYWwnKSB7XG4gICAgICAvLyBJZiBjbGlja2luZyBhIHRyYWRlIGJhcmdlIHRpbGUgb3IgY2FuYWwgd2l0aCBhbiB1bnN0YW1wZWQgYmFyZ2UsIHN0YW1wIGl0IGZvciBmcmVlIVxuICAgICAgZm9yIChjb25zdCBiIG9mIHRoaXMuYmFyZ2VzKSB7XG4gICAgICAgIGNvbnN0IHNlZyA9IHRoaXMuY2FuYWxQYXRoW01hdGgubWluKHRoaXMuY2FuYWxQYXRoLmxlbmd0aCAtIDEsIE1hdGguZmxvb3IoYi5wYXRoSW5kZXgpKV07XG4gICAgICAgIGlmIChzZWcgJiYgTWF0aC5hYnMoc2VnLmd4IC0gZ3gpIDw9IDEgJiYgTWF0aC5hYnMoc2VnLmd5IC0gZ3kpIDw9IDEgJiYgIWIuc3RhbXBlZCkge1xuICAgICAgICAgIGIuc3RhbXBlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ3NlYWwnIH0pO1xuICAgICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdmbG9hdGluZ1RleHQnLCBneDogc2VnLmd4LCBneTogc2VnLmd5LCB0ZXh0OiAnU2VhbCBTdGFtcGVkIScsIGNvbG9yOiAnI2Y3Y2I2YScgfSk7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogJ1RyYWRlIGJhcmdlIHN0YW1wZWQgd2l0aCBvZmZpY2lhbCBIYXJhcHBhbiB3ZWlnaHRzICgrNiBCaWQgUG93ZXIpIScsIHRvbmU6ICdnb29kJyB9KTtcbiAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBJZiBjbGlja2luZyBhbiB1bnN0YW1wZWQgYnVpbGRpbmcsIHN0YW1wIGl0IHRvIGVuZm9yY2UgMToyOjQgYnJpY2sgcmF0aW9cbiAgICAgIGlmICghdC5pc1JpdmVyICYmIHQuYnVpbGRpbmcgIT09ICdub25lJyAmJiAhdC5zdGFtcGVkKSB7XG4gICAgICAgIGNvbnN0IHN0YW1wQ29zdCA9IDIwO1xuICAgICAgICBpZiAodGhpcy5icmlja3MgPCBzdGFtcENvc3QpIHtcbiAgICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAndG9hc3QnLCB0ZXh0OiBgTmVlZCAke3N0YW1wQ29zdH0gYnJpY2tzIHRvIGluc3BlY3QgJiBzdGFtcCAxOjI6NCBicmlja3MuYCwgdG9uZTogJ3dhcm4nIH0pO1xuICAgICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdlcnJvcicgfSk7XG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuYnJpY2tzIC09IHN0YW1wQ29zdDtcbiAgICAgICAgdC5zdGFtcGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrcygpO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAnc2VhbCcgfSk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdmbG9hdGluZ1RleHQnLCBneCwgZ3ksIHRleHQ6ICcxOjI6NCBTZWFsZWQnLCBjb2xvcjogJyNmN2NiNmEnIH0pO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cblxuICAgICAgLy8gT3RoZXJ3aXNlIHVwZ3JhZGUgY2l0eS13aWRlIFN0b25lIFdlaWdodCBUaWVyXG4gICAgICBjb25zdCB1cENvc3QgPSB0aGlzLmdldFdlaWdodFVwZ3JhZGVDb3N0KCk7XG4gICAgICBpZiAodXBDb3N0ID09PSAwKSB7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICd0b2FzdCcsIHRleHQ6ICdTdG9uZSBXZWlnaHRzIGFyZSBhdCBNYXggVGllciBJSUkhIFN0YW1wIGJ1aWxkaW5ncyBvciBwYXNzaW5nIGJhcmdlcy4nLCB0b25lOiAnaW5mbycgfSk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICd1aScgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmJyaWNrcyA8IHVwQ29zdCkge1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAndG9hc3QnLCB0ZXh0OiBgTmVlZCAke3VwQ29zdH0gYnJpY2tzIHRvIHVwZ3JhZGUgU3RvbmUgV2VpZ2h0cyB0byBUaWVyICR7dGhpcy53ZWlnaHRUaWVyICsgMX0uYCwgdG9uZTogJ3dhcm4nIH0pO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAnZXJyb3InIH0pO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLmJyaWNrcyAtPSB1cENvc3Q7XG4gICAgICB0aGlzLndlaWdodFRpZXIrKztcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdzZWFsJyB9KTtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdmbG9hdGluZ1RleHQnLCBneCwgZ3ksIHRleHQ6IGBXZWlnaHRzIFRpZXIgJHt0aGlzLndlaWdodFRpZXJ9IWAsIGNvbG9yOiAnI2Y3Y2I2YScgfSk7XG4gICAgICB0aGlzLmVtaXQoe1xuICAgICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgICB0ZXh0OiBgU3RhbmRhcmRpemVkIFN0b25lIFdlaWdodHMgdXBncmFkZWQgdG8gVGllciAke3RoaXMud2VpZ2h0VGllcn0hIE91dGJpZCB0b3VnaGVyIHJpdmFsIHRyYWRlcnMuYCxcbiAgICAgICAgdG9uZTogJ2dvb2QnLFxuICAgICAgfSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICAvLyBCdWlsZGluZyBwbGFjZW1lbnQgdG9vbHM6IHJlc2lkZW50aWFsLCB3ZWxsLCBkcmFpbiwgZ3JhbmFyeVxuICAgIGlmICh0LmlzUml2ZXIpIHtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICd0b2FzdCcsIHRleHQ6ICdDYW5ub3QgYnVpbGQgb24gdGhlIHJpdmVyISBVc2UgRHJlZGdlICg1KSBvbiBjYW5hbCB0aWxlcy4nLCB0b25lOiAnd2FybicgfSk7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAnZXJyb3InIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGlmICh0LmJ1aWxkaW5nICE9PSAnbm9uZScpIHtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICd0b2FzdCcsIHRleHQ6ICdUaWxlIG9jY3VwaWVkLiBVc2UgQ2xlYXIgKDgpIGZpcnN0LicsIHRvbmU6ICd3YXJuJyB9KTtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdlcnJvcicgfSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgY29uc3QgY29zdCA9IFRPT0xfQ09TVFNbdG9vbF07XG4gICAgaWYgKHRoaXMuYnJpY2tzIDwgY29zdCkge1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogYE5vdCBlbm91Z2ggYnJpY2tzIChuZWVkICR7Y29zdH1cdUQ4M0VcdURERjEpLmAsIHRvbmU6ICd3YXJuJyB9KTtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdlcnJvcicgfSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuXG4gICAgdGhpcy5icmlja3MgLT0gY29zdDtcbiAgICB0LmJ1aWxkaW5nID0gdG9vbCBhcyBCdWlsZGluZ1R5cGU7XG4gICAgdC5zdGFtcGVkID0gZmFsc2U7XG5cbiAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmtzKCk7XG5cbiAgICBpZiAodG9vbCA9PT0gJ2RyYWluJyB8fCB0b29sID09PSAnd2VsbCcpIHtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICd3YXRlcicgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdicmljaycgfSk7XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdncmFuYXJ5JyAmJiB0LmVsZXZhdGlvbiA8IDIpIHtcbiAgICAgIHRoaXMuZW1pdCh7XG4gICAgICAgIHR5cGU6ICd0b2FzdCcsXG4gICAgICAgIHRleHQ6ICdUaXA6IEdyYW5hcmllcyB3b3JrIGJlc3Qgb24gRTJcdTIwMTNFMyBoaWdoIGdyb3VuZCBhYm92ZSBtb25zb29uIGZsb29kcyEnLFxuICAgICAgICB0b25lOiAnaW5mbycsXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHRvb2wgPT09ICdkcmFpbicgJiYgIXQuaXNEcmFpbmVkKSB7XG4gICAgICB0aGlzLmVtaXQoe1xuICAgICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgICB0ZXh0OiAnQ29ubmVjdCBkcmFpbnMgZG93bmhpbGwgdG93YXJkIHRoZSBFMCBjYW5hbCBzbyB3YXRlciBmbG93cyBvdXQgYnkgZ3Jhdml0eSEnLFxuICAgICAgICB0b25lOiAnaW5mbycsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZmxvYXRpbmdUZXh0JywgZ3gsIGd5LCB0ZXh0OiBgLSR7Y29zdH1cdUQ4M0VcdURERjFgLCBjb2xvcjogJyNmM2UyYzMnIH0pO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNwYXduQmFyZ2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYmFyZ2VzLmxlbmd0aCA+PSAzKSByZXR1cm47XG4gICAgY29uc3Qgcml2YWxCYXNlID0gMTAgKyB0aGlzLm1vbnNvb25DeWNsZSAqIDQgKyBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiA1KTtcbiAgICB0aGlzLmJhcmdlcy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRCYXJnZUlkKyssXG4gICAgICBwYXRoSW5kZXg6IDAsXG4gICAgICBzcGVlZDogMS4xNSxcbiAgICAgIGJhc2VWYWx1ZTogOTUgKyB0aGlzLm1vbnNvb25DeWNsZSAqIDIwLFxuICAgICAgcml2YWxCaWQ6IHJpdmFsQmFzZSxcbiAgICAgIHN0YW1wZWQ6IGZhbHNlLFxuICAgICAgcmVzb2x2ZWQ6IGZhbHNlLFxuICAgICAgb3V0YmlkV29uOiBmYWxzZSxcbiAgICAgIHg6IHRoaXMuY2FuYWxQYXRoWzBdLmd4LFxuICAgICAgeTogdGhpcy5jYW5hbFBhdGhbMF0uZ3ksXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlck1vbnNvb25Ob3coKTogdm9pZCB7XG4gICAgdGhpcy5zZWFzb24gPSAnbW9uc29vbic7XG4gICAgdGhpcy5zZWFzb25UaW1lciA9IE1PTlNPT05fRFVSQVRJT047XG4gICAgdGhpcy5lbWl0KHtcbiAgICAgIHR5cGU6ICd0b2FzdCcsXG4gICAgICB0ZXh0OiBgTW9uc29vbiBDeWNsZSAke3RoaXMubW9uc29vbkN5Y2xlfSBhcnJpdmVzISBHcmF2aXR5IGRyYWlucyBhcmUgbm93IHVuZGVyIGhlYXZ5IHJhaW4gdGVzdC5gLFxuICAgICAgdG9uZTogJ3dhcm4nLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIEFsbG93IGJhcmdlcyB0byBnZW50bHkgc2FpbCBvbiB0aXRsZSBzY3JlZW4gZm9yIGxpdmUgd29ybGQgbW90aW9uXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnVwZGF0ZUJhcmdlcyhkdCwgdHJ1ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIHRoaXMuZmxvb2RBbGVydENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5mbG9vZEFsZXJ0Q29vbGRvd24gLSBkdCk7XG5cbiAgICAvLyAxLiBTZWFzb24gJiBNb25zb29uIFRpbWVyXG4gICAgdGhpcy5zZWFzb25UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5zZWFzb25UaW1lciA8PSAwKSB7XG4gICAgICBpZiAodGhpcy5zZWFzb24gPT09ICdkcnknKSB7XG4gICAgICAgIHRoaXMuc2Vhc29uID0gJ21vbnNvb24nO1xuICAgICAgICB0aGlzLnNlYXNvblRpbWVyID0gTU9OU09PTl9EVVJBVElPTjtcbiAgICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgICAgIHRleHQ6IGBNb25zb29uIEN5Y2xlICR7dGhpcy5tb25zb29uQ3ljbGV9IGhhcyBiZWd1biEgS2VlcCBkcmFpbnMgZmxvd2luZyAmIGNhbmFscyBkcmVkZ2VkLmAsXG4gICAgICAgICAgdG9uZTogJ3dhcm4nLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc2Vhc29uID0gJ2RyeSc7XG4gICAgICAgIHRoaXMubW9uc29vbkN5Y2xlKys7XG4gICAgICAgIHRoaXMuc2Vhc29uVGltZXIgPSBEUllfRFVSQVRJT047XG4gICAgICAgIGNvbnN0IGN5Y2xlQm9udXMgPSA0MCArIHRoaXMubW9uc29vbkN5Y2xlICogMTA7XG4gICAgICAgIHRoaXMuYnJpY2tzICs9IGN5Y2xlQm9udXM7XG4gICAgICAgIHRoaXMuZW1pdCh7XG4gICAgICAgICAgdHlwZTogJ3RvYXN0JyxcbiAgICAgICAgICB0ZXh0OiBgTW9uc29vbiBwYXNzZWQhIERyeSBTZWFzb24gQ3ljbGUgJHt0aGlzLm1vbnNvb25DeWNsZX0gKCske2N5Y2xlQm9udXN9XHVEODNFXHVEREYxIGhhcnZlc3QpLmAsXG4gICAgICAgICAgdG9uZTogJ2dvb2QnLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ3RyYWRlJyB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBDYW5hbCBzaWx0aW5nLCBGbG9vZGluZyAmIENpdHkgSGVhbHRoXG4gICAgbGV0IGZsb29kaW5nVGlsZXMgPSAwO1xuICAgIGxldCBoZWFsdGh5SG91c2VzID0gMDtcbiAgICBsZXQgdG90YWxIb3VzZXMgPSAwO1xuICAgIGxldCBncmFuYXJpZXNIaWdoID0gMDtcbiAgICBsZXQgc2lsdENoYW5nZWQgPSBmYWxzZTtcblxuICAgIGNvbnN0IGlzTW9uc29vbiA9IHRoaXMuc2Vhc29uID09PSAnbW9uc29vbic7XG5cbiAgICBmb3IgKGxldCBneSA9IDA7IGd5IDwgR1JJRF9TSVpFOyBneSsrKSB7XG4gICAgICBmb3IgKGxldCBneCA9IDA7IGd4IDwgR1JJRF9TSVpFOyBneCsrKSB7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLmdyaWRbZ3ldW2d4XTtcblxuICAgICAgICBpZiAodC5pc1JpdmVyKSB7XG4gICAgICAgICAgY29uc3QgcHJldkJsb2NrZWQgPSB0LnNpbHQgPj0gNzU7XG4gICAgICAgICAgY29uc3Qgc2lsdFJhdGUgPSBpc01vbnNvb24gPyAyLjQgOiAwLjc1O1xuICAgICAgICAgIC8vIE1pbGQgdmFyaWF0aW9uIGFjcm9zcyBjYW5hbCBzZWdtZW50cyBzbyBwbGF5ZXIgc2VlcyBkaXN0aW5jdCBzaG9hbHNcbiAgICAgICAgICBjb25zdCBzZWdGYWN0b3IgPSAoKGd4ICogMyArIGd5ICogNSkgJSAzID09PSAwKSA/IDEuMzUgOiAwLjc7XG4gICAgICAgICAgdC5zaWx0ID0gTWF0aC5taW4oMTAwLCB0LnNpbHQgKyBzaWx0UmF0ZSAqIHNlZ0ZhY3RvciAqIGR0KTtcbiAgICAgICAgICBpZiAoIXByZXZCbG9ja2VkICYmIHQuc2lsdCA+PSA3NSkgc2lsdENoYW5nZWQgPSB0cnVlO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHQuYnVpbGRpbmcgPT09ICdncmFuYXJ5JyAmJiB0LmVsZXZhdGlvbiA+PSAyKSB7XG4gICAgICAgICAgZ3JhbmFyaWVzSGlnaCsrO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQ2hlY2sgbmVhcmJ5IGVtYmFua21lbnQgd2FsbCBwcm90ZWN0aW9uIG9uIEUxIHRpbGVzXG4gICAgICAgIGNvbnN0IGhhc1dhbGxQcm90ZWN0ID1cbiAgICAgICAgICB0LmVsZXZhdGlvbiA+IDEgfHxcbiAgICAgICAgICB0LmJ1aWxkaW5nID09PSAnd2FsbCcgfHxcbiAgICAgICAgICB0aGlzLmhhc0FkamFjZW50QnVpbGRpbmcoZ3gsIGd5LCAnd2FsbCcpO1xuXG4gICAgICAgIGlmIChpc01vbnNvb24pIHtcbiAgICAgICAgICBpZiAodC5pc0RyYWluZWQpIHtcbiAgICAgICAgICAgIHQuZmxvb2RMZXZlbCA9IE1hdGgubWF4KDAsIHQuZmxvb2RMZXZlbCAtIDEwICogZHQpO1xuICAgICAgICAgIH0gZWxzZSBpZiAodC5idWlsZGluZyA9PT0gJ3Jlc2lkZW50aWFsJykge1xuICAgICAgICAgICAgY29uc3QgZWxldkZhY3RvciA9IHQuZWxldmF0aW9uID09PSAxID8gKGhhc1dhbGxQcm90ZWN0ID8gMC45IDogMS40NSkgOiAwLjg1O1xuICAgICAgICAgICAgdC5mbG9vZExldmVsID0gTWF0aC5taW4oMTAwLCB0LmZsb29kTGV2ZWwgKyAxMyAqIGVsZXZGYWN0b3IgKiBkdCk7XG4gICAgICAgICAgfSBlbHNlIGlmICh0LmVsZXZhdGlvbiA9PT0gMSAmJiAhaGFzV2FsbFByb3RlY3QgJiYgdC5idWlsZGluZyAhPT0gJ25vbmUnKSB7XG4gICAgICAgICAgICB0LmZsb29kTGV2ZWwgPSBNYXRoLm1pbigxMDAsIHQuZmxvb2RMZXZlbCArIDggKiBkdCk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHQuZmxvb2RMZXZlbCA9IE1hdGgubWF4KDAsIHQuZmxvb2RMZXZlbCAtIDQgKiBkdCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIC8vIERyeSBzZWFzb246IGRyYWluZWQgdGlsZXMgZHJ5IHF1aWNrbHk7IHVuZHJhaW5lZCBob3VzZXMgYnVpbGQgbWlsZCBzdGFuZGluZyB3YXN0ZVxuICAgICAgICAgIGlmICh0LmlzRHJhaW5lZCkge1xuICAgICAgICAgICAgdC5mbG9vZExldmVsID0gTWF0aC5tYXgoMCwgdC5mbG9vZExldmVsIC0gMTggKiBkdCk7XG4gICAgICAgICAgfSBlbHNlIGlmICh0LmJ1aWxkaW5nID09PSAncmVzaWRlbnRpYWwnKSB7XG4gICAgICAgICAgICB0LmZsb29kTGV2ZWwgPSBNYXRoLm1pbigzNCwgdC5mbG9vZExldmVsICsgMi4yICogZHQpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0LmZsb29kTGV2ZWwgPSBNYXRoLm1heCgwLCB0LmZsb29kTGV2ZWwgLSAxMiAqIGR0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodC5mbG9vZExldmVsID49IDMwKSB7XG4gICAgICAgICAgZmxvb2RpbmdUaWxlcysrO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHQuYnVpbGRpbmcgPT09ICdyZXNpZGVudGlhbCcpIHtcbiAgICAgICAgICB0b3RhbEhvdXNlcysrO1xuICAgICAgICAgIGlmICh0Lmhhc1dhdGVyICYmIHQuaXNEcmFpbmVkICYmIHQuZmxvb2RMZXZlbCA8IDI1KSB7XG4gICAgICAgICAgICBoZWFsdGh5SG91c2VzKys7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHNpbHRDaGFuZ2VkKSB7XG4gICAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmtzKCk7XG4gICAgfVxuXG4gICAgLy8gSGVhbHRoIGRlbHRhXG4gICAgY29uc3QgcmVzaWxpZW5jZSA9IE1hdGgubWF4KDAuNDUsIDEgLSBncmFuYXJpZXNIaWdoICogMC4xNCk7XG4gICAgaWYgKGZsb29kaW5nVGlsZXMgPiAwKSB7XG4gICAgICB0aGlzLmhlYWx0aCA9IE1hdGgubWF4KDAsIHRoaXMuaGVhbHRoIC0gZmxvb2RpbmdUaWxlcyAqIDEuMTUgKiByZXNpbGllbmNlICogZHQpO1xuICAgICAgaWYgKHRoaXMuZmxvb2RBbGVydENvb2xkb3duIDw9IDAgJiYgaXNNb25zb29uKSB7XG4gICAgICAgIHRoaXMuZmxvb2RBbGVydENvb2xkb3duID0gNjtcbiAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ2Zsb29kJyB9KTtcbiAgICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgICAgIHRleHQ6IGAke2Zsb29kaW5nVGlsZXN9IHdhcmQgdGlsZShzKSBmbG9vZGluZyEgQnVpbGQgZG93bmhpbGwgQ292ZXJlZCBEcmFpbnMgdG8gdGhlIEUwIGNhbmFsLmAsXG4gICAgICAgICAgdG9uZTogJ3dhcm4nLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGhlYWx0aHlIb3VzZXMgPiAwKSB7XG4gICAgICB0aGlzLmhlYWx0aCA9IE1hdGgubWluKDEwMCwgdGhpcy5oZWFsdGggKyAoMC45ICsgaGVhbHRoeUhvdXNlcyAqIDAuMjUpICogZHQpO1xuICAgIH1cblxuICAgIC8vIDMuIFN0ZWFkeSBjaXZpYyBicmljayB0YXggZXZlcnkgNCBzZWNvbmRzXG4gICAgdGhpcy5pbmNvbWVUaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5pbmNvbWVUaW1lciA+PSA0KSB7XG4gICAgICB0aGlzLmluY29tZVRpbWVyIC09IDQ7XG4gICAgICBjb25zdCBicmlja0luY29tZSA9IDYgKyBoZWFsdGh5SG91c2VzICogNCArICh0b3RhbEhvdXNlcyAtIGhlYWx0aHlIb3VzZXMpICogMTtcbiAgICAgIHRoaXMuYnJpY2tzICs9IGJyaWNrSW5jb21lO1xuICAgIH1cblxuICAgIC8vIDQuIFRyYWRlIEJhcmdlc1xuICAgIHRoaXMuYmFyZ2VTcGF3blRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmJhcmdlU3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmJhcmdlU3Bhd25UaW1lciA9IGlzTW9uc29vbiA/IDEzIDogOTtcbiAgICAgIHRoaXMuc3Bhd25CYXJnZSgpO1xuICAgIH1cbiAgICB0aGlzLnVwZGF0ZUJhcmdlcyhkdCwgZmFsc2UpO1xuXG4gICAgLy8gNS4gV2luIC8gTG9zZSBjaGVja3NcbiAgICBpZiAodGhpcy5oZWFsdGggPD0gMCkge1xuICAgICAgdGhpcy5oZWFsdGggPSAwO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ2VuZCcsIG91dGNvbWU6ICdnYW1lb3ZlcicgfSk7XG4gICAgfSBlbHNlIGlmICghdGhpcy5lbmRsZXNzICYmIHRoaXMuc2NvcmUgPj0gVEFSR0VUX1BST1NQRVJJVFkpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3ZpY3RvcnknO1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ2VuZCcsIG91dGNvbWU6ICd2aWN0b3J5JyB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhc0FkamFjZW50QnVpbGRpbmcoZ3g6IG51bWJlciwgZ3k6IG51bWJlciwgdHlwZTogQnVpbGRpbmdUeXBlKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZGlycyA9IFtcbiAgICAgIFsxLCAwXSxcbiAgICAgIFstMSwgMF0sXG4gICAgICBbMCwgMV0sXG4gICAgICBbMCwgLTFdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbZHgsIGR5XSBvZiBkaXJzKSB7XG4gICAgICBjb25zdCBuID0gdGhpcy5nZXRUaWxlKGd4ICsgZHgsIGd5ICsgZHkpO1xuICAgICAgaWYgKG4gJiYgbi5idWlsZGluZyA9PT0gdHlwZSkgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQmFyZ2VzKGR0OiBudW1iZXIsIGFtYmllbnRPbmx5OiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3QgbWF4SWR4ID0gdGhpcy5jYW5hbFBhdGgubGVuZ3RoIC0gMTtcbiAgICBjb25zdCByZW1haW5pbmc6IFRyYWRlQmFyZ2VbXSA9IFtdO1xuXG4gICAgZm9yIChjb25zdCBiIG9mIHRoaXMuYmFyZ2VzKSB7XG4gICAgICBjb25zdCBpZHggPSBNYXRoLm1pbihtYXhJZHgsIE1hdGguZmxvb3IoYi5wYXRoSW5kZXgpKTtcbiAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdldFRpbGUodGhpcy5jYW5hbFBhdGhbaWR4XS5neCwgdGhpcy5jYW5hbFBhdGhbaWR4XS5neSk7XG4gICAgICBjb25zdCBzaWx0ID0gdGlsZSA/IHRpbGUuc2lsdCA6IDA7XG5cbiAgICAgIC8vIFNpbHRlZCBjYW5hbHMgc2xvdyBiYXJnZXMgZG93bjsgc2V2ZXJlbHkgc2lsdGVkIGNhbmFscyBzdGFsbCB0aGVtXG4gICAgICBsZXQgc3BlZWRNdWx0ID0gMTtcbiAgICAgIGlmICghYW1iaWVudE9ubHkpIHtcbiAgICAgICAgaWYgKHNpbHQgPj0gNzUpIHNwZWVkTXVsdCA9IDAuMDg7XG4gICAgICAgIGVsc2UgaWYgKHNpbHQgPj0gNDUpIHNwZWVkTXVsdCA9IDAuNDU7XG4gICAgICB9XG5cbiAgICAgIGIucGF0aEluZGV4ICs9IGIuc3BlZWQgKiBzcGVlZE11bHQgKiBkdDtcblxuICAgICAgaWYgKGIucGF0aEluZGV4ID49IG1heElkeCkge1xuICAgICAgICBpZiAoYW1iaWVudE9ubHkpIHtcbiAgICAgICAgICBiLnBhdGhJbmRleCA9IDA7XG4gICAgICAgICAgcmVtYWluaW5nLnB1c2goYik7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIEludGVycG9sYXRlIGdyaWQgcG9zaXRpb24gc21vb3RobHlcbiAgICAgIGNvbnN0IGkwID0gTWF0aC5mbG9vcihiLnBhdGhJbmRleCk7XG4gICAgICBjb25zdCBpMSA9IE1hdGgubWluKG1heElkeCwgaTAgKyAxKTtcbiAgICAgIGNvbnN0IGZyYWMgPSBiLnBhdGhJbmRleCAtIGkwO1xuICAgICAgYi54ID0gdGhpcy5jYW5hbFBhdGhbaTBdLmd4ICsgKHRoaXMuY2FuYWxQYXRoW2kxXS5neCAtIHRoaXMuY2FuYWxQYXRoW2kwXS5neCkgKiBmcmFjO1xuICAgICAgYi55ID0gdGhpcy5jYW5hbFBhdGhbaTBdLmd5ICsgKHRoaXMuY2FuYWxQYXRoW2kxXS5neSAtIHRoaXMuY2FuYWxQYXRoW2kwXS5neSkgKiBmcmFjO1xuXG4gICAgICAvLyBSZXNvbHZlIHRyYWRlIGJpZCB3aGVuIHBhc3NpbmcgdGhlIGhhcmJvciBiZW5kIChpbmRleCB+MTEpXG4gICAgICBpZiAoIWFtYmllbnRPbmx5ICYmICFiLnJlc29sdmVkICYmIGIucGF0aEluZGV4ID49IDEwLjUpIHtcbiAgICAgICAgYi5yZXNvbHZlZCA9IHRydWU7XG4gICAgICAgIGNvbnN0IG15U2NvcmUgPSB0aGlzLmdldFdlaWdodFNjb3JlKCkgKyAoYi5zdGFtcGVkID8gNiA6IDApO1xuICAgICAgICBjb25zdCBncmFuYXJ5Qm9udXMgPSAxICsgdGhpcy5jb3VudEJ1aWxkaW5nKCdncmFuYXJ5JykgKiAwLjI1O1xuICAgICAgICBjb25zdCBjb21wbGlhbmNlTXVsdCA9IHRoaXMuYnJpY2tDb21wbGlhbmNlIC8gMTAwO1xuXG4gICAgICAgIGlmIChteVNjb3JlID49IGIucml2YWxCaWQpIHtcbiAgICAgICAgICBiLm91dGJpZFdvbiA9IHRydWU7XG4gICAgICAgICAgY29uc3QgcHJvc3Blcml0eUdhaW4gPSBNYXRoLnJvdW5kKGIuYmFzZVZhbHVlICogZ3JhbmFyeUJvbnVzICogY29tcGxpYW5jZU11bHQpO1xuICAgICAgICAgIGNvbnN0IGJyaWNrR2FpbiA9IE1hdGgucm91bmQoMzIgKyB0aGlzLndlaWdodFRpZXIgKiAxNCk7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSBwcm9zcGVyaXR5R2FpbjtcbiAgICAgICAgICB0aGlzLmJyaWNrcyArPSBicmlja0dhaW47XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ3RyYWRlJyB9KTtcbiAgICAgICAgICB0aGlzLmVtaXQoe1xuICAgICAgICAgICAgdHlwZTogJ2Zsb2F0aW5nVGV4dCcsXG4gICAgICAgICAgICBneDogTWF0aC5yb3VuZChiLngpLFxuICAgICAgICAgICAgZ3k6IE1hdGgucm91bmQoYi55KSxcbiAgICAgICAgICAgIHRleHQ6IGArJHtwcm9zcGVyaXR5R2Fpbn0gVHJhZGUgXHUwMEI3ICske2JyaWNrR2Fpbn1cdUQ4M0VcdURERjFgLFxuICAgICAgICAgICAgY29sb3I6ICcjZjdjYjZhJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICB0aGlzLmVtaXQoe1xuICAgICAgICAgICAgdHlwZTogJ3RvYXN0JyxcbiAgICAgICAgICAgIHRleHQ6IGBPdXRiaWQgUml2YWwgKCR7bXlTY29yZX0gdnMgJHtiLnJpdmFsQmlkfSkhIFNlYWwtc3RhbXBlZCBiYXJnZSBlYXJuZWQgKyR7cHJvc3Blcml0eUdhaW59IFByb3NwZXJpdHkuYCxcbiAgICAgICAgICAgIHRvbmU6ICdnb29kJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjb25zdCBwYXJ0aWFsID0gTWF0aC5yb3VuZChiLmJhc2VWYWx1ZSAqIDAuMzUpO1xuICAgICAgICAgIHRoaXMuc2NvcmUgKz0gcGFydGlhbDtcbiAgICAgICAgICB0aGlzLmJyaWNrcyArPSAxNTtcbiAgICAgICAgICB0aGlzLmVtaXQoe1xuICAgICAgICAgICAgdHlwZTogJ2Zsb2F0aW5nVGV4dCcsXG4gICAgICAgICAgICBneDogTWF0aC5yb3VuZChiLngpLFxuICAgICAgICAgICAgZ3k6IE1hdGgucm91bmQoYi55KSxcbiAgICAgICAgICAgIHRleHQ6IGBPdXRiaWQhICske3BhcnRpYWx9IFRyYWRlYCxcbiAgICAgICAgICAgIGNvbG9yOiAnI2UyYzU5OCcsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgICAgIHR5cGU6ICd0b2FzdCcsXG4gICAgICAgICAgICB0ZXh0OiBgUml2YWwgb3V0YmlkIHlvdSAoJHtteVNjb3JlfSB2cyAke2Iucml2YWxCaWR9KS4gVXBncmFkZSBTdG9uZSBXZWlnaHRzIG9yIFN0YW1wIEJhcmdlcyAoNykhYCxcbiAgICAgICAgICAgIHRvbmU6ICdpbmZvJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICByZW1haW5pbmcucHVzaChiKTtcbiAgICB9XG5cbiAgICB0aGlzLmJhcmdlcyA9IHJlbWFpbmluZztcbiAgfVxuXG4gIHB1YmxpYyBjb3VudEJ1aWxkaW5nKHR5cGU6IEJ1aWxkaW5nVHlwZSk6IG51bWJlciB7XG4gICAgbGV0IGMgPSAwO1xuICAgIGZvciAobGV0IGd5ID0gMDsgZ3kgPCBHUklEX1NJWkU7IGd5KyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX1NJWkU7IGd4KyspIHtcbiAgICAgICAgaWYgKHRoaXMuZ3JpZFtneV1bZ3hdLmJ1aWxkaW5nID09PSB0eXBlKSBjKys7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBjO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IENpdHlTbmFwc2hvdCB7XG4gICAgbGV0IGZsb29kaW5nQ291bnQgPSAwO1xuICAgIGxldCBzaWx0ZWRDb3VudCA9IDA7XG4gICAgZm9yIChsZXQgZ3kgPSAwOyBneSA8IEdSSURfU0laRTsgZ3krKykge1xuICAgICAgZm9yIChsZXQgZ3ggPSAwOyBneCA8IEdSSURfU0laRTsgZ3grKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW2d5XVtneF07XG4gICAgICAgIGlmICh0LmZsb29kTGV2ZWwgPj0gMzApIGZsb29kaW5nQ291bnQrKztcbiAgICAgICAgaWYgKHQuaXNSaXZlciAmJiB0LnNpbHQgPj0gNTUpIHNpbHRlZENvdW50Kys7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBsaXZlczogTWF0aC5jZWlsKHRoaXMuaGVhbHRoKSxcbiAgICAgIGhlYWx0aDogTWF0aC5yb3VuZCh0aGlzLmhlYWx0aCksXG4gICAgICBicmlja3M6IE1hdGguZmxvb3IodGhpcy5icmlja3MpLFxuICAgICAgcG9wdWxhdGlvbjogdGhpcy5wb3B1bGF0aW9uLFxuICAgICAgbW9uc29vbkN5Y2xlOiB0aGlzLm1vbnNvb25DeWNsZSxcbiAgICAgIHNlYXNvbjogdGhpcy5zZWFzb24sXG4gICAgICBzZWFzb25UaW1lcjogTWF0aC5tYXgoMCwgTWF0aC5jZWlsKHRoaXMuc2Vhc29uVGltZXIpKSxcbiAgICAgIHdlaWdodFRpZXI6IHRoaXMud2VpZ2h0VGllcixcbiAgICAgIGJyaWNrQ29tcGxpYW5jZTogdGhpcy5icmlja0NvbXBsaWFuY2UsXG4gICAgICBmbG9vZGluZ0NvdW50LFxuICAgICAgc2lsdGVkQ291bnQsXG4gICAgICBjb250b3VyT246IHRoaXMuY29udG91ck9uLFxuICAgICAgc2VsZWN0ZWRUb29sOiB0aGlzLnNlbGVjdGVkVG9vbCxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBlbmRsZXNzOiB0aGlzLmVuZGxlc3MsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgZ3g6IHRoaXMuaG92ZXJUaWxlLmd4LFxuICAgICAgICBneTogdGhpcy5ob3ZlclRpbGUuZ3ksXG4gICAgICAgIHRvb2w6IHRoaXMuc2VsZWN0ZWRUb29sLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG1CQUFPLEdBQUc7QUFBQSxVQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNKLENBQUM7QUFBQSxFQUNIO0FBRUEsV0FBUyxpQkFBb0IsS0FBYSxjQUFvQjtBQUM1RCxRQUFJO0FBQ0YsWUFBTSxNQUFNLFdBQVcsY0FBYyxRQUFRLEdBQUc7QUFDaEQsVUFBSSxRQUFRLFFBQVEsUUFBUSxPQUFXLFFBQU87QUFDOUMsYUFBTyxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ3ZCLFFBQVE7QUFDTixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGtCQUFrQixLQUFhLE9BQXNCO0FBQzVELFFBQUk7QUFDRixVQUFJLFVBQVUsUUFBVztBQUN2QixtQkFBVyxjQUFjLFdBQVcsR0FBRztBQUN2QztBQUFBLE1BQ0Y7QUFDQSxZQUFNLGFBQWEsS0FBSyxVQUFVLEtBQUs7QUFDdkMsVUFBSSxlQUFlLFFBQVc7QUFDNUIsbUJBQVcsY0FBYyxRQUFRLEtBQUssVUFBVTtBQUFBLE1BQ2xEO0FBQUEsSUFDRixRQUFRO0FBQUEsSUFFUjtBQUFBLEVBQ0Y7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLGNBQTZCO0FBQzNFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGNBQU0sUUFBUSxNQUFNO0FBQUEsVUFBZ0I7QUFBQSxVQUFTLE1BQzNDLFFBQVEsSUFBTyxLQUFLLFlBQVk7QUFBQSxRQUNsQztBQUNBLGVBQU8sVUFBVSxRQUFRLFVBQVUsU0FBWSxlQUFlO0FBQUEsTUFDaEUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0EsV0FBTyxpQkFBaUIsS0FBSyxZQUFZO0FBQUEsRUFDM0M7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLE9BQXNCO0FBQ3BFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGVBQU8sTUFBTSxnQkFBZ0IsU0FBUyxNQUFNLFFBQVEsSUFBSSxLQUFLLEtBQUssQ0FBQztBQUFBLE1BQ3JFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLHNCQUFrQixLQUFLLEtBQUs7QUFDNUIsV0FBTztBQUFBLEVBQ1Q7OztBQ3hGQSxXQUFTLFFBQVEsR0FBbUI7QUFDbEMsV0FBTyxPQUFPLFNBQVMsQ0FBQyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLENBQUMsQ0FBQyxJQUFJO0FBQUEsRUFDNUQ7QUFFQSxpQkFBZSxjQUFjLEtBQXNDO0FBQ2pFLFVBQU0sTUFBTSxNQUFNLFVBQTBCLEtBQUssSUFBSTtBQUNyRCxXQUFPLE9BQU8sUUFBUSxZQUFZLE1BQU07QUFBQSxFQUMxQztBQUVBLFdBQVMsZUFBZSxLQUFhLE9BQXNCO0FBQ3pELFNBQUssVUFBVSxLQUFLLEtBQUs7QUFBQSxFQUMzQjtBQUdPLFdBQVMsWUFBWSxVQUF3QixDQUFDLEdBQWlCO0FBQ3BFLFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksUUFBUSxRQUFRLFFBQVEsU0FBUyxLQUFLO0FBQzFDLFVBQU0saUJBQWlCLFFBQVE7QUFDL0IsVUFBTSxxQkFBcUIsS0FBSyxJQUFJLEdBQUcsUUFBUSxzQkFBc0IsRUFBRTtBQUN2RSxVQUFNLE1BQU0sUUFBUSxRQUFRLE1BQU0sWUFBWSxJQUFJO0FBRWxELFFBQUksTUFBMkI7QUFDL0IsUUFBSSxhQUE4QjtBQUNsQyxRQUFJLFVBQTJCO0FBQy9CLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxXQUFXO0FBQ2YsUUFBSSxvQkFBb0I7QUFFeEIsVUFBTSxXQUFXLG9CQUFJLElBQXlCO0FBQzlDLFVBQU0sVUFBVSxvQkFBSSxJQUF5QjtBQUM3QyxVQUFNLGVBQWUsb0JBQUksSUFBMkI7QUFDcEQsVUFBTSxpQkFBaUIsb0JBQUksSUFBWTtBQUN2QyxVQUFNLGlCQUFpQixvQkFBSSxJQUF5QztBQUNwRSxVQUFNLFlBQVksb0JBQUksSUFBb0I7QUFFMUMsUUFBSSxhQUlPO0FBQ1gsUUFBSSxhQUF5RDtBQUM3RCxRQUFJLGdCQUErQjtBQUNuQyxRQUFJLGdCQUFnQjtBQUVwQixRQUFJLGdCQUFnQjtBQUNsQixXQUFLLGNBQWMsY0FBYyxFQUFFLEtBQUssQ0FBQyxVQUFVO0FBQ2pELFlBQUksQ0FBQyxZQUFZLENBQUMscUJBQXFCLFVBQVUsTUFBTTtBQUNyRCxrQkFBUTtBQUNSLG9CQUFVO0FBQUEsUUFDWjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFlBQWtCO0FBQ3pCLFVBQUksV0FBWSxZQUFXLEtBQUssUUFBUSxRQUFRLElBQUk7QUFDcEQsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQ2xDLFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUFBLElBQ3BDO0FBRUEsYUFBUyxnQkFBcUM7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFDckIsVUFBSSxJQUFLLFFBQU87QUFDaEIsWUFBTSxPQUNKLFFBQVEsa0JBQ1AsTUFBTTtBQUNMLGNBQU0sV0FDSixXQUFXLGdCQUNWLFdBQ0U7QUFDTCxZQUFJLENBQUMsU0FBVSxPQUFNLElBQUksTUFBTSwwQkFBMEI7QUFDekQsZUFBTyxJQUFJLFNBQVM7QUFBQSxNQUN0QjtBQUNGLFVBQUk7QUFDRixjQUFNLEtBQUs7QUFDWCxxQkFBYSxJQUFJLFdBQVc7QUFDNUIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGtCQUFVLElBQUksV0FBVztBQUN6QixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLG1CQUFXLFFBQVEsSUFBSSxXQUFXO0FBQ2xDLGtCQUFVO0FBQ1YsZUFBTztBQUFBLE1BQ1QsUUFBUTtBQUNOLGNBQU07QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxXQUFXLEtBQWdEO0FBQ3hFLFVBQUk7QUFFRixjQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sR0FBRyxDQUFDO0FBQ25DLFlBQUksQ0FBQyxJQUFJLEdBQUksUUFBTztBQUNwQixlQUFPLE1BQU0sSUFBSSxZQUFZO0FBQUEsTUFDL0IsUUFBUTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLGNBQWMsVUFBK0M7QUFDMUUsVUFBSSxTQUFVLFFBQU87QUFDckIsWUFBTSxTQUFTLFFBQVEsSUFBSSxRQUFRO0FBQ25DLFVBQUksT0FBUSxRQUFPO0FBQ25CLFlBQU0sV0FBVyxlQUFlLElBQUksUUFBUTtBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUVyQixZQUFNLFFBQVEsWUFBWTtBQUN4QixZQUFJO0FBQ0YsZ0JBQU0sY0FBYyxhQUFhLElBQUksUUFBUTtBQUM3QyxjQUFJLGFBQWE7QUFDZixrQkFBTTtBQUNOLGdCQUFJLFNBQVUsUUFBTztBQUNyQixrQkFBTSxZQUFZLFFBQVEsSUFBSSxRQUFRO0FBQ3RDLGdCQUFJLFVBQVcsUUFBTztBQUFBLFVBQ3hCO0FBQ0EsZ0JBQU0sV0FBVyxjQUFjO0FBQy9CLGNBQUksQ0FBQyxTQUFVLFFBQU87QUFDdEIsY0FBSSxRQUFRLFNBQVMsSUFBSSxRQUFRO0FBQ2pDLGNBQUksQ0FBQyxPQUFPO0FBQ1YsZ0JBQUksZUFBZSxJQUFJLFFBQVEsRUFBRyxRQUFPO0FBQ3pDLGtCQUFNLFVBQVUsTUFBTSxXQUFXLFFBQVE7QUFDekMsZ0JBQUksQ0FBQyxXQUFXLFNBQVUsUUFBTztBQUNqQyxvQkFBUTtBQUFBLFVBQ1Y7QUFFQSxnQkFBTSxNQUFNLE1BQU0sU0FBUyxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUN6RCxjQUFJLFNBQVUsUUFBTztBQUNyQixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsa0JBQVEsSUFBSSxVQUFVLEdBQUc7QUFDekIsaUJBQU87QUFBQSxRQUNULFFBQVE7QUFDTixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsaUJBQU87QUFBQSxRQUNULFVBQUU7QUFDQSx5QkFBZSxPQUFPLFFBQVE7QUFBQSxRQUNoQztBQUFBLE1BQ0YsR0FBRztBQUNILHFCQUFlLElBQUksVUFBVSxJQUFJO0FBQ2pDLGFBQU87QUFBQSxJQUNUO0FBRUEsYUFBUyxRQUFRLFNBQVMsR0FBUztBQUNqQztBQUNBLG1CQUFhO0FBQ2Isc0JBQWdCO0FBQ2hCLFVBQUksQ0FBQyxXQUFZO0FBQ2pCLFlBQU0sU0FBUztBQUNmLG1CQUFhO0FBQ2IsVUFBSTtBQUNGLFlBQUksU0FBUyxLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUsseUJBQXlCO0FBQ2pFLGdCQUFNLElBQUksSUFBSTtBQUNkLGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsQ0FBQztBQUMxQyxpQkFBTyxLQUFLLEtBQUssaUJBQWlCLE9BQU8sS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUMzRCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLEdBQUcsSUFBSSxTQUFTLEdBQUk7QUFDN0QsaUJBQU8sT0FBTyxLQUFLLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDdEMsT0FBTztBQUNMLGlCQUFPLE9BQU8sS0FBSztBQUFBLFFBQ3JCO0FBQUEsTUFDRixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxhQUFTLFlBQVksS0FBYSxNQUFzQixLQUFtQjtBQUN6RSxzQkFBZ0I7QUFDaEIsV0FBSyxjQUFjLEdBQUcsRUFBRSxLQUFLLENBQUMsV0FBVztBQUN2QyxZQUFJLFFBQVEsaUJBQWlCLGtCQUFrQixLQUFLO0FBQ2xELDBCQUFnQjtBQUFBLFFBQ2xCO0FBQ0EsWUFBSSxZQUFZLFFBQVEsaUJBQWlCLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTO0FBQ3BFO0FBQUEsUUFDRjtBQUNBLFlBQUksSUFBSSxVQUFVLGFBQWE7QUFDN0IsdUJBQWEsRUFBQyxLQUFLLEtBQUk7QUFDdkI7QUFBQSxRQUNGO0FBQ0EsY0FBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGNBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsY0FBTSxZQUFZLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsZUFBTyxTQUFTO0FBQ2hCLGVBQU8sT0FBTyxLQUFLLFFBQVE7QUFDM0IsZUFBTyxRQUFRLElBQUk7QUFDbkIsYUFBSyxRQUFRLE9BQU87QUFDcEIsY0FBTSxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssVUFBVSxDQUFDO0FBQzNDLFlBQUksU0FBUyxLQUFLLEtBQUssS0FBSyx5QkFBeUI7QUFDbkQsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBSyxLQUFLLGlCQUFpQixHQUFHLENBQUM7QUFDL0IsZUFBSyxLQUFLLHdCQUF3QixXQUFXLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDaEUsT0FBTztBQUNMLGVBQUssS0FBSyxRQUFRO0FBQUEsUUFDcEI7QUFDQSxlQUFPLFVBQVUsTUFBTTtBQUNyQixjQUFJLFlBQVksV0FBVyxRQUFRO0FBQ2pDLHlCQUFhO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLE1BQU07QUFDYixxQkFBYSxFQUFDLEtBQUssUUFBUSxLQUFJO0FBQUEsTUFDakMsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFFBQVEsVUFBa0IsT0FBdUIsQ0FBQyxHQUFTO0FBQ2xFLFVBQUksU0FBVTtBQUNkLFVBQUksWUFBWSxRQUFRLFlBQVksa0JBQWtCLFNBQVU7QUFDaEUsY0FBUSxLQUFLLFVBQVUsQ0FBQztBQUN4QixZQUFNLE1BQU0sRUFBRTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxhQUFhO0FBQy9DLHFCQUFhLEVBQUMsS0FBSyxVQUFVLEtBQUk7QUFDakM7QUFBQSxNQUNGO0FBQ0Esa0JBQVksVUFBVSxNQUFNLEdBQUc7QUFBQSxJQUNqQztBQUVBLG1CQUFlLFNBQXdCO0FBQ3JDLFVBQUksU0FBVTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxTQUFVO0FBQ2YsVUFBSSxTQUFTLFVBQVUsYUFBYTtBQUNsQyxZQUFJO0FBQ0YsZ0JBQU0sU0FBUyxPQUFPO0FBQUEsUUFDeEIsUUFBUTtBQUNOO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLFNBQVMsVUFBVSxXQUFXO0FBQ2hDLGNBQU0sTUFBTTtBQUNaLFlBQUksY0FBYyxDQUFDLFVBQVU7QUFDM0IsZ0JBQU0sRUFBQyxLQUFLLEtBQUksSUFBSTtBQUNwQix1QkFBYTtBQUNiLHNCQUFZLEtBQUssTUFBTSxhQUFhO0FBQUEsUUFDdEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFVBQU0sUUFBUSxJQUFJLGdCQUFnQjtBQUNsQyxVQUFNLE1BQU8sV0FBaUM7QUFDOUMsUUFBSSxLQUFLLGtCQUFrQjtBQUN6QixZQUFNLFlBQVksTUFBTTtBQUN0QixhQUFLLE9BQU87QUFBQSxNQUNkO0FBQ0EsVUFBSSxpQkFBaUIsZUFBZSxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUNyRSxVQUFJLGlCQUFpQixXQUFXLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQUEsSUFDbkU7QUFFQSxXQUFPO0FBQUEsTUFDTCxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0EsTUFBTSxLQUFLLFFBQVE7QUFDakIsWUFBSSxTQUFVLFFBQU8sRUFBQyxRQUFRLENBQUMsR0FBRyxRQUFRLE9BQU8sS0FBSyxNQUFNLEVBQUM7QUFDN0QsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFFBQVE7QUFBQSxVQUNaLE9BQU8sUUFBUSxNQUFNLEVBQUUsSUFBSSxDQUFDLENBQUMsS0FBSyxHQUFHLE1BQU07QUFDekMsMkJBQWUsSUFBSSxHQUFHO0FBQ3RCLGtCQUFNLFFBQVEsWUFBWTtBQUN4QixvQkFBTSxRQUFRLE1BQU0sV0FBVyxHQUFHO0FBQ2xDLGtCQUFJLENBQUMsU0FBUyxVQUFVO0FBQ3RCLHVCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsY0FDRjtBQUNBLGtCQUFJLEtBQUs7QUFDUCxvQkFBSTtBQUNGLHdCQUFNLE1BQU0sTUFBTSxJQUFJLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3BELHNCQUFJLFVBQVU7QUFDWiwyQkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGtCQUNGO0FBQ0EsMEJBQVEsSUFBSSxLQUFLLEdBQUc7QUFDcEIseUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRixRQUFRO0FBQ04seUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRjtBQUFBLGNBQ0Y7QUFDQSx1QkFBUyxJQUFJLEtBQUssS0FBSztBQUN2QixxQkFBTyxLQUFLLEdBQUc7QUFBQSxZQUNqQixHQUFHO0FBQ0gsa0JBQU0sVUFBVSxLQUFLLFFBQVEsTUFBTTtBQUNqQyxrQkFBSSxhQUFhLElBQUksR0FBRyxNQUFNLFNBQVM7QUFDckMsNkJBQWEsT0FBTyxHQUFHO0FBQUEsY0FDekI7QUFBQSxZQUNGLENBQUM7QUFDRCx5QkFBYSxJQUFJLEtBQUssT0FBTztBQUM3QixtQkFBTztBQUFBLFVBQ1QsQ0FBQztBQUFBLFFBQ0g7QUFDQSxlQUFPLEVBQUMsUUFBUSxPQUFNO0FBQUEsTUFDeEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsUUFBUSxVQUFVLE9BQU8sQ0FBQyxHQUFHO0FBQzNCLFlBQUksWUFBWSxNQUFPO0FBQ3ZCLGNBQU0sV0FBVyxjQUFjO0FBQy9CLFlBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxlQUFlLENBQUMsUUFBUztBQUM3RCxjQUFNLFNBQVMsS0FBSyxZQUFZO0FBQ2hDLGNBQU0sSUFBSSxJQUFJO0FBQ2QsY0FBTSxPQUFPLFVBQVUsSUFBSSxRQUFRO0FBQ25DLFlBQUksU0FBUyxLQUFLLFNBQVMsVUFBYSxJQUFJLE9BQU8sT0FBUTtBQUMzRCxrQkFBVSxJQUFJLFVBQVUsQ0FBQztBQUV6QixhQUFLLGNBQWMsUUFBUSxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQzVDLGNBQUksWUFBWSxTQUFTLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxRQUFTO0FBQ3RELGdCQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsZ0JBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsaUJBQU8sU0FBUztBQUNoQixnQkFBTSxXQUFXLEtBQUssUUFBUTtBQUM5QixnQkFBTSxTQUFTLEtBQUssVUFBVTtBQUM5QixjQUFJLE9BQU8sY0FBYztBQUN2QixtQkFBTyxhQUFhLFFBQ2xCLFNBQVMsSUFDTCxLQUFLLElBQUksTUFBTSxZQUFZLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxNQUFNLElBQzFEO0FBQUEsVUFDUjtBQUNBLGVBQUssS0FBSyxRQUFRLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsaUJBQU8sUUFBUSxJQUFJO0FBQ25CLGVBQUssUUFBUSxPQUFPO0FBQ3BCLGlCQUFPLE1BQU07QUFBQSxRQUNmLENBQUM7QUFBQSxNQUNIO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFDYiw0QkFBb0I7QUFDcEIsZ0JBQVEsUUFBUSxJQUFJO0FBQ3BCLGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUFBLE1BQzFEO0FBQUEsTUFDQSxhQUFhO0FBQ1gsNEJBQW9CO0FBQ3BCLGdCQUFRLENBQUM7QUFDVCxrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFDeEQsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUFBLE1BQ2YsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxVQUFVO0FBQ1IsbUJBQVc7QUFDWCxnQkFBUTtBQUNSLGNBQU0sTUFBTTtBQUNaLGNBQU0sVUFBVTtBQUNoQixjQUFNO0FBQ04scUJBQWE7QUFDYixrQkFBVTtBQUNWLGtCQUFVO0FBQ1YsYUFBSyxTQUFTLFFBQVEsRUFBRSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUMxYk8sTUFBTSxhQUFOLE1BQWlCO0FBQUEsSUFDZDtBQUFBLElBQ0EsU0FBUztBQUFBLElBQ1QsV0FBeUM7QUFBQSxJQUN6QyxXQUE0QjtBQUFBLElBQzVCLGFBQWE7QUFBQSxJQUVyQixjQUFjO0FBQ1osV0FBSyxNQUFNLFlBQVk7QUFBQSxRQUNyQixXQUFXO0FBQUEsUUFDWCxXQUFXO0FBQUEsUUFDWCxnQkFBZ0I7QUFBQSxRQUNoQixvQkFBb0I7QUFBQSxNQUN0QixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsTUFBYSxpQkFBZ0M7QUFDM0MsWUFBTSxLQUFLLElBQUksT0FBTztBQUN0QixVQUFJLENBQUMsS0FBSyxRQUFRO0FBQ2hCLGFBQUssU0FBUztBQUNkLGNBQU0sS0FBSyxJQUFJLEtBQUssRUFBRSxLQUFLLDZCQUE2QixDQUFDO0FBQUEsTUFDM0Q7QUFDQSxXQUFLLElBQUksUUFBUSxPQUFPLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLElBQ25FO0FBQUEsSUFFTyxVQUFtQjtBQUN4QixhQUFPLEtBQUssSUFBSSxRQUFRO0FBQUEsSUFDMUI7QUFBQSxJQUVPLGFBQXNCO0FBQzNCLFlBQU0sUUFBUSxLQUFLLElBQUksV0FBVztBQUNsQyxVQUFJLEtBQUssWUFBWSxLQUFLLElBQUksU0FBUztBQUNyQyxhQUFLLFNBQVMsS0FBSztBQUFBLFVBQ2pCLFNBQVMsQ0FBQyxLQUFLLGFBQWEsSUFBSTtBQUFBLFVBQ2hDLEtBQUssSUFBSSxRQUFRO0FBQUEsVUFDakI7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxlQUFlLFFBQXVCO0FBQzNDLFdBQUssYUFBYTtBQUNsQixZQUFNLE1BQU0sS0FBSyxJQUFJO0FBQ3JCLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsVUFBSSxDQUFDLE9BQU8sQ0FBQyxJQUFLO0FBRWxCLFVBQUksVUFBVSxDQUFDLEtBQUssVUFBVTtBQUM1QixjQUFNLFNBQVMsSUFBSSxhQUFhO0FBQ2hDLGNBQU0sTUFBTSxJQUFJLGFBQWEsR0FBRyxRQUFRLElBQUksVUFBVTtBQUN0RCxjQUFNLE9BQU8sSUFBSSxlQUFlLENBQUM7QUFDakMsWUFBSSxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFDekIsaUJBQVMsSUFBSSxHQUFHLElBQUksUUFBUSxLQUFLO0FBQy9CLGdCQUFNLElBQUksS0FBSyxPQUFPLElBQUksSUFBSTtBQUM5QixlQUFLLFFBQVEsS0FBSyxJQUFJO0FBQ3RCLGVBQUssUUFBUSxLQUFLLElBQUk7QUFDdEIsZUFBSyxPQUFRLEtBQUssSUFBSTtBQUN0QixlQUFLLENBQUMsS0FBSyxLQUFLLEtBQUssS0FBSyxJQUFJLFFBQVE7QUFBQSxRQUN4QztBQUNBLGNBQU0sTUFBTSxJQUFJLG1CQUFtQjtBQUNuQyxZQUFJLFNBQVM7QUFDYixZQUFJLE9BQU87QUFFWCxjQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsZUFBTyxPQUFPO0FBQ2QsZUFBTyxVQUFVLFFBQVE7QUFDekIsZUFBTyxFQUFFLFFBQVE7QUFFakIsY0FBTSxJQUFJLElBQUksV0FBVztBQUN6QixVQUFFLEtBQUssUUFBUTtBQUVmLFlBQUksUUFBUSxNQUFNO0FBQ2xCLGVBQU8sUUFBUSxDQUFDO0FBQ2hCLFVBQUUsUUFBUSxHQUFHO0FBQ2IsWUFBSSxNQUFNO0FBRVYsYUFBSyxXQUFXO0FBQ2hCLGFBQUssV0FBVztBQUFBLE1BQ2xCO0FBRUEsVUFBSSxLQUFLLFVBQVU7QUFDakIsY0FBTSxTQUFTLFVBQVUsQ0FBQyxLQUFLLElBQUksUUFBUSxJQUFJLE9BQU87QUFDdEQsYUFBSyxTQUFTLEtBQUssZ0JBQWdCLFFBQVEsSUFBSSxhQUFhLElBQUk7QUFBQSxNQUNsRTtBQUFBLElBQ0Y7QUFBQSxJQUVPLGlCQUF1QjtBQUM1QixZQUFNLE1BQU0sS0FBSyxJQUFJO0FBQ3JCLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsVUFBSSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEtBQUssSUFBSSxRQUFRLEVBQUc7QUFDeEMsWUFBTSxJQUFJLElBQUk7QUFHZCxZQUFNLE1BQU0sSUFBSSxpQkFBaUI7QUFDakMsWUFBTSxJQUFJLElBQUksV0FBVztBQUN6QixVQUFJLE9BQU87QUFDWCxVQUFJLFVBQVUsZUFBZSxLQUFLLENBQUM7QUFDbkMsVUFBSSxVQUFVLDZCQUE2QixJQUFJLElBQUksSUFBSTtBQUN2RCxRQUFFLEtBQUssZUFBZSxNQUFNLENBQUM7QUFDN0IsUUFBRSxLQUFLLDZCQUE2QixNQUFPLElBQUksSUFBSTtBQUNuRCxVQUFJLFFBQVEsQ0FBQztBQUNiLFFBQUUsUUFBUSxHQUFHO0FBQ2IsVUFBSSxNQUFNLENBQUM7QUFDWCxVQUFJLEtBQUssSUFBSSxJQUFJO0FBR2pCLFlBQU0sT0FBTyxJQUFJLGlCQUFpQjtBQUNsQyxZQUFNLEtBQUssSUFBSSxXQUFXO0FBQzFCLFdBQUssT0FBTztBQUNaLFdBQUssVUFBVSxlQUFlLEtBQUssQ0FBQztBQUNwQyxXQUFLLFVBQVUsNkJBQTZCLEtBQUssSUFBSSxJQUFJO0FBQ3pELFNBQUcsS0FBSyxlQUFlLE1BQU0sQ0FBQztBQUM5QixTQUFHLEtBQUssNkJBQTZCLE1BQU8sSUFBSSxJQUFJO0FBQ3BELFdBQUssUUFBUSxFQUFFO0FBQ2YsU0FBRyxRQUFRLEdBQUc7QUFDZCxXQUFLLE1BQU0sQ0FBQztBQUNaLFdBQUssS0FBSyxJQUFJLElBQUk7QUFBQSxJQUNwQjtBQUFBLElBRU8saUJBQXVCO0FBQzVCLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsWUFBTSxNQUFNLEtBQUssSUFBSTtBQUNyQixVQUFJLENBQUMsT0FBTyxDQUFDLE9BQU8sS0FBSyxJQUFJLFFBQVEsRUFBRztBQUN4QyxZQUFNLElBQUksSUFBSTtBQUVkLFlBQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxZQUFNLElBQUksSUFBSSxXQUFXO0FBQ3pCLFVBQUksT0FBTztBQUNYLFVBQUksVUFBVSxlQUFlLEtBQUssQ0FBQztBQUNuQyxVQUFJLFVBQVUsNkJBQTZCLEtBQUssSUFBSSxJQUFJO0FBQ3hELFFBQUUsS0FBSyxlQUFlLE1BQU0sQ0FBQztBQUM3QixRQUFFLEtBQUssNkJBQTZCLE1BQU8sSUFBSSxJQUFJO0FBQ25ELFVBQUksUUFBUSxDQUFDO0FBQ2IsUUFBRSxRQUFRLEdBQUc7QUFDYixVQUFJLE1BQU0sQ0FBQztBQUNYLFVBQUksS0FBSyxJQUFJLElBQUk7QUFBQSxJQUNuQjtBQUFBLElBRU8sYUFBbUI7QUFDeEIsWUFBTSxNQUFNLEtBQUssSUFBSTtBQUNyQixZQUFNLE1BQU0sS0FBSyxJQUFJO0FBQ3JCLFVBQUksQ0FBQyxPQUFPLENBQUMsT0FBTyxLQUFLLElBQUksUUFBUSxFQUFHO0FBQ3hDLFlBQU0sSUFBSSxJQUFJO0FBRWQsWUFBTSxNQUFNLEtBQUssTUFBTSxJQUFJLGFBQWEsSUFBSTtBQUM1QyxZQUFNLE1BQU0sSUFBSSxhQUFhLEdBQUcsS0FBSyxJQUFJLFVBQVU7QUFDbkQsWUFBTSxPQUFPLElBQUksZUFBZSxDQUFDO0FBQ2pDLGVBQVMsSUFBSSxHQUFHLElBQUksS0FBSyxLQUFLO0FBQzVCLGFBQUssQ0FBQyxLQUFLLEtBQUssT0FBTyxJQUFJLElBQUksTUFBTSxJQUFJLElBQUk7QUFBQSxNQUMvQztBQUNBLFlBQU0sTUFBTSxJQUFJLG1CQUFtQjtBQUNuQyxVQUFJLFNBQVM7QUFFYixZQUFNLE9BQU8sSUFBSSxtQkFBbUI7QUFDcEMsV0FBSyxPQUFPO0FBQ1osV0FBSyxVQUFVLGVBQWUsS0FBSyxDQUFDO0FBQ3BDLFdBQUssVUFBVSw2QkFBNkIsTUFBTSxJQUFJLElBQUk7QUFDMUQsV0FBSyxFQUFFLFFBQVE7QUFFZixZQUFNLElBQUksSUFBSSxXQUFXO0FBQ3pCLFFBQUUsS0FBSyxlQUFlLE1BQU0sQ0FBQztBQUM3QixRQUFFLEtBQUssNkJBQTZCLE1BQU8sSUFBSSxJQUFJO0FBRW5ELFVBQUksUUFBUSxJQUFJO0FBQ2hCLFdBQUssUUFBUSxDQUFDO0FBQ2QsUUFBRSxRQUFRLEdBQUc7QUFDYixVQUFJLE1BQU0sQ0FBQztBQUFBLElBQ2I7QUFBQSxJQUVPLGdCQUFzQjtBQUMzQixZQUFNLE1BQU0sS0FBSyxJQUFJO0FBQ3JCLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsVUFBSSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEtBQUssSUFBSSxRQUFRLEVBQUc7QUFDeEMsWUFBTSxJQUFJLElBQUk7QUFHZCxZQUFNLFFBQVEsQ0FBQyxLQUFLLE1BQU07QUFDMUIsWUFBTSxRQUFRLENBQUMsTUFBTSxRQUFRO0FBQzNCLGNBQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxjQUFNLElBQUksSUFBSSxXQUFXO0FBQ3pCLFlBQUksT0FBTztBQUNYLFlBQUksVUFBVSxlQUFlLE1BQU0sSUFBSSxNQUFNLElBQUk7QUFDakQsVUFBRSxLQUFLLGVBQWUsTUFBTSxJQUFJLE1BQU0sSUFBSTtBQUMxQyxVQUFFLEtBQUssNkJBQTZCLE1BQU8sSUFBSSxNQUFNLE9BQU8sSUFBSTtBQUNoRSxZQUFJLFFBQVEsQ0FBQztBQUNiLFVBQUUsUUFBUSxHQUFHO0FBQ2IsWUFBSSxNQUFNLElBQUksTUFBTSxJQUFJO0FBQ3hCLFlBQUksS0FBSyxJQUFJLE1BQU0sT0FBTyxJQUFJO0FBQUEsTUFDaEMsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVPLGVBQXFCO0FBQzFCLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsWUFBTSxNQUFNLEtBQUssSUFBSTtBQUNyQixVQUFJLENBQUMsT0FBTyxDQUFDLE9BQU8sS0FBSyxJQUFJLFFBQVEsRUFBRztBQUN4QyxZQUFNLElBQUksSUFBSTtBQUNkLFlBQU0sYUFBYSxDQUFDLEtBQUssS0FBSyxRQUFRLE1BQU07QUFDNUMsaUJBQVcsUUFBUSxDQUFDLE1BQU0sUUFBUTtBQUNoQyxjQUFNLE1BQU0sSUFBSSxpQkFBaUI7QUFDakMsY0FBTSxJQUFJLElBQUksV0FBVztBQUN6QixZQUFJLE9BQU87QUFDWCxjQUFNLEtBQUssSUFBSSxNQUFNO0FBQ3JCLFlBQUksVUFBVSxlQUFlLE1BQU0sRUFBRTtBQUNyQyxVQUFFLEtBQUssZUFBZSxNQUFNLEVBQUU7QUFDOUIsVUFBRSxLQUFLLDZCQUE2QixNQUFPLEtBQUssSUFBSTtBQUNwRCxZQUFJLFFBQVEsQ0FBQztBQUNiLFVBQUUsUUFBUSxHQUFHO0FBQ2IsWUFBSSxNQUFNLEVBQUU7QUFDWixZQUFJLEtBQUssS0FBSyxHQUFHO0FBQUEsTUFDbkIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVPLGlCQUF1QjtBQUM1QixZQUFNLE1BQU0sS0FBSyxJQUFJO0FBQ3JCLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsVUFBSSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEtBQUssSUFBSSxRQUFRLEVBQUc7QUFDeEMsWUFBTSxJQUFJLElBQUk7QUFDZCxPQUFDLEtBQUssR0FBRyxFQUFFLFFBQVEsQ0FBQyxNQUFNLFFBQVE7QUFDaEMsY0FBTSxNQUFNLElBQUksaUJBQWlCO0FBQ2pDLGNBQU0sSUFBSSxJQUFJLFdBQVc7QUFDekIsWUFBSSxPQUFPO0FBQ1gsY0FBTSxLQUFLLElBQUksTUFBTTtBQUNyQixZQUFJLFVBQVUsZUFBZSxNQUFNLEVBQUU7QUFDckMsVUFBRSxLQUFLLGVBQWUsTUFBTSxFQUFFO0FBQzlCLFVBQUUsS0FBSyw2QkFBNkIsTUFBTyxLQUFLLElBQUk7QUFDcEQsWUFBSSxRQUFRLENBQUM7QUFDYixVQUFFLFFBQVEsR0FBRztBQUNiLFlBQUksTUFBTSxFQUFFO0FBQ1osWUFBSSxLQUFLLEtBQUssSUFBSTtBQUFBLE1BQ3BCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFTyxjQUFvQjtBQUN6QixZQUFNLE1BQU0sS0FBSyxJQUFJO0FBQ3JCLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsVUFBSSxDQUFDLE9BQU8sQ0FBQyxPQUFPLEtBQUssSUFBSSxRQUFRLEVBQUc7QUFDeEMsWUFBTSxJQUFJLElBQUk7QUFDZCxZQUFNLE1BQU0sSUFBSSxpQkFBaUI7QUFDakMsWUFBTSxJQUFJLElBQUksV0FBVztBQUN6QixVQUFJLE9BQU87QUFDWCxVQUFJLFVBQVUsZUFBZSxLQUFLLENBQUM7QUFDbkMsVUFBSSxVQUFVLDZCQUE2QixLQUFLLElBQUksS0FBSztBQUN6RCxRQUFFLEtBQUssZUFBZSxNQUFNLENBQUM7QUFDN0IsUUFBRSxLQUFLLDZCQUE2QixNQUFPLElBQUksS0FBSztBQUNwRCxVQUFJLFFBQVEsQ0FBQztBQUNiLFFBQUUsUUFBUSxHQUFHO0FBQ2IsVUFBSSxNQUFNLENBQUM7QUFDWCxVQUFJLEtBQUssSUFBSSxJQUFJO0FBQUEsSUFDbkI7QUFBQSxJQUVPLFlBQWtCO0FBQ3ZCLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsWUFBTSxNQUFNLEtBQUssSUFBSTtBQUNyQixVQUFJLENBQUMsT0FBTyxDQUFDLE9BQU8sS0FBSyxJQUFJLFFBQVEsRUFBRztBQUN4QyxZQUFNLElBQUksSUFBSTtBQUNkLFlBQU0sTUFBTSxJQUFJLGlCQUFpQjtBQUNqQyxZQUFNLElBQUksSUFBSSxXQUFXO0FBQ3pCLFVBQUksT0FBTztBQUNYLFVBQUksVUFBVSxlQUFlLEtBQUssQ0FBQztBQUNuQyxVQUFJLFVBQVUsd0JBQXdCLEtBQUssSUFBSSxJQUFJO0FBQ25ELFFBQUUsS0FBSyxlQUFlLEtBQUssQ0FBQztBQUM1QixRQUFFLEtBQUssNkJBQTZCLE1BQU8sSUFBSSxJQUFJO0FBQ25ELFVBQUksUUFBUSxDQUFDO0FBQ2IsUUFBRSxRQUFRLEdBQUc7QUFDYixVQUFJLE1BQU0sQ0FBQztBQUNYLFVBQUksS0FBSyxJQUFJLElBQUk7QUFBQSxJQUNuQjtBQUFBLEVBQ0Y7OztBQzFMTyxNQUFNLFlBQVk7QUFDbEIsTUFBTSxvQkFBb0I7QUFDMUIsTUFBTSxlQUFlO0FBQ3JCLE1BQU0sbUJBQW1CO0FBRXpCLE1BQU0sYUFBdUM7QUFBQSxJQUNsRCxhQUFhO0FBQUEsSUFDYixNQUFNO0FBQUEsSUFDTixPQUFPO0FBQUEsSUFDUCxTQUFTO0FBQUEsSUFDVCxRQUFRO0FBQUEsSUFDUixLQUFLO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixVQUFVO0FBQUEsRUFDWjs7O0FDckZPLE1BQU0sZ0JBQU4sTUFBb0I7QUFBQSxJQXVDekIsWUFBb0IsSUFBa0I7QUFBbEI7QUFDbEIsV0FBSyxXQUFXLE1BQU0sS0FBSyxTQUFTLGlCQUFvQyxxQkFBcUIsQ0FBQztBQUc5RixVQUFJLE9BQU8sY0FBYyxPQUFPLFdBQVcsbUJBQW1CLEVBQUUsU0FBUztBQUN2RSxhQUFLLGFBQWEsY0FBYztBQUFBLE1BQ2xDO0FBRUEsV0FBSyxTQUFTLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxHQUFHLFFBQVEsQ0FBQztBQUMvRCxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLEdBQUcsVUFBVSxDQUFDO0FBQ25FLFdBQUssWUFBWSxpQkFBaUIsU0FBUyxNQUFNLEtBQUssR0FBRyxrQkFBa0IsQ0FBQztBQUM1RSxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLEdBQUcsZ0JBQWdCLENBQUM7QUFDekUsV0FBSyxTQUFTLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxHQUFHLGNBQWMsQ0FBQztBQUNyRSxXQUFLLFFBQVEsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLEdBQUcsYUFBYSxDQUFDO0FBRW5FLFdBQUssU0FBUyxRQUFRLENBQUMsUUFBUTtBQUM3QixZQUFJLGlCQUFpQixTQUFTLE1BQU07QUFDbEMsZ0JBQU0sT0FBTyxJQUFJLFFBQVE7QUFDekIsY0FBSSxLQUFNLE1BQUssR0FBRyxhQUFhLElBQUk7QUFBQSxRQUNyQyxDQUFDO0FBQUEsTUFDSCxDQUFDO0FBQUEsSUFDSDtBQUFBLElBckJvQjtBQUFBLElBdENaLGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBRWxELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUV0RCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsZ0JBQWdCLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN4RCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsU0FBUyxTQUFTLGVBQWUsU0FBUztBQUFBLElBQzFDLGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsa0JBQWtCLFNBQVMsZUFBZSxtQkFBbUI7QUFBQSxJQUM3RCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLElBQ3pELGdCQUFnQixTQUFTLGVBQWUsaUJBQWlCO0FBQUEsSUFDekQsZ0JBQWdCLFNBQVMsZUFBZSxpQkFBaUI7QUFBQSxJQUV6RCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsZ0JBQWdCLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN4RCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUU5QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUU5QztBQUFBLElBQ0EsYUFBNEI7QUFBQSxJQXlCN0IsV0FBaUI7QUFDdEIsV0FBSyxTQUFTLFdBQVc7QUFDekIsV0FBSyxTQUFTLGNBQWM7QUFBQSxJQUM5QjtBQUFBLElBRU8sU0FBUyxPQUFzQjtBQUNwQyxXQUFLLFFBQVEsY0FBYyxRQUFRLGNBQU87QUFBQSxJQUM1QztBQUFBLElBRU8sVUFBVSxNQUFjLE9BQWlDLFFBQWM7QUFDNUUsV0FBSyxZQUFZLGNBQWM7QUFDL0IsV0FBSyxZQUFZLFlBQVksZ0JBQWdCLFNBQVMsU0FBUyxLQUFLLElBQUk7QUFDeEUsVUFBSSxLQUFLLGVBQWUsTUFBTTtBQUM1QixlQUFPLGFBQWEsS0FBSyxVQUFVO0FBQUEsTUFDckM7QUFDQSxXQUFLLGFBQWEsT0FBTyxXQUFXLE1BQU07QUFDeEMsYUFBSyxZQUFZLFVBQVUsSUFBSSxRQUFRO0FBQ3ZDLGFBQUssYUFBYTtBQUFBLE1BQ3BCLEdBQUcsSUFBSTtBQUFBLElBQ1Q7QUFBQSxJQUVPLE9BQU8sTUFBb0IsbUJBQWlDO0FBQ2pFLFlBQU0sVUFBVSxLQUFLLFdBQVc7QUFDaEMsWUFBTSxRQUFRLEtBQUssV0FBVyxjQUFjLEtBQUssV0FBVztBQUU1RCxXQUFLLGFBQWEsVUFBVSxPQUFPLFVBQVUsQ0FBQyxPQUFPO0FBQ3JELFdBQUssV0FBVyxVQUFVLE9BQU8sVUFBVSxPQUFPO0FBQ2xELFdBQUssV0FBVyxVQUFVLE9BQU8sVUFBVSxDQUFDLEtBQUs7QUFHakQsV0FBSyxVQUFVLGNBQWMsR0FBRyxLQUFLLE1BQU07QUFDM0MsV0FBSyxVQUFVLE1BQU0sUUFBUSxHQUFHLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxDQUFDLENBQUM7QUFDdkUsV0FBSyxVQUFVLFVBQVUsT0FBTyxRQUFRLEtBQUssU0FBUyxNQUFNLEtBQUssVUFBVSxFQUFFO0FBQzdFLFdBQUssVUFBVSxVQUFVLE9BQU8sUUFBUSxLQUFLLFNBQVMsRUFBRTtBQUd4RCxZQUFNLFdBQVcsS0FBSyxVQUFVLEdBQUcsS0FBSyxLQUFLLEtBQUssR0FBRyxLQUFLLEtBQUssSUFBSSxpQkFBaUI7QUFDcEYsV0FBSyxjQUFjLGNBQWM7QUFDakMsWUFBTSxNQUFNLEtBQUssVUFBVSxNQUFNLEtBQUssSUFBSSxLQUFNLEtBQUssUUFBUSxvQkFBcUIsR0FBRztBQUNyRixXQUFLLGNBQWMsTUFBTSxRQUFRLEdBQUcsR0FBRztBQUd2QyxXQUFLLFVBQVUsY0FBYyxHQUFHLEtBQUssTUFBTTtBQUMzQyxXQUFLLE9BQU8sY0FBYyxHQUFHLEtBQUssVUFBVTtBQUc1QyxXQUFLLFdBQVcsVUFBVSxPQUFPLFdBQVcsS0FBSyxXQUFXLFNBQVM7QUFDckUsVUFBSSxLQUFLLFdBQVcsV0FBVztBQUM3QixhQUFLLFVBQVUsY0FBYyw0QkFBeUIsS0FBSyxZQUFZO0FBQ3ZFLGFBQUssZ0JBQWdCLGNBQWMsa0JBQWtCLEtBQUssV0FBVztBQUFBLE1BQ3ZFLE9BQU87QUFDTCxhQUFLLFVBQVUsY0FBYyx5QkFBc0IsS0FBSyxZQUFZO0FBQ3BFLGFBQUssZ0JBQWdCLGNBQWMsY0FBYyxLQUFLLFdBQVc7QUFBQSxNQUNuRTtBQUdBLFlBQU0sUUFBUSxLQUFLLGVBQWUsSUFBSSxNQUFNLEtBQUssZUFBZSxJQUFJLE9BQU87QUFDM0UsV0FBSyxjQUFjLGNBQWMsVUFBVSxLQUFLLGVBQWU7QUFDL0QsV0FBSyxjQUFjLGNBQWMsV0FBVyxLQUFLO0FBQ2pELFdBQUssY0FBYyxjQUFjLG9CQUFvQixJQUFJLEdBQUcsaUJBQWlCLGNBQU87QUFHcEYsV0FBSyxXQUFXLFVBQVUsT0FBTyxVQUFVLEtBQUssU0FBUztBQUN6RCxXQUFLLFNBQVMsY0FBYyxLQUFLLFNBQVMsV0FBTTtBQUNoRCxXQUFLLFNBQVMsUUFBUSxDQUFDLFFBQVE7QUFDN0IsWUFBSSxVQUFVLE9BQU8sVUFBVSxJQUFJLFFBQVEsU0FBUyxLQUFLLFlBQVk7QUFBQSxNQUN2RSxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRU8sZ0JBQWdCLE1BQXVCLE1BQXFCO0FBQ2pFLFVBQUksQ0FBQyxRQUFRLENBQUMsTUFBTTtBQUNsQixhQUFLLGNBQWMsVUFBVSxJQUFJLFFBQVE7QUFDekM7QUFBQSxNQUNGO0FBQ0EsV0FBSyxjQUFjLFVBQVUsT0FBTyxRQUFRO0FBRTVDLFlBQU0sUUFBZ0M7QUFBQSxRQUNwQyxNQUFNLEtBQUssVUFBVSxzQkFBc0I7QUFBQSxRQUMzQyxhQUFhO0FBQUEsUUFDYixNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxTQUFTO0FBQUEsUUFDVCxNQUFNO0FBQUEsTUFDUjtBQUVBLFdBQUssVUFBVSxjQUFjLE1BQU0sS0FBSyxRQUFRLEtBQUs7QUFDckQsV0FBSyxTQUFTLGNBQWMsU0FBUyxLQUFLLFNBQVM7QUFFbkQsWUFBTSxPQUFpRCxDQUFDO0FBQ3hELFdBQUssS0FBSyxFQUFFLEdBQUcsZUFBZSxHQUFHLElBQUksS0FBSyxFQUFFLEtBQUssS0FBSyxFQUFFLElBQUksQ0FBQztBQUU3RCxVQUFJLEtBQUssU0FBUztBQUNoQixjQUFNLFVBQVUsS0FBSyxNQUFNLEtBQUssSUFBSTtBQUNwQyxjQUFNLE1BQU0sV0FBVyxLQUFLLFFBQVEsV0FBVyxLQUFLLFNBQVM7QUFDN0QsYUFBSyxLQUFLLEVBQUUsR0FBRyxjQUFjLEdBQUcsR0FBRyxPQUFPLEtBQUssSUFBSSxDQUFDO0FBQ3BELGFBQUssS0FBSztBQUFBLFVBQ1IsR0FBRztBQUFBLFVBQ0gsR0FBRyxXQUFXLEtBQUssb0JBQW9CLFdBQVcsS0FBSyxZQUFZO0FBQUEsVUFDbkU7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNILE9BQU87QUFDTCxjQUFNLGFBQWEsS0FBSyxVQUNwQixLQUFLLFFBQVEsS0FBSyxJQUNoQix1QkFDQSxLQUFLLFFBQVEsS0FBSyxJQUNoQix1QkFDQSxLQUFLLFFBQVEsS0FBSyxJQUNoQixvQkFDQSxvQkFDTjtBQUNKLGFBQUssS0FBSyxFQUFFLEdBQUcsY0FBYyxHQUFHLFdBQVcsQ0FBQztBQUM1QyxhQUFLLEtBQUs7QUFBQSxVQUNSLEdBQUc7QUFBQSxVQUNILEdBQUcsS0FBSyxZQUFZLG9CQUFvQjtBQUFBLFVBQ3hDLEtBQUssS0FBSyxZQUFZLE9BQU87QUFBQSxRQUMvQixDQUFDO0FBQ0QsWUFBSSxLQUFLLGFBQWEsZUFBZTtBQUNuQyxlQUFLLEtBQUs7QUFBQSxZQUNSLEdBQUc7QUFBQSxZQUNILEdBQUcsS0FBSyxXQUFXLGlCQUFpQjtBQUFBLFlBQ3BDLEtBQUssS0FBSyxXQUFXLE9BQU87QUFBQSxVQUM5QixDQUFDO0FBQUEsUUFDSDtBQUNBLFlBQUksS0FBSyxhQUFhLEdBQUc7QUFDdkIsZ0JBQU0sSUFBSSxLQUFLLE1BQU0sS0FBSyxVQUFVO0FBQ3BDLGVBQUssS0FBSyxFQUFFLEdBQUcsWUFBWSxHQUFHLEdBQUcsQ0FBQyxLQUFLLEtBQUssS0FBSyxLQUFLLFFBQVEsT0FBTyxDQUFDO0FBQUEsUUFDeEU7QUFDQSxZQUFJLEtBQUssYUFBYSxRQUFRO0FBQzVCLGVBQUssS0FBSztBQUFBLFlBQ1IsR0FBRztBQUFBLFlBQ0gsR0FBRyxLQUFLLFVBQVUsb0JBQWU7QUFBQSxZQUNqQyxLQUFLLEtBQUssVUFBVSxPQUFPO0FBQUEsVUFDN0IsQ0FBQztBQUFBLFFBQ0g7QUFBQSxNQUNGO0FBRUEsV0FBSyxTQUFTLFlBQVksS0FDdkI7QUFBQSxRQUNDLENBQUMsTUFDQyw4Q0FBOEMsRUFBRSxDQUFDLDhCQUE4QixFQUFFLE9BQU8sRUFBRSxLQUFLLEVBQUUsQ0FBQztBQUFBLE1BQ3RHLEVBQ0MsS0FBSyxFQUFFO0FBQUEsSUFDWjtBQUFBLElBRU8sY0FBYyxTQUFpQyxNQUEwQjtBQUM5RSxVQUFJLFlBQVksV0FBVztBQUN6QixhQUFLLFNBQVMsY0FBYztBQUM1QixhQUFLLFlBQVksY0FDZjtBQUNGLGFBQUssWUFBWSxNQUFNLFVBQVU7QUFBQSxNQUNuQyxPQUFPO0FBQ0wsYUFBSyxTQUFTLGNBQWM7QUFDNUIsYUFBSyxZQUFZLGNBQ2Y7QUFDRixhQUFLLFlBQVksTUFBTSxVQUFVO0FBQUEsTUFDbkM7QUFFQSxXQUFLLFNBQVMsWUFBWTtBQUFBLDJHQUM2RSxLQUFLLEtBQUs7QUFBQSwwR0FDWCxLQUFLLFVBQVU7QUFBQSx5R0FDaEIsS0FBSyxZQUFZO0FBQUEsK0dBQ1gsS0FBSyxVQUFVO0FBQUE7QUFBQSxJQUU1SDtBQUFBLEVBQ0Y7OztBQzlPQSxzQkFBbUI7QUFNbkIsTUFBTSxTQUFTO0FBQ2YsTUFBTSxTQUFTO0FBQ2YsTUFBTSxZQUFZO0FBZVgsTUFBTSxZQUFOLGNBQXdCLGNBQUFDLFFBQU8sTUFBTTtBQUFBLElBQ25DO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUVDO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUVBLGtCQUFrQixvQkFBSSxJQUFzQztBQUFBLElBQzVELGVBQWUsb0JBQUksSUFBc0M7QUFBQSxJQUN6RCxlQUEwQyxDQUFDO0FBQUEsSUFDM0MsY0FBYyxvQkFBSSxJQUEwQztBQUFBLElBQzVELGVBQThCLENBQUM7QUFBQSxJQUUvQixZQUF3QixDQUFDO0FBQUEsSUFDekIsV0FBVztBQUFBO0FBQUEsSUFHWCxhQUFhO0FBQUEsSUFDYixZQUFZO0FBQUEsSUFDWixhQUFhO0FBQUEsSUFDYixhQUFhO0FBQUEsSUFDYixZQUFZO0FBQUEsSUFDWixZQUFZO0FBQUEsSUFDWixZQUErQztBQUFBLElBQy9DO0FBQUEsSUFVQTtBQUFBLElBRVIsY0FBYztBQUNaLFlBQU0sV0FBVztBQUFBLElBQ25CO0FBQUEsSUFFTyxVQUFnQjtBQUNyQixXQUFLLEtBQUssTUFBTSxlQUFlLGdDQUFnQztBQUMvRCxXQUFLLEtBQUssTUFBTSxRQUFRLHlCQUF5QjtBQUNqRCxXQUFLLEtBQUssTUFBTSxXQUFXLDRCQUE0QjtBQUN2RCxXQUFLLEtBQUssTUFBTSxTQUFTLDBCQUEwQjtBQUNuRCxXQUFLLEtBQUssTUFBTSxjQUFjLCtCQUErQjtBQUFBLElBQy9EO0FBQUEsSUFFTyxTQUFlO0FBQ3BCLFdBQUssZ0JBQWdCLE1BQU07QUFDM0IsV0FBSyxhQUFhLE1BQU07QUFDeEIsV0FBSyxlQUFlLENBQUM7QUFDckIsV0FBSyxZQUFZLE1BQU07QUFDdkIsV0FBSyxlQUFlLENBQUM7QUFDckIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssYUFBYTtBQUNsQixXQUFLLFlBQVk7QUFDakIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssYUFBYTtBQUNsQixXQUFLLFlBQVk7QUFDakIsV0FBSyxZQUFZO0FBQ2pCLFdBQUssWUFBWTtBQUVqQixXQUFLLE1BQU0sS0FBSyxTQUFTLElBQUksS0FBSztBQUNsQyxXQUFLLFFBQVEsS0FBSyxTQUFTLElBQUksT0FBTztBQUN0QyxXQUFLLE1BQU0sS0FBSyxTQUFTLElBQUksS0FBSztBQUVsQyxXQUFLLFFBQVEsS0FBSyxtQkFBbUIsU0FBUztBQUc5QyxXQUFLLGFBQWEsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFDaEQsV0FBSyxhQUFhLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxHQUFHO0FBQ2xELFdBQUssVUFBVSxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsR0FBRyxFQUFFLGdCQUFnQixDQUFDO0FBR2xFLGVBQVMsS0FBSyxHQUFHLEtBQUssV0FBVyxNQUFNO0FBQ3JDLGlCQUFTLEtBQUssR0FBRyxLQUFLLFdBQVcsTUFBTTtBQUNyQyxnQkFBTSxJQUFJLEtBQUssSUFBSSxLQUFLLEVBQUUsRUFBRSxFQUFFO0FBQzlCLGdCQUFNLE1BQU0sS0FBSyxhQUFhLElBQUksSUFBSSxFQUFFLFNBQVM7QUFDakQsZ0JBQU0sTUFBTSxLQUFLLElBQ2QsS0FBSyxJQUFJLEdBQUcsSUFBSSxJQUFJLEdBQUcsSUFBSSxFQUFFLFNBQVMsSUFBSTtBQUFBLFlBQ3pDLFlBQVk7QUFBQSxZQUNaLFVBQVU7QUFBQSxZQUNWLFdBQVc7QUFBQSxZQUNYLE9BQU8sRUFBRSxVQUFVLFlBQVk7QUFBQSxZQUMvQixRQUFRO0FBQUEsWUFDUixpQkFBaUI7QUFBQSxVQUNuQixDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUcsRUFDbEIsU0FBUyxHQUFHLEVBQ1osV0FBVyxLQUFLO0FBQ25CLGVBQUssYUFBYSxLQUFLLEdBQUc7QUFBQSxRQUM1QjtBQUFBLE1BQ0Y7QUFHQSxXQUFLLFlBQVksQ0FBQztBQUNsQixlQUFTLElBQUksR0FBRyxJQUFJLElBQUksS0FBSztBQUMzQixhQUFLLFVBQVUsS0FBSztBQUFBLFVBQ2xCLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxVQUNuQixHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsVUFDbkIsS0FBSyxLQUFLLEtBQUssT0FBTyxJQUFJO0FBQUEsVUFDMUIsT0FBTyxNQUFNLEtBQUssT0FBTyxJQUFJO0FBQUEsUUFDL0IsQ0FBQztBQUFBLE1BQ0g7QUFFQSxXQUFLLFdBQVc7QUFDaEIsV0FBSyxnQkFBZ0I7QUFFckIsV0FBSyxnQkFBZ0IsTUFBTSxLQUFLLGdCQUFnQjtBQUNoRCxXQUFLLE1BQU0sR0FBRyxVQUFVLEtBQUssYUFBYTtBQUMxQyxXQUFLLE9BQU8sS0FBSyxZQUFZLE1BQU07QUFDakMsWUFBSSxLQUFLLGVBQWU7QUFDdEIsZUFBSyxNQUFNLElBQUksVUFBVSxLQUFLLGFBQWE7QUFBQSxRQUM3QztBQUFBLE1BQ0YsQ0FBQztBQUVELFdBQUssWUFBWTtBQUNqQixXQUFLLFlBQVk7QUFDakIsV0FBSyxJQUFJLFNBQVM7QUFDbEIsV0FBSyxJQUFJLE9BQU8sS0FBSyxJQUFJLFlBQVksR0FBRyxLQUFLLElBQUkscUJBQXFCLENBQUM7QUFBQSxJQUN6RTtBQUFBLElBRU8sa0JBQXdCO0FBQzdCLFlBQU0sTUFBTSxLQUFLLFFBQVE7QUFDekIsVUFBSSxDQUFDLElBQUs7QUFDVixZQUFNLElBQUksS0FBSyxNQUFNO0FBQ3JCLFlBQU0sSUFBSSxLQUFLLE1BQU07QUFHckIsWUFBTSxRQUFRLFlBQVksU0FBUztBQUNuQyxZQUFNLFFBQVEsWUFBWSxTQUFTO0FBQ25DLFlBQU0sT0FBTyxjQUFBQSxRQUFPLEtBQUssTUFBTSxLQUFLLEtBQUssSUFBSSxNQUFNLFFBQVEsSUFBSSxNQUFNLEtBQUssR0FBRyxNQUFNLElBQUk7QUFFdkYsWUFBTSxZQUFZLEtBQUssY0FBYyxZQUFZLEtBQUssSUFBSSxZQUFZLEtBQUssR0FBRyxDQUFDO0FBQy9FLFVBQUksUUFBUSxJQUFJO0FBQ2hCLFVBQUksU0FBUyxVQUFVLEdBQUcsVUFBVSxJQUFJLENBQUM7QUFBQSxJQUMzQztBQUFBLElBRVEsYUFBbUI7QUFDekIsWUFBTSxLQUFLLEtBQUssTUFBTTtBQUN0QixVQUFJLElBQUk7QUFDTixhQUFLLE9BQU87QUFBQSxVQUNWLEdBQUcsR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLEdBQUcsR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLEdBQUcsR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLEdBQUcsR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzdDLElBQUksR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsRUFBRTtBQUFBLFVBQy9DLE1BQU0sR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsSUFBSTtBQUFBLFVBQ25ELE1BQU0sR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsSUFBSTtBQUFBLFVBQ25ELE9BQU8sR0FBRyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsS0FBSztBQUFBLFFBQ3ZEO0FBRUEsY0FBTSxXQUFpQztBQUFBLFVBQ3JDLENBQUMsT0FBTyxhQUFhO0FBQUEsVUFDckIsQ0FBQyxPQUFPLE1BQU07QUFBQSxVQUNkLENBQUMsU0FBUyxPQUFPO0FBQUEsVUFDakIsQ0FBQyxRQUFRLFNBQVM7QUFBQSxVQUNsQixDQUFDLFFBQVEsUUFBUTtBQUFBLFVBQ2pCLENBQUMsT0FBTyxLQUFLO0FBQUEsVUFDYixDQUFDLFNBQVMsTUFBTTtBQUFBLFVBQ2hCLENBQUMsU0FBUyxVQUFVO0FBQUEsUUFDdEI7QUFDQSxpQkFBUyxRQUFRLENBQUMsQ0FBQyxHQUFHLElBQUksTUFBTTtBQUM5QixhQUFHLEdBQUcsV0FBVyxDQUFDLElBQUksTUFBTTtBQUMxQixnQkFBSSxLQUFLLElBQUksV0FBVyxVQUFXO0FBQ25DLGlCQUFLLElBQUksZUFBZTtBQUN4QixpQkFBSyxNQUFNLFlBQVk7QUFDdkIsaUJBQUssSUFBSSxPQUFPLEtBQUssSUFBSSxZQUFZLEdBQUcsS0FBSyxJQUFJLHFCQUFxQixDQUFDO0FBQUEsVUFDekUsQ0FBQztBQUFBLFFBQ0gsQ0FBQztBQUVELFdBQUcsR0FBRyxhQUFhLE1BQU07QUFDdkIsY0FBSSxLQUFLLElBQUksV0FBVyxVQUFXO0FBQ25DLGVBQUssSUFBSSxZQUFZLENBQUMsS0FBSyxJQUFJO0FBQy9CLGVBQUssTUFBTSxZQUFZO0FBQ3ZCLGVBQUssSUFBSSxPQUFPLEtBQUssSUFBSSxZQUFZLEdBQUcsS0FBSyxJQUFJLHFCQUFxQixDQUFDO0FBQUEsUUFDekUsQ0FBQztBQUVELFdBQUcsR0FBRyxpQkFBaUIsTUFBTTtBQUMzQixjQUFJLEtBQUssSUFBSSxXQUFXLFVBQVc7QUFDbkMsZUFBSyxJQUFJLFNBQVMsQ0FBQyxLQUFLLElBQUk7QUFDNUIsZUFBSyxNQUFNLFlBQVk7QUFDdkIsZUFBSyxJQUFJLE9BQU8sS0FBSyxJQUFJLFlBQVksR0FBRyxLQUFLLElBQUkscUJBQXFCLENBQUM7QUFBQSxRQUN6RSxDQUFDO0FBRUQsV0FBRyxHQUFHLGFBQWEsTUFBTTtBQUN2QixnQkFBTSxRQUFRLEtBQUssTUFBTSxXQUFXO0FBQ3BDLGVBQUssSUFBSSxTQUFTLEtBQUs7QUFBQSxRQUN6QixDQUFDO0FBQUEsTUFDSDtBQUVBLFdBQUssTUFBTSxHQUFHLGVBQWUsQ0FBQyxRQUE4QjtBQUMxRCxZQUFJLEtBQUssSUFBSSxXQUFXLFVBQVc7QUFDbkMsYUFBSyxhQUFhO0FBQ2xCLGFBQUssWUFBWTtBQUNqQixhQUFLLGFBQWEsSUFBSTtBQUN0QixhQUFLLGFBQWEsSUFBSTtBQUN0QixhQUFLLFlBQVksS0FBSyxRQUFRLEtBQUs7QUFDbkMsYUFBSyxZQUFZLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDckMsQ0FBQztBQUVELFdBQUssTUFBTSxHQUFHLGVBQWUsQ0FBQyxRQUE4QjtBQUMxRCxZQUFJLEtBQUssSUFBSSxXQUFXLFVBQVc7QUFDbkMsWUFBSSxLQUFLLGNBQWMsSUFBSSxRQUFRO0FBQ2pDLGdCQUFNLEtBQUssSUFBSSxJQUFJLEtBQUs7QUFDeEIsZ0JBQU0sS0FBSyxJQUFJLElBQUksS0FBSztBQUN4QixjQUFJLEtBQUssTUFBTSxJQUFJLEVBQUUsSUFBSSxHQUFHO0FBQzFCLGlCQUFLLFlBQVk7QUFDakIsa0JBQU0sT0FBTyxLQUFLLFFBQVEsS0FBSztBQUMvQixpQkFBSyxRQUFRLEtBQUssVUFBVSxLQUFLLFlBQVksS0FBSztBQUNsRCxpQkFBSyxRQUFRLEtBQUssVUFBVSxLQUFLLFlBQVksS0FBSztBQUFBLFVBQ3BEO0FBQUEsUUFDRjtBQUVBLGNBQU0sVUFBVSxLQUFLLFFBQVEsS0FBSyxjQUFjLElBQUksR0FBRyxJQUFJLENBQUM7QUFDNUQsY0FBTSxTQUFTLEtBQUssYUFBYSxRQUFRLEdBQUcsUUFBUSxDQUFDO0FBQ3JELGFBQUssWUFBWTtBQUNqQixZQUFJLFFBQVE7QUFDVixlQUFLLElBQUksWUFBWTtBQUFBLFFBQ3ZCO0FBQ0EsY0FBTSxXQUFXLEtBQUssSUFBSSxpQkFBaUIsU0FBUyxLQUFLLElBQUk7QUFDN0QsY0FBTSxPQUFPLFNBQVMsS0FBSyxJQUFJLFFBQVEsT0FBTyxJQUFJLE9BQU8sRUFBRSxJQUFJO0FBQy9ELGFBQUssSUFBSSxnQkFBZ0IsTUFBTSxZQUFZLENBQUMsQ0FBQyxJQUFJO0FBQUEsTUFDbkQsQ0FBQztBQUVELFdBQUssTUFBTSxHQUFHLGFBQWEsQ0FBQyxRQUE4QjtBQUN4RCxZQUFJLEtBQUssSUFBSSxXQUFXLFdBQVc7QUFDakMsZUFBSyxhQUFhO0FBQ2xCO0FBQUEsUUFDRjtBQUNBLFlBQUksQ0FBQyxLQUFLLFdBQVc7QUFDbkIsZ0JBQU0sVUFBVSxLQUFLLFFBQVEsS0FBSyxjQUFjLElBQUksR0FBRyxJQUFJLENBQUM7QUFDNUQsZ0JBQU0sU0FBUyxLQUFLLGFBQWEsUUFBUSxHQUFHLFFBQVEsQ0FBQztBQUNyRCxjQUFJLFFBQVE7QUFDVixpQkFBSyxZQUFZO0FBQ2pCLGlCQUFLLElBQUksWUFBWTtBQUNyQixpQkFBSyxJQUFJLFVBQVUsT0FBTyxJQUFJLE9BQU8sRUFBRTtBQUN2QyxpQkFBSyxpQkFBaUI7QUFDdEIsaUJBQUssWUFBWTtBQUNqQixpQkFBSyxJQUFJLE9BQU8sS0FBSyxJQUFJLFlBQVksR0FBRyxLQUFLLElBQUkscUJBQXFCLENBQUM7QUFDdkUsa0JBQU0sT0FBTyxLQUFLLElBQUksUUFBUSxPQUFPLElBQUksT0FBTyxFQUFFO0FBQ2xELGlCQUFLLElBQUksZ0JBQWdCLE1BQU0sS0FBSyxJQUFJLGlCQUFpQixTQUFTLEtBQUssSUFBSSxTQUFTO0FBQUEsVUFDdEY7QUFBQSxRQUNGO0FBQ0EsYUFBSyxhQUFhO0FBQ2xCLGFBQUssWUFBWTtBQUFBLE1BQ25CLENBQUM7QUFFRCxXQUFLLE1BQU07QUFBQSxRQUNUO0FBQUEsUUFDQSxDQUFDLE1BQTRCLE9BQWdCLEtBQWEsT0FBZTtBQUN2RSxjQUFJLEtBQUssSUFBSSxXQUFXLFVBQVc7QUFDbkMsZ0JBQU0sTUFBTSxLQUFLLFFBQVE7QUFDekIsZ0JBQU0sV0FBVyxjQUFBQSxRQUFPLEtBQUssTUFBTSxJQUFJLE9BQU8sS0FBSyxNQUFRLEtBQUssSUFBSTtBQUNwRSxjQUFJLFFBQVEsUUFBUTtBQUFBLFFBQ3RCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVPLGFBQWEsSUFBWSxJQUFZLE1BQXdDO0FBQ2xGLGFBQU87QUFBQSxRQUNMLElBQUksS0FBSyxPQUFPLFNBQVM7QUFBQSxRQUN6QixJQUFJLEtBQUssT0FBTyxTQUFTLEtBQUssT0FBTztBQUFBLE1BQ3ZDO0FBQUEsSUFDRjtBQUFBLElBRU8sYUFBYSxJQUFZLElBQStDO0FBRTdFLGVBQVMsT0FBTyxZQUFZLEtBQUssR0FBRyxPQUFPLEdBQUcsT0FBTztBQUNuRCxpQkFBUyxLQUFLLEtBQUssSUFBSSxLQUFLLFlBQVksQ0FBQyxHQUFHLE1BQU0sR0FBRyxNQUFNO0FBQ3pELGdCQUFNLEtBQUssTUFBTTtBQUNqQixjQUFJLEtBQUssS0FBSyxNQUFNLFVBQVc7QUFDL0IsZ0JBQU0sSUFBSSxLQUFLLElBQUksS0FBSyxFQUFFLEVBQUUsRUFBRTtBQUM5QixnQkFBTSxJQUFJLEtBQUssYUFBYSxJQUFJLElBQUksRUFBRSxTQUFTO0FBQy9DLGdCQUFNLEtBQUssS0FBSyxJQUFJLEtBQUssRUFBRSxDQUFDLEtBQUssU0FBUztBQUMxQyxnQkFBTSxLQUFLLEtBQUssSUFBSSxLQUFLLEVBQUUsQ0FBQyxLQUFLLFNBQVM7QUFDMUMsY0FBSSxLQUFLLE1BQU0sTUFBTTtBQUNuQixtQkFBTyxFQUFFLElBQUksR0FBRztBQUFBLFVBQ2xCO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sZUFBZSxJQUFrQjtBQUN0QyxXQUFLLElBQUksS0FBSyxFQUFFO0FBQ2hCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssWUFBWTtBQUNqQixXQUFLLElBQUksT0FBTyxLQUFLLElBQUksWUFBWSxHQUFHLEtBQUssSUFBSSxxQkFBcUIsQ0FBQztBQUFBLElBQ3pFO0FBQUEsSUFFTyxPQUFPLE9BQWUsT0FBcUI7QUFDaEQsWUFBTSxLQUFLLEtBQUssSUFBSSxRQUFRLEtBQU0sSUFBSTtBQUN0QyxXQUFLLFlBQVk7QUFHakIsVUFBSSxLQUFLLElBQUksV0FBVyxhQUFhLEtBQUssTUFBTTtBQUM5QyxjQUFNLFdBQVcsTUFBTSxLQUFLLFFBQVEsS0FBSztBQUN6QyxZQUFJLEtBQUs7QUFDVCxZQUFJLEtBQUs7QUFDVCxZQUFJLEtBQUssS0FBSyxFQUFFLFVBQVUsS0FBSyxLQUFLLEtBQUssT0FBUSxPQUFNO0FBQ3ZELFlBQUksS0FBSyxLQUFLLEVBQUUsVUFBVSxLQUFLLEtBQUssTUFBTSxPQUFRLE9BQU07QUFDeEQsWUFBSSxLQUFLLEtBQUssRUFBRSxVQUFVLEtBQUssS0FBSyxHQUFHLE9BQVEsT0FBTTtBQUNyRCxZQUFJLEtBQUssS0FBSyxFQUFFLFVBQVUsS0FBSyxLQUFLLEtBQUssT0FBUSxPQUFNO0FBR3ZELGNBQU0sT0FBTyxVQUFVLGNBQWMsVUFBVSxZQUFZLElBQUksQ0FBQztBQUNoRSxjQUFNLE1BQU0sS0FBSyxDQUFDO0FBQ2xCLFlBQUksS0FBSztBQUNQLGNBQUksS0FBSyxJQUFJLElBQUksS0FBSyxDQUFDLENBQUMsSUFBSSxJQUFLLE9BQU0sSUFBSSxLQUFLLENBQUM7QUFDakQsY0FBSSxLQUFLLElBQUksSUFBSSxLQUFLLENBQUMsQ0FBQyxJQUFJLElBQUssT0FBTSxJQUFJLEtBQUssQ0FBQztBQUFBLFFBQ25EO0FBRUEsWUFBSSxPQUFPLEtBQUssT0FBTyxHQUFHO0FBQ3hCLGVBQUssUUFBUSxLQUFLLFdBQVcsS0FBSyxXQUFXO0FBQzdDLGVBQUssUUFBUSxLQUFLLFdBQVcsS0FBSyxXQUFXO0FBQUEsUUFDL0M7QUFBQSxNQUNGO0FBRUEsV0FBSyxlQUFlLEVBQUU7QUFDdEIsV0FBSyxNQUFNLGVBQWUsS0FBSyxJQUFJLFdBQVcsYUFBYSxDQUFDLEtBQUssSUFBSSxVQUFVLEtBQUssSUFBSSxXQUFXLFNBQVM7QUFFNUcsV0FBSyxtQkFBbUIsRUFBRTtBQUMxQixXQUFLLFlBQVk7QUFDakIsV0FBSyxrQkFBa0IsRUFBRTtBQUFBLElBQzNCO0FBQUEsSUFFUSxtQkFBeUI7QUFDL0IsWUFBTSxTQUFTLEtBQUssSUFBSSxjQUFjO0FBQ3RDLGlCQUFXLE1BQU0sUUFBUTtBQUN2QixZQUFJLEdBQUcsU0FBUyxXQUFXLEdBQUcsTUFBTTtBQUNsQyxlQUFLLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxRQUFRLE1BQU07QUFBQSxRQUMvQyxXQUFXLEdBQUcsU0FBUyxPQUFPO0FBQzVCLGtCQUFRLEdBQUcsS0FBSztBQUFBLFlBQ2QsS0FBSztBQUNILG1CQUFLLE1BQU0sZUFBZTtBQUMxQjtBQUFBLFlBQ0YsS0FBSztBQUNILG1CQUFLLE1BQU0sZUFBZTtBQUMxQjtBQUFBLFlBQ0YsS0FBSztBQUNILG1CQUFLLE1BQU0sV0FBVztBQUN0QjtBQUFBLFlBQ0YsS0FBSztBQUNILG1CQUFLLE1BQU0sY0FBYztBQUN6QjtBQUFBLFlBQ0YsS0FBSztBQUNILG1CQUFLLE1BQU0sYUFBYTtBQUN4QjtBQUFBLFlBQ0YsS0FBSztBQUNILG1CQUFLLE1BQU0sZUFBZTtBQUMxQjtBQUFBLFlBQ0YsS0FBSztBQUNILG1CQUFLLE1BQU0sVUFBVTtBQUNyQjtBQUFBLFlBQ0YsS0FBSztBQUNILG1CQUFLLE1BQU0sWUFBWTtBQUN2QjtBQUFBLFVBQ0o7QUFBQSxRQUNGLFdBQVcsR0FBRyxTQUFTLGtCQUFrQixHQUFHLE9BQU8sVUFBYSxHQUFHLE9BQU8sVUFBYSxHQUFHLE1BQU07QUFDOUYsZUFBSyxrQkFBa0IsR0FBRyxJQUFJLEdBQUcsSUFBSSxHQUFHLE1BQU0sR0FBRyxTQUFTLFNBQVM7QUFBQSxRQUNyRSxXQUFXLEdBQUcsU0FBUyxTQUFTLEdBQUcsU0FBUztBQUMxQyxlQUFLLElBQUksY0FBYyxHQUFHLFNBQVMsS0FBSyxJQUFJLFlBQVksQ0FBQztBQUFBLFFBQzNEO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUFrQixJQUFZLElBQVksTUFBYyxPQUFxQjtBQUNuRixZQUFNLElBQUksS0FBSyxJQUFJLFFBQVEsSUFBSSxFQUFFO0FBQ2pDLFlBQU0sTUFBTSxLQUFLLGFBQWEsSUFBSSxJQUFJLElBQUksRUFBRSxZQUFZLENBQUM7QUFDekQsWUFBTSxNQUFNLEtBQUssSUFDZCxLQUFLLElBQUksR0FBRyxJQUFJLElBQUksSUFBSSxNQUFNO0FBQUEsUUFDN0IsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1g7QUFBQSxRQUNBLFFBQVE7QUFBQSxRQUNSLGlCQUFpQjtBQUFBLE1BQ25CLENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRyxFQUNsQixTQUFTLEdBQUc7QUFDZixXQUFLLGFBQWEsS0FBSyxFQUFFLE1BQU0sS0FBSyxNQUFNLE1BQU0sU0FBUyxLQUFLLENBQUM7QUFBQSxJQUNqRTtBQUFBLElBRVEsbUJBQW1CLElBQWtCO0FBQzNDLFlBQU0sT0FBc0IsQ0FBQztBQUM3QixpQkFBVyxLQUFLLEtBQUssY0FBYztBQUNqQyxVQUFFLFFBQVE7QUFDVixZQUFJLEVBQUUsUUFBUSxHQUFHO0FBQ2YsWUFBRSxLQUFLLFFBQVE7QUFBQSxRQUNqQixPQUFPO0FBQ0wsWUFBRSxLQUFLLEtBQUssS0FBSztBQUNqQixZQUFFLEtBQUssUUFBUSxLQUFLLElBQUksR0FBRyxFQUFFLFFBQVEsRUFBRSxVQUFVLEtBQUs7QUFDdEQsZUFBSyxLQUFLLENBQUM7QUFBQSxRQUNiO0FBQUEsTUFDRjtBQUNBLFdBQUssZUFBZTtBQUFBLElBQ3RCO0FBQUEsSUFFTyxjQUFvQjtBQUV6QixZQUFNLGFBQWEsb0JBQUksSUFBWTtBQUNuQyxZQUFNLGVBQWUsb0JBQUksSUFBWTtBQUVyQyxlQUFTLEtBQUssR0FBRyxLQUFLLFdBQVcsTUFBTTtBQUNyQyxpQkFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsZ0JBQU0sSUFBSSxLQUFLLElBQUksS0FBSyxFQUFFLEVBQUUsRUFBRTtBQUM5QixnQkFBTSxNQUFNLEdBQUcsRUFBRSxJQUFJLEVBQUU7QUFDdkIsZ0JBQU0sTUFBTSxLQUFLLGFBQWEsSUFBSSxJQUFJLEVBQUUsU0FBUztBQUNqRCxnQkFBTSxZQUFZLE1BQU0sS0FBSyxNQUFNO0FBRW5DLGNBQUksRUFBRSxhQUFhLGlCQUFpQixFQUFFLGFBQWEsVUFBVSxFQUFFLGFBQWEsV0FBVztBQUNyRix1QkFBVyxJQUFJLEdBQUc7QUFDbEIsZ0JBQUksTUFBTSxLQUFLLGdCQUFnQixJQUFJLEdBQUc7QUFDdEMsZ0JBQUksQ0FBQyxPQUFPLElBQUksUUFBUSxRQUFRLEVBQUUsVUFBVTtBQUMxQyxrQkFBSSxJQUFLLEtBQUksUUFBUTtBQUNyQixvQkFBTSxLQUFLLElBQUksTUFBTSxJQUFJLEdBQUcsSUFBSSxJQUFJLEdBQUcsRUFBRSxRQUFRO0FBQ2pELGtCQUFJLFVBQVUsS0FBSyxJQUFJO0FBQ3ZCLG9CQUFNLFFBQVEsRUFBRSxhQUFhLFlBQVksT0FBTyxFQUFFLGFBQWEsU0FBUyxPQUFPO0FBQy9FLGtCQUFJLFNBQVMsS0FBSztBQUNsQixtQkFBSyxnQkFBZ0IsSUFBSSxLQUFLLEdBQUc7QUFBQSxZQUNuQztBQUNBLGdCQUFJLFlBQVksSUFBSSxHQUFHLElBQUksS0FBSyxFQUFFLGFBQWEsU0FBUyxJQUFJLEdBQUc7QUFDL0QsZ0JBQUksU0FBUyxZQUFZLENBQUM7QUFBQSxVQUM1QjtBQUdBLGNBQUksRUFBRSxjQUFjLElBQUk7QUFDdEIseUJBQWEsSUFBSSxHQUFHO0FBQ3BCLGdCQUFJLFFBQVEsS0FBSyxZQUFZLElBQUksR0FBRztBQUNwQyxnQkFBSSxDQUFDLE9BQU87QUFDVixvQkFBTSxLQUFLLEtBQUssSUFBSSxPQUFPLEdBQUcsR0FBRyxJQUFJLFVBQVUsSUFBSTtBQUNuRCxpQkFBRyxlQUFlLEdBQUcsUUFBUTtBQUM3QixvQkFBTSxNQUFNLEtBQUssSUFDZCxLQUFLLEdBQUcsR0FBRyxjQUFPO0FBQUEsZ0JBQ2pCLFlBQVk7QUFBQSxnQkFDWixVQUFVO0FBQUEsZ0JBQ1YsV0FBVztBQUFBLGdCQUNYLE9BQU87QUFBQSxjQUNULENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRztBQUNyQixzQkFBUSxLQUFLLElBQUksVUFBVSxJQUFJLEdBQUcsSUFBSSxJQUFJLElBQUksQ0FBQyxJQUFJLEdBQUcsQ0FBQztBQUN2RCxtQkFBSyxZQUFZLElBQUksS0FBSyxLQUFLO0FBQUEsWUFDakM7QUFDQSxrQkFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLFdBQVcsSUFBSSxLQUFLLEVBQUUsSUFBSTtBQUNwRCxrQkFBTSxZQUFZLElBQUksR0FBRyxJQUFJLElBQUksS0FBSyxHQUFHO0FBQ3pDLGtCQUFNLFNBQVMsTUFBTSxLQUFLLEVBQUU7QUFBQSxVQUM5QjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsaUJBQVcsQ0FBQyxHQUFHLEdBQUcsS0FBSyxLQUFLLGdCQUFnQixRQUFRLEdBQUc7QUFDckQsWUFBSSxDQUFDLFdBQVcsSUFBSSxDQUFDLEdBQUc7QUFDdEIsY0FBSSxRQUFRO0FBQ1osZUFBSyxnQkFBZ0IsT0FBTyxDQUFDO0FBQUEsUUFDL0I7QUFBQSxNQUNGO0FBRUEsaUJBQVcsQ0FBQyxHQUFHLEtBQUssS0FBSyxLQUFLLFlBQVksUUFBUSxHQUFHO0FBQ25ELFlBQUksQ0FBQyxhQUFhLElBQUksQ0FBQyxHQUFHO0FBQ3hCLGdCQUFNLFFBQVE7QUFDZCxlQUFLLFlBQVksT0FBTyxDQUFDO0FBQUEsUUFDM0I7QUFBQSxNQUNGO0FBR0EsWUFBTSxpQkFBaUIsb0JBQUksSUFBWTtBQUN2QyxpQkFBVyxLQUFLLEtBQUssSUFBSSxRQUFRO0FBQy9CLHVCQUFlLElBQUksRUFBRSxFQUFFO0FBQ3ZCLFlBQUksTUFBTSxLQUFLLGFBQWEsSUFBSSxFQUFFLEVBQUU7QUFDcEMsWUFBSSxDQUFDLEtBQUs7QUFDUixnQkFBTSxLQUFLLElBQUksTUFBTSxHQUFHLEdBQUcsT0FBTztBQUNsQyxjQUFJLFVBQVUsS0FBSyxJQUFJO0FBQ3ZCLGNBQUksU0FBUyxJQUFJO0FBQ2pCLGVBQUssYUFBYSxJQUFJLEVBQUUsSUFBSSxHQUFHO0FBQUEsUUFDakM7QUFDQSxjQUFNLE1BQU0sS0FBSyxhQUFhLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztBQUN6QyxjQUFNLE1BQU0sS0FBSyxJQUFJLEtBQUssV0FBVyxJQUFJLEVBQUUsRUFBRSxJQUFJO0FBQ2pELFlBQUksWUFBWSxJQUFJLEdBQUcsSUFBSSxJQUFJLElBQUksR0FBRztBQUV0QyxZQUFJLFNBQVMsS0FBSztBQUNsQixZQUFJLFNBQVMsRUFBRSxhQUFhLFlBQVksSUFBSSxNQUFNLENBQUM7QUFDbkQsWUFBSSxTQUFTLE1BQU0sRUFBRSxJQUFJLEVBQUUsS0FBSyxJQUFJLENBQUM7QUFDckMsWUFBSSxFQUFFLFNBQVM7QUFDYixjQUFJLFFBQVEsUUFBUTtBQUFBLFFBQ3RCLE9BQU87QUFDTCxjQUFJLFVBQVU7QUFBQSxRQUNoQjtBQUFBLE1BQ0Y7QUFFQSxpQkFBVyxDQUFDLElBQUksR0FBRyxLQUFLLEtBQUssYUFBYSxRQUFRLEdBQUc7QUFDbkQsWUFBSSxDQUFDLGVBQWUsSUFBSSxFQUFFLEdBQUc7QUFDM0IsY0FBSSxRQUFRO0FBQ1osZUFBSyxhQUFhLE9BQU8sRUFBRTtBQUFBLFFBQzdCO0FBQUEsTUFDRjtBQUdBLGVBQVMsSUFBSSxHQUFHLElBQUksS0FBSyxhQUFhLFFBQVEsS0FBSztBQUNqRCxhQUFLLGFBQWEsQ0FBQyxFQUFFLFdBQVcsS0FBSyxJQUFJLFNBQVM7QUFBQSxNQUNwRDtBQUFBLElBQ0Y7QUFBQSxJQUVRLGNBQW9CO0FBQzFCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxLQUFLLEtBQUs7QUFDaEIsUUFBRSxNQUFNO0FBQ1IsU0FBRyxNQUFNO0FBRVQsWUFBTSxZQUFZLEtBQUssSUFBSSxXQUFXO0FBQ3RDLFlBQU0sS0FBSyxTQUFTO0FBQ3BCLFlBQU0sS0FBSyxTQUFTO0FBR3BCLGVBQVMsTUFBTSxHQUFHLFFBQVEsWUFBWSxLQUFLLEdBQUcsT0FBTztBQUNuRCxpQkFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsZ0JBQU0sS0FBSyxNQUFNO0FBQ2pCLGNBQUksS0FBSyxLQUFLLE1BQU0sVUFBVztBQUMvQixnQkFBTSxJQUFJLEtBQUssSUFBSSxLQUFLLEVBQUUsRUFBRSxFQUFFO0FBQzlCLGdCQUFNLElBQUksS0FBSyxhQUFhLElBQUksSUFBSSxFQUFFLFNBQVM7QUFFL0MsY0FBSSxFQUFFLFNBQVM7QUFDYixpQkFBSyxjQUFjLEdBQUcsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLElBQUksSUFBSSxTQUFTO0FBQUEsVUFDdEQsT0FBTztBQUNMLGlCQUFLLGFBQWEsR0FBRyxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsSUFBSSxJQUFJLFNBQVM7QUFBQSxVQUNyRDtBQUdBLGNBQUksRUFBRSxhQUFhLFNBQVM7QUFDMUIsaUJBQUssY0FBYyxHQUFHLEdBQUcsRUFBRSxHQUFHLEVBQUUsR0FBRyxJQUFJLElBQUksU0FBUztBQUFBLFVBQ3RELFdBQVcsRUFBRSxhQUFhLFFBQVE7QUFDaEMsaUJBQUssYUFBYSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsSUFBSSxFQUFFO0FBQUEsVUFDdkM7QUFHQSxjQUFJLENBQUMsRUFBRSxXQUFXLEVBQUUsYUFBYSxHQUFHO0FBQ2xDLGtCQUFNLFFBQVEsY0FBQUEsUUFBTyxLQUFLLE1BQU8sRUFBRSxhQUFhLE1BQU8sTUFBTSxNQUFNLElBQUk7QUFDdkUsZUFBRyxVQUFVLFNBQVUsS0FBSztBQUM1QixlQUFHLFVBQVU7QUFDYixlQUFHLE9BQU8sRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUFFO0FBQ3ZCLGVBQUcsT0FBTyxFQUFFLElBQUksSUFBSSxFQUFFLENBQUM7QUFDdkIsZUFBRyxPQUFPLEVBQUUsR0FBRyxFQUFFLElBQUksRUFBRTtBQUN2QixlQUFHLE9BQU8sRUFBRSxJQUFJLElBQUksRUFBRSxDQUFDO0FBQ3ZCLGVBQUcsVUFBVTtBQUNiLGVBQUcsU0FBUztBQUFBLFVBQ2Q7QUFHQSxjQUFJLEVBQUUsV0FBVyxFQUFFLGFBQWEsUUFBUTtBQUN0QyxlQUFHLFVBQVUsVUFBVSxJQUFJO0FBQzNCLGVBQUcsV0FBVyxFQUFFLEdBQUcsRUFBRSxJQUFJLEtBQUssR0FBRyxDQUFDO0FBQ2xDLGVBQUcsVUFBVSxLQUFLLFNBQVUsQ0FBQztBQUM3QixlQUFHLGFBQWEsRUFBRSxHQUFHLEVBQUUsSUFBSSxLQUFLLEdBQUcsQ0FBQztBQUFBLFVBQ3RDO0FBR0EsY0FBSSxFQUFFLGFBQWEsaUJBQWlCLENBQUMsRUFBRSxZQUFZLEVBQUUsYUFBYSxJQUFJO0FBQ3BFLGVBQUcsVUFBVSxVQUFVLEdBQUc7QUFDMUIsZUFBRyxXQUFXLEVBQUUsSUFBSSxJQUFJLEVBQUUsSUFBSSxJQUFJLENBQUM7QUFDbkMsZUFBRyxVQUFVLEtBQUssU0FBVSxDQUFDO0FBQzdCLGVBQUcsYUFBYSxFQUFFLElBQUksSUFBSSxFQUFFLElBQUksSUFBSSxDQUFDO0FBQUEsVUFDdkM7QUFHQSxjQUFJLEtBQUssSUFBSSxhQUFhLENBQUMsRUFBRSxXQUFXLEVBQUUsU0FBUztBQUNqRCxpQkFBSyxlQUFlLElBQUksRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLFFBQVEsSUFBSSxFQUFFLFFBQVEsSUFBSSxFQUFFLFlBQVksVUFBVyxRQUFRO0FBQUEsVUFDakc7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUdBLFVBQUksS0FBSyxhQUFhLEtBQUssSUFBSSxXQUFXLFdBQVc7QUFDbkQsY0FBTSxLQUFLLEtBQUssSUFBSSxRQUFRLEtBQUssVUFBVSxJQUFJLEtBQUssVUFBVSxFQUFFO0FBQ2hFLFlBQUksSUFBSTtBQUNOLGdCQUFNLEtBQUssS0FBSyxhQUFhLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxTQUFTO0FBQ3ZELGdCQUFNLE9BQU8sS0FBSyxJQUFJO0FBR3RCLGNBQUksU0FBUyxRQUFRO0FBQ25CLHFCQUFTLEtBQUssSUFBSSxNQUFNLEdBQUcsTUFBTTtBQUMvQix1QkFBUyxLQUFLLElBQUksTUFBTSxHQUFHLE1BQU07QUFDL0Isb0JBQUksS0FBSyxJQUFJLEVBQUUsSUFBSSxLQUFLLElBQUksRUFBRSxJQUFJLEVBQUc7QUFDckMsc0JBQU0sS0FBSyxLQUFLLElBQUksUUFBUSxHQUFHLEtBQUssSUFBSSxHQUFHLEtBQUssRUFBRTtBQUNsRCxvQkFBSSxDQUFDLE1BQU0sR0FBRyxRQUFTO0FBQ3ZCLHNCQUFNLEtBQUssS0FBSyxhQUFhLEdBQUcsSUFBSSxHQUFHLElBQUksR0FBRyxTQUFTO0FBQ3ZELG1CQUFHLFVBQVUsU0FBVSxHQUFHO0FBQzFCLG1CQUFHLFVBQVU7QUFDYixtQkFBRyxPQUFPLEdBQUcsR0FBRyxHQUFHLElBQUksRUFBRTtBQUN6QixtQkFBRyxPQUFPLEdBQUcsSUFBSSxJQUFJLEdBQUcsQ0FBQztBQUN6QixtQkFBRyxPQUFPLEdBQUcsR0FBRyxHQUFHLElBQUksRUFBRTtBQUN6QixtQkFBRyxPQUFPLEdBQUcsSUFBSSxJQUFJLEdBQUcsQ0FBQztBQUN6QixtQkFBRyxVQUFVO0FBQ2IsbUJBQUcsU0FBUztBQUFBLGNBQ2Q7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUVBLGFBQUcsVUFBVSxLQUFLLFNBQVMsYUFBYSxXQUFXLFVBQVUsSUFBSTtBQUNqRSxhQUFHLFVBQVU7QUFDYixhQUFHLE9BQU8sR0FBRyxHQUFHLEdBQUcsSUFBSSxFQUFFO0FBQ3pCLGFBQUcsT0FBTyxHQUFHLElBQUksSUFBSSxHQUFHLENBQUM7QUFDekIsYUFBRyxPQUFPLEdBQUcsR0FBRyxHQUFHLElBQUksRUFBRTtBQUN6QixhQUFHLE9BQU8sR0FBRyxJQUFJLElBQUksR0FBRyxDQUFDO0FBQ3pCLGFBQUcsVUFBVTtBQUNiLGFBQUcsV0FBVztBQUFBLFFBQ2hCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGFBQ04sR0FDQSxHQUNBLEdBQ0EsR0FDQSxJQUNBLElBQ0EsV0FDTTtBQUNOLFlBQU0sWUFBWSxFQUFFLFlBQVksWUFBWTtBQUM1QyxZQUFNLFlBQVksWUFDZCxDQUFDLFNBQVUsVUFBVSxVQUFVLFFBQVEsSUFDdkMsQ0FBQyxTQUFVLFVBQVUsVUFBVSxRQUFRO0FBRTNDLFlBQU0sU0FBUyxVQUFVLEVBQUUsU0FBUyxLQUFLO0FBQ3pDLFlBQU0sVUFBVSxZQUFZLFVBQVc7QUFDdkMsWUFBTSxXQUFXLFlBQVksVUFBVztBQUd4QyxRQUFFLFVBQVUsU0FBUyxDQUFDO0FBQ3RCLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxJQUFJLElBQUksQ0FBQztBQUNsQixRQUFFLE9BQU8sR0FBRyxJQUFJLEVBQUU7QUFDbEIsUUFBRSxPQUFPLEdBQUcsSUFBSSxLQUFLLFNBQVM7QUFDOUIsUUFBRSxPQUFPLElBQUksSUFBSSxJQUFJLFNBQVM7QUFDOUIsUUFBRSxVQUFVO0FBQ1osUUFBRSxTQUFTO0FBR1gsUUFBRSxVQUFVLFVBQVUsQ0FBQztBQUN2QixRQUFFLFVBQVU7QUFDWixRQUFFLE9BQU8sR0FBRyxJQUFJLEVBQUU7QUFDbEIsUUFBRSxPQUFPLElBQUksSUFBSSxDQUFDO0FBQ2xCLFFBQUUsT0FBTyxJQUFJLElBQUksSUFBSSxTQUFTO0FBQzlCLFFBQUUsT0FBTyxHQUFHLElBQUksS0FBSyxTQUFTO0FBQzlCLFFBQUUsVUFBVTtBQUNaLFFBQUUsU0FBUztBQUdYLFFBQUUsVUFBVSxRQUFRLENBQUM7QUFDckIsUUFBRSxVQUFVO0FBQ1osUUFBRSxPQUFPLEdBQUcsSUFBSSxFQUFFO0FBQ2xCLFFBQUUsT0FBTyxJQUFJLElBQUksQ0FBQztBQUNsQixRQUFFLE9BQU8sR0FBRyxJQUFJLEVBQUU7QUFDbEIsUUFBRSxPQUFPLElBQUksSUFBSSxDQUFDO0FBQ2xCLFFBQUUsVUFBVTtBQUNaLFFBQUUsU0FBUztBQUdYLFFBQUUsVUFBVSxHQUFHLFVBQVUsSUFBSTtBQUM3QixRQUFFLFdBQVc7QUFBQSxJQUNmO0FBQUEsSUFFUSxjQUNOLEdBQ0EsR0FDQSxHQUNBLEdBQ0EsSUFDQSxJQUNBLFdBQ007QUFDTixZQUFNLFFBQVE7QUFDZCxZQUFNLFdBQVcsWUFBWSxVQUFXO0FBQ3hDLFlBQU0sWUFBWSxLQUFLLElBQUksS0FBSyxXQUFXLE1BQU0sRUFBRSxLQUFLLE1BQU0sRUFBRSxLQUFLLEdBQUcsSUFBSTtBQUc1RSxRQUFFLFVBQVUsU0FBVSxDQUFDO0FBQ3ZCLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxJQUFJLElBQUksQ0FBQztBQUNsQixRQUFFLE9BQU8sR0FBRyxJQUFJLEVBQUU7QUFDbEIsUUFBRSxPQUFPLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDMUIsUUFBRSxPQUFPLElBQUksSUFBSSxJQUFJLEtBQUs7QUFDMUIsUUFBRSxVQUFVO0FBQ1osUUFBRSxTQUFTO0FBRVgsUUFBRSxVQUFVLFNBQVUsQ0FBQztBQUN2QixRQUFFLFVBQVU7QUFDWixRQUFFLE9BQU8sR0FBRyxJQUFJLEVBQUU7QUFDbEIsUUFBRSxPQUFPLElBQUksSUFBSSxDQUFDO0FBQ2xCLFFBQUUsT0FBTyxJQUFJLElBQUksSUFBSSxLQUFLO0FBQzFCLFFBQUUsT0FBTyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQzFCLFFBQUUsVUFBVTtBQUNaLFFBQUUsU0FBUztBQUdYLFFBQUUsVUFBVSxVQUFVLENBQUM7QUFDdkIsUUFBRSxVQUFVO0FBQ1osUUFBRSxPQUFPLEdBQUcsSUFBSSxFQUFFO0FBQ2xCLFFBQUUsT0FBTyxJQUFJLElBQUksQ0FBQztBQUNsQixRQUFFLE9BQU8sR0FBRyxJQUFJLEVBQUU7QUFDbEIsUUFBRSxPQUFPLElBQUksSUFBSSxDQUFDO0FBQ2xCLFFBQUUsVUFBVTtBQUNaLFFBQUUsU0FBUztBQUdYLFVBQUksRUFBRSxPQUFPLElBQUk7QUFDZixjQUFNLFlBQVksY0FBQUEsUUFBTyxLQUFLLE9BQU8sRUFBRSxPQUFPLE1BQU0sSUFBSSxNQUFNLElBQUk7QUFDbEUsVUFBRSxVQUFVLFVBQVUsU0FBUztBQUMvQixVQUFFLFlBQVksR0FBRyxHQUFHLEtBQUssUUFBUSxFQUFFLE9BQU8sTUFBTSxLQUFLLFFBQVEsRUFBRSxPQUFPLElBQUk7QUFBQSxNQUM1RTtBQUdBLFFBQUUsVUFBVSxLQUFLLFNBQVUsSUFBSTtBQUMvQixRQUFFLFVBQVU7QUFDWixRQUFFLE9BQU8sSUFBSSxLQUFLLFdBQVcsSUFBSSxDQUFDO0FBQ2xDLFFBQUUsT0FBTyxJQUFJLEtBQUssV0FBVyxJQUFJLENBQUM7QUFDbEMsUUFBRSxXQUFXO0FBR2IsVUFBSSxFQUFFLFFBQVEsSUFBSTtBQUNoQixVQUFFLFVBQVUsR0FBRyxVQUFVLElBQUk7QUFDN0IsVUFBRSxhQUFhLEdBQUcsR0FBRyxFQUFFO0FBQUEsTUFDekI7QUFBQSxJQUNGO0FBQUEsSUFFUSxjQUNOLEdBQ0EsR0FDQSxHQUNBLEdBQ0EsSUFDQSxJQUNBLFdBQ007QUFFTixRQUFFLFVBQVUsVUFBVSxJQUFJO0FBQzFCLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxHQUFHLElBQUksS0FBSyxJQUFJO0FBQ3pCLFFBQUUsT0FBTyxJQUFJLEtBQUssTUFBTSxDQUFDO0FBQ3pCLFFBQUUsT0FBTyxHQUFHLElBQUksS0FBSyxJQUFJO0FBQ3pCLFFBQUUsT0FBTyxJQUFJLEtBQUssTUFBTSxDQUFDO0FBQ3pCLFFBQUUsVUFBVTtBQUNaLFFBQUUsU0FBUztBQUdYLFlBQU0sT0FBMkM7QUFBQSxRQUMvQyxDQUFDLEdBQUcsR0FBRyxLQUFLLEtBQUssS0FBSyxHQUFHO0FBQUEsUUFDekIsQ0FBQyxJQUFJLEdBQUcsQ0FBQyxLQUFLLEtBQUssQ0FBQyxLQUFLLEdBQUc7QUFBQSxRQUM1QixDQUFDLEdBQUcsR0FBRyxDQUFDLEtBQUssS0FBSyxLQUFLLEdBQUc7QUFBQSxRQUMxQixDQUFDLEdBQUcsSUFBSSxLQUFLLEtBQUssQ0FBQyxLQUFLLEdBQUc7QUFBQSxNQUM3QjtBQUVBLFlBQU0sYUFBYSxFQUFFLFlBQWEsWUFBWSxVQUFXLFVBQVk7QUFDckUsUUFBRSxVQUFVLEdBQUcsU0FBVSxDQUFDO0FBQzFCLGlCQUFXLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxLQUFLLE1BQU07QUFDbkMsY0FBTSxJQUFJLEtBQUssSUFBSSxRQUFRLEVBQUUsS0FBSyxJQUFJLEVBQUUsS0FBSyxFQUFFO0FBQy9DLFlBQUksTUFBTSxFQUFFLGFBQWEsV0FBVyxFQUFFLFVBQVU7QUFDOUMsWUFBRSxVQUFVO0FBQ1osWUFBRSxPQUFPLEdBQUcsQ0FBQztBQUNiLFlBQUUsT0FBTyxJQUFJLElBQUksSUFBSSxFQUFFO0FBQ3ZCLFlBQUUsV0FBVztBQUFBLFFBQ2Y7QUFBQSxNQUNGO0FBR0EsUUFBRSxVQUFVLEtBQUssWUFBWSxJQUFJO0FBQ2pDLGlCQUFXLENBQUMsSUFBSSxJQUFJLElBQUksRUFBRSxLQUFLLE1BQU07QUFDbkMsY0FBTSxJQUFJLEtBQUssSUFBSSxRQUFRLEVBQUUsS0FBSyxJQUFJLEVBQUUsS0FBSyxFQUFFO0FBQy9DLFlBQUksTUFBTSxFQUFFLGFBQWEsV0FBVyxFQUFFLFVBQVU7QUFDOUMsWUFBRSxVQUFVO0FBQ1osWUFBRSxPQUFPLEdBQUcsQ0FBQztBQUNiLFlBQUUsT0FBTyxJQUFJLElBQUksSUFBSSxFQUFFO0FBQ3ZCLFlBQUUsV0FBVztBQUFBLFFBQ2Y7QUFBQSxNQUNGO0FBR0EsVUFBSSxFQUFFLGFBQWEsRUFBRSxTQUFTO0FBQzVCLGNBQU0sU0FBUyxLQUFLLFlBQVksWUFBWSxNQUFNLFFBQVEsRUFBRSxLQUFLLEVBQUUsTUFBTSxRQUFRO0FBQ2pGLGNBQU0sTUFBTSxFQUFFLFFBQVEsS0FBSyxFQUFFLFFBQVEsT0FBTyxLQUFLO0FBQ2pELGNBQU0sTUFBTSxFQUFFLFFBQVEsS0FBSyxFQUFFLFFBQVEsT0FBTyxLQUFLO0FBQ2pELFVBQUUsVUFBVSxVQUFVLElBQUk7QUFDMUIsVUFBRSxXQUFXLElBQUksTUFBTSxRQUFRLE9BQU8sSUFBSSxNQUFNLFFBQVEsT0FBTyxHQUFHO0FBQUEsTUFDcEUsV0FBVyxDQUFDLEVBQUUsV0FBVztBQUV2QixVQUFFLFVBQVUsVUFBVSxJQUFJO0FBQzFCLFVBQUUsV0FBVyxHQUFHLEdBQUcsQ0FBQztBQUFBLE1BQ3RCO0FBQUEsSUFDRjtBQUFBLElBRVEsYUFDTixHQUNBLEdBQ0EsR0FDQSxJQUNBLElBQ007QUFDTixZQUFNLElBQUk7QUFFVixRQUFFLFVBQVUsVUFBVSxDQUFDO0FBQ3ZCLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxJQUFJLEtBQUssTUFBTSxDQUFDO0FBQ3pCLFFBQUUsT0FBTyxHQUFHLElBQUksS0FBSyxJQUFJO0FBQ3pCLFFBQUUsT0FBTyxHQUFHLElBQUksS0FBSyxPQUFPLENBQUM7QUFDN0IsUUFBRSxPQUFPLElBQUksS0FBSyxNQUFNLElBQUksQ0FBQztBQUM3QixRQUFFLFVBQVU7QUFDWixRQUFFLFNBQVM7QUFHWCxRQUFFLFVBQVUsU0FBVSxDQUFDO0FBQ3ZCLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxHQUFHLElBQUksS0FBSyxJQUFJO0FBQ3pCLFFBQUUsT0FBTyxJQUFJLEtBQUssTUFBTSxDQUFDO0FBQ3pCLFFBQUUsT0FBTyxJQUFJLEtBQUssTUFBTSxJQUFJLENBQUM7QUFDN0IsUUFBRSxPQUFPLEdBQUcsSUFBSSxLQUFLLE9BQU8sQ0FBQztBQUM3QixRQUFFLFVBQVU7QUFDWixRQUFFLFNBQVM7QUFHWCxRQUFFLFVBQVUsVUFBVSxDQUFDO0FBQ3ZCLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxHQUFHLElBQUksS0FBSyxPQUFPLENBQUM7QUFDN0IsUUFBRSxPQUFPLElBQUksS0FBSyxNQUFNLElBQUksQ0FBQztBQUM3QixRQUFFLE9BQU8sR0FBRyxJQUFJLEtBQUssT0FBTyxDQUFDO0FBQzdCLFFBQUUsT0FBTyxJQUFJLEtBQUssTUFBTSxJQUFJLENBQUM7QUFDN0IsUUFBRSxVQUFVO0FBQ1osUUFBRSxTQUFTO0FBQUEsSUFDYjtBQUFBLElBRVEsZUFDTixHQUNBLEdBQ0EsR0FDQSxJQUNBLElBQ0EsT0FDTTtBQUNOLFlBQU0sTUFBTSxLQUFLLE1BQU07QUFDdkIsWUFBTSxNQUFNLEtBQUssTUFBTTtBQUN2QixZQUFNLEtBQUssSUFBSTtBQUNmLFlBQU0sS0FBSyxJQUFJLEtBQUs7QUFDcEIsUUFBRSxVQUFVLEdBQUcsT0FBTyxHQUFHO0FBQ3pCLFFBQUUsVUFBVTtBQUNaLFFBQUUsT0FBTyxHQUFHLElBQUksQ0FBQztBQUNqQixRQUFFLE9BQU8sSUFBSSxFQUFFO0FBQ2YsUUFBRSxXQUFXO0FBQ2IsUUFBRSxVQUFVLE9BQU8sSUFBSTtBQUN2QixRQUFFLFdBQVcsSUFBSSxJQUFJLEdBQUc7QUFBQSxJQUMxQjtBQUFBLElBRVEsa0JBQWtCLElBQWtCO0FBQzFDLFlBQU0sSUFBSSxLQUFLO0FBQ2YsUUFBRSxNQUFNO0FBQ1IsVUFBSSxLQUFLLElBQUksV0FBVyxhQUFhLEtBQUssSUFBSSxXQUFXLFVBQVc7QUFFcEUsWUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixZQUFNLElBQUksS0FBSyxNQUFNO0FBR3JCLFFBQUUsVUFBVSxTQUFVLElBQUk7QUFDMUIsUUFBRSxTQUFTLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFFckIsUUFBRSxVQUFVLEtBQUssVUFBVSxJQUFJO0FBQy9CLGlCQUFXLEtBQUssS0FBSyxXQUFXO0FBQzlCLFlBQUksQ0FBQyxLQUFLLElBQUksUUFBUTtBQUNwQixZQUFFLEtBQUssRUFBRSxRQUFRO0FBQ2pCLFlBQUUsS0FBSyxFQUFFLFFBQVEsT0FBTztBQUN4QixjQUFJLEVBQUUsSUFBSSxJQUFJLElBQUk7QUFDaEIsY0FBRSxJQUFJO0FBQ04sY0FBRSxJQUFJLEtBQUssT0FBTyxLQUFLLElBQUk7QUFBQSxVQUM3QjtBQUNBLGNBQUksRUFBRSxJQUFJLEtBQUs7QUFDYixjQUFFLElBQUksSUFBSTtBQUFBLFVBQ1o7QUFBQSxRQUNGO0FBQ0EsVUFBRSxVQUFVO0FBQ1osVUFBRSxPQUFPLEVBQUUsR0FBRyxFQUFFLENBQUM7QUFDakIsVUFBRSxPQUFPLEVBQUUsSUFBSSxFQUFFLE1BQU0sTUFBTSxFQUFFLElBQUksRUFBRSxHQUFHO0FBQ3hDLFVBQUUsV0FBVztBQUFBLE1BQ2Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDajNCTyxNQUFNLGlCQUFOLE1BQXFCO0FBQUEsSUFDbkIsT0FBcUIsQ0FBQztBQUFBLElBQ3RCLFlBQTBDLENBQUM7QUFBQSxJQUMzQyxTQUF1QixDQUFDO0FBQUEsSUFFeEIsU0FBcUI7QUFBQSxJQUNyQixRQUFRO0FBQUE7QUFBQSxJQUNSLFNBQVM7QUFBQSxJQUNULFNBQVM7QUFBQSxJQUNULGFBQWE7QUFBQSxJQUNiLGVBQWU7QUFBQSxJQUNmLFNBQXNCO0FBQUEsSUFDdEIsY0FBYztBQUFBLElBQ2QsYUFBYTtBQUFBO0FBQUEsSUFDYixrQkFBa0I7QUFBQSxJQUNsQixZQUFZO0FBQUEsSUFDWixlQUF5QjtBQUFBLElBQ3pCLFNBQVM7QUFBQSxJQUNULFVBQVU7QUFBQSxJQUNWLFlBQXdDLEVBQUUsSUFBSSxHQUFHLElBQUksRUFBRTtBQUFBLElBRXRELGNBQWM7QUFBQSxJQUNkLGtCQUFrQjtBQUFBLElBQ2xCLGNBQWM7QUFBQSxJQUNkLHFCQUFxQjtBQUFBLElBQ3JCLFNBQXFCLENBQUM7QUFBQSxJQUU5QixjQUFjO0FBQ1osV0FBSyxNQUFNLE9BQU87QUFBQSxJQUNwQjtBQUFBLElBRU8sTUFBTSxnQkFBNEIsV0FBaUI7QUFDeEQsV0FBSyxTQUFTO0FBQ2QsV0FBSyxRQUFRO0FBQ2IsV0FBSyxTQUFTO0FBQ2QsV0FBSyxTQUFTO0FBQ2QsV0FBSyxhQUFhO0FBQ2xCLFdBQUssZUFBZTtBQUNwQixXQUFLLFNBQVM7QUFDZCxXQUFLLGNBQWM7QUFDbkIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssU0FBUztBQUNkLFdBQUssVUFBVTtBQUNmLFdBQUssU0FBUyxDQUFDO0FBQ2YsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxjQUFjO0FBQ25CLFdBQUsscUJBQXFCO0FBQzFCLFdBQUssU0FBUyxDQUFDO0FBRWYsV0FBSyxhQUFhO0FBQ2xCLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssV0FBVztBQUFBLElBQ2xCO0FBQUEsSUFFUSxlQUFxQjtBQUMzQixXQUFLLE9BQU8sQ0FBQztBQUNiLFdBQUssWUFBWSxDQUFDO0FBRWxCLGVBQVMsS0FBSyxHQUFHLEtBQUssV0FBVyxNQUFNO0FBQ3JDLGNBQU0sTUFBa0IsQ0FBQztBQUN6QixpQkFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsZ0JBQU0sVUFBVSxPQUFPLFlBQVksS0FBSyxPQUFPLFlBQVk7QUFDM0QsY0FBSSxZQUFZO0FBQ2hCLGNBQUksU0FBUztBQUNYLHdCQUFZO0FBQUEsVUFDZCxXQUFXLE1BQU0sS0FBSyxNQUFNLEdBQUc7QUFDN0Isd0JBQVk7QUFBQSxVQUNkLFdBQVcsTUFBTSxLQUFLLE1BQU0sR0FBRztBQUM3Qix3QkFBWTtBQUFBLFVBQ2QsT0FBTztBQUNMLHdCQUFZO0FBQUEsVUFDZDtBQUVBLGNBQUksS0FBSztBQUFBLFlBQ1A7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFlBQ0E7QUFBQSxZQUNBLFVBQVU7QUFBQSxZQUNWLE1BQU0sV0FBWSxLQUFLLE1BQU0sTUFBTSxJQUFJLEtBQUssS0FBTTtBQUFBLFlBQ2xELFlBQVk7QUFBQSxZQUNaLFVBQVU7QUFBQSxZQUNWLFdBQVc7QUFBQSxZQUNYLFNBQVM7QUFBQSxZQUNULFNBQVM7QUFBQSxVQUNYLENBQUM7QUFBQSxRQUNIO0FBQ0EsYUFBSyxLQUFLLEtBQUssR0FBRztBQUFBLE1BQ3BCO0FBR0EsZUFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsYUFBSyxVQUFVLEtBQUssRUFBRSxJQUFJLElBQUksWUFBWSxFQUFFLENBQUM7QUFBQSxNQUMvQztBQUNBLGVBQVMsS0FBSyxZQUFZLEdBQUcsTUFBTSxHQUFHLE1BQU07QUFDMUMsYUFBSyxVQUFVLEtBQUssRUFBRSxJQUFJLFlBQVksR0FBRyxHQUFHLENBQUM7QUFBQSxNQUMvQztBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUF3QjtBQUU5QixXQUFLLEtBQUssQ0FBQyxFQUFFLENBQUMsRUFBRSxXQUFXO0FBQzNCLFdBQUssS0FBSyxDQUFDLEVBQUUsQ0FBQyxFQUFFLFVBQVU7QUFHMUIsV0FBSyxLQUFLLENBQUMsRUFBRSxDQUFDLEVBQUUsV0FBVztBQUMzQixXQUFLLEtBQUssQ0FBQyxFQUFFLENBQUMsRUFBRSxVQUFVO0FBQzFCLFdBQUssS0FBSyxDQUFDLEVBQUUsQ0FBQyxFQUFFLFdBQVc7QUFHM0IsV0FBSyxLQUFLLENBQUMsRUFBRSxDQUFDLEVBQUUsV0FBVztBQUczQixlQUFTLEtBQUssR0FBRyxNQUFNLElBQUksTUFBTTtBQUMvQixhQUFLLEtBQUssQ0FBQyxFQUFFLEVBQUUsRUFBRSxXQUFXO0FBQUEsTUFDOUI7QUFHQSxXQUFLLEtBQUssQ0FBQyxFQUFFLEVBQUUsRUFBRSxXQUFXO0FBQzVCLFdBQUssS0FBSyxDQUFDLEVBQUUsRUFBRSxFQUFFLFdBQVc7QUFBQSxJQUM5QjtBQUFBLElBRU8sUUFBUSxJQUFZLElBQTZCO0FBQ3RELFVBQUksS0FBSyxLQUFLLEtBQUssS0FBSyxNQUFNLGFBQWEsTUFBTSxVQUFXLFFBQU87QUFDbkUsYUFBTyxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUU7QUFBQSxJQUN6QjtBQUFBLElBRU8sZ0JBQTRCO0FBQ2pDLFVBQUksS0FBSyxPQUFPLFdBQVcsRUFBRyxRQUFPLENBQUM7QUFDdEMsWUFBTSxPQUFPLEtBQUs7QUFDbEIsV0FBSyxTQUFTLENBQUM7QUFDZixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRVEsS0FBSyxJQUFvQjtBQUMvQixXQUFLLE9BQU8sS0FBSyxFQUFFO0FBQUEsSUFDckI7QUFBQSxJQUVPLHVCQUErQjtBQUNwQyxhQUFPLEtBQUssZUFBZSxJQUFJLEtBQUssS0FBSyxlQUFlLElBQUksTUFBTTtBQUFBLElBQ3BFO0FBQUEsSUFFTyxpQkFBeUI7QUFDOUIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksZUFBZTtBQUNuQixlQUFTLEtBQUssR0FBRyxLQUFLLFdBQVcsTUFBTTtBQUNyQyxpQkFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsZ0JBQU0sSUFBSSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUU7QUFDMUIsY0FBSSxFQUFFLGFBQWEsVUFBVztBQUM5QixjQUFJLEVBQUUsUUFBUztBQUFBLFFBQ2pCO0FBQUEsTUFDRjtBQUNBLGFBQU8sS0FBSyxhQUFhLEtBQUssWUFBWSxJQUFJLEtBQUssSUFBSSxJQUFJLGVBQWUsQ0FBQztBQUFBLElBQzdFO0FBQUEsSUFFTyxvQkFBMEI7QUFDL0IsWUFBTSxPQUFPO0FBQUEsUUFDWCxFQUFFLElBQUksR0FBRyxJQUFJLEVBQUU7QUFBQSxRQUNmLEVBQUUsSUFBSSxJQUFJLElBQUksRUFBRTtBQUFBLFFBQ2hCLEVBQUUsSUFBSSxHQUFHLElBQUksRUFBRTtBQUFBLFFBQ2YsRUFBRSxJQUFJLEdBQUcsSUFBSSxHQUFHO0FBQUEsTUFDbEI7QUFHQSxZQUFNLFFBQW9CLENBQUM7QUFDM0IsVUFBSSxNQUFNO0FBQ1YsVUFBSSxhQUFhO0FBQ2pCLFVBQUksZUFBZTtBQUVuQixlQUFTLEtBQUssR0FBRyxLQUFLLFdBQVcsTUFBTTtBQUNyQyxpQkFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsZ0JBQU0sSUFBSSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUU7QUFDMUIsWUFBRSxXQUFXO0FBQ2IsWUFBRSxZQUFZO0FBQ2QsWUFBRSxVQUFVO0FBRVosY0FBSSxFQUFFLGFBQWEsT0FBUSxPQUFNLEtBQUssQ0FBQztBQUN2QyxjQUFJLEVBQUUsYUFBYSxjQUFlLFFBQU87QUFDekMsY0FBSSxFQUFFLGFBQWEsUUFBUTtBQUN6QjtBQUNBLGdCQUFJLEVBQUUsUUFBUztBQUFBLFVBQ2pCO0FBRUEsY0FBSSxDQUFDLEVBQUUsU0FBUztBQUVkLGdCQUFJLFVBQTZDO0FBQ2pELGdCQUFJLFlBQVksRUFBRSxZQUFZLE9BQU8sS0FBSztBQUMxQyx1QkFBVyxLQUFLLE1BQU07QUFDcEIsb0JBQU0sSUFBSSxLQUFLLFFBQVEsS0FBSyxFQUFFLElBQUksS0FBSyxFQUFFLEVBQUU7QUFDM0Msa0JBQUksQ0FBQyxFQUFHO0FBQ1Isb0JBQU0sU0FBUyxFQUFFLFlBQVksT0FBTyxFQUFFLEtBQUssRUFBRTtBQUM3QyxrQkFBSSxFQUFFLFlBQVksRUFBRSxhQUFjLEVBQUUsY0FBYyxFQUFFLGFBQWEsU0FBUyxXQUFZO0FBQ3BGLG9CQUFJLFNBQVMsV0FBVztBQUN0Qiw4QkFBWTtBQUNaLDRCQUFVO0FBQUEsZ0JBQ1o7QUFBQSxjQUNGO0FBQUEsWUFDRjtBQUNBLGNBQUUsVUFBVTtBQUFBLFVBQ2Q7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUVBLFdBQUssYUFBYTtBQUNsQixXQUFLLGtCQUNILGVBQWUsSUFBSSxNQUFNLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxLQUFNLGVBQWUsYUFBYyxFQUFFLENBQUM7QUFHMUYsaUJBQVcsS0FBSyxPQUFPO0FBQ3JCLGlCQUFTLEtBQUssSUFBSSxNQUFNLEdBQUcsTUFBTTtBQUMvQixtQkFBUyxLQUFLLElBQUksTUFBTSxHQUFHLE1BQU07QUFDL0IsZ0JBQUksS0FBSyxJQUFJLEVBQUUsSUFBSSxLQUFLLElBQUksRUFBRSxJQUFJLEVBQUc7QUFDckMsa0JBQU0sSUFBSSxLQUFLLFFBQVEsRUFBRSxLQUFLLElBQUksRUFBRSxLQUFLLEVBQUU7QUFDM0MsZ0JBQUksS0FBSyxDQUFDLEVBQUUsUUFBUyxHQUFFLFdBQVc7QUFBQSxVQUNwQztBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBR0EsWUFBTSxRQUFvQixDQUFDO0FBQzNCLGVBQVMsS0FBSyxHQUFHLEtBQUssV0FBVyxNQUFNO0FBQ3JDLGlCQUFTLEtBQUssR0FBRyxLQUFLLFdBQVcsTUFBTTtBQUNyQyxnQkFBTSxJQUFJLEtBQUssS0FBSyxFQUFFLEVBQUUsRUFBRTtBQUMxQixjQUFJLEVBQUUsV0FBVyxFQUFFLE9BQU8sSUFBSTtBQUM1QixjQUFFLFlBQVk7QUFDZCxrQkFBTSxLQUFLLENBQUM7QUFBQSxVQUNkO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxVQUFJLE9BQU87QUFDWCxhQUFPLE9BQU8sTUFBTSxRQUFRO0FBQzFCLGNBQU0sTUFBTSxNQUFNLE1BQU07QUFDeEIsbUJBQVcsS0FBSyxNQUFNO0FBQ3BCLGdCQUFNLEtBQUssS0FBSyxRQUFRLElBQUksS0FBSyxFQUFFLElBQUksSUFBSSxLQUFLLEVBQUUsRUFBRTtBQUNwRCxjQUFJLENBQUMsTUFBTSxHQUFHLFdBQVcsR0FBRyxVQUFXO0FBRXZDLGNBQUksR0FBRyxhQUFhLFdBQVcsR0FBRyxhQUFhLElBQUksV0FBVztBQUM1RCxlQUFHLFlBQVk7QUFDZixlQUFHLFVBQVUsRUFBRSxJQUFJLElBQUksS0FBSyxHQUFHLElBQUksSUFBSSxJQUFJLEtBQUssR0FBRyxHQUFHO0FBQ3RELGtCQUFNLEtBQUssRUFBRTtBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUdBLGVBQVMsS0FBSyxHQUFHLEtBQUssV0FBVyxNQUFNO0FBQ3JDLGlCQUFTLEtBQUssR0FBRyxLQUFLLFdBQVcsTUFBTTtBQUNyQyxnQkFBTSxJQUFJLEtBQUssS0FBSyxFQUFFLEVBQUUsRUFBRTtBQUMxQixjQUFJLEVBQUUsV0FBVyxFQUFFLGFBQWEsUUFBUztBQUN6QyxxQkFBVyxLQUFLLE1BQU07QUFDcEIsa0JBQU0sSUFBSSxLQUFLLFFBQVEsS0FBSyxFQUFFLElBQUksS0FBSyxFQUFFLEVBQUU7QUFDM0MsZ0JBQUksQ0FBQyxFQUFHO0FBQ1IsZ0JBQUksRUFBRSxhQUFhLEVBQUUsYUFBYSxFQUFFLGNBQWMsRUFBRSxhQUFhLFdBQVcsRUFBRSxVQUFVO0FBQ3RGLGdCQUFFLFlBQVk7QUFDZDtBQUFBLFlBQ0Y7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFTyxVQUFVLElBQVksSUFBcUI7QUFDaEQsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLE9BQVEsUUFBTztBQUNyRCxZQUFNLElBQUksS0FBSyxRQUFRLElBQUksRUFBRTtBQUM3QixVQUFJLENBQUMsRUFBRyxRQUFPO0FBRWYsWUFBTSxPQUFPLEtBQUs7QUFFbEIsVUFBSSxTQUFTLE9BQU87QUFDbEIsYUFBSyxZQUFZLEVBQUUsSUFBSSxHQUFHO0FBQzFCLGFBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLEtBQUssQ0FBQztBQUNwQyxlQUFPO0FBQUEsTUFDVDtBQUVBLFVBQUksU0FBUyxZQUFZO0FBQ3ZCLFlBQUksRUFBRSxXQUFXLEVBQUUsYUFBYSxRQUFRO0FBQ3RDLGVBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLFFBQVEsQ0FBQztBQUN2QyxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxjQUFNLFlBQTBDO0FBQUEsVUFDOUMsTUFBTTtBQUFBLFVBQ04sYUFBYTtBQUFBLFVBQ2IsTUFBTTtBQUFBLFVBQ04sT0FBTztBQUFBLFVBQ1AsU0FBUztBQUFBLFVBQ1QsTUFBTTtBQUFBLFFBQ1I7QUFDQSxjQUFNLFNBQVMsVUFBVSxFQUFFLFFBQVEsS0FBSztBQUN4QyxVQUFFLFdBQVc7QUFDYixVQUFFLFVBQVU7QUFDWixhQUFLLFVBQVU7QUFDZixhQUFLLGtCQUFrQjtBQUN2QixhQUFLLEtBQUssRUFBRSxNQUFNLE9BQU8sS0FBSyxRQUFRLENBQUM7QUFDdkMsYUFBSyxLQUFLLEVBQUUsTUFBTSxnQkFBZ0IsSUFBSSxJQUFJLE1BQU0sSUFBSSxNQUFNLGFBQU0sT0FBTyxVQUFVLENBQUM7QUFDbEYsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLFNBQVMsVUFBVTtBQUNyQixjQUFNQyxRQUFPLFdBQVc7QUFDeEIsWUFBSSxFQUFFLFNBQVM7QUFDYixjQUFJLEVBQUUsUUFBUSxHQUFHO0FBQ2YsaUJBQUssS0FBSyxFQUFFLE1BQU0sU0FBUyxNQUFNLHdDQUF3QyxNQUFNLE9BQU8sQ0FBQztBQUN2RixpQkFBSyxLQUFLLEVBQUUsTUFBTSxPQUFPLEtBQUssS0FBSyxDQUFDO0FBQ3BDLG1CQUFPO0FBQUEsVUFDVDtBQUNBLGNBQUksS0FBSyxTQUFTQSxPQUFNO0FBQ3RCLGlCQUFLLEtBQUssRUFBRSxNQUFNLFNBQVMsTUFBTSxRQUFRQSxLQUFJLDRCQUE0QixNQUFNLE9BQU8sQ0FBQztBQUN2RixpQkFBSyxLQUFLLEVBQUUsTUFBTSxPQUFPLEtBQUssUUFBUSxDQUFDO0FBQ3ZDLG1CQUFPO0FBQUEsVUFDVDtBQUNBLGVBQUssVUFBVUE7QUFFZixZQUFFLE9BQU87QUFDVCxnQkFBTSxLQUFLLEtBQUssUUFBUSxLQUFLLEdBQUcsRUFBRTtBQUNsQyxnQkFBTSxLQUFLLEtBQUssUUFBUSxLQUFLLEdBQUcsRUFBRTtBQUNsQyxnQkFBTSxLQUFLLEtBQUssUUFBUSxJQUFJLEtBQUssQ0FBQztBQUNsQyxnQkFBTSxLQUFLLEtBQUssUUFBUSxJQUFJLEtBQUssQ0FBQztBQUNsQyxXQUFDLElBQUksSUFBSSxJQUFJLEVBQUUsRUFBRSxRQUFRLENBQUMsTUFBTTtBQUM5QixnQkFBSSxLQUFLLEVBQUUsUUFBUyxHQUFFLE9BQU8sS0FBSyxJQUFJLEdBQUcsRUFBRSxPQUFPLEVBQUU7QUFBQSxVQUN0RCxDQUFDO0FBQ0QsZUFBSyxrQkFBa0I7QUFDdkIsZUFBSyxLQUFLLEVBQUUsTUFBTSxPQUFPLEtBQUssU0FBUyxDQUFDO0FBQ3hDLGVBQUssS0FBSyxFQUFFLE1BQU0sZ0JBQWdCLElBQUksSUFBSSxNQUFNLFlBQVksT0FBTyxVQUFVLENBQUM7QUFDOUUsaUJBQU87QUFBQSxRQUNULE9BQU87QUFFTCxjQUFJLEVBQUUsYUFBYSxRQUFRO0FBQ3pCLGlCQUFLLEtBQUssRUFBRSxNQUFNLFNBQVMsTUFBTSxnRUFBZ0UsTUFBTSxPQUFPLENBQUM7QUFDL0csaUJBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLFFBQVEsQ0FBQztBQUN2QyxtQkFBTztBQUFBLFVBQ1Q7QUFDQSxjQUFJLEtBQUssU0FBU0EsT0FBTTtBQUN0QixpQkFBSyxLQUFLLEVBQUUsTUFBTSxTQUFTLE1BQU0sUUFBUUEsS0FBSSxnQ0FBZ0MsTUFBTSxPQUFPLENBQUM7QUFDM0YsaUJBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLFFBQVEsQ0FBQztBQUN2QyxtQkFBTztBQUFBLFVBQ1Q7QUFDQSxlQUFLLFVBQVVBO0FBQ2YsWUFBRSxXQUFXO0FBQ2IsWUFBRSxhQUFhLEtBQUssSUFBSSxHQUFHLEVBQUUsYUFBYSxFQUFFO0FBQzVDLGVBQUssa0JBQWtCO0FBQ3ZCLGVBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLFFBQVEsQ0FBQztBQUN2QyxlQUFLLEtBQUssRUFBRSxNQUFNLGdCQUFnQixJQUFJLElBQUksTUFBTSxhQUFhLE9BQU8sVUFBVSxDQUFDO0FBQy9FLGlCQUFPO0FBQUEsUUFDVDtBQUFBLE1BQ0Y7QUFFQSxVQUFJLFNBQVMsUUFBUTtBQUVuQixtQkFBVyxLQUFLLEtBQUssUUFBUTtBQUMzQixnQkFBTSxNQUFNLEtBQUssVUFBVSxLQUFLLElBQUksS0FBSyxVQUFVLFNBQVMsR0FBRyxLQUFLLE1BQU0sRUFBRSxTQUFTLENBQUMsQ0FBQztBQUN2RixjQUFJLE9BQU8sS0FBSyxJQUFJLElBQUksS0FBSyxFQUFFLEtBQUssS0FBSyxLQUFLLElBQUksSUFBSSxLQUFLLEVBQUUsS0FBSyxLQUFLLENBQUMsRUFBRSxTQUFTO0FBQ2pGLGNBQUUsVUFBVTtBQUNaLGlCQUFLLEtBQUssRUFBRSxNQUFNLE9BQU8sS0FBSyxPQUFPLENBQUM7QUFDdEMsaUJBQUssS0FBSyxFQUFFLE1BQU0sZ0JBQWdCLElBQUksSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJLE1BQU0saUJBQWlCLE9BQU8sVUFBVSxDQUFDO0FBQ25HLGlCQUFLLEtBQUssRUFBRSxNQUFNLFNBQVMsTUFBTSxzRUFBc0UsTUFBTSxPQUFPLENBQUM7QUFDckgsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUdBLFlBQUksQ0FBQyxFQUFFLFdBQVcsRUFBRSxhQUFhLFVBQVUsQ0FBQyxFQUFFLFNBQVM7QUFDckQsZ0JBQU0sWUFBWTtBQUNsQixjQUFJLEtBQUssU0FBUyxXQUFXO0FBQzNCLGlCQUFLLEtBQUssRUFBRSxNQUFNLFNBQVMsTUFBTSxRQUFRLFNBQVMsNENBQTRDLE1BQU0sT0FBTyxDQUFDO0FBQzVHLGlCQUFLLEtBQUssRUFBRSxNQUFNLE9BQU8sS0FBSyxRQUFRLENBQUM7QUFDdkMsbUJBQU87QUFBQSxVQUNUO0FBQ0EsZUFBSyxVQUFVO0FBQ2YsWUFBRSxVQUFVO0FBQ1osZUFBSyxrQkFBa0I7QUFDdkIsZUFBSyxLQUFLLEVBQUUsTUFBTSxPQUFPLEtBQUssT0FBTyxDQUFDO0FBQ3RDLGVBQUssS0FBSyxFQUFFLE1BQU0sZ0JBQWdCLElBQUksSUFBSSxNQUFNLGdCQUFnQixPQUFPLFVBQVUsQ0FBQztBQUNsRixpQkFBTztBQUFBLFFBQ1Q7QUFHQSxjQUFNLFNBQVMsS0FBSyxxQkFBcUI7QUFDekMsWUFBSSxXQUFXLEdBQUc7QUFDaEIsZUFBSyxLQUFLLEVBQUUsTUFBTSxTQUFTLE1BQU0seUVBQXlFLE1BQU0sT0FBTyxDQUFDO0FBQ3hILGVBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLEtBQUssQ0FBQztBQUNwQyxpQkFBTztBQUFBLFFBQ1Q7QUFDQSxZQUFJLEtBQUssU0FBUyxRQUFRO0FBQ3hCLGVBQUssS0FBSyxFQUFFLE1BQU0sU0FBUyxNQUFNLFFBQVEsTUFBTSw0Q0FBNEMsS0FBSyxhQUFhLENBQUMsS0FBSyxNQUFNLE9BQU8sQ0FBQztBQUNqSSxlQUFLLEtBQUssRUFBRSxNQUFNLE9BQU8sS0FBSyxRQUFRLENBQUM7QUFDdkMsaUJBQU87QUFBQSxRQUNUO0FBQ0EsYUFBSyxVQUFVO0FBQ2YsYUFBSztBQUNMLGFBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLE9BQU8sQ0FBQztBQUN0QyxhQUFLLEtBQUssRUFBRSxNQUFNLGdCQUFnQixJQUFJLElBQUksTUFBTSxnQkFBZ0IsS0FBSyxVQUFVLEtBQUssT0FBTyxVQUFVLENBQUM7QUFDdEcsYUFBSyxLQUFLO0FBQUEsVUFDUixNQUFNO0FBQUEsVUFDTixNQUFNLCtDQUErQyxLQUFLLFVBQVU7QUFBQSxVQUNwRSxNQUFNO0FBQUEsUUFDUixDQUFDO0FBQ0QsZUFBTztBQUFBLE1BQ1Q7QUFHQSxVQUFJLEVBQUUsU0FBUztBQUNiLGFBQUssS0FBSyxFQUFFLE1BQU0sU0FBUyxNQUFNLDZEQUE2RCxNQUFNLE9BQU8sQ0FBQztBQUM1RyxhQUFLLEtBQUssRUFBRSxNQUFNLE9BQU8sS0FBSyxRQUFRLENBQUM7QUFDdkMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLEVBQUUsYUFBYSxRQUFRO0FBQ3pCLGFBQUssS0FBSyxFQUFFLE1BQU0sU0FBUyxNQUFNLHVDQUF1QyxNQUFNLE9BQU8sQ0FBQztBQUN0RixhQUFLLEtBQUssRUFBRSxNQUFNLE9BQU8sS0FBSyxRQUFRLENBQUM7QUFDdkMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxZQUFNLE9BQU8sV0FBVyxJQUFJO0FBQzVCLFVBQUksS0FBSyxTQUFTLE1BQU07QUFDdEIsYUFBSyxLQUFLLEVBQUUsTUFBTSxTQUFTLE1BQU0sMkJBQTJCLElBQUksZUFBUSxNQUFNLE9BQU8sQ0FBQztBQUN0RixhQUFLLEtBQUssRUFBRSxNQUFNLE9BQU8sS0FBSyxRQUFRLENBQUM7QUFDdkMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxXQUFLLFVBQVU7QUFDZixRQUFFLFdBQVc7QUFDYixRQUFFLFVBQVU7QUFFWixXQUFLLGtCQUFrQjtBQUV2QixVQUFJLFNBQVMsV0FBVyxTQUFTLFFBQVE7QUFDdkMsYUFBSyxLQUFLLEVBQUUsTUFBTSxPQUFPLEtBQUssUUFBUSxDQUFDO0FBQUEsTUFDekMsT0FBTztBQUNMLGFBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLFFBQVEsQ0FBQztBQUFBLE1BQ3pDO0FBRUEsVUFBSSxTQUFTLGFBQWEsRUFBRSxZQUFZLEdBQUc7QUFDekMsYUFBSyxLQUFLO0FBQUEsVUFDUixNQUFNO0FBQUEsVUFDTixNQUFNO0FBQUEsVUFDTixNQUFNO0FBQUEsUUFDUixDQUFDO0FBQUEsTUFDSCxXQUFXLFNBQVMsV0FBVyxDQUFDLEVBQUUsV0FBVztBQUMzQyxhQUFLLEtBQUs7QUFBQSxVQUNSLE1BQU07QUFBQSxVQUNOLE1BQU07QUFBQSxVQUNOLE1BQU07QUFBQSxRQUNSLENBQUM7QUFBQSxNQUNIO0FBRUEsV0FBSyxLQUFLLEVBQUUsTUFBTSxnQkFBZ0IsSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLGFBQU0sT0FBTyxVQUFVLENBQUM7QUFDaEYsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVPLGFBQW1CO0FBQ3hCLFVBQUksS0FBSyxPQUFPLFVBQVUsRUFBRztBQUM3QixZQUFNLFlBQVksS0FBSyxLQUFLLGVBQWUsSUFBSSxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksQ0FBQztBQUMzRSxXQUFLLE9BQU8sS0FBSztBQUFBLFFBQ2YsSUFBSSxLQUFLO0FBQUEsUUFDVCxXQUFXO0FBQUEsUUFDWCxPQUFPO0FBQUEsUUFDUCxXQUFXLEtBQUssS0FBSyxlQUFlO0FBQUEsUUFDcEMsVUFBVTtBQUFBLFFBQ1YsU0FBUztBQUFBLFFBQ1QsVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFO0FBQUEsUUFDckIsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFO0FBQUEsTUFDdkIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVPLG9CQUEwQjtBQUMvQixXQUFLLFNBQVM7QUFDZCxXQUFLLGNBQWM7QUFDbkIsV0FBSyxLQUFLO0FBQUEsUUFDUixNQUFNO0FBQUEsUUFDTixNQUFNLGlCQUFpQixLQUFLLFlBQVk7QUFBQSxRQUN4QyxNQUFNO0FBQUEsTUFDUixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRU8sS0FBSyxJQUFrQjtBQUU1QixVQUFJLEtBQUssV0FBVyxTQUFTO0FBQzNCLGFBQUssYUFBYSxJQUFJLElBQUk7QUFDMUI7QUFBQSxNQUNGO0FBRUEsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLE9BQVE7QUFFOUMsV0FBSyxxQkFBcUIsS0FBSyxJQUFJLEdBQUcsS0FBSyxxQkFBcUIsRUFBRTtBQUdsRSxXQUFLLGVBQWU7QUFDcEIsVUFBSSxLQUFLLGVBQWUsR0FBRztBQUN6QixZQUFJLEtBQUssV0FBVyxPQUFPO0FBQ3pCLGVBQUssU0FBUztBQUNkLGVBQUssY0FBYztBQUNuQixlQUFLLEtBQUs7QUFBQSxZQUNSLE1BQU07QUFBQSxZQUNOLE1BQU0saUJBQWlCLEtBQUssWUFBWTtBQUFBLFlBQ3hDLE1BQU07QUFBQSxVQUNSLENBQUM7QUFBQSxRQUNILE9BQU87QUFDTCxlQUFLLFNBQVM7QUFDZCxlQUFLO0FBQ0wsZUFBSyxjQUFjO0FBQ25CLGdCQUFNLGFBQWEsS0FBSyxLQUFLLGVBQWU7QUFDNUMsZUFBSyxVQUFVO0FBQ2YsZUFBSyxLQUFLO0FBQUEsWUFDUixNQUFNO0FBQUEsWUFDTixNQUFNLG9DQUFvQyxLQUFLLFlBQVksTUFBTSxVQUFVO0FBQUEsWUFDM0UsTUFBTTtBQUFBLFVBQ1IsQ0FBQztBQUNELGVBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLFFBQVEsQ0FBQztBQUFBLFFBQ3pDO0FBQUEsTUFDRjtBQUdBLFVBQUksZ0JBQWdCO0FBQ3BCLFVBQUksZ0JBQWdCO0FBQ3BCLFVBQUksY0FBYztBQUNsQixVQUFJLGdCQUFnQjtBQUNwQixVQUFJLGNBQWM7QUFFbEIsWUFBTSxZQUFZLEtBQUssV0FBVztBQUVsQyxlQUFTLEtBQUssR0FBRyxLQUFLLFdBQVcsTUFBTTtBQUNyQyxpQkFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsZ0JBQU0sSUFBSSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUU7QUFFMUIsY0FBSSxFQUFFLFNBQVM7QUFDYixrQkFBTSxjQUFjLEVBQUUsUUFBUTtBQUM5QixrQkFBTSxXQUFXLFlBQVksTUFBTTtBQUVuQyxrQkFBTSxhQUFjLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxJQUFLLE9BQU87QUFDekQsY0FBRSxPQUFPLEtBQUssSUFBSSxLQUFLLEVBQUUsT0FBTyxXQUFXLFlBQVksRUFBRTtBQUN6RCxnQkFBSSxDQUFDLGVBQWUsRUFBRSxRQUFRLEdBQUksZUFBYztBQUNoRDtBQUFBLFVBQ0Y7QUFFQSxjQUFJLEVBQUUsYUFBYSxhQUFhLEVBQUUsYUFBYSxHQUFHO0FBQ2hEO0FBQUEsVUFDRjtBQUdBLGdCQUFNLGlCQUNKLEVBQUUsWUFBWSxLQUNkLEVBQUUsYUFBYSxVQUNmLEtBQUssb0JBQW9CLElBQUksSUFBSSxNQUFNO0FBRXpDLGNBQUksV0FBVztBQUNiLGdCQUFJLEVBQUUsV0FBVztBQUNmLGdCQUFFLGFBQWEsS0FBSyxJQUFJLEdBQUcsRUFBRSxhQUFhLEtBQUssRUFBRTtBQUFBLFlBQ25ELFdBQVcsRUFBRSxhQUFhLGVBQWU7QUFDdkMsb0JBQU0sYUFBYSxFQUFFLGNBQWMsSUFBSyxpQkFBaUIsTUFBTSxPQUFRO0FBQ3ZFLGdCQUFFLGFBQWEsS0FBSyxJQUFJLEtBQUssRUFBRSxhQUFhLEtBQUssYUFBYSxFQUFFO0FBQUEsWUFDbEUsV0FBVyxFQUFFLGNBQWMsS0FBSyxDQUFDLGtCQUFrQixFQUFFLGFBQWEsUUFBUTtBQUN4RSxnQkFBRSxhQUFhLEtBQUssSUFBSSxLQUFLLEVBQUUsYUFBYSxJQUFJLEVBQUU7QUFBQSxZQUNwRCxPQUFPO0FBQ0wsZ0JBQUUsYUFBYSxLQUFLLElBQUksR0FBRyxFQUFFLGFBQWEsSUFBSSxFQUFFO0FBQUEsWUFDbEQ7QUFBQSxVQUNGLE9BQU87QUFFTCxnQkFBSSxFQUFFLFdBQVc7QUFDZixnQkFBRSxhQUFhLEtBQUssSUFBSSxHQUFHLEVBQUUsYUFBYSxLQUFLLEVBQUU7QUFBQSxZQUNuRCxXQUFXLEVBQUUsYUFBYSxlQUFlO0FBQ3ZDLGdCQUFFLGFBQWEsS0FBSyxJQUFJLElBQUksRUFBRSxhQUFhLE1BQU0sRUFBRTtBQUFBLFlBQ3JELE9BQU87QUFDTCxnQkFBRSxhQUFhLEtBQUssSUFBSSxHQUFHLEVBQUUsYUFBYSxLQUFLLEVBQUU7QUFBQSxZQUNuRDtBQUFBLFVBQ0Y7QUFFQSxjQUFJLEVBQUUsY0FBYyxJQUFJO0FBQ3RCO0FBQUEsVUFDRjtBQUVBLGNBQUksRUFBRSxhQUFhLGVBQWU7QUFDaEM7QUFDQSxnQkFBSSxFQUFFLFlBQVksRUFBRSxhQUFhLEVBQUUsYUFBYSxJQUFJO0FBQ2xEO0FBQUEsWUFDRjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUVBLFVBQUksYUFBYTtBQUNmLGFBQUssa0JBQWtCO0FBQUEsTUFDekI7QUFHQSxZQUFNLGFBQWEsS0FBSyxJQUFJLE1BQU0sSUFBSSxnQkFBZ0IsSUFBSTtBQUMxRCxVQUFJLGdCQUFnQixHQUFHO0FBQ3JCLGFBQUssU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLFNBQVMsZ0JBQWdCLE9BQU8sYUFBYSxFQUFFO0FBQzlFLFlBQUksS0FBSyxzQkFBc0IsS0FBSyxXQUFXO0FBQzdDLGVBQUsscUJBQXFCO0FBQzFCLGVBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxLQUFLLFFBQVEsQ0FBQztBQUN2QyxlQUFLLEtBQUs7QUFBQSxZQUNSLE1BQU07QUFBQSxZQUNOLE1BQU0sR0FBRyxhQUFhO0FBQUEsWUFDdEIsTUFBTTtBQUFBLFVBQ1IsQ0FBQztBQUFBLFFBQ0g7QUFBQSxNQUNGLFdBQVcsZ0JBQWdCLEdBQUc7QUFDNUIsYUFBSyxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssVUFBVSxNQUFNLGdCQUFnQixRQUFRLEVBQUU7QUFBQSxNQUM3RTtBQUdBLFdBQUssZUFBZTtBQUNwQixVQUFJLEtBQUssZUFBZSxHQUFHO0FBQ3pCLGFBQUssZUFBZTtBQUNwQixjQUFNLGNBQWMsSUFBSSxnQkFBZ0IsS0FBSyxjQUFjLGlCQUFpQjtBQUM1RSxhQUFLLFVBQVU7QUFBQSxNQUNqQjtBQUdBLFdBQUssbUJBQW1CO0FBQ3hCLFVBQUksS0FBSyxtQkFBbUIsR0FBRztBQUM3QixhQUFLLGtCQUFrQixZQUFZLEtBQUs7QUFDeEMsYUFBSyxXQUFXO0FBQUEsTUFDbEI7QUFDQSxXQUFLLGFBQWEsSUFBSSxLQUFLO0FBRzNCLFVBQUksS0FBSyxVQUFVLEdBQUc7QUFDcEIsYUFBSyxTQUFTO0FBQ2QsYUFBSyxTQUFTO0FBQ2QsYUFBSyxLQUFLLEVBQUUsTUFBTSxPQUFPLFNBQVMsV0FBVyxDQUFDO0FBQUEsTUFDaEQsV0FBVyxDQUFDLEtBQUssV0FBVyxLQUFLLFNBQVMsbUJBQW1CO0FBQzNELGFBQUssU0FBUztBQUNkLGFBQUssS0FBSyxFQUFFLE1BQU0sT0FBTyxTQUFTLFVBQVUsQ0FBQztBQUFBLE1BQy9DO0FBQUEsSUFDRjtBQUFBLElBRVEsb0JBQW9CLElBQVksSUFBWSxNQUE2QjtBQUMvRSxZQUFNLE9BQU87QUFBQSxRQUNYLENBQUMsR0FBRyxDQUFDO0FBQUEsUUFDTCxDQUFDLElBQUksQ0FBQztBQUFBLFFBQ04sQ0FBQyxHQUFHLENBQUM7QUFBQSxRQUNMLENBQUMsR0FBRyxFQUFFO0FBQUEsTUFDUjtBQUNBLGlCQUFXLENBQUMsSUFBSSxFQUFFLEtBQUssTUFBTTtBQUMzQixjQUFNLElBQUksS0FBSyxRQUFRLEtBQUssSUFBSSxLQUFLLEVBQUU7QUFDdkMsWUFBSSxLQUFLLEVBQUUsYUFBYSxLQUFNLFFBQU87QUFBQSxNQUN2QztBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFUSxhQUFhLElBQVksYUFBNEI7QUFDM0QsWUFBTSxTQUFTLEtBQUssVUFBVSxTQUFTO0FBQ3ZDLFlBQU0sWUFBMEIsQ0FBQztBQUVqQyxpQkFBVyxLQUFLLEtBQUssUUFBUTtBQUMzQixjQUFNLE1BQU0sS0FBSyxJQUFJLFFBQVEsS0FBSyxNQUFNLEVBQUUsU0FBUyxDQUFDO0FBQ3BELGNBQU0sT0FBTyxLQUFLLFFBQVEsS0FBSyxVQUFVLEdBQUcsRUFBRSxJQUFJLEtBQUssVUFBVSxHQUFHLEVBQUUsRUFBRTtBQUN4RSxjQUFNLE9BQU8sT0FBTyxLQUFLLE9BQU87QUFHaEMsWUFBSSxZQUFZO0FBQ2hCLFlBQUksQ0FBQyxhQUFhO0FBQ2hCLGNBQUksUUFBUSxHQUFJLGFBQVk7QUFBQSxtQkFDbkIsUUFBUSxHQUFJLGFBQVk7QUFBQSxRQUNuQztBQUVBLFVBQUUsYUFBYSxFQUFFLFFBQVEsWUFBWTtBQUVyQyxZQUFJLEVBQUUsYUFBYSxRQUFRO0FBQ3pCLGNBQUksYUFBYTtBQUNmLGNBQUUsWUFBWTtBQUNkLHNCQUFVLEtBQUssQ0FBQztBQUFBLFVBQ2xCO0FBQ0E7QUFBQSxRQUNGO0FBR0EsY0FBTSxLQUFLLEtBQUssTUFBTSxFQUFFLFNBQVM7QUFDakMsY0FBTSxLQUFLLEtBQUssSUFBSSxRQUFRLEtBQUssQ0FBQztBQUNsQyxjQUFNLE9BQU8sRUFBRSxZQUFZO0FBQzNCLFVBQUUsSUFBSSxLQUFLLFVBQVUsRUFBRSxFQUFFLE1BQU0sS0FBSyxVQUFVLEVBQUUsRUFBRSxLQUFLLEtBQUssVUFBVSxFQUFFLEVBQUUsTUFBTTtBQUNoRixVQUFFLElBQUksS0FBSyxVQUFVLEVBQUUsRUFBRSxNQUFNLEtBQUssVUFBVSxFQUFFLEVBQUUsS0FBSyxLQUFLLFVBQVUsRUFBRSxFQUFFLE1BQU07QUFHaEYsWUFBSSxDQUFDLGVBQWUsQ0FBQyxFQUFFLFlBQVksRUFBRSxhQUFhLE1BQU07QUFDdEQsWUFBRSxXQUFXO0FBQ2IsZ0JBQU0sVUFBVSxLQUFLLGVBQWUsS0FBSyxFQUFFLFVBQVUsSUFBSTtBQUN6RCxnQkFBTSxlQUFlLElBQUksS0FBSyxjQUFjLFNBQVMsSUFBSTtBQUN6RCxnQkFBTSxpQkFBaUIsS0FBSyxrQkFBa0I7QUFFOUMsY0FBSSxXQUFXLEVBQUUsVUFBVTtBQUN6QixjQUFFLFlBQVk7QUFDZCxrQkFBTSxpQkFBaUIsS0FBSyxNQUFNLEVBQUUsWUFBWSxlQUFlLGNBQWM7QUFDN0Usa0JBQU0sWUFBWSxLQUFLLE1BQU0sS0FBSyxLQUFLLGFBQWEsRUFBRTtBQUN0RCxpQkFBSyxTQUFTO0FBQ2QsaUJBQUssVUFBVTtBQUNmLGlCQUFLLEtBQUssRUFBRSxNQUFNLE9BQU8sS0FBSyxRQUFRLENBQUM7QUFDdkMsaUJBQUssS0FBSztBQUFBLGNBQ1IsTUFBTTtBQUFBLGNBQ04sSUFBSSxLQUFLLE1BQU0sRUFBRSxDQUFDO0FBQUEsY0FDbEIsSUFBSSxLQUFLLE1BQU0sRUFBRSxDQUFDO0FBQUEsY0FDbEIsTUFBTSxJQUFJLGNBQWMsZ0JBQWEsU0FBUztBQUFBLGNBQzlDLE9BQU87QUFBQSxZQUNULENBQUM7QUFDRCxpQkFBSyxLQUFLO0FBQUEsY0FDUixNQUFNO0FBQUEsY0FDTixNQUFNLGlCQUFpQixPQUFPLE9BQU8sRUFBRSxRQUFRLGlDQUFpQyxjQUFjO0FBQUEsY0FDOUYsTUFBTTtBQUFBLFlBQ1IsQ0FBQztBQUFBLFVBQ0gsT0FBTztBQUNMLGtCQUFNLFVBQVUsS0FBSyxNQUFNLEVBQUUsWUFBWSxJQUFJO0FBQzdDLGlCQUFLLFNBQVM7QUFDZCxpQkFBSyxVQUFVO0FBQ2YsaUJBQUssS0FBSztBQUFBLGNBQ1IsTUFBTTtBQUFBLGNBQ04sSUFBSSxLQUFLLE1BQU0sRUFBRSxDQUFDO0FBQUEsY0FDbEIsSUFBSSxLQUFLLE1BQU0sRUFBRSxDQUFDO0FBQUEsY0FDbEIsTUFBTSxZQUFZLE9BQU87QUFBQSxjQUN6QixPQUFPO0FBQUEsWUFDVCxDQUFDO0FBQ0QsaUJBQUssS0FBSztBQUFBLGNBQ1IsTUFBTTtBQUFBLGNBQ04sTUFBTSxxQkFBcUIsT0FBTyxPQUFPLEVBQUUsUUFBUTtBQUFBLGNBQ25ELE1BQU07QUFBQSxZQUNSLENBQUM7QUFBQSxVQUNIO0FBQUEsUUFDRjtBQUVBLGtCQUFVLEtBQUssQ0FBQztBQUFBLE1BQ2xCO0FBRUEsV0FBSyxTQUFTO0FBQUEsSUFDaEI7QUFBQSxJQUVPLGNBQWMsTUFBNEI7QUFDL0MsVUFBSSxJQUFJO0FBQ1IsZUFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsaUJBQVMsS0FBSyxHQUFHLEtBQUssV0FBVyxNQUFNO0FBQ3JDLGNBQUksS0FBSyxLQUFLLEVBQUUsRUFBRSxFQUFFLEVBQUUsYUFBYSxLQUFNO0FBQUEsUUFDM0M7QUFBQSxNQUNGO0FBQ0EsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVPLGNBQTRCO0FBQ2pDLFVBQUksZ0JBQWdCO0FBQ3BCLFVBQUksY0FBYztBQUNsQixlQUFTLEtBQUssR0FBRyxLQUFLLFdBQVcsTUFBTTtBQUNyQyxpQkFBUyxLQUFLLEdBQUcsS0FBSyxXQUFXLE1BQU07QUFDckMsZ0JBQU0sSUFBSSxLQUFLLEtBQUssRUFBRSxFQUFFLEVBQUU7QUFDMUIsY0FBSSxFQUFFLGNBQWMsR0FBSTtBQUN4QixjQUFJLEVBQUUsV0FBVyxFQUFFLFFBQVEsR0FBSTtBQUFBLFFBQ2pDO0FBQUEsTUFDRjtBQUNBLGFBQU87QUFBQSxRQUNMLFFBQVEsS0FBSztBQUFBLFFBQ2IsT0FBTyxLQUFLO0FBQUEsUUFDWixPQUFPLEtBQUssS0FBSyxLQUFLLE1BQU07QUFBQSxRQUM1QixRQUFRLEtBQUssTUFBTSxLQUFLLE1BQU07QUFBQSxRQUM5QixRQUFRLEtBQUssTUFBTSxLQUFLLE1BQU07QUFBQSxRQUM5QixZQUFZLEtBQUs7QUFBQSxRQUNqQixjQUFjLEtBQUs7QUFBQSxRQUNuQixRQUFRLEtBQUs7QUFBQSxRQUNiLGFBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLEtBQUssV0FBVyxDQUFDO0FBQUEsUUFDcEQsWUFBWSxLQUFLO0FBQUEsUUFDakIsaUJBQWlCLEtBQUs7QUFBQSxRQUN0QjtBQUFBLFFBQ0E7QUFBQSxRQUNBLFdBQVcsS0FBSztBQUFBLFFBQ2hCLGNBQWMsS0FBSztBQUFBLFFBQ25CLFFBQVEsS0FBSztBQUFBLFFBQ2IsU0FBUyxLQUFLO0FBQUEsUUFDZCxRQUFRO0FBQUEsVUFDTixJQUFJLEtBQUssVUFBVTtBQUFBLFVBQ25CLElBQUksS0FBSyxVQUFVO0FBQUEsVUFDbkIsTUFBTSxLQUFLO0FBQUEsUUFDYjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FQMXhCQSxpQkFBZSxPQUFzQjtBQUNuQyxRQUFJLFNBQVMsU0FBUyxTQUFTLE1BQU0sT0FBTztBQUMxQyxVQUFJO0FBQ0YsY0FBTSxTQUFTLE1BQU07QUFBQSxNQUN2QixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxVQUFNLE1BQU0sSUFBSSxlQUFlO0FBQy9CLFVBQU0sUUFBUSxJQUFJLFdBQVc7QUFFN0IsUUFBSSxXQUE2QjtBQUVqQyxVQUFNLE1BQU0sSUFBSSxjQUFjO0FBQUEsTUFDNUIsU0FBUyxNQUFNO0FBQ2IsY0FBTSxlQUFlLEVBQUUsTUFBTSxNQUFNO0FBQUEsUUFBQyxDQUFDO0FBQ3JDLFlBQUksU0FBUztBQUNiLFlBQUksU0FBUyxNQUFNLFFBQVEsQ0FBQztBQUM1QixZQUFJLE9BQU8sSUFBSSxZQUFZLEdBQUcsSUFBSSxxQkFBcUIsQ0FBQztBQUN4RCxZQUFJO0FBQUEsVUFDRjtBQUFBLFVBQ0E7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsV0FBVyxNQUFNO0FBQ2YsY0FBTSxlQUFlLEVBQUUsTUFBTSxNQUFNO0FBQUEsUUFBQyxDQUFDO0FBQ3JDLFlBQUksTUFBTSxTQUFTO0FBQ25CLGtCQUFVLFlBQVk7QUFDdEIsa0JBQVUsZ0JBQWdCO0FBQzFCLFlBQUksT0FBTyxJQUFJLFlBQVksR0FBRyxJQUFJLHFCQUFxQixDQUFDO0FBQ3hELFlBQUksVUFBVSx1REFBdUQsTUFBTTtBQUFBLE1BQzdFO0FBQUEsTUFDQSxtQkFBbUIsTUFBTTtBQUN2QixZQUFJLFVBQVU7QUFDZCxZQUFJLFNBQVM7QUFDYixZQUFJLE9BQU8sSUFBSSxZQUFZLEdBQUcsSUFBSSxxQkFBcUIsQ0FBQztBQUN4RCxZQUFJLFVBQVUsMEVBQXFFLE1BQU07QUFBQSxNQUMzRjtBQUFBLE1BQ0EsY0FBYyxDQUFDLFNBQW1CO0FBQ2hDLFlBQUksZUFBZTtBQUNuQixjQUFNLFlBQVk7QUFDbEIsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLElBQUkscUJBQXFCLENBQUM7QUFDeEQsWUFBSSxTQUFTLE9BQU87QUFDbEIsY0FBSSxVQUFVLDJFQUEyRSxNQUFNO0FBQUEsUUFDakcsV0FBVyxTQUFTLFFBQVE7QUFDMUIsY0FBSSxVQUFVLHdGQUF3RixNQUFNO0FBQUEsUUFDOUc7QUFBQSxNQUNGO0FBQUEsTUFDQSxpQkFBaUIsTUFBTTtBQUNyQixZQUFJLFlBQVksQ0FBQyxJQUFJO0FBQ3JCLGNBQU0sWUFBWTtBQUNsQixZQUFJLE9BQU8sSUFBSSxZQUFZLEdBQUcsSUFBSSxxQkFBcUIsQ0FBQztBQUFBLE1BQzFEO0FBQUEsTUFDQSxlQUFlLE1BQU07QUFDbkIsWUFBSSxTQUFTLENBQUMsSUFBSTtBQUNsQixjQUFNLFlBQVk7QUFDbEIsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLElBQUkscUJBQXFCLENBQUM7QUFBQSxNQUMxRDtBQUFBLE1BQ0EsY0FBYyxNQUFNO0FBQ2xCLGNBQU0sUUFBUSxNQUFNLFdBQVc7QUFDL0IsWUFBSSxTQUFTLEtBQUs7QUFBQSxNQUNwQjtBQUFBLElBQ0YsQ0FBQztBQUVELFVBQU0sU0FBdUM7QUFBQSxNQUMzQyxNQUFNLGVBQUFDLFFBQU87QUFBQSxNQUNiLFFBQVE7QUFBQSxNQUNSLE9BQU8sT0FBTztBQUFBLE1BQ2QsUUFBUSxPQUFPO0FBQUEsTUFDZixpQkFBaUI7QUFBQSxNQUNqQixRQUFRO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFNBQVM7QUFBQSxJQUNuQjtBQUVBLFVBQU0sT0FBTyxJQUFJLGVBQUFBLFFBQU8sS0FBSyxNQUFNO0FBQ25DLFNBQUssU0FBUyxJQUFJLE9BQU8sR0FBRztBQUM1QixTQUFLLFNBQVMsSUFBSSxTQUFTLEtBQUs7QUFDaEMsU0FBSyxTQUFTLElBQUksT0FBTyxHQUFHO0FBRTVCLFNBQUssT0FBTyxLQUFLLFNBQVMsTUFBTTtBQUM5QixpQkFBVyxLQUFLLE1BQU0sU0FBUyxXQUFXO0FBQUEsSUFDNUMsQ0FBQztBQUdELFdBQU8saUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDakQsUUFBRSxlQUFlO0FBQUEsSUFDbkIsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxJQUFJLFlBQVk7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLFVBQVUsRUFBRSxDQUFDO0FBQ2pELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixjQUFJLFVBQVU7QUFDWixxQkFBUyxlQUFlLEVBQUU7QUFBQSxVQUM1QixPQUFPO0FBQ0wsZ0JBQUksS0FBSyxFQUFFO0FBQUEsVUFDYjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxTQUFTO0FBQ2IsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLElBQUkscUJBQXFCLENBQUM7QUFBQSxNQUMxRDtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksU0FBUztBQUNiLFlBQUksT0FBTyxJQUFJLFlBQVksR0FBRyxJQUFJLHFCQUFxQixDQUFDO0FBQUEsTUFDMUQ7QUFBQSxNQUNBLFlBQVk7QUFDVixZQUFJLFNBQVM7QUFDYixZQUFJLE9BQU8sSUFBSSxZQUFZLEdBQUcsSUFBSSxxQkFBcUIsQ0FBQztBQUFBLE1BQzFEO0FBQUEsTUFDQSxjQUFjO0FBQ1osWUFBSSxNQUFNLFNBQVM7QUFDbkIsa0JBQVUsWUFBWTtBQUN0QixZQUFJLE9BQU8sSUFBSSxZQUFZLEdBQUcsSUFBSSxxQkFBcUIsQ0FBQztBQUFBLE1BQzFEO0FBQUEsTUFDQSxXQUFXLE1BQWdCO0FBQ3pCLFlBQUksZUFBZTtBQUNuQixZQUFJLE9BQU8sSUFBSSxZQUFZLEdBQUcsSUFBSSxxQkFBcUIsQ0FBQztBQUFBLE1BQzFEO0FBQUEsTUFDQSxnQkFBZ0I7QUFDZCxZQUFJLFlBQVksQ0FBQyxJQUFJO0FBQ3JCLFlBQUksT0FBTyxJQUFJLFlBQVksR0FBRyxJQUFJLHFCQUFxQixDQUFDO0FBQUEsTUFDMUQ7QUFBQSxNQUNBLFFBQVEsSUFBWSxJQUFZO0FBQzlCLGNBQU0sS0FBSyxJQUFJLFVBQVUsSUFBSSxFQUFFO0FBQy9CLGtCQUFVLFlBQVk7QUFDdEIsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLElBQUkscUJBQXFCLENBQUM7QUFDeEQsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLGlCQUFpQjtBQUNmLFlBQUksa0JBQWtCO0FBQ3RCLGtCQUFVLFlBQVk7QUFDdEIsWUFBSSxPQUFPLElBQUksWUFBWSxHQUFHLElBQUkscUJBQXFCLENBQUM7QUFBQSxNQUMxRDtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiY29zdCIsICJQaGFzZXIiXQp9Cg==
