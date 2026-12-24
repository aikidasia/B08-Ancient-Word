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

  // ../tmp/pf-build-phaser-shim-pphmHo/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-pphmHo/phaser-global-shim.cjs"(exports, module) {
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
  var TRACKS = {
    bgm: "assets/audio/angkor_bgm.mp3",
    place: "assets/audio/sfx_place.wav",
    canal: "assets/audio/sfx_canal.wav",
    sluice: "assets/audio/sfx_sluice.wav",
    dredge: "assets/audio/sfx_dredge.wav",
    demolish: "assets/audio/sfx_demolish.wav",
    harvest: "assets/audio/sfx_harvest.wav",
    offering: "assets/audio/sfx_offering.wav",
    festival: "assets/audio/sfx_festival.wav",
    flood: "assets/audio/sfx_flood.wav",
    click: "assets/audio/sfx_click.wav"
  };
  var AngkorAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.68,
        muteStorageKey: "angkor_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async unlockAndStart() {
      this.mgr.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.mgr.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, volume = 0.72, jitter = 0.06) {
      if (!this.loaded) return;
      this.mgr.playSfx(key, { volume, jitter });
    }
    toggleMute() {
      return this.mgr.toggleMute();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/constants.ts
  var GRID_COLS = 14;
  var GRID_ROWS = 10;
  var YEAR_DURATION_SEC = 60;
  var MONSOON_END = 0.4;
  var EARLY_DRY_END = 0.7;
  var SEASON_INFO = {
    monsoon: {
      name: "Wet Monsoon",
      inflowPerSource: 44,
      evaporation: 0.4,
      siltRate: 2.2,
      tintHex: 2113612
    },
    early_dry: {
      name: "Early Dry",
      inflowPerSource: 16,
      evaporation: 1.4,
      siltRate: 0.7,
      tintHex: 16770208
    },
    late_dry: {
      name: "Late Dry",
      inflowPerSource: 5,
      evaporation: 2.5,
      siltRate: 0.35,
      tintHex: 16758892
    }
  };
  var TOOL_COSTS = {
    canal: 10,
    baray: 35,
    sluice: 20,
    dredge: 0,
    demolish: 0
  };
  var TILE_CAPACITIES = {
    meadow: 0,
    jungle: 0,
    river_source: 140,
    canal: 100,
    baray: 520,
    sluice: 100,
    temple: 120,
    paddy: 0
  };
  var TOOL_HINTS = {
    canal: "Click or drag to carve sandstone canals (10 Stone). Connect south edge for a spillway.",
    baray: "Place Baray Reservoirs (35 Stone) to store 5\xD7 monsoon water for the dry season.",
    sluice: "Place Sluice Gates (20 Stone). Click any Sluice Gate to toggle Open / Closed.",
    dredge: "Click or drag over muddy silted canals & gates to clear silt and prevent floods.",
    demolish: "Click player-built canals, barays, or sluices to reclaim 50% Stone."
  };
  var OFFERING_WATER_COST = 120;
  var OFFERING_COOLDOWN_SEC = 10;
  var FESTIVAL_WATER_REQ = 250;
  var FESTIVAL_MORALE_REQ = 65;
  var FESTIVAL_COOLDOWN_SEC = 28;
  var FESTIVAL_DURATION_SEC = 12;
  var HARVEST_GOAL_PER_YEAR = 3;
  var TRIUMPH_POP_GOAL = 900;
  var INITIAL_MAP = [
    "JJJRJJJJJJRJJJ",
    "J..C......C..J",
    "...C.PP..PC...",
    "..PC.PP...CP..",
    "..PBC.T...CP..",
    "...S..C...S...",
    "..T...C...PT..",
    "..PP..PP..PP..",
    "....PP..PP....",
    ".............."
  ];
  function charToTileType(ch) {
    switch (ch) {
      case "R":
        return "river_source";
      case "J":
        return "jungle";
      case "T":
        return "temple";
      case "P":
        return "paddy";
      case "C":
        return "canal";
      case "B":
        return "baray";
      case "S":
        return "sluice";
      default:
        return "meadow";
    }
  }

  // src/hud.ts
  var SAVE_KEY = "angkor_records_v1";
  var DEFAULT_RECORD = {
    schemaVersion: 1,
    bestPopulation: 180,
    bestHarvests: 0,
    bestYear: 1
  };
  var HudController = class {
    sim;
    audio;
    onStartCb;
    onRestartCb;
    hudRoot = document.getElementById("hud-root");
    titleOverlay = document.getElementById("title-overlay");
    helpOverlay = document.getElementById("help-overlay");
    endOverlay = document.getElementById("end-overlay");
    statHarvests = document.getElementById("stat-harvests");
    statPop = document.getElementById("stat-pop");
    statWater = document.getElementById("stat-water");
    statMorale = document.getElementById("stat-morale");
    statStone = document.getElementById("stat-stone");
    seasonName = document.getElementById("season-name");
    yearLabel = document.getElementById("year-label");
    seasonFill = document.getElementById("season-fill");
    btnPause = document.getElementById("btn-pause");
    btnSpeed = document.getElementById("btn-speed");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnRestart = document.getElementById("btn-restart");
    btnOffering = document.getElementById("btn-offering");
    btnFestival = document.getElementById("btn-festival");
    hintPill = document.getElementById("hint-pill");
    eventBanner = document.getElementById("event-banner");
    titleBest = document.getElementById("title-best");
    btnStart = document.getElementById("btn-start");
    btnHelpClose = document.getElementById("btn-help-close");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endStats = document.getElementById("end-stats");
    btnContinue = document.getElementById("btn-continue");
    btnEndRestart = document.getElementById("btn-end-restart");
    toolButtons = [];
    bannerTimeout = null;
    record = { ...DEFAULT_RECORD };
    unsubscribeAutoSave = null;
    constructor(sim, audio, onStart, onRestart) {
      this.sim = sim;
      this.audio = audio;
      this.onStartCb = onStart;
      this.onRestartCb = onRestart;
      this.toolButtons = Array.from(
        document.querySelectorAll("#build-toolbar .tool-btn")
      );
      this.bindEvents();
      this.initStorage();
    }
    async initStorage() {
      try {
        const loaded = await loadState(SAVE_KEY, DEFAULT_RECORD);
        if (loaded && typeof loaded === "object") {
          this.record = {
            schemaVersion: 1,
            bestPopulation: Number.isFinite(loaded.bestPopulation) ? loaded.bestPopulation : 180,
            bestHarvests: Number.isFinite(loaded.bestHarvests) ? loaded.bestHarvests : 0,
            bestYear: Number.isFinite(loaded.bestYear) ? loaded.bestYear : 1
          };
        }
        this.renderBestRecord();
        this.unsubscribeAutoSave = registerAutoSave(
          () => ({ [SAVE_KEY]: this.buildCurrentRecord() }),
          { intervalMs: 12e3 }
        );
      } catch {
      }
    }
    buildCurrentRecord() {
      const snap = this.sim.getSnapshot();
      this.record.bestPopulation = Math.max(this.record.bestPopulation, snap.population);
      this.record.bestHarvests = Math.max(this.record.bestHarvests, snap.totalHarvests);
      this.record.bestYear = Math.max(this.record.bestYear, snap.year);
      return { ...this.record };
    }
    persistRecord() {
      const rec = this.buildCurrentRecord();
      saveState(SAVE_KEY, rec).catch(() => {
      });
      this.renderBestRecord();
    }
    renderBestRecord() {
      if (this.record.bestHarvests > 0 || this.record.bestPopulation > 180) {
        this.titleBest.textContent = `Royal Record: ${this.record.bestPopulation} Population \xB7 ${this.record.bestHarvests} Harvests \xB7 Year ${this.record.bestYear}`;
      } else {
        this.titleBest.textContent = "";
      }
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.playSfx("click", 0.65);
        this.onStartCb();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.sim.paused = !this.sim.paused;
        this.audio.playSfx("click", 0.55);
        this.sync(this.sim.getSnapshot());
      });
      this.btnSpeed.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.sim.speed = this.sim.speed === 1 ? 2 : 1;
        this.audio.playSfx("click", 0.55);
        this.sync(this.sim.getSnapshot());
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.toggleMute();
        this.sync(this.sim.getSnapshot());
      });
      this.btnHelp.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.playSfx("click", 0.55);
        this.helpOverlay.classList.remove("hud-hidden");
      });
      this.btnHelpClose.addEventListener("click", () => {
        this.audio.playSfx("click", 0.55);
        this.helpOverlay.classList.add("hud-hidden");
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.unlockAndStart();
        this.audio.playSfx("click", 0.65);
        this.onRestartCb();
      });
      this.btnContinue.addEventListener("click", () => {
        this.audio.playSfx("click", 0.6);
        this.endOverlay.classList.add("hud-hidden");
        this.sim.paused = false;
      });
      this.btnEndRestart.addEventListener("click", () => {
        this.audio.playSfx("click", 0.65);
        this.endOverlay.classList.add("hud-hidden");
        this.onRestartCb();
      });
      for (const btn of this.toolButtons) {
        btn.addEventListener("click", () => {
          this.audio.unlockAndStart();
          const tool = btn.dataset.tool;
          if (tool) {
            this.selectTool(tool);
            this.audio.playSfx("click", 0.55);
          }
        });
      }
      this.btnOffering.addEventListener("click", () => {
        this.audio.unlockAndStart();
        if (this.sim.triggerOffering()) {
          this.audio.playSfx("offering", 0.85, 0.02);
          this.sync(this.sim.getSnapshot());
        }
      });
      this.btnFestival.addEventListener("click", () => {
        this.audio.unlockAndStart();
        if (this.sim.triggerFestival()) {
          this.audio.playSfx("festival", 0.9, 0.02);
          this.sync(this.sim.getSnapshot());
        }
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") return;
        if (e.key === "1") this.selectTool("canal");
        else if (e.key === "2") this.selectTool("baray");
        else if (e.key === "3") this.selectTool("sluice");
        else if (e.key === "4") this.selectTool("dredge");
        else if (e.key === "5") this.selectTool("demolish");
        else if (e.key === "q" || e.key === "Q") {
          if (this.sim.triggerOffering()) this.audio.playSfx("offering", 0.85, 0.02);
        } else if (e.key === "e" || e.key === "E") {
          if (this.sim.triggerFestival()) this.audio.playSfx("festival", 0.9, 0.02);
        } else if (e.key === " ") {
          e.preventDefault();
          this.sim.paused = !this.sim.paused;
          this.sync(this.sim.getSnapshot());
        } else if (e.key === "Escape") {
          this.helpOverlay.classList.add("hud-hidden");
        }
      });
    }
    selectTool(tool) {
      this.sim.selectedTool = tool;
      for (const btn of this.toolButtons) {
        btn.classList.toggle("selected", btn.dataset.tool === tool);
      }
      this.hintPill.textContent = TOOL_HINTS[tool];
    }
    showBanner(message, severity = "info") {
      this.eventBanner.textContent = message;
      this.eventBanner.classList.remove("alert", "celebrate");
      if (severity === "alert") this.eventBanner.classList.add("alert");
      if (severity === "celebrate") this.eventBanner.classList.add("celebrate");
      this.eventBanner.classList.add("visible");
      if (this.bannerTimeout !== null) {
        window.clearTimeout(this.bannerTimeout);
      }
      this.bannerTimeout = window.setTimeout(() => {
        this.eventBanner.classList.remove("visible");
      }, 4400);
    }
    showEndModal(mode, snap) {
      this.persistRecord();
      if (mode === "triumph") {
        this.endTitle.textContent = "Royal Triumph of Angkor!";
        this.endDesc.textContent = "Your baray reservoirs and sluiceways have conquered both monsoon floods and dry-season drought, uniting the Khmer Empire in golden abundance.";
        this.btnContinue.classList.remove("hud-hidden");
        this.sim.paused = true;
      } else {
        this.endTitle.textContent = "The Sluices Run Dry";
        this.endDesc.textContent = "Citizen morale fell to zero. Capture more wet-season monsoon water in Baray reservoirs, clear heavy silt, and keep the Temple moats flowing.";
        this.btnContinue.classList.add("hud-hidden");
      }
      this.endStats.textContent = `Year ${snap.year} \xB7 Population ${snap.population} \xB7 Total Harvests ${snap.totalHarvests} \xB7 Score ${snap.score}`;
      this.endOverlay.classList.remove("hud-hidden");
    }
    sync(snap) {
      const isTitle = snap.screen === "title";
      this.titleOverlay.classList.toggle("hud-hidden", !isTitle);
      this.hudRoot.classList.toggle("hud-hidden", isTitle);
      if (isTitle) return;
      this.statHarvests.textContent = `${snap.harvestsThisYear} / ${HARVEST_GOAL_PER_YEAR}`;
      this.statHarvests.className = snap.harvestsThisYear >= HARVEST_GOAL_PER_YEAR ? "stat-value emerald" : "stat-value gold";
      this.statPop.textContent = `${snap.population}`;
      this.statWater.textContent = `${snap.waterReserves}`;
      this.statMorale.textContent = `${snap.morale}%`;
      this.statMorale.className = snap.morale <= 30 ? "stat-value danger" : snap.morale >= 65 ? "stat-value emerald" : "stat-value gold";
      this.statStone.textContent = `${snap.stone}`;
      this.seasonName.textContent = snap.seasonName;
      this.yearLabel.textContent = `Year ${snap.year}`;
      this.seasonFill.style.width = `${Math.round(snap.yearProgress * 100)}%`;
      this.btnPause.textContent = snap.paused ? "\u25B6" : "II";
      this.btnPause.classList.toggle("active", snap.paused);
      this.btnSpeed.textContent = `${snap.speed}x`;
      this.btnSpeed.classList.toggle("active", snap.speed === 2);
      this.btnMute.textContent = this.audio.isMuted() ? "MUTE" : "SFX";
      this.btnMute.classList.toggle("active", this.audio.isMuted());
      const canOffer = snap.waterReserves >= OFFERING_WATER_COST && snap.offeringCooldown <= 0;
      this.btnOffering.disabled = !canOffer;
      this.btnOffering.classList.toggle("ready", canOffer);
      const offerSub = this.btnOffering.querySelector(".tool-cost");
      if (offerSub) {
        offerSub.textContent = snap.offeringCooldown > 0 ? `${snap.offeringCooldown}s` : `${OFFERING_WATER_COST} Water`;
      }
      const canFest = snap.waterReserves >= FESTIVAL_WATER_REQ && snap.morale >= FESTIVAL_MORALE_REQ && snap.festivalCooldown <= 0;
      this.btnFestival.disabled = !canFest;
      this.btnFestival.classList.toggle("ready", canFest);
      const festSub = this.btnFestival.querySelector(".tool-cost");
      if (festSub) {
        festSub.textContent = snap.festivalActive ? "Racing!" : snap.festivalCooldown > 0 ? `${snap.festivalCooldown}s` : `${FESTIVAL_WATER_REQ}W \xB7 ${FESTIVAL_MORALE_REQ}%M`;
      }
      for (const btn of this.toolButtons) {
        btn.classList.toggle("selected", btn.dataset.tool === snap.selectedTool);
      }
    }
    dispose() {
      this.unsubscribeAutoSave?.();
    }
  };

  // src/scenes/AngkorScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var AngkorScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    hud;
    bgTile;
    canalGfx;
    overlayGfx;
    weatherGfx;
    hoverGfx;
    tileSprites = [];
    boatSprites = /* @__PURE__ */ new Map();
    floatingLabels = [];
    rainDrops = [];
    gridOriginX = 0;
    gridOriginY = 0;
    tileSize = 56;
    hoverCol = -1;
    hoverRow = -1;
    isPointerDown = false;
    lastDragKey = "";
    animTime = 0;
    hudSyncAccum = 0;
    constructor() {
      super({ key: "AngkorScene" });
    }
    setDependencies(sim, audio, hud) {
      this.sim = sim;
      this.audio = audio;
      this.hud = hud;
    }
    preload() {
      this.load.image("terrain", "assets/backgrounds/angkor_terrain.png");
      this.load.image("temple_hub", "assets/sprites/temple_hub.png");
      this.load.image("baray_basin", "assets/sprites/baray_basin.png");
      this.load.image("sluice_gate", "assets/sprites/sluice_gate.png");
      this.load.image("rice_paddy", "assets/sprites/rice_paddy.png");
      this.load.image("rice_paddy_ripe", "assets/sprites/rice_paddy_ripe.png");
      this.load.image("jungle_canopy", "assets/sprites/jungle_canopy.png");
      this.load.image("festival_boat", "assets/sprites/festival_boat.png");
    }
    create() {
      this.tileSprites = Array.from({ length: GRID_ROWS }, () => new Array(GRID_COLS).fill(null));
      this.boatSprites = /* @__PURE__ */ new Map();
      this.floatingLabels = [];
      this.rainDrops = [];
      this.isPointerDown = false;
      this.lastDragKey = "";
      this.hoverCol = -1;
      this.hoverRow = -1;
      this.bgTile = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, "terrain");
      this.bgTile.setOrigin(0, 0);
      this.bgTile.setTileScale(0.32, 0.32);
      this.bgTile.setDepth(0);
      this.canalGfx = this.add.graphics().setDepth(2);
      this.rebuildTileSprites();
      this.overlayGfx = this.add.graphics().setDepth(7);
      this.hoverGfx = this.add.graphics().setDepth(9);
      this.weatherGfx = this.add.graphics().setDepth(12);
      for (let i = 0; i < 64; i++) {
        this.rainDrops.push({
          x: Math.random() * 1400,
          y: Math.random() * 800,
          len: 14 + Math.random() * 16,
          speed: 440 + Math.random() * 220
        });
      }
      this.updateLayout(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.updateLayout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
      this.input.on("pointermove", (pointer) => {
        const cell = this.screenToGrid(pointer.x, pointer.y);
        this.hoverCol = cell.col;
        this.hoverRow = cell.row;
        if (this.isPointerDown && cell.col >= 0 && cell.row >= 0) {
          const key = `${cell.col},${cell.row}`;
          if (key !== this.lastDragKey) {
            this.lastDragKey = key;
            this.handleTileInteraction(cell.col, cell.row, true);
          }
        }
      });
      this.input.on("pointerdown", (pointer) => {
        this.audio.unlockAndStart();
        if (this.sim.screen !== "playing") return;
        const cell = this.screenToGrid(pointer.x, pointer.y);
        this.hoverCol = cell.col;
        this.hoverRow = cell.row;
        if (cell.col >= 0 && cell.row >= 0) {
          this.isPointerDown = true;
          this.lastDragKey = `${cell.col},${cell.row}`;
          this.handleTileInteraction(cell.col, cell.row, false);
        }
      });
      this.input.on("pointerup", () => {
        this.isPointerDown = false;
        this.lastDragKey = "";
      });
      this.hud.sync(this.sim.getSnapshot());
    }
    rebuildTileSprites() {
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          this.tileSprites[r]?.[c]?.destroy();
          if (this.tileSprites[r]) this.tileSprites[r][c] = null;
        }
      }
      for (const s of this.boatSprites.values()) s.destroy();
      this.boatSprites.clear();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          this.syncTileSprite(c, r);
        }
      }
    }
    syncTileSprite(col, row) {
      const tile = this.sim.getTile(col, row);
      if (!tile) return;
      const existing = this.tileSprites[row][col];
      let desiredKey = null;
      if (tile.type === "temple") desiredKey = "temple_hub";
      else if (tile.type === "baray") desiredKey = "baray_basin";
      else if (tile.type === "sluice") desiredKey = "sluice_gate";
      else if (tile.type === "paddy") desiredKey = tile.growth >= 72 ? "rice_paddy_ripe" : "rice_paddy";
      else if (tile.type === "jungle") desiredKey = "jungle_canopy";
      if (!desiredKey) {
        if (existing) {
          existing.destroy();
          this.tileSprites[row][col] = null;
        }
        return;
      }
      const pos = this.gridToScreenCenter(col, row);
      const scaleFactor = tile.type === "jungle" ? this.tileSize * 1.18 / 256 : tile.type === "temple" ? this.tileSize * 1.08 / 256 : this.tileSize * 0.96 / 256;
      if (existing) {
        if (existing.texture.key !== desiredKey) {
          existing.setTexture(desiredKey);
        }
        existing.setPosition(pos.x, pos.y);
        existing.setScale(scaleFactor);
      } else {
        const img = this.add.image(pos.x, pos.y, desiredKey);
        img.setDepth(tile.type === "temple" || tile.type === "jungle" ? 5 : 4);
        img.setScale(scaleFactor);
        this.tileSprites[row][col] = img;
      }
    }
    updateLayout(w, h) {
      if (!this.bgTile) return;
      this.bgTile.setSize(w, h);
      const isCompact = w <= 920 || h <= 480;
      const topSafe = isCompact ? 54 : 74;
      const bottomSafe = isCompact ? 62 : 76;
      const sidePad = isCompact ? 12 : 24;
      const availW = Math.max(200, w - sidePad * 2);
      const availH = Math.max(160, h - topSafe - bottomSafe);
      this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
      const gridW = this.tileSize * GRID_COLS;
      const gridH = this.tileSize * GRID_ROWS;
      this.gridOriginX = Math.floor((w - gridW) / 2);
      this.gridOriginY = Math.floor(topSafe + (availH - gridH) / 2);
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          this.syncTileSprite(c, r);
        }
      }
    }
    gridToScreenCenter(col, row) {
      return {
        x: this.gridOriginX + (col + 0.5) * this.tileSize,
        y: this.gridOriginY + (row + 0.5) * this.tileSize
      };
    }
    screenToGrid(x, y) {
      const col = Math.floor((x - this.gridOriginX) / this.tileSize);
      const row = Math.floor((y - this.gridOriginY) / this.tileSize);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) {
        return { col: -1, row: -1 };
      }
      return { col, row };
    }
    handleTileInteraction(col, row, isDrag) {
      const res = this.sim.applyTool(col, row, this.sim.selectedTool, isDrag);
      if (!res.ok) {
        if (res.action === "no_stone" && !isDrag && res.message) {
          this.spawnFloatingText(col, row, res.message, "#ff9c8a");
        }
        return;
      }
      this.syncTileSprite(col, row);
      if (res.action === "build_canal") {
        this.audio.playSfx("canal", 0.65);
      } else if (res.action === "build_baray" || res.action === "build_sluice") {
        this.audio.playSfx("place", 0.78);
      } else if (res.action === "toggle_sluice") {
        this.audio.playSfx("sluice", 0.75);
      } else if (res.action === "dredge") {
        this.audio.playSfx("dredge", 0.72);
      } else if (res.action === "demolish") {
        this.audio.playSfx("demolish", 0.68);
      }
      if (res.message) {
        const color = res.action === "toggle_sluice" ? "#6ee7eb" : res.action === "dredge" ? "#8ef5a8" : "#f6d67a";
        this.spawnFloatingText(col, row, res.message, color);
      }
      this.hud.sync(this.sim.getSnapshot());
    }
    spawnFloatingText(col, row, msg, color = "#f4ebd0") {
      if (this.floatingLabels.length >= 5) {
        const oldest = this.floatingLabels.shift();
        oldest?.text.destroy();
      }
      const pos = this.gridToScreenCenter(col, row);
      const text = this.add.text(pos.x, pos.y - this.tileSize * 0.25, msg, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: `${Math.max(13, Math.round(this.tileSize * 0.25))}px`,
        fontStyle: "bold",
        color,
        stroke: "#121810",
        strokeThickness: 4
      });
      text.setOrigin(0.5, 0.5).setDepth(14);
      this.floatingLabels.push({ text, vy: -34, life: 0, maxLife: 1.25 });
    }
    update(_time, deltaMs) {
      const dt = Math.min(0.05, deltaMs / 1e3);
      this.animTime += dt;
      this.sim.step(dt);
      this.processSimEvents();
      this.renderWaterways();
      this.renderOverlays();
      this.renderBoats();
      this.renderHover();
      this.renderWeather(dt);
      this.updateFloatingLabels(dt);
      this.hudSyncAccum += dt;
      if (this.hudSyncAccum >= 0.12) {
        this.hudSyncAccum = 0;
        this.hud.sync(this.sim.getSnapshot());
      }
    }
    processSimEvents() {
      const events = this.sim.drainEvents();
      for (const ev of events) {
        if (ev.type === "harvest") {
          this.audio.playSfx("harvest", 0.62, 0.05);
          if (ev.severity === "celebrate") {
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnFloatingText(ev.col, ev.row, "Royal Harvest!", "#ffe066");
            }
            this.hud.showBanner(ev.message, "celebrate");
            this.hud.persistRecord();
          }
        } else if (ev.type === "flood") {
          this.audio.playSfx("flood", 0.65);
          this.hud.showBanner(ev.message, "alert");
        } else if (ev.type === "silt_surge") {
          this.audio.playSfx("flood", 0.55);
          this.hud.showBanner(ev.message, "alert");
        } else if (ev.type === "silt_cleared" || ev.type === "year_complete" || ev.type === "offering" || ev.type === "festival") {
          this.hud.showBanner(ev.message, ev.severity ?? "info");
          if (ev.type === "year_complete") this.hud.persistRecord();
        } else if (ev.type === "triumph") {
          this.audio.playSfx("festival", 0.9);
          this.hud.showEndModal("triumph", this.sim.getSnapshot());
        } else if (ev.type === "gameover") {
          this.hud.showEndModal("gameover", this.sim.getSnapshot());
        }
      }
    }
    renderWaterways() {
      const g = this.canalGfx;
      g.clear();
      const s = this.tileSize;
      const gx = this.gridOriginX;
      const gy = this.gridOriginY;
      g.lineStyle(2, 13938527, 0.32);
      g.strokeRect(gx - 2, gy - 2, GRID_COLS * s + 4, GRID_ROWS * s + 4);
      g.lineStyle(1, 1780504, 0.18);
      for (let c = 1; c < GRID_COLS; c++) {
        g.lineBetween(gx + c * s, gy, gx + c * s, gy + GRID_ROWS * s);
      }
      for (let r = 1; r < GRID_ROWS; r++) {
        g.lineBetween(gx, gy + r * s, gx + GRID_COLS * s, gy + r * s);
      }
      g.fillStyle(2655372, 0.24);
      g.fillRect(gx, gy + GRID_ROWS * s - 4, GRID_COLS * s, 7);
      const chanW = Math.max(12, Math.floor(s * 0.54));
      const bankW = chanW + Math.max(6, Math.floor(s * 0.14));
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.sim.grid[r][c];
          if (t.type === "paddy") {
            const img = this.tileSprites[r][c];
            const want = t.growth >= 72 ? "rice_paddy_ripe" : "rice_paddy";
            if (img && img.texture.key !== want) {
              img.setTexture(want);
            }
            if (img) {
              if (t.moisture < 18) img.setTint(14139010);
              else img.clearTint();
            }
            continue;
          }
          const isWaterTile = t.type === "canal" || t.type === "river_source" || t.type === "sluice" || t.type === "baray" || t.type === "temple";
          if (!isWaterTile) continue;
          const cx = gx + (c + 0.5) * s;
          const cy = gy + (r + 0.5) * s;
          const fillRatio = t.capacity > 0 ? Math.min(1, t.water / t.capacity) : 0;
          const waterColor = t.silt > 50 ? 7304009 : fillRatio > 0.65 ? 2537919 : fillRatio > 0.2 ? 2264982 : 3889229;
          if (t.type === "canal" || t.type === "river_source" || t.type === "sluice") {
            g.fillStyle(10127712, 0.95);
            g.fillRoundedRect(cx - bankW / 2, cy - bankW / 2, bankW, bankW, 5);
            const conns = this.getWaterConnections(c, r);
            if (conns.n) g.fillRect(cx - bankW / 2, gy + r * s, bankW, s * 0.5);
            if (conns.s) g.fillRect(cx - bankW / 2, cy, bankW, s * 0.5);
            if (conns.w) g.fillRect(gx + c * s, cy - bankW / 2, s * 0.5, bankW);
            if (conns.e) g.fillRect(cx, cy - bankW / 2, s * 0.5, bankW);
            g.fillStyle(waterColor, 0.95);
            g.fillRoundedRect(cx - chanW / 2, cy - chanW / 2, chanW, chanW, 3);
            if (conns.n) g.fillRect(cx - chanW / 2, gy + r * s, chanW, s * 0.5);
            if (conns.s) g.fillRect(cx - chanW / 2, cy, chanW, s * 0.5);
            if (conns.w) g.fillRect(gx + c * s, cy - chanW / 2, s * 0.5, chanW);
            if (conns.e) g.fillRect(cx, cy - chanW / 2, s * 0.5, chanW);
            if (fillRatio > 0.15) {
              const phase = (this.animTime * 2.2 + c * 0.7 + r * 0.9) % 1;
              const shimmerAlpha = 0.25 + 0.25 * Math.sin(phase * Math.PI * 2);
              g.fillStyle(11073010, shimmerAlpha);
              const rx = cx + Math.sin(this.animTime * 2 + r) * (chanW * 0.16);
              const ry = cy + (phase - 0.5) * chanW * 0.6;
              g.fillEllipse(rx, ry, chanW * 0.42, 3);
            }
            if (t.type === "river_source") {
              g.fillStyle(12384767, 0.65);
              const wave = Math.sin(this.animTime * 5 + c) * 2;
              g.fillEllipse(cx, gy + 8 + wave, chanW * 0.9, 7);
            }
          } else if (t.type === "temple") {
            const moatAlpha = 0.35 + fillRatio * 0.55;
            g.fillStyle(fillRatio > 0.15 ? 2536120 : 6052932, moatAlpha);
            g.fillRoundedRect(gx + c * s + 1, gy + r * s + 1, s - 2, s - 2, 6);
          }
        }
      }
    }
    getWaterConnections(c, r) {
      const check = (nc, nr) => {
        const nb = this.sim.getTile(nc, nr);
        if (!nb) return nr >= GRID_ROWS;
        return nb.type === "canal" || nb.type === "river_source" || nb.type === "baray" || nb.type === "sluice" || nb.type === "temple";
      };
      const isSource = this.sim.grid[r][c].type === "river_source";
      return {
        n: isSource || check(c, r - 1),
        s: check(c, r + 1),
        e: check(c + 1, r),
        w: check(c - 1, r)
      };
    }
    renderOverlays() {
      const g = this.overlayGfx;
      g.clear();
      const s = this.tileSize;
      const gx = this.gridOriginX;
      const gy = this.gridOriginY;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.sim.grid[r][c];
          const cx = gx + (c + 0.5) * s;
          const cy = gy + (r + 0.5) * s;
          if (t.type === "baray") {
            const ratio = Math.min(1, t.water / t.capacity);
            const poolSize = s * 0.48;
            g.fillStyle(ratio > 0.15 ? 2081996 : 4934202, 0.4 + ratio * 0.55);
            g.fillRect(cx - poolSize / 2, cy - poolSize / 2, poolSize, poolSize);
            const barW = s * 0.68;
            g.fillStyle(1120018, 0.78);
            g.fillRect(cx - barW / 2, gy + (r + 1) * s - 8, barW, 5);
            g.fillStyle(5432812, 0.95);
            g.fillRect(cx - barW / 2 + 1, gy + (r + 1) * s - 7, (barW - 2) * ratio, 3);
          }
          if (t.type === "sluice") {
            const badgeColor = t.gateOpen ? 5171354 : 15752525;
            g.fillStyle(1448980, 0.88);
            g.fillCircle(cx, cy - s * 0.26, Math.max(5, s * 0.12));
            g.fillStyle(badgeColor, 1);
            g.fillCircle(cx, cy - s * 0.26, Math.max(3.5, s * 0.085));
          }
          if (t.silt >= 20) {
            const siltAlpha = Math.min(0.82, (t.silt - 15) / 95);
            g.fillStyle(9069620, siltAlpha);
            g.fillCircle(cx - s * 0.12, cy + s * 0.08, s * 0.18);
            g.fillCircle(cx + s * 0.14, cy - s * 0.06, s * 0.14);
            if (t.silt >= 55) {
              const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 7);
              g.lineStyle(2, 15902017, 0.45 + pulse * 0.5);
              g.strokeCircle(cx, cy, s * 0.34);
            }
          }
          if (t.floodAlert > 0.05) {
            const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 11);
            g.lineStyle(3, 16736846, t.floodAlert * (0.55 + pulse * 0.45));
            g.strokeRoundedRect(gx + c * s + 2, gy + r * s + 2, s - 4, s - 4, 6);
          }
          if (t.type === "paddy") {
            const barW = s * 0.64;
            const barY = gy + (r + 1) * s - 7;
            g.fillStyle(1251601, 0.72);
            g.fillRect(cx - barW / 2, barY, barW, 4);
            const fillCol = t.growth >= 72 ? 16109403 : t.moisture < 20 ? 12876615 : 5955717;
            g.fillStyle(fillCol, 0.95);
            g.fillRect(cx - barW / 2 + 1, barY + 1, (barW - 2) * Math.min(1, t.growth / 100), 2);
          }
          if (t.type === "temple") {
            const barW = s * 0.7;
            const barY = gy + (r + 1) * s - 7;
            g.fillStyle(1251601, 0.78);
            g.fillRect(cx - barW / 2, barY, barW, 5);
            const col = t.templeHealth > 55 ? 5432812 : 15754572;
            g.fillStyle(col, 0.95);
            g.fillRect(cx - barW / 2 + 1, barY + 1, (barW - 2) * (t.templeHealth / 100), 3);
          }
        }
      }
    }
    renderBoats() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const boat of this.sim.boats) {
        activeIds.add(boat.id);
        let sprite = this.boatSprites.get(boat.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "festival_boat").setDepth(8);
          this.boatSprites.set(boat.id, sprite);
        }
        const x = this.gridOriginX + (boat.x + 0.5) * this.tileSize;
        const y = this.gridOriginY + (boat.y + 0.5) * this.tileSize;
        sprite.setPosition(x, y);
        sprite.setRotation(boat.angle);
        sprite.setScale(this.tileSize * 0.92 / 256);
        this.overlayGfx.fillStyle(13171711, 0.55);
        this.overlayGfx.fillCircle(
          x - Math.cos(boat.angle) * this.tileSize * 0.35,
          y - Math.sin(boat.angle) * this.tileSize * 0.35,
          4
        );
      }
      for (const [id, sprite] of this.boatSprites.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.boatSprites.delete(id);
        }
      }
    }
    renderHover() {
      const g = this.hoverGfx;
      g.clear();
      if (this.sim.screen !== "playing" || this.hoverCol < 0 || this.hoverRow < 0) return;
      const x = this.gridOriginX + this.hoverCol * this.tileSize;
      const y = this.gridOriginY + this.hoverRow * this.tileSize;
      const color = this.sim.selectedTool === "demolish" ? 15688529 : this.sim.selectedTool === "dredge" ? 7268331 : 15780206;
      g.lineStyle(2.5, color, 0.92);
      g.strokeRoundedRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4, 6);
      g.fillStyle(color, 0.14);
      g.fillRoundedRect(x + 2, y + 2, this.tileSize - 4, this.tileSize - 4, 6);
    }
    renderWeather(dt) {
      const g = this.weatherGfx;
      g.clear();
      const w = this.scale.width;
      const h = this.scale.height;
      if (this.sim.season === "monsoon") {
        g.fillStyle(1456198, 0.14);
        g.fillRect(0, 0, w, h);
        g.lineStyle(1.4, 11988727, 0.34);
        for (const d of this.rainDrops) {
          d.x -= d.speed * 0.24 * dt;
          d.y += d.speed * dt;
          if (d.y > h + 20) {
            d.y = -20;
            d.x = Math.random() * (w + 180);
          }
          if (d.x < -40) d.x += w + 180;
          g.lineBetween(d.x, d.y, d.x - d.len * 0.24, d.y + d.len);
        }
      } else if (this.sim.season === "late_dry") {
        g.fillStyle(16758100, 0.11);
        g.fillRect(0, 0, w, h);
      } else {
        g.fillStyle(16770713, 0.05);
        g.fillRect(0, 0, w, h);
      }
    }
    updateFloatingLabels(dt) {
      for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
        const fl = this.floatingLabels[i];
        fl.life += dt;
        fl.text.y += fl.vy * dt;
        fl.text.setAlpha(Math.max(0, 1 - fl.life / fl.maxLife));
        if (fl.life >= fl.maxLife) {
          fl.text.destroy();
          this.floatingLabels.splice(i, 1);
        }
      }
    }
  };

  // src/simulation.ts
  var DIRS = [
    [0, -1],
    [1, 0],
    [0, 1],
    [-1, 0]
  ];
  var PLOTS_PER_ROYAL_HARVEST = 8;
  var AngkorSimulation = class {
    grid = [];
    screen = "title";
    year = 1;
    yearTimer = 0;
    season = "monsoon";
    harvestsThisYear = 0;
    totalHarvests = 0;
    harvestPlotCounter = 0;
    population = 180;
    morale = 78;
    stone = 140;
    score = 0;
    paused = false;
    speed = 1;
    selectedTool = "canal";
    siltSurgeTimer = 0;
    siltSurgeCleared = 0;
    nextSiltSurgeIn = 18;
    offeringCooldown = 0;
    festivalCooldown = 0;
    festivalTimer = 0;
    boats = [];
    nextBoatId = 1;
    triumphShown = false;
    floodWarnCooldown = 0;
    events = [];
    constructor() {
      this.reset("title");
    }
    reset(screen = "playing") {
      this.screen = screen;
      this.year = 1;
      this.yearTimer = 0;
      this.season = "monsoon";
      this.harvestsThisYear = 0;
      this.totalHarvests = 0;
      this.harvestPlotCounter = 0;
      this.population = 180;
      this.morale = 78;
      this.stone = 140;
      this.score = 0;
      this.paused = false;
      this.speed = 1;
      this.selectedTool = "canal";
      this.siltSurgeTimer = 0;
      this.siltSurgeCleared = 0;
      this.nextSiltSurgeIn = 18;
      this.offeringCooldown = 0;
      this.festivalCooldown = 0;
      this.festivalTimer = 0;
      this.boats = [];
      this.triumphShown = false;
      this.floodWarnCooldown = 0;
      this.events = [];
      this.grid = [];
      for (let r = 0; r < GRID_ROWS; r++) {
        const row = [];
        const line = INITIAL_MAP[r] ?? ".".repeat(GRID_COLS);
        for (let c = 0; c < GRID_COLS; c++) {
          const type = charToTileType(line[c] ?? ".");
          const cap = TILE_CAPACITIES[type];
          const initialWater = type === "river_source" ? cap * 0.85 : type === "canal" || type === "sluice" ? cap * 0.48 : type === "baray" ? cap * 0.32 : type === "temple" ? cap * 0.55 : 0;
          row.push({
            col: c,
            row: r,
            type,
            water: initialWater,
            capacity: cap,
            silt: type === "canal" && r <= 2 ? 12 : 0,
            gateOpen: true,
            moisture: type === "paddy" ? 42 : 0,
            growth: type === "paddy" ? 22 + (c * 7 + r * 11) % 30 : 0,
            floodAlert: 0,
            templeHealth: type === "temple" ? 88 : 100,
            flowX: 0,
            flowY: 0
          });
        }
        this.grid.push(row);
      }
    }
    getTile(col, row) {
      if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return null;
      return this.grid[row][col];
    }
    isWaterway(tile) {
      return tile.type === "river_source" || tile.type === "canal" || tile.type === "baray" || tile.type === "sluice";
    }
    canFlowThrough(tile) {
      if (tile.type === "sluice") return tile.gateOpen;
      return tile.type === "river_source" || tile.type === "canal" || tile.type === "baray" || tile.type === "temple";
    }
    getTotalWaterReserves() {
      let total = 0;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.type === "canal" || t.type === "baray" || t.type === "sluice") {
            total += t.water;
          }
        }
      }
      return Math.round(total);
    }
    applyTool(col, row, tool = this.selectedTool, isDrag = false) {
      if (this.screen !== "playing") return { ok: false, action: "none" };
      const tile = this.getTile(col, row);
      if (!tile) return { ok: false, action: "none" };
      if (!isDrag && tile.type === "sluice" && (tool === "sluice" || tool === "canal")) {
        tile.gateOpen = !tile.gateOpen;
        return {
          ok: true,
          action: "toggle_sluice",
          message: tile.gateOpen ? "Sluice Opened" : "Sluice Closed"
        };
      }
      if (tool === "dredge") {
        if ((tile.type === "canal" || tile.type === "baray" || tile.type === "sluice") && tile.silt >= 6) {
          const heavy = tile.silt >= 35;
          tile.silt = 0;
          tile.floodAlert = Math.max(0, tile.floodAlert - 0.5);
          if (heavy) {
            this.stone += 4;
            this.score += 10;
          }
          if (this.siltSurgeTimer > 0) {
            this.siltSurgeCleared++;
            if (this.siltSurgeCleared >= 3) {
              this.siltSurgeTimer = 0;
              this.siltSurgeCleared = 0;
              this.stone += 20;
              this.morale = Math.min(100, this.morale + 6);
              this.score += 60;
              this.pushEvent({
                type: "silt_cleared",
                message: "Northern channels dredged! Upstream silt surge contained (+20 Stone, +6% Morale).",
                severity: "celebrate"
              });
            }
          }
          return { ok: true, action: "dredge", message: heavy ? "Dredged! +4 Stone" : "Silt Cleared" };
        }
        return { ok: false, action: "none" };
      }
      if (tool === "demolish") {
        if (tile.type === "canal" || tile.type === "baray" || tile.type === "sluice") {
          const refund = Math.floor(TOOL_COSTS[tile.type] * 0.5);
          tile.type = "meadow";
          tile.water = 0;
          tile.capacity = 0;
          tile.silt = 0;
          tile.gateOpen = true;
          tile.floodAlert = 0;
          this.stone += refund;
          return { ok: true, action: "demolish", message: `+${refund} Stone` };
        }
        return { ok: false, action: "none" };
      }
      const cost = TOOL_COSTS[tool];
      const canReplace = tile.type === "meadow" || tool === "sluice" && tile.type === "canal" || tool === "baray" && tile.type === "canal";
      if (!canReplace) return { ok: false, action: "none" };
      if (this.stone < cost) {
        return { ok: false, action: "no_stone", message: `Need ${cost} Stone` };
      }
      const preserveWater = tile.water;
      const preserveSilt = tile.silt * 0.5;
      tile.type = tool;
      tile.capacity = TILE_CAPACITIES[tool];
      tile.water = Math.min(tile.capacity, preserveWater);
      tile.silt = preserveSilt;
      tile.gateOpen = true;
      tile.floodAlert = 0;
      this.stone -= cost;
      this.score += 5;
      return {
        ok: true,
        action: `build_${tool}`,
        message: tool === "baray" ? "Baray Built" : tool === "sluice" ? "Sluice Gate Built" : void 0
      };
    }
    triggerOffering() {
      if (this.screen !== "playing" || this.offeringCooldown > 0) return false;
      const reserves = this.getTotalWaterReserves();
      if (reserves < OFFERING_WATER_COST) return false;
      this.consumeWater(OFFERING_WATER_COST);
      this.offeringCooldown = OFFERING_COOLDOWN_SEC;
      this.morale = Math.min(100, this.morale + 18);
      this.stone += 25;
      this.score += 80;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.type === "temple") {
            t.water = Math.min(t.capacity, t.water + 40);
            t.templeHealth = Math.min(100, t.templeHealth + 15);
          }
        }
      }
      this.pushEvent({
        type: "offering",
        message: "Temple Offering blessed Angkor! +18% Morale, +25 Stone.",
        severity: "celebrate"
      });
      return true;
    }
    triggerFestival() {
      if (this.screen !== "playing" || this.festivalCooldown > 0) return false;
      const reserves = this.getTotalWaterReserves();
      if (reserves < FESTIVAL_WATER_REQ || this.morale < FESTIVAL_MORALE_REQ) return false;
      this.consumeWater(90);
      this.festivalCooldown = FESTIVAL_COOLDOWN_SEC;
      this.festivalTimer = FESTIVAL_DURATION_SEC;
      this.morale = Math.min(100, this.morale + 20);
      this.population += 120;
      this.stone += 60;
      this.score += 250;
      this.spawnFestivalBoats();
      this.pushEvent({
        type: "festival",
        message: "Water Festival Boat Races unite the districts! +120 Pop, +20% Morale, +60 Stone!",
        severity: "celebrate"
      });
      return true;
    }
    consumeWater(amount) {
      const total = this.getTotalWaterReserves();
      if (total <= 0) return;
      const ratio = Math.min(1, amount / total);
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.type === "canal" || t.type === "baray" || t.type === "sluice") {
            t.water = Math.max(0, t.water * (1 - ratio));
          }
        }
      }
    }
    spawnFestivalBoats() {
      this.boats = [];
      const waterways = [];
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if ((t.type === "canal" || t.type === "baray" || t.type === "sluice") && t.water > 10) {
            waterways.push(t);
          }
        }
      }
      if (waterways.length === 0) return;
      const boatCount = Math.min(3, Math.max(1, Math.floor(waterways.length / 4)));
      for (let b = 0; b < boatCount; b++) {
        const start = waterways[b * 5 % waterways.length];
        const path = [{ col: start.col, row: start.row }];
        let curr = start;
        let prevKey = "";
        for (let step = 0; step < 26; step++) {
          const neighbors = [];
          for (const [dc, dr] of DIRS) {
            const n = this.getTile(curr.col + dc, curr.row + dr);
            if (n && (n.type === "canal" || n.type === "baray" || n.type === "sluice" && n.gateOpen)) {
              neighbors.push(n);
            }
          }
          if (neighbors.length === 0) break;
          const filtered = neighbors.filter((n) => `${n.col},${n.row}` !== prevKey);
          const pool = filtered.length > 0 ? filtered : neighbors;
          const next = pool[(step + b * 3) % pool.length];
          prevKey = `${curr.col},${curr.row}`;
          path.push({ col: next.col, row: next.row });
          curr = next;
        }
        if (path.length >= 2) {
          this.boats.push({
            id: this.nextBoatId++,
            path,
            progress: 0,
            speed: 2.2 + b * 0.35,
            x: path[0].col,
            y: path[0].row,
            angle: 0
          });
        }
      }
    }
    step(rawDt) {
      const dt = Math.min(0.1, Math.max(0, rawDt));
      if (dt <= 0) return;
      if (this.screen === "title") {
        this.stepHydraulics(dt * 0.55, true);
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      const simDt = dt * this.speed;
      this.offeringCooldown = Math.max(0, this.offeringCooldown - simDt);
      this.festivalCooldown = Math.max(0, this.festivalCooldown - simDt);
      this.floodWarnCooldown = Math.max(0, this.floodWarnCooldown - simDt);
      if (this.festivalTimer > 0) {
        this.festivalTimer = Math.max(0, this.festivalTimer - simDt);
        this.updateBoats(simDt);
        if (this.festivalTimer <= 0) {
          this.boats = [];
        }
      }
      this.yearTimer += simDt;
      if (this.yearTimer >= YEAR_DURATION_SEC) {
        this.yearTimer -= YEAR_DURATION_SEC;
        this.completeYear();
      }
      const progress = this.yearTimer / YEAR_DURATION_SEC;
      if (progress < MONSOON_END) {
        this.season = "monsoon";
      } else if (progress < EARLY_DRY_END) {
        this.season = "early_dry";
      } else {
        this.season = "late_dry";
      }
      if (this.siltSurgeTimer > 0) {
        this.siltSurgeTimer = Math.max(0, this.siltSurgeTimer - simDt);
      } else {
        this.nextSiltSurgeIn -= simDt;
        if (this.nextSiltSurgeIn <= 0 && this.season === "monsoon") {
          this.siltSurgeTimer = 14;
          this.siltSurgeCleared = 0;
          this.nextSiltSurgeIn = 34;
          this.pushEvent({
            type: "silt_surge",
            message: "Upstream Deforestation! Heavy silt entering northern canals \u2014 use Dredge!",
            severity: "alert"
          });
        }
      }
      this.stepHydraulics(simDt, false);
      this.stepPaddiesAndTemples(simDt);
      if (!this.triumphShown && this.population >= TRIUMPH_POP_GOAL && this.totalHarvests >= 3) {
        this.triumphShown = true;
        this.score += 500;
        this.pushEvent({
          type: "triumph",
          message: "Royal Triumph! Angkor flourishes as a grand hydraulic metropolis!",
          severity: "celebrate"
        });
      }
      if (this.morale <= 0) {
        this.morale = 0;
        this.screen = "gameover";
        this.pushEvent({
          type: "gameover",
          message: "Citizen morale collapsed. The reservoirs of Angkor have run silent.",
          severity: "alert"
        });
      }
    }
    completeYear() {
      const metGoal = this.harvestsThisYear >= HARVEST_GOAL_PER_YEAR;
      if (metGoal) {
        this.stone += 50;
        this.population += 65;
        this.morale = Math.min(100, this.morale + 10);
        this.score += 300;
        this.pushEvent({
          type: "year_complete",
          message: `Year ${this.year} Mandate Fulfilled! (${this.harvestsThisYear}/3 Harvests) +50 Stone, +65 Pop!`,
          severity: "celebrate"
        });
      } else {
        this.morale = Math.max(0, this.morale - 12);
        this.stone += 15;
        this.pushEvent({
          type: "year_complete",
          message: `Year ${this.year} ended with ${this.harvestsThisYear}/3 Harvests. Store more Baray water for the Dry Season!`,
          severity: "alert"
        });
      }
      this.year += 1;
      this.harvestsThisYear = 0;
    }
    stepHydraulics(dt, titleDemo) {
      const seasonCfg = SEASON_INFO[this.season];
      const surgeMult = this.siltSurgeTimer > 0 ? 3.2 : 1;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          t.flowX *= 0.85;
          t.flowY *= 0.85;
          t.floodAlert = Math.max(0, t.floodAlert - dt * 0.45);
          if (t.type === "river_source") {
            t.water = Math.min(t.capacity * 1.15, t.water + seasonCfg.inflowPerSource * dt);
          } else if (t.type === "canal" || t.type === "baray" || t.type === "sluice") {
            t.water = Math.max(0, t.water - seasonCfg.evaporation * dt);
            if (r === GRID_ROWS - 1 && (t.type === "canal" || t.type === "sluice" && t.gateOpen)) {
              if (t.water > t.capacity * 0.45) {
                const vent = (t.water - t.capacity * 0.45) * 2.2 * dt;
                t.water -= vent;
                t.flowY += 0.4;
              }
            }
            if (!titleDemo && t.water > 12) {
              const northFactor = Math.max(0.35, 1.35 - r * 0.11);
              const rate = seasonCfg.siltRate * northFactor * surgeMult * (t.type === "baray" ? 0.45 : 1);
              t.silt = Math.min(100, t.silt + rate * dt);
            }
          }
        }
      }
      const delta = Array.from({ length: GRID_ROWS }, () => new Array(GRID_COLS).fill(0));
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const a = this.grid[r][c];
          if (!this.canFlowThrough(a) || a.capacity <= 0) continue;
          const aRatio = a.water / a.capacity;
          const aConduct = Math.max(0.18, 1 - a.silt / 125);
          const pairs = [
            [1, 0],
            [0, 1]
          ];
          for (const [dc, dr] of pairs) {
            const b = this.getTile(c + dc, r + dr);
            if (!b || !this.canFlowThrough(b) || b.capacity <= 0) continue;
            const bRatio = b.water / b.capacity;
            const bConduct = Math.max(0.18, 1 - b.silt / 125);
            const diff = aRatio - bRatio;
            if (Math.abs(diff) < 2e-3) continue;
            const conduct = Math.min(aConduct, bConduct);
            const flowSpeed = 3.2 * conduct;
            const transfer = diff * Math.min(a.capacity, b.capacity) * flowSpeed * dt;
            const clamped = transfer > 0 ? Math.min(transfer, a.water * 0.45) : Math.max(transfer, -b.water * 0.45);
            delta[r][c] -= clamped;
            delta[r + dr][c + dc] += clamped;
            const dirSign = Math.sign(clamped);
            a.flowX += dc * dirSign * 0.35;
            a.flowY += dr * dirSign * 0.35;
            b.flowX += dc * dirSign * 0.35;
            b.flowY += dr * dirSign * 0.35;
          }
        }
      }
      let floodTriggered = false;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          t.water = Math.max(0, t.water + delta[r][c]);
          if (!titleDemo && (t.type === "canal" || t.type === "sluice")) {
            const effectiveCap = t.capacity * (1 - t.silt / 100 * 0.42);
            if (t.water > effectiveCap * 1.04) {
              const excess = t.water - effectiveCap;
              t.water = effectiveCap;
              t.floodAlert = 1;
              floodTriggered = true;
              for (const [dc, dr] of DIRS) {
                const nb = this.getTile(c + dc, r + dr);
                if (!nb) continue;
                if (nb.type === "paddy") {
                  nb.growth = Math.max(0, nb.growth - excess * 0.55);
                  nb.floodAlert = 0.9;
                } else if (nb.type === "temple") {
                  nb.templeHealth = Math.max(10, nb.templeHealth - excess * 0.25);
                  nb.floodAlert = 0.85;
                }
              }
              this.morale = Math.max(0, this.morale - 0.8 * dt * 4);
            }
          } else if (t.capacity > 0 && t.water > t.capacity) {
            t.water = t.capacity;
          }
        }
      }
      if (floodTriggered && this.floodWarnCooldown <= 0) {
        this.floodWarnCooldown = 7;
        this.pushEvent({
          type: "flood",
          message: "Monsoon Flood Overflow! Dredge silted canals, build Barays, or open a south Spillway!",
          severity: "alert"
        });
      }
    }
    stepPaddiesAndTemples(dt) {
      let hydratedTemples = 0;
      let totalTemples = 0;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (t.type === "paddy") {
            let incoming = 0;
            for (const [dc, dr] of DIRS) {
              const nb = this.getTile(c + dc, r + dr);
              if (!nb) continue;
              if ((nb.type === "canal" || nb.type === "baray" || nb.type === "river_source" || nb.type === "temple" || nb.type === "sluice" && nb.gateOpen) && nb.water > 5) {
                const draw = Math.min(nb.water * 0.15, 7.5 * dt);
                nb.water -= draw;
                incoming += draw * 3.1;
              } else if (nb.type === "paddy" && nb.moisture > t.moisture + 12) {
                incoming += (nb.moisture - t.moisture) * 0.16 * dt;
              }
            }
            const evap = SEASON_INFO[this.season].evaporation * 1.45 * dt;
            t.moisture = Math.max(0, Math.min(100, t.moisture + incoming - evap));
            if (t.moisture >= 20 && t.floodAlert < 0.3) {
              const moistureBonus = t.moisture >= 45 ? 1.25 : 0.85;
              t.growth += 3.8 * moistureBonus * dt;
              if (t.growth >= 100) {
                t.growth = 5;
                this.onPlotHarvested(c, r);
              }
            } else if (t.moisture < 10) {
              t.growth = Math.max(0, t.growth - 1.5 * dt);
            }
          } else if (t.type === "temple") {
            totalTemples++;
            const consumption = 2.6 * dt;
            if (t.water >= consumption) {
              t.water -= consumption;
              t.templeHealth = Math.min(100, t.templeHealth + 4.5 * dt);
              hydratedTemples++;
            } else {
              t.water = 0;
              t.templeHealth = Math.max(0, t.templeHealth - 4 * dt);
            }
          }
        }
      }
      if (totalTemples > 0) {
        const ratio = hydratedTemples / totalTemples;
        if (ratio >= 0.66) {
          this.population += (2.4 + ratio * 2.2) * dt;
          this.morale = Math.min(100, this.morale + 0.55 * dt);
          this.stone += 0.65 * dt;
        } else if (ratio >= 0.33) {
          this.population += 0.6 * dt;
          this.morale = Math.max(0, this.morale - 0.45 * dt);
          this.stone += 0.3 * dt;
        } else {
          this.population = Math.max(50, this.population - 1.8 * dt);
          this.morale = Math.max(0, this.morale - 1.8 * dt);
        }
      }
      this.score = Math.max(
        this.score,
        Math.round(this.population + this.totalHarvests * 120 + (this.year - 1) * 200)
      );
    }
    onPlotHarvested(col, row) {
      this.stone += 12;
      this.population += 8;
      this.score += 35;
      this.harvestPlotCounter += 1;
      if (this.harvestPlotCounter >= PLOTS_PER_ROYAL_HARVEST) {
        this.harvestPlotCounter = 0;
        this.harvestsThisYear += 1;
        this.totalHarvests += 1;
        this.morale = Math.min(100, this.morale + 4);
        this.stone += 18;
        this.pushEvent({
          type: "harvest",
          col,
          row,
          message: `Rice Harvest #${this.harvestsThisYear} gathered! (+18 Stone, +4% Morale)`,
          severity: "celebrate"
        });
      } else {
        this.pushEvent({
          type: "harvest",
          col,
          row,
          message: "+12 Stone",
          severity: "info"
        });
      }
    }
    updateBoats(dt) {
      for (const boat of this.boats) {
        if (boat.path.length < 2) continue;
        boat.progress = (boat.progress + boat.speed * dt) % (boat.path.length - 1);
        const idx = Math.floor(boat.progress);
        const frac = boat.progress - idx;
        const a = boat.path[idx];
        const b = boat.path[idx + 1] ?? boat.path[0];
        boat.x = a.col + (b.col - a.col) * frac;
        boat.y = a.row + (b.row - a.row) * frac;
        boat.angle = Math.atan2(b.row - a.row, b.col - a.col);
      }
    }
    pushEvent(ev) {
      this.events.push(ev);
    }
    drainEvents() {
      if (this.events.length === 0) return [];
      const copy = this.events;
      this.events = [];
      return copy;
    }
    getSnapshot() {
      return {
        screen: this.screen,
        score: Math.round(this.score),
        lives: Math.max(0, Math.ceil(this.morale / 34)),
        year: this.year,
        season: this.season,
        seasonName: SEASON_INFO[this.season].name,
        yearProgress: this.yearTimer / YEAR_DURATION_SEC,
        harvestsThisYear: this.harvestsThisYear,
        totalHarvests: this.totalHarvests,
        population: Math.round(this.population),
        waterReserves: this.getTotalWaterReserves(),
        morale: Math.round(this.morale),
        stone: Math.floor(this.stone),
        paused: this.paused,
        speed: this.speed,
        selectedTool: this.selectedTool,
        siltSurgeActive: this.siltSurgeTimer > 0,
        festivalActive: this.festivalTimer > 0,
        festivalCooldown: Math.ceil(this.festivalCooldown),
        offeringCooldown: Math.ceil(this.offeringCooldown),
        triumphShown: this.triumphShown,
        player: {
          selectedTool: this.selectedTool,
          stone: Math.floor(this.stone),
          morale: Math.round(this.morale)
        }
      };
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
      submitter._renderOptions.wrapFrame = !hwRepeat;
      if (hwRepeat) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  async function bootstrap() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new AngkorSimulation();
    const audio = new AngkorAudio();
    const scene = new AngkorScene();
    const hud = new HudController(
      sim,
      audio,
      () => {
        sim.reset("playing");
        scene.rebuildTileSprites();
        hud.sync(sim.getSnapshot());
        hud.showBanner("Monsoon rains arrive! Connect rivers to Barays & Rice Paddies.", "info");
      },
      () => {
        sim.reset("playing");
        scene.rebuildTileSprites();
        hud.sync(sim.getSnapshot());
        hud.showBanner("New Kingdom founded. Channel the waters of Angkor!", "info");
      }
    );
    scene.setDependencies(sim, audio, hud);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#151b14",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: enableTileSpriteHardwareRepeat
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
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
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        hud.sync(sim.getSnapshot());
      },
      pause() {
        sim.paused = true;
        hud.sync(sim.getSnapshot());
      },
      resume() {
        sim.paused = false;
        hud.sync(sim.getSnapshot());
      },
      start() {
        sim.reset("playing");
        scene.rebuildTileSprites();
        hud.sync(sim.getSnapshot());
      },
      restart() {
        sim.reset("playing");
        scene.rebuildTileSprites();
        hud.sync(sim.getSnapshot());
      },
      setTool(tool) {
        hud.selectTool(tool);
      },
      triggerOffering() {
        const ok = sim.triggerOffering();
        hud.sync(sim.getSnapshot());
        return ok;
      },
      triggerFestival() {
        const ok = sim.triggerFestival();
        hud.sync(sim.getSnapshot());
        return ok;
      }
    };
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXBwaG1Iby9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL2NvbnN0YW50cy50cyIsICIuLi9zcmMvaHVkLnRzIiwgIi4uL3NyYy9zY2VuZXMvQW5na29yU2NlbmUudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQW5na29yQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL2h1ZCc7XG5pbXBvcnQgeyBBbmdrb3JTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0FuZ2tvclNjZW5lJztcbmltcG9ydCB7IEFuZ2tvclNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBUb29sSWQgfSBmcm9tICcuL3R5cGVzJztcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgYW55KT8ucmVuZGVyTm9kZXM7XG4gIGNvbnN0IHN1Ym1pdHRlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1N1Ym1pdHRlclRpbGVTcHJpdGUnKTtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKTtcbiAgaWYgKCFzdWJtaXR0ZXIgfHwgIXRleHR1cmVyIHx8IHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQpIHJldHVybjtcbiAgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCA9IHRydWU7XG4gIGNvbnN0IG9yaWdSdW4gPSB0ZXh0dXJlci5ydW47XG4gIHRleHR1cmVyLnJ1biA9IGZ1bmN0aW9uICh0aGlzOiBhbnksIGN0eDogYW55LCBnbzogYW55LCBlbDogYW55KSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmLnUwID09PSAwICYmXG4gICAgICBmLnYwID09PSAxICYmXG4gICAgICBmLnUxID09PSAxICYmXG4gICAgICBmLnYxID09PSAwO1xuICAgIHN1Ym1pdHRlci5fcmVuZGVyT3B0aW9ucy53cmFwRnJhbWUgPSAhaHdSZXBlYXQ7XG4gICAgaWYgKGh3UmVwZWF0KSB7XG4gICAgICBjb25zdCBxID0gdGhpcy51dk1hdHJpeC5xdWFkO1xuICAgICAgcVsxXSA9IDEgLSBxWzFdO1xuICAgICAgcVszXSA9IDEgLSBxWzNdO1xuICAgICAgcVs1XSA9IDEgLSBxWzVdO1xuICAgICAgcVs3XSA9IDEgLSBxWzddO1xuICAgIH1cbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlIGZvbnQgbG9hZGluZyB0aW1lb3V0XG4gICAgfVxuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IEFuZ2tvclNpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgQW5na29yQXVkaW8oKTtcbiAgY29uc3Qgc2NlbmUgPSBuZXcgQW5na29yU2NlbmUoKTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcihcbiAgICBzaW0sXG4gICAgYXVkaW8sXG4gICAgKCkgPT4ge1xuICAgICAgc2ltLnJlc2V0KCdwbGF5aW5nJyk7XG4gICAgICBzY2VuZS5yZWJ1aWxkVGlsZVNwcml0ZXMoKTtcbiAgICAgIGh1ZC5zeW5jKHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIGh1ZC5zaG93QmFubmVyKCdNb25zb29uIHJhaW5zIGFycml2ZSEgQ29ubmVjdCByaXZlcnMgdG8gQmFyYXlzICYgUmljZSBQYWRkaWVzLicsICdpbmZvJyk7XG4gICAgfSxcbiAgICAoKSA9PiB7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHNjZW5lLnJlYnVpbGRUaWxlU3ByaXRlcygpO1xuICAgICAgaHVkLnN5bmMoc2ltLmdldFNuYXBzaG90KCkpO1xuICAgICAgaHVkLnNob3dCYW5uZXIoJ05ldyBLaW5nZG9tIGZvdW5kZWQuIENoYW5uZWwgdGhlIHdhdGVycyBvZiBBbmdrb3IhJywgJ2luZm8nKTtcbiAgICB9XG4gICk7XG5cbiAgc2NlbmUuc2V0RGVwZW5kZW5jaWVzKHNpbSwgYXVkaW8sIGh1ZCk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMTUxYjE0JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgcG9zdEJvb3Q6IGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdCxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZXYpID0+IHtcbiAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICB9KTtcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dHJlc3RvcmVkJywgKCkgPT4ge1xuICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2ltLnN0ZXAoZHQpO1xuICAgICAgfVxuICAgICAgaHVkLnN5bmMoc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICAgIGh1ZC5zeW5jKHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIGh1ZC5zeW5jKHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9LFxuICAgIHN0YXJ0KCkge1xuICAgICAgc2ltLnJlc2V0KCdwbGF5aW5nJyk7XG4gICAgICBzY2VuZS5yZWJ1aWxkVGlsZVNwcml0ZXMoKTtcbiAgICAgIGh1ZC5zeW5jKHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHNjZW5lLnJlYnVpbGRUaWxlU3ByaXRlcygpO1xuICAgICAgaHVkLnN5bmMoc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH0sXG4gICAgc2V0VG9vbCh0b29sOiBUb29sSWQpIHtcbiAgICAgIGh1ZC5zZWxlY3RUb29sKHRvb2wpO1xuICAgIH0sXG4gICAgdHJpZ2dlck9mZmVyaW5nKCkge1xuICAgICAgY29uc3Qgb2sgPSBzaW0udHJpZ2dlck9mZmVyaW5nKCk7XG4gICAgICBodWQuc3luYyhzaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgICB0cmlnZ2VyRmVzdGl2YWwoKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS50cmlnZ2VyRmVzdGl2YWwoKTtcbiAgICAgIGh1ZC5zeW5jKHNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICB9O1xufVxuXG5ib290c3RyYXAoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2FuZ2tvcl9iZ20ubXAzJyxcbiAgcGxhY2U6ICdhc3NldHMvYXVkaW8vc2Z4X3BsYWNlLndhdicsXG4gIGNhbmFsOiAnYXNzZXRzL2F1ZGlvL3NmeF9jYW5hbC53YXYnLFxuICBzbHVpY2U6ICdhc3NldHMvYXVkaW8vc2Z4X3NsdWljZS53YXYnLFxuICBkcmVkZ2U6ICdhc3NldHMvYXVkaW8vc2Z4X2RyZWRnZS53YXYnLFxuICBkZW1vbGlzaDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVtb2xpc2gud2F2JyxcbiAgaGFydmVzdDogJ2Fzc2V0cy9hdWRpby9zZnhfaGFydmVzdC53YXYnLFxuICBvZmZlcmluZzogJ2Fzc2V0cy9hdWRpby9zZnhfb2ZmZXJpbmcud2F2JyxcbiAgZmVzdGl2YWw6ICdhc3NldHMvYXVkaW8vc2Z4X2Zlc3RpdmFsLndhdicsXG4gIGZsb29kOiAnYXNzZXRzL2F1ZGlvL3NmeF9mbG9vZC53YXYnLFxuICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2Jyxcbn07XG5cbmV4cG9ydCBjbGFzcyBBbmdrb3JBdWRpbyB7XG4gIHByaXZhdGUgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY4LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdhbmdrb3JfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyB1bmxvY2tBbmRTdGFydCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLm1nci5sb2FkKFRSQUNLUyk7XG4gICAgfVxuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KGtleToga2V5b2YgdHlwZW9mIFRSQUNLUywgdm9sdW1lID0gMC43Miwgaml0dGVyID0gMC4wNik6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLm1nci5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlciB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBwdWJsaWMgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tZ3IuaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBTZWFzb25JZCwgVGlsZVR5cGUsIFRvb2xJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgR1JJRF9DT0xTID0gMTQ7XG5leHBvcnQgY29uc3QgR1JJRF9ST1dTID0gMTA7XG5cbmV4cG9ydCBjb25zdCBZRUFSX0RVUkFUSU9OX1NFQyA9IDYwO1xuZXhwb3J0IGNvbnN0IE1PTlNPT05fRU5EID0gMC40OyAvLyAwLi4yNHNcbmV4cG9ydCBjb25zdCBFQVJMWV9EUllfRU5EID0gMC43OyAvLyAyNC4uNDJzXG5cbmV4cG9ydCBjb25zdCBTRUFTT05fSU5GTzogUmVjb3JkPFxuICBTZWFzb25JZCxcbiAgeyBuYW1lOiBzdHJpbmc7IGluZmxvd1BlclNvdXJjZTogbnVtYmVyOyBldmFwb3JhdGlvbjogbnVtYmVyOyBzaWx0UmF0ZTogbnVtYmVyOyB0aW50SGV4OiBudW1iZXIgfVxuPiA9IHtcbiAgbW9uc29vbjoge1xuICAgIG5hbWU6ICdXZXQgTW9uc29vbicsXG4gICAgaW5mbG93UGVyU291cmNlOiA0NCxcbiAgICBldmFwb3JhdGlvbjogMC40LFxuICAgIHNpbHRSYXRlOiAyLjIsXG4gICAgdGludEhleDogMHgyMDQwNGMsXG4gIH0sXG4gIGVhcmx5X2RyeToge1xuICAgIG5hbWU6ICdFYXJseSBEcnknLFxuICAgIGluZmxvd1BlclNvdXJjZTogMTYsXG4gICAgZXZhcG9yYXRpb246IDEuNCxcbiAgICBzaWx0UmF0ZTogMC43LFxuICAgIHRpbnRIZXg6IDB4ZmZlNGEwLFxuICB9LFxuICBsYXRlX2RyeToge1xuICAgIG5hbWU6ICdMYXRlIERyeScsXG4gICAgaW5mbG93UGVyU291cmNlOiA1LFxuICAgIGV2YXBvcmF0aW9uOiAyLjUsXG4gICAgc2lsdFJhdGU6IDAuMzUsXG4gICAgdGludEhleDogMHhmZmI4NmMsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgVE9PTF9DT1NUUzogUmVjb3JkPFRvb2xJZCwgbnVtYmVyPiA9IHtcbiAgY2FuYWw6IDEwLFxuICBiYXJheTogMzUsXG4gIHNsdWljZTogMjAsXG4gIGRyZWRnZTogMCxcbiAgZGVtb2xpc2g6IDAsXG59O1xuXG5leHBvcnQgY29uc3QgVElMRV9DQVBBQ0lUSUVTOiBSZWNvcmQ8VGlsZVR5cGUsIG51bWJlcj4gPSB7XG4gIG1lYWRvdzogMCxcbiAganVuZ2xlOiAwLFxuICByaXZlcl9zb3VyY2U6IDE0MCxcbiAgY2FuYWw6IDEwMCxcbiAgYmFyYXk6IDUyMCxcbiAgc2x1aWNlOiAxMDAsXG4gIHRlbXBsZTogMTIwLFxuICBwYWRkeTogMCxcbn07XG5cbmV4cG9ydCBjb25zdCBUT09MX0hJTlRTOiBSZWNvcmQ8VG9vbElkLCBzdHJpbmc+ID0ge1xuICBjYW5hbDogJ0NsaWNrIG9yIGRyYWcgdG8gY2FydmUgc2FuZHN0b25lIGNhbmFscyAoMTAgU3RvbmUpLiBDb25uZWN0IHNvdXRoIGVkZ2UgZm9yIGEgc3BpbGx3YXkuJyxcbiAgYmFyYXk6ICdQbGFjZSBCYXJheSBSZXNlcnZvaXJzICgzNSBTdG9uZSkgdG8gc3RvcmUgNVx1MDBENyBtb25zb29uIHdhdGVyIGZvciB0aGUgZHJ5IHNlYXNvbi4nLFxuICBzbHVpY2U6ICdQbGFjZSBTbHVpY2UgR2F0ZXMgKDIwIFN0b25lKS4gQ2xpY2sgYW55IFNsdWljZSBHYXRlIHRvIHRvZ2dsZSBPcGVuIC8gQ2xvc2VkLicsXG4gIGRyZWRnZTogJ0NsaWNrIG9yIGRyYWcgb3ZlciBtdWRkeSBzaWx0ZWQgY2FuYWxzICYgZ2F0ZXMgdG8gY2xlYXIgc2lsdCBhbmQgcHJldmVudCBmbG9vZHMuJyxcbiAgZGVtb2xpc2g6ICdDbGljayBwbGF5ZXItYnVpbHQgY2FuYWxzLCBiYXJheXMsIG9yIHNsdWljZXMgdG8gcmVjbGFpbSA1MCUgU3RvbmUuJyxcbn07XG5cbmV4cG9ydCBjb25zdCBPRkZFUklOR19XQVRFUl9DT1NUID0gMTIwO1xuZXhwb3J0IGNvbnN0IE9GRkVSSU5HX0NPT0xET1dOX1NFQyA9IDEwO1xuXG5leHBvcnQgY29uc3QgRkVTVElWQUxfV0FURVJfUkVRID0gMjUwO1xuZXhwb3J0IGNvbnN0IEZFU1RJVkFMX01PUkFMRV9SRVEgPSA2NTtcbmV4cG9ydCBjb25zdCBGRVNUSVZBTF9DT09MRE9XTl9TRUMgPSAyODtcbmV4cG9ydCBjb25zdCBGRVNUSVZBTF9EVVJBVElPTl9TRUMgPSAxMjtcblxuZXhwb3J0IGNvbnN0IEhBUlZFU1RfR09BTF9QRVJfWUVBUiA9IDM7XG5leHBvcnQgY29uc3QgVFJJVU1QSF9QT1BfR09BTCA9IDkwMDtcblxuLyoqXG4gKiBJbml0aWFsIDE0eDEwIEFuZ2tvciBWYWxsZXkgbGF5b3V0OlxuICogIFIgPSBDYXRjaG1lbnQgUml2ZXIgU291cmNlIChub3J0aCBlZGdlKVxuICogIEogPSBMdXNoIEp1bmdsZSBGb290aGlsbHNcbiAqICBUID0gTW9udW1lbnRhbCBUZW1wbGUgSHViXG4gKiAgUCA9IEZlcnRpbGUgVGVycmFjZWQgUmljZSBQYWRkeVxuICogIEMgPSBTdGFydGVyIENhbmFsXG4gKiAgQiA9IFN0YXJ0ZXIgQmFyYXkgUmVzZXJ2b2lyXG4gKiAgUyA9IFN0YXJ0ZXIgU2x1aWNlIEdhdGVcbiAqICAuID0gRmVydGlsZSBNZWFkb3dcbiAqL1xuZXhwb3J0IGNvbnN0IElOSVRJQUxfTUFQOiBzdHJpbmdbXSA9IFtcbiAgJ0pKSlJKSkpKSkpSSkpKJyxcbiAgJ0ouLkMuLi4uLi5DLi5KJyxcbiAgJy4uLkMuUFAuLlBDLi4uJyxcbiAgJy4uUEMuUFAuLi5DUC4uJyxcbiAgJy4uUEJDLlQuLi5DUC4uJyxcbiAgJy4uLlMuLkMuLi5TLi4uJyxcbiAgJy4uVC4uLkMuLi5QVC4uJyxcbiAgJy4uUFAuLlBQLi5QUC4uJyxcbiAgJy4uLi5QUC4uUFAuLi4uJyxcbiAgJy4uLi4uLi4uLi4uLi4uJyxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBjaGFyVG9UaWxlVHlwZShjaDogc3RyaW5nKTogVGlsZVR5cGUge1xuICBzd2l0Y2ggKGNoKSB7XG4gICAgY2FzZSAnUic6XG4gICAgICByZXR1cm4gJ3JpdmVyX3NvdXJjZSc7XG4gICAgY2FzZSAnSic6XG4gICAgICByZXR1cm4gJ2p1bmdsZSc7XG4gICAgY2FzZSAnVCc6XG4gICAgICByZXR1cm4gJ3RlbXBsZSc7XG4gICAgY2FzZSAnUCc6XG4gICAgICByZXR1cm4gJ3BhZGR5JztcbiAgICBjYXNlICdDJzpcbiAgICAgIHJldHVybiAnY2FuYWwnO1xuICAgIGNhc2UgJ0InOlxuICAgICAgcmV0dXJuICdiYXJheSc7XG4gICAgY2FzZSAnUyc6XG4gICAgICByZXR1cm4gJ3NsdWljZSc7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiAnbWVhZG93JztcbiAgfVxufVxuIiwgImltcG9ydCB7IGxvYWRTdGF0ZSwgcmVnaXN0ZXJBdXRvU2F2ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQge1xuICBGRVNUSVZBTF9NT1JBTEVfUkVRLFxuICBGRVNUSVZBTF9XQVRFUl9SRVEsXG4gIEhBUlZFU1RfR09BTF9QRVJfWUVBUixcbiAgT0ZGRVJJTkdfV0FURVJfQ09TVCxcbiAgVE9PTF9ISU5UUyxcbn0gZnJvbSAnLi9jb25zdGFudHMnO1xuaW1wb3J0IHR5cGUgeyBBbmdrb3JBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBBbmdrb3JTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgR2FtZVN0YXRlU25hcHNob3QsIFNhdmVSZWNvcmQsIFRvb2xJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdhbmdrb3JfcmVjb3Jkc192MSc7XG5jb25zdCBERUZBVUxUX1JFQ09SRDogU2F2ZVJlY29yZCA9IHtcbiAgc2NoZW1hVmVyc2lvbjogMSxcbiAgYmVzdFBvcHVsYXRpb246IDE4MCxcbiAgYmVzdEhhcnZlc3RzOiAwLFxuICBiZXN0WWVhcjogMSxcbn07XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IEFuZ2tvclNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEFuZ2tvckF1ZGlvO1xuICBwcml2YXRlIG9uU3RhcnRDYjogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlc3RhcnRDYjogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIGh1ZFJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJvb3QnKSE7XG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaGVscE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG5cbiAgcHJpdmF0ZSBzdGF0SGFydmVzdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1oYXJ2ZXN0cycpITtcbiAgcHJpdmF0ZSBzdGF0UG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtcG9wJykhO1xuICBwcml2YXRlIHN0YXRXYXRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXdhdGVyJykhO1xuICBwcml2YXRlIHN0YXRNb3JhbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1tb3JhbGUnKSE7XG4gIHByaXZhdGUgc3RhdFN0b25lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtc3RvbmUnKSE7XG5cbiAgcHJpdmF0ZSBzZWFzb25OYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYXNvbi1uYW1lJykhO1xuICBwcml2YXRlIHllYXJMYWJlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd5ZWFyLWxhYmVsJykhO1xuICBwcml2YXRlIHNlYXNvbkZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLWZpbGwnKSE7XG5cbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuSGVscCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGJ0bk9mZmVyaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1vZmZlcmluZycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkZlc3RpdmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1mZXN0aXZhbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGhpbnRQaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtcGlsbCcpITtcbiAgcHJpdmF0ZSBldmVudEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1iYW5uZXInKSE7XG5cbiAgcHJpdmF0ZSB0aXRsZUJlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtYmVzdCcpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5IZWxwQ2xvc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAtY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1kZXNjJykhO1xuICBwcml2YXRlIGVuZFN0YXRzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdGF0cycpITtcbiAgcHJpdmF0ZSBidG5Db250aW51ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGludWUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5FbmRSZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmQtcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgdG9vbEJ1dHRvbnM6IEhUTUxCdXR0b25FbGVtZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBiYW5uZXJUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByZWNvcmQ6IFNhdmVSZWNvcmQgPSB7IC4uLkRFRkFVTFRfUkVDT1JEIH07XG4gIHByaXZhdGUgdW5zdWJzY3JpYmVBdXRvU2F2ZTogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgc2ltOiBBbmdrb3JTaW11bGF0aW9uLFxuICAgIGF1ZGlvOiBBbmdrb3JBdWRpbyxcbiAgICBvblN0YXJ0OiAoKSA9PiB2b2lkLFxuICAgIG9uUmVzdGFydDogKCkgPT4gdm9pZFxuICApIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5vblN0YXJ0Q2IgPSBvblN0YXJ0O1xuICAgIHRoaXMub25SZXN0YXJ0Q2IgPSBvblJlc3RhcnQ7XG5cbiAgICB0aGlzLnRvb2xCdXR0b25zID0gQXJyYXkuZnJvbShcbiAgICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcjYnVpbGQtdG9vbGJhciAudG9vbC1idG4nKVxuICAgICk7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLmluaXRTdG9yYWdlKCk7XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIGluaXRTdG9yYWdlKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBsb2FkZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZVJlY29yZD4oU0FWRV9LRVksIERFRkFVTFRfUkVDT1JEKTtcbiAgICAgIGlmIChsb2FkZWQgJiYgdHlwZW9mIGxvYWRlZCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgdGhpcy5yZWNvcmQgPSB7XG4gICAgICAgICAgc2NoZW1hVmVyc2lvbjogMSxcbiAgICAgICAgICBiZXN0UG9wdWxhdGlvbjogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC5iZXN0UG9wdWxhdGlvbikgPyBsb2FkZWQuYmVzdFBvcHVsYXRpb24gOiAxODAsXG4gICAgICAgICAgYmVzdEhhcnZlc3RzOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkLmJlc3RIYXJ2ZXN0cykgPyBsb2FkZWQuYmVzdEhhcnZlc3RzIDogMCxcbiAgICAgICAgICBiZXN0WWVhcjogTnVtYmVyLmlzRmluaXRlKGxvYWRlZC5iZXN0WWVhcikgPyBsb2FkZWQuYmVzdFllYXIgOiAxLFxuICAgICAgICB9O1xuICAgICAgfVxuICAgICAgdGhpcy5yZW5kZXJCZXN0UmVjb3JkKCk7XG4gICAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmUgPSByZWdpc3RlckF1dG9TYXZlKFxuICAgICAgICAoKSA9PiAoeyBbU0FWRV9LRVldOiB0aGlzLmJ1aWxkQ3VycmVudFJlY29yZCgpIH0pLFxuICAgICAgICB7IGludGVydmFsTXM6IDEyMDAwIH1cbiAgICAgICk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBpZ25vcmUgc3RvcmFnZSBmYWlsdXJlXG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEN1cnJlbnRSZWNvcmQoKTogU2F2ZVJlY29yZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgdGhpcy5yZWNvcmQuYmVzdFBvcHVsYXRpb24gPSBNYXRoLm1heCh0aGlzLnJlY29yZC5iZXN0UG9wdWxhdGlvbiwgc25hcC5wb3B1bGF0aW9uKTtcbiAgICB0aGlzLnJlY29yZC5iZXN0SGFydmVzdHMgPSBNYXRoLm1heCh0aGlzLnJlY29yZC5iZXN0SGFydmVzdHMsIHNuYXAudG90YWxIYXJ2ZXN0cyk7XG4gICAgdGhpcy5yZWNvcmQuYmVzdFllYXIgPSBNYXRoLm1heCh0aGlzLnJlY29yZC5iZXN0WWVhciwgc25hcC55ZWFyKTtcbiAgICByZXR1cm4geyAuLi50aGlzLnJlY29yZCB9O1xuICB9XG5cbiAgcHVibGljIHBlcnNpc3RSZWNvcmQoKTogdm9pZCB7XG4gICAgY29uc3QgcmVjID0gdGhpcy5idWlsZEN1cnJlbnRSZWNvcmQoKTtcbiAgICBzYXZlU3RhdGUoU0FWRV9LRVksIHJlYykuY2F0Y2goKCkgPT4ge30pO1xuICAgIHRoaXMucmVuZGVyQmVzdFJlY29yZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCZXN0UmVjb3JkKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnJlY29yZC5iZXN0SGFydmVzdHMgPiAwIHx8IHRoaXMucmVjb3JkLmJlc3RQb3B1bGF0aW9uID4gMTgwKSB7XG4gICAgICB0aGlzLnRpdGxlQmVzdC50ZXh0Q29udGVudCA9IGBSb3lhbCBSZWNvcmQ6ICR7dGhpcy5yZWNvcmQuYmVzdFBvcHVsYXRpb259IFBvcHVsYXRpb24gXHUwMEI3ICR7dGhpcy5yZWNvcmQuYmVzdEhhcnZlc3RzfSBIYXJ2ZXN0cyBcdTAwQjcgWWVhciAke3RoaXMucmVjb3JkLmJlc3RZZWFyfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGl0bGVCZXN0LnRleHRDb250ZW50ID0gJyc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgMC42NSk7XG4gICAgICB0aGlzLm9uU3RhcnRDYigpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIHRoaXMuc2ltLnBhdXNlZCA9ICF0aGlzLnNpbS5wYXVzZWQ7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgMC41NSk7XG4gICAgICB0aGlzLnN5bmModGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5zaW0uc3BlZWQgPSB0aGlzLnNpbS5zcGVlZCA9PT0gMSA/IDIgOiAxO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNTUpO1xuICAgICAgdGhpcy5zeW5jKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnN5bmModGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgMC41NSk7XG4gICAgICB0aGlzLmhlbHBPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuSGVscENsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNTUpO1xuICAgICAgdGhpcy5oZWxwT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgMC42NSk7XG4gICAgICB0aGlzLm9uUmVzdGFydENiKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkNvbnRpbnVlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNik7XG4gICAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgICAgdGhpcy5zaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bkVuZFJlc3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgMC42NSk7XG4gICAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgICAgdGhpcy5vblJlc3RhcnRDYigpO1xuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy50b29sQnV0dG9ucykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0KCk7XG4gICAgICAgIGNvbnN0IHRvb2wgPSBidG4uZGF0YXNldC50b29sIGFzIFRvb2xJZDtcbiAgICAgICAgaWYgKHRvb2wpIHtcbiAgICAgICAgICB0aGlzLnNlbGVjdFRvb2wodG9vbCk7XG4gICAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNTUpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmJ0bk9mZmVyaW5nLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgaWYgKHRoaXMuc2ltLnRyaWdnZXJPZmZlcmluZygpKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnb2ZmZXJpbmcnLCAwLjg1LCAwLjAyKTtcbiAgICAgICAgdGhpcy5zeW5jKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5idG5GZXN0aXZhbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnQoKTtcbiAgICAgIGlmICh0aGlzLnNpbS50cmlnZ2VyRmVzdGl2YWwoKSkge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2Zlc3RpdmFsJywgMC45LCAwLjAyKTtcbiAgICAgICAgdGhpcy5zeW5jKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgc2hvcnRjdXRzXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZS5rZXkgPT09ICcxJykgdGhpcy5zZWxlY3RUb29sKCdjYW5hbCcpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICcyJykgdGhpcy5zZWxlY3RUb29sKCdiYXJheScpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICczJykgdGhpcy5zZWxlY3RUb29sKCdzbHVpY2UnKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnNCcpIHRoaXMuc2VsZWN0VG9vbCgnZHJlZGdlJyk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJzUnKSB0aGlzLnNlbGVjdFRvb2woJ2RlbW9saXNoJyk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJ3EnIHx8IGUua2V5ID09PSAnUScpIHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnRyaWdnZXJPZmZlcmluZygpKSB0aGlzLmF1ZGlvLnBsYXlTZngoJ29mZmVyaW5nJywgMC44NSwgMC4wMik7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnZScgfHwgZS5rZXkgPT09ICdFJykge1xuICAgICAgICBpZiAodGhpcy5zaW0udHJpZ2dlckZlc3RpdmFsKCkpIHRoaXMuYXVkaW8ucGxheVNmeCgnZmVzdGl2YWwnLCAwLjksIDAuMDIpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJyAnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0ucGF1c2VkID0gIXRoaXMuc2ltLnBhdXNlZDtcbiAgICAgICAgdGhpcy5zeW5jKHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgdGhpcy5oZWxwT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0VG9vbCh0b29sOiBUb29sSWQpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPSB0b29sO1xuICAgIGZvciAoY29uc3QgYnRuIG9mIHRoaXMudG9vbEJ1dHRvbnMpIHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIGJ0bi5kYXRhc2V0LnRvb2wgPT09IHRvb2wpO1xuICAgIH1cbiAgICB0aGlzLmhpbnRQaWxsLnRleHRDb250ZW50ID0gVE9PTF9ISU5UU1t0b29sXTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93QmFubmVyKG1lc3NhZ2U6IHN0cmluZywgc2V2ZXJpdHk6ICdpbmZvJyB8ICdhbGVydCcgfCAnY2VsZWJyYXRlJyA9ICdpbmZvJyk6IHZvaWQge1xuICAgIHRoaXMuZXZlbnRCYW5uZXIudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnYWxlcnQnLCAnY2VsZWJyYXRlJyk7XG4gICAgaWYgKHNldmVyaXR5ID09PSAnYWxlcnQnKSB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2FsZXJ0Jyk7XG4gICAgaWYgKHNldmVyaXR5ID09PSAnY2VsZWJyYXRlJykgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QuYWRkKCdjZWxlYnJhdGUnKTtcbiAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcblxuICAgIGlmICh0aGlzLmJhbm5lclRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5iYW5uZXJUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy5iYW5uZXJUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSwgNDQwMCk7XG4gIH1cblxuICBwdWJsaWMgc2hvd0VuZE1vZGFsKG1vZGU6ICd0cml1bXBoJyB8ICdnYW1lb3ZlcicsIHNuYXA6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5wZXJzaXN0UmVjb3JkKCk7XG4gICAgaWYgKG1vZGUgPT09ICd0cml1bXBoJykge1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdSb3lhbCBUcml1bXBoIG9mIEFuZ2tvciEnO1xuICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1lvdXIgYmFyYXkgcmVzZXJ2b2lycyBhbmQgc2x1aWNld2F5cyBoYXZlIGNvbnF1ZXJlZCBib3RoIG1vbnNvb24gZmxvb2RzIGFuZCBkcnktc2Vhc29uIGRyb3VnaHQsIHVuaXRpbmcgdGhlIEtobWVyIEVtcGlyZSBpbiBnb2xkZW4gYWJ1bmRhbmNlLic7XG4gICAgICB0aGlzLmJ0bkNvbnRpbnVlLmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnVGhlIFNsdWljZXMgUnVuIERyeSc7XG4gICAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnQ2l0aXplbiBtb3JhbGUgZmVsbCB0byB6ZXJvLiBDYXB0dXJlIG1vcmUgd2V0LXNlYXNvbiBtb25zb29uIHdhdGVyIGluIEJhcmF5IHJlc2Vydm9pcnMsIGNsZWFyIGhlYXZ5IHNpbHQsIGFuZCBrZWVwIHRoZSBUZW1wbGUgbW9hdHMgZmxvd2luZy4nO1xuICAgICAgdGhpcy5idG5Db250aW51ZS5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgfVxuICAgIHRoaXMuZW5kU3RhdHMudGV4dENvbnRlbnQgPSBgWWVhciAke3NuYXAueWVhcn0gXHUwMEI3IFBvcHVsYXRpb24gJHtzbmFwLnBvcHVsYXRpb259IFx1MDBCNyBUb3RhbCBIYXJ2ZXN0cyAke3NuYXAudG90YWxIYXJ2ZXN0c30gXHUwMEI3IFNjb3JlICR7c25hcC5zY29yZX1gO1xuICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgc3luYyhzbmFwOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzVGl0bGUgPSBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJztcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgIWlzVGl0bGUpO1xuICAgIHRoaXMuaHVkUm9vdC5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgaXNUaXRsZSk7XG5cbiAgICBpZiAoaXNUaXRsZSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zdGF0SGFydmVzdHMudGV4dENvbnRlbnQgPSBgJHtzbmFwLmhhcnZlc3RzVGhpc1llYXJ9IC8gJHtIQVJWRVNUX0dPQUxfUEVSX1lFQVJ9YDtcbiAgICB0aGlzLnN0YXRIYXJ2ZXN0cy5jbGFzc05hbWUgPVxuICAgICAgc25hcC5oYXJ2ZXN0c1RoaXNZZWFyID49IEhBUlZFU1RfR09BTF9QRVJfWUVBUlxuICAgICAgICA/ICdzdGF0LXZhbHVlIGVtZXJhbGQnXG4gICAgICAgIDogJ3N0YXQtdmFsdWUgZ29sZCc7XG5cbiAgICB0aGlzLnN0YXRQb3AudGV4dENvbnRlbnQgPSBgJHtzbmFwLnBvcHVsYXRpb259YDtcbiAgICB0aGlzLnN0YXRXYXRlci50ZXh0Q29udGVudCA9IGAke3NuYXAud2F0ZXJSZXNlcnZlc31gO1xuICAgIHRoaXMuc3RhdE1vcmFsZS50ZXh0Q29udGVudCA9IGAke3NuYXAubW9yYWxlfSVgO1xuICAgIHRoaXMuc3RhdE1vcmFsZS5jbGFzc05hbWUgPVxuICAgICAgc25hcC5tb3JhbGUgPD0gMzBcbiAgICAgICAgPyAnc3RhdC12YWx1ZSBkYW5nZXInXG4gICAgICAgIDogc25hcC5tb3JhbGUgPj0gNjVcbiAgICAgICAgICA/ICdzdGF0LXZhbHVlIGVtZXJhbGQnXG4gICAgICAgICAgOiAnc3RhdC12YWx1ZSBnb2xkJztcbiAgICB0aGlzLnN0YXRTdG9uZS50ZXh0Q29udGVudCA9IGAke3NuYXAuc3RvbmV9YDtcblxuICAgIHRoaXMuc2Vhc29uTmFtZS50ZXh0Q29udGVudCA9IHNuYXAuc2Vhc29uTmFtZTtcbiAgICB0aGlzLnllYXJMYWJlbC50ZXh0Q29udGVudCA9IGBZZWFyICR7c25hcC55ZWFyfWA7XG4gICAgdGhpcy5zZWFzb25GaWxsLnN0eWxlLndpZHRoID0gYCR7TWF0aC5yb3VuZChzbmFwLnllYXJQcm9ncmVzcyAqIDEwMCl9JWA7XG5cbiAgICB0aGlzLmJ0blBhdXNlLnRleHRDb250ZW50ID0gc25hcC5wYXVzZWQgPyAnXHUyNUI2JyA6ICdJSSc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnBhdXNlZCk7XG4gICAgdGhpcy5idG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3NuYXAuc3BlZWR9eGA7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkID09PSAyKTtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdNVVRFJyA6ICdTRlgnO1xuICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSk7XG5cbiAgICAvLyBPZmZlcmluZyBidXR0b24gc3RhdGVcbiAgICBjb25zdCBjYW5PZmZlciA9IHNuYXAud2F0ZXJSZXNlcnZlcyA+PSBPRkZFUklOR19XQVRFUl9DT1NUICYmIHNuYXAub2ZmZXJpbmdDb29sZG93biA8PSAwO1xuICAgIHRoaXMuYnRuT2ZmZXJpbmcuZGlzYWJsZWQgPSAhY2FuT2ZmZXI7XG4gICAgdGhpcy5idG5PZmZlcmluZy5jbGFzc0xpc3QudG9nZ2xlKCdyZWFkeScsIGNhbk9mZmVyKTtcbiAgICBjb25zdCBvZmZlclN1YiA9IHRoaXMuYnRuT2ZmZXJpbmcucXVlcnlTZWxlY3RvcignLnRvb2wtY29zdCcpO1xuICAgIGlmIChvZmZlclN1Yikge1xuICAgICAgb2ZmZXJTdWIudGV4dENvbnRlbnQgPVxuICAgICAgICBzbmFwLm9mZmVyaW5nQ29vbGRvd24gPiAwID8gYCR7c25hcC5vZmZlcmluZ0Nvb2xkb3dufXNgIDogYCR7T0ZGRVJJTkdfV0FURVJfQ09TVH0gV2F0ZXJgO1xuICAgIH1cblxuICAgIC8vIEZlc3RpdmFsIGJ1dHRvbiBzdGF0ZVxuICAgIGNvbnN0IGNhbkZlc3QgPVxuICAgICAgc25hcC53YXRlclJlc2VydmVzID49IEZFU1RJVkFMX1dBVEVSX1JFUSAmJlxuICAgICAgc25hcC5tb3JhbGUgPj0gRkVTVElWQUxfTU9SQUxFX1JFUSAmJlxuICAgICAgc25hcC5mZXN0aXZhbENvb2xkb3duIDw9IDA7XG4gICAgdGhpcy5idG5GZXN0aXZhbC5kaXNhYmxlZCA9ICFjYW5GZXN0O1xuICAgIHRoaXMuYnRuRmVzdGl2YWwuY2xhc3NMaXN0LnRvZ2dsZSgncmVhZHknLCBjYW5GZXN0KTtcbiAgICBjb25zdCBmZXN0U3ViID0gdGhpcy5idG5GZXN0aXZhbC5xdWVyeVNlbGVjdG9yKCcudG9vbC1jb3N0Jyk7XG4gICAgaWYgKGZlc3RTdWIpIHtcbiAgICAgIGZlc3RTdWIudGV4dENvbnRlbnQgPVxuICAgICAgICBzbmFwLmZlc3RpdmFsQWN0aXZlXG4gICAgICAgICAgPyAnUmFjaW5nISdcbiAgICAgICAgICA6IHNuYXAuZmVzdGl2YWxDb29sZG93biA+IDBcbiAgICAgICAgICAgID8gYCR7c25hcC5mZXN0aXZhbENvb2xkb3dufXNgXG4gICAgICAgICAgICA6IGAke0ZFU1RJVkFMX1dBVEVSX1JFUX1XIFx1MDBCNyAke0ZFU1RJVkFMX01PUkFMRV9SRVF9JU1gO1xuICAgIH1cblxuICAgIC8vIEtlZXAgdG9vbCBoaWdobGlnaHQgaW4gc3luYyBpZiBjaGFuZ2VkIHZpYSB3aW5kb3cuZ2FtZVxuICAgIGZvciAoY29uc3QgYnRuIG9mIHRoaXMudG9vbEJ1dHRvbnMpIHtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdzZWxlY3RlZCcsIGJ0bi5kYXRhc2V0LnRvb2wgPT09IHNuYXAuc2VsZWN0ZWRUb29sKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLnVuc3Vic2NyaWJlQXV0b1NhdmU/LigpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgR1JJRF9DT0xTLCBHUklEX1JPV1MgfSBmcm9tICcuLi9jb25zdGFudHMnO1xuaW1wb3J0IHR5cGUgeyBBbmdrb3JBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4uL2h1ZCc7XG5pbXBvcnQgdHlwZSB7IEFuZ2tvclNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgVGlsZURhdGEgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBGbG9hdGluZ0xhYmVsIHtcbiAgdGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgUmFpbkRyb3Age1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbGVuOiBudW1iZXI7XG4gIHNwZWVkOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBBbmdrb3JTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogQW5na29yU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBhdWRpbyE6IEFuZ2tvckF1ZGlvO1xuICBwcml2YXRlIGh1ZCE6IEh1ZENvbnRyb2xsZXI7XG5cbiAgcHJpdmF0ZSBiZ1RpbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSBjYW5hbEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBvdmVybGF5R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHdlYXRoZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgaG92ZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSB0aWxlU3ByaXRlczogKFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IG51bGwpW11bXSA9IFtdO1xuICBwcml2YXRlIGJvYXRTcHJpdGVzOiBNYXA8bnVtYmVyLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIGZsb2F0aW5nTGFiZWxzOiBGbG9hdGluZ0xhYmVsW10gPSBbXTtcbiAgcHJpdmF0ZSByYWluRHJvcHM6IFJhaW5Ecm9wW10gPSBbXTtcblxuICBwcml2YXRlIGdyaWRPcmlnaW5YID0gMDtcbiAgcHJpdmF0ZSBncmlkT3JpZ2luWSA9IDA7XG4gIHByaXZhdGUgdGlsZVNpemUgPSA1NjtcblxuICBwcml2YXRlIGhvdmVyQ29sID0gLTE7XG4gIHByaXZhdGUgaG92ZXJSb3cgPSAtMTtcbiAgcHJpdmF0ZSBpc1BvaW50ZXJEb3duID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdERyYWdLZXkgPSAnJztcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG4gIHByaXZhdGUgaHVkU3luY0FjY3VtID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0FuZ2tvclNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXREZXBlbmRlbmNpZXMoc2ltOiBBbmdrb3JTaW11bGF0aW9uLCBhdWRpbzogQW5na29yQXVkaW8sIGh1ZDogSHVkQ29udHJvbGxlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLmh1ZCA9IGh1ZDtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGVycmFpbicsICdhc3NldHMvYmFja2dyb3VuZHMvYW5na29yX3RlcnJhaW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0ZW1wbGVfaHViJywgJ2Fzc2V0cy9zcHJpdGVzL3RlbXBsZV9odWIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYXJheV9iYXNpbicsICdhc3NldHMvc3ByaXRlcy9iYXJheV9iYXNpbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NsdWljZV9nYXRlJywgJ2Fzc2V0cy9zcHJpdGVzL3NsdWljZV9nYXRlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmljZV9wYWRkeScsICdhc3NldHMvc3ByaXRlcy9yaWNlX3BhZGR5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmljZV9wYWRkeV9yaXBlJywgJ2Fzc2V0cy9zcHJpdGVzL3JpY2VfcGFkZHlfcmlwZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2p1bmdsZV9jYW5vcHknLCAnYXNzZXRzL3Nwcml0ZXMvanVuZ2xlX2Nhbm9weS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Zlc3RpdmFsX2JvYXQnLCAnYXNzZXRzL3Nwcml0ZXMvZmVzdGl2YWxfYm9hdC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy50aWxlU3ByaXRlcyA9IEFycmF5LmZyb20oeyBsZW5ndGg6IEdSSURfUk9XUyB9LCAoKSA9PiBuZXcgQXJyYXkoR1JJRF9DT0xTKS5maWxsKG51bGwpKTtcbiAgICB0aGlzLmJvYXRTcHJpdGVzID0gbmV3IE1hcCgpO1xuICAgIHRoaXMuZmxvYXRpbmdMYWJlbHMgPSBbXTtcbiAgICB0aGlzLnJhaW5Ecm9wcyA9IFtdO1xuICAgIHRoaXMuaXNQb2ludGVyRG93biA9IGZhbHNlO1xuICAgIHRoaXMubGFzdERyYWdLZXkgPSAnJztcbiAgICB0aGlzLmhvdmVyQ29sID0gLTE7XG4gICAgdGhpcy5ob3ZlclJvdyA9IC0xO1xuXG4gICAgLy8gU2VhbWxlc3MgbHVzaCBBbmdrb3IgdmFsbGV5IG1lYWRvdyBiYWNrZ3JvdW5kXG4gICAgdGhpcy5iZ1RpbGUgPSB0aGlzLmFkZC50aWxlU3ByaXRlKDAsIDAsIHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0LCAndGVycmFpbicpO1xuICAgIHRoaXMuYmdUaWxlLnNldE9yaWdpbigwLCAwKTtcbiAgICB0aGlzLmJnVGlsZS5zZXRUaWxlU2NhbGUoMC4zMiwgMC4zMik7XG4gICAgdGhpcy5iZ1RpbGUuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBEeW5hbWljIGNhbmFscywgcml2ZXIgc291cmNlcywgbG90dXMgbW9hdHMsIHdhdGVyIGZpbGxzXG4gICAgdGhpcy5jYW5hbEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyBCdWlsZCBzdGF0aWMvZHluYW1pYyByYXN0ZXIgdGlsZSBzcHJpdGVzIGxheWVyIChkZXB0aCA0KVxuICAgIHRoaXMucmVidWlsZFRpbGVTcHJpdGVzKCk7XG5cbiAgICAvLyBPdmVybGF5IGdyYXBoaWNzOiBzaWx0IGJ1aWxkdXAsIGZsb29kIHJpcHBsZXMsIHNsdWljZSBiYWRnZXMsIHBhZGR5IHByb2dyZXNzIGJhcnMgKGRlcHRoIDcpXG4gICAgdGhpcy5vdmVybGF5R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg3KTtcblxuICAgIC8vIEhvdmVyIGhpZ2hsaWdodCAoZGVwdGggOSlcbiAgICB0aGlzLmhvdmVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg5KTtcblxuICAgIC8vIFdlYXRoZXIgKG1vbnNvb24gcmFpbiBzdHJlYWtzICYgc3VubGlnaHQgdGludCkgKGRlcHRoIDEyKVxuICAgIHRoaXMud2VhdGhlckdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTIpO1xuXG4gICAgLy8gSW5pdCByYWluIGRyb3BzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2NDsgaSsrKSB7XG4gICAgICB0aGlzLnJhaW5Ecm9wcy5wdXNoKHtcbiAgICAgICAgeDogTWF0aC5yYW5kb20oKSAqIDE0MDAsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiA4MDAsXG4gICAgICAgIGxlbjogMTQgKyBNYXRoLnJhbmRvbSgpICogMTYsXG4gICAgICAgIHNwZWVkOiA0NDAgKyBNYXRoLnJhbmRvbSgpICogMjIwLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gTGF5b3V0ICYgcmVzaXplIGxpc3RlbmVyXG4gICAgdGhpcy51cGRhdGVMYXlvdXQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIGNvbnN0IG9uUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLnVwZGF0ZUxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgfSk7XG5cbiAgICAvLyBQb2ludGVyIGlucHV0XG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGNvbnN0IGNlbGwgPSB0aGlzLnNjcmVlblRvR3JpZChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICB0aGlzLmhvdmVyQ29sID0gY2VsbC5jb2w7XG4gICAgICB0aGlzLmhvdmVyUm93ID0gY2VsbC5yb3c7XG4gICAgICBpZiAodGhpcy5pc1BvaW50ZXJEb3duICYmIGNlbGwuY29sID49IDAgJiYgY2VsbC5yb3cgPj0gMCkge1xuICAgICAgICBjb25zdCBrZXkgPSBgJHtjZWxsLmNvbH0sJHtjZWxsLnJvd31gO1xuICAgICAgICBpZiAoa2V5ICE9PSB0aGlzLmxhc3REcmFnS2V5KSB7XG4gICAgICAgICAgdGhpcy5sYXN0RHJhZ0tleSA9IGtleTtcbiAgICAgICAgICB0aGlzLmhhbmRsZVRpbGVJbnRlcmFjdGlvbihjZWxsLmNvbCwgY2VsbC5yb3csIHRydWUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydCgpO1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5zY3JlZW5Ub0dyaWQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgdGhpcy5ob3ZlckNvbCA9IGNlbGwuY29sO1xuICAgICAgdGhpcy5ob3ZlclJvdyA9IGNlbGwucm93O1xuICAgICAgaWYgKGNlbGwuY29sID49IDAgJiYgY2VsbC5yb3cgPj0gMCkge1xuICAgICAgICB0aGlzLmlzUG9pbnRlckRvd24gPSB0cnVlO1xuICAgICAgICB0aGlzLmxhc3REcmFnS2V5ID0gYCR7Y2VsbC5jb2x9LCR7Y2VsbC5yb3d9YDtcbiAgICAgICAgdGhpcy5oYW5kbGVUaWxlSW50ZXJhY3Rpb24oY2VsbC5jb2wsIGNlbGwucm93LCBmYWxzZSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVydXAnLCAoKSA9PiB7XG4gICAgICB0aGlzLmlzUG9pbnRlckRvd24gPSBmYWxzZTtcbiAgICAgIHRoaXMubGFzdERyYWdLZXkgPSAnJztcbiAgICB9KTtcblxuICAgIHRoaXMuaHVkLnN5bmModGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gIH1cblxuICBwdWJsaWMgcmVidWlsZFRpbGVTcHJpdGVzKCk6IHZvaWQge1xuICAgIC8vIENsZWFyIGV4aXN0aW5nIHNwcml0ZXNcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIHRoaXMudGlsZVNwcml0ZXNbcl0/LltjXT8uZGVzdHJveSgpO1xuICAgICAgICBpZiAodGhpcy50aWxlU3ByaXRlc1tyXSkgdGhpcy50aWxlU3ByaXRlc1tyXVtjXSA9IG51bGw7XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLmJvYXRTcHJpdGVzLnZhbHVlcygpKSBzLmRlc3Ryb3koKTtcbiAgICB0aGlzLmJvYXRTcHJpdGVzLmNsZWFyKCk7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIHRoaXMuc3luY1RpbGVTcHJpdGUoYywgcik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVGlsZVNwcml0ZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB0aWxlID0gdGhpcy5zaW0uZ2V0VGlsZShjb2wsIHJvdyk7XG4gICAgaWYgKCF0aWxlKSByZXR1cm47XG5cbiAgICBjb25zdCBleGlzdGluZyA9IHRoaXMudGlsZVNwcml0ZXNbcm93XVtjb2xdO1xuICAgIGxldCBkZXNpcmVkS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgICBpZiAodGlsZS50eXBlID09PSAndGVtcGxlJykgZGVzaXJlZEtleSA9ICd0ZW1wbGVfaHViJztcbiAgICBlbHNlIGlmICh0aWxlLnR5cGUgPT09ICdiYXJheScpIGRlc2lyZWRLZXkgPSAnYmFyYXlfYmFzaW4nO1xuICAgIGVsc2UgaWYgKHRpbGUudHlwZSA9PT0gJ3NsdWljZScpIGRlc2lyZWRLZXkgPSAnc2x1aWNlX2dhdGUnO1xuICAgIGVsc2UgaWYgKHRpbGUudHlwZSA9PT0gJ3BhZGR5JykgZGVzaXJlZEtleSA9IHRpbGUuZ3Jvd3RoID49IDcyID8gJ3JpY2VfcGFkZHlfcmlwZScgOiAncmljZV9wYWRkeSc7XG4gICAgZWxzZSBpZiAodGlsZS50eXBlID09PSAnanVuZ2xlJykgZGVzaXJlZEtleSA9ICdqdW5nbGVfY2Fub3B5JztcblxuICAgIGlmICghZGVzaXJlZEtleSkge1xuICAgICAgaWYgKGV4aXN0aW5nKSB7XG4gICAgICAgIGV4aXN0aW5nLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy50aWxlU3ByaXRlc1tyb3ddW2NvbF0gPSBudWxsO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHBvcyA9IHRoaXMuZ3JpZFRvU2NyZWVuQ2VudGVyKGNvbCwgcm93KTtcbiAgICBjb25zdCBzY2FsZUZhY3RvciA9XG4gICAgICB0aWxlLnR5cGUgPT09ICdqdW5nbGUnXG4gICAgICAgID8gKHRoaXMudGlsZVNpemUgKiAxLjE4KSAvIDI1NlxuICAgICAgICA6IHRpbGUudHlwZSA9PT0gJ3RlbXBsZSdcbiAgICAgICAgICA/ICh0aGlzLnRpbGVTaXplICogMS4wOCkgLyAyNTZcbiAgICAgICAgICA6ICh0aGlzLnRpbGVTaXplICogMC45NikgLyAyNTY7XG5cbiAgICBpZiAoZXhpc3RpbmcpIHtcbiAgICAgIGlmIChleGlzdGluZy50ZXh0dXJlLmtleSAhPT0gZGVzaXJlZEtleSkge1xuICAgICAgICBleGlzdGluZy5zZXRUZXh0dXJlKGRlc2lyZWRLZXkpO1xuICAgICAgfVxuICAgICAgZXhpc3Rpbmcuc2V0UG9zaXRpb24ocG9zLngsIHBvcy55KTtcbiAgICAgIGV4aXN0aW5nLnNldFNjYWxlKHNjYWxlRmFjdG9yKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgaW1nID0gdGhpcy5hZGQuaW1hZ2UocG9zLngsIHBvcy55LCBkZXNpcmVkS2V5KTtcbiAgICAgIGltZy5zZXREZXB0aCh0aWxlLnR5cGUgPT09ICd0ZW1wbGUnIHx8IHRpbGUudHlwZSA9PT0gJ2p1bmdsZScgPyA1IDogNCk7XG4gICAgICBpbWcuc2V0U2NhbGUoc2NhbGVGYWN0b3IpO1xuICAgICAgdGhpcy50aWxlU3ByaXRlc1tyb3ddW2NvbF0gPSBpbWc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVMYXlvdXQodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmdUaWxlKSByZXR1cm47XG4gICAgdGhpcy5iZ1RpbGUuc2V0U2l6ZSh3LCBoKTtcblxuICAgIC8vIFJlc2VydmUgc2FmZSB0b3AgJiBib3R0b20gbWFyZ2lucyBmb3IgSFVEXG4gICAgY29uc3QgaXNDb21wYWN0ID0gdyA8PSA5MjAgfHwgaCA8PSA0ODA7XG4gICAgY29uc3QgdG9wU2FmZSA9IGlzQ29tcGFjdCA/IDU0IDogNzQ7XG4gICAgY29uc3QgYm90dG9tU2FmZSA9IGlzQ29tcGFjdCA/IDYyIDogNzY7XG4gICAgY29uc3Qgc2lkZVBhZCA9IGlzQ29tcGFjdCA/IDEyIDogMjQ7XG5cbiAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgyMDAsIHcgLSBzaWRlUGFkICogMik7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMTYwLCBoIC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuXG4gICAgdGhpcy50aWxlU2l6ZSA9IE1hdGguZmxvb3IoTWF0aC5taW4oYXZhaWxXIC8gR1JJRF9DT0xTLCBhdmFpbEggLyBHUklEX1JPV1MpKTtcbiAgICBjb25zdCBncmlkVyA9IHRoaXMudGlsZVNpemUgKiBHUklEX0NPTFM7XG4gICAgY29uc3QgZ3JpZEggPSB0aGlzLnRpbGVTaXplICogR1JJRF9ST1dTO1xuXG4gICAgdGhpcy5ncmlkT3JpZ2luWCA9IE1hdGguZmxvb3IoKHcgLSBncmlkVykgLyAyKTtcbiAgICB0aGlzLmdyaWRPcmlnaW5ZID0gTWF0aC5mbG9vcih0b3BTYWZlICsgKGF2YWlsSCAtIGdyaWRIKSAvIDIpO1xuXG4gICAgLy8gUmVwb3NpdGlvbiBhbGwgdGlsZSBzcHJpdGVzXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICB0aGlzLnN5bmNUaWxlU3ByaXRlKGMsIHIpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ3JpZFRvU2NyZWVuQ2VudGVyKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMuZ3JpZE9yaWdpblggKyAoY29sICsgMC41KSAqIHRoaXMudGlsZVNpemUsXG4gICAgICB5OiB0aGlzLmdyaWRPcmlnaW5ZICsgKHJvdyArIDAuNSkgKiB0aGlzLnRpbGVTaXplLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNjcmVlblRvR3JpZCh4OiBudW1iZXIsIHk6IG51bWJlcik6IHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGNvbCA9IE1hdGguZmxvb3IoKHggLSB0aGlzLmdyaWRPcmlnaW5YKSAvIHRoaXMudGlsZVNpemUpO1xuICAgIGNvbnN0IHJvdyA9IE1hdGguZmxvb3IoKHkgLSB0aGlzLmdyaWRPcmlnaW5ZKSAvIHRoaXMudGlsZVNpemUpO1xuICAgIGlmIChjb2wgPCAwIHx8IGNvbCA+PSBHUklEX0NPTFMgfHwgcm93IDwgMCB8fCByb3cgPj0gR1JJRF9ST1dTKSB7XG4gICAgICByZXR1cm4geyBjb2w6IC0xLCByb3c6IC0xIH07XG4gICAgfVxuICAgIHJldHVybiB7IGNvbCwgcm93IH07XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVRpbGVJbnRlcmFjdGlvbihjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIGlzRHJhZzogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLmFwcGx5VG9vbChjb2wsIHJvdywgdGhpcy5zaW0uc2VsZWN0ZWRUb29sLCBpc0RyYWcpO1xuICAgIGlmICghcmVzLm9rKSB7XG4gICAgICBpZiAocmVzLmFjdGlvbiA9PT0gJ25vX3N0b25lJyAmJiAhaXNEcmFnICYmIHJlcy5tZXNzYWdlKSB7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoY29sLCByb3csIHJlcy5tZXNzYWdlLCAnI2ZmOWM4YScpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuc3luY1RpbGVTcHJpdGUoY29sLCByb3cpO1xuXG4gICAgaWYgKHJlcy5hY3Rpb24gPT09ICdidWlsZF9jYW5hbCcpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2FuYWwnLCAwLjY1KTtcbiAgICB9IGVsc2UgaWYgKHJlcy5hY3Rpb24gPT09ICdidWlsZF9iYXJheScgfHwgcmVzLmFjdGlvbiA9PT0gJ2J1aWxkX3NsdWljZScpIHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncGxhY2UnLCAwLjc4KTtcbiAgICB9IGVsc2UgaWYgKHJlcy5hY3Rpb24gPT09ICd0b2dnbGVfc2x1aWNlJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzbHVpY2UnLCAwLjc1KTtcbiAgICB9IGVsc2UgaWYgKHJlcy5hY3Rpb24gPT09ICdkcmVkZ2UnKSB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2RyZWRnZScsIDAuNzIpO1xuICAgIH0gZWxzZSBpZiAocmVzLmFjdGlvbiA9PT0gJ2RlbW9saXNoJykge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdkZW1vbGlzaCcsIDAuNjgpO1xuICAgIH1cblxuICAgIGlmIChyZXMubWVzc2FnZSkge1xuICAgICAgY29uc3QgY29sb3IgPVxuICAgICAgICByZXMuYWN0aW9uID09PSAndG9nZ2xlX3NsdWljZSdcbiAgICAgICAgICA/ICcjNmVlN2ViJ1xuICAgICAgICAgIDogcmVzLmFjdGlvbiA9PT0gJ2RyZWRnZSdcbiAgICAgICAgICAgID8gJyM4ZWY1YTgnXG4gICAgICAgICAgICA6ICcjZjZkNjdhJztcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoY29sLCByb3csIHJlcy5tZXNzYWdlLCBjb2xvcik7XG4gICAgfVxuXG4gICAgdGhpcy5odWQuc3luYyh0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25GbG9hdGluZ1RleHQoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCBtc2c6IHN0cmluZywgY29sb3IgPSAnI2Y0ZWJkMCcpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5mbG9hdGluZ0xhYmVscy5sZW5ndGggPj0gNSkge1xuICAgICAgY29uc3Qgb2xkZXN0ID0gdGhpcy5mbG9hdGluZ0xhYmVscy5zaGlmdCgpO1xuICAgICAgb2xkZXN0Py50ZXh0LmRlc3Ryb3koKTtcbiAgICB9XG4gICAgY29uc3QgcG9zID0gdGhpcy5ncmlkVG9TY3JlZW5DZW50ZXIoY29sLCByb3cpO1xuICAgIGNvbnN0IHRleHQgPSB0aGlzLmFkZC50ZXh0KHBvcy54LCBwb3MueSAtIHRoaXMudGlsZVNpemUgKiAwLjI1LCBtc2csIHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6IGAke01hdGgubWF4KDEzLCBNYXRoLnJvdW5kKHRoaXMudGlsZVNpemUgKiAwLjI1KSl9cHhgLFxuICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICBjb2xvcixcbiAgICAgIHN0cm9rZTogJyMxMjE4MTAnLFxuICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgIH0pO1xuICAgIHRleHQuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgxNCk7XG4gICAgdGhpcy5mbG9hdGluZ0xhYmVscy5wdXNoKHsgdGV4dCwgdnk6IC0zNCwgbGlmZTogMCwgbWF4TGlmZTogMS4yNSB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YU1zIC8gMTAwMCk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIHRoaXMucHJvY2Vzc1NpbUV2ZW50cygpO1xuXG4gICAgLy8gVXBkYXRlIHBhZGR5IHJpcGUgdGV4dHVyZSBzd2FwcyAmIHZpc3VhbCByZW5kZXJpbmdcbiAgICB0aGlzLnJlbmRlcldhdGVyd2F5cygpO1xuICAgIHRoaXMucmVuZGVyT3ZlcmxheXMoKTtcbiAgICB0aGlzLnJlbmRlckJvYXRzKCk7XG4gICAgdGhpcy5yZW5kZXJIb3ZlcigpO1xuICAgIHRoaXMucmVuZGVyV2VhdGhlcihkdCk7XG4gICAgdGhpcy51cGRhdGVGbG9hdGluZ0xhYmVscyhkdCk7XG5cbiAgICB0aGlzLmh1ZFN5bmNBY2N1bSArPSBkdDtcbiAgICBpZiAodGhpcy5odWRTeW5jQWNjdW0gPj0gMC4xMikge1xuICAgICAgdGhpcy5odWRTeW5jQWNjdW0gPSAwO1xuICAgICAgdGhpcy5odWQuc3luYyh0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHByb2Nlc3NTaW1FdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3QgZXZlbnRzID0gdGhpcy5zaW0uZHJhaW5FdmVudHMoKTtcbiAgICBmb3IgKGNvbnN0IGV2IG9mIGV2ZW50cykge1xuICAgICAgaWYgKGV2LnR5cGUgPT09ICdoYXJ2ZXN0Jykge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2hhcnZlc3QnLCAwLjYyLCAwLjA1KTtcbiAgICAgICAgaWYgKGV2LnNldmVyaXR5ID09PSAnY2VsZWJyYXRlJykge1xuICAgICAgICAgIGlmIChldi5jb2wgIT09IHVuZGVmaW5lZCAmJiBldi5yb3cgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChldi5jb2wsIGV2LnJvdywgJ1JveWFsIEhhcnZlc3QhJywgJyNmZmUwNjYnKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5odWQuc2hvd0Jhbm5lcihldi5tZXNzYWdlLCAnY2VsZWJyYXRlJyk7XG4gICAgICAgICAgdGhpcy5odWQucGVyc2lzdFJlY29yZCgpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGV2LnR5cGUgPT09ICdmbG9vZCcpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdmbG9vZCcsIDAuNjUpO1xuICAgICAgICB0aGlzLmh1ZC5zaG93QmFubmVyKGV2Lm1lc3NhZ2UsICdhbGVydCcpO1xuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnc2lsdF9zdXJnZScpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdmbG9vZCcsIDAuNTUpO1xuICAgICAgICB0aGlzLmh1ZC5zaG93QmFubmVyKGV2Lm1lc3NhZ2UsICdhbGVydCcpO1xuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnc2lsdF9jbGVhcmVkJyB8fCBldi50eXBlID09PSAneWVhcl9jb21wbGV0ZScgfHwgZXYudHlwZSA9PT0gJ29mZmVyaW5nJyB8fCBldi50eXBlID09PSAnZmVzdGl2YWwnKSB7XG4gICAgICAgIHRoaXMuaHVkLnNob3dCYW5uZXIoZXYubWVzc2FnZSwgZXYuc2V2ZXJpdHkgPz8gJ2luZm8nKTtcbiAgICAgICAgaWYgKGV2LnR5cGUgPT09ICd5ZWFyX2NvbXBsZXRlJykgdGhpcy5odWQucGVyc2lzdFJlY29yZCgpO1xuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAndHJpdW1waCcpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdmZXN0aXZhbCcsIDAuOSk7XG4gICAgICAgIHRoaXMuaHVkLnNob3dFbmRNb2RhbCgndHJpdW1waCcsIHRoaXMuc2ltLmdldFNuYXBzaG90KCkpO1xuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICAgIHRoaXMuaHVkLnNob3dFbmRNb2RhbCgnZ2FtZW92ZXInLCB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcldhdGVyd2F5cygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5jYW5hbEdmeDtcbiAgICBnLmNsZWFyKCk7XG4gICAgY29uc3QgcyA9IHRoaXMudGlsZVNpemU7XG4gICAgY29uc3QgZ3ggPSB0aGlzLmdyaWRPcmlnaW5YO1xuICAgIGNvbnN0IGd5ID0gdGhpcy5ncmlkT3JpZ2luWTtcblxuICAgIC8vIFN1YnRsZSB2YWxsZXkgYm9hcmQgZnJhbWUgKyBzb3V0aCBUb25sZSBTYXAgb3V0ZmxvdyBib3JkZXJcbiAgICBnLmxpbmVTdHlsZSgyLCAweGQ0YWY1ZiwgMC4zMik7XG4gICAgZy5zdHJva2VSZWN0KGd4IC0gMiwgZ3kgLSAyLCBHUklEX0NPTFMgKiBzICsgNCwgR1JJRF9ST1dTICogcyArIDQpO1xuXG4gICAgLy8gU3VidGxlIGdyaWQgbGluZXMgc28gcGxhY2VtZW50IGlzIGVmZm9ydGxlc3NcbiAgICBnLmxpbmVTdHlsZSgxLCAweDFiMmIxOCwgMC4xOCk7XG4gICAgZm9yIChsZXQgYyA9IDE7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgZy5saW5lQmV0d2VlbihneCArIGMgKiBzLCBneSwgZ3ggKyBjICogcywgZ3kgKyBHUklEX1JPV1MgKiBzKTtcbiAgICB9XG4gICAgZm9yIChsZXQgciA9IDE7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZy5saW5lQmV0d2VlbihneCwgZ3kgKyByICogcywgZ3ggKyBHUklEX0NPTFMgKiBzLCBneSArIHIgKiBzKTtcbiAgICB9XG5cbiAgICAvLyBTb3V0aCBzcGlsbHdheSBlZGdlIHNoaW1tZXIgaGludFxuICAgIGcuZmlsbFN0eWxlKDB4Mjg4NDhjLCAwLjI0KTtcbiAgICBnLmZpbGxSZWN0KGd4LCBneSArIEdSSURfUk9XUyAqIHMgLSA0LCBHUklEX0NPTFMgKiBzLCA3KTtcblxuICAgIC8vIERyYXcgY29ubmVjdGVkIGNhbmFscywgcml2ZXIgc291cmNlcywgYW5kIHRlbXBsZSBtb2F0c1xuICAgIGNvbnN0IGNoYW5XID0gTWF0aC5tYXgoMTIsIE1hdGguZmxvb3IocyAqIDAuNTQpKTtcbiAgICBjb25zdCBiYW5rVyA9IGNoYW5XICsgTWF0aC5tYXgoNiwgTWF0aC5mbG9vcihzICogMC4xNCkpO1xuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5zaW0uZ3JpZFtyXVtjXTtcblxuICAgICAgICAvLyBLZWVwIHBhZGR5IHRleHR1cmUgc3luY2VkIHdpdGggZ3Jvd3RoXG4gICAgICAgIGlmICh0LnR5cGUgPT09ICdwYWRkeScpIHtcbiAgICAgICAgICBjb25zdCBpbWcgPSB0aGlzLnRpbGVTcHJpdGVzW3JdW2NdO1xuICAgICAgICAgIGNvbnN0IHdhbnQgPSB0Lmdyb3d0aCA+PSA3MiA/ICdyaWNlX3BhZGR5X3JpcGUnIDogJ3JpY2VfcGFkZHknO1xuICAgICAgICAgIGlmIChpbWcgJiYgaW1nLnRleHR1cmUua2V5ICE9PSB3YW50KSB7XG4gICAgICAgICAgICBpbWcuc2V0VGV4dHVyZSh3YW50KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgLy8gVGludCBwYXJjaGVkIHBhZGRpZXMgc2xpZ2h0bHkgd2FybS9kcnlcbiAgICAgICAgICBpZiAoaW1nKSB7XG4gICAgICAgICAgICBpZiAodC5tb2lzdHVyZSA8IDE4KSBpbWcuc2V0VGludCgweGQ3YmU4Mik7XG4gICAgICAgICAgICBlbHNlIGltZy5jbGVhclRpbnQoKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBjb25zdCBpc1dhdGVyVGlsZSA9XG4gICAgICAgICAgdC50eXBlID09PSAnY2FuYWwnIHx8XG4gICAgICAgICAgdC50eXBlID09PSAncml2ZXJfc291cmNlJyB8fFxuICAgICAgICAgIHQudHlwZSA9PT0gJ3NsdWljZScgfHxcbiAgICAgICAgICB0LnR5cGUgPT09ICdiYXJheScgfHxcbiAgICAgICAgICB0LnR5cGUgPT09ICd0ZW1wbGUnO1xuXG4gICAgICAgIGlmICghaXNXYXRlclRpbGUpIGNvbnRpbnVlO1xuXG4gICAgICAgIGNvbnN0IGN4ID0gZ3ggKyAoYyArIDAuNSkgKiBzO1xuICAgICAgICBjb25zdCBjeSA9IGd5ICsgKHIgKyAwLjUpICogcztcbiAgICAgICAgY29uc3QgZmlsbFJhdGlvID0gdC5jYXBhY2l0eSA+IDAgPyBNYXRoLm1pbigxLCB0LndhdGVyIC8gdC5jYXBhY2l0eSkgOiAwO1xuXG4gICAgICAgIC8vIFdhdGVyIGNvbG9yIGJsZW5kcyBmcm9tIG11ZGR5IHNoYWxsb3cgdGVhbCB0byByaWNoIHR1cnF1b2lzZS1qYWRlXG4gICAgICAgIGNvbnN0IHdhdGVyQ29sb3IgPVxuICAgICAgICAgIHQuc2lsdCA+IDUwXG4gICAgICAgICAgICA/IDB4NmY3MzQ5XG4gICAgICAgICAgICA6IGZpbGxSYXRpbyA+IDAuNjVcbiAgICAgICAgICAgICAgPyAweDI2YjliZlxuICAgICAgICAgICAgICA6IGZpbGxSYXRpbyA+IDAuMlxuICAgICAgICAgICAgICAgID8gMHgyMjhmOTZcbiAgICAgICAgICAgICAgICA6IDB4M2I1ODRkO1xuXG4gICAgICAgIC8vIFNhbmRzdG9uZSBlbWJhbmttZW50cyBmb3IgY2FuYWxzLCByaXZlciBzb3VyY2VzLCBzbHVpY2VzXG4gICAgICAgIGlmICh0LnR5cGUgPT09ICdjYW5hbCcgfHwgdC50eXBlID09PSAncml2ZXJfc291cmNlJyB8fCB0LnR5cGUgPT09ICdzbHVpY2UnKSB7XG4gICAgICAgICAgLy8gT3V0ZXIgc2FuZHN0b25lIHdhbGxzXG4gICAgICAgICAgZy5maWxsU3R5bGUoMHg5YTg5NjAsIDAuOTUpO1xuICAgICAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KGN4IC0gYmFua1cgLyAyLCBjeSAtIGJhbmtXIC8gMiwgYmFua1csIGJhbmtXLCA1KTtcblxuICAgICAgICAgIC8vIENvbm5lY3QgdG8gYWRqYWNlbnQgd2F0ZXJ3YXkvdGVtcGxlIHRpbGVzXG4gICAgICAgICAgY29uc3QgY29ubnMgPSB0aGlzLmdldFdhdGVyQ29ubmVjdGlvbnMoYywgcik7XG4gICAgICAgICAgaWYgKGNvbm5zLm4pIGcuZmlsbFJlY3QoY3ggLSBiYW5rVyAvIDIsIGd5ICsgciAqIHMsIGJhbmtXLCBzICogMC41KTtcbiAgICAgICAgICBpZiAoY29ubnMucykgZy5maWxsUmVjdChjeCAtIGJhbmtXIC8gMiwgY3ksIGJhbmtXLCBzICogMC41KTtcbiAgICAgICAgICBpZiAoY29ubnMudykgZy5maWxsUmVjdChneCArIGMgKiBzLCBjeSAtIGJhbmtXIC8gMiwgcyAqIDAuNSwgYmFua1cpO1xuICAgICAgICAgIGlmIChjb25ucy5lKSBnLmZpbGxSZWN0KGN4LCBjeSAtIGJhbmtXIC8gMiwgcyAqIDAuNSwgYmFua1cpO1xuXG4gICAgICAgICAgLy8gSW5uZXIgd2F0ZXIgY2hhbm5lbFxuICAgICAgICAgIGcuZmlsbFN0eWxlKHdhdGVyQ29sb3IsIDAuOTUpO1xuICAgICAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KGN4IC0gY2hhblcgLyAyLCBjeSAtIGNoYW5XIC8gMiwgY2hhblcsIGNoYW5XLCAzKTtcbiAgICAgICAgICBpZiAoY29ubnMubikgZy5maWxsUmVjdChjeCAtIGNoYW5XIC8gMiwgZ3kgKyByICogcywgY2hhblcsIHMgKiAwLjUpO1xuICAgICAgICAgIGlmIChjb25ucy5zKSBnLmZpbGxSZWN0KGN4IC0gY2hhblcgLyAyLCBjeSwgY2hhblcsIHMgKiAwLjUpO1xuICAgICAgICAgIGlmIChjb25ucy53KSBnLmZpbGxSZWN0KGd4ICsgYyAqIHMsIGN5IC0gY2hhblcgLyAyLCBzICogMC41LCBjaGFuVyk7XG4gICAgICAgICAgaWYgKGNvbm5zLmUpIGcuZmlsbFJlY3QoY3gsIGN5IC0gY2hhblcgLyAyLCBzICogMC41LCBjaGFuVyk7XG5cbiAgICAgICAgICAvLyBTaGltbWVyaW5nIGFuaW1hdGVkIHdhdGVyIHJpcHBsZSBoaWdobGlnaHRzXG4gICAgICAgICAgaWYgKGZpbGxSYXRpbyA+IDAuMTUpIHtcbiAgICAgICAgICAgIGNvbnN0IHBoYXNlID0gKHRoaXMuYW5pbVRpbWUgKiAyLjIgKyBjICogMC43ICsgciAqIDAuOSkgJSAxO1xuICAgICAgICAgICAgY29uc3Qgc2hpbW1lckFscGhhID0gMC4yNSArIDAuMjUgKiBNYXRoLnNpbihwaGFzZSAqIE1hdGguUEkgKiAyKTtcbiAgICAgICAgICAgIGcuZmlsbFN0eWxlKDB4YThmNWYyLCBzaGltbWVyQWxwaGEpO1xuICAgICAgICAgICAgY29uc3QgcnggPSBjeCArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAyICsgcikgKiAoY2hhblcgKiAwLjE2KTtcbiAgICAgICAgICAgIGNvbnN0IHJ5ID0gY3kgKyAoKHBoYXNlIC0gMC41KSAqIGNoYW5XICogMC42KTtcbiAgICAgICAgICAgIGcuZmlsbEVsbGlwc2UocngsIHJ5LCBjaGFuVyAqIDAuNDIsIDMpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIFJpdmVyIHNvdXJjZSBmb2FtaW5nIHdhdGVyZmFsbCBjcmVzdCBvbiBub3J0aCBlZGdlXG4gICAgICAgICAgaWYgKHQudHlwZSA9PT0gJ3JpdmVyX3NvdXJjZScpIHtcbiAgICAgICAgICAgIGcuZmlsbFN0eWxlKDB4YmNmOWZmLCAwLjY1KTtcbiAgICAgICAgICAgIGNvbnN0IHdhdmUgPSBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNSArIGMpICogMjtcbiAgICAgICAgICAgIGcuZmlsbEVsbGlwc2UoY3gsIGd5ICsgOCArIHdhdmUsIGNoYW5XICogMC45LCA3KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodC50eXBlID09PSAndGVtcGxlJykge1xuICAgICAgICAgIC8vIExvdHVzLWZpbGxlZCBtb2F0IGhhbG8gdW5kZXIgdGVtcGxlIGh1YlxuICAgICAgICAgIGNvbnN0IG1vYXRBbHBoYSA9IDAuMzUgKyBmaWxsUmF0aW8gKiAwLjU1O1xuICAgICAgICAgIGcuZmlsbFN0eWxlKGZpbGxSYXRpbyA+IDAuMTUgPyAweDI2YjJiOCA6IDB4NWM1YzQ0LCBtb2F0QWxwaGEpO1xuICAgICAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KGd4ICsgYyAqIHMgKyAxLCBneSArIHIgKiBzICsgMSwgcyAtIDIsIHMgLSAyLCA2KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZ2V0V2F0ZXJDb25uZWN0aW9ucyhjOiBudW1iZXIsIHI6IG51bWJlcik6IHsgbjogYm9vbGVhbjsgczogYm9vbGVhbjsgZTogYm9vbGVhbjsgdzogYm9vbGVhbiB9IHtcbiAgICBjb25zdCBjaGVjayA9IChuYzogbnVtYmVyLCBucjogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBuYiA9IHRoaXMuc2ltLmdldFRpbGUobmMsIG5yKTtcbiAgICAgIGlmICghbmIpIHJldHVybiBuciA+PSBHUklEX1JPV1M7IC8vIENvbm5lY3QgdG8gc291dGggc3BpbGx3YXkgZWRnZSFcbiAgICAgIHJldHVybiAoXG4gICAgICAgIG5iLnR5cGUgPT09ICdjYW5hbCcgfHxcbiAgICAgICAgbmIudHlwZSA9PT0gJ3JpdmVyX3NvdXJjZScgfHxcbiAgICAgICAgbmIudHlwZSA9PT0gJ2JhcmF5JyB8fFxuICAgICAgICBuYi50eXBlID09PSAnc2x1aWNlJyB8fFxuICAgICAgICBuYi50eXBlID09PSAndGVtcGxlJ1xuICAgICAgKTtcbiAgICB9O1xuICAgIGNvbnN0IGlzU291cmNlID0gdGhpcy5zaW0uZ3JpZFtyXVtjXS50eXBlID09PSAncml2ZXJfc291cmNlJztcbiAgICByZXR1cm4ge1xuICAgICAgbjogaXNTb3VyY2UgfHwgY2hlY2soYywgciAtIDEpLFxuICAgICAgczogY2hlY2soYywgciArIDEpLFxuICAgICAgZTogY2hlY2soYyArIDEsIHIpLFxuICAgICAgdzogY2hlY2soYyAtIDEsIHIpLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck92ZXJsYXlzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLm92ZXJsYXlHZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGNvbnN0IHMgPSB0aGlzLnRpbGVTaXplO1xuICAgIGNvbnN0IGd4ID0gdGhpcy5ncmlkT3JpZ2luWDtcbiAgICBjb25zdCBneSA9IHRoaXMuZ3JpZE9yaWdpblk7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLnNpbS5ncmlkW3JdW2NdO1xuICAgICAgICBjb25zdCBjeCA9IGd4ICsgKGMgKyAwLjUpICogcztcbiAgICAgICAgY29uc3QgY3kgPSBneSArIChyICsgMC41KSAqIHM7XG5cbiAgICAgICAgLy8gQmFyYXkgd2F0ZXIgZmlsbCBnYXVnZSBpbnNpZGUgdGhlIGJhc2luXG4gICAgICAgIGlmICh0LnR5cGUgPT09ICdiYXJheScpIHtcbiAgICAgICAgICBjb25zdCByYXRpbyA9IE1hdGgubWluKDEsIHQud2F0ZXIgLyB0LmNhcGFjaXR5KTtcbiAgICAgICAgICBjb25zdCBwb29sU2l6ZSA9IHMgKiAwLjQ4O1xuICAgICAgICAgIGcuZmlsbFN0eWxlKHJhdGlvID4gMC4xNSA/IDB4MWZjNGNjIDogMHg0YjRhM2EsIDAuNCArIHJhdGlvICogMC41NSk7XG4gICAgICAgICAgZy5maWxsUmVjdChjeCAtIHBvb2xTaXplIC8gMiwgY3kgLSBwb29sU2l6ZSAvIDIsIHBvb2xTaXplLCBwb29sU2l6ZSk7XG5cbiAgICAgICAgICAvLyBUaW55IHdhdGVyIGxldmVsIGJhciBhdCBib3R0b20gb2YgYmFyYXlcbiAgICAgICAgICBjb25zdCBiYXJXID0gcyAqIDAuNjg7XG4gICAgICAgICAgZy5maWxsU3R5bGUoMHgxMTE3MTIsIDAuNzgpO1xuICAgICAgICAgIGcuZmlsbFJlY3QoY3ggLSBiYXJXIC8gMiwgZ3kgKyAociArIDEpICogcyAtIDgsIGJhclcsIDUpO1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4NTJlNWVjLCAwLjk1KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KGN4IC0gYmFyVyAvIDIgKyAxLCBneSArIChyICsgMSkgKiBzIC0gNywgKGJhclcgLSAyKSAqIHJhdGlvLCAzKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFNsdWljZSBnYXRlIE9wZW4vQ2xvc2VkIGluZGljYXRvciBiYWRnZVxuICAgICAgICBpZiAodC50eXBlID09PSAnc2x1aWNlJykge1xuICAgICAgICAgIGNvbnN0IGJhZGdlQ29sb3IgPSB0LmdhdGVPcGVuID8gMHg0ZWU4OWEgOiAweGYwNWQ0ZDtcbiAgICAgICAgICBnLmZpbGxTdHlsZSgweDE2MWMxNCwgMC44OCk7XG4gICAgICAgICAgZy5maWxsQ2lyY2xlKGN4LCBjeSAtIHMgKiAwLjI2LCBNYXRoLm1heCg1LCBzICogMC4xMikpO1xuICAgICAgICAgIGcuZmlsbFN0eWxlKGJhZGdlQ29sb3IsIDEpO1xuICAgICAgICAgIGcuZmlsbENpcmNsZShjeCwgY3kgLSBzICogMC4yNiwgTWF0aC5tYXgoMy41LCBzICogMC4wODUpKTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIE11ZGR5IHNpbHQgYnVpbGR1cCB2aXN1YWwgaW5kaWNhdG9yXG4gICAgICAgIGlmICh0LnNpbHQgPj0gMjApIHtcbiAgICAgICAgICBjb25zdCBzaWx0QWxwaGEgPSBNYXRoLm1pbigwLjgyLCAodC5zaWx0IC0gMTUpIC8gOTUpO1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4OGE2NDM0LCBzaWx0QWxwaGEpO1xuICAgICAgICAgIGcuZmlsbENpcmNsZShjeCAtIHMgKiAwLjEyLCBjeSArIHMgKiAwLjA4LCBzICogMC4xOCk7XG4gICAgICAgICAgZy5maWxsQ2lyY2xlKGN4ICsgcyAqIDAuMTQsIGN5IC0gcyAqIDAuMDYsIHMgKiAwLjE0KTtcbiAgICAgICAgICBpZiAodC5zaWx0ID49IDU1KSB7XG4gICAgICAgICAgICAvLyBQdWxzaW5nIGFtYmVyIHNpbHQgd2FybmluZyByaW5nXG4gICAgICAgICAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA3KTtcbiAgICAgICAgICAgIGcubGluZVN0eWxlKDIsIDB4ZjJhNTQxLCAwLjQ1ICsgcHVsc2UgKiAwLjUpO1xuICAgICAgICAgICAgZy5zdHJva2VDaXJjbGUoY3gsIGN5LCBzICogMC4zNCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gRmxvb2Qgb3ZlcmZsb3cgZm9hbSBwdWxzZVxuICAgICAgICBpZiAodC5mbG9vZEFsZXJ0ID4gMC4wNSkge1xuICAgICAgICAgIGNvbnN0IHB1bHNlID0gMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDExKTtcbiAgICAgICAgICBnLmxpbmVTdHlsZSgzLCAweGZmNjI0ZSwgdC5mbG9vZEFsZXJ0ICogKDAuNTUgKyBwdWxzZSAqIDAuNDUpKTtcbiAgICAgICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KGd4ICsgYyAqIHMgKyAyLCBneSArIHIgKiBzICsgMiwgcyAtIDQsIHMgLSA0LCA2KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIFJpY2UgcGFkZHkgZ3Jvd3RoIGJhciAoc3VidGxlIGVtZXJhbGQgLT4gZ29sZCBiYXIpXG4gICAgICAgIGlmICh0LnR5cGUgPT09ICdwYWRkeScpIHtcbiAgICAgICAgICBjb25zdCBiYXJXID0gcyAqIDAuNjQ7XG4gICAgICAgICAgY29uc3QgYmFyWSA9IGd5ICsgKHIgKyAxKSAqIHMgLSA3O1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4MTMxOTExLCAwLjcyKTtcbiAgICAgICAgICBnLmZpbGxSZWN0KGN4IC0gYmFyVyAvIDIsIGJhclksIGJhclcsIDQpO1xuICAgICAgICAgIGNvbnN0IGZpbGxDb2wgPSB0Lmdyb3d0aCA+PSA3MiA/IDB4ZjVjZjViIDogdC5tb2lzdHVyZSA8IDIwID8gMHhjNDdiNDcgOiAweDVhZTA4NTtcbiAgICAgICAgICBnLmZpbGxTdHlsZShmaWxsQ29sLCAwLjk1KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KGN4IC0gYmFyVyAvIDIgKyAxLCBiYXJZICsgMSwgKGJhclcgLSAyKSAqIE1hdGgubWluKDEsIHQuZ3Jvd3RoIC8gMTAwKSwgMik7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBUZW1wbGUgbW9hdCBoZWFsdGggYmFyXG4gICAgICAgIGlmICh0LnR5cGUgPT09ICd0ZW1wbGUnKSB7XG4gICAgICAgICAgY29uc3QgYmFyVyA9IHMgKiAwLjc7XG4gICAgICAgICAgY29uc3QgYmFyWSA9IGd5ICsgKHIgKyAxKSAqIHMgLSA3O1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4MTMxOTExLCAwLjc4KTtcbiAgICAgICAgICBnLmZpbGxSZWN0KGN4IC0gYmFyVyAvIDIsIGJhclksIGJhclcsIDUpO1xuICAgICAgICAgIGNvbnN0IGNvbCA9IHQudGVtcGxlSGVhbHRoID4gNTUgPyAweDUyZTVlYyA6IDB4ZjA2NTRjO1xuICAgICAgICAgIGcuZmlsbFN0eWxlKGNvbCwgMC45NSk7XG4gICAgICAgICAgZy5maWxsUmVjdChjeCAtIGJhclcgLyAyICsgMSwgYmFyWSArIDEsIChiYXJXIC0gMikgKiAodC50ZW1wbGVIZWFsdGggLyAxMDApLCAzKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQm9hdHMoKTogdm9pZCB7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCBib2F0IG9mIHRoaXMuc2ltLmJvYXRzKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKGJvYXQuaWQpO1xuICAgICAgbGV0IHNwcml0ZSA9IHRoaXMuYm9hdFNwcml0ZXMuZ2V0KGJvYXQuaWQpO1xuICAgICAgaWYgKCFzcHJpdGUpIHtcbiAgICAgICAgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2Zlc3RpdmFsX2JvYXQnKS5zZXREZXB0aCg4KTtcbiAgICAgICAgdGhpcy5ib2F0U3ByaXRlcy5zZXQoYm9hdC5pZCwgc3ByaXRlKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHggPSB0aGlzLmdyaWRPcmlnaW5YICsgKGJvYXQueCArIDAuNSkgKiB0aGlzLnRpbGVTaXplO1xuICAgICAgY29uc3QgeSA9IHRoaXMuZ3JpZE9yaWdpblkgKyAoYm9hdC55ICsgMC41KSAqIHRoaXMudGlsZVNpemU7XG4gICAgICBzcHJpdGUuc2V0UG9zaXRpb24oeCwgeSk7XG4gICAgICBzcHJpdGUuc2V0Um90YXRpb24oYm9hdC5hbmdsZSk7XG4gICAgICBzcHJpdGUuc2V0U2NhbGUoKHRoaXMudGlsZVNpemUgKiAwLjkyKSAvIDI1Nik7XG5cbiAgICAgIC8vIFNoaW1tZXJpbmcgd2FrZSBiZWhpbmQgYm9hdFxuICAgICAgdGhpcy5vdmVybGF5R2Z4LmZpbGxTdHlsZSgweGM4ZmJmZiwgMC41NSk7XG4gICAgICB0aGlzLm92ZXJsYXlHZnguZmlsbENpcmNsZShcbiAgICAgICAgeCAtIE1hdGguY29zKGJvYXQuYW5nbGUpICogdGhpcy50aWxlU2l6ZSAqIDAuMzUsXG4gICAgICAgIHkgLSBNYXRoLnNpbihib2F0LmFuZ2xlKSAqIHRoaXMudGlsZVNpemUgKiAwLjM1LFxuICAgICAgICA0XG4gICAgICApO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgW2lkLCBzcHJpdGVdIG9mIHRoaXMuYm9hdFNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuYm9hdFNwcml0ZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckhvdmVyKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmhvdmVyR2Z4O1xuICAgIGcuY2xlYXIoKTtcbiAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5ob3ZlckNvbCA8IDAgfHwgdGhpcy5ob3ZlclJvdyA8IDApIHJldHVybjtcblxuICAgIGNvbnN0IHggPSB0aGlzLmdyaWRPcmlnaW5YICsgdGhpcy5ob3ZlckNvbCAqIHRoaXMudGlsZVNpemU7XG4gICAgY29uc3QgeSA9IHRoaXMuZ3JpZE9yaWdpblkgKyB0aGlzLmhvdmVyUm93ICogdGhpcy50aWxlU2l6ZTtcbiAgICBjb25zdCBjb2xvciA9XG4gICAgICB0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPT09ICdkZW1vbGlzaCdcbiAgICAgICAgPyAweGVmNjM1MVxuICAgICAgICA6IHRoaXMuc2ltLnNlbGVjdGVkVG9vbCA9PT0gJ2RyZWRnZSdcbiAgICAgICAgICA/IDB4NmVlN2ViXG4gICAgICAgICAgOiAweGYwYzk2ZTtcblxuICAgIGcubGluZVN0eWxlKDIuNSwgY29sb3IsIDAuOTIpO1xuICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoeCArIDIsIHkgKyAyLCB0aGlzLnRpbGVTaXplIC0gNCwgdGhpcy50aWxlU2l6ZSAtIDQsIDYpO1xuICAgIGcuZmlsbFN0eWxlKGNvbG9yLCAwLjE0KTtcbiAgICBnLmZpbGxSb3VuZGVkUmVjdCh4ICsgMiwgeSArIDIsIHRoaXMudGlsZVNpemUgLSA0LCB0aGlzLnRpbGVTaXplIC0gNCwgNik7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcldlYXRoZXIoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLndlYXRoZXJHZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIGlmICh0aGlzLnNpbS5zZWFzb24gPT09ICdtb25zb29uJykge1xuICAgICAgLy8gQ29vbCBtb25zb29uIGF0bW9zcGhlcmUgZ2xhemVcbiAgICAgIGcuZmlsbFN0eWxlKDB4MTYzODQ2LCAwLjE0KTtcbiAgICAgIGcuZmlsbFJlY3QoMCwgMCwgdywgaCk7XG5cbiAgICAgIC8vIERpYWdvbmFsIG1vbnNvb24gcmFpbiBzdHJlYWtzXG4gICAgICBnLmxpbmVTdHlsZSgxLjQsIDB4YjZlZWY3LCAwLjM0KTtcbiAgICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLnJhaW5Ecm9wcykge1xuICAgICAgICBkLnggLT0gZC5zcGVlZCAqIDAuMjQgKiBkdDtcbiAgICAgICAgZC55ICs9IGQuc3BlZWQgKiBkdDtcbiAgICAgICAgaWYgKGQueSA+IGggKyAyMCkge1xuICAgICAgICAgIGQueSA9IC0yMDtcbiAgICAgICAgICBkLnggPSBNYXRoLnJhbmRvbSgpICogKHcgKyAxODApO1xuICAgICAgICB9XG4gICAgICAgIGlmIChkLnggPCAtNDApIGQueCArPSB3ICsgMTgwO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKGQueCwgZC55LCBkLnggLSBkLmxlbiAqIDAuMjQsIGQueSArIGQubGVuKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuc2ltLnNlYXNvbiA9PT0gJ2xhdGVfZHJ5Jykge1xuICAgICAgLy8gV2FybSBnb2xkZW4tb2NocmUgZHJ5IHNlYXNvbiBzdW5saWdodCB3YXNoXG4gICAgICBnLmZpbGxTdHlsZSgweGZmYjU1NCwgMC4xMSk7XG4gICAgICBnLmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBTdWJ0bGUgZWFybHkgZHJ5IGdvbGRlbi1ob3VyIGdsb3dcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZlNjk5LCAwLjA1KTtcbiAgICAgIGcuZmlsbFJlY3QoMCwgMCwgdywgaCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVGbG9hdGluZ0xhYmVscyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZmxvYXRpbmdMYWJlbHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGZsID0gdGhpcy5mbG9hdGluZ0xhYmVsc1tpXTtcbiAgICAgIGZsLmxpZmUgKz0gZHQ7XG4gICAgICBmbC50ZXh0LnkgKz0gZmwudnkgKiBkdDtcbiAgICAgIGZsLnRleHQuc2V0QWxwaGEoTWF0aC5tYXgoMCwgMSAtIGZsLmxpZmUgLyBmbC5tYXhMaWZlKSk7XG4gICAgICBpZiAoZmwubGlmZSA+PSBmbC5tYXhMaWZlKSB7XG4gICAgICAgIGZsLnRleHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmZsb2F0aW5nTGFiZWxzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBFQVJMWV9EUllfRU5ELFxuICBGRVNUSVZBTF9DT09MRE9XTl9TRUMsXG4gIEZFU1RJVkFMX0RVUkFUSU9OX1NFQyxcbiAgRkVTVElWQUxfTU9SQUxFX1JFUSxcbiAgRkVTVElWQUxfV0FURVJfUkVRLFxuICBHUklEX0NPTFMsXG4gIEdSSURfUk9XUyxcbiAgSEFSVkVTVF9HT0FMX1BFUl9ZRUFSLFxuICBJTklUSUFMX01BUCxcbiAgTU9OU09PTl9FTkQsXG4gIE9GRkVSSU5HX0NPT0xET1dOX1NFQyxcbiAgT0ZGRVJJTkdfV0FURVJfQ09TVCxcbiAgU0VBU09OX0lORk8sXG4gIFRJTEVfQ0FQQUNJVElFUyxcbiAgVE9PTF9DT1NUUyxcbiAgVFJJVU1QSF9QT1BfR09BTCxcbiAgWUVBUl9EVVJBVElPTl9TRUMsXG4gIGNoYXJUb1RpbGVUeXBlLFxufSBmcm9tICcuL2NvbnN0YW50cyc7XG5pbXBvcnQgdHlwZSB7XG4gIEZlc3RpdmFsQm9hdCxcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIFNjcmVlbk1vZGUsXG4gIFNlYXNvbklkLFxuICBTaW1FdmVudCxcbiAgVGlsZURhdGEsXG4gIFRpbGVUeXBlLFxuICBUb29sSWQsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBESVJTOiBSZWFkb25seUFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICBbMCwgLTFdLFxuICBbMSwgMF0sXG4gIFswLCAxXSxcbiAgWy0xLCAwXSxcbl07XG5cbmNvbnN0IFBMT1RTX1BFUl9ST1lBTF9IQVJWRVNUID0gODtcblxuZXhwb3J0IGNsYXNzIEFuZ2tvclNpbXVsYXRpb24ge1xuICBwdWJsaWMgZ3JpZDogVGlsZURhdGFbXVtdID0gW107XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBwdWJsaWMgeWVhciA9IDE7XG4gIHB1YmxpYyB5ZWFyVGltZXIgPSAwO1xuICBwdWJsaWMgc2Vhc29uOiBTZWFzb25JZCA9ICdtb25zb29uJztcblxuICBwdWJsaWMgaGFydmVzdHNUaGlzWWVhciA9IDA7XG4gIHB1YmxpYyB0b3RhbEhhcnZlc3RzID0gMDtcbiAgcHJpdmF0ZSBoYXJ2ZXN0UGxvdENvdW50ZXIgPSAwO1xuXG4gIHB1YmxpYyBwb3B1bGF0aW9uID0gMTgwO1xuICBwdWJsaWMgbW9yYWxlID0gNzg7XG4gIHB1YmxpYyBzdG9uZSA9IDE0MDtcbiAgcHVibGljIHNjb3JlID0gMDtcblxuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG4gIHB1YmxpYyBzcGVlZDogMSB8IDIgPSAxO1xuICBwdWJsaWMgc2VsZWN0ZWRUb29sOiBUb29sSWQgPSAnY2FuYWwnO1xuXG4gIHB1YmxpYyBzaWx0U3VyZ2VUaW1lciA9IDA7XG4gIHB1YmxpYyBzaWx0U3VyZ2VDbGVhcmVkID0gMDtcbiAgcHJpdmF0ZSBuZXh0U2lsdFN1cmdlSW4gPSAxODtcblxuICBwdWJsaWMgb2ZmZXJpbmdDb29sZG93biA9IDA7XG4gIHB1YmxpYyBmZXN0aXZhbENvb2xkb3duID0gMDtcbiAgcHVibGljIGZlc3RpdmFsVGltZXIgPSAwO1xuICBwdWJsaWMgYm9hdHM6IEZlc3RpdmFsQm9hdFtdID0gW107XG4gIHByaXZhdGUgbmV4dEJvYXRJZCA9IDE7XG5cbiAgcHVibGljIHRyaXVtcGhTaG93biA9IGZhbHNlO1xuICBwcml2YXRlIGZsb29kV2FybkNvb2xkb3duID0gMDtcblxuICBwdWJsaWMgZXZlbnRzOiBTaW1FdmVudFtdID0gW107XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5yZXNldCgndGl0bGUnKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldChzY3JlZW46IFNjcmVlbk1vZGUgPSAncGxheWluZycpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHNjcmVlbjtcbiAgICB0aGlzLnllYXIgPSAxO1xuICAgIHRoaXMueWVhclRpbWVyID0gMDtcbiAgICB0aGlzLnNlYXNvbiA9ICdtb25zb29uJztcbiAgICB0aGlzLmhhcnZlc3RzVGhpc1llYXIgPSAwO1xuICAgIHRoaXMudG90YWxIYXJ2ZXN0cyA9IDA7XG4gICAgdGhpcy5oYXJ2ZXN0UGxvdENvdW50ZXIgPSAwO1xuICAgIHRoaXMucG9wdWxhdGlvbiA9IDE4MDtcbiAgICB0aGlzLm1vcmFsZSA9IDc4O1xuICAgIHRoaXMuc3RvbmUgPSAxNDA7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNwZWVkID0gMTtcbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9ICdjYW5hbCc7XG4gICAgdGhpcy5zaWx0U3VyZ2VUaW1lciA9IDA7XG4gICAgdGhpcy5zaWx0U3VyZ2VDbGVhcmVkID0gMDtcbiAgICB0aGlzLm5leHRTaWx0U3VyZ2VJbiA9IDE4O1xuICAgIHRoaXMub2ZmZXJpbmdDb29sZG93biA9IDA7XG4gICAgdGhpcy5mZXN0aXZhbENvb2xkb3duID0gMDtcbiAgICB0aGlzLmZlc3RpdmFsVGltZXIgPSAwO1xuICAgIHRoaXMuYm9hdHMgPSBbXTtcbiAgICB0aGlzLnRyaXVtcGhTaG93biA9IGZhbHNlO1xuICAgIHRoaXMuZmxvb2RXYXJuQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuZXZlbnRzID0gW107XG5cbiAgICB0aGlzLmdyaWQgPSBbXTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBjb25zdCByb3c6IFRpbGVEYXRhW10gPSBbXTtcbiAgICAgIGNvbnN0IGxpbmUgPSBJTklUSUFMX01BUFtyXSA/PyAnLicucmVwZWF0KEdSSURfQ09MUyk7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHR5cGUgPSBjaGFyVG9UaWxlVHlwZShsaW5lW2NdID8/ICcuJyk7XG4gICAgICAgIGNvbnN0IGNhcCA9IFRJTEVfQ0FQQUNJVElFU1t0eXBlXTtcbiAgICAgICAgY29uc3QgaW5pdGlhbFdhdGVyID1cbiAgICAgICAgICB0eXBlID09PSAncml2ZXJfc291cmNlJ1xuICAgICAgICAgICAgPyBjYXAgKiAwLjg1XG4gICAgICAgICAgICA6IHR5cGUgPT09ICdjYW5hbCcgfHwgdHlwZSA9PT0gJ3NsdWljZSdcbiAgICAgICAgICAgICAgPyBjYXAgKiAwLjQ4XG4gICAgICAgICAgICAgIDogdHlwZSA9PT0gJ2JhcmF5J1xuICAgICAgICAgICAgICAgID8gY2FwICogMC4zMlxuICAgICAgICAgICAgICAgIDogdHlwZSA9PT0gJ3RlbXBsZSdcbiAgICAgICAgICAgICAgICAgID8gY2FwICogMC41NVxuICAgICAgICAgICAgICAgICAgOiAwO1xuICAgICAgICByb3cucHVzaCh7XG4gICAgICAgICAgY29sOiBjLFxuICAgICAgICAgIHJvdzogcixcbiAgICAgICAgICB0eXBlLFxuICAgICAgICAgIHdhdGVyOiBpbml0aWFsV2F0ZXIsXG4gICAgICAgICAgY2FwYWNpdHk6IGNhcCxcbiAgICAgICAgICBzaWx0OiB0eXBlID09PSAnY2FuYWwnICYmIHIgPD0gMiA/IDEyIDogMCxcbiAgICAgICAgICBnYXRlT3BlbjogdHJ1ZSxcbiAgICAgICAgICBtb2lzdHVyZTogdHlwZSA9PT0gJ3BhZGR5JyA/IDQyIDogMCxcbiAgICAgICAgICBncm93dGg6IHR5cGUgPT09ICdwYWRkeScgPyAyMiArICgoYyAqIDcgKyByICogMTEpICUgMzApIDogMCxcbiAgICAgICAgICBmbG9vZEFsZXJ0OiAwLFxuICAgICAgICAgIHRlbXBsZUhlYWx0aDogdHlwZSA9PT0gJ3RlbXBsZScgPyA4OCA6IDEwMCxcbiAgICAgICAgICBmbG93WDogMCxcbiAgICAgICAgICBmbG93WTogMCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICB0aGlzLmdyaWQucHVzaChyb3cpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRUaWxlKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IFRpbGVEYXRhIHwgbnVsbCB7XG4gICAgaWYgKHJvdyA8IDAgfHwgcm93ID49IEdSSURfUk9XUyB8fCBjb2wgPCAwIHx8IGNvbCA+PSBHUklEX0NPTFMpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB0aGlzLmdyaWRbcm93XVtjb2xdO1xuICB9XG5cbiAgcHVibGljIGlzV2F0ZXJ3YXkodGlsZTogVGlsZURhdGEpOiBib29sZWFuIHtcbiAgICByZXR1cm4gKFxuICAgICAgdGlsZS50eXBlID09PSAncml2ZXJfc291cmNlJyB8fFxuICAgICAgdGlsZS50eXBlID09PSAnY2FuYWwnIHx8XG4gICAgICB0aWxlLnR5cGUgPT09ICdiYXJheScgfHxcbiAgICAgIHRpbGUudHlwZSA9PT0gJ3NsdWljZSdcbiAgICApO1xuICB9XG5cbiAgcHVibGljIGNhbkZsb3dUaHJvdWdoKHRpbGU6IFRpbGVEYXRhKTogYm9vbGVhbiB7XG4gICAgaWYgKHRpbGUudHlwZSA9PT0gJ3NsdWljZScpIHJldHVybiB0aWxlLmdhdGVPcGVuO1xuICAgIHJldHVybiAoXG4gICAgICB0aWxlLnR5cGUgPT09ICdyaXZlcl9zb3VyY2UnIHx8XG4gICAgICB0aWxlLnR5cGUgPT09ICdjYW5hbCcgfHxcbiAgICAgIHRpbGUudHlwZSA9PT0gJ2JhcmF5JyB8fFxuICAgICAgdGlsZS50eXBlID09PSAndGVtcGxlJ1xuICAgICk7XG4gIH1cblxuICBwdWJsaWMgZ2V0VG90YWxXYXRlclJlc2VydmVzKCk6IG51bWJlciB7XG4gICAgbGV0IHRvdGFsID0gMDtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLmdyaWRbcl1bY107XG4gICAgICAgIGlmICh0LnR5cGUgPT09ICdjYW5hbCcgfHwgdC50eXBlID09PSAnYmFyYXknIHx8IHQudHlwZSA9PT0gJ3NsdWljZScpIHtcbiAgICAgICAgICB0b3RhbCArPSB0LndhdGVyO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBNYXRoLnJvdW5kKHRvdGFsKTtcbiAgfVxuXG4gIHB1YmxpYyBhcHBseVRvb2woXG4gICAgY29sOiBudW1iZXIsXG4gICAgcm93OiBudW1iZXIsXG4gICAgdG9vbDogVG9vbElkID0gdGhpcy5zZWxlY3RlZFRvb2wsXG4gICAgaXNEcmFnID0gZmFsc2VcbiAgKTogeyBvazogYm9vbGVhbjsgYWN0aW9uOiBzdHJpbmc7IG1lc3NhZ2U/OiBzdHJpbmcgfSB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiB7IG9rOiBmYWxzZSwgYWN0aW9uOiAnbm9uZScgfTtcbiAgICBjb25zdCB0aWxlID0gdGhpcy5nZXRUaWxlKGNvbCwgcm93KTtcbiAgICBpZiAoIXRpbGUpIHJldHVybiB7IG9rOiBmYWxzZSwgYWN0aW9uOiAnbm9uZScgfTtcblxuICAgIC8vIENsaWNraW5nIGFuIGV4aXN0aW5nIHNsdWljZSBnYXRlIHdpdGggY2FuYWwgb3Igc2x1aWNlIHRvb2wgdG9nZ2xlcyBpdCAob25seSBvbiBmcmVzaCBjbGljaywgbm90IGRyYWcpXG4gICAgaWYgKCFpc0RyYWcgJiYgdGlsZS50eXBlID09PSAnc2x1aWNlJyAmJiAodG9vbCA9PT0gJ3NsdWljZScgfHwgdG9vbCA9PT0gJ2NhbmFsJykpIHtcbiAgICAgIHRpbGUuZ2F0ZU9wZW4gPSAhdGlsZS5nYXRlT3BlbjtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIG9rOiB0cnVlLFxuICAgICAgICBhY3Rpb246ICd0b2dnbGVfc2x1aWNlJyxcbiAgICAgICAgbWVzc2FnZTogdGlsZS5nYXRlT3BlbiA/ICdTbHVpY2UgT3BlbmVkJyA6ICdTbHVpY2UgQ2xvc2VkJyxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdkcmVkZ2UnKSB7XG4gICAgICBpZiAoXG4gICAgICAgICh0aWxlLnR5cGUgPT09ICdjYW5hbCcgfHwgdGlsZS50eXBlID09PSAnYmFyYXknIHx8IHRpbGUudHlwZSA9PT0gJ3NsdWljZScpICYmXG4gICAgICAgIHRpbGUuc2lsdCA+PSA2XG4gICAgICApIHtcbiAgICAgICAgY29uc3QgaGVhdnkgPSB0aWxlLnNpbHQgPj0gMzU7XG4gICAgICAgIHRpbGUuc2lsdCA9IDA7XG4gICAgICAgIHRpbGUuZmxvb2RBbGVydCA9IE1hdGgubWF4KDAsIHRpbGUuZmxvb2RBbGVydCAtIDAuNSk7XG4gICAgICAgIGlmIChoZWF2eSkge1xuICAgICAgICAgIHRoaXMuc3RvbmUgKz0gNDtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IDEwO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aGlzLnNpbHRTdXJnZVRpbWVyID4gMCkge1xuICAgICAgICAgIHRoaXMuc2lsdFN1cmdlQ2xlYXJlZCsrO1xuICAgICAgICAgIGlmICh0aGlzLnNpbHRTdXJnZUNsZWFyZWQgPj0gMykge1xuICAgICAgICAgICAgdGhpcy5zaWx0U3VyZ2VUaW1lciA9IDA7XG4gICAgICAgICAgICB0aGlzLnNpbHRTdXJnZUNsZWFyZWQgPSAwO1xuICAgICAgICAgICAgdGhpcy5zdG9uZSArPSAyMDtcbiAgICAgICAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDYpO1xuICAgICAgICAgICAgdGhpcy5zY29yZSArPSA2MDtcbiAgICAgICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICAgICAgdHlwZTogJ3NpbHRfY2xlYXJlZCcsXG4gICAgICAgICAgICAgIG1lc3NhZ2U6ICdOb3J0aGVybiBjaGFubmVscyBkcmVkZ2VkISBVcHN0cmVhbSBzaWx0IHN1cmdlIGNvbnRhaW5lZCAoKzIwIFN0b25lLCArNiUgTW9yYWxlKS4nLFxuICAgICAgICAgICAgICBzZXZlcml0eTogJ2NlbGVicmF0ZScsXG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgb2s6IHRydWUsIGFjdGlvbjogJ2RyZWRnZScsIG1lc3NhZ2U6IGhlYXZ5ID8gJ0RyZWRnZWQhICs0IFN0b25lJyA6ICdTaWx0IENsZWFyZWQnIH07XG4gICAgICB9XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIGFjdGlvbjogJ25vbmUnIH07XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdkZW1vbGlzaCcpIHtcbiAgICAgIGlmICh0aWxlLnR5cGUgPT09ICdjYW5hbCcgfHwgdGlsZS50eXBlID09PSAnYmFyYXknIHx8IHRpbGUudHlwZSA9PT0gJ3NsdWljZScpIHtcbiAgICAgICAgY29uc3QgcmVmdW5kID0gTWF0aC5mbG9vcihUT09MX0NPU1RTW3RpbGUudHlwZV0gKiAwLjUpO1xuICAgICAgICB0aWxlLnR5cGUgPSAnbWVhZG93JztcbiAgICAgICAgdGlsZS53YXRlciA9IDA7XG4gICAgICAgIHRpbGUuY2FwYWNpdHkgPSAwO1xuICAgICAgICB0aWxlLnNpbHQgPSAwO1xuICAgICAgICB0aWxlLmdhdGVPcGVuID0gdHJ1ZTtcbiAgICAgICAgdGlsZS5mbG9vZEFsZXJ0ID0gMDtcbiAgICAgICAgdGhpcy5zdG9uZSArPSByZWZ1bmQ7XG4gICAgICAgIHJldHVybiB7IG9rOiB0cnVlLCBhY3Rpb246ICdkZW1vbGlzaCcsIG1lc3NhZ2U6IGArJHtyZWZ1bmR9IFN0b25lYCB9O1xuICAgICAgfVxuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBhY3Rpb246ICdub25lJyB9O1xuICAgIH1cblxuICAgIC8vIEJ1aWxkIHRvb2xzOiBjYW5hbCwgYmFyYXksIHNsdWljZVxuICAgIGNvbnN0IGNvc3QgPSBUT09MX0NPU1RTW3Rvb2xdO1xuICAgIGNvbnN0IGNhblJlcGxhY2UgPVxuICAgICAgdGlsZS50eXBlID09PSAnbWVhZG93JyB8fFxuICAgICAgKHRvb2wgPT09ICdzbHVpY2UnICYmIHRpbGUudHlwZSA9PT0gJ2NhbmFsJykgfHxcbiAgICAgICh0b29sID09PSAnYmFyYXknICYmIHRpbGUudHlwZSA9PT0gJ2NhbmFsJyk7XG5cbiAgICBpZiAoIWNhblJlcGxhY2UpIHJldHVybiB7IG9rOiBmYWxzZSwgYWN0aW9uOiAnbm9uZScgfTtcbiAgICBpZiAodGhpcy5zdG9uZSA8IGNvc3QpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgYWN0aW9uOiAnbm9fc3RvbmUnLCBtZXNzYWdlOiBgTmVlZCAke2Nvc3R9IFN0b25lYCB9O1xuICAgIH1cblxuICAgIGNvbnN0IHByZXNlcnZlV2F0ZXIgPSB0aWxlLndhdGVyO1xuICAgIGNvbnN0IHByZXNlcnZlU2lsdCA9IHRpbGUuc2lsdCAqIDAuNTtcbiAgICB0aWxlLnR5cGUgPSB0b29sO1xuICAgIHRpbGUuY2FwYWNpdHkgPSBUSUxFX0NBUEFDSVRJRVNbdG9vbF07XG4gICAgdGlsZS53YXRlciA9IE1hdGgubWluKHRpbGUuY2FwYWNpdHksIHByZXNlcnZlV2F0ZXIpO1xuICAgIHRpbGUuc2lsdCA9IHByZXNlcnZlU2lsdDtcbiAgICB0aWxlLmdhdGVPcGVuID0gdHJ1ZTtcbiAgICB0aWxlLmZsb29kQWxlcnQgPSAwO1xuICAgIHRoaXMuc3RvbmUgLT0gY29zdDtcbiAgICB0aGlzLnNjb3JlICs9IDU7XG5cbiAgICByZXR1cm4ge1xuICAgICAgb2s6IHRydWUsXG4gICAgICBhY3Rpb246IGBidWlsZF8ke3Rvb2x9YCxcbiAgICAgIG1lc3NhZ2U6IHRvb2wgPT09ICdiYXJheScgPyAnQmFyYXkgQnVpbHQnIDogdG9vbCA9PT0gJ3NsdWljZScgPyAnU2x1aWNlIEdhdGUgQnVpbHQnIDogdW5kZWZpbmVkLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlck9mZmVyaW5nKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMub2ZmZXJpbmdDb29sZG93biA+IDApIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCByZXNlcnZlcyA9IHRoaXMuZ2V0VG90YWxXYXRlclJlc2VydmVzKCk7XG4gICAgaWYgKHJlc2VydmVzIDwgT0ZGRVJJTkdfV0FURVJfQ09TVCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5jb25zdW1lV2F0ZXIoT0ZGRVJJTkdfV0FURVJfQ09TVCk7XG4gICAgdGhpcy5vZmZlcmluZ0Nvb2xkb3duID0gT0ZGRVJJTkdfQ09PTERPV05fU0VDO1xuICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDE4KTtcbiAgICB0aGlzLnN0b25lICs9IDI1O1xuICAgIHRoaXMuc2NvcmUgKz0gODA7XG5cbiAgICAvLyBIeWRyYXRlIHRlbXBsZSBtb2F0c1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuZ3JpZFtyXVtjXTtcbiAgICAgICAgaWYgKHQudHlwZSA9PT0gJ3RlbXBsZScpIHtcbiAgICAgICAgICB0LndhdGVyID0gTWF0aC5taW4odC5jYXBhY2l0eSwgdC53YXRlciArIDQwKTtcbiAgICAgICAgICB0LnRlbXBsZUhlYWx0aCA9IE1hdGgubWluKDEwMCwgdC50ZW1wbGVIZWFsdGggKyAxNSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICB0eXBlOiAnb2ZmZXJpbmcnLFxuICAgICAgbWVzc2FnZTogJ1RlbXBsZSBPZmZlcmluZyBibGVzc2VkIEFuZ2tvciEgKzE4JSBNb3JhbGUsICsyNSBTdG9uZS4nLFxuICAgICAgc2V2ZXJpdHk6ICdjZWxlYnJhdGUnLFxuICAgIH0pO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHRyaWdnZXJGZXN0aXZhbCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmZlc3RpdmFsQ29vbGRvd24gPiAwKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgcmVzZXJ2ZXMgPSB0aGlzLmdldFRvdGFsV2F0ZXJSZXNlcnZlcygpO1xuICAgIGlmIChyZXNlcnZlcyA8IEZFU1RJVkFMX1dBVEVSX1JFUSB8fCB0aGlzLm1vcmFsZSA8IEZFU1RJVkFMX01PUkFMRV9SRVEpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMuY29uc3VtZVdhdGVyKDkwKTtcbiAgICB0aGlzLmZlc3RpdmFsQ29vbGRvd24gPSBGRVNUSVZBTF9DT09MRE9XTl9TRUM7XG4gICAgdGhpcy5mZXN0aXZhbFRpbWVyID0gRkVTVElWQUxfRFVSQVRJT05fU0VDO1xuICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDIwKTtcbiAgICB0aGlzLnBvcHVsYXRpb24gKz0gMTIwO1xuICAgIHRoaXMuc3RvbmUgKz0gNjA7XG4gICAgdGhpcy5zY29yZSArPSAyNTA7XG5cbiAgICB0aGlzLnNwYXduRmVzdGl2YWxCb2F0cygpO1xuXG4gICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgdHlwZTogJ2Zlc3RpdmFsJyxcbiAgICAgIG1lc3NhZ2U6ICdXYXRlciBGZXN0aXZhbCBCb2F0IFJhY2VzIHVuaXRlIHRoZSBkaXN0cmljdHMhICsxMjAgUG9wLCArMjAlIE1vcmFsZSwgKzYwIFN0b25lIScsXG4gICAgICBzZXZlcml0eTogJ2NlbGVicmF0ZScsXG4gICAgfSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIGNvbnN1bWVXYXRlcihhbW91bnQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHRvdGFsID0gdGhpcy5nZXRUb3RhbFdhdGVyUmVzZXJ2ZXMoKTtcbiAgICBpZiAodG90YWwgPD0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IHJhdGlvID0gTWF0aC5taW4oMSwgYW1vdW50IC8gdG90YWwpO1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuZ3JpZFtyXVtjXTtcbiAgICAgICAgaWYgKHQudHlwZSA9PT0gJ2NhbmFsJyB8fCB0LnR5cGUgPT09ICdiYXJheScgfHwgdC50eXBlID09PSAnc2x1aWNlJykge1xuICAgICAgICAgIHQud2F0ZXIgPSBNYXRoLm1heCgwLCB0LndhdGVyICogKDEgLSByYXRpbykpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZlc3RpdmFsQm9hdHMoKTogdm9pZCB7XG4gICAgdGhpcy5ib2F0cyA9IFtdO1xuICAgIC8vIEZpbmQgY29ubmVjdGVkIHdhdGVyd2F5IHBhdGhzIGZvciByYWNpbmcgYm9hdHNcbiAgICBjb25zdCB3YXRlcndheXM6IFRpbGVEYXRhW10gPSBbXTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLmdyaWRbcl1bY107XG4gICAgICAgIGlmICgodC50eXBlID09PSAnY2FuYWwnIHx8IHQudHlwZSA9PT0gJ2JhcmF5JyB8fCB0LnR5cGUgPT09ICdzbHVpY2UnKSAmJiB0LndhdGVyID4gMTApIHtcbiAgICAgICAgICB3YXRlcndheXMucHVzaCh0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBpZiAod2F0ZXJ3YXlzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgLy8gQnVpbGQgdXAgdG8gMyBkaXN0aW5jdCB3YWxrcyB0aHJvdWdoIGNvbm5lY3RlZCB3YXRlcndheXNcbiAgICBjb25zdCBib2F0Q291bnQgPSBNYXRoLm1pbigzLCBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHdhdGVyd2F5cy5sZW5ndGggLyA0KSkpO1xuICAgIGZvciAobGV0IGIgPSAwOyBiIDwgYm9hdENvdW50OyBiKyspIHtcbiAgICAgIGNvbnN0IHN0YXJ0ID0gd2F0ZXJ3YXlzWyhiICogNSkgJSB3YXRlcndheXMubGVuZ3RoXTtcbiAgICAgIGNvbnN0IHBhdGg6IEFycmF5PHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH0+ID0gW3sgY29sOiBzdGFydC5jb2wsIHJvdzogc3RhcnQucm93IH1dO1xuICAgICAgbGV0IGN1cnIgPSBzdGFydDtcbiAgICAgIGxldCBwcmV2S2V5ID0gJyc7XG4gICAgICBmb3IgKGxldCBzdGVwID0gMDsgc3RlcCA8IDI2OyBzdGVwKyspIHtcbiAgICAgICAgY29uc3QgbmVpZ2hib3JzOiBUaWxlRGF0YVtdID0gW107XG4gICAgICAgIGZvciAoY29uc3QgW2RjLCBkcl0gb2YgRElSUykge1xuICAgICAgICAgIGNvbnN0IG4gPSB0aGlzLmdldFRpbGUoY3Vyci5jb2wgKyBkYywgY3Vyci5yb3cgKyBkcik7XG4gICAgICAgICAgaWYgKG4gJiYgKG4udHlwZSA9PT0gJ2NhbmFsJyB8fCBuLnR5cGUgPT09ICdiYXJheScgfHwgKG4udHlwZSA9PT0gJ3NsdWljZScgJiYgbi5nYXRlT3BlbikpKSB7XG4gICAgICAgICAgICBuZWlnaGJvcnMucHVzaChuKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5laWdoYm9ycy5sZW5ndGggPT09IDApIGJyZWFrO1xuICAgICAgICBjb25zdCBmaWx0ZXJlZCA9IG5laWdoYm9ycy5maWx0ZXIoKG4pID0+IGAke24uY29sfSwke24ucm93fWAgIT09IHByZXZLZXkpO1xuICAgICAgICBjb25zdCBwb29sID0gZmlsdGVyZWQubGVuZ3RoID4gMCA/IGZpbHRlcmVkIDogbmVpZ2hib3JzO1xuICAgICAgICBjb25zdCBuZXh0ID0gcG9vbFsoc3RlcCArIGIgKiAzKSAlIHBvb2wubGVuZ3RoXTtcbiAgICAgICAgcHJldktleSA9IGAke2N1cnIuY29sfSwke2N1cnIucm93fWA7XG4gICAgICAgIHBhdGgucHVzaCh7IGNvbDogbmV4dC5jb2wsIHJvdzogbmV4dC5yb3cgfSk7XG4gICAgICAgIGN1cnIgPSBuZXh0O1xuICAgICAgfVxuICAgICAgaWYgKHBhdGgubGVuZ3RoID49IDIpIHtcbiAgICAgICAgdGhpcy5ib2F0cy5wdXNoKHtcbiAgICAgICAgICBpZDogdGhpcy5uZXh0Qm9hdElkKyssXG4gICAgICAgICAgcGF0aCxcbiAgICAgICAgICBwcm9ncmVzczogMCxcbiAgICAgICAgICBzcGVlZDogMi4yICsgYiAqIDAuMzUsXG4gICAgICAgICAgeDogcGF0aFswXS5jb2wsXG4gICAgICAgICAgeTogcGF0aFswXS5yb3csXG4gICAgICAgICAgYW5nbGU6IDAsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGVwKHJhd0R0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMSwgTWF0aC5tYXgoMCwgcmF3RHQpKTtcbiAgICBpZiAoZHQgPD0gMCkgcmV0dXJuO1xuXG4gICAgLy8gQW5pbWF0ZSB0aXRsZSBzY3JlZW4gZ2VudGx5IGluIGJhY2tncm91bmQgd2l0aG91dCBjaGFuZ2luZyB3aW4vbG9zc1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5zdGVwSHlkcmF1bGljcyhkdCAqIDAuNTUsIHRydWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSByZXR1cm47XG5cbiAgICBjb25zdCBzaW1EdCA9IGR0ICogdGhpcy5zcGVlZDtcblxuICAgIC8vIENvb2xkb3duc1xuICAgIHRoaXMub2ZmZXJpbmdDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMub2ZmZXJpbmdDb29sZG93biAtIHNpbUR0KTtcbiAgICB0aGlzLmZlc3RpdmFsQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmZlc3RpdmFsQ29vbGRvd24gLSBzaW1EdCk7XG4gICAgdGhpcy5mbG9vZFdhcm5Db29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuZmxvb2RXYXJuQ29vbGRvd24gLSBzaW1EdCk7XG5cbiAgICBpZiAodGhpcy5mZXN0aXZhbFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5mZXN0aXZhbFRpbWVyID0gTWF0aC5tYXgoMCwgdGhpcy5mZXN0aXZhbFRpbWVyIC0gc2ltRHQpO1xuICAgICAgdGhpcy51cGRhdGVCb2F0cyhzaW1EdCk7XG4gICAgICBpZiAodGhpcy5mZXN0aXZhbFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5ib2F0cyA9IFtdO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNlYXNvbmFsIGNsb2NrXG4gICAgdGhpcy55ZWFyVGltZXIgKz0gc2ltRHQ7XG4gICAgaWYgKHRoaXMueWVhclRpbWVyID49IFlFQVJfRFVSQVRJT05fU0VDKSB7XG4gICAgICB0aGlzLnllYXJUaW1lciAtPSBZRUFSX0RVUkFUSU9OX1NFQztcbiAgICAgIHRoaXMuY29tcGxldGVZZWFyKCk7XG4gICAgfVxuXG4gICAgY29uc3QgcHJvZ3Jlc3MgPSB0aGlzLnllYXJUaW1lciAvIFlFQVJfRFVSQVRJT05fU0VDO1xuICAgIGlmIChwcm9ncmVzcyA8IE1PTlNPT05fRU5EKSB7XG4gICAgICB0aGlzLnNlYXNvbiA9ICdtb25zb29uJztcbiAgICB9IGVsc2UgaWYgKHByb2dyZXNzIDwgRUFSTFlfRFJZX0VORCkge1xuICAgICAgdGhpcy5zZWFzb24gPSAnZWFybHlfZHJ5JztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zZWFzb24gPSAnbGF0ZV9kcnknO1xuICAgIH1cblxuICAgIC8vIFVwc3RyZWFtIERlZm9yZXN0YXRpb24gLyBTaWx0IFN1cmdlIGV2ZW50c1xuICAgIGlmICh0aGlzLnNpbHRTdXJnZVRpbWVyID4gMCkge1xuICAgICAgdGhpcy5zaWx0U3VyZ2VUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMuc2lsdFN1cmdlVGltZXIgLSBzaW1EdCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubmV4dFNpbHRTdXJnZUluIC09IHNpbUR0O1xuICAgICAgaWYgKHRoaXMubmV4dFNpbHRTdXJnZUluIDw9IDAgJiYgdGhpcy5zZWFzb24gPT09ICdtb25zb29uJykge1xuICAgICAgICB0aGlzLnNpbHRTdXJnZVRpbWVyID0gMTQ7XG4gICAgICAgIHRoaXMuc2lsdFN1cmdlQ2xlYXJlZCA9IDA7XG4gICAgICAgIHRoaXMubmV4dFNpbHRTdXJnZUluID0gMzQ7XG4gICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICB0eXBlOiAnc2lsdF9zdXJnZScsXG4gICAgICAgICAgbWVzc2FnZTogJ1Vwc3RyZWFtIERlZm9yZXN0YXRpb24hIEhlYXZ5IHNpbHQgZW50ZXJpbmcgbm9ydGhlcm4gY2FuYWxzIFx1MjAxNCB1c2UgRHJlZGdlIScsXG4gICAgICAgICAgc2V2ZXJpdHk6ICdhbGVydCcsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEh5ZHJhdWxpYyAmIFN0YXRlY3JhZnQgc3RlcFxuICAgIHRoaXMuc3RlcEh5ZHJhdWxpY3Moc2ltRHQsIGZhbHNlKTtcbiAgICB0aGlzLnN0ZXBQYWRkaWVzQW5kVGVtcGxlcyhzaW1EdCk7XG5cbiAgICAvLyBDaGVjayBUcml1bXBoIG1pbGVzdG9uZSAob25jZSBwZXIgcnVuLCBhbGxvd3MgZW5kbGVzcyBwbGF5KVxuICAgIGlmICghdGhpcy50cml1bXBoU2hvd24gJiYgdGhpcy5wb3B1bGF0aW9uID49IFRSSVVNUEhfUE9QX0dPQUwgJiYgdGhpcy50b3RhbEhhcnZlc3RzID49IDMpIHtcbiAgICAgIHRoaXMudHJpdW1waFNob3duID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gNTAwO1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAndHJpdW1waCcsXG4gICAgICAgIG1lc3NhZ2U6ICdSb3lhbCBUcml1bXBoISBBbmdrb3IgZmxvdXJpc2hlcyBhcyBhIGdyYW5kIGh5ZHJhdWxpYyBtZXRyb3BvbGlzIScsXG4gICAgICAgIHNldmVyaXR5OiAnY2VsZWJyYXRlJyxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIENoZWNrIEdhbWUgT3ZlclxuICAgIGlmICh0aGlzLm1vcmFsZSA8PSAwKSB7XG4gICAgICB0aGlzLm1vcmFsZSA9IDA7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgIHR5cGU6ICdnYW1lb3ZlcicsXG4gICAgICAgIG1lc3NhZ2U6ICdDaXRpemVuIG1vcmFsZSBjb2xsYXBzZWQuIFRoZSByZXNlcnZvaXJzIG9mIEFuZ2tvciBoYXZlIHJ1biBzaWxlbnQuJyxcbiAgICAgICAgc2V2ZXJpdHk6ICdhbGVydCcsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlWWVhcigpOiB2b2lkIHtcbiAgICBjb25zdCBtZXRHb2FsID0gdGhpcy5oYXJ2ZXN0c1RoaXNZZWFyID49IEhBUlZFU1RfR09BTF9QRVJfWUVBUjtcbiAgICBpZiAobWV0R29hbCkge1xuICAgICAgdGhpcy5zdG9uZSArPSA1MDtcbiAgICAgIHRoaXMucG9wdWxhdGlvbiArPSA2NTtcbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDEwKTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMzAwO1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAneWVhcl9jb21wbGV0ZScsXG4gICAgICAgIG1lc3NhZ2U6IGBZZWFyICR7dGhpcy55ZWFyfSBNYW5kYXRlIEZ1bGZpbGxlZCEgKCR7dGhpcy5oYXJ2ZXN0c1RoaXNZZWFyfS8zIEhhcnZlc3RzKSArNTAgU3RvbmUsICs2NSBQb3AhYCxcbiAgICAgICAgc2V2ZXJpdHk6ICdjZWxlYnJhdGUnLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5tYXgoMCwgdGhpcy5tb3JhbGUgLSAxMik7XG4gICAgICB0aGlzLnN0b25lICs9IDE1O1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAneWVhcl9jb21wbGV0ZScsXG4gICAgICAgIG1lc3NhZ2U6IGBZZWFyICR7dGhpcy55ZWFyfSBlbmRlZCB3aXRoICR7dGhpcy5oYXJ2ZXN0c1RoaXNZZWFyfS8zIEhhcnZlc3RzLiBTdG9yZSBtb3JlIEJhcmF5IHdhdGVyIGZvciB0aGUgRHJ5IFNlYXNvbiFgLFxuICAgICAgICBzZXZlcml0eTogJ2FsZXJ0JyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICB0aGlzLnllYXIgKz0gMTtcbiAgICB0aGlzLmhhcnZlc3RzVGhpc1llYXIgPSAwO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwSHlkcmF1bGljcyhkdDogbnVtYmVyLCB0aXRsZURlbW86IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBzZWFzb25DZmcgPSBTRUFTT05fSU5GT1t0aGlzLnNlYXNvbl07XG4gICAgY29uc3Qgc3VyZ2VNdWx0ID0gdGhpcy5zaWx0U3VyZ2VUaW1lciA+IDAgPyAzLjIgOiAxLjA7XG5cbiAgICAvLyAxLiBSaXZlciBpbmZsb3cgJiBldmFwb3JhdGlvbiAmIHNpbHQgYWNjdW11bGF0aW9uXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICB0LmZsb3dYICo9IDAuODU7XG4gICAgICAgIHQuZmxvd1kgKj0gMC44NTtcbiAgICAgICAgdC5mbG9vZEFsZXJ0ID0gTWF0aC5tYXgoMCwgdC5mbG9vZEFsZXJ0IC0gZHQgKiAwLjQ1KTtcblxuICAgICAgICBpZiAodC50eXBlID09PSAncml2ZXJfc291cmNlJykge1xuICAgICAgICAgIHQud2F0ZXIgPSBNYXRoLm1pbih0LmNhcGFjaXR5ICogMS4xNSwgdC53YXRlciArIHNlYXNvbkNmZy5pbmZsb3dQZXJTb3VyY2UgKiBkdCk7XG4gICAgICAgIH0gZWxzZSBpZiAodC50eXBlID09PSAnY2FuYWwnIHx8IHQudHlwZSA9PT0gJ2JhcmF5JyB8fCB0LnR5cGUgPT09ICdzbHVpY2UnKSB7XG4gICAgICAgICAgLy8gRXZhcG9yYXRpb25cbiAgICAgICAgICB0LndhdGVyID0gTWF0aC5tYXgoMCwgdC53YXRlciAtIHNlYXNvbkNmZy5ldmFwb3JhdGlvbiAqIGR0KTtcblxuICAgICAgICAgIC8vIFNvdXRoIGVkZ2Ugc3BpbGx3YXkgZHJhaW5hZ2VcbiAgICAgICAgICBpZiAociA9PT0gR1JJRF9ST1dTIC0gMSAmJiAodC50eXBlID09PSAnY2FuYWwnIHx8ICh0LnR5cGUgPT09ICdzbHVpY2UnICYmIHQuZ2F0ZU9wZW4pKSkge1xuICAgICAgICAgICAgaWYgKHQud2F0ZXIgPiB0LmNhcGFjaXR5ICogMC40NSkge1xuICAgICAgICAgICAgICBjb25zdCB2ZW50ID0gKHQud2F0ZXIgLSB0LmNhcGFjaXR5ICogMC40NSkgKiAyLjIgKiBkdDtcbiAgICAgICAgICAgICAgdC53YXRlciAtPSB2ZW50O1xuICAgICAgICAgICAgICB0LmZsb3dZICs9IDAuNDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICAvLyBTaWx0IGFjY3VtdWxhdGlvbiAoaGVhdmllciBuZWFyIG5vcnRoIGNhdGNobWVudCByaXZlcnMgYW5kIGR1cmluZyBtb25zb29uL3N1cmdlcylcbiAgICAgICAgICBpZiAoIXRpdGxlRGVtbyAmJiB0LndhdGVyID4gMTIpIHtcbiAgICAgICAgICAgIGNvbnN0IG5vcnRoRmFjdG9yID0gTWF0aC5tYXgoMC4zNSwgMS4zNSAtIHIgKiAwLjExKTtcbiAgICAgICAgICAgIGNvbnN0IHJhdGUgPSBzZWFzb25DZmcuc2lsdFJhdGUgKiBub3J0aEZhY3RvciAqIHN1cmdlTXVsdCAqICh0LnR5cGUgPT09ICdiYXJheScgPyAwLjQ1IDogMS4wKTtcbiAgICAgICAgICAgIHQuc2lsdCA9IE1hdGgubWluKDEwMCwgdC5zaWx0ICsgcmF0ZSAqIGR0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBXYXRlciBkaWZmdXNpb24gYmV0d2VlbiBvcnRob2dvbmFsbHkgY29ubmVjdGVkIHdhdGVyd2F5c1xuICAgIGNvbnN0IGRlbHRhOiBudW1iZXJbXVtdID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogR1JJRF9ST1dTIH0sICgpID0+IG5ldyBBcnJheShHUklEX0NPTFMpLmZpbGwoMCkpO1xuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCBhID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAoIXRoaXMuY2FuRmxvd1Rocm91Z2goYSkgfHwgYS5jYXBhY2l0eSA8PSAwKSBjb250aW51ZTtcblxuICAgICAgICBjb25zdCBhUmF0aW8gPSBhLndhdGVyIC8gYS5jYXBhY2l0eTtcbiAgICAgICAgY29uc3QgYUNvbmR1Y3QgPSBNYXRoLm1heCgwLjE4LCAxIC0gYS5zaWx0IC8gMTI1KTtcblxuICAgICAgICAvLyBPbmx5IGNoZWNrIHJpZ2h0IGFuZCBkb3duIG5laWdoYm9ycyB0byBhdm9pZCBkb3VibGUtY291bnRpbmcgcGFpcnNcbiAgICAgICAgY29uc3QgcGFpcnM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICAgICAgICAgIFsxLCAwXSxcbiAgICAgICAgICBbMCwgMV0sXG4gICAgICAgIF07XG4gICAgICAgIGZvciAoY29uc3QgW2RjLCBkcl0gb2YgcGFpcnMpIHtcbiAgICAgICAgICBjb25zdCBiID0gdGhpcy5nZXRUaWxlKGMgKyBkYywgciArIGRyKTtcbiAgICAgICAgICBpZiAoIWIgfHwgIXRoaXMuY2FuRmxvd1Rocm91Z2goYikgfHwgYi5jYXBhY2l0eSA8PSAwKSBjb250aW51ZTtcblxuICAgICAgICAgIGNvbnN0IGJSYXRpbyA9IGIud2F0ZXIgLyBiLmNhcGFjaXR5O1xuICAgICAgICAgIGNvbnN0IGJDb25kdWN0ID0gTWF0aC5tYXgoMC4xOCwgMSAtIGIuc2lsdCAvIDEyNSk7XG4gICAgICAgICAgY29uc3QgZGlmZiA9IGFSYXRpbyAtIGJSYXRpbztcbiAgICAgICAgICBpZiAoTWF0aC5hYnMoZGlmZikgPCAwLjAwMikgY29udGludWU7XG5cbiAgICAgICAgICBjb25zdCBjb25kdWN0ID0gTWF0aC5taW4oYUNvbmR1Y3QsIGJDb25kdWN0KTtcbiAgICAgICAgICBjb25zdCBmbG93U3BlZWQgPSAzLjIgKiBjb25kdWN0O1xuICAgICAgICAgIGNvbnN0IHRyYW5zZmVyID0gZGlmZiAqIE1hdGgubWluKGEuY2FwYWNpdHksIGIuY2FwYWNpdHkpICogZmxvd1NwZWVkICogZHQ7XG5cbiAgICAgICAgICAvLyBDbGFtcCB0cmFuc2ZlciBzbyBuZWl0aGVyIGdvZXMgbmVnYXRpdmVcbiAgICAgICAgICBjb25zdCBjbGFtcGVkID1cbiAgICAgICAgICAgIHRyYW5zZmVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWluKHRyYW5zZmVyLCBhLndhdGVyICogMC40NSlcbiAgICAgICAgICAgICAgOiBNYXRoLm1heCh0cmFuc2ZlciwgLWIud2F0ZXIgKiAwLjQ1KTtcblxuICAgICAgICAgIGRlbHRhW3JdW2NdIC09IGNsYW1wZWQ7XG4gICAgICAgICAgZGVsdGFbciArIGRyXVtjICsgZGNdICs9IGNsYW1wZWQ7XG5cbiAgICAgICAgICBjb25zdCBkaXJTaWduID0gTWF0aC5zaWduKGNsYW1wZWQpO1xuICAgICAgICAgIGEuZmxvd1ggKz0gZGMgKiBkaXJTaWduICogMC4zNTtcbiAgICAgICAgICBhLmZsb3dZICs9IGRyICogZGlyU2lnbiAqIDAuMzU7XG4gICAgICAgICAgYi5mbG93WCArPSBkYyAqIGRpclNpZ24gKiAwLjM1O1xuICAgICAgICAgIGIuZmxvd1kgKz0gZHIgKiBkaXJTaWduICogMC4zNTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEFwcGx5IGRlbHRhcyBhbmQgY2hlY2sgZm9yIGZsb29kIG92ZXJmbG93XG4gICAgbGV0IGZsb29kVHJpZ2dlcmVkID0gZmFsc2U7XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICB0LndhdGVyID0gTWF0aC5tYXgoMCwgdC53YXRlciArIGRlbHRhW3JdW2NdKTtcblxuICAgICAgICBpZiAoIXRpdGxlRGVtbyAmJiAodC50eXBlID09PSAnY2FuYWwnIHx8IHQudHlwZSA9PT0gJ3NsdWljZScpKSB7XG4gICAgICAgICAgY29uc3QgZWZmZWN0aXZlQ2FwID0gdC5jYXBhY2l0eSAqICgxIC0gKHQuc2lsdCAvIDEwMCkgKiAwLjQyKTtcbiAgICAgICAgICBpZiAodC53YXRlciA+IGVmZmVjdGl2ZUNhcCAqIDEuMDQpIHtcbiAgICAgICAgICAgIGNvbnN0IGV4Y2VzcyA9IHQud2F0ZXIgLSBlZmZlY3RpdmVDYXA7XG4gICAgICAgICAgICB0LndhdGVyID0gZWZmZWN0aXZlQ2FwO1xuICAgICAgICAgICAgdC5mbG9vZEFsZXJ0ID0gMS4wO1xuICAgICAgICAgICAgZmxvb2RUcmlnZ2VyZWQgPSB0cnVlO1xuXG4gICAgICAgICAgICAvLyBDYXNjYWRpbmcgZmxvb2QgZGFtYWdlIHRvIGFkamFjZW50IHBhZGRpZXMgJiB0ZW1wbGVzXG4gICAgICAgICAgICBmb3IgKGNvbnN0IFtkYywgZHJdIG9mIERJUlMpIHtcbiAgICAgICAgICAgICAgY29uc3QgbmIgPSB0aGlzLmdldFRpbGUoYyArIGRjLCByICsgZHIpO1xuICAgICAgICAgICAgICBpZiAoIW5iKSBjb250aW51ZTtcbiAgICAgICAgICAgICAgaWYgKG5iLnR5cGUgPT09ICdwYWRkeScpIHtcbiAgICAgICAgICAgICAgICBuYi5ncm93dGggPSBNYXRoLm1heCgwLCBuYi5ncm93dGggLSBleGNlc3MgKiAwLjU1KTtcbiAgICAgICAgICAgICAgICBuYi5mbG9vZEFsZXJ0ID0gMC45O1xuICAgICAgICAgICAgICB9IGVsc2UgaWYgKG5iLnR5cGUgPT09ICd0ZW1wbGUnKSB7XG4gICAgICAgICAgICAgICAgbmIudGVtcGxlSGVhbHRoID0gTWF0aC5tYXgoMTAsIG5iLnRlbXBsZUhlYWx0aCAtIGV4Y2VzcyAqIDAuMjUpO1xuICAgICAgICAgICAgICAgIG5iLmZsb29kQWxlcnQgPSAwLjg1O1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWF4KDAsIHRoaXMubW9yYWxlIC0gMC44ICogZHQgKiA0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodC5jYXBhY2l0eSA+IDAgJiYgdC53YXRlciA+IHQuY2FwYWNpdHkpIHtcbiAgICAgICAgICB0LndhdGVyID0gdC5jYXBhY2l0eTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChmbG9vZFRyaWdnZXJlZCAmJiB0aGlzLmZsb29kV2FybkNvb2xkb3duIDw9IDApIHtcbiAgICAgIHRoaXMuZmxvb2RXYXJuQ29vbGRvd24gPSA3O1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAnZmxvb2QnLFxuICAgICAgICBtZXNzYWdlOiAnTW9uc29vbiBGbG9vZCBPdmVyZmxvdyEgRHJlZGdlIHNpbHRlZCBjYW5hbHMsIGJ1aWxkIEJhcmF5cywgb3Igb3BlbiBhIHNvdXRoIFNwaWxsd2F5IScsXG4gICAgICAgIHNldmVyaXR5OiAnYWxlcnQnLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGVwUGFkZGllc0FuZFRlbXBsZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGxldCBoeWRyYXRlZFRlbXBsZXMgPSAwO1xuICAgIGxldCB0b3RhbFRlbXBsZXMgPSAwO1xuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuXG4gICAgICAgIGlmICh0LnR5cGUgPT09ICdwYWRkeScpIHtcbiAgICAgICAgICAvLyBBYnNvcmIgbW9pc3R1cmUgZnJvbSBhZGphY2VudCB3YXRlcndheXMgb3Igd2V0IHBhZGRpZXNcbiAgICAgICAgICBsZXQgaW5jb21pbmcgPSAwO1xuICAgICAgICAgIGZvciAoY29uc3QgW2RjLCBkcl0gb2YgRElSUykge1xuICAgICAgICAgICAgY29uc3QgbmIgPSB0aGlzLmdldFRpbGUoYyArIGRjLCByICsgZHIpO1xuICAgICAgICAgICAgaWYgKCFuYikgY29udGludWU7XG4gICAgICAgICAgICBpZiAoXG4gICAgICAgICAgICAgIChuYi50eXBlID09PSAnY2FuYWwnIHx8XG4gICAgICAgICAgICAgICAgbmIudHlwZSA9PT0gJ2JhcmF5JyB8fFxuICAgICAgICAgICAgICAgIG5iLnR5cGUgPT09ICdyaXZlcl9zb3VyY2UnIHx8XG4gICAgICAgICAgICAgICAgbmIudHlwZSA9PT0gJ3RlbXBsZScgfHxcbiAgICAgICAgICAgICAgICAobmIudHlwZSA9PT0gJ3NsdWljZScgJiYgbmIuZ2F0ZU9wZW4pKSAmJlxuICAgICAgICAgICAgICBuYi53YXRlciA+IDVcbiAgICAgICAgICAgICkge1xuICAgICAgICAgICAgICBjb25zdCBkcmF3ID0gTWF0aC5taW4obmIud2F0ZXIgKiAwLjE1LCA3LjUgKiBkdCk7XG4gICAgICAgICAgICAgIG5iLndhdGVyIC09IGRyYXc7XG4gICAgICAgICAgICAgIGluY29taW5nICs9IGRyYXcgKiAzLjE7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKG5iLnR5cGUgPT09ICdwYWRkeScgJiYgbmIubW9pc3R1cmUgPiB0Lm1vaXN0dXJlICsgMTIpIHtcbiAgICAgICAgICAgICAgaW5jb21pbmcgKz0gKG5iLm1vaXN0dXJlIC0gdC5tb2lzdHVyZSkgKiAwLjE2ICogZHQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgY29uc3QgZXZhcCA9IFNFQVNPTl9JTkZPW3RoaXMuc2Vhc29uXS5ldmFwb3JhdGlvbiAqIDEuNDUgKiBkdDtcbiAgICAgICAgICB0Lm1vaXN0dXJlID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCB0Lm1vaXN0dXJlICsgaW5jb21pbmcgLSBldmFwKSk7XG5cbiAgICAgICAgICAvLyBHcm93IHJpY2UgaWYgaGVhbHRoeSBtb2lzdHVyZSBhbmQgbm90IGFjdGl2ZWx5IGZsb29kZWRcbiAgICAgICAgICBpZiAodC5tb2lzdHVyZSA+PSAyMCAmJiB0LmZsb29kQWxlcnQgPCAwLjMpIHtcbiAgICAgICAgICAgIGNvbnN0IG1vaXN0dXJlQm9udXMgPSB0Lm1vaXN0dXJlID49IDQ1ID8gMS4yNSA6IDAuODU7XG4gICAgICAgICAgICB0Lmdyb3d0aCArPSAzLjggKiBtb2lzdHVyZUJvbnVzICogZHQ7XG4gICAgICAgICAgICBpZiAodC5ncm93dGggPj0gMTAwKSB7XG4gICAgICAgICAgICAgIHQuZ3Jvd3RoID0gNTtcbiAgICAgICAgICAgICAgdGhpcy5vblBsb3RIYXJ2ZXN0ZWQoYywgcik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSBlbHNlIGlmICh0Lm1vaXN0dXJlIDwgMTApIHtcbiAgICAgICAgICAgIHQuZ3Jvd3RoID0gTWF0aC5tYXgoMCwgdC5ncm93dGggLSAxLjUgKiBkdCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHQudHlwZSA9PT0gJ3RlbXBsZScpIHtcbiAgICAgICAgICB0b3RhbFRlbXBsZXMrKztcbiAgICAgICAgICAvLyBUZW1wbGVzIGNvbnN1bWUgbW9hdCB3YXRlciB0byBzdXN0YWluIHVyYmFuIHBvcHVsYXRpb25cbiAgICAgICAgICBjb25zdCBjb25zdW1wdGlvbiA9IDIuNiAqIGR0O1xuICAgICAgICAgIGlmICh0LndhdGVyID49IGNvbnN1bXB0aW9uKSB7XG4gICAgICAgICAgICB0LndhdGVyIC09IGNvbnN1bXB0aW9uO1xuICAgICAgICAgICAgdC50ZW1wbGVIZWFsdGggPSBNYXRoLm1pbigxMDAsIHQudGVtcGxlSGVhbHRoICsgNC41ICogZHQpO1xuICAgICAgICAgICAgaHlkcmF0ZWRUZW1wbGVzKys7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHQud2F0ZXIgPSAwO1xuICAgICAgICAgICAgdC50ZW1wbGVIZWFsdGggPSBNYXRoLm1heCgwLCB0LnRlbXBsZUhlYWx0aCAtIDQuMCAqIGR0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQb3B1bGF0aW9uICYgTW9yYWxlIGRyaWZ0IGJhc2VkIG9uIFRlbXBsZSBoeWRyYXRpb25cbiAgICBpZiAodG90YWxUZW1wbGVzID4gMCkge1xuICAgICAgY29uc3QgcmF0aW8gPSBoeWRyYXRlZFRlbXBsZXMgLyB0b3RhbFRlbXBsZXM7XG4gICAgICBpZiAocmF0aW8gPj0gMC42Nikge1xuICAgICAgICB0aGlzLnBvcHVsYXRpb24gKz0gKDIuNCArIHJhdGlvICogMi4yKSAqIGR0O1xuICAgICAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb3JhbGUgKyAwLjU1ICogZHQpO1xuICAgICAgICB0aGlzLnN0b25lICs9IDAuNjUgKiBkdDtcbiAgICAgIH0gZWxzZSBpZiAocmF0aW8gPj0gMC4zMykge1xuICAgICAgICB0aGlzLnBvcHVsYXRpb24gKz0gMC42ICogZHQ7XG4gICAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5tYXgoMCwgdGhpcy5tb3JhbGUgLSAwLjQ1ICogZHQpO1xuICAgICAgICB0aGlzLnN0b25lICs9IDAuMyAqIGR0O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5wb3B1bGF0aW9uID0gTWF0aC5tYXgoNTAsIHRoaXMucG9wdWxhdGlvbiAtIDEuOCAqIGR0KTtcbiAgICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLm1vcmFsZSAtIDEuOCAqIGR0KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnNjb3JlID0gTWF0aC5tYXgoXG4gICAgICB0aGlzLnNjb3JlLFxuICAgICAgTWF0aC5yb3VuZCh0aGlzLnBvcHVsYXRpb24gKyB0aGlzLnRvdGFsSGFydmVzdHMgKiAxMjAgKyAodGhpcy55ZWFyIC0gMSkgKiAyMDApXG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgb25QbG90SGFydmVzdGVkKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3RvbmUgKz0gMTI7XG4gICAgdGhpcy5wb3B1bGF0aW9uICs9IDg7XG4gICAgdGhpcy5zY29yZSArPSAzNTtcbiAgICB0aGlzLmhhcnZlc3RQbG90Q291bnRlciArPSAxO1xuXG4gICAgaWYgKHRoaXMuaGFydmVzdFBsb3RDb3VudGVyID49IFBMT1RTX1BFUl9ST1lBTF9IQVJWRVNUKSB7XG4gICAgICB0aGlzLmhhcnZlc3RQbG90Q291bnRlciA9IDA7XG4gICAgICB0aGlzLmhhcnZlc3RzVGhpc1llYXIgKz0gMTtcbiAgICAgIHRoaXMudG90YWxIYXJ2ZXN0cyArPSAxO1xuICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMubW9yYWxlICsgNCk7XG4gICAgICB0aGlzLnN0b25lICs9IDE4O1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAnaGFydmVzdCcsXG4gICAgICAgIGNvbCxcbiAgICAgICAgcm93LFxuICAgICAgICBtZXNzYWdlOiBgUmljZSBIYXJ2ZXN0ICMke3RoaXMuaGFydmVzdHNUaGlzWWVhcn0gZ2F0aGVyZWQhICgrMTggU3RvbmUsICs0JSBNb3JhbGUpYCxcbiAgICAgICAgc2V2ZXJpdHk6ICdjZWxlYnJhdGUnLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgdHlwZTogJ2hhcnZlc3QnLFxuICAgICAgICBjb2wsXG4gICAgICAgIHJvdyxcbiAgICAgICAgbWVzc2FnZTogJysxMiBTdG9uZScsXG4gICAgICAgIHNldmVyaXR5OiAnaW5mbycsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUJvYXRzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGJvYXQgb2YgdGhpcy5ib2F0cykge1xuICAgICAgaWYgKGJvYXQucGF0aC5sZW5ndGggPCAyKSBjb250aW51ZTtcbiAgICAgIGJvYXQucHJvZ3Jlc3MgPSAoYm9hdC5wcm9ncmVzcyArIGJvYXQuc3BlZWQgKiBkdCkgJSAoYm9hdC5wYXRoLmxlbmd0aCAtIDEpO1xuICAgICAgY29uc3QgaWR4ID0gTWF0aC5mbG9vcihib2F0LnByb2dyZXNzKTtcbiAgICAgIGNvbnN0IGZyYWMgPSBib2F0LnByb2dyZXNzIC0gaWR4O1xuICAgICAgY29uc3QgYSA9IGJvYXQucGF0aFtpZHhdO1xuICAgICAgY29uc3QgYiA9IGJvYXQucGF0aFtpZHggKyAxXSA/PyBib2F0LnBhdGhbMF07XG4gICAgICBib2F0LnggPSBhLmNvbCArIChiLmNvbCAtIGEuY29sKSAqIGZyYWM7XG4gICAgICBib2F0LnkgPSBhLnJvdyArIChiLnJvdyAtIGEucm93KSAqIGZyYWM7XG4gICAgICBib2F0LmFuZ2xlID0gTWF0aC5hdGFuMihiLnJvdyAtIGEucm93LCBiLmNvbCAtIGEuY29sKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHB1c2hFdmVudChldjogU2ltRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLmV2ZW50cy5wdXNoKGV2KTtcbiAgfVxuXG4gIHB1YmxpYyBkcmFpbkV2ZW50cygpOiBTaW1FdmVudFtdIHtcbiAgICBpZiAodGhpcy5ldmVudHMubGVuZ3RoID09PSAwKSByZXR1cm4gW107XG4gICAgY29uc3QgY29weSA9IHRoaXMuZXZlbnRzO1xuICAgIHRoaXMuZXZlbnRzID0gW107XG4gICAgcmV0dXJuIGNvcHk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IE1hdGgucm91bmQodGhpcy5zY29yZSksXG4gICAgICBsaXZlczogTWF0aC5tYXgoMCwgTWF0aC5jZWlsKHRoaXMubW9yYWxlIC8gMzQpKSxcbiAgICAgIHllYXI6IHRoaXMueWVhcixcbiAgICAgIHNlYXNvbjogdGhpcy5zZWFzb24sXG4gICAgICBzZWFzb25OYW1lOiBTRUFTT05fSU5GT1t0aGlzLnNlYXNvbl0ubmFtZSxcbiAgICAgIHllYXJQcm9ncmVzczogdGhpcy55ZWFyVGltZXIgLyBZRUFSX0RVUkFUSU9OX1NFQyxcbiAgICAgIGhhcnZlc3RzVGhpc1llYXI6IHRoaXMuaGFydmVzdHNUaGlzWWVhcixcbiAgICAgIHRvdGFsSGFydmVzdHM6IHRoaXMudG90YWxIYXJ2ZXN0cyxcbiAgICAgIHBvcHVsYXRpb246IE1hdGgucm91bmQodGhpcy5wb3B1bGF0aW9uKSxcbiAgICAgIHdhdGVyUmVzZXJ2ZXM6IHRoaXMuZ2V0VG90YWxXYXRlclJlc2VydmVzKCksXG4gICAgICBtb3JhbGU6IE1hdGgucm91bmQodGhpcy5tb3JhbGUpLFxuICAgICAgc3RvbmU6IE1hdGguZmxvb3IodGhpcy5zdG9uZSksXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgc3BlZWQ6IHRoaXMuc3BlZWQsXG4gICAgICBzZWxlY3RlZFRvb2w6IHRoaXMuc2VsZWN0ZWRUb29sLFxuICAgICAgc2lsdFN1cmdlQWN0aXZlOiB0aGlzLnNpbHRTdXJnZVRpbWVyID4gMCxcbiAgICAgIGZlc3RpdmFsQWN0aXZlOiB0aGlzLmZlc3RpdmFsVGltZXIgPiAwLFxuICAgICAgZmVzdGl2YWxDb29sZG93bjogTWF0aC5jZWlsKHRoaXMuZmVzdGl2YWxDb29sZG93biksXG4gICAgICBvZmZlcmluZ0Nvb2xkb3duOiBNYXRoLmNlaWwodGhpcy5vZmZlcmluZ0Nvb2xkb3duKSxcbiAgICAgIHRyaXVtcGhTaG93bjogdGhpcy50cml1bXBoU2hvd24sXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgc2VsZWN0ZWRUb29sOiB0aGlzLnNlbGVjdGVkVG9vbCxcbiAgICAgICAgc3RvbmU6IE1hdGguZmxvb3IodGhpcy5zdG9uZSksXG4gICAgICAgIG1vcmFsZTogTWF0aC5yb3VuZCh0aGlzLm1vcmFsZSksXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDNERuQixNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElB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
