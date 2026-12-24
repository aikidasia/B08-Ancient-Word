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

  // ../tmp/pf-build-phaser-shim-AOmVIZ/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-AOmVIZ/phaser-global-shim.cjs"(exports, module) {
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
  var AegeanAudio = class {
    audio;
    bgmLoaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "aegean_supply_lines_muted"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmLoaded) {
        this.bgmLoaded = true;
        this.audio.load({ bgm: "assets/audio/aegean_theme.mp3" }).then(() => {
          if (!this.bgmStarted) {
            this.bgmStarted = true;
            this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
          }
        }).catch(() => {
        });
      } else if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 400 });
      }
    }
    toggleMute() {
      this.audio.unlock();
      return this.audio.toggleMute();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    /** Crisp bronze/parchment UI click */
    playClick() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(260, now + 0.06);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.065);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.07);
    }
    /** Trireme oar stroke & Aegean water splash */
    playOarSplash() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const dur = 0.24;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.09));
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(750, now);
      filter.frequency.exponentialRampToValueAtTime(320, now + dur);
      filter.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.32, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + dur);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      noise.start(now);
      const thud = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thud.type = "sine";
      thud.frequency.setValueAtTime(145, now);
      thud.frequency.exponentialRampToValueAtTime(68, now + 0.11);
      thudGain.gain.setValueAtTime(0.18, now);
      thudGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.12);
      thud.connect(thudGain);
      thudGain.connect(dest);
      thud.start(now);
      thud.stop(now + 0.13);
    }
    /** Silver drachma coin clink */
    playCoinClink() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const freqs = [1568, 2093];
      freqs.forEach((f, idx) => {
        const start = now + idx * 0.055;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, start);
        gain.gain.setValueAtTime(0.18, start);
        gain.gain.exponentialRampToValueAtTime(1e-3, start + 0.22);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(start);
        osc.stop(start + 0.23);
      });
    }
    /** Bronze war horn & frame drum for Spartan raids, revolts, or combat */
    playWarHorn() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const horn = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      horn.type = "sawtooth";
      horn.frequency.setValueAtTime(165, now);
      horn.frequency.linearRampToValueAtTime(220, now + 0.14);
      horn.frequency.setValueAtTime(218, now + 0.36);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(680, now);
      gain.gain.setValueAtTime(1e-3, now);
      gain.gain.linearRampToValueAtTime(0.22, now + 0.07);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.5);
      horn.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      horn.start(now);
      horn.stop(now + 0.52);
      const drum = ctx.createOscillator();
      const drumGain = ctx.createGain();
      drum.type = "sine";
      drum.frequency.setValueAtTime(110, now);
      drum.frequency.exponentialRampToValueAtTime(48, now + 0.18);
      drumGain.gain.setValueAtTime(0.32, now);
      drumGain.gain.exponentialRampToValueAtTime(1e-3, now + 0.2);
      drum.connect(drumGain);
      drumGain.connect(dest);
      drum.start(now);
      drum.stop(now + 0.21);
    }
    /** Season transition lyre chord */
    playSeasonChime() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const notes = [293.66, 349.23, 440, 587.33];
      notes.forEach((freq, i) => {
        const t = now + i * 0.06;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(0.14, t);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.35);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(t);
        osc.stop(t + 0.36);
      });
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/mapData.ts
  var MAP_COLS = 11;
  var MAP_ROWS = 7;
  function hexId(col, row) {
    return `${col},${row}`;
  }
  function oddRToAxial(col, row) {
    const q = col - (row - (row & 1) >> 1);
    return { q, r: row };
  }
  function hexDistance(c1, r1, c2, r2) {
    const a = oddRToAxial(c1, r1);
    const b = oddRToAxial(c2, r2);
    return (Math.abs(a.q - b.q) + Math.abs(a.q + a.r - b.q - b.r) + Math.abs(a.r - b.r)) / 2;
  }
  var EVEN_ROW_DIRS = [
    [1, 0],
    [0, -1],
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, 1]
  ];
  var ODD_ROW_DIRS = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [0, 1],
    [1, 1]
  ];
  function getNeighborCoords(col, row) {
    const dirs = (row & 1) === 1 ? ODD_ROW_DIRS : EVEN_ROW_DIRS;
    const out = [];
    for (const [dc, dr] of dirs) {
      const nc = col + dc;
      const nr = row + dr;
      if (nc >= 0 && nc < MAP_COLS && nr >= 0 && nr < MAP_ROWS) {
        out.push({ col: nc, row: nr });
      }
    }
    return out;
  }
  var GRAIN_LANE_COORDS = [
    { col: 9, row: 0 },
    { col: 8, row: 1 },
    { col: 7, row: 1 },
    { col: 6, row: 1 },
    { col: 5, row: 1 },
    { col: 4, row: 2 },
    { col: 3, row: 2 },
    { col: 2, row: 2 }
  ];
  var ATHENS_COORD = { col: 2, row: 2 };
  var SPARTA_COORD = { col: 1, row: 4 };
  var HELLESPONT_COORD = { col: 9, row: 0 };
  var LAND_HEXES = /* @__PURE__ */ new Set([
    "0,0",
    "1,0",
    "2,0",
    "3,0",
    // Macedonia / Thrace
    "0,1",
    "1,1",
    // Thessaly
    "0,2",
    "1,2",
    // Boeotia
    "10,0",
    "10,1",
    "10,2",
    "10,3",
    "10,4",
    "10,5",
    // Asia Minor / Anatolia
    "3,6",
    "4,6",
    "5,6"
    // Crete
  ]);
  var PELOPONNESE_HEXES = /* @__PURE__ */ new Set([
    "0,3",
    "1,3",
    // Corinth & Megara (bordering Attica)
    "0,4",
    // Arcadia
    "0,5",
    "1,5"
    // Laconia / Messenia
  ]);
  var ISLAND_SPECS = [
    { col: 8, row: 2, id: "lesbos", name: "Lesbos", loyalty: 74, baseSilver: 14 },
    { col: 8, row: 3, id: "chios", name: "Chios", loyalty: 80, baseSilver: 13 },
    { col: 5, row: 4, id: "naxos", name: "Naxos", loyalty: 68, baseSilver: 12 },
    { col: 8, row: 4, id: "samos", name: "Samos", loyalty: 72, baseSilver: 15 },
    { col: 9, row: 6, id: "rhodes", name: "Rhodes", loyalty: 76, baseSilver: 18 }
  ];
  function createInitialHexes() {
    const grainSet = new Set(GRAIN_LANE_COORDS.map((c) => hexId(c.col, c.row)));
    const islandMap = /* @__PURE__ */ new Map();
    for (const isl of ISLAND_SPECS) {
      islandMap.set(hexId(isl.col, isl.row), isl);
    }
    const hexes = [];
    for (let row = 0; row < MAP_ROWS; row++) {
      for (let col = 0; col < MAP_COLS; col++) {
        const id = hexId(col, row);
        const isGrainLane = grainSet.has(id);
        if (col === ATHENS_COORD.col && row === ATHENS_COORD.row) {
          hexes.push({
            col,
            row,
            id,
            terrain: "athens",
            name: "Athens & Long Walls",
            isGrainLane: true
          });
        } else if (col === SPARTA_COORD.col && row === SPARTA_COORD.row) {
          hexes.push({
            col,
            row,
            id,
            terrain: "sparta",
            name: "Sparta (Peloponnese)",
            isGrainLane: false
          });
        } else if (col === HELLESPONT_COORD.col && row === HELLESPONT_COORD.row) {
          hexes.push({
            col,
            row,
            id,
            terrain: "grain_port",
            name: "Hellespont Grain Gate",
            isGrainLane: true
          });
        } else if (islandMap.has(id)) {
          const spec = islandMap.get(id);
          hexes.push({
            col,
            row,
            id,
            terrain: "island",
            name: spec.name,
            isGrainLane,
            islandId: spec.id,
            loyalty: spec.loyalty,
            tribute: "standard",
            status: "loyal",
            baseSilver: spec.baseSilver
          });
        } else if (PELOPONNESE_HEXES.has(id)) {
          const regionNames = {
            "0,3": "Corinth",
            "1,3": "Megara Isthmus",
            "0,4": "Arcadia",
            "0,5": "Messenia",
            "1,5": "Laconia Coast"
          };
          hexes.push({
            col,
            row,
            id,
            terrain: "peloponnese",
            name: regionNames[id] || "Peloponnese",
            isGrainLane: false
          });
        } else if (LAND_HEXES.has(id)) {
          let name = "Aegean Coast";
          if (row === 0 && col <= 3) name = "Thrace & Macedonia";
          else if (col === 10) name = "Ionian Coast (Asia Minor)";
          else if (row === 6) name = "Crete";
          else name = "Mainland Greece";
          hexes.push({
            col,
            row,
            id,
            terrain: "land",
            name,
            isGrainLane: false
          });
        } else {
          const seaName = isGrainLane ? "Black Sea Grain Lane" : "Aegean Sea";
          hexes.push({
            col,
            row,
            id,
            terrain: "sea",
            name: seaName,
            isGrainLane
          });
        }
      }
    }
    return hexes;
  }
  function createInitialUnits() {
    return [
      {
        id: "fleet_piraeus",
        name: "1st Trireme Squadron",
        faction: "athens",
        kind: "trireme",
        col: 3,
        row: 2,
        strength: 100,
        maxMoves: 3,
        movesLeft: 3,
        isOverextended: false
      },
      {
        id: "fleet_aegean",
        name: "2nd Delian Squadron",
        faction: "athens",
        kind: "trireme",
        col: 6,
        row: 3,
        strength: 100,
        maxMoves: 3,
        movesLeft: 3,
        isOverextended: false
      },
      {
        id: "supply_convoy_1",
        name: "Black Sea Grain Convoy",
        faction: "athens",
        kind: "supply",
        col: 6,
        row: 1,
        strength: 80,
        maxMoves: 2,
        movesLeft: 2,
        isOverextended: false
      },
      {
        id: "sparta_phalanx",
        name: "Spartan Hoplite Phalanx",
        faction: "sparta",
        kind: "hoplite",
        col: 1,
        row: 3,
        strength: 100,
        maxMoves: 1,
        movesLeft: 1
      },
      {
        id: "sparta_raider_1",
        name: "Corinthian Raider Galley",
        faction: "sparta",
        kind: "raider",
        col: 3,
        row: 5,
        strength: 70,
        maxMoves: 2,
        movesLeft: 2
      }
    ];
  }

  // src/scenes/MapScene.ts
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    audio;
    ui;
    bgImage;
    landGfx;
    gridGfx;
    laneGfx;
    highlightGfx;
    fxGfx;
    landmarkContainer;
    unitContainer;
    unitBundles = /* @__PURE__ */ new Map();
    hexRadius = 42;
    originX = 120;
    originY = 120;
    animTime = 0;
    tremorTime = 0;
    raidFlashTime = 0;
    combatBursts = [];
    resizeHandler;
    gamepadCooldown = 0;
    constructor() {
      super("MapScene");
    }
    init(data) {
      if (data?.sim) this.sim = data.sim;
      if (data?.audio) this.audio = data.audio;
      if (data?.ui) this.ui = data.ui;
      this.unitBundles.clear();
      this.combatBursts = [];
      this.animTime = 0;
      this.tremorTime = 0;
      this.raidFlashTime = 0;
    }
    preload() {
      if (!this.textures.exists("aegean_sea")) {
        this.load.image("aegean_sea", "assets/backgrounds/aegean_sea.png");
      }
      if (!this.textures.exists("trireme_athens")) {
        this.load.image("trireme_athens", "assets/sprites/trireme_athens.png");
      }
      if (!this.textures.exists("supply_ship")) {
        this.load.image("supply_ship", "assets/sprites/supply_ship.png");
      }
      if (!this.textures.exists("trireme_sparta")) {
        this.load.image("trireme_sparta", "assets/sprites/trireme_sparta.png");
      }
      if (!this.textures.exists("hoplite_sparta")) {
        this.load.image("hoplite_sparta", "assets/sprites/hoplite_sparta.png");
      }
      if (!this.textures.exists("athens_city")) {
        this.load.image("athens_city", "assets/sprites/athens_city.png");
      }
      if (!this.textures.exists("island_polis")) {
        this.load.image("island_polis", "assets/sprites/island_polis.png");
      }
      if (!this.textures.exists("sparta_city")) {
        this.load.image("sparta_city", "assets/sprites/sparta_city.png");
      }
    }
    create() {
      this.bgImage = this.add.image(0, 0, "aegean_sea").setOrigin(0.5, 0.5).setDepth(0);
      this.landGfx = this.add.graphics().setDepth(2);
      this.gridGfx = this.add.graphics().setDepth(3);
      this.laneGfx = this.add.graphics().setDepth(4);
      this.highlightGfx = this.add.graphics().setDepth(5);
      this.landmarkContainer = this.add.container(0, 0).setDepth(6);
      this.unitContainer = this.add.container(0, 0).setDepth(8);
      this.fxGfx = this.add.graphics().setDepth(10);
      this.input.on("pointerdown", (pointer) => {
        if (this.sim.state.screen !== "playing") return;
        this.audio.unlockAndStartBgm();
        const hit = this.pixelToNearestHex(pointer.x, pointer.y);
        if (hit) {
          const res = this.sim.selectHex(hit.col, hit.row);
          this.applyActionFeedback(res);
        }
      });
      this.input.keyboard?.on("keydown", (ev) => {
        if (this.sim.state.screen !== "playing") return;
        if (ev.code === "Escape") {
          this.sim.state.selectedUnitId = null;
          this.refreshAll();
        } else if (ev.code === "KeyE") {
          const res = this.sim.endSeason();
          this.applyActionFeedback(res);
        } else if (ev.code === "KeyH") {
          this.ui.openHelp();
        }
      });
      this.computeLayout(this.scale.width, this.scale.height);
      this.refreshAll();
      this.resizeHandler = (gameSize) => {
        this.computeLayout(gameSize.width, gameSize.height);
        this.refreshAll();
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.animTime += dt;
      for (const [id, bundle] of this.unitBundles) {
        const unit = this.sim.getUnitById(id);
        if (!unit) continue;
        if (unit.kind !== "hoplite") {
          const phase = id.length * 1.3 + unit.col * 0.7;
          bundle.sprite.y = Math.sin(this.animTime * 2.2 + phase) * 2.2;
          bundle.sprite.angle = Math.sin(this.animTime * 1.5 + phase) * 2.5;
        }
      }
      this.drawSupplyLines();
      this.drawDynamicFx(dt);
      this.pollGamepad(dt);
    }
    applyActionFeedback(res) {
      if (res.sound === "click") this.audio.playClick();
      else if (res.sound === "oar") this.audio.playOarSplash();
      else if (res.sound === "coin") this.audio.playCoinClink();
      else if (res.sound === "horn") this.audio.playWarHorn();
      else if (res.sound === "season") this.audio.playSeasonChime();
      if (res.combatHex) {
        this.combatBursts.push({ col: res.combatHex.col, row: res.combatHex.row, t: 0 });
      }
      if (res.raidAthens) {
        this.raidFlashTime = 1.6;
        this.cameras.main.shake(260, 5e-3);
      }
      if (res.tremor) {
        this.tremorTime = 2.2;
        this.cameras.main.shake(420, 8e-3);
      }
      this.refreshAll();
      if (!res.ok && res.message) {
        this.ui.setBanner(res.message);
      }
    }
    refreshAll() {
      if (!this.landGfx || !this.sim) return;
      this.drawTerrainAndGrid();
      this.rebuildLandmarks();
      this.syncUnitTokens();
      this.drawHighlights();
      this.drawSupplyLines();
      this.ui.render(this.sim);
    }
    computeLayout(viewW, viewH) {
      if (this.bgImage) {
        const scaleX = viewW / this.bgImage.width;
        const scaleY = viewH / this.bgImage.height;
        const cover = Math.max(scaleX, scaleY);
        this.bgImage.setPosition(viewW / 2, viewH / 2).setScale(cover);
      }
      const topSafe = viewH < 460 ? 66 : 112;
      const bottomSafe = viewH < 460 ? 74 : 104;
      const sideSafe = viewW < 900 ? 24 : 52;
      const availW = Math.max(260, viewW - sideSafe * 2);
      const availH = Math.max(180, viewH - topSafe - bottomSafe);
      const radiusByW = availW / (Math.sqrt(3) * (MAP_COLS + 0.5));
      const radiusByH = availH / (1.5 * (MAP_ROWS - 1) + 2);
      this.hexRadius = Math.max(22, Math.min(56, Math.min(radiusByW, radiusByH)));
      const totalW = Math.sqrt(3) * (MAP_COLS + 0.5) * this.hexRadius;
      const totalH = (1.5 * (MAP_ROWS - 1) + 2) * this.hexRadius;
      this.originX = (viewW - totalW) / 2 + Math.sqrt(3) / 2 * this.hexRadius;
      this.originY = topSafe + (availH - totalH) / 2 + this.hexRadius;
    }
    hexToPixel(col, row) {
      const x = this.originX + this.hexRadius * Math.sqrt(3) * (col + (row & 1 ? 0.5 : 0));
      const y = this.originY + this.hexRadius * 1.5 * row;
      return { x, y };
    }
    pixelToNearestHex(px, py) {
      let best = null;
      let bestDistSq = this.hexRadius * this.hexRadius * 1.05;
      for (const h of this.sim.state.hexes) {
        const p = this.hexToPixel(h.col, h.row);
        const dx = px - p.x;
        const dy = py - p.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < bestDistSq) {
          bestDistSq = d2;
          best = h;
        }
      }
      return best;
    }
    hexCorners(cx, cy, r) {
      const pts = [];
      for (let i = 0; i < 6; i++) {
        const angle = import_phaser.default.Math.DegToRad(60 * i - 30);
        pts.push(new import_phaser.default.Math.Vector2(cx + r * Math.cos(angle), cy + r * Math.sin(angle)));
      }
      return pts;
    }
    drawTerrainAndGrid() {
      this.landGfx.clear();
      this.gridGfx.clear();
      const r = this.hexRadius;
      for (const h of this.sim.state.hexes) {
        const { x, y } = this.hexToPixel(h.col, h.row);
        const pts = this.hexCorners(x, y, r - 1);
        if (h.terrain === "land" || h.terrain === "peloponnese" || h.terrain === "sparta" || h.terrain === "athens") {
          const outer = this.hexCorners(x, y, r + 2.5);
          this.landGfx.fillStyle(10405065, 0.35);
          this.landGfx.fillPoints(outer, true);
          let fillColor = 15260864;
          if (h.terrain === "peloponnese" || h.terrain === "sparta") fillColor = 14600368;
          if (h.terrain === "athens") fillColor = 15721935;
          this.landGfx.fillStyle(fillColor, 0.94);
          this.landGfx.fillPoints(pts, true);
          const inner = this.hexCorners(x, y, r * 0.78);
          this.landGfx.lineStyle(1, 10190678, 0.4);
          this.landGfx.strokePoints(inner, true);
          this.landGfx.lineStyle(2, 6046503, 0.85);
          this.landGfx.strokePoints(pts, true);
        } else if (h.terrain === "island") {
          this.landGfx.fillStyle(11917014, 0.45);
          this.landGfx.fillCircle(x, y, r * 0.76);
          let rimColor = 5020254;
          if (h.status === "unrest") rimColor = 14263361;
          else if (h.status === "revolt" || h.status === "defected") rimColor = 12597547;
          this.landGfx.fillStyle(15853519, 0.95);
          this.landGfx.fillCircle(x, y, r * 0.62);
          this.landGfx.lineStyle(2.5, rimColor, 0.95);
          this.landGfx.strokeCircle(x, y, r * 0.64);
        } else if (h.terrain === "grain_port") {
          this.landGfx.fillStyle(14263361, 0.32);
          this.landGfx.fillPoints(pts, true);
          this.landGfx.lineStyle(2, 15190146, 0.9);
          this.landGfx.strokePoints(pts, true);
        }
        this.gridGfx.lineStyle(1, 5914662, h.terrain === "sea" ? 0.28 : 0.18);
        this.gridGfx.strokePoints(pts, true);
      }
    }
    rebuildLandmarks() {
      this.landmarkContainer.removeAll(true);
      const r = this.hexRadius;
      const fontSize = Math.max(10, Math.round(r * 0.25));
      for (const h of this.sim.state.hexes) {
        const { x, y } = this.hexToPixel(h.col, h.row);
        if (h.terrain === "athens") {
          const icon = this.add.image(x, y - r * 0.08, "athens_city").setScale(r * 1.35 / 256);
          const label = this.makeMapLabel(x, y + r * 0.62, "ATHENS", fontSize + 1, "#f4ead3", "#1d3c5c");
          this.landmarkContainer.add([icon, label]);
        } else if (h.terrain === "sparta") {
          const icon = this.add.image(x, y - r * 0.08, "sparta_city").setScale(r * 1.32 / 256);
          const label = this.makeMapLabel(x, y + r * 0.62, "SPARTA", fontSize + 1, "#f4ead3", "#6b1f18");
          this.landmarkContainer.add([icon, label]);
        } else if (h.terrain === "island") {
          const icon = this.add.image(x, y - r * 0.06, "island_polis").setScale(r * 1.02 / 256);
          let bg = "#2c3d2e";
          if (h.status === "unrest") bg = "#6b4c14";
          else if (h.status === "revolt" || h.status === "defected") bg = "#781d16";
          const tagText = h.status === "defected" ? `${h.name} [SPARTA]` : h.status === "revolt" ? `${h.name} [REVOLT]` : `${h.name} ${h.loyalty ?? 0}%`;
          const label = this.makeMapLabel(x, y + r * 0.6, tagText, fontSize, "#f8eed8", bg);
          this.landmarkContainer.add([icon, label]);
        } else if (h.terrain === "grain_port") {
          const label = this.makeMapLabel(x, y, "BLACK SEA\nGRAIN", fontSize, "#1f150a", "#e6bd67");
          this.landmarkContainer.add(label);
        }
      }
    }
    makeMapLabel(x, y, text, fontSize, color, bgColor) {
      return this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: `${fontSize}px`,
        fontStyle: "bold",
        color,
        backgroundColor: bgColor,
        padding: { x: 5, y: 2 },
        align: "center"
      }).setOrigin(0.5, 0.5);
    }
    syncUnitTokens() {
      const r = this.hexRadius;
      const activeIds = new Set(this.sim.state.units.map((u) => u.id));
      for (const [id, bundle] of this.unitBundles) {
        if (!activeIds.has(id)) {
          bundle.container.destroy();
          this.unitBundles.delete(id);
        }
      }
      for (const u of this.sim.state.units) {
        const { x, y } = this.hexToPixel(u.col, u.row);
        const texKey = u.kind === "trireme" ? "trireme_athens" : u.kind === "supply" ? "supply_ship" : u.kind === "raider" ? "trireme_sparta" : "hoplite_sparta";
        const spriteScale = r * 1.25 / 256;
        let bundle = this.unitBundles.get(u.id);
        if (!bundle) {
          const overextRing = this.add.circle(0, 0, r * 0.58, 14263361, 0).setStrokeStyle(2.5, 15965202, 0.9);
          const sprite = this.add.image(0, 0, texKey).setScale(spriteScale);
          const badgeColor = u.faction === "athens" ? 2382735 : 10036765;
          const badgeBg = this.add.circle(r * 0.36, -r * 0.34, Math.max(9, r * 0.24), badgeColor, 0.95).setStrokeStyle(1.5, 16050899, 0.9);
          const badgeText = this.add.text(r * 0.36, -r * 0.34, "", {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: `${Math.max(10, Math.round(r * 0.25))}px`,
            fontStyle: "bold",
            color: "#ffffff"
          }).setOrigin(0.5, 0.5);
          const container = this.add.container(x, y, [overextRing, sprite, badgeBg, badgeText]);
          this.unitContainer.add(container);
          bundle = { container, sprite, badgeBg, badgeText, overextRing };
          this.unitBundles.set(u.id, bundle);
        } else {
          bundle.sprite.setScale(spriteScale);
          bundle.badgeBg.setPosition(r * 0.36, -r * 0.34).setRadius(Math.max(9, r * 0.24));
          bundle.badgeText.setPosition(r * 0.36, -r * 0.34);
          bundle.overextRing.setRadius(r * 0.58);
          if (Math.hypot(bundle.container.x - x, bundle.container.y - y) > 4) {
            this.tweens.add({
              targets: bundle.container,
              x,
              y,
              duration: 240,
              ease: "Sine.easeOut"
            });
          } else {
            bundle.container.setPosition(x, y);
          }
        }
        if (u.faction === "athens") {
          bundle.badgeText.setText(String(u.movesLeft));
          bundle.badgeBg.setFillStyle(u.movesLeft > 0 ? 2382735 : 5591626, 0.95);
          bundle.overextRing.setVisible(Boolean(u.isOverextended));
        } else {
          bundle.badgeText.setText(u.kind === "hoplite" ? "\u039B" : "!");
          bundle.overextRing.setVisible(false);
        }
      }
    }
    drawHighlights() {
      this.highlightGfx.clear();
      const s = this.sim.state;
      const r = this.hexRadius;
      const selUnit = this.sim.getUnitById(s.selectedUnitId);
      if (selUnit && selUnit.faction === "athens") {
        const reachable = this.sim.getReachableHexIds(selUnit);
        for (const id of reachable) {
          const cell = this.sim.getHexById(id);
          if (!cell) continue;
          const { x, y } = this.hexToPixel(cell.col, cell.row);
          const pts = this.hexCorners(x, y, r - 3);
          const hasEnemy = this.sim.getUnitsAt(cell.col, cell.row).some((u) => u.faction === "sparta");
          const fill = hasEnemy ? 14238518 : 3901129;
          this.highlightGfx.fillStyle(fill, hasEnemy ? 0.36 : 0.24);
          this.highlightGfx.fillPoints(pts, true);
          this.highlightGfx.lineStyle(2.5, hasEnemy ? 16747130 : 8175863, 0.95);
          this.highlightGfx.strokePoints(pts, true);
        }
      }
      const selHex = this.sim.getHexById(s.selectedHexId);
      if (selHex) {
        const { x, y } = this.hexToPixel(selHex.col, selHex.row);
        const pts = this.hexCorners(x, y, r - 1.5);
        this.highlightGfx.lineStyle(3.2, 16242827, 1);
        this.highlightGfx.strokePoints(pts, true);
      }
    }
    drawSupplyLines() {
      if (!this.laneGfx || !this.sim) return;
      this.laneGfx.clear();
      const blockedSet = new Set(this.sim.state.blockedLaneIds);
      const open = this.sim.state.grainRouteOpen;
      const pulse = 0.65 + 0.35 * Math.sin(this.animTime * 3.5);
      for (let i = 0; i < GRAIN_LANE_COORDS.length - 1; i++) {
        const a = GRAIN_LANE_COORDS[i];
        const b = GRAIN_LANE_COORDS[i + 1];
        const pa = this.hexToPixel(a.col, a.row);
        const pb = this.hexToPixel(b.col, b.row);
        const segBlocked = blockedSet.has(hexId(a.col, a.row)) || blockedSet.has(hexId(b.col, b.row));
        const color = segBlocked ? 14698552 : open ? 15055186 : 13078331;
        const alpha = segBlocked ? pulse : 0.82;
        this.laneGfx.lineStyle(segBlocked ? 4 : 3, color, alpha);
        this.laneGfx.lineBetween(pa.x, pa.y, pb.x, pb.y);
        const t = (this.animTime * 0.55 + i * 0.18) % 1;
        const mx = import_phaser.default.Math.Linear(pa.x, pb.x, t);
        const my = import_phaser.default.Math.Linear(pa.y, pb.y, t);
        const ang = Math.atan2(pb.y - pa.y, pb.x - pa.x);
        const headLen = Math.max(7, this.hexRadius * 0.22);
        this.laneGfx.fillStyle(segBlocked ? 16743275 : 16773314, alpha);
        this.laneGfx.fillTriangle(
          mx + Math.cos(ang) * headLen,
          my + Math.sin(ang) * headLen,
          mx + Math.cos(ang + 2.45) * headLen * 0.8,
          my + Math.sin(ang + 2.45) * headLen * 0.8,
          mx + Math.cos(ang - 2.45) * headLen * 0.8,
          my + Math.sin(ang - 2.45) * headLen * 0.8
        );
      }
    }
    drawDynamicFx(dt) {
      this.fxGfx.clear();
      if (this.sim.state.activeEvent.windModifier < 0) {
        this.fxGfx.lineStyle(1.5, 16050899, 0.25);
        const w = this.scale.width;
        const h = this.scale.height;
        for (let i = 0; i < 14; i++) {
          const sx = (i * 173 + this.animTime * 110) % (w + 120) - 60;
          const sy = (i * 97 + this.animTime * 180) % (h + 80) - 40;
          this.fxGfx.lineBetween(sx, sy, sx - 24, sy + 36);
        }
      }
      if (this.tremorTime > 0) {
        this.tremorTime = Math.max(0, this.tremorTime - dt);
        const a = Math.min(0.32, this.tremorTime * 0.16);
        this.fxGfx.fillStyle(5391675, a);
        this.fxGfx.fillRect(0, 0, this.scale.width, this.scale.height);
      }
      if (this.raidFlashTime > 0) {
        this.raidFlashTime = Math.max(0, this.raidFlashTime - dt);
        const sp = this.hexToPixel(SPARTA_COORD.col, SPARTA_COORD.row);
        const at = this.hexToPixel(ATHENS_COORD.col, ATHENS_COORD.row);
        const a = Math.min(0.9, this.raidFlashTime * 0.7);
        this.fxGfx.lineStyle(5, 14698552, a);
        this.fxGfx.lineBetween(sp.x, sp.y, at.x, at.y);
        this.fxGfx.strokeCircle(at.x, at.y, this.hexRadius * (1.2 - this.raidFlashTime * 0.25));
      }
      for (let i = this.combatBursts.length - 1; i >= 0; i--) {
        const b = this.combatBursts[i];
        b.t += dt;
        if (b.t > 0.75) {
          this.combatBursts.splice(i, 1);
          continue;
        }
        const p = this.hexToPixel(b.col, b.row);
        const prog = b.t / 0.75;
        this.fxGfx.lineStyle(3.5, 16242827, 1 - prog);
        this.fxGfx.strokeCircle(p.x, p.y, this.hexRadius * (0.35 + prog * 0.95));
      }
    }
    pollGamepad(dt) {
      if (this.gamepadCooldown > 0) {
        this.gamepadCooldown -= dt;
        return;
      }
      if (this.sim.state.screen !== "playing") return;
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads[0];
      if (!pad) return;
      const dx = Math.abs(pad.axes[0] ?? 0) > 0.55 ? Math.sign(pad.axes[0]) : 0;
      const dy = Math.abs(pad.axes[1] ?? 0) > 0.55 ? Math.sign(pad.axes[1]) : 0;
      if (dx !== 0 || dy !== 0) {
        const cur = this.sim.getHexById(this.sim.state.selectedHexId) ?? this.sim.state.hexes[0];
        const nc = import_phaser.default.Math.Clamp(cur.col + dx, 0, MAP_COLS - 1);
        const nr = import_phaser.default.Math.Clamp(cur.row + dy, 0, MAP_ROWS - 1);
        const res = this.sim.selectHex(nc, nr);
        this.applyActionFeedback(res);
        this.gamepadCooldown = 0.22;
      } else if (pad.buttons[9]?.pressed) {
        const res = this.sim.endSeason();
        this.applyActionFeedback(res);
        this.gamepadCooldown = 0.5;
      }
    }
  };

  // src/simulation.ts
  var SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  var CampaignSimulation = class {
    state;
    nextFleetSeq = 3;
    nextRaiderSeq = 2;
    constructor() {
      this.state = this.createFreshState("title");
    }
    createFreshState(screen = "playing") {
      this.nextFleetSeq = 3;
      this.nextRaiderSeq = 2;
      const hexes = createInitialHexes();
      const units = createInitialUnits();
      const s = {
        screen,
        seasonIndex: 1,
        year: 1,
        season: "Spring",
        silver: 90,
        grain: 85,
        manpower: 100,
        walls: 100,
        hegemony: 40,
        targetHegemony: 180,
        maxSeasons: 12,
        grainRouteOpen: true,
        blockedLaneIds: [],
        activeEvent: {
          id: "calm_opening",
          title: "Opening Campaign",
          description: "Black Sea grain convoys sail smoothly. Watch Attica for Sparta's Spring harvest raid.",
          windModifier: 0,
          isTremor: false
        },
        selectedHexId: hexId(ATHENS_COORD.col, ATHENS_COORD.row),
        selectedUnitId: null,
        victory: false,
        endReason: "",
        logs: [
          { text: "Year 1 Spring: Delian League fleet assembled at Piraeus.", tone: "good" },
          { text: "Keep the golden Black Sea grain lane clear of Spartan raiders.", tone: "info" }
        ],
        hexes,
        units,
        score: 40,
        lives: 100,
        player: {
          fleets: 3,
          loyalIslands: 5,
          walls: 100
        }
      };
      this.recomputeDerived(s);
      return s;
    }
    startNewCampaign() {
      this.state = this.createFreshState("playing");
    }
    getHex(col, row) {
      return this.state.hexes.find((h) => h.col === col && h.row === row);
    }
    getHexById(id) {
      if (!id) return void 0;
      return this.state.hexes.find((h) => h.id === id);
    }
    getUnitsAt(col, row) {
      return this.state.units.filter((u) => u.col === col && u.row === row);
    }
    getUnitById(id) {
      if (!id) return void 0;
      return this.state.units.find((u) => u.id === id);
    }
    isNavigableForAthenianShip(hex) {
      return hex.terrain === "sea" || hex.terrain === "athens" || hex.terrain === "island" || hex.terrain === "grain_port";
    }
    isOverextendedCoord(col, row, hexes = this.state.hexes) {
      const distAthens = hexDistance(col, row, ATHENS_COORD.col, ATHENS_COORD.row);
      if (distAthens <= 3) return false;
      for (const h of hexes) {
        if (h.terrain === "island" && (h.status === "loyal" || h.status === "unrest")) {
          if (hexDistance(col, row, h.col, h.row) <= 1) return false;
        }
      }
      return true;
    }
    /** BFS reachable sea/port hexes for a selected Athenian unit */
    getReachableHexIds(unit) {
      const reachable = /* @__PURE__ */ new Set();
      if (unit.faction !== "athens" || unit.movesLeft <= 0) return reachable;
      const visited = /* @__PURE__ */ new Map();
      const startId = hexId(unit.col, unit.row);
      visited.set(startId, 0);
      const queue = [
        { col: unit.col, row: unit.row, dist: 0 }
      ];
      while (queue.length > 0) {
        const cur = queue.shift();
        if (cur.dist >= unit.movesLeft) continue;
        for (const n of getNeighborCoords(cur.col, cur.row)) {
          const cell = this.getHex(n.col, n.row);
          if (!cell || !this.isNavigableForAthenianShip(cell)) continue;
          const nid = cell.id;
          const nextDist = cur.dist + 1;
          const prevDist = visited.get(nid);
          if (prevDist !== void 0 && prevDist <= nextDist) continue;
          visited.set(nid, nextDist);
          const enemiesHere = this.getUnitsAt(n.col, n.row).some((u) => u.faction === "sparta");
          const friendlyHere = this.getUnitsAt(n.col, n.row).some(
            (u) => u.faction === "athens" && u.id !== unit.id
          );
          if (unit.kind === "supply" && enemiesHere) continue;
          if (!friendlyHere) {
            reachable.add(nid);
          }
          if (!enemiesHere) {
            queue.push({ col: n.col, row: n.row, dist: nextDist });
          }
        }
      }
      return reachable;
    }
    selectHex(col, row) {
      const cell = this.getHex(col, row);
      if (!cell) return { ok: false, message: "" };
      const selectedUnit = this.getUnitById(this.state.selectedUnitId);
      if (selectedUnit && selectedUnit.faction === "athens") {
        const reachable = this.getReachableHexIds(selectedUnit);
        if (reachable.has(cell.id)) {
          return this.moveUnitTo(selectedUnit, cell.col, cell.row);
        }
      }
      this.state.selectedHexId = cell.id;
      const athenianHere = this.getUnitsAt(col, row).find((u) => u.faction === "athens");
      this.state.selectedUnitId = athenianHere ? athenianHere.id : null;
      return { ok: true, message: `Selected ${cell.name}`, sound: "click" };
    }
    moveUnitTo(unit, targetCol, targetRow) {
      const targetHex = this.getHex(targetCol, targetRow);
      if (!targetHex) return { ok: false, message: "Invalid hex." };
      const dist = Math.max(1, hexDistance(unit.col, unit.row, targetCol, targetRow));
      unit.col = targetCol;
      unit.row = targetRow;
      unit.movesLeft = Math.max(0, unit.movesLeft - dist);
      unit.isOverextended = this.isOverextendedCoord(targetCol, targetRow);
      this.state.selectedHexId = targetHex.id;
      this.state.selectedUnitId = unit.id;
      const enemies = this.getUnitsAt(targetCol, targetRow).filter((u) => u.faction === "sparta");
      if (enemies.length > 0 && unit.kind === "trireme") {
        const enemy = enemies[0];
        const idx = this.state.units.indexOf(enemy);
        if (idx >= 0) this.state.units.splice(idx, 1);
        const dmg = Math.min(24, Math.max(10, Math.round(enemy.strength * 0.25)));
        unit.strength = Math.max(20, unit.strength - dmg);
        this.state.manpower = Math.max(0, this.state.manpower - 6);
        this.state.silver += 10;
        this.state.hegemony += 12;
        unit.movesLeft = 0;
        const msg2 = `${unit.name} sank ${enemy.name}! (+10 Silver, +12 Hegemony, -6 Manpower)`;
        this.pushLog(msg2, "good");
        this.recomputeDerived(this.state);
        this.checkWinLoss();
        return { ok: true, message: msg2, sound: "horn", combatHex: { col: targetCol, row: targetRow } };
      }
      let msg = `${unit.name} sailed to ${targetHex.name}.`;
      if (unit.isOverextended) {
        msg += " (Overextended: extra Silver & Manpower upkeep at season end.)";
      }
      this.recomputeDerived(this.state);
      return { ok: true, message: msg, sound: "oar" };
    }
    setIslandTribute(hexIdStr, level) {
      const cell = this.getHexById(hexIdStr);
      if (!cell || cell.terrain !== "island") return { ok: false, message: "Not a Delian island." };
      if (cell.status === "revolt" || cell.status === "defected") {
        return { ok: false, message: `${cell.name} is in open defiance; quell the revolt first.` };
      }
      cell.tribute = level;
      const msg = `Set ${cell.name} tribute to ${level.toUpperCase()}.`;
      this.pushLog(msg, "info");
      return { ok: true, message: msg, sound: "click" };
    }
    sendIslandAid(hexIdStr) {
      const cell = this.getHexById(hexIdStr);
      if (!cell || cell.terrain !== "island") return { ok: false, message: "Not a Delian island." };
      if (cell.status === "defected") {
        return { ok: false, message: `${cell.name} defected to Sparta. Send a Trireme to reclaim it.` };
      }
      if (this.state.silver < 14 || this.state.grain < 8) {
        return { ok: false, message: "Need 14 Silver and 8 Grain to dispatch diplomatic aid." };
      }
      this.state.silver -= 14;
      this.state.grain -= 8;
      cell.loyalty = Math.min(100, (cell.loyalty ?? 50) + 22);
      if (cell.status === "revolt" && cell.loyalty >= 30) {
        cell.status = "unrest";
      } else if (cell.loyalty >= 45) {
        cell.status = "loyal";
      }
      this.state.hegemony += 5;
      const msg = `Dispatched grain & silver aid to ${cell.name} (+22 Loyalty, +5 Hegemony).`;
      this.pushLog(msg, "good");
      this.recomputeDerived(this.state);
      this.checkWinLoss();
      return { ok: true, message: msg, sound: "coin" };
    }
    quellIslandRevolt(hexIdStr) {
      const cell = this.getHexById(hexIdStr);
      if (!cell || cell.terrain !== "island") return { ok: false, message: "Not an island." };
      if (cell.status !== "revolt" && cell.status !== "defected") {
        return { ok: false, message: `${cell.name} is not in revolt.` };
      }
      const triremeNear = this.state.units.find(
        (u) => u.faction === "athens" && u.kind === "trireme" && hexDistance(u.col, u.row, cell.col, cell.row) <= 1
      );
      if (!triremeNear) {
        return { ok: false, message: "Move an Athenian Trireme adjacent to or onto the island to quell revolt." };
      }
      if (this.state.manpower < 10) {
        return { ok: false, message: "Need at least 10 Manpower to land marines." };
      }
      this.state.manpower -= 10;
      triremeNear.movesLeft = 0;
      triremeNear.strength = Math.max(25, triremeNear.strength - 12);
      cell.loyalty = 48;
      cell.status = "loyal";
      cell.tribute = "light";
      this.state.hegemony += 14;
      const msg = `${triremeNear.name} restored Athenian authority on ${cell.name}! (+14 Hegemony)`;
      this.pushLog(msg, "good");
      this.recomputeDerived(this.state);
      this.checkWinLoss();
      return { ok: true, message: msg, sound: "horn", combatHex: { col: cell.col, row: cell.row } };
    }
    reinforceLongWalls() {
      if (this.state.walls >= 100) {
        return { ok: false, message: "Long Walls are already at full strength (100)." };
      }
      if (this.state.silver < 20 || this.state.manpower < 10) {
        return { ok: false, message: "Need 20 Silver and 10 Manpower to reinforce the Long Walls." };
      }
      this.state.silver -= 20;
      this.state.manpower -= 10;
      this.state.walls = Math.min(100, this.state.walls + 20);
      const msg = `Reinforced the Long Walls (+20 Defense, now ${this.state.walls}/100).`;
      this.pushLog(msg, "good");
      this.recomputeDerived(this.state);
      return { ok: true, message: msg, sound: "coin" };
    }
    commissionTrireme() {
      const athenianTriremes = this.state.units.filter(
        (u) => u.faction === "athens" && u.kind === "trireme"
      );
      if (athenianTriremes.length >= 4) {
        return { ok: false, message: "Maximum of 4 Athenian Trireme Squadrons reached." };
      }
      if (this.state.silver < 32 || this.state.manpower < 16) {
        return { ok: false, message: "Need 32 Silver and 16 Manpower to commission a Trireme." };
      }
      const candidates = [
        ATHENS_COORD,
        ...getNeighborCoords(ATHENS_COORD.col, ATHENS_COORD.row)
      ];
      const openHex = candidates.find((c) => {
        const cell = this.getHex(c.col, c.row);
        return cell && this.isNavigableForAthenianShip(cell) && this.getUnitsAt(c.col, c.row).length === 0;
      });
      if (!openHex) {
        return { ok: false, message: "Clear a sea hex adjacent to Athens to launch a new Trireme." };
      }
      this.state.silver -= 32;
      this.state.manpower -= 16;
      const seq = this.nextFleetSeq++;
      const newUnit = {
        id: `fleet_${seq}`,
        name: `${seq}th Trireme Squadron`,
        faction: "athens",
        kind: "trireme",
        col: openHex.col,
        row: openHex.row,
        strength: 100,
        maxMoves: 3,
        movesLeft: 2,
        isOverextended: false
      };
      this.state.units.push(newUnit);
      this.state.selectedHexId = hexId(openHex.col, openHex.row);
      this.state.selectedUnitId = newUnit.id;
      const msg = `Launched ${newUnit.name} from Piraeus!`;
      this.pushLog(msg, "good");
      this.recomputeDerived(this.state);
      return { ok: true, message: msg, sound: "oar" };
    }
    repairFleet(unitId) {
      const unit = this.getUnitById(unitId);
      if (!unit || unit.faction !== "athens") return { ok: false, message: "Invalid fleet." };
      if (unit.strength >= 100) return { ok: false, message: `${unit.name} is already at full strength.` };
      if (this.state.silver < 14 || this.state.manpower < 8) {
        return { ok: false, message: "Need 14 Silver and 8 Manpower to refit squadron." };
      }
      this.state.silver -= 14;
      this.state.manpower -= 8;
      unit.strength = Math.min(100, unit.strength + 35);
      const msg = `Refitted ${unit.name} (Strength ${unit.strength}%).`;
      this.pushLog(msg, "good");
      return { ok: true, message: msg, sound: "coin" };
    }
    /** Advance one season: resolve tribute, grain route, upkeep, mutiny/desertion, Spartan AI, events */
    endSeason() {
      if (this.state.screen !== "playing") {
        return { ok: false, message: "Campaign is not active." };
      }
      let raidAthens = false;
      let tremor = false;
      let tributeSilver = 12;
      let loyalCount = 0;
      const defectedIslands = [];
      for (const h of this.state.hexes) {
        if (h.terrain !== "island") continue;
        if (h.status === "defected") {
          defectedIslands.push(h);
          continue;
        }
        if (h.status === "revolt") {
          h.loyalty = Math.max(0, (h.loyalty ?? 10) - 10);
          if (h.loyalty <= 0) {
            h.status = "defected";
            defectedIslands.push(h);
            this.pushLog(`${h.name} DEFECTED to the Peloponnesian League! Raiders launched!`, "warn");
            this.spawnSpartanRaiderNear(h.col, h.row, `${h.name} Defector Galley`);
          } else {
            this.pushLog(`${h.name} remains in revolt \u2014 no tribute paid.`, "warn");
          }
          continue;
        }
        const base = h.baseSilver ?? 12;
        let silverGain = base;
        let loyaltyDelta = -2;
        if (h.tribute === "light") {
          silverGain = Math.round(base * 0.55);
          loyaltyDelta = 7;
        } else if (h.tribute === "heavy") {
          silverGain = Math.round(base * 1.55);
          loyaltyDelta = -15;
        }
        tributeSilver += silverGain;
        h.loyalty = Math.max(0, Math.min(100, (h.loyalty ?? 70) + loyaltyDelta));
        if (h.loyalty <= 15) {
          h.status = "revolt";
          this.pushLog(`REVOLT on ${h.name}! Over-taxation sparked rebellion.`, "warn");
        } else if (h.loyalty < 40) {
          h.status = "unrest";
        } else {
          h.status = "loyal";
          loyalCount++;
        }
      }
      this.recomputeDerived(this.state);
      const hasSupplyShip = this.state.units.some((u) => u.faction === "athens" && u.kind === "supply");
      let grainIncome = 8;
      if (this.state.grainRouteOpen) {
        grainIncome += hasSupplyShip ? 28 : 20;
      } else {
        grainIncome += 6;
        this.pushLog("Black Sea grain route is BLOCKADED by Spartan raiders! Grain supply slashed.", "warn");
      }
      let fleetSilverUpkeep = 0;
      let overextManpower = 0;
      let overextCount = 0;
      for (const u of this.state.units) {
        if (u.faction !== "athens") continue;
        fleetSilverUpkeep += u.kind === "trireme" ? 8 : 4;
        u.isOverextended = this.isOverextendedCoord(u.col, u.row);
        if (u.isOverextended) {
          fleetSilverUpkeep += 7;
          overextManpower += 5;
          overextCount++;
        }
      }
      if (overextCount > 0) {
        this.pushLog(
          `Overextended fleet penalty: -${overextCount * 7} extra Silver, -${overextManpower} Manpower.`,
          "warn"
        );
      }
      const grainConsumption = 22;
      this.state.silver = Math.max(0, this.state.silver + tributeSilver - fleetSilverUpkeep);
      this.state.grain = Math.max(0, this.state.grain + grainIncome - grainConsumption);
      this.state.manpower = Math.max(
        0,
        Math.min(120, this.state.manpower + (this.state.grain > 20 ? 9 : 2) - overextManpower)
      );
      if (this.state.silver === 0) {
        this.pushLog("MUTINY! Silver reserves ran dry \u2014 crews abandon Athenian triremes!", "warn");
        for (let i = this.state.units.length - 1; i >= 0; i--) {
          const u = this.state.units[i];
          if (u.faction === "athens") {
            u.strength -= 26;
            if (u.strength <= 0) {
              this.pushLog(`${u.name} disbanded in mutiny!`, "warn");
              this.state.units.splice(i, 1);
            }
          }
        }
      }
      if (this.state.grain === 0) {
        this.state.walls = Math.max(0, this.state.walls - 18);
        this.state.manpower = Math.max(0, this.state.manpower - 10);
        this.pushLog("GARRISON DESERTION! Starving soldiers leave the Long Walls (-18 Defense).", "warn");
      }
      this.state.seasonIndex += 1;
      const seasonIdx = (this.state.seasonIndex - 1) % 4;
      this.state.season = SEASONS[seasonIdx];
      this.state.year = Math.floor((this.state.seasonIndex - 1) / 4) + 1;
      if (this.state.season === "Spring" || this.state.season === "Summer") {
        raidAthens = true;
        const coastalGuard = this.state.units.some(
          (u) => u.faction === "athens" && u.kind === "trireme" && hexDistance(u.col, u.row, SPARTA_COORD.col, SPARTA_COORD.row) <= 3
        );
        const wallDamage = coastalGuard ? 9 : 15;
        const grainPlunder = coastalGuard ? 6 : 11;
        this.state.walls = Math.max(0, this.state.walls - wallDamage);
        this.state.grain = Math.max(0, this.state.grain - grainPlunder);
        this.pushLog(
          `Spartan ${this.state.season} Harvest Raid on Attica! Long Walls -${wallDamage}, Grain -${grainPlunder}${coastalGuard ? " (blunted by coastal fleet)" : ""}.`,
          "warn"
        );
      }
      this.stepSpartanRaiders();
      const currentRaiders = this.state.units.filter((u) => u.faction === "sparta" && u.kind === "raider");
      if (currentRaiders.length < 2 && (this.state.seasonIndex % 2 === 0 || defectedIslands.length > 0)) {
        this.spawnSpartanRaiderNear(2, 5, `Peloponnesian Raider #${this.nextRaiderSeq++}`);
      }
      const ev = this.rollSeasonalEvent(this.state.seasonIndex, this.state.season);
      this.state.activeEvent = ev;
      if (ev.isTremor) {
        tremor = true;
        this.state.grain = Math.max(0, this.state.grain - 8);
        for (const h of this.state.hexes) {
          if (h.terrain === "island" && h.status !== "defected") {
            h.loyalty = Math.max(5, (h.loyalty ?? 50) - 8);
          }
        }
        this.pushLog(`EVENT: ${ev.title} \u2014 ${ev.description}`, "warn");
      } else if (ev.id === "bumper_grain" && this.state.grainRouteOpen) {
        this.state.grain += 14;
        this.pushLog(`EVENT: ${ev.title} \u2014 +14 Grain arrived from the Black Sea!`, "good");
      } else if (ev.id === "panathenaic") {
        for (const h of this.state.hexes) {
          if (h.terrain === "island" && h.status === "loyal") {
            h.loyalty = Math.min(100, (h.loyalty ?? 60) + 10);
          }
        }
        this.state.hegemony += 10;
        this.pushLog(`EVENT: ${ev.title} \u2014 +10 Loyalty & +10 Hegemony.`, "good");
      } else {
        this.pushLog(`EVENT: ${ev.title} \u2014 ${ev.description}`, "info");
      }
      for (const u of this.state.units) {
        if (u.faction === "athens") {
          u.movesLeft = Math.max(1, u.maxMoves + ev.windModifier);
        }
      }
      const hegemonyGain = loyalCount * 3 + (this.state.grainRouteOpen ? 6 : 0) - defectedIslands.length * 5;
      this.state.hegemony = Math.max(0, this.state.hegemony + hegemonyGain);
      this.recomputeDerived(this.state);
      this.checkWinLoss();
      return {
        ok: true,
        message: `Year ${this.state.year} ${this.state.season} begins. ${ev.title}.`,
        sound: raidAthens || tremor ? "horn" : "season",
        raidAthens,
        tremor
      };
    }
    stepSpartanRaiders() {
      const targetLane = [
        { col: 5, row: 1 },
        { col: 6, row: 1 },
        { col: 7, row: 1 },
        { col: 4, row: 2 }
      ];
      for (const u of this.state.units) {
        if (u.faction !== "sparta" || u.kind !== "raider") continue;
        let bestTarget = targetLane[0];
        let bestD = 999;
        for (const t of targetLane) {
          const d = hexDistance(u.col, u.row, t.col, t.row);
          if (d < bestD) {
            bestD = d;
            bestTarget = t;
          }
        }
        if (bestD === 0) continue;
        const neighbors = getNeighborCoords(u.col, u.row);
        let chosen = null;
        let chosenDist = bestD;
        for (const n of neighbors) {
          const cell = this.getHex(n.col, n.row);
          if (!cell || cell.terrain !== "sea") continue;
          const occ = this.getUnitsAt(n.col, n.row);
          if (occ.some((o) => o.faction === "sparta" || o.kind === "trireme")) continue;
          const d = hexDistance(n.col, n.row, bestTarget.col, bestTarget.row);
          if (d < chosenDist) {
            chosenDist = d;
            chosen = n;
          }
        }
        if (chosen) {
          u.col = chosen.col;
          u.row = chosen.row;
        }
      }
    }
    spawnSpartanRaiderNear(col, row, name) {
      const candidates = [{ col, row }, ...getNeighborCoords(col, row)];
      const open = candidates.find((c) => {
        const cell = this.getHex(c.col, c.row);
        return cell && cell.terrain === "sea" && this.getUnitsAt(c.col, c.row).length === 0;
      });
      if (!open) return;
      this.state.units.push({
        id: `raider_${this.nextRaiderSeq++}`,
        name,
        faction: "sparta",
        kind: "raider",
        col: open.col,
        row: open.row,
        strength: 75,
        maxMoves: 2,
        movesLeft: 2
      });
      this.pushLog(`${name} spotted entering the Aegean Sea!`, "warn");
    }
    rollSeasonalEvent(seasonIndex, season) {
      if (season === "Summer") {
        return {
          id: "etesian_winds",
          title: "Etesian North Winds",
          description: "Fierce summer Meltemi gusts slow Aegean maneuvering (-1 naval movement this season).",
          windModifier: -1,
          isTremor: false
        };
      }
      if (seasonIndex === 5 || seasonIndex === 10) {
        return {
          id: "volcanic_tremor",
          title: "Volcanic Ash Tremors (Thera)",
          description: "Aegean seismic tremors and ash plumes shake morale (-8 Island Loyalty, -8 Grain).",
          windModifier: 0,
          isTremor: true
        };
      }
      if (season === "Autumn") {
        return {
          id: "bumper_grain",
          title: "Black Sea Harvest Convoy",
          description: "Favorable Pontic trade winds boost grain shipments (+14 Grain if lane is open).",
          windModifier: 1,
          isTremor: false
        };
      }
      if (season === "Winter") {
        return {
          id: "winter_lull",
          title: "Winter Seas & Diplomacy",
          description: "Spartan hoplites withdraw to the Peloponnese. Ideal time to repair walls and soothe allies.",
          windModifier: 0,
          isTremor: false
        };
      }
      return {
        id: "panathenaic",
        title: "Panathenaic Assembly",
        description: "Spring tribute ceremony strengthens loyal Delian League bonds (+10 Loyalty, +10 Hegemony).",
        windModifier: 0,
        isTremor: false
      };
    }
    checkWinLoss() {
      if (this.state.screen !== "playing") return;
      if (this.state.walls <= 0) {
        this.state.screen = "gameover";
        this.state.victory = false;
        this.state.endReason = "Athens' Long Walls have fallen to Spartan hoplites and desertion. Peloponnesian land supremacy prevails.";
        return;
      }
      const loyalIslands = this.state.hexes.filter(
        (h) => h.terrain === "island" && (h.status === "loyal" || h.status === "unrest")
      ).length;
      if (loyalIslands === 0 && this.state.silver === 0) {
        this.state.screen = "gameover";
        this.state.victory = false;
        this.state.endReason = "The Delian League has fractured and Athens' treasury is empty. Maritime hegemony collapses.";
        return;
      }
      if (this.state.hegemony >= this.state.targetHegemony) {
        this.state.screen = "gameover";
        this.state.victory = true;
        this.state.endReason = `Athenian Hegemony reached ${this.state.hegemony}! With the Black Sea grain lanes secure and the Long Walls intact, Sparta agrees to a favorable peace.`;
        return;
      }
      if (this.state.seasonIndex > this.state.maxSeasons) {
        this.state.screen = "gameover";
        this.state.victory = loyalIslands >= 3 && this.state.walls > 0;
        this.state.endReason = this.state.victory ? `You endured all 3 Years (12 Seasons) with Long Walls at ${this.state.walls}% and ${loyalIslands}/5 Delian allies loyal! Athens' maritime strategy triumphed.` : `Three years have passed, but too many Delian islands broke away (${loyalIslands}/5 loyal). Athens' empire falters.`;
      }
    }
    recomputeDerived(s) {
      const blocked = [];
      for (const c of GRAIN_LANE_COORDS) {
        const id = hexId(c.col, c.row);
        const hasRaider = s.units.some(
          (u) => u.faction === "sparta" && u.col === c.col && u.row === c.row
        );
        if (hasRaider) blocked.push(id);
      }
      s.blockedLaneIds = blocked;
      s.grainRouteOpen = blocked.length === 0;
      for (const u of s.units) {
        if (u.faction === "athens") {
          u.isOverextended = this.isOverextendedCoord(u.col, u.row, s.hexes);
        }
      }
      const loyalIslands = s.hexes.filter(
        (h) => h.terrain === "island" && (h.status === "loyal" || h.status === "unrest")
      ).length;
      const fleets = s.units.filter((u) => u.faction === "athens").length;
      s.score = s.hegemony;
      s.lives = s.walls;
      s.player = {
        fleets,
        loyalIslands,
        walls: s.walls
      };
    }
    pushLog(text, tone) {
      this.state.logs.unshift({ text, tone });
      if (this.state.logs.length > 12) {
        this.state.logs.length = 12;
      }
    }
  };

  // src/ui.ts
  var GameUI = class {
    uiRoot = document.getElementById("ui-root");
    titleOverlay = document.getElementById("title-overlay");
    helpModal = document.getElementById("help-modal");
    gameoverModal = document.getElementById("gameover-modal");
    elSeason = document.getElementById("hud-season");
    elCampaign = document.getElementById("hud-campaign");
    elSilver = document.getElementById("res-silver");
    elGrain = document.getElementById("res-grain");
    elManpower = document.getElementById("res-manpower");
    elWalls = document.getElementById("res-walls");
    elBanner = document.getElementById("event-banner");
    elLogBox = document.getElementById("log-box");
    elInspTitle = document.getElementById("insp-title");
    elInspTag = document.getElementById("insp-tag");
    elInspDesc = document.getElementById("insp-desc");
    elInspStats = document.getElementById("insp-stats");
    elInspActions = document.getElementById("insp-actions");
    elGoTitle = document.getElementById("go-title");
    elGoBody = document.getElementById("go-body");
    btnStart = document.getElementById("btn-start");
    btnTitleHelp = document.getElementById("btn-title-help");
    btnHelp = document.getElementById("btn-help");
    btnCloseHelp = document.getElementById("btn-close-help");
    btnMute = document.getElementById("btn-mute");
    btnEndSeason = document.getElementById("end-season-btn");
    btnRestart = document.getElementById("btn-restart");
    actions;
    constructor(actions) {
      this.actions = actions;
      this.btnStart.addEventListener("click", () => this.actions.onStart());
      this.btnRestart.addEventListener("click", () => this.actions.onRestart());
      this.btnEndSeason.addEventListener("click", () => this.actions.onEndSeason());
      this.btnTitleHelp.addEventListener("click", () => this.openHelp());
      this.btnHelp.addEventListener("click", () => this.openHelp());
      this.btnCloseHelp.addEventListener("click", () => this.closeHelp());
      this.helpModal.addEventListener("click", (e) => {
        if (e.target === this.helpModal) this.closeHelp();
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.actions.onToggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
    }
    openHelp() {
      this.helpModal.classList.remove("hidden");
    }
    closeHelp() {
      this.helpModal.classList.add("hidden");
    }
    setBanner(text) {
      this.elBanner.textContent = text;
    }
    render(sim) {
      const s = sim.state;
      if (s.screen === "title") {
        this.titleOverlay.classList.remove("hidden");
        this.uiRoot.classList.add("hidden");
        this.gameoverModal.classList.add("hidden");
        return;
      }
      this.titleOverlay.classList.add("hidden");
      this.uiRoot.classList.remove("hidden");
      if (s.screen === "gameover") {
        this.gameoverModal.classList.remove("hidden");
        this.elGoTitle.textContent = s.victory ? "Athenian Hegemony Secured!" : "Collapse of the Delian League";
        this.elGoBody.innerHTML = `
        <p>${s.endReason}</p>
        <ul>
          <li><strong>Final Hegemony:</strong> ${s.hegemony} / ${s.targetHegemony}</li>
          <li><strong>Long Walls Defense:</strong> ${s.walls}%</li>
          <li><strong>Loyal Delian Islands:</strong> ${s.player.loyalIslands} / 5</li>
          <li><strong>Season Reached:</strong> Year ${s.year} \xB7 ${s.season}</li>
        </ul>
      `;
      } else {
        this.gameoverModal.classList.add("hidden");
      }
      const clampedSeason = Math.min(s.seasonIndex, s.maxSeasons);
      this.elSeason.textContent = `Year ${s.year} \xB7 ${s.season}`;
      this.elCampaign.textContent = `Season ${clampedSeason}/${s.maxSeasons} \xB7 Hegemony ${s.hegemony}/${s.targetHegemony}`;
      this.elSilver.textContent = String(s.silver);
      this.elSilver.classList.toggle("danger", s.silver <= 15);
      this.elGrain.textContent = String(s.grain);
      this.elGrain.classList.toggle("danger", s.grain <= 20);
      this.elManpower.textContent = String(s.manpower);
      this.elManpower.classList.toggle("danger", s.manpower <= 20);
      this.elWalls.textContent = `${s.walls}%`;
      this.elWalls.classList.toggle("danger", s.walls <= 35);
      const routeNote = s.grainRouteOpen ? "Black Sea Grain Route: OPEN" : "WARNING: Black Sea Grain Route BLOCKADED!";
      this.elBanner.textContent = `${s.activeEvent.title}: ${s.activeEvent.description} | ${routeNote}`;
      this.elLogBox.innerHTML = s.logs.slice(0, 6).map((l) => `<div class="log-entry ${l.tone}">${l.text}</div>`).join("");
      this.renderInspector(sim);
    }
    renderInspector(sim) {
      const s = sim.state;
      const hex = sim.getHexById(s.selectedHexId);
      const unit = sim.getUnitById(s.selectedUnitId);
      this.elInspStats.innerHTML = "";
      this.elInspActions.innerHTML = "";
      if (unit && unit.faction === "athens") {
        this.elInspTitle.textContent = unit.name;
        this.elInspTag.textContent = unit.kind === "trireme" ? "Athenian Fleet" : "Grain Convoy";
        this.elInspTag.className = "insp-tag athens";
        this.elInspDesc.textContent = unit.movesLeft > 0 ? "Tap any highlighted sea hex to sail or intercept Spartan raiders." : "No movement left this season. End Season to refresh oars.";
        this.elInspStats.innerHTML = `
        <span class="insp-stat">Strength: <strong>${unit.strength}%</strong></span>
        <span class="insp-stat">Moves: <strong>${unit.movesLeft}/${unit.maxMoves}</strong></span>
        <span class="insp-stat">Supply: <strong>${unit.isOverextended ? "Overextended!" : "Supplied"}</strong></span>
      `;
        if (unit.strength < 100) {
          this.addActionButton(
            "Refit (-14S, -8M)",
            "btn-primary",
            () => this.actions.onRepairFleet(unit.id)
          );
        }
        if (unit.kind === "trireme") {
          const rebelHex = s.hexes.find(
            (h) => h.terrain === "island" && (h.status === "revolt" || h.status === "defected") && Math.abs(h.col - unit.col) <= 1 && Math.abs(h.row - unit.row) <= 1
          );
          if (rebelHex) {
            this.addActionButton(
              `Quell ${rebelHex.name} (-10M)`,
              "btn-danger",
              () => this.actions.onQuellRevolt(rebelHex.id)
            );
          }
        }
        return;
      }
      if (!hex) {
        this.elInspTitle.textContent = "Aegean Sea Chart";
        this.elInspTag.textContent = "Overview";
        this.elInspTag.className = "insp-tag";
        this.elInspDesc.textContent = "Tap any Athenian trireme, Delian island, or Athens to issue orders.";
        return;
      }
      const unitsHere = sim.getUnitsAt(hex.col, hex.row);
      const spartaHere = unitsHere.find((u) => u.faction === "sparta");
      this.elInspTitle.textContent = hex.name;
      if (hex.terrain === "athens") {
        this.elInspTag.textContent = "Delian Capital";
        this.elInspTag.className = "insp-tag athens";
        this.elInspDesc.textContent = "The Long Walls link Athens to Piraeus harbor, keeping the city fed by sea while Sparta ravages Attica.";
        this.elInspStats.innerHTML = `
        <span class="insp-stat">Walls: <strong>${s.walls}/100</strong></span>
        <span class="insp-stat">Grain Route: <strong>${s.grainRouteOpen ? "Open (+28)" : "Blockaded!"}</strong></span>
      `;
        this.addActionButton(
          "Reinforce Walls (-20S, -10M)",
          "btn-primary",
          () => this.actions.onReinforceWalls()
        );
        this.addActionButton(
          "Build Trireme (-32S, -16M)",
          "btn-gold",
          () => this.actions.onCommissionTrireme()
        );
      } else if (hex.terrain === "island") {
        const status = hex.status ?? "loyal";
        const tribute = hex.tribute ?? "standard";
        this.elInspTag.textContent = status.toUpperCase();
        this.elInspTag.className = `insp-tag ${status}`;
        if (status === "defected") {
          this.elInspDesc.textContent = "Defected to the Peloponnesian League! Move an Athenian Trireme adjacent to reclaim this island.";
        } else if (status === "revolt") {
          this.elInspDesc.textContent = "In open revolt! Send diplomatic aid or move an Athenian Trireme nearby before it defects to Sparta.";
        } else {
          this.elInspDesc.textContent = "Tributary Delian League ally. Adjust silver tribute or send grain aid to keep loyalty high.";
        }
        const base = hex.baseSilver ?? 12;
        const silverPreview = tribute === "light" ? Math.round(base * 0.55) : tribute === "heavy" ? Math.round(base * 1.55) : base;
        this.elInspStats.innerHTML = `
        <span class="insp-stat">Loyalty: <strong>${hex.loyalty ?? 0}%</strong></span>
        <span class="insp-stat">Tribute: <strong>${tribute.toUpperCase()} (+${silverPreview}S)</strong></span>
      `;
        if (status !== "revolt" && status !== "defected") {
          ["light", "standard", "heavy"].forEach((lvl) => {
            const label = lvl === "light" ? "Light (+Loy)" : lvl === "standard" ? "Standard" : "Heavy (++S)";
            const cls = tribute === lvl ? "btn-gold" : "";
            this.addActionButton(label, cls, () => this.actions.onSetTribute(hex.id, lvl));
          });
        }
        if (status !== "defected") {
          this.addActionButton(
            "Send Aid (-14S,-8G)",
            "btn-primary",
            () => this.actions.onSendAid(hex.id)
          );
        }
        if (status === "revolt" || status === "defected") {
          this.addActionButton(
            "Quell Revolt (-10M)",
            "btn-danger",
            () => this.actions.onQuellRevolt(hex.id)
          );
        }
      } else if (hex.terrain === "sparta" || hex.terrain === "peloponnese") {
        this.elInspTag.textContent = "Peloponnesian League";
        this.elInspTag.className = "insp-tag sparta";
        this.elInspDesc.textContent = "Sparta's land-based hoplite heartland. Launches Spring & Summer harvest raids into Attica.";
        if (spartaHere) {
          this.elInspStats.innerHTML = `<span class="insp-stat">Force: <strong>${spartaHere.name}</strong></span>`;
        }
      } else if (hex.terrain === "grain_port") {
        this.elInspTag.textContent = "Grain Gate";
        this.elInspTag.className = "insp-tag loyal";
        this.elInspDesc.textContent = "The Hellespont gateway to Black Sea grain. Keep the golden sea lane clear to feed Athens.";
      } else if (spartaHere) {
        this.elInspTag.textContent = "Enemy Raider";
        this.elInspTag.className = "insp-tag sparta";
        this.elInspDesc.textContent = `${spartaHere.name} is contesting Aegean waters! Select an Athenian Trireme to intercept and sink it.`;
        this.elInspStats.innerHTML = `<span class="insp-stat">Strength: <strong>${spartaHere.strength}%</strong></span>`;
      } else {
        this.elInspTag.textContent = hex.isGrainLane ? "Grain Lane" : hex.terrain === "sea" ? "Open Sea" : "Coastline";
        this.elInspTag.className = "insp-tag";
        this.elInspDesc.textContent = hex.isGrainLane ? "Vital Black Sea grain sea-lane. Keep clear of Peloponnesian raiders." : hex.terrain === "sea" ? "Navigable Aegean waters. Select an Athenian Trireme to sail here." : "Rocky mainland coast \u2014 impassable to triremes.";
      }
    }
    addActionButton(label, extraClass, onClick) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `btn-bronze ${extraClass}`.trim();
      btn.textContent = label;
      btn.addEventListener("click", onClick);
      this.elInspActions.appendChild(btn);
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
    const sim = new CampaignSimulation();
    const audio = new AegeanAudio();
    let mapScene = null;
    const ui = new GameUI({
      onStart: () => {
        audio.unlockAndStartBgm();
        audio.playSeasonChime();
        sim.startNewCampaign();
        mapScene?.refreshAll();
      },
      onRestart: () => {
        audio.unlockAndStartBgm();
        audio.playSeasonChime();
        sim.startNewCampaign();
        mapScene?.refreshAll();
      },
      onEndSeason: () => {
        audio.unlockAndStartBgm();
        const res = sim.endSeason();
        mapScene?.applyActionFeedback(res);
      },
      onToggleMute: () => {
        return audio.toggleMute();
      },
      onSetTribute: (hexId2, level) => {
        audio.unlockAndStartBgm();
        const res = sim.setIslandTribute(hexId2, level);
        mapScene?.applyActionFeedback(res);
      },
      onSendAid: (hexId2) => {
        audio.unlockAndStartBgm();
        const res = sim.sendIslandAid(hexId2);
        mapScene?.applyActionFeedback(res);
      },
      onQuellRevolt: (hexId2) => {
        audio.unlockAndStartBgm();
        const res = sim.quellIslandRevolt(hexId2);
        mapScene?.applyActionFeedback(res);
      },
      onReinforceWalls: () => {
        audio.unlockAndStartBgm();
        const res = sim.reinforceLongWalls();
        mapScene?.applyActionFeedback(res);
      },
      onCommissionTrireme: () => {
        audio.unlockAndStartBgm();
        const res = sim.commissionTrireme();
        mapScene?.applyActionFeedback(res);
      },
      onRepairFleet: (unitId) => {
        audio.unlockAndStartBgm();
        const res = sim.repairFleet(unitId);
        mapScene?.applyActionFeedback(res);
      }
    });
    const sceneInstance = new MapScene();
    mapScene = sceneInstance;
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#2a3d45",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [sceneInstance]
    });
    game.scene.start("MapScene", { sim, audio, ui });
    game.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    ui.render(sim);
    window.game = {
      get state() {
        return sim.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          mapScene?.update(performance.now(), 16.67);
        }
      },
      pause() {
        game.scene.pause("MapScene");
      },
      resume() {
        game.scene.resume("MapScene");
      },
      endSeason() {
        const res = sim.endSeason();
        mapScene?.applyActionFeedback(res);
      },
      startCampaign() {
        sim.startNewCampaign();
        mapScene?.refreshAll();
      },
      selectHex(col, row) {
        const res = sim.selectHex(col, row);
        mapScene?.applyActionFeedback(res);
      }
    };
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUFPbVZJWi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi9zcmMvbWFwRGF0YS50cyIsICIuLi9zcmMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQWVnZWFuQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IE1hcFNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFwU2NlbmUnO1xuaW1wb3J0IHsgQ2FtcGFpZ25TaW11bGF0aW9uIH0gZnJvbSAnLi9zaW11bGF0aW9uJztcbmltcG9ydCB7IEdhbWVVSSB9IGZyb20gJy4vdWknO1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBFbnN1cmUgb2ZmbGluZSBTcGVjdHJhbCBmb250cyBhcmUgcmVhZHkgYmVmb3JlIGNhbnZhcyBsYWJlbHMgcmVuZGVyXG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIGlnbm9yZVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBDYW1wYWlnblNpbXVsYXRpb24oKTtcbiAgY29uc3QgYXVkaW8gPSBuZXcgQWVnZWFuQXVkaW8oKTtcbiAgbGV0IG1hcFNjZW5lOiBNYXBTY2VuZSB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0IHVpID0gbmV3IEdhbWVVSSh7XG4gICAgb25TdGFydDogKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGF1ZGlvLnBsYXlTZWFzb25DaGltZSgpO1xuICAgICAgc2ltLnN0YXJ0TmV3Q2FtcGFpZ24oKTtcbiAgICAgIG1hcFNjZW5lPy5yZWZyZXNoQWxsKCk7XG4gICAgfSxcbiAgICBvblJlc3RhcnQ6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBhdWRpby5wbGF5U2Vhc29uQ2hpbWUoKTtcbiAgICAgIHNpbS5zdGFydE5ld0NhbXBhaWduKCk7XG4gICAgICBtYXBTY2VuZT8ucmVmcmVzaEFsbCgpO1xuICAgIH0sXG4gICAgb25FbmRTZWFzb246ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCByZXMgPSBzaW0uZW5kU2Vhc29uKCk7XG4gICAgICBtYXBTY2VuZT8uYXBwbHlBY3Rpb25GZWVkYmFjayhyZXMpO1xuICAgIH0sXG4gICAgb25Ub2dnbGVNdXRlOiAoKSA9PiB7XG4gICAgICByZXR1cm4gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIH0sXG4gICAgb25TZXRUcmlidXRlOiAoaGV4SWQsIGxldmVsKSA9PiB7XG4gICAgICBhdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgcmVzID0gc2ltLnNldElzbGFuZFRyaWJ1dGUoaGV4SWQsIGxldmVsKTtcbiAgICAgIG1hcFNjZW5lPy5hcHBseUFjdGlvbkZlZWRiYWNrKHJlcyk7XG4gICAgfSxcbiAgICBvblNlbmRBaWQ6IChoZXhJZCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IHJlcyA9IHNpbS5zZW5kSXNsYW5kQWlkKGhleElkKTtcbiAgICAgIG1hcFNjZW5lPy5hcHBseUFjdGlvbkZlZWRiYWNrKHJlcyk7XG4gICAgfSxcbiAgICBvblF1ZWxsUmV2b2x0OiAoaGV4SWQpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCByZXMgPSBzaW0ucXVlbGxJc2xhbmRSZXZvbHQoaGV4SWQpO1xuICAgICAgbWFwU2NlbmU/LmFwcGx5QWN0aW9uRmVlZGJhY2socmVzKTtcbiAgICB9LFxuICAgIG9uUmVpbmZvcmNlV2FsbHM6ICgpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCByZXMgPSBzaW0ucmVpbmZvcmNlTG9uZ1dhbGxzKCk7XG4gICAgICBtYXBTY2VuZT8uYXBwbHlBY3Rpb25GZWVkYmFjayhyZXMpO1xuICAgIH0sXG4gICAgb25Db21taXNzaW9uVHJpcmVtZTogKCkgPT4ge1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IHJlcyA9IHNpbS5jb21taXNzaW9uVHJpcmVtZSgpO1xuICAgICAgbWFwU2NlbmU/LmFwcGx5QWN0aW9uRmVlZGJhY2socmVzKTtcbiAgICB9LFxuICAgIG9uUmVwYWlyRmxlZXQ6ICh1bml0SWQpID0+IHtcbiAgICAgIGF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCByZXMgPSBzaW0ucmVwYWlyRmxlZXQodW5pdElkKTtcbiAgICAgIG1hcFNjZW5lPy5hcHBseUFjdGlvbkZlZWRiYWNrKHJlcyk7XG4gICAgfSxcbiAgfSk7XG5cbiAgY29uc3Qgc2NlbmVJbnN0YW5jZSA9IG5ldyBNYXBTY2VuZSgpO1xuICBtYXBTY2VuZSA9IHNjZW5lSW5zdGFuY2U7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMmEzZDQ1JyxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHNjZW5lOiBbc2NlbmVJbnN0YW5jZV0sXG4gIH0pO1xuXG4gIC8vIFBhc3Mgc2hhcmVkIHNpbXVsYXRpb24sIGF1ZGlvLCBhbmQgVUkgaW50byBNYXBTY2VuZVxuICBnYW1lLnNjZW5lLnN0YXJ0KCdNYXBTY2VuZScsIHsgc2ltLCBhdWRpbywgdWkgfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIGdhbWUuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgLy8gSW5pdGlhbCBVSSByZW5kZXIgKFRpdGxlIHNjcmVlbiBvdmVyIGxpdmUgYW5pbWF0ZWQgQWVnZWFuIG1hcClcbiAgdWkucmVuZGVyKHNpbSk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgZGVidWcvcGxheXRlc3QgaGFuZGxlIG9uIHdpbmRvdy5nYW1lXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzaW0uc3RhdGU7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgbWFwU2NlbmU/LnVwZGF0ZShwZXJmb3JtYW5jZS5ub3coKSwgMTYuNjcpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgZ2FtZS5zY2VuZS5yZXN1bWUoJ01hcFNjZW5lJyk7XG4gICAgfSxcbiAgICBlbmRTZWFzb24oKSB7XG4gICAgICBjb25zdCByZXMgPSBzaW0uZW5kU2Vhc29uKCk7XG4gICAgICBtYXBTY2VuZT8uYXBwbHlBY3Rpb25GZWVkYmFjayhyZXMpO1xuICAgIH0sXG4gICAgc3RhcnRDYW1wYWlnbigpIHtcbiAgICAgIHNpbS5zdGFydE5ld0NhbXBhaWduKCk7XG4gICAgICBtYXBTY2VuZT8ucmVmcmVzaEFsbCgpO1xuICAgIH0sXG4gICAgc2VsZWN0SGV4KGNvbDogbnVtYmVyLCByb3c6IG51bWJlcikge1xuICAgICAgY29uc3QgcmVzID0gc2ltLnNlbGVjdEhleChjb2wsIHJvdyk7XG4gICAgICBtYXBTY2VuZT8uYXBwbHlBY3Rpb25GZWVkYmFjayhyZXMpO1xuICAgIH0sXG4gIH07XG59XG5cbmJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBBZWdlYW5BdWRpbyB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBiZ21Mb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42NSxcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnYWVnZWFuX3N1cHBseV9saW5lc19tdXRlZCcsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtTG9hZGVkKSB7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvXG4gICAgICAgIC5sb2FkKHsgYmdtOiAnYXNzZXRzL2F1ZGlvL2FlZ2Vhbl90aGVtZS5tcDMnIH0pXG4gICAgICAgIC50aGVuKCgpID0+IHtcbiAgICAgICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgfSlcbiAgICAgICAgLmNhdGNoKCgpID0+IHtcbiAgICAgICAgICAvLyBHcmFjZWZ1bCBmYWxsYmFjayBpZiBhdWRpbyBkZWNvZGUgZmFpbHMgaW4gaGVhZGxlc3MgZW52aXJvbm1lbnRzXG4gICAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNDAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgLyoqIENyaXNwIGJyb256ZS9wYXJjaG1lbnQgVUkgY2xpY2sgKi9cbiAgcHVibGljIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmF1ZGlvLmNvbnRleHQ7XG4gICAgY29uc3QgZGVzdCA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhZGVzdCB8fCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgb3NjLnR5cGUgPSAndHJpYW5nbGUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNTIwLCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgyNjAsIG5vdyArIDAuMDYpO1xuXG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMjIsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMDY1KTtcblxuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChkZXN0KTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjA3KTtcbiAgfVxuXG4gIC8qKiBUcmlyZW1lIG9hciBzdHJva2UgJiBBZWdlYW4gd2F0ZXIgc3BsYXNoICovXG4gIHB1YmxpYyBwbGF5T2FyU3BsYXNoKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuYXVkaW8uY29udGV4dDtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5hdWRpby5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFkZXN0IHx8IHRoaXMuYXVkaW8uaXNNdXRlZCgpKSByZXR1cm47XG5cbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgLy8gRmlsdGVyZWQgbm9pc2UgYnVyc3QgZm9yIHdhdGVyIHNwbGFzaFxuICAgIGNvbnN0IGR1ciA9IDAuMjQ7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogZHVyKSwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBkYXRhLmxlbmd0aDsgaSsrKSB7XG4gICAgICBkYXRhW2ldID0gKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBNYXRoLmV4cCgtaSAvIChjdHguc2FtcGxlUmF0ZSAqIDAuMDkpKTtcbiAgICB9XG4gICAgY29uc3Qgbm9pc2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgbm9pc2UuYnVmZmVyID0gYnVmO1xuXG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGZpbHRlci50eXBlID0gJ2JhbmRwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDc1MCwgbm93KTtcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzIwLCBub3cgKyBkdXIpO1xuICAgIGZpbHRlci5RLnZhbHVlID0gMS40O1xuXG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMzIsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIGR1cik7XG5cbiAgICBub2lzZS5jb25uZWN0KGZpbHRlcik7XG4gICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgIG5vaXNlLnN0YXJ0KG5vdyk7XG5cbiAgICAvLyBTdWJ0bGUgd29vZGVuIGh1bGwvb2FyIHRodWRcbiAgICBjb25zdCB0aHVkID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCB0aHVkR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgdGh1ZC50eXBlID0gJ3NpbmUnO1xuICAgIHRodWQuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE0NSwgbm93KTtcbiAgICB0aHVkLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDY4LCBub3cgKyAwLjExKTtcbiAgICB0aHVkR2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTgsIG5vdyk7XG4gICAgdGh1ZEdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjEyKTtcbiAgICB0aHVkLmNvbm5lY3QodGh1ZEdhaW4pO1xuICAgIHRodWRHYWluLmNvbm5lY3QoZGVzdCk7XG4gICAgdGh1ZC5zdGFydChub3cpO1xuICAgIHRodWQuc3RvcChub3cgKyAwLjEzKTtcbiAgfVxuXG4gIC8qKiBTaWx2ZXIgZHJhY2htYSBjb2luIGNsaW5rICovXG4gIHB1YmxpYyBwbGF5Q29pbkNsaW5rKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuYXVkaW8uY29udGV4dDtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5hdWRpby5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFkZXN0IHx8IHRoaXMuYXVkaW8uaXNNdXRlZCgpKSByZXR1cm47XG5cbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3QgZnJlcXMgPSBbMTU2OCwgMjA5M107XG4gICAgZnJlcXMuZm9yRWFjaCgoZiwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBzdGFydCA9IG5vdyArIGlkeCAqIDAuMDU1O1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGYsIHN0YXJ0KTtcbiAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjE4LCBzdGFydCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgc3RhcnQgKyAwLjIyKTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgICAgb3NjLnN0YXJ0KHN0YXJ0KTtcbiAgICAgIG9zYy5zdG9wKHN0YXJ0ICsgMC4yMyk7XG4gICAgfSk7XG4gIH1cblxuICAvKiogQnJvbnplIHdhciBob3JuICYgZnJhbWUgZHJ1bSBmb3IgU3BhcnRhbiByYWlkcywgcmV2b2x0cywgb3IgY29tYmF0ICovXG4gIHB1YmxpYyBwbGF5V2FySG9ybigpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmF1ZGlvLmNvbnRleHQ7XG4gICAgY29uc3QgZGVzdCA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhZGVzdCB8fCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIC8vIExvdyBicm9uemUgc2FscGlueCBob3JuXG4gICAgY29uc3QgaG9ybiA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGhvcm4udHlwZSA9ICdzYXd0b290aCc7XG4gICAgaG9ybi5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTY1LCBub3cpO1xuICAgIGhvcm4uZnJlcXVlbmN5LmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDIyMCwgbm93ICsgMC4xNCk7XG4gICAgaG9ybi5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMjE4LCBub3cgKyAwLjM2KTtcblxuICAgIGZpbHRlci50eXBlID0gJ2xvd3Bhc3MnO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoNjgwLCBub3cpO1xuXG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjIyLCBub3cgKyAwLjA3KTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC41KTtcblxuICAgIGhvcm4uY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChkZXN0KTtcbiAgICBob3JuLnN0YXJ0KG5vdyk7XG4gICAgaG9ybi5zdG9wKG5vdyArIDAuNTIpO1xuXG4gICAgLy8gRnJhbWUgZHJ1bSBiZWF0XG4gICAgY29uc3QgZHJ1bSA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZHJ1bUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIGRydW0udHlwZSA9ICdzaW5lJztcbiAgICBkcnVtLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxMTAsIG5vdyk7XG4gICAgZHJ1bS5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSg0OCwgbm93ICsgMC4xOCk7XG4gICAgZHJ1bUdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjMyLCBub3cpO1xuICAgIGRydW1HYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC4yKTtcbiAgICBkcnVtLmNvbm5lY3QoZHJ1bUdhaW4pO1xuICAgIGRydW1HYWluLmNvbm5lY3QoZGVzdCk7XG4gICAgZHJ1bS5zdGFydChub3cpO1xuICAgIGRydW0uc3RvcChub3cgKyAwLjIxKTtcbiAgfVxuXG4gIC8qKiBTZWFzb24gdHJhbnNpdGlvbiBseXJlIGNob3JkICovXG4gIHB1YmxpYyBwbGF5U2Vhc29uQ2hpbWUoKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgIGNvbnN0IGRlc3QgPSB0aGlzLmF1ZGlvLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWRlc3QgfHwgdGhpcy5hdWRpby5pc011dGVkKCkpIHJldHVybjtcblxuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBub3RlcyA9IFsyOTMuNjYsIDM0OS4yMywgNDQwLjAsIDU4Ny4zM107IC8vIEQgbWlub3IgLyBEb3JpYW4gbHlyZSBhcnBlZ2dpb1xuICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IHQgPSBub3cgKyBpICogMC4wNjtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoZnJlcSwgdCk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNCwgdCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMzUpO1xuICAgICAgb3NjLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoZGVzdCk7XG4gICAgICBvc2Muc3RhcnQodCk7XG4gICAgICBvc2Muc3RvcCh0ICsgMC4zNik7XG4gICAgfSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBBZWdlYW5BdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7XG4gIEFUSEVOU19DT09SRCxcbiAgR1JBSU5fTEFORV9DT09SRFMsXG4gIGhleElkLFxuICBNQVBfQ09MUyxcbiAgTUFQX1JPV1MsXG4gIFNQQVJUQV9DT09SRCxcbn0gZnJvbSAnLi4vbWFwRGF0YSc7XG5pbXBvcnQgeyBBY3Rpb25SZXN1bHQsIENhbXBhaWduU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgSGV4Q2VsbCwgVW5pdFRva2VuIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgR2FtZVVJIH0gZnJvbSAnLi4vdWknO1xuXG5pbnRlcmZhY2UgVW5pdFNwcml0ZUJ1bmRsZSB7XG4gIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGJhZGdlQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGJhZGdlVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIG92ZXJleHRSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwdWJsaWMgc2ltITogQ2FtcGFpZ25TaW11bGF0aW9uO1xuICBwdWJsaWMgYXVkaW8hOiBBZWdlYW5BdWRpbztcbiAgcHVibGljIHVpITogR2FtZVVJO1xuXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBsYW5kR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGdyaWRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgbGFuZUdmeCE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBoaWdobGlnaHRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZnhHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgcHJpdmF0ZSBsYW5kbWFya0NvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgdW5pdENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgdW5pdEJ1bmRsZXMgPSBuZXcgTWFwPHN0cmluZywgVW5pdFNwcml0ZUJ1bmRsZT4oKTtcblxuICBwcml2YXRlIGhleFJhZGl1cyA9IDQyO1xuICBwcml2YXRlIG9yaWdpblggPSAxMjA7XG4gIHByaXZhdGUgb3JpZ2luWSA9IDEyMDtcbiAgcHJpdmF0ZSBhbmltVGltZSA9IDA7XG4gIHByaXZhdGUgdHJlbW9yVGltZSA9IDA7XG4gIHByaXZhdGUgcmFpZEZsYXNoVGltZSA9IDA7XG4gIHByaXZhdGUgY29tYmF0QnVyc3RzOiBBcnJheTx7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlcjsgdDogbnVtYmVyIH0+ID0gW107XG5cbiAgcHJpdmF0ZSByZXNpemVIYW5kbGVyPzogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuICBwcml2YXRlIGdhbWVwYWRDb29sZG93biA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ01hcFNjZW5lJyk7XG4gIH1cblxuICBwdWJsaWMgaW5pdChkYXRhPzogeyBzaW0/OiBDYW1wYWlnblNpbXVsYXRpb247IGF1ZGlvPzogQWVnZWFuQXVkaW87IHVpPzogR2FtZVVJIH0pOiB2b2lkIHtcbiAgICBpZiAoZGF0YT8uc2ltKSB0aGlzLnNpbSA9IGRhdGEuc2ltO1xuICAgIGlmIChkYXRhPy5hdWRpbykgdGhpcy5hdWRpbyA9IGRhdGEuYXVkaW87XG4gICAgaWYgKGRhdGE/LnVpKSB0aGlzLnVpID0gZGF0YS51aTtcbiAgICB0aGlzLnVuaXRCdW5kbGVzLmNsZWFyKCk7XG4gICAgdGhpcy5jb21iYXRCdXJzdHMgPSBbXTtcbiAgICB0aGlzLmFuaW1UaW1lID0gMDtcbiAgICB0aGlzLnRyZW1vclRpbWUgPSAwO1xuICAgIHRoaXMucmFpZEZsYXNoVGltZSA9IDA7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdhZWdlYW5fc2VhJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnYWVnZWFuX3NlYScsICdhc3NldHMvYmFja2dyb3VuZHMvYWVnZWFuX3NlYS5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndHJpcmVtZV9hdGhlbnMnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCd0cmlyZW1lX2F0aGVucycsICdhc3NldHMvc3ByaXRlcy90cmlyZW1lX2F0aGVucy5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnc3VwcGx5X3NoaXAnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdzdXBwbHlfc2hpcCcsICdhc3NldHMvc3ByaXRlcy9zdXBwbHlfc2hpcC5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygndHJpcmVtZV9zcGFydGEnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCd0cmlyZW1lX3NwYXJ0YScsICdhc3NldHMvc3ByaXRlcy90cmlyZW1lX3NwYXJ0YS5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnaG9wbGl0ZV9zcGFydGEnKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdob3BsaXRlX3NwYXJ0YScsICdhc3NldHMvc3ByaXRlcy9ob3BsaXRlX3NwYXJ0YS5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnYXRoZW5zX2NpdHknKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdhdGhlbnNfY2l0eScsICdhc3NldHMvc3ByaXRlcy9hdGhlbnNfY2l0eS5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnaXNsYW5kX3BvbGlzJykpIHtcbiAgICAgIHRoaXMubG9hZC5pbWFnZSgnaXNsYW5kX3BvbGlzJywgJ2Fzc2V0cy9zcHJpdGVzL2lzbGFuZF9wb2xpcy5wbmcnKTtcbiAgICB9XG4gICAgaWYgKCF0aGlzLnRleHR1cmVzLmV4aXN0cygnc3BhcnRhX2NpdHknKSkge1xuICAgICAgdGhpcy5sb2FkLmltYWdlKCdzcGFydGFfY2l0eScsICdhc3NldHMvc3ByaXRlcy9zcGFydGFfY2l0eS5wbmcnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYmdJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdhZWdlYW5fc2VhJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmxhbmRHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuZ3JpZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG4gICAgdGhpcy5sYW5lR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcbiAgICB0aGlzLmhpZ2hsaWdodEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy5sYW5kbWFya0NvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCg2KTtcbiAgICB0aGlzLnVuaXRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoOCk7XG4gICAgdGhpcy5meEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTApO1xuXG4gICAgLy8gUG9pbnRlciBpbnRlcmFjdGlvbiBvbiBoZXggbWFwXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgaGl0ID0gdGhpcy5waXhlbFRvTmVhcmVzdEhleChwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgICBpZiAoaGl0KSB7XG4gICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLnNlbGVjdEhleChoaXQuY29sLCBoaXQucm93KTtcbiAgICAgICAgdGhpcy5hcHBseUFjdGlvbkZlZWRiYWNrKHJlcyk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHNcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bicsIChldjogS2V5Ym9hcmRFdmVudCkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgICBpZiAoZXYuY29kZSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgdGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWRVbml0SWQgPSBudWxsO1xuICAgICAgICB0aGlzLnJlZnJlc2hBbGwoKTtcbiAgICAgIH0gZWxzZSBpZiAoZXYuY29kZSA9PT0gJ0tleUUnKSB7XG4gICAgICAgIGNvbnN0IHJlcyA9IHRoaXMuc2ltLmVuZFNlYXNvbigpO1xuICAgICAgICB0aGlzLmFwcGx5QWN0aW9uRmVlZGJhY2socmVzKTtcbiAgICAgIH0gZWxzZSBpZiAoZXYuY29kZSA9PT0gJ0tleUgnKSB7XG4gICAgICAgIHRoaXMudWkub3BlbkhlbHAoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIFJlc3BvbnNpdmUgbGF5b3V0XG4gICAgdGhpcy5jb21wdXRlTGF5b3V0KHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLnJlZnJlc2hBbGwoKTtcblxuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5jb21wdXRlTGF5b3V0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgICAgdGhpcy5yZWZyZXNoQWxsKCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLmFuaW1UaW1lICs9IGR0O1xuXG4gICAgLy8gR2VudGxlIHdhdmUgYm9iIG9uIG5hdmFsIHVuaXRzXG4gICAgZm9yIChjb25zdCBbaWQsIGJ1bmRsZV0gb2YgdGhpcy51bml0QnVuZGxlcykge1xuICAgICAgY29uc3QgdW5pdCA9IHRoaXMuc2ltLmdldFVuaXRCeUlkKGlkKTtcbiAgICAgIGlmICghdW5pdCkgY29udGludWU7XG4gICAgICBpZiAodW5pdC5raW5kICE9PSAnaG9wbGl0ZScpIHtcbiAgICAgICAgY29uc3QgcGhhc2UgPSBpZC5sZW5ndGggKiAxLjMgKyB1bml0LmNvbCAqIDAuNztcbiAgICAgICAgYnVuZGxlLnNwcml0ZS55ID0gTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDIuMiArIHBoYXNlKSAqIDIuMjtcbiAgICAgICAgYnVuZGxlLnNwcml0ZS5hbmdsZSA9IE1hdGguc2luKHRoaXMuYW5pbVRpbWUgKiAxLjUgKyBwaGFzZSkgKiAyLjU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZWQgZ3JhaW4gc3VwcGx5IGFycm93cyAmIHNlYXNvbmFsIFZGWFxuICAgIHRoaXMuZHJhd1N1cHBseUxpbmVzKCk7XG4gICAgdGhpcy5kcmF3RHluYW1pY0Z4KGR0KTtcblxuICAgIC8vIEhhcmR3YXJlIGdhbWVwYWQgcG9sbGluZyAob3B0aW9uYWwgY3Vyc29yIG51ZGdlKVxuICAgIHRoaXMucG9sbEdhbWVwYWQoZHQpO1xuICB9XG5cbiAgcHVibGljIGFwcGx5QWN0aW9uRmVlZGJhY2socmVzOiBBY3Rpb25SZXN1bHQpOiB2b2lkIHtcbiAgICBpZiAocmVzLnNvdW5kID09PSAnY2xpY2snKSB0aGlzLmF1ZGlvLnBsYXlDbGljaygpO1xuICAgIGVsc2UgaWYgKHJlcy5zb3VuZCA9PT0gJ29hcicpIHRoaXMuYXVkaW8ucGxheU9hclNwbGFzaCgpO1xuICAgIGVsc2UgaWYgKHJlcy5zb3VuZCA9PT0gJ2NvaW4nKSB0aGlzLmF1ZGlvLnBsYXlDb2luQ2xpbmsoKTtcbiAgICBlbHNlIGlmIChyZXMuc291bmQgPT09ICdob3JuJykgdGhpcy5hdWRpby5wbGF5V2FySG9ybigpO1xuICAgIGVsc2UgaWYgKHJlcy5zb3VuZCA9PT0gJ3NlYXNvbicpIHRoaXMuYXVkaW8ucGxheVNlYXNvbkNoaW1lKCk7XG5cbiAgICBpZiAocmVzLmNvbWJhdEhleCkge1xuICAgICAgdGhpcy5jb21iYXRCdXJzdHMucHVzaCh7IGNvbDogcmVzLmNvbWJhdEhleC5jb2wsIHJvdzogcmVzLmNvbWJhdEhleC5yb3csIHQ6IDAgfSk7XG4gICAgfVxuICAgIGlmIChyZXMucmFpZEF0aGVucykge1xuICAgICAgdGhpcy5yYWlkRmxhc2hUaW1lID0gMS42O1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjYwLCAwLjAwNSk7XG4gICAgfVxuICAgIGlmIChyZXMudHJlbW9yKSB7XG4gICAgICB0aGlzLnRyZW1vclRpbWUgPSAyLjI7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSg0MjAsIDAuMDA4KTtcbiAgICB9XG5cbiAgICB0aGlzLnJlZnJlc2hBbGwoKTtcbiAgICBpZiAoIXJlcy5vayAmJiByZXMubWVzc2FnZSkge1xuICAgICAgdGhpcy51aS5zZXRCYW5uZXIocmVzLm1lc3NhZ2UpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZWZyZXNoQWxsKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sYW5kR2Z4IHx8ICF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIHRoaXMuZHJhd1RlcnJhaW5BbmRHcmlkKCk7XG4gICAgdGhpcy5yZWJ1aWxkTGFuZG1hcmtzKCk7XG4gICAgdGhpcy5zeW5jVW5pdFRva2VucygpO1xuICAgIHRoaXMuZHJhd0hpZ2hsaWdodHMoKTtcbiAgICB0aGlzLmRyYXdTdXBwbHlMaW5lcygpO1xuICAgIHRoaXMudWkucmVuZGVyKHRoaXMuc2ltKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZUxheW91dCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYmdJbWFnZSkge1xuICAgICAgY29uc3Qgc2NhbGVYID0gdmlld1cgLyB0aGlzLmJnSW1hZ2Uud2lkdGg7XG4gICAgICBjb25zdCBzY2FsZVkgPSB2aWV3SCAvIHRoaXMuYmdJbWFnZS5oZWlnaHQ7XG4gICAgICBjb25zdCBjb3ZlciA9IE1hdGgubWF4KHNjYWxlWCwgc2NhbGVZKTtcbiAgICAgIHRoaXMuYmdJbWFnZS5zZXRQb3NpdGlvbih2aWV3VyAvIDIsIHZpZXdIIC8gMikuc2V0U2NhbGUoY292ZXIpO1xuICAgIH1cblxuICAgIC8vIFJlc2VydmUgc2FmZSBzcGFjZSBmb3IgdG9wIEhVRCBiYXIgYW5kIGJvdHRvbSBpbnNwZWN0b3IvY29udHJvbHNcbiAgICBjb25zdCB0b3BTYWZlID0gdmlld0ggPCA0NjAgPyA2NiA6IDExMjtcbiAgICBjb25zdCBib3R0b21TYWZlID0gdmlld0ggPCA0NjAgPyA3NCA6IDEwNDtcbiAgICBjb25zdCBzaWRlU2FmZSA9IHZpZXdXIDwgOTAwID8gMjQgOiA1MjtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDI2MCwgdmlld1cgLSBzaWRlU2FmZSAqIDIpO1xuICAgIGNvbnN0IGF2YWlsSCA9IE1hdGgubWF4KDE4MCwgdmlld0ggLSB0b3BTYWZlIC0gYm90dG9tU2FmZSk7XG5cbiAgICAvLyBPZGQtciBoZXggZ3JpZCB0b3RhbCB3aWR0aCA9IHNxcnQoMykgKiAoTUFQX0NPTFMgKyAwLjUpICogUlxuICAgIC8vIFRvdGFsIGhlaWdodCA9ICgxLjUgKiAoTUFQX1JPV1MgLSAxKSArIDIpICogUlxuICAgIGNvbnN0IHJhZGl1c0J5VyA9IGF2YWlsVyAvIChNYXRoLnNxcnQoMykgKiAoTUFQX0NPTFMgKyAwLjUpKTtcbiAgICBjb25zdCByYWRpdXNCeUggPSBhdmFpbEggLyAoMS41ICogKE1BUF9ST1dTIC0gMSkgKyAyKTtcbiAgICB0aGlzLmhleFJhZGl1cyA9IE1hdGgubWF4KDIyLCBNYXRoLm1pbig1NiwgTWF0aC5taW4ocmFkaXVzQnlXLCByYWRpdXNCeUgpKSk7XG5cbiAgICBjb25zdCB0b3RhbFcgPSBNYXRoLnNxcnQoMykgKiAoTUFQX0NPTFMgKyAwLjUpICogdGhpcy5oZXhSYWRpdXM7XG4gICAgY29uc3QgdG90YWxIID0gKDEuNSAqIChNQVBfUk9XUyAtIDEpICsgMikgKiB0aGlzLmhleFJhZGl1cztcblxuICAgIHRoaXMub3JpZ2luWCA9ICh2aWV3VyAtIHRvdGFsVykgLyAyICsgKE1hdGguc3FydCgzKSAvIDIpICogdGhpcy5oZXhSYWRpdXM7XG4gICAgdGhpcy5vcmlnaW5ZID0gdG9wU2FmZSArIChhdmFpbEggLSB0b3RhbEgpIC8gMiArIHRoaXMuaGV4UmFkaXVzO1xuICB9XG5cbiAgcHJpdmF0ZSBoZXhUb1BpeGVsKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgY29uc3QgeCA9IHRoaXMub3JpZ2luWCArIHRoaXMuaGV4UmFkaXVzICogTWF0aC5zcXJ0KDMpICogKGNvbCArIChyb3cgJiAxID8gMC41IDogMCkpO1xuICAgIGNvbnN0IHkgPSB0aGlzLm9yaWdpblkgKyB0aGlzLmhleFJhZGl1cyAqIDEuNSAqIHJvdztcbiAgICByZXR1cm4geyB4LCB5IH07XG4gIH1cblxuICBwcml2YXRlIHBpeGVsVG9OZWFyZXN0SGV4KHB4OiBudW1iZXIsIHB5OiBudW1iZXIpOiBIZXhDZWxsIHwgbnVsbCB7XG4gICAgbGV0IGJlc3Q6IEhleENlbGwgfCBudWxsID0gbnVsbDtcbiAgICBsZXQgYmVzdERpc3RTcSA9IHRoaXMuaGV4UmFkaXVzICogdGhpcy5oZXhSYWRpdXMgKiAxLjA1O1xuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLnNpbS5zdGF0ZS5oZXhlcykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuaGV4VG9QaXhlbChoLmNvbCwgaC5yb3cpO1xuICAgICAgY29uc3QgZHggPSBweCAtIHAueDtcbiAgICAgIGNvbnN0IGR5ID0gcHkgLSBwLnk7XG4gICAgICBjb25zdCBkMiA9IGR4ICogZHggKyBkeSAqIGR5O1xuICAgICAgaWYgKGQyIDwgYmVzdERpc3RTcSkge1xuICAgICAgICBiZXN0RGlzdFNxID0gZDI7XG4gICAgICAgIGJlc3QgPSBoO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgaGV4Q29ybmVycyhjeDogbnVtYmVyLCBjeTogbnVtYmVyLCByOiBudW1iZXIpOiBQaGFzZXIuTWF0aC5WZWN0b3IyW10ge1xuICAgIGNvbnN0IHB0czogUGhhc2VyLk1hdGguVmVjdG9yMltdID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZ2xlID0gUGhhc2VyLk1hdGguRGVnVG9SYWQoNjAgKiBpIC0gMzApO1xuICAgICAgcHRzLnB1c2gobmV3IFBoYXNlci5NYXRoLlZlY3RvcjIoY3ggKyByICogTWF0aC5jb3MoYW5nbGUpLCBjeSArIHIgKiBNYXRoLnNpbihhbmdsZSkpKTtcbiAgICB9XG4gICAgcmV0dXJuIHB0cztcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1RlcnJhaW5BbmRHcmlkKCk6IHZvaWQge1xuICAgIHRoaXMubGFuZEdmeC5jbGVhcigpO1xuICAgIHRoaXMuZ3JpZEdmeC5jbGVhcigpO1xuXG4gICAgY29uc3QgciA9IHRoaXMuaGV4UmFkaXVzO1xuXG4gICAgZm9yIChjb25zdCBoIG9mIHRoaXMuc2ltLnN0YXRlLmhleGVzKSB7XG4gICAgICBjb25zdCB7IHgsIHkgfSA9IHRoaXMuaGV4VG9QaXhlbChoLmNvbCwgaC5yb3cpO1xuICAgICAgY29uc3QgcHRzID0gdGhpcy5oZXhDb3JuZXJzKHgsIHksIHIgLSAxKTtcblxuICAgICAgaWYgKGgudGVycmFpbiA9PT0gJ2xhbmQnIHx8IGgudGVycmFpbiA9PT0gJ3BlbG9wb25uZXNlJyB8fCBoLnRlcnJhaW4gPT09ICdzcGFydGEnIHx8IGgudGVycmFpbiA9PT0gJ2F0aGVucycpIHtcbiAgICAgICAgLy8gQ29hc3RhbCBzaGFsbG93IHdhdGVyIGhhbG9cbiAgICAgICAgY29uc3Qgb3V0ZXIgPSB0aGlzLmhleENvcm5lcnMoeCwgeSwgciArIDIuNSk7XG4gICAgICAgIHRoaXMubGFuZEdmeC5maWxsU3R5bGUoMHg5ZWM0YzksIDAuMzUpO1xuICAgICAgICB0aGlzLmxhbmRHZnguZmlsbFBvaW50cyhvdXRlciwgdHJ1ZSk7XG5cbiAgICAgICAgLy8gTWFyYmxlIC8gUGFyY2htZW50IGxhbmRtYXNzIGZpbGxcbiAgICAgICAgbGV0IGZpbGxDb2xvciA9IDB4ZThkY2MwO1xuICAgICAgICBpZiAoaC50ZXJyYWluID09PSAncGVsb3Bvbm5lc2UnIHx8IGgudGVycmFpbiA9PT0gJ3NwYXJ0YScpIGZpbGxDb2xvciA9IDB4ZGVjOGIwO1xuICAgICAgICBpZiAoaC50ZXJyYWluID09PSAnYXRoZW5zJykgZmlsbENvbG9yID0gMHhlZmU1Y2Y7XG5cbiAgICAgICAgdGhpcy5sYW5kR2Z4LmZpbGxTdHlsZShmaWxsQ29sb3IsIDAuOTQpO1xuICAgICAgICB0aGlzLmxhbmRHZnguZmlsbFBvaW50cyhwdHMsIHRydWUpO1xuXG4gICAgICAgIC8vIENhcnRvZ3JhcGhpYyBpbm5lciBjb250b3VyIGxpbmVcbiAgICAgICAgY29uc3QgaW5uZXIgPSB0aGlzLmhleENvcm5lcnMoeCwgeSwgciAqIDAuNzgpO1xuICAgICAgICB0aGlzLmxhbmRHZngubGluZVN0eWxlKDEsIDB4OWI3ZjU2LCAwLjQpO1xuICAgICAgICB0aGlzLmxhbmRHZnguc3Ryb2tlUG9pbnRzKGlubmVyLCB0cnVlKTtcblxuICAgICAgICAvLyBDcmlzcCBicm9uemUgY29hc3RsaW5lXG4gICAgICAgIHRoaXMubGFuZEdmeC5saW5lU3R5bGUoMiwgMHg1YzQzMjcsIDAuODUpO1xuICAgICAgICB0aGlzLmxhbmRHZnguc3Ryb2tlUG9pbnRzKHB0cywgdHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKGgudGVycmFpbiA9PT0gJ2lzbGFuZCcpIHtcbiAgICAgICAgLy8gTWFyYmxlIGNpcmN1bGFyL29yZ2FuaWMgaXNsYW5kIGNvbnRvdXIgaW5zaWRlIHNlYSBoZXhcbiAgICAgICAgdGhpcy5sYW5kR2Z4LmZpbGxTdHlsZSgweGI1ZDZkNiwgMC40NSk7XG4gICAgICAgIHRoaXMubGFuZEdmeC5maWxsQ2lyY2xlKHgsIHksIHIgKiAwLjc2KTtcblxuICAgICAgICBsZXQgcmltQ29sb3IgPSAweDRjOWE1ZTsgLy8gTG95YWwgZ3JlZW5cbiAgICAgICAgaWYgKGguc3RhdHVzID09PSAndW5yZXN0JykgcmltQ29sb3IgPSAweGQ5YTQ0MTtcbiAgICAgICAgZWxzZSBpZiAoaC5zdGF0dXMgPT09ICdyZXZvbHQnIHx8IGguc3RhdHVzID09PSAnZGVmZWN0ZWQnKSByaW1Db2xvciA9IDB4YzAzOTJiO1xuXG4gICAgICAgIHRoaXMubGFuZEdmeC5maWxsU3R5bGUoMHhmMWU3Y2YsIDAuOTUpO1xuICAgICAgICB0aGlzLmxhbmRHZnguZmlsbENpcmNsZSh4LCB5LCByICogMC42Mik7XG4gICAgICAgIHRoaXMubGFuZEdmeC5saW5lU3R5bGUoMi41LCByaW1Db2xvciwgMC45NSk7XG4gICAgICAgIHRoaXMubGFuZEdmeC5zdHJva2VDaXJjbGUoeCwgeSwgciAqIDAuNjQpO1xuICAgICAgfSBlbHNlIGlmIChoLnRlcnJhaW4gPT09ICdncmFpbl9wb3J0Jykge1xuICAgICAgICB0aGlzLmxhbmRHZnguZmlsbFN0eWxlKDB4ZDlhNDQxLCAwLjMyKTtcbiAgICAgICAgdGhpcy5sYW5kR2Z4LmZpbGxQb2ludHMocHRzLCB0cnVlKTtcbiAgICAgICAgdGhpcy5sYW5kR2Z4LmxpbmVTdHlsZSgyLCAweGU3Yzg4MiwgMC45KTtcbiAgICAgICAgdGhpcy5sYW5kR2Z4LnN0cm9rZVBvaW50cyhwdHMsIHRydWUpO1xuICAgICAgfVxuXG4gICAgICAvLyBTdWJ0bGUgYnJvbnplIGhleCBncmlkIG91dGxpbmUgb3ZlciBhbGwgY2VsbHNcbiAgICAgIHRoaXMuZ3JpZEdmeC5saW5lU3R5bGUoMSwgMHg1YTQwMjYsIGgudGVycmFpbiA9PT0gJ3NlYScgPyAwLjI4IDogMC4xOCk7XG4gICAgICB0aGlzLmdyaWRHZnguc3Ryb2tlUG9pbnRzKHB0cywgdHJ1ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWJ1aWxkTGFuZG1hcmtzKCk6IHZvaWQge1xuICAgIHRoaXMubGFuZG1hcmtDb250YWluZXIucmVtb3ZlQWxsKHRydWUpO1xuICAgIGNvbnN0IHIgPSB0aGlzLmhleFJhZGl1cztcbiAgICBjb25zdCBmb250U2l6ZSA9IE1hdGgubWF4KDEwLCBNYXRoLnJvdW5kKHIgKiAwLjI1KSk7XG5cbiAgICBmb3IgKGNvbnN0IGggb2YgdGhpcy5zaW0uc3RhdGUuaGV4ZXMpIHtcbiAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy5oZXhUb1BpeGVsKGguY29sLCBoLnJvdyk7XG5cbiAgICAgIGlmIChoLnRlcnJhaW4gPT09ICdhdGhlbnMnKSB7XG4gICAgICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZC5pbWFnZSh4LCB5IC0gciAqIDAuMDgsICdhdGhlbnNfY2l0eScpLnNldFNjYWxlKChyICogMS4zNSkgLyAyNTYpO1xuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMubWFrZU1hcExhYmVsKHgsIHkgKyByICogMC42MiwgJ0FUSEVOUycsIGZvbnRTaXplICsgMSwgJyNmNGVhZDMnLCAnIzFkM2M1YycpO1xuICAgICAgICB0aGlzLmxhbmRtYXJrQ29udGFpbmVyLmFkZChbaWNvbiwgbGFiZWxdKTtcbiAgICAgIH0gZWxzZSBpZiAoaC50ZXJyYWluID09PSAnc3BhcnRhJykge1xuICAgICAgICBjb25zdCBpY29uID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSAtIHIgKiAwLjA4LCAnc3BhcnRhX2NpdHknKS5zZXRTY2FsZSgociAqIDEuMzIpIC8gMjU2KTtcbiAgICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLm1ha2VNYXBMYWJlbCh4LCB5ICsgciAqIDAuNjIsICdTUEFSVEEnLCBmb250U2l6ZSArIDEsICcjZjRlYWQzJywgJyM2YjFmMTgnKTtcbiAgICAgICAgdGhpcy5sYW5kbWFya0NvbnRhaW5lci5hZGQoW2ljb24sIGxhYmVsXSk7XG4gICAgICB9IGVsc2UgaWYgKGgudGVycmFpbiA9PT0gJ2lzbGFuZCcpIHtcbiAgICAgICAgY29uc3QgaWNvbiA9IHRoaXMuYWRkLmltYWdlKHgsIHkgLSByICogMC4wNiwgJ2lzbGFuZF9wb2xpcycpLnNldFNjYWxlKChyICogMS4wMikgLyAyNTYpO1xuICAgICAgICBsZXQgYmcgPSAnIzJjM2QyZSc7XG4gICAgICAgIGlmIChoLnN0YXR1cyA9PT0gJ3VucmVzdCcpIGJnID0gJyM2YjRjMTQnO1xuICAgICAgICBlbHNlIGlmIChoLnN0YXR1cyA9PT0gJ3Jldm9sdCcgfHwgaC5zdGF0dXMgPT09ICdkZWZlY3RlZCcpIGJnID0gJyM3ODFkMTYnO1xuICAgICAgICBjb25zdCB0YWdUZXh0ID1cbiAgICAgICAgICBoLnN0YXR1cyA9PT0gJ2RlZmVjdGVkJ1xuICAgICAgICAgICAgPyBgJHtoLm5hbWV9IFtTUEFSVEFdYFxuICAgICAgICAgICAgOiBoLnN0YXR1cyA9PT0gJ3Jldm9sdCdcbiAgICAgICAgICAgID8gYCR7aC5uYW1lfSBbUkVWT0xUXWBcbiAgICAgICAgICAgIDogYCR7aC5uYW1lfSAke2gubG95YWx0eSA/PyAwfSVgO1xuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMubWFrZU1hcExhYmVsKHgsIHkgKyByICogMC42LCB0YWdUZXh0LCBmb250U2l6ZSwgJyNmOGVlZDgnLCBiZyk7XG4gICAgICAgIHRoaXMubGFuZG1hcmtDb250YWluZXIuYWRkKFtpY29uLCBsYWJlbF0pO1xuICAgICAgfSBlbHNlIGlmIChoLnRlcnJhaW4gPT09ICdncmFpbl9wb3J0Jykge1xuICAgICAgICBjb25zdCBsYWJlbCA9IHRoaXMubWFrZU1hcExhYmVsKHgsIHksICdCTEFDSyBTRUFcXG5HUkFJTicsIGZvbnRTaXplLCAnIzFmMTUwYScsICcjZTZiZDY3Jyk7XG4gICAgICAgIHRoaXMubGFuZG1hcmtDb250YWluZXIuYWRkKGxhYmVsKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG1ha2VNYXBMYWJlbChcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHRleHQ6IHN0cmluZyxcbiAgICBmb250U2l6ZTogbnVtYmVyLFxuICAgIGNvbG9yOiBzdHJpbmcsXG4gICAgYmdDb2xvcjogc3RyaW5nXG4gICk6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0IHtcbiAgICByZXR1cm4gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiBgJHtmb250U2l6ZX1weGAsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiBiZ0NvbG9yLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDUsIHk6IDIgfSxcbiAgICAgICAgYWxpZ246ICdjZW50ZXInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVW5pdFRva2VucygpOiB2b2lkIHtcbiAgICBjb25zdCByID0gdGhpcy5oZXhSYWRpdXM7XG4gICAgY29uc3QgYWN0aXZlSWRzID0gbmV3IFNldCh0aGlzLnNpbS5zdGF0ZS51bml0cy5tYXAoKHUpID0+IHUuaWQpKTtcblxuICAgIC8vIFJlbW92ZSBkZXN0cm95ZWQvZGlzYmFuZGVkIHVuaXRzXG4gICAgZm9yIChjb25zdCBbaWQsIGJ1bmRsZV0gb2YgdGhpcy51bml0QnVuZGxlcykge1xuICAgICAgaWYgKCFhY3RpdmVJZHMuaGFzKGlkKSkge1xuICAgICAgICBidW5kbGUuY29udGFpbmVyLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy51bml0QnVuZGxlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENyZWF0ZSBvciB1cGRhdGUgdW5pdCBzcHJpdGVzXG4gICAgZm9yIChjb25zdCB1IG9mIHRoaXMuc2ltLnN0YXRlLnVuaXRzKSB7XG4gICAgICBjb25zdCB7IHgsIHkgfSA9IHRoaXMuaGV4VG9QaXhlbCh1LmNvbCwgdS5yb3cpO1xuICAgICAgY29uc3QgdGV4S2V5ID1cbiAgICAgICAgdS5raW5kID09PSAndHJpcmVtZSdcbiAgICAgICAgICA/ICd0cmlyZW1lX2F0aGVucydcbiAgICAgICAgICA6IHUua2luZCA9PT0gJ3N1cHBseSdcbiAgICAgICAgICA/ICdzdXBwbHlfc2hpcCdcbiAgICAgICAgICA6IHUua2luZCA9PT0gJ3JhaWRlcidcbiAgICAgICAgICA/ICd0cmlyZW1lX3NwYXJ0YSdcbiAgICAgICAgICA6ICdob3BsaXRlX3NwYXJ0YSc7XG4gICAgICBjb25zdCBzcHJpdGVTY2FsZSA9IChyICogMS4yNSkgLyAyNTY7XG5cbiAgICAgIGxldCBidW5kbGUgPSB0aGlzLnVuaXRCdW5kbGVzLmdldCh1LmlkKTtcbiAgICAgIGlmICghYnVuZGxlKSB7XG4gICAgICAgIGNvbnN0IG92ZXJleHRSaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIHIgKiAwLjU4LCAweGQ5YTQ0MSwgMCkuc2V0U3Ryb2tlU3R5bGUoMi41LCAweGYzOWMxMiwgMC45KTtcbiAgICAgICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgdGV4S2V5KS5zZXRTY2FsZShzcHJpdGVTY2FsZSk7XG4gICAgICAgIGNvbnN0IGJhZGdlQ29sb3IgPSB1LmZhY3Rpb24gPT09ICdhdGhlbnMnID8gMHgyNDViOGYgOiAweDk5MjYxZDtcbiAgICAgICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkLmNpcmNsZShyICogMC4zNiwgLXIgKiAwLjM0LCBNYXRoLm1heCg5LCByICogMC4yNCksIGJhZGdlQ29sb3IsIDAuOTUpXG4gICAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhmNGVhZDMsIDAuOSk7XG4gICAgICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnRleHQociAqIDAuMzYsIC1yICogMC4zNCwgJycsIHtcbiAgICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgICAgZm9udFNpemU6IGAke01hdGgubWF4KDEwLCBNYXRoLnJvdW5kKHIgKiAwLjI1KSl9cHhgLFxuICAgICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgICBjb2xvcjogJyNmZmZmZmYnLFxuICAgICAgICAgIH0pXG4gICAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG5cbiAgICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHksIFtvdmVyZXh0UmluZywgc3ByaXRlLCBiYWRnZUJnLCBiYWRnZVRleHRdKTtcbiAgICAgICAgdGhpcy51bml0Q29udGFpbmVyLmFkZChjb250YWluZXIpO1xuICAgICAgICBidW5kbGUgPSB7IGNvbnRhaW5lciwgc3ByaXRlLCBiYWRnZUJnLCBiYWRnZVRleHQsIG92ZXJleHRSaW5nIH07XG4gICAgICAgIHRoaXMudW5pdEJ1bmRsZXMuc2V0KHUuaWQsIGJ1bmRsZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBidW5kbGUuc3ByaXRlLnNldFNjYWxlKHNwcml0ZVNjYWxlKTtcbiAgICAgICAgYnVuZGxlLmJhZGdlQmcuc2V0UG9zaXRpb24ociAqIDAuMzYsIC1yICogMC4zNCkuc2V0UmFkaXVzKE1hdGgubWF4KDksIHIgKiAwLjI0KSk7XG4gICAgICAgIGJ1bmRsZS5iYWRnZVRleHQuc2V0UG9zaXRpb24ociAqIDAuMzYsIC1yICogMC4zNCk7XG4gICAgICAgIGJ1bmRsZS5vdmVyZXh0UmluZy5zZXRSYWRpdXMociAqIDAuNTgpO1xuXG4gICAgICAgIC8vIFNtb290aCBnbGlkZSB0byBuZXcgaGV4XG4gICAgICAgIGlmIChNYXRoLmh5cG90KGJ1bmRsZS5jb250YWluZXIueCAtIHgsIGJ1bmRsZS5jb250YWluZXIueSAtIHkpID4gNCkge1xuICAgICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgICB0YXJnZXRzOiBidW5kbGUuY29udGFpbmVyLFxuICAgICAgICAgICAgeCxcbiAgICAgICAgICAgIHksXG4gICAgICAgICAgICBkdXJhdGlvbjogMjQwLFxuICAgICAgICAgICAgZWFzZTogJ1NpbmUuZWFzZU91dCcsXG4gICAgICAgICAgfSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgYnVuZGxlLmNvbnRhaW5lci5zZXRQb3NpdGlvbih4LCB5KTtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBCYWRnZSBzaG93cyBtb3ZlcyBsZWZ0IGZvciBBdGhlbmlhbiBmbGVldHMsIG9yIHN0cmVuZ3RoJSBmb3IgU3BhcnRhbiBmb3JjZXNcbiAgICAgIGlmICh1LmZhY3Rpb24gPT09ICdhdGhlbnMnKSB7XG4gICAgICAgIGJ1bmRsZS5iYWRnZVRleHQuc2V0VGV4dChTdHJpbmcodS5tb3Zlc0xlZnQpKTtcbiAgICAgICAgYnVuZGxlLmJhZGdlQmcuc2V0RmlsbFN0eWxlKHUubW92ZXNMZWZ0ID4gMCA/IDB4MjQ1YjhmIDogMHg1NTUyNGEsIDAuOTUpO1xuICAgICAgICBidW5kbGUub3ZlcmV4dFJpbmcuc2V0VmlzaWJsZShCb29sZWFuKHUuaXNPdmVyZXh0ZW5kZWQpKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGJ1bmRsZS5iYWRnZVRleHQuc2V0VGV4dCh1LmtpbmQgPT09ICdob3BsaXRlJyA/ICdcdTAzOUInIDogJyEnKTtcbiAgICAgICAgYnVuZGxlLm92ZXJleHRSaW5nLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0hpZ2hsaWdodHMoKTogdm9pZCB7XG4gICAgdGhpcy5oaWdobGlnaHRHZnguY2xlYXIoKTtcbiAgICBjb25zdCBzID0gdGhpcy5zaW0uc3RhdGU7XG4gICAgY29uc3QgciA9IHRoaXMuaGV4UmFkaXVzO1xuXG4gICAgLy8gSGlnaGxpZ2h0IHJlYWNoYWJsZSBoZXhlcyBmb3Igc2VsZWN0ZWQgQXRoZW5pYW4gdW5pdFxuICAgIGNvbnN0IHNlbFVuaXQgPSB0aGlzLnNpbS5nZXRVbml0QnlJZChzLnNlbGVjdGVkVW5pdElkKTtcbiAgICBpZiAoc2VsVW5pdCAmJiBzZWxVbml0LmZhY3Rpb24gPT09ICdhdGhlbnMnKSB7XG4gICAgICBjb25zdCByZWFjaGFibGUgPSB0aGlzLnNpbS5nZXRSZWFjaGFibGVIZXhJZHMoc2VsVW5pdCk7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIHJlYWNoYWJsZSkge1xuICAgICAgICBjb25zdCBjZWxsID0gdGhpcy5zaW0uZ2V0SGV4QnlJZChpZCk7XG4gICAgICAgIGlmICghY2VsbCkgY29udGludWU7XG4gICAgICAgIGNvbnN0IHsgeCwgeSB9ID0gdGhpcy5oZXhUb1BpeGVsKGNlbGwuY29sLCBjZWxsLnJvdyk7XG4gICAgICAgIGNvbnN0IHB0cyA9IHRoaXMuaGV4Q29ybmVycyh4LCB5LCByIC0gMyk7XG4gICAgICAgIGNvbnN0IGhhc0VuZW15ID0gdGhpcy5zaW0uZ2V0VW5pdHNBdChjZWxsLmNvbCwgY2VsbC5yb3cpLnNvbWUoKHUpID0+IHUuZmFjdGlvbiA9PT0gJ3NwYXJ0YScpO1xuICAgICAgICBjb25zdCBmaWxsID0gaGFzRW5lbXkgPyAweGQ5NDMzNiA6IDB4M2I4NmM5O1xuICAgICAgICB0aGlzLmhpZ2hsaWdodEdmeC5maWxsU3R5bGUoZmlsbCwgaGFzRW5lbXkgPyAwLjM2IDogMC4yNCk7XG4gICAgICAgIHRoaXMuaGlnaGxpZ2h0R2Z4LmZpbGxQb2ludHMocHRzLCB0cnVlKTtcbiAgICAgICAgdGhpcy5oaWdobGlnaHRHZngubGluZVN0eWxlKDIuNSwgaGFzRW5lbXkgPyAweGZmOGE3YSA6IDB4N2NjMGY3LCAwLjk1KTtcbiAgICAgICAgdGhpcy5oaWdobGlnaHRHZnguc3Ryb2tlUG9pbnRzKHB0cywgdHJ1ZSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU2VsZWN0ZWQgaGV4IGNyaXNwIGdvbGQgb3V0bGluZVxuICAgIGNvbnN0IHNlbEhleCA9IHRoaXMuc2ltLmdldEhleEJ5SWQocy5zZWxlY3RlZEhleElkKTtcbiAgICBpZiAoc2VsSGV4KSB7XG4gICAgICBjb25zdCB7IHgsIHkgfSA9IHRoaXMuaGV4VG9QaXhlbChzZWxIZXguY29sLCBzZWxIZXgucm93KTtcbiAgICAgIGNvbnN0IHB0cyA9IHRoaXMuaGV4Q29ybmVycyh4LCB5LCByIC0gMS41KTtcbiAgICAgIHRoaXMuaGlnaGxpZ2h0R2Z4LmxpbmVTdHlsZSgzLjIsIDB4ZjdkODhiLCAxKTtcbiAgICAgIHRoaXMuaGlnaGxpZ2h0R2Z4LnN0cm9rZVBvaW50cyhwdHMsIHRydWUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd1N1cHBseUxpbmVzKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5sYW5lR2Z4IHx8ICF0aGlzLnNpbSkgcmV0dXJuO1xuICAgIHRoaXMubGFuZUdmeC5jbGVhcigpO1xuXG4gICAgY29uc3QgYmxvY2tlZFNldCA9IG5ldyBTZXQodGhpcy5zaW0uc3RhdGUuYmxvY2tlZExhbmVJZHMpO1xuICAgIGNvbnN0IG9wZW4gPSB0aGlzLnNpbS5zdGF0ZS5ncmFpblJvdXRlT3BlbjtcbiAgICBjb25zdCBwdWxzZSA9IDAuNjUgKyAwLjM1ICogTWF0aC5zaW4odGhpcy5hbmltVGltZSAqIDMuNSk7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IEdSQUlOX0xBTkVfQ09PUkRTLmxlbmd0aCAtIDE7IGkrKykge1xuICAgICAgY29uc3QgYSA9IEdSQUlOX0xBTkVfQ09PUkRTW2ldO1xuICAgICAgY29uc3QgYiA9IEdSQUlOX0xBTkVfQ09PUkRTW2kgKyAxXTtcbiAgICAgIGNvbnN0IHBhID0gdGhpcy5oZXhUb1BpeGVsKGEuY29sLCBhLnJvdyk7XG4gICAgICBjb25zdCBwYiA9IHRoaXMuaGV4VG9QaXhlbChiLmNvbCwgYi5yb3cpO1xuXG4gICAgICBjb25zdCBzZWdCbG9ja2VkID0gYmxvY2tlZFNldC5oYXMoaGV4SWQoYS5jb2wsIGEucm93KSkgfHwgYmxvY2tlZFNldC5oYXMoaGV4SWQoYi5jb2wsIGIucm93KSk7XG4gICAgICBjb25zdCBjb2xvciA9IHNlZ0Jsb2NrZWQgPyAweGUwNDgzOCA6IG9wZW4gPyAweGU1Yjk1MiA6IDB4Yzc4ZjNiO1xuICAgICAgY29uc3QgYWxwaGEgPSBzZWdCbG9ja2VkID8gcHVsc2UgOiAwLjgyO1xuXG4gICAgICAvLyBDcmlzcCBzdXBwbHkgbGluZSBzdHJva2VcbiAgICAgIHRoaXMubGFuZUdmeC5saW5lU3R5bGUoc2VnQmxvY2tlZCA/IDQgOiAzLCBjb2xvciwgYWxwaGEpO1xuICAgICAgdGhpcy5sYW5lR2Z4LmxpbmVCZXR3ZWVuKHBhLngsIHBhLnksIHBiLngsIHBiLnkpO1xuXG4gICAgICAvLyBBbmltYXRlZCBkaXJlY3Rpb25hbCBjaGV2cm9uIG1vdmluZyBhbG9uZyB0aGUgbGFuZSB0b3dhcmQgQXRoZW5zXG4gICAgICBjb25zdCB0ID0gKHRoaXMuYW5pbVRpbWUgKiAwLjU1ICsgaSAqIDAuMTgpICUgMTtcbiAgICAgIGNvbnN0IG14ID0gUGhhc2VyLk1hdGguTGluZWFyKHBhLngsIHBiLngsIHQpO1xuICAgICAgY29uc3QgbXkgPSBQaGFzZXIuTWF0aC5MaW5lYXIocGEueSwgcGIueSwgdCk7XG4gICAgICBjb25zdCBhbmcgPSBNYXRoLmF0YW4yKHBiLnkgLSBwYS55LCBwYi54IC0gcGEueCk7XG4gICAgICBjb25zdCBoZWFkTGVuID0gTWF0aC5tYXgoNywgdGhpcy5oZXhSYWRpdXMgKiAwLjIyKTtcblxuICAgICAgdGhpcy5sYW5lR2Z4LmZpbGxTdHlsZShzZWdCbG9ja2VkID8gMHhmZjdiNmIgOiAweGZmZjBjMiwgYWxwaGEpO1xuICAgICAgdGhpcy5sYW5lR2Z4LmZpbGxUcmlhbmdsZShcbiAgICAgICAgbXggKyBNYXRoLmNvcyhhbmcpICogaGVhZExlbixcbiAgICAgICAgbXkgKyBNYXRoLnNpbihhbmcpICogaGVhZExlbixcbiAgICAgICAgbXggKyBNYXRoLmNvcyhhbmcgKyAyLjQ1KSAqIGhlYWRMZW4gKiAwLjgsXG4gICAgICAgIG15ICsgTWF0aC5zaW4oYW5nICsgMi40NSkgKiBoZWFkTGVuICogMC44LFxuICAgICAgICBteCArIE1hdGguY29zKGFuZyAtIDIuNDUpICogaGVhZExlbiAqIDAuOCxcbiAgICAgICAgbXkgKyBNYXRoLnNpbihhbmcgLSAyLjQ1KSAqIGhlYWRMZW4gKiAwLjhcbiAgICAgICk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3RHluYW1pY0Z4KGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmZ4R2Z4LmNsZWFyKCk7XG5cbiAgICAvLyBFdGVzaWFuIHdpbmQgc3RyZWFrcyBpbiBTdW1tZXJcbiAgICBpZiAodGhpcy5zaW0uc3RhdGUuYWN0aXZlRXZlbnQud2luZE1vZGlmaWVyIDwgMCkge1xuICAgICAgdGhpcy5meEdmeC5saW5lU3R5bGUoMS41LCAweGY0ZWFkMywgMC4yNSk7XG4gICAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTQ7IGkrKykge1xuICAgICAgICBjb25zdCBzeCA9ICgoaSAqIDE3MyArIHRoaXMuYW5pbVRpbWUgKiAxMTApICUgKHcgKyAxMjApKSAtIDYwO1xuICAgICAgICBjb25zdCBzeSA9ICgoaSAqIDk3ICsgdGhpcy5hbmltVGltZSAqIDE4MCkgJSAoaCArIDgwKSkgLSA0MDtcbiAgICAgICAgdGhpcy5meEdmeC5saW5lQmV0d2VlbihzeCwgc3ksIHN4IC0gMjQsIHN5ICsgMzYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFZvbGNhbmljIGFzaCB0cmVtb3IgaGF6ZVxuICAgIGlmICh0aGlzLnRyZW1vclRpbWUgPiAwKSB7XG4gICAgICB0aGlzLnRyZW1vclRpbWUgPSBNYXRoLm1heCgwLCB0aGlzLnRyZW1vclRpbWUgLSBkdCk7XG4gICAgICBjb25zdCBhID0gTWF0aC5taW4oMC4zMiwgdGhpcy50cmVtb3JUaW1lICogMC4xNik7XG4gICAgICB0aGlzLmZ4R2Z4LmZpbGxTdHlsZSgweDUyNDUzYiwgYSk7XG4gICAgICB0aGlzLmZ4R2Z4LmZpbGxSZWN0KDAsIDAsIHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB9XG5cbiAgICAvLyBTcGFydGFuIGhhcnZlc3QgcmFpZCBhcnJvdyBmcm9tIFNwYXJ0YSAtPiBBdGhlbnNcbiAgICBpZiAodGhpcy5yYWlkRmxhc2hUaW1lID4gMCkge1xuICAgICAgdGhpcy5yYWlkRmxhc2hUaW1lID0gTWF0aC5tYXgoMCwgdGhpcy5yYWlkRmxhc2hUaW1lIC0gZHQpO1xuICAgICAgY29uc3Qgc3AgPSB0aGlzLmhleFRvUGl4ZWwoU1BBUlRBX0NPT1JELmNvbCwgU1BBUlRBX0NPT1JELnJvdyk7XG4gICAgICBjb25zdCBhdCA9IHRoaXMuaGV4VG9QaXhlbChBVEhFTlNfQ09PUkQuY29sLCBBVEhFTlNfQ09PUkQucm93KTtcbiAgICAgIGNvbnN0IGEgPSBNYXRoLm1pbigwLjksIHRoaXMucmFpZEZsYXNoVGltZSAqIDAuNyk7XG4gICAgICB0aGlzLmZ4R2Z4LmxpbmVTdHlsZSg1LCAweGUwNDgzOCwgYSk7XG4gICAgICB0aGlzLmZ4R2Z4LmxpbmVCZXR3ZWVuKHNwLngsIHNwLnksIGF0LngsIGF0LnkpO1xuICAgICAgdGhpcy5meEdmeC5zdHJva2VDaXJjbGUoYXQueCwgYXQueSwgdGhpcy5oZXhSYWRpdXMgKiAoMS4yIC0gdGhpcy5yYWlkRmxhc2hUaW1lICogMC4yNSkpO1xuICAgIH1cblxuICAgIC8vIE5hdmFsIGNvbWJhdCBidXJzdHNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5jb21iYXRCdXJzdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmNvbWJhdEJ1cnN0c1tpXTtcbiAgICAgIGIudCArPSBkdDtcbiAgICAgIGlmIChiLnQgPiAwLjc1KSB7XG4gICAgICAgIHRoaXMuY29tYmF0QnVyc3RzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBjb25zdCBwID0gdGhpcy5oZXhUb1BpeGVsKGIuY29sLCBiLnJvdyk7XG4gICAgICBjb25zdCBwcm9nID0gYi50IC8gMC43NTtcbiAgICAgIHRoaXMuZnhHZngubGluZVN0eWxlKDMuNSwgMHhmN2Q4OGIsIDEgLSBwcm9nKTtcbiAgICAgIHRoaXMuZnhHZnguc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCB0aGlzLmhleFJhZGl1cyAqICgwLjM1ICsgcHJvZyAqIDAuOTUpKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBvbGxHYW1lcGFkKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5nYW1lcGFkQ29vbGRvd24gPiAwKSB7XG4gICAgICB0aGlzLmdhbWVwYWRDb29sZG93biAtPSBkdDtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuc2ltLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgY29uc3QgcGFkID0gcGFkc1swXTtcbiAgICBpZiAoIXBhZCkgcmV0dXJuO1xuXG4gICAgY29uc3QgZHggPSBNYXRoLmFicyhwYWQuYXhlc1swXSA/PyAwKSA+IDAuNTUgPyBNYXRoLnNpZ24ocGFkLmF4ZXNbMF0pIDogMDtcbiAgICBjb25zdCBkeSA9IE1hdGguYWJzKHBhZC5heGVzWzFdID8/IDApID4gMC41NSA/IE1hdGguc2lnbihwYWQuYXhlc1sxXSkgOiAwO1xuICAgIGlmIChkeCAhPT0gMCB8fCBkeSAhPT0gMCkge1xuICAgICAgY29uc3QgY3VyID0gdGhpcy5zaW0uZ2V0SGV4QnlJZCh0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZEhleElkKSA/PyB0aGlzLnNpbS5zdGF0ZS5oZXhlc1swXTtcbiAgICAgIGNvbnN0IG5jID0gUGhhc2VyLk1hdGguQ2xhbXAoY3VyLmNvbCArIGR4LCAwLCBNQVBfQ09MUyAtIDEpO1xuICAgICAgY29uc3QgbnIgPSBQaGFzZXIuTWF0aC5DbGFtcChjdXIucm93ICsgZHksIDAsIE1BUF9ST1dTIC0gMSk7XG4gICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS5zZWxlY3RIZXgobmMsIG5yKTtcbiAgICAgIHRoaXMuYXBwbHlBY3Rpb25GZWVkYmFjayhyZXMpO1xuICAgICAgdGhpcy5nYW1lcGFkQ29vbGRvd24gPSAwLjIyO1xuICAgIH0gZWxzZSBpZiAocGFkLmJ1dHRvbnNbOV0/LnByZXNzZWQpIHtcbiAgICAgIC8vIFN0YXJ0IGJ1dHRvbiAtPiBFbmQgU2Vhc29uXG4gICAgICBjb25zdCByZXMgPSB0aGlzLnNpbS5lbmRTZWFzb24oKTtcbiAgICAgIHRoaXMuYXBwbHlBY3Rpb25GZWVkYmFjayhyZXMpO1xuICAgICAgdGhpcy5nYW1lcGFkQ29vbGRvd24gPSAwLjU7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgSGV4Q2VsbCwgVW5pdFRva2VuIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBNQVBfQ09MUyA9IDExO1xuZXhwb3J0IGNvbnN0IE1BUF9ST1dTID0gNztcblxuZXhwb3J0IGZ1bmN0aW9uIGhleElkKGNvbDogbnVtYmVyLCByb3c6IG51bWJlcik6IHN0cmluZyB7XG4gIHJldHVybiBgJHtjb2x9LCR7cm93fWA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBvZGRSVG9BeGlhbChjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiB7IHE6IG51bWJlcjsgcjogbnVtYmVyIH0ge1xuICBjb25zdCBxID0gY29sIC0gKChyb3cgLSAocm93ICYgMSkpID4+IDEpO1xuICByZXR1cm4geyBxLCByOiByb3cgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhleERpc3RhbmNlKGMxOiBudW1iZXIsIHIxOiBudW1iZXIsIGMyOiBudW1iZXIsIHIyOiBudW1iZXIpOiBudW1iZXIge1xuICBjb25zdCBhID0gb2RkUlRvQXhpYWwoYzEsIHIxKTtcbiAgY29uc3QgYiA9IG9kZFJUb0F4aWFsKGMyLCByMik7XG4gIHJldHVybiAoXG4gICAgTWF0aC5hYnMoYS5xIC0gYi5xKSArXG4gICAgTWF0aC5hYnMoYS5xICsgYS5yIC0gYi5xIC0gYi5yKSArXG4gICAgTWF0aC5hYnMoYS5yIC0gYi5yKVxuICApIC8gMjtcbn1cblxuY29uc3QgRVZFTl9ST1dfRElSUzogQXJyYXk8W251bWJlciwgbnVtYmVyXT4gPSBbXG4gIFsrMSwgMF0sIFswLCAtMV0sIFstMSwgLTFdLCBbLTEsIDBdLCBbLTEsICsxXSwgWzAsICsxXSxcbl07XG5jb25zdCBPRERfUk9XX0RJUlM6IEFycmF5PFtudW1iZXIsIG51bWJlcl0+ID0gW1xuICBbKzEsIDBdLCBbKzEsIC0xXSwgWzAsIC0xXSwgWy0xLCAwXSwgWzAsICsxXSwgWysxLCArMV0sXG5dO1xuXG5leHBvcnQgZnVuY3Rpb24gZ2V0TmVpZ2hib3JDb29yZHMoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogQXJyYXk8eyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfT4ge1xuICBjb25zdCBkaXJzID0gKHJvdyAmIDEpID09PSAxID8gT0REX1JPV19ESVJTIDogRVZFTl9ST1dfRElSUztcbiAgY29uc3Qgb3V0OiBBcnJheTx7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlciB9PiA9IFtdO1xuICBmb3IgKGNvbnN0IFtkYywgZHJdIG9mIGRpcnMpIHtcbiAgICBjb25zdCBuYyA9IGNvbCArIGRjO1xuICAgIGNvbnN0IG5yID0gcm93ICsgZHI7XG4gICAgaWYgKG5jID49IDAgJiYgbmMgPCBNQVBfQ09MUyAmJiBuciA+PSAwICYmIG5yIDwgTUFQX1JPV1MpIHtcbiAgICAgIG91dC5wdXNoKHsgY29sOiBuYywgcm93OiBuciB9KTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIG91dDtcbn1cblxuLyoqIE9yZGVyZWQgQmxhY2sgU2VhIEdyYWluIFJvdXRlIGZyb20gSGVsbGVzcG9udCAoTkUpIHRvIEF0aGVucyAoUGlyYWV1cykgKi9cbmV4cG9ydCBjb25zdCBHUkFJTl9MQU5FX0NPT1JEUzogQXJyYXk8eyBjb2w6IG51bWJlcjsgcm93OiBudW1iZXIgfT4gPSBbXG4gIHsgY29sOiA5LCByb3c6IDAgfSxcbiAgeyBjb2w6IDgsIHJvdzogMSB9LFxuICB7IGNvbDogNywgcm93OiAxIH0sXG4gIHsgY29sOiA2LCByb3c6IDEgfSxcbiAgeyBjb2w6IDUsIHJvdzogMSB9LFxuICB7IGNvbDogNCwgcm93OiAyIH0sXG4gIHsgY29sOiAzLCByb3c6IDIgfSxcbiAgeyBjb2w6IDIsIHJvdzogMiB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEFUSEVOU19DT09SRCA9IHsgY29sOiAyLCByb3c6IDIgfTtcbmV4cG9ydCBjb25zdCBTUEFSVEFfQ09PUkQgPSB7IGNvbDogMSwgcm93OiA0IH07XG5leHBvcnQgY29uc3QgSEVMTEVTUE9OVF9DT09SRCA9IHsgY29sOiA5LCByb3c6IDAgfTtcblxuY29uc3QgTEFORF9IRVhFUyA9IG5ldyBTZXQoW1xuICAnMCwwJywgJzEsMCcsICcyLDAnLCAnMywwJywgLy8gTWFjZWRvbmlhIC8gVGhyYWNlXG4gICcwLDEnLCAnMSwxJywgICAgICAgICAgICAgICAvLyBUaGVzc2FseVxuICAnMCwyJywgJzEsMicsICAgICAgICAgICAgICAgLy8gQm9lb3RpYVxuICAnMTAsMCcsICcxMCwxJywgJzEwLDInLCAnMTAsMycsICcxMCw0JywgJzEwLDUnLCAvLyBBc2lhIE1pbm9yIC8gQW5hdG9saWFcbiAgJzMsNicsICc0LDYnLCAnNSw2JywgICAgICAgIC8vIENyZXRlXG5dKTtcblxuY29uc3QgUEVMT1BPTk5FU0VfSEVYRVMgPSBuZXcgU2V0KFtcbiAgJzAsMycsICcxLDMnLCAvLyBDb3JpbnRoICYgTWVnYXJhIChib3JkZXJpbmcgQXR0aWNhKVxuICAnMCw0JywgICAgICAgIC8vIEFyY2FkaWFcbiAgJzAsNScsICcxLDUnLCAvLyBMYWNvbmlhIC8gTWVzc2VuaWFcbl0pO1xuXG5pbnRlcmZhY2UgSXNsYW5kU3BlYyB7XG4gIGNvbDogbnVtYmVyO1xuICByb3c6IG51bWJlcjtcbiAgaWQ6IHN0cmluZztcbiAgbmFtZTogc3RyaW5nO1xuICBsb3lhbHR5OiBudW1iZXI7XG4gIGJhc2VTaWx2ZXI6IG51bWJlcjtcbn1cblxuY29uc3QgSVNMQU5EX1NQRUNTOiBJc2xhbmRTcGVjW10gPSBbXG4gIHsgY29sOiA4LCByb3c6IDIsIGlkOiAnbGVzYm9zJywgbmFtZTogJ0xlc2JvcycsIGxveWFsdHk6IDc0LCBiYXNlU2lsdmVyOiAxNCB9LFxuICB7IGNvbDogOCwgcm93OiAzLCBpZDogJ2NoaW9zJywgbmFtZTogJ0NoaW9zJywgbG95YWx0eTogODAsIGJhc2VTaWx2ZXI6IDEzIH0sXG4gIHsgY29sOiA1LCByb3c6IDQsIGlkOiAnbmF4b3MnLCBuYW1lOiAnTmF4b3MnLCBsb3lhbHR5OiA2OCwgYmFzZVNpbHZlcjogMTIgfSxcbiAgeyBjb2w6IDgsIHJvdzogNCwgaWQ6ICdzYW1vcycsIG5hbWU6ICdTYW1vcycsIGxveWFsdHk6IDcyLCBiYXNlU2lsdmVyOiAxNSB9LFxuICB7IGNvbDogOSwgcm93OiA2LCBpZDogJ3Job2RlcycsIG5hbWU6ICdSaG9kZXMnLCBsb3lhbHR5OiA3NiwgYmFzZVNpbHZlcjogMTggfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsSGV4ZXMoKTogSGV4Q2VsbFtdIHtcbiAgY29uc3QgZ3JhaW5TZXQgPSBuZXcgU2V0KEdSQUlOX0xBTkVfQ09PUkRTLm1hcCgoYykgPT4gaGV4SWQoYy5jb2wsIGMucm93KSkpO1xuICBjb25zdCBpc2xhbmRNYXAgPSBuZXcgTWFwPHN0cmluZywgSXNsYW5kU3BlYz4oKTtcbiAgZm9yIChjb25zdCBpc2wgb2YgSVNMQU5EX1NQRUNTKSB7XG4gICAgaXNsYW5kTWFwLnNldChoZXhJZChpc2wuY29sLCBpc2wucm93KSwgaXNsKTtcbiAgfVxuXG4gIGNvbnN0IGhleGVzOiBIZXhDZWxsW10gPSBbXTtcbiAgZm9yIChsZXQgcm93ID0gMDsgcm93IDwgTUFQX1JPV1M7IHJvdysrKSB7XG4gICAgZm9yIChsZXQgY29sID0gMDsgY29sIDwgTUFQX0NPTFM7IGNvbCsrKSB7XG4gICAgICBjb25zdCBpZCA9IGhleElkKGNvbCwgcm93KTtcbiAgICAgIGNvbnN0IGlzR3JhaW5MYW5lID0gZ3JhaW5TZXQuaGFzKGlkKTtcblxuICAgICAgaWYgKGNvbCA9PT0gQVRIRU5TX0NPT1JELmNvbCAmJiByb3cgPT09IEFUSEVOU19DT09SRC5yb3cpIHtcbiAgICAgICAgaGV4ZXMucHVzaCh7XG4gICAgICAgICAgY29sLCByb3csIGlkLFxuICAgICAgICAgIHRlcnJhaW46ICdhdGhlbnMnLFxuICAgICAgICAgIG5hbWU6ICdBdGhlbnMgJiBMb25nIFdhbGxzJyxcbiAgICAgICAgICBpc0dyYWluTGFuZTogdHJ1ZSxcbiAgICAgICAgfSk7XG4gICAgICB9IGVsc2UgaWYgKGNvbCA9PT0gU1BBUlRBX0NPT1JELmNvbCAmJiByb3cgPT09IFNQQVJUQV9DT09SRC5yb3cpIHtcbiAgICAgICAgaGV4ZXMucHVzaCh7XG4gICAgICAgICAgY29sLCByb3csIGlkLFxuICAgICAgICAgIHRlcnJhaW46ICdzcGFydGEnLFxuICAgICAgICAgIG5hbWU6ICdTcGFydGEgKFBlbG9wb25uZXNlKScsXG4gICAgICAgICAgaXNHcmFpbkxhbmU6IGZhbHNlLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSBpZiAoY29sID09PSBIRUxMRVNQT05UX0NPT1JELmNvbCAmJiByb3cgPT09IEhFTExFU1BPTlRfQ09PUkQucm93KSB7XG4gICAgICAgIGhleGVzLnB1c2goe1xuICAgICAgICAgIGNvbCwgcm93LCBpZCxcbiAgICAgICAgICB0ZXJyYWluOiAnZ3JhaW5fcG9ydCcsXG4gICAgICAgICAgbmFtZTogJ0hlbGxlc3BvbnQgR3JhaW4gR2F0ZScsXG4gICAgICAgICAgaXNHcmFpbkxhbmU6IHRydWUsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIGlmIChpc2xhbmRNYXAuaGFzKGlkKSkge1xuICAgICAgICBjb25zdCBzcGVjID0gaXNsYW5kTWFwLmdldChpZCkhO1xuICAgICAgICBoZXhlcy5wdXNoKHtcbiAgICAgICAgICBjb2wsIHJvdywgaWQsXG4gICAgICAgICAgdGVycmFpbjogJ2lzbGFuZCcsXG4gICAgICAgICAgbmFtZTogc3BlYy5uYW1lLFxuICAgICAgICAgIGlzR3JhaW5MYW5lLFxuICAgICAgICAgIGlzbGFuZElkOiBzcGVjLmlkLFxuICAgICAgICAgIGxveWFsdHk6IHNwZWMubG95YWx0eSxcbiAgICAgICAgICB0cmlidXRlOiAnc3RhbmRhcmQnLFxuICAgICAgICAgIHN0YXR1czogJ2xveWFsJyxcbiAgICAgICAgICBiYXNlU2lsdmVyOiBzcGVjLmJhc2VTaWx2ZXIsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIGlmIChQRUxPUE9OTkVTRV9IRVhFUy5oYXMoaWQpKSB7XG4gICAgICAgIGNvbnN0IHJlZ2lvbk5hbWVzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmc+ID0ge1xuICAgICAgICAgICcwLDMnOiAnQ29yaW50aCcsXG4gICAgICAgICAgJzEsMyc6ICdNZWdhcmEgSXN0aG11cycsXG4gICAgICAgICAgJzAsNCc6ICdBcmNhZGlhJyxcbiAgICAgICAgICAnMCw1JzogJ01lc3NlbmlhJyxcbiAgICAgICAgICAnMSw1JzogJ0xhY29uaWEgQ29hc3QnLFxuICAgICAgICB9O1xuICAgICAgICBoZXhlcy5wdXNoKHtcbiAgICAgICAgICBjb2wsIHJvdywgaWQsXG4gICAgICAgICAgdGVycmFpbjogJ3BlbG9wb25uZXNlJyxcbiAgICAgICAgICBuYW1lOiByZWdpb25OYW1lc1tpZF0gfHwgJ1BlbG9wb25uZXNlJyxcbiAgICAgICAgICBpc0dyYWluTGFuZTogZmFsc2UsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIGlmIChMQU5EX0hFWEVTLmhhcyhpZCkpIHtcbiAgICAgICAgbGV0IG5hbWUgPSAnQWVnZWFuIENvYXN0JztcbiAgICAgICAgaWYgKHJvdyA9PT0gMCAmJiBjb2wgPD0gMykgbmFtZSA9ICdUaHJhY2UgJiBNYWNlZG9uaWEnO1xuICAgICAgICBlbHNlIGlmIChjb2wgPT09IDEwKSBuYW1lID0gJ0lvbmlhbiBDb2FzdCAoQXNpYSBNaW5vciknO1xuICAgICAgICBlbHNlIGlmIChyb3cgPT09IDYpIG5hbWUgPSAnQ3JldGUnO1xuICAgICAgICBlbHNlIG5hbWUgPSAnTWFpbmxhbmQgR3JlZWNlJztcbiAgICAgICAgaGV4ZXMucHVzaCh7XG4gICAgICAgICAgY29sLCByb3csIGlkLFxuICAgICAgICAgIHRlcnJhaW46ICdsYW5kJyxcbiAgICAgICAgICBuYW1lLFxuICAgICAgICAgIGlzR3JhaW5MYW5lOiBmYWxzZSxcbiAgICAgICAgfSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBzZWFOYW1lID0gaXNHcmFpbkxhbmUgPyAnQmxhY2sgU2VhIEdyYWluIExhbmUnIDogJ0FlZ2VhbiBTZWEnO1xuICAgICAgICBoZXhlcy5wdXNoKHtcbiAgICAgICAgICBjb2wsIHJvdywgaWQsXG4gICAgICAgICAgdGVycmFpbjogJ3NlYScsXG4gICAgICAgICAgbmFtZTogc2VhTmFtZSxcbiAgICAgICAgICBpc0dyYWluTGFuZSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuICB9XG4gIHJldHVybiBoZXhlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxVbml0cygpOiBVbml0VG9rZW5bXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6ICdmbGVldF9waXJhZXVzJyxcbiAgICAgIG5hbWU6ICcxc3QgVHJpcmVtZSBTcXVhZHJvbicsXG4gICAgICBmYWN0aW9uOiAnYXRoZW5zJyxcbiAgICAgIGtpbmQ6ICd0cmlyZW1lJyxcbiAgICAgIGNvbDogMyxcbiAgICAgIHJvdzogMixcbiAgICAgIHN0cmVuZ3RoOiAxMDAsXG4gICAgICBtYXhNb3ZlczogMyxcbiAgICAgIG1vdmVzTGVmdDogMyxcbiAgICAgIGlzT3ZlcmV4dGVuZGVkOiBmYWxzZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnZmxlZXRfYWVnZWFuJyxcbiAgICAgIG5hbWU6ICcybmQgRGVsaWFuIFNxdWFkcm9uJyxcbiAgICAgIGZhY3Rpb246ICdhdGhlbnMnLFxuICAgICAga2luZDogJ3RyaXJlbWUnLFxuICAgICAgY29sOiA2LFxuICAgICAgcm93OiAzLFxuICAgICAgc3RyZW5ndGg6IDEwMCxcbiAgICAgIG1heE1vdmVzOiAzLFxuICAgICAgbW92ZXNMZWZ0OiAzLFxuICAgICAgaXNPdmVyZXh0ZW5kZWQ6IGZhbHNlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdzdXBwbHlfY29udm95XzEnLFxuICAgICAgbmFtZTogJ0JsYWNrIFNlYSBHcmFpbiBDb252b3knLFxuICAgICAgZmFjdGlvbjogJ2F0aGVucycsXG4gICAgICBraW5kOiAnc3VwcGx5JyxcbiAgICAgIGNvbDogNixcbiAgICAgIHJvdzogMSxcbiAgICAgIHN0cmVuZ3RoOiA4MCxcbiAgICAgIG1heE1vdmVzOiAyLFxuICAgICAgbW92ZXNMZWZ0OiAyLFxuICAgICAgaXNPdmVyZXh0ZW5kZWQ6IGZhbHNlLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdzcGFydGFfcGhhbGFueCcsXG4gICAgICBuYW1lOiAnU3BhcnRhbiBIb3BsaXRlIFBoYWxhbngnLFxuICAgICAgZmFjdGlvbjogJ3NwYXJ0YScsXG4gICAgICBraW5kOiAnaG9wbGl0ZScsXG4gICAgICBjb2w6IDEsXG4gICAgICByb3c6IDMsXG4gICAgICBzdHJlbmd0aDogMTAwLFxuICAgICAgbWF4TW92ZXM6IDEsXG4gICAgICBtb3Zlc0xlZnQ6IDEsXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3NwYXJ0YV9yYWlkZXJfMScsXG4gICAgICBuYW1lOiAnQ29yaW50aGlhbiBSYWlkZXIgR2FsbGV5JyxcbiAgICAgIGZhY3Rpb246ICdzcGFydGEnLFxuICAgICAga2luZDogJ3JhaWRlcicsXG4gICAgICBjb2w6IDMsXG4gICAgICByb3c6IDUsXG4gICAgICBzdHJlbmd0aDogNzAsXG4gICAgICBtYXhNb3ZlczogMixcbiAgICAgIG1vdmVzTGVmdDogMixcbiAgICB9LFxuICBdO1xufVxuIiwgImltcG9ydCB7XG4gIEFUSEVOU19DT09SRCxcbiAgY3JlYXRlSW5pdGlhbEhleGVzLFxuICBjcmVhdGVJbml0aWFsVW5pdHMsXG4gIGdldE5laWdoYm9yQ29vcmRzLFxuICBHUkFJTl9MQU5FX0NPT1JEUyxcbiAgSEVMTEVTUE9OVF9DT09SRCxcbiAgaGV4RGlzdGFuY2UsXG4gIGhleElkLFxuICBTUEFSVEFfQ09PUkQsXG59IGZyb20gJy4vbWFwRGF0YSc7XG5pbXBvcnQge1xuICBDYW1wYWlnblN0YXRlLFxuICBIZXhDZWxsLFxuICBMb2dFbnRyeSxcbiAgU2Vhc29uYWxFdmVudCxcbiAgU2Vhc29uTmFtZSxcbiAgVHJpYnV0ZUxldmVsLFxuICBVbml0VG9rZW4sXG59IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTRUFTT05TOiBTZWFzb25OYW1lW10gPSBbJ1NwcmluZycsICdTdW1tZXInLCAnQXV0dW1uJywgJ1dpbnRlciddO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFjdGlvblJlc3VsdCB7XG4gIG9rOiBib29sZWFuO1xuICBtZXNzYWdlOiBzdHJpbmc7XG4gIHNvdW5kPzogJ2NsaWNrJyB8ICdvYXInIHwgJ2NvaW4nIHwgJ2hvcm4nIHwgJ3NlYXNvbic7XG4gIGNvbWJhdEhleD86IHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH07XG4gIHJhaWRBdGhlbnM/OiBib29sZWFuO1xuICB0cmVtb3I/OiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgQ2FtcGFpZ25TaW11bGF0aW9uIHtcbiAgcHVibGljIHN0YXRlOiBDYW1wYWlnblN0YXRlO1xuICBwcml2YXRlIG5leHRGbGVldFNlcSA9IDM7XG4gIHByaXZhdGUgbmV4dFJhaWRlclNlcSA9IDI7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlRnJlc2hTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGVGcmVzaFN0YXRlKHNjcmVlbjogQ2FtcGFpZ25TdGF0ZVsnc2NyZWVuJ10gPSAncGxheWluZycpOiBDYW1wYWlnblN0YXRlIHtcbiAgICB0aGlzLm5leHRGbGVldFNlcSA9IDM7XG4gICAgdGhpcy5uZXh0UmFpZGVyU2VxID0gMjtcbiAgICBjb25zdCBoZXhlcyA9IGNyZWF0ZUluaXRpYWxIZXhlcygpO1xuICAgIGNvbnN0IHVuaXRzID0gY3JlYXRlSW5pdGlhbFVuaXRzKCk7XG4gICAgY29uc3QgczogQ2FtcGFpZ25TdGF0ZSA9IHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHNlYXNvbkluZGV4OiAxLFxuICAgICAgeWVhcjogMSxcbiAgICAgIHNlYXNvbjogJ1NwcmluZycsXG4gICAgICBzaWx2ZXI6IDkwLFxuICAgICAgZ3JhaW46IDg1LFxuICAgICAgbWFucG93ZXI6IDEwMCxcbiAgICAgIHdhbGxzOiAxMDAsXG4gICAgICBoZWdlbW9ueTogNDAsXG4gICAgICB0YXJnZXRIZWdlbW9ueTogMTgwLFxuICAgICAgbWF4U2Vhc29uczogMTIsXG4gICAgICBncmFpblJvdXRlT3BlbjogdHJ1ZSxcbiAgICAgIGJsb2NrZWRMYW5lSWRzOiBbXSxcbiAgICAgIGFjdGl2ZUV2ZW50OiB7XG4gICAgICAgIGlkOiAnY2FsbV9vcGVuaW5nJyxcbiAgICAgICAgdGl0bGU6ICdPcGVuaW5nIENhbXBhaWduJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdCbGFjayBTZWEgZ3JhaW4gY29udm95cyBzYWlsIHNtb290aGx5LiBXYXRjaCBBdHRpY2EgZm9yIFNwYXJ0YVxcJ3MgU3ByaW5nIGhhcnZlc3QgcmFpZC4nLFxuICAgICAgICB3aW5kTW9kaWZpZXI6IDAsXG4gICAgICAgIGlzVHJlbW9yOiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICBzZWxlY3RlZEhleElkOiBoZXhJZChBVEhFTlNfQ09PUkQuY29sLCBBVEhFTlNfQ09PUkQucm93KSxcbiAgICAgIHNlbGVjdGVkVW5pdElkOiBudWxsLFxuICAgICAgdmljdG9yeTogZmFsc2UsXG4gICAgICBlbmRSZWFzb246ICcnLFxuICAgICAgbG9nczogW1xuICAgICAgICB7IHRleHQ6ICdZZWFyIDEgU3ByaW5nOiBEZWxpYW4gTGVhZ3VlIGZsZWV0IGFzc2VtYmxlZCBhdCBQaXJhZXVzLicsIHRvbmU6ICdnb29kJyB9LFxuICAgICAgICB7IHRleHQ6ICdLZWVwIHRoZSBnb2xkZW4gQmxhY2sgU2VhIGdyYWluIGxhbmUgY2xlYXIgb2YgU3BhcnRhbiByYWlkZXJzLicsIHRvbmU6ICdpbmZvJyB9LFxuICAgICAgXSxcbiAgICAgIGhleGVzLFxuICAgICAgdW5pdHMsXG4gICAgICBzY29yZTogNDAsXG4gICAgICBsaXZlczogMTAwLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIGZsZWV0czogMyxcbiAgICAgICAgbG95YWxJc2xhbmRzOiA1LFxuICAgICAgICB3YWxsczogMTAwLFxuICAgICAgfSxcbiAgICB9O1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZChzKTtcbiAgICByZXR1cm4gcztcbiAgfVxuXG4gIHB1YmxpYyBzdGFydE5ld0NhbXBhaWduKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUZyZXNoU3RhdGUoJ3BsYXlpbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRIZXgoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogSGV4Q2VsbCB8IHVuZGVmaW5lZCB7XG4gICAgcmV0dXJuIHRoaXMuc3RhdGUuaGV4ZXMuZmluZCgoaCkgPT4gaC5jb2wgPT09IGNvbCAmJiBoLnJvdyA9PT0gcm93KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRIZXhCeUlkKGlkOiBzdHJpbmcgfCBudWxsKTogSGV4Q2VsbCB8IHVuZGVmaW5lZCB7XG4gICAgaWYgKCFpZCkgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZS5oZXhlcy5maW5kKChoKSA9PiBoLmlkID09PSBpZCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0VW5pdHNBdChjb2w6IG51bWJlciwgcm93OiBudW1iZXIpOiBVbml0VG9rZW5bXSB7XG4gICAgcmV0dXJuIHRoaXMuc3RhdGUudW5pdHMuZmlsdGVyKCh1KSA9PiB1LmNvbCA9PT0gY29sICYmIHUucm93ID09PSByb3cpO1xuICB9XG5cbiAgcHVibGljIGdldFVuaXRCeUlkKGlkOiBzdHJpbmcgfCBudWxsKTogVW5pdFRva2VuIHwgdW5kZWZpbmVkIHtcbiAgICBpZiAoIWlkKSByZXR1cm4gdW5kZWZpbmVkO1xuICAgIHJldHVybiB0aGlzLnN0YXRlLnVuaXRzLmZpbmQoKHUpID0+IHUuaWQgPT09IGlkKTtcbiAgfVxuXG4gIHB1YmxpYyBpc05hdmlnYWJsZUZvckF0aGVuaWFuU2hpcChoZXg6IEhleENlbGwpOiBib29sZWFuIHtcbiAgICByZXR1cm4gKFxuICAgICAgaGV4LnRlcnJhaW4gPT09ICdzZWEnIHx8XG4gICAgICBoZXgudGVycmFpbiA9PT0gJ2F0aGVucycgfHxcbiAgICAgIGhleC50ZXJyYWluID09PSAnaXNsYW5kJyB8fFxuICAgICAgaGV4LnRlcnJhaW4gPT09ICdncmFpbl9wb3J0J1xuICAgICk7XG4gIH1cblxuICBwdWJsaWMgaXNPdmVyZXh0ZW5kZWRDb29yZChjb2w6IG51bWJlciwgcm93OiBudW1iZXIsIGhleGVzOiBIZXhDZWxsW10gPSB0aGlzLnN0YXRlLmhleGVzKTogYm9vbGVhbiB7XG4gICAgY29uc3QgZGlzdEF0aGVucyA9IGhleERpc3RhbmNlKGNvbCwgcm93LCBBVEhFTlNfQ09PUkQuY29sLCBBVEhFTlNfQ09PUkQucm93KTtcbiAgICBpZiAoZGlzdEF0aGVucyA8PSAzKSByZXR1cm4gZmFsc2U7XG4gICAgLy8gQ2hlY2sgaWYgYWRqYWNlbnQgdG8gb3Igb24gYSBsb3lhbCBEZWxpYW4gaXNsYW5kXG4gICAgZm9yIChjb25zdCBoIG9mIGhleGVzKSB7XG4gICAgICBpZiAoaC50ZXJyYWluID09PSAnaXNsYW5kJyAmJiAoaC5zdGF0dXMgPT09ICdsb3lhbCcgfHwgaC5zdGF0dXMgPT09ICd1bnJlc3QnKSkge1xuICAgICAgICBpZiAoaGV4RGlzdGFuY2UoY29sLCByb3csIGguY29sLCBoLnJvdykgPD0gMSkgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIC8qKiBCRlMgcmVhY2hhYmxlIHNlYS9wb3J0IGhleGVzIGZvciBhIHNlbGVjdGVkIEF0aGVuaWFuIHVuaXQgKi9cbiAgcHVibGljIGdldFJlYWNoYWJsZUhleElkcyh1bml0OiBVbml0VG9rZW4pOiBTZXQ8c3RyaW5nPiB7XG4gICAgY29uc3QgcmVhY2hhYmxlID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgaWYgKHVuaXQuZmFjdGlvbiAhPT0gJ2F0aGVucycgfHwgdW5pdC5tb3Zlc0xlZnQgPD0gMCkgcmV0dXJuIHJlYWNoYWJsZTtcblxuICAgIGNvbnN0IHZpc2l0ZWQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuICAgIGNvbnN0IHN0YXJ0SWQgPSBoZXhJZCh1bml0LmNvbCwgdW5pdC5yb3cpO1xuICAgIHZpc2l0ZWQuc2V0KHN0YXJ0SWQsIDApO1xuICAgIGNvbnN0IHF1ZXVlOiBBcnJheTx7IGNvbDogbnVtYmVyOyByb3c6IG51bWJlcjsgZGlzdDogbnVtYmVyIH0+ID0gW1xuICAgICAgeyBjb2w6IHVuaXQuY29sLCByb3c6IHVuaXQucm93LCBkaXN0OiAwIH0sXG4gICAgXTtcblxuICAgIHdoaWxlIChxdWV1ZS5sZW5ndGggPiAwKSB7XG4gICAgICBjb25zdCBjdXIgPSBxdWV1ZS5zaGlmdCgpITtcbiAgICAgIGlmIChjdXIuZGlzdCA+PSB1bml0Lm1vdmVzTGVmdCkgY29udGludWU7XG5cbiAgICAgIGZvciAoY29uc3QgbiBvZiBnZXROZWlnaGJvckNvb3JkcyhjdXIuY29sLCBjdXIucm93KSkge1xuICAgICAgICBjb25zdCBjZWxsID0gdGhpcy5nZXRIZXgobi5jb2wsIG4ucm93KTtcbiAgICAgICAgaWYgKCFjZWxsIHx8ICF0aGlzLmlzTmF2aWdhYmxlRm9yQXRoZW5pYW5TaGlwKGNlbGwpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgbmlkID0gY2VsbC5pZDtcbiAgICAgICAgY29uc3QgbmV4dERpc3QgPSBjdXIuZGlzdCArIDE7XG4gICAgICAgIGNvbnN0IHByZXZEaXN0ID0gdmlzaXRlZC5nZXQobmlkKTtcbiAgICAgICAgaWYgKHByZXZEaXN0ICE9PSB1bmRlZmluZWQgJiYgcHJldkRpc3QgPD0gbmV4dERpc3QpIGNvbnRpbnVlO1xuXG4gICAgICAgIC8vIEZyaWVuZGx5IHNoaXAgc3RhY2tpbmcgY2FwOiBhbGxvdyBwYXNzaW5nIHRocm91Z2gsIHN0b3Agb24gZW5lbXkgb3IgZW1wdHlcbiAgICAgICAgdmlzaXRlZC5zZXQobmlkLCBuZXh0RGlzdCk7XG4gICAgICAgIGNvbnN0IGVuZW1pZXNIZXJlID0gdGhpcy5nZXRVbml0c0F0KG4uY29sLCBuLnJvdykuc29tZSgodSkgPT4gdS5mYWN0aW9uID09PSAnc3BhcnRhJyk7XG4gICAgICAgIGNvbnN0IGZyaWVuZGx5SGVyZSA9IHRoaXMuZ2V0VW5pdHNBdChuLmNvbCwgbi5yb3cpLnNvbWUoXG4gICAgICAgICAgKHUpID0+IHUuZmFjdGlvbiA9PT0gJ2F0aGVucycgJiYgdS5pZCAhPT0gdW5pdC5pZFxuICAgICAgICApO1xuXG4gICAgICAgIC8vIFN1cHBseSBzaGlwcyBjYW5ub3QgYXR0YWNrIHJhaWRlcnNcbiAgICAgICAgaWYgKHVuaXQua2luZCA9PT0gJ3N1cHBseScgJiYgZW5lbWllc0hlcmUpIGNvbnRpbnVlO1xuXG4gICAgICAgIGlmICghZnJpZW5kbHlIZXJlKSB7XG4gICAgICAgICAgcmVhY2hhYmxlLmFkZChuaWQpO1xuICAgICAgICB9XG4gICAgICAgIC8vIEVudGVyaW5nIGEgaGV4IHdpdGggZW5lbWllcyBzdG9wcyBmdXJ0aGVyIG1vdmVtZW50XG4gICAgICAgIGlmICghZW5lbWllc0hlcmUpIHtcbiAgICAgICAgICBxdWV1ZS5wdXNoKHsgY29sOiBuLmNvbCwgcm93OiBuLnJvdywgZGlzdDogbmV4dERpc3QgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIHJlYWNoYWJsZTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RIZXgoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyKTogQWN0aW9uUmVzdWx0IHtcbiAgICBjb25zdCBjZWxsID0gdGhpcy5nZXRIZXgoY29sLCByb3cpO1xuICAgIGlmICghY2VsbCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnJyB9O1xuXG4gICAgLy8gSWYgYW4gQXRoZW5pYW4gdW5pdCBpcyBjdXJyZW50bHkgc2VsZWN0ZWQgYW5kIHRoaXMgaGV4IGlzIHJlYWNoYWJsZSwgbW92ZS9lbmdhZ2UhXG4gICAgY29uc3Qgc2VsZWN0ZWRVbml0ID0gdGhpcy5nZXRVbml0QnlJZCh0aGlzLnN0YXRlLnNlbGVjdGVkVW5pdElkKTtcbiAgICBpZiAoc2VsZWN0ZWRVbml0ICYmIHNlbGVjdGVkVW5pdC5mYWN0aW9uID09PSAnYXRoZW5zJykge1xuICAgICAgY29uc3QgcmVhY2hhYmxlID0gdGhpcy5nZXRSZWFjaGFibGVIZXhJZHMoc2VsZWN0ZWRVbml0KTtcbiAgICAgIGlmIChyZWFjaGFibGUuaGFzKGNlbGwuaWQpKSB7XG4gICAgICAgIHJldHVybiB0aGlzLm1vdmVVbml0VG8oc2VsZWN0ZWRVbml0LCBjZWxsLmNvbCwgY2VsbC5yb3cpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRIZXhJZCA9IGNlbGwuaWQ7XG4gICAgY29uc3QgYXRoZW5pYW5IZXJlID0gdGhpcy5nZXRVbml0c0F0KGNvbCwgcm93KS5maW5kKCh1KSA9PiB1LmZhY3Rpb24gPT09ICdhdGhlbnMnKTtcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkVW5pdElkID0gYXRoZW5pYW5IZXJlID8gYXRoZW5pYW5IZXJlLmlkIDogbnVsbDtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogYFNlbGVjdGVkICR7Y2VsbC5uYW1lfWAsIHNvdW5kOiAnY2xpY2snIH07XG4gIH1cblxuICBwdWJsaWMgbW92ZVVuaXRUbyh1bml0OiBVbml0VG9rZW4sIHRhcmdldENvbDogbnVtYmVyLCB0YXJnZXRSb3c6IG51bWJlcik6IEFjdGlvblJlc3VsdCB7XG4gICAgY29uc3QgdGFyZ2V0SGV4ID0gdGhpcy5nZXRIZXgodGFyZ2V0Q29sLCB0YXJnZXRSb3cpO1xuICAgIGlmICghdGFyZ2V0SGV4KSByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdJbnZhbGlkIGhleC4nIH07XG5cbiAgICBjb25zdCBkaXN0ID0gTWF0aC5tYXgoMSwgaGV4RGlzdGFuY2UodW5pdC5jb2wsIHVuaXQucm93LCB0YXJnZXRDb2wsIHRhcmdldFJvdykpO1xuICAgIHVuaXQuY29sID0gdGFyZ2V0Q29sO1xuICAgIHVuaXQucm93ID0gdGFyZ2V0Um93O1xuICAgIHVuaXQubW92ZXNMZWZ0ID0gTWF0aC5tYXgoMCwgdW5pdC5tb3Zlc0xlZnQgLSBkaXN0KTtcbiAgICB1bml0LmlzT3ZlcmV4dGVuZGVkID0gdGhpcy5pc092ZXJleHRlbmRlZENvb3JkKHRhcmdldENvbCwgdGFyZ2V0Um93KTtcblxuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRIZXhJZCA9IHRhcmdldEhleC5pZDtcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkVW5pdElkID0gdW5pdC5pZDtcblxuICAgIC8vIENoZWNrIGZvciBlbmVteSByYWlkZXIgZW5nYWdlbWVudFxuICAgIGNvbnN0IGVuZW1pZXMgPSB0aGlzLmdldFVuaXRzQXQodGFyZ2V0Q29sLCB0YXJnZXRSb3cpLmZpbHRlcigodSkgPT4gdS5mYWN0aW9uID09PSAnc3BhcnRhJyk7XG4gICAgaWYgKGVuZW1pZXMubGVuZ3RoID4gMCAmJiB1bml0LmtpbmQgPT09ICd0cmlyZW1lJykge1xuICAgICAgY29uc3QgZW5lbXkgPSBlbmVtaWVzWzBdO1xuICAgICAgY29uc3QgaWR4ID0gdGhpcy5zdGF0ZS51bml0cy5pbmRleE9mKGVuZW15KTtcbiAgICAgIGlmIChpZHggPj0gMCkgdGhpcy5zdGF0ZS51bml0cy5zcGxpY2UoaWR4LCAxKTtcblxuICAgICAgY29uc3QgZG1nID0gTWF0aC5taW4oMjQsIE1hdGgubWF4KDEwLCBNYXRoLnJvdW5kKGVuZW15LnN0cmVuZ3RoICogMC4yNSkpKTtcbiAgICAgIHVuaXQuc3RyZW5ndGggPSBNYXRoLm1heCgyMCwgdW5pdC5zdHJlbmd0aCAtIGRtZyk7XG4gICAgICB0aGlzLnN0YXRlLm1hbnBvd2VyID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5tYW5wb3dlciAtIDYpO1xuICAgICAgdGhpcy5zdGF0ZS5zaWx2ZXIgKz0gMTA7XG4gICAgICB0aGlzLnN0YXRlLmhlZ2Vtb255ICs9IDEyO1xuICAgICAgdW5pdC5tb3Zlc0xlZnQgPSAwO1xuXG4gICAgICBjb25zdCBtc2cgPSBgJHt1bml0Lm5hbWV9IHNhbmsgJHtlbmVteS5uYW1lfSEgKCsxMCBTaWx2ZXIsICsxMiBIZWdlbW9ueSwgLTYgTWFucG93ZXIpYDtcbiAgICAgIHRoaXMucHVzaExvZyhtc2csICdnb29kJyk7XG4gICAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQodGhpcy5zdGF0ZSk7XG4gICAgICB0aGlzLmNoZWNrV2luTG9zcygpO1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IG1zZywgc291bmQ6ICdob3JuJywgY29tYmF0SGV4OiB7IGNvbDogdGFyZ2V0Q29sLCByb3c6IHRhcmdldFJvdyB9IH07XG4gICAgfVxuXG4gICAgLy8gQ2hlY2sgaWYgYXJyaXZpbmcgYXQgYSByZXZvbHRpbmcvZGVmZWN0ZWQgaXNsYW5kIHdpdGggYSB0cmlyZW1lIHRvIHF1ZWxsIGF1dG9tYXRpY2FsbHkgaWYgZGVzaXJlZCwgb3Igbm90aWZ5XG4gICAgbGV0IG1zZyA9IGAke3VuaXQubmFtZX0gc2FpbGVkIHRvICR7dGFyZ2V0SGV4Lm5hbWV9LmA7XG4gICAgaWYgKHVuaXQuaXNPdmVyZXh0ZW5kZWQpIHtcbiAgICAgIG1zZyArPSAnIChPdmVyZXh0ZW5kZWQ6IGV4dHJhIFNpbHZlciAmIE1hbnBvd2VyIHVwa2VlcCBhdCBzZWFzb24gZW5kLiknO1xuICAgIH1cbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQodGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IG1zZywgc291bmQ6ICdvYXInIH07XG4gIH1cblxuICBwdWJsaWMgc2V0SXNsYW5kVHJpYnV0ZShoZXhJZFN0cjogc3RyaW5nLCBsZXZlbDogVHJpYnV0ZUxldmVsKTogQWN0aW9uUmVzdWx0IHtcbiAgICBjb25zdCBjZWxsID0gdGhpcy5nZXRIZXhCeUlkKGhleElkU3RyKTtcbiAgICBpZiAoIWNlbGwgfHwgY2VsbC50ZXJyYWluICE9PSAnaXNsYW5kJykgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTm90IGEgRGVsaWFuIGlzbGFuZC4nIH07XG4gICAgaWYgKGNlbGwuc3RhdHVzID09PSAncmV2b2x0JyB8fCBjZWxsLnN0YXR1cyA9PT0gJ2RlZmVjdGVkJykge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgJHtjZWxsLm5hbWV9IGlzIGluIG9wZW4gZGVmaWFuY2U7IHF1ZWxsIHRoZSByZXZvbHQgZmlyc3QuYCB9O1xuICAgIH1cbiAgICBjZWxsLnRyaWJ1dGUgPSBsZXZlbDtcbiAgICBjb25zdCBtc2cgPSBgU2V0ICR7Y2VsbC5uYW1lfSB0cmlidXRlIHRvICR7bGV2ZWwudG9VcHBlckNhc2UoKX0uYDtcbiAgICB0aGlzLnB1c2hMb2cobXNnLCAnaW5mbycpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBtc2csIHNvdW5kOiAnY2xpY2snIH07XG4gIH1cblxuICBwdWJsaWMgc2VuZElzbGFuZEFpZChoZXhJZFN0cjogc3RyaW5nKTogQWN0aW9uUmVzdWx0IHtcbiAgICBjb25zdCBjZWxsID0gdGhpcy5nZXRIZXhCeUlkKGhleElkU3RyKTtcbiAgICBpZiAoIWNlbGwgfHwgY2VsbC50ZXJyYWluICE9PSAnaXNsYW5kJykgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTm90IGEgRGVsaWFuIGlzbGFuZC4nIH07XG4gICAgaWYgKGNlbGwuc3RhdHVzID09PSAnZGVmZWN0ZWQnKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGAke2NlbGwubmFtZX0gZGVmZWN0ZWQgdG8gU3BhcnRhLiBTZW5kIGEgVHJpcmVtZSB0byByZWNsYWltIGl0LmAgfTtcbiAgICB9XG4gICAgaWYgKHRoaXMuc3RhdGUuc2lsdmVyIDwgMTQgfHwgdGhpcy5zdGF0ZS5ncmFpbiA8IDgpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05lZWQgMTQgU2lsdmVyIGFuZCA4IEdyYWluIHRvIGRpc3BhdGNoIGRpcGxvbWF0aWMgYWlkLicgfTtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zaWx2ZXIgLT0gMTQ7XG4gICAgdGhpcy5zdGF0ZS5ncmFpbiAtPSA4O1xuICAgIGNlbGwubG95YWx0eSA9IE1hdGgubWluKDEwMCwgKGNlbGwubG95YWx0eSA/PyA1MCkgKyAyMik7XG4gICAgaWYgKGNlbGwuc3RhdHVzID09PSAncmV2b2x0JyAmJiBjZWxsLmxveWFsdHkgPj0gMzApIHtcbiAgICAgIGNlbGwuc3RhdHVzID0gJ3VucmVzdCc7XG4gICAgfSBlbHNlIGlmIChjZWxsLmxveWFsdHkgPj0gNDUpIHtcbiAgICAgIGNlbGwuc3RhdHVzID0gJ2xveWFsJztcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5oZWdlbW9ueSArPSA1O1xuICAgIGNvbnN0IG1zZyA9IGBEaXNwYXRjaGVkIGdyYWluICYgc2lsdmVyIGFpZCB0byAke2NlbGwubmFtZX0gKCsyMiBMb3lhbHR5LCArNSBIZWdlbW9ueSkuYDtcbiAgICB0aGlzLnB1c2hMb2cobXNnLCAnZ29vZCcpO1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCh0aGlzLnN0YXRlKTtcbiAgICB0aGlzLmNoZWNrV2luTG9zcygpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBtc2csIHNvdW5kOiAnY29pbicgfTtcbiAgfVxuXG4gIHB1YmxpYyBxdWVsbElzbGFuZFJldm9sdChoZXhJZFN0cjogc3RyaW5nKTogQWN0aW9uUmVzdWx0IHtcbiAgICBjb25zdCBjZWxsID0gdGhpcy5nZXRIZXhCeUlkKGhleElkU3RyKTtcbiAgICBpZiAoIWNlbGwgfHwgY2VsbC50ZXJyYWluICE9PSAnaXNsYW5kJykgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTm90IGFuIGlzbGFuZC4nIH07XG4gICAgaWYgKGNlbGwuc3RhdHVzICE9PSAncmV2b2x0JyAmJiBjZWxsLnN0YXR1cyAhPT0gJ2RlZmVjdGVkJykge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgJHtjZWxsLm5hbWV9IGlzIG5vdCBpbiByZXZvbHQuYCB9O1xuICAgIH1cbiAgICBjb25zdCB0cmlyZW1lTmVhciA9IHRoaXMuc3RhdGUudW5pdHMuZmluZChcbiAgICAgICh1KSA9PlxuICAgICAgICB1LmZhY3Rpb24gPT09ICdhdGhlbnMnICYmXG4gICAgICAgIHUua2luZCA9PT0gJ3RyaXJlbWUnICYmXG4gICAgICAgIGhleERpc3RhbmNlKHUuY29sLCB1LnJvdywgY2VsbC5jb2wsIGNlbGwucm93KSA8PSAxXG4gICAgKTtcbiAgICBpZiAoIXRyaXJlbWVOZWFyKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdNb3ZlIGFuIEF0aGVuaWFuIFRyaXJlbWUgYWRqYWNlbnQgdG8gb3Igb250byB0aGUgaXNsYW5kIHRvIHF1ZWxsIHJldm9sdC4nIH07XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLm1hbnBvd2VyIDwgMTApIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05lZWQgYXQgbGVhc3QgMTAgTWFucG93ZXIgdG8gbGFuZCBtYXJpbmVzLicgfTtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5tYW5wb3dlciAtPSAxMDtcbiAgICB0cmlyZW1lTmVhci5tb3Zlc0xlZnQgPSAwO1xuICAgIHRyaXJlbWVOZWFyLnN0cmVuZ3RoID0gTWF0aC5tYXgoMjUsIHRyaXJlbWVOZWFyLnN0cmVuZ3RoIC0gMTIpO1xuICAgIGNlbGwubG95YWx0eSA9IDQ4O1xuICAgIGNlbGwuc3RhdHVzID0gJ2xveWFsJztcbiAgICBjZWxsLnRyaWJ1dGUgPSAnbGlnaHQnO1xuICAgIHRoaXMuc3RhdGUuaGVnZW1vbnkgKz0gMTQ7XG5cbiAgICBjb25zdCBtc2cgPSBgJHt0cmlyZW1lTmVhci5uYW1lfSByZXN0b3JlZCBBdGhlbmlhbiBhdXRob3JpdHkgb24gJHtjZWxsLm5hbWV9ISAoKzE0IEhlZ2Vtb255KWA7XG4gICAgdGhpcy5wdXNoTG9nKG1zZywgJ2dvb2QnKTtcbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQodGhpcy5zdGF0ZSk7XG4gICAgdGhpcy5jaGVja1dpbkxvc3MoKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogbXNnLCBzb3VuZDogJ2hvcm4nLCBjb21iYXRIZXg6IHsgY29sOiBjZWxsLmNvbCwgcm93OiBjZWxsLnJvdyB9IH07XG4gIH1cblxuICBwdWJsaWMgcmVpbmZvcmNlTG9uZ1dhbGxzKCk6IEFjdGlvblJlc3VsdCB7XG4gICAgaWYgKHRoaXMuc3RhdGUud2FsbHMgPj0gMTAwKSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdMb25nIFdhbGxzIGFyZSBhbHJlYWR5IGF0IGZ1bGwgc3RyZW5ndGggKDEwMCkuJyB9O1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5zaWx2ZXIgPCAyMCB8fCB0aGlzLnN0YXRlLm1hbnBvd2VyIDwgMTApIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05lZWQgMjAgU2lsdmVyIGFuZCAxMCBNYW5wb3dlciB0byByZWluZm9yY2UgdGhlIExvbmcgV2FsbHMuJyB9O1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnNpbHZlciAtPSAyMDtcbiAgICB0aGlzLnN0YXRlLm1hbnBvd2VyIC09IDEwO1xuICAgIHRoaXMuc3RhdGUud2FsbHMgPSBNYXRoLm1pbigxMDAsIHRoaXMuc3RhdGUud2FsbHMgKyAyMCk7XG4gICAgY29uc3QgbXNnID0gYFJlaW5mb3JjZWQgdGhlIExvbmcgV2FsbHMgKCsyMCBEZWZlbnNlLCBub3cgJHt0aGlzLnN0YXRlLndhbGxzfS8xMDApLmA7XG4gICAgdGhpcy5wdXNoTG9nKG1zZywgJ2dvb2QnKTtcbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQodGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IG1zZywgc291bmQ6ICdjb2luJyB9O1xuICB9XG5cbiAgcHVibGljIGNvbW1pc3Npb25UcmlyZW1lKCk6IEFjdGlvblJlc3VsdCB7XG4gICAgY29uc3QgYXRoZW5pYW5UcmlyZW1lcyA9IHRoaXMuc3RhdGUudW5pdHMuZmlsdGVyKFxuICAgICAgKHUpID0+IHUuZmFjdGlvbiA9PT0gJ2F0aGVucycgJiYgdS5raW5kID09PSAndHJpcmVtZSdcbiAgICApO1xuICAgIGlmIChhdGhlbmlhblRyaXJlbWVzLmxlbmd0aCA+PSA0KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdNYXhpbXVtIG9mIDQgQXRoZW5pYW4gVHJpcmVtZSBTcXVhZHJvbnMgcmVhY2hlZC4nIH07XG4gICAgfVxuICAgIGlmICh0aGlzLnN0YXRlLnNpbHZlciA8IDMyIHx8IHRoaXMuc3RhdGUubWFucG93ZXIgPCAxNikge1xuICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiAnTmVlZCAzMiBTaWx2ZXIgYW5kIDE2IE1hbnBvd2VyIHRvIGNvbW1pc3Npb24gYSBUcmlyZW1lLicgfTtcbiAgICB9XG4gICAgLy8gRmluZCBBdGhlbnMgb3IgYWRqYWNlbnQgc2VhIGhleCBmb3Igc3Bhd25cbiAgICBjb25zdCBjYW5kaWRhdGVzID0gW1xuICAgICAgQVRIRU5TX0NPT1JELFxuICAgICAgLi4uZ2V0TmVpZ2hib3JDb29yZHMoQVRIRU5TX0NPT1JELmNvbCwgQVRIRU5TX0NPT1JELnJvdyksXG4gICAgXTtcbiAgICBjb25zdCBvcGVuSGV4ID0gY2FuZGlkYXRlcy5maW5kKChjKSA9PiB7XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5nZXRIZXgoYy5jb2wsIGMucm93KTtcbiAgICAgIHJldHVybiAoXG4gICAgICAgIGNlbGwgJiZcbiAgICAgICAgdGhpcy5pc05hdmlnYWJsZUZvckF0aGVuaWFuU2hpcChjZWxsKSAmJlxuICAgICAgICB0aGlzLmdldFVuaXRzQXQoYy5jb2wsIGMucm93KS5sZW5ndGggPT09IDBcbiAgICAgICk7XG4gICAgfSk7XG4gICAgaWYgKCFvcGVuSGV4KSB7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdDbGVhciBhIHNlYSBoZXggYWRqYWNlbnQgdG8gQXRoZW5zIHRvIGxhdW5jaCBhIG5ldyBUcmlyZW1lLicgfTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnNpbHZlciAtPSAzMjtcbiAgICB0aGlzLnN0YXRlLm1hbnBvd2VyIC09IDE2O1xuICAgIGNvbnN0IHNlcSA9IHRoaXMubmV4dEZsZWV0U2VxKys7XG4gICAgY29uc3QgbmV3VW5pdDogVW5pdFRva2VuID0ge1xuICAgICAgaWQ6IGBmbGVldF8ke3NlcX1gLFxuICAgICAgbmFtZTogYCR7c2VxfXRoIFRyaXJlbWUgU3F1YWRyb25gLFxuICAgICAgZmFjdGlvbjogJ2F0aGVucycsXG4gICAgICBraW5kOiAndHJpcmVtZScsXG4gICAgICBjb2w6IG9wZW5IZXguY29sLFxuICAgICAgcm93OiBvcGVuSGV4LnJvdyxcbiAgICAgIHN0cmVuZ3RoOiAxMDAsXG4gICAgICBtYXhNb3ZlczogMyxcbiAgICAgIG1vdmVzTGVmdDogMixcbiAgICAgIGlzT3ZlcmV4dGVuZGVkOiBmYWxzZSxcbiAgICB9O1xuICAgIHRoaXMuc3RhdGUudW5pdHMucHVzaChuZXdVbml0KTtcbiAgICB0aGlzLnN0YXRlLnNlbGVjdGVkSGV4SWQgPSBoZXhJZChvcGVuSGV4LmNvbCwgb3BlbkhleC5yb3cpO1xuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRVbml0SWQgPSBuZXdVbml0LmlkO1xuICAgIGNvbnN0IG1zZyA9IGBMYXVuY2hlZCAke25ld1VuaXQubmFtZX0gZnJvbSBQaXJhZXVzIWA7XG4gICAgdGhpcy5wdXNoTG9nKG1zZywgJ2dvb2QnKTtcbiAgICB0aGlzLnJlY29tcHV0ZURlcml2ZWQodGhpcy5zdGF0ZSk7XG4gICAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IG1zZywgc291bmQ6ICdvYXInIH07XG4gIH1cblxuICBwdWJsaWMgcmVwYWlyRmxlZXQodW5pdElkOiBzdHJpbmcpOiBBY3Rpb25SZXN1bHQge1xuICAgIGNvbnN0IHVuaXQgPSB0aGlzLmdldFVuaXRCeUlkKHVuaXRJZCk7XG4gICAgaWYgKCF1bml0IHx8IHVuaXQuZmFjdGlvbiAhPT0gJ2F0aGVucycpIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0ludmFsaWQgZmxlZXQuJyB9O1xuICAgIGlmICh1bml0LnN0cmVuZ3RoID49IDEwMCkgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgJHt1bml0Lm5hbWV9IGlzIGFscmVhZHkgYXQgZnVsbCBzdHJlbmd0aC5gIH07XG4gICAgaWYgKHRoaXMuc3RhdGUuc2lsdmVyIDwgMTQgfHwgdGhpcy5zdGF0ZS5tYW5wb3dlciA8IDgpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ05lZWQgMTQgU2lsdmVyIGFuZCA4IE1hbnBvd2VyIHRvIHJlZml0IHNxdWFkcm9uLicgfTtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zaWx2ZXIgLT0gMTQ7XG4gICAgdGhpcy5zdGF0ZS5tYW5wb3dlciAtPSA4O1xuICAgIHVuaXQuc3RyZW5ndGggPSBNYXRoLm1pbigxMDAsIHVuaXQuc3RyZW5ndGggKyAzNSk7XG4gICAgY29uc3QgbXNnID0gYFJlZml0dGVkICR7dW5pdC5uYW1lfSAoU3RyZW5ndGggJHt1bml0LnN0cmVuZ3RofSUpLmA7XG4gICAgdGhpcy5wdXNoTG9nKG1zZywgJ2dvb2QnKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgbWVzc2FnZTogbXNnLCBzb3VuZDogJ2NvaW4nIH07XG4gIH1cblxuICAvKiogQWR2YW5jZSBvbmUgc2Vhc29uOiByZXNvbHZlIHRyaWJ1dGUsIGdyYWluIHJvdXRlLCB1cGtlZXAsIG11dGlueS9kZXNlcnRpb24sIFNwYXJ0YW4gQUksIGV2ZW50cyAqL1xuICBwdWJsaWMgZW5kU2Vhc29uKCk6IEFjdGlvblJlc3VsdCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0NhbXBhaWduIGlzIG5vdCBhY3RpdmUuJyB9O1xuICAgIH1cblxuICAgIGxldCByYWlkQXRoZW5zID0gZmFsc2U7XG4gICAgbGV0IHRyZW1vciA9IGZhbHNlO1xuXG4gICAgLy8gMS4gQ29sbGVjdCBEZWxpYW4gTGVhZ3VlIHRyaWJ1dGUgJiB1cGRhdGUgaXNsYW5kIGxveWFsdHlcbiAgICBsZXQgdHJpYnV0ZVNpbHZlciA9IDEyOyAvLyBBdGhlbnMgZG9tZXN0aWMgY29tbWVyY2UgJiBMYXVyaW9uIHNpbHZlciBtaW5lc1xuICAgIGxldCBsb3lhbENvdW50ID0gMDtcbiAgICBjb25zdCBkZWZlY3RlZElzbGFuZHM6IEhleENlbGxbXSA9IFtdO1xuXG4gICAgZm9yIChjb25zdCBoIG9mIHRoaXMuc3RhdGUuaGV4ZXMpIHtcbiAgICAgIGlmIChoLnRlcnJhaW4gIT09ICdpc2xhbmQnKSBjb250aW51ZTtcbiAgICAgIGlmIChoLnN0YXR1cyA9PT0gJ2RlZmVjdGVkJykge1xuICAgICAgICBkZWZlY3RlZElzbGFuZHMucHVzaChoKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBpZiAoaC5zdGF0dXMgPT09ICdyZXZvbHQnKSB7XG4gICAgICAgIGgubG95YWx0eSA9IE1hdGgubWF4KDAsIChoLmxveWFsdHkgPz8gMTApIC0gMTApO1xuICAgICAgICBpZiAoaC5sb3lhbHR5IDw9IDApIHtcbiAgICAgICAgICBoLnN0YXR1cyA9ICdkZWZlY3RlZCc7XG4gICAgICAgICAgZGVmZWN0ZWRJc2xhbmRzLnB1c2goaCk7XG4gICAgICAgICAgdGhpcy5wdXNoTG9nKGAke2gubmFtZX0gREVGRUNURUQgdG8gdGhlIFBlbG9wb25uZXNpYW4gTGVhZ3VlISBSYWlkZXJzIGxhdW5jaGVkIWAsICd3YXJuJyk7XG4gICAgICAgICAgdGhpcy5zcGF3blNwYXJ0YW5SYWlkZXJOZWFyKGguY29sLCBoLnJvdywgYCR7aC5uYW1lfSBEZWZlY3RvciBHYWxsZXlgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnB1c2hMb2coYCR7aC5uYW1lfSByZW1haW5zIGluIHJldm9sdCBcdTIwMTQgbm8gdHJpYnV0ZSBwYWlkLmAsICd3YXJuJyk7XG4gICAgICAgIH1cbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGJhc2UgPSBoLmJhc2VTaWx2ZXIgPz8gMTI7XG4gICAgICBsZXQgc2lsdmVyR2FpbiA9IGJhc2U7XG4gICAgICBsZXQgbG95YWx0eURlbHRhID0gLTI7XG4gICAgICBpZiAoaC50cmlidXRlID09PSAnbGlnaHQnKSB7XG4gICAgICAgIHNpbHZlckdhaW4gPSBNYXRoLnJvdW5kKGJhc2UgKiAwLjU1KTtcbiAgICAgICAgbG95YWx0eURlbHRhID0gKzc7XG4gICAgICB9IGVsc2UgaWYgKGgudHJpYnV0ZSA9PT0gJ2hlYXZ5Jykge1xuICAgICAgICBzaWx2ZXJHYWluID0gTWF0aC5yb3VuZChiYXNlICogMS41NSk7XG4gICAgICAgIGxveWFsdHlEZWx0YSA9IC0xNTtcbiAgICAgIH1cbiAgICAgIHRyaWJ1dGVTaWx2ZXIgKz0gc2lsdmVyR2FpbjtcbiAgICAgIGgubG95YWx0eSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgKGgubG95YWx0eSA/PyA3MCkgKyBsb3lhbHR5RGVsdGEpKTtcblxuICAgICAgaWYgKGgubG95YWx0eSA8PSAxNSkge1xuICAgICAgICBoLnN0YXR1cyA9ICdyZXZvbHQnO1xuICAgICAgICB0aGlzLnB1c2hMb2coYFJFVk9MVCBvbiAke2gubmFtZX0hIE92ZXItdGF4YXRpb24gc3BhcmtlZCByZWJlbGxpb24uYCwgJ3dhcm4nKTtcbiAgICAgIH0gZWxzZSBpZiAoaC5sb3lhbHR5IDwgNDApIHtcbiAgICAgICAgaC5zdGF0dXMgPSAndW5yZXN0JztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGguc3RhdHVzID0gJ2xveWFsJztcbiAgICAgICAgbG95YWxDb3VudCsrO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIDIuIEJsYWNrIFNlYSBHcmFpbiBTdXBwbHkgTGluZSBjaGVja1xuICAgIHRoaXMucmVjb21wdXRlRGVyaXZlZCh0aGlzLnN0YXRlKTtcbiAgICBjb25zdCBoYXNTdXBwbHlTaGlwID0gdGhpcy5zdGF0ZS51bml0cy5zb21lKCh1KSA9PiB1LmZhY3Rpb24gPT09ICdhdGhlbnMnICYmIHUua2luZCA9PT0gJ3N1cHBseScpO1xuICAgIGxldCBncmFpbkluY29tZSA9IDg7IC8vIExvY2FsIEF0dGljIGZhcm1zXG4gICAgaWYgKHRoaXMuc3RhdGUuZ3JhaW5Sb3V0ZU9wZW4pIHtcbiAgICAgIGdyYWluSW5jb21lICs9IGhhc1N1cHBseVNoaXAgPyAyOCA6IDIwO1xuICAgIH0gZWxzZSB7XG4gICAgICBncmFpbkluY29tZSArPSA2O1xuICAgICAgdGhpcy5wdXNoTG9nKCdCbGFjayBTZWEgZ3JhaW4gcm91dGUgaXMgQkxPQ0tBREVEIGJ5IFNwYXJ0YW4gcmFpZGVycyEgR3JhaW4gc3VwcGx5IHNsYXNoZWQuJywgJ3dhcm4nKTtcbiAgICB9XG5cbiAgICAvLyAzLiBGbGVldCB1cGtlZXAgJiBPdmVyZXh0ZW5zaW9uIHBlbmFsdGllc1xuICAgIGxldCBmbGVldFNpbHZlclVwa2VlcCA9IDA7XG4gICAgbGV0IG92ZXJleHRNYW5wb3dlciA9IDA7XG4gICAgbGV0IG92ZXJleHRDb3VudCA9IDA7XG4gICAgZm9yIChjb25zdCB1IG9mIHRoaXMuc3RhdGUudW5pdHMpIHtcbiAgICAgIGlmICh1LmZhY3Rpb24gIT09ICdhdGhlbnMnKSBjb250aW51ZTtcbiAgICAgIGZsZWV0U2lsdmVyVXBrZWVwICs9IHUua2luZCA9PT0gJ3RyaXJlbWUnID8gOCA6IDQ7XG4gICAgICB1LmlzT3ZlcmV4dGVuZGVkID0gdGhpcy5pc092ZXJleHRlbmRlZENvb3JkKHUuY29sLCB1LnJvdyk7XG4gICAgICBpZiAodS5pc092ZXJleHRlbmRlZCkge1xuICAgICAgICBmbGVldFNpbHZlclVwa2VlcCArPSA3O1xuICAgICAgICBvdmVyZXh0TWFucG93ZXIgKz0gNTtcbiAgICAgICAgb3ZlcmV4dENvdW50Kys7XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChvdmVyZXh0Q291bnQgPiAwKSB7XG4gICAgICB0aGlzLnB1c2hMb2coXG4gICAgICAgIGBPdmVyZXh0ZW5kZWQgZmxlZXQgcGVuYWx0eTogLSR7b3ZlcmV4dENvdW50ICogN30gZXh0cmEgU2lsdmVyLCAtJHtvdmVyZXh0TWFucG93ZXJ9IE1hbnBvd2VyLmAsXG4gICAgICAgICd3YXJuJ1xuICAgICAgKTtcbiAgICB9XG5cbiAgICBjb25zdCBncmFpbkNvbnN1bXB0aW9uID0gMjI7XG4gICAgdGhpcy5zdGF0ZS5zaWx2ZXIgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnNpbHZlciArIHRyaWJ1dGVTaWx2ZXIgLSBmbGVldFNpbHZlclVwa2VlcCk7XG4gICAgdGhpcy5zdGF0ZS5ncmFpbiA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuZ3JhaW4gKyBncmFpbkluY29tZSAtIGdyYWluQ29uc3VtcHRpb24pO1xuICAgIHRoaXMuc3RhdGUubWFucG93ZXIgPSBNYXRoLm1heChcbiAgICAgIDAsXG4gICAgICBNYXRoLm1pbigxMjAsIHRoaXMuc3RhdGUubWFucG93ZXIgKyAodGhpcy5zdGF0ZS5ncmFpbiA+IDIwID8gOSA6IDIpIC0gb3ZlcmV4dE1hbnBvd2VyKVxuICAgICk7XG5cbiAgICAvLyA0LiBNdXRpbnkgKFNpbHZlciA9PSAwKSAmIEdhcnJpc29uIERlc2VydGlvbiAoR3JhaW4gPT0gMClcbiAgICBpZiAodGhpcy5zdGF0ZS5zaWx2ZXIgPT09IDApIHtcbiAgICAgIHRoaXMucHVzaExvZygnTVVUSU5ZISBTaWx2ZXIgcmVzZXJ2ZXMgcmFuIGRyeSBcdTIwMTQgY3Jld3MgYWJhbmRvbiBBdGhlbmlhbiB0cmlyZW1lcyEnLCAnd2FybicpO1xuICAgICAgZm9yIChsZXQgaSA9IHRoaXMuc3RhdGUudW5pdHMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgICAgY29uc3QgdSA9IHRoaXMuc3RhdGUudW5pdHNbaV07XG4gICAgICAgIGlmICh1LmZhY3Rpb24gPT09ICdhdGhlbnMnKSB7XG4gICAgICAgICAgdS5zdHJlbmd0aCAtPSAyNjtcbiAgICAgICAgICBpZiAodS5zdHJlbmd0aCA8PSAwKSB7XG4gICAgICAgICAgICB0aGlzLnB1c2hMb2coYCR7dS5uYW1lfSBkaXNiYW5kZWQgaW4gbXV0aW55IWAsICd3YXJuJyk7XG4gICAgICAgICAgICB0aGlzLnN0YXRlLnVuaXRzLnNwbGljZShpLCAxKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5ncmFpbiA9PT0gMCkge1xuICAgICAgdGhpcy5zdGF0ZS53YWxscyA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUud2FsbHMgLSAxOCk7XG4gICAgICB0aGlzLnN0YXRlLm1hbnBvd2VyID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5tYW5wb3dlciAtIDEwKTtcbiAgICAgIHRoaXMucHVzaExvZygnR0FSUklTT04gREVTRVJUSU9OISBTdGFydmluZyBzb2xkaWVycyBsZWF2ZSB0aGUgTG9uZyBXYWxscyAoLTE4IERlZmVuc2UpLicsICd3YXJuJyk7XG4gICAgfVxuXG4gICAgLy8gNS4gQWR2YW5jZSBTZWFzb24gJiBZZWFyXG4gICAgdGhpcy5zdGF0ZS5zZWFzb25JbmRleCArPSAxO1xuICAgIGNvbnN0IHNlYXNvbklkeCA9ICh0aGlzLnN0YXRlLnNlYXNvbkluZGV4IC0gMSkgJSA0O1xuICAgIHRoaXMuc3RhdGUuc2Vhc29uID0gU0VBU09OU1tzZWFzb25JZHhdO1xuICAgIHRoaXMuc3RhdGUueWVhciA9IE1hdGguZmxvb3IoKHRoaXMuc3RhdGUuc2Vhc29uSW5kZXggLSAxKSAvIDQpICsgMTtcblxuICAgIC8vIDYuIFNwYXJ0YW4gSGFydmVzdCBSYWlkcyAoU3ByaW5nICYgU3VtbWVyKSArIFBlbG9wb25uZXNpYW4gUmFpZGVyIEFJXG4gICAgaWYgKHRoaXMuc3RhdGUuc2Vhc29uID09PSAnU3ByaW5nJyB8fCB0aGlzLnN0YXRlLnNlYXNvbiA9PT0gJ1N1bW1lcicpIHtcbiAgICAgIHJhaWRBdGhlbnMgPSB0cnVlO1xuICAgICAgLy8gQ2hlY2sgaWYgYW4gQXRoZW5pYW4gdHJpcmVtZSBpcyBndWFyZGluZyBQaXJhZXVzL1Nhcm9uaWMgR3VsZiB0byBjb3VudGVyLXJhaWQgUGVsb3Bvbm5lc2VcbiAgICAgIGNvbnN0IGNvYXN0YWxHdWFyZCA9IHRoaXMuc3RhdGUudW5pdHMuc29tZShcbiAgICAgICAgKHUpID0+XG4gICAgICAgICAgdS5mYWN0aW9uID09PSAnYXRoZW5zJyAmJlxuICAgICAgICAgIHUua2luZCA9PT0gJ3RyaXJlbWUnICYmXG4gICAgICAgICAgaGV4RGlzdGFuY2UodS5jb2wsIHUucm93LCBTUEFSVEFfQ09PUkQuY29sLCBTUEFSVEFfQ09PUkQucm93KSA8PSAzXG4gICAgICApO1xuICAgICAgY29uc3Qgd2FsbERhbWFnZSA9IGNvYXN0YWxHdWFyZCA/IDkgOiAxNTtcbiAgICAgIGNvbnN0IGdyYWluUGx1bmRlciA9IGNvYXN0YWxHdWFyZCA/IDYgOiAxMTtcbiAgICAgIHRoaXMuc3RhdGUud2FsbHMgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLndhbGxzIC0gd2FsbERhbWFnZSk7XG4gICAgICB0aGlzLnN0YXRlLmdyYWluID0gTWF0aC5tYXgoMCwgdGhpcy5zdGF0ZS5ncmFpbiAtIGdyYWluUGx1bmRlcik7XG4gICAgICB0aGlzLnB1c2hMb2coXG4gICAgICAgIGBTcGFydGFuICR7dGhpcy5zdGF0ZS5zZWFzb259IEhhcnZlc3QgUmFpZCBvbiBBdHRpY2EhIExvbmcgV2FsbHMgLSR7d2FsbERhbWFnZX0sIEdyYWluIC0ke2dyYWluUGx1bmRlcn0ke2NvYXN0YWxHdWFyZCA/ICcgKGJsdW50ZWQgYnkgY29hc3RhbCBmbGVldCknIDogJyd9LmAsXG4gICAgICAgICd3YXJuJ1xuICAgICAgKTtcbiAgICB9XG5cbiAgICAvLyBNb3ZlIGV4aXN0aW5nIFNwYXJ0YW4gcmFpZGVycyB0b3dhcmQgdGhlIEJsYWNrIFNlYSBHcmFpbiBMYW5lXG4gICAgdGhpcy5zdGVwU3BhcnRhblJhaWRlcnMoKTtcblxuICAgIC8vIFBlcmlvZGljYWxseSBzcGF3biBhIFBlbG9wb25uZXNpYW4gcmFpZGVyIGZyb20gU3BhcnRhL0NvcmludGhcbiAgICBjb25zdCBjdXJyZW50UmFpZGVycyA9IHRoaXMuc3RhdGUudW5pdHMuZmlsdGVyKCh1KSA9PiB1LmZhY3Rpb24gPT09ICdzcGFydGEnICYmIHUua2luZCA9PT0gJ3JhaWRlcicpO1xuICAgIGlmIChjdXJyZW50UmFpZGVycy5sZW5ndGggPCAyICYmICh0aGlzLnN0YXRlLnNlYXNvbkluZGV4ICUgMiA9PT0gMCB8fCBkZWZlY3RlZElzbGFuZHMubGVuZ3RoID4gMCkpIHtcbiAgICAgIHRoaXMuc3Bhd25TcGFydGFuUmFpZGVyTmVhcigyLCA1LCBgUGVsb3Bvbm5lc2lhbiBSYWlkZXIgIyR7dGhpcy5uZXh0UmFpZGVyU2VxKyt9YCk7XG4gICAgfVxuXG4gICAgLy8gNy4gU2Vhc29uYWwgRXZlbnQgKEV0ZXNpYW4gV2luZHMsIFZvbGNhbmljIEFzaCBUcmVtb3JzLCBIYXJ2ZXN0cywgRmVzdGl2YWxzKVxuICAgIGNvbnN0IGV2ID0gdGhpcy5yb2xsU2Vhc29uYWxFdmVudCh0aGlzLnN0YXRlLnNlYXNvbkluZGV4LCB0aGlzLnN0YXRlLnNlYXNvbik7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVFdmVudCA9IGV2O1xuICAgIGlmIChldi5pc1RyZW1vcikge1xuICAgICAgdHJlbW9yID0gdHJ1ZTtcbiAgICAgIHRoaXMuc3RhdGUuZ3JhaW4gPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLmdyYWluIC0gOCk7XG4gICAgICBmb3IgKGNvbnN0IGggb2YgdGhpcy5zdGF0ZS5oZXhlcykge1xuICAgICAgICBpZiAoaC50ZXJyYWluID09PSAnaXNsYW5kJyAmJiBoLnN0YXR1cyAhPT0gJ2RlZmVjdGVkJykge1xuICAgICAgICAgIGgubG95YWx0eSA9IE1hdGgubWF4KDUsIChoLmxveWFsdHkgPz8gNTApIC0gOCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMucHVzaExvZyhgRVZFTlQ6ICR7ZXYudGl0bGV9IFx1MjAxNCAke2V2LmRlc2NyaXB0aW9ufWAsICd3YXJuJyk7XG4gICAgfSBlbHNlIGlmIChldi5pZCA9PT0gJ2J1bXBlcl9ncmFpbicgJiYgdGhpcy5zdGF0ZS5ncmFpblJvdXRlT3Blbikge1xuICAgICAgdGhpcy5zdGF0ZS5ncmFpbiArPSAxNDtcbiAgICAgIHRoaXMucHVzaExvZyhgRVZFTlQ6ICR7ZXYudGl0bGV9IFx1MjAxNCArMTQgR3JhaW4gYXJyaXZlZCBmcm9tIHRoZSBCbGFjayBTZWEhYCwgJ2dvb2QnKTtcbiAgICB9IGVsc2UgaWYgKGV2LmlkID09PSAncGFuYXRoZW5haWMnKSB7XG4gICAgICBmb3IgKGNvbnN0IGggb2YgdGhpcy5zdGF0ZS5oZXhlcykge1xuICAgICAgICBpZiAoaC50ZXJyYWluID09PSAnaXNsYW5kJyAmJiBoLnN0YXR1cyA9PT0gJ2xveWFsJykge1xuICAgICAgICAgIGgubG95YWx0eSA9IE1hdGgubWluKDEwMCwgKGgubG95YWx0eSA/PyA2MCkgKyAxMCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuc3RhdGUuaGVnZW1vbnkgKz0gMTA7XG4gICAgICB0aGlzLnB1c2hMb2coYEVWRU5UOiAke2V2LnRpdGxlfSBcdTIwMTQgKzEwIExveWFsdHkgJiArMTAgSGVnZW1vbnkuYCwgJ2dvb2QnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wdXNoTG9nKGBFVkVOVDogJHtldi50aXRsZX0gXHUyMDE0ICR7ZXYuZGVzY3JpcHRpb259YCwgJ2luZm8nKTtcbiAgICB9XG5cbiAgICAvLyA4LiBSZWZyZXNoIEF0aGVuaWFuIGZsZWV0IG1vdmVtZW50IChhcHBseWluZyBFdGVzaWFuIHdpbmQgbW9kaWZpZXIpXG4gICAgZm9yIChjb25zdCB1IG9mIHRoaXMuc3RhdGUudW5pdHMpIHtcbiAgICAgIGlmICh1LmZhY3Rpb24gPT09ICdhdGhlbnMnKSB7XG4gICAgICAgIHUubW92ZXNMZWZ0ID0gTWF0aC5tYXgoMSwgdS5tYXhNb3ZlcyArIGV2LndpbmRNb2RpZmllcik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gOS4gSGVnZW1vbnkgcHJvZ3Jlc3Npb25cbiAgICBjb25zdCBoZWdlbW9ueUdhaW4gPSBsb3lhbENvdW50ICogMyArICh0aGlzLnN0YXRlLmdyYWluUm91dGVPcGVuID8gNiA6IDApIC0gZGVmZWN0ZWRJc2xhbmRzLmxlbmd0aCAqIDU7XG4gICAgdGhpcy5zdGF0ZS5oZWdlbW9ueSA9IE1hdGgubWF4KDAsIHRoaXMuc3RhdGUuaGVnZW1vbnkgKyBoZWdlbW9ueUdhaW4pO1xuXG4gICAgdGhpcy5yZWNvbXB1dGVEZXJpdmVkKHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuY2hlY2tXaW5Mb3NzKCk7XG5cbiAgICByZXR1cm4ge1xuICAgICAgb2s6IHRydWUsXG4gICAgICBtZXNzYWdlOiBgWWVhciAke3RoaXMuc3RhdGUueWVhcn0gJHt0aGlzLnN0YXRlLnNlYXNvbn0gYmVnaW5zLiAke2V2LnRpdGxlfS5gLFxuICAgICAgc291bmQ6IHJhaWRBdGhlbnMgfHwgdHJlbW9yID8gJ2hvcm4nIDogJ3NlYXNvbicsXG4gICAgICByYWlkQXRoZW5zLFxuICAgICAgdHJlbW9yLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTcGFydGFuUmFpZGVycygpOiB2b2lkIHtcbiAgICBjb25zdCB0YXJnZXRMYW5lID0gW1xuICAgICAgeyBjb2w6IDUsIHJvdzogMSB9LFxuICAgICAgeyBjb2w6IDYsIHJvdzogMSB9LFxuICAgICAgeyBjb2w6IDcsIHJvdzogMSB9LFxuICAgICAgeyBjb2w6IDQsIHJvdzogMiB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCB1IG9mIHRoaXMuc3RhdGUudW5pdHMpIHtcbiAgICAgIGlmICh1LmZhY3Rpb24gIT09ICdzcGFydGEnIHx8IHUua2luZCAhPT0gJ3JhaWRlcicpIGNvbnRpbnVlO1xuICAgICAgLy8gUGljayBjbG9zZXN0IGdyYWluIGxhbmUgaGV4XG4gICAgICBsZXQgYmVzdFRhcmdldCA9IHRhcmdldExhbmVbMF07XG4gICAgICBsZXQgYmVzdEQgPSA5OTk7XG4gICAgICBmb3IgKGNvbnN0IHQgb2YgdGFyZ2V0TGFuZSkge1xuICAgICAgICBjb25zdCBkID0gaGV4RGlzdGFuY2UodS5jb2wsIHUucm93LCB0LmNvbCwgdC5yb3cpO1xuICAgICAgICBpZiAoZCA8IGJlc3REKSB7XG4gICAgICAgICAgYmVzdEQgPSBkO1xuICAgICAgICAgIGJlc3RUYXJnZXQgPSB0O1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoYmVzdEQgPT09IDApIGNvbnRpbnVlOyAvLyBBbHJlYWR5IGJsb2NrYWRpbmcgdGhlIGxhbmUhXG5cbiAgICAgIC8vIFN0ZXAgMSBoZXggY2xvc2VyIGF2b2lkaW5nIGxhbmQgYW5kIEF0aGVuaWFuIHRyaXJlbWVzICh1bmxlc3MgYXR0YWNraW5nIHN1cHBseSBzaGlwKVxuICAgICAgY29uc3QgbmVpZ2hib3JzID0gZ2V0TmVpZ2hib3JDb29yZHModS5jb2wsIHUucm93KTtcbiAgICAgIGxldCBjaG9zZW46IHsgY29sOiBudW1iZXI7IHJvdzogbnVtYmVyIH0gfCBudWxsID0gbnVsbDtcbiAgICAgIGxldCBjaG9zZW5EaXN0ID0gYmVzdEQ7XG4gICAgICBmb3IgKGNvbnN0IG4gb2YgbmVpZ2hib3JzKSB7XG4gICAgICAgIGNvbnN0IGNlbGwgPSB0aGlzLmdldEhleChuLmNvbCwgbi5yb3cpO1xuICAgICAgICBpZiAoIWNlbGwgfHwgY2VsbC50ZXJyYWluICE9PSAnc2VhJykgY29udGludWU7XG4gICAgICAgIGNvbnN0IG9jYyA9IHRoaXMuZ2V0VW5pdHNBdChuLmNvbCwgbi5yb3cpO1xuICAgICAgICBpZiAob2NjLnNvbWUoKG8pID0+IG8uZmFjdGlvbiA9PT0gJ3NwYXJ0YScgfHwgby5raW5kID09PSAndHJpcmVtZScpKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZCA9IGhleERpc3RhbmNlKG4uY29sLCBuLnJvdywgYmVzdFRhcmdldC5jb2wsIGJlc3RUYXJnZXQucm93KTtcbiAgICAgICAgaWYgKGQgPCBjaG9zZW5EaXN0KSB7XG4gICAgICAgICAgY2hvc2VuRGlzdCA9IGQ7XG4gICAgICAgICAgY2hvc2VuID0gbjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKGNob3Nlbikge1xuICAgICAgICB1LmNvbCA9IGNob3Nlbi5jb2w7XG4gICAgICAgIHUucm93ID0gY2hvc2VuLnJvdztcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduU3BhcnRhblJhaWRlck5lYXIoY29sOiBudW1iZXIsIHJvdzogbnVtYmVyLCBuYW1lOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjYW5kaWRhdGVzID0gW3sgY29sLCByb3cgfSwgLi4uZ2V0TmVpZ2hib3JDb29yZHMoY29sLCByb3cpXTtcbiAgICBjb25zdCBvcGVuID0gY2FuZGlkYXRlcy5maW5kKChjKSA9PiB7XG4gICAgICBjb25zdCBjZWxsID0gdGhpcy5nZXRIZXgoYy5jb2wsIGMucm93KTtcbiAgICAgIHJldHVybiBjZWxsICYmIGNlbGwudGVycmFpbiA9PT0gJ3NlYScgJiYgdGhpcy5nZXRVbml0c0F0KGMuY29sLCBjLnJvdykubGVuZ3RoID09PSAwO1xuICAgIH0pO1xuICAgIGlmICghb3BlbikgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUudW5pdHMucHVzaCh7XG4gICAgICBpZDogYHJhaWRlcl8ke3RoaXMubmV4dFJhaWRlclNlcSsrfWAsXG4gICAgICBuYW1lLFxuICAgICAgZmFjdGlvbjogJ3NwYXJ0YScsXG4gICAgICBraW5kOiAncmFpZGVyJyxcbiAgICAgIGNvbDogb3Blbi5jb2wsXG4gICAgICByb3c6IG9wZW4ucm93LFxuICAgICAgc3RyZW5ndGg6IDc1LFxuICAgICAgbWF4TW92ZXM6IDIsXG4gICAgICBtb3Zlc0xlZnQ6IDIsXG4gICAgfSk7XG4gICAgdGhpcy5wdXNoTG9nKGAke25hbWV9IHNwb3R0ZWQgZW50ZXJpbmcgdGhlIEFlZ2VhbiBTZWEhYCwgJ3dhcm4nKTtcbiAgfVxuXG4gIHByaXZhdGUgcm9sbFNlYXNvbmFsRXZlbnQoc2Vhc29uSW5kZXg6IG51bWJlciwgc2Vhc29uOiBTZWFzb25OYW1lKTogU2Vhc29uYWxFdmVudCB7XG4gICAgaWYgKHNlYXNvbiA9PT0gJ1N1bW1lcicpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIGlkOiAnZXRlc2lhbl93aW5kcycsXG4gICAgICAgIHRpdGxlOiAnRXRlc2lhbiBOb3J0aCBXaW5kcycsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRmllcmNlIHN1bW1lciBNZWx0ZW1pIGd1c3RzIHNsb3cgQWVnZWFuIG1hbmV1dmVyaW5nICgtMSBuYXZhbCBtb3ZlbWVudCB0aGlzIHNlYXNvbikuJyxcbiAgICAgICAgd2luZE1vZGlmaWVyOiAtMSxcbiAgICAgICAgaXNUcmVtb3I6IGZhbHNlLFxuICAgICAgfTtcbiAgICB9XG4gICAgaWYgKHNlYXNvbkluZGV4ID09PSA1IHx8IHNlYXNvbkluZGV4ID09PSAxMCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgaWQ6ICd2b2xjYW5pY190cmVtb3InLFxuICAgICAgICB0aXRsZTogJ1ZvbGNhbmljIEFzaCBUcmVtb3JzIChUaGVyYSknLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0FlZ2VhbiBzZWlzbWljIHRyZW1vcnMgYW5kIGFzaCBwbHVtZXMgc2hha2UgbW9yYWxlICgtOCBJc2xhbmQgTG95YWx0eSwgLTggR3JhaW4pLicsXG4gICAgICAgIHdpbmRNb2RpZmllcjogMCxcbiAgICAgICAgaXNUcmVtb3I6IHRydWUsXG4gICAgICB9O1xuICAgIH1cbiAgICBpZiAoc2Vhc29uID09PSAnQXV0dW1uJykge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgaWQ6ICdidW1wZXJfZ3JhaW4nLFxuICAgICAgICB0aXRsZTogJ0JsYWNrIFNlYSBIYXJ2ZXN0IENvbnZveScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnRmF2b3JhYmxlIFBvbnRpYyB0cmFkZSB3aW5kcyBib29zdCBncmFpbiBzaGlwbWVudHMgKCsxNCBHcmFpbiBpZiBsYW5lIGlzIG9wZW4pLicsXG4gICAgICAgIHdpbmRNb2RpZmllcjogKzEsXG4gICAgICAgIGlzVHJlbW9yOiBmYWxzZSxcbiAgICAgIH07XG4gICAgfVxuICAgIGlmIChzZWFzb24gPT09ICdXaW50ZXInKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICBpZDogJ3dpbnRlcl9sdWxsJyxcbiAgICAgICAgdGl0bGU6ICdXaW50ZXIgU2VhcyAmIERpcGxvbWFjeScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3BhcnRhbiBob3BsaXRlcyB3aXRoZHJhdyB0byB0aGUgUGVsb3Bvbm5lc2UuIElkZWFsIHRpbWUgdG8gcmVwYWlyIHdhbGxzIGFuZCBzb290aGUgYWxsaWVzLicsXG4gICAgICAgIHdpbmRNb2RpZmllcjogMCxcbiAgICAgICAgaXNUcmVtb3I6IGZhbHNlLFxuICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgIGlkOiAncGFuYXRoZW5haWMnLFxuICAgICAgdGl0bGU6ICdQYW5hdGhlbmFpYyBBc3NlbWJseScsXG4gICAgICBkZXNjcmlwdGlvbjogJ1NwcmluZyB0cmlidXRlIGNlcmVtb255IHN0cmVuZ3RoZW5zIGxveWFsIERlbGlhbiBMZWFndWUgYm9uZHMgKCsxMCBMb3lhbHR5LCArMTAgSGVnZW1vbnkpLicsXG4gICAgICB3aW5kTW9kaWZpZXI6IDAsXG4gICAgICBpc1RyZW1vcjogZmFsc2UsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tXaW5Mb3NzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5zdGF0ZS53YWxscyA8PSAwKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgJ0F0aGVuc1xcJyBMb25nIFdhbGxzIGhhdmUgZmFsbGVuIHRvIFNwYXJ0YW4gaG9wbGl0ZXMgYW5kIGRlc2VydGlvbi4gUGVsb3Bvbm5lc2lhbiBsYW5kIHN1cHJlbWFjeSBwcmV2YWlscy4nO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IGxveWFsSXNsYW5kcyA9IHRoaXMuc3RhdGUuaGV4ZXMuZmlsdGVyKFxuICAgICAgKGgpID0+IGgudGVycmFpbiA9PT0gJ2lzbGFuZCcgJiYgKGguc3RhdHVzID09PSAnbG95YWwnIHx8IGguc3RhdHVzID09PSAndW5yZXN0JylcbiAgICApLmxlbmd0aDtcblxuICAgIGlmIChsb3lhbElzbGFuZHMgPT09IDAgJiYgdGhpcy5zdGF0ZS5zaWx2ZXIgPT09IDApIHtcbiAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuc3RhdGUudmljdG9yeSA9IGZhbHNlO1xuICAgICAgdGhpcy5zdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgICAnVGhlIERlbGlhbiBMZWFndWUgaGFzIGZyYWN0dXJlZCBhbmQgQXRoZW5zXFwnIHRyZWFzdXJ5IGlzIGVtcHR5LiBNYXJpdGltZSBoZWdlbW9ueSBjb2xsYXBzZXMuJztcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5oZWdlbW9ueSA+PSB0aGlzLnN0YXRlLnRhcmdldEhlZ2Vtb255KSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZS5lbmRSZWFzb24gPSBgQXRoZW5pYW4gSGVnZW1vbnkgcmVhY2hlZCAke3RoaXMuc3RhdGUuaGVnZW1vbnl9ISBXaXRoIHRoZSBCbGFjayBTZWEgZ3JhaW4gbGFuZXMgc2VjdXJlIGFuZCB0aGUgTG9uZyBXYWxscyBpbnRhY3QsIFNwYXJ0YSBhZ3JlZXMgdG8gYSBmYXZvcmFibGUgcGVhY2UuYDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5zZWFzb25JbmRleCA+IHRoaXMuc3RhdGUubWF4U2Vhc29ucykge1xuICAgICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy5zdGF0ZS52aWN0b3J5ID0gbG95YWxJc2xhbmRzID49IDMgJiYgdGhpcy5zdGF0ZS53YWxscyA+IDA7XG4gICAgICB0aGlzLnN0YXRlLmVuZFJlYXNvbiA9IHRoaXMuc3RhdGUudmljdG9yeVxuICAgICAgICA/IGBZb3UgZW5kdXJlZCBhbGwgMyBZZWFycyAoMTIgU2Vhc29ucykgd2l0aCBMb25nIFdhbGxzIGF0ICR7dGhpcy5zdGF0ZS53YWxsc30lIGFuZCAke2xveWFsSXNsYW5kc30vNSBEZWxpYW4gYWxsaWVzIGxveWFsISBBdGhlbnMnIG1hcml0aW1lIHN0cmF0ZWd5IHRyaXVtcGhlZC5gXG4gICAgICAgIDogYFRocmVlIHllYXJzIGhhdmUgcGFzc2VkLCBidXQgdG9vIG1hbnkgRGVsaWFuIGlzbGFuZHMgYnJva2UgYXdheSAoJHtsb3lhbElzbGFuZHN9LzUgbG95YWwpLiBBdGhlbnMnIGVtcGlyZSBmYWx0ZXJzLmA7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWNvbXB1dGVEZXJpdmVkKHM6IENhbXBhaWduU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBibG9ja2VkOiBzdHJpbmdbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgYyBvZiBHUkFJTl9MQU5FX0NPT1JEUykge1xuICAgICAgY29uc3QgaWQgPSBoZXhJZChjLmNvbCwgYy5yb3cpO1xuICAgICAgY29uc3QgaGFzUmFpZGVyID0gcy51bml0cy5zb21lKFxuICAgICAgICAodSkgPT4gdS5mYWN0aW9uID09PSAnc3BhcnRhJyAmJiB1LmNvbCA9PT0gYy5jb2wgJiYgdS5yb3cgPT09IGMucm93XG4gICAgICApO1xuICAgICAgaWYgKGhhc1JhaWRlcikgYmxvY2tlZC5wdXNoKGlkKTtcbiAgICB9XG4gICAgcy5ibG9ja2VkTGFuZUlkcyA9IGJsb2NrZWQ7XG4gICAgcy5ncmFpblJvdXRlT3BlbiA9IGJsb2NrZWQubGVuZ3RoID09PSAwO1xuXG4gICAgLy8gQWxzbyBtYXJrIEhlbGxlc3BvbnQgZGlzdGFuY2Ugb3ZlcmV4dGVuc2lvblxuICAgIGZvciAoY29uc3QgdSBvZiBzLnVuaXRzKSB7XG4gICAgICBpZiAodS5mYWN0aW9uID09PSAnYXRoZW5zJykge1xuICAgICAgICB1LmlzT3ZlcmV4dGVuZGVkID0gdGhpcy5pc092ZXJleHRlbmRlZENvb3JkKHUuY29sLCB1LnJvdywgcy5oZXhlcyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgbG95YWxJc2xhbmRzID0gcy5oZXhlcy5maWx0ZXIoXG4gICAgICAoaCkgPT4gaC50ZXJyYWluID09PSAnaXNsYW5kJyAmJiAoaC5zdGF0dXMgPT09ICdsb3lhbCcgfHwgaC5zdGF0dXMgPT09ICd1bnJlc3QnKVxuICAgICkubGVuZ3RoO1xuICAgIGNvbnN0IGZsZWV0cyA9IHMudW5pdHMuZmlsdGVyKCh1KSA9PiB1LmZhY3Rpb24gPT09ICdhdGhlbnMnKS5sZW5ndGg7XG5cbiAgICBzLnNjb3JlID0gcy5oZWdlbW9ueTtcbiAgICBzLmxpdmVzID0gcy53YWxscztcbiAgICBzLnBsYXllciA9IHtcbiAgICAgIGZsZWV0cyxcbiAgICAgIGxveWFsSXNsYW5kcyxcbiAgICAgIHdhbGxzOiBzLndhbGxzLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHB1c2hMb2codGV4dDogc3RyaW5nLCB0b25lOiBMb2dFbnRyeVsndG9uZSddKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5sb2dzLnVuc2hpZnQoeyB0ZXh0LCB0b25lIH0pO1xuICAgIGlmICh0aGlzLnN0YXRlLmxvZ3MubGVuZ3RoID4gMTIpIHtcbiAgICAgIHRoaXMuc3RhdGUubG9ncy5sZW5ndGggPSAxMjtcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IHsgSEVMTEVTUE9OVF9DT09SRCB9O1xuIiwgImltcG9ydCB7IENhbXBhaWduU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBUcmlidXRlTGV2ZWwgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBVSUFjdGlvbnMge1xuICBvblN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uRW5kU2Vhc29uOiAoKSA9PiB2b2lkO1xuICBvblRvZ2dsZU11dGU6ICgpID0+IGJvb2xlYW47XG4gIG9uU2V0VHJpYnV0ZTogKGhleElkOiBzdHJpbmcsIGxldmVsOiBUcmlidXRlTGV2ZWwpID0+IHZvaWQ7XG4gIG9uU2VuZEFpZDogKGhleElkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uUXVlbGxSZXZvbHQ6IChoZXhJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvblJlaW5mb3JjZVdhbGxzOiAoKSA9PiB2b2lkO1xuICBvbkNvbW1pc3Npb25UcmlyZW1lOiAoKSA9PiB2b2lkO1xuICBvblJlcGFpckZsZWV0OiAodW5pdElkOiBzdHJpbmcpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBHYW1lVUkge1xuICBwcml2YXRlIHVpUm9vdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd1aS1yb290JykhO1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIGhlbHBNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwLW1vZGFsJykhO1xuICBwcml2YXRlIGdhbWVvdmVyTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItbW9kYWwnKSE7XG5cbiAgcHJpdmF0ZSBlbFNlYXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2Vhc29uJykhO1xuICBwcml2YXRlIGVsQ2FtcGFpZ24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNhbXBhaWduJykhO1xuICBwcml2YXRlIGVsU2lsdmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Jlcy1zaWx2ZXInKSE7XG4gIHByaXZhdGUgZWxHcmFpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtZ3JhaW4nKSE7XG4gIHByaXZhdGUgZWxNYW5wb3dlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtbWFucG93ZXInKSE7XG4gIHByaXZhdGUgZWxXYWxscyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXMtd2FsbHMnKSE7XG4gIHByaXZhdGUgZWxCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtYmFubmVyJykhO1xuICBwcml2YXRlIGVsTG9nQm94ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xvZy1ib3gnKSE7XG5cbiAgcHJpdmF0ZSBlbEluc3BUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXRpdGxlJykhO1xuICBwcml2YXRlIGVsSW5zcFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXRhZycpITtcbiAgcHJpdmF0ZSBlbEluc3BEZXNjID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtZGVzYycpITtcbiAgcHJpdmF0ZSBlbEluc3BTdGF0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXN0YXRzJykhO1xuICBwcml2YXRlIGVsSW5zcEFjdGlvbnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1hY3Rpb25zJykhO1xuXG4gIHByaXZhdGUgZWxHb1RpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLXRpdGxlJykhO1xuICBwcml2YXRlIGVsR29Cb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dvLWJvZHknKSE7XG5cbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5UaXRsZUhlbHAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRpdGxlLWhlbHAnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5IZWxwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ2xvc2VIZWxwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1oZWxwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkVuZFNlYXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtc2Vhc29uLWJ0bicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGFjdGlvbnM6IFVJQWN0aW9ucztcblxuICBjb25zdHJ1Y3RvcihhY3Rpb25zOiBVSUFjdGlvbnMpIHtcbiAgICB0aGlzLmFjdGlvbnMgPSBhY3Rpb25zO1xuXG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vblN0YXJ0KCkpO1xuICAgIHRoaXMuYnRuUmVzdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vblJlc3RhcnQoKSk7XG4gICAgdGhpcy5idG5FbmRTZWFzb24uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmFjdGlvbnMub25FbmRTZWFzb24oKSk7XG5cbiAgICB0aGlzLmJ0blRpdGxlSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMub3BlbkhlbHAoKSk7XG4gICAgdGhpcy5idG5IZWxwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5vcGVuSGVscCgpKTtcbiAgICB0aGlzLmJ0bkNsb3NlSGVscC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2xvc2VIZWxwKCkpO1xuICAgIHRoaXMuaGVscE1vZGFsLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKGUpID0+IHtcbiAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy5oZWxwTW9kYWwpIHRoaXMuY2xvc2VIZWxwKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYWN0aW9ucy5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgb3BlbkhlbHAoKTogdm9pZCB7XG4gICAgdGhpcy5oZWxwTW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgY2xvc2VIZWxwKCk6IHZvaWQge1xuICAgIHRoaXMuaGVscE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHVibGljIHNldEJhbm5lcih0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmVsQmFubmVyLnRleHRDb250ZW50ID0gdGV4dDtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc2ltOiBDYW1wYWlnblNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICBjb25zdCBzID0gc2ltLnN0YXRlO1xuXG4gICAgLy8gU2NyZWVuIHZpc2liaWxpdHlcbiAgICBpZiAocy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy51aVJvb3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmdhbWVvdmVyTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy51aVJvb3QuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICBpZiAocy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMuZ2FtZW92ZXJNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZWxHb1RpdGxlLnRleHRDb250ZW50ID0gcy52aWN0b3J5XG4gICAgICAgID8gJ0F0aGVuaWFuIEhlZ2Vtb255IFNlY3VyZWQhJ1xuICAgICAgICA6ICdDb2xsYXBzZSBvZiB0aGUgRGVsaWFuIExlYWd1ZSc7XG4gICAgICB0aGlzLmVsR29Cb2R5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPHA+JHtzLmVuZFJlYXNvbn08L3A+XG4gICAgICAgIDx1bD5cbiAgICAgICAgICA8bGk+PHN0cm9uZz5GaW5hbCBIZWdlbW9ueTo8L3N0cm9uZz4gJHtzLmhlZ2Vtb255fSAvICR7cy50YXJnZXRIZWdlbW9ueX08L2xpPlxuICAgICAgICAgIDxsaT48c3Ryb25nPkxvbmcgV2FsbHMgRGVmZW5zZTo8L3N0cm9uZz4gJHtzLndhbGxzfSU8L2xpPlxuICAgICAgICAgIDxsaT48c3Ryb25nPkxveWFsIERlbGlhbiBJc2xhbmRzOjwvc3Ryb25nPiAke3MucGxheWVyLmxveWFsSXNsYW5kc30gLyA1PC9saT5cbiAgICAgICAgICA8bGk+PHN0cm9uZz5TZWFzb24gUmVhY2hlZDo8L3N0cm9uZz4gWWVhciAke3MueWVhcn0gXHUwMEI3ICR7cy5zZWFzb259PC9saT5cbiAgICAgICAgPC91bD5cbiAgICAgIGA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZ2FtZW92ZXJNb2RhbC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB9XG5cbiAgICAvLyBUb3AgSFVEXG4gICAgY29uc3QgY2xhbXBlZFNlYXNvbiA9IE1hdGgubWluKHMuc2Vhc29uSW5kZXgsIHMubWF4U2Vhc29ucyk7XG4gICAgdGhpcy5lbFNlYXNvbi50ZXh0Q29udGVudCA9IGBZZWFyICR7cy55ZWFyfSBcdTAwQjcgJHtzLnNlYXNvbn1gO1xuICAgIHRoaXMuZWxDYW1wYWlnbi50ZXh0Q29udGVudCA9IGBTZWFzb24gJHtjbGFtcGVkU2Vhc29ufS8ke3MubWF4U2Vhc29uc30gXHUwMEI3IEhlZ2Vtb255ICR7cy5oZWdlbW9ueX0vJHtzLnRhcmdldEhlZ2Vtb255fWA7XG5cbiAgICB0aGlzLmVsU2lsdmVyLnRleHRDb250ZW50ID0gU3RyaW5nKHMuc2lsdmVyKTtcbiAgICB0aGlzLmVsU2lsdmVyLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHMuc2lsdmVyIDw9IDE1KTtcblxuICAgIHRoaXMuZWxHcmFpbi50ZXh0Q29udGVudCA9IFN0cmluZyhzLmdyYWluKTtcbiAgICB0aGlzLmVsR3JhaW4uY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgcy5ncmFpbiA8PSAyMCk7XG5cbiAgICB0aGlzLmVsTWFucG93ZXIudGV4dENvbnRlbnQgPSBTdHJpbmcocy5tYW5wb3dlcik7XG4gICAgdGhpcy5lbE1hbnBvd2VyLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHMubWFucG93ZXIgPD0gMjApO1xuXG4gICAgdGhpcy5lbFdhbGxzLnRleHRDb250ZW50ID0gYCR7cy53YWxsc30lYDtcbiAgICB0aGlzLmVsV2FsbHMuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgcy53YWxscyA8PSAzNSk7XG5cbiAgICAvLyBFdmVudCBiYW5uZXJcbiAgICBjb25zdCByb3V0ZU5vdGUgPSBzLmdyYWluUm91dGVPcGVuXG4gICAgICA/ICdCbGFjayBTZWEgR3JhaW4gUm91dGU6IE9QRU4nXG4gICAgICA6ICdXQVJOSU5HOiBCbGFjayBTZWEgR3JhaW4gUm91dGUgQkxPQ0tBREVEISc7XG4gICAgdGhpcy5lbEJhbm5lci50ZXh0Q29udGVudCA9IGAke3MuYWN0aXZlRXZlbnQudGl0bGV9OiAke3MuYWN0aXZlRXZlbnQuZGVzY3JpcHRpb259IHwgJHtyb3V0ZU5vdGV9YDtcblxuICAgIC8vIENhbXBhaWduIGxvZ1xuICAgIHRoaXMuZWxMb2dCb3guaW5uZXJIVE1MID0gcy5sb2dzXG4gICAgICAuc2xpY2UoMCwgNilcbiAgICAgIC5tYXAoKGwpID0+IGA8ZGl2IGNsYXNzPVwibG9nLWVudHJ5ICR7bC50b25lfVwiPiR7bC50ZXh0fTwvZGl2PmApXG4gICAgICAuam9pbignJyk7XG5cbiAgICAvLyBJbnNwZWN0b3IgcGFuZWxcbiAgICB0aGlzLnJlbmRlckluc3BlY3RvcihzaW0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJJbnNwZWN0b3Ioc2ltOiBDYW1wYWlnblNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICBjb25zdCBzID0gc2ltLnN0YXRlO1xuICAgIGNvbnN0IGhleCA9IHNpbS5nZXRIZXhCeUlkKHMuc2VsZWN0ZWRIZXhJZCk7XG4gICAgY29uc3QgdW5pdCA9IHNpbS5nZXRVbml0QnlJZChzLnNlbGVjdGVkVW5pdElkKTtcblxuICAgIHRoaXMuZWxJbnNwU3RhdHMuaW5uZXJIVE1MID0gJyc7XG4gICAgdGhpcy5lbEluc3BBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuXG4gICAgaWYgKHVuaXQgJiYgdW5pdC5mYWN0aW9uID09PSAnYXRoZW5zJykge1xuICAgICAgdGhpcy5lbEluc3BUaXRsZS50ZXh0Q29udGVudCA9IHVuaXQubmFtZTtcbiAgICAgIHRoaXMuZWxJbnNwVGFnLnRleHRDb250ZW50ID0gdW5pdC5raW5kID09PSAndHJpcmVtZScgPyAnQXRoZW5pYW4gRmxlZXQnIDogJ0dyYWluIENvbnZveSc7XG4gICAgICB0aGlzLmVsSW5zcFRhZy5jbGFzc05hbWUgPSAnaW5zcC10YWcgYXRoZW5zJztcbiAgICAgIHRoaXMuZWxJbnNwRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgIHVuaXQubW92ZXNMZWZ0ID4gMFxuICAgICAgICAgID8gJ1RhcCBhbnkgaGlnaGxpZ2h0ZWQgc2VhIGhleCB0byBzYWlsIG9yIGludGVyY2VwdCBTcGFydGFuIHJhaWRlcnMuJ1xuICAgICAgICAgIDogJ05vIG1vdmVtZW50IGxlZnQgdGhpcyBzZWFzb24uIEVuZCBTZWFzb24gdG8gcmVmcmVzaCBvYXJzLic7XG5cbiAgICAgIHRoaXMuZWxJbnNwU3RhdHMuaW5uZXJIVE1MID0gYFxuICAgICAgICA8c3BhbiBjbGFzcz1cImluc3Atc3RhdFwiPlN0cmVuZ3RoOiA8c3Ryb25nPiR7dW5pdC5zdHJlbmd0aH0lPC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImluc3Atc3RhdFwiPk1vdmVzOiA8c3Ryb25nPiR7dW5pdC5tb3Zlc0xlZnR9LyR7dW5pdC5tYXhNb3Zlc308L3N0cm9uZz48L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiaW5zcC1zdGF0XCI+U3VwcGx5OiA8c3Ryb25nPiR7dW5pdC5pc092ZXJleHRlbmRlZCA/ICdPdmVyZXh0ZW5kZWQhJyA6ICdTdXBwbGllZCd9PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgYDtcblxuICAgICAgaWYgKHVuaXQuc3RyZW5ndGggPCAxMDApIHtcbiAgICAgICAgdGhpcy5hZGRBY3Rpb25CdXR0b24oJ1JlZml0ICgtMTRTLCAtOE0pJywgJ2J0bi1wcmltYXJ5JywgKCkgPT5cbiAgICAgICAgICB0aGlzLmFjdGlvbnMub25SZXBhaXJGbGVldCh1bml0LmlkKVxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICAvLyBJZiBzdGFuZGluZyBvbiBvciBhZGphY2VudCB0byBhIHJldm9sdGluZy9kZWZlY3RlZCBpc2xhbmQsIHNob3cgUXVlbGwgYnV0dG9uXG4gICAgICBpZiAodW5pdC5raW5kID09PSAndHJpcmVtZScpIHtcbiAgICAgICAgY29uc3QgcmViZWxIZXggPSBzLmhleGVzLmZpbmQoXG4gICAgICAgICAgKGgpID0+XG4gICAgICAgICAgICBoLnRlcnJhaW4gPT09ICdpc2xhbmQnICYmXG4gICAgICAgICAgICAoaC5zdGF0dXMgPT09ICdyZXZvbHQnIHx8IGguc3RhdHVzID09PSAnZGVmZWN0ZWQnKSAmJlxuICAgICAgICAgICAgTWF0aC5hYnMoaC5jb2wgLSB1bml0LmNvbCkgPD0gMSAmJlxuICAgICAgICAgICAgTWF0aC5hYnMoaC5yb3cgLSB1bml0LnJvdykgPD0gMVxuICAgICAgICApO1xuICAgICAgICBpZiAocmViZWxIZXgpIHtcbiAgICAgICAgICB0aGlzLmFkZEFjdGlvbkJ1dHRvbihgUXVlbGwgJHtyZWJlbEhleC5uYW1lfSAoLTEwTSlgLCAnYnRuLWRhbmdlcicsICgpID0+XG4gICAgICAgICAgICB0aGlzLmFjdGlvbnMub25RdWVsbFJldm9sdChyZWJlbEhleC5pZClcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCFoZXgpIHtcbiAgICAgIHRoaXMuZWxJbnNwVGl0bGUudGV4dENvbnRlbnQgPSAnQWVnZWFuIFNlYSBDaGFydCc7XG4gICAgICB0aGlzLmVsSW5zcFRhZy50ZXh0Q29udGVudCA9ICdPdmVydmlldyc7XG4gICAgICB0aGlzLmVsSW5zcFRhZy5jbGFzc05hbWUgPSAnaW5zcC10YWcnO1xuICAgICAgdGhpcy5lbEluc3BEZXNjLnRleHRDb250ZW50ID0gJ1RhcCBhbnkgQXRoZW5pYW4gdHJpcmVtZSwgRGVsaWFuIGlzbGFuZCwgb3IgQXRoZW5zIHRvIGlzc3VlIG9yZGVycy4nO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHVuaXRzSGVyZSA9IHNpbS5nZXRVbml0c0F0KGhleC5jb2wsIGhleC5yb3cpO1xuICAgIGNvbnN0IHNwYXJ0YUhlcmUgPSB1bml0c0hlcmUuZmluZCgodSkgPT4gdS5mYWN0aW9uID09PSAnc3BhcnRhJyk7XG5cbiAgICB0aGlzLmVsSW5zcFRpdGxlLnRleHRDb250ZW50ID0gaGV4Lm5hbWU7XG5cbiAgICBpZiAoaGV4LnRlcnJhaW4gPT09ICdhdGhlbnMnKSB7XG4gICAgICB0aGlzLmVsSW5zcFRhZy50ZXh0Q29udGVudCA9ICdEZWxpYW4gQ2FwaXRhbCc7XG4gICAgICB0aGlzLmVsSW5zcFRhZy5jbGFzc05hbWUgPSAnaW5zcC10YWcgYXRoZW5zJztcbiAgICAgIHRoaXMuZWxJbnNwRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdUaGUgTG9uZyBXYWxscyBsaW5rIEF0aGVucyB0byBQaXJhZXVzIGhhcmJvciwga2VlcGluZyB0aGUgY2l0eSBmZWQgYnkgc2VhIHdoaWxlIFNwYXJ0YSByYXZhZ2VzIEF0dGljYS4nO1xuICAgICAgdGhpcy5lbEluc3BTdGF0cy5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxzcGFuIGNsYXNzPVwiaW5zcC1zdGF0XCI+V2FsbHM6IDxzdHJvbmc+JHtzLndhbGxzfS8xMDA8L3N0cm9uZz48L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiaW5zcC1zdGF0XCI+R3JhaW4gUm91dGU6IDxzdHJvbmc+JHtzLmdyYWluUm91dGVPcGVuID8gJ09wZW4gKCsyOCknIDogJ0Jsb2NrYWRlZCEnfTwvc3Ryb25nPjwvc3Bhbj5cbiAgICAgIGA7XG4gICAgICB0aGlzLmFkZEFjdGlvbkJ1dHRvbignUmVpbmZvcmNlIFdhbGxzICgtMjBTLCAtMTBNKScsICdidG4tcHJpbWFyeScsICgpID0+XG4gICAgICAgIHRoaXMuYWN0aW9ucy5vblJlaW5mb3JjZVdhbGxzKClcbiAgICAgICk7XG4gICAgICB0aGlzLmFkZEFjdGlvbkJ1dHRvbignQnVpbGQgVHJpcmVtZSAoLTMyUywgLTE2TSknLCAnYnRuLWdvbGQnLCAoKSA9PlxuICAgICAgICB0aGlzLmFjdGlvbnMub25Db21taXNzaW9uVHJpcmVtZSgpXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAoaGV4LnRlcnJhaW4gPT09ICdpc2xhbmQnKSB7XG4gICAgICBjb25zdCBzdGF0dXMgPSBoZXguc3RhdHVzID8/ICdsb3lhbCc7XG4gICAgICBjb25zdCB0cmlidXRlID0gaGV4LnRyaWJ1dGUgPz8gJ3N0YW5kYXJkJztcbiAgICAgIHRoaXMuZWxJbnNwVGFnLnRleHRDb250ZW50ID0gc3RhdHVzLnRvVXBwZXJDYXNlKCk7XG4gICAgICB0aGlzLmVsSW5zcFRhZy5jbGFzc05hbWUgPSBgaW5zcC10YWcgJHtzdGF0dXN9YDtcblxuICAgICAgaWYgKHN0YXR1cyA9PT0gJ2RlZmVjdGVkJykge1xuICAgICAgICB0aGlzLmVsSW5zcERlc2MudGV4dENvbnRlbnQgPVxuICAgICAgICAgICdEZWZlY3RlZCB0byB0aGUgUGVsb3Bvbm5lc2lhbiBMZWFndWUhIE1vdmUgYW4gQXRoZW5pYW4gVHJpcmVtZSBhZGphY2VudCB0byByZWNsYWltIHRoaXMgaXNsYW5kLic7XG4gICAgICB9IGVsc2UgaWYgKHN0YXR1cyA9PT0gJ3Jldm9sdCcpIHtcbiAgICAgICAgdGhpcy5lbEluc3BEZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgICAnSW4gb3BlbiByZXZvbHQhIFNlbmQgZGlwbG9tYXRpYyBhaWQgb3IgbW92ZSBhbiBBdGhlbmlhbiBUcmlyZW1lIG5lYXJieSBiZWZvcmUgaXQgZGVmZWN0cyB0byBTcGFydGEuJztcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuZWxJbnNwRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICAgJ1RyaWJ1dGFyeSBEZWxpYW4gTGVhZ3VlIGFsbHkuIEFkanVzdCBzaWx2ZXIgdHJpYnV0ZSBvciBzZW5kIGdyYWluIGFpZCB0byBrZWVwIGxveWFsdHkgaGlnaC4nO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBiYXNlID0gaGV4LmJhc2VTaWx2ZXIgPz8gMTI7XG4gICAgICBjb25zdCBzaWx2ZXJQcmV2aWV3ID1cbiAgICAgICAgdHJpYnV0ZSA9PT0gJ2xpZ2h0J1xuICAgICAgICAgID8gTWF0aC5yb3VuZChiYXNlICogMC41NSlcbiAgICAgICAgICA6IHRyaWJ1dGUgPT09ICdoZWF2eSdcbiAgICAgICAgICA/IE1hdGgucm91bmQoYmFzZSAqIDEuNTUpXG4gICAgICAgICAgOiBiYXNlO1xuXG4gICAgICB0aGlzLmVsSW5zcFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4gY2xhc3M9XCJpbnNwLXN0YXRcIj5Mb3lhbHR5OiA8c3Ryb25nPiR7aGV4LmxveWFsdHkgPz8gMH0lPC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImluc3Atc3RhdFwiPlRyaWJ1dGU6IDxzdHJvbmc+JHt0cmlidXRlLnRvVXBwZXJDYXNlKCl9ICgrJHtzaWx2ZXJQcmV2aWV3fVMpPC9zdHJvbmc+PC9zcGFuPlxuICAgICAgYDtcblxuICAgICAgaWYgKHN0YXR1cyAhPT0gJ3Jldm9sdCcgJiYgc3RhdHVzICE9PSAnZGVmZWN0ZWQnKSB7XG4gICAgICAgIChbJ2xpZ2h0JywgJ3N0YW5kYXJkJywgJ2hlYXZ5J10gYXMgVHJpYnV0ZUxldmVsW10pLmZvckVhY2goKGx2bCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGxhYmVsID0gbHZsID09PSAnbGlnaHQnID8gJ0xpZ2h0ICgrTG95KScgOiBsdmwgPT09ICdzdGFuZGFyZCcgPyAnU3RhbmRhcmQnIDogJ0hlYXZ5ICgrK1MpJztcbiAgICAgICAgICBjb25zdCBjbHMgPSB0cmlidXRlID09PSBsdmwgPyAnYnRuLWdvbGQnIDogJyc7XG4gICAgICAgICAgdGhpcy5hZGRBY3Rpb25CdXR0b24obGFiZWwsIGNscywgKCkgPT4gdGhpcy5hY3Rpb25zLm9uU2V0VHJpYnV0ZShoZXguaWQsIGx2bCkpO1xuICAgICAgICB9KTtcbiAgICAgIH1cblxuICAgICAgaWYgKHN0YXR1cyAhPT0gJ2RlZmVjdGVkJykge1xuICAgICAgICB0aGlzLmFkZEFjdGlvbkJ1dHRvbignU2VuZCBBaWQgKC0xNFMsLThHKScsICdidG4tcHJpbWFyeScsICgpID0+XG4gICAgICAgICAgdGhpcy5hY3Rpb25zLm9uU2VuZEFpZChoZXguaWQpXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgICBpZiAoc3RhdHVzID09PSAncmV2b2x0JyB8fCBzdGF0dXMgPT09ICdkZWZlY3RlZCcpIHtcbiAgICAgICAgdGhpcy5hZGRBY3Rpb25CdXR0b24oJ1F1ZWxsIFJldm9sdCAoLTEwTSknLCAnYnRuLWRhbmdlcicsICgpID0+XG4gICAgICAgICAgdGhpcy5hY3Rpb25zLm9uUXVlbGxSZXZvbHQoaGV4LmlkKVxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoaGV4LnRlcnJhaW4gPT09ICdzcGFydGEnIHx8IGhleC50ZXJyYWluID09PSAncGVsb3Bvbm5lc2UnKSB7XG4gICAgICB0aGlzLmVsSW5zcFRhZy50ZXh0Q29udGVudCA9ICdQZWxvcG9ubmVzaWFuIExlYWd1ZSc7XG4gICAgICB0aGlzLmVsSW5zcFRhZy5jbGFzc05hbWUgPSAnaW5zcC10YWcgc3BhcnRhJztcbiAgICAgIHRoaXMuZWxJbnNwRGVzYy50ZXh0Q29udGVudCA9XG4gICAgICAgICdTcGFydGFcXCdzIGxhbmQtYmFzZWQgaG9wbGl0ZSBoZWFydGxhbmQuIExhdW5jaGVzIFNwcmluZyAmIFN1bW1lciBoYXJ2ZXN0IHJhaWRzIGludG8gQXR0aWNhLic7XG4gICAgICBpZiAoc3BhcnRhSGVyZSkge1xuICAgICAgICB0aGlzLmVsSW5zcFN0YXRzLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImluc3Atc3RhdFwiPkZvcmNlOiA8c3Ryb25nPiR7c3BhcnRhSGVyZS5uYW1lfTwvc3Ryb25nPjwvc3Bhbj5gO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoaGV4LnRlcnJhaW4gPT09ICdncmFpbl9wb3J0Jykge1xuICAgICAgdGhpcy5lbEluc3BUYWcudGV4dENvbnRlbnQgPSAnR3JhaW4gR2F0ZSc7XG4gICAgICB0aGlzLmVsSW5zcFRhZy5jbGFzc05hbWUgPSAnaW5zcC10YWcgbG95YWwnO1xuICAgICAgdGhpcy5lbEluc3BEZXNjLnRleHRDb250ZW50ID1cbiAgICAgICAgJ1RoZSBIZWxsZXNwb250IGdhdGV3YXkgdG8gQmxhY2sgU2VhIGdyYWluLiBLZWVwIHRoZSBnb2xkZW4gc2VhIGxhbmUgY2xlYXIgdG8gZmVlZCBBdGhlbnMuJztcbiAgICB9IGVsc2UgaWYgKHNwYXJ0YUhlcmUpIHtcbiAgICAgIHRoaXMuZWxJbnNwVGFnLnRleHRDb250ZW50ID0gJ0VuZW15IFJhaWRlcic7XG4gICAgICB0aGlzLmVsSW5zcFRhZy5jbGFzc05hbWUgPSAnaW5zcC10YWcgc3BhcnRhJztcbiAgICAgIHRoaXMuZWxJbnNwRGVzYy50ZXh0Q29udGVudCA9IGAke3NwYXJ0YUhlcmUubmFtZX0gaXMgY29udGVzdGluZyBBZWdlYW4gd2F0ZXJzISBTZWxlY3QgYW4gQXRoZW5pYW4gVHJpcmVtZSB0byBpbnRlcmNlcHQgYW5kIHNpbmsgaXQuYDtcbiAgICAgIHRoaXMuZWxJbnNwU3RhdHMuaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwiaW5zcC1zdGF0XCI+U3RyZW5ndGg6IDxzdHJvbmc+JHtzcGFydGFIZXJlLnN0cmVuZ3RofSU8L3N0cm9uZz48L3NwYW4+YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbEluc3BUYWcudGV4dENvbnRlbnQgPSBoZXguaXNHcmFpbkxhbmUgPyAnR3JhaW4gTGFuZScgOiBoZXgudGVycmFpbiA9PT0gJ3NlYScgPyAnT3BlbiBTZWEnIDogJ0NvYXN0bGluZSc7XG4gICAgICB0aGlzLmVsSW5zcFRhZy5jbGFzc05hbWUgPSAnaW5zcC10YWcnO1xuICAgICAgdGhpcy5lbEluc3BEZXNjLnRleHRDb250ZW50ID0gaGV4LmlzR3JhaW5MYW5lXG4gICAgICAgID8gJ1ZpdGFsIEJsYWNrIFNlYSBncmFpbiBzZWEtbGFuZS4gS2VlcCBjbGVhciBvZiBQZWxvcG9ubmVzaWFuIHJhaWRlcnMuJ1xuICAgICAgICA6IGhleC50ZXJyYWluID09PSAnc2VhJ1xuICAgICAgICA/ICdOYXZpZ2FibGUgQWVnZWFuIHdhdGVycy4gU2VsZWN0IGFuIEF0aGVuaWFuIFRyaXJlbWUgdG8gc2FpbCBoZXJlLidcbiAgICAgICAgOiAnUm9ja3kgbWFpbmxhbmQgY29hc3QgXHUyMDE0IGltcGFzc2FibGUgdG8gdHJpcmVtZXMuJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFkZEFjdGlvbkJ1dHRvbihsYWJlbDogc3RyaW5nLCBleHRyYUNsYXNzOiBzdHJpbmcsIG9uQ2xpY2s6ICgpID0+IHZvaWQpOiB2b2lkIHtcbiAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICBidG4udHlwZSA9ICdidXR0b24nO1xuICAgIGJ0bi5jbGFzc05hbWUgPSBgYnRuLWJyb256ZSAke2V4dHJhQ2xhc3N9YC50cmltKCk7XG4gICAgYnRuLnRleHRDb250ZW50ID0gbGFiZWw7XG4gICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgb25DbGljayk7XG4gICAgdGhpcy5lbEluc3BBY3Rpb25zLmFwcGVuZENoaWxkKGJ0bik7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDNERuQixNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztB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
