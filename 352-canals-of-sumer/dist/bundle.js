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

  // ../tmp/pf-build-phaser-shim-GDUJrr/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-GDUJrr/phaser-global-shim.cjs"(exports, module) {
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
  var SFX_URLS = {
    gate: "assets/audio/sfx_gate.wav",
    build: "assets/audio/sfx_build.wav",
    silt: "assets/audio/sfx_silt.wav",
    harvest: "assets/audio/sfx_harvest.wav",
    raid_horn: "assets/audio/sfx_raid_horn.wav",
    clash: "assets/audio/sfx_clash.wav",
    payoff: "assets/audio/sfx_payoff.wav",
    click: "assets/audio/sfx_click.wav",
    flood: "assets/audio/sfx_flood.wav"
  };
  var BGM_KEY = "bgm_sumer";
  var BGM_URL = "assets/audio/bgm_sumer.mp3";
  var SumerAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.68,
        muteStorageKey: "canals_of_sumer_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        [BGM_KEY]: BGM_URL,
        ...SFX_URLS
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm(BGM_KEY, { loop: true, volume: 0.36, fadeMs: 600 });
      }
    }
    play(key, volume = 0.7) {
      this.manager.playSfx(key, { volume, jitter: 0.06 });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };
  var sumerAudio = new SumerAudio();

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/mapLayout.ts
  var GRID_COLS = 14;
  var GRID_ROWS = 9;
  var LAYOUT_ROWS = [
    "DDBBGBBGBBGBBD",
    // row 0: northern rim / banks
    "SCGCCCGCGCCCGF",
    // row 1: Tigris Main Canal (west -> east to Frontier Gate)
    "DBPPBPPBPPBPPB",
    // row 2: upper farm terrace
    "DBPPBPPBPPBPPB",
    // row 3: upper-mid farm terrace
    "DBBGCCCGCBBZZB",
    // row 4: Central Royal Canal feeding mid-basin & Ziggurat
    "DBPPBPPBPPBPPB",
    // row 5: lower-mid farm terrace
    "DBPPBPPBPPBPPB",
    // row 6: lower farm terrace
    "SCGCCCGCGCCCGF",
    // row 7: Euphrates Main Canal (west -> east to Frontier Gate)
    "DDBBBBBBBBBBBD"
    // row 8: southern rim / banks
  ];
  var CROSS_CANAL_COLS = [3, 7, 10];
  function createInitialGrid() {
    const grid = [];
    for (let row = 0; row < GRID_ROWS; row++) {
      const rowArr = [];
      for (let col = 0; col < GRID_COLS; col++) {
        let ch = LAYOUT_ROWS[row][col];
        if (CROSS_CANAL_COLS.includes(col) && row >= 2 && row <= 6 && ch !== "Z") {
          ch = "C";
        }
        if (row === 0 && ch === "G") {
          ch = "B";
        }
        const type = charToTileType(ch);
        const basin = getBasin(col, row, type);
        let gateState = "OPEN";
        if (type === "GATE" && (col === 2 || col === 6)) {
          gateState = "DIVERT";
        }
        const isWater = type === "RIVER_SOURCE" || type === "CANAL" || type === "GATE" || type === "FRONTIER_GATE";
        const preLevee = type === "BANK" && col === 10 && (row === 3 || row === 5);
        rowArr.push({
          col,
          row,
          type,
          basin,
          waterLevel: isWater ? 0.72 : 0,
          silt: isWater && type !== "RIVER_SOURCE" ? 12 + (col * 3 + row * 5) % 14 : 0,
          gateState,
          gateHp: 100,
          hasLevee: preLevee,
          leveeHp: preLevee ? 100 : 0,
          moisture: type === "FARM" ? 52 : 0,
          cropGrowth: type === "FARM" ? 25 + (col * 11 + row * 7) % 30 : 0,
          flooded: false,
          overflowing: false,
          siltWorkRemaining: 0
        });
      }
      grid.push(rowArr);
    }
    grid[4][9].type = "CANAL";
    grid[4][9].waterLevel = 0.68;
    grid[4][10].type = "CANAL";
    grid[4][10].waterLevel = 0.65;
    grid[3][11].type = "BANK";
    grid[3][11].moisture = 0;
    grid[3][11].cropGrowth = 0;
    grid[3][11].hasLevee = true;
    grid[3][11].leveeHp = 100;
    grid[5][11].type = "BANK";
    grid[5][11].moisture = 0;
    grid[5][11].cropGrowth = 0;
    grid[5][11].hasLevee = true;
    grid[5][11].leveeHp = 100;
    return grid;
  }
  function charToTileType(ch) {
    switch (ch) {
      case "S":
        return "RIVER_SOURCE";
      case "C":
        return "CANAL";
      case "G":
        return "GATE";
      case "F":
        return "FRONTIER_GATE";
      case "P":
        return "FARM";
      case "Z":
        return "ZIGGURAT";
      case "D":
        return "DESERT";
      default:
        return "BANK";
    }
  }
  function getBasin(col, row, type) {
    if (type === "ZIGGURAT") return "CITY";
    if (col === 0 || col === GRID_COLS - 1 || row === 0 || row === GRID_ROWS - 1) return "BORDER";
    return col <= 6 ? "UPSTREAM" : "DOWNSTREAM";
  }
  function isWaterTile(type) {
    return type === "RIVER_SOURCE" || type === "CANAL" || type === "GATE" || type === "FRONTIER_GATE";
  }

  // src/scenes/GameScene.ts
  var TILE_BASE = 72;
  var GameScene = class extends import_phaser.default.Scene {
    sim;
    onStateSync;
    onBanner;
    bgTile;
    boardContainer;
    terrainGfx;
    waterGfx;
    cropGfx;
    highlightGfx;
    zigguratSprite;
    overseerSprite;
    gateSprites = /* @__PURE__ */ new Map();
    leveeSprites = /* @__PURE__ */ new Map();
    spearmanSprites = /* @__PURE__ */ new Map();
    raiderSprites = /* @__PURE__ */ new Map();
    crewSprites = /* @__PURE__ */ new Map();
    unitHpGfx;
    popups = [];
    boardOriginX = 0;
    boardOriginY = 0;
    boardScale = 1;
    animTime = 0;
    resizeHandler;
    hoveredCell = null;
    constructor() {
      super({ key: "GameScene" });
    }
    bindSimulation(sim, onStateSync, onBanner) {
      this.sim = sim;
      this.onStateSync = onStateSync;
      this.onBanner = onBanner;
    }
    preload() {
      this.load.image("sumer_terrain", "assets/backgrounds/sumer_terrain.png");
      this.load.image("overseer", "assets/sprites/overseer.png");
      this.load.image("spearman", "assets/sprites/spearman.png");
      this.load.image("raider", "assets/sprites/raider.png");
      this.load.image("silt_crew", "assets/sprites/silt_crew.png");
      this.load.image("ziggurat", "assets/sprites/ziggurat.png");
      this.load.image("levee_wall", "assets/sprites/levee_wall.png");
      this.load.spritesheet("gate_states", "assets/sprites/gate_states_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.gateSprites.clear();
      this.leveeSprites.clear();
      this.spearmanSprites.clear();
      this.raiderSprites.clear();
      this.crewSprites.clear();
      this.popups = [];
      this.hoveredCell = null;
      this.bgTile = this.add.tileSprite(0, 0, this.scale.width, this.scale.height, "sumer_terrain").setOrigin(0, 0).setTint(14464126);
      this.boardContainer = this.add.container(0, 0);
      this.terrainGfx = this.add.graphics();
      this.waterGfx = this.add.graphics();
      this.cropGfx = this.add.graphics();
      this.highlightGfx = this.add.graphics();
      this.unitHpGfx = this.add.graphics();
      this.boardContainer.add([
        this.terrainGfx,
        this.waterGfx,
        this.cropGfx
      ]);
      this.rebuildStaticSprites();
      const zigX = 12 * TILE_BASE;
      const zigY = 4.45 * TILE_BASE;
      this.zigguratSprite = this.add.image(zigX, zigY, "ziggurat").setOrigin(0.5, 0.62).setScale(0.36);
      this.boardContainer.add(this.zigguratSprite);
      this.overseerSprite = this.add.image(6.5 * TILE_BASE, 4.5 * TILE_BASE, "overseer").setOrigin(0.5, 0.85).setScale(0.28);
      this.boardContainer.add(this.overseerSprite);
      this.boardContainer.add([this.unitHpGfx, this.highlightGfx]);
      this.addWorldLabels();
      this.input.on("pointermove", (pointer) => {
        const cell = this.screenToCell(pointer.x, pointer.y);
        this.hoveredCell = cell;
      });
      this.input.on("pointerdown", (pointer) => {
        if (this.sim.screen !== "playing") return;
        sumerAudio.unlockAndStartBgm();
        const cell = this.screenToCell(pointer.x, pointer.y);
        if (cell) {
          this.sim.applyToolAt(cell.col, cell.row);
          this.onStateSync?.();
        }
      });
      this.updateLayout();
      this.resizeHandler = () => this.updateLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
    }
    addWorldLabels() {
      const labelStyle = {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#f8ebd2",
        backgroundColor: "#2c1b10cc",
        padding: { x: 6, y: 2 }
      };
      const tigris = this.add.text(6, 1 * TILE_BASE - 24, "TIGRIS \u2192", labelStyle).setOrigin(0, 0);
      const euphrates = this.add.text(6, 7 * TILE_BASE + TILE_BASE + 4, "EUPHRATES \u2192", labelStyle).setOrigin(0, 0);
      const rivalNorth = this.add.text(GRID_COLS * TILE_BASE - 6, 1 * TILE_BASE - 24, "TO KISHAR \u2192", {
        ...labelStyle,
        color: "#ffd0a8"
      }).setOrigin(1, 0);
      const rivalSouth = this.add.text(GRID_COLS * TILE_BASE - 6, 7 * TILE_BASE + TILE_BASE + 4, "TO KISHAR \u2192", {
        ...labelStyle,
        color: "#ffd0a8"
      }).setOrigin(1, 0);
      this.boardContainer.add([tigris, euphrates, rivalNorth, rivalSouth]);
    }
    rebuildStaticSprites() {
      for (const s of this.gateSprites.values()) s.destroy();
      this.gateSprites.clear();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          if (tile.type === "GATE" || tile.type === "FRONTIER_GATE") {
            const cx = (c + 0.5) * TILE_BASE;
            const cy = (r + 0.55) * TILE_BASE;
            const sprite = this.add.sprite(cx, cy, "gate_states", 0).setOrigin(0.5, 0.55).setScale(0.27);
            this.boardContainer.add(sprite);
            this.gateSprites.set(`${c},${r}`, sprite);
          }
        }
      }
    }
    updateLayout() {
      const w = this.scale.width;
      const h = this.scale.height;
      this.bgTile.setSize(w, h);
      const compact = w <= 960 || h <= 480;
      const topSafe = compact ? 50 : 66;
      const bottomSafe = compact ? 64 : 84;
      const sideSafe = compact ? 10 : 20;
      const availW = Math.max(200, w - sideSafe * 2);
      const availH = Math.max(160, h - topSafe - bottomSafe);
      const boardW = GRID_COLS * TILE_BASE;
      const boardH = GRID_ROWS * TILE_BASE;
      this.boardScale = Math.min(availW / boardW, availH / boardH);
      this.boardOriginX = Math.floor((w - boardW * this.boardScale) * 0.5);
      this.boardOriginY = Math.floor(topSafe + (availH - boardH * this.boardScale) * 0.5);
      this.boardContainer.setPosition(this.boardOriginX, this.boardOriginY);
      this.boardContainer.setScale(this.boardScale);
    }
    screenToCell(px, py) {
      const lx = (px - this.boardOriginX) / this.boardScale;
      const ly = (py - this.boardOriginY) / this.boardScale;
      const col = Math.floor(lx / TILE_BASE);
      const row = Math.floor(ly / TILE_BASE);
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
      return { col, row };
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.08);
      this.animTime += dt;
      this.sim.step(dt);
      this.handleSimEvents(this.sim.consumeEvents());
      this.renderBoard();
      this.syncDynamicSprites();
      this.updatePopups(dt);
      this.onStateSync?.();
    }
    handleSimEvents(events) {
      for (const ev of events) {
        switch (ev.type) {
          case "HARVEST":
            sumerAudio.play("harvest", 0.55);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, ev.text ?? "+Barley", "#ffe17d");
            }
            break;
          case "GATE_TOGGLE":
            sumerAudio.play("gate", 0.72);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, ev.text ?? "Gate", "#7deeff");
            }
            break;
          case "LEVEE_BUILT":
            sumerAudio.play("build", 0.75);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, "Levee Built", "#f3d5a5");
            }
            break;
          case "SILT_DISPATCH":
            sumerAudio.play("silt", 0.65);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, "Dredging...", "#9be3de");
            }
            break;
          case "SILT_CLEARED":
            sumerAudio.play("silt", 0.55);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, "Silt Cleared!", "#7deeff");
            }
            break;
          case "SPEARMAN_PLACED":
            sumerAudio.play("build", 0.65);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, "Spearman Ready", "#f7c873");
            }
            break;
          case "RAID_START":
            sumerAudio.play("raid_horn", 0.8);
            break;
          case "CLASH":
            sumerAudio.play("clash", 0.58);
            break;
          case "RAIDER_DEFEATED":
            sumerAudio.play("clash", 0.65);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, "Repelled!", "#a6e376");
            }
            break;
          case "GATE_BROKEN":
            sumerAudio.play("flood", 0.8);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, "Gate Smashed!", "#ff7666");
            }
            break;
          case "PAYOFF":
            sumerAudio.play("payoff", 0.75);
            if (ev.col !== void 0 && ev.row !== void 0) {
              this.spawnPopup(ev.col, ev.row, "Tribute Sent", "#ffe17d");
            }
            break;
          case "FLOOD_WARN":
            if (ev.danger) sumerAudio.play("flood", 0.52);
            break;
          case "SEASON_CHANGE":
            if (ev.danger) sumerAudio.play("flood", 0.6);
            break;
          default:
            break;
        }
        if (ev.text && ev.type !== "HARVEST" && ev.type !== "GATE_TOGGLE" && ev.type !== "SILT_CLEARED") {
          this.onBanner?.(ev.text, Boolean(ev.danger));
        }
      }
    }
    spawnPopup(col, row, label, color) {
      const x = (col + 0.5) * TILE_BASE;
      const y = (row + 0.25) * TILE_BASE;
      const txt = this.add.text(x, y, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "16px",
        fontStyle: "bold",
        color,
        stroke: "#23150c",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5);
      this.boardContainer.add(txt);
      this.popups.push({ text: txt, age: 0, maxAge: 1.25 });
    }
    updatePopups(dt) {
      for (let i = this.popups.length - 1; i >= 0; i--) {
        const p = this.popups[i];
        p.age += dt;
        p.text.y -= 26 * dt;
        p.text.setAlpha(Math.max(0, 1 - p.age / p.maxAge));
        if (p.age >= p.maxAge) {
          p.text.destroy();
          this.popups.splice(i, 1);
        }
      }
    }
    renderBoard() {
      const tg = this.terrainGfx;
      const wg = this.waterGfx;
      const cg = this.cropGfx;
      const hg = this.highlightGfx;
      tg.clear();
      wg.clear();
      cg.clear();
      hg.clear();
      const boardW = GRID_COLS * TILE_BASE;
      const boardH = GRID_ROWS * TILE_BASE;
      tg.fillStyle(2890512, 0.58);
      tg.fillRoundedRect(-10, -10, boardW + 20, boardH + 20, 14);
      tg.lineStyle(3, 14263654, 0.9);
      tg.strokeRoundedRect(-8, -8, boardW + 16, boardH + 16, 12);
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          const x = c * TILE_BASE;
          const y = r * TILE_BASE;
          this.drawBaseTile(tg, tile, x, y);
          if (isWaterTile(tile.type)) {
            this.drawWaterTile(wg, tile, x, y);
          } else if (tile.type === "FARM") {
            this.drawFarmTile(cg, tile, x, y);
          }
        }
      }
      if (this.hoveredCell && this.sim.screen === "playing") {
        const hx = this.hoveredCell.col * TILE_BASE;
        const hy = this.hoveredCell.row * TILE_BASE;
        hg.lineStyle(3, 16773314, 0.7);
        hg.strokeRoundedRect(hx + 2, hy + 2, TILE_BASE - 4, TILE_BASE - 4, 6);
      }
      if (this.sim.selectedTile && this.sim.screen === "playing") {
        const sx = this.sim.selectedTile.col * TILE_BASE;
        const sy = this.sim.selectedTile.row * TILE_BASE;
        hg.lineStyle(3.5, 6087142, 0.95);
        hg.strokeRoundedRect(sx + 2, sy + 2, TILE_BASE - 4, TILE_BASE - 4, 6);
      }
    }
    drawBaseTile(g, tile, x, y) {
      const pad = 1;
      if (tile.type === "DESERT") {
        g.fillStyle(12946765, 0.85);
        g.fillRect(x + pad, y + pad, TILE_BASE - pad * 2, TILE_BASE - pad * 2);
      } else if (tile.type === "BANK") {
        g.fillStyle(13868125, 0.92);
        g.fillRect(x + pad, y + pad, TILE_BASE - pad * 2, TILE_BASE - pad * 2);
        g.lineStyle(1, 7029027, 0.35);
        g.strokeRect(x + 2, y + 2, TILE_BASE - 4, TILE_BASE - 4);
      } else if (tile.type === "ZIGGURAT") {
        g.fillStyle(12155714, 0.96);
        g.fillRect(x, y, TILE_BASE, TILE_BASE);
        g.lineStyle(2, 15120460, 0.65);
        g.strokeRect(x + 2, y + 2, TILE_BASE - 4, TILE_BASE - 4);
      } else if (tile.type === "FARM") {
        let soilColor = 11894861;
        if (tile.flooded) soilColor = 3894904;
        else if (tile.moisture >= 30) soilColor = 8148273;
        else if (tile.moisture >= 20) soilColor = 10054205;
        g.fillStyle(soilColor, 0.95);
        g.fillRoundedRect(x + 2, y + 2, TILE_BASE - 4, TILE_BASE - 4, 5);
        g.lineStyle(1.5, 4927001, 0.55);
        g.strokeRoundedRect(x + 2, y + 2, TILE_BASE - 4, TILE_BASE - 4, 5);
      } else {
        g.fillStyle(4928289, 0.95);
        g.fillRect(x, y, TILE_BASE, TILE_BASE);
      }
    }
    drawWaterTile(g, tile, x, y) {
      const level = import_phaser.default.Math.Clamp(tile.waterLevel, 0, 1.4);
      const margin = 5;
      const inner = TILE_BASE - margin * 2;
      const waterColor = tile.overflowing ? 3854806 : level > 0.75 ? 2397869 : level > 0.3 ? 2982292 : 6056030;
      g.fillStyle(waterColor, 0.94);
      g.fillRect(x + margin, y + margin, inner, inner);
      const adj = [
        { dc: 1, dr: 0, rx: x + TILE_BASE - margin, ry: y + margin, rw: margin + 1, rh: inner },
        { dc: -1, dr: 0, rx: x - 1, ry: y + margin, rw: margin + 1, rh: inner },
        { dc: 0, dr: 1, rx: x + margin, ry: y + TILE_BASE - margin, rw: inner, rh: margin + 1 },
        { dc: 0, dr: -1, rx: x + margin, ry: y - 1, rw: inner, rh: margin + 1 }
      ];
      for (const a of adj) {
        const n = this.sim.getTile(tile.col + a.dc, tile.row + a.dr);
        if (n && isWaterTile(n.type)) {
          g.fillRect(a.rx, a.ry, a.rw, a.rh);
        }
      }
      if (level > 0.2) {
        const flowSpeed = tile.gateState === "CLOSED" ? 6 : 26 + level * 22;
        const offset = (this.animTime * flowSpeed + tile.col * 17 + tile.row * 13) % (inner - 10);
        g.lineStyle(2, 9368309, 0.55);
        g.beginPath();
        g.moveTo(x + margin + offset, y + TILE_BASE * 0.36);
        g.lineTo(x + margin + Math.min(inner - 2, offset + 14), y + TILE_BASE * 0.36);
        g.moveTo(x + margin + (offset + 22) % (inner - 10), y + TILE_BASE * 0.64);
        g.lineTo(x + margin + Math.min(inner - 2, (offset + 22) % (inner - 10) + 12), y + TILE_BASE * 0.64);
        g.strokePath();
      }
      if (tile.silt > 18) {
        const siltAlpha = import_phaser.default.Math.Clamp((tile.silt - 15) / 85, 0.15, 0.88);
        const siltThick = Math.round(tile.silt / 100 * 16);
        g.fillStyle(9198123, siltAlpha);
        g.fillRect(x + margin, y + margin, inner, siltThick);
        g.fillRect(x + margin, y + TILE_BASE - margin - siltThick, inner, siltThick);
        if (tile.silt >= 68) {
          const pulse = 0.45 + 0.45 * Math.sin(this.animTime * 7);
          g.lineStyle(2.5, 16747586, pulse);
          g.strokeRect(x + 4, y + 4, TILE_BASE - 8, TILE_BASE - 8);
        }
      }
      if (tile.overflowing) {
        const pulse = 0.35 + 0.35 * Math.sin(this.animTime * 9);
        g.lineStyle(3, 8255999, pulse);
        g.strokeRoundedRect(x + 1, y + 1, TILE_BASE - 2, TILE_BASE - 2, 6);
      }
      if (tile.type === "GATE" || tile.type === "FRONTIER_GATE") {
        const badgeColor = tile.gateState === "OPEN" ? 5104616 : tile.gateState === "DIVERT" ? 16041282 : tile.gateState === "CLOSED" ? 14701126 : 3875606;
        g.fillStyle(badgeColor, 0.92);
        g.fillCircle(x + TILE_BASE - 12, y + 12, 7);
        g.lineStyle(1.5, 2299148, 1);
        g.strokeCircle(x + TILE_BASE - 12, y + 12, 7);
      }
    }
    drawFarmTile(g, tile, x, y) {
      if (tile.flooded) {
        g.fillStyle(2925493, 0.58);
        g.fillRoundedRect(x + 5, y + 5, TILE_BASE - 10, TILE_BASE - 10, 4);
        const waveY = y + 26 + Math.sin(this.animTime * 5 + tile.col) * 3;
        g.lineStyle(2, 10286327, 0.75);
        g.beginPath();
        g.moveTo(x + 14, waveY);
        g.lineTo(x + TILE_BASE - 14, waveY);
        g.moveTo(x + 20, waveY + 14);
        g.lineTo(x + TILE_BASE - 20, waveY + 14);
        g.strokePath();
        return;
      }
      if (tile.moisture < 24) {
        g.lineStyle(1.5, 7028258, 0.72);
        g.beginPath();
        g.moveTo(x + 14, y + 16);
        g.lineTo(x + 30, y + 28);
        g.lineTo(x + 22, y + 48);
        g.moveTo(x + 30, y + 28);
        g.lineTo(x + 54, y + 22);
        g.moveTo(x + 42, y + 42);
        g.lineTo(x + 56, y + 56);
        g.strokePath();
      }
      if (tile.cropGrowth > 8) {
        const stage = tile.cropGrowth / 100;
        const cropColor = stage > 0.78 ? 15252547 : stage > 0.4 ? 8172354 : 5606191;
        const stalkH = Math.max(5, Math.round(stage * 14));
        g.fillStyle(cropColor, 0.96);
        for (let row = 0; row < 3; row++) {
          const ry = y + 15 + row * 18;
          g.fillRoundedRect(x + 9, ry, TILE_BASE - 18, stalkH * 0.65, 3);
        }
        if (stage > 0.78) {
          g.lineStyle(1.5, 16773286, 0.85);
          g.strokeRoundedRect(x + 6, y + 6, TILE_BASE - 12, TILE_BASE - 12, 4);
        }
      }
    }
    syncDynamicSprites() {
      for (const [key, sprite] of this.gateSprites.entries()) {
        const [cStr, rStr] = key.split(",");
        const tile = this.sim.grid[Number(rStr)][Number(cStr)];
        if (tile.gateState === "OPEN") {
          sprite.setFrame(0).clearTint().setAlpha(1);
        } else if (tile.gateState === "DIVERT") {
          sprite.setFrame(1).clearTint().setAlpha(1);
        } else if (tile.gateState === "CLOSED") {
          sprite.setFrame(2).clearTint().setAlpha(1);
        } else {
          sprite.setFrame(0).setTint(7027246).setAlpha(0.75);
        }
      }
      const activeLevees = /* @__PURE__ */ new Set();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.sim.grid[r][c];
          if (tile.hasLevee) {
            const key = `${c},${r}`;
            activeLevees.add(key);
            let img = this.leveeSprites.get(key);
            if (!img) {
              img = this.add.image((c + 0.5) * TILE_BASE, (r + 0.52) * TILE_BASE, "levee_wall").setOrigin(0.5, 0.55).setScale(0.24);
              this.boardContainer.add(img);
              this.leveeSprites.set(key, img);
            }
            img.setAlpha(0.65 + tile.leveeHp / 100 * 0.35);
          }
        }
      }
      for (const [key, img] of this.leveeSprites.entries()) {
        if (!activeLevees.has(key)) {
          img.destroy();
          this.leveeSprites.delete(key);
        }
      }
      const ov = this.sim.overseer;
      const bob = Math.sin(this.animTime * 5.2) * 2.2;
      this.overseerSprite.setPosition(
        (ov.x + 0.5) * TILE_BASE,
        (ov.y + 0.78) * TILE_BASE + bob
      );
      this.overseerSprite.setFlipX(ov.facing < 0);
      const scaleBoost = ov.actionTimer > 0 ? 0.31 : 0.28;
      this.overseerSprite.setScale(scaleBoost);
      const activeCrewIds = /* @__PURE__ */ new Set();
      for (const crew of this.sim.siltCrews) {
        activeCrewIds.add(crew.id);
        let img = this.crewSprites.get(crew.id);
        if (!img) {
          img = this.add.image((crew.col + 0.5) * TILE_BASE, (crew.row + 0.72) * TILE_BASE, "silt_crew").setOrigin(0.5, 0.82).setScale(0.25);
          this.boardContainer.add(img);
          this.crewSprites.set(crew.id, img);
        }
        const digRock = Math.sin(this.animTime * 14 + crew.id) * 0.12;
        img.setRotation(digRock);
      }
      for (const [id, img] of this.crewSprites.entries()) {
        if (!activeCrewIds.has(id)) {
          img.destroy();
          this.crewSprites.delete(id);
        }
      }
      const activeSpearmenIds = /* @__PURE__ */ new Set();
      this.unitHpGfx.clear();
      for (const sp of this.sim.spearmen) {
        activeSpearmenIds.add(sp.id);
        let img = this.spearmanSprites.get(sp.id);
        if (!img) {
          img = this.add.image((sp.col + 0.5) * TILE_BASE, (sp.row + 0.76) * TILE_BASE, "spearman").setOrigin(0.5, 0.84).setScale(0.26);
          this.boardContainer.add(img);
          this.spearmanSprites.set(sp.id, img);
        }
        const lungeX = sp.lungeTimer > 0 ? 7 : 0;
        img.setPosition((sp.col + 0.5) * TILE_BASE + lungeX, (sp.row + 0.76) * TILE_BASE);
        if (sp.hp < sp.maxHp) {
          this.drawMiniBar((sp.col + 0.5) * TILE_BASE, (sp.row + 0.14) * TILE_BASE, sp.hp / sp.maxHp, 7136124);
        }
      }
      for (const [id, img] of this.spearmanSprites.entries()) {
        if (!activeSpearmenIds.has(id)) {
          img.destroy();
          this.spearmanSprites.delete(id);
        }
      }
      const activeRaiderIds = /* @__PURE__ */ new Set();
      for (const r of this.sim.raiders) {
        activeRaiderIds.add(r.id);
        let img = this.raiderSprites.get(r.id);
        if (!img) {
          img = this.add.image((r.x + 0.5) * TILE_BASE, (r.y + 0.74) * TILE_BASE, "raider").setOrigin(0.5, 0.84).setScale(0.26);
          this.boardContainer.add(img);
          this.raiderSprites.set(r.id, img);
        }
        const marchBob = Math.abs(Math.sin(this.animTime * 9 + r.id)) * 3.5;
        img.setPosition((r.x + 0.5) * TILE_BASE, (r.y + 0.74) * TILE_BASE - marchBob);
        img.setFlipX(!r.retreating);
        this.drawMiniBar((r.x + 0.5) * TILE_BASE, (r.y + 0.1) * TILE_BASE, r.hp / r.maxHp, 16734798);
      }
      for (const [id, img] of this.raiderSprites.entries()) {
        if (!activeRaiderIds.has(id)) {
          img.destroy();
          this.raiderSprites.delete(id);
        }
      }
      this.boardContainer.bringToTop(this.zigguratSprite);
      this.boardContainer.bringToTop(this.overseerSprite);
      this.boardContainer.bringToTop(this.unitHpGfx);
      this.boardContainer.bringToTop(this.highlightGfx);
    }
    drawMiniBar(cx, cy, ratio, color) {
      const w = 34;
      const h = 5;
      this.unitHpGfx.fillStyle(1773320, 0.85);
      this.unitHpGfx.fillRect(cx - w / 2 - 1, cy - 1, w + 2, h + 2);
      this.unitHpGfx.fillStyle(color, 1);
      this.unitHpGfx.fillRect(cx - w / 2, cy, w * import_phaser.default.Math.Clamp(ratio, 0, 1), h);
    }
  };

  // src/simulation.ts
  var COSTS = {
    LEVEE_LABOR: 12,
    SILT_LABOR: 10,
    SPEARMAN_LABOR: 18,
    SPEARMAN_BARLEY: 15,
    PAYOFF_BARLEY: 45,
    REPAIR_GATE_LABOR: 10
  };
  var SEASONS = ["SPRING", "SUMMER", "AUTUMN", "WINTER"];
  var SEASON_DURATION_SEC = 20;
  var MAX_YEARS = 4;
  var MAX_SPEARMEN = 6;
  var SEASON_CONFIGS = {
    SPRING: {
      id: "SPRING",
      label: "Spring Flood",
      inflow: 1.24,
      siltRate: 3.1,
      evapRate: 2.2,
      cropMult: 1,
      rivalDemand: 0.42,
      color: "#4de3e8"
    },
    SUMMER: {
      id: "SUMMER",
      label: "Summer Growth",
      inflow: 0.96,
      siltRate: 1.4,
      evapRate: 4.1,
      cropMult: 1.38,
      rivalDemand: 0.48,
      color: "#e6b84c"
    },
    AUTUMN: {
      id: "AUTUMN",
      label: "Autumn Harvest",
      inflow: 0.74,
      siltRate: 0.9,
      evapRate: 3.4,
      cropMult: 1.15,
      rivalDemand: 0.36,
      color: "#d97a36"
    },
    WINTER: {
      id: "WINTER",
      label: "Winter Prep",
      inflow: 0.85,
      siltRate: 0.65,
      evapRate: 1.8,
      cropMult: 0.6,
      rivalDemand: 0.28,
      color: "#88b8d6"
    }
  };
  var WatershedSimulation = class {
    screen = "title";
    victory = false;
    endReason = "";
    paused = false;
    speedMultiplier = 1;
    grid = createInitialGrid();
    overseer = {
      col: 6,
      row: 4,
      targetCol: 6,
      targetRow: 4,
      x: 6,
      y: 4,
      facing: 1,
      actionTimer: 0
    };
    spearmen = [];
    raiders = [];
    siltCrews = [];
    barley = 140;
    totalHarvested = 0;
    labor = 48;
    taxRate = "BALANCED";
    morale = 78;
    // 20..100
    tension = 16;
    // 0..100
    cityIntegrity = 100;
    // 0..100
    highScore = 0;
    year = 1;
    seasonIndex = 0;
    seasonTimer = 0;
    downstreamFlow = 0.65;
    targetFlow = 0.42;
    selectedTool = "SURVEY";
    selectedTile = { col: 6, row: 4 };
    nextEntityId = 1;
    raidCooldown = 14;
    floodWarnCooldown = 0;
    elapsedTotal = 0;
    pendingEvents = [];
    constructor() {
      this.resetWorld("title");
    }
    resetWorld(nextScreen = "playing") {
      this.screen = nextScreen;
      this.victory = false;
      this.endReason = "";
      this.paused = false;
      this.speedMultiplier = 1;
      this.grid = createInitialGrid();
      this.overseer = {
        col: 6,
        row: 4,
        targetCol: 6,
        targetRow: 4,
        x: 6,
        y: 4,
        facing: 1,
        actionTimer: 0
      };
      this.spearmen = [
        {
          id: this.nextEntityId++,
          col: 12,
          row: 2,
          hp: 100,
          maxHp: 100,
          attackCooldown: 0,
          lungeTimer: 0
        }
      ];
      this.raiders = [];
      this.siltCrews = [];
      this.barley = 140;
      this.totalHarvested = 0;
      this.labor = 48;
      this.taxRate = "BALANCED";
      this.morale = 78;
      this.tension = 16;
      this.cityIntegrity = 100;
      this.year = 1;
      this.seasonIndex = 0;
      this.seasonTimer = 0;
      this.downstreamFlow = 0.65;
      this.targetFlow = SEASON_CONFIGS.SPRING.rivalDemand;
      this.selectedTool = "SURVEY";
      this.selectedTile = { col: 6, row: 4 };
      this.raidCooldown = 16;
      this.floodWarnCooldown = 0;
      this.elapsedTotal = 0;
      this.pendingEvents = [];
      if (nextScreen === "playing") {
        this.pushEvent({
          type: "SEASON_CHANGE",
          text: "Year 1 \xB7 Spring Flood \u2014 Tigris & Euphrates surge!"
        });
      }
    }
    get currentSeason() {
      return SEASON_CONFIGS[SEASONS[this.seasonIndex]];
    }
    consumeEvents() {
      if (this.pendingEvents.length === 0) return [];
      const copy = this.pendingEvents;
      this.pendingEvents = [];
      return copy;
    }
    pushEvent(ev) {
      this.pendingEvents.push(ev);
    }
    getTile(col, row) {
      if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
      return this.grid[row][col];
    }
    getScore() {
      const seasonBonus = ((this.year - 1) * 4 + this.seasonIndex) * 75;
      const integrityBonus = Math.round(this.cityIntegrity * 4);
      const peaceBonus = Math.round((100 - this.tension) * 2);
      return Math.max(0, Math.round(this.totalHarvested * 3 + this.barley + seasonBonus + integrityBonus + peaceBonus));
    }
    getSnapshot() {
      const score = this.getScore();
      return {
        screen: this.screen,
        victory: this.victory,
        endReason: this.endReason,
        score,
        highScore: Math.max(this.highScore, score),
        barley: Math.floor(this.barley),
        totalHarvested: Math.floor(this.totalHarvested),
        labor: Math.floor(this.labor),
        taxRate: this.taxRate,
        morale: Math.round(this.morale),
        tension: Math.round(this.tension),
        cityIntegrity: Math.round(this.cityIntegrity),
        year: this.year,
        maxYears: MAX_YEARS,
        season: SEASONS[this.seasonIndex],
        seasonProgress: Math.min(1, this.seasonTimer / SEASON_DURATION_SEC),
        downstreamFlow: Number(this.downstreamFlow.toFixed(2)),
        targetFlow: this.targetFlow,
        selectedTool: this.selectedTool,
        selectedTile: this.selectedTile ? { ...this.selectedTile } : null,
        speedMultiplier: this.speedMultiplier,
        activeRaiders: this.raiders.length,
        spearmanCount: this.spearmen.length,
        lives: Math.max(0, Math.ceil(this.cityIntegrity / 34)),
        player: {
          col: this.overseer.col,
          row: this.overseer.row,
          x: Number(this.overseer.x.toFixed(2)),
          y: Number(this.overseer.y.toFixed(2))
        }
      };
    }
    setTaxRate(rate) {
      this.taxRate = rate;
    }
    selectTool(tool) {
      if (tool === "PAYOFF") {
        this.triggerPayoff();
        return;
      }
      this.selectedTool = tool;
    }
    moveOverseerBy(dCol, dRow) {
      const nc = Math.max(0, Math.min(GRID_COLS - 1, this.overseer.targetCol + dCol));
      const nr = Math.max(0, Math.min(GRID_ROWS - 1, this.overseer.targetRow + dRow));
      this.overseer.targetCol = nc;
      this.overseer.targetRow = nr;
      this.selectedTile = { col: nc, row: nr };
      if (dCol !== 0) this.overseer.facing = dCol > 0 ? 1 : -1;
    }
    triggerPayoff() {
      if (this.screen !== "playing") return false;
      if (this.barley < COSTS.PAYOFF_BARLEY) {
        this.pushEvent({
          type: "FLOOD_WARN",
          text: `Need ${COSTS.PAYOFF_BARLEY} Barley to send tribute!`,
          danger: true
        });
        return false;
      }
      if (this.raiders.length === 0 && this.tension < 20) {
        this.pushEvent({
          type: "PAYOFF",
          text: "Rival city-state is already at peace."
        });
        return false;
      }
      this.barley -= COSTS.PAYOFF_BARLEY;
      this.tension = Math.max(0, this.tension - 38);
      let repelled = 0;
      for (const r of this.raiders) {
        if (!r.retreating) {
          r.retreating = true;
          repelled++;
        }
      }
      this.pushEvent({
        type: "PAYOFF",
        col: 12,
        row: 4,
        value: COSTS.PAYOFF_BARLEY,
        text: repelled > 0 ? `Barley tribute accepted! ${repelled} raiders retreat.` : "Barley tribute eases diplomatic tension."
      });
      return true;
    }
    applyToolAt(col, row) {
      const tile = this.getTile(col, row);
      if (!tile) return false;
      this.selectedTile = { col, row };
      if (col !== this.overseer.targetCol) {
        this.overseer.facing = col > this.overseer.targetCol ? 1 : -1;
      }
      this.overseer.targetCol = col;
      this.overseer.targetRow = row;
      this.overseer.actionTimer = 0.45;
      if (this.screen !== "playing") return true;
      const tool = this.selectedTool;
      if (tool === "SURVEY") {
        return true;
      }
      if (tool === "GATE") {
        if (tile.type !== "GATE" && tile.type !== "FRONTIER_GATE") {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: "Select a Sluice Gate or Frontier Gate to toggle."
          });
          return false;
        }
        if (tile.gateState === "BROKEN") {
          if (this.labor < COSTS.REPAIR_GATE_LABOR) {
            this.pushEvent({
              type: "FLOOD_WARN",
              text: `Need ${COSTS.REPAIR_GATE_LABOR} Labor to repair broken gate!`,
              danger: true
            });
            return false;
          }
          this.labor -= COSTS.REPAIR_GATE_LABOR;
          tile.gateState = "OPEN";
          tile.gateHp = 100;
          this.pushEvent({
            type: "GATE_TOGGLE",
            col,
            row,
            text: "Sluice gate repaired & opened!"
          });
          return true;
        }
        const order = ["OPEN", "DIVERT", "CLOSED"];
        const nextIdx = (order.indexOf(tile.gateState) + 1) % order.length;
        tile.gateState = order[nextIdx];
        this.pushEvent({
          type: "GATE_TOGGLE",
          col,
          row,
          text: `Gate set to ${tile.gateState}`
        });
        return true;
      }
      if (tool === "LEVEE") {
        if (tile.type !== "BANK") {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: "Levee walls can only be built on clay bank tiles."
          });
          return false;
        }
        if (tile.hasLevee && tile.leveeHp >= 95) {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: "This mudbrick levee is already intact."
          });
          return false;
        }
        if (this.labor < COSTS.LEVEE_LABOR) {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: `Need ${COSTS.LEVEE_LABOR} Labor to build a Levee Wall.`,
            danger: true
          });
          return false;
        }
        this.labor -= COSTS.LEVEE_LABOR;
        tile.hasLevee = true;
        tile.leveeHp = 100;
        this.pushEvent({
          type: "LEVEE_BUILT",
          col,
          row,
          text: "Mudbrick Levee fortified!"
        });
        return true;
      }
      if (tool === "SILT_CREW") {
        if (!isWaterTile(tile.type) || tile.type === "RIVER_SOURCE") {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: "Dispatch Silt Crews onto canal or gate tiles."
          });
          return false;
        }
        if (tile.siltWorkRemaining > 0) {
          return false;
        }
        if (this.labor < COSTS.SILT_LABOR) {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: `Need ${COSTS.SILT_LABOR} Labor to dispatch a Silt Crew.`,
            danger: true
          });
          return false;
        }
        this.labor -= COSTS.SILT_LABOR;
        tile.siltWorkRemaining = 2.4;
        this.siltCrews.push({
          id: this.nextEntityId++,
          col,
          row,
          remaining: 2.4,
          duration: 2.4
        });
        this.pushEvent({
          type: "SILT_DISPATCH",
          col,
          row,
          text: "Silt-clearing crew dredging canal!"
        });
        return true;
      }
      if (tool === "SPEARMAN") {
        if (tile.type !== "BANK" && tile.type !== "DESERT") {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: "Station Spearmen on clay banks beside canals."
          });
          return false;
        }
        if (this.spearmen.some((s) => s.col === col && s.row === row)) {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: "A Spearman is already stationed here."
          });
          return false;
        }
        if (this.spearmen.length >= MAX_SPEARMEN) {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: `Maximum ${MAX_SPEARMEN} Spearmen stationed.`
          });
          return false;
        }
        if (this.labor < COSTS.SPEARMAN_LABOR || this.barley < COSTS.SPEARMAN_BARLEY) {
          this.pushEvent({
            type: "FLOOD_WARN",
            text: `Need ${COSTS.SPEARMAN_LABOR} Labor & ${COSTS.SPEARMAN_BARLEY} Barley for a Spearman.`,
            danger: true
          });
          return false;
        }
        this.labor -= COSTS.SPEARMAN_LABOR;
        this.barley -= COSTS.SPEARMAN_BARLEY;
        this.spearmen.push({
          id: this.nextEntityId++,
          col,
          row,
          hp: 100,
          maxHp: 100,
          attackCooldown: 0,
          lungeTimer: 0
        });
        this.pushEvent({
          type: "SPEARMAN_PLACED",
          col,
          row,
          text: "Spearman stationed along canal!"
        });
        return true;
      }
      return false;
    }
    step(rawDt) {
      const dt = Math.min(rawDt, 0.1);
      this.elapsedTotal += dt;
      this.updateOverseer(dt);
      if (this.screen === "title") {
        this.stepAmbientTitle(dt);
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      const simDt = dt * this.speedMultiplier;
      this.updateSeason(simDt);
      this.updateEconomyAndTaxes(simDt);
      this.updateHydraulicsAndSilt(simDt);
      this.updateSiltCrews(simDt);
      this.updateFarms(simDt);
      this.updateDiplomacyAndRaids(simDt);
      this.updateCombat(simDt);
      this.checkWinLoss();
    }
    stepAmbientTitle(dt) {
      const wave = 0.72 + Math.sin(this.elapsedTotal * 1.4) * 0.12;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.grid[r][c];
          if (isWaterTile(t.type)) {
            t.waterLevel = wave;
          }
        }
      }
    }
    updateOverseer(dt) {
      const speed = 7.5;
      const dx = this.overseer.targetCol - this.overseer.x;
      const dy = this.overseer.targetRow - this.overseer.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0.02) {
        const stepDist = Math.min(dist, speed * dt);
        this.overseer.x += dx / dist * stepDist;
        this.overseer.y += dy / dist * stepDist;
        this.overseer.col = Math.round(this.overseer.x);
        this.overseer.row = Math.round(this.overseer.y);
      } else {
        this.overseer.x = this.overseer.targetCol;
        this.overseer.y = this.overseer.targetRow;
        this.overseer.col = this.overseer.targetCol;
        this.overseer.row = this.overseer.targetRow;
      }
      if (this.overseer.actionTimer > 0) {
        this.overseer.actionTimer = Math.max(0, this.overseer.actionTimer - dt);
      }
    }
    updateSeason(dt) {
      this.seasonTimer += dt;
      if (this.seasonTimer >= SEASON_DURATION_SEC) {
        this.seasonTimer -= SEASON_DURATION_SEC;
        this.seasonIndex++;
        if (this.seasonIndex >= SEASONS.length) {
          this.seasonIndex = 0;
          this.year++;
          if (this.year > MAX_YEARS) {
            this.year = MAX_YEARS;
            this.seasonIndex = SEASONS.length - 1;
            this.finishGame(true, "You guided Sumer through four Tigris-Euphrates flood cycles with thriving granaries!");
            return;
          }
        }
        const cfg = this.currentSeason;
        this.targetFlow = cfg.rivalDemand;
        this.pushEvent({
          type: "SEASON_CHANGE",
          text: `Year ${this.year} \xB7 ${cfg.label}${cfg.id === "SPRING" ? " \u2014 Flood surge incoming!" : ""}`,
          danger: cfg.id === "SPRING"
        });
      }
    }
    updateEconomyAndTaxes(dt) {
      const season = this.currentSeason;
      const winterLaborBonus = season.id === "WINTER" ? 1.3 : 1;
      let laborGain = 3.8;
      let barleyTax = 0.25;
      let moraleTarget = 76;
      if (this.taxRate === "LOW") {
        laborGain = 2.2;
        barleyTax = 0;
        moraleTarget = 96;
      } else if (this.taxRate === "HEAVY") {
        laborGain = 6.2;
        barleyTax = 0.85;
        moraleTarget = 42;
      }
      this.labor = Math.min(120, this.labor + laborGain * winterLaborBonus * dt);
      this.morale += (moraleTarget - this.morale) * Math.min(1, dt * 0.18);
      const cityConsumption = 1.05 + this.spearmen.length * 0.24;
      this.barley = Math.max(0, this.barley + (barleyTax - cityConsumption) * dt);
    }
    updateHydraulicsAndSilt(dt) {
      const season = this.currentSeason;
      const surgePulse = season.id === "SPRING" ? 1 + 0.16 * Math.sin(this.elapsedTotal * 1.1) : 1;
      const baseInflow = season.inflow * surgePulse;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          this.grid[r][c].overflowing = false;
        }
      }
      this.grid[1][0].waterLevel = baseInflow;
      this.grid[7][0].waterLevel = baseInflow;
      for (const mainRow of [1, 7]) {
        let flow = baseInflow;
        for (let col = 1; col < GRID_COLS; col++) {
          const tile = this.grid[mainRow][col];
          const siltFactor = 1 - tile.silt / 100 * 0.48;
          let gatePass = 1;
          if (tile.type === "GATE" || tile.type === "FRONTIER_GATE") {
            if (tile.gateState === "CLOSED") gatePass = 0.06;
            else if (tile.gateState === "DIVERT") gatePass = 0.52;
            else if (tile.gateState === "BROKEN") gatePass = 1.15;
          }
          const localHeight = flow * (1 + tile.silt / 100 * 0.42 + (tile.gateState === "CLOSED" ? 0.22 : 0));
          tile.waterLevel += (localHeight - tile.waterLevel) * Math.min(1, dt * 3.5);
          if (tile.type !== "RIVER_SOURCE" && tile.siltWorkRemaining <= 0) {
            const siltAdd = season.siltRate * (0.45 + flow * 0.55) * dt;
            tile.silt = Math.min(100, tile.silt + siltAdd);
          }
          if (tile.waterLevel > 1.38 || tile.silt >= 72 && tile.waterLevel > 0.8) {
            tile.overflowing = true;
          }
          flow = Math.max(0, flow * siltFactor * gatePass * 0.985);
        }
      }
      const crossCols = [3, 7, 10];
      for (const col of crossCols) {
        const northHead = this.grid[1][col].waterLevel;
        const southHead = this.grid[7][col].waterLevel;
        const leftNorth = this.getTile(col - 1, 1);
        const leftSouth = this.getTile(col - 1, 7);
        const divertBoost = (leftNorth?.gateState === "DIVERT" ? 0.28 : 0) + (leftSouth?.gateState === "DIVERT" ? 0.28 : 0);
        for (let row = 2; row <= 6; row++) {
          const tile = this.grid[row][col];
          if (!isWaterTile(tile.type)) continue;
          const distN = row - 1;
          const distS = 7 - row;
          const rawLevel = Math.max(northHead * (1 - distN * 0.1), southHead * (1 - distS * 0.1)) + divertBoost * 0.5;
          const siltBack = rawLevel * (1 + tile.silt / 100 * 0.32);
          tile.waterLevel += (siltBack - tile.waterLevel) * Math.min(1, dt * 3);
          if (tile.siltWorkRemaining <= 0) {
            tile.silt = Math.min(100, tile.silt + season.siltRate * 0.78 * (0.4 + tile.waterLevel * 0.5) * dt);
          }
          if (tile.waterLevel > 1.22 || tile.silt >= 76 && tile.waterLevel > 0.72) {
            tile.overflowing = true;
          }
        }
      }
      for (let col = 4; col <= 9; col++) {
        const tile = this.grid[4][col];
        if (!isWaterTile(tile.type)) continue;
        const left = this.grid[4][col - 1];
        const right = this.grid[4][col + 1];
        let target = Math.max(left.waterLevel, right.waterLevel) * 0.94;
        if (tile.type === "GATE" && tile.gateState === "CLOSED") {
          target *= 0.25;
        }
        tile.waterLevel += (target - tile.waterLevel) * Math.min(1, dt * 3);
        if (tile.siltWorkRemaining <= 0) {
          tile.silt = Math.min(100, tile.silt + season.siltRate * 0.7 * dt);
        }
        if (tile.waterLevel > 1.22 || tile.silt >= 76 && tile.waterLevel > 0.72) {
          tile.overflowing = true;
        }
      }
      const northOut = this.grid[1][13];
      const southOut = this.grid[7][13];
      const gateMult = (t) => t.gateState === "CLOSED" ? 0.05 : t.gateState === "DIVERT" ? 0.55 : 1;
      this.downstreamFlow = (northOut.waterLevel * gateMult(northOut) + southOut.waterLevel * gateMult(southOut)) * 0.5;
      if (this.floodWarnCooldown > 0) this.floodWarnCooldown -= dt;
      let anyFloodThisTick = false;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.grid[r][c];
          if (!tile.overflowing) continue;
          const neighbors = [
            this.getTile(c, r - 1),
            this.getTile(c, r + 1),
            this.getTile(c - 1, r),
            this.getTile(c + 1, r)
          ];
          for (const n of neighbors) {
            if (!n) continue;
            if (n.type === "BANK" && n.hasLevee) {
              n.leveeHp = Math.max(0, n.leveeHp - 4.5 * dt);
              if (n.leveeHp <= 0) {
                n.hasLevee = false;
                this.pushEvent({
                  type: "FLOOD_WARN",
                  col: n.col,
                  row: n.row,
                  text: "A mudbrick levee crumbled under floodwaters!",
                  danger: true
                });
              }
            } else if (n.type === "FARM") {
              n.moisture = Math.min(125, n.moisture + 24 * dt);
              n.flooded = true;
              anyFloodThisTick = true;
            } else if (n.type === "ZIGGURAT") {
              this.cityIntegrity = Math.max(0, this.cityIntegrity - 3.8 * dt);
              anyFloodThisTick = true;
            }
          }
        }
      }
      if (anyFloodThisTick && this.floodWarnCooldown <= 0) {
        this.floodWarnCooldown = 7.5;
        this.pushEvent({
          type: "FLOOD_WARN",
          text: "Silted canals are overflowing! Dispatch Silt Crews or build Levees.",
          danger: true
        });
      }
    }
    updateSiltCrews(dt) {
      for (let i = this.siltCrews.length - 1; i >= 0; i--) {
        const crew = this.siltCrews[i];
        crew.remaining -= dt;
        const tile = this.getTile(crew.col, crew.row);
        if (tile) {
          tile.siltWorkRemaining = Math.max(0, crew.remaining);
          tile.silt = Math.max(0, tile.silt - 38 * dt);
        }
        if (crew.remaining <= 0) {
          if (tile) {
            tile.silt = 0;
            tile.siltWorkRemaining = 0;
            const adj = [
              this.getTile(crew.col - 1, crew.row),
              this.getTile(crew.col + 1, crew.row),
              this.getTile(crew.col, crew.row - 1),
              this.getTile(crew.col, crew.row + 1)
            ];
            for (const a of adj) {
              if (a && isWaterTile(a.type) && a.type !== "RIVER_SOURCE") {
                a.silt = Math.max(0, a.silt - 48);
              }
            }
          }
          this.pushEvent({
            type: "SILT_CLEARED",
            col: crew.col,
            row: crew.row,
            text: "Canal dredged!"
          });
          this.siltCrews.splice(i, 1);
        }
      }
    }
    updateFarms(dt) {
      const season = this.currentSeason;
      const moraleMult = 0.65 + this.morale / 100 * 0.6;
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const tile = this.grid[r][c];
          if (tile.type !== "FARM") continue;
          let irrigation = 0;
          const dirs = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0]
          ];
          for (const [dc, dr] of dirs) {
            const n = this.getTile(c + dc, r + dr);
            if (!n || !isWaterTile(n.type)) continue;
            const divertBonus = n.gateState === "DIVERT" ? 1.85 : n.gateState === "CLOSED" ? 0.35 : 1;
            irrigation += n.waterLevel * divertBonus * 5.2;
          }
          for (const [dc, dr] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) {
            const n = this.getTile(c + dc, r + dr);
            if (n && (n.type === "GATE" || n.type === "CANAL")) {
              const mult = n.gateState === "DIVERT" ? 2.4 : 0.7;
              irrigation += n.waterLevel * mult;
            }
          }
          const drain = tile.flooded ? season.evapRate * 2.2 : season.evapRate;
          tile.moisture = Math.max(0, Math.min(120, tile.moisture + (irrigation - drain) * dt));
          if (tile.moisture > 96) {
            tile.flooded = true;
          } else if (tile.moisture < 84) {
            tile.flooded = false;
          }
          if (tile.flooded) {
            tile.cropGrowth = Math.max(0, tile.cropGrowth - 12 * dt);
          } else if (tile.moisture >= 28 && tile.moisture <= 90) {
            const growthRate = 4.6 * season.cropMult * moraleMult;
            tile.cropGrowth += growthRate * dt;
            if (tile.cropGrowth >= 100) {
              tile.cropGrowth = 8;
              const harvestYield = Math.round((season.id === "AUTUMN" ? 24 : 18) * (0.85 + this.morale / 100 * 0.3));
              this.barley += harvestYield;
              this.totalHarvested += harvestYield;
              this.pushEvent({
                type: "HARVEST",
                col: c,
                row: r,
                value: harvestYield,
                text: `+${harvestYield} Barley`
              });
            }
          } else if (tile.moisture < 24) {
            tile.cropGrowth = Math.max(0, tile.cropGrowth - 4.2 * dt);
          }
        }
      }
    }
    updateDiplomacyAndRaids(dt) {
      const deficit = this.targetFlow - this.downstreamFlow;
      if (deficit > 0.04) {
        this.tension = Math.min(100, this.tension + deficit * 14.5 * dt);
      } else {
        const surplus = Math.min(0.4, -deficit + 0.05);
        this.tension = Math.max(0, this.tension - surplus * 6.5 * dt);
      }
      if (this.raidCooldown > 0) {
        this.raidCooldown -= dt;
      }
      if (this.tension >= 72 && this.raidCooldown <= 0 && this.raiders.length < 4) {
        this.raidCooldown = 22;
        const laneRow = this.year % 2 === 1 ? 1 : 7;
        const count = this.year >= 3 ? 3 : 2;
        for (let i = 0; i < count; i++) {
          this.raiders.push({
            id: this.nextEntityId++,
            x: GRID_COLS - 0.1 + i * 0.55,
            y: laneRow + (i % 2 === 0 ? -0.18 : 0.18),
            laneRow,
            hp: 65 + this.year * 10,
            maxHp: 65 + this.year * 10,
            retreating: false,
            attackCooldown: 0,
            targetCol: GRID_COLS - 1,
            targetRow: laneRow
          });
        }
        this.pushEvent({
          type: "RAID_START",
          col: GRID_COLS - 1,
          row: laneRow,
          text: "Rival raiders march on your frontier gates! Defend or Payoff!",
          danger: true
        });
      }
    }
    updateCombat(dt) {
      for (const sp of this.spearmen) {
        if (sp.attackCooldown > 0) sp.attackCooldown = Math.max(0, sp.attackCooldown - dt);
        if (sp.lungeTimer > 0) sp.lungeTimer = Math.max(0, sp.lungeTimer - dt);
      }
      for (let i = this.raiders.length - 1; i >= 0; i--) {
        const r = this.raiders[i];
        if (r.attackCooldown > 0) r.attackCooldown = Math.max(0, r.attackCooldown - dt);
        if (r.retreating) {
          r.x += 1.65 * dt;
          if (r.x > GRID_COLS + 0.6) {
            this.raiders.splice(i, 1);
          }
          continue;
        }
        let nearestSpearman = null;
        let bestDist = 1.75;
        for (const sp of this.spearmen) {
          const d = Math.hypot(sp.col - r.x, sp.row - r.y);
          if (d < bestDist) {
            bestDist = d;
            nearestSpearman = sp;
          }
        }
        if (nearestSpearman) {
          if (nearestSpearman.attackCooldown <= 0) {
            nearestSpearman.attackCooldown = 0.75;
            nearestSpearman.lungeTimer = 0.25;
            r.hp -= 28;
            this.pushEvent({
              type: "CLASH",
              col: Math.round(r.x),
              row: Math.round(r.y)
            });
          }
          if (r.attackCooldown <= 0) {
            r.attackCooldown = 1.05;
            nearestSpearman.hp -= 12;
          }
          if (nearestSpearman.hp <= 0) {
            this.spearmen = this.spearmen.filter((s) => s.id !== nearestSpearman.id);
          }
          if (r.hp <= 0) {
            this.raiders.splice(i, 1);
            this.tension = Math.max(0, this.tension - 8);
            this.pushEvent({
              type: "RAIDER_DEFEATED",
              col: Math.round(r.x),
              row: Math.round(r.y),
              text: "Raider repelled!"
            });
            continue;
          }
          continue;
        }
        const targetGate = this.findRaiderTarget(r);
        const dx = targetGate.col - r.x;
        const dy = targetGate.row - r.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.35) {
          const moveSpeed = 0.92;
          r.x += dx / dist * moveSpeed * dt;
          r.y += dy / dist * moveSpeed * dt;
        } else {
          if (r.attackCooldown <= 0) {
            r.attackCooldown = 1;
            const targetTile = this.getTile(targetGate.col, targetGate.row);
            if (targetTile && (targetTile.type === "FRONTIER_GATE" || targetTile.type === "GATE")) {
              targetTile.gateHp = Math.max(0, targetTile.gateHp - 26);
              this.pushEvent({
                type: "CLASH",
                col: targetTile.col,
                row: targetTile.row
              });
              if (targetTile.gateHp <= 0) {
                targetTile.gateState = "BROKEN";
                this.cityIntegrity = Math.max(0, this.cityIntegrity - 10);
                this.pushEvent({
                  type: "GATE_BROKEN",
                  col: targetTile.col,
                  row: targetTile.row,
                  text: "Raiders smashed a sluice gate!",
                  danger: true
                });
              }
            } else if (targetTile && targetTile.type === "ZIGGURAT") {
              this.cityIntegrity = Math.max(0, this.cityIntegrity - 12);
              this.barley = Math.max(0, this.barley - 14);
              this.pushEvent({
                type: "CLASH",
                col: targetTile.col,
                row: targetTile.row,
                text: "Raiders pillage the granary!",
                danger: true
              });
            }
          }
        }
      }
    }
    findRaiderTarget(r) {
      const frontier = this.getTile(GRID_COLS - 1, r.laneRow);
      if (frontier && frontier.gateState !== "BROKEN") {
        return { col: frontier.col, row: frontier.row };
      }
      for (const c of [12, 8, 6]) {
        const g = this.getTile(c, r.laneRow);
        if (g && g.type === "GATE" && g.gateState !== "BROKEN") {
          return { col: g.col, row: g.row };
        }
      }
      return { col: 12, row: 4 };
    }
    checkWinLoss() {
      if (this.barley <= 0) {
        this.finishGame(false, "The city barley storehouses ran dry. Famine ended your stewardship.");
        return;
      }
      if (this.cityIntegrity <= 0) {
        this.finishGame(false, "Floodwaters and raiders overwhelmed the ziggurat storehouse.");
        return;
      }
    }
    finishGame(victory, reason) {
      this.screen = "gameover";
      this.victory = victory;
      this.endReason = reason;
      const finalScore = this.getScore();
      if (finalScore > this.highScore) {
        this.highScore = finalScore;
      }
      this.pushEvent({
        type: "GAME_END",
        text: reason,
        danger: !victory
      });
    }
  };

  // src/ui.ts
  var UIController = class {
    sim;
    onStart;
    onRestart;
    topHud = document.getElementById("top-hud");
    bottomHud = document.getElementById("bottom-hud");
    titleOverlay = document.getElementById("title-overlay");
    endOverlay = document.getElementById("end-overlay");
    alertBanner = document.getElementById("alert-banner");
    hudBarley = document.getElementById("hud-barley");
    hudLabor = document.getElementById("hud-labor");
    hudSeason = document.getElementById("hud-season");
    seasonDot = document.getElementById("season-dot");
    hudTensionVal = document.getElementById("hud-tension-val");
    tensionFill = document.getElementById("tension-fill");
    hudIntegrityVal = document.getElementById("hud-integrity-val");
    integrityFill = document.getElementById("integrity-fill");
    inspectorTitle = document.getElementById("inspector-title");
    inspectorBody = document.getElementById("inspector-body");
    titleRecord = document.getElementById("title-record");
    endTitle = document.getElementById("end-title");
    endSubtitle = document.getElementById("end-subtitle");
    endReason = document.getElementById("end-reason");
    endScore = document.getElementById("end-score");
    endHarvested = document.getElementById("end-harvested");
    endYears = document.getElementById("end-years");
    endBest = document.getElementById("end-best");
    btnSpeed = document.getElementById("btn-speed");
    btnMute = document.getElementById("btn-mute");
    toolButtons = [];
    taxButtons = [];
    bannerTimer = null;
    isCoarse = window.matchMedia?.("(pointer: coarse)").matches ?? false;
    lastScreen = "";
    constructor(sim, onStart, onRestart) {
      this.sim = sim;
      this.onStart = onStart;
      this.onRestart = onRestart;
      this.toolButtons = Array.from(document.querySelectorAll(".tool-btn"));
      this.taxButtons = Array.from(document.querySelectorAll("[data-tax]"));
      this.bindControls();
      this.sync();
    }
    bindControls() {
      const startBtn = document.getElementById("start-btn");
      const restartBtn = document.getElementById("restart-btn");
      startBtn.addEventListener("click", () => {
        sumerAudio.unlockAndStartBgm();
        sumerAudio.play("click", 0.7);
        this.onStart();
      });
      restartBtn.addEventListener("click", () => {
        sumerAudio.unlockAndStartBgm();
        sumerAudio.play("click", 0.7);
        this.onRestart();
      });
      for (const btn of this.toolButtons) {
        btn.addEventListener("click", () => {
          sumerAudio.unlockAndStartBgm();
          sumerAudio.play("click", 0.55);
          const tool = btn.dataset.tool;
          this.sim.selectTool(tool);
          this.sync();
        });
      }
      for (const btn of this.taxButtons) {
        btn.addEventListener("click", () => {
          sumerAudio.unlockAndStartBgm();
          sumerAudio.play("click", 0.55);
          const rate = btn.dataset.tax;
          this.sim.setTaxRate(rate);
          this.sync();
        });
      }
      this.btnSpeed.addEventListener("click", () => {
        sumerAudio.play("click", 0.5);
        this.sim.speedMultiplier = this.sim.speedMultiplier === 1 ? 2 : 1;
        this.sync();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = sumerAudio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "SFX";
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing") {
          if (e.key === "Enter" || e.key === " ") {
            if (this.sim.screen === "title") {
              sumerAudio.unlockAndStartBgm();
              this.onStart();
            }
          }
          return;
        }
        const keyMap = {
          "1": "SURVEY",
          "2": "GATE",
          "3": "LEVEE",
          "4": "SILT_CREW",
          "5": "SPEARMAN",
          "6": "PAYOFF"
        };
        if (keyMap[e.key]) {
          this.sim.selectTool(keyMap[e.key]);
          this.sync();
          return;
        }
        if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
          this.sim.moveOverseerBy(0, -1);
        } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
          this.sim.moveOverseerBy(0, 1);
        } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
          this.sim.moveOverseerBy(-1, 0);
        } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
          this.sim.moveOverseerBy(1, 0);
        } else if (e.key === "Enter" || e.key === "e" || e.key === "E") {
          if (this.sim.selectedTile) {
            this.sim.applyToolAt(this.sim.selectedTile.col, this.sim.selectedTile.row);
          }
        } else if (e.key === " ") {
          e.preventDefault();
          this.sim.paused = !this.sim.paused;
          this.showBanner(this.sim.paused ? "Stewardship Paused" : "Stewardship Resumed", false);
        } else if (e.key === "m" || e.key === "M") {
          const muted = sumerAudio.toggleMute();
          this.btnMute.textContent = muted ? "Muted" : "SFX";
        }
        this.sync();
      });
    }
    showBanner(text, danger = false) {
      this.alertBanner.textContent = text;
      this.alertBanner.classList.toggle("danger", danger);
      this.alertBanner.classList.add("visible");
      if (this.bannerTimer !== null) {
        window.clearTimeout(this.bannerTimer);
      }
      this.bannerTimer = window.setTimeout(() => {
        this.alertBanner.classList.remove("visible");
      }, 4200);
    }
    sync() {
      const snap = this.sim.getSnapshot();
      if (snap.screen !== this.lastScreen) {
        this.lastScreen = snap.screen;
        const isPlaying = snap.screen === "playing";
        this.topHud.classList.toggle("hud-hidden", !isPlaying);
        this.bottomHud.classList.toggle("hud-hidden", !isPlaying);
        this.titleOverlay.classList.toggle("hud-hidden", snap.screen !== "title");
        this.endOverlay.classList.toggle("hud-hidden", snap.screen !== "gameover");
        if (snap.screen === "gameover") {
          this.endTitle.textContent = snap.victory ? "STEWARDSHIP COMPLETE" : "STEWARDSHIP ENDED";
          this.endSubtitle.textContent = snap.victory ? "The Canals of Sumer Flourish" : "The Rivers Claimed the Harvest";
          this.endReason.textContent = snap.endReason;
          this.endScore.textContent = String(snap.score);
          this.endHarvested.textContent = `${snap.totalHarvested} Barley`;
          this.endYears.textContent = `${snap.year} / ${snap.maxYears}`;
          this.endBest.textContent = String(snap.highScore);
        }
      }
      if (snap.screen === "title") {
        this.titleRecord.textContent = this.sim.highScore > 0 ? `Best Stewardship Score: ${this.sim.highScore} \xB7 Guide Sumer through 4 flood years.` : "Guide Sumer through 4 flood years to complete your stewardship.";
        return;
      }
      this.hudBarley.textContent = String(snap.barley);
      this.hudBarley.classList.toggle("warn", snap.barley < 35);
      this.hudBarley.classList.toggle("good", snap.barley >= 140);
      this.hudLabor.textContent = String(snap.labor);
      const sCfg = SEASON_CONFIGS[snap.season];
      this.hudSeason.textContent = `Yr ${snap.year}/${snap.maxYears} \xB7 ${sCfg.label}`;
      this.seasonDot.style.backgroundColor = sCfg.color;
      this.hudTensionVal.textContent = `${snap.tension}%`;
      this.tensionFill.style.width = `${snap.tension}%`;
      this.hudIntegrityVal.textContent = `${snap.cityIntegrity}%`;
      this.integrityFill.style.width = `${snap.cityIntegrity}%`;
      this.btnSpeed.textContent = `${snap.speedMultiplier}\xD7`;
      this.btnMute.textContent = sumerAudio.isMuted() ? "Muted" : "SFX";
      for (const btn of this.taxButtons) {
        btn.classList.toggle("active", btn.dataset.tax === snap.taxRate);
      }
      for (const btn of this.toolButtons) {
        const tid = btn.dataset.tool;
        btn.classList.toggle("active", tid === snap.selectedTool);
        if (tid === "PAYOFF") {
          const urgent = (snap.activeRaiders > 0 || snap.tension >= 65) && snap.barley >= COSTS.PAYOFF_BARLEY;
          btn.classList.toggle("payoff-ready", urgent);
        }
      }
      this.updateInspector();
    }
    updateInspector() {
      const sel = this.sim.selectedTile;
      const verb = this.isCoarse ? "Tap" : "Click";
      if (!sel) {
        this.inspectorTitle.textContent = "Overseer's Tablet";
        this.inspectorBody.textContent = `${verb} any tile to survey water flow, canal silt, or barley crops.`;
        return;
      }
      const tile = this.sim.getTile(sel.col, sel.row);
      if (!tile) return;
      if (tile.type === "GATE" || tile.type === "FRONTIER_GATE") {
        const label = tile.type === "FRONTIER_GATE" ? "Frontier Sluice Gate" : "Irrigation Sluice Gate";
        this.inspectorTitle.textContent = `${label} \xB7 ${tile.gateState}`;
        this.inspectorBody.textContent = tile.gateState === "BROKEN" ? `Smashed by raiders! Use Gate tool (${COSTS.REPAIR_GATE_LABOR} Labor) to repair.` : `Flow: ${Math.round(tile.waterLevel * 100)}% \xB7 Silt: ${Math.round(tile.silt)}%. Use Gate tool to cycle Open / Divert / Closed.`;
      } else if (tile.type === "CANAL" || tile.type === "RIVER_SOURCE") {
        this.inspectorTitle.textContent = tile.type === "RIVER_SOURCE" ? "River Headwaters" : `${tile.basin === "UPSTREAM" ? "Upstream" : "Downstream"} Canal`;
        this.inspectorBody.textContent = tile.silt >= 65 ? `Silt: ${Math.round(tile.silt)}% (FLOOD RISK!) \xB7 Dispatch Silt Crew (${COSTS.SILT_LABOR} Labor).` : `Water: ${Math.round(tile.waterLevel * 100)}% \xB7 Silt: ${Math.round(tile.silt)}%. Clear silt before it overflows.`;
      } else if (tile.type === "FARM") {
        const state = tile.flooded ? "FLOODED" : tile.moisture < 24 ? "PARCHED" : tile.cropGrowth > 78 ? "RIPE BARLEY" : "IRRIGATED";
        this.inspectorTitle.textContent = `${tile.basin === "UPSTREAM" ? "Upstream" : "Downstream"} Plot \xB7 ${state}`;
        this.inspectorBody.textContent = `Moisture: ${Math.round(tile.moisture)}% \xB7 Barley: ${Math.round(tile.cropGrowth)}% \xB7 Morale: ${Math.round(this.sim.morale)}%.`;
      } else if (tile.type === "BANK") {
        this.inspectorTitle.textContent = tile.hasLevee ? `Mudbrick Levee (${Math.round(tile.leveeHp)}%)` : "Clay Canal Bank";
        this.inspectorBody.textContent = tile.hasLevee ? "Shields nearby plots & city from canal overflow. Can station a Spearman." : `Build Levee (${COSTS.LEVEE_LABOR} Labor) to block floods, or station a Spearman.`;
      } else if (tile.type === "ZIGGURAT") {
        this.inspectorTitle.textContent = "Ziggurat & Granary Storehouse";
        this.inspectorBody.textContent = `Integrity: ${Math.round(this.sim.cityIntegrity)}% \xB7 Downstream Outflow: ${Math.round(this.sim.downstreamFlow * 100)}% (Treaty: ${Math.round(this.sim.targetFlow * 100)}%).`;
      } else {
        this.inspectorTitle.textContent = "Alluvial Clay Edge";
        this.inspectorBody.textContent = `Tax Morale: ${Math.round(this.sim.morale)}%. Station Spearmen along eastern banks to intercept raiders.`;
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
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const sim = new WatershedSimulation();
    const savedHigh = await loadState("canals_of_sumer_high_score", 0);
    if (Number.isFinite(savedHigh) && savedHigh > 0) {
      sim.highScore = savedHigh;
    }
    void sumerAudio.preload();
    const gameScene = new GameScene();
    const ui = new UIController(
      sim,
      () => {
        sim.resetWorld("playing");
        ui.sync();
      },
      () => {
        sim.resetWorld("playing");
        ui.sync();
      }
    );
    let lastSavedHigh = sim.highScore;
    gameScene.bindSimulation(
      sim,
      () => {
        ui.sync();
        const score = sim.getScore();
        if (score > lastSavedHigh && sim.screen === "gameover") {
          lastSavedHigh = score;
          sim.highScore = score;
          void saveState("canals_of_sumer_high_score", score);
        }
      },
      (text, danger) => {
        ui.showBanner(text, danger);
      }
    );
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        ui.sync();
      },
      pause() {
        sim.paused = true;
      },
      resume() {
        sim.paused = false;
      },
      startGame() {
        sim.resetWorld("playing");
        ui.sync();
      },
      selectTool(tool) {
        sim.selectTool(tool);
        ui.sync();
      },
      applyToolAt(col, row) {
        const ok = sim.applyToolAt(col, row);
        ui.sync();
        return ok;
      },
      setTaxRate(rate) {
        sim.setTaxRate(rate);
        ui.sync();
      },
      triggerPayoff() {
        const ok = sim.triggerPayoff();
        ui.sync();
        return ok;
      }
    };
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#23150c",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        antialias: true
      },
      callbacks: {
        postBoot: (game) => {
          enableTileSpriteHardwareRepeat(game);
        }
      },
      scene: [gameScene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      sim.paused = true;
    });
    phaserGame.canvas?.addEventListener("webglcontextrestored", () => {
      sim.paused = false;
    });
    registerAutoSave(
      () => ({
        canals_of_sumer_high_score: Math.max(sim.highScore, sim.getScore())
      }),
      { intervalMs: 15e3 }
    );
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUdEVUpyci9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9HYW1lU2NlbmUudHMiLCAiLi4vc3JjL21hcExheW91dC50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCByZWdpc3RlckF1dG9TYXZlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IHN1bWVyQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEdhbWVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0dhbWVTY2VuZSc7XG5pbXBvcnQgeyBXYXRlcnNoZWRTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFRheFJhdGUsIFRvb2xJZCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIGFueSk/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJyk7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJyk7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogYW55LCBjdHg6IGFueSwgZ286IGFueSwgZWw6IGFueSkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIG9mZmxpbmUgU3BlY3RyYWwgZm9udHMgc28gY2FudmFzIGxhYmVscyByZW5kZXIgY2xlYW5seVxuICB0cnkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9IGNhdGNoIHtcbiAgICAvLyBpZ25vcmVcbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBXYXRlcnNoZWRTaW11bGF0aW9uKCk7XG5cbiAgLy8gSHlkcmF0ZSBwZXJzaXN0ZW50IGhpZ2ggc2NvcmUgc2FmZWx5IHZpYSBAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtXG4gIGNvbnN0IHNhdmVkSGlnaCA9IGF3YWl0IGxvYWRTdGF0ZTxudW1iZXI+KCdjYW5hbHNfb2Zfc3VtZXJfaGlnaF9zY29yZScsIDApO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHNhdmVkSGlnaCkgJiYgc2F2ZWRIaWdoID4gMCkge1xuICAgIHNpbS5oaWdoU2NvcmUgPSBzYXZlZEhpZ2g7XG4gIH1cblxuICAvLyBLaWNrIG9mZiBhdWRpbyBwcmVsb2FkaW5nIGluIGJhY2tncm91bmQgKHBsYXlzIGFmdGVyIGZpcnN0IHVzZXIgZ2VzdHVyZSlcbiAgdm9pZCBzdW1lckF1ZGlvLnByZWxvYWQoKTtcblxuICBjb25zdCBnYW1lU2NlbmUgPSBuZXcgR2FtZVNjZW5lKCk7XG5cbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKFxuICAgIHNpbSxcbiAgICAoKSA9PiB7XG4gICAgICBzaW0ucmVzZXRXb3JsZCgncGxheWluZycpO1xuICAgICAgdWkuc3luYygpO1xuICAgIH0sXG4gICAgKCkgPT4ge1xuICAgICAgc2ltLnJlc2V0V29ybGQoJ3BsYXlpbmcnKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICApO1xuXG4gIGxldCBsYXN0U2F2ZWRIaWdoID0gc2ltLmhpZ2hTY29yZTtcblxuICBnYW1lU2NlbmUuYmluZFNpbXVsYXRpb24oXG4gICAgc2ltLFxuICAgICgpID0+IHtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICAgIGNvbnN0IHNjb3JlID0gc2ltLmdldFNjb3JlKCk7XG4gICAgICBpZiAoc2NvcmUgPiBsYXN0U2F2ZWRIaWdoICYmIHNpbS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgbGFzdFNhdmVkSGlnaCA9IHNjb3JlO1xuICAgICAgICBzaW0uaGlnaFNjb3JlID0gc2NvcmU7XG4gICAgICAgIHZvaWQgc2F2ZVN0YXRlKCdjYW5hbHNfb2Zfc3VtZXJfaGlnaF9zY29yZScsIHNjb3JlKTtcbiAgICAgIH1cbiAgICB9LFxuICAgICh0ZXh0LCBkYW5nZXIpID0+IHtcbiAgICAgIHVpLnNob3dCYW5uZXIodGV4dCwgZGFuZ2VyKTtcbiAgICB9LFxuICApO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBiZWZvcmUgUGhhc2VyIGJvb3RcbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnJlc2V0V29ybGQoJ3BsYXlpbmcnKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICAgIHNlbGVjdFRvb2wodG9vbDogVG9vbElkKSB7XG4gICAgICBzaW0uc2VsZWN0VG9vbCh0b29sKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICAgIGFwcGx5VG9vbEF0KGNvbDogbnVtYmVyLCByb3c6IG51bWJlcikge1xuICAgICAgY29uc3Qgb2sgPSBzaW0uYXBwbHlUb29sQXQoY29sLCByb3cpO1xuICAgICAgdWkuc3luYygpO1xuICAgICAgcmV0dXJuIG9rO1xuICAgIH0sXG4gICAgc2V0VGF4UmF0ZShyYXRlOiBUYXhSYXRlKSB7XG4gICAgICBzaW0uc2V0VGF4UmF0ZShyYXRlKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICAgIHRyaWdnZXJQYXlvZmYoKSB7XG4gICAgICBjb25zdCBvayA9IHNpbS50cmlnZ2VyUGF5b2ZmKCk7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgICByZXR1cm4gb2s7XG4gICAgfSxcbiAgfTtcblxuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMjMxNTBjJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICB9LFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgcG9zdEJvb3Q6IChnYW1lKSA9PiB7XG4gICAgICAgIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lKTtcbiAgICAgIH0sXG4gICAgfSxcbiAgICBzY2VuZTogW2dhbWVTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIFdlYkdMIGNvbnRleHQgbG9zcyBzYWZlZ3VhcmRcbiAgcGhhc2VyR2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgfSk7XG4gIHBoYXNlckdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gIH0pO1xuXG4gIC8vIEF1dG8tc2F2ZSBoaWdoIHNjb3JlIG9uIHRhYiBjbG9zZSAvIHBlcmlvZGljIGNoZWNrcG9pbnRcbiAgcmVnaXN0ZXJBdXRvU2F2ZShcbiAgICAoKSA9PiAoe1xuICAgICAgY2FuYWxzX29mX3N1bWVyX2hpZ2hfc2NvcmU6IE1hdGgubWF4KHNpbS5oaWdoU2NvcmUsIHNpbS5nZXRTY29yZSgpKSxcbiAgICB9KSxcbiAgICB7IGludGVydmFsTXM6IDE1MDAwIH0sXG4gICk7XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAnZ2F0ZSdcbiAgfCAnYnVpbGQnXG4gIHwgJ3NpbHQnXG4gIHwgJ2hhcnZlc3QnXG4gIHwgJ3JhaWRfaG9ybidcbiAgfCAnY2xhc2gnXG4gIHwgJ3BheW9mZidcbiAgfCAnY2xpY2snXG4gIHwgJ2Zsb29kJztcblxuY29uc3QgU0ZYX1VSTFM6IFJlY29yZDxTZnhLZXksIHN0cmluZz4gPSB7XG4gIGdhdGU6ICdhc3NldHMvYXVkaW8vc2Z4X2dhdGUud2F2JyxcbiAgYnVpbGQ6ICdhc3NldHMvYXVkaW8vc2Z4X2J1aWxkLndhdicsXG4gIHNpbHQ6ICdhc3NldHMvYXVkaW8vc2Z4X3NpbHQud2F2JyxcbiAgaGFydmVzdDogJ2Fzc2V0cy9hdWRpby9zZnhfaGFydmVzdC53YXYnLFxuICByYWlkX2hvcm46ICdhc3NldHMvYXVkaW8vc2Z4X3JhaWRfaG9ybi53YXYnLFxuICBjbGFzaDogJ2Fzc2V0cy9hdWRpby9zZnhfY2xhc2gud2F2JyxcbiAgcGF5b2ZmOiAnYXNzZXRzL2F1ZGlvL3NmeF9wYXlvZmYud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gIGZsb29kOiAnYXNzZXRzL2F1ZGlvL3NmeF9mbG9vZC53YXYnLFxufTtcblxuY29uc3QgQkdNX0tFWSA9ICdiZ21fc3VtZXInO1xuY29uc3QgQkdNX1VSTCA9ICdhc3NldHMvYXVkaW8vYmdtX3N1bWVyLm1wMyc7XG5cbmNsYXNzIFN1bWVyQXVkaW8ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM2LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY4LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdjYW5hbHNfb2Zfc3VtZXJfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMubWFuYWdlci5sb2FkKHtcbiAgICAgIFtCR01fS0VZXTogQkdNX1VSTCxcbiAgICAgIC4uLlNGWF9VUkxTLFxuICAgIH0pO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5tYW5hZ2VyLnBsYXlCZ20oQkdNX0tFWSwgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXkoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDAuNyk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNiB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBzdW1lckF1ZGlvID0gbmV3IFN1bWVyQXVkaW8oKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBzdW1lckF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgR1JJRF9DT0xTLCBHUklEX1JPV1MsIGlzV2F0ZXJUaWxlIH0gZnJvbSAnLi4vbWFwTGF5b3V0JztcbmltcG9ydCB7IFdhdGVyc2hlZFNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFNpbUV2ZW50LCBUaWxlRGF0YSB9IGZyb20gJy4uL3R5cGVzJztcblxuY29uc3QgVElMRV9CQVNFID0gNzI7IC8vIEJhc2Ugd29ybGQgcGl4ZWwgc2l6ZSBwZXIgZ3JpZCBjZWxsIGJlZm9yZSBjYW1lcmEgem9vbVxuXG5pbnRlcmZhY2UgRmxvYXRpbmdQb3B1cCB7XG4gIHRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBhZ2U6IG51bWJlcjtcbiAgbWF4QWdlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IFdhdGVyc2hlZFNpbXVsYXRpb247XG4gIHByaXZhdGUgb25TdGF0ZVN5bmM/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQmFubmVyPzogKHRleHQ6IHN0cmluZywgZGFuZ2VyOiBib29sZWFuKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgYmdUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgYm9hcmRDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHRlcnJhaW5HZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2F0ZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY3JvcEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBoaWdobGlnaHRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSB6aWdndXJhdFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBvdmVyc2VlclNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBnYXRlU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlPigpO1xuICBwcml2YXRlIGxldmVlU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgc3BlYXJtYW5TcHJpdGVzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSByYWlkZXJTcHJpdGVzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBjcmV3U3ByaXRlcyA9IG5ldyBNYXA8bnVtYmVyLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgdW5pdEhwR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHBvcHVwczogRmxvYXRpbmdQb3B1cFtdID0gW107XG5cbiAgcHJpdmF0ZSBib2FyZE9yaWdpblggPSAwO1xuICBwcml2YXRlIGJvYXJkT3JpZ2luWSA9IDA7XG4gIHByaXZhdGUgYm9hcmRTY2FsZSA9IDE7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIGhvdmVyZWRDZWxsOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdHYW1lU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRTaW11bGF0aW9uKFxuICAgIHNpbTogV2F0ZXJzaGVkU2ltdWxhdGlvbixcbiAgICBvblN0YXRlU3luYzogKCkgPT4gdm9pZCxcbiAgICBvbkJhbm5lcjogKHRleHQ6IHN0cmluZywgZGFuZ2VyOiBib29sZWFuKSA9PiB2b2lkLFxuICApOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLm9uU3RhdGVTeW5jID0gb25TdGF0ZVN5bmM7XG4gICAgdGhpcy5vbkJhbm5lciA9IG9uQmFubmVyO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdW1lcl90ZXJyYWluJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9zdW1lcl90ZXJyYWluLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb3ZlcnNlZXInLCAnYXNzZXRzL3Nwcml0ZXMvb3ZlcnNlZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzcGVhcm1hbicsICdhc3NldHMvc3ByaXRlcy9zcGVhcm1hbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JhaWRlcicsICdhc3NldHMvc3ByaXRlcy9yYWlkZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzaWx0X2NyZXcnLCAnYXNzZXRzL3Nwcml0ZXMvc2lsdF9jcmV3LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnemlnZ3VyYXQnLCAnYXNzZXRzL3Nwcml0ZXMvemlnZ3VyYXQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsZXZlZV93YWxsJywgJ2Fzc2V0cy9zcHJpdGVzL2xldmVlX3dhbGwucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdnYXRlX3N0YXRlcycsICdhc3NldHMvc3ByaXRlcy9nYXRlX3N0YXRlc180eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gUmVzZXQgcGVyLWNyZWF0ZSBkaXNwbGF5IG9iamVjdCBtYXBzIHNhZmVseSAoUGhhc2VyIHNpbmdsZXRvbiBzY2VuZSBzYWZlZ3VhcmQpXG4gICAgdGhpcy5nYXRlU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMubGV2ZWVTcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5zcGVhcm1hblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLnJhaWRlclNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmNyZXdTcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5wb3B1cHMgPSBbXTtcbiAgICB0aGlzLmhvdmVyZWRDZWxsID0gbnVsbDtcblxuICAgIC8vIFNlYW1sZXNzIHN1bi1iYWtlZCBjbGF5IHRlcnJhaW4gYmFja2Ryb3BcbiAgICB0aGlzLmJnVGlsZSA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZSgwLCAwLCB0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCwgJ3N1bWVyX3RlcnJhaW4nKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldFRpbnQoMHhkY2I0N2UpO1xuXG4gICAgdGhpcy5ib2FyZENvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKTtcblxuICAgIC8vIExheWVyZWQgZ3JhcGhpY3MgZm9yIE1lc29wb3RhbWlhbiByZWxpZWYgbWFwXG4gICAgdGhpcy50ZXJyYWluR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLndhdGVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLmNyb3BHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuaGlnaGxpZ2h0R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB0aGlzLnVuaXRIcEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG5cbiAgICB0aGlzLmJvYXJkQ29udGFpbmVyLmFkZChbXG4gICAgICB0aGlzLnRlcnJhaW5HZngsXG4gICAgICB0aGlzLndhdGVyR2Z4LFxuICAgICAgdGhpcy5jcm9wR2Z4LFxuICAgIF0pO1xuXG4gICAgLy8gQ3JlYXRlIHN0YXRpYy9zdGF0ZWZ1bCBnYXRlIHNwcml0ZXMgZm9yIGV2ZXJ5IEdBVEUgYW5kIEZST05USUVSX0dBVEVcbiAgICB0aGlzLnJlYnVpbGRTdGF0aWNTcHJpdGVzKCk7XG5cbiAgICAvLyBaaWdndXJhdCAmIEdyYW5hcnkgU2lsb3Mgc3Bhbm5pbmcgKDExLDQpIGFuZCAoMTIsNClcbiAgICBjb25zdCB6aWdYID0gMTIgKiBUSUxFX0JBU0U7XG4gICAgY29uc3QgemlnWSA9IDQuNDUgKiBUSUxFX0JBU0U7XG4gICAgdGhpcy56aWdndXJhdFNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoemlnWCwgemlnWSwgJ3ppZ2d1cmF0JylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjYyKVxuICAgICAgLnNldFNjYWxlKDAuMzYpO1xuICAgIHRoaXMuYm9hcmRDb250YWluZXIuYWRkKHRoaXMuemlnZ3VyYXRTcHJpdGUpO1xuXG4gICAgLy8gU3VtZXJpYW4gSXJyaWdhdGlvbiBPdmVyc2VlciBjYXJyeWluZyByZWVkIHN1cnZleWluZyByb2RcbiAgICB0aGlzLm92ZXJzZWVyU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSg2LjUgKiBUSUxFX0JBU0UsIDQuNSAqIFRJTEVfQkFTRSwgJ292ZXJzZWVyJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjg1KVxuICAgICAgLnNldFNjYWxlKDAuMjgpO1xuICAgIHRoaXMuYm9hcmRDb250YWluZXIuYWRkKHRoaXMub3ZlcnNlZXJTcHJpdGUpO1xuXG4gICAgdGhpcy5ib2FyZENvbnRhaW5lci5hZGQoW3RoaXMudW5pdEhwR2Z4LCB0aGlzLmhpZ2hsaWdodEdmeF0pO1xuXG4gICAgLy8gUml2ZXIgaW5mbG93ICYgcml2YWwgYm9yZGVyIGxhYmVscyBpbnNpZGUgdGhlIGJvYXJkXG4gICAgdGhpcy5hZGRXb3JsZExhYmVscygpO1xuXG4gICAgLy8gUG9pbnRlciBpbnRlcmFjdGlvbiBvbiB0aGUgZ3JpZFxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5zY3JlZW5Ub0NlbGwocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgdGhpcy5ob3ZlcmVkQ2VsbCA9IGNlbGw7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBzdW1lckF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5zY3JlZW5Ub0NlbGwocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgaWYgKGNlbGwpIHtcbiAgICAgICAgdGhpcy5zaW0uYXBwbHlUb29sQXQoY2VsbC5jb2wsIGNlbGwucm93KTtcbiAgICAgICAgdGhpcy5vblN0YXRlU3luYz8uKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBMYXlvdXQgJiByZXNpemUgaGFuZGxpbmdcbiAgICB0aGlzLnVwZGF0ZUxheW91dCgpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9ICgpID0+IHRoaXMudXBkYXRlTGF5b3V0KCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGFkZFdvcmxkTGFiZWxzKCk6IHZvaWQge1xuICAgIGNvbnN0IGxhYmVsU3R5bGU6IFBoYXNlci5UeXBlcy5HYW1lT2JqZWN0cy5UZXh0LlRleHRTdHlsZSA9IHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgY29sb3I6ICcjZjhlYmQyJyxcbiAgICAgIGJhY2tncm91bmRDb2xvcjogJyMyYzFiMTBjYycsXG4gICAgICBwYWRkaW5nOiB7IHg6IDYsIHk6IDIgfSxcbiAgICB9O1xuXG4gICAgY29uc3QgdGlncmlzID0gdGhpcy5hZGQudGV4dCg2LCAxICogVElMRV9CQVNFIC0gMjQsICdUSUdSSVMgXHUyMTkyJywgbGFiZWxTdHlsZSkuc2V0T3JpZ2luKDAsIDApO1xuICAgIGNvbnN0IGV1cGhyYXRlcyA9IHRoaXMuYWRkLnRleHQoNiwgNyAqIFRJTEVfQkFTRSArIFRJTEVfQkFTRSArIDQsICdFVVBIUkFURVMgXHUyMTkyJywgbGFiZWxTdHlsZSkuc2V0T3JpZ2luKDAsIDApO1xuICAgIGNvbnN0IHJpdmFsTm9ydGggPSB0aGlzLmFkZFxuICAgICAgLnRleHQoR1JJRF9DT0xTICogVElMRV9CQVNFIC0gNiwgMSAqIFRJTEVfQkFTRSAtIDI0LCAnVE8gS0lTSEFSIFx1MjE5MicsIHtcbiAgICAgICAgLi4ubGFiZWxTdHlsZSxcbiAgICAgICAgY29sb3I6ICcjZmZkMGE4JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDEsIDApO1xuICAgIGNvbnN0IHJpdmFsU291dGggPSB0aGlzLmFkZFxuICAgICAgLnRleHQoR1JJRF9DT0xTICogVElMRV9CQVNFIC0gNiwgNyAqIFRJTEVfQkFTRSArIFRJTEVfQkFTRSArIDQsICdUTyBLSVNIQVIgXHUyMTkyJywge1xuICAgICAgICAuLi5sYWJlbFN0eWxlLFxuICAgICAgICBjb2xvcjogJyNmZmQwYTgnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMSwgMCk7XG5cbiAgICB0aGlzLmJvYXJkQ29udGFpbmVyLmFkZChbdGlncmlzLCBldXBocmF0ZXMsIHJpdmFsTm9ydGgsIHJpdmFsU291dGhdKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVidWlsZFN0YXRpY1Nwcml0ZXMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuZ2F0ZVNwcml0ZXMudmFsdWVzKCkpIHMuZGVzdHJveSgpO1xuICAgIHRoaXMuZ2F0ZVNwcml0ZXMuY2xlYXIoKTtcblxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdyaWRbcl1bY107XG4gICAgICAgIGlmICh0aWxlLnR5cGUgPT09ICdHQVRFJyB8fCB0aWxlLnR5cGUgPT09ICdGUk9OVElFUl9HQVRFJykge1xuICAgICAgICAgIGNvbnN0IGN4ID0gKGMgKyAwLjUpICogVElMRV9CQVNFO1xuICAgICAgICAgIGNvbnN0IGN5ID0gKHIgKyAwLjU1KSAqIFRJTEVfQkFTRTtcbiAgICAgICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgICAgICAgLnNwcml0ZShjeCwgY3ksICdnYXRlX3N0YXRlcycsIDApXG4gICAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC41NSlcbiAgICAgICAgICAgIC5zZXRTY2FsZSgwLjI3KTtcbiAgICAgICAgICB0aGlzLmJvYXJkQ29udGFpbmVyLmFkZChzcHJpdGUpO1xuICAgICAgICAgIHRoaXMuZ2F0ZVNwcml0ZXMuc2V0KGAke2N9LCR7cn1gLCBzcHJpdGUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVMYXlvdXQoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIHRoaXMuYmdUaWxlLnNldFNpemUodywgaCk7XG5cbiAgICBjb25zdCBjb21wYWN0ID0gdyA8PSA5NjAgfHwgaCA8PSA0ODA7XG4gICAgY29uc3QgdG9wU2FmZSA9IGNvbXBhY3QgPyA1MCA6IDY2O1xuICAgIGNvbnN0IGJvdHRvbVNhZmUgPSBjb21wYWN0ID8gNjQgOiA4NDtcbiAgICBjb25zdCBzaWRlU2FmZSA9IGNvbXBhY3QgPyAxMCA6IDIwO1xuXG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjAwLCB3IC0gc2lkZVNhZmUgKiAyKTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgxNjAsIGggLSB0b3BTYWZlIC0gYm90dG9tU2FmZSk7XG5cbiAgICBjb25zdCBib2FyZFcgPSBHUklEX0NPTFMgKiBUSUxFX0JBU0U7XG4gICAgY29uc3QgYm9hcmRIID0gR1JJRF9ST1dTICogVElMRV9CQVNFO1xuXG4gICAgdGhpcy5ib2FyZFNjYWxlID0gTWF0aC5taW4oYXZhaWxXIC8gYm9hcmRXLCBhdmFpbEggLyBib2FyZEgpO1xuICAgIHRoaXMuYm9hcmRPcmlnaW5YID0gTWF0aC5mbG9vcigodyAtIGJvYXJkVyAqIHRoaXMuYm9hcmRTY2FsZSkgKiAwLjUpO1xuICAgIHRoaXMuYm9hcmRPcmlnaW5ZID0gTWF0aC5mbG9vcih0b3BTYWZlICsgKGF2YWlsSCAtIGJvYXJkSCAqIHRoaXMuYm9hcmRTY2FsZSkgKiAwLjUpO1xuXG4gICAgdGhpcy5ib2FyZENvbnRhaW5lci5zZXRQb3NpdGlvbih0aGlzLmJvYXJkT3JpZ2luWCwgdGhpcy5ib2FyZE9yaWdpblkpO1xuICAgIHRoaXMuYm9hcmRDb250YWluZXIuc2V0U2NhbGUodGhpcy5ib2FyZFNjYWxlKTtcbiAgfVxuXG4gIHByaXZhdGUgc2NyZWVuVG9DZWxsKHB4OiBudW1iZXIsIHB5OiBudW1iZXIpOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHwgbnVsbCB7XG4gICAgY29uc3QgbHggPSAocHggLSB0aGlzLmJvYXJkT3JpZ2luWCkgLyB0aGlzLmJvYXJkU2NhbGU7XG4gICAgY29uc3QgbHkgPSAocHkgLSB0aGlzLmJvYXJkT3JpZ2luWSkgLyB0aGlzLmJvYXJkU2NhbGU7XG4gICAgY29uc3QgY29sID0gTWF0aC5mbG9vcihseCAvIFRJTEVfQkFTRSk7XG4gICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcihseSAvIFRJTEVfQkFTRSk7XG4gICAgaWYgKGNvbCA8IDAgfHwgY29sID49IEdSSURfQ09MUyB8fCByb3cgPCAwIHx8IHJvdyA+PSBHUklEX1JPV1MpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGNvbCwgcm93IH07XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wOCk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIHRoaXMuc2ltLnN0ZXAoZHQpO1xuICAgIHRoaXMuaGFuZGxlU2ltRXZlbnRzKHRoaXMuc2ltLmNvbnN1bWVFdmVudHMoKSk7XG5cbiAgICB0aGlzLnJlbmRlckJvYXJkKCk7XG4gICAgdGhpcy5zeW5jRHluYW1pY1Nwcml0ZXMoKTtcbiAgICB0aGlzLnVwZGF0ZVBvcHVwcyhkdCk7XG4gICAgdGhpcy5vblN0YXRlU3luYz8uKCk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVNpbUV2ZW50cyhldmVudHM6IFNpbUV2ZW50W10pOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGV2IG9mIGV2ZW50cykge1xuICAgICAgc3dpdGNoIChldi50eXBlKSB7XG4gICAgICAgIGNhc2UgJ0hBUlZFU1QnOlxuICAgICAgICAgIHN1bWVyQXVkaW8ucGxheSgnaGFydmVzdCcsIDAuNTUpO1xuICAgICAgICAgIGlmIChldi5jb2wgIT09IHVuZGVmaW5lZCAmJiBldi5yb3cgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdGhpcy5zcGF3blBvcHVwKGV2LmNvbCwgZXYucm93LCBldi50ZXh0ID8/ICcrQmFybGV5JywgJyNmZmUxN2QnKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ0dBVEVfVE9HR0xFJzpcbiAgICAgICAgICBzdW1lckF1ZGlvLnBsYXkoJ2dhdGUnLCAwLjcyKTtcbiAgICAgICAgICBpZiAoZXYuY29sICE9PSB1bmRlZmluZWQgJiYgZXYucm93ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Qb3B1cChldi5jb2wsIGV2LnJvdywgZXYudGV4dCA/PyAnR2F0ZScsICcjN2RlZWZmJyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdMRVZFRV9CVUlMVCc6XG4gICAgICAgICAgc3VtZXJBdWRpby5wbGF5KCdidWlsZCcsIDAuNzUpO1xuICAgICAgICAgIGlmIChldi5jb2wgIT09IHVuZGVmaW5lZCAmJiBldi5yb3cgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdGhpcy5zcGF3blBvcHVwKGV2LmNvbCwgZXYucm93LCAnTGV2ZWUgQnVpbHQnLCAnI2YzZDVhNScpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnU0lMVF9ESVNQQVRDSCc6XG4gICAgICAgICAgc3VtZXJBdWRpby5wbGF5KCdzaWx0JywgMC42NSk7XG4gICAgICAgICAgaWYgKGV2LmNvbCAhPT0gdW5kZWZpbmVkICYmIGV2LnJvdyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduUG9wdXAoZXYuY29sLCBldi5yb3csICdEcmVkZ2luZy4uLicsICcjOWJlM2RlJyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdTSUxUX0NMRUFSRUQnOlxuICAgICAgICAgIHN1bWVyQXVkaW8ucGxheSgnc2lsdCcsIDAuNTUpO1xuICAgICAgICAgIGlmIChldi5jb2wgIT09IHVuZGVmaW5lZCAmJiBldi5yb3cgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdGhpcy5zcGF3blBvcHVwKGV2LmNvbCwgZXYucm93LCAnU2lsdCBDbGVhcmVkIScsICcjN2RlZWZmJyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdTUEVBUk1BTl9QTEFDRUQnOlxuICAgICAgICAgIHN1bWVyQXVkaW8ucGxheSgnYnVpbGQnLCAwLjY1KTtcbiAgICAgICAgICBpZiAoZXYuY29sICE9PSB1bmRlZmluZWQgJiYgZXYucm93ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25Qb3B1cChldi5jb2wsIGV2LnJvdywgJ1NwZWFybWFuIFJlYWR5JywgJyNmN2M4NzMnKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIGNhc2UgJ1JBSURfU1RBUlQnOlxuICAgICAgICAgIHN1bWVyQXVkaW8ucGxheSgncmFpZF9ob3JuJywgMC44KTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnQ0xBU0gnOlxuICAgICAgICAgIHN1bWVyQXVkaW8ucGxheSgnY2xhc2gnLCAwLjU4KTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnUkFJREVSX0RFRkVBVEVEJzpcbiAgICAgICAgICBzdW1lckF1ZGlvLnBsYXkoJ2NsYXNoJywgMC42NSk7XG4gICAgICAgICAgaWYgKGV2LmNvbCAhPT0gdW5kZWZpbmVkICYmIGV2LnJvdyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduUG9wdXAoZXYuY29sLCBldi5yb3csICdSZXBlbGxlZCEnLCAnI2E2ZTM3NicpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnR0FURV9CUk9LRU4nOlxuICAgICAgICAgIHN1bWVyQXVkaW8ucGxheSgnZmxvb2QnLCAwLjgpO1xuICAgICAgICAgIGlmIChldi5jb2wgIT09IHVuZGVmaW5lZCAmJiBldi5yb3cgIT09IHVuZGVmaW5lZCkge1xuICAgICAgICAgICAgdGhpcy5zcGF3blBvcHVwKGV2LmNvbCwgZXYucm93LCAnR2F0ZSBTbWFzaGVkIScsICcjZmY3NjY2Jyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdQQVlPRkYnOlxuICAgICAgICAgIHN1bWVyQXVkaW8ucGxheSgncGF5b2ZmJywgMC43NSk7XG4gICAgICAgICAgaWYgKGV2LmNvbCAhPT0gdW5kZWZpbmVkICYmIGV2LnJvdyAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICB0aGlzLnNwYXduUG9wdXAoZXYuY29sLCBldi5yb3csICdUcmlidXRlIFNlbnQnLCAnI2ZmZTE3ZCcpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBicmVhaztcbiAgICAgICAgY2FzZSAnRkxPT0RfV0FSTic6XG4gICAgICAgICAgaWYgKGV2LmRhbmdlcikgc3VtZXJBdWRpby5wbGF5KCdmbG9vZCcsIDAuNTIpO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICBjYXNlICdTRUFTT05fQ0hBTkdFJzpcbiAgICAgICAgICBpZiAoZXYuZGFuZ2VyKSBzdW1lckF1ZGlvLnBsYXkoJ2Zsb29kJywgMC42KTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBicmVhaztcbiAgICAgIH1cblxuICAgICAgaWYgKGV2LnRleHQgJiYgZXYudHlwZSAhPT0gJ0hBUlZFU1QnICYmIGV2LnR5cGUgIT09ICdHQVRFX1RPR0dMRScgJiYgZXYudHlwZSAhPT0gJ1NJTFRfQ0xFQVJFRCcpIHtcbiAgICAgICAgdGhpcy5vbkJhbm5lcj8uKGV2LnRleHQsIEJvb2xlYW4oZXYuZGFuZ2VyKSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blBvcHVwKGNvbDogbnVtYmVyLCByb3c6IG51bWJlciwgbGFiZWw6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHggPSAoY29sICsgMC41KSAqIFRJTEVfQkFTRTtcbiAgICBjb25zdCB5ID0gKHJvdyArIDAuMjUpICogVElMRV9CQVNFO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMjMxNTBjJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIHRoaXMuYm9hcmRDb250YWluZXIuYWRkKHR4dCk7XG4gICAgdGhpcy5wb3B1cHMucHVzaCh7IHRleHQ6IHR4dCwgYWdlOiAwLCBtYXhBZ2U6IDEuMjUgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBvcHVwcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMucG9wdXBzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wb3B1cHNbaV07XG4gICAgICBwLmFnZSArPSBkdDtcbiAgICAgIHAudGV4dC55IC09IDI2ICogZHQ7XG4gICAgICBwLnRleHQuc2V0QWxwaGEoTWF0aC5tYXgoMCwgMSAtIHAuYWdlIC8gcC5tYXhBZ2UpKTtcbiAgICAgIGlmIChwLmFnZSA+PSBwLm1heEFnZSkge1xuICAgICAgICBwLnRleHQuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnBvcHVwcy5zcGxpY2UoaSwgMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCb2FyZCgpOiB2b2lkIHtcbiAgICBjb25zdCB0ZyA9IHRoaXMudGVycmFpbkdmeDtcbiAgICBjb25zdCB3ZyA9IHRoaXMud2F0ZXJHZng7XG4gICAgY29uc3QgY2cgPSB0aGlzLmNyb3BHZng7XG4gICAgY29uc3QgaGcgPSB0aGlzLmhpZ2hsaWdodEdmeDtcblxuICAgIHRnLmNsZWFyKCk7XG4gICAgd2cuY2xlYXIoKTtcbiAgICBjZy5jbGVhcigpO1xuICAgIGhnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBib2FyZFcgPSBHUklEX0NPTFMgKiBUSUxFX0JBU0U7XG4gICAgY29uc3QgYm9hcmRIID0gR1JJRF9ST1dTICogVElMRV9CQVNFO1xuXG4gICAgLy8gQ2FydmVkIGNsYXkgdGFibGV0IGJvcmRlciBmcmFtZSBhcm91bmQgdGhlIHdhdGVyc2hlZFxuICAgIHRnLmZpbGxTdHlsZSgweDJjMWIxMCwgMC41OCk7XG4gICAgdGcuZmlsbFJvdW5kZWRSZWN0KC0xMCwgLTEwLCBib2FyZFcgKyAyMCwgYm9hcmRIICsgMjAsIDE0KTtcbiAgICB0Zy5saW5lU3R5bGUoMywgMHhkOWE1NjYsIDAuOSk7XG4gICAgdGcuc3Ryb2tlUm91bmRlZFJlY3QoLTgsIC04LCBib2FyZFcgKyAxNiwgYm9hcmRIICsgMTYsIDEyKTtcblxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdyaWRbcl1bY107XG4gICAgICAgIGNvbnN0IHggPSBjICogVElMRV9CQVNFO1xuICAgICAgICBjb25zdCB5ID0gciAqIFRJTEVfQkFTRTtcblxuICAgICAgICB0aGlzLmRyYXdCYXNlVGlsZSh0ZywgdGlsZSwgeCwgeSk7XG5cbiAgICAgICAgaWYgKGlzV2F0ZXJUaWxlKHRpbGUudHlwZSkpIHtcbiAgICAgICAgICB0aGlzLmRyYXdXYXRlclRpbGUod2csIHRpbGUsIHgsIHkpO1xuICAgICAgICB9IGVsc2UgaWYgKHRpbGUudHlwZSA9PT0gJ0ZBUk0nKSB7XG4gICAgICAgICAgdGhpcy5kcmF3RmFybVRpbGUoY2csIHRpbGUsIHgsIHkpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRHJhdyBob3ZlciAmIHNlbGVjdGlvbiBoaWdobGlnaHRzXG4gICAgaWYgKHRoaXMuaG92ZXJlZENlbGwgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGNvbnN0IGh4ID0gdGhpcy5ob3ZlcmVkQ2VsbC5jb2wgKiBUSUxFX0JBU0U7XG4gICAgICBjb25zdCBoeSA9IHRoaXMuaG92ZXJlZENlbGwucm93ICogVElMRV9CQVNFO1xuICAgICAgaGcubGluZVN0eWxlKDMsIDB4ZmZmMGMyLCAwLjcpO1xuICAgICAgaGcuc3Ryb2tlUm91bmRlZFJlY3QoaHggKyAyLCBoeSArIDIsIFRJTEVfQkFTRSAtIDQsIFRJTEVfQkFTRSAtIDQsIDYpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNpbS5zZWxlY3RlZFRpbGUgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIGNvbnN0IHN4ID0gdGhpcy5zaW0uc2VsZWN0ZWRUaWxlLmNvbCAqIFRJTEVfQkFTRTtcbiAgICAgIGNvbnN0IHN5ID0gdGhpcy5zaW0uc2VsZWN0ZWRUaWxlLnJvdyAqIFRJTEVfQkFTRTtcbiAgICAgIGhnLmxpbmVTdHlsZSgzLjUsIDB4NWNlMWU2LCAwLjk1KTtcbiAgICAgIGhnLnN0cm9rZVJvdW5kZWRSZWN0KHN4ICsgMiwgc3kgKyAyLCBUSUxFX0JBU0UgLSA0LCBUSUxFX0JBU0UgLSA0LCA2KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdCYXNlVGlsZShnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsIHRpbGU6IFRpbGVEYXRhLCB4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHBhZCA9IDE7XG4gICAgaWYgKHRpbGUudHlwZSA9PT0gJ0RFU0VSVCcpIHtcbiAgICAgIGcuZmlsbFN0eWxlKDB4YzU4ZDRkLCAwLjg1KTtcbiAgICAgIGcuZmlsbFJlY3QoeCArIHBhZCwgeSArIHBhZCwgVElMRV9CQVNFIC0gcGFkICogMiwgVElMRV9CQVNFIC0gcGFkICogMik7XG4gICAgfSBlbHNlIGlmICh0aWxlLnR5cGUgPT09ICdCQU5LJykge1xuICAgICAgZy5maWxsU3R5bGUoMHhkMzljNWQsIDAuOTIpO1xuICAgICAgZy5maWxsUmVjdCh4ICsgcGFkLCB5ICsgcGFkLCBUSUxFX0JBU0UgLSBwYWQgKiAyLCBUSUxFX0JBU0UgLSBwYWQgKiAyKTtcbiAgICAgIC8vIFN1YnRsZSByZWxpZWYgYmV2ZWwgb24gYmFua3NcbiAgICAgIGcubGluZVN0eWxlKDEsIDB4NmI0MTIzLCAwLjM1KTtcbiAgICAgIGcuc3Ryb2tlUmVjdCh4ICsgMiwgeSArIDIsIFRJTEVfQkFTRSAtIDQsIFRJTEVfQkFTRSAtIDQpO1xuICAgIH0gZWxzZSBpZiAodGlsZS50eXBlID09PSAnWklHR1VSQVQnKSB7XG4gICAgICBnLmZpbGxTdHlsZSgweGI5N2I0MiwgMC45Nik7XG4gICAgICBnLmZpbGxSZWN0KHgsIHksIFRJTEVfQkFTRSwgVElMRV9CQVNFKTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4ZTZiODRjLCAwLjY1KTtcbiAgICAgIGcuc3Ryb2tlUmVjdCh4ICsgMiwgeSArIDIsIFRJTEVfQkFTRSAtIDQsIFRJTEVfQkFTRSAtIDQpO1xuICAgIH0gZWxzZSBpZiAodGlsZS50eXBlID09PSAnRkFSTScpIHtcbiAgICAgIC8vIEJhc2Ugc29pbCBjb2xvciBkZXBlbmRzIG9uIG1vaXN0dXJlOiBjcmFja2VkIHBhcmNoZWQgb2NocmUgLT4gcmljaCBkYXJrIGNsYXkgLT4gZmxvb2RlZCBtdWRcbiAgICAgIGxldCBzb2lsQ29sb3IgPSAweGI1ODA0ZDsgLy8gcGFyY2hlZFxuICAgICAgaWYgKHRpbGUuZmxvb2RlZCkgc29pbENvbG9yID0gMHgzYjZlNzg7XG4gICAgICBlbHNlIGlmICh0aWxlLm1vaXN0dXJlID49IDMwKSBzb2lsQ29sb3IgPSAweDdjNTUzMTsgLy8gbW9pc3QgZmVydGlsZSBsb2FtXG4gICAgICBlbHNlIGlmICh0aWxlLm1vaXN0dXJlID49IDIwKSBzb2lsQ29sb3IgPSAweDk5NmEzZDtcbiAgICAgIGcuZmlsbFN0eWxlKHNvaWxDb2xvciwgMC45NSk7XG4gICAgICBnLmZpbGxSb3VuZGVkUmVjdCh4ICsgMiwgeSArIDIsIFRJTEVfQkFTRSAtIDQsIFRJTEVfQkFTRSAtIDQsIDUpO1xuICAgICAgZy5saW5lU3R5bGUoMS41LCAweDRiMmUxOSwgMC41NSk7XG4gICAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KHggKyAyLCB5ICsgMiwgVElMRV9CQVNFIC0gNCwgVElMRV9CQVNFIC0gNCwgNSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIENhcnZlZCBzdG9uZS9jbGF5IGNhbmFsIGJlZCB1bmRlcm5lYXRoIHdhdGVyXG4gICAgICBnLmZpbGxTdHlsZSgweDRiMzMyMSwgMC45NSk7XG4gICAgICBnLmZpbGxSZWN0KHgsIHksIFRJTEVfQkFTRSwgVElMRV9CQVNFKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdXYXRlclRpbGUoZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLCB0aWxlOiBUaWxlRGF0YSwgeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBsZXZlbCA9IFBoYXNlci5NYXRoLkNsYW1wKHRpbGUud2F0ZXJMZXZlbCwgMCwgMS40KTtcbiAgICBjb25zdCBtYXJnaW4gPSA1O1xuICAgIGNvbnN0IGlubmVyID0gVElMRV9CQVNFIC0gbWFyZ2luICogMjtcblxuICAgIC8vIFR1cnF1b2lzZSB3YXRlciBmaWxsIChkZWVwZXIgbGFwaXMgd2hlbiBmdWxsLCBtdWRkeSBvY2hyZSB0aW50IGFzIHNpbHQgYnVpbGRzKVxuICAgIGNvbnN0IHdhdGVyQ29sb3IgPSB0aWxlLm92ZXJmbG93aW5nXG4gICAgICA/IDB4M2FkMWQ2XG4gICAgICA6IGxldmVsID4gMC43NVxuICAgICAgICA/IDB4MjQ5NmFkXG4gICAgICAgIDogbGV2ZWwgPiAwLjNcbiAgICAgICAgICA/IDB4MmQ4MTk0XG4gICAgICAgICAgOiAweDVjNjg1ZTtcblxuICAgIGcuZmlsbFN0eWxlKHdhdGVyQ29sb3IsIDAuOTQpO1xuICAgIGcuZmlsbFJlY3QoeCArIG1hcmdpbiwgeSArIG1hcmdpbiwgaW5uZXIsIGlubmVyKTtcblxuICAgIC8vIENvbm5lY3Qgc21vb3RobHkgdG8gYWRqYWNlbnQgd2F0ZXIgdGlsZXMgc28gY2FuYWxzIHJlYWQgYXMgY29udGludW91cyB0dXJxdW9pc2Ugd2F0ZXJ3YXlzXG4gICAgY29uc3QgYWRqID0gW1xuICAgICAgeyBkYzogMSwgZHI6IDAsIHJ4OiB4ICsgVElMRV9CQVNFIC0gbWFyZ2luLCByeTogeSArIG1hcmdpbiwgcnc6IG1hcmdpbiArIDEsIHJoOiBpbm5lciB9LFxuICAgICAgeyBkYzogLTEsIGRyOiAwLCByeDogeCAtIDEsIHJ5OiB5ICsgbWFyZ2luLCBydzogbWFyZ2luICsgMSwgcmg6IGlubmVyIH0sXG4gICAgICB7IGRjOiAwLCBkcjogMSwgcng6IHggKyBtYXJnaW4sIHJ5OiB5ICsgVElMRV9CQVNFIC0gbWFyZ2luLCBydzogaW5uZXIsIHJoOiBtYXJnaW4gKyAxIH0sXG4gICAgICB7IGRjOiAwLCBkcjogLTEsIHJ4OiB4ICsgbWFyZ2luLCByeTogeSAtIDEsIHJ3OiBpbm5lciwgcmg6IG1hcmdpbiArIDEgfSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgYSBvZiBhZGopIHtcbiAgICAgIGNvbnN0IG4gPSB0aGlzLnNpbS5nZXRUaWxlKHRpbGUuY29sICsgYS5kYywgdGlsZS5yb3cgKyBhLmRyKTtcbiAgICAgIGlmIChuICYmIGlzV2F0ZXJUaWxlKG4udHlwZSkpIHtcbiAgICAgICAgZy5maWxsUmVjdChhLnJ4LCBhLnJ5LCBhLnJ3LCBhLnJoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBbmltYXRlZCBmbG93aW5nIGN1cnJlbnQgbGluZXMgKG1vdmluZyBlYXN0KVxuICAgIGlmIChsZXZlbCA+IDAuMikge1xuICAgICAgY29uc3QgZmxvd1NwZWVkID0gdGlsZS5nYXRlU3RhdGUgPT09ICdDTE9TRUQnID8gNiA6IDI2ICsgbGV2ZWwgKiAyMjtcbiAgICAgIGNvbnN0IG9mZnNldCA9ICh0aGlzLmFuaW1UaW1lICogZmxvd1NwZWVkICsgdGlsZS5jb2wgKiAxNyArIHRpbGUucm93ICogMTMpICUgKGlubmVyIC0gMTApO1xuICAgICAgZy5saW5lU3R5bGUoMiwgMHg4ZWYyZjUsIDAuNTUpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKHggKyBtYXJnaW4gKyBvZmZzZXQsIHkgKyBUSUxFX0JBU0UgKiAwLjM2KTtcbiAgICAgIGcubGluZVRvKHggKyBtYXJnaW4gKyBNYXRoLm1pbihpbm5lciAtIDIsIG9mZnNldCArIDE0KSwgeSArIFRJTEVfQkFTRSAqIDAuMzYpO1xuICAgICAgZy5tb3ZlVG8oeCArIG1hcmdpbiArICgob2Zmc2V0ICsgMjIpICUgKGlubmVyIC0gMTApKSwgeSArIFRJTEVfQkFTRSAqIDAuNjQpO1xuICAgICAgZy5saW5lVG8oeCArIG1hcmdpbiArIE1hdGgubWluKGlubmVyIC0gMiwgKChvZmZzZXQgKyAyMikgJSAoaW5uZXIgLSAxMCkpICsgMTIpLCB5ICsgVElMRV9CQVNFICogMC42NCk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyBTaWx0IHNlZGltZW50IGJ1aWxkdXAgb3ZlcmxheSAobXVkZHkgb2NocmUtYnJvd24gYmFycyBhbG9uZyBjYW5hbCBiYW5rcylcbiAgICBpZiAodGlsZS5zaWx0ID4gMTgpIHtcbiAgICAgIGNvbnN0IHNpbHRBbHBoYSA9IFBoYXNlci5NYXRoLkNsYW1wKCh0aWxlLnNpbHQgLSAxNSkgLyA4NSwgMC4xNSwgMC44OCk7XG4gICAgICBjb25zdCBzaWx0VGhpY2sgPSBNYXRoLnJvdW5kKCh0aWxlLnNpbHQgLyAxMDApICogMTYpO1xuICAgICAgZy5maWxsU3R5bGUoMHg4YzVhMmIsIHNpbHRBbHBoYSk7XG4gICAgICBnLmZpbGxSZWN0KHggKyBtYXJnaW4sIHkgKyBtYXJnaW4sIGlubmVyLCBzaWx0VGhpY2spO1xuICAgICAgZy5maWxsUmVjdCh4ICsgbWFyZ2luLCB5ICsgVElMRV9CQVNFIC0gbWFyZ2luIC0gc2lsdFRoaWNrLCBpbm5lciwgc2lsdFRoaWNrKTtcblxuICAgICAgLy8gSGlnaCBzaWx0IHdhcm5pbmcgb3V0bGluZVxuICAgICAgaWYgKHRpbGUuc2lsdCA+PSA2OCkge1xuICAgICAgICBjb25zdCBwdWxzZSA9IDAuNDUgKyAwLjQ1ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDcpO1xuICAgICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4ZmY4YzQyLCBwdWxzZSk7XG4gICAgICAgIGcuc3Ryb2tlUmVjdCh4ICsgNCwgeSArIDQsIFRJTEVfQkFTRSAtIDgsIFRJTEVfQkFTRSAtIDgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE92ZXJmbG93IHNwbGFzaCBoYWxvXG4gICAgaWYgKHRpbGUub3ZlcmZsb3dpbmcpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC4zNSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogOSk7XG4gICAgICBnLmxpbmVTdHlsZSgzLCAweDdkZjlmZiwgcHVsc2UpO1xuICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdCh4ICsgMSwgeSArIDEsIFRJTEVfQkFTRSAtIDIsIFRJTEVfQkFTRSAtIDIsIDYpO1xuICAgIH1cblxuICAgIC8vIEdhdGUgc3RhdHVzIGluZGljYXRvciBiYWRnZSByaW5nXG4gICAgaWYgKHRpbGUudHlwZSA9PT0gJ0dBVEUnIHx8IHRpbGUudHlwZSA9PT0gJ0ZST05USUVSX0dBVEUnKSB7XG4gICAgICBjb25zdCBiYWRnZUNvbG9yID1cbiAgICAgICAgdGlsZS5nYXRlU3RhdGUgPT09ICdPUEVOJ1xuICAgICAgICAgID8gMHg0ZGUzZThcbiAgICAgICAgICA6IHRpbGUuZ2F0ZVN0YXRlID09PSAnRElWRVJUJ1xuICAgICAgICAgICAgPyAweGY0YzU0MlxuICAgICAgICAgICAgOiB0aWxlLmdhdGVTdGF0ZSA9PT0gJ0NMT1NFRCdcbiAgICAgICAgICAgICAgPyAweGUwNTI0NlxuICAgICAgICAgICAgICA6IDB4M2IyMzE2O1xuICAgICAgZy5maWxsU3R5bGUoYmFkZ2VDb2xvciwgMC45Mik7XG4gICAgICBnLmZpbGxDaXJjbGUoeCArIFRJTEVfQkFTRSAtIDEyLCB5ICsgMTIsIDcpO1xuICAgICAgZy5saW5lU3R5bGUoMS41LCAweDIzMTUwYywgMSk7XG4gICAgICBnLnN0cm9rZUNpcmNsZSh4ICsgVElMRV9CQVNFIC0gMTIsIHkgKyAxMiwgNyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RmFybVRpbGUoZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLCB0aWxlOiBUaWxlRGF0YSwgeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGlsZS5mbG9vZGVkKSB7XG4gICAgICAvLyBGbG9vZGVkIG11ZGR5IHR1cnF1b2lzZSB3YXRlciBzaGVlblxuICAgICAgZy5maWxsU3R5bGUoMHgyY2EzYjUsIDAuNTgpO1xuICAgICAgZy5maWxsUm91bmRlZFJlY3QoeCArIDUsIHkgKyA1LCBUSUxFX0JBU0UgLSAxMCwgVElMRV9CQVNFIC0gMTAsIDQpO1xuICAgICAgY29uc3Qgd2F2ZVkgPSB5ICsgMjYgKyBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNSArIHRpbGUuY29sKSAqIDM7XG4gICAgICBnLmxpbmVTdHlsZSgyLCAweDljZjRmNywgMC43NSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oeCArIDE0LCB3YXZlWSk7XG4gICAgICBnLmxpbmVUbyh4ICsgVElMRV9CQVNFIC0gMTQsIHdhdmVZKTtcbiAgICAgIGcubW92ZVRvKHggKyAyMCwgd2F2ZVkgKyAxNCk7XG4gICAgICBnLmxpbmVUbyh4ICsgVElMRV9CQVNFIC0gMjAsIHdhdmVZICsgMTQpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRpbGUubW9pc3R1cmUgPCAyNCkge1xuICAgICAgLy8gQ3JhY2tlZCBwYXJjaGVkIGRyeSBlYXJ0aCBsaW5lc1xuICAgICAgZy5saW5lU3R5bGUoMS41LCAweDZiM2UyMiwgMC43Mik7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oeCArIDE0LCB5ICsgMTYpO1xuICAgICAgZy5saW5lVG8oeCArIDMwLCB5ICsgMjgpO1xuICAgICAgZy5saW5lVG8oeCArIDIyLCB5ICsgNDgpO1xuICAgICAgZy5tb3ZlVG8oeCArIDMwLCB5ICsgMjgpO1xuICAgICAgZy5saW5lVG8oeCArIDU0LCB5ICsgMjIpO1xuICAgICAgZy5tb3ZlVG8oeCArIDQyLCB5ICsgNDIpO1xuICAgICAgZy5saW5lVG8oeCArIDU2LCB5ICsgNTYpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gSXJyaWdhdGVkIGJhcmxleSBjcm9wIHJvd3MhXG4gICAgaWYgKHRpbGUuY3JvcEdyb3d0aCA+IDgpIHtcbiAgICAgIGNvbnN0IHN0YWdlID0gdGlsZS5jcm9wR3Jvd3RoIC8gMTAwO1xuICAgICAgY29uc3QgY3JvcENvbG9yID0gc3RhZ2UgPiAwLjc4ID8gMHhlOGJjNDMgOiBzdGFnZSA+IDAuNCA/IDB4N2NiMzQyIDogMHg1NThiMmY7XG4gICAgICBjb25zdCBzdGFsa0ggPSBNYXRoLm1heCg1LCBNYXRoLnJvdW5kKHN0YWdlICogMTQpKTtcbiAgICAgIGcuZmlsbFN0eWxlKGNyb3BDb2xvciwgMC45Nik7XG5cbiAgICAgIGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IDM7IHJvdysrKSB7XG4gICAgICAgIGNvbnN0IHJ5ID0geSArIDE1ICsgcm93ICogMTg7XG4gICAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KHggKyA5LCByeSwgVElMRV9CQVNFIC0gMTgsIHN0YWxrSCAqIDAuNjUsIDMpO1xuICAgICAgfVxuXG4gICAgICAvLyBHb2xkZW4gc2hlZW4gd2hlbiBuZWFybHkgcmVhZHkgdG8gaGFydmVzdFxuICAgICAgaWYgKHN0YWdlID4gMC43OCkge1xuICAgICAgICBnLmxpbmVTdHlsZSgxLjUsIDB4ZmZmMGE2LCAwLjg1KTtcbiAgICAgICAgZy5zdHJva2VSb3VuZGVkUmVjdCh4ICsgNiwgeSArIDYsIFRJTEVfQkFTRSAtIDEyLCBUSUxFX0JBU0UgLSAxMiwgNCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRHluYW1pY1Nwcml0ZXMoKTogdm9pZCB7XG4gICAgLy8gMS4gVXBkYXRlIEdhdGUgc3ByaXRlIGZyYW1lcyAoMD1PUEVOLCAxPURJVkVSVCwgMj1DTE9TRUQpXG4gICAgZm9yIChjb25zdCBba2V5LCBzcHJpdGVdIG9mIHRoaXMuZ2F0ZVNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBjb25zdCBbY1N0ciwgclN0cl0gPSBrZXkuc3BsaXQoJywnKTtcbiAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5ncmlkW051bWJlcihyU3RyKV1bTnVtYmVyKGNTdHIpXTtcbiAgICAgIGlmICh0aWxlLmdhdGVTdGF0ZSA9PT0gJ09QRU4nKSB7XG4gICAgICAgIHNwcml0ZS5zZXRGcmFtZSgwKS5jbGVhclRpbnQoKS5zZXRBbHBoYSgxKTtcbiAgICAgIH0gZWxzZSBpZiAodGlsZS5nYXRlU3RhdGUgPT09ICdESVZFUlQnKSB7XG4gICAgICAgIHNwcml0ZS5zZXRGcmFtZSgxKS5jbGVhclRpbnQoKS5zZXRBbHBoYSgxKTtcbiAgICAgIH0gZWxzZSBpZiAodGlsZS5nYXRlU3RhdGUgPT09ICdDTE9TRUQnKSB7XG4gICAgICAgIHNwcml0ZS5zZXRGcmFtZSgyKS5jbGVhclRpbnQoKS5zZXRBbHBoYSgxKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEJST0tFTlxuICAgICAgICBzcHJpdGUuc2V0RnJhbWUoMCkuc2V0VGludCgweDZiM2EyZSkuc2V0QWxwaGEoMC43NSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMi4gU3luYyBMZXZlZSBXYWxsIHNwcml0ZXNcbiAgICBjb25zdCBhY3RpdmVMZXZlZXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLnNpbS5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAodGlsZS5oYXNMZXZlZSkge1xuICAgICAgICAgIGNvbnN0IGtleSA9IGAke2N9LCR7cn1gO1xuICAgICAgICAgIGFjdGl2ZUxldmVlcy5hZGQoa2V5KTtcbiAgICAgICAgICBsZXQgaW1nID0gdGhpcy5sZXZlZVNwcml0ZXMuZ2V0KGtleSk7XG4gICAgICAgICAgaWYgKCFpbWcpIHtcbiAgICAgICAgICAgIGltZyA9IHRoaXMuYWRkXG4gICAgICAgICAgICAgIC5pbWFnZSgoYyArIDAuNSkgKiBUSUxFX0JBU0UsIChyICsgMC41MikgKiBUSUxFX0JBU0UsICdsZXZlZV93YWxsJylcbiAgICAgICAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNTUpXG4gICAgICAgICAgICAgIC5zZXRTY2FsZSgwLjI0KTtcbiAgICAgICAgICAgIHRoaXMuYm9hcmRDb250YWluZXIuYWRkKGltZyk7XG4gICAgICAgICAgICB0aGlzLmxldmVlU3ByaXRlcy5zZXQoa2V5LCBpbWcpO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpbWcuc2V0QWxwaGEoMC42NSArICh0aWxlLmxldmVlSHAgLyAxMDApICogMC4zNSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCBba2V5LCBpbWddIG9mIHRoaXMubGV2ZWVTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVMZXZlZXMuaGFzKGtleSkpIHtcbiAgICAgICAgaW1nLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5sZXZlZVNwcml0ZXMuZGVsZXRlKGtleSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gT3ZlcnNlZXIgcG9zaXRpb24gJiBnZW50bGUgc3VydmV5aW5nIGJvYlxuICAgIGNvbnN0IG92ID0gdGhpcy5zaW0ub3ZlcnNlZXI7XG4gICAgY29uc3QgYm9iID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDUuMikgKiAyLjI7XG4gICAgdGhpcy5vdmVyc2VlclNwcml0ZS5zZXRQb3NpdGlvbihcbiAgICAgIChvdi54ICsgMC41KSAqIFRJTEVfQkFTRSxcbiAgICAgIChvdi55ICsgMC43OCkgKiBUSUxFX0JBU0UgKyBib2IsXG4gICAgKTtcbiAgICB0aGlzLm92ZXJzZWVyU3ByaXRlLnNldEZsaXBYKG92LmZhY2luZyA8IDApO1xuICAgIGNvbnN0IHNjYWxlQm9vc3QgPSBvdi5hY3Rpb25UaW1lciA+IDAgPyAwLjMxIDogMC4yODtcbiAgICB0aGlzLm92ZXJzZWVyU3ByaXRlLnNldFNjYWxlKHNjYWxlQm9vc3QpO1xuXG4gICAgLy8gNC4gU2lsdCBDcmV3c1xuICAgIGNvbnN0IGFjdGl2ZUNyZXdJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBmb3IgKGNvbnN0IGNyZXcgb2YgdGhpcy5zaW0uc2lsdENyZXdzKSB7XG4gICAgICBhY3RpdmVDcmV3SWRzLmFkZChjcmV3LmlkKTtcbiAgICAgIGxldCBpbWcgPSB0aGlzLmNyZXdTcHJpdGVzLmdldChjcmV3LmlkKTtcbiAgICAgIGlmICghaW1nKSB7XG4gICAgICAgIGltZyA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKChjcmV3LmNvbCArIDAuNSkgKiBUSUxFX0JBU0UsIChjcmV3LnJvdyArIDAuNzIpICogVElMRV9CQVNFLCAnc2lsdF9jcmV3JylcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC44MilcbiAgICAgICAgICAuc2V0U2NhbGUoMC4yNSk7XG4gICAgICAgIHRoaXMuYm9hcmRDb250YWluZXIuYWRkKGltZyk7XG4gICAgICAgIHRoaXMuY3Jld1Nwcml0ZXMuc2V0KGNyZXcuaWQsIGltZyk7XG4gICAgICB9XG4gICAgICBjb25zdCBkaWdSb2NrID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDE0ICsgY3Jldy5pZCkgKiAwLjEyO1xuICAgICAgaW1nLnNldFJvdGF0aW9uKGRpZ1JvY2spO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtpZCwgaW1nXSBvZiB0aGlzLmNyZXdTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVDcmV3SWRzLmhhcyhpZCkpIHtcbiAgICAgICAgaW1nLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jcmV3U3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIFNwZWFybWVuXG4gICAgY29uc3QgYWN0aXZlU3BlYXJtZW5JZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICB0aGlzLnVuaXRIcEdmeC5jbGVhcigpO1xuXG4gICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLnNpbS5zcGVhcm1lbikge1xuICAgICAgYWN0aXZlU3BlYXJtZW5JZHMuYWRkKHNwLmlkKTtcbiAgICAgIGxldCBpbWcgPSB0aGlzLnNwZWFybWFuU3ByaXRlcy5nZXQoc3AuaWQpO1xuICAgICAgaWYgKCFpbWcpIHtcbiAgICAgICAgaW1nID0gdGhpcy5hZGRcbiAgICAgICAgICAuaW1hZ2UoKHNwLmNvbCArIDAuNSkgKiBUSUxFX0JBU0UsIChzcC5yb3cgKyAwLjc2KSAqIFRJTEVfQkFTRSwgJ3NwZWFybWFuJylcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMC44NClcbiAgICAgICAgICAuc2V0U2NhbGUoMC4yNik7XG4gICAgICAgIHRoaXMuYm9hcmRDb250YWluZXIuYWRkKGltZyk7XG4gICAgICAgIHRoaXMuc3BlYXJtYW5TcHJpdGVzLnNldChzcC5pZCwgaW1nKTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGx1bmdlWCA9IHNwLmx1bmdlVGltZXIgPiAwID8gNyA6IDA7XG4gICAgICBpbWcuc2V0UG9zaXRpb24oKHNwLmNvbCArIDAuNSkgKiBUSUxFX0JBU0UgKyBsdW5nZVgsIChzcC5yb3cgKyAwLjc2KSAqIFRJTEVfQkFTRSk7XG4gICAgICBpZiAoc3AuaHAgPCBzcC5tYXhIcCkge1xuICAgICAgICB0aGlzLmRyYXdNaW5pQmFyKChzcC5jb2wgKyAwLjUpICogVElMRV9CQVNFLCAoc3Aucm93ICsgMC4xNCkgKiBUSUxFX0JBU0UsIHNwLmhwIC8gc3AubWF4SHAsIDB4NmNlMzdjKTtcbiAgICAgIH1cbiAgICB9XG4gICAgZm9yIChjb25zdCBbaWQsIGltZ10gb2YgdGhpcy5zcGVhcm1hblNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZVNwZWFybWVuSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgaW1nLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5zcGVhcm1hblNwcml0ZXMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA2LiBSYWlkZXJzXG4gICAgY29uc3QgYWN0aXZlUmFpZGVySWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCByIG9mIHRoaXMuc2ltLnJhaWRlcnMpIHtcbiAgICAgIGFjdGl2ZVJhaWRlcklkcy5hZGQoci5pZCk7XG4gICAgICBsZXQgaW1nID0gdGhpcy5yYWlkZXJTcHJpdGVzLmdldChyLmlkKTtcbiAgICAgIGlmICghaW1nKSB7XG4gICAgICAgIGltZyA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKChyLnggKyAwLjUpICogVElMRV9CQVNFLCAoci55ICsgMC43NCkgKiBUSUxFX0JBU0UsICdyYWlkZXInKVxuICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjg0KVxuICAgICAgICAgIC5zZXRTY2FsZSgwLjI2KTtcbiAgICAgICAgdGhpcy5ib2FyZENvbnRhaW5lci5hZGQoaW1nKTtcbiAgICAgICAgdGhpcy5yYWlkZXJTcHJpdGVzLnNldChyLmlkLCBpbWcpO1xuICAgICAgfVxuICAgICAgY29uc3QgbWFyY2hCb2IgPSBNYXRoLmFicyhNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogOSArIHIuaWQpKSAqIDMuNTtcbiAgICAgIGltZy5zZXRQb3NpdGlvbigoci54ICsgMC41KSAqIFRJTEVfQkFTRSwgKHIueSArIDAuNzQpICogVElMRV9CQVNFIC0gbWFyY2hCb2IpO1xuICAgICAgaW1nLnNldEZsaXBYKCFyLnJldHJlYXRpbmcpOyAvLyBSYWlkZXJzIG1hcmNoIHdlc3QgKGxlZnQpIHVubGVzcyByZXRyZWF0aW5nIGVhc3RcbiAgICAgIHRoaXMuZHJhd01pbmlCYXIoKHIueCArIDAuNSkgKiBUSUxFX0JBU0UsIChyLnkgKyAwLjEpICogVElMRV9CQVNFLCByLmhwIC8gci5tYXhIcCwgMHhmZjVhNGUpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtpZCwgaW1nXSBvZiB0aGlzLnJhaWRlclNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZVJhaWRlcklkcy5oYXMoaWQpKSB7XG4gICAgICAgIGltZy5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucmFpZGVyU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEVuc3VyZSBvdmVyc2VlciBhbmQgb3ZlcmxheXMgc3RheSBhYm92ZSB0ZXJyYWluL2dhdGVzXG4gICAgdGhpcy5ib2FyZENvbnRhaW5lci5icmluZ1RvVG9wKHRoaXMuemlnZ3VyYXRTcHJpdGUpO1xuICAgIHRoaXMuYm9hcmRDb250YWluZXIuYnJpbmdUb1RvcCh0aGlzLm92ZXJzZWVyU3ByaXRlKTtcbiAgICB0aGlzLmJvYXJkQ29udGFpbmVyLmJyaW5nVG9Ub3AodGhpcy51bml0SHBHZngpO1xuICAgIHRoaXMuYm9hcmRDb250YWluZXIuYnJpbmdUb1RvcCh0aGlzLmhpZ2hsaWdodEdmeCk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdNaW5pQmFyKGN4OiBudW1iZXIsIGN5OiBudW1iZXIsIHJhdGlvOiBudW1iZXIsIGNvbG9yOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gMzQ7XG4gICAgY29uc3QgaCA9IDU7XG4gICAgdGhpcy51bml0SHBHZnguZmlsbFN0eWxlKDB4MWIwZjA4LCAwLjg1KTtcbiAgICB0aGlzLnVuaXRIcEdmeC5maWxsUmVjdChjeCAtIHcgLyAyIC0gMSwgY3kgLSAxLCB3ICsgMiwgaCArIDIpO1xuICAgIHRoaXMudW5pdEhwR2Z4LmZpbGxTdHlsZShjb2xvciwgMSk7XG4gICAgdGhpcy51bml0SHBHZnguZmlsbFJlY3QoY3ggLSB3IC8gMiwgY3ksIHcgKiBQaGFzZXIuTWF0aC5DbGFtcChyYXRpbywgMCwgMSksIGgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgVGlsZURhdGEsIFRpbGVUeXBlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHUklEX0NPTFMgPSAxNDtcbmV4cG9ydCBjb25zdCBHUklEX1JPV1MgPSA5O1xuXG4vLyBMZWdlbmQ6XG4vLyBTID0gUklWRVJfU09VUkNFIChUaWdyaXMgbm9ydGgsIEV1cGhyYXRlcyBzb3V0aClcbi8vIEMgPSBDQU5BTFxuLy8gRyA9IEdBVEUgKGludGVybmFsIHNsdWljZSBnYXRlKVxuLy8gRiA9IEZST05USUVSX0dBVEUgKGVhc3QgYm9yZGVyIHRvIHJpdmFsIGNpdHktc3RhdGUpXG4vLyBQID0gRkFSTSAodXBzdHJlYW0vZG93bnN0cmVhbSBiYXJsZXkgcGxvdClcbi8vIEIgPSBCQU5LIChjbGF5IGVtYmFua21lbnQ7IGNhbiBidWlsZCBMZXZlZSBvciBzdGF0aW9uIFNwZWFybWFuKVxuLy8gWiA9IFpJR0dVUkFUIChDaXR5IHRlbXBsZSAmIGJhcmxleSBzdG9yZWhvdXNlKVxuLy8gRCA9IERFU0VSVCAob3V0ZXIgc3VuLWJha2VkIGNsYXkgZWRnZSlcbmNvbnN0IExBWU9VVF9ST1dTOiBzdHJpbmdbXSA9IFtcbiAgJ0REQkJHQkJHQkJHQkJEJywgLy8gcm93IDA6IG5vcnRoZXJuIHJpbSAvIGJhbmtzXG4gICdTQ0dDQ0NHQ0dDQ0NHRicsIC8vIHJvdyAxOiBUaWdyaXMgTWFpbiBDYW5hbCAod2VzdCAtPiBlYXN0IHRvIEZyb250aWVyIEdhdGUpXG4gICdEQlBQQlBQQlBQQlBQQicsIC8vIHJvdyAyOiB1cHBlciBmYXJtIHRlcnJhY2VcbiAgJ0RCUFBCUFBCUFBCUFBCJywgLy8gcm93IDM6IHVwcGVyLW1pZCBmYXJtIHRlcnJhY2VcbiAgJ0RCQkdDQ0NHQ0JCWlpCJywgLy8gcm93IDQ6IENlbnRyYWwgUm95YWwgQ2FuYWwgZmVlZGluZyBtaWQtYmFzaW4gJiBaaWdndXJhdFxuICAnREJQUEJQUEJQUEJQUEInLCAvLyByb3cgNTogbG93ZXItbWlkIGZhcm0gdGVycmFjZVxuICAnREJQUEJQUEJQUEJQUEInLCAvLyByb3cgNjogbG93ZXIgZmFybSB0ZXJyYWNlXG4gICdTQ0dDQ0NHQ0dDQ0NHRicsIC8vIHJvdyA3OiBFdXBocmF0ZXMgTWFpbiBDYW5hbCAod2VzdCAtPiBlYXN0IHRvIEZyb250aWVyIEdhdGUpXG4gICdEREJCQkJCQkJCQkJCRCcsIC8vIHJvdyA4OiBzb3V0aGVybiByaW0gLyBiYW5rc1xuXTtcblxuLy8gUmVmaW5lIHZlcnRpY2FsIGNyb3NzLWNhbmFscyBzbyB3YXRlciBnZW51aW5lbHkgY29ubmVjdHMgcm93IDEgPC0+IHJvdyA0IDwtPiByb3cgN1xuY29uc3QgQ1JPU1NfQ0FOQUxfQ09MUyA9IFszLCA3LCAxMF07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsR3JpZCgpOiBUaWxlRGF0YVtdW10ge1xuICBjb25zdCBncmlkOiBUaWxlRGF0YVtdW10gPSBbXTtcblxuICBmb3IgKGxldCByb3cgPSAwOyByb3cgPCBHUklEX1JPV1M7IHJvdysrKSB7XG4gICAgY29uc3Qgcm93QXJyOiBUaWxlRGF0YVtdID0gW107XG4gICAgZm9yIChsZXQgY29sID0gMDsgY29sIDwgR1JJRF9DT0xTOyBjb2wrKykge1xuICAgICAgbGV0IGNoID0gTEFZT1VUX1JPV1Nbcm93XVtjb2xdO1xuXG4gICAgICAvLyBDYXJ2ZSB2ZXJ0aWNhbCBmZWVkZXIgY2FuYWxzIGF0IGNvbHMgMywgNywgMTAgY29ubmVjdGluZyByb3dzIDEuLjdcbiAgICAgIGlmIChDUk9TU19DQU5BTF9DT0xTLmluY2x1ZGVzKGNvbCkgJiYgcm93ID49IDIgJiYgcm93IDw9IDYgJiYgY2ggIT09ICdaJykge1xuICAgICAgICBjaCA9ICdDJztcbiAgICAgIH1cbiAgICAgIC8vIEtlZXAgcm93IDAgYXMgY2xlYW4gYmFuay9kZXNlcnQgKG5vIGdhdGVzIG9uIHJvdyAwKVxuICAgICAgaWYgKHJvdyA9PT0gMCAmJiBjaCA9PT0gJ0cnKSB7XG4gICAgICAgIGNoID0gJ0InO1xuICAgICAgfVxuXG4gICAgICBjb25zdCB0eXBlID0gY2hhclRvVGlsZVR5cGUoY2gpO1xuICAgICAgY29uc3QgYmFzaW4gPSBnZXRCYXNpbihjb2wsIHJvdywgdHlwZSk7XG5cbiAgICAgIC8vIFN0YXJ0aW5nIGdhdGUgY29uZmlndXJhdGlvbjogbW9zdGx5IE9QRU4sIHR3byBtaWQgZ2F0ZXMgc2V0IHRvIERJVkVSVCBzbyBjcm9wcyBzdGFydCBpcnJpZ2F0ZWQhXG4gICAgICBsZXQgZ2F0ZVN0YXRlOiBUaWxlRGF0YVsnZ2F0ZVN0YXRlJ10gPSAnT1BFTic7XG4gICAgICBpZiAodHlwZSA9PT0gJ0dBVEUnICYmIChjb2wgPT09IDIgfHwgY29sID09PSA2KSkge1xuICAgICAgICBnYXRlU3RhdGUgPSAnRElWRVJUJztcbiAgICAgIH1cblxuICAgICAgY29uc3QgaXNXYXRlciA9XG4gICAgICAgIHR5cGUgPT09ICdSSVZFUl9TT1VSQ0UnIHx8IHR5cGUgPT09ICdDQU5BTCcgfHwgdHlwZSA9PT0gJ0dBVEUnIHx8IHR5cGUgPT09ICdGUk9OVElFUl9HQVRFJztcblxuICAgICAgLy8gUHJlLXBsYWNlIHR3byBwcm90ZWN0aXZlIG11ZGJyaWNrIGxldmVlcyBzaGllbGRpbmcgdGhlIFppZ2d1cmF0XG4gICAgICBjb25zdCBwcmVMZXZlZSA9IHR5cGUgPT09ICdCQU5LJyAmJiBjb2wgPT09IDEwICYmIChyb3cgPT09IDMgfHwgcm93ID09PSA1KTtcblxuICAgICAgcm93QXJyLnB1c2goe1xuICAgICAgICBjb2wsXG4gICAgICAgIHJvdyxcbiAgICAgICAgdHlwZSxcbiAgICAgICAgYmFzaW4sXG4gICAgICAgIHdhdGVyTGV2ZWw6IGlzV2F0ZXIgPyAwLjcyIDogMCxcbiAgICAgICAgc2lsdDogaXNXYXRlciAmJiB0eXBlICE9PSAnUklWRVJfU09VUkNFJyA/IDEyICsgKChjb2wgKiAzICsgcm93ICogNSkgJSAxNCkgOiAwLFxuICAgICAgICBnYXRlU3RhdGUsXG4gICAgICAgIGdhdGVIcDogMTAwLFxuICAgICAgICBoYXNMZXZlZTogcHJlTGV2ZWUsXG4gICAgICAgIGxldmVlSHA6IHByZUxldmVlID8gMTAwIDogMCxcbiAgICAgICAgbW9pc3R1cmU6IHR5cGUgPT09ICdGQVJNJyA/IDUyIDogMCxcbiAgICAgICAgY3JvcEdyb3d0aDogdHlwZSA9PT0gJ0ZBUk0nID8gMjUgKyAoKGNvbCAqIDExICsgcm93ICogNykgJSAzMCkgOiAwLFxuICAgICAgICBmbG9vZGVkOiBmYWxzZSxcbiAgICAgICAgb3ZlcmZsb3dpbmc6IGZhbHNlLFxuICAgICAgICBzaWx0V29ya1JlbWFpbmluZzogMCxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBncmlkLnB1c2gocm93QXJyKTtcbiAgfVxuXG4gIC8vIEVuc3VyZSBiYW5rIHRpbGUgZGlyZWN0bHkgd2VzdCBvZiBaaWdndXJhdCAoY29sIDEwLCByb3cgNCBpcyBjYW5hbDsgY29sIDExLCByb3cgNCBpcyBaOyBjb2wgOSwgcm93IDQgaXMgYmFuay9nYXRlKVxuICAvLyBBY3R1YWxseSBsZXQncyBtYWtlICg5LDQpIGEgQ0FOQUwsICgxMCw0KSBhIEdBVEUgb3IgQkFOSz8gTGV0J3MgdmVyaWZ5IHJvdyA0OlxuICAvLyAnREJCR0NDQ0dDQkJaWkInIC0+XG4gIC8vIGNvbCAwOkQsIDE6QiwgMjpCLCAzOkcodmVydGljYWwgY3Jvc3MpLCA0OkMsIDU6QywgNjpDLCA3OkcodmVydGljYWwgY3Jvc3MpLCA4OkMsIDk6QiwgMTA6QigtPkMgZnJvbSBjcm9zcyksIDExOlosIDEyOlosIDEzOkJcbiAgLy8gTGV0J3MgbWFrZSAoMTAsNCkgYSBDQU5BTCBzbyB0aGUgZWFzdCBjcm9zcy1jYW5hbCBjb25uZWN0cyBub3J0aC1zb3V0aCBzbW9vdGhseSwgYW5kICgxMSwzKSAmICgxMSw1KSBsZXZlZXMgY2FuIHByb3RlY3QgWmlnZ3VyYXQhXG4gIGdyaWRbNF1bOV0udHlwZSA9ICdDQU5BTCc7XG4gIGdyaWRbNF1bOV0ud2F0ZXJMZXZlbCA9IDAuNjg7XG4gIGdyaWRbNF1bMTBdLnR5cGUgPSAnQ0FOQUwnO1xuICBncmlkWzRdWzEwXS53YXRlckxldmVsID0gMC42NTtcblxuICAvLyBHaXZlIGNvbCAxMSByb3cgMyBhbmQgcm93IDUgYmFua3MgbmV4dCB0byBaaWdndXJhdD8gUmlnaHQgbm93IGNvbCAxMSByb3cgMyBpcyBQIChmYXJtKSBhbmQgY29sIDExIHJvdyA0IGlzIFouXG4gIC8vIExldCdzIG1ha2UgKDExLDQpIGFuZCAoMTIsNCkgWmlnZ3VyYXQ7ICgxMSwzKSBhbmQgKDExLDUpIEJBTktzIHNvIHBsYXllcnMgY2FuIGZvcnRpZnkgYXJvdW5kIHRoZSBaaWdndXJhdCFcbiAgZ3JpZFszXVsxMV0udHlwZSA9ICdCQU5LJztcbiAgZ3JpZFszXVsxMV0ubW9pc3R1cmUgPSAwO1xuICBncmlkWzNdWzExXS5jcm9wR3Jvd3RoID0gMDtcbiAgZ3JpZFszXVsxMV0uaGFzTGV2ZWUgPSB0cnVlO1xuICBncmlkWzNdWzExXS5sZXZlZUhwID0gMTAwO1xuXG4gIGdyaWRbNV1bMTFdLnR5cGUgPSAnQkFOSyc7XG4gIGdyaWRbNV1bMTFdLm1vaXN0dXJlID0gMDtcbiAgZ3JpZFs1XVsxMV0uY3JvcEdyb3d0aCA9IDA7XG4gIGdyaWRbNV1bMTFdLmhhc0xldmVlID0gdHJ1ZTtcbiAgZ3JpZFs1XVsxMV0ubGV2ZWVIcCA9IDEwMDtcblxuICByZXR1cm4gZ3JpZDtcbn1cblxuZnVuY3Rpb24gY2hhclRvVGlsZVR5cGUoY2g6IHN0cmluZyk6IFRpbGVUeXBlIHtcbiAgc3dpdGNoIChjaCkge1xuICAgIGNhc2UgJ1MnOlxuICAgICAgcmV0dXJuICdSSVZFUl9TT1VSQ0UnO1xuICAgIGNhc2UgJ0MnOlxuICAgICAgcmV0dXJuICdDQU5BTCc7XG4gICAgY2FzZSAnRyc6XG4gICAgICByZXR1cm4gJ0dBVEUnO1xuICAgIGNhc2UgJ0YnOlxuICAgICAgcmV0dXJuICdGUk9OVElFUl9HQVRFJztcbiAgICBjYXNlICdQJzpcbiAgICAgIHJldHVybiAnRkFSTSc7XG4gICAgY2FzZSAnWic6XG4gICAgICByZXR1cm4gJ1pJR0dVUkFUJztcbiAgICBjYXNlICdEJzpcbiAgICAgIHJldHVybiAnREVTRVJUJztcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuICdCQU5LJztcbiAgfVxufVxuXG5mdW5jdGlvbiBnZXRCYXNpbihjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIHR5cGU6IFRpbGVUeXBlKTogVGlsZURhdGFbJ2Jhc2luJ10ge1xuICBpZiAodHlwZSA9PT0gJ1pJR0dVUkFUJykgcmV0dXJuICdDSVRZJztcbiAgaWYgKGNvbCA9PT0gMCB8fCBjb2wgPT09IEdSSURfQ09MUyAtIDEgfHwgcm93ID09PSAwIHx8IHJvdyA9PT0gR1JJRF9ST1dTIC0gMSkgcmV0dXJuICdCT1JERVInO1xuICByZXR1cm4gY29sIDw9IDYgPyAnVVBTVFJFQU0nIDogJ0RPV05TVFJFQU0nO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNXYXRlclRpbGUodHlwZTogVGlsZVR5cGUpOiBib29sZWFuIHtcbiAgcmV0dXJuIHR5cGUgPT09ICdSSVZFUl9TT1VSQ0UnIHx8IHR5cGUgPT09ICdDQU5BTCcgfHwgdHlwZSA9PT0gJ0dBVEUnIHx8IHR5cGUgPT09ICdGUk9OVElFUl9HQVRFJztcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVJbml0aWFsR3JpZCwgR1JJRF9DT0xTLCBHUklEX1JPV1MsIGlzV2F0ZXJUaWxlIH0gZnJvbSAnLi9tYXBMYXlvdXQnO1xuaW1wb3J0IHtcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIEdhdGVTdGF0ZSxcbiAgT3ZlcnNlZXJTdGF0ZSxcbiAgUmFpZGVyRW50aXR5LFxuICBTY3JlZW5TdGF0ZSxcbiAgU2Vhc29uSWQsXG4gIFNpbHRDcmV3RW50aXR5LFxuICBTaW1FdmVudCxcbiAgU3BlYXJtYW5FbnRpdHksXG4gIFRheFJhdGUsXG4gIFRpbGVEYXRhLFxuICBUb29sSWQsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgQ09TVFMgPSB7XG4gIExFVkVFX0xBQk9SOiAxMixcbiAgU0lMVF9MQUJPUjogMTAsXG4gIFNQRUFSTUFOX0xBQk9SOiAxOCxcbiAgU1BFQVJNQU5fQkFSTEVZOiAxNSxcbiAgUEFZT0ZGX0JBUkxFWTogNDUsXG4gIFJFUEFJUl9HQVRFX0xBQk9SOiAxMCxcbn07XG5cbmNvbnN0IFNFQVNPTlM6IFNlYXNvbklkW10gPSBbJ1NQUklORycsICdTVU1NRVInLCAnQVVUVU1OJywgJ1dJTlRFUiddO1xuY29uc3QgU0VBU09OX0RVUkFUSU9OX1NFQyA9IDIwOyAvLyAyMHMgcGVyIHNlYXNvbiA9IDgwcyBwZXIgeWVhciwgNCB5ZWFycyA9IH41LjMgbWluIChmYXN0ZXIgYXQgMngpXG5jb25zdCBNQVhfWUVBUlMgPSA0O1xuY29uc3QgTUFYX1NQRUFSTUVOID0gNjtcblxuZXhwb3J0IGludGVyZmFjZSBTZWFzb25Db25maWcge1xuICBpZDogU2Vhc29uSWQ7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIGluZmxvdzogbnVtYmVyO1xuICBzaWx0UmF0ZTogbnVtYmVyO1xuICBldmFwUmF0ZTogbnVtYmVyO1xuICBjcm9wTXVsdDogbnVtYmVyO1xuICByaXZhbERlbWFuZDogbnVtYmVyO1xuICBjb2xvcjogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgU0VBU09OX0NPTkZJR1M6IFJlY29yZDxTZWFzb25JZCwgU2Vhc29uQ29uZmlnPiA9IHtcbiAgU1BSSU5HOiB7XG4gICAgaWQ6ICdTUFJJTkcnLFxuICAgIGxhYmVsOiAnU3ByaW5nIEZsb29kJyxcbiAgICBpbmZsb3c6IDEuMjQsXG4gICAgc2lsdFJhdGU6IDMuMSxcbiAgICBldmFwUmF0ZTogMi4yLFxuICAgIGNyb3BNdWx0OiAxLjAsXG4gICAgcml2YWxEZW1hbmQ6IDAuNDIsXG4gICAgY29sb3I6ICcjNGRlM2U4JyxcbiAgfSxcbiAgU1VNTUVSOiB7XG4gICAgaWQ6ICdTVU1NRVInLFxuICAgIGxhYmVsOiAnU3VtbWVyIEdyb3d0aCcsXG4gICAgaW5mbG93OiAwLjk2LFxuICAgIHNpbHRSYXRlOiAxLjQsXG4gICAgZXZhcFJhdGU6IDQuMSxcbiAgICBjcm9wTXVsdDogMS4zOCxcbiAgICByaXZhbERlbWFuZDogMC40OCxcbiAgICBjb2xvcjogJyNlNmI4NGMnLFxuICB9LFxuICBBVVRVTU46IHtcbiAgICBpZDogJ0FVVFVNTicsXG4gICAgbGFiZWw6ICdBdXR1bW4gSGFydmVzdCcsXG4gICAgaW5mbG93OiAwLjc0LFxuICAgIHNpbHRSYXRlOiAwLjksXG4gICAgZXZhcFJhdGU6IDMuNCxcbiAgICBjcm9wTXVsdDogMS4xNSxcbiAgICByaXZhbERlbWFuZDogMC4zNixcbiAgICBjb2xvcjogJyNkOTdhMzYnLFxuICB9LFxuICBXSU5URVI6IHtcbiAgICBpZDogJ1dJTlRFUicsXG4gICAgbGFiZWw6ICdXaW50ZXIgUHJlcCcsXG4gICAgaW5mbG93OiAwLjg1LFxuICAgIHNpbHRSYXRlOiAwLjY1LFxuICAgIGV2YXBSYXRlOiAxLjgsXG4gICAgY3JvcE11bHQ6IDAuNixcbiAgICByaXZhbERlbWFuZDogMC4yOCxcbiAgICBjb2xvcjogJyM4OGI4ZDYnLFxuICB9LFxufTtcblxuZXhwb3J0IGNsYXNzIFdhdGVyc2hlZFNpbXVsYXRpb24ge1xuICBwdWJsaWMgc2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICd0aXRsZSc7XG4gIHB1YmxpYyB2aWN0b3J5ID0gZmFsc2U7XG4gIHB1YmxpYyBlbmRSZWFzb24gPSAnJztcbiAgcHVibGljIHBhdXNlZCA9IGZhbHNlO1xuICBwdWJsaWMgc3BlZWRNdWx0aXBsaWVyID0gMTtcblxuICBwdWJsaWMgZ3JpZDogVGlsZURhdGFbXVtdID0gY3JlYXRlSW5pdGlhbEdyaWQoKTtcbiAgcHVibGljIG92ZXJzZWVyOiBPdmVyc2VlclN0YXRlID0ge1xuICAgIGNvbDogNixcbiAgICByb3c6IDQsXG4gICAgdGFyZ2V0Q29sOiA2LFxuICAgIHRhcmdldFJvdzogNCxcbiAgICB4OiA2LFxuICAgIHk6IDQsXG4gICAgZmFjaW5nOiAxLFxuICAgIGFjdGlvblRpbWVyOiAwLFxuICB9O1xuXG4gIHB1YmxpYyBzcGVhcm1lbjogU3BlYXJtYW5FbnRpdHlbXSA9IFtdO1xuICBwdWJsaWMgcmFpZGVyczogUmFpZGVyRW50aXR5W10gPSBbXTtcbiAgcHVibGljIHNpbHRDcmV3czogU2lsdENyZXdFbnRpdHlbXSA9IFtdO1xuXG4gIHB1YmxpYyBiYXJsZXkgPSAxNDA7XG4gIHB1YmxpYyB0b3RhbEhhcnZlc3RlZCA9IDA7XG4gIHB1YmxpYyBsYWJvciA9IDQ4O1xuICBwdWJsaWMgdGF4UmF0ZTogVGF4UmF0ZSA9ICdCQUxBTkNFRCc7XG4gIHB1YmxpYyBtb3JhbGUgPSA3ODsgLy8gMjAuLjEwMFxuICBwdWJsaWMgdGVuc2lvbiA9IDE2OyAvLyAwLi4xMDBcbiAgcHVibGljIGNpdHlJbnRlZ3JpdHkgPSAxMDA7IC8vIDAuLjEwMFxuICBwdWJsaWMgaGlnaFNjb3JlID0gMDtcblxuICBwdWJsaWMgeWVhciA9IDE7XG4gIHB1YmxpYyBzZWFzb25JbmRleCA9IDA7XG4gIHB1YmxpYyBzZWFzb25UaW1lciA9IDA7XG4gIHB1YmxpYyBkb3duc3RyZWFtRmxvdyA9IDAuNjU7XG4gIHB1YmxpYyB0YXJnZXRGbG93ID0gMC40MjtcblxuICBwdWJsaWMgc2VsZWN0ZWRUb29sOiBUb29sSWQgPSAnU1VSVkVZJztcbiAgcHVibGljIHNlbGVjdGVkVGlsZTogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfSB8IG51bGwgPSB7IGNvbDogNiwgcm93OiA0IH07XG5cbiAgcHJpdmF0ZSBuZXh0RW50aXR5SWQgPSAxO1xuICBwcml2YXRlIHJhaWRDb29sZG93biA9IDE0O1xuICBwcml2YXRlIGZsb29kV2FybkNvb2xkb3duID0gMDtcbiAgcHJpdmF0ZSBlbGFwc2VkVG90YWwgPSAwO1xuICBwcml2YXRlIHBlbmRpbmdFdmVudHM6IFNpbUV2ZW50W10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnJlc2V0V29ybGQoJ3RpdGxlJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXRXb3JsZChuZXh0U2NyZWVuOiBTY3JlZW5TdGF0ZSA9ICdwbGF5aW5nJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gbmV4dFNjcmVlbjtcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9ICcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5zcGVlZE11bHRpcGxpZXIgPSAxO1xuICAgIHRoaXMuZ3JpZCA9IGNyZWF0ZUluaXRpYWxHcmlkKCk7XG5cbiAgICB0aGlzLm92ZXJzZWVyID0ge1xuICAgICAgY29sOiA2LFxuICAgICAgcm93OiA0LFxuICAgICAgdGFyZ2V0Q29sOiA2LFxuICAgICAgdGFyZ2V0Um93OiA0LFxuICAgICAgeDogNixcbiAgICAgIHk6IDQsXG4gICAgICBmYWNpbmc6IDEsXG4gICAgICBhY3Rpb25UaW1lcjogMCxcbiAgICB9O1xuXG4gICAgLy8gU3RhcnQgd2l0aCAxIHNlYXNvbmVkIFNwZWFybWFuIGd1YXJkaW5nIHRoZSBlYXN0ZXJuIGFwcHJvYWNoXG4gICAgdGhpcy5zcGVhcm1lbiA9IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6IHRoaXMubmV4dEVudGl0eUlkKyssXG4gICAgICAgIGNvbDogMTIsXG4gICAgICAgIHJvdzogMixcbiAgICAgICAgaHA6IDEwMCxcbiAgICAgICAgbWF4SHA6IDEwMCxcbiAgICAgICAgYXR0YWNrQ29vbGRvd246IDAsXG4gICAgICAgIGx1bmdlVGltZXI6IDAsXG4gICAgICB9LFxuICAgIF07XG4gICAgdGhpcy5yYWlkZXJzID0gW107XG4gICAgdGhpcy5zaWx0Q3Jld3MgPSBbXTtcblxuICAgIHRoaXMuYmFybGV5ID0gMTQwO1xuICAgIHRoaXMudG90YWxIYXJ2ZXN0ZWQgPSAwO1xuICAgIHRoaXMubGFib3IgPSA0ODtcbiAgICB0aGlzLnRheFJhdGUgPSAnQkFMQU5DRUQnO1xuICAgIHRoaXMubW9yYWxlID0gNzg7XG4gICAgdGhpcy50ZW5zaW9uID0gMTY7XG4gICAgdGhpcy5jaXR5SW50ZWdyaXR5ID0gMTAwO1xuXG4gICAgdGhpcy55ZWFyID0gMTtcbiAgICB0aGlzLnNlYXNvbkluZGV4ID0gMDtcbiAgICB0aGlzLnNlYXNvblRpbWVyID0gMDtcbiAgICB0aGlzLmRvd25zdHJlYW1GbG93ID0gMC42NTtcbiAgICB0aGlzLnRhcmdldEZsb3cgPSBTRUFTT05fQ09ORklHUy5TUFJJTkcucml2YWxEZW1hbmQ7XG5cbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9ICdTVVJWRVknO1xuICAgIHRoaXMuc2VsZWN0ZWRUaWxlID0geyBjb2w6IDYsIHJvdzogNCB9O1xuICAgIHRoaXMucmFpZENvb2xkb3duID0gMTY7XG4gICAgdGhpcy5mbG9vZFdhcm5Db29sZG93biA9IDA7XG4gICAgdGhpcy5lbGFwc2VkVG90YWwgPSAwO1xuICAgIHRoaXMucGVuZGluZ0V2ZW50cyA9IFtdO1xuXG4gICAgaWYgKG5leHRTY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAnU0VBU09OX0NIQU5HRScsXG4gICAgICAgIHRleHQ6ICdZZWFyIDEgXHUwMEI3IFNwcmluZyBGbG9vZCBcdTIwMTQgVGlncmlzICYgRXVwaHJhdGVzIHN1cmdlIScsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0IGN1cnJlbnRTZWFzb24oKTogU2Vhc29uQ29uZmlnIHtcbiAgICByZXR1cm4gU0VBU09OX0NPTkZJR1NbU0VBU09OU1t0aGlzLnNlYXNvbkluZGV4XV07XG4gIH1cblxuICBwdWJsaWMgY29uc3VtZUV2ZW50cygpOiBTaW1FdmVudFtdIHtcbiAgICBpZiAodGhpcy5wZW5kaW5nRXZlbnRzLmxlbmd0aCA9PT0gMCkgcmV0dXJuIFtdO1xuICAgIGNvbnN0IGNvcHkgPSB0aGlzLnBlbmRpbmdFdmVudHM7XG4gICAgdGhpcy5wZW5kaW5nRXZlbnRzID0gW107XG4gICAgcmV0dXJuIGNvcHk7XG4gIH1cblxuICBwcml2YXRlIHB1c2hFdmVudChldjogU2ltRXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLnBlbmRpbmdFdmVudHMucHVzaChldik7XG4gIH1cblxuICBwdWJsaWMgZ2V0VGlsZShjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiBUaWxlRGF0YSB8IG51bGwge1xuICAgIGlmIChjb2wgPCAwIHx8IGNvbCA+PSBHUklEX0NPTFMgfHwgcm93IDwgMCB8fCByb3cgPj0gR1JJRF9ST1dTKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gdGhpcy5ncmlkW3Jvd11bY29sXTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTY29yZSgpOiBudW1iZXIge1xuICAgIGNvbnN0IHNlYXNvbkJvbnVzID0gKCh0aGlzLnllYXIgLSAxKSAqIDQgKyB0aGlzLnNlYXNvbkluZGV4KSAqIDc1O1xuICAgIGNvbnN0IGludGVncml0eUJvbnVzID0gTWF0aC5yb3VuZCh0aGlzLmNpdHlJbnRlZ3JpdHkgKiA0KTtcbiAgICBjb25zdCBwZWFjZUJvbnVzID0gTWF0aC5yb3VuZCgoMTAwIC0gdGhpcy50ZW5zaW9uKSAqIDIpO1xuICAgIHJldHVybiBNYXRoLm1heCgwLCBNYXRoLnJvdW5kKHRoaXMudG90YWxIYXJ2ZXN0ZWQgKiAzICsgdGhpcy5iYXJsZXkgKyBzZWFzb25Cb251cyArIGludGVncml0eUJvbnVzICsgcGVhY2VCb251cykpO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBzY29yZSA9IHRoaXMuZ2V0U2NvcmUoKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIGVuZFJlYXNvbjogdGhpcy5lbmRSZWFzb24sXG4gICAgICBzY29yZSxcbiAgICAgIGhpZ2hTY29yZTogTWF0aC5tYXgodGhpcy5oaWdoU2NvcmUsIHNjb3JlKSxcbiAgICAgIGJhcmxleTogTWF0aC5mbG9vcih0aGlzLmJhcmxleSksXG4gICAgICB0b3RhbEhhcnZlc3RlZDogTWF0aC5mbG9vcih0aGlzLnRvdGFsSGFydmVzdGVkKSxcbiAgICAgIGxhYm9yOiBNYXRoLmZsb29yKHRoaXMubGFib3IpLFxuICAgICAgdGF4UmF0ZTogdGhpcy50YXhSYXRlLFxuICAgICAgbW9yYWxlOiBNYXRoLnJvdW5kKHRoaXMubW9yYWxlKSxcbiAgICAgIHRlbnNpb246IE1hdGgucm91bmQodGhpcy50ZW5zaW9uKSxcbiAgICAgIGNpdHlJbnRlZ3JpdHk6IE1hdGgucm91bmQodGhpcy5jaXR5SW50ZWdyaXR5KSxcbiAgICAgIHllYXI6IHRoaXMueWVhcixcbiAgICAgIG1heFllYXJzOiBNQVhfWUVBUlMsXG4gICAgICBzZWFzb246IFNFQVNPTlNbdGhpcy5zZWFzb25JbmRleF0sXG4gICAgICBzZWFzb25Qcm9ncmVzczogTWF0aC5taW4oMSwgdGhpcy5zZWFzb25UaW1lciAvIFNFQVNPTl9EVVJBVElPTl9TRUMpLFxuICAgICAgZG93bnN0cmVhbUZsb3c6IE51bWJlcih0aGlzLmRvd25zdHJlYW1GbG93LnRvRml4ZWQoMikpLFxuICAgICAgdGFyZ2V0RmxvdzogdGhpcy50YXJnZXRGbG93LFxuICAgICAgc2VsZWN0ZWRUb29sOiB0aGlzLnNlbGVjdGVkVG9vbCxcbiAgICAgIHNlbGVjdGVkVGlsZTogdGhpcy5zZWxlY3RlZFRpbGUgPyB7IC4uLnRoaXMuc2VsZWN0ZWRUaWxlIH0gOiBudWxsLFxuICAgICAgc3BlZWRNdWx0aXBsaWVyOiB0aGlzLnNwZWVkTXVsdGlwbGllcixcbiAgICAgIGFjdGl2ZVJhaWRlcnM6IHRoaXMucmFpZGVycy5sZW5ndGgsXG4gICAgICBzcGVhcm1hbkNvdW50OiB0aGlzLnNwZWFybWVuLmxlbmd0aCxcbiAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwodGhpcy5jaXR5SW50ZWdyaXR5IC8gMzQpKSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBjb2w6IHRoaXMub3ZlcnNlZXIuY29sLFxuICAgICAgICByb3c6IHRoaXMub3ZlcnNlZXIucm93LFxuICAgICAgICB4OiBOdW1iZXIodGhpcy5vdmVyc2Vlci54LnRvRml4ZWQoMikpLFxuICAgICAgICB5OiBOdW1iZXIodGhpcy5vdmVyc2Vlci55LnRvRml4ZWQoMikpLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHNldFRheFJhdGUocmF0ZTogVGF4UmF0ZSk6IHZvaWQge1xuICAgIHRoaXMudGF4UmF0ZSA9IHJhdGU7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0VG9vbCh0b29sOiBUb29sSWQpOiB2b2lkIHtcbiAgICBpZiAodG9vbCA9PT0gJ1BBWU9GRicpIHtcbiAgICAgIHRoaXMudHJpZ2dlclBheW9mZigpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9IHRvb2w7XG4gIH1cblxuICBwdWJsaWMgbW92ZU92ZXJzZWVyQnkoZENvbDogbnVtYmVyLCBkUm93OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBuYyA9IE1hdGgubWF4KDAsIE1hdGgubWluKEdSSURfQ09MUyAtIDEsIHRoaXMub3ZlcnNlZXIudGFyZ2V0Q29sICsgZENvbCkpO1xuICAgIGNvbnN0IG5yID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oR1JJRF9ST1dTIC0gMSwgdGhpcy5vdmVyc2Vlci50YXJnZXRSb3cgKyBkUm93KSk7XG4gICAgdGhpcy5vdmVyc2Vlci50YXJnZXRDb2wgPSBuYztcbiAgICB0aGlzLm92ZXJzZWVyLnRhcmdldFJvdyA9IG5yO1xuICAgIHRoaXMuc2VsZWN0ZWRUaWxlID0geyBjb2w6IG5jLCByb3c6IG5yIH07XG4gICAgaWYgKGRDb2wgIT09IDApIHRoaXMub3ZlcnNlZXIuZmFjaW5nID0gZENvbCA+IDAgPyAxIDogLTE7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlclBheW9mZigpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLmJhcmxleSA8IENPU1RTLlBBWU9GRl9CQVJMRVkpIHtcbiAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgdHlwZTogJ0ZMT09EX1dBUk4nLFxuICAgICAgICB0ZXh0OiBgTmVlZCAke0NPU1RTLlBBWU9GRl9CQVJMRVl9IEJhcmxleSB0byBzZW5kIHRyaWJ1dGUhYCxcbiAgICAgICAgZGFuZ2VyOiB0cnVlLFxuICAgICAgfSk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIGlmICh0aGlzLnJhaWRlcnMubGVuZ3RoID09PSAwICYmIHRoaXMudGVuc2lvbiA8IDIwKSB7XG4gICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgIHR5cGU6ICdQQVlPRkYnLFxuICAgICAgICB0ZXh0OiAnUml2YWwgY2l0eS1zdGF0ZSBpcyBhbHJlYWR5IGF0IHBlYWNlLicsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmJhcmxleSAtPSBDT1NUUy5QQVlPRkZfQkFSTEVZO1xuICAgIHRoaXMudGVuc2lvbiA9IE1hdGgubWF4KDAsIHRoaXMudGVuc2lvbiAtIDM4KTtcbiAgICBsZXQgcmVwZWxsZWQgPSAwO1xuICAgIGZvciAoY29uc3QgciBvZiB0aGlzLnJhaWRlcnMpIHtcbiAgICAgIGlmICghci5yZXRyZWF0aW5nKSB7XG4gICAgICAgIHIucmV0cmVhdGluZyA9IHRydWU7XG4gICAgICAgIHJlcGVsbGVkKys7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgIHR5cGU6ICdQQVlPRkYnLFxuICAgICAgY29sOiAxMixcbiAgICAgIHJvdzogNCxcbiAgICAgIHZhbHVlOiBDT1NUUy5QQVlPRkZfQkFSTEVZLFxuICAgICAgdGV4dDpcbiAgICAgICAgcmVwZWxsZWQgPiAwXG4gICAgICAgICAgPyBgQmFybGV5IHRyaWJ1dGUgYWNjZXB0ZWQhICR7cmVwZWxsZWR9IHJhaWRlcnMgcmV0cmVhdC5gXG4gICAgICAgICAgOiAnQmFybGV5IHRyaWJ1dGUgZWFzZXMgZGlwbG9tYXRpYyB0ZW5zaW9uLicsXG4gICAgfSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgYXBwbHlUb29sQXQoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgY29uc3QgdGlsZSA9IHRoaXMuZ2V0VGlsZShjb2wsIHJvdyk7XG4gICAgaWYgKCF0aWxlKSByZXR1cm4gZmFsc2U7XG5cbiAgICB0aGlzLnNlbGVjdGVkVGlsZSA9IHsgY29sLCByb3cgfTtcbiAgICBpZiAoY29sICE9PSB0aGlzLm92ZXJzZWVyLnRhcmdldENvbCkge1xuICAgICAgdGhpcy5vdmVyc2Vlci5mYWNpbmcgPSBjb2wgPiB0aGlzLm92ZXJzZWVyLnRhcmdldENvbCA/IDEgOiAtMTtcbiAgICB9XG4gICAgdGhpcy5vdmVyc2Vlci50YXJnZXRDb2wgPSBjb2w7XG4gICAgdGhpcy5vdmVyc2Vlci50YXJnZXRSb3cgPSByb3c7XG4gICAgdGhpcy5vdmVyc2Vlci5hY3Rpb25UaW1lciA9IDAuNDU7XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuIHRydWU7XG5cbiAgICBjb25zdCB0b29sID0gdGhpcy5zZWxlY3RlZFRvb2w7XG5cbiAgICBpZiAodG9vbCA9PT0gJ1NVUlZFWScpIHtcbiAgICAgIC8vIFNtYXJ0IGNvbnZlbmllbmNlOiBjbGlja2luZyBhIGdhdGUgd2hpbGUgaW4gU3VydmV5IHN0aWxsIGluc3BlY3RzLCBvciBkb3VibGUtYWN0aW9uIHZpYSBHYXRlIHRvb2xcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmICh0b29sID09PSAnR0FURScpIHtcbiAgICAgIGlmICh0aWxlLnR5cGUgIT09ICdHQVRFJyAmJiB0aWxlLnR5cGUgIT09ICdGUk9OVElFUl9HQVRFJykge1xuICAgICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgICAgdHlwZTogJ0ZMT09EX1dBUk4nLFxuICAgICAgICAgIHRleHQ6ICdTZWxlY3QgYSBTbHVpY2UgR2F0ZSBvciBGcm9udGllciBHYXRlIHRvIHRvZ2dsZS4nLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKHRpbGUuZ2F0ZVN0YXRlID09PSAnQlJPS0VOJykge1xuICAgICAgICBpZiAodGhpcy5sYWJvciA8IENPU1RTLlJFUEFJUl9HQVRFX0xBQk9SKSB7XG4gICAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgICAgdHlwZTogJ0ZMT09EX1dBUk4nLFxuICAgICAgICAgICAgdGV4dDogYE5lZWQgJHtDT1NUUy5SRVBBSVJfR0FURV9MQUJPUn0gTGFib3IgdG8gcmVwYWlyIGJyb2tlbiBnYXRlIWAsXG4gICAgICAgICAgICBkYW5nZXI6IHRydWUsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMubGFib3IgLT0gQ09TVFMuUkVQQUlSX0dBVEVfTEFCT1I7XG4gICAgICAgIHRpbGUuZ2F0ZVN0YXRlID0gJ09QRU4nO1xuICAgICAgICB0aWxlLmdhdGVIcCA9IDEwMDtcbiAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgIHR5cGU6ICdHQVRFX1RPR0dMRScsXG4gICAgICAgICAgY29sLFxuICAgICAgICAgIHJvdyxcbiAgICAgICAgICB0ZXh0OiAnU2x1aWNlIGdhdGUgcmVwYWlyZWQgJiBvcGVuZWQhJyxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgY29uc3Qgb3JkZXI6IEdhdGVTdGF0ZVtdID0gWydPUEVOJywgJ0RJVkVSVCcsICdDTE9TRUQnXTtcbiAgICAgIGNvbnN0IG5leHRJZHggPSAob3JkZXIuaW5kZXhPZih0aWxlLmdhdGVTdGF0ZSkgKyAxKSAlIG9yZGVyLmxlbmd0aDtcbiAgICAgIHRpbGUuZ2F0ZVN0YXRlID0gb3JkZXJbbmV4dElkeF07XG4gICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgIHR5cGU6ICdHQVRFX1RPR0dMRScsXG4gICAgICAgIGNvbCxcbiAgICAgICAgcm93LFxuICAgICAgICB0ZXh0OiBgR2F0ZSBzZXQgdG8gJHt0aWxlLmdhdGVTdGF0ZX1gLFxuICAgICAgfSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAodG9vbCA9PT0gJ0xFVkVFJykge1xuICAgICAgaWYgKHRpbGUudHlwZSAhPT0gJ0JBTksnKSB7XG4gICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICB0eXBlOiAnRkxPT0RfV0FSTicsXG4gICAgICAgICAgdGV4dDogJ0xldmVlIHdhbGxzIGNhbiBvbmx5IGJlIGJ1aWx0IG9uIGNsYXkgYmFuayB0aWxlcy4nLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKHRpbGUuaGFzTGV2ZWUgJiYgdGlsZS5sZXZlZUhwID49IDk1KSB7XG4gICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICB0eXBlOiAnRkxPT0RfV0FSTicsXG4gICAgICAgICAgdGV4dDogJ1RoaXMgbXVkYnJpY2sgbGV2ZWUgaXMgYWxyZWFkeSBpbnRhY3QuJyxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmxhYm9yIDwgQ09TVFMuTEVWRUVfTEFCT1IpIHtcbiAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgIHR5cGU6ICdGTE9PRF9XQVJOJyxcbiAgICAgICAgICB0ZXh0OiBgTmVlZCAke0NPU1RTLkxFVkVFX0xBQk9SfSBMYWJvciB0byBidWlsZCBhIExldmVlIFdhbGwuYCxcbiAgICAgICAgICBkYW5nZXI6IHRydWUsXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLmxhYm9yIC09IENPU1RTLkxFVkVFX0xBQk9SO1xuICAgICAgdGlsZS5oYXNMZXZlZSA9IHRydWU7XG4gICAgICB0aWxlLmxldmVlSHAgPSAxMDA7XG4gICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgIHR5cGU6ICdMRVZFRV9CVUlMVCcsXG4gICAgICAgIGNvbCxcbiAgICAgICAgcm93LFxuICAgICAgICB0ZXh0OiAnTXVkYnJpY2sgTGV2ZWUgZm9ydGlmaWVkIScsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmICh0b29sID09PSAnU0lMVF9DUkVXJykge1xuICAgICAgaWYgKCFpc1dhdGVyVGlsZSh0aWxlLnR5cGUpIHx8IHRpbGUudHlwZSA9PT0gJ1JJVkVSX1NPVVJDRScpIHtcbiAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgIHR5cGU6ICdGTE9PRF9XQVJOJyxcbiAgICAgICAgICB0ZXh0OiAnRGlzcGF0Y2ggU2lsdCBDcmV3cyBvbnRvIGNhbmFsIG9yIGdhdGUgdGlsZXMuJyxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aWxlLnNpbHRXb3JrUmVtYWluaW5nID4gMCkge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5sYWJvciA8IENPU1RTLlNJTFRfTEFCT1IpIHtcbiAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgIHR5cGU6ICdGTE9PRF9XQVJOJyxcbiAgICAgICAgICB0ZXh0OiBgTmVlZCAke0NPU1RTLlNJTFRfTEFCT1J9IExhYm9yIHRvIGRpc3BhdGNoIGEgU2lsdCBDcmV3LmAsXG4gICAgICAgICAgZGFuZ2VyOiB0cnVlLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5sYWJvciAtPSBDT1NUUy5TSUxUX0xBQk9SO1xuICAgICAgdGlsZS5zaWx0V29ya1JlbWFpbmluZyA9IDIuNDtcbiAgICAgIHRoaXMuc2lsdENyZXdzLnB1c2goe1xuICAgICAgICBpZDogdGhpcy5uZXh0RW50aXR5SWQrKyxcbiAgICAgICAgY29sLFxuICAgICAgICByb3csXG4gICAgICAgIHJlbWFpbmluZzogMi40LFxuICAgICAgICBkdXJhdGlvbjogMi40LFxuICAgICAgfSk7XG4gICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgIHR5cGU6ICdTSUxUX0RJU1BBVENIJyxcbiAgICAgICAgY29sLFxuICAgICAgICByb3csXG4gICAgICAgIHRleHQ6ICdTaWx0LWNsZWFyaW5nIGNyZXcgZHJlZGdpbmcgY2FuYWwhJyxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRvb2wgPT09ICdTUEVBUk1BTicpIHtcbiAgICAgIGlmICh0aWxlLnR5cGUgIT09ICdCQU5LJyAmJiB0aWxlLnR5cGUgIT09ICdERVNFUlQnKSB7XG4gICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICB0eXBlOiAnRkxPT0RfV0FSTicsXG4gICAgICAgICAgdGV4dDogJ1N0YXRpb24gU3BlYXJtZW4gb24gY2xheSBiYW5rcyBiZXNpZGUgY2FuYWxzLicsXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zcGVhcm1lbi5zb21lKChzKSA9PiBzLmNvbCA9PT0gY29sICYmIHMucm93ID09PSByb3cpKSB7XG4gICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICB0eXBlOiAnRkxPT0RfV0FSTicsXG4gICAgICAgICAgdGV4dDogJ0EgU3BlYXJtYW4gaXMgYWxyZWFkeSBzdGF0aW9uZWQgaGVyZS4nLFxuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc3BlYXJtZW4ubGVuZ3RoID49IE1BWF9TUEVBUk1FTikge1xuICAgICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgICAgdHlwZTogJ0ZMT09EX1dBUk4nLFxuICAgICAgICAgIHRleHQ6IGBNYXhpbXVtICR7TUFYX1NQRUFSTUVOfSBTcGVhcm1lbiBzdGF0aW9uZWQuYCxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmxhYm9yIDwgQ09TVFMuU1BFQVJNQU5fTEFCT1IgfHwgdGhpcy5iYXJsZXkgPCBDT1NUUy5TUEVBUk1BTl9CQVJMRVkpIHtcbiAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgIHR5cGU6ICdGTE9PRF9XQVJOJyxcbiAgICAgICAgICB0ZXh0OiBgTmVlZCAke0NPU1RTLlNQRUFSTUFOX0xBQk9SfSBMYWJvciAmICR7Q09TVFMuU1BFQVJNQU5fQkFSTEVZfSBCYXJsZXkgZm9yIGEgU3BlYXJtYW4uYCxcbiAgICAgICAgICBkYW5nZXI6IHRydWUsXG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLmxhYm9yIC09IENPU1RTLlNQRUFSTUFOX0xBQk9SO1xuICAgICAgdGhpcy5iYXJsZXkgLT0gQ09TVFMuU1BFQVJNQU5fQkFSTEVZO1xuICAgICAgdGhpcy5zcGVhcm1lbi5wdXNoKHtcbiAgICAgICAgaWQ6IHRoaXMubmV4dEVudGl0eUlkKyssXG4gICAgICAgIGNvbCxcbiAgICAgICAgcm93LFxuICAgICAgICBocDogMTAwLFxuICAgICAgICBtYXhIcDogMTAwLFxuICAgICAgICBhdHRhY2tDb29sZG93bjogMCxcbiAgICAgICAgbHVuZ2VUaW1lcjogMCxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAnU1BFQVJNQU5fUExBQ0VEJyxcbiAgICAgICAgY29sLFxuICAgICAgICByb3csXG4gICAgICAgIHRleHQ6ICdTcGVhcm1hbiBzdGF0aW9uZWQgYWxvbmcgY2FuYWwhJyxcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHVibGljIHN0ZXAocmF3RHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4ocmF3RHQsIDAuMSk7XG4gICAgdGhpcy5lbGFwc2VkVG90YWwgKz0gZHQ7XG5cbiAgICAvLyBTbW9vdGggb3ZlcnNlZXIgbW92ZW1lbnQgZXZlbiBvbiB0aXRsZSBzY3JlZW5cbiAgICB0aGlzLnVwZGF0ZU92ZXJzZWVyKGR0KTtcblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgLy8gR2VudGxlIGxpdmluZyB3YXRlciBhbmltYXRpb24gb24gdGl0bGUgYmFja2Ryb3BcbiAgICAgIHRoaXMuc3RlcEFtYmllbnRUaXRsZShkdCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIGNvbnN0IHNpbUR0ID0gZHQgKiB0aGlzLnNwZWVkTXVsdGlwbGllcjtcblxuICAgIHRoaXMudXBkYXRlU2Vhc29uKHNpbUR0KTtcbiAgICB0aGlzLnVwZGF0ZUVjb25vbXlBbmRUYXhlcyhzaW1EdCk7XG4gICAgdGhpcy51cGRhdGVIeWRyYXVsaWNzQW5kU2lsdChzaW1EdCk7XG4gICAgdGhpcy51cGRhdGVTaWx0Q3Jld3Moc2ltRHQpO1xuICAgIHRoaXMudXBkYXRlRmFybXMoc2ltRHQpO1xuICAgIHRoaXMudXBkYXRlRGlwbG9tYWN5QW5kUmFpZHMoc2ltRHQpO1xuICAgIHRoaXMudXBkYXRlQ29tYmF0KHNpbUR0KTtcbiAgICB0aGlzLmNoZWNrV2luTG9zcygpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwQW1iaWVudFRpdGxlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3YXZlID0gMC43MiArIE1hdGguc2luKHRoaXMuZWxhcHNlZFRvdGFsICogMS40KSAqIDAuMTI7XG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAoaXNXYXRlclRpbGUodC50eXBlKSkge1xuICAgICAgICAgIHQud2F0ZXJMZXZlbCA9IHdhdmU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU92ZXJzZWVyKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzcGVlZCA9IDcuNTtcbiAgICBjb25zdCBkeCA9IHRoaXMub3ZlcnNlZXIudGFyZ2V0Q29sIC0gdGhpcy5vdmVyc2Vlci54O1xuICAgIGNvbnN0IGR5ID0gdGhpcy5vdmVyc2Vlci50YXJnZXRSb3cgLSB0aGlzLm92ZXJzZWVyLnk7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICBpZiAoZGlzdCA+IDAuMDIpIHtcbiAgICAgIGNvbnN0IHN0ZXBEaXN0ID0gTWF0aC5taW4oZGlzdCwgc3BlZWQgKiBkdCk7XG4gICAgICB0aGlzLm92ZXJzZWVyLnggKz0gKGR4IC8gZGlzdCkgKiBzdGVwRGlzdDtcbiAgICAgIHRoaXMub3ZlcnNlZXIueSArPSAoZHkgLyBkaXN0KSAqIHN0ZXBEaXN0O1xuICAgICAgdGhpcy5vdmVyc2Vlci5jb2wgPSBNYXRoLnJvdW5kKHRoaXMub3ZlcnNlZXIueCk7XG4gICAgICB0aGlzLm92ZXJzZWVyLnJvdyA9IE1hdGgucm91bmQodGhpcy5vdmVyc2Vlci55KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5vdmVyc2Vlci54ID0gdGhpcy5vdmVyc2Vlci50YXJnZXRDb2w7XG4gICAgICB0aGlzLm92ZXJzZWVyLnkgPSB0aGlzLm92ZXJzZWVyLnRhcmdldFJvdztcbiAgICAgIHRoaXMub3ZlcnNlZXIuY29sID0gdGhpcy5vdmVyc2Vlci50YXJnZXRDb2w7XG4gICAgICB0aGlzLm92ZXJzZWVyLnJvdyA9IHRoaXMub3ZlcnNlZXIudGFyZ2V0Um93O1xuICAgIH1cbiAgICBpZiAodGhpcy5vdmVyc2Vlci5hY3Rpb25UaW1lciA+IDApIHtcbiAgICAgIHRoaXMub3ZlcnNlZXIuYWN0aW9uVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLm92ZXJzZWVyLmFjdGlvblRpbWVyIC0gZHQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2Vhc29uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNlYXNvblRpbWVyICs9IGR0O1xuICAgIGlmICh0aGlzLnNlYXNvblRpbWVyID49IFNFQVNPTl9EVVJBVElPTl9TRUMpIHtcbiAgICAgIHRoaXMuc2Vhc29uVGltZXIgLT0gU0VBU09OX0RVUkFUSU9OX1NFQztcbiAgICAgIHRoaXMuc2Vhc29uSW5kZXgrKztcbiAgICAgIGlmICh0aGlzLnNlYXNvbkluZGV4ID49IFNFQVNPTlMubGVuZ3RoKSB7XG4gICAgICAgIHRoaXMuc2Vhc29uSW5kZXggPSAwO1xuICAgICAgICB0aGlzLnllYXIrKztcbiAgICAgICAgaWYgKHRoaXMueWVhciA+IE1BWF9ZRUFSUykge1xuICAgICAgICAgIHRoaXMueWVhciA9IE1BWF9ZRUFSUztcbiAgICAgICAgICB0aGlzLnNlYXNvbkluZGV4ID0gU0VBU09OUy5sZW5ndGggLSAxO1xuICAgICAgICAgIHRoaXMuZmluaXNoR2FtZSh0cnVlLCAnWW91IGd1aWRlZCBTdW1lciB0aHJvdWdoIGZvdXIgVGlncmlzLUV1cGhyYXRlcyBmbG9vZCBjeWNsZXMgd2l0aCB0aHJpdmluZyBncmFuYXJpZXMhJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBjb25zdCBjZmcgPSB0aGlzLmN1cnJlbnRTZWFzb247XG4gICAgICB0aGlzLnRhcmdldEZsb3cgPSBjZmcucml2YWxEZW1hbmQ7XG4gICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgIHR5cGU6ICdTRUFTT05fQ0hBTkdFJyxcbiAgICAgICAgdGV4dDogYFllYXIgJHt0aGlzLnllYXJ9IFx1MDBCNyAke2NmZy5sYWJlbH0ke2NmZy5pZCA9PT0gJ1NQUklORycgPyAnIFx1MjAxNCBGbG9vZCBzdXJnZSBpbmNvbWluZyEnIDogJyd9YCxcbiAgICAgICAgZGFuZ2VyOiBjZmcuaWQgPT09ICdTUFJJTkcnLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVFY29ub215QW5kVGF4ZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNlYXNvbiA9IHRoaXMuY3VycmVudFNlYXNvbjtcbiAgICBjb25zdCB3aW50ZXJMYWJvckJvbnVzID0gc2Vhc29uLmlkID09PSAnV0lOVEVSJyA/IDEuMyA6IDEuMDtcblxuICAgIGxldCBsYWJvckdhaW4gPSAzLjg7XG4gICAgbGV0IGJhcmxleVRheCA9IDAuMjU7XG4gICAgbGV0IG1vcmFsZVRhcmdldCA9IDc2O1xuXG4gICAgaWYgKHRoaXMudGF4UmF0ZSA9PT0gJ0xPVycpIHtcbiAgICAgIGxhYm9yR2FpbiA9IDIuMjtcbiAgICAgIGJhcmxleVRheCA9IDA7XG4gICAgICBtb3JhbGVUYXJnZXQgPSA5NjtcbiAgICB9IGVsc2UgaWYgKHRoaXMudGF4UmF0ZSA9PT0gJ0hFQVZZJykge1xuICAgICAgbGFib3JHYWluID0gNi4yO1xuICAgICAgYmFybGV5VGF4ID0gMC44NTtcbiAgICAgIG1vcmFsZVRhcmdldCA9IDQyO1xuICAgIH1cblxuICAgIHRoaXMubGFib3IgPSBNYXRoLm1pbigxMjAsIHRoaXMubGFib3IgKyBsYWJvckdhaW4gKiB3aW50ZXJMYWJvckJvbnVzICogZHQpO1xuICAgIHRoaXMubW9yYWxlICs9IChtb3JhbGVUYXJnZXQgLSB0aGlzLm1vcmFsZSkgKiBNYXRoLm1pbigxLCBkdCAqIDAuMTgpO1xuXG4gICAgLy8gQ2l0eSBjb25zdW1wdGlvbiArIHNtYWxsIHNwZWFybWFuIHVwa2VlcFxuICAgIGNvbnN0IGNpdHlDb25zdW1wdGlvbiA9IDEuMDUgKyB0aGlzLnNwZWFybWVuLmxlbmd0aCAqIDAuMjQ7XG4gICAgdGhpcy5iYXJsZXkgPSBNYXRoLm1heCgwLCB0aGlzLmJhcmxleSArIChiYXJsZXlUYXggLSBjaXR5Q29uc3VtcHRpb24pICogZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVIeWRyYXVsaWNzQW5kU2lsdChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5jdXJyZW50U2Vhc29uO1xuICAgIGNvbnN0IHN1cmdlUHVsc2UgPVxuICAgICAgc2Vhc29uLmlkID09PSAnU1BSSU5HJyA/IDEuMCArIDAuMTYgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWRUb3RhbCAqIDEuMSkgOiAxLjA7XG4gICAgY29uc3QgYmFzZUluZmxvdyA9IHNlYXNvbi5pbmZsb3cgKiBzdXJnZVB1bHNlO1xuXG4gICAgLy8gUmVzZXQgb3ZlcmZsb3cgZmxhZ3NcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIHRoaXMuZ3JpZFtyXVtjXS5vdmVyZmxvd2luZyA9IGZhbHNlO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNldCByaXZlciBzb3VyY2UgaGVhZHNcbiAgICB0aGlzLmdyaWRbMV1bMF0ud2F0ZXJMZXZlbCA9IGJhc2VJbmZsb3c7XG4gICAgdGhpcy5ncmlkWzddWzBdLndhdGVyTGV2ZWwgPSBiYXNlSW5mbG93O1xuXG4gICAgLy8gUHJvcGFnYXRlIHdhdGVyIHdlc3QtdG8tZWFzdCBhbG9uZyBUaWdyaXMgKHJvdyAxKSBhbmQgRXVwaHJhdGVzIChyb3cgNylcbiAgICBmb3IgKGNvbnN0IG1haW5Sb3cgb2YgWzEsIDddKSB7XG4gICAgICBsZXQgZmxvdyA9IGJhc2VJbmZsb3c7XG4gICAgICBmb3IgKGxldCBjb2wgPSAxOyBjb2wgPCBHUklEX0NPTFM7IGNvbCsrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdyaWRbbWFpblJvd11bY29sXTtcbiAgICAgICAgLy8gU2lsdCByZXN0cmljdHMgZmxvdyBhbmQgYmFja3MgdXAgcHJlc3N1cmVcbiAgICAgICAgY29uc3Qgc2lsdEZhY3RvciA9IDEgLSAodGlsZS5zaWx0IC8gMTAwKSAqIDAuNDg7XG4gICAgICAgIGxldCBnYXRlUGFzcyA9IDEuMDtcblxuICAgICAgICBpZiAodGlsZS50eXBlID09PSAnR0FURScgfHwgdGlsZS50eXBlID09PSAnRlJPTlRJRVJfR0FURScpIHtcbiAgICAgICAgICBpZiAodGlsZS5nYXRlU3RhdGUgPT09ICdDTE9TRUQnKSBnYXRlUGFzcyA9IDAuMDY7XG4gICAgICAgICAgZWxzZSBpZiAodGlsZS5nYXRlU3RhdGUgPT09ICdESVZFUlQnKSBnYXRlUGFzcyA9IDAuNTI7XG4gICAgICAgICAgZWxzZSBpZiAodGlsZS5nYXRlU3RhdGUgPT09ICdCUk9LRU4nKSBnYXRlUGFzcyA9IDEuMTU7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBMb2NhbCB3YXRlciBoZWlnaHQgcmlzZXMgd2hlbiBzaWx0IG9yIGNsb3NlZCBnYXRlIGJhY2tzIHVwIGluY29taW5nIGZsb3dcbiAgICAgICAgY29uc3QgbG9jYWxIZWlnaHQgPSBmbG93ICogKDEgKyAodGlsZS5zaWx0IC8gMTAwKSAqIDAuNDIgKyAodGlsZS5nYXRlU3RhdGUgPT09ICdDTE9TRUQnID8gMC4yMiA6IDApKTtcbiAgICAgICAgdGlsZS53YXRlckxldmVsICs9IChsb2NhbEhlaWdodCAtIHRpbGUud2F0ZXJMZXZlbCkgKiBNYXRoLm1pbigxLCBkdCAqIDMuNSk7XG5cbiAgICAgICAgLy8gQWNjdW11bGF0ZSBzaWx0IHdoZW4gd2F0ZXIgaXMgZmxvd2luZ1xuICAgICAgICBpZiAodGlsZS50eXBlICE9PSAnUklWRVJfU09VUkNFJyAmJiB0aWxlLnNpbHRXb3JrUmVtYWluaW5nIDw9IDApIHtcbiAgICAgICAgICBjb25zdCBzaWx0QWRkID0gc2Vhc29uLnNpbHRSYXRlICogKDAuNDUgKyBmbG93ICogMC41NSkgKiBkdDtcbiAgICAgICAgICB0aWxlLnNpbHQgPSBNYXRoLm1pbigxMDAsIHRpbGUuc2lsdCArIHNpbHRBZGQpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gT3ZlcmZsb3cgY2hlY2s6IGhpZ2ggc2lsdCBvciBoZWF2eSBiYWNrZWQtdXAgZmxvb2Qgc3VyZ2UgY2F1c2VzIGJhbmsgc3BpbGxvdmVyXG4gICAgICAgIGlmICh0aWxlLndhdGVyTGV2ZWwgPiAxLjM4IHx8ICh0aWxlLnNpbHQgPj0gNzIgJiYgdGlsZS53YXRlckxldmVsID4gMC44KSkge1xuICAgICAgICAgIHRpbGUub3ZlcmZsb3dpbmcgPSB0cnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gRmxvdyBjb250aW51ZXMgZG93bnN0cmVhbVxuICAgICAgICBmbG93ID0gTWF0aC5tYXgoMCwgZmxvdyAqIHNpbHRGYWN0b3IgKiBnYXRlUGFzcyAqIDAuOTg1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQcm9wYWdhdGUgdmVydGljYWwgY3Jvc3MtY2FuYWxzIChjb2xzIDMsIDcsIDEwKSAmIGNlbnRyYWwgcm95YWwgY2FuYWwgKHJvdyA0KVxuICAgIGNvbnN0IGNyb3NzQ29scyA9IFszLCA3LCAxMF07XG4gICAgZm9yIChjb25zdCBjb2wgb2YgY3Jvc3NDb2xzKSB7XG4gICAgICBjb25zdCBub3J0aEhlYWQgPSB0aGlzLmdyaWRbMV1bY29sXS53YXRlckxldmVsO1xuICAgICAgY29uc3Qgc291dGhIZWFkID0gdGhpcy5ncmlkWzddW2NvbF0ud2F0ZXJMZXZlbDtcbiAgICAgIC8vIENoZWNrIGlmIGFkamFjZW50IHVwc3RyZWFtIGdhdGUgaXMgZGl2ZXJ0aW5nIChib29zdHMgY3Jvc3MtY2FuYWwhKVxuICAgICAgY29uc3QgbGVmdE5vcnRoID0gdGhpcy5nZXRUaWxlKGNvbCAtIDEsIDEpO1xuICAgICAgY29uc3QgbGVmdFNvdXRoID0gdGhpcy5nZXRUaWxlKGNvbCAtIDEsIDcpO1xuICAgICAgY29uc3QgZGl2ZXJ0Qm9vc3QgPVxuICAgICAgICAobGVmdE5vcnRoPy5nYXRlU3RhdGUgPT09ICdESVZFUlQnID8gMC4yOCA6IDApICtcbiAgICAgICAgKGxlZnRTb3V0aD8uZ2F0ZVN0YXRlID09PSAnRElWRVJUJyA/IDAuMjggOiAwKTtcblxuICAgICAgZm9yIChsZXQgcm93ID0gMjsgcm93IDw9IDY7IHJvdysrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdyaWRbcm93XVtjb2xdO1xuICAgICAgICBpZiAoIWlzV2F0ZXJUaWxlKHRpbGUudHlwZSkpIGNvbnRpbnVlO1xuICAgICAgICBjb25zdCBkaXN0TiA9IHJvdyAtIDE7XG4gICAgICAgIGNvbnN0IGRpc3RTID0gNyAtIHJvdztcbiAgICAgICAgY29uc3QgcmF3TGV2ZWwgPVxuICAgICAgICAgIE1hdGgubWF4KG5vcnRoSGVhZCAqICgxIC0gZGlzdE4gKiAwLjEpLCBzb3V0aEhlYWQgKiAoMSAtIGRpc3RTICogMC4xKSkgKyBkaXZlcnRCb29zdCAqIDAuNTtcbiAgICAgICAgY29uc3Qgc2lsdEJhY2sgPSByYXdMZXZlbCAqICgxICsgKHRpbGUuc2lsdCAvIDEwMCkgKiAwLjMyKTtcbiAgICAgICAgdGlsZS53YXRlckxldmVsICs9IChzaWx0QmFjayAtIHRpbGUud2F0ZXJMZXZlbCkgKiBNYXRoLm1pbigxLCBkdCAqIDMuMCk7XG5cbiAgICAgICAgaWYgKHRpbGUuc2lsdFdvcmtSZW1haW5pbmcgPD0gMCkge1xuICAgICAgICAgIHRpbGUuc2lsdCA9IE1hdGgubWluKDEwMCwgdGlsZS5zaWx0ICsgc2Vhc29uLnNpbHRSYXRlICogMC43OCAqICgwLjQgKyB0aWxlLndhdGVyTGV2ZWwgKiAwLjUpICogZHQpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0aWxlLndhdGVyTGV2ZWwgPiAxLjIyIHx8ICh0aWxlLnNpbHQgPj0gNzYgJiYgdGlsZS53YXRlckxldmVsID4gMC43MikpIHtcbiAgICAgICAgICB0aWxlLm92ZXJmbG93aW5nID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENlbnRyYWwgUm95YWwgQ2FuYWwgKHJvdyA0LCBjb2xzIDMuLjEwKVxuICAgIGZvciAobGV0IGNvbCA9IDQ7IGNvbCA8PSA5OyBjb2wrKykge1xuICAgICAgY29uc3QgdGlsZSA9IHRoaXMuZ3JpZFs0XVtjb2xdO1xuICAgICAgaWYgKCFpc1dhdGVyVGlsZSh0aWxlLnR5cGUpKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IGxlZnQgPSB0aGlzLmdyaWRbNF1bY29sIC0gMV07XG4gICAgICBjb25zdCByaWdodCA9IHRoaXMuZ3JpZFs0XVtjb2wgKyAxXTtcbiAgICAgIGxldCB0YXJnZXQgPSBNYXRoLm1heChsZWZ0LndhdGVyTGV2ZWwsIHJpZ2h0LndhdGVyTGV2ZWwpICogMC45NDtcbiAgICAgIGlmICh0aWxlLnR5cGUgPT09ICdHQVRFJyAmJiB0aWxlLmdhdGVTdGF0ZSA9PT0gJ0NMT1NFRCcpIHtcbiAgICAgICAgdGFyZ2V0ICo9IDAuMjU7XG4gICAgICB9XG4gICAgICB0aWxlLndhdGVyTGV2ZWwgKz0gKHRhcmdldCAtIHRpbGUud2F0ZXJMZXZlbCkgKiBNYXRoLm1pbigxLCBkdCAqIDMuMCk7XG4gICAgICBpZiAodGlsZS5zaWx0V29ya1JlbWFpbmluZyA8PSAwKSB7XG4gICAgICAgIHRpbGUuc2lsdCA9IE1hdGgubWluKDEwMCwgdGlsZS5zaWx0ICsgc2Vhc29uLnNpbHRSYXRlICogMC43ICogZHQpO1xuICAgICAgfVxuICAgICAgaWYgKHRpbGUud2F0ZXJMZXZlbCA+IDEuMjIgfHwgKHRpbGUuc2lsdCA+PSA3NiAmJiB0aWxlLndhdGVyTGV2ZWwgPiAwLjcyKSkge1xuICAgICAgICB0aWxlLm92ZXJmbG93aW5nID0gdHJ1ZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBNZWFzdXJlIGRvd25zdHJlYW0gb3V0ZmxvdyBhdCB0aGUgdHdvIEZyb250aWVyIEdhdGVzIChjb2wgMTMsIHJvd3MgMSAmIDcpXG4gICAgY29uc3Qgbm9ydGhPdXQgPSB0aGlzLmdyaWRbMV1bMTNdO1xuICAgIGNvbnN0IHNvdXRoT3V0ID0gdGhpcy5ncmlkWzddWzEzXTtcbiAgICBjb25zdCBnYXRlTXVsdCA9ICh0OiBUaWxlRGF0YSkgPT5cbiAgICAgIHQuZ2F0ZVN0YXRlID09PSAnQ0xPU0VEJyA/IDAuMDUgOiB0LmdhdGVTdGF0ZSA9PT0gJ0RJVkVSVCcgPyAwLjU1IDogMS4wO1xuICAgIHRoaXMuZG93bnN0cmVhbUZsb3cgPVxuICAgICAgKG5vcnRoT3V0LndhdGVyTGV2ZWwgKiBnYXRlTXVsdChub3J0aE91dCkgKyBzb3V0aE91dC53YXRlckxldmVsICogZ2F0ZU11bHQoc291dGhPdXQpKSAqIDAuNTtcblxuICAgIC8vIEFwcGx5IG92ZXJmbG93IGZsb29kaW5nICYgbGV2ZWUgcHJvdGVjdGlvblxuICAgIGlmICh0aGlzLmZsb29kV2FybkNvb2xkb3duID4gMCkgdGhpcy5mbG9vZFdhcm5Db29sZG93biAtPSBkdDtcbiAgICBsZXQgYW55Rmxvb2RUaGlzVGljayA9IGZhbHNlO1xuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0aWxlID0gdGhpcy5ncmlkW3JdW2NdO1xuICAgICAgICBpZiAoIXRpbGUub3ZlcmZsb3dpbmcpIGNvbnRpbnVlO1xuXG4gICAgICAgIGNvbnN0IG5laWdoYm9ycyA9IFtcbiAgICAgICAgICB0aGlzLmdldFRpbGUoYywgciAtIDEpLFxuICAgICAgICAgIHRoaXMuZ2V0VGlsZShjLCByICsgMSksXG4gICAgICAgICAgdGhpcy5nZXRUaWxlKGMgLSAxLCByKSxcbiAgICAgICAgICB0aGlzLmdldFRpbGUoYyArIDEsIHIpLFxuICAgICAgICBdO1xuXG4gICAgICAgIGZvciAoY29uc3QgbiBvZiBuZWlnaGJvcnMpIHtcbiAgICAgICAgICBpZiAoIW4pIGNvbnRpbnVlO1xuICAgICAgICAgIGlmIChuLnR5cGUgPT09ICdCQU5LJyAmJiBuLmhhc0xldmVlKSB7XG4gICAgICAgICAgICAvLyBMZXZlZSBhYnNvcmJzIGZsb29kIHN1cmdlIVxuICAgICAgICAgICAgbi5sZXZlZUhwID0gTWF0aC5tYXgoMCwgbi5sZXZlZUhwIC0gNC41ICogZHQpO1xuICAgICAgICAgICAgaWYgKG4ubGV2ZWVIcCA8PSAwKSB7XG4gICAgICAgICAgICAgIG4uaGFzTGV2ZWUgPSBmYWxzZTtcbiAgICAgICAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgICAgICAgIHR5cGU6ICdGTE9PRF9XQVJOJyxcbiAgICAgICAgICAgICAgICBjb2w6IG4uY29sLFxuICAgICAgICAgICAgICAgIHJvdzogbi5yb3csXG4gICAgICAgICAgICAgICAgdGV4dDogJ0EgbXVkYnJpY2sgbGV2ZWUgY3J1bWJsZWQgdW5kZXIgZmxvb2R3YXRlcnMhJyxcbiAgICAgICAgICAgICAgICBkYW5nZXI6IHRydWUsXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSBpZiAobi50eXBlID09PSAnRkFSTScpIHtcbiAgICAgICAgICAgIC8vIENoZWNrIGlmIGEgbmVpZ2hib3JpbmcgYmFuayBsZXZlZSBzaGllbGRzIHRoaXMgZmFybT8gRGlyZWN0IGNhbmFsIGFkamFjZW5jeSBmbG9vZHMgdW5sZXNzIHNpbHQgY2xlYXJlZFxuICAgICAgICAgICAgbi5tb2lzdHVyZSA9IE1hdGgubWluKDEyNSwgbi5tb2lzdHVyZSArIDI0ICogZHQpO1xuICAgICAgICAgICAgbi5mbG9vZGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIGFueUZsb29kVGhpc1RpY2sgPSB0cnVlO1xuICAgICAgICAgIH0gZWxzZSBpZiAobi50eXBlID09PSAnWklHR1VSQVQnKSB7XG4gICAgICAgICAgICAvLyBGbG9vZHdhdGVyIHJlYWNoZXMgWmlnZ3VyYXQgc3RvcmVob3VzZSFcbiAgICAgICAgICAgIHRoaXMuY2l0eUludGVncml0eSA9IE1hdGgubWF4KDAsIHRoaXMuY2l0eUludGVncml0eSAtIDMuOCAqIGR0KTtcbiAgICAgICAgICAgIGFueUZsb29kVGhpc1RpY2sgPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChhbnlGbG9vZFRoaXNUaWNrICYmIHRoaXMuZmxvb2RXYXJuQ29vbGRvd24gPD0gMCkge1xuICAgICAgdGhpcy5mbG9vZFdhcm5Db29sZG93biA9IDcuNTtcbiAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgdHlwZTogJ0ZMT09EX1dBUk4nLFxuICAgICAgICB0ZXh0OiAnU2lsdGVkIGNhbmFscyBhcmUgb3ZlcmZsb3dpbmchIERpc3BhdGNoIFNpbHQgQ3Jld3Mgb3IgYnVpbGQgTGV2ZWVzLicsXG4gICAgICAgIGRhbmdlcjogdHJ1ZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlU2lsdENyZXdzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5zaWx0Q3Jld3MubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGNyZXcgPSB0aGlzLnNpbHRDcmV3c1tpXTtcbiAgICAgIGNyZXcucmVtYWluaW5nIC09IGR0O1xuICAgICAgY29uc3QgdGlsZSA9IHRoaXMuZ2V0VGlsZShjcmV3LmNvbCwgY3Jldy5yb3cpO1xuICAgICAgaWYgKHRpbGUpIHtcbiAgICAgICAgdGlsZS5zaWx0V29ya1JlbWFpbmluZyA9IE1hdGgubWF4KDAsIGNyZXcucmVtYWluaW5nKTtcbiAgICAgICAgdGlsZS5zaWx0ID0gTWF0aC5tYXgoMCwgdGlsZS5zaWx0IC0gMzggKiBkdCk7XG4gICAgICB9XG5cbiAgICAgIGlmIChjcmV3LnJlbWFpbmluZyA8PSAwKSB7XG4gICAgICAgIC8vIENsZWFyIHRhcmdldCB0aWxlIGFuZCByZWR1Y2UgYWRqYWNlbnQgY2FuYWwgc2lsdFxuICAgICAgICBpZiAodGlsZSkge1xuICAgICAgICAgIHRpbGUuc2lsdCA9IDA7XG4gICAgICAgICAgdGlsZS5zaWx0V29ya1JlbWFpbmluZyA9IDA7XG4gICAgICAgICAgY29uc3QgYWRqID0gW1xuICAgICAgICAgICAgdGhpcy5nZXRUaWxlKGNyZXcuY29sIC0gMSwgY3Jldy5yb3cpLFxuICAgICAgICAgICAgdGhpcy5nZXRUaWxlKGNyZXcuY29sICsgMSwgY3Jldy5yb3cpLFxuICAgICAgICAgICAgdGhpcy5nZXRUaWxlKGNyZXcuY29sLCBjcmV3LnJvdyAtIDEpLFxuICAgICAgICAgICAgdGhpcy5nZXRUaWxlKGNyZXcuY29sLCBjcmV3LnJvdyArIDEpLFxuICAgICAgICAgIF07XG4gICAgICAgICAgZm9yIChjb25zdCBhIG9mIGFkaikge1xuICAgICAgICAgICAgaWYgKGEgJiYgaXNXYXRlclRpbGUoYS50eXBlKSAmJiBhLnR5cGUgIT09ICdSSVZFUl9TT1VSQ0UnKSB7XG4gICAgICAgICAgICAgIGEuc2lsdCA9IE1hdGgubWF4KDAsIGEuc2lsdCAtIDQ4KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgIHR5cGU6ICdTSUxUX0NMRUFSRUQnLFxuICAgICAgICAgIGNvbDogY3Jldy5jb2wsXG4gICAgICAgICAgcm93OiBjcmV3LnJvdyxcbiAgICAgICAgICB0ZXh0OiAnQ2FuYWwgZHJlZGdlZCEnLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zaWx0Q3Jld3Muc3BsaWNlKGksIDEpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRmFybXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHNlYXNvbiA9IHRoaXMuY3VycmVudFNlYXNvbjtcbiAgICBjb25zdCBtb3JhbGVNdWx0ID0gMC42NSArICh0aGlzLm1vcmFsZSAvIDEwMCkgKiAwLjY7XG5cbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IEdSSURfQ09MUzsgYysrKSB7XG4gICAgICAgIGNvbnN0IHRpbGUgPSB0aGlzLmdyaWRbcl1bY107XG4gICAgICAgIGlmICh0aWxlLnR5cGUgIT09ICdGQVJNJykgY29udGludWU7XG5cbiAgICAgICAgLy8gR2F0aGVyIHdhdGVyIHNlZXBhZ2UgZnJvbSBvcnRob2dvbmFsICsgZGlhZ29uYWwgbmVhcmJ5IGNhbmFscy9nYXRlc1xuICAgICAgICBsZXQgaXJyaWdhdGlvbiA9IDA7XG4gICAgICAgIGNvbnN0IGRpcnMgPSBbXG4gICAgICAgICAgWzAsIC0xXSxcbiAgICAgICAgICBbMCwgMV0sXG4gICAgICAgICAgWy0xLCAwXSxcbiAgICAgICAgICBbMSwgMF0sXG4gICAgICAgIF07XG4gICAgICAgIGZvciAoY29uc3QgW2RjLCBkcl0gb2YgZGlycykge1xuICAgICAgICAgIGNvbnN0IG4gPSB0aGlzLmdldFRpbGUoYyArIGRjLCByICsgZHIpO1xuICAgICAgICAgIGlmICghbiB8fCAhaXNXYXRlclRpbGUobi50eXBlKSkgY29udGludWU7XG4gICAgICAgICAgY29uc3QgZGl2ZXJ0Qm9udXMgPSBuLmdhdGVTdGF0ZSA9PT0gJ0RJVkVSVCcgPyAxLjg1IDogbi5nYXRlU3RhdGUgPT09ICdDTE9TRUQnID8gMC4zNSA6IDEuMDtcbiAgICAgICAgICBpcnJpZ2F0aW9uICs9IG4ud2F0ZXJMZXZlbCAqIGRpdmVydEJvbnVzICogNS4yO1xuICAgICAgICB9XG4gICAgICAgIC8vIEFsc28gZ2VudGxlIHNlZXBhZ2UgZnJvbSBkaWFnb25hbCBkaXZlcnRpbmcgZ2F0ZXNcbiAgICAgICAgZm9yIChjb25zdCBbZGMsIGRyXSBvZiBbXG4gICAgICAgICAgWy0xLCAtMV0sXG4gICAgICAgICAgWzEsIC0xXSxcbiAgICAgICAgICBbLTEsIDFdLFxuICAgICAgICAgIFsxLCAxXSxcbiAgICAgICAgXSkge1xuICAgICAgICAgIGNvbnN0IG4gPSB0aGlzLmdldFRpbGUoYyArIGRjLCByICsgZHIpO1xuICAgICAgICAgIGlmIChuICYmIChuLnR5cGUgPT09ICdHQVRFJyB8fCBuLnR5cGUgPT09ICdDQU5BTCcpKSB7XG4gICAgICAgICAgICBjb25zdCBtdWx0ID0gbi5nYXRlU3RhdGUgPT09ICdESVZFUlQnID8gMi40IDogMC43O1xuICAgICAgICAgICAgaXJyaWdhdGlvbiArPSBuLndhdGVyTGV2ZWwgKiBtdWx0O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGRyYWluID0gdGlsZS5mbG9vZGVkID8gc2Vhc29uLmV2YXBSYXRlICogMi4yIDogc2Vhc29uLmV2YXBSYXRlO1xuICAgICAgICB0aWxlLm1vaXN0dXJlID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTIwLCB0aWxlLm1vaXN0dXJlICsgKGlycmlnYXRpb24gLSBkcmFpbikgKiBkdCkpO1xuXG4gICAgICAgIGlmICh0aWxlLm1vaXN0dXJlID4gOTYpIHtcbiAgICAgICAgICB0aWxlLmZsb29kZWQgPSB0cnVlO1xuICAgICAgICB9IGVsc2UgaWYgKHRpbGUubW9pc3R1cmUgPCA4NCkge1xuICAgICAgICAgIHRpbGUuZmxvb2RlZCA9IGZhbHNlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHRpbGUuZmxvb2RlZCkge1xuICAgICAgICAgIC8vIFN0YW5kaW5nIGZsb29kd2F0ZXIgZGFtYWdlcyBjcm9wc1xuICAgICAgICAgIHRpbGUuY3JvcEdyb3d0aCA9IE1hdGgubWF4KDAsIHRpbGUuY3JvcEdyb3d0aCAtIDEyICogZHQpO1xuICAgICAgICB9IGVsc2UgaWYgKHRpbGUubW9pc3R1cmUgPj0gMjggJiYgdGlsZS5tb2lzdHVyZSA8PSA5MCkge1xuICAgICAgICAgIC8vIEx1c2ggaXJyaWdhdGVkIGdyb3d0aCFcbiAgICAgICAgICBjb25zdCBncm93dGhSYXRlID0gNC42ICogc2Vhc29uLmNyb3BNdWx0ICogbW9yYWxlTXVsdDtcbiAgICAgICAgICB0aWxlLmNyb3BHcm93dGggKz0gZ3Jvd3RoUmF0ZSAqIGR0O1xuICAgICAgICAgIGlmICh0aWxlLmNyb3BHcm93dGggPj0gMTAwKSB7XG4gICAgICAgICAgICB0aWxlLmNyb3BHcm93dGggPSA4O1xuICAgICAgICAgICAgY29uc3QgaGFydmVzdFlpZWxkID0gTWF0aC5yb3VuZCgoc2Vhc29uLmlkID09PSAnQVVUVU1OJyA/IDI0IDogMTgpICogKDAuODUgKyAodGhpcy5tb3JhbGUgLyAxMDApICogMC4zKSk7XG4gICAgICAgICAgICB0aGlzLmJhcmxleSArPSBoYXJ2ZXN0WWllbGQ7XG4gICAgICAgICAgICB0aGlzLnRvdGFsSGFydmVzdGVkICs9IGhhcnZlc3RZaWVsZDtcbiAgICAgICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICAgICAgdHlwZTogJ0hBUlZFU1QnLFxuICAgICAgICAgICAgICBjb2w6IGMsXG4gICAgICAgICAgICAgIHJvdzogcixcbiAgICAgICAgICAgICAgdmFsdWU6IGhhcnZlc3RZaWVsZCxcbiAgICAgICAgICAgICAgdGV4dDogYCske2hhcnZlc3RZaWVsZH0gQmFybGV5YCxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmICh0aWxlLm1vaXN0dXJlIDwgMjQpIHtcbiAgICAgICAgICAvLyBQYXJjaGVkIGVhcnRoIHdpdGhlcnMgY3JvcHNcbiAgICAgICAgICB0aWxlLmNyb3BHcm93dGggPSBNYXRoLm1heCgwLCB0aWxlLmNyb3BHcm93dGggLSA0LjIgKiBkdCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZURpcGxvbWFjeUFuZFJhaWRzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkZWZpY2l0ID0gdGhpcy50YXJnZXRGbG93IC0gdGhpcy5kb3duc3RyZWFtRmxvdztcbiAgICBpZiAoZGVmaWNpdCA+IDAuMDQpIHtcbiAgICAgIC8vIEhvYXJkaW5nIHdhdGVyIHVwc3RyZWFtIGFuZ2VycyByaXZhbCBjaXR5LXN0YXRlIVxuICAgICAgdGhpcy50ZW5zaW9uID0gTWF0aC5taW4oMTAwLCB0aGlzLnRlbnNpb24gKyBkZWZpY2l0ICogMTQuNSAqIGR0KTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gR2VuZXJvdXMgZG93bnN0cmVhbSBmbG93IGVhc2VzIHRlbnNpb25cbiAgICAgIGNvbnN0IHN1cnBsdXMgPSBNYXRoLm1pbigwLjQsIC1kZWZpY2l0ICsgMC4wNSk7XG4gICAgICB0aGlzLnRlbnNpb24gPSBNYXRoLm1heCgwLCB0aGlzLnRlbnNpb24gLSBzdXJwbHVzICogNi41ICogZHQpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnJhaWRDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMucmFpZENvb2xkb3duIC09IGR0O1xuICAgIH1cblxuICAgIC8vIFNwYXduIGEgcmFpZGluZyBwYXJ0eSBpZiB0ZW5zaW9uIGlzIGhpZ2hcbiAgICBpZiAodGhpcy50ZW5zaW9uID49IDcyICYmIHRoaXMucmFpZENvb2xkb3duIDw9IDAgJiYgdGhpcy5yYWlkZXJzLmxlbmd0aCA8IDQpIHtcbiAgICAgIHRoaXMucmFpZENvb2xkb3duID0gMjI7XG4gICAgICBjb25zdCBsYW5lUm93ID0gdGhpcy55ZWFyICUgMiA9PT0gMSA/IDEgOiA3O1xuICAgICAgY29uc3QgY291bnQgPSB0aGlzLnllYXIgPj0gMyA/IDMgOiAyO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICAgIHRoaXMucmFpZGVycy5wdXNoKHtcbiAgICAgICAgICBpZDogdGhpcy5uZXh0RW50aXR5SWQrKyxcbiAgICAgICAgICB4OiBHUklEX0NPTFMgLSAwLjEgKyBpICogMC41NSxcbiAgICAgICAgICB5OiBsYW5lUm93ICsgKGkgJSAyID09PSAwID8gLTAuMTggOiAwLjE4KSxcbiAgICAgICAgICBsYW5lUm93LFxuICAgICAgICAgIGhwOiA2NSArIHRoaXMueWVhciAqIDEwLFxuICAgICAgICAgIG1heEhwOiA2NSArIHRoaXMueWVhciAqIDEwLFxuICAgICAgICAgIHJldHJlYXRpbmc6IGZhbHNlLFxuICAgICAgICAgIGF0dGFja0Nvb2xkb3duOiAwLFxuICAgICAgICAgIHRhcmdldENvbDogR1JJRF9DT0xTIC0gMSxcbiAgICAgICAgICB0YXJnZXRSb3c6IGxhbmVSb3csXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICB0eXBlOiAnUkFJRF9TVEFSVCcsXG4gICAgICAgIGNvbDogR1JJRF9DT0xTIC0gMSxcbiAgICAgICAgcm93OiBsYW5lUm93LFxuICAgICAgICB0ZXh0OiAnUml2YWwgcmFpZGVycyBtYXJjaCBvbiB5b3VyIGZyb250aWVyIGdhdGVzISBEZWZlbmQgb3IgUGF5b2ZmIScsXG4gICAgICAgIGRhbmdlcjogdHJ1ZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ29tYmF0KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBVcGRhdGUgc3BlYXJtZW4gY29vbGRvd25zIGFuZCBsdW5nZSB0aW1lcnNcbiAgICBmb3IgKGNvbnN0IHNwIG9mIHRoaXMuc3BlYXJtZW4pIHtcbiAgICAgIGlmIChzcC5hdHRhY2tDb29sZG93biA+IDApIHNwLmF0dGFja0Nvb2xkb3duID0gTWF0aC5tYXgoMCwgc3AuYXR0YWNrQ29vbGRvd24gLSBkdCk7XG4gICAgICBpZiAoc3AubHVuZ2VUaW1lciA+IDApIHNwLmx1bmdlVGltZXIgPSBNYXRoLm1heCgwLCBzcC5sdW5nZVRpbWVyIC0gZHQpO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSB0aGlzLnJhaWRlcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLnJhaWRlcnNbaV07XG4gICAgICBpZiAoci5hdHRhY2tDb29sZG93biA+IDApIHIuYXR0YWNrQ29vbGRvd24gPSBNYXRoLm1heCgwLCByLmF0dGFja0Nvb2xkb3duIC0gZHQpO1xuXG4gICAgICBpZiAoci5yZXRyZWF0aW5nKSB7XG4gICAgICAgIHIueCArPSAxLjY1ICogZHQ7XG4gICAgICAgIGlmIChyLnggPiBHUklEX0NPTFMgKyAwLjYpIHtcbiAgICAgICAgICB0aGlzLnJhaWRlcnMuc3BsaWNlKGksIDEpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBmb3IgbmVhcmJ5IFNwZWFybWFuIGVuZ2FnZW1lbnRcbiAgICAgIGxldCBuZWFyZXN0U3BlYXJtYW46IFNwZWFybWFuRW50aXR5IHwgbnVsbCA9IG51bGw7XG4gICAgICBsZXQgYmVzdERpc3QgPSAxLjc1O1xuICAgICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLnNwZWFybWVuKSB7XG4gICAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KHNwLmNvbCAtIHIueCwgc3Aucm93IC0gci55KTtcbiAgICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgICBuZWFyZXN0U3BlYXJtYW4gPSBzcDtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAobmVhcmVzdFNwZWFybWFuKSB7XG4gICAgICAgIC8vIEVuZ2FnZSBpbiBtZWxlZVxuICAgICAgICBpZiAobmVhcmVzdFNwZWFybWFuLmF0dGFja0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICBuZWFyZXN0U3BlYXJtYW4uYXR0YWNrQ29vbGRvd24gPSAwLjc1O1xuICAgICAgICAgIG5lYXJlc3RTcGVhcm1hbi5sdW5nZVRpbWVyID0gMC4yNTtcbiAgICAgICAgICByLmhwIC09IDI4O1xuICAgICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICAgIHR5cGU6ICdDTEFTSCcsXG4gICAgICAgICAgICBjb2w6IE1hdGgucm91bmQoci54KSxcbiAgICAgICAgICAgIHJvdzogTWF0aC5yb3VuZChyLnkpLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICAgIGlmIChyLmF0dGFja0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICByLmF0dGFja0Nvb2xkb3duID0gMS4wNTtcbiAgICAgICAgICBuZWFyZXN0U3BlYXJtYW4uaHAgLT0gMTI7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAobmVhcmVzdFNwZWFybWFuLmhwIDw9IDApIHtcbiAgICAgICAgICB0aGlzLnNwZWFybWVuID0gdGhpcy5zcGVhcm1lbi5maWx0ZXIoKHMpID0+IHMuaWQgIT09IG5lYXJlc3RTcGVhcm1hbiEuaWQpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChyLmhwIDw9IDApIHtcbiAgICAgICAgICB0aGlzLnJhaWRlcnMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIHRoaXMudGVuc2lvbiA9IE1hdGgubWF4KDAsIHRoaXMudGVuc2lvbiAtIDgpO1xuICAgICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICAgIHR5cGU6ICdSQUlERVJfREVGRUFURUQnLFxuICAgICAgICAgICAgY29sOiBNYXRoLnJvdW5kKHIueCksXG4gICAgICAgICAgICByb3c6IE1hdGgucm91bmQoci55KSxcbiAgICAgICAgICAgIHRleHQ6ICdSYWlkZXIgcmVwZWxsZWQhJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gT3RoZXJ3aXNlIG1hcmNoIHdlc3QgYWxvbmcgdGhlIGNhbmFsIHRvd2FyZCBmcm9udGllciBnYXRlIC0+IGlubmVyIGdhdGUgLT4gemlnZ3VyYXRcbiAgICAgIGNvbnN0IHRhcmdldEdhdGUgPSB0aGlzLmZpbmRSYWlkZXJUYXJnZXQocik7XG4gICAgICBjb25zdCBkeCA9IHRhcmdldEdhdGUuY29sIC0gci54O1xuICAgICAgY29uc3QgZHkgPSB0YXJnZXRHYXRlLnJvdyAtIHIueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG5cbiAgICAgIGlmIChkaXN0ID4gMC4zNSkge1xuICAgICAgICBjb25zdCBtb3ZlU3BlZWQgPSAwLjkyO1xuICAgICAgICByLnggKz0gKGR4IC8gZGlzdCkgKiBtb3ZlU3BlZWQgKiBkdDtcbiAgICAgICAgci55ICs9IChkeSAvIGRpc3QpICogbW92ZVNwZWVkICogZHQ7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBBdHRhY2sgdGFyZ2V0IGdhdGUgb3IgemlnZ3VyYXQhXG4gICAgICAgIGlmIChyLmF0dGFja0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICByLmF0dGFja0Nvb2xkb3duID0gMS4wO1xuICAgICAgICAgIGNvbnN0IHRhcmdldFRpbGUgPSB0aGlzLmdldFRpbGUodGFyZ2V0R2F0ZS5jb2wsIHRhcmdldEdhdGUucm93KTtcbiAgICAgICAgICBpZiAodGFyZ2V0VGlsZSAmJiAodGFyZ2V0VGlsZS50eXBlID09PSAnRlJPTlRJRVJfR0FURScgfHwgdGFyZ2V0VGlsZS50eXBlID09PSAnR0FURScpKSB7XG4gICAgICAgICAgICB0YXJnZXRUaWxlLmdhdGVIcCA9IE1hdGgubWF4KDAsIHRhcmdldFRpbGUuZ2F0ZUhwIC0gMjYpO1xuICAgICAgICAgICAgdGhpcy5wdXNoRXZlbnQoe1xuICAgICAgICAgICAgICB0eXBlOiAnQ0xBU0gnLFxuICAgICAgICAgICAgICBjb2w6IHRhcmdldFRpbGUuY29sLFxuICAgICAgICAgICAgICByb3c6IHRhcmdldFRpbGUucm93LFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBpZiAodGFyZ2V0VGlsZS5nYXRlSHAgPD0gMCkge1xuICAgICAgICAgICAgICB0YXJnZXRUaWxlLmdhdGVTdGF0ZSA9ICdCUk9LRU4nO1xuICAgICAgICAgICAgICB0aGlzLmNpdHlJbnRlZ3JpdHkgPSBNYXRoLm1heCgwLCB0aGlzLmNpdHlJbnRlZ3JpdHkgLSAxMCk7XG4gICAgICAgICAgICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgICAgICAgICAgICB0eXBlOiAnR0FURV9CUk9LRU4nLFxuICAgICAgICAgICAgICAgIGNvbDogdGFyZ2V0VGlsZS5jb2wsXG4gICAgICAgICAgICAgICAgcm93OiB0YXJnZXRUaWxlLnJvdyxcbiAgICAgICAgICAgICAgICB0ZXh0OiAnUmFpZGVycyBzbWFzaGVkIGEgc2x1aWNlIGdhdGUhJyxcbiAgICAgICAgICAgICAgICBkYW5nZXI6IHRydWUsXG4gICAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSBpZiAodGFyZ2V0VGlsZSAmJiB0YXJnZXRUaWxlLnR5cGUgPT09ICdaSUdHVVJBVCcpIHtcbiAgICAgICAgICAgIHRoaXMuY2l0eUludGVncml0eSA9IE1hdGgubWF4KDAsIHRoaXMuY2l0eUludGVncml0eSAtIDEyKTtcbiAgICAgICAgICAgIHRoaXMuYmFybGV5ID0gTWF0aC5tYXgoMCwgdGhpcy5iYXJsZXkgLSAxNCk7XG4gICAgICAgICAgICB0aGlzLnB1c2hFdmVudCh7XG4gICAgICAgICAgICAgIHR5cGU6ICdDTEFTSCcsXG4gICAgICAgICAgICAgIGNvbDogdGFyZ2V0VGlsZS5jb2wsXG4gICAgICAgICAgICAgIHJvdzogdGFyZ2V0VGlsZS5yb3csXG4gICAgICAgICAgICAgIHRleHQ6ICdSYWlkZXJzIHBpbGxhZ2UgdGhlIGdyYW5hcnkhJyxcbiAgICAgICAgICAgICAgZGFuZ2VyOiB0cnVlLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5kUmFpZGVyVGFyZ2V0KHI6IFJhaWRlckVudGl0eSk6IHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH0ge1xuICAgIC8vIEZpcnN0IHNtYXNoIGZyb250aWVyIGdhdGUgb24gdGhlaXIgbGFuZSBpZiBpbnRhY3RcbiAgICBjb25zdCBmcm9udGllciA9IHRoaXMuZ2V0VGlsZShHUklEX0NPTFMgLSAxLCByLmxhbmVSb3cpO1xuICAgIGlmIChmcm9udGllciAmJiBmcm9udGllci5nYXRlU3RhdGUgIT09ICdCUk9LRU4nKSB7XG4gICAgICByZXR1cm4geyBjb2w6IGZyb250aWVyLmNvbCwgcm93OiBmcm9udGllci5yb3cgfTtcbiAgICB9XG4gICAgLy8gTmV4dCBzbWFzaCBpbm5lciBnYXRlIGF0IGNvbCAxMiBvciBjb2wgOCBvbiB0aGVpciBsYW5lXG4gICAgZm9yIChjb25zdCBjIG9mIFsxMiwgOCwgNl0pIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLmdldFRpbGUoYywgci5sYW5lUm93KTtcbiAgICAgIGlmIChnICYmIGcudHlwZSA9PT0gJ0dBVEUnICYmIGcuZ2F0ZVN0YXRlICE9PSAnQlJPS0VOJykge1xuICAgICAgICByZXR1cm4geyBjb2w6IGcuY29sLCByb3c6IGcucm93IH07XG4gICAgICB9XG4gICAgfVxuICAgIC8vIEZpbmFsbHkgbWFyY2ggb24gdGhlIFppZ2d1cmF0IHN0b3JlaG91c2VcbiAgICByZXR1cm4geyBjb2w6IDEyLCByb3c6IDQgfTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tXaW5Mb3NzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmJhcmxleSA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoZmFsc2UsICdUaGUgY2l0eSBiYXJsZXkgc3RvcmVob3VzZXMgcmFuIGRyeS4gRmFtaW5lIGVuZGVkIHlvdXIgc3Rld2FyZHNoaXAuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLmNpdHlJbnRlZ3JpdHkgPD0gMCkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKGZhbHNlLCAnRmxvb2R3YXRlcnMgYW5kIHJhaWRlcnMgb3ZlcndoZWxtZWQgdGhlIHppZ2d1cmF0IHN0b3JlaG91c2UuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hHYW1lKHZpY3Rvcnk6IGJvb2xlYW4sIHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMudmljdG9yeSA9IHZpY3Rvcnk7XG4gICAgdGhpcy5lbmRSZWFzb24gPSByZWFzb247XG4gICAgY29uc3QgZmluYWxTY29yZSA9IHRoaXMuZ2V0U2NvcmUoKTtcbiAgICBpZiAoZmluYWxTY29yZSA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICB0aGlzLmhpZ2hTY29yZSA9IGZpbmFsU2NvcmU7XG4gICAgfVxuICAgIHRoaXMucHVzaEV2ZW50KHtcbiAgICAgIHR5cGU6ICdHQU1FX0VORCcsXG4gICAgICB0ZXh0OiByZWFzb24sXG4gICAgICBkYW5nZXI6ICF2aWN0b3J5LFxuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgc3VtZXJBdWRpbyB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgQ09TVFMsIFNFQVNPTl9DT05GSUdTLCBXYXRlcnNoZWRTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFRheFJhdGUsIFRvb2xJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgVUlDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBzaW06IFdhdGVyc2hlZFNpbXVsYXRpb247XG4gIHByaXZhdGUgb25TdGFydDogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSB0b3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWh1ZCcpITtcbiAgcHJpdmF0ZSBib3R0b21IdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWh1ZCcpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1vdmVybGF5JykhO1xuICBwcml2YXRlIGFsZXJ0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsZXJ0LWJhbm5lcicpITtcblxuICBwcml2YXRlIGh1ZEJhcmxleSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYmFybGV5JykhO1xuICBwcml2YXRlIGh1ZExhYm9yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1sYWJvcicpITtcbiAgcHJpdmF0ZSBodWRTZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbicpITtcbiAgcHJpdmF0ZSBzZWFzb25Eb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLWRvdCcpITtcbiAgcHJpdmF0ZSBodWRUZW5zaW9uVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10ZW5zaW9uLXZhbCcpITtcbiAgcHJpdmF0ZSB0ZW5zaW9uRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0ZW5zaW9uLWZpbGwnKSE7XG4gIHByaXZhdGUgaHVkSW50ZWdyaXR5VmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1pbnRlZ3JpdHktdmFsJykhO1xuICBwcml2YXRlIGludGVncml0eUZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW50ZWdyaXR5LWZpbGwnKSE7XG5cbiAgcHJpdmF0ZSBpbnNwZWN0b3JUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwZWN0b3ItdGl0bGUnKSE7XG4gIHByaXZhdGUgaW5zcGVjdG9yQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwZWN0b3ItYm9keScpITtcbiAgcHJpdmF0ZSB0aXRsZVJlY29yZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1yZWNvcmQnKSE7XG5cbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kU3VidGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN1YnRpdGxlJykhO1xuICBwcml2YXRlIGVuZFJlYXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtcmVhc29uJykhO1xuICBwcml2YXRlIGVuZFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zY29yZScpITtcbiAgcHJpdmF0ZSBlbmRIYXJ2ZXN0ZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWhhcnZlc3RlZCcpITtcbiAgcHJpdmF0ZSBlbmRZZWFycyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQteWVhcnMnKSE7XG4gIHByaXZhdGUgZW5kQmVzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtYmVzdCcpITtcblxuICBwcml2YXRlIGJ0blNwZWVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZCcpITtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykhO1xuICBwcml2YXRlIHRvb2xCdXR0b25zOiBIVE1MQnV0dG9uRWxlbWVudFtdID0gW107XG4gIHByaXZhdGUgdGF4QnV0dG9uczogSFRNTEJ1dHRvbkVsZW1lbnRbXSA9IFtdO1xuXG4gIHByaXZhdGUgYmFubmVyVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGlzQ29hcnNlID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKS5tYXRjaGVzID8/IGZhbHNlO1xuICBwcml2YXRlIGxhc3RTY3JlZW4gPSAnJztcblxuICBjb25zdHJ1Y3RvcihzaW06IFdhdGVyc2hlZFNpbXVsYXRpb24sIG9uU3RhcnQ6ICgpID0+IHZvaWQsIG9uUmVzdGFydDogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMub25TdGFydCA9IG9uU3RhcnQ7XG4gICAgdGhpcy5vblJlc3RhcnQgPSBvblJlc3RhcnQ7XG5cbiAgICB0aGlzLnRvb2xCdXR0b25zID0gQXJyYXkuZnJvbShkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRvb2wtYnRuJykpO1xuICAgIHRoaXMudGF4QnV0dG9ucyA9IEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXRheF0nKSk7XG5cbiAgICB0aGlzLmJpbmRDb250cm9scygpO1xuICAgIHRoaXMuc3luYygpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kQ29udHJvbHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhcnQtYnRuJykhO1xuICAgIGNvbnN0IHJlc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVzdGFydC1idG4nKSE7XG5cbiAgICBzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHN1bWVyQXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHN1bWVyQXVkaW8ucGxheSgnY2xpY2snLCAwLjcpO1xuICAgICAgdGhpcy5vblN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICByZXN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc3VtZXJBdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgc3VtZXJBdWRpby5wbGF5KCdjbGljaycsIDAuNyk7XG4gICAgICB0aGlzLm9uUmVzdGFydCgpO1xuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy50b29sQnV0dG9ucykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBzdW1lckF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHN1bWVyQXVkaW8ucGxheSgnY2xpY2snLCAwLjU1KTtcbiAgICAgICAgY29uc3QgdG9vbCA9IGJ0bi5kYXRhc2V0LnRvb2wgYXMgVG9vbElkO1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RUb29sKHRvb2wpO1xuICAgICAgICB0aGlzLnN5bmMoKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgYnRuIG9mIHRoaXMudGF4QnV0dG9ucykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBzdW1lckF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHN1bWVyQXVkaW8ucGxheSgnY2xpY2snLCAwLjU1KTtcbiAgICAgICAgY29uc3QgcmF0ZSA9IGJ0bi5kYXRhc2V0LnRheCBhcyBUYXhSYXRlO1xuICAgICAgICB0aGlzLnNpbS5zZXRUYXhSYXRlKHJhdGUpO1xuICAgICAgICB0aGlzLnN5bmMoKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuYnRuU3BlZWQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzdW1lckF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41KTtcbiAgICAgIHRoaXMuc2ltLnNwZWVkTXVsdGlwbGllciA9IHRoaXMuc2ltLnNwZWVkTXVsdGlwbGllciA9PT0gMSA/IDIgOiAxO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHN1bWVyQXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NGWCc7XG4gICAgfSk7XG5cbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgICAgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpIHtcbiAgICAgICAgICBpZiAodGhpcy5zaW0uc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgICAgICBzdW1lckF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgICB0aGlzLm9uU3RhcnQoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBrZXlNYXA6IFJlY29yZDxzdHJpbmcsIFRvb2xJZD4gPSB7XG4gICAgICAgICcxJzogJ1NVUlZFWScsXG4gICAgICAgICcyJzogJ0dBVEUnLFxuICAgICAgICAnMyc6ICdMRVZFRScsXG4gICAgICAgICc0JzogJ1NJTFRfQ1JFVycsXG4gICAgICAgICc1JzogJ1NQRUFSTUFOJyxcbiAgICAgICAgJzYnOiAnUEFZT0ZGJyxcbiAgICAgIH07XG4gICAgICBpZiAoa2V5TWFwW2Uua2V5XSkge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RUb29sKGtleU1hcFtlLmtleV0pO1xuICAgICAgICB0aGlzLnN5bmMoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAoZS5rZXkgPT09ICdBcnJvd1VwJyB8fCBlLmtleSA9PT0gJ3cnIHx8IGUua2V5ID09PSAnVycpIHtcbiAgICAgICAgdGhpcy5zaW0ubW92ZU92ZXJzZWVyQnkoMCwgLTEpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93RG93bicgfHwgZS5rZXkgPT09ICdzJyB8fCBlLmtleSA9PT0gJ1MnKSB7XG4gICAgICAgIHRoaXMuc2ltLm1vdmVPdmVyc2VlckJ5KDAsIDEpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ0Fycm93TGVmdCcgfHwgZS5rZXkgPT09ICdhJyB8fCBlLmtleSA9PT0gJ0EnKSB7XG4gICAgICAgIHRoaXMuc2ltLm1vdmVPdmVyc2VlckJ5KC0xLCAwKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdBcnJvd1JpZ2h0JyB8fCBlLmtleSA9PT0gJ2QnIHx8IGUua2V5ID09PSAnRCcpIHtcbiAgICAgICAgdGhpcy5zaW0ubW92ZU92ZXJzZWVyQnkoMSwgMCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnZScgfHwgZS5rZXkgPT09ICdFJykge1xuICAgICAgICBpZiAodGhpcy5zaW0uc2VsZWN0ZWRUaWxlKSB7XG4gICAgICAgICAgdGhpcy5zaW0uYXBwbHlUb29sQXQodGhpcy5zaW0uc2VsZWN0ZWRUaWxlLmNvbCwgdGhpcy5zaW0uc2VsZWN0ZWRUaWxlLnJvdyk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcgJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc2ltLnBhdXNlZCA9ICF0aGlzLnNpbS5wYXVzZWQ7XG4gICAgICAgIHRoaXMuc2hvd0Jhbm5lcih0aGlzLnNpbS5wYXVzZWQgPyAnU3Rld2FyZHNoaXAgUGF1c2VkJyA6ICdTdGV3YXJkc2hpcCBSZXN1bWVkJywgZmFsc2UpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSBzdW1lckF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NGWCc7XG4gICAgICB9XG4gICAgICB0aGlzLnN5bmMoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93QmFubmVyKHRleHQ6IHN0cmluZywgZGFuZ2VyID0gZmFsc2UpOiB2b2lkIHtcbiAgICB0aGlzLmFsZXJ0QmFubmVyLnRleHRDb250ZW50ID0gdGV4dDtcbiAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIGRhbmdlcik7XG4gICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG5cbiAgICBpZiAodGhpcy5iYW5uZXJUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLmJhbm5lclRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy5iYW5uZXJUaW1lciA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuYWxlcnRCYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH0sIDQyMDApO1xuICB9XG5cbiAgcHVibGljIHN5bmMoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG5cbiAgICAvLyBTY3JlZW4gdHJhbnNpdGlvbnNcbiAgICBpZiAoc25hcC5zY3JlZW4gIT09IHRoaXMubGFzdFNjcmVlbikge1xuICAgICAgdGhpcy5sYXN0U2NyZWVuID0gc25hcC5zY3JlZW47XG4gICAgICBjb25zdCBpc1BsYXlpbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgICAgdGhpcy5ib3R0b21IdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsICFpc1BsYXlpbmcpO1xuICAgICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaHVkLWhpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdodWQtaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuXG4gICAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9IHNuYXAudmljdG9yeSA/ICdTVEVXQVJEU0hJUCBDT01QTEVURScgOiAnU1RFV0FSRFNISVAgRU5ERUQnO1xuICAgICAgICB0aGlzLmVuZFN1YnRpdGxlLnRleHRDb250ZW50ID0gc25hcC52aWN0b3J5XG4gICAgICAgICAgPyAnVGhlIENhbmFscyBvZiBTdW1lciBGbG91cmlzaCdcbiAgICAgICAgICA6ICdUaGUgUml2ZXJzIENsYWltZWQgdGhlIEhhcnZlc3QnO1xuICAgICAgICB0aGlzLmVuZFJlYXNvbi50ZXh0Q29udGVudCA9IHNuYXAuZW5kUmVhc29uO1xuICAgICAgICB0aGlzLmVuZFNjb3JlLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuc2NvcmUpO1xuICAgICAgICB0aGlzLmVuZEhhcnZlc3RlZC50ZXh0Q29udGVudCA9IGAke3NuYXAudG90YWxIYXJ2ZXN0ZWR9IEJhcmxleWA7XG4gICAgICAgIHRoaXMuZW5kWWVhcnMudGV4dENvbnRlbnQgPSBgJHtzbmFwLnllYXJ9IC8gJHtzbmFwLm1heFllYXJzfWA7XG4gICAgICAgIHRoaXMuZW5kQmVzdC50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmhpZ2hTY29yZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnRpdGxlUmVjb3JkLnRleHRDb250ZW50ID1cbiAgICAgICAgdGhpcy5zaW0uaGlnaFNjb3JlID4gMFxuICAgICAgICAgID8gYEJlc3QgU3Rld2FyZHNoaXAgU2NvcmU6ICR7dGhpcy5zaW0uaGlnaFNjb3JlfSBcdTAwQjcgR3VpZGUgU3VtZXIgdGhyb3VnaCA0IGZsb29kIHllYXJzLmBcbiAgICAgICAgICA6ICdHdWlkZSBTdW1lciB0aHJvdWdoIDQgZmxvb2QgeWVhcnMgdG8gY29tcGxldGUgeW91ciBzdGV3YXJkc2hpcC4nO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRvcCBIVUQgdmFsdWVzXG4gICAgdGhpcy5odWRCYXJsZXkudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5iYXJsZXkpO1xuICAgIHRoaXMuaHVkQmFybGV5LmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCBzbmFwLmJhcmxleSA8IDM1KTtcbiAgICB0aGlzLmh1ZEJhcmxleS5jbGFzc0xpc3QudG9nZ2xlKCdnb29kJywgc25hcC5iYXJsZXkgPj0gMTQwKTtcblxuICAgIHRoaXMuaHVkTGFib3IudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5sYWJvcik7XG4gICAgY29uc3Qgc0NmZyA9IFNFQVNPTl9DT05GSUdTW3NuYXAuc2Vhc29uXTtcbiAgICB0aGlzLmh1ZFNlYXNvbi50ZXh0Q29udGVudCA9IGBZciAke3NuYXAueWVhcn0vJHtzbmFwLm1heFllYXJzfSBcdTAwQjcgJHtzQ2ZnLmxhYmVsfWA7XG4gICAgdGhpcy5zZWFzb25Eb3Quc3R5bGUuYmFja2dyb3VuZENvbG9yID0gc0NmZy5jb2xvcjtcblxuICAgIHRoaXMuaHVkVGVuc2lvblZhbC50ZXh0Q29udGVudCA9IGAke3NuYXAudGVuc2lvbn0lYDtcbiAgICB0aGlzLnRlbnNpb25GaWxsLnN0eWxlLndpZHRoID0gYCR7c25hcC50ZW5zaW9ufSVgO1xuXG4gICAgdGhpcy5odWRJbnRlZ3JpdHlWYWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLmNpdHlJbnRlZ3JpdHl9JWA7XG4gICAgdGhpcy5pbnRlZ3JpdHlGaWxsLnN0eWxlLndpZHRoID0gYCR7c25hcC5jaXR5SW50ZWdyaXR5fSVgO1xuXG4gICAgdGhpcy5idG5TcGVlZC50ZXh0Q29udGVudCA9IGAke3NuYXAuc3BlZWRNdWx0aXBsaWVyfVx1MDBEN2A7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gc3VtZXJBdWRpby5pc011dGVkKCkgPyAnTXV0ZWQnIDogJ1NGWCc7XG5cbiAgICAvLyBBY3RpdmUgdGF4IGJ1dHRvblxuICAgIGZvciAoY29uc3QgYnRuIG9mIHRoaXMudGF4QnV0dG9ucykge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGJ0bi5kYXRhc2V0LnRheCA9PT0gc25hcC50YXhSYXRlKTtcbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgdG9vbCBidXR0b24gKyBQYXlvZmYgaGlnaGxpZ2h0IHdoZW4gcmFpZGVycyBhY3RpdmUgb3IgdGVuc2lvbiBoaWdoXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy50b29sQnV0dG9ucykge1xuICAgICAgY29uc3QgdGlkID0gYnRuLmRhdGFzZXQudG9vbCBhcyBUb29sSWQ7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgdGlkID09PSBzbmFwLnNlbGVjdGVkVG9vbCk7XG4gICAgICBpZiAodGlkID09PSAnUEFZT0ZGJykge1xuICAgICAgICBjb25zdCB1cmdlbnQgPSAoc25hcC5hY3RpdmVSYWlkZXJzID4gMCB8fCBzbmFwLnRlbnNpb24gPj0gNjUpICYmIHNuYXAuYmFybGV5ID49IENPU1RTLlBBWU9GRl9CQVJMRVk7XG4gICAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdwYXlvZmYtcmVhZHknLCB1cmdlbnQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBUaWxlIEluc3BlY3RvclxuICAgIHRoaXMudXBkYXRlSW5zcGVjdG9yKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUluc3BlY3RvcigpOiB2b2lkIHtcbiAgICBjb25zdCBzZWwgPSB0aGlzLnNpbS5zZWxlY3RlZFRpbGU7XG4gICAgY29uc3QgdmVyYiA9IHRoaXMuaXNDb2Fyc2UgPyAnVGFwJyA6ICdDbGljayc7XG4gICAgaWYgKCFzZWwpIHtcbiAgICAgIHRoaXMuaW5zcGVjdG9yVGl0bGUudGV4dENvbnRlbnQgPSBcIk92ZXJzZWVyJ3MgVGFibGV0XCI7XG4gICAgICB0aGlzLmluc3BlY3RvckJvZHkudGV4dENvbnRlbnQgPSBgJHt2ZXJifSBhbnkgdGlsZSB0byBzdXJ2ZXkgd2F0ZXIgZmxvdywgY2FuYWwgc2lsdCwgb3IgYmFybGV5IGNyb3BzLmA7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgdGlsZSA9IHRoaXMuc2ltLmdldFRpbGUoc2VsLmNvbCwgc2VsLnJvdyk7XG4gICAgaWYgKCF0aWxlKSByZXR1cm47XG5cbiAgICBpZiAodGlsZS50eXBlID09PSAnR0FURScgfHwgdGlsZS50eXBlID09PSAnRlJPTlRJRVJfR0FURScpIHtcbiAgICAgIGNvbnN0IGxhYmVsID0gdGlsZS50eXBlID09PSAnRlJPTlRJRVJfR0FURScgPyAnRnJvbnRpZXIgU2x1aWNlIEdhdGUnIDogJ0lycmlnYXRpb24gU2x1aWNlIEdhdGUnO1xuICAgICAgdGhpcy5pbnNwZWN0b3JUaXRsZS50ZXh0Q29udGVudCA9IGAke2xhYmVsfSBcdTAwQjcgJHt0aWxlLmdhdGVTdGF0ZX1gO1xuICAgICAgdGhpcy5pbnNwZWN0b3JCb2R5LnRleHRDb250ZW50ID1cbiAgICAgICAgdGlsZS5nYXRlU3RhdGUgPT09ICdCUk9LRU4nXG4gICAgICAgICAgPyBgU21hc2hlZCBieSByYWlkZXJzISBVc2UgR2F0ZSB0b29sICgke0NPU1RTLlJFUEFJUl9HQVRFX0xBQk9SfSBMYWJvcikgdG8gcmVwYWlyLmBcbiAgICAgICAgICA6IGBGbG93OiAke01hdGgucm91bmQodGlsZS53YXRlckxldmVsICogMTAwKX0lIFx1MDBCNyBTaWx0OiAke01hdGgucm91bmQodGlsZS5zaWx0KX0lLiBVc2UgR2F0ZSB0b29sIHRvIGN5Y2xlIE9wZW4gLyBEaXZlcnQgLyBDbG9zZWQuYDtcbiAgICB9IGVsc2UgaWYgKHRpbGUudHlwZSA9PT0gJ0NBTkFMJyB8fCB0aWxlLnR5cGUgPT09ICdSSVZFUl9TT1VSQ0UnKSB7XG4gICAgICB0aGlzLmluc3BlY3RvclRpdGxlLnRleHRDb250ZW50ID1cbiAgICAgICAgdGlsZS50eXBlID09PSAnUklWRVJfU09VUkNFJyA/ICdSaXZlciBIZWFkd2F0ZXJzJyA6IGAke3RpbGUuYmFzaW4gPT09ICdVUFNUUkVBTScgPyAnVXBzdHJlYW0nIDogJ0Rvd25zdHJlYW0nfSBDYW5hbGA7XG4gICAgICB0aGlzLmluc3BlY3RvckJvZHkudGV4dENvbnRlbnQgPVxuICAgICAgICB0aWxlLnNpbHQgPj0gNjVcbiAgICAgICAgICA/IGBTaWx0OiAke01hdGgucm91bmQodGlsZS5zaWx0KX0lIChGTE9PRCBSSVNLISkgXHUwMEI3IERpc3BhdGNoIFNpbHQgQ3JldyAoJHtDT1NUUy5TSUxUX0xBQk9SfSBMYWJvcikuYFxuICAgICAgICAgIDogYFdhdGVyOiAke01hdGgucm91bmQodGlsZS53YXRlckxldmVsICogMTAwKX0lIFx1MDBCNyBTaWx0OiAke01hdGgucm91bmQodGlsZS5zaWx0KX0lLiBDbGVhciBzaWx0IGJlZm9yZSBpdCBvdmVyZmxvd3MuYDtcbiAgICB9IGVsc2UgaWYgKHRpbGUudHlwZSA9PT0gJ0ZBUk0nKSB7XG4gICAgICBjb25zdCBzdGF0ZSA9IHRpbGUuZmxvb2RlZFxuICAgICAgICA/ICdGTE9PREVEJ1xuICAgICAgICA6IHRpbGUubW9pc3R1cmUgPCAyNFxuICAgICAgICAgID8gJ1BBUkNIRUQnXG4gICAgICAgICAgOiB0aWxlLmNyb3BHcm93dGggPiA3OFxuICAgICAgICAgICAgPyAnUklQRSBCQVJMRVknXG4gICAgICAgICAgICA6ICdJUlJJR0FURUQnO1xuICAgICAgdGhpcy5pbnNwZWN0b3JUaXRsZS50ZXh0Q29udGVudCA9IGAke3RpbGUuYmFzaW4gPT09ICdVUFNUUkVBTScgPyAnVXBzdHJlYW0nIDogJ0Rvd25zdHJlYW0nfSBQbG90IFx1MDBCNyAke3N0YXRlfWA7XG4gICAgICB0aGlzLmluc3BlY3RvckJvZHkudGV4dENvbnRlbnQgPSBgTW9pc3R1cmU6ICR7TWF0aC5yb3VuZCh0aWxlLm1vaXN0dXJlKX0lIFx1MDBCNyBCYXJsZXk6ICR7TWF0aC5yb3VuZCh0aWxlLmNyb3BHcm93dGgpfSUgXHUwMEI3IE1vcmFsZTogJHtNYXRoLnJvdW5kKHRoaXMuc2ltLm1vcmFsZSl9JS5gO1xuICAgIH0gZWxzZSBpZiAodGlsZS50eXBlID09PSAnQkFOSycpIHtcbiAgICAgIHRoaXMuaW5zcGVjdG9yVGl0bGUudGV4dENvbnRlbnQgPSB0aWxlLmhhc0xldmVlID8gYE11ZGJyaWNrIExldmVlICgke01hdGgucm91bmQodGlsZS5sZXZlZUhwKX0lKWAgOiAnQ2xheSBDYW5hbCBCYW5rJztcbiAgICAgIHRoaXMuaW5zcGVjdG9yQm9keS50ZXh0Q29udGVudCA9IHRpbGUuaGFzTGV2ZWVcbiAgICAgICAgPyAnU2hpZWxkcyBuZWFyYnkgcGxvdHMgJiBjaXR5IGZyb20gY2FuYWwgb3ZlcmZsb3cuIENhbiBzdGF0aW9uIGEgU3BlYXJtYW4uJ1xuICAgICAgICA6IGBCdWlsZCBMZXZlZSAoJHtDT1NUUy5MRVZFRV9MQUJPUn0gTGFib3IpIHRvIGJsb2NrIGZsb29kcywgb3Igc3RhdGlvbiBhIFNwZWFybWFuLmA7XG4gICAgfSBlbHNlIGlmICh0aWxlLnR5cGUgPT09ICdaSUdHVVJBVCcpIHtcbiAgICAgIHRoaXMuaW5zcGVjdG9yVGl0bGUudGV4dENvbnRlbnQgPSAnWmlnZ3VyYXQgJiBHcmFuYXJ5IFN0b3JlaG91c2UnO1xuICAgICAgdGhpcy5pbnNwZWN0b3JCb2R5LnRleHRDb250ZW50ID0gYEludGVncml0eTogJHtNYXRoLnJvdW5kKHRoaXMuc2ltLmNpdHlJbnRlZ3JpdHkpfSUgXHUwMEI3IERvd25zdHJlYW0gT3V0ZmxvdzogJHtNYXRoLnJvdW5kKHRoaXMuc2ltLmRvd25zdHJlYW1GbG93ICogMTAwKX0lIChUcmVhdHk6ICR7TWF0aC5yb3VuZCh0aGlzLnNpbS50YXJnZXRGbG93ICogMTAwKX0lKS5gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmluc3BlY3RvclRpdGxlLnRleHRDb250ZW50ID0gJ0FsbHV2aWFsIENsYXkgRWRnZSc7XG4gICAgICB0aGlzLmluc3BlY3RvckJvZHkudGV4dENvbnRlbnQgPSBgVGF4IE1vcmFsZTogJHtNYXRoLnJvdW5kKHRoaXMuc2ltLm1vcmFsZSl9JS4gU3RhdGlvbiBTcGVhcm1lbiBhbG9uZyBlYXN0ZXJuIGJhbmtzIHRvIGludGVyY2VwdCByYWlkZXJzLmA7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FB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LFdBQUcsS0FBSztBQUFBLE1BQ1Y7QUFBQSxNQUNBLFdBQVcsTUFBYztBQUN2QixZQUFJLFdBQVcsSUFBSTtBQUNuQixXQUFHLEtBQUs7QUFBQSxNQUNWO0FBQUEsTUFDQSxZQUFZLEtBQWEsS0FBYTtBQUNwQyxjQUFNLEtBQUssSUFBSSxZQUFZLEtBQUssR0FBRztBQUNuQyxXQUFHLEtBQUs7QUFDUixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsV0FBVyxNQUFlO0FBQ3hCLFlBQUksV0FBVyxJQUFJO0FBQ25CLFdBQUcsS0FBSztBQUFBLE1BQ1Y7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLGNBQU0sS0FBSyxJQUFJLGNBQWM7QUFDN0IsV0FBRyxLQUFLO0FBQ1IsZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsVUFBTSxTQUF1QztBQUFBLE1BQzNDLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxNQUNmLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sY0FBYztBQUFBLFFBQ2QsV0FBVztBQUFBLE1BQ2I7QUFBQSxNQUNBLFdBQVc7QUFBQSxRQUNULFVBQVUsQ0FBQyxTQUFTO0FBQ2xCLHlDQUErQixJQUFJO0FBQUEsUUFDckM7QUFBQSxNQUNGO0FBQUEsTUFDQSxPQUFPLENBQUMsU0FBUztBQUFBLElBQ25CO0FBRUEsVUFBTSxhQUFhLElBQUksZUFBQUEsUUFBTyxLQUFLLE1BQU07QUFHekMsZUFBVyxRQUFRLGlCQUFpQixvQkFBb0IsQ0FBQyxNQUFNO0FBQzdELFFBQUUsZUFBZTtBQUNqQixVQUFJLFNBQVM7QUFBQSxJQUNmLENBQUM7QUFDRCxlQUFXLFFBQVEsaUJBQWlCLHdCQUF3QixNQUFNO0FBQ2hFLFVBQUksU0FBUztBQUFBLElBQ2YsQ0FBQztBQUdEO0FBQUEsTUFDRSxPQUFPO0FBQUEsUUFDTCw0QkFBNEIsS0FBSyxJQUFJLElBQUksV0FBVyxJQUFJLFNBQVMsQ0FBQztBQUFBLE1BQ3BFO0FBQUEsTUFDQSxFQUFFLFlBQVksS0FBTTtBQUFBLElBQ3RCO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
