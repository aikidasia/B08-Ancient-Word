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

  // ../tmp/pf-build-phaser-shim-Xf1xH2/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-Xf1xH2/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/mapData.ts
  var WORLD_WIDTH = 1600;
  var WORLD_HEIGHT = 900;
  var HORSE_STAMINA_RADIUS = 275;
  var PROSPERITY_GOAL = 800;
  var COSTS = {
    buildStation: 55,
    restockFodder: 20,
    stokeWarmth: 20,
    dispatchRepair: 30,
    upgradeStation: 70,
    issuePaiza: 25,
    patrolBandit: 20
  };
  var MAP_NODES = [
    // 4 Major Imperial Hubs
    {
      id: "karakorum",
      name: "Karakorum",
      subtitle: "Imperial Capital",
      x: 1420,
      y: 445,
      kind: "capital",
      region: "east",
      startBuilt: true
    },
    {
      id: "samarkand",
      name: "Samarkand",
      subtitle: "Silk Road Oasis",
      x: 815,
      y: 490,
      kind: "hub",
      region: "center",
      startBuilt: true
    },
    {
      id: "tabriz",
      name: "Tabriz",
      subtitle: "Persia Hub",
      x: 215,
      y: 635,
      kind: "hub",
      region: "west",
      startBuilt: true
    },
    {
      id: "sarai",
      name: "Sarai",
      subtitle: "Eastern Europe Hub",
      x: 205,
      y: 225,
      kind: "hub",
      region: "west",
      startBuilt: true
    },
    // Eastern Steppe Corridor (Karakorum <-> Samarkand)
    {
      id: "orkhon",
      name: "Orkhon Crossing",
      subtitle: "East Steppe Yam",
      x: 1215,
      y: 425,
      kind: "yam",
      region: "east",
      startBuilt: true
    },
    {
      id: "dzungaria",
      name: "Dzungaria Pass",
      subtitle: "Highland Relay Site",
      x: 1015,
      y: 455,
      kind: "yam",
      region: "east",
      startBuilt: false
    },
    {
      id: "tianshan",
      name: "Tian Shan Post",
      subtitle: "Southern Bypass",
      x: 1110,
      y: 615,
      kind: "yam",
      region: "east",
      startBuilt: false
    },
    // Northwestern Corridor (Samarkand <-> Sarai)
    {
      id: "syrdarya",
      name: "Syr Darya Ford",
      subtitle: "River Relay Yam",
      x: 615,
      y: 375,
      kind: "yam",
      region: "center",
      startBuilt: true
    },
    {
      id: "kipchak",
      name: "Kipchak Steppe",
      subtitle: "Western Plains Site",
      x: 410,
      y: 295,
      kind: "yam",
      region: "west",
      startBuilt: false
    },
    {
      id: "uralpost",
      name: "Ural River Post",
      subtitle: "Northern Frontier Site",
      x: 520,
      y: 195,
      kind: "yam",
      region: "west",
      startBuilt: false
    },
    // Southwestern Silk Road Corridor (Samarkand <-> Tabriz)
    {
      id: "amudarya",
      name: "Amu Darya Oasis",
      subtitle: "Oasis Relay Yam",
      x: 615,
      y: 610,
      kind: "yam",
      region: "center",
      startBuilt: true
    },
    {
      id: "merv",
      name: "Merv Caravanserai",
      subtitle: "Desert Silk Site",
      x: 415,
      y: 625,
      kind: "yam",
      region: "west",
      startBuilt: false
    },
    {
      id: "caspian",
      name: "Caspian Gate",
      subtitle: "Cross-Steppe Link",
      x: 345,
      y: 485,
      kind: "yam",
      region: "west",
      startBuilt: false
    }
  ];
  var MAP_EDGES = [
    // East corridor
    { from: "karakorum", to: "orkhon" },
    { from: "orkhon", to: "dzungaria" },
    { from: "dzungaria", to: "samarkand" },
    { from: "orkhon", to: "tianshan" },
    { from: "tianshan", to: "samarkand" },
    // Northwest corridor
    { from: "samarkand", to: "syrdarya" },
    { from: "syrdarya", to: "kipchak" },
    { from: "kipchak", to: "sarai" },
    { from: "syrdarya", to: "uralpost" },
    { from: "uralpost", to: "sarai" },
    // Southwest corridor
    { from: "samarkand", to: "amudarya" },
    { from: "amudarya", to: "merv" },
    { from: "merv", to: "tabriz" },
    // Cross-steppe links
    { from: "kipchak", to: "caspian" },
    { from: "merv", to: "caspian" },
    { from: "caspian", to: "tabriz" },
    { from: "caspian", to: "sarai" }
  ];
  var REGION_CENTERS = {
    west: { x: 350, y: 455, name: "Western Steppe" },
    center: { x: 760, y: 485, name: "Central Oasis" },
    east: { x: 1185, y: 470, name: "Eastern Highlands" }
  };
  function buildAdjacency() {
    const adj = /* @__PURE__ */ new Map();
    for (const n of MAP_NODES) {
      adj.set(n.id, []);
    }
    for (const e of MAP_EDGES) {
      adj.get(e.from)?.push(e.to);
      adj.get(e.to)?.push(e.from);
    }
    return adj;
  }
  function findBestPath(startId, endId, nodes, adj) {
    const dist = /* @__PURE__ */ new Map();
    const prev = /* @__PURE__ */ new Map();
    const visited = /* @__PURE__ */ new Set();
    for (const id of nodes.keys()) {
      dist.set(id, Infinity);
      prev.set(id, null);
    }
    dist.set(startId, 0);
    while (visited.size < nodes.size) {
      let u = null;
      let best = Infinity;
      for (const [id, d] of dist.entries()) {
        if (!visited.has(id) && d < best) {
          best = d;
          u = id;
        }
      }
      if (!u || u === endId) break;
      visited.add(u);
      const nodeU = nodes.get(u);
      const neighbors = adj.get(u) ?? [];
      for (const v of neighbors) {
        if (visited.has(v)) continue;
        const nodeV = nodes.get(v);
        const segLen = Math.hypot(nodeV.x - nodeU.x, nodeV.y - nodeU.y);
        let weight = segLen;
        if (v !== endId && nodeV.kind === "yam") {
          if (!nodeV.built) weight *= 1.65;
          else if (nodeV.fodder < 15 || nodeV.warmth < 15) weight *= 1.35;
        }
        const alt = best + weight;
        if (alt < (dist.get(v) ?? Infinity)) {
          dist.set(v, alt);
          prev.set(v, u);
        }
      }
    }
    const path = [];
    let cur = endId;
    while (cur) {
      path.unshift(cur);
      cur = prev.get(cur) ?? null;
    }
    return path[0] === startId ? path : [startId, endId];
  }

  // src/YamScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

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
        const loaded2 = [];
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
                  loaded2.push(key);
                  return;
                } catch {
                  failed.push(key);
                  return;
                }
              }
              rawBytes.set(key, bytes);
              loaded2.push(key);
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
        return { loaded: loaded2, failed };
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
  var sound = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.65,
    muteStorageKey: "yam_relay_muted",
    defaultSfxMinGapMs: 65
  });
  var loaded = false;
  var bgmStarted = false;
  async function initAudio() {
    sound.unlock();
    if (!loaded) {
      loaded = true;
      await sound.load({
        bgm: "assets/audio/steppe_theme.mp3",
        build: "assets/audio/station_build.wav",
        restock: "assets/audio/fodder_restock.wav",
        paiza: "assets/audio/paiza_stamp.wav",
        decree: "assets/audio/decree_horn.wav",
        swap: "assets/audio/horse_swap.wav",
        deliver: "assets/audio/delivery_complete.wav",
        bandit: "assets/audio/bandit_alert.wav",
        blizzard: "assets/audio/blizzard_wind.wav",
        click: "assets/audio/ui_click.wav"
      });
    }
    if (!bgmStarted) {
      bgmStarted = true;
      sound.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
    }
  }
  function playSfx(key, volume = 0.65) {
    if (!loaded) return;
    sound.playSfx(key, { volume, jitter: 0.05 });
  }

  // src/hud.ts
  var TUTORIAL_STEPS = [
    "Click a dashed Yam site on the steppe (like Dzungaria Pass) to build a horse-exchange station (55 Ag).",
    'Click a courier or click "Paiza (25 Ag)" on a dispatch card for +30% speed and bandit immunity.',
    "Watch station Fodder & Winter Warmth \u2014 click any Yam station to restock, stoke hearths, or send a Repair Crew!"
  ];
  var HudController = class {
    cb;
    uiLayer = document.getElementById("ui-layer");
    titleOverlay = document.getElementById("title-overlay");
    endOverlay = document.getElementById("end-overlay");
    statSilver = document.getElementById("stat-silver");
    statProsperity = document.getElementById("stat-prosperity");
    statMandate = document.getElementById("stat-mandate");
    statSeason = document.getElementById("stat-season");
    seasonBar = document.getElementById("season-bar");
    btnSpeed = document.getElementById("btn-speed");
    btnPause = document.getElementById("btn-pause");
    btnMute = document.getElementById("btn-mute");
    hintBanner = document.getElementById("hint-banner");
    hintStepTag = document.getElementById("hint-step-tag");
    hintText = document.getElementById("hint-text");
    alertToast = document.getElementById("alert-toast");
    dispatchList = document.getElementById("dispatch-list");
    inspectorCard = document.getElementById("inspector-card");
    inspTitle = document.getElementById("insp-title");
    inspSub = document.getElementById("insp-sub");
    inspMeters = document.getElementById("insp-meters");
    inspActions = document.getElementById("insp-actions");
    endCrest = document.getElementById("end-crest");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endProsperity = document.getElementById("end-prosperity");
    endDelivered = document.getElementById("end-delivered");
    endStations = document.getElementById("end-stations");
    btnEndless = document.getElementById("btn-endless");
    toastTimeout = null;
    hintDismissed = false;
    lastDispatchKey = "";
    lastInspectorKey = "";
    constructor(callbacks) {
      this.cb = callbacks;
      this.bindEvents();
    }
    bindEvents() {
      const startBtn = document.getElementById("btn-start");
      startBtn.addEventListener("click", () => this.cb.onStart());
      document.getElementById("btn-restart").addEventListener("click", () => this.cb.onRestart());
      this.btnEndless.addEventListener("click", () => this.cb.onContinueEndless());
      this.btnPause.addEventListener("click", () => this.cb.onTogglePause());
      this.btnSpeed.addEventListener("click", () => this.cb.onToggleSpeed());
      this.btnMute.addEventListener("click", () => this.cb.onToggleMute());
      document.getElementById("hint-close").addEventListener("click", () => {
        this.hintDismissed = true;
        this.hintBanner.classList.add("hud-hidden");
        this.cb.onDismissHint();
      });
      document.getElementById("insp-close").addEventListener("click", () => this.cb.onCloseInspector());
    }
    resetTutorialVisibility() {
      this.hintDismissed = false;
    }
    showToast(message, kind = "warn") {
      this.alertToast.textContent = message;
      this.alertToast.className = `visible ${kind === "warn" ? "" : kind}`.trim();
      if (this.toastTimeout !== null) {
        window.clearTimeout(this.toastTimeout);
      }
      this.toastTimeout = window.setTimeout(() => {
        this.alertToast.classList.remove("visible");
      }, 3200);
    }
    render(snap) {
      if (snap.screen === "title") {
        this.titleOverlay.classList.remove("hud-hidden");
        this.uiLayer.classList.add("hud-hidden");
        this.endOverlay.classList.add("hud-hidden");
        return;
      }
      this.titleOverlay.classList.add("hud-hidden");
      this.uiLayer.classList.remove("hud-hidden");
      if (snap.screen === "victory" || snap.screen === "gameover") {
        this.endOverlay.classList.remove("hud-hidden");
        if (snap.screen === "victory") {
          this.endCrest.textContent = "Imperial Victory";
          this.endTitle.textContent = "Pax Mongolica Achieved!";
          this.endDesc.textContent = "Your Yam relay unites Eurasia in rapid intelligence and booming Silk Road trade.";
          this.btnEndless.classList.remove("hud-hidden");
        } else {
          this.endCrest.textContent = "Mandate Collapsed";
          this.endTitle.textContent = "The Yam Has Fallen Silent";
          this.endDesc.textContent = "Supply gaps and banditry broke the imperial relay. Rebuild stronger stations and guard urgent decrees.";
          this.btnEndless.classList.add("hud-hidden");
        }
        this.endProsperity.textContent = String(Math.round(snap.prosperity));
        this.endDelivered.textContent = String(snap.deliveredCount);
        this.endStations.textContent = `${snap.builtStations}/${snap.totalYamSites}`;
      } else {
        this.endOverlay.classList.add("hud-hidden");
      }
      this.statSilver.textContent = `${Math.floor(snap.silver)} Ag`;
      this.statProsperity.textContent = snap.endlessMode ? `${Math.floor(snap.prosperity)}` : `${Math.floor(snap.prosperity)} / ${snap.prosperityGoal}`;
      this.statMandate.textContent = `${Math.round(snap.mandate)}%`;
      this.statMandate.className = "stat-value " + (snap.mandate >= 60 ? "mandate-ok" : snap.mandate >= 30 ? "mandate-warn" : "mandate-crit");
      const blizzardTag = snap.blizzardActive ? " \u2744" : "";
      this.statSeason.textContent = `${snap.season} Y${snap.year}${blizzardTag}`;
      this.seasonBar.style.width = `${Math.round(snap.seasonProgress * 100)}%`;
      this.btnSpeed.textContent = `${snap.speedMultiplier}x`;
      this.btnSpeed.classList.toggle("active", snap.speedMultiplier > 1);
      this.btnPause.textContent = snap.paused ? "Resume" : "Pause";
      this.btnPause.classList.toggle("active", snap.paused);
      this.btnMute.textContent = snap.muted ? "Muted" : "Sound";
      this.btnMute.classList.toggle("active", snap.muted);
      if (!this.hintDismissed && snap.tutorialStep < TUTORIAL_STEPS.length && snap.screen === "playing") {
        this.hintBanner.classList.remove("hud-hidden");
        this.hintStepTag.textContent = `STEP ${snap.tutorialStep + 1}/3`;
        this.hintText.textContent = TUTORIAL_STEPS[snap.tutorialStep];
      } else {
        this.hintBanner.classList.add("hud-hidden");
      }
      this.renderDispatches(snap.couriers, snap.silver);
      this.renderInspector(snap.selectedNode, snap.selectedBandit, snap.silver);
    }
    renderDispatches(couriers, silver) {
      const key = couriers.map((c) => `${c.id}:${Math.ceil(c.timeLeft)}:${c.hasPaiza ? 1 : 0}:${c.exhausted ? 1 : 0}:${silver >= COSTS.issuePaiza ? 1 : 0}`).join("|");
      if (key === this.lastDispatchKey) return;
      this.lastDispatchKey = key;
      this.dispatchList.innerHTML = "";
      if (couriers.length === 0) {
        const empty = document.createElement("div");
        empty.className = "dispatch-card";
        empty.innerHTML = '<div class="dispatch-route">Awaiting next imperial dispatch...</div>';
        this.dispatchList.appendChild(empty);
        return;
      }
      for (const c of couriers.slice(0, 4)) {
        const card = document.createElement("div");
        card.className = `dispatch-card ${c.type}`;
        const head = document.createElement("div");
        head.className = "dispatch-head";
        const title = document.createElement("span");
        title.textContent = c.label;
        const timer = document.createElement("span");
        timer.className = `dispatch-timer ${c.timeLeft < 12 ? "urgent" : ""}`;
        timer.textContent = `${Math.ceil(c.timeLeft)}s`;
        head.append(title, timer);
        const route = document.createElement("div");
        route.className = "dispatch-route";
        const destId = c.path[c.path.length - 1] ?? "";
        const destName = destId.charAt(0).toUpperCase() + destId.slice(1);
        route.textContent = c.exhausted ? `Tired horse -> ${destName}` : `To ${destName} (${Math.round(c.stamina)}% stam)`;
        const btn = document.createElement("button");
        btn.className = `dispatch-btn ${c.hasPaiza ? "issued" : ""}`;
        if (c.hasPaiza) {
          btn.textContent = "Silver Paiza Active";
          btn.disabled = true;
        } else {
          btn.textContent = `Issue Paiza (${COSTS.issuePaiza} Ag)`;
          btn.disabled = silver < COSTS.issuePaiza;
          btn.addEventListener("click", (e) => {
            e.stopPropagation();
            this.cb.onIssuePaiza(c.id);
          });
        }
        card.addEventListener("click", () => this.cb.onFocusCourier(c.id));
        card.append(head, route, btn);
        this.dispatchList.appendChild(card);
      }
    }
    renderInspector(node, bandit, silver) {
      const key = node ? `N:${node.id}:${node.built}:${node.level}:${Math.round(node.fodder)}:${Math.round(node.warmth)}:${node.repairIncoming}:${node.underBlizzard}:${Math.floor(silver / 5)}` : bandit ? `B:${bandit.id}:${Math.floor(silver / 5)}` : "NONE";
      if (key === this.lastInspectorKey) return;
      this.lastInspectorKey = key;
      if (!node && !bandit) {
        this.inspectorCard.classList.add("hud-hidden");
        return;
      }
      this.inspectorCard.classList.remove("hud-hidden");
      this.inspMeters.innerHTML = "";
      this.inspActions.innerHTML = "";
      if (bandit) {
        this.inspTitle.textContent = "Steppe Bandit Raiders";
        this.inspSub.textContent = "Ambushes couriers without a Silver Paiza";
        const btn = this.makeBtn(
          `Send Patrol (${COSTS.patrolBandit} Ag)`,
          "danger",
          silver < COSTS.patrolBandit,
          () => this.cb.onPatrolBandit(bandit.id)
        );
        this.inspActions.appendChild(btn);
        return;
      }
      if (!node) return;
      this.inspTitle.textContent = node.name + (node.level > 1 ? " \u2605" : "");
      if (node.kind !== "yam") {
        this.inspSub.textContent = `${node.subtitle} \u2022 Unlimited fresh horses & repair crews`;
        return;
      }
      if (!node.built) {
        this.inspSub.textContent = `${node.subtitle} \u2022 Unbuilt Yam Relay Site`;
        const buildBtn = this.makeBtn(
          `Build Yam (${COSTS.buildStation} Ag)`,
          "",
          silver < COSTS.buildStation,
          () => this.cb.onBuildStation(node.id)
        );
        this.inspActions.appendChild(buildBtn);
        return;
      }
      this.inspSub.textContent = node.underBlizzard ? `${node.subtitle} \u2022 Blizzard! Warmth dropping` : `${node.subtitle} \u2022 Level ${node.level} Yam Relay`;
      const fodderPct = Math.round(node.fodder / node.maxFodder * 100);
      const warmthPct = Math.round(node.warmth);
      this.inspMeters.appendChild(this.makeMeter("Fodder", fodderPct, "fodder"));
      this.inspMeters.appendChild(this.makeMeter("Warmth", warmthPct, "warmth"));
      const fodderBtn = this.makeBtn(
        `Fodder (${COSTS.restockFodder} Ag)`,
        "",
        silver < COSTS.restockFodder || node.fodder >= node.maxFodder - 2,
        () => this.cb.onRestockFodder(node.id)
      );
      const hearthBtn = this.makeBtn(
        `Hearth (${COSTS.stokeWarmth} Ag)`,
        "",
        silver < COSTS.stokeWarmth || node.warmth >= 98,
        () => this.cb.onStokeWarmth(node.id)
      );
      const repairBtn = this.makeBtn(
        node.repairIncoming ? "Crew En Route" : `Repair Crew (${COSTS.dispatchRepair} Ag)`,
        "secondary",
        silver < COSTS.dispatchRepair || node.repairIncoming,
        () => this.cb.onDispatchRepair(node.id)
      );
      this.inspActions.append(fodderBtn, hearthBtn, repairBtn);
      if (node.level === 1) {
        const upBtn = this.makeBtn(
          `Upgrade (${COSTS.upgradeStation} Ag)`,
          "secondary",
          silver < COSTS.upgradeStation,
          () => this.cb.onUpgradeStation(node.id)
        );
        this.inspActions.appendChild(upBtn);
      }
    }
    makeMeter(label, pct, cls) {
      const row = document.createElement("div");
      row.className = "meter-row";
      row.innerHTML = `
      <span class="meter-label">${label}</span>
      <div class="meter-track"><div class="meter-fill ${cls}" style="width:${Math.max(0, Math.min(100, pct))}%"></div></div>
      <span class="meter-num">${pct}%</span>
    `;
      return row;
    }
    makeBtn(label, extraClass, disabled, onClick) {
      const b = document.createElement("button");
      b.className = `cmd-btn ${extraClass}`.trim();
      b.textContent = label;
      b.disabled = disabled;
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        onClick();
      });
      return b;
    }
  };

  // src/YamScene.ts
  var SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  var SEASON_DURATION = 32;
  var YamScene = class extends import_phaser.default.Scene {
    screen = "title";
    silver = 160;
    prosperity = 0;
    mandate = 100;
    seasonIndex = 0;
    year = 1;
    seasonTimer = 0;
    deliveredCount = 0;
    missedCount = 0;
    paused = false;
    speedMultiplier = 1;
    tutorialStep = 0;
    endlessMode = false;
    nodes = /* @__PURE__ */ new Map();
    adjacency = buildAdjacency();
    couriers = [];
    repairCrews = [];
    bandits = [];
    blizzard = {
      active: false,
      region: "east",
      x: 1185,
      y: 470,
      radius: 310,
      timeLeft: 0,
      duration: 14
    };
    selectedNodeId = null;
    hoveredNodeId = null;
    selectedBanditId = null;
    nextCourierId = 1;
    nextCrewId = 1;
    nextBanditId = 1;
    dispatchSpawnTimer = 2;
    banditSpawnTimer = 18;
    blizzardCooldown = 14;
    dustTimer = 0;
    hudSyncTimer = 0;
    pulseTime = 0;
    // Display objects recreated each create()
    roadGfx;
    rangeGfx;
    particleGfx;
    weatherGfx;
    nodeVisuals = /* @__PURE__ */ new Map();
    courierVisuals = /* @__PURE__ */ new Map();
    crewVisuals = /* @__PURE__ */ new Map();
    banditVisuals = /* @__PURE__ */ new Map();
    dustPuffs = [];
    snowFlakes = [];
    hud;
    constructor() {
      super({ key: "YamScene" });
    }
    preload() {
      this.load.image("steppe_map", "assets/backgrounds/steppe_map.png");
      this.load.image("hub_capital", "assets/sprites/hub_capital.png");
      this.load.image("hub_city", "assets/sprites/hub_city.png");
      this.load.image("yam_station", "assets/sprites/yam_station.png");
      this.load.image("courier_rider", "assets/sprites/courier_rider.png");
      this.load.image("caravan_wagon", "assets/sprites/caravan_wagon.png");
      this.load.image("repair_crew", "assets/sprites/repair_crew.png");
      this.load.image("bandit_raider", "assets/sprites/bandit_raider.png");
    }
    init() {
      this.resetSimulation("title");
    }
    create() {
      this.nodeVisuals.clear();
      this.courierVisuals.clear();
      this.crewVisuals.clear();
      this.banditVisuals.clear();
      this.dustPuffs = [];
      this.snowFlakes = Array.from({ length: 75 }, () => ({
        x: Math.random() * WORLD_WIDTH,
        y: Math.random() * WORLD_HEIGHT,
        vx: -95 - Math.random() * 65,
        vy: 45 + Math.random() * 40,
        size: 2 + Math.random() * 2.5
      }));
      const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "steppe_map");
      bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
      bg.setDepth(0);
      const border = this.add.graphics().setDepth(1);
      border.lineStyle(4, 7031334, 0.55);
      border.strokeRect(4, 4, WORLD_WIDTH - 8, WORLD_HEIGHT - 8);
      this.roadGfx = this.add.graphics().setDepth(2);
      this.rangeGfx = this.add.graphics().setDepth(3);
      this.particleGfx = this.add.graphics().setDepth(4);
      this.createNodeVisuals();
      this.weatherGfx = this.add.graphics().setDepth(30);
      this.input.on("pointerdown", (_ptr, currentlyOver) => {
        if (this.screen !== "playing") return;
        if (currentlyOver.length === 0) {
          this.selectedNodeId = null;
          this.selectedBanditId = null;
          this.syncHud();
        }
      });
      if (!this.hud) {
        this.hud = new HudController({
          onStart: () => this.startGame(),
          onRestart: () => this.restartGame(),
          onContinueEndless: () => {
            this.endlessMode = true;
            this.screen = "playing";
            this.paused = false;
            playSfx("click", 0.5);
            this.syncHud();
          },
          onTogglePause: () => {
            this.paused = !this.paused;
            playSfx("click", 0.45);
            this.syncHud();
          },
          onToggleSpeed: () => {
            this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
            playSfx("click", 0.45);
            this.syncHud();
          },
          onToggleMute: () => {
            sound.toggleMute();
            this.syncHud();
          },
          onDismissHint: () => {
            this.tutorialStep = 3;
            playSfx("click", 0.35);
          },
          onCloseInspector: () => {
            this.selectedNodeId = null;
            this.selectedBanditId = null;
            this.syncHud();
          },
          onBuildStation: (id) => this.buildStation(id),
          onRestockFodder: (id) => this.restockFodder(id),
          onStokeWarmth: (id) => this.stokeWarmth(id),
          onDispatchRepair: (id) => this.dispatchRepairCrew(id),
          onUpgradeStation: (id) => this.upgradeStation(id),
          onIssuePaiza: (cid) => this.issuePaiza(cid),
          onFocusCourier: (cid) => this.focusCourier(cid),
          onPatrolBandit: (bid) => this.patrolBandit(bid)
        });
      }
      this.input.keyboard?.on("keydown-SPACE", () => {
        if (this.screen === "title") {
          this.startGame();
        } else if (this.screen === "playing") {
          this.paused = !this.paused;
          this.syncHud();
        }
      });
      this.input.keyboard?.on("keydown-ENTER", () => {
        if (this.screen === "title") {
          this.startGame();
        }
      });
      this.handleResize(this.scale.gameSize);
      this.scale.on("resize", this.handleResize, this);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.handleResize, this);
      });
      this.spawnDispatch("decree", "karakorum", "samarkand");
      this.spawnDispatch("caravan", "tabriz", "samarkand");
      this.drawRoads();
      this.syncHud();
      this.publishWindowState();
    }
    handleResize(gameSize) {
      const cam = this.cameras?.main;
      if (!cam) return;
      const w = Math.max(1, gameSize.width);
      const h = Math.max(1, gameSize.height);
      const zoom = Math.min(w / WORLD_WIDTH, h / WORLD_HEIGHT);
      cam.setZoom(zoom);
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
    }
    resetSimulation(targetScreen) {
      this.screen = targetScreen;
      this.silver = 160;
      this.prosperity = 0;
      this.mandate = 100;
      this.seasonIndex = 0;
      this.year = 1;
      this.seasonTimer = 0;
      this.deliveredCount = 0;
      this.missedCount = 0;
      this.paused = false;
      this.speedMultiplier = 1;
      this.tutorialStep = 0;
      this.endlessMode = false;
      this.selectedNodeId = null;
      this.hoveredNodeId = null;
      this.selectedBanditId = null;
      this.dispatchSpawnTimer = 2.5;
      this.banditSpawnTimer = 18;
      this.blizzardCooldown = 14;
      this.blizzard.active = false;
      this.nodes.clear();
      for (const cfg of MAP_NODES) {
        const built = Boolean(cfg.startBuilt);
        this.nodes.set(cfg.id, {
          id: cfg.id,
          name: cfg.name,
          subtitle: cfg.subtitle,
          x: cfg.x,
          y: cfg.y,
          kind: cfg.kind,
          region: cfg.region,
          built,
          level: 1,
          fodder: built ? 100 : 0,
          maxFodder: 100,
          warmth: built ? 100 : 0,
          underBlizzard: false,
          repairIncoming: false
        });
      }
      this.couriers = [];
      this.repairCrews = [];
      this.bandits = [];
    }
    startGame() {
      void initAudio();
      playSfx("decree", 0.65);
      this.clearDynamicVisuals();
      this.resetSimulation("playing");
      this.hud?.resetTutorialVisibility();
      this.spawnDispatch("decree", "karakorum", "sarai");
      this.spawnDispatch("caravan", "tabriz", "samarkand");
      this.selectedNodeId = "dzungaria";
      this.refreshAllNodeVisuals();
      this.drawRoads();
      this.syncHud();
      this.publishWindowState();
    }
    restartGame() {
      this.startGame();
    }
    clearDynamicVisuals() {
      for (const v of this.courierVisuals.values()) v.container.destroy();
      this.courierVisuals.clear();
      for (const v of this.crewVisuals.values()) v.destroy();
      this.crewVisuals.clear();
      for (const v of this.banditVisuals.values()) v.destroy();
      this.banditVisuals.clear();
    }
    createNodeVisuals() {
      for (const node of this.nodes.values()) {
        const container = this.add.container(node.x, node.y).setDepth(10);
        const siteRing = this.add.graphics();
        const texKey = node.kind === "capital" ? "hub_capital" : node.kind === "hub" ? "hub_city" : "yam_station";
        const sprite = this.add.image(0, 0, texKey);
        const targetSize = node.kind === "capital" ? 98 : node.kind === "hub" ? 86 : 70;
        sprite.setDisplaySize(targetSize, targetSize);
        const bars = this.add.graphics();
        const label = this.add.text(0, targetSize * 0.52 + 8, node.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: node.kind === "yam" ? "15px" : "18px",
          fontStyle: "bold",
          color: node.kind === "yam" ? "#fff2d2" : "#ffe28a",
          backgroundColor: "rgba(28, 18, 10, 0.78)",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5, 0);
        const warnText = this.add.text(0, -targetSize * 0.56 - 10, "", {
          fontFamily: "SpaceMono, monospace",
          fontSize: "13px",
          fontStyle: "bold",
          color: "#fff4e0",
          backgroundColor: "rgba(176, 38, 28, 0.92)",
          padding: { x: 5, y: 1 }
        }).setOrigin(0.5, 1).setVisible(false);
        container.add([siteRing, sprite, bars, label, warnText]);
        container.setSize(targetSize + 18, targetSize + 18);
        container.setInteractive({ useHandCursor: true });
        container.on("pointerover", () => {
          this.hoveredNodeId = node.id;
        });
        container.on("pointerout", () => {
          if (this.hoveredNodeId === node.id) this.hoveredNodeId = null;
        });
        container.on("pointerdown", () => {
          if (this.screen !== "playing") return;
          this.selectedBanditId = null;
          this.selectedNodeId = node.id;
          playSfx("click", 0.45);
          this.syncHud();
        });
        this.nodeVisuals.set(node.id, { container, sprite, siteRing, bars, label, warnText });
      }
      this.refreshAllNodeVisuals();
    }
    refreshAllNodeVisuals() {
      for (const node of this.nodes.values()) {
        this.refreshNodeVisual(node);
      }
    }
    refreshNodeVisual(node) {
      const vis = this.nodeVisuals.get(node.id);
      if (!vis) return;
      vis.siteRing.clear();
      vis.bars.clear();
      const isSelected = this.selectedNodeId === node.id;
      const isHovered = this.hoveredNodeId === node.id;
      if (node.kind === "yam" && !node.built) {
        vis.sprite.setVisible(false);
        const pulse = 1 + Math.sin(this.pulseTime * 3.5) * 0.08;
        const r = 24 * pulse;
        vis.siteRing.fillStyle(2956818, 0.62);
        vis.siteRing.fillCircle(0, 0, r);
        vis.siteRing.lineStyle(isSelected ? 3.5 : 2.5, isSelected || isHovered ? 16770698 : 15053643, 0.95);
        vis.siteRing.strokeCircle(0, 0, r);
        vis.siteRing.lineStyle(3, 16770698, 0.95);
        vis.siteRing.beginPath();
        vis.siteRing.moveTo(-8, 0);
        vis.siteRing.lineTo(8, 0);
        vis.siteRing.moveTo(0, -8);
        vis.siteRing.lineTo(0, 8);
        vis.siteRing.strokePath();
        vis.warnText.setVisible(false);
        return;
      }
      vis.sprite.setVisible(true);
      if (isSelected || isHovered) {
        const r = node.kind === "capital" ? 54 : node.kind === "hub" ? 48 : 38;
        vis.siteRing.lineStyle(isSelected ? 3.5 : 2, 16770203, isSelected ? 0.95 : 0.65);
        vis.siteRing.strokeCircle(0, 0, r);
      }
      if (node.kind === "yam" && node.built) {
        const barW = 56;
        const bx = -barW / 2;
        const by = 26;
        vis.bars.fillStyle(1774091, 0.85);
        vis.bars.fillRoundedRect(bx - 3, by - 3, barW + 6, 17, 4);
        const fRatio = Math.max(0, Math.min(1, node.fodder / node.maxFodder));
        vis.bars.fillStyle(3811866, 1);
        vis.bars.fillRect(bx, by, barW, 5);
        vis.bars.fillStyle(fRatio < 0.25 ? 16734799 : 15910482, 1);
        vis.bars.fillRect(bx, by, barW * fRatio, 5);
        const wRatio = Math.max(0, Math.min(1, node.warmth / 100));
        vis.bars.fillStyle(3811866, 1);
        vis.bars.fillRect(bx, by + 6, barW, 5);
        vis.bars.fillStyle(node.underBlizzard ? 7784447 : wRatio < 0.25 ? 16734799 : 15891771, 1);
        vis.bars.fillRect(bx, by + 6, barW * wRatio, 5);
        if (node.fodder < 18) {
          vis.warnText.setText("LOW FODDER").setVisible(true);
        } else if (node.warmth < 22) {
          vis.warnText.setText("FREEZING!").setVisible(true);
        } else if (node.repairIncoming) {
          vis.warnText.setText("CREW EN ROUTE").setBackgroundColor("rgba(40, 86, 122, 0.92)").setVisible(true);
        } else {
          vis.warnText.setVisible(false);
        }
        if (node.fodder < 18 || node.warmth < 22) {
          vis.warnText.setBackgroundColor("rgba(176, 38, 28, 0.92)");
        }
        vis.label.setText(node.level > 1 ? `${node.name} \u2605` : node.name);
      } else {
        vis.warnText.setVisible(false);
      }
    }
    drawRoads() {
      this.roadGfx.clear();
      for (const edge of MAP_EDGES) {
        const a = this.nodes.get(edge.from);
        const b = this.nodes.get(edge.to);
        const bothActive = a.built && b.built;
        const hasBandit = this.bandits.some(
          (bd) => bd.edgeFrom === edge.from && bd.edgeTo === edge.to || bd.edgeFrom === edge.to && bd.edgeTo === edge.from
        );
        this.roadGfx.lineStyle(bothActive ? 9 : 6, 3876629, bothActive ? 0.5 : 0.28);
        this.roadGfx.beginPath();
        this.roadGfx.moveTo(a.x, a.y);
        this.roadGfx.lineTo(b.x, b.y);
        this.roadGfx.strokePath();
        const color = hasBandit ? 14698558 : bothActive ? 15913348 : 12757112;
        const alpha = hasBandit ? 0.9 : bothActive ? 0.85 : 0.45;
        this.drawDashedLine(this.roadGfx, a.x, a.y, b.x, b.y, bothActive ? 18 : 10, bothActive ? 7 : 10, color, alpha, bothActive ? 4 : 2.5);
      }
    }
    drawDashedLine(gfx, x1, y1, x2, y2, dashLen, gapLen, color, alpha, width) {
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const dx = (x2 - x1) / dist;
      const dy = (y2 - y1) / dist;
      gfx.lineStyle(width, color, alpha);
      let d = 0;
      while (d < dist) {
        const segEnd = Math.min(dist, d + dashLen);
        gfx.beginPath();
        gfx.moveTo(x1 + dx * d, y1 + dy * d);
        gfx.lineTo(x1 + dx * segEnd, y1 + dy * segEnd);
        gfx.strokePath();
        d += dashLen + gapLen;
      }
    }
    drawStaminaRadius() {
      this.rangeGfx.clear();
      const targetId = this.hoveredNodeId ?? this.selectedNodeId;
      if (!targetId) return;
      const node = this.nodes.get(targetId);
      if (!node) return;
      this.rangeGfx.fillStyle(16769412, 0.08);
      this.rangeGfx.fillCircle(node.x, node.y, HORSE_STAMINA_RADIUS);
      this.rangeGfx.lineStyle(2, 16769412, 0.55);
      this.rangeGfx.strokeCircle(node.x, node.y, HORSE_STAMINA_RADIUS);
    }
    // ---- Player Actions ----
    buildStation(nodeId) {
      const node = this.nodes.get(nodeId);
      if (!node || node.kind !== "yam" || node.built) return;
      if (this.silver < COSTS.buildStation) {
        this.hud.showToast("Not enough Imperial Silver!", "warn");
        return;
      }
      this.silver -= COSTS.buildStation;
      node.built = true;
      node.fodder = 100;
      node.warmth = 100;
      this.prosperity += 35;
      playSfx("build", 0.7);
      this.spawnFloatingText(node.x, node.y - 36, "Yam Station Built! +35", "#ffe89c");
      this.burstDust(node.x, node.y, 12, 15913348);
      if (this.tutorialStep === 0) this.tutorialStep = 1;
      this.refreshNodeVisual(node);
      this.drawRoads();
      this.syncHud();
    }
    restockFodder(nodeId) {
      const node = this.nodes.get(nodeId);
      if (!node || !node.built || node.kind !== "yam") return;
      if (this.silver < COSTS.restockFodder) {
        this.hud.showToast("Not enough Imperial Silver!", "warn");
        return;
      }
      this.silver -= COSTS.restockFodder;
      node.fodder = Math.min(node.maxFodder, node.fodder + 55);
      playSfx("restock", 0.65);
      this.spawnFloatingText(node.x, node.y - 34, "+55 Fodder", "#f5d26b");
      if (this.tutorialStep === 2) this.tutorialStep = 3;
      this.refreshNodeVisual(node);
      this.syncHud();
    }
    stokeWarmth(nodeId) {
      const node = this.nodes.get(nodeId);
      if (!node || !node.built || node.kind !== "yam") return;
      if (this.silver < COSTS.stokeWarmth) {
        this.hud.showToast("Not enough Imperial Silver!", "warn");
        return;
      }
      this.silver -= COSTS.stokeWarmth;
      node.warmth = Math.min(100, node.warmth + 60);
      playSfx("restock", 0.6);
      this.spawnFloatingText(node.x, node.y - 34, "Hearth Stoked!", "#ffaa5c");
      if (this.tutorialStep === 2) this.tutorialStep = 3;
      this.refreshNodeVisual(node);
      this.syncHud();
    }
    upgradeStation(nodeId) {
      const node = this.nodes.get(nodeId);
      if (!node || !node.built || node.kind !== "yam" || node.level >= 2) return;
      if (this.silver < COSTS.upgradeStation) {
        this.hud.showToast("Not enough Imperial Silver!", "warn");
        return;
      }
      this.silver -= COSTS.upgradeStation;
      node.level = 2;
      node.maxFodder = 150;
      node.fodder = 150;
      node.warmth = 100;
      this.prosperity += 45;
      playSfx("build", 0.75);
      this.spawnFloatingText(node.x, node.y - 40, "Yam Upgraded \u2605 +45", "#ffe89c");
      this.refreshNodeVisual(node);
      this.syncHud();
    }
    dispatchRepairCrew(targetNodeId) {
      const target = this.nodes.get(targetNodeId);
      if (!target || !target.built || target.kind !== "yam" || target.repairIncoming) return;
      if (this.silver < COSTS.dispatchRepair) {
        this.hud.showToast("Not enough Imperial Silver!", "warn");
        return;
      }
      this.silver -= COSTS.dispatchRepair;
      target.repairIncoming = true;
      const hubs = ["karakorum", "samarkand", "tabriz", "sarai"];
      let nearestHub = "samarkand";
      let bestDist = Infinity;
      for (const h of hubs) {
        const hn = this.nodes.get(h);
        const d = Math.hypot(hn.x - target.x, hn.y - target.y);
        if (d < bestDist) {
          bestDist = d;
          nearestHub = h;
        }
      }
      const path = findBestPath(nearestHub, targetNodeId, this.nodes, this.adjacency);
      const startNode = this.nodes.get(path[0]);
      const crew = {
        id: `crew_${this.nextCrewId++}`,
        path,
        segmentIndex: 0,
        segmentProgress: 0,
        x: startNode.x,
        y: startNode.y,
        angle: 0,
        targetNodeId,
        speed: 118
      };
      this.repairCrews.push(crew);
      const spr = this.add.image(crew.x, crew.y, "repair_crew").setDepth(16);
      spr.setDisplaySize(54, 27);
      this.crewVisuals.set(crew.id, spr);
      playSfx("restock", 0.6);
      this.spawnFloatingText(startNode.x, startNode.y - 36, "Repair Crew Dispatched!", "#9ed2ff");
      if (this.tutorialStep === 2) this.tutorialStep = 3;
      this.refreshNodeVisual(target);
      this.syncHud();
    }
    issuePaiza(courierId) {
      const c = this.couriers.find((x) => x.id === courierId);
      if (!c || c.hasPaiza) return;
      if (this.silver < COSTS.issuePaiza) {
        this.hud.showToast("Need 25 Silver to stamp a Paiza!", "warn");
        return;
      }
      this.silver -= COSTS.issuePaiza;
      c.hasPaiza = true;
      c.stamina = Math.min(100, c.stamina + 35);
      c.exhausted = false;
      playSfx("paiza", 0.72);
      this.spawnFloatingText(c.x, c.y - 28, "Silver Paiza Sealed!", "#e2ecf5");
      if (this.tutorialStep === 1) this.tutorialStep = 2;
      this.syncHud();
    }
    focusCourier(courierId) {
      const c = this.couriers.find((x) => x.id === courierId);
      if (!c) return;
      this.burstDust(c.x, c.y, 8, 16770203);
    }
    patrolBandit(banditId) {
      const idx = this.bandits.findIndex((b2) => b2.id === banditId);
      if (idx === -1) return;
      if (this.silver < COSTS.patrolBandit) {
        this.hud.showToast("Need 20 Silver to dispatch a patrol!", "warn");
        return;
      }
      const b = this.bandits[idx];
      this.silver -= COSTS.patrolBandit;
      this.prosperity += 30;
      this.removeBandit(idx);
      this.selectedBanditId = null;
      playSfx("paiza", 0.65);
      this.spawnFloatingText(b.x, b.y - 28, "Bandits Routed! +30", "#9be89b");
      this.drawRoads();
      this.syncHud();
    }
    // ---- Spawners ----
    spawnDispatch(forcedType, forcedStart, forcedEnd) {
      const hubs = ["karakorum", "samarkand", "tabriz", "sarai"];
      const roll = Math.random();
      const type = forcedType ?? (roll < 0.36 ? "decree" : roll < 0.68 ? "caravan" : "intel");
      let startId = forcedStart ?? "karakorum";
      let endId = forcedEnd ?? "sarai";
      if (!forcedStart || !forcedEnd) {
        if (type === "decree") {
          startId = "karakorum";
          endId = Math.random() < 0.5 ? "sarai" : "tabriz";
        } else if (type === "intel") {
          startId = Math.random() < 0.5 ? "sarai" : "tabriz";
          endId = "karakorum";
        } else {
          startId = hubs[Math.floor(Math.random() * hubs.length)];
          const others = hubs.filter((h) => h !== startId);
          endId = others[Math.floor(Math.random() * others.length)];
        }
      }
      const path = findBestPath(startId, endId, this.nodes, this.adjacency);
      let totalLen = 0;
      for (let i = 0; i < path.length - 1; i++) {
        const a = this.nodes.get(path[i]);
        const b = this.nodes.get(path[i + 1]);
        totalLen += Math.hypot(b.x - a.x, b.y - a.y);
      }
      const baseSpeed = type === "caravan" ? 68 : type === "decree" ? 105 : 112;
      const idealSeconds = totalLen / baseSpeed;
      const timeLimit = Math.round(idealSeconds * (type === "caravan" ? 2.15 : 1.75) + 10);
      const startNode = this.nodes.get(path[0]);
      const courier = {
        id: `c_${this.nextCourierId++}`,
        type,
        label: type === "decree" ? "Imperial Decree" : type === "intel" ? "Coded Intel" : "Silk Caravan",
        path,
        segmentIndex: 0,
        segmentProgress: 0,
        x: startNode.x,
        y: startNode.y,
        angle: 0,
        stamina: 100,
        baseSpeed,
        timeLeft: timeLimit,
        maxTime: timeLimit,
        hasPaiza: false,
        rewardSilver: type === "caravan" ? 75 : type === "decree" ? 50 : 60,
        rewardProsperity: type === "caravan" ? 60 : type === "decree" ? 85 : 95,
        penaltyMandate: type === "caravan" ? 10 : type === "decree" ? 16 : 18,
        exhausted: false,
        ambushedTimer: 0
      };
      this.couriers.push(courier);
      this.createCourierVisual(courier);
      if (this.screen === "playing" && type !== "caravan") {
        playSfx("decree", 0.45);
      }
    }
    createCourierVisual(c) {
      const container = this.add.container(c.x, c.y).setDepth(18);
      const ring = this.add.graphics();
      const tex = c.type === "caravan" ? "caravan_wagon" : "courier_rider";
      const sprite = this.add.image(0, 0, tex);
      sprite.setDisplaySize(c.type === "caravan" ? 56 : 48, c.type === "caravan" ? 28 : 24);
      const badge = this.add.text(0, -22, "", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#fff8e2",
        backgroundColor: "rgba(30, 20, 12, 0.85)",
        padding: { x: 4, y: 1 }
      }).setOrigin(0.5, 1);
      container.add([ring, sprite, badge]);
      container.setSize(58, 42);
      container.setInteractive({ useHandCursor: true });
      container.on("pointerdown", () => {
        if (this.screen !== "playing") return;
        if (!c.hasPaiza) {
          this.issuePaiza(c.id);
        } else {
          this.spawnFloatingText(c.x, c.y - 26, "Protected by Paiza", "#e2ecf5");
        }
      });
      this.courierVisuals.set(c.id, { container, sprite, ring, badge });
    }
    spawnBandit() {
      if (this.bandits.length >= 2) return;
      const riskyEdges = MAP_EDGES.filter((e) => {
        const a2 = this.nodes.get(e.from);
        const b2 = this.nodes.get(e.to);
        const alreadyHas = this.bandits.some((bd) => bd.edgeFrom === e.from && bd.edgeTo === e.to);
        if (alreadyHas) return false;
        return !a2.built || !b2.built || a2.fodder < 30 || b2.fodder < 30;
      });
      const pool = riskyEdges.length > 0 ? riskyEdges : MAP_EDGES;
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      const a = this.nodes.get(chosen.from);
      const b = this.nodes.get(chosen.to);
      const t = 0.5;
      const bandit = {
        id: `b_${this.nextBanditId++}`,
        edgeFrom: chosen.from,
        edgeTo: chosen.to,
        t,
        dir: 1,
        x: import_phaser.default.Math.Linear(a.x, b.x, t),
        y: import_phaser.default.Math.Linear(a.y, b.y, t),
        angle: Math.atan2(b.y - a.y, b.x - a.x),
        ttl: 28
      };
      this.bandits.push(bandit);
      const container = this.add.container(bandit.x, bandit.y).setDepth(19);
      const halo = this.add.graphics();
      halo.lineStyle(2.5, 15223359, 0.85);
      halo.strokeCircle(0, 0, 26);
      const spr = this.add.image(0, 0, "bandit_raider");
      spr.setDisplaySize(50, 25);
      const tag = this.add.text(0, -24, "BANDITS", {
        fontFamily: "SpaceMono, monospace",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#ffe5e0",
        backgroundColor: "rgba(155, 28, 22, 0.92)",
        padding: { x: 4, y: 1 }
      }).setOrigin(0.5, 1);
      container.add([halo, spr, tag]);
      container.setSize(56, 46);
      container.setInteractive({ useHandCursor: true });
      container.on("pointerdown", () => {
        if (this.screen !== "playing") return;
        this.selectedNodeId = null;
        this.selectedBanditId = bandit.id;
        playSfx("click", 0.45);
        this.syncHud();
      });
      this.banditVisuals.set(bandit.id, container);
      playSfx("bandit", 0.62);
      this.hud.showToast("Bandit raiders spotted on an unguarded steppe road!", "warn");
      this.drawRoads();
    }
    removeBandit(index) {
      const b = this.bandits[index];
      this.banditVisuals.get(b.id)?.destroy();
      this.banditVisuals.delete(b.id);
      this.bandits.splice(index, 1);
    }
    triggerBlizzard() {
      const regions = ["west", "center", "east"];
      const region = regions[Math.floor(Math.random() * regions.length)];
      const center = REGION_CENTERS[region];
      this.blizzard = {
        active: true,
        region,
        x: center.x,
        y: center.y,
        radius: 325,
        timeLeft: 14,
        duration: 14
      };
      playSfx("blizzard", 0.6);
      this.hud.showToast(`Winter Blizzard sweeping ${center.name}! Stoke station hearths.`, "info");
    }
    // ---- Main Simulation Step ----
    update(_time, deltaMs) {
      const rawDt = Math.min(deltaMs / 1e3, 0.05);
      this.pulseTime += rawDt;
      if (this.screen === "title") {
        this.stepAmbientTitle(rawDt);
        return;
      }
      if (this.screen !== "playing" || this.paused) {
        this.drawStaminaRadius();
        this.refreshAllNodeVisuals();
        return;
      }
      this.stepSimulation(rawDt * this.speedMultiplier);
    }
    stepAmbientTitle(dt) {
      this.stepCouriers(dt, true);
      this.updateDust(dt);
      this.drawStaminaRadius();
      if (this.couriers.length < 2) {
        this.spawnDispatch("decree", "karakorum", "sarai");
      }
    }
    stepSimulation(dt) {
      this.seasonTimer += dt;
      if (this.seasonTimer >= SEASON_DURATION) {
        this.seasonTimer -= SEASON_DURATION;
        this.seasonIndex = (this.seasonIndex + 1) % SEASONS.length;
        if (this.seasonIndex === 0) {
          this.year += 1;
        }
        const season = SEASONS[this.seasonIndex];
        this.hud?.showToast(`${season} of Year ${this.year} begins across the steppe.`, "info");
        if (season === "Winter") {
          this.triggerBlizzard();
        }
      }
      const currentSeason = SEASONS[this.seasonIndex];
      if (this.blizzard.active) {
        this.blizzard.timeLeft -= dt;
        if (this.blizzard.timeLeft <= 0) {
          this.blizzard.active = false;
          this.blizzardCooldown = currentSeason === "Winter" ? 10 : 22;
        }
      } else if (currentSeason === "Winter" || currentSeason === "Autumn") {
        this.blizzardCooldown -= dt;
        if (this.blizzardCooldown <= 0) {
          this.triggerBlizzard();
        }
      }
      for (const node of this.nodes.values()) {
        if (node.kind !== "yam" || !node.built) {
          node.underBlizzard = false;
          continue;
        }
        const inStorm = this.blizzard.active && Math.hypot(node.x - this.blizzard.x, node.y - this.blizzard.y) <= this.blizzard.radius;
        node.underBlizzard = inStorm;
        const drainScale = node.level > 1 ? 0.65 : 1;
        if (inStorm) {
          node.warmth = Math.max(0, node.warmth - 6.8 * drainScale * dt);
        } else if (currentSeason === "Winter") {
          node.warmth = Math.max(0, node.warmth - 1.6 * drainScale * dt);
        } else {
          node.warmth = Math.min(100, node.warmth + 2.2 * dt);
        }
      }
      this.dispatchSpawnTimer -= dt;
      const maxConcurrent = Math.min(4, 2 + Math.floor(this.year));
      if (this.dispatchSpawnTimer <= 0 && this.couriers.length < maxConcurrent) {
        this.spawnDispatch();
        this.dispatchSpawnTimer = Math.max(5.5, 9.5 - this.year * 0.7);
      }
      this.banditSpawnTimer -= dt;
      if (this.banditSpawnTimer <= 0) {
        this.spawnBandit();
        this.banditSpawnTimer = Math.max(15, 24 - this.year * 2);
      }
      this.stepCouriers(dt, false);
      this.stepRepairCrews(dt);
      this.stepBandits(dt);
      this.updateDust(dt);
      this.drawWeather(dt);
      this.drawStaminaRadius();
      this.refreshAllNodeVisuals();
      if (this.mandate <= 0) {
        this.mandate = 0;
        this.screen = "gameover";
        this.syncHud();
        this.publishWindowState();
        return;
      }
      if (!this.endlessMode && this.prosperity >= PROSPERITY_GOAL) {
        this.screen = "victory";
        playSfx("deliver", 0.85);
        this.syncHud();
        this.publishWindowState();
        return;
      }
      this.hudSyncTimer += dt;
      if (this.hudSyncTimer >= 0.16) {
        this.hudSyncTimer = 0;
        this.syncHud();
        this.publishWindowState();
      }
    }
    stepCouriers(dt, ambient) {
      this.dustTimer += dt;
      const emitDust = this.dustTimer >= 0.14;
      if (emitDust) this.dustTimer = 0;
      for (let i = this.couriers.length - 1; i >= 0; i--) {
        const c = this.couriers[i];
        if (!ambient) {
          c.timeLeft -= dt;
          if (c.timeLeft <= 0) {
            this.mandate = Math.max(0, this.mandate - c.penaltyMandate);
            this.missedCount += 1;
            this.spawnFloatingText(c.x, c.y - 24, `Dispatch Expired! -${c.penaltyMandate}%`, "#ff6b61");
            playSfx("bandit", 0.55);
            this.destroyCourier(i);
            continue;
          }
        }
        const fromNode = this.nodes.get(c.path[c.segmentIndex]);
        const toNode = this.nodes.get(c.path[c.segmentIndex + 1]);
        const segLen = Math.max(1, Math.hypot(toNode.x - fromNode.x, toNode.y - fromNode.y));
        let speed = c.baseSpeed;
        if (c.hasPaiza) speed *= 1.3;
        if (c.stamina <= 0) {
          c.exhausted = true;
          speed *= 0.38;
        } else {
          c.exhausted = false;
        }
        if (c.ambushedTimer > 0) {
          c.ambushedTimer -= dt;
          speed *= 0.25;
        }
        if (this.blizzard.active && Math.hypot(c.x - this.blizzard.x, c.y - this.blizzard.y) <= this.blizzard.radius) {
          speed *= 0.72;
        }
        const distMoved = speed * dt;
        c.segmentProgress += distMoved / segLen;
        c.stamina = Math.max(0, c.stamina - distMoved * 0.34);
        if (c.segmentProgress >= 1) {
          c.segmentProgress = 0;
          c.segmentIndex += 1;
          const arrivedNode = this.nodes.get(c.path[c.segmentIndex]);
          if (c.segmentIndex >= c.path.length - 1) {
            if (!ambient) {
              this.silver += c.rewardSilver;
              this.prosperity += c.rewardProsperity;
              this.mandate = Math.min(100, this.mandate + 4);
              this.deliveredCount += 1;
              playSfx("deliver", 0.72);
              this.spawnFloatingText(
                arrivedNode.x,
                arrivedNode.y - 42,
                `+${c.rewardSilver} Ag  +${c.rewardProsperity} Prosp`,
                "#9be89b"
              );
            }
            this.destroyCourier(i);
            continue;
          }
          if (arrivedNode.kind !== "yam") {
            c.stamina = 100;
            c.exhausted = false;
          } else if (arrivedNode.built && arrivedNode.fodder >= 12 && arrivedNode.warmth >= 15) {
            arrivedNode.fodder = Math.max(0, arrivedNode.fodder - 14);
            c.stamina = 100;
            c.exhausted = false;
            if (!ambient) {
              playSfx("swap", 0.55);
              this.spawnFloatingText(arrivedNode.x, arrivedNode.y - 32, "Fresh Horse!", "#ffe89c");
              this.burstDust(arrivedNode.x, arrivedNode.y, 7, 15913348);
            }
          } else if (!ambient && arrivedNode.kind === "yam") {
            const reason = !arrivedNode.built ? "No Yam Station!" : arrivedNode.fodder < 12 ? "Out of Fodder!" : "Station Frozen!";
            this.spawnFloatingText(arrivedNode.x, arrivedNode.y - 32, reason, "#ff7d6b");
          }
        }
        const curA = this.nodes.get(c.path[c.segmentIndex]);
        const curB = this.nodes.get(c.path[c.segmentIndex + 1]);
        c.x = import_phaser.default.Math.Linear(curA.x, curB.x, c.segmentProgress);
        c.y = import_phaser.default.Math.Linear(curA.y, curB.y, c.segmentProgress);
        c.angle = Math.atan2(curB.y - curA.y, curB.x - curA.x);
        const vis = this.courierVisuals.get(c.id);
        if (vis) {
          vis.container.setPosition(c.x, c.y);
          vis.sprite.setRotation(c.angle);
          vis.ring.clear();
          const ringColor = c.hasPaiza ? 14281983 : c.type === "decree" ? 15223359 : c.type === "intel" ? 5876223 : 5753210;
          vis.ring.lineStyle(c.hasPaiza ? 3 : 2, ringColor, 0.9);
          vis.ring.strokeCircle(0, 0, c.type === "caravan" ? 24 : 20);
          if (c.hasPaiza) {
            vis.badge.setText("PAIZA").setColor("#e8f4ff");
          } else if (c.exhausted) {
            vis.badge.setText("TIRED").setColor("#ff8075");
          } else {
            vis.badge.setText(`${Math.ceil(c.timeLeft)}s`).setColor("#ffe8a3");
          }
        }
        if (emitDust && !c.exhausted) {
          this.dustPuffs.push({
            x: c.x - Math.cos(c.angle) * 16,
            y: c.y - Math.sin(c.angle) * 16,
            r: 3.5 + Math.random() * 2.5,
            alpha: 0.55,
            color: 15124618
          });
        }
      }
    }
    destroyCourier(index) {
      const c = this.couriers[index];
      this.courierVisuals.get(c.id)?.container.destroy();
      this.courierVisuals.delete(c.id);
      this.couriers.splice(index, 1);
    }
    stepRepairCrews(dt) {
      for (let i = this.repairCrews.length - 1; i >= 0; i--) {
        const crew = this.repairCrews[i];
        const a = this.nodes.get(crew.path[crew.segmentIndex]);
        const b = this.nodes.get(crew.path[crew.segmentIndex + 1]);
        const segLen = Math.max(1, Math.hypot(b.x - a.x, b.y - a.y));
        crew.segmentProgress += crew.speed * dt / segLen;
        if (crew.segmentProgress >= 1) {
          crew.segmentProgress = 0;
          crew.segmentIndex += 1;
          const arrived = this.nodes.get(crew.path[crew.segmentIndex]);
          if (arrived.kind === "yam" && arrived.built) {
            arrived.fodder = arrived.maxFodder;
            arrived.warmth = 100;
            arrived.repairIncoming = false;
            this.refreshNodeVisual(arrived);
          }
          if (crew.segmentIndex >= crew.path.length - 1) {
            playSfx("restock", 0.7);
            this.spawnFloatingText(arrived.x, arrived.y - 36, "Fully Restocked!", "#9be89b");
            this.crewVisuals.get(crew.id)?.destroy();
            this.crewVisuals.delete(crew.id);
            this.repairCrews.splice(i, 1);
            continue;
          }
        }
        const curA = this.nodes.get(crew.path[crew.segmentIndex]);
        const curB = this.nodes.get(crew.path[crew.segmentIndex + 1]);
        crew.x = import_phaser.default.Math.Linear(curA.x, curB.x, crew.segmentProgress);
        crew.y = import_phaser.default.Math.Linear(curA.y, curB.y, crew.segmentProgress);
        crew.angle = Math.atan2(curB.y - curA.y, curB.x - curA.x);
        const spr = this.crewVisuals.get(crew.id);
        if (spr) {
          spr.setPosition(crew.x, crew.y).setRotation(crew.angle);
        }
      }
    }
    stepBandits(dt) {
      for (let i = this.bandits.length - 1; i >= 0; i--) {
        const b = this.bandits[i];
        b.ttl -= dt;
        if (b.ttl <= 0) {
          this.removeBandit(i);
          this.drawRoads();
          continue;
        }
        const a = this.nodes.get(b.edgeFrom);
        const to = this.nodes.get(b.edgeTo);
        b.t += b.dir * dt * 0.14;
        if (b.t > 0.72) {
          b.t = 0.72;
          b.dir = -1;
        } else if (b.t < 0.28) {
          b.t = 0.28;
          b.dir = 1;
        }
        b.x = import_phaser.default.Math.Linear(a.x, to.x, b.t);
        b.y = import_phaser.default.Math.Linear(a.y, to.y, b.t);
        b.angle = Math.atan2((to.y - a.y) * b.dir, (to.x - a.x) * b.dir);
        const cont = this.banditVisuals.get(b.id);
        if (cont) {
          cont.setPosition(b.x, b.y);
          const spr = cont.list[1];
          spr?.setRotation(b.angle);
        }
        for (const c of this.couriers) {
          if (Math.hypot(c.x - b.x, c.y - b.y) < 34) {
            if (c.hasPaiza) {
              this.prosperity += 25;
              this.spawnFloatingText(b.x, b.y - 30, "Paiza Deterred Bandits! +25", "#e2ecf5");
              playSfx("paiza", 0.65);
              this.removeBandit(i);
              this.drawRoads();
              break;
            } else if (c.ambushedTimer <= 0) {
              c.ambushedTimer = 3.2;
              c.stamina = Math.max(0, c.stamina - 35);
              this.mandate = Math.max(0, this.mandate - 6);
              this.spawnFloatingText(c.x, c.y - 30, "Ambushed! Issue Paiza!", "#ff6b61");
              playSfx("bandit", 0.65);
            }
          }
        }
      }
    }
    burstDust(x, y, count, color) {
      for (let i = 0; i < count; i++) {
        const ang = Math.PI * 2 * i / count;
        const dist = 8 + Math.random() * 14;
        this.dustPuffs.push({
          x: x + Math.cos(ang) * dist,
          y: y + Math.sin(ang) * dist,
          r: 4 + Math.random() * 3,
          alpha: 0.7,
          color
        });
      }
    }
    updateDust(dt) {
      this.particleGfx.clear();
      for (let i = this.dustPuffs.length - 1; i >= 0; i--) {
        const p = this.dustPuffs[i];
        p.alpha -= dt * 0.9;
        p.r += dt * 5;
        if (p.alpha <= 0) {
          this.dustPuffs.splice(i, 1);
          continue;
        }
        this.particleGfx.fillStyle(p.color, p.alpha);
        this.particleGfx.fillCircle(p.x, p.y, p.r);
      }
    }
    drawWeather(dt) {
      this.weatherGfx.clear();
      if (!this.blizzard.active) return;
      this.weatherGfx.fillStyle(13429503, 0.22);
      this.weatherGfx.fillCircle(this.blizzard.x, this.blizzard.y, this.blizzard.radius);
      this.weatherGfx.lineStyle(3, 15267839, 0.55);
      this.weatherGfx.strokeCircle(this.blizzard.x, this.blizzard.y, this.blizzard.radius);
      this.weatherGfx.fillStyle(16777215, 0.8);
      for (const s of this.snowFlakes) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        if (s.x < 0) s.x += WORLD_WIDTH;
        if (s.y > WORLD_HEIGHT) s.y -= WORLD_HEIGHT;
        if (Math.hypot(s.x - this.blizzard.x, s.y - this.blizzard.y) <= this.blizzard.radius) {
          this.weatherGfx.fillCircle(s.x, s.y, s.size);
        }
      }
    }
    spawnFloatingText(x, y, msg, color) {
      const txt = this.add.text(x, y, msg, {
        fontFamily: "SpaceMono, monospace",
        fontSize: "14px",
        fontStyle: "bold",
        color,
        stroke: "#1f140c",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(40);
      this.tweens.add({
        targets: txt,
        y: y - 34,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    syncHud() {
      if (!this.hud) return;
      let builtStations = 0;
      let totalYamSites = 0;
      for (const n of this.nodes.values()) {
        if (n.kind === "yam") {
          totalYamSites += 1;
          if (n.built) builtStations += 1;
        }
      }
      const snap = {
        screen: this.screen,
        silver: this.silver,
        prosperity: this.prosperity,
        prosperityGoal: PROSPERITY_GOAL,
        mandate: this.mandate,
        season: SEASONS[this.seasonIndex],
        year: this.year,
        seasonProgress: this.seasonTimer / SEASON_DURATION,
        deliveredCount: this.deliveredCount,
        missedCount: this.missedCount,
        builtStations,
        totalYamSites,
        paused: this.paused,
        speedMultiplier: this.speedMultiplier,
        muted: sound.isMuted(),
        tutorialStep: this.tutorialStep,
        endlessMode: this.endlessMode,
        blizzardActive: this.blizzard.active,
        blizzardRegion: this.blizzard.active ? this.blizzard.region : null,
        couriers: this.couriers,
        selectedNode: this.selectedNodeId ? this.nodes.get(this.selectedNodeId) ?? null : null,
        selectedBandit: this.selectedBanditId ? this.bandits.find((b) => b.id === this.selectedBanditId) ?? null : null
      };
      this.hud.render(snap);
    }
    publishWindowState() {
      let builtStations = 0;
      for (const n of this.nodes.values()) {
        if (n.kind === "yam" && n.built) builtStations += 1;
      }
      const activeNode = this.selectedNodeId ? this.nodes.get(this.selectedNodeId) : this.nodes.get("samarkand");
      if (window.game) {
        window.game.state = {
          screen: this.screen,
          score: Math.round(this.prosperity),
          lives: Math.round(this.mandate),
          silver: Math.round(this.silver),
          mandate: Math.round(this.mandate),
          season: SEASONS[this.seasonIndex],
          year: this.year,
          builtStations,
          activeCouriers: this.couriers.length,
          activeBandits: this.bandits.length,
          player: {
            x: Math.round(activeNode?.x ?? WORLD_WIDTH / 2),
            y: Math.round(activeNode?.y ?? WORLD_HEIGHT / 2)
          }
        };
      }
    }
    setPaused(p) {
      this.paused = p;
      this.syncHud();
    }
  };

  // src/main.ts
  async function boot() {
    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const yamScene = new YamScene();
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth || WORLD_WIDTH,
      height: window.innerHeight || WORLD_HEIGHT,
      backgroundColor: "#1c140e",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [yamScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      canvas?.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        yamScene.setPaused(true);
      });
      canvas?.addEventListener("webglcontextrestored", () => {
        yamScene.setPaused(false);
      });
    });
    window.game = {
      state: {
        screen: "title",
        score: 0,
        lives: 100,
        silver: 160,
        mandate: 100,
        season: "Spring",
        year: 1,
        builtStations: 3,
        activeCouriers: 0,
        activeBandits: 0,
        player: { x: 815, y: 490 }
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          yamScene.stepSimulation(dt);
        }
        yamScene.publishWindowState();
      },
      pause() {
        yamScene.setPaused(true);
      },
      resume() {
        yamScene.setPaused(false);
      },
      startGame() {
        yamScene.startGame();
      },
      restartGame() {
        yamScene.restartGame();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVhmMXhIMi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9tYXBEYXRhLnRzIiwgIi4uL3NyYy9ZYW1TY2VuZS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9odWQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgV09STERfSEVJR0hULCBXT1JMRF9XSURUSCB9IGZyb20gJy4vbWFwRGF0YSc7XG5pbXBvcnQgeyBZYW1TY2VuZSB9IGZyb20gJy4vWWFtU2NlbmUnO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlIGZvbnQgbG9hZGluZyB0aW1lb3V0XG4gICAgfVxuICB9XG5cbiAgY29uc3QgeWFtU2NlbmUgPSBuZXcgWWFtU2NlbmUoKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLXJvb3QnLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCB8fCBXT1JMRF9XSURUSCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCB8fCBXT1JMRF9IRUlHSFQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFjMTQwZScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW3lhbVNjZW5lXSxcbiAgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIGNvbnN0IGNhbnZhcyA9IGdhbWUuY2FudmFzO1xuICAgIGNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICB5YW1TY2VuZS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSk7XG4gICAgY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICAgIHlhbVNjZW5lLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIHN0YXRlOiB7XG4gICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiAxMDAsXG4gICAgICBzaWx2ZXI6IDE2MCxcbiAgICAgIG1hbmRhdGU6IDEwMCxcbiAgICAgIHNlYXNvbjogJ1NwcmluZycsXG4gICAgICB5ZWFyOiAxLFxuICAgICAgYnVpbHRTdGF0aW9uczogMyxcbiAgICAgIGFjdGl2ZUNvdXJpZXJzOiAwLFxuICAgICAgYWN0aXZlQmFuZGl0czogMCxcbiAgICAgIHBsYXllcjogeyB4OiA4MTUsIHk6IDQ5MCB9LFxuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgeWFtU2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgICAgeWFtU2NlbmUucHVibGlzaFdpbmRvd1N0YXRlKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHlhbVNjZW5lLnNldFBhdXNlZCh0cnVlKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHlhbVNjZW5lLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICB5YW1TY2VuZS5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHJlc3RhcnRHYW1lKCkge1xuICAgICAgeWFtU2NlbmUucmVzdGFydEdhbWUoKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICJpbXBvcnQgeyBNYXBFZGdlQ29uZmlnLCBNYXBOb2RlQ29uZmlnLCBSZWdpb25JZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgV09STERfV0lEVEggPSAxNjAwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IDkwMDtcblxuZXhwb3J0IGNvbnN0IEhPUlNFX1NUQU1JTkFfUkFESVVTID0gMjc1O1xuZXhwb3J0IGNvbnN0IFBST1NQRVJJVFlfR09BTCA9IDgwMDtcblxuZXhwb3J0IGNvbnN0IENPU1RTID0ge1xuICBidWlsZFN0YXRpb246IDU1LFxuICByZXN0b2NrRm9kZGVyOiAyMCxcbiAgc3Rva2VXYXJtdGg6IDIwLFxuICBkaXNwYXRjaFJlcGFpcjogMzAsXG4gIHVwZ3JhZGVTdGF0aW9uOiA3MCxcbiAgaXNzdWVQYWl6YTogMjUsXG4gIHBhdHJvbEJhbmRpdDogMjAsXG59IGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgTUFQX05PREVTOiBNYXBOb2RlQ29uZmlnW10gPSBbXG4gIC8vIDQgTWFqb3IgSW1wZXJpYWwgSHVic1xuICB7XG4gICAgaWQ6ICdrYXJha29ydW0nLFxuICAgIG5hbWU6ICdLYXJha29ydW0nLFxuICAgIHN1YnRpdGxlOiAnSW1wZXJpYWwgQ2FwaXRhbCcsXG4gICAgeDogMTQyMCxcbiAgICB5OiA0NDUsXG4gICAga2luZDogJ2NhcGl0YWwnLFxuICAgIHJlZ2lvbjogJ2Vhc3QnLFxuICAgIHN0YXJ0QnVpbHQ6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NhbWFya2FuZCcsXG4gICAgbmFtZTogJ1NhbWFya2FuZCcsXG4gICAgc3VidGl0bGU6ICdTaWxrIFJvYWQgT2FzaXMnLFxuICAgIHg6IDgxNSxcbiAgICB5OiA0OTAsXG4gICAga2luZDogJ2h1YicsXG4gICAgcmVnaW9uOiAnY2VudGVyJyxcbiAgICBzdGFydEJ1aWx0OiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0YWJyaXonLFxuICAgIG5hbWU6ICdUYWJyaXonLFxuICAgIHN1YnRpdGxlOiAnUGVyc2lhIEh1YicsXG4gICAgeDogMjE1LFxuICAgIHk6IDYzNSxcbiAgICBraW5kOiAnaHViJyxcbiAgICByZWdpb246ICd3ZXN0JyxcbiAgICBzdGFydEJ1aWx0OiB0cnVlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzYXJhaScsXG4gICAgbmFtZTogJ1NhcmFpJyxcbiAgICBzdWJ0aXRsZTogJ0Vhc3Rlcm4gRXVyb3BlIEh1YicsXG4gICAgeDogMjA1LFxuICAgIHk6IDIyNSxcbiAgICBraW5kOiAnaHViJyxcbiAgICByZWdpb246ICd3ZXN0JyxcbiAgICBzdGFydEJ1aWx0OiB0cnVlLFxuICB9LFxuXG4gIC8vIEVhc3Rlcm4gU3RlcHBlIENvcnJpZG9yIChLYXJha29ydW0gPC0+IFNhbWFya2FuZClcbiAge1xuICAgIGlkOiAnb3JraG9uJyxcbiAgICBuYW1lOiAnT3JraG9uIENyb3NzaW5nJyxcbiAgICBzdWJ0aXRsZTogJ0Vhc3QgU3RlcHBlIFlhbScsXG4gICAgeDogMTIxNSxcbiAgICB5OiA0MjUsXG4gICAga2luZDogJ3lhbScsXG4gICAgcmVnaW9uOiAnZWFzdCcsXG4gICAgc3RhcnRCdWlsdDogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZHp1bmdhcmlhJyxcbiAgICBuYW1lOiAnRHp1bmdhcmlhIFBhc3MnLFxuICAgIHN1YnRpdGxlOiAnSGlnaGxhbmQgUmVsYXkgU2l0ZScsXG4gICAgeDogMTAxNSxcbiAgICB5OiA0NTUsXG4gICAga2luZDogJ3lhbScsXG4gICAgcmVnaW9uOiAnZWFzdCcsXG4gICAgc3RhcnRCdWlsdDogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RpYW5zaGFuJyxcbiAgICBuYW1lOiAnVGlhbiBTaGFuIFBvc3QnLFxuICAgIHN1YnRpdGxlOiAnU291dGhlcm4gQnlwYXNzJyxcbiAgICB4OiAxMTEwLFxuICAgIHk6IDYxNSxcbiAgICBraW5kOiAneWFtJyxcbiAgICByZWdpb246ICdlYXN0JyxcbiAgICBzdGFydEJ1aWx0OiBmYWxzZSxcbiAgfSxcblxuICAvLyBOb3J0aHdlc3Rlcm4gQ29ycmlkb3IgKFNhbWFya2FuZCA8LT4gU2FyYWkpXG4gIHtcbiAgICBpZDogJ3N5cmRhcnlhJyxcbiAgICBuYW1lOiAnU3lyIERhcnlhIEZvcmQnLFxuICAgIHN1YnRpdGxlOiAnUml2ZXIgUmVsYXkgWWFtJyxcbiAgICB4OiA2MTUsXG4gICAgeTogMzc1LFxuICAgIGtpbmQ6ICd5YW0nLFxuICAgIHJlZ2lvbjogJ2NlbnRlcicsXG4gICAgc3RhcnRCdWlsdDogdHJ1ZSxcbiAgfSxcbiAge1xuICAgIGlkOiAna2lwY2hhaycsXG4gICAgbmFtZTogJ0tpcGNoYWsgU3RlcHBlJyxcbiAgICBzdWJ0aXRsZTogJ1dlc3Rlcm4gUGxhaW5zIFNpdGUnLFxuICAgIHg6IDQxMCxcbiAgICB5OiAyOTUsXG4gICAga2luZDogJ3lhbScsXG4gICAgcmVnaW9uOiAnd2VzdCcsXG4gICAgc3RhcnRCdWlsdDogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3VyYWxwb3N0JyxcbiAgICBuYW1lOiAnVXJhbCBSaXZlciBQb3N0JyxcbiAgICBzdWJ0aXRsZTogJ05vcnRoZXJuIEZyb250aWVyIFNpdGUnLFxuICAgIHg6IDUyMCxcbiAgICB5OiAxOTUsXG4gICAga2luZDogJ3lhbScsXG4gICAgcmVnaW9uOiAnd2VzdCcsXG4gICAgc3RhcnRCdWlsdDogZmFsc2UsXG4gIH0sXG5cbiAgLy8gU291dGh3ZXN0ZXJuIFNpbGsgUm9hZCBDb3JyaWRvciAoU2FtYXJrYW5kIDwtPiBUYWJyaXopXG4gIHtcbiAgICBpZDogJ2FtdWRhcnlhJyxcbiAgICBuYW1lOiAnQW11IERhcnlhIE9hc2lzJyxcbiAgICBzdWJ0aXRsZTogJ09hc2lzIFJlbGF5IFlhbScsXG4gICAgeDogNjE1LFxuICAgIHk6IDYxMCxcbiAgICBraW5kOiAneWFtJyxcbiAgICByZWdpb246ICdjZW50ZXInLFxuICAgIHN0YXJ0QnVpbHQ6IHRydWUsXG4gIH0sXG4gIHtcbiAgICBpZDogJ21lcnYnLFxuICAgIG5hbWU6ICdNZXJ2IENhcmF2YW5zZXJhaScsXG4gICAgc3VidGl0bGU6ICdEZXNlcnQgU2lsayBTaXRlJyxcbiAgICB4OiA0MTUsXG4gICAgeTogNjI1LFxuICAgIGtpbmQ6ICd5YW0nLFxuICAgIHJlZ2lvbjogJ3dlc3QnLFxuICAgIHN0YXJ0QnVpbHQ6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXNwaWFuJyxcbiAgICBuYW1lOiAnQ2FzcGlhbiBHYXRlJyxcbiAgICBzdWJ0aXRsZTogJ0Nyb3NzLVN0ZXBwZSBMaW5rJyxcbiAgICB4OiAzNDUsXG4gICAgeTogNDg1LFxuICAgIGtpbmQ6ICd5YW0nLFxuICAgIHJlZ2lvbjogJ3dlc3QnLFxuICAgIHN0YXJ0QnVpbHQ6IGZhbHNlLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IE1BUF9FREdFUzogTWFwRWRnZUNvbmZpZ1tdID0gW1xuICAvLyBFYXN0IGNvcnJpZG9yXG4gIHsgZnJvbTogJ2thcmFrb3J1bScsIHRvOiAnb3JraG9uJyB9LFxuICB7IGZyb206ICdvcmtob24nLCB0bzogJ2R6dW5nYXJpYScgfSxcbiAgeyBmcm9tOiAnZHp1bmdhcmlhJywgdG86ICdzYW1hcmthbmQnIH0sXG4gIHsgZnJvbTogJ29ya2hvbicsIHRvOiAndGlhbnNoYW4nIH0sXG4gIHsgZnJvbTogJ3RpYW5zaGFuJywgdG86ICdzYW1hcmthbmQnIH0sXG5cbiAgLy8gTm9ydGh3ZXN0IGNvcnJpZG9yXG4gIHsgZnJvbTogJ3NhbWFya2FuZCcsIHRvOiAnc3lyZGFyeWEnIH0sXG4gIHsgZnJvbTogJ3N5cmRhcnlhJywgdG86ICdraXBjaGFrJyB9LFxuICB7IGZyb206ICdraXBjaGFrJywgdG86ICdzYXJhaScgfSxcbiAgeyBmcm9tOiAnc3lyZGFyeWEnLCB0bzogJ3VyYWxwb3N0JyB9LFxuICB7IGZyb206ICd1cmFscG9zdCcsIHRvOiAnc2FyYWknIH0sXG5cbiAgLy8gU291dGh3ZXN0IGNvcnJpZG9yXG4gIHsgZnJvbTogJ3NhbWFya2FuZCcsIHRvOiAnYW11ZGFyeWEnIH0sXG4gIHsgZnJvbTogJ2FtdWRhcnlhJywgdG86ICdtZXJ2JyB9LFxuICB7IGZyb206ICdtZXJ2JywgdG86ICd0YWJyaXonIH0sXG5cbiAgLy8gQ3Jvc3Mtc3RlcHBlIGxpbmtzXG4gIHsgZnJvbTogJ2tpcGNoYWsnLCB0bzogJ2Nhc3BpYW4nIH0sXG4gIHsgZnJvbTogJ21lcnYnLCB0bzogJ2Nhc3BpYW4nIH0sXG4gIHsgZnJvbTogJ2Nhc3BpYW4nLCB0bzogJ3RhYnJpeicgfSxcbiAgeyBmcm9tOiAnY2FzcGlhbicsIHRvOiAnc2FyYWknIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUkVHSU9OX0NFTlRFUlM6IFJlY29yZDxSZWdpb25JZCwgeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgbmFtZTogc3RyaW5nIH0+ID0ge1xuICB3ZXN0OiB7IHg6IDM1MCwgeTogNDU1LCBuYW1lOiAnV2VzdGVybiBTdGVwcGUnIH0sXG4gIGNlbnRlcjogeyB4OiA3NjAsIHk6IDQ4NSwgbmFtZTogJ0NlbnRyYWwgT2FzaXMnIH0sXG4gIGVhc3Q6IHsgeDogMTE4NSwgeTogNDcwLCBuYW1lOiAnRWFzdGVybiBIaWdobGFuZHMnIH0sXG59O1xuXG5leHBvcnQgZnVuY3Rpb24gYnVpbGRBZGphY2VuY3koKTogTWFwPHN0cmluZywgc3RyaW5nW10+IHtcbiAgY29uc3QgYWRqID0gbmV3IE1hcDxzdHJpbmcsIHN0cmluZ1tdPigpO1xuICBmb3IgKGNvbnN0IG4gb2YgTUFQX05PREVTKSB7XG4gICAgYWRqLnNldChuLmlkLCBbXSk7XG4gIH1cbiAgZm9yIChjb25zdCBlIG9mIE1BUF9FREdFUykge1xuICAgIGFkai5nZXQoZS5mcm9tKT8ucHVzaChlLnRvKTtcbiAgICBhZGouZ2V0KGUudG8pPy5wdXNoKGUuZnJvbSk7XG4gIH1cbiAgcmV0dXJuIGFkajtcbn1cblxuLyoqXG4gKiBTaG9ydGVzdC1wYXRoIHJvdXRpbmcgdGhhdCBwcmVmZXJzIGJ1aWx0IFlhbSBzdGF0aW9ucyB3aXRoIGZvZGRlcixcbiAqIHdoaWxlIHN0aWxsIGFsbG93aW5nIHBhc3NhZ2UgdGhyb3VnaCB1bmJ1aWx0IHNpdGVzIGF0IGhpZ2hlciBjb3N0LlxuICovXG5leHBvcnQgZnVuY3Rpb24gZmluZEJlc3RQYXRoKFxuICBzdGFydElkOiBzdHJpbmcsXG4gIGVuZElkOiBzdHJpbmcsXG4gIG5vZGVzOiBNYXA8c3RyaW5nLCB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBidWlsdDogYm9vbGVhbjsgZm9kZGVyOiBudW1iZXI7IHdhcm10aDogbnVtYmVyOyBraW5kOiBzdHJpbmcgfT4sXG4gIGFkajogTWFwPHN0cmluZywgc3RyaW5nW10+LFxuKTogc3RyaW5nW10ge1xuICBjb25zdCBkaXN0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcbiAgY29uc3QgcHJldiA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmcgfCBudWxsPigpO1xuICBjb25zdCB2aXNpdGVkID0gbmV3IFNldDxzdHJpbmc+KCk7XG5cbiAgZm9yIChjb25zdCBpZCBvZiBub2Rlcy5rZXlzKCkpIHtcbiAgICBkaXN0LnNldChpZCwgSW5maW5pdHkpO1xuICAgIHByZXYuc2V0KGlkLCBudWxsKTtcbiAgfVxuICBkaXN0LnNldChzdGFydElkLCAwKTtcblxuICB3aGlsZSAodmlzaXRlZC5zaXplIDwgbm9kZXMuc2l6ZSkge1xuICAgIGxldCB1OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgW2lkLCBkXSBvZiBkaXN0LmVudHJpZXMoKSkge1xuICAgICAgaWYgKCF2aXNpdGVkLmhhcyhpZCkgJiYgZCA8IGJlc3QpIHtcbiAgICAgICAgYmVzdCA9IGQ7XG4gICAgICAgIHUgPSBpZDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKCF1IHx8IHUgPT09IGVuZElkKSBicmVhaztcbiAgICB2aXNpdGVkLmFkZCh1KTtcblxuICAgIGNvbnN0IG5vZGVVID0gbm9kZXMuZ2V0KHUpITtcbiAgICBjb25zdCBuZWlnaGJvcnMgPSBhZGouZ2V0KHUpID8/IFtdO1xuICAgIGZvciAoY29uc3QgdiBvZiBuZWlnaGJvcnMpIHtcbiAgICAgIGlmICh2aXNpdGVkLmhhcyh2KSkgY29udGludWU7XG4gICAgICBjb25zdCBub2RlViA9IG5vZGVzLmdldCh2KSE7XG4gICAgICBjb25zdCBzZWdMZW4gPSBNYXRoLmh5cG90KG5vZGVWLnggLSBub2RlVS54LCBub2RlVi55IC0gbm9kZVUueSk7XG4gICAgICBsZXQgd2VpZ2h0ID0gc2VnTGVuO1xuICAgICAgaWYgKHYgIT09IGVuZElkICYmIG5vZGVWLmtpbmQgPT09ICd5YW0nKSB7XG4gICAgICAgIGlmICghbm9kZVYuYnVpbHQpIHdlaWdodCAqPSAxLjY1O1xuICAgICAgICBlbHNlIGlmIChub2RlVi5mb2RkZXIgPCAxNSB8fCBub2RlVi53YXJtdGggPCAxNSkgd2VpZ2h0ICo9IDEuMzU7XG4gICAgICB9XG4gICAgICBjb25zdCBhbHQgPSBiZXN0ICsgd2VpZ2h0O1xuICAgICAgaWYgKGFsdCA8IChkaXN0LmdldCh2KSA/PyBJbmZpbml0eSkpIHtcbiAgICAgICAgZGlzdC5zZXQodiwgYWx0KTtcbiAgICAgICAgcHJldi5zZXQodiwgdSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgcGF0aDogc3RyaW5nW10gPSBbXTtcbiAgbGV0IGN1cjogc3RyaW5nIHwgbnVsbCA9IGVuZElkO1xuICB3aGlsZSAoY3VyKSB7XG4gICAgcGF0aC51bnNoaWZ0KGN1cik7XG4gICAgY3VyID0gcHJldi5nZXQoY3VyKSA/PyBudWxsO1xuICB9XG4gIHJldHVybiBwYXRoWzBdID09PSBzdGFydElkID8gcGF0aCA6IFtzdGFydElkLCBlbmRJZF07XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgaW5pdEF1ZGlvLCBwbGF5U2Z4LCBzb3VuZCB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vaHVkJztcbmltcG9ydCB7XG4gIGJ1aWxkQWRqYWNlbmN5LFxuICBDT1NUUyxcbiAgZmluZEJlc3RQYXRoLFxuICBIT1JTRV9TVEFNSU5BX1JBRElVUyxcbiAgTUFQX0VER0VTLFxuICBNQVBfTk9ERVMsXG4gIFBST1NQRVJJVFlfR09BTCxcbiAgUkVHSU9OX0NFTlRFUlMsXG4gIFdPUkxEX0hFSUdIVCxcbiAgV09STERfV0lEVEgsXG59IGZyb20gJy4vbWFwRGF0YSc7XG5pbXBvcnQge1xuICBCYW5kaXRFbnRpdHksXG4gIEJsaXp6YXJkU3RhdGUsXG4gIENvdXJpZXJFbnRpdHksXG4gIERpc3BhdGNoVHlwZSxcbiAgR2FtZVNjcmVlbixcbiAgSHVkU25hcHNob3QsXG4gIFJlZ2lvbklkLFxuICBSZXBhaXJDcmV3RW50aXR5LFxuICBTZWFzb25OYW1lLFxuICBTdGF0aW9uU3RhdGUsXG59IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTRUFTT05TOiBTZWFzb25OYW1lW10gPSBbJ1NwcmluZycsICdTdW1tZXInLCAnQXV0dW1uJywgJ1dpbnRlciddO1xuY29uc3QgU0VBU09OX0RVUkFUSU9OID0gMzI7IC8vIHNlY29uZHMgcGVyIHNlYXNvblxuXG5pbnRlcmZhY2UgTm9kZVZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHNpdGVSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGJhcnM6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICB3YXJuVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBDb3VyaWVyVmlzdWFsIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBiYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG59XG5cbmludGVyZmFjZSBEdXN0UHVmZiB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICByOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBTbm93Rmxha2Uge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgc2l6ZTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgWWFtU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHByaXZhdGUgc2lsdmVyID0gMTYwO1xuICBwcml2YXRlIHByb3NwZXJpdHkgPSAwO1xuICBwcml2YXRlIG1hbmRhdGUgPSAxMDA7XG4gIHByaXZhdGUgc2Vhc29uSW5kZXggPSAwO1xuICBwcml2YXRlIHllYXIgPSAxO1xuICBwcml2YXRlIHNlYXNvblRpbWVyID0gMDtcbiAgcHJpdmF0ZSBkZWxpdmVyZWRDb3VudCA9IDA7XG4gIHByaXZhdGUgbWlzc2VkQ291bnQgPSAwO1xuICBwcml2YXRlIHBhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHNwZWVkTXVsdGlwbGllciA9IDE7XG4gIHByaXZhdGUgdHV0b3JpYWxTdGVwID0gMDtcbiAgcHJpdmF0ZSBlbmRsZXNzTW9kZSA9IGZhbHNlO1xuXG4gIHByaXZhdGUgbm9kZXMgPSBuZXcgTWFwPHN0cmluZywgU3RhdGlvblN0YXRlPigpO1xuICBwcml2YXRlIGFkamFjZW5jeSA9IGJ1aWxkQWRqYWNlbmN5KCk7XG4gIHByaXZhdGUgY291cmllcnM6IENvdXJpZXJFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIHJlcGFpckNyZXdzOiBSZXBhaXJDcmV3RW50aXR5W10gPSBbXTtcbiAgcHJpdmF0ZSBiYW5kaXRzOiBCYW5kaXRFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIGJsaXp6YXJkOiBCbGl6emFyZFN0YXRlID0ge1xuICAgIGFjdGl2ZTogZmFsc2UsXG4gICAgcmVnaW9uOiAnZWFzdCcsXG4gICAgeDogMTE4NSxcbiAgICB5OiA0NzAsXG4gICAgcmFkaXVzOiAzMTAsXG4gICAgdGltZUxlZnQ6IDAsXG4gICAgZHVyYXRpb246IDE0LFxuICB9O1xuXG4gIHByaXZhdGUgc2VsZWN0ZWROb2RlSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGhvdmVyZWROb2RlSWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNlbGVjdGVkQmFuZGl0SWQ6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgbmV4dENvdXJpZXJJZCA9IDE7XG4gIHByaXZhdGUgbmV4dENyZXdJZCA9IDE7XG4gIHByaXZhdGUgbmV4dEJhbmRpdElkID0gMTtcbiAgcHJpdmF0ZSBkaXNwYXRjaFNwYXduVGltZXIgPSAyLjA7XG4gIHByaXZhdGUgYmFuZGl0U3Bhd25UaW1lciA9IDE4LjA7XG4gIHByaXZhdGUgYmxpenphcmRDb29sZG93biA9IDE0LjA7XG4gIHByaXZhdGUgZHVzdFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBodWRTeW5jVGltZXIgPSAwO1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG5cbiAgLy8gRGlzcGxheSBvYmplY3RzIHJlY3JlYXRlZCBlYWNoIGNyZWF0ZSgpXG4gIHByaXZhdGUgcm9hZEdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByYW5nZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwYXJ0aWNsZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3ZWF0aGVyR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIG5vZGVWaXN1YWxzID0gbmV3IE1hcDxzdHJpbmcsIE5vZGVWaXN1YWw+KCk7XG4gIHByaXZhdGUgY291cmllclZpc3VhbHMgPSBuZXcgTWFwPHN0cmluZywgQ291cmllclZpc3VhbD4oKTtcbiAgcHJpdmF0ZSBjcmV3VmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgYmFuZGl0VmlzdWFscyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyPigpO1xuICBwcml2YXRlIGR1c3RQdWZmczogRHVzdFB1ZmZbXSA9IFtdO1xuICBwcml2YXRlIHNub3dGbGFrZXM6IFNub3dGbGFrZVtdID0gW107XG5cbiAgcHJpdmF0ZSBodWQhOiBIdWRDb250cm9sbGVyO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnWWFtU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzdGVwcGVfbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9zdGVwcGVfbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnaHViX2NhcGl0YWwnLCAnYXNzZXRzL3Nwcml0ZXMvaHViX2NhcGl0YWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdodWJfY2l0eScsICdhc3NldHMvc3ByaXRlcy9odWJfY2l0eS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3lhbV9zdGF0aW9uJywgJ2Fzc2V0cy9zcHJpdGVzL3lhbV9zdGF0aW9uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY291cmllcl9yaWRlcicsICdhc3NldHMvc3ByaXRlcy9jb3VyaWVyX3JpZGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FyYXZhbl93YWdvbicsICdhc3NldHMvc3ByaXRlcy9jYXJhdmFuX3dhZ29uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmVwYWlyX2NyZXcnLCAnYXNzZXRzL3Nwcml0ZXMvcmVwYWlyX2NyZXcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiYW5kaXRfcmFpZGVyJywgJ2Fzc2V0cy9zcHJpdGVzL2JhbmRpdF9yYWlkZXIucG5nJyk7XG4gIH1cblxuICBwdWJsaWMgaW5pdCgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0U2ltdWxhdGlvbigndGl0bGUnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5ub2RlVmlzdWFscy5jbGVhcigpO1xuICAgIHRoaXMuY291cmllclZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmNyZXdWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5iYW5kaXRWaXN1YWxzLmNsZWFyKCk7XG4gICAgdGhpcy5kdXN0UHVmZnMgPSBbXTtcbiAgICB0aGlzLnNub3dGbGFrZXMgPSBBcnJheS5mcm9tKHsgbGVuZ3RoOiA3NSB9LCAoKSA9PiAoe1xuICAgICAgeDogTWF0aC5yYW5kb20oKSAqIFdPUkxEX1dJRFRILFxuICAgICAgeTogTWF0aC5yYW5kb20oKSAqIFdPUkxEX0hFSUdIVCxcbiAgICAgIHZ4OiAtOTUgLSBNYXRoLnJhbmRvbSgpICogNjUsXG4gICAgICB2eTogNDUgKyBNYXRoLnJhbmRvbSgpICogNDAsXG4gICAgICBzaXplOiAyICsgTWF0aC5yYW5kb20oKSAqIDIuNSxcbiAgICB9KSk7XG5cbiAgICAvLyBTdGVwcGUgcGFub3JhbWEgYmFja2Ryb3BcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmltYWdlKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMiwgJ3N0ZXBwZV9tYXAnKTtcbiAgICBiZy5zZXREaXNwbGF5U2l6ZShXT1JMRF9XSURUSCwgV09STERfSEVJR0hUKTtcbiAgICBiZy5zZXREZXB0aCgwKTtcblxuICAgIC8vIFN1YnRsZSB3YXJtIGNhcnRvZ3JhcGhpYyB2aWduZXR0ZSBib3JkZXJcbiAgICBjb25zdCBib3JkZXIgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEpO1xuICAgIGJvcmRlci5saW5lU3R5bGUoNCwgMHg2YjRhMjYsIDAuNTUpO1xuICAgIGJvcmRlci5zdHJva2VSZWN0KDQsIDQsIFdPUkxEX1dJRFRIIC0gOCwgV09STERfSEVJR0hUIC0gOCk7XG5cbiAgICAvLyBSb2FkLCByYW5nZSwgYW5kIGR1c3QgbGF5ZXJzXG4gICAgdGhpcy5yb2FkR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLnJhbmdlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLnBhcnRpY2xlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIENyZWF0ZSBpbnRlcmFjdGl2ZSBtYXAgbm9kZXNcbiAgICB0aGlzLmNyZWF0ZU5vZGVWaXN1YWxzKCk7XG5cbiAgICAvLyBXZWF0aGVyIG92ZXJsYXkgbGF5ZXJcbiAgICB0aGlzLndlYXRoZXJHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDMwKTtcblxuICAgIC8vIENsaWNrIGVtcHR5IHN0ZXBwZSB0byBjbGVhciBzZWxlY3Rpb25cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChfcHRyOiBQaGFzZXIuSW5wdXQuUG9pbnRlciwgY3VycmVudGx5T3ZlcjogUGhhc2VyLkdhbWVPYmplY3RzLkdhbWVPYmplY3RbXSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmIChjdXJyZW50bHlPdmVyLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICB0aGlzLnNlbGVjdGVkTm9kZUlkID0gbnVsbDtcbiAgICAgICAgdGhpcy5zZWxlY3RlZEJhbmRpdElkID0gbnVsbDtcbiAgICAgICAgdGhpcy5zeW5jSHVkKCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBCaW5kIEhVRCBvbmNlXG4gICAgaWYgKCF0aGlzLmh1ZCkge1xuICAgICAgdGhpcy5odWQgPSBuZXcgSHVkQ29udHJvbGxlcih7XG4gICAgICAgIG9uU3RhcnQ6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICAgIG9uUmVzdGFydDogKCkgPT4gdGhpcy5yZXN0YXJ0R2FtZSgpLFxuICAgICAgICBvbkNvbnRpbnVlRW5kbGVzczogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuZW5kbGVzc01vZGUgPSB0cnVlO1xuICAgICAgICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICAgICAgcGxheVNmeCgnY2xpY2snLCAwLjUpO1xuICAgICAgICAgIHRoaXMuc3luY0h1ZCgpO1xuICAgICAgICB9LFxuICAgICAgICBvblRvZ2dsZVBhdXNlOiAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5wYXVzZWQgPSAhdGhpcy5wYXVzZWQ7XG4gICAgICAgICAgcGxheVNmeCgnY2xpY2snLCAwLjQ1KTtcbiAgICAgICAgICB0aGlzLnN5bmNIdWQoKTtcbiAgICAgICAgfSxcbiAgICAgICAgb25Ub2dnbGVTcGVlZDogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gdGhpcy5zcGVlZE11bHRpcGxpZXIgPT09IDEgPyAyIDogMTtcbiAgICAgICAgICBwbGF5U2Z4KCdjbGljaycsIDAuNDUpO1xuICAgICAgICAgIHRoaXMuc3luY0h1ZCgpO1xuICAgICAgICB9LFxuICAgICAgICBvblRvZ2dsZU11dGU6ICgpID0+IHtcbiAgICAgICAgICBzb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICAgICAgdGhpcy5zeW5jSHVkKCk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uRGlzbWlzc0hpbnQ6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDM7XG4gICAgICAgICAgcGxheVNmeCgnY2xpY2snLCAwLjM1KTtcbiAgICAgICAgfSxcbiAgICAgICAgb25DbG9zZUluc3BlY3RvcjogKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBudWxsO1xuICAgICAgICAgIHRoaXMuc2VsZWN0ZWRCYW5kaXRJZCA9IG51bGw7XG4gICAgICAgICAgdGhpcy5zeW5jSHVkKCk7XG4gICAgICAgIH0sXG4gICAgICAgIG9uQnVpbGRTdGF0aW9uOiAoaWQpID0+IHRoaXMuYnVpbGRTdGF0aW9uKGlkKSxcbiAgICAgICAgb25SZXN0b2NrRm9kZGVyOiAoaWQpID0+IHRoaXMucmVzdG9ja0ZvZGRlcihpZCksXG4gICAgICAgIG9uU3Rva2VXYXJtdGg6IChpZCkgPT4gdGhpcy5zdG9rZVdhcm10aChpZCksXG4gICAgICAgIG9uRGlzcGF0Y2hSZXBhaXI6IChpZCkgPT4gdGhpcy5kaXNwYXRjaFJlcGFpckNyZXcoaWQpLFxuICAgICAgICBvblVwZ3JhZGVTdGF0aW9uOiAoaWQpID0+IHRoaXMudXBncmFkZVN0YXRpb24oaWQpLFxuICAgICAgICBvbklzc3VlUGFpemE6IChjaWQpID0+IHRoaXMuaXNzdWVQYWl6YShjaWQpLFxuICAgICAgICBvbkZvY3VzQ291cmllcjogKGNpZCkgPT4gdGhpcy5mb2N1c0NvdXJpZXIoY2lkKSxcbiAgICAgICAgb25QYXRyb2xCYW5kaXQ6IChiaWQpID0+IHRoaXMucGF0cm9sQmFuZGl0KGJpZCksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHNcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1TUEFDRScsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gIXRoaXMucGF1c2VkO1xuICAgICAgICB0aGlzLnN5bmNIdWQoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1FTlRFUicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIHRoaXMuaGFuZGxlUmVzaXplKHRoaXMuc2NhbGUuZ2FtZVNpemUpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuaGFuZGxlUmVzaXplLCB0aGlzKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmhhbmRsZVJlc2l6ZSwgdGhpcyk7XG4gICAgfSk7XG5cbiAgICAvLyBTcGF3biAyIGFtYmllbnQgY291cmllcnMgc28gdGhlIHRpdGxlIHNjcmVlbiBpcyBhbGl2ZSB3aXRoIG1vdGlvblxuICAgIHRoaXMuc3Bhd25EaXNwYXRjaCgnZGVjcmVlJywgJ2thcmFrb3J1bScsICdzYW1hcmthbmQnKTtcbiAgICB0aGlzLnNwYXduRGlzcGF0Y2goJ2NhcmF2YW4nLCAndGFicml6JywgJ3NhbWFya2FuZCcpO1xuXG4gICAgdGhpcy5kcmF3Um9hZHMoKTtcbiAgICB0aGlzLnN5bmNIdWQoKTtcbiAgICB0aGlzLnB1Ymxpc2hXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXNpemUoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXM/Lm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjb25zdCB3ID0gTWF0aC5tYXgoMSwgZ2FtZVNpemUud2lkdGgpO1xuICAgIGNvbnN0IGggPSBNYXRoLm1heCgxLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIGNvbnN0IHpvb20gPSBNYXRoLm1pbih3IC8gV09STERfV0lEVEgsIGggLyBXT1JMRF9IRUlHSFQpO1xuICAgIGNhbS5zZXRab29tKHpvb20pO1xuICAgIGNhbS5jZW50ZXJPbihXT1JMRF9XSURUSCAvIDIsIFdPUkxEX0hFSUdIVCAvIDIpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNldFNpbXVsYXRpb24odGFyZ2V0U2NyZWVuOiBHYW1lU2NyZWVuKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSB0YXJnZXRTY3JlZW47XG4gICAgdGhpcy5zaWx2ZXIgPSAxNjA7XG4gICAgdGhpcy5wcm9zcGVyaXR5ID0gMDtcbiAgICB0aGlzLm1hbmRhdGUgPSAxMDA7XG4gICAgdGhpcy5zZWFzb25JbmRleCA9IDA7XG4gICAgdGhpcy55ZWFyID0gMTtcbiAgICB0aGlzLnNlYXNvblRpbWVyID0gMDtcbiAgICB0aGlzLmRlbGl2ZXJlZENvdW50ID0gMDtcbiAgICB0aGlzLm1pc3NlZENvdW50ID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWRNdWx0aXBsaWVyID0gMTtcbiAgICB0aGlzLnR1dG9yaWFsU3RlcCA9IDA7XG4gICAgdGhpcy5lbmRsZXNzTW9kZSA9IGZhbHNlO1xuICAgIHRoaXMuc2VsZWN0ZWROb2RlSWQgPSBudWxsO1xuICAgIHRoaXMuaG92ZXJlZE5vZGVJZCA9IG51bGw7XG4gICAgdGhpcy5zZWxlY3RlZEJhbmRpdElkID0gbnVsbDtcbiAgICB0aGlzLmRpc3BhdGNoU3Bhd25UaW1lciA9IDIuNTtcbiAgICB0aGlzLmJhbmRpdFNwYXduVGltZXIgPSAxOC4wO1xuICAgIHRoaXMuYmxpenphcmRDb29sZG93biA9IDE0LjA7XG4gICAgdGhpcy5ibGl6emFyZC5hY3RpdmUgPSBmYWxzZTtcblxuICAgIHRoaXMubm9kZXMuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IGNmZyBvZiBNQVBfTk9ERVMpIHtcbiAgICAgIGNvbnN0IGJ1aWx0ID0gQm9vbGVhbihjZmcuc3RhcnRCdWlsdCk7XG4gICAgICB0aGlzLm5vZGVzLnNldChjZmcuaWQsIHtcbiAgICAgICAgaWQ6IGNmZy5pZCxcbiAgICAgICAgbmFtZTogY2ZnLm5hbWUsXG4gICAgICAgIHN1YnRpdGxlOiBjZmcuc3VidGl0bGUsXG4gICAgICAgIHg6IGNmZy54LFxuICAgICAgICB5OiBjZmcueSxcbiAgICAgICAga2luZDogY2ZnLmtpbmQsXG4gICAgICAgIHJlZ2lvbjogY2ZnLnJlZ2lvbixcbiAgICAgICAgYnVpbHQsXG4gICAgICAgIGxldmVsOiAxLFxuICAgICAgICBmb2RkZXI6IGJ1aWx0ID8gMTAwIDogMCxcbiAgICAgICAgbWF4Rm9kZGVyOiAxMDAsXG4gICAgICAgIHdhcm10aDogYnVpbHQgPyAxMDAgOiAwLFxuICAgICAgICB1bmRlckJsaXp6YXJkOiBmYWxzZSxcbiAgICAgICAgcmVwYWlySW5jb21pbmc6IGZhbHNlLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5jb3VyaWVycyA9IFtdO1xuICAgIHRoaXMucmVwYWlyQ3Jld3MgPSBbXTtcbiAgICB0aGlzLmJhbmRpdHMgPSBbXTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdm9pZCBpbml0QXVkaW8oKTtcbiAgICBwbGF5U2Z4KCdkZWNyZWUnLCAwLjY1KTtcbiAgICB0aGlzLmNsZWFyRHluYW1pY1Zpc3VhbHMoKTtcbiAgICB0aGlzLnJlc2V0U2ltdWxhdGlvbigncGxheWluZycpO1xuICAgIHRoaXMuaHVkPy5yZXNldFR1dG9yaWFsVmlzaWJpbGl0eSgpO1xuXG4gICAgLy8gT3BlbmluZyBkaXNwYXRjaGVzOiBvbmUgZGVjcmVlIGZyb20gS2FyYWtvcnVtIC0+IFNhcmFpLCBvbmUgY2FyYXZhbiBUYWJyaXogLT4gS2FyYWtvcnVtXG4gICAgdGhpcy5zcGF3bkRpc3BhdGNoKCdkZWNyZWUnLCAna2FyYWtvcnVtJywgJ3NhcmFpJyk7XG4gICAgdGhpcy5zcGF3bkRpc3BhdGNoKCdjYXJhdmFuJywgJ3RhYnJpeicsICdzYW1hcmthbmQnKTtcbiAgICB0aGlzLnNlbGVjdGVkTm9kZUlkID0gJ2R6dW5nYXJpYSc7IC8vIHByZS1oaWdobGlnaHQgRHp1bmdhcmlhIFBhc3MgZm9yIGluc3RhbnQgZmlyc3QgYWN0aW9uIVxuXG4gICAgdGhpcy5yZWZyZXNoQWxsTm9kZVZpc3VhbHMoKTtcbiAgICB0aGlzLmRyYXdSb2FkcygpO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuICAgIHRoaXMucHVibGlzaFdpbmRvd1N0YXRlKCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xlYXJEeW5hbWljVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHYgb2YgdGhpcy5jb3VyaWVyVmlzdWFscy52YWx1ZXMoKSkgdi5jb250YWluZXIuZGVzdHJveSgpO1xuICAgIHRoaXMuY291cmllclZpc3VhbHMuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IHYgb2YgdGhpcy5jcmV3VmlzdWFscy52YWx1ZXMoKSkgdi5kZXN0cm95KCk7XG4gICAgdGhpcy5jcmV3VmlzdWFscy5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgdiBvZiB0aGlzLmJhbmRpdFZpc3VhbHMudmFsdWVzKCkpIHYuZGVzdHJveSgpO1xuICAgIHRoaXMuYmFuZGl0VmlzdWFscy5jbGVhcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVOb2RlVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5ub2Rlcy52YWx1ZXMoKSkge1xuICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKG5vZGUueCwgbm9kZS55KS5zZXREZXB0aCgxMCk7XG4gICAgICBjb25zdCBzaXRlUmluZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG5cbiAgICAgIGNvbnN0IHRleEtleSA9XG4gICAgICAgIG5vZGUua2luZCA9PT0gJ2NhcGl0YWwnID8gJ2h1Yl9jYXBpdGFsJyA6IG5vZGUua2luZCA9PT0gJ2h1YicgPyAnaHViX2NpdHknIDogJ3lhbV9zdGF0aW9uJztcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsIHRleEtleSk7XG4gICAgICBjb25zdCB0YXJnZXRTaXplID0gbm9kZS5raW5kID09PSAnY2FwaXRhbCcgPyA5OCA6IG5vZGUua2luZCA9PT0gJ2h1YicgPyA4NiA6IDcwO1xuICAgICAgc3ByaXRlLnNldERpc3BsYXlTaXplKHRhcmdldFNpemUsIHRhcmdldFNpemUpO1xuXG4gICAgICBjb25zdCBiYXJzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCB0YXJnZXRTaXplICogMC41MiArIDgsIG5vZGUubmFtZSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBub2RlLmtpbmQgPT09ICd5YW0nID8gJzE1cHgnIDogJzE4cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiBub2RlLmtpbmQgPT09ICd5YW0nID8gJyNmZmYyZDInIDogJyNmZmUyOGEnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjgsIDE4LCAxMCwgMC43OCknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMCk7XG5cbiAgICAgIGNvbnN0IHdhcm5UZXh0ID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgLXRhcmdldFNpemUgKiAwLjU2IC0gMTAsICcnLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjRlMCcsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxNzYsIDM4LCAyOCwgMC45MiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgICBjb250YWluZXIuYWRkKFtzaXRlUmluZywgc3ByaXRlLCBiYXJzLCBsYWJlbCwgd2FyblRleHRdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRTaXplKHRhcmdldFNpemUgKyAxOCwgdGFyZ2V0U2l6ZSArIDE4KTtcbiAgICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuaG92ZXJlZE5vZGVJZCA9IG5vZGUuaWQ7XG4gICAgICB9KTtcbiAgICAgIGNvbnRhaW5lci5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuaG92ZXJlZE5vZGVJZCA9PT0gbm9kZS5pZCkgdGhpcy5ob3ZlcmVkTm9kZUlkID0gbnVsbDtcbiAgICAgIH0pO1xuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgICAgdGhpcy5zZWxlY3RlZEJhbmRpdElkID0gbnVsbDtcbiAgICAgICAgdGhpcy5zZWxlY3RlZE5vZGVJZCA9IG5vZGUuaWQ7XG4gICAgICAgIHBsYXlTZngoJ2NsaWNrJywgMC40NSk7XG4gICAgICAgIHRoaXMuc3luY0h1ZCgpO1xuICAgICAgfSk7XG5cbiAgICAgIHRoaXMubm9kZVZpc3VhbHMuc2V0KG5vZGUuaWQsIHsgY29udGFpbmVyLCBzcHJpdGUsIHNpdGVSaW5nLCBiYXJzLCBsYWJlbCwgd2FyblRleHQgfSk7XG4gICAgfVxuICAgIHRoaXMucmVmcmVzaEFsbE5vZGVWaXN1YWxzKCk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hBbGxOb2RlVmlzdWFscygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2YgdGhpcy5ub2Rlcy52YWx1ZXMoKSkge1xuICAgICAgdGhpcy5yZWZyZXNoTm9kZVZpc3VhbChub2RlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hOb2RlVmlzdWFsKG5vZGU6IFN0YXRpb25TdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IHZpcyA9IHRoaXMubm9kZVZpc3VhbHMuZ2V0KG5vZGUuaWQpO1xuICAgIGlmICghdmlzKSByZXR1cm47XG5cbiAgICB2aXMuc2l0ZVJpbmcuY2xlYXIoKTtcbiAgICB2aXMuYmFycy5jbGVhcigpO1xuXG4gICAgY29uc3QgaXNTZWxlY3RlZCA9IHRoaXMuc2VsZWN0ZWROb2RlSWQgPT09IG5vZGUuaWQ7XG4gICAgY29uc3QgaXNIb3ZlcmVkID0gdGhpcy5ob3ZlcmVkTm9kZUlkID09PSBub2RlLmlkO1xuXG4gICAgaWYgKG5vZGUua2luZCA9PT0gJ3lhbScgJiYgIW5vZGUuYnVpbHQpIHtcbiAgICAgIHZpcy5zcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAvLyBEcmF3IGRhc2hlZCBnb2xkZW4gYnVpbGRhYmxlIFlhbSBzaXRlIG1hcmtlclxuICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAzLjUpICogMC4wODtcbiAgICAgIGNvbnN0IHIgPSAyNCAqIHB1bHNlO1xuICAgICAgdmlzLnNpdGVSaW5nLmZpbGxTdHlsZSgweDJkMWUxMiwgMC42Mik7XG4gICAgICB2aXMuc2l0ZVJpbmcuZmlsbENpcmNsZSgwLCAwLCByKTtcbiAgICAgIHZpcy5zaXRlUmluZy5saW5lU3R5bGUoaXNTZWxlY3RlZCA/IDMuNSA6IDIuNSwgaXNTZWxlY3RlZCB8fCBpc0hvdmVyZWQgPyAweGZmZTY4YSA6IDB4ZTViMzRiLCAwLjk1KTtcbiAgICAgIHZpcy5zaXRlUmluZy5zdHJva2VDaXJjbGUoMCwgMCwgcik7XG4gICAgICAvLyBQbHVzIHNpZ24gaW5zaWRlXG4gICAgICB2aXMuc2l0ZVJpbmcubGluZVN0eWxlKDMsIDB4ZmZlNjhhLCAwLjk1KTtcbiAgICAgIHZpcy5zaXRlUmluZy5iZWdpblBhdGgoKTtcbiAgICAgIHZpcy5zaXRlUmluZy5tb3ZlVG8oLTgsIDApO1xuICAgICAgdmlzLnNpdGVSaW5nLmxpbmVUbyg4LCAwKTtcbiAgICAgIHZpcy5zaXRlUmluZy5tb3ZlVG8oMCwgLTgpO1xuICAgICAgdmlzLnNpdGVSaW5nLmxpbmVUbygwLCA4KTtcbiAgICAgIHZpcy5zaXRlUmluZy5zdHJva2VQYXRoKCk7XG4gICAgICB2aXMud2FyblRleHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdmlzLnNwcml0ZS5zZXRWaXNpYmxlKHRydWUpO1xuXG4gICAgaWYgKGlzU2VsZWN0ZWQgfHwgaXNIb3ZlcmVkKSB7XG4gICAgICBjb25zdCByID0gbm9kZS5raW5kID09PSAnY2FwaXRhbCcgPyA1NCA6IG5vZGUua2luZCA9PT0gJ2h1YicgPyA0OCA6IDM4O1xuICAgICAgdmlzLnNpdGVSaW5nLmxpbmVTdHlsZShpc1NlbGVjdGVkID8gMy41IDogMiwgMHhmZmU0OWIsIGlzU2VsZWN0ZWQgPyAwLjk1IDogMC42NSk7XG4gICAgICB2aXMuc2l0ZVJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIHIpO1xuICAgIH1cblxuICAgIGlmIChub2RlLmtpbmQgPT09ICd5YW0nICYmIG5vZGUuYnVpbHQpIHtcbiAgICAgIC8vIERyYXcgRm9kZGVyICYgV2FybXRoIGJhcnMgZGlyZWN0bHkgYmVsb3cgeXVydFxuICAgICAgY29uc3QgYmFyVyA9IDU2O1xuICAgICAgY29uc3QgYnggPSAtYmFyVyAvIDI7XG4gICAgICBjb25zdCBieSA9IDI2O1xuXG4gICAgICAvLyBCYWNraW5nIHBsYXRlXG4gICAgICB2aXMuYmFycy5maWxsU3R5bGUoMHgxYjEyMGIsIDAuODUpO1xuICAgICAgdmlzLmJhcnMuZmlsbFJvdW5kZWRSZWN0KGJ4IC0gMywgYnkgLSAzLCBiYXJXICsgNiwgMTcsIDQpO1xuXG4gICAgICAvLyBGb2RkZXIgYmFyIChnb2xkKVxuICAgICAgY29uc3QgZlJhdGlvID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgbm9kZS5mb2RkZXIgLyBub2RlLm1heEZvZGRlcikpO1xuICAgICAgdmlzLmJhcnMuZmlsbFN0eWxlKDB4M2EyYTFhLCAxKTtcbiAgICAgIHZpcy5iYXJzLmZpbGxSZWN0KGJ4LCBieSwgYmFyVywgNSk7XG4gICAgICB2aXMuYmFycy5maWxsU3R5bGUoZlJhdGlvIDwgMC4yNSA/IDB4ZmY1YTRmIDogMHhmMmM2NTIsIDEpO1xuICAgICAgdmlzLmJhcnMuZmlsbFJlY3QoYngsIGJ5LCBiYXJXICogZlJhdGlvLCA1KTtcblxuICAgICAgLy8gV2FybXRoIGJhciAoYW1iZXIvaWNlKVxuICAgICAgY29uc3Qgd1JhdGlvID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgbm9kZS53YXJtdGggLyAxMDApKTtcbiAgICAgIHZpcy5iYXJzLmZpbGxTdHlsZSgweDNhMmExYSwgMSk7XG4gICAgICB2aXMuYmFycy5maWxsUmVjdChieCwgYnkgKyA2LCBiYXJXLCA1KTtcbiAgICAgIHZpcy5iYXJzLmZpbGxTdHlsZShub2RlLnVuZGVyQmxpenphcmQgPyAweDc2YzdmZiA6IHdSYXRpbyA8IDAuMjUgPyAweGZmNWE0ZiA6IDB4ZjI3ZDNiLCAxKTtcbiAgICAgIHZpcy5iYXJzLmZpbGxSZWN0KGJ4LCBieSArIDYsIGJhclcgKiB3UmF0aW8sIDUpO1xuXG4gICAgICAvLyBXYXJuaW5nIHBpbGxcbiAgICAgIGlmIChub2RlLmZvZGRlciA8IDE4KSB7XG4gICAgICAgIHZpcy53YXJuVGV4dC5zZXRUZXh0KCdMT1cgRk9EREVSJykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAobm9kZS53YXJtdGggPCAyMikge1xuICAgICAgICB2aXMud2FyblRleHQuc2V0VGV4dCgnRlJFRVpJTkchJykuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIH0gZWxzZSBpZiAobm9kZS5yZXBhaXJJbmNvbWluZykge1xuICAgICAgICB2aXMud2FyblRleHQuc2V0VGV4dCgnQ1JFVyBFTiBST1VURScpLnNldEJhY2tncm91bmRDb2xvcigncmdiYSg0MCwgODYsIDEyMiwgMC45MiknKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLndhcm5UZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgICAgaWYgKG5vZGUuZm9kZGVyIDwgMTggfHwgbm9kZS53YXJtdGggPCAyMikge1xuICAgICAgICB2aXMud2FyblRleHQuc2V0QmFja2dyb3VuZENvbG9yKCdyZ2JhKDE3NiwgMzgsIDI4LCAwLjkyKScpO1xuICAgICAgfVxuXG4gICAgICB2aXMubGFiZWwuc2V0VGV4dChub2RlLmxldmVsID4gMSA/IGAke25vZGUubmFtZX0gXHUyNjA1YCA6IG5vZGUubmFtZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHZpcy53YXJuVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdSb2FkcygpOiB2b2lkIHtcbiAgICB0aGlzLnJvYWRHZnguY2xlYXIoKTtcblxuICAgIGZvciAoY29uc3QgZWRnZSBvZiBNQVBfRURHRVMpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLm5vZGVzLmdldChlZGdlLmZyb20pITtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLm5vZGVzLmdldChlZGdlLnRvKSE7XG4gICAgICBjb25zdCBib3RoQWN0aXZlID0gYS5idWlsdCAmJiBiLmJ1aWx0O1xuICAgICAgY29uc3QgaGFzQmFuZGl0ID0gdGhpcy5iYW5kaXRzLnNvbWUoXG4gICAgICAgIChiZCkgPT5cbiAgICAgICAgICAoYmQuZWRnZUZyb20gPT09IGVkZ2UuZnJvbSAmJiBiZC5lZGdlVG8gPT09IGVkZ2UudG8pIHx8XG4gICAgICAgICAgKGJkLmVkZ2VGcm9tID09PSBlZGdlLnRvICYmIGJkLmVkZ2VUbyA9PT0gZWRnZS5mcm9tKSxcbiAgICAgICk7XG5cbiAgICAgIC8vIE91dGVyIHNoYWRvdyByb2FkYmVkXG4gICAgICB0aGlzLnJvYWRHZngubGluZVN0eWxlKGJvdGhBY3RpdmUgPyA5IDogNiwgMHgzYjI3MTUsIGJvdGhBY3RpdmUgPyAwLjUgOiAwLjI4KTtcbiAgICAgIHRoaXMucm9hZEdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMucm9hZEdmeC5tb3ZlVG8oYS54LCBhLnkpO1xuICAgICAgdGhpcy5yb2FkR2Z4LmxpbmVUbyhiLngsIGIueSk7XG4gICAgICB0aGlzLnJvYWRHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBJbm5lciB0cmFpbFxuICAgICAgY29uc3QgY29sb3IgPSBoYXNCYW5kaXQgPyAweGUwNDgzZSA6IGJvdGhBY3RpdmUgPyAweGYyZDE4NCA6IDB4YzJhODc4O1xuICAgICAgY29uc3QgYWxwaGEgPSBoYXNCYW5kaXQgPyAwLjkgOiBib3RoQWN0aXZlID8gMC44NSA6IDAuNDU7XG4gICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKHRoaXMucm9hZEdmeCwgYS54LCBhLnksIGIueCwgYi55LCBib3RoQWN0aXZlID8gMTggOiAxMCwgYm90aEFjdGl2ZSA/IDcgOiAxMCwgY29sb3IsIGFscGhhLCBib3RoQWN0aXZlID8gNCA6IDIuNSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RGFzaGVkTGluZShcbiAgICBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICB4MTogbnVtYmVyLFxuICAgIHkxOiBudW1iZXIsXG4gICAgeDI6IG51bWJlcixcbiAgICB5MjogbnVtYmVyLFxuICAgIGRhc2hMZW46IG51bWJlcixcbiAgICBnYXBMZW46IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIGFscGhhOiBudW1iZXIsXG4gICAgd2lkdGg6IG51bWJlcixcbiAgKTogdm9pZCB7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoeDIgLSB4MSwgeTIgLSB5MSk7XG4gICAgY29uc3QgZHggPSAoeDIgLSB4MSkgLyBkaXN0O1xuICAgIGNvbnN0IGR5ID0gKHkyIC0geTEpIC8gZGlzdDtcbiAgICBnZngubGluZVN0eWxlKHdpZHRoLCBjb2xvciwgYWxwaGEpO1xuICAgIGxldCBkID0gMDtcbiAgICB3aGlsZSAoZCA8IGRpc3QpIHtcbiAgICAgIGNvbnN0IHNlZ0VuZCA9IE1hdGgubWluKGRpc3QsIGQgKyBkYXNoTGVuKTtcbiAgICAgIGdmeC5iZWdpblBhdGgoKTtcbiAgICAgIGdmeC5tb3ZlVG8oeDEgKyBkeCAqIGQsIHkxICsgZHkgKiBkKTtcbiAgICAgIGdmeC5saW5lVG8oeDEgKyBkeCAqIHNlZ0VuZCwgeTEgKyBkeSAqIHNlZ0VuZCk7XG4gICAgICBnZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgZCArPSBkYXNoTGVuICsgZ2FwTGVuO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1N0YW1pbmFSYWRpdXMoKTogdm9pZCB7XG4gICAgdGhpcy5yYW5nZUdmeC5jbGVhcigpO1xuICAgIGNvbnN0IHRhcmdldElkID0gdGhpcy5ob3ZlcmVkTm9kZUlkID8/IHRoaXMuc2VsZWN0ZWROb2RlSWQ7XG4gICAgaWYgKCF0YXJnZXRJZCkgcmV0dXJuO1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldCh0YXJnZXRJZCk7XG4gICAgaWYgKCFub2RlKSByZXR1cm47XG5cbiAgICB0aGlzLnJhbmdlR2Z4LmZpbGxTdHlsZSgweGZmZTE4NCwgMC4wOCk7XG4gICAgdGhpcy5yYW5nZUdmeC5maWxsQ2lyY2xlKG5vZGUueCwgbm9kZS55LCBIT1JTRV9TVEFNSU5BX1JBRElVUyk7XG4gICAgdGhpcy5yYW5nZUdmeC5saW5lU3R5bGUoMiwgMHhmZmUxODQsIDAuNTUpO1xuICAgIHRoaXMucmFuZ2VHZnguc3Ryb2tlQ2lyY2xlKG5vZGUueCwgbm9kZS55LCBIT1JTRV9TVEFNSU5BX1JBRElVUyk7XG4gIH1cblxuICAvLyAtLS0tIFBsYXllciBBY3Rpb25zIC0tLS1cblxuICBwcml2YXRlIGJ1aWxkU3RhdGlvbihub2RlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldChub2RlSWQpO1xuICAgIGlmICghbm9kZSB8fCBub2RlLmtpbmQgIT09ICd5YW0nIHx8IG5vZGUuYnVpbHQpIHJldHVybjtcbiAgICBpZiAodGhpcy5zaWx2ZXIgPCBDT1NUUy5idWlsZFN0YXRpb24pIHtcbiAgICAgIHRoaXMuaHVkLnNob3dUb2FzdCgnTm90IGVub3VnaCBJbXBlcmlhbCBTaWx2ZXIhJywgJ3dhcm4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zaWx2ZXIgLT0gQ09TVFMuYnVpbGRTdGF0aW9uO1xuICAgIG5vZGUuYnVpbHQgPSB0cnVlO1xuICAgIG5vZGUuZm9kZGVyID0gMTAwO1xuICAgIG5vZGUud2FybXRoID0gMTAwO1xuICAgIHRoaXMucHJvc3Blcml0eSArPSAzNTtcblxuICAgIHBsYXlTZngoJ2J1aWxkJywgMC43KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG5vZGUueCwgbm9kZS55IC0gMzYsICdZYW0gU3RhdGlvbiBCdWlsdCEgKzM1JywgJyNmZmU4OWMnKTtcbiAgICB0aGlzLmJ1cnN0RHVzdChub2RlLngsIG5vZGUueSwgMTIsIDB4ZjJkMTg0KTtcblxuICAgIGlmICh0aGlzLnR1dG9yaWFsU3RlcCA9PT0gMCkgdGhpcy50dXRvcmlhbFN0ZXAgPSAxO1xuICAgIHRoaXMucmVmcmVzaE5vZGVWaXN1YWwobm9kZSk7XG4gICAgdGhpcy5kcmF3Um9hZHMoKTtcbiAgICB0aGlzLnN5bmNIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzdG9ja0ZvZGRlcihub2RlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldChub2RlSWQpO1xuICAgIGlmICghbm9kZSB8fCAhbm9kZS5idWlsdCB8fCBub2RlLmtpbmQgIT09ICd5YW0nKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc2lsdmVyIDwgQ09TVFMucmVzdG9ja0ZvZGRlcikge1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KCdOb3QgZW5vdWdoIEltcGVyaWFsIFNpbHZlciEnLCAnd2FybicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnNpbHZlciAtPSBDT1NUUy5yZXN0b2NrRm9kZGVyO1xuICAgIG5vZGUuZm9kZGVyID0gTWF0aC5taW4obm9kZS5tYXhGb2RkZXIsIG5vZGUuZm9kZGVyICsgNTUpO1xuICAgIHBsYXlTZngoJ3Jlc3RvY2snLCAwLjY1KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KG5vZGUueCwgbm9kZS55IC0gMzQsICcrNTUgRm9kZGVyJywgJyNmNWQyNmInKTtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHRoaXMudHV0b3JpYWxTdGVwID0gMztcbiAgICB0aGlzLnJlZnJlc2hOb2RlVmlzdWFsKG5vZGUpO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdG9rZVdhcm10aChub2RlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldChub2RlSWQpO1xuICAgIGlmICghbm9kZSB8fCAhbm9kZS5idWlsdCB8fCBub2RlLmtpbmQgIT09ICd5YW0nKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc2lsdmVyIDwgQ09TVFMuc3Rva2VXYXJtdGgpIHtcbiAgICAgIHRoaXMuaHVkLnNob3dUb2FzdCgnTm90IGVub3VnaCBJbXBlcmlhbCBTaWx2ZXIhJywgJ3dhcm4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zaWx2ZXIgLT0gQ09TVFMuc3Rva2VXYXJtdGg7XG4gICAgbm9kZS53YXJtdGggPSBNYXRoLm1pbigxMDAsIG5vZGUud2FybXRoICsgNjApO1xuICAgIHBsYXlTZngoJ3Jlc3RvY2snLCAwLjYpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQobm9kZS54LCBub2RlLnkgLSAzNCwgJ0hlYXJ0aCBTdG9rZWQhJywgJyNmZmFhNWMnKTtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHRoaXMudHV0b3JpYWxTdGVwID0gMztcbiAgICB0aGlzLnJlZnJlc2hOb2RlVmlzdWFsKG5vZGUpO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGdyYWRlU3RhdGlvbihub2RlSWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IG5vZGUgPSB0aGlzLm5vZGVzLmdldChub2RlSWQpO1xuICAgIGlmICghbm9kZSB8fCAhbm9kZS5idWlsdCB8fCBub2RlLmtpbmQgIT09ICd5YW0nIHx8IG5vZGUubGV2ZWwgPj0gMikgcmV0dXJuO1xuICAgIGlmICh0aGlzLnNpbHZlciA8IENPU1RTLnVwZ3JhZGVTdGF0aW9uKSB7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoJ05vdCBlbm91Z2ggSW1wZXJpYWwgU2lsdmVyIScsICd3YXJuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc2lsdmVyIC09IENPU1RTLnVwZ3JhZGVTdGF0aW9uO1xuICAgIG5vZGUubGV2ZWwgPSAyO1xuICAgIG5vZGUubWF4Rm9kZGVyID0gMTUwO1xuICAgIG5vZGUuZm9kZGVyID0gMTUwO1xuICAgIG5vZGUud2FybXRoID0gMTAwO1xuICAgIHRoaXMucHJvc3Blcml0eSArPSA0NTtcbiAgICBwbGF5U2Z4KCdidWlsZCcsIDAuNzUpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQobm9kZS54LCBub2RlLnkgLSA0MCwgJ1lhbSBVcGdyYWRlZCBcdTI2MDUgKzQ1JywgJyNmZmU4OWMnKTtcbiAgICB0aGlzLnJlZnJlc2hOb2RlVmlzdWFsKG5vZGUpO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkaXNwYXRjaFJlcGFpckNyZXcodGFyZ2V0Tm9kZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCB0YXJnZXQgPSB0aGlzLm5vZGVzLmdldCh0YXJnZXROb2RlSWQpO1xuICAgIGlmICghdGFyZ2V0IHx8ICF0YXJnZXQuYnVpbHQgfHwgdGFyZ2V0LmtpbmQgIT09ICd5YW0nIHx8IHRhcmdldC5yZXBhaXJJbmNvbWluZykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnNpbHZlciA8IENPU1RTLmRpc3BhdGNoUmVwYWlyKSB7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoJ05vdCBlbm91Z2ggSW1wZXJpYWwgU2lsdmVyIScsICd3YXJuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc2lsdmVyIC09IENPU1RTLmRpc3BhdGNoUmVwYWlyO1xuICAgIHRhcmdldC5yZXBhaXJJbmNvbWluZyA9IHRydWU7XG5cbiAgICAvLyBQaWNrIG5lYXJlc3QgbWFqb3IgaHViXG4gICAgY29uc3QgaHVicyA9IFsna2FyYWtvcnVtJywgJ3NhbWFya2FuZCcsICd0YWJyaXonLCAnc2FyYWknXTtcbiAgICBsZXQgbmVhcmVzdEh1YiA9ICdzYW1hcmthbmQnO1xuICAgIGxldCBiZXN0RGlzdCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgaCBvZiBodWJzKSB7XG4gICAgICBjb25zdCBobiA9IHRoaXMubm9kZXMuZ2V0KGgpITtcbiAgICAgIGNvbnN0IGQgPSBNYXRoLmh5cG90KGhuLnggLSB0YXJnZXQueCwgaG4ueSAtIHRhcmdldC55KTtcbiAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgICBuZWFyZXN0SHViID0gaDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBwYXRoID0gZmluZEJlc3RQYXRoKG5lYXJlc3RIdWIsIHRhcmdldE5vZGVJZCwgdGhpcy5ub2RlcywgdGhpcy5hZGphY2VuY3kpO1xuICAgIGNvbnN0IHN0YXJ0Tm9kZSA9IHRoaXMubm9kZXMuZ2V0KHBhdGhbMF0pITtcbiAgICBjb25zdCBjcmV3OiBSZXBhaXJDcmV3RW50aXR5ID0ge1xuICAgICAgaWQ6IGBjcmV3XyR7dGhpcy5uZXh0Q3Jld0lkKyt9YCxcbiAgICAgIHBhdGgsXG4gICAgICBzZWdtZW50SW5kZXg6IDAsXG4gICAgICBzZWdtZW50UHJvZ3Jlc3M6IDAsXG4gICAgICB4OiBzdGFydE5vZGUueCxcbiAgICAgIHk6IHN0YXJ0Tm9kZS55LFxuICAgICAgYW5nbGU6IDAsXG4gICAgICB0YXJnZXROb2RlSWQsXG4gICAgICBzcGVlZDogMTE4LFxuICAgIH07XG4gICAgdGhpcy5yZXBhaXJDcmV3cy5wdXNoKGNyZXcpO1xuXG4gICAgY29uc3Qgc3ByID0gdGhpcy5hZGQuaW1hZ2UoY3Jldy54LCBjcmV3LnksICdyZXBhaXJfY3JldycpLnNldERlcHRoKDE2KTtcbiAgICBzcHIuc2V0RGlzcGxheVNpemUoNTQsIDI3KTtcbiAgICB0aGlzLmNyZXdWaXN1YWxzLnNldChjcmV3LmlkLCBzcHIpO1xuXG4gICAgcGxheVNmeCgncmVzdG9jaycsIDAuNik7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChzdGFydE5vZGUueCwgc3RhcnROb2RlLnkgLSAzNiwgJ1JlcGFpciBDcmV3IERpc3BhdGNoZWQhJywgJyM5ZWQyZmYnKTtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDIpIHRoaXMudHV0b3JpYWxTdGVwID0gMztcbiAgICB0aGlzLnJlZnJlc2hOb2RlVmlzdWFsKHRhcmdldCk7XG4gICAgdGhpcy5zeW5jSHVkKCk7XG4gIH1cblxuICBwcml2YXRlIGlzc3VlUGFpemEoY291cmllcklkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjID0gdGhpcy5jb3VyaWVycy5maW5kKCh4KSA9PiB4LmlkID09PSBjb3VyaWVySWQpO1xuICAgIGlmICghYyB8fCBjLmhhc1BhaXphKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc2lsdmVyIDwgQ09TVFMuaXNzdWVQYWl6YSkge1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KCdOZWVkIDI1IFNpbHZlciB0byBzdGFtcCBhIFBhaXphIScsICd3YXJuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc2lsdmVyIC09IENPU1RTLmlzc3VlUGFpemE7XG4gICAgYy5oYXNQYWl6YSA9IHRydWU7XG4gICAgYy5zdGFtaW5hID0gTWF0aC5taW4oMTAwLCBjLnN0YW1pbmEgKyAzNSk7XG4gICAgYy5leGhhdXN0ZWQgPSBmYWxzZTtcbiAgICBwbGF5U2Z4KCdwYWl6YScsIDAuNzIpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoYy54LCBjLnkgLSAyOCwgJ1NpbHZlciBQYWl6YSBTZWFsZWQhJywgJyNlMmVjZjUnKTtcbiAgICBpZiAodGhpcy50dXRvcmlhbFN0ZXAgPT09IDEpIHRoaXMudHV0b3JpYWxTdGVwID0gMjtcbiAgICB0aGlzLnN5bmNIdWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgZm9jdXNDb3VyaWVyKGNvdXJpZXJJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgYyA9IHRoaXMuY291cmllcnMuZmluZCgoeCkgPT4geC5pZCA9PT0gY291cmllcklkKTtcbiAgICBpZiAoIWMpIHJldHVybjtcbiAgICB0aGlzLmJ1cnN0RHVzdChjLngsIGMueSwgOCwgMHhmZmU0OWIpO1xuICB9XG5cbiAgcHJpdmF0ZSBwYXRyb2xCYW5kaXQoYmFuZGl0SWQ6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuYmFuZGl0cy5maW5kSW5kZXgoKGIpID0+IGIuaWQgPT09IGJhbmRpdElkKTtcbiAgICBpZiAoaWR4ID09PSAtMSkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnNpbHZlciA8IENPU1RTLnBhdHJvbEJhbmRpdCkge1xuICAgICAgdGhpcy5odWQuc2hvd1RvYXN0KCdOZWVkIDIwIFNpbHZlciB0byBkaXNwYXRjaCBhIHBhdHJvbCEnLCAnd2FybicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBiID0gdGhpcy5iYW5kaXRzW2lkeF07XG4gICAgdGhpcy5zaWx2ZXIgLT0gQ09TVFMucGF0cm9sQmFuZGl0O1xuICAgIHRoaXMucHJvc3Blcml0eSArPSAzMDtcbiAgICB0aGlzLnJlbW92ZUJhbmRpdChpZHgpO1xuICAgIHRoaXMuc2VsZWN0ZWRCYW5kaXRJZCA9IG51bGw7XG4gICAgcGxheVNmeCgncGFpemEnLCAwLjY1KTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGIueCwgYi55IC0gMjgsICdCYW5kaXRzIFJvdXRlZCEgKzMwJywgJyM5YmU4OWInKTtcbiAgICB0aGlzLmRyYXdSb2FkcygpO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuICB9XG5cbiAgLy8gLS0tLSBTcGF3bmVycyAtLS0tXG5cbiAgcHJpdmF0ZSBzcGF3bkRpc3BhdGNoKGZvcmNlZFR5cGU/OiBEaXNwYXRjaFR5cGUsIGZvcmNlZFN0YXJ0Pzogc3RyaW5nLCBmb3JjZWRFbmQ/OiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBodWJzID0gWydrYXJha29ydW0nLCAnc2FtYXJrYW5kJywgJ3RhYnJpeicsICdzYXJhaSddO1xuICAgIGNvbnN0IHJvbGwgPSBNYXRoLnJhbmRvbSgpO1xuICAgIGNvbnN0IHR5cGU6IERpc3BhdGNoVHlwZSA9IGZvcmNlZFR5cGUgPz8gKHJvbGwgPCAwLjM2ID8gJ2RlY3JlZScgOiByb2xsIDwgMC42OCA/ICdjYXJhdmFuJyA6ICdpbnRlbCcpO1xuXG4gICAgbGV0IHN0YXJ0SWQgPSBmb3JjZWRTdGFydCA/PyAna2FyYWtvcnVtJztcbiAgICBsZXQgZW5kSWQgPSBmb3JjZWRFbmQgPz8gJ3NhcmFpJztcbiAgICBpZiAoIWZvcmNlZFN0YXJ0IHx8ICFmb3JjZWRFbmQpIHtcbiAgICAgIGlmICh0eXBlID09PSAnZGVjcmVlJykge1xuICAgICAgICBzdGFydElkID0gJ2thcmFrb3J1bSc7XG4gICAgICAgIGVuZElkID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/ICdzYXJhaScgOiAndGFicml6JztcbiAgICAgIH0gZWxzZSBpZiAodHlwZSA9PT0gJ2ludGVsJykge1xuICAgICAgICBzdGFydElkID0gTWF0aC5yYW5kb20oKSA8IDAuNSA/ICdzYXJhaScgOiAndGFicml6JztcbiAgICAgICAgZW5kSWQgPSAna2FyYWtvcnVtJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHN0YXJ0SWQgPSBodWJzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGh1YnMubGVuZ3RoKV07XG4gICAgICAgIGNvbnN0IG90aGVycyA9IGh1YnMuZmlsdGVyKChoKSA9PiBoICE9PSBzdGFydElkKTtcbiAgICAgICAgZW5kSWQgPSBvdGhlcnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogb3RoZXJzLmxlbmd0aCldO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHBhdGggPSBmaW5kQmVzdFBhdGgoc3RhcnRJZCwgZW5kSWQsIHRoaXMubm9kZXMsIHRoaXMuYWRqYWNlbmN5KTtcbiAgICBsZXQgdG90YWxMZW4gPSAwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgcGF0aC5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLm5vZGVzLmdldChwYXRoW2ldKSE7XG4gICAgICBjb25zdCBiID0gdGhpcy5ub2Rlcy5nZXQocGF0aFtpICsgMV0pITtcbiAgICAgIHRvdGFsTGVuICs9IE1hdGguaHlwb3QoYi54IC0gYS54LCBiLnkgLSBhLnkpO1xuICAgIH1cblxuICAgIGNvbnN0IGJhc2VTcGVlZCA9IHR5cGUgPT09ICdjYXJhdmFuJyA/IDY4IDogdHlwZSA9PT0gJ2RlY3JlZScgPyAxMDUgOiAxMTI7XG4gICAgY29uc3QgaWRlYWxTZWNvbmRzID0gdG90YWxMZW4gLyBiYXNlU3BlZWQ7XG4gICAgY29uc3QgdGltZUxpbWl0ID0gTWF0aC5yb3VuZChpZGVhbFNlY29uZHMgKiAodHlwZSA9PT0gJ2NhcmF2YW4nID8gMi4xNSA6IDEuNzUpICsgMTApO1xuXG4gICAgY29uc3Qgc3RhcnROb2RlID0gdGhpcy5ub2Rlcy5nZXQocGF0aFswXSkhO1xuICAgIGNvbnN0IGNvdXJpZXI6IENvdXJpZXJFbnRpdHkgPSB7XG4gICAgICBpZDogYGNfJHt0aGlzLm5leHRDb3VyaWVySWQrK31gLFxuICAgICAgdHlwZSxcbiAgICAgIGxhYmVsOlxuICAgICAgICB0eXBlID09PSAnZGVjcmVlJyA/ICdJbXBlcmlhbCBEZWNyZWUnIDogdHlwZSA9PT0gJ2ludGVsJyA/ICdDb2RlZCBJbnRlbCcgOiAnU2lsayBDYXJhdmFuJyxcbiAgICAgIHBhdGgsXG4gICAgICBzZWdtZW50SW5kZXg6IDAsXG4gICAgICBzZWdtZW50UHJvZ3Jlc3M6IDAsXG4gICAgICB4OiBzdGFydE5vZGUueCxcbiAgICAgIHk6IHN0YXJ0Tm9kZS55LFxuICAgICAgYW5nbGU6IDAsXG4gICAgICBzdGFtaW5hOiAxMDAsXG4gICAgICBiYXNlU3BlZWQsXG4gICAgICB0aW1lTGVmdDogdGltZUxpbWl0LFxuICAgICAgbWF4VGltZTogdGltZUxpbWl0LFxuICAgICAgaGFzUGFpemE6IGZhbHNlLFxuICAgICAgcmV3YXJkU2lsdmVyOiB0eXBlID09PSAnY2FyYXZhbicgPyA3NSA6IHR5cGUgPT09ICdkZWNyZWUnID8gNTAgOiA2MCxcbiAgICAgIHJld2FyZFByb3NwZXJpdHk6IHR5cGUgPT09ICdjYXJhdmFuJyA/IDYwIDogdHlwZSA9PT0gJ2RlY3JlZScgPyA4NSA6IDk1LFxuICAgICAgcGVuYWx0eU1hbmRhdGU6IHR5cGUgPT09ICdjYXJhdmFuJyA/IDEwIDogdHlwZSA9PT0gJ2RlY3JlZScgPyAxNiA6IDE4LFxuICAgICAgZXhoYXVzdGVkOiBmYWxzZSxcbiAgICAgIGFtYnVzaGVkVGltZXI6IDAsXG4gICAgfTtcblxuICAgIHRoaXMuY291cmllcnMucHVzaChjb3VyaWVyKTtcbiAgICB0aGlzLmNyZWF0ZUNvdXJpZXJWaXN1YWwoY291cmllcik7XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0eXBlICE9PSAnY2FyYXZhbicpIHtcbiAgICAgIHBsYXlTZngoJ2RlY3JlZScsIDAuNDUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQ291cmllclZpc3VhbChjOiBDb3VyaWVyRW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKGMueCwgYy55KS5zZXREZXB0aCgxOCk7XG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgY29uc3QgdGV4ID0gYy50eXBlID09PSAnY2FyYXZhbicgPyAnY2FyYXZhbl93YWdvbicgOiAnY291cmllcl9yaWRlcic7XG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgdGV4KTtcbiAgICBzcHJpdGUuc2V0RGlzcGxheVNpemUoYy50eXBlID09PSAnY2FyYXZhbicgPyA1NiA6IDQ4LCBjLnR5cGUgPT09ICdjYXJhdmFuJyA/IDI4IDogMjQpO1xuXG4gICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTIyLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BhY2VNb25vLCBtb25vc3BhY2UnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmOGUyJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgzMCwgMjAsIDEyLCAwLjg1KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNCwgeTogMSB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKTtcblxuICAgIGNvbnRhaW5lci5hZGQoW3JpbmcsIHNwcml0ZSwgYmFkZ2VdKTtcbiAgICBjb250YWluZXIuc2V0U2l6ZSg1OCwgNDIpO1xuICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoIWMuaGFzUGFpemEpIHtcbiAgICAgICAgdGhpcy5pc3N1ZVBhaXphKGMuaWQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChjLngsIGMueSAtIDI2LCAnUHJvdGVjdGVkIGJ5IFBhaXphJywgJyNlMmVjZjUnKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuY291cmllclZpc3VhbHMuc2V0KGMuaWQsIHsgY29udGFpbmVyLCBzcHJpdGUsIHJpbmcsIGJhZGdlIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkJhbmRpdCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5iYW5kaXRzLmxlbmd0aCA+PSAyKSByZXR1cm47XG4gICAgLy8gUHJlZmVyIGVkZ2VzIHRvdWNoaW5nIGFuIHVuYnVpbHQgb3IgbG93LXN1cHBseSBZYW0gc3RhdGlvblxuICAgIGNvbnN0IHJpc2t5RWRnZXMgPSBNQVBfRURHRVMuZmlsdGVyKChlKSA9PiB7XG4gICAgICBjb25zdCBhID0gdGhpcy5ub2Rlcy5nZXQoZS5mcm9tKSE7XG4gICAgICBjb25zdCBiID0gdGhpcy5ub2Rlcy5nZXQoZS50bykhO1xuICAgICAgY29uc3QgYWxyZWFkeUhhcyA9IHRoaXMuYmFuZGl0cy5zb21lKChiZCkgPT4gYmQuZWRnZUZyb20gPT09IGUuZnJvbSAmJiBiZC5lZGdlVG8gPT09IGUudG8pO1xuICAgICAgaWYgKGFscmVhZHlIYXMpIHJldHVybiBmYWxzZTtcbiAgICAgIHJldHVybiAhYS5idWlsdCB8fCAhYi5idWlsdCB8fCBhLmZvZGRlciA8IDMwIHx8IGIuZm9kZGVyIDwgMzA7XG4gICAgfSk7XG4gICAgY29uc3QgcG9vbCA9IHJpc2t5RWRnZXMubGVuZ3RoID4gMCA/IHJpc2t5RWRnZXMgOiBNQVBfRURHRVM7XG4gICAgY29uc3QgY2hvc2VuID0gcG9vbFtNYXRoLmZsb29yKE1hdGgucmFuZG9tKCkgKiBwb29sLmxlbmd0aCldO1xuICAgIGNvbnN0IGEgPSB0aGlzLm5vZGVzLmdldChjaG9zZW4uZnJvbSkhO1xuICAgIGNvbnN0IGIgPSB0aGlzLm5vZGVzLmdldChjaG9zZW4udG8pITtcbiAgICBjb25zdCB0ID0gMC41O1xuICAgIGNvbnN0IGJhbmRpdDogQmFuZGl0RW50aXR5ID0ge1xuICAgICAgaWQ6IGBiXyR7dGhpcy5uZXh0QmFuZGl0SWQrK31gLFxuICAgICAgZWRnZUZyb206IGNob3Nlbi5mcm9tLFxuICAgICAgZWRnZVRvOiBjaG9zZW4udG8sXG4gICAgICB0LFxuICAgICAgZGlyOiAxLFxuICAgICAgeDogUGhhc2VyLk1hdGguTGluZWFyKGEueCwgYi54LCB0KSxcbiAgICAgIHk6IFBoYXNlci5NYXRoLkxpbmVhcihhLnksIGIueSwgdCksXG4gICAgICBhbmdsZTogTWF0aC5hdGFuMihiLnkgLSBhLnksIGIueCAtIGEueCksXG4gICAgICB0dGw6IDI4LFxuICAgIH07XG4gICAgdGhpcy5iYW5kaXRzLnB1c2goYmFuZGl0KTtcblxuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihiYW5kaXQueCwgYmFuZGl0LnkpLnNldERlcHRoKDE5KTtcbiAgICBjb25zdCBoYWxvID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBoYWxvLmxpbmVTdHlsZSgyLjUsIDB4ZTg0YTNmLCAwLjg1KTtcbiAgICBoYWxvLnN0cm9rZUNpcmNsZSgwLCAwLCAyNik7XG4gICAgY29uc3Qgc3ByID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JhbmRpdF9yYWlkZXInKTtcbiAgICBzcHIuc2V0RGlzcGxheVNpemUoNTAsIDI1KTtcbiAgICBjb25zdCB0YWcgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTI0LCAnQkFORElUUycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTVlMCcsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTU1LCAyOCwgMjIsIDAuOTIpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA0LCB5OiAxIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDEpO1xuXG4gICAgY29udGFpbmVyLmFkZChbaGFsbywgc3ByLCB0YWddKTtcbiAgICBjb250YWluZXIuc2V0U2l6ZSg1NiwgNDYpO1xuICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLnNlbGVjdGVkTm9kZUlkID0gbnVsbDtcbiAgICAgIHRoaXMuc2VsZWN0ZWRCYW5kaXRJZCA9IGJhbmRpdC5pZDtcbiAgICAgIHBsYXlTZngoJ2NsaWNrJywgMC40NSk7XG4gICAgICB0aGlzLnN5bmNIdWQoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYmFuZGl0VmlzdWFscy5zZXQoYmFuZGl0LmlkLCBjb250YWluZXIpO1xuICAgIHBsYXlTZngoJ2JhbmRpdCcsIDAuNjIpO1xuICAgIHRoaXMuaHVkLnNob3dUb2FzdCgnQmFuZGl0IHJhaWRlcnMgc3BvdHRlZCBvbiBhbiB1bmd1YXJkZWQgc3RlcHBlIHJvYWQhJywgJ3dhcm4nKTtcbiAgICB0aGlzLmRyYXdSb2FkcygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW1vdmVCYW5kaXQoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGIgPSB0aGlzLmJhbmRpdHNbaW5kZXhdO1xuICAgIHRoaXMuYmFuZGl0VmlzdWFscy5nZXQoYi5pZCk/LmRlc3Ryb3koKTtcbiAgICB0aGlzLmJhbmRpdFZpc3VhbHMuZGVsZXRlKGIuaWQpO1xuICAgIHRoaXMuYmFuZGl0cy5zcGxpY2UoaW5kZXgsIDEpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyQmxpenphcmQoKTogdm9pZCB7XG4gICAgY29uc3QgcmVnaW9uczogUmVnaW9uSWRbXSA9IFsnd2VzdCcsICdjZW50ZXInLCAnZWFzdCddO1xuICAgIGNvbnN0IHJlZ2lvbiA9IHJlZ2lvbnNbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcmVnaW9ucy5sZW5ndGgpXTtcbiAgICBjb25zdCBjZW50ZXIgPSBSRUdJT05fQ0VOVEVSU1tyZWdpb25dO1xuICAgIHRoaXMuYmxpenphcmQgPSB7XG4gICAgICBhY3RpdmU6IHRydWUsXG4gICAgICByZWdpb24sXG4gICAgICB4OiBjZW50ZXIueCxcbiAgICAgIHk6IGNlbnRlci55LFxuICAgICAgcmFkaXVzOiAzMjUsXG4gICAgICB0aW1lTGVmdDogMTQsXG4gICAgICBkdXJhdGlvbjogMTQsXG4gICAgfTtcbiAgICBwbGF5U2Z4KCdibGl6emFyZCcsIDAuNik7XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KGBXaW50ZXIgQmxpenphcmQgc3dlZXBpbmcgJHtjZW50ZXIubmFtZX0hIFN0b2tlIHN0YXRpb24gaGVhcnRocy5gLCAnaW5mbycpO1xuICB9XG5cbiAgLy8gLS0tLSBNYWluIFNpbXVsYXRpb24gU3RlcCAtLS0tXG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCByYXdEdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLnB1bHNlVGltZSArPSByYXdEdDtcblxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgLy8gQW5pbWF0ZSBhbWJpZW50IGNvdXJpZXJzIG9uIHRpdGxlIHNjcmVlblxuICAgICAgdGhpcy5zdGVwQW1iaWVudFRpdGxlKHJhd0R0KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkge1xuICAgICAgdGhpcy5kcmF3U3RhbWluYVJhZGl1cygpO1xuICAgICAgdGhpcy5yZWZyZXNoQWxsTm9kZVZpc3VhbHMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKHJhd0R0ICogdGhpcy5zcGVlZE11bHRpcGxpZXIpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwQW1iaWVudFRpdGxlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnN0ZXBDb3VyaWVycyhkdCwgdHJ1ZSk7XG4gICAgdGhpcy51cGRhdGVEdXN0KGR0KTtcbiAgICB0aGlzLmRyYXdTdGFtaW5hUmFkaXVzKCk7XG4gICAgaWYgKHRoaXMuY291cmllcnMubGVuZ3RoIDwgMikge1xuICAgICAgdGhpcy5zcGF3bkRpc3BhdGNoKCdkZWNyZWUnLCAna2FyYWtvcnVtJywgJ3NhcmFpJyk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyAxLiBTZWFzb24gcHJvZ3Jlc3Npb25cbiAgICB0aGlzLnNlYXNvblRpbWVyICs9IGR0O1xuICAgIGlmICh0aGlzLnNlYXNvblRpbWVyID49IFNFQVNPTl9EVVJBVElPTikge1xuICAgICAgdGhpcy5zZWFzb25UaW1lciAtPSBTRUFTT05fRFVSQVRJT047XG4gICAgICB0aGlzLnNlYXNvbkluZGV4ID0gKHRoaXMuc2Vhc29uSW5kZXggKyAxKSAlIFNFQVNPTlMubGVuZ3RoO1xuICAgICAgaWYgKHRoaXMuc2Vhc29uSW5kZXggPT09IDApIHtcbiAgICAgICAgdGhpcy55ZWFyICs9IDE7XG4gICAgICB9XG4gICAgICBjb25zdCBzZWFzb24gPSBTRUFTT05TW3RoaXMuc2Vhc29uSW5kZXhdO1xuICAgICAgdGhpcy5odWQ/LnNob3dUb2FzdChgJHtzZWFzb259IG9mIFllYXIgJHt0aGlzLnllYXJ9IGJlZ2lucyBhY3Jvc3MgdGhlIHN0ZXBwZS5gLCAnaW5mbycpO1xuICAgICAgaWYgKHNlYXNvbiA9PT0gJ1dpbnRlcicpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyQmxpenphcmQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBCbGl6emFyZCBsaWZlY3ljbGVcbiAgICBjb25zdCBjdXJyZW50U2Vhc29uID0gU0VBU09OU1t0aGlzLnNlYXNvbkluZGV4XTtcbiAgICBpZiAodGhpcy5ibGl6emFyZC5hY3RpdmUpIHtcbiAgICAgIHRoaXMuYmxpenphcmQudGltZUxlZnQgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5ibGl6emFyZC50aW1lTGVmdCA8PSAwKSB7XG4gICAgICAgIHRoaXMuYmxpenphcmQuYWN0aXZlID0gZmFsc2U7XG4gICAgICAgIHRoaXMuYmxpenphcmRDb29sZG93biA9IGN1cnJlbnRTZWFzb24gPT09ICdXaW50ZXInID8gMTAgOiAyMjtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGN1cnJlbnRTZWFzb24gPT09ICdXaW50ZXInIHx8IGN1cnJlbnRTZWFzb24gPT09ICdBdXR1bW4nKSB7XG4gICAgICB0aGlzLmJsaXp6YXJkQ29vbGRvd24gLT0gZHQ7XG4gICAgICBpZiAodGhpcy5ibGl6emFyZENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyQmxpenphcmQoKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBTdGF0aW9uIHdhcm10aCAmIGJsaXp6YXJkIGRyYWluXG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMubm9kZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChub2RlLmtpbmQgIT09ICd5YW0nIHx8ICFub2RlLmJ1aWx0KSB7XG4gICAgICAgIG5vZGUudW5kZXJCbGl6emFyZCA9IGZhbHNlO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGluU3Rvcm0gPVxuICAgICAgICB0aGlzLmJsaXp6YXJkLmFjdGl2ZSAmJlxuICAgICAgICBNYXRoLmh5cG90KG5vZGUueCAtIHRoaXMuYmxpenphcmQueCwgbm9kZS55IC0gdGhpcy5ibGl6emFyZC55KSA8PSB0aGlzLmJsaXp6YXJkLnJhZGl1cztcbiAgICAgIG5vZGUudW5kZXJCbGl6emFyZCA9IGluU3Rvcm07XG5cbiAgICAgIGNvbnN0IGRyYWluU2NhbGUgPSBub2RlLmxldmVsID4gMSA/IDAuNjUgOiAxLjA7XG4gICAgICBpZiAoaW5TdG9ybSkge1xuICAgICAgICBub2RlLndhcm10aCA9IE1hdGgubWF4KDAsIG5vZGUud2FybXRoIC0gNi44ICogZHJhaW5TY2FsZSAqIGR0KTtcbiAgICAgIH0gZWxzZSBpZiAoY3VycmVudFNlYXNvbiA9PT0gJ1dpbnRlcicpIHtcbiAgICAgICAgbm9kZS53YXJtdGggPSBNYXRoLm1heCgwLCBub2RlLndhcm10aCAtIDEuNiAqIGRyYWluU2NhbGUgKiBkdCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBub2RlLndhcm10aCA9IE1hdGgubWluKDEwMCwgbm9kZS53YXJtdGggKyAyLjIgKiBkdCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gU3Bhd24gZGlzcGF0Y2hlc1xuICAgIHRoaXMuZGlzcGF0Y2hTcGF3blRpbWVyIC09IGR0O1xuICAgIGNvbnN0IG1heENvbmN1cnJlbnQgPSBNYXRoLm1pbig0LCAyICsgTWF0aC5mbG9vcih0aGlzLnllYXIpKTtcbiAgICBpZiAodGhpcy5kaXNwYXRjaFNwYXduVGltZXIgPD0gMCAmJiB0aGlzLmNvdXJpZXJzLmxlbmd0aCA8IG1heENvbmN1cnJlbnQpIHtcbiAgICAgIHRoaXMuc3Bhd25EaXNwYXRjaCgpO1xuICAgICAgdGhpcy5kaXNwYXRjaFNwYXduVGltZXIgPSBNYXRoLm1heCg1LjUsIDkuNSAtIHRoaXMueWVhciAqIDAuNyk7XG4gICAgfVxuXG4gICAgLy8gNS4gU3Bhd24gYmFuZGl0cyBvbiB1bmd1YXJkZWQgcm9hZHNcbiAgICB0aGlzLmJhbmRpdFNwYXduVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuYmFuZGl0U3Bhd25UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnNwYXduQmFuZGl0KCk7XG4gICAgICB0aGlzLmJhbmRpdFNwYXduVGltZXIgPSBNYXRoLm1heCgxNSwgMjQgLSB0aGlzLnllYXIgKiAyKTtcbiAgICB9XG5cbiAgICAvLyA2LiBTdGVwIGVudGl0aWVzXG4gICAgdGhpcy5zdGVwQ291cmllcnMoZHQsIGZhbHNlKTtcbiAgICB0aGlzLnN0ZXBSZXBhaXJDcmV3cyhkdCk7XG4gICAgdGhpcy5zdGVwQmFuZGl0cyhkdCk7XG4gICAgdGhpcy51cGRhdGVEdXN0KGR0KTtcbiAgICB0aGlzLmRyYXdXZWF0aGVyKGR0KTtcbiAgICB0aGlzLmRyYXdTdGFtaW5hUmFkaXVzKCk7XG4gICAgdGhpcy5yZWZyZXNoQWxsTm9kZVZpc3VhbHMoKTtcblxuICAgIC8vIDcuIFdpbiAvIExvc3MgY2hlY2tzXG4gICAgaWYgKHRoaXMubWFuZGF0ZSA8PSAwKSB7XG4gICAgICB0aGlzLm1hbmRhdGUgPSAwO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zeW5jSHVkKCk7XG4gICAgICB0aGlzLnB1Ymxpc2hXaW5kb3dTdGF0ZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICghdGhpcy5lbmRsZXNzTW9kZSAmJiB0aGlzLnByb3NwZXJpdHkgPj0gUFJPU1BFUklUWV9HT0FMKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICAgIHBsYXlTZngoJ2RlbGl2ZXInLCAwLjg1KTtcbiAgICAgIHRoaXMuc3luY0h1ZCgpO1xuICAgICAgdGhpcy5wdWJsaXNoV2luZG93U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmh1ZFN5bmNUaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5odWRTeW5jVGltZXIgPj0gMC4xNikge1xuICAgICAgdGhpcy5odWRTeW5jVGltZXIgPSAwO1xuICAgICAgdGhpcy5zeW5jSHVkKCk7XG4gICAgICB0aGlzLnB1Ymxpc2hXaW5kb3dTdGF0ZSgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcENvdXJpZXJzKGR0OiBudW1iZXIsIGFtYmllbnQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmR1c3RUaW1lciArPSBkdDtcbiAgICBjb25zdCBlbWl0RHVzdCA9IHRoaXMuZHVzdFRpbWVyID49IDAuMTQ7XG4gICAgaWYgKGVtaXREdXN0KSB0aGlzLmR1c3RUaW1lciA9IDA7XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5jb3VyaWVycy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuY291cmllcnNbaV07XG4gICAgICBpZiAoIWFtYmllbnQpIHtcbiAgICAgICAgYy50aW1lTGVmdCAtPSBkdDtcbiAgICAgICAgaWYgKGMudGltZUxlZnQgPD0gMCkge1xuICAgICAgICAgIHRoaXMubWFuZGF0ZSA9IE1hdGgubWF4KDAsIHRoaXMubWFuZGF0ZSAtIGMucGVuYWx0eU1hbmRhdGUpO1xuICAgICAgICAgIHRoaXMubWlzc2VkQ291bnQgKz0gMTtcbiAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGMueCwgYy55IC0gMjQsIGBEaXNwYXRjaCBFeHBpcmVkISAtJHtjLnBlbmFsdHlNYW5kYXRlfSVgLCAnI2ZmNmI2MScpO1xuICAgICAgICAgIHBsYXlTZngoJ2JhbmRpdCcsIDAuNTUpO1xuICAgICAgICAgIHRoaXMuZGVzdHJveUNvdXJpZXIoaSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgZnJvbU5vZGUgPSB0aGlzLm5vZGVzLmdldChjLnBhdGhbYy5zZWdtZW50SW5kZXhdKSE7XG4gICAgICBjb25zdCB0b05vZGUgPSB0aGlzLm5vZGVzLmdldChjLnBhdGhbYy5zZWdtZW50SW5kZXggKyAxXSkhO1xuICAgICAgY29uc3Qgc2VnTGVuID0gTWF0aC5tYXgoMSwgTWF0aC5oeXBvdCh0b05vZGUueCAtIGZyb21Ob2RlLngsIHRvTm9kZS55IC0gZnJvbU5vZGUueSkpO1xuXG4gICAgICAvLyBTcGVlZCBtb2RpZmllcnNcbiAgICAgIGxldCBzcGVlZCA9IGMuYmFzZVNwZWVkO1xuICAgICAgaWYgKGMuaGFzUGFpemEpIHNwZWVkICo9IDEuMztcbiAgICAgIGlmIChjLnN0YW1pbmEgPD0gMCkge1xuICAgICAgICBjLmV4aGF1c3RlZCA9IHRydWU7XG4gICAgICAgIHNwZWVkICo9IDAuMzg7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLmV4aGF1c3RlZCA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKGMuYW1idXNoZWRUaW1lciA+IDApIHtcbiAgICAgICAgYy5hbWJ1c2hlZFRpbWVyIC09IGR0O1xuICAgICAgICBzcGVlZCAqPSAwLjI1O1xuICAgICAgfVxuICAgICAgaWYgKFxuICAgICAgICB0aGlzLmJsaXp6YXJkLmFjdGl2ZSAmJlxuICAgICAgICBNYXRoLmh5cG90KGMueCAtIHRoaXMuYmxpenphcmQueCwgYy55IC0gdGhpcy5ibGl6emFyZC55KSA8PSB0aGlzLmJsaXp6YXJkLnJhZGl1c1xuICAgICAgKSB7XG4gICAgICAgIHNwZWVkICo9IDAuNzI7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGRpc3RNb3ZlZCA9IHNwZWVkICogZHQ7XG4gICAgICBjLnNlZ21lbnRQcm9ncmVzcyArPSBkaXN0TW92ZWQgLyBzZWdMZW47XG4gICAgICBjLnN0YW1pbmEgPSBNYXRoLm1heCgwLCBjLnN0YW1pbmEgLSBkaXN0TW92ZWQgKiAwLjM0KTtcblxuICAgICAgaWYgKGMuc2VnbWVudFByb2dyZXNzID49IDEpIHtcbiAgICAgICAgYy5zZWdtZW50UHJvZ3Jlc3MgPSAwO1xuICAgICAgICBjLnNlZ21lbnRJbmRleCArPSAxO1xuICAgICAgICBjb25zdCBhcnJpdmVkTm9kZSA9IHRoaXMubm9kZXMuZ2V0KGMucGF0aFtjLnNlZ21lbnRJbmRleF0pITtcblxuICAgICAgICAvLyBDaGVjayBmaW5hbCBkZXN0aW5hdGlvblxuICAgICAgICBpZiAoYy5zZWdtZW50SW5kZXggPj0gYy5wYXRoLmxlbmd0aCAtIDEpIHtcbiAgICAgICAgICBpZiAoIWFtYmllbnQpIHtcbiAgICAgICAgICAgIHRoaXMuc2lsdmVyICs9IGMucmV3YXJkU2lsdmVyO1xuICAgICAgICAgICAgdGhpcy5wcm9zcGVyaXR5ICs9IGMucmV3YXJkUHJvc3Blcml0eTtcbiAgICAgICAgICAgIHRoaXMubWFuZGF0ZSA9IE1hdGgubWluKDEwMCwgdGhpcy5tYW5kYXRlICsgNCk7XG4gICAgICAgICAgICB0aGlzLmRlbGl2ZXJlZENvdW50ICs9IDE7XG4gICAgICAgICAgICBwbGF5U2Z4KCdkZWxpdmVyJywgMC43Mik7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFxuICAgICAgICAgICAgICBhcnJpdmVkTm9kZS54LFxuICAgICAgICAgICAgICBhcnJpdmVkTm9kZS55IC0gNDIsXG4gICAgICAgICAgICAgIGArJHtjLnJld2FyZFNpbHZlcn0gQWcgICske2MucmV3YXJkUHJvc3Blcml0eX0gUHJvc3BgLFxuICAgICAgICAgICAgICAnIzliZTg5YicsXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLmRlc3Ryb3lDb3VyaWVyKGkpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gUGFzc2luZyBpbnRlcm1lZGlhdGUgaHViIG9yIFlhbSBzdGF0aW9uIC0+IGhvcnNlIHN3YXAgY2hlY2tcbiAgICAgICAgaWYgKGFycml2ZWROb2RlLmtpbmQgIT09ICd5YW0nKSB7XG4gICAgICAgICAgYy5zdGFtaW5hID0gMTAwO1xuICAgICAgICAgIGMuZXhoYXVzdGVkID0gZmFsc2U7XG4gICAgICAgIH0gZWxzZSBpZiAoYXJyaXZlZE5vZGUuYnVpbHQgJiYgYXJyaXZlZE5vZGUuZm9kZGVyID49IDEyICYmIGFycml2ZWROb2RlLndhcm10aCA+PSAxNSkge1xuICAgICAgICAgIGFycml2ZWROb2RlLmZvZGRlciA9IE1hdGgubWF4KDAsIGFycml2ZWROb2RlLmZvZGRlciAtIDE0KTtcbiAgICAgICAgICBjLnN0YW1pbmEgPSAxMDA7XG4gICAgICAgICAgYy5leGhhdXN0ZWQgPSBmYWxzZTtcbiAgICAgICAgICBpZiAoIWFtYmllbnQpIHtcbiAgICAgICAgICAgIHBsYXlTZngoJ3N3YXAnLCAwLjU1KTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoYXJyaXZlZE5vZGUueCwgYXJyaXZlZE5vZGUueSAtIDMyLCAnRnJlc2ggSG9yc2UhJywgJyNmZmU4OWMnKTtcbiAgICAgICAgICAgIHRoaXMuYnVyc3REdXN0KGFycml2ZWROb2RlLngsIGFycml2ZWROb2RlLnksIDcsIDB4ZjJkMTg0KTtcbiAgICAgICAgICB9XG4gICAgICAgIH0gZWxzZSBpZiAoIWFtYmllbnQgJiYgYXJyaXZlZE5vZGUua2luZCA9PT0gJ3lhbScpIHtcbiAgICAgICAgICBjb25zdCByZWFzb24gPSAhYXJyaXZlZE5vZGUuYnVpbHRcbiAgICAgICAgICAgID8gJ05vIFlhbSBTdGF0aW9uISdcbiAgICAgICAgICAgIDogYXJyaXZlZE5vZGUuZm9kZGVyIDwgMTJcbiAgICAgICAgICAgICAgPyAnT3V0IG9mIEZvZGRlciEnXG4gICAgICAgICAgICAgIDogJ1N0YXRpb24gRnJvemVuISc7XG4gICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChhcnJpdmVkTm9kZS54LCBhcnJpdmVkTm9kZS55IC0gMzIsIHJlYXNvbiwgJyNmZjdkNmInKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBJbnRlcnBvbGF0ZSBwb3NpdGlvblxuICAgICAgY29uc3QgY3VyQSA9IHRoaXMubm9kZXMuZ2V0KGMucGF0aFtjLnNlZ21lbnRJbmRleF0pITtcbiAgICAgIGNvbnN0IGN1ckIgPSB0aGlzLm5vZGVzLmdldChjLnBhdGhbYy5zZWdtZW50SW5kZXggKyAxXSkhO1xuICAgICAgYy54ID0gUGhhc2VyLk1hdGguTGluZWFyKGN1ckEueCwgY3VyQi54LCBjLnNlZ21lbnRQcm9ncmVzcyk7XG4gICAgICBjLnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoY3VyQS55LCBjdXJCLnksIGMuc2VnbWVudFByb2dyZXNzKTtcbiAgICAgIGMuYW5nbGUgPSBNYXRoLmF0YW4yKGN1ckIueSAtIGN1ckEueSwgY3VyQi54IC0gY3VyQS54KTtcblxuICAgICAgLy8gVXBkYXRlIHZpc3VhbHNcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuY291cmllclZpc3VhbHMuZ2V0KGMuaWQpO1xuICAgICAgaWYgKHZpcykge1xuICAgICAgICB2aXMuY29udGFpbmVyLnNldFBvc2l0aW9uKGMueCwgYy55KTtcbiAgICAgICAgdmlzLnNwcml0ZS5zZXRSb3RhdGlvbihjLmFuZ2xlKTtcbiAgICAgICAgdmlzLnJpbmcuY2xlYXIoKTtcbiAgICAgICAgY29uc3QgcmluZ0NvbG9yID0gYy5oYXNQYWl6YVxuICAgICAgICAgID8gMHhkOWVjZmZcbiAgICAgICAgICA6IGMudHlwZSA9PT0gJ2RlY3JlZSdcbiAgICAgICAgICAgID8gMHhlODRhM2ZcbiAgICAgICAgICAgIDogYy50eXBlID09PSAnaW50ZWwnXG4gICAgICAgICAgICAgID8gMHg1OWE5ZmZcbiAgICAgICAgICAgICAgOiAweDU3Yzk3YTtcbiAgICAgICAgdmlzLnJpbmcubGluZVN0eWxlKGMuaGFzUGFpemEgPyAzIDogMiwgcmluZ0NvbG9yLCAwLjkpO1xuICAgICAgICB2aXMucmluZy5zdHJva2VDaXJjbGUoMCwgMCwgYy50eXBlID09PSAnY2FyYXZhbicgPyAyNCA6IDIwKTtcblxuICAgICAgICBpZiAoYy5oYXNQYWl6YSkge1xuICAgICAgICAgIHZpcy5iYWRnZS5zZXRUZXh0KCdQQUlaQScpLnNldENvbG9yKCcjZThmNGZmJyk7XG4gICAgICAgIH0gZWxzZSBpZiAoYy5leGhhdXN0ZWQpIHtcbiAgICAgICAgICB2aXMuYmFkZ2Uuc2V0VGV4dCgnVElSRUQnKS5zZXRDb2xvcignI2ZmODA3NScpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHZpcy5iYWRnZS5zZXRUZXh0KGAke01hdGguY2VpbChjLnRpbWVMZWZ0KX1zYCkuc2V0Q29sb3IoJyNmZmU4YTMnKTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAoZW1pdER1c3QgJiYgIWMuZXhoYXVzdGVkKSB7XG4gICAgICAgIHRoaXMuZHVzdFB1ZmZzLnB1c2goe1xuICAgICAgICAgIHg6IGMueCAtIE1hdGguY29zKGMuYW5nbGUpICogMTYsXG4gICAgICAgICAgeTogYy55IC0gTWF0aC5zaW4oYy5hbmdsZSkgKiAxNixcbiAgICAgICAgICByOiAzLjUgKyBNYXRoLnJhbmRvbSgpICogMi41LFxuICAgICAgICAgIGFscGhhOiAwLjU1LFxuICAgICAgICAgIGNvbG9yOiAweGU2Yzg4YSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkZXN0cm95Q291cmllcihpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgYyA9IHRoaXMuY291cmllcnNbaW5kZXhdO1xuICAgIHRoaXMuY291cmllclZpc3VhbHMuZ2V0KGMuaWQpPy5jb250YWluZXIuZGVzdHJveSgpO1xuICAgIHRoaXMuY291cmllclZpc3VhbHMuZGVsZXRlKGMuaWQpO1xuICAgIHRoaXMuY291cmllcnMuc3BsaWNlKGluZGV4LCAxKTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcFJlcGFpckNyZXdzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5yZXBhaXJDcmV3cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgY3JldyA9IHRoaXMucmVwYWlyQ3Jld3NbaV07XG4gICAgICBjb25zdCBhID0gdGhpcy5ub2Rlcy5nZXQoY3Jldy5wYXRoW2NyZXcuc2VnbWVudEluZGV4XSkhO1xuICAgICAgY29uc3QgYiA9IHRoaXMubm9kZXMuZ2V0KGNyZXcucGF0aFtjcmV3LnNlZ21lbnRJbmRleCArIDFdKSE7XG4gICAgICBjb25zdCBzZWdMZW4gPSBNYXRoLm1heCgxLCBNYXRoLmh5cG90KGIueCAtIGEueCwgYi55IC0gYS55KSk7XG5cbiAgICAgIGNyZXcuc2VnbWVudFByb2dyZXNzICs9IChjcmV3LnNwZWVkICogZHQpIC8gc2VnTGVuO1xuICAgICAgaWYgKGNyZXcuc2VnbWVudFByb2dyZXNzID49IDEpIHtcbiAgICAgICAgY3Jldy5zZWdtZW50UHJvZ3Jlc3MgPSAwO1xuICAgICAgICBjcmV3LnNlZ21lbnRJbmRleCArPSAxO1xuICAgICAgICBjb25zdCBhcnJpdmVkID0gdGhpcy5ub2Rlcy5nZXQoY3Jldy5wYXRoW2NyZXcuc2VnbWVudEluZGV4XSkhO1xuICAgICAgICBpZiAoYXJyaXZlZC5raW5kID09PSAneWFtJyAmJiBhcnJpdmVkLmJ1aWx0KSB7XG4gICAgICAgICAgYXJyaXZlZC5mb2RkZXIgPSBhcnJpdmVkLm1heEZvZGRlcjtcbiAgICAgICAgICBhcnJpdmVkLndhcm10aCA9IDEwMDtcbiAgICAgICAgICBhcnJpdmVkLnJlcGFpckluY29taW5nID0gZmFsc2U7XG4gICAgICAgICAgdGhpcy5yZWZyZXNoTm9kZVZpc3VhbChhcnJpdmVkKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjcmV3LnNlZ21lbnRJbmRleCA+PSBjcmV3LnBhdGgubGVuZ3RoIC0gMSkge1xuICAgICAgICAgIHBsYXlTZngoJ3Jlc3RvY2snLCAwLjcpO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoYXJyaXZlZC54LCBhcnJpdmVkLnkgLSAzNiwgJ0Z1bGx5IFJlc3RvY2tlZCEnLCAnIzliZTg5YicpO1xuICAgICAgICAgIHRoaXMuY3Jld1Zpc3VhbHMuZ2V0KGNyZXcuaWQpPy5kZXN0cm95KCk7XG4gICAgICAgICAgdGhpcy5jcmV3VmlzdWFscy5kZWxldGUoY3Jldy5pZCk7XG4gICAgICAgICAgdGhpcy5yZXBhaXJDcmV3cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgY3VyQSA9IHRoaXMubm9kZXMuZ2V0KGNyZXcucGF0aFtjcmV3LnNlZ21lbnRJbmRleF0pITtcbiAgICAgIGNvbnN0IGN1ckIgPSB0aGlzLm5vZGVzLmdldChjcmV3LnBhdGhbY3Jldy5zZWdtZW50SW5kZXggKyAxXSkhO1xuICAgICAgY3Jldy54ID0gUGhhc2VyLk1hdGguTGluZWFyKGN1ckEueCwgY3VyQi54LCBjcmV3LnNlZ21lbnRQcm9ncmVzcyk7XG4gICAgICBjcmV3LnkgPSBQaGFzZXIuTWF0aC5MaW5lYXIoY3VyQS55LCBjdXJCLnksIGNyZXcuc2VnbWVudFByb2dyZXNzKTtcbiAgICAgIGNyZXcuYW5nbGUgPSBNYXRoLmF0YW4yKGN1ckIueSAtIGN1ckEueSwgY3VyQi54IC0gY3VyQS54KTtcblxuICAgICAgY29uc3Qgc3ByID0gdGhpcy5jcmV3VmlzdWFscy5nZXQoY3Jldy5pZCk7XG4gICAgICBpZiAoc3ByKSB7XG4gICAgICAgIHNwci5zZXRQb3NpdGlvbihjcmV3LngsIGNyZXcueSkuc2V0Um90YXRpb24oY3Jldy5hbmdsZSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGVwQmFuZGl0cyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuYmFuZGl0cy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgYiA9IHRoaXMuYmFuZGl0c1tpXTtcbiAgICAgIGIudHRsIC09IGR0O1xuICAgICAgaWYgKGIudHRsIDw9IDApIHtcbiAgICAgICAgdGhpcy5yZW1vdmVCYW5kaXQoaSk7XG4gICAgICAgIHRoaXMuZHJhd1JvYWRzKCk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBhID0gdGhpcy5ub2Rlcy5nZXQoYi5lZGdlRnJvbSkhO1xuICAgICAgY29uc3QgdG8gPSB0aGlzLm5vZGVzLmdldChiLmVkZ2VUbykhO1xuICAgICAgYi50ICs9IGIuZGlyICogZHQgKiAwLjE0O1xuICAgICAgaWYgKGIudCA+IDAuNzIpIHtcbiAgICAgICAgYi50ID0gMC43MjtcbiAgICAgICAgYi5kaXIgPSAtMTtcbiAgICAgIH0gZWxzZSBpZiAoYi50IDwgMC4yOCkge1xuICAgICAgICBiLnQgPSAwLjI4O1xuICAgICAgICBiLmRpciA9IDE7XG4gICAgICB9XG4gICAgICBiLnggPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS54LCB0by54LCBiLnQpO1xuICAgICAgYi55ID0gUGhhc2VyLk1hdGguTGluZWFyKGEueSwgdG8ueSwgYi50KTtcbiAgICAgIGIuYW5nbGUgPSBNYXRoLmF0YW4yKCh0by55IC0gYS55KSAqIGIuZGlyLCAodG8ueCAtIGEueCkgKiBiLmRpcik7XG5cbiAgICAgIGNvbnN0IGNvbnQgPSB0aGlzLmJhbmRpdFZpc3VhbHMuZ2V0KGIuaWQpO1xuICAgICAgaWYgKGNvbnQpIHtcbiAgICAgICAgY29udC5zZXRQb3NpdGlvbihiLngsIGIueSk7XG4gICAgICAgIGNvbnN0IHNwciA9IGNvbnQubGlzdFsxXSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gICAgICAgIHNwcj8uc2V0Um90YXRpb24oYi5hbmdsZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIENoZWNrIGNvbGxpc2lvbiB3aXRoIGNvdXJpZXJzXG4gICAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jb3VyaWVycykge1xuICAgICAgICBpZiAoTWF0aC5oeXBvdChjLnggLSBiLngsIGMueSAtIGIueSkgPCAzNCkge1xuICAgICAgICAgIGlmIChjLmhhc1BhaXphKSB7XG4gICAgICAgICAgICAvLyBQYWl6YSBzY2F0dGVycyBiYW5kaXRzIVxuICAgICAgICAgICAgdGhpcy5wcm9zcGVyaXR5ICs9IDI1O1xuICAgICAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChiLngsIGIueSAtIDMwLCAnUGFpemEgRGV0ZXJyZWQgQmFuZGl0cyEgKzI1JywgJyNlMmVjZjUnKTtcbiAgICAgICAgICAgIHBsYXlTZngoJ3BhaXphJywgMC42NSk7XG4gICAgICAgICAgICB0aGlzLnJlbW92ZUJhbmRpdChpKTtcbiAgICAgICAgICAgIHRoaXMuZHJhd1JvYWRzKCk7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgICB9IGVsc2UgaWYgKGMuYW1idXNoZWRUaW1lciA8PSAwKSB7XG4gICAgICAgICAgICBjLmFtYnVzaGVkVGltZXIgPSAzLjI7XG4gICAgICAgICAgICBjLnN0YW1pbmEgPSBNYXRoLm1heCgwLCBjLnN0YW1pbmEgLSAzNSk7XG4gICAgICAgICAgICB0aGlzLm1hbmRhdGUgPSBNYXRoLm1heCgwLCB0aGlzLm1hbmRhdGUgLSA2KTtcbiAgICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoYy54LCBjLnkgLSAzMCwgJ0FtYnVzaGVkISBJc3N1ZSBQYWl6YSEnLCAnI2ZmNmI2MScpO1xuICAgICAgICAgICAgcGxheVNmeCgnYmFuZGl0JywgMC42NSk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidXJzdER1c3QoeDogbnVtYmVyLCB5OiBudW1iZXIsIGNvdW50OiBudW1iZXIsIGNvbG9yOiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChNYXRoLlBJICogMiAqIGkpIC8gY291bnQ7XG4gICAgICBjb25zdCBkaXN0ID0gOCArIE1hdGgucmFuZG9tKCkgKiAxNDtcbiAgICAgIHRoaXMuZHVzdFB1ZmZzLnB1c2goe1xuICAgICAgICB4OiB4ICsgTWF0aC5jb3MoYW5nKSAqIGRpc3QsXG4gICAgICAgIHk6IHkgKyBNYXRoLnNpbihhbmcpICogZGlzdCxcbiAgICAgICAgcjogNCArIE1hdGgucmFuZG9tKCkgKiAzLFxuICAgICAgICBhbHBoYTogMC43LFxuICAgICAgICBjb2xvcixcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlRHVzdChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5wYXJ0aWNsZUdmeC5jbGVhcigpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmR1c3RQdWZmcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMuZHVzdFB1ZmZzW2ldO1xuICAgICAgcC5hbHBoYSAtPSBkdCAqIDAuOTtcbiAgICAgIHAuciArPSBkdCAqIDU7XG4gICAgICBpZiAocC5hbHBoYSA8PSAwKSB7XG4gICAgICAgIHRoaXMuZHVzdFB1ZmZzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICB0aGlzLnBhcnRpY2xlR2Z4LmZpbGxTdHlsZShwLmNvbG9yLCBwLmFscGhhKTtcbiAgICAgIHRoaXMucGFydGljbGVHZnguZmlsbENpcmNsZShwLngsIHAueSwgcC5yKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdXZWF0aGVyKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLndlYXRoZXJHZnguY2xlYXIoKTtcbiAgICBpZiAoIXRoaXMuYmxpenphcmQuYWN0aXZlKSByZXR1cm47XG5cbiAgICAvLyBUcmFuc2x1Y2VudCBpY3kgc3Rvcm0gY2lyY2xlXG4gICAgdGhpcy53ZWF0aGVyR2Z4LmZpbGxTdHlsZSgweGNjZWFmZiwgMC4yMik7XG4gICAgdGhpcy53ZWF0aGVyR2Z4LmZpbGxDaXJjbGUodGhpcy5ibGl6emFyZC54LCB0aGlzLmJsaXp6YXJkLnksIHRoaXMuYmxpenphcmQucmFkaXVzKTtcbiAgICB0aGlzLndlYXRoZXJHZngubGluZVN0eWxlKDMsIDB4ZThmN2ZmLCAwLjU1KTtcbiAgICB0aGlzLndlYXRoZXJHZnguc3Ryb2tlQ2lyY2xlKHRoaXMuYmxpenphcmQueCwgdGhpcy5ibGl6emFyZC55LCB0aGlzLmJsaXp6YXJkLnJhZGl1cyk7XG5cbiAgICAvLyBTd2lybGluZyBzbm93IHN0cmVha3MgaW5zaWRlIGJsaXp6YXJkIHJhZGl1c1xuICAgIHRoaXMud2VhdGhlckdmeC5maWxsU3R5bGUoMHhmZmZmZmYsIDAuOCk7XG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc25vd0ZsYWtlcykge1xuICAgICAgcy54ICs9IHMudnggKiBkdDtcbiAgICAgIHMueSArPSBzLnZ5ICogZHQ7XG4gICAgICBpZiAocy54IDwgMCkgcy54ICs9IFdPUkxEX1dJRFRIO1xuICAgICAgaWYgKHMueSA+IFdPUkxEX0hFSUdIVCkgcy55IC09IFdPUkxEX0hFSUdIVDtcbiAgICAgIGlmIChNYXRoLmh5cG90KHMueCAtIHRoaXMuYmxpenphcmQueCwgcy55IC0gdGhpcy5ibGl6emFyZC55KSA8PSB0aGlzLmJsaXp6YXJkLnJhZGl1cykge1xuICAgICAgICB0aGlzLndlYXRoZXJHZnguZmlsbENpcmNsZShzLngsIHMueSwgcy5zaXplKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdUZXh0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtc2c6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBtc2csIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwYWNlTW9ubywgbW9ub3NwYWNlJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMWYxNDBjJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDQwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gMzQsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxMzUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY0h1ZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuaHVkKSByZXR1cm47XG4gICAgbGV0IGJ1aWx0U3RhdGlvbnMgPSAwO1xuICAgIGxldCB0b3RhbFlhbVNpdGVzID0gMDtcbiAgICBmb3IgKGNvbnN0IG4gb2YgdGhpcy5ub2Rlcy52YWx1ZXMoKSkge1xuICAgICAgaWYgKG4ua2luZCA9PT0gJ3lhbScpIHtcbiAgICAgICAgdG90YWxZYW1TaXRlcyArPSAxO1xuICAgICAgICBpZiAobi5idWlsdCkgYnVpbHRTdGF0aW9ucyArPSAxO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHNuYXA6IEh1ZFNuYXBzaG90ID0ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNpbHZlcjogdGhpcy5zaWx2ZXIsXG4gICAgICBwcm9zcGVyaXR5OiB0aGlzLnByb3NwZXJpdHksXG4gICAgICBwcm9zcGVyaXR5R29hbDogUFJPU1BFUklUWV9HT0FMLFxuICAgICAgbWFuZGF0ZTogdGhpcy5tYW5kYXRlLFxuICAgICAgc2Vhc29uOiBTRUFTT05TW3RoaXMuc2Vhc29uSW5kZXhdLFxuICAgICAgeWVhcjogdGhpcy55ZWFyLFxuICAgICAgc2Vhc29uUHJvZ3Jlc3M6IHRoaXMuc2Vhc29uVGltZXIgLyBTRUFTT05fRFVSQVRJT04sXG4gICAgICBkZWxpdmVyZWRDb3VudDogdGhpcy5kZWxpdmVyZWRDb3VudCxcbiAgICAgIG1pc3NlZENvdW50OiB0aGlzLm1pc3NlZENvdW50LFxuICAgICAgYnVpbHRTdGF0aW9ucyxcbiAgICAgIHRvdGFsWWFtU2l0ZXMsXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgc3BlZWRNdWx0aXBsaWVyOiB0aGlzLnNwZWVkTXVsdGlwbGllcixcbiAgICAgIG11dGVkOiBzb3VuZC5pc011dGVkKCksXG4gICAgICB0dXRvcmlhbFN0ZXA6IHRoaXMudHV0b3JpYWxTdGVwLFxuICAgICAgZW5kbGVzc01vZGU6IHRoaXMuZW5kbGVzc01vZGUsXG4gICAgICBibGl6emFyZEFjdGl2ZTogdGhpcy5ibGl6emFyZC5hY3RpdmUsXG4gICAgICBibGl6emFyZFJlZ2lvbjogdGhpcy5ibGl6emFyZC5hY3RpdmUgPyB0aGlzLmJsaXp6YXJkLnJlZ2lvbiA6IG51bGwsXG4gICAgICBjb3VyaWVyczogdGhpcy5jb3VyaWVycyxcbiAgICAgIHNlbGVjdGVkTm9kZTogdGhpcy5zZWxlY3RlZE5vZGVJZCA/ICh0aGlzLm5vZGVzLmdldCh0aGlzLnNlbGVjdGVkTm9kZUlkKSA/PyBudWxsKSA6IG51bGwsXG4gICAgICBzZWxlY3RlZEJhbmRpdDogdGhpcy5zZWxlY3RlZEJhbmRpdElkXG4gICAgICAgID8gKHRoaXMuYmFuZGl0cy5maW5kKChiKSA9PiBiLmlkID09PSB0aGlzLnNlbGVjdGVkQmFuZGl0SWQpID8/IG51bGwpXG4gICAgICAgIDogbnVsbCxcbiAgICB9O1xuXG4gICAgdGhpcy5odWQucmVuZGVyKHNuYXApO1xuICB9XG5cbiAgcHVibGljIHB1Ymxpc2hXaW5kb3dTdGF0ZSgpOiB2b2lkIHtcbiAgICBsZXQgYnVpbHRTdGF0aW9ucyA9IDA7XG4gICAgZm9yIChjb25zdCBuIG9mIHRoaXMubm9kZXMudmFsdWVzKCkpIHtcbiAgICAgIGlmIChuLmtpbmQgPT09ICd5YW0nICYmIG4uYnVpbHQpIGJ1aWx0U3RhdGlvbnMgKz0gMTtcbiAgICB9XG5cbiAgICBjb25zdCBhY3RpdmVOb2RlID0gdGhpcy5zZWxlY3RlZE5vZGVJZFxuICAgICAgPyB0aGlzLm5vZGVzLmdldCh0aGlzLnNlbGVjdGVkTm9kZUlkKVxuICAgICAgOiB0aGlzLm5vZGVzLmdldCgnc2FtYXJrYW5kJyk7XG5cbiAgICBpZiAod2luZG93LmdhbWUpIHtcbiAgICAgIHdpbmRvdy5nYW1lLnN0YXRlID0ge1xuICAgICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgICBzY29yZTogTWF0aC5yb3VuZCh0aGlzLnByb3NwZXJpdHkpLFxuICAgICAgICBsaXZlczogTWF0aC5yb3VuZCh0aGlzLm1hbmRhdGUpLFxuICAgICAgICBzaWx2ZXI6IE1hdGgucm91bmQodGhpcy5zaWx2ZXIpLFxuICAgICAgICBtYW5kYXRlOiBNYXRoLnJvdW5kKHRoaXMubWFuZGF0ZSksXG4gICAgICAgIHNlYXNvbjogU0VBU09OU1t0aGlzLnNlYXNvbkluZGV4XSxcbiAgICAgICAgeWVhcjogdGhpcy55ZWFyLFxuICAgICAgICBidWlsdFN0YXRpb25zLFxuICAgICAgICBhY3RpdmVDb3VyaWVyczogdGhpcy5jb3VyaWVycy5sZW5ndGgsXG4gICAgICAgIGFjdGl2ZUJhbmRpdHM6IHRoaXMuYmFuZGl0cy5sZW5ndGgsXG4gICAgICAgIHBsYXllcjoge1xuICAgICAgICAgIHg6IE1hdGgucm91bmQoYWN0aXZlTm9kZT8ueCA/PyBXT1JMRF9XSURUSCAvIDIpLFxuICAgICAgICAgIHk6IE1hdGgucm91bmQoYWN0aXZlTm9kZT8ueSA/PyBXT1JMRF9IRUlHSFQgLyAyKSxcbiAgICAgICAgfSxcbiAgICAgIH07XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICAgIHRoaXMuc3luY0h1ZCgpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjb25zdCBzb3VuZCA9IGNyZWF0ZUF1ZGlvKHtcbiAgYmdtVm9sdW1lOiAwLjM0LFxuICBzZnhWb2x1bWU6IDAuNjUsXG4gIG11dGVTdG9yYWdlS2V5OiAneWFtX3JlbGF5X211dGVkJyxcbiAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbn0pO1xuXG5sZXQgbG9hZGVkID0gZmFsc2U7XG5sZXQgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gaW5pdEF1ZGlvKCk6IFByb21pc2U8dm9pZD4ge1xuICBzb3VuZC51bmxvY2soKTtcbiAgaWYgKCFsb2FkZWQpIHtcbiAgICBsb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHNvdW5kLmxvYWQoe1xuICAgICAgYmdtOiAnYXNzZXRzL2F1ZGlvL3N0ZXBwZV90aGVtZS5tcDMnLFxuICAgICAgYnVpbGQ6ICdhc3NldHMvYXVkaW8vc3RhdGlvbl9idWlsZC53YXYnLFxuICAgICAgcmVzdG9jazogJ2Fzc2V0cy9hdWRpby9mb2RkZXJfcmVzdG9jay53YXYnLFxuICAgICAgcGFpemE6ICdhc3NldHMvYXVkaW8vcGFpemFfc3RhbXAud2F2JyxcbiAgICAgIGRlY3JlZTogJ2Fzc2V0cy9hdWRpby9kZWNyZWVfaG9ybi53YXYnLFxuICAgICAgc3dhcDogJ2Fzc2V0cy9hdWRpby9ob3JzZV9zd2FwLndhdicsXG4gICAgICBkZWxpdmVyOiAnYXNzZXRzL2F1ZGlvL2RlbGl2ZXJ5X2NvbXBsZXRlLndhdicsXG4gICAgICBiYW5kaXQ6ICdhc3NldHMvYXVkaW8vYmFuZGl0X2FsZXJ0LndhdicsXG4gICAgICBibGl6emFyZDogJ2Fzc2V0cy9hdWRpby9ibGl6emFyZF93aW5kLndhdicsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby91aV9jbGljay53YXYnLFxuICAgIH0pO1xuICB9XG4gIGlmICghYmdtU3RhcnRlZCkge1xuICAgIGJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgIHNvdW5kLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gcGxheVNmeChcbiAga2V5OiAnYnVpbGQnIHwgJ3Jlc3RvY2snIHwgJ3BhaXphJyB8ICdkZWNyZWUnIHwgJ3N3YXAnIHwgJ2RlbGl2ZXInIHwgJ2JhbmRpdCcgfCAnYmxpenphcmQnIHwgJ2NsaWNrJyxcbiAgdm9sdW1lID0gMC42NSxcbik6IHZvaWQge1xuICBpZiAoIWxvYWRlZCkgcmV0dXJuO1xuICBzb3VuZC5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNSB9KTtcbn1cbiIsICJpbXBvcnQgeyBDT1NUUyB9IGZyb20gJy4vbWFwRGF0YSc7XG5pbXBvcnQgeyBCYW5kaXRFbnRpdHksIENvdXJpZXJFbnRpdHksIEh1ZFNuYXBzaG90LCBTdGF0aW9uU3RhdGUgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uQ29udGludWVFbmRsZXNzOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVBhdXNlOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZVNwZWVkOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IHZvaWQ7XG4gIG9uRGlzbWlzc0hpbnQ6ICgpID0+IHZvaWQ7XG4gIG9uQ2xvc2VJbnNwZWN0b3I6ICgpID0+IHZvaWQ7XG4gIG9uQnVpbGRTdGF0aW9uOiAobm9kZUlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uUmVzdG9ja0ZvZGRlcjogKG5vZGVJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvblN0b2tlV2FybXRoOiAobm9kZUlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uRGlzcGF0Y2hSZXBhaXI6IChub2RlSWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgb25VcGdyYWRlU3RhdGlvbjogKG5vZGVJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvbklzc3VlUGFpemE6IChjb3VyaWVySWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgb25Gb2N1c0NvdXJpZXI6IChjb3VyaWVySWQ6IHN0cmluZykgPT4gdm9pZDtcbiAgb25QYXRyb2xCYW5kaXQ6IChiYW5kaXRJZDogc3RyaW5nKSA9PiB2b2lkO1xufVxuXG5jb25zdCBUVVRPUklBTF9TVEVQUyA9IFtcbiAgJ0NsaWNrIGEgZGFzaGVkIFlhbSBzaXRlIG9uIHRoZSBzdGVwcGUgKGxpa2UgRHp1bmdhcmlhIFBhc3MpIHRvIGJ1aWxkIGEgaG9yc2UtZXhjaGFuZ2Ugc3RhdGlvbiAoNTUgQWcpLicsXG4gICdDbGljayBhIGNvdXJpZXIgb3IgY2xpY2sgXCJQYWl6YSAoMjUgQWcpXCIgb24gYSBkaXNwYXRjaCBjYXJkIGZvciArMzAlIHNwZWVkIGFuZCBiYW5kaXQgaW1tdW5pdHkuJyxcbiAgJ1dhdGNoIHN0YXRpb24gRm9kZGVyICYgV2ludGVyIFdhcm10aCBcdTIwMTQgY2xpY2sgYW55IFlhbSBzdGF0aW9uIHRvIHJlc3RvY2ssIHN0b2tlIGhlYXJ0aHMsIG9yIHNlbmQgYSBSZXBhaXIgQ3JldyEnLFxuXTtcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGNiOiBIdWRDYWxsYmFja3M7XG4gIHByaXZhdGUgdWlMYXllciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1sYXllcicpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1vdmVybGF5JykhO1xuICBwcml2YXRlIHN0YXRTaWx2ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1zaWx2ZXInKSE7XG4gIHByaXZhdGUgc3RhdFByb3NwZXJpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1wcm9zcGVyaXR5JykhO1xuICBwcml2YXRlIHN0YXRNYW5kYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtbWFuZGF0ZScpITtcbiAgcHJpdmF0ZSBzdGF0U2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtc2Vhc29uJykhO1xuICBwcml2YXRlIHNlYXNvbkJhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFzb24tYmFyJykhO1xuICBwcml2YXRlIGJ0blNwZWVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZCcpITtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSE7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpITtcbiAgcHJpdmF0ZSBoaW50QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtYmFubmVyJykhO1xuICBwcml2YXRlIGhpbnRTdGVwVGFnID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtc3RlcC10YWcnKSE7XG4gIHByaXZhdGUgaGludFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGludC10ZXh0JykhO1xuICBwcml2YXRlIGFsZXJ0VG9hc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWxlcnQtdG9hc3QnKSE7XG4gIHByaXZhdGUgZGlzcGF0Y2hMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLWxpc3QnKSE7XG4gIHByaXZhdGUgaW5zcGVjdG9yQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwZWN0b3ItY2FyZCcpITtcbiAgcHJpdmF0ZSBpbnNwVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC10aXRsZScpITtcbiAgcHJpdmF0ZSBpbnNwU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3Atc3ViJykhO1xuICBwcml2YXRlIGluc3BNZXRlcnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1tZXRlcnMnKSE7XG4gIHByaXZhdGUgaW5zcEFjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1hY3Rpb25zJykhO1xuXG4gIHByaXZhdGUgZW5kQ3Jlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWNyZXN0JykhO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmREZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1kZXNjJykhO1xuICBwcml2YXRlIGVuZFByb3NwZXJpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXByb3NwZXJpdHknKSE7XG4gIHByaXZhdGUgZW5kRGVsaXZlcmVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1kZWxpdmVyZWQnKSE7XG4gIHByaXZhdGUgZW5kU3RhdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXRpb25zJykhO1xuICBwcml2YXRlIGJ0bkVuZGxlc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVuZGxlc3MnKSE7XG5cbiAgcHJpdmF0ZSB0b2FzdFRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGhpbnREaXNtaXNzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsYXN0RGlzcGF0Y2hLZXkgPSAnJztcbiAgcHJpdmF0ZSBsYXN0SW5zcGVjdG9yS2V5ID0gJyc7XG5cbiAgY29uc3RydWN0b3IoY2FsbGJhY2tzOiBIdWRDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNiID0gY2FsbGJhY2tzO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0QnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpITtcbiAgICBzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25TdGFydCgpKTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25SZXN0YXJ0KCkpO1xuICAgIHRoaXMuYnRuRW5kbGVzcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Db250aW51ZUVuZGxlc3MoKSk7XG4gICAgdGhpcy5idG5QYXVzZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVQYXVzZSgpKTtcbiAgICB0aGlzLmJ0blNwZWVkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblRvZ2dsZVNwZWVkKCkpO1xuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25Ub2dnbGVNdXRlKCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoaW50LWNsb3NlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5oaW50RGlzbWlzc2VkID0gdHJ1ZTtcbiAgICAgIHRoaXMuaGludEJhbm5lci5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgICB0aGlzLmNiLm9uRGlzbWlzc0hpbnQoKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1jbG9zZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25DbG9zZUluc3BlY3RvcigpKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldFR1dG9yaWFsVmlzaWJpbGl0eSgpOiB2b2lkIHtcbiAgICB0aGlzLmhpbnREaXNtaXNzZWQgPSBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93VG9hc3QobWVzc2FnZTogc3RyaW5nLCBraW5kOiAnd2FybicgfCAnaW5mbycgfCAnc3VjY2VzcycgPSAnd2FybicpOiB2b2lkIHtcbiAgICB0aGlzLmFsZXJ0VG9hc3QudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMuYWxlcnRUb2FzdC5jbGFzc05hbWUgPSBgdmlzaWJsZSAke2tpbmQgPT09ICd3YXJuJyA/ICcnIDoga2luZH1gLnRyaW0oKTtcbiAgICBpZiAodGhpcy50b2FzdFRpbWVvdXQgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy50b2FzdFRpbWVvdXQpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZW91dCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIHRoaXMuYWxlcnRUb2FzdC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSwgMzIwMCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHNuYXA6IEh1ZFNuYXBzaG90KTogdm9pZCB7XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gICAgICB0aGlzLnVpTGF5ZXIuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2h1ZC1oaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgdGhpcy51aUxheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcblxuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3ZpY3RvcnknIHx8IHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaHVkLWhpZGRlbicpO1xuICAgICAgaWYgKHNuYXAuc2NyZWVuID09PSAndmljdG9yeScpIHtcbiAgICAgICAgdGhpcy5lbmRDcmVzdC50ZXh0Q29udGVudCA9ICdJbXBlcmlhbCBWaWN0b3J5JztcbiAgICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdQYXggTW9uZ29saWNhIEFjaGlldmVkISc7XG4gICAgICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ1lvdXIgWWFtIHJlbGF5IHVuaXRlcyBFdXJhc2lhIGluIHJhcGlkIGludGVsbGlnZW5jZSBhbmQgYm9vbWluZyBTaWxrIFJvYWQgdHJhZGUuJztcbiAgICAgICAgdGhpcy5idG5FbmRsZXNzLmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZW5kQ3Jlc3QudGV4dENvbnRlbnQgPSAnTWFuZGF0ZSBDb2xsYXBzZWQnO1xuICAgICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gJ1RoZSBZYW0gSGFzIEZhbGxlbiBTaWxlbnQnO1xuICAgICAgICB0aGlzLmVuZERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdTdXBwbHkgZ2FwcyBhbmQgYmFuZGl0cnkgYnJva2UgdGhlIGltcGVyaWFsIHJlbGF5LiBSZWJ1aWxkIHN0cm9uZ2VyIHN0YXRpb25zIGFuZCBndWFyZCB1cmdlbnQgZGVjcmVlcy4nO1xuICAgICAgICB0aGlzLmJ0bkVuZGxlc3MuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgICAgfVxuICAgICAgdGhpcy5lbmRQcm9zcGVyaXR5LnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGgucm91bmQoc25hcC5wcm9zcGVyaXR5KSk7XG4gICAgICB0aGlzLmVuZERlbGl2ZXJlZC50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmRlbGl2ZXJlZENvdW50KTtcbiAgICAgIHRoaXMuZW5kU3RhdGlvbnMudGV4dENvbnRlbnQgPSBgJHtzbmFwLmJ1aWx0U3RhdGlvbnN9LyR7c25hcC50b3RhbFlhbVNpdGVzfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdodWQtaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gVG9wIGJhciBzdGF0c1xuICAgIHRoaXMuc3RhdFNpbHZlci50ZXh0Q29udGVudCA9IGAke01hdGguZmxvb3Ioc25hcC5zaWx2ZXIpfSBBZ2A7XG4gICAgdGhpcy5zdGF0UHJvc3Blcml0eS50ZXh0Q29udGVudCA9IHNuYXAuZW5kbGVzc01vZGVcbiAgICAgID8gYCR7TWF0aC5mbG9vcihzbmFwLnByb3NwZXJpdHkpfWBcbiAgICAgIDogYCR7TWF0aC5mbG9vcihzbmFwLnByb3NwZXJpdHkpfSAvICR7c25hcC5wcm9zcGVyaXR5R29hbH1gO1xuICAgIHRoaXMuc3RhdE1hbmRhdGUudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKHNuYXAubWFuZGF0ZSl9JWA7XG4gICAgdGhpcy5zdGF0TWFuZGF0ZS5jbGFzc05hbWUgPVxuICAgICAgJ3N0YXQtdmFsdWUgJyArXG4gICAgICAoc25hcC5tYW5kYXRlID49IDYwID8gJ21hbmRhdGUtb2snIDogc25hcC5tYW5kYXRlID49IDMwID8gJ21hbmRhdGUtd2FybicgOiAnbWFuZGF0ZS1jcml0Jyk7XG5cbiAgICBjb25zdCBibGl6emFyZFRhZyA9IHNuYXAuYmxpenphcmRBY3RpdmUgPyAnIFx1Mjc0NCcgOiAnJztcbiAgICB0aGlzLnN0YXRTZWFzb24udGV4dENvbnRlbnQgPSBgJHtzbmFwLnNlYXNvbn0gWSR7c25hcC55ZWFyfSR7YmxpenphcmRUYWd9YDtcbiAgICB0aGlzLnNlYXNvbkJhci5zdHlsZS53aWR0aCA9IGAke01hdGgucm91bmQoc25hcC5zZWFzb25Qcm9ncmVzcyAqIDEwMCl9JWA7XG5cbiAgICB0aGlzLmJ0blNwZWVkLnRleHRDb250ZW50ID0gYCR7c25hcC5zcGVlZE11bHRpcGxpZXJ9eGA7XG4gICAgdGhpcy5idG5TcGVlZC5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzbmFwLnNwZWVkTXVsdGlwbGllciA+IDEpO1xuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzbmFwLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcbiAgICB0aGlzLmJ0blBhdXNlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAucGF1c2VkKTtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBzbmFwLm11dGVkID8gJ011dGVkJyA6ICdTb3VuZCc7XG4gICAgdGhpcy5idG5NdXRlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAubXV0ZWQpO1xuXG4gICAgLy8gVHV0b3JpYWwgYmFubmVyXG4gICAgaWYgKCF0aGlzLmhpbnREaXNtaXNzZWQgJiYgc25hcC50dXRvcmlhbFN0ZXAgPCBUVVRPUklBTF9TVEVQUy5sZW5ndGggJiYgc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5oaW50QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ2h1ZC1oaWRkZW4nKTtcbiAgICAgIHRoaXMuaGludFN0ZXBUYWcudGV4dENvbnRlbnQgPSBgU1RFUCAke3NuYXAudHV0b3JpYWxTdGVwICsgMX0vM2A7XG4gICAgICB0aGlzLmhpbnRUZXh0LnRleHRDb250ZW50ID0gVFVUT1JJQUxfU1RFUFNbc25hcC50dXRvcmlhbFN0ZXBdO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmhpbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgIH1cblxuICAgIHRoaXMucmVuZGVyRGlzcGF0Y2hlcyhzbmFwLmNvdXJpZXJzLCBzbmFwLnNpbHZlcik7XG4gICAgdGhpcy5yZW5kZXJJbnNwZWN0b3Ioc25hcC5zZWxlY3RlZE5vZGUsIHNuYXAuc2VsZWN0ZWRCYW5kaXQsIHNuYXAuc2lsdmVyKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGlzcGF0Y2hlcyhjb3VyaWVyczogQ291cmllckVudGl0eVtdLCBzaWx2ZXI6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGtleSA9IGNvdXJpZXJzXG4gICAgICAubWFwKChjKSA9PiBgJHtjLmlkfToke01hdGguY2VpbChjLnRpbWVMZWZ0KX06JHtjLmhhc1BhaXphID8gMSA6IDB9OiR7Yy5leGhhdXN0ZWQgPyAxIDogMH06JHtzaWx2ZXIgPj0gQ09TVFMuaXNzdWVQYWl6YSA/IDEgOiAwfWApXG4gICAgICAuam9pbignfCcpO1xuICAgIGlmIChrZXkgPT09IHRoaXMubGFzdERpc3BhdGNoS2V5KSByZXR1cm47XG4gICAgdGhpcy5sYXN0RGlzcGF0Y2hLZXkgPSBrZXk7XG5cbiAgICB0aGlzLmRpc3BhdGNoTGlzdC5pbm5lckhUTUwgPSAnJztcbiAgICBpZiAoY291cmllcnMubGVuZ3RoID09PSAwKSB7XG4gICAgICBjb25zdCBlbXB0eSA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgZW1wdHkuY2xhc3NOYW1lID0gJ2Rpc3BhdGNoLWNhcmQnO1xuICAgICAgZW1wdHkuaW5uZXJIVE1MID0gJzxkaXYgY2xhc3M9XCJkaXNwYXRjaC1yb3V0ZVwiPkF3YWl0aW5nIG5leHQgaW1wZXJpYWwgZGlzcGF0Y2guLi48L2Rpdj4nO1xuICAgICAgdGhpcy5kaXNwYXRjaExpc3QuYXBwZW5kQ2hpbGQoZW1wdHkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgYyBvZiBjb3VyaWVycy5zbGljZSgwLCA0KSkge1xuICAgICAgY29uc3QgY2FyZCA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgY2FyZC5jbGFzc05hbWUgPSBgZGlzcGF0Y2gtY2FyZCAke2MudHlwZX1gO1xuXG4gICAgICBjb25zdCBoZWFkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBoZWFkLmNsYXNzTmFtZSA9ICdkaXNwYXRjaC1oZWFkJztcbiAgICAgIGNvbnN0IHRpdGxlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgdGl0bGUudGV4dENvbnRlbnQgPSBjLmxhYmVsO1xuICAgICAgY29uc3QgdGltZXIgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgICB0aW1lci5jbGFzc05hbWUgPSBgZGlzcGF0Y2gtdGltZXIgJHtjLnRpbWVMZWZ0IDwgMTIgPyAndXJnZW50JyA6ICcnfWA7XG4gICAgICB0aW1lci50ZXh0Q29udGVudCA9IGAke01hdGguY2VpbChjLnRpbWVMZWZ0KX1zYDtcbiAgICAgIGhlYWQuYXBwZW5kKHRpdGxlLCB0aW1lcik7XG5cbiAgICAgIGNvbnN0IHJvdXRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByb3V0ZS5jbGFzc05hbWUgPSAnZGlzcGF0Y2gtcm91dGUnO1xuICAgICAgY29uc3QgZGVzdElkID0gYy5wYXRoW2MucGF0aC5sZW5ndGggLSAxXSA/PyAnJztcbiAgICAgIGNvbnN0IGRlc3ROYW1lID0gZGVzdElkLmNoYXJBdCgwKS50b1VwcGVyQ2FzZSgpICsgZGVzdElkLnNsaWNlKDEpO1xuICAgICAgcm91dGUudGV4dENvbnRlbnQgPSBjLmV4aGF1c3RlZFxuICAgICAgICA/IGBUaXJlZCBob3JzZSAtPiAke2Rlc3ROYW1lfWBcbiAgICAgICAgOiBgVG8gJHtkZXN0TmFtZX0gKCR7TWF0aC5yb3VuZChjLnN0YW1pbmEpfSUgc3RhbSlgO1xuXG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgZGlzcGF0Y2gtYnRuICR7Yy5oYXNQYWl6YSA/ICdpc3N1ZWQnIDogJyd9YDtcbiAgICAgIGlmIChjLmhhc1BhaXphKSB7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9ICdTaWx2ZXIgUGFpemEgQWN0aXZlJztcbiAgICAgICAgYnRuLmRpc2FibGVkID0gdHJ1ZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGJ0bi50ZXh0Q29udGVudCA9IGBJc3N1ZSBQYWl6YSAoJHtDT1NUUy5pc3N1ZVBhaXphfSBBZylgO1xuICAgICAgICBidG4uZGlzYWJsZWQgPSBzaWx2ZXIgPCBDT1NUUy5pc3N1ZVBhaXphO1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoZSkgPT4ge1xuICAgICAgICAgIGUuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgICAgdGhpcy5jYi5vbklzc3VlUGFpemEoYy5pZCk7XG4gICAgICAgIH0pO1xuICAgICAgfVxuXG4gICAgICBjYXJkLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vbkZvY3VzQ291cmllcihjLmlkKSk7XG4gICAgICBjYXJkLmFwcGVuZChoZWFkLCByb3V0ZSwgYnRuKTtcbiAgICAgIHRoaXMuZGlzcGF0Y2hMaXN0LmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVySW5zcGVjdG9yKG5vZGU6IFN0YXRpb25TdGF0ZSB8IG51bGwsIGJhbmRpdDogQmFuZGl0RW50aXR5IHwgbnVsbCwgc2lsdmVyOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBrZXkgPSBub2RlXG4gICAgICA/IGBOOiR7bm9kZS5pZH06JHtub2RlLmJ1aWx0fToke25vZGUubGV2ZWx9OiR7TWF0aC5yb3VuZChub2RlLmZvZGRlcil9OiR7TWF0aC5yb3VuZChub2RlLndhcm10aCl9OiR7bm9kZS5yZXBhaXJJbmNvbWluZ306JHtub2RlLnVuZGVyQmxpenphcmR9OiR7TWF0aC5mbG9vcihzaWx2ZXIgLyA1KX1gXG4gICAgICA6IGJhbmRpdFxuICAgICAgICA/IGBCOiR7YmFuZGl0LmlkfToke01hdGguZmxvb3Ioc2lsdmVyIC8gNSl9YFxuICAgICAgICA6ICdOT05FJztcblxuICAgIGlmIChrZXkgPT09IHRoaXMubGFzdEluc3BlY3RvcktleSkgcmV0dXJuO1xuICAgIHRoaXMubGFzdEluc3BlY3RvcktleSA9IGtleTtcblxuICAgIGlmICghbm9kZSAmJiAhYmFuZGl0KSB7XG4gICAgICB0aGlzLmluc3BlY3RvckNhcmQuY2xhc3NMaXN0LmFkZCgnaHVkLWhpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCdodWQtaGlkZGVuJyk7XG4gICAgdGhpcy5pbnNwTWV0ZXJzLmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMuaW5zcEFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAoYmFuZGl0KSB7XG4gICAgICB0aGlzLmluc3BUaXRsZS50ZXh0Q29udGVudCA9ICdTdGVwcGUgQmFuZGl0IFJhaWRlcnMnO1xuICAgICAgdGhpcy5pbnNwU3ViLnRleHRDb250ZW50ID0gJ0FtYnVzaGVzIGNvdXJpZXJzIHdpdGhvdXQgYSBTaWx2ZXIgUGFpemEnO1xuICAgICAgY29uc3QgYnRuID0gdGhpcy5tYWtlQnRuKGBTZW5kIFBhdHJvbCAoJHtDT1NUUy5wYXRyb2xCYW5kaXR9IEFnKWAsICdkYW5nZXInLCBzaWx2ZXIgPCBDT1NUUy5wYXRyb2xCYW5kaXQsICgpID0+XG4gICAgICAgIHRoaXMuY2Iub25QYXRyb2xCYW5kaXQoYmFuZGl0LmlkKSxcbiAgICAgICk7XG4gICAgICB0aGlzLmluc3BBY3Rpb25zLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCFub2RlKSByZXR1cm47XG4gICAgdGhpcy5pbnNwVGl0bGUudGV4dENvbnRlbnQgPSBub2RlLm5hbWUgKyAobm9kZS5sZXZlbCA+IDEgPyAnIFx1MjYwNScgOiAnJyk7XG5cbiAgICBpZiAobm9kZS5raW5kICE9PSAneWFtJykge1xuICAgICAgdGhpcy5pbnNwU3ViLnRleHRDb250ZW50ID0gYCR7bm9kZS5zdWJ0aXRsZX0gXHUyMDIyIFVubGltaXRlZCBmcmVzaCBob3JzZXMgJiByZXBhaXIgY3Jld3NgO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICghbm9kZS5idWlsdCkge1xuICAgICAgdGhpcy5pbnNwU3ViLnRleHRDb250ZW50ID0gYCR7bm9kZS5zdWJ0aXRsZX0gXHUyMDIyIFVuYnVpbHQgWWFtIFJlbGF5IFNpdGVgO1xuICAgICAgY29uc3QgYnVpbGRCdG4gPSB0aGlzLm1ha2VCdG4oYEJ1aWxkIFlhbSAoJHtDT1NUUy5idWlsZFN0YXRpb259IEFnKWAsICcnLCBzaWx2ZXIgPCBDT1NUUy5idWlsZFN0YXRpb24sICgpID0+XG4gICAgICAgIHRoaXMuY2Iub25CdWlsZFN0YXRpb24obm9kZS5pZCksXG4gICAgICApO1xuICAgICAgdGhpcy5pbnNwQWN0aW9ucy5hcHBlbmRDaGlsZChidWlsZEJ0bik7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5pbnNwU3ViLnRleHRDb250ZW50ID0gbm9kZS51bmRlckJsaXp6YXJkXG4gICAgICA/IGAke25vZGUuc3VidGl0bGV9IFx1MjAyMiBCbGl6emFyZCEgV2FybXRoIGRyb3BwaW5nYFxuICAgICAgOiBgJHtub2RlLnN1YnRpdGxlfSBcdTIwMjIgTGV2ZWwgJHtub2RlLmxldmVsfSBZYW0gUmVsYXlgO1xuXG4gICAgY29uc3QgZm9kZGVyUGN0ID0gTWF0aC5yb3VuZCgobm9kZS5mb2RkZXIgLyBub2RlLm1heEZvZGRlcikgKiAxMDApO1xuICAgIGNvbnN0IHdhcm10aFBjdCA9IE1hdGgucm91bmQobm9kZS53YXJtdGgpO1xuXG4gICAgdGhpcy5pbnNwTWV0ZXJzLmFwcGVuZENoaWxkKHRoaXMubWFrZU1ldGVyKCdGb2RkZXInLCBmb2RkZXJQY3QsICdmb2RkZXInKSk7XG4gICAgdGhpcy5pbnNwTWV0ZXJzLmFwcGVuZENoaWxkKHRoaXMubWFrZU1ldGVyKCdXYXJtdGgnLCB3YXJtdGhQY3QsICd3YXJtdGgnKSk7XG5cbiAgICBjb25zdCBmb2RkZXJCdG4gPSB0aGlzLm1ha2VCdG4oXG4gICAgICBgRm9kZGVyICgke0NPU1RTLnJlc3RvY2tGb2RkZXJ9IEFnKWAsXG4gICAgICAnJyxcbiAgICAgIHNpbHZlciA8IENPU1RTLnJlc3RvY2tGb2RkZXIgfHwgbm9kZS5mb2RkZXIgPj0gbm9kZS5tYXhGb2RkZXIgLSAyLFxuICAgICAgKCkgPT4gdGhpcy5jYi5vblJlc3RvY2tGb2RkZXIobm9kZS5pZCksXG4gICAgKTtcbiAgICBjb25zdCBoZWFydGhCdG4gPSB0aGlzLm1ha2VCdG4oXG4gICAgICBgSGVhcnRoICgke0NPU1RTLnN0b2tlV2FybXRofSBBZylgLFxuICAgICAgJycsXG4gICAgICBzaWx2ZXIgPCBDT1NUUy5zdG9rZVdhcm10aCB8fCBub2RlLndhcm10aCA+PSA5OCxcbiAgICAgICgpID0+IHRoaXMuY2Iub25TdG9rZVdhcm10aChub2RlLmlkKSxcbiAgICApO1xuICAgIGNvbnN0IHJlcGFpckJ0biA9IHRoaXMubWFrZUJ0bihcbiAgICAgIG5vZGUucmVwYWlySW5jb21pbmcgPyAnQ3JldyBFbiBSb3V0ZScgOiBgUmVwYWlyIENyZXcgKCR7Q09TVFMuZGlzcGF0Y2hSZXBhaXJ9IEFnKWAsXG4gICAgICAnc2Vjb25kYXJ5JyxcbiAgICAgIHNpbHZlciA8IENPU1RTLmRpc3BhdGNoUmVwYWlyIHx8IG5vZGUucmVwYWlySW5jb21pbmcsXG4gICAgICAoKSA9PiB0aGlzLmNiLm9uRGlzcGF0Y2hSZXBhaXIobm9kZS5pZCksXG4gICAgKTtcblxuICAgIHRoaXMuaW5zcEFjdGlvbnMuYXBwZW5kKGZvZGRlckJ0biwgaGVhcnRoQnRuLCByZXBhaXJCdG4pO1xuXG4gICAgaWYgKG5vZGUubGV2ZWwgPT09IDEpIHtcbiAgICAgIGNvbnN0IHVwQnRuID0gdGhpcy5tYWtlQnRuKGBVcGdyYWRlICgke0NPU1RTLnVwZ3JhZGVTdGF0aW9ufSBBZylgLCAnc2Vjb25kYXJ5Jywgc2lsdmVyIDwgQ09TVFMudXBncmFkZVN0YXRpb24sICgpID0+XG4gICAgICAgIHRoaXMuY2Iub25VcGdyYWRlU3RhdGlvbihub2RlLmlkKSxcbiAgICAgICk7XG4gICAgICB0aGlzLmluc3BBY3Rpb25zLmFwcGVuZENoaWxkKHVwQnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG1ha2VNZXRlcihsYWJlbDogc3RyaW5nLCBwY3Q6IG51bWJlciwgY2xzOiBzdHJpbmcpOiBIVE1MRWxlbWVudCB7XG4gICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgcm93LmNsYXNzTmFtZSA9ICdtZXRlci1yb3cnO1xuICAgIHJvdy5pbm5lckhUTUwgPSBgXG4gICAgICA8c3BhbiBjbGFzcz1cIm1ldGVyLWxhYmVsXCI+JHtsYWJlbH08L3NwYW4+XG4gICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItdHJhY2tcIj48ZGl2IGNsYXNzPVwibWV0ZXItZmlsbCAke2Nsc31cIiBzdHlsZT1cIndpZHRoOiR7TWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBwY3QpKX0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICA8c3BhbiBjbGFzcz1cIm1ldGVyLW51bVwiPiR7cGN0fSU8L3NwYW4+XG4gICAgYDtcbiAgICByZXR1cm4gcm93O1xuICB9XG5cbiAgcHJpdmF0ZSBtYWtlQnRuKGxhYmVsOiBzdHJpbmcsIGV4dHJhQ2xhc3M6IHN0cmluZywgZGlzYWJsZWQ6IGJvb2xlYW4sIG9uQ2xpY2s6ICgpID0+IHZvaWQpOiBIVE1MQnV0dG9uRWxlbWVudCB7XG4gICAgY29uc3QgYiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgIGIuY2xhc3NOYW1lID0gYGNtZC1idG4gJHtleHRyYUNsYXNzfWAudHJpbSgpO1xuICAgIGIudGV4dENvbnRlbnQgPSBsYWJlbDtcbiAgICBiLmRpc2FibGVkID0gZGlzYWJsZWQ7XG4gICAgYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChlKSA9PiB7XG4gICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgb25DbGljaygpO1xuICAgIH0pO1xuICAgIHJldHVybiBiO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQ0VaLE1BQU0sY0FBYztBQUNwQixNQUFNLGVBQWU7QUFFckIsTUFBTSx1QkFBdUI7QUFDN0IsTUFBTSxrQkFBa0I7QUFFeEIsTUFBTSxRQUFRO0FBQUEsSUFDbkIsY0FBYztBQUFBLElBQ2QsZUFBZTtBQUFBLElBQ2YsYUFBYTtBQUFBLElBQ2IsZ0JBQWdCO0FBQUEsSUFDaEIsZ0JBQWdCO0FBQUEsSUFDaEIsWUFBWTtBQUFBLElBQ1osY0FBYztBQUFBLEVBQ2hCO0FBRU8sTUFBTSxZQUE2QjtBQUFBO0FBQUEsSUFFeEM7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLEdBQUc7QUFBQSxNQUNILEdBQUc7QUFBQSxNQUNILE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsR0FBRztBQUFBLE1BQ0gsR0FBRztBQUFBLE1BQ0gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixHQUFHO0FBQUEsTUFDSCxHQUFHO0FBQUEsTUFDSCxNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLEdBQUc7QUFBQSxNQUNILEdBQUc7QUFBQSxNQUNILE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFlBQVk7QUFBQSxJQUNkO0FBQUE7QUFBQSxJQUdBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixHQUFHO0FBQUEsTUFDSCxHQUFHO0FBQUEsTUFDSCxNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLEdBQUc7QUFBQSxNQUNILEdBQUc7QUFBQSxNQUNILE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsR0FBRztBQUFBLE1BQ0gsR0FBRztBQUFBLE1BQ0gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsWUFBWTtBQUFBLElBQ2Q7QUFBQTtBQUFBLElBR0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLEdBQUc7QUFBQSxNQUNILEdBQUc7QUFBQSxNQUNILE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFlBQVk7QUFBQSxJQUNkO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsR0FBRztBQUFBLE1BQ0gsR0FBRztBQUFBLE1BQ0gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixHQUFHO0FBQUEsTUFDSCxHQUFHO0FBQUEsTUFDSCxNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixZQUFZO0FBQUEsSUFDZDtBQUFBO0FBQUEsSUFHQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsR0FBRztBQUFBLE1BQ0gsR0FBRztBQUFBLE1BQ0gsTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsWUFBWTtBQUFBLElBQ2Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixHQUFHO0FBQUEsTUFDSCxHQUFHO0FBQUEsTUFDSCxNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixZQUFZO0FBQUEsSUFDZDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLEdBQUc7QUFBQSxNQUNILEdBQUc7QUFBQSxNQUNILE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFlBQVk7QUFBQSxJQUNkO0FBQUEsRUFDRjtBQUVPLE1BQU0sWUFBNkI7QUFBQTtBQUFBLElBRXhDLEVBQUUsTUFBTSxhQUFhLElBQUksU0FBUztBQUFBLElBQ2xDLEVBQUUsTUFBTSxVQUFVLElBQUksWUFBWTtBQUFBLElBQ2xDLEVBQUUsTUFBTSxhQUFhLElBQUksWUFBWTtBQUFBLElBQ3JDLEVBQUUsTUFBTSxVQUFVLElBQUksV0FBVztBQUFBLElBQ2pDLEVBQUUsTUFBTSxZQUFZLElBQUksWUFBWTtBQUFBO0FBQUEsSUFHcEMsRUFBRSxNQUFNLGFBQWEsSUFBSSxXQUFXO0FBQUEsSUFDcEMsRUFBRSxNQUFNLFlBQVksSUFBSSxVQUFVO0FBQUEsSUFDbEMsRUFBRSxNQUFNLFdBQVcsSUFBSSxRQUFRO0FBQUEsSUFDL0IsRUFBRSxNQUFNLFlBQVksSUFBSSxXQUFXO0FBQUEsSUFDbkMsRUFBRSxNQUFNLFlBQVksSUFBSSxRQUFRO0FBQUE7QUFBQSxJQUdoQyxFQUFFLE1BQU0sYUFBYSxJQUFJLFdBQVc7QUFBQSxJQUNwQyxFQUFFLE1BQU0sWUFBWSxJQUFJLE9BQU87QUFBQSxJQUMvQixFQUFFLE1BQU0sUUFBUSxJQUFJLFNBQVM7QUFBQTtBQUFBLElBRzdCLEVBQUUsTUFBTSxXQUFXLElBQUksVUFBVTtBQUFBLElBQ2pDLEVBQUUsTUFBTSxRQUFRLElBQUksVUFBVTtBQUFBLElBQzlCLEVBQUUsTUFBTSxXQUFXLElBQUksU0FBUztBQUFBLElBQ2hDLEVBQUUsTUFBTSxXQUFXLElBQUksUUFBUTtBQUFBLEVBQ2pDO0FBRU8sTUFBTSxpQkFBMkU7QUFBQSxJQUN0RixNQUFNLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLGlCQUFpQjtBQUFBLElBQy9DLFFBQVEsRUFBRSxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sZ0JBQWdCO0FBQUEsSUFDaEQsTUFBTSxFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUssTUFBTSxvQkFBb0I7QUFBQSxFQUNyRDtBQUVPLFdBQVMsaUJBQXdDO0FBQ3RELFVBQU0sTUFBTSxvQkFBSSxJQUFzQjtBQUN0QyxlQUFXLEtBQUssV0FBVztBQUN6QixVQUFJLElBQUksRUFBRSxJQUFJLENBQUMsQ0FBQztBQUFBLElBQ2xCO0FBQ0EsZUFBVyxLQUFLLFdBQVc7QUFDekIsVUFBSSxJQUFJLEVBQUUsSUFBSSxHQUFHLEtBQUssRUFBRSxFQUFFO0FBQzFCLFVBQUksSUFBSSxFQUFFLEVBQUUsR0FBRyxLQUFLLEVBQUUsSUFBSTtBQUFBLElBQzVCO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFNTyxXQUFTLGFBQ2QsU0FDQSxPQUNBLE9BQ0EsS0FDVTtBQUNWLFVBQU0sT0FBTyxvQkFBSSxJQUFvQjtBQUNyQyxVQUFNLE9BQU8sb0JBQUksSUFBMkI7QUFDNUMsVUFBTSxVQUFVLG9CQUFJLElBQVk7QUFFaEMsZUFBVyxNQUFNLE1BQU0sS0FBSyxHQUFHO0FBQzdCLFdBQUssSUFBSSxJQUFJLFFBQVE7QUFDckIsV0FBSyxJQUFJLElBQUksSUFBSTtBQUFBLElBQ25CO0FBQ0EsU0FBSyxJQUFJLFNBQVMsQ0FBQztBQUVuQixXQUFPLFFBQVEsT0FBTyxNQUFNLE1BQU07QUFDaEMsVUFBSSxJQUFtQjtBQUN2QixVQUFJLE9BQU87QUFDWCxpQkFBVyxDQUFDLElBQUksQ0FBQyxLQUFLLEtBQUssUUFBUSxHQUFHO0FBQ3BDLFlBQUksQ0FBQyxRQUFRLElBQUksRUFBRSxLQUFLLElBQUksTUFBTTtBQUNoQyxpQkFBTztBQUNQLGNBQUk7QUFBQSxRQUNOO0FBQUEsTUFDRjtBQUNBLFVBQUksQ0FBQyxLQUFLLE1BQU0sTUFBTztBQUN2QixjQUFRLElBQUksQ0FBQztBQUViLFlBQU0sUUFBUSxNQUFNLElBQUksQ0FBQztBQUN6QixZQUFNLFlBQVksSUFBSSxJQUFJLENBQUMsS0FBSyxDQUFDO0FBQ2pDLGlCQUFXLEtBQUssV0FBVztBQUN6QixZQUFJLFFBQVEsSUFBSSxDQUFDLEVBQUc7QUFDcEIsY0FBTSxRQUFRLE1BQU0sSUFBSSxDQUFDO0FBQ3pCLGNBQU0sU0FBUyxLQUFLLE1BQU0sTUFBTSxJQUFJLE1BQU0sR0FBRyxNQUFNLElBQUksTUFBTSxDQUFDO0FBQzlELFlBQUksU0FBUztBQUNiLFlBQUksTUFBTSxTQUFTLE1BQU0sU0FBUyxPQUFPO0FBQ3ZDLGNBQUksQ0FBQyxNQUFNLE1BQU8sV0FBVTtBQUFBLG1CQUNuQixNQUFNLFNBQVMsTUFBTSxNQUFNLFNBQVMsR0FBSSxXQUFVO0FBQUEsUUFDN0Q7QUFDQSxjQUFNLE1BQU0sT0FBTztBQUNuQixZQUFJLE9BQU8sS0FBSyxJQUFJLENBQUMsS0FBSyxXQUFXO0FBQ25DLGVBQUssSUFBSSxHQUFHLEdBQUc7QUFDZixlQUFLLElBQUksR0FBRyxDQUFDO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsVUFBTSxPQUFpQixDQUFDO0FBQ3hCLFFBQUksTUFBcUI7QUFDekIsV0FBTyxLQUFLO0FBQ1YsV0FBSyxRQUFRLEdBQUc7QUFDaEIsWUFBTSxLQUFLLElBQUksR0FBRyxLQUFLO0FBQUEsSUFDekI7QUFDQSxXQUFPLEtBQUssQ0FBQyxNQUFNLFVBQVUsT0FBTyxDQUFDLFNBQVMsS0FBSztBQUFBLEVBQ3JEOzs7QUNyUUEsc0JBQW1COzs7QUM0RG5CLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1QjtBQUUxQixjQUFRLFFBQVEsRUFDYixLQUFLLEVBQUUsRUFDUDtBQUFBLFFBQ0MsQ0FBQyxVQUFVO0FBQ1QsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1Ysb0JBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsUUFDQSxDQUFDLFFBQVE7QUFDUCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixtQkFBTyxHQUFHO0FBQUEsVUFDWjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDSixDQUFDO0FBQUEsRUFDSDtBQUVBLFdBQVMsaUJBQW9CLEtBQWEsY0FBb0I7QUFDNUQsUUFBSTtBQUNGLFlBQU0sTUFBTSxXQUFXLGNBQWMsUUFBUSxHQUFHO0FBQ2hELFVBQUksUUFBUSxRQUFRLFFBQVEsT0FBVyxRQUFPO0FBQzlDLGFBQU8sS0FBSyxNQUFNLEdBQUc7QUFBQSxJQUN2QixRQUFRO0FBQ04sYUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGO0FBRUEsV0FBUyxrQkFBa0IsS0FBYSxPQUFzQjtBQUM1RCxRQUFJO0FBQ0YsVUFBSSxVQUFVLFFBQVc7QUFDdkIsbUJBQVcsY0FBYyxXQUFXLEdBQUc7QUFDdkM7QUFBQSxNQUNGO0FBQ0EsWUFBTSxhQUFhLEtBQUssVUFBVSxLQUFLO0FBQ3ZDLFVBQUksZUFBZSxRQUFXO0FBQzVCLG1CQUFXLGNBQWMsUUFBUSxLQUFLLFVBQVU7QUFBQSxNQUNsRDtBQUFBLElBQ0YsUUFBUTtBQUFBLElBRVI7QUFBQSxFQUNGO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxjQUE2QjtBQUMzRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixjQUFNLFFBQVEsTUFBTTtBQUFBLFVBQWdCO0FBQUEsVUFBUyxNQUMzQyxRQUFRLElBQU8sS0FBSyxZQUFZO0FBQUEsUUFDbEM7QUFDQSxlQUFPLFVBQVUsUUFBUSxVQUFVLFNBQVksZUFBZTtBQUFBLE1BQ2hFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLFdBQU8saUJBQWlCLEtBQUssWUFBWTtBQUFBLEVBQzNDO0FBTUEsaUJBQXNCLFVBQWEsS0FBYSxPQUFzQjtBQUNwRSxVQUFNLFVBQVUsY0FBYyxHQUFHO0FBQ2pDLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFVBQUk7QUFDRixlQUFPLE1BQU0sZ0JBQWdCLFNBQVMsTUFBTSxRQUFRLElBQUksS0FBSyxLQUFLLENBQUM7QUFBQSxNQUNyRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxzQkFBa0IsS0FBSyxLQUFLO0FBQzVCLFdBQU87QUFBQSxFQUNUOzs7QUN4RkEsV0FBUyxRQUFRLEdBQW1CO0FBQ2xDLFdBQU8sT0FBTyxTQUFTLENBQUMsSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxDQUFDLENBQUMsSUFBSTtBQUFBLEVBQzVEO0FBRUEsaUJBQWUsY0FBYyxLQUFzQztBQUNqRSxVQUFNLE1BQU0sTUFBTSxVQUEwQixLQUFLLElBQUk7QUFDckQsV0FBTyxPQUFPLFFBQVEsWUFBWSxNQUFNO0FBQUEsRUFDMUM7QUFFQSxXQUFTLGVBQWUsS0FBYSxPQUFzQjtBQUN6RCxTQUFLLFVBQVUsS0FBSyxLQUFLO0FBQUEsRUFDM0I7QUFHTyxXQUFTLFlBQVksVUFBd0IsQ0FBQyxHQUFpQjtBQUNwRSxRQUFJLFlBQVksUUFBUSxRQUFRLGFBQWEsR0FBRztBQUNoRCxRQUFJLFlBQVksUUFBUSxRQUFRLGFBQWEsR0FBRztBQUNoRCxRQUFJLFFBQVEsUUFBUSxRQUFRLFNBQVMsS0FBSztBQUMxQyxVQUFNLGlCQUFpQixRQUFRO0FBQy9CLFVBQU0scUJBQXFCLEtBQUssSUFBSSxHQUFHLFFBQVEsc0JBQXNCLEVBQUU7QUFDdkUsVUFBTSxNQUFNLFFBQVEsUUFBUSxNQUFNLFlBQVksSUFBSTtBQUVsRCxRQUFJLE1BQTJCO0FBQy9CLFFBQUksYUFBOEI7QUFDbEMsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFVBQTJCO0FBQy9CLFFBQUksV0FBVztBQUNmLFFBQUksb0JBQW9CO0FBRXhCLFVBQU0sV0FBVyxvQkFBSSxJQUF5QjtBQUM5QyxVQUFNLFVBQVUsb0JBQUksSUFBeUI7QUFDN0MsVUFBTSxlQUFlLG9CQUFJLElBQTJCO0FBQ3BELFVBQU0saUJBQWlCLG9CQUFJLElBQVk7QUFDdkMsVUFBTSxpQkFBaUIsb0JBQUksSUFBeUM7QUFDcEUsVUFBTSxZQUFZLG9CQUFJLElBQW9CO0FBRTFDLFFBQUksYUFJTztBQUNYLFFBQUksYUFBeUQ7QUFDN0QsUUFBSSxnQkFBK0I7QUFDbkMsUUFBSSxnQkFBZ0I7QUFFcEIsUUFBSSxnQkFBZ0I7QUFDbEIsV0FBSyxjQUFjLGNBQWMsRUFBRSxLQUFLLENBQUMsVUFBVTtBQUNqRCxZQUFJLENBQUMsWUFBWSxDQUFDLHFCQUFxQixVQUFVLE1BQU07QUFDckQsa0JBQVE7QUFDUixvQkFBVTtBQUFBLFFBQ1o7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBRUEsYUFBUyxZQUFrQjtBQUN6QixVQUFJLFdBQVksWUFBVyxLQUFLLFFBQVEsUUFBUSxJQUFJO0FBQ3BELFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUNsQyxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFBQSxJQUNwQztBQUVBLGFBQVMsZ0JBQXFDO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBQ3JCLFVBQUksSUFBSyxRQUFPO0FBQ2hCLFlBQU0sT0FDSixRQUFRLGtCQUNQLE1BQU07QUFDTCxjQUFNLFdBQ0osV0FBVyxnQkFDVixXQUNFO0FBQ0wsWUFBSSxDQUFDLFNBQVUsT0FBTSxJQUFJLE1BQU0sMEJBQTBCO0FBQ3pELGVBQU8sSUFBSSxTQUFTO0FBQUEsTUFDdEI7QUFDRixVQUFJO0FBQ0YsY0FBTSxLQUFLO0FBQ1gscUJBQWEsSUFBSSxXQUFXO0FBQzVCLGtCQUFVLElBQUksV0FBVztBQUN6QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixtQkFBVyxRQUFRLElBQUksV0FBVztBQUNsQyxrQkFBVTtBQUNWLGVBQU87QUFBQSxNQUNULFFBQVE7QUFDTixjQUFNO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsV0FBVyxLQUFnRDtBQUN4RSxVQUFJO0FBRUYsY0FBTSxNQUFNLE1BQU0sTUFBTSxPQUFPLEdBQUcsQ0FBQztBQUNuQyxZQUFJLENBQUMsSUFBSSxHQUFJLFFBQU87QUFDcEIsZUFBTyxNQUFNLElBQUksWUFBWTtBQUFBLE1BQy9CLFFBQVE7QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxjQUFjLFVBQStDO0FBQzFFLFVBQUksU0FBVSxRQUFPO0FBQ3JCLFlBQU0sU0FBUyxRQUFRLElBQUksUUFBUTtBQUNuQyxVQUFJLE9BQVEsUUFBTztBQUNuQixZQUFNLFdBQVcsZUFBZSxJQUFJLFFBQVE7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFFckIsWUFBTSxRQUFRLFlBQVk7QUFDeEIsWUFBSTtBQUNGLGdCQUFNLGNBQWMsYUFBYSxJQUFJLFFBQVE7QUFDN0MsY0FBSSxhQUFhO0FBQ2Ysa0JBQU07QUFDTixnQkFBSSxTQUFVLFFBQU87QUFDckIsa0JBQU0sWUFBWSxRQUFRLElBQUksUUFBUTtBQUN0QyxnQkFBSSxVQUFXLFFBQU87QUFBQSxVQUN4QjtBQUNBLGdCQUFNLFdBQVcsY0FBYztBQUMvQixjQUFJLENBQUMsU0FBVSxRQUFPO0FBQ3RCLGNBQUksUUFBUSxTQUFTLElBQUksUUFBUTtBQUNqQyxjQUFJLENBQUMsT0FBTztBQUNWLGdCQUFJLGVBQWUsSUFBSSxRQUFRLEVBQUcsUUFBTztBQUN6QyxrQkFBTSxVQUFVLE1BQU0sV0FBVyxRQUFRO0FBQ3pDLGdCQUFJLENBQUMsV0FBVyxTQUFVLFFBQU87QUFDakMsb0JBQVE7QUFBQSxVQUNWO0FBRUEsZ0JBQU0sTUFBTSxNQUFNLFNBQVMsZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDekQsY0FBSSxTQUFVLFFBQU87QUFDckIsbUJBQVMsT0FBTyxRQUFRO0FBQ3hCLGtCQUFRLElBQUksVUFBVSxHQUFHO0FBQ3pCLGlCQUFPO0FBQUEsUUFDVCxRQUFRO0FBQ04sbUJBQVMsT0FBTyxRQUFRO0FBQ3hCLGlCQUFPO0FBQUEsUUFDVCxVQUFFO0FBQ0EseUJBQWUsT0FBTyxRQUFRO0FBQUEsUUFDaEM7QUFBQSxNQUNGLEdBQUc7QUFDSCxxQkFBZSxJQUFJLFVBQVUsSUFBSTtBQUNqQyxhQUFPO0FBQUEsSUFDVDtBQUVBLGFBQVMsUUFBUSxTQUFTLEdBQVM7QUFDakM7QUFDQSxtQkFBYTtBQUNiLHNCQUFnQjtBQUNoQixVQUFJLENBQUMsV0FBWTtBQUNqQixZQUFNLFNBQVM7QUFDZixtQkFBYTtBQUNiLFVBQUk7QUFDRixZQUFJLFNBQVMsS0FBSyxPQUFPLE9BQU8sS0FBSyxLQUFLLHlCQUF5QjtBQUNqRSxnQkFBTSxJQUFJLElBQUk7QUFDZCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLENBQUM7QUFDMUMsaUJBQU8sS0FBSyxLQUFLLGlCQUFpQixPQUFPLEtBQUssS0FBSyxPQUFPLENBQUM7QUFDM0QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixHQUFHLElBQUksU0FBUyxHQUFJO0FBQzdELGlCQUFPLE9BQU8sS0FBSyxJQUFJLFNBQVMsR0FBSTtBQUFBLFFBQ3RDLE9BQU87QUFDTCxpQkFBTyxPQUFPLEtBQUs7QUFBQSxRQUNyQjtBQUFBLE1BQ0YsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBRUEsYUFBUyxZQUFZLEtBQWEsTUFBc0IsS0FBbUI7QUFDekUsc0JBQWdCO0FBQ2hCLFdBQUssY0FBYyxHQUFHLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDdkMsWUFBSSxRQUFRLGlCQUFpQixrQkFBa0IsS0FBSztBQUNsRCwwQkFBZ0I7QUFBQSxRQUNsQjtBQUNBLFlBQUksWUFBWSxRQUFRLGlCQUFpQixDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsU0FBUztBQUNwRTtBQUFBLFFBQ0Y7QUFDQSxZQUFJLElBQUksVUFBVSxhQUFhO0FBQzdCLHVCQUFhLEVBQUMsS0FBSyxLQUFJO0FBQ3ZCO0FBQUEsUUFDRjtBQUNBLGNBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxjQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLGNBQU0sWUFBWSxRQUFRLEtBQUssVUFBVSxDQUFDO0FBQzFDLGVBQU8sU0FBUztBQUNoQixlQUFPLE9BQU8sS0FBSyxRQUFRO0FBQzNCLGVBQU8sUUFBUSxJQUFJO0FBQ25CLGFBQUssUUFBUSxPQUFPO0FBQ3BCLGNBQU0sU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLFVBQVUsQ0FBQztBQUMzQyxZQUFJLFNBQVMsS0FBSyxLQUFLLEtBQUsseUJBQXlCO0FBQ25ELGdCQUFNLElBQUksSUFBSTtBQUNkLGVBQUssS0FBSyxpQkFBaUIsR0FBRyxDQUFDO0FBQy9CLGVBQUssS0FBSyx3QkFBd0IsV0FBVyxJQUFJLFNBQVMsR0FBSTtBQUFBLFFBQ2hFLE9BQU87QUFDTCxlQUFLLEtBQUssUUFBUTtBQUFBLFFBQ3BCO0FBQ0EsZUFBTyxVQUFVLE1BQU07QUFDckIsY0FBSSxZQUFZLFdBQVcsUUFBUTtBQUNqQyx5QkFBYTtBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQ0EsZUFBTyxNQUFNO0FBQ2IscUJBQWEsRUFBQyxLQUFLLFFBQVEsS0FBSTtBQUFBLE1BQ2pDLENBQUM7QUFBQSxJQUNIO0FBRUEsYUFBUyxRQUFRLFVBQWtCLE9BQXVCLENBQUMsR0FBUztBQUNsRSxVQUFJLFNBQVU7QUFDZCxVQUFJLFlBQVksUUFBUSxZQUFZLGtCQUFrQixTQUFVO0FBQ2hFLGNBQVEsS0FBSyxVQUFVLENBQUM7QUFDeEIsWUFBTSxNQUFNLEVBQUU7QUFDZCxZQUFNLFdBQVcsY0FBYztBQUMvQixVQUFJLENBQUMsWUFBWSxTQUFTLFVBQVUsYUFBYTtBQUMvQyxxQkFBYSxFQUFDLEtBQUssVUFBVSxLQUFJO0FBQ2pDO0FBQUEsTUFDRjtBQUNBLGtCQUFZLFVBQVUsTUFBTSxHQUFHO0FBQUEsSUFDakM7QUFFQSxtQkFBZSxTQUF3QjtBQUNyQyxVQUFJLFNBQVU7QUFDZCxZQUFNLFdBQVcsY0FBYztBQUMvQixVQUFJLENBQUMsU0FBVTtBQUNmLFVBQUksU0FBUyxVQUFVLGFBQWE7QUFDbEMsWUFBSTtBQUNGLGdCQUFNLFNBQVMsT0FBTztBQUFBLFFBQ3hCLFFBQVE7QUFDTjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQ0EsVUFBSSxTQUFTLFVBQVUsV0FBVztBQUNoQyxjQUFNLE1BQU07QUFDWixZQUFJLGNBQWMsQ0FBQyxVQUFVO0FBQzNCLGdCQUFNLEVBQUMsS0FBSyxLQUFJLElBQUk7QUFDcEIsdUJBQWE7QUFDYixzQkFBWSxLQUFLLE1BQU0sYUFBYTtBQUFBLFFBQ3RDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxVQUFNLFFBQVEsSUFBSSxnQkFBZ0I7QUFDbEMsVUFBTSxNQUFPLFdBQWlDO0FBQzlDLFFBQUksS0FBSyxrQkFBa0I7QUFDekIsWUFBTSxZQUFZLE1BQU07QUFDdEIsYUFBSyxPQUFPO0FBQUEsTUFDZDtBQUNBLFVBQUksaUJBQWlCLGVBQWUsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFDckUsVUFBSSxpQkFBaUIsV0FBVyxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUFBLElBQ25FO0FBRUEsV0FBTztBQUFBLE1BQ0wsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0E7QUFBQSxNQUNBLE1BQU0sS0FBSyxRQUFRO0FBQ2pCLFlBQUksU0FBVSxRQUFPLEVBQUMsUUFBUSxDQUFDLEdBQUcsUUFBUSxPQUFPLEtBQUssTUFBTSxFQUFDO0FBQzdELGNBQU1DLFVBQW1CLENBQUM7QUFDMUIsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sUUFBUTtBQUFBLFVBQ1osT0FBTyxRQUFRLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQyxLQUFLLEdBQUcsTUFBTTtBQUN6QywyQkFBZSxJQUFJLEdBQUc7QUFDdEIsa0JBQU0sUUFBUSxZQUFZO0FBQ3hCLG9CQUFNLFFBQVEsTUFBTSxXQUFXLEdBQUc7QUFDbEMsa0JBQUksQ0FBQyxTQUFTLFVBQVU7QUFDdEIsdUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxjQUNGO0FBQ0Esa0JBQUksS0FBSztBQUNQLG9CQUFJO0FBQ0Ysd0JBQU0sTUFBTSxNQUFNLElBQUksZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDcEQsc0JBQUksVUFBVTtBQUNaLDJCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsa0JBQ0Y7QUFDQSwwQkFBUSxJQUFJLEtBQUssR0FBRztBQUNwQixrQkFBQUEsUUFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGLFFBQVE7QUFDTix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGO0FBQUEsY0FDRjtBQUNBLHVCQUFTLElBQUksS0FBSyxLQUFLO0FBQ3ZCLGNBQUFBLFFBQU8sS0FBSyxHQUFHO0FBQUEsWUFDakIsR0FBRztBQUNILGtCQUFNLFVBQVUsS0FBSyxRQUFRLE1BQU07QUFDakMsa0JBQUksYUFBYSxJQUFJLEdBQUcsTUFBTSxTQUFTO0FBQ3JDLDZCQUFhLE9BQU8sR0FBRztBQUFBLGNBQ3pCO0FBQUEsWUFDRixDQUFDO0FBQ0QseUJBQWEsSUFBSSxLQUFLLE9BQU87QUFDN0IsbUJBQU87QUFBQSxVQUNULENBQUM7QUFBQSxRQUNIO0FBQ0EsZUFBTyxFQUFDLFFBQUFBLFNBQVEsT0FBTTtBQUFBLE1BQ3hCO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBLFFBQVEsVUFBVSxPQUFPLENBQUMsR0FBRztBQUMzQixZQUFJLFlBQVksTUFBTztBQUN2QixjQUFNLFdBQVcsY0FBYztBQUMvQixZQUFJLENBQUMsWUFBWSxTQUFTLFVBQVUsZUFBZSxDQUFDLFFBQVM7QUFDN0QsY0FBTSxTQUFTLEtBQUssWUFBWTtBQUNoQyxjQUFNLElBQUksSUFBSTtBQUNkLGNBQU0sT0FBTyxVQUFVLElBQUksUUFBUTtBQUNuQyxZQUFJLFNBQVMsS0FBSyxTQUFTLFVBQWEsSUFBSSxPQUFPLE9BQVE7QUFDM0Qsa0JBQVUsSUFBSSxVQUFVLENBQUM7QUFFekIsYUFBSyxjQUFjLFFBQVEsRUFBRSxLQUFLLENBQUMsV0FBVztBQUM1QyxjQUFJLFlBQVksU0FBUyxDQUFDLFVBQVUsQ0FBQyxPQUFPLENBQUMsUUFBUztBQUN0RCxnQkFBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGdCQUFNLE9BQU8sSUFBSSxXQUFXO0FBQzVCLGlCQUFPLFNBQVM7QUFDaEIsZ0JBQU0sV0FBVyxLQUFLLFFBQVE7QUFDOUIsZ0JBQU0sU0FBUyxLQUFLLFVBQVU7QUFDOUIsY0FBSSxPQUFPLGNBQWM7QUFDdkIsbUJBQU8sYUFBYSxRQUNsQixTQUFTLElBQ0wsS0FBSyxJQUFJLE1BQU0sWUFBWSxLQUFLLE9BQU8sSUFBSSxJQUFJLEtBQUssTUFBTSxJQUMxRDtBQUFBLFVBQ1I7QUFDQSxlQUFLLEtBQUssUUFBUSxRQUFRLEtBQUssVUFBVSxDQUFDO0FBQzFDLGlCQUFPLFFBQVEsSUFBSTtBQUNuQixlQUFLLFFBQVEsT0FBTztBQUNwQixpQkFBTyxNQUFNO0FBQUEsUUFDZixDQUFDO0FBQUEsTUFDSDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQ2IsNEJBQW9CO0FBQ3BCLGdCQUFRLFFBQVEsSUFBSTtBQUNwQixrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFBQSxNQUMxRDtBQUFBLE1BQ0EsYUFBYTtBQUNYLDRCQUFvQjtBQUNwQixnQkFBUSxDQUFDO0FBQ1Qsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQ3hELGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFBQSxNQUNmLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsVUFBVTtBQUNSLG1CQUFXO0FBQ1gsZ0JBQVE7QUFDUixjQUFNLE1BQU07QUFDWixjQUFNLFVBQVU7QUFDaEIsY0FBTTtBQUNOLHFCQUFhO0FBQ2Isa0JBQVU7QUFDVixrQkFBVTtBQUNWLGFBQUssU0FBUyxRQUFRLEVBQUUsTUFBTSxNQUFNO0FBQUEsUUFBQyxDQUFDO0FBQUEsTUFDeEM7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDMWJPLE1BQU0sUUFBUSxZQUFZO0FBQUEsSUFDL0IsV0FBVztBQUFBLElBQ1gsV0FBVztBQUFBLElBQ1gsZ0JBQWdCO0FBQUEsSUFDaEIsb0JBQW9CO0FBQUEsRUFDdEIsQ0FBQztBQUVELE1BQUksU0FBUztBQUNiLE1BQUksYUFBYTtBQUVqQixpQkFBc0IsWUFBMkI7QUFDL0MsVUFBTSxPQUFPO0FBQ2IsUUFBSSxDQUFDLFFBQVE7QUFDWCxlQUFTO0FBQ1QsWUFBTSxNQUFNLEtBQUs7QUFBQSxRQUNmLEtBQUs7QUFBQSxRQUNMLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxRQUNULE9BQU87QUFBQSxRQUNQLFFBQVE7QUFBQSxRQUNSLE1BQU07QUFBQSxRQUNOLFNBQVM7QUFBQSxRQUNULFFBQVE7QUFBQSxRQUNSLFVBQVU7QUFBQSxRQUNWLE9BQU87QUFBQSxNQUNULENBQUM7QUFBQSxJQUNIO0FBQ0EsUUFBSSxDQUFDLFlBQVk7QUFDZixtQkFBYTtBQUNiLFlBQU0sUUFBUSxPQUFPLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLElBQ2hFO0FBQUEsRUFDRjtBQUVPLFdBQVMsUUFDZCxLQUNBLFNBQVMsTUFDSDtBQUNOLFFBQUksQ0FBQyxPQUFRO0FBQ2IsVUFBTSxRQUFRLEtBQUssRUFBRSxRQUFRLFFBQVEsS0FBSyxDQUFDO0FBQUEsRUFDN0M7OztBQ25CQSxNQUFNLGlCQUFpQjtBQUFBLElBQ3JCO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNGO0FBRU8sTUFBTSxnQkFBTixNQUFvQjtBQUFBLElBQ2pCO0FBQUEsSUFDQSxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsaUJBQWlCLFNBQVMsZUFBZSxpQkFBaUI7QUFBQSxJQUMxRCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsY0FBYyxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3JELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBRXBELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFFbEQsZUFBOEI7QUFBQSxJQUM5QixnQkFBZ0I7QUFBQSxJQUNoQixrQkFBa0I7QUFBQSxJQUNsQixtQkFBbUI7QUFBQSxJQUUzQixZQUFZLFdBQXlCO0FBQ25DLFdBQUssS0FBSztBQUNWLFdBQUssV0FBVztBQUFBLElBQ2xCO0FBQUEsSUFFUSxhQUFtQjtBQUN6QixZQUFNLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFDcEQsZUFBUyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssR0FBRyxRQUFRLENBQUM7QUFFMUQsZUFBUyxlQUFlLGFBQWEsRUFBRyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssR0FBRyxVQUFVLENBQUM7QUFDM0YsV0FBSyxXQUFXLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxHQUFHLGtCQUFrQixDQUFDO0FBQzNFLFdBQUssU0FBUyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssR0FBRyxjQUFjLENBQUM7QUFDckUsV0FBSyxTQUFTLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxHQUFHLGNBQWMsQ0FBQztBQUNyRSxXQUFLLFFBQVEsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLEdBQUcsYUFBYSxDQUFDO0FBQ25FLGVBQVMsZUFBZSxZQUFZLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUNyRSxhQUFLLGdCQUFnQjtBQUNyQixhQUFLLFdBQVcsVUFBVSxJQUFJLFlBQVk7QUFDMUMsYUFBSyxHQUFHLGNBQWM7QUFBQSxNQUN4QixDQUFDO0FBQ0QsZUFBUyxlQUFlLFlBQVksRUFBRyxpQkFBaUIsU0FBUyxNQUFNLEtBQUssR0FBRyxpQkFBaUIsQ0FBQztBQUFBLElBQ25HO0FBQUEsSUFFTywwQkFBZ0M7QUFDckMsV0FBSyxnQkFBZ0I7QUFBQSxJQUN2QjtBQUFBLElBRU8sVUFBVSxTQUFpQixPQUFvQyxRQUFjO0FBQ2xGLFdBQUssV0FBVyxjQUFjO0FBQzlCLFdBQUssV0FBVyxZQUFZLFdBQVcsU0FBUyxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUs7QUFDMUUsVUFBSSxLQUFLLGlCQUFpQixNQUFNO0FBQzlCLGVBQU8sYUFBYSxLQUFLLFlBQVk7QUFBQSxNQUN2QztBQUNBLFdBQUssZUFBZSxPQUFPLFdBQVcsTUFBTTtBQUMxQyxhQUFLLFdBQVcsVUFBVSxPQUFPLFNBQVM7QUFBQSxNQUM1QyxHQUFHLElBQUk7QUFBQSxJQUNUO0FBQUEsSUFFTyxPQUFPLE1BQXlCO0FBQ3JDLFVBQUksS0FBSyxXQUFXLFNBQVM7QUFDM0IsYUFBSyxhQUFhLFVBQVUsT0FBTyxZQUFZO0FBQy9DLGFBQUssUUFBUSxVQUFVLElBQUksWUFBWTtBQUN2QyxhQUFLLFdBQVcsVUFBVSxJQUFJLFlBQVk7QUFDMUM7QUFBQSxNQUNGO0FBRUEsV0FBSyxhQUFhLFVBQVUsSUFBSSxZQUFZO0FBQzVDLFdBQUssUUFBUSxVQUFVLE9BQU8sWUFBWTtBQUUxQyxVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssV0FBVyxZQUFZO0FBQzNELGFBQUssV0FBVyxVQUFVLE9BQU8sWUFBWTtBQUM3QyxZQUFJLEtBQUssV0FBVyxXQUFXO0FBQzdCLGVBQUssU0FBUyxjQUFjO0FBQzVCLGVBQUssU0FBUyxjQUFjO0FBQzVCLGVBQUssUUFBUSxjQUNYO0FBQ0YsZUFBSyxXQUFXLFVBQVUsT0FBTyxZQUFZO0FBQUEsUUFDL0MsT0FBTztBQUNMLGVBQUssU0FBUyxjQUFjO0FBQzVCLGVBQUssU0FBUyxjQUFjO0FBQzVCLGVBQUssUUFBUSxjQUNYO0FBQ0YsZUFBSyxXQUFXLFVBQVUsSUFBSSxZQUFZO0FBQUEsUUFDNUM7QUFDQSxhQUFLLGNBQWMsY0FBYyxPQUFPLEtBQUssTUFBTSxLQUFLLFVBQVUsQ0FBQztBQUNuRSxhQUFLLGFBQWEsY0FBYyxPQUFPLEtBQUssY0FBYztBQUMxRCxhQUFLLFlBQVksY0FBYyxHQUFHLEtBQUssYUFBYSxJQUFJLEtBQUssYUFBYTtBQUFBLE1BQzVFLE9BQU87QUFDTCxhQUFLLFdBQVcsVUFBVSxJQUFJLFlBQVk7QUFBQSxNQUM1QztBQUdBLFdBQUssV0FBVyxjQUFjLEdBQUcsS0FBSyxNQUFNLEtBQUssTUFBTSxDQUFDO0FBQ3hELFdBQUssZUFBZSxjQUFjLEtBQUssY0FDbkMsR0FBRyxLQUFLLE1BQU0sS0FBSyxVQUFVLENBQUMsS0FDOUIsR0FBRyxLQUFLLE1BQU0sS0FBSyxVQUFVLENBQUMsTUFBTSxLQUFLLGNBQWM7QUFDM0QsV0FBSyxZQUFZLGNBQWMsR0FBRyxLQUFLLE1BQU0sS0FBSyxPQUFPLENBQUM7QUFDMUQsV0FBSyxZQUFZLFlBQ2YsaUJBQ0MsS0FBSyxXQUFXLEtBQUssZUFBZSxLQUFLLFdBQVcsS0FBSyxpQkFBaUI7QUFFN0UsWUFBTSxjQUFjLEtBQUssaUJBQWlCLFlBQU87QUFDakQsV0FBSyxXQUFXLGNBQWMsR0FBRyxLQUFLLE1BQU0sS0FBSyxLQUFLLElBQUksR0FBRyxXQUFXO0FBQ3hFLFdBQUssVUFBVSxNQUFNLFFBQVEsR0FBRyxLQUFLLE1BQU0sS0FBSyxpQkFBaUIsR0FBRyxDQUFDO0FBRXJFLFdBQUssU0FBUyxjQUFjLEdBQUcsS0FBSyxlQUFlO0FBQ25ELFdBQUssU0FBUyxVQUFVLE9BQU8sVUFBVSxLQUFLLGtCQUFrQixDQUFDO0FBQ2pFLFdBQUssU0FBUyxjQUFjLEtBQUssU0FBUyxXQUFXO0FBQ3JELFdBQUssU0FBUyxVQUFVLE9BQU8sVUFBVSxLQUFLLE1BQU07QUFDcEQsV0FBSyxRQUFRLGNBQWMsS0FBSyxRQUFRLFVBQVU7QUFDbEQsV0FBSyxRQUFRLFVBQVUsT0FBTyxVQUFVLEtBQUssS0FBSztBQUdsRCxVQUFJLENBQUMsS0FBSyxpQkFBaUIsS0FBSyxlQUFlLGVBQWUsVUFBVSxLQUFLLFdBQVcsV0FBVztBQUNqRyxhQUFLLFdBQVcsVUFBVSxPQUFPLFlBQVk7QUFDN0MsYUFBSyxZQUFZLGNBQWMsUUFBUSxLQUFLLGVBQWUsQ0FBQztBQUM1RCxhQUFLLFNBQVMsY0FBYyxlQUFlLEtBQUssWUFBWTtBQUFBLE1BQzlELE9BQU87QUFDTCxhQUFLLFdBQVcsVUFBVSxJQUFJLFlBQVk7QUFBQSxNQUM1QztBQUVBLFdBQUssaUJBQWlCLEtBQUssVUFBVSxLQUFLLE1BQU07QUFDaEQsV0FBSyxnQkFBZ0IsS0FBSyxjQUFjLEtBQUssZ0JBQWdCLEtBQUssTUFBTTtBQUFBLElBQzFFO0FBQUEsSUFFUSxpQkFBaUIsVUFBMkIsUUFBc0I7QUFDeEUsWUFBTSxNQUFNLFNBQ1QsSUFBSSxDQUFDLE1BQU0sR0FBRyxFQUFFLEVBQUUsSUFBSSxLQUFLLEtBQUssRUFBRSxRQUFRLENBQUMsSUFBSSxFQUFFLFdBQVcsSUFBSSxDQUFDLElBQUksRUFBRSxZQUFZLElBQUksQ0FBQyxJQUFJLFVBQVUsTUFBTSxhQUFhLElBQUksQ0FBQyxFQUFFLEVBQ2hJLEtBQUssR0FBRztBQUNYLFVBQUksUUFBUSxLQUFLLGdCQUFpQjtBQUNsQyxXQUFLLGtCQUFrQjtBQUV2QixXQUFLLGFBQWEsWUFBWTtBQUM5QixVQUFJLFNBQVMsV0FBVyxHQUFHO0FBQ3pCLGNBQU0sUUFBUSxTQUFTLGNBQWMsS0FBSztBQUMxQyxjQUFNLFlBQVk7QUFDbEIsY0FBTSxZQUFZO0FBQ2xCLGFBQUssYUFBYSxZQUFZLEtBQUs7QUFDbkM7QUFBQSxNQUNGO0FBRUEsaUJBQVcsS0FBSyxTQUFTLE1BQU0sR0FBRyxDQUFDLEdBQUc7QUFDcEMsY0FBTSxPQUFPLFNBQVMsY0FBYyxLQUFLO0FBQ3pDLGFBQUssWUFBWSxpQkFBaUIsRUFBRSxJQUFJO0FBRXhDLGNBQU0sT0FBTyxTQUFTLGNBQWMsS0FBSztBQUN6QyxhQUFLLFlBQVk7QUFDakIsY0FBTSxRQUFRLFNBQVMsY0FBYyxNQUFNO0FBQzNDLGNBQU0sY0FBYyxFQUFFO0FBQ3RCLGNBQU0sUUFBUSxTQUFTLGNBQWMsTUFBTTtBQUMzQyxjQUFNLFlBQVksa0JBQWtCLEVBQUUsV0FBVyxLQUFLLFdBQVcsRUFBRTtBQUNuRSxjQUFNLGNBQWMsR0FBRyxLQUFLLEtBQUssRUFBRSxRQUFRLENBQUM7QUFDNUMsYUFBSyxPQUFPLE9BQU8sS0FBSztBQUV4QixjQUFNLFFBQVEsU0FBUyxjQUFjLEtBQUs7QUFDMUMsY0FBTSxZQUFZO0FBQ2xCLGNBQU0sU0FBUyxFQUFFLEtBQUssRUFBRSxLQUFLLFNBQVMsQ0FBQyxLQUFLO0FBQzVDLGNBQU0sV0FBVyxPQUFPLE9BQU8sQ0FBQyxFQUFFLFlBQVksSUFBSSxPQUFPLE1BQU0sQ0FBQztBQUNoRSxjQUFNLGNBQWMsRUFBRSxZQUNsQixrQkFBa0IsUUFBUSxLQUMxQixNQUFNLFFBQVEsS0FBSyxLQUFLLE1BQU0sRUFBRSxPQUFPLENBQUM7QUFFNUMsY0FBTSxNQUFNLFNBQVMsY0FBYyxRQUFRO0FBQzNDLFlBQUksWUFBWSxnQkFBZ0IsRUFBRSxXQUFXLFdBQVcsRUFBRTtBQUMxRCxZQUFJLEVBQUUsVUFBVTtBQUNkLGNBQUksY0FBYztBQUNsQixjQUFJLFdBQVc7QUFBQSxRQUNqQixPQUFPO0FBQ0wsY0FBSSxjQUFjLGdCQUFnQixNQUFNLFVBQVU7QUFDbEQsY0FBSSxXQUFXLFNBQVMsTUFBTTtBQUM5QixjQUFJLGlCQUFpQixTQUFTLENBQUMsTUFBTTtBQUNuQyxjQUFFLGdCQUFnQjtBQUNsQixpQkFBSyxHQUFHLGFBQWEsRUFBRSxFQUFFO0FBQUEsVUFDM0IsQ0FBQztBQUFBLFFBQ0g7QUFFQSxhQUFLLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxHQUFHLGVBQWUsRUFBRSxFQUFFLENBQUM7QUFDakUsYUFBSyxPQUFPLE1BQU0sT0FBTyxHQUFHO0FBQzVCLGFBQUssYUFBYSxZQUFZLElBQUk7QUFBQSxNQUNwQztBQUFBLElBQ0Y7QUFBQSxJQUVRLGdCQUFnQixNQUEyQixRQUE2QixRQUFzQjtBQUNwRyxZQUFNLE1BQU0sT0FDUixLQUFLLEtBQUssRUFBRSxJQUFJLEtBQUssS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEtBQUssTUFBTSxLQUFLLE1BQU0sQ0FBQyxJQUFJLEtBQUssTUFBTSxLQUFLLE1BQU0sQ0FBQyxJQUFJLEtBQUssY0FBYyxJQUFJLEtBQUssYUFBYSxJQUFJLEtBQUssTUFBTSxTQUFTLENBQUMsQ0FBQyxLQUNySyxTQUNFLEtBQUssT0FBTyxFQUFFLElBQUksS0FBSyxNQUFNLFNBQVMsQ0FBQyxDQUFDLEtBQ3hDO0FBRU4sVUFBSSxRQUFRLEtBQUssaUJBQWtCO0FBQ25DLFdBQUssbUJBQW1CO0FBRXhCLFVBQUksQ0FBQyxRQUFRLENBQUMsUUFBUTtBQUNwQixhQUFLLGNBQWMsVUFBVSxJQUFJLFlBQVk7QUFDN0M7QUFBQSxNQUNGO0FBRUEsV0FBSyxjQUFjLFVBQVUsT0FBTyxZQUFZO0FBQ2hELFdBQUssV0FBVyxZQUFZO0FBQzVCLFdBQUssWUFBWSxZQUFZO0FBRTdCLFVBQUksUUFBUTtBQUNWLGFBQUssVUFBVSxjQUFjO0FBQzdCLGFBQUssUUFBUSxjQUFjO0FBQzNCLGNBQU0sTUFBTSxLQUFLO0FBQUEsVUFBUSxnQkFBZ0IsTUFBTSxZQUFZO0FBQUEsVUFBUTtBQUFBLFVBQVUsU0FBUyxNQUFNO0FBQUEsVUFBYyxNQUN4RyxLQUFLLEdBQUcsZUFBZSxPQUFPLEVBQUU7QUFBQSxRQUNsQztBQUNBLGFBQUssWUFBWSxZQUFZLEdBQUc7QUFDaEM7QUFBQSxNQUNGO0FBRUEsVUFBSSxDQUFDLEtBQU07QUFDWCxXQUFLLFVBQVUsY0FBYyxLQUFLLFFBQVEsS0FBSyxRQUFRLElBQUksWUFBTztBQUVsRSxVQUFJLEtBQUssU0FBUyxPQUFPO0FBQ3ZCLGFBQUssUUFBUSxjQUFjLEdBQUcsS0FBSyxRQUFRO0FBQzNDO0FBQUEsTUFDRjtBQUVBLFVBQUksQ0FBQyxLQUFLLE9BQU87QUFDZixhQUFLLFFBQVEsY0FBYyxHQUFHLEtBQUssUUFBUTtBQUMzQyxjQUFNLFdBQVcsS0FBSztBQUFBLFVBQVEsY0FBYyxNQUFNLFlBQVk7QUFBQSxVQUFRO0FBQUEsVUFBSSxTQUFTLE1BQU07QUFBQSxVQUFjLE1BQ3JHLEtBQUssR0FBRyxlQUFlLEtBQUssRUFBRTtBQUFBLFFBQ2hDO0FBQ0EsYUFBSyxZQUFZLFlBQVksUUFBUTtBQUNyQztBQUFBLE1BQ0Y7QUFFQSxXQUFLLFFBQVEsY0FBYyxLQUFLLGdCQUM1QixHQUFHLEtBQUssUUFBUSxzQ0FDaEIsR0FBRyxLQUFLLFFBQVEsaUJBQVksS0FBSyxLQUFLO0FBRTFDLFlBQU0sWUFBWSxLQUFLLE1BQU8sS0FBSyxTQUFTLEtBQUssWUFBYSxHQUFHO0FBQ2pFLFlBQU0sWUFBWSxLQUFLLE1BQU0sS0FBSyxNQUFNO0FBRXhDLFdBQUssV0FBVyxZQUFZLEtBQUssVUFBVSxVQUFVLFdBQVcsUUFBUSxDQUFDO0FBQ3pFLFdBQUssV0FBVyxZQUFZLEtBQUssVUFBVSxVQUFVLFdBQVcsUUFBUSxDQUFDO0FBRXpFLFlBQU0sWUFBWSxLQUFLO0FBQUEsUUFDckIsV0FBVyxNQUFNLGFBQWE7QUFBQSxRQUM5QjtBQUFBLFFBQ0EsU0FBUyxNQUFNLGlCQUFpQixLQUFLLFVBQVUsS0FBSyxZQUFZO0FBQUEsUUFDaEUsTUFBTSxLQUFLLEdBQUcsZ0JBQWdCLEtBQUssRUFBRTtBQUFBLE1BQ3ZDO0FBQ0EsWUFBTSxZQUFZLEtBQUs7QUFBQSxRQUNyQixXQUFXLE1BQU0sV0FBVztBQUFBLFFBQzVCO0FBQUEsUUFDQSxTQUFTLE1BQU0sZUFBZSxLQUFLLFVBQVU7QUFBQSxRQUM3QyxNQUFNLEtBQUssR0FBRyxjQUFjLEtBQUssRUFBRTtBQUFBLE1BQ3JDO0FBQ0EsWUFBTSxZQUFZLEtBQUs7QUFBQSxRQUNyQixLQUFLLGlCQUFpQixrQkFBa0IsZ0JBQWdCLE1BQU0sY0FBYztBQUFBLFFBQzVFO0FBQUEsUUFDQSxTQUFTLE1BQU0sa0JBQWtCLEtBQUs7QUFBQSxRQUN0QyxNQUFNLEtBQUssR0FBRyxpQkFBaUIsS0FBSyxFQUFFO0FBQUEsTUFDeEM7QUFFQSxXQUFLLFlBQVksT0FBTyxXQUFXLFdBQVcsU0FBUztBQUV2RCxVQUFJLEtBQUssVUFBVSxHQUFHO0FBQ3BCLGNBQU0sUUFBUSxLQUFLO0FBQUEsVUFBUSxZQUFZLE1BQU0sY0FBYztBQUFBLFVBQVE7QUFBQSxVQUFhLFNBQVMsTUFBTTtBQUFBLFVBQWdCLE1BQzdHLEtBQUssR0FBRyxpQkFBaUIsS0FBSyxFQUFFO0FBQUEsUUFDbEM7QUFDQSxhQUFLLFlBQVksWUFBWSxLQUFLO0FBQUEsTUFDcEM7QUFBQSxJQUNGO0FBQUEsSUFFUSxVQUFVLE9BQWUsS0FBYSxLQUEwQjtBQUN0RSxZQUFNLE1BQU0sU0FBUyxjQUFjLEtBQUs7QUFDeEMsVUFBSSxZQUFZO0FBQ2hCLFVBQUksWUFBWTtBQUFBLGtDQUNjLEtBQUs7QUFBQSx3REFDaUIsR0FBRyxrQkFBa0IsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEtBQUssR0FBRyxDQUFDLENBQUM7QUFBQSxnQ0FDNUUsR0FBRztBQUFBO0FBRS9CLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFUSxRQUFRLE9BQWUsWUFBb0IsVUFBbUIsU0FBd0M7QUFDNUcsWUFBTSxJQUFJLFNBQVMsY0FBYyxRQUFRO0FBQ3pDLFFBQUUsWUFBWSxXQUFXLFVBQVUsR0FBRyxLQUFLO0FBQzNDLFFBQUUsY0FBYztBQUNoQixRQUFFLFdBQVc7QUFDYixRQUFFLGlCQUFpQixTQUFTLENBQUMsTUFBTTtBQUNqQyxVQUFFLGdCQUFnQjtBQUNsQixnQkFBUTtBQUFBLE1BQ1YsQ0FBQztBQUNELGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjs7O0FKalRBLE1BQU0sVUFBd0IsQ0FBQyxVQUFVLFVBQVUsVUFBVSxRQUFRO0FBQ3JFLE1BQU0sa0JBQWtCO0FBa0NqQixNQUFNLFdBQU4sY0FBdUIsY0FBQUMsUUFBTyxNQUFNO0FBQUEsSUFDakMsU0FBcUI7QUFBQSxJQUNyQixTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFDYixVQUFVO0FBQUEsSUFDVixjQUFjO0FBQUEsSUFDZCxPQUFPO0FBQUEsSUFDUCxjQUFjO0FBQUEsSUFDZCxpQkFBaUI7QUFBQSxJQUNqQixjQUFjO0FBQUEsSUFDZCxTQUFTO0FBQUEsSUFDVCxrQkFBa0I7QUFBQSxJQUNsQixlQUFlO0FBQUEsSUFDZixjQUFjO0FBQUEsSUFFZCxRQUFRLG9CQUFJLElBQTBCO0FBQUEsSUFDdEMsWUFBWSxlQUFlO0FBQUEsSUFDM0IsV0FBNEIsQ0FBQztBQUFBLElBQzdCLGNBQWtDLENBQUM7QUFBQSxJQUNuQyxVQUEwQixDQUFDO0FBQUEsSUFDM0IsV0FBMEI7QUFBQSxNQUNoQyxRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixHQUFHO0FBQUEsTUFDSCxHQUFHO0FBQUEsTUFDSCxRQUFRO0FBQUEsTUFDUixVQUFVO0FBQUEsTUFDVixVQUFVO0FBQUEsSUFDWjtBQUFBLElBRVEsaUJBQWdDO0FBQUEsSUFDaEMsZ0JBQStCO0FBQUEsSUFDL0IsbUJBQWtDO0FBQUEsSUFFbEMsZ0JBQWdCO0FBQUEsSUFDaEIsYUFBYTtBQUFBLElBQ2IsZUFBZTtBQUFBLElBQ2YscUJBQXFCO0FBQUEsSUFDckIsbUJBQW1CO0FBQUEsSUFDbkIsbUJBQW1CO0FBQUEsSUFDbkIsWUFBWTtBQUFBLElBQ1osZUFBZTtBQUFBLElBQ2YsWUFBWTtBQUFBO0FBQUEsSUFHWjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0EsY0FBYyxvQkFBSSxJQUF3QjtBQUFBLElBQzFDLGlCQUFpQixvQkFBSSxJQUEyQjtBQUFBLElBQ2hELGNBQWMsb0JBQUksSUFBc0M7QUFBQSxJQUN4RCxnQkFBZ0Isb0JBQUksSUFBMEM7QUFBQSxJQUM5RCxZQUF3QixDQUFDO0FBQUEsSUFDekIsYUFBMEIsQ0FBQztBQUFBLElBRTNCO0FBQUEsSUFFUixjQUFjO0FBQ1osWUFBTSxFQUFFLEtBQUssV0FBVyxDQUFDO0FBQUEsSUFDM0I7QUFBQSxJQUVPLFVBQWdCO0FBQ3JCLFdBQUssS0FBSyxNQUFNLGNBQWMsbUNBQW1DO0FBQ2pFLFdBQUssS0FBSyxNQUFNLGVBQWUsZ0NBQWdDO0FBQy9ELFdBQUssS0FBSyxNQUFNLFlBQVksNkJBQTZCO0FBQ3pELFdBQUssS0FBSyxNQUFNLGVBQWUsZ0NBQWdDO0FBQy9ELFdBQUssS0FBSyxNQUFNLGlCQUFpQixrQ0FBa0M7QUFDbkUsV0FBSyxLQUFLLE1BQU0saUJBQWlCLGtDQUFrQztBQUNuRSxXQUFLLEtBQUssTUFBTSxlQUFlLGdDQUFnQztBQUMvRCxXQUFLLEtBQUssTUFBTSxpQkFBaUIsa0NBQWtDO0FBQUEsSUFDckU7QUFBQSxJQUVPLE9BQWE7QUFDbEIsV0FBSyxnQkFBZ0IsT0FBTztBQUFBLElBQzlCO0FBQUEsSUFFTyxTQUFlO0FBQ3BCLFdBQUssWUFBWSxNQUFNO0FBQ3ZCLFdBQUssZUFBZSxNQUFNO0FBQzFCLFdBQUssWUFBWSxNQUFNO0FBQ3ZCLFdBQUssY0FBYyxNQUFNO0FBQ3pCLFdBQUssWUFBWSxDQUFDO0FBQ2xCLFdBQUssYUFBYSxNQUFNLEtBQUssRUFBRSxRQUFRLEdBQUcsR0FBRyxPQUFPO0FBQUEsUUFDbEQsR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLFFBQ25CLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxRQUNuQixJQUFJLE1BQU0sS0FBSyxPQUFPLElBQUk7QUFBQSxRQUMxQixJQUFJLEtBQUssS0FBSyxPQUFPLElBQUk7QUFBQSxRQUN6QixNQUFNLElBQUksS0FBSyxPQUFPLElBQUk7QUFBQSxNQUM1QixFQUFFO0FBR0YsWUFBTSxLQUFLLEtBQUssSUFBSSxNQUFNLGNBQWMsR0FBRyxlQUFlLEdBQUcsWUFBWTtBQUN6RSxTQUFHLGVBQWUsYUFBYSxZQUFZO0FBQzNDLFNBQUcsU0FBUyxDQUFDO0FBR2IsWUFBTSxTQUFTLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBQzdDLGFBQU8sVUFBVSxHQUFHLFNBQVUsSUFBSTtBQUNsQyxhQUFPLFdBQVcsR0FBRyxHQUFHLGNBQWMsR0FBRyxlQUFlLENBQUM7QUFHekQsV0FBSyxVQUFVLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBQzdDLFdBQUssV0FBVyxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsQ0FBQztBQUM5QyxXQUFLLGNBQWMsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFHakQsV0FBSyxrQkFBa0I7QUFHdkIsV0FBSyxhQUFhLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxFQUFFO0FBR2pELFdBQUssTUFBTSxHQUFHLGVBQWUsQ0FBQyxNQUE0QixrQkFBbUQ7QUFDM0csWUFBSSxLQUFLLFdBQVcsVUFBVztBQUMvQixZQUFJLGNBQWMsV0FBVyxHQUFHO0FBQzlCLGVBQUssaUJBQWlCO0FBQ3RCLGVBQUssbUJBQW1CO0FBQ3hCLGVBQUssUUFBUTtBQUFBLFFBQ2Y7QUFBQSxNQUNGLENBQUM7QUFHRCxVQUFJLENBQUMsS0FBSyxLQUFLO0FBQ2IsYUFBSyxNQUFNLElBQUksY0FBYztBQUFBLFVBQzNCLFNBQVMsTUFBTSxLQUFLLFVBQVU7QUFBQSxVQUM5QixXQUFXLE1BQU0sS0FBSyxZQUFZO0FBQUEsVUFDbEMsbUJBQW1CLE1BQU07QUFDdkIsaUJBQUssY0FBYztBQUNuQixpQkFBSyxTQUFTO0FBQ2QsaUJBQUssU0FBUztBQUNkLG9CQUFRLFNBQVMsR0FBRztBQUNwQixpQkFBSyxRQUFRO0FBQUEsVUFDZjtBQUFBLFVBQ0EsZUFBZSxNQUFNO0FBQ25CLGlCQUFLLFNBQVMsQ0FBQyxLQUFLO0FBQ3BCLG9CQUFRLFNBQVMsSUFBSTtBQUNyQixpQkFBSyxRQUFRO0FBQUEsVUFDZjtBQUFBLFVBQ0EsZUFBZSxNQUFNO0FBQ25CLGlCQUFLLGtCQUFrQixLQUFLLG9CQUFvQixJQUFJLElBQUk7QUFDeEQsb0JBQVEsU0FBUyxJQUFJO0FBQ3JCLGlCQUFLLFFBQVE7QUFBQSxVQUNmO0FBQUEsVUFDQSxjQUFjLE1BQU07QUFDbEIsa0JBQU0sV0FBVztBQUNqQixpQkFBSyxRQUFRO0FBQUEsVUFDZjtBQUFBLFVBQ0EsZUFBZSxNQUFNO0FBQ25CLGlCQUFLLGVBQWU7QUFDcEIsb0JBQVEsU0FBUyxJQUFJO0FBQUEsVUFDdkI7QUFBQSxVQUNBLGtCQUFrQixNQUFNO0FBQ3RCLGlCQUFLLGlCQUFpQjtBQUN0QixpQkFBSyxtQkFBbUI7QUFDeEIsaUJBQUssUUFBUTtBQUFBLFVBQ2Y7QUFBQSxVQUNBLGdCQUFnQixDQUFDLE9BQU8sS0FBSyxhQUFhLEVBQUU7QUFBQSxVQUM1QyxpQkFBaUIsQ0FBQyxPQUFPLEtBQUssY0FBYyxFQUFFO0FBQUEsVUFDOUMsZUFBZSxDQUFDLE9BQU8sS0FBSyxZQUFZLEVBQUU7QUFBQSxVQUMxQyxrQkFBa0IsQ0FBQyxPQUFPLEtBQUssbUJBQW1CLEVBQUU7QUFBQSxVQUNwRCxrQkFBa0IsQ0FBQyxPQUFPLEtBQUssZUFBZSxFQUFFO0FBQUEsVUFDaEQsY0FBYyxDQUFDLFFBQVEsS0FBSyxXQUFXLEdBQUc7QUFBQSxVQUMxQyxnQkFBZ0IsQ0FBQyxRQUFRLEtBQUssYUFBYSxHQUFHO0FBQUEsVUFDOUMsZ0JBQWdCLENBQUMsUUFBUSxLQUFLLGFBQWEsR0FBRztBQUFBLFFBQ2hELENBQUM7QUFBQSxNQUNIO0FBR0EsV0FBSyxNQUFNLFVBQVUsR0FBRyxpQkFBaUIsTUFBTTtBQUM3QyxZQUFJLEtBQUssV0FBVyxTQUFTO0FBQzNCLGVBQUssVUFBVTtBQUFBLFFBQ2pCLFdBQVcsS0FBSyxXQUFXLFdBQVc7QUFDcEMsZUFBSyxTQUFTLENBQUMsS0FBSztBQUNwQixlQUFLLFFBQVE7QUFBQSxRQUNmO0FBQUEsTUFDRixDQUFDO0FBQ0QsV0FBSyxNQUFNLFVBQVUsR0FBRyxpQkFBaUIsTUFBTTtBQUM3QyxZQUFJLEtBQUssV0FBVyxTQUFTO0FBQzNCLGVBQUssVUFBVTtBQUFBLFFBQ2pCO0FBQUEsTUFDRixDQUFDO0FBR0QsV0FBSyxhQUFhLEtBQUssTUFBTSxRQUFRO0FBQ3JDLFdBQUssTUFBTSxHQUFHLFVBQVUsS0FBSyxjQUFjLElBQUk7QUFDL0MsV0FBSyxPQUFPLEtBQUssWUFBWSxNQUFNO0FBQ2pDLGFBQUssTUFBTSxJQUFJLFVBQVUsS0FBSyxjQUFjLElBQUk7QUFBQSxNQUNsRCxDQUFDO0FBR0QsV0FBSyxjQUFjLFVBQVUsYUFBYSxXQUFXO0FBQ3JELFdBQUssY0FBYyxXQUFXLFVBQVUsV0FBVztBQUVuRCxXQUFLLFVBQVU7QUFDZixXQUFLLFFBQVE7QUFDYixXQUFLLG1CQUFtQjtBQUFBLElBQzFCO0FBQUEsSUFFUSxhQUFhLFVBQXFDO0FBQ3hELFlBQU0sTUFBTSxLQUFLLFNBQVM7QUFDMUIsVUFBSSxDQUFDLElBQUs7QUFDVixZQUFNLElBQUksS0FBSyxJQUFJLEdBQUcsU0FBUyxLQUFLO0FBQ3BDLFlBQU0sSUFBSSxLQUFLLElBQUksR0FBRyxTQUFTLE1BQU07QUFDckMsWUFBTSxPQUFPLEtBQUssSUFBSSxJQUFJLGFBQWEsSUFBSSxZQUFZO0FBQ3ZELFVBQUksUUFBUSxJQUFJO0FBQ2hCLFVBQUksU0FBUyxjQUFjLEdBQUcsZUFBZSxDQUFDO0FBQUEsSUFDaEQ7QUFBQSxJQUVRLGdCQUFnQixjQUFnQztBQUN0RCxXQUFLLFNBQVM7QUFDZCxXQUFLLFNBQVM7QUFDZCxXQUFLLGFBQWE7QUFDbEIsV0FBSyxVQUFVO0FBQ2YsV0FBSyxjQUFjO0FBQ25CLFdBQUssT0FBTztBQUNaLFdBQUssY0FBYztBQUNuQixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLGNBQWM7QUFDbkIsV0FBSyxTQUFTO0FBQ2QsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssY0FBYztBQUNuQixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLG1CQUFtQjtBQUN4QixXQUFLLHFCQUFxQjtBQUMxQixXQUFLLG1CQUFtQjtBQUN4QixXQUFLLG1CQUFtQjtBQUN4QixXQUFLLFNBQVMsU0FBUztBQUV2QixXQUFLLE1BQU0sTUFBTTtBQUNqQixpQkFBVyxPQUFPLFdBQVc7QUFDM0IsY0FBTSxRQUFRLFFBQVEsSUFBSSxVQUFVO0FBQ3BDLGFBQUssTUFBTSxJQUFJLElBQUksSUFBSTtBQUFBLFVBQ3JCLElBQUksSUFBSTtBQUFBLFVBQ1IsTUFBTSxJQUFJO0FBQUEsVUFDVixVQUFVLElBQUk7QUFBQSxVQUNkLEdBQUcsSUFBSTtBQUFBLFVBQ1AsR0FBRyxJQUFJO0FBQUEsVUFDUCxNQUFNLElBQUk7QUFBQSxVQUNWLFFBQVEsSUFBSTtBQUFBLFVBQ1o7QUFBQSxVQUNBLE9BQU87QUFBQSxVQUNQLFFBQVEsUUFBUSxNQUFNO0FBQUEsVUFDdEIsV0FBVztBQUFBLFVBQ1gsUUFBUSxRQUFRLE1BQU07QUFBQSxVQUN0QixlQUFlO0FBQUEsVUFDZixnQkFBZ0I7QUFBQSxRQUNsQixDQUFDO0FBQUEsTUFDSDtBQUVBLFdBQUssV0FBVyxDQUFDO0FBQ2pCLFdBQUssY0FBYyxDQUFDO0FBQ3BCLFdBQUssVUFBVSxDQUFDO0FBQUEsSUFDbEI7QUFBQSxJQUVPLFlBQWtCO0FBQ3ZCLFdBQUssVUFBVTtBQUNmLGNBQVEsVUFBVSxJQUFJO0FBQ3RCLFdBQUssb0JBQW9CO0FBQ3pCLFdBQUssZ0JBQWdCLFNBQVM7QUFDOUIsV0FBSyxLQUFLLHdCQUF3QjtBQUdsQyxXQUFLLGNBQWMsVUFBVSxhQUFhLE9BQU87QUFDakQsV0FBSyxjQUFjLFdBQVcsVUFBVSxXQUFXO0FBQ25ELFdBQUssaUJBQWlCO0FBRXRCLFdBQUssc0JBQXNCO0FBQzNCLFdBQUssVUFBVTtBQUNmLFdBQUssUUFBUTtBQUNiLFdBQUssbUJBQW1CO0FBQUEsSUFDMUI7QUFBQSxJQUVPLGNBQW9CO0FBQ3pCLFdBQUssVUFBVTtBQUFBLElBQ2pCO0FBQUEsSUFFUSxzQkFBNEI7QUFDbEMsaUJBQVcsS0FBSyxLQUFLLGVBQWUsT0FBTyxFQUFHLEdBQUUsVUFBVSxRQUFRO0FBQ2xFLFdBQUssZUFBZSxNQUFNO0FBQzFCLGlCQUFXLEtBQUssS0FBSyxZQUFZLE9BQU8sRUFBRyxHQUFFLFFBQVE7QUFDckQsV0FBSyxZQUFZLE1BQU07QUFDdkIsaUJBQVcsS0FBSyxLQUFLLGNBQWMsT0FBTyxFQUFHLEdBQUUsUUFBUTtBQUN2RCxXQUFLLGNBQWMsTUFBTTtBQUFBLElBQzNCO0FBQUEsSUFFUSxvQkFBMEI7QUFDaEMsaUJBQVcsUUFBUSxLQUFLLE1BQU0sT0FBTyxHQUFHO0FBQ3RDLGNBQU0sWUFBWSxLQUFLLElBQUksVUFBVSxLQUFLLEdBQUcsS0FBSyxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBQ2hFLGNBQU0sV0FBVyxLQUFLLElBQUksU0FBUztBQUVuQyxjQUFNLFNBQ0osS0FBSyxTQUFTLFlBQVksZ0JBQWdCLEtBQUssU0FBUyxRQUFRLGFBQWE7QUFDL0UsY0FBTSxTQUFTLEtBQUssSUFBSSxNQUFNLEdBQUcsR0FBRyxNQUFNO0FBQzFDLGNBQU0sYUFBYSxLQUFLLFNBQVMsWUFBWSxLQUFLLEtBQUssU0FBUyxRQUFRLEtBQUs7QUFDN0UsZUFBTyxlQUFlLFlBQVksVUFBVTtBQUU1QyxjQUFNLE9BQU8sS0FBSyxJQUFJLFNBQVM7QUFFL0IsY0FBTSxRQUFRLEtBQUssSUFDaEIsS0FBSyxHQUFHLGFBQWEsT0FBTyxHQUFHLEtBQUssTUFBTTtBQUFBLFVBQ3pDLFlBQVk7QUFBQSxVQUNaLFVBQVUsS0FBSyxTQUFTLFFBQVEsU0FBUztBQUFBLFVBQ3pDLFdBQVc7QUFBQSxVQUNYLE9BQU8sS0FBSyxTQUFTLFFBQVEsWUFBWTtBQUFBLFVBQ3pDLGlCQUFpQjtBQUFBLFVBQ2pCLFNBQVMsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDeEIsQ0FBQyxFQUNBLFVBQVUsS0FBSyxDQUFDO0FBRW5CLGNBQU0sV0FBVyxLQUFLLElBQ25CLEtBQUssR0FBRyxDQUFDLGFBQWEsT0FBTyxJQUFJLElBQUk7QUFBQSxVQUNwQyxZQUFZO0FBQUEsVUFDWixVQUFVO0FBQUEsVUFDVixXQUFXO0FBQUEsVUFDWCxPQUFPO0FBQUEsVUFDUCxpQkFBaUI7QUFBQSxVQUNqQixTQUFTLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRTtBQUFBLFFBQ3hCLENBQUMsRUFDQSxVQUFVLEtBQUssQ0FBQyxFQUNoQixXQUFXLEtBQUs7QUFFbkIsa0JBQVUsSUFBSSxDQUFDLFVBQVUsUUFBUSxNQUFNLE9BQU8sUUFBUSxDQUFDO0FBQ3ZELGtCQUFVLFFBQVEsYUFBYSxJQUFJLGFBQWEsRUFBRTtBQUNsRCxrQkFBVSxlQUFlLEVBQUUsZUFBZSxLQUFLLENBQUM7QUFFaEQsa0JBQVUsR0FBRyxlQUFlLE1BQU07QUFDaEMsZUFBSyxnQkFBZ0IsS0FBSztBQUFBLFFBQzVCLENBQUM7QUFDRCxrQkFBVSxHQUFHLGNBQWMsTUFBTTtBQUMvQixjQUFJLEtBQUssa0JBQWtCLEtBQUssR0FBSSxNQUFLLGdCQUFnQjtBQUFBLFFBQzNELENBQUM7QUFDRCxrQkFBVSxHQUFHLGVBQWUsTUFBTTtBQUNoQyxjQUFJLEtBQUssV0FBVyxVQUFXO0FBQy9CLGVBQUssbUJBQW1CO0FBQ3hCLGVBQUssaUJBQWlCLEtBQUs7QUFDM0Isa0JBQVEsU0FBUyxJQUFJO0FBQ3JCLGVBQUssUUFBUTtBQUFBLFFBQ2YsQ0FBQztBQUVELGFBQUssWUFBWSxJQUFJLEtBQUssSUFBSSxFQUFFLFdBQVcsUUFBUSxVQUFVLE1BQU0sT0FBTyxTQUFTLENBQUM7QUFBQSxNQUN0RjtBQUNBLFdBQUssc0JBQXNCO0FBQUEsSUFDN0I7QUFBQSxJQUVRLHdCQUE4QjtBQUNwQyxpQkFBVyxRQUFRLEtBQUssTUFBTSxPQUFPLEdBQUc7QUFDdEMsYUFBSyxrQkFBa0IsSUFBSTtBQUFBLE1BQzdCO0FBQUEsSUFDRjtBQUFBLElBRVEsa0JBQWtCLE1BQTBCO0FBQ2xELFlBQU0sTUFBTSxLQUFLLFlBQVksSUFBSSxLQUFLLEVBQUU7QUFDeEMsVUFBSSxDQUFDLElBQUs7QUFFVixVQUFJLFNBQVMsTUFBTTtBQUNuQixVQUFJLEtBQUssTUFBTTtBQUVmLFlBQU0sYUFBYSxLQUFLLG1CQUFtQixLQUFLO0FBQ2hELFlBQU0sWUFBWSxLQUFLLGtCQUFrQixLQUFLO0FBRTlDLFVBQUksS0FBSyxTQUFTLFNBQVMsQ0FBQyxLQUFLLE9BQU87QUFDdEMsWUFBSSxPQUFPLFdBQVcsS0FBSztBQUUzQixjQUFNLFFBQVEsSUFBSSxLQUFLLElBQUksS0FBSyxZQUFZLEdBQUcsSUFBSTtBQUNuRCxjQUFNLElBQUksS0FBSztBQUNmLFlBQUksU0FBUyxVQUFVLFNBQVUsSUFBSTtBQUNyQyxZQUFJLFNBQVMsV0FBVyxHQUFHLEdBQUcsQ0FBQztBQUMvQixZQUFJLFNBQVMsVUFBVSxhQUFhLE1BQU0sS0FBSyxjQUFjLFlBQVksV0FBVyxVQUFVLElBQUk7QUFDbEcsWUFBSSxTQUFTLGFBQWEsR0FBRyxHQUFHLENBQUM7QUFFakMsWUFBSSxTQUFTLFVBQVUsR0FBRyxVQUFVLElBQUk7QUFDeEMsWUFBSSxTQUFTLFVBQVU7QUFDdkIsWUFBSSxTQUFTLE9BQU8sSUFBSSxDQUFDO0FBQ3pCLFlBQUksU0FBUyxPQUFPLEdBQUcsQ0FBQztBQUN4QixZQUFJLFNBQVMsT0FBTyxHQUFHLEVBQUU7QUFDekIsWUFBSSxTQUFTLE9BQU8sR0FBRyxDQUFDO0FBQ3hCLFlBQUksU0FBUyxXQUFXO0FBQ3hCLFlBQUksU0FBUyxXQUFXLEtBQUs7QUFDN0I7QUFBQSxNQUNGO0FBRUEsVUFBSSxPQUFPLFdBQVcsSUFBSTtBQUUxQixVQUFJLGNBQWMsV0FBVztBQUMzQixjQUFNLElBQUksS0FBSyxTQUFTLFlBQVksS0FBSyxLQUFLLFNBQVMsUUFBUSxLQUFLO0FBQ3BFLFlBQUksU0FBUyxVQUFVLGFBQWEsTUFBTSxHQUFHLFVBQVUsYUFBYSxPQUFPLElBQUk7QUFDL0UsWUFBSSxTQUFTLGFBQWEsR0FBRyxHQUFHLENBQUM7QUFBQSxNQUNuQztBQUVBLFVBQUksS0FBSyxTQUFTLFNBQVMsS0FBSyxPQUFPO0FBRXJDLGNBQU0sT0FBTztBQUNiLGNBQU0sS0FBSyxDQUFDLE9BQU87QUFDbkIsY0FBTSxLQUFLO0FBR1gsWUFBSSxLQUFLLFVBQVUsU0FBVSxJQUFJO0FBQ2pDLFlBQUksS0FBSyxnQkFBZ0IsS0FBSyxHQUFHLEtBQUssR0FBRyxPQUFPLEdBQUcsSUFBSSxDQUFDO0FBR3hELGNBQU0sU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxLQUFLLFNBQVMsS0FBSyxTQUFTLENBQUM7QUFDcEUsWUFBSSxLQUFLLFVBQVUsU0FBVSxDQUFDO0FBQzlCLFlBQUksS0FBSyxTQUFTLElBQUksSUFBSSxNQUFNLENBQUM7QUFDakMsWUFBSSxLQUFLLFVBQVUsU0FBUyxPQUFPLFdBQVcsVUFBVSxDQUFDO0FBQ3pELFlBQUksS0FBSyxTQUFTLElBQUksSUFBSSxPQUFPLFFBQVEsQ0FBQztBQUcxQyxjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsS0FBSyxTQUFTLEdBQUcsQ0FBQztBQUN6RCxZQUFJLEtBQUssVUFBVSxTQUFVLENBQUM7QUFDOUIsWUFBSSxLQUFLLFNBQVMsSUFBSSxLQUFLLEdBQUcsTUFBTSxDQUFDO0FBQ3JDLFlBQUksS0FBSyxVQUFVLEtBQUssZ0JBQWdCLFVBQVcsU0FBUyxPQUFPLFdBQVcsVUFBVSxDQUFDO0FBQ3pGLFlBQUksS0FBSyxTQUFTLElBQUksS0FBSyxHQUFHLE9BQU8sUUFBUSxDQUFDO0FBRzlDLFlBQUksS0FBSyxTQUFTLElBQUk7QUFDcEIsY0FBSSxTQUFTLFFBQVEsWUFBWSxFQUFFLFdBQVcsSUFBSTtBQUFBLFFBQ3BELFdBQVcsS0FBSyxTQUFTLElBQUk7QUFDM0IsY0FBSSxTQUFTLFFBQVEsV0FBVyxFQUFFLFdBQVcsSUFBSTtBQUFBLFFBQ25ELFdBQVcsS0FBSyxnQkFBZ0I7QUFDOUIsY0FBSSxTQUFTLFFBQVEsZUFBZSxFQUFFLG1CQUFtQix5QkFBeUIsRUFBRSxXQUFXLElBQUk7QUFBQSxRQUNyRyxPQUFPO0FBQ0wsY0FBSSxTQUFTLFdBQVcsS0FBSztBQUFBLFFBQy9CO0FBQ0EsWUFBSSxLQUFLLFNBQVMsTUFBTSxLQUFLLFNBQVMsSUFBSTtBQUN4QyxjQUFJLFNBQVMsbUJBQW1CLHlCQUF5QjtBQUFBLFFBQzNEO0FBRUEsWUFBSSxNQUFNLFFBQVEsS0FBSyxRQUFRLElBQUksR0FBRyxLQUFLLElBQUksWUFBTyxLQUFLLElBQUk7QUFBQSxNQUNqRSxPQUFPO0FBQ0wsWUFBSSxTQUFTLFdBQVcsS0FBSztBQUFBLE1BQy9CO0FBQUEsSUFDRjtBQUFBLElBRVEsWUFBa0I7QUFDeEIsV0FBSyxRQUFRLE1BQU07QUFFbkIsaUJBQVcsUUFBUSxXQUFXO0FBQzVCLGNBQU0sSUFBSSxLQUFLLE1BQU0sSUFBSSxLQUFLLElBQUk7QUFDbEMsY0FBTSxJQUFJLEtBQUssTUFBTSxJQUFJLEtBQUssRUFBRTtBQUNoQyxjQUFNLGFBQWEsRUFBRSxTQUFTLEVBQUU7QUFDaEMsY0FBTSxZQUFZLEtBQUssUUFBUTtBQUFBLFVBQzdCLENBQUMsT0FDRSxHQUFHLGFBQWEsS0FBSyxRQUFRLEdBQUcsV0FBVyxLQUFLLE1BQ2hELEdBQUcsYUFBYSxLQUFLLE1BQU0sR0FBRyxXQUFXLEtBQUs7QUFBQSxRQUNuRDtBQUdBLGFBQUssUUFBUSxVQUFVLGFBQWEsSUFBSSxHQUFHLFNBQVUsYUFBYSxNQUFNLElBQUk7QUFDNUUsYUFBSyxRQUFRLFVBQVU7QUFDdkIsYUFBSyxRQUFRLE9BQU8sRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUM1QixhQUFLLFFBQVEsT0FBTyxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQzVCLGFBQUssUUFBUSxXQUFXO0FBR3hCLGNBQU0sUUFBUSxZQUFZLFdBQVcsYUFBYSxXQUFXO0FBQzdELGNBQU0sUUFBUSxZQUFZLE1BQU0sYUFBYSxPQUFPO0FBQ3BELGFBQUssZUFBZSxLQUFLLFNBQVMsRUFBRSxHQUFHLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLGFBQWEsS0FBSyxJQUFJLGFBQWEsSUFBSSxJQUFJLE9BQU8sT0FBTyxhQUFhLElBQUksR0FBRztBQUFBLE1BQ3JJO0FBQUEsSUFDRjtBQUFBLElBRVEsZUFDTixLQUNBLElBQ0EsSUFDQSxJQUNBLElBQ0EsU0FDQSxRQUNBLE9BQ0EsT0FDQSxPQUNNO0FBQ04sWUFBTSxPQUFPLEtBQUssTUFBTSxLQUFLLElBQUksS0FBSyxFQUFFO0FBQ3hDLFlBQU0sTUFBTSxLQUFLLE1BQU07QUFDdkIsWUFBTSxNQUFNLEtBQUssTUFBTTtBQUN2QixVQUFJLFVBQVUsT0FBTyxPQUFPLEtBQUs7QUFDakMsVUFBSSxJQUFJO0FBQ1IsYUFBTyxJQUFJLE1BQU07QUFDZixjQUFNLFNBQVMsS0FBSyxJQUFJLE1BQU0sSUFBSSxPQUFPO0FBQ3pDLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxLQUFLLEtBQUssR0FBRyxLQUFLLEtBQUssQ0FBQztBQUNuQyxZQUFJLE9BQU8sS0FBSyxLQUFLLFFBQVEsS0FBSyxLQUFLLE1BQU07QUFDN0MsWUFBSSxXQUFXO0FBQ2YsYUFBSyxVQUFVO0FBQUEsTUFDakI7QUFBQSxJQUNGO0FBQUEsSUFFUSxvQkFBMEI7QUFDaEMsV0FBSyxTQUFTLE1BQU07QUFDcEIsWUFBTSxXQUFXLEtBQUssaUJBQWlCLEtBQUs7QUFDNUMsVUFBSSxDQUFDLFNBQVU7QUFDZixZQUFNLE9BQU8sS0FBSyxNQUFNLElBQUksUUFBUTtBQUNwQyxVQUFJLENBQUMsS0FBTTtBQUVYLFdBQUssU0FBUyxVQUFVLFVBQVUsSUFBSTtBQUN0QyxXQUFLLFNBQVMsV0FBVyxLQUFLLEdBQUcsS0FBSyxHQUFHLG9CQUFvQjtBQUM3RCxXQUFLLFNBQVMsVUFBVSxHQUFHLFVBQVUsSUFBSTtBQUN6QyxXQUFLLFNBQVMsYUFBYSxLQUFLLEdBQUcsS0FBSyxHQUFHLG9CQUFvQjtBQUFBLElBQ2pFO0FBQUE7QUFBQSxJQUlRLGFBQWEsUUFBc0I7QUFDekMsWUFBTSxPQUFPLEtBQUssTUFBTSxJQUFJLE1BQU07QUFDbEMsVUFBSSxDQUFDLFFBQVEsS0FBSyxTQUFTLFNBQVMsS0FBSyxNQUFPO0FBQ2hELFVBQUksS0FBSyxTQUFTLE1BQU0sY0FBYztBQUNwQyxhQUFLLElBQUksVUFBVSwrQkFBK0IsTUFBTTtBQUN4RDtBQUFBLE1BQ0Y7QUFDQSxXQUFLLFVBQVUsTUFBTTtBQUNyQixXQUFLLFFBQVE7QUFDYixXQUFLLFNBQVM7QUFDZCxXQUFLLFNBQVM7QUFDZCxXQUFLLGNBQWM7QUFFbkIsY0FBUSxTQUFTLEdBQUc7QUFDcEIsV0FBSyxrQkFBa0IsS0FBSyxHQUFHLEtBQUssSUFBSSxJQUFJLDBCQUEwQixTQUFTO0FBQy9FLFdBQUssVUFBVSxLQUFLLEdBQUcsS0FBSyxHQUFHLElBQUksUUFBUTtBQUUzQyxVQUFJLEtBQUssaUJBQWlCLEVBQUcsTUFBSyxlQUFlO0FBQ2pELFdBQUssa0JBQWtCLElBQUk7QUFDM0IsV0FBSyxVQUFVO0FBQ2YsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBLElBRVEsY0FBYyxRQUFzQjtBQUMxQyxZQUFNLE9BQU8sS0FBSyxNQUFNLElBQUksTUFBTTtBQUNsQyxVQUFJLENBQUMsUUFBUSxDQUFDLEtBQUssU0FBUyxLQUFLLFNBQVMsTUFBTztBQUNqRCxVQUFJLEtBQUssU0FBUyxNQUFNLGVBQWU7QUFDckMsYUFBSyxJQUFJLFVBQVUsK0JBQStCLE1BQU07QUFDeEQ7QUFBQSxNQUNGO0FBQ0EsV0FBSyxVQUFVLE1BQU07QUFDckIsV0FBSyxTQUFTLEtBQUssSUFBSSxLQUFLLFdBQVcsS0FBSyxTQUFTLEVBQUU7QUFDdkQsY0FBUSxXQUFXLElBQUk7QUFDdkIsV0FBSyxrQkFBa0IsS0FBSyxHQUFHLEtBQUssSUFBSSxJQUFJLGNBQWMsU0FBUztBQUNuRSxVQUFJLEtBQUssaUJBQWlCLEVBQUcsTUFBSyxlQUFlO0FBQ2pELFdBQUssa0JBQWtCLElBQUk7QUFDM0IsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBLElBRVEsWUFBWSxRQUFzQjtBQUN4QyxZQUFNLE9BQU8sS0FBSyxNQUFNLElBQUksTUFBTTtBQUNsQyxVQUFJLENBQUMsUUFBUSxDQUFDLEtBQUssU0FBUyxLQUFLLFNBQVMsTUFBTztBQUNqRCxVQUFJLEtBQUssU0FBUyxNQUFNLGFBQWE7QUFDbkMsYUFBSyxJQUFJLFVBQVUsK0JBQStCLE1BQU07QUFDeEQ7QUFBQSxNQUNGO0FBQ0EsV0FBSyxVQUFVLE1BQU07QUFDckIsV0FBSyxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssU0FBUyxFQUFFO0FBQzVDLGNBQVEsV0FBVyxHQUFHO0FBQ3RCLFdBQUssa0JBQWtCLEtBQUssR0FBRyxLQUFLLElBQUksSUFBSSxrQkFBa0IsU0FBUztBQUN2RSxVQUFJLEtBQUssaUJBQWlCLEVBQUcsTUFBSyxlQUFlO0FBQ2pELFdBQUssa0JBQWtCLElBQUk7QUFDM0IsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBLElBRVEsZUFBZSxRQUFzQjtBQUMzQyxZQUFNLE9BQU8sS0FBSyxNQUFNLElBQUksTUFBTTtBQUNsQyxVQUFJLENBQUMsUUFBUSxDQUFDLEtBQUssU0FBUyxLQUFLLFNBQVMsU0FBUyxLQUFLLFNBQVMsRUFBRztBQUNwRSxVQUFJLEtBQUssU0FBUyxNQUFNLGdCQUFnQjtBQUN0QyxhQUFLLElBQUksVUFBVSwrQkFBK0IsTUFBTTtBQUN4RDtBQUFBLE1BQ0Y7QUFDQSxXQUFLLFVBQVUsTUFBTTtBQUNyQixXQUFLLFFBQVE7QUFDYixXQUFLLFlBQVk7QUFDakIsV0FBSyxTQUFTO0FBQ2QsV0FBSyxTQUFTO0FBQ2QsV0FBSyxjQUFjO0FBQ25CLGNBQVEsU0FBUyxJQUFJO0FBQ3JCLFdBQUssa0JBQWtCLEtBQUssR0FBRyxLQUFLLElBQUksSUFBSSwyQkFBc0IsU0FBUztBQUMzRSxXQUFLLGtCQUFrQixJQUFJO0FBQzNCLFdBQUssUUFBUTtBQUFBLElBQ2Y7QUFBQSxJQUVRLG1CQUFtQixjQUE0QjtBQUNyRCxZQUFNLFNBQVMsS0FBSyxNQUFNLElBQUksWUFBWTtBQUMxQyxVQUFJLENBQUMsVUFBVSxDQUFDLE9BQU8sU0FBUyxPQUFPLFNBQVMsU0FBUyxPQUFPLGVBQWdCO0FBQ2hGLFVBQUksS0FBSyxTQUFTLE1BQU0sZ0JBQWdCO0FBQ3RDLGFBQUssSUFBSSxVQUFVLCtCQUErQixNQUFNO0FBQ3hEO0FBQUEsTUFDRjtBQUNBLFdBQUssVUFBVSxNQUFNO0FBQ3JCLGFBQU8saUJBQWlCO0FBR3hCLFlBQU0sT0FBTyxDQUFDLGFBQWEsYUFBYSxVQUFVLE9BQU87QUFDekQsVUFBSSxhQUFhO0FBQ2pCLFVBQUksV0FBVztBQUNmLGlCQUFXLEtBQUssTUFBTTtBQUNwQixjQUFNLEtBQUssS0FBSyxNQUFNLElBQUksQ0FBQztBQUMzQixjQUFNLElBQUksS0FBSyxNQUFNLEdBQUcsSUFBSSxPQUFPLEdBQUcsR0FBRyxJQUFJLE9BQU8sQ0FBQztBQUNyRCxZQUFJLElBQUksVUFBVTtBQUNoQixxQkFBVztBQUNYLHVCQUFhO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFFQSxZQUFNLE9BQU8sYUFBYSxZQUFZLGNBQWMsS0FBSyxPQUFPLEtBQUssU0FBUztBQUM5RSxZQUFNLFlBQVksS0FBSyxNQUFNLElBQUksS0FBSyxDQUFDLENBQUM7QUFDeEMsWUFBTSxPQUF5QjtBQUFBLFFBQzdCLElBQUksUUFBUSxLQUFLLFlBQVk7QUFBQSxRQUM3QjtBQUFBLFFBQ0EsY0FBYztBQUFBLFFBQ2QsaUJBQWlCO0FBQUEsUUFDakIsR0FBRyxVQUFVO0FBQUEsUUFDYixHQUFHLFVBQVU7QUFBQSxRQUNiLE9BQU87QUFBQSxRQUNQO0FBQUEsUUFDQSxPQUFPO0FBQUEsTUFDVDtBQUNBLFdBQUssWUFBWSxLQUFLLElBQUk7QUFFMUIsWUFBTSxNQUFNLEtBQUssSUFBSSxNQUFNLEtBQUssR0FBRyxLQUFLLEdBQUcsYUFBYSxFQUFFLFNBQVMsRUFBRTtBQUNyRSxVQUFJLGVBQWUsSUFBSSxFQUFFO0FBQ3pCLFdBQUssWUFBWSxJQUFJLEtBQUssSUFBSSxHQUFHO0FBRWpDLGNBQVEsV0FBVyxHQUFHO0FBQ3RCLFdBQUssa0JBQWtCLFVBQVUsR0FBRyxVQUFVLElBQUksSUFBSSwyQkFBMkIsU0FBUztBQUMxRixVQUFJLEtBQUssaUJBQWlCLEVBQUcsTUFBSyxlQUFlO0FBQ2pELFdBQUssa0JBQWtCLE1BQU07QUFDN0IsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBLElBRVEsV0FBVyxXQUF5QjtBQUMxQyxZQUFNLElBQUksS0FBSyxTQUFTLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxTQUFTO0FBQ3RELFVBQUksQ0FBQyxLQUFLLEVBQUUsU0FBVTtBQUN0QixVQUFJLEtBQUssU0FBUyxNQUFNLFlBQVk7QUFDbEMsYUFBSyxJQUFJLFVBQVUsb0NBQW9DLE1BQU07QUFDN0Q7QUFBQSxNQUNGO0FBQ0EsV0FBSyxVQUFVLE1BQU07QUFDckIsUUFBRSxXQUFXO0FBQ2IsUUFBRSxVQUFVLEtBQUssSUFBSSxLQUFLLEVBQUUsVUFBVSxFQUFFO0FBQ3hDLFFBQUUsWUFBWTtBQUNkLGNBQVEsU0FBUyxJQUFJO0FBQ3JCLFdBQUssa0JBQWtCLEVBQUUsR0FBRyxFQUFFLElBQUksSUFBSSx3QkFBd0IsU0FBUztBQUN2RSxVQUFJLEtBQUssaUJBQWlCLEVBQUcsTUFBSyxlQUFlO0FBQ2pELFdBQUssUUFBUTtBQUFBLElBQ2Y7QUFBQSxJQUVRLGFBQWEsV0FBeUI7QUFDNUMsWUFBTSxJQUFJLEtBQUssU0FBUyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sU0FBUztBQUN0RCxVQUFJLENBQUMsRUFBRztBQUNSLFdBQUssVUFBVSxFQUFFLEdBQUcsRUFBRSxHQUFHLEdBQUcsUUFBUTtBQUFBLElBQ3RDO0FBQUEsSUFFUSxhQUFhLFVBQXdCO0FBQzNDLFlBQU0sTUFBTSxLQUFLLFFBQVEsVUFBVSxDQUFDQyxPQUFNQSxHQUFFLE9BQU8sUUFBUTtBQUMzRCxVQUFJLFFBQVEsR0FBSTtBQUNoQixVQUFJLEtBQUssU0FBUyxNQUFNLGNBQWM7QUFDcEMsYUFBSyxJQUFJLFVBQVUsd0NBQXdDLE1BQU07QUFDakU7QUFBQSxNQUNGO0FBQ0EsWUFBTSxJQUFJLEtBQUssUUFBUSxHQUFHO0FBQzFCLFdBQUssVUFBVSxNQUFNO0FBQ3JCLFdBQUssY0FBYztBQUNuQixXQUFLLGFBQWEsR0FBRztBQUNyQixXQUFLLG1CQUFtQjtBQUN4QixjQUFRLFNBQVMsSUFBSTtBQUNyQixXQUFLLGtCQUFrQixFQUFFLEdBQUcsRUFBRSxJQUFJLElBQUksdUJBQXVCLFNBQVM7QUFDdEUsV0FBSyxVQUFVO0FBQ2YsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBO0FBQUEsSUFJUSxjQUFjLFlBQTJCLGFBQXNCLFdBQTBCO0FBQy9GLFlBQU0sT0FBTyxDQUFDLGFBQWEsYUFBYSxVQUFVLE9BQU87QUFDekQsWUFBTSxPQUFPLEtBQUssT0FBTztBQUN6QixZQUFNLE9BQXFCLGVBQWUsT0FBTyxPQUFPLFdBQVcsT0FBTyxPQUFPLFlBQVk7QUFFN0YsVUFBSSxVQUFVLGVBQWU7QUFDN0IsVUFBSSxRQUFRLGFBQWE7QUFDekIsVUFBSSxDQUFDLGVBQWUsQ0FBQyxXQUFXO0FBQzlCLFlBQUksU0FBUyxVQUFVO0FBQ3JCLG9CQUFVO0FBQ1Ysa0JBQVEsS0FBSyxPQUFPLElBQUksTUFBTSxVQUFVO0FBQUEsUUFDMUMsV0FBVyxTQUFTLFNBQVM7QUFDM0Isb0JBQVUsS0FBSyxPQUFPLElBQUksTUFBTSxVQUFVO0FBQzFDLGtCQUFRO0FBQUEsUUFDVixPQUFPO0FBQ0wsb0JBQVUsS0FBSyxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksS0FBSyxNQUFNLENBQUM7QUFDdEQsZ0JBQU0sU0FBUyxLQUFLLE9BQU8sQ0FBQyxNQUFNLE1BQU0sT0FBTztBQUMvQyxrQkFBUSxPQUFPLEtBQUssTUFBTSxLQUFLLE9BQU8sSUFBSSxPQUFPLE1BQU0sQ0FBQztBQUFBLFFBQzFEO0FBQUEsTUFDRjtBQUVBLFlBQU0sT0FBTyxhQUFhLFNBQVMsT0FBTyxLQUFLLE9BQU8sS0FBSyxTQUFTO0FBQ3BFLFVBQUksV0FBVztBQUNmLGVBQVMsSUFBSSxHQUFHLElBQUksS0FBSyxTQUFTLEdBQUcsS0FBSztBQUN4QyxjQUFNLElBQUksS0FBSyxNQUFNLElBQUksS0FBSyxDQUFDLENBQUM7QUFDaEMsY0FBTSxJQUFJLEtBQUssTUFBTSxJQUFJLEtBQUssSUFBSSxDQUFDLENBQUM7QUFDcEMsb0JBQVksS0FBSyxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsQ0FBQztBQUFBLE1BQzdDO0FBRUEsWUFBTSxZQUFZLFNBQVMsWUFBWSxLQUFLLFNBQVMsV0FBVyxNQUFNO0FBQ3RFLFlBQU0sZUFBZSxXQUFXO0FBQ2hDLFlBQU0sWUFBWSxLQUFLLE1BQU0sZ0JBQWdCLFNBQVMsWUFBWSxPQUFPLFFBQVEsRUFBRTtBQUVuRixZQUFNLFlBQVksS0FBSyxNQUFNLElBQUksS0FBSyxDQUFDLENBQUM7QUFDeEMsWUFBTSxVQUF5QjtBQUFBLFFBQzdCLElBQUksS0FBSyxLQUFLLGVBQWU7QUFBQSxRQUM3QjtBQUFBLFFBQ0EsT0FDRSxTQUFTLFdBQVcsb0JBQW9CLFNBQVMsVUFBVSxnQkFBZ0I7QUFBQSxRQUM3RTtBQUFBLFFBQ0EsY0FBYztBQUFBLFFBQ2QsaUJBQWlCO0FBQUEsUUFDakIsR0FBRyxVQUFVO0FBQUEsUUFDYixHQUFHLFVBQVU7QUFBQSxRQUNiLE9BQU87QUFBQSxRQUNQLFNBQVM7QUFBQSxRQUNUO0FBQUEsUUFDQSxVQUFVO0FBQUEsUUFDVixTQUFTO0FBQUEsUUFDVCxVQUFVO0FBQUEsUUFDVixjQUFjLFNBQVMsWUFBWSxLQUFLLFNBQVMsV0FBVyxLQUFLO0FBQUEsUUFDakUsa0JBQWtCLFNBQVMsWUFBWSxLQUFLLFNBQVMsV0FBVyxLQUFLO0FBQUEsUUFDckUsZ0JBQWdCLFNBQVMsWUFBWSxLQUFLLFNBQVMsV0FBVyxLQUFLO0FBQUEsUUFDbkUsV0FBVztBQUFBLFFBQ1gsZUFBZTtBQUFBLE1BQ2pCO0FBRUEsV0FBSyxTQUFTLEtBQUssT0FBTztBQUMxQixXQUFLLG9CQUFvQixPQUFPO0FBRWhDLFVBQUksS0FBSyxXQUFXLGFBQWEsU0FBUyxXQUFXO0FBQ25ELGdCQUFRLFVBQVUsSUFBSTtBQUFBLE1BQ3hCO0FBQUEsSUFDRjtBQUFBLElBRVEsb0JBQW9CLEdBQXdCO0FBQ2xELFlBQU0sWUFBWSxLQUFLLElBQUksVUFBVSxFQUFFLEdBQUcsRUFBRSxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBQzFELFlBQU0sT0FBTyxLQUFLLElBQUksU0FBUztBQUMvQixZQUFNLE1BQU0sRUFBRSxTQUFTLFlBQVksa0JBQWtCO0FBQ3JELFlBQU0sU0FBUyxLQUFLLElBQUksTUFBTSxHQUFHLEdBQUcsR0FBRztBQUN2QyxhQUFPLGVBQWUsRUFBRSxTQUFTLFlBQVksS0FBSyxJQUFJLEVBQUUsU0FBUyxZQUFZLEtBQUssRUFBRTtBQUVwRixZQUFNLFFBQVEsS0FBSyxJQUNoQixLQUFLLEdBQUcsS0FBSyxJQUFJO0FBQUEsUUFDaEIsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsT0FBTztBQUFBLFFBQ1AsaUJBQWlCO0FBQUEsUUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxNQUN4QixDQUFDLEVBQ0EsVUFBVSxLQUFLLENBQUM7QUFFbkIsZ0JBQVUsSUFBSSxDQUFDLE1BQU0sUUFBUSxLQUFLLENBQUM7QUFDbkMsZ0JBQVUsUUFBUSxJQUFJLEVBQUU7QUFDeEIsZ0JBQVUsZUFBZSxFQUFFLGVBQWUsS0FBSyxDQUFDO0FBQ2hELGdCQUFVLEdBQUcsZUFBZSxNQUFNO0FBQ2hDLFlBQUksS0FBSyxXQUFXLFVBQVc7QUFDL0IsWUFBSSxDQUFDLEVBQUUsVUFBVTtBQUNmLGVBQUssV0FBVyxFQUFFLEVBQUU7QUFBQSxRQUN0QixPQUFPO0FBQ0wsZUFBSyxrQkFBa0IsRUFBRSxHQUFHLEVBQUUsSUFBSSxJQUFJLHNCQUFzQixTQUFTO0FBQUEsUUFDdkU7QUFBQSxNQUNGLENBQUM7QUFFRCxXQUFLLGVBQWUsSUFBSSxFQUFFLElBQUksRUFBRSxXQUFXLFFBQVEsTUFBTSxNQUFNLENBQUM7QUFBQSxJQUNsRTtBQUFBLElBRVEsY0FBb0I7QUFDMUIsVUFBSSxLQUFLLFFBQVEsVUFBVSxFQUFHO0FBRTlCLFlBQU0sYUFBYSxVQUFVLE9BQU8sQ0FBQyxNQUFNO0FBQ3pDLGNBQU1DLEtBQUksS0FBSyxNQUFNLElBQUksRUFBRSxJQUFJO0FBQy9CLGNBQU1ELEtBQUksS0FBSyxNQUFNLElBQUksRUFBRSxFQUFFO0FBQzdCLGNBQU0sYUFBYSxLQUFLLFFBQVEsS0FBSyxDQUFDLE9BQU8sR0FBRyxhQUFhLEVBQUUsUUFBUSxHQUFHLFdBQVcsRUFBRSxFQUFFO0FBQ3pGLFlBQUksV0FBWSxRQUFPO0FBQ3ZCLGVBQU8sQ0FBQ0MsR0FBRSxTQUFTLENBQUNELEdBQUUsU0FBU0MsR0FBRSxTQUFTLE1BQU1ELEdBQUUsU0FBUztBQUFBLE1BQzdELENBQUM7QUFDRCxZQUFNLE9BQU8sV0FBVyxTQUFTLElBQUksYUFBYTtBQUNsRCxZQUFNLFNBQVMsS0FBSyxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksS0FBSyxNQUFNLENBQUM7QUFDM0QsWUFBTSxJQUFJLEtBQUssTUFBTSxJQUFJLE9BQU8sSUFBSTtBQUNwQyxZQUFNLElBQUksS0FBSyxNQUFNLElBQUksT0FBTyxFQUFFO0FBQ2xDLFlBQU0sSUFBSTtBQUNWLFlBQU0sU0FBdUI7QUFBQSxRQUMzQixJQUFJLEtBQUssS0FBSyxjQUFjO0FBQUEsUUFDNUIsVUFBVSxPQUFPO0FBQUEsUUFDakIsUUFBUSxPQUFPO0FBQUEsUUFDZjtBQUFBLFFBQ0EsS0FBSztBQUFBLFFBQ0wsR0FBRyxjQUFBRCxRQUFPLEtBQUssT0FBTyxFQUFFLEdBQUcsRUFBRSxHQUFHLENBQUM7QUFBQSxRQUNqQyxHQUFHLGNBQUFBLFFBQU8sS0FBSyxPQUFPLEVBQUUsR0FBRyxFQUFFLEdBQUcsQ0FBQztBQUFBLFFBQ2pDLE9BQU8sS0FBSyxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsQ0FBQztBQUFBLFFBQ3RDLEtBQUs7QUFBQSxNQUNQO0FBQ0EsV0FBSyxRQUFRLEtBQUssTUFBTTtBQUV4QixZQUFNLFlBQVksS0FBSyxJQUFJLFVBQVUsT0FBTyxHQUFHLE9BQU8sQ0FBQyxFQUFFLFNBQVMsRUFBRTtBQUNwRSxZQUFNLE9BQU8sS0FBSyxJQUFJLFNBQVM7QUFDL0IsV0FBSyxVQUFVLEtBQUssVUFBVSxJQUFJO0FBQ2xDLFdBQUssYUFBYSxHQUFHLEdBQUcsRUFBRTtBQUMxQixZQUFNLE1BQU0sS0FBSyxJQUFJLE1BQU0sR0FBRyxHQUFHLGVBQWU7QUFDaEQsVUFBSSxlQUFlLElBQUksRUFBRTtBQUN6QixZQUFNLE1BQU0sS0FBSyxJQUNkLEtBQUssR0FBRyxLQUFLLFdBQVc7QUFBQSxRQUN2QixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWCxPQUFPO0FBQUEsUUFDUCxpQkFBaUI7QUFBQSxRQUNqQixTQUFTLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRTtBQUFBLE1BQ3hCLENBQUMsRUFDQSxVQUFVLEtBQUssQ0FBQztBQUVuQixnQkFBVSxJQUFJLENBQUMsTUFBTSxLQUFLLEdBQUcsQ0FBQztBQUM5QixnQkFBVSxRQUFRLElBQUksRUFBRTtBQUN4QixnQkFBVSxlQUFlLEVBQUUsZUFBZSxLQUFLLENBQUM7QUFDaEQsZ0JBQVUsR0FBRyxlQUFlLE1BQU07QUFDaEMsWUFBSSxLQUFLLFdBQVcsVUFBVztBQUMvQixhQUFLLGlCQUFpQjtBQUN0QixhQUFLLG1CQUFtQixPQUFPO0FBQy9CLGdCQUFRLFNBQVMsSUFBSTtBQUNyQixhQUFLLFFBQVE7QUFBQSxNQUNmLENBQUM7QUFFRCxXQUFLLGNBQWMsSUFBSSxPQUFPLElBQUksU0FBUztBQUMzQyxjQUFRLFVBQVUsSUFBSTtBQUN0QixXQUFLLElBQUksVUFBVSx1REFBdUQsTUFBTTtBQUNoRixXQUFLLFVBQVU7QUFBQSxJQUNqQjtBQUFBLElBRVEsYUFBYSxPQUFxQjtBQUN4QyxZQUFNLElBQUksS0FBSyxRQUFRLEtBQUs7QUFDNUIsV0FBSyxjQUFjLElBQUksRUFBRSxFQUFFLEdBQUcsUUFBUTtBQUN0QyxXQUFLLGNBQWMsT0FBTyxFQUFFLEVBQUU7QUFDOUIsV0FBSyxRQUFRLE9BQU8sT0FBTyxDQUFDO0FBQUEsSUFDOUI7QUFBQSxJQUVRLGtCQUF3QjtBQUM5QixZQUFNLFVBQXNCLENBQUMsUUFBUSxVQUFVLE1BQU07QUFDckQsWUFBTSxTQUFTLFFBQVEsS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLFFBQVEsTUFBTSxDQUFDO0FBQ2pFLFlBQU0sU0FBUyxlQUFlLE1BQU07QUFDcEMsV0FBSyxXQUFXO0FBQUEsUUFDZCxRQUFRO0FBQUEsUUFDUjtBQUFBLFFBQ0EsR0FBRyxPQUFPO0FBQUEsUUFDVixHQUFHLE9BQU87QUFBQSxRQUNWLFFBQVE7QUFBQSxRQUNSLFVBQVU7QUFBQSxRQUNWLFVBQVU7QUFBQSxNQUNaO0FBQ0EsY0FBUSxZQUFZLEdBQUc7QUFDdkIsV0FBSyxJQUFJLFVBQVUsNEJBQTRCLE9BQU8sSUFBSSw0QkFBNEIsTUFBTTtBQUFBLElBQzlGO0FBQUE7QUFBQSxJQUlPLE9BQU8sT0FBZSxTQUF1QjtBQUNsRCxZQUFNLFFBQVEsS0FBSyxJQUFJLFVBQVUsS0FBTSxJQUFJO0FBQzNDLFdBQUssYUFBYTtBQUVsQixVQUFJLEtBQUssV0FBVyxTQUFTO0FBRTNCLGFBQUssaUJBQWlCLEtBQUs7QUFDM0I7QUFBQSxNQUNGO0FBRUEsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFFBQVE7QUFDNUMsYUFBSyxrQkFBa0I7QUFDdkIsYUFBSyxzQkFBc0I7QUFDM0I7QUFBQSxNQUNGO0FBRUEsV0FBSyxlQUFlLFFBQVEsS0FBSyxlQUFlO0FBQUEsSUFDbEQ7QUFBQSxJQUVRLGlCQUFpQixJQUFrQjtBQUN6QyxXQUFLLGFBQWEsSUFBSSxJQUFJO0FBQzFCLFdBQUssV0FBVyxFQUFFO0FBQ2xCLFdBQUssa0JBQWtCO0FBQ3ZCLFVBQUksS0FBSyxTQUFTLFNBQVMsR0FBRztBQUM1QixhQUFLLGNBQWMsVUFBVSxhQUFhLE9BQU87QUFBQSxNQUNuRDtBQUFBLElBQ0Y7QUFBQSxJQUVPLGVBQWUsSUFBa0I7QUFFdEMsV0FBSyxlQUFlO0FBQ3BCLFVBQUksS0FBSyxlQUFlLGlCQUFpQjtBQUN2QyxhQUFLLGVBQWU7QUFDcEIsYUFBSyxlQUFlLEtBQUssY0FBYyxLQUFLLFFBQVE7QUFDcEQsWUFBSSxLQUFLLGdCQUFnQixHQUFHO0FBQzFCLGVBQUssUUFBUTtBQUFBLFFBQ2Y7QUFDQSxjQUFNLFNBQVMsUUFBUSxLQUFLLFdBQVc7QUFDdkMsYUFBSyxLQUFLLFVBQVUsR0FBRyxNQUFNLFlBQVksS0FBSyxJQUFJLDhCQUE4QixNQUFNO0FBQ3RGLFlBQUksV0FBVyxVQUFVO0FBQ3ZCLGVBQUssZ0JBQWdCO0FBQUEsUUFDdkI7QUFBQSxNQUNGO0FBR0EsWUFBTSxnQkFBZ0IsUUFBUSxLQUFLLFdBQVc7QUFDOUMsVUFBSSxLQUFLLFNBQVMsUUFBUTtBQUN4QixhQUFLLFNBQVMsWUFBWTtBQUMxQixZQUFJLEtBQUssU0FBUyxZQUFZLEdBQUc7QUFDL0IsZUFBSyxTQUFTLFNBQVM7QUFDdkIsZUFBSyxtQkFBbUIsa0JBQWtCLFdBQVcsS0FBSztBQUFBLFFBQzVEO0FBQUEsTUFDRixXQUFXLGtCQUFrQixZQUFZLGtCQUFrQixVQUFVO0FBQ25FLGFBQUssb0JBQW9CO0FBQ3pCLFlBQUksS0FBSyxvQkFBb0IsR0FBRztBQUM5QixlQUFLLGdCQUFnQjtBQUFBLFFBQ3ZCO0FBQUEsTUFDRjtBQUdBLGlCQUFXLFFBQVEsS0FBSyxNQUFNLE9BQU8sR0FBRztBQUN0QyxZQUFJLEtBQUssU0FBUyxTQUFTLENBQUMsS0FBSyxPQUFPO0FBQ3RDLGVBQUssZ0JBQWdCO0FBQ3JCO0FBQUEsUUFDRjtBQUNBLGNBQU0sVUFDSixLQUFLLFNBQVMsVUFDZCxLQUFLLE1BQU0sS0FBSyxJQUFJLEtBQUssU0FBUyxHQUFHLEtBQUssSUFBSSxLQUFLLFNBQVMsQ0FBQyxLQUFLLEtBQUssU0FBUztBQUNsRixhQUFLLGdCQUFnQjtBQUVyQixjQUFNLGFBQWEsS0FBSyxRQUFRLElBQUksT0FBTztBQUMzQyxZQUFJLFNBQVM7QUFDWCxlQUFLLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxTQUFTLE1BQU0sYUFBYSxFQUFFO0FBQUEsUUFDL0QsV0FBVyxrQkFBa0IsVUFBVTtBQUNyQyxlQUFLLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxTQUFTLE1BQU0sYUFBYSxFQUFFO0FBQUEsUUFDL0QsT0FBTztBQUNMLGVBQUssU0FBUyxLQUFLLElBQUksS0FBSyxLQUFLLFNBQVMsTUFBTSxFQUFFO0FBQUEsUUFDcEQ7QUFBQSxNQUNGO0FBR0EsV0FBSyxzQkFBc0I7QUFDM0IsWUFBTSxnQkFBZ0IsS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLE1BQU0sS0FBSyxJQUFJLENBQUM7QUFDM0QsVUFBSSxLQUFLLHNCQUFzQixLQUFLLEtBQUssU0FBUyxTQUFTLGVBQWU7QUFDeEUsYUFBSyxjQUFjO0FBQ25CLGFBQUsscUJBQXFCLEtBQUssSUFBSSxLQUFLLE1BQU0sS0FBSyxPQUFPLEdBQUc7QUFBQSxNQUMvRDtBQUdBLFdBQUssb0JBQW9CO0FBQ3pCLFVBQUksS0FBSyxvQkFBb0IsR0FBRztBQUM5QixhQUFLLFlBQVk7QUFDakIsYUFBSyxtQkFBbUIsS0FBSyxJQUFJLElBQUksS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUFBLE1BQ3pEO0FBR0EsV0FBSyxhQUFhLElBQUksS0FBSztBQUMzQixXQUFLLGdCQUFnQixFQUFFO0FBQ3ZCLFdBQUssWUFBWSxFQUFFO0FBQ25CLFdBQUssV0FBVyxFQUFFO0FBQ2xCLFdBQUssWUFBWSxFQUFFO0FBQ25CLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssc0JBQXNCO0FBRzNCLFVBQUksS0FBSyxXQUFXLEdBQUc7QUFDckIsYUFBSyxVQUFVO0FBQ2YsYUFBSyxTQUFTO0FBQ2QsYUFBSyxRQUFRO0FBQ2IsYUFBSyxtQkFBbUI7QUFDeEI7QUFBQSxNQUNGO0FBRUEsVUFBSSxDQUFDLEtBQUssZUFBZSxLQUFLLGNBQWMsaUJBQWlCO0FBQzNELGFBQUssU0FBUztBQUNkLGdCQUFRLFdBQVcsSUFBSTtBQUN2QixhQUFLLFFBQVE7QUFDYixhQUFLLG1CQUFtQjtBQUN4QjtBQUFBLE1BQ0Y7QUFFQSxXQUFLLGdCQUFnQjtBQUNyQixVQUFJLEtBQUssZ0JBQWdCLE1BQU07QUFDN0IsYUFBSyxlQUFlO0FBQ3BCLGFBQUssUUFBUTtBQUNiLGFBQUssbUJBQW1CO0FBQUEsTUFDMUI7QUFBQSxJQUNGO0FBQUEsSUFFUSxhQUFhLElBQVksU0FBd0I7QUFDdkQsV0FBSyxhQUFhO0FBQ2xCLFlBQU0sV0FBVyxLQUFLLGFBQWE7QUFDbkMsVUFBSSxTQUFVLE1BQUssWUFBWTtBQUUvQixlQUFTLElBQUksS0FBSyxTQUFTLFNBQVMsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUNsRCxjQUFNLElBQUksS0FBSyxTQUFTLENBQUM7QUFDekIsWUFBSSxDQUFDLFNBQVM7QUFDWixZQUFFLFlBQVk7QUFDZCxjQUFJLEVBQUUsWUFBWSxHQUFHO0FBQ25CLGlCQUFLLFVBQVUsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLEVBQUUsY0FBYztBQUMxRCxpQkFBSyxlQUFlO0FBQ3BCLGlCQUFLLGtCQUFrQixFQUFFLEdBQUcsRUFBRSxJQUFJLElBQUksc0JBQXNCLEVBQUUsY0FBYyxLQUFLLFNBQVM7QUFDMUYsb0JBQVEsVUFBVSxJQUFJO0FBQ3RCLGlCQUFLLGVBQWUsQ0FBQztBQUNyQjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBRUEsY0FBTSxXQUFXLEtBQUssTUFBTSxJQUFJLEVBQUUsS0FBSyxFQUFFLFlBQVksQ0FBQztBQUN0RCxjQUFNLFNBQVMsS0FBSyxNQUFNLElBQUksRUFBRSxLQUFLLEVBQUUsZUFBZSxDQUFDLENBQUM7QUFDeEQsY0FBTSxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxPQUFPLElBQUksU0FBUyxHQUFHLE9BQU8sSUFBSSxTQUFTLENBQUMsQ0FBQztBQUduRixZQUFJLFFBQVEsRUFBRTtBQUNkLFlBQUksRUFBRSxTQUFVLFVBQVM7QUFDekIsWUFBSSxFQUFFLFdBQVcsR0FBRztBQUNsQixZQUFFLFlBQVk7QUFDZCxtQkFBUztBQUFBLFFBQ1gsT0FBTztBQUNMLFlBQUUsWUFBWTtBQUFBLFFBQ2hCO0FBQ0EsWUFBSSxFQUFFLGdCQUFnQixHQUFHO0FBQ3ZCLFlBQUUsaUJBQWlCO0FBQ25CLG1CQUFTO0FBQUEsUUFDWDtBQUNBLFlBQ0UsS0FBSyxTQUFTLFVBQ2QsS0FBSyxNQUFNLEVBQUUsSUFBSSxLQUFLLFNBQVMsR0FBRyxFQUFFLElBQUksS0FBSyxTQUFTLENBQUMsS0FBSyxLQUFLLFNBQVMsUUFDMUU7QUFDQSxtQkFBUztBQUFBLFFBQ1g7QUFFQSxjQUFNLFlBQVksUUFBUTtBQUMxQixVQUFFLG1CQUFtQixZQUFZO0FBQ2pDLFVBQUUsVUFBVSxLQUFLLElBQUksR0FBRyxFQUFFLFVBQVUsWUFBWSxJQUFJO0FBRXBELFlBQUksRUFBRSxtQkFBbUIsR0FBRztBQUMxQixZQUFFLGtCQUFrQjtBQUNwQixZQUFFLGdCQUFnQjtBQUNsQixnQkFBTSxjQUFjLEtBQUssTUFBTSxJQUFJLEVBQUUsS0FBSyxFQUFFLFlBQVksQ0FBQztBQUd6RCxjQUFJLEVBQUUsZ0JBQWdCLEVBQUUsS0FBSyxTQUFTLEdBQUc7QUFDdkMsZ0JBQUksQ0FBQyxTQUFTO0FBQ1osbUJBQUssVUFBVSxFQUFFO0FBQ2pCLG1CQUFLLGNBQWMsRUFBRTtBQUNyQixtQkFBSyxVQUFVLEtBQUssSUFBSSxLQUFLLEtBQUssVUFBVSxDQUFDO0FBQzdDLG1CQUFLLGtCQUFrQjtBQUN2QixzQkFBUSxXQUFXLElBQUk7QUFDdkIsbUJBQUs7QUFBQSxnQkFDSCxZQUFZO0FBQUEsZ0JBQ1osWUFBWSxJQUFJO0FBQUEsZ0JBQ2hCLElBQUksRUFBRSxZQUFZLFNBQVMsRUFBRSxnQkFBZ0I7QUFBQSxnQkFDN0M7QUFBQSxjQUNGO0FBQUEsWUFDRjtBQUNBLGlCQUFLLGVBQWUsQ0FBQztBQUNyQjtBQUFBLFVBQ0Y7QUFHQSxjQUFJLFlBQVksU0FBUyxPQUFPO0FBQzlCLGNBQUUsVUFBVTtBQUNaLGNBQUUsWUFBWTtBQUFBLFVBQ2hCLFdBQVcsWUFBWSxTQUFTLFlBQVksVUFBVSxNQUFNLFlBQVksVUFBVSxJQUFJO0FBQ3BGLHdCQUFZLFNBQVMsS0FBSyxJQUFJLEdBQUcsWUFBWSxTQUFTLEVBQUU7QUFDeEQsY0FBRSxVQUFVO0FBQ1osY0FBRSxZQUFZO0FBQ2QsZ0JBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVEsUUFBUSxJQUFJO0FBQ3BCLG1CQUFLLGtCQUFrQixZQUFZLEdBQUcsWUFBWSxJQUFJLElBQUksZ0JBQWdCLFNBQVM7QUFDbkYsbUJBQUssVUFBVSxZQUFZLEdBQUcsWUFBWSxHQUFHLEdBQUcsUUFBUTtBQUFBLFlBQzFEO0FBQUEsVUFDRixXQUFXLENBQUMsV0FBVyxZQUFZLFNBQVMsT0FBTztBQUNqRCxrQkFBTSxTQUFTLENBQUMsWUFBWSxRQUN4QixvQkFDQSxZQUFZLFNBQVMsS0FDbkIsbUJBQ0E7QUFDTixpQkFBSyxrQkFBa0IsWUFBWSxHQUFHLFlBQVksSUFBSSxJQUFJLFFBQVEsU0FBUztBQUFBLFVBQzdFO0FBQUEsUUFDRjtBQUdBLGNBQU0sT0FBTyxLQUFLLE1BQU0sSUFBSSxFQUFFLEtBQUssRUFBRSxZQUFZLENBQUM7QUFDbEQsY0FBTSxPQUFPLEtBQUssTUFBTSxJQUFJLEVBQUUsS0FBSyxFQUFFLGVBQWUsQ0FBQyxDQUFDO0FBQ3RELFVBQUUsSUFBSSxjQUFBQSxRQUFPLEtBQUssT0FBTyxLQUFLLEdBQUcsS0FBSyxHQUFHLEVBQUUsZUFBZTtBQUMxRCxVQUFFLElBQUksY0FBQUEsUUFBTyxLQUFLLE9BQU8sS0FBSyxHQUFHLEtBQUssR0FBRyxFQUFFLGVBQWU7QUFDMUQsVUFBRSxRQUFRLEtBQUssTUFBTSxLQUFLLElBQUksS0FBSyxHQUFHLEtBQUssSUFBSSxLQUFLLENBQUM7QUFHckQsY0FBTSxNQUFNLEtBQUssZUFBZSxJQUFJLEVBQUUsRUFBRTtBQUN4QyxZQUFJLEtBQUs7QUFDUCxjQUFJLFVBQVUsWUFBWSxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQ2xDLGNBQUksT0FBTyxZQUFZLEVBQUUsS0FBSztBQUM5QixjQUFJLEtBQUssTUFBTTtBQUNmLGdCQUFNLFlBQVksRUFBRSxXQUNoQixXQUNBLEVBQUUsU0FBUyxXQUNULFdBQ0EsRUFBRSxTQUFTLFVBQ1QsVUFDQTtBQUNSLGNBQUksS0FBSyxVQUFVLEVBQUUsV0FBVyxJQUFJLEdBQUcsV0FBVyxHQUFHO0FBQ3JELGNBQUksS0FBSyxhQUFhLEdBQUcsR0FBRyxFQUFFLFNBQVMsWUFBWSxLQUFLLEVBQUU7QUFFMUQsY0FBSSxFQUFFLFVBQVU7QUFDZCxnQkFBSSxNQUFNLFFBQVEsT0FBTyxFQUFFLFNBQVMsU0FBUztBQUFBLFVBQy9DLFdBQVcsRUFBRSxXQUFXO0FBQ3RCLGdCQUFJLE1BQU0sUUFBUSxPQUFPLEVBQUUsU0FBUyxTQUFTO0FBQUEsVUFDL0MsT0FBTztBQUNMLGdCQUFJLE1BQU0sUUFBUSxHQUFHLEtBQUssS0FBSyxFQUFFLFFBQVEsQ0FBQyxHQUFHLEVBQUUsU0FBUyxTQUFTO0FBQUEsVUFDbkU7QUFBQSxRQUNGO0FBRUEsWUFBSSxZQUFZLENBQUMsRUFBRSxXQUFXO0FBQzVCLGVBQUssVUFBVSxLQUFLO0FBQUEsWUFDbEIsR0FBRyxFQUFFLElBQUksS0FBSyxJQUFJLEVBQUUsS0FBSyxJQUFJO0FBQUEsWUFDN0IsR0FBRyxFQUFFLElBQUksS0FBSyxJQUFJLEVBQUUsS0FBSyxJQUFJO0FBQUEsWUFDN0IsR0FBRyxNQUFNLEtBQUssT0FBTyxJQUFJO0FBQUEsWUFDekIsT0FBTztBQUFBLFlBQ1AsT0FBTztBQUFBLFVBQ1QsQ0FBQztBQUFBLFFBQ0g7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsZUFBZSxPQUFxQjtBQUMxQyxZQUFNLElBQUksS0FBSyxTQUFTLEtBQUs7QUFDN0IsV0FBSyxlQUFlLElBQUksRUFBRSxFQUFFLEdBQUcsVUFBVSxRQUFRO0FBQ2pELFdBQUssZUFBZSxPQUFPLEVBQUUsRUFBRTtBQUMvQixXQUFLLFNBQVMsT0FBTyxPQUFPLENBQUM7QUFBQSxJQUMvQjtBQUFBLElBRVEsZ0JBQWdCLElBQWtCO0FBQ3hDLGVBQVMsSUFBSSxLQUFLLFlBQVksU0FBUyxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQ3JELGNBQU0sT0FBTyxLQUFLLFlBQVksQ0FBQztBQUMvQixjQUFNLElBQUksS0FBSyxNQUFNLElBQUksS0FBSyxLQUFLLEtBQUssWUFBWSxDQUFDO0FBQ3JELGNBQU0sSUFBSSxLQUFLLE1BQU0sSUFBSSxLQUFLLEtBQUssS0FBSyxlQUFlLENBQUMsQ0FBQztBQUN6RCxjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLEVBQUUsSUFBSSxFQUFFLEdBQUcsRUFBRSxJQUFJLEVBQUUsQ0FBQyxDQUFDO0FBRTNELGFBQUssbUJBQW9CLEtBQUssUUFBUSxLQUFNO0FBQzVDLFlBQUksS0FBSyxtQkFBbUIsR0FBRztBQUM3QixlQUFLLGtCQUFrQjtBQUN2QixlQUFLLGdCQUFnQjtBQUNyQixnQkFBTSxVQUFVLEtBQUssTUFBTSxJQUFJLEtBQUssS0FBSyxLQUFLLFlBQVksQ0FBQztBQUMzRCxjQUFJLFFBQVEsU0FBUyxTQUFTLFFBQVEsT0FBTztBQUMzQyxvQkFBUSxTQUFTLFFBQVE7QUFDekIsb0JBQVEsU0FBUztBQUNqQixvQkFBUSxpQkFBaUI7QUFDekIsaUJBQUssa0JBQWtCLE9BQU87QUFBQSxVQUNoQztBQUVBLGNBQUksS0FBSyxnQkFBZ0IsS0FBSyxLQUFLLFNBQVMsR0FBRztBQUM3QyxvQkFBUSxXQUFXLEdBQUc7QUFDdEIsaUJBQUssa0JBQWtCLFFBQVEsR0FBRyxRQUFRLElBQUksSUFBSSxvQkFBb0IsU0FBUztBQUMvRSxpQkFBSyxZQUFZLElBQUksS0FBSyxFQUFFLEdBQUcsUUFBUTtBQUN2QyxpQkFBSyxZQUFZLE9BQU8sS0FBSyxFQUFFO0FBQy9CLGlCQUFLLFlBQVksT0FBTyxHQUFHLENBQUM7QUFDNUI7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUVBLGNBQU0sT0FBTyxLQUFLLE1BQU0sSUFBSSxLQUFLLEtBQUssS0FBSyxZQUFZLENBQUM7QUFDeEQsY0FBTSxPQUFPLEtBQUssTUFBTSxJQUFJLEtBQUssS0FBSyxLQUFLLGVBQWUsQ0FBQyxDQUFDO0FBQzVELGFBQUssSUFBSSxjQUFBQSxRQUFPLEtBQUssT0FBTyxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUssZUFBZTtBQUNoRSxhQUFLLElBQUksY0FBQUEsUUFBTyxLQUFLLE9BQU8sS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLGVBQWU7QUFDaEUsYUFBSyxRQUFRLEtBQUssTUFBTSxLQUFLLElBQUksS0FBSyxHQUFHLEtBQUssSUFBSSxLQUFLLENBQUM7QUFFeEQsY0FBTSxNQUFNLEtBQUssWUFBWSxJQUFJLEtBQUssRUFBRTtBQUN4QyxZQUFJLEtBQUs7QUFDUCxjQUFJLFlBQVksS0FBSyxHQUFHLEtBQUssQ0FBQyxFQUFFLFlBQVksS0FBSyxLQUFLO0FBQUEsUUFDeEQ7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsWUFBWSxJQUFrQjtBQUNwQyxlQUFTLElBQUksS0FBSyxRQUFRLFNBQVMsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUNqRCxjQUFNLElBQUksS0FBSyxRQUFRLENBQUM7QUFDeEIsVUFBRSxPQUFPO0FBQ1QsWUFBSSxFQUFFLE9BQU8sR0FBRztBQUNkLGVBQUssYUFBYSxDQUFDO0FBQ25CLGVBQUssVUFBVTtBQUNmO0FBQUEsUUFDRjtBQUVBLGNBQU0sSUFBSSxLQUFLLE1BQU0sSUFBSSxFQUFFLFFBQVE7QUFDbkMsY0FBTSxLQUFLLEtBQUssTUFBTSxJQUFJLEVBQUUsTUFBTTtBQUNsQyxVQUFFLEtBQUssRUFBRSxNQUFNLEtBQUs7QUFDcEIsWUFBSSxFQUFFLElBQUksTUFBTTtBQUNkLFlBQUUsSUFBSTtBQUNOLFlBQUUsTUFBTTtBQUFBLFFBQ1YsV0FBVyxFQUFFLElBQUksTUFBTTtBQUNyQixZQUFFLElBQUk7QUFDTixZQUFFLE1BQU07QUFBQSxRQUNWO0FBQ0EsVUFBRSxJQUFJLGNBQUFBLFFBQU8sS0FBSyxPQUFPLEVBQUUsR0FBRyxHQUFHLEdBQUcsRUFBRSxDQUFDO0FBQ3ZDLFVBQUUsSUFBSSxjQUFBQSxRQUFPLEtBQUssT0FBTyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUUsQ0FBQztBQUN2QyxVQUFFLFFBQVEsS0FBSyxPQUFPLEdBQUcsSUFBSSxFQUFFLEtBQUssRUFBRSxNQUFNLEdBQUcsSUFBSSxFQUFFLEtBQUssRUFBRSxHQUFHO0FBRS9ELGNBQU0sT0FBTyxLQUFLLGNBQWMsSUFBSSxFQUFFLEVBQUU7QUFDeEMsWUFBSSxNQUFNO0FBQ1IsZUFBSyxZQUFZLEVBQUUsR0FBRyxFQUFFLENBQUM7QUFDekIsZ0JBQU0sTUFBTSxLQUFLLEtBQUssQ0FBQztBQUN2QixlQUFLLFlBQVksRUFBRSxLQUFLO0FBQUEsUUFDMUI7QUFHQSxtQkFBVyxLQUFLLEtBQUssVUFBVTtBQUM3QixjQUFJLEtBQUssTUFBTSxFQUFFLElBQUksRUFBRSxHQUFHLEVBQUUsSUFBSSxFQUFFLENBQUMsSUFBSSxJQUFJO0FBQ3pDLGdCQUFJLEVBQUUsVUFBVTtBQUVkLG1CQUFLLGNBQWM7QUFDbkIsbUJBQUssa0JBQWtCLEVBQUUsR0FBRyxFQUFFLElBQUksSUFBSSwrQkFBK0IsU0FBUztBQUM5RSxzQkFBUSxTQUFTLElBQUk7QUFDckIsbUJBQUssYUFBYSxDQUFDO0FBQ25CLG1CQUFLLFVBQVU7QUFDZjtBQUFBLFlBQ0YsV0FBVyxFQUFFLGlCQUFpQixHQUFHO0FBQy9CLGdCQUFFLGdCQUFnQjtBQUNsQixnQkFBRSxVQUFVLEtBQUssSUFBSSxHQUFHLEVBQUUsVUFBVSxFQUFFO0FBQ3RDLG1CQUFLLFVBQVUsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLENBQUM7QUFDM0MsbUJBQUssa0JBQWtCLEVBQUUsR0FBRyxFQUFFLElBQUksSUFBSSwwQkFBMEIsU0FBUztBQUN6RSxzQkFBUSxVQUFVLElBQUk7QUFBQSxZQUN4QjtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLFVBQVUsR0FBVyxHQUFXLE9BQWUsT0FBcUI7QUFDMUUsZUFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsY0FBTSxNQUFPLEtBQUssS0FBSyxJQUFJLElBQUs7QUFDaEMsY0FBTSxPQUFPLElBQUksS0FBSyxPQUFPLElBQUk7QUFDakMsYUFBSyxVQUFVLEtBQUs7QUFBQSxVQUNsQixHQUFHLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSTtBQUFBLFVBQ3ZCLEdBQUcsSUFBSSxLQUFLLElBQUksR0FBRyxJQUFJO0FBQUEsVUFDdkIsR0FBRyxJQUFJLEtBQUssT0FBTyxJQUFJO0FBQUEsVUFDdkIsT0FBTztBQUFBLFVBQ1A7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRjtBQUFBLElBRVEsV0FBVyxJQUFrQjtBQUNuQyxXQUFLLFlBQVksTUFBTTtBQUN2QixlQUFTLElBQUksS0FBSyxVQUFVLFNBQVMsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUNuRCxjQUFNLElBQUksS0FBSyxVQUFVLENBQUM7QUFDMUIsVUFBRSxTQUFTLEtBQUs7QUFDaEIsVUFBRSxLQUFLLEtBQUs7QUFDWixZQUFJLEVBQUUsU0FBUyxHQUFHO0FBQ2hCLGVBQUssVUFBVSxPQUFPLEdBQUcsQ0FBQztBQUMxQjtBQUFBLFFBQ0Y7QUFDQSxhQUFLLFlBQVksVUFBVSxFQUFFLE9BQU8sRUFBRSxLQUFLO0FBQzNDLGFBQUssWUFBWSxXQUFXLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxDQUFDO0FBQUEsTUFDM0M7QUFBQSxJQUNGO0FBQUEsSUFFUSxZQUFZLElBQWtCO0FBQ3BDLFdBQUssV0FBVyxNQUFNO0FBQ3RCLFVBQUksQ0FBQyxLQUFLLFNBQVMsT0FBUTtBQUczQixXQUFLLFdBQVcsVUFBVSxVQUFVLElBQUk7QUFDeEMsV0FBSyxXQUFXLFdBQVcsS0FBSyxTQUFTLEdBQUcsS0FBSyxTQUFTLEdBQUcsS0FBSyxTQUFTLE1BQU07QUFDakYsV0FBSyxXQUFXLFVBQVUsR0FBRyxVQUFVLElBQUk7QUFDM0MsV0FBSyxXQUFXLGFBQWEsS0FBSyxTQUFTLEdBQUcsS0FBSyxTQUFTLEdBQUcsS0FBSyxTQUFTLE1BQU07QUFHbkYsV0FBSyxXQUFXLFVBQVUsVUFBVSxHQUFHO0FBQ3ZDLGlCQUFXLEtBQUssS0FBSyxZQUFZO0FBQy9CLFVBQUUsS0FBSyxFQUFFLEtBQUs7QUFDZCxVQUFFLEtBQUssRUFBRSxLQUFLO0FBQ2QsWUFBSSxFQUFFLElBQUksRUFBRyxHQUFFLEtBQUs7QUFDcEIsWUFBSSxFQUFFLElBQUksYUFBYyxHQUFFLEtBQUs7QUFDL0IsWUFBSSxLQUFLLE1BQU0sRUFBRSxJQUFJLEtBQUssU0FBUyxHQUFHLEVBQUUsSUFBSSxLQUFLLFNBQVMsQ0FBQyxLQUFLLEtBQUssU0FBUyxRQUFRO0FBQ3BGLGVBQUssV0FBVyxXQUFXLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxJQUFJO0FBQUEsUUFDN0M7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsa0JBQWtCLEdBQVcsR0FBVyxLQUFhLE9BQXFCO0FBQ2hGLFlBQU0sTUFBTSxLQUFLLElBQ2QsS0FBSyxHQUFHLEdBQUcsS0FBSztBQUFBLFFBQ2YsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1g7QUFBQSxRQUNBLFFBQVE7QUFBQSxRQUNSLGlCQUFpQjtBQUFBLE1BQ25CLENBQUMsRUFDQSxVQUFVLEdBQUcsRUFDYixTQUFTLEVBQUU7QUFFZCxXQUFLLE9BQU8sSUFBSTtBQUFBLFFBQ2QsU0FBUztBQUFBLFFBQ1QsR0FBRyxJQUFJO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixNQUFNO0FBQUEsUUFDTixZQUFZLE1BQU0sSUFBSSxRQUFRO0FBQUEsTUFDaEMsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLFVBQWdCO0FBQ3RCLFVBQUksQ0FBQyxLQUFLLElBQUs7QUFDZixVQUFJLGdCQUFnQjtBQUNwQixVQUFJLGdCQUFnQjtBQUNwQixpQkFBVyxLQUFLLEtBQUssTUFBTSxPQUFPLEdBQUc7QUFDbkMsWUFBSSxFQUFFLFNBQVMsT0FBTztBQUNwQiwyQkFBaUI7QUFDakIsY0FBSSxFQUFFLE1BQU8sa0JBQWlCO0FBQUEsUUFDaEM7QUFBQSxNQUNGO0FBRUEsWUFBTSxPQUFvQjtBQUFBLFFBQ3hCLFFBQVEsS0FBSztBQUFBLFFBQ2IsUUFBUSxLQUFLO0FBQUEsUUFDYixZQUFZLEtBQUs7QUFBQSxRQUNqQixnQkFBZ0I7QUFBQSxRQUNoQixTQUFTLEtBQUs7QUFBQSxRQUNkLFFBQVEsUUFBUSxLQUFLLFdBQVc7QUFBQSxRQUNoQyxNQUFNLEtBQUs7QUFBQSxRQUNYLGdCQUFnQixLQUFLLGNBQWM7QUFBQSxRQUNuQyxnQkFBZ0IsS0FBSztBQUFBLFFBQ3JCLGFBQWEsS0FBSztBQUFBLFFBQ2xCO0FBQUEsUUFDQTtBQUFBLFFBQ0EsUUFBUSxLQUFLO0FBQUEsUUFDYixpQkFBaUIsS0FBSztBQUFBLFFBQ3RCLE9BQU8sTUFBTSxRQUFRO0FBQUEsUUFDckIsY0FBYyxLQUFLO0FBQUEsUUFDbkIsYUFBYSxLQUFLO0FBQUEsUUFDbEIsZ0JBQWdCLEtBQUssU0FBUztBQUFBLFFBQzlCLGdCQUFnQixLQUFLLFNBQVMsU0FBUyxLQUFLLFNBQVMsU0FBUztBQUFBLFFBQzlELFVBQVUsS0FBSztBQUFBLFFBQ2YsY0FBYyxLQUFLLGlCQUFrQixLQUFLLE1BQU0sSUFBSSxLQUFLLGNBQWMsS0FBSyxPQUFRO0FBQUEsUUFDcEYsZ0JBQWdCLEtBQUssbUJBQ2hCLEtBQUssUUFBUSxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sS0FBSyxnQkFBZ0IsS0FBSyxPQUM3RDtBQUFBLE1BQ047QUFFQSxXQUFLLElBQUksT0FBTyxJQUFJO0FBQUEsSUFDdEI7QUFBQSxJQUVPLHFCQUEyQjtBQUNoQyxVQUFJLGdCQUFnQjtBQUNwQixpQkFBVyxLQUFLLEtBQUssTUFBTSxPQUFPLEdBQUc7QUFDbkMsWUFBSSxFQUFFLFNBQVMsU0FBUyxFQUFFLE1BQU8sa0JBQWlCO0FBQUEsTUFDcEQ7QUFFQSxZQUFNLGFBQWEsS0FBSyxpQkFDcEIsS0FBSyxNQUFNLElBQUksS0FBSyxjQUFjLElBQ2xDLEtBQUssTUFBTSxJQUFJLFdBQVc7QUFFOUIsVUFBSSxPQUFPLE1BQU07QUFDZixlQUFPLEtBQUssUUFBUTtBQUFBLFVBQ2xCLFFBQVEsS0FBSztBQUFBLFVBQ2IsT0FBTyxLQUFLLE1BQU0sS0FBSyxVQUFVO0FBQUEsVUFDakMsT0FBTyxLQUFLLE1BQU0sS0FBSyxPQUFPO0FBQUEsVUFDOUIsUUFBUSxLQUFLLE1BQU0sS0FBSyxNQUFNO0FBQUEsVUFDOUIsU0FBUyxLQUFLLE1BQU0sS0FBSyxPQUFPO0FBQUEsVUFDaEMsUUFBUSxRQUFRLEtBQUssV0FBVztBQUFBLFVBQ2hDLE1BQU0sS0FBSztBQUFBLFVBQ1g7QUFBQSxVQUNBLGdCQUFnQixLQUFLLFNBQVM7QUFBQSxVQUM5QixlQUFlLEtBQUssUUFBUTtBQUFBLFVBQzVCLFFBQVE7QUFBQSxZQUNOLEdBQUcsS0FBSyxNQUFNLFlBQVksS0FBSyxjQUFjLENBQUM7QUFBQSxZQUM5QyxHQUFHLEtBQUssTUFBTSxZQUFZLEtBQUssZUFBZSxDQUFDO0FBQUEsVUFDakQ7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVPLFVBQVUsR0FBa0I7QUFDakMsV0FBSyxTQUFTO0FBQ2QsV0FBSyxRQUFRO0FBQUEsSUFDZjtBQUFBLEVBQ0Y7OztBRjU1Q0EsaUJBQWUsT0FBc0I7QUFDbkMsUUFBSSxTQUFTLE9BQU8sT0FBTztBQUN6QixVQUFJO0FBQ0YsY0FBTSxTQUFTLE1BQU07QUFBQSxNQUN2QixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxVQUFNLFdBQVcsSUFBSSxTQUFTO0FBRTlCLFVBQU0sT0FBTyxJQUFJLGVBQUFHLFFBQU8sS0FBSztBQUFBLE1BQzNCLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPLGNBQWM7QUFBQSxNQUM1QixRQUFRLE9BQU8sZUFBZTtBQUFBLE1BQzlCLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxPQUFPLENBQUMsUUFBUTtBQUFBLElBQ2xCLENBQUM7QUFHRCxTQUFLLE9BQU8sS0FBSyxTQUFTLE1BQU07QUFDOUIsWUFBTSxTQUFTLEtBQUs7QUFDcEIsY0FBUSxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUNsRCxVQUFFLGVBQWU7QUFDakIsaUJBQVMsVUFBVSxJQUFJO0FBQUEsTUFDekIsQ0FBQztBQUNELGNBQVEsaUJBQWlCLHdCQUF3QixNQUFNO0FBQ3JELGlCQUFTLFVBQVUsS0FBSztBQUFBLE1BQzFCLENBQUM7QUFBQSxJQUNILENBQUM7QUFFRCxXQUFPLE9BQU87QUFBQSxNQUNaLE9BQU87QUFBQSxRQUNMLFFBQVE7QUFBQSxRQUNSLE9BQU87QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLFFBQVE7QUFBQSxRQUNSLFNBQVM7QUFBQSxRQUNULFFBQVE7QUFBQSxRQUNSLE1BQU07QUFBQSxRQUNOLGVBQWU7QUFBQSxRQUNmLGdCQUFnQjtBQUFBLFFBQ2hCLGVBQWU7QUFBQSxRQUNmLFFBQVEsRUFBRSxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsTUFDM0I7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsbUJBQVMsZUFBZSxFQUFFO0FBQUEsUUFDNUI7QUFDQSxpQkFBUyxtQkFBbUI7QUFBQSxNQUM5QjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGlCQUFTLFVBQVUsSUFBSTtBQUFBLE1BQ3pCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsaUJBQVMsVUFBVSxLQUFLO0FBQUEsTUFDMUI7QUFBQSxNQUNBLFlBQVk7QUFDVixpQkFBUyxVQUFVO0FBQUEsTUFDckI7QUFBQSxNQUNBLGNBQWM7QUFDWixpQkFBUyxZQUFZO0FBQUEsTUFDdkI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJsb2FkZWQiLCAiUGhhc2VyIiwgImIiLCAiYSIsICJQaGFzZXIiXQp9Cg==
