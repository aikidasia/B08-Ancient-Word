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

  // ../tmp/pf-build-phaser-shim-gCZgie/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-gCZgie/phaser-global-shim.cjs"(exports, module) {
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

  // src/audioManager.ts
  var TRACKS = {
    bgm: "assets/audio/bgm_voyage.mp3",
    sailTrim: "assets/audio/sfx_sail_trim.wav",
    astrolabeChime: "assets/audio/sfx_astrolabe_chime.wav",
    astrolabeLock: "assets/audio/sfx_astrolabe_lock.wav",
    reefHit: "assets/audio/sfx_reef_hit.wav",
    resupply: "assets/audio/sfx_resupply.wav",
    victory: "assets/audio/sfx_victory.wav",
    gameover: "assets/audio/sfx_gameover.wav",
    uiClick: "assets/audio/sfx_ui_click.wav"
  };
  var VoyageAudio = class {
    mgr;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.42,
        sfxVolume: 0.72,
        muteStorageKey: "astrolabe_trade_winds_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async unlockAndStartBgm() {
      try {
        await this.mgr.unlock();
        if (!this.loaded) {
          this.loaded = true;
          await this.mgr.load(TRACKS);
        }
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.mgr.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 600 });
        }
      } catch {
      }
    }
    playSfx(key, opts) {
      if (!this.loaded) return;
      try {
        this.mgr.playSfx(key, opts);
      } catch {
      }
    }
    toggleMute() {
      const next = !this.mgr.isMuted();
      this.mgr.setMuted(next);
      return next;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
  };

  // src/scenes/VoyageScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/mapData.ts
  var WORLD_WIDTH = 2400;
  var WORLD_HEIGHT = 2800;
  var START_POS = { x: 1485, y: 265 };
  var START_HEADING = 2.25;
  var CAPE_TIP = { x: 1995, y: 2510 };
  var CAPE_FINISH_X = 2025;
  var CAPE_FINISH_MIN_Y = 2500;
  function worldYToLatitude(y) {
    const t = Math.max(0, Math.min(1, y / WORLD_HEIGHT));
    return 45 - t * 87;
  }
  function latitudeToWorldY(latDeg) {
    return (45 - latDeg) / 87 * WORLD_HEIGHT;
  }
  function formatLatitude(latDeg) {
    const hemi = latDeg >= 0 ? "N" : "S";
    const abs = Math.abs(latDeg);
    const deg = Math.floor(abs);
    const min = Math.round((abs - deg) * 60);
    if (min === 60) return `${deg + 1}\xB000'${hemi}`;
    return `${deg}\xB0${String(min).padStart(2, "0")}'${hemi}`;
  }
  var COMPASS_ROSES = [
    { x: 760, y: 740, scale: 0.72, primary: true },
    { x: 960, y: 1980, scale: 0.82, primary: true },
    { x: 1640, y: 1580, scale: 0.56 },
    { x: 1480, y: 2560, scale: 0.62 }
  ];
  var LAND_POLYGONS = [
    {
      name: "IBERIA",
      labelX: 1760,
      labelY: 165,
      points: [
        { x: 1580, y: 0 },
        { x: 2400, y: 0 },
        { x: 2400, y: 315 },
        { x: 1840, y: 345 },
        { x: 1690, y: 340 },
        { x: 1595, y: 315 },
        { x: 1560, y: 245 },
        { x: 1570, y: 135 },
        { x: 1545, y: 55 }
      ]
    },
    {
      name: "AFRICA",
      labelX: 2040,
      labelY: 880,
      points: [
        { x: 1675, y: 390 },
        { x: 1840, y: 385 },
        { x: 2400, y: 390 },
        { x: 2400, y: 2480 },
        { x: 2210, y: 2495 },
        { x: 2095, y: 2515 },
        { x: 1995, y: 2520 },
        // Cape of Good Hope promontory
        { x: 1945, y: 2455 },
        { x: 1910, y: 2335 },
        { x: 1875, y: 2170 },
        { x: 1850, y: 1985 },
        { x: 1875, y: 1805 },
        { x: 1925, y: 1645 },
        { x: 1960, y: 1485 },
        { x: 1940, y: 1355 },
        // Gulf of Guinea east
        { x: 1795, y: 1315 },
        { x: 1625, y: 1300 },
        { x: 1475, y: 1215 },
        { x: 1390, y: 1110 },
        { x: 1355, y: 985 },
        // Cape Verde / Dakar bulge
        { x: 1395, y: 865 },
        { x: 1435, y: 730 },
        { x: 1495, y: 610 },
        // Cape Bojador
        { x: 1575, y: 495 }
      ]
    },
    {
      name: "TERRA DE SANTA CRUZ",
      labelX: 165,
      labelY: 1880,
      points: [
        { x: 0, y: 1510 },
        { x: 215, y: 1575 },
        { x: 385, y: 1690 },
        { x: 405, y: 1815 },
        { x: 350, y: 1965 },
        { x: 255, y: 2125 },
        { x: 115, y: 2280 },
        { x: 0, y: 2350 }
      ]
    },
    {
      name: "MADEIRA",
      points: [
        { x: 1278, y: 416 },
        { x: 1296, y: 404 },
        { x: 1320, y: 406 },
        { x: 1334, y: 418 },
        { x: 1322, y: 432 },
        { x: 1298, y: 436 },
        { x: 1280, y: 428 }
      ]
    },
    {
      name: "CANARY IS.",
      points: [
        { x: 1348, y: 556 },
        { x: 1368, y: 540 },
        { x: 1396, y: 538 },
        { x: 1416, y: 550 },
        { x: 1412, y: 568 },
        { x: 1388, y: 576 },
        { x: 1360, y: 572 }
      ]
    },
    {
      name: "CAPE VERDE",
      points: [
        { x: 1102, y: 966 },
        { x: 1120, y: 948 },
        { x: 1148, y: 946 },
        { x: 1168, y: 960 },
        { x: 1162, y: 982 },
        { x: 1138, y: 992 },
        { x: 1112, y: 986 }
      ]
    },
    {
      name: "ST. HELENA",
      points: [
        { x: 1404, y: 1954 },
        { x: 1420, y: 1938 },
        { x: 1442, y: 1940 },
        { x: 1456, y: 1956 },
        { x: 1446, y: 1976 },
        { x: 1422, y: 1982 },
        { x: 1406, y: 1970 }
      ]
    }
  ];
  var PORTS = [
    {
      id: "madeira",
      name: "Funchal, Madeira",
      region: "North Atlantic Outpost",
      x: 1272,
      y: 422,
      radius: 82,
      desc: "Fresh mountain spring water and sweet oranges before the long southern crossing."
    },
    {
      id: "cape_verde",
      name: "Ribeira Grande, Cape Verde",
      region: "Gateway to the Gyre",
      x: 1096,
      y: 974,
      radius: 86,
      desc: "Stock citrus and casks here before swinging west across the Equatorial Doldrums."
    },
    {
      id: "sao_tome",
      name: "S\xE3o Tom\xE9 Anchorage",
      region: "Gulf of Guinea",
      x: 1848,
      y: 1390,
      radius: 84,
      desc: "Emergency tropical anchorage for ships trapped by coastal headwinds."
    },
    {
      id: "st_helena",
      name: "Jamestown Bay, St. Helena",
      region: "Mid-Atlantic Sanctuary",
      x: 1396,
      y: 1962,
      radius: 90,
      desc: "A vital island refuge in the South Atlantic gyre with fresh water and wild lemons."
    },
    {
      id: "walvis",
      name: "Angra Pequena",
      region: "Skeleton Coast",
      x: 1825,
      y: 2225,
      radius: 82,
      desc: "Rugged southern anchorage; watch for hidden coastal shoals on approach."
    }
  ];
  var REEFS = [
    // Moroccan & Cape Bojador shoals
    { id: "r1", x: 1505, y: 515, radius: 34 },
    { id: "r2", x: 1445, y: 635, radius: 36 },
    { id: "r3", x: 1385, y: 765, radius: 36 },
    // Banc d'Arguin & Senegal reefs
    { id: "r4", x: 1325, y: 895, radius: 38 },
    { id: "r5", x: 1300, y: 1030, radius: 36 },
    { id: "r6", x: 1370, y: 1165, radius: 34 },
    // Gulf of Guinea coastal shoals
    { id: "r7", x: 1510, y: 1270, radius: 36 },
    { id: "r8", x: 1685, y: 1345, radius: 36 },
    { id: "r9", x: 1895, y: 1475, radius: 34 },
    // Angolan & Namibian coastal hazards (punishes hugging the coast)
    { id: "r10", x: 1860, y: 1625, radius: 38 },
    { id: "r11", x: 1810, y: 1775, radius: 38 },
    { id: "r12", x: 1785, y: 1935, radius: 38 },
    { id: "r13", x: 1795, y: 2085, radius: 36 },
    { id: "r14", x: 1835, y: 2310, radius: 38 },
    // Mid-ocean volcanic rocks (sparse)
    { id: "r15", x: 1010, y: 1210, radius: 32 },
    { id: "r16", x: 790, y: 1675, radius: 32 },
    { id: "r17", x: 1190, y: 2340, radius: 34 },
    // Cape of Good Hope approaches (requires careful heading)
    { id: "r18", x: 1890, y: 2450, radius: 34 },
    { id: "r19", x: 1945, y: 2565, radius: 34 },
    { id: "r20", x: 1755, y: 2530, radius: 34 }
  ];
  function sampleWind(x, y) {
    const lat = worldYToLatitude(y);
    const nx = x / WORLD_WIDTH;
    const doldrumCenter = 2;
    const doldrumHalfWidth = 2.6 + Math.max(0, nx - 0.35) * 6.2;
    const distFromDoldrum = Math.abs(lat - doldrumCenter);
    if (distFromDoldrum < doldrumHalfWidth) {
      const calmFactor = 1 - distFromDoldrum / doldrumHalfWidth;
      const strength2 = 0.16 + (1 - calmFactor) * 0.34;
      const angle2 = nx < 0.48 ? 2.15 : 1.75;
      return {
        angle: angle2,
        strength: strength2,
        zoneName: "Equatorial Doldrums",
        isDoldrums: true,
        isHeadwindBelt: false
      };
    }
    if (lat > doldrumCenter) {
      if (lat > 32 && nx < 0.42) {
        return {
          angle: -0.35,
          strength: 1.05,
          zoneName: "Azores Westerlies",
          isDoldrums: false,
          isHeadwindBelt: false
        };
      }
      const tradeStrength = 1.05 + Math.sin((lat - 6) / 34 * Math.PI) * 0.32;
      const angle2 = 2.05 + (nx - 0.5) * 0.35;
      return {
        angle: angle2,
        strength: tradeStrength,
        zoneName: "NE Trade Winds",
        isDoldrums: false,
        isHeadwindBelt: false
      };
    }
    if (lat < -2 && lat > -32 && x > 1420) {
      const coastFactor = Math.min(1, (x - 1420) / 360);
      const angle2 = -1.78 - coastFactor * 0.12;
      const strength2 = 0.85 + coastFactor * 0.45;
      return {
        angle: angle2,
        strength: strength2,
        zoneName: "Coastal Headwinds",
        isDoldrums: false,
        isHeadwindBelt: true
      };
    }
    if (lat <= -25) {
      const beltT = Math.min(1, (-25 - lat) / 11);
      const angle2 = 0.14 - beltT * 0.14;
      const strength2 = 1.15 + beltT * 0.45;
      return {
        angle: angle2,
        strength: strength2,
        zoneName: "South Westerlies",
        isDoldrums: false,
        isHeadwindBelt: false
      };
    }
    const gyreT = Math.max(0, Math.min(1, (-lat - 2) / 23));
    const westBoost = Math.max(0, 1 - x / 1350);
    const angle = 2.25 * (1 - gyreT) + 0.42 * gyreT - westBoost * 0.25 * (1 - gyreT);
    const strength = 1 + westBoost * 0.42 + gyreT * 0.18;
    return {
      angle,
      strength,
      zoneName: westBoost > 0.3 ? "Volta do Mar Gyre" : "SE Trade Winds",
      isDoldrums: false,
      isHeadwindBelt: false
    };
  }
  function pointInPolygon(x, y, pts) {
    let inside = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const xi = pts[i].x;
      const yi = pts[i].y;
      const xj = pts[j].x;
      const yj = pts[j].y;
      const intersect = yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi + 1e-9) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }
  function distanceToPolygonEdge(x, y, pts) {
    let bestDistSq = Infinity;
    let bestPx = x;
    let bestPy = y;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const ax = pts[j].x;
      const ay = pts[j].y;
      const bx = pts[i].x;
      const by = pts[i].y;
      const abx = bx - ax;
      const aby = by - ay;
      const lenSq = abx * abx + aby * aby || 1;
      const t = Math.max(0, Math.min(1, ((x - ax) * abx + (y - ay) * aby) / lenSq));
      const px = ax + t * abx;
      const py = ay + t * aby;
      const dx = x - px;
      const dy = y - py;
      const dSq = dx * dx + dy * dy;
      if (dSq < bestDistSq) {
        bestDistSq = dSq;
        bestPx = px;
        bestPy = py;
      }
    }
    const dist = Math.sqrt(bestDistSq);
    const nx = dist > 1e-4 ? (x - bestPx) / dist : 0;
    const ny = dist > 1e-4 ? (y - bestPy) / dist : -1;
    return { dist, nx, ny };
  }
  function resolveLandCollision(x, y, shipRadius) {
    for (const poly of LAND_POLYGONS) {
      const inside = pointInPolygon(x, y, poly.points);
      const edge = distanceToPolygonEdge(x, y, poly.points);
      if (inside) {
        return {
          x: -edge.nx * (edge.dist + shipRadius + 2),
          y: -edge.ny * (edge.dist + shipRadius + 2)
        };
      }
      if (edge.dist < shipRadius) {
        const push = shipRadius - edge.dist + 1;
        return {
          x: edge.nx * push,
          y: edge.ny * push
        };
      }
    }
    return null;
  }

  // src/chartRenderer.ts
  var CHART_TEXTURE_KEY = "portolan_chart_overlay";
  function ensurePortolanChartTexture(scene) {
    if (scene.textures.exists(CHART_TEXTURE_KEY)) return;
    const canvasTex = scene.textures.createCanvas(CHART_TEXTURE_KEY, WORLD_WIDTH, WORLD_HEIGHT);
    if (!canvasTex) return;
    const ctx = canvasTex.getContext();
    ctx.clearRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
    ctx.save();
    for (const rose of COMPASS_ROSES) {
      const rays = rose.primary ? 16 : 8;
      for (let i = 0; i < rays; i++) {
        const ang = i / rays * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(rose.x, rose.y);
        ctx.lineTo(rose.x + Math.cos(ang) * 2600, rose.y + Math.sin(ang) * 2600);
        if (i % 4 === 0) {
          ctx.strokeStyle = "rgba(138, 44, 34, 0.14)";
          ctx.lineWidth = 1.4;
        } else if (i % 2 === 0) {
          ctx.strokeStyle = "rgba(42, 92, 74, 0.12)";
          ctx.lineWidth = 1;
        } else {
          ctx.strokeStyle = "rgba(65, 44, 24, 0.10)";
          ctx.lineWidth = 0.8;
        }
        ctx.stroke();
      }
    }
    ctx.restore();
    const parallels = [
      { lat: 23.5, label: "TROPIC OF CANCER \xB7 23.5\xB0N", color: "rgba(92, 62, 34, 0.25)", dash: [10, 8] },
      { lat: 0, label: "EQUATOR \xB7 0\xB0 (DOLDRUMS)", color: "rgba(168, 50, 38, 0.34)", dash: [14, 6] },
      { lat: -23.5, label: "TROPIC OF CAPRICORN \xB7 23.5\xB0S", color: "rgba(92, 62, 34, 0.25)", dash: [10, 8] },
      { lat: -34.4, label: "CAPE LATITUDE \xB7 34\xB0S", color: "rgba(45, 102, 126, 0.36)", dash: [8, 6] }
    ];
    ctx.save();
    ctx.font = "700 16px Spectral, Georgia, serif";
    for (const p of parallels) {
      const py = latitudeToWorldY(p.lat);
      ctx.beginPath();
      ctx.setLineDash(p.dash);
      ctx.moveTo(0, py);
      ctx.lineTo(WORLD_WIDTH, py);
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.lat === 0 ? 2 : 1.3;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = p.color.replace(/[\d.]+\)$/, "0.78)");
      ctx.fillText(p.label, 42, py - 8);
    }
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([12, 12]);
    ctx.moveTo(1460, 310);
    ctx.bezierCurveTo(1080, 720, 620, 1480, 660, 2120);
    ctx.bezierCurveTo(700, 2500, 1340, 2610, 2060, 2595);
    ctx.strokeStyle = "rgba(45, 102, 126, 0.24)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = "700 18px Spectral, Georgia, serif";
    ctx.fillStyle = "rgba(45, 102, 126, 0.45)";
    ctx.fillText("VOLTA DO MAR \xB7 ATLANTIC GYRE", 540, 2190);
    ctx.restore();
    for (const poly of LAND_POLYGONS) {
      const tracePoly = () => {
        ctx.beginPath();
        poly.points.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.closePath();
      };
      ctx.save();
      tracePoly();
      ctx.lineJoin = "round";
      ctx.strokeStyle = "rgba(45, 102, 126, 0.16)";
      ctx.lineWidth = 28;
      ctx.stroke();
      ctx.strokeStyle = "rgba(45, 102, 126, 0.24)";
      ctx.lineWidth = 14;
      ctx.stroke();
      ctx.strokeStyle = "rgba(110, 82, 46, 0.35)";
      ctx.lineWidth = 6;
      ctx.stroke();
      const grad = ctx.createLinearGradient(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      grad.addColorStop(0, "#e9d6ad");
      grad.addColorStop(0.5, "#dfc694");
      grad.addColorStop(1, "#d5b983");
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.strokeStyle = "#4e351c";
      ctx.lineWidth = 3.2;
      ctx.stroke();
      ctx.clip();
      ctx.strokeStyle = "rgba(92, 62, 34, 0.22)";
      ctx.lineWidth = 1.6;
      if (poly.name === "AFRICA") {
        drawMountainChain(ctx, 1690, 470, 1980, 520, 7);
        drawMountainChain(ctx, 2020, 1850, 2160, 2380, 10);
        ctx.fillStyle = "rgba(138, 98, 48, 0.16)";
        for (let i = 0; i < 95; i++) {
          const dx = 1520 + i * 73 % 780;
          const dy = 560 + i * 47 % 520;
          ctx.beginPath();
          ctx.arc(dx, dy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (poly.name === "IBERIA") {
        drawMountainChain(ctx, 1660, 130, 1960, 150, 6);
      } else if (poly.name === "TERRA DE SANTA CRUZ") {
        drawMountainChain(ctx, 80, 1680, 220, 2050, 6);
      }
      ctx.restore();
      if (poly.labelX !== void 0 && poly.labelY !== void 0) {
        ctx.save();
        ctx.font = "700 26px Spectral, Georgia, serif";
        ctx.fillStyle = "rgba(68, 44, 22, 0.72)";
        ctx.textAlign = "center";
        ctx.fillText(poly.name, poly.labelX, poly.labelY);
        ctx.restore();
      }
    }
    const landmarks = [
      { text: "Lisbon", x: 1595, y: 255 },
      { text: "Cape Bojador", x: 1545, y: 622 },
      { text: "Gulf of Guinea", x: 1690, y: 1415 },
      { text: "CAPE OF GOOD HOPE", x: 2050, y: 2470, highlight: true }
    ];
    ctx.save();
    for (const lm of landmarks) {
      ctx.font = lm.highlight ? "700 20px Spectral, Georgia, serif" : "700 15px Spectral, Georgia, serif";
      ctx.fillStyle = lm.highlight ? "#8f2419" : "rgba(56, 36, 18, 0.8)";
      ctx.fillText(lm.text, lm.x, lm.y);
    }
    ctx.restore();
    ctx.save();
    ctx.beginPath();
    ctx.setLineDash([12, 8]);
    ctx.moveTo(CAPE_FINISH_X, CAPE_FINISH_MIN_Y);
    ctx.lineTo(CAPE_FINISH_X, WORLD_HEIGHT - 20);
    ctx.strokeStyle = "rgba(184, 137, 52, 0.9)";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(CAPE_TIP.x + 15, CAPE_TIP.y + 45, 22, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(168, 50, 38, 0.85)";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.font = "700 17px Spectral, Georgia, serif";
    ctx.fillStyle = "#7a4f0a";
    ctx.fillText("FINISH \xB7 ROUND THE CAPE \u2192", CAPE_FINISH_X + 14, CAPE_FINISH_MIN_Y + 95);
    ctx.restore();
    canvasTex.refresh();
  }
  function drawMountainChain(ctx, x1, y1, x2, y2, count) {
    for (let i = 0; i < count; i++) {
      const t = i / Math.max(1, count - 1);
      const mx = x1 + (x2 - x1) * t + (i % 2 * 14 - 7);
      const my = y1 + (y2 - y1) * t;
      ctx.beginPath();
      ctx.moveTo(mx - 14, my + 10);
      ctx.lineTo(mx, my - 10);
      ctx.lineTo(mx + 14, my + 10);
      ctx.stroke();
    }
  }

  // src/scenes/VoyageScene.ts
  function normalizeAngle(rad) {
    let a = rad;
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  }
  var VoyageScene = class extends import_phaser.default.Scene {
    audio;
    callbacks;
    // Screen & simulation state
    screen = "title";
    modalPaused = false;
    manualPaused = false;
    // Ship state
    shipX = START_POS.x;
    shipY = START_POS.y;
    heading = START_HEADING;
    sailAngle = 0.25;
    // relative to hull centerline (-1.22 .. +1.22 rad)
    speedKnots = 0;
    sailEfficiency = "Optimal";
    // Resources
    water = 100;
    citrus = 100;
    morale = 100;
    hull = 100;
    gold = 120;
    day = 1;
    dayAccumulator = 0;
    score = 0;
    sightingsCount = 0;
    endReason = "";
    bestScore = 0;
    bestDays = null;
    // Astrolabe latitude lock
    latitudeLockTimer = 20;
    // Start with initial Lisbon bearing locked for 20s
    reefHitCooldown = 0;
    sailSfxCooldown = 0;
    alertCooldown = 0;
    hudEmitAccum = 0;
    simTime = 0;
    // Current wind & port
    currentWind = sampleWind(START_POS.x, START_POS.y);
    nearbyPort = null;
    // Input flags (keyboard + touch HUD + gamepad)
    inputHold = {
      left: false,
      right: false,
      trimIn: false,
      trimOut: false
    };
    keys;
    // Display objects
    oceanTile;
    windGraphics;
    wakeGraphics;
    shipContainer;
    hullSprite;
    mainSailSprite;
    mizzenSailSprite;
    capeBeacon;
    minimapGraphics;
    streamlines = [];
    wakeDots = [];
    reefs = [];
    resizeHandler;
    constructor() {
      super("VoyageScene");
    }
    configure(audio, callbacks, bestScore, bestDays) {
      this.audio = audio;
      this.callbacks = callbacks;
      this.bestScore = bestScore;
      this.bestDays = bestDays;
    }
    preload() {
      this.load.image("ocean_vellum", "assets/backgrounds/ocean_vellum.png");
      this.load.image("caravel_hull", "assets/sprites/caravel_hull.png");
      this.load.image("lateen_sail", "assets/sprites/lateen_sail.png");
      this.load.image("compass_rose", "assets/sprites/compass_rose.png");
      this.load.image("port_town", "assets/sprites/port_town.png");
      this.load.image("reef_shoal", "assets/sprites/reef_shoal.png");
    }
    create() {
      this.resetVoyageState();
      this.screen = "title";
      this.oceanTile = this.add.tileSprite(0, 0, WORLD_WIDTH, WORLD_HEIGHT, "ocean_vellum").setOrigin(0, 0).setDepth(0);
      ensurePortolanChartTexture(this);
      this.add.image(0, 0, CHART_TEXTURE_KEY).setOrigin(0, 0).setDepth(2);
      for (const rose of COMPASS_ROSES) {
        this.add.image(rose.x, rose.y, "compass_rose").setScale(rose.scale).setAlpha(0.84).setDepth(3);
      }
      this.windGraphics = this.add.graphics().setDepth(1);
      this.initStreamlines();
      for (const port of PORTS) {
        this.add.image(port.x, port.y, "port_town").setScale(0.28).setDepth(5);
        this.add.circle(port.x, port.y, port.radius, 12093748, 0.06).setStrokeStyle(1.6, 9395720, 0.45).setDepth(4);
        this.add.text(port.x, port.y - 40, port.name.split(",")[0], {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "14px",
          fontStyle: "bold",
          color: "#2b1d12",
          backgroundColor: "rgba(246, 236, 212, 0.82)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 1).setDepth(6);
      }
      this.reefs = REEFS.map((r) => {
        const sprite = this.add.image(r.x, r.y, "reef_shoal").setScale(r.radius * 2.15 / 256).setAlpha(0.08).setDepth(5);
        return { x: r.x, y: r.y, radius: r.radius, sprite };
      });
      this.capeBeacon = this.add.circle(CAPE_TIP.x + 15, CAPE_TIP.y + 45, 24, 13934904, 0.28).setStrokeStyle(3, 11022886, 0.85).setDepth(6);
      this.wakeGraphics = this.add.graphics().setDepth(7);
      this.shipContainer = this.add.container(this.shipX, this.shipY).setDepth(8);
      this.hullSprite = this.add.image(0, 0, "caravel_hull").setScale(0.36);
      this.mainSailSprite = this.add.image(0, -6, "lateen_sail").setScale(0.26).setOrigin(0.5, 0.16);
      this.mizzenSailSprite = this.add.image(0, 17, "lateen_sail").setScale(0.16).setOrigin(0.5, 0.16);
      this.shipContainer.add([this.hullSprite, this.mizzenSailSprite, this.mainSailSprite]);
      this.minimapGraphics = this.add.graphics().setScrollFactor(0).setDepth(20);
      this.cameras.main.setBounds(0, 0, WORLD_WIDTH, WORLD_HEIGHT);
      this.cameras.main.startFollow(this.shipContainer, true, 0.09, 0.09);
      if (this.input.keyboard) {
        this.keys = {
          a: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          d: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          w: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          s: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          left: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.LEFT),
          right: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.RIGHT),
          up: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.UP),
          down: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.DOWN),
          space: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE),
          e: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E)
        };
        this.input.keyboard.on("keydown-SPACE", () => {
          if (this.screen === "playing" && !this.modalPaused) {
            this.callbacks?.onOpenAstrolabe();
          }
        });
        this.input.keyboard.on("keydown-E", () => {
          if (this.screen === "playing" && !this.modalPaused && this.nearbyPort) {
            this.callbacks?.onOpenPort(this.nearbyPort);
          }
        });
      }
      this.applyResponsiveZoom();
      this.resizeHandler = () => this.applyResponsiveZoom();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.syncShipVisuals();
      this.renderMinimap();
      this.callbacks?.onHudUpdate(this.getHudSnapshot());
      this.callbacks?.onReady();
    }
    applyResponsiveZoom() {
      const cam = this.cameras?.main;
      if (!cam) return;
      const minDim = Math.min(this.scale.width, this.scale.height);
      const zoom = minDim < 460 ? 0.72 : minDim < 680 ? 0.86 : 1;
      cam.setZoom(zoom);
    }
    resetVoyageState() {
      this.shipX = START_POS.x;
      this.shipY = START_POS.y;
      this.heading = START_HEADING;
      this.sailAngle = 0.28;
      this.speedKnots = 0;
      this.sailEfficiency = "Optimal";
      this.water = 100;
      this.citrus = 100;
      this.morale = 100;
      this.hull = 100;
      this.gold = 120;
      this.day = 1;
      this.dayAccumulator = 0;
      this.score = 0;
      this.sightingsCount = 0;
      this.endReason = "";
      this.latitudeLockTimer = 22;
      this.reefHitCooldown = 0;
      this.sailSfxCooldown = 0;
      this.alertCooldown = 0;
      this.modalPaused = false;
      this.manualPaused = false;
      this.wakeDots = [];
      this.currentWind = sampleWind(this.shipX, this.shipY);
      this.nearbyPort = null;
      this.inputHold = { left: false, right: false, trimIn: false, trimOut: false };
      if (this.hullSprite) {
        this.hullSprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
      }
      this.syncShipVisuals();
    }
    startVoyage() {
      this.resetVoyageState();
      this.screen = "playing";
      this.callbacks?.onHudUpdate(this.getHudSnapshot());
      this.callbacks?.onToast("Ride the NE Trade Winds SW \u2014 swing west into the Atlantic Gyre!");
    }
    setModalPaused(paused) {
      this.modalPaused = paused;
    }
    setManualPaused(paused) {
      this.manualPaused = paused;
    }
    applyAstrolabeSighting(accuracy01) {
      const perfect = accuracy01 >= 0.75;
      this.sightingsCount += 1;
      this.latitudeLockTimer = perfect ? 55 : 35;
      this.morale = Math.min(100, this.morale + (perfect ? 10 : 5));
      this.score += perfect ? 150 : 80;
      this.audio?.playSfx("astrolabeLock");
      this.callbacks?.onHudUpdate(this.getHudSnapshot());
      return { perfect, latDeg: worldYToLatitude(this.shipY) };
    }
    spendEmergencyGold() {
      if (this.screen !== "playing" || this.gold < 25) return false;
      this.gold -= 25;
      this.morale = Math.min(100, this.morale + 22);
      this.citrus = Math.min(100, this.citrus + 22);
      this.water = Math.min(100, this.water + 10);
      this.audio?.playSfx("resupply");
      this.callbacks?.onToast("Issued reserve citrus & gold bonus: +22 Morale, +22 Citrus, +10 Water!");
      this.callbacks?.onHudUpdate(this.getHudSnapshot());
      return true;
    }
    buyPortSupply(kind) {
      if (this.screen !== "playing") return false;
      if (kind === "water" && this.gold >= 20 && this.water < 100) {
        this.gold -= 20;
        this.water = Math.min(100, this.water + 40);
        this.audio?.playSfx("resupply");
        this.callbacks?.onHudUpdate(this.getHudSnapshot());
        return true;
      }
      if (kind === "citrus" && this.gold >= 25 && (this.citrus < 100 || this.morale < 100)) {
        this.gold -= 25;
        this.citrus = Math.min(100, this.citrus + 40);
        this.morale = Math.min(100, this.morale + 15);
        this.audio?.playSfx("resupply");
        this.callbacks?.onHudUpdate(this.getHudSnapshot());
        return true;
      }
      if (kind === "hull" && this.gold >= 30 && this.hull < 100) {
        this.gold -= 30;
        this.hull = Math.min(100, this.hull + 35);
        this.audio?.playSfx("resupply");
        this.callbacks?.onHudUpdate(this.getHudSnapshot());
        return true;
      }
      return false;
    }
    getHudSnapshot() {
      return {
        screen: this.screen,
        water: Math.round(this.water),
        citrus: Math.round(this.citrus),
        morale: Math.round(this.morale),
        hull: Math.round(this.hull),
        gold: Math.round(this.gold),
        day: this.day,
        speedKnots: Number(this.speedKnots.toFixed(1)),
        sailEfficiency: this.sailEfficiency,
        latitudeDeg: worldYToLatitude(this.shipY),
        latitudeLocked: this.latitudeLockTimer > 0,
        latitudeLockTimer: Math.max(0, this.latitudeLockTimer),
        zoneName: this.currentWind.zoneName,
        nearbyPort: this.nearbyPort,
        score: Math.round(this.score),
        sightingsCount: this.sightingsCount,
        endReason: this.endReason,
        bestScore: this.bestScore,
        bestDays: this.bestDays
      };
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
      this.stepSimulation(dt);
    }
    /** Deterministic simulation step (also invoked by window.game.sim) */
    stepSimulation(dt) {
      this.simTime += dt;
      this.updateStreamlines(dt);
      if (this.capeBeacon) {
        const pulse = 1 + Math.sin(this.simTime * 3.2) * 0.18;
        this.capeBeacon.setScale(pulse);
      }
      if (this.screen !== "playing" || this.modalPaused || this.manualPaused) {
        this.syncShipVisuals();
        this.renderMinimap();
        return;
      }
      let turnInput = 0;
      let trimInput = 0;
      if (this.inputHold.left || this.keys?.a.isDown || this.keys?.left.isDown) turnInput -= 1;
      if (this.inputHold.right || this.keys?.d.isDown || this.keys?.right.isDown) turnInput += 1;
      if (this.inputHold.trimIn || this.keys?.w.isDown || this.keys?.up.isDown) trimInput -= 1;
      if (this.inputHold.trimOut || this.keys?.s.isDown || this.keys?.down.isDown) trimInput += 1;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads?.[0];
      if (pad) {
        if (Math.abs(pad.axes[0] || 0) > 0.22) turnInput += pad.axes[0];
        if (Math.abs(pad.axes[1] || 0) > 0.22) trimInput += pad.axes[1];
      }
      turnInput = import_phaser.default.Math.Clamp(turnInput, -1, 1);
      trimInput = import_phaser.default.Math.Clamp(trimInput, -1, 1);
      const scurvyPenalty = this.citrus < 25 ? 0.75 : 1;
      this.heading = normalizeAngle(this.heading + turnInput * 1.48 * dt);
      if (Math.abs(trimInput) > 0.05) {
        this.sailAngle = import_phaser.default.Math.Clamp(this.sailAngle + trimInput * 1.55 * scurvyPenalty * dt, -1.22, 1.22);
        if (this.sailSfxCooldown <= 0) {
          this.audio?.playSfx("sailTrim", { volume: 0.45, jitter: 0.08 });
          this.sailSfxCooldown = 0.42;
        }
      }
      this.sailSfxCooldown = Math.max(0, this.sailSfxCooldown - dt);
      this.currentWind = sampleWind(this.shipX, this.shipY);
      const windRel = normalizeAngle(this.currentWind.angle - this.heading);
      const absWindRel = Math.abs(windRel);
      const windSide = windRel >= 0 ? 1 : -1;
      let idealSailAngle = 0;
      if (absWindRel < 0.75) {
        idealSailAngle = windSide * 0.15;
      } else if (absWindRel < 2.15) {
        idealSailAngle = -windSide * (0.35 + (absWindRel - 0.75) / 1.4 * 0.55);
      } else {
        idealSailAngle = -windSide * 0.95;
      }
      const trimError = Math.abs(this.sailAngle - idealSailAngle);
      const trimMatch = Math.max(0.32, Math.cos(Math.min(Math.PI / 2, trimError * 0.85)));
      let pointOfSailFactor = 1;
      if (this.currentWind.isDoldrums) {
        pointOfSailFactor = 0.55;
        this.sailEfficiency = "Doldrums";
      } else if (absWindRel > 2.66) {
        pointOfSailFactor = 0.18;
        this.sailEfficiency = "Luffing";
      } else if (absWindRel > 2) {
        pointOfSailFactor = 0.52 + (2.66 - absWindRel) * 0.42;
        this.sailEfficiency = trimMatch > 0.65 ? "Tacking" : "Luffing";
      } else {
        pointOfSailFactor = 0.86 + Math.sin(absWindRel / 2 * Math.PI) * 0.28;
        this.sailEfficiency = trimMatch > 0.68 ? "Optimal" : "Tacking";
      }
      const moraleFactor = this.morale < 25 ? 0.78 : 1;
      const rawSpeedKnots = Math.max(
        0.8,
        this.currentWind.strength * 9.8 * pointOfSailFactor * (0.45 + 0.55 * trimMatch) * moraleFactor
      );
      this.speedKnots = import_phaser.default.Math.Linear(this.speedKnots, rawSpeedKnots, Math.min(1, dt * 4.5));
      const worldSpeed = this.speedKnots * 10.5;
      this.shipX += Math.cos(this.heading) * worldSpeed * dt;
      this.shipY += Math.sin(this.heading) * worldSpeed * dt;
      this.shipX = import_phaser.default.Math.Clamp(this.shipX, 24, WORLD_WIDTH - 24);
      this.shipY = import_phaser.default.Math.Clamp(this.shipY, 24, WORLD_HEIGHT - 24);
      const push = resolveLandCollision(this.shipX, this.shipY, 18);
      if (push) {
        this.shipX += push.x;
        this.shipY += push.y;
        this.speedKnots *= 0.55;
      }
      this.reefHitCooldown = Math.max(0, this.reefHitCooldown - dt);
      const revealDist = this.latitudeLockTimer > 0 ? 330 : 175;
      for (const reef of this.reefs) {
        const dist = import_phaser.default.Math.Distance.Between(this.shipX, this.shipY, reef.x, reef.y);
        const targetAlpha = dist < revealDist ? import_phaser.default.Math.Clamp(1 - (dist - 85) / (revealDist - 75), 0.12, 0.96) : 0.06;
        reef.sprite.setAlpha(import_phaser.default.Math.Linear(reef.sprite.alpha, targetAlpha, Math.min(1, dt * 6)));
        if (dist < reef.radius + 14 && this.reefHitCooldown <= 0) {
          this.reefHitCooldown = 1.6;
          this.hull = Math.max(0, this.hull - 22);
          this.morale = Math.max(0, this.morale - 6);
          const ang = Math.atan2(this.shipY - reef.y, this.shipX - reef.x);
          this.shipX += Math.cos(ang) * 28;
          this.shipY += Math.sin(ang) * 28;
          this.speedKnots *= 0.35;
          this.audio?.playSfx("reefHit");
          this.cameras.main.shake(220, 8e-3);
          this.hullSprite.setTint(14235689).setTintMode(import_phaser.default.TintModes.FILL);
          this.time.delayedCall(200, () => {
            if (this.hullSprite && this.hullSprite.active) {
              this.hullSprite.clearTint().setTintMode(import_phaser.default.TintModes.MULTIPLY);
            }
          });
          this.callbacks?.onToast("Struck a hidden shallow reef! -22 Hull Integrity");
          if (this.hull <= 0) {
            this.triggerEnd(false, "Your caravel shattered on the coastal shoals and sank beneath the waves.");
            return;
          }
        }
      }
      let foundPort = null;
      for (const port of PORTS) {
        if (import_phaser.default.Math.Distance.Between(this.shipX, this.shipY, port.x, port.y) <= port.radius) {
          foundPort = port;
          break;
        }
      }
      this.nearbyPort = foundPort;
      this.latitudeLockTimer = Math.max(0, this.latitudeLockTimer - dt);
      this.alertCooldown = Math.max(0, this.alertCooldown - dt);
      const daysDelta = dt / 2.6;
      this.dayAccumulator += daysDelta;
      if (this.dayAccumulator >= 1) {
        const wholeDays = Math.floor(this.dayAccumulator);
        this.day += wholeDays;
        this.dayAccumulator -= wholeDays;
      }
      const waterDrain = (this.currentWind.isDoldrums ? 2.15 : 1.25) * daysDelta;
      const citrusDrain = 0.95 * daysDelta;
      this.water = Math.max(0, this.water - waterDrain);
      this.citrus = Math.max(0, this.citrus - citrusDrain);
      let moraleDelta = 0;
      if (this.citrus < 25) moraleDelta -= 2.3 * daysDelta;
      if (this.water < 20) moraleDelta -= 3 * daysDelta;
      if (this.currentWind.isDoldrums || this.speedKnots < 2.2) moraleDelta -= 1.2 * daysDelta;
      if (this.citrus >= 45 && this.water >= 40 && this.speedKnots >= 6.5) moraleDelta += 0.55 * daysDelta;
      this.morale = import_phaser.default.Math.Clamp(this.morale + moraleDelta, 0, 100);
      if (this.alertCooldown <= 0) {
        if (this.currentWind.isHeadwindBelt && Math.sin(this.heading) > 0.35) {
          this.callbacks?.onToast("Coastal headwinds! Swing west into the Atlantic Gyre (Volta do Mar).");
          this.alertCooldown = 14;
        } else if (this.currentWind.isDoldrums) {
          this.callbacks?.onToast("Equatorial Doldrums! Water drains faster in the calm heat.");
          this.alertCooldown = 14;
        } else if (this.citrus < 25) {
          this.callbacks?.onToast("Scurvy warning! Buy citrus at a port or spend 25 Gold for emergency rations.");
          this.alertCooldown = 12;
        }
      }
      const southProgress = Math.max(0, Math.round((this.shipY - START_POS.y) * 0.4));
      this.score = Math.max(this.score, southProgress + this.sightingsCount * 100);
      if (this.water <= 0) {
        this.triggerEnd(false, "Fresh water casks ran dry in the open Atlantic. The voyage could not continue.");
        return;
      }
      if (this.citrus <= 0) {
        this.triggerEnd(false, "Scurvy overcame the crew after Vitamin C stores were exhausted.");
        return;
      }
      if (this.morale <= 0) {
        this.triggerEnd(false, "Exhausted and demoralized, the crew mutinied and turned the caravel back for Lisbon.");
        return;
      }
      if (this.shipX >= CAPE_FINISH_X && this.shipY >= CAPE_FINISH_MIN_Y) {
        const speedBonus = Math.max(0, (120 - this.day) * 25);
        const supplyBonus = Math.round((this.water + this.citrus + this.morale + this.hull + this.gold) * 2);
        this.score += 1e3 + speedBonus + supplyBonus;
        this.triggerEnd(
          true,
          `You harnessed the Volta do Mar gyre and rounded the Cape of Good Hope in ${this.day} days!`
        );
        return;
      }
      if (this.speedKnots > 1.5 && Math.random() < dt * 16) {
        this.wakeDots.push({
          x: this.shipX - Math.cos(this.heading) * 22,
          y: this.shipY - Math.sin(this.heading) * 22,
          life: 1
        });
      }
      for (let i = this.wakeDots.length - 1; i >= 0; i--) {
        this.wakeDots[i].life -= dt * 0.9;
        if (this.wakeDots[i].life <= 0) this.wakeDots.splice(i, 1);
      }
      this.syncShipVisuals();
      this.renderMinimap();
      this.hudEmitAccum += dt;
      if (this.hudEmitAccum >= 0.12) {
        this.hudEmitAccum = 0;
        this.callbacks?.onHudUpdate(this.getHudSnapshot());
      }
    }
    triggerEnd(victory, reason) {
      this.screen = victory ? "victory" : "gameover";
      this.endReason = reason;
      this.audio?.playSfx(victory ? "victory" : "gameover");
      if (victory) {
        if (this.score > this.bestScore) this.bestScore = Math.round(this.score);
        if (this.bestDays === null || this.day < this.bestDays) this.bestDays = this.day;
      }
      const snap = this.getHudSnapshot();
      this.callbacks?.onHudUpdate(snap);
      this.callbacks?.onEndVoyage(victory, snap);
    }
    syncShipVisuals() {
      if (!this.shipContainer) return;
      this.shipContainer.setPosition(this.shipX, this.shipY);
      this.shipContainer.setRotation(this.heading + Math.PI / 2);
      const flutter = Math.sin(this.simTime * (5 + this.currentWind.strength * 4)) * 0.04;
      const billow = 0.85 + Math.min(0.35, this.speedKnots * 0.03) + flutter;
      this.mainSailSprite.setRotation(this.sailAngle);
      this.mainSailSprite.setScale(0.26, 0.26 * billow);
      this.mizzenSailSprite.setRotation(this.sailAngle * 0.9);
      this.mizzenSailSprite.setScale(0.16, 0.16 * billow);
      this.wakeGraphics.clear();
      for (const d of this.wakeDots) {
        this.wakeGraphics.fillStyle(16644070, d.life * 0.65);
        this.wakeGraphics.fillCircle(d.x, d.y, 2 + (1 - d.life) * 5);
      }
      if (this.latitudeLockTimer <= 0 && this.screen === "playing") {
        const pulseR = 46 + Math.sin(this.simTime * 3) * 4;
        this.wakeGraphics.lineStyle(2, 11022886, 0.45);
        this.wakeGraphics.strokeCircle(this.shipX, this.shipY, pulseR);
      }
      const wAng = this.currentWind.angle;
      const wColor = this.currentWind.isHeadwindBelt ? 11022886 : this.currentWind.isDoldrums ? 10390630 : 2516348;
      const ax1 = this.shipX + Math.cos(wAng) * 38;
      const ay1 = this.shipY + Math.sin(wAng) * 38;
      const ax2 = this.shipX + Math.cos(wAng) * (54 + this.currentWind.strength * 14);
      const ay2 = this.shipY + Math.sin(wAng) * (54 + this.currentWind.strength * 14);
      this.wakeGraphics.lineStyle(2.6, wColor, 0.8);
      this.wakeGraphics.lineBetween(ax1, ay1, ax2, ay2);
      this.wakeGraphics.lineBetween(
        ax2,
        ay2,
        ax2 - Math.cos(wAng - 0.5) * 9,
        ay2 - Math.sin(wAng - 0.5) * 9
      );
      this.wakeGraphics.lineBetween(
        ax2,
        ay2,
        ax2 - Math.cos(wAng + 0.5) * 9,
        ay2 - Math.sin(wAng + 0.5) * 9
      );
      const capeAng = Math.atan2(CAPE_TIP.y + 45 - this.shipY, CAPE_TIP.x + 15 - this.shipX);
      const cx = this.shipX + Math.cos(capeAng) * 66;
      const cy = this.shipY + Math.sin(capeAng) * 66;
      this.wakeGraphics.fillStyle(13934904, this.latitudeLockTimer > 0 ? 0.95 : 0.45);
      this.wakeGraphics.fillCircle(cx, cy, 4.5);
    }
    initStreamlines() {
      this.streamlines = [];
      for (let i = 0; i < 150; i++) {
        this.streamlines.push({
          x: Math.random() * WORLD_WIDTH,
          y: Math.random() * WORLD_HEIGHT,
          life: Math.random() * 2.4,
          maxLife: 1.8 + Math.random() * 1.4
        });
      }
    }
    updateStreamlines(dt) {
      if (!this.windGraphics) return;
      this.windGraphics.clear();
      const cam = this.cameras.main;
      const view = cam.worldView;
      const pad = 120;
      for (const s of this.streamlines) {
        s.life += dt;
        if (s.life >= s.maxLife || s.x < view.x - pad || s.x > view.right + pad || s.y < view.y - pad || s.y > view.bottom + pad) {
          s.x = view.x - pad * 0.5 + Math.random() * (view.width + pad);
          s.y = view.y - pad * 0.5 + Math.random() * (view.height + pad);
          s.life = 0;
          s.maxLife = 1.6 + Math.random() * 1.4;
        }
        const w = sampleWind(s.x, s.y);
        const spd = 22 + w.strength * 58;
        const nx = s.x + Math.cos(w.angle) * spd * dt;
        const ny = s.y + Math.sin(w.angle) * spd * dt;
        const fade = Math.sin(s.life / s.maxLife * Math.PI);
        const len = 16 + w.strength * 28;
        const tx = nx - Math.cos(w.angle) * len;
        const ty = ny - Math.sin(w.angle) * len;
        const color = w.isHeadwindBelt ? 11024936 : w.isDoldrums ? 10259304 : 2780549;
        const alpha = fade * (w.isDoldrums ? 0.28 : 0.52);
        this.windGraphics.lineStyle(w.isDoldrums ? 1.5 : 2.1, color, alpha);
        this.windGraphics.lineBetween(tx, ty, nx, ny);
        if (!w.isDoldrums) {
          this.windGraphics.lineBetween(
            nx,
            ny,
            nx - Math.cos(w.angle - 0.55) * 6,
            ny - Math.sin(w.angle - 0.55) * 6
          );
          this.windGraphics.lineBetween(
            nx,
            ny,
            nx - Math.cos(w.angle + 0.55) * 6,
            ny - Math.sin(w.angle + 0.55) * 6
          );
        }
        s.x = nx;
        s.y = ny;
      }
    }
    renderMinimap() {
      if (!this.minimapGraphics) return;
      this.minimapGraphics.clear();
      if (this.screen !== "playing") return;
      const sw = this.scale.width;
      const sh = this.scale.height;
      if (sh < 360) return;
      const mapW = sw < 700 ? 78 : 108;
      const mapH = Math.round(mapW * (WORLD_HEIGHT / WORLD_WIDTH));
      const mx = sw - mapW - 14;
      const my = sh < 500 ? 58 : 68;
      this.minimapGraphics.fillStyle(16050123, 0.88);
      this.minimapGraphics.fillRoundedRect(mx - 4, my - 4, mapW + 8, mapH + 8, 6);
      this.minimapGraphics.lineStyle(2, 8017177, 0.92);
      this.minimapGraphics.strokeRoundedRect(mx - 4, my - 4, mapW + 8, mapH + 8, 6);
      const sx = mapW / WORLD_WIDTH;
      const sy = mapH / WORLD_HEIGHT;
      this.minimapGraphics.fillStyle(13217146, 0.95);
      for (const poly of LAND_POLYGONS) {
        this.minimapGraphics.beginPath();
        poly.points.forEach((p, idx) => {
          const px = mx + p.x * sx;
          const py = my + p.y * sy;
          if (idx === 0) this.minimapGraphics.moveTo(px, py);
          else this.minimapGraphics.lineTo(px, py);
        });
        this.minimapGraphics.closePath();
        this.minimapGraphics.fillPath();
      }
      this.minimapGraphics.fillStyle(2975358, 0.9);
      for (const port of PORTS) {
        this.minimapGraphics.fillCircle(mx + port.x * sx, my + port.y * sy, 2.2);
      }
      this.minimapGraphics.fillStyle(11022886, 1);
      this.minimapGraphics.fillCircle(mx + (CAPE_TIP.x + 15) * sx, my + (CAPE_TIP.y + 45) * sy, 3.6);
      this.minimapGraphics.fillStyle(13934904, 1);
      this.minimapGraphics.lineStyle(1.4, 2825490, 1);
      this.minimapGraphics.fillCircle(mx + this.shipX * sx, my + this.shipY * sy, 3.8);
      this.minimapGraphics.strokeCircle(mx + this.shipX * sx, my + this.shipY * sy, 3.8);
    }
  };

  // src/uiController.ts
  var UIController = class {
    scene;
    audio;
    // Overlays
    titleOverlay = document.getElementById("title-overlay");
    hudOverlay = document.getElementById("hud-overlay");
    astroOverlay = document.getElementById("astrolabe-overlay");
    portOverlay = document.getElementById("port-overlay");
    endOverlay = document.getElementById("end-overlay");
    // Title controls
    btnStart = document.getElementById("btn-start");
    bestRecordBadge = document.getElementById("best-record-badge");
    // HUD meters & readouts
    chipWater = document.getElementById("chip-water");
    chipCitrus = document.getElementById("chip-citrus");
    chipMorale = document.getElementById("chip-morale");
    chipHull = document.getElementById("chip-hull");
    barWater = document.getElementById("bar-water");
    barCitrus = document.getElementById("bar-citrus");
    barMorale = document.getElementById("bar-morale");
    barHull = document.getElementById("bar-hull");
    valWater = document.getElementById("val-water");
    valCitrus = document.getElementById("val-citrus");
    valMorale = document.getElementById("val-morale");
    valHull = document.getElementById("val-hull");
    valGold = document.getElementById("val-gold");
    valDay = document.getElementById("val-day");
    pillLat = document.getElementById("pill-lat");
    valLat = document.getElementById("val-lat");
    valZone = document.getElementById("val-zone");
    valSpeed = document.getElementById("val-speed");
    valTrim = document.getElementById("val-trim");
    hudToast = document.getElementById("hud-toast");
    // HUD action buttons
    btnMute = document.getElementById("btn-mute");
    btnPort = document.getElementById("btn-port");
    btnStbd = document.getElementById("btn-stbd");
    btnTrimIn = document.getElementById("btn-trim-in");
    btnTrimOut = document.getElementById("btn-trim-out");
    btnAstrolabe = document.getElementById("btn-astrolabe");
    btnEmergency = document.getElementById("btn-emergency");
    btnDock = document.getElementById("btn-dock");
    // Astrolabe modal elements
    astroHorizon = document.getElementById("astro-horizon");
    astroTarget = document.getElementById("astro-target");
    astroAlidade = document.getElementById("astro-alidade");
    astroSlider = document.getElementById("astro-slider");
    btnAstroLock = document.getElementById("btn-astro-lock");
    btnAstroCancel = document.getElementById("btn-astro-cancel");
    // Port modal elements
    portName = document.getElementById("port-name");
    portDesc = document.getElementById("port-desc");
    portGold = document.getElementById("port-gold");
    btnBuyWater = document.getElementById("btn-buy-water");
    btnBuyCitrus = document.getElementById("btn-buy-citrus");
    btnBuyHull = document.getElementById("btn-buy-hull");
    btnPortLeave = document.getElementById("btn-port-leave");
    // End modal elements
    endTag = document.getElementById("end-tag");
    endTitle = document.getElementById("end-title");
    endReason = document.getElementById("end-reason");
    endStats = document.getElementById("end-stats");
    btnRestart = document.getElementById("btn-restart");
    // Astrolabe mini-mechanic state
    astroOpen = false;
    astroRafId = 0;
    astroBaseTargetDeg = -28;
    astroAlidadeDeg = 0;
    astroRollPhase = 0;
    astroKeys = { up: false, down: false };
    portOpen = false;
    toastTimeout = null;
    sceneReady = false;
    constructor(scene, audio) {
      this.scene = scene;
      this.audio = audio;
      this.bindEvents();
    }
    setSceneReady(bestScore, bestDays) {
      this.sceneReady = true;
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Set Sail";
      this.updateBestBadge(bestScore, bestDays);
    }
    updateBestBadge(bestScore, bestDays) {
      if (bestScore > 0) {
        const daysTxt = bestDays !== null ? ` \xB7 Fastest: ${bestDays} Days` : "";
        this.bestRecordBadge.textContent = `Best Voyage Score: ${bestScore}${daysTxt}`;
        this.bestRecordBadge.classList.remove("hidden");
      } else {
        this.bestRecordBadge.classList.add("hidden");
      }
    }
    bindEvents() {
      this.btnStart.addEventListener("click", () => {
        if (!this.sceneReady) return;
        this.handleStartVoyage();
      });
      this.btnRestart.addEventListener("click", () => {
        this.audio.playSfx("uiClick");
        this.handleStartVoyage();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.bindHoldButton(this.btnPort, "left");
      this.bindHoldButton(this.btnStbd, "right");
      this.bindHoldButton(this.btnTrimIn, "trimIn");
      this.bindHoldButton(this.btnTrimOut, "trimOut");
      this.btnAstrolabe.addEventListener("click", () => {
        if (this.scene.screen === "playing" && !this.astroOpen && !this.portOpen) {
          this.openAstrolabe();
        }
      });
      this.btnEmergency.addEventListener("click", () => {
        if (this.scene.screen === "playing") {
          if (!this.scene.spendEmergencyGold()) {
            this.showToast("Need 25 Gold Ducats for emergency rations!");
          }
        }
      });
      this.btnDock.addEventListener("click", () => {
        const snap = this.scene.getHudSnapshot();
        if (snap.nearbyPort && !this.portOpen && !this.astroOpen) {
          this.openPort(snap.nearbyPort);
        }
      });
      this.astroSlider.addEventListener("input", () => {
        this.astroAlidadeDeg = parseFloat(this.astroSlider.value);
      });
      this.btnAstroLock.addEventListener("click", () => this.lockAstrolabe());
      this.btnAstroCancel.addEventListener("click", () => this.closeAstrolabe());
      this.btnBuyWater.addEventListener("click", () => {
        if (this.scene.buyPortSupply("water")) this.refreshPortModal();
      });
      this.btnBuyCitrus.addEventListener("click", () => {
        if (this.scene.buyPortSupply("citrus")) this.refreshPortModal();
      });
      this.btnBuyHull.addEventListener("click", () => {
        if (this.scene.buyPortSupply("hull")) this.refreshPortModal();
      });
      this.btnPortLeave.addEventListener("click", () => this.closePort());
      window.addEventListener("keydown", (e) => {
        if (this.astroOpen) {
          if (e.code === "KeyW" || e.code === "ArrowUp" || e.code === "KeyA" || e.code === "ArrowLeft") {
            this.astroKeys.up = true;
          }
          if (e.code === "KeyS" || e.code === "ArrowDown" || e.code === "KeyD" || e.code === "ArrowRight") {
            this.astroKeys.down = true;
          }
          if (e.code === "Space" || e.code === "Enter") {
            e.preventDefault();
            this.lockAstrolabe();
          }
          if (e.code === "Escape") {
            this.closeAstrolabe();
          }
          return;
        }
        if (this.portOpen) {
          if (e.code === "Escape" || e.code === "KeyE") {
            this.closePort();
          }
          return;
        }
        if (this.scene.screen === "title" && this.sceneReady && (e.code === "Enter" || e.code === "Space")) {
          e.preventDefault();
          this.handleStartVoyage();
        } else if ((this.scene.screen === "gameover" || this.scene.screen === "victory") && (e.code === "Enter" || e.code === "Space")) {
          e.preventDefault();
          this.handleStartVoyage();
        }
      });
      window.addEventListener("keyup", (e) => {
        if (e.code === "KeyW" || e.code === "ArrowUp" || e.code === "KeyA" || e.code === "ArrowLeft") {
          this.astroKeys.up = false;
        }
        if (e.code === "KeyS" || e.code === "ArrowDown" || e.code === "KeyD" || e.code === "ArrowRight") {
          this.astroKeys.down = false;
        }
      });
    }
    bindHoldButton(btn, key) {
      const down = (e) => {
        e.preventDefault();
        this.scene.inputHold[key] = true;
        btn.classList.add("pressed");
      };
      const up = () => {
        this.scene.inputHold[key] = false;
        btn.classList.remove("pressed");
      };
      btn.addEventListener("pointerdown", down);
      btn.addEventListener("pointerup", up);
      btn.addEventListener("pointerleave", up);
      btn.addEventListener("pointercancel", up);
    }
    handleStartVoyage() {
      void this.audio.unlockAndStartBgm();
      this.audio.playSfx("uiClick");
      this.titleOverlay.classList.add("hidden");
      this.endOverlay.classList.add("hidden");
      this.astroOverlay.classList.add("hidden");
      this.portOverlay.classList.add("hidden");
      this.hudOverlay.classList.remove("hidden");
      this.astroOpen = false;
      this.portOpen = false;
      this.scene.startVoyage();
    }
    updateHud(snap) {
      this.barWater.style.width = `${snap.water}%`;
      this.barCitrus.style.width = `${snap.citrus}%`;
      this.barMorale.style.width = `${snap.morale}%`;
      this.barHull.style.width = `${snap.hull}%`;
      this.valWater.textContent = String(snap.water);
      this.valCitrus.textContent = String(snap.citrus);
      this.valMorale.textContent = String(snap.morale);
      this.valHull.textContent = String(snap.hull);
      this.valGold.textContent = String(snap.gold);
      this.valDay.textContent = String(snap.day);
      this.chipWater.classList.toggle("danger", snap.water < 25);
      this.chipCitrus.classList.toggle("danger", snap.citrus < 25);
      this.chipMorale.classList.toggle("danger", snap.morale < 25);
      this.chipHull.classList.toggle("danger", snap.hull < 35);
      if (snap.latitudeLocked) {
        this.valLat.textContent = formatLatitude(snap.latitudeDeg);
        this.pillLat.classList.add("locked");
        this.pillLat.classList.remove("uncertain");
        this.btnAstrolabe.classList.remove("pulse");
      } else {
        const approx = Math.round(snap.latitudeDeg / 5) * 5;
        this.valLat.textContent = `~${Math.abs(approx)}\xB0${approx >= 0 ? "N" : "S"}?`;
        this.pillLat.classList.add("uncertain");
        this.pillLat.classList.remove("locked");
        this.btnAstrolabe.classList.add("pulse");
      }
      this.valZone.textContent = snap.zoneName;
      this.valSpeed.textContent = `${snap.speedKnots.toFixed(1)} kt`;
      this.valTrim.textContent = snap.sailEfficiency;
      this.valTrim.className = "gauge-badge";
      if (snap.sailEfficiency === "Tacking") this.valTrim.classList.add("warn");
      if (snap.sailEfficiency === "Luffing" || snap.sailEfficiency === "Doldrums") this.valTrim.classList.add("bad");
      const needsRation = (snap.morale < 45 || snap.citrus < 35) && snap.gold >= 25;
      this.btnEmergency.classList.toggle("urgent", needsRation);
      this.btnEmergency.disabled = snap.gold < 25;
      if (snap.nearbyPort) {
        this.btnDock.classList.remove("hidden");
        this.btnDock.textContent = `\u2693 Dock: ${snap.nearbyPort.name.split(",")[0]}`;
      } else {
        this.btnDock.classList.add("hidden");
      }
    }
    showToast(msg) {
      this.hudToast.textContent = msg;
      this.hudToast.classList.remove("hidden");
      if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
      this.toastTimeout = window.setTimeout(() => {
        this.hudToast.classList.add("hidden");
      }, 3600);
    }
    openAstrolabe() {
      if (this.astroOpen || this.portOpen || this.scene.screen !== "playing") return;
      this.astroOpen = true;
      this.scene.setModalPaused(true);
      this.audio.playSfx("astrolabeChime");
      this.hudOverlay.classList.add("hidden");
      this.hudToast.classList.add("hidden");
      const snap = this.scene.getHudSnapshot();
      this.astroBaseTargetDeg = Math.max(-56, Math.min(48, -snap.latitudeDeg * 1.15 - 8));
      this.astroAlidadeDeg = this.astroBaseTargetDeg > 0 ? -38 : 38;
      this.astroSlider.value = String(Math.round(this.astroAlidadeDeg));
      this.astroRollPhase = 0;
      this.astroOverlay.classList.remove("hidden");
      this.tickAstrolabe();
    }
    tickAstrolabe = () => {
      if (!this.astroOpen) return;
      this.astroRollPhase += 0.032;
      if (this.astroKeys.up) this.astroAlidadeDeg = Math.max(-70, this.astroAlidadeDeg - 1.6);
      if (this.astroKeys.down) this.astroAlidadeDeg = Math.min(70, this.astroAlidadeDeg + 1.6);
      this.astroSlider.value = String(this.astroAlidadeDeg.toFixed(1));
      const rollDeg = Math.sin(this.astroRollPhase) * 9.5;
      const apparentTargetDeg = this.astroBaseTargetDeg + rollDeg * 0.65;
      this.astroHorizon.style.transform = `rotate(${rollDeg.toFixed(2)}deg)`;
      this.astroTarget.style.transform = `rotate(${apparentTargetDeg.toFixed(2)}deg)`;
      this.astroAlidade.style.transform = `rotate(${this.astroAlidadeDeg.toFixed(2)}deg)`;
      this.astroRafId = window.requestAnimationFrame(this.tickAstrolabe);
    };
    lockAstrolabe() {
      if (!this.astroOpen) return;
      const rollDeg = Math.sin(this.astroRollPhase) * 9.5;
      const apparentTargetDeg = this.astroBaseTargetDeg + rollDeg * 0.65;
      const diff = Math.abs(this.astroAlidadeDeg - apparentTargetDeg);
      const accuracy = Math.max(0, 1 - diff / 26);
      const res = this.scene.applyAstrolabeSighting(accuracy);
      this.closeAstrolabe();
      const label = res.perfect ? "Exact Latitude Locked!" : "Latitude Sighted!";
      this.showToast(`${label} ${formatLatitude(res.latDeg)} \u2014 Hidden reefs revealed!`);
    }
    closeAstrolabe() {
      this.astroOpen = false;
      window.cancelAnimationFrame(this.astroRafId);
      this.astroKeys.up = false;
      this.astroKeys.down = false;
      this.astroOverlay.classList.add("hidden");
      if (this.scene.screen === "playing") {
        this.hudOverlay.classList.remove("hidden");
      }
      this.scene.setModalPaused(false);
    }
    openPort(port) {
      if (this.portOpen || this.astroOpen || this.scene.screen !== "playing") return;
      this.portOpen = true;
      this.scene.setModalPaused(true);
      this.audio.playSfx("uiClick");
      this.hudOverlay.classList.add("hidden");
      this.hudToast.classList.add("hidden");
      this.portName.textContent = port.name;
      this.portDesc.textContent = port.desc;
      this.refreshPortModal();
      this.portOverlay.classList.remove("hidden");
    }
    refreshPortModal() {
      const snap = this.scene.getHudSnapshot();
      this.portGold.textContent = String(snap.gold);
      this.btnBuyWater.disabled = snap.gold < 20 || snap.water >= 100;
      this.btnBuyCitrus.disabled = snap.gold < 25 || snap.citrus >= 100 && snap.morale >= 100;
      this.btnBuyHull.disabled = snap.gold < 30 || snap.hull >= 100;
    }
    closePort() {
      this.portOpen = false;
      this.portOverlay.classList.add("hidden");
      if (this.scene.screen === "playing") {
        this.hudOverlay.classList.remove("hidden");
      }
      this.scene.setModalPaused(false);
      this.audio.playSfx("uiClick");
    }
    showEndScreen(victory, snap) {
      this.astroOpen = false;
      this.portOpen = false;
      window.cancelAnimationFrame(this.astroRafId);
      this.astroOverlay.classList.add("hidden");
      this.portOverlay.classList.add("hidden");
      this.hudOverlay.classList.add("hidden");
      this.endTag.textContent = victory ? "VOYAGE TRIUMPH \xB7 1488" : "VOYAGE LOST AT SEA";
      this.endTitle.textContent = victory ? "Cape of Good Hope Rounded!" : "Expedition Failed";
      this.endReason.textContent = snap.endReason;
      this.endStats.innerHTML = `
      <div class="end-stat-box"><span class="k">Voyage Days</span><span class="v">${snap.day} Days</span></div>
      <div class="end-stat-box"><span class="k">Final Score</span><span class="v">${snap.score}</span></div>
      <div class="end-stat-box"><span class="k">Astrolabe Sightings</span><span class="v">${snap.sightingsCount}</span></div>
      <div class="end-stat-box"><span class="k">Best Score</span><span class="v">${snap.bestScore}</span></div>
    `;
      this.endOverlay.classList.remove("hidden");
    }
  };

  // src/main.ts
  var SAVE_KEY = "astrolabe_trade_winds_record_v1";
  var DEFAULT_RECORD = {
    schemaVersion: 1,
    bestScore: 0,
    bestDays: null,
    victories: 0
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
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f?.u0 === 0 && f?.v0 === 1 && f?.u1 === 1 && f?.v1 === 0;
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
    if (document.fonts && document.fonts.ready) {
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise((resolve) => window.setTimeout(resolve, 1200))
        ]);
      } catch {
      }
    }
    const rawRecord = await loadState(SAVE_KEY, DEFAULT_RECORD);
    const record = {
      schemaVersion: 1,
      bestScore: Number.isFinite(rawRecord?.bestScore) ? rawRecord.bestScore : 0,
      bestDays: Number.isFinite(rawRecord?.bestDays) ? rawRecord.bestDays : null,
      victories: Number.isFinite(rawRecord?.victories) ? rawRecord.victories : 0
    };
    const audio = new VoyageAudio();
    const scene = new VoyageScene();
    const ui = new UIController(scene, audio);
    scene.configure(
      audio,
      {
        onReady: () => {
          ui.setSceneReady(record.bestScore, record.bestDays);
        },
        onHudUpdate: (snap) => ui.updateHud(snap),
        onToast: (msg) => ui.showToast(msg),
        onOpenAstrolabe: () => ui.openAstrolabe(),
        onOpenPort: (port) => ui.openPort(port),
        onEndVoyage: (victory, snap) => {
          if (victory) {
            record.victories += 1;
            record.bestScore = Math.max(record.bestScore, snap.score);
            record.bestDays = record.bestDays === null ? snap.day : Math.min(record.bestDays, snap.day);
            void saveState(SAVE_KEY, record);
          }
          ui.showEndScreen(victory, snap);
        }
      },
      record.bestScore,
      record.bestDays
    );
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#dfd2b5",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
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
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      scene.setManualPaused(true);
    });
    game.canvas?.addEventListener("webglcontextrestored", () => {
      scene.setManualPaused(false);
    });
    window.game = {
      get state() {
        const snap = scene.getHudSnapshot();
        return {
          screen: snap.screen === "victory" ? "gameover" : snap.screen,
          score: snap.score,
          lives: Math.ceil(snap.hull / 25),
          player: {
            x: Math.round(scene.shipX),
            y: Math.round(scene.shipY),
            heading: Number(scene.heading.toFixed(3)),
            sailAngle: Number(scene.sailAngle.toFixed(3)),
            speedKnots: snap.speedKnots,
            water: snap.water,
            citrus: snap.citrus,
            morale: snap.morale,
            hull: snap.hull,
            gold: snap.gold,
            day: snap.day,
            latitudeDeg: Number(snap.latitudeDeg.toFixed(2)),
            latitudeLocked: snap.latitudeLocked
          }
        };
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds / (1 / 60)));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          scene.stepSimulation(dt);
        }
      },
      pause() {
        scene.setManualPaused(true);
      },
      resume() {
        scene.setManualPaused(false);
      },
      startVoyage() {
        ui.handleStartVoyage();
      },
      restartVoyage() {
        ui.handleStartVoyage();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWdDWmdpZS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW9NYW5hZ2VyLnRzIiwgIi4uL3NyYy9zY2VuZXMvVm95YWdlU2NlbmUudHMiLCAiLi4vc3JjL21hcERhdGEudHMiLCAiLi4vc3JjL2NoYXJ0UmVuZGVyZXIudHMiLCAiLi4vc3JjL3VpQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgVm95YWdlQXVkaW8gfSBmcm9tICcuL2F1ZGlvTWFuYWdlcic7XG5pbXBvcnQgeyBWb3lhZ2VTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1ZveWFnZVNjZW5lJztcbmltcG9ydCB7IFVJQ29udHJvbGxlciB9IGZyb20gJy4vdWlDb250cm9sbGVyJztcbmltcG9ydCB0eXBlIHsgU2F2ZVJlY29yZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTQVZFX0tFWSA9ICdhc3Ryb2xhYmVfdHJhZGVfd2luZHNfcmVjb3JkX3YxJztcbmNvbnN0IERFRkFVTFRfUkVDT1JEOiBTYXZlUmVjb3JkID0ge1xuICBzY2hlbWFWZXJzaW9uOiAxLFxuICBiZXN0U2NvcmU6IDAsXG4gIGJlc3REYXlzOiBudWxsLFxuICB2aWN0b3JpZXM6IDAsXG59O1xuXG4vKipcbiAqIFBoYXNlciA0IFRpbGVTcHJpdGUgaGFyZHdhcmUtcmVwZWF0IFVWIHBhdGNoIHNvIHRyaWxpbmVhciBtaXBtYXBwaW5nXG4gKiBkb2VzIG5vdCBmbGFzaCAxLTJweCBzZWFtcyBhY3Jvc3MgdGlsZWQgb2NlYW4gcGFyY2htZW50IGJvcmRlcnMuXG4gKi9cbmZ1bmN0aW9uIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lOiBQaGFzZXIuR2FtZSk6IHZvaWQge1xuICBjb25zdCBub2RlcyA9IChnYW1lLnJlbmRlcmVyIGFzIHVua25vd24gYXMgeyByZW5kZXJOb2Rlcz86IHsgZ2V0Tm9kZT86IChrOiBzdHJpbmcpID0+IFJlY29yZDxzdHJpbmcsIHVua25vd24+IH0gfSlcbiAgICA/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJykgYXNcbiAgICB8IHsgX3JlbmRlck9wdGlvbnM6IHsgd3JhcEZyYW1lOiBib29sZWFuIH0gfVxuICAgIHwgdW5kZWZpbmVkO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpIGFzXG4gICAgfCB7XG4gICAgICAgIF9od1JlcGVhdFBhdGNoZWQ/OiBib29sZWFuO1xuICAgICAgICBydW46IChjdHg6IHVua25vd24sIGdvOiB7IGlzQ3JvcHBlZD86IGJvb2xlYW4gfSwgZWw6IHVua25vd24pID0+IHZvaWQ7XG4gICAgICAgIGZyYW1lPzoge1xuICAgICAgICAgIHUwOiBudW1iZXI7XG4gICAgICAgICAgdjA6IG51bWJlcjtcbiAgICAgICAgICB1MTogbnVtYmVyO1xuICAgICAgICAgIHYxOiBudW1iZXI7XG4gICAgICAgICAgc291cmNlPzogeyBnbFRleHR1cmU/OiB7IHdyYXBTOiBudW1iZXI7IHdyYXBUOiBudW1iZXIgfSB9O1xuICAgICAgICB9O1xuICAgICAgICB1dk1hdHJpeDogeyBxdWFkOiBudW1iZXJbXSB9O1xuICAgICAgfVxuICAgIHwgdW5kZWZpbmVkO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCkgcmV0dXJuO1xuICB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkID0gdHJ1ZTtcbiAgY29uc3Qgb3JpZ1J1biA9IHRleHR1cmVyLnJ1bjtcbiAgdGV4dHVyZXIucnVuID0gZnVuY3Rpb24gKGN0eCwgZ28sIGVsKSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmPy51MCA9PT0gMCAmJlxuICAgICAgZj8udjAgPT09IDEgJiZcbiAgICAgIGY/LnUxID09PSAxICYmXG4gICAgICBmPy52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIC8vIFdhaXQgZm9yIFNwZWN0cmFsIE9GTCBmb250cyBiZWZvcmUgcmVuZGVyaW5nIGNhbnZhcyBjYXJ0b2dyYXBoaWMgdGV4dFxuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgUHJvbWlzZS5yYWNlKFtcbiAgICAgICAgZG9jdW1lbnQuZm9udHMucmVhZHksXG4gICAgICAgIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB3aW5kb3cuc2V0VGltZW91dChyZXNvbHZlLCAxMjAwKSksXG4gICAgICBdKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IHJlYWRpbmVzcyByZWplY3RzXG4gICAgfVxuICB9XG5cbiAgY29uc3QgcmF3UmVjb3JkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVSZWNvcmQ+KFNBVkVfS0VZLCBERUZBVUxUX1JFQ09SRCk7XG4gIGNvbnN0IHJlY29yZDogU2F2ZVJlY29yZCA9IHtcbiAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgIGJlc3RTY29yZTogTnVtYmVyLmlzRmluaXRlKHJhd1JlY29yZD8uYmVzdFNjb3JlKSA/IHJhd1JlY29yZC5iZXN0U2NvcmUgOiAwLFxuICAgIGJlc3REYXlzOiBOdW1iZXIuaXNGaW5pdGUocmF3UmVjb3JkPy5iZXN0RGF5cykgPyByYXdSZWNvcmQuYmVzdERheXMgOiBudWxsLFxuICAgIHZpY3RvcmllczogTnVtYmVyLmlzRmluaXRlKHJhd1JlY29yZD8udmljdG9yaWVzKSA/IHJhd1JlY29yZC52aWN0b3JpZXMgOiAwLFxuICB9O1xuXG4gIGNvbnN0IGF1ZGlvID0gbmV3IFZveWFnZUF1ZGlvKCk7XG4gIGNvbnN0IHNjZW5lID0gbmV3IFZveWFnZVNjZW5lKCk7XG4gIGNvbnN0IHVpID0gbmV3IFVJQ29udHJvbGxlcihzY2VuZSwgYXVkaW8pO1xuXG4gIHNjZW5lLmNvbmZpZ3VyZShcbiAgICBhdWRpbyxcbiAgICB7XG4gICAgICBvblJlYWR5OiAoKSA9PiB7XG4gICAgICAgIHVpLnNldFNjZW5lUmVhZHkocmVjb3JkLmJlc3RTY29yZSwgcmVjb3JkLmJlc3REYXlzKTtcbiAgICAgIH0sXG4gICAgICBvbkh1ZFVwZGF0ZTogKHNuYXApID0+IHVpLnVwZGF0ZUh1ZChzbmFwKSxcbiAgICAgIG9uVG9hc3Q6IChtc2cpID0+IHVpLnNob3dUb2FzdChtc2cpLFxuICAgICAgb25PcGVuQXN0cm9sYWJlOiAoKSA9PiB1aS5vcGVuQXN0cm9sYWJlKCksXG4gICAgICBvbk9wZW5Qb3J0OiAocG9ydCkgPT4gdWkub3BlblBvcnQocG9ydCksXG4gICAgICBvbkVuZFZveWFnZTogKHZpY3RvcnksIHNuYXApID0+IHtcbiAgICAgICAgaWYgKHZpY3RvcnkpIHtcbiAgICAgICAgICByZWNvcmQudmljdG9yaWVzICs9IDE7XG4gICAgICAgICAgcmVjb3JkLmJlc3RTY29yZSA9IE1hdGgubWF4KHJlY29yZC5iZXN0U2NvcmUsIHNuYXAuc2NvcmUpO1xuICAgICAgICAgIHJlY29yZC5iZXN0RGF5cyA9IHJlY29yZC5iZXN0RGF5cyA9PT0gbnVsbCA/IHNuYXAuZGF5IDogTWF0aC5taW4ocmVjb3JkLmJlc3REYXlzLCBzbmFwLmRheSk7XG4gICAgICAgICAgdm9pZCBzYXZlU3RhdGUoU0FWRV9LRVksIHJlY29yZCk7XG4gICAgICAgIH1cbiAgICAgICAgdWkuc2hvd0VuZFNjcmVlbih2aWN0b3J5LCBzbmFwKTtcbiAgICAgIH0sXG4gICAgfSxcbiAgICByZWNvcmQuYmVzdFNjb3JlLFxuICAgIHJlY29yZC5iZXN0RGF5cyxcbiAgKTtcblxuICBjb25zdCBnYW1lID0gbmV3IFBoYXNlci5HYW1lKHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2RmZDJiNScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0LFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIHNjZW5lLnNldE1hbnVhbFBhdXNlZCh0cnVlKTtcbiAgfSk7XG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRyZXN0b3JlZCcsICgpID0+IHtcbiAgICBzY2VuZS5zZXRNYW51YWxQYXVzZWQoZmFsc2UpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBkZWJ1ZyAmIHBsYXl0ZXN0IGhhbmRsZVxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzbmFwID0gc2NlbmUuZ2V0SHVkU25hcHNob3QoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc25hcC5zY3JlZW4gPT09ICd2aWN0b3J5JyA/ICdnYW1lb3ZlcicgOiBzbmFwLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHNuYXAuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBNYXRoLmNlaWwoc25hcC5odWxsIC8gMjUpLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICB4OiBNYXRoLnJvdW5kKHNjZW5lLnNoaXBYKSxcbiAgICAgICAgICB5OiBNYXRoLnJvdW5kKHNjZW5lLnNoaXBZKSxcbiAgICAgICAgICBoZWFkaW5nOiBOdW1iZXIoc2NlbmUuaGVhZGluZy50b0ZpeGVkKDMpKSxcbiAgICAgICAgICBzYWlsQW5nbGU6IE51bWJlcihzY2VuZS5zYWlsQW5nbGUudG9GaXhlZCgzKSksXG4gICAgICAgICAgc3BlZWRLbm90czogc25hcC5zcGVlZEtub3RzLFxuICAgICAgICAgIHdhdGVyOiBzbmFwLndhdGVyLFxuICAgICAgICAgIGNpdHJ1czogc25hcC5jaXRydXMsXG4gICAgICAgICAgbW9yYWxlOiBzbmFwLm1vcmFsZSxcbiAgICAgICAgICBodWxsOiBzbmFwLmh1bGwsXG4gICAgICAgICAgZ29sZDogc25hcC5nb2xkLFxuICAgICAgICAgIGRheTogc25hcC5kYXksXG4gICAgICAgICAgbGF0aXR1ZGVEZWc6IE51bWJlcihzbmFwLmxhdGl0dWRlRGVnLnRvRml4ZWQoMikpLFxuICAgICAgICAgIGxhdGl0dWRlTG9ja2VkOiBzbmFwLmxhdGl0dWRlTG9ja2VkLFxuICAgICAgICB9LFxuICAgICAgfTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChzZWNvbmRzIC8gKDEgLyA2MCkpKTtcbiAgICAgIGNvbnN0IGR0ID0gc2Vjb25kcyAvIHN0ZXBzO1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgIHNjZW5lLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2NlbmUuc2V0TWFudWFsUGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2NlbmUuc2V0TWFudWFsUGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0Vm95YWdlKCkge1xuICAgICAgdWkuaGFuZGxlU3RhcnRWb3lhZ2UoKTtcbiAgICB9LFxuICAgIHJlc3RhcnRWb3lhZ2UoKSB7XG4gICAgICB1aS5oYW5kbGVTdGFydFZveWFnZSgpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgVFJBQ0tTOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3ZveWFnZS5tcDMnLFxuICBzYWlsVHJpbTogJ2Fzc2V0cy9hdWRpby9zZnhfc2FpbF90cmltLndhdicsXG4gIGFzdHJvbGFiZUNoaW1lOiAnYXNzZXRzL2F1ZGlvL3NmeF9hc3Ryb2xhYmVfY2hpbWUud2F2JyxcbiAgYXN0cm9sYWJlTG9jazogJ2Fzc2V0cy9hdWRpby9zZnhfYXN0cm9sYWJlX2xvY2sud2F2JyxcbiAgcmVlZkhpdDogJ2Fzc2V0cy9hdWRpby9zZnhfcmVlZl9oaXQud2F2JyxcbiAgcmVzdXBwbHk6ICdhc3NldHMvYXVkaW8vc2Z4X3Jlc3VwcGx5LndhdicsXG4gIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2JyxcbiAgZ2FtZW92ZXI6ICdhc3NldHMvYXVkaW8vc2Z4X2dhbWVvdmVyLndhdicsXG4gIHVpQ2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3VpX2NsaWNrLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgVm95YWdlQXVkaW8ge1xuICBwcml2YXRlIG1ncjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1nciA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC40MixcbiAgICAgIHNmeFZvbHVtZTogMC43MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYXN0cm9sYWJlX3RyYWRlX3dpbmRzX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyB1bmxvY2tBbmRTdGFydEJnbSgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgdGhpcy5tZ3IudW5sb2NrKCk7XG4gICAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgICAgYXdhaXQgdGhpcy5tZ3IubG9hZChUUkFDS1MpO1xuICAgICAgfVxuICAgICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5tZ3IucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuNDIsIGZhZGVNczogNjAwIH0pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGF1ZGlvIHVubG9jayBlcnJvcnMgaW4gaGVhZGxlc3MgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG5cbiAgcGxheVNmeChrZXk6IGtleW9mIHR5cGVvZiBUUkFDS1MsIG9wdHM/OiB7IHZvbHVtZT86IG51bWJlcjsgcmF0ZT86IG51bWJlcjsgaml0dGVyPzogbnVtYmVyOyBtaW5HYXBNcz86IG51bWJlciB9KTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICB0aGlzLm1nci5wbGF5U2Z4KGtleSwgb3B0cyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTYWZlIGZhbGxiYWNrXG4gICAgfVxuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBuZXh0ID0gIXRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgICB0aGlzLm1nci5zZXRNdXRlZChuZXh0KTtcbiAgICByZXR1cm4gbmV4dDtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWdyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7XG4gIENBUEVfRklOSVNIX01JTl9ZLFxuICBDQVBFX0ZJTklTSF9YLFxuICBDQVBFX1RJUCxcbiAgQ09NUEFTU19ST1NFUyxcbiAgTEFORF9QT0xZR09OUyxcbiAgUE9SVFMsXG4gIFJFRUZTLFxuICByZXNvbHZlTGFuZENvbGxpc2lvbixcbiAgc2FtcGxlV2luZCxcbiAgU1RBUlRfSEVBRElORyxcbiAgU1RBUlRfUE9TLFxuICBXT1JMRF9IRUlHSFQsXG4gIFdPUkxEX1dJRFRILFxuICB3b3JsZFlUb0xhdGl0dWRlLFxufSBmcm9tICcuLi9tYXBEYXRhJztcbmltcG9ydCB7IENIQVJUX1RFWFRVUkVfS0VZLCBlbnN1cmVQb3J0b2xhbkNoYXJ0VGV4dHVyZSB9IGZyb20gJy4uL2NoYXJ0UmVuZGVyZXInO1xuaW1wb3J0IHR5cGUgeyBWb3lhZ2VBdWRpbyB9IGZyb20gJy4uL2F1ZGlvTWFuYWdlcic7XG5pbXBvcnQgdHlwZSB7IEdhbWVTY3JlZW4sIEh1ZFNuYXBzaG90LCBQb3J0RGVmLCBTYWlsRWZmaWNpZW5jeUxhYmVsLCBXaW5kU2FtcGxlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgV2luZFN0cmVhbWxpbmUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBtYXhMaWZlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBXYWtlRG90IHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFJlZWZSdW50aW1lIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBTY2VuZUNhbGxiYWNrcyB7XG4gIG9uUmVhZHk6ICgpID0+IHZvaWQ7XG4gIG9uSHVkVXBkYXRlOiAoc25hcDogSHVkU25hcHNob3QpID0+IHZvaWQ7XG4gIG9uVG9hc3Q6IChtc2c6IHN0cmluZykgPT4gdm9pZDtcbiAgb25PcGVuQXN0cm9sYWJlOiAoKSA9PiB2b2lkO1xuICBvbk9wZW5Qb3J0OiAocG9ydDogUG9ydERlZikgPT4gdm9pZDtcbiAgb25FbmRWb3lhZ2U6ICh2aWN0b3J5OiBib29sZWFuLCBzbmFwOiBIdWRTbmFwc2hvdCkgPT4gdm9pZDtcbn1cblxuZnVuY3Rpb24gbm9ybWFsaXplQW5nbGUocmFkOiBudW1iZXIpOiBudW1iZXIge1xuICBsZXQgYSA9IHJhZDtcbiAgd2hpbGUgKGEgPiBNYXRoLlBJKSBhIC09IE1hdGguUEkgKiAyO1xuICB3aGlsZSAoYSA8IC1NYXRoLlBJKSBhICs9IE1hdGguUEkgKiAyO1xuICByZXR1cm4gYTtcbn1cblxuZXhwb3J0IGNsYXNzIFZveWFnZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBhdWRpbyE6IFZveWFnZUF1ZGlvO1xuICBwcml2YXRlIGNhbGxiYWNrcyE6IFNjZW5lQ2FsbGJhY2tzO1xuXG4gIC8vIFNjcmVlbiAmIHNpbXVsYXRpb24gc3RhdGVcbiAgcHVibGljIHNjcmVlbjogR2FtZVNjcmVlbiA9ICd0aXRsZSc7XG4gIHByaXZhdGUgbW9kYWxQYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBtYW51YWxQYXVzZWQgPSBmYWxzZTtcblxuICAvLyBTaGlwIHN0YXRlXG4gIHB1YmxpYyBzaGlwWCA9IFNUQVJUX1BPUy54O1xuICBwdWJsaWMgc2hpcFkgPSBTVEFSVF9QT1MueTtcbiAgcHVibGljIGhlYWRpbmcgPSBTVEFSVF9IRUFESU5HO1xuICBwdWJsaWMgc2FpbEFuZ2xlID0gMC4yNTsgLy8gcmVsYXRpdmUgdG8gaHVsbCBjZW50ZXJsaW5lICgtMS4yMiAuLiArMS4yMiByYWQpXG4gIHB1YmxpYyBzcGVlZEtub3RzID0gMDtcbiAgcHVibGljIHNhaWxFZmZpY2llbmN5OiBTYWlsRWZmaWNpZW5jeUxhYmVsID0gJ09wdGltYWwnO1xuXG4gIC8vIFJlc291cmNlc1xuICBwdWJsaWMgd2F0ZXIgPSAxMDA7XG4gIHB1YmxpYyBjaXRydXMgPSAxMDA7XG4gIHB1YmxpYyBtb3JhbGUgPSAxMDA7XG4gIHB1YmxpYyBodWxsID0gMTAwO1xuICBwdWJsaWMgZ29sZCA9IDEyMDtcbiAgcHVibGljIGRheSA9IDE7XG4gIHByaXZhdGUgZGF5QWNjdW11bGF0b3IgPSAwO1xuICBwdWJsaWMgc2NvcmUgPSAwO1xuICBwdWJsaWMgc2lnaHRpbmdzQ291bnQgPSAwO1xuICBwdWJsaWMgZW5kUmVhc29uID0gJyc7XG4gIHB1YmxpYyBiZXN0U2NvcmUgPSAwO1xuICBwdWJsaWMgYmVzdERheXM6IG51bWJlciB8IG51bGwgPSBudWxsO1xuXG4gIC8vIEFzdHJvbGFiZSBsYXRpdHVkZSBsb2NrXG4gIHB1YmxpYyBsYXRpdHVkZUxvY2tUaW1lciA9IDIwOyAvLyBTdGFydCB3aXRoIGluaXRpYWwgTGlzYm9uIGJlYXJpbmcgbG9ja2VkIGZvciAyMHNcbiAgcHJpdmF0ZSByZWVmSGl0Q29vbGRvd24gPSAwO1xuICBwcml2YXRlIHNhaWxTZnhDb29sZG93biA9IDA7XG4gIHByaXZhdGUgYWxlcnRDb29sZG93biA9IDA7XG4gIHByaXZhdGUgaHVkRW1pdEFjY3VtID0gMDtcbiAgcHJpdmF0ZSBzaW1UaW1lID0gMDtcblxuICAvLyBDdXJyZW50IHdpbmQgJiBwb3J0XG4gIHByaXZhdGUgY3VycmVudFdpbmQ6IFdpbmRTYW1wbGUgPSBzYW1wbGVXaW5kKFNUQVJUX1BPUy54LCBTVEFSVF9QT1MueSk7XG4gIHByaXZhdGUgbmVhcmJ5UG9ydDogUG9ydERlZiB8IG51bGwgPSBudWxsO1xuXG4gIC8vIElucHV0IGZsYWdzIChrZXlib2FyZCArIHRvdWNoIEhVRCArIGdhbWVwYWQpXG4gIHB1YmxpYyBpbnB1dEhvbGQgPSB7XG4gICAgbGVmdDogZmFsc2UsXG4gICAgcmlnaHQ6IGZhbHNlLFxuICAgIHRyaW1JbjogZmFsc2UsXG4gICAgdHJpbU91dDogZmFsc2UsXG4gIH07XG4gIHByaXZhdGUga2V5cyE6IHtcbiAgICBhOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgdzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGxlZnQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgcmlnaHQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgdXA6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZG93bjogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzcGFjZTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuXG4gIC8vIERpc3BsYXkgb2JqZWN0c1xuICBwcml2YXRlIG9jZWFuVGlsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIHdpbmRHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSB3YWtlR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc2hpcENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgaHVsbFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBtYWluU2FpbFNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBtaXp6ZW5TYWlsU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNhcGVCZWFjb24hOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBwcml2YXRlIG1pbmltYXBHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcblxuICBwcml2YXRlIHN0cmVhbWxpbmVzOiBXaW5kU3RyZWFtbGluZVtdID0gW107XG4gIHByaXZhdGUgd2FrZURvdHM6IFdha2VEb3RbXSA9IFtdO1xuICBwcml2YXRlIHJlZWZzOiBSZWVmUnVudGltZVtdID0gW107XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ1ZveWFnZVNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgY29uZmlndXJlKGF1ZGlvOiBWb3lhZ2VBdWRpbywgY2FsbGJhY2tzOiBTY2VuZUNhbGxiYWNrcywgYmVzdFNjb3JlOiBudW1iZXIsIGJlc3REYXlzOiBudW1iZXIgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuICAgIHRoaXMuYmVzdFNjb3JlID0gYmVzdFNjb3JlO1xuICAgIHRoaXMuYmVzdERheXMgPSBiZXN0RGF5cztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb2NlYW5fdmVsbHVtJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9vY2Vhbl92ZWxsdW0ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjYXJhdmVsX2h1bGwnLCAnYXNzZXRzL3Nwcml0ZXMvY2FyYXZlbF9odWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbGF0ZWVuX3NhaWwnLCAnYXNzZXRzL3Nwcml0ZXMvbGF0ZWVuX3NhaWwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb21wYXNzX3Jvc2UnLCAnYXNzZXRzL3Nwcml0ZXMvY29tcGFzc19yb3NlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncG9ydF90b3duJywgJ2Fzc2V0cy9zcHJpdGVzL3BvcnRfdG93bi5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JlZWZfc2hvYWwnLCAnYXNzZXRzL3Nwcml0ZXMvcmVlZl9zaG9hbC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5yZXNldFZveWFnZVN0YXRlKCk7XG4gICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuXG4gICAgLy8gMS4gU2VhbWxlc3MgYWdlZCB2ZWxsdW0gb2NlYW4gYmFja2dyb3VuZFxuICAgIHRoaXMub2NlYW5UaWxlID0gdGhpcy5hZGQudGlsZVNwcml0ZSgwLCAwLCBXT1JMRF9XSURUSCwgV09STERfSEVJR0hULCAnb2NlYW5fdmVsbHVtJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gUG9ydG9sYW4gY2hhcnQgbGFuZCwgY29hc3RsaW5lcywgcmh1bWIgbGluZXMsIHBhcmFsbGVsc1xuICAgIGVuc3VyZVBvcnRvbGFuQ2hhcnRUZXh0dXJlKHRoaXMpO1xuICAgIHRoaXMuYWRkLmltYWdlKDAsIDAsIENIQVJUX1RFWFRVUkVfS0VZKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyAzLiBEZWNvcmF0aXZlIENvbXBhc3MgUm9zZXNcbiAgICBmb3IgKGNvbnN0IHJvc2Ugb2YgQ09NUEFTU19ST1NFUykge1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHJvc2UueCwgcm9zZS55LCAnY29tcGFzc19yb3NlJylcbiAgICAgICAgLnNldFNjYWxlKHJvc2Uuc2NhbGUpXG4gICAgICAgIC5zZXRBbHBoYSgwLjg0KVxuICAgICAgICAuc2V0RGVwdGgoMyk7XG4gICAgfVxuXG4gICAgLy8gNC4gV2luZCBjdXJyZW50IHN0cmVhbWxpbmVzIGdyYXBoaWNzIGxheWVyIChiZWxvdyBsYW5kbWFzc2VzIHNvIGFycm93cyBzdGF5IG9uIG9jZWFuKVxuICAgIHRoaXMud2luZEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxKTtcbiAgICB0aGlzLmluaXRTdHJlYW1saW5lcygpO1xuXG4gICAgLy8gNS4gU3VwcGx5IFBvcnRzXG4gICAgZm9yIChjb25zdCBwb3J0IG9mIFBPUlRTKSB7XG4gICAgICB0aGlzLmFkZC5pbWFnZShwb3J0LngsIHBvcnQueSwgJ3BvcnRfdG93bicpLnNldFNjYWxlKDAuMjgpLnNldERlcHRoKDUpO1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZShwb3J0LngsIHBvcnQueSwgcG9ydC5yYWRpdXMsIDB4Yjg4OTM0LCAwLjA2KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMS42LCAweDhmNWUwOCwgMC40NSlcbiAgICAgICAgLnNldERlcHRoKDQpO1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnRleHQocG9ydC54LCBwb3J0LnkgLSA0MCwgcG9ydC5uYW1lLnNwbGl0KCcsJylbMF0sIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE0cHgnLFxuICAgICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICAgIGNvbG9yOiAnIzJiMWQxMicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgyNDYsIDIzNiwgMjEyLCAwLjgyKScsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAuc2V0RGVwdGgoNik7XG4gICAgfVxuXG4gICAgLy8gNi4gSGlkZGVuIFNoYWxsb3cgUmVlZnNcbiAgICB0aGlzLnJlZWZzID0gUkVFRlMubWFwKChyKSA9PiB7XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2Uoci54LCByLnksICdyZWVmX3Nob2FsJylcbiAgICAgICAgLnNldFNjYWxlKChyLnJhZGl1cyAqIDIuMTUpIC8gMjU2KVxuICAgICAgICAuc2V0QWxwaGEoMC4wOClcbiAgICAgICAgLnNldERlcHRoKDUpO1xuICAgICAgcmV0dXJuIHsgeDogci54LCB5OiByLnksIHJhZGl1czogci5yYWRpdXMsIHNwcml0ZSB9O1xuICAgIH0pO1xuXG4gICAgLy8gNy4gUHVsc2luZyBDYXBlIG9mIEdvb2QgSG9wZSBCZWFjb25cbiAgICB0aGlzLmNhcGVCZWFjb24gPSB0aGlzLmFkZFxuICAgICAgLmNpcmNsZShDQVBFX1RJUC54ICsgMTUsIENBUEVfVElQLnkgKyA0NSwgMjQsIDB4ZDRhMTM4LCAwLjI4KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4YTgzMjI2LCAwLjg1KVxuICAgICAgLnNldERlcHRoKDYpO1xuXG4gICAgLy8gOC4gV2FrZSAmIFNoaXAgaW5kaWNhdG9ycyBncmFwaGljc1xuICAgIHRoaXMud2FrZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg3KTtcblxuICAgIC8vIDkuIE1pbmlhdHVyZSBXb29kZW4gQ2FyYXZlbCB3aXRoIGFuaW1hdGVkIGR1YWwgTGF0ZWVuIFNhaWxzXG4gICAgdGhpcy5zaGlwQ29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHRoaXMuc2hpcFgsIHRoaXMuc2hpcFkpLnNldERlcHRoKDgpO1xuICAgIHRoaXMuaHVsbFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdjYXJhdmVsX2h1bGwnKS5zZXRTY2FsZSgwLjM2KTtcbiAgICB0aGlzLm1haW5TYWlsU3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgLTYsICdsYXRlZW5fc2FpbCcpLnNldFNjYWxlKDAuMjYpLnNldE9yaWdpbigwLjUsIDAuMTYpO1xuICAgIHRoaXMubWl6emVuU2FpbFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDE3LCAnbGF0ZWVuX3NhaWwnKS5zZXRTY2FsZSgwLjE2KS5zZXRPcmlnaW4oMC41LCAwLjE2KTtcbiAgICB0aGlzLnNoaXBDb250YWluZXIuYWRkKFt0aGlzLmh1bGxTcHJpdGUsIHRoaXMubWl6emVuU2FpbFNwcml0ZSwgdGhpcy5tYWluU2FpbFNwcml0ZV0pO1xuXG4gICAgLy8gMTAuIERpZWdldGljIFBvcnRvbGFuIE1pbmltYXAgKHNjcmVlbi1maXhlZClcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0U2Nyb2xsRmFjdG9yKDApLnNldERlcHRoKDIwKTtcblxuICAgIC8vIDExLiBDYW1lcmEgc2V0dXBcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRCb3VuZHMoMCwgMCwgV09STERfV0lEVEgsIFdPUkxEX0hFSUdIVCk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc3RhcnRGb2xsb3codGhpcy5zaGlwQ29udGFpbmVyLCB0cnVlLCAwLjA5LCAwLjA5KTtcblxuICAgIC8vIDEyLiBLZXlib2FyZCBiaW5kaW5nc1xuICAgIGlmICh0aGlzLmlucHV0LmtleWJvYXJkKSB7XG4gICAgICB0aGlzLmtleXMgPSB7XG4gICAgICAgIGE6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5BKSxcbiAgICAgICAgZDogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkQpLFxuICAgICAgICB3OiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVyksXG4gICAgICAgIHM6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TKSxcbiAgICAgICAgbGVmdDogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkxFRlQpLFxuICAgICAgICByaWdodDogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlJJR0hUKSxcbiAgICAgICAgdXA6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5VUCksXG4gICAgICAgIGRvd246IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5ET1dOKSxcbiAgICAgICAgc3BhY2U6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TUEFDRSksXG4gICAgICAgIGU6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5FKSxcbiAgICAgIH07XG5cbiAgICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQub24oJ2tleWRvd24tU1BBQ0UnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLm1vZGFsUGF1c2VkKSB7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3M/Lm9uT3BlbkFzdHJvbGFiZSgpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5pbnB1dC5rZXlib2FyZC5vbigna2V5ZG93bi1FJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5tb2RhbFBhdXNlZCAmJiB0aGlzLm5lYXJieVBvcnQpIHtcbiAgICAgICAgICB0aGlzLmNhbGxiYWNrcz8ub25PcGVuUG9ydCh0aGlzLm5lYXJieVBvcnQpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyAxMy4gUmVzcG9uc2l2ZSBsYXlvdXQgJiBjbGVhbnVwXG4gICAgdGhpcy5hcHBseVJlc3BvbnNpdmVab29tKCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy5hcHBseVJlc3BvbnNpdmVab29tKCk7XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNTaGlwVmlzdWFscygpO1xuICAgIHRoaXMucmVuZGVyTWluaW1hcCgpO1xuICAgIHRoaXMuY2FsbGJhY2tzPy5vbkh1ZFVwZGF0ZSh0aGlzLmdldEh1ZFNuYXBzaG90KCkpO1xuICAgIHRoaXMuY2FsbGJhY2tzPy5vblJlYWR5KCk7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5UmVzcG9uc2l2ZVpvb20oKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzPy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY29uc3QgbWluRGltID0gTWF0aC5taW4odGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIC8vIEtlZXAgY2hhcnQgY29tZm9ydGFibHkgem9vbWVkIG9uIHBob25lcyBhbmQgZGVza3RvcFxuICAgIGNvbnN0IHpvb20gPSBtaW5EaW0gPCA0NjAgPyAwLjcyIDogbWluRGltIDwgNjgwID8gMC44NiA6IDEuMDtcbiAgICBjYW0uc2V0Wm9vbSh6b29tKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldFZveWFnZVN0YXRlKCk6IHZvaWQge1xuICAgIHRoaXMuc2hpcFggPSBTVEFSVF9QT1MueDtcbiAgICB0aGlzLnNoaXBZID0gU1RBUlRfUE9TLnk7XG4gICAgdGhpcy5oZWFkaW5nID0gU1RBUlRfSEVBRElORztcbiAgICB0aGlzLnNhaWxBbmdsZSA9IDAuMjg7XG4gICAgdGhpcy5zcGVlZEtub3RzID0gMDtcbiAgICB0aGlzLnNhaWxFZmZpY2llbmN5ID0gJ09wdGltYWwnO1xuICAgIHRoaXMud2F0ZXIgPSAxMDA7XG4gICAgdGhpcy5jaXRydXMgPSAxMDA7XG4gICAgdGhpcy5tb3JhbGUgPSAxMDA7XG4gICAgdGhpcy5odWxsID0gMTAwO1xuICAgIHRoaXMuZ29sZCA9IDEyMDtcbiAgICB0aGlzLmRheSA9IDE7XG4gICAgdGhpcy5kYXlBY2N1bXVsYXRvciA9IDA7XG4gICAgdGhpcy5zY29yZSA9IDA7XG4gICAgdGhpcy5zaWdodGluZ3NDb3VudCA9IDA7XG4gICAgdGhpcy5lbmRSZWFzb24gPSAnJztcbiAgICB0aGlzLmxhdGl0dWRlTG9ja1RpbWVyID0gMjI7XG4gICAgdGhpcy5yZWVmSGl0Q29vbGRvd24gPSAwO1xuICAgIHRoaXMuc2FpbFNmeENvb2xkb3duID0gMDtcbiAgICB0aGlzLmFsZXJ0Q29vbGRvd24gPSAwO1xuICAgIHRoaXMubW9kYWxQYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLm1hbnVhbFBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMud2FrZURvdHMgPSBbXTtcbiAgICB0aGlzLmN1cnJlbnRXaW5kID0gc2FtcGxlV2luZCh0aGlzLnNoaXBYLCB0aGlzLnNoaXBZKTtcbiAgICB0aGlzLm5lYXJieVBvcnQgPSBudWxsO1xuICAgIHRoaXMuaW5wdXRIb2xkID0geyBsZWZ0OiBmYWxzZSwgcmlnaHQ6IGZhbHNlLCB0cmltSW46IGZhbHNlLCB0cmltT3V0OiBmYWxzZSB9O1xuICAgIGlmICh0aGlzLmh1bGxTcHJpdGUpIHtcbiAgICAgIHRoaXMuaHVsbFNwcml0ZS5jbGVhclRpbnQoKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICB9XG4gICAgdGhpcy5zeW5jU2hpcFZpc3VhbHMoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydFZveWFnZSgpOiB2b2lkIHtcbiAgICB0aGlzLnJlc2V0Vm95YWdlU3RhdGUoKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmNhbGxiYWNrcz8ub25IdWRVcGRhdGUodGhpcy5nZXRIdWRTbmFwc2hvdCgpKTtcbiAgICB0aGlzLmNhbGxiYWNrcz8ub25Ub2FzdCgnUmlkZSB0aGUgTkUgVHJhZGUgV2luZHMgU1cgXHUyMDE0IHN3aW5nIHdlc3QgaW50byB0aGUgQXRsYW50aWMgR3lyZSEnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRNb2RhbFBhdXNlZChwYXVzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm1vZGFsUGF1c2VkID0gcGF1c2VkO1xuICB9XG5cbiAgcHVibGljIHNldE1hbnVhbFBhdXNlZChwYXVzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLm1hbnVhbFBhdXNlZCA9IHBhdXNlZDtcbiAgfVxuXG4gIHB1YmxpYyBhcHBseUFzdHJvbGFiZVNpZ2h0aW5nKGFjY3VyYWN5MDE6IG51bWJlcik6IHsgcGVyZmVjdDogYm9vbGVhbjsgbGF0RGVnOiBudW1iZXIgfSB7XG4gICAgY29uc3QgcGVyZmVjdCA9IGFjY3VyYWN5MDEgPj0gMC43NTtcbiAgICB0aGlzLnNpZ2h0aW5nc0NvdW50ICs9IDE7XG4gICAgdGhpcy5sYXRpdHVkZUxvY2tUaW1lciA9IHBlcmZlY3QgPyA1NSA6IDM1O1xuICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIChwZXJmZWN0ID8gMTAgOiA1KSk7XG4gICAgdGhpcy5zY29yZSArPSBwZXJmZWN0ID8gMTUwIDogODA7XG4gICAgdGhpcy5hdWRpbz8ucGxheVNmeCgnYXN0cm9sYWJlTG9jaycpO1xuICAgIHRoaXMuY2FsbGJhY2tzPy5vbkh1ZFVwZGF0ZSh0aGlzLmdldEh1ZFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB7IHBlcmZlY3QsIGxhdERlZzogd29ybGRZVG9MYXRpdHVkZSh0aGlzLnNoaXBZKSB9O1xuICB9XG5cbiAgcHVibGljIHNwZW5kRW1lcmdlbmN5R29sZCgpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmdvbGQgPCAyNSkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuZ29sZCAtPSAyNTtcbiAgICB0aGlzLm1vcmFsZSA9IE1hdGgubWluKDEwMCwgdGhpcy5tb3JhbGUgKyAyMik7XG4gICAgdGhpcy5jaXRydXMgPSBNYXRoLm1pbigxMDAsIHRoaXMuY2l0cnVzICsgMjIpO1xuICAgIHRoaXMud2F0ZXIgPSBNYXRoLm1pbigxMDAsIHRoaXMud2F0ZXIgKyAxMCk7XG4gICAgdGhpcy5hdWRpbz8ucGxheVNmeCgncmVzdXBwbHknKTtcbiAgICB0aGlzLmNhbGxiYWNrcz8ub25Ub2FzdCgnSXNzdWVkIHJlc2VydmUgY2l0cnVzICYgZ29sZCBib251czogKzIyIE1vcmFsZSwgKzIyIENpdHJ1cywgKzEwIFdhdGVyIScpO1xuICAgIHRoaXMuY2FsbGJhY2tzPy5vbkh1ZFVwZGF0ZSh0aGlzLmdldEh1ZFNuYXBzaG90KCkpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGJ1eVBvcnRTdXBwbHkoa2luZDogJ3dhdGVyJyB8ICdjaXRydXMnIHwgJ2h1bGwnKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoa2luZCA9PT0gJ3dhdGVyJyAmJiB0aGlzLmdvbGQgPj0gMjAgJiYgdGhpcy53YXRlciA8IDEwMCkge1xuICAgICAgdGhpcy5nb2xkIC09IDIwO1xuICAgICAgdGhpcy53YXRlciA9IE1hdGgubWluKDEwMCwgdGhpcy53YXRlciArIDQwKTtcbiAgICAgIHRoaXMuYXVkaW8/LnBsYXlTZngoJ3Jlc3VwcGx5Jyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcz8ub25IdWRVcGRhdGUodGhpcy5nZXRIdWRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBpZiAoa2luZCA9PT0gJ2NpdHJ1cycgJiYgdGhpcy5nb2xkID49IDI1ICYmICh0aGlzLmNpdHJ1cyA8IDEwMCB8fCB0aGlzLm1vcmFsZSA8IDEwMCkpIHtcbiAgICAgIHRoaXMuZ29sZCAtPSAyNTtcbiAgICAgIHRoaXMuY2l0cnVzID0gTWF0aC5taW4oMTAwLCB0aGlzLmNpdHJ1cyArIDQwKTtcbiAgICAgIHRoaXMubW9yYWxlID0gTWF0aC5taW4oMTAwLCB0aGlzLm1vcmFsZSArIDE1KTtcbiAgICAgIHRoaXMuYXVkaW8/LnBsYXlTZngoJ3Jlc3VwcGx5Jyk7XG4gICAgICB0aGlzLmNhbGxiYWNrcz8ub25IdWRVcGRhdGUodGhpcy5nZXRIdWRTbmFwc2hvdCgpKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICBpZiAoa2luZCA9PT0gJ2h1bGwnICYmIHRoaXMuZ29sZCA+PSAzMCAmJiB0aGlzLmh1bGwgPCAxMDApIHtcbiAgICAgIHRoaXMuZ29sZCAtPSAzMDtcbiAgICAgIHRoaXMuaHVsbCA9IE1hdGgubWluKDEwMCwgdGhpcy5odWxsICsgMzUpO1xuICAgICAgdGhpcy5hdWRpbz8ucGxheVNmeCgncmVzdXBwbHknKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzPy5vbkh1ZFVwZGF0ZSh0aGlzLmdldEh1ZFNuYXBzaG90KCkpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRIdWRTbmFwc2hvdCgpOiBIdWRTbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICB3YXRlcjogTWF0aC5yb3VuZCh0aGlzLndhdGVyKSxcbiAgICAgIGNpdHJ1czogTWF0aC5yb3VuZCh0aGlzLmNpdHJ1cyksXG4gICAgICBtb3JhbGU6IE1hdGgucm91bmQodGhpcy5tb3JhbGUpLFxuICAgICAgaHVsbDogTWF0aC5yb3VuZCh0aGlzLmh1bGwpLFxuICAgICAgZ29sZDogTWF0aC5yb3VuZCh0aGlzLmdvbGQpLFxuICAgICAgZGF5OiB0aGlzLmRheSxcbiAgICAgIHNwZWVkS25vdHM6IE51bWJlcih0aGlzLnNwZWVkS25vdHMudG9GaXhlZCgxKSksXG4gICAgICBzYWlsRWZmaWNpZW5jeTogdGhpcy5zYWlsRWZmaWNpZW5jeSxcbiAgICAgIGxhdGl0dWRlRGVnOiB3b3JsZFlUb0xhdGl0dWRlKHRoaXMuc2hpcFkpLFxuICAgICAgbGF0aXR1ZGVMb2NrZWQ6IHRoaXMubGF0aXR1ZGVMb2NrVGltZXIgPiAwLFxuICAgICAgbGF0aXR1ZGVMb2NrVGltZXI6IE1hdGgubWF4KDAsIHRoaXMubGF0aXR1ZGVMb2NrVGltZXIpLFxuICAgICAgem9uZU5hbWU6IHRoaXMuY3VycmVudFdpbmQuem9uZU5hbWUsXG4gICAgICBuZWFyYnlQb3J0OiB0aGlzLm5lYXJieVBvcnQsXG4gICAgICBzY29yZTogTWF0aC5yb3VuZCh0aGlzLnNjb3JlKSxcbiAgICAgIHNpZ2h0aW5nc0NvdW50OiB0aGlzLnNpZ2h0aW5nc0NvdW50LFxuICAgICAgZW5kUmVhc29uOiB0aGlzLmVuZFJlYXNvbixcbiAgICAgIGJlc3RTY29yZTogdGhpcy5iZXN0U2NvcmUsXG4gICAgICBiZXN0RGF5czogdGhpcy5iZXN0RGF5cyxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjA1LCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgLyoqIERldGVybWluaXN0aWMgc2ltdWxhdGlvbiBzdGVwIChhbHNvIGludm9rZWQgYnkgd2luZG93LmdhbWUuc2ltKSAqL1xuICBwdWJsaWMgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc2ltVGltZSArPSBkdDtcblxuICAgIC8vIEFsd2F5cyBhbmltYXRlIHdpbmQgc3RyZWFtbGluZXMgYW5kIENhcGUgYmVhY29uIGV2ZW4gb24gVGl0bGUgc2NyZWVuXG4gICAgdGhpcy51cGRhdGVTdHJlYW1saW5lcyhkdCk7XG4gICAgaWYgKHRoaXMuY2FwZUJlYWNvbikge1xuICAgICAgY29uc3QgcHVsc2UgPSAxICsgTWF0aC5zaW4odGhpcy5zaW1UaW1lICogMy4yKSAqIDAuMTg7XG4gICAgICB0aGlzLmNhcGVCZWFjb24uc2V0U2NhbGUocHVsc2UpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMubW9kYWxQYXVzZWQgfHwgdGhpcy5tYW51YWxQYXVzZWQpIHtcbiAgICAgIHRoaXMuc3luY1NoaXBWaXN1YWxzKCk7XG4gICAgICB0aGlzLnJlbmRlck1pbmltYXAoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAxLiBQb2xsIGtleWJvYXJkICsgdG91Y2ggSFVEICsgaGFyZHdhcmUgZ2FtZXBhZFxuICAgIGxldCB0dXJuSW5wdXQgPSAwO1xuICAgIGxldCB0cmltSW5wdXQgPSAwO1xuXG4gICAgaWYgKHRoaXMuaW5wdXRIb2xkLmxlZnQgfHwgdGhpcy5rZXlzPy5hLmlzRG93biB8fCB0aGlzLmtleXM/LmxlZnQuaXNEb3duKSB0dXJuSW5wdXQgLT0gMTtcbiAgICBpZiAodGhpcy5pbnB1dEhvbGQucmlnaHQgfHwgdGhpcy5rZXlzPy5kLmlzRG93biB8fCB0aGlzLmtleXM/LnJpZ2h0LmlzRG93bikgdHVybklucHV0ICs9IDE7XG4gICAgaWYgKHRoaXMuaW5wdXRIb2xkLnRyaW1JbiB8fCB0aGlzLmtleXM/LncuaXNEb3duIHx8IHRoaXMua2V5cz8udXAuaXNEb3duKSB0cmltSW5wdXQgLT0gMTtcbiAgICBpZiAodGhpcy5pbnB1dEhvbGQudHJpbU91dCB8fCB0aGlzLmtleXM/LnMuaXNEb3duIHx8IHRoaXMua2V5cz8uZG93bi5pc0Rvd24pIHRyaW1JbnB1dCArPSAxO1xuXG4gICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0XG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgY29uc3QgcGFkID0gcGFkcz8uWzBdO1xuICAgIGlmIChwYWQpIHtcbiAgICAgIGlmIChNYXRoLmFicyhwYWQuYXhlc1swXSB8fCAwKSA+IDAuMjIpIHR1cm5JbnB1dCArPSBwYWQuYXhlc1swXTtcbiAgICAgIGlmIChNYXRoLmFicyhwYWQuYXhlc1sxXSB8fCAwKSA+IDAuMjIpIHRyaW1JbnB1dCArPSBwYWQuYXhlc1sxXTtcbiAgICB9XG5cbiAgICB0dXJuSW5wdXQgPSBQaGFzZXIuTWF0aC5DbGFtcCh0dXJuSW5wdXQsIC0xLCAxKTtcbiAgICB0cmltSW5wdXQgPSBQaGFzZXIuTWF0aC5DbGFtcCh0cmltSW5wdXQsIC0xLCAxKTtcblxuICAgIC8vIDIuIFN0ZWVyIHJ1ZGRlciAmIHRyaW0gbGF0ZWVuIHNhaWxcbiAgICBjb25zdCBzY3VydnlQZW5hbHR5ID0gdGhpcy5jaXRydXMgPCAyNSA/IDAuNzUgOiAxLjA7XG4gICAgdGhpcy5oZWFkaW5nID0gbm9ybWFsaXplQW5nbGUodGhpcy5oZWFkaW5nICsgdHVybklucHV0ICogMS40OCAqIGR0KTtcblxuICAgIGlmIChNYXRoLmFicyh0cmltSW5wdXQpID4gMC4wNSkge1xuICAgICAgdGhpcy5zYWlsQW5nbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnNhaWxBbmdsZSArIHRyaW1JbnB1dCAqIDEuNTUgKiBzY3VydnlQZW5hbHR5ICogZHQsIC0xLjIyLCAxLjIyKTtcbiAgICAgIGlmICh0aGlzLnNhaWxTZnhDb29sZG93biA8PSAwKSB7XG4gICAgICAgIHRoaXMuYXVkaW8/LnBsYXlTZngoJ3NhaWxUcmltJywgeyB2b2x1bWU6IDAuNDUsIGppdHRlcjogMC4wOCB9KTtcbiAgICAgICAgdGhpcy5zYWlsU2Z4Q29vbGRvd24gPSAwLjQyO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLnNhaWxTZnhDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuc2FpbFNmeENvb2xkb3duIC0gZHQpO1xuXG4gICAgLy8gMy4gU2FtcGxlIEF0bGFudGljIEd5cmUgV2luZCAmIGNvbXB1dGUgbGF0ZWVuIHNhaWwgYWVyb2R5bmFtaWNzXG4gICAgdGhpcy5jdXJyZW50V2luZCA9IHNhbXBsZVdpbmQodGhpcy5zaGlwWCwgdGhpcy5zaGlwWSk7XG4gICAgY29uc3Qgd2luZFJlbCA9IG5vcm1hbGl6ZUFuZ2xlKHRoaXMuY3VycmVudFdpbmQuYW5nbGUgLSB0aGlzLmhlYWRpbmcpOyAvLyAwID0gZGVhZCB0YWlsd2luZCwgXHUwMEIxUEkgPSBoZWFkd2luZFxuICAgIGNvbnN0IGFic1dpbmRSZWwgPSBNYXRoLmFicyh3aW5kUmVsKTtcblxuICAgIC8vIElkZWFsIGxhdGVlbiBzYWlsIHRyaW0gYW5nbGUgcmVsYXRpdmUgdG8gY2VudGVybGluZSBmb3IgY3VycmVudCBwb2ludCBvZiBzYWlsXG4gICAgY29uc3Qgd2luZFNpZGUgPSB3aW5kUmVsID49IDAgPyAxIDogLTE7XG4gICAgbGV0IGlkZWFsU2FpbEFuZ2xlID0gMDtcbiAgICBpZiAoYWJzV2luZFJlbCA8IDAuNzUpIHtcbiAgICAgIC8vIFJ1bm5pbmcgZG93bndpbmQ6IHNhaWwgYW5nbGVkIGJyb2FkbHkgdG8gY2F0Y2ggd2luZFxuICAgICAgaWRlYWxTYWlsQW5nbGUgPSB3aW5kU2lkZSAqIDAuMTU7XG4gICAgfSBlbHNlIGlmIChhYnNXaW5kUmVsIDwgMi4xNSkge1xuICAgICAgLy8gQnJvYWQvYmVhbSByZWFjaDogYW5nbGUgbGF0ZWVuIHNhaWwgZGlhZ29uYWxseVxuICAgICAgaWRlYWxTYWlsQW5nbGUgPSAtd2luZFNpZGUgKiAoMC4zNSArICgoYWJzV2luZFJlbCAtIDAuNzUpIC8gMS40KSAqIDAuNTUpO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBDbG9zZS1oYXVsZWQgdGFja2luZzogc2hlZXQgbGF0ZWVuIHNhaWwgdGlnaHRcbiAgICAgIGlkZWFsU2FpbEFuZ2xlID0gLXdpbmRTaWRlICogMC45NTtcbiAgICB9XG5cbiAgICBjb25zdCB0cmltRXJyb3IgPSBNYXRoLmFicyh0aGlzLnNhaWxBbmdsZSAtIGlkZWFsU2FpbEFuZ2xlKTtcbiAgICBjb25zdCB0cmltTWF0Y2ggPSBNYXRoLm1heCgwLjMyLCBNYXRoLmNvcyhNYXRoLm1pbihNYXRoLlBJIC8gMiwgdHJpbUVycm9yICogMC44NSkpKTtcblxuICAgIGxldCBwb2ludE9mU2FpbEZhY3RvciA9IDEuMDtcbiAgICBpZiAodGhpcy5jdXJyZW50V2luZC5pc0RvbGRydW1zKSB7XG4gICAgICBwb2ludE9mU2FpbEZhY3RvciA9IDAuNTU7XG4gICAgICB0aGlzLnNhaWxFZmZpY2llbmN5ID0gJ0RvbGRydW1zJztcbiAgICB9IGVsc2UgaWYgKGFic1dpbmRSZWwgPiAyLjY2KSB7XG4gICAgICAvLyBEZWFkIGludG8gdGhlIHdpbmQgKFwiaW4gaXJvbnNcIiBcdTIwMTQgd2l0aGluIH4yN1x1MDBCMCBvZiBoZWFkd2luZClcbiAgICAgIHBvaW50T2ZTYWlsRmFjdG9yID0gMC4xODtcbiAgICAgIHRoaXMuc2FpbEVmZmljaWVuY3kgPSAnTHVmZmluZyc7XG4gICAgfSBlbHNlIGlmIChhYnNXaW5kUmVsID4gMi4wKSB7XG4gICAgICAvLyBDbG9zZS1oYXVsZWQgdGFja2luZyBcdTIwMTQgbGF0ZWVuIHNhaWwgc2hpbmVzIGhlcmUhXG4gICAgICBwb2ludE9mU2FpbEZhY3RvciA9IDAuNTIgKyAoMi42NiAtIGFic1dpbmRSZWwpICogMC40MjtcbiAgICAgIHRoaXMuc2FpbEVmZmljaWVuY3kgPSB0cmltTWF0Y2ggPiAwLjY1ID8gJ1RhY2tpbmcnIDogJ0x1ZmZpbmcnO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBSZWFjaGluZyAmIHJ1bm5pbmcgd2l0aCB0aGUgdHJhZGUgd2luZHMgLyBWb2x0YSBkbyBNYXIgZ3lyZVxuICAgICAgcG9pbnRPZlNhaWxGYWN0b3IgPSAwLjg2ICsgTWF0aC5zaW4oKGFic1dpbmRSZWwgLyAyLjApICogTWF0aC5QSSkgKiAwLjI4O1xuICAgICAgdGhpcy5zYWlsRWZmaWNpZW5jeSA9IHRyaW1NYXRjaCA+IDAuNjggPyAnT3B0aW1hbCcgOiAnVGFja2luZyc7XG4gICAgfVxuXG4gICAgLy8gTG93IG1vcmFsZSBzbGlnaHRseSByZWR1Y2VzIHNhaWxpbmcgc3BlZWRcbiAgICBjb25zdCBtb3JhbGVGYWN0b3IgPSB0aGlzLm1vcmFsZSA8IDI1ID8gMC43OCA6IDEuMDtcbiAgICBjb25zdCByYXdTcGVlZEtub3RzID0gTWF0aC5tYXgoXG4gICAgICAwLjgsXG4gICAgICB0aGlzLmN1cnJlbnRXaW5kLnN0cmVuZ3RoICogOS44ICogcG9pbnRPZlNhaWxGYWN0b3IgKiAoMC40NSArIDAuNTUgKiB0cmltTWF0Y2gpICogbW9yYWxlRmFjdG9yLFxuICAgICk7XG4gICAgdGhpcy5zcGVlZEtub3RzID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuc3BlZWRLbm90cywgcmF3U3BlZWRLbm90cywgTWF0aC5taW4oMSwgZHQgKiA0LjUpKTtcblxuICAgIC8vIE1vdmUgc2hpcCAoMSBrbm90IFx1MjI0OCAxMC41IHdvcmxkIHB4L3MgZm9yIGJyaXNrLCByZXdhcmRpbmcgdm95YWdlIHBhY2luZylcbiAgICBjb25zdCB3b3JsZFNwZWVkID0gdGhpcy5zcGVlZEtub3RzICogMTAuNTtcbiAgICB0aGlzLnNoaXBYICs9IE1hdGguY29zKHRoaXMuaGVhZGluZykgKiB3b3JsZFNwZWVkICogZHQ7XG4gICAgdGhpcy5zaGlwWSArPSBNYXRoLnNpbih0aGlzLmhlYWRpbmcpICogd29ybGRTcGVlZCAqIGR0O1xuXG4gICAgLy8gS2VlcCBpbnNpZGUgd29ybGQgb2NlYW4gYm91bmRzXG4gICAgdGhpcy5zaGlwWCA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMuc2hpcFgsIDI0LCBXT1JMRF9XSURUSCAtIDI0KTtcbiAgICB0aGlzLnNoaXBZID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5zaGlwWSwgMjQsIFdPUkxEX0hFSUdIVCAtIDI0KTtcblxuICAgIC8vIDQuIENvYXN0bGluZSBjb2xsaXNpb24gZGVmbGVjdGlvblxuICAgIGNvbnN0IHB1c2ggPSByZXNvbHZlTGFuZENvbGxpc2lvbih0aGlzLnNoaXBYLCB0aGlzLnNoaXBZLCAxOCk7XG4gICAgaWYgKHB1c2gpIHtcbiAgICAgIHRoaXMuc2hpcFggKz0gcHVzaC54O1xuICAgICAgdGhpcy5zaGlwWSArPSBwdXNoLnk7XG4gICAgICB0aGlzLnNwZWVkS25vdHMgKj0gMC41NTtcbiAgICB9XG5cbiAgICAvLyA1LiBIaWRkZW4gU2hhbGxvdyBSZWVmIGRldGVjdGlvbiAmIGNvbGxpc2lvblxuICAgIHRoaXMucmVlZkhpdENvb2xkb3duID0gTWF0aC5tYXgoMCwgdGhpcy5yZWVmSGl0Q29vbGRvd24gLSBkdCk7XG4gICAgY29uc3QgcmV2ZWFsRGlzdCA9IHRoaXMubGF0aXR1ZGVMb2NrVGltZXIgPiAwID8gMzMwIDogMTc1O1xuICAgIGZvciAoY29uc3QgcmVlZiBvZiB0aGlzLnJlZWZzKSB7XG4gICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnNoaXBYLCB0aGlzLnNoaXBZLCByZWVmLngsIHJlZWYueSk7XG4gICAgICBjb25zdCB0YXJnZXRBbHBoYSA9IGRpc3QgPCByZXZlYWxEaXN0ID8gUGhhc2VyLk1hdGguQ2xhbXAoMSAtIChkaXN0IC0gODUpIC8gKHJldmVhbERpc3QgLSA3NSksIDAuMTIsIDAuOTYpIDogMC4wNjtcbiAgICAgIHJlZWYuc3ByaXRlLnNldEFscGhhKFBoYXNlci5NYXRoLkxpbmVhcihyZWVmLnNwcml0ZS5hbHBoYSwgdGFyZ2V0QWxwaGEsIE1hdGgubWluKDEsIGR0ICogNikpKTtcblxuICAgICAgaWYgKGRpc3QgPCByZWVmLnJhZGl1cyArIDE0ICYmIHRoaXMucmVlZkhpdENvb2xkb3duIDw9IDApIHtcbiAgICAgICAgdGhpcy5yZWVmSGl0Q29vbGRvd24gPSAxLjY7XG4gICAgICAgIHRoaXMuaHVsbCA9IE1hdGgubWF4KDAsIHRoaXMuaHVsbCAtIDIyKTtcbiAgICAgICAgdGhpcy5tb3JhbGUgPSBNYXRoLm1heCgwLCB0aGlzLm1vcmFsZSAtIDYpO1xuICAgICAgICAvLyBQdXNoIHNoaXAgYXdheSBmcm9tIHJlZWZcbiAgICAgICAgY29uc3QgYW5nID0gTWF0aC5hdGFuMih0aGlzLnNoaXBZIC0gcmVlZi55LCB0aGlzLnNoaXBYIC0gcmVlZi54KTtcbiAgICAgICAgdGhpcy5zaGlwWCArPSBNYXRoLmNvcyhhbmcpICogMjg7XG4gICAgICAgIHRoaXMuc2hpcFkgKz0gTWF0aC5zaW4oYW5nKSAqIDI4O1xuICAgICAgICB0aGlzLnNwZWVkS25vdHMgKj0gMC4zNTtcblxuICAgICAgICB0aGlzLmF1ZGlvPy5wbGF5U2Z4KCdyZWVmSGl0Jyk7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDIyMCwgMC4wMDgpO1xuICAgICAgICB0aGlzLmh1bGxTcHJpdGUuc2V0VGludCgweGQ5MzgyOSkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICAgICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDIwMCwgKCkgPT4ge1xuICAgICAgICAgIGlmICh0aGlzLmh1bGxTcHJpdGUgJiYgdGhpcy5odWxsU3ByaXRlLmFjdGl2ZSkge1xuICAgICAgICAgICAgdGhpcy5odWxsU3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzPy5vblRvYXN0KCdTdHJ1Y2sgYSBoaWRkZW4gc2hhbGxvdyByZWVmISAtMjIgSHVsbCBJbnRlZ3JpdHknKTtcbiAgICAgICAgaWYgKHRoaXMuaHVsbCA8PSAwKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyRW5kKGZhbHNlLCAnWW91ciBjYXJhdmVsIHNoYXR0ZXJlZCBvbiB0aGUgY29hc3RhbCBzaG9hbHMgYW5kIHNhbmsgYmVuZWF0aCB0aGUgd2F2ZXMuJyk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNi4gTmVhcmJ5IFN1cHBseSBQb3J0IGNoZWNrXG4gICAgbGV0IGZvdW5kUG9ydDogUG9ydERlZiB8IG51bGwgPSBudWxsO1xuICAgIGZvciAoY29uc3QgcG9ydCBvZiBQT1JUUykge1xuICAgICAgaWYgKFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5zaGlwWCwgdGhpcy5zaGlwWSwgcG9ydC54LCBwb3J0LnkpIDw9IHBvcnQucmFkaXVzKSB7XG4gICAgICAgIGZvdW5kUG9ydCA9IHBvcnQ7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLm5lYXJieVBvcnQgPSBmb3VuZFBvcnQ7XG5cbiAgICAvLyA3LiBQcm92aXNpb25zLCBBc3Ryb2xhYmUgZHJpZnQsICYgVm95YWdlIERheSBwcm9ncmVzc2lvblxuICAgIHRoaXMubGF0aXR1ZGVMb2NrVGltZXIgPSBNYXRoLm1heCgwLCB0aGlzLmxhdGl0dWRlTG9ja1RpbWVyIC0gZHQpO1xuICAgIHRoaXMuYWxlcnRDb29sZG93biA9IE1hdGgubWF4KDAsIHRoaXMuYWxlcnRDb29sZG93biAtIGR0KTtcblxuICAgIGNvbnN0IGRheXNEZWx0YSA9IGR0IC8gMi42O1xuICAgIHRoaXMuZGF5QWNjdW11bGF0b3IgKz0gZGF5c0RlbHRhO1xuICAgIGlmICh0aGlzLmRheUFjY3VtdWxhdG9yID49IDEpIHtcbiAgICAgIGNvbnN0IHdob2xlRGF5cyA9IE1hdGguZmxvb3IodGhpcy5kYXlBY2N1bXVsYXRvcik7XG4gICAgICB0aGlzLmRheSArPSB3aG9sZURheXM7XG4gICAgICB0aGlzLmRheUFjY3VtdWxhdG9yIC09IHdob2xlRGF5cztcbiAgICB9XG5cbiAgICAvLyBEZXBsZXRlIHdhdGVyICYgY2l0cnVzIChmYXN0ZXIgaW4gZG9sZHJ1bXMpXG4gICAgY29uc3Qgd2F0ZXJEcmFpbiA9ICh0aGlzLmN1cnJlbnRXaW5kLmlzRG9sZHJ1bXMgPyAyLjE1IDogMS4yNSkgKiBkYXlzRGVsdGE7XG4gICAgY29uc3QgY2l0cnVzRHJhaW4gPSAwLjk1ICogZGF5c0RlbHRhO1xuICAgIHRoaXMud2F0ZXIgPSBNYXRoLm1heCgwLCB0aGlzLndhdGVyIC0gd2F0ZXJEcmFpbik7XG4gICAgdGhpcy5jaXRydXMgPSBNYXRoLm1heCgwLCB0aGlzLmNpdHJ1cyAtIGNpdHJ1c0RyYWluKTtcblxuICAgIC8vIE1vcmFsZSBkeW5hbWljc1xuICAgIGxldCBtb3JhbGVEZWx0YSA9IDA7XG4gICAgaWYgKHRoaXMuY2l0cnVzIDwgMjUpIG1vcmFsZURlbHRhIC09IDIuMyAqIGRheXNEZWx0YTtcbiAgICBpZiAodGhpcy53YXRlciA8IDIwKSBtb3JhbGVEZWx0YSAtPSAzLjAgKiBkYXlzRGVsdGE7XG4gICAgaWYgKHRoaXMuY3VycmVudFdpbmQuaXNEb2xkcnVtcyB8fCB0aGlzLnNwZWVkS25vdHMgPCAyLjIpIG1vcmFsZURlbHRhIC09IDEuMiAqIGRheXNEZWx0YTtcbiAgICBpZiAodGhpcy5jaXRydXMgPj0gNDUgJiYgdGhpcy53YXRlciA+PSA0MCAmJiB0aGlzLnNwZWVkS25vdHMgPj0gNi41KSBtb3JhbGVEZWx0YSArPSAwLjU1ICogZGF5c0RlbHRhO1xuICAgIHRoaXMubW9yYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5tb3JhbGUgKyBtb3JhbGVEZWx0YSwgMCwgMTAwKTtcblxuICAgIC8vIENvbnRleHR1YWwgd2FybmluZ3NcbiAgICBpZiAodGhpcy5hbGVydENvb2xkb3duIDw9IDApIHtcbiAgICAgIGlmICh0aGlzLmN1cnJlbnRXaW5kLmlzSGVhZHdpbmRCZWx0ICYmIE1hdGguc2luKHRoaXMuaGVhZGluZykgPiAwLjM1KSB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzPy5vblRvYXN0KCdDb2FzdGFsIGhlYWR3aW5kcyEgU3dpbmcgd2VzdCBpbnRvIHRoZSBBdGxhbnRpYyBHeXJlIChWb2x0YSBkbyBNYXIpLicpO1xuICAgICAgICB0aGlzLmFsZXJ0Q29vbGRvd24gPSAxNDtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5jdXJyZW50V2luZC5pc0RvbGRydW1zKSB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzPy5vblRvYXN0KCdFcXVhdG9yaWFsIERvbGRydW1zISBXYXRlciBkcmFpbnMgZmFzdGVyIGluIHRoZSBjYWxtIGhlYXQuJyk7XG4gICAgICAgIHRoaXMuYWxlcnRDb29sZG93biA9IDE0O1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmNpdHJ1cyA8IDI1KSB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzPy5vblRvYXN0KCdTY3Vydnkgd2FybmluZyEgQnV5IGNpdHJ1cyBhdCBhIHBvcnQgb3Igc3BlbmQgMjUgR29sZCBmb3IgZW1lcmdlbmN5IHJhdGlvbnMuJyk7XG4gICAgICAgIHRoaXMuYWxlcnRDb29sZG93biA9IDEyO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNjb3JlIHRpY2tzIHVwIGFzIHRoZSBzaGlwIHByb2dyZXNzZXMgc291dGggdG93YXJkIHRoZSBDYXBlXG4gICAgY29uc3Qgc291dGhQcm9ncmVzcyA9IE1hdGgubWF4KDAsIE1hdGgucm91bmQoKHRoaXMuc2hpcFkgLSBTVEFSVF9QT1MueSkgKiAwLjQpKTtcbiAgICB0aGlzLnNjb3JlID0gTWF0aC5tYXgodGhpcy5zY29yZSwgc291dGhQcm9ncmVzcyArIHRoaXMuc2lnaHRpbmdzQ291bnQgKiAxMDApO1xuXG4gICAgLy8gOC4gQ2hlY2sgTG9zcyBDb25kaXRpb25zXG4gICAgaWYgKHRoaXMud2F0ZXIgPD0gMCkge1xuICAgICAgdGhpcy50cmlnZ2VyRW5kKGZhbHNlLCAnRnJlc2ggd2F0ZXIgY2Fza3MgcmFuIGRyeSBpbiB0aGUgb3BlbiBBdGxhbnRpYy4gVGhlIHZveWFnZSBjb3VsZCBub3QgY29udGludWUuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLmNpdHJ1cyA8PSAwKSB7XG4gICAgICB0aGlzLnRyaWdnZXJFbmQoZmFsc2UsICdTY3Vydnkgb3ZlcmNhbWUgdGhlIGNyZXcgYWZ0ZXIgVml0YW1pbiBDIHN0b3JlcyB3ZXJlIGV4aGF1c3RlZC4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9yYWxlIDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckVuZChmYWxzZSwgJ0V4aGF1c3RlZCBhbmQgZGVtb3JhbGl6ZWQsIHRoZSBjcmV3IG11dGluaWVkIGFuZCB0dXJuZWQgdGhlIGNhcmF2ZWwgYmFjayBmb3IgTGlzYm9uLicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDkuIENoZWNrIFZpY3RvcnkgQ29uZGl0aW9uOiBSb3VuZCB0aGUgQ2FwZSBvZiBHb29kIEhvcGUhXG4gICAgaWYgKHRoaXMuc2hpcFggPj0gQ0FQRV9GSU5JU0hfWCAmJiB0aGlzLnNoaXBZID49IENBUEVfRklOSVNIX01JTl9ZKSB7XG4gICAgICBjb25zdCBzcGVlZEJvbnVzID0gTWF0aC5tYXgoMCwgKDEyMCAtIHRoaXMuZGF5KSAqIDI1KTtcbiAgICAgIGNvbnN0IHN1cHBseUJvbnVzID0gTWF0aC5yb3VuZCgodGhpcy53YXRlciArIHRoaXMuY2l0cnVzICsgdGhpcy5tb3JhbGUgKyB0aGlzLmh1bGwgKyB0aGlzLmdvbGQpICogMik7XG4gICAgICB0aGlzLnNjb3JlICs9IDEwMDAgKyBzcGVlZEJvbnVzICsgc3VwcGx5Qm9udXM7XG4gICAgICB0aGlzLnRyaWdnZXJFbmQoXG4gICAgICAgIHRydWUsXG4gICAgICAgIGBZb3UgaGFybmVzc2VkIHRoZSBWb2x0YSBkbyBNYXIgZ3lyZSBhbmQgcm91bmRlZCB0aGUgQ2FwZSBvZiBHb29kIEhvcGUgaW4gJHt0aGlzLmRheX0gZGF5cyFgLFxuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyAxMC4gV2FrZSB0cmFpbCB1cGRhdGVcbiAgICBpZiAodGhpcy5zcGVlZEtub3RzID4gMS41ICYmIE1hdGgucmFuZG9tKCkgPCBkdCAqIDE2KSB7XG4gICAgICB0aGlzLndha2VEb3RzLnB1c2goe1xuICAgICAgICB4OiB0aGlzLnNoaXBYIC0gTWF0aC5jb3ModGhpcy5oZWFkaW5nKSAqIDIyLFxuICAgICAgICB5OiB0aGlzLnNoaXBZIC0gTWF0aC5zaW4odGhpcy5oZWFkaW5nKSAqIDIyLFxuICAgICAgICBsaWZlOiAxLjAsXG4gICAgICB9KTtcbiAgICB9XG4gICAgZm9yIChsZXQgaSA9IHRoaXMud2FrZURvdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIHRoaXMud2FrZURvdHNbaV0ubGlmZSAtPSBkdCAqIDAuOTtcbiAgICAgIGlmICh0aGlzLndha2VEb3RzW2ldLmxpZmUgPD0gMCkgdGhpcy53YWtlRG90cy5zcGxpY2UoaSwgMSk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jU2hpcFZpc3VhbHMoKTtcbiAgICB0aGlzLnJlbmRlck1pbmltYXAoKTtcblxuICAgIHRoaXMuaHVkRW1pdEFjY3VtICs9IGR0O1xuICAgIGlmICh0aGlzLmh1ZEVtaXRBY2N1bSA+PSAwLjEyKSB7XG4gICAgICB0aGlzLmh1ZEVtaXRBY2N1bSA9IDA7XG4gICAgICB0aGlzLmNhbGxiYWNrcz8ub25IdWRVcGRhdGUodGhpcy5nZXRIdWRTbmFwc2hvdCgpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJFbmQodmljdG9yeTogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9IHZpY3RvcnkgPyAndmljdG9yeScgOiAnZ2FtZW92ZXInO1xuICAgIHRoaXMuZW5kUmVhc29uID0gcmVhc29uO1xuICAgIHRoaXMuYXVkaW8/LnBsYXlTZngodmljdG9yeSA/ICd2aWN0b3J5JyA6ICdnYW1lb3ZlcicpO1xuICAgIGlmICh2aWN0b3J5KSB7XG4gICAgICBpZiAodGhpcy5zY29yZSA+IHRoaXMuYmVzdFNjb3JlKSB0aGlzLmJlc3RTY29yZSA9IE1hdGgucm91bmQodGhpcy5zY29yZSk7XG4gICAgICBpZiAodGhpcy5iZXN0RGF5cyA9PT0gbnVsbCB8fCB0aGlzLmRheSA8IHRoaXMuYmVzdERheXMpIHRoaXMuYmVzdERheXMgPSB0aGlzLmRheTtcbiAgICB9XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuZ2V0SHVkU25hcHNob3QoKTtcbiAgICB0aGlzLmNhbGxiYWNrcz8ub25IdWRVcGRhdGUoc25hcCk7XG4gICAgdGhpcy5jYWxsYmFja3M/Lm9uRW5kVm95YWdlKHZpY3RvcnksIHNuYXApO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jU2hpcFZpc3VhbHMoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNoaXBDb250YWluZXIpIHJldHVybjtcbiAgICB0aGlzLnNoaXBDb250YWluZXIuc2V0UG9zaXRpb24odGhpcy5zaGlwWCwgdGhpcy5zaGlwWSk7XG4gICAgLy8gY2FyYXZlbF9odWxsIHBvaW50cyBOb3J0aCAoLVBJLzIpLCBzbyBhZGQgUEkvMiB0byBhbGlnbiB3aXRoIGhlYWRpbmcgKDAgPSBFYXN0KVxuICAgIHRoaXMuc2hpcENvbnRhaW5lci5zZXRSb3RhdGlvbih0aGlzLmhlYWRpbmcgKyBNYXRoLlBJIC8gMik7XG5cbiAgICAvLyBMYXRlZW4gc2FpbHMgcm90YXRlIHRvIHNhaWxBbmdsZSBhbmQgYmlsbG93IGdlbnRseSB3aXRoIHdpbmQgc3RyZW5ndGhcbiAgICBjb25zdCBmbHV0dGVyID0gTWF0aC5zaW4odGhpcy5zaW1UaW1lICogKDUgKyB0aGlzLmN1cnJlbnRXaW5kLnN0cmVuZ3RoICogNCkpICogMC4wNDtcbiAgICBjb25zdCBiaWxsb3cgPSAwLjg1ICsgTWF0aC5taW4oMC4zNSwgdGhpcy5zcGVlZEtub3RzICogMC4wMykgKyBmbHV0dGVyO1xuICAgIHRoaXMubWFpblNhaWxTcHJpdGUuc2V0Um90YXRpb24odGhpcy5zYWlsQW5nbGUpO1xuICAgIHRoaXMubWFpblNhaWxTcHJpdGUuc2V0U2NhbGUoMC4yNiwgMC4yNiAqIGJpbGxvdyk7XG4gICAgdGhpcy5taXp6ZW5TYWlsU3ByaXRlLnNldFJvdGF0aW9uKHRoaXMuc2FpbEFuZ2xlICogMC45KTtcbiAgICB0aGlzLm1penplblNhaWxTcHJpdGUuc2V0U2NhbGUoMC4xNiwgMC4xNiAqIGJpbGxvdyk7XG5cbiAgICAvLyBEcmF3IHdha2UgZm9hbSwgbG9jYWwgd2luZCB2ZWN0b3IgYXJyb3csIENhcGUgYmVhcmluZyBjaGV2cm9uLCBhbmQgdW5jZXJ0YWludHkgcmluZ1xuICAgIHRoaXMud2FrZUdyYXBoaWNzLmNsZWFyKCk7XG5cbiAgICAvLyBXYWtlIGZvYW0gZG90c1xuICAgIGZvciAoY29uc3QgZCBvZiB0aGlzLndha2VEb3RzKSB7XG4gICAgICB0aGlzLndha2VHcmFwaGljcy5maWxsU3R5bGUoMHhmZGY3ZTYsIGQubGlmZSAqIDAuNjUpO1xuICAgICAgdGhpcy53YWtlR3JhcGhpY3MuZmlsbENpcmNsZShkLngsIGQueSwgMiArICgxIC0gZC5saWZlKSAqIDUpO1xuICAgIH1cblxuICAgIC8vIERlYWQtcmVja29uaW5nIHVuY2VydGFpbnR5IHJpbmcgd2hlbiBBc3Ryb2xhYmUgbG9jayBoYXMgZXhwaXJlZFxuICAgIGlmICh0aGlzLmxhdGl0dWRlTG9ja1RpbWVyIDw9IDAgJiYgdGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3QgcHVsc2VSID0gNDYgKyBNYXRoLnNpbih0aGlzLnNpbVRpbWUgKiAzKSAqIDQ7XG4gICAgICB0aGlzLndha2VHcmFwaGljcy5saW5lU3R5bGUoMiwgMHhhODMyMjYsIDAuNDUpO1xuICAgICAgdGhpcy53YWtlR3JhcGhpY3Muc3Ryb2tlQ2lyY2xlKHRoaXMuc2hpcFgsIHRoaXMuc2hpcFksIHB1bHNlUik7XG4gICAgfVxuXG4gICAgLy8gTG9jYWwgd2luZCBkaXJlY3Rpb24gaW5kaWNhdG9yIHJpbmcgYXJvdW5kIHNoaXBcbiAgICBjb25zdCB3QW5nID0gdGhpcy5jdXJyZW50V2luZC5hbmdsZTtcbiAgICBjb25zdCB3Q29sb3IgPSB0aGlzLmN1cnJlbnRXaW5kLmlzSGVhZHdpbmRCZWx0XG4gICAgICA/IDB4YTgzMjI2XG4gICAgICA6IHRoaXMuY3VycmVudFdpbmQuaXNEb2xkcnVtc1xuICAgICAgICA/IDB4OWU4YzY2XG4gICAgICAgIDogMHgyNjY1N2M7XG4gICAgY29uc3QgYXgxID0gdGhpcy5zaGlwWCArIE1hdGguY29zKHdBbmcpICogMzg7XG4gICAgY29uc3QgYXkxID0gdGhpcy5zaGlwWSArIE1hdGguc2luKHdBbmcpICogMzg7XG4gICAgY29uc3QgYXgyID0gdGhpcy5zaGlwWCArIE1hdGguY29zKHdBbmcpICogKDU0ICsgdGhpcy5jdXJyZW50V2luZC5zdHJlbmd0aCAqIDE0KTtcbiAgICBjb25zdCBheTIgPSB0aGlzLnNoaXBZICsgTWF0aC5zaW4od0FuZykgKiAoNTQgKyB0aGlzLmN1cnJlbnRXaW5kLnN0cmVuZ3RoICogMTQpO1xuICAgIHRoaXMud2FrZUdyYXBoaWNzLmxpbmVTdHlsZSgyLjYsIHdDb2xvciwgMC44KTtcbiAgICB0aGlzLndha2VHcmFwaGljcy5saW5lQmV0d2VlbihheDEsIGF5MSwgYXgyLCBheTIpO1xuICAgIC8vIEFycm93aGVhZFxuICAgIHRoaXMud2FrZUdyYXBoaWNzLmxpbmVCZXR3ZWVuKFxuICAgICAgYXgyLFxuICAgICAgYXkyLFxuICAgICAgYXgyIC0gTWF0aC5jb3Mod0FuZyAtIDAuNSkgKiA5LFxuICAgICAgYXkyIC0gTWF0aC5zaW4od0FuZyAtIDAuNSkgKiA5LFxuICAgICk7XG4gICAgdGhpcy53YWtlR3JhcGhpY3MubGluZUJldHdlZW4oXG4gICAgICBheDIsXG4gICAgICBheTIsXG4gICAgICBheDIgLSBNYXRoLmNvcyh3QW5nICsgMC41KSAqIDksXG4gICAgICBheTIgLSBNYXRoLnNpbih3QW5nICsgMC41KSAqIDksXG4gICAgKTtcblxuICAgIC8vIFN1YnRsZSBnb2xkZW4gQ2FwZSBvZiBHb29kIEhvcGUgYmVhcmluZyBwaXBcbiAgICBjb25zdCBjYXBlQW5nID0gTWF0aC5hdGFuMihDQVBFX1RJUC55ICsgNDUgLSB0aGlzLnNoaXBZLCBDQVBFX1RJUC54ICsgMTUgLSB0aGlzLnNoaXBYKTtcbiAgICBjb25zdCBjeCA9IHRoaXMuc2hpcFggKyBNYXRoLmNvcyhjYXBlQW5nKSAqIDY2O1xuICAgIGNvbnN0IGN5ID0gdGhpcy5zaGlwWSArIE1hdGguc2luKGNhcGVBbmcpICogNjY7XG4gICAgdGhpcy53YWtlR3JhcGhpY3MuZmlsbFN0eWxlKDB4ZDRhMTM4LCB0aGlzLmxhdGl0dWRlTG9ja1RpbWVyID4gMCA/IDAuOTUgOiAwLjQ1KTtcbiAgICB0aGlzLndha2VHcmFwaGljcy5maWxsQ2lyY2xlKGN4LCBjeSwgNC41KTtcbiAgfVxuXG4gIHByaXZhdGUgaW5pdFN0cmVhbWxpbmVzKCk6IHZvaWQge1xuICAgIHRoaXMuc3RyZWFtbGluZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE1MDsgaSsrKSB7XG4gICAgICB0aGlzLnN0cmVhbWxpbmVzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLnJhbmRvbSgpICogV09STERfV0lEVEgsXG4gICAgICAgIHk6IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9IRUlHSFQsXG4gICAgICAgIGxpZmU6IE1hdGgucmFuZG9tKCkgKiAyLjQsXG4gICAgICAgIG1heExpZmU6IDEuOCArIE1hdGgucmFuZG9tKCkgKiAxLjQsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVN0cmVhbWxpbmVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMud2luZEdyYXBoaWNzKSByZXR1cm47XG4gICAgdGhpcy53aW5kR3JhcGhpY3MuY2xlYXIoKTtcblxuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGNvbnN0IHZpZXcgPSBjYW0ud29ybGRWaWV3O1xuICAgIGNvbnN0IHBhZCA9IDEyMDtcblxuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnN0cmVhbWxpbmVzKSB7XG4gICAgICBzLmxpZmUgKz0gZHQ7XG4gICAgICBpZiAoXG4gICAgICAgIHMubGlmZSA+PSBzLm1heExpZmUgfHxcbiAgICAgICAgcy54IDwgdmlldy54IC0gcGFkIHx8XG4gICAgICAgIHMueCA+IHZpZXcucmlnaHQgKyBwYWQgfHxcbiAgICAgICAgcy55IDwgdmlldy55IC0gcGFkIHx8XG4gICAgICAgIHMueSA+IHZpZXcuYm90dG9tICsgcGFkXG4gICAgICApIHtcbiAgICAgICAgcy54ID0gdmlldy54IC0gcGFkICogMC41ICsgTWF0aC5yYW5kb20oKSAqICh2aWV3LndpZHRoICsgcGFkKTtcbiAgICAgICAgcy55ID0gdmlldy55IC0gcGFkICogMC41ICsgTWF0aC5yYW5kb20oKSAqICh2aWV3LmhlaWdodCArIHBhZCk7XG4gICAgICAgIHMubGlmZSA9IDA7XG4gICAgICAgIHMubWF4TGlmZSA9IDEuNiArIE1hdGgucmFuZG9tKCkgKiAxLjQ7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHcgPSBzYW1wbGVXaW5kKHMueCwgcy55KTtcbiAgICAgIGNvbnN0IHNwZCA9IDIyICsgdy5zdHJlbmd0aCAqIDU4O1xuICAgICAgY29uc3QgbnggPSBzLnggKyBNYXRoLmNvcyh3LmFuZ2xlKSAqIHNwZCAqIGR0O1xuICAgICAgY29uc3QgbnkgPSBzLnkgKyBNYXRoLnNpbih3LmFuZ2xlKSAqIHNwZCAqIGR0O1xuXG4gICAgICBjb25zdCBmYWRlID0gTWF0aC5zaW4oKHMubGlmZSAvIHMubWF4TGlmZSkgKiBNYXRoLlBJKTtcbiAgICAgIGNvbnN0IGxlbiA9IDE2ICsgdy5zdHJlbmd0aCAqIDI4O1xuICAgICAgY29uc3QgdHggPSBueCAtIE1hdGguY29zKHcuYW5nbGUpICogbGVuO1xuICAgICAgY29uc3QgdHkgPSBueSAtIE1hdGguc2luKHcuYW5nbGUpICogbGVuO1xuXG4gICAgICBjb25zdCBjb2xvciA9IHcuaXNIZWFkd2luZEJlbHQgPyAweGE4M2EyOCA6IHcuaXNEb2xkcnVtcyA/IDB4OWM4YjY4IDogMHgyYTZkODU7XG4gICAgICBjb25zdCBhbHBoYSA9IGZhZGUgKiAody5pc0RvbGRydW1zID8gMC4yOCA6IDAuNTIpO1xuXG4gICAgICB0aGlzLndpbmRHcmFwaGljcy5saW5lU3R5bGUody5pc0RvbGRydW1zID8gMS41IDogMi4xLCBjb2xvciwgYWxwaGEpO1xuICAgICAgdGhpcy53aW5kR3JhcGhpY3MubGluZUJldHdlZW4odHgsIHR5LCBueCwgbnkpO1xuXG4gICAgICAvLyBUaW55IHdpbmQgY2hldnJvbiBhdCB0aXBcbiAgICAgIGlmICghdy5pc0RvbGRydW1zKSB7XG4gICAgICAgIHRoaXMud2luZEdyYXBoaWNzLmxpbmVCZXR3ZWVuKFxuICAgICAgICAgIG54LFxuICAgICAgICAgIG55LFxuICAgICAgICAgIG54IC0gTWF0aC5jb3Mody5hbmdsZSAtIDAuNTUpICogNixcbiAgICAgICAgICBueSAtIE1hdGguc2luKHcuYW5nbGUgLSAwLjU1KSAqIDYsXG4gICAgICAgICk7XG4gICAgICAgIHRoaXMud2luZEdyYXBoaWNzLmxpbmVCZXR3ZWVuKFxuICAgICAgICAgIG54LFxuICAgICAgICAgIG55LFxuICAgICAgICAgIG54IC0gTWF0aC5jb3Mody5hbmdsZSArIDAuNTUpICogNixcbiAgICAgICAgICBueSAtIE1hdGguc2luKHcuYW5nbGUgKyAwLjU1KSAqIDYsXG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIHMueCA9IG54O1xuICAgICAgcy55ID0gbnk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJNaW5pbWFwKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5taW5pbWFwR3JhcGhpY3MpIHJldHVybjtcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5jbGVhcigpO1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICAvLyBIaWRlIG1pbmltYXAgb24gdmVyeSB0aW55IHNjcmVlbnMgaWYgY3Jvd2RlZCwgb3RoZXJ3aXNlIGFuY2hvciByaWdodCBzaWRlIGJlbG93IHRvcCBIVURcbiAgICBjb25zdCBzdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3Qgc2ggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBpZiAoc2ggPCAzNjApIHJldHVybjtcblxuICAgIGNvbnN0IG1hcFcgPSBzdyA8IDcwMCA/IDc4IDogMTA4O1xuICAgIGNvbnN0IG1hcEggPSBNYXRoLnJvdW5kKG1hcFcgKiAoV09STERfSEVJR0hUIC8gV09STERfV0lEVEgpKTtcbiAgICBjb25zdCBteCA9IHN3IC0gbWFwVyAtIDE0O1xuICAgIGNvbnN0IG15ID0gc2ggPCA1MDAgPyA1OCA6IDY4O1xuXG4gICAgLy8gUGFyY2htZW50IGZyYW1lXG4gICAgdGhpcy5taW5pbWFwR3JhcGhpY3MuZmlsbFN0eWxlKDB4ZjRlN2NiLCAwLjg4KTtcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5maWxsUm91bmRlZFJlY3QobXggLSA0LCBteSAtIDQsIG1hcFcgKyA4LCBtYXBIICsgOCwgNik7XG4gICAgdGhpcy5taW5pbWFwR3JhcGhpY3MubGluZVN0eWxlKDIsIDB4N2E1NTE5LCAwLjkyKTtcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5zdHJva2VSb3VuZGVkUmVjdChteCAtIDQsIG15IC0gNCwgbWFwVyArIDgsIG1hcEggKyA4LCA2KTtcblxuICAgIGNvbnN0IHN4ID0gbWFwVyAvIFdPUkxEX1dJRFRIO1xuICAgIGNvbnN0IHN5ID0gbWFwSCAvIFdPUkxEX0hFSUdIVDtcblxuICAgIC8vIERyYXcgc2ltcGxpZmllZCBsYW5kbWFzc2VzXG4gICAgdGhpcy5taW5pbWFwR3JhcGhpY3MuZmlsbFN0eWxlKDB4YzlhZDdhLCAwLjk1KTtcbiAgICBmb3IgKGNvbnN0IHBvbHkgb2YgTEFORF9QT0xZR09OUykge1xuICAgICAgdGhpcy5taW5pbWFwR3JhcGhpY3MuYmVnaW5QYXRoKCk7XG4gICAgICBwb2x5LnBvaW50cy5mb3JFYWNoKChwLCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgcHggPSBteCArIHAueCAqIHN4O1xuICAgICAgICBjb25zdCBweSA9IG15ICsgcC55ICogc3k7XG4gICAgICAgIGlmIChpZHggPT09IDApIHRoaXMubWluaW1hcEdyYXBoaWNzLm1vdmVUbyhweCwgcHkpO1xuICAgICAgICBlbHNlIHRoaXMubWluaW1hcEdyYXBoaWNzLmxpbmVUbyhweCwgcHkpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5jbG9zZVBhdGgoKTtcbiAgICAgIHRoaXMubWluaW1hcEdyYXBoaWNzLmZpbGxQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gUG9ydHMgYXMgdGlueSBibHVlIGRvdHNcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5maWxsU3R5bGUoMHgyZDY2N2UsIDAuOSk7XG4gICAgZm9yIChjb25zdCBwb3J0IG9mIFBPUlRTKSB7XG4gICAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5maWxsQ2lyY2xlKG14ICsgcG9ydC54ICogc3gsIG15ICsgcG9ydC55ICogc3ksIDIuMik7XG4gICAgfVxuXG4gICAgLy8gQ2FwZSBvZiBHb29kIEhvcGUgYmVhY29uXG4gICAgdGhpcy5taW5pbWFwR3JhcGhpY3MuZmlsbFN0eWxlKDB4YTgzMjI2LCAxKTtcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5maWxsQ2lyY2xlKG14ICsgKENBUEVfVElQLnggKyAxNSkgKiBzeCwgbXkgKyAoQ0FQRV9USVAueSArIDQ1KSAqIHN5LCAzLjYpO1xuXG4gICAgLy8gUGxheWVyIENhcmF2ZWwgZ29sZCBwaXBcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5maWxsU3R5bGUoMHhkNGExMzgsIDEpO1xuICAgIHRoaXMubWluaW1hcEdyYXBoaWNzLmxpbmVTdHlsZSgxLjQsIDB4MmIxZDEyLCAxKTtcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5maWxsQ2lyY2xlKG14ICsgdGhpcy5zaGlwWCAqIHN4LCBteSArIHRoaXMuc2hpcFkgKiBzeSwgMy44KTtcbiAgICB0aGlzLm1pbmltYXBHcmFwaGljcy5zdHJva2VDaXJjbGUobXggKyB0aGlzLnNoaXBYICogc3gsIG15ICsgdGhpcy5zaGlwWSAqIHN5LCAzLjgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBMYW5kUG9seWdvbiwgUG9ydERlZiwgUmVlZkRlZiwgVmVjMiwgV2luZFNhbXBsZSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgV09STERfV0lEVEggPSAyNDAwO1xuZXhwb3J0IGNvbnN0IFdPUkxEX0hFSUdIVCA9IDI4MDA7XG5cbi8qKiBTdGFydGluZyBjb29yZGluYXRlcyBvZmYgdGhlIGNvYXN0IG9mIExpc2JvbiAvIExhZ29zLCBQb3J0dWdhbCAqL1xuZXhwb3J0IGNvbnN0IFNUQVJUX1BPUzogVmVjMiA9IHsgeDogMTQ4NSwgeTogMjY1IH07XG5leHBvcnQgY29uc3QgU1RBUlRfSEVBRElORyA9IDIuMjU7IC8vIFNXLWlzaCAocmFkaWFuczogMCA9IEVhc3QsIFBJLzIgPSBTb3V0aCwgUEkgPSBXZXN0KVxuXG4vKiogQ2FwZSBvZiBHb29kIEhvcGUgcHJvbW9udG9yeSAmIGZpbmlzaCBiZWFjb24gKi9cbmV4cG9ydCBjb25zdCBDQVBFX1RJUDogVmVjMiA9IHsgeDogMTk5NSwgeTogMjUxMCB9O1xuZXhwb3J0IGNvbnN0IENBUEVfRklOSVNIX1ggPSAyMDI1O1xuZXhwb3J0IGNvbnN0IENBUEVfRklOSVNIX01JTl9ZID0gMjUwMDtcblxuLyoqIENvbnZlcnQgd29ybGQgWSB0byBsYXRpdHVkZSBpbiBkZWdyZWVzICgrTm9ydGgsIC1Tb3V0aCkgKi9cbmV4cG9ydCBmdW5jdGlvbiB3b3JsZFlUb0xhdGl0dWRlKHk6IG51bWJlcik6IG51bWJlciB7XG4gIGNvbnN0IHQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB5IC8gV09STERfSEVJR0hUKSk7XG4gIHJldHVybiA0NSAtIHQgKiA4NzsgLy8gNDVcdTAwQjBOIGF0IHRvcCwgNDJcdTAwQjBTIGF0IGJvdHRvbVxufVxuXG5leHBvcnQgZnVuY3Rpb24gbGF0aXR1ZGVUb1dvcmxkWShsYXREZWc6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiAoKDQ1IC0gbGF0RGVnKSAvIDg3KSAqIFdPUkxEX0hFSUdIVDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGZvcm1hdExhdGl0dWRlKGxhdERlZzogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgaGVtaSA9IGxhdERlZyA+PSAwID8gJ04nIDogJ1MnO1xuICBjb25zdCBhYnMgPSBNYXRoLmFicyhsYXREZWcpO1xuICBjb25zdCBkZWcgPSBNYXRoLmZsb29yKGFicyk7XG4gIGNvbnN0IG1pbiA9IE1hdGgucm91bmQoKGFicyAtIGRlZykgKiA2MCk7XG4gIGlmIChtaW4gPT09IDYwKSByZXR1cm4gYCR7ZGVnICsgMX1cdTAwQjAwMCcke2hlbWl9YDtcbiAgcmV0dXJuIGAke2RlZ31cdTAwQjAke1N0cmluZyhtaW4pLnBhZFN0YXJ0KDIsICcwJyl9JyR7aGVtaX1gO1xufVxuXG4vKiogRGVjb3JhdGl2ZSBjb21wYXNzIHJvc2UgcGxhY2VtZW50cyBvbiB0aGUgY2hhcnQgKi9cbmV4cG9ydCBjb25zdCBDT01QQVNTX1JPU0VTOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBzY2FsZTogbnVtYmVyOyBwcmltYXJ5PzogYm9vbGVhbiB9PiA9IFtcbiAgeyB4OiA3NjAsIHk6IDc0MCwgc2NhbGU6IDAuNzIsIHByaW1hcnk6IHRydWUgfSxcbiAgeyB4OiA5NjAsIHk6IDE5ODAsIHNjYWxlOiAwLjgyLCBwcmltYXJ5OiB0cnVlIH0sXG4gIHsgeDogMTY0MCwgeTogMTU4MCwgc2NhbGU6IDAuNTYgfSxcbiAgeyB4OiAxNDgwLCB5OiAyNTYwLCBzY2FsZTogMC42MiB9LFxuXTtcblxuLyoqIExhbmRtYXNzIHBvbHlnb25zIChJYmVyaWEsIEFmcmljYSwgQnJhemlsLCBBdGxhbnRpYyBJc2xhbmRzKSAqL1xuZXhwb3J0IGNvbnN0IExBTkRfUE9MWUdPTlM6IExhbmRQb2x5Z29uW10gPSBbXG4gIHtcbiAgICBuYW1lOiAnSUJFUklBJyxcbiAgICBsYWJlbFg6IDE3NjAsXG4gICAgbGFiZWxZOiAxNjUsXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDE1ODAsIHk6IDAgfSxcbiAgICAgIHsgeDogMjQwMCwgeTogMCB9LFxuICAgICAgeyB4OiAyNDAwLCB5OiAzMTUgfSxcbiAgICAgIHsgeDogMTg0MCwgeTogMzQ1IH0sXG4gICAgICB7IHg6IDE2OTAsIHk6IDM0MCB9LFxuICAgICAgeyB4OiAxNTk1LCB5OiAzMTUgfSxcbiAgICAgIHsgeDogMTU2MCwgeTogMjQ1IH0sXG4gICAgICB7IHg6IDE1NzAsIHk6IDEzNSB9LFxuICAgICAgeyB4OiAxNTQ1LCB5OiA1NSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnQUZSSUNBJyxcbiAgICBsYWJlbFg6IDIwNDAsXG4gICAgbGFiZWxZOiA4ODAsXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDE2NzUsIHk6IDM5MCB9LFxuICAgICAgeyB4OiAxODQwLCB5OiAzODUgfSxcbiAgICAgIHsgeDogMjQwMCwgeTogMzkwIH0sXG4gICAgICB7IHg6IDI0MDAsIHk6IDI0ODAgfSxcbiAgICAgIHsgeDogMjIxMCwgeTogMjQ5NSB9LFxuICAgICAgeyB4OiAyMDk1LCB5OiAyNTE1IH0sXG4gICAgICB7IHg6IDE5OTUsIHk6IDI1MjAgfSwgLy8gQ2FwZSBvZiBHb29kIEhvcGUgcHJvbW9udG9yeVxuICAgICAgeyB4OiAxOTQ1LCB5OiAyNDU1IH0sXG4gICAgICB7IHg6IDE5MTAsIHk6IDIzMzUgfSxcbiAgICAgIHsgeDogMTg3NSwgeTogMjE3MCB9LFxuICAgICAgeyB4OiAxODUwLCB5OiAxOTg1IH0sXG4gICAgICB7IHg6IDE4NzUsIHk6IDE4MDUgfSxcbiAgICAgIHsgeDogMTkyNSwgeTogMTY0NSB9LFxuICAgICAgeyB4OiAxOTYwLCB5OiAxNDg1IH0sXG4gICAgICB7IHg6IDE5NDAsIHk6IDEzNTUgfSwgLy8gR3VsZiBvZiBHdWluZWEgZWFzdFxuICAgICAgeyB4OiAxNzk1LCB5OiAxMzE1IH0sXG4gICAgICB7IHg6IDE2MjUsIHk6IDEzMDAgfSxcbiAgICAgIHsgeDogMTQ3NSwgeTogMTIxNSB9LFxuICAgICAgeyB4OiAxMzkwLCB5OiAxMTEwIH0sXG4gICAgICB7IHg6IDEzNTUsIHk6IDk4NSB9LCAvLyBDYXBlIFZlcmRlIC8gRGFrYXIgYnVsZ2VcbiAgICAgIHsgeDogMTM5NSwgeTogODY1IH0sXG4gICAgICB7IHg6IDE0MzUsIHk6IDczMCB9LFxuICAgICAgeyB4OiAxNDk1LCB5OiA2MTAgfSwgLy8gQ2FwZSBCb2phZG9yXG4gICAgICB7IHg6IDE1NzUsIHk6IDQ5NSB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBuYW1lOiAnVEVSUkEgREUgU0FOVEEgQ1JVWicsXG4gICAgbGFiZWxYOiAxNjUsXG4gICAgbGFiZWxZOiAxODgwLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiAwLCB5OiAxNTEwIH0sXG4gICAgICB7IHg6IDIxNSwgeTogMTU3NSB9LFxuICAgICAgeyB4OiAzODUsIHk6IDE2OTAgfSxcbiAgICAgIHsgeDogNDA1LCB5OiAxODE1IH0sXG4gICAgICB7IHg6IDM1MCwgeTogMTk2NSB9LFxuICAgICAgeyB4OiAyNTUsIHk6IDIxMjUgfSxcbiAgICAgIHsgeDogMTE1LCB5OiAyMjgwIH0sXG4gICAgICB7IHg6IDAsIHk6IDIzNTAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ01BREVJUkEnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiAxMjc4LCB5OiA0MTYgfSxcbiAgICAgIHsgeDogMTI5NiwgeTogNDA0IH0sXG4gICAgICB7IHg6IDEzMjAsIHk6IDQwNiB9LFxuICAgICAgeyB4OiAxMzM0LCB5OiA0MTggfSxcbiAgICAgIHsgeDogMTMyMiwgeTogNDMyIH0sXG4gICAgICB7IHg6IDEyOTgsIHk6IDQzNiB9LFxuICAgICAgeyB4OiAxMjgwLCB5OiA0MjggfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ0NBTkFSWSBJUy4nLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiAxMzQ4LCB5OiA1NTYgfSxcbiAgICAgIHsgeDogMTM2OCwgeTogNTQwIH0sXG4gICAgICB7IHg6IDEzOTYsIHk6IDUzOCB9LFxuICAgICAgeyB4OiAxNDE2LCB5OiA1NTAgfSxcbiAgICAgIHsgeDogMTQxMiwgeTogNTY4IH0sXG4gICAgICB7IHg6IDEzODgsIHk6IDU3NiB9LFxuICAgICAgeyB4OiAxMzYwLCB5OiA1NzIgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ0NBUEUgVkVSREUnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiAxMTAyLCB5OiA5NjYgfSxcbiAgICAgIHsgeDogMTEyMCwgeTogOTQ4IH0sXG4gICAgICB7IHg6IDExNDgsIHk6IDk0NiB9LFxuICAgICAgeyB4OiAxMTY4LCB5OiA5NjAgfSxcbiAgICAgIHsgeDogMTE2MiwgeTogOTgyIH0sXG4gICAgICB7IHg6IDExMzgsIHk6IDk5MiB9LFxuICAgICAgeyB4OiAxMTEyLCB5OiA5ODYgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgbmFtZTogJ1NULiBIRUxFTkEnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiAxNDA0LCB5OiAxOTU0IH0sXG4gICAgICB7IHg6IDE0MjAsIHk6IDE5MzggfSxcbiAgICAgIHsgeDogMTQ0MiwgeTogMTk0MCB9LFxuICAgICAgeyB4OiAxNDU2LCB5OiAxOTU2IH0sXG4gICAgICB7IHg6IDE0NDYsIHk6IDE5NzYgfSxcbiAgICAgIHsgeDogMTQyMiwgeTogMTk4MiB9LFxuICAgICAgeyB4OiAxNDA2LCB5OiAxOTcwIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbi8qKiBIaXN0b3JpY2FsIFN1cHBseSBQb3J0cyBhbG9uZyB0aGUgQXRsYW50aWMgcm91dGUgKi9cbmV4cG9ydCBjb25zdCBQT1JUUzogUG9ydERlZltdID0gW1xuICB7XG4gICAgaWQ6ICdtYWRlaXJhJyxcbiAgICBuYW1lOiAnRnVuY2hhbCwgTWFkZWlyYScsXG4gICAgcmVnaW9uOiAnTm9ydGggQXRsYW50aWMgT3V0cG9zdCcsXG4gICAgeDogMTI3MixcbiAgICB5OiA0MjIsXG4gICAgcmFkaXVzOiA4MixcbiAgICBkZXNjOiAnRnJlc2ggbW91bnRhaW4gc3ByaW5nIHdhdGVyIGFuZCBzd2VldCBvcmFuZ2VzIGJlZm9yZSB0aGUgbG9uZyBzb3V0aGVybiBjcm9zc2luZy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXBlX3ZlcmRlJyxcbiAgICBuYW1lOiAnUmliZWlyYSBHcmFuZGUsIENhcGUgVmVyZGUnLFxuICAgIHJlZ2lvbjogJ0dhdGV3YXkgdG8gdGhlIEd5cmUnLFxuICAgIHg6IDEwOTYsXG4gICAgeTogOTc0LFxuICAgIHJhZGl1czogODYsXG4gICAgZGVzYzogJ1N0b2NrIGNpdHJ1cyBhbmQgY2Fza3MgaGVyZSBiZWZvcmUgc3dpbmdpbmcgd2VzdCBhY3Jvc3MgdGhlIEVxdWF0b3JpYWwgRG9sZHJ1bXMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2FvX3RvbWUnLFxuICAgIG5hbWU6ICdTXHUwMEUzbyBUb21cdTAwRTkgQW5jaG9yYWdlJyxcbiAgICByZWdpb246ICdHdWxmIG9mIEd1aW5lYScsXG4gICAgeDogMTg0OCxcbiAgICB5OiAxMzkwLFxuICAgIHJhZGl1czogODQsXG4gICAgZGVzYzogJ0VtZXJnZW5jeSB0cm9waWNhbCBhbmNob3JhZ2UgZm9yIHNoaXBzIHRyYXBwZWQgYnkgY29hc3RhbCBoZWFkd2luZHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3RfaGVsZW5hJyxcbiAgICBuYW1lOiAnSmFtZXN0b3duIEJheSwgU3QuIEhlbGVuYScsXG4gICAgcmVnaW9uOiAnTWlkLUF0bGFudGljIFNhbmN0dWFyeScsXG4gICAgeDogMTM5NixcbiAgICB5OiAxOTYyLFxuICAgIHJhZGl1czogOTAsXG4gICAgZGVzYzogJ0Egdml0YWwgaXNsYW5kIHJlZnVnZSBpbiB0aGUgU291dGggQXRsYW50aWMgZ3lyZSB3aXRoIGZyZXNoIHdhdGVyIGFuZCB3aWxkIGxlbW9ucy4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICd3YWx2aXMnLFxuICAgIG5hbWU6ICdBbmdyYSBQZXF1ZW5hJyxcbiAgICByZWdpb246ICdTa2VsZXRvbiBDb2FzdCcsXG4gICAgeDogMTgyNSxcbiAgICB5OiAyMjI1LFxuICAgIHJhZGl1czogODIsXG4gICAgZGVzYzogJ1J1Z2dlZCBzb3V0aGVybiBhbmNob3JhZ2U7IHdhdGNoIGZvciBoaWRkZW4gY29hc3RhbCBzaG9hbHMgb24gYXBwcm9hY2guJyxcbiAgfSxcbl07XG5cbi8qKiBIaWRkZW4gU2hhbGxvdyBSZWVmcyBcdTIwMTQgY29uY2VudHJhdGVkIGFsb25nIHRoZSBBZnJpY2FuIGNvYXN0LCBDYXBlIEJvamFkb3IsIGFuZCBDYXBlIGFwcHJvYWNoZXMgKi9cbmV4cG9ydCBjb25zdCBSRUVGUzogUmVlZkRlZltdID0gW1xuICAvLyBNb3JvY2NhbiAmIENhcGUgQm9qYWRvciBzaG9hbHNcbiAgeyBpZDogJ3IxJywgeDogMTUwNSwgeTogNTE1LCByYWRpdXM6IDM0IH0sXG4gIHsgaWQ6ICdyMicsIHg6IDE0NDUsIHk6IDYzNSwgcmFkaXVzOiAzNiB9LFxuICB7IGlkOiAncjMnLCB4OiAxMzg1LCB5OiA3NjUsIHJhZGl1czogMzYgfSxcbiAgLy8gQmFuYyBkJ0FyZ3VpbiAmIFNlbmVnYWwgcmVlZnNcbiAgeyBpZDogJ3I0JywgeDogMTMyNSwgeTogODk1LCByYWRpdXM6IDM4IH0sXG4gIHsgaWQ6ICdyNScsIHg6IDEzMDAsIHk6IDEwMzAsIHJhZGl1czogMzYgfSxcbiAgeyBpZDogJ3I2JywgeDogMTM3MCwgeTogMTE2NSwgcmFkaXVzOiAzNCB9LFxuICAvLyBHdWxmIG9mIEd1aW5lYSBjb2FzdGFsIHNob2Fsc1xuICB7IGlkOiAncjcnLCB4OiAxNTEwLCB5OiAxMjcwLCByYWRpdXM6IDM2IH0sXG4gIHsgaWQ6ICdyOCcsIHg6IDE2ODUsIHk6IDEzNDUsIHJhZGl1czogMzYgfSxcbiAgeyBpZDogJ3I5JywgeDogMTg5NSwgeTogMTQ3NSwgcmFkaXVzOiAzNCB9LFxuICAvLyBBbmdvbGFuICYgTmFtaWJpYW4gY29hc3RhbCBoYXphcmRzIChwdW5pc2hlcyBodWdnaW5nIHRoZSBjb2FzdClcbiAgeyBpZDogJ3IxMCcsIHg6IDE4NjAsIHk6IDE2MjUsIHJhZGl1czogMzggfSxcbiAgeyBpZDogJ3IxMScsIHg6IDE4MTAsIHk6IDE3NzUsIHJhZGl1czogMzggfSxcbiAgeyBpZDogJ3IxMicsIHg6IDE3ODUsIHk6IDE5MzUsIHJhZGl1czogMzggfSxcbiAgeyBpZDogJ3IxMycsIHg6IDE3OTUsIHk6IDIwODUsIHJhZGl1czogMzYgfSxcbiAgeyBpZDogJ3IxNCcsIHg6IDE4MzUsIHk6IDIzMTAsIHJhZGl1czogMzggfSxcbiAgLy8gTWlkLW9jZWFuIHZvbGNhbmljIHJvY2tzIChzcGFyc2UpXG4gIHsgaWQ6ICdyMTUnLCB4OiAxMDEwLCB5OiAxMjEwLCByYWRpdXM6IDMyIH0sXG4gIHsgaWQ6ICdyMTYnLCB4OiA3OTAsIHk6IDE2NzUsIHJhZGl1czogMzIgfSxcbiAgeyBpZDogJ3IxNycsIHg6IDExOTAsIHk6IDIzNDAsIHJhZGl1czogMzQgfSxcbiAgLy8gQ2FwZSBvZiBHb29kIEhvcGUgYXBwcm9hY2hlcyAocmVxdWlyZXMgY2FyZWZ1bCBoZWFkaW5nKVxuICB7IGlkOiAncjE4JywgeDogMTg5MCwgeTogMjQ1MCwgcmFkaXVzOiAzNCB9LFxuICB7IGlkOiAncjE5JywgeDogMTk0NSwgeTogMjU2NSwgcmFkaXVzOiAzNCB9LFxuICB7IGlkOiAncjIwJywgeDogMTc1NSwgeTogMjUzMCwgcmFkaXVzOiAzNCB9LFxuXTtcblxuLyoqXG4gKiBTYW1wbGVzIHRoZSBhdXRoZW50aWMgMTV0aC1jZW50dXJ5IEF0bGFudGljIE9jZWFuIHdpbmQgdmVjdG9yIGZpZWxkIChWb2x0YSBkbyBNYXIpLlxuICogLSBOb3J0aCBvZiA4XHUwMEIwTjogU3Ryb25nIE5FIFRyYWRlIFdpbmRzIGJsb3dpbmcgU1cuXG4gKiAtIEVxdWF0b3JpYWwgYmVsdCAoNlx1MDBCME4gdG8gMlx1MDBCMFMpOiBFcXVhdG9yaWFsIERvbGRydW1zIChjYWxtLCB3aWRlci9zdHJvbmdlciBuZWFyIEFmcmljYSwgbmFycm93ZXIgaW4gdGhlIFdlc3QpLlxuICogLSBIdWdnaW5nIFdlc3QgQWZyaWNhIHNvdXRoIG9mIDJcdTAwQjBTOiBQZXJzaXN0ZW50IFNvdXRoZXJseSBCZW5ndWVsYSBIZWFkd2luZHMgYmxvd2luZyBOTlchXG4gKiAtIENlbnRyYWwgJiBXZXN0ZXJuIFNvdXRoIEF0bGFudGljICg0XHUwMEIwUyB0byAyNlx1MDBCMFMpOiBTRSBUcmFkZSBXaW5kcyAmIEJyYXppbCBDdXJyZW50IHN3ZWVwaW5nIFNXL1MgaW50byB0aGUgZ3lyZS5cbiAqIC0gU291dGggb2YgMjZcdTAwQjBTOiBQb3dlcmZ1bCBSb2FyaW5nIFdlc3RlcmxpZXMgYmxvd2luZyBzdHJhaWdodCBFYXN0IHRvd2FyZCB0aGUgQ2FwZSBvZiBHb29kIEhvcGUhXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzYW1wbGVXaW5kKHg6IG51bWJlciwgeTogbnVtYmVyKTogV2luZFNhbXBsZSB7XG4gIGNvbnN0IGxhdCA9IHdvcmxkWVRvTGF0aXR1ZGUoeSk7XG4gIGNvbnN0IG54ID0geCAvIFdPUkxEX1dJRFRIOyAvLyAwID0gV2VzdCAoQnJhemlsKSwgMSA9IEVhc3QgKEFmcmljYSlcblxuICAvLyAxLiBFcXVhdG9yaWFsIERvbGRydW1zIChJVENaKVxuICAvLyBOYXJyb3dlciBpbiB0aGUgd2VzdCAofmxhdCAtMSB0byA0KSwgd2lkZXIgJiBkZWFkbGllciBpbiB0aGUgR3VsZiBvZiBHdWluZWEgKH5sYXQgLTMgdG8gNylcbiAgY29uc3QgZG9sZHJ1bUNlbnRlciA9IDIuMDtcbiAgY29uc3QgZG9sZHJ1bUhhbGZXaWR0aCA9IDIuNiArIE1hdGgubWF4KDAsIG54IC0gMC4zNSkgKiA2LjI7XG4gIGNvbnN0IGRpc3RGcm9tRG9sZHJ1bSA9IE1hdGguYWJzKGxhdCAtIGRvbGRydW1DZW50ZXIpO1xuICBpZiAoZGlzdEZyb21Eb2xkcnVtIDwgZG9sZHJ1bUhhbGZXaWR0aCkge1xuICAgIGNvbnN0IGNhbG1GYWN0b3IgPSAxIC0gZGlzdEZyb21Eb2xkcnVtIC8gZG9sZHJ1bUhhbGZXaWR0aDtcbiAgICBjb25zdCBzdHJlbmd0aCA9IDAuMTYgKyAoMSAtIGNhbG1GYWN0b3IpICogMC4zNDtcbiAgICAvLyBTbGlnaHQgd2VzdHdhcmQgZHJpZnQgaW4gd2VzdGVybiBkb2xkcnVtcyBzbyBzd2luZ2luZyB3ZXN0IGNyb3NzZXMgZmFzdGVyXG4gICAgY29uc3QgYW5nbGUgPSBueCA8IDAuNDggPyAyLjE1IDogMS43NTtcbiAgICByZXR1cm4ge1xuICAgICAgYW5nbGUsXG4gICAgICBzdHJlbmd0aCxcbiAgICAgIHpvbmVOYW1lOiAnRXF1YXRvcmlhbCBEb2xkcnVtcycsXG4gICAgICBpc0RvbGRydW1zOiB0cnVlLFxuICAgICAgaXNIZWFkd2luZEJlbHQ6IGZhbHNlLFxuICAgIH07XG4gIH1cblxuICAvLyAyLiBOb3J0aGVybiBIZW1pc3BoZXJlOiBOb3J0aGVhc3QgVHJhZGUgV2luZHMgKGJsb3dpbmcgU1c6IH4xMzVcdTAwQjAgLyAyLjM1IHJhZClcbiAgaWYgKGxhdCA+IGRvbGRydW1DZW50ZXIpIHtcbiAgICBpZiAobGF0ID4gMzIgJiYgbnggPCAwLjQyKSB7XG4gICAgICAvLyBBem9yZXMgSGlnaCAvIE5vcnRoIEF0bGFudGljIFdlc3RlcmxpZXMgcmV0dXJuaW5nIG5vcnRoLWVhc3RcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGFuZ2xlOiAtMC4zNSxcbiAgICAgICAgc3RyZW5ndGg6IDEuMDUsXG4gICAgICAgIHpvbmVOYW1lOiAnQXpvcmVzIFdlc3RlcmxpZXMnLFxuICAgICAgICBpc0RvbGRydW1zOiBmYWxzZSxcbiAgICAgICAgaXNIZWFkd2luZEJlbHQ6IGZhbHNlLFxuICAgICAgfTtcbiAgICB9XG4gICAgLy8gU3Ryb25nIE5FIFRyYWRlIFdpbmRzIGJsb3dpbmcgU1cgKGFuZ2xlIH4yLjE4IHJhZCA9IFNTVy1TVylcbiAgICBjb25zdCB0cmFkZVN0cmVuZ3RoID0gMS4wNSArIE1hdGguc2luKCgobGF0IC0gNikgLyAzNCkgKiBNYXRoLlBJKSAqIDAuMzI7XG4gICAgY29uc3QgYW5nbGUgPSAyLjA1ICsgKG54IC0gMC41KSAqIDAuMzU7IC8vIHB1c2hlcyBnZW50bHkgU1cgYXdheSBmcm9tIEFmcmljYVxuICAgIHJldHVybiB7XG4gICAgICBhbmdsZSxcbiAgICAgIHN0cmVuZ3RoOiB0cmFkZVN0cmVuZ3RoLFxuICAgICAgem9uZU5hbWU6ICdORSBUcmFkZSBXaW5kcycsXG4gICAgICBpc0RvbGRydW1zOiBmYWxzZSxcbiAgICAgIGlzSGVhZHdpbmRCZWx0OiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgLy8gMy4gU291dGhlcm4gSGVtaXNwaGVyZTogQWZyaWNhbiBDb2FzdGFsIEhlYWR3aW5kIEJlbHQgKEJlbmd1ZWxhIFNvdXRoZXJsaWVzKVxuICAvLyBIdWdnaW5nIHRoZSBBZnJpY2FuIGNvYXN0ICh4ID4gMTQyMCkgYmV0d2VlbiAyXHUwMEIwUyBhbmQgMzJcdTAwQjBTIGhpdHMgcmVsZW50bGVzcyBOTlcgaGVhZHdpbmRzIVxuICBpZiAobGF0IDwgLTIgJiYgbGF0ID4gLTMyICYmIHggPiAxNDIwKSB7XG4gICAgY29uc3QgY29hc3RGYWN0b3IgPSBNYXRoLm1pbigxLCAoeCAtIDE0MjApIC8gMzYwKTtcbiAgICAvLyBCbG93cyBOb3J0aC1Ob3J0aHdlc3QgKC0xLjc1IHJhZCkgZGlyZWN0bHkgYWdhaW5zdCBzb3V0aGJvdW5kIHNoaXBzIVxuICAgIGNvbnN0IGFuZ2xlID0gLTEuNzggLSBjb2FzdEZhY3RvciAqIDAuMTI7XG4gICAgY29uc3Qgc3RyZW5ndGggPSAwLjg1ICsgY29hc3RGYWN0b3IgKiAwLjQ1O1xuICAgIHJldHVybiB7XG4gICAgICBhbmdsZSxcbiAgICAgIHN0cmVuZ3RoLFxuICAgICAgem9uZU5hbWU6ICdDb2FzdGFsIEhlYWR3aW5kcycsXG4gICAgICBpc0RvbGRydW1zOiBmYWxzZSxcbiAgICAgIGlzSGVhZHdpbmRCZWx0OiB0cnVlLFxuICAgIH07XG4gIH1cblxuICAvLyA0LiBTb3V0aCBBdGxhbnRpYyBXZXN0ZXJsaWVzIChSb2FyaW5nIEZvcnRpZXMsIHNvdXRoIG9mIDI1XHUwMEIwUylcbiAgLy8gU3dlZXBzIHN0cm9uZ2x5IEVhc3QtU291dGhlYXN0IHN0cmFpZ2h0IGFyb3VuZCB0aGUgQ2FwZSBvZiBHb29kIEhvcGUhXG4gIGlmIChsYXQgPD0gLTI1KSB7XG4gICAgY29uc3QgYmVsdFQgPSBNYXRoLm1pbigxLCAoLTI1IC0gbGF0KSAvIDExKTtcbiAgICBjb25zdCBhbmdsZSA9IDAuMTQgLSBiZWx0VCAqIDAuMTQ7IC8vIEVTRSAtPiBwdXJlIEVhc3QgKDAgcmFkKVxuICAgIGNvbnN0IHN0cmVuZ3RoID0gMS4xNSArIGJlbHRUICogMC40NTtcbiAgICByZXR1cm4ge1xuICAgICAgYW5nbGUsXG4gICAgICBzdHJlbmd0aCxcbiAgICAgIHpvbmVOYW1lOiAnU291dGggV2VzdGVybGllcycsXG4gICAgICBpc0RvbGRydW1zOiBmYWxzZSxcbiAgICAgIGlzSGVhZHdpbmRCZWx0OiBmYWxzZSxcbiAgICB9O1xuICB9XG5cbiAgLy8gNS4gU291dGggQXRsYW50aWMgR3lyZSAoVm9sdGEgZG8gTWFyKTogU0UgVHJhZGVzIGN1cnZpbmcgU1cgLT4gU291dGggLT4gU0VcbiAgLy8gQmV0d2VlbiAyXHUwMEIwUyBhbmQgMjVcdTAwQjBTIGluIHRoZSBjZW50cmFsL3dlc3Rlcm4gQXRsYW50aWNcbiAgY29uc3QgZ3lyZVQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCAoLWxhdCAtIDIpIC8gMjMpKTsgLy8gMCBuZWFyIGVxdWF0b3IsIDEgbmVhciAyNVx1MDBCMFNcbiAgLy8gSW4gdGhlIHdlc3QgKHggPCAxMDUwKSwgd2luZCBjdXJ2ZXMgc3Ryb25nbHkgc291dGh3YXJkIHRoZW4gc291dGhlYXN0d2FyZCFcbiAgY29uc3Qgd2VzdEJvb3N0ID0gTWF0aC5tYXgoMCwgMSAtIHggLyAxMzUwKTtcbiAgLy8gQW5nbGUgdHJhbnNpdGlvbnMgc21vb3RobHkgZnJvbSBTVyAoMi4yNSkgLT4gU291dGggKDEuNTcpIC0+IFNFICgwLjU1KVxuICBjb25zdCBhbmdsZSA9IDIuMjUgKiAoMSAtIGd5cmVUKSArIDAuNDIgKiBneXJlVCAtIHdlc3RCb29zdCAqIDAuMjUgKiAoMSAtIGd5cmVUKTtcbiAgY29uc3Qgc3RyZW5ndGggPSAxLjAgKyB3ZXN0Qm9vc3QgKiAwLjQyICsgZ3lyZVQgKiAwLjE4O1xuICByZXR1cm4ge1xuICAgIGFuZ2xlLFxuICAgIHN0cmVuZ3RoLFxuICAgIHpvbmVOYW1lOiB3ZXN0Qm9vc3QgPiAwLjMgPyAnVm9sdGEgZG8gTWFyIEd5cmUnIDogJ1NFIFRyYWRlIFdpbmRzJyxcbiAgICBpc0RvbGRydW1zOiBmYWxzZSxcbiAgICBpc0hlYWR3aW5kQmVsdDogZmFsc2UsXG4gIH07XG59XG5cbi8qKiBQb2ludC1pbi1wb2x5Z29uIHJheWNhc3QgdGVzdCAqL1xuZXhwb3J0IGZ1bmN0aW9uIHBvaW50SW5Qb2x5Z29uKHg6IG51bWJlciwgeTogbnVtYmVyLCBwdHM6IFZlYzJbXSk6IGJvb2xlYW4ge1xuICBsZXQgaW5zaWRlID0gZmFsc2U7XG4gIGZvciAobGV0IGkgPSAwLCBqID0gcHRzLmxlbmd0aCAtIDE7IGkgPCBwdHMubGVuZ3RoOyBqID0gaSsrKSB7XG4gICAgY29uc3QgeGkgPSBwdHNbaV0ueDtcbiAgICBjb25zdCB5aSA9IHB0c1tpXS55O1xuICAgIGNvbnN0IHhqID0gcHRzW2pdLng7XG4gICAgY29uc3QgeWogPSBwdHNbal0ueTtcbiAgICBjb25zdCBpbnRlcnNlY3QgPSB5aSA+IHkgIT09IHlqID4geSAmJiB4IDwgKCh4aiAtIHhpKSAqICh5IC0geWkpKSAvICh5aiAtIHlpICsgMWUtOSkgKyB4aTtcbiAgICBpZiAoaW50ZXJzZWN0KSBpbnNpZGUgPSAhaW5zaWRlO1xuICB9XG4gIHJldHVybiBpbnNpZGU7XG59XG5cbi8qKiBTaG9ydGVzdCBkaXN0YW5jZSAmIHB1c2gtb3V0IG5vcm1hbCBmcm9tIGEgcG9pbnQgdG8gYSBwb2x5Z29uJ3MgZWRnZXMgKi9cbmV4cG9ydCBmdW5jdGlvbiBkaXN0YW5jZVRvUG9seWdvbkVkZ2UoeDogbnVtYmVyLCB5OiBudW1iZXIsIHB0czogVmVjMltdKTogeyBkaXN0OiBudW1iZXI7IG54OiBudW1iZXI7IG55OiBudW1iZXIgfSB7XG4gIGxldCBiZXN0RGlzdFNxID0gSW5maW5pdHk7XG4gIGxldCBiZXN0UHggPSB4O1xuICBsZXQgYmVzdFB5ID0geTtcblxuICBmb3IgKGxldCBpID0gMCwgaiA9IHB0cy5sZW5ndGggLSAxOyBpIDwgcHRzLmxlbmd0aDsgaiA9IGkrKykge1xuICAgIGNvbnN0IGF4ID0gcHRzW2pdLng7XG4gICAgY29uc3QgYXkgPSBwdHNbal0ueTtcbiAgICBjb25zdCBieCA9IHB0c1tpXS54O1xuICAgIGNvbnN0IGJ5ID0gcHRzW2ldLnk7XG4gICAgY29uc3QgYWJ4ID0gYnggLSBheDtcbiAgICBjb25zdCBhYnkgPSBieSAtIGF5O1xuICAgIGNvbnN0IGxlblNxID0gYWJ4ICogYWJ4ICsgYWJ5ICogYWJ5IHx8IDE7XG4gICAgY29uc3QgdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsICgoeCAtIGF4KSAqIGFieCArICh5IC0gYXkpICogYWJ5KSAvIGxlblNxKSk7XG4gICAgY29uc3QgcHggPSBheCArIHQgKiBhYng7XG4gICAgY29uc3QgcHkgPSBheSArIHQgKiBhYnk7XG4gICAgY29uc3QgZHggPSB4IC0gcHg7XG4gICAgY29uc3QgZHkgPSB5IC0gcHk7XG4gICAgY29uc3QgZFNxID0gZHggKiBkeCArIGR5ICogZHk7XG4gICAgaWYgKGRTcSA8IGJlc3REaXN0U3EpIHtcbiAgICAgIGJlc3REaXN0U3EgPSBkU3E7XG4gICAgICBiZXN0UHggPSBweDtcbiAgICAgIGJlc3RQeSA9IHB5O1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGRpc3QgPSBNYXRoLnNxcnQoYmVzdERpc3RTcSk7XG4gIGNvbnN0IG54ID0gZGlzdCA+IDFlLTQgPyAoeCAtIGJlc3RQeCkgLyBkaXN0IDogMDtcbiAgY29uc3QgbnkgPSBkaXN0ID4gMWUtNCA/ICh5IC0gYmVzdFB5KSAvIGRpc3QgOiAtMTtcbiAgcmV0dXJuIHsgZGlzdCwgbngsIG55IH07XG59XG5cbi8qKlxuICogQ2hlY2tzIGlmIHNoaXAgY2lyY2xlICh4LCB5LCByYWRpdXMpIGNvbGxpZGVzIHdpdGggYW55IGxhbmRtYXNzLlxuICogUmV0dXJucyBwdXNoLW91dCB2ZWN0b3IgeyB4LCB5IH0gaWYgY29sbGlkaW5nLCBvciBudWxsLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVzb2x2ZUxhbmRDb2xsaXNpb24oeDogbnVtYmVyLCB5OiBudW1iZXIsIHNoaXBSYWRpdXM6IG51bWJlcik6IFZlYzIgfCBudWxsIHtcbiAgZm9yIChjb25zdCBwb2x5IG9mIExBTkRfUE9MWUdPTlMpIHtcbiAgICBjb25zdCBpbnNpZGUgPSBwb2ludEluUG9seWdvbih4LCB5LCBwb2x5LnBvaW50cyk7XG4gICAgY29uc3QgZWRnZSA9IGRpc3RhbmNlVG9Qb2x5Z29uRWRnZSh4LCB5LCBwb2x5LnBvaW50cyk7XG4gICAgaWYgKGluc2lkZSkge1xuICAgICAgLy8gUHVzaCBvdXR3YXJkIG9wcG9zaXRlIHRvIGVkZ2UgdmVjdG9yXG4gICAgICByZXR1cm4ge1xuICAgICAgICB4OiAtZWRnZS5ueCAqIChlZGdlLmRpc3QgKyBzaGlwUmFkaXVzICsgMiksXG4gICAgICAgIHk6IC1lZGdlLm55ICogKGVkZ2UuZGlzdCArIHNoaXBSYWRpdXMgKyAyKSxcbiAgICAgIH07XG4gICAgfVxuICAgIGlmIChlZGdlLmRpc3QgPCBzaGlwUmFkaXVzKSB7XG4gICAgICBjb25zdCBwdXNoID0gc2hpcFJhZGl1cyAtIGVkZ2UuZGlzdCArIDE7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB4OiBlZGdlLm54ICogcHVzaCxcbiAgICAgICAgeTogZWRnZS5ueSAqIHB1c2gsXG4gICAgICB9O1xuICAgIH1cbiAgfVxuICByZXR1cm4gbnVsbDtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQge1xuICBDQVBFX0ZJTklTSF9NSU5fWSxcbiAgQ0FQRV9GSU5JU0hfWCxcbiAgQ0FQRV9USVAsXG4gIENPTVBBU1NfUk9TRVMsXG4gIExBTkRfUE9MWUdPTlMsXG4gIGxhdGl0dWRlVG9Xb3JsZFksXG4gIFdPUkxEX0hFSUdIVCxcbiAgV09STERfV0lEVEgsXG59IGZyb20gJy4vbWFwRGF0YSc7XG5cbmV4cG9ydCBjb25zdCBDSEFSVF9URVhUVVJFX0tFWSA9ICdwb3J0b2xhbl9jaGFydF9vdmVybGF5JztcblxuLyoqXG4gKiBSZW5kZXJzIHRoZSAxNXRoLWNlbnR1cnkgcG9ydG9sYW4gY29hc3RsaW5lcywgY29hc3RhbCB3YXRlciByaXBwbGUgaGF0Y2hpbmcsXG4gKiByaHVtYiBsaW5lcywgbGF0aXR1ZGUgcGFyYWxsZWxzLCBtb3VudGFpbiBzdHJva2VzLCBhbmQgQ2FwZSBvZiBHb29kIEhvcGUgYmVhY29uXG4gKiBvbnRvIGEgY2FjaGVkIFBoYXNlciBjYW52YXMgdGV4dHVyZS5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGVuc3VyZVBvcnRvbGFuQ2hhcnRUZXh0dXJlKHNjZW5lOiBQaGFzZXIuU2NlbmUpOiB2b2lkIHtcbiAgaWYgKHNjZW5lLnRleHR1cmVzLmV4aXN0cyhDSEFSVF9URVhUVVJFX0tFWSkpIHJldHVybjtcblxuICBjb25zdCBjYW52YXNUZXggPSBzY2VuZS50ZXh0dXJlcy5jcmVhdGVDYW52YXMoQ0hBUlRfVEVYVFVSRV9LRVksIFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQpO1xuICBpZiAoIWNhbnZhc1RleCkgcmV0dXJuO1xuICBjb25zdCBjdHggPSBjYW52YXNUZXguZ2V0Q29udGV4dCgpO1xuICBjdHguY2xlYXJSZWN0KDAsIDAsIFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQpO1xuXG4gIC8vIDEuIERlbGljYXRlIHBvcnRvbGFuIHJodW1iIGxpbmVzIHJhZGlhdGluZyBmcm9tIHByaW1hcnkgY29tcGFzcyByb3Nlc1xuICBjdHguc2F2ZSgpO1xuICBmb3IgKGNvbnN0IHJvc2Ugb2YgQ09NUEFTU19ST1NFUykge1xuICAgIGNvbnN0IHJheXMgPSByb3NlLnByaW1hcnkgPyAxNiA6IDg7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCByYXlzOyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IChpIC8gcmF5cykgKiBNYXRoLlBJICogMjtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8ocm9zZS54LCByb3NlLnkpO1xuICAgICAgY3R4LmxpbmVUbyhyb3NlLnggKyBNYXRoLmNvcyhhbmcpICogMjYwMCwgcm9zZS55ICsgTWF0aC5zaW4oYW5nKSAqIDI2MDApO1xuICAgICAgaWYgKGkgJSA0ID09PSAwKSB7XG4gICAgICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDEzOCwgNDQsIDM0LCAwLjE0KSc7IC8vIENhcmRpbmFsIHZlcm1pbGlvbiByaHVtYlxuICAgICAgICBjdHgubGluZVdpZHRoID0gMS40O1xuICAgICAgfSBlbHNlIGlmIChpICUgMiA9PT0gMCkge1xuICAgICAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg0MiwgOTIsIDc0LCAwLjEyKSc7IC8vIEhhbGYtd2luZCBncmVlbiByaHVtYlxuICAgICAgICBjdHgubGluZVdpZHRoID0gMS4wO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNjUsIDQ0LCAyNCwgMC4xMCknOyAvLyBRdWFydGVyLXdpbmQgc2VwaWEgcmh1bWJcbiAgICAgICAgY3R4LmxpbmVXaWR0aCA9IDAuODtcbiAgICAgIH1cbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG4gIH1cbiAgY3R4LnJlc3RvcmUoKTtcblxuICAvLyAyLiBMYXRpdHVkZSBwYXJhbGxlbHMgKFRyb3BpYyBvZiBDYW5jZXIsIEVxdWF0b3IsIFRyb3BpYyBvZiBDYXByaWNvcm4sIENhcGUgMzRcdTAwQjBTKVxuICBjb25zdCBwYXJhbGxlbHMgPSBbXG4gICAgeyBsYXQ6IDIzLjUsIGxhYmVsOiAnVFJPUElDIE9GIENBTkNFUiBcdTAwQjcgMjMuNVx1MDBCME4nLCBjb2xvcjogJ3JnYmEoOTIsIDYyLCAzNCwgMC4yNSknLCBkYXNoOiBbMTAsIDhdIH0sXG4gICAgeyBsYXQ6IDAsIGxhYmVsOiAnRVFVQVRPUiBcdTAwQjcgMFx1MDBCMCAoRE9MRFJVTVMpJywgY29sb3I6ICdyZ2JhKDE2OCwgNTAsIDM4LCAwLjM0KScsIGRhc2g6IFsxNCwgNl0gfSxcbiAgICB7IGxhdDogLTIzLjUsIGxhYmVsOiAnVFJPUElDIE9GIENBUFJJQ09STiBcdTAwQjcgMjMuNVx1MDBCMFMnLCBjb2xvcjogJ3JnYmEoOTIsIDYyLCAzNCwgMC4yNSknLCBkYXNoOiBbMTAsIDhdIH0sXG4gICAgeyBsYXQ6IC0zNC40LCBsYWJlbDogJ0NBUEUgTEFUSVRVREUgXHUwMEI3IDM0XHUwMEIwUycsIGNvbG9yOiAncmdiYSg0NSwgMTAyLCAxMjYsIDAuMzYpJywgZGFzaDogWzgsIDZdIH0sXG4gIF07XG5cbiAgY3R4LnNhdmUoKTtcbiAgY3R4LmZvbnQgPSAnNzAwIDE2cHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgZm9yIChjb25zdCBwIG9mIHBhcmFsbGVscykge1xuICAgIGNvbnN0IHB5ID0gbGF0aXR1ZGVUb1dvcmxkWShwLmxhdCk7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5zZXRMaW5lRGFzaChwLmRhc2gpO1xuICAgIGN0eC5tb3ZlVG8oMCwgcHkpO1xuICAgIGN0eC5saW5lVG8oV09STERfV0lEVEgsIHB5KTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBwLmNvbG9yO1xuICAgIGN0eC5saW5lV2lkdGggPSBwLmxhdCA9PT0gMCA/IDIuMCA6IDEuMztcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICBjdHguc2V0TGluZURhc2goW10pO1xuICAgIGN0eC5maWxsU3R5bGUgPSBwLmNvbG9yLnJlcGxhY2UoL1tcXGQuXStcXCkkLywgJzAuNzgpJyk7XG4gICAgY3R4LmZpbGxUZXh0KHAubGFiZWwsIDQyLCBweSAtIDgpO1xuICB9XG4gIGN0eC5yZXN0b3JlKCk7XG5cbiAgLy8gMy4gU3VidGxlIFZvbHRhIGRvIE1hciBkYXNoZWQgZ3VpZGUgYXJjIGluIHRoZSBTb3V0aCBBdGxhbnRpYyAoY2FydG9ncmFwaGljIGhpbnQpXG4gIGN0eC5zYXZlKCk7XG4gIGN0eC5iZWdpblBhdGgoKTtcbiAgY3R4LnNldExpbmVEYXNoKFsxMiwgMTJdKTtcbiAgY3R4Lm1vdmVUbygxNDYwLCAzMTApO1xuICBjdHguYmV6aWVyQ3VydmVUbygxMDgwLCA3MjAsIDYyMCwgMTQ4MCwgNjYwLCAyMTIwKTtcbiAgY3R4LmJlemllckN1cnZlVG8oNzAwLCAyNTAwLCAxMzQwLCAyNjEwLCAyMDYwLCAyNTk1KTtcbiAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNDUsIDEwMiwgMTI2LCAwLjI0KSc7XG4gIGN0eC5saW5lV2lkdGggPSAzO1xuICBjdHguc3Ryb2tlKCk7XG4gIGN0eC5zZXRMaW5lRGFzaChbXSk7XG4gIGN0eC5mb250ID0gJzcwMCAxOHB4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZic7XG4gIGN0eC5maWxsU3R5bGUgPSAncmdiYSg0NSwgMTAyLCAxMjYsIDAuNDUpJztcbiAgY3R4LmZpbGxUZXh0KCdWT0xUQSBETyBNQVIgXHUwMEI3IEFUTEFOVElDIEdZUkUnLCA1NDAsIDIxOTApO1xuICBjdHgucmVzdG9yZSgpO1xuXG4gIC8vIDQuIENvYXN0YWwgd2F0ZXIgcmlwcGxlIGF1cmEgJiBoYW5kLWlua2VkIHBhcmNobWVudCBsYW5kbWFzc2VzXG4gIGZvciAoY29uc3QgcG9seSBvZiBMQU5EX1BPTFlHT05TKSB7XG4gICAgY29uc3QgdHJhY2VQb2x5ID0gKCkgPT4ge1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgcG9seS5wb2ludHMuZm9yRWFjaCgocHQsIGlkeCkgPT4ge1xuICAgICAgICBpZiAoaWR4ID09PSAwKSBjdHgubW92ZVRvKHB0LngsIHB0LnkpO1xuICAgICAgICBlbHNlIGN0eC5saW5lVG8ocHQueCwgcHQueSk7XG4gICAgICB9KTtcbiAgICAgIGN0eC5jbG9zZVBhdGgoKTtcbiAgICB9O1xuXG4gICAgLy8gT3V0ZXIgY29hc3RhbCB0dXJxdW9pc2Uvc2VwaWEgcmlwcGxlIHJpbmdzXG4gICAgY3R4LnNhdmUoKTtcbiAgICB0cmFjZVBvbHkoKTtcbiAgICBjdHgubGluZUpvaW4gPSAncm91bmQnO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9ICdyZ2JhKDQ1LCAxMDIsIDEyNiwgMC4xNiknO1xuICAgIGN0eC5saW5lV2lkdGggPSAyODtcbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoNDUsIDEwMiwgMTI2LCAwLjI0KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE0O1xuICAgIGN0eC5zdHJva2UoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxMTAsIDgyLCA0NiwgMC4zNSknO1xuICAgIGN0eC5saW5lV2lkdGggPSA2O1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIExhbmRtYXNzIHdhcm0gdmVsbHVtIGdyYWRpZW50IGZpbGxcbiAgICBjb25zdCBncmFkID0gY3R4LmNyZWF0ZUxpbmVhckdyYWRpZW50KDAsIDAsIFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDAsICcjZTlkNmFkJyk7XG4gICAgZ3JhZC5hZGRDb2xvclN0b3AoMC41LCAnI2RmYzY5NCcpO1xuICAgIGdyYWQuYWRkQ29sb3JTdG9wKDEsICcjZDViOTgzJyk7XG4gICAgY3R4LmZpbGxTdHlsZSA9IGdyYWQ7XG4gICAgY3R4LmZpbGwoKTtcblxuICAgIC8vIElubmVyIHNlcGlhIHNoYWRvdyBib3JkZXJcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAnIzRlMzUxYyc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDMuMjtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBDbGlwIGluc2lkZSBsYW5kbWFzcyBmb3Igc3VidGxlIGNhcnRvZ3JhcGhpYyB0ZXh0dXJlICYgaGlsbCBzdHJva2VzXG4gICAgY3R4LmNsaXAoKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSg5MiwgNjIsIDM0LCAwLjIyKSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDEuNjtcbiAgICBpZiAocG9seS5uYW1lID09PSAnQUZSSUNBJykge1xuICAgICAgLy8gU3R5bGl6ZWQgQXRsYXMgJiBEcmFrZW5zYmVyZyBtb3VudGFpbiByaWRnZSBjaGV2cm9uc1xuICAgICAgZHJhd01vdW50YWluQ2hhaW4oY3R4LCAxNjkwLCA0NzAsIDE5ODAsIDUyMCwgNyk7XG4gICAgICBkcmF3TW91bnRhaW5DaGFpbihjdHgsIDIwMjAsIDE4NTAsIDIxNjAsIDIzODAsIDEwKTtcbiAgICAgIC8vIFNhaGFyYSBzdGlwcGxlIGR1bmVzXG4gICAgICBjdHguZmlsbFN0eWxlID0gJ3JnYmEoMTM4LCA5OCwgNDgsIDAuMTYpJztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgOTU7IGkrKykge1xuICAgICAgICBjb25zdCBkeCA9IDE1MjAgKyAoKGkgKiA3MykgJSA3ODApO1xuICAgICAgICBjb25zdCBkeSA9IDU2MCArICgoaSAqIDQ3KSAlIDUyMCk7XG4gICAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgICAgY3R4LmFyYyhkeCwgZHksIDIuMiwgMCwgTWF0aC5QSSAqIDIpO1xuICAgICAgICBjdHguZmlsbCgpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAocG9seS5uYW1lID09PSAnSUJFUklBJykge1xuICAgICAgZHJhd01vdW50YWluQ2hhaW4oY3R4LCAxNjYwLCAxMzAsIDE5NjAsIDE1MCwgNik7XG4gICAgfSBlbHNlIGlmIChwb2x5Lm5hbWUgPT09ICdURVJSQSBERSBTQU5UQSBDUlVaJykge1xuICAgICAgZHJhd01vdW50YWluQ2hhaW4oY3R4LCA4MCwgMTY4MCwgMjIwLCAyMDUwLCA2KTtcbiAgICB9XG4gICAgY3R4LnJlc3RvcmUoKTtcblxuICAgIC8vIENhcnRvZ3JhcGhpYyByZWdpb24gdGl0bGVcbiAgICBpZiAocG9seS5sYWJlbFggIT09IHVuZGVmaW5lZCAmJiBwb2x5LmxhYmVsWSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4LmZvbnQgPSAnNzAwIDI2cHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJztcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSg2OCwgNDQsIDIyLCAwLjcyKSc7XG4gICAgICBjdHgudGV4dEFsaWduID0gJ2NlbnRlcic7XG4gICAgICBjdHguZmlsbFRleHQocG9seS5uYW1lLCBwb2x5LmxhYmVsWCwgcG9seS5sYWJlbFkpO1xuICAgICAgY3R4LnJlc3RvcmUoKTtcbiAgICB9XG4gIH1cblxuICAvLyA1LiBLZXkgY29hc3RhbCBsYW5kbWFyayBsYWJlbHNcbiAgY29uc3QgbGFuZG1hcmtzID0gW1xuICAgIHsgdGV4dDogJ0xpc2JvbicsIHg6IDE1OTUsIHk6IDI1NSB9LFxuICAgIHsgdGV4dDogJ0NhcGUgQm9qYWRvcicsIHg6IDE1NDUsIHk6IDYyMiB9LFxuICAgIHsgdGV4dDogJ0d1bGYgb2YgR3VpbmVhJywgeDogMTY5MCwgeTogMTQxNSB9LFxuICAgIHsgdGV4dDogJ0NBUEUgT0YgR09PRCBIT1BFJywgeDogMjA1MCwgeTogMjQ3MCwgaGlnaGxpZ2h0OiB0cnVlIH0sXG4gIF07XG4gIGN0eC5zYXZlKCk7XG4gIGZvciAoY29uc3QgbG0gb2YgbGFuZG1hcmtzKSB7XG4gICAgY3R4LmZvbnQgPSBsbS5oaWdobGlnaHQgPyAnNzAwIDIwcHggU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyA6ICc3MDAgMTVweCBTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnO1xuICAgIGN0eC5maWxsU3R5bGUgPSBsbS5oaWdobGlnaHQgPyAnIzhmMjQxOScgOiAncmdiYSg1NiwgMzYsIDE4LCAwLjgpJztcbiAgICBjdHguZmlsbFRleHQobG0udGV4dCwgbG0ueCwgbG0ueSk7XG4gIH1cbiAgY3R4LnJlc3RvcmUoKTtcblxuICAvLyA2LiBDYXBlIG9mIEdvb2QgSG9wZSBHb2xkZW4gRmluaXNoIE1lcmlkaWFuIExpbmVcbiAgY3R4LnNhdmUoKTtcbiAgY3R4LmJlZ2luUGF0aCgpO1xuICBjdHguc2V0TGluZURhc2goWzEyLCA4XSk7XG4gIGN0eC5tb3ZlVG8oQ0FQRV9GSU5JU0hfWCwgQ0FQRV9GSU5JU0hfTUlOX1kpO1xuICBjdHgubGluZVRvKENBUEVfRklOSVNIX1gsIFdPUkxEX0hFSUdIVCAtIDIwKTtcbiAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMTg0LCAxMzcsIDUyLCAwLjkpJztcbiAgY3R4LmxpbmVXaWR0aCA9IDQ7XG4gIGN0eC5zdHJva2UoKTtcbiAgY3R4LnNldExpbmVEYXNoKFtdKTtcblxuICAvLyBHb2xkZW4gYmVhY29uIHJpbmcgYXQgQ2FwZSB0aXBcbiAgY3R4LmJlZ2luUGF0aCgpO1xuICBjdHguYXJjKENBUEVfVElQLnggKyAxNSwgQ0FQRV9USVAueSArIDQ1LCAyMiwgMCwgTWF0aC5QSSAqIDIpO1xuICBjdHguc3Ryb2tlU3R5bGUgPSAncmdiYSgxNjgsIDUwLCAzOCwgMC44NSknO1xuICBjdHgubGluZVdpZHRoID0gMztcbiAgY3R4LnN0cm9rZSgpO1xuXG4gIGN0eC5mb250ID0gJzcwMCAxN3B4IFNwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZic7XG4gIGN0eC5maWxsU3R5bGUgPSAnIzdhNGYwYSc7XG4gIGN0eC5maWxsVGV4dCgnRklOSVNIIFx1MDBCNyBST1VORCBUSEUgQ0FQRSBcdTIxOTInLCBDQVBFX0ZJTklTSF9YICsgMTQsIENBUEVfRklOSVNIX01JTl9ZICsgOTUpO1xuICBjdHgucmVzdG9yZSgpO1xuXG4gIGNhbnZhc1RleC5yZWZyZXNoKCk7XG59XG5cbmZ1bmN0aW9uIGRyYXdNb3VudGFpbkNoYWluKFxuICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgeDE6IG51bWJlcixcbiAgeTE6IG51bWJlcixcbiAgeDI6IG51bWJlcixcbiAgeTI6IG51bWJlcixcbiAgY291bnQ6IG51bWJlcixcbik6IHZvaWQge1xuICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICBjb25zdCB0ID0gaSAvIE1hdGgubWF4KDEsIGNvdW50IC0gMSk7XG4gICAgY29uc3QgbXggPSB4MSArICh4MiAtIHgxKSAqIHQgKyAoKGkgJSAyKSAqIDE0IC0gNyk7XG4gICAgY29uc3QgbXkgPSB5MSArICh5MiAtIHkxKSAqIHQ7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5tb3ZlVG8obXggLSAxNCwgbXkgKyAxMCk7XG4gICAgY3R4LmxpbmVUbyhteCwgbXkgLSAxMCk7XG4gICAgY3R4LmxpbmVUbyhteCArIDE0LCBteSArIDEwKTtcbiAgICBjdHguc3Ryb2tlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBmb3JtYXRMYXRpdHVkZSB9IGZyb20gJy4vbWFwRGF0YSc7XG5pbXBvcnQgdHlwZSB7IFZveWFnZUF1ZGlvIH0gZnJvbSAnLi9hdWRpb01hbmFnZXInO1xuaW1wb3J0IHR5cGUgeyBWb3lhZ2VTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1ZveWFnZVNjZW5lJztcbmltcG9ydCB0eXBlIHsgSHVkU25hcHNob3QsIFBvcnREZWYgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIFVJQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2NlbmU6IFZveWFnZVNjZW5lO1xuICBwcml2YXRlIGF1ZGlvOiBWb3lhZ2VBdWRpbztcblxuICAvLyBPdmVybGF5c1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGh1ZE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgYXN0cm9PdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FzdHJvbGFiZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHBvcnRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BvcnQtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbmRPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1vdmVybGF5JykhO1xuXG4gIC8vIFRpdGxlIGNvbnRyb2xzXG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYmVzdFJlY29yZEJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jlc3QtcmVjb3JkLWJhZGdlJykhO1xuXG4gIC8vIEhVRCBtZXRlcnMgJiByZWFkb3V0c1xuICBwcml2YXRlIGNoaXBXYXRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGlwLXdhdGVyJykhO1xuICBwcml2YXRlIGNoaXBDaXRydXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2hpcC1jaXRydXMnKSE7XG4gIHByaXZhdGUgY2hpcE1vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGlwLW1vcmFsZScpITtcbiAgcHJpdmF0ZSBjaGlwSHVsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaGlwLWh1bGwnKSE7XG4gIHByaXZhdGUgYmFyV2F0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXdhdGVyJykhO1xuICBwcml2YXRlIGJhckNpdHJ1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItY2l0cnVzJykhO1xuICBwcml2YXRlIGJhck1vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItbW9yYWxlJykhO1xuICBwcml2YXRlIGJhckh1bGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWh1bGwnKSE7XG4gIHByaXZhdGUgdmFsV2F0ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXdhdGVyJykhO1xuICBwcml2YXRlIHZhbENpdHJ1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtY2l0cnVzJykhO1xuICBwcml2YXRlIHZhbE1vcmFsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtbW9yYWxlJykhO1xuICBwcml2YXRlIHZhbEh1bGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWh1bGwnKSE7XG4gIHByaXZhdGUgdmFsR29sZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtZ29sZCcpITtcbiAgcHJpdmF0ZSB2YWxEYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWRheScpITtcbiAgcHJpdmF0ZSBwaWxsTGF0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BpbGwtbGF0JykhO1xuICBwcml2YXRlIHZhbExhdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtbGF0JykhO1xuICBwcml2YXRlIHZhbFpvbmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXpvbmUnKSE7XG4gIHByaXZhdGUgdmFsU3BlZWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNwZWVkJykhO1xuICBwcml2YXRlIHZhbFRyaW0gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXRyaW0nKSE7XG4gIHByaXZhdGUgaHVkVG9hc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRvYXN0JykhO1xuXG4gIC8vIEhVRCBhY3Rpb24gYnV0dG9uc1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Qb3J0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wb3J0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU3RiZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RiZCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blRyaW1JbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdHJpbS1pbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blRyaW1PdXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRyaW0tb3V0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQXN0cm9sYWJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hc3Ryb2xhYmUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5FbWVyZ2VuY3kgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVtZXJnZW5jeScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkRvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRvY2snKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICAvLyBBc3Ryb2xhYmUgbW9kYWwgZWxlbWVudHNcbiAgcHJpdmF0ZSBhc3Ryb0hvcml6b24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXN0cm8taG9yaXpvbicpITtcbiAgcHJpdmF0ZSBhc3Ryb1RhcmdldCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhc3Ryby10YXJnZXQnKSE7XG4gIHByaXZhdGUgYXN0cm9BbGlkYWRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FzdHJvLWFsaWRhZGUnKSE7XG4gIHByaXZhdGUgYXN0cm9TbGlkZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXN0cm8tc2xpZGVyJykgYXMgSFRNTElucHV0RWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Bc3Ryb0xvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFzdHJvLWxvY2snKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Bc3Ryb0NhbmNlbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tYXN0cm8tY2FuY2VsJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgLy8gUG9ydCBtb2RhbCBlbGVtZW50c1xuICBwcml2YXRlIHBvcnROYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BvcnQtbmFtZScpITtcbiAgcHJpdmF0ZSBwb3J0RGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb3J0LWRlc2MnKSE7XG4gIHByaXZhdGUgcG9ydEdvbGQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9ydC1nb2xkJykhO1xuICBwcml2YXRlIGJ0bkJ1eVdhdGVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1idXktd2F0ZXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5CdXlDaXRydXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWJ1eS1jaXRydXMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5CdXlIdWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1idXktaHVsbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blBvcnRMZWF2ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcG9ydC1sZWF2ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIC8vIEVuZCBtb2RhbCBlbGVtZW50c1xuICBwcml2YXRlIGVuZFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGFnJykhO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmRSZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXJlYXNvbicpITtcbiAgcHJpdmF0ZSBlbmRTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc3RhdHMnKSE7XG4gIHByaXZhdGUgYnRuUmVzdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIC8vIEFzdHJvbGFiZSBtaW5pLW1lY2hhbmljIHN0YXRlXG4gIHByaXZhdGUgYXN0cm9PcGVuID0gZmFsc2U7XG4gIHByaXZhdGUgYXN0cm9SYWZJZCA9IDA7XG4gIHByaXZhdGUgYXN0cm9CYXNlVGFyZ2V0RGVnID0gLTI4O1xuICBwcml2YXRlIGFzdHJvQWxpZGFkZURlZyA9IDA7XG4gIHByaXZhdGUgYXN0cm9Sb2xsUGhhc2UgPSAwO1xuICBwcml2YXRlIGFzdHJvS2V5cyA9IHsgdXA6IGZhbHNlLCBkb3duOiBmYWxzZSB9O1xuXG4gIHByaXZhdGUgcG9ydE9wZW4gPSBmYWxzZTtcbiAgcHJpdmF0ZSB0b2FzdFRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNjZW5lUmVhZHkgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihzY2VuZTogVm95YWdlU2NlbmUsIGF1ZGlvOiBWb3lhZ2VBdWRpbykge1xuICAgIHRoaXMuc2NlbmUgPSBzY2VuZTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NlbmVSZWFkeShiZXN0U2NvcmU6IG51bWJlciwgYmVzdERheXM6IG51bWJlciB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLnNjZW5lUmVhZHkgPSB0cnVlO1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gJ1NldCBTYWlsJztcbiAgICB0aGlzLnVwZGF0ZUJlc3RCYWRnZShiZXN0U2NvcmUsIGJlc3REYXlzKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQmVzdEJhZGdlKGJlc3RTY29yZTogbnVtYmVyLCBiZXN0RGF5czogbnVtYmVyIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmIChiZXN0U2NvcmUgPiAwKSB7XG4gICAgICBjb25zdCBkYXlzVHh0ID0gYmVzdERheXMgIT09IG51bGwgPyBgIFx1MDBCNyBGYXN0ZXN0OiAke2Jlc3REYXlzfSBEYXlzYCA6ICcnO1xuICAgICAgdGhpcy5iZXN0UmVjb3JkQmFkZ2UudGV4dENvbnRlbnQgPSBgQmVzdCBWb3lhZ2UgU2NvcmU6ICR7YmVzdFNjb3JlfSR7ZGF5c1R4dH1gO1xuICAgICAgdGhpcy5iZXN0UmVjb3JkQmFkZ2UuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYmVzdFJlY29yZEJhZGdlLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICAvLyBTdGFydCBDVEEgKGNsaWNrIG9yIHRhcClcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgaWYgKCF0aGlzLnNjZW5lUmVhZHkpIHJldHVybjtcbiAgICAgIHRoaXMuaGFuZGxlU3RhcnRWb3lhZ2UoKTtcbiAgICB9KTtcblxuICAgIC8vIFJlc3RhcnQgQ1RBXG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aUNsaWNrJyk7XG4gICAgICB0aGlzLmhhbmRsZVN0YXJ0Vm95YWdlKCk7XG4gICAgfSk7XG5cbiAgICAvLyBNdXRlIHRvZ2dsZVxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgfSk7XG5cbiAgICAvLyBIb2xkYWJsZSBoZWxtICYgc2FpbCBidXR0b25zIChwb2ludGVyICsgdG91Y2ggc2FmZSlcbiAgICB0aGlzLmJpbmRIb2xkQnV0dG9uKHRoaXMuYnRuUG9ydCwgJ2xlZnQnKTtcbiAgICB0aGlzLmJpbmRIb2xkQnV0dG9uKHRoaXMuYnRuU3RiZCwgJ3JpZ2h0Jyk7XG4gICAgdGhpcy5iaW5kSG9sZEJ1dHRvbih0aGlzLmJ0blRyaW1JbiwgJ3RyaW1JbicpO1xuICAgIHRoaXMuYmluZEhvbGRCdXR0b24odGhpcy5idG5UcmltT3V0LCAndHJpbU91dCcpO1xuXG4gICAgLy8gSFVEIEFzdHJvbGFiZSBidXR0b25cbiAgICB0aGlzLmJ0bkFzdHJvbGFiZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjZW5lLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmICF0aGlzLmFzdHJvT3BlbiAmJiAhdGhpcy5wb3J0T3Blbikge1xuICAgICAgICB0aGlzLm9wZW5Bc3Ryb2xhYmUoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIEVtZXJnZW5jeSBHb2xkIFJhdGlvbiBidXR0b25cbiAgICB0aGlzLmJ0bkVtZXJnZW5jeS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjZW5lLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGlmICghdGhpcy5zY2VuZS5zcGVuZEVtZXJnZW5jeUdvbGQoKSkge1xuICAgICAgICAgIHRoaXMuc2hvd1RvYXN0KCdOZWVkIDI1IEdvbGQgRHVjYXRzIGZvciBlbWVyZ2VuY3kgcmF0aW9ucyEnKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gRG9jayBidXR0b25cbiAgICB0aGlzLmJ0bkRvY2suYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBzbmFwID0gdGhpcy5zY2VuZS5nZXRIdWRTbmFwc2hvdCgpO1xuICAgICAgaWYgKHNuYXAubmVhcmJ5UG9ydCAmJiAhdGhpcy5wb3J0T3BlbiAmJiAhdGhpcy5hc3Ryb09wZW4pIHtcbiAgICAgICAgdGhpcy5vcGVuUG9ydChzbmFwLm5lYXJieVBvcnQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gQXN0cm9sYWJlIG1vZGFsIGludGVyYWN0aW9uc1xuICAgIHRoaXMuYXN0cm9TbGlkZXIuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCAoKSA9PiB7XG4gICAgICB0aGlzLmFzdHJvQWxpZGFkZURlZyA9IHBhcnNlRmxvYXQodGhpcy5hc3Ryb1NsaWRlci52YWx1ZSk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5Bc3Ryb0xvY2suYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmxvY2tBc3Ryb2xhYmUoKSk7XG4gICAgdGhpcy5idG5Bc3Ryb0NhbmNlbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VBc3Ryb2xhYmUoKSk7XG5cbiAgICAvLyBQb3J0IG1vZGFsIGludGVyYWN0aW9uc1xuICAgIHRoaXMuYnRuQnV5V2F0ZXIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY2VuZS5idXlQb3J0U3VwcGx5KCd3YXRlcicpKSB0aGlzLnJlZnJlc2hQb3J0TW9kYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bkJ1eUNpdHJ1cy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNjZW5lLmJ1eVBvcnRTdXBwbHkoJ2NpdHJ1cycpKSB0aGlzLnJlZnJlc2hQb3J0TW9kYWwoKTtcbiAgICB9KTtcbiAgICB0aGlzLmJ0bkJ1eUh1bGwuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY2VuZS5idXlQb3J0U3VwcGx5KCdodWxsJykpIHRoaXMucmVmcmVzaFBvcnRNb2RhbCgpO1xuICAgIH0pO1xuICAgIHRoaXMuYnRuUG9ydExlYXZlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jbG9zZVBvcnQoKSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIFRpdGxlLCBFbmQsIGFuZCBBc3Ryb2xhYmUgbW9kYWxcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgICBpZiAodGhpcy5hc3Ryb09wZW4pIHtcbiAgICAgICAgaWYgKGUuY29kZSA9PT0gJ0tleVcnIHx8IGUuY29kZSA9PT0gJ0Fycm93VXAnIHx8IGUuY29kZSA9PT0gJ0tleUEnIHx8IGUuY29kZSA9PT0gJ0Fycm93TGVmdCcpIHtcbiAgICAgICAgICB0aGlzLmFzdHJvS2V5cy51cCA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGUuY29kZSA9PT0gJ0tleVMnIHx8IGUuY29kZSA9PT0gJ0Fycm93RG93bicgfHwgZS5jb2RlID09PSAnS2V5RCcgfHwgZS5jb2RlID09PSAnQXJyb3dSaWdodCcpIHtcbiAgICAgICAgICB0aGlzLmFzdHJvS2V5cy5kb3duID0gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnIHx8IGUuY29kZSA9PT0gJ0VudGVyJykge1xuICAgICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLmxvY2tBc3Ryb2xhYmUoKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZS5jb2RlID09PSAnRXNjYXBlJykge1xuICAgICAgICAgIHRoaXMuY2xvc2VBc3Ryb2xhYmUoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnBvcnRPcGVuKSB7XG4gICAgICAgIGlmIChlLmNvZGUgPT09ICdFc2NhcGUnIHx8IGUuY29kZSA9PT0gJ0tleUUnKSB7XG4gICAgICAgICAgdGhpcy5jbG9zZVBvcnQoKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnNjZW5lLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiB0aGlzLnNjZW5lUmVhZHkgJiYgKGUuY29kZSA9PT0gJ0VudGVyJyB8fCBlLmNvZGUgPT09ICdTcGFjZScpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5oYW5kbGVTdGFydFZveWFnZSgpO1xuICAgICAgfSBlbHNlIGlmICgodGhpcy5zY2VuZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicgfHwgdGhpcy5zY2VuZS5zY3JlZW4gPT09ICd2aWN0b3J5JykgJiYgKGUuY29kZSA9PT0gJ0VudGVyJyB8fCBlLmNvZGUgPT09ICdTcGFjZScpKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5oYW5kbGVTdGFydFZveWFnZSgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleXVwJywgKGUpID0+IHtcbiAgICAgIGlmIChlLmNvZGUgPT09ICdLZXlXJyB8fCBlLmNvZGUgPT09ICdBcnJvd1VwJyB8fCBlLmNvZGUgPT09ICdLZXlBJyB8fCBlLmNvZGUgPT09ICdBcnJvd0xlZnQnKSB7XG4gICAgICAgIHRoaXMuYXN0cm9LZXlzLnVwID0gZmFsc2U7XG4gICAgICB9XG4gICAgICBpZiAoZS5jb2RlID09PSAnS2V5UycgfHwgZS5jb2RlID09PSAnQXJyb3dEb3duJyB8fCBlLmNvZGUgPT09ICdLZXlEJyB8fCBlLmNvZGUgPT09ICdBcnJvd1JpZ2h0Jykge1xuICAgICAgICB0aGlzLmFzdHJvS2V5cy5kb3duID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRIb2xkQnV0dG9uKGJ0bjogSFRNTEJ1dHRvbkVsZW1lbnQsIGtleTogJ2xlZnQnIHwgJ3JpZ2h0JyB8ICd0cmltSW4nIHwgJ3RyaW1PdXQnKTogdm9pZCB7XG4gICAgY29uc3QgZG93biA9IChlOiBFdmVudCkgPT4ge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgdGhpcy5zY2VuZS5pbnB1dEhvbGRba2V5XSA9IHRydWU7XG4gICAgICBidG4uY2xhc3NMaXN0LmFkZCgncHJlc3NlZCcpO1xuICAgIH07XG4gICAgY29uc3QgdXAgPSAoKSA9PiB7XG4gICAgICB0aGlzLnNjZW5lLmlucHV0SG9sZFtrZXldID0gZmFsc2U7XG4gICAgICBidG4uY2xhc3NMaXN0LnJlbW92ZSgncHJlc3NlZCcpO1xuICAgIH07XG4gICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgZG93bik7XG4gICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIHVwKTtcbiAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmxlYXZlJywgdXApO1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyY2FuY2VsJywgdXApO1xuICB9XG5cbiAgcHVibGljIGhhbmRsZVN0YXJ0Vm95YWdlKCk6IHZvaWQge1xuICAgIHZvaWQgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgndWlDbGljaycpO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuZW5kT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFzdHJvT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnBvcnRPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLmFzdHJvT3BlbiA9IGZhbHNlO1xuICAgIHRoaXMucG9ydE9wZW4gPSBmYWxzZTtcbiAgICB0aGlzLnNjZW5lLnN0YXJ0Vm95YWdlKCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlSHVkKHNuYXA6IEh1ZFNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5iYXJXYXRlci5zdHlsZS53aWR0aCA9IGAke3NuYXAud2F0ZXJ9JWA7XG4gICAgdGhpcy5iYXJDaXRydXMuc3R5bGUud2lkdGggPSBgJHtzbmFwLmNpdHJ1c30lYDtcbiAgICB0aGlzLmJhck1vcmFsZS5zdHlsZS53aWR0aCA9IGAke3NuYXAubW9yYWxlfSVgO1xuICAgIHRoaXMuYmFySHVsbC5zdHlsZS53aWR0aCA9IGAke3NuYXAuaHVsbH0lYDtcblxuICAgIHRoaXMudmFsV2F0ZXIudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC53YXRlcik7XG4gICAgdGhpcy52YWxDaXRydXMudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5jaXRydXMpO1xuICAgIHRoaXMudmFsTW9yYWxlLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAubW9yYWxlKTtcbiAgICB0aGlzLnZhbEh1bGwudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5odWxsKTtcbiAgICB0aGlzLnZhbEdvbGQudGV4dENvbnRlbnQgPSBTdHJpbmcoc25hcC5nb2xkKTtcbiAgICB0aGlzLnZhbERheS50ZXh0Q29udGVudCA9IFN0cmluZyhzbmFwLmRheSk7XG5cbiAgICB0aGlzLmNoaXBXYXRlci5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBzbmFwLndhdGVyIDwgMjUpO1xuICAgIHRoaXMuY2hpcENpdHJ1cy5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBzbmFwLmNpdHJ1cyA8IDI1KTtcbiAgICB0aGlzLmNoaXBNb3JhbGUuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgc25hcC5tb3JhbGUgPCAyNSk7XG4gICAgdGhpcy5jaGlwSHVsbC5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBzbmFwLmh1bGwgPCAzNSk7XG5cbiAgICBpZiAoc25hcC5sYXRpdHVkZUxvY2tlZCkge1xuICAgICAgdGhpcy52YWxMYXQudGV4dENvbnRlbnQgPSBmb3JtYXRMYXRpdHVkZShzbmFwLmxhdGl0dWRlRGVnKTtcbiAgICAgIHRoaXMucGlsbExhdC5jbGFzc0xpc3QuYWRkKCdsb2NrZWQnKTtcbiAgICAgIHRoaXMucGlsbExhdC5jbGFzc0xpc3QucmVtb3ZlKCd1bmNlcnRhaW4nKTtcbiAgICAgIHRoaXMuYnRuQXN0cm9sYWJlLmNsYXNzTGlzdC5yZW1vdmUoJ3B1bHNlJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGFwcHJveCA9IE1hdGgucm91bmQoc25hcC5sYXRpdHVkZURlZyAvIDUpICogNTtcbiAgICAgIHRoaXMudmFsTGF0LnRleHRDb250ZW50ID0gYH4ke01hdGguYWJzKGFwcHJveCl9XHUwMEIwJHthcHByb3ggPj0gMCA/ICdOJyA6ICdTJ30/YDtcbiAgICAgIHRoaXMucGlsbExhdC5jbGFzc0xpc3QuYWRkKCd1bmNlcnRhaW4nKTtcbiAgICAgIHRoaXMucGlsbExhdC5jbGFzc0xpc3QucmVtb3ZlKCdsb2NrZWQnKTtcbiAgICAgIHRoaXMuYnRuQXN0cm9sYWJlLmNsYXNzTGlzdC5hZGQoJ3B1bHNlJyk7XG4gICAgfVxuXG4gICAgdGhpcy52YWxab25lLnRleHRDb250ZW50ID0gc25hcC56b25lTmFtZTtcbiAgICB0aGlzLnZhbFNwZWVkLnRleHRDb250ZW50ID0gYCR7c25hcC5zcGVlZEtub3RzLnRvRml4ZWQoMSl9IGt0YDtcbiAgICB0aGlzLnZhbFRyaW0udGV4dENvbnRlbnQgPSBzbmFwLnNhaWxFZmZpY2llbmN5O1xuICAgIHRoaXMudmFsVHJpbS5jbGFzc05hbWUgPSAnZ2F1Z2UtYmFkZ2UnO1xuICAgIGlmIChzbmFwLnNhaWxFZmZpY2llbmN5ID09PSAnVGFja2luZycpIHRoaXMudmFsVHJpbS5jbGFzc0xpc3QuYWRkKCd3YXJuJyk7XG4gICAgaWYgKHNuYXAuc2FpbEVmZmljaWVuY3kgPT09ICdMdWZmaW5nJyB8fCBzbmFwLnNhaWxFZmZpY2llbmN5ID09PSAnRG9sZHJ1bXMnKSB0aGlzLnZhbFRyaW0uY2xhc3NMaXN0LmFkZCgnYmFkJyk7XG5cbiAgICAvLyBFbWVyZ2VuY3kgcmF0aW9uIGhpZ2hsaWdodFxuICAgIGNvbnN0IG5lZWRzUmF0aW9uID0gKHNuYXAubW9yYWxlIDwgNDUgfHwgc25hcC5jaXRydXMgPCAzNSkgJiYgc25hcC5nb2xkID49IDI1O1xuICAgIHRoaXMuYnRuRW1lcmdlbmN5LmNsYXNzTGlzdC50b2dnbGUoJ3VyZ2VudCcsIG5lZWRzUmF0aW9uKTtcbiAgICB0aGlzLmJ0bkVtZXJnZW5jeS5kaXNhYmxlZCA9IHNuYXAuZ29sZCA8IDI1O1xuXG4gICAgLy8gRG9jayBidXR0b24gdmlzaWJpbGl0eVxuICAgIGlmIChzbmFwLm5lYXJieVBvcnQpIHtcbiAgICAgIHRoaXMuYnRuRG9jay5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYnRuRG9jay50ZXh0Q29udGVudCA9IGBcdTI2OTMgRG9jazogJHtzbmFwLm5lYXJieVBvcnQubmFtZS5zcGxpdCgnLCcpWzBdfWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuRG9jay5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy5odWRUb2FzdC50ZXh0Q29udGVudCA9IG1zZztcbiAgICB0aGlzLmh1ZFRvYXN0LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgdGhpcy50b2FzdFRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmh1ZFRvYXN0LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0sIDM2MDApO1xuICB9XG5cbiAgcHVibGljIG9wZW5Bc3Ryb2xhYmUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYXN0cm9PcGVuIHx8IHRoaXMucG9ydE9wZW4gfHwgdGhpcy5zY2VuZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuYXN0cm9PcGVuID0gdHJ1ZTtcbiAgICB0aGlzLnNjZW5lLnNldE1vZGFsUGF1c2VkKHRydWUpO1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnYXN0cm9sYWJlQ2hpbWUnKTtcblxuICAgIC8vIEhpZGUgSFVEICYgdG9hc3Qgd2hpbGUgbW9kYWwgaXMgYWN0aXZlIHRvIGF2b2lkIG9jY2x1ZGVkIGNvbnRyb2xzXG4gICAgdGhpcy5odWRPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkVG9hc3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG5cbiAgICAvLyBUYXJnZXQgc3VuL3N0YXIgYWx0aXR1ZGUgYW5nbGUgZGVyaXZlZCBmcm9tIGN1cnJlbnQgbGF0aXR1ZGUgKC01OFx1MDBCMCAuLiArNDVcdTAwQjApXG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2NlbmUuZ2V0SHVkU25hcHNob3QoKTtcbiAgICB0aGlzLmFzdHJvQmFzZVRhcmdldERlZyA9IE1hdGgubWF4KC01NiwgTWF0aC5taW4oNDgsIC1zbmFwLmxhdGl0dWRlRGVnICogMS4xNSAtIDgpKTtcbiAgICB0aGlzLmFzdHJvQWxpZGFkZURlZyA9IHRoaXMuYXN0cm9CYXNlVGFyZ2V0RGVnID4gMCA/IC0zOCA6IDM4O1xuICAgIHRoaXMuYXN0cm9TbGlkZXIudmFsdWUgPSBTdHJpbmcoTWF0aC5yb3VuZCh0aGlzLmFzdHJvQWxpZGFkZURlZykpO1xuICAgIHRoaXMuYXN0cm9Sb2xsUGhhc2UgPSAwO1xuXG4gICAgdGhpcy5hc3Ryb092ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgdGhpcy50aWNrQXN0cm9sYWJlKCk7XG4gIH1cblxuICBwcml2YXRlIHRpY2tBc3Ryb2xhYmUgPSAoKTogdm9pZCA9PiB7XG4gICAgaWYgKCF0aGlzLmFzdHJvT3BlbikgcmV0dXJuO1xuICAgIHRoaXMuYXN0cm9Sb2xsUGhhc2UgKz0gMC4wMzI7XG5cbiAgICBpZiAodGhpcy5hc3Ryb0tleXMudXApIHRoaXMuYXN0cm9BbGlkYWRlRGVnID0gTWF0aC5tYXgoLTcwLCB0aGlzLmFzdHJvQWxpZGFkZURlZyAtIDEuNik7XG4gICAgaWYgKHRoaXMuYXN0cm9LZXlzLmRvd24pIHRoaXMuYXN0cm9BbGlkYWRlRGVnID0gTWF0aC5taW4oNzAsIHRoaXMuYXN0cm9BbGlkYWRlRGVnICsgMS42KTtcbiAgICB0aGlzLmFzdHJvU2xpZGVyLnZhbHVlID0gU3RyaW5nKHRoaXMuYXN0cm9BbGlkYWRlRGVnLnRvRml4ZWQoMSkpO1xuXG4gICAgLy8gR2VudGxlIGNhcmF2ZWwgZGVjayByb2xsIGFmZmVjdHMgdGhlIGhvcml6b24gJiBhcHBhcmVudCBzdW5iZWFtIGFuZ2xlXG4gICAgY29uc3Qgcm9sbERlZyA9IE1hdGguc2luKHRoaXMuYXN0cm9Sb2xsUGhhc2UpICogOS41O1xuICAgIGNvbnN0IGFwcGFyZW50VGFyZ2V0RGVnID0gdGhpcy5hc3Ryb0Jhc2VUYXJnZXREZWcgKyByb2xsRGVnICogMC42NTtcblxuICAgIHRoaXMuYXN0cm9Ib3Jpem9uLnN0eWxlLnRyYW5zZm9ybSA9IGByb3RhdGUoJHtyb2xsRGVnLnRvRml4ZWQoMil9ZGVnKWA7XG4gICAgdGhpcy5hc3Ryb1RhcmdldC5zdHlsZS50cmFuc2Zvcm0gPSBgcm90YXRlKCR7YXBwYXJlbnRUYXJnZXREZWcudG9GaXhlZCgyKX1kZWcpYDtcbiAgICB0aGlzLmFzdHJvQWxpZGFkZS5zdHlsZS50cmFuc2Zvcm0gPSBgcm90YXRlKCR7dGhpcy5hc3Ryb0FsaWRhZGVEZWcudG9GaXhlZCgyKX1kZWcpYDtcblxuICAgIHRoaXMuYXN0cm9SYWZJZCA9IHdpbmRvdy5yZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy50aWNrQXN0cm9sYWJlKTtcbiAgfTtcblxuICBwcml2YXRlIGxvY2tBc3Ryb2xhYmUoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmFzdHJvT3BlbikgcmV0dXJuO1xuICAgIGNvbnN0IHJvbGxEZWcgPSBNYXRoLnNpbih0aGlzLmFzdHJvUm9sbFBoYXNlKSAqIDkuNTtcbiAgICBjb25zdCBhcHBhcmVudFRhcmdldERlZyA9IHRoaXMuYXN0cm9CYXNlVGFyZ2V0RGVnICsgcm9sbERlZyAqIDAuNjU7XG4gICAgY29uc3QgZGlmZiA9IE1hdGguYWJzKHRoaXMuYXN0cm9BbGlkYWRlRGVnIC0gYXBwYXJlbnRUYXJnZXREZWcpO1xuICAgIGNvbnN0IGFjY3VyYWN5ID0gTWF0aC5tYXgoMCwgMSAtIGRpZmYgLyAyNik7XG5cbiAgICBjb25zdCByZXMgPSB0aGlzLnNjZW5lLmFwcGx5QXN0cm9sYWJlU2lnaHRpbmcoYWNjdXJhY3kpO1xuICAgIHRoaXMuY2xvc2VBc3Ryb2xhYmUoKTtcbiAgICBjb25zdCBsYWJlbCA9IHJlcy5wZXJmZWN0ID8gJ0V4YWN0IExhdGl0dWRlIExvY2tlZCEnIDogJ0xhdGl0dWRlIFNpZ2h0ZWQhJztcbiAgICB0aGlzLnNob3dUb2FzdChgJHtsYWJlbH0gJHtmb3JtYXRMYXRpdHVkZShyZXMubGF0RGVnKX0gXHUyMDE0IEhpZGRlbiByZWVmcyByZXZlYWxlZCFgKTtcbiAgfVxuXG4gIHByaXZhdGUgY2xvc2VBc3Ryb2xhYmUoKTogdm9pZCB7XG4gICAgdGhpcy5hc3Ryb09wZW4gPSBmYWxzZTtcbiAgICB3aW5kb3cuY2FuY2VsQW5pbWF0aW9uRnJhbWUodGhpcy5hc3Ryb1JhZklkKTtcbiAgICB0aGlzLmFzdHJvS2V5cy51cCA9IGZhbHNlO1xuICAgIHRoaXMuYXN0cm9LZXlzLmRvd24gPSBmYWxzZTtcbiAgICB0aGlzLmFzdHJvT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy5zY2VuZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5odWRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cbiAgICB0aGlzLnNjZW5lLnNldE1vZGFsUGF1c2VkKGZhbHNlKTtcbiAgfVxuXG4gIHB1YmxpYyBvcGVuUG9ydChwb3J0OiBQb3J0RGVmKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucG9ydE9wZW4gfHwgdGhpcy5hc3Ryb09wZW4gfHwgdGhpcy5zY2VuZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMucG9ydE9wZW4gPSB0cnVlO1xuICAgIHRoaXMuc2NlbmUuc2V0TW9kYWxQYXVzZWQodHJ1ZSk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1aUNsaWNrJyk7XG4gICAgdGhpcy5odWRPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuaHVkVG9hc3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5wb3J0TmFtZS50ZXh0Q29udGVudCA9IHBvcnQubmFtZTtcbiAgICB0aGlzLnBvcnREZXNjLnRleHRDb250ZW50ID0gcG9ydC5kZXNjO1xuICAgIHRoaXMucmVmcmVzaFBvcnRNb2RhbCgpO1xuICAgIHRoaXMucG9ydE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hQb3J0TW9kYWwoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2NlbmUuZ2V0SHVkU25hcHNob3QoKTtcbiAgICB0aGlzLnBvcnRHb2xkLnRleHRDb250ZW50ID0gU3RyaW5nKHNuYXAuZ29sZCk7XG4gICAgdGhpcy5idG5CdXlXYXRlci5kaXNhYmxlZCA9IHNuYXAuZ29sZCA8IDIwIHx8IHNuYXAud2F0ZXIgPj0gMTAwO1xuICAgIHRoaXMuYnRuQnV5Q2l0cnVzLmRpc2FibGVkID0gc25hcC5nb2xkIDwgMjUgfHwgKHNuYXAuY2l0cnVzID49IDEwMCAmJiBzbmFwLm1vcmFsZSA+PSAxMDApO1xuICAgIHRoaXMuYnRuQnV5SHVsbC5kaXNhYmxlZCA9IHNuYXAuZ29sZCA8IDMwIHx8IHNuYXAuaHVsbCA+PSAxMDA7XG4gIH1cblxuICBwcml2YXRlIGNsb3NlUG9ydCgpOiB2b2lkIHtcbiAgICB0aGlzLnBvcnRPcGVuID0gZmFsc2U7XG4gICAgdGhpcy5wb3J0T3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICBpZiAodGhpcy5zY2VuZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5odWRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cbiAgICB0aGlzLnNjZW5lLnNldE1vZGFsUGF1c2VkKGZhbHNlKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3VpQ2xpY2snKTtcbiAgfVxuXG4gIHB1YmxpYyBzaG93RW5kU2NyZWVuKHZpY3Rvcnk6IGJvb2xlYW4sIHNuYXA6IEh1ZFNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5hc3Ryb09wZW4gPSBmYWxzZTtcbiAgICB0aGlzLnBvcnRPcGVuID0gZmFsc2U7XG4gICAgd2luZG93LmNhbmNlbEFuaW1hdGlvbkZyYW1lKHRoaXMuYXN0cm9SYWZJZCk7XG4gICAgdGhpcy5hc3Ryb092ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5wb3J0T3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmh1ZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG5cbiAgICB0aGlzLmVuZFRhZy50ZXh0Q29udGVudCA9IHZpY3RvcnkgPyAnVk9ZQUdFIFRSSVVNUEggXHUwMEI3IDE0ODgnIDogJ1ZPWUFHRSBMT1NUIEFUIFNFQSc7XG4gICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9IHZpY3RvcnkgPyAnQ2FwZSBvZiBHb29kIEhvcGUgUm91bmRlZCEnIDogJ0V4cGVkaXRpb24gRmFpbGVkJztcbiAgICB0aGlzLmVuZFJlYXNvbi50ZXh0Q29udGVudCA9IHNuYXAuZW5kUmVhc29uO1xuXG4gICAgdGhpcy5lbmRTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXQtYm94XCI+PHNwYW4gY2xhc3M9XCJrXCI+Vm95YWdlIERheXM8L3NwYW4+PHNwYW4gY2xhc3M9XCJ2XCI+JHtzbmFwLmRheX0gRGF5czwvc3Bhbj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1ib3hcIj48c3BhbiBjbGFzcz1cImtcIj5GaW5hbCBTY29yZTwvc3Bhbj48c3BhbiBjbGFzcz1cInZcIj4ke3NuYXAuc2NvcmV9PC9zcGFuPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0LWJveFwiPjxzcGFuIGNsYXNzPVwia1wiPkFzdHJvbGFiZSBTaWdodGluZ3M8L3NwYW4+PHNwYW4gY2xhc3M9XCJ2XCI+JHtzbmFwLnNpZ2h0aW5nc0NvdW50fTwvc3Bhbj48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1ib3hcIj48c3BhbiBjbGFzcz1cImtcIj5CZXN0IFNjb3JlPC9zcGFuPjxzcGFuIGNsYXNzPVwidlwiPiR7c25hcC5iZXN0U2NvcmV9PC9zcGFuPjwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDNERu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QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLEdBQUc7QUFBQSxNQUNuQjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsUUFDTixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUs7QUFBQSxRQUNuQixFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUs7QUFBQSxRQUNuQixFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUs7QUFBQSxRQUNuQixFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUs7QUFBQTtBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsUUFDbkIsRUFBRSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUE7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNsQixFQUFFLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLFFBQVE7QUFBQSxNQUNSLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxHQUFHLEdBQUcsS0FBSztBQUFBLFFBQ2hCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxLQUFLLEdBQUcsS0FBSztBQUFBLFFBQ2xCLEVBQUUsR0FBRyxHQUFHLEdBQUcsS0FBSztBQUFBLE1BQ2xCO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2xCLEVBQUUsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLE1BQ3BCO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxRQUNOLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLFFBQ25CLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSztBQUFBLE1BQ3JCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFHTyxNQUFNLFFBQW1CO0FBQUEsSUFDOUI7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLEdBQUc7QUFBQSxNQUNILEdBQUc7QUFBQSxNQUNILFFBQVE7QUFBQSxNQUNSLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsR0FBRztBQUFBLE1BQ0gsR0FBRztBQUFBLE1BQ0gsUUFBUTtBQUFBLE1BQ1IsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixRQUFRO0FBQUEsTUFDUixHQUFHO0FBQUEsTUFDSCxHQUFHO0FBQUEsTUFDSCxRQUFRO0FBQUEsTUFDUixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFFBQVE7QUFBQSxNQUNSLEdBQUc7QUFBQSxNQUNILEdBQUc7QUFBQSxNQUNILFFBQVE7QUFBQSxNQUNSLE1BQU07QUFBQSxJQUNSO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sUUFBUTtBQUFBLE1BQ1IsR0FBRztBQUFBLE1BQ0gsR0FBRztBQUFBLE1BQ0gsUUFBUTtBQUFBLE1BQ1IsTUFBTTtBQUFBLElBQ1I7QUFBQSxFQUNGO0FBR08sTUFBTSxRQUFtQjtBQUFBO0FBQUEsSUFFOUIsRUFBRSxJQUFJLE1BQU0sR0FBRyxNQUFNLEdBQUcsS0FBSyxRQUFRLEdBQUc7QUFBQSxJQUN4QyxFQUFFLElBQUksTUFBTSxHQUFHLE1BQU0sR0FBRyxLQUFLLFFBQVEsR0FBRztBQUFBLElBQ3hDLEVBQUUsSUFBSSxNQUFNLEdBQUcsTUFBTSxHQUFHLEtBQUssUUFBUSxHQUFHO0FBQUE7QUFBQSxJQUV4QyxFQUFFLElBQUksTUFBTSxHQUFHLE1BQU0sR0FBRyxLQUFLLFFBQVEsR0FBRztBQUFBLElBQ3hDLEVBQUUsSUFBSSxNQUFNLEdBQUcsTUFBTSxHQUFHLE1BQU0sUUFBUSxHQUFHO0FBQUEsSUFDekMsRUFBRSxJQUFJLE1BQU0sR0FBRyxNQUFNLEdBQUcsTUFBTSxRQUFRLEdBQUc7QUFBQTtBQUFBLElBRXpDLEVBQUUsSUFBSSxNQUFNLEdBQUcsTUFBTSxHQUFHLE1BQU0sUUFBUSxHQUFHO0FBQUEsSUFDekMsRUFBRSxJQUFJLE1BQU0sR0FBRyxNQUFNLEdBQUcsTUFBTSxRQUFRLEdBQUc7QUFBQSxJQUN6QyxFQUFFLElBQUksTUFBTSxHQUFHLE1BQU0sR0FBRyxNQUFNLFFBQVEsR0FBRztBQUFBO0FBQUEsSUFFekMsRUFBRSxJQUFJLE9BQU8sR0FBRyxNQUFNLEdBQUcsTUFBTSxRQUFRLEdBQUc7QUFBQSxJQUMxQyxFQUFFLElBQUksT0FBTyxHQUFHLE1BQU0sR0FBRyxNQUFNLFFBQVEsR0FBRztBQUFBLElBQzFDLEVBQUUsSUFBSSxPQUFPLEdBQUcsTUFBTSxHQUFHLE1BQU0sUUFBUSxHQUFHO0FBQUEsSUFDMUMsRUFBRSxJQUFJLE9BQU8sR0FBRyxNQUFNLEdBQUcsTUFBTSxRQUFRLEdBQUc7QUFBQSxJQUMxQyxFQUFFLElBQUksT0FBTyxHQUFHLE1BQU0sR0FBRyxNQUFNLFFBQVEsR0FBRztBQUFBO0FBQUEsSUFFMUMsRUFBRSxJQUFJLE9BQU8sR0FBRyxNQUFNLEdBQUcsTUFBTSxRQUFRLEdBQUc7QUFBQSxJQUMxQyxFQUFFLElBQUksT0FBTyxHQUFHLEtBQUssR0FBRyxNQUFNLFFBQVEsR0FBRztBQUFBLElBQ3pDLEVBQUUsSUFBSSxPQUFPLEdBQUcsTUFBTSxHQUFHLE1BQU0sUUFBUSxHQUFHO0FBQUE7QUFBQSxJQUUxQyxFQUFFLElBQUksT0FBTyxHQUFHLE1BQU0sR0FBRyxNQUFNLFFBQVEsR0FBRztBQUFBLElBQzFDLEVBQUUsSUFBSSxPQUFPLEdBQUcsTUFBTSxHQUFHLE1BQU0sUUFBUSxHQUFHO0FBQUEsSUFDMUMsRUFBRSxJQUFJLE9BQU8sR0FBRyxNQUFNLEdBQUcsTUFBTSxRQUFRLEdBQUc7QUFBQSxFQUM1QztBQVVPLFdBQVMsV0FBVyxHQUFXLEdBQXVCO0FBQzNELFVBQU0sTUFBTSxpQkFBaUIsQ0FBQztBQUM5QixVQUFNLEtBQUssSUFBSTtBQUlmLFVBQU0sZ0JBQWdCO0FBQ3RCLFVBQU0sbUJBQW1CLE1BQU0sS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLElBQUk7QUFDeEQsVUFBTSxrQkFBa0IsS0FBSyxJQUFJLE1BQU0sYUFBYTtBQUNwRCxRQUFJLGtCQUFrQixrQkFBa0I7QUFDdEMsWUFBTSxhQUFhLElBQUksa0JBQWtCO0FBQ3pDLFlBQU1DLFlBQVcsUUFBUSxJQUFJLGNBQWM7QUFFM0MsWUFBTUMsU0FBUSxLQUFLLE9BQU8sT0FBTztBQUNqQyxhQUFPO0FBQUEsUUFDTCxPQUFBQTtBQUFBLFFBQ0EsVUFBQUQ7QUFBQSxRQUNBLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxRQUNaLGdCQUFnQjtBQUFBLE1BQ2xCO0FBQUEsSUFDRjtBQUdBLFFBQUksTUFBTSxlQUFlO0FBQ3ZCLFVBQUksTUFBTSxNQUFNLEtBQUssTUFBTTtBQUV6QixlQUFPO0FBQUEsVUFDTCxPQUFPO0FBQUEsVUFDUCxVQUFVO0FBQUEsVUFDVixVQUFVO0FBQUEsVUFDVixZQUFZO0FBQUEsVUFDWixnQkFBZ0I7QUFBQSxRQUNsQjtBQUFBLE1BQ0Y7QUFFQSxZQUFNLGdCQUFnQixPQUFPLEtBQUssS0FBTSxNQUFNLEtBQUssS0FBTSxLQUFLLEVBQUUsSUFBSTtBQUNwRSxZQUFNQyxTQUFRLFFBQVEsS0FBSyxPQUFPO0FBQ2xDLGFBQU87QUFBQSxRQUNMLE9BQUFBO0FBQUEsUUFDQSxVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixZQUFZO0FBQUEsUUFDWixnQkFBZ0I7QUFBQSxNQUNsQjtBQUFBLElBQ0Y7QUFJQSxRQUFJLE1BQU0sTUFBTSxNQUFNLE9BQU8sSUFBSSxNQUFNO0FBQ3JDLFlBQU0sY0FBYyxLQUFLLElBQUksSUFBSSxJQUFJLFFBQVEsR0FBRztBQUVoRCxZQUFNQSxTQUFRLFFBQVEsY0FBYztBQUNwQyxZQUFNRCxZQUFXLE9BQU8sY0FBYztBQUN0QyxhQUFPO0FBQUEsUUFDTCxPQUFBQztBQUFBLFFBQ0EsVUFBQUQ7QUFBQSxRQUNBLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxRQUNaLGdCQUFnQjtBQUFBLE1BQ2xCO0FBQUEsSUFDRjtBQUlBLFFBQUksT0FBTyxLQUFLO0FBQ2QsWUFBTSxRQUFRLEtBQUssSUFBSSxJQUFJLE1BQU0sT0FBTyxFQUFFO0FBQzFDLFlBQU1DLFNBQVEsT0FBTyxRQUFRO0FBQzdCLFlBQU1ELFlBQVcsT0FBTyxRQUFRO0FBQ2hDLGFBQU87QUFBQSxRQUNMLE9BQUFDO0FBQUEsUUFDQSxVQUFBRDtBQUFBLFFBQ0EsVUFBVTtBQUFBLFFBQ1YsWUFBWTtBQUFBLFFBQ1osZ0JBQWdCO0FBQUEsTUFDbEI7QUFBQSxJQUNGO0FBSUEsVUFBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxJQUFJLENBQUMsTUFBTSxLQUFLLEVBQUUsQ0FBQztBQUV0RCxVQUFNLFlBQVksS0FBSyxJQUFJLEdBQUcsSUFBSSxJQUFJLElBQUk7QUFFMUMsVUFBTSxRQUFRLFFBQVEsSUFBSSxTQUFTLE9BQU8sUUFBUSxZQUFZLFFBQVEsSUFBSTtBQUMxRSxVQUFNLFdBQVcsSUFBTSxZQUFZLE9BQU8sUUFBUTtBQUNsRCxXQUFPO0FBQUEsTUFDTDtBQUFBLE1BQ0E7QUFBQSxNQUNBLFVBQVUsWUFBWSxNQUFNLHNCQUFzQjtBQUFBLE1BQ2xELFlBQVk7QUFBQSxNQUNaLGdCQUFnQjtBQUFBLElBQ2xCO0FBQUEsRUFDRjtBQUdPLFdBQVMsZUFBZSxHQUFXLEdBQVcsS0FBc0I7QUFDekUsUUFBSSxTQUFTO0FBQ2IsYUFBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLFNBQVMsR0FBRyxJQUFJLElBQUksUUFBUSxJQUFJLEtBQUs7QUFDM0QsWUFBTSxLQUFLLElBQUksQ0FBQyxFQUFFO0FBQ2xCLFlBQU0sS0FBSyxJQUFJLENBQUMsRUFBRTtBQUNsQixZQUFNLEtBQUssSUFBSSxDQUFDLEVBQUU7QUFDbEIsWUFBTSxLQUFLLElBQUksQ0FBQyxFQUFFO0FBQ2xCLFlBQU0sWUFBWSxLQUFLLE1BQU0sS0FBSyxLQUFLLEtBQU0sS0FBSyxPQUFPLElBQUksT0FBUSxLQUFLLEtBQUssUUFBUTtBQUN2RixVQUFJLFVBQVcsVUFBUyxDQUFDO0FBQUEsSUFDM0I7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUdPLFdBQVMsc0JBQXNCLEdBQVcsR0FBVyxLQUF1RDtBQUNqSCxRQUFJLGFBQWE7QUFDakIsUUFBSSxTQUFTO0FBQ2IsUUFBSSxTQUFTO0FBRWIsYUFBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLFNBQVMsR0FBRyxJQUFJLElBQUksUUFBUSxJQUFJLEtBQUs7QUFDM0QsWUFBTSxLQUFLLElBQUksQ0FBQyxFQUFFO0FBQ2xCLFlBQU0sS0FBSyxJQUFJLENBQUMsRUFBRTtBQUNsQixZQUFNLEtBQUssSUFBSSxDQUFDLEVBQUU7QUFDbEIsWUFBTSxLQUFLLElBQUksQ0FBQyxFQUFFO0FBQ2xCLFlBQU0sTUFBTSxLQUFLO0FBQ2pCLFlBQU0sTUFBTSxLQUFLO0FBQ2pCLFlBQU0sUUFBUSxNQUFNLE1BQU0sTUFBTSxPQUFPO0FBQ3ZDLFlBQU0sSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksS0FBSyxJQUFJLE1BQU0sT0FBTyxJQUFJLE1BQU0sT0FBTyxLQUFLLENBQUM7QUFDNUUsWUFBTSxLQUFLLEtBQUssSUFBSTtBQUNwQixZQUFNLEtBQUssS0FBSyxJQUFJO0FBQ3BCLFlBQU0sS0FBSyxJQUFJO0FBQ2YsWUFBTSxLQUFLLElBQUk7QUFDZixZQUFNLE1BQU0sS0FBSyxLQUFLLEtBQUs7QUFDM0IsVUFBSSxNQUFNLFlBQVk7QUFDcEIscUJBQWE7QUFDYixpQkFBUztBQUNULGlCQUFTO0FBQUEsTUFDWDtBQUFBLElBQ0Y7QUFFQSxVQUFNLE9BQU8sS0FBSyxLQUFLLFVBQVU7QUFDakMsVUFBTSxLQUFLLE9BQU8sUUFBUSxJQUFJLFVBQVUsT0FBTztBQUMvQyxVQUFNLEtBQUssT0FBTyxRQUFRLElBQUksVUFBVSxPQUFPO0FBQy9DLFdBQU8sRUFBRSxNQUFNLElBQUksR0FBRztBQUFBLEVBQ3hCO0FBTU8sV0FBUyxxQkFBcUIsR0FBVyxHQUFXLFlBQWlDO0FBQzFGLGVBQVcsUUFBUSxlQUFlO0FBQ2hDLFlBQU0sU0FBUyxlQUFlLEdBQUcsR0FBRyxLQUFLLE1BQU07QUFDL0MsWUFBTSxPQUFPLHNCQUFzQixHQUFHLEdBQUcsS0FBSyxNQUFNO0FBQ3BELFVBQUksUUFBUTtBQUVWLGVBQU87QUFBQSxVQUNMLEdBQUcsQ0FBQyxLQUFLLE1BQU0sS0FBSyxPQUFPLGFBQWE7QUFBQSxVQUN4QyxHQUFHLENBQUMsS0FBSyxNQUFNLEtBQUssT0FBTyxhQUFhO0FBQUEsUUFDMUM7QUFBQSxNQUNGO0FBQ0EsVUFBSSxLQUFLLE9BQU8sWUFBWTtBQUMxQixjQUFNLE9BQU8sYUFBYSxLQUFLLE9BQU87QUFDdEMsZUFBTztBQUFBLFVBQ0wsR0FBRyxLQUFLLEtBQUs7QUFBQSxVQUNiLEdBQUcsS0FBSyxLQUFLO0FBQUEsUUFDZjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7OztBQzVZTyxNQUFNLG9CQUFvQjtBQU8xQixXQUFTLDJCQUEyQixPQUEyQjtBQUNwRSxRQUFJLE1BQU0sU0FBUyxPQUFPLGlCQUFpQixFQUFHO0FBRTlDLFVBQU0sWUFBWSxNQUFNLFNBQVMsYUFBYSxtQkFBbUIsYUFBYSxZQUFZO0FBQzFGLFFBQUksQ0FBQyxVQUFXO0FBQ2hCLFVBQU0sTUFBTSxVQUFVLFdBQVc7QUFDakMsUUFBSSxVQUFVLEdBQUcsR0FBRyxhQUFhLFlBQVk7QUFHN0MsUUFBSSxLQUFLO0FBQ1QsZUFBVyxRQUFRLGVBQWU7QUFDaEMsWUFBTSxPQUFPLEtBQUssVUFBVSxLQUFLO0FBQ2pDLGVBQVMsSUFBSSxHQUFHLElBQUksTUFBTSxLQUFLO0FBQzdCLGNBQU0sTUFBTyxJQUFJLE9BQVEsS0FBSyxLQUFLO0FBQ25DLFlBQUksVUFBVTtBQUNkLFlBQUksT0FBTyxLQUFLLEdBQUcsS0FBSyxDQUFDO0FBQ3pCLFlBQUksT0FBTyxLQUFLLElBQUksS0FBSyxJQUFJLEdBQUcsSUFBSSxNQUFNLEtBQUssSUFBSSxLQUFLLElBQUksR0FBRyxJQUFJLElBQUk7QUFDdkUsWUFBSSxJQUFJLE1BQU0sR0FBRztBQUNmLGNBQUksY0FBYztBQUNsQixjQUFJLFlBQVk7QUFBQSxRQUNsQixXQUFXLElBQUksTUFBTSxHQUFHO0FBQ3RCLGNBQUksY0FBYztBQUNsQixjQUFJLFlBQVk7QUFBQSxRQUNsQixPQUFPO0FBQ0wsY0FBSSxjQUFjO0FBQ2xCLGNBQUksWUFBWTtBQUFBLFFBQ2xCO0FBQ0EsWUFBSSxPQUFPO0FBQUEsTUFDYjtBQUFBLElBQ0Y7QUFDQSxRQUFJLFFBQVE7QUFHWixVQUFNLFlBQVk7QUFBQSxNQUNoQixFQUFFLEtBQUssTUFBTSxPQUFPLG1DQUE2QixPQUFPLDBCQUEwQixNQUFNLENBQUMsSUFBSSxDQUFDLEVBQUU7QUFBQSxNQUNoRyxFQUFFLEtBQUssR0FBRyxPQUFPLGlDQUEyQixPQUFPLDJCQUEyQixNQUFNLENBQUMsSUFBSSxDQUFDLEVBQUU7QUFBQSxNQUM1RixFQUFFLEtBQUssT0FBTyxPQUFPLHNDQUFnQyxPQUFPLDBCQUEwQixNQUFNLENBQUMsSUFBSSxDQUFDLEVBQUU7QUFBQSxNQUNwRyxFQUFFLEtBQUssT0FBTyxPQUFPLDhCQUF3QixPQUFPLDRCQUE0QixNQUFNLENBQUMsR0FBRyxDQUFDLEVBQUU7QUFBQSxJQUMvRjtBQUVBLFFBQUksS0FBSztBQUNULFFBQUksT0FBTztBQUNYLGVBQVcsS0FBSyxXQUFXO0FBQ3pCLFlBQU0sS0FBSyxpQkFBaUIsRUFBRSxHQUFHO0FBQ2pDLFVBQUksVUFBVTtBQUNkLFVBQUksWUFBWSxFQUFFLElBQUk7QUFDdEIsVUFBSSxPQUFPLEdBQUcsRUFBRTtBQUNoQixVQUFJLE9BQU8sYUFBYSxFQUFFO0FBQzFCLFVBQUksY0FBYyxFQUFFO0FBQ3BCLFVBQUksWUFBWSxFQUFFLFFBQVEsSUFBSSxJQUFNO0FBQ3BDLFVBQUksT0FBTztBQUVYLFVBQUksWUFBWSxDQUFDLENBQUM7QUFDbEIsVUFBSSxZQUFZLEVBQUUsTUFBTSxRQUFRLGFBQWEsT0FBTztBQUNwRCxVQUFJLFNBQVMsRUFBRSxPQUFPLElBQUksS0FBSyxDQUFDO0FBQUEsSUFDbEM7QUFDQSxRQUFJLFFBQVE7QUFHWixRQUFJLEtBQUs7QUFDVCxRQUFJLFVBQVU7QUFDZCxRQUFJLFlBQVksQ0FBQyxJQUFJLEVBQUUsQ0FBQztBQUN4QixRQUFJLE9BQU8sTUFBTSxHQUFHO0FBQ3BCLFFBQUksY0FBYyxNQUFNLEtBQUssS0FBSyxNQUFNLEtBQUssSUFBSTtBQUNqRCxRQUFJLGNBQWMsS0FBSyxNQUFNLE1BQU0sTUFBTSxNQUFNLElBQUk7QUFDbkQsUUFBSSxjQUFjO0FBQ2xCLFFBQUksWUFBWTtBQUNoQixRQUFJLE9BQU87QUFDWCxRQUFJLFlBQVksQ0FBQyxDQUFDO0FBQ2xCLFFBQUksT0FBTztBQUNYLFFBQUksWUFBWTtBQUNoQixRQUFJLFNBQVMsbUNBQWdDLEtBQUssSUFBSTtBQUN0RCxRQUFJLFFBQVE7QUFHWixlQUFXLFFBQVEsZUFBZTtBQUNoQyxZQUFNLFlBQVksTUFBTTtBQUN0QixZQUFJLFVBQVU7QUFDZCxhQUFLLE9BQU8sUUFBUSxDQUFDLElBQUksUUFBUTtBQUMvQixjQUFJLFFBQVEsRUFBRyxLQUFJLE9BQU8sR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLGNBQy9CLEtBQUksT0FBTyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsUUFDNUIsQ0FBQztBQUNELFlBQUksVUFBVTtBQUFBLE1BQ2hCO0FBR0EsVUFBSSxLQUFLO0FBQ1QsZ0JBQVU7QUFDVixVQUFJLFdBQVc7QUFDZixVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksT0FBTztBQUNYLFVBQUksY0FBYztBQUNsQixVQUFJLFlBQVk7QUFDaEIsVUFBSSxPQUFPO0FBQ1gsVUFBSSxjQUFjO0FBQ2xCLFVBQUksWUFBWTtBQUNoQixVQUFJLE9BQU87QUFHWCxZQUFNLE9BQU8sSUFBSSxxQkFBcUIsR0FBRyxHQUFHLGFBQWEsWUFBWTtBQUNyRSxXQUFLLGFBQWEsR0FBRyxTQUFTO0FBQzlCLFdBQUssYUFBYSxLQUFLLFNBQVM7QUFDaEMsV0FBSyxhQUFhLEdBQUcsU0FBUztBQUM5QixVQUFJLFlBQVk7QUFDaEIsVUFBSSxLQUFLO0FBR1QsVUFBSSxjQUFjO0FBQ2xCLFVBQUksWUFBWTtBQUNoQixVQUFJLE9BQU87QUFHWCxVQUFJLEtBQUs7QUFDVCxVQUFJLGNBQWM7QUFDbEIsVUFBSSxZQUFZO0FBQ2hCLFVBQUksS0FBSyxTQUFTLFVBQVU7QUFFMUIsMEJBQWtCLEtBQUssTUFBTSxLQUFLLE1BQU0sS0FBSyxDQUFDO0FBQzlDLDBCQUFrQixLQUFLLE1BQU0sTUFBTSxNQUFNLE1BQU0sRUFBRTtBQUVqRCxZQUFJLFlBQVk7QUFDaEIsaUJBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxLQUFLO0FBQzNCLGdCQUFNLEtBQUssT0FBUyxJQUFJLEtBQU07QUFDOUIsZ0JBQU0sS0FBSyxNQUFRLElBQUksS0FBTTtBQUM3QixjQUFJLFVBQVU7QUFDZCxjQUFJLElBQUksSUFBSSxJQUFJLEtBQUssR0FBRyxLQUFLLEtBQUssQ0FBQztBQUNuQyxjQUFJLEtBQUs7QUFBQSxRQUNYO0FBQUEsTUFDRixXQUFXLEtBQUssU0FBUyxVQUFVO0FBQ2pDLDBCQUFrQixLQUFLLE1BQU0sS0FBSyxNQUFNLEtBQUssQ0FBQztBQUFBLE1BQ2hELFdBQVcsS0FBSyxTQUFTLHVCQUF1QjtBQUM5QywwQkFBa0IsS0FBSyxJQUFJLE1BQU0sS0FBSyxNQUFNLENBQUM7QUFBQSxNQUMvQztBQUNBLFVBQUksUUFBUTtBQUdaLFVBQUksS0FBSyxXQUFXLFVBQWEsS0FBSyxXQUFXLFFBQVc7QUFDMUQsWUFBSSxLQUFLO0FBQ1QsWUFBSSxPQUFPO0FBQ1gsWUFBSSxZQUFZO0FBQ2hCLFlBQUksWUFBWTtBQUNoQixZQUFJLFNBQVMsS0FBSyxNQUFNLEtBQUssUUFBUSxLQUFLLE1BQU07QUFDaEQsWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUFBLElBQ0Y7QUFHQSxVQUFNLFlBQVk7QUFBQSxNQUNoQixFQUFFLE1BQU0sVUFBVSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDbEMsRUFBRSxNQUFNLGdCQUFnQixHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDeEMsRUFBRSxNQUFNLGtCQUFrQixHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQUEsTUFDM0MsRUFBRSxNQUFNLHFCQUFxQixHQUFHLE1BQU0sR0FBRyxNQUFNLFdBQVcsS0FBSztBQUFBLElBQ2pFO0FBQ0EsUUFBSSxLQUFLO0FBQ1QsZUFBVyxNQUFNLFdBQVc7QUFDMUIsVUFBSSxPQUFPLEdBQUcsWUFBWSxzQ0FBc0M7QUFDaEUsVUFBSSxZQUFZLEdBQUcsWUFBWSxZQUFZO0FBQzNDLFVBQUksU0FBUyxHQUFHLE1BQU0sR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLElBQ2xDO0FBQ0EsUUFBSSxRQUFRO0FBR1osUUFBSSxLQUFLO0FBQ1QsUUFBSSxVQUFVO0FBQ2QsUUFBSSxZQUFZLENBQUMsSUFBSSxDQUFDLENBQUM7QUFDdkIsUUFBSSxPQUFPLGVBQWUsaUJBQWlCO0FBQzNDLFFBQUksT0FBTyxlQUFlLGVBQWUsRUFBRTtBQUMzQyxRQUFJLGNBQWM7QUFDbEIsUUFBSSxZQUFZO0FBQ2hCLFFBQUksT0FBTztBQUNYLFFBQUksWUFBWSxDQUFDLENBQUM7QUFHbEIsUUFBSSxVQUFVO0FBQ2QsUUFBSSxJQUFJLFNBQVMsSUFBSSxJQUFJLFNBQVMsSUFBSSxJQUFJLElBQUksR0FBRyxLQUFLLEtBQUssQ0FBQztBQUM1RCxRQUFJLGNBQWM7QUFDbEIsUUFBSSxZQUFZO0FBQ2hCLFFBQUksT0FBTztBQUVYLFFBQUksT0FBTztBQUNYLFFBQUksWUFBWTtBQUNoQixRQUFJLFNBQVMscUNBQTZCLGdCQUFnQixJQUFJLG9CQUFvQixFQUFFO0FBQ3BGLFFBQUksUUFBUTtBQUVaLGNBQVUsUUFBUTtBQUFBLEVBQ3BCO0FBRUEsV0FBUyxrQkFDUCxLQUNBLElBQ0EsSUFDQSxJQUNBLElBQ0EsT0FDTTtBQUNOLGFBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLFlBQU0sSUFBSSxJQUFJLEtBQUssSUFBSSxHQUFHLFFBQVEsQ0FBQztBQUNuQyxZQUFNLEtBQUssTUFBTSxLQUFLLE1BQU0sS0FBTSxJQUFJLElBQUssS0FBSztBQUNoRCxZQUFNLEtBQUssTUFBTSxLQUFLLE1BQU07QUFDNUIsVUFBSSxVQUFVO0FBQ2QsVUFBSSxPQUFPLEtBQUssSUFBSSxLQUFLLEVBQUU7QUFDM0IsVUFBSSxPQUFPLElBQUksS0FBSyxFQUFFO0FBQ3RCLFVBQUksT0FBTyxLQUFLLElBQUksS0FBSyxFQUFFO0FBQzNCLFVBQUksT0FBTztBQUFBLElBQ2I7QUFBQSxFQUNGOzs7QUYvS0EsV0FBUyxlQUFlLEtBQXFCO0FBQzNDLFFBQUksSUFBSTtBQUNSLFdBQU8sSUFBSSxLQUFLLEdBQUksTUFBSyxLQUFLLEtBQUs7QUFDbkMsV0FBTyxJQUFJLENBQUMsS0FBSyxHQUFJLE1BQUssS0FBSyxLQUFLO0FBQ3BDLFdBQU87QUFBQSxFQUNUO0FBRU8sTUFBTSxjQUFOLGNBQTBCLGNBQUFFLFFBQU8sTUFBTTtBQUFBLElBQ3BDO0FBQUEsSUFDQTtBQUFBO0FBQUEsSUFHRCxTQUFxQjtBQUFBLElBQ3BCLGNBQWM7QUFBQSxJQUNkLGVBQWU7QUFBQTtBQUFBLElBR2hCLFFBQVEsVUFBVTtBQUFBLElBQ2xCLFFBQVEsVUFBVTtBQUFBLElBQ2xCLFVBQVU7QUFBQSxJQUNWLFlBQVk7QUFBQTtBQUFBLElBQ1osYUFBYTtBQUFBLElBQ2IsaUJBQXNDO0FBQUE7QUFBQSxJQUd0QyxRQUFRO0FBQUEsSUFDUixTQUFTO0FBQUEsSUFDVCxTQUFTO0FBQUEsSUFDVCxPQUFPO0FBQUEsSUFDUCxPQUFPO0FBQUEsSUFDUCxNQUFNO0FBQUEsSUFDTCxpQkFBaUI7QUFBQSxJQUNsQixRQUFRO0FBQUEsSUFDUixpQkFBaUI7QUFBQSxJQUNqQixZQUFZO0FBQUEsSUFDWixZQUFZO0FBQUEsSUFDWixXQUEwQjtBQUFBO0FBQUEsSUFHMUIsb0JBQW9CO0FBQUE7QUFBQSxJQUNuQixrQkFBa0I7QUFBQSxJQUNsQixrQkFBa0I7QUFBQSxJQUNsQixnQkFBZ0I7QUFBQSxJQUNoQixlQUFlO0FBQUEsSUFDZixVQUFVO0FBQUE7QUFBQSxJQUdWLGNBQTBCLFdBQVcsVUFBVSxHQUFHLFVBQVUsQ0FBQztBQUFBLElBQzdELGFBQTZCO0FBQUE7QUFBQSxJQUc5QixZQUFZO0FBQUEsTUFDakIsTUFBTTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsUUFBUTtBQUFBLE1BQ1IsU0FBUztBQUFBLElBQ1g7QUFBQSxJQUNRO0FBQUE7QUFBQSxJQWNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUVBLGNBQWdDLENBQUM7QUFBQSxJQUNqQyxXQUFzQixDQUFDO0FBQUEsSUFDdkIsUUFBdUIsQ0FBQztBQUFBLElBQ3hCO0FBQUEsSUFFUixjQUFjO0FBQ1osWUFBTSxhQUFhO0FBQUEsSUFDckI7QUFBQSxJQUVPLFVBQVUsT0FBb0IsV0FBMkIsV0FBbUIsVUFBK0I7QUFDaEgsV0FBSyxRQUFRO0FBQ2IsV0FBSyxZQUFZO0FBQ2pCLFdBQUssWUFBWTtBQUNqQixXQUFLLFdBQVc7QUFBQSxJQUNsQjtBQUFBLElBRU8sVUFBZ0I7QUFDckIsV0FBSyxLQUFLLE1BQU0sZ0JBQWdCLHFDQUFxQztBQUNyRSxXQUFLLEtBQUssTUFBTSxnQkFBZ0IsaUNBQWlDO0FBQ2pFLFdBQUssS0FBSyxNQUFNLGVBQWUsZ0NBQWdDO0FBQy9ELFdBQUssS0FBSyxNQUFNLGdCQUFnQixpQ0FBaUM7QUFDakUsV0FBSyxLQUFLLE1BQU0sYUFBYSw4QkFBOEI7QUFDM0QsV0FBSyxLQUFLLE1BQU0sY0FBYywrQkFBK0I7QUFBQSxJQUMvRDtBQUFBLElBRU8sU0FBZTtBQUNwQixXQUFLLGlCQUFpQjtBQUN0QixXQUFLLFNBQVM7QUFHZCxXQUFLLFlBQVksS0FBSyxJQUFJLFdBQVcsR0FBRyxHQUFHLGFBQWEsY0FBYyxjQUFjLEVBQUUsVUFBVSxHQUFHLENBQUMsRUFBRSxTQUFTLENBQUM7QUFHaEgsaUNBQTJCLElBQUk7QUFDL0IsV0FBSyxJQUFJLE1BQU0sR0FBRyxHQUFHLGlCQUFpQixFQUFFLFVBQVUsR0FBRyxDQUFDLEVBQUUsU0FBUyxDQUFDO0FBR2xFLGlCQUFXLFFBQVEsZUFBZTtBQUNoQyxhQUFLLElBQ0YsTUFBTSxLQUFLLEdBQUcsS0FBSyxHQUFHLGNBQWMsRUFDcEMsU0FBUyxLQUFLLEtBQUssRUFDbkIsU0FBUyxJQUFJLEVBQ2IsU0FBUyxDQUFDO0FBQUEsTUFDZjtBQUdBLFdBQUssZUFBZSxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsQ0FBQztBQUNsRCxXQUFLLGdCQUFnQjtBQUdyQixpQkFBVyxRQUFRLE9BQU87QUFDeEIsYUFBSyxJQUFJLE1BQU0sS0FBSyxHQUFHLEtBQUssR0FBRyxXQUFXLEVBQUUsU0FBUyxJQUFJLEVBQUUsU0FBUyxDQUFDO0FBQ3JFLGFBQUssSUFDRixPQUFPLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxRQUFRLFVBQVUsSUFBSSxFQUNsRCxlQUFlLEtBQUssU0FBVSxJQUFJLEVBQ2xDLFNBQVMsQ0FBQztBQUNiLGFBQUssSUFDRixLQUFLLEtBQUssR0FBRyxLQUFLLElBQUksSUFBSSxLQUFLLEtBQUssTUFBTSxHQUFHLEVBQUUsQ0FBQyxHQUFHO0FBQUEsVUFDbEQsWUFBWTtBQUFBLFVBQ1osVUFBVTtBQUFBLFVBQ1YsV0FBVztBQUFBLFVBQ1gsT0FBTztBQUFBLFVBQ1AsaUJBQWlCO0FBQUEsVUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUN4QixDQUFDLEVBQ0EsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxDQUFDO0FBQUEsTUFDZjtBQUdBLFdBQUssUUFBUSxNQUFNLElBQUksQ0FBQyxNQUFNO0FBQzVCLGNBQU0sU0FBUyxLQUFLLElBQ2pCLE1BQU0sRUFBRSxHQUFHLEVBQUUsR0FBRyxZQUFZLEVBQzVCLFNBQVUsRUFBRSxTQUFTLE9BQVEsR0FBRyxFQUNoQyxTQUFTLElBQUksRUFDYixTQUFTLENBQUM7QUFDYixlQUFPLEVBQUUsR0FBRyxFQUFFLEdBQUcsR0FBRyxFQUFFLEdBQUcsUUFBUSxFQUFFLFFBQVEsT0FBTztBQUFBLE1BQ3BELENBQUM7QUFHRCxXQUFLLGFBQWEsS0FBSyxJQUNwQixPQUFPLFNBQVMsSUFBSSxJQUFJLFNBQVMsSUFBSSxJQUFJLElBQUksVUFBVSxJQUFJLEVBQzNELGVBQWUsR0FBRyxVQUFVLElBQUksRUFDaEMsU0FBUyxDQUFDO0FBR2IsV0FBSyxlQUFlLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBR2xELFdBQUssZ0JBQWdCLEtBQUssSUFBSSxVQUFVLEtBQUssT0FBTyxLQUFLLEtBQUssRUFBRSxTQUFTLENBQUM7QUFDMUUsV0FBSyxhQUFhLEtBQUssSUFBSSxNQUFNLEdBQUcsR0FBRyxjQUFjLEVBQUUsU0FBUyxJQUFJO0FBQ3BFLFdBQUssaUJBQWlCLEtBQUssSUFBSSxNQUFNLEdBQUcsSUFBSSxhQUFhLEVBQUUsU0FBUyxJQUFJLEVBQUUsVUFBVSxLQUFLLElBQUk7QUFDN0YsV0FBSyxtQkFBbUIsS0FBSyxJQUFJLE1BQU0sR0FBRyxJQUFJLGFBQWEsRUFBRSxTQUFTLElBQUksRUFBRSxVQUFVLEtBQUssSUFBSTtBQUMvRixXQUFLLGNBQWMsSUFBSSxDQUFDLEtBQUssWUFBWSxLQUFLLGtCQUFrQixLQUFLLGNBQWMsQ0FBQztBQUdwRixXQUFLLGtCQUFrQixLQUFLLElBQUksU0FBUyxFQUFFLGdCQUFnQixDQUFDLEVBQUUsU0FBUyxFQUFFO0FBR3pFLFdBQUssUUFBUSxLQUFLLFVBQVUsR0FBRyxHQUFHLGFBQWEsWUFBWTtBQUMzRCxXQUFLLFFBQVEsS0FBSyxZQUFZLEtBQUssZUFBZSxNQUFNLE1BQU0sSUFBSTtBQUdsRSxVQUFJLEtBQUssTUFBTSxVQUFVO0FBQ3ZCLGFBQUssT0FBTztBQUFBLFVBQ1YsR0FBRyxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzlELEdBQUcsS0FBSyxNQUFNLFNBQVMsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxVQUM5RCxHQUFHLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxDQUFDO0FBQUEsVUFDOUQsR0FBRyxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzlELE1BQU0sS0FBSyxNQUFNLFNBQVMsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLElBQUk7QUFBQSxVQUNwRSxPQUFPLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxLQUFLO0FBQUEsVUFDdEUsSUFBSSxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsRUFBRTtBQUFBLFVBQ2hFLE1BQU0sS0FBSyxNQUFNLFNBQVMsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLElBQUk7QUFBQSxVQUNwRSxPQUFPLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxLQUFLO0FBQUEsVUFDdEUsR0FBRyxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFFBQ2hFO0FBRUEsYUFBSyxNQUFNLFNBQVMsR0FBRyxpQkFBaUIsTUFBTTtBQUM1QyxjQUFJLEtBQUssV0FBVyxhQUFhLENBQUMsS0FBSyxhQUFhO0FBQ2xELGlCQUFLLFdBQVcsZ0JBQWdCO0FBQUEsVUFDbEM7QUFBQSxRQUNGLENBQUM7QUFFRCxhQUFLLE1BQU0sU0FBUyxHQUFHLGFBQWEsTUFBTTtBQUN4QyxjQUFJLEtBQUssV0FBVyxhQUFhLENBQUMsS0FBSyxlQUFlLEtBQUssWUFBWTtBQUNyRSxpQkFBSyxXQUFXLFdBQVcsS0FBSyxVQUFVO0FBQUEsVUFDNUM7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBR0EsV0FBSyxvQkFBb0I7QUFDekIsV0FBSyxnQkFBZ0IsTUFBTSxLQUFLLG9CQUFvQjtBQUNwRCxXQUFLLE1BQU0sR0FBRyxVQUFVLEtBQUssYUFBYTtBQUMxQyxXQUFLLE9BQU8sS0FBSyxZQUFZLE1BQU07QUFDakMsWUFBSSxLQUFLLGVBQWU7QUFDdEIsZUFBSyxNQUFNLElBQUksVUFBVSxLQUFLLGFBQWE7QUFBQSxRQUM3QztBQUFBLE1BQ0YsQ0FBQztBQUVELFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssY0FBYztBQUNuQixXQUFLLFdBQVcsWUFBWSxLQUFLLGVBQWUsQ0FBQztBQUNqRCxXQUFLLFdBQVcsUUFBUTtBQUFBLElBQzFCO0FBQUEsSUFFUSxzQkFBNEI7QUFDbEMsWUFBTSxNQUFNLEtBQUssU0FBUztBQUMxQixVQUFJLENBQUMsSUFBSztBQUNWLFlBQU0sU0FBUyxLQUFLLElBQUksS0FBSyxNQUFNLE9BQU8sS0FBSyxNQUFNLE1BQU07QUFFM0QsWUFBTSxPQUFPLFNBQVMsTUFBTSxPQUFPLFNBQVMsTUFBTSxPQUFPO0FBQ3pELFVBQUksUUFBUSxJQUFJO0FBQUEsSUFDbEI7QUFBQSxJQUVPLG1CQUF5QjtBQUM5QixXQUFLLFFBQVEsVUFBVTtBQUN2QixXQUFLLFFBQVEsVUFBVTtBQUN2QixXQUFLLFVBQVU7QUFDZixXQUFLLFlBQVk7QUFDakIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssUUFBUTtBQUNiLFdBQUssU0FBUztBQUNkLFdBQUssU0FBUztBQUNkLFdBQUssT0FBTztBQUNaLFdBQUssT0FBTztBQUNaLFdBQUssTUFBTTtBQUNYLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssUUFBUTtBQUNiLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssWUFBWTtBQUNqQixXQUFLLG9CQUFvQjtBQUN6QixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGNBQWM7QUFDbkIsV0FBSyxlQUFlO0FBQ3BCLFdBQUssV0FBVyxDQUFDO0FBQ2pCLFdBQUssY0FBYyxXQUFXLEtBQUssT0FBTyxLQUFLLEtBQUs7QUFDcEQsV0FBSyxhQUFhO0FBQ2xCLFdBQUssWUFBWSxFQUFFLE1BQU0sT0FBTyxPQUFPLE9BQU8sUUFBUSxPQUFPLFNBQVMsTUFBTTtBQUM1RSxVQUFJLEtBQUssWUFBWTtBQUNuQixhQUFLLFdBQVcsVUFBVSxFQUFFLFlBQVksY0FBQUEsUUFBTyxVQUFVLFFBQVE7QUFBQSxNQUNuRTtBQUNBLFdBQUssZ0JBQWdCO0FBQUEsSUFDdkI7QUFBQSxJQUVPLGNBQW9CO0FBQ3pCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssU0FBUztBQUNkLFdBQUssV0FBVyxZQUFZLEtBQUssZUFBZSxDQUFDO0FBQ2pELFdBQUssV0FBVyxRQUFRLHNFQUFpRTtBQUFBLElBQzNGO0FBQUEsSUFFTyxlQUFlLFFBQXVCO0FBQzNDLFdBQUssY0FBYztBQUFBLElBQ3JCO0FBQUEsSUFFTyxnQkFBZ0IsUUFBdUI7QUFDNUMsV0FBSyxlQUFlO0FBQUEsSUFDdEI7QUFBQSxJQUVPLHVCQUF1QixZQUEwRDtBQUN0RixZQUFNLFVBQVUsY0FBYztBQUM5QixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLG9CQUFvQixVQUFVLEtBQUs7QUFDeEMsV0FBSyxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssVUFBVSxVQUFVLEtBQUssRUFBRTtBQUM1RCxXQUFLLFNBQVMsVUFBVSxNQUFNO0FBQzlCLFdBQUssT0FBTyxRQUFRLGVBQWU7QUFDbkMsV0FBSyxXQUFXLFlBQVksS0FBSyxlQUFlLENBQUM7QUFDakQsYUFBTyxFQUFFLFNBQVMsUUFBUSxpQkFBaUIsS0FBSyxLQUFLLEVBQUU7QUFBQSxJQUN6RDtBQUFBLElBRU8scUJBQThCO0FBQ25DLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxPQUFPLEdBQUksUUFBTztBQUN4RCxXQUFLLFFBQVE7QUFDYixXQUFLLFNBQVMsS0FBSyxJQUFJLEtBQUssS0FBSyxTQUFTLEVBQUU7QUFDNUMsV0FBSyxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssU0FBUyxFQUFFO0FBQzVDLFdBQUssUUFBUSxLQUFLLElBQUksS0FBSyxLQUFLLFFBQVEsRUFBRTtBQUMxQyxXQUFLLE9BQU8sUUFBUSxVQUFVO0FBQzlCLFdBQUssV0FBVyxRQUFRLHdFQUF3RTtBQUNoRyxXQUFLLFdBQVcsWUFBWSxLQUFLLGVBQWUsQ0FBQztBQUNqRCxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRU8sY0FBYyxNQUE0QztBQUMvRCxVQUFJLEtBQUssV0FBVyxVQUFXLFFBQU87QUFDdEMsVUFBSSxTQUFTLFdBQVcsS0FBSyxRQUFRLE1BQU0sS0FBSyxRQUFRLEtBQUs7QUFDM0QsYUFBSyxRQUFRO0FBQ2IsYUFBSyxRQUFRLEtBQUssSUFBSSxLQUFLLEtBQUssUUFBUSxFQUFFO0FBQzFDLGFBQUssT0FBTyxRQUFRLFVBQVU7QUFDOUIsYUFBSyxXQUFXLFlBQVksS0FBSyxlQUFlLENBQUM7QUFDakQsZUFBTztBQUFBLE1BQ1Q7QUFDQSxVQUFJLFNBQVMsWUFBWSxLQUFLLFFBQVEsT0FBTyxLQUFLLFNBQVMsT0FBTyxLQUFLLFNBQVMsTUFBTTtBQUNwRixhQUFLLFFBQVE7QUFDYixhQUFLLFNBQVMsS0FBSyxJQUFJLEtBQUssS0FBSyxTQUFTLEVBQUU7QUFDNUMsYUFBSyxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssU0FBUyxFQUFFO0FBQzVDLGFBQUssT0FBTyxRQUFRLFVBQVU7QUFDOUIsYUFBSyxXQUFXLFlBQVksS0FBSyxlQUFlLENBQUM7QUFDakQsZUFBTztBQUFBLE1BQ1Q7QUFDQSxVQUFJLFNBQVMsVUFBVSxLQUFLLFFBQVEsTUFBTSxLQUFLLE9BQU8sS0FBSztBQUN6RCxhQUFLLFFBQVE7QUFDYixhQUFLLE9BQU8sS0FBSyxJQUFJLEtBQUssS0FBSyxPQUFPLEVBQUU7QUFDeEMsYUFBSyxPQUFPLFFBQVEsVUFBVTtBQUM5QixhQUFLLFdBQVcsWUFBWSxLQUFLLGVBQWUsQ0FBQztBQUNqRCxlQUFPO0FBQUEsTUFDVDtBQUNBLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxpQkFBOEI7QUFDbkMsYUFBTztBQUFBLFFBQ0wsUUFBUSxLQUFLO0FBQUEsUUFDYixPQUFPLEtBQUssTUFBTSxLQUFLLEtBQUs7QUFBQSxRQUM1QixRQUFRLEtBQUssTUFBTSxLQUFLLE1BQU07QUFBQSxRQUM5QixRQUFRLEtBQUssTUFBTSxLQUFLLE1BQU07QUFBQSxRQUM5QixNQUFNLEtBQUssTUFBTSxLQUFLLElBQUk7QUFBQSxRQUMxQixNQUFNLEtBQUssTUFBTSxLQUFLLElBQUk7QUFBQSxRQUMxQixLQUFLLEtBQUs7QUFBQSxRQUNWLFlBQVksT0FBTyxLQUFLLFdBQVcsUUFBUSxDQUFDLENBQUM7QUFBQSxRQUM3QyxnQkFBZ0IsS0FBSztBQUFBLFFBQ3JCLGFBQWEsaUJBQWlCLEtBQUssS0FBSztBQUFBLFFBQ3hDLGdCQUFnQixLQUFLLG9CQUFvQjtBQUFBLFFBQ3pDLG1CQUFtQixLQUFLLElBQUksR0FBRyxLQUFLLGlCQUFpQjtBQUFBLFFBQ3JELFVBQVUsS0FBSyxZQUFZO0FBQUEsUUFDM0IsWUFBWSxLQUFLO0FBQUEsUUFDakIsT0FBTyxLQUFLLE1BQU0sS0FBSyxLQUFLO0FBQUEsUUFDNUIsZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixXQUFXLEtBQUs7QUFBQSxRQUNoQixXQUFXLEtBQUs7QUFBQSxRQUNoQixVQUFVLEtBQUs7QUFBQSxNQUNqQjtBQUFBLElBQ0Y7QUFBQSxJQUVPLE9BQU8sT0FBZSxPQUFxQjtBQUNoRCxZQUFNLEtBQUssS0FBSyxJQUFJLE1BQU0sUUFBUSxHQUFJO0FBQ3RDLFdBQUssZUFBZSxFQUFFO0FBQUEsSUFDeEI7QUFBQTtBQUFBLElBR08sZUFBZSxJQUFrQjtBQUN0QyxXQUFLLFdBQVc7QUFHaEIsV0FBSyxrQkFBa0IsRUFBRTtBQUN6QixVQUFJLEtBQUssWUFBWTtBQUNuQixjQUFNLFFBQVEsSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLEdBQUcsSUFBSTtBQUNqRCxhQUFLLFdBQVcsU0FBUyxLQUFLO0FBQUEsTUFDaEM7QUFFQSxVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssZUFBZSxLQUFLLGNBQWM7QUFDdEUsYUFBSyxnQkFBZ0I7QUFDckIsYUFBSyxjQUFjO0FBQ25CO0FBQUEsTUFDRjtBQUdBLFVBQUksWUFBWTtBQUNoQixVQUFJLFlBQVk7QUFFaEIsVUFBSSxLQUFLLFVBQVUsUUFBUSxLQUFLLE1BQU0sRUFBRSxVQUFVLEtBQUssTUFBTSxLQUFLLE9BQVEsY0FBYTtBQUN2RixVQUFJLEtBQUssVUFBVSxTQUFTLEtBQUssTUFBTSxFQUFFLFVBQVUsS0FBSyxNQUFNLE1BQU0sT0FBUSxjQUFhO0FBQ3pGLFVBQUksS0FBSyxVQUFVLFVBQVUsS0FBSyxNQUFNLEVBQUUsVUFBVSxLQUFLLE1BQU0sR0FBRyxPQUFRLGNBQWE7QUFDdkYsVUFBSSxLQUFLLFVBQVUsV0FBVyxLQUFLLE1BQU0sRUFBRSxVQUFVLEtBQUssTUFBTSxLQUFLLE9BQVEsY0FBYTtBQUcxRixZQUFNLE9BQU8sVUFBVSxjQUFjLFVBQVUsWUFBWSxJQUFJLENBQUM7QUFDaEUsWUFBTSxNQUFNLE9BQU8sQ0FBQztBQUNwQixVQUFJLEtBQUs7QUFDUCxZQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssQ0FBQyxLQUFLLENBQUMsSUFBSSxLQUFNLGNBQWEsSUFBSSxLQUFLLENBQUM7QUFDOUQsWUFBSSxLQUFLLElBQUksSUFBSSxLQUFLLENBQUMsS0FBSyxDQUFDLElBQUksS0FBTSxjQUFhLElBQUksS0FBSyxDQUFDO0FBQUEsTUFDaEU7QUFFQSxrQkFBWSxjQUFBQSxRQUFPLEtBQUssTUFBTSxXQUFXLElBQUksQ0FBQztBQUM5QyxrQkFBWSxjQUFBQSxRQUFPLEtBQUssTUFBTSxXQUFXLElBQUksQ0FBQztBQUc5QyxZQUFNLGdCQUFnQixLQUFLLFNBQVMsS0FBSyxPQUFPO0FBQ2hELFdBQUssVUFBVSxlQUFlLEtBQUssVUFBVSxZQUFZLE9BQU8sRUFBRTtBQUVsRSxVQUFJLEtBQUssSUFBSSxTQUFTLElBQUksTUFBTTtBQUM5QixhQUFLLFlBQVksY0FBQUEsUUFBTyxLQUFLLE1BQU0sS0FBSyxZQUFZLFlBQVksT0FBTyxnQkFBZ0IsSUFBSSxPQUFPLElBQUk7QUFDdEcsWUFBSSxLQUFLLG1CQUFtQixHQUFHO0FBQzdCLGVBQUssT0FBTyxRQUFRLFlBQVksRUFBRSxRQUFRLE1BQU0sUUFBUSxLQUFLLENBQUM7QUFDOUQsZUFBSyxrQkFBa0I7QUFBQSxRQUN6QjtBQUFBLE1BQ0Y7QUFDQSxXQUFLLGtCQUFrQixLQUFLLElBQUksR0FBRyxLQUFLLGtCQUFrQixFQUFFO0FBRzVELFdBQUssY0FBYyxXQUFXLEtBQUssT0FBTyxLQUFLLEtBQUs7QUFDcEQsWUFBTSxVQUFVLGVBQWUsS0FBSyxZQUFZLFFBQVEsS0FBSyxPQUFPO0FBQ3BFLFlBQU0sYUFBYSxLQUFLLElBQUksT0FBTztBQUduQyxZQUFNLFdBQVcsV0FBVyxJQUFJLElBQUk7QUFDcEMsVUFBSSxpQkFBaUI7QUFDckIsVUFBSSxhQUFhLE1BQU07QUFFckIseUJBQWlCLFdBQVc7QUFBQSxNQUM5QixXQUFXLGFBQWEsTUFBTTtBQUU1Qix5QkFBaUIsQ0FBQyxZQUFZLFFBQVMsYUFBYSxRQUFRLE1BQU87QUFBQSxNQUNyRSxPQUFPO0FBRUwseUJBQWlCLENBQUMsV0FBVztBQUFBLE1BQy9CO0FBRUEsWUFBTSxZQUFZLEtBQUssSUFBSSxLQUFLLFlBQVksY0FBYztBQUMxRCxZQUFNLFlBQVksS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLEtBQUssSUFBSSxLQUFLLEtBQUssR0FBRyxZQUFZLElBQUksQ0FBQyxDQUFDO0FBRWxGLFVBQUksb0JBQW9CO0FBQ3hCLFVBQUksS0FBSyxZQUFZLFlBQVk7QUFDL0IsNEJBQW9CO0FBQ3BCLGFBQUssaUJBQWlCO0FBQUEsTUFDeEIsV0FBVyxhQUFhLE1BQU07QUFFNUIsNEJBQW9CO0FBQ3BCLGFBQUssaUJBQWlCO0FBQUEsTUFDeEIsV0FBVyxhQUFhLEdBQUs7QUFFM0IsNEJBQW9CLFFBQVEsT0FBTyxjQUFjO0FBQ2pELGFBQUssaUJBQWlCLFlBQVksT0FBTyxZQUFZO0FBQUEsTUFDdkQsT0FBTztBQUVMLDRCQUFvQixPQUFPLEtBQUssSUFBSyxhQUFhLElBQU8sS0FBSyxFQUFFLElBQUk7QUFDcEUsYUFBSyxpQkFBaUIsWUFBWSxPQUFPLFlBQVk7QUFBQSxNQUN2RDtBQUdBLFlBQU0sZUFBZSxLQUFLLFNBQVMsS0FBSyxPQUFPO0FBQy9DLFlBQU0sZ0JBQWdCLEtBQUs7QUFBQSxRQUN6QjtBQUFBLFFBQ0EsS0FBSyxZQUFZLFdBQVcsTUFBTSxxQkFBcUIsT0FBTyxPQUFPLGFBQWE7QUFBQSxNQUNwRjtBQUNBLFdBQUssYUFBYSxjQUFBQSxRQUFPLEtBQUssT0FBTyxLQUFLLFlBQVksZUFBZSxLQUFLLElBQUksR0FBRyxLQUFLLEdBQUcsQ0FBQztBQUcxRixZQUFNLGFBQWEsS0FBSyxhQUFhO0FBQ3JDLFdBQUssU0FBUyxLQUFLLElBQUksS0FBSyxPQUFPLElBQUksYUFBYTtBQUNwRCxXQUFLLFNBQVMsS0FBSyxJQUFJLEtBQUssT0FBTyxJQUFJLGFBQWE7QUFHcEQsV0FBSyxRQUFRLGNBQUFBLFFBQU8sS0FBSyxNQUFNLEtBQUssT0FBTyxJQUFJLGNBQWMsRUFBRTtBQUMvRCxXQUFLLFFBQVEsY0FBQUEsUUFBTyxLQUFLLE1BQU0sS0FBSyxPQUFPLElBQUksZUFBZSxFQUFFO0FBR2hFLFlBQU0sT0FBTyxxQkFBcUIsS0FBSyxPQUFPLEtBQUssT0FBTyxFQUFFO0FBQzVELFVBQUksTUFBTTtBQUNSLGFBQUssU0FBUyxLQUFLO0FBQ25CLGFBQUssU0FBUyxLQUFLO0FBQ25CLGFBQUssY0FBYztBQUFBLE1BQ3JCO0FBR0EsV0FBSyxrQkFBa0IsS0FBSyxJQUFJLEdBQUcsS0FBSyxrQkFBa0IsRUFBRTtBQUM1RCxZQUFNLGFBQWEsS0FBSyxvQkFBb0IsSUFBSSxNQUFNO0FBQ3RELGlCQUFXLFFBQVEsS0FBSyxPQUFPO0FBQzdCLGNBQU0sT0FBTyxjQUFBQSxRQUFPLEtBQUssU0FBUyxRQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sS0FBSyxHQUFHLEtBQUssQ0FBQztBQUNoRixjQUFNLGNBQWMsT0FBTyxhQUFhLGNBQUFBLFFBQU8sS0FBSyxNQUFNLEtBQUssT0FBTyxPQUFPLGFBQWEsS0FBSyxNQUFNLElBQUksSUFBSTtBQUM3RyxhQUFLLE9BQU8sU0FBUyxjQUFBQSxRQUFPLEtBQUssT0FBTyxLQUFLLE9BQU8sT0FBTyxhQUFhLEtBQUssSUFBSSxHQUFHLEtBQUssQ0FBQyxDQUFDLENBQUM7QUFFNUYsWUFBSSxPQUFPLEtBQUssU0FBUyxNQUFNLEtBQUssbUJBQW1CLEdBQUc7QUFDeEQsZUFBSyxrQkFBa0I7QUFDdkIsZUFBSyxPQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssT0FBTyxFQUFFO0FBQ3RDLGVBQUssU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLFNBQVMsQ0FBQztBQUV6QyxnQkFBTSxNQUFNLEtBQUssTUFBTSxLQUFLLFFBQVEsS0FBSyxHQUFHLEtBQUssUUFBUSxLQUFLLENBQUM7QUFDL0QsZUFBSyxTQUFTLEtBQUssSUFBSSxHQUFHLElBQUk7QUFDOUIsZUFBSyxTQUFTLEtBQUssSUFBSSxHQUFHLElBQUk7QUFDOUIsZUFBSyxjQUFjO0FBRW5CLGVBQUssT0FBTyxRQUFRLFNBQVM7QUFDN0IsZUFBSyxRQUFRLEtBQUssTUFBTSxLQUFLLElBQUs7QUFDbEMsZUFBSyxXQUFXLFFBQVEsUUFBUSxFQUFFLFlBQVksY0FBQUEsUUFBTyxVQUFVLElBQUk7QUFDbkUsZUFBSyxLQUFLLFlBQVksS0FBSyxNQUFNO0FBQy9CLGdCQUFJLEtBQUssY0FBYyxLQUFLLFdBQVcsUUFBUTtBQUM3QyxtQkFBSyxXQUFXLFVBQVUsRUFBRSxZQUFZLGNBQUFBLFFBQU8sVUFBVSxRQUFRO0FBQUEsWUFDbkU7QUFBQSxVQUNGLENBQUM7QUFDRCxlQUFLLFdBQVcsUUFBUSxrREFBa0Q7QUFDMUUsY0FBSSxLQUFLLFFBQVEsR0FBRztBQUNsQixpQkFBSyxXQUFXLE9BQU8sMEVBQTBFO0FBQ2pHO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBR0EsVUFBSSxZQUE0QjtBQUNoQyxpQkFBVyxRQUFRLE9BQU87QUFDeEIsWUFBSSxjQUFBQSxRQUFPLEtBQUssU0FBUyxRQUFRLEtBQUssT0FBTyxLQUFLLE9BQU8sS0FBSyxHQUFHLEtBQUssQ0FBQyxLQUFLLEtBQUssUUFBUTtBQUN2RixzQkFBWTtBQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxXQUFLLGFBQWE7QUFHbEIsV0FBSyxvQkFBb0IsS0FBSyxJQUFJLEdBQUcsS0FBSyxvQkFBb0IsRUFBRTtBQUNoRSxXQUFLLGdCQUFnQixLQUFLLElBQUksR0FBRyxLQUFLLGdCQUFnQixFQUFFO0FBRXhELFlBQU0sWUFBWSxLQUFLO0FBQ3ZCLFdBQUssa0JBQWtCO0FBQ3ZCLFVBQUksS0FBSyxrQkFBa0IsR0FBRztBQUM1QixjQUFNLFlBQVksS0FBSyxNQUFNLEtBQUssY0FBYztBQUNoRCxhQUFLLE9BQU87QUFDWixhQUFLLGtCQUFrQjtBQUFBLE1BQ3pCO0FBR0EsWUFBTSxjQUFjLEtBQUssWUFBWSxhQUFhLE9BQU8sUUFBUTtBQUNqRSxZQUFNLGNBQWMsT0FBTztBQUMzQixXQUFLLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxRQUFRLFVBQVU7QUFDaEQsV0FBSyxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssU0FBUyxXQUFXO0FBR25ELFVBQUksY0FBYztBQUNsQixVQUFJLEtBQUssU0FBUyxHQUFJLGdCQUFlLE1BQU07QUFDM0MsVUFBSSxLQUFLLFFBQVEsR0FBSSxnQkFBZSxJQUFNO0FBQzFDLFVBQUksS0FBSyxZQUFZLGNBQWMsS0FBSyxhQUFhLElBQUssZ0JBQWUsTUFBTTtBQUMvRSxVQUFJLEtBQUssVUFBVSxNQUFNLEtBQUssU0FBUyxNQUFNLEtBQUssY0FBYyxJQUFLLGdCQUFlLE9BQU87QUFDM0YsV0FBSyxTQUFTLGNBQUFBLFFBQU8sS0FBSyxNQUFNLEtBQUssU0FBUyxhQUFhLEdBQUcsR0FBRztBQUdqRSxVQUFJLEtBQUssaUJBQWlCLEdBQUc7QUFDM0IsWUFBSSxLQUFLLFlBQVksa0JBQWtCLEtBQUssSUFBSSxLQUFLLE9BQU8sSUFBSSxNQUFNO0FBQ3BFLGVBQUssV0FBVyxRQUFRLHNFQUFzRTtBQUM5RixlQUFLLGdCQUFnQjtBQUFBLFFBQ3ZCLFdBQVcsS0FBSyxZQUFZLFlBQVk7QUFDdEMsZUFBSyxXQUFXLFFBQVEsNERBQTREO0FBQ3BGLGVBQUssZ0JBQWdCO0FBQUEsUUFDdkIsV0FBVyxLQUFLLFNBQVMsSUFBSTtBQUMzQixlQUFLLFdBQVcsUUFBUSw4RUFBOEU7QUFDdEcsZUFBSyxnQkFBZ0I7QUFBQSxRQUN2QjtBQUFBLE1BQ0Y7QUFHQSxZQUFNLGdCQUFnQixLQUFLLElBQUksR0FBRyxLQUFLLE9BQU8sS0FBSyxRQUFRLFVBQVUsS0FBSyxHQUFHLENBQUM7QUFDOUUsV0FBSyxRQUFRLEtBQUssSUFBSSxLQUFLLE9BQU8sZ0JBQWdCLEtBQUssaUJBQWlCLEdBQUc7QUFHM0UsVUFBSSxLQUFLLFNBQVMsR0FBRztBQUNuQixhQUFLLFdBQVcsT0FBTyxnRkFBZ0Y7QUFDdkc7QUFBQSxNQUNGO0FBQ0EsVUFBSSxLQUFLLFVBQVUsR0FBRztBQUNwQixhQUFLLFdBQVcsT0FBTyxpRUFBaUU7QUFDeEY7QUFBQSxNQUNGO0FBQ0EsVUFBSSxLQUFLLFVBQVUsR0FBRztBQUNwQixhQUFLLFdBQVcsT0FBTyxzRkFBc0Y7QUFDN0c7QUFBQSxNQUNGO0FBR0EsVUFBSSxLQUFLLFNBQVMsaUJBQWlCLEtBQUssU0FBUyxtQkFBbUI7QUFDbEUsY0FBTSxhQUFhLEtBQUssSUFBSSxJQUFJLE1BQU0sS0FBSyxPQUFPLEVBQUU7QUFDcEQsY0FBTSxjQUFjLEtBQUssT0FBTyxLQUFLLFFBQVEsS0FBSyxTQUFTLEtBQUssU0FBUyxLQUFLLE9BQU8sS0FBSyxRQUFRLENBQUM7QUFDbkcsYUFBSyxTQUFTLE1BQU8sYUFBYTtBQUNsQyxhQUFLO0FBQUEsVUFDSDtBQUFBLFVBQ0EsNEVBQTRFLEtBQUssR0FBRztBQUFBLFFBQ3RGO0FBQ0E7QUFBQSxNQUNGO0FBR0EsVUFBSSxLQUFLLGFBQWEsT0FBTyxLQUFLLE9BQU8sSUFBSSxLQUFLLElBQUk7QUFDcEQsYUFBSyxTQUFTLEtBQUs7QUFBQSxVQUNqQixHQUFHLEtBQUssUUFBUSxLQUFLLElBQUksS0FBSyxPQUFPLElBQUk7QUFBQSxVQUN6QyxHQUFHLEtBQUssUUFBUSxLQUFLLElBQUksS0FBSyxPQUFPLElBQUk7QUFBQSxVQUN6QyxNQUFNO0FBQUEsUUFDUixDQUFDO0FBQUEsTUFDSDtBQUNBLGVBQVMsSUFBSSxLQUFLLFNBQVMsU0FBUyxHQUFHLEtBQUssR0FBRyxLQUFLO0FBQ2xELGFBQUssU0FBUyxDQUFDLEVBQUUsUUFBUSxLQUFLO0FBQzlCLFlBQUksS0FBSyxTQUFTLENBQUMsRUFBRSxRQUFRLEVBQUcsTUFBSyxTQUFTLE9BQU8sR0FBRyxDQUFDO0FBQUEsTUFDM0Q7QUFFQSxXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGNBQWM7QUFFbkIsV0FBSyxnQkFBZ0I7QUFDckIsVUFBSSxLQUFLLGdCQUFnQixNQUFNO0FBQzdCLGFBQUssZUFBZTtBQUNwQixhQUFLLFdBQVcsWUFBWSxLQUFLLGVBQWUsQ0FBQztBQUFBLE1BQ25EO0FBQUEsSUFDRjtBQUFBLElBRVEsV0FBVyxTQUFrQixRQUFzQjtBQUN6RCxXQUFLLFNBQVMsVUFBVSxZQUFZO0FBQ3BDLFdBQUssWUFBWTtBQUNqQixXQUFLLE9BQU8sUUFBUSxVQUFVLFlBQVksVUFBVTtBQUNwRCxVQUFJLFNBQVM7QUFDWCxZQUFJLEtBQUssUUFBUSxLQUFLLFVBQVcsTUFBSyxZQUFZLEtBQUssTUFBTSxLQUFLLEtBQUs7QUFDdkUsWUFBSSxLQUFLLGFBQWEsUUFBUSxLQUFLLE1BQU0sS0FBSyxTQUFVLE1BQUssV0FBVyxLQUFLO0FBQUEsTUFDL0U7QUFDQSxZQUFNLE9BQU8sS0FBSyxlQUFlO0FBQ2pDLFdBQUssV0FBVyxZQUFZLElBQUk7QUFDaEMsV0FBSyxXQUFXLFlBQVksU0FBUyxJQUFJO0FBQUEsSUFDM0M7QUFBQSxJQUVRLGtCQUF3QjtBQUM5QixVQUFJLENBQUMsS0FBSyxjQUFlO0FBQ3pCLFdBQUssY0FBYyxZQUFZLEtBQUssT0FBTyxLQUFLLEtBQUs7QUFFckQsV0FBSyxjQUFjLFlBQVksS0FBSyxVQUFVLEtBQUssS0FBSyxDQUFDO0FBR3pELFlBQU0sVUFBVSxLQUFLLElBQUksS0FBSyxXQUFXLElBQUksS0FBSyxZQUFZLFdBQVcsRUFBRSxJQUFJO0FBQy9FLFlBQU0sU0FBUyxPQUFPLEtBQUssSUFBSSxNQUFNLEtBQUssYUFBYSxJQUFJLElBQUk7QUFDL0QsV0FBSyxlQUFlLFlBQVksS0FBSyxTQUFTO0FBQzlDLFdBQUssZUFBZSxTQUFTLE1BQU0sT0FBTyxNQUFNO0FBQ2hELFdBQUssaUJBQWlCLFlBQVksS0FBSyxZQUFZLEdBQUc7QUFDdEQsV0FBSyxpQkFBaUIsU0FBUyxNQUFNLE9BQU8sTUFBTTtBQUdsRCxXQUFLLGFBQWEsTUFBTTtBQUd4QixpQkFBVyxLQUFLLEtBQUssVUFBVTtBQUM3QixhQUFLLGFBQWEsVUFBVSxVQUFVLEVBQUUsT0FBTyxJQUFJO0FBQ25ELGFBQUssYUFBYSxXQUFXLEVBQUUsR0FBRyxFQUFFLEdBQUcsS0FBSyxJQUFJLEVBQUUsUUFBUSxDQUFDO0FBQUEsTUFDN0Q7QUFHQSxVQUFJLEtBQUsscUJBQXFCLEtBQUssS0FBSyxXQUFXLFdBQVc7QUFDNUQsY0FBTSxTQUFTLEtBQUssS0FBSyxJQUFJLEtBQUssVUFBVSxDQUFDLElBQUk7QUFDakQsYUFBSyxhQUFhLFVBQVUsR0FBRyxVQUFVLElBQUk7QUFDN0MsYUFBSyxhQUFhLGFBQWEsS0FBSyxPQUFPLEtBQUssT0FBTyxNQUFNO0FBQUEsTUFDL0Q7QUFHQSxZQUFNLE9BQU8sS0FBSyxZQUFZO0FBQzlCLFlBQU0sU0FBUyxLQUFLLFlBQVksaUJBQzVCLFdBQ0EsS0FBSyxZQUFZLGFBQ2YsV0FDQTtBQUNOLFlBQU0sTUFBTSxLQUFLLFFBQVEsS0FBSyxJQUFJLElBQUksSUFBSTtBQUMxQyxZQUFNLE1BQU0sS0FBSyxRQUFRLEtBQUssSUFBSSxJQUFJLElBQUk7QUFDMUMsWUFBTSxNQUFNLEtBQUssUUFBUSxLQUFLLElBQUksSUFBSSxLQUFLLEtBQUssS0FBSyxZQUFZLFdBQVc7QUFDNUUsWUFBTSxNQUFNLEtBQUssUUFBUSxLQUFLLElBQUksSUFBSSxLQUFLLEtBQUssS0FBSyxZQUFZLFdBQVc7QUFDNUUsV0FBSyxhQUFhLFVBQVUsS0FBSyxRQUFRLEdBQUc7QUFDNUMsV0FBSyxhQUFhLFlBQVksS0FBSyxLQUFLLEtBQUssR0FBRztBQUVoRCxXQUFLLGFBQWE7QUFBQSxRQUNoQjtBQUFBLFFBQ0E7QUFBQSxRQUNBLE1BQU0sS0FBSyxJQUFJLE9BQU8sR0FBRyxJQUFJO0FBQUEsUUFDN0IsTUFBTSxLQUFLLElBQUksT0FBTyxHQUFHLElBQUk7QUFBQSxNQUMvQjtBQUNBLFdBQUssYUFBYTtBQUFBLFFBQ2hCO0FBQUEsUUFDQTtBQUFBLFFBQ0EsTUFBTSxLQUFLLElBQUksT0FBTyxHQUFHLElBQUk7QUFBQSxRQUM3QixNQUFNLEtBQUssSUFBSSxPQUFPLEdBQUcsSUFBSTtBQUFBLE1BQy9CO0FBR0EsWUFBTSxVQUFVLEtBQUssTUFBTSxTQUFTLElBQUksS0FBSyxLQUFLLE9BQU8sU0FBUyxJQUFJLEtBQUssS0FBSyxLQUFLO0FBQ3JGLFlBQU0sS0FBSyxLQUFLLFFBQVEsS0FBSyxJQUFJLE9BQU8sSUFBSTtBQUM1QyxZQUFNLEtBQUssS0FBSyxRQUFRLEtBQUssSUFBSSxPQUFPLElBQUk7QUFDNUMsV0FBSyxhQUFhLFVBQVUsVUFBVSxLQUFLLG9CQUFvQixJQUFJLE9BQU8sSUFBSTtBQUM5RSxXQUFLLGFBQWEsV0FBVyxJQUFJLElBQUksR0FBRztBQUFBLElBQzFDO0FBQUEsSUFFUSxrQkFBd0I7QUFDOUIsV0FBSyxjQUFjLENBQUM7QUFDcEIsZUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDNUIsYUFBSyxZQUFZLEtBQUs7QUFBQSxVQUNwQixHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsVUFDbkIsR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLFVBQ25CLE1BQU0sS0FBSyxPQUFPLElBQUk7QUFBQSxVQUN0QixTQUFTLE1BQU0sS0FBSyxPQUFPLElBQUk7QUFBQSxRQUNqQyxDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUFrQixJQUFrQjtBQUMxQyxVQUFJLENBQUMsS0FBSyxhQUFjO0FBQ3hCLFdBQUssYUFBYSxNQUFNO0FBRXhCLFlBQU0sTUFBTSxLQUFLLFFBQVE7QUFDekIsWUFBTSxPQUFPLElBQUk7QUFDakIsWUFBTSxNQUFNO0FBRVosaUJBQVcsS0FBSyxLQUFLLGFBQWE7QUFDaEMsVUFBRSxRQUFRO0FBQ1YsWUFDRSxFQUFFLFFBQVEsRUFBRSxXQUNaLEVBQUUsSUFBSSxLQUFLLElBQUksT0FDZixFQUFFLElBQUksS0FBSyxRQUFRLE9BQ25CLEVBQUUsSUFBSSxLQUFLLElBQUksT0FDZixFQUFFLElBQUksS0FBSyxTQUFTLEtBQ3BCO0FBQ0EsWUFBRSxJQUFJLEtBQUssSUFBSSxNQUFNLE1BQU0sS0FBSyxPQUFPLEtBQUssS0FBSyxRQUFRO0FBQ3pELFlBQUUsSUFBSSxLQUFLLElBQUksTUFBTSxNQUFNLEtBQUssT0FBTyxLQUFLLEtBQUssU0FBUztBQUMxRCxZQUFFLE9BQU87QUFDVCxZQUFFLFVBQVUsTUFBTSxLQUFLLE9BQU8sSUFBSTtBQUFBLFFBQ3BDO0FBRUEsY0FBTSxJQUFJLFdBQVcsRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUM3QixjQUFNLE1BQU0sS0FBSyxFQUFFLFdBQVc7QUFDOUIsY0FBTSxLQUFLLEVBQUUsSUFBSSxLQUFLLElBQUksRUFBRSxLQUFLLElBQUksTUFBTTtBQUMzQyxjQUFNLEtBQUssRUFBRSxJQUFJLEtBQUssSUFBSSxFQUFFLEtBQUssSUFBSSxNQUFNO0FBRTNDLGNBQU0sT0FBTyxLQUFLLElBQUssRUFBRSxPQUFPLEVBQUUsVUFBVyxLQUFLLEVBQUU7QUFDcEQsY0FBTSxNQUFNLEtBQUssRUFBRSxXQUFXO0FBQzlCLGNBQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxFQUFFLEtBQUssSUFBSTtBQUNwQyxjQUFNLEtBQUssS0FBSyxLQUFLLElBQUksRUFBRSxLQUFLLElBQUk7QUFFcEMsY0FBTSxRQUFRLEVBQUUsaUJBQWlCLFdBQVcsRUFBRSxhQUFhLFdBQVc7QUFDdEUsY0FBTSxRQUFRLFFBQVEsRUFBRSxhQUFhLE9BQU87QUFFNUMsYUFBSyxhQUFhLFVBQVUsRUFBRSxhQUFhLE1BQU0sS0FBSyxPQUFPLEtBQUs7QUFDbEUsYUFBSyxhQUFhLFlBQVksSUFBSSxJQUFJLElBQUksRUFBRTtBQUc1QyxZQUFJLENBQUMsRUFBRSxZQUFZO0FBQ2pCLGVBQUssYUFBYTtBQUFBLFlBQ2hCO0FBQUEsWUFDQTtBQUFBLFlBQ0EsS0FBSyxLQUFLLElBQUksRUFBRSxRQUFRLElBQUksSUFBSTtBQUFBLFlBQ2hDLEtBQUssS0FBSyxJQUFJLEVBQUUsUUFBUSxJQUFJLElBQUk7QUFBQSxVQUNsQztBQUNBLGVBQUssYUFBYTtBQUFBLFlBQ2hCO0FBQUEsWUFDQTtBQUFBLFlBQ0EsS0FBSyxLQUFLLElBQUksRUFBRSxRQUFRLElBQUksSUFBSTtBQUFBLFlBQ2hDLEtBQUssS0FBSyxJQUFJLEVBQUUsUUFBUSxJQUFJLElBQUk7QUFBQSxVQUNsQztBQUFBLFFBQ0Y7QUFFQSxVQUFFLElBQUk7QUFDTixVQUFFLElBQUk7QUFBQSxNQUNSO0FBQUEsSUFDRjtBQUFBLElBRVEsZ0JBQXNCO0FBQzVCLFVBQUksQ0FBQyxLQUFLLGdCQUFpQjtBQUMzQixXQUFLLGdCQUFnQixNQUFNO0FBQzNCLFVBQUksS0FBSyxXQUFXLFVBQVc7QUFHL0IsWUFBTSxLQUFLLEtBQUssTUFBTTtBQUN0QixZQUFNLEtBQUssS0FBSyxNQUFNO0FBQ3RCLFVBQUksS0FBSyxJQUFLO0FBRWQsWUFBTSxPQUFPLEtBQUssTUFBTSxLQUFLO0FBQzdCLFlBQU0sT0FBTyxLQUFLLE1BQU0sUUFBUSxlQUFlLFlBQVk7QUFDM0QsWUFBTSxLQUFLLEtBQUssT0FBTztBQUN2QixZQUFNLEtBQUssS0FBSyxNQUFNLEtBQUs7QUFHM0IsV0FBSyxnQkFBZ0IsVUFBVSxVQUFVLElBQUk7QUFDN0MsV0FBSyxnQkFBZ0IsZ0JBQWdCLEtBQUssR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLE9BQU8sR0FBRyxDQUFDO0FBQzFFLFdBQUssZ0JBQWdCLFVBQVUsR0FBRyxTQUFVLElBQUk7QUFDaEQsV0FBSyxnQkFBZ0Isa0JBQWtCLEtBQUssR0FBRyxLQUFLLEdBQUcsT0FBTyxHQUFHLE9BQU8sR0FBRyxDQUFDO0FBRTVFLFlBQU0sS0FBSyxPQUFPO0FBQ2xCLFlBQU0sS0FBSyxPQUFPO0FBR2xCLFdBQUssZ0JBQWdCLFVBQVUsVUFBVSxJQUFJO0FBQzdDLGlCQUFXLFFBQVEsZUFBZTtBQUNoQyxhQUFLLGdCQUFnQixVQUFVO0FBQy9CLGFBQUssT0FBTyxRQUFRLENBQUMsR0FBRyxRQUFRO0FBQzlCLGdCQUFNLEtBQUssS0FBSyxFQUFFLElBQUk7QUFDdEIsZ0JBQU0sS0FBSyxLQUFLLEVBQUUsSUFBSTtBQUN0QixjQUFJLFFBQVEsRUFBRyxNQUFLLGdCQUFnQixPQUFPLElBQUksRUFBRTtBQUFBLGNBQzVDLE1BQUssZ0JBQWdCLE9BQU8sSUFBSSxFQUFFO0FBQUEsUUFDekMsQ0FBQztBQUNELGFBQUssZ0JBQWdCLFVBQVU7QUFDL0IsYUFBSyxnQkFBZ0IsU0FBUztBQUFBLE1BQ2hDO0FBR0EsV0FBSyxnQkFBZ0IsVUFBVSxTQUFVLEdBQUc7QUFDNUMsaUJBQVcsUUFBUSxPQUFPO0FBQ3hCLGFBQUssZ0JBQWdCLFdBQVcsS0FBSyxLQUFLLElBQUksSUFBSSxLQUFLLEtBQUssSUFBSSxJQUFJLEdBQUc7QUFBQSxNQUN6RTtBQUdBLFdBQUssZ0JBQWdCLFVBQVUsVUFBVSxDQUFDO0FBQzFDLFdBQUssZ0JBQWdCLFdBQVcsTUFBTSxTQUFTLElBQUksTUFBTSxJQUFJLE1BQU0sU0FBUyxJQUFJLE1BQU0sSUFBSSxHQUFHO0FBRzdGLFdBQUssZ0JBQWdCLFVBQVUsVUFBVSxDQUFDO0FBQzFDLFdBQUssZ0JBQWdCLFVBQVUsS0FBSyxTQUFVLENBQUM7QUFDL0MsV0FBSyxnQkFBZ0IsV0FBVyxLQUFLLEtBQUssUUFBUSxJQUFJLEtBQUssS0FBSyxRQUFRLElBQUksR0FBRztBQUMvRSxXQUFLLGdCQUFnQixhQUFhLEtBQUssS0FBSyxRQUFRLElBQUksS0FBSyxLQUFLLFFBQVEsSUFBSSxHQUFHO0FBQUEsSUFDbkY7QUFBQSxFQUNGOzs7QUdoMkJPLE1BQU0sZUFBTixNQUFtQjtBQUFBLElBQ2hCO0FBQUEsSUFDQTtBQUFBO0FBQUEsSUFHQSxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELGVBQWUsU0FBUyxlQUFlLG1CQUFtQjtBQUFBLElBQzFELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUE7QUFBQSxJQUdsRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsa0JBQWtCLFNBQVMsZUFBZSxtQkFBbUI7QUFBQTtBQUFBLElBRzdELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsSUFDMUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLFNBQVMsU0FBUyxlQUFlLFNBQVM7QUFBQSxJQUMxQyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUE7QUFBQSxJQUc5QyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxZQUFZLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDakQsYUFBYSxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ25ELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBO0FBQUEsSUFHNUMsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3ZELGlCQUFpQixTQUFTLGVBQWUsa0JBQWtCO0FBQUE7QUFBQSxJQUczRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxjQUFjLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDckQsZUFBZSxTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDdkQsYUFBYSxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ25ELGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBO0FBQUEsSUFHdkQsU0FBUyxTQUFTLGVBQWUsU0FBUztBQUFBLElBQzFDLFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQTtBQUFBLElBR2xELFlBQVk7QUFBQSxJQUNaLGFBQWE7QUFBQSxJQUNiLHFCQUFxQjtBQUFBLElBQ3JCLGtCQUFrQjtBQUFBLElBQ2xCLGlCQUFpQjtBQUFBLElBQ2pCLFlBQVksRUFBRSxJQUFJLE9BQU8sTUFBTSxNQUFNO0FBQUEsSUFFckMsV0FBVztBQUFBLElBQ1gsZUFBOEI7QUFBQSxJQUM5QixhQUFhO0FBQUEsSUFFckIsWUFBWSxPQUFvQixPQUFvQjtBQUNsRCxXQUFLLFFBQVE7QUFDYixXQUFLLFFBQVE7QUFDYixXQUFLLFdBQVc7QUFBQSxJQUNsQjtBQUFBLElBRU8sY0FBYyxXQUFtQixVQUErQjtBQUNyRSxXQUFLLGFBQWE7QUFDbEIsV0FBSyxTQUFTLFdBQVc7QUFDekIsV0FBSyxTQUFTLGNBQWM7QUFDNUIsV0FBSyxnQkFBZ0IsV0FBVyxRQUFRO0FBQUEsSUFDMUM7QUFBQSxJQUVRLGdCQUFnQixXQUFtQixVQUErQjtBQUN4RSxVQUFJLFlBQVksR0FBRztBQUNqQixjQUFNLFVBQVUsYUFBYSxPQUFPLGtCQUFlLFFBQVEsVUFBVTtBQUNyRSxhQUFLLGdCQUFnQixjQUFjLHNCQUFzQixTQUFTLEdBQUcsT0FBTztBQUM1RSxhQUFLLGdCQUFnQixVQUFVLE9BQU8sUUFBUTtBQUFBLE1BQ2hELE9BQU87QUFDTCxhQUFLLGdCQUFnQixVQUFVLElBQUksUUFBUTtBQUFBLE1BQzdDO0FBQUEsSUFDRjtBQUFBLElBRVEsYUFBbUI7QUFFekIsV0FBSyxTQUFTLGlCQUFpQixTQUFTLE1BQU07QUFDNUMsWUFBSSxDQUFDLEtBQUssV0FBWTtBQUN0QixhQUFLLGtCQUFrQjtBQUFBLE1BQ3pCLENBQUM7QUFHRCxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTTtBQUM5QyxhQUFLLE1BQU0sUUFBUSxTQUFTO0FBQzVCLGFBQUssa0JBQWtCO0FBQUEsTUFDekIsQ0FBQztBQUdELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGNBQU0sUUFBUSxLQUFLLE1BQU0sV0FBVztBQUNwQyxhQUFLLFFBQVEsY0FBYyxRQUFRLGNBQU87QUFBQSxNQUM1QyxDQUFDO0FBR0QsV0FBSyxlQUFlLEtBQUssU0FBUyxNQUFNO0FBQ3hDLFdBQUssZUFBZSxLQUFLLFNBQVMsT0FBTztBQUN6QyxXQUFLLGVBQWUsS0FBSyxXQUFXLFFBQVE7QUFDNUMsV0FBSyxlQUFlLEtBQUssWUFBWSxTQUFTO0FBRzlDLFdBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2hELFlBQUksS0FBSyxNQUFNLFdBQVcsYUFBYSxDQUFDLEtBQUssYUFBYSxDQUFDLEtBQUssVUFBVTtBQUN4RSxlQUFLLGNBQWM7QUFBQSxRQUNyQjtBQUFBLE1BQ0YsQ0FBQztBQUdELFdBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2hELFlBQUksS0FBSyxNQUFNLFdBQVcsV0FBVztBQUNuQyxjQUFJLENBQUMsS0FBSyxNQUFNLG1CQUFtQixHQUFHO0FBQ3BDLGlCQUFLLFVBQVUsNENBQTRDO0FBQUEsVUFDN0Q7QUFBQSxRQUNGO0FBQUEsTUFDRixDQUFDO0FBR0QsV0FBSyxRQUFRLGlCQUFpQixTQUFTLE1BQU07QUFDM0MsY0FBTSxPQUFPLEtBQUssTUFBTSxlQUFlO0FBQ3ZDLFlBQUksS0FBSyxjQUFjLENBQUMsS0FBSyxZQUFZLENBQUMsS0FBSyxXQUFXO0FBQ3hELGVBQUssU0FBUyxLQUFLLFVBQVU7QUFBQSxRQUMvQjtBQUFBLE1BQ0YsQ0FBQztBQUdELFdBQUssWUFBWSxpQkFBaUIsU0FBUyxNQUFNO0FBQy9DLGFBQUssa0JBQWtCLFdBQVcsS0FBSyxZQUFZLEtBQUs7QUFBQSxNQUMxRCxDQUFDO0FBQ0QsV0FBSyxhQUFhLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxjQUFjLENBQUM7QUFDdEUsV0FBSyxlQUFlLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxlQUFlLENBQUM7QUFHekUsV0FBSyxZQUFZLGlCQUFpQixTQUFTLE1BQU07QUFDL0MsWUFBSSxLQUFLLE1BQU0sY0FBYyxPQUFPLEVBQUcsTUFBSyxpQkFBaUI7QUFBQSxNQUMvRCxDQUFDO0FBQ0QsV0FBSyxhQUFhLGlCQUFpQixTQUFTLE1BQU07QUFDaEQsWUFBSSxLQUFLLE1BQU0sY0FBYyxRQUFRLEVBQUcsTUFBSyxpQkFBaUI7QUFBQSxNQUNoRSxDQUFDO0FBQ0QsV0FBSyxXQUFXLGlCQUFpQixTQUFTLE1BQU07QUFDOUMsWUFBSSxLQUFLLE1BQU0sY0FBYyxNQUFNLEVBQUcsTUFBSyxpQkFBaUI7QUFBQSxNQUM5RCxDQUFDO0FBQ0QsV0FBSyxhQUFhLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxVQUFVLENBQUM7QUFHbEUsYUFBTyxpQkFBaUIsV0FBVyxDQUFDLE1BQU07QUFDeEMsWUFBSSxLQUFLLFdBQVc7QUFDbEIsY0FBSSxFQUFFLFNBQVMsVUFBVSxFQUFFLFNBQVMsYUFBYSxFQUFFLFNBQVMsVUFBVSxFQUFFLFNBQVMsYUFBYTtBQUM1RixpQkFBSyxVQUFVLEtBQUs7QUFBQSxVQUN0QjtBQUNBLGNBQUksRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTLGVBQWUsRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTLGNBQWM7QUFDL0YsaUJBQUssVUFBVSxPQUFPO0FBQUEsVUFDeEI7QUFDQSxjQUFJLEVBQUUsU0FBUyxXQUFXLEVBQUUsU0FBUyxTQUFTO0FBQzVDLGNBQUUsZUFBZTtBQUNqQixpQkFBSyxjQUFjO0FBQUEsVUFDckI7QUFDQSxjQUFJLEVBQUUsU0FBUyxVQUFVO0FBQ3ZCLGlCQUFLLGVBQWU7QUFBQSxVQUN0QjtBQUNBO0FBQUEsUUFDRjtBQUVBLFlBQUksS0FBSyxVQUFVO0FBQ2pCLGNBQUksRUFBRSxTQUFTLFlBQVksRUFBRSxTQUFTLFFBQVE7QUFDNUMsaUJBQUssVUFBVTtBQUFBLFVBQ2pCO0FBQ0E7QUFBQSxRQUNGO0FBRUEsWUFBSSxLQUFLLE1BQU0sV0FBVyxXQUFXLEtBQUssZUFBZSxFQUFFLFNBQVMsV0FBVyxFQUFFLFNBQVMsVUFBVTtBQUNsRyxZQUFFLGVBQWU7QUFDakIsZUFBSyxrQkFBa0I7QUFBQSxRQUN6QixZQUFZLEtBQUssTUFBTSxXQUFXLGNBQWMsS0FBSyxNQUFNLFdBQVcsZUFBZSxFQUFFLFNBQVMsV0FBVyxFQUFFLFNBQVMsVUFBVTtBQUM5SCxZQUFFLGVBQWU7QUFDakIsZUFBSyxrQkFBa0I7QUFBQSxRQUN6QjtBQUFBLE1BQ0YsQ0FBQztBQUVELGFBQU8saUJBQWlCLFNBQVMsQ0FBQyxNQUFNO0FBQ3RDLFlBQUksRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTLGFBQWEsRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTLGFBQWE7QUFDNUYsZUFBSyxVQUFVLEtBQUs7QUFBQSxRQUN0QjtBQUNBLFlBQUksRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTLGVBQWUsRUFBRSxTQUFTLFVBQVUsRUFBRSxTQUFTLGNBQWM7QUFDL0YsZUFBSyxVQUFVLE9BQU87QUFBQSxRQUN4QjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLGVBQWUsS0FBd0IsS0FBb0Q7QUFDakcsWUFBTSxPQUFPLENBQUMsTUFBYTtBQUN6QixVQUFFLGVBQWU7QUFDakIsYUFBSyxNQUFNLFVBQVUsR0FBRyxJQUFJO0FBQzVCLFlBQUksVUFBVSxJQUFJLFNBQVM7QUFBQSxNQUM3QjtBQUNBLFlBQU0sS0FBSyxNQUFNO0FBQ2YsYUFBSyxNQUFNLFVBQVUsR0FBRyxJQUFJO0FBQzVCLFlBQUksVUFBVSxPQUFPLFNBQVM7QUFBQSxNQUNoQztBQUNBLFVBQUksaUJBQWlCLGVBQWUsSUFBSTtBQUN4QyxVQUFJLGlCQUFpQixhQUFhLEVBQUU7QUFDcEMsVUFBSSxpQkFBaUIsZ0JBQWdCLEVBQUU7QUFDdkMsVUFBSSxpQkFBaUIsaUJBQWlCLEVBQUU7QUFBQSxJQUMxQztBQUFBLElBRU8sb0JBQTBCO0FBQy9CLFdBQUssS0FBSyxNQUFNLGtCQUFrQjtBQUNsQyxXQUFLLE1BQU0sUUFBUSxTQUFTO0FBQzVCLFdBQUssYUFBYSxVQUFVLElBQUksUUFBUTtBQUN4QyxXQUFLLFdBQVcsVUFBVSxJQUFJLFFBQVE7QUFDdEMsV0FBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDLFdBQUssWUFBWSxVQUFVLElBQUksUUFBUTtBQUN2QyxXQUFLLFdBQVcsVUFBVSxPQUFPLFFBQVE7QUFDekMsV0FBSyxZQUFZO0FBQ2pCLFdBQUssV0FBVztBQUNoQixXQUFLLE1BQU0sWUFBWTtBQUFBLElBQ3pCO0FBQUEsSUFFTyxVQUFVLE1BQXlCO0FBQ3hDLFdBQUssU0FBUyxNQUFNLFFBQVEsR0FBRyxLQUFLLEtBQUs7QUFDekMsV0FBSyxVQUFVLE1BQU0sUUFBUSxHQUFHLEtBQUssTUFBTTtBQUMzQyxXQUFLLFVBQVUsTUFBTSxRQUFRLEdBQUcsS0FBSyxNQUFNO0FBQzNDLFdBQUssUUFBUSxNQUFNLFFBQVEsR0FBRyxLQUFLLElBQUk7QUFFdkMsV0FBSyxTQUFTLGNBQWMsT0FBTyxLQUFLLEtBQUs7QUFDN0MsV0FBSyxVQUFVLGNBQWMsT0FBTyxLQUFLLE1BQU07QUFDL0MsV0FBSyxVQUFVLGNBQWMsT0FBTyxLQUFLLE1BQU07QUFDL0MsV0FBSyxRQUFRLGNBQWMsT0FBTyxLQUFLLElBQUk7QUFDM0MsV0FBSyxRQUFRLGNBQWMsT0FBTyxLQUFLLElBQUk7QUFDM0MsV0FBSyxPQUFPLGNBQWMsT0FBTyxLQUFLLEdBQUc7QUFFekMsV0FBSyxVQUFVLFVBQVUsT0FBTyxVQUFVLEtBQUssUUFBUSxFQUFFO0FBQ3pELFdBQUssV0FBVyxVQUFVLE9BQU8sVUFBVSxLQUFLLFNBQVMsRUFBRTtBQUMzRCxXQUFLLFdBQVcsVUFBVSxPQUFPLFVBQVUsS0FBSyxTQUFTLEVBQUU7QUFDM0QsV0FBSyxTQUFTLFVBQVUsT0FBTyxVQUFVLEtBQUssT0FBTyxFQUFFO0FBRXZELFVBQUksS0FBSyxnQkFBZ0I7QUFDdkIsYUFBSyxPQUFPLGNBQWMsZUFBZSxLQUFLLFdBQVc7QUFDekQsYUFBSyxRQUFRLFVBQVUsSUFBSSxRQUFRO0FBQ25DLGFBQUssUUFBUSxVQUFVLE9BQU8sV0FBVztBQUN6QyxhQUFLLGFBQWEsVUFBVSxPQUFPLE9BQU87QUFBQSxNQUM1QyxPQUFPO0FBQ0wsY0FBTSxTQUFTLEtBQUssTUFBTSxLQUFLLGNBQWMsQ0FBQyxJQUFJO0FBQ2xELGFBQUssT0FBTyxjQUFjLElBQUksS0FBSyxJQUFJLE1BQU0sQ0FBQyxPQUFJLFVBQVUsSUFBSSxNQUFNLEdBQUc7QUFDekUsYUFBSyxRQUFRLFVBQVUsSUFBSSxXQUFXO0FBQ3RDLGFBQUssUUFBUSxVQUFVLE9BQU8sUUFBUTtBQUN0QyxhQUFLLGFBQWEsVUFBVSxJQUFJLE9BQU87QUFBQSxNQUN6QztBQUVBLFdBQUssUUFBUSxjQUFjLEtBQUs7QUFDaEMsV0FBSyxTQUFTLGNBQWMsR0FBRyxLQUFLLFdBQVcsUUFBUSxDQUFDLENBQUM7QUFDekQsV0FBSyxRQUFRLGNBQWMsS0FBSztBQUNoQyxXQUFLLFFBQVEsWUFBWTtBQUN6QixVQUFJLEtBQUssbUJBQW1CLFVBQVcsTUFBSyxRQUFRLFVBQVUsSUFBSSxNQUFNO0FBQ3hFLFVBQUksS0FBSyxtQkFBbUIsYUFBYSxLQUFLLG1CQUFtQixXQUFZLE1BQUssUUFBUSxVQUFVLElBQUksS0FBSztBQUc3RyxZQUFNLGVBQWUsS0FBSyxTQUFTLE1BQU0sS0FBSyxTQUFTLE9BQU8sS0FBSyxRQUFRO0FBQzNFLFdBQUssYUFBYSxVQUFVLE9BQU8sVUFBVSxXQUFXO0FBQ3hELFdBQUssYUFBYSxXQUFXLEtBQUssT0FBTztBQUd6QyxVQUFJLEtBQUssWUFBWTtBQUNuQixhQUFLLFFBQVEsVUFBVSxPQUFPLFFBQVE7QUFDdEMsYUFBSyxRQUFRLGNBQWMsZ0JBQVcsS0FBSyxXQUFXLEtBQUssTUFBTSxHQUFHLEVBQUUsQ0FBQyxDQUFDO0FBQUEsTUFDMUUsT0FBTztBQUNMLGFBQUssUUFBUSxVQUFVLElBQUksUUFBUTtBQUFBLE1BQ3JDO0FBQUEsSUFDRjtBQUFBLElBRU8sVUFBVSxLQUFtQjtBQUNsQyxXQUFLLFNBQVMsY0FBYztBQUM1QixXQUFLLFNBQVMsVUFBVSxPQUFPLFFBQVE7QUFDdkMsVUFBSSxLQUFLLGlCQUFpQixLQUFNLFFBQU8sYUFBYSxLQUFLLFlBQVk7QUFDckUsV0FBSyxlQUFlLE9BQU8sV0FBVyxNQUFNO0FBQzFDLGFBQUssU0FBUyxVQUFVLElBQUksUUFBUTtBQUFBLE1BQ3RDLEdBQUcsSUFBSTtBQUFBLElBQ1Q7QUFBQSxJQUVPLGdCQUFzQjtBQUMzQixVQUFJLEtBQUssYUFBYSxLQUFLLFlBQVksS0FBSyxNQUFNLFdBQVcsVUFBVztBQUN4RSxXQUFLLFlBQVk7QUFDakIsV0FBSyxNQUFNLGVBQWUsSUFBSTtBQUM5QixXQUFLLE1BQU0sUUFBUSxnQkFBZ0I7QUFHbkMsV0FBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDLFdBQUssU0FBUyxVQUFVLElBQUksUUFBUTtBQUdwQyxZQUFNLE9BQU8sS0FBSyxNQUFNLGVBQWU7QUFDdkMsV0FBSyxxQkFBcUIsS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLElBQUksQ0FBQyxLQUFLLGNBQWMsT0FBTyxDQUFDLENBQUM7QUFDbEYsV0FBSyxrQkFBa0IsS0FBSyxxQkFBcUIsSUFBSSxNQUFNO0FBQzNELFdBQUssWUFBWSxRQUFRLE9BQU8sS0FBSyxNQUFNLEtBQUssZUFBZSxDQUFDO0FBQ2hFLFdBQUssaUJBQWlCO0FBRXRCLFdBQUssYUFBYSxVQUFVLE9BQU8sUUFBUTtBQUMzQyxXQUFLLGNBQWM7QUFBQSxJQUNyQjtBQUFBLElBRVEsZ0JBQWdCLE1BQVk7QUFDbEMsVUFBSSxDQUFDLEtBQUssVUFBVztBQUNyQixXQUFLLGtCQUFrQjtBQUV2QixVQUFJLEtBQUssVUFBVSxHQUFJLE1BQUssa0JBQWtCLEtBQUssSUFBSSxLQUFLLEtBQUssa0JBQWtCLEdBQUc7QUFDdEYsVUFBSSxLQUFLLFVBQVUsS0FBTSxNQUFLLGtCQUFrQixLQUFLLElBQUksSUFBSSxLQUFLLGtCQUFrQixHQUFHO0FBQ3ZGLFdBQUssWUFBWSxRQUFRLE9BQU8sS0FBSyxnQkFBZ0IsUUFBUSxDQUFDLENBQUM7QUFHL0QsWUFBTSxVQUFVLEtBQUssSUFBSSxLQUFLLGNBQWMsSUFBSTtBQUNoRCxZQUFNLG9CQUFvQixLQUFLLHFCQUFxQixVQUFVO0FBRTlELFdBQUssYUFBYSxNQUFNLFlBQVksVUFBVSxRQUFRLFFBQVEsQ0FBQyxDQUFDO0FBQ2hFLFdBQUssWUFBWSxNQUFNLFlBQVksVUFBVSxrQkFBa0IsUUFBUSxDQUFDLENBQUM7QUFDekUsV0FBSyxhQUFhLE1BQU0sWUFBWSxVQUFVLEtBQUssZ0JBQWdCLFFBQVEsQ0FBQyxDQUFDO0FBRTdFLFdBQUssYUFBYSxPQUFPLHNCQUFzQixLQUFLLGFBQWE7QUFBQSxJQUNuRTtBQUFBLElBRVEsZ0JBQXNCO0FBQzVCLFVBQUksQ0FBQyxLQUFLLFVBQVc7QUFDckIsWUFBTSxVQUFVLEtBQUssSUFBSSxLQUFLLGNBQWMsSUFBSTtBQUNoRCxZQUFNLG9CQUFvQixLQUFLLHFCQUFxQixVQUFVO0FBQzlELFlBQU0sT0FBTyxLQUFLLElBQUksS0FBSyxrQkFBa0IsaUJBQWlCO0FBQzlELFlBQU0sV0FBVyxLQUFLLElBQUksR0FBRyxJQUFJLE9BQU8sRUFBRTtBQUUxQyxZQUFNLE1BQU0sS0FBSyxNQUFNLHVCQUF1QixRQUFRO0FBQ3RELFdBQUssZUFBZTtBQUNwQixZQUFNLFFBQVEsSUFBSSxVQUFVLDJCQUEyQjtBQUN2RCxXQUFLLFVBQVUsR0FBRyxLQUFLLElBQUksZUFBZSxJQUFJLE1BQU0sQ0FBQyxnQ0FBMkI7QUFBQSxJQUNsRjtBQUFBLElBRVEsaUJBQXVCO0FBQzdCLFdBQUssWUFBWTtBQUNqQixhQUFPLHFCQUFxQixLQUFLLFVBQVU7QUFDM0MsV0FBSyxVQUFVLEtBQUs7QUFDcEIsV0FBSyxVQUFVLE9BQU87QUFDdEIsV0FBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDLFVBQUksS0FBSyxNQUFNLFdBQVcsV0FBVztBQUNuQyxhQUFLLFdBQVcsVUFBVSxPQUFPLFFBQVE7QUFBQSxNQUMzQztBQUNBLFdBQUssTUFBTSxlQUFlLEtBQUs7QUFBQSxJQUNqQztBQUFBLElBRU8sU0FBUyxNQUFxQjtBQUNuQyxVQUFJLEtBQUssWUFBWSxLQUFLLGFBQWEsS0FBSyxNQUFNLFdBQVcsVUFBVztBQUN4RSxXQUFLLFdBQVc7QUFDaEIsV0FBSyxNQUFNLGVBQWUsSUFBSTtBQUM5QixXQUFLLE1BQU0sUUFBUSxTQUFTO0FBQzVCLFdBQUssV0FBVyxVQUFVLElBQUksUUFBUTtBQUN0QyxXQUFLLFNBQVMsVUFBVSxJQUFJLFFBQVE7QUFDcEMsV0FBSyxTQUFTLGNBQWMsS0FBSztBQUNqQyxXQUFLLFNBQVMsY0FBYyxLQUFLO0FBQ2pDLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssWUFBWSxVQUFVLE9BQU8sUUFBUTtBQUFBLElBQzVDO0FBQUEsSUFFUSxtQkFBeUI7QUFDL0IsWUFBTSxPQUFPLEtBQUssTUFBTSxlQUFlO0FBQ3ZDLFdBQUssU0FBUyxjQUFjLE9BQU8sS0FBSyxJQUFJO0FBQzVDLFdBQUssWUFBWSxXQUFXLEtBQUssT0FBTyxNQUFNLEtBQUssU0FBUztBQUM1RCxXQUFLLGFBQWEsV0FBVyxLQUFLLE9BQU8sTUFBTyxLQUFLLFVBQVUsT0FBTyxLQUFLLFVBQVU7QUFDckYsV0FBSyxXQUFXLFdBQVcsS0FBSyxPQUFPLE1BQU0sS0FBSyxRQUFRO0FBQUEsSUFDNUQ7QUFBQSxJQUVRLFlBQWtCO0FBQ3hCLFdBQUssV0FBVztBQUNoQixXQUFLLFlBQVksVUFBVSxJQUFJLFFBQVE7QUFDdkMsVUFBSSxLQUFLLE1BQU0sV0FBVyxXQUFXO0FBQ25DLGFBQUssV0FBVyxVQUFVLE9BQU8sUUFBUTtBQUFBLE1BQzNDO0FBQ0EsV0FBSyxNQUFNLGVBQWUsS0FBSztBQUMvQixXQUFLLE1BQU0sUUFBUSxTQUFTO0FBQUEsSUFDOUI7QUFBQSxJQUVPLGNBQWMsU0FBa0IsTUFBeUI7QUFDOUQsV0FBSyxZQUFZO0FBQ2pCLFdBQUssV0FBVztBQUNoQixhQUFPLHFCQUFxQixLQUFLLFVBQVU7QUFDM0MsV0FBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDLFdBQUssWUFBWSxVQUFVLElBQUksUUFBUTtBQUN2QyxXQUFLLFdBQVcsVUFBVSxJQUFJLFFBQVE7QUFFdEMsV0FBSyxPQUFPLGNBQWMsVUFBVSw2QkFBMEI7QUFDOUQsV0FBSyxTQUFTLGNBQWMsVUFBVSwrQkFBK0I7QUFDckUsV0FBSyxVQUFVLGNBQWMsS0FBSztBQUVsQyxXQUFLLFNBQVMsWUFBWTtBQUFBLG9GQUNzRCxLQUFLLEdBQUc7QUFBQSxvRkFDUixLQUFLLEtBQUs7QUFBQSw0RkFDRixLQUFLLGNBQWM7QUFBQSxtRkFDNUIsS0FBSyxTQUFTO0FBQUE7QUFHN0YsV0FBSyxXQUFXLFVBQVUsT0FBTyxRQUFRO0FBQUEsSUFDM0M7QUFBQSxFQUNGOzs7QVB4YUEsTUFBTSxXQUFXO0FBQ2pCLE1BQU0saUJBQTZCO0FBQUEsSUFDakMsZUFBZTtBQUFBLElBQ2YsV0FBVztBQUFBLElBQ1gsVUFBVTtBQUFBLElBQ1YsV0FBVztBQUFBLEVBQ2I7QUFNQSxXQUFTLCtCQUErQixNQUF5QjtBQUMvRCxVQUFNLFFBQVMsS0FBSyxVQUNoQjtBQUNKLFVBQU0sWUFBWSxPQUFPLFVBQVUscUJBQXFCO0FBR3hELFVBQU0sV0FBVyxPQUFPLFVBQVUsb0JBQW9CO0FBY3RELFFBQUksQ0FBQyxhQUFhLENBQUMsWUFBWSxTQUFTLGlCQUFrQjtBQUMxRCxhQUFTLG1CQUFtQjtBQUM1QixVQUFNLFVBQVUsU0FBUztBQUN6QixhQUFTLE1BQU0sU0FBVSxLQUFLLElBQUksSUFBSTtBQUNwQyxjQUFRLEtBQUssTUFBTSxLQUFLLElBQUksRUFBRTtBQUM5QixZQUFNLElBQUksS0FBSztBQUNmLFlBQU0sUUFBUSxHQUFHLFFBQVE7QUFDekIsWUFBTSxXQUNKLENBQUMsR0FBRyxhQUNKLE9BQU8sVUFBVSxlQUFBQyxRQUFPLFNBQVMsU0FBUyxVQUMxQyxPQUFPLFVBQVUsZUFBQUEsUUFBTyxTQUFTLFNBQVMsVUFDMUMsR0FBRyxPQUFPLEtBQ1YsR0FBRyxPQUFPLEtBQ1YsR0FBRyxPQUFPLEtBQ1YsR0FBRyxPQUFPO0FBQ1osZ0JBQVUsZUFBZSxZQUFZLENBQUM7QUFDdEMsVUFBSSxVQUFVO0FBQ1osY0FBTSxJQUFJLEtBQUssU0FBUztBQUN4QixVQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUNkLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQ2QsVUFBRSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7QUFDZCxVQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUFBLE1BQ2hCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxpQkFBZSxPQUFzQjtBQUVuQyxRQUFJLFNBQVMsU0FBUyxTQUFTLE1BQU0sT0FBTztBQUMxQyxVQUFJO0FBQ0YsY0FBTSxRQUFRLEtBQUs7QUFBQSxVQUNqQixTQUFTLE1BQU07QUFBQSxVQUNmLElBQUksUUFBUSxDQUFDLFlBQVksT0FBTyxXQUFXLFNBQVMsSUFBSSxDQUFDO0FBQUEsUUFDM0QsQ0FBQztBQUFBLE1BQ0gsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBRUEsVUFBTSxZQUFZLE1BQU0sVUFBc0IsVUFBVSxjQUFjO0FBQ3RFLFVBQU0sU0FBcUI7QUFBQSxNQUN6QixlQUFlO0FBQUEsTUFDZixXQUFXLE9BQU8sU0FBUyxXQUFXLFNBQVMsSUFBSSxVQUFVLFlBQVk7QUFBQSxNQUN6RSxVQUFVLE9BQU8sU0FBUyxXQUFXLFFBQVEsSUFBSSxVQUFVLFdBQVc7QUFBQSxNQUN0RSxXQUFXLE9BQU8sU0FBUyxXQUFXLFNBQVMsSUFBSSxVQUFVLFlBQVk7QUFBQSxJQUMzRTtBQUVBLFVBQU0sUUFBUSxJQUFJLFlBQVk7QUFDOUIsVUFBTSxRQUFRLElBQUksWUFBWTtBQUM5QixVQUFNLEtBQUssSUFBSSxhQUFhLE9BQU8sS0FBSztBQUV4QyxVQUFNO0FBQUEsTUFDSjtBQUFBLE1BQ0E7QUFBQSxRQUNFLFNBQVMsTUFBTTtBQUNiLGFBQUcsY0FBYyxPQUFPLFdBQVcsT0FBTyxRQUFRO0FBQUEsUUFDcEQ7QUFBQSxRQUNBLGFBQWEsQ0FBQyxTQUFTLEdBQUcsVUFBVSxJQUFJO0FBQUEsUUFDeEMsU0FBUyxDQUFDLFFBQVEsR0FBRyxVQUFVLEdBQUc7QUFBQSxRQUNsQyxpQkFBaUIsTUFBTSxHQUFHLGNBQWM7QUFBQSxRQUN4QyxZQUFZLENBQUMsU0FBUyxHQUFHLFNBQVMsSUFBSTtBQUFBLFFBQ3RDLGFBQWEsQ0FBQyxTQUFTLFNBQVM7QUFDOUIsY0FBSSxTQUFTO0FBQ1gsbUJBQU8sYUFBYTtBQUNwQixtQkFBTyxZQUFZLEtBQUssSUFBSSxPQUFPLFdBQVcsS0FBSyxLQUFLO0FBQ3hELG1CQUFPLFdBQVcsT0FBTyxhQUFhLE9BQU8sS0FBSyxNQUFNLEtBQUssSUFBSSxPQUFPLFVBQVUsS0FBSyxHQUFHO0FBQzFGLGlCQUFLLFVBQVUsVUFBVSxNQUFNO0FBQUEsVUFDakM7QUFDQSxhQUFHLGNBQWMsU0FBUyxJQUFJO0FBQUEsUUFDaEM7QUFBQSxNQUNGO0FBQUEsTUFDQSxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsSUFDVDtBQUVBLFVBQU0sT0FBTyxJQUFJLGVBQUFBLFFBQU8sS0FBSztBQUFBLE1BQzNCLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsaUJBQWlCO0FBQUEsTUFDakIsT0FBTztBQUFBLFFBQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxRQUNuQixPQUFPLE9BQU87QUFBQSxRQUNkLFFBQVEsT0FBTztBQUFBLE1BQ2pCO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLFdBQVc7QUFBQSxRQUNULFVBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxPQUFPLENBQUMsS0FBSztBQUFBLElBQ2YsQ0FBQztBQUdELFNBQUssUUFBUSxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUN2RCxRQUFFLGVBQWU7QUFDakIsWUFBTSxnQkFBZ0IsSUFBSTtBQUFBLElBQzVCLENBQUM7QUFDRCxTQUFLLFFBQVEsaUJBQWlCLHdCQUF3QixNQUFNO0FBQzFELFlBQU0sZ0JBQWdCLEtBQUs7QUFBQSxJQUM3QixDQUFDO0FBR0QsV0FBTyxPQUFPO0FBQUEsTUFDWixJQUFJLFFBQVE7QUFDVixjQUFNLE9BQU8sTUFBTSxlQUFlO0FBQ2xDLGVBQU87QUFBQSxVQUNMLFFBQVEsS0FBSyxXQUFXLFlBQVksYUFBYSxLQUFLO0FBQUEsVUFDdEQsT0FBTyxLQUFLO0FBQUEsVUFDWixPQUFPLEtBQUssS0FBSyxLQUFLLE9BQU8sRUFBRTtBQUFBLFVBQy9CLFFBQVE7QUFBQSxZQUNOLEdBQUcsS0FBSyxNQUFNLE1BQU0sS0FBSztBQUFBLFlBQ3pCLEdBQUcsS0FBSyxNQUFNLE1BQU0sS0FBSztBQUFBLFlBQ3pCLFNBQVMsT0FBTyxNQUFNLFFBQVEsUUFBUSxDQUFDLENBQUM7QUFBQSxZQUN4QyxXQUFXLE9BQU8sTUFBTSxVQUFVLFFBQVEsQ0FBQyxDQUFDO0FBQUEsWUFDNUMsWUFBWSxLQUFLO0FBQUEsWUFDakIsT0FBTyxLQUFLO0FBQUEsWUFDWixRQUFRLEtBQUs7QUFBQSxZQUNiLFFBQVEsS0FBSztBQUFBLFlBQ2IsTUFBTSxLQUFLO0FBQUEsWUFDWCxNQUFNLEtBQUs7QUFBQSxZQUNYLEtBQUssS0FBSztBQUFBLFlBQ1YsYUFBYSxPQUFPLEtBQUssWUFBWSxRQUFRLENBQUMsQ0FBQztBQUFBLFlBQy9DLGdCQUFnQixLQUFLO0FBQUEsVUFDdkI7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFdBQVcsSUFBSSxHQUFHLENBQUM7QUFDeEQsY0FBTSxLQUFLLFVBQVU7QUFDckIsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGdCQUFNLGVBQWUsRUFBRTtBQUFBLFFBQ3pCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsUUFBUTtBQUNOLGNBQU0sZ0JBQWdCLElBQUk7QUFBQSxNQUM1QjtBQUFBLE1BQ0EsU0FBUztBQUNQLGNBQU0sZ0JBQWdCLEtBQUs7QUFBQSxNQUM3QjtBQUFBLE1BQ0EsY0FBYztBQUNaLFdBQUcsa0JBQWtCO0FBQUEsTUFDdkI7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLFdBQUcsa0JBQWtCO0FBQUEsTUFDdkI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJzdHJlbmd0aCIsICJhbmdsZSIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
