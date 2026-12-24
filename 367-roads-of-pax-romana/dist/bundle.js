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

  // ../tmp/pf-build-phaser-shim-TEUs8u/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-TEUs8u/phaser-global-shim.cjs"(exports, module) {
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
  var TRACKS = {
    bgm: "assets/audio/pax_romana_bgm.mp3",
    pave: "assets/audio/sfx_pave.wav",
    aqueduct: "assets/audio/sfx_aqueduct.wav",
    coin: "assets/audio/sfx_coin.wav",
    repair: "assets/audio/sfx_repair.wav",
    quake: "assets/audio/sfx_quake.wav",
    riot: "assets/audio/sfx_riot.wav",
    dispatch: "assets/audio/sfx_dispatch.wav",
    error: "assets/audio/sfx_error.wav",
    click: "assets/audio/sfx_click.wav",
    victory: "assets/audio/sfx_victory.wav"
  };
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.62,
        muteStorageKey: "pax_romana_muted",
        defaultSfxMinGapMs: 45
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        void this.audio.load(TRACKS).then(() => {
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
          }
        });
      } else if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
      }
    }
    playSfx(key, volume = 0.7) {
      if (!this.loaded) return;
      this.audio.playSfx(key, { volume, jitter: 0.06 });
    }
    toggleMute() {
      this.audio.unlock();
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/mapData.ts
  var GRID_COLS = 20;
  var GRID_ROWS = 12;
  var TILE_SIZE = 56;
  var WORLD_WIDTH = GRID_COLS * TILE_SIZE;
  var WORLD_HEIGHT = GRID_ROWS * TILE_SIZE;
  var BASE_ELEVATION = [
    [0, 0, 2, 3, 2, 0, 0, 2, 3, 4, 4, 3, 2, 3, 4, 3, 2, 3, 3, 2],
    [0, 1, 2, 4, 2, 1, 3, 4, 4, 3, 3, 2, 2, 3, 3, 2, 2, 3, 4, 3],
    [0, 1, 1, 2, 2, 2, 5, 4, 3, 2, 3, 2, 1, 2, 3, 2, 1, 2, 3, 2],
    [0, 0, 1, 1, 2, 3, 3, 3, 2, 2, 4, 3, 2, 2, 3, 2, 1, 2, 3, 2],
    [0, 0, 0, 1, 2, 2, 2, 2, 2, 2, 3, 2, 1, 2, 5, 3, 2, 3, 3, 2],
    [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 1, 1, 2, 3, 2, 2, 4, 3, 2],
    [0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 2, 1, 0, 1, 2, 2, 2, 3, 2, 2],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 2, 1, 1, 2, 2, 2],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 1, 2, 3, 2],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2, 2],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 2],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1]
  ];
  var INITIAL_CITIES = [
    { id: "londinium", name: "Londinium", province: "Britannia", col: 2, row: 2, isCapital: false },
    { id: "lugdunum", name: "Lugdunum", province: "Gallia", col: 5, row: 4, isCapital: false },
    { id: "roma", name: "Roma", province: "Italia", col: 9, row: 6, isCapital: true },
    { id: "athenae", name: "Athenae", province: "Achaea", col: 13, row: 7, isCapital: false },
    { id: "antiochia", name: "Antiochia", province: "Syria", col: 17, row: 9, isCapital: false }
  ];
  var INITIAL_SPRINGS = [
    { id: "spring_brit", name: "Pennine Spring", col: 3, row: 1 },
    { id: "spring_alps", name: "Alpine Spring", col: 6, row: 2 },
    { id: "spring_apennine", name: "Apennine Spring", col: 10, row: 3 },
    { id: "spring_olympus", name: "Olympus Spring", col: 14, row: 4 },
    { id: "spring_taurus", name: "Taurus Spring", col: 17, row: 5 }
  ];
  function createInitialGrid() {
    const tiles = [];
    for (let row = 0; row < GRID_ROWS; row++) {
      const rowArr = [];
      for (let col = 0; col < GRID_COLS; col++) {
        const elev = BASE_ELEVATION[row][col];
        rowArr.push({
          col,
          row,
          elevation: elev,
          isWater: elev === 0,
          hasRoad: false,
          roadDamaged: false,
          roadWear: 0,
          hasAqueduct: false,
          aqueductDamaged: false,
          aqueductFlowing: false,
          aqueductStalled: false,
          aqueductHead: 0,
          isArch: false,
          cityId: null,
          springId: null,
          quakeFlash: 0
        });
      }
      tiles.push(rowArr);
    }
    const cities = INITIAL_CITIES.map((c) => ({
      ...c,
      hasWater: false,
      roadConnectedToRome: c.isCapital,
      waterLevel: c.isCapital ? 92 : 66,
      grainLevel: c.isCapital ? 92 : 68,
      unrest: 0,
      rioting: false,
      tradeCooldown: c.isCapital ? 3 : 4 + c.col % 4
    }));
    for (const city of cities) {
      const t = tiles[city.row][city.col];
      t.cityId = city.id;
      t.hasRoad = true;
    }
    const springs = INITIAL_SPRINGS.map((s) => ({ ...s }));
    for (const spring of springs) {
      const t = tiles[spring.row][spring.col];
      t.springId = spring.id;
      t.hasAqueduct = true;
      t.aqueductFlowing = true;
      t.aqueductHead = t.elevation;
    }
    const starterAqueduct = [
      { col: 10, row: 4 },
      { col: 10, row: 5 },
      { col: 9, row: 5 }
    ];
    for (const p of starterAqueduct) {
      tiles[p.row][p.col].hasAqueduct = true;
    }
    const starterRoad = [
      { col: 8, row: 6 },
      { col: 8, row: 5 },
      { col: 7, row: 5 },
      { col: 6, row: 5 },
      { col: 6, row: 4 }
    ];
    for (const p of starterRoad) {
      tiles[p.row][p.col].hasRoad = true;
    }
    return { tiles, cities, springs };
  }
  function isInBounds(col, row) {
    return col >= 0 && col < GRID_COLS && row >= 0 && row < GRID_ROWS;
  }
  function getNeighbors(col, row) {
    const dirs = [
      { col: col + 1, row },
      { col: col - 1, row },
      { col, row: row + 1 },
      { col, row: row - 1 }
    ];
    return dirs.filter((d) => isInBounds(d.col, d.row));
  }
  function findPath(tiles, start, goal, preferPaved) {
    const key = (c, r) => r * GRID_COLS + c;
    const open = [
      { col: start.col, row: start.row, f: 0, g: 0 }
    ];
    const cameFrom = /* @__PURE__ */ new Map();
    const gScore = /* @__PURE__ */ new Map();
    gScore.set(key(start.col, start.row), 0);
    while (open.length > 0) {
      let bestIdx = 0;
      for (let i = 1; i < open.length; i++) {
        if (open[i].f < open[bestIdx].f) bestIdx = i;
      }
      const current = open.splice(bestIdx, 1)[0];
      if (current.col === goal.col && current.row === goal.row) {
        const path = [];
        let cur = { col: current.col, row: current.row };
        while (cur) {
          path.push(cur);
          cur = cameFrom.get(key(cur.col, cur.row));
        }
        path.reverse();
        return path;
      }
      for (const nb of getNeighbors(current.col, current.row)) {
        const tile = tiles[nb.row][nb.col];
        if (tile.isWater && !tile.hasRoad) continue;
        let stepCost = 5.5;
        if (tile.hasRoad) {
          if (tile.roadDamaged) {
            stepCost = preferPaved ? 4.2 : 3;
          } else {
            stepCost = 1;
          }
        } else {
          stepCost += tile.elevation * 0.5;
        }
        const curKey = key(current.col, current.row);
        const nbKey = key(nb.col, nb.row);
        const tentativeG = (gScore.get(curKey) ?? Infinity) + stepCost;
        if (tentativeG < (gScore.get(nbKey) ?? Infinity)) {
          cameFrom.set(nbKey, { col: current.col, row: current.row });
          gScore.set(nbKey, tentativeG);
          const h = Math.abs(nb.col - goal.col) + Math.abs(nb.row - goal.row);
          open.push({ col: nb.col, row: nb.row, g: tentativeG, f: tentativeG + h });
        }
      }
    }
    return null;
  }
  function isPavedConnected(tiles, start, goal) {
    const visited = /* @__PURE__ */ new Set();
    const queue = [start];
    visited.add(start.row * GRID_COLS + start.col);
    while (queue.length > 0) {
      const cur = queue.shift();
      if (cur.col === goal.col && cur.row === goal.row) return true;
      for (const nb of getNeighbors(cur.col, cur.row)) {
        const id = nb.row * GRID_COLS + nb.col;
        if (visited.has(id)) continue;
        const t = tiles[nb.row][nb.col];
        if (t.hasRoad && !t.roadDamaged) {
          visited.add(id);
          queue.push(nb);
        }
      }
    }
    return false;
  }

  // src/scenes/GameScene.ts
  var ELEVATION_COLORS = {
    1: 15192740,
    // Sunlit coastal plain (warm ochre-parchment)
    2: 14009484,
    // Rolling Mediterranean olive hills
    3: 12953717,
    // Sun-baked highland plateau
    4: 11703916,
    // Travertine foothills
    5: 13221545
    // Pale alpine limestone ridge
  };
  var ELEVATION_SHADOWS = {
    1: 13875846,
    2: 12429681,
    3: 11111515,
    4: 9796178,
    5: 11116169
  };
  var GameScene = class extends import_phaser.default.Scene {
    sim;
    onStateChanged;
    seaTile;
    terrainGfx;
    infraGfx;
    dynamicGfx;
    hoverGfx;
    citySprites = /* @__PURE__ */ new Map();
    cityLabels = /* @__PURE__ */ new Map();
    springSprites = /* @__PURE__ */ new Map();
    elevLabels = [];
    provinceLabels = [];
    cartSprites = /* @__PURE__ */ new Map();
    guardSprites = /* @__PURE__ */ new Map();
    noticeTexts = /* @__PURE__ */ new Map();
    hoverTile = null;
    isDragging = false;
    lastDragKey = "";
    animTime = 0;
    unsubSim;
    constructor() {
      super("GameScene");
    }
    init(data) {
      this.sim = data.sim;
      this.onStateChanged = data.onStateChanged;
      this.hoverTile = null;
      this.isDragging = false;
      this.lastDragKey = "";
    }
    preload() {
      if (!this.textures.exists("sea_bg")) {
        this.load.image("sea_bg", "assets/backgrounds/mediterranean_sea.png");
      }
      if (!this.textures.exists("city_rome")) {
        this.load.image("city_rome", "assets/sprites/city_rome.png");
      }
      if (!this.textures.exists("city_province")) {
        this.load.image("city_province", "assets/sprites/city_province.png");
      }
      if (!this.textures.exists("water_spring")) {
        this.load.image("water_spring", "assets/sprites/water_spring.png");
      }
      if (!this.textures.exists("cart_trade")) {
        this.load.image("cart_trade", "assets/sprites/cart_trade.png");
      }
      if (!this.textures.exists("guard_unit")) {
        this.load.image("guard_unit", "assets/sprites/guard_unit.png");
      }
    }
    create() {
      this.citySprites.clear();
      this.cityLabels.clear();
      this.springSprites.clear();
      this.cartSprites.clear();
      this.guardSprites.clear();
      this.noticeTexts.clear();
      this.elevLabels = [];
      this.provinceLabels = [];
      this.seaTile = this.add.tileSprite(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH + 1600, WORLD_HEIGHT + 1200, "sea_bg").setTileScale(0.32, 0.32).setTint(14152183).setDepth(0);
      this.terrainGfx = this.add.graphics().setDepth(2);
      this.infraGfx = this.add.graphics().setDepth(5);
      this.dynamicGfx = this.add.graphics().setDepth(9);
      this.hoverGfx = this.add.graphics().setDepth(18);
      for (let r = 0; r < GRID_ROWS; r++) {
        const rowLabels = [];
        for (let c = 0; c < GRID_COLS; c++) {
          const lbl = this.add.text(c * TILE_SIZE + 5, r * TILE_SIZE + 3, "", {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "12px",
            fontStyle: "bold",
            color: "#4a3520",
            stroke: "#f8eed6",
            strokeThickness: 3
          }).setDepth(12).setVisible(false);
          rowLabels.push(lbl);
        }
        this.elevLabels.push(rowLabels);
      }
      const regions = [
        { text: "BRITANNIA", x: 2.5 * TILE_SIZE, y: 0.55 * TILE_SIZE },
        { text: "GALLIA", x: 5.5 * TILE_SIZE, y: 2.9 * TILE_SIZE },
        { text: "ITALIA", x: 9.5 * TILE_SIZE, y: 4.9 * TILE_SIZE },
        { text: "ACHAEA", x: 13.5 * TILE_SIZE, y: 6.1 * TILE_SIZE },
        { text: "SYRIA", x: 17.5 * TILE_SIZE, y: 7.9 * TILE_SIZE },
        { text: "MARE NOSTRUM", x: 6.2 * TILE_SIZE, y: 9.2 * TILE_SIZE }
      ];
      for (const reg of regions) {
        const isSea = reg.text === "MARE NOSTRUM";
        const t = this.add.text(reg.x, reg.y, reg.text, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: isSea ? "18px" : "12px",
          fontStyle: "bold",
          color: isSea ? "rgba(246, 238, 220, 0.52)" : "rgba(72, 48, 26, 0.42)",
          letterSpacing: 3
        }).setOrigin(0.5).setDepth(4);
        this.provinceLabels.push(t);
      }
      for (const spring of this.sim.springs) {
        const cx = (spring.col + 0.5) * TILE_SIZE;
        const cy = (spring.row + 0.5) * TILE_SIZE;
        const img = this.add.image(cx, cy, "water_spring").setDisplaySize(TILE_SIZE * 0.96, TILE_SIZE * 0.96).setDepth(8);
        this.springSprites.set(spring.id, img);
      }
      for (const city of this.sim.cities) {
        const cx = (city.col + 0.5) * TILE_SIZE;
        const cy = (city.row + 0.5) * TILE_SIZE;
        const key = city.isCapital ? "city_rome" : "city_province";
        const size = city.isCapital ? TILE_SIZE * 1.28 : TILE_SIZE * 1.06;
        const img = this.add.image(cx, cy, key).setDisplaySize(size, size).setDepth(11);
        this.citySprites.set(city.id, img);
        const label = this.add.text(cx, cy + size * 0.52, city.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: city.isCapital ? "15px" : "13px",
          fontStyle: "bold",
          color: "#fff8ea",
          backgroundColor: "rgba(54, 34, 20, 0.82)",
          padding: { left: 5, right: 5, top: 1, bottom: 1 }
        }).setOrigin(0.5, 0).setDepth(16);
        this.cityLabels.set(city.id, label);
      }
      this.fitCamera();
      this.scale.on("resize", this.fitCamera, this);
      this.input.on("pointerdown", (pointer) => {
        if (this.sim.screen !== "playing" || this.sim.paused) return;
        const cell = this.pointerToGrid(pointer);
        this.isDragging = true;
        this.lastDragKey = "";
        if (cell) {
          this.hoverTile = cell;
          this.applyAtCell(cell.col, cell.row);
        }
      });
      this.input.on("pointermove", (pointer) => {
        const cell = this.pointerToGrid(pointer);
        this.hoverTile = cell;
        if (this.isDragging && cell && this.sim.screen === "playing" && !this.sim.paused) {
          if (this.sim.selectedTool === "road" || this.sim.selectedTool === "aqueduct" || this.sim.selectedTool === "repair") {
            this.applyAtCell(cell.col, cell.row);
          }
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
        this.lastDragKey = "";
      });
      this.unsubSim = this.sim.onEvent((ev) => {
        if (ev.type === "quake") {
          this.cameras.main.shake(480, 0.011);
        }
      });
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.fitCamera, this);
        this.unsubSim?.();
      });
      this.redrawStaticTerrain();
      this.redrawInfrastructure();
    }
    applyAtCell(col, row) {
      const key = `${col},${row}`;
      if (key === this.lastDragKey) return;
      this.lastDragKey = key;
      if (this.sim.applyToolAt(col, row)) {
        this.redrawStaticTerrain();
        this.redrawInfrastructure();
        this.onStateChanged?.();
      }
    }
    pointerToGrid(pointer) {
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const col = Math.floor(worldPt.x / TILE_SIZE);
      const row = Math.floor(worldPt.y / TILE_SIZE);
      if (!isInBounds(col, row)) return null;
      return { col, row };
    }
    fitCamera() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const topSafe = vh < 500 ? 54 : 74;
      const bottomSafe = vh < 500 ? 78 : 104;
      const availW = Math.max(240, vw - 24);
      const availH = Math.max(160, vh - topSafe - bottomSafe);
      const zoom = Math.min(availW / WORLD_WIDTH, availH / WORLD_HEIGHT);
      cam.setZoom(Math.max(0.32, Math.min(1.45, zoom)));
      const verticalOffsetWorld = (bottomSafe - topSafe) * 0.5 / cam.zoom;
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 + verticalOffsetWorld);
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.animTime += dt;
      this.seaTile.tilePositionX += dt * 7;
      this.seaTile.tilePositionY += dt * 3;
      this.sim.step(dt);
      this.redrawStaticTerrain();
      this.redrawInfrastructure();
      this.redrawDynamicOverlays();
      this.syncEntities();
      this.redrawHoverCursor();
      this.onStateChanged?.();
    }
    redrawStaticTerrain() {
      const g = this.terrainGfx;
      g.clear();
      const showNums = this.sim.showContours || this.sim.selectedTool === "aqueduct";
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.sim.tiles[r][c];
          const x = c * TILE_SIZE;
          const y = r * TILE_SIZE;
          if (t.isWater) {
            const touchesLand = r > 0 && !this.sim.tiles[r - 1][c].isWater || r < GRID_ROWS - 1 && !this.sim.tiles[r + 1][c].isWater || c > 0 && !this.sim.tiles[r][c - 1].isWater || c < GRID_COLS - 1 && !this.sim.tiles[r][c + 1].isWater;
            if (touchesLand) {
              g.fillStyle(7653076, 0.28);
              g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
            }
            this.elevLabels[r][c].setVisible(false);
            continue;
          }
          const fill = ELEVATION_COLORS[t.elevation] ?? 15192740;
          g.fillStyle(fill, 1);
          g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
          const shade = ELEVATION_SHADOWS[t.elevation] ?? 13875846;
          g.fillStyle(shade, 0.45);
          g.fillRect(x, y + TILE_SIZE - 5, TILE_SIZE, 5);
          g.lineStyle(1, 8151358, showNums ? 0.24 : 0.11);
          g.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
          this.drawContourEdge(g, t, x, y);
          if (t.quakeFlash > 0) {
            g.fillStyle(15087942, Math.min(0.45, t.quakeFlash * 0.3));
            g.fillRect(x, y, TILE_SIZE, TILE_SIZE);
          }
          const lbl = this.elevLabels[r][c];
          if (showNums && !t.cityId && !t.springId) {
            lbl.setText(`${t.elevation}`);
            lbl.setVisible(true);
          } else {
            lbl.setVisible(false);
          }
        }
      }
    }
    drawContourEdge(g, t, x, y) {
      const { col: c, row: r, elevation: e } = t;
      const checks = [
        { nc: c, nr: r - 1, x1: x, y1: y, x2: x + TILE_SIZE, y2: y },
        { nc: c, nr: r + 1, x1: x, y1: y + TILE_SIZE, x2: x + TILE_SIZE, y2: y + TILE_SIZE },
        { nc: c - 1, nr: r, x1: x, y1: y, x2: x, y2: y + TILE_SIZE },
        { nc: c + 1, nr: r, x1: x + TILE_SIZE, y1: y, x2: x + TILE_SIZE, y2: y + TILE_SIZE }
      ];
      for (const ch of checks) {
        const nb = isInBounds(ch.nc, ch.nr) ? this.sim.tiles[ch.nr][ch.nc] : null;
        if (!nb || nb.isWater) {
          g.lineStyle(3, 16049342, 0.9);
          g.lineBetween(ch.x1, ch.y1, ch.x2, ch.y2);
          g.lineStyle(1.5, 6046761, 0.75);
          g.lineBetween(ch.x1, ch.y1, ch.x2, ch.y2);
        } else if (nb.elevation < e) {
          g.lineStyle(2, 7294506, 0.55);
          g.lineBetween(ch.x1, ch.y1, ch.x2, ch.y2);
        }
      }
    }
    redrawInfrastructure() {
      const g = this.infraGfx;
      g.clear();
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.sim.tiles[r][c];
          if (!t.hasRoad) continue;
          const cx = (c + 0.5) * TILE_SIZE;
          const cy = (r + 0.5) * TILE_SIZE;
          const half = TILE_SIZE / 2;
          const nUp = r > 0 && this.sim.tiles[r - 1][c].hasRoad;
          const nDown = r < GRID_ROWS - 1 && this.sim.tiles[r + 1][c].hasRoad;
          const nLeft = c > 0 && this.sim.tiles[r][c - 1].hasRoad;
          const nRight = c < GRID_COLS - 1 && this.sim.tiles[r][c + 1].hasRoad;
          const kerbColor = t.roadDamaged ? 7023906 : 7100743;
          const stoneColor = t.roadDamaged ? 10716529 : 14208440;
          const drawSeg = (x2, y2) => {
            g.lineStyle(16, kerbColor, 1);
            g.lineBetween(cx, cy, x2, y2);
            g.lineStyle(11, stoneColor, 1);
            g.lineBetween(cx, cy, x2, y2);
          };
          if (nUp) drawSeg(cx, cy - half);
          if (nDown) drawSeg(cx, cy + half);
          if (nLeft) drawSeg(cx - half, cy);
          if (nRight) drawSeg(cx + half, cy);
          g.fillStyle(kerbColor, 1);
          g.fillCircle(cx, cy, 8);
          g.fillStyle(stoneColor, 1);
          g.fillCircle(cx, cy, 5.5);
          if (!t.cityId && !t.roadDamaged && (c + r) % 3 === 0) {
            g.fillStyle(4863784, 0.35);
            g.fillCircle(cx + 12, cy + 12, 4.5);
            g.fillStyle(16248800, 1);
            g.lineStyle(1.2, 8150331, 1);
            g.fillCircle(cx + 11, cy + 11, 3.8);
            g.strokeCircle(cx + 11, cy + 11, 3.8);
          }
          if (t.roadDamaged) {
            g.lineStyle(2.2, 3872016, 0.95);
            g.lineBetween(cx - 7, cy - 5, cx + 1, cy + 1);
            g.lineBetween(cx + 1, cy + 1, cx + 8, cy - 4);
            g.lineBetween(cx + 1, cy + 1, cx - 3, cy + 8);
          }
        }
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.sim.tiles[r][c];
          if (!t.hasAqueduct || t.springId) continue;
          const cx = (c + 0.5) * TILE_SIZE;
          const cy = (r + 0.5) * TILE_SIZE;
          const half = TILE_SIZE / 2;
          const nUp = r > 0 && this.sim.tiles[r - 1][c].hasAqueduct;
          const nDown = r < GRID_ROWS - 1 && this.sim.tiles[r + 1][c].hasAqueduct;
          const nLeft = c > 0 && this.sim.tiles[r][c - 1].hasAqueduct;
          const nRight = c < GRID_COLS - 1 && this.sim.tiles[r][c + 1].hasAqueduct;
          if (t.isArch) {
            g.fillStyle(2956818, 0.25);
            g.fillRoundedRect(cx - 12, cy - 6, 26, 22, 6);
          }
          const masonryBorder = t.aqueductDamaged ? 8202530 : t.aqueductStalled ? 12081948 : 8086860;
          const masonryTop = t.aqueductDamaged ? 12622728 : 16051160;
          const channelColor = t.aqueductFlowing ? 3123404 : t.aqueductStalled ? 14254635 : 10720642;
          const drawAqSeg = (x2, y2) => {
            g.lineStyle(14, masonryBorder, 1);
            g.lineBetween(cx, cy, x2, y2);
            g.lineStyle(10, masonryTop, 1);
            g.lineBetween(cx, cy, x2, y2);
            g.lineStyle(5, channelColor, 1);
            g.lineBetween(cx, cy, x2, y2);
          };
          if (nUp) drawAqSeg(cx, cy - half);
          if (nDown) drawAqSeg(cx, cy + half);
          if (nLeft) drawAqSeg(cx - half, cy);
          if (nRight) drawAqSeg(cx + half, cy);
          g.fillStyle(masonryBorder, 1);
          g.fillCircle(cx, cy, t.isArch ? 8.5 : 7);
          g.fillStyle(masonryTop, 1);
          g.fillCircle(cx, cy, t.isArch ? 6 : 5);
          g.fillStyle(channelColor, 1);
          g.fillCircle(cx, cy, 3);
          if (t.aqueductFlowing && !t.aqueductDamaged) {
            const pulse = 0.45 + 0.55 * Math.sin(this.animTime * 5.2 - (c + r) * 0.9);
            g.fillStyle(12317183, pulse * 0.85);
            g.fillCircle(cx, cy, 2.6);
          }
          if (t.aqueductDamaged) {
            g.lineStyle(2.5, 11741224, 1);
            g.lineBetween(cx - 8, cy - 8, cx + 8, cy + 8);
            g.lineBetween(cx + 8, cy - 8, cx - 8, cy + 8);
          }
          if (t.aqueductStalled && !t.aqueductDamaged) {
            const blink = 0.55 + 0.45 * Math.sin(this.animTime * 6.5);
            g.fillStyle(15228164, blink);
            g.fillTriangle(cx, cy - 13, cx - 8, cy - 2, cx + 8, cy - 2);
          }
        }
      }
    }
    redrawDynamicOverlays() {
      const g = this.dynamicGfx;
      g.clear();
      for (const city of this.sim.cities) {
        this.drawCityGauges(g, city);
      }
    }
    drawCityGauges(g, city) {
      const cx = (city.col + 0.5) * TILE_SIZE;
      const cy = (city.row + 0.5) * TILE_SIZE;
      const barW = 42;
      const bx = cx - barW / 2;
      const by = cy - TILE_SIZE * 0.64;
      g.fillStyle(2628370, 0.84);
      g.fillRoundedRect(bx - 3, by - 3, barW + 6, city.unrest > 8 ? 17 : 12, 3);
      g.fillStyle(2046797, 1);
      g.fillRect(bx, by, barW, 4);
      g.fillStyle(city.hasWater ? 3718648 : 8246268, 1);
      g.fillRect(bx, by, barW * city.waterLevel / 100, 4);
      g.fillStyle(4864024, 1);
      g.fillRect(bx, by + 5, barW, 4);
      g.fillStyle(city.grainLevel < 26 ? 16347926 : 16436245, 1);
      g.fillRect(bx, by + 5, barW * city.grainLevel / 100, 4);
      if (city.unrest > 8) {
        g.fillStyle(4526610, 1);
        g.fillRect(bx, by + 10, barW, 4);
        g.fillStyle(15680580, 1);
        g.fillRect(bx, by + 10, barW * city.unrest / 100, 4);
      }
      if (city.rioting) {
        const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 8);
        g.lineStyle(3.5, 15672124, 0.55 + pulse * 0.45);
        g.strokeCircle(cx, cy, TILE_SIZE * (0.58 + pulse * 0.08));
      } else if (city.hasWater && city.roadConnectedToRome) {
        g.lineStyle(2, 15382605, 0.65);
        g.strokeCircle(cx, cy, TILE_SIZE * 0.57);
      }
    }
    syncEntities() {
      const activeCartIds = /* @__PURE__ */ new Set();
      for (const cart of this.sim.carts) {
        activeCartIds.add(cart.id);
        let sprite = this.cartSprites.get(cart.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "cart_trade").setDisplaySize(34, 24).setDepth(13);
          if (cart.kind === "grain") {
            sprite.setTint(16771481);
          }
          this.cartSprites.set(cart.id, sprite);
        }
        sprite.setPosition((cart.x + 0.5) * TILE_SIZE, (cart.y + 0.5) * TILE_SIZE);
        sprite.setRotation(cart.angle);
      }
      for (const [id, sprite] of this.cartSprites.entries()) {
        if (!activeCartIds.has(id)) {
          sprite.destroy();
          this.cartSprites.delete(id);
        }
      }
      const activeGuardIds = /* @__PURE__ */ new Set();
      for (const guard of this.sim.guards) {
        activeGuardIds.add(guard.id);
        let sprite = this.guardSprites.get(guard.id);
        if (!sprite) {
          sprite = this.add.image(0, 0, "guard_unit").setDisplaySize(30, 30).setDepth(14);
          this.guardSprites.set(guard.id, sprite);
        }
        sprite.setPosition((guard.x + 0.5) * TILE_SIZE, (guard.y + 0.5) * TILE_SIZE);
        sprite.setRotation(guard.angle);
      }
      for (const [id, sprite] of this.guardSprites.entries()) {
        if (!activeGuardIds.has(id)) {
          sprite.destroy();
          this.guardSprites.delete(id);
        }
      }
      const activeNoticeIds = /* @__PURE__ */ new Set();
      for (const n of this.sim.notices) {
        activeNoticeIds.add(n.id);
        let txt = this.noticeTexts.get(n.id);
        if (!txt) {
          txt = this.add.text((n.col + 0.5) * TILE_SIZE, (n.row + 0.25) * TILE_SIZE, n.text, {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "14px",
            fontStyle: "bold",
            color: n.color,
            stroke: "#24160c",
            strokeThickness: 4
          }).setOrigin(0.5).setDepth(20);
          this.noticeTexts.set(n.id, txt);
        }
        const progress = n.age / n.duration;
        txt.setY((n.row + 0.25) * TILE_SIZE - progress * 26);
        txt.setAlpha(Math.max(0, 1 - progress * progress));
      }
      for (const [id, txt] of this.noticeTexts.entries()) {
        if (!activeNoticeIds.has(id)) {
          txt.destroy();
          this.noticeTexts.delete(id);
        }
      }
    }
    redrawHoverCursor() {
      const g = this.hoverGfx;
      g.clear();
      if (!this.hoverTile || this.sim.screen !== "playing" || this.sim.paused) return;
      const { col, row } = this.hoverTile;
      const x = col * TILE_SIZE;
      const y = row * TILE_SIZE;
      const toolColor = {
        road: 16049342,
        aqueduct: 3718648,
        repair: 8843180,
        grain: 16436245,
        guards: 16281969
      };
      g.lineStyle(3, toolColor[this.sim.selectedTool] ?? 16777215, 0.95);
      g.strokeRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);
    }
  };

  // src/simulation.ts
  var TOOL_COSTS = {
    road: 12,
    aqueduct: 18,
    repair: 10,
    grain: 30,
    guards: 35
  };
  var EmpireSimulation = class {
    tiles = [];
    cities = [];
    springs = [];
    carts = [];
    guards = [];
    notices = [];
    screen = "title";
    paused = false;
    victory = false;
    denarii = 220;
    prosperity = 0;
    // 0..100 (target 100 = Pax Romana!)
    stability = 100;
    // 0..100 (0 = empire collapse)
    elapsedSeconds = 0;
    selectedTool = "road";
    showContours = false;
    totalDenariiEarned = 0;
    totalBuilt = 0;
    riotsCalmed = 0;
    nextEntityId = 1;
    quakeTimer = 36;
    quakeWarned = false;
    passiveTaxTimer = 0;
    listeners = [];
    constructor() {
      this.reset("title");
    }
    onEvent(cb) {
      this.listeners.push(cb);
      return () => {
        this.listeners = this.listeners.filter((fn) => fn !== cb);
      };
    }
    emit(ev) {
      for (const cb of this.listeners) cb(ev);
    }
    reset(screen = "playing") {
      const init = createInitialGrid();
      this.tiles = init.tiles;
      this.cities = init.cities;
      this.springs = init.springs;
      this.carts = [];
      this.guards = [];
      this.notices = [];
      this.screen = screen;
      this.paused = false;
      this.victory = false;
      this.denarii = 220;
      this.prosperity = 0;
      this.stability = 100;
      this.elapsedSeconds = 0;
      this.selectedTool = "road";
      this.showContours = false;
      this.totalDenariiEarned = 0;
      this.totalBuilt = 0;
      this.riotsCalmed = 0;
      this.quakeTimer = 36;
      this.quakeWarned = false;
      this.passiveTaxTimer = 0;
      this.recomputeNetworks();
      this.spawnTradeCart("lugdunum", "roma");
      this.spawnTradeCart("roma", "athenae");
    }
    startGame() {
      if (this.screen === "title") {
        this.screen = "playing";
        this.paused = false;
      } else if (this.screen === "gameover") {
        this.reset("playing");
      }
    }
    selectTool(tool) {
      this.selectedTool = tool;
      this.emit({ type: "pave", message: void 0 });
    }
    toggleContours() {
      this.showContours = !this.showContours;
      return this.showContours;
    }
    getCityById(id) {
      return this.cities.find((c) => c.id === id);
    }
    getCapital() {
      return this.cities.find((c) => c.isCapital) ?? this.cities[0];
    }
    addNotice(col, row, text, color = "#fff5d6") {
      this.notices.push({
        id: this.nextEntityId++,
        col,
        row,
        text,
        color,
        age: 0,
        duration: 1.8
      });
    }
    // Recomputes aqueduct gravity-fed water flow, valley arches, stalled uphill segments, and road links to Roma
    recomputeNetworks() {
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          const t = this.tiles[r][c];
          t.aqueductFlowing = false;
          t.aqueductStalled = false;
          t.aqueductHead = 0;
          t.isArch = false;
        }
      }
      const queue = [];
      for (const s of this.springs) {
        const st = this.tiles[s.row][s.col];
        st.hasAqueduct = true;
        st.aqueductDamaged = false;
        st.aqueductFlowing = true;
        st.aqueductHead = st.elevation;
        queue.push({ col: s.col, row: s.row, head: st.elevation });
      }
      while (queue.length > 0) {
        let bestIdx = 0;
        for (let i = 1; i < queue.length; i++) {
          if (queue[i].head > queue[bestIdx].head) bestIdx = i;
        }
        const cur = queue.splice(bestIdx, 1)[0];
        const curTile = this.tiles[cur.row][cur.col];
        if (cur.head < curTile.aqueductHead) continue;
        for (const nb of getNeighbors(cur.col, cur.row)) {
          const nt = this.tiles[nb.row][nb.col];
          if (!nt.hasAqueduct || nt.aqueductDamaged) continue;
          if (nt.elevation > cur.head + 0.01) {
            if (!nt.aqueductFlowing) {
              nt.aqueductStalled = true;
            }
            continue;
          }
          const nextHead = Math.max(nt.elevation, cur.head - 0.12);
          if (nextHead > nt.aqueductHead + 1e-3) {
            nt.aqueductFlowing = true;
            nt.aqueductStalled = false;
            nt.aqueductHead = nextHead;
            nt.isArch = nt.elevation < nextHead - 0.35;
            queue.push({ col: nb.col, row: nb.row, head: nextHead });
          }
        }
      }
      const rome = this.getCapital();
      for (const city of this.cities) {
        let watered = false;
        const centerTile = this.tiles[city.row][city.col];
        if (centerTile.aqueductFlowing) watered = true;
        for (const nb of getNeighbors(city.col, city.row)) {
          const nt = this.tiles[nb.row][nb.col];
          if (nt.hasAqueduct && nt.aqueductFlowing && !nt.aqueductDamaged) {
            if (nt.aqueductHead + 0.01 >= centerTile.elevation) {
              watered = true;
              break;
            }
          }
        }
        city.hasWater = watered;
        city.roadConnectedToRome = city.isCapital ? true : isPavedConnected(this.tiles, { col: city.col, row: city.row }, { col: rome.col, row: rome.row });
      }
    }
    applyToolAt(col, row) {
      if (this.screen !== "playing" || this.paused) return false;
      if (!isInBounds(col, row)) return false;
      const tile = this.tiles[row][col];
      const cost = TOOL_COSTS[this.selectedTool];
      if (this.selectedTool === "road") {
        if (tile.cityId || tile.springId) return false;
        if (tile.hasRoad && !tile.roadDamaged) return false;
        if (tile.hasRoad && tile.roadDamaged) {
          if (this.denarii < TOOL_COSTS.repair) {
            this.addNotice(col, row, "Need 10 Denarii", "#ffb4a2");
            this.emit({ type: "error" });
            return false;
          }
          this.denarii -= TOOL_COSTS.repair;
          tile.roadDamaged = false;
          tile.roadWear = 0;
          this.recomputeNetworks();
          this.addNotice(col, row, "Road Repaired", "#d8f3dc");
          this.emit({ type: "repair", col, row });
          return true;
        }
        if (tile.isWater) {
          const touchesLand = getNeighbors(col, row).some((n) => !this.tiles[n.row][n.col].isWater);
          if (!touchesLand) {
            this.addNotice(col, row, "Deep Sea", "#ffd6a5");
            this.emit({ type: "error" });
            return false;
          }
        }
        if (this.denarii < cost) {
          this.addNotice(col, row, `Need ${cost} Denarii`, "#ffb4a2");
          this.emit({ type: "error" });
          return false;
        }
        this.denarii -= cost;
        tile.hasRoad = true;
        tile.roadDamaged = false;
        tile.roadWear = 0;
        this.totalBuilt += 1;
        this.recomputeNetworks();
        this.addNotice(col, row, `-${cost}d`, "#f5deb3");
        this.emit({ type: "pave", col, row });
        return true;
      }
      if (this.selectedTool === "aqueduct") {
        if (tile.cityId || tile.springId) return false;
        if (tile.isWater) {
          this.addNotice(col, row, "Cannot span deep sea", "#ffd6a5");
          this.emit({ type: "error" });
          return false;
        }
        if (tile.hasAqueduct && !tile.aqueductDamaged) return false;
        if (tile.hasAqueduct && tile.aqueductDamaged) {
          if (this.denarii < TOOL_COSTS.repair) {
            this.addNotice(col, row, "Need 10 Denarii", "#ffb4a2");
            this.emit({ type: "error" });
            return false;
          }
          this.denarii -= TOOL_COSTS.repair;
          tile.aqueductDamaged = false;
          this.recomputeNetworks();
          this.addNotice(col, row, "Arch Repaired", "#bde0fe");
          this.emit({ type: "repair", col, row });
          return true;
        }
        if (this.denarii < cost) {
          this.addNotice(col, row, `Need ${cost} Denarii`, "#ffb4a2");
          this.emit({ type: "error" });
          return false;
        }
        this.denarii -= cost;
        tile.hasAqueduct = true;
        tile.aqueductDamaged = false;
        this.totalBuilt += 1;
        this.recomputeNetworks();
        if (tile.aqueductStalled) {
          this.addNotice(col, row, "Uphill! Flow Stalled", "#ff9f1c");
          this.emit({
            type: "stalled",
            col,
            row,
            message: "Aqueduct stalled! Water flows downhill from mountain springs (elev 4\u20135) or across lower valleys."
          });
        } else {
          this.addNotice(col, row, tile.isArch ? "Stone Arch!" : `-${cost}d`, "#a8dadc");
          this.emit({ type: "aqueduct", col, row });
        }
        return true;
      }
      if (this.selectedTool === "repair") {
        if (!tile.roadDamaged && !tile.aqueductDamaged) return false;
        if (this.denarii < cost) {
          this.addNotice(col, row, `Need ${cost} Denarii`, "#ffb4a2");
          this.emit({ type: "error" });
          return false;
        }
        this.denarii -= cost;
        tile.roadDamaged = false;
        tile.roadWear = 0;
        tile.aqueductDamaged = false;
        this.recomputeNetworks();
        this.addNotice(col, row, "Repaired!", "#d8f3dc");
        this.emit({ type: "repair", col, row });
        return true;
      }
      if (this.selectedTool === "grain") {
        const targetCity = this.findNearestCityToTile(col, row, 1);
        if (!targetCity) {
          this.addNotice(col, row, "Click a city for Grain", "#ffe5b4");
          this.emit({ type: "error" });
          return false;
        }
        if (this.denarii < cost) {
          this.addNotice(col, row, `Need ${cost} Denarii`, "#ffb4a2");
          this.emit({ type: "error" });
          return false;
        }
        const source = this.findDispatchOrigin(targetCity.id);
        const path = findPath(this.tiles, { col: source.col, row: source.row }, { col: targetCity.col, row: targetCity.row }, true);
        if (!path || path.length < 2) {
          this.denarii -= cost;
          targetCity.grainLevel = Math.min(100, targetCity.grainLevel + 65);
          targetCity.unrest = Math.max(0, targetCity.unrest - 25);
          this.addNotice(targetCity.col, targetCity.row, "+Grain Delivered!", "#ffe066");
          this.emit({ type: "dispatch", message: `Emergency grain distributed in ${targetCity.name}!` });
          return true;
        }
        this.denarii -= cost;
        this.carts.push({
          id: this.nextEntityId++,
          kind: "grain",
          fromCityId: source.id,
          toCityId: targetCity.id,
          path,
          pathIndex: 0,
          progress: 0,
          x: source.col,
          y: source.row,
          angle: 0,
          pavedSteps: 0,
          totalSteps: path.length - 1,
          halted: false
        });
        this.addNotice(targetCity.col, targetCity.row, "Grain Cart Rushed!", "#ffe066");
        this.emit({ type: "dispatch", message: `Emergency grain cart dispatched from ${source.name} to ${targetCity.name}!` });
        return true;
      }
      if (this.selectedTool === "guards") {
        const targetCity = this.findNearestCityToTile(col, row, 1);
        if (!targetCity) {
          this.addNotice(col, row, "Click a city for Guards", "#ffe5b4");
          this.emit({ type: "error" });
          return false;
        }
        if (this.denarii < cost) {
          this.addNotice(col, row, `Need ${cost} Denarii`, "#ffb4a2");
          this.emit({ type: "error" });
          return false;
        }
        const source = this.findDispatchOrigin(targetCity.id);
        const path = findPath(this.tiles, { col: source.col, row: source.row }, { col: targetCity.col, row: targetCity.row }, true);
        this.denarii -= cost;
        if (!path || path.length < 2) {
          this.calmCity(targetCity);
          return true;
        }
        this.guards.push({
          id: this.nextEntityId++,
          targetCityId: targetCity.id,
          path,
          pathIndex: 0,
          progress: 0,
          x: source.col,
          y: source.row,
          angle: 0
        });
        this.addNotice(targetCity.col, targetCity.row, "Auxiliaries Marching!", "#ffccd5");
        this.emit({ type: "dispatch", message: `Auxiliary cohort dispatched to restore order in ${targetCity.name}!` });
        return true;
      }
      return false;
    }
    findNearestCityToTile(col, row, maxDist) {
      let best = null;
      let bestD = Infinity;
      for (const c of this.cities) {
        const d = Math.abs(c.col - col) + Math.abs(c.row - row);
        if (d <= maxDist && d < bestD) {
          best = c;
          bestD = d;
        }
      }
      return best;
    }
    findDispatchOrigin(excludeCityId) {
      const rome = this.getCapital();
      if (rome.id !== excludeCityId && !rome.rioting) return rome;
      const calm = this.cities.find((c) => c.id !== excludeCityId && !c.rioting);
      return calm ?? rome;
    }
    calmCity(city) {
      const wasRioting = city.rioting;
      city.rioting = false;
      city.unrest = Math.max(0, city.unrest - 70);
      if (wasRioting) {
        this.riotsCalmed += 1;
        this.stability = Math.min(100, this.stability + 4);
      }
      this.addNotice(city.col, city.row, "Order Restored!", "#d8f3dc");
      this.emit({ type: "calmed", message: `Auxiliary guards restored peace in ${city.name}!` });
    }
    spawnTradeCart(fromId, toId) {
      const from = this.getCityById(fromId);
      const to = this.getCityById(toId);
      if (!from || !to || from.id === to.id) return;
      if (this.carts.length >= 14) return;
      const path = findPath(this.tiles, { col: from.col, row: from.row }, { col: to.col, row: to.row }, true);
      if (!path || path.length < 2) return;
      this.carts.push({
        id: this.nextEntityId++,
        kind: "trade",
        fromCityId: from.id,
        toCityId: to.id,
        path,
        pathIndex: 0,
        progress: 0,
        x: from.col,
        y: from.row,
        angle: 0,
        pavedSteps: 0,
        totalSteps: path.length - 1,
        halted: false
      });
    }
    triggerEarthquake() {
      const candidates = [];
      for (let r = 1; r < GRID_ROWS - 1; r++) {
        for (let c = 1; c < GRID_COLS - 1; c++) {
          const t = this.tiles[r][c];
          if (!t.isWater && !t.cityId && !t.springId) {
            candidates.push(t);
          }
        }
      }
      if (candidates.length === 0) return;
      const infraTiles = candidates.filter((t) => t.hasRoad || t.hasAqueduct);
      const pool = infraTiles.length > 0 ? infraTiles : candidates;
      const center = pool[Math.floor((this.elapsedSeconds * 13 + pool.length) % pool.length)];
      let damagedCount = 0;
      for (let dr = -2; dr <= 2; dr++) {
        for (let dc = -2; dc <= 2; dc++) {
          const nc = center.col + dc;
          const nr = center.row + dr;
          if (!isInBounds(nc, nr)) continue;
          const t = this.tiles[nr][nc];
          if (t.isWater || t.cityId || t.springId) continue;
          const dist = Math.abs(dc) + Math.abs(dr);
          if (dist <= 2) {
            t.quakeFlash = 1.6;
            if (dist <= 1 && damagedCount < 3) {
              if (t.hasAqueduct && !t.aqueductDamaged) {
                t.aqueductDamaged = true;
                damagedCount++;
              } else if (t.hasRoad && !t.roadDamaged) {
                t.roadDamaged = true;
                damagedCount++;
              }
            }
            if (dist === 0) {
              t.elevation = t.elevation >= 4 ? t.elevation - 1 : t.elevation + 1;
            }
          }
        }
      }
      this.recomputeNetworks();
      this.addNotice(center.col, center.row, "EARTHQUAKE!", "#ff6b6b");
      this.emit({
        type: "quake",
        col: center.col,
        row: center.row,
        message: damagedCount > 0 ? `Earthquake shifted terrain contours and cracked ${damagedCount} imperial structure${damagedCount > 1 ? "s" : ""}! Use Repair [3].` : "Earthquake shifted provincial terrain contours! Check your aqueduct grades [E]."
      });
    }
    step(dt) {
      for (let i = this.notices.length - 1; i >= 0; i--) {
        this.notices[i].age += dt;
        if (this.notices[i].age >= this.notices[i].duration) {
          this.notices.splice(i, 1);
        }
      }
      for (let r = 0; r < GRID_ROWS; r++) {
        for (let c = 0; c < GRID_COLS; c++) {
          if (this.tiles[r][c].quakeFlash > 0) {
            this.tiles[r][c].quakeFlash = Math.max(0, this.tiles[r][c].quakeFlash - dt);
          }
        }
      }
      if (this.screen === "title") {
        this.stepCarts(dt * 0.75, false);
        if (this.carts.length < 2) {
          this.spawnTradeCart("lugdunum", "roma");
        }
        return;
      }
      if (this.screen !== "playing" || this.paused) return;
      this.elapsedSeconds += dt;
      this.passiveTaxTimer += dt;
      if (this.passiveTaxTimer >= 5) {
        this.passiveTaxTimer -= 5;
        const calmCities = this.cities.filter((c) => !c.rioting).length;
        const stipend = 6 + calmCities * 2;
        this.denarii += stipend;
        this.totalDenariiEarned += stipend;
      }
      const rome = this.getCapital();
      let riotingCount = 0;
      let suppliedCount = 0;
      for (const city of this.cities) {
        if (city.hasWater) {
          city.waterLevel = Math.min(100, city.waterLevel + dt * 9.5);
        } else {
          city.waterLevel = Math.max(0, city.waterLevel - dt * 1.45);
        }
        if (city.isCapital) {
          city.grainLevel = Math.min(100, city.grainLevel + dt * 2.4);
        } else {
          const drainRate = city.roadConnectedToRome ? 0.65 : 1.35;
          city.grainLevel = Math.max(0, city.grainLevel - dt * drainRate);
        }
        const waterShortage = city.waterLevel < 26;
        const grainShortage = city.grainLevel < 26;
        if (waterShortage || grainShortage) {
          const rise = (waterShortage ? 3.8 : 0) + (grainShortage ? 3.4 : 0);
          city.unrest = Math.min(100, city.unrest + dt * rise);
        } else {
          city.unrest = Math.max(0, city.unrest - dt * 4.5);
          if (city.rioting && city.unrest <= 25) {
            city.rioting = false;
            this.riotsCalmed += 1;
            this.addNotice(city.col, city.row, "Calm Restored", "#d8f3dc");
          }
        }
        if (!city.rioting && city.unrest >= 100) {
          city.rioting = true;
          this.addNotice(city.col, city.row, "RIOT!", "#ff595e");
          this.emit({
            type: "riot",
            col: city.col,
            row: city.row,
            message: `Riot in ${city.name}! Customs halted \u2014 rush Grain [4], restore Water, or send Guards [5]!`
          });
        }
        if (city.rioting) riotingCount++;
        if (city.hasWater && city.roadConnectedToRome && !city.rioting) suppliedCount++;
        city.tradeCooldown -= dt;
        if (city.tradeCooldown <= 0 && !city.rioting) {
          city.tradeCooldown = city.roadConnectedToRome ? 7 : 12;
          if (!city.isCapital) {
            this.spawnTradeCart(city.id, rome.id);
          } else {
            const target = this.cities.filter((c) => !c.isCapital).sort((a, b) => a.grainLevel - b.grainLevel)[0];
            if (target) this.spawnTradeCart(rome.id, target.id);
          }
        }
      }
      this.stepCarts(dt, true);
      this.stepGuards(dt);
      this.quakeTimer -= dt;
      if (!this.quakeWarned && this.quakeTimer <= 3) {
        this.quakeWarned = true;
        this.emit({
          type: "quake_warn",
          message: "Seismic tremors felt across the provinces! Brace stone aqueducts and highways..."
        });
      }
      if (this.quakeTimer <= 0) {
        this.quakeTimer = 38 + Math.floor(this.elapsedSeconds % 12);
        this.quakeWarned = false;
        this.triggerEarthquake();
      }
      const wateredCount = this.cities.filter((c) => c.hasWater).length;
      const pavedLinks = this.cities.filter((c) => !c.isCapital && c.roadConnectedToRome).length;
      const prosperityRate = suppliedCount * 0.42 + wateredCount * 0.14 + pavedLinks * 0.16 - riotingCount * 0.35;
      if (prosperityRate > 0) {
        this.prosperity = Math.min(100, this.prosperity + dt * prosperityRate);
      }
      if (riotingCount > 0) {
        this.stability = Math.max(0, this.stability - dt * (1.85 * riotingCount));
      } else {
        this.stability = Math.min(100, this.stability + dt * 0.65);
      }
      if (this.prosperity >= 100) {
        this.prosperity = 100;
        this.victory = true;
        this.screen = "gameover";
        this.emit({ type: "victory", message: "Pax Romana Achieved!" });
      } else if (this.stability <= 0) {
        this.stability = 0;
        this.victory = false;
        this.screen = "gameover";
        this.emit({ type: "defeat", message: "Imperial Stability Collapsed!" });
      }
    }
    stepCarts(dt, applyEconomy) {
      for (let i = this.carts.length - 1; i >= 0; i--) {
        const cart = this.carts[i];
        const curCoord = cart.path[cart.pathIndex];
        const nextCoord = cart.path[cart.pathIndex + 1];
        if (!curCoord || !nextCoord) {
          this.carts.splice(i, 1);
          continue;
        }
        const curTile = this.tiles[curCoord.row][curCoord.col];
        const nextTile = this.tiles[nextCoord.row][nextCoord.col];
        let speed = 0.82;
        cart.halted = false;
        if (nextTile.hasRoad) {
          if (nextTile.roadDamaged) {
            speed = 0.35;
            cart.halted = true;
          } else {
            speed = cart.kind === "grain" ? 3.8 : 2.65;
          }
        } else if (cart.kind === "grain") {
          speed = 1.45;
        }
        cart.progress += dt * speed;
        if (cart.progress >= 1) {
          cart.progress -= 1;
          cart.pathIndex += 1;
          if (nextTile.hasRoad && !nextTile.roadDamaged) {
            cart.pavedSteps += 1;
            if (applyEconomy && !nextTile.cityId) {
              nextTile.roadWear += 4.2;
              if (nextTile.roadWear >= 100) {
                nextTile.roadWear = 0;
                nextTile.roadDamaged = true;
                this.recomputeNetworks();
                this.addNotice(nextTile.col, nextTile.row, "Road Cracked!", "#ffadad");
              }
            }
          }
          if (cart.pathIndex >= cart.path.length - 1) {
            if (applyEconomy) {
              this.onCartArrived(cart);
            }
            this.carts.splice(i, 1);
            continue;
          }
        }
        const a = cart.path[cart.pathIndex];
        const b = cart.path[cart.pathIndex + 1] ?? a;
        cart.x = a.col + (b.col - a.col) * cart.progress;
        cart.y = a.row + (b.row - a.row) * cart.progress;
        cart.angle = Math.atan2(b.row - a.row, b.col - a.col);
      }
    }
    onCartArrived(cart) {
      const dest = this.getCityById(cart.toCityId);
      if (!dest) return;
      if (cart.kind === "grain") {
        dest.grainLevel = Math.min(100, dest.grainLevel + 72);
        dest.unrest = Math.max(0, dest.unrest - 32);
        this.addNotice(dest.col, dest.row, "+Grain Supplied!", "#ffe066");
        this.emit({ type: "coin", col: dest.col, row: dest.row });
        return;
      }
      dest.grainLevel = Math.min(100, dest.grainLevel + 34);
      const fromCity = this.getCityById(cart.fromCityId);
      if (fromCity) {
        fromCity.grainLevel = Math.min(100, fromCity.grainLevel + 14);
      }
      if (dest.rioting || fromCity && fromCity.rioting) {
        this.addNotice(dest.col, dest.row, "Customs Blocked (Riot)", "#ff9f1c");
        return;
      }
      const pavedRatio = cart.totalSteps > 0 ? cart.pavedSteps / cart.totalSteps : 0;
      const baseTariff = 16 + Math.min(18, cart.totalSteps * 2);
      const pavedBonus = Math.round(baseTariff * 0.9 * pavedRatio);
      const frontierPenalty = pavedRatio < 0.5 ? -6 : 0;
      const payout = Math.max(10, baseTariff + pavedBonus + frontierPenalty);
      this.denarii += payout;
      this.totalDenariiEarned += payout;
      this.addNotice(dest.col, dest.row, `+${payout} Denarii`, "#ffe066");
      this.emit({ type: "coin", col: dest.col, row: dest.row, amount: payout });
    }
    stepGuards(dt) {
      for (let i = this.guards.length - 1; i >= 0; i--) {
        const g = this.guards[i];
        const nextCoord = g.path[g.pathIndex + 1];
        if (!nextCoord) {
          this.guards.splice(i, 1);
          continue;
        }
        const nextTile = this.tiles[nextCoord.row][nextCoord.col];
        const speed = nextTile.hasRoad && !nextTile.roadDamaged ? 4.2 : 1.9;
        g.progress += dt * speed;
        if (g.progress >= 1) {
          g.progress -= 1;
          g.pathIndex += 1;
          if (g.pathIndex >= g.path.length - 1) {
            const target = this.getCityById(g.targetCityId);
            if (target) this.calmCity(target);
            this.guards.splice(i, 1);
            continue;
          }
        }
        const a = g.path[g.pathIndex];
        const b = g.path[g.pathIndex + 1] ?? a;
        g.x = a.col + (b.col - a.col) * g.progress;
        g.y = a.row + (b.row - a.row) * g.progress;
        g.angle = Math.atan2(b.row - a.row, b.col - a.col);
      }
    }
    getYearLabel() {
      const rawYear = Math.floor(-27 + this.prosperity * 2.07 + this.elapsedSeconds * 0.18);
      if (rawYear < 0) return `${Math.abs(rawYear)} BC`;
      if (rawYear === 0) return "1 AD";
      return `${rawYear} AD`;
    }
    getSnapshot() {
      const citiesSupplied = this.cities.filter((c) => c.hasWater && c.roadConnectedToRome && !c.rioting).length;
      return {
        screen: this.screen,
        paused: this.paused,
        victory: this.victory,
        score: Math.round(this.totalDenariiEarned + this.prosperity * 10),
        lives: Math.max(0, Math.ceil(this.stability / 20)),
        denarii: Math.floor(this.denarii),
        prosperity: Math.round(this.prosperity),
        stability: Math.round(this.stability),
        yearLabel: this.getYearLabel(),
        citiesSupplied,
        totalCities: this.cities.length,
        selectedTool: this.selectedTool,
        showContours: this.showContours,
        totalDenariiEarned: Math.floor(this.totalDenariiEarned),
        totalBuilt: this.totalBuilt,
        riotsCalmed: this.riotsCalmed,
        player: {
          tool: this.selectedTool,
          denarii: Math.floor(this.denarii),
          prosperity: Math.round(this.prosperity),
          stability: Math.round(this.stability)
        }
      };
    }
  };

  // src/ui.ts
  var TOOL_GUIDANCE = {
    road: "Pave Road (12d): Click or drag on land to link cities to Roma for fast trade & rich customs.",
    aqueduct: "Aqueduct (18d): Route downhill from mountain springs (elev 4\u20135) to cities. Arches span valleys; uphill stalls!",
    repair: "Repair (10d): Click or drag over cracked roads or quake-shattered aqueducts to restore flow.",
    grain: "Rush Grain (30d): Click a hungry or rioting city to dispatch an express grain cart from Roma.",
    guards: "Aux. Guards (35d): Click a troubled or rioting city to march an auxiliary cohort and restore order."
  };
  var UIOverlay = class {
    sim;
    audio;
    topHud;
    bottomHud;
    titleModal;
    gameoverModal;
    alertBanner;
    guidanceStrip;
    hudDenarii;
    hudPax;
    barPax;
    hudStability;
    barStability;
    hudCities;
    hudYear;
    btnSurvey;
    btnPause;
    btnMute;
    toolButtons;
    alertTimeout = null;
    lastScreen = "";
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.topHud = document.getElementById("top-hud");
      this.bottomHud = document.getElementById("bottom-hud");
      this.titleModal = document.getElementById("title-modal");
      this.gameoverModal = document.getElementById("gameover-modal");
      this.alertBanner = document.getElementById("alert-banner");
      this.guidanceStrip = document.getElementById("guidance-strip");
      this.hudDenarii = document.getElementById("hud-denarii");
      this.hudPax = document.getElementById("hud-pax");
      this.barPax = document.getElementById("bar-pax");
      this.hudStability = document.getElementById("hud-stability");
      this.barStability = document.getElementById("bar-stability");
      this.hudCities = document.getElementById("hud-cities");
      this.hudYear = document.getElementById("hud-year");
      this.btnSurvey = document.getElementById("btn-survey");
      this.btnPause = document.getElementById("btn-pause");
      this.btnMute = document.getElementById("btn-mute");
      this.toolButtons = document.querySelectorAll(".tool-btn");
      this.bindEvents();
      this.sync();
    }
    bindEvents() {
      const startBtn = document.getElementById("btn-start");
      startBtn.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click", 0.6);
        this.sim.startGame();
        this.showAlert("Connect cities to Roma with Paved Roads [1] & Mountain Aqueducts [2]!", true, 5e3);
        this.sync();
      });
      const restartBtn = document.getElementById("btn-restart");
      restartBtn.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click", 0.6);
        this.sim.reset("playing");
        this.sync();
      });
      this.toolButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("click", 0.5);
          const tool = btn.dataset.tool;
          this.sim.selectedTool = tool;
          this.sync();
        });
      });
      this.btnSurvey.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click", 0.5);
        this.sim.toggleContours();
        this.sync();
      });
      this.btnPause.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.playSfx("click", 0.5);
        this.sim.paused = !this.sim.paused;
        this.sync();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.sync();
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          startBtn.click();
          return;
        }
        if (this.sim.screen !== "playing") return;
        if (e.key === "1") this.selectTool("road");
        else if (e.key === "2") this.selectTool("aqueduct");
        else if (e.key === "3") this.selectTool("repair");
        else if (e.key === "4") this.selectTool("grain");
        else if (e.key === "5") this.selectTool("guards");
        else if (e.key === "e" || e.key === "E") {
          this.sim.toggleContours();
          this.audio.playSfx("click", 0.45);
          this.sync();
        } else if (e.key === " ") {
          e.preventDefault();
          this.sim.paused = !this.sim.paused;
          this.sync();
        } else if (e.key === "m" || e.key === "M") {
          this.audio.toggleMute();
          this.sync();
        }
      });
      this.sim.onEvent((ev) => {
        if (ev.type === "pave") this.audio.playSfx("pave", 0.65);
        else if (ev.type === "aqueduct") this.audio.playSfx("aqueduct", 0.7);
        else if (ev.type === "repair") this.audio.playSfx("repair", 0.65);
        else if (ev.type === "coin") this.audio.playSfx("coin", 0.55);
        else if (ev.type === "dispatch" || ev.type === "calmed") {
          this.audio.playSfx("dispatch", 0.65);
          if (ev.message) this.showAlert(ev.message, true, 3600);
        } else if (ev.type === "quake_warn") {
          if (ev.message) this.showAlert(ev.message, false, 3e3);
        } else if (ev.type === "quake") {
          this.audio.playSfx("quake", 0.85);
          if (ev.message) this.showAlert(ev.message, false, 5200);
        } else if (ev.type === "riot") {
          this.audio.playSfx("riot", 0.78);
          if (ev.message) this.showAlert(ev.message, false, 5200);
        } else if (ev.type === "stalled") {
          this.audio.playSfx("error", 0.6);
          if (ev.message) this.showAlert(ev.message, false, 4500);
        } else if (ev.type === "error") {
          this.audio.playSfx("error", 0.5);
        } else if (ev.type === "victory") {
          this.audio.playSfx("victory", 0.85);
        } else if (ev.type === "defeat") {
          this.audio.playSfx("riot", 0.85);
        }
      });
    }
    selectTool(tool) {
      this.sim.selectedTool = tool;
      this.audio.playSfx("click", 0.45);
      this.sync();
    }
    showAlert(message, isInfo, durationMs = 4200) {
      this.alertBanner.textContent = message;
      this.alertBanner.classList.toggle("info", isInfo);
      this.alertBanner.classList.add("visible");
      if (this.alertTimeout !== null) {
        window.clearTimeout(this.alertTimeout);
      }
      this.alertTimeout = window.setTimeout(() => {
        this.alertBanner.classList.remove("visible");
      }, durationMs);
    }
    sync() {
      const s = this.sim.getSnapshot();
      if (s.screen !== this.lastScreen) {
        this.lastScreen = s.screen;
        this.titleModal.classList.toggle("hidden", s.screen !== "title");
        this.gameoverModal.classList.toggle("hidden", s.screen !== "gameover");
        this.topHud.classList.toggle("hidden", s.screen !== "playing");
        this.bottomHud.classList.toggle("hidden", s.screen !== "playing");
        if (s.screen === "gameover") {
          const titleEl = document.getElementById("end-title");
          const subEl = document.getElementById("end-subtitle");
          const descEl = document.getElementById("end-desc");
          if (s.victory) {
            subEl.textContent = "Two Centuries of Prosperity";
            titleEl.textContent = "Pax Romana Achieved!";
            descEl.textContent = "Your stone highways, gravity-fed aqueduct arches, and swift imperial logistics united Britain to Syria in lasting peace.";
          } else {
            subEl.textContent = "Provincial Unrest";
            titleEl.textContent = "Empire Fractured";
            descEl.textContent = "Prolonged shortages and uncalmed riots eroded imperial stability. Re-sight your groma and rebuild stronger!";
          }
          document.getElementById("end-denarii").textContent = `${s.totalDenariiEarned}`;
          document.getElementById("end-built").textContent = `${s.totalBuilt}`;
          document.getElementById("end-cities").textContent = `${s.citiesSupplied} / ${s.totalCities}`;
          document.getElementById("end-calmed").textContent = `${s.riotsCalmed}`;
        }
      }
      this.hudDenarii.textContent = `${s.denarii}`;
      this.hudPax.textContent = `${s.prosperity}%`;
      this.barPax.style.width = `${s.prosperity}%`;
      this.hudStability.textContent = `${s.stability}%`;
      this.barStability.style.width = `${s.stability}%`;
      this.barStability.classList.toggle("warn", s.stability < 60 && s.stability >= 30);
      this.barStability.classList.toggle("danger", s.stability < 30);
      this.hudStability.classList.toggle("crimson", s.stability < 35);
      this.hudCities.textContent = `${s.citiesSupplied} / ${s.totalCities}`;
      this.hudYear.textContent = s.yearLabel;
      this.btnSurvey.classList.toggle("active", s.showContours);
      this.btnPause.classList.toggle("active", s.paused);
      this.btnPause.textContent = s.paused ? "Resume" : "Pause";
      this.btnMute.textContent = this.audio.isMuted() ? "Muted" : "Sound";
      this.btnMute.classList.toggle("active", this.audio.isMuted());
      this.toolButtons.forEach((btn) => {
        btn.classList.toggle("selected", btn.dataset.tool === s.selectedTool);
      });
      this.guidanceStrip.textContent = TOOL_GUIDANCE[s.selectedTool];
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game) {
    const nodes = game.renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched || !texturer.run) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !!f && !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
      if (submitter._renderOptions) {
        submitter._renderOptions.wrapFrame = !hwRepeat;
      }
      if (hwRepeat && this.uvMatrix?.quad) {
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
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new EmpireSimulation();
    const audio = new AudioController();
    const ui = new UIOverlay(sim, audio);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1d5b73",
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
          g.canvas?.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            sim.paused = true;
            ui.sync();
          });
        }
      },
      scene: []
    });
    game.scene.add("GameScene", GameScene, true, {
      sim,
      onStateChanged: () => ui.sync()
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
        ui.sync();
      },
      start() {
        sim.startGame();
        ui.sync();
      },
      restart() {
        sim.reset("playing");
        ui.sync();
      },
      pause() {
        sim.paused = true;
        ui.sync();
      },
      resume() {
        sim.paused = false;
        ui.sync();
      },
      selectTool(tool) {
        sim.selectedTool = tool;
        ui.sync();
      },
      applyToolAt(col, row) {
        const ok = sim.applyToolAt(col, row);
        ui.sync();
        return ok;
      },
      triggerQuake() {
        sim.triggerEarthquake();
        ui.sync();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVRFVXM4dS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9HYW1lU2NlbmUudHMiLCAiLi4vc3JjL21hcERhdGEudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4vYXVkaW8nO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcbmltcG9ydCB7IEVtcGlyZVNpbXVsYXRpb24gfSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgVG9vbFR5cGUgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IFVJT3ZlcmxheSB9IGZyb20gJy4vdWknO1xuXG5mdW5jdGlvbiBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZ2FtZTogUGhhc2VyLkdhbWUpOiB2b2lkIHtcbiAgY29uc3Qgbm9kZXMgPSAoZ2FtZS5yZW5kZXJlciBhcyB1bmtub3duIGFzIHsgcmVuZGVyTm9kZXM/OiB7IGdldE5vZGU/OiAobjogc3RyaW5nKSA9PiBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB9IH0pXG4gICAgPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpIGFzXG4gICAgfCB7IF9yZW5kZXJPcHRpb25zPzogeyB3cmFwRnJhbWU/OiBib29sZWFuIH0gfVxuICAgIHwgdW5kZWZpbmVkO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpIGFzXG4gICAgfCB7XG4gICAgICAgIF9od1JlcGVhdFBhdGNoZWQ/OiBib29sZWFuO1xuICAgICAgICBydW4/OiAoY3R4OiB1bmtub3duLCBnbzogdW5rbm93biwgZWw6IHVua25vd24pID0+IHZvaWQ7XG4gICAgICAgIGZyYW1lPzoge1xuICAgICAgICAgIHUwOiBudW1iZXI7XG4gICAgICAgICAgdjA6IG51bWJlcjtcbiAgICAgICAgICB1MTogbnVtYmVyO1xuICAgICAgICAgIHYxOiBudW1iZXI7XG4gICAgICAgICAgc291cmNlPzogeyBnbFRleHR1cmU/OiB7IHdyYXBTOiBudW1iZXI7IHdyYXBUOiBudW1iZXIgfSB9O1xuICAgICAgICB9O1xuICAgICAgICB1dk1hdHJpeD86IHsgcXVhZDogbnVtYmVyW10gfTtcbiAgICAgIH1cbiAgICB8IHVuZGVmaW5lZDtcblxuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCB8fCAhdGV4dHVyZXIucnVuKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogdHlwZW9mIHRleHR1cmVyLCBjdHg6IHVua25vd24sIGdvOiB7IGlzQ3JvcHBlZD86IGJvb2xlYW4gfSwgZWw6IHVua25vd24pIHtcbiAgICBvcmlnUnVuLmNhbGwodGhpcywgY3R4LCBnbywgZWwpO1xuICAgIGNvbnN0IGYgPSB0aGlzLmZyYW1lO1xuICAgIGNvbnN0IGdsVGV4ID0gZj8uc291cmNlPy5nbFRleHR1cmU7XG4gICAgY29uc3QgaHdSZXBlYXQgPVxuICAgICAgISFmICYmXG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBpZiAoc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zKSB7XG4gICAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIH1cbiAgICBpZiAoaHdSZXBlYXQgJiYgdGhpcy51dk1hdHJpeD8ucXVhZCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IGxvYWRpbmcgcmVwb3J0cyBhbiBlcnJvclxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBFbXBpcmVTaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEF1ZGlvQ29udHJvbGxlcigpO1xuICBjb25zdCB1aSA9IG5ldyBVSU92ZXJsYXkoc2ltLCBhdWRpbyk7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMWQ1YjczJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgcG9zdEJvb3Q6IChnOiBQaGFzZXIuR2FtZSkgPT4ge1xuICAgICAgICBlbmFibGVUaWxlU3ByaXRlSGFyZHdhcmVSZXBlYXQoZyk7XG4gICAgICAgIGcuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICAgICAgdWkuc3luYygpO1xuICAgICAgICB9KTtcbiAgICAgIH0sXG4gICAgfSxcbiAgICBzY2VuZTogW10sXG4gIH0pO1xuXG4gIGdhbWUuc2NlbmUuYWRkKCdHYW1lU2NlbmUnLCBHYW1lU2NlbmUsIHRydWUsIHtcbiAgICBzaW0sXG4gICAgb25TdGF0ZUNoYW5nZWQ6ICgpID0+IHVpLnN5bmMoKSxcbiAgfSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyBhbmQgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICBzdGFydCgpIHtcbiAgICAgIHNpbS5zdGFydEdhbWUoKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0ucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnBhdXNlZCA9IHRydWU7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0ucGF1c2VkID0gZmFsc2U7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgICBzZWxlY3RUb29sKHRvb2w6IFRvb2xUeXBlKSB7XG4gICAgICBzaW0uc2VsZWN0ZWRUb29sID0gdG9vbDtcbiAgICAgIHVpLnN5bmMoKTtcbiAgICB9LFxuICAgIGFwcGx5VG9vbEF0KGNvbDogbnVtYmVyLCByb3c6IG51bWJlcikge1xuICAgICAgY29uc3Qgb2sgPSBzaW0uYXBwbHlUb29sQXQoY29sLCByb3cpO1xuICAgICAgdWkuc3luYygpO1xuICAgICAgcmV0dXJuIG9rO1xuICAgIH0sXG4gICAgdHJpZ2dlclF1YWtlKCkge1xuICAgICAgc2ltLnRyaWdnZXJFYXJ0aHF1YWtlKCk7XG4gICAgICB1aS5zeW5jKCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBUUkFDS1M6IFJlY29yZDxzdHJpbmcsIHN0cmluZz4gPSB7XG4gIGJnbTogJ2Fzc2V0cy9hdWRpby9wYXhfcm9tYW5hX2JnbS5tcDMnLFxuICBwYXZlOiAnYXNzZXRzL2F1ZGlvL3NmeF9wYXZlLndhdicsXG4gIGFxdWVkdWN0OiAnYXNzZXRzL2F1ZGlvL3NmeF9hcXVlZHVjdC53YXYnLFxuICBjb2luOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2luLndhdicsXG4gIHJlcGFpcjogJ2Fzc2V0cy9hdWRpby9zZnhfcmVwYWlyLndhdicsXG4gIHF1YWtlOiAnYXNzZXRzL2F1ZGlvL3NmeF9xdWFrZS53YXYnLFxuICByaW90OiAnYXNzZXRzL2F1ZGlvL3NmeF9yaW90LndhdicsXG4gIGRpc3BhdGNoOiAnYXNzZXRzL2F1ZGlvL3NmeF9kaXNwYXRjaC53YXYnLFxuICBlcnJvcjogJ2Fzc2V0cy9hdWRpby9zZnhfZXJyb3Iud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gIHZpY3Rvcnk6ICdhc3NldHMvYXVkaW8vc2Z4X3ZpY3Rvcnkud2F2Jyxcbn07XG5cbmV4cG9ydCBjbGFzcyBBdWRpb0NvbnRyb2xsZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNjIsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3BheF9yb21hbmFfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIHZvaWQgdGhpcy5hdWRpby5sb2FkKFRSQUNLUykudGhlbigoKSA9PiB7XG4gICAgICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA0MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoXG4gICAga2V5OiAncGF2ZScgfCAnYXF1ZWR1Y3QnIHwgJ2NvaW4nIHwgJ3JlcGFpcicgfCAncXVha2UnIHwgJ3Jpb3QnIHwgJ2Rpc3BhdGNoJyB8ICdlcnJvcicgfCAnY2xpY2snIHwgJ3ZpY3RvcnknLFxuICAgIHZvbHVtZSA9IDAuN1xuICApOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNiB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHtcbiAgR1JJRF9DT0xTLFxuICBHUklEX1JPV1MsXG4gIGlzSW5Cb3VuZHMsXG4gIFRJTEVfU0laRSxcbiAgV09STERfSEVJR0hULFxuICBXT1JMRF9XSURUSCxcbn0gZnJvbSAnLi4vbWFwRGF0YSc7XG5pbXBvcnQgeyBFbXBpcmVTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBDaXR5RGF0YSwgVGlsZURhdGEgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IEVMRVZBVElPTl9DT0xPUlM6IFJlY29yZDxudW1iZXIsIG51bWJlcj4gPSB7XG4gIDE6IDB4ZTdkMmE0LCAvLyBTdW5saXQgY29hc3RhbCBwbGFpbiAod2FybSBvY2hyZS1wYXJjaG1lbnQpXG4gIDI6IDB4ZDVjNDhjLCAvLyBSb2xsaW5nIE1lZGl0ZXJyYW5lYW4gb2xpdmUgaGlsbHNcbiAgMzogMHhjNWE4NzUsIC8vIFN1bi1iYWtlZCBoaWdobGFuZCBwbGF0ZWF1XG4gIDQ6IDB4YjI5NjZjLCAvLyBUcmF2ZXJ0aW5lIGZvb3RoaWxsc1xuICA1OiAweGM5YmVhOSwgLy8gUGFsZSBhbHBpbmUgbGltZXN0b25lIHJpZGdlXG59O1xuXG5jb25zdCBFTEVWQVRJT05fU0hBRE9XUzogUmVjb3JkPG51bWJlciwgbnVtYmVyPiA9IHtcbiAgMTogMHhkM2JhODYsXG4gIDI6IDB4YmRhOTcxLFxuICAzOiAweGE5OGM1YixcbiAgNDogMHg5NTdhNTIsXG4gIDU6IDB4YTk5ZTg5LFxufTtcblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogRW1waXJlU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBvblN0YXRlQ2hhbmdlZD86ICgpID0+IHZvaWQ7XG5cbiAgcHJpdmF0ZSBzZWFUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgdGVycmFpbkdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBpbmZyYUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBkeW5hbWljR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGhvdmVyR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIHByaXZhdGUgY2l0eVNwcml0ZXMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPigpO1xuICBwcml2YXRlIGNpdHlMYWJlbHMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+KCk7XG4gIHByaXZhdGUgc3ByaW5nU3ByaXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U+KCk7XG4gIHByaXZhdGUgZWxldkxhYmVsczogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXVtdID0gW107XG4gIHByaXZhdGUgcHJvdmluY2VMYWJlbHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcblxuICBwcml2YXRlIGNhcnRTcHJpdGVzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBndWFyZFNwcml0ZXMgPSBuZXcgTWFwPG51bWJlciwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlPigpO1xuICBwcml2YXRlIG5vdGljZVRleHRzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0PigpO1xuXG4gIHByaXZhdGUgaG92ZXJUaWxlOiB7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgaXNEcmFnZ2luZyA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3REcmFnS2V5ID0gJyc7XG4gIHByaXZhdGUgYW5pbVRpbWUgPSAwO1xuICBwcml2YXRlIHVuc3ViU2ltPzogKCkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignR2FtZVNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhOiB7IHNpbTogRW1waXJlU2ltdWxhdGlvbjsgb25TdGF0ZUNoYW5nZWQ/OiAoKSA9PiB2b2lkIH0pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IGRhdGEuc2ltO1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWQgPSBkYXRhLm9uU3RhdGVDaGFuZ2VkO1xuICAgIHRoaXMuaG92ZXJUaWxlID0gbnVsbDtcbiAgICB0aGlzLmlzRHJhZ2dpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmxhc3REcmFnS2V5ID0gJyc7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdzZWFfYmcnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdzZWFfYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL21lZGl0ZXJyYW5lYW5fc2VhLnBuZycpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdjaXR5X3JvbWUnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdjaXR5X3JvbWUnLCAnYXNzZXRzL3Nwcml0ZXMvY2l0eV9yb21lLnBuZycpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdjaXR5X3Byb3ZpbmNlJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnY2l0eV9wcm92aW5jZScsICdhc3NldHMvc3ByaXRlcy9jaXR5X3Byb3ZpbmNlLnBuZycpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCd3YXRlcl9zcHJpbmcnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCd3YXRlcl9zcHJpbmcnLCAnYXNzZXRzL3Nwcml0ZXMvd2F0ZXJfc3ByaW5nLnBuZycpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdjYXJ0X3RyYWRlJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnY2FydF90cmFkZScsICdhc3NldHMvc3ByaXRlcy9jYXJ0X3RyYWRlLnBuZycpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdndWFyZF91bml0JykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnZ3VhcmRfdW5pdCcsICdhc3NldHMvc3ByaXRlcy9ndWFyZF91bml0LnBuZycpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jaXR5U3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuY2l0eUxhYmVscy5jbGVhcigpO1xuICAgIHRoaXMuc3ByaW5nU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuY2FydFNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmd1YXJkU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMubm90aWNlVGV4dHMuY2xlYXIoKTtcbiAgICB0aGlzLmVsZXZMYWJlbHMgPSBbXTtcbiAgICB0aGlzLnByb3ZpbmNlTGFiZWxzID0gW107XG5cbiAgICAvLyAxLiBNZWRpdGVycmFuZWFuIFNlYSBiYWNrZHJvcCAocGFkZGVkIGFyb3VuZCB3b3JsZCBzbyBlZGdlcyBuZXZlciBzaG93IGVtcHR5IGNhbnZhcylcbiAgICB0aGlzLnNlYVRpbGUgPSB0aGlzLmFkZFxuICAgICAgLnRpbGVTcHJpdGUoV09STERfV0lEVEggLyAyLCBXT1JMRF9IRUlHSFQgLyAyLCBXT1JMRF9XSURUSCArIDE2MDAsIFdPUkxEX0hFSUdIVCArIDEyMDAsICdzZWFfYmcnKVxuICAgICAgLnNldFRpbGVTY2FsZSgwLjMyLCAwLjMyKVxuICAgICAgLnNldFRpbnQoMHhkN2YxZjcpXG4gICAgICAuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBMYXllcmVkIEdyYXBoaWNzXG4gICAgdGhpcy50ZXJyYWluR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLmluZnJhR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcbiAgICB0aGlzLmR5bmFtaWNHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDkpO1xuICAgIHRoaXMuaG92ZXJHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE4KTtcblxuICAgIC8vIDMuIEVsZXZhdGlvbiBzdXJ2ZXkgbGFiZWxzIChzaG93biBzdWJ0bHkgb3IgcHJvbWluZW50bHkgaW4gR3JvbWEvQXF1ZWR1Y3QgbW9kZSlcbiAgICBmb3IgKGxldCByID0gMDsgciA8IEdSSURfUk9XUzsgcisrKSB7XG4gICAgICBjb25zdCByb3dMYWJlbHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgbGJsID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dChjICogVElMRV9TSVpFICsgNSwgciAqIFRJTEVfU0laRSArIDMsICcnLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnIzRhMzUyMCcsXG4gICAgICAgICAgICBzdHJva2U6ICcjZjhlZWQ2JyxcbiAgICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgICAgICB9KVxuICAgICAgICAgIC5zZXREZXB0aCgxMilcbiAgICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIHJvd0xhYmVscy5wdXNoKGxibCk7XG4gICAgICB9XG4gICAgICB0aGlzLmVsZXZMYWJlbHMucHVzaChyb3dMYWJlbHMpO1xuICAgIH1cblxuICAgIC8vIDQuIFN1YnRsZSBjYXJ0b2dyYXBoaWMgcHJvdmluY2UgaGVhZGVyc1xuICAgIGNvbnN0IHJlZ2lvbnMgPSBbXG4gICAgICB7IHRleHQ6ICdCUklUQU5OSUEnLCB4OiAyLjUgKiBUSUxFX1NJWkUsIHk6IDAuNTUgKiBUSUxFX1NJWkUgfSxcbiAgICAgIHsgdGV4dDogJ0dBTExJQScsIHg6IDUuNSAqIFRJTEVfU0laRSwgeTogMi45ICogVElMRV9TSVpFIH0sXG4gICAgICB7IHRleHQ6ICdJVEFMSUEnLCB4OiA5LjUgKiBUSUxFX1NJWkUsIHk6IDQuOSAqIFRJTEVfU0laRSB9LFxuICAgICAgeyB0ZXh0OiAnQUNIQUVBJywgeDogMTMuNSAqIFRJTEVfU0laRSwgeTogNi4xICogVElMRV9TSVpFIH0sXG4gICAgICB7IHRleHQ6ICdTWVJJQScsIHg6IDE3LjUgKiBUSUxFX1NJWkUsIHk6IDcuOSAqIFRJTEVfU0laRSB9LFxuICAgICAgeyB0ZXh0OiAnTUFSRSBOT1NUUlVNJywgeDogNi4yICogVElMRV9TSVpFLCB5OiA5LjIgKiBUSUxFX1NJWkUgfSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgcmVnIG9mIHJlZ2lvbnMpIHtcbiAgICAgIGNvbnN0IGlzU2VhID0gcmVnLnRleHQgPT09ICdNQVJFIE5PU1RSVU0nO1xuICAgICAgY29uc3QgdCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHJlZy54LCByZWcueSwgcmVnLnRleHQsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogaXNTZWEgPyAnMThweCcgOiAnMTJweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IGlzU2VhID8gJ3JnYmEoMjQ2LCAyMzgsIDIyMCwgMC41MiknIDogJ3JnYmEoNzIsIDQ4LCAyNiwgMC40MiknLFxuICAgICAgICAgIGxldHRlclNwYWNpbmc6IDMsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0RGVwdGgoNCk7XG4gICAgICB0aGlzLnByb3ZpbmNlTGFiZWxzLnB1c2godCk7XG4gICAgfVxuXG4gICAgLy8gNS4gTW91bnRhaW4gU3ByaW5ncyAmIENpdGllc1xuICAgIGZvciAoY29uc3Qgc3ByaW5nIG9mIHRoaXMuc2ltLnNwcmluZ3MpIHtcbiAgICAgIGNvbnN0IGN4ID0gKHNwcmluZy5jb2wgKyAwLjUpICogVElMRV9TSVpFO1xuICAgICAgY29uc3QgY3kgPSAoc3ByaW5nLnJvdyArIDAuNSkgKiBUSUxFX1NJWkU7XG4gICAgICBjb25zdCBpbWcgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoY3gsIGN5LCAnd2F0ZXJfc3ByaW5nJylcbiAgICAgICAgLnNldERpc3BsYXlTaXplKFRJTEVfU0laRSAqIDAuOTYsIFRJTEVfU0laRSAqIDAuOTYpXG4gICAgICAgIC5zZXREZXB0aCg4KTtcbiAgICAgIHRoaXMuc3ByaW5nU3ByaXRlcy5zZXQoc3ByaW5nLmlkLCBpbWcpO1xuICAgIH1cblxuICAgIGZvciAoY29uc3QgY2l0eSBvZiB0aGlzLnNpbS5jaXRpZXMpIHtcbiAgICAgIGNvbnN0IGN4ID0gKGNpdHkuY29sICsgMC41KSAqIFRJTEVfU0laRTtcbiAgICAgIGNvbnN0IGN5ID0gKGNpdHkucm93ICsgMC41KSAqIFRJTEVfU0laRTtcbiAgICAgIGNvbnN0IGtleSA9IGNpdHkuaXNDYXBpdGFsID8gJ2NpdHlfcm9tZScgOiAnY2l0eV9wcm92aW5jZSc7XG4gICAgICBjb25zdCBzaXplID0gY2l0eS5pc0NhcGl0YWwgPyBUSUxFX1NJWkUgKiAxLjI4IDogVElMRV9TSVpFICogMS4wNjtcbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuYWRkLmltYWdlKGN4LCBjeSwga2V5KS5zZXREaXNwbGF5U2l6ZShzaXplLCBzaXplKS5zZXREZXB0aCgxMSk7XG4gICAgICB0aGlzLmNpdHlTcHJpdGVzLnNldChjaXR5LmlkLCBpbWcpO1xuXG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KGN4LCBjeSArIHNpemUgKiAwLjUyLCBjaXR5Lm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogY2l0eS5pc0NhcGl0YWwgPyAnMTVweCcgOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZmOGVhJyxcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDU0LCAzNCwgMjAsIDAuODIpJyxcbiAgICAgICAgICBwYWRkaW5nOiB7IGxlZnQ6IDUsIHJpZ2h0OiA1LCB0b3A6IDEsIGJvdHRvbTogMSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgICAgLnNldERlcHRoKDE2KTtcbiAgICAgIHRoaXMuY2l0eUxhYmVscy5zZXQoY2l0eS5pZCwgbGFiZWwpO1xuICAgIH1cblxuICAgIC8vIDYuIENhbWVyYSAmIFJlc2l6ZSBsYXlvdXRcbiAgICB0aGlzLmZpdENhbWVyYSgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuZml0Q2FtZXJhLCB0aGlzKTtcblxuICAgIC8vIDcuIFBvaW50ZXIgSW5wdXQgKENsaWNrICYgRHJhZyBwYWludGluZyBvbiBncmlkKVxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zaW0ucGF1c2VkKSByZXR1cm47XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5wb2ludGVyVG9HcmlkKHBvaW50ZXIpO1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMubGFzdERyYWdLZXkgPSAnJztcbiAgICAgIGlmIChjZWxsKSB7XG4gICAgICAgIHRoaXMuaG92ZXJUaWxlID0gY2VsbDtcbiAgICAgICAgdGhpcy5hcHBseUF0Q2VsbChjZWxsLmNvbCwgY2VsbC5yb3cpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGNvbnN0IGNlbGwgPSB0aGlzLnBvaW50ZXJUb0dyaWQocG9pbnRlcik7XG4gICAgICB0aGlzLmhvdmVyVGlsZSA9IGNlbGw7XG4gICAgICBpZiAodGhpcy5pc0RyYWdnaW5nICYmIGNlbGwgJiYgdGhpcy5zaW0uc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuc2ltLnBhdXNlZCkge1xuICAgICAgICAvLyBBbGxvdyBkcmFnLXBhaW50aW5nIGZvciByb2FkLCBhcXVlZHVjdCwgYW5kIHJlcGFpciB0b29sc1xuICAgICAgICBpZiAoXG4gICAgICAgICAgdGhpcy5zaW0uc2VsZWN0ZWRUb29sID09PSAncm9hZCcgfHxcbiAgICAgICAgICB0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPT09ICdhcXVlZHVjdCcgfHxcbiAgICAgICAgICB0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPT09ICdyZXBhaXInXG4gICAgICAgICkge1xuICAgICAgICAgIHRoaXMuYXBwbHlBdENlbGwoY2VsbC5jb2wsIGNlbGwucm93KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgICB0aGlzLmxhc3REcmFnS2V5ID0gJyc7XG4gICAgfSk7XG5cbiAgICAvLyA4LiBTdWJzY3JpYmUgdG8gc2ltdWxhdGlvbiBxdWFrZSBldmVudHMgZm9yIGNhbWVyYSBzaGFrZVxuICAgIHRoaXMudW5zdWJTaW0gPSB0aGlzLnNpbS5vbkV2ZW50KChldikgPT4ge1xuICAgICAgaWYgKGV2LnR5cGUgPT09ICdxdWFrZScpIHtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoNDgwLCAwLjAxMSk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLmZpdENhbWVyYSwgdGhpcyk7XG4gICAgICB0aGlzLnVuc3ViU2ltPy4oKTtcbiAgICB9KTtcblxuICAgIHRoaXMucmVkcmF3U3RhdGljVGVycmFpbigpO1xuICAgIHRoaXMucmVkcmF3SW5mcmFzdHJ1Y3R1cmUoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlBdENlbGwoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qga2V5ID0gYCR7Y29sfSwke3Jvd31gO1xuICAgIGlmIChrZXkgPT09IHRoaXMubGFzdERyYWdLZXkpIHJldHVybjtcbiAgICB0aGlzLmxhc3REcmFnS2V5ID0ga2V5O1xuICAgIGlmICh0aGlzLnNpbS5hcHBseVRvb2xBdChjb2wsIHJvdykpIHtcbiAgICAgIHRoaXMucmVkcmF3U3RhdGljVGVycmFpbigpO1xuICAgICAgdGhpcy5yZWRyYXdJbmZyYXN0cnVjdHVyZSgpO1xuICAgICAgdGhpcy5vblN0YXRlQ2hhbmdlZD8uKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwb2ludGVyVG9HcmlkKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKTogeyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfSB8IG51bGwge1xuICAgIGNvbnN0IHdvcmxkUHQgPSB0aGlzLmNhbWVyYXMubWFpbi5nZXRXb3JsZFBvaW50KHBvaW50ZXIueCwgcG9pbnRlci55KTtcbiAgICBjb25zdCBjb2wgPSBNYXRoLmZsb29yKHdvcmxkUHQueCAvIFRJTEVfU0laRSk7XG4gICAgY29uc3Qgcm93ID0gTWF0aC5mbG9vcih3b3JsZFB0LnkgLyBUSUxFX1NJWkUpO1xuICAgIGlmICghaXNJbkJvdW5kcyhjb2wsIHJvdykpIHJldHVybiBudWxsO1xuICAgIHJldHVybiB7IGNvbCwgcm93IH07XG4gIH1cblxuICBwcml2YXRlIGZpdENhbWVyYSgpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBpZiAoIWNhbSkgcmV0dXJuO1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gUmVzZXJ2ZSBzYWZlIHZlcnRpY2FsIHJvb20gZm9yIHRvcCBsZWRnZXIgYW5kIGJvdHRvbSB0b29sIGJhclxuICAgIGNvbnN0IHRvcFNhZmUgPSB2aCA8IDUwMCA/IDU0IDogNzQ7XG4gICAgY29uc3QgYm90dG9tU2FmZSA9IHZoIDwgNTAwID8gNzggOiAxMDQ7XG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMjQwLCB2dyAtIDI0KTtcbiAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgxNjAsIHZoIC0gdG9wU2FmZSAtIGJvdHRvbVNhZmUpO1xuXG4gICAgY29uc3Qgem9vbSA9IE1hdGgubWluKGF2YWlsVyAvIFdPUkxEX1dJRFRILCBhdmFpbEggLyBXT1JMRF9IRUlHSFQpO1xuICAgIGNhbS5zZXRab29tKE1hdGgubWF4KDAuMzIsIE1hdGgubWluKDEuNDUsIHpvb20pKSk7XG5cbiAgICAvLyBTaGlmdCBjZW50ZXIgc2xpZ2h0bHkgZG93bndhcmQvdXB3YXJkIHRvIGJhbGFuY2UgdG9wIHZzIGJvdHRvbSBIVUQgYmFyc1xuICAgIGNvbnN0IHZlcnRpY2FsT2Zmc2V0V29ybGQgPSAoKGJvdHRvbVNhZmUgLSB0b3BTYWZlKSAqIDAuNSkgLyBjYW0uem9vbTtcbiAgICBjYW0uY2VudGVyT24oV09STERfV0lEVEggLyAyLCBXT1JMRF9IRUlHSFQgLyAyICsgdmVydGljYWxPZmZzZXRXb3JsZCk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4wNSk7XG4gICAgdGhpcy5hbmltVGltZSArPSBkdDtcblxuICAgIC8vIEdlbnRsZSBNZWRpdGVycmFuZWFuIHNlYSBkcmlmdFxuICAgIHRoaXMuc2VhVGlsZS50aWxlUG9zaXRpb25YICs9IGR0ICogNztcbiAgICB0aGlzLnNlYVRpbGUudGlsZVBvc2l0aW9uWSArPSBkdCAqIDM7XG5cbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIC8vIFJlZHJhdyB0ZXJyYWluICsgaW5mcmFzdHJ1Y3R1cmUgY2xlYW5seVxuICAgIHRoaXMucmVkcmF3U3RhdGljVGVycmFpbigpO1xuICAgIHRoaXMucmVkcmF3SW5mcmFzdHJ1Y3R1cmUoKTtcbiAgICB0aGlzLnJlZHJhd0R5bmFtaWNPdmVybGF5cygpO1xuICAgIHRoaXMuc3luY0VudGl0aWVzKCk7XG4gICAgdGhpcy5yZWRyYXdIb3ZlckN1cnNvcigpO1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWQ/LigpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdTdGF0aWNUZXJyYWluKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnRlcnJhaW5HZng7XG4gICAgZy5jbGVhcigpO1xuXG4gICAgY29uc3Qgc2hvd051bXMgPSB0aGlzLnNpbS5zaG93Q29udG91cnMgfHwgdGhpcy5zaW0uc2VsZWN0ZWRUb29sID09PSAnYXF1ZWR1Y3QnO1xuXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5zaW0udGlsZXNbcl1bY107XG4gICAgICAgIGNvbnN0IHggPSBjICogVElMRV9TSVpFO1xuICAgICAgICBjb25zdCB5ID0gciAqIFRJTEVfU0laRTtcblxuICAgICAgICBpZiAodC5pc1dhdGVyKSB7XG4gICAgICAgICAgLy8gU3VidGxlIGNvYXN0YWwgc2hvYWwgZ2xvdyBpZiBhZGphY2VudCB0byBsYW5kXG4gICAgICAgICAgY29uc3QgdG91Y2hlc0xhbmQgPVxuICAgICAgICAgICAgKHIgPiAwICYmICF0aGlzLnNpbS50aWxlc1tyIC0gMV1bY10uaXNXYXRlcikgfHxcbiAgICAgICAgICAgIChyIDwgR1JJRF9ST1dTIC0gMSAmJiAhdGhpcy5zaW0udGlsZXNbciArIDFdW2NdLmlzV2F0ZXIpIHx8XG4gICAgICAgICAgICAoYyA+IDAgJiYgIXRoaXMuc2ltLnRpbGVzW3JdW2MgLSAxXS5pc1dhdGVyKSB8fFxuICAgICAgICAgICAgKGMgPCBHUklEX0NPTFMgLSAxICYmICF0aGlzLnNpbS50aWxlc1tyXVtjICsgMV0uaXNXYXRlcik7XG4gICAgICAgICAgaWYgKHRvdWNoZXNMYW5kKSB7XG4gICAgICAgICAgICBnLmZpbGxTdHlsZSgweDc0YzZkNCwgMC4yOCk7XG4gICAgICAgICAgICBnLmZpbGxSZWN0KHgsIHksIFRJTEVfU0laRSwgVElMRV9TSVpFKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5lbGV2TGFiZWxzW3JdW2NdLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gQmFzZSBzdW5saXQgZWxldmF0aW9uIGZpbGxcbiAgICAgICAgY29uc3QgZmlsbCA9IEVMRVZBVElPTl9DT0xPUlNbdC5lbGV2YXRpb25dID8/IDB4ZTdkMmE0O1xuICAgICAgICBnLmZpbGxTdHlsZShmaWxsLCAxKTtcbiAgICAgICAgZy5maWxsUmVjdCh4LCB5LCBUSUxFX1NJWkUsIFRJTEVfU0laRSk7XG5cbiAgICAgICAgLy8gU3VidGxlIHNvdXRoZXJuIHNsb3BlIGJldmVsIGZvciBjcmlzcCAyRCBjYXJ0b2dyYXBoaWMgcmVsaWVmXG4gICAgICAgIGNvbnN0IHNoYWRlID0gRUxFVkFUSU9OX1NIQURPV1NbdC5lbGV2YXRpb25dID8/IDB4ZDNiYTg2O1xuICAgICAgICBnLmZpbGxTdHlsZShzaGFkZSwgMC40NSk7XG4gICAgICAgIGcuZmlsbFJlY3QoeCwgeSArIFRJTEVfU0laRSAtIDUsIFRJTEVfU0laRSwgNSk7XG5cbiAgICAgICAgLy8gU3VidGxlIHN1cnZleW9yIGdyaWQgbGluZXNcbiAgICAgICAgZy5saW5lU3R5bGUoMSwgMHg3YzYxM2UsIHNob3dOdW1zID8gMC4yNCA6IDAuMTEpO1xuICAgICAgICBnLnN0cm9rZVJlY3QoeCwgeSwgVElMRV9TSVpFLCBUSUxFX1NJWkUpO1xuXG4gICAgICAgIC8vIENyaXNwIGVsZXZhdGlvbiBjb250b3VyIGJvcmRlcnMgd2hlcmUgbmVpZ2hib3JpbmcgdGlsZSBkaWZmZXJzXG4gICAgICAgIHRoaXMuZHJhd0NvbnRvdXJFZGdlKGcsIHQsIHgsIHkpO1xuXG4gICAgICAgIC8vIFF1YWtlIHRyZW1vciBmbGFzaCBoaWdobGlnaHRcbiAgICAgICAgaWYgKHQucXVha2VGbGFzaCA+IDApIHtcbiAgICAgICAgICBnLmZpbGxTdHlsZSgweGU2Mzk0NiwgTWF0aC5taW4oMC40NSwgdC5xdWFrZUZsYXNoICogMC4zKSk7XG4gICAgICAgICAgZy5maWxsUmVjdCh4LCB5LCBUSUxFX1NJWkUsIFRJTEVfU0laRSk7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBFbGV2YXRpb24gc3VydmV5IG51bWVyYWxzXG4gICAgICAgIGNvbnN0IGxibCA9IHRoaXMuZWxldkxhYmVsc1tyXVtjXTtcbiAgICAgICAgaWYgKHNob3dOdW1zICYmICF0LmNpdHlJZCAmJiAhdC5zcHJpbmdJZCkge1xuICAgICAgICAgIGxibC5zZXRUZXh0KGAke3QuZWxldmF0aW9ufWApO1xuICAgICAgICAgIGxibC5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGxibC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NvbnRvdXJFZGdlKGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgdDogVGlsZURhdGEsIHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgeyBjb2w6IGMsIHJvdzogciwgZWxldmF0aW9uOiBlIH0gPSB0O1xuICAgIGNvbnN0IGNoZWNrczogQXJyYXk8eyBuYzogbnVtYmVyOyBucjogbnVtYmVyOyB4MTogbnVtYmVyOyB5MTogbnVtYmVyOyB4MjogbnVtYmVyOyB5MjogbnVtYmVyIH0+ID0gW1xuICAgICAgeyBuYzogYywgbnI6IHIgLSAxLCB4MTogeCwgeTE6IHksIHgyOiB4ICsgVElMRV9TSVpFLCB5MjogeSB9LFxuICAgICAgeyBuYzogYywgbnI6IHIgKyAxLCB4MTogeCwgeTE6IHkgKyBUSUxFX1NJWkUsIHgyOiB4ICsgVElMRV9TSVpFLCB5MjogeSArIFRJTEVfU0laRSB9LFxuICAgICAgeyBuYzogYyAtIDEsIG5yOiByLCB4MTogeCwgeTE6IHksIHgyOiB4LCB5MjogeSArIFRJTEVfU0laRSB9LFxuICAgICAgeyBuYzogYyArIDEsIG5yOiByLCB4MTogeCArIFRJTEVfU0laRSwgeTE6IHksIHgyOiB4ICsgVElMRV9TSVpFLCB5MjogeSArIFRJTEVfU0laRSB9LFxuICAgIF07XG5cbiAgICBmb3IgKGNvbnN0IGNoIG9mIGNoZWNrcykge1xuICAgICAgY29uc3QgbmIgPSBpc0luQm91bmRzKGNoLm5jLCBjaC5ucikgPyB0aGlzLnNpbS50aWxlc1tjaC5ucl1bY2gubmNdIDogbnVsbDtcbiAgICAgIGlmICghbmIgfHwgbmIuaXNXYXRlcikge1xuICAgICAgICAvLyBDb2FzdGxpbmUgcGFyY2htZW50IHNob3JlIG91dGxpbmVcbiAgICAgICAgZy5saW5lU3R5bGUoMywgMHhmNGU0YmUsIDAuOSk7XG4gICAgICAgIGcubGluZUJldHdlZW4oY2gueDEsIGNoLnkxLCBjaC54MiwgY2gueTIpO1xuICAgICAgICBnLmxpbmVTdHlsZSgxLjUsIDB4NWM0NDI5LCAwLjc1KTtcbiAgICAgICAgZy5saW5lQmV0d2VlbihjaC54MSwgY2gueTEsIGNoLngyLCBjaC55Mik7XG4gICAgICB9IGVsc2UgaWYgKG5iLmVsZXZhdGlvbiA8IGUpIHtcbiAgICAgICAgLy8gQ3Jpc3AgY29udG91ciBsaW5lIG9uIGRvd25oaWxsIHN0ZXBcbiAgICAgICAgZy5saW5lU3R5bGUoMiwgMHg2ZjRlMmEsIDAuNTUpO1xuICAgICAgICBnLmxpbmVCZXR3ZWVuKGNoLngxLCBjaC55MSwgY2gueDIsIGNoLnkyKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd0luZnJhc3RydWN0dXJlKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmluZnJhR2Z4O1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIFBhc3MgMTogUGF2ZWQgU3RvbmUgVHJ1bmsgUm9hZHMgKyBSb21hbiBNaWxlLU1hcmtlcnMgKE1pbGlhcmlhKVxuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMuc2ltLnRpbGVzW3JdW2NdO1xuICAgICAgICBpZiAoIXQuaGFzUm9hZCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IGN4ID0gKGMgKyAwLjUpICogVElMRV9TSVpFO1xuICAgICAgICBjb25zdCBjeSA9IChyICsgMC41KSAqIFRJTEVfU0laRTtcbiAgICAgICAgY29uc3QgaGFsZiA9IFRJTEVfU0laRSAvIDI7XG5cbiAgICAgICAgY29uc3QgblVwID0gciA+IDAgJiYgdGhpcy5zaW0udGlsZXNbciAtIDFdW2NdLmhhc1JvYWQ7XG4gICAgICAgIGNvbnN0IG5Eb3duID0gciA8IEdSSURfUk9XUyAtIDEgJiYgdGhpcy5zaW0udGlsZXNbciArIDFdW2NdLmhhc1JvYWQ7XG4gICAgICAgIGNvbnN0IG5MZWZ0ID0gYyA+IDAgJiYgdGhpcy5zaW0udGlsZXNbcl1bYyAtIDFdLmhhc1JvYWQ7XG4gICAgICAgIGNvbnN0IG5SaWdodCA9IGMgPCBHUklEX0NPTFMgLSAxICYmIHRoaXMuc2ltLnRpbGVzW3JdW2MgKyAxXS5oYXNSb2FkO1xuXG4gICAgICAgIGNvbnN0IGtlcmJDb2xvciA9IHQucm9hZERhbWFnZWQgPyAweDZiMmQyMiA6IDB4NmM1OTQ3O1xuICAgICAgICBjb25zdCBzdG9uZUNvbG9yID0gdC5yb2FkRGFtYWdlZCA/IDB4YTM4NTcxIDogMHhkOGNkYjg7XG5cbiAgICAgICAgLy8gRHJhdyBrZXJiICYgc3RvbmUgcGF2aW5nIHNlZ21lbnRzXG4gICAgICAgIGNvbnN0IGRyYXdTZWcgPSAoeDI6IG51bWJlciwgeTI6IG51bWJlcikgPT4ge1xuICAgICAgICAgIGcubGluZVN0eWxlKDE2LCBrZXJiQ29sb3IsIDEpO1xuICAgICAgICAgIGcubGluZUJldHdlZW4oY3gsIGN5LCB4MiwgeTIpO1xuICAgICAgICAgIGcubGluZVN0eWxlKDExLCBzdG9uZUNvbG9yLCAxKTtcbiAgICAgICAgICBnLmxpbmVCZXR3ZWVuKGN4LCBjeSwgeDIsIHkyKTtcbiAgICAgICAgfTtcblxuICAgICAgICBpZiAoblVwKSBkcmF3U2VnKGN4LCBjeSAtIGhhbGYpO1xuICAgICAgICBpZiAobkRvd24pIGRyYXdTZWcoY3gsIGN5ICsgaGFsZik7XG4gICAgICAgIGlmIChuTGVmdCkgZHJhd1NlZyhjeCAtIGhhbGYsIGN5KTtcbiAgICAgICAgaWYgKG5SaWdodCkgZHJhd1NlZyhjeCArIGhhbGYsIGN5KTtcblxuICAgICAgICAvLyBDZW50ZXIgYmFzYWx0IGh1YlxuICAgICAgICBnLmZpbGxTdHlsZShrZXJiQ29sb3IsIDEpO1xuICAgICAgICBnLmZpbGxDaXJjbGUoY3gsIGN5LCA4KTtcbiAgICAgICAgZy5maWxsU3R5bGUoc3RvbmVDb2xvciwgMSk7XG4gICAgICAgIGcuZmlsbENpcmNsZShjeCwgY3ksIDUuNSk7XG5cbiAgICAgICAgLy8gUm9tYW4gTWlsZS1NYXJrZXIgKE1pbGlhcml1bSkgY29sdW1uIGV2ZXJ5IDNyZCByb2FkIHRpbGVcbiAgICAgICAgaWYgKCF0LmNpdHlJZCAmJiAhdC5yb2FkRGFtYWdlZCAmJiAoYyArIHIpICUgMyA9PT0gMCkge1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4NGEzNzI4LCAwLjM1KTtcbiAgICAgICAgICBnLmZpbGxDaXJjbGUoY3ggKyAxMiwgY3kgKyAxMiwgNC41KTtcbiAgICAgICAgICBnLmZpbGxTdHlsZSgweGY3ZWZlMCwgMSk7XG4gICAgICAgICAgZy5saW5lU3R5bGUoMS4yLCAweDdjNWQzYiwgMSk7XG4gICAgICAgICAgZy5maWxsQ2lyY2xlKGN4ICsgMTEsIGN5ICsgMTEsIDMuOCk7XG4gICAgICAgICAgZy5zdHJva2VDaXJjbGUoY3ggKyAxMSwgY3kgKyAxMSwgMy44KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIENyYWNrZWQgcm9hZCBmaXNzdXJlIHZpc3VhbFxuICAgICAgICBpZiAodC5yb2FkRGFtYWdlZCkge1xuICAgICAgICAgIGcubGluZVN0eWxlKDIuMiwgMHgzYjE1MTAsIDAuOTUpO1xuICAgICAgICAgIGcubGluZUJldHdlZW4oY3ggLSA3LCBjeSAtIDUsIGN4ICsgMSwgY3kgKyAxKTtcbiAgICAgICAgICBnLmxpbmVCZXR3ZWVuKGN4ICsgMSwgY3kgKyAxLCBjeCArIDgsIGN5IC0gNCk7XG4gICAgICAgICAgZy5saW5lQmV0d2VlbihjeCArIDEsIGN5ICsgMSwgY3ggLSAzLCBjeSArIDgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gUGFzcyAyOiBHcmF2aXR5LUZlZCBTdG9uZSBBcXVlZHVjdHMgJiBTd2VlcGluZyBSYWlzZWQgQXJjaGVzXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBjb25zdCB0ID0gdGhpcy5zaW0udGlsZXNbcl1bY107XG4gICAgICAgIGlmICghdC5oYXNBcXVlZHVjdCB8fCB0LnNwcmluZ0lkKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgY3ggPSAoYyArIDAuNSkgKiBUSUxFX1NJWkU7XG4gICAgICAgIGNvbnN0IGN5ID0gKHIgKyAwLjUpICogVElMRV9TSVpFO1xuICAgICAgICBjb25zdCBoYWxmID0gVElMRV9TSVpFIC8gMjtcblxuICAgICAgICBjb25zdCBuVXAgPSByID4gMCAmJiB0aGlzLnNpbS50aWxlc1tyIC0gMV1bY10uaGFzQXF1ZWR1Y3Q7XG4gICAgICAgIGNvbnN0IG5Eb3duID0gciA8IEdSSURfUk9XUyAtIDEgJiYgdGhpcy5zaW0udGlsZXNbciArIDFdW2NdLmhhc0FxdWVkdWN0O1xuICAgICAgICBjb25zdCBuTGVmdCA9IGMgPiAwICYmIHRoaXMuc2ltLnRpbGVzW3JdW2MgLSAxXS5oYXNBcXVlZHVjdDtcbiAgICAgICAgY29uc3QgblJpZ2h0ID0gYyA8IEdSSURfQ09MUyAtIDEgJiYgdGhpcy5zaW0udGlsZXNbcl1bYyArIDFdLmhhc0FxdWVkdWN0O1xuXG4gICAgICAgIC8vIFN3ZWVwaW5nIHN0b25lIGFyY2ggc2hhZG93IHdoZW4gY3Jvc3NpbmcgbG93ZXIgdGVycmFpbiB2YWxsZXlcbiAgICAgICAgaWYgKHQuaXNBcmNoKSB7XG4gICAgICAgICAgZy5maWxsU3R5bGUoMHgyZDFlMTIsIDAuMjUpO1xuICAgICAgICAgIGcuZmlsbFJvdW5kZWRSZWN0KGN4IC0gMTIsIGN5IC0gNiwgMjYsIDIyLCA2KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IG1hc29ucnlCb3JkZXIgPSB0LmFxdWVkdWN0RGFtYWdlZCA/IDB4N2QyOTIyIDogdC5hcXVlZHVjdFN0YWxsZWQgPyAweGI4NWIxYyA6IDB4N2I2NTRjO1xuICAgICAgICBjb25zdCBtYXNvbnJ5VG9wID0gdC5hcXVlZHVjdERhbWFnZWQgPyAweGMwOWI4OCA6IDB4ZjRlYmQ4O1xuICAgICAgICBjb25zdCBjaGFubmVsQ29sb3IgPSB0LmFxdWVkdWN0Rmxvd2luZyA/IDB4MmZhOGNjIDogdC5hcXVlZHVjdFN0YWxsZWQgPyAweGQ5ODIyYiA6IDB4YTM5NTgyO1xuXG4gICAgICAgIGNvbnN0IGRyYXdBcVNlZyA9ICh4MjogbnVtYmVyLCB5MjogbnVtYmVyKSA9PiB7XG4gICAgICAgICAgZy5saW5lU3R5bGUoMTQsIG1hc29ucnlCb3JkZXIsIDEpO1xuICAgICAgICAgIGcubGluZUJldHdlZW4oY3gsIGN5LCB4MiwgeTIpO1xuICAgICAgICAgIGcubGluZVN0eWxlKDEwLCBtYXNvbnJ5VG9wLCAxKTtcbiAgICAgICAgICBnLmxpbmVCZXR3ZWVuKGN4LCBjeSwgeDIsIHkyKTtcbiAgICAgICAgICBnLmxpbmVTdHlsZSg1LCBjaGFubmVsQ29sb3IsIDEpO1xuICAgICAgICAgIGcubGluZUJldHdlZW4oY3gsIGN5LCB4MiwgeTIpO1xuICAgICAgICB9O1xuXG4gICAgICAgIGlmIChuVXApIGRyYXdBcVNlZyhjeCwgY3kgLSBoYWxmKTtcbiAgICAgICAgaWYgKG5Eb3duKSBkcmF3QXFTZWcoY3gsIGN5ICsgaGFsZik7XG4gICAgICAgIGlmIChuTGVmdCkgZHJhd0FxU2VnKGN4IC0gaGFsZiwgY3kpO1xuICAgICAgICBpZiAoblJpZ2h0KSBkcmF3QXFTZWcoY3ggKyBoYWxmLCBjeSk7XG5cbiAgICAgICAgLy8gU3RvbmUgYXJjaCBwaWVyIC8ga2V5c3RvbmVcbiAgICAgICAgZy5maWxsU3R5bGUobWFzb25yeUJvcmRlciwgMSk7XG4gICAgICAgIGcuZmlsbENpcmNsZShjeCwgY3ksIHQuaXNBcmNoID8gOC41IDogNyk7XG4gICAgICAgIGcuZmlsbFN0eWxlKG1hc29ucnlUb3AsIDEpO1xuICAgICAgICBnLmZpbGxDaXJjbGUoY3gsIGN5LCB0LmlzQXJjaCA/IDYgOiA1KTtcbiAgICAgICAgZy5maWxsU3R5bGUoY2hhbm5lbENvbG9yLCAxKTtcbiAgICAgICAgZy5maWxsQ2lyY2xlKGN4LCBjeSwgMyk7XG5cbiAgICAgICAgLy8gQW5pbWF0ZWQgd2F0ZXIgc2hpbW1lciBwdWxzZSBvbiBmbG93aW5nIGFxdWVkdWN0c1xuICAgICAgICBpZiAodC5hcXVlZHVjdEZsb3dpbmcgJiYgIXQuYXF1ZWR1Y3REYW1hZ2VkKSB7XG4gICAgICAgICAgY29uc3QgcHVsc2UgPSAwLjQ1ICsgMC41NSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA1LjIgLSAoYyArIHIpICogMC45KTtcbiAgICAgICAgICBnLmZpbGxTdHlsZSgweGJiZjFmZiwgcHVsc2UgKiAwLjg1KTtcbiAgICAgICAgICBnLmZpbGxDaXJjbGUoY3gsIGN5LCAyLjYpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU2hhdHRlcmVkIGFxdWVkdWN0IGluZGljYXRvclxuICAgICAgICBpZiAodC5hcXVlZHVjdERhbWFnZWQpIHtcbiAgICAgICAgICBnLmxpbmVTdHlsZSgyLjUsIDB4YjMyODI4LCAxKTtcbiAgICAgICAgICBnLmxpbmVCZXR3ZWVuKGN4IC0gOCwgY3kgLSA4LCBjeCArIDgsIGN5ICsgOCk7XG4gICAgICAgICAgZy5saW5lQmV0d2VlbihjeCArIDgsIGN5IC0gOCwgY3ggLSA4LCBjeSArIDgpO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gU3RhbGxlZCB1cGhpbGwgd2FybmluZyB0cmlhbmdsZVxuICAgICAgICBpZiAodC5hcXVlZHVjdFN0YWxsZWQgJiYgIXQuYXF1ZWR1Y3REYW1hZ2VkKSB7XG4gICAgICAgICAgY29uc3QgYmxpbmsgPSAwLjU1ICsgMC40NSAqIE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiA2LjUpO1xuICAgICAgICAgIGcuZmlsbFN0eWxlKDB4ZTg1ZDA0LCBibGluayk7XG4gICAgICAgICAgZy5maWxsVHJpYW5nbGUoY3gsIGN5IC0gMTMsIGN4IC0gOCwgY3kgLSAyLCBjeCArIDgsIGN5IC0gMik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd0R5bmFtaWNPdmVybGF5cygpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5keW5hbWljR2Z4O1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIENpdHkgZGllZ2V0aWMgd2F0ZXIsIGdyYWluLCBhbmQgdW5yZXN0IGJhcnMgYWJvdmUgZWFjaCBjaXR5XG4gICAgZm9yIChjb25zdCBjaXR5IG9mIHRoaXMuc2ltLmNpdGllcykge1xuICAgICAgdGhpcy5kcmF3Q2l0eUdhdWdlcyhnLCBjaXR5KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdDaXR5R2F1Z2VzKGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgY2l0eTogQ2l0eURhdGEpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IChjaXR5LmNvbCArIDAuNSkgKiBUSUxFX1NJWkU7XG4gICAgY29uc3QgY3kgPSAoY2l0eS5yb3cgKyAwLjUpICogVElMRV9TSVpFO1xuICAgIGNvbnN0IGJhclcgPSA0MjtcbiAgICBjb25zdCBieCA9IGN4IC0gYmFyVyAvIDI7XG4gICAgY29uc3QgYnkgPSBjeSAtIFRJTEVfU0laRSAqIDAuNjQ7XG5cbiAgICAvLyBCYWNraW5nIHBsYXRlXG4gICAgZy5maWxsU3R5bGUoMHgyODFiMTIsIDAuODQpO1xuICAgIGcuZmlsbFJvdW5kZWRSZWN0KGJ4IC0gMywgYnkgLSAzLCBiYXJXICsgNiwgY2l0eS51bnJlc3QgPiA4ID8gMTcgOiAxMiwgMyk7XG5cbiAgICAvLyBXYXRlciBiYXIgKEF6dXJlKVxuICAgIGcuZmlsbFN0eWxlKDB4MWYzYjRkLCAxKTtcbiAgICBnLmZpbGxSZWN0KGJ4LCBieSwgYmFyVywgNCk7XG4gICAgZy5maWxsU3R5bGUoY2l0eS5oYXNXYXRlciA/IDB4MzhiZGY4IDogMHg3ZGQzZmMsIDEpO1xuICAgIGcuZmlsbFJlY3QoYngsIGJ5LCAoYmFyVyAqIGNpdHkud2F0ZXJMZXZlbCkgLyAxMDAsIDQpO1xuXG4gICAgLy8gR3JhaW4gYmFyIChXYXJtIEdvbGQpXG4gICAgZy5maWxsU3R5bGUoMHg0YTM4MTgsIDEpO1xuICAgIGcuZmlsbFJlY3QoYngsIGJ5ICsgNSwgYmFyVywgNCk7XG4gICAgZy5maWxsU3R5bGUoY2l0eS5ncmFpbkxldmVsIDwgMjYgPyAweGY5NzMxNiA6IDB4ZmFjYzE1LCAxKTtcbiAgICBnLmZpbGxSZWN0KGJ4LCBieSArIDUsIChiYXJXICogY2l0eS5ncmFpbkxldmVsKSAvIDEwMCwgNCk7XG5cbiAgICAvLyBVbnJlc3QgYmFyIChDcmltc29uKSBpZiByaXNpbmdcbiAgICBpZiAoY2l0eS51bnJlc3QgPiA4KSB7XG4gICAgICBnLmZpbGxTdHlsZSgweDQ1MTIxMiwgMSk7XG4gICAgICBnLmZpbGxSZWN0KGJ4LCBieSArIDEwLCBiYXJXLCA0KTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZWY0NDQ0LCAxKTtcbiAgICAgIGcuZmlsbFJlY3QoYngsIGJ5ICsgMTAsIChiYXJXICogY2l0eS51bnJlc3QpIC8gMTAwLCA0KTtcbiAgICB9XG5cbiAgICAvLyBSaW90IHB1bHNpbmcgY3JpbXNvbiByaW5nIGFyb3VuZCBjaXR5XG4gICAgaWYgKGNpdHkucmlvdGluZykge1xuICAgICAgY29uc3QgcHVsc2UgPSAwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmFuaW1UaW1lICogOCk7XG4gICAgICBnLmxpbmVTdHlsZSgzLjUsIDB4ZWYyMzNjLCAwLjU1ICsgcHVsc2UgKiAwLjQ1KTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgVElMRV9TSVpFICogKDAuNTggKyBwdWxzZSAqIDAuMDgpKTtcbiAgICB9IGVsc2UgaWYgKGNpdHkuaGFzV2F0ZXIgJiYgY2l0eS5yb2FkQ29ubmVjdGVkVG9Sb21lKSB7XG4gICAgICAvLyBTdWJ0bGUgZ29sZGVuIFBheCBSb21hbmEgbGF1cmVsIGhhbG8gZm9yIGZ1bGx5IHN1cHBsaWVkIGNpdGllc1xuICAgICAgZy5saW5lU3R5bGUoMiwgMHhlYWI4NGQsIDAuNjUpO1xuICAgICAgZy5zdHJva2VDaXJjbGUoY3gsIGN5LCBUSUxFX1NJWkUgKiAwLjU3KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNFbnRpdGllcygpOiB2b2lkIHtcbiAgICAvLyAxLiBTeW5jIFRyYWRlICYgR3JhaW4gQ2FydHNcbiAgICBjb25zdCBhY3RpdmVDYXJ0SWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCBjYXJ0IG9mIHRoaXMuc2ltLmNhcnRzKSB7XG4gICAgICBhY3RpdmVDYXJ0SWRzLmFkZChjYXJ0LmlkKTtcbiAgICAgIGxldCBzcHJpdGUgPSB0aGlzLmNhcnRTcHJpdGVzLmdldChjYXJ0LmlkKTtcbiAgICAgIGlmICghc3ByaXRlKSB7XG4gICAgICAgIHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKDAsIDAsICdjYXJ0X3RyYWRlJylcbiAgICAgICAgICAuc2V0RGlzcGxheVNpemUoMzQsIDI0KVxuICAgICAgICAgIC5zZXREZXB0aCgxMyk7XG4gICAgICAgIGlmIChjYXJ0LmtpbmQgPT09ICdncmFpbicpIHtcbiAgICAgICAgICBzcHJpdGUuc2V0VGludCgweGZmZTk5OSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5jYXJ0U3ByaXRlcy5zZXQoY2FydC5pZCwgc3ByaXRlKTtcbiAgICAgIH1cbiAgICAgIHNwcml0ZS5zZXRQb3NpdGlvbigoY2FydC54ICsgMC41KSAqIFRJTEVfU0laRSwgKGNhcnQueSArIDAuNSkgKiBUSUxFX1NJWkUpO1xuICAgICAgc3ByaXRlLnNldFJvdGF0aW9uKGNhcnQuYW5nbGUpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByaXRlXSBvZiB0aGlzLmNhcnRTcHJpdGVzLmVudHJpZXMoKSkge1xuICAgICAgaWYgKCFhY3RpdmVDYXJ0SWRzLmhhcyhpZCkpIHtcbiAgICAgICAgc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jYXJ0U3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIFN5bmMgQXV4aWxpYXJ5IEd1YXJkc1xuICAgIGNvbnN0IGFjdGl2ZUd1YXJkSWRzID0gbmV3IFNldDxudW1iZXI+KCk7XG4gICAgZm9yIChjb25zdCBndWFyZCBvZiB0aGlzLnNpbS5ndWFyZHMpIHtcbiAgICAgIGFjdGl2ZUd1YXJkSWRzLmFkZChndWFyZC5pZCk7XG4gICAgICBsZXQgc3ByaXRlID0gdGhpcy5ndWFyZFNwcml0ZXMuZ2V0KGd1YXJkLmlkKTtcbiAgICAgIGlmICghc3ByaXRlKSB7XG4gICAgICAgIHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgICAgLmltYWdlKDAsIDAsICdndWFyZF91bml0JylcbiAgICAgICAgICAuc2V0RGlzcGxheVNpemUoMzAsIDMwKVxuICAgICAgICAgIC5zZXREZXB0aCgxNCk7XG4gICAgICAgIHRoaXMuZ3VhcmRTcHJpdGVzLnNldChndWFyZC5pZCwgc3ByaXRlKTtcbiAgICAgIH1cbiAgICAgIHNwcml0ZS5zZXRQb3NpdGlvbigoZ3VhcmQueCArIDAuNSkgKiBUSUxFX1NJWkUsIChndWFyZC55ICsgMC41KSAqIFRJTEVfU0laRSk7XG4gICAgICBzcHJpdGUuc2V0Um90YXRpb24oZ3VhcmQuYW5nbGUpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByaXRlXSBvZiB0aGlzLmd1YXJkU3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlR3VhcmRJZHMuaGFzKGlkKSkge1xuICAgICAgICBzcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmd1YXJkU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDMuIFN5bmMgRmxvYXRpbmcgTm90aWNlc1xuICAgIGNvbnN0IGFjdGl2ZU5vdGljZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgbiBvZiB0aGlzLnNpbS5ub3RpY2VzKSB7XG4gICAgICBhY3RpdmVOb3RpY2VJZHMuYWRkKG4uaWQpO1xuICAgICAgbGV0IHR4dCA9IHRoaXMubm90aWNlVGV4dHMuZ2V0KG4uaWQpO1xuICAgICAgaWYgKCF0eHQpIHtcbiAgICAgICAgdHh0ID0gdGhpcy5hZGRcbiAgICAgICAgICAudGV4dCgobi5jb2wgKyAwLjUpICogVElMRV9TSVpFLCAobi5yb3cgKyAwLjI1KSAqIFRJTEVfU0laRSwgbi50ZXh0LCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiBuLmNvbG9yLFxuICAgICAgICAgICAgc3Ryb2tlOiAnIzI0MTYwYycsXG4gICAgICAgICAgICBzdHJva2VUaGlja25lc3M6IDQsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoMjApO1xuICAgICAgICB0aGlzLm5vdGljZVRleHRzLnNldChuLmlkLCB0eHQpO1xuICAgICAgfVxuICAgICAgY29uc3QgcHJvZ3Jlc3MgPSBuLmFnZSAvIG4uZHVyYXRpb247XG4gICAgICB0eHQuc2V0WSgobi5yb3cgKyAwLjI1KSAqIFRJTEVfU0laRSAtIHByb2dyZXNzICogMjYpO1xuICAgICAgdHh0LnNldEFscGhhKE1hdGgubWF4KDAsIDEgLSBwcm9ncmVzcyAqIHByb2dyZXNzKSk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgW2lkLCB0eHRdIG9mIHRoaXMubm90aWNlVGV4dHMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZU5vdGljZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHR4dC5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMubm90aWNlVGV4dHMuZGVsZXRlKGlkKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd0hvdmVyQ3Vyc29yKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLmhvdmVyR2Z4O1xuICAgIGcuY2xlYXIoKTtcbiAgICBpZiAoIXRoaXMuaG92ZXJUaWxlIHx8IHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2ltLnBhdXNlZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgeyBjb2wsIHJvdyB9ID0gdGhpcy5ob3ZlclRpbGU7XG4gICAgY29uc3QgeCA9IGNvbCAqIFRJTEVfU0laRTtcbiAgICBjb25zdCB5ID0gcm93ICogVElMRV9TSVpFO1xuICAgIGNvbnN0IHRvb2xDb2xvcjogUmVjb3JkPHN0cmluZywgbnVtYmVyPiA9IHtcbiAgICAgIHJvYWQ6IDB4ZjRlNGJlLFxuICAgICAgYXF1ZWR1Y3Q6IDB4MzhiZGY4LFxuICAgICAgcmVwYWlyOiAweDg2ZWZhYyxcbiAgICAgIGdyYWluOiAweGZhY2MxNSxcbiAgICAgIGd1YXJkczogMHhmODcxNzEsXG4gICAgfTtcblxuICAgIGcubGluZVN0eWxlKDMsIHRvb2xDb2xvclt0aGlzLnNpbS5zZWxlY3RlZFRvb2xdID8/IDB4ZmZmZmZmLCAwLjk1KTtcbiAgICBnLnN0cm9rZVJlY3QoeCArIDIsIHkgKyAyLCBUSUxFX1NJWkUgLSA0LCBUSUxFX1NJWkUgLSA0KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENpdHlEYXRhLCBHcmlkQ29vcmQsIFNwcmluZ0RhdGEsIFRpbGVEYXRhIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBHUklEX0NPTFMgPSAyMDtcbmV4cG9ydCBjb25zdCBHUklEX1JPV1MgPSAxMjtcbmV4cG9ydCBjb25zdCBUSUxFX1NJWkUgPSA1NjtcbmV4cG9ydCBjb25zdCBXT1JMRF9XSURUSCA9IEdSSURfQ09MUyAqIFRJTEVfU0laRTtcbmV4cG9ydCBjb25zdCBXT1JMRF9IRUlHSFQgPSBHUklEX1JPV1MgKiBUSUxFX1NJWkU7XG5cbi8vIEVsZXZhdGlvbiBtYXAgKDAgPSBNZWRpdGVycmFuZWFuL0F0bGFudGljIFNlYSwgMSA9IENvYXN0YWwgUGxhaW4sIDIgPSBPbGl2ZSBIaWxscyxcbi8vIDMgPSBIaWdobGFuZCBQbGF0ZWF1LCA0ID0gTW91bnRhaW4gRm9vdGhpbGxzLCA1ID0gQWxwaW5lIFBlYWspXG4vLyBTcGFucyBCcml0YWluIChOVykgLT4gR2F1bCAtPiBJdGFsaWEgKFJvbWEpIC0+IEdyZWVjZSAoQXRoZW5hZSkgLT4gU3lyaWEgKEFudGlvY2hpYSlcbmNvbnN0IEJBU0VfRUxFVkFUSU9OOiBudW1iZXJbXVtdID0gW1xuICBbMCwgMCwgMiwgMywgMiwgMCwgMCwgMiwgMywgNCwgNCwgMywgMiwgMywgNCwgMywgMiwgMywgMywgMl0sXG4gIFswLCAxLCAyLCA0LCAyLCAxLCAzLCA0LCA0LCAzLCAzLCAyLCAyLCAzLCAzLCAyLCAyLCAzLCA0LCAzXSxcbiAgWzAsIDEsIDEsIDIsIDIsIDIsIDUsIDQsIDMsIDIsIDMsIDIsIDEsIDIsIDMsIDIsIDEsIDIsIDMsIDJdLFxuICBbMCwgMCwgMSwgMSwgMiwgMywgMywgMywgMiwgMiwgNCwgMywgMiwgMiwgMywgMiwgMSwgMiwgMywgMl0sXG4gIFswLCAwLCAwLCAxLCAyLCAyLCAyLCAyLCAyLCAyLCAzLCAyLCAxLCAyLCA1LCAzLCAyLCAzLCAzLCAyXSxcbiAgWzAsIDAsIDAsIDEsIDEsIDEsIDEsIDIsIDIsIDIsIDIsIDEsIDEsIDIsIDMsIDIsIDIsIDQsIDMsIDJdLFxuICBbMCwgMCwgMCwgMCwgMSwgMSwgMCwgMCwgMSwgMSwgMiwgMSwgMCwgMSwgMiwgMiwgMiwgMywgMiwgMl0sXG4gIFswLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAxLCAxLCAwLCAwLCAxLCAyLCAxLCAxLCAyLCAyLCAyXSxcbiAgWzAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDEsIDAsIDAsIDEsIDEsIDAsIDEsIDIsIDMsIDJdLFxuICBbMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMCwgMSwgMiwgMiwgMl0sXG4gIFswLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAwLCAxLCAyLCAyXSxcbiAgWzAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDAsIDEsIDFdLFxuXTtcblxuZXhwb3J0IGNvbnN0IElOSVRJQUxfQ0lUSUVTOiBBcnJheTxPbWl0PENpdHlEYXRhLCAnaGFzV2F0ZXInIHwgJ3JvYWRDb25uZWN0ZWRUb1JvbWUnIHwgJ3dhdGVyTGV2ZWwnIHwgJ2dyYWluTGV2ZWwnIHwgJ3VucmVzdCcgfCAncmlvdGluZycgfCAndHJhZGVDb29sZG93bic+PiA9IFtcbiAgeyBpZDogJ2xvbmRpbml1bScsIG5hbWU6ICdMb25kaW5pdW0nLCBwcm92aW5jZTogJ0JyaXRhbm5pYScsIGNvbDogMiwgcm93OiAyLCBpc0NhcGl0YWw6IGZhbHNlIH0sXG4gIHsgaWQ6ICdsdWdkdW51bScsIG5hbWU6ICdMdWdkdW51bScsIHByb3ZpbmNlOiAnR2FsbGlhJywgY29sOiA1LCByb3c6IDQsIGlzQ2FwaXRhbDogZmFsc2UgfSxcbiAgeyBpZDogJ3JvbWEnLCBuYW1lOiAnUm9tYScsIHByb3ZpbmNlOiAnSXRhbGlhJywgY29sOiA5LCByb3c6IDYsIGlzQ2FwaXRhbDogdHJ1ZSB9LFxuICB7IGlkOiAnYXRoZW5hZScsIG5hbWU6ICdBdGhlbmFlJywgcHJvdmluY2U6ICdBY2hhZWEnLCBjb2w6IDEzLCByb3c6IDcsIGlzQ2FwaXRhbDogZmFsc2UgfSxcbiAgeyBpZDogJ2FudGlvY2hpYScsIG5hbWU6ICdBbnRpb2NoaWEnLCBwcm92aW5jZTogJ1N5cmlhJywgY29sOiAxNywgcm93OiA5LCBpc0NhcGl0YWw6IGZhbHNlIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgSU5JVElBTF9TUFJJTkdTOiBTcHJpbmdEYXRhW10gPSBbXG4gIHsgaWQ6ICdzcHJpbmdfYnJpdCcsIG5hbWU6ICdQZW5uaW5lIFNwcmluZycsIGNvbDogMywgcm93OiAxIH0sXG4gIHsgaWQ6ICdzcHJpbmdfYWxwcycsIG5hbWU6ICdBbHBpbmUgU3ByaW5nJywgY29sOiA2LCByb3c6IDIgfSxcbiAgeyBpZDogJ3NwcmluZ19hcGVubmluZScsIG5hbWU6ICdBcGVubmluZSBTcHJpbmcnLCBjb2w6IDEwLCByb3c6IDMgfSxcbiAgeyBpZDogJ3NwcmluZ19vbHltcHVzJywgbmFtZTogJ09seW1wdXMgU3ByaW5nJywgY29sOiAxNCwgcm93OiA0IH0sXG4gIHsgaWQ6ICdzcHJpbmdfdGF1cnVzJywgbmFtZTogJ1RhdXJ1cyBTcHJpbmcnLCBjb2w6IDE3LCByb3c6IDUgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsR3JpZCgpOiB7IHRpbGVzOiBUaWxlRGF0YVtdW107IGNpdGllczogQ2l0eURhdGFbXTsgc3ByaW5nczogU3ByaW5nRGF0YVtdIH0ge1xuICBjb25zdCB0aWxlczogVGlsZURhdGFbXVtdID0gW107XG4gIGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IEdSSURfUk9XUzsgcm93KyspIHtcbiAgICBjb25zdCByb3dBcnI6IFRpbGVEYXRhW10gPSBbXTtcbiAgICBmb3IgKGxldCBjb2wgPSAwOyBjb2wgPCBHUklEX0NPTFM7IGNvbCsrKSB7XG4gICAgICBjb25zdCBlbGV2ID0gQkFTRV9FTEVWQVRJT05bcm93XVtjb2xdO1xuICAgICAgcm93QXJyLnB1c2goe1xuICAgICAgICBjb2wsXG4gICAgICAgIHJvdyxcbiAgICAgICAgZWxldmF0aW9uOiBlbGV2LFxuICAgICAgICBpc1dhdGVyOiBlbGV2ID09PSAwLFxuICAgICAgICBoYXNSb2FkOiBmYWxzZSxcbiAgICAgICAgcm9hZERhbWFnZWQ6IGZhbHNlLFxuICAgICAgICByb2FkV2VhcjogMCxcbiAgICAgICAgaGFzQXF1ZWR1Y3Q6IGZhbHNlLFxuICAgICAgICBhcXVlZHVjdERhbWFnZWQ6IGZhbHNlLFxuICAgICAgICBhcXVlZHVjdEZsb3dpbmc6IGZhbHNlLFxuICAgICAgICBhcXVlZHVjdFN0YWxsZWQ6IGZhbHNlLFxuICAgICAgICBhcXVlZHVjdEhlYWQ6IDAsXG4gICAgICAgIGlzQXJjaDogZmFsc2UsXG4gICAgICAgIGNpdHlJZDogbnVsbCxcbiAgICAgICAgc3ByaW5nSWQ6IG51bGwsXG4gICAgICAgIHF1YWtlRmxhc2g6IDAsXG4gICAgICB9KTtcbiAgICB9XG4gICAgdGlsZXMucHVzaChyb3dBcnIpO1xuICB9XG5cbiAgY29uc3QgY2l0aWVzOiBDaXR5RGF0YVtdID0gSU5JVElBTF9DSVRJRVMubWFwKChjKSA9PiAoe1xuICAgIC4uLmMsXG4gICAgaGFzV2F0ZXI6IGZhbHNlLFxuICAgIHJvYWRDb25uZWN0ZWRUb1JvbWU6IGMuaXNDYXBpdGFsLFxuICAgIHdhdGVyTGV2ZWw6IGMuaXNDYXBpdGFsID8gOTIgOiA2NixcbiAgICBncmFpbkxldmVsOiBjLmlzQ2FwaXRhbCA/IDkyIDogNjgsXG4gICAgdW5yZXN0OiAwLFxuICAgIHJpb3Rpbmc6IGZhbHNlLFxuICAgIHRyYWRlQ29vbGRvd246IGMuaXNDYXBpdGFsID8gMyA6IDQgKyAoYy5jb2wgJSA0KSxcbiAgfSkpO1xuXG4gIGZvciAoY29uc3QgY2l0eSBvZiBjaXRpZXMpIHtcbiAgICBjb25zdCB0ID0gdGlsZXNbY2l0eS5yb3ddW2NpdHkuY29sXTtcbiAgICB0LmNpdHlJZCA9IGNpdHkuaWQ7XG4gICAgdC5oYXNSb2FkID0gdHJ1ZTtcbiAgfVxuXG4gIGNvbnN0IHNwcmluZ3M6IFNwcmluZ0RhdGFbXSA9IElOSVRJQUxfU1BSSU5HUy5tYXAoKHMpID0+ICh7IC4uLnMgfSkpO1xuICBmb3IgKGNvbnN0IHNwcmluZyBvZiBzcHJpbmdzKSB7XG4gICAgY29uc3QgdCA9IHRpbGVzW3NwcmluZy5yb3ddW3NwcmluZy5jb2xdO1xuICAgIHQuc3ByaW5nSWQgPSBzcHJpbmcuaWQ7XG4gICAgdC5oYXNBcXVlZHVjdCA9IHRydWU7XG4gICAgdC5hcXVlZHVjdEZsb3dpbmcgPSB0cnVlO1xuICAgIHQuYXF1ZWR1Y3RIZWFkID0gdC5lbGV2YXRpb247XG4gIH1cblxuICAvLyBTdGFydGVyIFJvbWFuIGVuZ2luZWVyaW5nIHdvcmtzOlxuICAvLyAxKSBBcXVhIEFwcGlhIGZlZWRpbmcgUm9tYSBmcm9tIHRoZSBBcGVubmluZSBTcHJpbmcgc28gdGhlIHBsYXllciBzZWVzIGxpdmUgZmxvd2luZyBhcXVlZHVjdCBhcmNoZXMgaW1tZWRpYXRlbHkhXG4gIGNvbnN0IHN0YXJ0ZXJBcXVlZHVjdDogR3JpZENvb3JkW10gPSBbXG4gICAgeyBjb2w6IDEwLCByb3c6IDQgfSxcbiAgICB7IGNvbDogMTAsIHJvdzogNSB9LFxuICAgIHsgY29sOiA5LCByb3c6IDUgfSxcbiAgXTtcbiAgZm9yIChjb25zdCBwIG9mIHN0YXJ0ZXJBcXVlZHVjdCkge1xuICAgIHRpbGVzW3Aucm93XVtwLmNvbF0uaGFzQXF1ZWR1Y3QgPSB0cnVlO1xuICB9XG5cbiAgLy8gMikgSW5pdGlhbCBWaWEgQXBwaWEgLyBWaWEgRmxhbWluaWEgcm9hZCBsaW5raW5nIFJvbWEgcGFydHdheSB0b3dhcmQgTHVnZHVudW1cbiAgY29uc3Qgc3RhcnRlclJvYWQ6IEdyaWRDb29yZFtdID0gW1xuICAgIHsgY29sOiA4LCByb3c6IDYgfSxcbiAgICB7IGNvbDogOCwgcm93OiA1IH0sXG4gICAgeyBjb2w6IDcsIHJvdzogNSB9LFxuICAgIHsgY29sOiA2LCByb3c6IDUgfSxcbiAgICB7IGNvbDogNiwgcm93OiA0IH0sXG4gIF07XG4gIGZvciAoY29uc3QgcCBvZiBzdGFydGVyUm9hZCkge1xuICAgIHRpbGVzW3Aucm93XVtwLmNvbF0uaGFzUm9hZCA9IHRydWU7XG4gIH1cblxuICByZXR1cm4geyB0aWxlcywgY2l0aWVzLCBzcHJpbmdzIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0luQm91bmRzKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IGJvb2xlYW4ge1xuICByZXR1cm4gY29sID49IDAgJiYgY29sIDwgR1JJRF9DT0xTICYmIHJvdyA+PSAwICYmIHJvdyA8IEdSSURfUk9XUztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldE5laWdoYm9ycyhjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiBHcmlkQ29vcmRbXSB7XG4gIGNvbnN0IGRpcnMgPSBbXG4gICAgeyBjb2w6IGNvbCArIDEsIHJvdyB9LFxuICAgIHsgY29sOiBjb2wgLSAxLCByb3cgfSxcbiAgICB7IGNvbCwgcm93OiByb3cgKyAxIH0sXG4gICAgeyBjb2wsIHJvdzogcm93IC0gMSB9LFxuICBdO1xuICByZXR1cm4gZGlycy5maWx0ZXIoKGQpID0+IGlzSW5Cb3VuZHMoZC5jb2wsIGQucm93KSk7XG59XG5cbi8vIFdlaWdodGVkIEEqIHBhdGhmaW5kZXIgZm9yIHRyYWRlIGNhcnRzICYgYXV4aWxpYXJ5IGd1YXJkc1xuZXhwb3J0IGZ1bmN0aW9uIGZpbmRQYXRoKFxuICB0aWxlczogVGlsZURhdGFbXVtdLFxuICBzdGFydDogR3JpZENvb3JkLFxuICBnb2FsOiBHcmlkQ29vcmQsXG4gIHByZWZlclBhdmVkOiBib29sZWFuXG4pOiBHcmlkQ29vcmRbXSB8IG51bGwge1xuICBjb25zdCBrZXkgPSAoYzogbnVtYmVyLCByOiBudW1iZXIpID0+IHIgKiBHUklEX0NPTFMgKyBjO1xuICBjb25zdCBvcGVuOiBBcnJheTx7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlcjsgZjogbnVtYmVyOyBnOiBudW1iZXIgfT4gPSBbXG4gICAgeyBjb2w6IHN0YXJ0LmNvbCwgcm93OiBzdGFydC5yb3csIGY6IDAsIGc6IDAgfSxcbiAgXTtcbiAgY29uc3QgY2FtZUZyb20gPSBuZXcgTWFwPG51bWJlciwgR3JpZENvb3JkPigpO1xuICBjb25zdCBnU2NvcmUgPSBuZXcgTWFwPG51bWJlciwgbnVtYmVyPigpO1xuICBnU2NvcmUuc2V0KGtleShzdGFydC5jb2wsIHN0YXJ0LnJvdyksIDApO1xuXG4gIHdoaWxlIChvcGVuLmxlbmd0aCA+IDApIHtcbiAgICBsZXQgYmVzdElkeCA9IDA7XG4gICAgZm9yIChsZXQgaSA9IDE7IGkgPCBvcGVuLmxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAob3BlbltpXS5mIDwgb3BlbltiZXN0SWR4XS5mKSBiZXN0SWR4ID0gaTtcbiAgICB9XG4gICAgY29uc3QgY3VycmVudCA9IG9wZW4uc3BsaWNlKGJlc3RJZHgsIDEpWzBdO1xuICAgIGlmIChjdXJyZW50LmNvbCA9PT0gZ29hbC5jb2wgJiYgY3VycmVudC5yb3cgPT09IGdvYWwucm93KSB7XG4gICAgICBjb25zdCBwYXRoOiBHcmlkQ29vcmRbXSA9IFtdO1xuICAgICAgbGV0IGN1cjogR3JpZENvb3JkIHwgdW5kZWZpbmVkID0geyBjb2w6IGN1cnJlbnQuY29sLCByb3c6IGN1cnJlbnQucm93IH07XG4gICAgICB3aGlsZSAoY3VyKSB7XG4gICAgICAgIHBhdGgucHVzaChjdXIpO1xuICAgICAgICBjdXIgPSBjYW1lRnJvbS5nZXQoa2V5KGN1ci5jb2wsIGN1ci5yb3cpKTtcbiAgICAgIH1cbiAgICAgIHBhdGgucmV2ZXJzZSgpO1xuICAgICAgcmV0dXJuIHBhdGg7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBuYiBvZiBnZXROZWlnaGJvcnMoY3VycmVudC5jb2wsIGN1cnJlbnQucm93KSkge1xuICAgICAgY29uc3QgdGlsZSA9IHRpbGVzW25iLnJvd11bbmIuY29sXTtcbiAgICAgIC8vIENhbiBvbmx5IGNyb3NzIHdhdGVyIGlmIGEgc3RvbmUgY2F1c2V3YXkgcm9hZCBpcyBwYXZlZCB0aGVyZVxuICAgICAgaWYgKHRpbGUuaXNXYXRlciAmJiAhdGlsZS5oYXNSb2FkKSBjb250aW51ZTtcblxuICAgICAgbGV0IHN0ZXBDb3N0ID0gNS41OyAvLyB1bnBhdmVkIGZyb250aWVyIGxhbmRcbiAgICAgIGlmICh0aWxlLmhhc1JvYWQpIHtcbiAgICAgICAgaWYgKHRpbGUucm9hZERhbWFnZWQpIHtcbiAgICAgICAgICBzdGVwQ29zdCA9IHByZWZlclBhdmVkID8gNC4yIDogMy4wO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHN0ZXBDb3N0ID0gMS4wOyAvLyBzbW9vdGggUm9tYW4gdHJ1bmsgcm9hZFxuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBzdGVlcGVyIHRlcnJhaW4gc2xvd3MgdW5wYXZlZCBjYXJ0cyBmdXJ0aGVyXG4gICAgICAgIHN0ZXBDb3N0ICs9IHRpbGUuZWxldmF0aW9uICogMC41O1xuICAgICAgfVxuXG4gICAgICBjb25zdCBjdXJLZXkgPSBrZXkoY3VycmVudC5jb2wsIGN1cnJlbnQucm93KTtcbiAgICAgIGNvbnN0IG5iS2V5ID0ga2V5KG5iLmNvbCwgbmIucm93KTtcbiAgICAgIGNvbnN0IHRlbnRhdGl2ZUcgPSAoZ1Njb3JlLmdldChjdXJLZXkpID8/IEluZmluaXR5KSArIHN0ZXBDb3N0O1xuICAgICAgaWYgKHRlbnRhdGl2ZUcgPCAoZ1Njb3JlLmdldChuYktleSkgPz8gSW5maW5pdHkpKSB7XG4gICAgICAgIGNhbWVGcm9tLnNldChuYktleSwgeyBjb2w6IGN1cnJlbnQuY29sLCByb3c6IGN1cnJlbnQucm93IH0pO1xuICAgICAgICBnU2NvcmUuc2V0KG5iS2V5LCB0ZW50YXRpdmVHKTtcbiAgICAgICAgY29uc3QgaCA9IE1hdGguYWJzKG5iLmNvbCAtIGdvYWwuY29sKSArIE1hdGguYWJzKG5iLnJvdyAtIGdvYWwucm93KTtcbiAgICAgICAgb3Blbi5wdXNoKHsgY29sOiBuYi5jb2wsIHJvdzogbmIucm93LCBnOiB0ZW50YXRpdmVHLCBmOiB0ZW50YXRpdmVHICsgaCB9KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1BhdmVkQ29ubmVjdGVkKHRpbGVzOiBUaWxlRGF0YVtdW10sIHN0YXJ0OiBHcmlkQ29vcmQsIGdvYWw6IEdyaWRDb29yZCk6IGJvb2xlYW4ge1xuICBjb25zdCB2aXNpdGVkID0gbmV3IFNldDxudW1iZXI+KCk7XG4gIGNvbnN0IHF1ZXVlOiBHcmlkQ29vcmRbXSA9IFtzdGFydF07XG4gIHZpc2l0ZWQuYWRkKHN0YXJ0LnJvdyAqIEdSSURfQ09MUyArIHN0YXJ0LmNvbCk7XG5cbiAgd2hpbGUgKHF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICBjb25zdCBjdXIgPSBxdWV1ZS5zaGlmdCgpITtcbiAgICBpZiAoY3VyLmNvbCA9PT0gZ29hbC5jb2wgJiYgY3VyLnJvdyA9PT0gZ29hbC5yb3cpIHJldHVybiB0cnVlO1xuICAgIGZvciAoY29uc3QgbmIgb2YgZ2V0TmVpZ2hib3JzKGN1ci5jb2wsIGN1ci5yb3cpKSB7XG4gICAgICBjb25zdCBpZCA9IG5iLnJvdyAqIEdSSURfQ09MUyArIG5iLmNvbDtcbiAgICAgIGlmICh2aXNpdGVkLmhhcyhpZCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgdCA9IHRpbGVzW25iLnJvd11bbmIuY29sXTtcbiAgICAgIGlmICh0Lmhhc1JvYWQgJiYgIXQucm9hZERhbWFnZWQpIHtcbiAgICAgICAgdmlzaXRlZC5hZGQoaWQpO1xuICAgICAgICBxdWV1ZS5wdXNoKG5iKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuIiwgImltcG9ydCB7XG4gIGNyZWF0ZUluaXRpYWxHcmlkLFxuICBmaW5kUGF0aCxcbiAgZ2V0TmVpZ2hib3JzLFxuICBHUklEX0NPTFMsXG4gIEdSSURfUk9XUyxcbiAgaXNJbkJvdW5kcyxcbiAgaXNQYXZlZENvbm5lY3RlZCxcbn0gZnJvbSAnLi9tYXBEYXRhJztcbmltcG9ydCB7XG4gIENhcnRFbnRpdHksXG4gIENpdHlEYXRhLFxuICBGbG9hdGluZ05vdGljZSxcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIEd1YXJkRW50aXR5LFxuICBTY3JlZW5Nb2RlLFxuICBTaW1FdmVudCxcbiAgU3ByaW5nRGF0YSxcbiAgVGlsZURhdGEsXG4gIFRvb2xUeXBlLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IFRPT0xfQ09TVFM6IFJlY29yZDxUb29sVHlwZSwgbnVtYmVyPiA9IHtcbiAgcm9hZDogMTIsXG4gIGFxdWVkdWN0OiAxOCxcbiAgcmVwYWlyOiAxMCxcbiAgZ3JhaW46IDMwLFxuICBndWFyZHM6IDM1LFxufTtcblxuZXhwb3J0IGNsYXNzIEVtcGlyZVNpbXVsYXRpb24ge1xuICBwdWJsaWMgdGlsZXM6IFRpbGVEYXRhW11bXSA9IFtdO1xuICBwdWJsaWMgY2l0aWVzOiBDaXR5RGF0YVtdID0gW107XG4gIHB1YmxpYyBzcHJpbmdzOiBTcHJpbmdEYXRhW10gPSBbXTtcbiAgcHVibGljIGNhcnRzOiBDYXJ0RW50aXR5W10gPSBbXTtcbiAgcHVibGljIGd1YXJkczogR3VhcmRFbnRpdHlbXSA9IFtdO1xuICBwdWJsaWMgbm90aWNlczogRmxvYXRpbmdOb3RpY2VbXSA9IFtdO1xuXG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBwdWJsaWMgcGF1c2VkID0gZmFsc2U7XG4gIHB1YmxpYyB2aWN0b3J5ID0gZmFsc2U7XG5cbiAgcHVibGljIGRlbmFyaWkgPSAyMjA7XG4gIHB1YmxpYyBwcm9zcGVyaXR5ID0gMDsgLy8gMC4uMTAwICh0YXJnZXQgMTAwID0gUGF4IFJvbWFuYSEpXG4gIHB1YmxpYyBzdGFiaWxpdHkgPSAxMDA7IC8vIDAuLjEwMCAoMCA9IGVtcGlyZSBjb2xsYXBzZSlcbiAgcHVibGljIGVsYXBzZWRTZWNvbmRzID0gMDtcbiAgcHVibGljIHNlbGVjdGVkVG9vbDogVG9vbFR5cGUgPSAncm9hZCc7XG4gIHB1YmxpYyBzaG93Q29udG91cnMgPSBmYWxzZTtcblxuICBwdWJsaWMgdG90YWxEZW5hcmlpRWFybmVkID0gMDtcbiAgcHVibGljIHRvdGFsQnVpbHQgPSAwO1xuICBwdWJsaWMgcmlvdHNDYWxtZWQgPSAwO1xuXG4gIHByaXZhdGUgbmV4dEVudGl0eUlkID0gMTtcbiAgcHJpdmF0ZSBxdWFrZVRpbWVyID0gMzY7XG4gIHByaXZhdGUgcXVha2VXYXJuZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBwYXNzaXZlVGF4VGltZXIgPSAwO1xuICBwcml2YXRlIGxpc3RlbmVyczogQXJyYXk8KGV2OiBTaW1FdmVudCkgPT4gdm9pZD4gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLnJlc2V0KCd0aXRsZScpO1xuICB9XG5cbiAgcHVibGljIG9uRXZlbnQoY2I6IChldjogU2ltRXZlbnQpID0+IHZvaWQpOiAoKSA9PiB2b2lkIHtcbiAgICB0aGlzLmxpc3RlbmVycy5wdXNoKGNiKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgdGhpcy5saXN0ZW5lcnMgPSB0aGlzLmxpc3RlbmVycy5maWx0ZXIoKGZuKSA9PiBmbiAhPT0gY2IpO1xuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXQoZXY6IFNpbUV2ZW50KTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBjYiBvZiB0aGlzLmxpc3RlbmVycykgY2IoZXYpO1xuICB9XG5cbiAgcHVibGljIHJlc2V0KHNjcmVlbjogU2NyZWVuTW9kZSA9ICdwbGF5aW5nJyk6IHZvaWQge1xuICAgIGNvbnN0IGluaXQgPSBjcmVhdGVJbml0aWFsR3JpZCgpO1xuICAgIHRoaXMudGlsZXMgPSBpbml0LnRpbGVzO1xuICAgIHRoaXMuY2l0aWVzID0gaW5pdC5jaXRpZXM7XG4gICAgdGhpcy5zcHJpbmdzID0gaW5pdC5zcHJpbmdzO1xuICAgIHRoaXMuY2FydHMgPSBbXTtcbiAgICB0aGlzLmd1YXJkcyA9IFtdO1xuICAgIHRoaXMubm90aWNlcyA9IFtdO1xuXG4gICAgdGhpcy5zY3JlZW4gPSBzY3JlZW47XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmRlbmFyaWkgPSAyMjA7XG4gICAgdGhpcy5wcm9zcGVyaXR5ID0gMDtcbiAgICB0aGlzLnN0YWJpbGl0eSA9IDEwMDtcbiAgICB0aGlzLmVsYXBzZWRTZWNvbmRzID0gMDtcbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9ICdyb2FkJztcbiAgICB0aGlzLnNob3dDb250b3VycyA9IGZhbHNlO1xuXG4gICAgdGhpcy50b3RhbERlbmFyaWlFYXJuZWQgPSAwO1xuICAgIHRoaXMudG90YWxCdWlsdCA9IDA7XG4gICAgdGhpcy5yaW90c0NhbG1lZCA9IDA7XG4gICAgdGhpcy5xdWFrZVRpbWVyID0gMzY7XG4gICAgdGhpcy5xdWFrZVdhcm5lZCA9IGZhbHNlO1xuICAgIHRoaXMucGFzc2l2ZVRheFRpbWVyID0gMDtcblxuICAgIHRoaXMucmVjb21wdXRlTmV0d29ya3MoKTtcbiAgICAvLyBTcGF3biB0d28gbGl2ZWx5IGluaXRpYWwgY2FydHMgc28gdGhlIGxpdmUgd29ybGQgYmVoaW5kIHRpdGxlICYgc3RhcnQgZmVlbHMgYWxpdmUgaW1tZWRpYXRlbHlcbiAgICB0aGlzLnNwYXduVHJhZGVDYXJ0KCdsdWdkdW51bScsICdyb21hJyk7XG4gICAgdGhpcy5zcGF3blRyYWRlQ2FydCgncm9tYScsICdhdGhlbmFlJyk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0VG9vbCh0b29sOiBUb29sVHlwZSk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRUb29sID0gdG9vbDtcbiAgICB0aGlzLmVtaXQoeyB0eXBlOiAncGF2ZScsIG1lc3NhZ2U6IHVuZGVmaW5lZCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVDb250b3VycygpOiBib29sZWFuIHtcbiAgICB0aGlzLnNob3dDb250b3VycyA9ICF0aGlzLnNob3dDb250b3VycztcbiAgICByZXR1cm4gdGhpcy5zaG93Q29udG91cnM7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2l0eUJ5SWQoaWQ6IHN0cmluZyk6IENpdHlEYXRhIHwgdW5kZWZpbmVkIHtcbiAgICByZXR1cm4gdGhpcy5jaXRpZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gaWQpO1xuICB9XG5cbiAgcHVibGljIGdldENhcGl0YWwoKTogQ2l0eURhdGEge1xuICAgIHJldHVybiB0aGlzLmNpdGllcy5maW5kKChjKSA9PiBjLmlzQ2FwaXRhbCkgPz8gdGhpcy5jaXRpZXNbMF07XG4gIH1cblxuICBwdWJsaWMgYWRkTm90aWNlKGNvbDogbnVtYmVyLCByb3c6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvciA9ICcjZmZmNWQ2Jyk6IHZvaWQge1xuICAgIHRoaXMubm90aWNlcy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAgY29sLFxuICAgICAgcm93LFxuICAgICAgdGV4dCxcbiAgICAgIGNvbG9yLFxuICAgICAgYWdlOiAwLFxuICAgICAgZHVyYXRpb246IDEuOCxcbiAgICB9KTtcbiAgfVxuXG4gIC8vIFJlY29tcHV0ZXMgYXF1ZWR1Y3QgZ3Jhdml0eS1mZWQgd2F0ZXIgZmxvdywgdmFsbGV5IGFyY2hlcywgc3RhbGxlZCB1cGhpbGwgc2VnbWVudHMsIGFuZCByb2FkIGxpbmtzIHRvIFJvbWFcbiAgcHVibGljIHJlY29tcHV0ZU5ldHdvcmtzKCk6IHZvaWQge1xuICAgIGZvciAobGV0IHIgPSAwOyByIDwgR1JJRF9ST1dTOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAwOyBjIDwgR1JJRF9DT0xTOyBjKyspIHtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMudGlsZXNbcl1bY107XG4gICAgICAgIHQuYXF1ZWR1Y3RGbG93aW5nID0gZmFsc2U7XG4gICAgICAgIHQuYXF1ZWR1Y3RTdGFsbGVkID0gZmFsc2U7XG4gICAgICAgIHQuYXF1ZWR1Y3RIZWFkID0gMDtcbiAgICAgICAgdC5pc0FyY2ggPSBmYWxzZTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBQcmlvcml0eSBxdWV1ZSAobWF4IGh5ZHJhdWxpYyBoZWFkIGZpcnN0KSBmcm9tIGFsbCBtb3VudGFpbiBzcHJpbmdzXG4gICAgY29uc3QgcXVldWU6IEFycmF5PHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyOyBoZWFkOiBudW1iZXIgfT4gPSBbXTtcbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5zcHJpbmdzKSB7XG4gICAgICBjb25zdCBzdCA9IHRoaXMudGlsZXNbcy5yb3ddW3MuY29sXTtcbiAgICAgIHN0Lmhhc0FxdWVkdWN0ID0gdHJ1ZTtcbiAgICAgIHN0LmFxdWVkdWN0RGFtYWdlZCA9IGZhbHNlO1xuICAgICAgc3QuYXF1ZWR1Y3RGbG93aW5nID0gdHJ1ZTtcbiAgICAgIHN0LmFxdWVkdWN0SGVhZCA9IHN0LmVsZXZhdGlvbjtcbiAgICAgIHF1ZXVlLnB1c2goeyBjb2w6IHMuY29sLCByb3c6IHMucm93LCBoZWFkOiBzdC5lbGV2YXRpb24gfSk7XG4gICAgfVxuXG4gICAgd2hpbGUgKHF1ZXVlLmxlbmd0aCA+IDApIHtcbiAgICAgIC8vIFBpY2sgaGlnaGVzdCBoeWRyYXVsaWMgaGVhZFxuICAgICAgbGV0IGJlc3RJZHggPSAwO1xuICAgICAgZm9yIChsZXQgaSA9IDE7IGkgPCBxdWV1ZS5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAocXVldWVbaV0uaGVhZCA+IHF1ZXVlW2Jlc3RJZHhdLmhlYWQpIGJlc3RJZHggPSBpO1xuICAgICAgfVxuICAgICAgY29uc3QgY3VyID0gcXVldWUuc3BsaWNlKGJlc3RJZHgsIDEpWzBdO1xuICAgICAgY29uc3QgY3VyVGlsZSA9IHRoaXMudGlsZXNbY3VyLnJvd11bY3VyLmNvbF07XG4gICAgICBpZiAoY3VyLmhlYWQgPCBjdXJUaWxlLmFxdWVkdWN0SGVhZCkgY29udGludWU7XG5cbiAgICAgIGZvciAoY29uc3QgbmIgb2YgZ2V0TmVpZ2hib3JzKGN1ci5jb2wsIGN1ci5yb3cpKSB7XG4gICAgICAgIGNvbnN0IG50ID0gdGhpcy50aWxlc1tuYi5yb3ddW25iLmNvbF07XG4gICAgICAgIGlmICghbnQuaGFzQXF1ZWR1Y3QgfHwgbnQuYXF1ZWR1Y3REYW1hZ2VkKSBjb250aW51ZTtcblxuICAgICAgICAvLyBHcmF2aXR5IGNoZWNrOiB3YXRlciBjYW5ub3QgZmxvdyB1cGhpbGwgYWJvdmUgaW5jb21pbmcgaHlkcmF1bGljIGhlYWQhXG4gICAgICAgIGlmIChudC5lbGV2YXRpb24gPiBjdXIuaGVhZCArIDAuMDEpIHtcbiAgICAgICAgICBpZiAoIW50LmFxdWVkdWN0Rmxvd2luZykge1xuICAgICAgICAgICAgbnQuYXF1ZWR1Y3RTdGFsbGVkID0gdHJ1ZTtcbiAgICAgICAgICB9XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICAvLyBHZW50bGUgZ3Jhdml0eSBncmFkZSBhY3Jvc3MgdmFsbGV5cyAocmFpc2VkIHN0b25lIGFyY2hlcyBjYXJyeSB3YXRlciBsZXZlbCBhY3Jvc3MgbG93ZXIgdGVycmFpbilcbiAgICAgICAgY29uc3QgbmV4dEhlYWQgPSBNYXRoLm1heChudC5lbGV2YXRpb24sIGN1ci5oZWFkIC0gMC4xMik7XG4gICAgICAgIGlmIChuZXh0SGVhZCA+IG50LmFxdWVkdWN0SGVhZCArIDAuMDAxKSB7XG4gICAgICAgICAgbnQuYXF1ZWR1Y3RGbG93aW5nID0gdHJ1ZTtcbiAgICAgICAgICBudC5hcXVlZHVjdFN0YWxsZWQgPSBmYWxzZTtcbiAgICAgICAgICBudC5hcXVlZHVjdEhlYWQgPSBuZXh0SGVhZDtcbiAgICAgICAgICBudC5pc0FyY2ggPSBudC5lbGV2YXRpb24gPCBuZXh0SGVhZCAtIDAuMzU7XG4gICAgICAgICAgcXVldWUucHVzaCh7IGNvbDogbmIuY29sLCByb3c6IG5iLnJvdywgaGVhZDogbmV4dEhlYWQgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBNYXJrIGFueSBpc29sYXRlZCBvciBkcnkgaW50YWN0IGFxdWVkdWN0cyBhZGphY2VudCB0byBmbG93aW5nIG9uZXMgYXMgc3RhbGxlZCBpZiB1cGhpbGxcbiAgICAvLyBVcGRhdGUgY2l0eSB3YXRlciAmIHJvYWQgY29ubmVjdGl2aXR5XG4gICAgY29uc3Qgcm9tZSA9IHRoaXMuZ2V0Q2FwaXRhbCgpO1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiB0aGlzLmNpdGllcykge1xuICAgICAgbGV0IHdhdGVyZWQgPSBmYWxzZTtcbiAgICAgIGNvbnN0IGNlbnRlclRpbGUgPSB0aGlzLnRpbGVzW2NpdHkucm93XVtjaXR5LmNvbF07XG4gICAgICBpZiAoY2VudGVyVGlsZS5hcXVlZHVjdEZsb3dpbmcpIHdhdGVyZWQgPSB0cnVlO1xuICAgICAgZm9yIChjb25zdCBuYiBvZiBnZXROZWlnaGJvcnMoY2l0eS5jb2wsIGNpdHkucm93KSkge1xuICAgICAgICBjb25zdCBudCA9IHRoaXMudGlsZXNbbmIucm93XVtuYi5jb2xdO1xuICAgICAgICBpZiAobnQuaGFzQXF1ZWR1Y3QgJiYgbnQuYXF1ZWR1Y3RGbG93aW5nICYmICFudC5hcXVlZHVjdERhbWFnZWQpIHtcbiAgICAgICAgICAvLyBFbnN1cmUgYXF1ZWR1Y3QgaGVhZCBjYW4gZGVsaXZlciBpbnRvIGNpdHkgZWxldmF0aW9uXG4gICAgICAgICAgaWYgKG50LmFxdWVkdWN0SGVhZCArIDAuMDEgPj0gY2VudGVyVGlsZS5lbGV2YXRpb24pIHtcbiAgICAgICAgICAgIHdhdGVyZWQgPSB0cnVlO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBjaXR5Lmhhc1dhdGVyID0gd2F0ZXJlZDtcbiAgICAgIGNpdHkucm9hZENvbm5lY3RlZFRvUm9tZSA9IGNpdHkuaXNDYXBpdGFsXG4gICAgICAgID8gdHJ1ZVxuICAgICAgICA6IGlzUGF2ZWRDb25uZWN0ZWQodGhpcy50aWxlcywgeyBjb2w6IGNpdHkuY29sLCByb3c6IGNpdHkucm93IH0sIHsgY29sOiByb21lLmNvbCwgcm93OiByb21lLnJvdyB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgYXBwbHlUb29sQXQoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybiBmYWxzZTtcbiAgICBpZiAoIWlzSW5Cb3VuZHMoY29sLCByb3cpKSByZXR1cm4gZmFsc2U7XG5cbiAgICBjb25zdCB0aWxlID0gdGhpcy50aWxlc1tyb3ddW2NvbF07XG4gICAgY29uc3QgY29zdCA9IFRPT0xfQ09TVFNbdGhpcy5zZWxlY3RlZFRvb2xdO1xuXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRUb29sID09PSAncm9hZCcpIHtcbiAgICAgIGlmICh0aWxlLmNpdHlJZCB8fCB0aWxlLnNwcmluZ0lkKSByZXR1cm4gZmFsc2U7XG4gICAgICBpZiAodGlsZS5oYXNSb2FkICYmICF0aWxlLnJvYWREYW1hZ2VkKSByZXR1cm4gZmFsc2U7XG4gICAgICBpZiAodGlsZS5oYXNSb2FkICYmIHRpbGUucm9hZERhbWFnZWQpIHtcbiAgICAgICAgLy8gQ29udmVuaWVudGx5IHJlcGFpciBkYW1hZ2VkIHJvYWQgaWYgY2xpY2tpbmcgd2l0aCByb2FkIHRvb2xcbiAgICAgICAgaWYgKHRoaXMuZGVuYXJpaSA8IFRPT0xfQ09TVFMucmVwYWlyKSB7XG4gICAgICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csICdOZWVkIDEwIERlbmFyaWknLCAnI2ZmYjRhMicpO1xuICAgICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdlcnJvcicgfSk7XG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZGVuYXJpaSAtPSBUT09MX0NPU1RTLnJlcGFpcjtcbiAgICAgICAgdGlsZS5yb2FkRGFtYWdlZCA9IGZhbHNlO1xuICAgICAgICB0aWxlLnJvYWRXZWFyID0gMDtcbiAgICAgICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrcygpO1xuICAgICAgICB0aGlzLmFkZE5vdGljZShjb2wsIHJvdywgJ1JvYWQgUmVwYWlyZWQnLCAnI2Q4ZjNkYycpO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAncmVwYWlyJywgY29sLCByb3cgfSk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgLy8gQWxsb3cgcGF2aW5nIG9uIGxhbmQsIG9yIG9uIGNvYXN0YWwgd2F0ZXIgdGlsZXMgYWRqYWNlbnQgdG8gbGFuZCAoUm9tYW4gc3RvbmUgY2F1c2V3YXkpXG4gICAgICBpZiAodGlsZS5pc1dhdGVyKSB7XG4gICAgICAgIGNvbnN0IHRvdWNoZXNMYW5kID0gZ2V0TmVpZ2hib3JzKGNvbCwgcm93KS5zb21lKChuKSA9PiAhdGhpcy50aWxlc1tuLnJvd11bbi5jb2xdLmlzV2F0ZXIpO1xuICAgICAgICBpZiAoIXRvdWNoZXNMYW5kKSB7XG4gICAgICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csICdEZWVwIFNlYScsICcjZmZkNmE1Jyk7XG4gICAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ2Vycm9yJyB9KTtcbiAgICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmRlbmFyaWkgPCBjb3N0KSB7XG4gICAgICAgIHRoaXMuYWRkTm90aWNlKGNvbCwgcm93LCBgTmVlZCAke2Nvc3R9IERlbmFyaWlgLCAnI2ZmYjRhMicpO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZXJyb3InIH0pO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLmRlbmFyaWkgLT0gY29zdDtcbiAgICAgIHRpbGUuaGFzUm9hZCA9IHRydWU7XG4gICAgICB0aWxlLnJvYWREYW1hZ2VkID0gZmFsc2U7XG4gICAgICB0aWxlLnJvYWRXZWFyID0gMDtcbiAgICAgIHRoaXMudG90YWxCdWlsdCArPSAxO1xuICAgICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrcygpO1xuICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csIGAtJHtjb3N0fWRgLCAnI2Y1ZGViMycpO1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3BhdmUnLCBjb2wsIHJvdyB9KTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNlbGVjdGVkVG9vbCA9PT0gJ2FxdWVkdWN0Jykge1xuICAgICAgaWYgKHRpbGUuY2l0eUlkIHx8IHRpbGUuc3ByaW5nSWQpIHJldHVybiBmYWxzZTtcbiAgICAgIGlmICh0aWxlLmlzV2F0ZXIpIHtcbiAgICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csICdDYW5ub3Qgc3BhbiBkZWVwIHNlYScsICcjZmZkNmE1Jyk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdlcnJvcicgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aWxlLmhhc0FxdWVkdWN0ICYmICF0aWxlLmFxdWVkdWN0RGFtYWdlZCkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKHRpbGUuaGFzQXF1ZWR1Y3QgJiYgdGlsZS5hcXVlZHVjdERhbWFnZWQpIHtcbiAgICAgICAgaWYgKHRoaXMuZGVuYXJpaSA8IFRPT0xfQ09TVFMucmVwYWlyKSB7XG4gICAgICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csICdOZWVkIDEwIERlbmFyaWknLCAnI2ZmYjRhMicpO1xuICAgICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdlcnJvcicgfSk7XG4gICAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMuZGVuYXJpaSAtPSBUT09MX0NPU1RTLnJlcGFpcjtcbiAgICAgICAgdGlsZS5hcXVlZHVjdERhbWFnZWQgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrcygpO1xuICAgICAgICB0aGlzLmFkZE5vdGljZShjb2wsIHJvdywgJ0FyY2ggUmVwYWlyZWQnLCAnI2JkZTBmZScpO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAncmVwYWlyJywgY29sLCByb3cgfSk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZGVuYXJpaSA8IGNvc3QpIHtcbiAgICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csIGBOZWVkICR7Y29zdH0gRGVuYXJpaWAsICcjZmZiNGEyJyk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdlcnJvcicgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZGVuYXJpaSAtPSBjb3N0O1xuICAgICAgdGlsZS5oYXNBcXVlZHVjdCA9IHRydWU7XG4gICAgICB0aWxlLmFxdWVkdWN0RGFtYWdlZCA9IGZhbHNlO1xuICAgICAgdGhpcy50b3RhbEJ1aWx0ICs9IDE7XG4gICAgICB0aGlzLnJlY29tcHV0ZU5ldHdvcmtzKCk7XG4gICAgICBpZiAodGlsZS5hcXVlZHVjdFN0YWxsZWQpIHtcbiAgICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csICdVcGhpbGwhIEZsb3cgU3RhbGxlZCcsICcjZmY5ZjFjJyk7XG4gICAgICAgIHRoaXMuZW1pdCh7XG4gICAgICAgICAgdHlwZTogJ3N0YWxsZWQnLFxuICAgICAgICAgIGNvbCxcbiAgICAgICAgICByb3csXG4gICAgICAgICAgbWVzc2FnZTogJ0FxdWVkdWN0IHN0YWxsZWQhIFdhdGVyIGZsb3dzIGRvd25oaWxsIGZyb20gbW91bnRhaW4gc3ByaW5ncyAoZWxldiA0XHUyMDEzNSkgb3IgYWNyb3NzIGxvd2VyIHZhbGxleXMuJyxcbiAgICAgICAgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLmFkZE5vdGljZShjb2wsIHJvdywgdGlsZS5pc0FyY2ggPyAnU3RvbmUgQXJjaCEnIDogYC0ke2Nvc3R9ZGAsICcjYThkYWRjJyk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdhcXVlZHVjdCcsIGNvbCwgcm93IH0pO1xuICAgICAgfVxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRUb29sID09PSAncmVwYWlyJykge1xuICAgICAgaWYgKCF0aWxlLnJvYWREYW1hZ2VkICYmICF0aWxlLmFxdWVkdWN0RGFtYWdlZCkgcmV0dXJuIGZhbHNlO1xuICAgICAgaWYgKHRoaXMuZGVuYXJpaSA8IGNvc3QpIHtcbiAgICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csIGBOZWVkICR7Y29zdH0gRGVuYXJpaWAsICcjZmZiNGEyJyk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdlcnJvcicgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZGVuYXJpaSAtPSBjb3N0O1xuICAgICAgdGlsZS5yb2FkRGFtYWdlZCA9IGZhbHNlO1xuICAgICAgdGlsZS5yb2FkV2VhciA9IDA7XG4gICAgICB0aWxlLmFxdWVkdWN0RGFtYWdlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5yZWNvbXB1dGVOZXR3b3JrcygpO1xuICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csICdSZXBhaXJlZCEnLCAnI2Q4ZjNkYycpO1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ3JlcGFpcicsIGNvbCwgcm93IH0pO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRUb29sID09PSAnZ3JhaW4nKSB7XG4gICAgICBjb25zdCB0YXJnZXRDaXR5ID0gdGhpcy5maW5kTmVhcmVzdENpdHlUb1RpbGUoY29sLCByb3csIDEpO1xuICAgICAgaWYgKCF0YXJnZXRDaXR5KSB7XG4gICAgICAgIHRoaXMuYWRkTm90aWNlKGNvbCwgcm93LCAnQ2xpY2sgYSBjaXR5IGZvciBHcmFpbicsICcjZmZlNWI0Jyk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdlcnJvcicgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLmRlbmFyaWkgPCBjb3N0KSB7XG4gICAgICAgIHRoaXMuYWRkTm90aWNlKGNvbCwgcm93LCBgTmVlZCAke2Nvc3R9IERlbmFyaWlgLCAnI2ZmYjRhMicpO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZXJyb3InIH0pO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSB0aGlzLmZpbmREaXNwYXRjaE9yaWdpbih0YXJnZXRDaXR5LmlkKTtcbiAgICAgIGNvbnN0IHBhdGggPSBmaW5kUGF0aCh0aGlzLnRpbGVzLCB7IGNvbDogc291cmNlLmNvbCwgcm93OiBzb3VyY2Uucm93IH0sIHsgY29sOiB0YXJnZXRDaXR5LmNvbCwgcm93OiB0YXJnZXRDaXR5LnJvdyB9LCB0cnVlKTtcbiAgICAgIGlmICghcGF0aCB8fCBwYXRoLmxlbmd0aCA8IDIpIHtcbiAgICAgICAgLy8gRGlyZWN0IGVtZXJnZW5jeSByZXN1cHBseSBpZiBSb21hIGl0c2VsZiBjbGlja2VkXG4gICAgICAgIHRoaXMuZGVuYXJpaSAtPSBjb3N0O1xuICAgICAgICB0YXJnZXRDaXR5LmdyYWluTGV2ZWwgPSBNYXRoLm1pbigxMDAsIHRhcmdldENpdHkuZ3JhaW5MZXZlbCArIDY1KTtcbiAgICAgICAgdGFyZ2V0Q2l0eS51bnJlc3QgPSBNYXRoLm1heCgwLCB0YXJnZXRDaXR5LnVucmVzdCAtIDI1KTtcbiAgICAgICAgdGhpcy5hZGROb3RpY2UodGFyZ2V0Q2l0eS5jb2wsIHRhcmdldENpdHkucm93LCAnK0dyYWluIERlbGl2ZXJlZCEnLCAnI2ZmZTA2NicpO1xuICAgICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZGlzcGF0Y2gnLCBtZXNzYWdlOiBgRW1lcmdlbmN5IGdyYWluIGRpc3RyaWJ1dGVkIGluICR7dGFyZ2V0Q2l0eS5uYW1lfSFgIH0pO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuZGVuYXJpaSAtPSBjb3N0O1xuICAgICAgdGhpcy5jYXJ0cy5wdXNoKHtcbiAgICAgICAgaWQ6IHRoaXMubmV4dEVudGl0eUlkKyssXG4gICAgICAgIGtpbmQ6ICdncmFpbicsXG4gICAgICAgIGZyb21DaXR5SWQ6IHNvdXJjZS5pZCxcbiAgICAgICAgdG9DaXR5SWQ6IHRhcmdldENpdHkuaWQsXG4gICAgICAgIHBhdGgsXG4gICAgICAgIHBhdGhJbmRleDogMCxcbiAgICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICAgIHg6IHNvdXJjZS5jb2wsXG4gICAgICAgIHk6IHNvdXJjZS5yb3csXG4gICAgICAgIGFuZ2xlOiAwLFxuICAgICAgICBwYXZlZFN0ZXBzOiAwLFxuICAgICAgICB0b3RhbFN0ZXBzOiBwYXRoLmxlbmd0aCAtIDEsXG4gICAgICAgIGhhbHRlZDogZmFsc2UsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuYWRkTm90aWNlKHRhcmdldENpdHkuY29sLCB0YXJnZXRDaXR5LnJvdywgJ0dyYWluIENhcnQgUnVzaGVkIScsICcjZmZlMDY2Jyk7XG4gICAgICB0aGlzLmVtaXQoeyB0eXBlOiAnZGlzcGF0Y2gnLCBtZXNzYWdlOiBgRW1lcmdlbmN5IGdyYWluIGNhcnQgZGlzcGF0Y2hlZCBmcm9tICR7c291cmNlLm5hbWV9IHRvICR7dGFyZ2V0Q2l0eS5uYW1lfSFgIH0pO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2VsZWN0ZWRUb29sID09PSAnZ3VhcmRzJykge1xuICAgICAgY29uc3QgdGFyZ2V0Q2l0eSA9IHRoaXMuZmluZE5lYXJlc3RDaXR5VG9UaWxlKGNvbCwgcm93LCAxKTtcbiAgICAgIGlmICghdGFyZ2V0Q2l0eSkge1xuICAgICAgICB0aGlzLmFkZE5vdGljZShjb2wsIHJvdywgJ0NsaWNrIGEgY2l0eSBmb3IgR3VhcmRzJywgJyNmZmU1YjQnKTtcbiAgICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ2Vycm9yJyB9KTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZGVuYXJpaSA8IGNvc3QpIHtcbiAgICAgICAgdGhpcy5hZGROb3RpY2UoY29sLCByb3csIGBOZWVkICR7Y29zdH0gRGVuYXJpaWAsICcjZmZiNGEyJyk7XG4gICAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdlcnJvcicgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IHRoaXMuZmluZERpc3BhdGNoT3JpZ2luKHRhcmdldENpdHkuaWQpO1xuICAgICAgY29uc3QgcGF0aCA9IGZpbmRQYXRoKHRoaXMudGlsZXMsIHsgY29sOiBzb3VyY2UuY29sLCByb3c6IHNvdXJjZS5yb3cgfSwgeyBjb2w6IHRhcmdldENpdHkuY29sLCByb3c6IHRhcmdldENpdHkucm93IH0sIHRydWUpO1xuICAgICAgdGhpcy5kZW5hcmlpIC09IGNvc3Q7XG4gICAgICBpZiAoIXBhdGggfHwgcGF0aC5sZW5ndGggPCAyKSB7XG4gICAgICAgIHRoaXMuY2FsbUNpdHkodGFyZ2V0Q2l0eSk7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgICAgdGhpcy5ndWFyZHMucHVzaCh7XG4gICAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAgICB0YXJnZXRDaXR5SWQ6IHRhcmdldENpdHkuaWQsXG4gICAgICAgIHBhdGgsXG4gICAgICAgIHBhdGhJbmRleDogMCxcbiAgICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICAgIHg6IHNvdXJjZS5jb2wsXG4gICAgICAgIHk6IHNvdXJjZS5yb3csXG4gICAgICAgIGFuZ2xlOiAwLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmFkZE5vdGljZSh0YXJnZXRDaXR5LmNvbCwgdGFyZ2V0Q2l0eS5yb3csICdBdXhpbGlhcmllcyBNYXJjaGluZyEnLCAnI2ZmY2NkNScpO1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ2Rpc3BhdGNoJywgbWVzc2FnZTogYEF1eGlsaWFyeSBjb2hvcnQgZGlzcGF0Y2hlZCB0byByZXN0b3JlIG9yZGVyIGluICR7dGFyZ2V0Q2l0eS5uYW1lfSFgIH0pO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kTmVhcmVzdENpdHlUb1RpbGUoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCBtYXhEaXN0OiBudW1iZXIpOiBDaXR5RGF0YSB8IG51bGwge1xuICAgIGxldCBiZXN0OiBDaXR5RGF0YSB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0RCA9IEluZmluaXR5O1xuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmNpdGllcykge1xuICAgICAgY29uc3QgZCA9IE1hdGguYWJzKGMuY29sIC0gY29sKSArIE1hdGguYWJzKGMucm93IC0gcm93KTtcbiAgICAgIGlmIChkIDw9IG1heERpc3QgJiYgZCA8IGJlc3REKSB7XG4gICAgICAgIGJlc3QgPSBjO1xuICAgICAgICBiZXN0RCA9IGQ7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiZXN0O1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5kRGlzcGF0Y2hPcmlnaW4oZXhjbHVkZUNpdHlJZDogc3RyaW5nKTogQ2l0eURhdGEge1xuICAgIGNvbnN0IHJvbWUgPSB0aGlzLmdldENhcGl0YWwoKTtcbiAgICBpZiAocm9tZS5pZCAhPT0gZXhjbHVkZUNpdHlJZCAmJiAhcm9tZS5yaW90aW5nKSByZXR1cm4gcm9tZTtcbiAgICBjb25zdCBjYWxtID0gdGhpcy5jaXRpZXMuZmluZCgoYykgPT4gYy5pZCAhPT0gZXhjbHVkZUNpdHlJZCAmJiAhYy5yaW90aW5nKTtcbiAgICByZXR1cm4gY2FsbSA/PyByb21lO1xuICB9XG5cbiAgcHJpdmF0ZSBjYWxtQ2l0eShjaXR5OiBDaXR5RGF0YSk6IHZvaWQge1xuICAgIGNvbnN0IHdhc1Jpb3RpbmcgPSBjaXR5LnJpb3Rpbmc7XG4gICAgY2l0eS5yaW90aW5nID0gZmFsc2U7XG4gICAgY2l0eS51bnJlc3QgPSBNYXRoLm1heCgwLCBjaXR5LnVucmVzdCAtIDcwKTtcbiAgICBpZiAod2FzUmlvdGluZykge1xuICAgICAgdGhpcy5yaW90c0NhbG1lZCArPSAxO1xuICAgICAgdGhpcy5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhYmlsaXR5ICsgNCk7XG4gICAgfVxuICAgIHRoaXMuYWRkTm90aWNlKGNpdHkuY29sLCBjaXR5LnJvdywgJ09yZGVyIFJlc3RvcmVkIScsICcjZDhmM2RjJyk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ2NhbG1lZCcsIG1lc3NhZ2U6IGBBdXhpbGlhcnkgZ3VhcmRzIHJlc3RvcmVkIHBlYWNlIGluICR7Y2l0eS5uYW1lfSFgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3blRyYWRlQ2FydChmcm9tSWQ6IHN0cmluZywgdG9JZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgZnJvbSA9IHRoaXMuZ2V0Q2l0eUJ5SWQoZnJvbUlkKTtcbiAgICBjb25zdCB0byA9IHRoaXMuZ2V0Q2l0eUJ5SWQodG9JZCk7XG4gICAgaWYgKCFmcm9tIHx8ICF0byB8fCBmcm9tLmlkID09PSB0by5pZCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLmNhcnRzLmxlbmd0aCA+PSAxNCkgcmV0dXJuO1xuICAgIGNvbnN0IHBhdGggPSBmaW5kUGF0aCh0aGlzLnRpbGVzLCB7IGNvbDogZnJvbS5jb2wsIHJvdzogZnJvbS5yb3cgfSwgeyBjb2w6IHRvLmNvbCwgcm93OiB0by5yb3cgfSwgdHJ1ZSk7XG4gICAgaWYgKCFwYXRoIHx8IHBhdGgubGVuZ3RoIDwgMikgcmV0dXJuO1xuXG4gICAgdGhpcy5jYXJ0cy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAga2luZDogJ3RyYWRlJyxcbiAgICAgIGZyb21DaXR5SWQ6IGZyb20uaWQsXG4gICAgICB0b0NpdHlJZDogdG8uaWQsXG4gICAgICBwYXRoLFxuICAgICAgcGF0aEluZGV4OiAwLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICB4OiBmcm9tLmNvbCxcbiAgICAgIHk6IGZyb20ucm93LFxuICAgICAgYW5nbGU6IDAsXG4gICAgICBwYXZlZFN0ZXBzOiAwLFxuICAgICAgdG90YWxTdGVwczogcGF0aC5sZW5ndGggLSAxLFxuICAgICAgaGFsdGVkOiBmYWxzZSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyRWFydGhxdWFrZSgpOiB2b2lkIHtcbiAgICAvLyBQaWNrIGEgbGFuZCBlcGljZW50ZXIgYXdheSBmcm9tIGNpdGllcyAmIHNwcmluZ3NcbiAgICBjb25zdCBjYW5kaWRhdGVzOiBUaWxlRGF0YVtdID0gW107XG4gICAgZm9yIChsZXQgciA9IDE7IHIgPCBHUklEX1JPV1MgLSAxOyByKyspIHtcbiAgICAgIGZvciAobGV0IGMgPSAxOyBjIDwgR1JJRF9DT0xTIC0gMTsgYysrKSB7XG4gICAgICAgIGNvbnN0IHQgPSB0aGlzLnRpbGVzW3JdW2NdO1xuICAgICAgICBpZiAoIXQuaXNXYXRlciAmJiAhdC5jaXR5SWQgJiYgIXQuc3ByaW5nSWQpIHtcbiAgICAgICAgICBjYW5kaWRhdGVzLnB1c2godCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGNhbmRpZGF0ZXMubGVuZ3RoID09PSAwKSByZXR1cm47XG5cbiAgICAvLyBQcmVmZXIgYW4gYXJlYSBuZWFyIGJ1aWx0IGluZnJhc3RydWN0dXJlIHNvIHF1YWtlcyBmZWVsIG1lYW5pbmdmdWxcbiAgICBjb25zdCBpbmZyYVRpbGVzID0gY2FuZGlkYXRlcy5maWx0ZXIoKHQpID0+IHQuaGFzUm9hZCB8fCB0Lmhhc0FxdWVkdWN0KTtcbiAgICBjb25zdCBwb29sID0gaW5mcmFUaWxlcy5sZW5ndGggPiAwID8gaW5mcmFUaWxlcyA6IGNhbmRpZGF0ZXM7XG4gICAgY29uc3QgY2VudGVyID0gcG9vbFtNYXRoLmZsb29yKCh0aGlzLmVsYXBzZWRTZWNvbmRzICogMTMgKyBwb29sLmxlbmd0aCkgJSBwb29sLmxlbmd0aCldO1xuXG4gICAgbGV0IGRhbWFnZWRDb3VudCA9IDA7XG4gICAgZm9yIChsZXQgZHIgPSAtMjsgZHIgPD0gMjsgZHIrKykge1xuICAgICAgZm9yIChsZXQgZGMgPSAtMjsgZGMgPD0gMjsgZGMrKykge1xuICAgICAgICBjb25zdCBuYyA9IGNlbnRlci5jb2wgKyBkYztcbiAgICAgICAgY29uc3QgbnIgPSBjZW50ZXIucm93ICsgZHI7XG4gICAgICAgIGlmICghaXNJbkJvdW5kcyhuYywgbnIpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgdCA9IHRoaXMudGlsZXNbbnJdW25jXTtcbiAgICAgICAgaWYgKHQuaXNXYXRlciB8fCB0LmNpdHlJZCB8fCB0LnNwcmluZ0lkKSBjb250aW51ZTtcblxuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5hYnMoZGMpICsgTWF0aC5hYnMoZHIpO1xuICAgICAgICBpZiAoZGlzdCA8PSAyKSB7XG4gICAgICAgICAgdC5xdWFrZUZsYXNoID0gMS42O1xuICAgICAgICAgIGlmIChkaXN0IDw9IDEgJiYgZGFtYWdlZENvdW50IDwgMykge1xuICAgICAgICAgICAgaWYgKHQuaGFzQXF1ZWR1Y3QgJiYgIXQuYXF1ZWR1Y3REYW1hZ2VkKSB7XG4gICAgICAgICAgICAgIHQuYXF1ZWR1Y3REYW1hZ2VkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgZGFtYWdlZENvdW50Kys7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKHQuaGFzUm9hZCAmJiAhdC5yb2FkRGFtYWdlZCkge1xuICAgICAgICAgICAgICB0LnJvYWREYW1hZ2VkID0gdHJ1ZTtcbiAgICAgICAgICAgICAgZGFtYWdlZENvdW50Kys7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIC8vIFNoaWZ0IHRlcnJhaW4gY29udG91ciBieSBcdTAwQjExIG9uIG9uZSBvciB0d28gdGlsZXNcbiAgICAgICAgICBpZiAoZGlzdCA9PT0gMCkge1xuICAgICAgICAgICAgdC5lbGV2YXRpb24gPSB0LmVsZXZhdGlvbiA+PSA0ID8gdC5lbGV2YXRpb24gLSAxIDogdC5lbGV2YXRpb24gKyAxO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMucmVjb21wdXRlTmV0d29ya3MoKTtcbiAgICB0aGlzLmFkZE5vdGljZShjZW50ZXIuY29sLCBjZW50ZXIucm93LCAnRUFSVEhRVUFLRSEnLCAnI2ZmNmI2YicpO1xuICAgIHRoaXMuZW1pdCh7XG4gICAgICB0eXBlOiAncXVha2UnLFxuICAgICAgY29sOiBjZW50ZXIuY29sLFxuICAgICAgcm93OiBjZW50ZXIucm93LFxuICAgICAgbWVzc2FnZTpcbiAgICAgICAgZGFtYWdlZENvdW50ID4gMFxuICAgICAgICAgID8gYEVhcnRocXVha2Ugc2hpZnRlZCB0ZXJyYWluIGNvbnRvdXJzIGFuZCBjcmFja2VkICR7ZGFtYWdlZENvdW50fSBpbXBlcmlhbCBzdHJ1Y3R1cmUke2RhbWFnZWRDb3VudCA+IDEgPyAncycgOiAnJ30hIFVzZSBSZXBhaXIgWzNdLmBcbiAgICAgICAgICA6ICdFYXJ0aHF1YWtlIHNoaWZ0ZWQgcHJvdmluY2lhbCB0ZXJyYWluIGNvbnRvdXJzISBDaGVjayB5b3VyIGFxdWVkdWN0IGdyYWRlcyBbRV0uJyxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBVcGRhdGUgZmxvYXRpbmcgbm90aWNlcyBldmVuIG9uIHRpdGxlIHNjcmVlblxuICAgIGZvciAobGV0IGkgPSB0aGlzLm5vdGljZXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIHRoaXMubm90aWNlc1tpXS5hZ2UgKz0gZHQ7XG4gICAgICBpZiAodGhpcy5ub3RpY2VzW2ldLmFnZSA+PSB0aGlzLm5vdGljZXNbaV0uZHVyYXRpb24pIHtcbiAgICAgICAgdGhpcy5ub3RpY2VzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEZWNheSBxdWFrZSB0aWxlIGZsYXNoXG4gICAgZm9yIChsZXQgciA9IDA7IHIgPCBHUklEX1JPV1M7IHIrKykge1xuICAgICAgZm9yIChsZXQgYyA9IDA7IGMgPCBHUklEX0NPTFM7IGMrKykge1xuICAgICAgICBpZiAodGhpcy50aWxlc1tyXVtjXS5xdWFrZUZsYXNoID4gMCkge1xuICAgICAgICAgIHRoaXMudGlsZXNbcl1bY10ucXVha2VGbGFzaCA9IE1hdGgubWF4KDAsIHRoaXMudGlsZXNbcl1bY10ucXVha2VGbGFzaCAtIGR0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE9uIHRpdGxlIHNjcmVlbiwgYW5pbWF0ZSBjYXJ0cyBnZW50bHkgc28gdGhlIGxpdmUgd29ybGQgYnJlYXRoZXNcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMuc3RlcENhcnRzKGR0ICogMC43NSwgZmFsc2UpO1xuICAgICAgaWYgKHRoaXMuY2FydHMubGVuZ3RoIDwgMikge1xuICAgICAgICB0aGlzLnNwYXduVHJhZGVDYXJ0KCdsdWdkdW51bScsICdyb21hJyk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5wYXVzZWQpIHJldHVybjtcblxuICAgIHRoaXMuZWxhcHNlZFNlY29uZHMgKz0gZHQ7XG5cbiAgICAvLyAxLiBQZXJpb2RpYyBJbXBlcmlhbCBCYXNlIFN0aXBlbmQgKGtlZXBzIHBsYXllciBmcm9tIGV2ZXIgZGVhZGxvY2tpbmcpXG4gICAgdGhpcy5wYXNzaXZlVGF4VGltZXIgKz0gZHQ7XG4gICAgaWYgKHRoaXMucGFzc2l2ZVRheFRpbWVyID49IDUuMCkge1xuICAgICAgdGhpcy5wYXNzaXZlVGF4VGltZXIgLT0gNS4wO1xuICAgICAgY29uc3QgY2FsbUNpdGllcyA9IHRoaXMuY2l0aWVzLmZpbHRlcigoYykgPT4gIWMucmlvdGluZykubGVuZ3RoO1xuICAgICAgY29uc3Qgc3RpcGVuZCA9IDYgKyBjYWxtQ2l0aWVzICogMjtcbiAgICAgIHRoaXMuZGVuYXJpaSArPSBzdGlwZW5kO1xuICAgICAgdGhpcy50b3RhbERlbmFyaWlFYXJuZWQgKz0gc3RpcGVuZDtcbiAgICB9XG5cbiAgICAvLyAyLiBTdGVwIENpdGllcyAoV2F0ZXIsIEdyYWluLCBVbnJlc3QsIFJpb3RzLCBUcmFkZSBDYXJ0cylcbiAgICBjb25zdCByb21lID0gdGhpcy5nZXRDYXBpdGFsKCk7XG4gICAgbGV0IHJpb3RpbmdDb3VudCA9IDA7XG4gICAgbGV0IHN1cHBsaWVkQ291bnQgPSAwO1xuXG4gICAgZm9yIChjb25zdCBjaXR5IG9mIHRoaXMuY2l0aWVzKSB7XG4gICAgICAvLyBXYXRlciBzdXBwbHlcbiAgICAgIGlmIChjaXR5Lmhhc1dhdGVyKSB7XG4gICAgICAgIGNpdHkud2F0ZXJMZXZlbCA9IE1hdGgubWluKDEwMCwgY2l0eS53YXRlckxldmVsICsgZHQgKiA5LjUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY2l0eS53YXRlckxldmVsID0gTWF0aC5tYXgoMCwgY2l0eS53YXRlckxldmVsIC0gZHQgKiAxLjQ1KTtcbiAgICAgIH1cblxuICAgICAgLy8gR3JhaW4gc3VwcGx5IChSb21hIGhhcyBpbXBlcmlhbCBncmFuYXJpZXMsIG90aGVycyBuZWVkIGNhcnRzKVxuICAgICAgaWYgKGNpdHkuaXNDYXBpdGFsKSB7XG4gICAgICAgIGNpdHkuZ3JhaW5MZXZlbCA9IE1hdGgubWluKDEwMCwgY2l0eS5ncmFpbkxldmVsICsgZHQgKiAyLjQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZHJhaW5SYXRlID0gY2l0eS5yb2FkQ29ubmVjdGVkVG9Sb21lID8gMC42NSA6IDEuMzU7XG4gICAgICAgIGNpdHkuZ3JhaW5MZXZlbCA9IE1hdGgubWF4KDAsIGNpdHkuZ3JhaW5MZXZlbCAtIGR0ICogZHJhaW5SYXRlKTtcbiAgICAgIH1cblxuICAgICAgLy8gVW5yZXN0IGNhbGN1bGF0aW9uXG4gICAgICBjb25zdCB3YXRlclNob3J0YWdlID0gY2l0eS53YXRlckxldmVsIDwgMjY7XG4gICAgICBjb25zdCBncmFpblNob3J0YWdlID0gY2l0eS5ncmFpbkxldmVsIDwgMjY7XG4gICAgICBpZiAod2F0ZXJTaG9ydGFnZSB8fCBncmFpblNob3J0YWdlKSB7XG4gICAgICAgIGNvbnN0IHJpc2UgPSAod2F0ZXJTaG9ydGFnZSA/IDMuOCA6IDApICsgKGdyYWluU2hvcnRhZ2UgPyAzLjQgOiAwKTtcbiAgICAgICAgY2l0eS51bnJlc3QgPSBNYXRoLm1pbigxMDAsIGNpdHkudW5yZXN0ICsgZHQgKiByaXNlKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNpdHkudW5yZXN0ID0gTWF0aC5tYXgoMCwgY2l0eS51bnJlc3QgLSBkdCAqIDQuNSk7XG4gICAgICAgIGlmIChjaXR5LnJpb3RpbmcgJiYgY2l0eS51bnJlc3QgPD0gMjUpIHtcbiAgICAgICAgICBjaXR5LnJpb3RpbmcgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLnJpb3RzQ2FsbWVkICs9IDE7XG4gICAgICAgICAgdGhpcy5hZGROb3RpY2UoY2l0eS5jb2wsIGNpdHkucm93LCAnQ2FsbSBSZXN0b3JlZCcsICcjZDhmM2RjJyk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKCFjaXR5LnJpb3RpbmcgJiYgY2l0eS51bnJlc3QgPj0gMTAwKSB7XG4gICAgICAgIGNpdHkucmlvdGluZyA9IHRydWU7XG4gICAgICAgIHRoaXMuYWRkTm90aWNlKGNpdHkuY29sLCBjaXR5LnJvdywgJ1JJT1QhJywgJyNmZjU5NWUnKTtcbiAgICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgICB0eXBlOiAncmlvdCcsXG4gICAgICAgICAgY29sOiBjaXR5LmNvbCxcbiAgICAgICAgICByb3c6IGNpdHkucm93LFxuICAgICAgICAgIG1lc3NhZ2U6IGBSaW90IGluICR7Y2l0eS5uYW1lfSEgQ3VzdG9tcyBoYWx0ZWQgXHUyMDE0IHJ1c2ggR3JhaW4gWzRdLCByZXN0b3JlIFdhdGVyLCBvciBzZW5kIEd1YXJkcyBbNV0hYCxcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIGlmIChjaXR5LnJpb3RpbmcpIHJpb3RpbmdDb3VudCsrO1xuICAgICAgaWYgKGNpdHkuaGFzV2F0ZXIgJiYgY2l0eS5yb2FkQ29ubmVjdGVkVG9Sb21lICYmICFjaXR5LnJpb3RpbmcpIHN1cHBsaWVkQ291bnQrKztcblxuICAgICAgLy8gU3Bhd24gcHJvdmluY2lhbCB0cmFkZSBjYXJ0c1xuICAgICAgY2l0eS50cmFkZUNvb2xkb3duIC09IGR0O1xuICAgICAgaWYgKGNpdHkudHJhZGVDb29sZG93biA8PSAwICYmICFjaXR5LnJpb3RpbmcpIHtcbiAgICAgICAgY2l0eS50cmFkZUNvb2xkb3duID0gY2l0eS5yb2FkQ29ubmVjdGVkVG9Sb21lID8gNy4wIDogMTIuMDtcbiAgICAgICAgaWYgKCFjaXR5LmlzQ2FwaXRhbCkge1xuICAgICAgICAgIHRoaXMuc3Bhd25UcmFkZUNhcnQoY2l0eS5pZCwgcm9tZS5pZCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgLy8gUm9tYSBzZW5kcyBzdXBwbHkgY2FydCB0byBhIHJhbmRvbSBwcm92aW5jaWFsIGNpdHkgbmVlZGluZyBncmFpblxuICAgICAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuY2l0aWVzXG4gICAgICAgICAgICAuZmlsdGVyKChjKSA9PiAhYy5pc0NhcGl0YWwpXG4gICAgICAgICAgICAuc29ydCgoYSwgYikgPT4gYS5ncmFpbkxldmVsIC0gYi5ncmFpbkxldmVsKVswXTtcbiAgICAgICAgICBpZiAodGFyZ2V0KSB0aGlzLnNwYXduVHJhZGVDYXJ0KHJvbWUuaWQsIHRhcmdldC5pZCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAzLiBTdGVwIFRyYWRlIENhcnRzICYgQXV4aWxpYXJ5IEd1YXJkc1xuICAgIHRoaXMuc3RlcENhcnRzKGR0LCB0cnVlKTtcbiAgICB0aGlzLnN0ZXBHdWFyZHMoZHQpO1xuXG4gICAgLy8gNC4gUGVyaW9kaWMgRWFydGhxdWFrZXNcbiAgICB0aGlzLnF1YWtlVGltZXIgLT0gZHQ7XG4gICAgaWYgKCF0aGlzLnF1YWtlV2FybmVkICYmIHRoaXMucXVha2VUaW1lciA8PSAzLjApIHtcbiAgICAgIHRoaXMucXVha2VXYXJuZWQgPSB0cnVlO1xuICAgICAgdGhpcy5lbWl0KHtcbiAgICAgICAgdHlwZTogJ3F1YWtlX3dhcm4nLFxuICAgICAgICBtZXNzYWdlOiAnU2Vpc21pYyB0cmVtb3JzIGZlbHQgYWNyb3NzIHRoZSBwcm92aW5jZXMhIEJyYWNlIHN0b25lIGFxdWVkdWN0cyBhbmQgaGlnaHdheXMuLi4nLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnF1YWtlVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5xdWFrZVRpbWVyID0gMzggKyBNYXRoLmZsb29yKHRoaXMuZWxhcHNlZFNlY29uZHMgJSAxMik7XG4gICAgICB0aGlzLnF1YWtlV2FybmVkID0gZmFsc2U7XG4gICAgICB0aGlzLnRyaWdnZXJFYXJ0aHF1YWtlKCk7XG4gICAgfVxuXG4gICAgLy8gNS4gUGF4IFJvbWFuYSBQcm9zcGVyaXR5ICYgRW1waXJlIFN0YWJpbGl0eVxuICAgIGNvbnN0IHdhdGVyZWRDb3VudCA9IHRoaXMuY2l0aWVzLmZpbHRlcigoYykgPT4gYy5oYXNXYXRlcikubGVuZ3RoO1xuICAgIGNvbnN0IHBhdmVkTGlua3MgPSB0aGlzLmNpdGllcy5maWx0ZXIoKGMpID0+ICFjLmlzQ2FwaXRhbCAmJiBjLnJvYWRDb25uZWN0ZWRUb1JvbWUpLmxlbmd0aDtcbiAgICBjb25zdCBwcm9zcGVyaXR5UmF0ZSA9XG4gICAgICBzdXBwbGllZENvdW50ICogMC40MiArXG4gICAgICB3YXRlcmVkQ291bnQgKiAwLjE0ICtcbiAgICAgIHBhdmVkTGlua3MgKiAwLjE2IC1cbiAgICAgIHJpb3RpbmdDb3VudCAqIDAuMzU7XG5cbiAgICBpZiAocHJvc3Blcml0eVJhdGUgPiAwKSB7XG4gICAgICB0aGlzLnByb3NwZXJpdHkgPSBNYXRoLm1pbigxMDAsIHRoaXMucHJvc3Blcml0eSArIGR0ICogcHJvc3Blcml0eVJhdGUpO1xuICAgIH1cblxuICAgIGlmIChyaW90aW5nQ291bnQgPiAwKSB7XG4gICAgICB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhYmlsaXR5IC0gZHQgKiAoMS44NSAqIHJpb3RpbmdDb3VudCkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5zdGFiaWxpdHkgKyBkdCAqIDAuNjUpO1xuICAgIH1cblxuICAgIC8vIDYuIFZpY3RvcnkgLyBEZWZlYXQgQ2hlY2tcbiAgICBpZiAodGhpcy5wcm9zcGVyaXR5ID49IDEwMCkge1xuICAgICAgdGhpcy5wcm9zcGVyaXR5ID0gMTAwO1xuICAgICAgdGhpcy52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICd2aWN0b3J5JywgbWVzc2FnZTogJ1BheCBSb21hbmEgQWNoaWV2ZWQhJyB9KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgIHRoaXMuc3RhYmlsaXR5ID0gMDtcbiAgICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5lbWl0KHsgdHlwZTogJ2RlZmVhdCcsIG1lc3NhZ2U6ICdJbXBlcmlhbCBTdGFiaWxpdHkgQ29sbGFwc2VkIScgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGVwQ2FydHMoZHQ6IG51bWJlciwgYXBwbHlFY29ub215OiBib29sZWFuKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuY2FydHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGNhcnQgPSB0aGlzLmNhcnRzW2ldO1xuICAgICAgY29uc3QgY3VyQ29vcmQgPSBjYXJ0LnBhdGhbY2FydC5wYXRoSW5kZXhdO1xuICAgICAgY29uc3QgbmV4dENvb3JkID0gY2FydC5wYXRoW2NhcnQucGF0aEluZGV4ICsgMV07XG4gICAgICBpZiAoIWN1ckNvb3JkIHx8ICFuZXh0Q29vcmQpIHtcbiAgICAgICAgdGhpcy5jYXJ0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBjdXJUaWxlID0gdGhpcy50aWxlc1tjdXJDb29yZC5yb3ddW2N1ckNvb3JkLmNvbF07XG4gICAgICBjb25zdCBuZXh0VGlsZSA9IHRoaXMudGlsZXNbbmV4dENvb3JkLnJvd11bbmV4dENvb3JkLmNvbF07XG5cbiAgICAgIC8vIFNwZWVkIGRlcGVuZHMgb24gcGF2ZWQgdnMgY3JhY2tlZCB2cyB1bnBhdmVkIGZyb250aWVyXG4gICAgICBsZXQgc3BlZWQgPSAwLjgyOyAvLyB1bnBhdmVkIGZyb250aWVyXG4gICAgICBjYXJ0LmhhbHRlZCA9IGZhbHNlO1xuICAgICAgaWYgKG5leHRUaWxlLmhhc1JvYWQpIHtcbiAgICAgICAgaWYgKG5leHRUaWxlLnJvYWREYW1hZ2VkKSB7XG4gICAgICAgICAgc3BlZWQgPSAwLjM1OyAvLyBjcmFja2VkIHJvYWQgbmVhcmx5IGhhbHRzIHN1cHBseSBjYXJ0cyFcbiAgICAgICAgICBjYXJ0LmhhbHRlZCA9IHRydWU7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc3BlZWQgPSBjYXJ0LmtpbmQgPT09ICdncmFpbicgPyAzLjggOiAyLjY1O1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGNhcnQua2luZCA9PT0gJ2dyYWluJykge1xuICAgICAgICBzcGVlZCA9IDEuNDU7XG4gICAgICB9XG5cbiAgICAgIGNhcnQucHJvZ3Jlc3MgKz0gZHQgKiBzcGVlZDtcbiAgICAgIGlmIChjYXJ0LnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgY2FydC5wcm9ncmVzcyAtPSAxO1xuICAgICAgICBjYXJ0LnBhdGhJbmRleCArPSAxO1xuICAgICAgICBpZiAobmV4dFRpbGUuaGFzUm9hZCAmJiAhbmV4dFRpbGUucm9hZERhbWFnZWQpIHtcbiAgICAgICAgICBjYXJ0LnBhdmVkU3RlcHMgKz0gMTtcbiAgICAgICAgICAvLyBTbGlnaHQgcm9hZCB3ZWFyIGZyb20gaGVhdnkgdHJhZGUgY2FydHNcbiAgICAgICAgICBpZiAoYXBwbHlFY29ub215ICYmICFuZXh0VGlsZS5jaXR5SWQpIHtcbiAgICAgICAgICAgIG5leHRUaWxlLnJvYWRXZWFyICs9IDQuMjtcbiAgICAgICAgICAgIGlmIChuZXh0VGlsZS5yb2FkV2VhciA+PSAxMDApIHtcbiAgICAgICAgICAgICAgbmV4dFRpbGUucm9hZFdlYXIgPSAwO1xuICAgICAgICAgICAgICBuZXh0VGlsZS5yb2FkRGFtYWdlZCA9IHRydWU7XG4gICAgICAgICAgICAgIHRoaXMucmVjb21wdXRlTmV0d29ya3MoKTtcbiAgICAgICAgICAgICAgdGhpcy5hZGROb3RpY2UobmV4dFRpbGUuY29sLCBuZXh0VGlsZS5yb3csICdSb2FkIENyYWNrZWQhJywgJyNmZmFkYWQnKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICAvLyBDaGVjayBhcnJpdmFsXG4gICAgICAgIGlmIChjYXJ0LnBhdGhJbmRleCA+PSBjYXJ0LnBhdGgubGVuZ3RoIC0gMSkge1xuICAgICAgICAgIGlmIChhcHBseUVjb25vbXkpIHtcbiAgICAgICAgICAgIHRoaXMub25DYXJ0QXJyaXZlZChjYXJ0KTtcbiAgICAgICAgICB9XG4gICAgICAgICAgdGhpcy5jYXJ0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3QgYSA9IGNhcnQucGF0aFtjYXJ0LnBhdGhJbmRleF07XG4gICAgICBjb25zdCBiID0gY2FydC5wYXRoW2NhcnQucGF0aEluZGV4ICsgMV0gPz8gYTtcbiAgICAgIGNhcnQueCA9IGEuY29sICsgKGIuY29sIC0gYS5jb2wpICogY2FydC5wcm9ncmVzcztcbiAgICAgIGNhcnQueSA9IGEucm93ICsgKGIucm93IC0gYS5yb3cpICogY2FydC5wcm9ncmVzcztcbiAgICAgIGNhcnQuYW5nbGUgPSBNYXRoLmF0YW4yKGIucm93IC0gYS5yb3csIGIuY29sIC0gYS5jb2wpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25DYXJ0QXJyaXZlZChjYXJ0OiBDYXJ0RW50aXR5KTogdm9pZCB7XG4gICAgY29uc3QgZGVzdCA9IHRoaXMuZ2V0Q2l0eUJ5SWQoY2FydC50b0NpdHlJZCk7XG4gICAgaWYgKCFkZXN0KSByZXR1cm47XG5cbiAgICBpZiAoY2FydC5raW5kID09PSAnZ3JhaW4nKSB7XG4gICAgICBkZXN0LmdyYWluTGV2ZWwgPSBNYXRoLm1pbigxMDAsIGRlc3QuZ3JhaW5MZXZlbCArIDcyKTtcbiAgICAgIGRlc3QudW5yZXN0ID0gTWF0aC5tYXgoMCwgZGVzdC51bnJlc3QgLSAzMik7XG4gICAgICB0aGlzLmFkZE5vdGljZShkZXN0LmNvbCwgZGVzdC5yb3csICcrR3JhaW4gU3VwcGxpZWQhJywgJyNmZmUwNjYnKTtcbiAgICAgIHRoaXMuZW1pdCh7IHR5cGU6ICdjb2luJywgY29sOiBkZXN0LmNvbCwgcm93OiBkZXN0LnJvdyB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBUcmFkZSBjYXJ0IGFycml2YWw6IHJlcGxlbmlzaCBncmFpbiAmIGNvbGxlY3QgcHJvdmluY2lhbCBjdXN0b21zIGRlbmFyaWlcbiAgICBkZXN0LmdyYWluTGV2ZWwgPSBNYXRoLm1pbigxMDAsIGRlc3QuZ3JhaW5MZXZlbCArIDM0KTtcbiAgICBjb25zdCBmcm9tQ2l0eSA9IHRoaXMuZ2V0Q2l0eUJ5SWQoY2FydC5mcm9tQ2l0eUlkKTtcbiAgICBpZiAoZnJvbUNpdHkpIHtcbiAgICAgIGZyb21DaXR5LmdyYWluTGV2ZWwgPSBNYXRoLm1pbigxMDAsIGZyb21DaXR5LmdyYWluTGV2ZWwgKyAxNCk7XG4gICAgfVxuXG4gICAgaWYgKGRlc3QucmlvdGluZyB8fCAoZnJvbUNpdHkgJiYgZnJvbUNpdHkucmlvdGluZykpIHtcbiAgICAgIHRoaXMuYWRkTm90aWNlKGRlc3QuY29sLCBkZXN0LnJvdywgJ0N1c3RvbXMgQmxvY2tlZCAoUmlvdCknLCAnI2ZmOWYxYycpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHBhdmVkUmF0aW8gPSBjYXJ0LnRvdGFsU3RlcHMgPiAwID8gY2FydC5wYXZlZFN0ZXBzIC8gY2FydC50b3RhbFN0ZXBzIDogMDtcbiAgICBjb25zdCBiYXNlVGFyaWZmID0gMTYgKyBNYXRoLm1pbigxOCwgY2FydC50b3RhbFN0ZXBzICogMik7XG4gICAgY29uc3QgcGF2ZWRCb251cyA9IE1hdGgucm91bmQoYmFzZVRhcmlmZiAqIDAuOSAqIHBhdmVkUmF0aW8pO1xuICAgIGNvbnN0IGZyb250aWVyUGVuYWx0eSA9IHBhdmVkUmF0aW8gPCAwLjUgPyAtNiA6IDA7XG4gICAgY29uc3QgcGF5b3V0ID0gTWF0aC5tYXgoMTAsIGJhc2VUYXJpZmYgKyBwYXZlZEJvbnVzICsgZnJvbnRpZXJQZW5hbHR5KTtcblxuICAgIHRoaXMuZGVuYXJpaSArPSBwYXlvdXQ7XG4gICAgdGhpcy50b3RhbERlbmFyaWlFYXJuZWQgKz0gcGF5b3V0O1xuICAgIHRoaXMuYWRkTm90aWNlKGRlc3QuY29sLCBkZXN0LnJvdywgYCske3BheW91dH0gRGVuYXJpaWAsICcjZmZlMDY2Jyk7XG4gICAgdGhpcy5lbWl0KHsgdHlwZTogJ2NvaW4nLCBjb2w6IGRlc3QuY29sLCByb3c6IGRlc3Qucm93LCBhbW91bnQ6IHBheW91dCB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcEd1YXJkcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IHRoaXMuZ3VhcmRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5ndWFyZHNbaV07XG4gICAgICBjb25zdCBuZXh0Q29vcmQgPSBnLnBhdGhbZy5wYXRoSW5kZXggKyAxXTtcbiAgICAgIGlmICghbmV4dENvb3JkKSB7XG4gICAgICAgIHRoaXMuZ3VhcmRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjb25zdCBuZXh0VGlsZSA9IHRoaXMudGlsZXNbbmV4dENvb3JkLnJvd11bbmV4dENvb3JkLmNvbF07XG4gICAgICBjb25zdCBzcGVlZCA9IG5leHRUaWxlLmhhc1JvYWQgJiYgIW5leHRUaWxlLnJvYWREYW1hZ2VkID8gNC4yIDogMS45O1xuICAgICAgZy5wcm9ncmVzcyArPSBkdCAqIHNwZWVkO1xuICAgICAgaWYgKGcucHJvZ3Jlc3MgPj0gMSkge1xuICAgICAgICBnLnByb2dyZXNzIC09IDE7XG4gICAgICAgIGcucGF0aEluZGV4ICs9IDE7XG4gICAgICAgIGlmIChnLnBhdGhJbmRleCA+PSBnLnBhdGgubGVuZ3RoIC0gMSkge1xuICAgICAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuZ2V0Q2l0eUJ5SWQoZy50YXJnZXRDaXR5SWQpO1xuICAgICAgICAgIGlmICh0YXJnZXQpIHRoaXMuY2FsbUNpdHkodGFyZ2V0KTtcbiAgICAgICAgICB0aGlzLmd1YXJkcy5zcGxpY2UoaSwgMSk7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGNvbnN0IGEgPSBnLnBhdGhbZy5wYXRoSW5kZXhdO1xuICAgICAgY29uc3QgYiA9IGcucGF0aFtnLnBhdGhJbmRleCArIDFdID8/IGE7XG4gICAgICBnLnggPSBhLmNvbCArIChiLmNvbCAtIGEuY29sKSAqIGcucHJvZ3Jlc3M7XG4gICAgICBnLnkgPSBhLnJvdyArIChiLnJvdyAtIGEucm93KSAqIGcucHJvZ3Jlc3M7XG4gICAgICBnLmFuZ2xlID0gTWF0aC5hdGFuMihiLnJvdyAtIGEucm93LCBiLmNvbCAtIGEuY29sKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0WWVhckxhYmVsKCk6IHN0cmluZyB7XG4gICAgLy8gUGF4IFJvbWFuYSBlcmE6IDI3IEJDIC0+IDE4MCBBRCAofjIwNyB5ZWFycyBtYXBwZWQgdG8gcHJvc3Blcml0eS90aW1lKVxuICAgIGNvbnN0IHJhd1llYXIgPSBNYXRoLmZsb29yKC0yNyArIHRoaXMucHJvc3Blcml0eSAqIDIuMDcgKyB0aGlzLmVsYXBzZWRTZWNvbmRzICogMC4xOCk7XG4gICAgaWYgKHJhd1llYXIgPCAwKSByZXR1cm4gYCR7TWF0aC5hYnMocmF3WWVhcil9IEJDYDtcbiAgICBpZiAocmF3WWVhciA9PT0gMCkgcmV0dXJuICcxIEFEJztcbiAgICByZXR1cm4gYCR7cmF3WWVhcn0gQURgO1xuICB9XG5cbiAgcHVibGljIGdldFNuYXBzaG90KCk6IEdhbWVTdGF0ZVNuYXBzaG90IHtcbiAgICBjb25zdCBjaXRpZXNTdXBwbGllZCA9IHRoaXMuY2l0aWVzLmZpbHRlcigoYykgPT4gYy5oYXNXYXRlciAmJiBjLnJvYWRDb25uZWN0ZWRUb1JvbWUgJiYgIWMucmlvdGluZykubGVuZ3RoO1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgcGF1c2VkOiB0aGlzLnBhdXNlZCxcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIHNjb3JlOiBNYXRoLnJvdW5kKHRoaXMudG90YWxEZW5hcmlpRWFybmVkICsgdGhpcy5wcm9zcGVyaXR5ICogMTApLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbCh0aGlzLnN0YWJpbGl0eSAvIDIwKSksXG4gICAgICBkZW5hcmlpOiBNYXRoLmZsb29yKHRoaXMuZGVuYXJpaSksXG4gICAgICBwcm9zcGVyaXR5OiBNYXRoLnJvdW5kKHRoaXMucHJvc3Blcml0eSksXG4gICAgICBzdGFiaWxpdHk6IE1hdGgucm91bmQodGhpcy5zdGFiaWxpdHkpLFxuICAgICAgeWVhckxhYmVsOiB0aGlzLmdldFllYXJMYWJlbCgpLFxuICAgICAgY2l0aWVzU3VwcGxpZWQsXG4gICAgICB0b3RhbENpdGllczogdGhpcy5jaXRpZXMubGVuZ3RoLFxuICAgICAgc2VsZWN0ZWRUb29sOiB0aGlzLnNlbGVjdGVkVG9vbCxcbiAgICAgIHNob3dDb250b3VyczogdGhpcy5zaG93Q29udG91cnMsXG4gICAgICB0b3RhbERlbmFyaWlFYXJuZWQ6IE1hdGguZmxvb3IodGhpcy50b3RhbERlbmFyaWlFYXJuZWQpLFxuICAgICAgdG90YWxCdWlsdDogdGhpcy50b3RhbEJ1aWx0LFxuICAgICAgcmlvdHNDYWxtZWQ6IHRoaXMucmlvdHNDYWxtZWQsXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgdG9vbDogdGhpcy5zZWxlY3RlZFRvb2wsXG4gICAgICAgIGRlbmFyaWk6IE1hdGguZmxvb3IodGhpcy5kZW5hcmlpKSxcbiAgICAgICAgcHJvc3Blcml0eTogTWF0aC5yb3VuZCh0aGlzLnByb3NwZXJpdHkpLFxuICAgICAgICBzdGFiaWxpdHk6IE1hdGgucm91bmQodGhpcy5zdGFiaWxpdHkpLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHsgQXVkaW9Db250cm9sbGVyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBFbXBpcmVTaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IFRvb2xUeXBlIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFRPT0xfR1VJREFOQ0U6IFJlY29yZDxUb29sVHlwZSwgc3RyaW5nPiA9IHtcbiAgcm9hZDogJ1BhdmUgUm9hZCAoMTJkKTogQ2xpY2sgb3IgZHJhZyBvbiBsYW5kIHRvIGxpbmsgY2l0aWVzIHRvIFJvbWEgZm9yIGZhc3QgdHJhZGUgJiByaWNoIGN1c3RvbXMuJyxcbiAgYXF1ZWR1Y3Q6ICdBcXVlZHVjdCAoMThkKTogUm91dGUgZG93bmhpbGwgZnJvbSBtb3VudGFpbiBzcHJpbmdzIChlbGV2IDRcdTIwMTM1KSB0byBjaXRpZXMuIEFyY2hlcyBzcGFuIHZhbGxleXM7IHVwaGlsbCBzdGFsbHMhJyxcbiAgcmVwYWlyOiAnUmVwYWlyICgxMGQpOiBDbGljayBvciBkcmFnIG92ZXIgY3JhY2tlZCByb2FkcyBvciBxdWFrZS1zaGF0dGVyZWQgYXF1ZWR1Y3RzIHRvIHJlc3RvcmUgZmxvdy4nLFxuICBncmFpbjogJ1J1c2ggR3JhaW4gKDMwZCk6IENsaWNrIGEgaHVuZ3J5IG9yIHJpb3RpbmcgY2l0eSB0byBkaXNwYXRjaCBhbiBleHByZXNzIGdyYWluIGNhcnQgZnJvbSBSb21hLicsXG4gIGd1YXJkczogJ0F1eC4gR3VhcmRzICgzNWQpOiBDbGljayBhIHRyb3VibGVkIG9yIHJpb3RpbmcgY2l0eSB0byBtYXJjaCBhbiBhdXhpbGlhcnkgY29ob3J0IGFuZCByZXN0b3JlIG9yZGVyLicsXG59O1xuXG5leHBvcnQgY2xhc3MgVUlPdmVybGF5IHtcbiAgcHJpdmF0ZSBzaW06IEVtcGlyZVNpbXVsYXRpb247XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvQ29udHJvbGxlcjtcblxuICBwcml2YXRlIHRvcEh1ZDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYm90dG9tSHVkOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSB0aXRsZU1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBnYW1lb3Zlck1vZGFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBhbGVydEJhbm5lcjogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ3VpZGFuY2VTdHJpcDogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBodWREZW5hcmlpOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRQYXg6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJhclBheDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkU3RhYmlsaXR5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBiYXJTdGFiaWxpdHk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGh1ZENpdGllczogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkWWVhcjogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5TdXJ2ZXk6IEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blBhdXNlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlOiBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSB0b29sQnV0dG9uczogTm9kZUxpc3RPZjxIVE1MQnV0dG9uRWxlbWVudD47XG5cbiAgcHJpdmF0ZSBhbGVydFRpbWVvdXQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxhc3RTY3JlZW4gPSAnJztcblxuICBjb25zdHJ1Y3RvcihzaW06IEVtcGlyZVNpbXVsYXRpb24sIGF1ZGlvOiBBdWRpb0NvbnRyb2xsZXIpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG5cbiAgICB0aGlzLnRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICAgIHRoaXMuYm90dG9tSHVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2JvdHRvbS1odWQnKSE7XG4gICAgdGhpcy50aXRsZU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLW1vZGFsJykhO1xuICAgIHRoaXMuZ2FtZW92ZXJNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYW1lb3Zlci1tb2RhbCcpITtcbiAgICB0aGlzLmFsZXJ0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsZXJ0LWJhbm5lcicpITtcbiAgICB0aGlzLmd1aWRhbmNlU3RyaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ3VpZGFuY2Utc3RyaXAnKSE7XG5cbiAgICB0aGlzLmh1ZERlbmFyaWkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRlbmFyaWknKSE7XG4gICAgdGhpcy5odWRQYXggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXBheCcpITtcbiAgICB0aGlzLmJhclBheCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItcGF4JykhO1xuICAgIHRoaXMuaHVkU3RhYmlsaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdGFiaWxpdHknKSE7XG4gICAgdGhpcy5iYXJTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXN0YWJpbGl0eScpITtcbiAgICB0aGlzLmh1ZENpdGllcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2l0aWVzJykhO1xuICAgIHRoaXMuaHVkWWVhciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQteWVhcicpITtcblxuICAgIHRoaXMuYnRuU3VydmV5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdXJ2ZXknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICB0aGlzLmJ0blBhdXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wYXVzZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMudG9vbEJ1dHRvbnMgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRvb2wtYnRuJyk7XG5cbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnN5bmMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICBzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snLCAwLjYpO1xuICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKCk7XG4gICAgICB0aGlzLnNob3dBbGVydCgnQ29ubmVjdCBjaXRpZXMgdG8gUm9tYSB3aXRoIFBhdmVkIFJvYWRzIFsxXSAmIE1vdW50YWluIEFxdWVkdWN0cyBbMl0hJywgdHJ1ZSwgNTAwMCk7XG4gICAgICB0aGlzLnN5bmMoKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IHJlc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgICByZXN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNik7XG4gICAgICB0aGlzLnNpbS5yZXNldCgncGxheWluZycpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnRvb2xCdXR0b25zLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY2xpY2snLCAwLjUpO1xuICAgICAgICBjb25zdCB0b29sID0gYnRuLmRhdGFzZXQudG9vbCBhcyBUb29sVHlwZTtcbiAgICAgICAgdGhpcy5zaW0uc2VsZWN0ZWRUb29sID0gdG9vbDtcbiAgICAgICAgdGhpcy5zeW5jKCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuU3VydmV5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNSk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVDb250b3VycygpO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blBhdXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNSk7XG4gICAgICB0aGlzLnNpbS5wYXVzZWQgPSAhdGhpcy5zaW0ucGF1c2VkO1xuICAgICAgdGhpcy5zeW5jKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc3luYygpO1xuICAgIH0pO1xuXG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICBzdGFydEJ0bi5jbGljaygpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgICAgaWYgKGUua2V5ID09PSAnMScpIHRoaXMuc2VsZWN0VG9vbCgncm9hZCcpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICcyJykgdGhpcy5zZWxlY3RUb29sKCdhcXVlZHVjdCcpO1xuICAgICAgZWxzZSBpZiAoZS5rZXkgPT09ICczJykgdGhpcy5zZWxlY3RUb29sKCdyZXBhaXInKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnNCcpIHRoaXMuc2VsZWN0VG9vbCgnZ3JhaW4nKTtcbiAgICAgIGVsc2UgaWYgKGUua2V5ID09PSAnNScpIHRoaXMuc2VsZWN0VG9vbCgnZ3VhcmRzJyk7XG4gICAgICBlbHNlIGlmIChlLmtleSA9PT0gJ2UnIHx8IGUua2V5ID09PSAnRScpIHtcbiAgICAgICAgdGhpcy5zaW0udG9nZ2xlQ29udG91cnMoKTtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdjbGljaycsIDAuNDUpO1xuICAgICAgICB0aGlzLnN5bmMoKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcgJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuc2ltLnBhdXNlZCA9ICF0aGlzLnNpbS5wYXVzZWQ7XG4gICAgICAgIHRoaXMuc3luYygpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMuc3luYygpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5zaW0ub25FdmVudCgoZXYpID0+IHtcbiAgICAgIGlmIChldi50eXBlID09PSAncGF2ZScpIHRoaXMuYXVkaW8ucGxheVNmeCgncGF2ZScsIDAuNjUpO1xuICAgICAgZWxzZSBpZiAoZXYudHlwZSA9PT0gJ2FxdWVkdWN0JykgdGhpcy5hdWRpby5wbGF5U2Z4KCdhcXVlZHVjdCcsIDAuNyk7XG4gICAgICBlbHNlIGlmIChldi50eXBlID09PSAncmVwYWlyJykgdGhpcy5hdWRpby5wbGF5U2Z4KCdyZXBhaXInLCAwLjY1KTtcbiAgICAgIGVsc2UgaWYgKGV2LnR5cGUgPT09ICdjb2luJykgdGhpcy5hdWRpby5wbGF5U2Z4KCdjb2luJywgMC41NSk7XG4gICAgICBlbHNlIGlmIChldi50eXBlID09PSAnZGlzcGF0Y2gnIHx8IGV2LnR5cGUgPT09ICdjYWxtZWQnKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZGlzcGF0Y2gnLCAwLjY1KTtcbiAgICAgICAgaWYgKGV2Lm1lc3NhZ2UpIHRoaXMuc2hvd0FsZXJ0KGV2Lm1lc3NhZ2UsIHRydWUsIDM2MDApO1xuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAncXVha2Vfd2FybicpIHtcbiAgICAgICAgaWYgKGV2Lm1lc3NhZ2UpIHRoaXMuc2hvd0FsZXJ0KGV2Lm1lc3NhZ2UsIGZhbHNlLCAzMDAwKTtcbiAgICAgIH0gZWxzZSBpZiAoZXYudHlwZSA9PT0gJ3F1YWtlJykge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3F1YWtlJywgMC44NSk7XG4gICAgICAgIGlmIChldi5tZXNzYWdlKSB0aGlzLnNob3dBbGVydChldi5tZXNzYWdlLCBmYWxzZSwgNTIwMCk7XG4gICAgICB9IGVsc2UgaWYgKGV2LnR5cGUgPT09ICdyaW90Jykge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3Jpb3QnLCAwLjc4KTtcbiAgICAgICAgaWYgKGV2Lm1lc3NhZ2UpIHRoaXMuc2hvd0FsZXJ0KGV2Lm1lc3NhZ2UsIGZhbHNlLCA1MjAwKTtcbiAgICAgIH0gZWxzZSBpZiAoZXYudHlwZSA9PT0gJ3N0YWxsZWQnKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZXJyb3InLCAwLjYpO1xuICAgICAgICBpZiAoZXYubWVzc2FnZSkgdGhpcy5zaG93QWxlcnQoZXYubWVzc2FnZSwgZmFsc2UsIDQ1MDApO1xuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnZXJyb3InKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnZXJyb3InLCAwLjUpO1xuICAgICAgfSBlbHNlIGlmIChldi50eXBlID09PSAndmljdG9yeScpIHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd2aWN0b3J5JywgMC44NSk7XG4gICAgICB9IGVsc2UgaWYgKGV2LnR5cGUgPT09ICdkZWZlYXQnKSB7XG4gICAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgncmlvdCcsIDAuODUpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzZWxlY3RUb29sKHRvb2w6IFRvb2xUeXBlKTogdm9pZCB7XG4gICAgdGhpcy5zaW0uc2VsZWN0ZWRUb29sID0gdG9vbDtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2NsaWNrJywgMC40NSk7XG4gICAgdGhpcy5zeW5jKCk7XG4gIH1cblxuICBwdWJsaWMgc2hvd0FsZXJ0KG1lc3NhZ2U6IHN0cmluZywgaXNJbmZvOiBib29sZWFuLCBkdXJhdGlvbk1zID0gNDIwMCk6IHZvaWQge1xuICAgIHRoaXMuYWxlcnRCYW5uZXIudGV4dENvbnRlbnQgPSBtZXNzYWdlO1xuICAgIHRoaXMuYWxlcnRCYW5uZXIuY2xhc3NMaXN0LnRvZ2dsZSgnaW5mbycsIGlzSW5mbyk7XG4gICAgdGhpcy5hbGVydEJhbm5lci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgaWYgKHRoaXMuYWxlcnRUaW1lb3V0ICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuYWxlcnRUaW1lb3V0KTtcbiAgICB9XG4gICAgdGhpcy5hbGVydFRpbWVvdXQgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLmFsZXJ0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9LCBkdXJhdGlvbk1zKTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5nZXRTbmFwc2hvdCgpO1xuXG4gICAgLy8gU2NyZWVuIHZpc2liaWxpdHlcbiAgICBpZiAocy5zY3JlZW4gIT09IHRoaXMubGFzdFNjcmVlbikge1xuICAgICAgdGhpcy5sYXN0U2NyZWVuID0gcy5zY3JlZW47XG4gICAgICB0aGlzLnRpdGxlTW9kYWwuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgcy5zY3JlZW4gIT09ICd0aXRsZScpO1xuICAgICAgdGhpcy5nYW1lb3Zlck1vZGFsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHMuc2NyZWVuICE9PSAnZ2FtZW92ZXInKTtcbiAgICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHMuc2NyZWVuICE9PSAncGxheWluZycpO1xuICAgICAgdGhpcy5ib3R0b21IdWQuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgcy5zY3JlZW4gIT09ICdwbGF5aW5nJyk7XG5cbiAgICAgIGlmIChzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgICBjb25zdCB0aXRsZUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgICAgICAgY29uc3Qgc3ViRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN1YnRpdGxlJykhO1xuICAgICAgICBjb25zdCBkZXNjRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRlc2MnKSE7XG4gICAgICAgIGlmIChzLnZpY3RvcnkpIHtcbiAgICAgICAgICBzdWJFbC50ZXh0Q29udGVudCA9ICdUd28gQ2VudHVyaWVzIG9mIFByb3NwZXJpdHknO1xuICAgICAgICAgIHRpdGxlRWwudGV4dENvbnRlbnQgPSAnUGF4IFJvbWFuYSBBY2hpZXZlZCEnO1xuICAgICAgICAgIGRlc2NFbC50ZXh0Q29udGVudCA9XG4gICAgICAgICAgICAnWW91ciBzdG9uZSBoaWdod2F5cywgZ3Jhdml0eS1mZWQgYXF1ZWR1Y3QgYXJjaGVzLCBhbmQgc3dpZnQgaW1wZXJpYWwgbG9naXN0aWNzIHVuaXRlZCBCcml0YWluIHRvIFN5cmlhIGluIGxhc3RpbmcgcGVhY2UuJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzdWJFbC50ZXh0Q29udGVudCA9ICdQcm92aW5jaWFsIFVucmVzdCc7XG4gICAgICAgICAgdGl0bGVFbC50ZXh0Q29udGVudCA9ICdFbXBpcmUgRnJhY3R1cmVkJztcbiAgICAgICAgICBkZXNjRWwudGV4dENvbnRlbnQgPVxuICAgICAgICAgICAgJ1Byb2xvbmdlZCBzaG9ydGFnZXMgYW5kIHVuY2FsbWVkIHJpb3RzIGVyb2RlZCBpbXBlcmlhbCBzdGFiaWxpdHkuIFJlLXNpZ2h0IHlvdXIgZ3JvbWEgYW5kIHJlYnVpbGQgc3Ryb25nZXIhJztcbiAgICAgICAgfVxuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWRlbmFyaWknKSEudGV4dENvbnRlbnQgPSBgJHtzLnRvdGFsRGVuYXJpaUVhcm5lZH1gO1xuICAgICAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWJ1aWx0JykhLnRleHRDb250ZW50ID0gYCR7cy50b3RhbEJ1aWx0fWA7XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtY2l0aWVzJykhLnRleHRDb250ZW50ID0gYCR7cy5jaXRpZXNTdXBwbGllZH0gLyAke3MudG90YWxDaXRpZXN9YDtcbiAgICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1jYWxtZWQnKSEudGV4dENvbnRlbnQgPSBgJHtzLnJpb3RzQ2FsbWVkfWA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHRvcCBIVUQgdmFsdWVzXG4gICAgdGhpcy5odWREZW5hcmlpLnRleHRDb250ZW50ID0gYCR7cy5kZW5hcmlpfWA7XG4gICAgdGhpcy5odWRQYXgudGV4dENvbnRlbnQgPSBgJHtzLnByb3NwZXJpdHl9JWA7XG4gICAgdGhpcy5iYXJQYXguc3R5bGUud2lkdGggPSBgJHtzLnByb3NwZXJpdHl9JWA7XG4gICAgdGhpcy5odWRTdGFiaWxpdHkudGV4dENvbnRlbnQgPSBgJHtzLnN0YWJpbGl0eX0lYDtcbiAgICB0aGlzLmJhclN0YWJpbGl0eS5zdHlsZS53aWR0aCA9IGAke3Muc3RhYmlsaXR5fSVgO1xuICAgIHRoaXMuYmFyU3RhYmlsaXR5LmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCBzLnN0YWJpbGl0eSA8IDYwICYmIHMuc3RhYmlsaXR5ID49IDMwKTtcbiAgICB0aGlzLmJhclN0YWJpbGl0eS5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBzLnN0YWJpbGl0eSA8IDMwKTtcbiAgICB0aGlzLmh1ZFN0YWJpbGl0eS5jbGFzc0xpc3QudG9nZ2xlKCdjcmltc29uJywgcy5zdGFiaWxpdHkgPCAzNSk7XG4gICAgdGhpcy5odWRDaXRpZXMudGV4dENvbnRlbnQgPSBgJHtzLmNpdGllc1N1cHBsaWVkfSAvICR7cy50b3RhbENpdGllc31gO1xuICAgIHRoaXMuaHVkWWVhci50ZXh0Q29udGVudCA9IHMueWVhckxhYmVsO1xuXG4gICAgLy8gQnV0dG9ucyAmIGFjdGl2ZSB0b29sIHN0YXRlXG4gICAgdGhpcy5idG5TdXJ2ZXkuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgcy5zaG93Q29udG91cnMpO1xuICAgIHRoaXMuYnRuUGF1c2UuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgcy5wYXVzZWQpO1xuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzLnBhdXNlZCA/ICdSZXN1bWUnIDogJ1BhdXNlJztcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdNdXRlZCcgOiAnU291bmQnO1xuICAgIHRoaXMuYnRuTXV0ZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSk7XG5cbiAgICB0aGlzLnRvb2xCdXR0b25zLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ3NlbGVjdGVkJywgYnRuLmRhdGFzZXQudG9vbCA9PT0gcy5zZWxlY3RlZFRvb2wpO1xuICAgIH0pO1xuICAgIHRoaXMuZ3VpZGFuY2VTdHJpcC50ZXh0Q29udGVudCA9IFRPT0xfR1VJREFOQ0Vbcy5zZWxlY3RlZFRvb2xdO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG1CQUFPLEdBQUc7QUFBQSxVQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNKLENBQUM7QUFBQSxFQUNIO0FBRUEsV0FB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R0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFBQSxJQUMzRCxDQUFDLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLElBQzNELENBQUMsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsSUFDM0QsQ0FBQyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFBQSxJQUMzRCxDQUFDLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLElBQzNELENBQUMsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsRUFDN0Q7QUFFTyxNQUFNLGlCQUFtSjtBQUFBLElBQzlKLEVBQUUsSUFBSSxhQUFhLE1BQU0sYUFBYSxVQUFVLGFBQWEsS0FBSyxHQUFHLEtBQUssR0FBRyxXQUFXLE1BQU07QUFBQSxJQUM5RixFQUFFLElBQUksWUFBWSxNQUFNLFlBQVksVUFBVSxVQUFVLEtBQUssR0FBRyxLQUFLLEdBQUcsV0FBVyxNQUFNO0FBQUEsSUFDekYsRUFBRSxJQUFJLFFBQVEsTUFBTSxRQUFRLFVBQVUsVUFBVSxLQUFLLEdBQUcsS0FBSyxHQUFHLFdBQVcsS0FBSztBQUFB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LFdBQVc7QUFBQSxRQUNULFVBQVUsQ0FBQyxNQUFtQjtBQUM1Qix5Q0FBK0IsQ0FBQztBQUNoQyxZQUFFLFFBQVEsaUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDcEQsY0FBRSxlQUFlO0FBQ2pCLGdCQUFJLFNBQVM7QUFDYixlQUFHLEtBQUs7QUFBQSxVQUNWLENBQUM7QUFBQSxRQUNIO0FBQUEsTUFDRjtBQUFBLE1BQ0EsT0FBTyxDQUFDO0FBQUEsSUFDVixDQUFDO0FBRUQsU0FBSyxNQUFNLElBQUksYUFBYSxXQUFXLE1BQU07QUFBQSxNQUMzQztBQUFBLE1BQ0EsZ0JBQWdCLE1BQU0sR0FBRyxLQUFLO0FBQUEsSUFDaEMsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxJQUFJLFlBQVk7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixjQUFJLEtBQUssRUFBRTtBQUFBLFFBQ2I7QUFDQSxXQUFHLEtBQUs7QUFBQSxNQUNWO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxVQUFVO0FBQ2QsV0FBRyxLQUFLO0FBQUEsTUFDVjtBQUFBLE1BQ0EsVUFBVTtBQUNSLFlBQUksTUFBTSxTQUFTO0FBQ25CLFdBQUcsS0FBSztBQUFBLE1BQ1Y7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFNBQVM7QUFDYixXQUFHLEtBQUs7QUFBQSxNQUNWO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxTQUFTO0FBQ2IsV0FBRyxLQUFLO0FBQUEsTUFDVjtBQUFBLE1BQ0EsV0FBVyxNQUFnQjtBQUN6QixZQUFJLGVBQWU7QUFDbkIsV0FBRyxLQUFLO0FBQUEsTUFDVjtBQUFBLE1BQ0EsWUFBWSxLQUFhLEtBQWE7QUFDcEMsY0FBTSxLQUFLLElBQUksWUFBWSxLQUFLLEdBQUc7QUFDbkMsV0FBRyxLQUFLO0FBQ1IsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLGVBQWU7QUFDYixZQUFJLGtCQUFrQjtBQUN0QixXQUFHLEtBQUs7QUFBQSxNQUNWO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
