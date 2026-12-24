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

  // ../tmp/pf-build-phaser-shim-9konG0/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-9konG0/phaser-global-shim.cjs"(exports, module) {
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
  var ByzantineAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "chains_of_byzantium_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/bgm_byzantium.mp3",
        coin: "assets/audio/sfx_coin.wav",
        chain: "assets/audio/sfx_chain.wav",
        catapult: "assets/audio/sfx_catapult.wav",
        impact: "assets/audio/sfx_impact.wav",
        horn: "assets/audio/sfx_horn.wav",
        fire: "assets/audio/sfx_fire.wav",
        decree: "assets/audio/sfx_decree.wav",
        boycott: "assets/audio/sfx_boycott.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    playSfx(key, opts) {
      this.manager.playSfx(key, opts);
    }
    toggleMute() {
      const muted = this.manager.toggleMute();
      return muted;
    }
    isMuted() {
      return this.manager.isMuted();
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/scenes/HarborScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/constants.ts
  var WORLD_WIDTH = 1280;
  var WORLD_HEIGHT = 720;
  var SEA_TOWER_POS = { x: 266, y: 552 };
  var PREFECT_POS = { x: 266, y: 530 };
  var CHAIN_START = { x: 718, y: 344 };
  var CHAIN_END = { x: 976, y: 224 };
  var ROUTE_BLACKSEA = [
    { x: 495, y: 12 },
    { x: 650, y: 145 },
    { x: 848, y: 274 },
    // Chain / Toll Line
    { x: 985, y: 425 },
    { x: 1295, y: 565 }
  ];
  var ROUTE_VENETIAN = [
    { x: 1295, y: 615 },
    { x: 950, y: 465 },
    { x: 870, y: 264 },
    // Chain / Toll Line
    { x: 690, y: 162 },
    { x: 535, y: 12 }
  ];
  var ROUTE_GOLDEN_HORN = [
    { x: 1295, y: 485 },
    { x: 1015, y: 380 },
    { x: 836, y: 278 },
    // Chain / Toll Line
    { x: 645, y: 210 },
    { x: 350, y: 235 }
  ];
  var RAIDER_PATHS = [
    [
      { x: 1300, y: 520 },
      { x: 1040, y: 460 },
      { x: 845, y: 425 }
      // Targets Eastern Sea Wall
    ],
    [
      { x: 1260, y: 660 },
      { x: 960, y: 560 },
      { x: 745, y: 525 }
      // Targets South-East Sea Wall
    ],
    [
      { x: 515, y: 10 },
      { x: 690, y: 165 },
      { x: 855, y: 268 },
      // Must cross Harbor Chain!
      { x: 825, y: 395 }
      // Targets North-East Sea Wall
    ],
    [
      { x: 1120, y: 710 },
      { x: 830, y: 630 },
      { x: 610, y: 595 }
      // Targets Southern Sea Wall
    ]
  ];
  var DROMON_SPAWN = { x: 745, y: 245 };
  var DROMON_PATROL_CENTER = { x: 890, y: 410 };
  var TARIFF_CONFIGS = {
    low: {
      label: "5% Low",
      ratePct: 5,
      baseGold: 14,
      refusalChance: 0,
      frustrationDelta: -10,
      moraleDelta: 2
    },
    balanced: {
      label: "15% Fair",
      ratePct: 15,
      baseGold: 26,
      refusalChance: 0.14,
      frustrationDelta: 3,
      moraleDelta: 0.5
    },
    high: {
      label: "30% High",
      ratePct: 30,
      baseGold: 46,
      refusalChance: 0.42,
      frustrationDelta: 17,
      moraleDelta: -2.5
    }
  };
  var DECREE_CONFIGS = {
    granary: {
      id: "granary",
      name: "Granary",
      baseCost: 40,
      maxLevel: 3,
      effectText: "+22% Morale"
    },
    cistern: {
      id: "cistern",
      name: "Cistern",
      baseCost: 50,
      maxLevel: 3,
      effectText: "+25% Walls"
    },
    code: {
      id: "code",
      name: "Justinian Code",
      baseCost: 60,
      maxLevel: 3,
      effectText: "-Unrest +Gold"
    },
    dromon: {
      id: "dromon",
      name: "Dromon",
      baseCost: 45,
      maxLevel: 99,
      effectText: "Warship"
    }
  };
  var JUSTINIAN_REFORM_NAMES = [
    "Standardized Weights & Measures",
    "Imperial Maritime Fair Court",
    "Corpus Juris Civilis Charter"
  ];
  var DAY_CONFIGS = [
    {
      day: 1,
      durationSec: 42,
      merchantIntervalSec: 4.4,
      raidAtSec: 22,
      raiderCount: 2,
      raiderHp: 60,
      raiderSpeed: 42,
      title: "Spring Trade Winds"
    },
    {
      day: 2,
      durationSec: 46,
      merchantIntervalSec: 3.9,
      raidAtSec: 21,
      raiderCount: 3,
      raiderHp: 75,
      raiderSpeed: 46,
      title: "Venetian Silk Convoy"
    },
    {
      day: 3,
      durationSec: 48,
      merchantIntervalSec: 3.5,
      raidAtSec: 20,
      raiderCount: 4,
      raiderHp: 90,
      raiderSpeed: 50,
      title: "Black Sea Grain Rush"
    },
    {
      day: 4,
      durationSec: 50,
      merchantIntervalSec: 3.2,
      raidAtSec: 18,
      raiderCount: 5,
      raiderHp: 105,
      raiderSpeed: 54,
      title: "Corsair Blockade"
    },
    {
      day: 5,
      durationSec: 54,
      merchantIntervalSec: 3,
      raidAtSec: 16,
      raiderCount: 6,
      raiderHp: 120,
      raiderSpeed: 56,
      title: "Grand Armada Siege"
    }
  ];
  var MAX_DAYS = DAY_CONFIGS.length;
  var CATAPULT_COOLDOWN_SEC = 0.65;
  var BOULDER_FLIGHT_SEC = 0.62;
  var BOULDER_DAMAGE = 55;
  var BOULDER_SPLASH_RADIUS = 82;
  var MAX_ACTIVE_DROMONS = 3;

  // src/scenes/HarborScene.ts
  var HarborScene = class extends import_phaser.default.Scene {
    hooks;
    // World display objects
    bgImage;
    waterShimmerGfx;
    tradeRoutesGfx;
    chainGfx;
    fxGfx;
    prefectSprite;
    catapultRingGfx;
    mapLabels = [];
    // Entities
    merchants = [];
    raiders = [];
    dromons = [];
    boulders = [];
    nextEntityId = 1;
    // Core simulation state
    screen = "title";
    paused = false;
    score = 0;
    bestScore = 0;
    gold = 85;
    walls = 100;
    morale = 100;
    frustration = 0;
    day = 1;
    dayElapsed = 0;
    tariff = "balanced";
    chainRaised = false;
    boycottTimer = 0;
    raidSpawnedThisDay = false;
    raidActive = false;
    raidersToSpawn = 0;
    raiderSpawnTimer = 0;
    raidersSunk = 0;
    shipsCollected = 0;
    granaryLevel = 0;
    cisternLevel = 0;
    codeLevel = 0;
    bannedGuild = null;
    banTimer = 0;
    merchantSpawnTimer = 1.4;
    catapultCooldown = 0;
    animTime = 0;
    hudEmitAccum = 0;
    resizeHandler;
    lastGamepadButtons = [];
    constructor() {
      super({ key: "HarborScene" });
    }
    configure(hooks, initialBestScore) {
      this.hooks = hooks;
      this.bestScore = initialBestScore;
    }
    preload() {
      this.load.image("bosphorus_map", "assets/backgrounds/bosphorus_map.png");
      this.load.image("prefect", "assets/sprites/prefect.png");
      this.load.image("ship_venetian", "assets/sprites/ship_venetian.png");
      this.load.image("ship_blacksea", "assets/sprites/ship_blacksea.png");
      this.load.image("ship_raider", "assets/sprites/ship_raider.png");
      this.load.image("ship_dromon", "assets/sprites/ship_dromon.png");
      this.load.image("boulder", "assets/sprites/boulder.png");
      this.load.image("gold_coin", "assets/sprites/gold_coin.png");
    }
    create() {
      this.merchants = [];
      this.raiders = [];
      this.dromons = [];
      this.boulders = [];
      this.mapLabels = [];
      this.bgImage = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "bosphorus_map");
      this.bgImage.setDisplaySize(1440, 720);
      this.bgImage.setDepth(0);
      this.waterShimmerGfx = this.add.graphics().setDepth(2);
      this.tradeRoutesGfx = this.add.graphics().setDepth(3);
      this.createMapLabels();
      this.chainGfx = this.add.graphics().setDepth(14);
      this.fxGfx = this.add.graphics().setDepth(22);
      this.catapultRingGfx = this.add.graphics().setDepth(15);
      this.prefectSprite = this.add.image(PREFECT_POS.x, PREFECT_POS.y, "prefect");
      this.prefectSprite.setScale(0.24);
      this.prefectSprite.setOrigin(0.5, 0.85);
      this.prefectSprite.setDepth(16);
      this.input.on("pointerdown", (pointer) => {
        this.hooks?.audio.unlockAndStartBgm();
        if (this.screen !== "playing" || this.paused) return;
        const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
        const clickedMerchant = this.findMerchantAt(worldPt.x, worldPt.y, 44);
        if (clickedMerchant) {
          this.handleMerchantClick(clickedMerchant);
          return;
        }
        this.hooks?.onShipDeselect();
        if (worldPt.x > 330 && worldPt.y > 40 && worldPt.y < 690) {
          this.fireBoulderAt(worldPt.x, worldPt.y);
        }
      });
      this.input.keyboard?.on("keydown-SPACE", (ev) => {
        if (this.screen !== "playing" || this.paused) return;
        ev.preventDefault();
        this.toggleChain();
      });
      this.input.keyboard?.on("keydown-ONE", () => {
        if (this.screen === "playing" && !this.paused) this.setTariff("low");
      });
      this.input.keyboard?.on("keydown-TWO", () => {
        if (this.screen === "playing" && !this.paused) this.setTariff("balanced");
      });
      this.input.keyboard?.on("keydown-THREE", () => {
        if (this.screen === "playing" && !this.paused) this.setTariff("high");
      });
      this.input.keyboard?.on("keydown-Q", () => {
        if (this.screen === "playing" && !this.paused) this.triggerDecree("granary");
      });
      this.input.keyboard?.on("keydown-W", () => {
        if (this.screen === "playing" && !this.paused) this.triggerDecree("cistern");
      });
      this.input.keyboard?.on("keydown-E", () => {
        if (this.screen === "playing" && !this.paused) this.triggerDecree("code");
      });
      this.input.keyboard?.on("keydown-R", () => {
        if (this.screen === "playing" && !this.paused) this.triggerDecree("dromon");
      });
      this.applyResponsiveCamera();
      this.resizeHandler = () => this.applyResponsiveCamera();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.spawnMerchant(true);
      this.spawnMerchant(true);
      this.drawStaticAndAnimatedWorld();
      this.emitState();
      this.hooks?.onReady();
    }
    createMapLabels() {
      const labelStyle = {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffe8a3",
        backgroundColor: "rgba(12, 22, 48, 0.72)",
        padding: { x: 7, y: 3 },
        stroke: "#0a1226",
        strokeThickness: 2
      };
      const defs = [
        { x: 165, y: 392, text: "EUROPE \u2022 CONSTANTINOPLE" },
        { x: 266, y: 596, text: "SEA TOWER" },
        { x: 395, y: 192, text: "GOLDEN HORN" },
        { x: 970, y: 318, text: "BOSPHORUS STRAIT" },
        { x: 1090, y: 155, text: "ASIA \u2022 ANATOLIA" }
      ];
      for (const d of defs) {
        const txt = this.add.text(d.x, d.y, d.text, labelStyle).setOrigin(0.5).setDepth(5);
        this.mapLabels.push(txt);
      }
    }
    applyResponsiveCamera() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const scaleX = vw / WORLD_WIDTH;
      const scaleY = vh / WORLD_HEIGHT;
      const zoom = Math.max(scaleX, scaleY) * 0.96;
      const fitZoom = Math.min(scaleX, scaleY);
      const finalZoom = vw / vh < 1.35 ? fitZoom : Math.min(zoom, Math.max(scaleX, scaleY));
      cam.setZoom(finalZoom);
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
    }
    // ---- Public Control API ----
    startNewRun() {
      this.hooks?.audio.unlockAndStartBgm();
      this.clearAllEntities();
      this.screen = "playing";
      this.paused = false;
      this.score = 0;
      this.gold = 90;
      this.walls = 100;
      this.morale = 100;
      this.frustration = 0;
      this.day = 1;
      this.dayElapsed = 0;
      this.tariff = "balanced";
      this.chainRaised = false;
      this.boycottTimer = 0;
      this.raidSpawnedThisDay = false;
      this.raidActive = false;
      this.raidersToSpawn = 0;
      this.raiderSpawnTimer = 0;
      this.raidersSunk = 0;
      this.shipsCollected = 0;
      this.granaryLevel = 0;
      this.cisternLevel = 0;
      this.codeLevel = 0;
      this.bannedGuild = null;
      this.banTimer = 0;
      this.merchantSpawnTimer = 0.8;
      this.catapultCooldown = 0;
      this.spawnMerchant(false);
      this.hooks?.onShipDeselect();
      this.hooks?.onBanner(`Day 1: ${DAY_CONFIGS[0].title} \u2014 Collect Tariffs & Guard the Strait!`, "gold", 3500);
      this.emitState();
    }
    setPaused(p) {
      this.paused = p;
    }
    setTariff(level) {
      if (this.tariff === level) return;
      this.tariff = level;
      this.hooks?.audio.playSfx("decree", { volume: 0.45, rate: level === "high" ? 1.15 : level === "low" ? 0.9 : 1 });
      this.emitState();
    }
    toggleChain() {
      if (this.screen !== "playing") return;
      this.chainRaised = !this.chainRaised;
      this.hooks?.audio.playSfx("chain", { volume: 0.8 });
      this.hooks?.onBanner(
        this.chainRaised ? "Iron Harbor Chain RAISED! Smugglers & northern raiders halted." : "Iron Harbor Chain LOWERED \u2014 Trade resumes freely.",
        this.chainRaised ? "default" : "gold",
        2400
      );
      if (!this.chainRaised) {
        for (const m of this.merchants) {
          if (m.isTrapped) {
            m.isTrapped = false;
          }
        }
        this.hooks?.onShipDeselect();
      }
      this.emitState();
    }
    triggerDecree(id) {
      if (this.screen !== "playing") return false;
      if (id === "granary") {
        const cost = DECREE_CONFIGS.granary.baseCost + this.granaryLevel * 10;
        if (this.gold < cost) return false;
        this.gold -= cost;
        this.granaryLevel = Math.min(3, this.granaryLevel + 1);
        this.morale = Math.min(100, this.morale + 22);
        this.score += 60;
        this.hooks?.audio.playSfx("decree");
        this.spawnFloatingText(420, 440, "Granary Funded! +22% Morale", "#9ae6b4");
        this.hooks?.onBanner("Imperial Granaries Filled \u2014 Constantinople Morale Restored!", "gold", 2600);
        this.emitState();
        return true;
      }
      if (id === "cistern") {
        const cost = DECREE_CONFIGS.cistern.baseCost + this.cisternLevel * 10;
        if (this.gold < cost) return false;
        this.gold -= cost;
        this.cisternLevel = Math.min(3, this.cisternLevel + 1);
        this.walls = Math.min(100, this.walls + 25);
        this.score += 75;
        this.hooks?.audio.playSfx("decree");
        this.spawnFloatingText(640, 480, "Aqueduct Cistern! +25% Walls", "#90cdf4");
        this.hooks?.onBanner("Aqueduct Cistern Fortified \u2014 Theodosian Walls Repaired!", "gold", 2600);
        this.emitState();
        return true;
      }
      if (id === "code") {
        if (this.codeLevel >= DECREE_CONFIGS.code.maxLevel) return false;
        const cost = DECREE_CONFIGS.code.baseCost + this.codeLevel * 20;
        if (this.gold < cost) return false;
        this.gold -= cost;
        const reformName = JUSTINIAN_REFORM_NAMES[this.codeLevel] ?? "Justinian's Code";
        this.codeLevel += 1;
        this.frustration = Math.max(0, this.frustration - 35);
        this.morale = Math.min(100, this.morale + 10);
        this.score += 120;
        this.hooks?.audio.playSfx("decree");
        this.spawnFloatingText(340, 360, `Justinian's Code Lv.${this.codeLevel}!`, "#ffe082");
        this.hooks?.onBanner(`Reform Enacted: ${reformName}! (-Unrest, +Tariffs)`, "gold", 3200);
        this.emitState();
        return true;
      }
      if (id === "dromon") {
        if (this.dromons.length >= MAX_ACTIVE_DROMONS) return false;
        const cost = DECREE_CONFIGS.dromon.baseCost;
        if (this.gold < cost) return false;
        this.gold -= cost;
        this.spawnDromon();
        this.score += 50;
        this.hooks?.audio.playSfx("decree", { rate: 1.1 });
        this.hooks?.onBanner("Imperial Dromon Deployed with Greek Fire!", "default", 2400);
        this.emitState();
        return true;
      }
      return false;
    }
    inspectAndFineShip(shipId) {
      const m = this.merchants.find((x) => x.id === shipId);
      if (!m || m.resolved) return;
      const fine = 35 + this.codeLevel * 8;
      this.gold += fine;
      this.score += fine * 2;
      this.shipsCollected += 1;
      m.isRefuser = false;
      m.isTrapped = false;
      m.paid = true;
      m.resolved = true;
      m.badge.setVisible(false);
      m.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
      this.hooks?.audio.playSfx("coin");
      this.spawnCoinShower(m.sprite.x, m.sprite.y, 10);
      this.spawnFloatingText(m.sprite.x, m.sprite.y - 26, `+${fine}g Seized!`, "#ffe082");
      this.emitState();
    }
    banShipGuild(shipId) {
      const m = this.merchants.find((x) => x.id === shipId);
      if (!m) return;
      this.bannedGuild = m.guild;
      this.banTimer = 16;
      this.gold += 18;
      this.score += 40;
      this.frustration = Math.max(0, this.frustration - 20);
      m.isTrapped = false;
      m.isRefuser = false;
      m.resolved = true;
      m.diverting = true;
      m.badge.setVisible(false);
      const guildName = m.guild === "venetian" ? "Venetian" : "Black Sea";
      this.hooks?.audio.playSfx("boycott", { rate: 1.1 });
      this.spawnFloatingText(m.sprite.x, m.sprite.y - 26, `${guildName} Guild Banned!`, "#feb2b2");
      this.hooks?.onBanner(`${guildName} Smugglers Banned for 16s!`, "default", 2500);
      this.emitState();
    }
    fireBoulderAt(worldX, worldY) {
      if (this.screen !== "playing" || this.catapultCooldown > 0) return false;
      this.catapultCooldown = CATAPULT_COOLDOWN_SEC;
      this.hooks?.audio.playSfx("catapult", { jitter: 0.08 });
      const shadow = this.add.ellipse(SEA_TOWER_POS.x, SEA_TOWER_POS.y, 26, 12, 0, 0.38).setDepth(17);
      const sprite = this.add.image(SEA_TOWER_POS.x, SEA_TOWER_POS.y - 10, "boulder");
      sprite.setScale(0.15).setDepth(21);
      this.boulders.push({
        sprite,
        shadow,
        startX: SEA_TOWER_POS.x,
        startY: SEA_TOWER_POS.y,
        targetX: import_phaser.default.Math.Clamp(worldX, 340, 1260),
        targetY: import_phaser.default.Math.Clamp(worldY, 45, 680),
        elapsed: 0,
        duration: BOULDER_FLIGHT_SEC
      });
      this.tweens.add({
        targets: this.prefectSprite,
        scaleY: 0.26,
        duration: 90,
        yoyo: true
      });
      return true;
    }
    spawnTestRaid() {
      if (this.screen !== "playing") return;
      this.triggerRaid(2, 65, 48);
    }
    // ---- Main Update & Deterministic Sim ----
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.05);
      this.pollGamepad();
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      if (this.paused) return;
      this.animTime += dt;
      if (this.prefectSprite) {
        this.prefectSprite.y = PREFECT_POS.y + Math.sin(this.animTime * 2.4) * 1.8;
      }
      if (this.screen === "title") {
        this.updateMerchants(dt, true);
        if (this.merchants.length < 3) {
          this.merchantSpawnTimer -= dt;
          if (this.merchantSpawnTimer <= 0) {
            this.spawnMerchant(true);
            this.merchantSpawnTimer = 4;
          }
        }
        this.drawStaticAndAnimatedWorld();
        return;
      }
      if (this.screen !== "playing") {
        this.drawStaticAndAnimatedWorld();
        return;
      }
      const dayCfg = DAY_CONFIGS[Math.min(this.day - 1, DAY_CONFIGS.length - 1)];
      if (this.catapultCooldown > 0) {
        this.catapultCooldown = Math.max(0, this.catapultCooldown - dt);
      }
      if (this.boycottTimer > 0) {
        this.boycottTimer = Math.max(0, this.boycottTimer - dt);
        if (this.boycottTimer === 0) {
          this.frustration = 25;
          this.hooks?.onBanner("Harbor Boycott Ended \u2014 Merchants Returning!", "gold", 2500);
        }
      }
      if (this.banTimer > 0) {
        this.banTimer = Math.max(0, this.banTimer - dt);
        if (this.banTimer === 0) {
          this.bannedGuild = null;
        }
      }
      const moraleDecay = Math.max(0.15, 0.55 - this.granaryLevel * 0.14);
      this.morale = Math.max(0, this.morale - moraleDecay * dt);
      if (this.chainRaised && !this.raidActive) {
        this.frustration = Math.min(100, this.frustration + 1.4 * dt);
      } else if (this.tariff === "low") {
        this.frustration = Math.max(0, this.frustration - 3.5 * dt);
      }
      this.dayElapsed += dt;
      if (!this.raidSpawnedThisDay && this.dayElapsed >= dayCfg.raidAtSec) {
        this.raidSpawnedThisDay = true;
        this.triggerRaid(dayCfg.raiderCount, dayCfg.raiderHp, dayCfg.raiderSpeed);
      }
      if (this.raidersToSpawn > 0) {
        this.raiderSpawnTimer -= dt;
        if (this.raiderSpawnTimer <= 0) {
          this.spawnRaider(dayCfg.raiderHp, dayCfg.raiderSpeed);
          this.raidersToSpawn -= 1;
          this.raiderSpawnTimer = 2.6;
        }
      }
      this.merchantSpawnTimer -= dt;
      if (this.merchantSpawnTimer <= 0) {
        if (this.boycottTimer <= 0) {
          this.spawnMerchant(false);
        }
        this.merchantSpawnTimer = dayCfg.merchantIntervalSec;
      }
      this.updateMerchants(dt, false);
      this.updateRaiders(dt);
      this.updateDromons(dt);
      this.updateBoulders(dt);
      if (this.raidActive && this.raidersToSpawn === 0 && this.raiders.length === 0) {
        this.raidActive = false;
        this.score += 150;
        this.hooks?.onBanner("Naval Raid Repelled! +150 Prosperity", "gold", 2800);
      }
      if (this.dayElapsed >= dayCfg.durationSec && !this.raidActive && this.raidersToSpawn === 0 && this.raiders.length === 0) {
        if (this.day >= MAX_DAYS) {
          this.finishGame("victory");
          return;
        } else {
          this.day += 1;
          this.dayElapsed = 0;
          this.raidSpawnedThisDay = false;
          const nextCfg = DAY_CONFIGS[this.day - 1];
          this.gold += 25;
          this.score += 200;
          this.hooks?.audio.playSfx("decree");
          this.hooks?.onBanner(`Day ${this.day}: ${nextCfg.title} (+25g Imperial Stipend)`, "gold", 3400);
        }
      }
      if (this.walls <= 0 || this.morale <= 0) {
        this.finishGame("gameover");
        return;
      }
      this.drawStaticAndAnimatedWorld();
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.1) {
        this.hudEmitAccum = 0;
        this.emitState();
      }
    }
    triggerRaid(count, hp, speed) {
      this.raidActive = true;
      this.raidersToSpawn = Math.max(0, count - 1);
      this.raiderSpawnTimer = 2.2;
      this.spawnRaider(hp, speed);
      this.hooks?.audio.playSfx("horn", { volume: 0.9 });
      this.hooks?.onBanner("AMPHIBIOUS NAVAL RAID! Tap water to hurl boulders & deploy Dromons!", "raid", 4200);
      this.emitState();
    }
    spawnMerchant(ambientOnly) {
      let guild = Math.random() < 0.52 ? "venetian" : "blacksea";
      if (!ambientOnly && this.bannedGuild === guild) {
        guild = guild === "venetian" ? "blacksea" : "venetian";
      }
      const routes = guild === "venetian" ? [ROUTE_VENETIAN, ROUTE_GOLDEN_HORN] : [ROUTE_BLACKSEA, ROUTE_GOLDEN_HORN];
      const route = routes[Math.floor(Math.random() * routes.length)];
      const start = route[0];
      const textureKey = guild === "venetian" ? "ship_venetian" : "ship_blacksea";
      const sprite = this.add.image(start.x, start.y, textureKey);
      sprite.setScale(0.28);
      sprite.setDepth(10);
      const tCfg = TARIFF_CONFIGS[this.tariff];
      const codeReduction = Math.pow(0.6, this.codeLevel);
      const refusalProb = ambientOnly ? 0 : tCfg.refusalChance * codeReduction;
      const isRefuser = Math.random() < refusalProb;
      const badgeBg = this.add.circle(0, 0, 12, isRefuser ? 12922928 : 14065198, 0.95).setStrokeStyle(2, 16769154);
      const badgeText = this.add.text(0, 0, isRefuser ? "!" : "$", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#ffffff"
      }).setOrigin(0.5);
      const badge = this.add.container(start.x, start.y - 34, [badgeBg, badgeText]).setDepth(18);
      badge.setVisible(!ambientOnly && isRefuser);
      const ship = {
        id: this.nextEntityId++,
        guild,
        name: guild === "venetian" ? "Venetian Silk Cog" : "Black Sea Grain Ship",
        sprite,
        badge,
        badgeText,
        route,
        segmentIdx: 0,
        t: 0,
        speed: 62 + Math.random() * 14,
        isRefuser,
        isTrapped: false,
        paid: false,
        resolved: ambientOnly,
        bobPhase: Math.random() * Math.PI * 2,
        diverting: false,
        waitTime: 0
      };
      this.merchants.push(ship);
    }
    updateMerchants(dt, ambientOnly) {
      for (let i = this.merchants.length - 1; i >= 0; i--) {
        const m = this.merchants[i];
        m.bobPhase += dt * 3.2;
        if (m.diverting) {
          m.sprite.x += 95 * dt;
          m.sprite.y += 40 * dt;
          m.sprite.setAlpha(Math.max(0, m.sprite.alpha - dt * 0.6));
          if (m.sprite.alpha <= 0.05 || m.sprite.x > WORLD_WIDTH + 90) {
            this.destroyMerchant(i);
          }
          continue;
        }
        if (m.isTrapped) {
          m.waitTime += dt;
          m.sprite.y += Math.sin(m.bobPhase) * 0.25;
          m.badge.setPosition(m.sprite.x, m.sprite.y - 36 + Math.sin(m.bobPhase * 1.6) * 3);
          if (m.waitTime > 12) {
            m.isTrapped = false;
            m.diverting = true;
            this.morale = Math.max(0, this.morale - 4);
          }
          continue;
        }
        const p0 = m.route[m.segmentIdx];
        const p1 = m.route[m.segmentIdx + 1];
        if (!p1) {
          this.destroyMerchant(i);
          continue;
        }
        const segLen = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        const step = m.speed * dt / Math.max(1, segLen);
        m.t += step;
        const curX = import_phaser.default.Math.Linear(p0.x, p1.x, Math.min(1, m.t));
        const curY = import_phaser.default.Math.Linear(p0.y, p1.y, Math.min(1, m.t));
        m.sprite.setFlipX(p1.x < p0.x);
        m.sprite.setPosition(curX, curY + Math.sin(m.bobPhase) * 2.2);
        m.badge.setPosition(curX, curY - 36);
        if (!ambientOnly && !m.resolved && m.segmentIdx === 1 && m.t >= 0.86) {
          if (m.isRefuser) {
            if (this.chainRaised) {
              m.isTrapped = true;
              m.badgeText.setText("!");
              m.badge.setVisible(true);
              this.hooks?.audio.playSfx("chain", { volume: 0.45, rate: 1.25 });
              this.spawnFloatingText(curX, curY - 40, "TRAPPED! Tap Ship", "#feb2b2");
              continue;
            } else {
              m.resolved = true;
              this.morale = Math.max(0, this.morale - 3);
              this.spawnFloatingText(curX, curY - 30, "Smuggler Escaped!", "#fc8181");
              this.hooks?.audio.playSfx("boycott", { volume: 0.5 });
            }
          } else {
            if (this.chainRaised) {
              m.waitTime += dt;
              if (m.waitTime < 2.2) {
                m.t -= step;
                continue;
              }
            }
            this.collectTariffFromMerchant(m);
          }
        }
        if (m.t >= 1) {
          m.t -= 1;
          m.segmentIdx += 1;
          if (m.segmentIdx >= m.route.length - 1) {
            this.destroyMerchant(i);
          }
        }
      }
    }
    collectTariffFromMerchant(m, bonus = 0) {
      if (m.paid) return;
      m.paid = true;
      m.resolved = true;
      m.badge.setVisible(false);
      const tCfg = TARIFF_CONFIGS[this.tariff];
      const codeBonusMult = 1 + this.codeLevel * 0.2;
      const earned = Math.round(tCfg.baseGold * codeBonusMult) + bonus;
      this.gold += earned;
      this.score += earned * 2;
      this.shipsCollected += 1;
      this.morale = import_phaser.default.Math.Clamp(this.morale + tCfg.moraleDelta, 0, 100);
      const unrestScale = Math.max(0.25, 1 - this.codeLevel * 0.25);
      const deltaF = tCfg.frustrationDelta > 0 ? tCfg.frustrationDelta * unrestScale : tCfg.frustrationDelta;
      this.frustration = import_phaser.default.Math.Clamp(this.frustration + deltaF, 0, 100);
      if (this.frustration >= 100 && this.boycottTimer <= 0) {
        this.boycottTimer = 14;
        this.morale = Math.max(0, this.morale - 10);
        this.hooks?.audio.playSfx("boycott", { volume: 0.85 });
        this.hooks?.onBanner("HARBOR BOYCOTT! Tariffs too high \u2014 Merchants diverting for 14s!", "raid", 3800);
        for (const other of this.merchants) {
          if (!other.paid && !other.isTrapped) {
            other.diverting = true;
          }
        }
      }
      this.hooks?.audio.playSfx("coin", { jitter: 0.06 });
      this.spawnCoinShower(m.sprite.x, m.sprite.y, 8);
      this.spawnFloatingText(m.sprite.x, m.sprite.y - 28, `+${earned}g`, "#ffe082");
      this.emitState();
    }
    handleMerchantClick(m) {
      if (m.isRefuser || m.isTrapped) {
        const cam = this.cameras.main;
        const screenX = (m.sprite.x - cam.worldView.x) * cam.zoom;
        const screenY = (m.sprite.y - cam.worldView.y) * cam.zoom;
        this.hooks?.onShipSelect({
          id: m.id,
          guild: m.guild,
          name: m.name,
          isRefuser: m.isRefuser,
          isTrapped: m.isTrapped,
          screenX,
          screenY
        });
      } else if (!m.paid) {
        this.collectTariffFromMerchant(m, 5);
      }
    }
    findMerchantAt(wx, wy, radius) {
      let best = null;
      let bestDist = radius;
      for (const m of this.merchants) {
        if (m.diverting) continue;
        const d = Math.hypot(m.sprite.x - wx, m.sprite.y - wy);
        if (d < bestDist) {
          bestDist = d;
          best = m;
        }
      }
      return best;
    }
    destroyMerchant(index) {
      const m = this.merchants[index];
      m.sprite.destroy();
      m.badge.destroy();
      this.merchants.splice(index, 1);
    }
    // ---- Raiders & Defense ----
    spawnRaider(hp, speed) {
      const path = RAIDER_PATHS[Math.floor(Math.random() * RAIDER_PATHS.length)];
      const start = path[0];
      const sprite = this.add.image(start.x, start.y, "ship_raider");
      sprite.setScale(0.31).setDepth(12);
      const hpBarBg = this.add.rectangle(start.x, start.y - 36, 44, 6, 1706763, 0.9).setDepth(19);
      const hpBarFill = this.add.rectangle(start.x - 21, start.y - 36, 42, 4, 15023678, 1).setOrigin(0, 0.5).setDepth(20);
      this.raiders.push({
        id: this.nextEntityId++,
        sprite,
        hpBarBg,
        hpBarFill,
        path,
        segmentIdx: 0,
        t: 0,
        speed,
        hp,
        maxHp: hp,
        attackingWalls: false,
        attackCooldown: 1,
        chainHoldTimer: 0,
        bobPhase: Math.random() * Math.PI * 2,
        flashTimer: 0
      });
    }
    updateRaiders(dt) {
      for (let i = this.raiders.length - 1; i >= 0; i--) {
        const r = this.raiders[i];
        r.bobPhase += dt * 3.8;
        if (r.flashTimer > 0) {
          r.flashTimer -= dt;
          if (r.flashTimer <= 0) {
            r.sprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
          }
        }
        if (r.attackingWalls) {
          r.sprite.y += Math.sin(r.bobPhase) * 0.35;
          r.hpBarBg.setPosition(r.sprite.x, r.sprite.y - 36);
          r.hpBarFill.setPosition(r.sprite.x - 21, r.sprite.y - 36);
          r.attackCooldown -= dt;
          if (r.attackCooldown <= 0) {
            r.attackCooldown = 2;
            const dmg = Math.max(2.5, 5.5 - this.cisternLevel * 0.9);
            this.walls = Math.max(0, this.walls - dmg);
            this.hooks?.audio.playSfx("impact", { volume: 0.55, rate: 0.85 });
            this.spawnExplosion(r.sprite.x - 28, r.sprite.y - 6, 16739125);
            this.cameras.main.shake(110, 3e-3);
          }
          continue;
        }
        const p0 = r.path[r.segmentIdx];
        const p1 = r.path[r.segmentIdx + 1];
        if (!p1) {
          r.attackingWalls = true;
          continue;
        }
        if (this.chainRaised && r.path.length === 4 && r.segmentIdx === 1 && r.t >= 0.82 && r.chainHoldTimer < 4.5) {
          r.chainHoldTimer += dt;
          r.sprite.y += Math.sin(r.bobPhase) * 0.3;
          r.hpBarBg.setPosition(r.sprite.x, r.sprite.y - 36);
          r.hpBarFill.setPosition(r.sprite.x - 21, r.sprite.y - 36);
          continue;
        }
        const segLen = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        r.t += r.speed * dt / Math.max(1, segLen);
        const curX = import_phaser.default.Math.Linear(p0.x, p1.x, Math.min(1, r.t));
        const curY = import_phaser.default.Math.Linear(p0.y, p1.y, Math.min(1, r.t));
        r.sprite.setFlipX(p1.x > p0.x);
        r.sprite.setPosition(curX, curY + Math.sin(r.bobPhase) * 2.5);
        r.hpBarBg.setPosition(curX, curY - 36);
        r.hpBarFill.setPosition(curX - 21, curY - 36);
        if (r.t >= 1) {
          r.t -= 1;
          r.segmentIdx += 1;
          if (r.segmentIdx >= r.path.length - 1) {
            r.attackingWalls = true;
          }
        }
      }
    }
    damageRaider(index, amount) {
      const r = this.raiders[index];
      if (!r) return;
      r.hp -= amount;
      r.flashTimer = 0.14;
      r.sprite.setTint(16777215).setTintMode(import_phaser.default.TintModes.FILL);
      r.hpBarFill.width = Math.max(0, 42 * (r.hp / r.maxHp));
      if (r.hp <= 0) {
        const rx = r.sprite.x;
        const ry = r.sprite.y;
        r.sprite.destroy();
        r.hpBarBg.destroy();
        r.hpBarFill.destroy();
        this.raiders.splice(index, 1);
        this.raidersSunk += 1;
        this.gold += 20;
        this.score += 100;
        this.spawnExplosion(rx, ry, 16752412);
        this.spawnCoinShower(rx, ry, 6);
        this.spawnFloatingText(rx, ry - 26, "Raider Sunk! +20g", "#ffe082");
        this.emitState();
      }
    }
    // ---- Dromon Warships ----
    spawnDromon() {
      const sprite = this.add.image(DROMON_SPAWN.x, DROMON_SPAWN.y, "ship_dromon");
      sprite.setScale(0.3).setDepth(13);
      this.dromons.push({
        id: this.nextEntityId++,
        sprite,
        x: DROMON_SPAWN.x,
        y: DROMON_SPAWN.y,
        patrolAngle: Math.random() * Math.PI * 2,
        fireCooldown: 0.4,
        lifetime: 42,
        bobPhase: Math.random() * Math.PI * 2
      });
    }
    updateDromons(dt) {
      for (let i = this.dromons.length - 1; i >= 0; i--) {
        const d = this.dromons[i];
        d.bobPhase += dt * 3.4;
        d.lifetime -= dt;
        if (d.lifetime <= 0) {
          d.sprite.destroy();
          this.dromons.splice(i, 1);
          continue;
        }
        let targetIdx = -1;
        let bestDist = Infinity;
        for (let j = 0; j < this.raiders.length; j++) {
          const dist2 = Math.hypot(this.raiders[j].sprite.x - d.x, this.raiders[j].sprite.y - d.y);
          if (dist2 < bestDist) {
            bestDist = dist2;
            targetIdx = j;
          }
        }
        let destX = DROMON_PATROL_CENTER.x + Math.cos(d.patrolAngle) * 115;
        let destY = DROMON_PATROL_CENTER.y + Math.sin(d.patrolAngle) * 75;
        d.patrolAngle += dt * 0.55;
        if (targetIdx >= 0) {
          const r = this.raiders[targetIdx];
          destX = r.sprite.x - 70;
          destY = r.sprite.y;
        }
        const dx = destX - d.x;
        const dy = destY - d.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 6) {
          const move = Math.min(dist, 92 * dt);
          d.x += dx / dist * move;
          d.y += dy / dist * move;
          d.sprite.setFlipX(dx < 0);
        }
        d.sprite.setPosition(d.x, d.y + Math.sin(d.bobPhase) * 2.2);
        if (d.fireCooldown > 0) d.fireCooldown -= dt;
        if (targetIdx >= 0 && bestDist < 170 && d.fireCooldown <= 0) {
          d.fireCooldown = 1.25;
          const r = this.raiders[targetIdx];
          this.hooks?.audio.playSfx("fire", { volume: 0.65, jitter: 0.08 });
          this.spawnGreekFireJet(d.x, d.y - 6, r.sprite.x, r.sprite.y - 6);
          this.damageRaider(targetIdx, 32);
        }
      }
    }
    // ---- Catapult Boulders ----
    updateBoulders(dt) {
      for (let i = this.boulders.length - 1; i >= 0; i--) {
        const b = this.boulders[i];
        b.elapsed += dt;
        const p = Math.min(1, b.elapsed / b.duration);
        const x = import_phaser.default.Math.Linear(b.startX, b.targetX, p);
        const groundY = import_phaser.default.Math.Linear(b.startY, b.targetY, p);
        const arcHeight = Math.sin(p * Math.PI) * 165;
        b.sprite.setPosition(x, groundY - arcHeight);
        b.sprite.rotation += dt * 9;
        b.sprite.setScale(0.14 + Math.sin(p * Math.PI) * 0.07);
        b.shadow.setPosition(x, groundY);
        b.shadow.setScale(0.6 + (1 - Math.sin(p * Math.PI)) * 0.5);
        if (p >= 1) {
          b.sprite.destroy();
          b.shadow.destroy();
          this.boulders.splice(i, 1);
          this.hooks?.audio.playSfx("impact", { volume: 0.78, jitter: 0.1 });
          this.spawnSplashRing(b.targetX, b.targetY);
          let hitAny = false;
          for (let j = this.raiders.length - 1; j >= 0; j--) {
            const r = this.raiders[j];
            const dist = Math.hypot(r.sprite.x - b.targetX, r.sprite.y - b.targetY);
            if (dist <= BOULDER_SPLASH_RADIUS) {
              hitAny = true;
              this.damageRaider(j, BOULDER_DAMAGE);
            }
          }
          if (hitAny) {
            this.cameras.main.shake(120, 4e-3);
          }
        }
      }
    }
    // ---- Visual Drawing & Juice ----
    drawStaticAndAnimatedWorld() {
      this.waterShimmerGfx.clear();
      const shimmerSpots = [
        { x: 580, y: 120 },
        { x: 760, y: 210 },
        { x: 920, y: 360 },
        { x: 1080, y: 490 },
        { x: 860, y: 580 },
        { x: 460, y: 245 }
      ];
      for (let i = 0; i < shimmerSpots.length; i++) {
        const s = shimmerSpots[i];
        const alpha = 0.12 + 0.14 * (0.5 + 0.5 * Math.sin(this.animTime * 2.2 + i * 1.4));
        this.waterShimmerGfx.lineStyle(2, 16769154, alpha);
        this.waterShimmerGfx.beginPath();
        this.waterShimmerGfx.moveTo(s.x - 18, s.y);
        this.waterShimmerGfx.lineTo(s.x + 18, s.y + Math.sin(this.animTime + i) * 3);
        this.waterShimmerGfx.strokePath();
      }
      this.tradeRoutesGfx.clear();
      this.drawAnimatedDashedRoute(ROUTE_BLACKSEA, 8513241, 0.42);
      this.drawAnimatedDashedRoute(ROUTE_VENETIAN, 16769154, 0.45);
      this.drawAnimatedDashedRoute(ROUTE_GOLDEN_HORN, 16503693, 0.35);
      this.chainGfx.clear();
      const links = 14;
      if (this.chainRaised) {
        this.chainGfx.lineStyle(9, 1712172, 0.85);
        this.chainGfx.beginPath();
        this.chainGfx.moveTo(CHAIN_START.x, CHAIN_START.y);
        this.chainGfx.lineTo(CHAIN_END.x, CHAIN_END.y);
        this.chainGfx.strokePath();
        this.chainGfx.lineStyle(4, 13358560, 0.95);
        this.chainGfx.beginPath();
        this.chainGfx.moveTo(CHAIN_START.x, CHAIN_START.y);
        this.chainGfx.lineTo(CHAIN_END.x, CHAIN_END.y);
        this.chainGfx.strokePath();
        for (let k = 0; k <= links; k++) {
          const u = k / links;
          const lx = import_phaser.default.Math.Linear(CHAIN_START.x, CHAIN_END.x, u);
          const ly = import_phaser.default.Math.Linear(CHAIN_START.y, CHAIN_END.y, u);
          this.chainGfx.fillStyle(k % 2 === 0 ? 15120460 : 4871528, 1);
          this.chainGfx.fillCircle(lx, ly, k % 2 === 0 ? 5.5 : 4.2);
        }
      } else {
        for (let k = 1; k < links; k += 2) {
          const u = k / links;
          const lx = import_phaser.default.Math.Linear(CHAIN_START.x, CHAIN_END.x, u);
          const ly = import_phaser.default.Math.Linear(CHAIN_START.y, CHAIN_END.y, u) + 6;
          this.chainGfx.fillStyle(15120460, 0.42);
          this.chainGfx.fillCircle(lx, ly, 3.2);
        }
      }
      this.chainGfx.fillStyle(15120460, 1);
      this.chainGfx.fillCircle(CHAIN_START.x, CHAIN_START.y, 7);
      this.chainGfx.fillCircle(CHAIN_END.x, CHAIN_END.y, 7);
      this.catapultRingGfx.clear();
      if (this.screen === "playing") {
        const readyRatio = 1 - this.catapultCooldown / CATAPULT_COOLDOWN_SEC;
        this.catapultRingGfx.lineStyle(3, 16769154, 0.35);
        this.catapultRingGfx.strokeCircle(SEA_TOWER_POS.x, SEA_TOWER_POS.y + 8, 34);
        if (readyRatio > 0.02) {
          this.catapultRingGfx.lineStyle(3.5, readyRatio >= 0.99 ? 16769154 : 16166229, 0.92);
          this.catapultRingGfx.beginPath();
          this.catapultRingGfx.arc(
            SEA_TOWER_POS.x,
            SEA_TOWER_POS.y + 8,
            34,
            -Math.PI / 2,
            -Math.PI / 2 + Math.PI * 2 * readyRatio
          );
          this.catapultRingGfx.strokePath();
        }
      }
    }
    drawAnimatedDashedRoute(points, color, alpha) {
      this.tradeRoutesGfx.lineStyle(2.5, color, alpha);
      const dashLen = 14;
      const gapLen = 14;
      const offset = this.animTime * 28 % (dashLen + gapLen);
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        const dist = Math.hypot(b.x - a.x, b.y - a.y);
        const dx = (b.x - a.x) / dist;
        const dy = (b.y - a.y) / dist;
        let d = -offset;
        while (d < dist) {
          const s = Math.max(0, d);
          const e = Math.min(dist, d + dashLen);
          if (e > s) {
            this.tradeRoutesGfx.beginPath();
            this.tradeRoutesGfx.moveTo(a.x + dx * s, a.y + dy * s);
            this.tradeRoutesGfx.lineTo(a.x + dx * e, a.y + dy * e);
            this.tradeRoutesGfx.strokePath();
          }
          d += dashLen + gapLen;
        }
      }
    }
    spawnCoinShower(x, y, count) {
      for (let i = 0; i < count; i++) {
        const coin = this.add.image(x, y, "gold_coin").setScale(0.085).setDepth(24);
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.5;
        const dist = 32 + Math.random() * 44;
        const tx = x + Math.cos(angle) * dist;
        const ty = y + Math.sin(angle) * dist - 14;
        this.tweens.add({
          targets: coin,
          x: tx,
          y: ty,
          angle: (Math.random() - 0.5) * 320,
          alpha: { from: 1, to: 0 },
          scale: { from: 0.095, to: 0.04 },
          duration: 580 + Math.random() * 240,
          ease: "Cubic.easeOut",
          onComplete: () => coin.destroy()
        });
      }
    }
    spawnFloatingText(x, y, msg, color) {
      const txt = this.add.text(x, y, msg, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color,
        stroke: "#0a1226",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(26);
      this.tweens.add({
        targets: txt,
        y: y - 42,
        alpha: 0,
        duration: 1150,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    spawnSplashRing(x, y) {
      const ring = this.add.circle(x, y, 10, 9489908, 0.35).setStrokeStyle(3, 15464703, 0.9).setDepth(22);
      this.tweens.add({
        targets: ring,
        radius: 56,
        alpha: 0,
        duration: 420,
        ease: "Quad.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    spawnExplosion(x, y, color) {
      const burst = this.add.circle(x, y, 12, color, 0.85).setStrokeStyle(3, 16769154, 1).setDepth(23);
      this.tweens.add({
        targets: burst,
        radius: 44,
        alpha: 0,
        duration: 360,
        ease: "Cubic.easeOut",
        onComplete: () => burst.destroy()
      });
    }
    spawnGreekFireJet(x1, y1, x2, y2) {
      const line = this.add.graphics().setDepth(23);
      line.lineStyle(7, 16739072, 0.9);
      line.beginPath();
      line.moveTo(x1, y1);
      line.lineTo(x2, y2);
      line.strokePath();
      line.lineStyle(3, 16769126, 1);
      line.beginPath();
      line.moveTo(x1, y1);
      line.lineTo(x2, y2);
      line.strokePath();
      this.tweens.add({
        targets: line,
        alpha: 0,
        duration: 300,
        onComplete: () => line.destroy()
      });
      this.spawnExplosion(x2, y2, 16733440);
    }
    pollGamepad() {
      if (this.screen !== "playing" || this.paused) return;
      const pads = navigator.getGamepads?.();
      const gp = pads?.[0];
      if (!gp) return;
      const pressed = (idx) => {
        const now = Boolean(gp.buttons[idx]?.pressed);
        const prev = this.lastGamepadButtons[idx] ?? false;
        this.lastGamepadButtons[idx] = now;
        return now && !prev;
      };
      if (pressed(0)) this.toggleChain();
      if (pressed(2)) this.triggerDecree("dromon");
      if (pressed(3)) this.triggerDecree("granary");
      if (pressed(1)) this.triggerDecree("cistern");
    }
    finishGame(result) {
      this.screen = result;
      if (this.score > this.bestScore) {
        this.bestScore = Math.round(this.score);
        this.hooks?.onScoreMilestone(this.bestScore);
      }
      this.hooks?.audio.playSfx(result === "victory" ? "decree" : "boycott", { volume: 0.9 });
      this.emitState();
    }
    clearAllEntities() {
      for (const m of this.merchants) {
        m.sprite.destroy();
        m.badge.destroy();
      }
      this.merchants = [];
      for (const r of this.raiders) {
        r.sprite.destroy();
        r.hpBarBg.destroy();
        r.hpBarFill.destroy();
      }
      this.raiders = [];
      for (const d of this.dromons) {
        d.sprite.destroy();
      }
      this.dromons = [];
      for (const b of this.boulders) {
        b.sprite.destroy();
        b.shadow.destroy();
      }
      this.boulders = [];
    }
    getStateSnapshot() {
      const dayCfg = DAY_CONFIGS[Math.min(this.day - 1, DAY_CONFIGS.length - 1)];
      return {
        screen: this.screen,
        score: Math.round(this.score),
        bestScore: Math.round(this.bestScore),
        gold: Math.floor(this.gold),
        walls: Math.round(this.walls),
        morale: Math.round(this.morale),
        frustration: Math.round(this.frustration),
        day: this.day,
        maxDays: MAX_DAYS,
        dayProgress: Math.min(1, this.dayElapsed / dayCfg.durationSec),
        tariff: this.tariff,
        chainRaised: this.chainRaised,
        boycottTimer: this.boycottTimer,
        raidActive: this.raidActive,
        raidersRemaining: this.raiders.length + this.raidersToSpawn,
        raidersSunk: this.raidersSunk,
        shipsCollected: this.shipsCollected,
        granaryLevel: this.granaryLevel,
        cisternLevel: this.cisternLevel,
        codeLevel: this.codeLevel,
        activeDromons: this.dromons.length,
        bannedGuild: this.bannedGuild,
        banTimer: this.banTimer,
        lives: Math.max(0, Math.ceil(this.walls / 34)),
        player: {
          x: PREFECT_POS.x,
          y: PREFECT_POS.y,
          chainRaised: this.chainRaised,
          tariff: this.tariff
        }
      };
    }
    emitState() {
      this.hooks?.onStateChange(this.getStateSnapshot());
    }
  };

  // src/ui.ts
  var UIController = class {
    callbacks;
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    hudGold = document.getElementById("hud-gold");
    hudWalls = document.getElementById("hud-walls");
    hudMorale = document.getElementById("hud-morale");
    hudScore = document.getElementById("hud-score");
    hudDay = document.getElementById("hud-day");
    hudRaidTimer = document.getElementById("hud-raid-timer");
    barWalls = document.getElementById("bar-walls");
    barMorale = document.getElementById("bar-morale");
    barFrustration = document.getElementById("bar-frustration");
    eventBanner = document.getElementById("event-banner");
    btnChain = document.getElementById("btn-chain");
    chainLabel = document.getElementById("chain-label");
    chainSub = document.getElementById("chain-sub");
    btnMute = document.getElementById("btn-mute");
    btnGuide = document.getElementById("btn-guide");
    btnGranary = document.getElementById("btn-granary");
    btnCistern = document.getElementById("btn-cistern");
    btnCode = document.getElementById("btn-code");
    btnDromon = document.getElementById("btn-dromon");
    metaGranary = document.getElementById("meta-granary");
    metaCistern = document.getElementById("meta-cistern");
    metaCode = document.getElementById("meta-code");
    metaDromon = document.getElementById("meta-dromon");
    tariffBtns = Array.from(
      document.querySelectorAll(".tariff-btn")
    );
    popover = document.getElementById("ship-popover");
    popTitle = document.getElementById("pop-title");
    popDesc = document.getElementById("pop-desc");
    popInspect = document.getElementById("pop-inspect");
    popBan = document.getElementById("pop-ban");
    popClose = document.getElementById("pop-close");
    modalTitle = document.getElementById("modal-title");
    modalGuide = document.getElementById("modal-guide");
    modalEnd = document.getElementById("modal-end");
    btnStart = document.getElementById("btn-start");
    btnTitleGuide = document.getElementById("btn-title-guide");
    btnCloseGuide = document.getElementById("btn-close-guide");
    btnRestart = document.getElementById("btn-restart");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endScore = document.getElementById("end-score");
    endBest = document.getElementById("end-best");
    endRaiders = document.getElementById("end-raiders");
    activePopoverShipId = null;
    bannerTimeout = null;
    isCoarsePointer = false;
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.isCoarsePointer = window.matchMedia?.("(pointer: coarse)")?.matches ?? false;
      this.bindEvents();
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        this.modalTitle.classList.add("hidden");
        this.callbacks.onStart();
      });
      this.btnRestart.addEventListener("click", () => {
        this.modalEnd.classList.add("hidden");
        this.callbacks.onRestart();
      });
      this.btnTitleGuide.addEventListener("click", () => this.openGuide());
      this.btnGuide.addEventListener("click", () => this.openGuide());
      this.btnCloseGuide.addEventListener("click", () => this.closeGuide());
      this.btnMute.addEventListener("click", () => {
        const muted = this.callbacks.onToggleMute();
        this.updateMuteLabel(muted);
      });
      for (const btn of this.tariffBtns) {
        btn.addEventListener("click", () => {
          const level = btn.dataset.tariff;
          if (level) this.callbacks.onSetTariff(level);
        });
      }
      this.btnChain.addEventListener("click", () => {
        this.callbacks.onToggleChain();
      });
      this.btnGranary.addEventListener("click", () => this.callbacks.onDecree("granary"));
      this.btnCistern.addEventListener("click", () => this.callbacks.onDecree("cistern"));
      this.btnCode.addEventListener("click", () => this.callbacks.onDecree("code"));
      this.btnDromon.addEventListener("click", () => this.callbacks.onDecree("dromon"));
      this.popInspect.addEventListener("click", () => {
        if (this.activePopoverShipId !== null) {
          this.callbacks.onInspectShip(this.activePopoverShipId);
          this.hideShipPopover();
        }
      });
      this.popBan.addEventListener("click", () => {
        if (this.activePopoverShipId !== null) {
          this.callbacks.onBanShipGuild(this.activePopoverShipId);
          this.hideShipPopover();
        }
      });
      this.popClose.addEventListener("click", () => {
        this.hideShipPopover();
        this.callbacks.onClosePopover();
      });
    }
    setReady(ready) {
      this.btnStart.disabled = !ready;
    }
    openGuide() {
      this.modalGuide.classList.remove("hidden");
      this.callbacks.onGuideOpenChange(true);
    }
    closeGuide() {
      this.modalGuide.classList.add("hidden");
      this.callbacks.onGuideOpenChange(false);
    }
    updateMuteLabel(muted) {
      this.btnMute.textContent = muted ? "MUTE" : "SFX";
    }
    showBanner(text, variant = "default", durationMs = 3e3) {
      this.eventBanner.textContent = text;
      this.eventBanner.classList.remove("raid", "gold");
      if (variant === "raid") this.eventBanner.classList.add("raid");
      if (variant === "gold") this.eventBanner.classList.add("gold");
      this.eventBanner.classList.add("visible");
      if (this.bannerTimeout !== null) {
        window.clearTimeout(this.bannerTimeout);
      }
      this.bannerTimeout = window.setTimeout(() => {
        this.eventBanner.classList.remove("visible");
        this.bannerTimeout = null;
      }, durationMs);
    }
    showShipPopover(ship) {
      this.activePopoverShipId = ship.id;
      this.popTitle.textContent = `${ship.name} (${ship.isTrapped ? "Trapped" : "Smuggler"})`;
      this.popDesc.textContent = ship.isTrapped ? "Halted at the Iron Harbor Chain! Seize tariffs or ban their guild." : "Refused to pay Bosphorus tariffs! Raise the Chain or act fast.";
      const clampedX = Math.max(130, Math.min(window.innerWidth - 130, ship.screenX));
      const clampedY = Math.max(135, Math.min(window.innerHeight - 125, ship.screenY));
      this.popover.style.left = `${clampedX}px`;
      this.popover.style.top = `${clampedY}px`;
      this.popover.classList.remove("hidden");
    }
    hideShipPopover() {
      this.activePopoverShipId = null;
      this.popover.classList.add("hidden");
    }
    getActivePopoverShipId() {
      return this.activePopoverShipId;
    }
    renderState(s) {
      const isPlaying = s.screen === "playing";
      this.hudTop.classList.toggle("hidden", !isPlaying);
      this.hudBottom.classList.toggle("hidden", !isPlaying);
      this.modalTitle.classList.toggle("hidden", s.screen !== "title");
      if (s.screen === "victory" || s.screen === "gameover") {
        this.hideShipPopover();
        this.modalEnd.classList.remove("hidden");
        if (s.screen === "victory") {
          this.endKicker.textContent = "Imperial Triumph \u2022 Day 5 Complete";
          this.endTitle.textContent = "Constantinople Endures!";
          this.endDesc.textContent = "Your balanced tariffs, Justinian reforms, and iron harbor chain safeguarded the crossroads of Europe and Asia.";
        } else {
          this.endKicker.textContent = `Harbor Crisis \u2022 Day ${s.day} of ${s.maxDays}`;
          this.endTitle.textContent = s.walls <= 0 ? "The Sea Walls Fell!" : "Harbor Revolt!";
          this.endDesc.textContent = s.walls <= 0 ? "Rival warships breached the Theodosian Sea Walls. Deploy Dromon warships and launch boulders earlier next reign!" : "City morale collapsed from hunger or unrest. Fund Granaries and keep tariffs balanced!";
        }
        this.endScore.textContent = String(Math.round(s.score));
        this.endBest.textContent = String(Math.round(s.bestScore));
        this.endRaiders.textContent = String(s.raidersSunk);
      } else {
        this.modalEnd.classList.add("hidden");
      }
      if (!isPlaying) return;
      this.hudGold.textContent = `${Math.floor(s.gold)}g`;
      const wallsPct = Math.max(0, Math.round(s.walls));
      const moralePct = Math.max(0, Math.round(s.morale));
      this.hudWalls.textContent = `${wallsPct}%`;
      this.hudWalls.classList.toggle("danger", wallsPct <= 35);
      this.barWalls.style.width = `${wallsPct}%`;
      this.hudMorale.textContent = `${moralePct}%`;
      this.hudMorale.classList.toggle("danger", moralePct <= 35);
      this.barMorale.style.width = `${moralePct}%`;
      this.hudScore.textContent = String(Math.round(s.score));
      this.hudDay.textContent = `Day ${s.day} / ${s.maxDays}`;
      if (s.raidActive) {
        this.hudRaidTimer.textContent = `RAID! ${s.raidersRemaining} left`;
        this.hudRaidTimer.style.color = "#ff8585";
      } else if (s.boycottTimer > 0) {
        this.hudRaidTimer.textContent = `Boycott ${Math.ceil(s.boycottTimer)}s`;
        this.hudRaidTimer.style.color = "#fbd38d";
      } else {
        const pct = Math.min(100, Math.round(s.dayProgress * 100));
        this.hudRaidTimer.textContent = `Strait Calm \u2022 ${pct}%`;
        this.hudRaidTimer.style.color = "#cbd5e0";
      }
      for (const btn of this.tariffBtns) {
        btn.classList.toggle("active", btn.dataset.tariff === s.tariff);
      }
      this.barFrustration.style.width = `${Math.min(100, Math.max(0, Math.round(s.frustration)))}%`;
      this.btnChain.classList.toggle("raised", s.chainRaised);
      this.chainLabel.textContent = s.chainRaised ? "LOWER CHAIN" : "RAISE CHAIN";
      const keyHint = this.isCoarsePointer ? "" : " [Space]";
      this.chainSub.textContent = s.chainRaised ? `Chain Raised!${keyHint}` : `Harbor Open${keyHint}`;
      const granaryCost = DECREE_CONFIGS.granary.baseCost + s.granaryLevel * 10;
      const cisternCost = DECREE_CONFIGS.cistern.baseCost + s.cisternLevel * 10;
      const codeCost = DECREE_CONFIGS.code.baseCost + s.codeLevel * 20;
      const dromonCost = DECREE_CONFIGS.dromon.baseCost;
      this.metaGranary.textContent = `${granaryCost}g \u2022 +Morale`;
      this.btnGranary.disabled = s.gold < granaryCost;
      this.metaCistern.textContent = `${cisternCost}g \u2022 +Walls`;
      this.btnCistern.disabled = s.gold < cisternCost;
      const codeMaxed = s.codeLevel >= DECREE_CONFIGS.code.maxLevel;
      this.metaCode.textContent = codeMaxed ? "Enacted (Max)" : `${codeCost}g \u2022 Lv ${s.codeLevel}/3`;
      this.btnCode.disabled = codeMaxed || s.gold < codeCost;
      const dromonMaxed = s.activeDromons >= MAX_ACTIVE_DROMONS;
      this.metaDromon.textContent = dromonMaxed ? `Fleet Full (${s.activeDromons}/${MAX_ACTIVE_DROMONS})` : `${dromonCost}g \u2022 ${s.activeDromons}/${MAX_ACTIVE_DROMONS}`;
      this.btnDromon.disabled = dromonMaxed || s.gold < dromonCost;
    }
  };

  // src/main.ts
  async function boot() {
    try {
      await document.fonts.ready;
    } catch {
    }
    const audio = new ByzantineAudio();
    void audio.init();
    const savedBest = await loadState("chains_of_byzantium_best_score", 0);
    const bestScore = Number.isFinite(savedBest) ? savedBest : 0;
    const scene = new HarborScene();
    const ui = new UIController({
      onStart: () => scene.startNewRun(),
      onRestart: () => scene.startNewRun(),
      onSetTariff: (level) => scene.setTariff(level),
      onToggleChain: () => scene.toggleChain(),
      onDecree: (id) => {
        scene.triggerDecree(id);
      },
      onToggleMute: () => audio.toggleMute(),
      onInspectShip: (shipId) => scene.inspectAndFineShip(shipId),
      onBanShipGuild: (shipId) => scene.banShipGuild(shipId),
      onClosePopover: () => {
      },
      onGuideOpenChange: (open) => {
        if (scene.getStateSnapshot().screen === "playing") {
          scene.setPaused(open);
        }
      }
    });
    ui.setReady(false);
    ui.updateMuteLabel(audio.isMuted());
    scene.configure(
      {
        audio,
        onStateChange: (snapshot) => {
          ui.renderState(snapshot);
          if (window.game) {
            window.game.state = snapshot;
          }
        },
        onBanner: (text, variant, durationMs) => ui.showBanner(text, variant, durationMs),
        onShipSelect: (ship) => ui.showShipPopover(ship),
        onShipDeselect: () => ui.hideShipPopover(),
        onScoreMilestone: (newBest) => {
          void saveState("chains_of_byzantium_best_score", newBest);
        },
        onReady: () => {
          ui.setReady(true);
        }
      },
      bestScore
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#0c1b36",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [scene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const handle = {
      state: scene.getStateSnapshot(),
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
        handle.state = scene.getStateSnapshot();
      },
      pause() {
        scene.setPaused(true);
      },
      resume() {
        scene.setPaused(false);
      },
      startGame() {
        scene.startNewRun();
      },
      setTariff(level) {
        scene.setTariff(level);
      },
      toggleChain() {
        scene.toggleChain();
      },
      triggerDecree(id) {
        return scene.triggerDecree(id);
      },
      fireBoulderAt(worldX, worldY) {
        return scene.fireBoulderAt(worldX, worldY);
      },
      spawnTestRaid() {
        scene.spawnTestRaid();
      }
    };
    window.game = handle;
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTlrb25HMC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9IYXJib3JTY2VuZS50cyIsICIuLi9zcmMvY29uc3RhbnRzLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgQnl6YW50aW5lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEhhcmJvclNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvSGFyYm9yU2NlbmUnO1xuaW1wb3J0IHsgVUlDb250cm9sbGVyIH0gZnJvbSAnLi91aSc7XG5pbXBvcnQgeyBEZWNyZWVJZCwgR2FtZUhhbmRsZSwgVGFyaWZmTGV2ZWwgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgLy8gRW5zdXJlIG9mZmxpbmUgU3BlY3RyYWwgZm9udHMgYXJlIHJlYWR5IGJlZm9yZSByZW5kZXJpbmcgQ2FudmFzIHRleHRcbiAgdHJ5IHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gRmFsbGJhY2sgZ3JhY2VmdWxseSBpZiBmb250cyBBUEkgaXMgdW5hdmFpbGFibGVcbiAgfVxuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IEJ5emFudGluZUF1ZGlvKCk7XG4gIHZvaWQgYXVkaW8uaW5pdCgpO1xuXG4gIGNvbnN0IHNhdmVkQmVzdCA9IGF3YWl0IGxvYWRTdGF0ZTxudW1iZXI+KCdjaGFpbnNfb2ZfYnl6YW50aXVtX2Jlc3Rfc2NvcmUnLCAwKTtcbiAgY29uc3QgYmVzdFNjb3JlID0gTnVtYmVyLmlzRmluaXRlKHNhdmVkQmVzdCkgPyBzYXZlZEJlc3QgOiAwO1xuXG4gIGNvbnN0IHNjZW5lID0gbmV3IEhhcmJvclNjZW5lKCk7XG5cbiAgY29uc3QgdWkgPSBuZXcgVUlDb250cm9sbGVyKHtcbiAgICBvblN0YXJ0OiAoKSA9PiBzY2VuZS5zdGFydE5ld1J1bigpLFxuICAgIG9uUmVzdGFydDogKCkgPT4gc2NlbmUuc3RhcnROZXdSdW4oKSxcbiAgICBvblNldFRhcmlmZjogKGxldmVsOiBUYXJpZmZMZXZlbCkgPT4gc2NlbmUuc2V0VGFyaWZmKGxldmVsKSxcbiAgICBvblRvZ2dsZUNoYWluOiAoKSA9PiBzY2VuZS50b2dnbGVDaGFpbigpLFxuICAgIG9uRGVjcmVlOiAoaWQ6IERlY3JlZUlkKSA9PiB7XG4gICAgICBzY2VuZS50cmlnZ2VyRGVjcmVlKGlkKTtcbiAgICB9LFxuICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYXVkaW8udG9nZ2xlTXV0ZSgpLFxuICAgIG9uSW5zcGVjdFNoaXA6IChzaGlwSWQ6IG51bWJlcikgPT4gc2NlbmUuaW5zcGVjdEFuZEZpbmVTaGlwKHNoaXBJZCksXG4gICAgb25CYW5TaGlwR3VpbGQ6IChzaGlwSWQ6IG51bWJlcikgPT4gc2NlbmUuYmFuU2hpcEd1aWxkKHNoaXBJZCksXG4gICAgb25DbG9zZVBvcG92ZXI6ICgpID0+IHt9LFxuICAgIG9uR3VpZGVPcGVuQ2hhbmdlOiAob3BlbjogYm9vbGVhbikgPT4ge1xuICAgICAgaWYgKHNjZW5lLmdldFN0YXRlU25hcHNob3QoKS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBzY2VuZS5zZXRQYXVzZWQob3Blbik7XG4gICAgICB9XG4gICAgfSxcbiAgfSk7XG5cbiAgdWkuc2V0UmVhZHkoZmFsc2UpO1xuICB1aS51cGRhdGVNdXRlTGFiZWwoYXVkaW8uaXNNdXRlZCgpKTtcblxuICBzY2VuZS5jb25maWd1cmUoXG4gICAge1xuICAgICAgYXVkaW8sXG4gICAgICBvblN0YXRlQ2hhbmdlOiAoc25hcHNob3QpID0+IHtcbiAgICAgICAgdWkucmVuZGVyU3RhdGUoc25hcHNob3QpO1xuICAgICAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgICAgICB3aW5kb3cuZ2FtZS5zdGF0ZSA9IHNuYXBzaG90O1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgb25CYW5uZXI6ICh0ZXh0LCB2YXJpYW50LCBkdXJhdGlvbk1zKSA9PiB1aS5zaG93QmFubmVyKHRleHQsIHZhcmlhbnQsIGR1cmF0aW9uTXMpLFxuICAgICAgb25TaGlwU2VsZWN0OiAoc2hpcCkgPT4gdWkuc2hvd1NoaXBQb3BvdmVyKHNoaXApLFxuICAgICAgb25TaGlwRGVzZWxlY3Q6ICgpID0+IHVpLmhpZGVTaGlwUG9wb3ZlcigpLFxuICAgICAgb25TY29yZU1pbGVzdG9uZTogKG5ld0Jlc3QpID0+IHtcbiAgICAgICAgdm9pZCBzYXZlU3RhdGUoJ2NoYWluc19vZl9ieXphbnRpdW1fYmVzdF9zY29yZScsIG5ld0Jlc3QpO1xuICAgICAgfSxcbiAgICAgIG9uUmVhZHk6ICgpID0+IHtcbiAgICAgICAgdWkuc2V0UmVhZHkodHJ1ZSk7XG4gICAgICB9LFxuICAgIH0sXG4gICAgYmVzdFNjb3JlXG4gICk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMwYzFiMzYnLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgY29uc3QgaGFuZGxlOiBHYW1lSGFuZGxlID0ge1xuICAgIHN0YXRlOiBzY2VuZS5nZXRTdGF0ZVNuYXBzaG90KCksXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgc2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgICAgaGFuZGxlLnN0YXRlID0gc2NlbmUuZ2V0U3RhdGVTbmFwc2hvdCgpO1xuICAgIH0sXG4gICAgcGF1c2UoKTogdm9pZCB7XG4gICAgICBzY2VuZS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKTogdm9pZCB7XG4gICAgICBzY2VuZS5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgICAgc2NlbmUuc3RhcnROZXdSdW4oKTtcbiAgICB9LFxuICAgIHNldFRhcmlmZihsZXZlbDogVGFyaWZmTGV2ZWwpOiB2b2lkIHtcbiAgICAgIHNjZW5lLnNldFRhcmlmZihsZXZlbCk7XG4gICAgfSxcbiAgICB0b2dnbGVDaGFpbigpOiB2b2lkIHtcbiAgICAgIHNjZW5lLnRvZ2dsZUNoYWluKCk7XG4gICAgfSxcbiAgICB0cmlnZ2VyRGVjcmVlKGlkOiBEZWNyZWVJZCk6IGJvb2xlYW4ge1xuICAgICAgcmV0dXJuIHNjZW5lLnRyaWdnZXJEZWNyZWUoaWQpO1xuICAgIH0sXG4gICAgZmlyZUJvdWxkZXJBdCh3b3JsZFg6IG51bWJlciwgd29ybGRZOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICAgIHJldHVybiBzY2VuZS5maXJlQm91bGRlckF0KHdvcmxkWCwgd29ybGRZKTtcbiAgICB9LFxuICAgIHNwYXduVGVzdFJhaWQoKTogdm9pZCB7XG4gICAgICBzY2VuZS5zcGF3blRlc3RSYWlkKCk7XG4gICAgfSxcbiAgfTtcblxuICB3aW5kb3cuZ2FtZSA9IGhhbmRsZTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdjb2luJ1xuICB8ICdjaGFpbidcbiAgfCAnY2F0YXB1bHQnXG4gIHwgJ2ltcGFjdCdcbiAgfCAnaG9ybidcbiAgfCAnZmlyZSdcbiAgfCAnZGVjcmVlJ1xuICB8ICdib3ljb3R0JztcblxuZXhwb3J0IGNsYXNzIEJ5emFudGluZUF1ZGlvIHtcbiAgcHJpdmF0ZSByZWFkb25seSBtYW5hZ2VyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWFuYWdlciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnY2hhaW5zX29mX2J5emFudGl1bV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDU1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9ieXphbnRpdW0ubXAzJyxcbiAgICAgIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW4ud2F2JyxcbiAgICAgIGNoYWluOiAnYXNzZXRzL2F1ZGlvL3NmeF9jaGFpbi53YXYnLFxuICAgICAgY2F0YXB1bHQ6ICdhc3NldHMvYXVkaW8vc2Z4X2NhdGFwdWx0LndhdicsXG4gICAgICBpbXBhY3Q6ICdhc3NldHMvYXVkaW8vc2Z4X2ltcGFjdC53YXYnLFxuICAgICAgaG9ybjogJ2Fzc2V0cy9hdWRpby9zZnhfaG9ybi53YXYnLFxuICAgICAgZmlyZTogJ2Fzc2V0cy9hdWRpby9zZnhfZmlyZS53YXYnLFxuICAgICAgZGVjcmVlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kZWNyZWUud2F2JyxcbiAgICAgIGJveWNvdHQ6ICdhc3NldHMvYXVkaW8vc2Z4X2JveWNvdHQud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheVNmeChrZXk6IFNmeEtleSwgb3B0cz86IHsgdm9sdW1lPzogbnVtYmVyOyByYXRlPzogbnVtYmVyOyBqaXR0ZXI/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgb3B0cyk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIuZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgQk9VTERFUl9EQU1BR0UsXG4gIEJPVUxERVJfRkxJR0hUX1NFQyxcbiAgQk9VTERFUl9TUExBU0hfUkFESVVTLFxuICBDQVRBUFVMVF9DT09MRE9XTl9TRUMsXG4gIENIQUlOX0VORCxcbiAgQ0hBSU5fU1RBUlQsXG4gIERBWV9DT05GSUdTLFxuICBERUNSRUVfQ09ORklHUyxcbiAgRFJPTU9OX1BBVFJPTF9DRU5URVIsXG4gIERST01PTl9TUEFXTixcbiAgSlVTVElOSUFOX1JFRk9STV9OQU1FUyxcbiAgTUFYX0FDVElWRV9EUk9NT05TLFxuICBNQVhfREFZUyxcbiAgUFJFRkVDVF9QT1MsXG4gIFJBSURFUl9QQVRIUyxcbiAgUk9VVEVfQkxBQ0tTRUEsXG4gIFJPVVRFX0dPTERFTl9IT1JOLFxuICBST1VURV9WRU5FVElBTixcbiAgU0VBX1RPV0VSX1BPUyxcbiAgVEFSSUZGX0NPTkZJR1MsXG4gIFdPUkxEX0hFSUdIVCxcbiAgV09STERfV0lEVEgsXG59IGZyb20gJy4uL2NvbnN0YW50cyc7XG5pbXBvcnQgeyBCeXphbnRpbmVBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7XG4gIERlY3JlZUlkLFxuICBHYW1lU2NyZWVuLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgR3VpbGRUeXBlLFxuICBTaGlwU3VtbWFyeSxcbiAgVGFyaWZmTGV2ZWwsXG4gIFZlYzIsXG59IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIE1lcmNoYW50U2hpcCB7XG4gIGlkOiBudW1iZXI7XG4gIGd1aWxkOiBHdWlsZFR5cGU7XG4gIG5hbWU6IHN0cmluZztcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBiYWRnZVRleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICByb3V0ZTogVmVjMltdO1xuICBzZWdtZW50SWR4OiBudW1iZXI7XG4gIHQ6IG51bWJlcjsgLy8gMC4uMSB3aXRoaW4gc2VnbWVudFxuICBzcGVlZDogbnVtYmVyO1xuICBpc1JlZnVzZXI6IGJvb2xlYW47XG4gIGlzVHJhcHBlZDogYm9vbGVhbjtcbiAgcGFpZDogYm9vbGVhbjtcbiAgcmVzb2x2ZWQ6IGJvb2xlYW47XG4gIGJvYlBoYXNlOiBudW1iZXI7XG4gIGRpdmVydGluZzogYm9vbGVhbjtcbiAgd2FpdFRpbWU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFJhaWRlclNoaXAge1xuICBpZDogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaHBCYXJCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgaHBCYXJGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwYXRoOiBWZWMyW107XG4gIHNlZ21lbnRJZHg6IG51bWJlcjtcbiAgdDogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBocDogbnVtYmVyO1xuICBtYXhIcDogbnVtYmVyO1xuICBhdHRhY2tpbmdXYWxsczogYm9vbGVhbjtcbiAgYXR0YWNrQ29vbGRvd246IG51bWJlcjtcbiAgY2hhaW5Ib2xkVGltZXI6IG51bWJlcjtcbiAgYm9iUGhhc2U6IG51bWJlcjtcbiAgZmxhc2hUaW1lcjogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgRHJvbW9uU2hpcCB7XG4gIGlkOiBudW1iZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgcGF0cm9sQW5nbGU6IG51bWJlcjtcbiAgZmlyZUNvb2xkb3duOiBudW1iZXI7XG4gIGxpZmV0aW1lOiBudW1iZXI7XG4gIGJvYlBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBDYXRhcHVsdEJvdWxkZXIge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgc2hhZG93OiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgc3RhcnRYOiBudW1iZXI7XG4gIHN0YXJ0WTogbnVtYmVyO1xuICB0YXJnZXRYOiBudW1iZXI7XG4gIHRhcmdldFk6IG51bWJlcjtcbiAgZWxhcHNlZDogbnVtYmVyO1xuICBkdXJhdGlvbjogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEhhcmJvclNjZW5lSG9va3Mge1xuICBhdWRpbzogQnl6YW50aW5lQXVkaW87XG4gIG9uU3RhdGVDaGFuZ2U6IChzbmFwc2hvdDogR2FtZVN0YXRlU25hcHNob3QpID0+IHZvaWQ7XG4gIG9uQmFubmVyOiAodGV4dDogc3RyaW5nLCB2YXJpYW50PzogJ2RlZmF1bHQnIHwgJ3JhaWQnIHwgJ2dvbGQnLCBkdXJhdGlvbk1zPzogbnVtYmVyKSA9PiB2b2lkO1xuICBvblNoaXBTZWxlY3Q6IChzaGlwOiBTaGlwU3VtbWFyeSkgPT4gdm9pZDtcbiAgb25TaGlwRGVzZWxlY3Q6ICgpID0+IHZvaWQ7XG4gIG9uU2NvcmVNaWxlc3RvbmU6IChiZXN0U2NvcmU6IG51bWJlcikgPT4gdm9pZDtcbiAgb25SZWFkeTogKCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIEhhcmJvclNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBob29rcyE6IEhhcmJvclNjZW5lSG9va3M7XG5cbiAgLy8gV29ybGQgZGlzcGxheSBvYmplY3RzXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB3YXRlclNoaW1tZXJHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdHJhZGVSb3V0ZXNHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY2hhaW5HZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZnhHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcHJlZmVjdFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBjYXRhcHVsdFJpbmdHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbWFwTGFiZWxzOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dFtdID0gW107XG5cbiAgLy8gRW50aXRpZXNcbiAgcHJpdmF0ZSBtZXJjaGFudHM6IE1lcmNoYW50U2hpcFtdID0gW107XG4gIHByaXZhdGUgcmFpZGVyczogUmFpZGVyU2hpcFtdID0gW107XG4gIHByaXZhdGUgZHJvbW9uczogRHJvbW9uU2hpcFtdID0gW107XG4gIHByaXZhdGUgYm91bGRlcnM6IENhdGFwdWx0Qm91bGRlcltdID0gW107XG4gIHByaXZhdGUgbmV4dEVudGl0eUlkID0gMTtcblxuICAvLyBDb3JlIHNpbXVsYXRpb24gc3RhdGVcbiAgcHJpdmF0ZSBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBiZXN0U2NvcmUgPSAwO1xuICBwcml2YXRlIGdvbGQgPSA4NTtcbiAgcHJpdmF0ZSB3YWxscyA9IDEwMDtcbiAgcHJpdmF0ZSBtb3JhbGUgPSAxMDA7XG4gIHByaXZhdGUgZnJ1c3RyYXRpb24gPSAwO1xuICBwcml2YXRlIGRheSA9IDE7XG4gIHByaXZhdGUgZGF5RWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgdGFyaWZmOiBUYXJpZmZMZXZlbCA9ICdiYWxhbmNlZCc7XG4gIHByaXZhdGUgY2hhaW5SYWlzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBib3ljb3R0VGltZXIgPSAwO1xuICBwcml2YXRlIHJhaWRTcGF3bmVkVGhpc0RheSA9IGZhbHNlO1xuICBwcml2YXRlIHJhaWRBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSByYWlkZXJzVG9TcGF3biA9IDA7XG4gIHByaXZhdGUgcmFpZGVyU3Bhd25UaW1lciA9IDA7XG4gIHByaXZhdGUgcmFpZGVyc1N1bmsgPSAwO1xuICBwcml2YXRlIHNoaXBzQ29sbGVjdGVkID0gMDtcblxuICBwcml2YXRlIGdyYW5hcnlMZXZlbCA9IDA7XG4gIHByaXZhdGUgY2lzdGVybkxldmVsID0gMDtcbiAgcHJpdmF0ZSBjb2RlTGV2ZWwgPSAwO1xuICBwcml2YXRlIGJhbm5lZEd1aWxkOiBHdWlsZFR5cGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBiYW5UaW1lciA9IDA7XG5cbiAgcHJpdmF0ZSBtZXJjaGFudFNwYXduVGltZXIgPSAxLjQ7XG4gIHByaXZhdGUgY2F0YXB1bHRDb29sZG93biA9IDA7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIGh1ZEVtaXRBY2N1bSA9IDA7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG4gIHByaXZhdGUgbGFzdEdhbWVwYWRCdXR0b25zOiBib29sZWFuW10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0hhcmJvclNjZW5lJyB9KTtcbiAgfVxuXG4gIGNvbmZpZ3VyZShob29rczogSGFyYm9yU2NlbmVIb29rcywgaW5pdGlhbEJlc3RTY29yZTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5ob29rcyA9IGhvb2tzO1xuICAgIHRoaXMuYmVzdFNjb3JlID0gaW5pdGlhbEJlc3RTY29yZTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdib3NwaG9ydXNfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9ib3NwaG9ydXNfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHJlZmVjdCcsICdhc3NldHMvc3ByaXRlcy9wcmVmZWN0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2hpcF92ZW5ldGlhbicsICdhc3NldHMvc3ByaXRlcy9zaGlwX3ZlbmV0aWFuLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2hpcF9ibGFja3NlYScsICdhc3NldHMvc3ByaXRlcy9zaGlwX2JsYWNrc2VhLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2hpcF9yYWlkZXInLCAnYXNzZXRzL3Nwcml0ZXMvc2hpcF9yYWlkZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzaGlwX2Ryb21vbicsICdhc3NldHMvc3ByaXRlcy9zaGlwX2Ryb21vbi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JvdWxkZXInLCAnYXNzZXRzL3Nwcml0ZXMvYm91bGRlci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dvbGRfY29pbicsICdhc3NldHMvc3ByaXRlcy9nb2xkX2NvaW4ucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgLy8gQ2xlYXIgYW55IHN0YWxlIGFycmF5cyBvbiBzY2VuZSByZXN0YXJ0XG4gICAgdGhpcy5tZXJjaGFudHMgPSBbXTtcbiAgICB0aGlzLnJhaWRlcnMgPSBbXTtcbiAgICB0aGlzLmRyb21vbnMgPSBbXTtcbiAgICB0aGlzLmJvdWxkZXJzID0gW107XG4gICAgdGhpcy5tYXBMYWJlbHMgPSBbXTtcblxuICAgIC8vIDEuIEJhY2tncm91bmQgcGFub3JhbWljIG1hcCBvZiBDb25zdGFudGlub3BsZSAmIEJvc3Bob3J1cyBTdHJhaXRcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZShXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIsICdib3NwaG9ydXNfbWFwJyk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldERpc3BsYXlTaXplKDE0NDAsIDcyMCk7XG4gICAgdGhpcy5iZ0ltYWdlLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gQW5pbWF0ZWQgd2F0ZXIgc2hpbW1lciAmIGdvbGRlbi1tb3NhaWMgdHJhZGUgcm91dGUgb3ZlcmxheXNcbiAgICB0aGlzLndhdGVyU2hpbW1lckdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy50cmFkZVJvdXRlc0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG5cbiAgICAvLyAzLiBTdWJ0bGUgQnl6YW50aW5lIGdlb2dyYXBoaWMgbWFwIGxhYmVscyAoR3JhZGUgNyBzdHJhdGVnaWMgZ2VvZ3JhcGh5ISlcbiAgICB0aGlzLmNyZWF0ZU1hcExhYmVscygpO1xuXG4gICAgLy8gNC4gSXJvbiBIYXJib3IgQ2hhaW4gZ3JhcGhpY3MgbGF5ZXJcbiAgICB0aGlzLmNoYWluR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNCk7XG5cbiAgICAvLyA1LiBFZmZlY3RzIGdyYXBoaWNzIGxheWVyIChHcmVlayBGaXJlIGJlYW1zLCBzcGxhc2hlcywgcmluZ3MpXG4gICAgdGhpcy5meEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjIpO1xuXG4gICAgLy8gNi4gU2VhIFRvd2VyIFByZWZlY3QgJiBDYXRhcHVsdCBSZWFkeSBSaW5nXG4gICAgdGhpcy5jYXRhcHVsdFJpbmdHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE1KTtcbiAgICB0aGlzLnByZWZlY3RTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShQUkVGRUNUX1BPUy54LCBQUkVGRUNUX1BPUy55LCAncHJlZmVjdCcpO1xuICAgIHRoaXMucHJlZmVjdFNwcml0ZS5zZXRTY2FsZSgwLjI0KTtcbiAgICB0aGlzLnByZWZlY3RTcHJpdGUuc2V0T3JpZ2luKDAuNSwgMC44NSk7XG4gICAgdGhpcy5wcmVmZWN0U3ByaXRlLnNldERlcHRoKDE2KTtcblxuICAgIC8vIDcuIFBvaW50ZXIgaW5wdXQgZm9yIGZpcmluZyBib3VsZGVycyAmIGNsaWNraW5nIHNoaXBzXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuaG9va3M/LmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuXG4gICAgICBjb25zdCB3b3JsZFB0ID0gdGhpcy5jYW1lcmFzLm1haW4uZ2V0V29ybGRQb2ludChwb2ludGVyLngsIHBvaW50ZXIueSk7XG5cbiAgICAgIC8vIENoZWNrIGlmIHBsYXllciB0YXBwZWQvY2xpY2tlZCBhIG1lcmNoYW50IHNoaXAgZmlyc3RcbiAgICAgIGNvbnN0IGNsaWNrZWRNZXJjaGFudCA9IHRoaXMuZmluZE1lcmNoYW50QXQod29ybGRQdC54LCB3b3JsZFB0LnksIDQ0KTtcbiAgICAgIGlmIChjbGlja2VkTWVyY2hhbnQpIHtcbiAgICAgICAgdGhpcy5oYW5kbGVNZXJjaGFudENsaWNrKGNsaWNrZWRNZXJjaGFudCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gQ2xvc2UgcG9wb3ZlciBpZiBjbGlja2luZyBlbHNld2hlcmVcbiAgICAgIHRoaXMuaG9va3M/Lm9uU2hpcERlc2VsZWN0KCk7XG5cbiAgICAgIC8vIE90aGVyd2lzZSwgaWYgY2xpY2tpbmcgaW4gd2F0ZXIgLyBzdHJhaXQgYXJlYSwgZmlyZSBTZWEgVG93ZXIgQ2F0YXB1bHQgQm91bGRlciFcbiAgICAgIGlmICh3b3JsZFB0LnggPiAzMzAgJiYgd29ybGRQdC55ID4gNDAgJiYgd29ybGRQdC55IDwgNjkwKSB7XG4gICAgICAgIHRoaXMuZmlyZUJvdWxkZXJBdCh3b3JsZFB0LngsIHdvcmxkUHQueSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyA4LiBLZXlib2FyZCBzaG9ydGN1dHNcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1TUEFDRScsIChldjogS2V5Ym9hcmRFdmVudCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcbiAgICAgIGV2LnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB0aGlzLnRvZ2dsZUNoYWluKCk7XG4gICAgfSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tT05FJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB0aGlzLnNldFRhcmlmZignbG93Jyk7XG4gICAgfSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tVFdPJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB0aGlzLnNldFRhcmlmZignYmFsYW5jZWQnKTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1USFJFRScsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLnBhdXNlZCkgdGhpcy5zZXRUYXJpZmYoJ2hpZ2gnKTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1RJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB0aGlzLnRyaWdnZXJEZWNyZWUoJ2dyYW5hcnknKTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1XJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB0aGlzLnRyaWdnZXJEZWNyZWUoJ2Npc3Rlcm4nKTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1FJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB0aGlzLnRyaWdnZXJEZWNyZWUoJ2NvZGUnKTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1SJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMucGF1c2VkKSB0aGlzLnRyaWdnZXJEZWNyZWUoJ2Ryb21vbicpO1xuICAgIH0pO1xuXG4gICAgLy8gOS4gUmVzcG9uc2l2ZSB2aWV3cG9ydCBmcmFtaW5nXG4gICAgdGhpcy5hcHBseVJlc3BvbnNpdmVDYW1lcmEoKTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSAoKSA9PiB0aGlzLmFwcGx5UmVzcG9uc2l2ZUNhbWVyYSgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gU3Bhd24gMiBhbWJpZW50IG1lcmNoYW50IHNoaXBzIG9uIHRoZSB0aXRsZSBzY3JlZW4gc28gdGhlIHN0cmFpdCBpcyBhbGl2ZSFcbiAgICB0aGlzLnNwYXduTWVyY2hhbnQodHJ1ZSk7XG4gICAgdGhpcy5zcGF3bk1lcmNoYW50KHRydWUpO1xuXG4gICAgdGhpcy5kcmF3U3RhdGljQW5kQW5pbWF0ZWRXb3JsZCgpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgdGhpcy5ob29rcz8ub25SZWFkeSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVNYXBMYWJlbHMoKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWxTdHlsZTogUGhhc2VyLlR5cGVzLkdhbWVPYmplY3RzLlRleHQuVGV4dFN0eWxlID0ge1xuICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICBjb2xvcjogJyNmZmU4YTMnLFxuICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxMiwgMjIsIDQ4LCAwLjcyKScsXG4gICAgICBwYWRkaW5nOiB7IHg6IDcsIHk6IDMgfSxcbiAgICAgIHN0cm9rZTogJyMwYTEyMjYnLFxuICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAyLFxuICAgIH07XG5cbiAgICBjb25zdCBkZWZzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB0ZXh0OiBzdHJpbmcgfT4gPSBbXG4gICAgICB7IHg6IDE2NSwgeTogMzkyLCB0ZXh0OiAnRVVST1BFIFx1MjAyMiBDT05TVEFOVElOT1BMRScgfSxcbiAgICAgIHsgeDogMjY2LCB5OiA1OTYsIHRleHQ6ICdTRUEgVE9XRVInIH0sXG4gICAgICB7IHg6IDM5NSwgeTogMTkyLCB0ZXh0OiAnR09MREVOIEhPUk4nIH0sXG4gICAgICB7IHg6IDk3MCwgeTogMzE4LCB0ZXh0OiAnQk9TUEhPUlVTIFNUUkFJVCcgfSxcbiAgICAgIHsgeDogMTA5MCwgeTogMTU1LCB0ZXh0OiAnQVNJQSBcdTIwMjIgQU5BVE9MSUEnIH0sXG4gICAgXTtcblxuICAgIGZvciAoY29uc3QgZCBvZiBkZWZzKSB7XG4gICAgICBjb25zdCB0eHQgPSB0aGlzLmFkZC50ZXh0KGQueCwgZC55LCBkLnRleHQsIGxhYmVsU3R5bGUpLnNldE9yaWdpbigwLjUpLnNldERlcHRoKDUpO1xuICAgICAgdGhpcy5tYXBMYWJlbHMucHVzaCh0eHQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlSZXNwb25zaXZlQ2FtZXJhKCk6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY29uc3QgdncgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IHZoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgLy8gQ292ZXItZml0IGJhbGFuY2VkIHNvIHRoZSB3aG9sZSAxMjgweDcyMCBzdHJhaXQgdGhlYXRlciBzdGF5cyB2aXNpYmxlIHdpdGhvdXQgYmxhY2sgYmFyc1xuICAgIGNvbnN0IHNjYWxlWCA9IHZ3IC8gV09STERfV0lEVEg7XG4gICAgY29uc3Qgc2NhbGVZID0gdmggLyBXT1JMRF9IRUlHSFQ7XG4gICAgY29uc3Qgem9vbSA9IE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKSAqIDAuOTY7XG4gICAgY29uc3QgZml0Wm9vbSA9IE1hdGgubWluKHNjYWxlWCwgc2NhbGVZKTtcbiAgICAvLyBCbGVuZCB0b3dhcmQgZml0Wm9vbSBpZiB2aWV3cG9ydCBpcyB2ZXJ5IG5hcnJvdyBzbyBuZWl0aGVyIHNob3JlIGlzIGNyb3BwZWQgb2ZmXG4gICAgY29uc3QgZmluYWxab29tID0gdncgLyB2aCA8IDEuMzUgPyBmaXRab29tIDogTWF0aC5taW4oem9vbSwgTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpKTtcbiAgICBjYW0uc2V0Wm9vbShmaW5hbFpvb20pO1xuICAgIGNhbS5jZW50ZXJPbihXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIpO1xuICB9XG5cbiAgLy8gLS0tLSBQdWJsaWMgQ29udHJvbCBBUEkgLS0tLVxuXG4gIHN0YXJ0TmV3UnVuKCk6IHZvaWQge1xuICAgIHRoaXMuaG9va3M/LmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5jbGVhckFsbEVudGl0aWVzKCk7XG5cbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMuZ29sZCA9IDkwO1xuICAgIHRoaXMud2FsbHMgPSAxMDA7XG4gICAgdGhpcy5tb3JhbGUgPSAxMDA7XG4gICAgdGhpcy5mcnVzdHJhdGlvbiA9IDA7XG4gICAgdGhpcy5kYXkgPSAxO1xuICAgIHRoaXMuZGF5RWxhcHNlZCA9IDA7XG4gICAgdGhpcy50YXJpZmYgPSAnYmFsYW5jZWQnO1xuICAgIHRoaXMuY2hhaW5SYWlzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJveWNvdHRUaW1lciA9IDA7XG4gICAgdGhpcy5yYWlkU3Bhd25lZFRoaXNEYXkgPSBmYWxzZTtcbiAgICB0aGlzLnJhaWRBY3RpdmUgPSBmYWxzZTtcbiAgICB0aGlzLnJhaWRlcnNUb1NwYXduID0gMDtcbiAgICB0aGlzLnJhaWRlclNwYXduVGltZXIgPSAwO1xuICAgIHRoaXMucmFpZGVyc1N1bmsgPSAwO1xuICAgIHRoaXMuc2hpcHNDb2xsZWN0ZWQgPSAwO1xuXG4gICAgdGhpcy5ncmFuYXJ5TGV2ZWwgPSAwO1xuICAgIHRoaXMuY2lzdGVybkxldmVsID0gMDtcbiAgICB0aGlzLmNvZGVMZXZlbCA9IDA7XG4gICAgdGhpcy5iYW5uZWRHdWlsZCA9IG51bGw7XG4gICAgdGhpcy5iYW5UaW1lciA9IDA7XG4gICAgdGhpcy5tZXJjaGFudFNwYXduVGltZXIgPSAwLjg7XG4gICAgdGhpcy5jYXRhcHVsdENvb2xkb3duID0gMDtcblxuICAgIC8vIEltbWVkaWF0ZWx5IGJyaW5nIGZpcnN0IG1lcmNoYW50IHNoaXAgb250byB0aGUgQm9zcGhvcnVzXG4gICAgdGhpcy5zcGF3bk1lcmNoYW50KGZhbHNlKTtcblxuICAgIHRoaXMuaG9va3M/Lm9uU2hpcERlc2VsZWN0KCk7XG4gICAgdGhpcy5ob29rcz8ub25CYW5uZXIoYERheSAxOiAke0RBWV9DT05GSUdTWzBdLnRpdGxlfSBcdTIwMTQgQ29sbGVjdCBUYXJpZmZzICYgR3VhcmQgdGhlIFN0cmFpdCFgLCAnZ29sZCcsIDM1MDApO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBzZXRQYXVzZWQocDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcDtcbiAgfVxuXG4gIHNldFRhcmlmZihsZXZlbDogVGFyaWZmTGV2ZWwpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50YXJpZmYgPT09IGxldmVsKSByZXR1cm47XG4gICAgdGhpcy50YXJpZmYgPSBsZXZlbDtcbiAgICB0aGlzLmhvb2tzPy5hdWRpby5wbGF5U2Z4KCdkZWNyZWUnLCB7IHZvbHVtZTogMC40NSwgcmF0ZTogbGV2ZWwgPT09ICdoaWdoJyA/IDEuMTUgOiBsZXZlbCA9PT0gJ2xvdycgPyAwLjkgOiAxLjAgfSk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHRvZ2dsZUNoYWluKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5jaGFpblJhaXNlZCA9ICF0aGlzLmNoYWluUmFpc2VkO1xuICAgIHRoaXMuaG9va3M/LmF1ZGlvLnBsYXlTZngoJ2NoYWluJywgeyB2b2x1bWU6IDAuOCB9KTtcbiAgICB0aGlzLmhvb2tzPy5vbkJhbm5lcihcbiAgICAgIHRoaXMuY2hhaW5SYWlzZWRcbiAgICAgICAgPyAnSXJvbiBIYXJib3IgQ2hhaW4gUkFJU0VEISBTbXVnZ2xlcnMgJiBub3J0aGVybiByYWlkZXJzIGhhbHRlZC4nXG4gICAgICAgIDogJ0lyb24gSGFyYm9yIENoYWluIExPV0VSRUQgXHUyMDE0IFRyYWRlIHJlc3VtZXMgZnJlZWx5LicsXG4gICAgICB0aGlzLmNoYWluUmFpc2VkID8gJ2RlZmF1bHQnIDogJ2dvbGQnLFxuICAgICAgMjQwMFxuICAgICk7XG5cbiAgICAvLyBJZiBsb3dlcmVkLCByZWxlYXNlIGFueSB0cmFwcGVkIG1lcmNoYW50c1xuICAgIGlmICghdGhpcy5jaGFpblJhaXNlZCkge1xuICAgICAgZm9yIChjb25zdCBtIG9mIHRoaXMubWVyY2hhbnRzKSB7XG4gICAgICAgIGlmIChtLmlzVHJhcHBlZCkge1xuICAgICAgICAgIG0uaXNUcmFwcGVkID0gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuaG9va3M/Lm9uU2hpcERlc2VsZWN0KCk7XG4gICAgfVxuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICB0cmlnZ2VyRGVjcmVlKGlkOiBEZWNyZWVJZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG5cbiAgICBpZiAoaWQgPT09ICdncmFuYXJ5Jykge1xuICAgICAgY29uc3QgY29zdCA9IERFQ1JFRV9DT05GSUdTLmdyYW5hcnkuYmFzZUNvc3QgKyB0aGlzLmdyYW5hcnlMZXZlbCAqIDEwO1xuICAgICAgaWYgKHRoaXMuZ29sZCA8IGNvc3QpIHJldHVybiBmYWxzZTtcbiAgICAgIHRoaXMuZ29sZCAtPSBjb3N0O1xuICAgICAgdGhpcy5ncmFuYXJ5TGV2ZWwgPSBNYXRoLm1pbigzLCB0aGlzLmdyYW5hcnlMZXZlbCArIDEpO1xuICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1pbigxMDAsIHRoaXMubW9yYWxlICsgMjIpO1xuICAgICAgdGhpcy5zY29yZSArPSA2MDtcbiAgICAgIHRoaXMuaG9va3M/LmF1ZGlvLnBsYXlTZngoJ2RlY3JlZScpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCg0MjAsIDQ0MCwgJ0dyYW5hcnkgRnVuZGVkISArMjIlIE1vcmFsZScsICcjOWFlNmI0Jyk7XG4gICAgICB0aGlzLmhvb2tzPy5vbkJhbm5lcignSW1wZXJpYWwgR3JhbmFyaWVzIEZpbGxlZCBcdTIwMTQgQ29uc3RhbnRpbm9wbGUgTW9yYWxlIFJlc3RvcmVkIScsICdnb2xkJywgMjYwMCk7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKGlkID09PSAnY2lzdGVybicpIHtcbiAgICAgIGNvbnN0IGNvc3QgPSBERUNSRUVfQ09ORklHUy5jaXN0ZXJuLmJhc2VDb3N0ICsgdGhpcy5jaXN0ZXJuTGV2ZWwgKiAxMDtcbiAgICAgIGlmICh0aGlzLmdvbGQgPCBjb3N0KSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLmdvbGQgLT0gY29zdDtcbiAgICAgIHRoaXMuY2lzdGVybkxldmVsID0gTWF0aC5taW4oMywgdGhpcy5jaXN0ZXJuTGV2ZWwgKyAxKTtcbiAgICAgIHRoaXMud2FsbHMgPSBNYXRoLm1pbigxMDAsIHRoaXMud2FsbHMgKyAyNSk7XG4gICAgICB0aGlzLnNjb3JlICs9IDc1O1xuICAgICAgdGhpcy5ob29rcz8uYXVkaW8ucGxheVNmeCgnZGVjcmVlJyk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KDY0MCwgNDgwLCAnQXF1ZWR1Y3QgQ2lzdGVybiEgKzI1JSBXYWxscycsICcjOTBjZGY0Jyk7XG4gICAgICB0aGlzLmhvb2tzPy5vbkJhbm5lcignQXF1ZWR1Y3QgQ2lzdGVybiBGb3J0aWZpZWQgXHUyMDE0IFRoZW9kb3NpYW4gV2FsbHMgUmVwYWlyZWQhJywgJ2dvbGQnLCAyNjAwKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAoaWQgPT09ICdjb2RlJykge1xuICAgICAgaWYgKHRoaXMuY29kZUxldmVsID49IERFQ1JFRV9DT05GSUdTLmNvZGUubWF4TGV2ZWwpIHJldHVybiBmYWxzZTtcbiAgICAgIGNvbnN0IGNvc3QgPSBERUNSRUVfQ09ORklHUy5jb2RlLmJhc2VDb3N0ICsgdGhpcy5jb2RlTGV2ZWwgKiAyMDtcbiAgICAgIGlmICh0aGlzLmdvbGQgPCBjb3N0KSByZXR1cm4gZmFsc2U7XG4gICAgICB0aGlzLmdvbGQgLT0gY29zdDtcbiAgICAgIGNvbnN0IHJlZm9ybU5hbWUgPSBKVVNUSU5JQU5fUkVGT1JNX05BTUVTW3RoaXMuY29kZUxldmVsXSA/PyBcIkp1c3RpbmlhbidzIENvZGVcIjtcbiAgICAgIHRoaXMuY29kZUxldmVsICs9IDE7XG4gICAgICB0aGlzLmZydXN0cmF0aW9uID0gTWF0aC5tYXgoMCwgdGhpcy5mcnVzdHJhdGlvbiAtIDM1KTtcbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDEwKTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMTIwO1xuICAgICAgdGhpcy5ob29rcz8uYXVkaW8ucGxheVNmeCgnZGVjcmVlJyk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KDM0MCwgMzYwLCBgSnVzdGluaWFuJ3MgQ29kZSBMdi4ke3RoaXMuY29kZUxldmVsfSFgLCAnI2ZmZTA4MicpO1xuICAgICAgdGhpcy5ob29rcz8ub25CYW5uZXIoYFJlZm9ybSBFbmFjdGVkOiAke3JlZm9ybU5hbWV9ISAoLVVucmVzdCwgK1RhcmlmZnMpYCwgJ2dvbGQnLCAzMjAwKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICBpZiAoaWQgPT09ICdkcm9tb24nKSB7XG4gICAgICBpZiAodGhpcy5kcm9tb25zLmxlbmd0aCA+PSBNQVhfQUNUSVZFX0RST01PTlMpIHJldHVybiBmYWxzZTtcbiAgICAgIGNvbnN0IGNvc3QgPSBERUNSRUVfQ09ORklHUy5kcm9tb24uYmFzZUNvc3Q7XG4gICAgICBpZiAodGhpcy5nb2xkIDwgY29zdCkgcmV0dXJuIGZhbHNlO1xuICAgICAgdGhpcy5nb2xkIC09IGNvc3Q7XG4gICAgICB0aGlzLnNwYXduRHJvbW9uKCk7XG4gICAgICB0aGlzLnNjb3JlICs9IDUwO1xuICAgICAgdGhpcy5ob29rcz8uYXVkaW8ucGxheVNmeCgnZGVjcmVlJywgeyByYXRlOiAxLjEgfSk7XG4gICAgICB0aGlzLmhvb2tzPy5vbkJhbm5lcignSW1wZXJpYWwgRHJvbW9uIERlcGxveWVkIHdpdGggR3JlZWsgRmlyZSEnLCAnZGVmYXVsdCcsIDI0MDApO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIGluc3BlY3RBbmRGaW5lU2hpcChzaGlwSWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLm1lcmNoYW50cy5maW5kKCh4KSA9PiB4LmlkID09PSBzaGlwSWQpO1xuICAgIGlmICghbSB8fCBtLnJlc29sdmVkKSByZXR1cm47XG5cbiAgICBjb25zdCBmaW5lID0gMzUgKyB0aGlzLmNvZGVMZXZlbCAqIDg7XG4gICAgdGhpcy5nb2xkICs9IGZpbmU7XG4gICAgdGhpcy5zY29yZSArPSBmaW5lICogMjtcbiAgICB0aGlzLnNoaXBzQ29sbGVjdGVkICs9IDE7XG4gICAgbS5pc1JlZnVzZXIgPSBmYWxzZTtcbiAgICBtLmlzVHJhcHBlZCA9IGZhbHNlO1xuICAgIG0ucGFpZCA9IHRydWU7XG4gICAgbS5yZXNvbHZlZCA9IHRydWU7XG4gICAgbS5iYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBtLnNwcml0ZS5jbGVhclRpbnQoKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcblxuICAgIHRoaXMuaG9va3M/LmF1ZGlvLnBsYXlTZngoJ2NvaW4nKTtcbiAgICB0aGlzLnNwYXduQ29pblNob3dlcihtLnNwcml0ZS54LCBtLnNwcml0ZS55LCAxMCk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChtLnNwcml0ZS54LCBtLnNwcml0ZS55IC0gMjYsIGArJHtmaW5lfWcgU2VpemVkIWAsICcjZmZlMDgyJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIGJhblNoaXBHdWlsZChzaGlwSWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLm1lcmNoYW50cy5maW5kKCh4KSA9PiB4LmlkID09PSBzaGlwSWQpO1xuICAgIGlmICghbSkgcmV0dXJuO1xuXG4gICAgdGhpcy5iYW5uZWRHdWlsZCA9IG0uZ3VpbGQ7XG4gICAgdGhpcy5iYW5UaW1lciA9IDE2O1xuICAgIHRoaXMuZ29sZCArPSAxODtcbiAgICB0aGlzLnNjb3JlICs9IDQwO1xuICAgIHRoaXMuZnJ1c3RyYXRpb24gPSBNYXRoLm1heCgwLCB0aGlzLmZydXN0cmF0aW9uIC0gMjApO1xuICAgIG0uaXNUcmFwcGVkID0gZmFsc2U7XG4gICAgbS5pc1JlZnVzZXIgPSBmYWxzZTtcbiAgICBtLnJlc29sdmVkID0gdHJ1ZTtcbiAgICBtLmRpdmVydGluZyA9IHRydWU7XG4gICAgbS5iYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGNvbnN0IGd1aWxkTmFtZSA9IG0uZ3VpbGQgPT09ICd2ZW5ldGlhbicgPyAnVmVuZXRpYW4nIDogJ0JsYWNrIFNlYSc7XG4gICAgdGhpcy5ob29rcz8uYXVkaW8ucGxheVNmeCgnYm95Y290dCcsIHsgcmF0ZTogMS4xIH0pO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQobS5zcHJpdGUueCwgbS5zcHJpdGUueSAtIDI2LCBgJHtndWlsZE5hbWV9IEd1aWxkIEJhbm5lZCFgLCAnI2ZlYjJiMicpO1xuICAgIHRoaXMuaG9va3M/Lm9uQmFubmVyKGAke2d1aWxkTmFtZX0gU211Z2dsZXJzIEJhbm5lZCBmb3IgMTZzIWAsICdkZWZhdWx0JywgMjUwMCk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIGZpcmVCb3VsZGVyQXQod29ybGRYOiBudW1iZXIsIHdvcmxkWTogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5jYXRhcHVsdENvb2xkb3duID4gMCkgcmV0dXJuIGZhbHNlO1xuXG4gICAgdGhpcy5jYXRhcHVsdENvb2xkb3duID0gQ0FUQVBVTFRfQ09PTERPV05fU0VDO1xuICAgIHRoaXMuaG9va3M/LmF1ZGlvLnBsYXlTZngoJ2NhdGFwdWx0JywgeyBqaXR0ZXI6IDAuMDggfSk7XG5cbiAgICBjb25zdCBzaGFkb3cgPSB0aGlzLmFkZC5lbGxpcHNlKFNFQV9UT1dFUl9QT1MueCwgU0VBX1RPV0VSX1BPUy55LCAyNiwgMTIsIDB4MDAwMDAwLCAwLjM4KS5zZXREZXB0aCgxNyk7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoU0VBX1RPV0VSX1BPUy54LCBTRUFfVE9XRVJfUE9TLnkgLSAxMCwgJ2JvdWxkZXInKTtcbiAgICBzcHJpdGUuc2V0U2NhbGUoMC4xNSkuc2V0RGVwdGgoMjEpO1xuXG4gICAgdGhpcy5ib3VsZGVycy5wdXNoKHtcbiAgICAgIHNwcml0ZSxcbiAgICAgIHNoYWRvdyxcbiAgICAgIHN0YXJ0WDogU0VBX1RPV0VSX1BPUy54LFxuICAgICAgc3RhcnRZOiBTRUFfVE9XRVJfUE9TLnksXG4gICAgICB0YXJnZXRYOiBQaGFzZXIuTWF0aC5DbGFtcCh3b3JsZFgsIDM0MCwgMTI2MCksXG4gICAgICB0YXJnZXRZOiBQaGFzZXIuTWF0aC5DbGFtcCh3b3JsZFksIDQ1LCA2ODApLFxuICAgICAgZWxhcHNlZDogMCxcbiAgICAgIGR1cmF0aW9uOiBCT1VMREVSX0ZMSUdIVF9TRUMsXG4gICAgfSk7XG5cbiAgICAvLyBTdWJ0bGUgUHJlZmVjdCBjb21tYW5kIHJlY29pbFxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnByZWZlY3RTcHJpdGUsXG4gICAgICBzY2FsZVk6IDAuMjYsXG4gICAgICBkdXJhdGlvbjogOTAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgIH0pO1xuXG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBzcGF3blRlc3RSYWlkKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy50cmlnZ2VyUmFpZCgyLCA2NSwgNDgpO1xuICB9XG5cbiAgLy8gLS0tLSBNYWluIFVwZGF0ZSAmIERldGVybWluaXN0aWMgU2ltIC0tLS1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGFNczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YU1zIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5wb2xsR2FtZXBhZCgpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBHZW50bGUgUHJlZmVjdCBicmVhdGhpbmcgb24gU2VhIFRvd2VyXG4gICAgaWYgKHRoaXMucHJlZmVjdFNwcml0ZSkge1xuICAgICAgdGhpcy5wcmVmZWN0U3ByaXRlLnkgPSBQUkVGRUNUX1BPUy55ICsgTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuNCkgKiAxLjg7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnVwZGF0ZU1lcmNoYW50cyhkdCwgdHJ1ZSk7XG4gICAgICBpZiAodGhpcy5tZXJjaGFudHMubGVuZ3RoIDwgMykge1xuICAgICAgICB0aGlzLm1lcmNoYW50U3Bhd25UaW1lciAtPSBkdDtcbiAgICAgICAgaWYgKHRoaXMubWVyY2hhbnRTcGF3blRpbWVyIDw9IDApIHtcbiAgICAgICAgICB0aGlzLnNwYXduTWVyY2hhbnQodHJ1ZSk7XG4gICAgICAgICAgdGhpcy5tZXJjaGFudFNwYXduVGltZXIgPSA0LjA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuZHJhd1N0YXRpY0FuZEFuaW1hdGVkV29ybGQoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5kcmF3U3RhdGljQW5kQW5pbWF0ZWRXb3JsZCgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGRheUNmZyA9IERBWV9DT05GSUdTW01hdGgubWluKHRoaXMuZGF5IC0gMSwgREFZX0NPTkZJR1MubGVuZ3RoIC0gMSldO1xuXG4gICAgLy8gQ29vbGRvd25zICYgdGltZXJzXG4gICAgaWYgKHRoaXMuY2F0YXB1bHRDb29sZG93biA+IDApIHtcbiAgICAgIHRoaXMuY2F0YXB1bHRDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuY2F0YXB1bHRDb29sZG93biAtIGR0KTtcbiAgICB9XG4gICAgaWYgKHRoaXMuYm95Y290dFRpbWVyID4gMCkge1xuICAgICAgdGhpcy5ib3ljb3R0VGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmJveWNvdHRUaW1lciAtIGR0KTtcbiAgICAgIGlmICh0aGlzLmJveWNvdHRUaW1lciA9PT0gMCkge1xuICAgICAgICB0aGlzLmZydXN0cmF0aW9uID0gMjU7XG4gICAgICAgIHRoaXMuaG9va3M/Lm9uQmFubmVyKCdIYXJib3IgQm95Y290dCBFbmRlZCBcdTIwMTQgTWVyY2hhbnRzIFJldHVybmluZyEnLCAnZ29sZCcsIDI1MDApO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAodGhpcy5iYW5UaW1lciA+IDApIHtcbiAgICAgIHRoaXMuYmFuVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmJhblRpbWVyIC0gZHQpO1xuICAgICAgaWYgKHRoaXMuYmFuVGltZXIgPT09IDApIHtcbiAgICAgICAgdGhpcy5iYW5uZWRHdWlsZCA9IG51bGw7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUGFzc2l2ZSBtb3JhbGUgJiBjaGFpbiB0cmFkZSBkcmFnXG4gICAgY29uc3QgbW9yYWxlRGVjYXkgPSBNYXRoLm1heCgwLjE1LCAwLjU1IC0gdGhpcy5ncmFuYXJ5TGV2ZWwgKiAwLjE0KTtcbiAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWF4KDAsIHRoaXMubW9yYWxlIC0gbW9yYWxlRGVjYXkgKiBkdCk7XG4gICAgaWYgKHRoaXMuY2hhaW5SYWlzZWQgJiYgIXRoaXMucmFpZEFjdGl2ZSkge1xuICAgICAgLy8gTGVhdmluZyB0aGUgY2hhaW4gdXAgdW5uZWNlc3NhcmlseSBzbGlnaHRseSBhbm5veXMgaG9uZXN0IG1lcmNoYW50c1xuICAgICAgdGhpcy5mcnVzdHJhdGlvbiA9IE1hdGgubWluKDEwMCwgdGhpcy5mcnVzdHJhdGlvbiArIDEuNCAqIGR0KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMudGFyaWZmID09PSAnbG93Jykge1xuICAgICAgdGhpcy5mcnVzdHJhdGlvbiA9IE1hdGgubWF4KDAsIHRoaXMuZnJ1c3RyYXRpb24gLSAzLjUgKiBkdCk7XG4gICAgfVxuXG4gICAgLy8gRGF5IHByb2dyZXNzaW9uICYgcmFpZCBzY2hlZHVsaW5nXG4gICAgdGhpcy5kYXlFbGFwc2VkICs9IGR0O1xuICAgIGlmICghdGhpcy5yYWlkU3Bhd25lZFRoaXNEYXkgJiYgdGhpcy5kYXlFbGFwc2VkID49IGRheUNmZy5yYWlkQXRTZWMpIHtcbiAgICAgIHRoaXMucmFpZFNwYXduZWRUaGlzRGF5ID0gdHJ1ZTtcbiAgICAgIHRoaXMudHJpZ2dlclJhaWQoZGF5Q2ZnLnJhaWRlckNvdW50LCBkYXlDZmcucmFpZGVySHAsIGRheUNmZy5yYWlkZXJTcGVlZCk7XG4gICAgfVxuXG4gICAgLy8gU3Bhd24gcXVldWVkIHJhaWRlcnNcbiAgICBpZiAodGhpcy5yYWlkZXJzVG9TcGF3biA+IDApIHtcbiAgICAgIHRoaXMucmFpZGVyU3Bhd25UaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnJhaWRlclNwYXduVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnNwYXduUmFpZGVyKGRheUNmZy5yYWlkZXJIcCwgZGF5Q2ZnLnJhaWRlclNwZWVkKTtcbiAgICAgICAgdGhpcy5yYWlkZXJzVG9TcGF3biAtPSAxO1xuICAgICAgICB0aGlzLnJhaWRlclNwYXduVGltZXIgPSAyLjY7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3Bhd24gbWVyY2hhbnRzICh1bmxlc3MgYm95Y290dGVkKVxuICAgIHRoaXMubWVyY2hhbnRTcGF3blRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLm1lcmNoYW50U3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICBpZiAodGhpcy5ib3ljb3R0VGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnNwYXduTWVyY2hhbnQoZmFsc2UpO1xuICAgICAgfVxuICAgICAgdGhpcy5tZXJjaGFudFNwYXduVGltZXIgPSBkYXlDZmcubWVyY2hhbnRJbnRlcnZhbFNlYztcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgZW50aXRpZXNcbiAgICB0aGlzLnVwZGF0ZU1lcmNoYW50cyhkdCwgZmFsc2UpO1xuICAgIHRoaXMudXBkYXRlUmFpZGVycyhkdCk7XG4gICAgdGhpcy51cGRhdGVEcm9tb25zKGR0KTtcbiAgICB0aGlzLnVwZGF0ZUJvdWxkZXJzKGR0KTtcblxuICAgIC8vIENoZWNrIHJhaWQgY29tcGxldGlvblxuICAgIGlmICh0aGlzLnJhaWRBY3RpdmUgJiYgdGhpcy5yYWlkZXJzVG9TcGF3biA9PT0gMCAmJiB0aGlzLnJhaWRlcnMubGVuZ3RoID09PSAwKSB7XG4gICAgICB0aGlzLnJhaWRBY3RpdmUgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NvcmUgKz0gMTUwO1xuICAgICAgdGhpcy5ob29rcz8ub25CYW5uZXIoJ05hdmFsIFJhaWQgUmVwZWxsZWQhICsxNTAgUHJvc3Blcml0eScsICdnb2xkJywgMjgwMCk7XG4gICAgfVxuXG4gICAgLy8gQWR2YW5jZSBkYXkgd2hlbiBkdXJhdGlvbiBjb21wbGV0ZSAmIHJhaWQgY2xlYXJlZFxuICAgIGlmICh0aGlzLmRheUVsYXBzZWQgPj0gZGF5Q2ZnLmR1cmF0aW9uU2VjICYmICF0aGlzLnJhaWRBY3RpdmUgJiYgdGhpcy5yYWlkZXJzVG9TcGF3biA9PT0gMCAmJiB0aGlzLnJhaWRlcnMubGVuZ3RoID09PSAwKSB7XG4gICAgICBpZiAodGhpcy5kYXkgPj0gTUFYX0RBWVMpIHtcbiAgICAgICAgdGhpcy5maW5pc2hHYW1lKCd2aWN0b3J5Jyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZGF5ICs9IDE7XG4gICAgICAgIHRoaXMuZGF5RWxhcHNlZCA9IDA7XG4gICAgICAgIHRoaXMucmFpZFNwYXduZWRUaGlzRGF5ID0gZmFsc2U7XG4gICAgICAgIGNvbnN0IG5leHRDZmcgPSBEQVlfQ09ORklHU1t0aGlzLmRheSAtIDFdO1xuICAgICAgICB0aGlzLmdvbGQgKz0gMjU7XG4gICAgICAgIHRoaXMuc2NvcmUgKz0gMjAwO1xuICAgICAgICB0aGlzLmhvb2tzPy5hdWRpby5wbGF5U2Z4KCdkZWNyZWUnKTtcbiAgICAgICAgdGhpcy5ob29rcz8ub25CYW5uZXIoYERheSAke3RoaXMuZGF5fTogJHtuZXh0Q2ZnLnRpdGxlfSAoKzI1ZyBJbXBlcmlhbCBTdGlwZW5kKWAsICdnb2xkJywgMzQwMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgbG9zZSBjb25kaXRpb25zXG4gICAgaWYgKHRoaXMud2FsbHMgPD0gMCB8fCB0aGlzLm1vcmFsZSA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoJ2dhbWVvdmVyJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3U3RhdGljQW5kQW5pbWF0ZWRXb3JsZCgpO1xuXG4gICAgdGhpcy5odWRFbWl0QWNjdW0gKz0gZHQ7XG4gICAgaWYgKHRoaXMuaHVkRW1pdEFjY3VtID49IDAuMSkge1xuICAgICAgdGhpcy5odWRFbWl0QWNjdW0gPSAwO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJSYWlkKGNvdW50OiBudW1iZXIsIGhwOiBudW1iZXIsIHNwZWVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnJhaWRBY3RpdmUgPSB0cnVlO1xuICAgIHRoaXMucmFpZGVyc1RvU3Bhd24gPSBNYXRoLm1heCgwLCBjb3VudCAtIDEpO1xuICAgIHRoaXMucmFpZGVyU3Bhd25UaW1lciA9IDIuMjtcbiAgICB0aGlzLnNwYXduUmFpZGVyKGhwLCBzcGVlZCk7XG4gICAgdGhpcy5ob29rcz8uYXVkaW8ucGxheVNmeCgnaG9ybicsIHsgdm9sdW1lOiAwLjkgfSk7XG4gICAgdGhpcy5ob29rcz8ub25CYW5uZXIoJ0FNUEhJQklPVVMgTkFWQUwgUkFJRCEgVGFwIHdhdGVyIHRvIGh1cmwgYm91bGRlcnMgJiBkZXBsb3kgRHJvbW9ucyEnLCAncmFpZCcsIDQyMDApO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduTWVyY2hhbnQoYW1iaWVudE9ubHk6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICAvLyBQaWNrIGd1aWxkIChyZXNwZWN0aW5nIGJhbm5lZCBndWlsZClcbiAgICBsZXQgZ3VpbGQ6IEd1aWxkVHlwZSA9IE1hdGgucmFuZG9tKCkgPCAwLjUyID8gJ3ZlbmV0aWFuJyA6ICdibGFja3NlYSc7XG4gICAgaWYgKCFhbWJpZW50T25seSAmJiB0aGlzLmJhbm5lZEd1aWxkID09PSBndWlsZCkge1xuICAgICAgZ3VpbGQgPSBndWlsZCA9PT0gJ3ZlbmV0aWFuJyA/ICdibGFja3NlYScgOiAndmVuZXRpYW4nO1xuICAgIH1cblxuICAgIGNvbnN0IHJvdXRlcyA9IGd1aWxkID09PSAndmVuZXRpYW4nID8gW1JPVVRFX1ZFTkVUSUFOLCBST1VURV9HT0xERU5fSE9STl0gOiBbUk9VVEVfQkxBQ0tTRUEsIFJPVVRFX0dPTERFTl9IT1JOXTtcbiAgICBjb25zdCByb3V0ZSA9IHJvdXRlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiByb3V0ZXMubGVuZ3RoKV07XG4gICAgY29uc3Qgc3RhcnQgPSByb3V0ZVswXTtcblxuICAgIGNvbnN0IHRleHR1cmVLZXkgPSBndWlsZCA9PT0gJ3ZlbmV0aWFuJyA/ICdzaGlwX3ZlbmV0aWFuJyA6ICdzaGlwX2JsYWNrc2VhJztcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZShzdGFydC54LCBzdGFydC55LCB0ZXh0dXJlS2V5KTtcbiAgICBzcHJpdGUuc2V0U2NhbGUoMC4yOCk7XG4gICAgc3ByaXRlLnNldERlcHRoKDEwKTtcblxuICAgIC8vIERldGVybWluZSByZWZ1c2FsIGNoYW5jZSAocmVkdWNlZCBieSBKdXN0aW5pYW4ncyBDb2RlKVxuICAgIGNvbnN0IHRDZmcgPSBUQVJJRkZfQ09ORklHU1t0aGlzLnRhcmlmZl07XG4gICAgY29uc3QgY29kZVJlZHVjdGlvbiA9IE1hdGgucG93KDAuNiwgdGhpcy5jb2RlTGV2ZWwpO1xuICAgIGNvbnN0IHJlZnVzYWxQcm9iID0gYW1iaWVudE9ubHkgPyAwIDogdENmZy5yZWZ1c2FsQ2hhbmNlICogY29kZVJlZHVjdGlvbjtcbiAgICBjb25zdCBpc1JlZnVzZXIgPSBNYXRoLnJhbmRvbSgpIDwgcmVmdXNhbFByb2I7XG5cbiAgICBjb25zdCBiYWRnZUJnID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDEyLCBpc1JlZnVzZXIgPyAweGM1MzAzMCA6IDB4ZDY5ZTJlLCAwLjk1KS5zZXRTdHJva2VTdHlsZSgyLCAweGZmZTA4Mik7XG4gICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIGlzUmVmdXNlciA/ICchJyA6ICckJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZC5jb250YWluZXIoc3RhcnQueCwgc3RhcnQueSAtIDM0LCBbYmFkZ2VCZywgYmFkZ2VUZXh0XSkuc2V0RGVwdGgoMTgpO1xuICAgIGJhZGdlLnNldFZpc2libGUoIWFtYmllbnRPbmx5ICYmIGlzUmVmdXNlcik7XG5cbiAgICBjb25zdCBzaGlwOiBNZXJjaGFudFNoaXAgPSB7XG4gICAgICBpZDogdGhpcy5uZXh0RW50aXR5SWQrKyxcbiAgICAgIGd1aWxkLFxuICAgICAgbmFtZTogZ3VpbGQgPT09ICd2ZW5ldGlhbicgPyAnVmVuZXRpYW4gU2lsayBDb2cnIDogJ0JsYWNrIFNlYSBHcmFpbiBTaGlwJyxcbiAgICAgIHNwcml0ZSxcbiAgICAgIGJhZGdlLFxuICAgICAgYmFkZ2VUZXh0LFxuICAgICAgcm91dGUsXG4gICAgICBzZWdtZW50SWR4OiAwLFxuICAgICAgdDogMCxcbiAgICAgIHNwZWVkOiA2MiArIE1hdGgucmFuZG9tKCkgKiAxNCxcbiAgICAgIGlzUmVmdXNlcixcbiAgICAgIGlzVHJhcHBlZDogZmFsc2UsXG4gICAgICBwYWlkOiBmYWxzZSxcbiAgICAgIHJlc29sdmVkOiBhbWJpZW50T25seSxcbiAgICAgIGJvYlBoYXNlOiBNYXRoLnJhbmRvbSgpICogTWF0aC5QSSAqIDIsXG4gICAgICBkaXZlcnRpbmc6IGZhbHNlLFxuICAgICAgd2FpdFRpbWU6IDAsXG4gICAgfTtcblxuICAgIHRoaXMubWVyY2hhbnRzLnB1c2goc2hpcCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU1lcmNoYW50cyhkdDogbnVtYmVyLCBhbWJpZW50T25seTogYm9vbGVhbik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLm1lcmNoYW50cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgbSA9IHRoaXMubWVyY2hhbnRzW2ldO1xuICAgICAgbS5ib2JQaGFzZSArPSBkdCAqIDMuMjtcblxuICAgICAgLy8gRGl2ZXJ0aW5nIHNoaXAgc2FpbHMgYXdheSBvZmYtbWFwXG4gICAgICBpZiAobS5kaXZlcnRpbmcpIHtcbiAgICAgICAgbS5zcHJpdGUueCArPSA5NSAqIGR0O1xuICAgICAgICBtLnNwcml0ZS55ICs9IDQwICogZHQ7XG4gICAgICAgIG0uc3ByaXRlLnNldEFscGhhKE1hdGgubWF4KDAsIG0uc3ByaXRlLmFscGhhIC0gZHQgKiAwLjYpKTtcbiAgICAgICAgaWYgKG0uc3ByaXRlLmFscGhhIDw9IDAuMDUgfHwgbS5zcHJpdGUueCA+IFdPUkxEX1dJRFRIICsgOTApIHtcbiAgICAgICAgICB0aGlzLmRlc3Ryb3lNZXJjaGFudChpKTtcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgLy8gVHJhcHBlZCBhdCBJcm9uIEhhcmJvciBDaGFpblxuICAgICAgaWYgKG0uaXNUcmFwcGVkKSB7XG4gICAgICAgIG0ud2FpdFRpbWUgKz0gZHQ7XG4gICAgICAgIG0uc3ByaXRlLnkgKz0gTWF0aC5zaW4obS5ib2JQaGFzZSkgKiAwLjI1O1xuICAgICAgICBtLmJhZGdlLnNldFBvc2l0aW9uKG0uc3ByaXRlLngsIG0uc3ByaXRlLnkgLSAzNiArIE1hdGguc2luKG0uYm9iUGhhc2UgKiAxLjYpICogMyk7XG4gICAgICAgIC8vIEF1dG8tZXNjYXBlIGlmIGlnbm9yZWQgZm9yIDEyc1xuICAgICAgICBpZiAobS53YWl0VGltZSA+IDEyKSB7XG4gICAgICAgICAgbS5pc1RyYXBwZWQgPSBmYWxzZTtcbiAgICAgICAgICBtLmRpdmVydGluZyA9IHRydWU7XG4gICAgICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLm1vcmFsZSAtIDQpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBwMCA9IG0ucm91dGVbbS5zZWdtZW50SWR4XTtcbiAgICAgIGNvbnN0IHAxID0gbS5yb3V0ZVttLnNlZ21lbnRJZHggKyAxXTtcbiAgICAgIGlmICghcDEpIHtcbiAgICAgICAgdGhpcy5kZXN0cm95TWVyY2hhbnQoaSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBzZWdMZW4gPSBNYXRoLmh5cG90KHAxLnggLSBwMC54LCBwMS55IC0gcDAueSk7XG4gICAgICBjb25zdCBzdGVwID0gKG0uc3BlZWQgKiBkdCkgLyBNYXRoLm1heCgxLCBzZWdMZW4pO1xuICAgICAgbS50ICs9IHN0ZXA7XG5cbiAgICAgIC8vIENoZWNrIEhhcmJvciBDaGFpbiAvIFRvbGwgTGluZSBjcm9zc2luZyAobWlkcG9pbnQgb2Ygcm91dGUgPSBzZWdtZW50IDEgLT4gMilcbiAgICAgIGNvbnN0IGN1clggPSBQaGFzZXIuTWF0aC5MaW5lYXIocDAueCwgcDEueCwgTWF0aC5taW4oMSwgbS50KSk7XG4gICAgICBjb25zdCBjdXJZID0gUGhhc2VyLk1hdGguTGluZWFyKHAwLnksIHAxLnksIE1hdGgubWluKDEsIG0udCkpO1xuXG4gICAgICAvLyBGbGlwIGhvcml6b250YWxseSB0byBtYXRjaCBtb3ZlbWVudCBoZWFkaW5nXG4gICAgICBtLnNwcml0ZS5zZXRGbGlwWChwMS54IDwgcDAueCk7XG4gICAgICBtLnNwcml0ZS5zZXRQb3NpdGlvbihjdXJYLCBjdXJZICsgTWF0aC5zaW4obS5ib2JQaGFzZSkgKiAyLjIpO1xuICAgICAgbS5iYWRnZS5zZXRQb3NpdGlvbihjdXJYLCBjdXJZIC0gMzYpO1xuXG4gICAgICAvLyBUb2xsIEdhdGUgY2hlY2sgd2hlbiByZWFjaGluZyBzZWdtZW50SWR4ID09PSAxIG5lYXIgdCA+PSAwLjg4XG4gICAgICBpZiAoIWFtYmllbnRPbmx5ICYmICFtLnJlc29sdmVkICYmIG0uc2VnbWVudElkeCA9PT0gMSAmJiBtLnQgPj0gMC44Nikge1xuICAgICAgICBpZiAobS5pc1JlZnVzZXIpIHtcbiAgICAgICAgICBpZiAodGhpcy5jaGFpblJhaXNlZCkge1xuICAgICAgICAgICAgLy8gVHJhcHBlZCBieSB0aGUgSXJvbiBIYXJib3IgQ2hhaW4hXG4gICAgICAgICAgICBtLmlzVHJhcHBlZCA9IHRydWU7XG4gICAgICAgICAgICBtLmJhZGdlVGV4dC5zZXRUZXh0KCchJyk7XG4gICAgICAgICAgICBtLmJhZGdlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgICAgICB0aGlzLmhvb2tzPy5hdWRpby5wbGF5U2Z4KCdjaGFpbicsIHsgdm9sdW1lOiAwLjQ1LCByYXRlOiAxLjI1IH0pO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChjdXJYLCBjdXJZIC0gNDAsICdUUkFQUEVEISBUYXAgU2hpcCcsICcjZmViMmIyJyk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgLy8gRXNjYXBlZCB3aXRob3V0IHBheWluZyFcbiAgICAgICAgICAgIG0ucmVzb2x2ZWQgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLm1vcmFsZSAtIDMpO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChjdXJYLCBjdXJZIC0gMzAsICdTbXVnZ2xlciBFc2NhcGVkIScsICcjZmM4MTgxJyk7XG4gICAgICAgICAgICB0aGlzLmhvb2tzPy5hdWRpby5wbGF5U2Z4KCdib3ljb3R0JywgeyB2b2x1bWU6IDAuNSB9KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gSG9uZXN0IG1lcmNoYW50IHBheXMgdGFyaWZmICh1bmxlc3MgY2hhaW4gYmxvY2tzIHRoZW0gYnJpZWZseSlcbiAgICAgICAgICBpZiAodGhpcy5jaGFpblJhaXNlZCkge1xuICAgICAgICAgICAgbS53YWl0VGltZSArPSBkdDtcbiAgICAgICAgICAgIGlmIChtLndhaXRUaW1lIDwgMi4yKSB7XG4gICAgICAgICAgICAgIG0udCAtPSBzdGVwOyAvLyBwYXVzZSBwb2xpdGVseSBhdCBjaGFpblxuICAgICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5jb2xsZWN0VGFyaWZmRnJvbU1lcmNoYW50KG0pO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChtLnQgPj0gMSkge1xuICAgICAgICBtLnQgLT0gMTtcbiAgICAgICAgbS5zZWdtZW50SWR4ICs9IDE7XG4gICAgICAgIGlmIChtLnNlZ21lbnRJZHggPj0gbS5yb3V0ZS5sZW5ndGggLSAxKSB7XG4gICAgICAgICAgdGhpcy5kZXN0cm95TWVyY2hhbnQoaSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNvbGxlY3RUYXJpZmZGcm9tTWVyY2hhbnQobTogTWVyY2hhbnRTaGlwLCBib251cyA9IDApOiB2b2lkIHtcbiAgICBpZiAobS5wYWlkKSByZXR1cm47XG4gICAgbS5wYWlkID0gdHJ1ZTtcbiAgICBtLnJlc29sdmVkID0gdHJ1ZTtcbiAgICBtLmJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgY29uc3QgdENmZyA9IFRBUklGRl9DT05GSUdTW3RoaXMudGFyaWZmXTtcbiAgICBjb25zdCBjb2RlQm9udXNNdWx0ID0gMSArIHRoaXMuY29kZUxldmVsICogMC4yO1xuICAgIGNvbnN0IGVhcm5lZCA9IE1hdGgucm91bmQodENmZy5iYXNlR29sZCAqIGNvZGVCb251c011bHQpICsgYm9udXM7XG5cbiAgICB0aGlzLmdvbGQgKz0gZWFybmVkO1xuICAgIHRoaXMuc2NvcmUgKz0gZWFybmVkICogMjtcbiAgICB0aGlzLnNoaXBzQ29sbGVjdGVkICs9IDE7XG4gICAgdGhpcy5tb3JhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLm1vcmFsZSArIHRDZmcubW9yYWxlRGVsdGEsIDAsIDEwMCk7XG5cbiAgICAvLyBGcnVzdHJhdGlvbiBjaGFuZ2VzIChKdXN0aW5pYW4ncyBDb2RlIG1pdGlnYXRlcyB1bnJlc3QpXG4gICAgY29uc3QgdW5yZXN0U2NhbGUgPSBNYXRoLm1heCgwLjI1LCAxIC0gdGhpcy5jb2RlTGV2ZWwgKiAwLjI1KTtcbiAgICBjb25zdCBkZWx0YUYgPSB0Q2ZnLmZydXN0cmF0aW9uRGVsdGEgPiAwID8gdENmZy5mcnVzdHJhdGlvbkRlbHRhICogdW5yZXN0U2NhbGUgOiB0Q2ZnLmZydXN0cmF0aW9uRGVsdGE7XG4gICAgdGhpcy5mcnVzdHJhdGlvbiA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuZnJ1c3RyYXRpb24gKyBkZWx0YUYsIDAsIDEwMCk7XG5cbiAgICAvLyBUcmlnZ2VyIEhhcmJvciBCb3ljb3R0IGlmIGZydXN0cmF0aW9uIGhpdHMgMTAwJVxuICAgIGlmICh0aGlzLmZydXN0cmF0aW9uID49IDEwMCAmJiB0aGlzLmJveWNvdHRUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmJveWNvdHRUaW1lciA9IDE0O1xuICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLm1vcmFsZSAtIDEwKTtcbiAgICAgIHRoaXMuaG9va3M/LmF1ZGlvLnBsYXlTZngoJ2JveWNvdHQnLCB7IHZvbHVtZTogMC44NSB9KTtcbiAgICAgIHRoaXMuaG9va3M/Lm9uQmFubmVyKCdIQVJCT1IgQk9ZQ09UVCEgVGFyaWZmcyB0b28gaGlnaCBcdTIwMTQgTWVyY2hhbnRzIGRpdmVydGluZyBmb3IgMTRzIScsICdyYWlkJywgMzgwMCk7XG4gICAgICAvLyBEaXZlcnQgcmVtYWluaW5nIHVucGFpZCBtZXJjaGFudHNcbiAgICAgIGZvciAoY29uc3Qgb3RoZXIgb2YgdGhpcy5tZXJjaGFudHMpIHtcbiAgICAgICAgaWYgKCFvdGhlci5wYWlkICYmICFvdGhlci5pc1RyYXBwZWQpIHtcbiAgICAgICAgICBvdGhlci5kaXZlcnRpbmcgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gR29sZGVuIGNoaW1lICsgY29pbiBzaG93ZXIgcG9wIGVmZmVjdCFcbiAgICB0aGlzLmhvb2tzPy5hdWRpby5wbGF5U2Z4KCdjb2luJywgeyBqaXR0ZXI6IDAuMDYgfSk7XG4gICAgdGhpcy5zcGF3bkNvaW5TaG93ZXIobS5zcHJpdGUueCwgbS5zcHJpdGUueSwgOCk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChtLnNwcml0ZS54LCBtLnNwcml0ZS55IC0gMjgsIGArJHtlYXJuZWR9Z2AsICcjZmZlMDgyJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlTWVyY2hhbnRDbGljayhtOiBNZXJjaGFudFNoaXApOiB2b2lkIHtcbiAgICBpZiAobS5pc1JlZnVzZXIgfHwgbS5pc1RyYXBwZWQpIHtcbiAgICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgICAgY29uc3Qgc2NyZWVuWCA9IChtLnNwcml0ZS54IC0gY2FtLndvcmxkVmlldy54KSAqIGNhbS56b29tO1xuICAgICAgY29uc3Qgc2NyZWVuWSA9IChtLnNwcml0ZS55IC0gY2FtLndvcmxkVmlldy55KSAqIGNhbS56b29tO1xuICAgICAgdGhpcy5ob29rcz8ub25TaGlwU2VsZWN0KHtcbiAgICAgICAgaWQ6IG0uaWQsXG4gICAgICAgIGd1aWxkOiBtLmd1aWxkLFxuICAgICAgICBuYW1lOiBtLm5hbWUsXG4gICAgICAgIGlzUmVmdXNlcjogbS5pc1JlZnVzZXIsXG4gICAgICAgIGlzVHJhcHBlZDogbS5pc1RyYXBwZWQsXG4gICAgICAgIHNjcmVlblgsXG4gICAgICAgIHNjcmVlblksXG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKCFtLnBhaWQpIHtcbiAgICAgIC8vIEV4cGVkaXRlZCBoYXJib3IgaW5zcGVjdGlvbiBib251cyFcbiAgICAgIHRoaXMuY29sbGVjdFRhcmlmZkZyb21NZXJjaGFudChtLCA1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmRNZXJjaGFudEF0KHd4OiBudW1iZXIsIHd5OiBudW1iZXIsIHJhZGl1czogbnVtYmVyKTogTWVyY2hhbnRTaGlwIHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IE1lcmNoYW50U2hpcCB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RGlzdCA9IHJhZGl1cztcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5tZXJjaGFudHMpIHtcbiAgICAgIGlmIChtLmRpdmVydGluZykgY29udGludWU7XG4gICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChtLnNwcml0ZS54IC0gd3gsIG0uc3ByaXRlLnkgLSB3eSk7XG4gICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgYmVzdCA9IG07XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHJpdmF0ZSBkZXN0cm95TWVyY2hhbnQoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLm1lcmNoYW50c1tpbmRleF07XG4gICAgbS5zcHJpdGUuZGVzdHJveSgpO1xuICAgIG0uYmFkZ2UuZGVzdHJveSgpO1xuICAgIHRoaXMubWVyY2hhbnRzLnNwbGljZShpbmRleCwgMSk7XG4gIH1cblxuICAvLyAtLS0tIFJhaWRlcnMgJiBEZWZlbnNlIC0tLS1cblxuICBwcml2YXRlIHNwYXduUmFpZGVyKGhwOiBudW1iZXIsIHNwZWVkOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBwYXRoID0gUkFJREVSX1BBVEhTW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIFJBSURFUl9QQVRIUy5sZW5ndGgpXTtcbiAgICBjb25zdCBzdGFydCA9IHBhdGhbMF07XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2Uoc3RhcnQueCwgc3RhcnQueSwgJ3NoaXBfcmFpZGVyJyk7XG4gICAgc3ByaXRlLnNldFNjYWxlKDAuMzEpLnNldERlcHRoKDEyKTtcblxuICAgIGNvbnN0IGhwQmFyQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoc3RhcnQueCwgc3RhcnQueSAtIDM2LCA0NCwgNiwgMHgxYTBiMGIsIDAuOSkuc2V0RGVwdGgoMTkpO1xuICAgIGNvbnN0IGhwQmFyRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZShzdGFydC54IC0gMjEsIHN0YXJ0LnkgLSAzNiwgNDIsIDQsIDB4ZTUzZTNlLCAxKS5zZXRPcmlnaW4oMCwgMC41KS5zZXREZXB0aCgyMCk7XG5cbiAgICB0aGlzLnJhaWRlcnMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0RW50aXR5SWQrKyxcbiAgICAgIHNwcml0ZSxcbiAgICAgIGhwQmFyQmcsXG4gICAgICBocEJhckZpbGwsXG4gICAgICBwYXRoLFxuICAgICAgc2VnbWVudElkeDogMCxcbiAgICAgIHQ6IDAsXG4gICAgICBzcGVlZCxcbiAgICAgIGhwLFxuICAgICAgbWF4SHA6IGhwLFxuICAgICAgYXR0YWNraW5nV2FsbHM6IGZhbHNlLFxuICAgICAgYXR0YWNrQ29vbGRvd246IDEuMCxcbiAgICAgIGNoYWluSG9sZFRpbWVyOiAwLFxuICAgICAgYm9iUGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIGZsYXNoVGltZXI6IDAsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVJhaWRlcnMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnJhaWRlcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHIgPSB0aGlzLnJhaWRlcnNbaV07XG4gICAgICByLmJvYlBoYXNlICs9IGR0ICogMy44O1xuXG4gICAgICBpZiAoci5mbGFzaFRpbWVyID4gMCkge1xuICAgICAgICByLmZsYXNoVGltZXIgLT0gZHQ7XG4gICAgICAgIGlmIChyLmZsYXNoVGltZXIgPD0gMCkge1xuICAgICAgICAgIHIuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmIChyLmF0dGFja2luZ1dhbGxzKSB7XG4gICAgICAgIHIuc3ByaXRlLnkgKz0gTWF0aC5zaW4oci5ib2JQaGFzZSkgKiAwLjM1O1xuICAgICAgICByLmhwQmFyQmcuc2V0UG9zaXRpb24oci5zcHJpdGUueCwgci5zcHJpdGUueSAtIDM2KTtcbiAgICAgICAgci5ocEJhckZpbGwuc2V0UG9zaXRpb24oci5zcHJpdGUueCAtIDIxLCByLnNwcml0ZS55IC0gMzYpO1xuXG4gICAgICAgIHIuYXR0YWNrQ29vbGRvd24gLT0gZHQ7XG4gICAgICAgIGlmIChyLmF0dGFja0Nvb2xkb3duIDw9IDApIHtcbiAgICAgICAgICByLmF0dGFja0Nvb2xkb3duID0gMi4wO1xuICAgICAgICAgIC8vIENpc3Rlcm4gcmVkdWNlcyBzaWVnZSBmaXJlIGRhbWFnZSB0byB0aGUgVGhlb2Rvc2lhbiBXYWxsc1xuICAgICAgICAgIGNvbnN0IGRtZyA9IE1hdGgubWF4KDIuNSwgNS41IC0gdGhpcy5jaXN0ZXJuTGV2ZWwgKiAwLjkpO1xuICAgICAgICAgIHRoaXMud2FsbHMgPSBNYXRoLm1heCgwLCB0aGlzLndhbGxzIC0gZG1nKTtcbiAgICAgICAgICB0aGlzLmhvb2tzPy5hdWRpby5wbGF5U2Z4KCdpbXBhY3QnLCB7IHZvbHVtZTogMC41NSwgcmF0ZTogMC44NSB9KTtcbiAgICAgICAgICB0aGlzLnNwYXduRXhwbG9zaW9uKHIuc3ByaXRlLnggLSAyOCwgci5zcHJpdGUueSAtIDYsIDB4ZmY2YjM1KTtcbiAgICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxMTAsIDAuMDAzKTtcbiAgICAgICAgfVxuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgcDAgPSByLnBhdGhbci5zZWdtZW50SWR4XTtcbiAgICAgIGNvbnN0IHAxID0gci5wYXRoW3Iuc2VnbWVudElkeCArIDFdO1xuICAgICAgaWYgKCFwMSkge1xuICAgICAgICByLmF0dGFja2luZ1dhbGxzID0gdHJ1ZTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIC8vIE5vcnRoZXJuIHJhaWRlcnMgaGl0dGluZyB0aGUgcmFpc2VkIElyb24gSGFyYm9yIENoYWluIGdldCBkZWxheWVkIVxuICAgICAgaWYgKHRoaXMuY2hhaW5SYWlzZWQgJiYgci5wYXRoLmxlbmd0aCA9PT0gNCAmJiByLnNlZ21lbnRJZHggPT09IDEgJiYgci50ID49IDAuODIgJiYgci5jaGFpbkhvbGRUaW1lciA8IDQuNSkge1xuICAgICAgICByLmNoYWluSG9sZFRpbWVyICs9IGR0O1xuICAgICAgICByLnNwcml0ZS55ICs9IE1hdGguc2luKHIuYm9iUGhhc2UpICogMC4zO1xuICAgICAgICByLmhwQmFyQmcuc2V0UG9zaXRpb24oci5zcHJpdGUueCwgci5zcHJpdGUueSAtIDM2KTtcbiAgICAgICAgci5ocEJhckZpbGwuc2V0UG9zaXRpb24oci5zcHJpdGUueCAtIDIxLCByLnNwcml0ZS55IC0gMzYpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3Qgc2VnTGVuID0gTWF0aC5oeXBvdChwMS54IC0gcDAueCwgcDEueSAtIHAwLnkpO1xuICAgICAgci50ICs9IChyLnNwZWVkICogZHQpIC8gTWF0aC5tYXgoMSwgc2VnTGVuKTtcblxuICAgICAgY29uc3QgY3VyWCA9IFBoYXNlci5NYXRoLkxpbmVhcihwMC54LCBwMS54LCBNYXRoLm1pbigxLCByLnQpKTtcbiAgICAgIGNvbnN0IGN1clkgPSBQaGFzZXIuTWF0aC5MaW5lYXIocDAueSwgcDEueSwgTWF0aC5taW4oMSwgci50KSk7XG5cbiAgICAgIC8vIHNoaXBfcmFpZGVyIGZhY2VzIExFRlQgYnkgZGVmYXVsdDsgZmxpcCBpZiBtb3ZpbmcgcmlnaHRcbiAgICAgIHIuc3ByaXRlLnNldEZsaXBYKHAxLnggPiBwMC54KTtcbiAgICAgIHIuc3ByaXRlLnNldFBvc2l0aW9uKGN1clgsIGN1clkgKyBNYXRoLnNpbihyLmJvYlBoYXNlKSAqIDIuNSk7XG4gICAgICByLmhwQmFyQmcuc2V0UG9zaXRpb24oY3VyWCwgY3VyWSAtIDM2KTtcbiAgICAgIHIuaHBCYXJGaWxsLnNldFBvc2l0aW9uKGN1clggLSAyMSwgY3VyWSAtIDM2KTtcblxuICAgICAgaWYgKHIudCA+PSAxKSB7XG4gICAgICAgIHIudCAtPSAxO1xuICAgICAgICByLnNlZ21lbnRJZHggKz0gMTtcbiAgICAgICAgaWYgKHIuc2VnbWVudElkeCA+PSByLnBhdGgubGVuZ3RoIC0gMSkge1xuICAgICAgICAgIHIuYXR0YWNraW5nV2FsbHMgPSB0cnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkYW1hZ2VSYWlkZXIoaW5kZXg6IG51bWJlciwgYW1vdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCByID0gdGhpcy5yYWlkZXJzW2luZGV4XTtcbiAgICBpZiAoIXIpIHJldHVybjtcbiAgICByLmhwIC09IGFtb3VudDtcbiAgICByLmZsYXNoVGltZXIgPSAwLjE0O1xuICAgIHIuc3ByaXRlLnNldFRpbnQoMHhmZmZmZmYpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG4gICAgci5ocEJhckZpbGwud2lkdGggPSBNYXRoLm1heCgwLCA0MiAqIChyLmhwIC8gci5tYXhIcCkpO1xuXG4gICAgaWYgKHIuaHAgPD0gMCkge1xuICAgICAgY29uc3QgcnggPSByLnNwcml0ZS54O1xuICAgICAgY29uc3QgcnkgPSByLnNwcml0ZS55O1xuICAgICAgci5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgci5ocEJhckJnLmRlc3Ryb3koKTtcbiAgICAgIHIuaHBCYXJGaWxsLmRlc3Ryb3koKTtcbiAgICAgIHRoaXMucmFpZGVycy5zcGxpY2UoaW5kZXgsIDEpO1xuXG4gICAgICB0aGlzLnJhaWRlcnNTdW5rICs9IDE7XG4gICAgICB0aGlzLmdvbGQgKz0gMjA7XG4gICAgICB0aGlzLnNjb3JlICs9IDEwMDtcbiAgICAgIHRoaXMuc3Bhd25FeHBsb3Npb24ocngsIHJ5LCAweGZmOWYxYyk7XG4gICAgICB0aGlzLnNwYXduQ29pblNob3dlcihyeCwgcnksIDYpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChyeCwgcnkgLSAyNiwgJ1JhaWRlciBTdW5rISArMjBnJywgJyNmZmUwODInKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gLS0tLSBEcm9tb24gV2Fyc2hpcHMgLS0tLVxuXG4gIHByaXZhdGUgc3Bhd25Ecm9tb24oKTogdm9pZCB7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoRFJPTU9OX1NQQVdOLngsIERST01PTl9TUEFXTi55LCAnc2hpcF9kcm9tb24nKTtcbiAgICBzcHJpdGUuc2V0U2NhbGUoMC4zMCkuc2V0RGVwdGgoMTMpO1xuXG4gICAgdGhpcy5kcm9tb25zLnB1c2goe1xuICAgICAgaWQ6IHRoaXMubmV4dEVudGl0eUlkKyssXG4gICAgICBzcHJpdGUsXG4gICAgICB4OiBEUk9NT05fU1BBV04ueCxcbiAgICAgIHk6IERST01PTl9TUEFXTi55LFxuICAgICAgcGF0cm9sQW5nbGU6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICAgIGZpcmVDb29sZG93bjogMC40LFxuICAgICAgbGlmZXRpbWU6IDQyLFxuICAgICAgYm9iUGhhc2U6IE1hdGgucmFuZG9tKCkgKiBNYXRoLlBJICogMixcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRHJvbW9ucyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZHJvbW9ucy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgZCA9IHRoaXMuZHJvbW9uc1tpXTtcbiAgICAgIGQuYm9iUGhhc2UgKz0gZHQgKiAzLjQ7XG4gICAgICBkLmxpZmV0aW1lIC09IGR0O1xuICAgICAgaWYgKGQubGlmZXRpbWUgPD0gMCkge1xuICAgICAgICBkLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZHJvbW9ucy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICAvLyBGaW5kIG5lYXJlc3QgcmFpZGVyIHRvIGludGVyY2VwdFxuICAgICAgbGV0IHRhcmdldElkeCA9IC0xO1xuICAgICAgbGV0IGJlc3REaXN0ID0gSW5maW5pdHk7XG4gICAgICBmb3IgKGxldCBqID0gMDsgaiA8IHRoaXMucmFpZGVycy5sZW5ndGg7IGorKykge1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdCh0aGlzLnJhaWRlcnNbal0uc3ByaXRlLnggLSBkLngsIHRoaXMucmFpZGVyc1tqXS5zcHJpdGUueSAtIGQueSk7XG4gICAgICAgIGlmIChkaXN0IDwgYmVzdERpc3QpIHtcbiAgICAgICAgICBiZXN0RGlzdCA9IGRpc3Q7XG4gICAgICAgICAgdGFyZ2V0SWR4ID0gajtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBsZXQgZGVzdFggPSBEUk9NT05fUEFUUk9MX0NFTlRFUi54ICsgTWF0aC5jb3MoZC5wYXRyb2xBbmdsZSkgKiAxMTU7XG4gICAgICBsZXQgZGVzdFkgPSBEUk9NT05fUEFUUk9MX0NFTlRFUi55ICsgTWF0aC5zaW4oZC5wYXRyb2xBbmdsZSkgKiA3NTtcbiAgICAgIGQucGF0cm9sQW5nbGUgKz0gZHQgKiAwLjU1O1xuXG4gICAgICBpZiAodGFyZ2V0SWR4ID49IDApIHtcbiAgICAgICAgY29uc3QgciA9IHRoaXMucmFpZGVyc1t0YXJnZXRJZHhdO1xuICAgICAgICBkZXN0WCA9IHIuc3ByaXRlLnggLSA3MDtcbiAgICAgICAgZGVzdFkgPSByLnNwcml0ZS55O1xuICAgICAgfVxuXG4gICAgICBjb25zdCBkeCA9IGRlc3RYIC0gZC54O1xuICAgICAgY29uc3QgZHkgPSBkZXN0WSAtIGQueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAoZGlzdCA+IDYpIHtcbiAgICAgICAgY29uc3QgbW92ZSA9IE1hdGgubWluKGRpc3QsIDkyICogZHQpO1xuICAgICAgICBkLnggKz0gKGR4IC8gZGlzdCkgKiBtb3ZlO1xuICAgICAgICBkLnkgKz0gKGR5IC8gZGlzdCkgKiBtb3ZlO1xuICAgICAgICBkLnNwcml0ZS5zZXRGbGlwWChkeCA8IDApO1xuICAgICAgfVxuXG4gICAgICBkLnNwcml0ZS5zZXRQb3NpdGlvbihkLngsIGQueSArIE1hdGguc2luKGQuYm9iUGhhc2UpICogMi4yKTtcblxuICAgICAgLy8gU3ByYXkgR3JlZWsgRmlyZSBhdCBuZWFyYnkgcmFpZGVyIVxuICAgICAgaWYgKGQuZmlyZUNvb2xkb3duID4gMCkgZC5maXJlQ29vbGRvd24gLT0gZHQ7XG4gICAgICBpZiAodGFyZ2V0SWR4ID49IDAgJiYgYmVzdERpc3QgPCAxNzAgJiYgZC5maXJlQ29vbGRvd24gPD0gMCkge1xuICAgICAgICBkLmZpcmVDb29sZG93biA9IDEuMjU7XG4gICAgICAgIGNvbnN0IHIgPSB0aGlzLnJhaWRlcnNbdGFyZ2V0SWR4XTtcbiAgICAgICAgdGhpcy5ob29rcz8uYXVkaW8ucGxheVNmeCgnZmlyZScsIHsgdm9sdW1lOiAwLjY1LCBqaXR0ZXI6IDAuMDggfSk7XG4gICAgICAgIHRoaXMuc3Bhd25HcmVla0ZpcmVKZXQoZC54LCBkLnkgLSA2LCByLnNwcml0ZS54LCByLnNwcml0ZS55IC0gNik7XG4gICAgICAgIHRoaXMuZGFtYWdlUmFpZGVyKHRhcmdldElkeCwgMzIpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIC8vIC0tLS0gQ2F0YXB1bHQgQm91bGRlcnMgLS0tLVxuXG4gIHByaXZhdGUgdXBkYXRlQm91bGRlcnMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmJvdWxkZXJzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBiID0gdGhpcy5ib3VsZGVyc1tpXTtcbiAgICAgIGIuZWxhcHNlZCArPSBkdDtcbiAgICAgIGNvbnN0IHAgPSBNYXRoLm1pbigxLCBiLmVsYXBzZWQgLyBiLmR1cmF0aW9uKTtcblxuICAgICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkxpbmVhcihiLnN0YXJ0WCwgYi50YXJnZXRYLCBwKTtcbiAgICAgIGNvbnN0IGdyb3VuZFkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoYi5zdGFydFksIGIudGFyZ2V0WSwgcCk7XG4gICAgICBjb25zdCBhcmNIZWlnaHQgPSBNYXRoLnNpbihwICogTWF0aC5QSSkgKiAxNjU7XG5cbiAgICAgIGIuc3ByaXRlLnNldFBvc2l0aW9uKHgsIGdyb3VuZFkgLSBhcmNIZWlnaHQpO1xuICAgICAgYi5zcHJpdGUucm90YXRpb24gKz0gZHQgKiA5O1xuICAgICAgYi5zcHJpdGUuc2V0U2NhbGUoMC4xNCArIE1hdGguc2luKHAgKiBNYXRoLlBJKSAqIDAuMDcpO1xuICAgICAgYi5zaGFkb3cuc2V0UG9zaXRpb24oeCwgZ3JvdW5kWSk7XG4gICAgICBiLnNoYWRvdy5zZXRTY2FsZSgwLjYgKyAoMSAtIE1hdGguc2luKHAgKiBNYXRoLlBJKSkgKiAwLjUpO1xuXG4gICAgICBpZiAocCA+PSAxKSB7XG4gICAgICAgIC8vIEltcGFjdCFcbiAgICAgICAgYi5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICBiLnNoYWRvdy5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuYm91bGRlcnMuc3BsaWNlKGksIDEpO1xuXG4gICAgICAgIHRoaXMuaG9va3M/LmF1ZGlvLnBsYXlTZngoJ2ltcGFjdCcsIHsgdm9sdW1lOiAwLjc4LCBqaXR0ZXI6IDAuMSB9KTtcbiAgICAgICAgdGhpcy5zcGF3blNwbGFzaFJpbmcoYi50YXJnZXRYLCBiLnRhcmdldFkpO1xuXG4gICAgICAgIGxldCBoaXRBbnkgPSBmYWxzZTtcbiAgICAgICAgZm9yIChsZXQgaiA9IHRoaXMucmFpZGVycy5sZW5ndGggLSAxOyBqID49IDA7IGotLSkge1xuICAgICAgICAgIGNvbnN0IHIgPSB0aGlzLnJhaWRlcnNbal07XG4gICAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3Qoci5zcHJpdGUueCAtIGIudGFyZ2V0WCwgci5zcHJpdGUueSAtIGIudGFyZ2V0WSk7XG4gICAgICAgICAgaWYgKGRpc3QgPD0gQk9VTERFUl9TUExBU0hfUkFESVVTKSB7XG4gICAgICAgICAgICBoaXRBbnkgPSB0cnVlO1xuICAgICAgICAgICAgdGhpcy5kYW1hZ2VSYWlkZXIoaiwgQk9VTERFUl9EQU1BR0UpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAoaGl0QW55KSB7XG4gICAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTIwLCAwLjAwNCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICAvLyAtLS0tIFZpc3VhbCBEcmF3aW5nICYgSnVpY2UgLS0tLVxuXG4gIHByaXZhdGUgZHJhd1N0YXRpY0FuZEFuaW1hdGVkV29ybGQoKTogdm9pZCB7XG4gICAgLy8gMS4gU3VidGxlIGFuaW1hdGVkIGNvYmFsdCB3YXRlciBtb3NhaWMgZ2xpbnRzXG4gICAgdGhpcy53YXRlclNoaW1tZXJHZnguY2xlYXIoKTtcbiAgICBjb25zdCBzaGltbWVyU3BvdHM6IFZlYzJbXSA9IFtcbiAgICAgIHsgeDogNTgwLCB5OiAxMjAgfSxcbiAgICAgIHsgeDogNzYwLCB5OiAyMTAgfSxcbiAgICAgIHsgeDogOTIwLCB5OiAzNjAgfSxcbiAgICAgIHsgeDogMTA4MCwgeTogNDkwIH0sXG4gICAgICB7IHg6IDg2MCwgeTogNTgwIH0sXG4gICAgICB7IHg6IDQ2MCwgeTogMjQ1IH0sXG4gICAgXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHNoaW1tZXJTcG90cy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgcyA9IHNoaW1tZXJTcG90c1tpXTtcbiAgICAgIGNvbnN0IGFscGhhID0gMC4xMiArIDAuMTQgKiAoMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuMiArIGkgKiAxLjQpKTtcbiAgICAgIHRoaXMud2F0ZXJTaGltbWVyR2Z4LmxpbmVTdHlsZSgyLCAweGZmZTA4MiwgYWxwaGEpO1xuICAgICAgdGhpcy53YXRlclNoaW1tZXJHZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLndhdGVyU2hpbW1lckdmeC5tb3ZlVG8ocy54IC0gMTgsIHMueSk7XG4gICAgICB0aGlzLndhdGVyU2hpbW1lckdmeC5saW5lVG8ocy54ICsgMTgsIHMueSArIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKyBpKSAqIDMpO1xuICAgICAgdGhpcy53YXRlclNoaW1tZXJHZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIDIuIENyaXNwIGFuaW1hdGVkIG1hcml0aW1lIHRyYWRlIHJvdXRlcyAoZGFzaGVkIGdvbGRlbi1tb3NhaWMgbGluZXMpXG4gICAgdGhpcy50cmFkZVJvdXRlc0dmeC5jbGVhcigpO1xuICAgIHRoaXMuZHJhd0FuaW1hdGVkRGFzaGVkUm91dGUoUk9VVEVfQkxBQ0tTRUEsIDB4ODFlNmQ5LCAwLjQyKTtcbiAgICB0aGlzLmRyYXdBbmltYXRlZERhc2hlZFJvdXRlKFJPVVRFX1ZFTkVUSUFOLCAweGZmZTA4MiwgMC40NSk7XG4gICAgdGhpcy5kcmF3QW5pbWF0ZWREYXNoZWRSb3V0ZShST1VURV9HT0xERU5fSE9STiwgMHhmYmQzOGQsIDAuMzUpO1xuXG4gICAgLy8gMy4gR2lhbnQgSXJvbiBIYXJib3IgQ2hhaW4gYWNyb3NzIHRoZSBzdHJhaXRcbiAgICB0aGlzLmNoYWluR2Z4LmNsZWFyKCk7XG4gICAgY29uc3QgbGlua3MgPSAxNDtcbiAgICBpZiAodGhpcy5jaGFpblJhaXNlZCkge1xuICAgICAgLy8gVGF1dCBoZWF2eSBpcm9uIGNoYWluIHdpdGggZ29sZGVuLWJyb256ZSBmbG9hdGluZyBib29tcyAmIGZvYW1cbiAgICAgIHRoaXMuY2hhaW5HZngubGluZVN0eWxlKDksIDB4MWEyMDJjLCAwLjg1KTtcbiAgICAgIHRoaXMuY2hhaW5HZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLmNoYWluR2Z4Lm1vdmVUbyhDSEFJTl9TVEFSVC54LCBDSEFJTl9TVEFSVC55KTtcbiAgICAgIHRoaXMuY2hhaW5HZngubGluZVRvKENIQUlOX0VORC54LCBDSEFJTl9FTkQueSk7XG4gICAgICB0aGlzLmNoYWluR2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgICAgdGhpcy5jaGFpbkdmeC5saW5lU3R5bGUoNCwgMHhjYmQ1ZTAsIDAuOTUpO1xuICAgICAgdGhpcy5jaGFpbkdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuY2hhaW5HZngubW92ZVRvKENIQUlOX1NUQVJULngsIENIQUlOX1NUQVJULnkpO1xuICAgICAgdGhpcy5jaGFpbkdmeC5saW5lVG8oQ0hBSU5fRU5ELngsIENIQUlOX0VORC55KTtcbiAgICAgIHRoaXMuY2hhaW5HZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICBmb3IgKGxldCBrID0gMDsgayA8PSBsaW5rczsgaysrKSB7XG4gICAgICAgIGNvbnN0IHUgPSBrIC8gbGlua3M7XG4gICAgICAgIGNvbnN0IGx4ID0gUGhhc2VyLk1hdGguTGluZWFyKENIQUlOX1NUQVJULngsIENIQUlOX0VORC54LCB1KTtcbiAgICAgICAgY29uc3QgbHkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoQ0hBSU5fU1RBUlQueSwgQ0hBSU5fRU5ELnksIHUpO1xuICAgICAgICAvLyBJcm9uIGxpbmsgJiB0aW1iZXIgZmxvYXRcbiAgICAgICAgdGhpcy5jaGFpbkdmeC5maWxsU3R5bGUoayAlIDIgPT09IDAgPyAweGU2Yjg0YyA6IDB4NGE1NTY4LCAxKTtcbiAgICAgICAgdGhpcy5jaGFpbkdmeC5maWxsQ2lyY2xlKGx4LCBseSwgayAlIDIgPT09IDAgPyA1LjUgOiA0LjIpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBMb3dlcmVkIHN1Ym1lcmdlZCBidW95cyBzaG93aW5nIHdoZXJlIHRoZSBjaGFpbiBzdHJldGNoZXNcbiAgICAgIGZvciAobGV0IGsgPSAxOyBrIDwgbGlua3M7IGsgKz0gMikge1xuICAgICAgICBjb25zdCB1ID0gayAvIGxpbmtzO1xuICAgICAgICBjb25zdCBseCA9IFBoYXNlci5NYXRoLkxpbmVhcihDSEFJTl9TVEFSVC54LCBDSEFJTl9FTkQueCwgdSk7XG4gICAgICAgIGNvbnN0IGx5ID0gUGhhc2VyLk1hdGguTGluZWFyKENIQUlOX1NUQVJULnksIENIQUlOX0VORC55LCB1KSArIDY7XG4gICAgICAgIHRoaXMuY2hhaW5HZnguZmlsbFN0eWxlKDB4ZTZiODRjLCAwLjQyKTtcbiAgICAgICAgdGhpcy5jaGFpbkdmeC5maWxsQ2lyY2xlKGx4LCBseSwgMy4yKTtcbiAgICAgIH1cbiAgICB9XG4gICAgLy8gQW5jaG9yIHBvc3RzIG9uIGJvdGggc2hvcmVzXG4gICAgdGhpcy5jaGFpbkdmeC5maWxsU3R5bGUoMHhlNmI4NGMsIDEpO1xuICAgIHRoaXMuY2hhaW5HZnguZmlsbENpcmNsZShDSEFJTl9TVEFSVC54LCBDSEFJTl9TVEFSVC55LCA3KTtcbiAgICB0aGlzLmNoYWluR2Z4LmZpbGxDaXJjbGUoQ0hBSU5fRU5ELngsIENIQUlOX0VORC55LCA3KTtcblxuICAgIC8vIDQuIFNlYSBUb3dlciBDYXRhcHVsdCBDb29sZG93biBSaW5nXG4gICAgdGhpcy5jYXRhcHVsdFJpbmdHZnguY2xlYXIoKTtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3QgcmVhZHlSYXRpbyA9IDEgLSB0aGlzLmNhdGFwdWx0Q29vbGRvd24gLyBDQVRBUFVMVF9DT09MRE9XTl9TRUM7XG4gICAgICB0aGlzLmNhdGFwdWx0UmluZ0dmeC5saW5lU3R5bGUoMywgMHhmZmUwODIsIDAuMzUpO1xuICAgICAgdGhpcy5jYXRhcHVsdFJpbmdHZnguc3Ryb2tlQ2lyY2xlKFNFQV9UT1dFUl9QT1MueCwgU0VBX1RPV0VSX1BPUy55ICsgOCwgMzQpO1xuICAgICAgaWYgKHJlYWR5UmF0aW8gPiAwLjAyKSB7XG4gICAgICAgIHRoaXMuY2F0YXB1bHRSaW5nR2Z4LmxpbmVTdHlsZSgzLjUsIHJlYWR5UmF0aW8gPj0gMC45OSA/IDB4ZmZlMDgyIDogMHhmNmFkNTUsIDAuOTIpO1xuICAgICAgICB0aGlzLmNhdGFwdWx0UmluZ0dmeC5iZWdpblBhdGgoKTtcbiAgICAgICAgdGhpcy5jYXRhcHVsdFJpbmdHZnguYXJjKFxuICAgICAgICAgIFNFQV9UT1dFUl9QT1MueCxcbiAgICAgICAgICBTRUFfVE9XRVJfUE9TLnkgKyA4LFxuICAgICAgICAgIDM0LFxuICAgICAgICAgIC1NYXRoLlBJIC8gMixcbiAgICAgICAgICAtTWF0aC5QSSAvIDIgKyBNYXRoLlBJICogMiAqIHJlYWR5UmF0aW9cbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5jYXRhcHVsdFJpbmdHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0FuaW1hdGVkRGFzaGVkUm91dGUocG9pbnRzOiBWZWMyW10sIGNvbG9yOiBudW1iZXIsIGFscGhhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnRyYWRlUm91dGVzR2Z4LmxpbmVTdHlsZSgyLjUsIGNvbG9yLCBhbHBoYSk7XG4gICAgY29uc3QgZGFzaExlbiA9IDE0O1xuICAgIGNvbnN0IGdhcExlbiA9IDE0O1xuICAgIGNvbnN0IG9mZnNldCA9ICh0aGlzLmFuaW1UaW1lICogMjgpICUgKGRhc2hMZW4gKyBnYXBMZW4pO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBwb2ludHMubGVuZ3RoIC0gMTsgaSsrKSB7XG4gICAgICBjb25zdCBhID0gcG9pbnRzW2ldO1xuICAgICAgY29uc3QgYiA9IHBvaW50c1tpICsgMV07XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChiLnggLSBhLngsIGIueSAtIGEueSk7XG4gICAgICBjb25zdCBkeCA9IChiLnggLSBhLngpIC8gZGlzdDtcbiAgICAgIGNvbnN0IGR5ID0gKGIueSAtIGEueSkgLyBkaXN0O1xuXG4gICAgICBsZXQgZCA9IC1vZmZzZXQ7XG4gICAgICB3aGlsZSAoZCA8IGRpc3QpIHtcbiAgICAgICAgY29uc3QgcyA9IE1hdGgubWF4KDAsIGQpO1xuICAgICAgICBjb25zdCBlID0gTWF0aC5taW4oZGlzdCwgZCArIGRhc2hMZW4pO1xuICAgICAgICBpZiAoZSA+IHMpIHtcbiAgICAgICAgICB0aGlzLnRyYWRlUm91dGVzR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICAgIHRoaXMudHJhZGVSb3V0ZXNHZngubW92ZVRvKGEueCArIGR4ICogcywgYS55ICsgZHkgKiBzKTtcbiAgICAgICAgICB0aGlzLnRyYWRlUm91dGVzR2Z4LmxpbmVUbyhhLnggKyBkeCAqIGUsIGEueSArIGR5ICogZSk7XG4gICAgICAgICAgdGhpcy50cmFkZVJvdXRlc0dmeC5zdHJva2VQYXRoKCk7XG4gICAgICAgIH1cbiAgICAgICAgZCArPSBkYXNoTGVuICsgZ2FwTGVuO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Db2luU2hvd2VyKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBjb2luID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwgJ2dvbGRfY29pbicpLnNldFNjYWxlKDAuMDg1KS5zZXREZXB0aCgyNCk7XG4gICAgICBjb25zdCBhbmdsZSA9IC1NYXRoLlBJIC8gMiArIChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDEuNTtcbiAgICAgIGNvbnN0IGRpc3QgPSAzMiArIE1hdGgucmFuZG9tKCkgKiA0NDtcbiAgICAgIGNvbnN0IHR4ID0geCArIE1hdGguY29zKGFuZ2xlKSAqIGRpc3Q7XG4gICAgICBjb25zdCB0eSA9IHkgKyBNYXRoLnNpbihhbmdsZSkgKiBkaXN0IC0gMTQ7XG5cbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGNvaW4sXG4gICAgICAgIHg6IHR4LFxuICAgICAgICB5OiB0eSxcbiAgICAgICAgYW5nbGU6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDMyMCxcbiAgICAgICAgYWxwaGE6IHsgZnJvbTogMSwgdG86IDAgfSxcbiAgICAgICAgc2NhbGU6IHsgZnJvbTogMC4wOTUsIHRvOiAwLjA0IH0sXG4gICAgICAgIGR1cmF0aW9uOiA1ODAgKyBNYXRoLnJhbmRvbSgpICogMjQwLFxuICAgICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGNvaW4uZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgbXNnOiBzdHJpbmcsIGNvbG9yOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgbXNnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3IsXG4gICAgICAgIHN0cm9rZTogJyMwYTEyMjYnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjYpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHkgLSA0MixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDExNTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blNwbGFzaFJpbmcoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKHgsIHksIDEwLCAweDkwY2RmNCwgMC4zNSkuc2V0U3Ryb2tlU3R5bGUoMywgMHhlYmY4ZmYsIDAuOSkuc2V0RGVwdGgoMjIpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiByaW5nLFxuICAgICAgcmFkaXVzOiA1NixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gcmluZy5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRXhwbG9zaW9uKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYnVyc3QgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgMTIsIGNvbG9yLCAwLjg1KS5zZXRTdHJva2VTdHlsZSgzLCAweGZmZTA4MiwgMSkuc2V0RGVwdGgoMjMpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBidXJzdCxcbiAgICAgIHJhZGl1czogNDQsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAzNjAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBidXJzdC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduR3JlZWtGaXJlSmV0KHgxOiBudW1iZXIsIHkxOiBudW1iZXIsIHgyOiBudW1iZXIsIHkyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBsaW5lID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMyk7XG4gICAgbGluZS5saW5lU3R5bGUoNywgMHhmZjZiMDAsIDAuOSk7XG4gICAgbGluZS5iZWdpblBhdGgoKTtcbiAgICBsaW5lLm1vdmVUbyh4MSwgeTEpO1xuICAgIGxpbmUubGluZVRvKHgyLCB5Mik7XG4gICAgbGluZS5zdHJva2VQYXRoKCk7XG4gICAgbGluZS5saW5lU3R5bGUoMywgMHhmZmUwNjYsIDEpO1xuICAgIGxpbmUuYmVnaW5QYXRoKCk7XG4gICAgbGluZS5tb3ZlVG8oeDEsIHkxKTtcbiAgICBsaW5lLmxpbmVUbyh4MiwgeTIpO1xuICAgIGxpbmUuc3Ryb2tlUGF0aCgpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGxpbmUsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAzMDAsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBsaW5lLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgICB0aGlzLnNwYXduRXhwbG9zaW9uKHgyLCB5MiwgMHhmZjU1MDApO1xuICB9XG5cbiAgcHJpdmF0ZSBwb2xsR2FtZXBhZCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHM/LigpO1xuICAgIGNvbnN0IGdwID0gcGFkcz8uWzBdO1xuICAgIGlmICghZ3ApIHJldHVybjtcbiAgICBjb25zdCBwcmVzc2VkID0gKGlkeDogbnVtYmVyKTogYm9vbGVhbiA9PiB7XG4gICAgICBjb25zdCBub3cgPSBCb29sZWFuKGdwLmJ1dHRvbnNbaWR4XT8ucHJlc3NlZCk7XG4gICAgICBjb25zdCBwcmV2ID0gdGhpcy5sYXN0R2FtZXBhZEJ1dHRvbnNbaWR4XSA/PyBmYWxzZTtcbiAgICAgIHRoaXMubGFzdEdhbWVwYWRCdXR0b25zW2lkeF0gPSBub3c7XG4gICAgICByZXR1cm4gbm93ICYmICFwcmV2O1xuICAgIH07XG4gICAgaWYgKHByZXNzZWQoMCkpIHRoaXMudG9nZ2xlQ2hhaW4oKTsgLy8gQVxuICAgIGlmIChwcmVzc2VkKDIpKSB0aGlzLnRyaWdnZXJEZWNyZWUoJ2Ryb21vbicpOyAvLyBYXG4gICAgaWYgKHByZXNzZWQoMykpIHRoaXMudHJpZ2dlckRlY3JlZSgnZ3JhbmFyeScpOyAvLyBZXG4gICAgaWYgKHByZXNzZWQoMSkpIHRoaXMudHJpZ2dlckRlY3JlZSgnY2lzdGVybicpOyAvLyBCXG4gIH1cblxuICBwcml2YXRlIGZpbmlzaEdhbWUocmVzdWx0OiAndmljdG9yeScgfCAnZ2FtZW92ZXInKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSByZXN1bHQ7XG4gICAgaWYgKHRoaXMuc2NvcmUgPiB0aGlzLmJlc3RTY29yZSkge1xuICAgICAgdGhpcy5iZXN0U2NvcmUgPSBNYXRoLnJvdW5kKHRoaXMuc2NvcmUpO1xuICAgICAgdGhpcy5ob29rcz8ub25TY29yZU1pbGVzdG9uZSh0aGlzLmJlc3RTY29yZSk7XG4gICAgfVxuICAgIHRoaXMuaG9va3M/LmF1ZGlvLnBsYXlTZngocmVzdWx0ID09PSAndmljdG9yeScgPyAnZGVjcmVlJyA6ICdib3ljb3R0JywgeyB2b2x1bWU6IDAuOSB9KTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjbGVhckFsbEVudGl0aWVzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLm1lcmNoYW50cykge1xuICAgICAgbS5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgbS5iYWRnZS5kZXN0cm95KCk7XG4gICAgfVxuICAgIHRoaXMubWVyY2hhbnRzID0gW107XG5cbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5yYWlkZXJzKSB7XG4gICAgICByLnNwcml0ZS5kZXN0cm95KCk7XG4gICAgICByLmhwQmFyQmcuZGVzdHJveSgpO1xuICAgICAgci5ocEJhckZpbGwuZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLnJhaWRlcnMgPSBbXTtcblxuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLmRyb21vbnMpIHtcbiAgICAgIGQuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy5kcm9tb25zID0gW107XG5cbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5ib3VsZGVycykge1xuICAgICAgYi5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgYi5zaGFkb3cuZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLmJvdWxkZXJzID0gW107XG4gIH1cblxuICBnZXRTdGF0ZVNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBkYXlDZmcgPSBEQVlfQ09ORklHU1tNYXRoLm1pbih0aGlzLmRheSAtIDEsIERBWV9DT05GSUdTLmxlbmd0aCAtIDEpXTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlOiBNYXRoLnJvdW5kKHRoaXMuc2NvcmUpLFxuICAgICAgYmVzdFNjb3JlOiBNYXRoLnJvdW5kKHRoaXMuYmVzdFNjb3JlKSxcbiAgICAgIGdvbGQ6IE1hdGguZmxvb3IodGhpcy5nb2xkKSxcbiAgICAgIHdhbGxzOiBNYXRoLnJvdW5kKHRoaXMud2FsbHMpLFxuICAgICAgbW9yYWxlOiBNYXRoLnJvdW5kKHRoaXMubW9yYWxlKSxcbiAgICAgIGZydXN0cmF0aW9uOiBNYXRoLnJvdW5kKHRoaXMuZnJ1c3RyYXRpb24pLFxuICAgICAgZGF5OiB0aGlzLmRheSxcbiAgICAgIG1heERheXM6IE1BWF9EQVlTLFxuICAgICAgZGF5UHJvZ3Jlc3M6IE1hdGgubWluKDEsIHRoaXMuZGF5RWxhcHNlZCAvIGRheUNmZy5kdXJhdGlvblNlYyksXG4gICAgICB0YXJpZmY6IHRoaXMudGFyaWZmLFxuICAgICAgY2hhaW5SYWlzZWQ6IHRoaXMuY2hhaW5SYWlzZWQsXG4gICAgICBib3ljb3R0VGltZXI6IHRoaXMuYm95Y290dFRpbWVyLFxuICAgICAgcmFpZEFjdGl2ZTogdGhpcy5yYWlkQWN0aXZlLFxuICAgICAgcmFpZGVyc1JlbWFpbmluZzogdGhpcy5yYWlkZXJzLmxlbmd0aCArIHRoaXMucmFpZGVyc1RvU3Bhd24sXG4gICAgICByYWlkZXJzU3VuazogdGhpcy5yYWlkZXJzU3VuayxcbiAgICAgIHNoaXBzQ29sbGVjdGVkOiB0aGlzLnNoaXBzQ29sbGVjdGVkLFxuICAgICAgZ3JhbmFyeUxldmVsOiB0aGlzLmdyYW5hcnlMZXZlbCxcbiAgICAgIGNpc3Rlcm5MZXZlbDogdGhpcy5jaXN0ZXJuTGV2ZWwsXG4gICAgICBjb2RlTGV2ZWw6IHRoaXMuY29kZUxldmVsLFxuICAgICAgYWN0aXZlRHJvbW9uczogdGhpcy5kcm9tb25zLmxlbmd0aCxcbiAgICAgIGJhbm5lZEd1aWxkOiB0aGlzLmJhbm5lZEd1aWxkLFxuICAgICAgYmFuVGltZXI6IHRoaXMuYmFuVGltZXIsXG4gICAgICBsaXZlczogTWF0aC5tYXgoMCwgTWF0aC5jZWlsKHRoaXMud2FsbHMgLyAzNCkpLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IFBSRUZFQ1RfUE9TLngsXG4gICAgICAgIHk6IFBSRUZFQ1RfUE9TLnksXG4gICAgICAgIGNoYWluUmFpc2VkOiB0aGlzLmNoYWluUmFpc2VkLFxuICAgICAgICB0YXJpZmY6IHRoaXMudGFyaWZmLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0U3RhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5ob29rcz8ub25TdGF0ZUNoYW5nZSh0aGlzLmdldFN0YXRlU25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBEZWNyZWVJZCwgVGFyaWZmTGV2ZWwsIFZlYzIgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFdPUkxEX1dJRFRIID0gMTI4MDtcbmV4cG9ydCBjb25zdCBXT1JMRF9IRUlHSFQgPSA3MjA7XG5cbi8vIFNlYSBUb3dlciBiYXR0bGVtZW50IHdoZXJlIHRoZSBCeXphbnRpbmUgUHJlZmVjdCBzdGFuZHMgJiBjYXRhcHVsdCBsYXVuY2hlc1xuZXhwb3J0IGNvbnN0IFNFQV9UT1dFUl9QT1M6IFZlYzIgPSB7IHg6IDI2NiwgeTogNTUyIH07XG5leHBvcnQgY29uc3QgUFJFRkVDVF9QT1M6IFZlYzIgPSB7IHg6IDI2NiwgeTogNTMwIH07XG5cbi8vIEdpYW50IElyb24gSGFyYm9yIENoYWluIGFuY2hvcmVkIGFjcm9zcyB0aGUgQm9zcGhvcnVzIC8gR29sZGVuIEhvcm4gY2hva2Vwb2ludFxuZXhwb3J0IGNvbnN0IENIQUlOX1NUQVJUOiBWZWMyID0geyB4OiA3MTgsIHk6IDM0NCB9O1xuZXhwb3J0IGNvbnN0IENIQUlOX0VORDogVmVjMiA9IHsgeDogOTc2LCB5OiAyMjQgfTtcblxuLy8gVHJhZGUgUm91dGUgc3BsaW5lcyBhY3Jvc3MgdGhlIEJvc3Bob3J1cyBTdHJhaXQgKG1hdGNoaW5nIGJvc3Bob3J1c19tYXAucG5nIHdhdGVyKVxuLy8gUm91dGUgMDogQmxhY2sgU2VhIC0+IFNvdXRoLUVhc3QgQm9zcGhvcnVzIChCbGFjayBTZWEgR3JhaW4gU2hpcHMpXG5leHBvcnQgY29uc3QgUk9VVEVfQkxBQ0tTRUE6IFZlYzJbXSA9IFtcbiAgeyB4OiA0OTUsIHk6IDEyIH0sXG4gIHsgeDogNjUwLCB5OiAxNDUgfSxcbiAgeyB4OiA4NDgsIHk6IDI3NCB9LCAvLyBDaGFpbiAvIFRvbGwgTGluZVxuICB7IHg6IDk4NSwgeTogNDI1IH0sXG4gIHsgeDogMTI5NSwgeTogNTY1IH0sXG5dO1xuXG4vLyBSb3V0ZSAxOiBWZW5ldGlhbiBNZWRpdGVycmFuZWFuIC0+IE5vcnRoIEJvc3Bob3J1cyAoVmVuZXRpYW4gU2lsayBDb2dzKVxuZXhwb3J0IGNvbnN0IFJPVVRFX1ZFTkVUSUFOOiBWZWMyW10gPSBbXG4gIHsgeDogMTI5NSwgeTogNjE1IH0sXG4gIHsgeDogOTUwLCB5OiA0NjUgfSxcbiAgeyB4OiA4NzAsIHk6IDI2NCB9LCAvLyBDaGFpbiAvIFRvbGwgTGluZVxuICB7IHg6IDY5MCwgeTogMTYyIH0sXG4gIHsgeDogNTM1LCB5OiAxMiB9LFxuXTtcblxuLy8gUm91dGUgMjogR29sZGVuIEhvcm4gTG9jYWwgSGFyYm9yIChhcHByb2FjaGVzIGZyb20gc3RyYWl0IGludG8gR29sZGVuIEhvcm4pXG5leHBvcnQgY29uc3QgUk9VVEVfR09MREVOX0hPUk46IFZlYzJbXSA9IFtcbiAgeyB4OiAxMjk1LCB5OiA0ODUgfSxcbiAgeyB4OiAxMDE1LCB5OiAzODAgfSxcbiAgeyB4OiA4MzYsIHk6IDI3OCB9LCAvLyBDaGFpbiAvIFRvbGwgTGluZVxuICB7IHg6IDY0NSwgeTogMjEwIH0sXG4gIHsgeDogMzUwLCB5OiAyMzUgfSxcbl07XG5cbi8vIFJhaWRlciBhdHRhY2sgcGF0aHMgdGFyZ2V0aW5nIFRoZW9kb3NpYW4gU2VhIFdhbGxzXG5leHBvcnQgY29uc3QgUkFJREVSX1BBVEhTOiBWZWMyW11bXSA9IFtcbiAgW1xuICAgIHsgeDogMTMwMCwgeTogNTIwIH0sXG4gICAgeyB4OiAxMDQwLCB5OiA0NjAgfSxcbiAgICB7IHg6IDg0NSwgeTogNDI1IH0sIC8vIFRhcmdldHMgRWFzdGVybiBTZWEgV2FsbFxuICBdLFxuICBbXG4gICAgeyB4OiAxMjYwLCB5OiA2NjAgfSxcbiAgICB7IHg6IDk2MCwgeTogNTYwIH0sXG4gICAgeyB4OiA3NDUsIHk6IDUyNSB9LCAvLyBUYXJnZXRzIFNvdXRoLUVhc3QgU2VhIFdhbGxcbiAgXSxcbiAgW1xuICAgIHsgeDogNTE1LCB5OiAxMCB9LFxuICAgIHsgeDogNjkwLCB5OiAxNjUgfSxcbiAgICB7IHg6IDg1NSwgeTogMjY4IH0sIC8vIE11c3QgY3Jvc3MgSGFyYm9yIENoYWluIVxuICAgIHsgeDogODI1LCB5OiAzOTUgfSwgLy8gVGFyZ2V0cyBOb3J0aC1FYXN0IFNlYSBXYWxsXG4gIF0sXG4gIFtcbiAgICB7IHg6IDExMjAsIHk6IDcxMCB9LFxuICAgIHsgeDogODMwLCB5OiA2MzAgfSxcbiAgICB7IHg6IDYxMCwgeTogNTk1IH0sIC8vIFRhcmdldHMgU291dGhlcm4gU2VhIFdhbGxcbiAgXSxcbl07XG5cbmV4cG9ydCBjb25zdCBEUk9NT05fU1BBV046IFZlYzIgPSB7IHg6IDc0NSwgeTogMjQ1IH07XG5leHBvcnQgY29uc3QgRFJPTU9OX1BBVFJPTF9DRU5URVI6IFZlYzIgPSB7IHg6IDg5MCwgeTogNDEwIH07XG5cbmV4cG9ydCBpbnRlcmZhY2UgVGFyaWZmQ29uZmlnIHtcbiAgbGFiZWw6IHN0cmluZztcbiAgcmF0ZVBjdDogbnVtYmVyO1xuICBiYXNlR29sZDogbnVtYmVyO1xuICByZWZ1c2FsQ2hhbmNlOiBudW1iZXI7XG4gIGZydXN0cmF0aW9uRGVsdGE6IG51bWJlcjsgLy8gcGVyIHNoaXBcbiAgbW9yYWxlRGVsdGE6IG51bWJlcjtcbn1cblxuZXhwb3J0IGNvbnN0IFRBUklGRl9DT05GSUdTOiBSZWNvcmQ8VGFyaWZmTGV2ZWwsIFRhcmlmZkNvbmZpZz4gPSB7XG4gIGxvdzoge1xuICAgIGxhYmVsOiAnNSUgTG93JyxcbiAgICByYXRlUGN0OiA1LFxuICAgIGJhc2VHb2xkOiAxNCxcbiAgICByZWZ1c2FsQ2hhbmNlOiAwLjAsXG4gICAgZnJ1c3RyYXRpb25EZWx0YTogLTEwLFxuICAgIG1vcmFsZURlbHRhOiAyLFxuICB9LFxuICBiYWxhbmNlZDoge1xuICAgIGxhYmVsOiAnMTUlIEZhaXInLFxuICAgIHJhdGVQY3Q6IDE1LFxuICAgIGJhc2VHb2xkOiAyNixcbiAgICByZWZ1c2FsQ2hhbmNlOiAwLjE0LFxuICAgIGZydXN0cmF0aW9uRGVsdGE6IDMsXG4gICAgbW9yYWxlRGVsdGE6IDAuNSxcbiAgfSxcbiAgaGlnaDoge1xuICAgIGxhYmVsOiAnMzAlIEhpZ2gnLFxuICAgIHJhdGVQY3Q6IDMwLFxuICAgIGJhc2VHb2xkOiA0NixcbiAgICByZWZ1c2FsQ2hhbmNlOiAwLjQyLFxuICAgIGZydXN0cmF0aW9uRGVsdGE6IDE3LFxuICAgIG1vcmFsZURlbHRhOiAtMi41LFxuICB9LFxufTtcblxuZXhwb3J0IGludGVyZmFjZSBEZWNyZWVDb25maWcge1xuICBpZDogRGVjcmVlSWQ7XG4gIG5hbWU6IHN0cmluZztcbiAgYmFzZUNvc3Q6IG51bWJlcjtcbiAgbWF4TGV2ZWw6IG51bWJlcjtcbiAgZWZmZWN0VGV4dDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgREVDUkVFX0NPTkZJR1M6IFJlY29yZDxEZWNyZWVJZCwgRGVjcmVlQ29uZmlnPiA9IHtcbiAgZ3JhbmFyeToge1xuICAgIGlkOiAnZ3JhbmFyeScsXG4gICAgbmFtZTogJ0dyYW5hcnknLFxuICAgIGJhc2VDb3N0OiA0MCxcbiAgICBtYXhMZXZlbDogMyxcbiAgICBlZmZlY3RUZXh0OiAnKzIyJSBNb3JhbGUnLFxuICB9LFxuICBjaXN0ZXJuOiB7XG4gICAgaWQ6ICdjaXN0ZXJuJyxcbiAgICBuYW1lOiAnQ2lzdGVybicsXG4gICAgYmFzZUNvc3Q6IDUwLFxuICAgIG1heExldmVsOiAzLFxuICAgIGVmZmVjdFRleHQ6ICcrMjUlIFdhbGxzJyxcbiAgfSxcbiAgY29kZToge1xuICAgIGlkOiAnY29kZScsXG4gICAgbmFtZTogJ0p1c3RpbmlhbiBDb2RlJyxcbiAgICBiYXNlQ29zdDogNjAsXG4gICAgbWF4TGV2ZWw6IDMsXG4gICAgZWZmZWN0VGV4dDogJy1VbnJlc3QgK0dvbGQnLFxuICB9LFxuICBkcm9tb246IHtcbiAgICBpZDogJ2Ryb21vbicsXG4gICAgbmFtZTogJ0Ryb21vbicsXG4gICAgYmFzZUNvc3Q6IDQ1LFxuICAgIG1heExldmVsOiA5OSxcbiAgICBlZmZlY3RUZXh0OiAnV2Fyc2hpcCcsXG4gIH0sXG59O1xuXG5leHBvcnQgY29uc3QgSlVTVElOSUFOX1JFRk9STV9OQU1FUyA9IFtcbiAgJ1N0YW5kYXJkaXplZCBXZWlnaHRzICYgTWVhc3VyZXMnLFxuICAnSW1wZXJpYWwgTWFyaXRpbWUgRmFpciBDb3VydCcsXG4gICdDb3JwdXMgSnVyaXMgQ2l2aWxpcyBDaGFydGVyJyxcbl07XG5cbmV4cG9ydCBpbnRlcmZhY2UgRGF5Q29uZmlnIHtcbiAgZGF5OiBudW1iZXI7XG4gIGR1cmF0aW9uU2VjOiBudW1iZXI7XG4gIG1lcmNoYW50SW50ZXJ2YWxTZWM6IG51bWJlcjtcbiAgcmFpZEF0U2VjOiBudW1iZXI7XG4gIHJhaWRlckNvdW50OiBudW1iZXI7XG4gIHJhaWRlckhwOiBudW1iZXI7XG4gIHJhaWRlclNwZWVkOiBudW1iZXI7XG4gIHRpdGxlOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBEQVlfQ09ORklHUzogRGF5Q29uZmlnW10gPSBbXG4gIHtcbiAgICBkYXk6IDEsXG4gICAgZHVyYXRpb25TZWM6IDQyLFxuICAgIG1lcmNoYW50SW50ZXJ2YWxTZWM6IDQuNCxcbiAgICByYWlkQXRTZWM6IDIyLFxuICAgIHJhaWRlckNvdW50OiAyLFxuICAgIHJhaWRlckhwOiA2MCxcbiAgICByYWlkZXJTcGVlZDogNDIsXG4gICAgdGl0bGU6ICdTcHJpbmcgVHJhZGUgV2luZHMnLFxuICB9LFxuICB7XG4gICAgZGF5OiAyLFxuICAgIGR1cmF0aW9uU2VjOiA0NixcbiAgICBtZXJjaGFudEludGVydmFsU2VjOiAzLjksXG4gICAgcmFpZEF0U2VjOiAyMSxcbiAgICByYWlkZXJDb3VudDogMyxcbiAgICByYWlkZXJIcDogNzUsXG4gICAgcmFpZGVyU3BlZWQ6IDQ2LFxuICAgIHRpdGxlOiAnVmVuZXRpYW4gU2lsayBDb252b3knLFxuICB9LFxuICB7XG4gICAgZGF5OiAzLFxuICAgIGR1cmF0aW9uU2VjOiA0OCxcbiAgICBtZXJjaGFudEludGVydmFsU2VjOiAzLjUsXG4gICAgcmFpZEF0U2VjOiAyMCxcbiAgICByYWlkZXJDb3VudDogNCxcbiAgICByYWlkZXJIcDogOTAsXG4gICAgcmFpZGVyU3BlZWQ6IDUwLFxuICAgIHRpdGxlOiAnQmxhY2sgU2VhIEdyYWluIFJ1c2gnLFxuICB9LFxuICB7XG4gICAgZGF5OiA0LFxuICAgIGR1cmF0aW9uU2VjOiA1MCxcbiAgICBtZXJjaGFudEludGVydmFsU2VjOiAzLjIsXG4gICAgcmFpZEF0U2VjOiAxOCxcbiAgICByYWlkZXJDb3VudDogNSxcbiAgICByYWlkZXJIcDogMTA1LFxuICAgIHJhaWRlclNwZWVkOiA1NCxcbiAgICB0aXRsZTogJ0NvcnNhaXIgQmxvY2thZGUnLFxuICB9LFxuICB7XG4gICAgZGF5OiA1LFxuICAgIGR1cmF0aW9uU2VjOiA1NCxcbiAgICBtZXJjaGFudEludGVydmFsU2VjOiAzLjAsXG4gICAgcmFpZEF0U2VjOiAxNixcbiAgICByYWlkZXJDb3VudDogNixcbiAgICByYWlkZXJIcDogMTIwLFxuICAgIHJhaWRlclNwZWVkOiA1NixcbiAgICB0aXRsZTogJ0dyYW5kIEFybWFkYSBTaWVnZScsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgTUFYX0RBWVMgPSBEQVlfQ09ORklHUy5sZW5ndGg7XG5leHBvcnQgY29uc3QgQ0FUQVBVTFRfQ09PTERPV05fU0VDID0gMC42NTtcbmV4cG9ydCBjb25zdCBCT1VMREVSX0ZMSUdIVF9TRUMgPSAwLjYyO1xuZXhwb3J0IGNvbnN0IEJPVUxERVJfREFNQUdFID0gNTU7XG5leHBvcnQgY29uc3QgQk9VTERFUl9TUExBU0hfUkFESVVTID0gODI7XG5leHBvcnQgY29uc3QgTUFYX0FDVElWRV9EUk9NT05TID0gMztcbiIsICJpbXBvcnQgeyBERUNSRUVfQ09ORklHUywgTUFYX0FDVElWRV9EUk9NT05TIH0gZnJvbSAnLi9jb25zdGFudHMnO1xuaW1wb3J0IHsgRGVjcmVlSWQsIEdhbWVTdGF0ZVNuYXBzaG90LCBTaGlwU3VtbWFyeSwgVGFyaWZmTGV2ZWwgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUNhbGxiYWNrcyB7XG4gIG9uU3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgb25TZXRUYXJpZmY6IChsZXZlbDogVGFyaWZmTGV2ZWwpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlQ2hhaW46ICgpID0+IHZvaWQ7XG4gIG9uRGVjcmVlOiAoaWQ6IERlY3JlZUlkKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IGJvb2xlYW47XG4gIG9uSW5zcGVjdFNoaXA6IChzaGlwSWQ6IG51bWJlcikgPT4gdm9pZDtcbiAgb25CYW5TaGlwR3VpbGQ6IChzaGlwSWQ6IG51bWJlcikgPT4gdm9pZDtcbiAgb25DbG9zZVBvcG92ZXI6ICgpID0+IHZvaWQ7XG4gIG9uR3VpZGVPcGVuQ2hhbmdlOiAob3BlbjogYm9vbGVhbikgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIFVJQ29udHJvbGxlciB7XG4gIHByaXZhdGUgcmVhZG9ubHkgY2FsbGJhY2tzOiBVSUNhbGxiYWNrcztcblxuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZEJvdHRvbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm90dG9tJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZEdvbGQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWdvbGQnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkV2FsbHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXdhbGxzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZE1vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbW9yYWxlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zY29yZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWREYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRheScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBodWRSYWlkVGltZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJhaWQtdGltZXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgYmFyV2FsbHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXdhbGxzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGJhck1vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItbW9yYWxlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGJhckZydXN0cmF0aW9uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1mcnVzdHJhdGlvbicpITtcblxuICBwcml2YXRlIHJlYWRvbmx5IGV2ZW50QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJhbm5lcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5DaGFpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2hhaW4nKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBjaGFpbkxhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYWluLWxhYmVsJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGNoYWluU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NoYWluLXN1YicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuR3VpZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWd1aWRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBidG5HcmFuYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1ncmFuYXJ5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuQ2lzdGVybiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2lzdGVybicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bkNvZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNvZGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5Ecm9tb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRyb21vbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IG1ldGFHcmFuYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21ldGEtZ3JhbmFyeScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBtZXRhQ2lzdGVybiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZXRhLWNpc3Rlcm4nKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWV0YUNvZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWV0YS1jb2RlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IG1ldGFEcm9tb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWV0YS1kcm9tb24nKSE7XG5cbiAgcHJpdmF0ZSByZWFkb25seSB0YXJpZmZCdG5zID0gQXJyYXkuZnJvbShcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRhcmlmZi1idG4nKVxuICApO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgcG9wb3ZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaGlwLXBvcG92ZXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgcG9wVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9wLXRpdGxlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHBvcERlc2MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9wLWRlc2MnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgcG9wSW5zcGVjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb3AtaW5zcGVjdCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IHBvcEJhbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb3AtYmFuJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgcG9wQ2xvc2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9wLWNsb3NlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBtb2RhbFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21vZGFsLXRpdGxlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IG1vZGFsR3VpZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtZ3VpZGUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbW9kYWxFbmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbW9kYWwtZW5kJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0blRpdGxlR3VpZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRpdGxlLWd1aWRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuQ2xvc2VHdWlkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZ3VpZGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBlbmRLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWtpY2tlcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZW5kRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVzYycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbmRTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc2NvcmUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZW5kQmVzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtYmVzdCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbmRSYWlkZXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1yYWlkZXJzJykhO1xuXG4gIHByaXZhdGUgYWN0aXZlUG9wb3ZlclNoaXBJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYmFubmVyVGltZW91dDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaXNDb2Fyc2VQb2ludGVyID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBVSUNhbGxiYWNrcykge1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICAgIHRoaXMuaXNDb2Fyc2VQb2ludGVyID0gd2luZG93Lm1hdGNoTWVkaWE/LignKHBvaW50ZXI6IGNvYXJzZSknKT8ubWF0Y2hlcyA/PyBmYWxzZTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5tb2RhbFRpdGxlLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFydCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5tb2RhbEVuZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uUmVzdGFydCgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5UaXRsZUd1aWRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5vcGVuR3VpZGUoKSk7XG4gICAgdGhpcy5idG5HdWlkZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMub3Blbkd1aWRlKCkpO1xuICAgIHRoaXMuYnRuQ2xvc2VHdWlkZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VHdWlkZSgpKTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnVwZGF0ZU11dGVMYWJlbChtdXRlZCk7XG4gICAgfSk7XG5cbiAgICBmb3IgKGNvbnN0IGJ0biBvZiB0aGlzLnRhcmlmZkJ0bnMpIHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbGV2ZWwgPSBidG4uZGF0YXNldC50YXJpZmYgYXMgVGFyaWZmTGV2ZWwgfCB1bmRlZmluZWQ7XG4gICAgICAgIGlmIChsZXZlbCkgdGhpcy5jYWxsYmFja3Mub25TZXRUYXJpZmYobGV2ZWwpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5idG5DaGFpbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlQ2hhaW4oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuR3JhbmFyeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uRGVjcmVlKCdncmFuYXJ5JykpO1xuICAgIHRoaXMuYnRuQ2lzdGVybi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uRGVjcmVlKCdjaXN0ZXJuJykpO1xuICAgIHRoaXMuYnRuQ29kZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uRGVjcmVlKCdjb2RlJykpO1xuICAgIHRoaXMuYnRuRHJvbW9uLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25EZWNyZWUoJ2Ryb21vbicpKTtcblxuICAgIHRoaXMucG9wSW5zcGVjdC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmFjdGl2ZVBvcG92ZXJTaGlwSWQgIT09IG51bGwpIHtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25JbnNwZWN0U2hpcCh0aGlzLmFjdGl2ZVBvcG92ZXJTaGlwSWQpO1xuICAgICAgICB0aGlzLmhpZGVTaGlwUG9wb3ZlcigpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5wb3BCYW4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5hY3RpdmVQb3BvdmVyU2hpcElkICE9PSBudWxsKSB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQmFuU2hpcEd1aWxkKHRoaXMuYWN0aXZlUG9wb3ZlclNoaXBJZCk7XG4gICAgICAgIHRoaXMuaGlkZVNoaXBQb3BvdmVyKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnBvcENsb3NlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5oaWRlU2hpcFBvcG92ZXIoKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQ2xvc2VQb3BvdmVyKCk7XG4gICAgfSk7XG4gIH1cblxuICBzZXRSZWFkeShyZWFkeTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSAhcmVhZHk7XG4gIH1cblxuICBvcGVuR3VpZGUoKTogdm9pZCB7XG4gICAgdGhpcy5tb2RhbEd1aWRlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuY2FsbGJhY2tzLm9uR3VpZGVPcGVuQ2hhbmdlKHRydWUpO1xuICB9XG5cbiAgY2xvc2VHdWlkZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsR3VpZGUuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5jYWxsYmFja3Mub25HdWlkZU9wZW5DaGFuZ2UoZmFsc2UpO1xuICB9XG5cbiAgdXBkYXRlTXV0ZUxhYmVsKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTVVURScgOiAnU0ZYJztcbiAgfVxuXG4gIHNob3dCYW5uZXIodGV4dDogc3RyaW5nLCB2YXJpYW50OiAnZGVmYXVsdCcgfCAncmFpZCcgfCAnZ29sZCcgPSAnZGVmYXVsdCcsIGR1cmF0aW9uTXMgPSAzMDAwKTogdm9pZCB7XG4gICAgdGhpcy5ldmVudEJhbm5lci50ZXh0Q29udGVudCA9IHRleHQ7XG4gICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCdyYWlkJywgJ2dvbGQnKTtcbiAgICBpZiAodmFyaWFudCA9PT0gJ3JhaWQnKSB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3JhaWQnKTtcbiAgICBpZiAodmFyaWFudCA9PT0gJ2dvbGQnKSB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ2dvbGQnKTtcbiAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcblxuICAgIGlmICh0aGlzLmJhbm5lclRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5iYW5uZXJUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy5iYW5uZXJUaW1lb3V0ID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmJhbm5lclRpbWVvdXQgPSBudWxsO1xuICAgIH0sIGR1cmF0aW9uTXMpO1xuICB9XG5cbiAgc2hvd1NoaXBQb3BvdmVyKHNoaXA6IFNoaXBTdW1tYXJ5KTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVQb3BvdmVyU2hpcElkID0gc2hpcC5pZDtcbiAgICB0aGlzLnBvcFRpdGxlLnRleHRDb250ZW50ID0gYCR7c2hpcC5uYW1lfSAoJHtzaGlwLmlzVHJhcHBlZCA/ICdUcmFwcGVkJyA6ICdTbXVnZ2xlcid9KWA7XG4gICAgdGhpcy5wb3BEZXNjLnRleHRDb250ZW50ID0gc2hpcC5pc1RyYXBwZWRcbiAgICAgID8gJ0hhbHRlZCBhdCB0aGUgSXJvbiBIYXJib3IgQ2hhaW4hIFNlaXplIHRhcmlmZnMgb3IgYmFuIHRoZWlyIGd1aWxkLidcbiAgICAgIDogJ1JlZnVzZWQgdG8gcGF5IEJvc3Bob3J1cyB0YXJpZmZzISBSYWlzZSB0aGUgQ2hhaW4gb3IgYWN0IGZhc3QuJztcblxuICAgIGNvbnN0IGNsYW1wZWRYID0gTWF0aC5tYXgoMTMwLCBNYXRoLm1pbih3aW5kb3cuaW5uZXJXaWR0aCAtIDEzMCwgc2hpcC5zY3JlZW5YKSk7XG4gICAgY29uc3QgY2xhbXBlZFkgPSBNYXRoLm1heCgxMzUsIE1hdGgubWluKHdpbmRvdy5pbm5lckhlaWdodCAtIDEyNSwgc2hpcC5zY3JlZW5ZKSk7XG4gICAgdGhpcy5wb3BvdmVyLnN0eWxlLmxlZnQgPSBgJHtjbGFtcGVkWH1weGA7XG4gICAgdGhpcy5wb3BvdmVyLnN0eWxlLnRvcCA9IGAke2NsYW1wZWRZfXB4YDtcbiAgICB0aGlzLnBvcG92ZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBoaWRlU2hpcFBvcG92ZXIoKTogdm9pZCB7XG4gICAgdGhpcy5hY3RpdmVQb3BvdmVyU2hpcElkID0gbnVsbDtcbiAgICB0aGlzLnBvcG92ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gIH1cblxuICBnZXRBY3RpdmVQb3BvdmVyU2hpcElkKCk6IG51bWJlciB8IG51bGwge1xuICAgIHJldHVybiB0aGlzLmFjdGl2ZVBvcG92ZXJTaGlwSWQ7XG4gIH1cblxuICByZW5kZXJTdGF0ZShzOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHMuc2NyZWVuID09PSAncGxheWluZyc7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5tb2RhbFRpdGxlLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHMuc2NyZWVuICE9PSAndGl0bGUnKTtcblxuICAgIGlmIChzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHMuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmhpZGVTaGlwUG9wb3ZlcigpO1xuICAgICAgdGhpcy5tb2RhbEVuZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGlmIChzLnNjcmVlbiA9PT0gJ3ZpY3RvcnknKSB7XG4gICAgICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gJ0ltcGVyaWFsIFRyaXVtcGggXHUyMDIyIERheSA1IENvbXBsZXRlJztcbiAgICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdDb25zdGFudGlub3BsZSBFbmR1cmVzISc7XG4gICAgICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ1lvdXIgYmFsYW5jZWQgdGFyaWZmcywgSnVzdGluaWFuIHJlZm9ybXMsIGFuZCBpcm9uIGhhcmJvciBjaGFpbiBzYWZlZ3VhcmRlZCB0aGUgY3Jvc3Nyb2FkcyBvZiBFdXJvcGUgYW5kIEFzaWEuJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW5kS2lja2VyLnRleHRDb250ZW50ID0gYEhhcmJvciBDcmlzaXMgXHUyMDIyIERheSAke3MuZGF5fSBvZiAke3MubWF4RGF5c31gO1xuICAgICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gcy53YWxscyA8PSAwID8gJ1RoZSBTZWEgV2FsbHMgRmVsbCEnIDogJ0hhcmJvciBSZXZvbHQhJztcbiAgICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgICBzLndhbGxzIDw9IDBcbiAgICAgICAgICAgID8gJ1JpdmFsIHdhcnNoaXBzIGJyZWFjaGVkIHRoZSBUaGVvZG9zaWFuIFNlYSBXYWxscy4gRGVwbG95IERyb21vbiB3YXJzaGlwcyBhbmQgbGF1bmNoIGJvdWxkZXJzIGVhcmxpZXIgbmV4dCByZWlnbiEnXG4gICAgICAgICAgICA6ICdDaXR5IG1vcmFsZSBjb2xsYXBzZWQgZnJvbSBodW5nZXIgb3IgdW5yZXN0LiBGdW5kIEdyYW5hcmllcyBhbmQga2VlcCB0YXJpZmZzIGJhbGFuY2VkISc7XG4gICAgICB9XG4gICAgICB0aGlzLmVuZFNjb3JlLnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGgucm91bmQocy5zY29yZSkpO1xuICAgICAgdGhpcy5lbmRCZXN0LnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGgucm91bmQocy5iZXN0U2NvcmUpKTtcbiAgICAgIHRoaXMuZW5kUmFpZGVycy50ZXh0Q29udGVudCA9IFN0cmluZyhzLnJhaWRlcnNTdW5rKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5tb2RhbEVuZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICBpZiAoIWlzUGxheWluZykgcmV0dXJuO1xuXG4gICAgLy8gVG9wIHN0YXRzXG4gICAgdGhpcy5odWRHb2xkLnRleHRDb250ZW50ID0gYCR7TWF0aC5mbG9vcihzLmdvbGQpfWdgO1xuICAgIGNvbnN0IHdhbGxzUGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChzLndhbGxzKSk7XG4gICAgY29uc3QgbW9yYWxlUGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChzLm1vcmFsZSkpO1xuICAgIHRoaXMuaHVkV2FsbHMudGV4dENvbnRlbnQgPSBgJHt3YWxsc1BjdH0lYDtcbiAgICB0aGlzLmh1ZFdhbGxzLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHdhbGxzUGN0IDw9IDM1KTtcbiAgICB0aGlzLmJhcldhbGxzLnN0eWxlLndpZHRoID0gYCR7d2FsbHNQY3R9JWA7XG5cbiAgICB0aGlzLmh1ZE1vcmFsZS50ZXh0Q29udGVudCA9IGAke21vcmFsZVBjdH0lYDtcbiAgICB0aGlzLmh1ZE1vcmFsZS5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBtb3JhbGVQY3QgPD0gMzUpO1xuICAgIHRoaXMuYmFyTW9yYWxlLnN0eWxlLndpZHRoID0gYCR7bW9yYWxlUGN0fSVgO1xuXG4gICAgdGhpcy5odWRTY29yZS50ZXh0Q29udGVudCA9IFN0cmluZyhNYXRoLnJvdW5kKHMuc2NvcmUpKTtcbiAgICB0aGlzLmh1ZERheS50ZXh0Q29udGVudCA9IGBEYXkgJHtzLmRheX0gLyAke3MubWF4RGF5c31gO1xuXG4gICAgaWYgKHMucmFpZEFjdGl2ZSkge1xuICAgICAgdGhpcy5odWRSYWlkVGltZXIudGV4dENvbnRlbnQgPSBgUkFJRCEgJHtzLnJhaWRlcnNSZW1haW5pbmd9IGxlZnRgO1xuICAgICAgdGhpcy5odWRSYWlkVGltZXIuc3R5bGUuY29sb3IgPSAnI2ZmODU4NSc7XG4gICAgfSBlbHNlIGlmIChzLmJveWNvdHRUaW1lciA+IDApIHtcbiAgICAgIHRoaXMuaHVkUmFpZFRpbWVyLnRleHRDb250ZW50ID0gYEJveWNvdHQgJHtNYXRoLmNlaWwocy5ib3ljb3R0VGltZXIpfXNgO1xuICAgICAgdGhpcy5odWRSYWlkVGltZXIuc3R5bGUuY29sb3IgPSAnI2ZiZDM4ZCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZChzLmRheVByb2dyZXNzICogMTAwKSk7XG4gICAgICB0aGlzLmh1ZFJhaWRUaW1lci50ZXh0Q29udGVudCA9IGBTdHJhaXQgQ2FsbSBcdTIwMjIgJHtwY3R9JWA7XG4gICAgICB0aGlzLmh1ZFJhaWRUaW1lci5zdHlsZS5jb2xvciA9ICcjY2JkNWUwJztcbiAgICB9XG5cbiAgICAvLyBUYXJpZmYgaGlnaGxpZ2h0ICYgZnJ1c3RyYXRpb24gYmFyXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy50YXJpZmZCdG5zKSB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYnRuLmRhdGFzZXQudGFyaWZmID09PSBzLnRhcmlmZik7XG4gICAgfVxuICAgIHRoaXMuYmFyRnJ1c3RyYXRpb24uc3R5bGUud2lkdGggPSBgJHtNYXRoLm1pbigxMDAsIE1hdGgubWF4KDAsIE1hdGgucm91bmQocy5mcnVzdHJhdGlvbikpKX0lYDtcblxuICAgIC8vIEhhcmJvciBDaGFpbiBidXR0b25cbiAgICB0aGlzLmJ0bkNoYWluLmNsYXNzTGlzdC50b2dnbGUoJ3JhaXNlZCcsIHMuY2hhaW5SYWlzZWQpO1xuICAgIHRoaXMuY2hhaW5MYWJlbC50ZXh0Q29udGVudCA9IHMuY2hhaW5SYWlzZWQgPyAnTE9XRVIgQ0hBSU4nIDogJ1JBSVNFIENIQUlOJztcbiAgICBjb25zdCBrZXlIaW50ID0gdGhpcy5pc0NvYXJzZVBvaW50ZXIgPyAnJyA6ICcgW1NwYWNlXSc7XG4gICAgdGhpcy5jaGFpblN1Yi50ZXh0Q29udGVudCA9IHMuY2hhaW5SYWlzZWRcbiAgICAgID8gYENoYWluIFJhaXNlZCEke2tleUhpbnR9YFxuICAgICAgOiBgSGFyYm9yIE9wZW4ke2tleUhpbnR9YDtcblxuICAgIC8vIERlY3JlZXMgJiBDb3N0c1xuICAgIGNvbnN0IGdyYW5hcnlDb3N0ID0gREVDUkVFX0NPTkZJR1MuZ3JhbmFyeS5iYXNlQ29zdCArIHMuZ3JhbmFyeUxldmVsICogMTA7XG4gICAgY29uc3QgY2lzdGVybkNvc3QgPSBERUNSRUVfQ09ORklHUy5jaXN0ZXJuLmJhc2VDb3N0ICsgcy5jaXN0ZXJuTGV2ZWwgKiAxMDtcbiAgICBjb25zdCBjb2RlQ29zdCA9IERFQ1JFRV9DT05GSUdTLmNvZGUuYmFzZUNvc3QgKyBzLmNvZGVMZXZlbCAqIDIwO1xuICAgIGNvbnN0IGRyb21vbkNvc3QgPSBERUNSRUVfQ09ORklHUy5kcm9tb24uYmFzZUNvc3Q7XG5cbiAgICB0aGlzLm1ldGFHcmFuYXJ5LnRleHRDb250ZW50ID0gYCR7Z3JhbmFyeUNvc3R9ZyBcdTIwMjIgK01vcmFsZWA7XG4gICAgdGhpcy5idG5HcmFuYXJ5LmRpc2FibGVkID0gcy5nb2xkIDwgZ3JhbmFyeUNvc3Q7XG5cbiAgICB0aGlzLm1ldGFDaXN0ZXJuLnRleHRDb250ZW50ID0gYCR7Y2lzdGVybkNvc3R9ZyBcdTIwMjIgK1dhbGxzYDtcbiAgICB0aGlzLmJ0bkNpc3Rlcm4uZGlzYWJsZWQgPSBzLmdvbGQgPCBjaXN0ZXJuQ29zdDtcblxuICAgIGNvbnN0IGNvZGVNYXhlZCA9IHMuY29kZUxldmVsID49IERFQ1JFRV9DT05GSUdTLmNvZGUubWF4TGV2ZWw7XG4gICAgdGhpcy5tZXRhQ29kZS50ZXh0Q29udGVudCA9IGNvZGVNYXhlZFxuICAgICAgPyAnRW5hY3RlZCAoTWF4KSdcbiAgICAgIDogYCR7Y29kZUNvc3R9ZyBcdTIwMjIgTHYgJHtzLmNvZGVMZXZlbH0vM2A7XG4gICAgdGhpcy5idG5Db2RlLmRpc2FibGVkID0gY29kZU1heGVkIHx8IHMuZ29sZCA8IGNvZGVDb3N0O1xuXG4gICAgY29uc3QgZHJvbW9uTWF4ZWQgPSBzLmFjdGl2ZURyb21vbnMgPj0gTUFYX0FDVElWRV9EUk9NT05TO1xuICAgIHRoaXMubWV0YURyb21vbi50ZXh0Q29udGVudCA9IGRyb21vbk1heGVkXG4gICAgICA/IGBGbGVldCBGdWxsICgke3MuYWN0aXZlRHJvbW9uc30vJHtNQVhfQUNUSVZFX0RST01PTlN9KWBcbiAgICAgIDogYCR7ZHJvbW9uQ29zdH1nIFx1MjAyMiAke3MuYWN0aXZlRHJvbW9uc30vJHtNQVhfQUNUSVZFX0RST01PTlN9YDtcbiAgICB0aGlzLmJ0bkRyb21vbi5kaXNhYmxlZCA9IGRyb21vbk1heGVkIHx8IHMuZ29sZCA8IGRyb21vbkNvc3Q7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDNERuQixNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1YsbUJBQU8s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
