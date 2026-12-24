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

  // ../tmp/pf-build-phaser-shim-qzTsMY/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-qzTsMY/phaser-global-shim.cjs"(exports, module) {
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
  var GameAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.38,
        sfxVolume: 0.62,
        muteStorageKey: "sunstone_milpa_muted",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load({
        bgm: "assets/audio/bgm_rainforest.mp3",
        tick: "assets/audio/sfx_tick.wav",
        plant: "assets/audio/sfx_plant.wav",
        harvest: "assets/audio/sfx_harvest.wav",
        dredge: "assets/audio/sfx_dredge.wav",
        rain: "assets/audio/sfx_rain.wav",
        drought: "assets/audio/sfx_drought.wav",
        trade: "assets/audio/sfx_trade.wav",
        click: "assets/audio/sfx_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, fadeMs: 900 });
      }
    }
    playSfx(key, opts) {
      this.manager.playSfx(key, {
        volume: opts?.volume ?? 0.65,
        jitter: opts?.jitter ?? 0.06
      });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/scenes/WorldScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/calendar.ts
  var TOTAL_YEARS = 5;
  var DAYS_PER_YEAR = 365;
  var TOTAL_GOAL_DAYS = TOTAL_YEARS * DAYS_PER_YEAR;
  var TZOLKIN_NAMES = [
    "Imix",
    "Ik'",
    "Ak'b'al",
    "K'an",
    "Chikchan",
    "Kimi",
    "Manik'",
    "Lamat",
    "Muluk",
    "Ok",
    "Chuwen",
    "Eb'",
    "B'en",
    "Ix",
    "Men",
    "K'ib'",
    "Kab'an",
    "Etz'nab'",
    "Kawak",
    "Ajaw"
  ];
  var HAAB_MONTHS = [
    "Pop",
    "Wo'",
    "Sip",
    "Sotz'",
    "Sek",
    "Xul",
    "Yaxk'in",
    "Mol",
    "Ch'en",
    "Yax",
    "Sak",
    "Keh",
    "Mak",
    "K'ank'in",
    "Muwan",
    "Pax",
    "K'ayab'",
    "Kumk'u",
    "Wayeb'"
  ];
  var RAIN_START_DAY = 85;
  var MONSOON_START_DAY = 150;
  var LATE_RAIN_START_DAY = 250;
  var DRY_RETURN_DAY = 310;
  var ZENITH_WINDOWS = [
    [124, 133],
    [214, 223]
  ];
  function getDroughtSeverityForDay(totalDay) {
    const year = Math.floor(totalDay / DAYS_PER_YEAR) + 1;
    const dayOfYear = totalDay % DAYS_PER_YEAR;
    if (year === 1) return "none";
    if (year === 2) {
      if (dayOfYear >= 50 && dayOfYear < 135) return "mild";
      return "none";
    }
    if (year === 3) {
      if (dayOfYear >= 20 && dayOfYear < 185) return "severe";
      if (dayOfYear >= 260) return "mild";
      return "none";
    }
    if (year === 4) {
      if (dayOfYear < 210) return "severe";
      if (dayOfYear < 275) return "mild";
      return "none";
    }
    if (year === 5) {
      if (dayOfYear < 70) return "mild";
      return "none";
    }
    return "none";
  }
  function computeCalendar(totalDayInput) {
    const totalDay = Math.max(0, Math.floor(totalDayInput));
    const year = Math.floor(totalDay / DAYS_PER_YEAR) + 1;
    const dayOfYear = totalDay % DAYS_PER_YEAR;
    const tzolkinIndex = totalDay % 260;
    const tzolkinNumber = tzolkinIndex % 13 + 1;
    const tzolkinDayName = TZOLKIN_NAMES[tzolkinIndex % 20];
    const haabMonthIdx = Math.min(18, Math.floor(dayOfYear / 20));
    const haabDay = dayOfYear - haabMonthIdx * 20;
    const haabMonthName = HAAB_MONTHS[haabMonthIdx];
    let season = "dry";
    let seasonLabel = "Dry Season";
    if (dayOfYear >= RAIN_START_DAY && dayOfYear < MONSOON_START_DAY) {
      season = "early_rain";
      seasonLabel = "Early Rains";
    } else if (dayOfYear >= MONSOON_START_DAY && dayOfYear < LATE_RAIN_START_DAY) {
      season = "monsoon";
      seasonLabel = "Peak Monsoon";
    } else if (dayOfYear >= LATE_RAIN_START_DAY && dayOfYear < DRY_RETURN_DAY) {
      season = "late_rain";
      seasonLabel = "Late Rains";
    }
    const isZenith = ZENITH_WINDOWS.some(([a, b]) => dayOfYear >= a && dayOfYear <= b);
    let daysToNextZenith = 999;
    for (const [start] of ZENITH_WINDOWS) {
      const diff = start >= dayOfYear ? start - dayOfYear : DAYS_PER_YEAR - dayOfYear + start;
      if (diff < daysToNextZenith) daysToNextZenith = diff;
    }
    if (isZenith) daysToNextZenith = 0;
    let daysToNextRain = 0;
    if (season === "dry") {
      daysToNextRain = dayOfYear < RAIN_START_DAY ? RAIN_START_DAY - dayOfYear : DAYS_PER_YEAR - dayOfYear + RAIN_START_DAY;
    }
    const droughtSeverity = getDroughtSeverityForDay(totalDay);
    let forecastText = "";
    if (droughtSeverity === "severe") {
      forecastText = "SEVERE DROUGHT \xB7 Ration water & rely on chultunes!";
    } else if (droughtSeverity === "mild") {
      forecastText = "Dry Spell Active \xB7 Conserve water & maintain trade.";
    } else if (isZenith) {
      forecastText = "Zenith Alignment! +20% yield on newly planted milpas.";
    } else if (year === 2 && dayOfYear >= 280) {
      forecastText = "Astronomers warn: Multi-year drought looms in Year 3!";
    } else if (season === "dry") {
      forecastText = `Rains in ${daysToNextRain}d \xB7 Good window to Clear & Dredge.`;
    } else if (season === "early_rain") {
      forecastText = `Planting Window \xB7 Next Zenith in ${daysToNextZenith}d.`;
    } else if (season === "monsoon") {
      forecastText = "Heavy Monsoon \xB7 Divert plaza runoff to fill chultunes.";
    } else {
      forecastText = "Late Rains \xB7 Harvest crops & rest worn plots Fallow.";
    }
    return {
      totalDay,
      year,
      dayOfYear,
      tzolkinNumber,
      tzolkinDayName,
      tzolkinIndex,
      haabDay,
      haabMonthName,
      season,
      seasonLabel,
      isZenith,
      daysToNextZenith,
      daysToNextRain,
      droughtSeverity,
      forecastText
    };
  }

  // src/simulation.ts
  var BASE_DAYS_PER_SECOND = 5;
  var PLOT_LAYOUT = [
    { name: "North-West Terrace", x: -340, y: -180 },
    { name: "North Canopy", x: -165, y: -235 },
    { name: "North-East Clearing", x: 175, y: -235 },
    { name: "East Riverbank", x: 350, y: -170 },
    { name: "West Forest-Garden", x: -365, y: 20 },
    { name: "South-West Milpa", x: -295, y: 168 },
    { name: "South Basin Plot", x: 175, y: 185 },
    { name: "East Floodplain", x: 355, y: 35 }
  ];
  var RESERVOIR_POS = { x: 245, y: -20 };
  var CHULTUN_POSITIONS = [
    { x: -155, y: 95 },
    { x: 130, y: 105 }
  ];
  var OBSERVATORY_POS = { x: 0, y: -18 };
  var Simulation = class {
    screen = "title";
    paused = false;
    speed = 1;
    dayAccumulator = 0;
    totalDay = 0;
    calendar = computeCalendar(0);
    population = 180;
    maxPopulationReached = 180;
    food = 260;
    reservoirWater = 480;
    reservoirCapacity = 600;
    chultunWater = 160;
    chultunCapacity = 320;
    divertRunoff = false;
    waterRationing = false;
    jadePrestige = 3;
    dredgeCooldownDays = 0;
    totalHarvests = 0;
    endReason = "";
    plots = [];
    polities = [];
    selection = { kind: "observatory" };
    eventQueue = [];
    lastSeason = this.calendar.season;
    lastDrought = this.calendar.droughtSeverity;
    lastZenith = this.calendar.isZenith;
    tickSoundCounter = 0;
    constructor() {
      this.reset("title");
    }
    reset(initialScreen = "playing") {
      this.screen = initialScreen;
      this.paused = false;
      this.speed = 1;
      this.dayAccumulator = 0;
      this.totalDay = 40;
      this.calendar = computeCalendar(this.totalDay);
      this.lastSeason = this.calendar.season;
      this.lastDrought = this.calendar.droughtSeverity;
      this.lastZenith = this.calendar.isZenith;
      this.tickSoundCounter = 0;
      this.population = 180;
      this.maxPopulationReached = 180;
      this.food = 260;
      this.reservoirWater = 460;
      this.reservoirCapacity = 600;
      this.chultunWater = 150;
      this.chultunCapacity = 320;
      this.divertRunoff = false;
      this.waterRationing = false;
      this.jadePrestige = 3;
      this.dredgeCooldownDays = 0;
      this.totalHarvests = 0;
      this.endReason = "";
      this.selection = { kind: "observatory" };
      this.eventQueue = [];
      this.plots = PLOT_LAYOUT.map((cfg, idx) => {
        let state = "forest";
        let growth = 0;
        let soilFertility = 94;
        if (idx === 0 || idx === 3) {
          state = "cleared";
          soilFertility = 98;
        } else if (idx === 4) {
          state = "growing";
          growth = 42;
          soilFertility = 88;
        } else if (idx === 6) {
          state = "fallow";
          soilFertility = 68;
        }
        return {
          id: idx,
          name: cfg.name,
          x: cfg.x,
          y: cfg.y,
          state,
          soilFertility,
          growth,
          fallowProgress: state === "fallow" ? 40 : 0,
          consecutiveCrops: 0,
          zenithBlessed: false,
          hydration: 75
        };
      });
      this.polities = [
        {
          id: "yaxkin",
          name: "Yaxk'in Valley",
          specialty: "River-valley Maize Growers",
          trust: 72,
          importDaysLeft: 26,
          foodPerImport: 42,
          waterBonusPerImport: 0,
          brokenWarningSent: false
        },
        {
          id: "kanbalam",
          name: "K'anb'alam",
          specialty: "Highland Obsidian & Grain",
          trust: 60,
          importDaysLeft: 32,
          foodPerImport: 34,
          waterBonusPerImport: 18,
          brokenWarningSent: false
        },
        {
          id: "chakha",
          name: "Chakha' Coast",
          specialty: "Salt, Dried Fish & Water-Bearers",
          trust: 52,
          importDaysLeft: 36,
          foodPerImport: 28,
          waterBonusPerImport: 35,
          brokenWarningSent: false
        }
      ];
    }
    drainEvents() {
      if (this.eventQueue.length === 0) return [];
      const copy = this.eventQueue;
      this.eventQueue = [];
      return copy;
    }
    emit(ev) {
      this.eventQueue.push(ev);
    }
    setSelection(target) {
      this.selection = target;
      this.emit({ type: "sfx", sfx: "click" });
    }
    setSpeed(speed) {
      this.speed = speed;
      this.paused = false;
      this.emit({ type: "sfx", sfx: "click" });
    }
    togglePause() {
      if (this.screen !== "playing") return;
      this.paused = !this.paused;
      this.emit({ type: "sfx", sfx: "click" });
    }
    step(dtSeconds) {
      if (this.screen !== "playing" || this.paused) return false;
      const clampedDt = Math.min(dtSeconds, 0.25);
      this.dayAccumulator += clampedDt * BASE_DAYS_PER_SECOND * this.speed;
      let advanced = false;
      while (this.dayAccumulator >= 1) {
        this.dayAccumulator -= 1;
        this.advanceOneDay();
        advanced = true;
        if (this.screen !== "playing") break;
      }
      return advanced;
    }
    advanceBySecondsDeterministic(seconds) {
      if (this.screen !== "playing") return;
      const days = Math.max(0, seconds * BASE_DAYS_PER_SECOND * this.speed);
      this.dayAccumulator += days;
      while (this.dayAccumulator >= 1) {
        this.dayAccumulator -= 1;
        this.advanceOneDay();
        if (this.screen !== "playing") break;
      }
    }
    advanceOneDay() {
      this.totalDay += 1;
      this.calendar = computeCalendar(this.totalDay);
      if (this.dredgeCooldownDays > 0) {
        this.dredgeCooldownDays -= 1;
      }
      this.tickSoundCounter += 1;
      if (this.tickSoundCounter >= 10) {
        this.tickSoundCounter = 0;
        this.emit({ type: "sfx", sfx: "tick" });
      }
      if (this.calendar.season !== this.lastSeason) {
        if (this.calendar.season === "early_rain") {
          this.emit({
            type: "toast",
            text: "\u{1F327}\uFE0F Early Rains arrive! Ideal window to plant cleared milpa plots."
          });
          this.emit({ type: "sfx", sfx: "rain" });
        } else if (this.calendar.season === "monsoon") {
          this.emit({
            type: "toast",
            text: "\u{1F30A} Peak Monsoon! Reservoirs refill\u2014divert runoff to chultunes!"
          });
          this.emit({ type: "sfx", sfx: "rain" });
        } else if (this.calendar.season === "dry") {
          this.emit({
            type: "toast",
            text: "\u2600\uFE0F Dry Season begins. Clear forest plots and dredge the reservoir."
          });
        }
        this.lastSeason = this.calendar.season;
      }
      if (this.calendar.isZenith && !this.lastZenith) {
        this.jadePrestige += 2;
        this.emit({
          type: "toast",
          text: "\u2600\uFE0F Zenith Sun Alignment! +2 Jade Prestige & +20% yield for crops planted now!"
        });
        this.emit({
          type: "floating",
          text: "+2 Jade (Zenith)",
          x: OBSERVATORY_POS.x,
          y: OBSERVATORY_POS.y - 40,
          color: "#f2c14e"
        });
        this.emit({ type: "sfx", sfx: "harvest" });
      }
      this.lastZenith = this.calendar.isZenith;
      if (this.calendar.droughtSeverity !== this.lastDrought) {
        if (this.calendar.droughtSeverity === "severe") {
          this.emit({
            type: "toast",
            text: "\u{1F525} SEVERE DROUGHT! Riverbeds dry up\u2014enable Water Rationing & rely on Chultunes!"
          });
          this.emit({ type: "sfx", sfx: "drought" });
        } else if (this.calendar.droughtSeverity === "mild") {
          this.emit({
            type: "toast",
            text: "\u26A0\uFE0F Dry Spell settles over the rainforest. Watch reservoir levels carefully."
          });
          this.emit({ type: "sfx", sfx: "drought" });
        } else if (this.lastDrought !== "none") {
          this.emit({
            type: "toast",
            text: "\u{1F33F} The rains return! Drought pressure eases across the basin."
          });
          this.emit({ type: "sfx", sfx: "rain" });
        }
        this.lastDrought = this.calendar.droughtSeverity;
      }
      let rainInflow = 0;
      if (this.calendar.season === "early_rain") rainInflow = 8.5;
      else if (this.calendar.season === "monsoon") rainInflow = 15;
      else if (this.calendar.season === "late_rain") rainInflow = 6;
      else rainInflow = 0.6;
      if (this.calendar.droughtSeverity === "mild") rainInflow *= 0.45;
      else if (this.calendar.droughtSeverity === "severe") rainInflow *= 0.14;
      if (this.divertRunoff) {
        const toChultun = rainInflow * 0.52;
        const toReservoir = rainInflow * 0.48;
        this.chultunWater = Math.min(this.chultunCapacity, this.chultunWater + toChultun);
        this.reservoirWater = Math.min(this.reservoirCapacity, this.reservoirWater + toReservoir);
      } else {
        const toChultun = rainInflow * 0.12;
        const toReservoir = rainInflow * 0.88;
        this.chultunWater = Math.min(this.chultunCapacity, this.chultunWater + toChultun);
        this.reservoirWater = Math.min(this.reservoirCapacity, this.reservoirWater + toReservoir);
      }
      let evap = this.calendar.season === "dry" ? 2.4 : 1;
      if (this.calendar.droughtSeverity === "mild") evap += 1.6;
      if (this.calendar.droughtSeverity === "severe") evap += 3.6;
      this.reservoirWater = Math.max(0, this.reservoirWater - evap);
      if (this.calendar.season === "monsoon" && this.reservoirCapacity > 420) {
        this.reservoirCapacity = Math.max(420, this.reservoirCapacity - 0.25);
        this.reservoirWater = Math.min(this.reservoirWater, this.reservoirCapacity);
      }
      const rationMult = this.waterRationing ? 0.62 : 1;
      let waterNeed = this.population * 0.022 * rationMult;
      if (this.reservoirWater >= waterNeed) {
        this.reservoirWater -= waterNeed;
        waterNeed = 0;
      } else {
        waterNeed -= this.reservoirWater;
        this.reservoirWater = 0;
        if (this.chultunWater >= waterNeed) {
          this.chultunWater -= waterNeed;
          waterNeed = 0;
        } else {
          waterNeed -= this.chultunWater;
          this.chultunWater = 0;
        }
      }
      const waterShortage = waterNeed > 0.05;
      const isRainy = this.calendar.season !== "dry";
      for (const plot of this.plots) {
        if (plot.state === "growing") {
          let hyd = isRainy ? 92 : 48;
          if (this.calendar.droughtSeverity === "mild") hyd -= 22;
          if (this.calendar.droughtSeverity === "severe") hyd -= 44;
          if (hyd < 65 && this.reservoirWater > 10) {
            const canalDraw = 0.35;
            this.reservoirWater = Math.max(0, this.reservoirWater - canalDraw);
            hyd += 22;
          }
          plot.hydration = Math.max(15, Math.min(100, hyd));
          const fertFactor = 0.45 + plot.soilFertility / 100 * 0.75;
          const hydFactor = 0.35 + plot.hydration / 100 * 0.85;
          const dailyGrowth = 1.45 * fertFactor * hydFactor;
          plot.growth = Math.min(100, plot.growth + dailyGrowth);
          plot.soilFertility = Math.max(10, plot.soilFertility - 0.09);
          if (plot.growth >= 100) {
            plot.state = "harvestable";
            this.emit({
              type: "floating",
              text: "Harvest Ready!",
              x: plot.x,
              y: plot.y - 24,
              color: "#f2c14e"
            });
          }
        } else if (plot.state === "fallow") {
          const regRate = isRainy ? 0.65 : 0.38;
          plot.soilFertility = Math.min(100, plot.soilFertility + regRate);
          plot.fallowProgress = Math.min(100, plot.fallowProgress + (isRainy ? 0.95 : 0.55));
          plot.consecutiveCrops = 0;
          if (plot.fallowProgress >= 100 && plot.soilFertility >= 88) {
            plot.state = "forest";
            plot.fallowProgress = 0;
          }
        } else if (plot.state === "forest") {
          plot.soilFertility = Math.min(100, plot.soilFertility + 0.15);
          plot.consecutiveCrops = 0;
        }
      }
      for (const polity of this.polities) {
        const drift = this.calendar.droughtSeverity === "severe" ? 0.11 : 0.06;
        polity.trust = Math.max(0, polity.trust - drift);
        if (polity.trust < 30 && !polity.brokenWarningSent) {
          polity.brokenWarningSent = true;
          this.emit({
            type: "toast",
            text: `\u26A0\uFE0F Alliance with ${polity.name} broke down! Imports have halted.`
          });
          this.emit({ type: "sfx", sfx: "drought" });
        } else if (polity.trust >= 40) {
          polity.brokenWarningSent = false;
        }
        polity.importDaysLeft -= 1;
        if (polity.importDaysLeft <= 0) {
          polity.importDaysLeft = 30;
          if (polity.trust >= 65) {
            const droughtBonus = this.calendar.droughtSeverity !== "none" ? 1.3 : 1;
            const foodGain = Math.round(polity.foodPerImport * droughtBonus);
            const waterGain = Math.round(polity.waterBonusPerImport * droughtBonus);
            this.food += foodGain;
            if (waterGain > 0) {
              this.chultunWater = Math.min(this.chultunCapacity, this.chultunWater + waterGain);
            }
            this.emit({
              type: "toast",
              text: `\u{1F91D} ${polity.name} caravan arrived: +${foodGain} Food${waterGain > 0 ? `, +${waterGain} Water` : ""}!`
            });
            this.emit({
              type: "floating",
              text: `+${foodGain} Food`,
              x: OBSERVATORY_POS.x + 40,
              y: OBSERVATORY_POS.y - 25,
              color: "#38c99a"
            });
            this.emit({ type: "sfx", sfx: "trade" });
          } else if (polity.trust >= 35) {
            const foodGain = Math.round(polity.foodPerImport * 0.45);
            this.food += foodGain;
          }
        }
      }
      const foodNeed = this.population * 0.0115;
      let foodShortage = false;
      if (this.food >= foodNeed) {
        this.food -= foodNeed;
      } else {
        this.food = 0;
        foodShortage = true;
      }
      const totalWater = this.reservoirWater + this.chultunWater;
      const totalWaterCap = this.reservoirCapacity + this.chultunCapacity;
      const waterRatio = totalWater / Math.max(1, totalWaterCap);
      if (waterShortage || foodShortage) {
        let loss = 0;
        if (waterShortage) loss += 1.6;
        if (foodShortage) loss += 1.1;
        this.population = Math.max(0, this.population - loss);
      } else if (!this.waterRationing && this.food > 70 && waterRatio > 0.28) {
        this.population = Math.min(420, this.population + 0.14);
        if (this.population > this.maxPopulationReached) {
          this.maxPopulationReached = Math.floor(this.population);
        }
      }
      if (this.population < 25) {
        this.screen = "gameover";
        this.endReason = waterShortage ? "The limestone reservoirs and chultunes ran dry during the drought, forcing citizens to abandon the city-state." : "Granaries emptied and over-farmed milpas could not sustain the city, leading to urban depopulation.";
        this.emit({ type: "sfx", sfx: "drought" });
        this.emit({ type: "end", outcome: "gameover" });
        return;
      }
      if (this.totalDay >= TOTAL_GOAL_DAYS) {
        if (this.population >= 80) {
          this.screen = "victory";
          this.endReason = "Across 5 Haab' years and the Great Multi-Year Drought, your astronomical timing, milpa rotations, and water stewardship sustained a thriving Maya city-state!";
          this.emit({ type: "sfx", sfx: "harvest" });
          this.emit({ type: "end", outcome: "victory" });
        } else {
          this.screen = "gameover";
          this.endReason = "The 5-year cycle ended, but fewer than 80 citizens remained in the weakened city-state.";
          this.emit({ type: "sfx", sfx: "drought" });
          this.emit({ type: "end", outcome: "gameover" });
        }
      }
    }
    // --- Player Actions ---
    clearPlot(plotId) {
      const plot = this.plots[plotId];
      if (!plot || plot.state !== "forest" && plot.state !== "fallow") return false;
      const wasForest = plot.state === "forest";
      plot.state = "cleared";
      plot.growth = 0;
      plot.fallowProgress = 0;
      if (wasForest) {
        plot.soilFertility = Math.min(100, plot.soilFertility + 14);
        plot.consecutiveCrops = 0;
      }
      this.emit({
        type: "floating",
        text: wasForest ? "Ash-Fertilized!" : "Cleared",
        x: plot.x,
        y: plot.y - 20,
        color: "#e5d8b8"
      });
      this.emit({ type: "sfx", sfx: "plant" });
      return true;
    }
    plantPlot(plotId) {
      const plot = this.plots[plotId];
      if (!plot || plot.state !== "cleared") return false;
      const seedCost = 12;
      if (this.food < seedCost) {
        this.emit({ type: "toast", text: "Need 12 Food for maize, bean & squash seed!" });
        return false;
      }
      this.food -= seedCost;
      plot.state = "growing";
      plot.growth = 4;
      plot.consecutiveCrops += 1;
      plot.zenithBlessed = this.calendar.isZenith;
      if (plot.consecutiveCrops >= 2) {
        const penalty = plot.consecutiveCrops === 2 ? 20 : 28;
        plot.soilFertility = Math.max(12, plot.soilFertility - penalty);
        this.emit({
          type: "toast",
          text: `\u26A0\uFE0F ${plot.name} is over-farmed! Soil fertility dropped to ${Math.round(plot.soilFertility)}%.`
        });
      }
      this.emit({
        type: "floating",
        text: plot.zenithBlessed ? "Zenith Planted! (+20%)" : "Planted Milpa",
        x: plot.x,
        y: plot.y - 20,
        color: plot.zenithBlessed ? "#f2c14e" : "#38c99a"
      });
      this.emit({ type: "sfx", sfx: "plant" });
      return true;
    }
    harvestPlot(plotId) {
      const plot = this.plots[plotId];
      if (!plot || plot.state !== "harvestable") return false;
      const baseYield = 68;
      const fertilityMult = 0.35 + plot.soilFertility / 100 * 0.85;
      const zenithMult = plot.zenithBlessed ? 1.2 : 1;
      const yieldAmount = Math.round(baseYield * fertilityMult * zenithMult);
      this.food += yieldAmount;
      this.totalHarvests += 1;
      plot.state = "cleared";
      plot.growth = 0;
      plot.zenithBlessed = false;
      plot.soilFertility = Math.max(10, plot.soilFertility - 14);
      this.emit({
        type: "floating",
        text: `+${yieldAmount} Maize`,
        x: plot.x,
        y: plot.y - 22,
        color: "#f2c14e"
      });
      this.emit({ type: "sfx", sfx: "harvest" });
      return true;
    }
    leavePlotFallow(plotId) {
      const plot = this.plots[plotId];
      if (!plot || plot.state !== "cleared") return false;
      plot.state = "fallow";
      plot.fallowProgress = 0;
      plot.consecutiveCrops = 0;
      this.emit({
        type: "floating",
        text: "Resting Fallow",
        x: plot.x,
        y: plot.y - 20,
        color: "#7ee081"
      });
      this.emit({ type: "sfx", sfx: "plant" });
      return true;
    }
    dredgeReservoir() {
      if (this.dredgeCooldownDays > 0) {
        this.emit({ type: "toast", text: `Dredging crew resting (${this.dredgeCooldownDays}d left).` });
        return false;
      }
      const cost = 18;
      if (this.food < cost) {
        this.emit({ type: "toast", text: "Need 18 Food to feed dredging crews!" });
        return false;
      }
      if (this.reservoirCapacity >= 1e3) {
        this.emit({ type: "toast", text: "Limestone Reservoir is already at maximum capacity (1,000)!" });
        return false;
      }
      this.food -= cost;
      const gain = this.calendar.season === "dry" || this.calendar.season === "early_rain" ? 140 : 100;
      this.reservoirCapacity = Math.min(1e3, this.reservoirCapacity + gain);
      this.dredgeCooldownDays = 25;
      this.emit({
        type: "floating",
        text: `+${gain} Water Cap`,
        x: RESERVOIR_POS.x,
        y: RESERVOIR_POS.y - 32,
        color: "#48b8d0"
      });
      this.emit({ type: "sfx", sfx: "dredge" });
      return true;
    }
    toggleDivertRunoff() {
      this.divertRunoff = !this.divertRunoff;
      this.emit({
        type: "toast",
        text: this.divertRunoff ? "\u{1F4A7} Plaza runoff diverted into sealed underground Chultunes." : "\u{1F4A7} Plaza runoff flows directly into the main Reservoir."
      });
      this.emit({ type: "sfx", sfx: "dredge" });
    }
    toggleWaterRationing() {
      this.waterRationing = !this.waterRationing;
      this.emit({
        type: "toast",
        text: this.waterRationing ? "\u2696\uFE0F Water Rationing ON (-38% water use; population growth paused)." : "\u2696\uFE0F Water Rationing OFF (normal water use & growth resumed)."
      });
      this.emit({ type: "sfx", sfx: "click" });
    }
    tradeMaizeWithPolity(polityId) {
      const polity = this.polities.find((p) => p.id === polityId);
      if (!polity) return false;
      const cost = 35;
      if (this.food < cost) {
        this.emit({ type: "toast", text: "Need 35 Food to send a Maize trade caravan!" });
        return false;
      }
      this.food -= cost;
      polity.trust = Math.min(100, polity.trust + 18);
      polity.brokenWarningSent = false;
      this.emit({
        type: "toast",
        text: `\u{1F33D} Traded 35 Maize with ${polity.name} (+18 Alliance Trust).`
      });
      this.emit({ type: "sfx", sfx: "trade" });
      return true;
    }
    sendJadeGift(polityId) {
      const polity = this.polities.find((p) => p.id === polityId);
      if (!polity) return false;
      if (this.jadePrestige < 1) {
        this.emit({ type: "toast", text: "No Jade Prestige available\u2014wait for the next Zenith Alignment!" });
        return false;
      }
      this.jadePrestige -= 1;
      polity.trust = Math.min(100, polity.trust + 28);
      polity.brokenWarningSent = false;
      this.emit({
        type: "toast",
        text: `\u{1F7E2} Sent Jade tribute to ${polity.name} (+28 Alliance Trust).`
      });
      this.emit({ type: "sfx", sfx: "trade" });
      return true;
    }
    getAverageSoilHealth() {
      if (this.plots.length === 0) return 100;
      const sum = this.plots.reduce((acc, p) => acc + p.soilFertility, 0);
      return Math.round(sum / this.plots.length);
    }
    getScore() {
      const alliedCount = this.polities.filter((p) => p.trust >= 65).length;
      return Math.round(
        this.population * 10 + this.totalHarvests * 35 + this.getAverageSoilHealth() * 4 + alliedCount * 150 + Math.floor(this.totalDay / 5)
      );
    }
    getSnapshot() {
      return {
        screen: this.screen,
        paused: this.paused,
        speed: this.speed,
        population: Math.floor(this.population),
        maxPopulationReached: this.maxPopulationReached,
        food: Math.floor(this.food),
        reservoirWater: Math.floor(this.reservoirWater),
        reservoirCapacity: Math.floor(this.reservoirCapacity),
        chultunWater: Math.floor(this.chultunWater),
        chultunCapacity: Math.floor(this.chultunCapacity),
        divertRunoff: this.divertRunoff,
        waterRationing: this.waterRationing,
        jadePrestige: this.jadePrestige,
        avgSoilHealth: this.getAverageSoilHealth(),
        score: this.getScore(),
        dredgeCooldownDays: this.dredgeCooldownDays,
        totalHarvests: this.totalHarvests,
        calendar: this.calendar,
        plots: this.plots,
        polities: this.polities,
        selection: this.selection,
        endReason: this.endReason
      };
    }
  };

  // src/scenes/WorldScene.ts
  var WorldScene = class extends import_phaser.default.Scene {
    sim;
    hud;
    audio;
    groundTile;
    waterGraphics;
    weatherGraphics;
    selectionGraphics;
    droughtTintRect;
    observatorySprite;
    zenithGlow;
    reservoirSprite;
    reservoirLabel;
    chultunSprites = [];
    chultunLabel;
    housingSprites = [];
    plotVisuals = [];
    rainDrops = [];
    animTime = 0;
    hudSyncTimer = 0;
    resizeHandler;
    constructor() {
      super({ key: "WorldScene" });
    }
    bindExternal(sim, hud, audio) {
      this.sim = sim;
      this.hud = hud;
      this.audio = audio;
    }
    preload() {
      this.load.image("rainforest_ground", "assets/backgrounds/rainforest_ground.png");
      this.load.image("observatory", "assets/sprites/observatory.png");
      this.load.image("milpa_fallow", "assets/sprites/milpa_fallow.png");
      this.load.image("chultun", "assets/sprites/chultun.png");
      this.load.image("housing_cluster", "assets/sprites/housing_cluster.png");
      this.load.image("stela", "assets/sprites/stela.png");
      this.load.spritesheet("reservoir_states", "assets/sprites/reservoir_states_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("milpa_states", "assets/sprites/milpa_states_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.plotVisuals = [];
      this.chultunSprites = [];
      this.housingSprites = [];
      this.animTime = 0;
      this.hudSyncTimer = 0;
      this.groundTile = this.add.tileSprite(0, 0, 2600, 1800, "rainforest_ground");
      this.groundTile.setDepth(0);
      this.groundTile.setTint(14477525);
      this.waterGraphics = this.add.graphics().setDepth(2);
      const stelaPositions = [
        { x: -125, y: -130 },
        { x: 125, y: -130 }
      ];
      for (const sp of stelaPositions) {
        this.add.image(sp.x, sp.y, "stela").setDisplaySize(54, 54).setDepth(4);
      }
      const houseCoords = [
        { x: -165, y: -35, angle: 8 },
        { x: -95, y: 185, angle: -12 },
        { x: 42, y: 185, angle: 14 },
        { x: 15, y: -195, angle: -6 }
      ];
      for (const hc of houseCoords) {
        const h = this.add.image(hc.x, hc.y, "housing_cluster").setDisplaySize(96, 96).setAngle(hc.angle).setDepth(5);
        this.housingSprites.push(h);
      }
      this.observatorySprite = this.add.image(OBSERVATORY_POS.x, OBSERVATORY_POS.y, "observatory").setDisplaySize(210, 210).setDepth(6).setInteractive({ useHandCursor: true });
      this.observatorySprite.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        this.sim.setSelection({ kind: "observatory" });
        this.hud.render(this.sim.getSnapshot(), true);
      });
      this.zenithGlow = this.add.circle(OBSERVATORY_POS.x, OBSERVATORY_POS.y, 44, 15909198, 0).setStrokeStyle(3, 16773280, 0).setDepth(7);
      this.reservoirSprite = this.add.image(RESERVOIR_POS.x, RESERVOIR_POS.y, "reservoir_states", 0).setDisplaySize(148, 148).setDepth(6).setInteractive({ useHandCursor: true });
      this.reservoirSprite.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        this.sim.setSelection({ kind: "reservoir" });
        this.hud.render(this.sim.getSnapshot(), true);
      });
      this.reservoirLabel = this.add.text(RESERVOIR_POS.x, RESERVOIR_POS.y + 60, "Reservoir 77%", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#e6faff",
        backgroundColor: "rgba(15, 25, 22, 0.82)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5).setDepth(12);
      CHULTUN_POSITIONS.forEach((pos, idx) => {
        const ch = this.add.image(pos.x, pos.y, "chultun").setDisplaySize(76, 76).setDepth(6).setInteractive({ useHandCursor: true });
        ch.on("pointerdown", () => {
          if (this.sim.screen !== "playing") return;
          this.sim.setSelection({ kind: "chultun", index: idx });
          this.hud.render(this.sim.getSnapshot(), true);
        });
        this.chultunSprites.push(ch);
      });
      this.chultunLabel = this.add.text(0, 128, "Chultunes 47%", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#b8ffea",
        backgroundColor: "rgba(15, 25, 22, 0.82)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5).setDepth(12);
      const snap = this.sim.getSnapshot();
      for (const plot of snap.plots) {
        this.createPlotVisual(plot);
      }
      this.selectionGraphics = this.add.graphics().setDepth(14);
      this.droughtTintRect = this.add.rectangle(0, 0, 2600, 1800, 14248743, 0).setDepth(18);
      this.weatherGraphics = this.add.graphics().setDepth(20);
      this.rainDrops = [];
      for (let i = 0; i < 85; i++) {
        this.rainDrops.push({
          x: import_phaser.default.Math.Between(-640, 640),
          y: import_phaser.default.Math.Between(-420, 420),
          len: import_phaser.default.Math.Between(14, 26),
          speed: import_phaser.default.Math.Between(360, 560)
        });
      }
      this.updateCameraLayout();
      this.resizeHandler = () => this.updateCameraLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
      });
      this.syncWorldVisuals(snap);
    }
    createPlotVisual(plot) {
      const container = this.add.container(plot.x, plot.y).setDepth(8);
      const sprite = this.add.image(0, 0, "milpa_states", 0).setDisplaySize(114, 114);
      const ring = this.add.graphics();
      const badgeBg = this.add.rectangle(0, -52, 86, 20, 1252631, 0.85);
      badgeBg.setStrokeStyle(1, 9206358, 0.8);
      const badgeText = this.add.text(0, -52, "Forest", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f4eedc"
      }).setOrigin(0.5);
      const fertBarBg = this.add.rectangle(0, 52, 76, 6, 857104, 0.85);
      const fertBarFill = this.add.rectangle(-38, 52, 76, 6, 3721626, 1).setOrigin(0, 0.5);
      container.add([sprite, ring, badgeBg, badgeText, fertBarBg, fertBarFill]);
      sprite.setInteractive({ useHandCursor: true });
      sprite.on("pointerdown", () => {
        if (this.sim.screen !== "playing") return;
        const currentPlot = this.sim.plots[plot.id];
        this.sim.setSelection({ kind: "plot", id: plot.id });
        if (currentPlot.state === "harvestable") {
          this.sim.harvestPlot(plot.id);
        }
        this.hud.render(this.sim.getSnapshot(), true);
      });
      sprite.on("pointerover", () => {
        if (this.sim.screen === "playing") {
          sprite.setScale(sprite.scaleX * 1.04);
        }
      });
      sprite.on("pointerout", () => {
        sprite.setDisplaySize(114, 114);
      });
      this.plotVisuals.push({
        container,
        sprite,
        ring,
        badgeBg,
        badgeText,
        fertBarBg,
        fertBarFill
      });
    }
    updateCameraLayout() {
      const cam = this.cameras.main;
      if (!cam) return;
      const w = this.scale.width;
      const h = this.scale.height;
      const usableW = Math.max(320, w - 32);
      const usableH = Math.max(240, h - 190);
      const zoomX = usableW / 940;
      const zoomY = usableH / 610;
      const zoom = import_phaser.default.Math.Clamp(Math.min(zoomX, zoomY), 0.42, 1.35);
      cam.setZoom(zoom);
      cam.centerOn(0, 18);
    }
    spawnFloatingText(x, y, text, color = "#f2c14e") {
      const t = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "16px",
        fontStyle: "bold",
        color,
        stroke: "#0d1510",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(25);
      this.tweens.add({
        targets: t,
        y: y - 42,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.Out",
        onComplete: () => t.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      const dayAdvanced = this.sim.step(dt);
      const events = this.sim.drainEvents();
      for (const ev of events) {
        if (ev.type === "toast" && ev.text) {
          this.hud.showToast(ev.text);
        } else if (ev.type === "floating" && ev.text) {
          this.spawnFloatingText(ev.x ?? 0, ev.y ?? 0, ev.text, ev.color ?? "#f2c14e");
        } else if (ev.type === "sfx" && ev.sfx) {
          this.audio.playSfx(ev.sfx);
        } else if (ev.type === "end") {
          this.hud.showEndScreen(this.sim.getSnapshot());
        }
      }
      const snap = this.sim.getSnapshot();
      this.syncWorldVisuals(snap);
      this.drawRiverAndChannels(snap);
      this.drawWeather(snap, dt);
      this.hudSyncTimer += dt;
      if (dayAdvanced || this.hudSyncTimer >= 0.25) {
        this.hudSyncTimer = 0;
        this.hud.render(snap);
      }
    }
    syncWorldVisuals(snap) {
      const resPct = snap.reservoirWater / Math.max(1, snap.reservoirCapacity);
      const resFrame = resPct > 0.48 ? 0 : resPct > 0.14 ? 1 : 2;
      this.reservoirSprite.setFrame(resFrame);
      this.reservoirLabel.setText(`Reservoir ${Math.round(resPct * 100)}%`);
      this.reservoirLabel.setColor(resPct < 0.2 ? "#ff998a" : "#e6faff");
      const chPct = Math.round(snap.chultunWater / Math.max(1, snap.chultunCapacity) * 100);
      this.chultunLabel.setText(
        snap.divertRunoff ? `Chultunes ${chPct}% \xB7 Runoff ON` : `Chultunes ${chPct}%`
      );
      if (snap.calendar.isZenith) {
        const pulse = 0.25 + 0.18 * Math.sin(this.animTime * 4.5);
        this.zenithGlow.setFillStyle(15909198, pulse);
        this.zenithGlow.setStrokeStyle(3, 16774317, 0.85);
        this.zenithGlow.setScale(1 + 0.08 * Math.sin(this.animTime * 4.5));
      } else {
        this.zenithGlow.setFillStyle(15909198, 0);
        this.zenithGlow.setStrokeStyle(3, 16774317, 0);
      }
      const popAlpha = import_phaser.default.Math.Clamp(0.45 + snap.population / 220 * 0.55, 0.45, 1);
      for (const h of this.housingSprites) {
        h.setAlpha(popAlpha);
      }
      for (let i = 0; i < snap.plots.length; i++) {
        const p = snap.plots[i];
        const v = this.plotVisuals[i];
        if (!v) continue;
        if (p.state === "fallow") {
          if (v.sprite.texture.key !== "milpa_fallow") {
            v.sprite.setTexture("milpa_fallow");
            v.sprite.setDisplaySize(114, 114);
          }
        } else {
          const frameMap = {
            forest: 0,
            cleared: 1,
            growing: 2,
            harvestable: 3
          };
          const targetFrame = frameMap[p.state];
          if (v.sprite.texture.key !== "milpa_states" || Number(v.sprite.frame.name) !== targetFrame) {
            v.sprite.setTexture("milpa_states", targetFrame);
            v.sprite.setDisplaySize(114, 114);
          }
        }
        if (p.state === "harvestable") {
          v.badgeText.setText("\u2605 HARVEST");
          v.badgeText.setColor("#ffe88a");
          v.badgeBg.setFillStyle(5061136, 0.94);
          v.badgeBg.setStrokeStyle(1.5, 15909198, 1);
        } else if (p.state === "growing") {
          v.badgeText.setText(`Growing ${Math.round(p.growth)}%`);
          v.badgeText.setColor("#b8ffea");
          v.badgeBg.setFillStyle(1322018, 0.88);
          v.badgeBg.setStrokeStyle(1, 3721626, 0.8);
        } else if (p.state === "fallow") {
          v.badgeText.setText(`Fallow ${Math.round(p.fallowProgress)}%`);
          v.badgeText.setColor("#c9f7b5");
          v.badgeBg.setFillStyle(1713688, 0.86);
          v.badgeBg.setStrokeStyle(1, 8315009, 0.7);
        } else if (p.state === "cleared") {
          v.badgeText.setText("Cleared");
          v.badgeText.setColor("#e5d8b8");
          v.badgeBg.setFillStyle(2498841, 0.86);
          v.badgeBg.setStrokeStyle(1, 12099954, 0.75);
        } else {
          v.badgeText.setText("Forest");
          v.badgeText.setColor("#b7d9c0");
          v.badgeBg.setFillStyle(1253655, 0.82);
          v.badgeBg.setStrokeStyle(1, 6060642, 0.65);
        }
        const fertPct = import_phaser.default.Math.Clamp(p.soilFertility / 100, 0.05, 1);
        v.fertBarFill.width = 76 * fertPct;
        v.fertBarFill.fillColor = p.soilFertility < 45 ? 14703175 : p.soilFertility < 72 ? 15108654 : 3721626;
      }
      this.selectionGraphics.clear();
      if (snap.screen === "playing") {
        const sel = snap.selection;
        const pulse = 0.7 + 0.3 * Math.sin(this.animTime * 5);
        this.selectionGraphics.lineStyle(3.5, 3721626, pulse);
        if (sel.kind === "plot") {
          const p = snap.plots[sel.id];
          this.selectionGraphics.strokeRoundedRect(p.x - 60, p.y - 60, 120, 120, 12);
        } else if (sel.kind === "reservoir") {
          this.selectionGraphics.strokeRoundedRect(
            RESERVOIR_POS.x - 76,
            RESERVOIR_POS.y - 58,
            152,
            116,
            12
          );
        } else if (sel.kind === "chultun") {
          const c = CHULTUN_POSITIONS[sel.index];
          this.selectionGraphics.strokeCircle(c.x, c.y, 44);
        } else {
          this.selectionGraphics.strokeRoundedRect(
            OBSERVATORY_POS.x - 108,
            OBSERVATORY_POS.y - 108,
            216,
            216,
            14
          );
        }
      }
    }
    drawRiverAndChannels(snap) {
      const g = this.waterGraphics;
      g.clear();
      const resPct = snap.reservoirWater / Math.max(1, snap.reservoirCapacity);
      const isDry = snap.calendar.droughtSeverity === "severe" || resPct < 0.22;
      const isLow = !isDry && (snap.calendar.droughtSeverity === "mild" || resPct < 0.5);
      const riverPts = [
        { x: 255, y: -440 },
        { x: 245, y: -250 },
        { x: 245, y: -115 },
        { x: 245, y: -20 },
        { x: 250, y: 120 },
        { x: 270, y: 280 },
        { x: 310, y: 440 }
      ];
      g.lineStyle(38, isDry ? 8216898 : 6050620, 0.92);
      this.strokePolyline(g, riverPts);
      const bedColor = isDry ? 10255186 : isLow ? 4949900 : 3123391;
      const bedWidth = isDry ? 26 : isLow ? 22 : 28;
      g.lineStyle(bedWidth, bedColor, 0.95);
      this.strokePolyline(g, riverPts);
      if (isDry) {
        g.lineStyle(2, 4863264, 0.85);
        for (let y = -360; y <= 360; y += 34) {
          const cx = y > 100 ? 252 + (y - 100) * 0.14 : 246;
          g.beginPath();
          g.moveTo(cx - 10, y - 6);
          g.lineTo(cx, y + 2);
          g.lineTo(cx + 11, y - 4);
          g.moveTo(cx, y + 2);
          g.lineTo(cx - 4, y + 12);
          g.strokePath();
        }
      } else {
        const offset = this.animTime * 42 % 36;
        g.lineStyle(2.5, 10744831, isLow ? 0.35 : 0.65);
        for (let y = -380 + offset; y <= 380; y += 36) {
          const cx = y > 100 ? 252 + (y - 100) * 0.14 : 246;
          g.beginPath();
          g.moveTo(cx - 4, y);
          g.lineTo(cx - 4, y + 14);
          g.strokePath();
        }
      }
      const chFlowColor = isDry ? 8875084 : snap.divertRunoff ? 3725748 : 3974845;
      g.lineStyle(14, 10062701, 0.95);
      g.lineBetween(OBSERVATORY_POS.x + 95, OBSERVATORY_POS.y, RESERVOIR_POS.x - 62, RESERVOIR_POS.y);
      g.lineStyle(7, isDry ? 8216898 : 3974845, 0.95);
      g.lineBetween(OBSERVATORY_POS.x + 95, OBSERVATORY_POS.y, RESERVOIR_POS.x - 62, RESERVOIR_POS.y);
      for (const c of CHULTUN_POSITIONS) {
        g.lineStyle(12, 10062701, 0.95);
        g.lineBetween(OBSERVATORY_POS.x, OBSERVATORY_POS.y + 82, c.x, c.y);
        g.lineStyle(6, chFlowColor, 0.95);
        g.lineBetween(OBSERVATORY_POS.x, OBSERVATORY_POS.y + 82, c.x, c.y);
      }
    }
    strokePolyline(g, pts) {
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        g.lineTo(pts[i].x, pts[i].y);
      }
      g.strokePath();
    }
    drawWeather(snap, dt) {
      this.weatherGraphics.clear();
      let targetAlpha = 0;
      if (snap.calendar.droughtSeverity === "severe") targetAlpha = 0.22;
      else if (snap.calendar.droughtSeverity === "mild") targetAlpha = 0.09;
      this.droughtTintRect.fillAlpha = import_phaser.default.Math.Linear(this.droughtTintRect.fillAlpha, targetAlpha, 0.06);
      const isRaining = snap.calendar.season !== "dry" && snap.calendar.droughtSeverity !== "severe";
      if (!isRaining) return;
      const intensity = snap.calendar.season === "monsoon" ? 85 : snap.calendar.droughtSeverity === "mild" ? 28 : 52;
      this.weatherGraphics.lineStyle(1.8, 12578815, 0.42);
      for (let i = 0; i < intensity; i++) {
        const d = this.rainDrops[i];
        if (!snap.paused) {
          d.x -= d.speed * 0.22 * dt;
          d.y += d.speed * dt;
          if (d.y > 430) {
            d.y = -430;
            d.x = import_phaser.default.Math.Between(-640, 640);
          }
        }
        this.weatherGraphics.lineBetween(d.x, d.y, d.x - d.len * 0.22, d.y + d.len);
      }
    }
  };

  // src/ui/CalendarWheel.ts
  function polarToCartesian(cx, cy, r, angleDeg) {
    const rad = (angleDeg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  }
  function describeArc(cx, cy, r, startAngle, endAngle) {
    const start = polarToCartesian(cx, cy, r, endAngle);
    const end = polarToCartesian(cx, cy, r, startAngle);
    const largeArc = endAngle - startAngle <= 180 ? "0" : "1";
    return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
  }
  function buildGearTeethPath(cx, cy, innerR, outerR, teeth) {
    const pts = [];
    const step = 360 / teeth;
    for (let i = 0; i < teeth; i++) {
      const a0 = i * step;
      const a1 = a0 + step * 0.25;
      const a2 = a0 + step * 0.5;
      const a3 = a0 + step * 0.75;
      const p0 = polarToCartesian(cx, cy, innerR, a0);
      const p1 = polarToCartesian(cx, cy, outerR, a1);
      const p2 = polarToCartesian(cx, cy, outerR, a2);
      const p3 = polarToCartesian(cx, cy, innerR, a3);
      pts.push(`${i === 0 ? "M" : "L"} ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`);
      pts.push(`L ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`);
      pts.push(`L ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`);
      pts.push(`L ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`);
    }
    pts.push("Z");
    return pts.join(" ");
  }
  var CalendarWheel = class {
    outerGearEl = null;
    innerGearEl = null;
    sunCoreEl = null;
    constructor(container) {
      const rainStartDeg = RAIN_START_DAY / DAYS_PER_YEAR * 360;
      const monsoonStartDeg = MONSOON_START_DAY / DAYS_PER_YEAR * 360;
      const dryReturnDeg = DRY_RETURN_DAY / DAYS_PER_YEAR * 360;
      const zenithDots = ZENITH_WINDOWS.map(([start]) => {
        const deg = (start + 4) / DAYS_PER_YEAR * 360;
        const pt = polarToCartesian(60, 60, 44, deg);
        return `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.6" fill="#f2c14e" stroke="#2a1f08" stroke-width="1"/>`;
      }).join("");
      const outerTeeth = buildGearTeethPath(60, 60, 50, 55, 19);
      const innerTeeth = buildGearTeethPath(60, 60, 26, 30, 13);
      container.innerHTML = `
      <svg viewBox="0 0 120 120" width="100%" height="100%" role="img" aria-label="Maya 260-day and 365-day calendar rings">
        <defs>
          <radialGradient id="jadeCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#6ff2c5"/>
            <stop offset="65%" stop-color="#229671"/>
            <stop offset="100%" stop-color="#0f4735"/>
          </radialGradient>
        </defs>

        <!-- Outer 365-Day Haab' Gear -->
        <g id="haab-gear" transform="rotate(0 60 60)">
          <path d="${outerTeeth}" fill="#594d38" stroke="#b8a172" stroke-width="1.2"/>
          <circle cx="60" cy="60" r="49" fill="#233027" stroke="#8c7a56" stroke-width="1.5"/>
          <!-- Dry Season Arc (warm ochre) -->
          <path d="${describeArc(60, 60, 44, 0, rainStartDeg)}" fill="none" stroke="#d99441" stroke-width="6" stroke-linecap="butt"/>
          <path d="${describeArc(60, 60, 44, dryReturnDeg, 359.5)}" fill="none" stroke="#d99441" stroke-width="6" stroke-linecap="butt"/>
          <!-- Early/Late Rainy Arc (turquoise) -->
          <path d="${describeArc(60, 60, 44, rainStartDeg, monsoonStartDeg)}" fill="none" stroke="#48b8d0" stroke-width="6" stroke-linecap="butt"/>
          <!-- Peak Monsoon Arc (deep azure) -->
          <path d="${describeArc(60, 60, 44, monsoonStartDeg, dryReturnDeg)}" fill="none" stroke="#2485c7" stroke-width="6" stroke-linecap="butt"/>
          <!-- Zenith Sun Markers -->
          ${zenithDots}
          <circle cx="60" cy="60" r="38" fill="none" stroke="#8c7a56" stroke-width="1" stroke-dasharray="3 3"/>
        </g>

        <!-- Inner 260-Day Tzolk'in Gear (counter-rotating) -->
        <g id="tzolkin-gear" transform="rotate(0 60 60)">
          <path d="${innerTeeth}" fill="#355245" stroke="#38c99a" stroke-width="1.2"/>
          <circle cx="60" cy="60" r="24" fill="#182720" stroke="#38c99a" stroke-width="1.2"/>
          <circle cx="60" cy="60" r="17" fill="none" stroke="#8c7a56" stroke-width="1" stroke-dasharray="2 3"/>
          <circle id="sunstone-core" cx="60" cy="60" r="10" fill="url(#jadeCore)" stroke="#f2c14e" stroke-width="1.5"/>
        </g>

        <!-- Top Alignment Pointer (Observatory Sightline) -->
        <polygon points="60,2 55,11 65,11" fill="#f2c14e" stroke="#1b1408" stroke-width="1"/>
      </svg>
    `;
      this.outerGearEl = container.querySelector("#haab-gear");
      this.innerGearEl = container.querySelector("#tzolkin-gear");
      this.sunCoreEl = container.querySelector("#sunstone-core");
    }
    update(cal) {
      const haabAngle = -(cal.dayOfYear / DAYS_PER_YEAR * 360);
      const tzolkinAngle = cal.tzolkinIndex / 260 * 360;
      if (this.outerGearEl) {
        this.outerGearEl.setAttribute("transform", `rotate(${haabAngle.toFixed(1)} 60 60)`);
      }
      if (this.innerGearEl) {
        this.innerGearEl.setAttribute("transform", `rotate(${tzolkinAngle.toFixed(1)} 60 60)`);
      }
      if (this.sunCoreEl) {
        if (cal.droughtSeverity === "severe") {
          this.sunCoreEl.setAttribute("stroke", "#e05a47");
          this.sunCoreEl.setAttribute("stroke-width", "2.5");
        } else if (cal.isZenith) {
          this.sunCoreEl.setAttribute("stroke", "#fff29c");
          this.sunCoreEl.setAttribute("stroke-width", "3");
        } else {
          this.sunCoreEl.setAttribute("stroke", "#f2c14e");
          this.sunCoreEl.setAttribute("stroke-width", "1.5");
        }
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    audio;
    calendarWheel;
    onStartOrRestart;
    hudLayer = document.getElementById("hud-layer");
    titleModal = document.getElementById("title-modal");
    helpModal = document.getElementById("help-modal");
    endModal = document.getElementById("end-modal");
    polityDrawer = document.getElementById("polity-drawer");
    popEl = document.getElementById("hud-pop");
    foodEl = document.getElementById("hud-food");
    waterEl = document.getElementById("hud-water");
    soilEl = document.getElementById("hud-soil");
    jadeEl = document.getElementById("hud-jade");
    seasonBanner = document.getElementById("season-banner");
    seasonText = document.getElementById("season-text");
    yearGoalText = document.getElementById("year-goal-text");
    toastEl = document.getElementById("toast-msg");
    calYearEl = document.getElementById("cal-year");
    calDateEl = document.getElementById("cal-date");
    calForecastEl = document.getElementById("cal-forecast");
    btnPause = document.getElementById("btn-pause");
    btnS1 = document.getElementById("btn-s1");
    btnS2 = document.getElementById("btn-s2");
    btnS4 = document.getElementById("btn-s4");
    btnMute = document.getElementById("btn-mute");
    btnPolities = document.getElementById("btn-polities");
    inspTitle = document.getElementById("insp-title");
    inspBadge = document.getElementById("insp-badge");
    inspDesc = document.getElementById("insp-desc");
    inspMeters = document.getElementById("insp-meters");
    inspActions = document.getElementById("insp-actions");
    polityList = document.getElementById("polity-list");
    toastTimer = null;
    lastInspectorSig = "";
    lastPolitySig = "";
    constructor(sim, audio, onStartOrRestart) {
      this.sim = sim;
      this.audio = audio;
      this.onStartOrRestart = onStartOrRestart;
      this.calendarWheel = new CalendarWheel(document.getElementById("calendar-svg-wrap"));
      this.bindControls();
    }
    bindControls() {
      document.getElementById("btn-start-game")?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("harvest");
        this.sim.reset("playing");
        this.titleModal.classList.add("hidden");
        this.endModal.classList.add("hidden");
        this.hudLayer.classList.remove("hidden");
        this.onStartOrRestart();
        this.render(this.sim.getSnapshot(), true);
      });
      document.getElementById("btn-restart")?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("harvest");
        this.sim.reset("playing");
        this.endModal.classList.add("hidden");
        this.hudLayer.classList.remove("hidden");
        this.onStartOrRestart();
        this.render(this.sim.getSnapshot(), true);
      });
      document.getElementById("btn-help")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.sim.paused = true;
        this.helpModal.classList.remove("hidden");
        this.render(this.sim.getSnapshot(), true);
      });
      document.getElementById("btn-close-help")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.helpModal.classList.add("hidden");
        this.sim.paused = false;
        this.render(this.sim.getSnapshot(), true);
      });
      this.btnPolities.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.polityDrawer.classList.toggle("open");
        this.btnPolities.classList.toggle("btn-active", this.polityDrawer.classList.contains("open"));
        this.lastPolitySig = "";
        this.render(this.sim.getSnapshot(), true);
      });
      document.getElementById("btn-close-polities")?.addEventListener("click", () => {
        this.audio.playSfx("click");
        this.polityDrawer.classList.remove("open");
        this.btnPolities.classList.remove("btn-active");
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "Muted" : "SFX On";
      });
      this.btnPause.addEventListener("click", () => {
        this.sim.togglePause();
        this.render(this.sim.getSnapshot(), true);
      });
      this.btnS1.addEventListener("click", () => {
        this.sim.setSpeed(1);
        this.render(this.sim.getSnapshot(), true);
      });
      this.btnS2.addEventListener("click", () => {
        this.sim.setSpeed(2);
        this.render(this.sim.getSnapshot(), true);
      });
      this.btnS4.addEventListener("click", () => {
        this.sim.setSpeed(4);
        this.render(this.sim.getSnapshot(), true);
      });
    }
    showToast(msg) {
      this.toastEl.textContent = msg;
      this.toastEl.classList.add("visible");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastEl.classList.remove("visible");
      }, 3600);
    }
    showEndScreen(snap) {
      const isWin = snap.screen === "victory";
      document.getElementById("end-badge").textContent = isWin ? "5-Year Cycle Complete" : "Urban Collapse";
      document.getElementById("end-title").textContent = isWin ? "Sunstone City Thrives!" : "City-State Abandoned";
      document.getElementById("end-desc").textContent = snap.endReason;
      document.getElementById("end-pop").textContent = `${snap.population}`;
      document.getElementById("end-days").textContent = `${snap.calendar.totalDay}`;
      document.getElementById("end-score").textContent = `${snap.score}`;
      this.polityDrawer.classList.remove("open");
      this.endModal.classList.remove("hidden");
    }
    syncScreenVisibility(snap) {
      if (snap.screen === "title") {
        this.titleModal.classList.remove("hidden");
        this.hudLayer.classList.add("hidden");
        this.endModal.classList.add("hidden");
      } else if (snap.screen === "playing") {
        this.titleModal.classList.add("hidden");
        this.hudLayer.classList.remove("hidden");
        this.endModal.classList.add("hidden");
      } else {
        this.hudLayer.classList.remove("hidden");
        this.showEndScreen(snap);
      }
    }
    render(snap, force = false) {
      const totalWater = snap.reservoirWater + snap.chultunWater;
      const totalCap = snap.reservoirCapacity + snap.chultunCapacity;
      const waterPct = totalWater / Math.max(1, totalCap);
      this.popEl.textContent = `${snap.population}`;
      this.popEl.className = `stat-value ${snap.population < 75 ? "danger" : snap.population > 210 ? "good" : ""}`;
      this.foodEl.textContent = `${snap.food}`;
      this.foodEl.className = `stat-value ${snap.food < 45 ? "danger" : snap.food < 110 ? "warn" : ""}`;
      this.waterEl.textContent = `${totalWater} / ${totalCap}`;
      this.waterEl.className = `stat-value ${waterPct < 0.2 ? "danger" : waterPct < 0.42 ? "warn" : "good"}`;
      this.soilEl.textContent = `${snap.avgSoilHealth}%`;
      this.soilEl.className = `stat-value ${snap.avgSoilHealth < 45 ? "danger" : snap.avgSoilHealth < 70 ? "warn" : "good"}`;
      this.jadeEl.textContent = `${snap.jadePrestige}`;
      const cal = snap.calendar;
      this.seasonBanner.className = "season-banner";
      let seasonBadge = cal.seasonLabel;
      if (cal.droughtSeverity === "severe") {
        this.seasonBanner.classList.add("drought");
        seasonBadge = `\u{1F525} SEVERE DROUGHT (${cal.seasonLabel})`;
      } else if (cal.droughtSeverity === "mild") {
        this.seasonBanner.classList.add("drought");
        seasonBadge = `\u26A0\uFE0F Dry Spell (${cal.seasonLabel})`;
      } else if (cal.isZenith) {
        this.seasonBanner.classList.add("zenith");
        seasonBadge = `\u2600\uFE0F Zenith Sun Alignment \xB7 ${cal.seasonLabel}`;
      } else if (cal.season !== "dry") {
        this.seasonBanner.classList.add("rainy");
        seasonBadge = `\u{1F327}\uFE0F ${cal.seasonLabel}`;
      } else {
        seasonBadge = `\u2600\uFE0F ${cal.seasonLabel}`;
      }
      this.seasonText.textContent = seasonBadge;
      this.yearGoalText.textContent = `Year ${Math.min(5, cal.year)} / 5`;
      this.calendarWheel.update(cal);
      this.calYearEl.textContent = `YEAR ${Math.min(5, cal.year)} \xB7 DAY ${cal.dayOfYear + 1} / 365`;
      this.calDateEl.textContent = `${cal.tzolkinNumber} ${cal.tzolkinDayName} \xB7 ${cal.haabDay} ${cal.haabMonthName}`;
      this.calForecastEl.textContent = cal.forecastText;
      this.btnPause.textContent = snap.paused ? "Play" : "||";
      this.btnPause.classList.toggle("btn-gold", snap.paused);
      this.btnS1.classList.toggle("btn-primary", !snap.paused && snap.speed === 1);
      this.btnS2.classList.toggle("btn-primary", !snap.paused && snap.speed === 2);
      this.btnS4.classList.toggle("btn-primary", !snap.paused && snap.speed === 4);
      this.renderInspector(snap, force);
      if (this.polityDrawer.classList.contains("open")) {
        this.renderPolities(snap, force);
      }
    }
    renderInspector(snap, force) {
      const sel = snap.selection;
      let sig = `${sel.kind}:${snap.food >= 35}:${snap.food >= 18}:${snap.food >= 12}:${snap.divertRunoff}:${snap.waterRationing}:${snap.dredgeCooldownDays > 0}`;
      if (sel.kind === "plot") {
        const p = snap.plots[sel.id];
        sig += `:${p.id}:${p.state}:${Math.round(p.soilFertility)}:${Math.round(p.growth)}:${Math.round(p.fallowProgress)}`;
      } else if (sel.kind === "reservoir") {
        sig += `:${snap.reservoirWater}:${snap.reservoirCapacity}`;
      } else if (sel.kind === "chultun") {
        sig += `:${sel.index}:${snap.chultunWater}:${snap.chultunCapacity}`;
      }
      if (!force && sig === this.lastInspectorSig) return;
      this.lastInspectorSig = sig;
      this.inspMeters.innerHTML = "";
      this.inspActions.innerHTML = "";
      if (sel.kind === "observatory") {
        this.inspTitle.textContent = "Sunstone Observatory";
        this.inspBadge.textContent = snap.calendar.isZenith ? "Zenith Active!" : "City Heart";
        this.inspDesc.textContent = "Track solar zeniths and direct limestone plaza runoff into underground chultunes to endure multi-year droughts.";
        this.addMeter("Chultunes", snap.chultunWater, snap.chultunCapacity, "#48b8d0");
        this.addActionBtn(
          snap.divertRunoff ? "Runoff \u2192 Chultunes (ON)" : "Divert Plaza Runoff",
          snap.divertRunoff ? "btn-active" : "btn-primary",
          () => {
            this.sim.toggleDivertRunoff();
            this.render(this.sim.getSnapshot(), true);
          }
        );
        this.addActionBtn(
          snap.waterRationing ? "Rationing (ON)" : "Water Rationing",
          snap.waterRationing ? "btn-gold" : "",
          () => {
            this.sim.toggleWaterRationing();
            this.render(this.sim.getSnapshot(), true);
          }
        );
        return;
      }
      if (sel.kind === "reservoir") {
        const pct = Math.round(snap.reservoirWater / Math.max(1, snap.reservoirCapacity) * 100);
        this.inspTitle.textContent = "Limestone Reservoir";
        this.inspBadge.textContent = `${pct}% Full`;
        this.inspDesc.textContent = "Open-air stepped basin. Dredging removes monsoon silt and expands capacity, best done before or during rains.";
        this.addMeter("Stored", snap.reservoirWater, snap.reservoirCapacity, pct < 25 ? "#e05a47" : "#48b8d0");
        const dredgeLabel = snap.dredgeCooldownDays > 0 ? `Dredging (${snap.dredgeCooldownDays}d)` : snap.reservoirCapacity >= 1e3 ? "Max Capacity" : "Dredge (18 Food)";
        this.addActionBtn(
          dredgeLabel,
          "btn-primary",
          () => {
            this.sim.dredgeReservoir();
            this.render(this.sim.getSnapshot(), true);
          },
          snap.dredgeCooldownDays > 0 || snap.food < 18 || snap.reservoirCapacity >= 1e3
        );
        this.addActionBtn(
          snap.waterRationing ? "Rationing (ON)" : "Ration Water",
          snap.waterRationing ? "btn-gold" : "",
          () => {
            this.sim.toggleWaterRationing();
            this.render(this.sim.getSnapshot(), true);
          }
        );
        return;
      }
      if (sel.kind === "chultun") {
        const pct = Math.round(snap.chultunWater / Math.max(1, snap.chultunCapacity) * 100);
        this.inspTitle.textContent = `Underground Chultun #${sel.index + 1}`;
        this.inspBadge.textContent = `${pct}% Sealed`;
        this.inspDesc.textContent = "Carved subterranean limestone cistern. Sealed from tropical sun so stored water never evaporates during droughts.";
        this.addMeter("Cisterns", snap.chultunWater, snap.chultunCapacity, "#38c99a");
        this.addActionBtn(
          snap.divertRunoff ? "Plaza Runoff: ON" : "Divert Plaza Runoff",
          snap.divertRunoff ? "btn-active" : "btn-primary",
          () => {
            this.sim.toggleDivertRunoff();
            this.render(this.sim.getSnapshot(), true);
          }
        );
        return;
      }
      const plot = snap.plots[sel.id];
      const stateLabels = {
        forest: "Dense Forest",
        cleared: "Cleared Soil",
        growing: "Growing Milpa",
        harvestable: "Ready to Harvest!",
        fallow: "Fallow Resting"
      };
      this.inspTitle.textContent = plot.name;
      this.inspBadge.textContent = stateLabels[plot.state];
      if (plot.state === "forest") {
        this.inspDesc.textContent = "Mature rainforest canopy. Clearing burns brush into nutrient-rich ash (+14% Soil Fertility).";
      } else if (plot.state === "cleared") {
        this.inspDesc.textContent = plot.consecutiveCrops >= 1 ? "Recently harvested! Leave Fallow to regenerate soil, or replant at the cost of soil fertility." : "Ash-fertilized soil ready for maize, beans, and squash. Best planted during Rainy Season or Zenith!";
      } else if (plot.state === "growing") {
        this.inspDesc.textContent = plot.zenithBlessed ? "Zenith-blessed maize, beans, and squash thriving (+20% bonus yield upon harvest)." : "Maize stalks support bean vines while squash leaves shade the soil.";
      } else if (plot.state === "harvestable") {
        this.inspDesc.textContent = "Golden maize ears and ripe squash are ready! Harvest now to fill city granaries.";
      } else {
        this.inspDesc.textContent = "Resting forest-garden regenerating humus and young saplings. Soil fertility recovers each day.";
      }
      const fertColor = plot.soilFertility < 45 ? "#e05a47" : plot.soilFertility < 72 ? "#e68a2e" : "#38c99a";
      this.addMeter("Soil", Math.round(plot.soilFertility), 100, fertColor, "%");
      if (plot.state === "growing") {
        this.addMeter("Growth", Math.round(plot.growth), 100, "#f2c14e", "%");
      } else if (plot.state === "fallow") {
        this.addMeter("Regrowth", Math.round(plot.fallowProgress), 100, "#7ee081", "%");
      }
      if (plot.state === "forest") {
        this.addActionBtn("Clear & Ash-Fertilize", "btn-primary", () => {
          this.sim.clearPlot(plot.id);
          this.render(this.sim.getSnapshot(), true);
        });
      } else if (plot.state === "cleared") {
        this.addActionBtn(
          "Plant Milpa (12 Food)",
          "btn-primary",
          () => {
            this.sim.plantPlot(plot.id);
            this.render(this.sim.getSnapshot(), true);
          },
          snap.food < 12
        );
        this.addActionBtn("Leave Fallow", "", () => {
          this.sim.leavePlotFallow(plot.id);
          this.render(this.sim.getSnapshot(), true);
        });
      } else if (plot.state === "harvestable") {
        this.addActionBtn("Harvest Maize", "btn-gold", () => {
          this.sim.harvestPlot(plot.id);
          this.render(this.sim.getSnapshot(), true);
        });
      } else if (plot.state === "fallow") {
        this.addActionBtn("Clear Early", "", () => {
          this.sim.clearPlot(plot.id);
          this.render(this.sim.getSnapshot(), true);
        });
      }
    }
    addMeter(label, val, max, color, suffix = "") {
      const pct = Math.max(0, Math.min(100, val / Math.max(1, max) * 100));
      const row = document.createElement("div");
      row.className = "meter-row";
      row.innerHTML = `
      <span style="min-width:54px;color:var(--text-muted);">${label}</span>
      <div class="meter-bar"><div class="meter-fill" style="width:${pct.toFixed(1)}%;background:${color};"></div></div>
      <span style="min-width:52px;text-align:right;font-weight:700;">${val}${suffix || `/${max}`}</span>
    `;
      this.inspMeters.appendChild(row);
    }
    addActionBtn(label, extraClass, onClick, disabled = false) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn btn-sm ${extraClass}`.trim();
      btn.textContent = label;
      btn.disabled = disabled;
      btn.addEventListener("click", onClick);
      this.inspActions.appendChild(btn);
    }
    renderPolities(snap, force) {
      const sig = snap.polities.map((p) => `${p.id}:${Math.round(p.trust)}:${p.importDaysLeft}`).join("|") + `|f${snap.food >= 35}|j${snap.jadePrestige}`;
      if (!force && sig === this.lastPolitySig) return;
      this.lastPolitySig = sig;
      this.polityList.innerHTML = "";
      for (const p of snap.polities) {
        const trust = Math.round(p.trust);
        let statusLabel = "Friendly";
        let statusColor = "#f2c14e";
        if (trust >= 65) {
          statusLabel = "Allied (Imports Active)";
          statusColor = "#38c99a";
        } else if (trust < 30) {
          statusLabel = "Broken (Halted)";
          statusColor = "#e05a47";
        }
        const card = document.createElement("div");
        card.className = "polity-card";
        card.innerHTML = `
        <div class="polity-top">
          <span class="polity-name">${p.name}</span>
          <span class="polity-status" style="color:${statusColor};">${statusLabel}</span>
        </div>
        <div class="polity-meta">${p.specialty} \xB7 Caravan in ${p.importDaysLeft}d</div>
        <div class="meter-row">
          <span style="color:var(--text-muted);">Trust</span>
          <div class="meter-bar"><div class="meter-fill" style="width:${trust}%;background:${statusColor};"></div></div>
          <span style="font-weight:700;">${trust}%</span>
        </div>
        <div class="polity-btns"></div>
      `;
        const btnWrap = card.querySelector(".polity-btns");
        const maizeBtn = document.createElement("button");
        maizeBtn.type = "button";
        maizeBtn.className = "btn btn-sm btn-primary";
        maizeBtn.textContent = "Trade 35 Maize (+18)";
        maizeBtn.disabled = snap.food < 35;
        maizeBtn.addEventListener("click", () => {
          this.sim.tradeMaizeWithPolity(p.id);
          this.render(this.sim.getSnapshot(), true);
        });
        const jadeBtn = document.createElement("button");
        jadeBtn.type = "button";
        jadeBtn.className = "btn btn-sm btn-gold";
        jadeBtn.textContent = "Jade Gift (+28)";
        jadeBtn.disabled = snap.jadePrestige < 1;
        jadeBtn.addEventListener("click", () => {
          this.sim.sendJadeGift(p.id);
          this.render(this.sim.getSnapshot(), true);
        });
        btnWrap.appendChild(maizeBtn);
        btnWrap.appendChild(jadeBtn);
        this.polityList.appendChild(card);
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
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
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
      await document.fonts.ready.catch(() => {
      });
    }
    const sim = new Simulation();
    const audio = new GameAudio();
    audio.preload().catch(() => {
    });
    const worldScene = new WorldScene();
    const hud = new HudController(sim, audio, () => {
      worldScene.updateCameraLayout();
    });
    worldScene.bindExternal(sim, hud, audio);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#132117",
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
      scene: [worldScene]
    });
    game.events.once("ready", () => {
      const canvas = game.canvas;
      canvas?.addEventListener("webglcontextlost", (e) => {
        e.preventDefault();
        sim.paused = true;
      });
      canvas?.addEventListener("webglcontextrestored", () => {
        sim.paused = false;
      });
    });
    window.addEventListener("keydown", (e) => {
      if (e.code === "Space") {
        if (sim.screen === "playing") {
          e.preventDefault();
          sim.togglePause();
          hud.render(sim.getSnapshot(), true);
        }
      } else if (e.key === "1") {
        if (sim.screen === "playing") {
          sim.setSpeed(1);
          hud.render(sim.getSnapshot(), true);
        }
      } else if (e.key === "2") {
        if (sim.screen === "playing") {
          sim.setSpeed(2);
          hud.render(sim.getSnapshot(), true);
        }
      } else if (e.key === "3" || e.key === "4") {
        if (sim.screen === "playing") {
          sim.setSpeed(4);
          hud.render(sim.getSnapshot(), true);
        }
      } else if (e.key === "m" || e.key === "M") {
        const muted = audio.toggleMute();
        const btn = document.getElementById("btn-mute");
        if (btn) btn.textContent = muted ? "Muted" : "SFX On";
      } else if (e.key === "r" || e.key === "R") {
        if (sim.screen === "playing") {
          sim.toggleWaterRationing();
          hud.render(sim.getSnapshot(), true);
        }
      }
    });
    window.game = {
      get state() {
        const snap = sim.getSnapshot();
        return {
          screen: snap.screen,
          score: snap.score,
          lives: snap.population,
          population: snap.population,
          food: snap.food,
          water: snap.reservoirWater + snap.chultunWater,
          day: snap.calendar.totalDay,
          year: snap.calendar.year,
          player: { x: OBSERVATORY_POS.x, y: OBSERVATORY_POS.y }
        };
      },
      sim(seconds) {
        sim.advanceBySecondsDeterministic(seconds);
        const snap = sim.getSnapshot();
        hud.syncScreenVisibility(snap);
        hud.render(snap, true);
      },
      pause() {
        sim.paused = true;
        hud.render(sim.getSnapshot(), true);
      },
      resume() {
        sim.paused = false;
        hud.render(sim.getSnapshot(), true);
      },
      start() {
        sim.reset("playing");
        const snap = sim.getSnapshot();
        hud.syncScreenVisibility(snap);
        hud.render(snap, true);
      },
      restart() {
        sim.reset("playing");
        const snap = sim.getSnapshot();
        hud.syncScreenVisibility(snap);
        hud.render(snap, true);
      }
    };
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXF6VHNNWS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9Xb3JsZFNjZW5lLnRzIiwgIi4uL3NyYy9jYWxlbmRhci50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkvQ2FsZW5kYXJXaGVlbC50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBHYW1lQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IFdvcmxkU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Xb3JsZFNjZW5lJztcbmltcG9ydCB7IE9CU0VSVkFUT1JZX1BPUywgU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgdW5rbm93biBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKGs6IHN0cmluZykgPT4gdW5rbm93biB9IH0pPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpIGFzXG4gICAgfCB7IF9yZW5kZXJPcHRpb25zOiB7IHdyYXBGcmFtZTogYm9vbGVhbiB9IH1cbiAgICB8IHVuZGVmaW5lZDtcbiAgY29uc3QgdGV4dHVyZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdUZXh0dXJlclRpbGVTcHJpdGUnKSBhc1xuICAgIHwge1xuICAgICAgICBfaHdSZXBlYXRQYXRjaGVkPzogYm9vbGVhbjtcbiAgICAgICAgcnVuOiAoY3R4OiB1bmtub3duLCBnbzogeyBpc0Nyb3BwZWQ/OiBib29sZWFuIH0sIGVsOiB1bmtub3duKSA9PiB2b2lkO1xuICAgICAgICBmcmFtZT86IHtcbiAgICAgICAgICBzb3VyY2U/OiB7IGdsVGV4dHVyZT86IHsgd3JhcFM/OiBudW1iZXI7IHdyYXBUPzogbnVtYmVyIH0gfTtcbiAgICAgICAgICB1MDogbnVtYmVyO1xuICAgICAgICAgIHYwOiBudW1iZXI7XG4gICAgICAgICAgdTE6IG51bWJlcjtcbiAgICAgICAgICB2MTogbnVtYmVyO1xuICAgICAgICB9O1xuICAgICAgICB1dk1hdHJpeDogeyBxdWFkOiBudW1iZXJbXSB9O1xuICAgICAgfVxuICAgIHwgdW5kZWZpbmVkO1xuXG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAoY3R4LCBnbywgZWwpIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgIWdvLmlzQ3JvcHBlZCAmJlxuICAgICAgZ2xUZXg/LndyYXBTID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBnbFRleD8ud3JhcFQgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGYgJiZcbiAgICAgIGYudTAgPT09IDAgJiZcbiAgICAgIGYudjAgPT09IDEgJiZcbiAgICAgIGYudTEgPT09IDEgJiZcbiAgICAgIGYudjEgPT09IDA7XG4gICAgc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zLndyYXBGcmFtZSA9ICFod1JlcGVhdDtcbiAgICBpZiAoaHdSZXBlYXQpIHtcbiAgICAgIGNvbnN0IHEgPSB0aGlzLnV2TWF0cml4LnF1YWQ7XG4gICAgICBxWzFdID0gMSAtIHFbMV07XG4gICAgICBxWzNdID0gMSAtIHFbM107XG4gICAgICBxWzVdID0gMSAtIHFbNV07XG4gICAgICBxWzddID0gMSAtIHFbN107XG4gICAgfVxuICB9O1xufVxuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgU2ltdWxhdGlvbigpO1xuICBjb25zdCBhdWRpbyA9IG5ldyBHYW1lQXVkaW8oKTtcbiAgYXVkaW8ucHJlbG9hZCgpLmNhdGNoKCgpID0+IHt9KTtcblxuICBjb25zdCB3b3JsZFNjZW5lID0gbmV3IFdvcmxkU2NlbmUoKTtcbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBhdWRpbywgKCkgPT4ge1xuICAgIHdvcmxkU2NlbmUudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gIH0pO1xuICB3b3JsZFNjZW5lLmJpbmRFeHRlcm5hbChzaW0sIGh1ZCwgYXVkaW8pO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMTMyMTE3JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBjYWxsYmFja3M6IHtcbiAgICAgIHBvc3RCb290OiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQsXG4gICAgfSxcbiAgICBzY2VuZTogW3dvcmxkU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIHNpbS5wYXVzZWQgPSB0cnVlO1xuICAgIH0pO1xuICAgIGNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgfSk7XG4gIH0pO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIChlKSA9PiB7XG4gICAgaWYgKGUuY29kZSA9PT0gJ1NwYWNlJykge1xuICAgICAgaWYgKHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHNpbS50b2dnbGVQYXVzZSgpO1xuICAgICAgICBodWQucmVuZGVyKHNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMScpIHtcbiAgICAgIGlmIChzaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgc2ltLnNldFNwZWVkKDEpO1xuICAgICAgICBodWQucmVuZGVyKHNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMicpIHtcbiAgICAgIGlmIChzaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgc2ltLnNldFNwZWVkKDIpO1xuICAgICAgICBodWQucmVuZGVyKHNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMycgfHwgZS5rZXkgPT09ICc0Jykge1xuICAgICAgaWYgKHNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgICBzaW0uc2V0U3BlZWQoNCk7XG4gICAgICAgIGh1ZC5yZW5kZXIoc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICdtJyB8fCBlLmtleSA9PT0gJ00nKSB7XG4gICAgICBjb25zdCBtdXRlZCA9IGF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpO1xuICAgICAgaWYgKGJ0bikgYnRuLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NGWCBPbic7XG4gICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ3InIHx8IGUua2V5ID09PSAnUicpIHtcbiAgICAgIGlmIChzaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgc2ltLnRvZ2dsZVdhdGVyUmF0aW9uaW5nKCk7XG4gICAgICAgIGh1ZC5yZW5kZXIoc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgfVxuICAgIH1cbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBhdXRvbWF0ZWQgcGxheXRlc3RzXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogc25hcC5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzbmFwLnNjb3JlLFxuICAgICAgICBsaXZlczogc25hcC5wb3B1bGF0aW9uLFxuICAgICAgICBwb3B1bGF0aW9uOiBzbmFwLnBvcHVsYXRpb24sXG4gICAgICAgIGZvb2Q6IHNuYXAuZm9vZCxcbiAgICAgICAgd2F0ZXI6IHNuYXAucmVzZXJ2b2lyV2F0ZXIgKyBzbmFwLmNodWx0dW5XYXRlcixcbiAgICAgICAgZGF5OiBzbmFwLmNhbGVuZGFyLnRvdGFsRGF5LFxuICAgICAgICB5ZWFyOiBzbmFwLmNhbGVuZGFyLnllYXIsXG4gICAgICAgIHBsYXllcjogeyB4OiBPQlNFUlZBVE9SWV9QT1MueCwgeTogT0JTRVJWQVRPUllfUE9TLnkgfSxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBzaW0uYWR2YW5jZUJ5U2Vjb25kc0RldGVybWluaXN0aWMoc2Vjb25kcyk7XG4gICAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgICBodWQuc3luY1NjcmVlblZpc2liaWxpdHkoc25hcCk7XG4gICAgICBodWQucmVuZGVyKHNuYXAsIHRydWUpO1xuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gdHJ1ZTtcbiAgICAgIGh1ZC5yZW5kZXIoc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IGZhbHNlO1xuICAgICAgaHVkLnJlbmRlcihzaW0uZ2V0U25hcHNob3QoKSwgdHJ1ZSk7XG4gICAgfSxcbiAgICBzdGFydCgpIHtcbiAgICAgIHNpbS5yZXNldCgncGxheWluZycpO1xuICAgICAgY29uc3Qgc25hcCA9IHNpbS5nZXRTbmFwc2hvdCgpO1xuICAgICAgaHVkLnN5bmNTY3JlZW5WaXNpYmlsaXR5KHNuYXApO1xuICAgICAgaHVkLnJlbmRlcihzbmFwLCB0cnVlKTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIGNvbnN0IHNuYXAgPSBzaW0uZ2V0U25hcHNob3QoKTtcbiAgICAgIGh1ZC5zeW5jU2NyZWVuVmlzaWJpbGl0eShzbmFwKTtcbiAgICAgIGh1ZC5yZW5kZXIoc25hcCwgdHJ1ZSk7XG4gICAgfSxcbiAgfTtcbn1cblxuYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIEdhbWVBdWRpbyB7XG4gIHByaXZhdGUgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzgsXG4gICAgICBzZnhWb2x1bWU6IDAuNjIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3N1bnN0b25lX21pbHBhX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNzAsXG4gICAgfSk7XG4gIH1cblxuICBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3JhaW5mb3Jlc3QubXAzJyxcbiAgICAgIHRpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3RpY2sud2F2JyxcbiAgICAgIHBsYW50OiAnYXNzZXRzL2F1ZGlvL3NmeF9wbGFudC53YXYnLFxuICAgICAgaGFydmVzdDogJ2Fzc2V0cy9hdWRpby9zZnhfaGFydmVzdC53YXYnLFxuICAgICAgZHJlZGdlOiAnYXNzZXRzL2F1ZGlvL3NmeF9kcmVkZ2Uud2F2JyxcbiAgICAgIHJhaW46ICdhc3NldHMvYXVkaW8vc2Z4X3JhaW4ud2F2JyxcbiAgICAgIGRyb3VnaHQ6ICdhc3NldHMvYXVkaW8vc2Z4X2Ryb3VnaHQud2F2JyxcbiAgICAgIHRyYWRlOiAnYXNzZXRzL2F1ZGlvL3NmeF90cmFkZS53YXYnLFxuICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgfSk7XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5U2Z4KGtleTogc3RyaW5nLCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoa2V5LCB7XG4gICAgICB2b2x1bWU6IG9wdHM/LnZvbHVtZSA/PyAwLjY1LFxuICAgICAgaml0dGVyOiBvcHRzPy5qaXR0ZXIgPz8gMC4wNixcbiAgICB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci50b2dnbGVNdXRlKCk7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHtcbiAgQ0hVTFRVTl9QT1NJVElPTlMsXG4gIE9CU0VSVkFUT1JZX1BPUyxcbiAgUkVTRVJWT0lSX1BPUyxcbiAgU2ltdWxhdGlvbixcbn0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBNaWxwYVBsb3QsIFNpbVNuYXBzaG90IH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4uL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5pbnRlcmZhY2UgUGxvdFZpc3VhbCB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgYmFkZ2VUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgZmVydEJhckJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBmZXJ0QmFyRmlsbDogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbn1cblxuaW50ZXJmYWNlIFJhaW5Ecm9wIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGxlbjogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgV29ybGRTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBodWQhOiBIdWRDb250cm9sbGVyO1xuICBwcml2YXRlIGF1ZGlvITogR2FtZUF1ZGlvO1xuXG4gIHByaXZhdGUgZ3JvdW5kVGlsZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIHdhdGVyR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2VhdGhlckdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHNlbGVjdGlvbkdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGRyb3VnaHRUaW50UmVjdCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG5cbiAgcHJpdmF0ZSBvYnNlcnZhdG9yeVNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB6ZW5pdGhHbG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgcHJpdmF0ZSByZXNlcnZvaXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcmVzZXJ2b2lyTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBjaHVsdHVuU3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBjaHVsdHVuTGFiZWwhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBob3VzaW5nU3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBwbG90VmlzdWFsczogUGxvdFZpc3VhbFtdID0gW107XG5cbiAgcHJpdmF0ZSByYWluRHJvcHM6IFJhaW5Ecm9wW10gPSBbXTtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG4gIHByaXZhdGUgaHVkU3luY1RpbWVyID0gMDtcbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1dvcmxkU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmRFeHRlcm5hbChzaW06IFNpbXVsYXRpb24sIGh1ZDogSHVkQ29udHJvbGxlciwgYXVkaW86IEdhbWVBdWRpbyk6IHZvaWQge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuaHVkID0gaHVkO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyYWluZm9yZXN0X2dyb3VuZCcsICdhc3NldHMvYmFja2dyb3VuZHMvcmFpbmZvcmVzdF9ncm91bmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdvYnNlcnZhdG9yeScsICdhc3NldHMvc3ByaXRlcy9vYnNlcnZhdG9yeS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21pbHBhX2ZhbGxvdycsICdhc3NldHMvc3ByaXRlcy9taWxwYV9mYWxsb3cucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjaHVsdHVuJywgJ2Fzc2V0cy9zcHJpdGVzL2NodWx0dW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdob3VzaW5nX2NsdXN0ZXInLCAnYXNzZXRzL3Nwcml0ZXMvaG91c2luZ19jbHVzdGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3RlbGEnLCAnYXNzZXRzL3Nwcml0ZXMvc3RlbGEucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdyZXNlcnZvaXJfc3RhdGVzJywgJ2Fzc2V0cy9zcHJpdGVzL3Jlc2Vydm9pcl9zdGF0ZXNfNHgxLnBuZycsIHtcbiAgICAgIGZyYW1lV2lkdGg6IDI1NixcbiAgICAgIGZyYW1lSGVpZ2h0OiAyNTYsXG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdtaWxwYV9zdGF0ZXMnLCAnYXNzZXRzL3Nwcml0ZXMvbWlscGFfc3RhdGVzXzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIH0pO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMucGxvdFZpc3VhbHMgPSBbXTtcbiAgICB0aGlzLmNodWx0dW5TcHJpdGVzID0gW107XG4gICAgdGhpcy5ob3VzaW5nU3ByaXRlcyA9IFtdO1xuICAgIHRoaXMuYW5pbVRpbWUgPSAwO1xuICAgIHRoaXMuaHVkU3luY1RpbWVyID0gMDtcblxuICAgIC8vIDEuIFNlYW1sZXNzIHJhaW5mb3Jlc3QgZ3JvdW5kXG4gICAgdGhpcy5ncm91bmRUaWxlID0gdGhpcy5hZGQudGlsZVNwcml0ZSgwLCAwLCAyNjAwLCAxODAwLCAncmFpbmZvcmVzdF9ncm91bmQnKTtcbiAgICB0aGlzLmdyb3VuZFRpbGUuc2V0RGVwdGgoMCk7XG4gICAgdGhpcy5ncm91bmRUaWxlLnNldFRpbnQoMHhkY2U4ZDUpO1xuXG4gICAgLy8gMi4gRHluYW1pYyByaXZlcmJlZCAmIHBsYXphIHJ1bm9mZiBjaGFubmVsc1xuICAgIHRoaXMud2F0ZXJHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG5cbiAgICAvLyAzLiBDYXJ2ZWQgbGltZXN0b25lIHN0ZWxhZSBmcmFtaW5nIHRoZSBjZXJlbW9uaWFsIGF2ZW51ZVxuICAgIGNvbnN0IHN0ZWxhUG9zaXRpb25zID0gW1xuICAgICAgeyB4OiAtMTI1LCB5OiAtMTMwIH0sXG4gICAgICB7IHg6IDEyNSwgeTogLTEzMCB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBzcCBvZiBzdGVsYVBvc2l0aW9ucykge1xuICAgICAgdGhpcy5hZGQuaW1hZ2Uoc3AueCwgc3AueSwgJ3N0ZWxhJykuc2V0RGlzcGxheVNpemUoNTQsIDU0KS5zZXREZXB0aCg0KTtcbiAgICB9XG5cbiAgICAvLyA0LiBUcmFkaXRpb25hbCBNYXlhIGhvdXNpbmcgY2x1c3RlcnMgYXJvdW5kIHRoZSBwbGF6YVxuICAgIGNvbnN0IGhvdXNlQ29vcmRzID0gW1xuICAgICAgeyB4OiAtMTY1LCB5OiAtMzUsIGFuZ2xlOiA4IH0sXG4gICAgICB7IHg6IC05NSwgeTogMTg1LCBhbmdsZTogLTEyIH0sXG4gICAgICB7IHg6IDQyLCB5OiAxODUsIGFuZ2xlOiAxNCB9LFxuICAgICAgeyB4OiAxNSwgeTogLTE5NSwgYW5nbGU6IC02IH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGhjIG9mIGhvdXNlQ29vcmRzKSB7XG4gICAgICBjb25zdCBoID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGhjLngsIGhjLnksICdob3VzaW5nX2NsdXN0ZXInKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoOTYsIDk2KVxuICAgICAgICAuc2V0QW5nbGUoaGMuYW5nbGUpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICAgIHRoaXMuaG91c2luZ1Nwcml0ZXMucHVzaChoKTtcbiAgICB9XG5cbiAgICAvLyA1LiBDZW50cmFsIFN0ZXBwZWQgTGltZXN0b25lIE9ic2VydmF0b3J5ICYgUGxhemEgQ291cnR5YXJkXG4gICAgdGhpcy5vYnNlcnZhdG9yeVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoT0JTRVJWQVRPUllfUE9TLngsIE9CU0VSVkFUT1JZX1BPUy55LCAnb2JzZXJ2YXRvcnknKVxuICAgICAgLnNldERpc3BsYXlTaXplKDIxMCwgMjEwKVxuICAgICAgLnNldERlcHRoKDYpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMub2JzZXJ2YXRvcnlTcHJpdGUub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICB0aGlzLnNpbS5zZXRTZWxlY3Rpb24oeyBraW5kOiAnb2JzZXJ2YXRvcnknIH0pO1xuICAgICAgdGhpcy5odWQucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy56ZW5pdGhHbG93ID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoT0JTRVJWQVRPUllfUE9TLngsIE9CU0VSVkFUT1JZX1BPUy55LCA0NCwgMHhmMmMxNGUsIDApXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmYwYTAsIDApXG4gICAgICAuc2V0RGVwdGgoNyk7XG5cbiAgICAvLyA2LiBMaW1lc3RvbmUgUmVzZXJ2b2lyICgzLXN0YXRlIHNwcml0ZXNoZWV0OiAwPWZ1bGwsIDE9bG93LCAyPWRyeSBjcmFja2VkIG11ZClcbiAgICB0aGlzLnJlc2Vydm9pclNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoUkVTRVJWT0lSX1BPUy54LCBSRVNFUlZPSVJfUE9TLnksICdyZXNlcnZvaXJfc3RhdGVzJywgMClcbiAgICAgIC5zZXREaXNwbGF5U2l6ZSgxNDgsIDE0OClcbiAgICAgIC5zZXREZXB0aCg2KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLnJlc2Vydm9pclNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIHRoaXMuc2ltLnNldFNlbGVjdGlvbih7IGtpbmQ6ICdyZXNlcnZvaXInIH0pO1xuICAgICAgdGhpcy5odWQucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZXNlcnZvaXJMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChSRVNFUlZPSVJfUE9TLngsIFJFU0VSVk9JUl9QT1MueSArIDYwLCAnUmVzZXJ2b2lyIDc3JScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNlNmZhZmYnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDE1LCAyNSwgMjIsIDAuODIpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMTIpO1xuXG4gICAgLy8gNy4gVHdvIFVuZGVyZ3JvdW5kIENodWx0dW5lcyBmbGFua2luZyB0aGUgc291dGhlcm4gY291cnR5YXJkXG4gICAgQ0hVTFRVTl9QT1NJVElPTlMuZm9yRWFjaCgocG9zLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGNoID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHBvcy54LCBwb3MueSwgJ2NodWx0dW4nKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoNzYsIDc2KVxuICAgICAgICAuc2V0RGVwdGgoNilcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIGNoLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICAgIHRoaXMuc2ltLnNldFNlbGVjdGlvbih7IGtpbmQ6ICdjaHVsdHVuJywgaW5kZXg6IGlkeCB9KTtcbiAgICAgICAgdGhpcy5odWQucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLmNodWx0dW5TcHJpdGVzLnB1c2goY2gpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jaHVsdHVuTGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMTI4LCAnQ2h1bHR1bmVzIDQ3JScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNiOGZmZWEnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDE1LCAyNSwgMjIsIDAuODIpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMTIpO1xuXG4gICAgLy8gOC4gRWlnaHQgSW50ZXJhY3RpdmUgTWlscGEgUGxvdHNcbiAgICBjb25zdCBzbmFwID0gdGhpcy5zaW0uZ2V0U25hcHNob3QoKTtcbiAgICBmb3IgKGNvbnN0IHBsb3Qgb2Ygc25hcC5wbG90cykge1xuICAgICAgdGhpcy5jcmVhdGVQbG90VmlzdWFsKHBsb3QpO1xuICAgIH1cblxuICAgIC8vIDkuIFNlbGVjdGlvbiBoaWdobGlnaHQgcmluZyBsYXllclxuICAgIHRoaXMuc2VsZWN0aW9uR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE0KTtcblxuICAgIC8vIDEwLiBXZWF0aGVyICYgZHJvdWdodCBhdG1vc3BoZXJlIG92ZXJsYXlcbiAgICB0aGlzLmRyb3VnaHRUaW50UmVjdCA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDI2MDAsIDE4MDAsIDB4ZDk2YjI3LCAwKVxuICAgICAgLnNldERlcHRoKDE4KTtcbiAgICB0aGlzLndlYXRoZXJHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjApO1xuXG4gICAgLy8gU2VlZCByYWluZHJvcHNcbiAgICB0aGlzLnJhaW5Ecm9wcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgODU7IGkrKykge1xuICAgICAgdGhpcy5yYWluRHJvcHMucHVzaCh7XG4gICAgICAgIHg6IFBoYXNlci5NYXRoLkJldHdlZW4oLTY0MCwgNjQwKSxcbiAgICAgICAgeTogUGhhc2VyLk1hdGguQmV0d2VlbigtNDIwLCA0MjApLFxuICAgICAgICBsZW46IFBoYXNlci5NYXRoLkJldHdlZW4oMTQsIDI2KSxcbiAgICAgICAgc3BlZWQ6IFBoYXNlci5NYXRoLkJldHdlZW4oMzYwLCA1NjApLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIHRoaXMudXBkYXRlQ2FtZXJhTGF5b3V0KCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy51cGRhdGVDYW1lcmFMYXlvdXQoKTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMucmVzaXplSGFuZGxlcikge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIEluaXRpYWwgdmlzdWFsIHN5bmNcbiAgICB0aGlzLnN5bmNXb3JsZFZpc3VhbHMoc25hcCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVBsb3RWaXN1YWwocGxvdDogTWlscGFQbG90KTogdm9pZCB7XG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHBsb3QueCwgcGxvdC55KS5zZXREZXB0aCg4KTtcbiAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnbWlscGFfc3RhdGVzJywgMCkuc2V0RGlzcGxheVNpemUoMTE0LCAxMTQpO1xuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuXG4gICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAtNTIsIDg2LCAyMCwgMHgxMzFkMTcsIDAuODUpO1xuICAgIGJhZGdlQmcuc2V0U3Ryb2tlU3R5bGUoMSwgMHg4YzdhNTYsIDAuOCk7XG4gICAgY29uc3QgYmFkZ2VUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC01MiwgJ0ZvcmVzdCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmNGVlZGMnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIC8vIENvbXBhY3Qgc29pbCBmZXJ0aWxpdHkgYmFyIGFsb25nIHRoZSBib3R0b20gZWRnZSBvZiBlYWNoIHBsb3RcbiAgICBjb25zdCBmZXJ0QmFyQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgNTIsIDc2LCA2LCAweDBkMTQxMCwgMC44NSk7XG4gICAgY29uc3QgZmVydEJhckZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoLTM4LCA1MiwgNzYsIDYsIDB4MzhjOTlhLCAxKS5zZXRPcmlnaW4oMCwgMC41KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW3Nwcml0ZSwgcmluZywgYmFkZ2VCZywgYmFkZ2VUZXh0LCBmZXJ0QmFyQmcsIGZlcnRCYXJGaWxsXSk7XG5cbiAgICBzcHJpdGUuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGNvbnN0IGN1cnJlbnRQbG90ID0gdGhpcy5zaW0ucGxvdHNbcGxvdC5pZF07XG4gICAgICB0aGlzLnNpbS5zZXRTZWxlY3Rpb24oeyBraW5kOiAncGxvdCcsIGlkOiBwbG90LmlkIH0pO1xuICAgICAgLy8gQ29udmVuaWVudCBxdWljay1oYXJ2ZXN0IHdoZW4gY2xpY2tpbmcgYSByZWFkeSBnb2xkZW4gcGxvdCFcbiAgICAgIGlmIChjdXJyZW50UGxvdC5zdGF0ZSA9PT0gJ2hhcnZlc3RhYmxlJykge1xuICAgICAgICB0aGlzLnNpbS5oYXJ2ZXN0UGxvdChwbG90LmlkKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuaHVkLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICB9KTtcblxuICAgIHNwcml0ZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgc3ByaXRlLnNldFNjYWxlKHNwcml0ZS5zY2FsZVggKiAxLjA0KTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICBzcHJpdGUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICBzcHJpdGUuc2V0RGlzcGxheVNpemUoMTE0LCAxMTQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5wbG90VmlzdWFscy5wdXNoKHtcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIHNwcml0ZSxcbiAgICAgIHJpbmcsXG4gICAgICBiYWRnZUJnLFxuICAgICAgYmFkZ2VUZXh0LFxuICAgICAgZmVydEJhckJnLFxuICAgICAgZmVydEJhckZpbGwsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlQ2FtZXJhTGF5b3V0KCk6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGlmICghY2FtKSByZXR1cm47XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gV29ybGQgZXh0ZW50cyBuZWVkZWQ6IH45NjAgd2lkZSB4IH42NjAgdGFsbCwgd2l0aCB0b3AvYm90dG9tIEhVRCBjbGVhcmFuY2VcbiAgICBjb25zdCB1c2FibGVXID0gTWF0aC5tYXgoMzIwLCB3IC0gMzIpO1xuICAgIGNvbnN0IHVzYWJsZUggPSBNYXRoLm1heCgyNDAsIGggLSAxOTApO1xuICAgIGNvbnN0IHpvb21YID0gdXNhYmxlVyAvIDk0MDtcbiAgICBjb25zdCB6b29tWSA9IHVzYWJsZUggLyA2MTA7XG4gICAgY29uc3Qgem9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWluKHpvb21YLCB6b29tWSksIDAuNDIsIDEuMzUpO1xuXG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgLy8gT2Zmc2V0IHNsaWdodGx5IHVwd2FyZCBzbyBib3R0b20gY2FsZW5kYXIvaW5zcGVjdG9yIGRvY2sgZG9lc24ndCBvYnNjdXJlIHNvdXRoIHBsb3RzXG4gICAgY2FtLmNlbnRlck9uKDAsIDE4KTtcbiAgfVxuXG4gIHB1YmxpYyBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvciA9ICcjZjJjMTRlJyk6IHZvaWQge1xuICAgIGNvbnN0IHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBzdHJva2U6ICcjMGQxNTEwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDI1KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0LFxuICAgICAgeTogeSAtIDQyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTQ1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5PdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuYW5pbVRpbWUgKz0gZHQ7XG5cbiAgICAvLyBBZHZhbmNlIHNpbXVsYXRpb25cbiAgICBjb25zdCBkYXlBZHZhbmNlZCA9IHRoaXMuc2ltLnN0ZXAoZHQpO1xuXG4gICAgLy8gUHJvY2VzcyBzaW11bGF0aW9uIGV2ZW50cyAodG9hc3RzLCBmbG9hdGluZyBsYWJlbHMsIFNGWCwgd2luL2xvc3MpXG4gICAgY29uc3QgZXZlbnRzID0gdGhpcy5zaW0uZHJhaW5FdmVudHMoKTtcbiAgICBmb3IgKGNvbnN0IGV2IG9mIGV2ZW50cykge1xuICAgICAgaWYgKGV2LnR5cGUgPT09ICd0b2FzdCcgJiYgZXYudGV4dCkge1xuICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoZXYudGV4dCk7XG4gICAgICB9IGVsc2UgaWYgKGV2LnR5cGUgPT09ICdmbG9hdGluZycgJiYgZXYudGV4dCkge1xuICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGV2LnggPz8gMCwgZXYueSA/PyAwLCBldi50ZXh0LCBldi5jb2xvciA/PyAnI2YyYzE0ZScpO1xuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnc2Z4JyAmJiBldi5zZngpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KGV2LnNmeCk7XG4gICAgICB9IGVsc2UgaWYgKGV2LnR5cGUgPT09ICdlbmQnKSB7XG4gICAgICAgIHRoaXMuaHVkLnNob3dFbmRTY3JlZW4odGhpcy5zaW0uZ2V0U25hcHNob3QoKSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG4gICAgdGhpcy5zeW5jV29ybGRWaXN1YWxzKHNuYXApO1xuICAgIHRoaXMuZHJhd1JpdmVyQW5kQ2hhbm5lbHMoc25hcCk7XG4gICAgdGhpcy5kcmF3V2VhdGhlcihzbmFwLCBkdCk7XG5cbiAgICB0aGlzLmh1ZFN5bmNUaW1lciArPSBkdDtcbiAgICBpZiAoZGF5QWR2YW5jZWQgfHwgdGhpcy5odWRTeW5jVGltZXIgPj0gMC4yNSkge1xuICAgICAgdGhpcy5odWRTeW5jVGltZXIgPSAwO1xuICAgICAgdGhpcy5odWQucmVuZGVyKHNuYXApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3luY1dvcmxkVmlzdWFscyhzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIC8vIDEuIFJlc2Vydm9pciAzLXN0YXRlIGZyYW1lIHN3YXAgKDAgPSBmdWxsIHR1cnF1b2lzZSwgMSA9IGhhbGYgbXVkZHksIDIgPSBkcnkgY3JhY2tlZCBtdWQpXG4gICAgY29uc3QgcmVzUGN0ID0gc25hcC5yZXNlcnZvaXJXYXRlciAvIE1hdGgubWF4KDEsIHNuYXAucmVzZXJ2b2lyQ2FwYWNpdHkpO1xuICAgIGNvbnN0IHJlc0ZyYW1lID0gcmVzUGN0ID4gMC40OCA/IDAgOiByZXNQY3QgPiAwLjE0ID8gMSA6IDI7XG4gICAgdGhpcy5yZXNlcnZvaXJTcHJpdGUuc2V0RnJhbWUocmVzRnJhbWUpO1xuICAgIHRoaXMucmVzZXJ2b2lyTGFiZWwuc2V0VGV4dChgUmVzZXJ2b2lyICR7TWF0aC5yb3VuZChyZXNQY3QgKiAxMDApfSVgKTtcbiAgICB0aGlzLnJlc2Vydm9pckxhYmVsLnNldENvbG9yKHJlc1BjdCA8IDAuMiA/ICcjZmY5OThhJyA6ICcjZTZmYWZmJyk7XG5cbiAgICAvLyBDaHVsdHVuIGxhYmVsXG4gICAgY29uc3QgY2hQY3QgPSBNYXRoLnJvdW5kKChzbmFwLmNodWx0dW5XYXRlciAvIE1hdGgubWF4KDEsIHNuYXAuY2h1bHR1bkNhcGFjaXR5KSkgKiAxMDApO1xuICAgIHRoaXMuY2h1bHR1bkxhYmVsLnNldFRleHQoXG4gICAgICBzbmFwLmRpdmVydFJ1bm9mZiA/IGBDaHVsdHVuZXMgJHtjaFBjdH0lIFx1MDBCNyBSdW5vZmYgT05gIDogYENodWx0dW5lcyAke2NoUGN0fSVgXG4gICAgKTtcblxuICAgIC8vIDIuIFplbml0aCBTdW4gQWxpZ25tZW50IGdsb3cgb3ZlciBvYnNlcnZhdG9yeSBkaWFsXG4gICAgaWYgKHNuYXAuY2FsZW5kYXIuaXNaZW5pdGgpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC4yNSArIDAuMTggKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNC41KTtcbiAgICAgIHRoaXMuemVuaXRoR2xvdy5zZXRGaWxsU3R5bGUoMHhmMmMxNGUsIHB1bHNlKTtcbiAgICAgIHRoaXMuemVuaXRoR2xvdy5zZXRTdHJva2VTdHlsZSgzLCAweGZmZjRhZCwgMC44NSk7XG4gICAgICB0aGlzLnplbml0aEdsb3cuc2V0U2NhbGUoMSArIDAuMDggKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogNC41KSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuemVuaXRoR2xvdy5zZXRGaWxsU3R5bGUoMHhmMmMxNGUsIDApO1xuICAgICAgdGhpcy56ZW5pdGhHbG93LnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZmNGFkLCAwKTtcbiAgICB9XG5cbiAgICAvLyAzLiBIb3VzaW5nIHZpdGFsaXR5IHJlZmxlY3RzIHBvcHVsYXRpb24gKGRpbXMgc2xpZ2h0bHkgZHVyaW5nIGRlcG9wdWxhdGlvbilcbiAgICBjb25zdCBwb3BBbHBoYSA9IFBoYXNlci5NYXRoLkNsYW1wKDAuNDUgKyAoc25hcC5wb3B1bGF0aW9uIC8gMjIwKSAqIDAuNTUsIDAuNDUsIDEpO1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmhvdXNpbmdTcHJpdGVzKSB7XG4gICAgICBoLnNldEFscGhhKHBvcEFscGhhKTtcbiAgICB9XG5cbiAgICAvLyA0LiBNaWxwYSBQbG90c1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc25hcC5wbG90cy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHNuYXAucGxvdHNbaV07XG4gICAgICBjb25zdCB2ID0gdGhpcy5wbG90VmlzdWFsc1tpXTtcbiAgICAgIGlmICghdikgY29udGludWU7XG5cbiAgICAgIGlmIChwLnN0YXRlID09PSAnZmFsbG93Jykge1xuICAgICAgICBpZiAodi5zcHJpdGUudGV4dHVyZS5rZXkgIT09ICdtaWxwYV9mYWxsb3cnKSB7XG4gICAgICAgICAgdi5zcHJpdGUuc2V0VGV4dHVyZSgnbWlscGFfZmFsbG93Jyk7XG4gICAgICAgICAgdi5zcHJpdGUuc2V0RGlzcGxheVNpemUoMTE0LCAxMTQpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBmcmFtZU1hcDogUmVjb3JkPEV4Y2x1ZGU8TWlscGFQbG90WydzdGF0ZSddLCAnZmFsbG93Jz4sIG51bWJlcj4gPSB7XG4gICAgICAgICAgZm9yZXN0OiAwLFxuICAgICAgICAgIGNsZWFyZWQ6IDEsXG4gICAgICAgICAgZ3Jvd2luZzogMixcbiAgICAgICAgICBoYXJ2ZXN0YWJsZTogMyxcbiAgICAgICAgfTtcbiAgICAgICAgY29uc3QgdGFyZ2V0RnJhbWUgPSBmcmFtZU1hcFtwLnN0YXRlXTtcbiAgICAgICAgaWYgKHYuc3ByaXRlLnRleHR1cmUua2V5ICE9PSAnbWlscGFfc3RhdGVzJyB8fCBOdW1iZXIodi5zcHJpdGUuZnJhbWUubmFtZSkgIT09IHRhcmdldEZyYW1lKSB7XG4gICAgICAgICAgdi5zcHJpdGUuc2V0VGV4dHVyZSgnbWlscGFfc3RhdGVzJywgdGFyZ2V0RnJhbWUpO1xuICAgICAgICAgIHYuc3ByaXRlLnNldERpc3BsYXlTaXplKDExNCwgMTE0KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBCYWRnZSBjb3B5ICYgaGlnaGxpZ2h0XG4gICAgICBpZiAocC5zdGF0ZSA9PT0gJ2hhcnZlc3RhYmxlJykge1xuICAgICAgICB2LmJhZGdlVGV4dC5zZXRUZXh0KCdcdTI2MDUgSEFSVkVTVCcpO1xuICAgICAgICB2LmJhZGdlVGV4dC5zZXRDb2xvcignI2ZmZTg4YScpO1xuICAgICAgICB2LmJhZGdlQmcuc2V0RmlsbFN0eWxlKDB4NGQzYTEwLCAwLjk0KTtcbiAgICAgICAgdi5iYWRnZUJnLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhmMmMxNGUsIDEpO1xuICAgICAgfSBlbHNlIGlmIChwLnN0YXRlID09PSAnZ3Jvd2luZycpIHtcbiAgICAgICAgdi5iYWRnZVRleHQuc2V0VGV4dChgR3Jvd2luZyAke01hdGgucm91bmQocC5ncm93dGgpfSVgKTtcbiAgICAgICAgdi5iYWRnZVRleHQuc2V0Q29sb3IoJyNiOGZmZWEnKTtcbiAgICAgICAgdi5iYWRnZUJnLnNldEZpbGxTdHlsZSgweDE0MmMyMiwgMC44OCk7XG4gICAgICAgIHYuYmFkZ2VCZy5zZXRTdHJva2VTdHlsZSgxLCAweDM4Yzk5YSwgMC44KTtcbiAgICAgIH0gZWxzZSBpZiAocC5zdGF0ZSA9PT0gJ2ZhbGxvdycpIHtcbiAgICAgICAgdi5iYWRnZVRleHQuc2V0VGV4dChgRmFsbG93ICR7TWF0aC5yb3VuZChwLmZhbGxvd1Byb2dyZXNzKX0lYCk7XG4gICAgICAgIHYuYmFkZ2VUZXh0LnNldENvbG9yKCcjYzlmN2I1Jyk7XG4gICAgICAgIHYuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHgxYTI2MTgsIDAuODYpO1xuICAgICAgICB2LmJhZGdlQmcuc2V0U3Ryb2tlU3R5bGUoMSwgMHg3ZWUwODEsIDAuNyk7XG4gICAgICB9IGVsc2UgaWYgKHAuc3RhdGUgPT09ICdjbGVhcmVkJykge1xuICAgICAgICB2LmJhZGdlVGV4dC5zZXRUZXh0KCdDbGVhcmVkJyk7XG4gICAgICAgIHYuYmFkZ2VUZXh0LnNldENvbG9yKCcjZTVkOGI4Jyk7XG4gICAgICAgIHYuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHgyNjIxMTksIDAuODYpO1xuICAgICAgICB2LmJhZGdlQmcuc2V0U3Ryb2tlU3R5bGUoMSwgMHhiOGExNzIsIDAuNzUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdi5iYWRnZVRleHQuc2V0VGV4dCgnRm9yZXN0Jyk7XG4gICAgICAgIHYuYmFkZ2VUZXh0LnNldENvbG9yKCcjYjdkOWMwJyk7XG4gICAgICAgIHYuYmFkZ2VCZy5zZXRGaWxsU3R5bGUoMHgxMzIxMTcsIDAuODIpO1xuICAgICAgICB2LmJhZGdlQmcuc2V0U3Ryb2tlU3R5bGUoMSwgMHg1YzdhNjIsIDAuNjUpO1xuICAgICAgfVxuXG4gICAgICAvLyBTb2lsIGZlcnRpbGl0eSBiYXJcbiAgICAgIGNvbnN0IGZlcnRQY3QgPSBQaGFzZXIuTWF0aC5DbGFtcChwLnNvaWxGZXJ0aWxpdHkgLyAxMDAsIDAuMDUsIDEpO1xuICAgICAgdi5mZXJ0QmFyRmlsbC53aWR0aCA9IDc2ICogZmVydFBjdDtcbiAgICAgIHYuZmVydEJhckZpbGwuZmlsbENvbG9yID1cbiAgICAgICAgcC5zb2lsRmVydGlsaXR5IDwgNDUgPyAweGUwNWE0NyA6IHAuc29pbEZlcnRpbGl0eSA8IDcyID8gMHhlNjhhMmUgOiAweDM4Yzk5YTtcbiAgICB9XG5cbiAgICAvLyA1LiBTZWxlY3Rpb24gcmluZ1xuICAgIHRoaXMuc2VsZWN0aW9uR3JhcGhpY3MuY2xlYXIoKTtcbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgY29uc3Qgc2VsID0gc25hcC5zZWxlY3Rpb247XG4gICAgICBjb25zdCBwdWxzZSA9IDAuNyArIDAuMyAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1KTtcbiAgICAgIHRoaXMuc2VsZWN0aW9uR3JhcGhpY3MubGluZVN0eWxlKDMuNSwgMHgzOGM5OWEsIHB1bHNlKTtcbiAgICAgIGlmIChzZWwua2luZCA9PT0gJ3Bsb3QnKSB7XG4gICAgICAgIGNvbnN0IHAgPSBzbmFwLnBsb3RzW3NlbC5pZF07XG4gICAgICAgIHRoaXMuc2VsZWN0aW9uR3JhcGhpY3Muc3Ryb2tlUm91bmRlZFJlY3QocC54IC0gNjAsIHAueSAtIDYwLCAxMjAsIDEyMCwgMTIpO1xuICAgICAgfSBlbHNlIGlmIChzZWwua2luZCA9PT0gJ3Jlc2Vydm9pcicpIHtcbiAgICAgICAgdGhpcy5zZWxlY3Rpb25HcmFwaGljcy5zdHJva2VSb3VuZGVkUmVjdChcbiAgICAgICAgICBSRVNFUlZPSVJfUE9TLnggLSA3NixcbiAgICAgICAgICBSRVNFUlZPSVJfUE9TLnkgLSA1OCxcbiAgICAgICAgICAxNTIsXG4gICAgICAgICAgMTE2LFxuICAgICAgICAgIDEyXG4gICAgICAgICk7XG4gICAgICB9IGVsc2UgaWYgKHNlbC5raW5kID09PSAnY2h1bHR1bicpIHtcbiAgICAgICAgY29uc3QgYyA9IENIVUxUVU5fUE9TSVRJT05TW3NlbC5pbmRleF07XG4gICAgICAgIHRoaXMuc2VsZWN0aW9uR3JhcGhpY3Muc3Ryb2tlQ2lyY2xlKGMueCwgYy55LCA0NCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNlbGVjdGlvbkdyYXBoaWNzLnN0cm9rZVJvdW5kZWRSZWN0KFxuICAgICAgICAgIE9CU0VSVkFUT1JZX1BPUy54IC0gMTA4LFxuICAgICAgICAgIE9CU0VSVkFUT1JZX1BPUy55IC0gMTA4LFxuICAgICAgICAgIDIxNixcbiAgICAgICAgICAyMTYsXG4gICAgICAgICAgMTRcbiAgICAgICAgKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdSaXZlckFuZENoYW5uZWxzKHNuYXA6IFNpbVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMud2F0ZXJHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCByZXNQY3QgPSBzbmFwLnJlc2Vydm9pcldhdGVyIC8gTWF0aC5tYXgoMSwgc25hcC5yZXNlcnZvaXJDYXBhY2l0eSk7XG4gICAgY29uc3QgaXNEcnkgPSBzbmFwLmNhbGVuZGFyLmRyb3VnaHRTZXZlcml0eSA9PT0gJ3NldmVyZScgfHwgcmVzUGN0IDwgMC4yMjtcbiAgICBjb25zdCBpc0xvdyA9ICFpc0RyeSAmJiAoc25hcC5jYWxlbmRhci5kcm91Z2h0U2V2ZXJpdHkgPT09ICdtaWxkJyB8fCByZXNQY3QgPCAwLjUpO1xuXG4gICAgLy8gUml2ZXJiYW5rIHN0b25lL211ZCBiZWQgY3VydmluZyBhbG9uZyBlYXN0ZXJuIHNpZGUgZmVlZGluZyBSZXNlcnZvaXJcbiAgICBjb25zdCByaXZlclB0cyA9IFtcbiAgICAgIHsgeDogMjU1LCB5OiAtNDQwIH0sXG4gICAgICB7IHg6IDI0NSwgeTogLTI1MCB9LFxuICAgICAgeyB4OiAyNDUsIHk6IC0xMTUgfSxcbiAgICAgIHsgeDogMjQ1LCB5OiAtMjAgfSxcbiAgICAgIHsgeDogMjUwLCB5OiAxMjAgfSxcbiAgICAgIHsgeDogMjcwLCB5OiAyODAgfSxcbiAgICAgIHsgeDogMzEwLCB5OiA0NDAgfSxcbiAgICBdO1xuXG4gICAgLy8gT3V0ZXIgbXVkL2xpbWVzdG9uZSBiYW5rXG4gICAgZy5saW5lU3R5bGUoMzgsIGlzRHJ5ID8gMHg3ZDYxNDIgOiAweDVjNTMzYywgMC45Mik7XG4gICAgdGhpcy5zdHJva2VQb2x5bGluZShnLCByaXZlclB0cyk7XG5cbiAgICAvLyBJbm5lciByaXZlcmJlZDogbHVzaCB0dXJxdW9pc2Ugd2F0ZXIgdnMgc2hhbGxvdyBtdWRkeSB0cmlja2xlIHZzIGRyeSBjcmFja2VkIGNsYXlcbiAgICBjb25zdCBiZWRDb2xvciA9IGlzRHJ5ID8gMHg5YzdiNTIgOiBpc0xvdyA/IDB4NGI4NzhjIDogMHgyZmE4YmY7XG4gICAgY29uc3QgYmVkV2lkdGggPSBpc0RyeSA/IDI2IDogaXNMb3cgPyAyMiA6IDI4O1xuICAgIGcubGluZVN0eWxlKGJlZFdpZHRoLCBiZWRDb2xvciwgMC45NSk7XG4gICAgdGhpcy5zdHJva2VQb2x5bGluZShnLCByaXZlclB0cyk7XG5cbiAgICBpZiAoaXNEcnkpIHtcbiAgICAgIC8vIERyYXcgcGFyY2hlZCBjcmFja2VkLW11ZCBmaXNzdXJlcyBhY3Jvc3MgdGhlIGRyeSByaXZlcmJlZCFcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4NGEzNTIwLCAwLjg1KTtcbiAgICAgIGZvciAobGV0IHkgPSAtMzYwOyB5IDw9IDM2MDsgeSArPSAzNCkge1xuICAgICAgICBjb25zdCBjeCA9IHkgPiAxMDAgPyAyNTIgKyAoeSAtIDEwMCkgKiAwLjE0IDogMjQ2O1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhjeCAtIDEwLCB5IC0gNik7XG4gICAgICAgIGcubGluZVRvKGN4LCB5ICsgMik7XG4gICAgICAgIGcubGluZVRvKGN4ICsgMTEsIHkgLSA0KTtcbiAgICAgICAgZy5tb3ZlVG8oY3gsIHkgKyAyKTtcbiAgICAgICAgZy5saW5lVG8oY3ggLSA0LCB5ICsgMTIpO1xuICAgICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgLy8gRmxvd2luZyB3YXRlciBzaGltbWVyIHN0cmVha3NcbiAgICAgIGNvbnN0IG9mZnNldCA9ICh0aGlzLmFuaW1UaW1lICogNDIpICUgMzY7XG4gICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4YTNmM2ZmLCBpc0xvdyA/IDAuMzUgOiAwLjY1KTtcbiAgICAgIGZvciAobGV0IHkgPSAtMzgwICsgb2Zmc2V0OyB5IDw9IDM4MDsgeSArPSAzNikge1xuICAgICAgICBjb25zdCBjeCA9IHkgPiAxMDAgPyAyNTIgKyAoeSAtIDEwMCkgKiAwLjE0IDogMjQ2O1xuICAgICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgICBnLm1vdmVUbyhjeCAtIDQsIHkpO1xuICAgICAgICBnLmxpbmVUbyhjeCAtIDQsIHkgKyAxNCk7XG4gICAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENhcnZlZCBsaW1lc3RvbmUgZHJhaW5hZ2UgY2hhbm5lbHMgZnJvbSBPYnNlcnZhdG9yeSBwbGF6YSB0byBDaHVsdHVuZXMgJiBSZXNlcnZvaXJcbiAgICBjb25zdCBjaEZsb3dDb2xvciA9IGlzRHJ5XG4gICAgICA/IDB4ODc2YzRjXG4gICAgICA6IHNuYXAuZGl2ZXJ0UnVub2ZmXG4gICAgICA/IDB4MzhkOWI0XG4gICAgICA6IDB4M2NhNmJkO1xuXG4gICAgLy8gQ2hhbm5lbCB0byBSZXNlcnZvaXJcbiAgICBnLmxpbmVTdHlsZSgxNCwgMHg5OThiNmQsIDAuOTUpO1xuICAgIGcubGluZUJldHdlZW4oT0JTRVJWQVRPUllfUE9TLnggKyA5NSwgT0JTRVJWQVRPUllfUE9TLnksIFJFU0VSVk9JUl9QT1MueCAtIDYyLCBSRVNFUlZPSVJfUE9TLnkpO1xuICAgIGcubGluZVN0eWxlKDcsIGlzRHJ5ID8gMHg3ZDYxNDIgOiAweDNjYTZiZCwgMC45NSk7XG4gICAgZy5saW5lQmV0d2VlbihPQlNFUlZBVE9SWV9QT1MueCArIDk1LCBPQlNFUlZBVE9SWV9QT1MueSwgUkVTRVJWT0lSX1BPUy54IC0gNjIsIFJFU0VSVk9JUl9QT1MueSk7XG5cbiAgICAvLyBDaGFubmVscyB0byBib3RoIHVuZGVyZ3JvdW5kIENodWx0dW5lc1xuICAgIGZvciAoY29uc3QgYyBvZiBDSFVMVFVOX1BPU0lUSU9OUykge1xuICAgICAgZy5saW5lU3R5bGUoMTIsIDB4OTk4YjZkLCAwLjk1KTtcbiAgICAgIGcubGluZUJldHdlZW4oT0JTRVJWQVRPUllfUE9TLngsIE9CU0VSVkFUT1JZX1BPUy55ICsgODIsIGMueCwgYy55KTtcbiAgICAgIGcubGluZVN0eWxlKDYsIGNoRmxvd0NvbG9yLCAwLjk1KTtcbiAgICAgIGcubGluZUJldHdlZW4oT0JTRVJWQVRPUllfUE9TLngsIE9CU0VSVkFUT1JZX1BPUy55ICsgODIsIGMueCwgYy55KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN0cm9rZVBvbHlsaW5lKGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgcHRzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0+KTogdm9pZCB7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyhwdHNbMF0ueCwgcHRzWzBdLnkpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBnLmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgIH1cbiAgICBnLnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1dlYXRoZXIoc25hcDogU2ltU25hcHNob3QsIGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLndlYXRoZXJHcmFwaGljcy5jbGVhcigpO1xuXG4gICAgLy8gRHJvdWdodCB3YXJtIGFtYmVyIGF0bW9zcGhlcmljIHRpbnRcbiAgICBsZXQgdGFyZ2V0QWxwaGEgPSAwO1xuICAgIGlmIChzbmFwLmNhbGVuZGFyLmRyb3VnaHRTZXZlcml0eSA9PT0gJ3NldmVyZScpIHRhcmdldEFscGhhID0gMC4yMjtcbiAgICBlbHNlIGlmIChzbmFwLmNhbGVuZGFyLmRyb3VnaHRTZXZlcml0eSA9PT0gJ21pbGQnKSB0YXJnZXRBbHBoYSA9IDAuMDk7XG4gICAgdGhpcy5kcm91Z2h0VGludFJlY3QuZmlsbEFscGhhID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMuZHJvdWdodFRpbnRSZWN0LmZpbGxBbHBoYSwgdGFyZ2V0QWxwaGEsIDAuMDYpO1xuXG4gICAgLy8gQW5pbWF0ZWQgdHJvcGljYWwgcmFpbiBkdXJpbmcgUmFpbnkgU2Vhc29uIChpZiBub3QgaW4gc2V2ZXJlIGRyb3VnaHQpXG4gICAgY29uc3QgaXNSYWluaW5nID1cbiAgICAgIHNuYXAuY2FsZW5kYXIuc2Vhc29uICE9PSAnZHJ5JyAmJiBzbmFwLmNhbGVuZGFyLmRyb3VnaHRTZXZlcml0eSAhPT0gJ3NldmVyZSc7XG4gICAgaWYgKCFpc1JhaW5pbmcpIHJldHVybjtcblxuICAgIGNvbnN0IGludGVuc2l0eSA9XG4gICAgICBzbmFwLmNhbGVuZGFyLnNlYXNvbiA9PT0gJ21vbnNvb24nXG4gICAgICAgID8gODVcbiAgICAgICAgOiBzbmFwLmNhbGVuZGFyLmRyb3VnaHRTZXZlcml0eSA9PT0gJ21pbGQnXG4gICAgICAgID8gMjhcbiAgICAgICAgOiA1MjtcblxuICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmxpbmVTdHlsZSgxLjgsIDB4YmZlZmZmLCAwLjQyKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGludGVuc2l0eTsgaSsrKSB7XG4gICAgICBjb25zdCBkID0gdGhpcy5yYWluRHJvcHNbaV07XG4gICAgICBpZiAoIXNuYXAucGF1c2VkKSB7XG4gICAgICAgIGQueCAtPSBkLnNwZWVkICogMC4yMiAqIGR0O1xuICAgICAgICBkLnkgKz0gZC5zcGVlZCAqIGR0O1xuICAgICAgICBpZiAoZC55ID4gNDMwKSB7XG4gICAgICAgICAgZC55ID0gLTQzMDtcbiAgICAgICAgICBkLnggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKC02NDAsIDY0MCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMud2VhdGhlckdyYXBoaWNzLmxpbmVCZXR3ZWVuKGQueCwgZC55LCBkLnggLSBkLmxlbiAqIDAuMjIsIGQueSArIGQubGVuKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBDYWxlbmRhckluZm8sIERyb3VnaHRTZXZlcml0eSwgU2Vhc29uS2luZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVE9UQUxfWUVBUlMgPSA1O1xuZXhwb3J0IGNvbnN0IERBWVNfUEVSX1lFQVIgPSAzNjU7XG5leHBvcnQgY29uc3QgVE9UQUxfR09BTF9EQVlTID0gVE9UQUxfWUVBUlMgKiBEQVlTX1BFUl9ZRUFSOyAvLyAxODI1IGRheXNcblxuZXhwb3J0IGNvbnN0IFRaT0xLSU5fTkFNRVMgPSBbXG4gICdJbWl4JywgXCJJaydcIiwgXCJBaydiJ2FsXCIsIFwiSydhblwiLCAnQ2hpa2NoYW4nLFxuICAnS2ltaScsIFwiTWFuaWsnXCIsICdMYW1hdCcsICdNdWx1aycsICdPaycsXG4gICdDaHV3ZW4nLCBcIkViJ1wiLCBcIkInZW5cIiwgJ0l4JywgJ01lbicsXG4gIFwiSydpYidcIiwgXCJLYWInYW5cIiwgXCJFdHonbmFiJ1wiLCAnS2F3YWsnLCAnQWphdycsXG5dO1xuXG5leHBvcnQgY29uc3QgSEFBQl9NT05USFMgPSBbXG4gICdQb3AnLCBcIldvJ1wiLCAnU2lwJywgXCJTb3R6J1wiLCAnU2VrJyxcbiAgJ1h1bCcsIFwiWWF4aydpblwiLCAnTW9sJywgXCJDaCdlblwiLCAnWWF4JyxcbiAgJ1NhaycsICdLZWgnLCAnTWFrJywgXCJLJ2FuaydpblwiLCAnTXV3YW4nLFxuICAnUGF4JywgXCJLJ2F5YWInXCIsIFwiS3Vtayd1XCIsIFwiV2F5ZWInXCIsXG5dO1xuXG4vLyBTZWFzb25hbCB3aW5kb3dzIHdpdGhpbiB0aGUgMzY1LWRheSBIYWFiJyBzb2xhciB5ZWFyOlxuLy8gRGF5IDAuLjg0ICAgKDg1IGRheXMpOiAgRHJ5IFNlYXNvbiAoaWRlYWwgZm9yIGNsZWFyaW5nIGZvcmVzdCAmIGRyZWRnaW5nKVxuLy8gRGF5IDg1Li4xNDkgKDY1IGRheXMpOiAgRWFybHkgUmFpbnMgKGlkZWFsIHBsYW50aW5nIHdpbmRvdyArIDFzdCBaZW5pdGggYXQgZGF5IDEyNS4uMTM0KVxuLy8gRGF5IDE1MC4uMjQ5ICgxMDAgZGF5cyk6IFBlYWsgTW9uc29vbiAocmVzZXJ2b2lyICYgY2h1bHR1bmVzIGZpbGw7IDJuZCBaZW5pdGggYXQgZGF5IDIxNS4uMjI0KVxuLy8gRGF5IDI1MC4uMzA5ICg2MCBkYXlzKTogTGF0ZSBSYWlucyAoaGFydmVzdCAmIGZhbGxvdyByb3RhdGlvbilcbi8vIERheSAzMTAuLjM2NCAoNTUgZGF5cyk6IERyeSBTZWFzb24gcmV0dXJuaW5nXG5cbmV4cG9ydCBjb25zdCBSQUlOX1NUQVJUX0RBWSA9IDg1O1xuZXhwb3J0IGNvbnN0IE1PTlNPT05fU1RBUlRfREFZID0gMTUwO1xuZXhwb3J0IGNvbnN0IExBVEVfUkFJTl9TVEFSVF9EQVkgPSAyNTA7XG5leHBvcnQgY29uc3QgRFJZX1JFVFVSTl9EQVkgPSAzMTA7XG5cbmV4cG9ydCBjb25zdCBaRU5JVEhfV0lORE9XUzogW251bWJlciwgbnVtYmVyXVtdID0gW1xuICBbMTI0LCAxMzNdLFxuICBbMjE0LCAyMjNdLFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldERyb3VnaHRTZXZlcml0eUZvckRheSh0b3RhbERheTogbnVtYmVyKTogRHJvdWdodFNldmVyaXR5IHtcbiAgY29uc3QgeWVhciA9IE1hdGguZmxvb3IodG90YWxEYXkgLyBEQVlTX1BFUl9ZRUFSKSArIDE7XG4gIGNvbnN0IGRheU9mWWVhciA9IHRvdGFsRGF5ICUgREFZU19QRVJfWUVBUjtcblxuICAvLyBZZWFyIDE6IEFidW5kYW50IHJhaW5zIFx1MjAxNCBsZWFybiBtaWxwYSAmIHJlc2Vydm9pciByaHl0aG1cbiAgaWYgKHllYXIgPT09IDEpIHJldHVybiAnbm9uZSc7XG5cbiAgLy8gWWVhciAyOiBNaWxkIGRyeSBzcGVsbCBkdXJpbmcgbGF0ZSBkcnkgc2Vhc29uICYgZGVsYXllZCBlYXJseSByYWluc1xuICBpZiAoeWVhciA9PT0gMikge1xuICAgIGlmIChkYXlPZlllYXIgPj0gNTAgJiYgZGF5T2ZZZWFyIDwgMTM1KSByZXR1cm4gJ21pbGQnO1xuICAgIHJldHVybiAnbm9uZSc7XG4gIH1cblxuICAvLyBZZWFyIDM6IE11bHRpLXllYXIgZHJvdWdodCBiZWdpbnMgXHUyMDE0IHNldmVyZSBkcnkgcGVyaW9kICYgd2VhayBtb25zb29uXG4gIGlmICh5ZWFyID09PSAzKSB7XG4gICAgaWYgKGRheU9mWWVhciA+PSAyMCAmJiBkYXlPZlllYXIgPCAxODUpIHJldHVybiAnc2V2ZXJlJztcbiAgICBpZiAoZGF5T2ZZZWFyID49IDI2MCkgcmV0dXJuICdtaWxkJztcbiAgICByZXR1cm4gJ25vbmUnO1xuICB9XG5cbiAgLy8gWWVhciA0OiBQZWFrIG9mIHRoZSBHcmVhdCBNdWx0aS1ZZWFyIERyb3VnaHQgKHRlc3RzIGNodWx0dW5lcywgcmF0aW9uaW5nLCAmIHRyYWRlISlcbiAgaWYgKHllYXIgPT09IDQpIHtcbiAgICBpZiAoZGF5T2ZZZWFyIDwgMjEwKSByZXR1cm4gJ3NldmVyZSc7XG4gICAgaWYgKGRheU9mWWVhciA8IDI3NSkgcmV0dXJuICdtaWxkJztcbiAgICByZXR1cm4gJ25vbmUnO1xuICB9XG5cbiAgLy8gWWVhciA1OiBSZWNvdmVyeSAmIEZpbmFsIFplbml0aCBIYXJ2ZXN0XG4gIGlmICh5ZWFyID09PSA1KSB7XG4gICAgaWYgKGRheU9mWWVhciA8IDcwKSByZXR1cm4gJ21pbGQnO1xuICAgIHJldHVybiAnbm9uZSc7XG4gIH1cblxuICByZXR1cm4gJ25vbmUnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZUNhbGVuZGFyKHRvdGFsRGF5SW5wdXQ6IG51bWJlcik6IENhbGVuZGFySW5mbyB7XG4gIGNvbnN0IHRvdGFsRGF5ID0gTWF0aC5tYXgoMCwgTWF0aC5mbG9vcih0b3RhbERheUlucHV0KSk7XG4gIGNvbnN0IHllYXIgPSBNYXRoLmZsb29yKHRvdGFsRGF5IC8gREFZU19QRVJfWUVBUikgKyAxO1xuICBjb25zdCBkYXlPZlllYXIgPSB0b3RhbERheSAlIERBWVNfUEVSX1lFQVI7XG5cbiAgLy8gMjYwLWRheSBUem9saydpblxuICBjb25zdCB0em9sa2luSW5kZXggPSB0b3RhbERheSAlIDI2MDtcbiAgY29uc3QgdHpvbGtpbk51bWJlciA9ICh0em9sa2luSW5kZXggJSAxMykgKyAxO1xuICBjb25zdCB0em9sa2luRGF5TmFtZSA9IFRaT0xLSU5fTkFNRVNbdHpvbGtpbkluZGV4ICUgMjBdO1xuXG4gIC8vIDM2NS1kYXkgSGFhYidcbiAgY29uc3QgaGFhYk1vbnRoSWR4ID0gTWF0aC5taW4oMTgsIE1hdGguZmxvb3IoZGF5T2ZZZWFyIC8gMjApKTtcbiAgY29uc3QgaGFhYkRheSA9IGRheU9mWWVhciAtIGhhYWJNb250aElkeCAqIDIwO1xuICBjb25zdCBoYWFiTW9udGhOYW1lID0gSEFBQl9NT05USFNbaGFhYk1vbnRoSWR4XTtcblxuICBsZXQgc2Vhc29uOiBTZWFzb25LaW5kID0gJ2RyeSc7XG4gIGxldCBzZWFzb25MYWJlbCA9ICdEcnkgU2Vhc29uJztcbiAgaWYgKGRheU9mWWVhciA+PSBSQUlOX1NUQVJUX0RBWSAmJiBkYXlPZlllYXIgPCBNT05TT09OX1NUQVJUX0RBWSkge1xuICAgIHNlYXNvbiA9ICdlYXJseV9yYWluJztcbiAgICBzZWFzb25MYWJlbCA9ICdFYXJseSBSYWlucyc7XG4gIH0gZWxzZSBpZiAoZGF5T2ZZZWFyID49IE1PTlNPT05fU1RBUlRfREFZICYmIGRheU9mWWVhciA8IExBVEVfUkFJTl9TVEFSVF9EQVkpIHtcbiAgICBzZWFzb24gPSAnbW9uc29vbic7XG4gICAgc2Vhc29uTGFiZWwgPSAnUGVhayBNb25zb29uJztcbiAgfSBlbHNlIGlmIChkYXlPZlllYXIgPj0gTEFURV9SQUlOX1NUQVJUX0RBWSAmJiBkYXlPZlllYXIgPCBEUllfUkVUVVJOX0RBWSkge1xuICAgIHNlYXNvbiA9ICdsYXRlX3JhaW4nO1xuICAgIHNlYXNvbkxhYmVsID0gJ0xhdGUgUmFpbnMnO1xuICB9XG5cbiAgY29uc3QgaXNaZW5pdGggPSBaRU5JVEhfV0lORE9XUy5zb21lKChbYSwgYl0pID0+IGRheU9mWWVhciA+PSBhICYmIGRheU9mWWVhciA8PSBiKTtcblxuICAvLyBEYXlzIHRvIG5leHQgemVuaXRoXG4gIGxldCBkYXlzVG9OZXh0WmVuaXRoID0gOTk5O1xuICBmb3IgKGNvbnN0IFtzdGFydF0gb2YgWkVOSVRIX1dJTkRPV1MpIHtcbiAgICBjb25zdCBkaWZmID0gc3RhcnQgPj0gZGF5T2ZZZWFyID8gc3RhcnQgLSBkYXlPZlllYXIgOiBEQVlTX1BFUl9ZRUFSIC0gZGF5T2ZZZWFyICsgc3RhcnQ7XG4gICAgaWYgKGRpZmYgPCBkYXlzVG9OZXh0WmVuaXRoKSBkYXlzVG9OZXh0WmVuaXRoID0gZGlmZjtcbiAgfVxuICBpZiAoaXNaZW5pdGgpIGRheXNUb05leHRaZW5pdGggPSAwO1xuXG4gIC8vIERheXMgdG8gbmV4dCByYWluIHdpbmRvd1xuICBsZXQgZGF5c1RvTmV4dFJhaW4gPSAwO1xuICBpZiAoc2Vhc29uID09PSAnZHJ5Jykge1xuICAgIGRheXNUb05leHRSYWluID0gZGF5T2ZZZWFyIDwgUkFJTl9TVEFSVF9EQVlcbiAgICAgID8gUkFJTl9TVEFSVF9EQVkgLSBkYXlPZlllYXJcbiAgICAgIDogREFZU19QRVJfWUVBUiAtIGRheU9mWWVhciArIFJBSU5fU1RBUlRfREFZO1xuICB9XG5cbiAgY29uc3QgZHJvdWdodFNldmVyaXR5ID0gZ2V0RHJvdWdodFNldmVyaXR5Rm9yRGF5KHRvdGFsRGF5KTtcblxuICAvLyBGb3JlY2FzdCBtZXNzYWdlXG4gIGxldCBmb3JlY2FzdFRleHQgPSAnJztcbiAgaWYgKGRyb3VnaHRTZXZlcml0eSA9PT0gJ3NldmVyZScpIHtcbiAgICBmb3JlY2FzdFRleHQgPSAnU0VWRVJFIERST1VHSFQgXHUwMEI3IFJhdGlvbiB3YXRlciAmIHJlbHkgb24gY2h1bHR1bmVzISc7XG4gIH0gZWxzZSBpZiAoZHJvdWdodFNldmVyaXR5ID09PSAnbWlsZCcpIHtcbiAgICBmb3JlY2FzdFRleHQgPSAnRHJ5IFNwZWxsIEFjdGl2ZSBcdTAwQjcgQ29uc2VydmUgd2F0ZXIgJiBtYWludGFpbiB0cmFkZS4nO1xuICB9IGVsc2UgaWYgKGlzWmVuaXRoKSB7XG4gICAgZm9yZWNhc3RUZXh0ID0gJ1plbml0aCBBbGlnbm1lbnQhICsyMCUgeWllbGQgb24gbmV3bHkgcGxhbnRlZCBtaWxwYXMuJztcbiAgfSBlbHNlIGlmICh5ZWFyID09PSAyICYmIGRheU9mWWVhciA+PSAyODApIHtcbiAgICBmb3JlY2FzdFRleHQgPSAnQXN0cm9ub21lcnMgd2FybjogTXVsdGkteWVhciBkcm91Z2h0IGxvb21zIGluIFllYXIgMyEnO1xuICB9IGVsc2UgaWYgKHNlYXNvbiA9PT0gJ2RyeScpIHtcbiAgICBmb3JlY2FzdFRleHQgPSBgUmFpbnMgaW4gJHtkYXlzVG9OZXh0UmFpbn1kIFx1MDBCNyBHb29kIHdpbmRvdyB0byBDbGVhciAmIERyZWRnZS5gO1xuICB9IGVsc2UgaWYgKHNlYXNvbiA9PT0gJ2Vhcmx5X3JhaW4nKSB7XG4gICAgZm9yZWNhc3RUZXh0ID0gYFBsYW50aW5nIFdpbmRvdyBcdTAwQjcgTmV4dCBaZW5pdGggaW4gJHtkYXlzVG9OZXh0WmVuaXRofWQuYDtcbiAgfSBlbHNlIGlmIChzZWFzb24gPT09ICdtb25zb29uJykge1xuICAgIGZvcmVjYXN0VGV4dCA9ICdIZWF2eSBNb25zb29uIFx1MDBCNyBEaXZlcnQgcGxhemEgcnVub2ZmIHRvIGZpbGwgY2h1bHR1bmVzLic7XG4gIH0gZWxzZSB7XG4gICAgZm9yZWNhc3RUZXh0ID0gJ0xhdGUgUmFpbnMgXHUwMEI3IEhhcnZlc3QgY3JvcHMgJiByZXN0IHdvcm4gcGxvdHMgRmFsbG93Lic7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIHRvdGFsRGF5LFxuICAgIHllYXIsXG4gICAgZGF5T2ZZZWFyLFxuICAgIHR6b2xraW5OdW1iZXIsXG4gICAgdHpvbGtpbkRheU5hbWUsXG4gICAgdHpvbGtpbkluZGV4LFxuICAgIGhhYWJEYXksXG4gICAgaGFhYk1vbnRoTmFtZSxcbiAgICBzZWFzb24sXG4gICAgc2Vhc29uTGFiZWwsXG4gICAgaXNaZW5pdGgsXG4gICAgZGF5c1RvTmV4dFplbml0aCxcbiAgICBkYXlzVG9OZXh0UmFpbixcbiAgICBkcm91Z2h0U2V2ZXJpdHksXG4gICAgZm9yZWNhc3RUZXh0LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNvbXB1dGVDYWxlbmRhciwgVE9UQUxfR09BTF9EQVlTIH0gZnJvbSAnLi9jYWxlbmRhcic7XG5pbXBvcnQge1xuICBDYWxlbmRhckluZm8sXG4gIEdhbWVTY3JlZW4sXG4gIE1pbHBhUGxvdCxcbiAgUG9saXR5LFxuICBTZWxlY3Rpb25UYXJnZXQsXG4gIFNpbUV2ZW50LFxuICBTaW1TbmFwc2hvdCxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbi8vIERheXMgcGVyIHJlYWwgc2Vjb25kIGF0IDF4IHNwZWVkIChzbyBhIDM2NS1kYXkgeWVhciB0YWtlcyB+NzNzIGF0IDF4LCB+MThzIGF0IDR4KVxuZXhwb3J0IGNvbnN0IEJBU0VfREFZU19QRVJfU0VDT05EID0gNS4wO1xuXG5leHBvcnQgY29uc3QgUExPVF9MQVlPVVQ6IEFycmF5PHsgbmFtZTogc3RyaW5nOyB4OiBudW1iZXI7IHk6IG51bWJlciB9PiA9IFtcbiAgeyBuYW1lOiAnTm9ydGgtV2VzdCBUZXJyYWNlJywgeDogLTM0MCwgeTogLTE4MCB9LFxuICB7IG5hbWU6ICdOb3J0aCBDYW5vcHknLCB4OiAtMTY1LCB5OiAtMjM1IH0sXG4gIHsgbmFtZTogJ05vcnRoLUVhc3QgQ2xlYXJpbmcnLCB4OiAxNzUsIHk6IC0yMzUgfSxcbiAgeyBuYW1lOiAnRWFzdCBSaXZlcmJhbmsnLCB4OiAzNTAsIHk6IC0xNzAgfSxcbiAgeyBuYW1lOiAnV2VzdCBGb3Jlc3QtR2FyZGVuJywgeDogLTM2NSwgeTogMjAgfSxcbiAgeyBuYW1lOiAnU291dGgtV2VzdCBNaWxwYScsIHg6IC0yOTUsIHk6IDE2OCB9LFxuICB7IG5hbWU6ICdTb3V0aCBCYXNpbiBQbG90JywgeDogMTc1LCB5OiAxODUgfSxcbiAgeyBuYW1lOiAnRWFzdCBGbG9vZHBsYWluJywgeDogMzU1LCB5OiAzNSB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IFJFU0VSVk9JUl9QT1MgPSB7IHg6IDI0NSwgeTogLTIwIH07XG5leHBvcnQgY29uc3QgQ0hVTFRVTl9QT1NJVElPTlMgPSBbXG4gIHsgeDogLTE1NSwgeTogOTUgfSxcbiAgeyB4OiAxMzAsIHk6IDEwNSB9LFxuXTtcbmV4cG9ydCBjb25zdCBPQlNFUlZBVE9SWV9QT1MgPSB7IHg6IDAsIHk6IC0xOCB9O1xuXG5leHBvcnQgY2xhc3MgU2ltdWxhdGlvbiB7XG4gIHB1YmxpYyBzY3JlZW46IEdhbWVTY3JlZW4gPSAndGl0bGUnO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG4gIHB1YmxpYyBzcGVlZDogMSB8IDIgfCA0ID0gMTtcblxuICBwdWJsaWMgZGF5QWNjdW11bGF0b3IgPSAwO1xuICBwdWJsaWMgdG90YWxEYXkgPSAwO1xuICBwdWJsaWMgY2FsZW5kYXI6IENhbGVuZGFySW5mbyA9IGNvbXB1dGVDYWxlbmRhcigwKTtcblxuICBwdWJsaWMgcG9wdWxhdGlvbiA9IDE4MDtcbiAgcHVibGljIG1heFBvcHVsYXRpb25SZWFjaGVkID0gMTgwO1xuICBwdWJsaWMgZm9vZCA9IDI2MDtcbiAgcHVibGljIHJlc2Vydm9pcldhdGVyID0gNDgwO1xuICBwdWJsaWMgcmVzZXJ2b2lyQ2FwYWNpdHkgPSA2MDA7XG4gIHB1YmxpYyBjaHVsdHVuV2F0ZXIgPSAxNjA7XG4gIHB1YmxpYyBjaHVsdHVuQ2FwYWNpdHkgPSAzMjA7XG4gIHB1YmxpYyBkaXZlcnRSdW5vZmYgPSBmYWxzZTtcbiAgcHVibGljIHdhdGVyUmF0aW9uaW5nID0gZmFsc2U7XG4gIHB1YmxpYyBqYWRlUHJlc3RpZ2UgPSAzO1xuICBwdWJsaWMgZHJlZGdlQ29vbGRvd25EYXlzID0gMDtcbiAgcHVibGljIHRvdGFsSGFydmVzdHMgPSAwO1xuICBwdWJsaWMgZW5kUmVhc29uID0gJyc7XG5cbiAgcHVibGljIHBsb3RzOiBNaWxwYVBsb3RbXSA9IFtdO1xuICBwdWJsaWMgcG9saXRpZXM6IFBvbGl0eVtdID0gW107XG4gIHB1YmxpYyBzZWxlY3Rpb246IFNlbGVjdGlvblRhcmdldCA9IHsga2luZDogJ29ic2VydmF0b3J5JyB9O1xuXG4gIHByaXZhdGUgZXZlbnRRdWV1ZTogU2ltRXZlbnRbXSA9IFtdO1xuICBwcml2YXRlIGxhc3RTZWFzb24gPSB0aGlzLmNhbGVuZGFyLnNlYXNvbjtcbiAgcHJpdmF0ZSBsYXN0RHJvdWdodCA9IHRoaXMuY2FsZW5kYXIuZHJvdWdodFNldmVyaXR5O1xuICBwcml2YXRlIGxhc3RaZW5pdGggPSB0aGlzLmNhbGVuZGFyLmlzWmVuaXRoO1xuICBwcml2YXRlIHRpY2tTb3VuZENvdW50ZXIgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMucmVzZXQoJ3RpdGxlJyk7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQoaW5pdGlhbFNjcmVlbjogR2FtZVNjcmVlbiA9ICdwbGF5aW5nJyk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gaW5pdGlhbFNjcmVlbjtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuICAgIHRoaXMuZGF5QWNjdW11bGF0b3IgPSAwO1xuICAgIHRoaXMudG90YWxEYXkgPSA0MDsgLy8gU3RhcnQgbGF0ZSBEcnkgU2Vhc29uLCA0NSBkYXlzIGJlZm9yZSBFYXJseSBSYWlucyFcbiAgICB0aGlzLmNhbGVuZGFyID0gY29tcHV0ZUNhbGVuZGFyKHRoaXMudG90YWxEYXkpO1xuICAgIHRoaXMubGFzdFNlYXNvbiA9IHRoaXMuY2FsZW5kYXIuc2Vhc29uO1xuICAgIHRoaXMubGFzdERyb3VnaHQgPSB0aGlzLmNhbGVuZGFyLmRyb3VnaHRTZXZlcml0eTtcbiAgICB0aGlzLmxhc3RaZW5pdGggPSB0aGlzLmNhbGVuZGFyLmlzWmVuaXRoO1xuICAgIHRoaXMudGlja1NvdW5kQ291bnRlciA9IDA7XG5cbiAgICB0aGlzLnBvcHVsYXRpb24gPSAxODA7XG4gICAgdGhpcy5tYXhQb3B1bGF0aW9uUmVhY2hlZCA9IDE4MDtcbiAgICB0aGlzLmZvb2QgPSAyNjA7XG4gICAgdGhpcy5yZXNlcnZvaXJXYXRlciA9IDQ2MDtcbiAgICB0aGlzLnJlc2Vydm9pckNhcGFjaXR5ID0gNjAwO1xuICAgIHRoaXMuY2h1bHR1bldhdGVyID0gMTUwO1xuICAgIHRoaXMuY2h1bHR1bkNhcGFjaXR5ID0gMzIwO1xuICAgIHRoaXMuZGl2ZXJ0UnVub2ZmID0gZmFsc2U7XG4gICAgdGhpcy53YXRlclJhdGlvbmluZyA9IGZhbHNlO1xuICAgIHRoaXMuamFkZVByZXN0aWdlID0gMztcbiAgICB0aGlzLmRyZWRnZUNvb2xkb3duRGF5cyA9IDA7XG4gICAgdGhpcy50b3RhbEhhcnZlc3RzID0gMDtcbiAgICB0aGlzLmVuZFJlYXNvbiA9ICcnO1xuICAgIHRoaXMuc2VsZWN0aW9uID0geyBraW5kOiAnb2JzZXJ2YXRvcnknIH07XG4gICAgdGhpcy5ldmVudFF1ZXVlID0gW107XG5cbiAgICAvLyBJbml0aWFsaXplIDggbWlscGEgcGxvdHMgd2l0aCBhIGxpdmVseSBzdGFydGluZyBtaXhcbiAgICB0aGlzLnBsb3RzID0gUExPVF9MQVlPVVQubWFwKChjZmcsIGlkeCkgPT4ge1xuICAgICAgbGV0IHN0YXRlOiBNaWxwYVBsb3RbJ3N0YXRlJ10gPSAnZm9yZXN0JztcbiAgICAgIGxldCBncm93dGggPSAwO1xuICAgICAgbGV0IHNvaWxGZXJ0aWxpdHkgPSA5NDtcbiAgICAgIGlmIChpZHggPT09IDAgfHwgaWR4ID09PSAzKSB7XG4gICAgICAgIHN0YXRlID0gJ2NsZWFyZWQnO1xuICAgICAgICBzb2lsRmVydGlsaXR5ID0gOTg7XG4gICAgICB9IGVsc2UgaWYgKGlkeCA9PT0gNCkge1xuICAgICAgICBzdGF0ZSA9ICdncm93aW5nJztcbiAgICAgICAgZ3Jvd3RoID0gNDI7XG4gICAgICAgIHNvaWxGZXJ0aWxpdHkgPSA4ODtcbiAgICAgIH0gZWxzZSBpZiAoaWR4ID09PSA2KSB7XG4gICAgICAgIHN0YXRlID0gJ2ZhbGxvdyc7XG4gICAgICAgIHNvaWxGZXJ0aWxpdHkgPSA2ODtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7XG4gICAgICAgIGlkOiBpZHgsXG4gICAgICAgIG5hbWU6IGNmZy5uYW1lLFxuICAgICAgICB4OiBjZmcueCxcbiAgICAgICAgeTogY2ZnLnksXG4gICAgICAgIHN0YXRlLFxuICAgICAgICBzb2lsRmVydGlsaXR5LFxuICAgICAgICBncm93dGgsXG4gICAgICAgIGZhbGxvd1Byb2dyZXNzOiBzdGF0ZSA9PT0gJ2ZhbGxvdycgPyA0MCA6IDAsXG4gICAgICAgIGNvbnNlY3V0aXZlQ3JvcHM6IDAsXG4gICAgICAgIHplbml0aEJsZXNzZWQ6IGZhbHNlLFxuICAgICAgICBoeWRyYXRpb246IDc1LFxuICAgICAgfTtcbiAgICB9KTtcblxuICAgIC8vIEluaXRpYWxpemUgMyBuZWlnaGJvcmluZyBNYXlhIHBvbGl0aWVzXG4gICAgdGhpcy5wb2xpdGllcyA9IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd5YXhraW4nLFxuICAgICAgICBuYW1lOiBcIllheGsnaW4gVmFsbGV5XCIsXG4gICAgICAgIHNwZWNpYWx0eTogJ1JpdmVyLXZhbGxleSBNYWl6ZSBHcm93ZXJzJyxcbiAgICAgICAgdHJ1c3Q6IDcyLFxuICAgICAgICBpbXBvcnREYXlzTGVmdDogMjYsXG4gICAgICAgIGZvb2RQZXJJbXBvcnQ6IDQyLFxuICAgICAgICB3YXRlckJvbnVzUGVySW1wb3J0OiAwLFxuICAgICAgICBicm9rZW5XYXJuaW5nU2VudDogZmFsc2UsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2thbmJhbGFtJyxcbiAgICAgICAgbmFtZTogXCJLJ2FuYidhbGFtXCIsXG4gICAgICAgIHNwZWNpYWx0eTogJ0hpZ2hsYW5kIE9ic2lkaWFuICYgR3JhaW4nLFxuICAgICAgICB0cnVzdDogNjAsXG4gICAgICAgIGltcG9ydERheXNMZWZ0OiAzMixcbiAgICAgICAgZm9vZFBlckltcG9ydDogMzQsXG4gICAgICAgIHdhdGVyQm9udXNQZXJJbXBvcnQ6IDE4LFxuICAgICAgICBicm9rZW5XYXJuaW5nU2VudDogZmFsc2UsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NoYWtoYScsXG4gICAgICAgIG5hbWU6IFwiQ2hha2hhJyBDb2FzdFwiLFxuICAgICAgICBzcGVjaWFsdHk6ICdTYWx0LCBEcmllZCBGaXNoICYgV2F0ZXItQmVhcmVycycsXG4gICAgICAgIHRydXN0OiA1MixcbiAgICAgICAgaW1wb3J0RGF5c0xlZnQ6IDM2LFxuICAgICAgICBmb29kUGVySW1wb3J0OiAyOCxcbiAgICAgICAgd2F0ZXJCb251c1BlckltcG9ydDogMzUsXG4gICAgICAgIGJyb2tlbldhcm5pbmdTZW50OiBmYWxzZSxcbiAgICAgIH0sXG4gICAgXTtcbiAgfVxuXG4gIHB1YmxpYyBkcmFpbkV2ZW50cygpOiBTaW1FdmVudFtdIHtcbiAgICBpZiAodGhpcy5ldmVudFF1ZXVlLmxlbmd0aCA9PT0gMCkgcmV0dXJuIFtdO1xuICAgIGNvbnN0IGNvcHkgPSB0aGlzLmV2ZW50UXVldWU7XG4gICAgdGhpcy5ldmVudFF1ZXVlID0gW107XG4gICAgcmV0dXJuIGNvcHk7XG4gIH1cblxuICBwcml2YXRlIGVtaXQoZXY6IFNpbUV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5ldmVudFF1ZXVlLnB1c2goZXYpO1xuICB9XG5cbiAgcHVibGljIHNldFNlbGVjdGlvbih0YXJnZXQ6IFNlbGVjdGlvblRhcmdldCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0aW9uID0gdGFyZ2V0O1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdjbGljaycgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U3BlZWQoc3BlZWQ6IDEgfCAyIHwgNCk6IHZvaWQge1xuICAgIHRoaXMuc3BlZWQgPSBzcGVlZDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdjbGljaycgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICB0aGlzLnBhdXNlZCA9ICF0aGlzLnBhdXNlZDtcbiAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAnY2xpY2snIH0pO1xuICB9XG5cbiAgcHVibGljIHN0ZXAoZHRTZWNvbmRzOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNsYW1wZWREdCA9IE1hdGgubWluKGR0U2Vjb25kcywgMC4yNSk7XG4gICAgdGhpcy5kYXlBY2N1bXVsYXRvciArPSBjbGFtcGVkRHQgKiBCQVNFX0RBWVNfUEVSX1NFQ09ORCAqIHRoaXMuc3BlZWQ7XG5cbiAgICBsZXQgYWR2YW5jZWQgPSBmYWxzZTtcbiAgICB3aGlsZSAodGhpcy5kYXlBY2N1bXVsYXRvciA+PSAxKSB7XG4gICAgICB0aGlzLmRheUFjY3VtdWxhdG9yIC09IDE7XG4gICAgICB0aGlzLmFkdmFuY2VPbmVEYXkoKTtcbiAgICAgIGFkdmFuY2VkID0gdHJ1ZTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSBicmVhaztcbiAgICB9XG4gICAgcmV0dXJuIGFkdmFuY2VkO1xuICB9XG5cbiAgcHVibGljIGFkdmFuY2VCeVNlY29uZHNEZXRlcm1pbmlzdGljKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgZGF5cyA9IE1hdGgubWF4KDAsIHNlY29uZHMgKiBCQVNFX0RBWVNfUEVSX1NFQ09ORCAqIHRoaXMuc3BlZWQpO1xuICAgIHRoaXMuZGF5QWNjdW11bGF0b3IgKz0gZGF5cztcbiAgICB3aGlsZSAodGhpcy5kYXlBY2N1bXVsYXRvciA+PSAxKSB7XG4gICAgICB0aGlzLmRheUFjY3VtdWxhdG9yIC09IDE7XG4gICAgICB0aGlzLmFkdmFuY2VPbmVEYXkoKTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSBicmVhaztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFkdmFuY2VPbmVEYXkoKTogdm9pZCB7XG4gICAgdGhpcy50b3RhbERheSArPSAxO1xuICAgIHRoaXMuY2FsZW5kYXIgPSBjb21wdXRlQ2FsZW5kYXIodGhpcy50b3RhbERheSk7XG5cbiAgICBpZiAodGhpcy5kcmVkZ2VDb29sZG93bkRheXMgPiAwKSB7XG4gICAgICB0aGlzLmRyZWRnZUNvb2xkb3duRGF5cyAtPSAxO1xuICAgIH1cblxuICAgIC8vIFBlcmlvZGljIGdlbnRsZSB3b29kZW4gY2FsZW5kYXIgdGljayBldmVyeSAxMCBkYXlzIChoYWxmIGEgSGFhYicgbW9udGgpXG4gICAgdGhpcy50aWNrU291bmRDb3VudGVyICs9IDE7XG4gICAgaWYgKHRoaXMudGlja1NvdW5kQ291bnRlciA+PSAxMCkge1xuICAgICAgdGhpcy50aWNrU291bmRDb3VudGVyID0gMDtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICd0aWNrJyB9KTtcbiAgICB9XG5cbiAgICAvLyBEZXRlY3Qgc2Vhc29uIC8gemVuaXRoIC8gZHJvdWdodCB0cmFuc2l0aW9uc1xuICAgIGlmICh0aGlzLmNhbGVuZGFyLnNlYXNvbiAhPT0gdGhpcy5sYXN0U2Vhc29uKSB7XG4gICAgICBpZiAodGhpcy5jYWxlbmRhci5zZWFzb24gPT09ICdlYXJseV9yYWluJykge1xuICAgICAgICB0aGlzLmVtaXQoe1xuICAgICAgICAgIHR5cGU6ICd0b2FzdCcsXG4gICAgICAgICAgdGV4dDogJ1x1RDgzQ1x1REYyN1x1RkUwRiBFYXJseSBSYWlucyBhcnJpdmUhIElkZWFsIHdpbmRvdyB0byBwbGFudCBjbGVhcmVkIG1pbHBhIHBsb3RzLicsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAncmFpbicgfSk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuY2FsZW5kYXIuc2Vhc29uID09PSAnbW9uc29vbicpIHtcbiAgICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgICAgIHRleHQ6ICdcdUQ4M0NcdURGMEEgUGVhayBNb25zb29uISBSZXNlcnZvaXJzIHJlZmlsbFx1MjAxNGRpdmVydCBydW5vZmYgdG8gY2h1bHR1bmVzIScsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAncmFpbicgfSk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuY2FsZW5kYXIuc2Vhc29uID09PSAnZHJ5Jykge1xuICAgICAgICB0aGlzLmVtaXQoe1xuICAgICAgICAgIHR5cGU6ICd0b2FzdCcsXG4gICAgICAgICAgdGV4dDogJ1x1MjYwMFx1RkUwRiBEcnkgU2Vhc29uIGJlZ2lucy4gQ2xlYXIgZm9yZXN0IHBsb3RzIGFuZCBkcmVkZ2UgdGhlIHJlc2Vydm9pci4nLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICAgIHRoaXMubGFzdFNlYXNvbiA9IHRoaXMuY2FsZW5kYXIuc2Vhc29uO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmNhbGVuZGFyLmlzWmVuaXRoICYmICF0aGlzLmxhc3RaZW5pdGgpIHtcbiAgICAgIHRoaXMuamFkZVByZXN0aWdlICs9IDI7XG4gICAgICB0aGlzLmVtaXQoe1xuICAgICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgICB0ZXh0OiAnXHUyNjAwXHVGRTBGIFplbml0aCBTdW4gQWxpZ25tZW50ISArMiBKYWRlIFByZXN0aWdlICYgKzIwJSB5aWVsZCBmb3IgY3JvcHMgcGxhbnRlZCBub3chJyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgdHlwZTogJ2Zsb2F0aW5nJyxcbiAgICAgICAgdGV4dDogJysyIEphZGUgKFplbml0aCknLFxuICAgICAgICB4OiBPQlNFUlZBVE9SWV9QT1MueCxcbiAgICAgICAgeTogT0JTRVJWQVRPUllfUE9TLnkgLSA0MCxcbiAgICAgICAgY29sb3I6ICcjZjJjMTRlJyxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ2hhcnZlc3QnIH0pO1xuICAgIH1cbiAgICB0aGlzLmxhc3RaZW5pdGggPSB0aGlzLmNhbGVuZGFyLmlzWmVuaXRoO1xuXG4gICAgaWYgKHRoaXMuY2FsZW5kYXIuZHJvdWdodFNldmVyaXR5ICE9PSB0aGlzLmxhc3REcm91Z2h0KSB7XG4gICAgICBpZiAodGhpcy5jYWxlbmRhci5kcm91Z2h0U2V2ZXJpdHkgPT09ICdzZXZlcmUnKSB7XG4gICAgICAgIHRoaXMuZW1pdCh7XG4gICAgICAgICAgdHlwZTogJ3RvYXN0JyxcbiAgICAgICAgICB0ZXh0OiAnXHVEODNEXHVERDI1IFNFVkVSRSBEUk9VR0hUISBSaXZlcmJlZHMgZHJ5IHVwXHUyMDE0ZW5hYmxlIFdhdGVyIFJhdGlvbmluZyAmIHJlbHkgb24gQ2h1bHR1bmVzIScsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAnZHJvdWdodCcgfSk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuY2FsZW5kYXIuZHJvdWdodFNldmVyaXR5ID09PSAnbWlsZCcpIHtcbiAgICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgICAgIHRleHQ6ICdcdTI2QTBcdUZFMEYgRHJ5IFNwZWxsIHNldHRsZXMgb3ZlciB0aGUgcmFpbmZvcmVzdC4gV2F0Y2ggcmVzZXJ2b2lyIGxldmVscyBjYXJlZnVsbHkuJyxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdkcm91Z2h0JyB9KTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5sYXN0RHJvdWdodCAhPT0gJ25vbmUnKSB7XG4gICAgICAgIHRoaXMuZW1pdCh7XG4gICAgICAgICAgdHlwZTogJ3RvYXN0JyxcbiAgICAgICAgICB0ZXh0OiAnXHVEODNDXHVERjNGIFRoZSByYWlucyByZXR1cm4hIERyb3VnaHQgcHJlc3N1cmUgZWFzZXMgYWNyb3NzIHRoZSBiYXNpbi4nLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ3JhaW4nIH0pO1xuICAgICAgfVxuICAgICAgdGhpcy5sYXN0RHJvdWdodCA9IHRoaXMuY2FsZW5kYXIuZHJvdWdodFNldmVyaXR5O1xuICAgIH1cblxuICAgIC8vIDEuIEh5ZHJvbG9neTogUmFpbiBpbmZsb3csIGV2YXBvcmF0aW9uLCBzaWx0YXRpb24sIGFuZCBwb3B1bGF0aW9uIGNvbnN1bXB0aW9uXG4gICAgbGV0IHJhaW5JbmZsb3cgPSAwO1xuICAgIGlmICh0aGlzLmNhbGVuZGFyLnNlYXNvbiA9PT0gJ2Vhcmx5X3JhaW4nKSByYWluSW5mbG93ID0gOC41O1xuICAgIGVsc2UgaWYgKHRoaXMuY2FsZW5kYXIuc2Vhc29uID09PSAnbW9uc29vbicpIHJhaW5JbmZsb3cgPSAxNS4wO1xuICAgIGVsc2UgaWYgKHRoaXMuY2FsZW5kYXIuc2Vhc29uID09PSAnbGF0ZV9yYWluJykgcmFpbkluZmxvdyA9IDYuMDtcbiAgICBlbHNlIHJhaW5JbmZsb3cgPSAwLjY7XG5cbiAgICBpZiAodGhpcy5jYWxlbmRhci5kcm91Z2h0U2V2ZXJpdHkgPT09ICdtaWxkJykgcmFpbkluZmxvdyAqPSAwLjQ1O1xuICAgIGVsc2UgaWYgKHRoaXMuY2FsZW5kYXIuZHJvdWdodFNldmVyaXR5ID09PSAnc2V2ZXJlJykgcmFpbkluZmxvdyAqPSAwLjE0O1xuXG4gICAgLy8gRGlzdHJpYnV0ZSByYWluIGJldHdlZW4gc3VyZmFjZSByZXNlcnZvaXIgYW5kIHVuZGVyZ3JvdW5kIGNodWx0dW5lc1xuICAgIGlmICh0aGlzLmRpdmVydFJ1bm9mZikge1xuICAgICAgY29uc3QgdG9DaHVsdHVuID0gcmFpbkluZmxvdyAqIDAuNTI7XG4gICAgICBjb25zdCB0b1Jlc2Vydm9pciA9IHJhaW5JbmZsb3cgKiAwLjQ4O1xuICAgICAgdGhpcy5jaHVsdHVuV2F0ZXIgPSBNYXRoLm1pbih0aGlzLmNodWx0dW5DYXBhY2l0eSwgdGhpcy5jaHVsdHVuV2F0ZXIgKyB0b0NodWx0dW4pO1xuICAgICAgdGhpcy5yZXNlcnZvaXJXYXRlciA9IE1hdGgubWluKHRoaXMucmVzZXJ2b2lyQ2FwYWNpdHksIHRoaXMucmVzZXJ2b2lyV2F0ZXIgKyB0b1Jlc2Vydm9pcik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHRvQ2h1bHR1biA9IHJhaW5JbmZsb3cgKiAwLjEyO1xuICAgICAgY29uc3QgdG9SZXNlcnZvaXIgPSByYWluSW5mbG93ICogMC44ODtcbiAgICAgIHRoaXMuY2h1bHR1bldhdGVyID0gTWF0aC5taW4odGhpcy5jaHVsdHVuQ2FwYWNpdHksIHRoaXMuY2h1bHR1bldhdGVyICsgdG9DaHVsdHVuKTtcbiAgICAgIHRoaXMucmVzZXJ2b2lyV2F0ZXIgPSBNYXRoLm1pbih0aGlzLnJlc2Vydm9pckNhcGFjaXR5LCB0aGlzLnJlc2Vydm9pcldhdGVyICsgdG9SZXNlcnZvaXIpO1xuICAgIH1cblxuICAgIC8vIFN1cmZhY2UgZXZhcG9yYXRpb24gKGNodWx0dW5lcyBhcmUgdW5kZXJncm91bmQgJiBzZWFsZWQgXHUyMDE0IHplcm8gZXZhcG9yYXRpb24hKVxuICAgIGxldCBldmFwID0gdGhpcy5jYWxlbmRhci5zZWFzb24gPT09ICdkcnknID8gMi40IDogMS4wO1xuICAgIGlmICh0aGlzLmNhbGVuZGFyLmRyb3VnaHRTZXZlcml0eSA9PT0gJ21pbGQnKSBldmFwICs9IDEuNjtcbiAgICBpZiAodGhpcy5jYWxlbmRhci5kcm91Z2h0U2V2ZXJpdHkgPT09ICdzZXZlcmUnKSBldmFwICs9IDMuNjtcbiAgICB0aGlzLnJlc2Vydm9pcldhdGVyID0gTWF0aC5tYXgoMCwgdGhpcy5yZXNlcnZvaXJXYXRlciAtIGV2YXApO1xuXG4gICAgLy8gR2VudGxlIG1vbnNvb24gc2lsdGF0aW9uIHJlZHVjZXMgdW4tZHJlZGdlZCByZXNlcnZvaXIgY2FwYWNpdHkgZG93biB0byBmbG9vciA0MjBcbiAgICBpZiAodGhpcy5jYWxlbmRhci5zZWFzb24gPT09ICdtb25zb29uJyAmJiB0aGlzLnJlc2Vydm9pckNhcGFjaXR5ID4gNDIwKSB7XG4gICAgICB0aGlzLnJlc2Vydm9pckNhcGFjaXR5ID0gTWF0aC5tYXgoNDIwLCB0aGlzLnJlc2Vydm9pckNhcGFjaXR5IC0gMC4yNSk7XG4gICAgICB0aGlzLnJlc2Vydm9pcldhdGVyID0gTWF0aC5taW4odGhpcy5yZXNlcnZvaXJXYXRlciwgdGhpcy5yZXNlcnZvaXJDYXBhY2l0eSk7XG4gICAgfVxuXG4gICAgLy8gV2F0ZXIgY29uc3VtcHRpb24gYnkgcG9wdWxhdGlvblxuICAgIGNvbnN0IHJhdGlvbk11bHQgPSB0aGlzLndhdGVyUmF0aW9uaW5nID8gMC42MiA6IDEuMDtcbiAgICBsZXQgd2F0ZXJOZWVkID0gKHRoaXMucG9wdWxhdGlvbiAqIDAuMDIyKSAqIHJhdGlvbk11bHQ7XG5cbiAgICAvLyBEcmF3IGZyb20gc3VyZmFjZSByZXNlcnZvaXIgZmlyc3QsIHRoZW4gc2VhbGVkIGNodWx0dW5lc1xuICAgIGlmICh0aGlzLnJlc2Vydm9pcldhdGVyID49IHdhdGVyTmVlZCkge1xuICAgICAgdGhpcy5yZXNlcnZvaXJXYXRlciAtPSB3YXRlck5lZWQ7XG4gICAgICB3YXRlck5lZWQgPSAwO1xuICAgIH0gZWxzZSB7XG4gICAgICB3YXRlck5lZWQgLT0gdGhpcy5yZXNlcnZvaXJXYXRlcjtcbiAgICAgIHRoaXMucmVzZXJ2b2lyV2F0ZXIgPSAwO1xuICAgICAgaWYgKHRoaXMuY2h1bHR1bldhdGVyID49IHdhdGVyTmVlZCkge1xuICAgICAgICB0aGlzLmNodWx0dW5XYXRlciAtPSB3YXRlck5lZWQ7XG4gICAgICAgIHdhdGVyTmVlZCA9IDA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB3YXRlck5lZWQgLT0gdGhpcy5jaHVsdHVuV2F0ZXI7XG4gICAgICAgIHRoaXMuY2h1bHR1bldhdGVyID0gMDtcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3Qgd2F0ZXJTaG9ydGFnZSA9IHdhdGVyTmVlZCA+IDAuMDU7XG5cbiAgICAvLyAyLiBNaWxwYSBQbG90IEVjb2xvZ3kgJiBHcm93dGhcbiAgICBjb25zdCBpc1JhaW55ID0gdGhpcy5jYWxlbmRhci5zZWFzb24gIT09ICdkcnknO1xuICAgIGZvciAoY29uc3QgcGxvdCBvZiB0aGlzLnBsb3RzKSB7XG4gICAgICBpZiAocGxvdC5zdGF0ZSA9PT0gJ2dyb3dpbmcnKSB7XG4gICAgICAgIC8vIERldGVybWluZSBoeWRyYXRpb24gZnJvbSByYWluIG9yIGxpZ2h0IHJlc2Vydm9pciBpcnJpZ2F0aW9uXG4gICAgICAgIGxldCBoeWQgPSBpc1JhaW55ID8gOTIgOiA0ODtcbiAgICAgICAgaWYgKHRoaXMuY2FsZW5kYXIuZHJvdWdodFNldmVyaXR5ID09PSAnbWlsZCcpIGh5ZCAtPSAyMjtcbiAgICAgICAgaWYgKHRoaXMuY2FsZW5kYXIuZHJvdWdodFNldmVyaXR5ID09PSAnc2V2ZXJlJykgaHlkIC09IDQ0O1xuXG4gICAgICAgIC8vIElmIHJlc2Vydm9pciBoYXMgd2F0ZXIsIGNhbmFscyBzdXBwbGVtZW50IGRyeSBjcm9wcyBzbGlnaHRseVxuICAgICAgICBpZiAoaHlkIDwgNjUgJiYgdGhpcy5yZXNlcnZvaXJXYXRlciA+IDEwKSB7XG4gICAgICAgICAgY29uc3QgY2FuYWxEcmF3ID0gMC4zNTtcbiAgICAgICAgICB0aGlzLnJlc2Vydm9pcldhdGVyID0gTWF0aC5tYXgoMCwgdGhpcy5yZXNlcnZvaXJXYXRlciAtIGNhbmFsRHJhdyk7XG4gICAgICAgICAgaHlkICs9IDIyO1xuICAgICAgICB9XG4gICAgICAgIHBsb3QuaHlkcmF0aW9uID0gTWF0aC5tYXgoMTUsIE1hdGgubWluKDEwMCwgaHlkKSk7XG5cbiAgICAgICAgY29uc3QgZmVydEZhY3RvciA9IDAuNDUgKyAocGxvdC5zb2lsRmVydGlsaXR5IC8gMTAwKSAqIDAuNzU7XG4gICAgICAgIGNvbnN0IGh5ZEZhY3RvciA9IDAuMzUgKyAocGxvdC5oeWRyYXRpb24gLyAxMDApICogMC44NTtcbiAgICAgICAgY29uc3QgZGFpbHlHcm93dGggPSAxLjQ1ICogZmVydEZhY3RvciAqIGh5ZEZhY3RvcjtcbiAgICAgICAgcGxvdC5ncm93dGggPSBNYXRoLm1pbigxMDAsIHBsb3QuZ3Jvd3RoICsgZGFpbHlHcm93dGgpO1xuXG4gICAgICAgIC8vIENyb3BzIGdlbnRseSBkcmF3IG51dHJpZW50cyB3aGlsZSBncm93aW5nXG4gICAgICAgIHBsb3Quc29pbEZlcnRpbGl0eSA9IE1hdGgubWF4KDEwLCBwbG90LnNvaWxGZXJ0aWxpdHkgLSAwLjA5KTtcblxuICAgICAgICBpZiAocGxvdC5ncm93dGggPj0gMTAwKSB7XG4gICAgICAgICAgcGxvdC5zdGF0ZSA9ICdoYXJ2ZXN0YWJsZSc7XG4gICAgICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgICAgIHR5cGU6ICdmbG9hdGluZycsXG4gICAgICAgICAgICB0ZXh0OiAnSGFydmVzdCBSZWFkeSEnLFxuICAgICAgICAgICAgeDogcGxvdC54LFxuICAgICAgICAgICAgeTogcGxvdC55IC0gMjQsXG4gICAgICAgICAgICBjb2xvcjogJyNmMmMxNGUnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHBsb3Quc3RhdGUgPT09ICdmYWxsb3cnKSB7XG4gICAgICAgIC8vIEZhbGxvdyByZWdlbmVyYXRpb24gcmVzdG9yZXMgc29pbCAmIGZvcmVzdCBjYW5vcHlcbiAgICAgICAgY29uc3QgcmVnUmF0ZSA9IGlzUmFpbnkgPyAwLjY1IDogMC4zODtcbiAgICAgICAgcGxvdC5zb2lsRmVydGlsaXR5ID0gTWF0aC5taW4oMTAwLCBwbG90LnNvaWxGZXJ0aWxpdHkgKyByZWdSYXRlKTtcbiAgICAgICAgcGxvdC5mYWxsb3dQcm9ncmVzcyA9IE1hdGgubWluKDEwMCwgcGxvdC5mYWxsb3dQcm9ncmVzcyArIChpc1JhaW55ID8gMC45NSA6IDAuNTUpKTtcbiAgICAgICAgcGxvdC5jb25zZWN1dGl2ZUNyb3BzID0gMDtcblxuICAgICAgICBpZiAocGxvdC5mYWxsb3dQcm9ncmVzcyA+PSAxMDAgJiYgcGxvdC5zb2lsRmVydGlsaXR5ID49IDg4KSB7XG4gICAgICAgICAgcGxvdC5zdGF0ZSA9ICdmb3Jlc3QnO1xuICAgICAgICAgIHBsb3QuZmFsbG93UHJvZ3Jlc3MgPSAwO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHBsb3Quc3RhdGUgPT09ICdmb3Jlc3QnKSB7XG4gICAgICAgIHBsb3Quc29pbEZlcnRpbGl0eSA9IE1hdGgubWluKDEwMCwgcGxvdC5zb2lsRmVydGlsaXR5ICsgMC4xNSk7XG4gICAgICAgIHBsb3QuY29uc2VjdXRpdmVDcm9wcyA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gTmVpZ2hib3JpbmcgUG9saXRpZXMgJiBUcmFkZSBDYXJhdmFuc1xuICAgIGZvciAoY29uc3QgcG9saXR5IG9mIHRoaXMucG9saXRpZXMpIHtcbiAgICAgIC8vIEdlbnRsZSBkaXBsb21hdGljIGRyaWZ0XG4gICAgICBjb25zdCBkcmlmdCA9IHRoaXMuY2FsZW5kYXIuZHJvdWdodFNldmVyaXR5ID09PSAnc2V2ZXJlJyA/IDAuMTEgOiAwLjA2O1xuICAgICAgcG9saXR5LnRydXN0ID0gTWF0aC5tYXgoMCwgcG9saXR5LnRydXN0IC0gZHJpZnQpO1xuXG4gICAgICBpZiAocG9saXR5LnRydXN0IDwgMzAgJiYgIXBvbGl0eS5icm9rZW5XYXJuaW5nU2VudCkge1xuICAgICAgICBwb2xpdHkuYnJva2VuV2FybmluZ1NlbnQgPSB0cnVlO1xuICAgICAgICB0aGlzLmVtaXQoe1xuICAgICAgICAgIHR5cGU6ICd0b2FzdCcsXG4gICAgICAgICAgdGV4dDogYFx1MjZBMFx1RkUwRiBBbGxpYW5jZSB3aXRoICR7cG9saXR5Lm5hbWV9IGJyb2tlIGRvd24hIEltcG9ydHMgaGF2ZSBoYWx0ZWQuYCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdkcm91Z2h0JyB9KTtcbiAgICAgIH0gZWxzZSBpZiAocG9saXR5LnRydXN0ID49IDQwKSB7XG4gICAgICAgIHBvbGl0eS5icm9rZW5XYXJuaW5nU2VudCA9IGZhbHNlO1xuICAgICAgfVxuXG4gICAgICBwb2xpdHkuaW1wb3J0RGF5c0xlZnQgLT0gMTtcbiAgICAgIGlmIChwb2xpdHkuaW1wb3J0RGF5c0xlZnQgPD0gMCkge1xuICAgICAgICBwb2xpdHkuaW1wb3J0RGF5c0xlZnQgPSAzMDtcbiAgICAgICAgaWYgKHBvbGl0eS50cnVzdCA+PSA2NSkge1xuICAgICAgICAgIC8vIFN0cm9uZyBhbGxpYW5jZSBkZWxpdmVycyBmb29kICYgZHJvdWdodCBhaWQhXG4gICAgICAgICAgY29uc3QgZHJvdWdodEJvbnVzID0gdGhpcy5jYWxlbmRhci5kcm91Z2h0U2V2ZXJpdHkgIT09ICdub25lJyA/IDEuMyA6IDEuMDtcbiAgICAgICAgICBjb25zdCBmb29kR2FpbiA9IE1hdGgucm91bmQocG9saXR5LmZvb2RQZXJJbXBvcnQgKiBkcm91Z2h0Qm9udXMpO1xuICAgICAgICAgIGNvbnN0IHdhdGVyR2FpbiA9IE1hdGgucm91bmQocG9saXR5LndhdGVyQm9udXNQZXJJbXBvcnQgKiBkcm91Z2h0Qm9udXMpO1xuICAgICAgICAgIHRoaXMuZm9vZCArPSBmb29kR2FpbjtcbiAgICAgICAgICBpZiAod2F0ZXJHYWluID4gMCkge1xuICAgICAgICAgICAgdGhpcy5jaHVsdHVuV2F0ZXIgPSBNYXRoLm1pbih0aGlzLmNodWx0dW5DYXBhY2l0eSwgdGhpcy5jaHVsdHVuV2F0ZXIgKyB3YXRlckdhaW4pO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLmVtaXQoe1xuICAgICAgICAgICAgdHlwZTogJ3RvYXN0JyxcbiAgICAgICAgICAgIHRleHQ6IGBcdUQ4M0VcdUREMUQgJHtwb2xpdHkubmFtZX0gY2FyYXZhbiBhcnJpdmVkOiArJHtmb29kR2Fpbn0gRm9vZCR7d2F0ZXJHYWluID4gMCA/IGAsICske3dhdGVyR2Fpbn0gV2F0ZXJgIDogJyd9IWAsXG4gICAgICAgICAgfSk7XG4gICAgICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgICAgIHR5cGU6ICdmbG9hdGluZycsXG4gICAgICAgICAgICB0ZXh0OiBgKyR7Zm9vZEdhaW59IEZvb2RgLFxuICAgICAgICAgICAgeDogT0JTRVJWQVRPUllfUE9TLnggKyA0MCxcbiAgICAgICAgICAgIHk6IE9CU0VSVkFUT1JZX1BPUy55IC0gMjUsXG4gICAgICAgICAgICBjb2xvcjogJyMzOGM5OWEnLFxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICd0cmFkZScgfSk7XG4gICAgICAgIH0gZWxzZSBpZiAocG9saXR5LnRydXN0ID49IDM1KSB7XG4gICAgICAgICAgLy8gTW9kZXN0IGZyaWVuZGx5IHRyYWRlXG4gICAgICAgICAgY29uc3QgZm9vZEdhaW4gPSBNYXRoLnJvdW5kKHBvbGl0eS5mb29kUGVySW1wb3J0ICogMC40NSk7XG4gICAgICAgICAgdGhpcy5mb29kICs9IGZvb2RHYWluO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gRm9vZCBDb25zdW1wdGlvbiAmIFBvcHVsYXRpb24gRHluYW1pY3NcbiAgICBjb25zdCBmb29kTmVlZCA9IHRoaXMucG9wdWxhdGlvbiAqIDAuMDExNTtcbiAgICBsZXQgZm9vZFNob3J0YWdlID0gZmFsc2U7XG4gICAgaWYgKHRoaXMuZm9vZCA+PSBmb29kTmVlZCkge1xuICAgICAgdGhpcy5mb29kIC09IGZvb2ROZWVkO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmZvb2QgPSAwO1xuICAgICAgZm9vZFNob3J0YWdlID0gdHJ1ZTtcbiAgICB9XG5cbiAgICBjb25zdCB0b3RhbFdhdGVyID0gdGhpcy5yZXNlcnZvaXJXYXRlciArIHRoaXMuY2h1bHR1bldhdGVyO1xuICAgIGNvbnN0IHRvdGFsV2F0ZXJDYXAgPSB0aGlzLnJlc2Vydm9pckNhcGFjaXR5ICsgdGhpcy5jaHVsdHVuQ2FwYWNpdHk7XG4gICAgY29uc3Qgd2F0ZXJSYXRpbyA9IHRvdGFsV2F0ZXIgLyBNYXRoLm1heCgxLCB0b3RhbFdhdGVyQ2FwKTtcblxuICAgIGlmICh3YXRlclNob3J0YWdlIHx8IGZvb2RTaG9ydGFnZSkge1xuICAgICAgLy8gUmFwaWQgdXJiYW4gZGVwb3B1bGF0aW9uIHdoZW4gd2F0ZXIgb3IgZm9vZCBydW5zIG91dCFcbiAgICAgIGxldCBsb3NzID0gMDtcbiAgICAgIGlmICh3YXRlclNob3J0YWdlKSBsb3NzICs9IDEuNjtcbiAgICAgIGlmIChmb29kU2hvcnRhZ2UpIGxvc3MgKz0gMS4xO1xuICAgICAgdGhpcy5wb3B1bGF0aW9uID0gTWF0aC5tYXgoMCwgdGhpcy5wb3B1bGF0aW9uIC0gbG9zcyk7XG4gICAgfSBlbHNlIGlmICghdGhpcy53YXRlclJhdGlvbmluZyAmJiB0aGlzLmZvb2QgPiA3MCAmJiB3YXRlclJhdGlvID4gMC4yOCkge1xuICAgICAgLy8gU3RlYWR5IGdyb3d0aCB3aGVuIHdlbGwtcHJvdmlzaW9uZWRcbiAgICAgIHRoaXMucG9wdWxhdGlvbiA9IE1hdGgubWluKDQyMCwgdGhpcy5wb3B1bGF0aW9uICsgMC4xNCk7XG4gICAgICBpZiAodGhpcy5wb3B1bGF0aW9uID4gdGhpcy5tYXhQb3B1bGF0aW9uUmVhY2hlZCkge1xuICAgICAgICB0aGlzLm1heFBvcHVsYXRpb25SZWFjaGVkID0gTWF0aC5mbG9vcih0aGlzLnBvcHVsYXRpb24pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDUuIFdpbiAvIExvc3MgQ2hlY2tzXG4gICAgaWYgKHRoaXMucG9wdWxhdGlvbiA8IDI1KSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9IHdhdGVyU2hvcnRhZ2VcbiAgICAgICAgPyAnVGhlIGxpbWVzdG9uZSByZXNlcnZvaXJzIGFuZCBjaHVsdHVuZXMgcmFuIGRyeSBkdXJpbmcgdGhlIGRyb3VnaHQsIGZvcmNpbmcgY2l0aXplbnMgdG8gYWJhbmRvbiB0aGUgY2l0eS1zdGF0ZS4nXG4gICAgICAgIDogJ0dyYW5hcmllcyBlbXB0aWVkIGFuZCBvdmVyLWZhcm1lZCBtaWxwYXMgY291bGQgbm90IHN1c3RhaW4gdGhlIGNpdHksIGxlYWRpbmcgdG8gdXJiYW4gZGVwb3B1bGF0aW9uLic7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAnZHJvdWdodCcgfSk7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZW5kJywgb3V0Y29tZTogJ2dhbWVvdmVyJyB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy50b3RhbERheSA+PSBUT1RBTF9HT0FMX0RBWVMpIHtcbiAgICAgIGlmICh0aGlzLnBvcHVsYXRpb24gPj0gODApIHtcbiAgICAgICAgdGhpcy5zY3JlZW4gPSAndmljdG9yeSc7XG4gICAgICAgIHRoaXMuZW5kUmVhc29uID1cbiAgICAgICAgICAnQWNyb3NzIDUgSGFhYlxcJyB5ZWFycyBhbmQgdGhlIEdyZWF0IE11bHRpLVllYXIgRHJvdWdodCwgeW91ciBhc3Ryb25vbWljYWwgdGltaW5nLCBtaWxwYSByb3RhdGlvbnMsIGFuZCB3YXRlciBzdGV3YXJkc2hpcCBzdXN0YWluZWQgYSB0aHJpdmluZyBNYXlhIGNpdHktc3RhdGUhJztcbiAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ2hhcnZlc3QnIH0pO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZW5kJywgb3V0Y29tZTogJ3ZpY3RvcnknIH0pO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgICB0aGlzLmVuZFJlYXNvbiA9XG4gICAgICAgICAgJ1RoZSA1LXllYXIgY3ljbGUgZW5kZWQsIGJ1dCBmZXdlciB0aGFuIDgwIGNpdGl6ZW5zIHJlbWFpbmVkIGluIHRoZSB3ZWFrZW5lZCBjaXR5LXN0YXRlLic7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdkcm91Z2h0JyB9KTtcbiAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ2VuZCcsIG91dGNvbWU6ICdnYW1lb3ZlcicgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgLy8gLS0tIFBsYXllciBBY3Rpb25zIC0tLVxuXG4gIHB1YmxpYyBjbGVhclBsb3QocGxvdElkOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBjb25zdCBwbG90ID0gdGhpcy5wbG90c1twbG90SWRdO1xuICAgIGlmICghcGxvdCB8fCAocGxvdC5zdGF0ZSAhPT0gJ2ZvcmVzdCcgJiYgcGxvdC5zdGF0ZSAhPT0gJ2ZhbGxvdycpKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgd2FzRm9yZXN0ID0gcGxvdC5zdGF0ZSA9PT0gJ2ZvcmVzdCc7XG4gICAgcGxvdC5zdGF0ZSA9ICdjbGVhcmVkJztcbiAgICBwbG90Lmdyb3d0aCA9IDA7XG4gICAgcGxvdC5mYWxsb3dQcm9ncmVzcyA9IDA7XG4gICAgaWYgKHdhc0ZvcmVzdCkge1xuICAgICAgLy8gQXNoLWZlcnRpbGl6YXRpb24gYm9udXMgZnJvbSBjbGVhcmluZyBtYXR1cmUgcmFpbmZvcmVzdCBjYW5vcHkhXG4gICAgICBwbG90LnNvaWxGZXJ0aWxpdHkgPSBNYXRoLm1pbigxMDAsIHBsb3Quc29pbEZlcnRpbGl0eSArIDE0KTtcbiAgICAgIHBsb3QuY29uc2VjdXRpdmVDcm9wcyA9IDA7XG4gICAgfVxuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAnZmxvYXRpbmcnLFxuICAgICAgdGV4dDogd2FzRm9yZXN0ID8gJ0FzaC1GZXJ0aWxpemVkIScgOiAnQ2xlYXJlZCcsXG4gICAgICB4OiBwbG90LngsXG4gICAgICB5OiBwbG90LnkgLSAyMCxcbiAgICAgIGNvbG9yOiAnI2U1ZDhiOCcsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ3BsYW50JyB9KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBwbGFudFBsb3QocGxvdElkOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBjb25zdCBwbG90ID0gdGhpcy5wbG90c1twbG90SWRdO1xuICAgIGlmICghcGxvdCB8fCBwbG90LnN0YXRlICE9PSAnY2xlYXJlZCcpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBzZWVkQ29zdCA9IDEyO1xuICAgIGlmICh0aGlzLmZvb2QgPCBzZWVkQ29zdCkge1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogJ05lZWQgMTIgRm9vZCBmb3IgbWFpemUsIGJlYW4gJiBzcXVhc2ggc2VlZCEnIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmZvb2QgLT0gc2VlZENvc3Q7XG4gICAgcGxvdC5zdGF0ZSA9ICdncm93aW5nJztcbiAgICBwbG90Lmdyb3d0aCA9IDQ7XG4gICAgcGxvdC5jb25zZWN1dGl2ZUNyb3BzICs9IDE7XG4gICAgcGxvdC56ZW5pdGhCbGVzc2VkID0gdGhpcy5jYWxlbmRhci5pc1plbml0aDtcblxuICAgIC8vIE92ZXItZmFybWluZyBwZW5hbHR5IGlmIHJlcGxhbnRlZCB3aXRob3V0IHJlc3RpbmcgZmFsbG93XG4gICAgaWYgKHBsb3QuY29uc2VjdXRpdmVDcm9wcyA+PSAyKSB7XG4gICAgICBjb25zdCBwZW5hbHR5ID0gcGxvdC5jb25zZWN1dGl2ZUNyb3BzID09PSAyID8gMjAgOiAyODtcbiAgICAgIHBsb3Quc29pbEZlcnRpbGl0eSA9IE1hdGgubWF4KDEyLCBwbG90LnNvaWxGZXJ0aWxpdHkgLSBwZW5hbHR5KTtcbiAgICAgIHRoaXMuZW1pdCh7XG4gICAgICAgIHR5cGU6ICd0b2FzdCcsXG4gICAgICAgIHRleHQ6IGBcdTI2QTBcdUZFMEYgJHtwbG90Lm5hbWV9IGlzIG92ZXItZmFybWVkISBTb2lsIGZlcnRpbGl0eSBkcm9wcGVkIHRvICR7TWF0aC5yb3VuZChwbG90LnNvaWxGZXJ0aWxpdHkpfSUuYCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAnZmxvYXRpbmcnLFxuICAgICAgdGV4dDogcGxvdC56ZW5pdGhCbGVzc2VkID8gJ1plbml0aCBQbGFudGVkISAoKzIwJSknIDogJ1BsYW50ZWQgTWlscGEnLFxuICAgICAgeDogcGxvdC54LFxuICAgICAgeTogcGxvdC55IC0gMjAsXG4gICAgICBjb2xvcjogcGxvdC56ZW5pdGhCbGVzc2VkID8gJyNmMmMxNGUnIDogJyMzOGM5OWEnLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICdwbGFudCcgfSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgaGFydmVzdFBsb3QocGxvdElkOiBudW1iZXIpOiBib29sZWFuIHtcbiAgICBjb25zdCBwbG90ID0gdGhpcy5wbG90c1twbG90SWRdO1xuICAgIGlmICghcGxvdCB8fCBwbG90LnN0YXRlICE9PSAnaGFydmVzdGFibGUnKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCBiYXNlWWllbGQgPSA2ODtcbiAgICBjb25zdCBmZXJ0aWxpdHlNdWx0ID0gMC4zNSArIChwbG90LnNvaWxGZXJ0aWxpdHkgLyAxMDApICogMC44NTtcbiAgICBjb25zdCB6ZW5pdGhNdWx0ID0gcGxvdC56ZW5pdGhCbGVzc2VkID8gMS4yIDogMS4wO1xuICAgIGNvbnN0IHlpZWxkQW1vdW50ID0gTWF0aC5yb3VuZChiYXNlWWllbGQgKiBmZXJ0aWxpdHlNdWx0ICogemVuaXRoTXVsdCk7XG5cbiAgICB0aGlzLmZvb2QgKz0geWllbGRBbW91bnQ7XG4gICAgdGhpcy50b3RhbEhhcnZlc3RzICs9IDE7XG4gICAgcGxvdC5zdGF0ZSA9ICdjbGVhcmVkJztcbiAgICBwbG90Lmdyb3d0aCA9IDA7XG4gICAgcGxvdC56ZW5pdGhCbGVzc2VkID0gZmFsc2U7XG4gICAgLy8gSGFydmVzdGluZyBjb25zdW1lcyBzb21lIHNvaWwgZmVydGlsaXR5XG4gICAgcGxvdC5zb2lsRmVydGlsaXR5ID0gTWF0aC5tYXgoMTAsIHBsb3Quc29pbEZlcnRpbGl0eSAtIDE0KTtcblxuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAnZmxvYXRpbmcnLFxuICAgICAgdGV4dDogYCske3lpZWxkQW1vdW50fSBNYWl6ZWAsXG4gICAgICB4OiBwbG90LngsXG4gICAgICB5OiBwbG90LnkgLSAyMixcbiAgICAgIGNvbG9yOiAnI2YyYzE0ZScsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ2hhcnZlc3QnIH0pO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGxlYXZlUGxvdEZhbGxvdyhwbG90SWQ6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBsb3QgPSB0aGlzLnBsb3RzW3Bsb3RJZF07XG4gICAgaWYgKCFwbG90IHx8IHBsb3Quc3RhdGUgIT09ICdjbGVhcmVkJykgcmV0dXJuIGZhbHNlO1xuICAgIHBsb3Quc3RhdGUgPSAnZmFsbG93JztcbiAgICBwbG90LmZhbGxvd1Byb2dyZXNzID0gMDtcbiAgICBwbG90LmNvbnNlY3V0aXZlQ3JvcHMgPSAwO1xuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAnZmxvYXRpbmcnLFxuICAgICAgdGV4dDogJ1Jlc3RpbmcgRmFsbG93JyxcbiAgICAgIHg6IHBsb3QueCxcbiAgICAgIHk6IHBsb3QueSAtIDIwLFxuICAgICAgY29sb3I6ICcjN2VlMDgxJyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoeyB0eXBlOiAnc2Z4Jywgc2Z4OiAncGxhbnQnIH0pO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGRyZWRnZVJlc2Vydm9pcigpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5kcmVkZ2VDb29sZG93bkRheXMgPiAwKSB7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAndG9hc3QnLCB0ZXh0OiBgRHJlZGdpbmcgY3JldyByZXN0aW5nICgke3RoaXMuZHJlZGdlQ29vbGRvd25EYXlzfWQgbGVmdCkuYCB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgY29uc3QgY29zdCA9IDE4O1xuICAgIGlmICh0aGlzLmZvb2QgPCBjb3N0KSB7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAndG9hc3QnLCB0ZXh0OiAnTmVlZCAxOCBGb29kIHRvIGZlZWQgZHJlZGdpbmcgY3Jld3MhJyB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgaWYgKHRoaXMucmVzZXJ2b2lyQ2FwYWNpdHkgPj0gMTAwMCkge1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogJ0xpbWVzdG9uZSBSZXNlcnZvaXIgaXMgYWxyZWFkeSBhdCBtYXhpbXVtIGNhcGFjaXR5ICgxLDAwMCkhJyB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5mb29kIC09IGNvc3Q7XG4gICAgY29uc3QgZ2FpbiA9IHRoaXMuY2FsZW5kYXIuc2Vhc29uID09PSAnZHJ5JyB8fCB0aGlzLmNhbGVuZGFyLnNlYXNvbiA9PT0gJ2Vhcmx5X3JhaW4nID8gMTQwIDogMTAwO1xuICAgIHRoaXMucmVzZXJ2b2lyQ2FwYWNpdHkgPSBNYXRoLm1pbigxMDAwLCB0aGlzLnJlc2Vydm9pckNhcGFjaXR5ICsgZ2Fpbik7XG4gICAgdGhpcy5kcmVkZ2VDb29sZG93bkRheXMgPSAyNTtcblxuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAnZmxvYXRpbmcnLFxuICAgICAgdGV4dDogYCske2dhaW59IFdhdGVyIENhcGAsXG4gICAgICB4OiBSRVNFUlZPSVJfUE9TLngsXG4gICAgICB5OiBSRVNFUlZPSVJfUE9TLnkgLSAzMixcbiAgICAgIGNvbG9yOiAnIzQ4YjhkMCcsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ2RyZWRnZScgfSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlRGl2ZXJ0UnVub2ZmKCk6IHZvaWQge1xuICAgIHRoaXMuZGl2ZXJ0UnVub2ZmID0gIXRoaXMuZGl2ZXJ0UnVub2ZmO1xuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgdGV4dDogdGhpcy5kaXZlcnRSdW5vZmZcbiAgICAgICAgPyAnXHVEODNEXHVEQ0E3IFBsYXphIHJ1bm9mZiBkaXZlcnRlZCBpbnRvIHNlYWxlZCB1bmRlcmdyb3VuZCBDaHVsdHVuZXMuJ1xuICAgICAgICA6ICdcdUQ4M0RcdURDQTcgUGxhemEgcnVub2ZmIGZsb3dzIGRpcmVjdGx5IGludG8gdGhlIG1haW4gUmVzZXJ2b2lyLicsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ2RyZWRnZScgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlV2F0ZXJSYXRpb25pbmcoKTogdm9pZCB7XG4gICAgdGhpcy53YXRlclJhdGlvbmluZyA9ICF0aGlzLndhdGVyUmF0aW9uaW5nO1xuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgdGV4dDogdGhpcy53YXRlclJhdGlvbmluZ1xuICAgICAgICA/ICdcdTI2OTZcdUZFMEYgV2F0ZXIgUmF0aW9uaW5nIE9OICgtMzglIHdhdGVyIHVzZTsgcG9wdWxhdGlvbiBncm93dGggcGF1c2VkKS4nXG4gICAgICAgIDogJ1x1MjY5Nlx1RkUwRiBXYXRlciBSYXRpb25pbmcgT0ZGIChub3JtYWwgd2F0ZXIgdXNlICYgZ3Jvd3RoIHJlc3VtZWQpLicsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ2NsaWNrJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0cmFkZU1haXplV2l0aFBvbGl0eShwb2xpdHlJZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgY29uc3QgcG9saXR5ID0gdGhpcy5wb2xpdGllcy5maW5kKChwKSA9PiBwLmlkID09PSBwb2xpdHlJZCk7XG4gICAgaWYgKCFwb2xpdHkpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjb3N0ID0gMzU7XG4gICAgaWYgKHRoaXMuZm9vZCA8IGNvc3QpIHtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICd0b2FzdCcsIHRleHQ6ICdOZWVkIDM1IEZvb2QgdG8gc2VuZCBhIE1haXplIHRyYWRlIGNhcmF2YW4hJyB9KTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5mb29kIC09IGNvc3Q7XG4gICAgcG9saXR5LnRydXN0ID0gTWF0aC5taW4oMTAwLCBwb2xpdHkudHJ1c3QgKyAxOCk7XG4gICAgcG9saXR5LmJyb2tlbldhcm5pbmdTZW50ID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0KHtcbiAgICAgIHR5cGU6ICd0b2FzdCcsXG4gICAgICB0ZXh0OiBgXHVEODNDXHVERjNEIFRyYWRlZCAzNSBNYWl6ZSB3aXRoICR7cG9saXR5Lm5hbWV9ICgrMTggQWxsaWFuY2UgVHJ1c3QpLmAsXG4gICAgfSk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ3NmeCcsIHNmeDogJ3RyYWRlJyB9KTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyBzZW5kSmFkZUdpZnQocG9saXR5SWQ6IHN0cmluZyk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IHBvbGl0eSA9IHRoaXMucG9saXRpZXMuZmluZCgocCkgPT4gcC5pZCA9PT0gcG9saXR5SWQpO1xuICAgIGlmICghcG9saXR5KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuamFkZVByZXN0aWdlIDwgMSkge1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3RvYXN0JywgdGV4dDogJ05vIEphZGUgUHJlc3RpZ2UgYXZhaWxhYmxlXHUyMDE0d2FpdCBmb3IgdGhlIG5leHQgWmVuaXRoIEFsaWdubWVudCEnIH0pO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0aGlzLmphZGVQcmVzdGlnZSAtPSAxO1xuICAgIHBvbGl0eS50cnVzdCA9IE1hdGgubWluKDEwMCwgcG9saXR5LnRydXN0ICsgMjgpO1xuICAgIHBvbGl0eS5icm9rZW5XYXJuaW5nU2VudCA9IGZhbHNlO1xuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAndG9hc3QnLFxuICAgICAgdGV4dDogYFx1RDgzRFx1REZFMiBTZW50IEphZGUgdHJpYnV0ZSB0byAke3BvbGl0eS5uYW1lfSAoKzI4IEFsbGlhbmNlIFRydXN0KS5gLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdzZngnLCBzZng6ICd0cmFkZScgfSk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgZ2V0QXZlcmFnZVNvaWxIZWFsdGgoKTogbnVtYmVyIHtcbiAgICBpZiAodGhpcy5wbG90cy5sZW5ndGggPT09IDApIHJldHVybiAxMDA7XG4gICAgY29uc3Qgc3VtID0gdGhpcy5wbG90cy5yZWR1Y2UoKGFjYywgcCkgPT4gYWNjICsgcC5zb2lsRmVydGlsaXR5LCAwKTtcbiAgICByZXR1cm4gTWF0aC5yb3VuZChzdW0gLyB0aGlzLnBsb3RzLmxlbmd0aCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U2NvcmUoKTogbnVtYmVyIHtcbiAgICBjb25zdCBhbGxpZWRDb3VudCA9IHRoaXMucG9saXRpZXMuZmlsdGVyKChwKSA9PiBwLnRydXN0ID49IDY1KS5sZW5ndGg7XG4gICAgcmV0dXJuIE1hdGgucm91bmQoXG4gICAgICB0aGlzLnBvcHVsYXRpb24gKiAxMCArXG4gICAgICB0aGlzLnRvdGFsSGFydmVzdHMgKiAzNSArXG4gICAgICB0aGlzLmdldEF2ZXJhZ2VTb2lsSGVhbHRoKCkgKiA0ICtcbiAgICAgIGFsbGllZENvdW50ICogMTUwICtcbiAgICAgIE1hdGguZmxvb3IodGhpcy50b3RhbERheSAvIDUpXG4gICAgKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRTbmFwc2hvdCgpOiBTaW1TbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBwYXVzZWQ6IHRoaXMucGF1c2VkLFxuICAgICAgc3BlZWQ6IHRoaXMuc3BlZWQsXG4gICAgICBwb3B1bGF0aW9uOiBNYXRoLmZsb29yKHRoaXMucG9wdWxhdGlvbiksXG4gICAgICBtYXhQb3B1bGF0aW9uUmVhY2hlZDogdGhpcy5tYXhQb3B1bGF0aW9uUmVhY2hlZCxcbiAgICAgIGZvb2Q6IE1hdGguZmxvb3IodGhpcy5mb29kKSxcbiAgICAgIHJlc2Vydm9pcldhdGVyOiBNYXRoLmZsb29yKHRoaXMucmVzZXJ2b2lyV2F0ZXIpLFxuICAgICAgcmVzZXJ2b2lyQ2FwYWNpdHk6IE1hdGguZmxvb3IodGhpcy5yZXNlcnZvaXJDYXBhY2l0eSksXG4gICAgICBjaHVsdHVuV2F0ZXI6IE1hdGguZmxvb3IodGhpcy5jaHVsdHVuV2F0ZXIpLFxuICAgICAgY2h1bHR1bkNhcGFjaXR5OiBNYXRoLmZsb29yKHRoaXMuY2h1bHR1bkNhcGFjaXR5KSxcbiAgICAgIGRpdmVydFJ1bm9mZjogdGhpcy5kaXZlcnRSdW5vZmYsXG4gICAgICB3YXRlclJhdGlvbmluZzogdGhpcy53YXRlclJhdGlvbmluZyxcbiAgICAgIGphZGVQcmVzdGlnZTogdGhpcy5qYWRlUHJlc3RpZ2UsXG4gICAgICBhdmdTb2lsSGVhbHRoOiB0aGlzLmdldEF2ZXJhZ2VTb2lsSGVhbHRoKCksXG4gICAgICBzY29yZTogdGhpcy5nZXRTY29yZSgpLFxuICAgICAgZHJlZGdlQ29vbGRvd25EYXlzOiB0aGlzLmRyZWRnZUNvb2xkb3duRGF5cyxcbiAgICAgIHRvdGFsSGFydmVzdHM6IHRoaXMudG90YWxIYXJ2ZXN0cyxcbiAgICAgIGNhbGVuZGFyOiB0aGlzLmNhbGVuZGFyLFxuICAgICAgcGxvdHM6IHRoaXMucGxvdHMsXG4gICAgICBwb2xpdGllczogdGhpcy5wb2xpdGllcyxcbiAgICAgIHNlbGVjdGlvbjogdGhpcy5zZWxlY3Rpb24sXG4gICAgICBlbmRSZWFzb246IHRoaXMuZW5kUmVhc29uLFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQge1xuICBEQVlTX1BFUl9ZRUFSLFxuICBEUllfUkVUVVJOX0RBWSxcbiAgTU9OU09PTl9TVEFSVF9EQVksXG4gIFJBSU5fU1RBUlRfREFZLFxuICBaRU5JVEhfV0lORE9XUyxcbn0gZnJvbSAnLi4vY2FsZW5kYXInO1xuaW1wb3J0IHsgQ2FsZW5kYXJJbmZvIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5mdW5jdGlvbiBwb2xhclRvQ2FydGVzaWFuKGN4OiBudW1iZXIsIGN5OiBudW1iZXIsIHI6IG51bWJlciwgYW5nbGVEZWc6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gIGNvbnN0IHJhZCA9ICgoYW5nbGVEZWcgLSA5MCkgKiBNYXRoLlBJKSAvIDE4MDtcbiAgcmV0dXJuIHsgeDogY3ggKyByICogTWF0aC5jb3MocmFkKSwgeTogY3kgKyByICogTWF0aC5zaW4ocmFkKSB9O1xufVxuXG5mdW5jdGlvbiBkZXNjcmliZUFyYyhjeDogbnVtYmVyLCBjeTogbnVtYmVyLCByOiBudW1iZXIsIHN0YXJ0QW5nbGU6IG51bWJlciwgZW5kQW5nbGU6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IHN0YXJ0ID0gcG9sYXJUb0NhcnRlc2lhbihjeCwgY3ksIHIsIGVuZEFuZ2xlKTtcbiAgY29uc3QgZW5kID0gcG9sYXJUb0NhcnRlc2lhbihjeCwgY3ksIHIsIHN0YXJ0QW5nbGUpO1xuICBjb25zdCBsYXJnZUFyYyA9IGVuZEFuZ2xlIC0gc3RhcnRBbmdsZSA8PSAxODAgPyAnMCcgOiAnMSc7XG4gIHJldHVybiBgTSAke3N0YXJ0LngudG9GaXhlZCgyKX0gJHtzdGFydC55LnRvRml4ZWQoMil9IEEgJHtyfSAke3J9IDAgJHtsYXJnZUFyY30gMCAke2VuZC54LnRvRml4ZWQoMil9ICR7ZW5kLnkudG9GaXhlZCgyKX1gO1xufVxuXG5mdW5jdGlvbiBidWlsZEdlYXJUZWV0aFBhdGgoY3g6IG51bWJlciwgY3k6IG51bWJlciwgaW5uZXJSOiBudW1iZXIsIG91dGVyUjogbnVtYmVyLCB0ZWV0aDogbnVtYmVyKTogc3RyaW5nIHtcbiAgY29uc3QgcHRzOiBzdHJpbmdbXSA9IFtdO1xuICBjb25zdCBzdGVwID0gMzYwIC8gdGVldGg7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgdGVldGg7IGkrKykge1xuICAgIGNvbnN0IGEwID0gaSAqIHN0ZXA7XG4gICAgY29uc3QgYTEgPSBhMCArIHN0ZXAgKiAwLjI1O1xuICAgIGNvbnN0IGEyID0gYTAgKyBzdGVwICogMC41O1xuICAgIGNvbnN0IGEzID0gYTAgKyBzdGVwICogMC43NTtcbiAgICBjb25zdCBwMCA9IHBvbGFyVG9DYXJ0ZXNpYW4oY3gsIGN5LCBpbm5lclIsIGEwKTtcbiAgICBjb25zdCBwMSA9IHBvbGFyVG9DYXJ0ZXNpYW4oY3gsIGN5LCBvdXRlclIsIGExKTtcbiAgICBjb25zdCBwMiA9IHBvbGFyVG9DYXJ0ZXNpYW4oY3gsIGN5LCBvdXRlclIsIGEyKTtcbiAgICBjb25zdCBwMyA9IHBvbGFyVG9DYXJ0ZXNpYW4oY3gsIGN5LCBpbm5lclIsIGEzKTtcbiAgICBwdHMucHVzaChgJHtpID09PSAwID8gJ00nIDogJ0wnfSAke3AwLngudG9GaXhlZCgxKX0gJHtwMC55LnRvRml4ZWQoMSl9YCk7XG4gICAgcHRzLnB1c2goYEwgJHtwMS54LnRvRml4ZWQoMSl9ICR7cDEueS50b0ZpeGVkKDEpfWApO1xuICAgIHB0cy5wdXNoKGBMICR7cDIueC50b0ZpeGVkKDEpfSAke3AyLnkudG9GaXhlZCgxKX1gKTtcbiAgICBwdHMucHVzaChgTCAke3AzLngudG9GaXhlZCgxKX0gJHtwMy55LnRvRml4ZWQoMSl9YCk7XG4gIH1cbiAgcHRzLnB1c2goJ1onKTtcbiAgcmV0dXJuIHB0cy5qb2luKCcgJyk7XG59XG5cbmV4cG9ydCBjbGFzcyBDYWxlbmRhcldoZWVsIHtcbiAgcHJpdmF0ZSBvdXRlckdlYXJFbDogU1ZHR0VsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpbm5lckdlYXJFbDogU1ZHR0VsZW1lbnQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBzdW5Db3JlRWw6IFNWR0NpcmNsZUVsZW1lbnQgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3Rvcihjb250YWluZXI6IEhUTUxFbGVtZW50KSB7XG4gICAgY29uc3QgcmFpblN0YXJ0RGVnID0gKFJBSU5fU1RBUlRfREFZIC8gREFZU19QRVJfWUVBUikgKiAzNjA7XG4gICAgY29uc3QgbW9uc29vblN0YXJ0RGVnID0gKE1PTlNPT05fU1RBUlRfREFZIC8gREFZU19QRVJfWUVBUikgKiAzNjA7XG4gICAgY29uc3QgZHJ5UmV0dXJuRGVnID0gKERSWV9SRVRVUk5fREFZIC8gREFZU19QRVJfWUVBUikgKiAzNjA7XG5cbiAgICBjb25zdCB6ZW5pdGhEb3RzID0gWkVOSVRIX1dJTkRPV1MubWFwKChbc3RhcnRdKSA9PiB7XG4gICAgICBjb25zdCBkZWcgPSAoKHN0YXJ0ICsgNCkgLyBEQVlTX1BFUl9ZRUFSKSAqIDM2MDtcbiAgICAgIGNvbnN0IHB0ID0gcG9sYXJUb0NhcnRlc2lhbig2MCwgNjAsIDQ0LCBkZWcpO1xuICAgICAgcmV0dXJuIGA8Y2lyY2xlIGN4PVwiJHtwdC54LnRvRml4ZWQoMSl9XCIgY3k9XCIke3B0LnkudG9GaXhlZCgxKX1cIiByPVwiMy42XCIgZmlsbD1cIiNmMmMxNGVcIiBzdHJva2U9XCIjMmExZjA4XCIgc3Ryb2tlLXdpZHRoPVwiMVwiLz5gO1xuICAgIH0pLmpvaW4oJycpO1xuXG4gICAgY29uc3Qgb3V0ZXJUZWV0aCA9IGJ1aWxkR2VhclRlZXRoUGF0aCg2MCwgNjAsIDUwLCA1NSwgMTkpO1xuICAgIGNvbnN0IGlubmVyVGVldGggPSBidWlsZEdlYXJUZWV0aFBhdGgoNjAsIDYwLCAyNiwgMzAsIDEzKTtcblxuICAgIGNvbnRhaW5lci5pbm5lckhUTUwgPSBgXG4gICAgICA8c3ZnIHZpZXdCb3g9XCIwIDAgMTIwIDEyMFwiIHdpZHRoPVwiMTAwJVwiIGhlaWdodD1cIjEwMCVcIiByb2xlPVwiaW1nXCIgYXJpYS1sYWJlbD1cIk1heWEgMjYwLWRheSBhbmQgMzY1LWRheSBjYWxlbmRhciByaW5nc1wiPlxuICAgICAgICA8ZGVmcz5cbiAgICAgICAgICA8cmFkaWFsR3JhZGllbnQgaWQ9XCJqYWRlQ29yZVwiIGN4PVwiNTAlXCIgY3k9XCI1MCVcIiByPVwiNTAlXCI+XG4gICAgICAgICAgICA8c3RvcCBvZmZzZXQ9XCIwJVwiIHN0b3AtY29sb3I9XCIjNmZmMmM1XCIvPlxuICAgICAgICAgICAgPHN0b3Agb2Zmc2V0PVwiNjUlXCIgc3RvcC1jb2xvcj1cIiMyMjk2NzFcIi8+XG4gICAgICAgICAgICA8c3RvcCBvZmZzZXQ9XCIxMDAlXCIgc3RvcC1jb2xvcj1cIiMwZjQ3MzVcIi8+XG4gICAgICAgICAgPC9yYWRpYWxHcmFkaWVudD5cbiAgICAgICAgPC9kZWZzPlxuXG4gICAgICAgIDwhLS0gT3V0ZXIgMzY1LURheSBIYWFiJyBHZWFyIC0tPlxuICAgICAgICA8ZyBpZD1cImhhYWItZ2VhclwiIHRyYW5zZm9ybT1cInJvdGF0ZSgwIDYwIDYwKVwiPlxuICAgICAgICAgIDxwYXRoIGQ9XCIke291dGVyVGVldGh9XCIgZmlsbD1cIiM1OTRkMzhcIiBzdHJva2U9XCIjYjhhMTcyXCIgc3Ryb2tlLXdpZHRoPVwiMS4yXCIvPlxuICAgICAgICAgIDxjaXJjbGUgY3g9XCI2MFwiIGN5PVwiNjBcIiByPVwiNDlcIiBmaWxsPVwiIzIzMzAyN1wiIHN0cm9rZT1cIiM4YzdhNTZcIiBzdHJva2Utd2lkdGg9XCIxLjVcIi8+XG4gICAgICAgICAgPCEtLSBEcnkgU2Vhc29uIEFyYyAod2FybSBvY2hyZSkgLS0+XG4gICAgICAgICAgPHBhdGggZD1cIiR7ZGVzY3JpYmVBcmMoNjAsIDYwLCA0NCwgMCwgcmFpblN0YXJ0RGVnKX1cIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiNkOTk0NDFcIiBzdHJva2Utd2lkdGg9XCI2XCIgc3Ryb2tlLWxpbmVjYXA9XCJidXR0XCIvPlxuICAgICAgICAgIDxwYXRoIGQ9XCIke2Rlc2NyaWJlQXJjKDYwLCA2MCwgNDQsIGRyeVJldHVybkRlZywgMzU5LjUpfVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiI2Q5OTQ0MVwiIHN0cm9rZS13aWR0aD1cIjZcIiBzdHJva2UtbGluZWNhcD1cImJ1dHRcIi8+XG4gICAgICAgICAgPCEtLSBFYXJseS9MYXRlIFJhaW55IEFyYyAodHVycXVvaXNlKSAtLT5cbiAgICAgICAgICA8cGF0aCBkPVwiJHtkZXNjcmliZUFyYyg2MCwgNjAsIDQ0LCByYWluU3RhcnREZWcsIG1vbnNvb25TdGFydERlZyl9XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjNDhiOGQwXCIgc3Ryb2tlLXdpZHRoPVwiNlwiIHN0cm9rZS1saW5lY2FwPVwiYnV0dFwiLz5cbiAgICAgICAgICA8IS0tIFBlYWsgTW9uc29vbiBBcmMgKGRlZXAgYXp1cmUpIC0tPlxuICAgICAgICAgIDxwYXRoIGQ9XCIke2Rlc2NyaWJlQXJjKDYwLCA2MCwgNDQsIG1vbnNvb25TdGFydERlZywgZHJ5UmV0dXJuRGVnKX1cIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMyNDg1YzdcIiBzdHJva2Utd2lkdGg9XCI2XCIgc3Ryb2tlLWxpbmVjYXA9XCJidXR0XCIvPlxuICAgICAgICAgIDwhLS0gWmVuaXRoIFN1biBNYXJrZXJzIC0tPlxuICAgICAgICAgICR7emVuaXRoRG90c31cbiAgICAgICAgICA8Y2lyY2xlIGN4PVwiNjBcIiBjeT1cIjYwXCIgcj1cIjM4XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjOGM3YTU2XCIgc3Ryb2tlLXdpZHRoPVwiMVwiIHN0cm9rZS1kYXNoYXJyYXk9XCIzIDNcIi8+XG4gICAgICAgIDwvZz5cblxuICAgICAgICA8IS0tIElubmVyIDI2MC1EYXkgVHpvbGsnaW4gR2VhciAoY291bnRlci1yb3RhdGluZykgLS0+XG4gICAgICAgIDxnIGlkPVwidHpvbGtpbi1nZWFyXCIgdHJhbnNmb3JtPVwicm90YXRlKDAgNjAgNjApXCI+XG4gICAgICAgICAgPHBhdGggZD1cIiR7aW5uZXJUZWV0aH1cIiBmaWxsPVwiIzM1NTI0NVwiIHN0cm9rZT1cIiMzOGM5OWFcIiBzdHJva2Utd2lkdGg9XCIxLjJcIi8+XG4gICAgICAgICAgPGNpcmNsZSBjeD1cIjYwXCIgY3k9XCI2MFwiIHI9XCIyNFwiIGZpbGw9XCIjMTgyNzIwXCIgc3Ryb2tlPVwiIzM4Yzk5YVwiIHN0cm9rZS13aWR0aD1cIjEuMlwiLz5cbiAgICAgICAgICA8Y2lyY2xlIGN4PVwiNjBcIiBjeT1cIjYwXCIgcj1cIjE3XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjOGM3YTU2XCIgc3Ryb2tlLXdpZHRoPVwiMVwiIHN0cm9rZS1kYXNoYXJyYXk9XCIyIDNcIi8+XG4gICAgICAgICAgPGNpcmNsZSBpZD1cInN1bnN0b25lLWNvcmVcIiBjeD1cIjYwXCIgY3k9XCI2MFwiIHI9XCIxMFwiIGZpbGw9XCJ1cmwoI2phZGVDb3JlKVwiIHN0cm9rZT1cIiNmMmMxNGVcIiBzdHJva2Utd2lkdGg9XCIxLjVcIi8+XG4gICAgICAgIDwvZz5cblxuICAgICAgICA8IS0tIFRvcCBBbGlnbm1lbnQgUG9pbnRlciAoT2JzZXJ2YXRvcnkgU2lnaHRsaW5lKSAtLT5cbiAgICAgICAgPHBvbHlnb24gcG9pbnRzPVwiNjAsMiA1NSwxMSA2NSwxMVwiIGZpbGw9XCIjZjJjMTRlXCIgc3Ryb2tlPVwiIzFiMTQwOFwiIHN0cm9rZS13aWR0aD1cIjFcIi8+XG4gICAgICA8L3N2Zz5cbiAgICBgO1xuXG4gICAgdGhpcy5vdXRlckdlYXJFbCA9IGNvbnRhaW5lci5xdWVyeVNlbGVjdG9yKCcjaGFhYi1nZWFyJyk7XG4gICAgdGhpcy5pbm5lckdlYXJFbCA9IGNvbnRhaW5lci5xdWVyeVNlbGVjdG9yKCcjdHpvbGtpbi1nZWFyJyk7XG4gICAgdGhpcy5zdW5Db3JlRWwgPSBjb250YWluZXIucXVlcnlTZWxlY3RvcignI3N1bnN0b25lLWNvcmUnKTtcbiAgfVxuXG4gIHB1YmxpYyB1cGRhdGUoY2FsOiBDYWxlbmRhckluZm8pOiB2b2lkIHtcbiAgICAvLyBSb3RhdGUgSGFhYicgcmluZyBjb3VudGVyLWNsb2Nrd2lzZSBzbyBjdXJyZW50IGRheSBhbGlnbnMgd2l0aCB0b3AgZ29sZGVuIHBvaW50ZXJcbiAgICBjb25zdCBoYWFiQW5nbGUgPSAtKChjYWwuZGF5T2ZZZWFyIC8gREFZU19QRVJfWUVBUikgKiAzNjApO1xuICAgIC8vIFJvdGF0ZSBUem9saydpbiBpbm5lciBnZWFyIGNsb2Nrd2lzZSBmb3IgaW50ZXJsb2NraW5nIGdlYXIgbW90aW9uXG4gICAgY29uc3QgdHpvbGtpbkFuZ2xlID0gKGNhbC50em9sa2luSW5kZXggLyAyNjApICogMzYwO1xuXG4gICAgaWYgKHRoaXMub3V0ZXJHZWFyRWwpIHtcbiAgICAgIHRoaXMub3V0ZXJHZWFyRWwuc2V0QXR0cmlidXRlKCd0cmFuc2Zvcm0nLCBgcm90YXRlKCR7aGFhYkFuZ2xlLnRvRml4ZWQoMSl9IDYwIDYwKWApO1xuICAgIH1cbiAgICBpZiAodGhpcy5pbm5lckdlYXJFbCkge1xuICAgICAgdGhpcy5pbm5lckdlYXJFbC5zZXRBdHRyaWJ1dGUoJ3RyYW5zZm9ybScsIGByb3RhdGUoJHt0em9sa2luQW5nbGUudG9GaXhlZCgxKX0gNjAgNjApYCk7XG4gICAgfVxuICAgIGlmICh0aGlzLnN1bkNvcmVFbCkge1xuICAgICAgaWYgKGNhbC5kcm91Z2h0U2V2ZXJpdHkgPT09ICdzZXZlcmUnKSB7XG4gICAgICAgIHRoaXMuc3VuQ29yZUVsLnNldEF0dHJpYnV0ZSgnc3Ryb2tlJywgJyNlMDVhNDcnKTtcbiAgICAgICAgdGhpcy5zdW5Db3JlRWwuc2V0QXR0cmlidXRlKCdzdHJva2Utd2lkdGgnLCAnMi41Jyk7XG4gICAgICB9IGVsc2UgaWYgKGNhbC5pc1plbml0aCkge1xuICAgICAgICB0aGlzLnN1bkNvcmVFbC5zZXRBdHRyaWJ1dGUoJ3N0cm9rZScsICcjZmZmMjljJyk7XG4gICAgICAgIHRoaXMuc3VuQ29yZUVsLnNldEF0dHJpYnV0ZSgnc3Ryb2tlLXdpZHRoJywgJzMnKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuc3VuQ29yZUVsLnNldEF0dHJpYnV0ZSgnc3Ryb2tlJywgJyNmMmMxNGUnKTtcbiAgICAgICAgdGhpcy5zdW5Db3JlRWwuc2V0QXR0cmlidXRlKCdzdHJva2Utd2lkdGgnLCAnMS41Jyk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgR2FtZUF1ZGlvIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgTWlscGFQbG90LCBTaW1TbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IENhbGVuZGFyV2hlZWwgfSBmcm9tICcuL0NhbGVuZGFyV2hlZWwnO1xuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgc2ltOiBTaW11bGF0aW9uO1xuICBwcml2YXRlIGF1ZGlvOiBHYW1lQXVkaW87XG4gIHByaXZhdGUgY2FsZW5kYXJXaGVlbDogQ2FsZW5kYXJXaGVlbDtcbiAgcHJpdmF0ZSBvblN0YXJ0T3JSZXN0YXJ0OiAoKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgaHVkTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxheWVyJykhO1xuICBwcml2YXRlIHRpdGxlTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtbW9kYWwnKSE7XG4gIHByaXZhdGUgaGVscE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hlbHAtbW9kYWwnKSE7XG4gIHByaXZhdGUgZW5kTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW1vZGFsJykhO1xuICBwcml2YXRlIHBvbGl0eURyYXdlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdwb2xpdHktZHJhd2VyJykhO1xuXG4gIHByaXZhdGUgcG9wRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXBvcCcpITtcbiAgcHJpdmF0ZSBmb29kRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWZvb2QnKSE7XG4gIHByaXZhdGUgd2F0ZXJFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtd2F0ZXInKSE7XG4gIHByaXZhdGUgc29pbEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zb2lsJykhO1xuICBwcml2YXRlIGphZGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtamFkZScpITtcblxuICBwcml2YXRlIHNlYXNvbkJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFzb24tYmFubmVyJykhO1xuICBwcml2YXRlIHNlYXNvblRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLXRleHQnKSE7XG4gIHByaXZhdGUgeWVhckdvYWxUZXh0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3llYXItZ29hbC10ZXh0JykhO1xuICBwcml2YXRlIHRvYXN0RWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtbXNnJykhO1xuXG4gIHByaXZhdGUgY2FsWWVhckVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhbC15ZWFyJykhO1xuICBwcml2YXRlIGNhbERhdGVFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYWwtZGF0ZScpITtcbiAgcHJpdmF0ZSBjYWxGb3JlY2FzdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NhbC1mb3JlY2FzdCcpITtcblxuICBwcml2YXRlIGJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blMxID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zMScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blMyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zMicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blM0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zNCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5Qb2xpdGllcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcG9saXRpZXMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGluc3BUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXRpdGxlJykhO1xuICBwcml2YXRlIGluc3BCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWJhZGdlJykhO1xuICBwcml2YXRlIGluc3BEZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtZGVzYycpITtcbiAgcHJpdmF0ZSBpbnNwTWV0ZXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtbWV0ZXJzJykhO1xuICBwcml2YXRlIGluc3BBY3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtYWN0aW9ucycpITtcblxuICBwcml2YXRlIHBvbGl0eUxpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncG9saXR5LWxpc3QnKSE7XG5cbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0SW5zcGVjdG9yU2lnID0gJyc7XG4gIHByaXZhdGUgbGFzdFBvbGl0eVNpZyA9ICcnO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogU2ltdWxhdGlvbiwgYXVkaW86IEdhbWVBdWRpbywgb25TdGFydE9yUmVzdGFydDogKCkgPT4gdm9pZCkge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcbiAgICB0aGlzLm9uU3RhcnRPclJlc3RhcnQgPSBvblN0YXJ0T3JSZXN0YXJ0O1xuICAgIHRoaXMuY2FsZW5kYXJXaGVlbCA9IG5ldyBDYWxlbmRhcldoZWVsKGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYWxlbmRhci1zdmctd3JhcCcpISk7XG4gICAgdGhpcy5iaW5kQ29udHJvbHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZENvbnRyb2xzKCk6IHZvaWQge1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnaGFydmVzdCcpO1xuICAgICAgdGhpcy5zaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHRoaXMudGl0bGVNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZExheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5vblN0YXJ0T3JSZXN0YXJ0KCk7XG4gICAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnaGFydmVzdCcpO1xuICAgICAgdGhpcy5zaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZExheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5vblN0YXJ0T3JSZXN0YXJ0KCk7XG4gICAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4taGVscCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICB0aGlzLmhlbHBNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1oZWxwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5oZWxwTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5Qb2xpdGllcy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snKTtcbiAgICAgIHRoaXMucG9saXR5RHJhd2VyLmNsYXNzTGlzdC50b2dnbGUoJ29wZW4nKTtcbiAgICAgIHRoaXMuYnRuUG9saXRpZXMuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWFjdGl2ZScsIHRoaXMucG9saXR5RHJhd2VyLmNsYXNzTGlzdC5jb250YWlucygnb3BlbicpKTtcbiAgICAgIHRoaXMubGFzdFBvbGl0eVNpZyA9ICcnO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdHJ1ZSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLXBvbGl0aWVzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycpO1xuICAgICAgdGhpcy5wb2xpdHlEcmF3ZXIuY2xhc3NMaXN0LnJlbW92ZSgnb3BlbicpO1xuICAgICAgdGhpcy5idG5Qb2xpdGllcy5jbGFzc0xpc3QucmVtb3ZlKCdidG4tYWN0aXZlJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnTXV0ZWQnIDogJ1NGWCBPbic7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zaW0udG9nZ2xlUGF1c2UoKTtcbiAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5TMS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDEpO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdHJ1ZSk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5TMi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDIpO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdHJ1ZSk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5TNC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnNldFNwZWVkKDQpO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdHJ1ZSk7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgc2hvd1RvYXN0KG1zZzogc3RyaW5nKTogdm9pZCB7XG4gICAgdGhpcy50b2FzdEVsLnRleHRDb250ZW50ID0gbXNnO1xuICAgIHRoaXMudG9hc3RFbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0RWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH0sIDM2MDApO1xuICB9XG5cbiAgcHVibGljIHNob3dFbmRTY3JlZW4oc25hcDogU2ltU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBpc1dpbiA9IHNuYXAuc2NyZWVuID09PSAndmljdG9yeSc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1iYWRnZScpIS50ZXh0Q29udGVudCA9IGlzV2luID8gJzUtWWVhciBDeWNsZSBDb21wbGV0ZScgOiAnVXJiYW4gQ29sbGFwc2UnO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSEudGV4dENvbnRlbnQgPSBpc1dpbiA/ICdTdW5zdG9uZSBDaXR5IFRocml2ZXMhJyA6ICdDaXR5LVN0YXRlIEFiYW5kb25lZCc7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1kZXNjJykhLnRleHRDb250ZW50ID0gc25hcC5lbmRSZWFzb247XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1wb3AnKSEudGV4dENvbnRlbnQgPSBgJHtzbmFwLnBvcHVsYXRpb259YDtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRheXMnKSEudGV4dENvbnRlbnQgPSBgJHtzbmFwLmNhbGVuZGFyLnRvdGFsRGF5fWA7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zY29yZScpIS50ZXh0Q29udGVudCA9IGAke3NuYXAuc2NvcmV9YDtcbiAgICB0aGlzLnBvbGl0eURyYXdlci5jbGFzc0xpc3QucmVtb3ZlKCdvcGVuJyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jU2NyZWVuVmlzaWJpbGl0eShzbmFwOiBTaW1TbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy50aXRsZU1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5odWRMYXllci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZW5kTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnRpdGxlTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmh1ZExheWVyLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odWRMYXllci5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2hvd0VuZFNjcmVlbihzbmFwKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKHNuYXA6IFNpbVNuYXBzaG90LCBmb3JjZSA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgdG90YWxXYXRlciA9IHNuYXAucmVzZXJ2b2lyV2F0ZXIgKyBzbmFwLmNodWx0dW5XYXRlcjtcbiAgICBjb25zdCB0b3RhbENhcCA9IHNuYXAucmVzZXJ2b2lyQ2FwYWNpdHkgKyBzbmFwLmNodWx0dW5DYXBhY2l0eTtcbiAgICBjb25zdCB3YXRlclBjdCA9IHRvdGFsV2F0ZXIgLyBNYXRoLm1heCgxLCB0b3RhbENhcCk7XG5cbiAgICAvLyBUb3AgSFVEIHN0YXRzXG4gICAgdGhpcy5wb3BFbC50ZXh0Q29udGVudCA9IGAke3NuYXAucG9wdWxhdGlvbn1gO1xuICAgIHRoaXMucG9wRWwuY2xhc3NOYW1lID0gYHN0YXQtdmFsdWUgJHtzbmFwLnBvcHVsYXRpb24gPCA3NSA/ICdkYW5nZXInIDogc25hcC5wb3B1bGF0aW9uID4gMjEwID8gJ2dvb2QnIDogJyd9YDtcblxuICAgIHRoaXMuZm9vZEVsLnRleHRDb250ZW50ID0gYCR7c25hcC5mb29kfWA7XG4gICAgdGhpcy5mb29kRWwuY2xhc3NOYW1lID0gYHN0YXQtdmFsdWUgJHtzbmFwLmZvb2QgPCA0NSA/ICdkYW5nZXInIDogc25hcC5mb29kIDwgMTEwID8gJ3dhcm4nIDogJyd9YDtcblxuICAgIHRoaXMud2F0ZXJFbC50ZXh0Q29udGVudCA9IGAke3RvdGFsV2F0ZXJ9IC8gJHt0b3RhbENhcH1gO1xuICAgIHRoaXMud2F0ZXJFbC5jbGFzc05hbWUgPSBgc3RhdC12YWx1ZSAke3dhdGVyUGN0IDwgMC4yID8gJ2RhbmdlcicgOiB3YXRlclBjdCA8IDAuNDIgPyAnd2FybicgOiAnZ29vZCd9YDtcblxuICAgIHRoaXMuc29pbEVsLnRleHRDb250ZW50ID0gYCR7c25hcC5hdmdTb2lsSGVhbHRofSVgO1xuICAgIHRoaXMuc29pbEVsLmNsYXNzTmFtZSA9IGBzdGF0LXZhbHVlICR7c25hcC5hdmdTb2lsSGVhbHRoIDwgNDUgPyAnZGFuZ2VyJyA6IHNuYXAuYXZnU29pbEhlYWx0aCA8IDcwID8gJ3dhcm4nIDogJ2dvb2QnfWA7XG5cbiAgICB0aGlzLmphZGVFbC50ZXh0Q29udGVudCA9IGAke3NuYXAuamFkZVByZXN0aWdlfWA7XG5cbiAgICAvLyBTZWFzb24gYmFubmVyXG4gICAgY29uc3QgY2FsID0gc25hcC5jYWxlbmRhcjtcbiAgICB0aGlzLnNlYXNvbkJhbm5lci5jbGFzc05hbWUgPSAnc2Vhc29uLWJhbm5lcic7XG4gICAgbGV0IHNlYXNvbkJhZGdlID0gY2FsLnNlYXNvbkxhYmVsO1xuICAgIGlmIChjYWwuZHJvdWdodFNldmVyaXR5ID09PSAnc2V2ZXJlJykge1xuICAgICAgdGhpcy5zZWFzb25CYW5uZXIuY2xhc3NMaXN0LmFkZCgnZHJvdWdodCcpO1xuICAgICAgc2Vhc29uQmFkZ2UgPSBgXHVEODNEXHVERDI1IFNFVkVSRSBEUk9VR0hUICgke2NhbC5zZWFzb25MYWJlbH0pYDtcbiAgICB9IGVsc2UgaWYgKGNhbC5kcm91Z2h0U2V2ZXJpdHkgPT09ICdtaWxkJykge1xuICAgICAgdGhpcy5zZWFzb25CYW5uZXIuY2xhc3NMaXN0LmFkZCgnZHJvdWdodCcpO1xuICAgICAgc2Vhc29uQmFkZ2UgPSBgXHUyNkEwXHVGRTBGIERyeSBTcGVsbCAoJHtjYWwuc2Vhc29uTGFiZWx9KWA7XG4gICAgfSBlbHNlIGlmIChjYWwuaXNaZW5pdGgpIHtcbiAgICAgIHRoaXMuc2Vhc29uQmFubmVyLmNsYXNzTGlzdC5hZGQoJ3plbml0aCcpO1xuICAgICAgc2Vhc29uQmFkZ2UgPSBgXHUyNjAwXHVGRTBGIFplbml0aCBTdW4gQWxpZ25tZW50IFx1MDBCNyAke2NhbC5zZWFzb25MYWJlbH1gO1xuICAgIH0gZWxzZSBpZiAoY2FsLnNlYXNvbiAhPT0gJ2RyeScpIHtcbiAgICAgIHRoaXMuc2Vhc29uQmFubmVyLmNsYXNzTGlzdC5hZGQoJ3JhaW55Jyk7XG4gICAgICBzZWFzb25CYWRnZSA9IGBcdUQ4M0NcdURGMjdcdUZFMEYgJHtjYWwuc2Vhc29uTGFiZWx9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgc2Vhc29uQmFkZ2UgPSBgXHUyNjAwXHVGRTBGICR7Y2FsLnNlYXNvbkxhYmVsfWA7XG4gICAgfVxuICAgIHRoaXMuc2Vhc29uVGV4dC50ZXh0Q29udGVudCA9IHNlYXNvbkJhZGdlO1xuICAgIHRoaXMueWVhckdvYWxUZXh0LnRleHRDb250ZW50ID0gYFllYXIgJHtNYXRoLm1pbig1LCBjYWwueWVhcil9IC8gNWA7XG5cbiAgICAvLyBDYWxlbmRhciBXaGVlbCAmIEluZm9cbiAgICB0aGlzLmNhbGVuZGFyV2hlZWwudXBkYXRlKGNhbCk7XG4gICAgdGhpcy5jYWxZZWFyRWwudGV4dENvbnRlbnQgPSBgWUVBUiAke01hdGgubWluKDUsIGNhbC55ZWFyKX0gXHUwMEI3IERBWSAke2NhbC5kYXlPZlllYXIgKyAxfSAvIDM2NWA7XG4gICAgdGhpcy5jYWxEYXRlRWwudGV4dENvbnRlbnQgPSBgJHtjYWwudHpvbGtpbk51bWJlcn0gJHtjYWwudHpvbGtpbkRheU5hbWV9IFx1MDBCNyAke2NhbC5oYWFiRGF5fSAke2NhbC5oYWFiTW9udGhOYW1lfWA7XG4gICAgdGhpcy5jYWxGb3JlY2FzdEVsLnRleHRDb250ZW50ID0gY2FsLmZvcmVjYXN0VGV4dDtcblxuICAgIC8vIFNwZWVkIEJ1dHRvbnNcbiAgICB0aGlzLmJ0blBhdXNlLnRleHRDb250ZW50ID0gc25hcC5wYXVzZWQgPyAnUGxheScgOiAnfHwnO1xuICAgIHRoaXMuYnRuUGF1c2UuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLWdvbGQnLCBzbmFwLnBhdXNlZCk7XG4gICAgdGhpcy5idG5TMS5jbGFzc0xpc3QudG9nZ2xlKCdidG4tcHJpbWFyeScsICFzbmFwLnBhdXNlZCAmJiBzbmFwLnNwZWVkID09PSAxKTtcbiAgICB0aGlzLmJ0blMyLmNsYXNzTGlzdC50b2dnbGUoJ2J0bi1wcmltYXJ5JywgIXNuYXAucGF1c2VkICYmIHNuYXAuc3BlZWQgPT09IDIpO1xuICAgIHRoaXMuYnRuUzQuY2xhc3NMaXN0LnRvZ2dsZSgnYnRuLXByaW1hcnknLCAhc25hcC5wYXVzZWQgJiYgc25hcC5zcGVlZCA9PT0gNCk7XG5cbiAgICAvLyBDb250ZXh0IEluc3BlY3RvclxuICAgIHRoaXMucmVuZGVySW5zcGVjdG9yKHNuYXAsIGZvcmNlKTtcblxuICAgIC8vIFBvbGl0eSBEcmF3ZXIgKG9ubHkgcmVidWlsZCBET00gd2hlbiBvcGVuIGFuZCB2YWx1ZXMgY2hhbmdlKVxuICAgIGlmICh0aGlzLnBvbGl0eURyYXdlci5jbGFzc0xpc3QuY29udGFpbnMoJ29wZW4nKSkge1xuICAgICAgdGhpcy5yZW5kZXJQb2xpdGllcyhzbmFwLCBmb3JjZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJJbnNwZWN0b3Ioc25hcDogU2ltU25hcHNob3QsIGZvcmNlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgc2VsID0gc25hcC5zZWxlY3Rpb247XG4gICAgbGV0IHNpZyA9IGAke3NlbC5raW5kfToke3NuYXAuZm9vZCA+PSAzNX06JHtzbmFwLmZvb2QgPj0gMTh9OiR7c25hcC5mb29kID49IDEyfToke3NuYXAuZGl2ZXJ0UnVub2ZmfToke3NuYXAud2F0ZXJSYXRpb25pbmd9OiR7c25hcC5kcmVkZ2VDb29sZG93bkRheXMgPiAwfWA7XG4gICAgaWYgKHNlbC5raW5kID09PSAncGxvdCcpIHtcbiAgICAgIGNvbnN0IHAgPSBzbmFwLnBsb3RzW3NlbC5pZF07XG4gICAgICBzaWcgKz0gYDoke3AuaWR9OiR7cC5zdGF0ZX06JHtNYXRoLnJvdW5kKHAuc29pbEZlcnRpbGl0eSl9OiR7TWF0aC5yb3VuZChwLmdyb3d0aCl9OiR7TWF0aC5yb3VuZChwLmZhbGxvd1Byb2dyZXNzKX1gO1xuICAgIH0gZWxzZSBpZiAoc2VsLmtpbmQgPT09ICdyZXNlcnZvaXInKSB7XG4gICAgICBzaWcgKz0gYDoke3NuYXAucmVzZXJ2b2lyV2F0ZXJ9OiR7c25hcC5yZXNlcnZvaXJDYXBhY2l0eX1gO1xuICAgIH0gZWxzZSBpZiAoc2VsLmtpbmQgPT09ICdjaHVsdHVuJykge1xuICAgICAgc2lnICs9IGA6JHtzZWwuaW5kZXh9OiR7c25hcC5jaHVsdHVuV2F0ZXJ9OiR7c25hcC5jaHVsdHVuQ2FwYWNpdHl9YDtcbiAgICB9XG5cbiAgICBpZiAoIWZvcmNlICYmIHNpZyA9PT0gdGhpcy5sYXN0SW5zcGVjdG9yU2lnKSByZXR1cm47XG4gICAgdGhpcy5sYXN0SW5zcGVjdG9yU2lnID0gc2lnO1xuXG4gICAgdGhpcy5pbnNwTWV0ZXJzLmlubmVySFRNTCA9ICcnO1xuICAgIHRoaXMuaW5zcEFjdGlvbnMuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAoc2VsLmtpbmQgPT09ICdvYnNlcnZhdG9yeScpIHtcbiAgICAgIHRoaXMuaW5zcFRpdGxlLnRleHRDb250ZW50ID0gJ1N1bnN0b25lIE9ic2VydmF0b3J5JztcbiAgICAgIHRoaXMuaW5zcEJhZGdlLnRleHRDb250ZW50ID0gc25hcC5jYWxlbmRhci5pc1plbml0aCA/ICdaZW5pdGggQWN0aXZlIScgOiAnQ2l0eSBIZWFydCc7XG4gICAgICB0aGlzLmluc3BEZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1RyYWNrIHNvbGFyIHplbml0aHMgYW5kIGRpcmVjdCBsaW1lc3RvbmUgcGxhemEgcnVub2ZmIGludG8gdW5kZXJncm91bmQgY2h1bHR1bmVzIHRvIGVuZHVyZSBtdWx0aS15ZWFyIGRyb3VnaHRzLic7XG4gICAgICB0aGlzLmFkZE1ldGVyKCdDaHVsdHVuZXMnLCBzbmFwLmNodWx0dW5XYXRlciwgc25hcC5jaHVsdHVuQ2FwYWNpdHksICcjNDhiOGQwJyk7XG4gICAgICB0aGlzLmFkZEFjdGlvbkJ0bihcbiAgICAgICAgc25hcC5kaXZlcnRSdW5vZmYgPyAnUnVub2ZmIFx1MjE5MiBDaHVsdHVuZXMgKE9OKScgOiAnRGl2ZXJ0IFBsYXphIFJ1bm9mZicsXG4gICAgICAgIHNuYXAuZGl2ZXJ0UnVub2ZmID8gJ2J0bi1hY3RpdmUnIDogJ2J0bi1wcmltYXJ5JyxcbiAgICAgICAgKCkgPT4ge1xuICAgICAgICAgIHRoaXMuc2ltLnRvZ2dsZURpdmVydFJ1bm9mZigpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgICB9XG4gICAgICApO1xuICAgICAgdGhpcy5hZGRBY3Rpb25CdG4oXG4gICAgICAgIHNuYXAud2F0ZXJSYXRpb25pbmcgPyAnUmF0aW9uaW5nIChPTiknIDogJ1dhdGVyIFJhdGlvbmluZycsXG4gICAgICAgIHNuYXAud2F0ZXJSYXRpb25pbmcgPyAnYnRuLWdvbGQnIDogJycsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNpbS50b2dnbGVXYXRlclJhdGlvbmluZygpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgICB9XG4gICAgICApO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmIChzZWwua2luZCA9PT0gJ3Jlc2Vydm9pcicpIHtcbiAgICAgIGNvbnN0IHBjdCA9IE1hdGgucm91bmQoKHNuYXAucmVzZXJ2b2lyV2F0ZXIgLyBNYXRoLm1heCgxLCBzbmFwLnJlc2Vydm9pckNhcGFjaXR5KSkgKiAxMDApO1xuICAgICAgdGhpcy5pbnNwVGl0bGUudGV4dENvbnRlbnQgPSAnTGltZXN0b25lIFJlc2Vydm9pcic7XG4gICAgICB0aGlzLmluc3BCYWRnZS50ZXh0Q29udGVudCA9IGAke3BjdH0lIEZ1bGxgO1xuICAgICAgdGhpcy5pbnNwRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdPcGVuLWFpciBzdGVwcGVkIGJhc2luLiBEcmVkZ2luZyByZW1vdmVzIG1vbnNvb24gc2lsdCBhbmQgZXhwYW5kcyBjYXBhY2l0eSwgYmVzdCBkb25lIGJlZm9yZSBvciBkdXJpbmcgcmFpbnMuJztcbiAgICAgIHRoaXMuYWRkTWV0ZXIoJ1N0b3JlZCcsIHNuYXAucmVzZXJ2b2lyV2F0ZXIsIHNuYXAucmVzZXJ2b2lyQ2FwYWNpdHksIHBjdCA8IDI1ID8gJyNlMDVhNDcnIDogJyM0OGI4ZDAnKTtcbiAgICAgIGNvbnN0IGRyZWRnZUxhYmVsID1cbiAgICAgICAgc25hcC5kcmVkZ2VDb29sZG93bkRheXMgPiAwXG4gICAgICAgICAgPyBgRHJlZGdpbmcgKCR7c25hcC5kcmVkZ2VDb29sZG93bkRheXN9ZClgXG4gICAgICAgICAgOiBzbmFwLnJlc2Vydm9pckNhcGFjaXR5ID49IDEwMDBcbiAgICAgICAgICA/ICdNYXggQ2FwYWNpdHknXG4gICAgICAgICAgOiAnRHJlZGdlICgxOCBGb29kKSc7XG4gICAgICB0aGlzLmFkZEFjdGlvbkJ0bihcbiAgICAgICAgZHJlZGdlTGFiZWwsXG4gICAgICAgICdidG4tcHJpbWFyeScsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNpbS5kcmVkZ2VSZXNlcnZvaXIoKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICAgICAgfSxcbiAgICAgICAgc25hcC5kcmVkZ2VDb29sZG93bkRheXMgPiAwIHx8IHNuYXAuZm9vZCA8IDE4IHx8IHNuYXAucmVzZXJ2b2lyQ2FwYWNpdHkgPj0gMTAwMFxuICAgICAgKTtcbiAgICAgIHRoaXMuYWRkQWN0aW9uQnRuKFxuICAgICAgICBzbmFwLndhdGVyUmF0aW9uaW5nID8gJ1JhdGlvbmluZyAoT04pJyA6ICdSYXRpb24gV2F0ZXInLFxuICAgICAgICBzbmFwLndhdGVyUmF0aW9uaW5nID8gJ2J0bi1nb2xkJyA6ICcnLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zaW0udG9nZ2xlV2F0ZXJSYXRpb25pbmcoKTtcbiAgICAgICAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICAgICAgfVxuICAgICAgKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc2VsLmtpbmQgPT09ICdjaHVsdHVuJykge1xuICAgICAgY29uc3QgcGN0ID0gTWF0aC5yb3VuZCgoc25hcC5jaHVsdHVuV2F0ZXIgLyBNYXRoLm1heCgxLCBzbmFwLmNodWx0dW5DYXBhY2l0eSkpICogMTAwKTtcbiAgICAgIHRoaXMuaW5zcFRpdGxlLnRleHRDb250ZW50ID0gYFVuZGVyZ3JvdW5kIENodWx0dW4gIyR7c2VsLmluZGV4ICsgMX1gO1xuICAgICAgdGhpcy5pbnNwQmFkZ2UudGV4dENvbnRlbnQgPSBgJHtwY3R9JSBTZWFsZWRgO1xuICAgICAgdGhpcy5pbnNwRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdDYXJ2ZWQgc3VidGVycmFuZWFuIGxpbWVzdG9uZSBjaXN0ZXJuLiBTZWFsZWQgZnJvbSB0cm9waWNhbCBzdW4gc28gc3RvcmVkIHdhdGVyIG5ldmVyIGV2YXBvcmF0ZXMgZHVyaW5nIGRyb3VnaHRzLic7XG4gICAgICB0aGlzLmFkZE1ldGVyKCdDaXN0ZXJucycsIHNuYXAuY2h1bHR1bldhdGVyLCBzbmFwLmNodWx0dW5DYXBhY2l0eSwgJyMzOGM5OWEnKTtcbiAgICAgIHRoaXMuYWRkQWN0aW9uQnRuKFxuICAgICAgICBzbmFwLmRpdmVydFJ1bm9mZiA/ICdQbGF6YSBSdW5vZmY6IE9OJyA6ICdEaXZlcnQgUGxhemEgUnVub2ZmJyxcbiAgICAgICAgc25hcC5kaXZlcnRSdW5vZmYgPyAnYnRuLWFjdGl2ZScgOiAnYnRuLXByaW1hcnknLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zaW0udG9nZ2xlRGl2ZXJ0UnVub2ZmKCk7XG4gICAgICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgICk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gU2VsZWN0ZWQgTWlscGEgUGxvdFxuICAgIGNvbnN0IHBsb3Q6IE1pbHBhUGxvdCA9IHNuYXAucGxvdHNbc2VsLmlkXTtcbiAgICBjb25zdCBzdGF0ZUxhYmVsczogUmVjb3JkPE1pbHBhUGxvdFsnc3RhdGUnXSwgc3RyaW5nPiA9IHtcbiAgICAgIGZvcmVzdDogJ0RlbnNlIEZvcmVzdCcsXG4gICAgICBjbGVhcmVkOiAnQ2xlYXJlZCBTb2lsJyxcbiAgICAgIGdyb3dpbmc6ICdHcm93aW5nIE1pbHBhJyxcbiAgICAgIGhhcnZlc3RhYmxlOiAnUmVhZHkgdG8gSGFydmVzdCEnLFxuICAgICAgZmFsbG93OiAnRmFsbG93IFJlc3RpbmcnLFxuICAgIH07XG4gICAgdGhpcy5pbnNwVGl0bGUudGV4dENvbnRlbnQgPSBwbG90Lm5hbWU7XG4gICAgdGhpcy5pbnNwQmFkZ2UudGV4dENvbnRlbnQgPSBzdGF0ZUxhYmVsc1twbG90LnN0YXRlXTtcblxuICAgIGlmIChwbG90LnN0YXRlID09PSAnZm9yZXN0Jykge1xuICAgICAgdGhpcy5pbnNwRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdNYXR1cmUgcmFpbmZvcmVzdCBjYW5vcHkuIENsZWFyaW5nIGJ1cm5zIGJydXNoIGludG8gbnV0cmllbnQtcmljaCBhc2ggKCsxNCUgU29pbCBGZXJ0aWxpdHkpLic7XG4gICAgfSBlbHNlIGlmIChwbG90LnN0YXRlID09PSAnY2xlYXJlZCcpIHtcbiAgICAgIHRoaXMuaW5zcERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICBwbG90LmNvbnNlY3V0aXZlQ3JvcHMgPj0gMVxuICAgICAgICAgID8gJ1JlY2VudGx5IGhhcnZlc3RlZCEgTGVhdmUgRmFsbG93IHRvIHJlZ2VuZXJhdGUgc29pbCwgb3IgcmVwbGFudCBhdCB0aGUgY29zdCBvZiBzb2lsIGZlcnRpbGl0eS4nXG4gICAgICAgICAgOiAnQXNoLWZlcnRpbGl6ZWQgc29pbCByZWFkeSBmb3IgbWFpemUsIGJlYW5zLCBhbmQgc3F1YXNoLiBCZXN0IHBsYW50ZWQgZHVyaW5nIFJhaW55IFNlYXNvbiBvciBaZW5pdGghJztcbiAgICB9IGVsc2UgaWYgKHBsb3Quc3RhdGUgPT09ICdncm93aW5nJykge1xuICAgICAgdGhpcy5pbnNwRGVzYy50ZXh0Q29udGVudCA9IHBsb3QuemVuaXRoQmxlc3NlZFxuICAgICAgICA/ICdaZW5pdGgtYmxlc3NlZCBtYWl6ZSwgYmVhbnMsIGFuZCBzcXVhc2ggdGhyaXZpbmcgKCsyMCUgYm9udXMgeWllbGQgdXBvbiBoYXJ2ZXN0KS4nXG4gICAgICAgIDogJ01haXplIHN0YWxrcyBzdXBwb3J0IGJlYW4gdmluZXMgd2hpbGUgc3F1YXNoIGxlYXZlcyBzaGFkZSB0aGUgc29pbC4nO1xuICAgIH0gZWxzZSBpZiAocGxvdC5zdGF0ZSA9PT0gJ2hhcnZlc3RhYmxlJykge1xuICAgICAgdGhpcy5pbnNwRGVzYy50ZXh0Q29udGVudCA9ICdHb2xkZW4gbWFpemUgZWFycyBhbmQgcmlwZSBzcXVhc2ggYXJlIHJlYWR5ISBIYXJ2ZXN0IG5vdyB0byBmaWxsIGNpdHkgZ3JhbmFyaWVzLic7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaW5zcERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAnUmVzdGluZyBmb3Jlc3QtZ2FyZGVuIHJlZ2VuZXJhdGluZyBodW11cyBhbmQgeW91bmcgc2FwbGluZ3MuIFNvaWwgZmVydGlsaXR5IHJlY292ZXJzIGVhY2ggZGF5Lic7XG4gICAgfVxuXG4gICAgY29uc3QgZmVydENvbG9yID0gcGxvdC5zb2lsRmVydGlsaXR5IDwgNDUgPyAnI2UwNWE0NycgOiBwbG90LnNvaWxGZXJ0aWxpdHkgPCA3MiA/ICcjZTY4YTJlJyA6ICcjMzhjOTlhJztcbiAgICB0aGlzLmFkZE1ldGVyKCdTb2lsJywgTWF0aC5yb3VuZChwbG90LnNvaWxGZXJ0aWxpdHkpLCAxMDAsIGZlcnRDb2xvciwgJyUnKTtcbiAgICBpZiAocGxvdC5zdGF0ZSA9PT0gJ2dyb3dpbmcnKSB7XG4gICAgICB0aGlzLmFkZE1ldGVyKCdHcm93dGgnLCBNYXRoLnJvdW5kKHBsb3QuZ3Jvd3RoKSwgMTAwLCAnI2YyYzE0ZScsICclJyk7XG4gICAgfSBlbHNlIGlmIChwbG90LnN0YXRlID09PSAnZmFsbG93Jykge1xuICAgICAgdGhpcy5hZGRNZXRlcignUmVncm93dGgnLCBNYXRoLnJvdW5kKHBsb3QuZmFsbG93UHJvZ3Jlc3MpLCAxMDAsICcjN2VlMDgxJywgJyUnKTtcbiAgICB9XG5cbiAgICBpZiAocGxvdC5zdGF0ZSA9PT0gJ2ZvcmVzdCcpIHtcbiAgICAgIHRoaXMuYWRkQWN0aW9uQnRuKCdDbGVhciAmIEFzaC1GZXJ0aWxpemUnLCAnYnRuLXByaW1hcnknLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLmNsZWFyUGxvdChwbG90LmlkKTtcbiAgICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdHJ1ZSk7XG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHBsb3Quc3RhdGUgPT09ICdjbGVhcmVkJykge1xuICAgICAgdGhpcy5hZGRBY3Rpb25CdG4oXG4gICAgICAgICdQbGFudCBNaWxwYSAoMTIgRm9vZCknLFxuICAgICAgICAnYnRuLXByaW1hcnknLFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5zaW0ucGxhbnRQbG90KHBsb3QuaWQpO1xuICAgICAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgICB9LFxuICAgICAgICBzbmFwLmZvb2QgPCAxMlxuICAgICAgKTtcbiAgICAgIHRoaXMuYWRkQWN0aW9uQnRuKCdMZWF2ZSBGYWxsb3cnLCAnJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5sZWF2ZVBsb3RGYWxsb3cocGxvdC5pZCk7XG4gICAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChwbG90LnN0YXRlID09PSAnaGFydmVzdGFibGUnKSB7XG4gICAgICB0aGlzLmFkZEFjdGlvbkJ0bignSGFydmVzdCBNYWl6ZScsICdidG4tZ29sZCcsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0uaGFydmVzdFBsb3QocGxvdC5pZCk7XG4gICAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChwbG90LnN0YXRlID09PSAnZmFsbG93Jykge1xuICAgICAgdGhpcy5hZGRBY3Rpb25CdG4oJ0NsZWFyIEVhcmx5JywgJycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zaW0uY2xlYXJQbG90KHBsb3QuaWQpO1xuICAgICAgICB0aGlzLnJlbmRlcih0aGlzLnNpbS5nZXRTbmFwc2hvdCgpLCB0cnVlKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWRkTWV0ZXIobGFiZWw6IHN0cmluZywgdmFsOiBudW1iZXIsIG1heDogbnVtYmVyLCBjb2xvcjogc3RyaW5nLCBzdWZmaXggPSAnJyk6IHZvaWQge1xuICAgIGNvbnN0IHBjdCA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgKHZhbCAvIE1hdGgubWF4KDEsIG1heCkpICogMTAwKSk7XG4gICAgY29uc3Qgcm93ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgcm93LmNsYXNzTmFtZSA9ICdtZXRlci1yb3cnO1xuICAgIHJvdy5pbm5lckhUTUwgPSBgXG4gICAgICA8c3BhbiBzdHlsZT1cIm1pbi13aWR0aDo1NHB4O2NvbG9yOnZhcigtLXRleHQtbXV0ZWQpO1wiPiR7bGFiZWx9PC9zcGFuPlxuICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWJhclwiPjxkaXYgY2xhc3M9XCJtZXRlci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke3BjdC50b0ZpeGVkKDEpfSU7YmFja2dyb3VuZDoke2NvbG9yfTtcIj48L2Rpdj48L2Rpdj5cbiAgICAgIDxzcGFuIHN0eWxlPVwibWluLXdpZHRoOjUycHg7dGV4dC1hbGlnbjpyaWdodDtmb250LXdlaWdodDo3MDA7XCI+JHt2YWx9JHtzdWZmaXggfHwgYC8ke21heH1gfTwvc3Bhbj5cbiAgICBgO1xuICAgIHRoaXMuaW5zcE1ldGVycy5hcHBlbmRDaGlsZChyb3cpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRBY3Rpb25CdG4obGFiZWw6IHN0cmluZywgZXh0cmFDbGFzczogc3RyaW5nLCBvbkNsaWNrOiAoKSA9PiB2b2lkLCBkaXNhYmxlZCA9IGZhbHNlKTogdm9pZCB7XG4gICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgYnRuLnR5cGUgPSAnYnV0dG9uJztcbiAgICBidG4uY2xhc3NOYW1lID0gYGJ0biBidG4tc20gJHtleHRyYUNsYXNzfWAudHJpbSgpO1xuICAgIGJ0bi50ZXh0Q29udGVudCA9IGxhYmVsO1xuICAgIGJ0bi5kaXNhYmxlZCA9IGRpc2FibGVkO1xuICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIG9uQ2xpY2spO1xuICAgIHRoaXMuaW5zcEFjdGlvbnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUG9saXRpZXMoc25hcDogU2ltU25hcHNob3QsIGZvcmNlOiBib29sZWFuKTogdm9pZCB7XG4gICAgY29uc3Qgc2lnID0gc25hcC5wb2xpdGllc1xuICAgICAgLm1hcCgocCkgPT4gYCR7cC5pZH06JHtNYXRoLnJvdW5kKHAudHJ1c3QpfToke3AuaW1wb3J0RGF5c0xlZnR9YClcbiAgICAgIC5qb2luKCd8JykgKyBgfGYke3NuYXAuZm9vZCA+PSAzNX18aiR7c25hcC5qYWRlUHJlc3RpZ2V9YDtcbiAgICBpZiAoIWZvcmNlICYmIHNpZyA9PT0gdGhpcy5sYXN0UG9saXR5U2lnKSByZXR1cm47XG4gICAgdGhpcy5sYXN0UG9saXR5U2lnID0gc2lnO1xuXG4gICAgdGhpcy5wb2xpdHlMaXN0LmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgcCBvZiBzbmFwLnBvbGl0aWVzKSB7XG4gICAgICBjb25zdCB0cnVzdCA9IE1hdGgucm91bmQocC50cnVzdCk7XG4gICAgICBsZXQgc3RhdHVzTGFiZWwgPSAnRnJpZW5kbHknO1xuICAgICAgbGV0IHN0YXR1c0NvbG9yID0gJyNmMmMxNGUnO1xuICAgICAgaWYgKHRydXN0ID49IDY1KSB7XG4gICAgICAgIHN0YXR1c0xhYmVsID0gJ0FsbGllZCAoSW1wb3J0cyBBY3RpdmUpJztcbiAgICAgICAgc3RhdHVzQ29sb3IgPSAnIzM4Yzk5YSc7XG4gICAgICB9IGVsc2UgaWYgKHRydXN0IDwgMzApIHtcbiAgICAgICAgc3RhdHVzTGFiZWwgPSAnQnJva2VuIChIYWx0ZWQpJztcbiAgICAgICAgc3RhdHVzQ29sb3IgPSAnI2UwNWE0Nyc7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNhcmQuY2xhc3NOYW1lID0gJ3BvbGl0eS1jYXJkJztcbiAgICAgIGNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9saXR5LXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicG9saXR5LW5hbWVcIj4ke3AubmFtZX08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJwb2xpdHktc3RhdHVzXCIgc3R5bGU9XCJjb2xvcjoke3N0YXR1c0NvbG9yfTtcIj4ke3N0YXR1c0xhYmVsfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJwb2xpdHktbWV0YVwiPiR7cC5zcGVjaWFsdHl9IFx1MDBCNyBDYXJhdmFuIGluICR7cC5pbXBvcnREYXlzTGVmdH1kPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1yb3dcIj5cbiAgICAgICAgICA8c3BhbiBzdHlsZT1cImNvbG9yOnZhcigtLXRleHQtbXV0ZWQpO1wiPlRydXN0PC9zcGFuPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1iYXJcIj48ZGl2IGNsYXNzPVwibWV0ZXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHt0cnVzdH0lO2JhY2tncm91bmQ6JHtzdGF0dXNDb2xvcn07XCI+PC9kaXY+PC9kaXY+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXdlaWdodDo3MDA7XCI+JHt0cnVzdH0lPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvbGl0eS1idG5zXCI+PC9kaXY+XG4gICAgICBgO1xuXG4gICAgICBjb25zdCBidG5XcmFwID0gY2FyZC5xdWVyeVNlbGVjdG9yKCcucG9saXR5LWJ0bnMnKSE7XG4gICAgICBjb25zdCBtYWl6ZUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgbWFpemVCdG4udHlwZSA9ICdidXR0b24nO1xuICAgICAgbWFpemVCdG4uY2xhc3NOYW1lID0gJ2J0biBidG4tc20gYnRuLXByaW1hcnknO1xuICAgICAgbWFpemVCdG4udGV4dENvbnRlbnQgPSAnVHJhZGUgMzUgTWFpemUgKCsxOCknO1xuICAgICAgbWFpemVCdG4uZGlzYWJsZWQgPSBzbmFwLmZvb2QgPCAzNTtcbiAgICAgIG1haXplQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS50cmFkZU1haXplV2l0aFBvbGl0eShwLmlkKTtcbiAgICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U25hcHNob3QoKSwgdHJ1ZSk7XG4gICAgICB9KTtcblxuICAgICAgY29uc3QgamFkZUJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgamFkZUJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBqYWRlQnRuLmNsYXNzTmFtZSA9ICdidG4gYnRuLXNtIGJ0bi1nb2xkJztcbiAgICAgIGphZGVCdG4udGV4dENvbnRlbnQgPSAnSmFkZSBHaWZ0ICgrMjgpJztcbiAgICAgIGphZGVCdG4uZGlzYWJsZWQgPSBzbmFwLmphZGVQcmVzdGlnZSA8IDE7XG4gICAgICBqYWRlQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5zZW5kSmFkZUdpZnQocC5pZCk7XG4gICAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFNuYXBzaG90KCksIHRydWUpO1xuICAgICAgfSk7XG5cbiAgICAgIGJ0bldyYXAuYXBwZW5kQ2hpbGQobWFpemVCdG4pO1xuICAgICAgYnRuV3JhcC5hcHBlbmRDaGlsZChqYWRlQnRuKTtcbiAgICAgIHRoaXMucG9saXR5TGlzdC5hcHBlbmRDaGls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
