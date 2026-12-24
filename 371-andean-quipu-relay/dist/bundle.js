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

  // ../tmp/pf-build-phaser-shim-vbzMFF/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-vbzMFF/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var BootScene = class extends import_phaser.default.Scene {
    constructor() {
      super({ key: "BootScene" });
    }
    preload() {
      this.load.image("andean_map", "assets/backgrounds/andean_map.png");
      this.load.image("qollqa_coast", "assets/sprites/qollqa_coast.png");
      this.load.image("qollqa_terraces", "assets/sprites/qollqa_terraces.png");
      this.load.image("qollqa_highlands", "assets/sprites/qollqa_highlands.png");
      this.load.image("tambo_station", "assets/sprites/tambo_station.png");
      this.load.image("chasqui_idle", "assets/chasqui_idle.png");
      this.load.spritesheet("resources", "assets/sprites/resources_sheet_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.pack("chasqui_run_pack", "assets/chasqui_run/pack.json");
    }
    create() {
      this.scene.start("GameScene");
    }
  };

  // src/scenes/GameScene.ts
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

  // src/data/worldConfig.ts
  var RESOURCE_INFO = {
    fish: { name: "Dried Fish", frame: 0, color: "#45b8b8" },
    potatoes: { name: "Potatoes & Maize", frame: 1, color: "#e2a738" },
    wool: { name: "Llama Wool & Ch'arki", frame: 2, color: "#8e9ee8" }
  };
  var MAP_NODES = {
    coast: {
      id: "coast",
      name: "Coastal Qollqa",
      shortName: "Coast",
      elevationLabel: "0m \xB7 Pacific Bay",
      isQollqa: true,
      produces: "fish",
      nx: 0.24,
      ny: 0.54,
      spriteKey: "qollqa_coast",
      accentColor: "#2c9b9b"
    },
    terraces: {
      id: "terraces",
      name: "Terrace Qollqa",
      shortName: "Terraces",
      elevationLabel: "2,800m \xB7 Andenes",
      isQollqa: true,
      produces: "potatoes",
      nx: 0.5,
      ny: 0.52,
      spriteKey: "qollqa_terraces",
      accentColor: "#e2a738"
    },
    highlands: {
      id: "highlands",
      name: "Highland Qollqa",
      shortName: "Highlands",
      elevationLabel: "4,200m \xB7 Puna",
      isQollqa: true,
      produces: "wool",
      nx: 0.79,
      ny: 0.55,
      spriteKey: "qollqa_highlands",
      accentColor: "#6b8cd9"
    },
    tambo_north: {
      id: "tambo_north",
      name: "North Tambo Pass",
      shortName: "N. Tambo",
      elevationLabel: "3,600m \xB7 Relay",
      isQollqa: false,
      nx: 0.62,
      ny: 0.23,
      spriteKey: "tambo_station",
      accentColor: "#d48c46"
    },
    tambo_south: {
      id: "tambo_south",
      name: "South Gorge Tambo",
      shortName: "S. Tambo",
      elevationLabel: "2,100m \xB7 Relay",
      isQollqa: false,
      nx: 0.39,
      ny: 0.8,
      spriteKey: "tambo_station",
      accentColor: "#d48c46"
    }
  };
  var ROAD_EDGES = [
    {
      id: "bridge_west",
      from: "coast",
      to: "terraces",
      label: "Canyon Rope Bridge",
      isBridge: true,
      travelSeconds: 3.4,
      ctrlNx: 0.37,
      ctrlNy: 0.48
    },
    {
      id: "bridge_east",
      from: "terraces",
      to: "highlands",
      label: "Mist Gorge Bridge",
      isBridge: true,
      travelSeconds: 3.6,
      ctrlNx: 0.65,
      ctrlNy: 0.5
    },
    {
      id: "detour_sw",
      from: "coast",
      to: "tambo_south",
      label: "Southern Foothills",
      isBridge: false,
      travelSeconds: 2.8,
      ctrlNx: 0.29,
      ctrlNy: 0.72
    },
    {
      id: "detour_st",
      from: "tambo_south",
      to: "terraces",
      label: "Terrace Steps",
      isBridge: false,
      travelSeconds: 2.7,
      ctrlNx: 0.47,
      ctrlNy: 0.72
    },
    {
      id: "detour_tn",
      from: "terraces",
      to: "tambo_north",
      label: "Upper Stone Trail",
      isBridge: false,
      travelSeconds: 2.8,
      ctrlNx: 0.54,
      ctrlNy: 0.32
    },
    {
      id: "detour_nh",
      from: "tambo_north",
      to: "highlands",
      label: "Glacial Ridge Path",
      isBridge: false,
      travelSeconds: 2.8,
      ctrlNx: 0.74,
      ctrlNy: 0.32
    },
    {
      id: "secret_ridge",
      from: "coast",
      to: "tambo_north",
      label: "High Ridge Shortcut",
      isBridge: false,
      isSecret: true,
      unlockStreak: 2,
      travelSeconds: 2.5,
      ctrlNx: 0.39,
      ctrlNy: 0.21
    },
    {
      id: "secret_condor",
      from: "tambo_south",
      to: "highlands",
      label: "Condor Pass Shortcut",
      isBridge: false,
      isSecret: true,
      unlockStreak: 4,
      travelSeconds: 2.6,
      ctrlNx: 0.64,
      ctrlNy: 0.8
    }
  ];
  var SEASONS = [
    {
      season: 1,
      name: "Harvest Equilibrium",
      isElNino: false,
      elNinoNote: "Calm Andes \xB7 Balance vertical trade",
      targetDeliveries: 3,
      drainPerSec: { coast: 0.75, terraces: 0.75, highlands: 0.75 },
      orderIntervalSec: 11,
      orderDurationSec: 46,
      bridgeHazardChance: 0,
      fogHazardChance: 0
    },
    {
      season: 2,
      name: "Coastal El Ni\xF1o",
      isElNino: true,
      elNinoNote: "Warm currents! Coast drains faster & bridges sway",
      targetDeliveries: 4,
      drainPerSec: { coast: 1.35, terraces: 0.9, highlands: 0.85 },
      orderIntervalSec: 10,
      orderDurationSec: 42,
      bridgeHazardChance: 0.45,
      fogHazardChance: 0.15
    },
    {
      season: 3,
      name: "Andean Cloud Mist",
      isElNino: false,
      elNinoNote: "Shifting mountain fog slows gorge runners",
      targetDeliveries: 4,
      drainPerSec: { coast: 0.95, terraces: 1.25, highlands: 1.05 },
      orderIntervalSec: 9.5,
      orderDurationSec: 40,
      bridgeHazardChance: 0.35,
      fogHazardChance: 0.65
    },
    {
      season: 4,
      name: "El Ni\xF1o Highland Frost",
      isElNino: true,
      elNinoNote: "Severe famine threat! Watch zeros in quipu tallies",
      targetDeliveries: 5,
      drainPerSec: { coast: 1.3, terraces: 1.25, highlands: 1.45 },
      orderIntervalSec: 8.8,
      orderDurationSec: 38,
      bridgeHazardChance: 0.6,
      fogHazardChance: 0.6
    },
    {
      season: 5,
      name: "Great Imperial Relief",
      isElNino: true,
      elNinoNote: "Final El Ni\xF1o climax! Hold all three Qollqas",
      targetDeliveries: 5,
      drainPerSec: { coast: 1.45, terraces: 1.4, highlands: 1.45 },
      orderIntervalSec: 8.2,
      orderDurationSec: 36,
      bridgeHazardChance: 0.7,
      fogHazardChance: 0.7
    }
  ];
  var ZONE_IDS = ["coast", "terraces", "highlands"];
  var CANDIDATE_PATHS = {
    "coast->terraces": [
      { label: "Canyon Rope Bridge (Direct)", nodes: ["coast", "terraces"], edgeIds: ["bridge_west"] },
      { label: "South Gorge Tambo (Detour)", nodes: ["coast", "tambo_south", "terraces"], edgeIds: ["detour_sw", "detour_st"] },
      { label: "High Ridge Express (Shortcut)", nodes: ["coast", "tambo_north", "terraces"], edgeIds: ["secret_ridge", "detour_tn"] }
    ],
    "terraces->coast": [
      { label: "Canyon Rope Bridge (Direct)", nodes: ["terraces", "coast"], edgeIds: ["bridge_west"] },
      { label: "South Gorge Tambo (Detour)", nodes: ["terraces", "tambo_south", "coast"], edgeIds: ["detour_st", "detour_sw"] },
      { label: "High Ridge Express (Shortcut)", nodes: ["terraces", "tambo_north", "coast"], edgeIds: ["detour_tn", "secret_ridge"] }
    ],
    "terraces->highlands": [
      { label: "Mist Gorge Bridge (Direct)", nodes: ["terraces", "highlands"], edgeIds: ["bridge_east"] },
      { label: "North Tambo Pass (Detour)", nodes: ["terraces", "tambo_north", "highlands"], edgeIds: ["detour_tn", "detour_nh"] },
      { label: "Condor Pass Express (Shortcut)", nodes: ["terraces", "tambo_south", "highlands"], edgeIds: ["detour_st", "secret_condor"] }
    ],
    "highlands->terraces": [
      { label: "Mist Gorge Bridge (Direct)", nodes: ["highlands", "terraces"], edgeIds: ["bridge_east"] },
      { label: "North Tambo Pass (Detour)", nodes: ["highlands", "tambo_north", "terraces"], edgeIds: ["detour_nh", "detour_tn"] },
      { label: "Condor Pass Express (Shortcut)", nodes: ["highlands", "tambo_south", "terraces"], edgeIds: ["secret_condor", "detour_st"] }
    ],
    "coast->highlands": [
      { label: "Dual Rope Bridges (Direct)", nodes: ["coast", "terraces", "highlands"], edgeIds: ["bridge_west", "bridge_east"] },
      { label: "High Ridge Express (Shortcut)", nodes: ["coast", "tambo_north", "highlands"], edgeIds: ["secret_ridge", "detour_nh"] },
      { label: "Condor Pass Express (Shortcut)", nodes: ["coast", "tambo_south", "highlands"], edgeIds: ["detour_sw", "secret_condor"] },
      { label: "Full Tambo Bypass (Safe)", nodes: ["coast", "tambo_south", "terraces", "tambo_north", "highlands"], edgeIds: ["detour_sw", "detour_st", "detour_tn", "detour_nh"] }
    ],
    "highlands->coast": [
      { label: "Dual Rope Bridges (Direct)", nodes: ["highlands", "terraces", "coast"], edgeIds: ["bridge_east", "bridge_west"] },
      { label: "High Ridge Express (Shortcut)", nodes: ["highlands", "tambo_north", "coast"], edgeIds: ["detour_nh", "secret_ridge"] },
      { label: "Condor Pass Express (Shortcut)", nodes: ["highlands", "tambo_south", "coast"], edgeIds: ["secret_condor", "detour_sw"] },
      { label: "Full Tambo Bypass (Safe)", nodes: ["highlands", "tambo_north", "terraces", "tambo_south", "coast"], edgeIds: ["detour_nh", "detour_tn", "detour_st", "detour_sw"] }
    ]
  };
  function getEdgeById(edgeId) {
    const found = ROAD_EDGES.find((e) => e.id === edgeId);
    if (!found) throw new Error(`Unknown edge: ${edgeId}`);
    return found;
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

  // src/systems/sound.ts
  var TRACKS = {
    bgm: "assets/audio/andean_bgm.mp3",
    knot_tie: "assets/audio/sfx_knot_tie.wav",
    knot_untie: "assets/audio/sfx_knot_untie.wav",
    conch: "assets/audio/sfx_conch.wav",
    deliver_ok: "assets/audio/sfx_deliver_ok.wav",
    deliver_bad: "assets/audio/sfx_deliver_bad.wav",
    bridge_collapse: "assets/audio/sfx_bridge_collapse.wav",
    fog: "assets/audio/sfx_fog.wav",
    famine_warn: "assets/audio/sfx_famine_warn.wav",
    unlock: "assets/audio/sfx_unlock.wav",
    ui: "assets/audio/sfx_ui.wav"
  };
  var SoundSystem = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "andean_quipu_relay_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async initAndPlayBgm() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load(TRACKS);
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key, volume = 0.75, jitter = 0.04) {
      if (!this.loaded) return;
      this.audio.playSfx(key, { volume, jitter });
    }
    toggleMute() {
      this.audio.unlock();
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };
  var sound = new SoundSystem();

  // src/systems/hudController.ts
  var HudController = class {
    callbacks;
    activeOrder = null;
    activeRoutes = [];
    selectedRouteId = "";
    digits = { hundreds: 0, tens: 0, ones: 0 };
    toastTimer = null;
    boundKeyHandler;
    // Cached DOM nodes
    titleOverlay = document.getElementById("title-overlay");
    helpOverlay = document.getElementById("help-overlay");
    endOverlay = document.getElementById("end-overlay");
    hudTop = document.getElementById("hud-top");
    bottomBar = document.getElementById("bottom-bar");
    quipuDrawer = document.getElementById("quipu-drawer");
    eventToast = document.getElementById("event-toast");
    seasonPill = document.getElementById("season-pill");
    seasonTitle = document.getElementById("season-title");
    seasonProgress = document.getElementById("season-progress");
    hudScore = document.getElementById("hud-score");
    hudAccuracy = document.getElementById("hud-accuracy");
    hudStreak = document.getElementById("hud-streak");
    ordersDock = document.getElementById("orders-dock");
    shortcutText = document.getElementById("shortcut-text");
    btnMute = document.getElementById("btn-mute");
    quipuOrderTitle = document.getElementById("quipu-order-title");
    quipuOrderSub = document.getElementById("quipu-order-sub");
    quipuTargetVal = document.getElementById("quipu-target-val");
    quipuEncodedVal = document.getElementById("quipu-encoded-val");
    routeOptionsEl = document.getElementById("route-options");
    endCrest = document.getElementById("end-crest");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endScore = document.getElementById("end-score");
    endBest = document.getElementById("end-best");
    endAccuracy = document.getElementById("end-accuracy");
    endDeliveries = document.getElementById("end-deliveries");
    btnEndless = document.getElementById("btn-endless");
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.boundKeyHandler = this.handleKeyDown.bind(this);
      this.bindEvents();
    }
    bindEvents() {
      document.getElementById("btn-start")?.addEventListener("click", () => {
        void sound.initAndPlayBgm();
        sound.play("ui", 0.7);
        this.callbacks.onStartGame();
      });
      document.getElementById("btn-restart")?.addEventListener("click", () => {
        void sound.initAndPlayBgm();
        sound.play("ui", 0.7);
        this.callbacks.onRestartGame();
      });
      this.btnEndless.addEventListener("click", () => {
        sound.play("ui", 0.7);
        this.callbacks.onContinueEndless();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = sound.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      document.getElementById("btn-help")?.addEventListener("click", () => {
        sound.play("ui", 0.6);
        this.helpOverlay.classList.remove("hidden");
        this.callbacks.onPauseChange(true);
      });
      document.getElementById("btn-close-help")?.addEventListener("click", () => {
        sound.play("ui", 0.6);
        this.helpOverlay.classList.add("hidden");
        this.callbacks.onPauseChange(false);
      });
      document.getElementById("btn-close-quipu")?.addEventListener("click", () => {
        sound.play("ui", 0.6);
        this.closeQuipuDrawer();
        this.callbacks.onCloseQuipu();
      });
      document.getElementById("btn-dispatch")?.addEventListener("click", () => {
        this.triggerDispatch();
      });
      document.querySelectorAll(".knot-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const tier = btn.dataset.tier;
          const delta = Number(btn.dataset.delta || "0");
          this.adjustDigit(tier, delta);
        });
      });
      ["hundreds", "tens", "ones"].forEach((tier) => {
        document.getElementById(`beads-${tier}`)?.addEventListener("click", () => {
          const next = (this.digits[tier] + 1) % 10;
          const delta = next - this.digits[tier];
          this.adjustDigit(tier, delta);
        });
      });
      window.addEventListener("keydown", this.boundKeyHandler);
    }
    handleKeyDown(e) {
      if (this.quipuDrawer.classList.contains("hidden") || !this.activeOrder) return;
      const key = e.key.toLowerCase();
      if (key === "q") this.adjustDigit("hundreds", 1);
      else if (key === "a") this.adjustDigit("hundreds", -1);
      else if (key === "w") this.adjustDigit("tens", 1);
      else if (key === "s") this.adjustDigit("tens", -1);
      else if (key === "e") this.adjustDigit("ones", 1);
      else if (key === "d") this.adjustDigit("ones", -1);
      else if (key === "enter" || key === " ") {
        e.preventDefault();
        this.triggerDispatch();
      } else if (key === "escape") {
        this.closeQuipuDrawer();
        this.callbacks.onCloseQuipu();
      }
    }
    adjustDigit(tier, delta) {
      const prev = this.digits[tier];
      const next = Math.max(0, Math.min(9, prev + delta));
      if (next === prev) return;
      this.digits[tier] = next;
      sound.play(next > prev ? "knot_tie" : "knot_untie", 0.78, 0.06);
      if (navigator.vibrate) navigator.vibrate(10);
      this.renderQuipuCord();
    }
    setEncodedDigitsForTest(value) {
      const clamped = Math.max(0, Math.min(999, Math.round(value)));
      this.digits.hundreds = Math.floor(clamped / 100);
      this.digits.tens = Math.floor(clamped % 100 / 10);
      this.digits.ones = clamped % 10;
      this.renderQuipuCord();
    }
    triggerDispatch() {
      if (!this.activeOrder) return;
      const chosen = this.activeRoutes.find((r) => r.id === this.selectedRouteId);
      if (!chosen || chosen.blocked) {
        this.showToast("Selected bridge is collapsed! Choose a Tambo detour or shortcut.", "warn");
        sound.play("deliver_bad", 0.65);
        return;
      }
      const encoded = this.digits.hundreds * 100 + this.digits.tens * 10 + this.digits.ones;
      this.callbacks.onDispatch(encoded, chosen.id);
      this.closeQuipuDrawer();
    }
    showTitle() {
      this.titleOverlay.classList.remove("hidden");
      this.hudTop.classList.add("hidden");
      this.bottomBar.classList.add("hidden");
      this.endOverlay.classList.add("hidden");
      this.helpOverlay.classList.add("hidden");
      this.closeQuipuDrawer();
    }
    showPlaying() {
      this.titleOverlay.classList.add("hidden");
      this.endOverlay.classList.add("hidden");
      this.helpOverlay.classList.add("hidden");
      this.hudTop.classList.remove("hidden");
      this.bottomBar.classList.remove("hidden");
      this.btnMute.textContent = sound.isMuted() ? "\u{1F507}" : "\u{1F50A}";
    }
    showEndScreen(victory, state, reason) {
      this.closeQuipuDrawer();
      this.endOverlay.classList.remove("hidden");
      if (victory) {
        this.endCrest.textContent = "Master Quipucamayoc Commendation";
        this.endTitle.textContent = "Andes Sustained Through El Ni\xF1o!";
        this.endDesc.textContent = reason;
        this.btnEndless.classList.remove("hidden");
      } else {
        this.endCrest.textContent = "Provincial Famine Report";
        this.endTitle.textContent = "Storehouse Reserves Exhausted";
        this.endDesc.textContent = reason;
        this.btnEndless.classList.add("hidden");
      }
      this.endScore.textContent = String(state.score);
      this.endBest.textContent = String(state.highScore);
      this.endAccuracy.textContent = `${state.accuracyPct}%`;
      this.endDeliveries.textContent = `${state.deliveriesCompleted} / ${state.bestStreak}`;
    }
    openQuipuDrawer(order, routes) {
      this.activeOrder = order;
      this.activeRoutes = routes;
      this.digits = { hundreds: 0, tens: 0, ones: 0 };
      const bestOpen = routes.filter((r) => !r.blocked).sort((a, b) => a.effectiveSeconds - b.effectiveSeconds)[0];
      this.selectedRouteId = bestOpen ? bestOpen.id : routes[0]?.id ?? "";
      const fromNode = MAP_NODES[order.from];
      const toNode = MAP_NODES[order.to];
      const res = RESOURCE_INFO[order.resource];
      this.quipuOrderTitle.textContent = `Quipu Cord #${order.id}`;
      this.quipuOrderSub.textContent = `${fromNode.shortName} \u2192 ${toNode.shortName} \xB7 ${res.name}`;
      this.quipuTargetVal.textContent = String(order.targetQty);
      this.renderQuipuCord();
      this.renderRouteOptions();
      this.quipuDrawer.classList.remove("hidden");
      if (this.selectedRouteId) {
        this.callbacks.onSelectRoute(this.selectedRouteId);
      }
    }
    refreshOpenRoutes(routes) {
      if (!this.activeOrder || this.quipuDrawer.classList.contains("hidden")) return;
      this.activeRoutes = routes;
      const current = routes.find((r) => r.id === this.selectedRouteId);
      if (!current || current.blocked) {
        const bestOpen = routes.filter((r) => !r.blocked).sort((a, b) => a.effectiveSeconds - b.effectiveSeconds)[0];
        if (bestOpen) {
          this.selectedRouteId = bestOpen.id;
          this.callbacks.onSelectRoute(bestOpen.id);
        }
      }
      this.renderRouteOptions();
    }
    closeQuipuDrawer() {
      this.activeOrder = null;
      this.activeRoutes = [];
      this.quipuDrawer.classList.add("hidden");
    }
    isQuipuOpen() {
      return !this.quipuDrawer.classList.contains("hidden");
    }
    renderQuipuCord() {
      const encoded = this.digits.hundreds * 100 + this.digits.tens * 10 + this.digits.ones;
      this.quipuEncodedVal.textContent = String(encoded).padStart(3, "0");
      const isExact = this.activeOrder !== null && encoded === this.activeOrder.targetQty;
      this.quipuEncodedVal.classList.toggle("exact-match", isExact);
      ["hundreds", "tens", "ones"].forEach((tier) => {
        const count = this.digits[tier];
        const digitEl = document.getElementById(`digit-${tier}`);
        if (digitEl) digitEl.textContent = String(count);
        const beadsEl = document.getElementById(`beads-${tier}`);
        if (!beadsEl) return;
        beadsEl.innerHTML = "";
        if (count === 0) {
          const empty = document.createElement("span");
          empty.className = "knot-empty";
          empty.textContent = "0 (un-knotted)";
          beadsEl.appendChild(empty);
        } else {
          for (let i = 0; i < count; i++) {
            const bead = document.createElement("span");
            bead.className = `knot-bead ${tier}`;
            beadsEl.appendChild(bead);
          }
        }
      });
    }
    renderRouteOptions() {
      this.routeOptionsEl.innerHTML = "";
      for (const route of this.activeRoutes) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "route-option";
        if (route.id === this.selectedRouteId) btn.classList.add("selected");
        if (route.blocked) btn.classList.add("blocked");
        const left = document.createElement("span");
        left.textContent = `${route.label} (${route.effectiveSeconds.toFixed(1)}s)`;
        const tag = document.createElement("span");
        tag.className = `route-tag ${route.statusClass}`;
        tag.textContent = route.statusTag;
        btn.appendChild(left);
        btn.appendChild(tag);
        btn.addEventListener("click", () => {
          if (route.blocked) {
            sound.play("deliver_bad", 0.55);
            this.showToast("Bridge collapsed! Pick a Tambo detour or shortcut.", "warn");
            return;
          }
          sound.play("ui", 0.6);
          this.selectedRouteId = route.id;
          this.renderRouteOptions();
          this.callbacks.onSelectRoute(route.id);
        });
        this.routeOptionsEl.appendChild(btn);
      }
    }
    updateHud(state, orders) {
      this.seasonTitle.textContent = `Season ${state.season} \xB7 ${state.seasonName}`;
      this.seasonProgress.textContent = `${state.seasonDeliveries} / ${state.seasonTarget}`;
      this.seasonPill.classList.toggle("el-nino", state.isElNino);
      this.hudScore.textContent = String(state.score);
      this.hudAccuracy.textContent = `${state.accuracyPct}%`;
      this.hudStreak.textContent = String(state.streak);
      for (const z of ZONE_IDS) {
        const pct = Math.max(0, Math.min(100, Math.round(state.reserves[z])));
        const valEl = document.getElementById(`res-${z}`);
        const barEl = document.getElementById(`bar-${z}`);
        const gaugeEl = document.querySelector(`.zone-gauge[data-zone="${z}"]`);
        if (valEl) valEl.textContent = `${pct}%`;
        if (barEl) {
          barEl.style.width = `${pct}%`;
          barEl.style.background = pct <= 25 ? "#e04838" : pct <= 50 ? "#e2a738" : MAP_NODES[z].accentColor;
        }
        if (gaugeEl) {
          gaugeEl.classList.toggle("critical", pct <= 25);
        }
      }
      if (state.unlockedShortcuts.length === 0) {
        this.shortcutText.textContent = `Streak ${state.streak}/2: Unlock High Ridge Shortcut`;
      } else if (state.unlockedShortcuts.length === 1) {
        this.shortcutText.textContent = `High Ridge Open \xB7 Streak ${state.streak}/4: Condor Pass`;
      } else {
        this.shortcutText.textContent = "All Secret Andean Shortcuts Open!";
      }
      const waitingOrders = orders.filter((o) => !o.inTransit);
      this.ordersDock.innerHTML = "";
      if (waitingOrders.length === 0) {
        const calm = document.createElement("div");
        calm.className = "andean-card";
        calm.style.padding = "8px 12px";
        calm.style.fontSize = "12px";
        calm.style.color = "#c8d3e6";
        calm.textContent = "Chasquis en route \xB7 Next Qollqa request arriving soon...";
        this.ordersDock.appendChild(calm);
      } else {
        for (const order of waitingOrders) {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "order-chip";
          if (order.urgent || order.timeLeft <= 12) chip.classList.add("urgent");
          if (this.activeOrder?.id === order.id) chip.classList.add("selected");
          const qty = document.createElement("span");
          qty.className = "order-qty-badge";
          qty.textContent = String(order.targetQty);
          const meta = document.createElement("div");
          meta.className = "order-meta";
          const routeLbl = document.createElement("span");
          routeLbl.className = "order-route-lbl";
          routeLbl.textContent = `${MAP_NODES[order.from].shortName} \u2192 ${MAP_NODES[order.to].shortName}`;
          const timerLbl = document.createElement("span");
          timerLbl.className = "order-timer-lbl";
          timerLbl.textContent = `${RESOURCE_INFO[order.resource].name} \xB7 ${Math.ceil(order.timeLeft)}s`;
          meta.appendChild(routeLbl);
          meta.appendChild(timerLbl);
          chip.appendChild(qty);
          chip.appendChild(meta);
          chip.addEventListener("click", () => {
            sound.play("ui", 0.65);
            this.callbacks.onSelectOrder(order.id);
          });
          this.ordersDock.appendChild(chip);
        }
      }
    }
    showToast(msg, tone = "info") {
      this.eventToast.textContent = msg;
      this.eventToast.className = `visible toast-${tone}`;
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.eventToast.classList.remove("visible");
      }, 3400);
    }
    destroy() {
      window.removeEventListener("keydown", this.boundKeyHandler);
    }
  };

  // src/scenes/GameScene.ts
  var GameScene = class extends import_phaser2.default.Scene {
    hud;
    // Layout transform for the 2048x1024 map
    mapBg;
    mapLeft = 0;
    mapTop = 0;
    mapW = 1280;
    mapH = 640;
    // Dynamic map graphics layers
    roadGraphics;
    hazardGraphics;
    stations = /* @__PURE__ */ new Map();
    fogPuffs = [];
    // Chasqui animation metadata from animation.json
    chasquiHasAnim = false;
    chasquiOrigin = [0.5, 0.92];
    chasquiCycleSec = 0.65;
    chasquiStrideHeights = 1.8;
    // Core simulation state
    screenState = "title";
    paused = false;
    endlessMode = false;
    simTime = 0;
    score = 0;
    highScore = 0;
    seasonIndex = 0;
    seasonDeliveries = 0;
    deliveriesCompleted = 0;
    accurateDeliveries = 0;
    totalDispatches = 0;
    streak = 0;
    bestStreak = 0;
    reserves = { coast: 82, terraces: 82, highlands: 82 };
    unlockedShortcuts = /* @__PURE__ */ new Set();
    orders = [];
    nextOrderId = 1;
    orderSpawnTimer = 1.5;
    selectedOrderId = null;
    highlightedRouteEdgeIds = [];
    runners = [];
    nextRunnerId = 1;
    // Hazards: edgeId -> remaining seconds
    collapsedBridges = /* @__PURE__ */ new Map();
    foggedEdges = /* @__PURE__ */ new Map();
    hazardRollTimer = 8;
    famineWarnCooldown = 0;
    boundResizeHandler;
    constructor() {
      super({ key: "GameScene" });
    }
    init() {
      this.screenState = "title";
      this.paused = false;
      this.endlessMode = false;
      this.simTime = 0;
      this.score = 0;
      this.seasonIndex = 0;
      this.seasonDeliveries = 0;
      this.deliveriesCompleted = 0;
      this.accurateDeliveries = 0;
      this.totalDispatches = 0;
      this.streak = 0;
      this.bestStreak = 0;
      this.reserves = { coast: 82, terraces: 82, highlands: 82 };
      this.unlockedShortcuts.clear();
      this.orders = [];
      this.runners = [];
      this.collapsedBridges.clear();
      this.foggedEdges.clear();
      this.selectedOrderId = null;
      this.highlightedRouteEdgeIds = [];
      this.nextOrderId = 1;
      this.nextRunnerId = 1;
      this.orderSpawnTimer = 1.2;
      this.hazardRollTimer = 9;
      this.famineWarnCooldown = 0;
    }
    create() {
      void loadState("andean_quipu_high_score", 0).then((val) => {
        if (Number.isFinite(val) && val > this.highScore) {
          this.highScore = val;
        }
      });
      const animMeta = this.cache.json.get("chasqui_run__anims");
      if (this.anims.exists("chasqui_run")) {
        this.chasquiHasAnim = true;
        if (Array.isArray(animMeta?.origin) && animMeta.origin.length === 2) {
          this.chasquiOrigin = animMeta.origin;
        }
        if (typeof animMeta?.cycleSeconds === "number" && animMeta.cycleSeconds > 0) {
          this.chasquiCycleSec = animMeta.cycleSeconds;
        }
        if (typeof animMeta?.strideHeights === "number" && animMeta.strideHeights > 0) {
          this.chasquiStrideHeights = animMeta.strideHeights;
        }
      }
      this.mapBg = this.add.image(0, 0, "andean_map").setOrigin(0.5, 0.5).setDepth(0);
      this.roadGraphics = this.add.graphics().setDepth(5);
      this.hazardGraphics = this.add.graphics().setDepth(18);
      this.stations.clear();
      for (const node of Object.values(MAP_NODES)) {
        const container = this.add.container(0, 0).setDepth(10);
        const shadow = this.add.ellipse(0, 22, 74, 26, 725280, 0.44);
        const sprite = this.add.image(0, 0, node.spriteKey).setOrigin(0.5, 0.6);
        const targetScale = node.isQollqa ? 0.34 : 0.25;
        sprite.setScale(targetScale);
        const plateW = node.isQollqa ? 114 : 90;
        const plateBg = this.add.graphics();
        plateBg.fillStyle(1252146, 0.86);
        plateBg.lineStyle(1.5, import_phaser2.default.Display.Color.HexStringToColor(node.accentColor).color, 0.95);
        plateBg.fillRoundedRect(-plateW / 2, 26, plateW, node.isQollqa ? 30 : 22, 6);
        plateBg.strokeRoundedRect(-plateW / 2, 26, plateW, node.isQollqa ? 30 : 22, 6);
        const label = this.add.text(0, node.isQollqa ? 34 : 37, node.shortName, {
          fontFamily: "SpectralTitle, Georgia, serif",
          fontSize: node.isQollqa ? "13px" : "11px",
          color: "#f5ebd6"
        }).setOrigin(0.5, 0.5);
        const reserveBar = this.add.graphics();
        const orderBadge = this.add.container(0, -56).setVisible(false);
        const orderBadgeBg = this.add.graphics();
        const orderBadgeText = this.add.text(0, 0, "145", {
          fontFamily: "SpectralTitle, Georgia, serif",
          fontSize: "15px",
          color: "#ffffff"
        }).setOrigin(0.5, 0.5);
        orderBadge.add([orderBadgeBg, orderBadgeText]);
        container.add([shadow, sprite, plateBg, label, reserveBar, orderBadge]);
        if (node.isQollqa) {
          sprite.setInteractive({ useHandCursor: true });
          sprite.on("pointerdown", () => {
            if (this.screenState !== "playing") return;
            const matchingOrder = this.orders.find(
              (o) => !o.inTransit && (o.to === node.id || o.from === node.id)
            );
            if (matchingOrder) {
              sound.play("ui", 0.65);
              this.openOrderInQuipu(matchingOrder.id);
            }
          });
        }
        this.stations.set(node.id, {
          container,
          sprite,
          orderBadge,
          orderBadgeText,
          orderBadgeBg,
          reserveBar
        });
      }
      this.fogPuffs = [];
      for (const edge of ROAD_EDGES) {
        for (let i = 0; i < 6; i++) {
          this.fogPuffs.push({
            x: 0.2 + i / 5 * 0.6,
            y: (i % 2 * 2 - 1) * 14,
            r: 22 + i % 3 * 10,
            phase: i * 1.15,
            edgeId: edge.id
          });
        }
      }
      this.hud = new HudController({
        onStartGame: () => this.startGame(),
        onRestartGame: () => this.restartGame(),
        onContinueEndless: () => this.continueEndless(),
        onSelectOrder: (orderId) => this.openOrderInQuipu(orderId),
        onCloseQuipu: () => {
          this.selectedOrderId = null;
          this.highlightedRouteEdgeIds = [];
        },
        onSelectRoute: (routeId) => this.highlightRoute(routeId),
        onDispatch: (encodedQty, routeId) => this.dispatchRunner(encodedQty, routeId),
        onPauseChange: (paused) => {
          this.paused = paused;
        }
      });
      this.hud.showTitle();
      this.layoutWorld(this.scale.width, this.scale.height);
      this.boundResizeHandler = (size) => {
        this.layoutWorld(size.width, size.height);
      };
      this.scale.on("resize", this.boundResizeHandler);
      this.events.once("shutdown", () => {
        if (this.boundResizeHandler) {
          this.scale.off("resize", this.boundResizeHandler);
        }
        this.hud.destroy();
      });
      this.redrawMapOverlays();
    }
    layoutWorld(viewW, viewH) {
      const mapAspect = 2048 / 1024;
      const viewAspect = viewW / Math.max(1, viewH);
      if (viewAspect > mapAspect) {
        this.mapW = viewW;
        this.mapH = viewW / mapAspect;
      } else {
        this.mapH = viewH;
        this.mapW = viewH * mapAspect;
      }
      this.mapBg.setPosition(viewW / 2, viewH / 2);
      this.mapBg.setDisplaySize(this.mapW, this.mapH);
      const padX = Math.max(58, viewW * 0.08);
      const padTop = Math.max(82, viewH * 0.16);
      const padBottom = Math.max(82, viewH * 0.17);
      this.mapLeft = padX;
      this.mapTop = padTop;
      const playW = Math.max(240, viewW - padX * 2);
      const playH = Math.max(180, viewH - padTop - padBottom);
      const spriteScaleBoost = import_phaser2.default.Math.Clamp(Math.min(viewW / 1280, viewH / 720), 0.68, 1.05);
      for (const node of Object.values(MAP_NODES)) {
        const vis = this.stations.get(node.id);
        if (!vis) continue;
        const rx = (node.nx - 0.18) / 0.66;
        const ry = (node.ny - 0.16) / 0.7;
        const sx = this.mapLeft + import_phaser2.default.Math.Clamp(rx, 0.04, 0.96) * playW;
        const sy = this.mapTop + import_phaser2.default.Math.Clamp(ry, 0.06, 0.94) * playH;
        vis.container.setPosition(sx, sy);
        vis.container.setScale(spriteScaleBoost);
      }
      this.redrawMapOverlays();
    }
    getNodePos(id) {
      const vis = this.stations.get(id);
      if (!vis) return { x: this.scale.width / 2, y: this.scale.height / 2 };
      return { x: vis.container.x, y: vis.container.y };
    }
    getEdgeControlPoint(edgeId) {
      const edge = getEdgeById(edgeId);
      const a = this.getNodePos(edge.from);
      const b = this.getNodePos(edge.to);
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      if (edge.ctrlNx === void 0 || edge.ctrlNy === void 0) {
        return { x: midX, y: midY };
      }
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      const sign = edge.ctrlNy < (MAP_NODES[edge.from].ny + MAP_NODES[edge.to].ny) / 2 ? -1 : 1;
      const bend = edge.isSecret ? len * 0.24 : edge.isBridge ? len * 0.08 : len * 0.16;
      const nx = -dy / len;
      const ny = dx / len;
      const offsetSign = ny * sign >= 0 ? sign : -sign;
      return {
        x: midX + nx * bend * offsetSign,
        y: midY + ny * bend * offsetSign
      };
    }
    sampleEdgePoint(edgeId, fromNode, t) {
      const edge = getEdgeById(edgeId);
      const reversed = edge.to === fromNode;
      const u = reversed ? 1 - t : t;
      const p0 = this.getNodePos(edge.from);
      const p1 = this.getEdgeControlPoint(edgeId);
      const p2 = this.getNodePos(edge.to);
      const inv = 1 - u;
      const x = inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x;
      const y = inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y;
      let dx = 2 * inv * (p1.x - p0.x) + 2 * u * (p2.x - p1.x);
      let dy = 2 * inv * (p1.y - p0.y) + 2 * u * (p2.y - p1.y);
      if (reversed) {
        dx = -dx;
        dy = -dy;
      }
      return { x, y, dx, dy };
    }
    startGame() {
      this.init();
      this.screenState = "playing";
      this.hud.showPlaying();
      this.spawnOrder();
      this.spawnOrder();
      this.hud.showToast("Season 1: Tie accurate Base-10 Quipu cords to feed the Andes!", "info");
      this.syncHud();
    }
    restartGame() {
      for (const r of this.runners) {
        r.sprite?.destroy();
        r.badge?.destroy();
      }
      this.startGame();
    }
    continueEndless() {
      this.endlessMode = true;
      this.screenState = "playing";
      this.hud.showPlaying();
      this.hud.showToast("Endless Imperial Administration: How long can you hold the Andes?", "info");
      this.syncHud();
    }
    getCurrentSeason() {
      const idx = Math.min(this.seasonIndex, SEASONS.length - 1);
      return SEASONS[idx];
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.stepSimulation(dt);
    }
    stepSimulation(dtSec) {
      this.simTime += dtSec;
      if (this.screenState !== "playing" || this.paused) {
        this.redrawMapOverlays();
        return;
      }
      const timeScale = this.hud.isQuipuOpen() ? 0.28 : 1;
      const simDt = dtSec * timeScale;
      const season = this.getCurrentSeason();
      let lowestZone = "coast";
      let lowestVal = 100;
      for (const z of ZONE_IDS) {
        const endlessBoost = this.endlessMode ? 1.18 : 1;
        this.reserves[z] = Math.max(0, this.reserves[z] - season.drainPerSec[z] * endlessBoost * simDt);
        if (this.reserves[z] < lowestVal) {
          lowestVal = this.reserves[z];
          lowestZone = z;
        }
      }
      if (this.famineWarnCooldown > 0) this.famineWarnCooldown -= dtSec;
      if (lowestVal > 0 && lowestVal <= 22 && this.famineWarnCooldown <= 0) {
        this.famineWarnCooldown = 7.5;
        sound.play("famine_warn", 0.7);
        this.hud.showToast(`Famine Alert! ${MAP_NODES[lowestZone].name} reserves critical (${Math.ceil(lowestVal)}%)!`, "warn");
      }
      if (lowestVal <= 0) {
        this.triggerEnd(false, `${MAP_NODES[lowestZone].name} ran out of food during ${season.name}.`);
        return;
      }
      for (let i = this.orders.length - 1; i >= 0; i--) {
        const ord = this.orders[i];
        if (ord.inTransit) continue;
        ord.timeLeft -= simDt;
        if (ord.timeLeft <= 0) {
          this.reserves[ord.to] = Math.max(0, this.reserves[ord.to] - 12);
          this.streak = 0;
          if (this.selectedOrderId === ord.id) {
            this.selectedOrderId = null;
            this.highlightedRouteEdgeIds = [];
            this.hud.closeQuipuDrawer();
          }
          this.orders.splice(i, 1);
          sound.play("deliver_bad", 0.7);
          this.hud.showToast(`Missed order to ${MAP_NODES[ord.to].shortName}! (-12% food)`, "warn");
        }
      }
      this.orderSpawnTimer -= simDt;
      const waitingCount = this.orders.filter((o) => !o.inTransit).length;
      if (this.orderSpawnTimer <= 0 && waitingCount < 3) {
        this.spawnOrder();
        this.orderSpawnTimer = season.orderIntervalSec;
      }
      let hazardsChanged = false;
      for (const [edgeId, rem] of Array.from(this.collapsedBridges.entries())) {
        const next = rem - simDt;
        if (next <= 0) {
          this.collapsedBridges.delete(edgeId);
          hazardsChanged = true;
          this.hud.showToast(`${getEdgeById(edgeId).label} rebuilt by mit'a workers!`, "info");
        } else {
          this.collapsedBridges.set(edgeId, next);
        }
      }
      for (const [edgeId, rem] of Array.from(this.foggedEdges.entries())) {
        const next = rem - simDt;
        if (next <= 0) {
          this.foggedEdges.delete(edgeId);
          hazardsChanged = true;
        } else {
          this.foggedEdges.set(edgeId, next);
        }
      }
      this.hazardRollTimer -= simDt;
      if (this.hazardRollTimer <= 0) {
        this.hazardRollTimer = 11 + Math.random() * 5;
        this.rollDynamicHazards(season);
        hazardsChanged = true;
      }
      if (hazardsChanged && this.selectedOrderId !== null) {
        const ord = this.orders.find((o) => o.id === this.selectedOrderId);
        if (ord) {
          this.hud.refreshOpenRoutes(this.buildRouteOptions(ord.from, ord.to));
        }
      }
      for (let i = this.runners.length - 1; i >= 0; i--) {
        const runner = this.runners[i];
        const edgeId = runner.routeEdgeIds[runner.segmentIndex];
        const edge = getEdgeById(edgeId);
        const fromNode = runner.routeNodes[runner.segmentIndex];
        const fogPenalty = this.foggedEdges.has(edgeId) ? 0.52 : 1;
        const segDuration = edge.travelSeconds / (runner.speedBoost * fogPenalty);
        runner.segmentProgress += dtSec / Math.max(0.4, segDuration);
        if (runner.segmentProgress >= 1) {
          runner.segmentIndex++;
          runner.segmentProgress = 0;
          if (runner.segmentIndex >= runner.routeEdgeIds.length) {
            this.completeDelivery(runner);
            this.runners.splice(i, 1);
            continue;
          }
        }
        const curEdgeId = runner.routeEdgeIds[runner.segmentIndex];
        const curFrom = runner.routeNodes[runner.segmentIndex];
        const sample = this.sampleEdgePoint(curEdgeId, curFrom, runner.segmentProgress);
        if (runner.sprite) {
          runner.sprite.setPosition(sample.x, sample.y);
          runner.sprite.setFlipX(sample.dx < -0.5);
          if (this.chasquiHasAnim) {
            const speedPx = Math.hypot(sample.dx, sample.dy) / Math.max(0.4, segDuration);
            const onScreenH = 54;
            const rate = import_phaser2.default.Math.Clamp(
              speedPx * this.chasquiCycleSec / (this.chasquiStrideHeights * onScreenH),
              0.75,
              1.85
            );
            runner.sprite.anims.timeScale = rate;
          }
        }
        if (runner.badge) {
          runner.badge.setPosition(sample.x, sample.y - 82);
        }
      }
      this.redrawMapOverlays();
      this.syncHud();
    }
    rollDynamicHazards(season) {
      if (season.bridgeHazardChance > 0 && Math.random() < season.bridgeHazardChance) {
        const bridges = ["bridge_west", "bridge_east"].filter((id) => !this.collapsedBridges.has(id));
        if (bridges.length > 0 && this.collapsedBridges.size < 1) {
          const chosen = bridges[Math.floor(Math.random() * bridges.length)];
          this.collapsedBridges.set(chosen, 14);
          sound.play("bridge_collapse", 0.78);
          this.hud.showToast(
            `Hazard! ${getEdgeById(chosen).label} collapsed \u2014 detour via Tambo!`,
            "warn"
          );
        }
      }
      if (season.fogHazardChance > 0 && Math.random() < season.fogHazardChance) {
        const fogCandidates = ["bridge_east", "detour_tn", "detour_nh", "bridge_west"].filter(
          (id) => !this.foggedEdges.has(id) && !this.collapsedBridges.has(id)
        );
        if (fogCandidates.length > 0 && this.foggedEdges.size < 2) {
          const chosen = fogCandidates[Math.floor(Math.random() * fogCandidates.length)];
          this.foggedEdges.set(chosen, 15);
          sound.play("fog", 0.65);
          this.hud.showToast(`Mountain Fog drifting over ${getEdgeById(chosen).label}!`, "info");
        }
      }
    }
    spawnOrder() {
      const season = this.getCurrentSeason();
      const busyTargets = new Set(this.orders.filter((o) => !o.inTransit).map((o) => o.to));
      const availableZones = ZONE_IDS.filter((z) => !busyTargets.has(z));
      const pool = availableZones.length > 0 ? availableZones : ZONE_IDS;
      const sortedZones = [...pool].sort((a, b) => this.reserves[a] - this.reserves[b]);
      const to = sortedZones[0];
      const fromCandidates = ZONE_IDS.filter((z) => z !== to);
      const from = fromCandidates[Math.floor(Math.random() * fromCandidates.length)];
      const resource = MAP_NODES[from].produces;
      let targetQty;
      if (season.season === 1) {
        const h = 1 + Math.floor(Math.random() * 3);
        const t = 1 + Math.floor(Math.random() * 5);
        const o = 1 + Math.floor(Math.random() * 5);
        targetQty = h * 100 + t * 10 + o;
      } else if (season.season <= 3) {
        const h = 1 + Math.floor(Math.random() * 5);
        const t = Math.floor(Math.random() * 9);
        const o = Math.floor(Math.random() * 9);
        targetQty = h * 100 + t * 10 + o;
      } else {
        const h = 1 + Math.floor(Math.random() * 7);
        const zeroMid = Math.random() < 0.45;
        const t = zeroMid ? 0 : 1 + Math.floor(Math.random() * 8);
        const o = zeroMid ? 1 + Math.floor(Math.random() * 9) : Math.random() < 0.35 ? 0 : 1 + Math.floor(Math.random() * 8);
        targetQty = h * 100 + t * 10 + o;
      }
      const order = {
        id: this.nextOrderId++,
        from,
        to,
        resource,
        targetQty,
        timeLeft: season.orderDurationSec,
        maxTime: season.orderDurationSec,
        urgent: this.reserves[to] <= 45 || season.isElNino,
        inTransit: false
      };
      this.orders.push(order);
    }
    buildRouteOptions(from, to) {
      const key = `${from}->${to}`;
      const candidates = CANDIDATE_PATHS[key] ?? [];
      const options = [];
      for (let i = 0; i < candidates.length; i++) {
        const c = candidates[i];
        const isSecret = c.edgeIds.some((id) => getEdgeById(id).isSecret);
        if (isSecret) {
          const secretEdge = c.edgeIds.find((id) => getEdgeById(id).isSecret);
          if (!this.unlockedShortcuts.has(secretEdge)) continue;
        }
        const blocked = c.edgeIds.some((id) => this.collapsedBridges.has(id));
        const fogged = c.edgeIds.some((id) => this.foggedEdges.has(id));
        let baseSeconds = 0;
        let effectiveSeconds = 0;
        for (const id of c.edgeIds) {
          const e = getEdgeById(id);
          baseSeconds += e.travelSeconds;
          effectiveSeconds += this.foggedEdges.has(id) ? e.travelSeconds / 0.52 : e.travelSeconds;
        }
        let statusTag = "Direct \xB7 Fast";
        let statusClass = "tag-fast";
        if (blocked) {
          statusTag = "Bridge Out!";
          statusClass = "tag-blocked";
        } else if (isSecret) {
          statusTag = fogged ? "Shortcut \xB7 Fog" : "Secret Express";
          statusClass = fogged ? "tag-fog" : "tag-secret";
        } else if (fogged) {
          statusTag = "Fog \xB7 Slow";
          statusClass = "tag-fog";
        } else if (c.edgeIds.length > 1 && !c.edgeIds.every((id) => getEdgeById(id).isBridge)) {
          statusTag = "Tambo \xB7 Safe";
          statusClass = "tag-safe";
        }
        options.push({
          id: `${key}_${i}`,
          label: c.label,
          nodes: c.nodes,
          edgeIds: c.edgeIds,
          baseSeconds,
          effectiveSeconds,
          blocked,
          fogged,
          isSecret,
          statusTag,
          statusClass
        });
      }
      return options;
    }
    openOrderInQuipu(orderId) {
      const order = this.orders.find((o) => o.id === orderId && !o.inTransit);
      if (!order) return;
      this.selectedOrderId = order.id;
      const routes = this.buildRouteOptions(order.from, order.to);
      this.hud.openQuipuDrawer(order, routes);
    }
    highlightRoute(routeId) {
      if (this.selectedOrderId === null) return;
      const ord = this.orders.find((o) => o.id === this.selectedOrderId);
      if (!ord) return;
      const routes = this.buildRouteOptions(ord.from, ord.to);
      const chosen = routes.find((r) => r.id === routeId);
      this.highlightedRouteEdgeIds = chosen ? chosen.edgeIds : [];
    }
    dispatchRunner(encodedQty, routeId) {
      if (this.selectedOrderId === null) return;
      const order = this.orders.find((o) => o.id === this.selectedOrderId && !o.inTransit);
      if (!order) return;
      const routes = this.buildRouteOptions(order.from, order.to);
      const chosen = routes.find((r) => r.id === routeId);
      if (!chosen || chosen.blocked) return;
      order.inTransit = true;
      this.totalDispatches++;
      this.selectedOrderId = null;
      this.highlightedRouteEdgeIds = [];
      const exact = encodedQty === order.targetQty;
      const speedBoost = exact ? 1.25 : 0.92;
      const startPos = this.getNodePos(order.from);
      let sprite;
      if (this.chasquiHasAnim) {
        sprite = this.add.sprite(startPos.x, startPos.y, "chasqui_run__f000").setOrigin(this.chasquiOrigin[0], this.chasquiOrigin[1]).setDepth(14).play("chasqui_run");
      } else {
        sprite = this.add.sprite(startPos.x, startPos.y, "chasqui_idle").setOrigin(0.5, 0.9).setDepth(14);
      }
      const badge = this.add.container(startPos.x, startPos.y - 82).setDepth(15);
      const pill = this.add.graphics();
      pill.fillStyle(exact ? 1985851 : 6040610, 0.92);
      pill.lineStyle(1.5, exact ? 8319657 : 16044666, 1);
      pill.fillRoundedRect(-28, -12, 56, 22, 6);
      pill.strokeRoundedRect(-28, -12, 56, 22, 6);
      const icon = this.add.image(-16, -1, "resources", RESOURCE_INFO[order.resource].frame).setScale(0.08);
      const qtyTxt = this.add.text(8, -1, String(encodedQty), {
        fontFamily: "VarelaUI, sans-serif",
        fontSize: "12px",
        color: "#f5ebd6"
      }).setOrigin(0.5, 0.5);
      badge.add([pill, icon, qtyTxt]);
      const runner = {
        id: this.nextRunnerId++,
        orderId: order.id,
        from: order.from,
        to: order.to,
        resource: order.resource,
        targetQty: order.targetQty,
        encodedQty,
        routeNodes: chosen.nodes,
        routeEdgeIds: chosen.edgeIds,
        segmentIndex: 0,
        segmentProgress: 0,
        speedBoost,
        sprite,
        badge
      };
      this.runners.push(runner);
      sound.play("conch", 0.72);
      if (navigator.vibrate) navigator.vibrate(18);
      this.syncHud();
    }
    completeDelivery(runner) {
      const destPos = this.getNodePos(runner.to);
      runner.sprite?.destroy();
      runner.badge?.destroy();
      const idx = this.orders.findIndex((o) => o.id === runner.orderId);
      if (idx !== -1) this.orders.splice(idx, 1);
      const exact = runner.encodedQty === runner.targetQty;
      const diff = runner.encodedQty - runner.targetQty;
      if (exact) {
        this.accurateDeliveries++;
        this.deliveriesCompleted++;
        this.seasonDeliveries++;
        this.streak++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        const reserveBoost = 28 + Math.min(10, this.streak * 2);
        this.reserves[runner.to] = Math.min(100, this.reserves[runner.to] + reserveBoost);
        this.reserves[runner.from] = Math.min(100, this.reserves[runner.from] + 6);
        const pts = 150 + this.streak * 35 + this.seasonIndex * 40;
        this.score += pts;
        this.checkHighScore();
        sound.play("deliver_ok", 0.8);
        this.spawnFloatingText(destPos.x, destPos.y - 48, `+${pts} \xB7 Exact Quipu!`, "#7ef2a9");
        this.hud.showToast(
          `Exact Quipu (${runner.targetQty}) delivered to ${MAP_NODES[runner.to].shortName}! +${reserveBoost}% Food`,
          "good"
        );
        if (this.streak >= 2 && !this.unlockedShortcuts.has("secret_ridge")) {
          this.unlockedShortcuts.add("secret_ridge");
          sound.play("unlock", 0.82);
          this.hud.showToast("Secret Shortcut Unlocked: High Ridge Trail (Coast \u2194 N. Tambo)!", "good");
        } else if (this.streak >= 4 && !this.unlockedShortcuts.has("secret_condor")) {
          this.unlockedShortcuts.add("secret_condor");
          sound.play("unlock", 0.82);
          this.hud.showToast("Secret Shortcut Unlocked: Condor Pass (S. Tambo \u2194 Highlands)!", "good");
        }
        const season = this.getCurrentSeason();
        if (this.seasonDeliveries >= season.targetDeliveries) {
          if (!this.endlessMode && this.seasonIndex >= SEASONS.length - 1) {
            this.triggerEnd(
              true,
              `You mastered the Qhapaq \xD1an through all 5 seasons with ${this.getAccuracyPct()}% Quipu accuracy!`
            );
            return;
          }
          this.seasonIndex++;
          this.seasonDeliveries = 0;
          const nextSeason = this.getCurrentSeason();
          sound.play("unlock", 0.85);
          this.hud.showToast(
            `Season ${nextSeason.season}: ${nextSeason.name} \u2014 ${nextSeason.elNinoNote}`,
            nextSeason.isElNino ? "warn" : "info"
          );
        }
      } else {
        this.streak = 0;
        this.deliveriesCompleted++;
        const absErr = Math.abs(diff);
        if (diff < 0) {
          const partial = absErr <= 20 ? 11 : 5;
          this.reserves[runner.to] = Math.min(100, this.reserves[runner.to] + partial);
          this.score = Math.max(0, this.score + 20);
          this.spawnFloatingText(destPos.x, destPos.y - 48, `Short by ${absErr}!`, "#ff9c90");
          this.hud.showToast(
            `Quipu Misread! Tied ${runner.encodedQty} instead of ${runner.targetQty} (${absErr} short \u2014 weak relief).`,
            "warn"
          );
        } else {
          const waste = Math.min(18, Math.max(8, Math.round(absErr / 8)));
          this.reserves[runner.to] = Math.min(100, this.reserves[runner.to] + 14);
          this.reserves[runner.from] = Math.max(0, this.reserves[runner.from] - waste);
          this.spawnFloatingText(destPos.x, destPos.y - 48, `Over by ${absErr}!`, "#f4d27a");
          this.hud.showToast(
            `Quipu Over-tallied (${runner.encodedQty} vs ${runner.targetQty})! Wasted ${waste}% at ${MAP_NODES[runner.from].shortName}.`,
            "warn"
          );
        }
        sound.play("deliver_bad", 0.78);
      }
      this.syncHud();
    }
    spawnFloatingText(x, y, text, color) {
      const label = this.add.text(x, y, text, {
        fontFamily: "SpectralTitle, Georgia, serif",
        fontSize: "18px",
        color,
        stroke: "#131b32",
        strokeThickness: 4
      }).setOrigin(0.5, 0.5).setDepth(25);
      this.tweens.add({
        targets: label,
        y: y - 34,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.Out",
        onComplete: () => label.destroy()
      });
    }
    checkHighScore() {
      if (this.score > this.highScore) {
        this.highScore = this.score;
        void saveState("andean_quipu_high_score", this.highScore);
      }
    }
    triggerEnd(victory, reason) {
      this.screenState = victory ? "victory" : "gameover";
      this.checkHighScore();
      this.hud.showEndScreen(victory, this.getSnapshot(), reason);
      if (victory) {
        sound.play("unlock", 0.9);
      } else {
        sound.play("famine_warn", 0.9);
      }
    }
    redrawMapOverlays() {
      this.roadGraphics.clear();
      this.hazardGraphics.clear();
      for (const edge of ROAD_EDGES) {
        if (edge.isSecret && !this.unlockedShortcuts.has(edge.id)) continue;
        const p0 = this.getNodePos(edge.from);
        const p1 = this.getEdgeControlPoint(edge.id);
        const p2 = this.getNodePos(edge.to);
        const isHighlighted = this.highlightedRouteEdgeIds.includes(edge.id);
        const isCollapsed = this.collapsedBridges.has(edge.id);
        const isFogged = this.foggedEdges.has(edge.id);
        const curve = new import_phaser2.default.Curves.QuadraticBezier(
          new import_phaser2.default.Math.Vector2(p0.x, p0.y),
          new import_phaser2.default.Math.Vector2(p1.x, p1.y),
          new import_phaser2.default.Math.Vector2(p2.x, p2.y)
        );
        const sway = edge.isBridge && !isCollapsed ? Math.sin(this.simTime * 3.4) * 3.5 : 0;
        const swayCurve = new import_phaser2.default.Curves.QuadraticBezier(
          new import_phaser2.default.Math.Vector2(p0.x, p0.y),
          new import_phaser2.default.Math.Vector2(p1.x, p1.y + sway),
          new import_phaser2.default.Math.Vector2(p2.x, p2.y)
        );
        if (isCollapsed) {
          this.roadGraphics.lineStyle(6, 8003864, 0.75);
          swayCurve.draw(this.roadGraphics, 24);
          const mid = swayCurve.getPoint(0.5);
          const rem = this.collapsedBridges.get(edge.id) ?? 0;
          const repairPct = 1 - rem / 14;
          this.hazardGraphics.fillStyle(2822672, 0.92);
          this.hazardGraphics.fillCircle(mid.x, mid.y, 18);
          this.hazardGraphics.lineStyle(3, 16739159, 1);
          this.hazardGraphics.strokeCircle(mid.x, mid.y, 18);
          this.hazardGraphics.lineStyle(3, 16044666, 1);
          this.hazardGraphics.beginPath();
          this.hazardGraphics.arc(
            mid.x,
            mid.y,
            22,
            -Math.PI / 2,
            -Math.PI / 2 + Math.PI * 2 * repairPct,
            false
          );
          this.hazardGraphics.strokePath();
          this.hazardGraphics.lineStyle(3, 16751760, 1);
          this.hazardGraphics.lineBetween(mid.x - 7, mid.y - 7, mid.x + 7, mid.y + 7);
          this.hazardGraphics.lineBetween(mid.x + 7, mid.y - 7, mid.x - 7, mid.y + 7);
        } else {
          const outerColor = isHighlighted ? 16044666 : edge.isSecret ? 2923419 : edge.isBridge ? 7029795 : 3880238;
          const innerColor = isHighlighted ? 16774084 : edge.isSecret ? 8319720 : edge.isBridge ? 13935449 : 14470065;
          this.roadGraphics.lineStyle(isHighlighted ? 11 : 8, outerColor, 0.9);
          swayCurve.draw(this.roadGraphics, 28);
          this.roadGraphics.lineStyle(isHighlighted ? 5 : 4, innerColor, 0.95);
          swayCurve.draw(this.roadGraphics, 28);
          if (edge.isBridge) {
            this.roadGraphics.lineStyle(2, 6043416, 0.9);
            for (let s = 1; s <= 7; s++) {
              const pt = swayCurve.getPoint(s / 8);
              this.roadGraphics.lineBetween(pt.x, pt.y - 6, pt.x, pt.y + 6);
            }
          }
        }
        if (isFogged) {
          const puffs = this.fogPuffs.filter((p) => p.edgeId === edge.id);
          for (const puff of puffs) {
            const pt = curve.getPoint(puff.x);
            const driftX = Math.sin(this.simTime * 1.1 + puff.phase) * 10;
            const driftY = Math.cos(this.simTime * 0.8 + puff.phase) * 6;
            this.hazardGraphics.fillStyle(14214901, 0.44);
            this.hazardGraphics.fillCircle(pt.x + driftX, pt.y + puff.y + driftY, puff.r);
          }
        }
      }
      const pulse = 1 + Math.sin(this.simTime * 5.2) * 0.08;
      for (const z of ZONE_IDS) {
        const vis = this.stations.get(z);
        if (!vis) continue;
        const pct = import_phaser2.default.Math.Clamp(this.reserves[z] / 100, 0, 1);
        vis.reserveBar.clear();
        vis.reserveBar.fillStyle(725280, 0.85);
        vis.reserveBar.fillRoundedRect(-44, 44, 88, 6, 3);
        const barColor = pct <= 0.25 ? 14698552 : pct <= 0.5 ? 14853944 : 6219412;
        vis.reserveBar.fillStyle(barColor, 1);
        vis.reserveBar.fillRoundedRect(-44, 44, Math.max(4, 88 * pct), 6, 3);
        const waitingOrder = this.orders.find((o) => !o.inTransit && o.to === z);
        if (waitingOrder && this.screenState === "playing") {
          vis.orderBadge.setVisible(true);
          vis.orderBadge.setScale(pulse);
          vis.orderBadgeText.setText(`${waitingOrder.targetQty}`);
          vis.orderBadgeBg.clear();
          const isUrgent = waitingOrder.urgent || waitingOrder.timeLeft <= 12;
          vis.orderBadgeBg.fillStyle(isUrgent ? 13122091 : 13128242, 0.96);
          vis.orderBadgeBg.lineStyle(2, 16044666, 1);
          vis.orderBadgeBg.fillRoundedRect(-30, -15, 60, 30, 8);
          vis.orderBadgeBg.strokeRoundedRect(-30, -15, 60, 30, 8);
        } else {
          vis.orderBadge.setVisible(false);
        }
      }
    }
    getAccuracyPct() {
      if (this.deliveriesCompleted === 0) return 100;
      return Math.round(this.accurateDeliveries / this.deliveriesCompleted * 100);
    }
    getSnapshot() {
      const season = this.getCurrentSeason();
      const minReserve = Math.min(this.reserves.coast, this.reserves.terraces, this.reserves.highlands);
      return {
        screen: this.screenState,
        score: this.score,
        highScore: this.highScore,
        season: season.season,
        seasonName: season.name,
        isElNino: season.isElNino,
        deliveriesCompleted: this.deliveriesCompleted,
        seasonDeliveries: this.seasonDeliveries,
        seasonTarget: season.targetDeliveries,
        accurateDeliveries: this.accurateDeliveries,
        totalDispatches: this.totalDispatches,
        accuracyPct: this.getAccuracyPct(),
        streak: this.streak,
        bestStreak: this.bestStreak,
        reserves: {
          coast: Math.round(this.reserves.coast),
          terraces: Math.round(this.reserves.terraces),
          highlands: Math.round(this.reserves.highlands)
        },
        activeOrdersCount: this.orders.filter((o) => !o.inTransit).length,
        activeRunnersCount: this.runners.length,
        unlockedShortcuts: Array.from(this.unlockedShortcuts),
        lives: Math.ceil(minReserve / 34),
        player: {
          x: Math.round(this.getNodePos("terraces").x),
          y: Math.round(this.getNodePos("terraces").y)
        }
      };
    }
    syncHud() {
      this.hud.updateHud(this.getSnapshot(), this.orders);
    }
    setPaused(paused) {
      this.paused = paused;
    }
    openFirstWaitingOrder() {
      const first = this.orders.find((o) => !o.inTransit);
      if (first) this.openOrderInQuipu(first.id);
    }
    dispatchOpenOrderForTest(exact = true) {
      if (this.selectedOrderId === null) {
        this.openFirstWaitingOrder();
      }
      const ord = this.orders.find((o) => o.id === this.selectedOrderId);
      if (!ord) return;
      this.hud.setEncodedDigitsForTest(exact ? ord.targetQty : Math.max(0, ord.targetQty - 10));
      this.hud.triggerDispatch();
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const config = {
      type: import_phaser3.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#131b32",
      scale: {
        mode: import_phaser3.default.Scale.RESIZE,
        autoCenter: import_phaser3.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [BootScene, GameScene]
    };
    const game = new import_phaser3.default.Game(config);
    const getScene = () => {
      const s = game.scene.getScene("GameScene");
      return s && s.scene.isActive() ? s : null;
    };
    const handle = {
      get state() {
        const s = getScene();
        if (s) return s.getSnapshot();
        return {
          screen: "title",
          score: 0,
          highScore: 0,
          season: 1,
          seasonName: "Harvest Equilibrium",
          isElNino: false,
          deliveriesCompleted: 0,
          seasonDeliveries: 0,
          seasonTarget: 3,
          accurateDeliveries: 0,
          totalDispatches: 0,
          accuracyPct: 100,
          streak: 0,
          bestStreak: 0,
          reserves: { coast: 82, terraces: 82, highlands: 82 },
          activeOrdersCount: 0,
          activeRunnersCount: 0,
          unlockedShortcuts: [],
          lives: 3,
          player: { x: 640, y: 360 }
        };
      },
      sim(seconds) {
        const s = getScene();
        if (!s) return;
        const steps = Math.max(1, Math.ceil(seconds / 0.05));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          s.stepSimulation(dt);
        }
      },
      pause() {
        getScene()?.setPaused(true);
      },
      resume() {
        getScene()?.setPaused(false);
      },
      startGame() {
        getScene()?.startGame();
      },
      openFirstOrder() {
        getScene()?.openFirstWaitingOrder();
      },
      dispatchCurrentOrder(exact = true) {
        getScene()?.dispatchOpenOrderForTest(exact);
      }
    };
    window.game = handle;
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXZiek1GRi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvQm9vdFNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvR2FtZVNjZW5lLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL2RhdGEvd29ybGRDb25maWcudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvc3lzdGVtcy9zb3VuZC50cyIsICIuLi9zcmMvc3lzdGVtcy9odWRDb250cm9sbGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEJvb3RTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0Jvb3RTY2VuZSc7XG5pbXBvcnQgeyBHYW1lU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9HYW1lU2NlbmUnO1xuaW1wb3J0IHsgR2FtZUhhbmRsZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5hc3luYyBmdW5jdGlvbiBib290c3RyYXAoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBmb250IGxvYWQgZXJyb3JzIGluIGhlYWRsZXNzIGVudmlyb25tZW50c1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxMzFiMzInLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtCb290U2NlbmUsIEdhbWVTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIGNvbnN0IGdldFNjZW5lID0gKCk6IEdhbWVTY2VuZSB8IG51bGwgPT4ge1xuICAgIGNvbnN0IHMgPSBnYW1lLnNjZW5lLmdldFNjZW5lKCdHYW1lU2NlbmUnKTtcbiAgICByZXR1cm4gcyAmJiBzLnNjZW5lLmlzQWN0aXZlKCkgPyAocyBhcyBHYW1lU2NlbmUpIDogbnVsbDtcbiAgfTtcblxuICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcyA9IGdldFNjZW5lKCk7XG4gICAgICBpZiAocykgcmV0dXJuIHMuZ2V0U25hcHNob3QoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogJ3RpdGxlJyBhcyBjb25zdCxcbiAgICAgICAgc2NvcmU6IDAsXG4gICAgICAgIGhpZ2hTY29yZTogMCxcbiAgICAgICAgc2Vhc29uOiAxLFxuICAgICAgICBzZWFzb25OYW1lOiAnSGFydmVzdCBFcXVpbGlicml1bScsXG4gICAgICAgIGlzRWxOaW5vOiBmYWxzZSxcbiAgICAgICAgZGVsaXZlcmllc0NvbXBsZXRlZDogMCxcbiAgICAgICAgc2Vhc29uRGVsaXZlcmllczogMCxcbiAgICAgICAgc2Vhc29uVGFyZ2V0OiAzLFxuICAgICAgICBhY2N1cmF0ZURlbGl2ZXJpZXM6IDAsXG4gICAgICAgIHRvdGFsRGlzcGF0Y2hlczogMCxcbiAgICAgICAgYWNjdXJhY3lQY3Q6IDEwMCxcbiAgICAgICAgc3RyZWFrOiAwLFxuICAgICAgICBiZXN0U3RyZWFrOiAwLFxuICAgICAgICByZXNlcnZlczogeyBjb2FzdDogODIsIHRlcnJhY2VzOiA4MiwgaGlnaGxhbmRzOiA4MiB9LFxuICAgICAgICBhY3RpdmVPcmRlcnNDb3VudDogMCxcbiAgICAgICAgYWN0aXZlUnVubmVyc0NvdW50OiAwLFxuICAgICAgICB1bmxvY2tlZFNob3J0Y3V0czogW10sXG4gICAgICAgIGxpdmVzOiAzLFxuICAgICAgICBwbGF5ZXI6IHsgeDogNjQwLCB5OiAzNjAgfSxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgICBjb25zdCBzID0gZ2V0U2NlbmUoKTtcbiAgICAgIGlmICghcykgcmV0dXJuO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLmNlaWwoc2Vjb25kcyAvIDAuMDUpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKTogdm9pZCB7XG4gICAgICBnZXRTY2VuZSgpPy5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKTogdm9pZCB7XG4gICAgICBnZXRTY2VuZSgpPy5zZXRQYXVzZWQoZmFsc2UpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgICAgZ2V0U2NlbmUoKT8uc3RhcnRHYW1lKCk7XG4gICAgfSxcbiAgICBvcGVuRmlyc3RPcmRlcigpOiB2b2lkIHtcbiAgICAgIGdldFNjZW5lKCk/Lm9wZW5GaXJzdFdhaXRpbmdPcmRlcigpO1xuICAgIH0sXG4gICAgZGlzcGF0Y2hDdXJyZW50T3JkZXIoZXhhY3QgPSB0cnVlKTogdm9pZCB7XG4gICAgICBnZXRTY2VuZSgpPy5kaXNwYXRjaE9wZW5PcmRlckZvclRlc3QoZXhhY3QpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGlmIChjYW52YXMpIHtcbiAgICAgIGNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSk7XG4gICAgfVxuICB9KTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5cbmV4cG9ydCBjbGFzcyBCb290U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0Jvb3RTY2VuZScgfSk7XG4gIH1cblxuICBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnYW5kZWFuX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvYW5kZWFuX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3FvbGxxYV9jb2FzdCcsICdhc3NldHMvc3ByaXRlcy9xb2xscWFfY29hc3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdxb2xscWFfdGVycmFjZXMnLCAnYXNzZXRzL3Nwcml0ZXMvcW9sbHFhX3RlcnJhY2VzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncW9sbHFhX2hpZ2hsYW5kcycsICdhc3NldHMvc3ByaXRlcy9xb2xscWFfaGlnaGxhbmRzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGFtYm9fc3RhdGlvbicsICdhc3NldHMvc3ByaXRlcy90YW1ib19zdGF0aW9uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2hhc3F1aV9pZGxlJywgJ2Fzc2V0cy9jaGFzcXVpX2lkbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdyZXNvdXJjZXMnLCAnYXNzZXRzL3Nwcml0ZXMvcmVzb3VyY2VzX3NoZWV0XzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIH0pO1xuICAgIC8vIEFuaW1hdGVkIGNoYXNxdWkgcnVubmVyIHBhY2sgZ2VuZXJhdGVkIHZpYSB2aWRlby1hbmltYXRpb25cbiAgICB0aGlzLmxvYWQucGFjaygnY2hhc3F1aV9ydW5fcGFjaycsICdhc3NldHMvY2hhc3F1aV9ydW4vcGFjay5qc29uJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZS5zdGFydCgnR2FtZVNjZW5lJyk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHtcbiAgQ0FORElEQVRFX1BBVEhTLFxuICBnZXRFZGdlQnlJZCxcbiAgTUFQX05PREVTLFxuICBSRVNPVVJDRV9JTkZPLFxuICBST0FEX0VER0VTLFxuICBTRUFTT05TLFxuICBaT05FX0lEUyxcbn0gZnJvbSAnLi4vZGF0YS93b3JsZENvbmZpZyc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi4vc3lzdGVtcy9odWRDb250cm9sbGVyJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi4vc3lzdGVtcy9zb3VuZCc7XG5pbXBvcnQge1xuICBBY3RpdmVSdW5uZXIsXG4gIEdhbWVTdGF0ZVNuYXBzaG90LFxuICBOb2RlSWQsXG4gIFJvdXRlT3B0aW9uLFxuICBTY3JlZW5TdGF0ZSxcbiAgU2Vhc29uQ29uZmlnLFxuICBUcmFkZU9yZGVyLFxuICBab25lSWQsXG59IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFN0YXRpb25WaXN1YWwge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBvcmRlckJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBvcmRlckJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG9yZGVyQmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICByZXNlcnZlQmFyOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGh1ZCE6IEh1ZENvbnRyb2xsZXI7XG5cbiAgLy8gTGF5b3V0IHRyYW5zZm9ybSBmb3IgdGhlIDIwNDh4MTAyNCBtYXBcbiAgcHJpdmF0ZSBtYXBCZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBtYXBMZWZ0ID0gMDtcbiAgcHJpdmF0ZSBtYXBUb3AgPSAwO1xuICBwcml2YXRlIG1hcFcgPSAxMjgwO1xuICBwcml2YXRlIG1hcEggPSA2NDA7XG5cbiAgLy8gRHluYW1pYyBtYXAgZ3JhcGhpY3MgbGF5ZXJzXG4gIHByaXZhdGUgcm9hZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGhhemFyZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHN0YXRpb25zID0gbmV3IE1hcDxOb2RlSWQsIFN0YXRpb25WaXN1YWw+KCk7XG4gIHByaXZhdGUgZm9nUHVmZnM6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHI6IG51bWJlcjsgcGhhc2U6IG51bWJlcjsgZWRnZUlkOiBzdHJpbmcgfVtdID0gW107XG5cbiAgLy8gQ2hhc3F1aSBhbmltYXRpb24gbWV0YWRhdGEgZnJvbSBhbmltYXRpb24uanNvblxuICBwcml2YXRlIGNoYXNxdWlIYXNBbmltID0gZmFsc2U7XG4gIHByaXZhdGUgY2hhc3F1aU9yaWdpbjogW251bWJlciwgbnVtYmVyXSA9IFswLjUsIDAuOTJdO1xuICBwcml2YXRlIGNoYXNxdWlDeWNsZVNlYyA9IDAuNjU7XG4gIHByaXZhdGUgY2hhc3F1aVN0cmlkZUhlaWdodHMgPSAxLjg7XG5cbiAgLy8gQ29yZSBzaW11bGF0aW9uIHN0YXRlXG4gIHByaXZhdGUgc2NyZWVuU3RhdGU6IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBlbmRsZXNzTW9kZSA9IGZhbHNlO1xuICBwcml2YXRlIHNpbVRpbWUgPSAwO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBoaWdoU2NvcmUgPSAwO1xuICBwcml2YXRlIHNlYXNvbkluZGV4ID0gMDtcbiAgcHJpdmF0ZSBzZWFzb25EZWxpdmVyaWVzID0gMDtcbiAgcHJpdmF0ZSBkZWxpdmVyaWVzQ29tcGxldGVkID0gMDtcbiAgcHJpdmF0ZSBhY2N1cmF0ZURlbGl2ZXJpZXMgPSAwO1xuICBwcml2YXRlIHRvdGFsRGlzcGF0Y2hlcyA9IDA7XG4gIHByaXZhdGUgc3RyZWFrID0gMDtcbiAgcHJpdmF0ZSBiZXN0U3RyZWFrID0gMDtcbiAgcHJpdmF0ZSByZXNlcnZlczogUmVjb3JkPFpvbmVJZCwgbnVtYmVyPiA9IHsgY29hc3Q6IDgyLCB0ZXJyYWNlczogODIsIGhpZ2hsYW5kczogODIgfTtcbiAgcHJpdmF0ZSB1bmxvY2tlZFNob3J0Y3V0cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuXG4gIHByaXZhdGUgb3JkZXJzOiBUcmFkZU9yZGVyW10gPSBbXTtcbiAgcHJpdmF0ZSBuZXh0T3JkZXJJZCA9IDE7XG4gIHByaXZhdGUgb3JkZXJTcGF3blRpbWVyID0gMS41O1xuICBwcml2YXRlIHNlbGVjdGVkT3JkZXJJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaGlnaGxpZ2h0ZWRSb3V0ZUVkZ2VJZHM6IHN0cmluZ1tdID0gW107XG5cbiAgcHJpdmF0ZSBydW5uZXJzOiBBY3RpdmVSdW5uZXJbXSA9IFtdO1xuICBwcml2YXRlIG5leHRSdW5uZXJJZCA9IDE7XG5cbiAgLy8gSGF6YXJkczogZWRnZUlkIC0+IHJlbWFpbmluZyBzZWNvbmRzXG4gIHByaXZhdGUgY29sbGFwc2VkQnJpZGdlcyA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG4gIHByaXZhdGUgZm9nZ2VkRWRnZXMgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuICBwcml2YXRlIGhhemFyZFJvbGxUaW1lciA9IDg7XG4gIHByaXZhdGUgZmFtaW5lV2FybkNvb2xkb3duID0gMDtcblxuICBwcml2YXRlIGJvdW5kUmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0dhbWVTY2VuZScgfSk7XG4gIH1cblxuICBpbml0KCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbmRsZXNzTW9kZSA9IGZhbHNlO1xuICAgIHRoaXMuc2ltVGltZSA9IDA7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5zZWFzb25JbmRleCA9IDA7XG4gICAgdGhpcy5zZWFzb25EZWxpdmVyaWVzID0gMDtcbiAgICB0aGlzLmRlbGl2ZXJpZXNDb21wbGV0ZWQgPSAwO1xuICAgIHRoaXMuYWNjdXJhdGVEZWxpdmVyaWVzID0gMDtcbiAgICB0aGlzLnRvdGFsRGlzcGF0Y2hlcyA9IDA7XG4gICAgdGhpcy5zdHJlYWsgPSAwO1xuICAgIHRoaXMuYmVzdFN0cmVhayA9IDA7XG4gICAgdGhpcy5yZXNlcnZlcyA9IHsgY29hc3Q6IDgyLCB0ZXJyYWNlczogODIsIGhpZ2hsYW5kczogODIgfTtcbiAgICB0aGlzLnVubG9ja2VkU2hvcnRjdXRzLmNsZWFyKCk7XG4gICAgdGhpcy5vcmRlcnMgPSBbXTtcbiAgICB0aGlzLnJ1bm5lcnMgPSBbXTtcbiAgICB0aGlzLmNvbGxhcHNlZEJyaWRnZXMuY2xlYXIoKTtcbiAgICB0aGlzLmZvZ2dlZEVkZ2VzLmNsZWFyKCk7XG4gICAgdGhpcy5zZWxlY3RlZE9yZGVySWQgPSBudWxsO1xuICAgIHRoaXMuaGlnaGxpZ2h0ZWRSb3V0ZUVkZ2VJZHMgPSBbXTtcbiAgICB0aGlzLm5leHRPcmRlcklkID0gMTtcbiAgICB0aGlzLm5leHRSdW5uZXJJZCA9IDE7XG4gICAgdGhpcy5vcmRlclNwYXduVGltZXIgPSAxLjI7XG4gICAgdGhpcy5oYXphcmRSb2xsVGltZXIgPSA5O1xuICAgIHRoaXMuZmFtaW5lV2FybkNvb2xkb3duID0gMDtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICAvLyBMb2FkIHBlcnNpc3RlbnQgaGlnaCBzY29yZSBzYWZlbHlcbiAgICB2b2lkIGxvYWRTdGF0ZTxudW1iZXI+KCdhbmRlYW5fcXVpcHVfaGlnaF9zY29yZScsIDApLnRoZW4oKHZhbCkgPT4ge1xuICAgICAgaWYgKE51bWJlci5pc0Zpbml0ZSh2YWwpICYmIHZhbCA+IHRoaXMuaGlnaFNjb3JlKSB7XG4gICAgICAgIHRoaXMuaGlnaFNjb3JlID0gdmFsO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUmVhZCBhbmltYXRpb24gbWV0YWRhdGEgaWYgcGFjayBsb2FkZWRcbiAgICBjb25zdCBhbmltTWV0YSA9IHRoaXMuY2FjaGUuanNvbi5nZXQoJ2NoYXNxdWlfcnVuX19hbmltcycpIGFzXG4gICAgICB8IHsgb3JpZ2luPzogW251bWJlciwgbnVtYmVyXTsgY3ljbGVTZWNvbmRzPzogbnVtYmVyOyBzdHJpZGVIZWlnaHRzPzogbnVtYmVyIH1cbiAgICAgIHwgdW5kZWZpbmVkO1xuICAgIGlmICh0aGlzLmFuaW1zLmV4aXN0cygnY2hhc3F1aV9ydW4nKSkge1xuICAgICAgdGhpcy5jaGFzcXVpSGFzQW5pbSA9IHRydWU7XG4gICAgICBpZiAoQXJyYXkuaXNBcnJheShhbmltTWV0YT8ub3JpZ2luKSAmJiBhbmltTWV0YS5vcmlnaW4ubGVuZ3RoID09PSAyKSB7XG4gICAgICAgIHRoaXMuY2hhc3F1aU9yaWdpbiA9IGFuaW1NZXRhLm9yaWdpbjtcbiAgICAgIH1cbiAgICAgIGlmICh0eXBlb2YgYW5pbU1ldGE/LmN5Y2xlU2Vjb25kcyA9PT0gJ251bWJlcicgJiYgYW5pbU1ldGEuY3ljbGVTZWNvbmRzID4gMCkge1xuICAgICAgICB0aGlzLmNoYXNxdWlDeWNsZVNlYyA9IGFuaW1NZXRhLmN5Y2xlU2Vjb25kcztcbiAgICAgIH1cbiAgICAgIGlmICh0eXBlb2YgYW5pbU1ldGE/LnN0cmlkZUhlaWdodHMgPT09ICdudW1iZXInICYmIGFuaW1NZXRhLnN0cmlkZUhlaWdodHMgPiAwKSB7XG4gICAgICAgIHRoaXMuY2hhc3F1aVN0cmlkZUhlaWdodHMgPSBhbmltTWV0YS5zdHJpZGVIZWlnaHRzO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEJhY2tncm91bmQgbWFwXG4gICAgdGhpcy5tYXBCZyA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdhbmRlYW5fbWFwJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFJvYWQgYW5kIGhhemFyZCBsYXllcnNcbiAgICB0aGlzLnJvYWRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy5oYXphcmRHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTgpO1xuXG4gICAgLy8gQnVpbGQgc3RhdGlvbiB2aXN1YWxzXG4gICAgdGhpcy5zdGF0aW9ucy5jbGVhcigpO1xuICAgIGZvciAoY29uc3Qgbm9kZSBvZiBPYmplY3QudmFsdWVzKE1BUF9OT0RFUykpIHtcbiAgICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMCk7XG5cbiAgICAgIC8vIFN1YnRsZSB3YXJtIHNoYWRvdyBlbGxpcHNlIHVuZGVyIHN0YXRpb25cbiAgICAgIGNvbnN0IHNoYWRvdyA9IHRoaXMuYWRkLmVsbGlwc2UoMCwgMjIsIDc0LCAyNiwgMHgwYjExMjAsIDAuNDQpO1xuICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgbm9kZS5zcHJpdGVLZXkpLnNldE9yaWdpbigwLjUsIDAuNik7XG4gICAgICBjb25zdCB0YXJnZXRTY2FsZSA9IG5vZGUuaXNRb2xscWEgPyAwLjM0IDogMC4yNTtcbiAgICAgIHNwcml0ZS5zZXRTY2FsZSh0YXJnZXRTY2FsZSk7XG5cbiAgICAgIC8vIFN0YXRpb24gbmFtZXBsYXRlIGJlbG93IHNwcml0ZVxuICAgICAgY29uc3QgcGxhdGVXID0gbm9kZS5pc1FvbGxxYSA/IDExNCA6IDkwO1xuICAgICAgY29uc3QgcGxhdGVCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBwbGF0ZUJnLmZpbGxTdHlsZSgweDEzMWIzMiwgMC44Nik7XG4gICAgICBwbGF0ZUJnLmxpbmVTdHlsZSgxLjUsIFBoYXNlci5EaXNwbGF5LkNvbG9yLkhleFN0cmluZ1RvQ29sb3Iobm9kZS5hY2NlbnRDb2xvcikuY29sb3IsIDAuOTUpO1xuICAgICAgcGxhdGVCZy5maWxsUm91bmRlZFJlY3QoLXBsYXRlVyAvIDIsIDI2LCBwbGF0ZVcsIG5vZGUuaXNRb2xscWEgPyAzMCA6IDIyLCA2KTtcbiAgICAgIHBsYXRlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLXBsYXRlVyAvIDIsIDI2LCBwbGF0ZVcsIG5vZGUuaXNRb2xscWEgPyAzMCA6IDIyLCA2KTtcblxuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCBub2RlLmlzUW9sbHFhID8gMzQgOiAzNywgbm9kZS5zaG9ydE5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWxUaXRsZSwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBub2RlLmlzUW9sbHFhID8gJzEzcHgnIDogJzExcHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2Y1ZWJkNicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgICBjb25zdCByZXNlcnZlQmFyID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgICAgLy8gUHVsc2luZyBvcmRlciBiYWRnZSBhYm92ZSBRb2xscWFcbiAgICAgIGNvbnN0IG9yZGVyQmFkZ2UgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgLTU2KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnN0IG9yZGVyQmFkZ2VCZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICBjb25zdCBvcmRlckJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsICcxNDUnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsVGl0bGUsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgICAgb3JkZXJCYWRnZS5hZGQoW29yZGVyQmFkZ2VCZywgb3JkZXJCYWRnZVRleHRdKTtcblxuICAgICAgY29udGFpbmVyLmFkZChbc2hhZG93LCBzcHJpdGUsIHBsYXRlQmcsIGxhYmVsLCByZXNlcnZlQmFyLCBvcmRlckJhZGdlXSk7XG5cbiAgICAgIC8vIE1ha2UgUW9sbHFhcyBjbGlja2FibGUgdG8gb3BlbiB0aGVpciB3YWl0aW5nIG9yZGVyXG4gICAgICBpZiAobm9kZS5pc1FvbGxxYSkge1xuICAgICAgICBzcHJpdGUuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgICBzcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLnNjcmVlblN0YXRlICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBtYXRjaGluZ09yZGVyID0gdGhpcy5vcmRlcnMuZmluZChcbiAgICAgICAgICAgIChvKSA9PiAhby5pblRyYW5zaXQgJiYgKG8udG8gPT09IG5vZGUuaWQgfHwgby5mcm9tID09PSBub2RlLmlkKSxcbiAgICAgICAgICApO1xuICAgICAgICAgIGlmIChtYXRjaGluZ09yZGVyKSB7XG4gICAgICAgICAgICBzb3VuZC5wbGF5KCd1aScsIDAuNjUpO1xuICAgICAgICAgICAgdGhpcy5vcGVuT3JkZXJJblF1aXB1KG1hdGNoaW5nT3JkZXIuaWQpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuc3RhdGlvbnMuc2V0KG5vZGUuaWQsIHtcbiAgICAgICAgY29udGFpbmVyLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIG9yZGVyQmFkZ2UsXG4gICAgICAgIG9yZGVyQmFkZ2VUZXh0LFxuICAgICAgICBvcmRlckJhZGdlQmcsXG4gICAgICAgIHJlc2VydmVCYXIsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBCdWlsZCBhbWJpZW50IGZvZyBwdWZmIHRlbXBsYXRlc1xuICAgIHRoaXMuZm9nUHVmZnMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IGVkZ2Ugb2YgUk9BRF9FREdFUykge1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgICAgdGhpcy5mb2dQdWZmcy5wdXNoKHtcbiAgICAgICAgICB4OiAwLjIgKyAoaSAvIDUpICogMC42LFxuICAgICAgICAgIHk6ICgoaSAlIDIpICogMiAtIDEpICogMTQsXG4gICAgICAgICAgcjogMjIgKyAoaSAlIDMpICogMTAsXG4gICAgICAgICAgcGhhc2U6IGkgKiAxLjE1LFxuICAgICAgICAgIGVkZ2VJZDogZWRnZS5pZCxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQmluZCBIVUQgY29udHJvbGxlclxuICAgIHRoaXMuaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoe1xuICAgICAgb25TdGFydEdhbWU6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICBvblJlc3RhcnRHYW1lOiAoKSA9PiB0aGlzLnJlc3RhcnRHYW1lKCksXG4gICAgICBvbkNvbnRpbnVlRW5kbGVzczogKCkgPT4gdGhpcy5jb250aW51ZUVuZGxlc3MoKSxcbiAgICAgIG9uU2VsZWN0T3JkZXI6IChvcmRlcklkKSA9PiB0aGlzLm9wZW5PcmRlckluUXVpcHUob3JkZXJJZCksXG4gICAgICBvbkNsb3NlUXVpcHU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZE9yZGVySWQgPSBudWxsO1xuICAgICAgICB0aGlzLmhpZ2hsaWdodGVkUm91dGVFZGdlSWRzID0gW107XG4gICAgICB9LFxuICAgICAgb25TZWxlY3RSb3V0ZTogKHJvdXRlSWQpID0+IHRoaXMuaGlnaGxpZ2h0Um91dGUocm91dGVJZCksXG4gICAgICBvbkRpc3BhdGNoOiAoZW5jb2RlZFF0eSwgcm91dGVJZCkgPT4gdGhpcy5kaXNwYXRjaFJ1bm5lcihlbmNvZGVkUXR5LCByb3V0ZUlkKSxcbiAgICAgIG9uUGF1c2VDaGFuZ2U6IChwYXVzZWQpID0+IHtcbiAgICAgICAgdGhpcy5wYXVzZWQgPSBwYXVzZWQ7XG4gICAgICB9LFxuICAgIH0pO1xuXG4gICAgdGhpcy5odWQuc2hvd1RpdGxlKCk7XG5cbiAgICAvLyBJbml0aWFsIHJlc3BvbnNpdmUgbGF5b3V0ICsgcmVzaXplIGxpc3RlbmVyXG4gICAgdGhpcy5sYXlvdXRXb3JsZCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIgPSAoc2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRXb3JsZChzaXplLndpZHRoLCBzaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLmJvdW5kUmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLmJvdW5kUmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5ib3VuZFJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgdGhpcy5odWQuZGVzdHJveSgpO1xuICAgIH0pO1xuXG4gICAgLy8gRHJhdyBpbml0aWFsIHdvcmxkIHJvYWRzIGZvciBsaXZlIGFuaW1hdGVkIHRpdGxlIGJhY2tkcm9wXG4gICAgdGhpcy5yZWRyYXdNYXBPdmVybGF5cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRXb3JsZCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgbWFwQXNwZWN0ID0gMjA0OCAvIDEwMjQ7XG4gICAgY29uc3Qgdmlld0FzcGVjdCA9IHZpZXdXIC8gTWF0aC5tYXgoMSwgdmlld0gpO1xuXG4gICAgLy8gRmlsbCB2aWV3cG9ydCBjbGVhbmx5IHNvIHRoZSBBbmRlYW4gdGVycmFpbiBjb3ZlcnMgdGhlIHNjcmVlbiB3aXRoIHplcm8gYmxhY2sgYmFyc1xuICAgIGlmICh2aWV3QXNwZWN0ID4gbWFwQXNwZWN0KSB7XG4gICAgICB0aGlzLm1hcFcgPSB2aWV3VztcbiAgICAgIHRoaXMubWFwSCA9IHZpZXdXIC8gbWFwQXNwZWN0O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLm1hcEggPSB2aWV3SDtcbiAgICAgIHRoaXMubWFwVyA9IHZpZXdIICogbWFwQXNwZWN0O1xuICAgIH1cblxuICAgIHRoaXMubWFwQmcuc2V0UG9zaXRpb24odmlld1cgLyAyLCB2aWV3SCAvIDIpO1xuICAgIHRoaXMubWFwQmcuc2V0RGlzcGxheVNpemUodGhpcy5tYXBXLCB0aGlzLm1hcEgpO1xuXG4gICAgLy8gS2VlcCBwbGF5YWJsZSBub2RlIGJvdW5kcyBjb21mb3J0YWJseSBpbnNpZGUgdmlzaWJsZSB2aWV3cG9ydCBzYWZlIG1hcmdpbnNcbiAgICBjb25zdCBwYWRYID0gTWF0aC5tYXgoNTgsIHZpZXdXICogMC4wOCk7XG4gICAgY29uc3QgcGFkVG9wID0gTWF0aC5tYXgoODIsIHZpZXdIICogMC4xNik7XG4gICAgY29uc3QgcGFkQm90dG9tID0gTWF0aC5tYXgoODIsIHZpZXdIICogMC4xNyk7XG4gICAgdGhpcy5tYXBMZWZ0ID0gcGFkWDtcbiAgICB0aGlzLm1hcFRvcCA9IHBhZFRvcDtcbiAgICBjb25zdCBwbGF5VyA9IE1hdGgubWF4KDI0MCwgdmlld1cgLSBwYWRYICogMik7XG4gICAgY29uc3QgcGxheUggPSBNYXRoLm1heCgxODAsIHZpZXdIIC0gcGFkVG9wIC0gcGFkQm90dG9tKTtcblxuICAgIGNvbnN0IHNwcml0ZVNjYWxlQm9vc3QgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbih2aWV3VyAvIDEyODAsIHZpZXdIIC8gNzIwKSwgMC42OCwgMS4wNSk7XG5cbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgT2JqZWN0LnZhbHVlcyhNQVBfTk9ERVMpKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnN0YXRpb25zLmdldChub2RlLmlkKTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcbiAgICAgIC8vIFJlbWFwIG5vcm1hbGl6ZWQgY29vcmRpbmF0ZXMgWzAuMjAuLjAuODJdIGludG8gdGhlIHNhZmUgdmlzaWJsZSBwbGF5ZmllbGRcbiAgICAgIGNvbnN0IHJ4ID0gKG5vZGUubnggLSAwLjE4KSAvIDAuNjY7XG4gICAgICBjb25zdCByeSA9IChub2RlLm55IC0gMC4xNikgLyAwLjcwO1xuICAgICAgY29uc3Qgc3ggPSB0aGlzLm1hcExlZnQgKyBQaGFzZXIuTWF0aC5DbGFtcChyeCwgMC4wNCwgMC45NikgKiBwbGF5VztcbiAgICAgIGNvbnN0IHN5ID0gdGhpcy5tYXBUb3AgKyBQaGFzZXIuTWF0aC5DbGFtcChyeSwgMC4wNiwgMC45NCkgKiBwbGF5SDtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0UG9zaXRpb24oc3gsIHN5KTtcbiAgICAgIHZpcy5jb250YWluZXIuc2V0U2NhbGUoc3ByaXRlU2NhbGVCb29zdCk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWRyYXdNYXBPdmVybGF5cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBnZXROb2RlUG9zKGlkOiBOb2RlSWQpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IHZpcyA9IHRoaXMuc3RhdGlvbnMuZ2V0KGlkKTtcbiAgICBpZiAoIXZpcykgcmV0dXJuIHsgeDogdGhpcy5zY2FsZS53aWR0aCAvIDIsIHk6IHRoaXMuc2NhbGUuaGVpZ2h0IC8gMiB9O1xuICAgIHJldHVybiB7IHg6IHZpcy5jb250YWluZXIueCwgeTogdmlzLmNvbnRhaW5lci55IH07XG4gIH1cblxuICBwcml2YXRlIGdldEVkZ2VDb250cm9sUG9pbnQoZWRnZUlkOiBzdHJpbmcpOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGVkZ2UgPSBnZXRFZGdlQnlJZChlZGdlSWQpO1xuICAgIGNvbnN0IGEgPSB0aGlzLmdldE5vZGVQb3MoZWRnZS5mcm9tKTtcbiAgICBjb25zdCBiID0gdGhpcy5nZXROb2RlUG9zKGVkZ2UudG8pO1xuICAgIGNvbnN0IG1pZFggPSAoYS54ICsgYi54KSAvIDI7XG4gICAgY29uc3QgbWlkWSA9IChhLnkgKyBiLnkpIC8gMjtcbiAgICBpZiAoZWRnZS5jdHJsTnggPT09IHVuZGVmaW5lZCB8fCBlZGdlLmN0cmxOeSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICByZXR1cm4geyB4OiBtaWRYLCB5OiBtaWRZIH07XG4gICAgfVxuICAgIGNvbnN0IGR4ID0gYi54IC0gYS54O1xuICAgIGNvbnN0IGR5ID0gYi55IC0gYS55O1xuICAgIGNvbnN0IGxlbiA9IE1hdGguaHlwb3QoZHgsIGR5KSB8fCAxO1xuICAgIC8vIFNsaWdodCBkZXRlcm1pbmlzdGljIGN1cnZlIHBlcnBlbmRpY3VsYXIgdG8gc2VnbWVudFxuICAgIGNvbnN0IHNpZ24gPSBlZGdlLmN0cmxOeSA8IChNQVBfTk9ERVNbZWRnZS5mcm9tXS5ueSArIE1BUF9OT0RFU1tlZGdlLnRvXS5ueSkgLyAyID8gLTEgOiAxO1xuICAgIGNvbnN0IGJlbmQgPSBlZGdlLmlzU2VjcmV0ID8gbGVuICogMC4yNCA6IGVkZ2UuaXNCcmlkZ2UgPyBsZW4gKiAwLjA4IDogbGVuICogMC4xNjtcbiAgICBjb25zdCBueCA9IC1keSAvIGxlbjtcbiAgICBjb25zdCBueSA9IGR4IC8gbGVuO1xuICAgIGNvbnN0IG9mZnNldFNpZ24gPSBueSAqIHNpZ24gPj0gMCA/IHNpZ24gOiAtc2lnbjtcbiAgICByZXR1cm4ge1xuICAgICAgeDogbWlkWCArIG54ICogYmVuZCAqIG9mZnNldFNpZ24sXG4gICAgICB5OiBtaWRZICsgbnkgKiBiZW5kICogb2Zmc2V0U2lnbixcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzYW1wbGVFZGdlUG9pbnQoXG4gICAgZWRnZUlkOiBzdHJpbmcsXG4gICAgZnJvbU5vZGU6IE5vZGVJZCxcbiAgICB0OiBudW1iZXIsXG4gICk6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGR4OiBudW1iZXI7IGR5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgZWRnZSA9IGdldEVkZ2VCeUlkKGVkZ2VJZCk7XG4gICAgY29uc3QgcmV2ZXJzZWQgPSBlZGdlLnRvID09PSBmcm9tTm9kZTtcbiAgICBjb25zdCB1ID0gcmV2ZXJzZWQgPyAxIC0gdCA6IHQ7XG4gICAgY29uc3QgcDAgPSB0aGlzLmdldE5vZGVQb3MoZWRnZS5mcm9tKTtcbiAgICBjb25zdCBwMSA9IHRoaXMuZ2V0RWRnZUNvbnRyb2xQb2ludChlZGdlSWQpO1xuICAgIGNvbnN0IHAyID0gdGhpcy5nZXROb2RlUG9zKGVkZ2UudG8pO1xuICAgIGNvbnN0IGludiA9IDEgLSB1O1xuICAgIGNvbnN0IHggPSBpbnYgKiBpbnYgKiBwMC54ICsgMiAqIGludiAqIHUgKiBwMS54ICsgdSAqIHUgKiBwMi54O1xuICAgIGNvbnN0IHkgPSBpbnYgKiBpbnYgKiBwMC55ICsgMiAqIGludiAqIHUgKiBwMS55ICsgdSAqIHUgKiBwMi55O1xuICAgIGxldCBkeCA9IDIgKiBpbnYgKiAocDEueCAtIHAwLngpICsgMiAqIHUgKiAocDIueCAtIHAxLngpO1xuICAgIGxldCBkeSA9IDIgKiBpbnYgKiAocDEueSAtIHAwLnkpICsgMiAqIHUgKiAocDIueSAtIHAxLnkpO1xuICAgIGlmIChyZXZlcnNlZCkge1xuICAgICAgZHggPSAtZHg7XG4gICAgICBkeSA9IC1keTtcbiAgICB9XG4gICAgcmV0dXJuIHsgeCwgeSwgZHgsIGR5IH07XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuaW5pdCgpO1xuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAncGxheWluZyc7XG4gICAgdGhpcy5odWQuc2hvd1BsYXlpbmcoKTtcbiAgICB0aGlzLnNwYXduT3JkZXIoKTtcbiAgICB0aGlzLnNwYXduT3JkZXIoKTtcbiAgICB0aGlzLmh1ZC5zaG93VG9hc3QoJ1NlYXNvbiAxOiBUaWUgYWNjdXJhdGUgQmFzZS0xMCBRdWlwdSBjb3JkcyB0byBmZWVkIHRoZSBBbmRlcyEnLCAnaW5mbycpO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuICB9XG5cbiAgcHVibGljIHJlc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIC8vIENsZWFuIHVwIGV4aXN0aW5nIHJ1bm5lcnNcbiAgICBmb3IgKGNvbnN0IHIgb2YgdGhpcy5ydW5uZXJzKSB7XG4gICAgICByLnNwcml0ZT8uZGVzdHJveSgpO1xuICAgICAgci5iYWRnZT8uZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICB9XG5cbiAgcHVibGljIGNvbnRpbnVlRW5kbGVzcygpOiB2b2lkIHtcbiAgICB0aGlzLmVuZGxlc3NNb2RlID0gdHJ1ZTtcbiAgICB0aGlzLnNjcmVlblN0YXRlID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuaHVkLnNob3dQbGF5aW5nKCk7XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KCdFbmRsZXNzIEltcGVyaWFsIEFkbWluaXN0cmF0aW9uOiBIb3cgbG9uZyBjYW4geW91IGhvbGQgdGhlIEFuZGVzPycsICdpbmZvJyk7XG4gICAgdGhpcy5zeW5jSHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGdldEN1cnJlbnRTZWFzb24oKTogU2Vhc29uQ29uZmlnIHtcbiAgICBjb25zdCBpZHggPSBNYXRoLm1pbih0aGlzLnNlYXNvbkluZGV4LCBTRUFTT05TLmxlbmd0aCAtIDEpO1xuICAgIHJldHVybiBTRUFTT05TW2lkeF07XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0U2VjOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNpbVRpbWUgKz0gZHRTZWM7XG5cbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGF1c2VkKSB7XG4gICAgICB0aGlzLnJlZHJhd01hcE92ZXJsYXlzKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gU2xvdyBkb3duIHdvcmxkIGNsb2NrIHRvIDI4JSB3aGlsZSBwbGF5ZXIgaXMgYWN0aXZlbHkga25vdHRpbmcgYSBxdWlwdSBjb3JkXG4gICAgY29uc3QgdGltZVNjYWxlID0gdGhpcy5odWQuaXNRdWlwdU9wZW4oKSA/IDAuMjggOiAxLjA7XG4gICAgY29uc3Qgc2ltRHQgPSBkdFNlYyAqIHRpbWVTY2FsZTtcbiAgICBjb25zdCBzZWFzb24gPSB0aGlzLmdldEN1cnJlbnRTZWFzb24oKTtcblxuICAgIC8vIDEuIERyYWluIFFvbGxxYSBmb29kIHJlc2VydmVzXG4gICAgbGV0IGxvd2VzdFpvbmU6IFpvbmVJZCA9ICdjb2FzdCc7XG4gICAgbGV0IGxvd2VzdFZhbCA9IDEwMDtcbiAgICBmb3IgKGNvbnN0IHogb2YgWk9ORV9JRFMpIHtcbiAgICAgIGNvbnN0IGVuZGxlc3NCb29zdCA9IHRoaXMuZW5kbGVzc01vZGUgPyAxLjE4IDogMS4wO1xuICAgICAgdGhpcy5yZXNlcnZlc1t6XSA9IE1hdGgubWF4KDAsIHRoaXMucmVzZXJ2ZXNbel0gLSBzZWFzb24uZHJhaW5QZXJTZWNbel0gKiBlbmRsZXNzQm9vc3QgKiBzaW1EdCk7XG4gICAgICBpZiAodGhpcy5yZXNlcnZlc1t6XSA8IGxvd2VzdFZhbCkge1xuICAgICAgICBsb3dlc3RWYWwgPSB0aGlzLnJlc2VydmVzW3pdO1xuICAgICAgICBsb3dlc3Rab25lID0gejtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDcml0aWNhbCBmYW1pbmUgd2FybmluZyBzb3VuZFxuICAgIGlmICh0aGlzLmZhbWluZVdhcm5Db29sZG93biA+IDApIHRoaXMuZmFtaW5lV2FybkNvb2xkb3duIC09IGR0U2VjO1xuICAgIGlmIChsb3dlc3RWYWwgPiAwICYmIGxvd2VzdFZhbCA8PSAyMiAmJiB0aGlzLmZhbWluZVdhcm5Db29sZG93biA8PSAwKSB7XG4gICAgICB0aGlzLmZhbWluZVdhcm5Db29sZG93biA9IDcuNTtcbiAgICAgIHNvdW5kLnBsYXkoJ2ZhbWluZV93YXJuJywgMC43KTtcbiAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChgRmFtaW5lIEFsZXJ0ISAke01BUF9OT0RFU1tsb3dlc3Rab25lXS5uYW1lfSByZXNlcnZlcyBjcml0aWNhbCAoJHtNYXRoLmNlaWwobG93ZXN0VmFsKX0lKSFgLCAnd2FybicpO1xuICAgIH1cblxuICAgIC8vIENoZWNrIGdhbWUgb3ZlclxuICAgIGlmIChsb3dlc3RWYWwgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyRW5kKGZhbHNlLCBgJHtNQVBfTk9ERVNbbG93ZXN0Wm9uZV0ubmFtZX0gcmFuIG91dCBvZiBmb29kIGR1cmluZyAke3NlYXNvbi5uYW1lfS5gKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAyLiBUaWNrIGFjdGl2ZSBvcmRlcnNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5vcmRlcnMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IG9yZCA9IHRoaXMub3JkZXJzW2ldO1xuICAgICAgaWYgKG9yZC5pblRyYW5zaXQpIGNvbnRpbnVlO1xuICAgICAgb3JkLnRpbWVMZWZ0IC09IHNpbUR0O1xuICAgICAgaWYgKG9yZC50aW1lTGVmdCA8PSAwKSB7XG4gICAgICAgIHRoaXMucmVzZXJ2ZXNbb3JkLnRvXSA9IE1hdGgubWF4KDAsIHRoaXMucmVzZXJ2ZXNbb3JkLnRvXSAtIDEyKTtcbiAgICAgICAgdGhpcy5zdHJlYWsgPSAwO1xuICAgICAgICBpZiAodGhpcy5zZWxlY3RlZE9yZGVySWQgPT09IG9yZC5pZCkge1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWRPcmRlcklkID0gbnVsbDtcbiAgICAgICAgICB0aGlzLmhpZ2hsaWdodGVkUm91dGVFZGdlSWRzID0gW107XG4gICAgICAgICAgdGhpcy5odWQuY2xvc2VRdWlwdURyYXdlcigpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMub3JkZXJzLnNwbGljZShpLCAxKTtcbiAgICAgICAgc291bmQucGxheSgnZGVsaXZlcl9iYWQnLCAwLjcpO1xuICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoYE1pc3NlZCBvcmRlciB0byAke01BUF9OT0RFU1tvcmQudG9dLnNob3J0TmFtZX0hICgtMTIlIGZvb2QpYCwgJ3dhcm4nKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBTcGF3biBuZXcgdHJhZGUgb3JkZXJzXG4gICAgdGhpcy5vcmRlclNwYXduVGltZXIgLT0gc2ltRHQ7XG4gICAgY29uc3Qgd2FpdGluZ0NvdW50ID0gdGhpcy5vcmRlcnMuZmlsdGVyKChvKSA9PiAhby5pblRyYW5zaXQpLmxlbmd0aDtcbiAgICBpZiAodGhpcy5vcmRlclNwYXduVGltZXIgPD0gMCAmJiB3YWl0aW5nQ291bnQgPCAzKSB7XG4gICAgICB0aGlzLnNwYXduT3JkZXIoKTtcbiAgICAgIHRoaXMub3JkZXJTcGF3blRpbWVyID0gc2Vhc29uLm9yZGVySW50ZXJ2YWxTZWM7XG4gICAgfVxuXG4gICAgLy8gNC4gVGljayBoYXphcmRzIChjb2xsYXBzZWQgc3VzcGVuc2lvbiBicmlkZ2VzICYgbW91bnRhaW4gZm9nKVxuICAgIGxldCBoYXphcmRzQ2hhbmdlZCA9IGZhbHNlO1xuICAgIGZvciAoY29uc3QgW2VkZ2VJZCwgcmVtXSBvZiBBcnJheS5mcm9tKHRoaXMuY29sbGFwc2VkQnJpZGdlcy5lbnRyaWVzKCkpKSB7XG4gICAgICBjb25zdCBuZXh0ID0gcmVtIC0gc2ltRHQ7XG4gICAgICBpZiAobmV4dCA8PSAwKSB7XG4gICAgICAgIHRoaXMuY29sbGFwc2VkQnJpZGdlcy5kZWxldGUoZWRnZUlkKTtcbiAgICAgICAgaGF6YXJkc0NoYW5nZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoYCR7Z2V0RWRnZUJ5SWQoZWRnZUlkKS5sYWJlbH0gcmVidWlsdCBieSBtaXQnYSB3b3JrZXJzIWAsICdpbmZvJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmNvbGxhcHNlZEJyaWRnZXMuc2V0KGVkZ2VJZCwgbmV4dCk7XG4gICAgICB9XG4gICAgfVxuICAgIGZvciAoY29uc3QgW2VkZ2VJZCwgcmVtXSBvZiBBcnJheS5mcm9tKHRoaXMuZm9nZ2VkRWRnZXMuZW50cmllcygpKSkge1xuICAgICAgY29uc3QgbmV4dCA9IHJlbSAtIHNpbUR0O1xuICAgICAgaWYgKG5leHQgPD0gMCkge1xuICAgICAgICB0aGlzLmZvZ2dlZEVkZ2VzLmRlbGV0ZShlZGdlSWQpO1xuICAgICAgICBoYXphcmRzQ2hhbmdlZCA9IHRydWU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmZvZ2dlZEVkZ2VzLnNldChlZGdlSWQsIG5leHQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuaGF6YXJkUm9sbFRpbWVyIC09IHNpbUR0O1xuICAgIGlmICh0aGlzLmhhemFyZFJvbGxUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmhhemFyZFJvbGxUaW1lciA9IDExICsgTWF0aC5yYW5kb20oKSAqIDU7XG4gICAgICB0aGlzLnJvbGxEeW5hbWljSGF6YXJkcyhzZWFzb24pO1xuICAgICAgaGF6YXJkc0NoYW5nZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIGlmIChoYXphcmRzQ2hhbmdlZCAmJiB0aGlzLnNlbGVjdGVkT3JkZXJJZCAhPT0gbnVsbCkge1xuICAgICAgY29uc3Qgb3JkID0gdGhpcy5vcmRlcnMuZmluZCgobykgPT4gby5pZCA9PT0gdGhpcy5zZWxlY3RlZE9yZGVySWQpO1xuICAgICAgaWYgKG9yZCkge1xuICAgICAgICB0aGlzLmh1ZC5yZWZyZXNoT3BlblJvdXRlcyh0aGlzLmJ1aWxkUm91dGVPcHRpb25zKG9yZC5mcm9tLCBvcmQudG8pKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyA1LiBNb3ZlIGFjdGl2ZSBDaGFzcXVpIHJ1bm5lcnNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5ydW5uZXJzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBydW5uZXIgPSB0aGlzLnJ1bm5lcnNbaV07XG4gICAgICBjb25zdCBlZGdlSWQgPSBydW5uZXIucm91dGVFZGdlSWRzW3J1bm5lci5zZWdtZW50SW5kZXhdO1xuICAgICAgY29uc3QgZWRnZSA9IGdldEVkZ2VCeUlkKGVkZ2VJZCk7XG4gICAgICBjb25zdCBmcm9tTm9kZSA9IHJ1bm5lci5yb3V0ZU5vZGVzW3J1bm5lci5zZWdtZW50SW5kZXhdO1xuXG4gICAgICBjb25zdCBmb2dQZW5hbHR5ID0gdGhpcy5mb2dnZWRFZGdlcy5oYXMoZWRnZUlkKSA/IDAuNTIgOiAxLjA7XG4gICAgICBjb25zdCBzZWdEdXJhdGlvbiA9IGVkZ2UudHJhdmVsU2Vjb25kcyAvIChydW5uZXIuc3BlZWRCb29zdCAqIGZvZ1BlbmFsdHkpO1xuICAgICAgcnVubmVyLnNlZ21lbnRQcm9ncmVzcyArPSBkdFNlYyAvIE1hdGgubWF4KDAuNCwgc2VnRHVyYXRpb24pO1xuXG4gICAgICBpZiAocnVubmVyLnNlZ21lbnRQcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHJ1bm5lci5zZWdtZW50SW5kZXgrKztcbiAgICAgICAgcnVubmVyLnNlZ21lbnRQcm9ncmVzcyA9IDA7XG4gICAgICAgIGlmIChydW5uZXIuc2VnbWVudEluZGV4ID49IHJ1bm5lci5yb3V0ZUVkZ2VJZHMubGVuZ3RoKSB7XG4gICAgICAgICAgdGhpcy5jb21wbGV0ZURlbGl2ZXJ5KHJ1bm5lcik7XG4gICAgICAgICAgdGhpcy5ydW5uZXJzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBVcGRhdGUgcnVubmVyIHNwcml0ZSBwb3NpdGlvbiAmIGZhY2luZ1xuICAgICAgY29uc3QgY3VyRWRnZUlkID0gcnVubmVyLnJvdXRlRWRnZUlkc1tydW5uZXIuc2VnbWVudEluZGV4XTtcbiAgICAgIGNvbnN0IGN1ckZyb20gPSBydW5uZXIucm91dGVOb2Rlc1tydW5uZXIuc2VnbWVudEluZGV4XTtcbiAgICAgIGNvbnN0IHNhbXBsZSA9IHRoaXMuc2FtcGxlRWRnZVBvaW50KGN1ckVkZ2VJZCwgY3VyRnJvbSwgcnVubmVyLnNlZ21lbnRQcm9ncmVzcyk7XG4gICAgICBpZiAocnVubmVyLnNwcml0ZSkge1xuICAgICAgICBydW5uZXIuc3ByaXRlLnNldFBvc2l0aW9uKHNhbXBsZS54LCBzYW1wbGUueSk7XG4gICAgICAgIHJ1bm5lci5zcHJpdGUuc2V0RmxpcFgoc2FtcGxlLmR4IDwgLTAuNSk7XG4gICAgICAgIGlmICh0aGlzLmNoYXNxdWlIYXNBbmltKSB7XG4gICAgICAgICAgY29uc3Qgc3BlZWRQeCA9IChNYXRoLmh5cG90KHNhbXBsZS5keCwgc2FtcGxlLmR5KSAvIE1hdGgubWF4KDAuNCwgc2VnRHVyYXRpb24pKTtcbiAgICAgICAgICBjb25zdCBvblNjcmVlbkggPSA1NDtcbiAgICAgICAgICBjb25zdCByYXRlID0gUGhhc2VyLk1hdGguQ2xhbXAoXG4gICAgICAgICAgICAoc3BlZWRQeCAqIHRoaXMuY2hhc3F1aUN5Y2xlU2VjKSAvICh0aGlzLmNoYXNxdWlTdHJpZGVIZWlnaHRzICogb25TY3JlZW5IKSxcbiAgICAgICAgICAgIDAuNzUsXG4gICAgICAgICAgICAxLjg1LFxuICAgICAgICAgICk7XG4gICAgICAgICAgcnVubmVyLnNwcml0ZS5hbmltcy50aW1lU2NhbGUgPSByYXRlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAocnVubmVyLmJhZGdlKSB7XG4gICAgICAgIHJ1bm5lci5iYWRnZS5zZXRQb3NpdGlvbihzYW1wbGUueCwgc2FtcGxlLnkgLSA4Mik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5yZWRyYXdNYXBPdmVybGF5cygpO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByb2xsRHluYW1pY0hhemFyZHMoc2Vhc29uOiBTZWFzb25Db25maWcpOiB2b2lkIHtcbiAgICAvLyBTdXNwZW5zaW9uIGJyaWRnZSBjb2xsYXBzZSBoYXphcmRcbiAgICBpZiAoc2Vhc29uLmJyaWRnZUhhemFyZENoYW5jZSA+IDAgJiYgTWF0aC5yYW5kb20oKSA8IHNlYXNvbi5icmlkZ2VIYXphcmRDaGFuY2UpIHtcbiAgICAgIGNvbnN0IGJyaWRnZXMgPSBbJ2JyaWRnZV93ZXN0JywgJ2JyaWRnZV9lYXN0J10uZmlsdGVyKChpZCkgPT4gIXRoaXMuY29sbGFwc2VkQnJpZGdlcy5oYXMoaWQpKTtcbiAgICAgIGlmIChicmlkZ2VzLmxlbmd0aCA+IDAgJiYgdGhpcy5jb2xsYXBzZWRCcmlkZ2VzLnNpemUgPCAxKSB7XG4gICAgICAgIGNvbnN0IGNob3NlbiA9IGJyaWRnZXNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogYnJpZGdlcy5sZW5ndGgpXTtcbiAgICAgICAgdGhpcy5jb2xsYXBzZWRCcmlkZ2VzLnNldChjaG9zZW4sIDE0KTtcbiAgICAgICAgc291bmQucGxheSgnYnJpZGdlX2NvbGxhcHNlJywgMC43OCk7XG4gICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChcbiAgICAgICAgICBgSGF6YXJkISAke2dldEVkZ2VCeUlkKGNob3NlbikubGFiZWx9IGNvbGxhcHNlZCBcdTIwMTQgZGV0b3VyIHZpYSBUYW1ibyFgLFxuICAgICAgICAgICd3YXJuJyxcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBTaGlmdGluZyBtb3VudGFpbiBmb2cgaGF6YXJkXG4gICAgaWYgKHNlYXNvbi5mb2dIYXphcmRDaGFuY2UgPiAwICYmIE1hdGgucmFuZG9tKCkgPCBzZWFzb24uZm9nSGF6YXJkQ2hhbmNlKSB7XG4gICAgICBjb25zdCBmb2dDYW5kaWRhdGVzID0gWydicmlkZ2VfZWFzdCcsICdkZXRvdXJfdG4nLCAnZGV0b3VyX25oJywgJ2JyaWRnZV93ZXN0J10uZmlsdGVyKFxuICAgICAgICAoaWQpID0+ICF0aGlzLmZvZ2dlZEVkZ2VzLmhhcyhpZCkgJiYgIXRoaXMuY29sbGFwc2VkQnJpZGdlcy5oYXMoaWQpLFxuICAgICAgKTtcbiAgICAgIGlmIChmb2dDYW5kaWRhdGVzLmxlbmd0aCA+IDAgJiYgdGhpcy5mb2dnZWRFZGdlcy5zaXplIDwgMikge1xuICAgICAgICBjb25zdCBjaG9zZW4gPSBmb2dDYW5kaWRhdGVzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGZvZ0NhbmRpZGF0ZXMubGVuZ3RoKV07XG4gICAgICAgIHRoaXMuZm9nZ2VkRWRnZXMuc2V0KGNob3NlbiwgMTUpO1xuICAgICAgICBzb3VuZC5wbGF5KCdmb2cnLCAwLjY1KTtcbiAgICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KGBNb3VudGFpbiBGb2cgZHJpZnRpbmcgb3ZlciAke2dldEVkZ2VCeUlkKGNob3NlbikubGFiZWx9IWAsICdpbmZvJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bk9yZGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHNlYXNvbiA9IHRoaXMuZ2V0Q3VycmVudFNlYXNvbigpO1xuICAgIC8vIFByaW9yaXRpemUgem9uZXMgd2l0aCBsb3dlciBmb29kIHJlc2VydmVzIHRoYXQgZG8gbm90IGFscmVhZHkgaGF2ZSBhIHdhaXRpbmcgb3JkZXJcbiAgICBjb25zdCBidXN5VGFyZ2V0cyA9IG5ldyBTZXQodGhpcy5vcmRlcnMuZmlsdGVyKChvKSA9PiAhby5pblRyYW5zaXQpLm1hcCgobykgPT4gby50bykpO1xuICAgIGNvbnN0IGF2YWlsYWJsZVpvbmVzID0gWk9ORV9JRFMuZmlsdGVyKCh6KSA9PiAhYnVzeVRhcmdldHMuaGFzKHopKTtcbiAgICBjb25zdCBwb29sID0gYXZhaWxhYmxlWm9uZXMubGVuZ3RoID4gMCA/IGF2YWlsYWJsZVpvbmVzIDogWk9ORV9JRFM7XG4gICAgY29uc3Qgc29ydGVkWm9uZXMgPSBbLi4ucG9vbF0uc29ydCgoYSwgYikgPT4gdGhpcy5yZXNlcnZlc1thXSAtIHRoaXMucmVzZXJ2ZXNbYl0pO1xuICAgIGNvbnN0IHRvOiBab25lSWQgPSBzb3J0ZWRab25lc1swXTtcbiAgICBjb25zdCBmcm9tQ2FuZGlkYXRlcyA9IFpPTkVfSURTLmZpbHRlcigoeikgPT4geiAhPT0gdG8pO1xuICAgIGNvbnN0IGZyb20gPSBmcm9tQ2FuZGlkYXRlc1tNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBmcm9tQ2FuZGlkYXRlcy5sZW5ndGgpXTtcbiAgICBjb25zdCByZXNvdXJjZSA9IE1BUF9OT0RFU1tmcm9tXS5wcm9kdWNlcyE7XG5cbiAgICAvLyBHZW5lcmF0ZSBwZWRhZ29naWNhbCBiYXNlLTEwIHRhcmdldCBudW1iZXIgc2NhbGVkIGJ5IHNlYXNvblxuICAgIGxldCB0YXJnZXRRdHk6IG51bWJlcjtcbiAgICBpZiAoc2Vhc29uLnNlYXNvbiA9PT0gMSkge1xuICAgICAgY29uc3QgaCA9IDEgKyBNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiAzKTsgLy8gMS0zXG4gICAgICBjb25zdCB0ID0gMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDUpOyAvLyAxLTVcbiAgICAgIGNvbnN0IG8gPSAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogNSk7IC8vIDEtNVxuICAgICAgdGFyZ2V0UXR5ID0gaCAqIDEwMCArIHQgKiAxMCArIG87XG4gICAgfSBlbHNlIGlmIChzZWFzb24uc2Vhc29uIDw9IDMpIHtcbiAgICAgIGNvbnN0IGggPSAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogNSk7XG4gICAgICBjb25zdCB0ID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOSk7XG4gICAgICBjb25zdCBvID0gTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOSk7XG4gICAgICB0YXJnZXRRdHkgPSBoICogMTAwICsgdCAqIDEwICsgbztcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gSW5jbHVkZSB0cmlja3kgemVyb3MgbGlrZSAzMDcsIDQ1MCwgMjA5XG4gICAgICBjb25zdCBoID0gMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDcpO1xuICAgICAgY29uc3QgemVyb01pZCA9IE1hdGgucmFuZG9tKCkgPCAwLjQ1O1xuICAgICAgY29uc3QgdCA9IHplcm9NaWQgPyAwIDogMSArIE1hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIDgpO1xuICAgICAgY29uc3QgbyA9IHplcm9NaWQgPyAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOSkgOiBNYXRoLnJhbmRvbSgpIDwgMC4zNSA/IDAgOiAxICsgTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogOCk7XG4gICAgICB0YXJnZXRRdHkgPSBoICogMTAwICsgdCAqIDEwICsgbztcbiAgICB9XG5cbiAgICBjb25zdCBvcmRlcjogVHJhZGVPcmRlciA9IHtcbiAgICAgIGlkOiB0aGlzLm5leHRPcmRlcklkKyssXG4gICAgICBmcm9tLFxuICAgICAgdG8sXG4gICAgICByZXNvdXJjZSxcbiAgICAgIHRhcmdldFF0eSxcbiAgICAgIHRpbWVMZWZ0OiBzZWFzb24ub3JkZXJEdXJhdGlvblNlYyxcbiAgICAgIG1heFRpbWU6IHNlYXNvbi5vcmRlckR1cmF0aW9uU2VjLFxuICAgICAgdXJnZW50OiB0aGlzLnJlc2VydmVzW3RvXSA8PSA0NSB8fCBzZWFzb24uaXNFbE5pbm8sXG4gICAgICBpblRyYW5zaXQ6IGZhbHNlLFxuICAgIH07XG5cbiAgICB0aGlzLm9yZGVycy5wdXNoKG9yZGVyKTtcbiAgfVxuXG4gIHB1YmxpYyBidWlsZFJvdXRlT3B0aW9ucyhmcm9tOiBab25lSWQsIHRvOiBab25lSWQpOiBSb3V0ZU9wdGlvbltdIHtcbiAgICBjb25zdCBrZXkgPSBgJHtmcm9tfS0+JHt0b31gO1xuICAgIGNvbnN0IGNhbmRpZGF0ZXMgPSBDQU5ESURBVEVfUEFUSFNba2V5XSA/PyBbXTtcbiAgICBjb25zdCBvcHRpb25zOiBSb3V0ZU9wdGlvbltdID0gW107XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNhbmRpZGF0ZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IGMgPSBjYW5kaWRhdGVzW2ldO1xuICAgICAgY29uc3QgaXNTZWNyZXQgPSBjLmVkZ2VJZHMuc29tZSgoaWQpID0+IGdldEVkZ2VCeUlkKGlkKS5pc1NlY3JldCk7XG4gICAgICBpZiAoaXNTZWNyZXQpIHtcbiAgICAgICAgY29uc3Qgc2VjcmV0RWRnZSA9IGMuZWRnZUlkcy5maW5kKChpZCkgPT4gZ2V0RWRnZUJ5SWQoaWQpLmlzU2VjcmV0KSE7XG4gICAgICAgIGlmICghdGhpcy51bmxvY2tlZFNob3J0Y3V0cy5oYXMoc2VjcmV0RWRnZSkpIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBibG9ja2VkID0gYy5lZGdlSWRzLnNvbWUoKGlkKSA9PiB0aGlzLmNvbGxhcHNlZEJyaWRnZXMuaGFzKGlkKSk7XG4gICAgICBjb25zdCBmb2dnZWQgPSBjLmVkZ2VJZHMuc29tZSgoaWQpID0+IHRoaXMuZm9nZ2VkRWRnZXMuaGFzKGlkKSk7XG5cbiAgICAgIGxldCBiYXNlU2Vjb25kcyA9IDA7XG4gICAgICBsZXQgZWZmZWN0aXZlU2Vjb25kcyA9IDA7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIGMuZWRnZUlkcykge1xuICAgICAgICBjb25zdCBlID0gZ2V0RWRnZUJ5SWQoaWQpO1xuICAgICAgICBiYXNlU2Vjb25kcyArPSBlLnRyYXZlbFNlY29uZHM7XG4gICAgICAgIGVmZmVjdGl2ZVNlY29uZHMgKz0gdGhpcy5mb2dnZWRFZGdlcy5oYXMoaWQpID8gZS50cmF2ZWxTZWNvbmRzIC8gMC41MiA6IGUudHJhdmVsU2Vjb25kcztcbiAgICAgIH1cblxuICAgICAgbGV0IHN0YXR1c1RhZyA9ICdEaXJlY3QgXHUwMEI3IEZhc3QnO1xuICAgICAgbGV0IHN0YXR1c0NsYXNzOiBSb3V0ZU9wdGlvblsnc3RhdHVzQ2xhc3MnXSA9ICd0YWctZmFzdCc7XG4gICAgICBpZiAoYmxvY2tlZCkge1xuICAgICAgICBzdGF0dXNUYWcgPSAnQnJpZGdlIE91dCEnO1xuICAgICAgICBzdGF0dXNDbGFzcyA9ICd0YWctYmxvY2tlZCc7XG4gICAgICB9IGVsc2UgaWYgKGlzU2VjcmV0KSB7XG4gICAgICAgIHN0YXR1c1RhZyA9IGZvZ2dlZCA/ICdTaG9ydGN1dCBcdTAwQjcgRm9nJyA6ICdTZWNyZXQgRXhwcmVzcyc7XG4gICAgICAgIHN0YXR1c0NsYXNzID0gZm9nZ2VkID8gJ3RhZy1mb2cnIDogJ3RhZy1zZWNyZXQnO1xuICAgICAgfSBlbHNlIGlmIChmb2dnZWQpIHtcbiAgICAgICAgc3RhdHVzVGFnID0gJ0ZvZyBcdTAwQjcgU2xvdyc7XG4gICAgICAgIHN0YXR1c0NsYXNzID0gJ3RhZy1mb2cnO1xuICAgICAgfSBlbHNlIGlmIChjLmVkZ2VJZHMubGVuZ3RoID4gMSAmJiAhYy5lZGdlSWRzLmV2ZXJ5KChpZCkgPT4gZ2V0RWRnZUJ5SWQoaWQpLmlzQnJpZGdlKSkge1xuICAgICAgICBzdGF0dXNUYWcgPSAnVGFtYm8gXHUwMEI3IFNhZmUnO1xuICAgICAgICBzdGF0dXNDbGFzcyA9ICd0YWctc2FmZSc7XG4gICAgICB9XG5cbiAgICAgIG9wdGlvbnMucHVzaCh7XG4gICAgICAgIGlkOiBgJHtrZXl9XyR7aX1gLFxuICAgICAgICBsYWJlbDogYy5sYWJlbCxcbiAgICAgICAgbm9kZXM6IGMubm9kZXMsXG4gICAgICAgIGVkZ2VJZHM6IGMuZWRnZUlkcyxcbiAgICAgICAgYmFzZVNlY29uZHMsXG4gICAgICAgIGVmZmVjdGl2ZVNlY29uZHMsXG4gICAgICAgIGJsb2NrZWQsXG4gICAgICAgIGZvZ2dlZCxcbiAgICAgICAgaXNTZWNyZXQsXG4gICAgICAgIHN0YXR1c1RhZyxcbiAgICAgICAgc3RhdHVzQ2xhc3MsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICByZXR1cm4gb3B0aW9ucztcbiAgfVxuXG4gIHB1YmxpYyBvcGVuT3JkZXJJblF1aXB1KG9yZGVySWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IG9yZGVyID0gdGhpcy5vcmRlcnMuZmluZCgobykgPT4gby5pZCA9PT0gb3JkZXJJZCAmJiAhby5pblRyYW5zaXQpO1xuICAgIGlmICghb3JkZXIpIHJldHVybjtcbiAgICB0aGlzLnNlbGVjdGVkT3JkZXJJZCA9IG9yZGVyLmlkO1xuICAgIGNvbnN0IHJvdXRlcyA9IHRoaXMuYnVpbGRSb3V0ZU9wdGlvbnMob3JkZXIuZnJvbSwgb3JkZXIudG8pO1xuICAgIHRoaXMuaHVkLm9wZW5RdWlwdURyYXdlcihvcmRlciwgcm91dGVzKTtcbiAgfVxuXG4gIHByaXZhdGUgaGlnaGxpZ2h0Um91dGUocm91dGVJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRPcmRlcklkID09PSBudWxsKSByZXR1cm47XG4gICAgY29uc3Qgb3JkID0gdGhpcy5vcmRlcnMuZmluZCgobykgPT4gby5pZCA9PT0gdGhpcy5zZWxlY3RlZE9yZGVySWQpO1xuICAgIGlmICghb3JkKSByZXR1cm47XG4gICAgY29uc3Qgcm91dGVzID0gdGhpcy5idWlsZFJvdXRlT3B0aW9ucyhvcmQuZnJvbSwgb3JkLnRvKTtcbiAgICBjb25zdCBjaG9zZW4gPSByb3V0ZXMuZmluZCgocikgPT4gci5pZCA9PT0gcm91dGVJZCk7XG4gICAgdGhpcy5oaWdobGlnaHRlZFJvdXRlRWRnZUlkcyA9IGNob3NlbiA/IGNob3Nlbi5lZGdlSWRzIDogW107XG4gIH1cblxuICBwcml2YXRlIGRpc3BhdGNoUnVubmVyKGVuY29kZWRRdHk6IG51bWJlciwgcm91dGVJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRPcmRlcklkID09PSBudWxsKSByZXR1cm47XG4gICAgY29uc3Qgb3JkZXIgPSB0aGlzLm9yZGVycy5maW5kKChvKSA9PiBvLmlkID09PSB0aGlzLnNlbGVjdGVkT3JkZXJJZCAmJiAhby5pblRyYW5zaXQpO1xuICAgIGlmICghb3JkZXIpIHJldHVybjtcblxuICAgIGNvbnN0IHJvdXRlcyA9IHRoaXMuYnVpbGRSb3V0ZU9wdGlvbnMob3JkZXIuZnJvbSwgb3JkZXIudG8pO1xuICAgIGNvbnN0IGNob3NlbiA9IHJvdXRlcy5maW5kKChyKSA9PiByLmlkID09PSByb3V0ZUlkKTtcbiAgICBpZiAoIWNob3NlbiB8fCBjaG9zZW4uYmxvY2tlZCkgcmV0dXJuO1xuXG4gICAgb3JkZXIuaW5UcmFuc2l0ID0gdHJ1ZTtcbiAgICB0aGlzLnRvdGFsRGlzcGF0Y2hlcysrO1xuICAgIHRoaXMuc2VsZWN0ZWRPcmRlcklkID0gbnVsbDtcbiAgICB0aGlzLmhpZ2hsaWdodGVkUm91dGVFZGdlSWRzID0gW107XG5cbiAgICBjb25zdCBleGFjdCA9IGVuY29kZWRRdHkgPT09IG9yZGVyLnRhcmdldFF0eTtcbiAgICBjb25zdCBzcGVlZEJvb3N0ID0gZXhhY3QgPyAxLjI1IDogMC45MjtcblxuICAgIGNvbnN0IHN0YXJ0UG9zID0gdGhpcy5nZXROb2RlUG9zKG9yZGVyLmZyb20pO1xuICAgIGxldCBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gICAgaWYgKHRoaXMuY2hhc3F1aUhhc0FuaW0pIHtcbiAgICAgIHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5zcHJpdGUoc3RhcnRQb3MueCwgc3RhcnRQb3MueSwgJ2NoYXNxdWlfcnVuX19mMDAwJylcbiAgICAgICAgLnNldE9yaWdpbih0aGlzLmNoYXNxdWlPcmlnaW5bMF0sIHRoaXMuY2hhc3F1aU9yaWdpblsxXSlcbiAgICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgICAucGxheSgnY2hhc3F1aV9ydW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLnNwcml0ZShzdGFydFBvcy54LCBzdGFydFBvcy55LCAnY2hhc3F1aV9pZGxlJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuOSlcbiAgICAgICAgLnNldERlcHRoKDE0KTtcbiAgICB9XG5cbiAgICAvLyBTbWFsbCByZXNvdXJjZSArIHF1aXB1IGJhZGdlIGZsb2F0aW5nIGNsZWFubHkgYWJvdmUgcnVubmVyIGhlYWRcbiAgICBjb25zdCBiYWRnZSA9IHRoaXMuYWRkLmNvbnRhaW5lcihzdGFydFBvcy54LCBzdGFydFBvcy55IC0gODIpLnNldERlcHRoKDE1KTtcbiAgICBjb25zdCBwaWxsID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBwaWxsLmZpbGxTdHlsZShleGFjdCA/IDB4MWU0ZDNiIDogMHg1YzJjMjIsIDAuOTIpO1xuICAgIHBpbGwubGluZVN0eWxlKDEuNSwgZXhhY3QgPyAweDdlZjJhOSA6IDB4ZjRkMjdhLCAxKTtcbiAgICBwaWxsLmZpbGxSb3VuZGVkUmVjdCgtMjgsIC0xMiwgNTYsIDIyLCA2KTtcbiAgICBwaWxsLnN0cm9rZVJvdW5kZWRSZWN0KC0yOCwgLTEyLCA1NiwgMjIsIDYpO1xuXG4gICAgY29uc3QgaWNvbiA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoLTE2LCAtMSwgJ3Jlc291cmNlcycsIFJFU09VUkNFX0lORk9bb3JkZXIucmVzb3VyY2VdLmZyYW1lKVxuICAgICAgLnNldFNjYWxlKDAuMDgpO1xuICAgIGNvbnN0IHF0eVR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCg4LCAtMSwgU3RyaW5nKGVuY29kZWRRdHkpLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFVSSwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnI2Y1ZWJkNicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgYmFkZ2UuYWRkKFtwaWxsLCBpY29uLCBxdHlUeHRdKTtcblxuICAgIGNvbnN0IHJ1bm5lcjogQWN0aXZlUnVubmVyID0ge1xuICAgICAgaWQ6IHRoaXMubmV4dFJ1bm5lcklkKyssXG4gICAgICBvcmRlcklkOiBvcmRlci5pZCxcbiAgICAgIGZyb206IG9yZGVyLmZyb20sXG4gICAgICB0bzogb3JkZXIudG8sXG4gICAgICByZXNvdXJjZTogb3JkZXIucmVzb3VyY2UsXG4gICAgICB0YXJnZXRRdHk6IG9yZGVyLnRhcmdldFF0eSxcbiAgICAgIGVuY29kZWRRdHksXG4gICAgICByb3V0ZU5vZGVzOiBjaG9zZW4ubm9kZXMsXG4gICAgICByb3V0ZUVkZ2VJZHM6IGNob3Nlbi5lZGdlSWRzLFxuICAgICAgc2VnbWVudEluZGV4OiAwLFxuICAgICAgc2VnbWVudFByb2dyZXNzOiAwLFxuICAgICAgc3BlZWRCb29zdCxcbiAgICAgIHNwcml0ZSxcbiAgICAgIGJhZGdlLFxuICAgIH07XG5cbiAgICB0aGlzLnJ1bm5lcnMucHVzaChydW5uZXIpO1xuICAgIHNvdW5kLnBsYXkoJ2NvbmNoJywgMC43Mik7XG4gICAgaWYgKG5hdmlnYXRvci52aWJyYXRlKSBuYXZpZ2F0b3IudmlicmF0ZSgxOCk7XG4gICAgdGhpcy5zeW5jSHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGNvbXBsZXRlRGVsaXZlcnkocnVubmVyOiBBY3RpdmVSdW5uZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkZXN0UG9zID0gdGhpcy5nZXROb2RlUG9zKHJ1bm5lci50byk7XG4gICAgcnVubmVyLnNwcml0ZT8uZGVzdHJveSgpO1xuICAgIHJ1bm5lci5iYWRnZT8uZGVzdHJveSgpO1xuXG4gICAgLy8gUmVtb3ZlIHRoZSBjb21wbGV0ZWQgb3JkZXJcbiAgICBjb25zdCBpZHggPSB0aGlzLm9yZGVycy5maW5kSW5kZXgoKG8pID0+IG8uaWQgPT09IHJ1bm5lci5vcmRlcklkKTtcbiAgICBpZiAoaWR4ICE9PSAtMSkgdGhpcy5vcmRlcnMuc3BsaWNlKGlkeCwgMSk7XG5cbiAgICBjb25zdCBleGFjdCA9IHJ1bm5lci5lbmNvZGVkUXR5ID09PSBydW5uZXIudGFyZ2V0UXR5O1xuICAgIGNvbnN0IGRpZmYgPSBydW5uZXIuZW5jb2RlZFF0eSAtIHJ1bm5lci50YXJnZXRRdHk7XG5cbiAgICBpZiAoZXhhY3QpIHtcbiAgICAgIHRoaXMuYWNjdXJhdGVEZWxpdmVyaWVzKys7XG4gICAgICB0aGlzLmRlbGl2ZXJpZXNDb21wbGV0ZWQrKztcbiAgICAgIHRoaXMuc2Vhc29uRGVsaXZlcmllcysrO1xuICAgICAgdGhpcy5zdHJlYWsrKztcbiAgICAgIHRoaXMuYmVzdFN0cmVhayA9IE1hdGgubWF4KHRoaXMuYmVzdFN0cmVhaywgdGhpcy5zdHJlYWspO1xuXG4gICAgICBjb25zdCByZXNlcnZlQm9vc3QgPSAyOCArIE1hdGgubWluKDEwLCB0aGlzLnN0cmVhayAqIDIpO1xuICAgICAgdGhpcy5yZXNlcnZlc1tydW5uZXIudG9dID0gTWF0aC5taW4oMTAwLCB0aGlzLnJlc2VydmVzW3J1bm5lci50b10gKyByZXNlcnZlQm9vc3QpO1xuICAgICAgLy8gQWNjdXJhdGUgdmVydGljYWwgc3dhcCBhbHNvIGdpdmVzIGEgc21hbGwgc3VycGx1cyBib251cyB0byB0aGUgc2VuZGluZyB6b25lXG4gICAgICB0aGlzLnJlc2VydmVzW3J1bm5lci5mcm9tXSA9IE1hdGgubWluKDEwMCwgdGhpcy5yZXNlcnZlc1tydW5uZXIuZnJvbV0gKyA2KTtcblxuICAgICAgY29uc3QgcHRzID0gMTUwICsgdGhpcy5zdHJlYWsgKiAzNSArIHRoaXMuc2Vhc29uSW5kZXggKiA0MDtcbiAgICAgIHRoaXMuc2NvcmUgKz0gcHRzO1xuICAgICAgdGhpcy5jaGVja0hpZ2hTY29yZSgpO1xuXG4gICAgICBzb3VuZC5wbGF5KCdkZWxpdmVyX29rJywgMC44KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoZGVzdFBvcy54LCBkZXN0UG9zLnkgLSA0OCwgYCske3B0c30gXHUwMEI3IEV4YWN0IFF1aXB1IWAsICcjN2VmMmE5Jyk7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoXG4gICAgICAgIGBFeGFjdCBRdWlwdSAoJHtydW5uZXIudGFyZ2V0UXR5fSkgZGVsaXZlcmVkIHRvICR7TUFQX05PREVTW3J1bm5lci50b10uc2hvcnROYW1lfSEgKyR7cmVzZXJ2ZUJvb3N0fSUgRm9vZGAsXG4gICAgICAgICdnb29kJyxcbiAgICAgICk7XG5cbiAgICAgIC8vIENoZWNrIHNlY3JldCBzaG9ydGN1dCB1bmxvY2tzXG4gICAgICBpZiAodGhpcy5zdHJlYWsgPj0gMiAmJiAhdGhpcy51bmxvY2tlZFNob3J0Y3V0cy5oYXMoJ3NlY3JldF9yaWRnZScpKSB7XG4gICAgICAgIHRoaXMudW5sb2NrZWRTaG9ydGN1dHMuYWRkKCdzZWNyZXRfcmlkZ2UnKTtcbiAgICAgICAgc291bmQucGxheSgndW5sb2NrJywgMC44Mik7XG4gICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdCgnU2VjcmV0IFNob3J0Y3V0IFVubG9ja2VkOiBIaWdoIFJpZGdlIFRyYWlsIChDb2FzdCBcdTIxOTQgTi4gVGFtYm8pIScsICdnb29kJyk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuc3RyZWFrID49IDQgJiYgIXRoaXMudW5sb2NrZWRTaG9ydGN1dHMuaGFzKCdzZWNyZXRfY29uZG9yJykpIHtcbiAgICAgICAgdGhpcy51bmxvY2tlZFNob3J0Y3V0cy5hZGQoJ3NlY3JldF9jb25kb3InKTtcbiAgICAgICAgc291bmQucGxheSgndW5sb2NrJywgMC44Mik7XG4gICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdCgnU2VjcmV0IFNob3J0Y3V0IFVubG9ja2VkOiBDb25kb3IgUGFzcyAoUy4gVGFtYm8gXHUyMTk0IEhpZ2hsYW5kcykhJywgJ2dvb2QnKTtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgc2Vhc29uIHByb2dyZXNzaW9uXG4gICAgICBjb25zdCBzZWFzb24gPSB0aGlzLmdldEN1cnJlbnRTZWFzb24oKTtcbiAgICAgIGlmICh0aGlzLnNlYXNvbkRlbGl2ZXJpZXMgPj0gc2Vhc29uLnRhcmdldERlbGl2ZXJpZXMpIHtcbiAgICAgICAgaWYgKCF0aGlzLmVuZGxlc3NNb2RlICYmIHRoaXMuc2Vhc29uSW5kZXggPj0gU0VBU09OUy5sZW5ndGggLSAxKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyRW5kKFxuICAgICAgICAgICAgdHJ1ZSxcbiAgICAgICAgICAgIGBZb3UgbWFzdGVyZWQgdGhlIFFoYXBhcSBcdTAwRDFhbiB0aHJvdWdoIGFsbCA1IHNlYXNvbnMgd2l0aCAke3RoaXMuZ2V0QWNjdXJhY3lQY3QoKX0lIFF1aXB1IGFjY3VyYWN5IWAsXG4gICAgICAgICAgKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5zZWFzb25JbmRleCsrO1xuICAgICAgICB0aGlzLnNlYXNvbkRlbGl2ZXJpZXMgPSAwO1xuICAgICAgICBjb25zdCBuZXh0U2Vhc29uID0gdGhpcy5nZXRDdXJyZW50U2Vhc29uKCk7XG4gICAgICAgIHNvdW5kLnBsYXkoJ3VubG9jaycsIDAuODUpO1xuICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoXG4gICAgICAgICAgYFNlYXNvbiAke25leHRTZWFzb24uc2Vhc29ufTogJHtuZXh0U2Vhc29uLm5hbWV9IFx1MjAxNCAke25leHRTZWFzb24uZWxOaW5vTm90ZX1gLFxuICAgICAgICAgIG5leHRTZWFzb24uaXNFbE5pbm8gPyAnd2FybicgOiAnaW5mbycsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIE1pc2FsbG9jYXRlZCBmYW1pbmUgcmVsaWVmIVxuICAgICAgdGhpcy5zdHJlYWsgPSAwO1xuICAgICAgdGhpcy5kZWxpdmVyaWVzQ29tcGxldGVkKys7XG4gICAgICBjb25zdCBhYnNFcnIgPSBNYXRoLmFicyhkaWZmKTtcbiAgICAgIGlmIChkaWZmIDwgMCkge1xuICAgICAgICAvLyBVbmRlci1zdXBwbGllZFxuICAgICAgICBjb25zdCBwYXJ0aWFsID0gYWJzRXJyIDw9IDIwID8gMTEgOiA1O1xuICAgICAgICB0aGlzLnJlc2VydmVzW3J1bm5lci50b10gPSBNYXRoLm1pbigxMDAsIHRoaXMucmVzZXJ2ZXNbcnVubmVyLnRvXSArIHBhcnRpYWwpO1xuICAgICAgICB0aGlzLnNjb3JlID0gTWF0aC5tYXgoMCwgdGhpcy5zY29yZSArIDIwKTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChkZXN0UG9zLngsIGRlc3RQb3MueSAtIDQ4LCBgU2hvcnQgYnkgJHthYnNFcnJ9IWAsICcjZmY5YzkwJyk7XG4gICAgICAgIHRoaXMuaHVkLnNob3dUb2FzdChcbiAgICAgICAgICBgUXVpcHUgTWlzcmVhZCEgVGllZCAke3J1bm5lci5lbmNvZGVkUXR5fSBpbnN0ZWFkIG9mICR7cnVubmVyLnRhcmdldFF0eX0gKCR7YWJzRXJyfSBzaG9ydCBcdTIwMTQgd2VhayByZWxpZWYpLmAsXG4gICAgICAgICAgJ3dhcm4nLFxuICAgICAgICApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gT3Zlci1hbGxvY2F0ZWQ6IHdhc3RlcyBzb3VyY2UgUW9sbHFhIHJlc2VydmVzIVxuICAgICAgICBjb25zdCB3YXN0ZSA9IE1hdGgubWluKDE4LCBNYXRoLm1heCg4LCBNYXRoLnJvdW5kKGFic0VyciAvIDgpKSk7XG4gICAgICAgIHRoaXMucmVzZXJ2ZXNbcnVubmVyLnRvXSA9IE1hdGgubWluKDEwMCwgdGhpcy5yZXNlcnZlc1tydW5uZXIudG9dICsgMTQpO1xuICAgICAgICB0aGlzLnJlc2VydmVzW3J1bm5lci5mcm9tXSA9IE1hdGgubWF4KDAsIHRoaXMucmVzZXJ2ZXNbcnVubmVyLmZyb21dIC0gd2FzdGUpO1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGRlc3RQb3MueCwgZGVzdFBvcy55IC0gNDgsIGBPdmVyIGJ5ICR7YWJzRXJyfSFgLCAnI2Y0ZDI3YScpO1xuICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoXG4gICAgICAgICAgYFF1aXB1IE92ZXItdGFsbGllZCAoJHtydW5uZXIuZW5jb2RlZFF0eX0gdnMgJHtydW5uZXIudGFyZ2V0UXR5fSkhIFdhc3RlZCAke3dhc3RlfSUgYXQgJHtNQVBfTk9ERVNbcnVubmVyLmZyb21dLnNob3J0TmFtZX0uYCxcbiAgICAgICAgICAnd2FybicsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBzb3VuZC5wbGF5KCdkZWxpdmVyX2JhZCcsIDAuNzgpO1xuICAgIH1cblxuICAgIHRoaXMuc3luY0h1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWxUaXRsZSwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzEzMWIzMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDI1KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBsYWJlbCxcbiAgICAgIHk6IHkgLSAzNCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDEzNTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGxhYmVsLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tIaWdoU2NvcmUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NvcmUgPiB0aGlzLmhpZ2hTY29yZSkge1xuICAgICAgdGhpcy5oaWdoU2NvcmUgPSB0aGlzLnNjb3JlO1xuICAgICAgdm9pZCBzYXZlU3RhdGUoJ2FuZGVhbl9xdWlwdV9oaWdoX3Njb3JlJywgdGhpcy5oaWdoU2NvcmUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckVuZCh2aWN0b3J5OiBib29sZWFuLCByZWFzb246IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSB2aWN0b3J5ID8gJ3ZpY3RvcnknIDogJ2dhbWVvdmVyJztcbiAgICB0aGlzLmNoZWNrSGlnaFNjb3JlKCk7XG4gICAgdGhpcy5odWQuc2hvd0VuZFNjcmVlbih2aWN0b3J5LCB0aGlzLmdldFNuYXBzaG90KCksIHJlYXNvbik7XG4gICAgaWYgKHZpY3RvcnkpIHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VubG9jaycsIDAuOSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNvdW5kLnBsYXkoJ2ZhbWluZV93YXJuJywgMC45KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd01hcE92ZXJsYXlzKCk6IHZvaWQge1xuICAgIHRoaXMucm9hZEdyYXBoaWNzLmNsZWFyKCk7XG4gICAgdGhpcy5oYXphcmRHcmFwaGljcy5jbGVhcigpO1xuXG4gICAgLy8gRHJhdyBRaGFwYXEgTmFuIHN0b25lIHJvYWRzICYgc3VzcGVuc2lvbiBicmlkZ2VzXG4gICAgZm9yIChjb25zdCBlZGdlIG9mIFJPQURfRURHRVMpIHtcbiAgICAgIGlmIChlZGdlLmlzU2VjcmV0ICYmICF0aGlzLnVubG9ja2VkU2hvcnRjdXRzLmhhcyhlZGdlLmlkKSkgY29udGludWU7XG5cbiAgICAgIGNvbnN0IHAwID0gdGhpcy5nZXROb2RlUG9zKGVkZ2UuZnJvbSk7XG4gICAgICBjb25zdCBwMSA9IHRoaXMuZ2V0RWRnZUNvbnRyb2xQb2ludChlZGdlLmlkKTtcbiAgICAgIGNvbnN0IHAyID0gdGhpcy5nZXROb2RlUG9zKGVkZ2UudG8pO1xuICAgICAgY29uc3QgaXNIaWdobGlnaHRlZCA9IHRoaXMuaGlnaGxpZ2h0ZWRSb3V0ZUVkZ2VJZHMuaW5jbHVkZXMoZWRnZS5pZCk7XG4gICAgICBjb25zdCBpc0NvbGxhcHNlZCA9IHRoaXMuY29sbGFwc2VkQnJpZGdlcy5oYXMoZWRnZS5pZCk7XG4gICAgICBjb25zdCBpc0ZvZ2dlZCA9IHRoaXMuZm9nZ2VkRWRnZXMuaGFzKGVkZ2UuaWQpO1xuXG4gICAgICBjb25zdCBjdXJ2ZSA9IG5ldyBQaGFzZXIuQ3VydmVzLlF1YWRyYXRpY0JlemllcihcbiAgICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIocDAueCwgcDAueSksXG4gICAgICAgIG5ldyBQaGFzZXIuTWF0aC5WZWN0b3IyKHAxLngsIHAxLnkpLFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwMi54LCBwMi55KSxcbiAgICAgICk7XG5cbiAgICAgIC8vIFN3YXlpbmcgb2Zmc2V0IGZvciBzdXNwZW5zaW9uIGJyaWRnZXNcbiAgICAgIGNvbnN0IHN3YXkgPSBlZGdlLmlzQnJpZGdlICYmICFpc0NvbGxhcHNlZCA/IE1hdGguc2luKHRoaXMuc2ltVGltZSAqIDMuNCkgKiAzLjUgOiAwO1xuICAgICAgY29uc3Qgc3dheUN1cnZlID0gbmV3IFBoYXNlci5DdXJ2ZXMuUXVhZHJhdGljQmV6aWVyKFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwMC54LCBwMC55KSxcbiAgICAgICAgbmV3IFBoYXNlci5NYXRoLlZlY3RvcjIocDEueCwgcDEueSArIHN3YXkpLFxuICAgICAgICBuZXcgUGhhc2VyLk1hdGguVmVjdG9yMihwMi54LCBwMi55KSxcbiAgICAgICk7XG5cbiAgICAgIC8vIFNoYWRvdyAvIHN0b25lIHJvYWQgYmVkXG4gICAgICBpZiAoaXNDb2xsYXBzZWQpIHtcbiAgICAgICAgdGhpcy5yb2FkR3JhcGhpY3MubGluZVN0eWxlKDYsIDB4N2EyMTE4LCAwLjc1KTtcbiAgICAgICAgc3dheUN1cnZlLmRyYXcodGhpcy5yb2FkR3JhcGhpY3MsIDI0KTtcbiAgICAgICAgLy8gRHJhdyBicm9rZW4gYnJpZGdlIGNoYXNtIFggYXQgbWlkcG9pbnRcbiAgICAgICAgY29uc3QgbWlkID0gc3dheUN1cnZlLmdldFBvaW50KDAuNSk7XG4gICAgICAgIGNvbnN0IHJlbSA9IHRoaXMuY29sbGFwc2VkQnJpZGdlcy5nZXQoZWRnZS5pZCkgPz8gMDtcbiAgICAgICAgY29uc3QgcmVwYWlyUGN0ID0gMSAtIHJlbSAvIDE0O1xuICAgICAgICB0aGlzLmhhemFyZEdyYXBoaWNzLmZpbGxTdHlsZSgweDJiMTIxMCwgMC45Mik7XG4gICAgICAgIHRoaXMuaGF6YXJkR3JhcGhpY3MuZmlsbENpcmNsZShtaWQueCwgbWlkLnksIDE4KTtcbiAgICAgICAgdGhpcy5oYXphcmRHcmFwaGljcy5saW5lU3R5bGUoMywgMHhmZjZiNTcsIDEpO1xuICAgICAgICB0aGlzLmhhemFyZEdyYXBoaWNzLnN0cm9rZUNpcmNsZShtaWQueCwgbWlkLnksIDE4KTtcbiAgICAgICAgLy8gUmVwYWlyIGFyY1xuICAgICAgICB0aGlzLmhhemFyZEdyYXBoaWNzLmxpbmVTdHlsZSgzLCAweGY0ZDI3YSwgMSk7XG4gICAgICAgIHRoaXMuaGF6YXJkR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMuaGF6YXJkR3JhcGhpY3MuYXJjKFxuICAgICAgICAgIG1pZC54LFxuICAgICAgICAgIG1pZC55LFxuICAgICAgICAgIDIyLFxuICAgICAgICAgIC1NYXRoLlBJIC8gMixcbiAgICAgICAgICAtTWF0aC5QSSAvIDIgKyBNYXRoLlBJICogMiAqIHJlcGFpclBjdCxcbiAgICAgICAgICBmYWxzZSxcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5oYXphcmRHcmFwaGljcy5zdHJva2VQYXRoKCk7XG4gICAgICAgIC8vIFggaWNvblxuICAgICAgICB0aGlzLmhhemFyZEdyYXBoaWNzLmxpbmVTdHlsZSgzLCAweGZmOWM5MCwgMSk7XG4gICAgICAgIHRoaXMuaGF6YXJkR3JhcGhpY3MubGluZUJldHdlZW4obWlkLnggLSA3LCBtaWQueSAtIDcsIG1pZC54ICsgNywgbWlkLnkgKyA3KTtcbiAgICAgICAgdGhpcy5oYXphcmRHcmFwaGljcy5saW5lQmV0d2VlbihtaWQueCArIDcsIG1pZC55IC0gNywgbWlkLnggLSA3LCBtaWQueSArIDcpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3Qgb3V0ZXJDb2xvciA9IGlzSGlnaGxpZ2h0ZWRcbiAgICAgICAgICA/IDB4ZjRkMjdhXG4gICAgICAgICAgOiBlZGdlLmlzU2VjcmV0XG4gICAgICAgICAgICA/IDB4MmM5YjliXG4gICAgICAgICAgICA6IGVkZ2UuaXNCcmlkZ2VcbiAgICAgICAgICAgICAgPyAweDZiNDQyM1xuICAgICAgICAgICAgICA6IDB4M2IzNTJlO1xuICAgICAgICBjb25zdCBpbm5lckNvbG9yID0gaXNIaWdobGlnaHRlZFxuICAgICAgICAgID8gMHhmZmYzYzRcbiAgICAgICAgICA6IGVkZ2UuaXNTZWNyZXRcbiAgICAgICAgICAgID8gMHg3ZWYyZThcbiAgICAgICAgICAgIDogZWRnZS5pc0JyaWRnZVxuICAgICAgICAgICAgICA/IDB4ZDRhMzU5XG4gICAgICAgICAgICAgIDogMHhkY2NiYjE7XG5cbiAgICAgICAgdGhpcy5yb2FkR3JhcGhpY3MubGluZVN0eWxlKGlzSGlnaGxpZ2h0ZWQgPyAxMSA6IDgsIG91dGVyQ29sb3IsIDAuOSk7XG4gICAgICAgIHN3YXlDdXJ2ZS5kcmF3KHRoaXMucm9hZEdyYXBoaWNzLCAyOCk7XG4gICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVTdHlsZShpc0hpZ2hsaWdodGVkID8gNSA6IDQsIGlubmVyQ29sb3IsIDAuOTUpO1xuICAgICAgICBzd2F5Q3VydmUuZHJhdyh0aGlzLnJvYWRHcmFwaGljcywgMjgpO1xuXG4gICAgICAgIC8vIEJyaWRnZSB3b29kZW4gc2xhdHMgdmlzdWFsIGFjY2VudFxuICAgICAgICBpZiAoZWRnZS5pc0JyaWRnZSkge1xuICAgICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVTdHlsZSgyLCAweDVjMzcxOCwgMC45KTtcbiAgICAgICAgICBmb3IgKGxldCBzID0gMTsgcyA8PSA3OyBzKyspIHtcbiAgICAgICAgICAgIGNvbnN0IHB0ID0gc3dheUN1cnZlLmdldFBvaW50KHMgLyA4KTtcbiAgICAgICAgICAgIHRoaXMucm9hZEdyYXBoaWNzLmxpbmVCZXR3ZWVuKHB0LngsIHB0LnkgLSA2LCBwdC54LCBwdC55ICsgNik7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIERyaWZ0aW5nIG1vdW50YWluIGZvZyBjbG91ZHMgb3ZlciBmb2dnZWQgZWRnZXNcbiAgICAgIGlmIChpc0ZvZ2dlZCkge1xuICAgICAgICBjb25zdCBwdWZmcyA9IHRoaXMuZm9nUHVmZnMuZmlsdGVyKChwKSA9PiBwLmVkZ2VJZCA9PT0gZWRnZS5pZCk7XG4gICAgICAgIGZvciAoY29uc3QgcHVmZiBvZiBwdWZmcykge1xuICAgICAgICAgIGNvbnN0IHB0ID0gY3VydmUuZ2V0UG9pbnQocHVmZi54KTtcbiAgICAgICAgICBjb25zdCBkcmlmdFggPSBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAxLjEgKyBwdWZmLnBoYXNlKSAqIDEwO1xuICAgICAgICAgIGNvbnN0IGRyaWZ0WSA9IE1hdGguY29zKHRoaXMuc2ltVGltZSAqIDAuOCArIHB1ZmYucGhhc2UpICogNjtcbiAgICAgICAgICB0aGlzLmhhemFyZEdyYXBoaWNzLmZpbGxTdHlsZSgweGQ4ZTZmNSwgMC40NCk7XG4gICAgICAgICAgdGhpcy5oYXphcmRHcmFwaGljcy5maWxsQ2lyY2xlKHB0LnggKyBkcmlmdFgsIHB0LnkgKyBwdWZmLnkgKyBkcmlmdFksIHB1ZmYucik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgUW9sbHFhIGluLXdvcmxkIHJlc2VydmUgYmFycyAmIHB1bHNpbmcgb3JkZXIgYmFkZ2VzXG4gICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5zaW1UaW1lICogNS4yKSAqIDAuMDg7XG4gICAgZm9yIChjb25zdCB6IG9mIFpPTkVfSURTKSB7XG4gICAgICBjb25zdCB2aXMgPSB0aGlzLnN0YXRpb25zLmdldCh6KTtcbiAgICAgIGlmICghdmlzKSBjb250aW51ZTtcblxuICAgICAgLy8gTWluaSByZXNlcnZlIGJhciBpbnNpZGUgbmFtZXBsYXRlXG4gICAgICBjb25zdCBwY3QgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnJlc2VydmVzW3pdIC8gMTAwLCAwLCAxKTtcbiAgICAgIHZpcy5yZXNlcnZlQmFyLmNsZWFyKCk7XG4gICAgICB2aXMucmVzZXJ2ZUJhci5maWxsU3R5bGUoMHgwYjExMjAsIDAuODUpO1xuICAgICAgdmlzLnJlc2VydmVCYXIuZmlsbFJvdW5kZWRSZWN0KC00NCwgNDQsIDg4LCA2LCAzKTtcbiAgICAgIGNvbnN0IGJhckNvbG9yID0gcGN0IDw9IDAuMjUgPyAweGUwNDgzOCA6IHBjdCA8PSAwLjUgPyAweGUyYTczOCA6IDB4NWVlNjk0O1xuICAgICAgdmlzLnJlc2VydmVCYXIuZmlsbFN0eWxlKGJhckNvbG9yLCAxKTtcbiAgICAgIHZpcy5yZXNlcnZlQmFyLmZpbGxSb3VuZGVkUmVjdCgtNDQsIDQ0LCBNYXRoLm1heCg0LCA4OCAqIHBjdCksIDYsIDMpO1xuXG4gICAgICAvLyBTaG93IHB1bHNpbmcgYmFkZ2UgaWYgdGhpcyBRb2xscWEgaGFzIGFuIGFjdGl2ZSB3YWl0aW5nIG9yZGVyIGRlc3RpbmVkIGZvciBpdFxuICAgICAgY29uc3Qgd2FpdGluZ09yZGVyID0gdGhpcy5vcmRlcnMuZmluZCgobykgPT4gIW8uaW5UcmFuc2l0ICYmIG8udG8gPT09IHopO1xuICAgICAgaWYgKHdhaXRpbmdPcmRlciAmJiB0aGlzLnNjcmVlblN0YXRlID09PSAncGxheWluZycpIHtcbiAgICAgICAgdmlzLm9yZGVyQmFkZ2Uuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgICAgdmlzLm9yZGVyQmFkZ2Uuc2V0U2NhbGUocHVsc2UpO1xuICAgICAgICB2aXMub3JkZXJCYWRnZVRleHQuc2V0VGV4dChgJHt3YWl0aW5nT3JkZXIudGFyZ2V0UXR5fWApO1xuICAgICAgICB2aXMub3JkZXJCYWRnZUJnLmNsZWFyKCk7XG4gICAgICAgIGNvbnN0IGlzVXJnZW50ID0gd2FpdGluZ09yZGVyLnVyZ2VudCB8fCB3YWl0aW5nT3JkZXIudGltZUxlZnQgPD0gMTI7XG4gICAgICAgIHZpcy5vcmRlckJhZGdlQmcuZmlsbFN0eWxlKGlzVXJnZW50ID8gMHhjODNhMmIgOiAweGM4NTIzMiwgMC45Nik7XG4gICAgICAgIHZpcy5vcmRlckJhZGdlQmcubGluZVN0eWxlKDIsIDB4ZjRkMjdhLCAxKTtcbiAgICAgICAgdmlzLm9yZGVyQmFkZ2VCZy5maWxsUm91bmRlZFJlY3QoLTMwLCAtMTUsIDYwLCAzMCwgOCk7XG4gICAgICAgIHZpcy5vcmRlckJhZGdlQmcuc3Ryb2tlUm91bmRlZFJlY3QoLTMwLCAtMTUsIDYwLCAzMCwgOCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2aXMub3JkZXJCYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGdldEFjY3VyYWN5UGN0KCk6IG51bWJlciB7XG4gICAgaWYgKHRoaXMuZGVsaXZlcmllc0NvbXBsZXRlZCA9PT0gMCkgcmV0dXJuIDEwMDtcbiAgICByZXR1cm4gTWF0aC5yb3VuZCgodGhpcy5hY2N1cmF0ZURlbGl2ZXJpZXMgLyB0aGlzLmRlbGl2ZXJpZXNDb21wbGV0ZWQpICogMTAwKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgY29uc3Qgc2Vhc29uID0gdGhpcy5nZXRDdXJyZW50U2Vhc29uKCk7XG4gICAgY29uc3QgbWluUmVzZXJ2ZSA9IE1hdGgubWluKHRoaXMucmVzZXJ2ZXMuY29hc3QsIHRoaXMucmVzZXJ2ZXMudGVycmFjZXMsIHRoaXMucmVzZXJ2ZXMuaGlnaGxhbmRzKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlblN0YXRlLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBoaWdoU2NvcmU6IHRoaXMuaGlnaFNjb3JlLFxuICAgICAgc2Vhc29uOiBzZWFzb24uc2Vhc29uLFxuICAgICAgc2Vhc29uTmFtZTogc2Vhc29uLm5hbWUsXG4gICAgICBpc0VsTmlubzogc2Vhc29uLmlzRWxOaW5vLFxuICAgICAgZGVsaXZlcmllc0NvbXBsZXRlZDogdGhpcy5kZWxpdmVyaWVzQ29tcGxldGVkLFxuICAgICAgc2Vhc29uRGVsaXZlcmllczogdGhpcy5zZWFzb25EZWxpdmVyaWVzLFxuICAgICAgc2Vhc29uVGFyZ2V0OiBzZWFzb24udGFyZ2V0RGVsaXZlcmllcyxcbiAgICAgIGFjY3VyYXRlRGVsaXZlcmllczogdGhpcy5hY2N1cmF0ZURlbGl2ZXJpZXMsXG4gICAgICB0b3RhbERpc3BhdGNoZXM6IHRoaXMudG90YWxEaXNwYXRjaGVzLFxuICAgICAgYWNjdXJhY3lQY3Q6IHRoaXMuZ2V0QWNjdXJhY3lQY3QoKSxcbiAgICAgIHN0cmVhazogdGhpcy5zdHJlYWssXG4gICAgICBiZXN0U3RyZWFrOiB0aGlzLmJlc3RTdHJlYWssXG4gICAgICByZXNlcnZlczoge1xuICAgICAgICBjb2FzdDogTWF0aC5yb3VuZCh0aGlzLnJlc2VydmVzLmNvYXN0KSxcbiAgICAgICAgdGVycmFjZXM6IE1hdGgucm91bmQodGhpcy5yZXNlcnZlcy50ZXJyYWNlcyksXG4gICAgICAgIGhpZ2hsYW5kczogTWF0aC5yb3VuZCh0aGlzLnJlc2VydmVzLmhpZ2hsYW5kcyksXG4gICAgICB9LFxuICAgICAgYWN0aXZlT3JkZXJzQ291bnQ6IHRoaXMub3JkZXJzLmZpbHRlcigobykgPT4gIW8uaW5UcmFuc2l0KS5sZW5ndGgsXG4gICAgICBhY3RpdmVSdW5uZXJzQ291bnQ6IHRoaXMucnVubmVycy5sZW5ndGgsXG4gICAgICB1bmxvY2tlZFNob3J0Y3V0czogQXJyYXkuZnJvbSh0aGlzLnVubG9ja2VkU2hvcnRjdXRzKSxcbiAgICAgIGxpdmVzOiBNYXRoLmNlaWwobWluUmVzZXJ2ZSAvIDM0KSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICB4OiBNYXRoLnJvdW5kKHRoaXMuZ2V0Tm9kZVBvcygndGVycmFjZXMnKS54KSxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLmdldE5vZGVQb3MoJ3RlcnJhY2VzJykueSksXG4gICAgICB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHN5bmNIdWQoKTogdm9pZCB7XG4gICAgdGhpcy5odWQudXBkYXRlSHVkKHRoaXMuZ2V0U25hcHNob3QoKSwgdGhpcy5vcmRlcnMpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwYXVzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHBhdXNlZDtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuRmlyc3RXYWl0aW5nT3JkZXIoKTogdm9pZCB7XG4gICAgY29uc3QgZmlyc3QgPSB0aGlzLm9yZGVycy5maW5kKChvKSA9PiAhby5pblRyYW5zaXQpO1xuICAgIGlmIChmaXJzdCkgdGhpcy5vcGVuT3JkZXJJblF1aXB1KGZpcnN0LmlkKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwYXRjaE9wZW5PcmRlckZvclRlc3QoZXhhY3QgPSB0cnVlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRPcmRlcklkID09PSBudWxsKSB7XG4gICAgICB0aGlzLm9wZW5GaXJzdFdhaXRpbmdPcmRlcigpO1xuICAgIH1cbiAgICBjb25zdCBvcmQgPSB0aGlzLm9yZGVycy5maW5kKChvKSA9PiBvLmlkID09PSB0aGlzLnNlbGVjdGVkT3JkZXJJZCk7XG4gICAgaWYgKCFvcmQpIHJldHVybjtcbiAgICB0aGlzLmh1ZC5zZXRFbmNvZGVkRGlnaXRzRm9yVGVzdChleGFjdCA/IG9yZC50YXJnZXRRdHkgOiBNYXRoLm1heCgwLCBvcmQudGFyZ2V0UXR5IC0gMTApKTtcbiAgICB0aGlzLmh1ZC50cmlnZ2VyRGlzcGF0Y2goKTtcbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgImltcG9ydCB7IE1hcE5vZGVDb25maWcsIE5vZGVJZCwgUmVzb3VyY2VUeXBlLCBSb2FkRWRnZUNvbmZpZywgU2Vhc29uQ29uZmlnLCBab25lSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBSRVNPVVJDRV9JTkZPOiBSZWNvcmQ8UmVzb3VyY2VUeXBlLCB7IG5hbWU6IHN0cmluZzsgZnJhbWU6IG51bWJlcjsgY29sb3I6IHN0cmluZyB9PiA9IHtcbiAgZmlzaDogeyBuYW1lOiAnRHJpZWQgRmlzaCcsIGZyYW1lOiAwLCBjb2xvcjogJyM0NWI4YjgnIH0sXG4gIHBvdGF0b2VzOiB7IG5hbWU6ICdQb3RhdG9lcyAmIE1haXplJywgZnJhbWU6IDEsIGNvbG9yOiAnI2UyYTczOCcgfSxcbiAgd29vbDogeyBuYW1lOiBcIkxsYW1hIFdvb2wgJiBDaCdhcmtpXCIsIGZyYW1lOiAyLCBjb2xvcjogJyM4ZTllZTgnIH0sXG59O1xuXG5leHBvcnQgY29uc3QgTUFQX05PREVTOiBSZWNvcmQ8Tm9kZUlkLCBNYXBOb2RlQ29uZmlnPiA9IHtcbiAgY29hc3Q6IHtcbiAgICBpZDogJ2NvYXN0JyxcbiAgICBuYW1lOiAnQ29hc3RhbCBRb2xscWEnLFxuICAgIHNob3J0TmFtZTogJ0NvYXN0JyxcbiAgICBlbGV2YXRpb25MYWJlbDogJzBtIFx1MDBCNyBQYWNpZmljIEJheScsXG4gICAgaXNRb2xscWE6IHRydWUsXG4gICAgcHJvZHVjZXM6ICdmaXNoJyxcbiAgICBueDogMC4yNCxcbiAgICBueTogMC41NCxcbiAgICBzcHJpdGVLZXk6ICdxb2xscWFfY29hc3QnLFxuICAgIGFjY2VudENvbG9yOiAnIzJjOWI5YicsXG4gIH0sXG4gIHRlcnJhY2VzOiB7XG4gICAgaWQ6ICd0ZXJyYWNlcycsXG4gICAgbmFtZTogJ1RlcnJhY2UgUW9sbHFhJyxcbiAgICBzaG9ydE5hbWU6ICdUZXJyYWNlcycsXG4gICAgZWxldmF0aW9uTGFiZWw6ICcyLDgwMG0gXHUwMEI3IEFuZGVuZXMnLFxuICAgIGlzUW9sbHFhOiB0cnVlLFxuICAgIHByb2R1Y2VzOiAncG90YXRvZXMnLFxuICAgIG54OiAwLjUwLFxuICAgIG55OiAwLjUyLFxuICAgIHNwcml0ZUtleTogJ3FvbGxxYV90ZXJyYWNlcycsXG4gICAgYWNjZW50Q29sb3I6ICcjZTJhNzM4JyxcbiAgfSxcbiAgaGlnaGxhbmRzOiB7XG4gICAgaWQ6ICdoaWdobGFuZHMnLFxuICAgIG5hbWU6ICdIaWdobGFuZCBRb2xscWEnLFxuICAgIHNob3J0TmFtZTogJ0hpZ2hsYW5kcycsXG4gICAgZWxldmF0aW9uTGFiZWw6ICc0LDIwMG0gXHUwMEI3IFB1bmEnLFxuICAgIGlzUW9sbHFhOiB0cnVlLFxuICAgIHByb2R1Y2VzOiAnd29vbCcsXG4gICAgbng6IDAuNzksXG4gICAgbnk6IDAuNTUsXG4gICAgc3ByaXRlS2V5OiAncW9sbHFhX2hpZ2hsYW5kcycsXG4gICAgYWNjZW50Q29sb3I6ICcjNmI4Y2Q5JyxcbiAgfSxcbiAgdGFtYm9fbm9ydGg6IHtcbiAgICBpZDogJ3RhbWJvX25vcnRoJyxcbiAgICBuYW1lOiAnTm9ydGggVGFtYm8gUGFzcycsXG4gICAgc2hvcnROYW1lOiAnTi4gVGFtYm8nLFxuICAgIGVsZXZhdGlvbkxhYmVsOiAnMyw2MDBtIFx1MDBCNyBSZWxheScsXG4gICAgaXNRb2xscWE6IGZhbHNlLFxuICAgIG54OiAwLjYyLFxuICAgIG55OiAwLjIzLFxuICAgIHNwcml0ZUtleTogJ3RhbWJvX3N0YXRpb24nLFxuICAgIGFjY2VudENvbG9yOiAnI2Q0OGM0NicsXG4gIH0sXG4gIHRhbWJvX3NvdXRoOiB7XG4gICAgaWQ6ICd0YW1ib19zb3V0aCcsXG4gICAgbmFtZTogJ1NvdXRoIEdvcmdlIFRhbWJvJyxcbiAgICBzaG9ydE5hbWU6ICdTLiBUYW1ibycsXG4gICAgZWxldmF0aW9uTGFiZWw6ICcyLDEwMG0gXHUwMEI3IFJlbGF5JyxcbiAgICBpc1FvbGxxYTogZmFsc2UsXG4gICAgbng6IDAuMzksXG4gICAgbnk6IDAuODAsXG4gICAgc3ByaXRlS2V5OiAndGFtYm9fc3RhdGlvbicsXG4gICAgYWNjZW50Q29sb3I6ICcjZDQ4YzQ2JyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBST0FEX0VER0VTOiBSb2FkRWRnZUNvbmZpZ1tdID0gW1xuICB7XG4gICAgaWQ6ICdicmlkZ2Vfd2VzdCcsXG4gICAgZnJvbTogJ2NvYXN0JyxcbiAgICB0bzogJ3RlcnJhY2VzJyxcbiAgICBsYWJlbDogJ0NhbnlvbiBSb3BlIEJyaWRnZScsXG4gICAgaXNCcmlkZ2U6IHRydWUsXG4gICAgdHJhdmVsU2Vjb25kczogMy40LFxuICAgIGN0cmxOeDogMC4zNyxcbiAgICBjdHJsTnk6IDAuNDgsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JyaWRnZV9lYXN0JyxcbiAgICBmcm9tOiAndGVycmFjZXMnLFxuICAgIHRvOiAnaGlnaGxhbmRzJyxcbiAgICBsYWJlbDogJ01pc3QgR29yZ2UgQnJpZGdlJyxcbiAgICBpc0JyaWRnZTogdHJ1ZSxcbiAgICB0cmF2ZWxTZWNvbmRzOiAzLjYsXG4gICAgY3RybE54OiAwLjY1LFxuICAgIGN0cmxOeTogMC41MCxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGV0b3VyX3N3JyxcbiAgICBmcm9tOiAnY29hc3QnLFxuICAgIHRvOiAndGFtYm9fc291dGgnLFxuICAgIGxhYmVsOiAnU291dGhlcm4gRm9vdGhpbGxzJyxcbiAgICBpc0JyaWRnZTogZmFsc2UsXG4gICAgdHJhdmVsU2Vjb25kczogMi44LFxuICAgIGN0cmxOeDogMC4yOSxcbiAgICBjdHJsTnk6IDAuNzIsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2RldG91cl9zdCcsXG4gICAgZnJvbTogJ3RhbWJvX3NvdXRoJyxcbiAgICB0bzogJ3RlcnJhY2VzJyxcbiAgICBsYWJlbDogJ1RlcnJhY2UgU3RlcHMnLFxuICAgIGlzQnJpZGdlOiBmYWxzZSxcbiAgICB0cmF2ZWxTZWNvbmRzOiAyLjcsXG4gICAgY3RybE54OiAwLjQ3LFxuICAgIGN0cmxOeTogMC43MixcbiAgfSxcbiAge1xuICAgIGlkOiAnZGV0b3VyX3RuJyxcbiAgICBmcm9tOiAndGVycmFjZXMnLFxuICAgIHRvOiAndGFtYm9fbm9ydGgnLFxuICAgIGxhYmVsOiAnVXBwZXIgU3RvbmUgVHJhaWwnLFxuICAgIGlzQnJpZGdlOiBmYWxzZSxcbiAgICB0cmF2ZWxTZWNvbmRzOiAyLjgsXG4gICAgY3RybE54OiAwLjU0LFxuICAgIGN0cmxOeTogMC4zMixcbiAgfSxcbiAge1xuICAgIGlkOiAnZGV0b3VyX25oJyxcbiAgICBmcm9tOiAndGFtYm9fbm9ydGgnLFxuICAgIHRvOiAnaGlnaGxhbmRzJyxcbiAgICBsYWJlbDogJ0dsYWNpYWwgUmlkZ2UgUGF0aCcsXG4gICAgaXNCcmlkZ2U6IGZhbHNlLFxuICAgIHRyYXZlbFNlY29uZHM6IDIuOCxcbiAgICBjdHJsTng6IDAuNzQsXG4gICAgY3RybE55OiAwLjMyLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzZWNyZXRfcmlkZ2UnLFxuICAgIGZyb206ICdjb2FzdCcsXG4gICAgdG86ICd0YW1ib19ub3J0aCcsXG4gICAgbGFiZWw6ICdIaWdoIFJpZGdlIFNob3J0Y3V0JyxcbiAgICBpc0JyaWRnZTogZmFsc2UsXG4gICAgaXNTZWNyZXQ6IHRydWUsXG4gICAgdW5sb2NrU3RyZWFrOiAyLFxuICAgIHRyYXZlbFNlY29uZHM6IDIuNSxcbiAgICBjdHJsTng6IDAuMzksXG4gICAgY3RybE55OiAwLjIxLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzZWNyZXRfY29uZG9yJyxcbiAgICBmcm9tOiAndGFtYm9fc291dGgnLFxuICAgIHRvOiAnaGlnaGxhbmRzJyxcbiAgICBsYWJlbDogJ0NvbmRvciBQYXNzIFNob3J0Y3V0JyxcbiAgICBpc0JyaWRnZTogZmFsc2UsXG4gICAgaXNTZWNyZXQ6IHRydWUsXG4gICAgdW5sb2NrU3RyZWFrOiA0LFxuICAgIHRyYXZlbFNlY29uZHM6IDIuNixcbiAgICBjdHJsTng6IDAuNjQsXG4gICAgY3RybE55OiAwLjgwLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFNFQVNPTlM6IFNlYXNvbkNvbmZpZ1tdID0gW1xuICB7XG4gICAgc2Vhc29uOiAxLFxuICAgIG5hbWU6ICdIYXJ2ZXN0IEVxdWlsaWJyaXVtJyxcbiAgICBpc0VsTmlubzogZmFsc2UsXG4gICAgZWxOaW5vTm90ZTogJ0NhbG0gQW5kZXMgXHUwMEI3IEJhbGFuY2UgdmVydGljYWwgdHJhZGUnLFxuICAgIHRhcmdldERlbGl2ZXJpZXM6IDMsXG4gICAgZHJhaW5QZXJTZWM6IHsgY29hc3Q6IDAuNzUsIHRlcnJhY2VzOiAwLjc1LCBoaWdobGFuZHM6IDAuNzUgfSxcbiAgICBvcmRlckludGVydmFsU2VjOiAxMSxcbiAgICBvcmRlckR1cmF0aW9uU2VjOiA0NixcbiAgICBicmlkZ2VIYXphcmRDaGFuY2U6IDAuMCxcbiAgICBmb2dIYXphcmRDaGFuY2U6IDAuMCxcbiAgfSxcbiAge1xuICAgIHNlYXNvbjogMixcbiAgICBuYW1lOiAnQ29hc3RhbCBFbCBOaVx1MDBGMW8nLFxuICAgIGlzRWxOaW5vOiB0cnVlLFxuICAgIGVsTmlub05vdGU6ICdXYXJtIGN1cnJlbnRzISBDb2FzdCBkcmFpbnMgZmFzdGVyICYgYnJpZGdlcyBzd2F5JyxcbiAgICB0YXJnZXREZWxpdmVyaWVzOiA0LFxuICAgIGRyYWluUGVyU2VjOiB7IGNvYXN0OiAxLjM1LCB0ZXJyYWNlczogMC45LCBoaWdobGFuZHM6IDAuODUgfSxcbiAgICBvcmRlckludGVydmFsU2VjOiAxMCxcbiAgICBvcmRlckR1cmF0aW9uU2VjOiA0MixcbiAgICBicmlkZ2VIYXphcmRDaGFuY2U6IDAuNDUsXG4gICAgZm9nSGF6YXJkQ2hhbmNlOiAwLjE1LFxuICB9LFxuICB7XG4gICAgc2Vhc29uOiAzLFxuICAgIG5hbWU6ICdBbmRlYW4gQ2xvdWQgTWlzdCcsXG4gICAgaXNFbE5pbm86IGZhbHNlLFxuICAgIGVsTmlub05vdGU6ICdTaGlmdGluZyBtb3VudGFpbiBmb2cgc2xvd3MgZ29yZ2UgcnVubmVycycsXG4gICAgdGFyZ2V0RGVsaXZlcmllczogNCxcbiAgICBkcmFpblBlclNlYzogeyBjb2FzdDogMC45NSwgdGVycmFjZXM6IDEuMjUsIGhpZ2hsYW5kczogMS4wNSB9LFxuICAgIG9yZGVySW50ZXJ2YWxTZWM6IDkuNSxcbiAgICBvcmRlckR1cmF0aW9uU2VjOiA0MCxcbiAgICBicmlkZ2VIYXphcmRDaGFuY2U6IDAuMzUsXG4gICAgZm9nSGF6YXJkQ2hhbmNlOiAwLjY1LFxuICB9LFxuICB7XG4gICAgc2Vhc29uOiA0LFxuICAgIG5hbWU6ICdFbCBOaVx1MDBGMW8gSGlnaGxhbmQgRnJvc3QnLFxuICAgIGlzRWxOaW5vOiB0cnVlLFxuICAgIGVsTmlub05vdGU6ICdTZXZlcmUgZmFtaW5lIHRocmVhdCEgV2F0Y2ggemVyb3MgaW4gcXVpcHUgdGFsbGllcycsXG4gICAgdGFyZ2V0RGVsaXZlcmllczogNSxcbiAgICBkcmFpblBlclNlYzogeyBjb2FzdDogMS4zLCB0ZXJyYWNlczogMS4yNSwgaGlnaGxhbmRzOiAxLjQ1IH0sXG4gICAgb3JkZXJJbnRlcnZhbFNlYzogOC44LFxuICAgIG9yZGVyRHVyYXRpb25TZWM6IDM4LFxuICAgIGJyaWRnZUhhemFyZENoYW5jZTogMC42LFxuICAgIGZvZ0hhemFyZENoYW5jZTogMC42LFxuICB9LFxuICB7XG4gICAgc2Vhc29uOiA1LFxuICAgIG5hbWU6ICdHcmVhdCBJbXBlcmlhbCBSZWxpZWYnLFxuICAgIGlzRWxOaW5vOiB0cnVlLFxuICAgIGVsTmlub05vdGU6ICdGaW5hbCBFbCBOaVx1MDBGMW8gY2xpbWF4ISBIb2xkIGFsbCB0aHJlZSBRb2xscWFzJyxcbiAgICB0YXJnZXREZWxpdmVyaWVzOiA1LFxuICAgIGRyYWluUGVyU2VjOiB7IGNvYXN0OiAxLjQ1LCB0ZXJyYWNlczogMS40LCBoaWdobGFuZHM6IDEuNDUgfSxcbiAgICBvcmRlckludGVydmFsU2VjOiA4LjIsXG4gICAgb3JkZXJEdXJhdGlvblNlYzogMzYsXG4gICAgYnJpZGdlSGF6YXJkQ2hhbmNlOiAwLjcsXG4gICAgZm9nSGF6YXJkQ2hhbmNlOiAwLjcsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgWk9ORV9JRFM6IFpvbmVJZFtdID0gWydjb2FzdCcsICd0ZXJyYWNlcycsICdoaWdobGFuZHMnXTtcblxuLyoqIFByZWNvbXB1dGVkIGN1cmF0ZWQgY2FuZGlkYXRlIHJvdXRlcyBiZXR3ZWVuIGV2ZXJ5IHBhaXIgb2YgUW9sbHFhIHpvbmVzICovXG5leHBvcnQgY29uc3QgQ0FORElEQVRFX1BBVEhTOiBSZWNvcmQ8c3RyaW5nLCB7IGxhYmVsOiBzdHJpbmc7IG5vZGVzOiBOb2RlSWRbXTsgZWRnZUlkczogc3RyaW5nW10gfVtdPiA9IHtcbiAgJ2NvYXN0LT50ZXJyYWNlcyc6IFtcbiAgICB7IGxhYmVsOiAnQ2FueW9uIFJvcGUgQnJpZGdlIChEaXJlY3QpJywgbm9kZXM6IFsnY29hc3QnLCAndGVycmFjZXMnXSwgZWRnZUlkczogWydicmlkZ2Vfd2VzdCddIH0sXG4gICAgeyBsYWJlbDogJ1NvdXRoIEdvcmdlIFRhbWJvIChEZXRvdXIpJywgbm9kZXM6IFsnY29hc3QnLCAndGFtYm9fc291dGgnLCAndGVycmFjZXMnXSwgZWRnZUlkczogWydkZXRvdXJfc3cnLCAnZGV0b3VyX3N0J10gfSxcbiAgICB7IGxhYmVsOiAnSGlnaCBSaWRnZSBFeHByZXNzIChTaG9ydGN1dCknLCBub2RlczogWydjb2FzdCcsICd0YW1ib19ub3J0aCcsICd0ZXJyYWNlcyddLCBlZGdlSWRzOiBbJ3NlY3JldF9yaWRnZScsICdkZXRvdXJfdG4nXSB9LFxuICBdLFxuICAndGVycmFjZXMtPmNvYXN0JzogW1xuICAgIHsgbGFiZWw6ICdDYW55b24gUm9wZSBCcmlkZ2UgKERpcmVjdCknLCBub2RlczogWyd0ZXJyYWNlcycsICdjb2FzdCddLCBlZGdlSWRzOiBbJ2JyaWRnZV93ZXN0J10gfSxcbiAgICB7IGxhYmVsOiAnU291dGggR29yZ2UgVGFtYm8gKERldG91ciknLCBub2RlczogWyd0ZXJyYWNlcycsICd0YW1ib19zb3V0aCcsICdjb2FzdCddLCBlZGdlSWRzOiBbJ2RldG91cl9zdCcsICdkZXRvdXJfc3cnXSB9LFxuICAgIHsgbGFiZWw6ICdIaWdoIFJpZGdlIEV4cHJlc3MgKFNob3J0Y3V0KScsIG5vZGVzOiBbJ3RlcnJhY2VzJywgJ3RhbWJvX25vcnRoJywgJ2NvYXN0J10sIGVkZ2VJZHM6IFsnZGV0b3VyX3RuJywgJ3NlY3JldF9yaWRnZSddIH0sXG4gIF0sXG4gICd0ZXJyYWNlcy0+aGlnaGxhbmRzJzogW1xuICAgIHsgbGFiZWw6ICdNaXN0IEdvcmdlIEJyaWRnZSAoRGlyZWN0KScsIG5vZGVzOiBbJ3RlcnJhY2VzJywgJ2hpZ2hsYW5kcyddLCBlZGdlSWRzOiBbJ2JyaWRnZV9lYXN0J10gfSxcbiAgICB7IGxhYmVsOiAnTm9ydGggVGFtYm8gUGFzcyAoRGV0b3VyKScsIG5vZGVzOiBbJ3RlcnJhY2VzJywgJ3RhbWJvX25vcnRoJywgJ2hpZ2hsYW5kcyddLCBlZGdlSWRzOiBbJ2RldG91cl90bicsICdkZXRvdXJfbmgnXSB9LFxuICAgIHsgbGFiZWw6ICdDb25kb3IgUGFzcyBFeHByZXNzIChTaG9ydGN1dCknLCBub2RlczogWyd0ZXJyYWNlcycsICd0YW1ib19zb3V0aCcsICdoaWdobGFuZHMnXSwgZWRnZUlkczogWydkZXRvdXJfc3QnLCAnc2VjcmV0X2NvbmRvciddIH0sXG4gIF0sXG4gICdoaWdobGFuZHMtPnRlcnJhY2VzJzogW1xuICAgIHsgbGFiZWw6ICdNaXN0IEdvcmdlIEJyaWRnZSAoRGlyZWN0KScsIG5vZGVzOiBbJ2hpZ2hsYW5kcycsICd0ZXJyYWNlcyddLCBlZGdlSWRzOiBbJ2JyaWRnZV9lYXN0J10gfSxcbiAgICB7IGxhYmVsOiAnTm9ydGggVGFtYm8gUGFzcyAoRGV0b3VyKScsIG5vZGVzOiBbJ2hpZ2hsYW5kcycsICd0YW1ib19ub3J0aCcsICd0ZXJyYWNlcyddLCBlZGdlSWRzOiBbJ2RldG91cl9uaCcsICdkZXRvdXJfdG4nXSB9LFxuICAgIHsgbGFiZWw6ICdDb25kb3IgUGFzcyBFeHByZXNzIChTaG9ydGN1dCknLCBub2RlczogWydoaWdobGFuZHMnLCAndGFtYm9fc291dGgnLCAndGVycmFjZXMnXSwgZWRnZUlkczogWydzZWNyZXRfY29uZG9yJywgJ2RldG91cl9zdCddIH0sXG4gIF0sXG4gICdjb2FzdC0+aGlnaGxhbmRzJzogW1xuICAgIHsgbGFiZWw6ICdEdWFsIFJvcGUgQnJpZGdlcyAoRGlyZWN0KScsIG5vZGVzOiBbJ2NvYXN0JywgJ3RlcnJhY2VzJywgJ2hpZ2hsYW5kcyddLCBlZGdlSWRzOiBbJ2JyaWRnZV93ZXN0JywgJ2JyaWRnZV9lYXN0J10gfSxcbiAgICB7IGxhYmVsOiAnSGlnaCBSaWRnZSBFeHByZXNzIChTaG9ydGN1dCknLCBub2RlczogWydjb2FzdCcsICd0YW1ib19ub3J0aCcsICdoaWdobGFuZHMnXSwgZWRnZUlkczogWydzZWNyZXRfcmlkZ2UnLCAnZGV0b3VyX25oJ10gfSxcbiAgICB7IGxhYmVsOiAnQ29uZG9yIFBhc3MgRXhwcmVzcyAoU2hvcnRjdXQpJywgbm9kZXM6IFsnY29hc3QnLCAndGFtYm9fc291dGgnLCAnaGlnaGxhbmRzJ10sIGVkZ2VJZHM6IFsnZGV0b3VyX3N3JywgJ3NlY3JldF9jb25kb3InXSB9LFxuICAgIHsgbGFiZWw6ICdGdWxsIFRhbWJvIEJ5cGFzcyAoU2FmZSknLCBub2RlczogWydjb2FzdCcsICd0YW1ib19zb3V0aCcsICd0ZXJyYWNlcycsICd0YW1ib19ub3J0aCcsICdoaWdobGFuZHMnXSwgZWRnZUlkczogWydkZXRvdXJfc3cnLCAnZGV0b3VyX3N0JywgJ2RldG91cl90bicsICdkZXRvdXJfbmgnXSB9LFxuICBdLFxuICAnaGlnaGxhbmRzLT5jb2FzdCc6IFtcbiAgICB7IGxhYmVsOiAnRHVhbCBSb3BlIEJyaWRnZXMgKERpcmVjdCknLCBub2RlczogWydoaWdobGFuZHMnLCAndGVycmFjZXMnLCAnY29hc3QnXSwgZWRnZUlkczogWydicmlkZ2VfZWFzdCcsICdicmlkZ2Vfd2VzdCddIH0sXG4gICAgeyBsYWJlbDogJ0hpZ2ggUmlkZ2UgRXhwcmVzcyAoU2hvcnRjdXQpJywgbm9kZXM6IFsnaGlnaGxhbmRzJywgJ3RhbWJvX25vcnRoJywgJ2NvYXN0J10sIGVkZ2VJZHM6IFsnZGV0b3VyX25oJywgJ3NlY3JldF9yaWRnZSddIH0sXG4gICAgeyBsYWJlbDogJ0NvbmRvciBQYXNzIEV4cHJlc3MgKFNob3J0Y3V0KScsIG5vZGVzOiBbJ2hpZ2hsYW5kcycsICd0YW1ib19zb3V0aCcsICdjb2FzdCddLCBlZGdlSWRzOiBbJ3NlY3JldF9jb25kb3InLCAnZGV0b3VyX3N3J10gfSxcbiAgICB7IGxhYmVsOiAnRnVsbCBUYW1ibyBCeXBhc3MgKFNhZmUpJywgbm9kZXM6IFsnaGlnaGxhbmRzJywgJ3RhbWJvX25vcnRoJywgJ3RlcnJhY2VzJywgJ3RhbWJvX3NvdXRoJywgJ2NvYXN0J10sIGVkZ2VJZHM6IFsnZGV0b3VyX25oJywgJ2RldG91cl90bicsICdkZXRvdXJfc3QnLCAnZGV0b3VyX3N3J10gfSxcbiAgXSxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRFZGdlQnlJZChlZGdlSWQ6IHN0cmluZyk6IFJvYWRFZGdlQ29uZmlnIHtcbiAgY29uc3QgZm91bmQgPSBST0FEX0VER0VTLmZpbmQoKGUpID0+IGUuaWQgPT09IGVkZ2VJZCk7XG4gIGlmICghZm91bmQpIHRocm93IG5ldyBFcnJvcihgVW5rbm93biBlZGdlOiAke2VkZ2VJZH1gKTtcbiAgcmV0dXJuIGZvdW5kO1xufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYW5kZWFuX2JnbS5tcDMnLFxuICBrbm90X3RpZTogJ2Fzc2V0cy9hdWRpby9zZnhfa25vdF90aWUud2F2JyxcbiAga25vdF91bnRpZTogJ2Fzc2V0cy9hdWRpby9zZnhfa25vdF91bnRpZS53YXYnLFxuICBjb25jaDogJ2Fzc2V0cy9hdWRpby9zZnhfY29uY2gud2F2JyxcbiAgZGVsaXZlcl9vazogJ2Fzc2V0cy9hdWRpby9zZnhfZGVsaXZlcl9vay53YXYnLFxuICBkZWxpdmVyX2JhZDogJ2Fzc2V0cy9hdWRpby9zZnhfZGVsaXZlcl9iYWQud2F2JyxcbiAgYnJpZGdlX2NvbGxhcHNlOiAnYXNzZXRzL2F1ZGlvL3NmeF9icmlkZ2VfY29sbGFwc2Uud2F2JyxcbiAgZm9nOiAnYXNzZXRzL2F1ZGlvL3NmeF9mb2cud2F2JyxcbiAgZmFtaW5lX3dhcm46ICdhc3NldHMvYXVkaW8vc2Z4X2ZhbWluZV93YXJuLndhdicsXG4gIHVubG9jazogJ2Fzc2V0cy9hdWRpby9zZnhfdW5sb2NrLndhdicsXG4gIHVpOiAnYXNzZXRzL2F1ZGlvL3NmeF91aS53YXYnLFxufTtcblxuY2xhc3MgU291bmRTeXN0ZW0ge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2FuZGVhbl9xdWlwdV9yZWxheV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgaW5pdEFuZFBsYXlCZ20oKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoVFJBQ0tTKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleToga2V5b2YgdHlwZW9mIFRSQUNLUywgdm9sdW1lID0gMC43NSwgaml0dGVyID0gMC4wNCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyIH0pO1xuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBzb3VuZCA9IG5ldyBTb3VuZFN5c3RlbSgpO1xuIiwgImltcG9ydCB7IE1BUF9OT0RFUywgUkVTT1VSQ0VfSU5GTywgWk9ORV9JRFMgfSBmcm9tICcuLi9kYXRhL3dvcmxkQ29uZmlnJztcbmltcG9ydCB7IEdhbWVTdGF0ZVNuYXBzaG90LCBSb3V0ZU9wdGlvbiwgVHJhZGVPcmRlciwgWm9uZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgc291bmQgfSBmcm9tICcuL3NvdW5kJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblN0YXJ0R2FtZTogKCkgPT4gdm9pZDtcbiAgb25SZXN0YXJ0R2FtZTogKCkgPT4gdm9pZDtcbiAgb25Db250aW51ZUVuZGxlc3M6ICgpID0+IHZvaWQ7XG4gIG9uU2VsZWN0T3JkZXI6IChvcmRlcklkOiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uQ2xvc2VRdWlwdTogKCkgPT4gdm9pZDtcbiAgb25TZWxlY3RSb3V0ZTogKHJvdXRlSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgb25EaXNwYXRjaDogKGVuY29kZWRRdHk6IG51bWJlciwgcm91dGVJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvblBhdXNlQ2hhbmdlOiAocGF1c2VkOiBib29sZWFuKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgY2FsbGJhY2tzOiBIdWRDYWxsYmFja3M7XG4gIHByaXZhdGUgYWN0aXZlT3JkZXI6IFRyYWRlT3JkZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhY3RpdmVSb3V0ZXM6IFJvdXRlT3B0aW9uW10gPSBbXTtcbiAgcHJpdmF0ZSBzZWxlY3RlZFJvdXRlSWQgPSAnJztcbiAgcHJpdmF0ZSBkaWdpdHMgPSB7IGh1bmRyZWRzOiAwLCB0ZW5zOiAwLCBvbmVzOiAwIH07XG4gIHByaXZhdGUgdG9hc3RUaW1lcjogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYm91bmRLZXlIYW5kbGVyOiAoZTogS2V5Ym9hcmRFdmVudCkgPT4gdm9pZDtcblxuICAvLyBDYWNoZWQgRE9NIG5vZGVzXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaGVscE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVuZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgYm90dG9tQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1iYXInKSE7XG4gIHByaXZhdGUgcXVpcHVEcmF3ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncXVpcHUtZHJhd2VyJykhO1xuICBwcml2YXRlIGV2ZW50VG9hc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtdG9hc3QnKSE7XG5cbiAgcHJpdmF0ZSBzZWFzb25QaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYXNvbi1waWxsJykhO1xuICBwcml2YXRlIHNlYXNvblRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYXNvbi10aXRsZScpITtcbiAgcHJpdmF0ZSBzZWFzb25Qcm9ncmVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFzb24tcHJvZ3Jlc3MnKSE7XG4gIHByaXZhdGUgaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICBwcml2YXRlIGh1ZEFjY3VyYWN5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1hY2N1cmFjeScpITtcbiAgcHJpdmF0ZSBodWRTdHJlYWsgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXN0cmVhaycpITtcbiAgcHJpdmF0ZSBvcmRlcnNEb2NrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29yZGVycy1kb2NrJykhO1xuICBwcml2YXRlIHNob3J0Y3V0VGV4dCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzaG9ydGN1dC10ZXh0JykhO1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSE7XG5cbiAgcHJpdmF0ZSBxdWlwdU9yZGVyVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncXVpcHUtb3JkZXItdGl0bGUnKSE7XG4gIHByaXZhdGUgcXVpcHVPcmRlclN1YiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdxdWlwdS1vcmRlci1zdWInKSE7XG4gIHByaXZhdGUgcXVpcHVUYXJnZXRWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncXVpcHUtdGFyZ2V0LXZhbCcpITtcbiAgcHJpdmF0ZSBxdWlwdUVuY29kZWRWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncXVpcHUtZW5jb2RlZC12YWwnKSE7XG4gIHByaXZhdGUgcm91dGVPcHRpb25zRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncm91dGUtb3B0aW9ucycpITtcblxuICBwcml2YXRlIGVuZENyZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1jcmVzdCcpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVzYycpITtcbiAgcHJpdmF0ZSBlbmRTY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc2NvcmUnKSE7XG4gIHByaXZhdGUgZW5kQmVzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtYmVzdCcpITtcbiAgcHJpdmF0ZSBlbmRBY2N1cmFjeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtYWNjdXJhY3knKSE7XG4gIHByaXZhdGUgZW5kRGVsaXZlcmllcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVsaXZlcmllcycpITtcbiAgcHJpdmF0ZSBidG5FbmRsZXNzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1lbmRsZXNzJykhO1xuXG4gIGNvbnN0cnVjdG9yKGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy5jYWxsYmFja3MgPSBjYWxsYmFja3M7XG4gICAgdGhpcy5ib3VuZEtleUhhbmRsZXIgPSB0aGlzLmhhbmRsZUtleURvd24uYmluZCh0aGlzKTtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdm9pZCBzb3VuZC5pbml0QW5kUGxheUJnbSgpO1xuICAgICAgc291bmQucGxheSgndWknLCAwLjcpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHZvaWQgc291bmQuaW5pdEFuZFBsYXlCZ20oKTtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpJywgMC43KTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uUmVzdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRW5kbGVzcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpJywgMC43KTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQ29udGludWVFbmRsZXNzKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1x1RDgzRFx1REQwNycgOiAnXHVEODNEXHVERDBBJztcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpJywgMC42KTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblBhdXNlQ2hhbmdlKHRydWUpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1oZWxwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQucGxheSgndWknLCAwLjYpO1xuICAgICAgdGhpcy5oZWxwT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uUGF1c2VDaGFuZ2UoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1xdWlwdScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLnBsYXkoJ3VpJywgMC42KTtcbiAgICAgIHRoaXMuY2xvc2VRdWlwdURyYXdlcigpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25DbG9zZVF1aXB1KCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRpc3BhdGNoJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy50cmlnZ2VyRGlzcGF0Y2goKTtcbiAgICB9KTtcblxuICAgIC8vIEtub3QgKy8tIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLmtub3QtYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHRpZXIgPSBidG4uZGF0YXNldC50aWVyIGFzICdodW5kcmVkcycgfCAndGVucycgfCAnb25lcyc7XG4gICAgICAgIGNvbnN0IGRlbHRhID0gTnVtYmVyKGJ0bi5kYXRhc2V0LmRlbHRhIHx8ICcwJyk7XG4gICAgICAgIHRoaXMuYWRqdXN0RGlnaXQodGllciwgZGVsdGEpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBEaXJlY3QgdGFwIG9uIGJlYWQgc3RyaXAgYWRkcyBhIGtub3QgKHdyYXBzIDkgLT4gMClcbiAgICAoWydodW5kcmVkcycsICd0ZW5zJywgJ29uZXMnXSBhcyBjb25zdCkuZm9yRWFjaCgodGllcikgPT4ge1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGJlYWRzLSR7dGllcn1gKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG5leHQgPSAodGhpcy5kaWdpdHNbdGllcl0gKyAxKSAlIDEwO1xuICAgICAgICBjb25zdCBkZWx0YSA9IG5leHQgLSB0aGlzLmRpZ2l0c1t0aWVyXTtcbiAgICAgICAgdGhpcy5hZGp1c3REaWdpdCh0aWVyLCBkZWx0YSk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdGhpcy5ib3VuZEtleUhhbmRsZXIpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVLZXlEb3duKGU6IEtleWJvYXJkRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5xdWlwdURyYXdlci5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpIHx8ICF0aGlzLmFjdGl2ZU9yZGVyKSByZXR1cm47XG4gICAgY29uc3Qga2V5ID0gZS5rZXkudG9Mb3dlckNhc2UoKTtcbiAgICBpZiAoa2V5ID09PSAncScpIHRoaXMuYWRqdXN0RGlnaXQoJ2h1bmRyZWRzJywgMSk7XG4gICAgZWxzZSBpZiAoa2V5ID09PSAnYScpIHRoaXMuYWRqdXN0RGlnaXQoJ2h1bmRyZWRzJywgLTEpO1xuICAgIGVsc2UgaWYgKGtleSA9PT0gJ3cnKSB0aGlzLmFkanVzdERpZ2l0KCd0ZW5zJywgMSk7XG4gICAgZWxzZSBpZiAoa2V5ID09PSAncycpIHRoaXMuYWRqdXN0RGlnaXQoJ3RlbnMnLCAtMSk7XG4gICAgZWxzZSBpZiAoa2V5ID09PSAnZScpIHRoaXMuYWRqdXN0RGlnaXQoJ29uZXMnLCAxKTtcbiAgICBlbHNlIGlmIChrZXkgPT09ICdkJykgdGhpcy5hZGp1c3REaWdpdCgnb25lcycsIC0xKTtcbiAgICBlbHNlIGlmIChrZXkgPT09ICdlbnRlcicgfHwga2V5ID09PSAnICcpIHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHRoaXMudHJpZ2dlckRpc3BhdGNoKCk7XG4gICAgfSBlbHNlIGlmIChrZXkgPT09ICdlc2NhcGUnKSB7XG4gICAgICB0aGlzLmNsb3NlUXVpcHVEcmF3ZXIoKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQ2xvc2VRdWlwdSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWRqdXN0RGlnaXQodGllcjogJ2h1bmRyZWRzJyB8ICd0ZW5zJyB8ICdvbmVzJywgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHByZXYgPSB0aGlzLmRpZ2l0c1t0aWVyXTtcbiAgICBjb25zdCBuZXh0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oOSwgcHJldiArIGRlbHRhKSk7XG4gICAgaWYgKG5leHQgPT09IHByZXYpIHJldHVybjtcbiAgICB0aGlzLmRpZ2l0c1t0aWVyXSA9IG5leHQ7XG4gICAgc291bmQucGxheShuZXh0ID4gcHJldiA/ICdrbm90X3RpZScgOiAna25vdF91bnRpZScsIDAuNzgsIDAuMDYpO1xuICAgIGlmIChuYXZpZ2F0b3IudmlicmF0ZSkgbmF2aWdhdG9yLnZpYnJhdGUoMTApO1xuICAgIHRoaXMucmVuZGVyUXVpcHVDb3JkKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0RW5jb2RlZERpZ2l0c0ZvclRlc3QodmFsdWU6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbig5OTksIE1hdGgucm91bmQodmFsdWUpKSk7XG4gICAgdGhpcy5kaWdpdHMuaHVuZHJlZHMgPSBNYXRoLmZsb29yKGNsYW1wZWQgLyAxMDApO1xuICAgIHRoaXMuZGlnaXRzLnRlbnMgPSBNYXRoLmZsb29yKChjbGFtcGVkICUgMTAwKSAvIDEwKTtcbiAgICB0aGlzLmRpZ2l0cy5vbmVzID0gY2xhbXBlZCAlIDEwO1xuICAgIHRoaXMucmVuZGVyUXVpcHVDb3JkKCk7XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckRpc3BhdGNoKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hY3RpdmVPcmRlcikgcmV0dXJuO1xuICAgIGNvbnN0IGNob3NlbiA9IHRoaXMuYWN0aXZlUm91dGVzLmZpbmQoKHIpID0+IHIuaWQgPT09IHRoaXMuc2VsZWN0ZWRSb3V0ZUlkKTtcbiAgICBpZiAoIWNob3NlbiB8fCBjaG9zZW4uYmxvY2tlZCkge1xuICAgICAgdGhpcy5zaG93VG9hc3QoJ1NlbGVjdGVkIGJyaWRnZSBpcyBjb2xsYXBzZWQhIENob29zZSBhIFRhbWJvIGRldG91ciBvciBzaG9ydGN1dC4nLCAnd2FybicpO1xuICAgICAgc291bmQucGxheSgnZGVsaXZlcl9iYWQnLCAwLjY1KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3QgZW5jb2RlZCA9IHRoaXMuZGlnaXRzLmh1bmRyZWRzICogMTAwICsgdGhpcy5kaWdpdHMudGVucyAqIDEwICsgdGhpcy5kaWdpdHMub25lcztcbiAgICB0aGlzLmNhbGxiYWNrcy5vbkRpc3BhdGNoKGVuY29kZWQsIGNob3Nlbi5pZCk7XG4gICAgdGhpcy5jbG9zZVF1aXB1RHJhd2VyKCk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1RpdGxlKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuYm90dG9tQmFyLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmhlbHBPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuY2xvc2VRdWlwdURyYXdlcigpO1xuICB9XG5cbiAgcHVibGljIHNob3dQbGF5aW5nKCk6IHZvaWQge1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmhlbHBPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuYm90dG9tQmFyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHNvdW5kLmlzTXV0ZWQoKSA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gIH1cblxuICBwdWJsaWMgc2hvd0VuZFNjcmVlbih2aWN0b3J5OiBib29sZWFuLCBzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QsIHJlYXNvbjogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5jbG9zZVF1aXB1RHJhd2VyKCk7XG4gICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICB0aGlzLmVuZENyZXN0LnRleHRDb250ZW50ID0gJ01hc3RlciBRdWlwdWNhbWF5b2MgQ29tbWVuZGF0aW9uJztcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnQW5kZXMgU3VzdGFpbmVkIFRocm91Z2ggRWwgTmlcdTAwRjFvISc7XG4gICAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPSByZWFzb247XG4gICAgICB0aGlzLmJ0bkVuZGxlc3MuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kQ3Jlc3QudGV4dENvbnRlbnQgPSAnUHJvdmluY2lhbCBGYW1pbmUgUmVwb3J0JztcbiAgICAgIHRoaXMuZW5kVGl0bGUudGV4dENvbnRlbnQgPSAnU3RvcmVob3VzZSBSZXNlcnZlcyBFeGhhdXN0ZWQnO1xuICAgICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID0gcmVhc29uO1xuICAgICAgdGhpcy5idG5FbmRsZXNzLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgICB0aGlzLmVuZFNjb3JlLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnNjb3JlKTtcbiAgICB0aGlzLmVuZEJlc3QudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuaGlnaFNjb3JlKTtcbiAgICB0aGlzLmVuZEFjY3VyYWN5LnRleHRDb250ZW50ID0gYCR7c3RhdGUuYWNjdXJhY3lQY3R9JWA7XG4gICAgdGhpcy5lbmREZWxpdmVyaWVzLnRleHRDb250ZW50ID0gYCR7c3RhdGUuZGVsaXZlcmllc0NvbXBsZXRlZH0gLyAke3N0YXRlLmJlc3RTdHJlYWt9YDtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuUXVpcHVEcmF3ZXIob3JkZXI6IFRyYWRlT3JkZXIsIHJvdXRlczogUm91dGVPcHRpb25bXSk6IHZvaWQge1xuICAgIHRoaXMuYWN0aXZlT3JkZXIgPSBvcmRlcjtcbiAgICB0aGlzLmFjdGl2ZVJvdXRlcyA9IHJvdXRlcztcbiAgICB0aGlzLmRpZ2l0cyA9IHsgaHVuZHJlZHM6IDAsIHRlbnM6IDAsIG9uZXM6IDAgfTtcblxuICAgIC8vIEF1dG8tc2VsZWN0IGZhc3Rlc3Qgbm9uLWJsb2NrZWQgcm91dGVcbiAgICBjb25zdCBiZXN0T3BlbiA9IHJvdXRlc1xuICAgICAgLmZpbHRlcigocikgPT4gIXIuYmxvY2tlZClcbiAgICAgIC5zb3J0KChhLCBiKSA9PiBhLmVmZmVjdGl2ZVNlY29uZHMgLSBiLmVmZmVjdGl2ZVNlY29uZHMpWzBdO1xuICAgIHRoaXMuc2VsZWN0ZWRSb3V0ZUlkID0gYmVzdE9wZW4gPyBiZXN0T3Blbi5pZCA6IChyb3V0ZXNbMF0/LmlkID8/ICcnKTtcblxuICAgIGNvbnN0IGZyb21Ob2RlID0gTUFQX05PREVTW29yZGVyLmZyb21dO1xuICAgIGNvbnN0IHRvTm9kZSA9IE1BUF9OT0RFU1tvcmRlci50b107XG4gICAgY29uc3QgcmVzID0gUkVTT1VSQ0VfSU5GT1tvcmRlci5yZXNvdXJjZV07XG4gICAgdGhpcy5xdWlwdU9yZGVyVGl0bGUudGV4dENvbnRlbnQgPSBgUXVpcHUgQ29yZCAjJHtvcmRlci5pZH1gO1xuICAgIHRoaXMucXVpcHVPcmRlclN1Yi50ZXh0Q29udGVudCA9IGAke2Zyb21Ob2RlLnNob3J0TmFtZX0gXHUyMTkyICR7dG9Ob2RlLnNob3J0TmFtZX0gXHUwMEI3ICR7cmVzLm5hbWV9YDtcbiAgICB0aGlzLnF1aXB1VGFyZ2V0VmFsLnRleHRDb250ZW50ID0gU3RyaW5nKG9yZGVyLnRhcmdldFF0eSk7XG5cbiAgICB0aGlzLnJlbmRlclF1aXB1Q29yZCgpO1xuICAgIHRoaXMucmVuZGVyUm91dGVPcHRpb25zKCk7XG4gICAgdGhpcy5xdWlwdURyYXdlci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy5zZWxlY3RlZFJvdXRlSWQpIHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2VsZWN0Um91dGUodGhpcy5zZWxlY3RlZFJvdXRlSWQpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZWZyZXNoT3BlblJvdXRlcyhyb3V0ZXM6IFJvdXRlT3B0aW9uW10pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYWN0aXZlT3JkZXIgfHwgdGhpcy5xdWlwdURyYXdlci5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpKSByZXR1cm47XG4gICAgdGhpcy5hY3RpdmVSb3V0ZXMgPSByb3V0ZXM7XG4gICAgY29uc3QgY3VycmVudCA9IHJvdXRlcy5maW5kKChyKSA9PiByLmlkID09PSB0aGlzLnNlbGVjdGVkUm91dGVJZCk7XG4gICAgaWYgKCFjdXJyZW50IHx8IGN1cnJlbnQuYmxvY2tlZCkge1xuICAgICAgY29uc3QgYmVzdE9wZW4gPSByb3V0ZXNcbiAgICAgICAgLmZpbHRlcigocikgPT4gIXIuYmxvY2tlZClcbiAgICAgICAgLnNvcnQoKGEsIGIpID0+IGEuZWZmZWN0aXZlU2Vjb25kcyAtIGIuZWZmZWN0aXZlU2Vjb25kcylbMF07XG4gICAgICBpZiAoYmVzdE9wZW4pIHtcbiAgICAgICAgdGhpcy5zZWxlY3RlZFJvdXRlSWQgPSBiZXN0T3Blbi5pZDtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RSb3V0ZShiZXN0T3Blbi5pZCk7XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMucmVuZGVyUm91dGVPcHRpb25zKCk7XG4gIH1cblxuICBwdWJsaWMgY2xvc2VRdWlwdURyYXdlcigpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZU9yZGVyID0gbnVsbDtcbiAgICB0aGlzLmFjdGl2ZVJvdXRlcyA9IFtdO1xuICAgIHRoaXMucXVpcHVEcmF3ZXIuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgaXNRdWlwdU9wZW4oKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuICF0aGlzLnF1aXB1RHJhd2VyLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclF1aXB1Q29yZCgpOiB2b2lkIHtcbiAgICBjb25zdCBlbmNvZGVkID0gdGhpcy5kaWdpdHMuaHVuZHJlZHMgKiAxMDAgKyB0aGlzLmRpZ2l0cy50ZW5zICogMTAgKyB0aGlzLmRpZ2l0cy5vbmVzO1xuICAgIHRoaXMucXVpcHVFbmNvZGVkVmFsLnRleHRDb250ZW50ID0gU3RyaW5nKGVuY29kZWQpLnBhZFN0YXJ0KDMsICcwJyk7XG4gICAgY29uc3QgaXNFeGFjdCA9IHRoaXMuYWN0aXZlT3JkZXIgIT09IG51bGwgJiYgZW5jb2RlZCA9PT0gdGhpcy5hY3RpdmVPcmRlci50YXJnZXRRdHk7XG4gICAgdGhpcy5xdWlwdUVuY29kZWRWYWwuY2xhc3NMaXN0LnRvZ2dsZSgnZXhhY3QtbWF0Y2gnLCBpc0V4YWN0KTtcblxuICAgIChbJ2h1bmRyZWRzJywgJ3RlbnMnLCAnb25lcyddIGFzIGNvbnN0KS5mb3JFYWNoKCh0aWVyKSA9PiB7XG4gICAgICBjb25zdCBjb3VudCA9IHRoaXMuZGlnaXRzW3RpZXJdO1xuICAgICAgY29uc3QgZGlnaXRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBkaWdpdC0ke3RpZXJ9YCk7XG4gICAgICBpZiAoZGlnaXRFbCkgZGlnaXRFbC50ZXh0Q29udGVudCA9IFN0cmluZyhjb3VudCk7XG5cbiAgICAgIGNvbnN0IGJlYWRzRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgYmVhZHMtJHt0aWVyfWApO1xuICAgICAgaWYgKCFiZWFkc0VsKSByZXR1cm47XG4gICAgICBiZWFkc0VsLmlubmVySFRNTCA9ICcnO1xuICAgICAgaWYgKGNvdW50ID09PSAwKSB7XG4gICAgICAgIGNvbnN0IGVtcHR5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBlbXB0eS5jbGFzc05hbWUgPSAna25vdC1lbXB0eSc7XG4gICAgICAgIGVtcHR5LnRleHRDb250ZW50ID0gJzAgKHVuLWtub3R0ZWQpJztcbiAgICAgICAgYmVhZHNFbC5hcHBlbmRDaGlsZChlbXB0eSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgICAgICBjb25zdCBiZWFkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICAgIGJlYWQuY2xhc3NOYW1lID0gYGtub3QtYmVhZCAke3RpZXJ9YDtcbiAgICAgICAgICBiZWFkc0VsLmFwcGVuZENoaWxkKGJlYWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJvdXRlT3B0aW9ucygpOiB2b2lkIHtcbiAgICB0aGlzLnJvdXRlT3B0aW9uc0VsLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3Qgcm91dGUgb2YgdGhpcy5hY3RpdmVSb3V0ZXMpIHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAncm91dGUtb3B0aW9uJztcbiAgICAgIGlmIChyb3V0ZS5pZCA9PT0gdGhpcy5zZWxlY3RlZFJvdXRlSWQpIGJ0bi5jbGFzc0xpc3QuYWRkKCdzZWxlY3RlZCcpO1xuICAgICAgaWYgKHJvdXRlLmJsb2NrZWQpIGJ0bi5jbGFzc0xpc3QuYWRkKCdibG9ja2VkJyk7XG5cbiAgICAgIGNvbnN0IGxlZnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICBsZWZ0LnRleHRDb250ZW50ID0gYCR7cm91dGUubGFiZWx9ICgke3JvdXRlLmVmZmVjdGl2ZVNlY29uZHMudG9GaXhlZCgxKX1zKWA7XG4gICAgICBjb25zdCB0YWcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICB0YWcuY2xhc3NOYW1lID0gYHJvdXRlLXRhZyAke3JvdXRlLnN0YXR1c0NsYXNzfWA7XG4gICAgICB0YWcudGV4dENvbnRlbnQgPSByb3V0ZS5zdGF0dXNUYWc7XG5cbiAgICAgIGJ0bi5hcHBlbmRDaGlsZChsZWZ0KTtcbiAgICAgIGJ0bi5hcHBlbmRDaGlsZCh0YWcpO1xuXG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmIChyb3V0ZS5ibG9ja2VkKSB7XG4gICAgICAgICAgc291bmQucGxheSgnZGVsaXZlcl9iYWQnLCAwLjU1KTtcbiAgICAgICAgICB0aGlzLnNob3dUb2FzdCgnQnJpZGdlIGNvbGxhcHNlZCEgUGljayBhIFRhbWJvIGRldG91ciBvciBzaG9ydGN1dC4nLCAnd2FybicpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBzb3VuZC5wbGF5KCd1aScsIDAuNik7XG4gICAgICAgIHRoaXMuc2VsZWN0ZWRSb3V0ZUlkID0gcm91dGUuaWQ7XG4gICAgICAgIHRoaXMucmVuZGVyUm91dGVPcHRpb25zKCk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU2VsZWN0Um91dGUocm91dGUuaWQpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMucm91dGVPcHRpb25zRWwuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlSHVkKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCwgb3JkZXJzOiBUcmFkZU9yZGVyW10pOiB2b2lkIHtcbiAgICB0aGlzLnNlYXNvblRpdGxlLnRleHRDb250ZW50ID0gYFNlYXNvbiAke3N0YXRlLnNlYXNvbn0gXHUwMEI3ICR7c3RhdGUuc2Vhc29uTmFtZX1gO1xuICAgIHRoaXMuc2Vhc29uUHJvZ3Jlc3MudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5zZWFzb25EZWxpdmVyaWVzfSAvICR7c3RhdGUuc2Vhc29uVGFyZ2V0fWA7XG4gICAgdGhpcy5zZWFzb25QaWxsLmNsYXNzTGlzdC50b2dnbGUoJ2VsLW5pbm8nLCBzdGF0ZS5pc0VsTmlubyk7XG5cbiAgICB0aGlzLmh1ZFNjb3JlLnRleHRDb250ZW50ID0gU3RyaW5nKHN0YXRlLnNjb3JlKTtcbiAgICB0aGlzLmh1ZEFjY3VyYWN5LnRleHRDb250ZW50ID0gYCR7c3RhdGUuYWNjdXJhY3lQY3R9JWA7XG4gICAgdGhpcy5odWRTdHJlYWsudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhdGUuc3RyZWFrKTtcblxuICAgIGZvciAoY29uc3QgeiBvZiBaT05FX0lEUykge1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHN0YXRlLnJlc2VydmVzW3pdKSkpO1xuICAgICAgY29uc3QgdmFsRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgcmVzLSR7en1gKTtcbiAgICAgIGNvbnN0IGJhckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGJhci0ke3p9YCk7XG4gICAgICBjb25zdCBnYXVnZUVsID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcjxIVE1MRWxlbWVudD4oYC56b25lLWdhdWdlW2RhdGEtem9uZT1cIiR7en1cIl1gKTtcbiAgICAgIGlmICh2YWxFbCkgdmFsRWwudGV4dENvbnRlbnQgPSBgJHtwY3R9JWA7XG4gICAgICBpZiAoYmFyRWwpIHtcbiAgICAgICAgYmFyRWwuc3R5bGUud2lkdGggPSBgJHtwY3R9JWA7XG4gICAgICAgIGJhckVsLnN0eWxlLmJhY2tncm91bmQgPVxuICAgICAgICAgIHBjdCA8PSAyNSA/ICcjZTA0ODM4JyA6IHBjdCA8PSA1MCA/ICcjZTJhNzM4JyA6IE1BUF9OT0RFU1t6XS5hY2NlbnRDb2xvcjtcbiAgICAgIH1cbiAgICAgIGlmIChnYXVnZUVsKSB7XG4gICAgICAgIGdhdWdlRWwuY2xhc3NMaXN0LnRvZ2dsZSgnY3JpdGljYWwnLCBwY3QgPD0gMjUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNob3J0Y3V0IHByb2dyZXNzIGluZGljYXRvclxuICAgIGlmIChzdGF0ZS51bmxvY2tlZFNob3J0Y3V0cy5sZW5ndGggPT09IDApIHtcbiAgICAgIHRoaXMuc2hvcnRjdXRUZXh0LnRleHRDb250ZW50ID0gYFN0cmVhayAke3N0YXRlLnN0cmVha30vMjogVW5sb2NrIEhpZ2ggUmlkZ2UgU2hvcnRjdXRgO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUudW5sb2NrZWRTaG9ydGN1dHMubGVuZ3RoID09PSAxKSB7XG4gICAgICB0aGlzLnNob3J0Y3V0VGV4dC50ZXh0Q29udGVudCA9IGBIaWdoIFJpZGdlIE9wZW4gXHUwMEI3IFN0cmVhayAke3N0YXRlLnN0cmVha30vNDogQ29uZG9yIFBhc3NgO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNob3J0Y3V0VGV4dC50ZXh0Q29udGVudCA9ICdBbGwgU2VjcmV0IEFuZGVhbiBTaG9ydGN1dHMgT3BlbiEnO1xuICAgIH1cblxuICAgIC8vIEFjdGl2ZSBvcmRlcnMgZG9jayAob25seSBzaG93IG9yZGVycyBub3QgeWV0IGluIHRyYW5zaXQpXG4gICAgY29uc3Qgd2FpdGluZ09yZGVycyA9IG9yZGVycy5maWx0ZXIoKG8pID0+ICFvLmluVHJhbnNpdCk7XG4gICAgdGhpcy5vcmRlcnNEb2NrLmlubmVySFRNTCA9ICcnO1xuICAgIGlmICh3YWl0aW5nT3JkZXJzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgY29uc3QgY2FsbSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FsbS5jbGFzc05hbWUgPSAnYW5kZWFuLWNhcmQnO1xuICAgICAgY2FsbS5zdHlsZS5wYWRkaW5nID0gJzhweCAxMnB4JztcbiAgICAgIGNhbG0uc3R5bGUuZm9udFNpemUgPSAnMTJweCc7XG4gICAgICBjYWxtLnN0eWxlLmNvbG9yID0gJyNjOGQzZTYnO1xuICAgICAgY2FsbS50ZXh0Q29udGVudCA9ICdDaGFzcXVpcyBlbiByb3V0ZSBcdTAwQjcgTmV4dCBRb2xscWEgcmVxdWVzdCBhcnJpdmluZyBzb29uLi4uJztcbiAgICAgIHRoaXMub3JkZXJzRG9jay5hcHBlbmRDaGlsZChjYWxtKTtcbiAgICB9IGVsc2Uge1xuICAgICAgZm9yIChjb25zdCBvcmRlciBvZiB3YWl0aW5nT3JkZXJzKSB7XG4gICAgICAgIGNvbnN0IGNoaXAgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgY2hpcC50eXBlID0gJ2J1dHRvbic7XG4gICAgICAgIGNoaXAuY2xhc3NOYW1lID0gJ29yZGVyLWNoaXAnO1xuICAgICAgICBpZiAob3JkZXIudXJnZW50IHx8IG9yZGVyLnRpbWVMZWZ0IDw9IDEyKSBjaGlwLmNsYXNzTGlzdC5hZGQoJ3VyZ2VudCcpO1xuICAgICAgICBpZiAodGhpcy5hY3RpdmVPcmRlcj8uaWQgPT09IG9yZGVyLmlkKSBjaGlwLmNsYXNzTGlzdC5hZGQoJ3NlbGVjdGVkJyk7XG5cbiAgICAgICAgY29uc3QgcXR5ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICBxdHkuY2xhc3NOYW1lID0gJ29yZGVyLXF0eS1iYWRnZSc7XG4gICAgICAgIHF0eS50ZXh0Q29udGVudCA9IFN0cmluZyhvcmRlci50YXJnZXRRdHkpO1xuXG4gICAgICAgIGNvbnN0IG1ldGEgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgICAgbWV0YS5jbGFzc05hbWUgPSAnb3JkZXItbWV0YSc7XG4gICAgICAgIGNvbnN0IHJvdXRlTGJsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgICByb3V0ZUxibC5jbGFzc05hbWUgPSAnb3JkZXItcm91dGUtbGJsJztcbiAgICAgICAgcm91dGVMYmwudGV4dENvbnRlbnQgPSBgJHtNQVBfTk9ERVNbb3JkZXIuZnJvbV0uc2hvcnROYW1lfSBcdTIxOTIgJHtNQVBfTk9ERVNbb3JkZXIudG9dLnNob3J0TmFtZX1gO1xuICAgICAgICBjb25zdCB0aW1lckxibCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgdGltZXJMYmwuY2xhc3NOYW1lID0gJ29yZGVyLXRpbWVyLWxibCc7XG4gICAgICAgIHRpbWVyTGJsLnRleHRDb250ZW50ID0gYCR7UkVTT1VSQ0VfSU5GT1tvcmRlci5yZXNvdXJjZV0ubmFtZX0gXHUwMEI3ICR7TWF0aC5jZWlsKG9yZGVyLnRpbWVMZWZ0KX1zYDtcblxuICAgICAgICBtZXRhLmFwcGVuZENoaWxkKHJvdXRlTGJsKTtcbiAgICAgICAgbWV0YS5hcHBlbmRDaGlsZCh0aW1lckxibCk7XG4gICAgICAgIGNoaXAuYXBwZW5kQ2hpbGQocXR5KTtcbiAgICAgICAgY2hpcC5hcHBlbmRDaGlsZChtZXRhKTtcblxuICAgICAgICBjaGlwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICAgIHNvdW5kLnBsYXkoJ3VpJywgMC42NSk7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RPcmRlcihvcmRlci5pZCk7XG4gICAgICAgIH0pO1xuXG4gICAgICAgIHRoaXMub3JkZXJzRG9jay5hcHBlbmRDaGlsZChjaGlwKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd1RvYXN0KG1zZzogc3RyaW5nLCB0b25lOiAnZ29vZCcgfCAnd2FybicgfCAnaW5mbycgPSAnaW5mbycpOiB2b2lkIHtcbiAgICB0aGlzLmV2ZW50VG9hc3QudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy5ldmVudFRvYXN0LmNsYXNzTmFtZSA9IGB2aXNpYmxlIHRvYXN0LSR7dG9uZX1gO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVyKTtcbiAgICB9XG4gICAgdGhpcy50b2FzdFRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5ldmVudFRvYXN0LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9LCAzNDAwKTtcbiAgfVxuXG4gIHB1YmxpYyBkZXN0cm95KCk6IHZvaWQge1xuICAgIHdpbmRvdy5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywgdGhpcy5ib3VuZEtleUhhbmRsZXIpO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQ0FuQixzQkFBbUI7QUFFWixNQUFNLFlBQU4sY0FBd0IsY0FBQUMsUUFBTyxNQUFNO0FBQUEsSUFDMUMsY0FBYztBQUNaLFlBQU0sRUFBRSxLQUFLLFlBQVksQ0FBQztBQUFBLElBQzVCO0FBQUEsSUFFQSxVQUFnQjtBQUNkLFdBQUssS0FBSyxNQUFNLGNBQWMsbUNBQW1DO0FBQ2pFLFdBQUssS0FBSyxNQUFNLGdCQUFnQixpQ0FBaUM7QUFDakUsV0FBSyxLQUFLLE1BQU0sbUJBQW1CLG9DQUFvQztBQUN2RSxXQUFLLEtBQUssTUFBTSxvQkFBb0IscUNBQXFDO0FBQ3pFLFdBQUssS0FBSyxNQUFNLGlCQUFpQixrQ0FBa0M7QUFDbkUsV0FBSyxLQUFLLE1BQU0sZ0JBQWdCLHlCQUF5QjtBQUN6RCxXQUFLLEtBQUssWUFBWSxhQUFhLDBDQUEwQztBQUFBLFFBQzNFLFlBQVk7QUFBQSxRQUNaLGFBQWE7QUFBQSxNQUNmLENBQUM7QUFFRCxXQUFLLEtBQUssS0FBSyxvQkFBb0IsOEJBQThCO0FBQUEsSUFDbkU7QUFBQSxJQUVBLFNBQWU7QUFDYixXQUFLLE1BQU0sTUFBTSxXQUFXO0FBQUEsSUFDOUI7QUFBQSxFQUNGOzs7QUN6QkEsTUFBQUMsaUJBQW1COzs7QUM0RG5CLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1QjtBQUUxQixjQUFRLFFBQVEsRUFDYixLQUFLLEVBQUUsRUFDUDtBQUFBLFFBQ0MsQ0FBQyxVQUFVO0FBQ1QsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1Ysb0JBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsUUFDQSxDQUFDLFFBQVE7QUFDUCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixtQkFBTyxHQUFHO0FBQUEsVUFDWjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDSixDQUFDO0FBQUEsRUFDSDtBQUVBLFdBQVMsaUJBQW9CLEtBQWEsY0FBb0I7QUFDNUQsUUFBSTtBQUNGLFlBQU0sTUFBTSxXQUFXLGNBQWMsUUFBUSxHQUFHO0FBQ2hELFVBQUksUUFBUSxRQUFRLFFBQVEsT0FBVyxRQUFPO0FBQzlDLGFBQU8sS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUN2QixRQUFRO0FBQ04sYUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGO0FBRUEsV0FBUyxrQkFBa0IsS0FBYSxPQUFzQjtBQUM1RCxRQUFJO0FBQ0YsVUFBSSxVQUFVLFFBQVc7QUFDdkIsbUJBQVcsY0FBYyxXQUFXLEdBQUc7QUFDdkM7QUFBQSxNQUNGO0FBQ0EsWUFBTSxhQUFhLEtBQUssVUFBVSxLQUFLO0FBQ3ZDLFVBQUksZUFBZSxRQUFXO0FBQzVCLG1CQUFXLGNBQWMsUUFBUSxLQUFLLFVBQVU7QUFBQSxNQUNsRDtBQUFBLElBQ0YsUUFBUTtBQUFBLElBRVI7QUFBQSxFQUNGO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxjQUE2QjtBQUMzRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixjQUFNLFFBQVEsTUFBTTtBQUFBLFVBQWdCO0FBQUEsVUFBUyxNQUMzQyxRQUFRLElBQU8sS0FBSyxZQUFZO0FBQUEsUUFDbEM7QUFDQSxlQUFPLFVBQVUsUUFBUSxVQUFVLFNBQVksZUFBZTtBQUFBLE1BQ2hFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLFdBQU8saUJBQWlCLEtBQUssWUFBWTtBQUFBLEVBQzNDO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxPQUFzQjtBQUNwRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixlQUFPLE1BQU0sZ0JBQWdCLFNBQVMsTUFBTSxRQUFRLElBQUksS0FBSyxLQUFLLENBQUM7QUFBQSxNQUNyRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxzQkFBa0IsS0FBSyxLQUFLO0FBQzVCLFdBQU87QUFBQSxFQUNUOzs7QUN0S08sTUFBTSxnQkFBc0Y7QUFBQSxJQUNqRyxNQUFNLEVBQUUsTUFBTSxjQUFjLE9BQU8sR0FBRyxPQUFPLFVBQVU7QUFBQSxJQUN2RCxVQUFVLEVBQUUsTUFBTSxvQkFBb0IsT0FBTyxHQUFHLE9BQU8sVUFBVTtBQUFBLElBQ2pFLE1BQU0sRUFBRSxNQUFNLHdCQUF3QixPQUFPLEdBQUcsT0FBTyxVQUFVO0FBQUEsRUFDbkU7QUFFTyxNQUFNLFlBQTJDO0FBQUEsSUFDdEQsT0FBTztBQUFBLE1BQ0wsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsZ0JBQWdCO0FBQUEsTUFDaEIsVUFBVTtBQUFBLE1BQ1YsVUFBVTtBQUFBLE1BQ1YsSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osV0FBVztBQUFBLE1BQ1gsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBLFVBQVU7QUFBQSxNQUNSLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxNQUNYLGdCQUFnQjtBQUFBLE1BQ2hCLFVBQVU7QUFBQSxNQUNWLFVBQVU7QUFBQSxNQUNWLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFdBQVc7QUFBQSxNQUNYLGFBQWE7QUFBQSxJQUNmO0FBQUEsSUFDQSxXQUFXO0FBQUEsTUFDVCxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxnQkFBZ0I7QUFBQSxNQUNoQixVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsTUFDVixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixXQUFXO0FBQUEsTUFDWCxhQUFhO0FBQUEsSUFDZjtBQUFBLElBQ0EsYUFBYTtBQUFBLE1BQ1gsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsZ0JBQWdCO0FBQUEsTUFDaEIsVUFBVTtBQUFBLE1BQ1YsSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osV0FBVztBQUFBLE1BQ1gsYUFBYTtBQUFBLElBQ2Y7QUFBQSxJQUNBLGFBQWE7QUFBQSxNQUNYLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxNQUNYLGdCQUFnQjtBQUFBLE1BQ2hCLFVBQVU7QUFBQSxNQUNWLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFdBQVc7QUFBQSxNQUNYLGFBQWE7QUFBQSxJQUNmO0FBQUEsRUFDRjtBQUVPLE1BQU0sYUFBK0I7QUFBQSxJQUMxQztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsZUFBZTtBQUFBLE1BQ2YsUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLElBQ1Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsSUFDVjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLGVBQWU7QUFBQSxNQUNmLFFBQVE7QUFBQSxNQUNSLFFBQVE7QUFBQSxJQUNWO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsZUFBZTtBQUFBLE1BQ2YsUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLElBQ1Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsSUFDVjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLGVBQWU7QUFBQSxNQUNmLFFBQVE7QUFBQSxNQUNSLFFBQVE7QUFBQSxJQUNWO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsVUFBVTtBQUFBLE1BQ1YsY0FBYztBQUFBLE1BQ2QsZUFBZTtBQUFBLE1BQ2YsUUFBUTtBQUFBLE1BQ1IsUUFBUTtBQUFBLElBQ1Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsTUFDVixjQUFjO0FBQUEsTUFDZCxlQUFlO0FBQUEsTUFDZixRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsSUFDVjtBQUFBLEVBQ0Y7QUFFTyxNQUFNLFVBQTBCO0FBQUEsSUFDckM7QUFBQSxNQUNFLFFBQVE7QUFBQSxNQUNSLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLGtCQUFrQjtBQUFBLE1BQ2xCLGFBQWEsRUFBRSxPQUFPLE1BQU0sVUFBVSxNQUFNLFdBQVcsS0FBSztBQUFBLE1BQzVELGtCQUFrQjtBQUFBLE1BQ2xCLGtCQUFrQjtBQUFBLE1BQ2xCLG9CQUFvQjtBQUFBLE1BQ3BCLGlCQUFpQjtBQUFBLElBQ25CO0FBQUEsSUFDQTtBQUFBLE1BQ0UsUUFBUTtBQUFBLE1BQ1IsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osa0JBQWtCO0FBQUEsTUFDbEIsYUFBYSxFQUFFLE9BQU8sTUFBTSxVQUFVLEtBQUssV0FBVyxLQUFLO0FBQUEsTUFDM0Qsa0JBQWtCO0FBQUEsTUFDbEIsa0JBQWtCO0FBQUEsTUFDbEIsb0JBQW9CO0FBQUEsTUFDcEIsaUJBQWlCO0FBQUEsSUFDbkI7QUFBQSxJQUNBO0FBQUEsTUFDRSxRQUFRO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixrQkFBa0I7QUFBQSxNQUNsQixhQUFhLEVBQUUsT0FBTyxNQUFNLFVBQVUsTUFBTSxXQUFXLEtBQUs7QUFBQSxNQUM1RCxrQkFBa0I7QUFBQSxNQUNsQixrQkFBa0I7QUFBQSxNQUNsQixvQkFBb0I7QUFBQSxNQUNwQixpQkFBaUI7QUFBQSxJQUNuQjtBQUFBLElBQ0E7QUFBQSxNQUNFLFFBQVE7QUFBQSxNQUNSLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLGtCQUFrQjtBQUFBLE1BQ2xCLGFBQWEsRUFBRSxPQUFPLEtBQUssVUFBVSxNQUFNLFdBQVcsS0FBSztBQUFBLE1BQzNELGtCQUFrQjtBQUFBLE1BQ2xCLGtCQUFrQjtBQUFBLE1BQ2xCLG9CQUFvQjtBQUFBLE1BQ3BCLGlCQUFpQjtBQUFBLElBQ25CO0FBQUEsSUFDQTtBQUFBLE1BQ0UsUUFBUTtBQUFBLE1BQ1IsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osa0JBQWtCO0FBQUEsTUFDbEIsYUFBYSxFQUFFLE9BQU8sTUFBTSxVQUFVLEtBQUssV0FBVyxLQUFLO0FBQUEsTUFDM0Qsa0JBQWtCO0FBQUEsTUFDbEIsa0JBQWtCO0FBQUEsTUFDbEIsb0JBQW9CO0FBQUEsTUFDcEIsaUJBQWlCO0FBQUEsSUFDbkI7QUFBQSxFQUNGO0FBRU8sTUFBTSxXQUFxQixDQUFDLFNBQVMsWUFBWSxXQUFXO0FBRzVELE1BQU0sa0JBQTJGO0FBQUEsSUFDdEcsbUJBQW1CO0FBQUEsTUFDakIsRUFBRSxPQUFPLCtCQUErQixPQUFPLENBQUMsU0FBUyxVQUFVLEdBQUcsU0FBUyxDQUFDLGFBQWEsRUFBRTtBQUFBLE1BQy9GLEVBQUUsT0FBTyw4QkFBOEIsT0FBTyxDQUFDLFNBQVMsZUFBZSxVQUFVLEdBQUcsU0FBUyxDQUFDLGFBQWEsV0FBVyxFQUFFO0FBQUEsTUFDeEgsRUFBRSxPQUFPLGlDQUFpQyxPQUFPLENBQUMsU0FBUyxlQUFlLFVBQVUsR0FBRyxTQUFTLENBQUMsZ0JBQWdCLFdBQVcsRUFBRTtBQUFBLElBQ2hJO0FBQUEsSUFDQSxtQkFBbUI7QUFBQSxNQUNqQixFQUFFLE9BQU8sK0JBQStCLE9BQU8sQ0FBQyxZQUFZLE9BQU8sR0FBRyxTQUFTLENBQUMsYUFBYSxFQUFFO0FBQUEsTUFDL0YsRUFBRSxPQUFPLDhCQUE4QixPQUFPLENBQUMsWUFBWSxlQUFlLE9BQU8sR0FBRyxTQUFTLENBQUMsYUFBYSxXQUFXLEVBQUU7QUFBQSxNQUN4SCxFQUFFLE9BQU8saUNBQWlDLE9BQU8sQ0FBQyxZQUFZLGVBQWUsT0FBTyxHQUFHLFNBQVMsQ0FBQyxhQUFhLGNBQWMsRUFBRTtBQUFBLElBQ2hJO0FBQUEsSUFDQSx1QkFBdUI7QUFBQSxNQUNyQixFQUFFLE9BQU8sOEJBQThCLE9BQU8sQ0FBQyxZQUFZLFdBQVcsR0FBRyxTQUFTLENBQUMsYUFBYSxFQUFFO0FBQUEsTUFDbEcsRUFBRSxPQUFPLDZCQUE2QixPQUFPLENBQUMsWUFBWSxlQUFlLFdBQVcsR0FBRyxTQUFTLENBQUMsYUFBYSxXQUFXLEVBQUU7QUFBQSxNQUMzSCxFQUFFLE9BQU8sa0NBQWtDLE9BQU8sQ0FBQyxZQUFZLGVBQWUsV0FBVyxHQUFHLFNBQVMsQ0FBQyxhQUFhLGVBQWUsRUFBRTtBQUFBLElBQ3RJO0FBQUEsSUFDQSx1QkFBdUI7QUFBQSxNQUNyQixFQUFFLE9BQU8sOEJBQThCLE9BQU8sQ0FBQyxhQUFhLFVBQVUsR0FBRyxTQUFTLENBQUMsYUFBYSxFQUFFO0FBQUEsTUFDbEcsRUFBRSxPQUFPLDZCQUE2QixPQUFPLENBQUMsYUFBYSxlQUFlLFVBQVUsR0FBRyxTQUFTLENBQUMsYUFBYSxXQUFXLEVBQUU7QUFBQSxNQUMzSCxFQUFFLE9BQU8sa0NBQWtDLE9BQU8sQ0FBQyxhQUFhLGVBQWUsVUFBVSxHQUFHLFNBQVMsQ0FBQyxpQkFBaUIsV0FBVyxFQUFFO0FBQUEsSUFDdEk7QUFBQSxJQUNBLG9CQUFvQjtBQUFBLE1BQ2xCLEVBQUUsT0FBTyw4QkFBOEIsT0FBTyxDQUFDLFNBQVMsWUFBWSxXQUFXLEdBQUcsU0FBUyxDQUFDLGVBQWUsYUFBYSxFQUFFO0FBQUEsTUFDMUgsRUFBRSxPQUFPLGlDQUFpQyxPQUFPLENBQUMsU0FBUyxlQUFlLFdBQVcsR0FBRyxTQUFTLENBQUMsZ0JBQWdCLFdBQVcsRUFBRTtBQUFBLE1BQy9ILEVBQUUsT0FBTyxrQ0FBa0MsT0FBTyxDQUFDLFNBQVMsZUFBZSxXQUFXLEdBQUcsU0FBUyxDQUFDLGFBQWEsZUFBZSxFQUFFO0FBQUEsTUFDakksRUFBRSxPQUFPLDRCQUE0QixPQUFPLENBQUMsU0FBUyxlQUFlLFlBQVksZUFBZSxXQUFXLEdBQUcsU0FBUyxDQUFDLGFBQWEsYUFBYSxhQUFhLFdBQVcsRUFBRTtBQUFBLElBQzlLO0FBQUEsSUFDQSxvQkFBb0I7QUFBQSxNQUNsQixFQUFFLE9BQU8sOEJBQThCLE9BQU8sQ0FBQyxhQUFhLFlBQVksT0FBTyxHQUFHLFNBQVMsQ0FBQyxlQUFlLGFBQWEsRUFBRTtBQUFBLE1BQzFILEVBQUUsT0FBTyxpQ0FBaUMsT0FBTyxDQUFDLGFBQWEsZUFBZSxPQUFPLEdBQUcsU0FBUyxDQUFDLGFBQWEsY0FBYyxFQUFFO0FBQUEsTUFDL0gsRUFBRSxPQUFPLGtDQUFrQyxPQUFPLENBQUMsYUFBYSxlQUFlLE9BQU8sR0FBRyxTQUFTLENBQUMsaUJBQWlCLFdBQVcsRUFBRTtBQUFBLE1BQ2pJLEVBQUUsT0FBTyw0QkFBNEIsT0FBTyxDQUFDLGFBQWEsZUFBZSxZQUFZLGVBQWUsT0FBTyxHQUFHLFNBQVMsQ0FBQyxhQUFhLGFBQWEsYUFBYSxXQUFXLEVBQUU7QUFBQSxJQUM5SztBQUFBLEVBQ0Y7QUFFTyxXQUFTLFlBQVksUUFBZ0M7QUFDMUQsVUFBTSxRQUFRLFdBQVcsS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLE1BQU07QUFDcEQsUUFBSSxDQUFDLE1BQU8sT0FBTSxJQUFJLE1BQU0saUJBQWlCLE1BQU0sRUFBRTtBQUNyRCxXQUFPO0FBQUEsRUFDVDs7O0FDckxBLFdBQVMsUUFBUSxHQUFtQjtBQUNsQyxXQUFPLE9BQU8sU0FBUyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUk7QUFBQSxFQUM1RDtBQUVBLGlCQUFlLGNBQWMsS0FBc0M7QUFDakUsVUFBTSxNQUFNLE1BQU0sVUFBMEIsS0FBSyxJQUFJO0FBQ3JELFdBQU8sT0FBTyxRQUFRLFlBQVksTUFBTTtBQUFBLEVBQzFDO0FBRUEsV0FBUyxlQUFlLEtBQWEsT0FBc0I7QUFDekQsU0FBSyxVQUFVLEtBQUssS0FBSztBQUFBLEVBQzNCO0FBR08sV0FBUyxZQUFZLFVBQXdCLENBQUMsR0FBaUI7QUFDcEUsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxRQUFRLFFBQVEsUUFBUSxTQUFTLEtBQUs7QUFDMUMsVUFBTSxpQkFBaUIsUUFBUTtBQUMvQixVQUFNLHFCQUFxQixLQUFLLElBQUksR0FBRyxRQUFRLHNCQUFzQixFQUFFO0FBQ3ZFLFVBQU0sTUFBTSxRQUFRLFFBQVEsTUFBTSxZQUFZLElBQUk7QUFFbEQsUUFBSSxNQUEyQjtBQUMvQixRQUFJLGFBQThCO0FBQ2xDLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFdBQVc7QUFDZixRQUFJLG9CQUFvQjtBQUV4QixVQUFNLFdBQVcsb0JBQUksSUFBeUI7QUFDOUMsVUFBTSxVQUFVLG9CQUFJLElBQXlCO0FBQzdDLFVBQU0sZUFBZSxvQkFBSSxJQUEyQjtBQUNwRCxVQUFNLGlCQUFpQixvQkFBSSxJQUFZO0FBQ3ZDLFVBQU0saUJBQWlCLG9CQUFJLElBQXlDO0FBQ3BFLFVBQU0sWUFBWSxvQkFBSSxJQUFvQjtBQUUxQyxRQUFJLGFBSU87QUFDWCxRQUFJLGFBQXlEO0FBQzdELFFBQUksZ0JBQStCO0FBQ25DLFFBQUksZ0JBQWdCO0FBRXBCLFFBQUksZ0JBQWdCO0FBQ2xCLFdBQUssY0FBYyxjQUFjLEVBQUUsS0FBSyxDQUFDLFVBQVU7QUFDakQsWUFBSSxDQUFDLFlBQVksQ0FBQyxxQkFBcUIsVUFBVSxNQUFNO0FBQ3JELGtCQUFRO0FBQ1Isb0JBQVU7QUFBQSxRQUNaO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsWUFBa0I7QUFDekIsVUFBSSxXQUFZLFlBQVcsS0FBSyxRQUFRLFFBQVEsSUFBSTtBQUNwRCxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFDbEMsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQUEsSUFDcEM7QUFFQSxhQUFTLGdCQUFxQztBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUNyQixVQUFJLElBQUssUUFBTztBQUNoQixZQUFNLE9BQ0osUUFBUSxrQkFDUCxNQUFNO0FBQ0wsY0FBTSxXQUNKLFdBQVcsZ0JBQ1YsV0FDRTtBQUNMLFlBQUksQ0FBQyxTQUFVLE9BQU0sSUFBSSxNQUFNLDBCQUEwQjtBQUN6RCxlQUFPLElBQUksU0FBUztBQUFBLE1BQ3RCO0FBQ0YsVUFBSTtBQUNGLGNBQU0sS0FBSztBQUNYLHFCQUFhLElBQUksV0FBVztBQUM1QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsbUJBQVcsUUFBUSxJQUFJLFdBQVc7QUFDbEMsa0JBQVU7QUFDVixlQUFPO0FBQUEsTUFDVCxRQUFRO0FBQ04sY0FBTTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLFdBQVcsS0FBZ0Q7QUFDeEUsVUFBSTtBQUVGLGNBQU0sTUFBTSxNQUFNLE1BQU0sT0FBTyxHQUFHLENBQUM7QUFDbkMsWUFBSSxDQUFDLElBQUksR0FBSSxRQUFPO0FBQ3BCLGVBQU8sTUFBTSxJQUFJLFlBQVk7QUFBQSxNQUMvQixRQUFRO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsY0FBYyxVQUErQztBQUMxRSxVQUFJLFNBQVUsUUFBTztBQUNyQixZQUFNLFNBQVMsUUFBUSxJQUFJLFFBQVE7QUFDbkMsVUFBSSxPQUFRLFFBQU87QUFDbkIsWUFBTSxXQUFXLGVBQWUsSUFBSSxRQUFRO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBRXJCLFlBQU0sUUFBUSxZQUFZO0FBQ3hCLFlBQUk7QUFDRixnQkFBTSxjQUFjLGFBQWEsSUFBSSxRQUFRO0FBQzdDLGNBQUksYUFBYTtBQUNmLGtCQUFNO0FBQ04sZ0JBQUksU0FBVSxRQUFPO0FBQ3JCLGtCQUFNLFlBQVksUUFBUSxJQUFJLFFBQVE7QUFDdEMsZ0JBQUksVUFBVyxRQUFPO0FBQUEsVUFDeEI7QUFDQSxnQkFBTSxXQUFXLGNBQWM7QUFDL0IsY0FBSSxDQUFDLFNBQVUsUUFBTztBQUN0QixjQUFJLFFBQVEsU0FBUyxJQUFJLFFBQVE7QUFDakMsY0FBSSxDQUFDLE9BQU87QUFDVixnQkFBSSxlQUFlLElBQUksUUFBUSxFQUFHLFFBQU87QUFDekMsa0JBQU0sVUFBVSxNQUFNLFdBQVcsUUFBUTtBQUN6QyxnQkFBSSxDQUFDLFdBQVcsU0FBVSxRQUFPO0FBQ2pDLG9CQUFRO0FBQUEsVUFDVjtBQUVBLGdCQUFNLE1BQU0sTUFBTSxTQUFTLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3pELGNBQUksU0FBVSxRQUFPO0FBQ3JCLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixrQkFBUSxJQUFJLFVBQVUsR0FBRztBQUN6QixpQkFBTztBQUFBLFFBQ1QsUUFBUTtBQUNOLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixpQkFBTztBQUFBLFFBQ1QsVUFBRTtBQUNBLHlCQUFlLE9BQU8sUUFBUTtBQUFBLFFBQ2hDO0FBQUEsTUFDRixHQUFHO0FBQ0gscUJBQWUsSUFBSSxVQUFVLElBQUk7QUFDakMsYUFBTztBQUFBLElBQ1Q7QUFFQSxhQUFTLFFBQVEsU0FBUyxHQUFTO0FBQ2pDO0FBQ0EsbUJBQWE7QUFDYixzQkFBZ0I7QUFDaEIsVUFBSSxDQUFDLFdBQVk7QUFDakIsWUFBTSxTQUFTO0FBQ2YsbUJBQWE7QUFDYixVQUFJO0FBQ0YsWUFBSSxTQUFTLEtBQUssT0FBTyxPQUFPLEtBQUssS0FBSyx5QkFBeUI7QUFDakUsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixDQUFDO0FBQzFDLGlCQUFPLEtBQUssS0FBSyxpQkFBaUIsT0FBTyxLQUFLLEtBQUssT0FBTyxDQUFDO0FBQzNELGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsR0FBRyxJQUFJLFNBQVMsR0FBSTtBQUM3RCxpQkFBTyxPQUFPLEtBQUssSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUN0QyxPQUFPO0FBQ0wsaUJBQU8sT0FBTyxLQUFLO0FBQUEsUUFDckI7QUFBQSxNQUNGLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUVBLGFBQVMsWUFBWSxLQUFhLE1BQXNCLEtBQW1CO0FBQ3pFLHNCQUFnQjtBQUNoQixXQUFLLGNBQWMsR0FBRyxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQ3ZDLFlBQUksUUFBUSxpQkFBaUIsa0JBQWtCLEtBQUs7QUFDbEQsMEJBQWdCO0FBQUEsUUFDbEI7QUFDQSxZQUFJLFlBQVksUUFBUSxpQkFBaUIsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFNBQVM7QUFDcEU7QUFBQSxRQUNGO0FBQ0EsWUFBSSxJQUFJLFVBQVUsYUFBYTtBQUM3Qix1QkFBYSxFQUFDLEtBQUssS0FBSTtBQUN2QjtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsY0FBTSxPQUFPLElBQUksV0FBVztBQUM1QixjQUFNLFlBQVksUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxlQUFPLFNBQVM7QUFDaEIsZUFBTyxPQUFPLEtBQUssUUFBUTtBQUMzQixlQUFPLFFBQVEsSUFBSTtBQUNuQixhQUFLLFFBQVEsT0FBTztBQUNwQixjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLENBQUM7QUFDM0MsWUFBSSxTQUFTLEtBQUssS0FBSyxLQUFLLHlCQUF5QjtBQUNuRCxnQkFBTSxJQUFJLElBQUk7QUFDZCxlQUFLLEtBQUssaUJBQWlCLEdBQUcsQ0FBQztBQUMvQixlQUFLLEtBQUssd0JBQXdCLFdBQVcsSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUNoRSxPQUFPO0FBQ0wsZUFBSyxLQUFLLFFBQVE7QUFBQSxRQUNwQjtBQUNBLGVBQU8sVUFBVSxNQUFNO0FBQ3JCLGNBQUksWUFBWSxXQUFXLFFBQVE7QUFDakMseUJBQWE7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUNBLGVBQU8sTUFBTTtBQUNiLHFCQUFhLEVBQUMsS0FBSyxRQUFRLEtBQUk7QUFBQSxNQUNqQyxDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsUUFBUSxVQUFrQixPQUF1QixDQUFDLEdBQVM7QUFDbEUsVUFBSSxTQUFVO0FBQ2QsVUFBSSxZQUFZLFFBQVEsWUFBWSxrQkFBa0IsU0FBVTtBQUNoRSxjQUFRLEtBQUssVUFBVSxDQUFDO0FBQ3hCLFlBQU0sTUFBTSxFQUFFO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGFBQWE7QUFDL0MscUJBQWEsRUFBQyxLQUFLLFVBQVUsS0FBSTtBQUNqQztBQUFBLE1BQ0Y7QUFDQSxrQkFBWSxVQUFVLE1BQU0sR0FBRztBQUFBLElBQ2pDO0FBRUEsbUJBQWUsU0FBd0I7QUFDckMsVUFBSSxTQUFVO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFNBQVU7QUFDZixVQUFJLFNBQVMsVUFBVSxhQUFhO0FBQ2xDLFlBQUk7QUFDRixnQkFBTSxTQUFTLE9BQU87QUFBQSxRQUN4QixRQUFRO0FBQ047QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFVBQUksU0FBUyxVQUFVLFdBQVc7QUFDaEMsY0FBTSxNQUFNO0FBQ1osWUFBSSxjQUFjLENBQUMsVUFBVTtBQUMzQixnQkFBTSxFQUFDLEtBQUssS0FBSSxJQUFJO0FBQ3BCLHVCQUFhO0FBQ2Isc0JBQVksS0FBSyxNQUFNLGFBQWE7QUFBQSxRQUN0QztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsVUFBTSxRQUFRLElBQUksZ0JBQWdCO0FBQ2xDLFVBQU0sTUFBTyxXQUFpQztBQUM5QyxRQUFJLEtBQUssa0JBQWtCO0FBQ3pCLFlBQU0sWUFBWSxNQUFNO0FBQ3RCLGFBQUssT0FBTztBQUFBLE1BQ2Q7QUFDQSxVQUFJLGlCQUFpQixlQUFlLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQ3JFLFVBQUksaUJBQWlCLFdBQVcsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFBQSxJQUNuRTtBQUVBLFdBQU87QUFBQSxNQUNMLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBO0FBQUEsTUFDQSxNQUFNLEtBQUssUUFBUTtBQUNqQixZQUFJLFNBQVUsUUFBTyxFQUFDLFFBQVEsQ0FBQyxHQUFHLFFBQVEsT0FBTyxLQUFLLE1BQU0sRUFBQztBQUM3RCxjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sUUFBUTtBQUFBLFVBQ1osT0FBTyxRQUFRLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQyxLQUFLLEdBQUcsTUFBTTtBQUN6QywyQkFBZSxJQUFJLEdBQUc7QUFDdEIsa0JBQU0sUUFBUSxZQUFZO0FBQ3hCLG9CQUFNLFFBQVEsTUFBTSxXQUFXLEdBQUc7QUFDbEMsa0JBQUksQ0FBQyxTQUFTLFVBQVU7QUFDdEIsdUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxjQUNGO0FBQ0Esa0JBQUksS0FBSztBQUNQLG9CQUFJO0FBQ0Ysd0JBQU0sTUFBTSxNQUFNLElBQUksZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDcEQsc0JBQUksVUFBVTtBQUNaLDJCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsa0JBQ0Y7QUFDQSwwQkFBUSxJQUFJLEtBQUssR0FBRztBQUNwQix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGLFFBQVE7QUFDTix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGO0FBQUEsY0FDRjtBQUNBLHVCQUFTLElBQUksS0FBSyxLQUFLO0FBQ3ZCLHFCQUFPLEtBQUssR0FBRztBQUFBLFlBQ2pCLEdBQUc7QUFDSCxrQkFBTSxVQUFVLEtBQUssUUFBUSxNQUFNO0FBQ2pDLGtCQUFJLGFBQWEsSUFBSSxHQUFHLE1BQU0sU0FBUztBQUNyQyw2QkFBYSxPQUFPLEdBQUc7QUFBQSxjQUN6QjtBQUFBLFlBQ0YsQ0FBQztBQUNELHlCQUFhLElBQUksS0FBSyxPQUFPO0FBQzdCLG1CQUFPO0FBQUEsVUFDVCxDQUFDO0FBQUEsUUFDSDtBQUNBLGVBQU8sRUFBQyxRQUFRLE9BQU07QUFBQSxNQUN4QjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxRQUFRLFVBQVUsT0FBTyxDQUFDLEdBQUc7QUFDM0IsWUFBSSxZQUFZLE1BQU87QUFDdkIsY0FBTSxXQUFXLGNBQWM7QUFDL0IsWUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGVBQWUsQ0FBQyxRQUFTO0FBQzdELGNBQU0sU0FBUyxLQUFLLFlBQVk7QUFDaEMsY0FBTSxJQUFJLElBQUk7QUFDZCxjQUFNLE9BQU8sVUFBVSxJQUFJLFFBQVE7QUFDbkMsWUFBSSxTQUFTLEtBQUssU0FBUyxVQUFhLElBQUksT0FBTyxPQUFRO0FBQzNELGtCQUFVLElBQUksVUFBVSxDQUFDO0FBRXpCLGFBQUssY0FBYyxRQUFRLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDNUMsY0FBSSxZQUFZLFNBQVMsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFFBQVM7QUFDdEQsZ0JBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxnQkFBTSxPQUFPLElBQUksV0FBVztBQUM1QixpQkFBTyxTQUFTO0FBQ2hCLGdCQUFNLFdBQVcsS0FBSyxRQUFRO0FBQzlCLGdCQUFNLFNBQVMsS0FBSyxVQUFVO0FBQzlCLGNBQUksT0FBTyxjQUFjO0FBQ3ZCLG1CQUFPLGFBQWEsUUFDbEIsU0FBUyxJQUNMLEtBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxPQUFPLElBQUksSUFBSSxLQUFLLE1BQU0sSUFDMUQ7QUFBQSxVQUNSO0FBQ0EsZUFBSyxLQUFLLFFBQVEsUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxpQkFBTyxRQUFRLElBQUk7QUFDbkIsZUFBSyxRQUFRLE9BQU87QUFDcEIsaUJBQU8sTUFBTTtBQUFBLFFBQ2YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUNiLDRCQUFvQjtBQUNwQixnQkFBUSxRQUFRLElBQUk7QUFDcEIsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQUEsTUFDMUQ7QUFBQSxNQUNBLGFBQWE7QUFDWCw0QkFBb0I7QUFDcEIsZ0JBQVEsQ0FBQztBQUNULGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUN4RCxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQUEsTUFDZixhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFVBQVU7QUFDUixtQkFBVztBQUNYLGdCQUFRO0FBQ1IsY0FBTSxNQUFNO0FBQ1osY0FBTSxVQUFVO0FBQ2hCLGNBQU07QUFDTixxQkFBYTtBQUNiLGtCQUFVO0FBQ1Ysa0JBQVU7QUFDVixhQUFLLFNBQVMsUUFBUSxFQUFFLE1BQU0sTUFBTTtBQUFBLFFBQUMsQ0FBQztBQUFBLE1BQ3hDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQzFiQSxNQUFNLFNBQWlDO0FBQUEsSUFDckMsS0FBSztBQUFBLElBQ0wsVUFBVTtBQUFBLElBQ1YsWUFBWTtBQUFBLElBQ1osT0FBTztBQUFBLElBQ1AsWUFBWTtBQUFBLElBQ1osYUFBYTtBQUFBLElBQ2IsaUJBQWlCO0FBQUEsSUFDakIsS0FBSztBQUFBLElBQ0wsYUFBYTtBQUFBLElBQ2IsUUFBUTtBQUFBLElBQ1IsSUFBSTtBQUFBLEVBQ047QUFFQSxNQUFNLGNBQU4sTUFBa0I7QUFBQSxJQUNSO0FBQUEsSUFDQSxTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFFckIsY0FBYztBQUNaLFdBQUssUUFBUSxZQUFZO0FBQUEsUUFDdkIsV0FBVztBQUFBLFFBQ1gsV0FBVztBQUFBLFFBQ1gsZ0JBQWdCO0FBQUEsUUFDaEIsb0JBQW9CO0FBQUEsTUFDdEIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVBLE1BQU0saUJBQWdDO0FBQ3BDLFdBQUssTUFBTSxPQUFPO0FBQ2xCLFVBQUksQ0FBQyxLQUFLLFFBQVE7QUFDaEIsYUFBSyxTQUFTO0FBQ2QsY0FBTSxLQUFLLE1BQU0sS0FBSyxNQUFNO0FBQUEsTUFDOUI7QUFDQSxVQUFJLENBQUMsS0FBSyxZQUFZO0FBQ3BCLGFBQUssYUFBYTtBQUNsQixhQUFLLE1BQU0sUUFBUSxPQUFPLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ3JFO0FBQUEsSUFDRjtBQUFBLElBRUEsS0FBSyxLQUEwQixTQUFTLE1BQU0sU0FBUyxNQUFZO0FBQ2pFLFVBQUksQ0FBQyxLQUFLLE9BQVE7QUFDbEIsV0FBSyxNQUFNLFFBQVEsS0FBSyxFQUFFLFFBQVEsT0FBTyxDQUFDO0FBQUEsSUFDNUM7QUFBQSxJQUVBLGFBQXNCO0FBQ3BCLFdBQUssTUFBTSxPQUFPO0FBQ2xCLGFBQU8sS0FBSyxNQUFNLFdBQVc7QUFBQSxJQUMvQjtBQUFBLElBRUEsVUFBbUI7QUFDakIsYUFBTyxLQUFLLE1BQU0sUUFBUTtBQUFBLElBQzVCO0FBQUEsRUFDRjtBQUVPLE1BQU0sUUFBUSxJQUFJLFlBQVk7OztBQzFDOUIsTUFBTSxnQkFBTixNQUFvQjtBQUFBLElBQ2pCO0FBQUEsSUFDQSxjQUFpQztBQUFBLElBQ2pDLGVBQThCLENBQUM7QUFBQSxJQUMvQixrQkFBa0I7QUFBQSxJQUNsQixTQUFTLEVBQUUsVUFBVSxHQUFHLE1BQU0sR0FBRyxNQUFNLEVBQUU7QUFBQSxJQUN6QyxhQUE0QjtBQUFBLElBQzVCO0FBQUE7QUFBQSxJQUdBLGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELFNBQVMsU0FBUyxlQUFlLFNBQVM7QUFBQSxJQUMxQyxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUVsRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGlCQUFpQixTQUFTLGVBQWUsaUJBQWlCO0FBQUEsSUFDMUQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFFNUMsa0JBQWtCLFNBQVMsZUFBZSxtQkFBbUI7QUFBQSxJQUM3RCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLElBQ3pELGlCQUFpQixTQUFTLGVBQWUsa0JBQWtCO0FBQUEsSUFDM0Qsa0JBQWtCLFNBQVMsZUFBZSxtQkFBbUI7QUFBQSxJQUM3RCxpQkFBaUIsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUV4RCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxnQkFBZ0IsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3hELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUUxRCxZQUFZLFdBQXlCO0FBQ25DLFdBQUssWUFBWTtBQUNqQixXQUFLLGtCQUFrQixLQUFLLGNBQWMsS0FBSyxJQUFJO0FBQ25ELFdBQUssV0FBVztBQUFBLElBQ2xCO0FBQUEsSUFFUSxhQUFtQjtBQUN6QixlQUFTLGVBQWUsV0FBVyxHQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDcEUsYUFBSyxNQUFNLGVBQWU7QUFDMUIsY0FBTSxLQUFLLE1BQU0sR0FBRztBQUNwQixhQUFLLFVBQVUsWUFBWTtBQUFBLE1BQzdCLENBQUM7QUFFRCxlQUFTLGVBQWUsYUFBYSxHQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDdEUsYUFBSyxNQUFNLGVBQWU7QUFDMUIsY0FBTSxLQUFLLE1BQU0sR0FBRztBQUNwQixhQUFLLFVBQVUsY0FBYztBQUFBLE1BQy9CLENBQUM7QUFFRCxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTTtBQUM5QyxjQUFNLEtBQUssTUFBTSxHQUFHO0FBQ3BCLGFBQUssVUFBVSxrQkFBa0I7QUFBQSxNQUNuQyxDQUFDO0FBRUQsV0FBSyxRQUFRLGlCQUFpQixTQUFTLE1BQU07QUFDM0MsY0FBTSxRQUFRLE1BQU0sV0FBVztBQUMvQixhQUFLLFFBQVEsY0FBYyxRQUFRLGNBQU87QUFBQSxNQUM1QyxDQUFDO0FBRUQsZUFBUyxlQUFlLFVBQVUsR0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ25FLGNBQU0sS0FBSyxNQUFNLEdBQUc7QUFDcEIsYUFBSyxZQUFZLFVBQVUsT0FBTyxRQUFRO0FBQzFDLGFBQUssVUFBVSxjQUFjLElBQUk7QUFBQSxNQUNuQyxDQUFDO0FBRUQsZUFBUyxlQUFlLGdCQUFnQixHQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDekUsY0FBTSxLQUFLLE1BQU0sR0FBRztBQUNwQixhQUFLLFlBQVksVUFBVSxJQUFJLFFBQVE7QUFDdkMsYUFBSyxVQUFVLGNBQWMsS0FBSztBQUFBLE1BQ3BDLENBQUM7QUFFRCxlQUFTLGVBQWUsaUJBQWlCLEdBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUMxRSxjQUFNLEtBQUssTUFBTSxHQUFHO0FBQ3BCLGFBQUssaUJBQWlCO0FBQ3RCLGFBQUssVUFBVSxhQUFhO0FBQUEsTUFDOUIsQ0FBQztBQUVELGVBQVMsZUFBZSxjQUFjLEdBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUN2RSxhQUFLLGdCQUFnQjtBQUFBLE1BQ3ZCLENBQUM7QUFHRCxlQUFTLGlCQUFvQyxXQUFXLEVBQUUsUUFBUSxDQUFDLFFBQVE7QUFDekUsWUFBSSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2xDLGdCQUFNLE9BQU8sSUFBSSxRQUFRO0FBQ3pCLGdCQUFNLFFBQVEsT0FBTyxJQUFJLFFBQVEsU0FBUyxHQUFHO0FBQzdDLGVBQUssWUFBWSxNQUFNLEtBQUs7QUFBQSxRQUM5QixDQUFDO0FBQUEsTUFDSCxDQUFDO0FBR0QsTUFBQyxDQUFDLFlBQVksUUFBUSxNQUFNLEVBQVksUUFBUSxDQUFDLFNBQVM7QUFDeEQsaUJBQVMsZUFBZSxTQUFTLElBQUksRUFBRSxHQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDeEUsZ0JBQU0sUUFBUSxLQUFLLE9BQU8sSUFBSSxJQUFJLEtBQUs7QUFDdkMsZ0JBQU0sUUFBUSxPQUFPLEtBQUssT0FBTyxJQUFJO0FBQ3JDLGVBQUssWUFBWSxNQUFNLEtBQUs7QUFBQSxRQUM5QixDQUFDO0FBQUEsTUFDSCxDQUFDO0FBRUQsYUFBTyxpQkFBaUIsV0FBVyxLQUFLLGVBQWU7QUFBQSxJQUN6RDtBQUFBLElBRVEsY0FBYyxHQUF3QjtBQUM1QyxVQUFJLEtBQUssWUFBWSxVQUFVLFNBQVMsUUFBUSxLQUFLLENBQUMsS0FBSyxZQUFhO0FBQ3hFLFlBQU0sTUFBTSxFQUFFLElBQUksWUFBWTtBQUM5QixVQUFJLFFBQVEsSUFBSyxNQUFLLFlBQVksWUFBWSxDQUFDO0FBQUEsZUFDdEMsUUFBUSxJQUFLLE1BQUssWUFBWSxZQUFZLEVBQUU7QUFBQSxlQUM1QyxRQUFRLElBQUssTUFBSyxZQUFZLFFBQVEsQ0FBQztBQUFBLGVBQ3ZDLFFBQVEsSUFBSyxNQUFLLFlBQVksUUFBUSxFQUFFO0FBQUEsZUFDeEMsUUFBUSxJQUFLLE1BQUssWUFBWSxRQUFRLENBQUM7QUFBQSxlQUN2QyxRQUFRLElBQUssTUFBSyxZQUFZLFFBQVEsRUFBRTtBQUFBLGVBQ3hDLFFBQVEsV0FBVyxRQUFRLEtBQUs7QUFDdkMsVUFBRSxlQUFlO0FBQ2pCLGFBQUssZ0JBQWdCO0FBQUEsTUFDdkIsV0FBVyxRQUFRLFVBQVU7QUFDM0IsYUFBSyxpQkFBaUI7QUFDdEIsYUFBSyxVQUFVLGFBQWE7QUFBQSxNQUM5QjtBQUFBLElBQ0Y7QUFBQSxJQUVRLFlBQVksTUFBb0MsT0FBcUI7QUFDM0UsWUFBTSxPQUFPLEtBQUssT0FBTyxJQUFJO0FBQzdCLFlBQU0sT0FBTyxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxPQUFPLEtBQUssQ0FBQztBQUNsRCxVQUFJLFNBQVMsS0FBTTtBQUNuQixXQUFLLE9BQU8sSUFBSSxJQUFJO0FBQ3BCLFlBQU0sS0FBSyxPQUFPLE9BQU8sYUFBYSxjQUFjLE1BQU0sSUFBSTtBQUM5RCxVQUFJLFVBQVUsUUFBUyxXQUFVLFFBQVEsRUFBRTtBQUMzQyxXQUFLLGdCQUFnQjtBQUFBLElBQ3ZCO0FBQUEsSUFFTyx3QkFBd0IsT0FBcUI7QUFDbEQsWUFBTSxVQUFVLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxLQUFLLENBQUMsQ0FBQztBQUM1RCxXQUFLLE9BQU8sV0FBVyxLQUFLLE1BQU0sVUFBVSxHQUFHO0FBQy9DLFdBQUssT0FBTyxPQUFPLEtBQUssTUFBTyxVQUFVLE1BQU8sRUFBRTtBQUNsRCxXQUFLLE9BQU8sT0FBTyxVQUFVO0FBQzdCLFdBQUssZ0JBQWdCO0FBQUEsSUFDdkI7QUFBQSxJQUVPLGtCQUF3QjtBQUM3QixVQUFJLENBQUMsS0FBSyxZQUFhO0FBQ3ZCLFlBQU0sU0FBUyxLQUFLLGFBQWEsS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLEtBQUssZUFBZTtBQUMxRSxVQUFJLENBQUMsVUFBVSxPQUFPLFNBQVM7QUFDN0IsYUFBSyxVQUFVLG9FQUFvRSxNQUFNO0FBQ3pGLGNBQU0sS0FBSyxlQUFlLElBQUk7QUFDOUI7QUFBQSxNQUNGO0FBQ0EsWUFBTSxVQUFVLEtBQUssT0FBTyxXQUFXLE1BQU0sS0FBSyxPQUFPLE9BQU8sS0FBSyxLQUFLLE9BQU87QUFDakYsV0FBSyxVQUFVLFdBQVcsU0FBUyxPQUFPLEVBQUU7QUFDNUMsV0FBSyxpQkFBaUI7QUFBQSxJQUN4QjtBQUFBLElBRU8sWUFBa0I7QUFDdkIsV0FBSyxhQUFhLFVBQVUsT0FBTyxRQUFRO0FBQzNDLFdBQUssT0FBTyxVQUFVLElBQUksUUFBUTtBQUNsQyxXQUFLLFVBQVUsVUFBVSxJQUFJLFFBQVE7QUFDckMsV0FBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDLFdBQUssWUFBWSxVQUFVLElBQUksUUFBUTtBQUN2QyxXQUFLLGlCQUFpQjtBQUFBLElBQ3hCO0FBQUEsSUFFTyxjQUFvQjtBQUN6QixXQUFLLGFBQWEsVUFBVSxJQUFJLFFBQVE7QUFDeEMsV0FBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDLFdBQUssWUFBWSxVQUFVLElBQUksUUFBUTtBQUN2QyxXQUFLLE9BQU8sVUFBVSxPQUFPLFFBQVE7QUFDckMsV0FBSyxVQUFVLFVBQVUsT0FBTyxRQUFRO0FBQ3hDLFdBQUssUUFBUSxjQUFjLE1BQU0sUUFBUSxJQUFJLGNBQU87QUFBQSxJQUN0RDtBQUFBLElBRU8sY0FBYyxTQUFrQixPQUEwQixRQUFzQjtBQUNyRixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLFdBQVcsVUFBVSxPQUFPLFFBQVE7QUFDekMsVUFBSSxTQUFTO0FBQ1gsYUFBSyxTQUFTLGNBQWM7QUFDNUIsYUFBSyxTQUFTLGNBQWM7QUFDNUIsYUFBSyxRQUFRLGNBQWM7QUFDM0IsYUFBSyxXQUFXLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDM0MsT0FBTztBQUNMLGFBQUssU0FBUyxjQUFjO0FBQzVCLGFBQUssU0FBUyxjQUFjO0FBQzVCLGFBQUssUUFBUSxjQUFjO0FBQzNCLGFBQUssV0FBVyxVQUFVLElBQUksUUFBUTtBQUFBLE1BQ3hDO0FBQ0EsV0FBSyxTQUFTLGNBQWMsT0FBTyxNQUFNLEtBQUs7QUFDOUMsV0FBSyxRQUFRLGNBQWMsT0FBTyxNQUFNLFNBQVM7QUFDakQsV0FBSyxZQUFZLGNBQWMsR0FBRyxNQUFNLFdBQVc7QUFDbkQsV0FBSyxjQUFjLGNBQWMsR0FBRyxNQUFNLG1CQUFtQixNQUFNLE1BQU0sVUFBVTtBQUFBLElBQ3JGO0FBQUEsSUFFTyxnQkFBZ0IsT0FBbUIsUUFBNkI7QUFDckUsV0FBSyxjQUFjO0FBQ25CLFdBQUssZUFBZTtBQUNwQixXQUFLLFNBQVMsRUFBRSxVQUFVLEdBQUcsTUFBTSxHQUFHLE1BQU0sRUFBRTtBQUc5QyxZQUFNLFdBQVcsT0FDZCxPQUFPLENBQUMsTUFBTSxDQUFDLEVBQUUsT0FBTyxFQUN4QixLQUFLLENBQUMsR0FBRyxNQUFNLEVBQUUsbUJBQW1CLEVBQUUsZ0JBQWdCLEVBQUUsQ0FBQztBQUM1RCxXQUFLLGtCQUFrQixXQUFXLFNBQVMsS0FBTSxPQUFPLENBQUMsR0FBRyxNQUFNO0FBRWxFLFlBQU0sV0FBVyxVQUFVLE1BQU0sSUFBSTtBQUNyQyxZQUFNLFNBQVMsVUFBVSxNQUFNLEVBQUU7QUFDakMsWUFBTSxNQUFNLGNBQWMsTUFBTSxRQUFRO0FBQ3hDLFdBQUssZ0JBQWdCLGNBQWMsZUFBZSxNQUFNLEVBQUU7QUFDMUQsV0FBSyxjQUFjLGNBQWMsR0FBRyxTQUFTLFNBQVMsV0FBTSxPQUFPLFNBQVMsU0FBTSxJQUFJLElBQUk7QUFDMUYsV0FBSyxlQUFlLGNBQWMsT0FBTyxNQUFNLFNBQVM7QUFFeEQsV0FBSyxnQkFBZ0I7QUFDckIsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxZQUFZLFVBQVUsT0FBTyxRQUFRO0FBQzFDLFVBQUksS0FBSyxpQkFBaUI7QUFDeEIsYUFBSyxVQUFVLGNBQWMsS0FBSyxlQUFlO0FBQUEsTUFDbkQ7QUFBQSxJQUNGO0FBQUEsSUFFTyxrQkFBa0IsUUFBNkI7QUFDcEQsVUFBSSxDQUFDLEtBQUssZUFBZSxLQUFLLFlBQVksVUFBVSxTQUFTLFFBQVEsRUFBRztBQUN4RSxXQUFLLGVBQWU7QUFDcEIsWUFBTSxVQUFVLE9BQU8sS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLEtBQUssZUFBZTtBQUNoRSxVQUFJLENBQUMsV0FBVyxRQUFRLFNBQVM7QUFDL0IsY0FBTSxXQUFXLE9BQ2QsT0FBTyxDQUFDLE1BQU0sQ0FBQyxFQUFFLE9BQU8sRUFDeEIsS0FBSyxDQUFDLEdBQUcsTUFBTSxFQUFFLG1CQUFtQixFQUFFLGdCQUFnQixFQUFFLENBQUM7QUFDNUQsWUFBSSxVQUFVO0FBQ1osZUFBSyxrQkFBa0IsU0FBUztBQUNoQyxlQUFLLFVBQVUsY0FBYyxTQUFTLEVBQUU7QUFBQSxRQUMxQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLG1CQUFtQjtBQUFBLElBQzFCO0FBQUEsSUFFTyxtQkFBeUI7QUFDOUIsV0FBSyxjQUFjO0FBQ25CLFdBQUssZUFBZSxDQUFDO0FBQ3JCLFdBQUssWUFBWSxVQUFVLElBQUksUUFBUTtBQUFBLElBQ3pDO0FBQUEsSUFFTyxjQUF1QjtBQUM1QixhQUFPLENBQUMsS0FBSyxZQUFZLFVBQVUsU0FBUyxRQUFRO0FBQUEsSUFDdEQ7QUFBQSxJQUVRLGtCQUF3QjtBQUM5QixZQUFNLFVBQVUsS0FBSyxPQUFPLFdBQVcsTUFBTSxLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUssT0FBTztBQUNqRixXQUFLLGdCQUFnQixjQUFjLE9BQU8sT0FBTyxFQUFFLFNBQVMsR0FBRyxHQUFHO0FBQ2xFLFlBQU0sVUFBVSxLQUFLLGdCQUFnQixRQUFRLFlBQVksS0FBSyxZQUFZO0FBQzFFLFdBQUssZ0JBQWdCLFVBQVUsT0FBTyxlQUFlLE9BQU87QUFFNUQsTUFBQyxDQUFDLFlBQVksUUFBUSxNQUFNLEVBQVksUUFBUSxDQUFDLFNBQVM7QUFDeEQsY0FBTSxRQUFRLEtBQUssT0FBTyxJQUFJO0FBQzlCLGNBQU0sVUFBVSxTQUFTLGVBQWUsU0FBUyxJQUFJLEVBQUU7QUFDdkQsWUFBSSxRQUFTLFNBQVEsY0FBYyxPQUFPLEtBQUs7QUFFL0MsY0FBTSxVQUFVLFNBQVMsZUFBZSxTQUFTLElBQUksRUFBRTtBQUN2RCxZQUFJLENBQUMsUUFBUztBQUNkLGdCQUFRLFlBQVk7QUFDcEIsWUFBSSxVQUFVLEdBQUc7QUFDZixnQkFBTSxRQUFRLFNBQVMsY0FBYyxNQUFNO0FBQzNDLGdCQUFNLFlBQVk7QUFDbEIsZ0JBQU0sY0FBYztBQUNwQixrQkFBUSxZQUFZLEtBQUs7QUFBQSxRQUMzQixPQUFPO0FBQ0wsbUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGtCQUFNLE9BQU8sU0FBUyxjQUFjLE1BQU07QUFDMUMsaUJBQUssWUFBWSxhQUFhLElBQUk7QUFDbEMsb0JBQVEsWUFBWSxJQUFJO0FBQUEsVUFDMUI7QUFBQSxRQUNGO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEscUJBQTJCO0FBQ2pDLFdBQUssZUFBZSxZQUFZO0FBQ2hDLGlCQUFXLFNBQVMsS0FBSyxjQUFjO0FBQ3JDLGNBQU0sTUFBTSxTQUFTLGNBQWMsUUFBUTtBQUMzQyxZQUFJLE9BQU87QUFDWCxZQUFJLFlBQVk7QUFDaEIsWUFBSSxNQUFNLE9BQU8sS0FBSyxnQkFBaUIsS0FBSSxVQUFVLElBQUksVUFBVTtBQUNuRSxZQUFJLE1BQU0sUUFBUyxLQUFJLFVBQVUsSUFBSSxTQUFTO0FBRTlDLGNBQU0sT0FBTyxTQUFTLGNBQWMsTUFBTTtBQUMxQyxhQUFLLGNBQWMsR0FBRyxNQUFNLEtBQUssS0FBSyxNQUFNLGlCQUFpQixRQUFRLENBQUMsQ0FBQztBQUN2RSxjQUFNLE1BQU0sU0FBUyxjQUFjLE1BQU07QUFDekMsWUFBSSxZQUFZLGFBQWEsTUFBTSxXQUFXO0FBQzlDLFlBQUksY0FBYyxNQUFNO0FBRXhCLFlBQUksWUFBWSxJQUFJO0FBQ3BCLFlBQUksWUFBWSxHQUFHO0FBRW5CLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxjQUFJLE1BQU0sU0FBUztBQUNqQixrQkFBTSxLQUFLLGVBQWUsSUFBSTtBQUM5QixpQkFBSyxVQUFVLHNEQUFzRCxNQUFNO0FBQzNFO0FBQUEsVUFDRjtBQUNBLGdCQUFNLEtBQUssTUFBTSxHQUFHO0FBQ3BCLGVBQUssa0JBQWtCLE1BQU07QUFDN0IsZUFBSyxtQkFBbUI7QUFDeEIsZUFBSyxVQUFVLGNBQWMsTUFBTSxFQUFFO0FBQUEsUUFDdkMsQ0FBQztBQUVELGFBQUssZUFBZSxZQUFZLEdBQUc7QUFBQSxNQUNyQztBQUFBLElBQ0Y7QUFBQSxJQUVPLFVBQVUsT0FBMEIsUUFBNEI7QUFDckUsV0FBSyxZQUFZLGNBQWMsVUFBVSxNQUFNLE1BQU0sU0FBTSxNQUFNLFVBQVU7QUFDM0UsV0FBSyxlQUFlLGNBQWMsR0FBRyxNQUFNLGdCQUFnQixNQUFNLE1BQU0sWUFBWTtBQUNuRixXQUFLLFdBQVcsVUFBVSxPQUFPLFdBQVcsTUFBTSxRQUFRO0FBRTFELFdBQUssU0FBUyxjQUFjLE9BQU8sTUFBTSxLQUFLO0FBQzlDLFdBQUssWUFBWSxjQUFjLEdBQUcsTUFBTSxXQUFXO0FBQ25ELFdBQUssVUFBVSxjQUFjLE9BQU8sTUFBTSxNQUFNO0FBRWhELGlCQUFXLEtBQUssVUFBVTtBQUN4QixjQUFNLE1BQU0sS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNLE1BQU0sU0FBUyxDQUFDLENBQUMsQ0FBQyxDQUFDO0FBQ3BFLGNBQU0sUUFBUSxTQUFTLGVBQWUsT0FBTyxDQUFDLEVBQUU7QUFDaEQsY0FBTSxRQUFRLFNBQVMsZUFBZSxPQUFPLENBQUMsRUFBRTtBQUNoRCxjQUFNLFVBQVUsU0FBUyxjQUEyQiwwQkFBMEIsQ0FBQyxJQUFJO0FBQ25GLFlBQUksTUFBTyxPQUFNLGNBQWMsR0FBRyxHQUFHO0FBQ3JDLFlBQUksT0FBTztBQUNULGdCQUFNLE1BQU0sUUFBUSxHQUFHLEdBQUc7QUFDMUIsZ0JBQU0sTUFBTSxhQUNWLE9BQU8sS0FBSyxZQUFZLE9BQU8sS0FBSyxZQUFZLFVBQVUsQ0FBQyxFQUFFO0FBQUEsUUFDakU7QUFDQSxZQUFJLFNBQVM7QUFDWCxrQkFBUSxVQUFVLE9BQU8sWUFBWSxPQUFPLEVBQUU7QUFBQSxRQUNoRDtBQUFBLE1BQ0Y7QUFHQSxVQUFJLE1BQU0sa0JBQWtCLFdBQVcsR0FBRztBQUN4QyxhQUFLLGFBQWEsY0FBYyxVQUFVLE1BQU0sTUFBTTtBQUFBLE1BQ3hELFdBQVcsTUFBTSxrQkFBa0IsV0FBVyxHQUFHO0FBQy9DLGFBQUssYUFBYSxjQUFjLCtCQUE0QixNQUFNLE1BQU07QUFBQSxNQUMxRSxPQUFPO0FBQ0wsYUFBSyxhQUFhLGNBQWM7QUFBQSxNQUNsQztBQUdBLFlBQU0sZ0JBQWdCLE9BQU8sT0FBTyxDQUFDLE1BQU0sQ0FBQyxFQUFFLFNBQVM7QUFDdkQsV0FBSyxXQUFXLFlBQVk7QUFDNUIsVUFBSSxjQUFjLFdBQVcsR0FBRztBQUM5QixjQUFNLE9BQU8sU0FBUyxjQUFjLEtBQUs7QUFDekMsYUFBSyxZQUFZO0FBQ2pCLGFBQUssTUFBTSxVQUFVO0FBQ3JCLGFBQUssTUFBTSxXQUFXO0FBQ3RCLGFBQUssTUFBTSxRQUFRO0FBQ25CLGFBQUssY0FBYztBQUNuQixhQUFLLFdBQVcsWUFBWSxJQUFJO0FBQUEsTUFDbEMsT0FBTztBQUNMLG1CQUFXLFNBQVMsZUFBZTtBQUNqQyxnQkFBTSxPQUFPLFNBQVMsY0FBYyxRQUFRO0FBQzVDLGVBQUssT0FBTztBQUNaLGVBQUssWUFBWTtBQUNqQixjQUFJLE1BQU0sVUFBVSxNQUFNLFlBQVksR0FBSSxNQUFLLFVBQVUsSUFBSSxRQUFRO0FBQ3JFLGNBQUksS0FBSyxhQUFhLE9BQU8sTUFBTSxHQUFJLE1BQUssVUFBVSxJQUFJLFVBQVU7QUFFcEUsZ0JBQU0sTUFBTSxTQUFTLGNBQWMsTUFBTTtBQUN6QyxjQUFJLFlBQVk7QUFDaEIsY0FBSSxjQUFjLE9BQU8sTUFBTSxTQUFTO0FBRXhDLGdCQUFNLE9BQU8sU0FBUyxjQUFjLEtBQUs7QUFDekMsZUFBSyxZQUFZO0FBQ2pCLGdCQUFNLFdBQVcsU0FBUyxjQUFjLE1BQU07QUFDOUMsbUJBQVMsWUFBWTtBQUNyQixtQkFBUyxjQUFjLEdBQUcsVUFBVSxNQUFNLElBQUksRUFBRSxTQUFTLFdBQU0sVUFBVSxNQUFNLEVBQUUsRUFBRSxTQUFTO0FBQzVGLGdCQUFNLFdBQVcsU0FBUyxjQUFjLE1BQU07QUFDOUMsbUJBQVMsWUFBWTtBQUNyQixtQkFBUyxjQUFjLEdBQUcsY0FBYyxNQUFNLFFBQVEsRUFBRSxJQUFJLFNBQU0sS0FBSyxLQUFLLE1BQU0sUUFBUSxDQUFDO0FBRTNGLGVBQUssWUFBWSxRQUFRO0FBQ3pCLGVBQUssWUFBWSxRQUFRO0FBQ3pCLGVBQUssWUFBWSxHQUFHO0FBQ3BCLGVBQUssWUFBWSxJQUFJO0FBRXJCLGVBQUssaUJBQWlCLFNBQVMsTUFBTTtBQUNuQyxrQkFBTSxLQUFLLE1BQU0sSUFBSTtBQUNyQixpQkFBSyxVQUFVLGNBQWMsTUFBTSxFQUFFO0FBQUEsVUFDdkMsQ0FBQztBQUVELGVBQUssV0FBVyxZQUFZLElBQUk7QUFBQSxRQUNsQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFTyxVQUFVLEtBQWEsT0FBaUMsUUFBYztBQUMzRSxXQUFLLFdBQVcsY0FBYztBQUM5QixXQUFLLFdBQVcsWUFBWSxpQkFBaUIsSUFBSTtBQUNqRCxVQUFJLEtBQUssZUFBZSxNQUFNO0FBQzVCLGVBQU8sYUFBYSxLQUFLLFVBQVU7QUFBQSxNQUNyQztBQUNBLFdBQUssYUFBYSxPQUFPLFdBQVcsTUFBTTtBQUN4QyxhQUFLLFdBQVcsVUFBVSxPQUFPLFNBQVM7QUFBQSxNQUM1QyxHQUFHLElBQUk7QUFBQSxJQUNUO0FBQUEsSUFFTyxVQUFnQjtBQUNyQixhQUFPLG9CQUFvQixXQUFXLEtBQUssZUFBZTtBQUFBLElBQzVEO0FBQUEsRUFDRjs7O0FMMVlPLE1BQU0sWUFBTixjQUF3QixlQUFBQyxRQUFPLE1BQU07QUFBQSxJQUNsQztBQUFBO0FBQUEsSUFHQTtBQUFBLElBQ0EsVUFBVTtBQUFBLElBQ1YsU0FBUztBQUFBLElBQ1QsT0FBTztBQUFBLElBQ1AsT0FBTztBQUFBO0FBQUEsSUFHUDtBQUFBLElBQ0E7QUFBQSxJQUNBLFdBQVcsb0JBQUksSUFBMkI7QUFBQSxJQUMxQyxXQUFpRixDQUFDO0FBQUE7QUFBQSxJQUdsRixpQkFBaUI7QUFBQSxJQUNqQixnQkFBa0MsQ0FBQyxLQUFLLElBQUk7QUFBQSxJQUM1QyxrQkFBa0I7QUFBQSxJQUNsQix1QkFBdUI7QUFBQTtBQUFBLElBR3ZCLGNBQTJCO0FBQUEsSUFDM0IsU0FBUztBQUFBLElBQ1QsY0FBYztBQUFBLElBQ2QsVUFBVTtBQUFBLElBQ1YsUUFBUTtBQUFBLElBQ1IsWUFBWTtBQUFBLElBQ1osY0FBYztBQUFBLElBQ2QsbUJBQW1CO0FBQUEsSUFDbkIsc0JBQXNCO0FBQUEsSUFDdEIscUJBQXFCO0FBQUEsSUFDckIsa0JBQWtCO0FBQUEsSUFDbEIsU0FBUztBQUFBLElBQ1QsYUFBYTtBQUFBLElBQ2IsV0FBbUMsRUFBRSxPQUFPLElBQUksVUFBVSxJQUFJLFdBQVcsR0FBRztBQUFBLElBQzVFLG9CQUFvQixvQkFBSSxJQUFZO0FBQUEsSUFFcEMsU0FBdUIsQ0FBQztBQUFBLElBQ3hCLGNBQWM7QUFBQSxJQUNkLGtCQUFrQjtBQUFBLElBQ2xCLGtCQUFpQztBQUFBLElBQ2pDLDBCQUFvQyxDQUFDO0FBQUEsSUFFckMsVUFBMEIsQ0FBQztBQUFBLElBQzNCLGVBQWU7QUFBQTtBQUFBLElBR2YsbUJBQW1CLG9CQUFJLElBQW9CO0FBQUEsSUFDM0MsY0FBYyxvQkFBSSxJQUFvQjtBQUFBLElBQ3RDLGtCQUFrQjtBQUFBLElBQ2xCLHFCQUFxQjtBQUFBLElBRXJCO0FBQUEsSUFFUixjQUFjO0FBQ1osWUFBTSxFQUFFLEtBQUssWUFBWSxDQUFDO0FBQUEsSUFDNUI7QUFBQSxJQUVBLE9BQWE7QUFDWCxXQUFLLGNBQWM7QUFDbkIsV0FBSyxTQUFTO0FBQ2QsV0FBSyxjQUFjO0FBQ25CLFdBQUssVUFBVTtBQUNmLFdBQUssUUFBUTtBQUNiLFdBQUssY0FBYztBQUNuQixXQUFLLG1CQUFtQjtBQUN4QixXQUFLLHNCQUFzQjtBQUMzQixXQUFLLHFCQUFxQjtBQUMxQixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLFNBQVM7QUFDZCxXQUFLLGFBQWE7QUFDbEIsV0FBSyxXQUFXLEVBQUUsT0FBTyxJQUFJLFVBQVUsSUFBSSxXQUFXLEdBQUc7QUFDekQsV0FBSyxrQkFBa0IsTUFBTTtBQUM3QixXQUFLLFNBQVMsQ0FBQztBQUNmLFdBQUssVUFBVSxDQUFDO0FBQ2hCLFdBQUssaUJBQWlCLE1BQU07QUFDNUIsV0FBSyxZQUFZLE1BQU07QUFDdkIsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSywwQkFBMEIsQ0FBQztBQUNoQyxXQUFLLGNBQWM7QUFDbkIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUsscUJBQXFCO0FBQUEsSUFDNUI7QUFBQSxJQUVBLFNBQWU7QUFFYixXQUFLLFVBQWtCLDJCQUEyQixDQUFDLEVBQUUsS0FBSyxDQUFDLFFBQVE7QUFDakUsWUFBSSxPQUFPLFNBQVMsR0FBRyxLQUFLLE1BQU0sS0FBSyxXQUFXO0FBQ2hELGVBQUssWUFBWTtBQUFBLFFBQ25CO0FBQUEsTUFDRixDQUFDO0FBR0QsWUFBTSxXQUFXLEtBQUssTUFBTSxLQUFLLElBQUksb0JBQW9CO0FBR3pELFVBQUksS0FBSyxNQUFNLE9BQU8sYUFBYSxHQUFHO0FBQ3BDLGFBQUssaUJBQWlCO0FBQ3RCLFlBQUksTUFBTSxRQUFRLFVBQVUsTUFBTSxLQUFLLFNBQVMsT0FBTyxXQUFXLEdBQUc7QUFDbkUsZUFBSyxnQkFBZ0IsU0FBUztBQUFBLFFBQ2hDO0FBQ0EsWUFBSSxPQUFPLFVBQVUsaUJBQWlCLFlBQVksU0FBUyxlQUFlLEdBQUc7QUFDM0UsZUFBSyxrQkFBa0IsU0FBUztBQUFBLFFBQ2xDO0FBQ0EsWUFBSSxPQUFPLFVBQVUsa0JBQWtCLFlBQVksU0FBUyxnQkFBZ0IsR0FBRztBQUM3RSxlQUFLLHVCQUF1QixTQUFTO0FBQUEsUUFDdkM7QUFBQSxNQUNGO0FBR0EsV0FBSyxRQUFRLEtBQUssSUFBSSxNQUFNLEdBQUcsR0FBRyxZQUFZLEVBQUUsVUFBVSxLQUFLLEdBQUcsRUFBRSxTQUFTLENBQUM7QUFHOUUsV0FBSyxlQUFlLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBQ2xELFdBQUssaUJBQWlCLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxFQUFFO0FBR3JELFdBQUssU0FBUyxNQUFNO0FBQ3BCLGlCQUFXLFFBQVEsT0FBTyxPQUFPLFNBQVMsR0FBRztBQUMzQyxjQUFNLFlBQVksS0FBSyxJQUFJLFVBQVUsR0FBRyxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBR3RELGNBQU0sU0FBUyxLQUFLLElBQUksUUFBUSxHQUFHLElBQUksSUFBSSxJQUFJLFFBQVUsSUFBSTtBQUM3RCxjQUFNLFNBQVMsS0FBSyxJQUFJLE1BQU0sR0FBRyxHQUFHLEtBQUssU0FBUyxFQUFFLFVBQVUsS0FBSyxHQUFHO0FBQ3RFLGNBQU0sY0FBYyxLQUFLLFdBQVcsT0FBTztBQUMzQyxlQUFPLFNBQVMsV0FBVztBQUczQixjQUFNLFNBQVMsS0FBSyxXQUFXLE1BQU07QUFDckMsY0FBTSxVQUFVLEtBQUssSUFBSSxTQUFTO0FBQ2xDLGdCQUFRLFVBQVUsU0FBVSxJQUFJO0FBQ2hDLGdCQUFRLFVBQVUsS0FBSyxlQUFBQSxRQUFPLFFBQVEsTUFBTSxpQkFBaUIsS0FBSyxXQUFXLEVBQUUsT0FBTyxJQUFJO0FBQzFGLGdCQUFRLGdCQUFnQixDQUFDLFNBQVMsR0FBRyxJQUFJLFFBQVEsS0FBSyxXQUFXLEtBQUssSUFBSSxDQUFDO0FBQzNFLGdCQUFRLGtCQUFrQixDQUFDLFNBQVMsR0FBRyxJQUFJLFFBQVEsS0FBSyxXQUFXLEtBQUssSUFBSSxDQUFDO0FBRTdFLGNBQU0sUUFBUSxLQUFLLElBQ2hCLEtBQUssR0FBRyxLQUFLLFdBQVcsS0FBSyxJQUFJLEtBQUssV0FBVztBQUFBLFVBQ2hELFlBQVk7QUFBQSxVQUNaLFVBQVUsS0FBSyxXQUFXLFNBQVM7QUFBQSxVQUNuQyxPQUFPO0FBQUEsUUFDVCxDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUc7QUFFckIsY0FBTSxhQUFhLEtBQUssSUFBSSxTQUFTO0FBR3JDLGNBQU0sYUFBYSxLQUFLLElBQUksVUFBVSxHQUFHLEdBQUcsRUFBRSxXQUFXLEtBQUs7QUFDOUQsY0FBTSxlQUFlLEtBQUssSUFBSSxTQUFTO0FBQ3ZDLGNBQU0saUJBQWlCLEtBQUssSUFDekIsS0FBSyxHQUFHLEdBQUcsT0FBTztBQUFBLFVBQ2pCLFlBQVk7QUFBQSxVQUNaLFVBQVU7QUFBQSxVQUNWLE9BQU87QUFBQSxRQUNULENBQUMsRUFDQSxVQUFVLEtBQUssR0FBRztBQUNyQixtQkFBVyxJQUFJLENBQUMsY0FBYyxjQUFjLENBQUM7QUFFN0Msa0JBQVUsSUFBSSxDQUFDLFFBQVEsUUFBUSxTQUFTLE9BQU8sWUFBWSxVQUFVLENBQUM7QUFHdEUsWUFBSSxLQUFLLFVBQVU7QUFDakIsaUJBQU8sZUFBZSxFQUFFLGVBQWUsS0FBSyxDQUFDO0FBQzdDLGlCQUFPLEdBQUcsZUFBZSxNQUFNO0FBQzdCLGdCQUFJLEtBQUssZ0JBQWdCLFVBQVc7QUFDcEMsa0JBQU0sZ0JBQWdCLEtBQUssT0FBTztBQUFBLGNBQ2hDLENBQUMsTUFBTSxDQUFDLEVBQUUsY0FBYyxFQUFFLE9BQU8sS0FBSyxNQUFNLEVBQUUsU0FBUyxLQUFLO0FBQUEsWUFDOUQ7QUFDQSxnQkFBSSxlQUFlO0FBQ2pCLG9CQUFNLEtBQUssTUFBTSxJQUFJO0FBQ3JCLG1CQUFLLGlCQUFpQixjQUFjLEVBQUU7QUFBQSxZQUN4QztBQUFBLFVBQ0YsQ0FBQztBQUFBLFFBQ0g7QUFFQSxhQUFLLFNBQVMsSUFBSSxLQUFLLElBQUk7QUFBQSxVQUN6QjtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUdBLFdBQUssV0FBVyxDQUFDO0FBQ2pCLGlCQUFXLFFBQVEsWUFBWTtBQUM3QixpQkFBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDMUIsZUFBSyxTQUFTLEtBQUs7QUFBQSxZQUNqQixHQUFHLE1BQU8sSUFBSSxJQUFLO0FBQUEsWUFDbkIsSUFBSyxJQUFJLElBQUssSUFBSSxLQUFLO0FBQUEsWUFDdkIsR0FBRyxLQUFNLElBQUksSUFBSztBQUFBLFlBQ2xCLE9BQU8sSUFBSTtBQUFBLFlBQ1gsUUFBUSxLQUFLO0FBQUEsVUFDZixDQUFDO0FBQUEsUUFDSDtBQUFBLE1BQ0Y7QUFHQSxXQUFLLE1BQU0sSUFBSSxjQUFjO0FBQUEsUUFDM0IsYUFBYSxNQUFNLEtBQUssVUFBVTtBQUFBLFFBQ2xDLGVBQWUsTUFBTSxLQUFLLFlBQVk7QUFBQSxRQUN0QyxtQkFBbUIsTUFBTSxLQUFLLGdCQUFnQjtBQUFBLFFBQzlDLGVBQWUsQ0FBQyxZQUFZLEtBQUssaUJBQWlCLE9BQU87QUFBQSxRQUN6RCxjQUFjLE1BQU07QUFDbEIsZUFBSyxrQkFBa0I7QUFDdkIsZUFBSywwQkFBMEIsQ0FBQztBQUFBLFFBQ2xDO0FBQUEsUUFDQSxlQUFlLENBQUMsWUFBWSxLQUFLLGVBQWUsT0FBTztBQUFBLFFBQ3ZELFlBQVksQ0FBQyxZQUFZLFlBQVksS0FBSyxlQUFlLFlBQVksT0FBTztBQUFBLFFBQzVFLGVBQWUsQ0FBQyxXQUFXO0FBQ3pCLGVBQUssU0FBUztBQUFBLFFBQ2hCO0FBQUEsTUFDRixDQUFDO0FBRUQsV0FBSyxJQUFJLFVBQVU7QUFHbkIsV0FBSyxZQUFZLEtBQUssTUFBTSxPQUFPLEtBQUssTUFBTSxNQUFNO0FBQ3BELFdBQUsscUJBQXFCLENBQUMsU0FBOEI7QUFDdkQsYUFBSyxZQUFZLEtBQUssT0FBTyxLQUFLLE1BQU07QUFBQSxNQUMxQztBQUNBLFdBQUssTUFBTSxHQUFHLFVBQVUsS0FBSyxrQkFBa0I7QUFFL0MsV0FBSyxPQUFPLEtBQUssWUFBWSxNQUFNO0FBQ2pDLFlBQUksS0FBSyxvQkFBb0I7QUFDM0IsZUFBSyxNQUFNLElBQUksVUFBVSxLQUFLLGtCQUFrQjtBQUFBLFFBQ2xEO0FBQ0EsYUFBSyxJQUFJLFFBQVE7QUFBQSxNQUNuQixDQUFDO0FBR0QsV0FBSyxrQkFBa0I7QUFBQSxJQUN6QjtBQUFBLElBRVEsWUFBWSxPQUFlLE9BQXFCO0FBQ3RELFlBQU0sWUFBWSxPQUFPO0FBQ3pCLFlBQU0sYUFBYSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUs7QUFHNUMsVUFBSSxhQUFhLFdBQVc7QUFDMUIsYUFBSyxPQUFPO0FBQ1osYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QixPQUFPO0FBQ0wsYUFBSyxPQUFPO0FBQ1osYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQUVBLFdBQUssTUFBTSxZQUFZLFFBQVEsR0FBRyxRQUFRLENBQUM7QUFDM0MsV0FBSyxNQUFNLGVBQWUsS0FBSyxNQUFNLEtBQUssSUFBSTtBQUc5QyxZQUFNLE9BQU8sS0FBSyxJQUFJLElBQUksUUFBUSxJQUFJO0FBQ3RDLFlBQU0sU0FBUyxLQUFLLElBQUksSUFBSSxRQUFRLElBQUk7QUFDeEMsWUFBTSxZQUFZLEtBQUssSUFBSSxJQUFJLFFBQVEsSUFBSTtBQUMzQyxXQUFLLFVBQVU7QUFDZixXQUFLLFNBQVM7QUFDZCxZQUFNLFFBQVEsS0FBSyxJQUFJLEtBQUssUUFBUSxPQUFPLENBQUM7QUFDNUMsWUFBTSxRQUFRLEtBQUssSUFBSSxLQUFLLFFBQVEsU0FBUyxTQUFTO0FBRXRELFlBQU0sbUJBQW1CLGVBQUFBLFFBQU8sS0FBSyxNQUFNLEtBQUssSUFBSSxRQUFRLE1BQU0sUUFBUSxHQUFHLEdBQUcsTUFBTSxJQUFJO0FBRTFGLGlCQUFXLFFBQVEsT0FBTyxPQUFPLFNBQVMsR0FBRztBQUMzQyxjQUFNLE1BQU0sS0FBSyxTQUFTLElBQUksS0FBSyxFQUFFO0FBQ3JDLFlBQUksQ0FBQyxJQUFLO0FBRVYsY0FBTSxNQUFNLEtBQUssS0FBSyxRQUFRO0FBQzlCLGNBQU0sTUFBTSxLQUFLLEtBQUssUUFBUTtBQUM5QixjQUFNLEtBQUssS0FBSyxVQUFVLGVBQUFBLFFBQU8sS0FBSyxNQUFNLElBQUksTUFBTSxJQUFJLElBQUk7QUFDOUQsY0FBTSxLQUFLLEtBQUssU0FBUyxlQUFBQSxRQUFPLEtBQUssTUFBTSxJQUFJLE1BQU0sSUFBSSxJQUFJO0FBQzdELFlBQUksVUFBVSxZQUFZLElBQUksRUFBRTtBQUNoQyxZQUFJLFVBQVUsU0FBUyxnQkFBZ0I7QUFBQSxNQUN6QztBQUVBLFdBQUssa0JBQWtCO0FBQUEsSUFDekI7QUFBQSxJQUVRLFdBQVcsSUFBc0M7QUFDdkQsWUFBTSxNQUFNLEtBQUssU0FBUyxJQUFJLEVBQUU7QUFDaEMsVUFBSSxDQUFDLElBQUssUUFBTyxFQUFFLEdBQUcsS0FBSyxNQUFNLFFBQVEsR0FBRyxHQUFHLEtBQUssTUFBTSxTQUFTLEVBQUU7QUFDckUsYUFBTyxFQUFFLEdBQUcsSUFBSSxVQUFVLEdBQUcsR0FBRyxJQUFJLFVBQVUsRUFBRTtBQUFBLElBQ2xEO0FBQUEsSUFFUSxvQkFBb0IsUUFBMEM7QUFDcEUsWUFBTSxPQUFPLFlBQVksTUFBTTtBQUMvQixZQUFNLElBQUksS0FBSyxXQUFXLEtBQUssSUFBSTtBQUNuQyxZQUFNLElBQUksS0FBSyxXQUFXLEtBQUssRUFBRTtBQUNqQyxZQUFNLFFBQVEsRUFBRSxJQUFJLEVBQUUsS0FBSztBQUMzQixZQUFNLFFBQVEsRUFBRSxJQUFJLEVBQUUsS0FBSztBQUMzQixVQUFJLEtBQUssV0FBVyxVQUFhLEtBQUssV0FBVyxRQUFXO0FBQzFELGVBQU8sRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsTUFDNUI7QUFDQSxZQUFNLEtBQUssRUFBRSxJQUFJLEVBQUU7QUFDbkIsWUFBTSxLQUFLLEVBQUUsSUFBSSxFQUFFO0FBQ25CLFlBQU0sTUFBTSxLQUFLLE1BQU0sSUFBSSxFQUFFLEtBQUs7QUFFbEMsWUFBTSxPQUFPLEtBQUssVUFBVSxVQUFVLEtBQUssSUFBSSxFQUFFLEtBQUssVUFBVSxLQUFLLEVBQUUsRUFBRSxNQUFNLElBQUksS0FBSztBQUN4RixZQUFNLE9BQU8sS0FBSyxXQUFXLE1BQU0sT0FBTyxLQUFLLFdBQVcsTUFBTSxPQUFPLE1BQU07QUFDN0UsWUFBTSxLQUFLLENBQUMsS0FBSztBQUNqQixZQUFNLEtBQUssS0FBSztBQUNoQixZQUFNLGFBQWEsS0FBSyxRQUFRLElBQUksT0FBTyxDQUFDO0FBQzVDLGFBQU87QUFBQSxRQUNMLEdBQUcsT0FBTyxLQUFLLE9BQU87QUFBQSxRQUN0QixHQUFHLE9BQU8sS0FBSyxPQUFPO0FBQUEsTUFDeEI7QUFBQSxJQUNGO0FBQUEsSUFFUSxnQkFDTixRQUNBLFVBQ0EsR0FDa0Q7QUFDbEQsWUFBTSxPQUFPLFlBQVksTUFBTTtBQUMvQixZQUFNLFdBQVcsS0FBSyxPQUFPO0FBQzdCLFlBQU0sSUFBSSxXQUFXLElBQUksSUFBSTtBQUM3QixZQUFNLEtBQUssS0FBSyxXQUFXLEtBQUssSUFBSTtBQUNwQyxZQUFNLEtBQUssS0FBSyxvQkFBb0IsTUFBTTtBQUMxQyxZQUFNLEtBQUssS0FBSyxXQUFXLEtBQUssRUFBRTtBQUNsQyxZQUFNLE1BQU0sSUFBSTtBQUNoQixZQUFNLElBQUksTUFBTSxNQUFNLEdBQUcsSUFBSSxJQUFJLE1BQU0sSUFBSSxHQUFHLElBQUksSUFBSSxJQUFJLEdBQUc7QUFDN0QsWUFBTSxJQUFJLE1BQU0sTUFBTSxHQUFHLElBQUksSUFBSSxNQUFNLElBQUksR0FBRyxJQUFJLElBQUksSUFBSSxHQUFHO0FBQzdELFVBQUksS0FBSyxJQUFJLE9BQU8sR0FBRyxJQUFJLEdBQUcsS0FBSyxJQUFJLEtBQUssR0FBRyxJQUFJLEdBQUc7QUFDdEQsVUFBSSxLQUFLLElBQUksT0FBTyxHQUFHLElBQUksR0FBRyxLQUFLLElBQUksS0FBSyxHQUFHLElBQUksR0FBRztBQUN0RCxVQUFJLFVBQVU7QUFDWixhQUFLLENBQUM7QUFDTixhQUFLLENBQUM7QUFBQSxNQUNSO0FBQ0EsYUFBTyxFQUFFLEdBQUcsR0FBRyxJQUFJLEdBQUc7QUFBQSxJQUN4QjtBQUFBLElBRU8sWUFBa0I7QUFDdkIsV0FBSyxLQUFLO0FBQ1YsV0FBSyxjQUFjO0FBQ25CLFdBQUssSUFBSSxZQUFZO0FBQ3JCLFdBQUssV0FBVztBQUNoQixXQUFLLFdBQVc7QUFDaEIsV0FBSyxJQUFJLFVBQVUsaUVBQWlFLE1BQU07QUFDMUYsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBLElBRU8sY0FBb0I7QUFFekIsaUJBQVcsS0FBSyxLQUFLLFNBQVM7QUFDNUIsVUFBRSxRQUFRLFFBQVE7QUFDbEIsVUFBRSxPQUFPLFFBQVE7QUFBQSxNQUNuQjtBQUNBLFdBQUssVUFBVTtBQUFBLElBQ2pCO0FBQUEsSUFFTyxrQkFBd0I7QUFDN0IsV0FBSyxjQUFjO0FBQ25CLFdBQUssY0FBYztBQUNuQixXQUFLLElBQUksWUFBWTtBQUNyQixXQUFLLElBQUksVUFBVSxxRUFBcUUsTUFBTTtBQUM5RixXQUFLLFFBQVE7QUFBQSxJQUNmO0FBQUEsSUFFUSxtQkFBaUM7QUFDdkMsWUFBTSxNQUFNLEtBQUssSUFBSSxLQUFLLGFBQWEsUUFBUSxTQUFTLENBQUM7QUFDekQsYUFBTyxRQUFRLEdBQUc7QUFBQSxJQUNwQjtBQUFBLElBRUEsT0FBTyxPQUFlLE9BQXFCO0FBQ3pDLFlBQU0sS0FBSyxLQUFLLElBQUksUUFBUSxLQUFNLEdBQUc7QUFDckMsV0FBSyxlQUFlLEVBQUU7QUFBQSxJQUN4QjtBQUFBLElBRU8sZUFBZSxPQUFxQjtBQUN6QyxXQUFLLFdBQVc7QUFFaEIsVUFBSSxLQUFLLGdCQUFnQixhQUFhLEtBQUssUUFBUTtBQUNqRCxhQUFLLGtCQUFrQjtBQUN2QjtBQUFBLE1BQ0Y7QUFHQSxZQUFNLFlBQVksS0FBSyxJQUFJLFlBQVksSUFBSSxPQUFPO0FBQ2xELFlBQU0sUUFBUSxRQUFRO0FBQ3RCLFlBQU0sU0FBUyxLQUFLLGlCQUFpQjtBQUdyQyxVQUFJLGFBQXFCO0FBQ3pCLFVBQUksWUFBWTtBQUNoQixpQkFBVyxLQUFLLFVBQVU7QUFDeEIsY0FBTSxlQUFlLEtBQUssY0FBYyxPQUFPO0FBQy9DLGFBQUssU0FBUyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxTQUFTLENBQUMsSUFBSSxPQUFPLFlBQVksQ0FBQyxJQUFJLGVBQWUsS0FBSztBQUM5RixZQUFJLEtBQUssU0FBUyxDQUFDLElBQUksV0FBVztBQUNoQyxzQkFBWSxLQUFLLFNBQVMsQ0FBQztBQUMzQix1QkFBYTtBQUFBLFFBQ2Y7QUFBQSxNQUNGO0FBR0EsVUFBSSxLQUFLLHFCQUFxQixFQUFHLE1BQUssc0JBQXNCO0FBQzVELFVBQUksWUFBWSxLQUFLLGFBQWEsTUFBTSxLQUFLLHNCQUFzQixHQUFHO0FBQ3BFLGFBQUsscUJBQXFCO0FBQzFCLGNBQU0sS0FBSyxlQUFlLEdBQUc7QUFDN0IsYUFBSyxJQUFJLFVBQVUsaUJBQWlCLFVBQVUsVUFBVSxFQUFFLElBQUksdUJBQXVCLEtBQUssS0FBSyxTQUFTLENBQUMsT0FBTyxNQUFNO0FBQUEsTUFDeEg7QUFHQSxVQUFJLGFBQWEsR0FBRztBQUNsQixhQUFLLFdBQVcsT0FBTyxHQUFHLFVBQVUsVUFBVSxFQUFFLElBQUksMkJBQTJCLE9BQU8sSUFBSSxHQUFHO0FBQzdGO0FBQUEsTUFDRjtBQUdBLGVBQVMsSUFBSSxLQUFLLE9BQU8sU0FBUyxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQ2hELGNBQU0sTUFBTSxLQUFLLE9BQU8sQ0FBQztBQUN6QixZQUFJLElBQUksVUFBVztBQUNuQixZQUFJLFlBQVk7QUFDaEIsWUFBSSxJQUFJLFlBQVksR0FBRztBQUNyQixlQUFLLFNBQVMsSUFBSSxFQUFFLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxTQUFTLElBQUksRUFBRSxJQUFJLEVBQUU7QUFDOUQsZUFBSyxTQUFTO0FBQ2QsY0FBSSxLQUFLLG9CQUFvQixJQUFJLElBQUk7QUFDbkMsaUJBQUssa0JBQWtCO0FBQ3ZCLGlCQUFLLDBCQUEwQixDQUFDO0FBQ2hDLGlCQUFLLElBQUksaUJBQWlCO0FBQUEsVUFDNUI7QUFDQSxlQUFLLE9BQU8sT0FBTyxHQUFHLENBQUM7QUFDdkIsZ0JBQU0sS0FBSyxlQUFlLEdBQUc7QUFDN0IsZUFBSyxJQUFJLFVBQVUsbUJBQW1CLFVBQVUsSUFBSSxFQUFFLEVBQUUsU0FBUyxpQkFBaUIsTUFBTTtBQUFBLFFBQzFGO0FBQUEsTUFDRjtBQUdBLFdBQUssbUJBQW1CO0FBQ3hCLFlBQU0sZUFBZSxLQUFLLE9BQU8sT0FBTyxDQUFDLE1BQU0sQ0FBQyxFQUFFLFNBQVMsRUFBRTtBQUM3RCxVQUFJLEtBQUssbUJBQW1CLEtBQUssZUFBZSxHQUFHO0FBQ2pELGFBQUssV0FBVztBQUNoQixhQUFLLGtCQUFrQixPQUFPO0FBQUEsTUFDaEM7QUFHQSxVQUFJLGlCQUFpQjtBQUNyQixpQkFBVyxDQUFDLFFBQVEsR0FBRyxLQUFLLE1BQU0sS0FBSyxLQUFLLGlCQUFpQixRQUFRLENBQUMsR0FBRztBQUN2RSxjQUFNLE9BQU8sTUFBTTtBQUNuQixZQUFJLFFBQVEsR0FBRztBQUNiLGVBQUssaUJBQWlCLE9BQU8sTUFBTTtBQUNuQywyQkFBaUI7QUFDakIsZUFBSyxJQUFJLFVBQVUsR0FBRyxZQUFZLE1BQU0sRUFBRSxLQUFLLDhCQUE4QixNQUFNO0FBQUEsUUFDckYsT0FBTztBQUNMLGVBQUssaUJBQWlCLElBQUksUUFBUSxJQUFJO0FBQUEsUUFDeEM7QUFBQSxNQUNGO0FBQ0EsaUJBQVcsQ0FBQyxRQUFRLEdBQUcsS0FBSyxNQUFNLEtBQUssS0FBSyxZQUFZLFFBQVEsQ0FBQyxHQUFHO0FBQ2xFLGNBQU0sT0FBTyxNQUFNO0FBQ25CLFlBQUksUUFBUSxHQUFHO0FBQ2IsZUFBSyxZQUFZLE9BQU8sTUFBTTtBQUM5QiwyQkFBaUI7QUFBQSxRQUNuQixPQUFPO0FBQ0wsZUFBSyxZQUFZLElBQUksUUFBUSxJQUFJO0FBQUEsUUFDbkM7QUFBQSxNQUNGO0FBRUEsV0FBSyxtQkFBbUI7QUFDeEIsVUFBSSxLQUFLLG1CQUFtQixHQUFHO0FBQzdCLGFBQUssa0JBQWtCLEtBQUssS0FBSyxPQUFPLElBQUk7QUFDNUMsYUFBSyxtQkFBbUIsTUFBTTtBQUM5Qix5QkFBaUI7QUFBQSxNQUNuQjtBQUVBLFVBQUksa0JBQWtCLEtBQUssb0JBQW9CLE1BQU07QUFDbkQsY0FBTSxNQUFNLEtBQUssT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sS0FBSyxlQUFlO0FBQ2pFLFlBQUksS0FBSztBQUNQLGVBQUssSUFBSSxrQkFBa0IsS0FBSyxrQkFBa0IsSUFBSSxNQUFNLElBQUksRUFBRSxDQUFDO0FBQUEsUUFDckU7QUFBQSxNQUNGO0FBR0EsZUFBUyxJQUFJLEtBQUssUUFBUSxTQUFTLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFDakQsY0FBTSxTQUFTLEtBQUssUUFBUSxDQUFDO0FBQzdCLGNBQU0sU0FBUyxPQUFPLGFBQWEsT0FBTyxZQUFZO0FBQ3RELGNBQU0sT0FBTyxZQUFZLE1BQU07QUFDL0IsY0FBTSxXQUFXLE9BQU8sV0FBVyxPQUFPLFlBQVk7QUFFdEQsY0FBTSxhQUFhLEtBQUssWUFBWSxJQUFJLE1BQU0sSUFBSSxPQUFPO0FBQ3pELGNBQU0sY0FBYyxLQUFLLGlCQUFpQixPQUFPLGFBQWE7QUFDOUQsZUFBTyxtQkFBbUIsUUFBUSxLQUFLLElBQUksS0FBSyxXQUFXO0FBRTNELFlBQUksT0FBTyxtQkFBbUIsR0FBRztBQUMvQixpQkFBTztBQUNQLGlCQUFPLGtCQUFrQjtBQUN6QixjQUFJLE9BQU8sZ0JBQWdCLE9BQU8sYUFBYSxRQUFRO0FBQ3JELGlCQUFLLGlCQUFpQixNQUFNO0FBQzVCLGlCQUFLLFFBQVEsT0FBTyxHQUFHLENBQUM7QUFDeEI7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUdBLGNBQU0sWUFBWSxPQUFPLGFBQWEsT0FBTyxZQUFZO0FBQ3pELGNBQU0sVUFBVSxPQUFPLFdBQVcsT0FBTyxZQUFZO0FBQ3JELGNBQU0sU0FBUyxLQUFLLGdCQUFnQixXQUFXLFNBQVMsT0FBTyxlQUFlO0FBQzlFLFlBQUksT0FBTyxRQUFRO0FBQ2pCLGlCQUFPLE9BQU8sWUFBWSxPQUFPLEdBQUcsT0FBTyxDQUFDO0FBQzVDLGlCQUFPLE9BQU8sU0FBUyxPQUFPLEtBQUssSUFBSTtBQUN2QyxjQUFJLEtBQUssZ0JBQWdCO0FBQ3ZCLGtCQUFNLFVBQVcsS0FBSyxNQUFNLE9BQU8sSUFBSSxPQUFPLEVBQUUsSUFBSSxLQUFLLElBQUksS0FBSyxXQUFXO0FBQzdFLGtCQUFNLFlBQVk7QUFDbEIsa0JBQU0sT0FBTyxlQUFBQSxRQUFPLEtBQUs7QUFBQSxjQUN0QixVQUFVLEtBQUssbUJBQW9CLEtBQUssdUJBQXVCO0FBQUEsY0FDaEU7QUFBQSxjQUNBO0FBQUEsWUFDRjtBQUNBLG1CQUFPLE9BQU8sTUFBTSxZQUFZO0FBQUEsVUFDbEM7QUFBQSxRQUNGO0FBQ0EsWUFBSSxPQUFPLE9BQU87QUFDaEIsaUJBQU8sTUFBTSxZQUFZLE9BQU8sR0FBRyxPQUFPLElBQUksRUFBRTtBQUFBLFFBQ2xEO0FBQUEsTUFDRjtBQUVBLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssUUFBUTtBQUFBLElBQ2Y7QUFBQSxJQUVRLG1CQUFtQixRQUE0QjtBQUVyRCxVQUFJLE9BQU8scUJBQXFCLEtBQUssS0FBSyxPQUFPLElBQUksT0FBTyxvQkFBb0I7QUFDOUUsY0FBTSxVQUFVLENBQUMsZUFBZSxhQUFhLEVBQUUsT0FBTyxDQUFDLE9BQU8sQ0FBQyxLQUFLLGlCQUFpQixJQUFJLEVBQUUsQ0FBQztBQUM1RixZQUFJLFFBQVEsU0FBUyxLQUFLLEtBQUssaUJBQWlCLE9BQU8sR0FBRztBQUN4RCxnQkFBTSxTQUFTLFFBQVEsS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLFFBQVEsTUFBTSxDQUFDO0FBQ2pFLGVBQUssaUJBQWlCLElBQUksUUFBUSxFQUFFO0FBQ3BDLGdCQUFNLEtBQUssbUJBQW1CLElBQUk7QUFDbEMsZUFBSyxJQUFJO0FBQUEsWUFDUCxXQUFXLFlBQVksTUFBTSxFQUFFLEtBQUs7QUFBQSxZQUNwQztBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUdBLFVBQUksT0FBTyxrQkFBa0IsS0FBSyxLQUFLLE9BQU8sSUFBSSxPQUFPLGlCQUFpQjtBQUN4RSxjQUFNLGdCQUFnQixDQUFDLGVBQWUsYUFBYSxhQUFhLGFBQWEsRUFBRTtBQUFBLFVBQzdFLENBQUMsT0FBTyxDQUFDLEtBQUssWUFBWSxJQUFJLEVBQUUsS0FBSyxDQUFDLEtBQUssaUJBQWlCLElBQUksRUFBRTtBQUFBLFFBQ3BFO0FBQ0EsWUFBSSxjQUFjLFNBQVMsS0FBSyxLQUFLLFlBQVksT0FBTyxHQUFHO0FBQ3pELGdCQUFNLFNBQVMsY0FBYyxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksY0FBYyxNQUFNLENBQUM7QUFDN0UsZUFBSyxZQUFZLElBQUksUUFBUSxFQUFFO0FBQy9CLGdCQUFNLEtBQUssT0FBTyxJQUFJO0FBQ3RCLGVBQUssSUFBSSxVQUFVLDhCQUE4QixZQUFZLE1BQU0sRUFBRSxLQUFLLEtBQUssTUFBTTtBQUFBLFFBQ3ZGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGFBQW1CO0FBQ3pCLFlBQU0sU0FBUyxLQUFLLGlCQUFpQjtBQUVyQyxZQUFNLGNBQWMsSUFBSSxJQUFJLEtBQUssT0FBTyxPQUFPLENBQUMsTUFBTSxDQUFDLEVBQUUsU0FBUyxFQUFFLElBQUksQ0FBQyxNQUFNLEVBQUUsRUFBRSxDQUFDO0FBQ3BGLFlBQU0saUJBQWlCLFNBQVMsT0FBTyxDQUFDLE1BQU0sQ0FBQyxZQUFZLElBQUksQ0FBQyxDQUFDO0FBQ2pFLFlBQU0sT0FBTyxlQUFlLFNBQVMsSUFBSSxpQkFBaUI7QUFDMUQsWUFBTSxjQUFjLENBQUMsR0FBRyxJQUFJLEVBQUUsS0FBSyxDQUFDLEdBQUcsTUFBTSxLQUFLLFNBQVMsQ0FBQyxJQUFJLEtBQUssU0FBUyxDQUFDLENBQUM7QUFDaEYsWUFBTSxLQUFhLFlBQVksQ0FBQztBQUNoQyxZQUFNLGlCQUFpQixTQUFTLE9BQU8sQ0FBQyxNQUFNLE1BQU0sRUFBRTtBQUN0RCxZQUFNLE9BQU8sZUFBZSxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksZUFBZSxNQUFNLENBQUM7QUFDN0UsWUFBTSxXQUFXLFVBQVUsSUFBSSxFQUFFO0FBR2pDLFVBQUk7QUFDSixVQUFJLE9BQU8sV0FBVyxHQUFHO0FBQ3ZCLGNBQU0sSUFBSSxJQUFJLEtBQUssTUFBTSxLQUFLLE9BQU8sSUFBSSxDQUFDO0FBQzFDLGNBQU0sSUFBSSxJQUFJLEtBQUssTUFBTSxLQUFLLE9BQU8sSUFBSSxDQUFDO0FBQzFDLGNBQU0sSUFBSSxJQUFJLEtBQUssTUFBTSxLQUFLLE9BQU8sSUFBSSxDQUFDO0FBQzFDLG9CQUFZLElBQUksTUFBTSxJQUFJLEtBQUs7QUFBQSxNQUNqQyxXQUFXLE9BQU8sVUFBVSxHQUFHO0FBQzdCLGNBQU0sSUFBSSxJQUFJLEtBQUssTUFBTSxLQUFLLE9BQU8sSUFBSSxDQUFDO0FBQzFDLGNBQU0sSUFBSSxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksQ0FBQztBQUN0QyxjQUFNLElBQUksS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLENBQUM7QUFDdEMsb0JBQVksSUFBSSxNQUFNLElBQUksS0FBSztBQUFBLE1BQ2pDLE9BQU87QUFFTCxjQUFNLElBQUksSUFBSSxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksQ0FBQztBQUMxQyxjQUFNLFVBQVUsS0FBSyxPQUFPLElBQUk7QUFDaEMsY0FBTSxJQUFJLFVBQVUsSUFBSSxJQUFJLEtBQUssTUFBTSxLQUFLLE9BQU8sSUFBSSxDQUFDO0FBQ3hELGNBQU0sSUFBSSxVQUFVLElBQUksS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLENBQUMsSUFBSSxLQUFLLE9BQU8sSUFBSSxPQUFPLElBQUksSUFBSSxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksQ0FBQztBQUNuSCxvQkFBWSxJQUFJLE1BQU0sSUFBSSxLQUFLO0FBQUEsTUFDakM7QUFFQSxZQUFNLFFBQW9CO0FBQUEsUUFDeEIsSUFBSSxLQUFLO0FBQUEsUUFDVDtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0EsVUFBVSxPQUFPO0FBQUEsUUFDakIsU0FBUyxPQUFPO0FBQUEsUUFDaEIsUUFBUSxLQUFLLFNBQVMsRUFBRSxLQUFLLE1BQU0sT0FBTztBQUFBLFFBQzFDLFdBQVc7QUFBQSxNQUNiO0FBRUEsV0FBSyxPQUFPLEtBQUssS0FBSztBQUFBLElBQ3hCO0FBQUEsSUFFTyxrQkFBa0IsTUFBYyxJQUEyQjtBQUNoRSxZQUFNLE1BQU0sR0FBRyxJQUFJLEtBQUssRUFBRTtBQUMxQixZQUFNLGFBQWEsZ0JBQWdCLEdBQUcsS0FBSyxDQUFDO0FBQzVDLFlBQU0sVUFBeUIsQ0FBQztBQUVoQyxlQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsUUFBUSxLQUFLO0FBQzFDLGNBQU0sSUFBSSxXQUFXLENBQUM7QUFDdEIsY0FBTSxXQUFXLEVBQUUsUUFBUSxLQUFLLENBQUMsT0FBTyxZQUFZLEVBQUUsRUFBRSxRQUFRO0FBQ2hFLFlBQUksVUFBVTtBQUNaLGdCQUFNLGFBQWEsRUFBRSxRQUFRLEtBQUssQ0FBQyxPQUFPLFlBQVksRUFBRSxFQUFFLFFBQVE7QUFDbEUsY0FBSSxDQUFDLEtBQUssa0JBQWtCLElBQUksVUFBVSxFQUFHO0FBQUEsUUFDL0M7QUFFQSxjQUFNLFVBQVUsRUFBRSxRQUFRLEtBQUssQ0FBQyxPQUFPLEtBQUssaUJBQWlCLElBQUksRUFBRSxDQUFDO0FBQ3BFLGNBQU0sU0FBUyxFQUFFLFFBQVEsS0FBSyxDQUFDLE9BQU8sS0FBSyxZQUFZLElBQUksRUFBRSxDQUFDO0FBRTlELFlBQUksY0FBYztBQUNsQixZQUFJLG1CQUFtQjtBQUN2QixtQkFBVyxNQUFNLEVBQUUsU0FBUztBQUMxQixnQkFBTSxJQUFJLFlBQVksRUFBRTtBQUN4Qix5QkFBZSxFQUFFO0FBQ2pCLDhCQUFvQixLQUFLLFlBQVksSUFBSSxFQUFFLElBQUksRUFBRSxnQkFBZ0IsT0FBTyxFQUFFO0FBQUEsUUFDNUU7QUFFQSxZQUFJLFlBQVk7QUFDaEIsWUFBSSxjQUEwQztBQUM5QyxZQUFJLFNBQVM7QUFDWCxzQkFBWTtBQUNaLHdCQUFjO0FBQUEsUUFDaEIsV0FBVyxVQUFVO0FBQ25CLHNCQUFZLFNBQVMsc0JBQW1CO0FBQ3hDLHdCQUFjLFNBQVMsWUFBWTtBQUFBLFFBQ3JDLFdBQVcsUUFBUTtBQUNqQixzQkFBWTtBQUNaLHdCQUFjO0FBQUEsUUFDaEIsV0FBVyxFQUFFLFFBQVEsU0FBUyxLQUFLLENBQUMsRUFBRSxRQUFRLE1BQU0sQ0FBQyxPQUFPLFlBQVksRUFBRSxFQUFFLFFBQVEsR0FBRztBQUNyRixzQkFBWTtBQUNaLHdCQUFjO0FBQUEsUUFDaEI7QUFFQSxnQkFBUSxLQUFLO0FBQUEsVUFDWCxJQUFJLEdBQUcsR0FBRyxJQUFJLENBQUM7QUFBQSxVQUNmLE9BQU8sRUFBRTtBQUFBLFVBQ1QsT0FBTyxFQUFFO0FBQUEsVUFDVCxTQUFTLEVBQUU7QUFBQSxVQUNYO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUVBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxpQkFBaUIsU0FBdUI7QUFDN0MsWUFBTSxRQUFRLEtBQUssT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sV0FBVyxDQUFDLEVBQUUsU0FBUztBQUN0RSxVQUFJLENBQUMsTUFBTztBQUNaLFdBQUssa0JBQWtCLE1BQU07QUFDN0IsWUFBTSxTQUFTLEtBQUssa0JBQWtCLE1BQU0sTUFBTSxNQUFNLEVBQUU7QUFDMUQsV0FBSyxJQUFJLGdCQUFnQixPQUFPLE1BQU07QUFBQSxJQUN4QztBQUFBLElBRVEsZUFBZSxTQUF1QjtBQUM1QyxVQUFJLEtBQUssb0JBQW9CLEtBQU07QUFDbkMsWUFBTSxNQUFNLEtBQUssT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sS0FBSyxlQUFlO0FBQ2pFLFVBQUksQ0FBQyxJQUFLO0FBQ1YsWUFBTSxTQUFTLEtBQUssa0JBQWtCLElBQUksTUFBTSxJQUFJLEVBQUU7QUFDdEQsWUFBTSxTQUFTLE9BQU8sS0FBSyxDQUFDLE1BQU0sRUFBRSxPQUFPLE9BQU87QUFDbEQsV0FBSywwQkFBMEIsU0FBUyxPQUFPLFVBQVUsQ0FBQztBQUFBLElBQzVEO0FBQUEsSUFFUSxlQUFlLFlBQW9CLFNBQXVCO0FBQ2hFLFVBQUksS0FBSyxvQkFBb0IsS0FBTTtBQUNuQyxZQUFNLFFBQVEsS0FBSyxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxLQUFLLG1CQUFtQixDQUFDLEVBQUUsU0FBUztBQUNuRixVQUFJLENBQUMsTUFBTztBQUVaLFlBQU0sU0FBUyxLQUFLLGtCQUFrQixNQUFNLE1BQU0sTUFBTSxFQUFFO0FBQzFELFlBQU0sU0FBUyxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxPQUFPO0FBQ2xELFVBQUksQ0FBQyxVQUFVLE9BQU8sUUFBUztBQUUvQixZQUFNLFlBQVk7QUFDbEIsV0FBSztBQUNMLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssMEJBQTBCLENBQUM7QUFFaEMsWUFBTSxRQUFRLGVBQWUsTUFBTTtBQUNuQyxZQUFNLGFBQWEsUUFBUSxPQUFPO0FBRWxDLFlBQU0sV0FBVyxLQUFLLFdBQVcsTUFBTSxJQUFJO0FBQzNDLFVBQUk7QUFDSixVQUFJLEtBQUssZ0JBQWdCO0FBQ3ZCLGlCQUFTLEtBQUssSUFDWCxPQUFPLFNBQVMsR0FBRyxTQUFTLEdBQUcsbUJBQW1CLEVBQ2xELFVBQVUsS0FBSyxjQUFjLENBQUMsR0FBRyxLQUFLLGNBQWMsQ0FBQyxDQUFDLEVBQ3RELFNBQVMsRUFBRSxFQUNYLEtBQUssYUFBYTtBQUFBLE1BQ3ZCLE9BQU87QUFDTCxpQkFBUyxLQUFLLElBQ1gsT0FBTyxTQUFTLEdBQUcsU0FBUyxHQUFHLGNBQWMsRUFDN0MsVUFBVSxLQUFLLEdBQUcsRUFDbEIsU0FBUyxFQUFFO0FBQUEsTUFDaEI7QUFHQSxZQUFNLFFBQVEsS0FBSyxJQUFJLFVBQVUsU0FBUyxHQUFHLFNBQVMsSUFBSSxFQUFFLEVBQUUsU0FBUyxFQUFFO0FBQ3pFLFlBQU0sT0FBTyxLQUFLLElBQUksU0FBUztBQUMvQixXQUFLLFVBQVUsUUFBUSxVQUFXLFNBQVUsSUFBSTtBQUNoRCxXQUFLLFVBQVUsS0FBSyxRQUFRLFVBQVcsVUFBVSxDQUFDO0FBQ2xELFdBQUssZ0JBQWdCLEtBQUssS0FBSyxJQUFJLElBQUksQ0FBQztBQUN4QyxXQUFLLGtCQUFrQixLQUFLLEtBQUssSUFBSSxJQUFJLENBQUM7QUFFMUMsWUFBTSxPQUFPLEtBQUssSUFDZixNQUFNLEtBQUssSUFBSSxhQUFhLGNBQWMsTUFBTSxRQUFRLEVBQUUsS0FBSyxFQUMvRCxTQUFTLElBQUk7QUFDaEIsWUFBTSxTQUFTLEtBQUssSUFDakIsS0FBSyxHQUFHLElBQUksT0FBTyxVQUFVLEdBQUc7QUFBQSxRQUMvQixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixPQUFPO0FBQUEsTUFDVCxDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUc7QUFDckIsWUFBTSxJQUFJLENBQUMsTUFBTSxNQUFNLE1BQU0sQ0FBQztBQUU5QixZQUFNLFNBQXVCO0FBQUEsUUFDM0IsSUFBSSxLQUFLO0FBQUEsUUFDVCxTQUFTLE1BQU07QUFBQSxRQUNmLE1BQU0sTUFBTTtBQUFBLFFBQ1osSUFBSSxNQUFNO0FBQUEsUUFDVixVQUFVLE1BQU07QUFBQSxRQUNoQixXQUFXLE1BQU07QUFBQSxRQUNqQjtBQUFBLFFBQ0EsWUFBWSxPQUFPO0FBQUEsUUFDbkIsY0FBYyxPQUFPO0FBQUEsUUFDckIsY0FBYztBQUFBLFFBQ2QsaUJBQWlCO0FBQUEsUUFDakI7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0Y7QUFFQSxXQUFLLFFBQVEsS0FBSyxNQUFNO0FBQ3hCLFlBQU0sS0FBSyxTQUFTLElBQUk7QUFDeEIsVUFBSSxVQUFVLFFBQVMsV0FBVSxRQUFRLEVBQUU7QUFDM0MsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBLElBRVEsaUJBQWlCLFFBQTRCO0FBQ25ELFlBQU0sVUFBVSxLQUFLLFdBQVcsT0FBTyxFQUFFO0FBQ3pDLGFBQU8sUUFBUSxRQUFRO0FBQ3ZCLGFBQU8sT0FBTyxRQUFRO0FBR3RCLFlBQU0sTUFBTSxLQUFLLE9BQU8sVUFBVSxDQUFDLE1BQU0sRUFBRSxPQUFPLE9BQU8sT0FBTztBQUNoRSxVQUFJLFFBQVEsR0FBSSxNQUFLLE9BQU8sT0FBTyxLQUFLLENBQUM7QUFFekMsWUFBTSxRQUFRLE9BQU8sZUFBZSxPQUFPO0FBQzNDLFlBQU0sT0FBTyxPQUFPLGFBQWEsT0FBTztBQUV4QyxVQUFJLE9BQU87QUFDVCxhQUFLO0FBQ0wsYUFBSztBQUNMLGFBQUs7QUFDTCxhQUFLO0FBQ0wsYUFBSyxhQUFhLEtBQUssSUFBSSxLQUFLLFlBQVksS0FBSyxNQUFNO0FBRXZELGNBQU0sZUFBZSxLQUFLLEtBQUssSUFBSSxJQUFJLEtBQUssU0FBUyxDQUFDO0FBQ3RELGFBQUssU0FBUyxPQUFPLEVBQUUsSUFBSSxLQUFLLElBQUksS0FBSyxLQUFLLFNBQVMsT0FBTyxFQUFFLElBQUksWUFBWTtBQUVoRixhQUFLLFNBQVMsT0FBTyxJQUFJLElBQUksS0FBSyxJQUFJLEtBQUssS0FBSyxTQUFTLE9BQU8sSUFBSSxJQUFJLENBQUM7QUFFekUsY0FBTSxNQUFNLE1BQU0sS0FBSyxTQUFTLEtBQUssS0FBSyxjQUFjO0FBQ3hELGFBQUssU0FBUztBQUNkLGFBQUssZUFBZTtBQUVwQixjQUFNLEtBQUssY0FBYyxHQUFHO0FBQzVCLGFBQUssa0JBQWtCLFFBQVEsR0FBRyxRQUFRLElBQUksSUFBSSxJQUFJLEdBQUcsc0JBQW1CLFNBQVM7QUFDckYsYUFBSyxJQUFJO0FBQUEsVUFDUCxnQkFBZ0IsT0FBTyxTQUFTLGtCQUFrQixVQUFVLE9BQU8sRUFBRSxFQUFFLFNBQVMsTUFBTSxZQUFZO0FBQUEsVUFDbEc7QUFBQSxRQUNGO0FBR0EsWUFBSSxLQUFLLFVBQVUsS0FBSyxDQUFDLEtBQUssa0JBQWtCLElBQUksY0FBYyxHQUFHO0FBQ25FLGVBQUssa0JBQWtCLElBQUksY0FBYztBQUN6QyxnQkFBTSxLQUFLLFVBQVUsSUFBSTtBQUN6QixlQUFLLElBQUksVUFBVSx1RUFBa0UsTUFBTTtBQUFBLFFBQzdGLFdBQVcsS0FBSyxVQUFVLEtBQUssQ0FBQyxLQUFLLGtCQUFrQixJQUFJLGVBQWUsR0FBRztBQUMzRSxlQUFLLGtCQUFrQixJQUFJLGVBQWU7QUFDMUMsZ0JBQU0sS0FBSyxVQUFVLElBQUk7QUFDekIsZUFBSyxJQUFJLFVBQVUsc0VBQWlFLE1BQU07QUFBQSxRQUM1RjtBQUdBLGNBQU0sU0FBUyxLQUFLLGlCQUFpQjtBQUNyQyxZQUFJLEtBQUssb0JBQW9CLE9BQU8sa0JBQWtCO0FBQ3BELGNBQUksQ0FBQyxLQUFLLGVBQWUsS0FBSyxlQUFlLFFBQVEsU0FBUyxHQUFHO0FBQy9ELGlCQUFLO0FBQUEsY0FDSDtBQUFBLGNBQ0EsNkRBQTBELEtBQUssZUFBZSxDQUFDO0FBQUEsWUFDakY7QUFDQTtBQUFBLFVBQ0Y7QUFDQSxlQUFLO0FBQ0wsZUFBSyxtQkFBbUI7QUFDeEIsZ0JBQU0sYUFBYSxLQUFLLGlCQUFpQjtBQUN6QyxnQkFBTSxLQUFLLFVBQVUsSUFBSTtBQUN6QixlQUFLLElBQUk7QUFBQSxZQUNQLFVBQVUsV0FBVyxNQUFNLEtBQUssV0FBVyxJQUFJLFdBQU0sV0FBVyxVQUFVO0FBQUEsWUFDMUUsV0FBVyxXQUFXLFNBQVM7QUFBQSxVQUNqQztBQUFBLFFBQ0Y7QUFBQSxNQUNGLE9BQU87QUFFTCxhQUFLLFNBQVM7QUFDZCxhQUFLO0FBQ0wsY0FBTSxTQUFTLEtBQUssSUFBSSxJQUFJO0FBQzVCLFlBQUksT0FBTyxHQUFHO0FBRVosZ0JBQU0sVUFBVSxVQUFVLEtBQUssS0FBSztBQUNwQyxlQUFLLFNBQVMsT0FBTyxFQUFFLElBQUksS0FBSyxJQUFJLEtBQUssS0FBSyxTQUFTLE9BQU8sRUFBRSxJQUFJLE9BQU87QUFDM0UsZUFBSyxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssUUFBUSxFQUFFO0FBQ3hDLGVBQUssa0JBQWtCLFFBQVEsR0FBRyxRQUFRLElBQUksSUFBSSxZQUFZLE1BQU0sS0FBSyxTQUFTO0FBQ2xGLGVBQUssSUFBSTtBQUFBLFlBQ1AsdUJBQXVCLE9BQU8sVUFBVSxlQUFlLE9BQU8sU0FBUyxLQUFLLE1BQU07QUFBQSxZQUNsRjtBQUFBLFVBQ0Y7QUFBQSxRQUNGLE9BQU87QUFFTCxnQkFBTSxRQUFRLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxTQUFTLENBQUMsQ0FBQyxDQUFDO0FBQzlELGVBQUssU0FBUyxPQUFPLEVBQUUsSUFBSSxLQUFLLElBQUksS0FBSyxLQUFLLFNBQVMsT0FBTyxFQUFFLElBQUksRUFBRTtBQUN0RSxlQUFLLFNBQVMsT0FBTyxJQUFJLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxTQUFTLE9BQU8sSUFBSSxJQUFJLEtBQUs7QUFDM0UsZUFBSyxrQkFBa0IsUUFBUSxHQUFHLFFBQVEsSUFBSSxJQUFJLFdBQVcsTUFBTSxLQUFLLFNBQVM7QUFDakYsZUFBSyxJQUFJO0FBQUEsWUFDUCx1QkFBdUIsT0FBTyxVQUFVLE9BQU8sT0FBTyxTQUFTLGFBQWEsS0FBSyxRQUFRLFVBQVUsT0FBTyxJQUFJLEVBQUUsU0FBUztBQUFBLFlBQ3pIO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFDQSxjQUFNLEtBQUssZUFBZSxJQUFJO0FBQUEsTUFDaEM7QUFFQSxXQUFLLFFBQVE7QUFBQSxJQUNmO0FBQUEsSUFFUSxrQkFBa0IsR0FBVyxHQUFXLE1BQWMsT0FBcUI7QUFDakYsWUFBTSxRQUFRLEtBQUssSUFDaEIsS0FBSyxHQUFHLEdBQUcsTUFBTTtBQUFBLFFBQ2hCLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWO0FBQUEsUUFDQSxRQUFRO0FBQUEsUUFDUixpQkFBaUI7QUFBQSxNQUNuQixDQUFDLEVBQ0EsVUFBVSxLQUFLLEdBQUcsRUFDbEIsU0FBUyxFQUFFO0FBRWQsV0FBSyxPQUFPLElBQUk7QUFBQSxRQUNkLFNBQVM7QUFBQSxRQUNULEdBQUcsSUFBSTtBQUFBLFFBQ1AsT0FBTztBQUFBLFFBQ1AsVUFBVTtBQUFBLFFBQ1YsTUFBTTtBQUFBLFFBQ04sWUFBWSxNQUFNLE1BQU0sUUFBUTtBQUFBLE1BQ2xDLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxpQkFBdUI7QUFDN0IsVUFBSSxLQUFLLFFBQVEsS0FBSyxXQUFXO0FBQy9CLGFBQUssWUFBWSxLQUFLO0FBQ3RCLGFBQUssVUFBVSwyQkFBMkIsS0FBSyxTQUFTO0FBQUEsTUFDMUQ7QUFBQSxJQUNGO0FBQUEsSUFFUSxXQUFXLFNBQWtCLFFBQXNCO0FBQ3pELFdBQUssY0FBYyxVQUFVLFlBQVk7QUFDekMsV0FBSyxlQUFlO0FBQ3BCLFdBQUssSUFBSSxjQUFjLFNBQVMsS0FBSyxZQUFZLEdBQUcsTUFBTTtBQUMxRCxVQUFJLFNBQVM7QUFDWCxjQUFNLEtBQUssVUFBVSxHQUFHO0FBQUEsTUFDMUIsT0FBTztBQUNMLGNBQU0sS0FBSyxlQUFlLEdBQUc7QUFBQSxNQUMvQjtBQUFBLElBQ0Y7QUFBQSxJQUVRLG9CQUEwQjtBQUNoQyxXQUFLLGFBQWEsTUFBTTtBQUN4QixXQUFLLGVBQWUsTUFBTTtBQUcxQixpQkFBVyxRQUFRLFlBQVk7QUFDN0IsWUFBSSxLQUFLLFlBQVksQ0FBQyxLQUFLLGtCQUFrQixJQUFJLEtBQUssRUFBRSxFQUFHO0FBRTNELGNBQU0sS0FBSyxLQUFLLFdBQVcsS0FBSyxJQUFJO0FBQ3BDLGNBQU0sS0FBSyxLQUFLLG9CQUFvQixLQUFLLEVBQUU7QUFDM0MsY0FBTSxLQUFLLEtBQUssV0FBVyxLQUFLLEVBQUU7QUFDbEMsY0FBTSxnQkFBZ0IsS0FBSyx3QkFBd0IsU0FBUyxLQUFLLEVBQUU7QUFDbkUsY0FBTSxjQUFjLEtBQUssaUJBQWlCLElBQUksS0FBSyxFQUFFO0FBQ3JELGNBQU0sV0FBVyxLQUFLLFlBQVksSUFBSSxLQUFLLEVBQUU7QUFFN0MsY0FBTSxRQUFRLElBQUksZUFBQUEsUUFBTyxPQUFPO0FBQUEsVUFDOUIsSUFBSSxlQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsVUFDbEMsSUFBSSxlQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsVUFDbEMsSUFBSSxlQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsUUFDcEM7QUFHQSxjQUFNLE9BQU8sS0FBSyxZQUFZLENBQUMsY0FBYyxLQUFLLElBQUksS0FBSyxVQUFVLEdBQUcsSUFBSSxNQUFNO0FBQ2xGLGNBQU0sWUFBWSxJQUFJLGVBQUFBLFFBQU8sT0FBTztBQUFBLFVBQ2xDLElBQUksZUFBQUEsUUFBTyxLQUFLLFFBQVEsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLFVBQ2xDLElBQUksZUFBQUEsUUFBTyxLQUFLLFFBQVEsR0FBRyxHQUFHLEdBQUcsSUFBSSxJQUFJO0FBQUEsVUFDekMsSUFBSSxlQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsUUFDcEM7QUFHQSxZQUFJLGFBQWE7QUFDZixlQUFLLGFBQWEsVUFBVSxHQUFHLFNBQVUsSUFBSTtBQUM3QyxvQkFBVSxLQUFLLEtBQUssY0FBYyxFQUFFO0FBRXBDLGdCQUFNLE1BQU0sVUFBVSxTQUFTLEdBQUc7QUFDbEMsZ0JBQU0sTUFBTSxLQUFLLGlCQUFpQixJQUFJLEtBQUssRUFBRSxLQUFLO0FBQ2xELGdCQUFNLFlBQVksSUFBSSxNQUFNO0FBQzVCLGVBQUssZUFBZSxVQUFVLFNBQVUsSUFBSTtBQUM1QyxlQUFLLGVBQWUsV0FBVyxJQUFJLEdBQUcsSUFBSSxHQUFHLEVBQUU7QUFDL0MsZUFBSyxlQUFlLFVBQVUsR0FBRyxVQUFVLENBQUM7QUFDNUMsZUFBSyxlQUFlLGFBQWEsSUFBSSxHQUFHLElBQUksR0FBRyxFQUFFO0FBRWpELGVBQUssZUFBZSxVQUFVLEdBQUcsVUFBVSxDQUFDO0FBQzVDLGVBQUssZUFBZSxVQUFVO0FBQzlCLGVBQUssZUFBZTtBQUFBLFlBQ2xCLElBQUk7QUFBQSxZQUNKLElBQUk7QUFBQSxZQUNKO0FBQUEsWUFDQSxDQUFDLEtBQUssS0FBSztBQUFBLFlBQ1gsQ0FBQyxLQUFLLEtBQUssSUFBSSxLQUFLLEtBQUssSUFBSTtBQUFBLFlBQzdCO0FBQUEsVUFDRjtBQUNBLGVBQUssZUFBZSxXQUFXO0FBRS9CLGVBQUssZUFBZSxVQUFVLEdBQUcsVUFBVSxDQUFDO0FBQzVDLGVBQUssZUFBZSxZQUFZLElBQUksSUFBSSxHQUFHLElBQUksSUFBSSxHQUFHLElBQUksSUFBSSxHQUFHLElBQUksSUFBSSxDQUFDO0FBQzFFLGVBQUssZUFBZSxZQUFZLElBQUksSUFBSSxHQUFHLElBQUksSUFBSSxHQUFHLElBQUksSUFBSSxHQUFHLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDNUUsT0FBTztBQUNMLGdCQUFNLGFBQWEsZ0JBQ2YsV0FDQSxLQUFLLFdBQ0gsVUFDQSxLQUFLLFdBQ0gsVUFDQTtBQUNSLGdCQUFNLGFBQWEsZ0JBQ2YsV0FDQSxLQUFLLFdBQ0gsVUFDQSxLQUFLLFdBQ0gsV0FDQTtBQUVSLGVBQUssYUFBYSxVQUFVLGdCQUFnQixLQUFLLEdBQUcsWUFBWSxHQUFHO0FBQ25FLG9CQUFVLEtBQUssS0FBSyxjQUFjLEVBQUU7QUFDcEMsZUFBSyxhQUFhLFVBQVUsZ0JBQWdCLElBQUksR0FBRyxZQUFZLElBQUk7QUFDbkUsb0JBQVUsS0FBSyxLQUFLLGNBQWMsRUFBRTtBQUdwQyxjQUFJLEtBQUssVUFBVTtBQUNqQixpQkFBSyxhQUFhLFVBQVUsR0FBRyxTQUFVLEdBQUc7QUFDNUMscUJBQVMsSUFBSSxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQzNCLG9CQUFNLEtBQUssVUFBVSxTQUFTLElBQUksQ0FBQztBQUNuQyxtQkFBSyxhQUFhLFlBQVksR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHLEdBQUcsR0FBRyxHQUFHLElBQUksQ0FBQztBQUFBLFlBQzlEO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFHQSxZQUFJLFVBQVU7QUFDWixnQkFBTSxRQUFRLEtBQUssU0FBUyxPQUFPLENBQUMsTUFBTSxFQUFFLFdBQVcsS0FBSyxFQUFFO0FBQzlELHFCQUFXLFFBQVEsT0FBTztBQUN4QixrQkFBTSxLQUFLLE1BQU0sU0FBUyxLQUFLLENBQUM7QUFDaEMsa0JBQU0sU0FBUyxLQUFLLElBQUksS0FBSyxVQUFVLE1BQU0sS0FBSyxLQUFLLElBQUk7QUFDM0Qsa0JBQU0sU0FBUyxLQUFLLElBQUksS0FBSyxVQUFVLE1BQU0sS0FBSyxLQUFLLElBQUk7QUFDM0QsaUJBQUssZUFBZSxVQUFVLFVBQVUsSUFBSTtBQUM1QyxpQkFBSyxlQUFlLFdBQVcsR0FBRyxJQUFJLFFBQVEsR0FBRyxJQUFJLEtBQUssSUFBSSxRQUFRLEtBQUssQ0FBQztBQUFBLFVBQzlFO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFHQSxZQUFNLFFBQVEsSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLEdBQUcsSUFBSTtBQUNqRCxpQkFBVyxLQUFLLFVBQVU7QUFDeEIsY0FBTSxNQUFNLEtBQUssU0FBUyxJQUFJLENBQUM7QUFDL0IsWUFBSSxDQUFDLElBQUs7QUFHVixjQUFNLE1BQU0sZUFBQUEsUUFBTyxLQUFLLE1BQU0sS0FBSyxTQUFTLENBQUMsSUFBSSxLQUFLLEdBQUcsQ0FBQztBQUMxRCxZQUFJLFdBQVcsTUFBTTtBQUNyQixZQUFJLFdBQVcsVUFBVSxRQUFVLElBQUk7QUFDdkMsWUFBSSxXQUFXLGdCQUFnQixLQUFLLElBQUksSUFBSSxHQUFHLENBQUM7QUFDaEQsY0FBTSxXQUFXLE9BQU8sT0FBTyxXQUFXLE9BQU8sTUFBTSxXQUFXO0FBQ2xFLFlBQUksV0FBVyxVQUFVLFVBQVUsQ0FBQztBQUNwQyxZQUFJLFdBQVcsZ0JBQWdCLEtBQUssSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFHbkUsY0FBTSxlQUFlLEtBQUssT0FBTyxLQUFLLENBQUMsTUFBTSxDQUFDLEVBQUUsYUFBYSxFQUFFLE9BQU8sQ0FBQztBQUN2RSxZQUFJLGdCQUFnQixLQUFLLGdCQUFnQixXQUFXO0FBQ2xELGNBQUksV0FBVyxXQUFXLElBQUk7QUFDOUIsY0FBSSxXQUFXLFNBQVMsS0FBSztBQUM3QixjQUFJLGVBQWUsUUFBUSxHQUFHLGFBQWEsU0FBUyxFQUFFO0FBQ3RELGNBQUksYUFBYSxNQUFNO0FBQ3ZCLGdCQUFNLFdBQVcsYUFBYSxVQUFVLGFBQWEsWUFBWTtBQUNqRSxjQUFJLGFBQWEsVUFBVSxXQUFXLFdBQVcsVUFBVSxJQUFJO0FBQy9ELGNBQUksYUFBYSxVQUFVLEdBQUcsVUFBVSxDQUFDO0FBQ3pDLGNBQUksYUFBYSxnQkFBZ0IsS0FBSyxLQUFLLElBQUksSUFBSSxDQUFDO0FBQ3BELGNBQUksYUFBYSxrQkFBa0IsS0FBSyxLQUFLLElBQUksSUFBSSxDQUFDO0FBQUEsUUFDeEQsT0FBTztBQUNMLGNBQUksV0FBVyxXQUFXLEtBQUs7QUFBQSxRQUNqQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxpQkFBeUI7QUFDL0IsVUFBSSxLQUFLLHdCQUF3QixFQUFHLFFBQU87QUFDM0MsYUFBTyxLQUFLLE1BQU8sS0FBSyxxQkFBcUIsS0FBSyxzQkFBdUIsR0FBRztBQUFBLElBQzlFO0FBQUEsSUFFTyxjQUFpQztBQUN0QyxZQUFNLFNBQVMsS0FBSyxpQkFBaUI7QUFDckMsWUFBTSxhQUFhLEtBQUssSUFBSSxLQUFLLFNBQVMsT0FBTyxLQUFLLFNBQVMsVUFBVSxLQUFLLFNBQVMsU0FBUztBQUNoRyxhQUFPO0FBQUEsUUFDTCxRQUFRLEtBQUs7QUFBQSxRQUNiLE9BQU8sS0FBSztBQUFBLFFBQ1osV0FBVyxLQUFLO0FBQUEsUUFDaEIsUUFBUSxPQUFPO0FBQUEsUUFDZixZQUFZLE9BQU87QUFBQSxRQUNuQixVQUFVLE9BQU87QUFBQSxRQUNqQixxQkFBcUIsS0FBSztBQUFBLFFBQzFCLGtCQUFrQixLQUFLO0FBQUEsUUFDdkIsY0FBYyxPQUFPO0FBQUEsUUFDckIsb0JBQW9CLEtBQUs7QUFBQSxRQUN6QixpQkFBaUIsS0FBSztBQUFBLFFBQ3RCLGFBQWEsS0FBSyxlQUFlO0FBQUEsUUFDakMsUUFBUSxLQUFLO0FBQUEsUUFDYixZQUFZLEtBQUs7QUFBQSxRQUNqQixVQUFVO0FBQUEsVUFDUixPQUFPLEtBQUssTUFBTSxLQUFLLFNBQVMsS0FBSztBQUFBLFVBQ3JDLFVBQVUsS0FBSyxNQUFNLEtBQUssU0FBUyxRQUFRO0FBQUEsVUFDM0MsV0FBVyxLQUFLLE1BQU0sS0FBSyxTQUFTLFNBQVM7QUFBQSxRQUMvQztBQUFBLFFBQ0EsbUJBQW1CLEtBQUssT0FBTyxPQUFPLENBQUMsTUFBTSxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBQUEsUUFDM0Qsb0JBQW9CLEtBQUssUUFBUTtBQUFBLFFBQ2pDLG1CQUFtQixNQUFNLEtBQUssS0FBSyxpQkFBaUI7QUFBQSxRQUNwRCxPQUFPLEtBQUssS0FBSyxhQUFhLEVBQUU7QUFBQSxRQUNoQyxRQUFRO0FBQUEsVUFDTixHQUFHLEtBQUssTUFBTSxLQUFLLFdBQVcsVUFBVSxFQUFFLENBQUM7QUFBQSxVQUMzQyxHQUFHLEtBQUssTUFBTSxLQUFLLFdBQVcsVUFBVSxFQUFFLENBQUM7QUFBQSxRQUM3QztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxVQUFnQjtBQUN0QixXQUFLLElBQUksVUFBVSxLQUFLLFlBQVksR0FBRyxLQUFLLE1BQU07QUFBQSxJQUNwRDtBQUFBLElBRU8sVUFBVSxRQUF1QjtBQUN0QyxXQUFLLFNBQVM7QUFBQSxJQUNoQjtBQUFBLElBRU8sd0JBQThCO0FBQ25DLFlBQU0sUUFBUSxLQUFLLE9BQU8sS0FBSyxDQUFDLE1BQU0sQ0FBQyxFQUFFLFNBQVM7QUFDbEQsVUFBSSxNQUFPLE1BQUssaUJBQWlCLE1BQU0sRUFBRTtBQUFBLElBQzNDO0FBQUEsSUFFTyx5QkFBeUIsUUFBUSxNQUFZO0FBQ2xELFVBQUksS0FBSyxvQkFBb0IsTUFBTTtBQUNqQyxhQUFLLHNCQUFzQjtBQUFBLE1BQzdCO0FBQ0EsWUFBTSxNQUFNLEtBQUssT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sS0FBSyxlQUFlO0FBQ2pFLFVBQUksQ0FBQyxJQUFLO0FBQ1YsV0FBSyxJQUFJLHdCQUF3QixRQUFRLElBQUksWUFBWSxLQUFLLElBQUksR0FBRyxJQUFJLFlBQVksRUFBRSxDQUFDO0FBQ3hGLFdBQUssSUFBSSxnQkFBZ0I7QUFBQSxJQUMzQjtBQUFBLEVBQ0Y7OztBRnBsQ0EsaUJBQWUsWUFBMkI7QUFDeEMsUUFBSSxTQUFTLFNBQVMsU0FBUyxNQUFNLE9BQU87QUFDMUMsVUFBSTtBQUNGLGNBQU0sU0FBUyxNQUFNO0FBQUEsTUFDdkIsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBRUEsVUFBTSxTQUF1QztBQUFBLE1BQzNDLE1BQU0sZUFBQUMsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxNQUNmLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxPQUFPLENBQUMsV0FBVyxTQUFTO0FBQUEsSUFDOUI7QUFFQSxVQUFNLE9BQU8sSUFBSSxlQUFBQSxRQUFPLEtBQUssTUFBTTtBQUVuQyxVQUFNLFdBQVcsTUFBd0I7QUFDdkMsWUFBTSxJQUFJLEtBQUssTUFBTSxTQUFTLFdBQVc7QUFDekMsYUFBTyxLQUFLLEVBQUUsTUFBTSxTQUFTLElBQUssSUFBa0I7QUFBQSxJQUN0RDtBQUVBLFVBQU0sU0FBcUI7QUFBQSxNQUN6QixJQUFJLFFBQVE7QUFDVixjQUFNLElBQUksU0FBUztBQUNuQixZQUFJLEVBQUcsUUFBTyxFQUFFLFlBQVk7QUFDNUIsZUFBTztBQUFBLFVBQ0wsUUFBUTtBQUFBLFVBQ1IsT0FBTztBQUFBLFVBQ1AsV0FBVztBQUFBLFVBQ1gsUUFBUTtBQUFBLFVBQ1IsWUFBWTtBQUFBLFVBQ1osVUFBVTtBQUFBLFVBQ1YscUJBQXFCO0FBQUEsVUFDckIsa0JBQWtCO0FBQUEsVUFDbEIsY0FBYztBQUFBLFVBQ2Qsb0JBQW9CO0FBQUEsVUFDcEIsaUJBQWlCO0FBQUEsVUFDakIsYUFBYTtBQUFBLFVBQ2IsUUFBUTtBQUFBLFVBQ1IsWUFBWTtBQUFBLFVBQ1osVUFBVSxFQUFFLE9BQU8sSUFBSSxVQUFVLElBQUksV0FBVyxHQUFHO0FBQUEsVUFDbkQsbUJBQW1CO0FBQUEsVUFDbkIsb0JBQW9CO0FBQUEsVUFDcEIsbUJBQW1CLENBQUM7QUFBQSxVQUNwQixPQUFPO0FBQUEsVUFDUCxRQUFRLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQzNCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsSUFBSSxTQUF1QjtBQUN6QixjQUFNLElBQUksU0FBUztBQUNuQixZQUFJLENBQUMsRUFBRztBQUNSLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssVUFBVSxJQUFJLENBQUM7QUFDbkQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLFlBQUUsZUFBZSxFQUFFO0FBQUEsUUFDckI7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFjO0FBQ1osaUJBQVMsR0FBRyxVQUFVLElBQUk7QUFBQSxNQUM1QjtBQUFBLE1BQ0EsU0FBZTtBQUNiLGlCQUFTLEdBQUcsVUFBVSxLQUFLO0FBQUEsTUFDN0I7QUFBQSxNQUNBLFlBQWtCO0FBQ2hCLGlCQUFTLEdBQUcsVUFBVTtBQUFBLE1BQ3hCO0FBQUEsTUFDQSxpQkFBdUI7QUFDckIsaUJBQVMsR0FBRyxzQkFBc0I7QUFBQSxNQUNwQztBQUFBLE1BQ0EscUJBQXFCLFFBQVEsTUFBWTtBQUN2QyxpQkFBUyxHQUFHLHlCQUF5QixLQUFLO0FBQUEsTUFDNUM7QUFBQSxJQUNGO0FBRUEsV0FBTyxPQUFPO0FBR2QsU0FBSyxPQUFPLEtBQUssU0FBUyxNQUFNO0FBQzlCLFlBQU0sU0FBUyxLQUFLO0FBQ3BCLFVBQUksUUFBUTtBQUNWLGVBQU8saUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDakQsWUFBRSxlQUFlO0FBQUEsUUFDbkIsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGLENBQUM7QUFBQSxFQUNIO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
