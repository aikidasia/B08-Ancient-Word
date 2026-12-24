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

  // ../tmp/pf-build-phaser-shim-YDH0Kz/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-YDH0Kz/phaser-global-shim.cjs"(exports, module) {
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
  var SFX_TRACKS = {
    bgm: "assets/audio/bgm_texcoco.mp3",
    ripple: "assets/audio/sfx_ripple.wav",
    plant: "assets/audio/sfx_plant.wav",
    chinampa: "assets/audio/sfx_chinampa.wav",
    dike: "assets/audio/sfx_dike.wav",
    sluice: "assets/audio/sfx_sluice.wav",
    harvest: "assets/audio/sfx_harvest.wav",
    coin: "assets/audio/sfx_coin.wav",
    event: "assets/audio/sfx_event.wav",
    click: "assets/audio/sfx_click.wav",
    error: "assets/audio/sfx_error.wav"
  };
  var GameAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "tenochtitlan_muted",
        defaultSfxMinGapMs: 65
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.mgr.load(SFX_TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.mgr.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playSfx(name, opts) {
      if (!name || !SFX_TRACKS[name]) return;
      this.mgr.playSfx(name, {
        volume: opts?.volume ?? 0.65,
        rate: opts?.rate ?? 1,
        jitter: opts?.jitter ?? 0.06
      });
    }
    toggleMute() {
      this.mgr.toggleMute();
      return this.mgr.isMuted();
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/types.ts
  var CROP_CONFIGS = {
    maize: {
      id: "maize",
      name: "Maize",
      growSeconds: 13,
      seedCost: 4,
      baseSellPrice: 12,
      scoreValue: 25,
      frameIndex: 1
    },
    marigold: {
      id: "marigold",
      name: "Marigold",
      growSeconds: 16,
      seedCost: 7,
      baseSellPrice: 20,
      scoreValue: 40,
      frameIndex: 2
    },
    herbs: {
      id: "herbs",
      name: "Rare Herbs",
      growSeconds: 20,
      seedCost: 14,
      baseSellPrice: 38,
      scoreValue: 75,
      frameIndex: 3
    }
  };
  var TOOL_COSTS = {
    harvest: 0,
    chinampa: 12,
    plant: 0,
    dike: 10,
    sluice: 16
  };

  // src/simulation.ts
  var GRID_COLS = 22;
  var GRID_ROWS = 16;
  var TILE_SIZE = 64;
  var WORLD_WIDTH = GRID_COLS * TILE_SIZE;
  var WORLD_HEIGHT = GRID_ROWS * TILE_SIZE;
  var DAY_DURATION_SEC = 26;
  var INTERACT_RANGE_PX = 148;
  var EVENT_POOL = [
    {
      id: "bonus_harvest",
      title: "Bonus Harvest",
      shortLabel: "Bonus Harvest",
      description: "Fertile silt washes into the canals! +2 Rare Herb seeds, +1 Craft Good, and crops grow 40% faster.",
      tone: "festival"
    },
    {
      id: "drought_stress",
      title: "Drought Stress",
      shortLabel: "Drought!",
      description: "Dry mountain winds shrink freshwater spring reach! Use dikes and sluice gates to protect thirsty chinampas.",
      tone: "drought"
    },
    {
      id: "maize_feast",
      title: "Maize Feast",
      shortLabel: "Maize Feast",
      description: "Citizens celebrate the harvest! Maize sells for +60% Cacao and harvesting Maize yields bonus Marigold seeds.",
      tone: "festival"
    },
    {
      id: "codex_equinox",
      title: "Codex Equinox",
      shortLabel: "Codex Equinox",
      description: "Traveling scholars & priests gather at Tlatelolco! Rare Herbs & Craft Goods sell for 2\xD7 Cacao.",
      tone: "festival"
    },
    {
      id: "tribute_jubilee",
      title: "Tribute Jubilee",
      shortLabel: "Tribute Jubilee",
      description: "Altepetl envoys arrive bearing jade and feathers! +25 Cacao, +1 Craft Good, and +8 relations with all towns.",
      tone: "festival"
    }
  ];
  var LakeSimulation = class {
    tiles = [];
    cacao = 80;
    score = 0;
    stability = 100;
    day = 1;
    dayTimer = 0;
    craftGoods = 1;
    crops = {
      maize: 2,
      marigold: 1,
      herbs: 0
    };
    seeds = {
      maize: 5,
      marigold: 2,
      herbs: 1
    };
    altepetls = [];
    activeEvent = {
      id: "calm",
      title: "Spring Flow",
      shortLabel: "Spring Flow",
      description: "Clear mountain springs feed Tenochtitlan canals.",
      tone: "normal",
      daysRemaining: 1
    };
    selectedTool = "harvest";
    selectedSeed = "maize";
    victoryTriggered = false;
    endlessMode = false;
    gameOver = false;
    gameOverReason = "";
    eventCursor = 0;
    pendingPopups = [];
    waterDirty = true;
    constructor() {
      this.reset();
    }
    reset() {
      this.cacao = 80;
      this.score = 0;
      this.stability = 100;
      this.day = 1;
      this.dayTimer = 0;
      this.craftGoods = 1;
      this.crops = { maize: 2, marigold: 1, herbs: 0 };
      this.seeds = { maize: 5, marigold: 2, herbs: 1 };
      this.selectedTool = "harvest";
      this.selectedSeed = "maize";
      this.victoryTriggered = false;
      this.endlessMode = false;
      this.gameOver = false;
      this.gameOverReason = "";
      this.eventCursor = 0;
      this.pendingPopups = [];
      this.activeEvent = {
        id: "calm",
        title: "Spring Flow",
        shortLabel: "Spring Flow",
        description: "Clear mountain springs feed Tenochtitlan canals.",
        tone: "normal",
        daysRemaining: 1
      };
      this.altepetls = [
        {
          id: "texcoco",
          name: "Texcoco",
          specialty: "Scholars & Stone Dikes",
          relation: 62,
          stance: "balanced",
          status: "neutral"
        },
        {
          id: "tlacopan",
          name: "Tlacopan",
          specialty: "Causeway Timber & Trade",
          relation: 58,
          stance: "balanced",
          status: "neutral"
        },
        {
          id: "xochimilco",
          name: "Xochimilco",
          specialty: "Willow & Flower Chinampas",
          relation: 68,
          stance: "fair",
          status: "neutral"
        }
      ];
      this.initGrid();
      this.recomputeWater();
    }
    initGrid() {
      this.tiles = [];
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        const row = [];
        for (let gx = 0; gx < GRID_COLS; gx++) {
          row.push({
            gx,
            gy,
            kind: "water",
            water: "brackish",
            freshDist: Infinity,
            brackishDist: Infinity,
            crop: null,
            growth: 0,
            health: 100,
            hydration: "healthy"
          });
        }
        this.tiles.push(row);
      }
      for (let gy = 6; gy <= 8; gy++) {
        for (let gx = 9; gx <= 11; gx++) {
          this.tiles[gy][gx].kind = "temple";
        }
      }
      const springs = [
        [8, 7],
        [12, 7],
        [10, 5]
      ];
      for (const [sx, sy] of springs) {
        this.tiles[sy][sx].kind = "spring";
      }
      this.setStarterChinampa(8, 6, "maize", 1);
      this.setStarterChinampa(12, 6, "marigold", 0.65);
      this.setStarterChinampa(10, 9, null, 0);
      this.tiles[7][4].kind = "dike";
      this.tiles[8][4].kind = "dike";
      this.tiles[7][17].kind = "dike";
      this.tiles[8][17].kind = "dike";
    }
    setStarterChinampa(gx, gy, crop, growth) {
      const t = this.tiles[gy][gx];
      t.kind = "chinampa";
      t.crop = crop;
      t.growth = growth;
      t.health = 100;
    }
    getTile(gx, gy) {
      if (gx < 0 || gy < 0 || gx >= GRID_COLS || gy >= GRID_ROWS) return null;
      return this.tiles[gy][gx];
    }
    isNavigable(gx, gy) {
      const t = this.getTile(gx, gy);
      if (!t) return false;
      return t.kind === "water" || t.kind === "sluice_open";
    }
    recomputeWater() {
      const freshRange = this.activeEvent.id === "drought_stress" ? 4 : 6;
      const rivalSurge = this.getRivalCount() > 0 ? 1 : 0;
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const t = this.tiles[gy][gx];
          t.freshDist = Infinity;
          t.brackishDist = Infinity;
        }
      }
      const freshQ = [];
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          if (this.tiles[gy][gx].kind === "spring") {
            this.tiles[gy][gx].freshDist = 0;
            freshQ.push([gx, gy]);
          }
        }
      }
      const dirs = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
      let head = 0;
      while (head < freshQ.length) {
        const [cx, cy] = freshQ[head++];
        const curDist = this.tiles[cy][cx].freshDist;
        if (curDist >= freshRange) continue;
        for (const [dx, dy] of dirs) {
          const nx = cx + dx;
          const ny = cy + dy;
          const nt = this.getTile(nx, ny);
          if (!nt) continue;
          if (nt.kind !== "water" && nt.kind !== "sluice_open") continue;
          if (nt.freshDist > curDist + 1) {
            nt.freshDist = curDist + 1;
            freshQ.push([nx, ny]);
          }
        }
      }
      const brackQ = [];
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const onEdge = gx <= 1 || gx >= GRID_COLS - 2 || gy <= 1 || gy >= GRID_ROWS - 2;
          if (onEdge && this.tiles[gy][gx].kind === "water") {
            this.tiles[gy][gx].brackishDist = 0;
            brackQ.push([gx, gy]);
          }
        }
      }
      head = 0;
      while (head < brackQ.length) {
        const [cx, cy] = brackQ[head++];
        const curDist = this.tiles[cy][cx].brackishDist;
        for (const [dx, dy] of dirs) {
          const nx = cx + dx;
          const ny = cy + dy;
          const nt = this.getTile(nx, ny);
          if (!nt) continue;
          if (nt.kind !== "water" && nt.kind !== "sluice_open") continue;
          if (nt.brackishDist > curDist + 1) {
            nt.brackishDist = curDist + 1;
            brackQ.push([nx, ny]);
          }
        }
      }
      const freshAdvantage = (this.activeEvent.id === "drought_stress" ? -1 : 1) - rivalSurge;
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const t = this.tiles[gy][gx];
          if (t.kind === "spring") {
            t.water = "fresh";
          } else if (t.kind === "water" || t.kind === "sluice_open") {
            if (t.freshDist <= freshRange && (t.brackishDist === Infinity || t.freshDist <= t.brackishDist + freshAdvantage)) {
              t.water = "fresh";
            } else if (t.brackishDist < Infinity) {
              t.water = "brackish";
            } else {
              t.water = "dry";
            }
          } else {
            t.water = "fresh";
          }
        }
      }
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const t = this.tiles[gy][gx];
          if (t.kind !== "chinampa") continue;
          let adjFresh = 0;
          let adjBrackish = 0;
          for (const [dx, dy] of dirs) {
            const nt = this.getTile(gx + dx, gy + dy);
            if (!nt) continue;
            if (nt.kind === "spring" || (nt.kind === "water" || nt.kind === "sluice_open") && nt.water === "fresh") {
              adjFresh++;
            } else if ((nt.kind === "water" || nt.kind === "sluice_open") && nt.water === "brackish") {
              adjBrackish++;
            }
          }
          if (t.health <= 0) {
            t.hydration = "withered";
          } else if (adjBrackish > 0 && adjFresh === 0) {
            t.hydration = "stressed";
          } else if (adjFresh >= 2) {
            t.hydration = "thriving";
          } else if (adjFresh === 1) {
            t.hydration = "healthy";
          } else {
            t.hydration = "stressed";
          }
        }
      }
      this.waterDirty = false;
    }
    step(dtSeconds) {
      if (this.gameOver) return;
      if (this.waterDirty) this.recomputeWater();
      const growthMult = this.activeEvent.id === "bonus_harvest" ? 1.4 : 1;
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const t = this.tiles[gy][gx];
          if (t.kind !== "chinampa") continue;
          if (t.hydration === "thriving") {
            t.health = Math.min(100, t.health + dtSeconds * 8);
            if (t.crop && t.growth < 1) {
              const cfg = CROP_CONFIGS[t.crop];
              t.growth = Math.min(1, t.growth + dtSeconds / cfg.growSeconds * 1.3 * growthMult);
            }
          } else if (t.hydration === "healthy") {
            t.health = Math.min(100, t.health + dtSeconds * 4);
            if (t.crop && t.growth < 1) {
              const cfg = CROP_CONFIGS[t.crop];
              t.growth = Math.min(1, t.growth + dtSeconds / cfg.growSeconds * growthMult);
            }
          } else if (t.hydration === "stressed") {
            const decay = this.activeEvent.id === "drought_stress" ? 6.5 : 4.2;
            t.health = Math.max(0, t.health - dtSeconds * decay);
            if (t.health <= 0) {
              t.hydration = "withered";
              t.crop = null;
              t.growth = 0;
            }
          }
        }
      }
      this.dayTimer += dtSeconds;
      if (this.dayTimer >= DAY_DURATION_SEC) {
        this.dayTimer -= DAY_DURATION_SEC;
        this.advanceDay();
      }
    }
    advanceDay() {
      this.day += 1;
      let dailyCacao = 0;
      let stabilityDelta = 0;
      for (const town of this.altepetls) {
        if (town.stance === "fair") {
          town.relation = Math.min(100, town.relation + 10);
          dailyCacao += 6;
        } else if (town.stance === "balanced") {
          dailyCacao += 14;
        } else {
          town.relation = Math.max(0, town.relation - 16);
          dailyCacao += 26;
        }
        this.refreshTownStatus(town);
        if (town.status === "allied") {
          dailyCacao += 14;
          stabilityDelta += 2;
        } else if (town.status === "rival") {
          stabilityDelta -= 12;
        }
      }
      this.cacao += dailyCacao;
      this.score += this.getAlliedCount() * 20 + this.getChinampaCount() * 5;
      this.stability = Math.max(0, Math.min(100, this.stability + stabilityDelta));
      if (this.stability <= 0) {
        this.gameOver = true;
        this.gameOverReason = "Rival Altepetl coalitions overwhelmed Tenochtitlan! Balance tribute fairly to keep the valley united.";
        return;
      }
      if (!this.victoryTriggered && !this.endlessMode && this.score >= 1200 && this.getAlliedCount() >= 3) {
        this.victoryTriggered = true;
        this.gameOver = true;
        this.gameOverReason = "All three Altepetl stand united in alliance and Tenochtitlan blooms across Lake Texcoco!";
        return;
      }
      this.activeEvent.daysRemaining -= 1;
      if (this.activeEvent.daysRemaining <= 0) {
        this.triggerNextEvent();
      }
      this.waterDirty = true;
      this.recomputeWater();
    }
    triggerNextEvent() {
      if (this.getRivalCount() > 0 && this.day % 2 === 0) {
        this.activeEvent = {
          id: "rival_coalition",
          title: "Rival Altepetl Coalition",
          shortLabel: "Rival Surge!",
          description: "Angered by heavy tribute, rival towns disrupt market prices (-25%) and push brackish surges! Send gifts or switch to Fair Pact.",
          tone: "drought",
          daysRemaining: 2
        };
        this.pendingPopups.push({
          title: this.activeEvent.title,
          description: this.activeEvent.description,
          tone: "drought"
        });
        return;
      }
      const next = EVENT_POOL[this.eventCursor % EVENT_POOL.length];
      this.eventCursor += 1;
      this.activeEvent = { ...next, daysRemaining: 2 };
      if (next.id === "bonus_harvest") {
        this.seeds.herbs += 2;
        this.craftGoods += 1;
      } else if (next.id === "tribute_jubilee") {
        this.cacao += 25;
        this.craftGoods += 1;
        for (const town of this.altepetls) {
          town.relation = Math.min(100, town.relation + 8);
          this.refreshTownStatus(town);
        }
      }
      this.pendingPopups.push({
        title: next.title,
        description: next.description,
        tone: next.tone
      });
    }
    refreshTownStatus(town) {
      if (town.relation >= 75) town.status = "allied";
      else if (town.relation <= 25) town.status = "rival";
      else town.status = "neutral";
    }
    useToolOnTile(gx, gy) {
      const t = this.getTile(gx, gy);
      if (!t) return { ok: false, message: "Out of Lake Texcoco bounds.", sfx: "error" };
      const tool = this.selectedTool;
      if (tool === "harvest") {
        if (t.kind === "sluice_open" || t.kind === "sluice_closed") {
          t.kind = t.kind === "sluice_open" ? "sluice_closed" : "sluice_open";
          this.waterDirty = true;
          this.recomputeWater();
          const label = t.kind === "sluice_open" ? "Sluice Opened" : "Sluice Closed";
          return { ok: true, message: label, sfx: "sluice", floatingText: label, floatingColor: "#34d1cf", gx, gy };
        }
        if (t.kind === "chinampa") {
          if (t.hydration === "withered") {
            t.health = 65;
            t.hydration = "healthy";
            this.waterDirty = true;
            this.recomputeWater();
            return { ok: true, message: "Cleared withered reeds from chinampa.", sfx: "plant", floatingText: "Cleared!", floatingColor: "#f5c242", gx, gy };
          }
          if (t.crop && t.growth >= 1) {
            const cfg = CROP_CONFIGS[t.crop];
            this.crops[t.crop] += 1;
            this.score += cfg.scoreValue;
            let bonusText = `+1 ${cfg.name}`;
            if (this.activeEvent.id === "maize_feast" && t.crop === "maize") {
              this.seeds.marigold += 1;
              bonusText += " +1 Marigold Seed";
            }
            t.crop = null;
            t.growth = 0;
            return { ok: true, message: `Harvested ${cfg.name}!`, sfx: "harvest", floatingText: bonusText, floatingColor: "#f5c242", gx, gy };
          }
          return { ok: false, message: this.describeTile(t), sfx: "click" };
        }
        return { ok: false, message: this.describeTile(t), sfx: "click" };
      }
      if (tool === "chinampa") {
        const cost = TOOL_COSTS.chinampa;
        if (t.kind !== "water") {
          return { ok: false, message: "Anchor chinampas on open water tiles.", sfx: "error" };
        }
        if (this.cacao < cost) {
          return { ok: false, message: `Need ${cost} Cacao to anchor a chinampa.`, sfx: "error" };
        }
        this.cacao -= cost;
        t.kind = "chinampa";
        t.crop = null;
        t.growth = 0;
        t.health = 100;
        this.score += 15;
        this.waterDirty = true;
        this.recomputeWater();
        return { ok: true, message: "Anchored willow chinampa!", sfx: "chinampa", floatingText: "Chinampa Anchored", floatingColor: "#5ce195", gx, gy };
      }
      if (tool === "plant") {
        if (t.kind !== "chinampa") {
          return { ok: false, message: "Select a chinampa plot to plant seeds.", sfx: "error" };
        }
        if (t.hydration === "withered") {
          return { ok: false, message: "Restore freshwater or clear this withered plot first (Key 1).", sfx: "error" };
        }
        if (t.crop) {
          return { ok: false, message: "A crop is already growing on this plot.", sfx: "error" };
        }
        const seed = this.selectedSeed;
        if (this.seeds[seed] <= 0) {
          return { ok: false, message: `No ${CROP_CONFIGS[seed].name} seeds! Buy more at Tlatelolco Market [M].`, sfx: "error" };
        }
        this.seeds[seed] -= 1;
        t.crop = seed;
        t.growth = 0.05;
        return {
          ok: true,
          message: `Planted ${CROP_CONFIGS[seed].name}.`,
          sfx: "plant",
          floatingText: `Planted ${CROP_CONFIGS[seed].name}`,
          floatingColor: "#8ef5a8",
          gx,
          gy
        };
      }
      if (tool === "dike") {
        const cost = TOOL_COSTS.dike;
        if (t.kind !== "water") {
          return { ok: false, message: "Build causeway dikes on water tiles.", sfx: "error" };
        }
        if (this.cacao < cost) {
          return { ok: false, message: `Need ${cost} Cacao to build a causeway dike.`, sfx: "error" };
        }
        this.cacao -= cost;
        t.kind = "dike";
        this.score += 12;
        this.waterDirty = true;
        this.recomputeWater();
        return { ok: true, message: "Causeway dike built! Blocks brackish water.", sfx: "dike", floatingText: "Dike Built", floatingColor: "#f5ead4", gx, gy };
      }
      if (tool === "sluice") {
        const cost = TOOL_COSTS.sluice;
        if (t.kind === "sluice_open" || t.kind === "sluice_closed") {
          t.kind = t.kind === "sluice_open" ? "sluice_closed" : "sluice_open";
          this.waterDirty = true;
          this.recomputeWater();
          const label = t.kind === "sluice_open" ? "Sluice Opened" : "Sluice Closed";
          return { ok: true, message: label, sfx: "sluice", floatingText: label, floatingColor: "#34d1cf", gx, gy };
        }
        if (t.kind !== "water" && t.kind !== "dike") {
          return { ok: false, message: "Build sluice gates on water or convert a dike.", sfx: "error" };
        }
        if (this.cacao < cost) {
          return { ok: false, message: `Need ${cost} Cacao to build a sluice gate.`, sfx: "error" };
        }
        this.cacao -= cost;
        t.kind = "sluice_open";
        this.score += 18;
        this.waterDirty = true;
        this.recomputeWater();
        return { ok: true, message: "Sluice gate built! Click with Harvest or Sluice to open/close.", sfx: "sluice", floatingText: "Sluice Gate Built", floatingColor: "#34d1cf", gx, gy };
      }
      return { ok: false, message: "Select a tool." };
    }
    getSellPrice(item) {
      const rivalPenalty = this.getRivalCount() > 0 ? 0.75 : 1;
      let base = item === "craft" ? 45 : CROP_CONFIGS[item].baseSellPrice;
      if (this.activeEvent.id === "maize_feast" && item === "maize") base = Math.round(base * 1.6);
      if (this.activeEvent.id === "codex_equinox" && (item === "herbs" || item === "craft")) base = Math.round(base * 2);
      return Math.max(4, Math.round(base * rivalPenalty));
    }
    sellItem(item) {
      if (item === "craft") {
        if (this.craftGoods <= 0) return { ok: false, message: "No Craft Goods to sell.", sfx: "error" };
        const price2 = this.getSellPrice("craft");
        this.craftGoods -= 1;
        this.cacao += price2;
        this.score += 30;
        return { ok: true, message: `Sold Craft Good for +${price2} Cacao!`, sfx: "coin" };
      }
      if (this.crops[item] <= 0) return { ok: false, message: `No ${CROP_CONFIGS[item].name} to sell.`, sfx: "error" };
      const price = this.getSellPrice(item);
      this.crops[item] -= 1;
      this.cacao += price;
      this.score += 10;
      return { ok: true, message: `Sold ${CROP_CONFIGS[item].name} for +${price} Cacao!`, sfx: "coin" };
    }
    buySeeds(crop, qty = 3) {
      const cost = CROP_CONFIGS[crop].seedCost * qty;
      if (this.cacao < cost) return { ok: false, message: `Need ${cost} Cacao.`, sfx: "error" };
      this.cacao -= cost;
      this.seeds[crop] += qty;
      return { ok: true, message: `Bought ${qty} ${CROP_CONFIGS[crop].name} seeds!`, sfx: "coin" };
    }
    setAltepetlStance(townId, stance) {
      const town = this.altepetls.find((a) => a.id === townId);
      if (!town) return { ok: false, message: "Town not found." };
      town.stance = stance;
      return { ok: true, message: `${town.name} set to ${stance.toUpperCase()} tribute.`, sfx: "click" };
    }
    giftAltepetl(townId) {
      const town = this.altepetls.find((a) => a.id === townId);
      if (!town) return { ok: false, message: "Town not found." };
      if (this.crops.marigold >= 1) {
        this.crops.marigold -= 1;
      } else if (this.crops.maize >= 2) {
        this.crops.maize -= 2;
      } else {
        return { ok: false, message: "Need 1 Marigold or 2 Maize to send a diplomatic gift.", sfx: "error" };
      }
      town.relation = Math.min(100, town.relation + 18);
      this.refreshTownStatus(town);
      this.score += 35;
      this.waterDirty = true;
      this.recomputeWater();
      return { ok: true, message: `Gift sent to ${town.name}! Relations +18.`, sfx: "harvest" };
    }
    describeTile(t) {
      if (t.kind === "temple") return "Templo Mayor Plaza \u2014 Sacred heart of Tenochtitlan.";
      if (t.kind === "spring") return "Freshwater Spring \u2014 Channels pure turquoise water into canals.";
      if (t.kind === "dike") return "Causeway Dike \u2014 Blocks salty brackish water from entering canals.";
      if (t.kind === "sluice_open") return "Sluice Gate (OPEN) \u2014 Lets freshwater & canoe pass. Click with Key 1 or 5 to close.";
      if (t.kind === "sluice_closed") return "Sluice Gate (CLOSED) \u2014 Seals off brackish water. Click with Key 1 or 5 to open.";
      if (t.kind === "chinampa") {
        const hyd = t.hydration === "thriving" ? "Thriving (Freshwater)" : t.hydration === "healthy" ? "Healthy (Freshwater)" : t.hydration === "withered" ? "Withered! Clear with Key 1" : "Stressed! Needs Freshwater Canal";
        if (!t.crop) return `Chinampa Plot \u2022 ${hyd} \u2022 Plant seeds with Key 3.`;
        const cfg = CROP_CONFIGS[t.crop];
        const pct = Math.round(t.growth * 100);
        if (pct >= 100) return `Chinampa (${cfg.name} RIPE!) \u2022 Click with Key 1 to harvest!`;
        return `Chinampa (${cfg.name} ${pct}%) \u2022 ${hyd}`;
      }
      if (t.water === "fresh") return "Freshwater Canal \u2014 Ideal for anchoring chinampas (Key 2).";
      if (t.water === "brackish") return "Brackish Lake Water \u2014 Build a Causeway Dike (Key 4) to block salt intrusion.";
      return "Low Shallow Basin \u2014 Open a Sluice Gate to bring spring freshwater here.";
    }
    getChinampaCount() {
      let n = 0;
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          if (this.tiles[gy][gx].kind === "chinampa") n++;
        }
      }
      return n;
    }
    getDikeCount() {
      let n = 0;
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const k = this.tiles[gy][gx].kind;
          if (k === "dike" || k === "sluice_open" || k === "sluice_closed") n++;
        }
      }
      return n;
    }
    getAlliedCount() {
      return this.altepetls.filter((a) => a.status === "allied").length;
    }
    getRivalCount() {
      return this.altepetls.filter((a) => a.status === "rival").length;
    }
    getDailyAllianceBonus() {
      return this.getAlliedCount() * 14;
    }
  };

  // src/ui.ts
  var CodexUI = class {
    cb;
    marketOpen = false;
    bannerTimeout = null;
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    titleOverlay = document.getElementById("title-overlay");
    marketOverlay = document.getElementById("market-overlay");
    gameoverOverlay = document.getElementById("gameover-overlay");
    eventBanner = document.getElementById("event-banner");
    eventBannerTitle = document.getElementById("event-banner-title");
    eventBannerDesc = document.getElementById("event-banner-desc");
    elCacao = document.getElementById("hud-cacao");
    elScore = document.getElementById("hud-score");
    elStability = document.getElementById("hud-stability");
    elMaize = document.getElementById("hud-maize");
    elMarigold = document.getElementById("hud-marigold");
    elHerbs = document.getElementById("hud-herbs");
    elDay = document.getElementById("hud-day");
    elEventTag = document.getElementById("hud-event-tag");
    elDayProgress = document.getElementById("hud-day-progress");
    elInspector = document.getElementById("tile-inspector");
    elSeedBar = document.getElementById("seed-bar");
    elHotbarSeedLabel = document.getElementById("hotbar-seed-label");
    btnMute = document.getElementById("btn-mute");
    btnMarket = document.getElementById("btn-market");
    marketCacao = document.getElementById("market-cacao");
    marketEventNote = document.getElementById("market-event-note");
    marketSellList = document.getElementById("market-sell-list");
    marketBuyList = document.getElementById("market-buy-list");
    marketAllianceBonus = document.getElementById("market-alliance-bonus");
    altepetlList = document.getElementById("altepetl-list");
    constructor(cb) {
      this.cb = cb;
      this.bindEvents();
      this.adaptTouchHints();
    }
    adaptTouchHints() {
      const isCoarse = window.matchMedia?.("(pointer: coarse)").matches;
      if (isCoarse) {
        const hints = document.getElementById("title-controls");
        if (hints) {
          hints.innerHTML = `
          <div class="hint-box"><strong>Navigate Canoe</strong>Tap water to pole your canoe smoothly along canals.</div>
          <div class="hint-box"><strong>Build &amp; Farm</strong>Choose a tool below, then tap nearby tiles to build, plant &amp; harvest.</div>
          <div class="hint-box"><strong>Market &amp; Tribute</strong>Tap Market &amp; Tribute to trade crops and forge Altepetl alliances.</div>
        `;
        }
        this.elInspector.textContent = "Tap water to pole your canoe, or select a tool below and tap nearby tiles.";
      }
    }
    bindEvents() {
      document.getElementById("btn-start")?.addEventListener("click", () => this.cb.onStart());
      document.getElementById("btn-restart")?.addEventListener("click", () => this.cb.onRestart());
      document.getElementById("btn-continue")?.addEventListener("click", () => this.cb.onContinueEndless());
      this.btnMarket.addEventListener("click", () => this.cb.onToggleMarket());
      document.getElementById("btn-close-market")?.addEventListener("click", () => this.cb.onToggleMarket(false));
      this.btnMute.addEventListener("click", () => this.cb.onToggleMute());
      this.marketOverlay.addEventListener("click", (e) => {
        if (e.target === this.marketOverlay) this.cb.onToggleMarket(false);
      });
      document.querySelectorAll(".tool-slot").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tool = btn.dataset.tool;
          if (tool) this.cb.onSelectTool(tool);
        });
      });
      document.querySelectorAll(".seed-pill").forEach((btn) => {
        btn.addEventListener("click", () => {
          const seed = btn.dataset.seed;
          if (seed) this.cb.onSelectSeed(seed);
        });
      });
    }
    setScreen(screen) {
      this.titleOverlay.classList.toggle("hidden", screen !== "title");
      this.hudTop.classList.toggle("hidden", screen !== "playing");
      this.hudBottom.classList.toggle("hidden", screen !== "playing");
      this.gameoverOverlay.classList.toggle("hidden", screen !== "gameover");
      if (screen !== "playing") {
        this.setMarketOpen(false);
      }
    }
    setMarketOpen(open, sim) {
      this.marketOpen = open;
      this.marketOverlay.classList.toggle("hidden", !open);
      if (open && sim) {
        this.renderMarket(sim);
      }
    }
    setMuted(muted) {
      this.btnMute.textContent = muted ? "Audio: OFF" : "Audio: ON";
    }
    setInspectorText(text) {
      this.elInspector.textContent = text;
    }
    showEventPopup(popup) {
      this.eventBannerTitle.textContent = popup.title;
      this.eventBannerDesc.textContent = popup.description;
      this.eventBanner.classList.remove("hidden");
      if (this.bannerTimeout !== null) window.clearTimeout(this.bannerTimeout);
      this.bannerTimeout = window.setTimeout(() => {
        this.eventBanner.classList.add("hidden");
        this.bannerTimeout = null;
      }, 5200);
    }
    showGameOver(sim, bestScore) {
      const isVictory = sim.victoryTriggered;
      document.getElementById("gameover-crest").textContent = isVictory ? "Grand Tlatoani Milestone" : "Chronicle of Tenochtitlan";
      document.getElementById("gameover-title").textContent = isVictory ? "Lake Texcoco Blooms!" : "Tenochtitlan in Crisis";
      document.getElementById("gameover-desc").textContent = sim.gameOverReason;
      document.getElementById("go-score").textContent = String(sim.score);
      document.getElementById("go-days").textContent = String(sim.day);
      document.getElementById("go-best").textContent = String(Math.max(bestScore, sim.score));
      document.getElementById("btn-continue").classList.toggle("hidden", !isVictory);
      this.setScreen("gameover");
    }
    syncHud(sim) {
      this.elCacao.textContent = String(sim.cacao);
      this.elScore.textContent = String(sim.score);
      this.elStability.textContent = `${Math.round(sim.stability)}%`;
      this.elStability.className = sim.stability <= 35 ? "stat-val warn" : "stat-val jade";
      this.elMaize.textContent = String(sim.crops.maize);
      this.elMarigold.textContent = String(sim.crops.marigold);
      this.elHerbs.textContent = String(sim.crops.herbs);
      this.elDay.textContent = `Day ${sim.day}`;
      this.elEventTag.textContent = sim.activeEvent.shortLabel;
      this.elEventTag.className = sim.activeEvent.tone === "drought" ? "event-tag drought" : sim.activeEvent.tone === "festival" ? "event-tag festival" : "event-tag";
      const pct = Math.min(100, Math.round(sim.dayTimer / DAY_DURATION_SEC * 100));
      this.elDayProgress.style.width = `${pct}%`;
      const totalSurplus = sim.crops.maize + sim.crops.marigold + sim.crops.herbs + sim.craftGoods;
      this.btnMarket.classList.toggle("pulse", totalSurplus >= 4 || sim.getRivalCount() > 0);
      document.querySelectorAll(".tool-slot").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tool === sim.selectedTool);
      });
      this.elSeedBar.classList.toggle("hidden", sim.selectedTool !== "plant");
      const cfg = CROP_CONFIGS[sim.selectedSeed];
      this.elHotbarSeedLabel.textContent = `${cfg.name} (${sim.seeds[sim.selectedSeed]})`;
      document.getElementById("seed-cnt-maize").textContent = String(sim.seeds.maize);
      document.getElementById("seed-cnt-marigold").textContent = String(sim.seeds.marigold);
      document.getElementById("seed-cnt-herbs").textContent = String(sim.seeds.herbs);
      document.querySelectorAll(".seed-pill").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.seed === sim.selectedSeed);
      });
      if (this.marketOpen) {
        this.renderMarket(sim);
      }
    }
    renderMarket(sim) {
      this.marketCacao.textContent = `${sim.cacao} Cacao`;
      this.marketEventNote.textContent = `${sim.activeEvent.title}: ${sim.activeEvent.description}`;
      this.marketAllianceBonus.textContent = `+${sim.getDailyAllianceBonus()} Cacao/day`;
      const sellItems = [
        { key: "maize", name: "Maize", qty: sim.crops.maize },
        { key: "marigold", name: "Marigolds", qty: sim.crops.marigold },
        { key: "herbs", name: "Rare Herbs", qty: sim.crops.herbs },
        { key: "craft", name: "Craft Goods", qty: sim.craftGoods }
      ];
      this.marketSellList.innerHTML = sellItems.map((item) => {
        const price = sim.getSellPrice(item.key);
        return `
          <div class="trade-row">
            <div class="trade-info">
              <span class="trade-name">${item.name} (${item.qty})</span>
              <span class="trade-sub">Market rate: ${price} Cacao each</span>
            </div>
            <div class="trade-actions">
              <button class="mini-btn" data-sell="${item.key}" ${item.qty <= 0 ? "disabled" : ""}>Sell 1 (+${price})</button>
            </div>
          </div>
        `;
      }).join("");
      this.marketSellList.querySelectorAll("[data-sell]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.sell;
          this.cb.onSell(key);
        });
      });
      const seedTypes = ["maize", "marigold", "herbs"];
      this.marketBuyList.innerHTML = seedTypes.map((crop) => {
        const cfg = CROP_CONFIGS[crop];
        const packCost = cfg.seedCost * 3;
        return `
          <div class="trade-row">
            <div class="trade-info">
              <span class="trade-name">${cfg.name} Seeds (Owned: ${sim.seeds[crop]})</span>
              <span class="trade-sub">3 seeds for ${packCost} Cacao</span>
            </div>
            <div class="trade-actions">
              <button class="mini-btn" data-buy="${crop}" ${sim.cacao < packCost ? "disabled" : ""}>Buy 3 (-${packCost})</button>
            </div>
          </div>
        `;
      }).join("");
      this.marketBuyList.querySelectorAll("[data-buy]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const crop = btn.dataset.buy;
          this.cb.onBuySeeds(crop);
        });
      });
      this.altepetlList.innerHTML = sim.altepetls.map((town) => {
        const barColor = town.status === "allied" ? "#48c982" : town.status === "rival" ? "#ff6b4a" : "#f5c242";
        const statusLabel = town.status === "allied" ? "Allied (+14/day)" : town.status === "rival" ? "Rival Coalition!" : "Neutral";
        const canGift = sim.crops.marigold >= 1 || sim.crops.maize >= 2;
        return `
          <div class="altepetl-card">
            <div class="altepetl-top">
              <div>
                <div class="trade-name">${town.name}</div>
                <div class="trade-sub">${town.specialty} \u2022 Relation ${town.relation}/100</div>
              </div>
              <span class="badge ${town.status}">${statusLabel}</span>
            </div>
            <div class="rel-bar">
              <div class="rel-fill" style="width:${town.relation}%; background:${barColor};"></div>
            </div>
            <div class="stance-row">
              <button class="mini-btn ${town.stance === "fair" ? "active" : ""}" data-town="${town.id}" data-stance="fair">Fair Pact (+Rel)</button>
              <button class="mini-btn ${town.stance === "balanced" ? "active" : ""}" data-town="${town.id}" data-stance="balanced">Balanced</button>
              <button class="mini-btn danger ${town.stance === "heavy" ? "active" : ""}" data-town="${town.id}" data-stance="heavy">Heavy Tax (-Rel)</button>
              <button class="mini-btn" data-gift="${town.id}" ${!canGift ? "disabled" : ""}>Gift (+18 Rel)</button>
            </div>
          </div>
        `;
      }).join("");
      this.altepetlList.querySelectorAll("[data-stance]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const townId = btn.dataset.town;
          const stance = btn.dataset.stance;
          this.cb.onSetStance(townId, stance);
        });
      });
      this.altepetlList.querySelectorAll("[data-gift]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.cb.onGiftTown(btn.dataset.gift);
        });
      });
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var GameScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    ui;
    screen = "title";
    bestScore = 0;
    onSaveNeeded;
    waterTileSprite;
    waterOverlayGfx;
    cursorGfx;
    templeSprite;
    tileVisuals = [];
    playerSprite;
    playerX = 10.5 * TILE_SIZE;
    playerY = 10.5 * TILE_SIZE;
    playerVx = 0;
    playerVy = 0;
    playerAngle = 0;
    navTarget = null;
    rippleTimer = 0;
    ripples = [];
    hoverGx = -1;
    hoverGy = -1;
    keys;
    animTime = 0;
    hudSyncTimer = 0;
    waterRedrawNeeded = true;
    resizeHandler;
    constructor() {
      super("GameScene");
    }
    configure(audio, ui, saveData, onSaveNeeded) {
      this.audio = audio;
      this.ui = ui;
      this.bestScore = saveData.bestScore || 0;
      this.onSaveNeeded = onSaveNeeded;
    }
    preload() {
      this.load.image("lake_water", "assets/backgrounds/lake_water.png");
      this.load.image("canoe_engineer", "assets/sprites/canoe_engineer.png");
      this.load.image("temple_island", "assets/sprites/temple_island.png");
      this.load.image("chinampa_plot", "assets/sprites/chinampa_plot.png");
      this.load.image("spring_fountain", "assets/sprites/spring_fountain.png");
      this.load.spritesheet("crops_sheet", "assets/sprites/crops_sheet_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.spritesheet("dike_sluice_sheet", "assets/sprites/dike_sluice_sheet_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
    }
    create() {
      this.sim = new LakeSimulation();
      this.screen = "title";
      this.animTime = 0;
      this.hudSyncTimer = 0;
      this.waterRedrawNeeded = true;
      this.ripples = [];
      this.navTarget = null;
      this.hoverGx = -1;
      this.hoverGy = -1;
      this.resetPlayerPosition();
      this.waterTileSprite = this.add.tileSprite(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH, WORLD_HEIGHT, "lake_water").setDepth(0);
      this.waterOverlayGfx = this.add.graphics().setDepth(1);
      const templeCenterX = 10.5 * TILE_SIZE;
      const templeCenterY = 7.5 * TILE_SIZE;
      this.templeSprite = this.add.image(templeCenterX, templeCenterY, "temple_island").setDisplaySize(3 * TILE_SIZE * (512 / 384), 3 * TILE_SIZE * (512 / 384)).setDepth(4);
      this.tileVisuals = [];
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        const row = [];
        for (let gx = 0; gx < GRID_COLS; gx++) {
          row.push({ lastKind: "", lastCropKey: "" });
        }
        this.tileVisuals.push(row);
      }
      this.cursorGfx = this.add.graphics().setDepth(18);
      this.playerSprite = this.add.image(this.playerX, this.playerY, "canoe_engineer").setScale(0.27).setDepth(20);
      this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      this.handleResize(this.scale.width, this.scale.height);
      this.cameras.main.centerOn(templeCenterX, templeCenterY + 32);
      this.resizeHandler = (gameSize) => {
        this.handleResize(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.setupInput();
      this.syncWorldVisuals();
      this.drawWaterOverlay();
      this.ui.setScreen("title");
      this.ui.setMuted(this.audio.isMuted());
      this.ui.syncHud(this.sim);
    }
    resetPlayerPosition() {
      this.playerX = 9.5 * TILE_SIZE;
      this.playerY = 10.5 * TILE_SIZE;
      this.playerVx = 0;
      this.playerVy = 0;
      this.playerAngle = 0;
      this.navTarget = null;
    }
    handleResize(width, height) {
      const cam = this.cameras.main;
      if (!cam) return;
      cam.setViewport(0, 0, width, height);
      const minDim = Math.min(width, height);
      const zoom = import_phaser.default.Math.Clamp(minDim / 640, 0.72, 1.15);
      cam.setZoom(zoom);
    }
    setupInput() {
      const kb = this.input.keyboard;
      if (kb) {
        this.keys = {
          w: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          a: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          s: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          d: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          up: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP),
          down: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.DOWN),
          left: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.LEFT),
          right: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.RIGHT),
          space: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE),
          e: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E),
          m: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.M),
          one: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.ONE),
          two: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.TWO),
          three: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.THREE),
          four: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.FOUR),
          five: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.FIVE)
        };
        kb.on("keydown-ONE", () => this.selectTool("harvest"));
        kb.on("keydown-TWO", () => this.selectTool("chinampa"));
        kb.on("keydown-THREE", () => {
          if (this.sim.selectedTool === "plant") {
            const order = ["maize", "marigold", "herbs"];
            const next = order[(order.indexOf(this.sim.selectedSeed) + 1) % order.length];
            this.selectSeed(next);
          } else {
            this.selectTool("plant");
          }
        });
        kb.on("keydown-FOUR", () => this.selectTool("dike"));
        kb.on("keydown-FIVE", () => this.selectTool("sluice"));
        kb.on("keydown-M", () => {
          if (this.screen === "playing") this.toggleMarket();
        });
        kb.on("keydown-ESC", () => {
          if (this.ui.marketOpen) this.toggleMarket(false);
        });
        kb.on("keydown-SPACE", () => {
          if (this.screen === "playing" && !this.ui.marketOpen) {
            this.interactInFront();
          }
        });
        kb.on("keydown-E", () => {
          if (this.screen === "playing" && !this.ui.marketOpen) {
            this.interactInFront();
          }
        });
      }
      this.input.on("pointermove", (pointer) => {
        if (this.screen !== "playing" || this.ui.marketOpen) return;
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const gx = Math.floor(worldPt.x / TILE_SIZE);
        const gy = Math.floor(worldPt.y / TILE_SIZE);
        if (gx !== this.hoverGx || gy !== this.hoverGy) {
          this.hoverGx = gx;
          this.hoverGy = gy;
          const t = this.sim.getTile(gx, gy);
          if (t) this.ui.setInspectorText(this.sim.describeTile(t));
        }
      });
      this.input.on("pointerdown", (pointer) => {
        if (this.screen !== "playing" || this.ui.marketOpen) return;
        this.audio.unlockAndStartBgm();
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const gx = Math.floor(worldPt.x / TILE_SIZE);
        const gy = Math.floor(worldPt.y / TILE_SIZE);
        const tile = this.sim.getTile(gx, gy);
        if (!tile) return;
        this.hoverGx = gx;
        this.hoverGy = gy;
        const tileCenterX = (gx + 0.5) * TILE_SIZE;
        const tileCenterY = (gy + 0.5) * TILE_SIZE;
        const dist = import_phaser.default.Math.Distance.Between(this.playerX, this.playerY, tileCenterX, tileCenterY);
        const isActionableHere = dist <= INTERACT_RANGE_PX && (this.sim.selectedTool !== "harvest" || tile.kind === "chinampa" || tile.kind === "sluice_open" || tile.kind === "sluice_closed");
        if (isActionableHere) {
          this.performToolAt(gx, gy);
        } else if (this.sim.isNavigable(gx, gy)) {
          this.navTarget = { x: tileCenterX, y: tileCenterY };
          this.ui.setInspectorText(this.sim.describeTile(tile));
          this.spawnRipple(tileCenterX, tileCenterY, 3461583);
        } else {
          this.navTarget = { x: tileCenterX, y: tileCenterY };
          this.ui.setInspectorText(`Poling closer to interact \u2014 ${this.sim.describeTile(tile)}`);
        }
      });
    }
    startGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx("click");
      this.screen = "playing";
      this.ui.setScreen("playing");
      this.ui.syncHud(this.sim);
      this.cameras.main.startFollow(this.playerSprite, true, 0.1, 0.1);
      this.ui.setInspectorText(
        "Pole your canoe with WASD/Arrows or click water. Harvest the ripe golden Maize (Key 1) northwest of the temple!"
      );
    }
    restartGame() {
      this.audio.unlockAndStartBgm();
      this.audio.playSfx("click");
      this.sim.reset();
      this.resetPlayerPosition();
      this.playerSprite.setPosition(this.playerX, this.playerY).setRotation(0);
      this.waterRedrawNeeded = true;
      this.screen = "playing";
      this.ui.setScreen("playing");
      this.syncWorldVisuals();
      this.drawWaterOverlay();
      this.ui.syncHud(this.sim);
      this.cameras.main.startFollow(this.playerSprite, true, 0.1, 0.1);
    }
    continueEndless() {
      this.sim.endlessMode = true;
      this.sim.gameOver = false;
      this.screen = "playing";
      this.ui.setScreen("playing");
      this.ui.syncHud(this.sim);
    }
    selectTool(tool) {
      if (this.screen !== "playing") return;
      this.sim.selectedTool = tool;
      this.audio.playSfx("click");
      this.ui.syncHud(this.sim);
    }
    selectSeed(seed) {
      if (this.screen !== "playing") return;
      this.sim.selectedTool = "plant";
      this.sim.selectedSeed = seed;
      this.audio.playSfx("click");
      this.ui.syncHud(this.sim);
    }
    toggleMarket(force) {
      if (this.screen !== "playing") return;
      const next = force !== void 0 ? force : !this.ui.marketOpen;
      this.audio.playSfx("click");
      this.ui.setMarketOpen(next, this.sim);
    }
    interactInFront() {
      if (this.hoverGx >= 0 && this.hoverGy >= 0) {
        const cx = (this.hoverGx + 0.5) * TILE_SIZE;
        const cy = (this.hoverGy + 0.5) * TILE_SIZE;
        if (import_phaser.default.Math.Distance.Between(this.playerX, this.playerY, cx, cy) <= INTERACT_RANGE_PX) {
          this.performToolAt(this.hoverGx, this.hoverGy);
          return;
        }
      }
      const lookX = this.playerX + Math.sin(this.playerAngle) * TILE_SIZE * 0.9;
      const lookY = this.playerY - Math.cos(this.playerAngle) * TILE_SIZE * 0.9;
      const gx = Math.floor(lookX / TILE_SIZE);
      const gy = Math.floor(lookY / TILE_SIZE);
      this.performToolAt(gx, gy);
    }
    performToolAt(gx, gy) {
      const pgx = Math.floor(this.playerX / TILE_SIZE);
      const pgy = Math.floor(this.playerY / TILE_SIZE);
      if (gx === pgx && gy === pgy && (this.sim.selectedTool === "chinampa" || this.sim.selectedTool === "dike")) {
        this.ui.setInspectorText("Move your canoe to an adjacent tile before building here.");
        this.audio.playSfx("error");
        return;
      }
      const res = this.sim.useToolOnTile(gx, gy);
      if (res.sfx) this.audio.playSfx(res.sfx);
      this.ui.setInspectorText(res.message);
      if (res.ok) {
        this.waterRedrawNeeded = true;
        this.syncWorldVisuals();
        this.drawWaterOverlay();
        this.ui.syncHud(this.sim);
        if (res.floatingText) {
          this.spawnFloatingText(
            (gx + 0.5) * TILE_SIZE,
            (gy + 0.35) * TILE_SIZE,
            res.floatingText,
            res.floatingColor || "#f5c242"
          );
        }
        if (this.sim.score > this.bestScore) {
          this.bestScore = this.sim.score;
          this.onSaveNeeded?.(this.bestScore, this.sim.day);
        }
      }
    }
    spawnFloatingText(x, y, text, color = "#f5c242") {
      const txt = this.add.text(x, y, text, {
        fontFamily: "CodexUI, sans-serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        stroke: "#1a1410",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(30);
      this.tweens.add({
        targets: txt,
        y: y - 34,
        alpha: 0,
        duration: 950,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    spawnRipple(x, y, color = 12515839) {
      const circle = this.add.circle(x, y, 6, color, 0).setStrokeStyle(2, color, 0.65).setDepth(3);
      this.ripples.push({ gfx: circle, life: 0, maxLife: 0.65 });
    }
    stepSimulation(dtSeconds) {
      if (this.screen !== "playing" || this.ui.marketOpen) return;
      this.sim.step(dtSeconds);
      while (this.sim.pendingPopups.length > 0) {
        const popup = this.sim.pendingPopups.shift();
        this.ui.showEventPopup(popup);
        this.audio.playSfx("event");
        this.waterRedrawNeeded = true;
      }
      if (this.sim.gameOver) {
        this.screen = "gameover";
        if (this.sim.score > this.bestScore) {
          this.bestScore = this.sim.score;
        }
        this.onSaveNeeded?.(this.bestScore, this.sim.day);
        this.ui.showGameOver(this.sim, this.bestScore);
        return;
      }
      if (this.waterRedrawNeeded) {
        this.drawWaterOverlay();
        this.waterRedrawNeeded = false;
      }
      this.syncWorldVisuals();
      this.ui.syncHud(this.sim);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.animTime += dt;
      this.waterTileSprite.tilePositionX += dt * 11;
      this.waterTileSprite.tilePositionY += dt * 6;
      for (let i = this.ripples.length - 1; i >= 0; i--) {
        const r = this.ripples[i];
        r.life += dt;
        const t = r.life / r.maxLife;
        if (t >= 1) {
          r.gfx.destroy();
          this.ripples.splice(i, 1);
        } else {
          r.gfx.setScale(1 + t * 2.8);
          r.gfx.setAlpha((1 - t) * 0.65);
        }
      }
      if (this.screen === "title") {
        const cx = 10.5 * TILE_SIZE + Math.cos(this.animTime * 0.35) * 48;
        const cy = 8.2 * TILE_SIZE + Math.sin(this.animTime * 0.28) * 32;
        this.cameras.main.centerOn(cx, cy);
        this.playerSprite.setPosition(
          this.playerX + Math.sin(this.animTime * 1.1) * 5,
          this.playerY + Math.cos(this.animTime * 0.9) * 3
        );
        return;
      }
      if (this.screen !== "playing") return;
      if (!this.ui.marketOpen) {
        this.updatePlayerMovement(dt);
        this.sim.step(dt);
        while (this.sim.pendingPopups.length > 0) {
          const popup = this.sim.pendingPopups.shift();
          this.ui.showEventPopup(popup);
          this.audio.playSfx("event");
          this.waterRedrawNeeded = true;
        }
        if (this.sim.gameOver) {
          this.screen = "gameover";
          if (this.sim.score > this.bestScore) this.bestScore = this.sim.score;
          this.onSaveNeeded?.(this.bestScore, this.sim.day);
          this.ui.showGameOver(this.sim, this.bestScore);
          return;
        }
        if (this.waterRedrawNeeded) {
          this.drawWaterOverlay();
          this.waterRedrawNeeded = false;
        }
        this.syncWorldVisuals();
        this.drawCursor();
        this.hudSyncTimer += dt;
        if (this.hudSyncTimer >= 0.15) {
          this.hudSyncTimer = 0;
          this.ui.syncHud(this.sim);
        }
      }
    }
    updatePlayerMovement(dt) {
      let ix = 0;
      let iy = 0;
      if (this.keys) {
        if (this.keys.a.isDown || this.keys.left.isDown) ix -= 1;
        if (this.keys.d.isDown || this.keys.right.isDown) ix += 1;
        if (this.keys.w.isDown || this.keys.up.isDown) iy -= 1;
        if (this.keys.s.isDown || this.keys.down.isDown) iy += 1;
      }
      const pads = navigator.getGamepads?.();
      if (pads) {
        for (const pad of pads) {
          if (!pad) continue;
          if (Math.abs(pad.axes[0] || 0) > 0.22) ix += pad.axes[0];
          if (Math.abs(pad.axes[1] || 0) > 0.22) iy += pad.axes[1];
          break;
        }
      }
      if (ix !== 0 || iy !== 0) {
        this.navTarget = null;
        const len = Math.hypot(ix, iy);
        ix /= len;
        iy /= len;
      } else if (this.navTarget) {
        const dx = this.navTarget.x - this.playerX;
        const dy = this.navTarget.y - this.playerY;
        const dist = Math.hypot(dx, dy);
        if (dist < 14) {
          this.navTarget = null;
        } else {
          ix = dx / dist;
          iy = dy / dist;
        }
      }
      const accel = 760;
      const drag = 4.6;
      const maxSpeed = 205;
      this.playerVx += ix * accel * dt;
      this.playerVy += iy * accel * dt;
      this.playerVx *= Math.max(0, 1 - drag * dt);
      this.playerVy *= Math.max(0, 1 - drag * dt);
      const speed = Math.hypot(this.playerVx, this.playerVy);
      if (speed > maxSpeed) {
        this.playerVx = this.playerVx / speed * maxSpeed;
        this.playerVy = this.playerVy / speed * maxSpeed;
      }
      const radius = 17;
      const nextX = import_phaser.default.Math.Clamp(this.playerX + this.playerVx * dt, radius, WORLD_WIDTH - radius);
      if (this.canCanoeOccupy(nextX, this.playerY, radius)) {
        this.playerX = nextX;
      } else {
        this.playerVx = 0;
      }
      const nextY = import_phaser.default.Math.Clamp(this.playerY + this.playerVy * dt, radius, WORLD_HEIGHT - radius);
      if (this.canCanoeOccupy(this.playerX, nextY, radius)) {
        this.playerY = nextY;
      } else {
        this.playerVy = 0;
      }
      if (speed > 14) {
        const targetAngle = Math.atan2(this.playerVy, this.playerVx) + Math.PI / 2;
        this.playerAngle = import_phaser.default.Math.Angle.RotateTo(this.playerAngle, targetAngle, dt * 8.5);
        this.rippleTimer += dt;
        if (this.rippleTimer >= 0.24) {
          this.rippleTimer = 0;
          const sternX = this.playerX - Math.sin(this.playerAngle) * 20;
          const sternY = this.playerY + Math.cos(this.playerAngle) * 20;
          this.spawnRipple(sternX, sternY, 13959167);
          this.audio.playSfx("ripple", { volume: 0.22, jitter: 0.12 });
        }
      }
      this.playerSprite.setPosition(this.playerX, this.playerY);
      this.playerSprite.setRotation(this.playerAngle);
    }
    canCanoeOccupy(x, y, r) {
      const pts = [
        [x - r, y - r],
        [x + r, y - r],
        [x - r, y + r],
        [x + r, y + r]
      ];
      for (const [px, py] of pts) {
        const gx = Math.floor(px / TILE_SIZE);
        const gy = Math.floor(py / TILE_SIZE);
        if (!this.sim.isNavigable(gx, gy)) return false;
      }
      return true;
    }
    drawWaterOverlay() {
      const g = this.waterOverlayGfx;
      g.clear();
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const t = this.sim.tiles[gy][gx];
          const x = gx * TILE_SIZE;
          const y = gy * TILE_SIZE;
          if (t.kind === "water" || t.kind === "sluice_open") {
            if (t.water === "brackish") {
              g.fillStyle(733756, 0.56);
              g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
            } else if (t.water === "dry") {
              g.fillStyle(8153156, 0.45);
              g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
            } else {
              g.fillStyle(3598046, 0.14);
              g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
            }
            g.lineStyle(1, t.water === "fresh" ? 9370099 : 1460820, 0.18);
            g.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
          }
        }
      }
    }
    syncWorldVisuals() {
      for (let gy = 0; gy < GRID_ROWS; gy++) {
        for (let gx = 0; gx < GRID_COLS; gx++) {
          const t = this.sim.tiles[gy][gx];
          const v = this.tileVisuals[gy][gx];
          const cx = (gx + 0.5) * TILE_SIZE;
          const cy = (gy + 0.5) * TILE_SIZE;
          if (v.lastKind !== t.kind) {
            v.base?.destroy();
            v.base = void 0;
            v.lastKind = t.kind;
            if (t.kind === "spring") {
              v.base = this.add.image(cx, cy, "spring_fountain").setScale(TILE_SIZE / 236).setDepth(6);
            } else if (t.kind === "chinampa") {
              v.base = this.add.image(cx, cy, "chinampa_plot").setScale(TILE_SIZE / 212).setDepth(5);
            } else if (t.kind === "dike") {
              v.base = this.add.image(cx, cy, "dike_sluice_sheet", 0).setScale(TILE_SIZE / 192).setDepth(7);
            } else if (t.kind === "sluice_closed") {
              v.base = this.add.image(cx, cy, "dike_sluice_sheet", 1).setScale(TILE_SIZE / 192).setDepth(7);
            } else if (t.kind === "sluice_open") {
              v.base = this.add.image(cx, cy, "dike_sluice_sheet", 2).setScale(TILE_SIZE / 192).setDepth(7);
            }
          }
          if (t.kind === "chinampa" && v.base) {
            if (t.hydration === "withered") {
              v.base.setTint(9205592);
            } else if (t.hydration === "stressed") {
              v.base.setTint(13940364);
            } else {
              v.base.clearTint();
            }
            const cropKey = t.crop ? `${t.crop}_${t.growth >= 1 ? "ripe" : "grow"}` : "none";
            if (v.lastCropKey !== cropKey) {
              v.crop?.destroy();
              v.crop = void 0;
              v.lastCropKey = cropKey;
              if (t.crop) {
                const frame = t.growth >= 1 ? CROP_CONFIGS[t.crop].frameIndex : 0;
                v.crop = this.add.sprite(cx, cy, "crops_sheet", frame).setDepth(8);
              }
            }
            if (v.crop && t.crop) {
              const s = t.growth >= 1 ? 0.195 + Math.sin(this.animTime * 4 + gx + gy) * 8e-3 : 0.12 + t.growth * 0.065;
              v.crop.setScale(s);
            }
            const needsBadge = t.crop && t.growth >= 1 || t.hydration === "stressed" || t.hydration === "withered";
            if (needsBadge) {
              if (!v.badge) {
                v.badge = this.add.circle(cx + 18, cy - 18, 6, 16106050, 1).setStrokeStyle(2, 1709072).setDepth(12);
              }
              if (t.hydration === "stressed" || t.hydration === "withered") {
                v.badge.setFillStyle(16739146, 1);
              } else {
                v.badge.setFillStyle(16106050, 1);
              }
              v.badge.setScale(0.9 + Math.sin(this.animTime * 5 + gx) * 0.18);
            } else if (v.badge) {
              v.badge.destroy();
              v.badge = void 0;
            }
          } else {
            if (v.crop) {
              v.crop.destroy();
              v.crop = void 0;
              v.lastCropKey = "";
            }
            if (v.badge) {
              v.badge.destroy();
              v.badge = void 0;
            }
          }
        }
      }
    }
    drawCursor() {
      const g = this.cursorGfx;
      g.clear();
      if (this.hoverGx < 0 || this.hoverGy < 0 || this.hoverGx >= GRID_COLS || this.hoverGy >= GRID_ROWS) return;
      const x = this.hoverGx * TILE_SIZE;
      const y = this.hoverGy * TILE_SIZE;
      const dist = import_phaser.default.Math.Distance.Between(
        this.playerX,
        this.playerY,
        x + TILE_SIZE / 2,
        y + TILE_SIZE / 2
      );
      const inRange = dist <= INTERACT_RANGE_PX;
      const color = inRange ? 16106050 : 3461583;
      g.lineStyle(3, color, inRange ? 0.92 : 0.55);
      g.strokeRoundedRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4, 6);
    }
  };

  // src/main.ts
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    bestScore: 0,
    bestDays: 1
  };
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
      await document.fonts.ready;
    }
    const loaded = await loadState("tenochtitlan_records", DEFAULT_SAVE);
    const saveData = {
      schemaVersion: 1,
      bestScore: Number.isFinite(loaded?.bestScore) ? loaded.bestScore : 0,
      bestDays: Number.isFinite(loaded?.bestDays) ? loaded.bestDays : 1
    };
    const audio = new GameAudio();
    void audio.init();
    const scene = new GameScene();
    const ui = new CodexUI({
      onStart: () => scene.startGame(),
      onRestart: () => scene.restartGame(),
      onContinueEndless: () => scene.continueEndless(),
      onSelectTool: (tool) => scene.selectTool(tool),
      onSelectSeed: (seed) => scene.selectSeed(seed),
      onToggleMarket: (open) => scene.toggleMarket(open),
      onToggleMute: () => {
        const muted = audio.toggleMute();
        ui.setMuted(muted);
      },
      onSell: (item) => {
        const res = scene.sim.sellItem(item);
        if (res.sfx) audio.playSfx(res.sfx);
        ui.setInspectorText(res.message);
        ui.syncHud(scene.sim);
      },
      onBuySeeds: (crop) => {
        const res = scene.sim.buySeeds(crop, 3);
        if (res.sfx) audio.playSfx(res.sfx);
        ui.setInspectorText(res.message);
        ui.syncHud(scene.sim);
      },
      onSetStance: (townId, stance) => {
        const res = scene.sim.setAltepetlStance(townId, stance);
        if (res.sfx) audio.playSfx(res.sfx);
        ui.setInspectorText(res.message);
        ui.syncHud(scene.sim);
      },
      onGiftTown: (townId) => {
        const res = scene.sim.giftAltepetl(townId);
        if (res.sfx) audio.playSfx(res.sfx);
        ui.setInspectorText(res.message);
        ui.syncHud(scene.sim);
      }
    });
    scene.configure(audio, ui, saveData, (score, days) => {
      saveData.bestScore = Math.max(saveData.bestScore, score);
      saveData.bestDays = Math.max(saveData.bestDays, days);
      void saveState("tenochtitlan_records", saveData);
    });
    registerAutoSave(
      () => ({
        tenochtitlan_records: {
          schemaVersion: 1,
          bestScore: Math.max(saveData.bestScore, scene.sim?.score || 0),
          bestDays: Math.max(saveData.bestDays, scene.sim?.day || 1)
        }
      }),
      { intervalMs: 12e3 }
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#123c45",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      callbacks: {
        postBoot: (g) => {
          enableTileSpriteHardwareRepeat(g);
          const canvas = g.canvas;
          canvas?.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
          });
        }
      },
      scene: [scene]
    });
    window.game = {
      get state() {
        const sim = scene.sim;
        return {
          screen: scene.screen,
          score: sim ? sim.score : 0,
          lives: sim ? Math.ceil(sim.stability / 25) : 4,
          day: sim ? sim.day : 1,
          cacao: sim ? sim.cacao : 80,
          stability: sim ? sim.stability : 100,
          activeEvent: sim ? sim.activeEvent.id : "calm",
          selectedTool: sim ? sim.selectedTool : "harvest",
          selectedSeed: sim ? sim.selectedSeed : "maize",
          chinampaCount: sim ? sim.getChinampaCount() : 0,
          dikeCount: sim ? sim.getDikeCount() : 0,
          alliedCount: sim ? sim.getAlliedCount() : 0,
          rivalCount: sim ? sim.getRivalCount() : 0,
          marketOpen: ui.marketOpen,
          player: {
            x: Math.round(scene.playerX),
            y: Math.round(scene.playerY),
            gx: Math.floor(scene.playerX / TILE_SIZE),
            gy: Math.floor(scene.playerY / TILE_SIZE)
          }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
      },
      pause() {
        game.scene.pause("GameScene");
      },
      resume() {
        game.scene.resume("GameScene");
      },
      openMarket() {
        scene.toggleMarket(true);
      },
      closeMarket() {
        scene.toggleMarket(false);
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVlESDBLei9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3R5cGVzLnRzIiwgIi4uL3NyYy9zaW11bGF0aW9uLnRzIiwgIi4uL3NyYy91aS50cyIsICIuLi9zcmMvc2NlbmVzL0dhbWVTY2VuZS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHJlZ2lzdGVyQXV0b1NhdmUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEdhbWVBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgQ29kZXhVSSB9IGZyb20gJy4vdWknO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcbmltcG9ydCB7IFRJTEVfU0laRSB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5cbmNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIGJlc3RTY29yZTogMCxcbiAgYmVzdERheXM6IDEsXG59O1xuXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyB1bmtub3duIGFzIHsgcmVuZGVyTm9kZXM/OiB7IGdldE5vZGU/OiAobmFtZTogc3RyaW5nKSA9PiBhbnkgfSB9KT8ucmVuZGVyTm9kZXM7XG4gIGNvbnN0IHN1Ym1pdHRlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1N1Ym1pdHRlclRpbGVTcHJpdGUnKTtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKTtcbiAgaWYgKCFzdWJtaXR0ZXIgfHwgIXRleHR1cmVyIHx8IHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQpIHJldHVybjtcbiAgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCA9IHRydWU7XG4gIGNvbnN0IG9yaWdSdW4gPSB0ZXh0dXJlci5ydW47XG4gIHRleHR1cmVyLnJ1biA9IGZ1bmN0aW9uICh0aGlzOiBhbnksIGN0eDogYW55LCBnbzogYW55LCBlbDogYW55KSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmLnUwID09PSAwICYmXG4gICAgICBmLnYwID09PSAxICYmXG4gICAgICBmLnUxID09PSAxICYmXG4gICAgICBmLnYxID09PSAwO1xuICAgIHN1Ym1pdHRlci5fcmVuZGVyT3B0aW9ucy53cmFwRnJhbWUgPSAhaHdSZXBlYXQ7XG4gICAgaWYgKGh3UmVwZWF0KSB7XG4gICAgICBjb25zdCBxID0gdGhpcy51dk1hdHJpeC5xdWFkO1xuICAgICAgcVsxXSA9IDEgLSBxWzFdO1xuICAgICAgcVszXSA9IDEgLSBxWzNdO1xuICAgICAgcVs1XSA9IDEgLSBxWzVdO1xuICAgICAgcVs3XSA9IDEgLSBxWzddO1xuICAgIH1cbiAgfTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH1cblxuICBjb25zdCBsb2FkZWQgPSBhd2FpdCBsb2FkU3RhdGU8U2F2ZURhdGE+KCd0ZW5vY2h0aXRsYW5fcmVjb3JkcycsIERFRkFVTFRfU0FWRSk7XG4gIGNvbnN0IHNhdmVEYXRhOiBTYXZlRGF0YSA9IHtcbiAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKGxvYWRlZD8uYmVzdFNjb3JlKSA/IGxvYWRlZC5iZXN0U2NvcmUgOiAwLFxuICAgIGJlc3REYXlzOiBOdW1iZXIuaXNGaW5pdGUobG9hZGVkPy5iZXN0RGF5cykgPyBsb2FkZWQuYmVzdERheXMgOiAxLFxuICB9O1xuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEdhbWVBdWRpbygpO1xuICB2b2lkIGF1ZGlvLmluaXQoKTtcblxuICBjb25zdCBzY2VuZSA9IG5ldyBHYW1lU2NlbmUoKTtcblxuICBjb25zdCB1aSA9IG5ldyBDb2RleFVJKHtcbiAgICBvblN0YXJ0OiAoKSA9PiBzY2VuZS5zdGFydEdhbWUoKSxcbiAgICBvblJlc3RhcnQ6ICgpID0+IHNjZW5lLnJlc3RhcnRHYW1lKCksXG4gICAgb25Db250aW51ZUVuZGxlc3M6ICgpID0+IHNjZW5lLmNvbnRpbnVlRW5kbGVzcygpLFxuICAgIG9uU2VsZWN0VG9vbDogKHRvb2wpID0+IHNjZW5lLnNlbGVjdFRvb2wodG9vbCksXG4gICAgb25TZWxlY3RTZWVkOiAoc2VlZCkgPT4gc2NlbmUuc2VsZWN0U2VlZChzZWVkKSxcbiAgICBvblRvZ2dsZU1hcmtldDogKG9wZW4pID0+IHNjZW5lLnRvZ2dsZU1hcmtldChvcGVuKSxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdWkuc2V0TXV0ZWQobXV0ZWQpO1xuICAgIH0sXG4gICAgb25TZWxsOiAoaXRlbSkgPT4ge1xuICAgICAgY29uc3QgcmVzID0gc2NlbmUuc2ltLnNlbGxJdGVtKGl0ZW0pO1xuICAgICAgaWYgKHJlcy5zZngpIGF1ZGlvLnBsYXlTZngocmVzLnNmeCk7XG4gICAgICB1aS5zZXRJbnNwZWN0b3JUZXh0KHJlcy5tZXNzYWdlKTtcbiAgICAgIHVpLnN5bmNIdWQoc2NlbmUuc2ltKTtcbiAgICB9LFxuICAgIG9uQnV5U2VlZHM6IChjcm9wKSA9PiB7XG4gICAgICBjb25zdCByZXMgPSBzY2VuZS5zaW0uYnV5U2VlZHMoY3JvcCwgMyk7XG4gICAgICBpZiAocmVzLnNmeCkgYXVkaW8ucGxheVNmeChyZXMuc2Z4KTtcbiAgICAgIHVpLnNldEluc3BlY3RvclRleHQocmVzLm1lc3NhZ2UpO1xuICAgICAgdWkuc3luY0h1ZChzY2VuZS5zaW0pO1xuICAgIH0sXG4gICAgb25TZXRTdGFuY2U6ICh0b3duSWQsIHN0YW5jZSkgPT4ge1xuICAgICAgY29uc3QgcmVzID0gc2NlbmUuc2ltLnNldEFsdGVwZXRsU3RhbmNlKHRvd25JZCwgc3RhbmNlKTtcbiAgICAgIGlmIChyZXMuc2Z4KSBhdWRpby5wbGF5U2Z4KHJlcy5zZngpO1xuICAgICAgdWkuc2V0SW5zcGVjdG9yVGV4dChyZXMubWVzc2FnZSk7XG4gICAgICB1aS5zeW5jSHVkKHNjZW5lLnNpbSk7XG4gICAgfSxcbiAgICBvbkdpZnRUb3duOiAodG93bklkKSA9PiB7XG4gICAgICBjb25zdCByZXMgPSBzY2VuZS5zaW0uZ2lmdEFsdGVwZXRsKHRvd25JZCk7XG4gICAgICBpZiAocmVzLnNmeCkgYXVkaW8ucGxheVNmeChyZXMuc2Z4KTtcbiAgICAgIHVpLnNldEluc3BlY3RvclRleHQocmVzLm1lc3NhZ2UpO1xuICAgICAgdWkuc3luY0h1ZChzY2VuZS5zaW0pO1xuICAgIH0sXG4gIH0pO1xuXG4gIHNjZW5lLmNvbmZpZ3VyZShhdWRpbywgdWksIHNhdmVEYXRhLCAoc2NvcmUsIGRheXMpID0+IHtcbiAgICBzYXZlRGF0YS5iZXN0U2NvcmUgPSBNYXRoLm1heChzYXZlRGF0YS5iZXN0U2NvcmUsIHNjb3JlKTtcbiAgICBzYXZlRGF0YS5iZXN0RGF5cyA9IE1hdGgubWF4KHNhdmVEYXRhLmJlc3REYXlzLCBkYXlzKTtcbiAgICB2b2lkIHNhdmVTdGF0ZSgndGVub2NodGl0bGFuX3JlY29yZHMnLCBzYXZlRGF0YSk7XG4gIH0pO1xuXG4gIHJlZ2lzdGVyQXV0b1NhdmUoXG4gICAgKCkgPT4gKHtcbiAgICAgIHRlbm9jaHRpdGxhbl9yZWNvcmRzOiB7XG4gICAgICAgIHNjaGVtYVZlcnNpb246IDEsXG4gICAgICAgIGJlc3RTY29yZTogTWF0aC5tYXgoc2F2ZURhdGEuYmVzdFNjb3JlLCBzY2VuZS5zaW0/LnNjb3JlIHx8IDApLFxuICAgICAgICBiZXN0RGF5czogTWF0aC5tYXgoc2F2ZURhdGEuYmVzdERheXMsIHNjZW5lLnNpbT8uZGF5IHx8IDEpLFxuICAgICAgfSxcbiAgICB9KSxcbiAgICB7IGludGVydmFsTXM6IDEyMDAwIH1cbiAgKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxMjNjNDUnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGc6IFBoYXNlci5HYW1lKSA9PiB7XG4gICAgICAgIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnKTtcbiAgICAgICAgY29uc3QgY2FudmFzID0gZy5jYW52YXM7XG4gICAgICAgIGNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSxcbiAgICBzY2VuZTogW3NjZW5lXSxcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyAmIHN0YXRlIGluc3BlY3Rpb25cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3Qgc2ltID0gc2NlbmUuc2ltO1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgc2NyZWVuOiBzY2VuZS5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzaW0gPyBzaW0uc2NvcmUgOiAwLFxuICAgICAgICBsaXZlczogc2ltID8gTWF0aC5jZWlsKHNpbS5zdGFiaWxpdHkgLyAyNSkgOiA0LFxuICAgICAgICBkYXk6IHNpbSA/IHNpbS5kYXkgOiAxLFxuICAgICAgICBjYWNhbzogc2ltID8gc2ltLmNhY2FvIDogODAsXG4gICAgICAgIHN0YWJpbGl0eTogc2ltID8gc2ltLnN0YWJpbGl0eSA6IDEwMCxcbiAgICAgICAgYWN0aXZlRXZlbnQ6IHNpbSA/IHNpbS5hY3RpdmVFdmVudC5pZCA6ICdjYWxtJyxcbiAgICAgICAgc2VsZWN0ZWRUb29sOiBzaW0gPyBzaW0uc2VsZWN0ZWRUb29sIDogJ2hhcnZlc3QnLFxuICAgICAgICBzZWxlY3RlZFNlZWQ6IHNpbSA/IHNpbS5zZWxlY3RlZFNlZWQgOiAnbWFpemUnLFxuICAgICAgICBjaGluYW1wYUNvdW50OiBzaW0gPyBzaW0uZ2V0Q2hpbmFtcGFDb3VudCgpIDogMCxcbiAgICAgICAgZGlrZUNvdW50OiBzaW0gPyBzaW0uZ2V0RGlrZUNvdW50KCkgOiAwLFxuICAgICAgICBhbGxpZWRDb3VudDogc2ltID8gc2ltLmdldEFsbGllZENvdW50KCkgOiAwLFxuICAgICAgICByaXZhbENvdW50OiBzaW0gPyBzaW0uZ2V0Uml2YWxDb3VudCgpIDogMCxcbiAgICAgICAgbWFya2V0T3BlbjogdWkubWFya2V0T3BlbixcbiAgICAgICAgcGxheWVyOiB7XG4gICAgICAgICAgeDogTWF0aC5yb3VuZChzY2VuZS5wbGF5ZXJYKSxcbiAgICAgICAgICB5OiBNYXRoLnJvdW5kKHNjZW5lLnBsYXllclkpLFxuICAgICAgICAgIGd4OiBNYXRoLmZsb29yKHNjZW5lLnBsYXllclggLyBUSUxFX1NJWkUpLFxuICAgICAgICAgIGd5OiBNYXRoLmZsb29yKHNjZW5lLnBsYXllclkgLyBUSUxFX1NJWkUpLFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjEpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNjZW5lLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnR2FtZVNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBnYW1lLnNjZW5lLnJlc3VtZSgnR2FtZVNjZW5lJyk7XG4gICAgfSxcbiAgICBvcGVuTWFya2V0KCkge1xuICAgICAgc2NlbmUudG9nZ2xlTWFya2V0KHRydWUpO1xuICAgIH0sXG4gICAgY2xvc2VNYXJrZXQoKSB7XG4gICAgICBzY2VuZS50b2dnbGVNYXJrZXQoZmFsc2UpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBTRlhfVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3RleGNvY28ubXAzJyxcbiAgcmlwcGxlOiAnYXNzZXRzL2F1ZGlvL3NmeF9yaXBwbGUud2F2JyxcbiAgcGxhbnQ6ICdhc3NldHMvYXVkaW8vc2Z4X3BsYW50LndhdicsXG4gIGNoaW5hbXBhOiAnYXNzZXRzL2F1ZGlvL3NmeF9jaGluYW1wYS53YXYnLFxuICBkaWtlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kaWtlLndhdicsXG4gIHNsdWljZTogJ2Fzc2V0cy9hdWRpby9zZnhfc2x1aWNlLndhdicsXG4gIGhhcnZlc3Q6ICdhc3NldHMvYXVkaW8vc2Z4X2hhcnZlc3Qud2F2JyxcbiAgY29pbjogJ2Fzc2V0cy9hdWRpby9zZnhfY29pbi53YXYnLFxuICBldmVudDogJ2Fzc2V0cy9hdWRpby9zZnhfZXZlbnQud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gIGVycm9yOiAnYXNzZXRzL2F1ZGlvL3NmeF9lcnJvci53YXYnLFxufTtcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICd0ZW5vY2h0aXRsYW5fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1nci5sb2FkKFNGWF9UUkFDS1MpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGxvYWQgZXJyb3JzIGluIGhlYWRsZXNzIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWdyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXlTZngobmFtZTogc3RyaW5nLCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IHJhdGU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgaWYgKCFuYW1lIHx8ICFTRlhfVFJBQ0tTW25hbWVdKSByZXR1cm47XG4gICAgdGhpcy5tZ3IucGxheVNmeChuYW1lLCB7XG4gICAgICB2b2x1bWU6IG9wdHM/LnZvbHVtZSA/PyAwLjY1LFxuICAgICAgcmF0ZTogb3B0cz8ucmF0ZSA/PyAxLFxuICAgICAgaml0dGVyOiBvcHRzPy5qaXR0ZXIgPz8gMC4wNixcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5tZ3IudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cbn1cbiIsICJleHBvcnQgdHlwZSBTY3JlZW5TdGF0ZSA9ICd0aXRsZScgfCAncGxheWluZycgfCAnZ2FtZW92ZXInO1xuXG5leHBvcnQgdHlwZSBUb29sVHlwZSA9ICdoYXJ2ZXN0JyB8ICdjaGluYW1wYScgfCAncGxhbnQnIHwgJ2Rpa2UnIHwgJ3NsdWljZSc7XG5cbmV4cG9ydCB0eXBlIENyb3BUeXBlID0gJ21haXplJyB8ICdtYXJpZ29sZCcgfCAnaGVyYnMnO1xuXG5leHBvcnQgdHlwZSBUaWxlS2luZCA9ICd3YXRlcicgfCAndGVtcGxlJyB8ICdzcHJpbmcnIHwgJ2NoaW5hbXBhJyB8ICdkaWtlJyB8ICdzbHVpY2Vfb3BlbicgfCAnc2x1aWNlX2Nsb3NlZCc7XG5cbmV4cG9ydCB0eXBlIFdhdGVyU3RhdGUgPSAnZnJlc2gnIHwgJ2JyYWNraXNoJyB8ICdkcnknO1xuXG5leHBvcnQgdHlwZSBUcmlidXRlU3RhbmNlID0gJ2ZhaXInIHwgJ2JhbGFuY2VkJyB8ICdoZWF2eSc7XG5cbmV4cG9ydCB0eXBlIEV2ZW50SWQgPVxuICB8ICdjYWxtJ1xuICB8ICdib251c19oYXJ2ZXN0J1xuICB8ICdkcm91Z2h0X3N0cmVzcydcbiAgfCAnbWFpemVfZmVhc3QnXG4gIHwgJ2NvZGV4X2VxdWlub3gnXG4gIHwgJ3RyaWJ1dGVfanViaWxlZSdcbiAgfCAncml2YWxfY29hbGl0aW9uJztcblxuZXhwb3J0IGludGVyZmFjZSBDcm9wQ29uZmlnIHtcbiAgaWQ6IENyb3BUeXBlO1xuICBuYW1lOiBzdHJpbmc7XG4gIGdyb3dTZWNvbmRzOiBudW1iZXI7XG4gIHNlZWRDb3N0OiBudW1iZXI7XG4gIGJhc2VTZWxsUHJpY2U6IG51bWJlcjtcbiAgc2NvcmVWYWx1ZTogbnVtYmVyO1xuICBmcmFtZUluZGV4OiBudW1iZXI7IC8vIGluIGNyb3BzX3NoZWV0XzR4MS5wbmdcbn1cblxuZXhwb3J0IGNvbnN0IENST1BfQ09ORklHUzogUmVjb3JkPENyb3BUeXBlLCBDcm9wQ29uZmlnPiA9IHtcbiAgbWFpemU6IHtcbiAgICBpZDogJ21haXplJyxcbiAgICBuYW1lOiAnTWFpemUnLFxuICAgIGdyb3dTZWNvbmRzOiAxMyxcbiAgICBzZWVkQ29zdDogNCxcbiAgICBiYXNlU2VsbFByaWNlOiAxMixcbiAgICBzY29yZVZhbHVlOiAyNSxcbiAgICBmcmFtZUluZGV4OiAxLFxuICB9LFxuICBtYXJpZ29sZDoge1xuICAgIGlkOiAnbWFyaWdvbGQnLFxuICAgIG5hbWU6ICdNYXJpZ29sZCcsXG4gICAgZ3Jvd1NlY29uZHM6IDE2LFxuICAgIHNlZWRDb3N0OiA3LFxuICAgIGJhc2VTZWxsUHJpY2U6IDIwLFxuICAgIHNjb3JlVmFsdWU6IDQwLFxuICAgIGZyYW1lSW5kZXg6IDIsXG4gIH0sXG4gIGhlcmJzOiB7XG4gICAgaWQ6ICdoZXJicycsXG4gICAgbmFtZTogJ1JhcmUgSGVyYnMnLFxuICAgIGdyb3dTZWNvbmRzOiAyMCxcbiAgICBzZWVkQ29zdDogMTQsXG4gICAgYmFzZVNlbGxQcmljZTogMzgsXG4gICAgc2NvcmVWYWx1ZTogNzUsXG4gICAgZnJhbWVJbmRleDogMyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBUT09MX0NPU1RTOiBSZWNvcmQ8VG9vbFR5cGUsIG51bWJlcj4gPSB7XG4gIGhhcnZlc3Q6IDAsXG4gIGNoaW5hbXBhOiAxMixcbiAgcGxhbnQ6IDAsXG4gIGRpa2U6IDEwLFxuICBzbHVpY2U6IDE2LFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBUaWxlRGF0YSB7XG4gIGd4OiBudW1iZXI7XG4gIGd5OiBudW1iZXI7XG4gIGtpbmQ6IFRpbGVLaW5kO1xuICB3YXRlcjogV2F0ZXJTdGF0ZTtcbiAgZnJlc2hEaXN0OiBudW1iZXI7XG4gIGJyYWNraXNoRGlzdDogbnVtYmVyO1xuICBjcm9wOiBDcm9wVHlwZSB8IG51bGw7XG4gIGdyb3d0aDogbnVtYmVyOyAvLyAwLi4xXG4gIGhlYWx0aDogbnVtYmVyOyAvLyAwLi4xMDBcbiAgaHlkcmF0aW9uOiAndGhyaXZpbmcnIHwgJ2hlYWx0aHknIHwgJ3N0cmVzc2VkJyB8ICd3aXRoZXJlZCc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWx0ZXBldGxUb3duIHtcbiAgaWQ6IHN0cmluZztcbiAgbmFtZTogc3RyaW5nO1xuICBzcGVjaWFsdHk6IHN0cmluZztcbiAgcmVsYXRpb246IG51bWJlcjsgLy8gMC4uMTAwXG4gIHN0YW5jZTogVHJpYnV0ZVN0YW5jZTtcbiAgc3RhdHVzOiAnYWxsaWVkJyB8ICduZXV0cmFsJyB8ICdyaXZhbCc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQWN0aXZlRXZlbnQge1xuICBpZDogRXZlbnRJZDtcbiAgdGl0bGU6IHN0cmluZztcbiAgc2hvcnRMYWJlbDogc3RyaW5nO1xuICBkZXNjcmlwdGlvbjogc3RyaW5nO1xuICB0b25lOiAnbm9ybWFsJyB8ICdkcm91Z2h0JyB8ICdmZXN0aXZhbCc7XG4gIGRheXNSZW1haW5pbmc6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTaW1BY3Rpb25SZXN1bHQge1xuICBvazogYm9vbGVhbjtcbiAgbWVzc2FnZTogc3RyaW5nO1xuICBzZng/OiBzdHJpbmc7XG4gIGZsb2F0aW5nVGV4dD86IHN0cmluZztcbiAgZmxvYXRpbmdDb2xvcj86IHN0cmluZztcbiAgZ3g/OiBudW1iZXI7XG4gIGd5PzogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFNpbUV2ZW50UG9wdXAge1xuICB0aXRsZTogc3RyaW5nO1xuICBkZXNjcmlwdGlvbjogc3RyaW5nO1xuICB0b25lOiAnbm9ybWFsJyB8ICdkcm91Z2h0JyB8ICdmZXN0aXZhbCc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2F2ZURhdGEge1xuICBzY2hlbWFWZXJzaW9uOiBudW1iZXI7XG4gIGJlc3RTY29yZTogbnVtYmVyO1xuICBiZXN0RGF5czogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVIYW5kbGUge1xuICBzdGF0ZToge1xuICAgIHNjcmVlbjogU2NyZWVuU3RhdGU7XG4gICAgc2NvcmU6IG51bWJlcjtcbiAgICBsaXZlczogbnVtYmVyO1xuICAgIGRheTogbnVtYmVyO1xuICAgIGNhY2FvOiBudW1iZXI7XG4gICAgc3RhYmlsaXR5OiBudW1iZXI7XG4gICAgYWN0aXZlRXZlbnQ6IEV2ZW50SWQ7XG4gICAgc2VsZWN0ZWRUb29sOiBUb29sVHlwZTtcbiAgICBzZWxlY3RlZFNlZWQ6IENyb3BUeXBlO1xuICAgIGNoaW5hbXBhQ291bnQ6IG51bWJlcjtcbiAgICBkaWtlQ291bnQ6IG51bWJlcjtcbiAgICBhbGxpZWRDb3VudDogbnVtYmVyO1xuICAgIHJpdmFsQ291bnQ6IG51bWJlcjtcbiAgICBtYXJrZXRPcGVuOiBib29sZWFuO1xuICAgIHBsYXllcjogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgZ3g6IG51bWJlcjsgZ3k6IG51bWJlciB9O1xuICAgIFtrZXk6IHN0cmluZ106IHVua25vd247XG4gIH07XG4gIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkO1xuICBwYXVzZSgpOiB2b2lkO1xuICByZXN1bWUoKTogdm9pZDtcbiAgb3Blbk1hcmtldD8oKTogdm9pZDtcbiAgY2xvc2VNYXJrZXQ/KCk6IHZvaWQ7XG59XG5cbmRlY2xhcmUgZ2xvYmFsIHtcbiAgaW50ZXJmYWNlIFdpbmRvdyB7XG4gICAgZ2FtZT86IEdhbWVIYW5kbGU7XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBBY3RpdmVFdmVudCxcbiAgQWx0ZXBldGxUb3duLFxuICBDUk9QX0NPTkZJR1MsXG4gIENyb3BUeXBlLFxuICBFdmVudElkLFxuICBTaW1BY3Rpb25SZXN1bHQsXG4gIFNpbUV2ZW50UG9wdXAsXG4gIFRpbGVEYXRhLFxuICBUT09MX0NPU1RTLFxuICBUb29sVHlwZSxcbiAgVHJpYnV0ZVN0YW5jZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbi8vIE5vdGU6IHJlbW92ZSB1bnVzZWQgaW1wb3J0IGlmIG5lZWRlZCBcdTIwMTQgbGV0J3Mga2VlcCBpbXBvcnRzIGNsZWFuIVxuZXhwb3J0IGNvbnN0IEdSSURfQ09MUyA9IDIyO1xuZXhwb3J0IGNvbnN0IEdSSURfUk9XUyA9IDE2O1xuZXhwb3J0IGNvbnN0IFRJTEVfU0laRSA9IDY0O1xuZXhwb3J0IGNvbnN0IFdPUkxEX1dJRFRIID0gR1JJRF9DT0xTICogVElMRV9TSVpFO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IEdSSURfUk9XUyAqIFRJTEVfU0laRTtcbmV4cG9ydCBjb25zdCBEQVlfRFVSQVRJT05fU0VDID0gMjY7XG5leHBvcnQgY29uc3QgSU5URVJBQ1RfUkFOR0VfUFggPSAxNDg7XG5cbmNvbnN0IEVWRU5UX1BPT0w6IEFycmF5PE9taXQ8QWN0aXZlRXZlbnQsICdkYXlzUmVtYWluaW5nJz4+ID0gW1xuICB7XG4gICAgaWQ6ICdib251c19oYXJ2ZXN0JyxcbiAgICB0aXRsZTogJ0JvbnVzIEhhcnZlc3QnLFxuICAgIHNob3J0TGFiZWw6ICdCb251cyBIYXJ2ZXN0JyxcbiAgICBkZXNjcmlwdGlvbjogJ0ZlcnRpbGUgc2lsdCB3YXNoZXMgaW50byB0aGUgY2FuYWxzISArMiBSYXJlIEhlcmIgc2VlZHMsICsxIENyYWZ0IEdvb2QsIGFuZCBjcm9wcyBncm93IDQwJSBmYXN0ZXIuJyxcbiAgICB0b25lOiAnZmVzdGl2YWwnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkcm91Z2h0X3N0cmVzcycsXG4gICAgdGl0bGU6ICdEcm91Z2h0IFN0cmVzcycsXG4gICAgc2hvcnRMYWJlbDogJ0Ryb3VnaHQhJyxcbiAgICBkZXNjcmlwdGlvbjogJ0RyeSBtb3VudGFpbiB3aW5kcyBzaHJpbmsgZnJlc2h3YXRlciBzcHJpbmcgcmVhY2ghIFVzZSBkaWtlcyBhbmQgc2x1aWNlIGdhdGVzIHRvIHByb3RlY3QgdGhpcnN0eSBjaGluYW1wYXMuJyxcbiAgICB0b25lOiAnZHJvdWdodCcsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21haXplX2ZlYXN0JyxcbiAgICB0aXRsZTogJ01haXplIEZlYXN0JyxcbiAgICBzaG9ydExhYmVsOiAnTWFpemUgRmVhc3QnLFxuICAgIGRlc2NyaXB0aW9uOiAnQ2l0aXplbnMgY2VsZWJyYXRlIHRoZSBoYXJ2ZXN0ISBNYWl6ZSBzZWxscyBmb3IgKzYwJSBDYWNhbyBhbmQgaGFydmVzdGluZyBNYWl6ZSB5aWVsZHMgYm9udXMgTWFyaWdvbGQgc2VlZHMuJyxcbiAgICB0b25lOiAnZmVzdGl2YWwnLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjb2RleF9lcXVpbm94JyxcbiAgICB0aXRsZTogJ0NvZGV4IEVxdWlub3gnLFxuICAgIHNob3J0TGFiZWw6ICdDb2RleCBFcXVpbm94JyxcbiAgICBkZXNjcmlwdGlvbjogJ1RyYXZlbGluZyBzY2hvbGFycyAmIHByaWVzdHMgZ2F0aGVyIGF0IFRsYXRlbG9sY28hIFJhcmUgSGVyYnMgJiBDcmFmdCBHb29kcyBzZWxsIGZvciAyXHUwMEQ3IENhY2FvLicsXG4gICAgdG9uZTogJ2Zlc3RpdmFsJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndHJpYnV0ZV9qdWJpbGVlJyxcbiAgICB0aXRsZTogJ1RyaWJ1dGUgSnViaWxlZScsXG4gICAgc2hvcnRMYWJlbDogJ1RyaWJ1dGUgSnViaWxlZScsXG4gICAgZGVzY3JpcHRpb246ICdBbHRlcGV0bCBlbnZveXMgYXJyaXZlIGJlYXJpbmcgamFkZSBhbmQgZmVhdGhlcnMhICsyNSBDYWNhbywgKzEgQ3JhZnQgR29vZCwgYW5kICs4IHJlbGF0aW9ucyB3aXRoIGFsbCB0b3ducy4nLFxuICAgIHRvbmU6ICdmZXN0aXZhbCcsXG4gIH0sXG5dO1xuXG5leHBvcnQgY2xhc3MgTGFrZVNpbXVsYXRpb24ge1xuICBwdWJsaWMgdGlsZXM6IFRpbGVEYXRhW11bXSA9IFtdO1xuICBwdWJsaWMgY2FjYW8gPSA4MDtcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIHN0YWJpbGl0eSA9IDEwMDtcbiAgcHVibGljIGRheSA9IDE7XG4gIHB1YmxpYyBkYXlUaW1lciA9IDA7XG4gIHB1YmxpYyBjcmFmdEdvb2RzID0gMTtcblxuICBwdWJsaWMgY3JvcHM6IFJlY29yZDxDcm9wVHlwZSwgbnVtYmVyPiA9IHtcbiAgICBtYWl6ZTogMixcbiAgICBtYXJpZ29sZDogMSxcbiAgICBoZXJiczogMCxcbiAgfTtcblxuICBwdWJsaWMgc2VlZHM6IFJlY29yZDxDcm9wVHlwZSwgbnVtYmVyPiA9IHtcbiAgICBtYWl6ZTogNSxcbiAgICBtYXJpZ29sZDogMixcbiAgICBoZXJiczogMSxcbiAgfTtcblxuICBwdWJsaWMgYWx0ZXBldGxzOiBBbHRlcGV0bFRvd25bXSA9IFtdO1xuICBwdWJsaWMgYWN0aXZlRXZlbnQ6IEFjdGl2ZUV2ZW50ID0ge1xuICAgIGlkOiAnY2FsbScsXG4gICAgdGl0bGU6ICdTcHJpbmcgRmxvdycsXG4gICAgc2hvcnRMYWJlbDogJ1NwcmluZyBGbG93JyxcbiAgICBkZXNjcmlwdGlvbjogJ0NsZWFyIG1vdW50YWluIHNwcmluZ3MgZmVlZCBUZW5vY2h0aXRsYW4gY2FuYWxzLicsXG4gICAgdG9uZTogJ25vcm1hbCcsXG4gICAgZGF5c1JlbWFpbmluZzogMSxcbiAgfTtcblxuICBwdWJsaWMgc2VsZWN0ZWRUb29sOiBUb29sVHlwZSA9ICdoYXJ2ZXN0JztcbiAgcHVibGljIHNlbGVjdGVkU2VlZDogQ3JvcFR5cGUgPSAnbWFpemUnO1xuICBwdWJsaWMgdmljdG9yeVRyaWdnZXJlZCA9IGZhbHNlO1xuICBwdWJsaWMgZW5kbGVzc01vZGUgPSBmYWxzZTtcbiAgcHVibGljIGdhbWVPdmVyID0gZmFsc2U7XG4gIHB1YmxpYyBnYW1lT3ZlclJlYXNvbiA9ICcnO1xuXG4gIHByaXZhdGUgZXZlbnRDdXJzb3IgPSAwO1xuICBwdWJsaWMgcGVuZGluZ1BvcHVwczogU2ltRXZlbnRQb3B1cFtdID0gW107XG4gIHB1YmxpYyB3YXRlckRpcnR5ID0gdHJ1ZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnJlc2V0KCk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQoKTogdm9pZCB7XG4gICAgdGhpcy5jYWNhbyA9IDgwO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuc3RhYmlsaXR5ID0gMTAwO1xuICAgIHRoaXMuZGF5ID0gMTtcbiAgICB0aGlzLmRheVRpbWVyID0gMDtcbiAgICB0aGlzLmNyYWZ0R29vZHMgPSAxO1xuICAgIHRoaXMuY3JvcHMgPSB7IG1haXplOiAyLCBtYXJpZ29sZDogMSwgaGVyYnM6IDAgfTtcbiAgICB0aGlzLnNlZWRzID0geyBtYWl6ZTogNSwgbWFyaWdvbGQ6IDIsIGhlcmJzOiAxIH07XG4gICAgdGhpcy5zZWxlY3RlZFRvb2wgPSAnaGFydmVzdCc7XG4gICAgdGhpcy5zZWxlY3RlZFNlZWQgPSAnbWFpemUnO1xuICAgIHRoaXMudmljdG9yeVRyaWdnZXJlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW5kbGVzc01vZGUgPSBmYWxzZTtcbiAgICB0aGlzLmdhbWVPdmVyID0gZmFsc2U7XG4gICAgdGhpcy5nYW1lT3ZlclJlYXNvbiA9ICcnO1xuICAgIHRoaXMuZXZlbnRDdXJzb3IgPSAwO1xuICAgIHRoaXMucGVuZGluZ1BvcHVwcyA9IFtdO1xuXG4gICAgdGhpcy5hY3RpdmVFdmVudCA9IHtcbiAgICAgIGlkOiAnY2FsbScsXG4gICAgICB0aXRsZTogJ1NwcmluZyBGbG93JyxcbiAgICAgIHNob3J0TGFiZWw6ICdTcHJpbmcgRmxvdycsXG4gICAgICBkZXNjcmlwdGlvbjogJ0NsZWFyIG1vdW50YWluIHNwcmluZ3MgZmVlZCBUZW5vY2h0aXRsYW4gY2FuYWxzLicsXG4gICAgICB0b25lOiAnbm9ybWFsJyxcbiAgICAgIGRheXNSZW1haW5pbmc6IDEsXG4gICAgfTtcblxuICAgIHRoaXMuYWx0ZXBldGxzID0gW1xuICAgICAge1xuICAgICAgICBpZDogJ3RleGNvY28nLFxuICAgICAgICBuYW1lOiAnVGV4Y29jbycsXG4gICAgICAgIHNwZWNpYWx0eTogJ1NjaG9sYXJzICYgU3RvbmUgRGlrZXMnLFxuICAgICAgICByZWxhdGlvbjogNjIsXG4gICAgICAgIHN0YW5jZTogJ2JhbGFuY2VkJyxcbiAgICAgICAgc3RhdHVzOiAnbmV1dHJhbCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3RsYWNvcGFuJyxcbiAgICAgICAgbmFtZTogJ1RsYWNvcGFuJyxcbiAgICAgICAgc3BlY2lhbHR5OiAnQ2F1c2V3YXkgVGltYmVyICYgVHJhZGUnLFxuICAgICAgICByZWxhdGlvbjogNTgsXG4gICAgICAgIHN0YW5jZTogJ2JhbGFuY2VkJyxcbiAgICAgICAgc3RhdHVzOiAnbmV1dHJhbCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3hvY2hpbWlsY28nLFxuICAgICAgICBuYW1lOiAnWG9jaGltaWxjbycsXG4gICAgICAgIHNwZWNpYWx0eTogJ1dpbGxvdyAmIEZsb3dlciBDaGluYW1wYXMnLFxuICAgICAgICByZWxhdGlvbjogNjgsXG4gICAgICAgIHN0YW5jZTogJ2ZhaXInLFxuICAgICAgICBzdGF0dXM6ICduZXV0cmFsJyxcbiAgICAgIH0sXG4gICAgXTtcblxuICAgIHRoaXMuaW5pdEdyaWQoKTtcbiAgICB0aGlzLnJlY29tcHV0ZVdhdGVyKCk7XG4gIH1cblxuICBwcml2YXRlIGluaXRHcmlkKCk6IHZvaWQge1xuICAgIHRoaXMudGlsZXMgPSBbXTtcbiAgICBmb3IgKGxldCBneSA9IDA7IGd5IDwgR1JJRF9ST1dTOyBneSsrKSB7XG4gICAgICBjb25zdCByb3c6IFRpbGVEYXRhW10gPSBbXTtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX0NPTFM7IGd4KyspIHtcbiAgICAgICAgcm93LnB1c2goe1xuICAgICAgICAgIGd4LFxuICAgICAgICAgIGd5LFxuICAgICAgICAgIGtpbmQ6ICd3YXRlcicsXG4gICAgICAgICAgd2F0ZXI6ICdicmFja2lzaCcsXG4gICAgICAgICAgZnJlc2hEaXN0OiBJbmZpbml0eSxcbiAgICAgICAgICBicmFja2lzaERpc3Q6IEluZmluaXR5LFxuICAgICAgICAgIGNyb3A6IG51bGwsXG4gICAgICAgICAgZ3Jvd3RoOiAwLFxuICAgICAgICAgIGhlYWx0aDogMTAwLFxuICAgICAgICAgIGh5ZHJhdGlvbjogJ2hlYWx0aHknLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIHRoaXMudGlsZXMucHVzaChyb3cpO1xuICAgIH1cblxuICAgIC8vIDN4MyBUZW5vY2h0aXRsYW4gVGVtcGxlIElzbGFuZCBhdCBjZW50ZXIgKGd4IDkuLjExLCBneSA2Li44KVxuICAgIGZvciAobGV0IGd5ID0gNjsgZ3kgPD0gODsgZ3krKykge1xuICAgICAgZm9yIChsZXQgZ3ggPSA5OyBneCA8PSAxMTsgZ3grKykge1xuICAgICAgICB0aGlzLnRpbGVzW2d5XVtneF0ua2luZCA9ICd0ZW1wbGUnO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMgRnJlc2h3YXRlciBTcHJpbmcgc291cmNlcyBib3JkZXJpbmcgdGhlIHRlbXBsZSBpc2xhbmRcbiAgICBjb25zdCBzcHJpbmdzOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgICAgIFs4LCA3XSxcbiAgICAgIFsxMiwgN10sXG4gICAgICBbMTAsIDVdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbc3gsIHN5XSBvZiBzcHJpbmdzKSB7XG4gICAgICB0aGlzLnRpbGVzW3N5XVtzeF0ua2luZCA9ICdzcHJpbmcnO1xuICAgIH1cblxuICAgIC8vIFN0YXJ0ZXIgQ2hpbmFtcGFzIHNvIHRoZSBvcGVuaW5nIHN0YXRlIGlzIGFsaXZlIGFuZCBpbW1lZGlhdGVseSBwbGF5YWJsZVxuICAgIHRoaXMuc2V0U3RhcnRlckNoaW5hbXBhKDgsIDYsICdtYWl6ZScsIDEuMCk7IC8vIFJlYWR5IHRvIGhhcnZlc3QhXG4gICAgdGhpcy5zZXRTdGFydGVyQ2hpbmFtcGEoMTIsIDYsICdtYXJpZ29sZCcsIDAuNjUpO1xuICAgIHRoaXMuc2V0U3RhcnRlckNoaW5hbXBhKDEwLCA5LCBudWxsLCAwKTsgLy8gRW1wdHkgcGxvdCByZWFkeSB0byBwbGFudFxuXG4gICAgLy8gU3RhcnRlciBkaWtlIHNlZ21lbnRzIGhpbnRpbmcgYXQgZnJlc2h3YXRlciB2cyBicmFja2lzaCBlbmdpbmVlcmluZ1xuICAgIHRoaXMudGlsZXNbN11bNF0ua2luZCA9ICdkaWtlJztcbiAgICB0aGlzLnRpbGVzWzhdWzRdLmtpbmQgPSAnZGlrZSc7XG4gICAgdGhpcy50aWxlc1s3XVsxN10ua2luZCA9ICdkaWtlJztcbiAgICB0aGlzLnRpbGVzWzhdWzE3XS5raW5kID0gJ2Rpa2UnO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXRTdGFydGVyQ2hpbmFtcGEoZ3g6IG51bWJlciwgZ3k6IG51bWJlciwgY3JvcDogQ3JvcFR5cGUgfCBudWxsLCBncm93dGg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHQgPSB0aGlzLnRpbGVzW2d5XVtneF07XG4gICAgdC5raW5kID0gJ2NoaW5hbXBhJztcbiAgICB0LmNyb3AgPSBjcm9wO1xuICAgIHQuZ3Jvd3RoID0gZ3Jvd3RoO1xuICAgIHQuaGVhbHRoID0gMTAwO1xuICB9XG5cbiAgcHVibGljIGdldFRpbGUoZ3g6IG51bWJlciwgZ3k6IG51bWJlcik6IFRpbGVEYXRhIHwgbnVsbCB7XG4gICAgaWYgKGd4IDwgMCB8fCBneSA8IDAgfHwgZ3ggPj0gR1JJRF9DT0xTIHx8IGd5ID49IEdSSURfUk9XUykgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHRoaXMudGlsZXNbZ3ldW2d4XTtcbiAgfVxuXG4gIHB1YmxpYyBpc05hdmlnYWJsZShneDogbnVtYmVyLCBneTogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgY29uc3QgdCA9IHRoaXMuZ2V0VGlsZShneCwgZ3kpO1xuICAgIGlmICghdCkgcmV0dXJuIGZhbHNlO1xuICAgIHJldHVybiB0LmtpbmQgPT09ICd3YXRlcicgfHwgdC5raW5kID09PSAnc2x1aWNlX29wZW4nO1xuICB9XG5cbiAgcHVibGljIHJlY29tcHV0ZVdhdGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IGZyZXNoUmFuZ2UgPSB0aGlzLmFjdGl2ZUV2ZW50LmlkID09PSAnZHJvdWdodF9zdHJlc3MnID8gNCA6IDY7XG4gICAgY29uc3Qgcml2YWxTdXJnZSA9IHRoaXMuZ2V0Uml2YWxDb3VudCgpID4gMCA/IDEgOiAwO1xuXG4gICAgZm9yIChsZXQgZ3kgPSAwOyBneSA8IEdSSURfUk9XUzsgZ3krKykge1xuICAgICAgZm9yIChsZXQgZ3ggPSAwOyBneCA8IEdSSURfQ09MUzsgZ3grKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy50aWxlc1tneV1bZ3hdO1xuICAgICAgICB0LmZyZXNoRGlzdCA9IEluZmluaXR5O1xuICAgICAgICB0LmJyYWNraXNoRGlzdCA9IEluZmluaXR5O1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDEuIEJGUyBGcmVzaHdhdGVyIGZyb20gc3ByaW5nc1xuICAgIGNvbnN0IGZyZXNoUTogQXJyYXk8W251bWJlciwgbnVtYmVyXT4gPSBbXTtcbiAgICBmb3IgKGxldCBneSA9IDA7IGd5IDwgR1JJRF9ST1dTOyBneSsrKSB7XG4gICAgICBmb3IgKGxldCBneCA9IDA7IGd4IDwgR1JJRF9DT0xTOyBneCsrKSB7XG4gICAgICAgIGlmICh0aGlzLnRpbGVzW2d5XVtneF0ua2luZCA9PT0gJ3NwcmluZycpIHtcbiAgICAgICAgICB0aGlzLnRpbGVzW2d5XVtneF0uZnJlc2hEaXN0ID0gMDtcbiAgICAgICAgICBmcmVzaFEucHVzaChbZ3gsIGd5XSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBkaXJzOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgICAgIFsxLCAwXSxcbiAgICAgIFstMSwgMF0sXG4gICAgICBbMCwgMV0sXG4gICAgICBbMCwgLTFdLFxuICAgIF07XG5cbiAgICBsZXQgaGVhZCA9IDA7XG4gICAgd2hpbGUgKGhlYWQgPCBmcmVzaFEubGVuZ3RoKSB7XG4gICAgICBjb25zdCBbY3gsIGN5XSA9IGZyZXNoUVtoZWFkKytdO1xuICAgICAgY29uc3QgY3VyRGlzdCA9IHRoaXMudGlsZXNbY3ldW2N4XS5mcmVzaERpc3Q7XG4gICAgICBpZiAoY3VyRGlzdCA+PSBmcmVzaFJhbmdlKSBjb250aW51ZTtcbiAgICAgIGZvciAoY29uc3QgW2R4LCBkeV0gb2YgZGlycykge1xuICAgICAgICBjb25zdCBueCA9IGN4ICsgZHg7XG4gICAgICAgIGNvbnN0IG55ID0gY3kgKyBkeTtcbiAgICAgICAgY29uc3QgbnQgPSB0aGlzLmdldFRpbGUobngsIG55KTtcbiAgICAgICAgaWYgKCFudCkgY29udGludWU7XG4gICAgICAgIGlmIChudC5raW5kICE9PSAnd2F0ZXInICYmIG50LmtpbmQgIT09ICdzbHVpY2Vfb3BlbicpIGNvbnRpbnVlO1xuICAgICAgICBpZiAobnQuZnJlc2hEaXN0ID4gY3VyRGlzdCArIDEpIHtcbiAgICAgICAgICBudC5mcmVzaERpc3QgPSBjdXJEaXN0ICsgMTtcbiAgICAgICAgICBmcmVzaFEucHVzaChbbngsIG55XSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBCRlMgQnJhY2tpc2ggd2F0ZXIgZnJvbSBvdXRlciBsYWtlIHBlcmltZXRlclxuICAgIGNvbnN0IGJyYWNrUTogQXJyYXk8W251bWJlciwgbnVtYmVyXT4gPSBbXTtcbiAgICBmb3IgKGxldCBneSA9IDA7IGd5IDwgR1JJRF9ST1dTOyBneSsrKSB7XG4gICAgICBmb3IgKGxldCBneCA9IDA7IGd4IDwgR1JJRF9DT0xTOyBneCsrKSB7XG4gICAgICAgIGNvbnN0IG9uRWRnZSA9IGd4IDw9IDEgfHwgZ3ggPj0gR1JJRF9DT0xTIC0gMiB8fCBneSA8PSAxIHx8IGd5ID49IEdSSURfUk9XUyAtIDI7XG4gICAgICAgIGlmIChvbkVkZ2UgJiYgdGhpcy50aWxlc1tneV1bZ3hdLmtpbmQgPT09ICd3YXRlcicpIHtcbiAgICAgICAgICB0aGlzLnRpbGVzW2d5XVtneF0uYnJhY2tpc2hEaXN0ID0gMDtcbiAgICAgICAgICBicmFja1EucHVzaChbZ3gsIGd5XSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBoZWFkID0gMDtcbiAgICB3aGlsZSAoaGVhZCA8IGJyYWNrUS5sZW5ndGgpIHtcbiAgICAgIGNvbnN0IFtjeCwgY3ldID0gYnJhY2tRW2hlYWQrK107XG4gICAgICBjb25zdCBjdXJEaXN0ID0gdGhpcy50aWxlc1tjeV1bY3hdLmJyYWNraXNoRGlzdDtcbiAgICAgIGZvciAoY29uc3QgW2R4LCBkeV0gb2YgZGlycykge1xuICAgICAgICBjb25zdCBueCA9IGN4ICsgZHg7XG4gICAgICAgIGNvbnN0IG55ID0gY3kgKyBkeTtcbiAgICAgICAgY29uc3QgbnQgPSB0aGlzLmdldFRpbGUobngsIG55KTtcbiAgICAgICAgaWYgKCFudCkgY29udGludWU7XG4gICAgICAgIGlmIChudC5raW5kICE9PSAnd2F0ZXInICYmIG50LmtpbmQgIT09ICdzbHVpY2Vfb3BlbicpIGNvbnRpbnVlO1xuICAgICAgICBpZiAobnQuYnJhY2tpc2hEaXN0ID4gY3VyRGlzdCArIDEpIHtcbiAgICAgICAgICBudC5icmFja2lzaERpc3QgPSBjdXJEaXN0ICsgMTtcbiAgICAgICAgICBicmFja1EucHVzaChbbngsIG55XSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBSZXNvbHZlIHdhdGVyIHN0YXRlIHBlciB0aWxlXG4gICAgY29uc3QgZnJlc2hBZHZhbnRhZ2UgPSAodGhpcy5hY3RpdmVFdmVudC5pZCA9PT0gJ2Ryb3VnaHRfc3RyZXNzJyA/IC0xIDogMSkgLSByaXZhbFN1cmdlO1xuICAgIGZvciAobGV0IGd5ID0gMDsgZ3kgPCBHUklEX1JPV1M7IGd5KyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX0NPTFM7IGd4KyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMudGlsZXNbZ3ldW2d4XTtcbiAgICAgICAgaWYgKHQua2luZCA9PT0gJ3NwcmluZycpIHtcbiAgICAgICAgICB0LndhdGVyID0gJ2ZyZXNoJztcbiAgICAgICAgfSBlbHNlIGlmICh0LmtpbmQgPT09ICd3YXRlcicgfHwgdC5raW5kID09PSAnc2x1aWNlX29wZW4nKSB7XG4gICAgICAgICAgaWYgKHQuZnJlc2hEaXN0IDw9IGZyZXNoUmFuZ2UgJiYgKHQuYnJhY2tpc2hEaXN0ID09PSBJbmZpbml0eSB8fCB0LmZyZXNoRGlzdCA8PSB0LmJyYWNraXNoRGlzdCArIGZyZXNoQWR2YW50YWdlKSkge1xuICAgICAgICAgICAgdC53YXRlciA9ICdmcmVzaCc7XG4gICAgICAgICAgfSBlbHNlIGlmICh0LmJyYWNraXNoRGlzdCA8IEluZmluaXR5KSB7XG4gICAgICAgICAgICB0LndhdGVyID0gJ2JyYWNraXNoJztcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdC53YXRlciA9ICdkcnknO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0LndhdGVyID0gJ2ZyZXNoJztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDQuIFVwZGF0ZSBjaGluYW1wYSBoeWRyYXRpb24gc3RhdHVzXG4gICAgZm9yIChsZXQgZ3kgPSAwOyBneSA8IEdSSURfUk9XUzsgZ3krKykge1xuICAgICAgZm9yIChsZXQgZ3ggPSAwOyBneCA8IEdSSURfQ09MUzsgZ3grKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy50aWxlc1tneV1bZ3hdO1xuICAgICAgICBpZiAodC5raW5kICE9PSAnY2hpbmFtcGEnKSBjb250aW51ZTtcbiAgICAgICAgbGV0IGFkakZyZXNoID0gMDtcbiAgICAgICAgbGV0IGFkakJyYWNraXNoID0gMDtcbiAgICAgICAgZm9yIChjb25zdCBbZHgsIGR5XSBvZiBkaXJzKSB7XG4gICAgICAgICAgY29uc3QgbnQgPSB0aGlzLmdldFRpbGUoZ3ggKyBkeCwgZ3kgKyBkeSk7XG4gICAgICAgICAgaWYgKCFudCkgY29udGludWU7XG4gICAgICAgICAgaWYgKG50LmtpbmQgPT09ICdzcHJpbmcnIHx8ICgobnQua2luZCA9PT0gJ3dhdGVyJyB8fCBudC5raW5kID09PSAnc2x1aWNlX29wZW4nKSAmJiBudC53YXRlciA9PT0gJ2ZyZXNoJykpIHtcbiAgICAgICAgICAgIGFkakZyZXNoKys7XG4gICAgICAgICAgfSBlbHNlIGlmICgobnQua2luZCA9PT0gJ3dhdGVyJyB8fCBudC5raW5kID09PSAnc2x1aWNlX29wZW4nKSAmJiBudC53YXRlciA9PT0gJ2JyYWNraXNoJykge1xuICAgICAgICAgICAgYWRqQnJhY2tpc2grKztcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHQuaGVhbHRoIDw9IDApIHtcbiAgICAgICAgICB0Lmh5ZHJhdGlvbiA9ICd3aXRoZXJlZCc7XG4gICAgICAgIH0gZWxzZSBpZiAoYWRqQnJhY2tpc2ggPiAwICYmIGFkakZyZXNoID09PSAwKSB7XG4gICAgICAgICAgdC5oeWRyYXRpb24gPSAnc3RyZXNzZWQnO1xuICAgICAgICB9IGVsc2UgaWYgKGFkakZyZXNoID49IDIpIHtcbiAgICAgICAgICB0Lmh5ZHJhdGlvbiA9ICd0aHJpdmluZyc7XG4gICAgICAgIH0gZWxzZSBpZiAoYWRqRnJlc2ggPT09IDEpIHtcbiAgICAgICAgICB0Lmh5ZHJhdGlvbiA9ICdoZWFsdGh5JztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0Lmh5ZHJhdGlvbiA9ICdzdHJlc3NlZCc7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLndhdGVyRGlydHkgPSBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuZ2FtZU92ZXIpIHJldHVybjtcbiAgICBpZiAodGhpcy53YXRlckRpcnR5KSB0aGlzLnJlY29tcHV0ZVdhdGVyKCk7XG5cbiAgICBjb25zdCBncm93dGhNdWx0ID0gdGhpcy5hY3RpdmVFdmVudC5pZCA9PT0gJ2JvbnVzX2hhcnZlc3QnID8gMS40IDogMS4wO1xuXG4gICAgLy8gVXBkYXRlIGNyb3BzIG9uIGNoaW5hbXBhc1xuICAgIGZvciAobGV0IGd5ID0gMDsgZ3kgPCBHUklEX1JPV1M7IGd5KyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX0NPTFM7IGd4KyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMudGlsZXNbZ3ldW2d4XTtcbiAgICAgICAgaWYgKHQua2luZCAhPT0gJ2NoaW5hbXBhJykgY29udGludWU7XG5cbiAgICAgICAgaWYgKHQuaHlkcmF0aW9uID09PSAndGhyaXZpbmcnKSB7XG4gICAgICAgICAgdC5oZWFsdGggPSBNYXRoLm1pbigxMDAsIHQuaGVhbHRoICsgZHRTZWNvbmRzICogOCk7XG4gICAgICAgICAgaWYgKHQuY3JvcCAmJiB0Lmdyb3d0aCA8IDEpIHtcbiAgICAgICAgICAgIGNvbnN0IGNmZyA9IENST1BfQ09ORklHU1t0LmNyb3BdO1xuICAgICAgICAgICAgdC5ncm93dGggPSBNYXRoLm1pbigxLCB0Lmdyb3d0aCArIChkdFNlY29uZHMgLyBjZmcuZ3Jvd1NlY29uZHMpICogMS4zICogZ3Jvd3RoTXVsdCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHQuaHlkcmF0aW9uID09PSAnaGVhbHRoeScpIHtcbiAgICAgICAgICB0LmhlYWx0aCA9IE1hdGgubWluKDEwMCwgdC5oZWFsdGggKyBkdFNlY29uZHMgKiA0KTtcbiAgICAgICAgICBpZiAodC5jcm9wICYmIHQuZ3Jvd3RoIDwgMSkge1xuICAgICAgICAgICAgY29uc3QgY2ZnID0gQ1JPUF9DT05GSUdTW3QuY3JvcF07XG4gICAgICAgICAgICB0Lmdyb3d0aCA9IE1hdGgubWluKDEsIHQuZ3Jvd3RoICsgKGR0U2Vjb25kcyAvIGNmZy5ncm93U2Vjb25kcykgKiBncm93dGhNdWx0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAodC5oeWRyYXRpb24gPT09ICdzdHJlc3NlZCcpIHtcbiAgICAgICAgICBjb25zdCBkZWNheSA9IHRoaXMuYWN0aXZlRXZlbnQuaWQgPT09ICdkcm91Z2h0X3N0cmVzcycgPyA2LjUgOiA0LjI7XG4gICAgICAgICAgdC5oZWFsdGggPSBNYXRoLm1heCgwLCB0LmhlYWx0aCAtIGR0U2Vjb25kcyAqIGRlY2F5KTtcbiAgICAgICAgICBpZiAodC5oZWFsdGggPD0gMCkge1xuICAgICAgICAgICAgdC5oeWRyYXRpb24gPSAnd2l0aGVyZWQnO1xuICAgICAgICAgICAgdC5jcm9wID0gbnVsbDtcbiAgICAgICAgICAgIHQuZ3Jvd3RoID0gMDtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBZHZhbmNlIGRheSB0aW1lclxuICAgIHRoaXMuZGF5VGltZXIgKz0gZHRTZWNvbmRzO1xuICAgIGlmICh0aGlzLmRheVRpbWVyID49IERBWV9EVVJBVElPTl9TRUMpIHtcbiAgICAgIHRoaXMuZGF5VGltZXIgLT0gREFZX0RVUkFUSU9OX1NFQztcbiAgICAgIHRoaXMuYWR2YW5jZURheSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZURheSgpOiB2b2lkIHtcbiAgICB0aGlzLmRheSArPSAxO1xuICAgIGxldCBkYWlseUNhY2FvID0gMDtcbiAgICBsZXQgc3RhYmlsaXR5RGVsdGEgPSAwO1xuXG4gICAgZm9yIChjb25zdCB0b3duIG9mIHRoaXMuYWx0ZXBldGxzKSB7XG4gICAgICBpZiAodG93bi5zdGFuY2UgPT09ICdmYWlyJykge1xuICAgICAgICB0b3duLnJlbGF0aW9uID0gTWF0aC5taW4oMTAwLCB0b3duLnJlbGF0aW9uICsgMTApO1xuICAgICAgICBkYWlseUNhY2FvICs9IDY7XG4gICAgICB9IGVsc2UgaWYgKHRvd24uc3RhbmNlID09PSAnYmFsYW5jZWQnKSB7XG4gICAgICAgIGRhaWx5Q2FjYW8gKz0gMTQ7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0b3duLnJlbGF0aW9uID0gTWF0aC5tYXgoMCwgdG93bi5yZWxhdGlvbiAtIDE2KTtcbiAgICAgICAgZGFpbHlDYWNhbyArPSAyNjtcbiAgICAgIH1cblxuICAgICAgdGhpcy5yZWZyZXNoVG93blN0YXR1cyh0b3duKTtcblxuICAgICAgaWYgKHRvd24uc3RhdHVzID09PSAnYWxsaWVkJykge1xuICAgICAgICBkYWlseUNhY2FvICs9IDE0O1xuICAgICAgICBzdGFiaWxpdHlEZWx0YSArPSAyO1xuICAgICAgfSBlbHNlIGlmICh0b3duLnN0YXR1cyA9PT0gJ3JpdmFsJykge1xuICAgICAgICBzdGFiaWxpdHlEZWx0YSAtPSAxMjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNhY2FvICs9IGRhaWx5Q2FjYW87XG4gICAgdGhpcy5zY29yZSArPSB0aGlzLmdldEFsbGllZENvdW50KCkgKiAyMCArIHRoaXMuZ2V0Q2hpbmFtcGFDb3VudCgpICogNTtcbiAgICB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgdGhpcy5zdGFiaWxpdHkgKyBzdGFiaWxpdHlEZWx0YSkpO1xuXG4gICAgLy8gQ2hlY2sgZ2FtZSBvdmVyXG4gICAgaWYgKHRoaXMuc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgIHRoaXMuZ2FtZU92ZXIgPSB0cnVlO1xuICAgICAgdGhpcy5nYW1lT3ZlclJlYXNvbiA9ICdSaXZhbCBBbHRlcGV0bCBjb2FsaXRpb25zIG92ZXJ3aGVsbWVkIFRlbm9jaHRpdGxhbiEgQmFsYW5jZSB0cmlidXRlIGZhaXJseSB0byBrZWVwIHRoZSB2YWxsZXkgdW5pdGVkLic7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgdmljdG9yeSBtaWxlc3RvbmVcbiAgICBpZiAoIXRoaXMudmljdG9yeVRyaWdnZXJlZCAmJiAhdGhpcy5lbmRsZXNzTW9kZSAmJiB0aGlzLnNjb3JlID49IDEyMDAgJiYgdGhpcy5nZXRBbGxpZWRDb3VudCgpID49IDMpIHtcbiAgICAgIHRoaXMudmljdG9yeVRyaWdnZXJlZCA9IHRydWU7XG4gICAgICB0aGlzLmdhbWVPdmVyID0gdHJ1ZTtcbiAgICAgIHRoaXMuZ2FtZU92ZXJSZWFzb24gPSAnQWxsIHRocmVlIEFsdGVwZXRsIHN0YW5kIHVuaXRlZCBpbiBhbGxpYW5jZSBhbmQgVGVub2NodGl0bGFuIGJsb29tcyBhY3Jvc3MgTGFrZSBUZXhjb2NvISc7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIG9yIHRyaWdnZXIgcGVyaW9kaWMgZXZlbnRzXG4gICAgdGhpcy5hY3RpdmVFdmVudC5kYXlzUmVtYWluaW5nIC09IDE7XG4gICAgaWYgKHRoaXMuYWN0aXZlRXZlbnQuZGF5c1JlbWFpbmluZyA8PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJOZXh0RXZlbnQoKTtcbiAgICB9XG5cbiAgICB0aGlzLndhdGVyRGlydHkgPSB0cnVlO1xuICAgIHRoaXMucmVjb21wdXRlV2F0ZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlck5leHRFdmVudCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5nZXRSaXZhbENvdW50KCkgPiAwICYmIHRoaXMuZGF5ICUgMiA9PT0gMCkge1xuICAgICAgdGhpcy5hY3RpdmVFdmVudCA9IHtcbiAgICAgICAgaWQ6ICdyaXZhbF9jb2FsaXRpb24nLFxuICAgICAgICB0aXRsZTogJ1JpdmFsIEFsdGVwZXRsIENvYWxpdGlvbicsXG4gICAgICAgIHNob3J0TGFiZWw6ICdSaXZhbCBTdXJnZSEnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0FuZ2VyZWQgYnkgaGVhdnkgdHJpYnV0ZSwgcml2YWwgdG93bnMgZGlzcnVwdCBtYXJrZXQgcHJpY2VzICgtMjUlKSBhbmQgcHVzaCBicmFja2lzaCBzdXJnZXMhIFNlbmQgZ2lmdHMgb3Igc3dpdGNoIHRvIEZhaXIgUGFjdC4nLFxuICAgICAgICB0b25lOiAnZHJvdWdodCcsXG4gICAgICAgIGRheXNSZW1haW5pbmc6IDIsXG4gICAgICB9O1xuICAgICAgdGhpcy5wZW5kaW5nUG9wdXBzLnB1c2goe1xuICAgICAgICB0aXRsZTogdGhpcy5hY3RpdmVFdmVudC50aXRsZSxcbiAgICAgICAgZGVzY3JpcHRpb246IHRoaXMuYWN0aXZlRXZlbnQuZGVzY3JpcHRpb24sXG4gICAgICAgIHRvbmU6ICdkcm91Z2h0JyxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG5leHQgPSBFVkVOVF9QT09MW3RoaXMuZXZlbnRDdXJzb3IgJSBFVkVOVF9QT09MLmxlbmd0aF07XG4gICAgdGhpcy5ldmVudEN1cnNvciArPSAxO1xuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSB7IC4uLm5leHQsIGRheXNSZW1haW5pbmc6IDIgfTtcblxuICAgIC8vIEltbWVkaWF0ZSBldmVudCBib251c2VzXG4gICAgaWYgKG5leHQuaWQgPT09ICdib251c19oYXJ2ZXN0Jykge1xuICAgICAgdGhpcy5zZWVkcy5oZXJicyArPSAyO1xuICAgICAgdGhpcy5jcmFmdEdvb2RzICs9IDE7XG4gICAgfSBlbHNlIGlmIChuZXh0LmlkID09PSAndHJpYnV0ZV9qdWJpbGVlJykge1xuICAgICAgdGhpcy5jYWNhbyArPSAyNTtcbiAgICAgIHRoaXMuY3JhZnRHb29kcyArPSAxO1xuICAgICAgZm9yIChjb25zdCB0b3duIG9mIHRoaXMuYWx0ZXBldGxzKSB7XG4gICAgICAgIHRvd24ucmVsYXRpb24gPSBNYXRoLm1pbigxMDAsIHRvd24ucmVsYXRpb24gKyA4KTtcbiAgICAgICAgdGhpcy5yZWZyZXNoVG93blN0YXR1cyh0b3duKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnBlbmRpbmdQb3B1cHMucHVzaCh7XG4gICAgICB0aXRsZTogbmV4dC50aXRsZSxcbiAgICAgIGRlc2NyaXB0aW9uOiBuZXh0LmRlc2NyaXB0aW9uLFxuICAgICAgdG9uZTogbmV4dC50b25lLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoVG93blN0YXR1cyh0b3duOiBBbHRlcGV0bFRvd24pOiB2b2lkIHtcbiAgICBpZiAodG93bi5yZWxhdGlvbiA+PSA3NSkgdG93bi5zdGF0dXMgPSAnYWxsaWVkJztcbiAgICBlbHNlIGlmICh0b3duLnJlbGF0aW9uIDw9IDI1KSB0b3duLnN0YXR1cyA9ICdyaXZhbCc7XG4gICAgZWxzZSB0b3duLnN0YXR1cyA9ICduZXV0cmFsJztcbiAgfVxuXG4gIHB1YmxpYyB1c2VUb29sT25UaWxlKGd4OiBudW1iZXIsIGd5OiBudW1iZXIpOiBTaW1BY3Rpb25SZXN1bHQge1xuICAgIGNvbnN0IHQgPSB0aGlzLmdldFRpbGUoZ3gsIGd5KTtcbiAgICBpZiAoIXQpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ091dCBvZiBMYWtlIFRleGNvY28gYm91bmRzLicsIHNmeDogJ2Vycm9yJyB9O1xuXG4gICAgY29uc3QgdG9vbCA9IHRoaXMuc2VsZWN0ZWRUb29sO1xuXG4gICAgaWYgKHRvb2wgPT09ICdoYXJ2ZXN0Jykge1xuICAgICAgaWYgKHQua2luZCA9PT0gJ3NsdWljZV9vcGVuJyB8fCB0LmtpbmQgPT09ICdzbHVpY2VfY2xvc2VkJykge1xuICAgICAgICB0LmtpbmQgPSB0LmtpbmQgPT09ICdzbHVpY2Vfb3BlbicgPyAnc2x1aWNlX2Nsb3NlZCcgOiAnc2x1aWNlX29wZW4nO1xuICAgICAgICB0aGlzLndhdGVyRGlydHkgPSB0cnVlO1xuICAgICAgICB0aGlzLnJlY29tcHV0ZVdhdGVyKCk7XG4gICAgICAgIGNvbnN0IGxhYmVsID0gdC5raW5kID09PSAnc2x1aWNlX29wZW4nID8gJ1NsdWljZSBPcGVuZWQnIDogJ1NsdWljZSBDbG9zZWQnO1xuICAgICAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogbGFiZWwsIHNmeDogJ3NsdWljZScsIGZsb2F0aW5nVGV4dDogbGFiZWwsIGZsb2F0aW5nQ29sb3I6ICcjMzRkMWNmJywgZ3gsIGd5IH07XG4gICAgICB9XG5cbiAgICAgIGlmICh0LmtpbmQgPT09ICdjaGluYW1wYScpIHtcbiAgICAgICAgaWYgKHQuaHlkcmF0aW9uID09PSAnd2l0aGVyZWQnKSB7XG4gICAgICAgICAgdC5oZWFsdGggPSA2NTtcbiAgICAgICAgICB0Lmh5ZHJhdGlvbiA9ICdoZWFsdGh5JztcbiAgICAgICAgICB0aGlzLndhdGVyRGlydHkgPSB0cnVlO1xuICAgICAgICAgIHRoaXMucmVjb21wdXRlV2F0ZXIoKTtcbiAgICAgICAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogJ0NsZWFyZWQgd2l0aGVyZWQgcmVlZHMgZnJvbSBjaGluYW1wYS4nLCBzZng6ICdwbGFudCcsIGZsb2F0aW5nVGV4dDogJ0NsZWFyZWQhJywgZmxvYXRpbmdDb2xvcjogJyNmNWMyNDInLCBneCwgZ3kgfTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodC5jcm9wICYmIHQuZ3Jvd3RoID49IDEpIHtcbiAgICAgICAgICBjb25zdCBjZmcgPSBDUk9QX0NPTkZJR1NbdC5jcm9wXTtcbiAgICAgICAgICB0aGlzLmNyb3BzW3QuY3JvcF0gKz0gMTtcbiAgICAgICAgICB0aGlzLnNjb3JlICs9IGNmZy5zY29yZVZhbHVlO1xuICAgICAgICAgIGxldCBib251c1RleHQgPSBgKzEgJHtjZmcubmFtZX1gO1xuICAgICAgICAgIGlmICh0aGlzLmFjdGl2ZUV2ZW50LmlkID09PSAnbWFpemVfZmVhc3QnICYmIHQuY3JvcCA9PT0gJ21haXplJykge1xuICAgICAgICAgICAgdGhpcy5zZWVkcy5tYXJpZ29sZCArPSAxO1xuICAgICAgICAgICAgYm9udXNUZXh0ICs9ICcgKzEgTWFyaWdvbGQgU2VlZCc7XG4gICAgICAgICAgfVxuICAgICAgICAgIHQuY3JvcCA9IG51bGw7XG4gICAgICAgICAgdC5ncm93dGggPSAwO1xuICAgICAgICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBgSGFydmVzdGVkICR7Y2ZnLm5hbWV9IWAsIHNmeDogJ2hhcnZlc3QnLCBmbG9hdGluZ1RleHQ6IGJvbnVzVGV4dCwgZmxvYXRpbmdDb2xvcjogJyNmNWMyNDInLCBneCwgZ3kgfTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IHRoaXMuZGVzY3JpYmVUaWxlKHQpLCBzZng6ICdjbGljaycgfTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiB0aGlzLmRlc2NyaWJlVGlsZSh0KSwgc2Z4OiAnY2xpY2snIH07XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdjaGluYW1wYScpIHtcbiAgICAgIGNvbnN0IGNvc3QgPSBUT09MX0NPU1RTLmNoaW5hbXBhO1xuICAgICAgaWYgKHQua2luZCAhPT0gJ3dhdGVyJykge1xuICAgICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdBbmNob3IgY2hpbmFtcGFzIG9uIG9wZW4gd2F0ZXIgdGlsZXMuJywgc2Z4OiAnZXJyb3InIH07XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5jYWNhbyA8IGNvc3QpIHtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgTmVlZCAke2Nvc3R9IENhY2FvIHRvIGFuY2hvciBhIGNoaW5hbXBhLmAsIHNmeDogJ2Vycm9yJyB9O1xuICAgICAgfVxuICAgICAgdGhpcy5jYWNhbyAtPSBjb3N0O1xuICAgICAgdC5raW5kID0gJ2NoaW5hbXBhJztcbiAgICAgIHQuY3JvcCA9IG51bGw7XG4gICAgICB0Lmdyb3d0aCA9IDA7XG4gICAgICB0LmhlYWx0aCA9IDEwMDtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMTU7XG4gICAgICB0aGlzLndhdGVyRGlydHkgPSB0cnVlO1xuICAgICAgdGhpcy5yZWNvbXB1dGVXYXRlcigpO1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6ICdBbmNob3JlZCB3aWxsb3cgY2hpbmFtcGEhJywgc2Z4OiAnY2hpbmFtcGEnLCBmbG9hdGluZ1RleHQ6ICdDaGluYW1wYSBBbmNob3JlZCcsIGZsb2F0aW5nQ29sb3I6ICcjNWNlMTk1JywgZ3gsIGd5IH07XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdwbGFudCcpIHtcbiAgICAgIGlmICh0LmtpbmQgIT09ICdjaGluYW1wYScpIHtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnU2VsZWN0IGEgY2hpbmFtcGEgcGxvdCB0byBwbGFudCBzZWVkcy4nLCBzZng6ICdlcnJvcicgfTtcbiAgICAgIH1cbiAgICAgIGlmICh0Lmh5ZHJhdGlvbiA9PT0gJ3dpdGhlcmVkJykge1xuICAgICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdSZXN0b3JlIGZyZXNod2F0ZXIgb3IgY2xlYXIgdGhpcyB3aXRoZXJlZCBwbG90IGZpcnN0IChLZXkgMSkuJywgc2Z4OiAnZXJyb3InIH07XG4gICAgICB9XG4gICAgICBpZiAodC5jcm9wKSB7XG4gICAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0EgY3JvcCBpcyBhbHJlYWR5IGdyb3dpbmcgb24gdGhpcyBwbG90LicsIHNmeDogJ2Vycm9yJyB9O1xuICAgICAgfVxuICAgICAgY29uc3Qgc2VlZCA9IHRoaXMuc2VsZWN0ZWRTZWVkO1xuICAgICAgaWYgKHRoaXMuc2VlZHNbc2VlZF0gPD0gMCkge1xuICAgICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBObyAke0NST1BfQ09ORklHU1tzZWVkXS5uYW1lfSBzZWVkcyEgQnV5IG1vcmUgYXQgVGxhdGVsb2xjbyBNYXJrZXQgW01dLmAsIHNmeDogJ2Vycm9yJyB9O1xuICAgICAgfVxuICAgICAgdGhpcy5zZWVkc1tzZWVkXSAtPSAxO1xuICAgICAgdC5jcm9wID0gc2VlZDtcbiAgICAgIHQuZ3Jvd3RoID0gMC4wNTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIG9rOiB0cnVlLFxuICAgICAgICBtZXNzYWdlOiBgUGxhbnRlZCAke0NST1BfQ09ORklHU1tzZWVkXS5uYW1lfS5gLFxuICAgICAgICBzZng6ICdwbGFudCcsXG4gICAgICAgIGZsb2F0aW5nVGV4dDogYFBsYW50ZWQgJHtDUk9QX0NPTkZJR1Nbc2VlZF0ubmFtZX1gLFxuICAgICAgICBmbG9hdGluZ0NvbG9yOiAnIzhlZjVhOCcsXG4gICAgICAgIGd4LFxuICAgICAgICBneSxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdkaWtlJykge1xuICAgICAgY29uc3QgY29zdCA9IFRPT0xfQ09TVFMuZGlrZTtcbiAgICAgIGlmICh0LmtpbmQgIT09ICd3YXRlcicpIHtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnQnVpbGQgY2F1c2V3YXkgZGlrZXMgb24gd2F0ZXIgdGlsZXMuJywgc2Z4OiAnZXJyb3InIH07XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5jYWNhbyA8IGNvc3QpIHtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgTmVlZCAke2Nvc3R9IENhY2FvIHRvIGJ1aWxkIGEgY2F1c2V3YXkgZGlrZS5gLCBzZng6ICdlcnJvcicgfTtcbiAgICAgIH1cbiAgICAgIHRoaXMuY2FjYW8gLT0gY29zdDtcbiAgICAgIHQua2luZCA9ICdkaWtlJztcbiAgICAgIHRoaXMuc2NvcmUgKz0gMTI7XG4gICAgICB0aGlzLndhdGVyRGlydHkgPSB0cnVlO1xuICAgICAgdGhpcy5yZWNvbXB1dGVXYXRlcigpO1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6ICdDYXVzZXdheSBkaWtlIGJ1aWx0ISBCbG9ja3MgYnJhY2tpc2ggd2F0ZXIuJywgc2Z4OiAnZGlrZScsIGZsb2F0aW5nVGV4dDogJ0Rpa2UgQnVpbHQnLCBmbG9hdGluZ0NvbG9yOiAnI2Y1ZWFkNCcsIGd4LCBneSB9O1xuICAgIH1cblxuICAgIGlmICh0b29sID09PSAnc2x1aWNlJykge1xuICAgICAgY29uc3QgY29zdCA9IFRPT0xfQ09TVFMuc2x1aWNlO1xuICAgICAgaWYgKHQua2luZCA9PT0gJ3NsdWljZV9vcGVuJyB8fCB0LmtpbmQgPT09ICdzbHVpY2VfY2xvc2VkJykge1xuICAgICAgICB0LmtpbmQgPSB0LmtpbmQgPT09ICdzbHVpY2Vfb3BlbicgPyAnc2x1aWNlX2Nsb3NlZCcgOiAnc2x1aWNlX29wZW4nO1xuICAgICAgICB0aGlzLndhdGVyRGlydHkgPSB0cnVlO1xuICAgICAgICB0aGlzLnJlY29tcHV0ZVdhdGVyKCk7XG4gICAgICAgIGNvbnN0IGxhYmVsID0gdC5raW5kID09PSAnc2x1aWNlX29wZW4nID8gJ1NsdWljZSBPcGVuZWQnIDogJ1NsdWljZSBDbG9zZWQnO1xuICAgICAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogbGFiZWwsIHNmeDogJ3NsdWljZScsIGZsb2F0aW5nVGV4dDogbGFiZWwsIGZsb2F0aW5nQ29sb3I6ICcjMzRkMWNmJywgZ3gsIGd5IH07XG4gICAgICB9XG4gICAgICBpZiAodC5raW5kICE9PSAnd2F0ZXInICYmIHQua2luZCAhPT0gJ2Rpa2UnKSB7XG4gICAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0J1aWxkIHNsdWljZSBnYXRlcyBvbiB3YXRlciBvciBjb252ZXJ0IGEgZGlrZS4nLCBzZng6ICdlcnJvcicgfTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmNhY2FvIDwgY29zdCkge1xuICAgICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7Y29zdH0gQ2FjYW8gdG8gYnVpbGQgYSBzbHVpY2UgZ2F0ZS5gLCBzZng6ICdlcnJvcicgfTtcbiAgICAgIH1cbiAgICAgIHRoaXMuY2FjYW8gLT0gY29zdDtcbiAgICAgIHQua2luZCA9ICdzbHVpY2Vfb3Blbic7XG4gICAgICB0aGlzLnNjb3JlICs9IDE4O1xuICAgICAgdGhpcy53YXRlckRpcnR5ID0gdHJ1ZTtcbiAgICAgIHRoaXMucmVjb21wdXRlV2F0ZXIoKTtcbiAgICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiAnU2x1aWNlIGdhdGUgYnVpbHQhIENsaWNrIHdpdGggSGFydmVzdCBvciBTbHVpY2UgdG8gb3Blbi9jbG9zZS4nLCBzZng6ICdzbHVpY2UnLCBmbG9hdGluZ1RleHQ6ICdTbHVpY2UgR2F0ZSBCdWlsdCcsIGZsb2F0aW5nQ29sb3I6ICcjMzRkMWNmJywgZ3gsIGd5IH07XG4gICAgfVxuXG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnU2VsZWN0IGEgdG9vbC4nIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0U2VsbFByaWNlKGl0ZW06IENyb3BUeXBlIHwgJ2NyYWZ0Jyk6IG51bWJlciB7XG4gICAgY29uc3Qgcml2YWxQZW5hbHR5ID0gdGhpcy5nZXRSaXZhbENvdW50KCkgPiAwID8gMC43NSA6IDEuMDtcbiAgICBsZXQgYmFzZSA9IGl0ZW0gPT09ICdjcmFmdCcgPyA0NSA6IENST1BfQ09ORklHU1tpdGVtXS5iYXNlU2VsbFByaWNlO1xuICAgIGlmICh0aGlzLmFjdGl2ZUV2ZW50LmlkID09PSAnbWFpemVfZmVhc3QnICYmIGl0ZW0gPT09ICdtYWl6ZScpIGJhc2UgPSBNYXRoLnJvdW5kKGJhc2UgKiAxLjYpO1xuICAgIGlmICh0aGlzLmFjdGl2ZUV2ZW50LmlkID09PSAnY29kZXhfZXF1aW5veCcgJiYgKGl0ZW0gPT09ICdoZXJicycgfHwgaXRlbSA9PT0gJ2NyYWZ0JykpIGJhc2UgPSBNYXRoLnJvdW5kKGJhc2UgKiAyLjApO1xuICAgIHJldHVybiBNYXRoLm1heCg0LCBNYXRoLnJvdW5kKGJhc2UgKiByaXZhbFBlbmFsdHkpKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxsSXRlbShpdGVtOiBDcm9wVHlwZSB8ICdjcmFmdCcpOiBTaW1BY3Rpb25SZXN1bHQge1xuICAgIGlmIChpdGVtID09PSAnY3JhZnQnKSB7XG4gICAgICBpZiAodGhpcy5jcmFmdEdvb2RzIDw9IDApIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05vIENyYWZ0IEdvb2RzIHRvIHNlbGwuJywgc2Z4OiAnZXJyb3InIH07XG4gICAgICBjb25zdCBwcmljZSA9IHRoaXMuZ2V0U2VsbFByaWNlKCdjcmFmdCcpO1xuICAgICAgdGhpcy5jcmFmdEdvb2RzIC09IDE7XG4gICAgICB0aGlzLmNhY2FvICs9IHByaWNlO1xuICAgICAgdGhpcy5zY29yZSArPSAzMDtcbiAgICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBgU29sZCBDcmFmdCBHb29kIGZvciArJHtwcmljZX0gQ2FjYW8hYCwgc2Z4OiAnY29pbicgfTtcbiAgICB9XG4gICAgaWYgKHRoaXMuY3JvcHNbaXRlbV0gPD0gMCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgTm8gJHtDUk9QX0NPTkZJR1NbaXRlbV0ubmFtZX0gdG8gc2VsbC5gLCBzZng6ICdlcnJvcicgfTtcbiAgICBjb25zdCBwcmljZSA9IHRoaXMuZ2V0U2VsbFByaWNlKGl0ZW0pO1xuICAgIHRoaXMuY3JvcHNbaXRlbV0gLT0gMTtcbiAgICB0aGlzLmNhY2FvICs9IHByaWNlO1xuICAgIHRoaXMuc2NvcmUgKz0gMTA7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBTb2xkICR7Q1JPUF9DT05GSUdTW2l0ZW1dLm5hbWV9IGZvciArJHtwcmljZX0gQ2FjYW8hYCwgc2Z4OiAnY29pbicgfTtcbiAgfVxuXG4gIHB1YmxpYyBidXlTZWVkcyhjcm9wOiBDcm9wVHlwZSwgcXR5ID0gMyk6IFNpbUFjdGlvblJlc3VsdCB7XG4gICAgY29uc3QgY29zdCA9IENST1BfQ09ORklHU1tjcm9wXS5zZWVkQ29zdCAqIHF0eTtcbiAgICBpZiAodGhpcy5jYWNhbyA8IGNvc3QpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogYE5lZWQgJHtjb3N0fSBDYWNhby5gLCBzZng6ICdlcnJvcicgfTtcbiAgICB0aGlzLmNhY2FvIC09IGNvc3Q7XG4gICAgdGhpcy5zZWVkc1tjcm9wXSArPSBxdHk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBCb3VnaHQgJHtxdHl9ICR7Q1JPUF9DT05GSUdTW2Nyb3BdLm5hbWV9IHNlZWRzIWAsIHNmeDogJ2NvaW4nIH07XG4gIH1cblxuICBwdWJsaWMgc2V0QWx0ZXBldGxTdGFuY2UodG93bklkOiBzdHJpbmcsIHN0YW5jZTogVHJpYnV0ZVN0YW5jZSk6IFNpbUFjdGlvblJlc3VsdCB7XG4gICAgY29uc3QgdG93biA9IHRoaXMuYWx0ZXBldGxzLmZpbmQoKGEpID0+IGEuaWQgPT09IHRvd25JZCk7XG4gICAgaWYgKCF0b3duKSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdUb3duIG5vdCBmb3VuZC4nIH07XG4gICAgdG93bi5zdGFuY2UgPSBzdGFuY2U7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGAke3Rvd24ubmFtZX0gc2V0IHRvICR7c3RhbmNlLnRvVXBwZXJDYXNlKCl9IHRyaWJ1dGUuYCwgc2Z4OiAnY2xpY2snIH07XG4gIH1cblxuICBwdWJsaWMgZ2lmdEFsdGVwZXRsKHRvd25JZDogc3RyaW5nKTogU2ltQWN0aW9uUmVzdWx0IHtcbiAgICBjb25zdCB0b3duID0gdGhpcy5hbHRlcGV0bHMuZmluZCgoYSkgPT4gYS5pZCA9PT0gdG93bklkKTtcbiAgICBpZiAoIXRvd24pIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ1Rvd24gbm90IGZvdW5kLicgfTtcbiAgICBpZiAodGhpcy5jcm9wcy5tYXJpZ29sZCA+PSAxKSB7XG4gICAgICB0aGlzLmNyb3BzLm1hcmlnb2xkIC09IDE7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNyb3BzLm1haXplID49IDIpIHtcbiAgICAgIHRoaXMuY3JvcHMubWFpemUgLT0gMjtcbiAgICB9IGVsc2Uge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTmVlZCAxIE1hcmlnb2xkIG9yIDIgTWFpemUgdG8gc2VuZCBhIGRpcGxvbWF0aWMgZ2lmdC4nLCBzZng6ICdlcnJvcicgfTtcbiAgICB9XG4gICAgdG93bi5yZWxhdGlvbiA9IE1hdGgubWluKDEwMCwgdG93bi5yZWxhdGlvbiArIDE4KTtcbiAgICB0aGlzLnJlZnJlc2hUb3duU3RhdHVzKHRvd24pO1xuICAgIHRoaXMuc2NvcmUgKz0gMzU7XG4gICAgdGhpcy53YXRlckRpcnR5ID0gdHJ1ZTtcbiAgICB0aGlzLnJlY29tcHV0ZVdhdGVyKCk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBHaWZ0IHNlbnQgdG8gJHt0b3duLm5hbWV9ISBSZWxhdGlvbnMgKzE4LmAsIHNmeDogJ2hhcnZlc3QnIH07XG4gIH1cblxuICBwdWJsaWMgZGVzY3JpYmVUaWxlKHQ6IFRpbGVEYXRhKTogc3RyaW5nIHtcbiAgICBpZiAodC5raW5kID09PSAndGVtcGxlJykgcmV0dXJuICdUZW1wbG8gTWF5b3IgUGxhemEgXHUyMDE0IFNhY3JlZCBoZWFydCBvZiBUZW5vY2h0aXRsYW4uJztcbiAgICBpZiAodC5raW5kID09PSAnc3ByaW5nJykgcmV0dXJuICdGcmVzaHdhdGVyIFNwcmluZyBcdTIwMTQgQ2hhbm5lbHMgcHVyZSB0dXJxdW9pc2Ugd2F0ZXIgaW50byBjYW5hbHMuJztcbiAgICBpZiAodC5raW5kID09PSAnZGlrZScpIHJldHVybiAnQ2F1c2V3YXkgRGlrZSBcdTIwMTQgQmxvY2tzIHNhbHR5IGJyYWNraXNoIHdhdGVyIGZyb20gZW50ZXJpbmcgY2FuYWxzLic7XG4gICAgaWYgKHQua2luZCA9PT0gJ3NsdWljZV9vcGVuJykgcmV0dXJuICdTbHVpY2UgR2F0ZSAoT1BFTikgXHUyMDE0IExldHMgZnJlc2h3YXRlciAmIGNhbm9lIHBhc3MuIENsaWNrIHdpdGggS2V5IDEgb3IgNSB0byBjbG9zZS4nO1xuICAgIGlmICh0LmtpbmQgPT09ICdzbHVpY2VfY2xvc2VkJykgcmV0dXJuICdTbHVpY2UgR2F0ZSAoQ0xPU0VEKSBcdTIwMTQgU2VhbHMgb2ZmIGJyYWNraXNoIHdhdGVyLiBDbGljayB3aXRoIEtleSAxIG9yIDUgdG8gb3Blbi4nO1xuICAgIGlmICh0LmtpbmQgPT09ICdjaGluYW1wYScpIHtcbiAgICAgIGNvbnN0IGh5ZCA9XG4gICAgICAgIHQuaHlkcmF0aW9uID09PSAndGhyaXZpbmcnXG4gICAgICAgICAgPyAnVGhyaXZpbmcgKEZyZXNod2F0ZXIpJ1xuICAgICAgICAgIDogdC5oeWRyYXRpb24gPT09ICdoZWFsdGh5J1xuICAgICAgICAgICAgPyAnSGVhbHRoeSAoRnJlc2h3YXRlciknXG4gICAgICAgICAgICA6IHQuaHlkcmF0aW9uID09PSAnd2l0aGVyZWQnXG4gICAgICAgICAgICAgID8gJ1dpdGhlcmVkISBDbGVhciB3aXRoIEtleSAxJ1xuICAgICAgICAgICAgICA6ICdTdHJlc3NlZCEgTmVlZHMgRnJlc2h3YXRlciBDYW5hbCc7XG4gICAgICBpZiAoIXQuY3JvcCkgcmV0dXJuIGBDaGluYW1wYSBQbG90IFx1MjAyMiAke2h5ZH0gXHUyMDIyIFBsYW50IHNlZWRzIHdpdGggS2V5IDMuYDtcbiAgICAgIGNvbnN0IGNmZyA9IENST1BfQ09ORklHU1t0LmNyb3BdO1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5yb3VuZCh0Lmdyb3d0aCAqIDEwMCk7XG4gICAgICBpZiAocGN0ID49IDEwMCkgcmV0dXJuIGBDaGluYW1wYSAoJHtjZmcubmFtZX0gUklQRSEpIFx1MjAyMiBDbGljayB3aXRoIEtleSAxIHRvIGhhcnZlc3QhYDtcbiAgICAgIHJldHVybiBgQ2hpbmFtcGEgKCR7Y2ZnLm5hbWV9ICR7cGN0fSUpIFx1MjAyMiAke2h5ZH1gO1xuICAgIH1cbiAgICBpZiAodC53YXRlciA9PT0gJ2ZyZXNoJykgcmV0dXJuICdGcmVzaHdhdGVyIENhbmFsIFx1MjAxNCBJZGVhbCBmb3IgYW5jaG9yaW5nIGNoaW5hbXBhcyAoS2V5IDIpLic7XG4gICAgaWYgKHQud2F0ZXIgPT09ICdicmFja2lzaCcpIHJldHVybiAnQnJhY2tpc2ggTGFrZSBXYXRlciBcdTIwMTQgQnVpbGQgYSBDYXVzZXdheSBEaWtlIChLZXkgNCkgdG8gYmxvY2sgc2FsdCBpbnRydXNpb24uJztcbiAgICByZXR1cm4gJ0xvdyBTaGFsbG93IEJhc2luIFx1MjAxNCBPcGVuIGEgU2x1aWNlIEdhdGUgdG8gYnJpbmcgc3ByaW5nIGZyZXNod2F0ZXIgaGVyZS4nO1xuICB9XG5cbiAgcHVibGljIGdldENoaW5hbXBhQ291bnQoKTogbnVtYmVyIHtcbiAgICBsZXQgbiA9IDA7XG4gICAgZm9yIChsZXQgZ3kgPSAwOyBneSA8IEdSSURfUk9XUzsgZ3krKykge1xuICAgICAgZm9yIChsZXQgZ3ggPSAwOyBneCA8IEdSSURfQ09MUzsgZ3grKykge1xuICAgICAgICBpZiAodGhpcy50aWxlc1tneV1bZ3hdLmtpbmQgPT09ICdjaGluYW1wYScpIG4rKztcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG47XG4gIH1cblxuICBwdWJsaWMgZ2V0RGlrZUNvdW50KCk6IG51bWJlciB7XG4gICAgbGV0IG4gPSAwO1xuICAgIGZvciAobGV0IGd5ID0gMDsgZ3kgPCBHUklEX1JPV1M7IGd5KyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX0NPTFM7IGd4KyspIHtcbiAgICAgICAgY29uc3QgayA9IHRoaXMudGlsZXNbZ3ldW2d4XS5raW5kO1xuICAgICAgICBpZiAoayA9PT0gJ2Rpa2UnIHx8IGsgPT09ICdzbHVpY2Vfb3BlbicgfHwgayA9PT0gJ3NsdWljZV9jbG9zZWQnKSBuKys7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBuO1xuICB9XG5cbiAgcHVibGljIGdldEFsbGllZENvdW50KCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuYWx0ZXBldGxzLmZpbHRlcigoYSkgPT4gYS5zdGF0dXMgPT09ICdhbGxpZWQnKS5sZW5ndGg7XG4gIH1cblxuICBwdWJsaWMgZ2V0Uml2YWxDb3VudCgpOiBudW1iZXIge1xuICAgIHJldHVybiB0aGlzLmFsdGVwZXRscy5maWx0ZXIoKGEpID0+IGEuc3RhdHVzID09PSAncml2YWwnKS5sZW5ndGg7XG4gIH1cblxuICBwdWJsaWMgZ2V0RGFpbHlBbGxpYW5jZUJvbnVzKCk6IG51bWJlciB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0QWxsaWVkQ291bnQoKSAqIDE0O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQ1JPUF9DT05GSUdTLCBDcm9wVHlwZSwgU2ltRXZlbnRQb3B1cCwgVG9vbFR5cGUsIFRyaWJ1dGVTdGFuY2UgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IERBWV9EVVJBVElPTl9TRUMsIExha2VTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUNhbGxiYWNrcyB7XG4gIG9uU3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25Db250aW51ZUVuZGxlc3M6ICgpID0+IHZvaWQ7XG4gIG9uU2VsZWN0VG9vbDogKHRvb2w6IFRvb2xUeXBlKSA9PiB2b2lkO1xuICBvblNlbGVjdFNlZWQ6IChzZWVkOiBDcm9wVHlwZSkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNYXJrZXQ6IChvcGVuPzogYm9vbGVhbikgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiB2b2lkO1xuICBvblNlbGw6IChpdGVtOiBDcm9wVHlwZSB8ICdjcmFmdCcpID0+IHZvaWQ7XG4gIG9uQnV5U2VlZHM6IChjcm9wOiBDcm9wVHlwZSkgPT4gdm9pZDtcbiAgb25TZXRTdGFuY2U6ICh0b3duSWQ6IHN0cmluZywgc3RhbmNlOiBUcmlidXRlU3RhbmNlKSA9PiB2b2lkO1xuICBvbkdpZnRUb3duOiAodG93bklkOiBzdHJpbmcpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBDb2RleFVJIHtcbiAgcHJpdmF0ZSBjYjogVUlDYWxsYmFja3M7XG4gIHB1YmxpYyBtYXJrZXRPcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgYmFubmVyVGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgcHJpdmF0ZSBodWRUb3AgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvcCcpITtcbiAgcHJpdmF0ZSBodWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBtYXJrZXRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcmtldC1vdmVybGF5JykhO1xuICBwcml2YXRlIGdhbWVvdmVyT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1vdmVybGF5JykhO1xuICBwcml2YXRlIGV2ZW50QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lcicpITtcbiAgcHJpdmF0ZSBldmVudEJhbm5lclRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lci10aXRsZScpITtcbiAgcHJpdmF0ZSBldmVudEJhbm5lckRlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtYmFubmVyLWRlc2MnKSE7XG5cbiAgcHJpdmF0ZSBlbENhY2FvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1jYWNhbycpITtcbiAgcHJpdmF0ZSBlbFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zY29yZScpITtcbiAgcHJpdmF0ZSBlbFN0YWJpbGl0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RhYmlsaXR5JykhO1xuICBwcml2YXRlIGVsTWFpemUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW1haXplJykhO1xuICBwcml2YXRlIGVsTWFyaWdvbGQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW1hcmlnb2xkJykhO1xuICBwcml2YXRlIGVsSGVyYnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWhlcmJzJykhO1xuICBwcml2YXRlIGVsRGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kYXknKSE7XG4gIHByaXZhdGUgZWxFdmVudFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZXZlbnQtdGFnJykhO1xuICBwcml2YXRlIGVsRGF5UHJvZ3Jlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRheS1wcm9ncmVzcycpITtcbiAgcHJpdmF0ZSBlbEluc3BlY3RvciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aWxlLWluc3BlY3RvcicpITtcbiAgcHJpdmF0ZSBlbFNlZWRCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VlZC1iYXInKSE7XG4gIHByaXZhdGUgZWxIb3RiYXJTZWVkTGFiZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaG90YmFyLXNlZWQtbGFiZWwnKSE7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpITtcbiAgcHJpdmF0ZSBidG5NYXJrZXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW1hcmtldCcpITtcblxuICBwcml2YXRlIG1hcmtldENhY2FvID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcmtldC1jYWNhbycpITtcbiAgcHJpdmF0ZSBtYXJrZXRFdmVudE5vdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFya2V0LWV2ZW50LW5vdGUnKSE7XG4gIHByaXZhdGUgbWFya2V0U2VsbExpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFya2V0LXNlbGwtbGlzdCcpITtcbiAgcHJpdmF0ZSBtYXJrZXRCdXlMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcmtldC1idXktbGlzdCcpITtcbiAgcHJpdmF0ZSBtYXJrZXRBbGxpYW5jZUJvbnVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcmtldC1hbGxpYW5jZS1ib251cycpITtcbiAgcHJpdmF0ZSBhbHRlcGV0bExpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWx0ZXBldGwtbGlzdCcpITtcblxuICBjb25zdHJ1Y3RvcihjYjogVUlDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNiID0gY2I7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5hZGFwdFRvdWNoSGludHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYWRhcHRUb3VjaEhpbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzO1xuICAgIGlmIChpc0NvYXJzZSkge1xuICAgICAgY29uc3QgaGludHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtY29udHJvbHMnKTtcbiAgICAgIGlmIChoaW50cykge1xuICAgICAgICBoaW50cy5pbm5lckhUTUwgPSBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImhpbnQtYm94XCI+PHN0cm9uZz5OYXZpZ2F0ZSBDYW5vZTwvc3Ryb25nPlRhcCB3YXRlciB0byBwb2xlIHlvdXIgY2Fub2Ugc21vb3RobHkgYWxvbmcgY2FuYWxzLjwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJoaW50LWJveFwiPjxzdHJvbmc+QnVpbGQgJmFtcDsgRmFybTwvc3Ryb25nPkNob29zZSBhIHRvb2wgYmVsb3csIHRoZW4gdGFwIG5lYXJieSB0aWxlcyB0byBidWlsZCwgcGxhbnQgJmFtcDsgaGFydmVzdC48L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiaGludC1ib3hcIj48c3Ryb25nPk1hcmtldCAmYW1wOyBUcmlidXRlPC9zdHJvbmc+VGFwIE1hcmtldCAmYW1wOyBUcmlidXRlIHRvIHRyYWRlIGNyb3BzIGFuZCBmb3JnZSBBbHRlcGV0bCBhbGxpYW5jZXMuPC9kaXY+XG4gICAgICAgIGA7XG4gICAgICB9XG4gICAgICB0aGlzLmVsSW5zcGVjdG9yLnRleHRDb250ZW50ID0gJ1RhcCB3YXRlciB0byBwb2xlIHlvdXIgY2Fub2UsIG9yIHNlbGVjdCBhIHRvb2wgYmVsb3cgYW5kIHRhcCBuZWFyYnkgdGlsZXMuJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25TdGFydCgpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uUmVzdGFydCgpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vbkNvbnRpbnVlRW5kbGVzcygpKTtcbiAgICB0aGlzLmJ0bk1hcmtldC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVNYXJrZXQoKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1tYXJrZXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uVG9nZ2xlTWFya2V0KGZhbHNlKSk7XG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblRvZ2dsZU11dGUoKSk7XG5cbiAgICAvLyBDbG9zZSBtYXJrZXQgd2hlbiBjbGlja2luZyBiYWNrZHJvcFxuICAgIHRoaXMubWFya2V0T3ZlcmxheS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBpZiAoZS50YXJnZXQgPT09IHRoaXMubWFya2V0T3ZlcmxheSkgdGhpcy5jYi5vblRvZ2dsZU1hcmtldChmYWxzZSk7XG4gICAgfSk7XG5cbiAgICAvLyBIb3RiYXIgdG9vbCBzbG90c1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcudG9vbC1zbG90JykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHRvb2wgPSBidG4uZGF0YXNldC50b29sIGFzIFRvb2xUeXBlO1xuICAgICAgICBpZiAodG9vbCkgdGhpcy5jYi5vblNlbGVjdFRvb2wodG9vbCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIFNlZWQgc2VsZWN0b3IgcGlsbHNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnNlZWQtcGlsbCcpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBzZWVkID0gYnRuLmRhdGFzZXQuc2VlZCBhcyBDcm9wVHlwZTtcbiAgICAgICAgaWYgKHNlZWQpIHRoaXMuY2Iub25TZWxlY3RTZWVkKHNlZWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NyZWVuKHNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJyB8ICdnYW1lb3ZlcicpOiB2b2lkIHtcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzY3JlZW4gIT09ICd0aXRsZScpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNjcmVlbiAhPT0gJ3BsYXlpbmcnKTtcbiAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzY3JlZW4gIT09ICdwbGF5aW5nJyk7XG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc2NyZWVuICE9PSAnZ2FtZW92ZXInKTtcbiAgICBpZiAoc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuc2V0TWFya2V0T3BlbihmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldE1hcmtldE9wZW4ob3BlbjogYm9vbGVhbiwgc2ltPzogTGFrZVNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLm1hcmtldE9wZW4gPSBvcGVuO1xuICAgIHRoaXMubWFya2V0T3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhb3Blbik7XG4gICAgaWYgKG9wZW4gJiYgc2ltKSB7XG4gICAgICB0aGlzLnJlbmRlck1hcmtldChzaW0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ0F1ZGlvOiBPRkYnIDogJ0F1ZGlvOiBPTic7XG4gIH1cblxuICBwdWJsaWMgc2V0SW5zcGVjdG9yVGV4dCh0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmVsSW5zcGVjdG9yLnRleHRDb250ZW50ID0gdGV4dDtcbiAgfVxuXG4gIHB1YmxpYyBzaG93RXZlbnRQb3B1cChwb3B1cDogU2ltRXZlbnRQb3B1cCk6IHZvaWQge1xuICAgIHRoaXMuZXZlbnRCYW5uZXJUaXRsZS50ZXh0Q29udGVudCA9IHBvcHVwLnRpdGxlO1xuICAgIHRoaXMuZXZlbnRCYW5uZXJEZXNjLnRleHRDb250ZW50ID0gcG9wdXAuZGVzY3JpcHRpb247XG4gICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy5iYW5uZXJUaW1lb3V0ICE9PSBudWxsKSB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuYmFubmVyVGltZW91dCk7XG4gICAgdGhpcy5iYW5uZXJUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYmFubmVyVGltZW91dCA9IG51bGw7XG4gICAgfSwgNTIwMCk7XG4gIH1cblxuICBwdWJsaWMgc2hvd0dhbWVPdmVyKHNpbTogTGFrZVNpbXVsYXRpb24sIGJlc3RTY29yZTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgaXNWaWN0b3J5ID0gc2ltLnZpY3RvcnlUcmlnZ2VyZWQ7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLWNyZXN0JykhLnRleHRDb250ZW50ID0gaXNWaWN0b3J5XG4gICAgICA/ICdHcmFuZCBUbGF0b2FuaSBNaWxlc3RvbmUnXG4gICAgICA6ICdDaHJvbmljbGUgb2YgVGVub2NodGl0bGFuJztcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItdGl0bGUnKSEudGV4dENvbnRlbnQgPSBpc1ZpY3RvcnlcbiAgICAgID8gJ0xha2UgVGV4Y29jbyBCbG9vbXMhJ1xuICAgICAgOiAnVGVub2NodGl0bGFuIGluIENyaXNpcyc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLWRlc2MnKSEudGV4dENvbnRlbnQgPSBzaW0uZ2FtZU92ZXJSZWFzb247XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXNjb3JlJykhLnRleHRDb250ZW50ID0gU3RyaW5nKHNpbS5zY29yZSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWRheXMnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcoc2ltLmRheSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWJlc3QnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcoTWF0aC5tYXgoYmVzdFNjb3JlLCBzaW0uc2NvcmUpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvbnRpbnVlJykhLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1ZpY3RvcnkpO1xuICAgIHRoaXMuc2V0U2NyZWVuKCdnYW1lb3ZlcicpO1xuICB9XG5cbiAgcHVibGljIHN5bmNIdWQoc2ltOiBMYWtlU2ltdWxhdGlvbik6IHZvaWQge1xuICAgIHRoaXMuZWxDYWNhby50ZXh0Q29udGVudCA9IFN0cmluZyhzaW0uY2FjYW8pO1xuICAgIHRoaXMuZWxTY29yZS50ZXh0Q29udGVudCA9IFN0cmluZyhzaW0uc2NvcmUpO1xuICAgIHRoaXMuZWxTdGFiaWxpdHkudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHNpbS5zdGFiaWxpdHkpfSVgO1xuICAgIHRoaXMuZWxTdGFiaWxpdHkuY2xhc3NOYW1lID0gc2ltLnN0YWJpbGl0eSA8PSAzNSA/ICdzdGF0LXZhbCB3YXJuJyA6ICdzdGF0LXZhbCBqYWRlJztcblxuICAgIHRoaXMuZWxNYWl6ZS50ZXh0Q29udGVudCA9IFN0cmluZyhzaW0uY3JvcHMubWFpemUpO1xuICAgIHRoaXMuZWxNYXJpZ29sZC50ZXh0Q29udGVudCA9IFN0cmluZyhzaW0uY3JvcHMubWFyaWdvbGQpO1xuICAgIHRoaXMuZWxIZXJicy50ZXh0Q29udGVudCA9IFN0cmluZyhzaW0uY3JvcHMuaGVyYnMpO1xuXG4gICAgdGhpcy5lbERheS50ZXh0Q29udGVudCA9IGBEYXkgJHtzaW0uZGF5fWA7XG4gICAgdGhpcy5lbEV2ZW50VGFnLnRleHRDb250ZW50ID0gc2ltLmFjdGl2ZUV2ZW50LnNob3J0TGFiZWw7XG4gICAgdGhpcy5lbEV2ZW50VGFnLmNsYXNzTmFtZSA9XG4gICAgICBzaW0uYWN0aXZlRXZlbnQudG9uZSA9PT0gJ2Ryb3VnaHQnXG4gICAgICAgID8gJ2V2ZW50LXRhZyBkcm91Z2h0J1xuICAgICAgICA6IHNpbS5hY3RpdmVFdmVudC50b25lID09PSAnZmVzdGl2YWwnXG4gICAgICAgICAgPyAnZXZlbnQtdGFnIGZlc3RpdmFsJ1xuICAgICAgICAgIDogJ2V2ZW50LXRhZyc7XG5cbiAgICBjb25zdCBwY3QgPSBNYXRoLm1pbigxMDAsIE1hdGgucm91bmQoKHNpbS5kYXlUaW1lciAvIERBWV9EVVJBVElPTl9TRUMpICogMTAwKSk7XG4gICAgdGhpcy5lbERheVByb2dyZXNzLnN0eWxlLndpZHRoID0gYCR7cGN0fSVgO1xuXG4gICAgLy8gUHVsc2UgTWFya2V0IGJ1dHRvbiBpZiBwbGF5ZXIgaGFzIHN1cnBsdXMgY3JvcHMgb3Igcml2YWwgYWxlcnRcbiAgICBjb25zdCB0b3RhbFN1cnBsdXMgPSBzaW0uY3JvcHMubWFpemUgKyBzaW0uY3JvcHMubWFyaWdvbGQgKyBzaW0uY3JvcHMuaGVyYnMgKyBzaW0uY3JhZnRHb29kcztcbiAgICB0aGlzLmJ0bk1hcmtldC5jbGFzc0xpc3QudG9nZ2xlKCdwdWxzZScsIHRvdGFsU3VycGx1cyA+PSA0IHx8IHNpbS5nZXRSaXZhbENvdW50KCkgPiAwKTtcblxuICAgIC8vIEhvdGJhciBhY3RpdmUgc3RhdGVcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRvb2wtc2xvdCcpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGJ0bi5kYXRhc2V0LnRvb2wgPT09IHNpbS5zZWxlY3RlZFRvb2wpO1xuICAgIH0pO1xuXG4gICAgLy8gU2VlZCBiYXIgdmlzaWJpbGl0eSAmIGNvdW50c1xuICAgIHRoaXMuZWxTZWVkQmFyLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNpbS5zZWxlY3RlZFRvb2wgIT09ICdwbGFudCcpO1xuICAgIGNvbnN0IGNmZyA9IENST1BfQ09ORklHU1tzaW0uc2VsZWN0ZWRTZWVkXTtcbiAgICB0aGlzLmVsSG90YmFyU2VlZExhYmVsLnRleHRDb250ZW50ID0gYCR7Y2ZnLm5hbWV9ICgke3NpbS5zZWVkc1tzaW0uc2VsZWN0ZWRTZWVkXX0pYDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VlZC1jbnQtbWFpemUnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcoc2ltLnNlZWRzLm1haXplKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VlZC1jbnQtbWFyaWdvbGQnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcoc2ltLnNlZWRzLm1hcmlnb2xkKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2VlZC1jbnQtaGVyYnMnKSEudGV4dENvbnRlbnQgPSBTdHJpbmcoc2ltLnNlZWRzLmhlcmJzKTtcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnNlZWQtcGlsbCcpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGJ0bi5kYXRhc2V0LnNlZWQgPT09IHNpbS5zZWxlY3RlZFNlZWQpO1xuICAgIH0pO1xuXG4gICAgaWYgKHRoaXMubWFya2V0T3Blbikge1xuICAgICAgdGhpcy5yZW5kZXJNYXJrZXQoc2ltKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyTWFya2V0KHNpbTogTGFrZVNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLm1hcmtldENhY2FvLnRleHRDb250ZW50ID0gYCR7c2ltLmNhY2FvfSBDYWNhb2A7XG4gICAgdGhpcy5tYXJrZXRFdmVudE5vdGUudGV4dENvbnRlbnQgPSBgJHtzaW0uYWN0aXZlRXZlbnQudGl0bGV9OiAke3NpbS5hY3RpdmVFdmVudC5kZXNjcmlwdGlvbn1gO1xuICAgIHRoaXMubWFya2V0QWxsaWFuY2VCb251cy50ZXh0Q29udGVudCA9IGArJHtzaW0uZ2V0RGFpbHlBbGxpYW5jZUJvbnVzKCl9IENhY2FvL2RheWA7XG5cbiAgICAvLyBTZWxsIGxpc3RcbiAgICBjb25zdCBzZWxsSXRlbXM6IEFycmF5PHsga2V5OiBDcm9wVHlwZSB8ICdjcmFmdCc7IG5hbWU6IHN0cmluZzsgcXR5OiBudW1iZXIgfT4gPSBbXG4gICAgICB7IGtleTogJ21haXplJywgbmFtZTogJ01haXplJywgcXR5OiBzaW0uY3JvcHMubWFpemUgfSxcbiAgICAgIHsga2V5OiAnbWFyaWdvbGQnLCBuYW1lOiAnTWFyaWdvbGRzJywgcXR5OiBzaW0uY3JvcHMubWFyaWdvbGQgfSxcbiAgICAgIHsga2V5OiAnaGVyYnMnLCBuYW1lOiAnUmFyZSBIZXJicycsIHF0eTogc2ltLmNyb3BzLmhlcmJzIH0sXG4gICAgICB7IGtleTogJ2NyYWZ0JywgbmFtZTogJ0NyYWZ0IEdvb2RzJywgcXR5OiBzaW0uY3JhZnRHb29kcyB9LFxuICAgIF07XG5cbiAgICB0aGlzLm1hcmtldFNlbGxMaXN0LmlubmVySFRNTCA9IHNlbGxJdGVtc1xuICAgICAgLm1hcCgoaXRlbSkgPT4ge1xuICAgICAgICBjb25zdCBwcmljZSA9IHNpbS5nZXRTZWxsUHJpY2UoaXRlbS5rZXkpO1xuICAgICAgICByZXR1cm4gYFxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFkZS1yb3dcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFkZS1pbmZvXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJhZGUtbmFtZVwiPiR7aXRlbS5uYW1lfSAoJHtpdGVtLnF0eX0pPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyYWRlLXN1YlwiPk1hcmtldCByYXRlOiAke3ByaWNlfSBDYWNhbyBlYWNoPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJhZGUtYWN0aW9uc1wiPlxuICAgICAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwibWluaS1idG5cIiBkYXRhLXNlbGw9XCIke2l0ZW0ua2V5fVwiICR7aXRlbS5xdHkgPD0gMCA/ICdkaXNhYmxlZCcgOiAnJ30+U2VsbCAxICgrJHtwcmljZX0pPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLm1hcmtldFNlbGxMaXN0LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1zZWxsXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBrZXkgPSBidG4uZGF0YXNldC5zZWxsIGFzIENyb3BUeXBlIHwgJ2NyYWZ0JztcbiAgICAgICAgdGhpcy5jYi5vblNlbGwoa2V5KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gQnV5IHNlZWRzIGxpc3RcbiAgICBjb25zdCBzZWVkVHlwZXM6IENyb3BUeXBlW10gPSBbJ21haXplJywgJ21hcmlnb2xkJywgJ2hlcmJzJ107XG4gICAgdGhpcy5tYXJrZXRCdXlMaXN0LmlubmVySFRNTCA9IHNlZWRUeXBlc1xuICAgICAgLm1hcCgoY3JvcCkgPT4ge1xuICAgICAgICBjb25zdCBjZmcgPSBDUk9QX0NPTkZJR1NbY3JvcF07XG4gICAgICAgIGNvbnN0IHBhY2tDb3N0ID0gY2ZnLnNlZWRDb3N0ICogMztcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJhZGUtcm93XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJhZGUtaW5mb1wiPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInRyYWRlLW5hbWVcIj4ke2NmZy5uYW1lfSBTZWVkcyAoT3duZWQ6ICR7c2ltLnNlZWRzW2Nyb3BdfSk8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidHJhZGUtc3ViXCI+MyBzZWVkcyBmb3IgJHtwYWNrQ29zdH0gQ2FjYW88L3NwYW4+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFkZS1hY3Rpb25zXCI+XG4gICAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJtaW5pLWJ0blwiIGRhdGEtYnV5PVwiJHtjcm9wfVwiICR7c2ltLmNhY2FvIDwgcGFja0Nvc3QgPyAnZGlzYWJsZWQnIDogJyd9PkJ1eSAzICgtJHtwYWNrQ29zdH0pPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLm1hcmtldEJ1eUxpc3QucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWJ1eV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgY3JvcCA9IGJ0bi5kYXRhc2V0LmJ1eSBhcyBDcm9wVHlwZTtcbiAgICAgICAgdGhpcy5jYi5vbkJ1eVNlZWRzKGNyb3ApO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBBbHRlcGV0bCByZWxhdGlvbnNcbiAgICB0aGlzLmFsdGVwZXRsTGlzdC5pbm5lckhUTUwgPSBzaW0uYWx0ZXBldGxzXG4gICAgICAubWFwKCh0b3duKSA9PiB7XG4gICAgICAgIGNvbnN0IGJhckNvbG9yID1cbiAgICAgICAgICB0b3duLnN0YXR1cyA9PT0gJ2FsbGllZCcgPyAnIzQ4Yzk4MicgOiB0b3duLnN0YXR1cyA9PT0gJ3JpdmFsJyA/ICcjZmY2YjRhJyA6ICcjZjVjMjQyJztcbiAgICAgICAgY29uc3Qgc3RhdHVzTGFiZWwgPVxuICAgICAgICAgIHRvd24uc3RhdHVzID09PSAnYWxsaWVkJyA/ICdBbGxpZWQgKCsxNC9kYXkpJyA6IHRvd24uc3RhdHVzID09PSAncml2YWwnID8gJ1JpdmFsIENvYWxpdGlvbiEnIDogJ05ldXRyYWwnO1xuICAgICAgICBjb25zdCBjYW5HaWZ0ID0gc2ltLmNyb3BzLm1hcmlnb2xkID49IDEgfHwgc2ltLmNyb3BzLm1haXplID49IDI7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cImFsdGVwZXRsLWNhcmRcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJhbHRlcGV0bC10b3BcIj5cbiAgICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwidHJhZGUtbmFtZVwiPiR7dG93bi5uYW1lfTwvZGl2PlxuICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0cmFkZS1zdWJcIj4ke3Rvd24uc3BlY2lhbHR5fSBcdTIwMjIgUmVsYXRpb24gJHt0b3duLnJlbGF0aW9ufS8xMDA8L2Rpdj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiYmFkZ2UgJHt0b3duLnN0YXR1c31cIj4ke3N0YXR1c0xhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJlbC1iYXJcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInJlbC1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3Rvd24ucmVsYXRpb259JTsgYmFja2dyb3VuZDoke2JhckNvbG9yfTtcIj48L2Rpdj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN0YW5jZS1yb3dcIj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1pbmktYnRuICR7dG93bi5zdGFuY2UgPT09ICdmYWlyJyA/ICdhY3RpdmUnIDogJyd9XCIgZGF0YS10b3duPVwiJHt0b3duLmlkfVwiIGRhdGEtc3RhbmNlPVwiZmFpclwiPkZhaXIgUGFjdCAoK1JlbCk8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1pbmktYnRuICR7dG93bi5zdGFuY2UgPT09ICdiYWxhbmNlZCcgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtdG93bj1cIiR7dG93bi5pZH1cIiBkYXRhLXN0YW5jZT1cImJhbGFuY2VkXCI+QmFsYW5jZWQ8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1pbmktYnRuIGRhbmdlciAke3Rvd24uc3RhbmNlID09PSAnaGVhdnknID8gJ2FjdGl2ZScgOiAnJ31cIiBkYXRhLXRvd249XCIke3Rvd24uaWR9XCIgZGF0YS1zdGFuY2U9XCJoZWF2eVwiPkhlYXZ5IFRheCAoLVJlbCk8L2J1dHRvbj5cbiAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cIm1pbmktYnRuXCIgZGF0YS1naWZ0PVwiJHt0b3duLmlkfVwiICR7IWNhbkdpZnQgPyAnZGlzYWJsZWQnIDogJyd9PkdpZnQgKCsxOCBSZWwpPC9idXR0b24+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLmFsdGVwZXRsTGlzdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtc3RhbmNlXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB0b3duSWQgPSBidG4uZGF0YXNldC50b3duITtcbiAgICAgICAgY29uc3Qgc3RhbmNlID0gYnRuLmRhdGFzZXQuc3RhbmNlIGFzIFRyaWJ1dGVTdGFuY2U7XG4gICAgICAgIHRoaXMuY2Iub25TZXRTdGFuY2UodG93bklkLCBzdGFuY2UpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmFsdGVwZXRsTGlzdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtZ2lmdF0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5jYi5vbkdpZnRUb3duKGJ0bi5kYXRhc2V0LmdpZnQhKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgQ1JPUF9DT05GSUdTLFxuICBDcm9wVHlwZSxcbiAgU2F2ZURhdGEsXG4gIFNjcmVlblN0YXRlLFxuICBUaWxlRGF0YSxcbiAgVG9vbFR5cGUsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7XG4gIEdSSURfQ09MUyxcbiAgR1JJRF9ST1dTLFxuICBJTlRFUkFDVF9SQU5HRV9QWCxcbiAgTGFrZVNpbXVsYXRpb24sXG4gIFRJTEVfU0laRSxcbiAgV09STERfSEVJR0hULFxuICBXT1JMRF9XSURUSCxcbn0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuLi9hdWRpbyc7XG5pbXBvcnQgeyBDb2RleFVJIH0gZnJvbSAnLi4vdWknO1xuXG5pbnRlcmZhY2UgVGlsZVZpc3VhbCB7XG4gIGJhc2U/OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGNyb3A/OiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBiYWRnZT86IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGxhc3RLaW5kOiBzdHJpbmc7XG4gIGxhc3RDcm9wS2V5OiBzdHJpbmc7XG59XG5cbmludGVyZmFjZSBSaXBwbGVQYXJ0aWNsZSB7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwdWJsaWMgc2ltITogTGFrZVNpbXVsYXRpb247XG4gIHB1YmxpYyBhdWRpbyE6IEdhbWVBdWRpbztcbiAgcHVibGljIHVpITogQ29kZXhVSTtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwdWJsaWMgYmVzdFNjb3JlID0gMDtcbiAgcHVibGljIG9uU2F2ZU5lZWRlZD86IChzY29yZTogbnVtYmVyLCBkYXlzOiBudW1iZXIpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSB3YXRlclRpbGVTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZTtcbiAgcHJpdmF0ZSB3YXRlck92ZXJsYXlHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY3Vyc29yR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHRlbXBsZVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB0aWxlVmlzdWFsczogVGlsZVZpc3VhbFtdW10gPSBbXTtcblxuICBwcml2YXRlIHBsYXllclNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHVibGljIHBsYXllclggPSAxMC41ICogVElMRV9TSVpFO1xuICBwdWJsaWMgcGxheWVyWSA9IDEwLjUgKiBUSUxFX1NJWkU7XG4gIHByaXZhdGUgcGxheWVyVnggPSAwO1xuICBwcml2YXRlIHBsYXllclZ5ID0gMDtcbiAgcHJpdmF0ZSBwbGF5ZXJBbmdsZSA9IDA7XG4gIHByaXZhdGUgbmF2VGFyZ2V0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSByaXBwbGVUaW1lciA9IDA7XG4gIHByaXZhdGUgcmlwcGxlczogUmlwcGxlUGFydGljbGVbXSA9IFtdO1xuXG4gIHByaXZhdGUgaG92ZXJHeCA9IC0xO1xuICBwcml2YXRlIGhvdmVyR3kgPSAtMTtcbiAgcHJpdmF0ZSBrZXlzIToge1xuICAgIHc6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgYTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgdXA6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZG93bjogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBsZWZ0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHJpZ2h0OiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNwYWNlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGU6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgbTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBvbmU6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgdHdvOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHRocmVlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGZvdXI6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZml2ZTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgfTtcblxuICBwcml2YXRlIGFuaW1UaW1lID0gMDtcbiAgcHJpdmF0ZSBodWRTeW5jVGltZXIgPSAwO1xuICBwcml2YXRlIHdhdGVyUmVkcmF3TmVlZGVkID0gdHJ1ZTtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdHYW1lU2NlbmUnKTtcbiAgfVxuXG4gIHB1YmxpYyBjb25maWd1cmUoYXVkaW86IEdhbWVBdWRpbywgdWk6IENvZGV4VUksIHNhdmVEYXRhOiBTYXZlRGF0YSwgb25TYXZlTmVlZGVkOiAoc2NvcmU6IG51bWJlciwgZGF5czogbnVtYmVyKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMudWkgPSB1aTtcbiAgICB0aGlzLmJlc3RTY29yZSA9IHNhdmVEYXRhLmJlc3RTY29yZSB8fCAwO1xuICAgIHRoaXMub25TYXZlTmVlZGVkID0gb25TYXZlTmVlZGVkO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2xha2Vfd2F0ZXInLCAnYXNzZXRzL2JhY2tncm91bmRzL2xha2Vfd2F0ZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYW5vZV9lbmdpbmVlcicsICdhc3NldHMvc3ByaXRlcy9jYW5vZV9lbmdpbmVlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RlbXBsZV9pc2xhbmQnLCAnYXNzZXRzL3Nwcml0ZXMvdGVtcGxlX2lzbGFuZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NoaW5hbXBhX3Bsb3QnLCAnYXNzZXRzL3Nwcml0ZXMvY2hpbmFtcGFfcGxvdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NwcmluZ19mb3VudGFpbicsICdhc3NldHMvc3ByaXRlcy9zcHJpbmdfZm91bnRhaW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdjcm9wc19zaGVldCcsICdhc3NldHMvc3ByaXRlcy9jcm9wc19zaGVldF80eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2Rpa2Vfc2x1aWNlX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL2Rpa2Vfc2x1aWNlX3NoZWV0XzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gbmV3IExha2VTaW11bGF0aW9uKCk7XG4gICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuICAgIHRoaXMuaHVkU3luY1RpbWVyID0gMDtcbiAgICB0aGlzLndhdGVyUmVkcmF3TmVlZGVkID0gdHJ1ZTtcbiAgICB0aGlzLnJpcHBsZXMgPSBbXTtcbiAgICB0aGlzLm5hdlRhcmdldCA9IG51bGw7XG4gICAgdGhpcy5ob3Zlckd4ID0gLTE7XG4gICAgdGhpcy5ob3Zlckd5ID0gLTE7XG4gICAgdGhpcy5yZXNldFBsYXllclBvc2l0aW9uKCk7XG5cbiAgICAvLyBXYXRlciBUaWxlU3ByaXRlIGJhY2tncm91bmRcbiAgICB0aGlzLndhdGVyVGlsZVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZShXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIsIFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQsICdsYWtlX3dhdGVyJylcbiAgICAgIC5zZXREZXB0aCgwKTtcblxuICAgIC8vIFBlci10aWxlIHdhdGVyIHNhbGluaXR5ICYgY2FuYWwgdmlzdWFsIG92ZXJsYXlcbiAgICB0aGlzLndhdGVyT3ZlcmxheUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMSk7XG5cbiAgICAvLyBUZW5vY2h0aXRsYW4gVGVtcGxvIE1heW9yIGNlbnRlcmVkIG9uIGd4IDkuLjExLCBneSA2Li44XG4gICAgY29uc3QgdGVtcGxlQ2VudGVyWCA9IDEwLjUgKiBUSUxFX1NJWkU7XG4gICAgY29uc3QgdGVtcGxlQ2VudGVyWSA9IDcuNSAqIFRJTEVfU0laRTtcbiAgICB0aGlzLnRlbXBsZVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UodGVtcGxlQ2VudGVyWCwgdGVtcGxlQ2VudGVyWSwgJ3RlbXBsZV9pc2xhbmQnKVxuICAgICAgLnNldERpc3BsYXlTaXplKDMgKiBUSUxFX1NJWkUgKiAoNTEyIC8gMzg0KSwgMyAqIFRJTEVfU0laRSAqICg1MTIgLyAzODQpKVxuICAgICAgLnNldERlcHRoKDQpO1xuXG4gICAgLy8gQnVpbGQgdGlsZSB2aXN1YWwgcG9vbFxuICAgIHRoaXMudGlsZVZpc3VhbHMgPSBbXTtcbiAgICBmb3IgKGxldCBneSA9IDA7IGd5IDwgR1JJRF9ST1dTOyBneSsrKSB7XG4gICAgICBjb25zdCByb3c6IFRpbGVWaXN1YWxbXSA9IFtdO1xuICAgICAgZm9yIChsZXQgZ3ggPSAwOyBneCA8IEdSSURfQ09MUzsgZ3grKykge1xuICAgICAgICByb3cucHVzaCh7IGxhc3RLaW5kOiAnJywgbGFzdENyb3BLZXk6ICcnIH0pO1xuICAgICAgfVxuICAgICAgdGhpcy50aWxlVmlzdWFscy5wdXNoKHJvdyk7XG4gICAgfVxuXG4gICAgLy8gQ3Vyc29yIGhpZ2hsaWdodCBncmFwaGljc1xuICAgIHRoaXMuY3Vyc29yR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxOCk7XG5cbiAgICAvLyBQbGF5ZXIgY2Fub2Ugc3ByaXRlXG4gICAgdGhpcy5wbGF5ZXJTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZLCAnY2Fub2VfZW5naW5lZXInKVxuICAgICAgLnNldFNjYWxlKDAuMjcpXG4gICAgICAuc2V0RGVwdGgoMjApO1xuXG4gICAgLy8gQ2FtZXJhIHNldHVwXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Qm91bmRzKDAsIDAsIFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQpO1xuICAgIHRoaXMuaGFuZGxlUmVzaXplKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5jZW50ZXJPbih0ZW1wbGVDZW50ZXJYLCB0ZW1wbGVDZW50ZXJZICsgMzIpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmhhbmRsZVJlc2l6ZShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5zZXR1cElucHV0KCk7XG4gICAgdGhpcy5zeW5jV29ybGRWaXN1YWxzKCk7XG4gICAgdGhpcy5kcmF3V2F0ZXJPdmVybGF5KCk7XG5cbiAgICB0aGlzLnVpLnNldFNjcmVlbigndGl0bGUnKTtcbiAgICB0aGlzLnVpLnNldE11dGVkKHRoaXMuYXVkaW8uaXNNdXRlZCgpKTtcbiAgICB0aGlzLnVpLnN5bmNIdWQodGhpcy5zaW0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNldFBsYXllclBvc2l0aW9uKCk6IHZvaWQge1xuICAgIHRoaXMucGxheWVyWCA9IDkuNSAqIFRJTEVfU0laRTtcbiAgICB0aGlzLnBsYXllclkgPSAxMC41ICogVElMRV9TSVpFO1xuICAgIHRoaXMucGxheWVyVnggPSAwO1xuICAgIHRoaXMucGxheWVyVnkgPSAwO1xuICAgIHRoaXMucGxheWVyQW5nbGUgPSAwO1xuICAgIHRoaXMubmF2VGFyZ2V0ID0gbnVsbDtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUmVzaXplKHdpZHRoOiBudW1iZXIsIGhlaWdodDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjYW0uc2V0Vmlld3BvcnQoMCwgMCwgd2lkdGgsIGhlaWdodCk7XG4gICAgLy8gS2VlcCBhIGdlbmVyb3VzIHZpZXcgb2YgVGVub2NodGl0bGFuIGNhbmFscyBvbiBib3RoIGRlc2t0b3AgYW5kIHBob25lXG4gICAgY29uc3QgbWluRGltID0gTWF0aC5taW4od2lkdGgsIGhlaWdodCk7XG4gICAgY29uc3Qgem9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKG1pbkRpbSAvIDY0MCwgMC43MiwgMS4xNSk7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gIH1cblxuICBwcml2YXRlIHNldHVwSW5wdXQoKTogdm9pZCB7XG4gICAgY29uc3Qga2IgPSB0aGlzLmlucHV0LmtleWJvYXJkO1xuICAgIGlmIChrYikge1xuICAgICAgdGhpcy5rZXlzID0ge1xuICAgICAgICB3OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlcpLFxuICAgICAgICBhOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkEpLFxuICAgICAgICBzOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMpLFxuICAgICAgICBkOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkQpLFxuICAgICAgICB1cDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5VUCksXG4gICAgICAgIGRvd246IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRE9XTiksXG4gICAgICAgIGxlZnQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuTEVGVCksXG4gICAgICAgIHJpZ2h0OiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlJJR0hUKSxcbiAgICAgICAgc3BhY2U6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU1BBQ0UpLFxuICAgICAgICBlOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkUpLFxuICAgICAgICBtOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLk0pLFxuICAgICAgICBvbmU6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuT05FKSxcbiAgICAgICAgdHdvOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlRXTyksXG4gICAgICAgIHRocmVlOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlRIUkVFKSxcbiAgICAgICAgZm91cjoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5GT1VSKSxcbiAgICAgICAgZml2ZToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5GSVZFKSxcbiAgICAgIH07XG5cbiAgICAgIGtiLm9uKCdrZXlkb3duLU9ORScsICgpID0+IHRoaXMuc2VsZWN0VG9vbCgnaGFydmVzdCcpKTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLVRXTycsICgpID0+IHRoaXMuc2VsZWN0VG9vbCgnY2hpbmFtcGEnKSk7XG4gICAgICBrYi5vbigna2V5ZG93bi1USFJFRScsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnNlbGVjdGVkVG9vbCA9PT0gJ3BsYW50Jykge1xuICAgICAgICAgIGNvbnN0IG9yZGVyOiBDcm9wVHlwZVtdID0gWydtYWl6ZScsICdtYXJpZ29sZCcsICdoZXJicyddO1xuICAgICAgICAgIGNvbnN0IG5leHQgPSBvcmRlclsob3JkZXIuaW5kZXhPZih0aGlzLnNpbS5zZWxlY3RlZFNlZWQpICsgMSkgJSBvcmRlci5sZW5ndGhdO1xuICAgICAgICAgIHRoaXMuc2VsZWN0U2VlZChuZXh0KTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnNlbGVjdFRvb2woJ3BsYW50Jyk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAga2Iub24oJ2tleWRvd24tRk9VUicsICgpID0+IHRoaXMuc2VsZWN0VG9vbCgnZGlrZScpKTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLUZJVkUnLCAoKSA9PiB0aGlzLnNlbGVjdFRvb2woJ3NsdWljZScpKTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLU0nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLnRvZ2dsZU1hcmtldCgpO1xuICAgICAgfSk7XG4gICAgICBrYi5vbigna2V5ZG93bi1FU0MnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnVpLm1hcmtldE9wZW4pIHRoaXMudG9nZ2xlTWFya2V0KGZhbHNlKTtcbiAgICAgIH0pO1xuICAgICAga2Iub24oJ2tleWRvd24tU1BBQ0UnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLnVpLm1hcmtldE9wZW4pIHtcbiAgICAgICAgICB0aGlzLmludGVyYWN0SW5Gcm9udCgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLUUnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLnVpLm1hcmtldE9wZW4pIHtcbiAgICAgICAgICB0aGlzLmludGVyYWN0SW5Gcm9udCgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy51aS5tYXJrZXRPcGVuKSByZXR1cm47XG4gICAgICBjb25zdCB3b3JsZFB0ID0gdGhpcy5jYW1lcmFzLm1haW4uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBjb25zdCBneCA9IE1hdGguZmxvb3Iod29ybGRQdC54IC8gVElMRV9TSVpFKTtcbiAgICAgIGNvbnN0IGd5ID0gTWF0aC5mbG9vcih3b3JsZFB0LnkgLyBUSUxFX1NJWkUpO1xuICAgICAgaWYgKGd4ICE9PSB0aGlzLmhvdmVyR3ggfHwgZ3kgIT09IHRoaXMuaG92ZXJHeSkge1xuICAgICAgICB0aGlzLmhvdmVyR3ggPSBneDtcbiAgICAgICAgdGhpcy5ob3Zlckd5ID0gZ3k7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLnNpbS5nZXRUaWxlKGd4LCBneSk7XG4gICAgICAgIGlmICh0KSB0aGlzLnVpLnNldEluc3BlY3RvclRleHQodGhpcy5zaW0uZGVzY3JpYmVUaWxlKHQpKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnVpLm1hcmtldE9wZW4pIHJldHVybjtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcblxuICAgICAgY29uc3Qgd29ybGRQdCA9IHRoaXMuY2FtZXJhcy5tYWluLmdldFdvcmxkUG9pbnQocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgY29uc3QgZ3ggPSBNYXRoLmZsb29yKHdvcmxkUHQueCAvIFRJTEVfU0laRSk7XG4gICAgICBjb25zdCBneSA9IE1hdGguZmxvb3Iod29ybGRQdC55IC8gVElMRV9TSVpFKTtcbiAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5nZXRUaWxlKGd4LCBneSk7XG4gICAgICBpZiAoIXRpbGUpIHJldHVybjtcblxuICAgICAgdGhpcy5ob3Zlckd4ID0gZ3g7XG4gICAgICB0aGlzLmhvdmVyR3kgPSBneTtcbiAgICAgIGNvbnN0IHRpbGVDZW50ZXJYID0gKGd4ICsgMC41KSAqIFRJTEVfU0laRTtcbiAgICAgIGNvbnN0IHRpbGVDZW50ZXJZID0gKGd5ICsgMC41KSAqIFRJTEVfU0laRTtcbiAgICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZLCB0aWxlQ2VudGVyWCwgdGlsZUNlbnRlclkpO1xuXG4gICAgICAvLyBJZiB0aWxlIGlzIHdpdGhpbiByZWFjaCBhbmQgYWN0aW9uYWJsZSB3aXRoIGN1cnJlbnQgdG9vbCwgYWN0IG9uIGl0XG4gICAgICBjb25zdCBpc0FjdGlvbmFibGVIZXJlID1cbiAgICAgICAgZGlzdCA8PSBJTlRFUkFDVF9SQU5HRV9QWCAmJlxuICAgICAgICAodGhpcy5zaW0uc2VsZWN0ZWRUb29sICE9PSAnaGFydmVzdCcgfHxcbiAgICAgICAgICB0aWxlLmtpbmQgPT09ICdjaGluYW1wYScgfHxcbiAgICAgICAgICB0aWxlLmtpbmQgPT09ICdzbHVpY2Vfb3BlbicgfHxcbiAgICAgICAgICB0aWxlLmtpbmQgPT09ICdzbHVpY2VfY2xvc2VkJyk7XG5cbiAgICAgIGlmIChpc0FjdGlvbmFibGVIZXJlKSB7XG4gICAgICAgIHRoaXMucGVyZm9ybVRvb2xBdChneCwgZ3kpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnNpbS5pc05hdmlnYWJsZShneCwgZ3kpKSB7XG4gICAgICAgIC8vIFBvbGUgY2Fub2UgdG93YXJkIGNsaWNrZWQgY2FuYWwgdGlsZVxuICAgICAgICB0aGlzLm5hdlRhcmdldCA9IHsgeDogdGlsZUNlbnRlclgsIHk6IHRpbGVDZW50ZXJZIH07XG4gICAgICAgIHRoaXMudWkuc2V0SW5zcGVjdG9yVGV4dCh0aGlzLnNpbS5kZXNjcmliZVRpbGUodGlsZSkpO1xuICAgICAgICB0aGlzLnNwYXduUmlwcGxlKHRpbGVDZW50ZXJYLCB0aWxlQ2VudGVyWSwgMHgzNGQxY2YpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gVG9vIGZhciBmcm9tIG5vbi1uYXZpZ2FibGUgdGlsZTogbW92ZSB0b3dhcmQgaXQgYW5kIGluZm9ybSBwbGF5ZXJcbiAgICAgICAgdGhpcy5uYXZUYXJnZXQgPSB7IHg6IHRpbGVDZW50ZXJYLCB5OiB0aWxlQ2VudGVyWSB9O1xuICAgICAgICB0aGlzLnVpLnNldEluc3BlY3RvclRleHQoYFBvbGluZyBjbG9zZXIgdG8gaW50ZXJhY3QgXHUyMDE0ICR7dGhpcy5zaW0uZGVzY3JpYmVUaWxlKHRpbGUpfWApO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudWkuc2V0U2NyZWVuKCdwbGF5aW5nJyk7XG4gICAgdGhpcy51aS5zeW5jSHVkKHRoaXMuc2ltKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zdGFydEZvbGxvdyh0aGlzLnBsYXllclNwcml0ZSwgdHJ1ZSwgMC4xLCAwLjEpO1xuICAgIHRoaXMudWkuc2V0SW5zcGVjdG9yVGV4dChcbiAgICAgICdQb2xlIHlvdXIgY2Fub2Ugd2l0aCBXQVNEL0Fycm93cyBvciBjbGljayB3YXRlci4gSGFydmVzdCB0aGUgcmlwZSBnb2xkZW4gTWFpemUgKEtleSAxKSBub3J0aHdlc3Qgb2YgdGhlIHRlbXBsZSEnXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyByZXN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHRoaXMuc2ltLnJlc2V0KCk7XG4gICAgdGhpcy5yZXNldFBsYXllclBvc2l0aW9uKCk7XG4gICAgdGhpcy5wbGF5ZXJTcHJpdGUuc2V0UG9zaXRpb24odGhpcy5wbGF5ZXJYLCB0aGlzLnBsYXllclkpLnNldFJvdGF0aW9uKDApO1xuICAgIHRoaXMud2F0ZXJSZWRyYXdOZWVkZWQgPSB0cnVlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudWkuc2V0U2NyZWVuKCdwbGF5aW5nJyk7XG4gICAgdGhpcy5zeW5jV29ybGRWaXN1YWxzKCk7XG4gICAgdGhpcy5kcmF3V2F0ZXJPdmVybGF5KCk7XG4gICAgdGhpcy51aS5zeW5jSHVkKHRoaXMuc2ltKTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zdGFydEZvbGxvdyh0aGlzLnBsYXllclNwcml0ZSwgdHJ1ZSwgMC4xLCAwLjEpO1xuICB9XG5cbiAgcHVibGljIGNvbnRpbnVlRW5kbGVzcygpOiB2b2lkIHtcbiAgICB0aGlzLnNpbS5lbmRsZXNzTW9kZSA9IHRydWU7XG4gICAgdGhpcy5zaW0uZ2FtZU92ZXIgPSBmYWxzZTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnVpLnNldFNjcmVlbigncGxheWluZycpO1xuICAgIHRoaXMudWkuc3luY0h1ZCh0aGlzLnNpbSk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0VG9vbCh0b29sOiBUb29sVHlwZSk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zaW0uc2VsZWN0ZWRUb29sID0gdG9vbDtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJyk7XG4gICAgdGhpcy51aS5zeW5jSHVkKHRoaXMuc2ltKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RTZWVkKHNlZWQ6IENyb3BUeXBlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPSAncGxhbnQnO1xuICAgIHRoaXMuc2ltLnNlbGVjdGVkU2VlZCA9IHNlZWQ7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHRoaXMudWkuc3luY0h1ZCh0aGlzLnNpbSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTWFya2V0KGZvcmNlPzogYm9vbGVhbik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgbmV4dCA9IGZvcmNlICE9PSB1bmRlZmluZWQgPyBmb3JjZSA6ICF0aGlzLnVpLm1hcmtldE9wZW47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgIHRoaXMudWkuc2V0TWFya2V0T3BlbihuZXh0LCB0aGlzLnNpbSk7XG4gIH1cblxuICBwcml2YXRlIGludGVyYWN0SW5Gcm9udCgpOiB2b2lkIHtcbiAgICAvLyBQcmVmZXIgaG92ZXJlZCB0aWxlIGlmIGluIHJhbmdlOyBvdGhlcndpc2UgdGlsZSBkaXJlY3RseSBpbiBmcm9udCBvZiBjYW5vZVxuICAgIGlmICh0aGlzLmhvdmVyR3ggPj0gMCAmJiB0aGlzLmhvdmVyR3kgPj0gMCkge1xuICAgICAgY29uc3QgY3ggPSAodGhpcy5ob3Zlckd4ICsgMC41KSAqIFRJTEVfU0laRTtcbiAgICAgIGNvbnN0IGN5ID0gKHRoaXMuaG92ZXJHeSArIDAuNSkgKiBUSUxFX1NJWkU7XG4gICAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnBsYXllclgsIHRoaXMucGxheWVyWSwgY3gsIGN5KSA8PSBJTlRFUkFDVF9SQU5HRV9QWCkge1xuICAgICAgICB0aGlzLnBlcmZvcm1Ub29sQXQodGhpcy5ob3Zlckd4LCB0aGlzLmhvdmVyR3kpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGxvb2tYID0gdGhpcy5wbGF5ZXJYICsgTWF0aC5zaW4odGhpcy5wbGF5ZXJBbmdsZSkgKiBUSUxFX1NJWkUgKiAwLjk7XG4gICAgY29uc3QgbG9va1kgPSB0aGlzLnBsYXllclkgLSBNYXRoLmNvcyh0aGlzLnBsYXllckFuZ2xlKSAqIFRJTEVfU0laRSAqIDAuOTtcbiAgICBjb25zdCBneCA9IE1hdGguZmxvb3IobG9va1ggLyBUSUxFX1NJWkUpO1xuICAgIGNvbnN0IGd5ID0gTWF0aC5mbG9vcihsb29rWSAvIFRJTEVfU0laRSk7XG4gICAgdGhpcy5wZXJmb3JtVG9vbEF0KGd4LCBneSk7XG4gIH1cblxuICBwcml2YXRlIHBlcmZvcm1Ub29sQXQoZ3g6IG51bWJlciwgZ3k6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIFByZXZlbnQgYnVpbGRpbmcgYSBzb2xpZCBzdHJ1Y3R1cmUgZGlyZWN0bHkgb24gdG9wIG9mIHRoZSBwbGF5ZXIncyBjdXJyZW50IHRpbGVcbiAgICBjb25zdCBwZ3ggPSBNYXRoLmZsb29yKHRoaXMucGxheWVyWCAvIFRJTEVfU0laRSk7XG4gICAgY29uc3QgcGd5ID0gTWF0aC5mbG9vcih0aGlzLnBsYXllclkgLyBUSUxFX1NJWkUpO1xuICAgIGlmIChcbiAgICAgIGd4ID09PSBwZ3ggJiZcbiAgICAgIGd5ID09PSBwZ3kgJiZcbiAgICAgICh0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPT09ICdjaGluYW1wYScgfHwgdGhpcy5zaW0uc2VsZWN0ZWRUb29sID09PSAnZGlrZScpXG4gICAgKSB7XG4gICAgICB0aGlzLnVpLnNldEluc3BlY3RvclRleHQoJ01vdmUgeW91ciBjYW5vZSB0byBhbiBhZGphY2VudCB0aWxlIGJlZm9yZSBidWlsZGluZyBoZXJlLicpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdlcnJvcicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLnVzZVRvb2xPblRpbGUoZ3gsIGd5KTtcbiAgICBpZiAocmVzLnNmeCkgdGhpcy5hdWRpby5wbGF5U2Z4KHJlcy5zZngpO1xuICAgIHRoaXMudWkuc2V0SW5zcGVjdG9yVGV4dChyZXMubWVzc2FnZSk7XG5cbiAgICBpZiAocmVzLm9rKSB7XG4gICAgICB0aGlzLndhdGVyUmVkcmF3TmVlZGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3luY1dvcmxkVmlzdWFscygpO1xuICAgICAgdGhpcy5kcmF3V2F0ZXJPdmVybGF5KCk7XG4gICAgICB0aGlzLnVpLnN5bmNIdWQodGhpcy5zaW0pO1xuICAgICAgaWYgKHJlcy5mbG9hdGluZ1RleHQpIHtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgICAgICAoZ3ggKyAwLjUpICogVElMRV9TSVpFLFxuICAgICAgICAgIChneSArIDAuMzUpICogVElMRV9TSVpFLFxuICAgICAgICAgIHJlcy5mbG9hdGluZ1RleHQsXG4gICAgICAgICAgcmVzLmZsb2F0aW5nQ29sb3IgfHwgJyNmNWMyNDInXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zaW0uc2NvcmUgPiB0aGlzLmJlc3RTY29yZSkge1xuICAgICAgICB0aGlzLmJlc3RTY29yZSA9IHRoaXMuc2ltLnNjb3JlO1xuICAgICAgICB0aGlzLm9uU2F2ZU5lZWRlZD8uKHRoaXMuYmVzdFNjb3JlLCB0aGlzLnNpbS5kYXkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvciA9ICcjZjVjMjQyJyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdDb2RleFVJLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMWExNDEwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDMwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gMzQsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA5NTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blJpcHBsZSh4OiBudW1iZXIsIHk6IG51bWJlciwgY29sb3IgPSAweGJlZjlmZik6IHZvaWQge1xuICAgIGNvbnN0IGNpcmNsZSA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCA2LCBjb2xvciwgMCkuc2V0U3Ryb2tlU3R5bGUoMiwgY29sb3IsIDAuNjUpLnNldERlcHRoKDMpO1xuICAgIHRoaXMucmlwcGxlcy5wdXNoKHsgZ2Z4OiBjaXJjbGUsIGxpZmU6IDAsIG1heExpZmU6IDAuNjUgfSk7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHRTZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnVpLm1hcmtldE9wZW4pIHJldHVybjtcblxuICAgIHRoaXMuc2ltLnN0ZXAoZHRTZWNvbmRzKTtcblxuICAgIC8vIFBvcCBhbnkgZXZlbnQgYmFubmVyc1xuICAgIHdoaWxlICh0aGlzLnNpbS5wZW5kaW5nUG9wdXBzLmxlbmd0aCA+IDApIHtcbiAgICAgIGNvbnN0IHBvcHVwID0gdGhpcy5zaW0ucGVuZGluZ1BvcHVwcy5zaGlmdCgpITtcbiAgICAgIHRoaXMudWkuc2hvd0V2ZW50UG9wdXAocG9wdXApO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdldmVudCcpO1xuICAgICAgdGhpcy53YXRlclJlZHJhd05lZWRlZCA9IHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2ltLmdhbWVPdmVyKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICBpZiAodGhpcy5zaW0uc2NvcmUgPiB0aGlzLmJlc3RTY29yZSkge1xuICAgICAgICB0aGlzLmJlc3RTY29yZSA9IHRoaXMuc2ltLnNjb3JlO1xuICAgICAgfVxuICAgICAgdGhpcy5vblNhdmVOZWVkZWQ/Lih0aGlzLmJlc3RTY29yZSwgdGhpcy5zaW0uZGF5KTtcbiAgICAgIHRoaXMudWkuc2hvd0dhbWVPdmVyKHRoaXMuc2ltLCB0aGlzLmJlc3RTY29yZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMud2F0ZXJSZWRyYXdOZWVkZWQpIHtcbiAgICAgIHRoaXMuZHJhd1dhdGVyT3ZlcmxheSgpO1xuICAgICAgdGhpcy53YXRlclJlZHJhd05lZWRlZCA9IGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLnN5bmNXb3JsZFZpc3VhbHMoKTtcbiAgICB0aGlzLnVpLnN5bmNIdWQodGhpcy5zaW0pO1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIC8vIEdlbnRsZSBzY3JvbGxpbmcgbGFrZSB3YXRlciBhbmltYXRpb25cbiAgICB0aGlzLndhdGVyVGlsZVNwcml0ZS50aWxlUG9zaXRpb25YICs9IGR0ICogMTE7XG4gICAgdGhpcy53YXRlclRpbGVTcHJpdGUudGlsZVBvc2l0aW9uWSArPSBkdCAqIDY7XG5cbiAgICAvLyBVcGRhdGUgd2F0ZXIgcmlwcGxlc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnJpcHBsZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLnJpcHBsZXNbaV07XG4gICAgICByLmxpZmUgKz0gZHQ7XG4gICAgICBjb25zdCB0ID0gci5saWZlIC8gci5tYXhMaWZlO1xuICAgICAgaWYgKHQgPj0gMSkge1xuICAgICAgICByLmdmeC5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucmlwcGxlcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICByLmdmeC5zZXRTY2FsZSgxICsgdCAqIDIuOCk7XG4gICAgICAgIHIuZ2Z4LnNldEFscGhhKCgxIC0gdCkgKiAwLjY1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIC8vIEdlbnRsZSBsaXZpbmcgc2hvd2Nhc2Ugb3JiaXQgb3ZlciBUZW5vY2h0aXRsYW5cbiAgICAgIGNvbnN0IGN4ID0gMTAuNSAqIFRJTEVfU0laRSArIE1hdGguY29zKHRoaXMuYW5pbVRpbWUgKiAwLjM1KSAqIDQ4O1xuICAgICAgY29uc3QgY3kgPSA4LjIgKiBUSUxFX1NJWkUgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogMC4yOCkgKiAzMjtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLmNlbnRlck9uKGN4LCBjeSk7XG4gICAgICB0aGlzLnBsYXllclNwcml0ZS5zZXRQb3NpdGlvbihcbiAgICAgICAgdGhpcy5wbGF5ZXJYICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDEuMSkgKiA1LFxuICAgICAgICB0aGlzLnBsYXllclkgKyBNYXRoLmNvcyh0aGlzLmFuaW1UaW1lICogMC45KSAqIDNcbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGlmICghdGhpcy51aS5tYXJrZXRPcGVuKSB7XG4gICAgICB0aGlzLnVwZGF0ZVBsYXllck1vdmVtZW50KGR0KTtcbiAgICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuXG4gICAgICB3aGlsZSAodGhpcy5zaW0ucGVuZGluZ1BvcHVwcy5sZW5ndGggPiAwKSB7XG4gICAgICAgIGNvbnN0IHBvcHVwID0gdGhpcy5zaW0ucGVuZGluZ1BvcHVwcy5zaGlmdCgpITtcbiAgICAgICAgdGhpcy51aS5zaG93RXZlbnRQb3B1cChwb3B1cCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZXZlbnQnKTtcbiAgICAgICAgdGhpcy53YXRlclJlZHJhd05lZWRlZCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnNpbS5nYW1lT3Zlcikge1xuICAgICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICAgIGlmICh0aGlzLnNpbS5zY29yZSA+IHRoaXMuYmVzdFNjb3JlKSB0aGlzLmJlc3RTY29yZSA9IHRoaXMuc2ltLnNjb3JlO1xuICAgICAgICB0aGlzLm9uU2F2ZU5lZWRlZD8uKHRoaXMuYmVzdFNjb3JlLCB0aGlzLnNpbS5kYXkpO1xuICAgICAgICB0aGlzLnVpLnNob3dHYW1lT3Zlcih0aGlzLnNpbSwgdGhpcy5iZXN0U2NvcmUpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLndhdGVyUmVkcmF3TmVlZGVkKSB7XG4gICAgICAgIHRoaXMuZHJhd1dhdGVyT3ZlcmxheSgpO1xuICAgICAgICB0aGlzLndhdGVyUmVkcmF3TmVlZGVkID0gZmFsc2U7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuc3luY1dvcmxkVmlzdWFscygpO1xuICAgICAgdGhpcy5kcmF3Q3Vyc29yKCk7XG5cbiAgICAgIHRoaXMuaHVkU3luY1RpbWVyICs9IGR0O1xuICAgICAgaWYgKHRoaXMuaHVkU3luY1RpbWVyID49IDAuMTUpIHtcbiAgICAgICAgdGhpcy5odWRTeW5jVGltZXIgPSAwO1xuICAgICAgICB0aGlzLnVpLnN5bmNIdWQodGhpcy5zaW0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGxheWVyTW92ZW1lbnQoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGxldCBpeCA9IDA7XG4gICAgbGV0IGl5ID0gMDtcblxuICAgIGlmICh0aGlzLmtleXMpIHtcbiAgICAgIGlmICh0aGlzLmtleXMuYS5pc0Rvd24gfHwgdGhpcy5rZXlzLmxlZnQuaXNEb3duKSBpeCAtPSAxO1xuICAgICAgaWYgKHRoaXMua2V5cy5kLmlzRG93biB8fCB0aGlzLmtleXMucmlnaHQuaXNEb3duKSBpeCArPSAxO1xuICAgICAgaWYgKHRoaXMua2V5cy53LmlzRG93biB8fCB0aGlzLmtleXMudXAuaXNEb3duKSBpeSAtPSAxO1xuICAgICAgaWYgKHRoaXMua2V5cy5zLmlzRG93biB8fCB0aGlzLmtleXMuZG93bi5pc0Rvd24pIGl5ICs9IDE7XG4gICAgfVxuXG4gICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0XG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcz8uKCk7XG4gICAgaWYgKHBhZHMpIHtcbiAgICAgIGZvciAoY29uc3QgcGFkIG9mIHBhZHMpIHtcbiAgICAgICAgaWYgKCFwYWQpIGNvbnRpbnVlO1xuICAgICAgICBpZiAoTWF0aC5hYnMocGFkLmF4ZXNbMF0gfHwgMCkgPiAwLjIyKSBpeCArPSBwYWQuYXhlc1swXTtcbiAgICAgICAgaWYgKE1hdGguYWJzKHBhZC5heGVzWzFdIHx8IDApID4gMC4yMikgaXkgKz0gcGFkLmF4ZXNbMV07XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChpeCAhPT0gMCB8fCBpeSAhPT0gMCkge1xuICAgICAgdGhpcy5uYXZUYXJnZXQgPSBudWxsO1xuICAgICAgY29uc3QgbGVuID0gTWF0aC5oeXBvdChpeCwgaXkpO1xuICAgICAgaXggLz0gbGVuO1xuICAgICAgaXkgLz0gbGVuO1xuICAgIH0gZWxzZSBpZiAodGhpcy5uYXZUYXJnZXQpIHtcbiAgICAgIGNvbnN0IGR4ID0gdGhpcy5uYXZUYXJnZXQueCAtIHRoaXMucGxheWVyWDtcbiAgICAgIGNvbnN0IGR5ID0gdGhpcy5uYXZUYXJnZXQueSAtIHRoaXMucGxheWVyWTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAoZGlzdCA8IDE0KSB7XG4gICAgICAgIHRoaXMubmF2VGFyZ2V0ID0gbnVsbDtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGl4ID0gZHggLyBkaXN0O1xuICAgICAgICBpeSA9IGR5IC8gZGlzdDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBhY2NlbCA9IDc2MDtcbiAgICBjb25zdCBkcmFnID0gNC42O1xuICAgIGNvbnN0IG1heFNwZWVkID0gMjA1O1xuXG4gICAgdGhpcy5wbGF5ZXJWeCArPSBpeCAqIGFjY2VsICogZHQ7XG4gICAgdGhpcy5wbGF5ZXJWeSArPSBpeSAqIGFjY2VsICogZHQ7XG5cbiAgICB0aGlzLnBsYXllclZ4ICo9IE1hdGgubWF4KDAsIDEgLSBkcmFnICogZHQpO1xuICAgIHRoaXMucGxheWVyVnkgKj0gTWF0aC5tYXgoMCwgMSAtIGRyYWcgKiBkdCk7XG5cbiAgICBjb25zdCBzcGVlZCA9IE1hdGguaHlwb3QodGhpcy5wbGF5ZXJWeCwgdGhpcy5wbGF5ZXJWeSk7XG4gICAgaWYgKHNwZWVkID4gbWF4U3BlZWQpIHtcbiAgICAgIHRoaXMucGxheWVyVnggPSAodGhpcy5wbGF5ZXJWeCAvIHNwZWVkKSAqIG1heFNwZWVkO1xuICAgICAgdGhpcy5wbGF5ZXJWeSA9ICh0aGlzLnBsYXllclZ5IC8gc3BlZWQpICogbWF4U3BlZWQ7XG4gICAgfVxuXG4gICAgLy8gU2VwYXJhdGUtYXhpcyB0aWxlIGNvbGxpc2lvbiBhZ2FpbnN0IG5vbi1uYXZpZ2FibGUgdGlsZXNcbiAgICBjb25zdCByYWRpdXMgPSAxNztcbiAgICBjb25zdCBuZXh0WCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMucGxheWVyWCArIHRoaXMucGxheWVyVnggKiBkdCwgcmFkaXVzLCBXT1JMRF9XSURUSCAtIHJhZGl1cyk7XG4gICAgaWYgKHRoaXMuY2FuQ2Fub2VPY2N1cHkobmV4dFgsIHRoaXMucGxheWVyWSwgcmFkaXVzKSkge1xuICAgICAgdGhpcy5wbGF5ZXJYID0gbmV4dFg7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGxheWVyVnggPSAwO1xuICAgIH1cblxuICAgIGNvbnN0IG5leHRZID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wbGF5ZXJZICsgdGhpcy5wbGF5ZXJWeSAqIGR0LCByYWRpdXMsIFdPUkxEX0hFSUdIVCAtIHJhZGl1cyk7XG4gICAgaWYgKHRoaXMuY2FuQ2Fub2VPY2N1cHkodGhpcy5wbGF5ZXJYLCBuZXh0WSwgcmFkaXVzKSkge1xuICAgICAgdGhpcy5wbGF5ZXJZID0gbmV4dFk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucGxheWVyVnkgPSAwO1xuICAgIH1cblxuICAgIGlmIChzcGVlZCA+IDE0KSB7XG4gICAgICBjb25zdCB0YXJnZXRBbmdsZSA9IE1hdGguYXRhbjIodGhpcy5wbGF5ZXJWeSwgdGhpcy5wbGF5ZXJWeCkgKyBNYXRoLlBJIC8gMjtcbiAgICAgIHRoaXMucGxheWVyQW5nbGUgPSBQaGFzZXIuTWF0aC5BbmdsZS5Sb3RhdGVUbyh0aGlzLnBsYXllckFuZ2xlLCB0YXJnZXRBbmdsZSwgZHQgKiA4LjUpO1xuXG4gICAgICB0aGlzLnJpcHBsZVRpbWVyICs9IGR0O1xuICAgICAgaWYgKHRoaXMucmlwcGxlVGltZXIgPj0gMC4yNCkge1xuICAgICAgICB0aGlzLnJpcHBsZVRpbWVyID0gMDtcbiAgICAgICAgY29uc3Qgc3Rlcm5YID0gdGhpcy5wbGF5ZXJYIC0gTWF0aC5zaW4odGhpcy5wbGF5ZXJBbmdsZSkgKiAyMDtcbiAgICAgICAgY29uc3Qgc3Rlcm5ZID0gdGhpcy5wbGF5ZXJZICsgTWF0aC5jb3ModGhpcy5wbGF5ZXJBbmdsZSkgKiAyMDtcbiAgICAgICAgdGhpcy5zcGF3blJpcHBsZShzdGVyblgsIHN0ZXJuWSwgMHhkNGZmZmYpO1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3JpcHBsZScsIHsgdm9sdW1lOiAwLjIyLCBqaXR0ZXI6IDAuMTIgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5wbGF5ZXJTcHJpdGUuc2V0UG9zaXRpb24odGhpcy5wbGF5ZXJYLCB0aGlzLnBsYXllclkpO1xuICAgIHRoaXMucGxheWVyU3ByaXRlLnNldFJvdGF0aW9uKHRoaXMucGxheWVyQW5nbGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBjYW5DYW5vZU9jY3VweSh4OiBudW1iZXIsIHk6IG51bWJlciwgcjogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcHRzOiBBcnJheTxbbnVtYmVyLCBudW1iZXJdPiA9IFtcbiAgICAgIFt4IC0gciwgeSAtIHJdLFxuICAgICAgW3ggKyByLCB5IC0gcl0sXG4gICAgICBbeCAtIHIsIHkgKyByXSxcbiAgICAgIFt4ICsgciwgeSArIHJdLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBbcHgsIHB5XSBvZiBwdHMpIHtcbiAgICAgIGNvbnN0IGd4ID0gTWF0aC5mbG9vcihweCAvIFRJTEVfU0laRSk7XG4gICAgICBjb25zdCBneSA9IE1hdGguZmxvb3IocHkgLyBUSUxFX1NJWkUpO1xuICAgICAgaWYgKCF0aGlzLnNpbS5pc05hdmlnYWJsZShneCwgZ3kpKSByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3V2F0ZXJPdmVybGF5KCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLndhdGVyT3ZlcmxheUdmeDtcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBmb3IgKGxldCBneSA9IDA7IGd5IDwgR1JJRF9ST1dTOyBneSsrKSB7XG4gICAgICBmb3IgKGxldCBneCA9IDA7IGd4IDwgR1JJRF9DT0xTOyBneCsrKSB7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLnNpbS50aWxlc1tneV1bZ3hdO1xuICAgICAgICBjb25zdCB4ID0gZ3ggKiBUSUxFX1NJWkU7XG4gICAgICAgIGNvbnN0IHkgPSBneSAqIFRJTEVfU0laRTtcblxuICAgICAgICBpZiAodC5raW5kID09PSAnd2F0ZXInIHx8IHQua2luZCA9PT0gJ3NsdWljZV9vcGVuJykge1xuICAgICAgICAgIGlmICh0LndhdGVyID09PSAnYnJhY2tpc2gnKSB7XG4gICAgICAgICAgICAvLyBEZWVwIGJyYWNraXNoIG91dGVyIGxha2UgdGludFxuICAgICAgICAgICAgZy5maWxsU3R5bGUoMHgwYjMyM2MsIDAuNTYpO1xuICAgICAgICAgICAgZy5maWxsUmVjdCh4LCB5LCBUSUxFX1NJWkUsIFRJTEVfU0laRSk7XG4gICAgICAgICAgfSBlbHNlIGlmICh0LndhdGVyID09PSAnZHJ5Jykge1xuICAgICAgICAgICAgLy8gTG93IGRyeSBiYXNpblxuICAgICAgICAgICAgZy5maWxsU3R5bGUoMHg3YzY4NDQsIDAuNDUpO1xuICAgICAgICAgICAgZy5maWxsUmVjdCh4LCB5LCBUSUxFX1NJWkUsIFRJTEVfU0laRSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIC8vIFZpYnJhbnQgdHVycXVvaXNlIGZyZXNod2F0ZXIgaGlnaGxpZ2h0XG4gICAgICAgICAgICBnLmZpbGxTdHlsZSgweDM2ZTZkZSwgMC4xNCk7XG4gICAgICAgICAgICBnLmZpbGxSZWN0KHgsIHksIFRJTEVfU0laRSwgVElMRV9TSVpFKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgLy8gU3VidGxlIGNvZGV4IGdyaWQgaGludFxuICAgICAgICAgIGcubGluZVN0eWxlKDEsIHQud2F0ZXIgPT09ICdmcmVzaCcgPyAweDhlZjlmMyA6IDB4MTY0YTU0LCAwLjE4KTtcbiAgICAgICAgICBnLnN0cm9rZVJlY3QoeCwgeSwgVElMRV9TSVpFLCBUSUxFX1NJWkUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV29ybGRWaXN1YWxzKCk6IHZvaWQge1xuICAgIGZvciAobGV0IGd5ID0gMDsgZ3kgPCBHUklEX1JPV1M7IGd5KyspIHtcbiAgICAgIGZvciAobGV0IGd4ID0gMDsgZ3ggPCBHUklEX0NPTFM7IGd4KyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuc2ltLnRpbGVzW2d5XVtneF07XG4gICAgICAgIGNvbnN0IHYgPSB0aGlzLnRpbGVWaXN1YWxzW2d5XVtneF07XG4gICAgICAgIGNvbnN0IGN4ID0gKGd4ICsgMC41KSAqIFRJTEVfU0laRTtcbiAgICAgICAgY29uc3QgY3kgPSAoZ3kgKyAwLjUpICogVElMRV9TSVpFO1xuXG4gICAgICAgIC8vIFN5bmMgYmFzZSBzdHJ1Y3R1cmUgc3ByaXRlIHdoZW4ga2luZCBjaGFuZ2VzXG4gICAgICAgIGlmICh2Lmxhc3RLaW5kICE9PSB0LmtpbmQpIHtcbiAgICAgICAgICB2LmJhc2U/LmRlc3Ryb3koKTtcbiAgICAgICAgICB2LmJhc2UgPSB1bmRlZmluZWQ7XG4gICAgICAgICAgdi5sYXN0S2luZCA9IHQua2luZDtcblxuICAgICAgICAgIGlmICh0LmtpbmQgPT09ICdzcHJpbmcnKSB7XG4gICAgICAgICAgICB2LmJhc2UgPSB0aGlzLmFkZC5pbWFnZShjeCwgY3ksICdzcHJpbmdfZm91bnRhaW4nKS5zZXRTY2FsZShUSUxFX1NJWkUgLyAyMzYpLnNldERlcHRoKDYpO1xuICAgICAgICAgIH0gZWxzZSBpZiAodC5raW5kID09PSAnY2hpbmFtcGEnKSB7XG4gICAgICAgICAgICB2LmJhc2UgPSB0aGlzLmFkZC5pbWFnZShjeCwgY3ksICdjaGluYW1wYV9wbG90Jykuc2V0U2NhbGUoVElMRV9TSVpFIC8gMjEyKS5zZXREZXB0aCg1KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKHQua2luZCA9PT0gJ2Rpa2UnKSB7XG4gICAgICAgICAgICB2LmJhc2UgPSB0aGlzLmFkZC5pbWFnZShjeCwgY3ksICdkaWtlX3NsdWljZV9zaGVldCcsIDApLnNldFNjYWxlKFRJTEVfU0laRSAvIDE5Mikuc2V0RGVwdGgoNyk7XG4gICAgICAgICAgfSBlbHNlIGlmICh0LmtpbmQgPT09ICdzbHVpY2VfY2xvc2VkJykge1xuICAgICAgICAgICAgdi5iYXNlID0gdGhpcy5hZGQuaW1hZ2UoY3gsIGN5LCAnZGlrZV9zbHVpY2Vfc2hlZXQnLCAxKS5zZXRTY2FsZShUSUxFX1NJWkUgLyAxOTIpLnNldERlcHRoKDcpO1xuICAgICAgICAgIH0gZWxzZSBpZiAodC5raW5kID09PSAnc2x1aWNlX29wZW4nKSB7XG4gICAgICAgICAgICB2LmJhc2UgPSB0aGlzLmFkZC5pbWFnZShjeCwgY3ksICdkaWtlX3NsdWljZV9zaGVldCcsIDIpLnNldFNjYWxlKFRJTEVfU0laRSAvIDE5Mikuc2V0RGVwdGgoNyk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG5cbiAgICAgICAgLy8gQ2hpbmFtcGEgaHlkcmF0aW9uIHRpbnQgJiBjcm9wIHNwcml0ZXNcbiAgICAgICAgaWYgKHQua2luZCA9PT0gJ2NoaW5hbXBhJyAmJiB2LmJhc2UpIHtcbiAgICAgICAgICBpZiAodC5oeWRyYXRpb24gPT09ICd3aXRoZXJlZCcpIHtcbiAgICAgICAgICAgIHYuYmFzZS5zZXRUaW50KDB4OGM3NzU4KTtcbiAgICAgICAgICB9IGVsc2UgaWYgKHQuaHlkcmF0aW9uID09PSAnc3RyZXNzZWQnKSB7XG4gICAgICAgICAgICB2LmJhc2Uuc2V0VGludCgweGQ0YjY4Yyk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHYuYmFzZS5jbGVhclRpbnQoKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBjb25zdCBjcm9wS2V5ID0gdC5jcm9wID8gYCR7dC5jcm9wfV8ke3QuZ3Jvd3RoID49IDEgPyAncmlwZScgOiAnZ3Jvdyd9YCA6ICdub25lJztcbiAgICAgICAgICBpZiAodi5sYXN0Q3JvcEtleSAhPT0gY3JvcEtleSkge1xuICAgICAgICAgICAgdi5jcm9wPy5kZXN0cm95KCk7XG4gICAgICAgICAgICB2LmNyb3AgPSB1bmRlZmluZWQ7XG4gICAgICAgICAgICB2Lmxhc3RDcm9wS2V5ID0gY3JvcEtleTtcblxuICAgICAgICAgICAgaWYgKHQuY3JvcCkge1xuICAgICAgICAgICAgICBjb25zdCBmcmFtZSA9IHQuZ3Jvd3RoID49IDEgPyBDUk9QX0NPTkZJR1NbdC5jcm9wXS5mcmFtZUluZGV4IDogMDtcbiAgICAgICAgICAgICAgdi5jcm9wID0gdGhpcy5hZGQuc3ByaXRlKGN4LCBjeSwgJ2Nyb3BzX3NoZWV0JywgZnJhbWUpLnNldERlcHRoKDgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmICh2LmNyb3AgJiYgdC5jcm9wKSB7XG4gICAgICAgICAgICBjb25zdCBzID0gdC5ncm93dGggPj0gMSA/IDAuMTk1ICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDQgKyBneCArIGd5KSAqIDAuMDA4IDogMC4xMiArIHQuZ3Jvd3RoICogMC4wNjU7XG4gICAgICAgICAgICB2LmNyb3Auc2V0U2NhbGUocyk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgLy8gU3RhdHVzIGJhZGdlOiBnb2xkZW4gcHVsc2Ugd2hlbiByaXBlLCBjb3JhbCB3YXJuaW5nIHdoZW4gc3RyZXNzZWQvd2l0aGVyZWRcbiAgICAgICAgICBjb25zdCBuZWVkc0JhZGdlID0gKHQuY3JvcCAmJiB0Lmdyb3d0aCA+PSAxKSB8fCB0Lmh5ZHJhdGlvbiA9PT0gJ3N0cmVzc2VkJyB8fCB0Lmh5ZHJhdGlvbiA9PT0gJ3dpdGhlcmVkJztcbiAgICAgICAgICBpZiAobmVlZHNCYWRnZSkge1xuICAgICAgICAgICAgaWYgKCF2LmJhZGdlKSB7XG4gICAgICAgICAgICAgIHYuYmFkZ2UgPSB0aGlzLmFkZC5jaXJjbGUoY3ggKyAxOCwgY3kgLSAxOCwgNiwgMHhmNWMyNDIsIDEpLnNldFN0cm9rZVN0eWxlKDIsIDB4MWExNDEwKS5zZXREZXB0aCgxMik7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAodC5oeWRyYXRpb24gPT09ICdzdHJlc3NlZCcgfHwgdC5oeWRyYXRpb24gPT09ICd3aXRoZXJlZCcpIHtcbiAgICAgICAgICAgICAgdi5iYWRnZS5zZXRGaWxsU3R5bGUoMHhmZjZiNGEsIDEpO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgdi5iYWRnZS5zZXRGaWxsU3R5bGUoMHhmNWMyNDIsIDEpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgdi5iYWRnZS5zZXRTY2FsZSgwLjkgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNSArIGd4KSAqIDAuMTgpO1xuICAgICAgICAgIH0gZWxzZSBpZiAodi5iYWRnZSkge1xuICAgICAgICAgICAgdi5iYWRnZS5kZXN0cm95KCk7XG4gICAgICAgICAgICB2LmJhZGdlID0gdW5kZWZpbmVkO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBpZiAodi5jcm9wKSB7XG4gICAgICAgICAgICB2LmNyb3AuZGVzdHJveSgpO1xuICAgICAgICAgICAgdi5jcm9wID0gdW5kZWZpbmVkO1xuICAgICAgICAgICAgdi5sYXN0Q3JvcEtleSA9ICcnO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAodi5iYWRnZSkge1xuICAgICAgICAgICAgdi5iYWRnZS5kZXN0cm95KCk7XG4gICAgICAgICAgICB2LmJhZGdlID0gdW5kZWZpbmVkO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0N1cnNvcigpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5jdXJzb3JHZng7XG4gICAgZy5jbGVhcigpO1xuICAgIGlmICh0aGlzLmhvdmVyR3ggPCAwIHx8IHRoaXMuaG92ZXJHeSA8IDAgfHwgdGhpcy5ob3Zlckd4ID49IEdSSURfQ09MUyB8fCB0aGlzLmhvdmVyR3kgPj0gR1JJRF9ST1dTKSByZXR1cm47XG5cbiAgICBjb25zdCB4ID0gdGhpcy5ob3Zlckd4ICogVElMRV9TSVpFO1xuICAgIGNvbnN0IHkgPSB0aGlzLmhvdmVyR3kgKiBUSUxFX1NJWkU7XG4gICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oXG4gICAgICB0aGlzLnBsYXllclgsXG4gICAgICB0aGlzLnBsYXllclksXG4gICAgICB4ICsgVElMRV9TSVpFIC8gMixcbiAgICAgIHkgKyBUSUxFX1NJWkUgLyAyXG4gICAgKTtcbiAgICBjb25zdCBpblJhbmdlID0gZGlzdCA8PSBJTlRFUkFDVF9SQU5HRV9QWDtcbiAgICBjb25zdCBjb2xvciA9IGluUmFuZ2UgPyAweGY1YzI0MiA6IDB4MzRkMWNmO1xuXG4gICAgZy5saW5lU3R5bGUoMywgY29sb3IsIGluUmFuZ2UgPyAwLjkyIDogMC41NSk7XG4gICAgZy5zdHJva2VSb3VuZGVkUmVjdCh4ICsgMiwgeSArIDIsIFRJTEVfU0laRSAtIDQsIFRJTEVfU0laRSAtIDQsIDYpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG1CQUFPLEdBQUc7QUFBQSxVQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFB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
