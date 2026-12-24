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

  // ../tmp/pf-build-phaser-shim-C0lZJT/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-C0lZJT/phaser-global-shim.cjs"(exports, module) {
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
    bgm: "assets/audio/bgm_qin_road.mp3",
    seal: "assets/audio/sfx_seal_stamp.wav",
    coin: "assets/audio/sfx_coin_clink.wav",
    dispatch: "assets/audio/sfx_cart_dispatch.wav",
    gong: "assets/audio/sfx_unrest_gong.wav",
    promotion: "assets/audio/sfx_promotion.wav",
    relief: "assets/audio/sfx_relief.wav",
    dock: "assets/audio/sfx_censor_dock.wav",
    click: "assets/audio/sfx_ui_click.wav"
  };
  var QinAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "qin_road_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.manager.load(TRACKS);
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    toggleMute() {
      this.manager.unlock();
      this.manager.toggleMute();
      return this.manager.isMuted();
    }
    isMuted() {
      return this.manager.isMuted();
    }
    playSeal() {
      this.manager.playSfx("seal", { volume: 0.72, jitter: 0.06 });
    }
    playCoin() {
      this.manager.playSfx("coin", { volume: 0.62, jitter: 0.08 });
    }
    playDispatch() {
      this.manager.playSfx("dispatch", { volume: 0.52, jitter: 0.05 });
    }
    playGong() {
      this.manager.playSfx("gong", { volume: 0.7, minGapMs: 1400 });
    }
    playPromotion() {
      this.manager.playSfx("promotion", { volume: 0.72, minGapMs: 400 });
    }
    playRelief() {
      this.manager.playSfx("relief", { volume: 0.65, minGapMs: 300 });
    }
    playCensorDock() {
      this.manager.playSfx("dock", { volume: 0.78, minGapMs: 400 });
    }
    playClick() {
      this.manager.playSfx("click", { volume: 0.45, jitter: 0.04 });
    }
    dispose() {
      this.manager.dispose();
    }
  };

  // src/hud.ts
  var HudController = class {
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.btnStart.addEventListener("click", () => this.callbacks.onStart());
      this.btnRestart.addEventListener("click", () => this.callbacks.onRestart());
      this.btnRelief.addEventListener("click", () => this.callbacks.onRelief());
      this.btnMute.addEventListener("click", () => this.callbacks.onToggleMute());
      for (const btn of this.quotaButtons) {
        btn.addEventListener("click", () => {
          const mode = btn.dataset.quota;
          if (mode) this.callbacks.onQuotaChange(mode);
        });
      }
      const isCoarse = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
      if (isCoarse) {
        this.controlsHint.textContent = "Tap Highway to Walk \xB7 Tap Bottlenecks to Stamp Seal \xB7 Adjust Quota Below";
      }
    }
    callbacks;
    hudLayer = document.getElementById("hud-layer");
    titleOverlay = document.getElementById("title-overlay");
    summaryOverlay = document.getElementById("summary-overlay");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    btnRelief = document.getElementById("btn-relief");
    btnMute = document.getElementById("btn-mute");
    quotaButtons = Array.from(
      document.querySelectorAll(".quota-btn")
    );
    hudRank = document.getElementById("hud-rank");
    hudScore = document.getElementById("hud-score");
    hudAudits = document.getElementById("hud-audits");
    hudStretches = document.getElementById("hud-stretches");
    hudConvoys = document.getElementById("hud-convoys");
    supplyBar = document.getElementById("supply-bar");
    hudUnrest = document.getElementById("hud-unrest");
    unrestBar = document.getElementById("unrest-bar");
    unrestPlate = document.getElementById("unrest-plate");
    reliefCount = document.getElementById("relief-count");
    controlsHint = document.getElementById("controls-hint");
    titleRecord = document.getElementById("title-record");
    eventBanner = document.getElementById("event-banner");
    summaryKicker = document.getElementById("summary-kicker");
    summaryTitle = document.getElementById("summary-title");
    summaryDesc = document.getElementById("summary-desc");
    sumRank = document.getElementById("sum-rank");
    sumScore = document.getElementById("sum-score");
    sumConvoys = document.getElementById("sum-convoys");
    sumStretches = document.getElementById("sum-stretches");
    bannerTimer = null;
    lastScreen = "";
    setReady(record) {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Begin Inspection";
      if (record.bestScore > 0) {
        this.titleRecord.textContent = `Best Record: ${record.bestRank} (${record.bestScore} pts) \xB7 Supply 18 convoys to win`;
      }
    }
    showBanner(text, tone = "crimson", durationMs = 2600) {
      this.eventBanner.textContent = text;
      this.eventBanner.classList.toggle("gold", tone === "gold");
      this.eventBanner.classList.add("visible");
      if (this.bannerTimer !== null) {
        window.clearTimeout(this.bannerTimer);
      }
      this.bannerTimer = window.setTimeout(() => {
        this.eventBanner.classList.remove("visible");
        this.bannerTimer = null;
      }, durationMs);
    }
    update(snap) {
      if (snap.screen !== this.lastScreen) {
        this.lastScreen = snap.screen;
        this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
        this.hudLayer.classList.toggle("hidden", snap.screen !== "playing");
        this.summaryOverlay.classList.toggle("hidden", snap.screen !== "gameover");
        if (snap.screen === "gameover") {
          this.summaryKicker.textContent = snap.victory ? "Imperial Unification Triumph" : "Imperial Censor Dismissal";
          this.summaryTitle.textContent = snap.victory ? "Northern Wall Supplied!" : "Revolt Halted the Road";
          this.summaryDesc.textContent = snap.victory ? "Uniform Qin axles, Banliang coins, and Small Seal decrees now bind the empire from Xianyang to the Northern Wall." : "Conscripted laborers revolted under harsh quotas and Imperial Censors revoked your seal. Balance Legalist speed with relief next time.";
          this.sumRank.textContent = snap.rank;
          this.sumScore.textContent = `${snap.score}`;
          this.sumConvoys.textContent = `${snap.convoysDelivered} / ${snap.convoysGoal}`;
          this.sumStretches.textContent = `${snap.stretchesCompleted} / ${snap.stretchesTotal}`;
        }
      }
      this.hudRank.textContent = snap.rank;
      this.hudScore.textContent = `${snap.score}`;
      this.hudAudits.textContent = `Audits: ${snap.audits}/${snap.maxAudits}`;
      this.hudStretches.textContent = `Roads ${snap.stretchesCompleted}/${snap.stretchesTotal}`;
      this.hudConvoys.textContent = `${snap.convoysDelivered} / ${snap.convoysGoal} Convoys`;
      const supplyPct = Math.min(100, Math.round(snap.convoysDelivered / snap.convoysGoal * 100));
      this.supplyBar.style.width = `${supplyPct}%`;
      const unrestRounded = Math.round(snap.unrest);
      this.hudUnrest.textContent = `${unrestRounded}%`;
      this.unrestBar.style.width = `${Math.min(100, Math.max(0, unrestRounded))}%`;
      this.unrestBar.classList.toggle("warn", unrestRounded >= 60 && unrestRounded < 85);
      this.unrestBar.classList.toggle("crit", unrestRounded >= 85);
      this.unrestPlate.classList.toggle("critical", unrestRounded >= 80);
      for (const btn of this.quotaButtons) {
        btn.classList.toggle("active", btn.dataset.quota === snap.quota);
      }
      this.reliefCount.textContent = `${snap.reliefCharges}`;
      this.btnRelief.disabled = snap.reliefCharges <= 0 || unrestRounded <= 5;
      this.btnMute.textContent = snap.muted ? "\u2715" : "\u266A";
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/mapData.ts
  var WORLD_W = 1600;
  var WORLD_H = 900;
  var CONVOYS_GOAL = 18;
  var MAX_AUDITS = 3;
  var ROAD_NODES = [
    // Northern Wall Garrisons
    { id: "gar_west", name: "Lintao Garrison", kind: "garrison", x: 340, y: 142, stateLabel: "NORTH WALL" },
    { id: "gar_center", name: "Jiuyuan Garrison", kind: "garrison", x: 800, y: 132, stateLabel: "NORTH WALL" },
    { id: "gar_east", name: "Liaodong Garrison", kind: "garrison", x: 1260, y: 142, stateLabel: "NORTH WALL" },
    // Imperial Capital Hub
    { id: "xianyang", name: "Xianyang Capital", kind: "capital", x: 800, y: 492, stateLabel: "QIN HUB" },
    // Former Warring States Regional Depots
    { id: "zhao", name: "Zhao Depot", kind: "depot", x: 420, y: 342, stateLabel: "ZHAO" },
    { id: "yan", name: "Yan Depot", kind: "depot", x: 1180, y: 342, stateLabel: "YAN" },
    { id: "wei", name: "Wei Depot", kind: "depot", x: 255, y: 618, stateLabel: "WEI" },
    { id: "han", name: "Han Depot", kind: "depot", x: 560, y: 745, stateLabel: "HAN" },
    { id: "chu", name: "Chu Depot", kind: "depot", x: 1040, y: 745, stateLabel: "CHU" },
    { id: "qi", name: "Qi Depot", kind: "depot", x: 1345, y: 618, stateLabel: "QI" }
  ];
  var ROAD_STRETCHES = [
    {
      id: "stretch_wei",
      name: "Western Wei Causeway",
      fromNodeId: "wei",
      toNodeId: "zhao",
      points: [
        { x: 255, y: 618 },
        { x: 320, y: 478 },
        { x: 420, y: 342 }
      ],
      requiredConversions: 3,
      targetGarrisonId: "gar_west",
      convoyPath: [
        { x: 255, y: 618 },
        { x: 320, y: 478 },
        { x: 420, y: 342 },
        { x: 375, y: 235 },
        { x: 340, y: 142 }
      ]
    },
    {
      id: "stretch_zhao",
      name: "Lintao Frontier Spur",
      fromNodeId: "zhao",
      toNodeId: "gar_west",
      points: [
        { x: 420, y: 342 },
        { x: 375, y: 235 },
        { x: 340, y: 142 }
      ],
      requiredConversions: 3,
      targetGarrisonId: "gar_west",
      convoyPath: [
        { x: 420, y: 342 },
        { x: 375, y: 235 },
        { x: 340, y: 142 }
      ]
    },
    {
      id: "stretch_han",
      name: "Han-Xianyang Trunk",
      fromNodeId: "han",
      toNodeId: "xianyang",
      points: [
        { x: 560, y: 745 },
        { x: 675, y: 620 },
        { x: 800, y: 492 }
      ],
      requiredConversions: 3,
      targetGarrisonId: "gar_center",
      convoyPath: [
        { x: 560, y: 745 },
        { x: 675, y: 620 },
        { x: 800, y: 492 },
        { x: 800, y: 312 },
        { x: 800, y: 132 }
      ]
    },
    {
      id: "stretch_straight",
      name: "Imperial Straight Road",
      fromNodeId: "xianyang",
      toNodeId: "gar_center",
      points: [
        { x: 800, y: 492 },
        { x: 800, y: 312 },
        { x: 800, y: 132 }
      ],
      requiredConversions: 3,
      targetGarrisonId: "gar_center",
      convoyPath: [
        { x: 800, y: 492 },
        { x: 800, y: 312 },
        { x: 800, y: 132 }
      ]
    },
    {
      id: "stretch_chu",
      name: "Southern Chu Highway",
      fromNodeId: "chu",
      toNodeId: "xianyang",
      points: [
        { x: 1040, y: 745 },
        { x: 925, y: 620 },
        { x: 800, y: 492 }
      ],
      requiredConversions: 3,
      targetGarrisonId: "gar_center",
      convoyPath: [
        { x: 1040, y: 745 },
        { x: 925, y: 620 },
        { x: 800, y: 492 },
        { x: 800, y: 312 },
        { x: 800, y: 132 }
      ]
    },
    {
      id: "stretch_qi_yan",
      name: "Eastern Qi-Yan Turnpike",
      fromNodeId: "qi",
      toNodeId: "gar_east",
      points: [
        { x: 1345, y: 618 },
        { x: 1260, y: 475 },
        { x: 1180, y: 342 },
        { x: 1222, y: 235 },
        { x: 1260, y: 142 }
      ],
      requiredConversions: 4,
      targetGarrisonId: "gar_east",
      convoyPath: [
        { x: 1345, y: 618 },
        { x: 1260, y: 475 },
        { x: 1180, y: 342 },
        { x: 1222, y: 235 },
        { x: 1260, y: 142 }
      ]
    }
  ];
  var CROSS_ROADS = [
    [
      { x: 420, y: 342 },
      { x: 610, y: 418 },
      { x: 800, y: 492 }
    ],
    [
      { x: 800, y: 492 },
      { x: 990, y: 418 },
      { x: 1180, y: 342 }
    ],
    [
      { x: 560, y: 745 },
      { x: 800, y: 765 },
      { x: 1040, y: 745 }
    ]
  ];
  var QUOTA_CONFIGS = {
    lenient: {
      mode: "lenient",
      label: "Lenient",
      convoySpeedMult: 0.85,
      stampTimeMult: 1.15,
      unrestPerSec: -1.8,
      stampUnrestDelta: -1.5,
      spawnRateMult: 0.85,
      scoreMult: 0.9
    },
    standard: {
      mode: "standard",
      label: "Standard",
      convoySpeedMult: 1.15,
      stampTimeMult: 1,
      unrestPerSec: 0.45,
      stampUnrestDelta: 1.4,
      spawnRateMult: 1.05,
      scoreMult: 1
    },
    harsh: {
      mode: "harsh",
      label: "Harsh Legalist",
      convoySpeedMult: 1.65,
      stampTimeMult: 0.65,
      unrestPerSec: 2.85,
      stampUnrestDelta: 4.5,
      spawnRateMult: 1.32,
      scoreMult: 1.25
    }
  };
  var RANK_TIERS = [
    { minScore: 0, title: "Junior Road Warden" },
    { minScore: 900, title: "Bronze Gauge Overseer" },
    { minScore: 2e3, title: "Highway Intendant" },
    { minScore: 3400, title: "Imperial Standardizer" },
    { minScore: 5200, title: "Grand Chancellor of Roads" }
  ];
  function getRankForScore(score) {
    let rank = RANK_TIERS[0].title;
    for (const tier of RANK_TIERS) {
      if (score >= tier.minScore) {
        rank = tier.title;
      }
    }
    return rank;
  }
  function samplePolyline(points, t) {
    if (points.length < 2) {
      return { x: points[0]?.x ?? 0, y: points[0]?.y ?? 0, angle: -Math.PI / 2 };
    }
    const segLengths = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1].x - points[i].x;
      const dy = points[i + 1].y - points[i].y;
      const len = Math.hypot(dx, dy);
      segLengths.push(len);
      total += len;
    }
    const targetDist = Math.max(0, Math.min(1, t)) * total;
    let acc = 0;
    for (let i = 0; i < segLengths.length; i++) {
      const segLen = segLengths[i];
      if (acc + segLen >= targetDist || i === segLengths.length - 1) {
        const localT = segLen > 0 ? (targetDist - acc) / segLen : 0;
        const p0 = points[i];
        const p1 = points[i + 1];
        return {
          x: p0.x + (p1.x - p0.x) * localT,
          y: p0.y + (p1.y - p0.y) * localT,
          angle: Math.atan2(p1.y - p0.y, p1.x - p0.x)
        };
      }
      acc += segLen;
    }
    const last = points[points.length - 1];
    return { x: last.x, y: last.y, angle: -Math.PI / 2 };
  }

  // src/scenes/GameScene.ts
  var INSPECTOR_BASE_SPEED = 245;
  var INTERACT_RADIUS = 96;
  var GameScene = class extends import_phaser.default.Scene {
    bridge;
    // Screen & simulation state
    screen = "title";
    score = 0;
    rank = getRankForScore(0);
    convoysDelivered = 0;
    unrest = 15;
    audits = 0;
    quota = "standard";
    reliefCharges = 1;
    victory = false;
    standardizedCount = 0;
    paused = false;
    elapsedTime = 0;
    spawnTimer = 0;
    nextEntityId = 1;
    lastUnrestWarnAt = -10;
    gongCooldown = 0;
    // World display objects
    mapBg;
    roadGraphics;
    fxGraphics;
    garrisonSprites = /* @__PURE__ */ new Map();
    garrisonBeacons = /* @__PURE__ */ new Map();
    stretchProgressLabels = /* @__PURE__ */ new Map();
    // Player inspector
    inspector;
    inspectorShadow;
    targetRing;
    promptPill;
    promptText;
    playerX = 800;
    playerY = 492;
    playerHeading = -Math.PI / 2;
    moveTarget = null;
    queuedBottleneckId = null;
    stampLockTimer = 0;
    currentAnim = "";
    waypointMarker;
    // Entities
    stretches = [];
    bottlenecks = [];
    convoys = [];
    censor = null;
    // Animation availability flags
    animsReady = {
      inspector_idle: false,
      inspector_walk: false,
      inspector_stamp: false,
      censor_walk: false
    };
    animMeta = {};
    // Input
    cursors;
    keys;
    prevGamepadA = false;
    resizeHandler;
    constructor() {
      super({ key: "GameScene" });
    }
    setBridge(bridge) {
      this.bridge = bridge;
    }
    preload() {
      this.load.image("map_terrain", "assets/backgrounds/map_terrain.png");
      this.load.image("inspector_static", "assets/sprites/inspector.png");
      this.load.image("cart_unstd", "assets/sprites/cart_unstd.png");
      this.load.image("cart_std", "assets/sprites/cart_std.png");
      this.load.image("chest_unstd", "assets/sprites/chest_unstd.png");
      this.load.image("decree_unstd", "assets/sprites/decree_unstd.png");
      this.load.image("garrison", "assets/sprites/garrison.png");
      this.load.image("censor_static", "assets/sprites/censor.png");
      this.load.image("bronze_seal", "assets/sprites/bronze_seal.png");
      this.load.pack("inspector_idle_pack", "assets/inspector_idle/pack.json");
      this.load.pack("inspector_walk_pack", "assets/inspector_walk/pack.json");
      this.load.pack("inspector_stamp_pack", "assets/inspector_stamp/pack.json");
      this.load.pack("censor_walk_pack", "assets/censor_walk/pack.json");
      this.load.on("loaderror", () => {
      });
    }
    create() {
      this.screen = "title";
      this.score = 0;
      this.rank = getRankForScore(0);
      this.convoysDelivered = 0;
      this.unrest = 15;
      this.audits = 0;
      this.quota = "standard";
      this.reliefCharges = 1;
      this.victory = false;
      this.standardizedCount = 0;
      this.paused = false;
      this.elapsedTime = 0;
      this.spawnTimer = 1.2;
      this.nextEntityId = 1;
      this.lastUnrestWarnAt = -10;
      this.gongCooldown = 0;
      this.playerX = 800;
      this.playerY = 492;
      this.playerHeading = -Math.PI / 2;
      this.moveTarget = null;
      this.queuedBottleneckId = null;
      this.stampLockTimer = 0;
      this.currentAnim = "";
      this.bottlenecks = [];
      this.convoys = [];
      this.censor = null;
      this.garrisonSprites.clear();
      this.garrisonBeacons.clear();
      this.stretchProgressLabels.clear();
      this.stretches = ROAD_STRETCHES.map((def) => ({
        def,
        conversions: 0,
        completed: false
      }));
      this.inspectAnimations();
      this.mapBg = this.add.image(WORLD_W / 2, WORLD_H / 2, "map_terrain");
      this.mapBg.setDisplaySize(WORLD_W, WORLD_H);
      this.mapBg.setDepth(0);
      const borderGfx = this.add.graphics().setDepth(1);
      borderGfx.lineStyle(12, 6033938, 0.72);
      borderGfx.strokeRect(10, 10, WORLD_W - 20, WORLD_H - 20);
      borderGfx.lineStyle(3, 13147476, 0.85);
      borderGfx.strokeRect(20, 20, WORLD_W - 40, WORLD_H - 40);
      this.roadGraphics = this.add.graphics().setDepth(2);
      this.fxGraphics = this.add.graphics().setDepth(12);
      this.drawNorthernWall();
      this.drawCompassRose();
      this.redrawRoads();
      this.createNodesAndGarrisons();
      this.waypointMarker = this.add.circle(this.playerX, this.playerY, 16, 13147476, 0).setStrokeStyle(3, 13147476, 0.9).setDepth(14).setVisible(false);
      this.targetRing = this.add.circle(0, 0, 38, 13147476, 0.14).setStrokeStyle(3, 15057275, 0.95).setDepth(15).setVisible(false);
      this.inspectorShadow = this.add.ellipse(this.playerX, this.playerY + 12, 42, 22, 1709070, 0.32).setDepth(19);
      const startTex = this.animsReady.inspector_idle ? "inspector_idle__f000" : "inspector_static";
      this.inspector = this.add.sprite(this.playerX, this.playerY, startTex).setDepth(20);
      if (!this.animsReady.inspector_idle) {
        this.inspector.setScale(68 / 256);
      }
      this.playInspectorAnim("inspector_idle");
      this.promptPill = this.add.container(0, 0).setDepth(35).setVisible(false);
      const pillBg = this.add.rectangle(0, 0, 118, 24, 2235157, 0.88).setStrokeStyle(1.5, 13147476, 0.95);
      this.promptText = this.add.text(0, 0, "SPACE \xB7 SEAL", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#F3E8D2"
      }).setOrigin(0.5);
      this.promptPill.add([pillBg, this.promptText]);
      this.spawnInitialBottlenecks();
      this.setupInput();
      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      this.layoutViewport(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layoutViewport(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
      this.pushHud();
      this.bridge?.onSceneReady();
    }
    inspectAnimations() {
      const keys = [
        "inspector_idle",
        "inspector_walk",
        "inspector_stamp",
        "censor_walk"
      ];
      for (const k of keys) {
        const exists = this.anims.exists(k);
        this.animsReady[k] = exists;
        const meta = this.cache.json.get(`${k}__anims`);
        if (meta) {
          this.animMeta[k] = meta;
        }
      }
    }
    playInspectorAnim(animKey, speedRate = 1) {
      if (!this.animsReady[animKey]) {
        this.inspector.setOrigin(0.5, 0.5);
        this.inspector.setScale(68 / 256);
        return;
      }
      if (this.currentAnim !== animKey) {
        this.currentAnim = animKey;
        const meta = this.animMeta[animKey];
        const ox = meta?.origin?.[0] ?? 0.5;
        const oy = meta?.origin?.[1] ?? 0.5;
        this.inspector.setOrigin(ox, oy);
        this.inspector.setScale(1);
        this.inspector.play(animKey, true);
      }
      this.inspector.anims.timeScale = animKey === "inspector_walk" ? import_phaser.default.Math.Clamp(speedRate, 0.65, 1.9) : 1;
    }
    drawNorthernWall() {
      const g = this.add.graphics().setDepth(3);
      g.lineStyle(22, 2896442, 0.92);
      g.beginPath();
      g.moveTo(40, 146);
      g.lineTo(340, 142);
      g.lineTo(800, 132);
      g.lineTo(1260, 142);
      g.lineTo(1560, 146);
      g.strokePath();
      g.lineStyle(14, 6055538, 0.95);
      g.beginPath();
      g.moveTo(40, 146);
      g.lineTo(340, 142);
      g.lineTo(800, 132);
      g.lineTo(1260, 142);
      g.lineTo(1560, 146);
      g.strokePath();
      g.fillStyle(8161172, 0.9);
      for (let x = 60; x <= 1540; x += 26) {
        const t = x / WORLD_W;
        const y = 146 - Math.sin(t * Math.PI) * 14;
        g.fillRect(x - 6, y - 10, 12, 6);
      }
    }
    drawCompassRose() {
      const cx = 112;
      const cy = 798;
      const g = this.add.graphics().setDepth(4);
      g.lineStyle(2, 9202222, 0.72);
      g.strokeCircle(cx, cy, 38);
      g.strokeCircle(cx, cy, 32);
      const pts = [
        { dx: 0, dy: -46, color: 9117214 },
        { dx: 42, dy: 0, color: 4931121 },
        { dx: 0, dy: 42, color: 4931121 },
        { dx: -42, dy: 0, color: 4931121 }
      ];
      for (const p of pts) {
        g.fillStyle(p.color, 0.85);
        const px = -p.dy * 0.2;
        const py = p.dx * 0.2;
        g.fillTriangle(cx + p.dx, cy + p.dy, cx + px, cy + py, cx - px, cy - py);
      }
      g.fillStyle(13147476, 1);
      g.fillCircle(cx, cy, 5);
      this.add.text(cx, cy - 56, "N", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#8B1E1E"
      }).setOrigin(0.5).setDepth(4);
    }
    redrawRoads() {
      const g = this.roadGraphics;
      g.clear();
      for (const poly of CROSS_ROADS) {
        this.strokePolyline(g, poly, 30, 2893344, 0.55);
        this.strokePolyline(g, poly, 24, 7301212, 0.78);
        this.strokeDashedCenter(g, poly, 14207144, 0.35);
      }
      for (const s of this.stretches) {
        const pts = s.def.points;
        if (s.completed) {
          this.strokePolyline(g, pts, 44, 13147476, 0.92);
          this.strokePolyline(g, pts, 38, 2764856, 0.95);
          this.strokePolyline(g, pts, 32, 4805471, 0.98);
          this.strokeDashedCenter(g, pts, 15057275, 0.72);
        } else {
          this.strokePolyline(g, pts, 40, 3878178, 0.65);
          this.strokePolyline(g, pts, 32, 8023130, 0.85);
          this.strokePolyline(g, pts, 26, 6051922, 0.75);
          this.strokeDashedCenter(g, pts, 2827294, 0.35);
        }
        for (const t of [0.28, 0.72]) {
          const sample = samplePolyline(pts, t);
          const nx = -Math.sin(sample.angle) * 26;
          const ny = Math.cos(sample.angle) * 26;
          g.fillStyle(s.completed ? 13147476 : 9117214, 0.92);
          g.fillRect(sample.x + nx - 4, sample.y + ny - 4, 8, 8);
          g.lineStyle(1, 2235157, 0.9);
          g.strokeRect(sample.x + nx - 4, sample.y + ny - 4, 8, 8);
        }
      }
    }
    strokePolyline(g, pts, width, color, alpha) {
      g.lineStyle(width, color, alpha);
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        g.lineTo(pts[i].x, pts[i].y);
      }
      g.strokePath();
    }
    strokeDashedCenter(g, pts, color, alpha) {
      g.lineStyle(2, color, alpha);
      const steps = 16;
      for (let i = 0; i < steps; i += 2) {
        const a = samplePolyline(pts, i / steps);
        const b = samplePolyline(pts, Math.min(1, (i + 1) / steps));
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
      }
    }
    createNodesAndGarrisons() {
      const gfx = this.add.graphics().setDepth(5);
      for (const node of ROAD_NODES) {
        if (node.kind === "garrison") {
          const spr = this.add.image(node.x, node.y, "garrison").setDepth(8);
          spr.setDisplaySize(104, 104);
          this.garrisonSprites.set(node.id, spr);
          const beacon = this.add.circle(node.x, node.y - 16, 12, 16754491, 0.35).setDepth(9);
          this.garrisonBeacons.set(node.id, beacon);
          this.createMapPlaque(node.x, node.y + 56, node.name, "#F3E8D2", "#8B1E1E");
        } else if (node.kind === "capital") {
          gfx.fillStyle(4081232, 0.95);
          gfx.fillCircle(node.x, node.y, 38);
          gfx.lineStyle(4, 13147476, 1);
          gfx.strokeCircle(node.x, node.y, 38);
          gfx.lineStyle(2, 9117214, 0.9);
          gfx.strokeCircle(node.x, node.y, 31);
          const seal = this.add.image(node.x, node.y, "bronze_seal").setDisplaySize(44, 44).setAlpha(0.92).setDepth(6);
          seal.setAngle(0);
          this.createMapPlaque(node.x, node.y + 46, "Xianyang Capital", "#FFF4DC", "#5C1212");
        } else {
          gfx.fillStyle(15984850, 0.95);
          gfx.fillCircle(node.x, node.y, 24);
          gfx.lineStyle(3, 9117214, 0.92);
          gfx.strokeCircle(node.x, node.y, 24);
          gfx.lineStyle(1.5, 13147476, 0.9);
          gfx.strokeCircle(node.x, node.y, 19);
          this.add.text(node.x, node.y, node.stateLabel ?? "", {
            fontFamily: "Spectral, Georgia, serif",
            fontSize: "12px",
            fontStyle: "bold",
            color: "#5C1212"
          }).setOrigin(0.5).setDepth(7);
          this.createMapPlaque(node.x, node.y + 34, node.name, "#221B15", "#E8D9BE");
        }
      }
      for (const s of this.stretches) {
        const mid = samplePolyline(s.def.points, 0.5);
        const nx = -Math.sin(mid.angle) * 34;
        const ny = Math.cos(mid.angle) * 34;
        const lbl = this.add.text(mid.x + nx, mid.y + ny, `0/${s.def.requiredConversions}`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "12px",
          fontStyle: "bold",
          color: "#F3E8D2",
          backgroundColor: "rgba(62,70,80,0.82)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5).setDepth(7);
        this.stretchProgressLabels.set(s.def.id, lbl);
      }
    }
    createMapPlaque(x, y, label, textColor, bgHex) {
      const bgInt = parseInt(bgHex.replace("#", ""), 16);
      const txt = this.add.text(x, y, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: textColor
      }).setOrigin(0.5).setDepth(10);
      const padX = 14;
      const bg = this.add.rectangle(x, y, txt.width + padX, 22, bgInt, 0.92).setStrokeStyle(1.5, 13147476, 0.9).setDepth(9);
      bg.setOrigin(0.5);
    }
    setupInput() {
      const kb = this.input.keyboard;
      if (kb) {
        this.cursors = kb.createCursorKeys();
        this.keys = {
          W: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          A: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          S: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          D: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          SPACE: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE),
          E: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E),
          R: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.R),
          M: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.M),
          ONE: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.ONE),
          TWO: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.TWO),
          THREE: kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.THREE)
        };
        kb.on("keydown-SPACE", () => {
          if (this.screen === "playing") this.tryStandardizeNearest();
        });
        kb.on("keydown-E", () => {
          if (this.screen === "playing") this.tryStandardizeNearest();
        });
        kb.on("keydown-ONE", () => {
          if (this.screen === "playing") this.setQuota("lenient");
        });
        kb.on("keydown-TWO", () => {
          if (this.screen === "playing") this.setQuota("standard");
        });
        kb.on("keydown-THREE", () => {
          if (this.screen === "playing") this.setQuota("harsh");
        });
        kb.on("keydown-R", () => {
          if (this.screen === "playing") this.triggerRelief();
        });
        kb.on("keydown-M", () => {
          this.toggleMute();
        });
      }
      this.input.on("pointerdown", (pointer) => {
        if (this.screen !== "playing" || this.paused) return;
        this.bridge?.audio.unlockAndStartBgm();
        const wx = import_phaser.default.Math.Clamp(pointer.worldX, 60, WORLD_W - 60);
        const wy = import_phaser.default.Math.Clamp(pointer.worldY, 130, WORLD_H - 60);
        let tapped = null;
        let bestDist = 56;
        for (const b of this.bottlenecks) {
          if (b.converting) continue;
          const d = import_phaser.default.Math.Distance.Between(wx, wy, b.x, b.y);
          if (d < bestDist) {
            bestDist = d;
            tapped = b;
          }
        }
        if (tapped) {
          const distToPlayer = import_phaser.default.Math.Distance.Between(
            this.playerX,
            this.playerY,
            tapped.x,
            tapped.y
          );
          if (distToPlayer <= INTERACT_RADIUS + 14) {
            this.moveTarget = null;
            this.queuedBottleneckId = null;
            this.convertBottleneck(tapped);
          } else {
            this.moveTarget = { x: tapped.x, y: tapped.y };
            this.queuedBottleneckId = tapped.id;
            this.showWaypointRipple(tapped.x, tapped.y);
          }
        } else {
          this.queuedBottleneckId = null;
          this.moveTarget = { x: wx, y: wy };
          this.showWaypointRipple(wx, wy);
        }
      });
    }
    showWaypointRipple(x, y) {
      this.waypointMarker.setPosition(x, y).setVisible(true).setScale(0.6).setAlpha(0.95);
      this.tweens.killTweensOf(this.waypointMarker);
      this.tweens.add({
        targets: this.waypointMarker,
        scale: 1.35,
        alpha: 0.25,
        duration: 420,
        ease: "Quad.easeOut"
      });
    }
    layoutViewport(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam || viewW <= 0 || viewH <= 0) return;
      const fitZoom = Math.min(viewW / WORLD_W, viewH / WORLD_H);
      const minReadableZoom = viewW < 760 ? 0.66 : fitZoom;
      const zoom = Math.max(fitZoom, minReadableZoom);
      cam.setZoom(zoom);
      if (zoom <= fitZoom + 0.02) {
        cam.stopFollow();
        cam.centerOn(WORLD_W / 2, WORLD_H / 2);
      } else {
        cam.startFollow(this.inspector, true, 0.12, 0.12);
      }
    }
    // Public API called by HUD and window.game
    startGame() {
      if (this.screen === "playing") return;
      this.bridge?.audio.unlockAndStartBgm();
      this.bridge?.audio.playClick();
      this.screen = "playing";
      this.pushHud();
      this.bridge?.onBanner(
        "Stamp bronze seals on regional bottlenecks to supply the Northern Wall!",
        "gold",
        3200
      );
    }
    restartGame() {
      this.bridge?.audio.unlockAndStartBgm();
      this.bridge?.audio.playClick();
      this.scene.restart();
      this.time.delayedCall(30, () => {
        this.screen = "playing";
        this.pushHud();
      });
    }
    setQuota(mode) {
      if (this.quota === mode) return;
      this.quota = mode;
      this.bridge?.audio.unlockAndStartBgm();
      this.bridge?.audio.playClick();
      const cfg = QUOTA_CONFIGS[mode];
      if (mode === "harsh") {
        this.bridge?.onBanner(
          `Harsh Legalist Quota: +25% Score & Fast Convoys \u2014 Unrest rising!`,
          "crimson",
          2200
        );
      } else if (mode === "lenient") {
        this.bridge?.onBanner(
          `Lenient Pace: Calming Regional Unrest, slower convoy dispatch.`,
          "gold",
          2e3
        );
      } else {
        this.bridge?.onBanner(`Standard Imperial Quota active (${cfg.label}).`, "gold", 1800);
      }
      this.pushHud();
    }
    triggerRelief() {
      if (this.screen !== "playing" || this.reliefCharges <= 0 || this.unrest <= 5) return;
      this.bridge?.audio.unlockAndStartBgm();
      this.reliefCharges--;
      this.unrest = Math.max(0, this.unrest - 24);
      this.bridge?.audio.playRelief();
      this.bridge?.onBanner("Laborer Relief Granted! Regional Unrest reduced by 24%.", "gold", 2400);
      this.spawnFloatingText(this.playerX, this.playerY - 36, "LABORER RELIEF -24% UNREST", "#5BE09B");
      this.pushHud();
    }
    toggleMute() {
      this.bridge?.audio.toggleMute();
      this.pushHud();
    }
    setPaused(p) {
      this.paused = p;
    }
    sim(seconds) {
      const step = 1 / 60;
      let remaining = Math.max(0, seconds);
      while (remaining > 1e-4) {
        const dt = Math.min(step, remaining);
        this.stepSimulation(dt);
        remaining -= dt;
      }
      this.pushHud();
    }
    update(_time, delta) {
      if (this.paused) return;
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.elapsedTime += dt;
      if (this.gongCooldown > 0) this.gongCooldown -= dt;
      for (const beacon of this.garrisonBeacons.values()) {
        const pulse = 0.28 + 0.16 * Math.sin(this.elapsedTime * 5 + beacon.x * 0.02);
        beacon.setAlpha(pulse);
      }
      for (const b of this.bottlenecks) {
        if (b.converting) continue;
        b.age += dt;
        const pulse = 1 + 0.12 * Math.sin(this.elapsedTime * 5.2 + b.id);
        b.ring.setScale(pulse);
      }
      if (this.screen !== "playing") {
        return;
      }
      this.updateInspector(dt);
      this.updateSpawning(dt);
      this.updateConvoys(dt);
      this.updateUnrestAndCensor(dt);
      this.updateProximityHighlight();
      this.pushHud();
    }
    updateInspector(dt) {
      if (this.stampLockTimer > 0) {
        this.stampLockTimer -= dt;
        if (this.stampLockTimer <= 0) {
          this.stampLockTimer = 0;
        }
      }
      let vx = 0;
      let vy = 0;
      if (this.cursors && this.keys) {
        if (this.cursors.left.isDown || this.keys.A.isDown) vx -= 1;
        if (this.cursors.right.isDown || this.keys.D.isDown) vx += 1;
        if (this.cursors.up.isDown || this.keys.W.isDown) vy -= 1;
        if (this.cursors.down.isDown || this.keys.S.isDown) vy += 1;
      }
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads?.[0];
      if (pad) {
        const ax = Math.abs(pad.axes[0] ?? 0) > 0.2 ? pad.axes[0] : 0;
        const ay = Math.abs(pad.axes[1] ?? 0) > 0.2 ? pad.axes[1] : 0;
        if (ax !== 0 || ay !== 0) {
          vx += ax;
          vy += ay;
        }
        const btnA = Boolean(pad.buttons[0]?.pressed);
        if (btnA && !this.prevGamepadA) {
          this.tryStandardizeNearest();
        }
        this.prevGamepadA = btnA;
      }
      if (Math.hypot(vx, vy) > 0.1) {
        this.moveTarget = null;
        this.queuedBottleneckId = null;
        this.waypointMarker.setVisible(false);
      } else if (this.moveTarget) {
        const dx = this.moveTarget.x - this.playerX;
        const dy = this.moveTarget.y - this.playerY;
        const dist = Math.hypot(dx, dy);
        if (dist < 14) {
          this.moveTarget = null;
          this.waypointMarker.setVisible(false);
          if (this.queuedBottleneckId !== null) {
            const targetB = this.bottlenecks.find((b) => b.id === this.queuedBottleneckId);
            this.queuedBottleneckId = null;
            if (targetB && !targetB.converting) {
              this.convertBottleneck(targetB);
            }
          }
        } else {
          vx = dx / dist;
          vy = dy / dist;
        }
      }
      if (this.queuedBottleneckId !== null) {
        const targetB = this.bottlenecks.find((b) => b.id === this.queuedBottleneckId);
        if (!targetB || targetB.converting) {
          this.queuedBottleneckId = null;
        } else if (import_phaser.default.Math.Distance.Between(this.playerX, this.playerY, targetB.x, targetB.y) <= INTERACT_RADIUS - 12) {
          this.moveTarget = null;
          this.queuedBottleneckId = null;
          this.waypointMarker.setVisible(false);
          this.convertBottleneck(targetB);
          vx = 0;
          vy = 0;
        }
      }
      const mag = Math.hypot(vx, vy);
      const quotaCfg = QUOTA_CONFIGS[this.quota];
      const speed = INSPECTOR_BASE_SPEED * (this.quota === "harsh" ? 1.12 : 1);
      if (mag > 0.05 && this.stampLockTimer <= 0) {
        const nx = vx / mag;
        const ny = vy / mag;
        this.playerX = import_phaser.default.Math.Clamp(this.playerX + nx * speed * dt, 56, WORLD_W - 56);
        this.playerY = import_phaser.default.Math.Clamp(this.playerY + ny * speed * dt, 130, WORLD_H - 56);
        this.playerHeading = Math.atan2(ny, nx);
        const targetRot = this.playerHeading + Math.PI / 2;
        this.inspector.rotation = import_phaser.default.Math.Angle.RotateTo(
          this.inspector.rotation,
          targetRot,
          dt * 12
        );
        const meta = this.animMeta.inspector_walk;
        const cycleSec = meta?.cycleSeconds ?? 0.65;
        const stride = meta?.strideHeights ?? 0.9;
        const rate = speed * cycleSec / (stride * 68);
        this.playInspectorAnim("inspector_walk", rate);
      } else if (this.stampLockTimer <= 0) {
        this.playInspectorAnim("inspector_idle");
      }
      this.inspector.setPosition(this.playerX, this.playerY);
      this.inspectorShadow.setPosition(this.playerX, this.playerY + 14);
      void quotaCfg;
    }
    spawnInitialBottlenecks() {
      this.spawnBottleneckOnStretch(0, 0.45, "cart");
      this.spawnBottleneckOnStretch(2, 0.52, "chest");
      this.spawnBottleneckOnStretch(3, 0.48, "decree");
      this.spawnBottleneckOnStretch(4, 0.55, "cart");
      this.spawnBottleneckOnStretch(5, 0.42, "chest");
    }
    updateSpawning(dt) {
      const cfg = QUOTA_CONFIGS[this.quota];
      this.spawnTimer -= dt * cfg.spawnRateMult;
      const maxBottlenecks = 8;
      if (this.spawnTimer <= 0) {
        this.spawnTimer = import_phaser.default.Math.FloatBetween(3.1, 4.4);
        if (this.bottlenecks.length < maxBottlenecks) {
          this.spawnRandomBottleneck();
        }
      }
    }
    spawnRandomBottleneck() {
      const incompleteIndices = this.stretches.map((s, idx) => ({ s, idx })).filter((x) => !x.s.completed).map((x) => x.idx);
      const pool = incompleteIndices.length > 0 && Math.random() < 0.78 ? incompleteIndices : this.stretches.map((_, i) => i);
      const stretchIdx = pool[Math.floor(Math.random() * pool.length)];
      const t = import_phaser.default.Math.FloatBetween(0.22, 0.78);
      const pos = samplePolyline(this.stretches[stretchIdx].def.points, t);
      for (const b of this.bottlenecks) {
        if (import_phaser.default.Math.Distance.Between(pos.x, pos.y, b.x, b.y) < 76) {
          return;
        }
      }
      const kinds = ["cart", "chest", "decree"];
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      this.spawnBottleneckOnStretch(stretchIdx, t, kind);
    }
    spawnBottleneckOnStretch(stretchIndex, t, kind) {
      const stretch = this.stretches[stretchIndex];
      const sample = samplePolyline(stretch.def.points, t);
      const texKey = kind === "cart" ? "cart_unstd" : kind === "chest" ? "chest_unstd" : "decree_unstd";
      const labelStr = kind === "cart" ? "AXLE" : kind === "chest" ? "COINS" : "SCRIPT";
      const ring = this.add.circle(sample.x, sample.y, 31, 10824234, 0.16).setStrokeStyle(2.5, 10824234, 0.85).setDepth(11);
      const sprite = this.add.image(sample.x, sample.y, texKey).setDepth(13);
      sprite.setDisplaySize(54, 54);
      if (kind === "cart") {
        sprite.setRotation(sample.angle + Math.PI / 2 + 0.22);
      }
      const badgeBg = this.add.rectangle(sample.x, sample.y + 30, 52, 16, 9117214, 0.92).setStrokeStyle(1, 13147476, 0.9).setDepth(14);
      const badgeText = this.add.text(sample.x, sample.y + 30, labelStr, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#FFF3DA"
      }).setOrigin(0.5).setDepth(15);
      sprite.setScale(0.05);
      this.tweens.add({
        targets: sprite,
        scale: 54 / 256,
        duration: 240,
        ease: "Back.easeOut"
      });
      this.bottlenecks.push({
        id: this.nextEntityId++,
        kind,
        stretchIndex,
        t,
        x: sample.x,
        y: sample.y,
        age: 0,
        sprite,
        ring,
        badgeBg,
        badgeText,
        converting: false
      });
    }
    findNearestBottleneck(maxDist) {
      let nearest = null;
      let best = maxDist;
      for (const b of this.bottlenecks) {
        if (b.converting) continue;
        const d = import_phaser.default.Math.Distance.Between(this.playerX, this.playerY, b.x, b.y);
        if (d < best) {
          best = d;
          nearest = b;
        }
      }
      return nearest;
    }
    updateProximityHighlight() {
      const nearest = this.findNearestBottleneck(INTERACT_RADIUS);
      if (nearest) {
        this.targetRing.setPosition(nearest.x, nearest.y).setVisible(true);
        this.promptPill.setPosition(nearest.x, nearest.y - 42).setVisible(true);
        this.promptText.setText(
          nearest.kind === "cart" ? "SEAL AXLE" : nearest.kind === "chest" ? "MINT COINS" : "SEAL SCRIPT"
        );
      } else {
        this.targetRing.setVisible(false);
        this.promptPill.setVisible(false);
      }
    }
    tryStandardizeNearest() {
      if (this.stampLockTimer > 0) return;
      const nearest = this.findNearestBottleneck(INTERACT_RADIUS);
      if (nearest) {
        this.bridge?.audio.unlockAndStartBgm();
        this.convertBottleneck(nearest);
      }
    }
    convertBottleneck(b) {
      if (b.converting) return;
      b.converting = true;
      const angle = Math.atan2(b.y - this.playerY, b.x - this.playerX);
      this.playerHeading = angle;
      this.inspector.rotation = angle + Math.PI / 2;
      const stampDur = this.animMeta.inspector_stamp?.durationSeconds ?? 0.42;
      this.stampLockTimer = Math.min(0.42, stampDur) * QUOTA_CONFIGS[this.quota].stampTimeMult;
      this.playInspectorAnim("inspector_stamp");
      if (b.kind === "chest") {
        this.bridge?.audio.playCoin();
      } else {
        this.bridge?.audio.playSeal();
      }
      if (typeof navigator !== "undefined" && navigator.vibrate) {
        navigator.vibrate(15);
      }
      this.playBronzeSealStamp(b.x, b.y);
      const cfg = QUOTA_CONFIGS[this.quota];
      const pts = Math.round(150 * cfg.scoreMult);
      this.addScore(pts);
      this.standardizedCount++;
      this.unrest = import_phaser.default.Math.Clamp(this.unrest + cfg.stampUnrestDelta, 0, 100);
      const floatLabel = b.kind === "cart" ? `+${pts} AXLE GAUGE` : b.kind === "chest" ? `+${pts} BANLIANG COINS` : `+${pts} SMALL SEAL`;
      this.spawnFloatingText(b.x, b.y - 26, floatLabel, "#E5C17B");
      const stretch = this.stretches[b.stretchIndex];
      if (!stretch.completed) {
        stretch.conversions++;
        const lbl = this.stretchProgressLabels.get(stretch.def.id);
        if (stretch.conversions >= stretch.def.requiredConversions) {
          stretch.completed = true;
          this.redrawRoads();
          if (lbl) {
            lbl.setText("QIN STD \u2713");
            lbl.setStyle({
              color: "#FFF4DC",
              backgroundColor: "rgba(139, 30, 30, 0.92)"
            });
          }
          this.addScore(350);
          this.reliefCharges++;
          this.unrest = Math.max(0, this.unrest - 12);
          this.bridge?.audio.playPromotion();
          this.bridge?.onBanner(
            `${stretch.def.name} Standardized! +350 pts \xB7 -12% Unrest \xB7 +1 Relief`,
            "gold",
            3200
          );
        } else if (lbl) {
          lbl.setText(`${stretch.conversions}/${stretch.def.requiredConversions}`);
        }
      }
      this.dispatchConvoy(b.stretchIndex, b.x, b.y);
      b.sprite.destroy();
      b.ring.destroy();
      b.badgeBg.destroy();
      b.badgeText.destroy();
      this.bottlenecks = this.bottlenecks.filter((item) => item.id !== b.id);
    }
    playBronzeSealStamp(x, y) {
      const seal = this.add.image(x, y, "bronze_seal").setDepth(30);
      seal.setDisplaySize(96, 96);
      seal.setAlpha(0.95);
      seal.setScale(0.45);
      const ring = this.add.circle(x, y, 20, 13147476, 0.22).setStrokeStyle(3, 15057275, 0.95).setDepth(29);
      this.tweens.add({
        targets: seal,
        scale: 60 / 256,
        duration: 130,
        ease: "Back.easeIn",
        onComplete: () => {
          this.tweens.add({
            targets: seal,
            alpha: 0,
            duration: 420,
            delay: 140,
            onComplete: () => seal.destroy()
          });
        }
      });
      this.tweens.add({
        targets: ring,
        scale: 2.6,
        alpha: 0,
        duration: 460,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    dispatchConvoy(stretchIndex, startX, startY) {
      const def = this.stretches[stretchIndex].def;
      let bestT = 0;
      let bestDist = Infinity;
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const p = samplePolyline(def.convoyPath, t);
        const d = import_phaser.default.Math.Distance.Between(startX, startY, p.x, p.y);
        if (d < bestDist) {
          bestDist = d;
          bestT = t;
        }
      }
      const spr = this.add.image(startX, startY, "cart_std").setDepth(16);
      spr.setDisplaySize(48, 48);
      this.bridge?.audio.playDispatch();
      this.convoys.push({
        id: this.nextEntityId++,
        path: def.convoyPath,
        t: bestT,
        speed: 0.145,
        // fraction of path per second
        garrisonId: def.targetGarrisonId,
        sprite: spr,
        dustTimer: 0
      });
    }
    updateConvoys(dt) {
      const quotaCfg = QUOTA_CONFIGS[this.quota];
      const completedBonus = 1 + this.stretches.filter((s) => s.completed).length * 0.05;
      for (let i = this.convoys.length - 1; i >= 0; i--) {
        const c = this.convoys[i];
        const curPos = samplePolyline(c.path, c.t);
        let jammed = false;
        for (const b of this.bottlenecks) {
          if (import_phaser.default.Math.Distance.Between(curPos.x, curPos.y, b.x, b.y) < 58) {
            jammed = true;
            break;
          }
        }
        const effectiveSpeed = c.speed * quotaCfg.convoySpeedMult * completedBonus * (jammed ? 0.35 : 1);
        c.t += effectiveSpeed * dt;
        const nextPos = samplePolyline(c.path, Math.min(1, c.t));
        c.sprite.setPosition(nextPos.x, nextPos.y);
        c.sprite.setRotation(nextPos.angle + Math.PI / 2);
        if (c.t >= 1) {
          this.onConvoyDelivered(c);
          c.sprite.destroy();
          this.convoys.splice(i, 1);
        }
      }
    }
    onConvoyDelivered(c) {
      this.convoysDelivered++;
      const bonus = Math.round(120 * QUOTA_CONFIGS[this.quota].scoreMult);
      this.addScore(bonus);
      if (this.convoysDelivered % 5 === 0) {
        this.reliefCharges++;
      }
      const gar = this.garrisonSprites.get(c.garrisonId);
      if (gar) {
        this.tweens.add({
          targets: gar,
          scaleX: 104 / 512 * 1.12,
          scaleY: 104 / 512 * 1.12,
          duration: 140,
          yoyo: true
        });
        this.spawnFloatingText(gar.x, gar.y - 42, `SUPPLY +1 (+${bonus})`, "#FFE29A");
      }
      this.bridge?.audio.playCoin();
      if (this.convoysDelivered >= CONVOYS_GOAL) {
        this.finishGame(true);
      }
    }
    updateUnrestAndCensor(dt) {
      const cfg = QUOTA_CONFIGS[this.quota];
      const congestionPressure = Math.max(0, this.bottlenecks.length - 3) * 0.45;
      const netUnrest = cfg.unrestPerSec + congestionPressure;
      this.unrest = import_phaser.default.Math.Clamp(this.unrest + netUnrest * dt, 0, 100);
      if (this.unrest >= 75 && this.gongCooldown <= 0 && this.elapsedTime - this.lastUnrestWarnAt > 8) {
        this.lastUnrestWarnAt = this.elapsedTime;
        this.gongCooldown = 6;
        this.bridge?.audio.playGong();
        this.bridge?.onBanner(
          "Warning: Regional Unrest critical! Ease Quota or grant Laborer Relief!",
          "crimson",
          2600
        );
      }
      if (this.unrest >= 100 && !this.censor) {
        this.spawnImperialCensor();
      }
      if (this.censor) {
        const target = this.censor.leaving ? this.censor.exitTarget : { x: this.playerX, y: this.playerY };
        const dx = target.x - this.censor.sprite.x;
        const dy = target.y - this.censor.sprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 10) {
          const vx = dx / dist * this.censor.speed * dt;
          const vy = dy / dist * this.censor.speed * dt;
          this.censor.sprite.x += vx;
          this.censor.sprite.y += vy;
          const angle = Math.atan2(dy, dx);
          this.censor.sprite.rotation = angle - Math.PI / 2;
        }
        this.censor.ring.setPosition(this.censor.sprite.x, this.censor.sprite.y);
        this.censor.label.setPosition(this.censor.sprite.x, this.censor.sprite.y - 42);
        if (!this.censor.leaving && dist < 44 && !this.censor.dockApplied) {
          this.applyCensorPenalty();
        } else if (this.censor.leaving && dist < 24) {
          this.censor.sprite.destroy();
          this.censor.ring.destroy();
          this.censor.label.destroy();
          this.censor = null;
        }
      }
    }
    spawnImperialCensor() {
      const startX = 800;
      const startY = 148;
      const ring = this.add.circle(startX, startY, 34, 13180960, 0.22).setStrokeStyle(3, 14689316, 0.95).setDepth(21);
      let spr;
      if (this.animsReady.censor_walk) {
        const s = this.add.sprite(startX, startY, "censor_walk__f000").setDepth(22);
        const meta = this.animMeta.censor_walk;
        s.setOrigin(meta?.origin?.[0] ?? 0.5, meta?.origin?.[1] ?? 0.5);
        s.play("censor_walk");
        spr = s;
      } else {
        spr = this.add.image(startX, startY, "censor_static").setScale(68 / 256).setDepth(22);
      }
      const label = this.add.text(startX, startY - 42, "IMPERIAL CENSOR", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#FFF3DA",
        backgroundColor: "rgba(139, 30, 30, 0.95)",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5).setDepth(23);
      this.censor = {
        sprite: spr,
        ring,
        label,
        speed: 225,
        leaving: false,
        exitTarget: { x: 800, y: 120 },
        dockApplied: false
      };
      this.bridge?.audio.playGong();
      this.bridge?.onBanner(
        "Laborer Unrest reached 100%! Imperial Censor arriving to audit your bureau!",
        "crimson",
        3e3
      );
    }
    applyCensorPenalty() {
      if (!this.censor) return;
      this.censor.dockApplied = true;
      this.censor.leaving = true;
      this.audits++;
      this.score = Math.max(0, this.score - 300);
      this.rank = getRankForScore(this.score);
      this.unrest = 64;
      this.bridge?.audio.playCensorDock();
      this.cameras.main.shake(220, 8e-3);
      this.spawnFloatingText(
        this.playerX,
        this.playerY - 44,
        `CENSOR AUDIT (${this.audits}/${MAX_AUDITS}) \xB7 -300 PTS`,
        "#FF6B6B"
      );
      if (this.audits >= MAX_AUDITS) {
        this.finishGame(false);
      } else {
        this.bridge?.onBanner(
          `Imperial Censor docked -300 pts! (${this.audits}/${MAX_AUDITS} Audits) \u2014 Ease quotas!`,
          "crimson",
          3200
        );
      }
    }
    addScore(delta) {
      const prevRank = this.rank;
      this.score = Math.max(0, this.score + delta);
      this.rank = getRankForScore(this.score);
      if (this.rank !== prevRank && delta > 0) {
        this.bridge?.audio.playPromotion();
        this.bridge?.onBanner(`Imperial Promotion! Promoted to ${this.rank}!`, "gold", 3e3);
        this.spawnFloatingText(this.playerX, this.playerY - 52, `PROMOTED: ${this.rank}`, "#FFE29A");
      }
    }
    finishGame(victory) {
      this.victory = victory;
      this.screen = "gameover";
      this.moveTarget = null;
      if (victory) {
        this.addScore(500);
        this.bridge?.audio.playPromotion();
      } else {
        this.bridge?.audio.playCensorDock();
      }
      this.pushHud();
      this.bridge?.onGameOver(victory, this.score, this.rank);
    }
    spawnFloatingText(x, y, text, color) {
      const txt = this.add.text(x, y, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color,
        stroke: "#1A140E",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(40);
      this.tweens.add({
        targets: txt,
        y: y - 42,
        alpha: 0,
        duration: 1150,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    pushHud() {
      this.bridge?.onHudUpdate({
        screen: this.screen,
        score: this.score,
        rank: this.rank,
        convoysDelivered: this.convoysDelivered,
        convoysGoal: CONVOYS_GOAL,
        stretchesCompleted: this.stretches.filter((s) => s.completed).length,
        stretchesTotal: this.stretches.length,
        unrest: this.unrest,
        audits: this.audits,
        maxAudits: MAX_AUDITS,
        quota: this.quota,
        reliefCharges: this.reliefCharges,
        muted: this.bridge?.audio.isMuted() ?? false,
        victory: this.victory,
        standardizedCount: this.standardizedCount
      });
    }
    getDebugState() {
      return {
        screen: this.screen,
        score: this.score,
        lives: Math.max(0, MAX_AUDITS - this.audits),
        rank: this.rank,
        unrest: Math.round(this.unrest),
        convoysDelivered: this.convoysDelivered,
        convoysGoal: CONVOYS_GOAL,
        stretchesCompleted: this.stretches.filter((s) => s.completed).length,
        quota: this.quota,
        audits: this.audits,
        reliefCharges: this.reliefCharges,
        bottleneckCount: this.bottlenecks.length,
        convoyCount: this.convoys.length,
        censorActive: this.censor !== null,
        player: {
          x: Math.round(this.playerX),
          y: Math.round(this.playerY)
        }
      };
    }
  };

  // src/main.ts
  var SAVE_KEY = "qin_standardizers_road_record_v1";
  var DEFAULT_RECORD = {
    bestScore: 0,
    bestRank: "Junior Road Warden",
    victories: 0
  };
  async function boot() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const audio = new QinAudio();
    void audio.preload();
    let record = await loadState(SAVE_KEY, DEFAULT_RECORD);
    const scene = new GameScene();
    const hud = new HudController({
      onStart: () => scene.startGame(),
      onRestart: () => scene.restartGame(),
      onQuotaChange: (mode) => scene.setQuota(mode),
      onRelief: () => scene.triggerRelief(),
      onToggleMute: () => scene.toggleMute()
    });
    scene.setBridge({
      audio,
      onHudUpdate: (snap) => hud.update(snap),
      onBanner: (text, tone, durationMs) => hud.showBanner(text, tone, durationMs),
      onSceneReady: () => hud.setReady(record),
      onGameOver: (victory, score, rank) => {
        if (score > record.bestScore || victory) {
          record = {
            bestScore: Math.max(record.bestScore, score),
            bestRank: score >= record.bestScore ? rank : record.bestRank,
            victories: record.victories + (victory ? 1 : 0)
          };
          void saveState(SAVE_KEY, record);
        }
      }
    });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#2B241E",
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
    };
    const game = new import_phaser2.default.Game(config);
    game.events.once("ready", () => {
      const canvas = game.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          scene.setPaused(true);
        });
        canvas.addEventListener("webglcontextrestored", () => {
          scene.setPaused(false);
        });
      }
    });
    window.game = {
      get state() {
        return scene.getDebugState();
      },
      sim(seconds) {
        scene.sim(seconds);
      },
      startGame() {
        scene.startGame();
      },
      restartGame() {
        scene.restartGame();
      },
      setQuota(mode) {
        scene.setQuota(mode);
      },
      triggerRelief() {
        scene.triggerRelief();
      },
      pause() {
        scene.setPaused(true);
      },
      resume() {
        scene.setPaused(false);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUMwbFpKVC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL2h1ZC50cyIsICIuLi9zcmMvc2NlbmVzL0dhbWVTY2VuZS50cyIsICIuLi9zcmMvbWFwRGF0YS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgUWluQXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL2h1ZCc7XG5pbXBvcnQgeyBHYW1lU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9HYW1lU2NlbmUnO1xuaW1wb3J0IHR5cGUgeyBTYXZlUmVjb3JkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmNvbnN0IFNBVkVfS0VZID0gJ3Fpbl9zdGFuZGFyZGl6ZXJzX3JvYWRfcmVjb3JkX3YxJztcbmNvbnN0IERFRkFVTFRfUkVDT1JEOiBTYXZlUmVjb3JkID0ge1xuICBiZXN0U2NvcmU6IDAsXG4gIGJlc3RSYW5rOiAnSnVuaW9yIFJvYWQgV2FyZGVuJyxcbiAgdmljdG9yaWVzOiAwLFxufTtcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQ29udGludWUgd2l0aCBmYWxsYmFjayBzZXJpZiBpZiBmb250IGxvYWRpbmcgZmFpbHNcbiAgICB9XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBRaW5BdWRpbygpO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBsZXQgcmVjb3JkOiBTYXZlUmVjb3JkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVSZWNvcmQ+KFNBVkVfS0VZLCBERUZBVUxUX1JFQ09SRCk7XG5cbiAgY29uc3Qgc2NlbmUgPSBuZXcgR2FtZVNjZW5lKCk7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoe1xuICAgIG9uU3RhcnQ6ICgpID0+IHNjZW5lLnN0YXJ0R2FtZSgpLFxuICAgIG9uUmVzdGFydDogKCkgPT4gc2NlbmUucmVzdGFydEdhbWUoKSxcbiAgICBvblF1b3RhQ2hhbmdlOiAobW9kZSkgPT4gc2NlbmUuc2V0UXVvdGEobW9kZSksXG4gICAgb25SZWxpZWY6ICgpID0+IHNjZW5lLnRyaWdnZXJSZWxpZWYoKSxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IHNjZW5lLnRvZ2dsZU11dGUoKSxcbiAgfSk7XG5cbiAgc2NlbmUuc2V0QnJpZGdlKHtcbiAgICBhdWRpbyxcbiAgICBvbkh1ZFVwZGF0ZTogKHNuYXApID0+IGh1ZC51cGRhdGUoc25hcCksXG4gICAgb25CYW5uZXI6ICh0ZXh0LCB0b25lLCBkdXJhdGlvbk1zKSA9PiBodWQuc2hvd0Jhbm5lcih0ZXh0LCB0b25lLCBkdXJhdGlvbk1zKSxcbiAgICBvblNjZW5lUmVhZHk6ICgpID0+IGh1ZC5zZXRSZWFkeShyZWNvcmQpLFxuICAgIG9uR2FtZU92ZXI6ICh2aWN0b3J5LCBzY29yZSwgcmFuaykgPT4ge1xuICAgICAgaWYgKHNjb3JlID4gcmVjb3JkLmJlc3RTY29yZSB8fCB2aWN0b3J5KSB7XG4gICAgICAgIHJlY29yZCA9IHtcbiAgICAgICAgICBiZXN0U2NvcmU6IE1hdGgubWF4KHJlY29yZC5iZXN0U2NvcmUsIHNjb3JlKSxcbiAgICAgICAgICBiZXN0UmFuazogc2NvcmUgPj0gcmVjb3JkLmJlc3RTY29yZSA/IHJhbmsgOiByZWNvcmQuYmVzdFJhbmssXG4gICAgICAgICAgdmljdG9yaWVzOiByZWNvcmQudmljdG9yaWVzICsgKHZpY3RvcnkgPyAxIDogMCksXG4gICAgICAgIH07XG4gICAgICAgIHZvaWQgc2F2ZVN0YXRlKFNBVkVfS0VZLCByZWNvcmQpO1xuICAgICAgfVxuICAgIH0sXG4gIH0pO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzJCMjQxRScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtzY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBnYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgc2NlbmUuc2V0UGF1c2VkKHRydWUpO1xuICAgICAgfSk7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0cmVzdG9yZWQnLCAoKSA9PiB7XG4gICAgICAgIHNjZW5lLnNldFBhdXNlZChmYWxzZSk7XG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSB0eXBlZCB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nIGFuZCBpbnNwZWN0aW9uXG4gIHdpbmRvdy5nYW1lID0ge1xuICAgIGdldCBzdGF0ZSgpIHtcbiAgICAgIHJldHVybiBzY2VuZS5nZXREZWJ1Z1N0YXRlKCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBzY2VuZS5zaW0oc2Vjb25kcyk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBzY2VuZS5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHJlc3RhcnRHYW1lKCkge1xuICAgICAgc2NlbmUucmVzdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIHNldFF1b3RhKG1vZGUpIHtcbiAgICAgIHNjZW5lLnNldFF1b3RhKG1vZGUpO1xuICAgIH0sXG4gICAgdHJpZ2dlclJlbGllZigpIHtcbiAgICAgIHNjZW5lLnRyaWdnZXJSZWxpZWYoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2NlbmUuc2V0UGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2NlbmUuc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICB9O1xufVxuXG52b2lkIGJvb3QoKTtcbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JnbV9xaW5fcm9hZC5tcDMnLFxuICBzZWFsOiAnYXNzZXRzL2F1ZGlvL3NmeF9zZWFsX3N0YW1wLndhdicsXG4gIGNvaW46ICdhc3NldHMvYXVkaW8vc2Z4X2NvaW5fY2xpbmsud2F2JyxcbiAgZGlzcGF0Y2g6ICdhc3NldHMvYXVkaW8vc2Z4X2NhcnRfZGlzcGF0Y2gud2F2JyxcbiAgZ29uZzogJ2Fzc2V0cy9hdWRpby9zZnhfdW5yZXN0X2dvbmcud2F2JyxcbiAgcHJvbW90aW9uOiAnYXNzZXRzL2F1ZGlvL3NmeF9wcm9tb3Rpb24ud2F2JyxcbiAgcmVsaWVmOiAnYXNzZXRzL2F1ZGlvL3NmeF9yZWxpZWYud2F2JyxcbiAgZG9jazogJ2Fzc2V0cy9hdWRpby9zZnhfY2Vuc29yX2RvY2sud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X3VpX2NsaWNrLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgUWluQXVkaW8ge1xuICBwcml2YXRlIHJlYWRvbmx5IG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdxaW5fcm9hZF9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDU1LFxuICAgIH0pO1xuICB9XG5cbiAgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5tYW5hZ2VyLmxvYWQoVFJBQ0tTKTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgdGhpcy5tYW5hZ2VyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubWFuYWdlci5pc011dGVkKCk7XG4gIH1cblxuICBwbGF5U2VhbCgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnc2VhbCcsIHsgdm9sdW1lOiAwLjcyLCBqaXR0ZXI6IDAuMDYgfSk7XG4gIH1cblxuICBwbGF5Q29pbigpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnY29pbicsIHsgdm9sdW1lOiAwLjYyLCBqaXR0ZXI6IDAuMDggfSk7XG4gIH1cblxuICBwbGF5RGlzcGF0Y2goKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ2Rpc3BhdGNoJywgeyB2b2x1bWU6IDAuNTIsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxuXG4gIHBsYXlHb25nKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdnb25nJywgeyB2b2x1bWU6IDAuNywgbWluR2FwTXM6IDE0MDAgfSk7XG4gIH1cblxuICBwbGF5UHJvbW90aW9uKCk6IHZvaWQge1xuICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KCdwcm9tb3Rpb24nLCB7IHZvbHVtZTogMC43MiwgbWluR2FwTXM6IDQwMCB9KTtcbiAgfVxuXG4gIHBsYXlSZWxpZWYoKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ3JlbGllZicsIHsgdm9sdW1lOiAwLjY1LCBtaW5HYXBNczogMzAwIH0pO1xuICB9XG5cbiAgcGxheUNlbnNvckRvY2soKTogdm9pZCB7XG4gICAgdGhpcy5tYW5hZ2VyLnBsYXlTZngoJ2RvY2snLCB7IHZvbHVtZTogMC43OCwgbWluR2FwTXM6IDQwMCB9KTtcbiAgfVxuXG4gIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeCgnY2xpY2snLCB7IHZvbHVtZTogMC40NSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgZGlzcG9zZSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIuZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBIdWRTbmFwc2hvdCwgUXVvdGFNb2RlLCBTYXZlUmVjb3JkIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSHVkQ2FsbGJhY2tzIHtcbiAgb25TdGFydDogKCkgPT4gdm9pZDtcbiAgb25SZXN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblF1b3RhQ2hhbmdlOiAobW9kZTogUXVvdGFNb2RlKSA9PiB2b2lkO1xuICBvblJlbGllZjogKCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkTGF5ZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxheWVyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHN1bW1hcnlPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktb3ZlcmxheScpITtcblxuICBwcml2YXRlIHJlYWRvbmx5IGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0blJlc3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5SZWxpZWYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlbGllZicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBxdW90YUJ1dHRvbnMgPSBBcnJheS5mcm9tKFxuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcucXVvdGEtYnRuJylcbiAgKTtcblxuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFJhbmsgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJhbmsnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNjb3JlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZEF1ZGl0cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYXVkaXRzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFN0cmV0Y2hlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc3RyZXRjaGVzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZENvbnZveXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvbnZveXMnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3VwcGx5QmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1cHBseS1iYXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaHVkVW5yZXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC11bnJlc3QnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgdW5yZXN0QmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VucmVzdC1iYXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgdW5yZXN0UGxhdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndW5yZXN0LXBsYXRlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHJlbGllZkNvdW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlbGllZi1jb3VudCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBjb250cm9sc0hpbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY29udHJvbHMtaGludCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSB0aXRsZVJlY29yZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1yZWNvcmQnKSE7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBldmVudEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1iYW5uZXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3VtbWFyeUtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWtpY2tlcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBzdW1tYXJ5VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS10aXRsZScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBzdW1tYXJ5RGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWRlc2MnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3VtUmFuayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tcmFuaycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBzdW1TY29yZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tc2NvcmUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgc3VtQ29udm95cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tY29udm95cycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBzdW1TdHJldGNoZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLXN0cmV0Y2hlcycpITtcblxuICBwcml2YXRlIGJhbm5lclRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0U2NyZWVuOiBzdHJpbmcgPSAnJztcblxuICBjb25zdHJ1Y3Rvcihwcml2YXRlIHJlYWRvbmx5IGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uU3RhcnQoKSk7XG4gICAgdGhpcy5idG5SZXN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25SZXN0YXJ0KCkpO1xuICAgIHRoaXMuYnRuUmVsaWVmLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25SZWxpZWYoKSk7XG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYWxsYmFja3Mub25Ub2dnbGVNdXRlKCkpO1xuXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy5xdW90YUJ1dHRvbnMpIHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgbW9kZSA9IGJ0bi5kYXRhc2V0LnF1b3RhIGFzIFF1b3RhTW9kZTtcbiAgICAgICAgaWYgKG1vZGUpIHRoaXMuY2FsbGJhY2tzLm9uUXVvdGFDaGFuZ2UobW9kZSk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBEZXZpY2UtYXdhcmUgY29udHJvbCBoaW50XG4gICAgY29uc3QgaXNDb2Fyc2UgPVxuICAgICAgdHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcgJiZcbiAgICAgIHdpbmRvdy5tYXRjaE1lZGlhPy4oJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcztcbiAgICBpZiAoaXNDb2Fyc2UpIHtcbiAgICAgIHRoaXMuY29udHJvbHNIaW50LnRleHRDb250ZW50ID1cbiAgICAgICAgJ1RhcCBIaWdod2F5IHRvIFdhbGsgXHUwMEI3IFRhcCBCb3R0bGVuZWNrcyB0byBTdGFtcCBTZWFsIFx1MDBCNyBBZGp1c3QgUXVvdGEgQmVsb3cnO1xuICAgIH1cbiAgfVxuXG4gIHNldFJlYWR5KHJlY29yZDogU2F2ZVJlY29yZCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gJ0JlZ2luIEluc3BlY3Rpb24nO1xuICAgIGlmIChyZWNvcmQuYmVzdFNjb3JlID4gMCkge1xuICAgICAgdGhpcy50aXRsZVJlY29yZC50ZXh0Q29udGVudCA9IGBCZXN0IFJlY29yZDogJHtyZWNvcmQuYmVzdFJhbmt9ICgke3JlY29yZC5iZXN0U2NvcmV9IHB0cykgXHUwMEI3IFN1cHBseSAxOCBjb252b3lzIHRvIHdpbmA7XG4gICAgfVxuICB9XG5cbiAgc2hvd0Jhbm5lcih0ZXh0OiBzdHJpbmcsIHRvbmU6ICdjcmltc29uJyB8ICdnb2xkJyA9ICdjcmltc29uJywgZHVyYXRpb25NcyA9IDI2MDApOiB2b2lkIHtcbiAgICB0aGlzLmV2ZW50QmFubmVyLnRleHRDb250ZW50ID0gdGV4dDtcbiAgICB0aGlzLmV2ZW50QmFubmVyLmNsYXNzTGlzdC50b2dnbGUoJ2dvbGQnLCB0b25lID09PSAnZ29sZCcpO1xuICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIGlmICh0aGlzLmJhbm5lclRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuYmFubmVyVGltZXIpO1xuICAgIH1cbiAgICB0aGlzLmJhbm5lclRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmJhbm5lclRpbWVyID0gbnVsbDtcbiAgICB9LCBkdXJhdGlvbk1zKTtcbiAgfVxuXG4gIHVwZGF0ZShzbmFwOiBIdWRTbmFwc2hvdCk6IHZvaWQge1xuICAgIGlmIChzbmFwLnNjcmVlbiAhPT0gdGhpcy5sYXN0U2NyZWVuKSB7XG4gICAgICB0aGlzLmxhc3RTY3JlZW4gPSBzbmFwLnNjcmVlbjtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICAgIHRoaXMuaHVkTGF5ZXIuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc25hcC5zY3JlZW4gIT09ICdwbGF5aW5nJyk7XG4gICAgICB0aGlzLnN1bW1hcnlPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHNuYXAuc2NyZWVuICE9PSAnZ2FtZW92ZXInKTtcblxuICAgICAgaWYgKHNuYXAuc2NyZWVuID09PSAnZ2FtZW92ZXInKSB7XG4gICAgICAgIHRoaXMuc3VtbWFyeUtpY2tlci50ZXh0Q29udGVudCA9IHNuYXAudmljdG9yeVxuICAgICAgICAgID8gJ0ltcGVyaWFsIFVuaWZpY2F0aW9uIFRyaXVtcGgnXG4gICAgICAgICAgOiAnSW1wZXJpYWwgQ2Vuc29yIERpc21pc3NhbCc7XG4gICAgICAgIHRoaXMuc3VtbWFyeVRpdGxlLnRleHRDb250ZW50ID0gc25hcC52aWN0b3J5XG4gICAgICAgICAgPyAnTm9ydGhlcm4gV2FsbCBTdXBwbGllZCEnXG4gICAgICAgICAgOiAnUmV2b2x0IEhhbHRlZCB0aGUgUm9hZCc7XG4gICAgICAgIHRoaXMuc3VtbWFyeURlc2MudGV4dENvbnRlbnQgPSBzbmFwLnZpY3RvcnlcbiAgICAgICAgICA/ICdVbmlmb3JtIFFpbiBheGxlcywgQmFubGlhbmcgY29pbnMsIGFuZCBTbWFsbCBTZWFsIGRlY3JlZXMgbm93IGJpbmQgdGhlIGVtcGlyZSBmcm9tIFhpYW55YW5nIHRvIHRoZSBOb3J0aGVybiBXYWxsLidcbiAgICAgICAgICA6ICdDb25zY3JpcHRlZCBsYWJvcmVycyByZXZvbHRlZCB1bmRlciBoYXJzaCBxdW90YXMgYW5kIEltcGVyaWFsIENlbnNvcnMgcmV2b2tlZCB5b3VyIHNlYWwuIEJhbGFuY2UgTGVnYWxpc3Qgc3BlZWQgd2l0aCByZWxpZWYgbmV4dCB0aW1lLic7XG4gICAgICAgIHRoaXMuc3VtUmFuay50ZXh0Q29udGVudCA9IHNuYXAucmFuaztcbiAgICAgICAgdGhpcy5zdW1TY29yZS50ZXh0Q29udGVudCA9IGAke3NuYXAuc2NvcmV9YDtcbiAgICAgICAgdGhpcy5zdW1Db252b3lzLnRleHRDb250ZW50ID0gYCR7c25hcC5jb252b3lzRGVsaXZlcmVkfSAvICR7c25hcC5jb252b3lzR29hbH1gO1xuICAgICAgICB0aGlzLnN1bVN0cmV0Y2hlcy50ZXh0Q29udGVudCA9IGAke3NuYXAuc3RyZXRjaGVzQ29tcGxldGVkfSAvICR7c25hcC5zdHJldGNoZXNUb3RhbH1gO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuaHVkUmFuay50ZXh0Q29udGVudCA9IHNuYXAucmFuaztcbiAgICB0aGlzLmh1ZFNjb3JlLnRleHRDb250ZW50ID0gYCR7c25hcC5zY29yZX1gO1xuICAgIHRoaXMuaHVkQXVkaXRzLnRleHRDb250ZW50ID0gYEF1ZGl0czogJHtzbmFwLmF1ZGl0c30vJHtzbmFwLm1heEF1ZGl0c31gO1xuICAgIHRoaXMuaHVkU3RyZXRjaGVzLnRleHRDb250ZW50ID0gYFJvYWRzICR7c25hcC5zdHJldGNoZXNDb21wbGV0ZWR9LyR7c25hcC5zdHJldGNoZXNUb3RhbH1gO1xuICAgIHRoaXMuaHVkQ29udm95cy50ZXh0Q29udGVudCA9IGAke3NuYXAuY29udm95c0RlbGl2ZXJlZH0gLyAke3NuYXAuY29udm95c0dvYWx9IENvbnZveXNgO1xuXG4gICAgY29uc3Qgc3VwcGx5UGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKChzbmFwLmNvbnZveXNEZWxpdmVyZWQgLyBzbmFwLmNvbnZveXNHb2FsKSAqIDEwMCkpO1xuICAgIHRoaXMuc3VwcGx5QmFyLnN0eWxlLndpZHRoID0gYCR7c3VwcGx5UGN0fSVgO1xuXG4gICAgY29uc3QgdW5yZXN0Um91bmRlZCA9IE1hdGgucm91bmQoc25hcC51bnJlc3QpO1xuICAgIHRoaXMuaHVkVW5yZXN0LnRleHRDb250ZW50ID0gYCR7dW5yZXN0Um91bmRlZH0lYDtcbiAgICB0aGlzLnVucmVzdEJhci5zdHlsZS53aWR0aCA9IGAke01hdGgubWluKDEwMCwgTWF0aC5tYXgoMCwgdW5yZXN0Um91bmRlZCkpfSVgO1xuICAgIHRoaXMudW5yZXN0QmFyLmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCB1bnJlc3RSb3VuZGVkID49IDYwICYmIHVucmVzdFJvdW5kZWQgPCA4NSk7XG4gICAgdGhpcy51bnJlc3RCYXIuY2xhc3NMaXN0LnRvZ2dsZSgnY3JpdCcsIHVucmVzdFJvdW5kZWQgPj0gODUpO1xuICAgIHRoaXMudW5yZXN0UGxhdGUuY2xhc3NMaXN0LnRvZ2dsZSgnY3JpdGljYWwnLCB1bnJlc3RSb3VuZGVkID49IDgwKTtcblxuICAgIGZvciAoY29uc3QgYnRuIG9mIHRoaXMucXVvdGFCdXR0b25zKSB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYnRuLmRhdGFzZXQucXVvdGEgPT09IHNuYXAucXVvdGEpO1xuICAgIH1cblxuICAgIHRoaXMucmVsaWVmQ291bnQudGV4dENvbnRlbnQgPSBgJHtzbmFwLnJlbGllZkNoYXJnZXN9YDtcbiAgICB0aGlzLmJ0blJlbGllZi5kaXNhYmxlZCA9IHNuYXAucmVsaWVmQ2hhcmdlcyA8PSAwIHx8IHVucmVzdFJvdW5kZWQgPD0gNTtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBzbmFwLm11dGVkID8gJ1x1MjcxNScgOiAnXHUyNjZBJztcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7XG4gIENPTlZPWVNfR09BTCxcbiAgQ1JPU1NfUk9BRFMsXG4gIGdldFJhbmtGb3JTY29yZSxcbiAgTUFYX0FVRElUUyxcbiAgUVVPVEFfQ09ORklHUyxcbiAgUk9BRF9OT0RFUyxcbiAgUk9BRF9TVFJFVENIRVMsXG4gIHNhbXBsZVBvbHlsaW5lLFxuICBXT1JMRF9ILFxuICBXT1JMRF9XLFxufSBmcm9tICcuLi9tYXBEYXRhJztcbmltcG9ydCB0eXBlIHtcbiAgQm90dGxlbmVja0tpbmQsXG4gIEh1ZFNuYXBzaG90LFxuICBRdW90YU1vZGUsXG4gIFJvYWRTdHJldGNoRGVmLFxuICBTY3JlZW5TdGF0ZSxcbiAgVmVjMixcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHR5cGUgeyBRaW5BdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcblxuaW50ZXJmYWNlIEFuaW1NZXRhIHtcbiAgb3JpZ2luPzogW251bWJlciwgbnVtYmVyXTtcbiAgY3ljbGVTZWNvbmRzPzogbnVtYmVyO1xuICBzdHJpZGVIZWlnaHRzPzogbnVtYmVyO1xuICBkdXJhdGlvblNlY29uZHM/OiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBTdHJldGNoUnVudGltZSB7XG4gIGRlZjogUm9hZFN0cmV0Y2hEZWY7XG4gIGNvbnZlcnNpb25zOiBudW1iZXI7XG4gIGNvbXBsZXRlZDogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEJvdHRsZW5lY2tPYmoge1xuICBpZDogbnVtYmVyO1xuICBraW5kOiBCb3R0bGVuZWNrS2luZDtcbiAgc3RyZXRjaEluZGV4OiBudW1iZXI7XG4gIHQ6IG51bWJlcjtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGFnZTogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgYmFkZ2VCZzogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgYmFkZ2VUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgY29udmVydGluZzogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIENvbnZveU9iaiB7XG4gIGlkOiBudW1iZXI7XG4gIHBhdGg6IFZlYzJbXTtcbiAgdDogbnVtYmVyO1xuICBzcGVlZDogbnVtYmVyO1xuICBnYXJyaXNvbklkOiBzdHJpbmc7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBkdXN0VGltZXI6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENlbnNvck9iaiB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSB8IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzcGVlZDogbnVtYmVyO1xuICBsZWF2aW5nOiBib29sZWFuO1xuICBleGl0VGFyZ2V0OiBWZWMyO1xuICBkb2NrQXBwbGllZDogYm9vbGVhbjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBHYW1lU2NlbmVCcmlkZ2Uge1xuICBhdWRpbzogUWluQXVkaW87XG4gIG9uSHVkVXBkYXRlOiAoc25hcDogSHVkU25hcHNob3QpID0+IHZvaWQ7XG4gIG9uQmFubmVyOiAodGV4dDogc3RyaW5nLCB0b25lPzogJ2NyaW1zb24nIHwgJ2dvbGQnLCBkdXJhdGlvbk1zPzogbnVtYmVyKSA9PiB2b2lkO1xuICBvblNjZW5lUmVhZHk6ICgpID0+IHZvaWQ7XG4gIG9uR2FtZU92ZXI6ICh2aWN0b3J5OiBib29sZWFuLCBzY29yZTogbnVtYmVyLCByYW5rOiBzdHJpbmcpID0+IHZvaWQ7XG59XG5cbmNvbnN0IElOU1BFQ1RPUl9CQVNFX1NQRUVEID0gMjQ1O1xuY29uc3QgSU5URVJBQ1RfUkFESVVTID0gOTY7XG5cbmV4cG9ydCBjbGFzcyBHYW1lU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGJyaWRnZSE6IEdhbWVTY2VuZUJyaWRnZTtcblxuICAvLyBTY3JlZW4gJiBzaW11bGF0aW9uIHN0YXRlXG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlblN0YXRlID0gJ3RpdGxlJztcbiAgcHVibGljIHNjb3JlID0gMDtcbiAgcHVibGljIHJhbmsgPSBnZXRSYW5rRm9yU2NvcmUoMCk7XG4gIHB1YmxpYyBjb252b3lzRGVsaXZlcmVkID0gMDtcbiAgcHVibGljIHVucmVzdCA9IDE1O1xuICBwdWJsaWMgYXVkaXRzID0gMDtcbiAgcHVibGljIHF1b3RhOiBRdW90YU1vZGUgPSAnc3RhbmRhcmQnO1xuICBwdWJsaWMgcmVsaWVmQ2hhcmdlcyA9IDE7XG4gIHB1YmxpYyB2aWN0b3J5ID0gZmFsc2U7XG4gIHB1YmxpYyBzdGFuZGFyZGl6ZWRDb3VudCA9IDA7XG5cbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBlbGFwc2VkVGltZSA9IDA7XG4gIHByaXZhdGUgc3Bhd25UaW1lciA9IDA7XG4gIHByaXZhdGUgbmV4dEVudGl0eUlkID0gMTtcbiAgcHJpdmF0ZSBsYXN0VW5yZXN0V2FybkF0ID0gLTEwO1xuICBwcml2YXRlIGdvbmdDb29sZG93biA9IDA7XG5cbiAgLy8gV29ybGQgZGlzcGxheSBvYmplY3RzXG4gIHByaXZhdGUgbWFwQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcm9hZEdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZ4R3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZ2Fycmlzb25TcHJpdGVzID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBnYXJyaXNvbkJlYWNvbnMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLkFyYz4oKTtcbiAgcHJpdmF0ZSBzdHJldGNoUHJvZ3Jlc3NMYWJlbHMgPSBuZXcgTWFwPHN0cmluZywgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+KCk7XG5cbiAgLy8gUGxheWVyIGluc3BlY3RvclxuICBwcml2YXRlIGluc3BlY3RvciE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgaW5zcGVjdG9yU2hhZG93ITogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG4gIHByaXZhdGUgdGFyZ2V0UmluZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHByaXZhdGUgcHJvbXB0UGlsbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgcHJvbXB0VGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHBsYXllclggPSA4MDA7XG4gIHByaXZhdGUgcGxheWVyWSA9IDQ5MjtcbiAgcHJpdmF0ZSBwbGF5ZXJIZWFkaW5nID0gLU1hdGguUEkgLyAyO1xuICBwcml2YXRlIG1vdmVUYXJnZXQ6IFZlYzIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBxdWV1ZWRCb3R0bGVuZWNrSWQ6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHN0YW1wTG9ja1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBjdXJyZW50QW5pbSA9ICcnO1xuICBwcml2YXRlIHdheXBvaW50TWFya2VyITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcblxuICAvLyBFbnRpdGllc1xuICBwcml2YXRlIHN0cmV0Y2hlczogU3RyZXRjaFJ1bnRpbWVbXSA9IFtdO1xuICBwcml2YXRlIGJvdHRsZW5lY2tzOiBCb3R0bGVuZWNrT2JqW10gPSBbXTtcbiAgcHJpdmF0ZSBjb252b3lzOiBDb252b3lPYmpbXSA9IFtdO1xuICBwcml2YXRlIGNlbnNvcjogQ2Vuc29yT2JqIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gQW5pbWF0aW9uIGF2YWlsYWJpbGl0eSBmbGFnc1xuICBwcml2YXRlIGFuaW1zUmVhZHkgPSB7XG4gICAgaW5zcGVjdG9yX2lkbGU6IGZhbHNlLFxuICAgIGluc3BlY3Rvcl93YWxrOiBmYWxzZSxcbiAgICBpbnNwZWN0b3Jfc3RhbXA6IGZhbHNlLFxuICAgIGNlbnNvcl93YWxrOiBmYWxzZSxcbiAgfTtcbiAgcHJpdmF0ZSBhbmltTWV0YTogUmVjb3JkPHN0cmluZywgQW5pbU1ldGE+ID0ge307XG5cbiAgLy8gSW5wdXRcbiAgcHJpdmF0ZSBjdXJzb3JzITogUGhhc2VyLlR5cGVzLklucHV0LktleWJvYXJkLkN1cnNvcktleXM7XG4gIHByaXZhdGUga2V5cyE6IHtcbiAgICBXOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgUzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBEOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIFNQQUNFOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEU6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgUjogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBNOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIE9ORTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBUV086IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgVEhSRUU6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIH07XG4gIHByaXZhdGUgcHJldkdhbWVwYWRBID0gZmFsc2U7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcj86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0dhbWVTY2VuZScgfSk7XG4gIH1cblxuICBzZXRCcmlkZ2UoYnJpZGdlOiBHYW1lU2NlbmVCcmlkZ2UpOiB2b2lkIHtcbiAgICB0aGlzLmJyaWRnZSA9IGJyaWRnZTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYXBfdGVycmFpbicsICdhc3NldHMvYmFja2dyb3VuZHMvbWFwX3RlcnJhaW4ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdpbnNwZWN0b3Jfc3RhdGljJywgJ2Fzc2V0cy9zcHJpdGVzL2luc3BlY3Rvci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhcnRfdW5zdGQnLCAnYXNzZXRzL3Nwcml0ZXMvY2FydF91bnN0ZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NhcnRfc3RkJywgJ2Fzc2V0cy9zcHJpdGVzL2NhcnRfc3RkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2hlc3RfdW5zdGQnLCAnYXNzZXRzL3Nwcml0ZXMvY2hlc3RfdW5zdGQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkZWNyZWVfdW5zdGQnLCAnYXNzZXRzL3Nwcml0ZXMvZGVjcmVlX3Vuc3RkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ2Fycmlzb24nLCAnYXNzZXRzL3Nwcml0ZXMvZ2Fycmlzb24ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjZW5zb3Jfc3RhdGljJywgJ2Fzc2V0cy9zcHJpdGVzL2NlbnNvci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Jyb256ZV9zZWFsJywgJ2Fzc2V0cy9zcHJpdGVzL2Jyb256ZV9zZWFsLnBuZycpO1xuXG4gICAgLy8gTG9hZCB2aWRlby1nZW5lcmF0ZWQgYW5pbWF0aW9uIHBhY2tzIChncmFjZWZ1bGx5IGlnbm9yZWQgaWYgdW5hdmFpbGFibGUpXG4gICAgdGhpcy5sb2FkLnBhY2soJ2luc3BlY3Rvcl9pZGxlX3BhY2snLCAnYXNzZXRzL2luc3BlY3Rvcl9pZGxlL3BhY2suanNvbicpO1xuICAgIHRoaXMubG9hZC5wYWNrKCdpbnNwZWN0b3Jfd2Fsa19wYWNrJywgJ2Fzc2V0cy9pbnNwZWN0b3Jfd2Fsay9wYWNrLmpzb24nKTtcbiAgICB0aGlzLmxvYWQucGFjaygnaW5zcGVjdG9yX3N0YW1wX3BhY2snLCAnYXNzZXRzL2luc3BlY3Rvcl9zdGFtcC9wYWNrLmpzb24nKTtcbiAgICB0aGlzLmxvYWQucGFjaygnY2Vuc29yX3dhbGtfcGFjaycsICdhc3NldHMvY2Vuc29yX3dhbGsvcGFjay5qc29uJyk7XG5cbiAgICB0aGlzLmxvYWQub24oJ2xvYWRlcnJvcicsICgpID0+IHtcbiAgICAgIC8vIE9wdGlvbmFsIGFuaW1hdGlvbiBwYWNrIGZhbGxiYWNrIGhhbmRsZWQgY2xlYW5seSBpbiBjcmVhdGUoKVxuICAgIH0pO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIC8vIFJlc2V0IHNpbmdsZXRvbiBzdGF0ZSBvbiByZXN0YXJ0XG4gICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuICAgIHRoaXMuc2NvcmUgPSAwO1xuICAgIHRoaXMucmFuayA9IGdldFJhbmtGb3JTY29yZSgwKTtcbiAgICB0aGlzLmNvbnZveXNEZWxpdmVyZWQgPSAwO1xuICAgIHRoaXMudW5yZXN0ID0gMTU7XG4gICAgdGhpcy5hdWRpdHMgPSAwO1xuICAgIHRoaXMucXVvdGEgPSAnc3RhbmRhcmQnO1xuICAgIHRoaXMucmVsaWVmQ2hhcmdlcyA9IDE7XG4gICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgdGhpcy5zdGFuZGFyZGl6ZWRDb3VudCA9IDA7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLmVsYXBzZWRUaW1lID0gMDtcbiAgICB0aGlzLnNwYXduVGltZXIgPSAxLjI7XG4gICAgdGhpcy5uZXh0RW50aXR5SWQgPSAxO1xuICAgIHRoaXMubGFzdFVucmVzdFdhcm5BdCA9IC0xMDtcbiAgICB0aGlzLmdvbmdDb29sZG93biA9IDA7XG4gICAgdGhpcy5wbGF5ZXJYID0gODAwO1xuICAgIHRoaXMucGxheWVyWSA9IDQ5MjtcbiAgICB0aGlzLnBsYXllckhlYWRpbmcgPSAtTWF0aC5QSSAvIDI7XG4gICAgdGhpcy5tb3ZlVGFyZ2V0ID0gbnVsbDtcbiAgICB0aGlzLnF1ZXVlZEJvdHRsZW5lY2tJZCA9IG51bGw7XG4gICAgdGhpcy5zdGFtcExvY2tUaW1lciA9IDA7XG4gICAgdGhpcy5jdXJyZW50QW5pbSA9ICcnO1xuICAgIHRoaXMuYm90dGxlbmVja3MgPSBbXTtcbiAgICB0aGlzLmNvbnZveXMgPSBbXTtcbiAgICB0aGlzLmNlbnNvciA9IG51bGw7XG4gICAgdGhpcy5nYXJyaXNvblNwcml0ZXMuY2xlYXIoKTtcbiAgICB0aGlzLmdhcnJpc29uQmVhY29ucy5jbGVhcigpO1xuICAgIHRoaXMuc3RyZXRjaFByb2dyZXNzTGFiZWxzLmNsZWFyKCk7XG5cbiAgICB0aGlzLnN0cmV0Y2hlcyA9IFJPQURfU1RSRVRDSEVTLm1hcCgoZGVmKSA9PiAoe1xuICAgICAgZGVmLFxuICAgICAgY29udmVyc2lvbnM6IDAsXG4gICAgICBjb21wbGV0ZWQ6IGZhbHNlLFxuICAgIH0pKTtcblxuICAgIHRoaXMuaW5zcGVjdEFuaW1hdGlvbnMoKTtcblxuICAgIC8vIEJhY2tncm91bmQgaGlzdG9yaWNhbCBwYXJjaG1lbnQgbWFwXG4gICAgdGhpcy5tYXBCZyA9IHRoaXMuYWRkLmltYWdlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgJ21hcF90ZXJyYWluJyk7XG4gICAgdGhpcy5tYXBCZy5zZXREaXNwbGF5U2l6ZShXT1JMRF9XLCBXT1JMRF9IKTtcbiAgICB0aGlzLm1hcEJnLnNldERlcHRoKDApO1xuXG4gICAgLy8gU3VidGxlIHdhcm0gcGFwZXIgdmlnbmV0dGUgYm9yZGVyXG4gICAgY29uc3QgYm9yZGVyR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxKTtcbiAgICBib3JkZXJHZngubGluZVN0eWxlKDEyLCAweDVjMTIxMiwgMC43Mik7XG4gICAgYm9yZGVyR2Z4LnN0cm9rZVJlY3QoMTAsIDEwLCBXT1JMRF9XIC0gMjAsIFdPUkxEX0ggLSAyMCk7XG4gICAgYm9yZGVyR2Z4LmxpbmVTdHlsZSgzLCAweGM4OWQ1NCwgMC44NSk7XG4gICAgYm9yZGVyR2Z4LnN0cm9rZVJlY3QoMjAsIDIwLCBXT1JMRF9XIC0gNDAsIFdPUkxEX0ggLSA0MCk7XG5cbiAgICAvLyBEeW5hbWljIHJvYWQgbmV0d29yayBncmFwaGljc1xuICAgIHRoaXMucm9hZEdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcbiAgICB0aGlzLmZ4R3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDEyKTtcblxuICAgIHRoaXMuZHJhd05vcnRoZXJuV2FsbCgpO1xuICAgIHRoaXMuZHJhd0NvbXBhc3NSb3NlKCk7XG4gICAgdGhpcy5yZWRyYXdSb2FkcygpO1xuICAgIHRoaXMuY3JlYXRlTm9kZXNBbmRHYXJyaXNvbnMoKTtcblxuICAgIC8vIFdheXBvaW50IHJpcHBsZSBtYXJrZXJcbiAgICB0aGlzLndheXBvaW50TWFya2VyID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUodGhpcy5wbGF5ZXJYLCB0aGlzLnBsYXllclksIDE2LCAweGM4OWQ1NCwgMClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgzLCAweGM4OWQ1NCwgMC45KVxuICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gUHJveGltaXR5IGJyb256ZSB0YXJnZXQgaGlnaGxpZ2h0IHJpbmdcbiAgICB0aGlzLnRhcmdldFJpbmcgPSB0aGlzLmFkZFxuICAgICAgLmNpcmNsZSgwLCAwLCAzOCwgMHhjODlkNTQsIDAuMTQpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhlNWMxN2IsIDAuOTUpXG4gICAgICAuc2V0RGVwdGgoMTUpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBJbnNwZWN0b3Igc2hhZG93ICsgc3ByaXRlXG4gICAgdGhpcy5pbnNwZWN0b3JTaGFkb3cgPSB0aGlzLmFkZFxuICAgICAgLmVsbGlwc2UodGhpcy5wbGF5ZXJYLCB0aGlzLnBsYXllclkgKyAxMiwgNDIsIDIyLCAweDFhMTQwZSwgMC4zMilcbiAgICAgIC5zZXREZXB0aCgxOSk7XG5cbiAgICBjb25zdCBzdGFydFRleCA9IHRoaXMuYW5pbXNSZWFkeS5pbnNwZWN0b3JfaWRsZVxuICAgICAgPyAnaW5zcGVjdG9yX2lkbGVfX2YwMDAnXG4gICAgICA6ICdpbnNwZWN0b3Jfc3RhdGljJztcbiAgICB0aGlzLmluc3BlY3RvciA9IHRoaXMuYWRkLnNwcml0ZSh0aGlzLnBsYXllclgsIHRoaXMucGxheWVyWSwgc3RhcnRUZXgpLnNldERlcHRoKDIwKTtcbiAgICBpZiAoIXRoaXMuYW5pbXNSZWFkeS5pbnNwZWN0b3JfaWRsZSkge1xuICAgICAgdGhpcy5pbnNwZWN0b3Iuc2V0U2NhbGUoNjggLyAyNTYpO1xuICAgIH1cbiAgICB0aGlzLnBsYXlJbnNwZWN0b3JBbmltKCdpbnNwZWN0b3JfaWRsZScpO1xuXG4gICAgLy8gRmxvYXRpbmcgaW4td29ybGQgYWN0aW9uIHByb21wdCBwaWxsXG4gICAgdGhpcy5wcm9tcHRQaWxsID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDM1KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBjb25zdCBwaWxsQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCAxMTgsIDI0LCAweDIyMWIxNSwgMC44OClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSgxLjUsIDB4Yzg5ZDU0LCAwLjk1KTtcbiAgICB0aGlzLnByb21wdFRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1NQQUNFIFx1MDBCNyBTRUFMJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI0YzRThEMicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMucHJvbXB0UGlsbC5hZGQoW3BpbGxCZywgdGhpcy5wcm9tcHRUZXh0XSk7XG5cbiAgICAvLyBTZWVkIGluaXRpYWwgbGl2ZWx5IG1hcCBzdGF0ZSAodmlzaWJsZSBiZWhpbmQgdGhlIHRpdGxlIG92ZXJsYXkhKVxuICAgIHRoaXMuc3Bhd25Jbml0aWFsQm90dGxlbmVja3MoKTtcblxuICAgIC8vIElucHV0IHNldHVwXG4gICAgdGhpcy5zZXR1cElucHV0KCk7XG5cbiAgICAvLyBSZXNwb25zaXZlIGNhbWVyYSBmcmFtaW5nXG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Qm91bmRzKDAsIDAsIFdPUkxEX1csIFdPUkxEX0gpO1xuICAgIHRoaXMubGF5b3V0Vmlld3BvcnQodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFZpZXdwb3J0KGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5yZXNpemVIYW5kbGVyKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICAgIHRoaXMucmVzaXplSGFuZGxlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMucHVzaEh1ZCgpO1xuICAgIHRoaXMuYnJpZGdlPy5vblNjZW5lUmVhZHkoKTtcbiAgfVxuXG4gIHByaXZhdGUgaW5zcGVjdEFuaW1hdGlvbnMoKTogdm9pZCB7XG4gICAgY29uc3Qga2V5cyA9IFtcbiAgICAgICdpbnNwZWN0b3JfaWRsZScsXG4gICAgICAnaW5zcGVjdG9yX3dhbGsnLFxuICAgICAgJ2luc3BlY3Rvcl9zdGFtcCcsXG4gICAgICAnY2Vuc29yX3dhbGsnLFxuICAgIF0gYXMgY29uc3Q7XG4gICAgZm9yIChjb25zdCBrIG9mIGtleXMpIHtcbiAgICAgIGNvbnN0IGV4aXN0cyA9IHRoaXMuYW5pbXMuZXhpc3RzKGspO1xuICAgICAgdGhpcy5hbmltc1JlYWR5W2tdID0gZXhpc3RzO1xuICAgICAgY29uc3QgbWV0YSA9IHRoaXMuY2FjaGUuanNvbi5nZXQoYCR7a31fX2FuaW1zYCkgYXMgQW5pbU1ldGEgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAobWV0YSkge1xuICAgICAgICB0aGlzLmFuaW1NZXRhW2tdID0gbWV0YTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBsYXlJbnNwZWN0b3JBbmltKFxuICAgIGFuaW1LZXk6ICdpbnNwZWN0b3JfaWRsZScgfCAnaW5zcGVjdG9yX3dhbGsnIHwgJ2luc3BlY3Rvcl9zdGFtcCcsXG4gICAgc3BlZWRSYXRlID0gMVxuICApOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYW5pbXNSZWFkeVthbmltS2V5XSkge1xuICAgICAgdGhpcy5pbnNwZWN0b3Iuc2V0T3JpZ2luKDAuNSwgMC41KTtcbiAgICAgIHRoaXMuaW5zcGVjdG9yLnNldFNjYWxlKDY4IC8gMjU2KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMuY3VycmVudEFuaW0gIT09IGFuaW1LZXkpIHtcbiAgICAgIHRoaXMuY3VycmVudEFuaW0gPSBhbmltS2V5O1xuICAgICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGFbYW5pbUtleV07XG4gICAgICBjb25zdCBveCA9IG1ldGE/Lm9yaWdpbj8uWzBdID8/IDAuNTtcbiAgICAgIGNvbnN0IG95ID0gbWV0YT8ub3JpZ2luPy5bMV0gPz8gMC41O1xuICAgICAgdGhpcy5pbnNwZWN0b3Iuc2V0T3JpZ2luKG94LCBveSk7XG4gICAgICB0aGlzLmluc3BlY3Rvci5zZXRTY2FsZSgxKTtcbiAgICAgIHRoaXMuaW5zcGVjdG9yLnBsYXkoYW5pbUtleSwgdHJ1ZSk7XG4gICAgfVxuICAgIHRoaXMuaW5zcGVjdG9yLmFuaW1zLnRpbWVTY2FsZSA9XG4gICAgICBhbmltS2V5ID09PSAnaW5zcGVjdG9yX3dhbGsnID8gUGhhc2VyLk1hdGguQ2xhbXAoc3BlZWRSYXRlLCAwLjY1LCAxLjkpIDogMTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd05vcnRoZXJuV2FsbCgpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcbiAgICAvLyBTdG9uZSByYW1wYXJ0IGxpbmUgY29ubmVjdGluZyB0aGUgdGhyZWUgTm9ydGhlcm4gV2FsbCBHYXJyaXNvbnNcbiAgICBnLmxpbmVTdHlsZSgyMiwgMHgyYzMyM2EsIDAuOTIpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oNDAsIDE0Nik7XG4gICAgZy5saW5lVG8oMzQwLCAxNDIpO1xuICAgIGcubGluZVRvKDgwMCwgMTMyKTtcbiAgICBnLmxpbmVUbygxMjYwLCAxNDIpO1xuICAgIGcubGluZVRvKDE1NjAsIDE0Nik7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICBnLmxpbmVTdHlsZSgxNCwgMHg1YzY2NzIsIDAuOTUpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oNDAsIDE0Nik7XG4gICAgZy5saW5lVG8oMzQwLCAxNDIpO1xuICAgIGcubGluZVRvKDgwMCwgMTMyKTtcbiAgICBnLmxpbmVUbygxMjYwLCAxNDIpO1xuICAgIGcubGluZVRvKDE1NjAsIDE0Nik7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBDcmVuZWxsYXRpb25zIGFsb25nIHRoZSB3YWxsXG4gICAgZy5maWxsU3R5bGUoMHg3Yzg3OTQsIDAuOSk7XG4gICAgZm9yIChsZXQgeCA9IDYwOyB4IDw9IDE1NDA7IHggKz0gMjYpIHtcbiAgICAgIGNvbnN0IHQgPSB4IC8gV09STERfVztcbiAgICAgIGNvbnN0IHkgPSAxNDYgLSBNYXRoLnNpbih0ICogTWF0aC5QSSkgKiAxNDtcbiAgICAgIGcuZmlsbFJlY3QoeCAtIDYsIHkgLSAxMCwgMTIsIDYpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0NvbXBhc3NSb3NlKCk6IHZvaWQge1xuICAgIGNvbnN0IGN4ID0gMTEyO1xuICAgIGNvbnN0IGN5ID0gNzk4O1xuICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgIGcubGluZVN0eWxlKDIsIDB4OGM2YTJlLCAwLjcyKTtcbiAgICBnLnN0cm9rZUNpcmNsZShjeCwgY3ksIDM4KTtcbiAgICBnLnN0cm9rZUNpcmNsZShjeCwgY3ksIDMyKTtcblxuICAgIC8vIDQgY2FyZGluYWwgcG9pbnRzXG4gICAgY29uc3QgcHRzID0gW1xuICAgICAgeyBkeDogMCwgZHk6IC00NiwgY29sb3I6IDB4OGIxZTFlIH0sXG4gICAgICB7IGR4OiA0MiwgZHk6IDAsIGNvbG9yOiAweDRiM2UzMSB9LFxuICAgICAgeyBkeDogMCwgZHk6IDQyLCBjb2xvcjogMHg0YjNlMzEgfSxcbiAgICAgIHsgZHg6IC00MiwgZHk6IDAsIGNvbG9yOiAweDRiM2UzMSB9LFxuICAgIF07XG4gICAgZm9yIChjb25zdCBwIG9mIHB0cykge1xuICAgICAgZy5maWxsU3R5bGUocC5jb2xvciwgMC44NSk7XG4gICAgICBjb25zdCBweCA9IC1wLmR5ICogMC4yO1xuICAgICAgY29uc3QgcHkgPSBwLmR4ICogMC4yO1xuICAgICAgZy5maWxsVHJpYW5nbGUoY3ggKyBwLmR4LCBjeSArIHAuZHksIGN4ICsgcHgsIGN5ICsgcHksIGN4IC0gcHgsIGN5IC0gcHkpO1xuICAgIH1cbiAgICBnLmZpbGxTdHlsZSgweGM4OWQ1NCwgMSk7XG4gICAgZy5maWxsQ2lyY2xlKGN4LCBjeSwgNSk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIGN5IC0gNTYsICdOJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzhCMUUxRScsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNCk7XG4gIH1cblxuICBwcml2YXRlIHJlZHJhd1JvYWRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGcgPSB0aGlzLnJvYWRHcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICAvLyAxLiBDcm9zcy1yb2FkcyAoc2Vjb25kYXJ5IHNsYXRlIGNhdXNld2F5cylcbiAgICBmb3IgKGNvbnN0IHBvbHkgb2YgQ1JPU1NfUk9BRFMpIHtcbiAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUoZywgcG9seSwgMzAsIDB4MmMyNjIwLCAwLjU1KTtcbiAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUoZywgcG9seSwgMjQsIDB4NmY2ODVjLCAwLjc4KTtcbiAgICAgIHRoaXMuc3Ryb2tlRGFzaGVkQ2VudGVyKGcsIHBvbHksIDB4ZDhjOGE4LCAwLjM1KTtcbiAgICB9XG5cbiAgICAvLyAyLiBNYWluIEltcGVyaWFsIEhpZ2h3YXkgU3RyZXRjaGVzXG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc3RyZXRjaGVzKSB7XG4gICAgICBjb25zdCBwdHMgPSBzLmRlZi5wb2ludHM7XG4gICAgICBpZiAocy5jb21wbGV0ZWQpIHtcbiAgICAgICAgLy8gUHJpc3RpbmUgU3RhbmRhcmRpemVkIFFpbiBTbGF0ZS1TdG9uZSBIaWdod2F5IHdpdGggYnJvbnplIGN1cmJpbmchXG4gICAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUoZywgcHRzLCA0NCwgMHhjODlkNTQsIDAuOTIpO1xuICAgICAgICB0aGlzLnN0cm9rZVBvbHlsaW5lKGcsIHB0cywgMzgsIDB4MmEzMDM4LCAwLjk1KTtcbiAgICAgICAgdGhpcy5zdHJva2VQb2x5bGluZShnLCBwdHMsIDMyLCAweDQ5NTM1ZiwgMC45OCk7XG4gICAgICAgIC8vIFBhcmFsbGVsIHN0YW5kYXJkaXplZCBheGxlIHRyYWNrc1xuICAgICAgICB0aGlzLnN0cm9rZURhc2hlZENlbnRlcihnLCBwdHMsIDB4ZTVjMTdiLCAwLjcyKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIFJvdWdoIHVuc3RhbmRhcmRpemVkIHJlZ2lvbmFsIHN0b25lIHJvYWRcbiAgICAgICAgdGhpcy5zdHJva2VQb2x5bGluZShnLCBwdHMsIDQwLCAweDNiMmQyMiwgMC42NSk7XG4gICAgICAgIHRoaXMuc3Ryb2tlUG9seWxpbmUoZywgcHRzLCAzMiwgMHg3YTZjNWEsIDAuODUpO1xuICAgICAgICB0aGlzLnN0cm9rZVBvbHlsaW5lKGcsIHB0cywgMjYsIDB4NWM1ODUyLCAwLjc1KTtcbiAgICAgICAgdGhpcy5zdHJva2VEYXNoZWRDZW50ZXIoZywgcHRzLCAweDJiMjQxZSwgMC4zNSk7XG4gICAgICB9XG5cbiAgICAgIC8vIExhY3F1ZXItcmVkIG1pbGUgbWFya2VycyBhbG9uZyBlYWNoIHN0cmV0Y2hcbiAgICAgIGZvciAoY29uc3QgdCBvZiBbMC4yOCwgMC43Ml0pIHtcbiAgICAgICAgY29uc3Qgc2FtcGxlID0gc2FtcGxlUG9seWxpbmUocHRzLCB0KTtcbiAgICAgICAgY29uc3QgbnggPSAtTWF0aC5zaW4oc2FtcGxlLmFuZ2xlKSAqIDI2O1xuICAgICAgICBjb25zdCBueSA9IE1hdGguY29zKHNhbXBsZS5hbmdsZSkgKiAyNjtcbiAgICAgICAgZy5maWxsU3R5bGUocy5jb21wbGV0ZWQgPyAweGM4OWQ1NCA6IDB4OGIxZTFlLCAwLjkyKTtcbiAgICAgICAgZy5maWxsUmVjdChzYW1wbGUueCArIG54IC0gNCwgc2FtcGxlLnkgKyBueSAtIDQsIDgsIDgpO1xuICAgICAgICBnLmxpbmVTdHlsZSgxLCAweDIyMWIxNSwgMC45KTtcbiAgICAgICAgZy5zdHJva2VSZWN0KHNhbXBsZS54ICsgbnggLSA0LCBzYW1wbGUueSArIG55IC0gNCwgOCwgOCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdHJva2VQb2x5bGluZShcbiAgICBnOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3MsXG4gICAgcHRzOiBWZWMyW10sXG4gICAgd2lkdGg6IG51bWJlcixcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIGFscGhhOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgZy5saW5lU3R5bGUod2lkdGgsIGNvbG9yLCBhbHBoYSk7XG4gICAgZy5iZWdpblBhdGgoKTtcbiAgICBnLm1vdmVUbyhwdHNbMF0ueCwgcHRzWzBdLnkpO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBnLmxpbmVUbyhwdHNbaV0ueCwgcHRzW2ldLnkpO1xuICAgIH1cbiAgICBnLnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Ryb2tlRGFzaGVkQ2VudGVyKFxuICAgIGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcyxcbiAgICBwdHM6IFZlYzJbXSxcbiAgICBjb2xvcjogbnVtYmVyLFxuICAgIGFscGhhOiBudW1iZXJcbiAgKTogdm9pZCB7XG4gICAgZy5saW5lU3R5bGUoMiwgY29sb3IsIGFscGhhKTtcbiAgICBjb25zdCBzdGVwcyA9IDE2O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkgKz0gMikge1xuICAgICAgY29uc3QgYSA9IHNhbXBsZVBvbHlsaW5lKHB0cywgaSAvIHN0ZXBzKTtcbiAgICAgIGNvbnN0IGIgPSBzYW1wbGVQb2x5bGluZShwdHMsIE1hdGgubWluKDEsIChpICsgMSkgLyBzdGVwcykpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKGEueCwgYS55KTtcbiAgICAgIGcubGluZVRvKGIueCwgYi55KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTm9kZXNBbmRHYXJyaXNvbnMoKTogdm9pZCB7XG4gICAgY29uc3QgZ2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg1KTtcblxuICAgIGZvciAoY29uc3Qgbm9kZSBvZiBST0FEX05PREVTKSB7XG4gICAgICBpZiAobm9kZS5raW5kID09PSAnZ2Fycmlzb24nKSB7XG4gICAgICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkLmltYWdlKG5vZGUueCwgbm9kZS55LCAnZ2Fycmlzb24nKS5zZXREZXB0aCg4KTtcbiAgICAgICAgc3ByLnNldERpc3BsYXlTaXplKDEwNCwgMTA0KTtcbiAgICAgICAgdGhpcy5nYXJyaXNvblNwcml0ZXMuc2V0KG5vZGUuaWQsIHNwcik7XG5cbiAgICAgICAgY29uc3QgYmVhY29uID0gdGhpcy5hZGRcbiAgICAgICAgICAuY2lyY2xlKG5vZGUueCwgbm9kZS55IC0gMTYsIDEyLCAweGZmYTczYiwgMC4zNSlcbiAgICAgICAgICAuc2V0RGVwdGgoOSk7XG4gICAgICAgIHRoaXMuZ2Fycmlzb25CZWFjb25zLnNldChub2RlLmlkLCBiZWFjb24pO1xuXG4gICAgICAgIHRoaXMuY3JlYXRlTWFwUGxhcXVlKG5vZGUueCwgbm9kZS55ICsgNTYsIG5vZGUubmFtZSwgJyNGM0U4RDInLCAnIzhCMUUxRScpO1xuICAgICAgfSBlbHNlIGlmIChub2RlLmtpbmQgPT09ICdjYXBpdGFsJykge1xuICAgICAgICBnZnguZmlsbFN0eWxlKDB4M2U0NjUwLCAwLjk1KTtcbiAgICAgICAgZ2Z4LmZpbGxDaXJjbGUobm9kZS54LCBub2RlLnksIDM4KTtcbiAgICAgICAgZ2Z4LmxpbmVTdHlsZSg0LCAweGM4OWQ1NCwgMSk7XG4gICAgICAgIGdmeC5zdHJva2VDaXJjbGUobm9kZS54LCBub2RlLnksIDM4KTtcbiAgICAgICAgZ2Z4LmxpbmVTdHlsZSgyLCAweDhiMWUxZSwgMC45KTtcbiAgICAgICAgZ2Z4LnN0cm9rZUNpcmNsZShub2RlLngsIG5vZGUueSwgMzEpO1xuXG4gICAgICAgIGNvbnN0IHNlYWwgPSB0aGlzLmFkZFxuICAgICAgICAgIC5pbWFnZShub2RlLngsIG5vZGUueSwgJ2Jyb256ZV9zZWFsJylcbiAgICAgICAgICAuc2V0RGlzcGxheVNpemUoNDQsIDQ0KVxuICAgICAgICAgIC5zZXRBbHBoYSgwLjkyKVxuICAgICAgICAgIC5zZXREZXB0aCg2KTtcbiAgICAgICAgc2VhbC5zZXRBbmdsZSgwKTtcblxuICAgICAgICB0aGlzLmNyZWF0ZU1hcFBsYXF1ZShub2RlLngsIG5vZGUueSArIDQ2LCAnWGlhbnlhbmcgQ2FwaXRhbCcsICcjRkZGNERDJywgJyM1QzEyMTInKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIC8vIEZvcm1lciBXYXJyaW5nIFN0YXRlIERlcG90IG1lZGFsbGlvblxuICAgICAgICBnZnguZmlsbFN0eWxlKDB4ZjNlOGQyLCAwLjk1KTtcbiAgICAgICAgZ2Z4LmZpbGxDaXJjbGUobm9kZS54LCBub2RlLnksIDI0KTtcbiAgICAgICAgZ2Z4LmxpbmVTdHlsZSgzLCAweDhiMWUxZSwgMC45Mik7XG4gICAgICAgIGdmeC5zdHJva2VDaXJjbGUobm9kZS54LCBub2RlLnksIDI0KTtcbiAgICAgICAgZ2Z4LmxpbmVTdHlsZSgxLjUsIDB4Yzg5ZDU0LCAwLjkpO1xuICAgICAgICBnZnguc3Ryb2tlQ2lyY2xlKG5vZGUueCwgbm9kZS55LCAxOSk7XG5cbiAgICAgICAgdGhpcy5hZGRcbiAgICAgICAgICAudGV4dChub2RlLngsIG5vZGUueSwgbm9kZS5zdGF0ZUxhYmVsID8/ICcnLCB7XG4gICAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICAgIGNvbG9yOiAnIzVDMTIxMicsXG4gICAgICAgICAgfSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgICAuc2V0RGVwdGgoNyk7XG5cbiAgICAgICAgdGhpcy5jcmVhdGVNYXBQbGFxdWUobm9kZS54LCBub2RlLnkgKyAzNCwgbm9kZS5uYW1lLCAnIzIyMUIxNScsICcjRThEOUJFJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU21hbGwgc3RyZXRjaCBwcm9ncmVzcyB0YWdzIG5lYXIgbWlkcG9pbnRzXG4gICAgZm9yIChjb25zdCBzIG9mIHRoaXMuc3RyZXRjaGVzKSB7XG4gICAgICBjb25zdCBtaWQgPSBzYW1wbGVQb2x5bGluZShzLmRlZi5wb2ludHMsIDAuNSk7XG4gICAgICBjb25zdCBueCA9IC1NYXRoLnNpbihtaWQuYW5nbGUpICogMzQ7XG4gICAgICBjb25zdCBueSA9IE1hdGguY29zKG1pZC5hbmdsZSkgKiAzNDtcbiAgICAgIGNvbnN0IGxibCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KG1pZC54ICsgbngsIG1pZC55ICsgbnksIGAwLyR7cy5kZWYucmVxdWlyZWRDb252ZXJzaW9uc31gLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNGM0U4RDInLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoNjIsNzAsODAsMC44MiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDcpO1xuICAgICAgdGhpcy5zdHJldGNoUHJvZ3Jlc3NMYWJlbHMuc2V0KHMuZGVmLmlkLCBsYmwpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTWFwUGxhcXVlKFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgbGFiZWw6IHN0cmluZyxcbiAgICB0ZXh0Q29sb3I6IHN0cmluZyxcbiAgICBiZ0hleDogc3RyaW5nXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGJnSW50ID0gcGFyc2VJbnQoYmdIZXgucmVwbGFjZSgnIycsICcnKSwgMTYpO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiB0ZXh0Q29sb3IsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMTApO1xuXG4gICAgY29uc3QgcGFkWCA9IDE0O1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoeCwgeSwgdHh0LndpZHRoICsgcGFkWCwgMjIsIGJnSW50LCAwLjkyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHhjODlkNTQsIDAuOSlcbiAgICAgIC5zZXREZXB0aCg5KTtcbiAgICBiZy5zZXRPcmlnaW4oMC41KTtcbiAgfVxuXG4gIHByaXZhdGUgc2V0dXBJbnB1dCgpOiB2b2lkIHtcbiAgICBjb25zdCBrYiA9IHRoaXMuaW5wdXQua2V5Ym9hcmQ7XG4gICAgaWYgKGtiKSB7XG4gICAgICB0aGlzLmN1cnNvcnMgPSBrYi5jcmVhdGVDdXJzb3JLZXlzKCk7XG4gICAgICB0aGlzLmtleXMgPSB7XG4gICAgICAgIFc6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVyksXG4gICAgICAgIEE6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSksXG4gICAgICAgIFM6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUyksXG4gICAgICAgIEQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRCksXG4gICAgICAgIFNQQUNFOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlNQQUNFKSxcbiAgICAgICAgRToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5FKSxcbiAgICAgICAgUjoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5SKSxcbiAgICAgICAgTToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5NKSxcbiAgICAgICAgT05FOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLk9ORSksXG4gICAgICAgIFRXTzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5UV08pLFxuICAgICAgICBUSFJFRToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5USFJFRSksXG4gICAgICB9O1xuXG4gICAgICBrYi5vbigna2V5ZG93bi1TUEFDRScsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMudHJ5U3RhbmRhcmRpemVOZWFyZXN0KCk7XG4gICAgICB9KTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLUUnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLnRyeVN0YW5kYXJkaXplTmVhcmVzdCgpO1xuICAgICAgfSk7XG4gICAgICBrYi5vbigna2V5ZG93bi1PTkUnLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB0aGlzLnNldFF1b3RhKCdsZW5pZW50Jyk7XG4gICAgICB9KTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLVRXTycsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMuc2V0UXVvdGEoJ3N0YW5kYXJkJyk7XG4gICAgICB9KTtcbiAgICAgIGtiLm9uKCdrZXlkb3duLVRIUkVFJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykgdGhpcy5zZXRRdW90YSgnaGFyc2gnKTtcbiAgICAgIH0pO1xuICAgICAga2Iub24oJ2tleWRvd24tUicsICgpID0+IHtcbiAgICAgICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHRoaXMudHJpZ2dlclJlbGllZigpO1xuICAgICAgfSk7XG4gICAgICBrYi5vbigna2V5ZG93bi1NJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnRvZ2dsZU11dGUoKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIENsaWNrIC8gVGFwIHRvIG1vdmUgb3IgY2xpY2sgZGlyZWN0bHkgb24gYSBib3R0bGVuZWNrIHRvIHdhbGsgKyBzdGFuZGFyZGl6ZVxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgICAgdGhpcy5icmlkZ2U/LmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG5cbiAgICAgIGNvbnN0IHd4ID0gUGhhc2VyLk1hdGguQ2xhbXAocG9pbnRlci53b3JsZFgsIDYwLCBXT1JMRF9XIC0gNjApO1xuICAgICAgY29uc3Qgd3kgPSBQaGFzZXIuTWF0aC5DbGFtcChwb2ludGVyLndvcmxkWSwgMTMwLCBXT1JMRF9IIC0gNjApO1xuXG4gICAgICAvLyBDaGVjayBpZiBwbGF5ZXIgdGFwcGVkIGEgYm90dGxlbmVja1xuICAgICAgbGV0IHRhcHBlZDogQm90dGxlbmVja09iaiB8IG51bGwgPSBudWxsO1xuICAgICAgbGV0IGJlc3REaXN0ID0gNTY7XG4gICAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5ib3R0bGVuZWNrcykge1xuICAgICAgICBpZiAoYi5jb252ZXJ0aW5nKSBjb250aW51ZTtcbiAgICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4od3gsIHd5LCBiLngsIGIueSk7XG4gICAgICAgIGlmIChkIDwgYmVzdERpc3QpIHtcbiAgICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgICAgdGFwcGVkID0gYjtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICBpZiAodGFwcGVkKSB7XG4gICAgICAgIGNvbnN0IGRpc3RUb1BsYXllciA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oXG4gICAgICAgICAgdGhpcy5wbGF5ZXJYLFxuICAgICAgICAgIHRoaXMucGxheWVyWSxcbiAgICAgICAgICB0YXBwZWQueCxcbiAgICAgICAgICB0YXBwZWQueVxuICAgICAgICApO1xuICAgICAgICBpZiAoZGlzdFRvUGxheWVyIDw9IElOVEVSQUNUX1JBRElVUyArIDE0KSB7XG4gICAgICAgICAgdGhpcy5tb3ZlVGFyZ2V0ID0gbnVsbDtcbiAgICAgICAgICB0aGlzLnF1ZXVlZEJvdHRsZW5lY2tJZCA9IG51bGw7XG4gICAgICAgICAgdGhpcy5jb252ZXJ0Qm90dGxlbmVjayh0YXBwZWQpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMubW92ZVRhcmdldCA9IHsgeDogdGFwcGVkLngsIHk6IHRhcHBlZC55IH07XG4gICAgICAgICAgdGhpcy5xdWV1ZWRCb3R0bGVuZWNrSWQgPSB0YXBwZWQuaWQ7XG4gICAgICAgICAgdGhpcy5zaG93V2F5cG9pbnRSaXBwbGUodGFwcGVkLngsIHRhcHBlZC55KTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5xdWV1ZWRCb3R0bGVuZWNrSWQgPSBudWxsO1xuICAgICAgICB0aGlzLm1vdmVUYXJnZXQgPSB7IHg6IHd4LCB5OiB3eSB9O1xuICAgICAgICB0aGlzLnNob3dXYXlwb2ludFJpcHBsZSh3eCwgd3kpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93V2F5cG9pbnRSaXBwbGUoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLndheXBvaW50TWFya2VyLnNldFBvc2l0aW9uKHgsIHkpLnNldFZpc2libGUodHJ1ZSkuc2V0U2NhbGUoMC42KS5zZXRBbHBoYSgwLjk1KTtcbiAgICB0aGlzLnR3ZWVucy5raWxsVHdlZW5zT2YodGhpcy53YXlwb2ludE1hcmtlcik7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMud2F5cG9pbnRNYXJrZXIsXG4gICAgICBzY2FsZTogMS4zNSxcbiAgICAgIGFscGhhOiAwLjI1LFxuICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRWaWV3cG9ydCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0gfHwgdmlld1cgPD0gMCB8fCB2aWV3SCA8PSAwKSByZXR1cm47XG5cbiAgICAvLyBGaXQgZnVsbCBpbXBlcmlhbCBtYXAgbmljZWx5IG9uIGRlc2t0b3A7IHNsaWdodGx5IHpvb20gaW4gb24gc21hbGwvcGhvbmUgc2NyZWVucyBzbyBzcHJpdGVzIHN0YXkgY3Jpc3BcbiAgICBjb25zdCBmaXRab29tID0gTWF0aC5taW4odmlld1cgLyBXT1JMRF9XLCB2aWV3SCAvIFdPUkxEX0gpO1xuICAgIGNvbnN0IG1pblJlYWRhYmxlWm9vbSA9IHZpZXdXIDwgNzYwID8gMC42NiA6IGZpdFpvb207XG4gICAgY29uc3Qgem9vbSA9IE1hdGgubWF4KGZpdFpvb20sIG1pblJlYWRhYmxlWm9vbSk7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG5cbiAgICBpZiAoem9vbSA8PSBmaXRab29tICsgMC4wMikge1xuICAgICAgY2FtLnN0b3BGb2xsb3coKTtcbiAgICAgIGNhbS5jZW50ZXJPbihXT1JMRF9XIC8gMiwgV09STERfSCAvIDIpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjYW0uc3RhcnRGb2xsb3codGhpcy5pbnNwZWN0b3IsIHRydWUsIDAuMTIsIDAuMTIpO1xuICAgIH1cbiAgfVxuXG4gIC8vIFB1YmxpYyBBUEkgY2FsbGVkIGJ5IEhVRCBhbmQgd2luZG93LmdhbWVcbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHRoaXMuYnJpZGdlPy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYnJpZGdlPy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnB1c2hIdWQoKTtcbiAgICB0aGlzLmJyaWRnZT8ub25CYW5uZXIoXG4gICAgICAnU3RhbXAgYnJvbnplIHNlYWxzIG9uIHJlZ2lvbmFsIGJvdHRsZW5lY2tzIHRvIHN1cHBseSB0aGUgTm9ydGhlcm4gV2FsbCEnLFxuICAgICAgJ2dvbGQnLFxuICAgICAgMzIwMFxuICAgICk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5icmlkZ2U/LmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5icmlkZ2U/LmF1ZGlvLnBsYXlDbGljaygpO1xuICAgIHRoaXMuc2NlbmUucmVzdGFydCgpO1xuICAgIC8vIEF1dG8tZW50ZXIgcGxheWluZyBzdGF0ZSByaWdodCBhZnRlciByZXN0YXJ0IGNvbXBsZXRlc1xuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCgzMCwgKCkgPT4ge1xuICAgICAgdGhpcy5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgICB0aGlzLnB1c2hIdWQoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRRdW90YShtb2RlOiBRdW90YU1vZGUpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5xdW90YSA9PT0gbW9kZSkgcmV0dXJuO1xuICAgIHRoaXMucXVvdGEgPSBtb2RlO1xuICAgIHRoaXMuYnJpZGdlPy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHRoaXMuYnJpZGdlPy5hdWRpby5wbGF5Q2xpY2soKTtcbiAgICBjb25zdCBjZmcgPSBRVU9UQV9DT05GSUdTW21vZGVdO1xuICAgIGlmIChtb2RlID09PSAnaGFyc2gnKSB7XG4gICAgICB0aGlzLmJyaWRnZT8ub25CYW5uZXIoXG4gICAgICAgIGBIYXJzaCBMZWdhbGlzdCBRdW90YTogKzI1JSBTY29yZSAmIEZhc3QgQ29udm95cyBcdTIwMTQgVW5yZXN0IHJpc2luZyFgLFxuICAgICAgICAnY3JpbXNvbicsXG4gICAgICAgIDIyMDBcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmIChtb2RlID09PSAnbGVuaWVudCcpIHtcbiAgICAgIHRoaXMuYnJpZGdlPy5vbkJhbm5lcihcbiAgICAgICAgYExlbmllbnQgUGFjZTogQ2FsbWluZyBSZWdpb25hbCBVbnJlc3QsIHNsb3dlciBjb252b3kgZGlzcGF0Y2guYCxcbiAgICAgICAgJ2dvbGQnLFxuICAgICAgICAyMDAwXG4gICAgICApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmJyaWRnZT8ub25CYW5uZXIoYFN0YW5kYXJkIEltcGVyaWFsIFF1b3RhIGFjdGl2ZSAoJHtjZmcubGFiZWx9KS5gLCAnZ29sZCcsIDE4MDApO1xuICAgIH1cbiAgICB0aGlzLnB1c2hIdWQoKTtcbiAgfVxuXG4gIHB1YmxpYyB0cmlnZ2VyUmVsaWVmKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucmVsaWVmQ2hhcmdlcyA8PSAwIHx8IHRoaXMudW5yZXN0IDw9IDUpIHJldHVybjtcbiAgICB0aGlzLmJyaWRnZT8uYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICB0aGlzLnJlbGllZkNoYXJnZXMtLTtcbiAgICB0aGlzLnVucmVzdCA9IE1hdGgubWF4KDAsIHRoaXMudW5yZXN0IC0gMjQpO1xuICAgIHRoaXMuYnJpZGdlPy5hdWRpby5wbGF5UmVsaWVmKCk7XG4gICAgdGhpcy5icmlkZ2U/Lm9uQmFubmVyKCdMYWJvcmVyIFJlbGllZiBHcmFudGVkISBSZWdpb25hbCBVbnJlc3QgcmVkdWNlZCBieSAyNCUuJywgJ2dvbGQnLCAyNDAwKTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZIC0gMzYsICdMQUJPUkVSIFJFTElFRiAtMjQlIFVOUkVTVCcsICcjNUJFMDlCJyk7XG4gICAgdGhpcy5wdXNoSHVkKCk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmJyaWRnZT8uYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHRoaXMucHVzaEh1ZCgpO1xuICB9XG5cbiAgcHVibGljIHNldFBhdXNlZChwOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5wYXVzZWQgPSBwO1xuICB9XG5cbiAgcHVibGljIHNpbShzZWNvbmRzOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzdGVwID0gMSAvIDYwO1xuICAgIGxldCByZW1haW5pbmcgPSBNYXRoLm1heCgwLCBzZWNvbmRzKTtcbiAgICB3aGlsZSAocmVtYWluaW5nID4gMC4wMDAxKSB7XG4gICAgICBjb25zdCBkdCA9IE1hdGgubWluKHN0ZXAsIHJlbWFpbmluZyk7XG4gICAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgICAgIHJlbWFpbmluZyAtPSBkdDtcbiAgICB9XG4gICAgdGhpcy5wdXNoSHVkKCk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjA1KTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxuXG4gIHByaXZhdGUgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZFRpbWUgKz0gZHQ7XG4gICAgaWYgKHRoaXMuZ29uZ0Nvb2xkb3duID4gMCkgdGhpcy5nb25nQ29vbGRvd24gLT0gZHQ7XG5cbiAgICAvLyBHZW50bGUgYmVhY29uIGZsaWNrZXIgb24gTm9ydGhlcm4gR2Fycmlzb25zIGV2ZW4gb24gdGl0bGUgc2NyZWVuXG4gICAgZm9yIChjb25zdCBiZWFjb24gb2YgdGhpcy5nYXJyaXNvbkJlYWNvbnMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC4yOCArIDAuMTYgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWRUaW1lICogNSArIGJlYWNvbi54ICogMC4wMik7XG4gICAgICBiZWFjb24uc2V0QWxwaGEocHVsc2UpO1xuICAgIH1cblxuICAgIC8vIFB1bHNlIGJvdHRsZW5lY2sgcmluZ3NcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5ib3R0bGVuZWNrcykge1xuICAgICAgaWYgKGIuY29udmVydGluZykgY29udGludWU7XG4gICAgICBiLmFnZSArPSBkdDtcbiAgICAgIGNvbnN0IHB1bHNlID0gMSArIDAuMTIgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWRUaW1lICogNS4yICsgYi5pZCk7XG4gICAgICBiLnJpbmcuc2V0U2NhbGUocHVsc2UpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVJbnNwZWN0b3IoZHQpO1xuICAgIHRoaXMudXBkYXRlU3Bhd25pbmcoZHQpO1xuICAgIHRoaXMudXBkYXRlQ29udm95cyhkdCk7XG4gICAgdGhpcy51cGRhdGVVbnJlc3RBbmRDZW5zb3IoZHQpO1xuICAgIHRoaXMudXBkYXRlUHJveGltaXR5SGlnaGxpZ2h0KCk7XG4gICAgdGhpcy5wdXNoSHVkKCk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUluc3BlY3RvcihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhbXBMb2NrVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLnN0YW1wTG9ja1RpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuc3RhbXBMb2NrVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnN0YW1wTG9ja1RpbWVyID0gMDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBsZXQgdnggPSAwO1xuICAgIGxldCB2eSA9IDA7XG5cbiAgICBpZiAodGhpcy5jdXJzb3JzICYmIHRoaXMua2V5cykge1xuICAgICAgaWYgKHRoaXMuY3Vyc29ycy5sZWZ0LmlzRG93biB8fCB0aGlzLmtleXMuQS5pc0Rvd24pIHZ4IC09IDE7XG4gICAgICBpZiAodGhpcy5jdXJzb3JzLnJpZ2h0LmlzRG93biB8fCB0aGlzLmtleXMuRC5pc0Rvd24pIHZ4ICs9IDE7XG4gICAgICBpZiAodGhpcy5jdXJzb3JzLnVwLmlzRG93biB8fCB0aGlzLmtleXMuVy5pc0Rvd24pIHZ5IC09IDE7XG4gICAgICBpZiAodGhpcy5jdXJzb3JzLmRvd24uaXNEb3duIHx8IHRoaXMua2V5cy5TLmlzRG93bikgdnkgKz0gMTtcbiAgICB9XG5cbiAgICAvLyBIYXJkd2FyZSBnYW1lcGFkIHN1cHBvcnRcbiAgICBjb25zdCBwYWRzID0gbmF2aWdhdG9yLmdldEdhbWVwYWRzID8gbmF2aWdhdG9yLmdldEdhbWVwYWRzKCkgOiBbXTtcbiAgICBjb25zdCBwYWQgPSBwYWRzPy5bMF07XG4gICAgaWYgKHBhZCkge1xuICAgICAgY29uc3QgYXggPSBNYXRoLmFicyhwYWQuYXhlc1swXSA/PyAwKSA+IDAuMiA/IHBhZC5heGVzWzBdIDogMDtcbiAgICAgIGNvbnN0IGF5ID0gTWF0aC5hYnMocGFkLmF4ZXNbMV0gPz8gMCkgPiAwLjIgPyBwYWQuYXhlc1sxXSA6IDA7XG4gICAgICBpZiAoYXggIT09IDAgfHwgYXkgIT09IDApIHtcbiAgICAgICAgdnggKz0gYXg7XG4gICAgICAgIHZ5ICs9IGF5O1xuICAgICAgfVxuICAgICAgY29uc3QgYnRuQSA9IEJvb2xlYW4ocGFkLmJ1dHRvbnNbMF0/LnByZXNzZWQpO1xuICAgICAgaWYgKGJ0bkEgJiYgIXRoaXMucHJldkdhbWVwYWRBKSB7XG4gICAgICAgIHRoaXMudHJ5U3RhbmRhcmRpemVOZWFyZXN0KCk7XG4gICAgICB9XG4gICAgICB0aGlzLnByZXZHYW1lcGFkQSA9IGJ0bkE7XG4gICAgfVxuXG4gICAgLy8gS2V5Ym9hcmQvZ2FtZXBhZCBvdmVycmlkZXMgY2xpY2stdG8tbW92ZVxuICAgIGlmIChNYXRoLmh5cG90KHZ4LCB2eSkgPiAwLjEpIHtcbiAgICAgIHRoaXMubW92ZVRhcmdldCA9IG51bGw7XG4gICAgICB0aGlzLnF1ZXVlZEJvdHRsZW5lY2tJZCA9IG51bGw7XG4gICAgICB0aGlzLndheXBvaW50TWFya2VyLnNldFZpc2libGUoZmFsc2UpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tb3ZlVGFyZ2V0KSB7XG4gICAgICBjb25zdCBkeCA9IHRoaXMubW92ZVRhcmdldC54IC0gdGhpcy5wbGF5ZXJYO1xuICAgICAgY29uc3QgZHkgPSB0aGlzLm1vdmVUYXJnZXQueSAtIHRoaXMucGxheWVyWTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgICBpZiAoZGlzdCA8IDE0KSB7XG4gICAgICAgIHRoaXMubW92ZVRhcmdldCA9IG51bGw7XG4gICAgICAgIHRoaXMud2F5cG9pbnRNYXJrZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIGlmICh0aGlzLnF1ZXVlZEJvdHRsZW5lY2tJZCAhPT0gbnVsbCkge1xuICAgICAgICAgIGNvbnN0IHRhcmdldEIgPSB0aGlzLmJvdHRsZW5lY2tzLmZpbmQoKGIpID0+IGIuaWQgPT09IHRoaXMucXVldWVkQm90dGxlbmVja0lkKTtcbiAgICAgICAgICB0aGlzLnF1ZXVlZEJvdHRsZW5lY2tJZCA9IG51bGw7XG4gICAgICAgICAgaWYgKHRhcmdldEIgJiYgIXRhcmdldEIuY29udmVydGluZykge1xuICAgICAgICAgICAgdGhpcy5jb252ZXJ0Qm90dGxlbmVjayh0YXJnZXRCKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHZ4ID0gZHggLyBkaXN0O1xuICAgICAgICB2eSA9IGR5IC8gZGlzdDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDaGVjayBpZiBxdWV1ZWQgYm90dGxlbmVjayBpcyBub3cgd2l0aGluIHJlYWNoIHdoaWxlIHdhbGtpbmcgdG93YXJkIGl0XG4gICAgaWYgKHRoaXMucXVldWVkQm90dGxlbmVja0lkICE9PSBudWxsKSB7XG4gICAgICBjb25zdCB0YXJnZXRCID0gdGhpcy5ib3R0bGVuZWNrcy5maW5kKChiKSA9PiBiLmlkID09PSB0aGlzLnF1ZXVlZEJvdHRsZW5lY2tJZCk7XG4gICAgICBpZiAoIXRhcmdldEIgfHwgdGFyZ2V0Qi5jb252ZXJ0aW5nKSB7XG4gICAgICAgIHRoaXMucXVldWVkQm90dGxlbmVja0lkID0gbnVsbDtcbiAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgIFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5wbGF5ZXJYLCB0aGlzLnBsYXllclksIHRhcmdldEIueCwgdGFyZ2V0Qi55KSA8PVxuICAgICAgICBJTlRFUkFDVF9SQURJVVMgLSAxMlxuICAgICAgKSB7XG4gICAgICAgIHRoaXMubW92ZVRhcmdldCA9IG51bGw7XG4gICAgICAgIHRoaXMucXVldWVkQm90dGxlbmVja0lkID0gbnVsbDtcbiAgICAgICAgdGhpcy53YXlwb2ludE1hcmtlci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgdGhpcy5jb252ZXJ0Qm90dGxlbmVjayh0YXJnZXRCKTtcbiAgICAgICAgdnggPSAwO1xuICAgICAgICB2eSA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgbWFnID0gTWF0aC5oeXBvdCh2eCwgdnkpO1xuICAgIGNvbnN0IHF1b3RhQ2ZnID0gUVVPVEFfQ09ORklHU1t0aGlzLnF1b3RhXTtcbiAgICBjb25zdCBzcGVlZCA9IElOU1BFQ1RPUl9CQVNFX1NQRUVEICogKHRoaXMucXVvdGEgPT09ICdoYXJzaCcgPyAxLjEyIDogMS4wKTtcblxuICAgIGlmIChtYWcgPiAwLjA1ICYmIHRoaXMuc3RhbXBMb2NrVGltZXIgPD0gMCkge1xuICAgICAgY29uc3QgbnggPSB2eCAvIG1hZztcbiAgICAgIGNvbnN0IG55ID0gdnkgLyBtYWc7XG4gICAgICB0aGlzLnBsYXllclggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnBsYXllclggKyBueCAqIHNwZWVkICogZHQsIDU2LCBXT1JMRF9XIC0gNTYpO1xuICAgICAgdGhpcy5wbGF5ZXJZID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wbGF5ZXJZICsgbnkgKiBzcGVlZCAqIGR0LCAxMzAsIFdPUkxEX0ggLSA1Nik7XG4gICAgICB0aGlzLnBsYXllckhlYWRpbmcgPSBNYXRoLmF0YW4yKG55LCBueCk7XG5cbiAgICAgIC8vIFJvdGF0ZSBvdmVyaGVhZCBzcHJpdGUgdG93YXJkIGhlYWRpbmcgKHJlZmVyZW5jZSBmYWNlcyB1cCA9IC1QSS8yKVxuICAgICAgY29uc3QgdGFyZ2V0Um90ID0gdGhpcy5wbGF5ZXJIZWFkaW5nICsgTWF0aC5QSSAvIDI7XG4gICAgICB0aGlzLmluc3BlY3Rvci5yb3RhdGlvbiA9IFBoYXNlci5NYXRoLkFuZ2xlLlJvdGF0ZVRvKFxuICAgICAgICB0aGlzLmluc3BlY3Rvci5yb3RhdGlvbixcbiAgICAgICAgdGFyZ2V0Um90LFxuICAgICAgICBkdCAqIDEyXG4gICAgICApO1xuXG4gICAgICAvLyBHYWl0IHNwZWVkIHN5bmNocm9uaXphdGlvblxuICAgICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGEuaW5zcGVjdG9yX3dhbGs7XG4gICAgICBjb25zdCBjeWNsZVNlYyA9IG1ldGE/LmN5Y2xlU2Vjb25kcyA/PyAwLjY1O1xuICAgICAgY29uc3Qgc3RyaWRlID0gbWV0YT8uc3RyaWRlSGVpZ2h0cyA/PyAwLjk7XG4gICAgICBjb25zdCByYXRlID0gKHNwZWVkICogY3ljbGVTZWMpIC8gKHN0cmlkZSAqIDY4KTtcbiAgICAgIHRoaXMucGxheUluc3BlY3RvckFuaW0oJ2luc3BlY3Rvcl93YWxrJywgcmF0ZSk7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YW1wTG9ja1RpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMucGxheUluc3BlY3RvckFuaW0oJ2luc3BlY3Rvcl9pZGxlJyk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIGJvbnVzIHNwZWVkIGZlZWRiYWNrIGlzbid0IG5lZWRlZCBvbiBzaGFkb3csIGp1c3QgZm9sbG93IHBsYXllclxuICAgIHRoaXMuaW5zcGVjdG9yLnNldFBvc2l0aW9uKHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZKTtcbiAgICB0aGlzLmluc3BlY3RvclNoYWRvdy5zZXRQb3NpdGlvbih0aGlzLnBsYXllclgsIHRoaXMucGxheWVyWSArIDE0KTtcbiAgICB2b2lkIHF1b3RhQ2ZnO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkluaXRpYWxCb3R0bGVuZWNrcygpOiB2b2lkIHtcbiAgICB0aGlzLnNwYXduQm90dGxlbmVja09uU3RyZXRjaCgwLCAwLjQ1LCAnY2FydCcpO1xuICAgIHRoaXMuc3Bhd25Cb3R0bGVuZWNrT25TdHJldGNoKDIsIDAuNTIsICdjaGVzdCcpO1xuICAgIHRoaXMuc3Bhd25Cb3R0bGVuZWNrT25TdHJldGNoKDMsIDAuNDgsICdkZWNyZWUnKTtcbiAgICB0aGlzLnNwYXduQm90dGxlbmVja09uU3RyZXRjaCg0LCAwLjU1LCAnY2FydCcpO1xuICAgIHRoaXMuc3Bhd25Cb3R0bGVuZWNrT25TdHJldGNoKDUsIDAuNDIsICdjaGVzdCcpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTcGF3bmluZyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2ZnID0gUVVPVEFfQ09ORklHU1t0aGlzLnF1b3RhXTtcbiAgICB0aGlzLnNwYXduVGltZXIgLT0gZHQgKiBjZmcuc3Bhd25SYXRlTXVsdDtcbiAgICBjb25zdCBtYXhCb3R0bGVuZWNrcyA9IDg7XG5cbiAgICBpZiAodGhpcy5zcGF3blRpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMuc3Bhd25UaW1lciA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigzLjEsIDQuNCk7XG4gICAgICBpZiAodGhpcy5ib3R0bGVuZWNrcy5sZW5ndGggPCBtYXhCb3R0bGVuZWNrcykge1xuICAgICAgICB0aGlzLnNwYXduUmFuZG9tQm90dGxlbmVjaygpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25SYW5kb21Cb3R0bGVuZWNrKCk6IHZvaWQge1xuICAgIC8vIFByZWZlciBzdHJldGNoZXMgdGhhdCBhcmVuJ3QgeWV0IGNvbXBsZXRlZCwgYnV0IHN0aWxsIGFsbG93IHRyYWZmaWMgYW55d2hlcmVcbiAgICBjb25zdCBpbmNvbXBsZXRlSW5kaWNlcyA9IHRoaXMuc3RyZXRjaGVzXG4gICAgICAubWFwKChzLCBpZHgpID0+ICh7IHMsIGlkeCB9KSlcbiAgICAgIC5maWx0ZXIoKHgpID0+ICF4LnMuY29tcGxldGVkKVxuICAgICAgLm1hcCgoeCkgPT4geC5pZHgpO1xuXG4gICAgY29uc3QgcG9vbCA9XG4gICAgICBpbmNvbXBsZXRlSW5kaWNlcy5sZW5ndGggPiAwICYmIE1hdGgucmFuZG9tKCkgPCAwLjc4XG4gICAgICAgID8gaW5jb21wbGV0ZUluZGljZXNcbiAgICAgICAgOiB0aGlzLnN0cmV0Y2hlcy5tYXAoKF8sIGkpID0+IGkpO1xuXG4gICAgY29uc3Qgc3RyZXRjaElkeCA9IHBvb2xbTWF0aC5mbG9vcihNYXRoLnJhbmRvbSgpICogcG9vbC5sZW5ndGgpXTtcbiAgICBjb25zdCB0ID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMjIsIDAuNzgpO1xuICAgIGNvbnN0IHBvcyA9IHNhbXBsZVBvbHlsaW5lKHRoaXMuc3RyZXRjaGVzW3N0cmV0Y2hJZHhdLmRlZi5wb2ludHMsIHQpO1xuXG4gICAgLy8gQXZvaWQgc3Bhd25pbmcgcmlnaHQgb24gdG9wIG9mIGFuIGV4aXN0aW5nIGJvdHRsZW5lY2tcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5ib3R0bGVuZWNrcykge1xuICAgICAgaWYgKFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4ocG9zLngsIHBvcy55LCBiLngsIGIueSkgPCA3Nikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3Qga2luZHM6IEJvdHRsZW5lY2tLaW5kW10gPSBbJ2NhcnQnLCAnY2hlc3QnLCAnZGVjcmVlJ107XG4gICAgY29uc3Qga2luZCA9IGtpbmRzW01hdGguZmxvb3IoTWF0aC5yYW5kb20oKSAqIGtpbmRzLmxlbmd0aCldO1xuICAgIHRoaXMuc3Bhd25Cb3R0bGVuZWNrT25TdHJldGNoKHN0cmV0Y2hJZHgsIHQsIGtpbmQpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkJvdHRsZW5lY2tPblN0cmV0Y2goXG4gICAgc3RyZXRjaEluZGV4OiBudW1iZXIsXG4gICAgdDogbnVtYmVyLFxuICAgIGtpbmQ6IEJvdHRsZW5lY2tLaW5kXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHN0cmV0Y2ggPSB0aGlzLnN0cmV0Y2hlc1tzdHJldGNoSW5kZXhdO1xuICAgIGNvbnN0IHNhbXBsZSA9IHNhbXBsZVBvbHlsaW5lKHN0cmV0Y2guZGVmLnBvaW50cywgdCk7XG4gICAgY29uc3QgdGV4S2V5ID1cbiAgICAgIGtpbmQgPT09ICdjYXJ0JyA/ICdjYXJ0X3Vuc3RkJyA6IGtpbmQgPT09ICdjaGVzdCcgPyAnY2hlc3RfdW5zdGQnIDogJ2RlY3JlZV91bnN0ZCc7XG4gICAgY29uc3QgbGFiZWxTdHIgPSBraW5kID09PSAnY2FydCcgPyAnQVhMRScgOiBraW5kID09PSAnY2hlc3QnID8gJ0NPSU5TJyA6ICdTQ1JJUFQnO1xuXG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkXG4gICAgICAuY2lyY2xlKHNhbXBsZS54LCBzYW1wbGUueSwgMzEsIDB4YTUyYTJhLCAwLjE2KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDIuNSwgMHhhNTJhMmEsIDAuODUpXG4gICAgICAuc2V0RGVwdGgoMTEpO1xuXG4gICAgY29uc3Qgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2Uoc2FtcGxlLngsIHNhbXBsZS55LCB0ZXhLZXkpLnNldERlcHRoKDEzKTtcbiAgICBzcHJpdGUuc2V0RGlzcGxheVNpemUoNTQsIDU0KTtcbiAgICBpZiAoa2luZCA9PT0gJ2NhcnQnKSB7XG4gICAgICBzcHJpdGUuc2V0Um90YXRpb24oc2FtcGxlLmFuZ2xlICsgTWF0aC5QSSAvIDIgKyAwLjIyKTsgLy8gbm90aWNlYWJseSBjcm9va2VkIGF4bGUhXG4gICAgfVxuXG4gICAgY29uc3QgYmFkZ2VCZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKHNhbXBsZS54LCBzYW1wbGUueSArIDMwLCA1MiwgMTYsIDB4OGIxZTFlLCAwLjkyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEsIDB4Yzg5ZDU0LCAwLjkpXG4gICAgICAuc2V0RGVwdGgoMTQpO1xuICAgIGNvbnN0IGJhZGdlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChzYW1wbGUueCwgc2FtcGxlLnkgKyAzMCwgbGFiZWxTdHIsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTBweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNGRkYzREEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDE1KTtcblxuICAgIC8vIFBvcC1pbiBlbnRyYW5jZVxuICAgIHNwcml0ZS5zZXRTY2FsZSgwLjA1KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgc2NhbGU6IDU0IC8gMjU2LFxuICAgICAgZHVyYXRpb246IDI0MCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgIH0pO1xuXG4gICAgdGhpcy5ib3R0bGVuZWNrcy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRFbnRpdHlJZCsrLFxuICAgICAga2luZCxcbiAgICAgIHN0cmV0Y2hJbmRleCxcbiAgICAgIHQsXG4gICAgICB4OiBzYW1wbGUueCxcbiAgICAgIHk6IHNhbXBsZS55LFxuICAgICAgYWdlOiAwLFxuICAgICAgc3ByaXRlLFxuICAgICAgcmluZyxcbiAgICAgIGJhZGdlQmcsXG4gICAgICBiYWRnZVRleHQsXG4gICAgICBjb252ZXJ0aW5nOiBmYWxzZSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgZmluZE5lYXJlc3RCb3R0bGVuZWNrKG1heERpc3Q6IG51bWJlcik6IEJvdHRsZW5lY2tPYmogfCBudWxsIHtcbiAgICBsZXQgbmVhcmVzdDogQm90dGxlbmVja09iaiB8IG51bGwgPSBudWxsO1xuICAgIGxldCBiZXN0ID0gbWF4RGlzdDtcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5ib3R0bGVuZWNrcykge1xuICAgICAgaWYgKGIuY29udmVydGluZykgY29udGludWU7XG4gICAgICBjb25zdCBkID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnBsYXllclgsIHRoaXMucGxheWVyWSwgYi54LCBiLnkpO1xuICAgICAgaWYgKGQgPCBiZXN0KSB7XG4gICAgICAgIGJlc3QgPSBkO1xuICAgICAgICBuZWFyZXN0ID0gYjtcbiAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuIG5lYXJlc3Q7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVByb3hpbWl0eUhpZ2hsaWdodCgpOiB2b2lkIHtcbiAgICBjb25zdCBuZWFyZXN0ID0gdGhpcy5maW5kTmVhcmVzdEJvdHRsZW5lY2soSU5URVJBQ1RfUkFESVVTKTtcbiAgICBpZiAobmVhcmVzdCkge1xuICAgICAgdGhpcy50YXJnZXRSaW5nLnNldFBvc2l0aW9uKG5lYXJlc3QueCwgbmVhcmVzdC55KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5wcm9tcHRQaWxsLnNldFBvc2l0aW9uKG5lYXJlc3QueCwgbmVhcmVzdC55IC0gNDIpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB0aGlzLnByb21wdFRleHQuc2V0VGV4dChcbiAgICAgICAgbmVhcmVzdC5raW5kID09PSAnY2FydCdcbiAgICAgICAgICA/ICdTRUFMIEFYTEUnXG4gICAgICAgICAgOiBuZWFyZXN0LmtpbmQgPT09ICdjaGVzdCdcbiAgICAgICAgICAgID8gJ01JTlQgQ09JTlMnXG4gICAgICAgICAgICA6ICdTRUFMIFNDUklQVCdcbiAgICAgICk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudGFyZ2V0UmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHRoaXMucHJvbXB0UGlsbC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHRyeVN0YW5kYXJkaXplTmVhcmVzdCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGFtcExvY2tUaW1lciA+IDApIHJldHVybjtcbiAgICBjb25zdCBuZWFyZXN0ID0gdGhpcy5maW5kTmVhcmVzdEJvdHRsZW5lY2soSU5URVJBQ1RfUkFESVVTKTtcbiAgICBpZiAobmVhcmVzdCkge1xuICAgICAgdGhpcy5icmlkZ2U/LmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmNvbnZlcnRCb3R0bGVuZWNrKG5lYXJlc3QpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY29udmVydEJvdHRsZW5lY2soYjogQm90dGxlbmVja09iaik6IHZvaWQge1xuICAgIGlmIChiLmNvbnZlcnRpbmcpIHJldHVybjtcbiAgICBiLmNvbnZlcnRpbmcgPSB0cnVlO1xuXG4gICAgLy8gRmFjZSB0aGUgYm90dGxlbmVjayBhbmQgcGxheSBvbmUtc2hvdCBzdGFtcCBhbmltYXRpb25cbiAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIoYi55IC0gdGhpcy5wbGF5ZXJZLCBiLnggLSB0aGlzLnBsYXllclgpO1xuICAgIHRoaXMucGxheWVySGVhZGluZyA9IGFuZ2xlO1xuICAgIHRoaXMuaW5zcGVjdG9yLnJvdGF0aW9uID0gYW5nbGUgKyBNYXRoLlBJIC8gMjtcbiAgICBjb25zdCBzdGFtcER1ciA9IHRoaXMuYW5pbU1ldGEuaW5zcGVjdG9yX3N0YW1wPy5kdXJhdGlvblNlY29uZHMgPz8gMC40MjtcbiAgICB0aGlzLnN0YW1wTG9ja1RpbWVyID0gTWF0aC5taW4oMC40Miwgc3RhbXBEdXIpICogUVVPVEFfQ09ORklHU1t0aGlzLnF1b3RhXS5zdGFtcFRpbWVNdWx0O1xuICAgIHRoaXMucGxheUluc3BlY3RvckFuaW0oJ2luc3BlY3Rvcl9zdGFtcCcpO1xuXG4gICAgLy8gQXVkaW8gZmVlZGJhY2tcbiAgICBpZiAoYi5raW5kID09PSAnY2hlc3QnKSB7XG4gICAgICB0aGlzLmJyaWRnZT8uYXVkaW8ucGxheUNvaW4oKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5icmlkZ2U/LmF1ZGlvLnBsYXlTZWFsKCk7XG4gICAgfVxuICAgIGlmICh0eXBlb2YgbmF2aWdhdG9yICE9PSAndW5kZWZpbmVkJyAmJiBuYXZpZ2F0b3IudmlicmF0ZSkge1xuICAgICAgbmF2aWdhdG9yLnZpYnJhdGUoMTUpO1xuICAgIH1cblxuICAgIC8vIEJyb256ZSBzZWFsIHN0YW1wIFZGWFxuICAgIHRoaXMucGxheUJyb256ZVNlYWxTdGFtcChiLngsIGIueSk7XG5cbiAgICAvLyBTY29yZSAmIFVucmVzdCBhZGp1c3RtZW50XG4gICAgY29uc3QgY2ZnID0gUVVPVEFfQ09ORklHU1t0aGlzLnF1b3RhXTtcbiAgICBjb25zdCBwdHMgPSBNYXRoLnJvdW5kKDE1MCAqIGNmZy5zY29yZU11bHQpO1xuICAgIHRoaXMuYWRkU2NvcmUocHRzKTtcbiAgICB0aGlzLnN0YW5kYXJkaXplZENvdW50Kys7XG4gICAgdGhpcy51bnJlc3QgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnVucmVzdCArIGNmZy5zdGFtcFVucmVzdERlbHRhLCAwLCAxMDApO1xuXG4gICAgY29uc3QgZmxvYXRMYWJlbCA9XG4gICAgICBiLmtpbmQgPT09ICdjYXJ0J1xuICAgICAgICA/IGArJHtwdHN9IEFYTEUgR0FVR0VgXG4gICAgICAgIDogYi5raW5kID09PSAnY2hlc3QnXG4gICAgICAgICAgPyBgKyR7cHRzfSBCQU5MSUFORyBDT0lOU2BcbiAgICAgICAgICA6IGArJHtwdHN9IFNNQUxMIFNFQUxgO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoYi54LCBiLnkgLSAyNiwgZmxvYXRMYWJlbCwgJyNFNUMxN0InKTtcblxuICAgIC8vIEFkdmFuY2Ugcm9hZCBzdHJldGNoIHN0YW5kYXJkaXphdGlvblxuICAgIGNvbnN0IHN0cmV0Y2ggPSB0aGlzLnN0cmV0Y2hlc1tiLnN0cmV0Y2hJbmRleF07XG4gICAgaWYgKCFzdHJldGNoLmNvbXBsZXRlZCkge1xuICAgICAgc3RyZXRjaC5jb252ZXJzaW9ucysrO1xuICAgICAgY29uc3QgbGJsID0gdGhpcy5zdHJldGNoUHJvZ3Jlc3NMYWJlbHMuZ2V0KHN0cmV0Y2guZGVmLmlkKTtcbiAgICAgIGlmIChzdHJldGNoLmNvbnZlcnNpb25zID49IHN0cmV0Y2guZGVmLnJlcXVpcmVkQ29udmVyc2lvbnMpIHtcbiAgICAgICAgc3RyZXRjaC5jb21wbGV0ZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLnJlZHJhd1JvYWRzKCk7XG4gICAgICAgIGlmIChsYmwpIHtcbiAgICAgICAgICBsYmwuc2V0VGV4dCgnUUlOIFNURCBcdTI3MTMnKTtcbiAgICAgICAgICBsYmwuc2V0U3R5bGUoe1xuICAgICAgICAgICAgY29sb3I6ICcjRkZGNERDJyxcbiAgICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMTM5LCAzMCwgMzAsIDAuOTIpJyxcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICAvLyBFY29ub21pYyBib251cywgbGFib3JlciByZWxpZWYgJiBwcm9tb3Rpb24gY2hlY2tcbiAgICAgICAgdGhpcy5hZGRTY29yZSgzNTApO1xuICAgICAgICB0aGlzLnJlbGllZkNoYXJnZXMrKztcbiAgICAgICAgdGhpcy51bnJlc3QgPSBNYXRoLm1heCgwLCB0aGlzLnVucmVzdCAtIDEyKTtcbiAgICAgICAgdGhpcy5icmlkZ2U/LmF1ZGlvLnBsYXlQcm9tb3Rpb24oKTtcbiAgICAgICAgdGhpcy5icmlkZ2U/Lm9uQmFubmVyKFxuICAgICAgICAgIGAke3N0cmV0Y2guZGVmLm5hbWV9IFN0YW5kYXJkaXplZCEgKzM1MCBwdHMgXHUwMEI3IC0xMiUgVW5yZXN0IFx1MDBCNyArMSBSZWxpZWZgLFxuICAgICAgICAgICdnb2xkJyxcbiAgICAgICAgICAzMjAwXG4gICAgICAgICk7XG4gICAgICB9IGVsc2UgaWYgKGxibCkge1xuICAgICAgICBsYmwuc2V0VGV4dChgJHtzdHJldGNoLmNvbnZlcnNpb25zfS8ke3N0cmV0Y2guZGVmLnJlcXVpcmVkQ29udmVyc2lvbnN9YCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRGlzcGF0Y2ggYSBzdGFuZGFyZGl6ZWQgUWluIHN1cHBseSBjb252b3kgbm9ydGh3YXJkIVxuICAgIHRoaXMuZGlzcGF0Y2hDb252b3koYi5zdHJldGNoSW5kZXgsIGIueCwgYi55KTtcblxuICAgIC8vIENsZWFuIHVwIGJvdHRsZW5lY2sgb2JqZWN0c1xuICAgIGIuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICBiLnJpbmcuZGVzdHJveSgpO1xuICAgIGIuYmFkZ2VCZy5kZXN0cm95KCk7XG4gICAgYi5iYWRnZVRleHQuZGVzdHJveSgpO1xuICAgIHRoaXMuYm90dGxlbmVja3MgPSB0aGlzLmJvdHRsZW5lY2tzLmZpbHRlcigoaXRlbSkgPT4gaXRlbS5pZCAhPT0gYi5pZCk7XG4gIH1cblxuICBwcml2YXRlIHBsYXlCcm9uemVTZWFsU3RhbXAoeDogbnVtYmVyLCB5OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBzZWFsID0gdGhpcy5hZGQuaW1hZ2UoeCwgeSwgJ2Jyb256ZV9zZWFsJykuc2V0RGVwdGgoMzApO1xuICAgIHNlYWwuc2V0RGlzcGxheVNpemUoOTYsIDk2KTtcbiAgICBzZWFsLnNldEFscGhhKDAuOTUpO1xuICAgIHNlYWwuc2V0U2NhbGUoMC40NSk7XG5cbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGRcbiAgICAgIC5jaXJjbGUoeCwgeSwgMjAsIDB4Yzg5ZDU0LCAwLjIyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4ZTVjMTdiLCAwLjk1KVxuICAgICAgLnNldERlcHRoKDI5KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBzZWFsLFxuICAgICAgc2NhbGU6IDYwIC8gMjU2LFxuICAgICAgZHVyYXRpb246IDEzMCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VJbicsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgICAgdGFyZ2V0czogc2VhbCxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkdXJhdGlvbjogNDIwLFxuICAgICAgICAgIGRlbGF5OiAxNDAsXG4gICAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gc2VhbC5kZXN0cm95KCksXG4gICAgICAgIH0pO1xuICAgICAgfSxcbiAgICB9KTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiByaW5nLFxuICAgICAgc2NhbGU6IDIuNixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDQ2MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHJpbmcuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBkaXNwYXRjaENvbnZveShzdHJldGNoSW5kZXg6IG51bWJlciwgc3RhcnRYOiBudW1iZXIsIHN0YXJ0WTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZGVmID0gdGhpcy5zdHJldGNoZXNbc3RyZXRjaEluZGV4XS5kZWY7XG4gICAgLy8gRmluZCBjbG9zZXN0IHBvaW50IGFsb25nIGNvbnZveVBhdGggc28gY29udm95IHN0YXJ0cyByaWdodCB3aGVyZSB3ZSBzdGFtcGVkXG4gICAgbGV0IGJlc3RUID0gMDtcbiAgICBsZXQgYmVzdERpc3QgPSBJbmZpbml0eTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8PSAyMDsgaSsrKSB7XG4gICAgICBjb25zdCB0ID0gaSAvIDIwO1xuICAgICAgY29uc3QgcCA9IHNhbXBsZVBvbHlsaW5lKGRlZi5jb252b3lQYXRoLCB0KTtcbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHN0YXJ0WCwgc3RhcnRZLCBwLngsIHAueSk7XG4gICAgICBpZiAoZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgICAgYmVzdFQgPSB0O1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IHNwciA9IHRoaXMuYWRkLmltYWdlKHN0YXJ0WCwgc3RhcnRZLCAnY2FydF9zdGQnKS5zZXREZXB0aCgxNik7XG4gICAgc3ByLnNldERpc3BsYXlTaXplKDQ4LCA0OCk7XG5cbiAgICB0aGlzLmJyaWRnZT8uYXVkaW8ucGxheURpc3BhdGNoKCk7XG5cbiAgICB0aGlzLmNvbnZveXMucHVzaCh7XG4gICAgICBpZDogdGhpcy5uZXh0RW50aXR5SWQrKyxcbiAgICAgIHBhdGg6IGRlZi5jb252b3lQYXRoLFxuICAgICAgdDogYmVzdFQsXG4gICAgICBzcGVlZDogMC4xNDUsIC8vIGZyYWN0aW9uIG9mIHBhdGggcGVyIHNlY29uZFxuICAgICAgZ2Fycmlzb25JZDogZGVmLnRhcmdldEdhcnJpc29uSWQsXG4gICAgICBzcHJpdGU6IHNwcixcbiAgICAgIGR1c3RUaW1lcjogMCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ29udm95cyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgcXVvdGFDZmcgPSBRVU9UQV9DT05GSUdTW3RoaXMucXVvdGFdO1xuICAgIGNvbnN0IGNvbXBsZXRlZEJvbnVzID0gMSArIHRoaXMuc3RyZXRjaGVzLmZpbHRlcigocykgPT4gcy5jb21wbGV0ZWQpLmxlbmd0aCAqIDAuMDU7XG5cbiAgICBmb3IgKGxldCBpID0gdGhpcy5jb252b3lzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jb252b3lzW2ldO1xuICAgICAgY29uc3QgY3VyUG9zID0gc2FtcGxlUG9seWxpbmUoYy5wYXRoLCBjLnQpO1xuXG4gICAgICAvLyBTbG93IGRvd24gaWYgcGFzc2luZyBuZWFyIGFuIHVuY29udmVydGVkIGJvdHRsZW5lY2tcbiAgICAgIGxldCBqYW1tZWQgPSBmYWxzZTtcbiAgICAgIGZvciAoY29uc3QgYiBvZiB0aGlzLmJvdHRsZW5lY2tzKSB7XG4gICAgICAgIGlmIChQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKGN1clBvcy54LCBjdXJQb3MueSwgYi54LCBiLnkpIDwgNTgpIHtcbiAgICAgICAgICBqYW1tZWQgPSB0cnVlO1xuICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGVmZmVjdGl2ZVNwZWVkID1cbiAgICAgICAgYy5zcGVlZCAqIHF1b3RhQ2ZnLmNvbnZveVNwZWVkTXVsdCAqIGNvbXBsZXRlZEJvbnVzICogKGphbW1lZCA/IDAuMzUgOiAxLjApO1xuICAgICAgYy50ICs9IGVmZmVjdGl2ZVNwZWVkICogZHQ7XG5cbiAgICAgIGNvbnN0IG5leHRQb3MgPSBzYW1wbGVQb2x5bGluZShjLnBhdGgsIE1hdGgubWluKDEsIGMudCkpO1xuICAgICAgYy5zcHJpdGUuc2V0UG9zaXRpb24obmV4dFBvcy54LCBuZXh0UG9zLnkpO1xuICAgICAgYy5zcHJpdGUuc2V0Um90YXRpb24obmV4dFBvcy5hbmdsZSArIE1hdGguUEkgLyAyKTtcblxuICAgICAgaWYgKGMudCA+PSAxKSB7XG4gICAgICAgIHRoaXMub25Db252b3lEZWxpdmVyZWQoYyk7XG4gICAgICAgIGMuc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jb252b3lzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9uQ29udm95RGVsaXZlcmVkKGM6IENvbnZveU9iaik6IHZvaWQge1xuICAgIHRoaXMuY29udm95c0RlbGl2ZXJlZCsrO1xuICAgIGNvbnN0IGJvbnVzID0gTWF0aC5yb3VuZCgxMjAgKiBRVU9UQV9DT05GSUdTW3RoaXMucXVvdGFdLnNjb3JlTXVsdCk7XG4gICAgdGhpcy5hZGRTY29yZShib251cyk7XG5cbiAgICAvLyBFdmVyeSA1IGNvbnZveXMgZ3JhbnRzIGFuIGV4dHJhIExhYm9yZXIgUmVsaWVmIGNoYXJnZVxuICAgIGlmICh0aGlzLmNvbnZveXNEZWxpdmVyZWQgJSA1ID09PSAwKSB7XG4gICAgICB0aGlzLnJlbGllZkNoYXJnZXMrKztcbiAgICB9XG5cbiAgICBjb25zdCBnYXIgPSB0aGlzLmdhcnJpc29uU3ByaXRlcy5nZXQoYy5nYXJyaXNvbklkKTtcbiAgICBpZiAoZ2FyKSB7XG4gICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICB0YXJnZXRzOiBnYXIsXG4gICAgICAgIHNjYWxlWDogKDEwNCAvIDUxMikgKiAxLjEyLFxuICAgICAgICBzY2FsZVk6ICgxMDQgLyA1MTIpICogMS4xMixcbiAgICAgICAgZHVyYXRpb246IDE0MCxcbiAgICAgICAgeW95bzogdHJ1ZSxcbiAgICAgIH0pO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChnYXIueCwgZ2FyLnkgLSA0MiwgYFNVUFBMWSArMSAoKyR7Ym9udXN9KWAsICcjRkZFMjlBJyk7XG4gICAgfVxuXG4gICAgdGhpcy5icmlkZ2U/LmF1ZGlvLnBsYXlDb2luKCk7XG5cbiAgICBpZiAodGhpcy5jb252b3lzRGVsaXZlcmVkID49IENPTlZPWVNfR09BTCkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKHRydWUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlVW5yZXN0QW5kQ2Vuc29yKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjZmcgPSBRVU9UQV9DT05GSUdTW3RoaXMucXVvdGFdO1xuXG4gICAgLy8gQm90dGxlbmVjayBjb25nZXN0aW9uIGFkZHMgZ3JhZHVhbCB1bnJlc3QgcHJlc3N1cmVcbiAgICBjb25zdCBjb25nZXN0aW9uUHJlc3N1cmUgPSBNYXRoLm1heCgwLCB0aGlzLmJvdHRsZW5lY2tzLmxlbmd0aCAtIDMpICogMC40NTtcbiAgICBjb25zdCBuZXRVbnJlc3QgPSBjZmcudW5yZXN0UGVyU2VjICsgY29uZ2VzdGlvblByZXNzdXJlO1xuICAgIHRoaXMudW5yZXN0ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy51bnJlc3QgKyBuZXRVbnJlc3QgKiBkdCwgMCwgMTAwKTtcblxuICAgIC8vIFdhcm5pbmcgZ29uZyBhdCA+PSA3NSUgdW5yZXN0XG4gICAgaWYgKHRoaXMudW5yZXN0ID49IDc1ICYmIHRoaXMuZ29uZ0Nvb2xkb3duIDw9IDAgJiYgdGhpcy5lbGFwc2VkVGltZSAtIHRoaXMubGFzdFVucmVzdFdhcm5BdCA+IDgpIHtcbiAgICAgIHRoaXMubGFzdFVucmVzdFdhcm5BdCA9IHRoaXMuZWxhcHNlZFRpbWU7XG4gICAgICB0aGlzLmdvbmdDb29sZG93biA9IDY7XG4gICAgICB0aGlzLmJyaWRnZT8uYXVkaW8ucGxheUdvbmcoKTtcbiAgICAgIHRoaXMuYnJpZGdlPy5vbkJhbm5lcihcbiAgICAgICAgJ1dhcm5pbmc6IFJlZ2lvbmFsIFVucmVzdCBjcml0aWNhbCEgRWFzZSBRdW90YSBvciBncmFudCBMYWJvcmVyIFJlbGllZiEnLFxuICAgICAgICAnY3JpbXNvbicsXG4gICAgICAgIDI2MDBcbiAgICAgICk7XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciBJbXBlcmlhbCBDZW5zb3Igd2hlbiB1bnJlc3QgaGl0cyAxMDAlXG4gICAgaWYgKHRoaXMudW5yZXN0ID49IDEwMCAmJiAhdGhpcy5jZW5zb3IpIHtcbiAgICAgIHRoaXMuc3Bhd25JbXBlcmlhbENlbnNvcigpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBhY3RpdmUgSW1wZXJpYWwgQ2Vuc29yXG4gICAgaWYgKHRoaXMuY2Vuc29yKSB7XG4gICAgICBjb25zdCB0YXJnZXQgPSB0aGlzLmNlbnNvci5sZWF2aW5nXG4gICAgICAgID8gdGhpcy5jZW5zb3IuZXhpdFRhcmdldFxuICAgICAgICA6IHsgeDogdGhpcy5wbGF5ZXJYLCB5OiB0aGlzLnBsYXllclkgfTtcbiAgICAgIGNvbnN0IGR4ID0gdGFyZ2V0LnggLSB0aGlzLmNlbnNvci5zcHJpdGUueDtcbiAgICAgIGNvbnN0IGR5ID0gdGFyZ2V0LnkgLSB0aGlzLmNlbnNvci5zcHJpdGUueTtcbiAgICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KGR4LCBkeSk7XG5cbiAgICAgIGlmIChkaXN0ID4gMTApIHtcbiAgICAgICAgY29uc3QgdnggPSAoZHggLyBkaXN0KSAqIHRoaXMuY2Vuc29yLnNwZWVkICogZHQ7XG4gICAgICAgIGNvbnN0IHZ5ID0gKGR5IC8gZGlzdCkgKiB0aGlzLmNlbnNvci5zcGVlZCAqIGR0O1xuICAgICAgICB0aGlzLmNlbnNvci5zcHJpdGUueCArPSB2eDtcbiAgICAgICAgdGhpcy5jZW5zb3Iuc3ByaXRlLnkgKz0gdnk7XG4gICAgICAgIC8vIENlbnNvciByZWZlcmVuY2UgZmFjZXMgZG93bndhcmQgKCtQSS8yKVxuICAgICAgICBjb25zdCBhbmdsZSA9IE1hdGguYXRhbjIoZHksIGR4KTtcbiAgICAgICAgdGhpcy5jZW5zb3Iuc3ByaXRlLnJvdGF0aW9uID0gYW5nbGUgLSBNYXRoLlBJIC8gMjtcbiAgICAgIH1cblxuICAgICAgdGhpcy5jZW5zb3IucmluZy5zZXRQb3NpdGlvbih0aGlzLmNlbnNvci5zcHJpdGUueCwgdGhpcy5jZW5zb3Iuc3ByaXRlLnkpO1xuICAgICAgdGhpcy5jZW5zb3IubGFiZWwuc2V0UG9zaXRpb24odGhpcy5jZW5zb3Iuc3ByaXRlLngsIHRoaXMuY2Vuc29yLnNwcml0ZS55IC0gNDIpO1xuXG4gICAgICBpZiAoIXRoaXMuY2Vuc29yLmxlYXZpbmcgJiYgZGlzdCA8IDQ0ICYmICF0aGlzLmNlbnNvci5kb2NrQXBwbGllZCkge1xuICAgICAgICB0aGlzLmFwcGx5Q2Vuc29yUGVuYWx0eSgpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmNlbnNvci5sZWF2aW5nICYmIGRpc3QgPCAyNCkge1xuICAgICAgICB0aGlzLmNlbnNvci5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNlbnNvci5yaW5nLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jZW5zb3IubGFiZWwuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmNlbnNvciA9IG51bGw7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkltcGVyaWFsQ2Vuc29yKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0YXJ0WCA9IDgwMDtcbiAgICBjb25zdCBzdGFydFkgPSAxNDg7XG4gICAgY29uc3QgcmluZyA9IHRoaXMuYWRkXG4gICAgICAuY2lyY2xlKHN0YXJ0WCwgc3RhcnRZLCAzNCwgMHhjOTIwMjAsIDAuMjIpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMywgMHhlMDI0MjQsIDAuOTUpXG4gICAgICAuc2V0RGVwdGgoMjEpO1xuXG4gICAgbGV0IHNwcjogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSB8IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgICBpZiAodGhpcy5hbmltc1JlYWR5LmNlbnNvcl93YWxrKSB7XG4gICAgICBjb25zdCBzID0gdGhpcy5hZGQuc3ByaXRlKHN0YXJ0WCwgc3RhcnRZLCAnY2Vuc29yX3dhbGtfX2YwMDAnKS5zZXREZXB0aCgyMik7XG4gICAgICBjb25zdCBtZXRhID0gdGhpcy5hbmltTWV0YS5jZW5zb3Jfd2FsaztcbiAgICAgIHMuc2V0T3JpZ2luKG1ldGE/Lm9yaWdpbj8uWzBdID8/IDAuNSwgbWV0YT8ub3JpZ2luPy5bMV0gPz8gMC41KTtcbiAgICAgIHMucGxheSgnY2Vuc29yX3dhbGsnKTtcbiAgICAgIHNwciA9IHM7XG4gICAgfSBlbHNlIHtcbiAgICAgIHNwciA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShzdGFydFgsIHN0YXJ0WSwgJ2NlbnNvcl9zdGF0aWMnKVxuICAgICAgICAuc2V0U2NhbGUoNjggLyAyNTYpXG4gICAgICAgIC5zZXREZXB0aCgyMik7XG4gICAgfVxuXG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoc3RhcnRYLCBzdGFydFkgLSA0MiwgJ0lNUEVSSUFMIENFTlNPUicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNGRkYzREEnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDEzOSwgMzAsIDMwLCAwLjk1KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDIzKTtcblxuICAgIHRoaXMuY2Vuc29yID0ge1xuICAgICAgc3ByaXRlOiBzcHIsXG4gICAgICByaW5nLFxuICAgICAgbGFiZWwsXG4gICAgICBzcGVlZDogMjI1LFxuICAgICAgbGVhdmluZzogZmFsc2UsXG4gICAgICBleGl0VGFyZ2V0OiB7IHg6IDgwMCwgeTogMTIwIH0sXG4gICAgICBkb2NrQXBwbGllZDogZmFsc2UsXG4gICAgfTtcblxuICAgIHRoaXMuYnJpZGdlPy5hdWRpby5wbGF5R29uZygpO1xuICAgIHRoaXMuYnJpZGdlPy5vbkJhbm5lcihcbiAgICAgICdMYWJvcmVyIFVucmVzdCByZWFjaGVkIDEwMCUhIEltcGVyaWFsIENlbnNvciBhcnJpdmluZyB0byBhdWRpdCB5b3VyIGJ1cmVhdSEnLFxuICAgICAgJ2NyaW1zb24nLFxuICAgICAgMzAwMFxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGFwcGx5Q2Vuc29yUGVuYWx0eSgpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuY2Vuc29yKSByZXR1cm47XG4gICAgdGhpcy5jZW5zb3IuZG9ja0FwcGxpZWQgPSB0cnVlO1xuICAgIHRoaXMuY2Vuc29yLmxlYXZpbmcgPSB0cnVlO1xuXG4gICAgdGhpcy5hdWRpdHMrKztcbiAgICB0aGlzLnNjb3JlID0gTWF0aC5tYXgoMCwgdGhpcy5zY29yZSAtIDMwMCk7XG4gICAgdGhpcy5yYW5rID0gZ2V0UmFua0ZvclNjb3JlKHRoaXMuc2NvcmUpO1xuICAgIHRoaXMudW5yZXN0ID0gNjQ7IC8vIENvb2wgZG93biBzbGlnaHRseSBhZnRlciBwdW5pdGl2ZSBhdWRpdFxuXG4gICAgdGhpcy5icmlkZ2U/LmF1ZGlvLnBsYXlDZW5zb3JEb2NrKCk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjIwLCAwLjAwOCk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgIHRoaXMucGxheWVyWCxcbiAgICAgIHRoaXMucGxheWVyWSAtIDQ0LFxuICAgICAgYENFTlNPUiBBVURJVCAoJHt0aGlzLmF1ZGl0c30vJHtNQVhfQVVESVRTfSkgXHUwMEI3IC0zMDAgUFRTYCxcbiAgICAgICcjRkY2QjZCJ1xuICAgICk7XG5cbiAgICBpZiAodGhpcy5hdWRpdHMgPj0gTUFYX0FVRElUUykge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKGZhbHNlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5icmlkZ2U/Lm9uQmFubmVyKFxuICAgICAgICBgSW1wZXJpYWwgQ2Vuc29yIGRvY2tlZCAtMzAwIHB0cyEgKCR7dGhpcy5hdWRpdHN9LyR7TUFYX0FVRElUU30gQXVkaXRzKSBcdTIwMTQgRWFzZSBxdW90YXMhYCxcbiAgICAgICAgJ2NyaW1zb24nLFxuICAgICAgICAzMjAwXG4gICAgICApO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYWRkU2NvcmUoZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHByZXZSYW5rID0gdGhpcy5yYW5rO1xuICAgIHRoaXMuc2NvcmUgPSBNYXRoLm1heCgwLCB0aGlzLnNjb3JlICsgZGVsdGEpO1xuICAgIHRoaXMucmFuayA9IGdldFJhbmtGb3JTY29yZSh0aGlzLnNjb3JlKTtcbiAgICBpZiAodGhpcy5yYW5rICE9PSBwcmV2UmFuayAmJiBkZWx0YSA+IDApIHtcbiAgICAgIHRoaXMuYnJpZGdlPy5hdWRpby5wbGF5UHJvbW90aW9uKCk7XG4gICAgICB0aGlzLmJyaWRnZT8ub25CYW5uZXIoYEltcGVyaWFsIFByb21vdGlvbiEgUHJvbW90ZWQgdG8gJHt0aGlzLnJhbmt9IWAsICdnb2xkJywgMzAwMCk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KHRoaXMucGxheWVyWCwgdGhpcy5wbGF5ZXJZIC0gNTIsIGBQUk9NT1RFRDogJHt0aGlzLnJhbmt9YCwgJyNGRkUyOUEnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaEdhbWUodmljdG9yeTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMudmljdG9yeSA9IHZpY3Rvcnk7XG4gICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMubW92ZVRhcmdldCA9IG51bGw7XG4gICAgaWYgKHZpY3RvcnkpIHtcbiAgICAgIHRoaXMuYWRkU2NvcmUoNTAwKTtcbiAgICAgIHRoaXMuYnJpZGdlPy5hdWRpby5wbGF5UHJvbW90aW9uKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnJpZGdlPy5hdWRpby5wbGF5Q2Vuc29yRG9jaygpO1xuICAgIH1cbiAgICB0aGlzLnB1c2hIdWQoKTtcbiAgICB0aGlzLmJyaWRnZT8ub25HYW1lT3Zlcih2aWN0b3J5LCB0aGlzLnNjb3JlLCB0aGlzLnJhbmspO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIHRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzFBMTQwRScsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg0MCk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdHh0LFxuICAgICAgeTogeSAtIDQyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTE1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHR4dC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHB1c2hIdWQoKTogdm9pZCB7XG4gICAgdGhpcy5icmlkZ2U/Lm9uSHVkVXBkYXRlKHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5zY29yZSxcbiAgICAgIHJhbms6IHRoaXMucmFuayxcbiAgICAgIGNvbnZveXNEZWxpdmVyZWQ6IHRoaXMuY29udm95c0RlbGl2ZXJlZCxcbiAgICAgIGNvbnZveXNHb2FsOiBDT05WT1lTX0dPQUwsXG4gICAgICBzdHJldGNoZXNDb21wbGV0ZWQ6IHRoaXMuc3RyZXRjaGVzLmZpbHRlcigocykgPT4gcy5jb21wbGV0ZWQpLmxlbmd0aCxcbiAgICAgIHN0cmV0Y2hlc1RvdGFsOiB0aGlzLnN0cmV0Y2hlcy5sZW5ndGgsXG4gICAgICB1bnJlc3Q6IHRoaXMudW5yZXN0LFxuICAgICAgYXVkaXRzOiB0aGlzLmF1ZGl0cyxcbiAgICAgIG1heEF1ZGl0czogTUFYX0FVRElUUyxcbiAgICAgIHF1b3RhOiB0aGlzLnF1b3RhLFxuICAgICAgcmVsaWVmQ2hhcmdlczogdGhpcy5yZWxpZWZDaGFyZ2VzLFxuICAgICAgbXV0ZWQ6IHRoaXMuYnJpZGdlPy5hdWRpby5pc011dGVkKCkgPz8gZmFsc2UsXG4gICAgICB2aWN0b3J5OiB0aGlzLnZpY3RvcnksXG4gICAgICBzdGFuZGFyZGl6ZWRDb3VudDogdGhpcy5zdGFuZGFyZGl6ZWRDb3VudCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBnZXREZWJ1Z1N0YXRlKCkge1xuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICBsaXZlczogTWF0aC5tYXgoMCwgTUFYX0FVRElUUyAtIHRoaXMuYXVkaXRzKSxcbiAgICAgIHJhbms6IHRoaXMucmFuayxcbiAgICAgIHVucmVzdDogTWF0aC5yb3VuZCh0aGlzLnVucmVzdCksXG4gICAgICBjb252b3lzRGVsaXZlcmVkOiB0aGlzLmNvbnZveXNEZWxpdmVyZWQsXG4gICAgICBjb252b3lzR29hbDogQ09OVk9ZU19HT0FMLFxuICAgICAgc3RyZXRjaGVzQ29tcGxldGVkOiB0aGlzLnN0cmV0Y2hlcy5maWx0ZXIoKHMpID0+IHMuY29tcGxldGVkKS5sZW5ndGgsXG4gICAgICBxdW90YTogdGhpcy5xdW90YSxcbiAgICAgIGF1ZGl0czogdGhpcy5hdWRpdHMsXG4gICAgICByZWxpZWZDaGFyZ2VzOiB0aGlzLnJlbGllZkNoYXJnZXMsXG4gICAgICBib3R0bGVuZWNrQ291bnQ6IHRoaXMuYm90dGxlbmVja3MubGVuZ3RoLFxuICAgICAgY29udm95Q291bnQ6IHRoaXMuY29udm95cy5sZW5ndGgsXG4gICAgICBjZW5zb3JBY3RpdmU6IHRoaXMuY2Vuc29yICE9PSBudWxsLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5wbGF5ZXJYKSxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLnBsYXllclkpLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUgeyBRdW90YUNvbmZpZywgUXVvdGFNb2RlLCBSYW5rVGllciwgUm9hZE5vZGUsIFJvYWRTdHJldGNoRGVmIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXT1JMRF9XID0gMTYwMDtcbmV4cG9ydCBjb25zdCBXT1JMRF9IID0gOTAwO1xuZXhwb3J0IGNvbnN0IENPTlZPWVNfR09BTCA9IDE4O1xuZXhwb3J0IGNvbnN0IE1BWF9BVURJVFMgPSAzO1xuXG5leHBvcnQgY29uc3QgUk9BRF9OT0RFUzogUm9hZE5vZGVbXSA9IFtcbiAgLy8gTm9ydGhlcm4gV2FsbCBHYXJyaXNvbnNcbiAgeyBpZDogJ2dhcl93ZXN0JywgbmFtZTogJ0xpbnRhbyBHYXJyaXNvbicsIGtpbmQ6ICdnYXJyaXNvbicsIHg6IDM0MCwgeTogMTQyLCBzdGF0ZUxhYmVsOiAnTk9SVEggV0FMTCcgfSxcbiAgeyBpZDogJ2dhcl9jZW50ZXInLCBuYW1lOiAnSml1eXVhbiBHYXJyaXNvbicsIGtpbmQ6ICdnYXJyaXNvbicsIHg6IDgwMCwgeTogMTMyLCBzdGF0ZUxhYmVsOiAnTk9SVEggV0FMTCcgfSxcbiAgeyBpZDogJ2dhcl9lYXN0JywgbmFtZTogJ0xpYW9kb25nIEdhcnJpc29uJywga2luZDogJ2dhcnJpc29uJywgeDogMTI2MCwgeTogMTQyLCBzdGF0ZUxhYmVsOiAnTk9SVEggV0FMTCcgfSxcblxuICAvLyBJbXBlcmlhbCBDYXBpdGFsIEh1YlxuICB7IGlkOiAneGlhbnlhbmcnLCBuYW1lOiAnWGlhbnlhbmcgQ2FwaXRhbCcsIGtpbmQ6ICdjYXBpdGFsJywgeDogODAwLCB5OiA0OTIsIHN0YXRlTGFiZWw6ICdRSU4gSFVCJyB9LFxuXG4gIC8vIEZvcm1lciBXYXJyaW5nIFN0YXRlcyBSZWdpb25hbCBEZXBvdHNcbiAgeyBpZDogJ3poYW8nLCBuYW1lOiAnWmhhbyBEZXBvdCcsIGtpbmQ6ICdkZXBvdCcsIHg6IDQyMCwgeTogMzQyLCBzdGF0ZUxhYmVsOiAnWkhBTycgfSxcbiAgeyBpZDogJ3lhbicsIG5hbWU6ICdZYW4gRGVwb3QnLCBraW5kOiAnZGVwb3QnLCB4OiAxMTgwLCB5OiAzNDIsIHN0YXRlTGFiZWw6ICdZQU4nIH0sXG4gIHsgaWQ6ICd3ZWknLCBuYW1lOiAnV2VpIERlcG90Jywga2luZDogJ2RlcG90JywgeDogMjU1LCB5OiA2MTgsIHN0YXRlTGFiZWw6ICdXRUknIH0sXG4gIHsgaWQ6ICdoYW4nLCBuYW1lOiAnSGFuIERlcG90Jywga2luZDogJ2RlcG90JywgeDogNTYwLCB5OiA3NDUsIHN0YXRlTGFiZWw6ICdIQU4nIH0sXG4gIHsgaWQ6ICdjaHUnLCBuYW1lOiAnQ2h1IERlcG90Jywga2luZDogJ2RlcG90JywgeDogMTA0MCwgeTogNzQ1LCBzdGF0ZUxhYmVsOiAnQ0hVJyB9LFxuICB7IGlkOiAncWknLCBuYW1lOiAnUWkgRGVwb3QnLCBraW5kOiAnZGVwb3QnLCB4OiAxMzQ1LCB5OiA2MTgsIHN0YXRlTGFiZWw6ICdRSScgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBST0FEX1NUUkVUQ0hFUzogUm9hZFN0cmV0Y2hEZWZbXSA9IFtcbiAge1xuICAgIGlkOiAnc3RyZXRjaF93ZWknLFxuICAgIG5hbWU6ICdXZXN0ZXJuIFdlaSBDYXVzZXdheScsXG4gICAgZnJvbU5vZGVJZDogJ3dlaScsXG4gICAgdG9Ob2RlSWQ6ICd6aGFvJyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogMjU1LCB5OiA2MTggfSxcbiAgICAgIHsgeDogMzIwLCB5OiA0NzggfSxcbiAgICAgIHsgeDogNDIwLCB5OiAzNDIgfSxcbiAgICBdLFxuICAgIHJlcXVpcmVkQ29udmVyc2lvbnM6IDMsXG4gICAgdGFyZ2V0R2Fycmlzb25JZDogJ2dhcl93ZXN0JyxcbiAgICBjb252b3lQYXRoOiBbXG4gICAgICB7IHg6IDI1NSwgeTogNjE4IH0sXG4gICAgICB7IHg6IDMyMCwgeTogNDc4IH0sXG4gICAgICB7IHg6IDQyMCwgeTogMzQyIH0sXG4gICAgICB7IHg6IDM3NSwgeTogMjM1IH0sXG4gICAgICB7IHg6IDM0MCwgeTogMTQyIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3RyZXRjaF96aGFvJyxcbiAgICBuYW1lOiAnTGludGFvIEZyb250aWVyIFNwdXInLFxuICAgIGZyb21Ob2RlSWQ6ICd6aGFvJyxcbiAgICB0b05vZGVJZDogJ2dhcl93ZXN0JyxcbiAgICBwb2ludHM6IFtcbiAgICAgIHsgeDogNDIwLCB5OiAzNDIgfSxcbiAgICAgIHsgeDogMzc1LCB5OiAyMzUgfSxcbiAgICAgIHsgeDogMzQwLCB5OiAxNDIgfSxcbiAgICBdLFxuICAgIHJlcXVpcmVkQ29udmVyc2lvbnM6IDMsXG4gICAgdGFyZ2V0R2Fycmlzb25JZDogJ2dhcl93ZXN0JyxcbiAgICBjb252b3lQYXRoOiBbXG4gICAgICB7IHg6IDQyMCwgeTogMzQyIH0sXG4gICAgICB7IHg6IDM3NSwgeTogMjM1IH0sXG4gICAgICB7IHg6IDM0MCwgeTogMTQyIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3RyZXRjaF9oYW4nLFxuICAgIG5hbWU6ICdIYW4tWGlhbnlhbmcgVHJ1bmsnLFxuICAgIGZyb21Ob2RlSWQ6ICdoYW4nLFxuICAgIHRvTm9kZUlkOiAneGlhbnlhbmcnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiA1NjAsIHk6IDc0NSB9LFxuICAgICAgeyB4OiA2NzUsIHk6IDYyMCB9LFxuICAgICAgeyB4OiA4MDAsIHk6IDQ5MiB9LFxuICAgIF0sXG4gICAgcmVxdWlyZWRDb252ZXJzaW9uczogMyxcbiAgICB0YXJnZXRHYXJyaXNvbklkOiAnZ2FyX2NlbnRlcicsXG4gICAgY29udm95UGF0aDogW1xuICAgICAgeyB4OiA1NjAsIHk6IDc0NSB9LFxuICAgICAgeyB4OiA2NzUsIHk6IDYyMCB9LFxuICAgICAgeyB4OiA4MDAsIHk6IDQ5MiB9LFxuICAgICAgeyB4OiA4MDAsIHk6IDMxMiB9LFxuICAgICAgeyB4OiA4MDAsIHk6IDEzMiB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3N0cmV0Y2hfc3RyYWlnaHQnLFxuICAgIG5hbWU6ICdJbXBlcmlhbCBTdHJhaWdodCBSb2FkJyxcbiAgICBmcm9tTm9kZUlkOiAneGlhbnlhbmcnLFxuICAgIHRvTm9kZUlkOiAnZ2FyX2NlbnRlcicsXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDgwMCwgeTogNDkyIH0sXG4gICAgICB7IHg6IDgwMCwgeTogMzEyIH0sXG4gICAgICB7IHg6IDgwMCwgeTogMTMyIH0sXG4gICAgXSxcbiAgICByZXF1aXJlZENvbnZlcnNpb25zOiAzLFxuICAgIHRhcmdldEdhcnJpc29uSWQ6ICdnYXJfY2VudGVyJyxcbiAgICBjb252b3lQYXRoOiBbXG4gICAgICB7IHg6IDgwMCwgeTogNDkyIH0sXG4gICAgICB7IHg6IDgwMCwgeTogMzEyIH0sXG4gICAgICB7IHg6IDgwMCwgeTogMTMyIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3RyZXRjaF9jaHUnLFxuICAgIG5hbWU6ICdTb3V0aGVybiBDaHUgSGlnaHdheScsXG4gICAgZnJvbU5vZGVJZDogJ2NodScsXG4gICAgdG9Ob2RlSWQ6ICd4aWFueWFuZycsXG4gICAgcG9pbnRzOiBbXG4gICAgICB7IHg6IDEwNDAsIHk6IDc0NSB9LFxuICAgICAgeyB4OiA5MjUsIHk6IDYyMCB9LFxuICAgICAgeyB4OiA4MDAsIHk6IDQ5MiB9LFxuICAgIF0sXG4gICAgcmVxdWlyZWRDb252ZXJzaW9uczogMyxcbiAgICB0YXJnZXRHYXJyaXNvbklkOiAnZ2FyX2NlbnRlcicsXG4gICAgY29udm95UGF0aDogW1xuICAgICAgeyB4OiAxMDQwLCB5OiA3NDUgfSxcbiAgICAgIHsgeDogOTI1LCB5OiA2MjAgfSxcbiAgICAgIHsgeDogODAwLCB5OiA0OTIgfSxcbiAgICAgIHsgeDogODAwLCB5OiAzMTIgfSxcbiAgICAgIHsgeDogODAwLCB5OiAxMzIgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzdHJldGNoX3FpX3lhbicsXG4gICAgbmFtZTogJ0Vhc3Rlcm4gUWktWWFuIFR1cm5waWtlJyxcbiAgICBmcm9tTm9kZUlkOiAncWknLFxuICAgIHRvTm9kZUlkOiAnZ2FyX2Vhc3QnLFxuICAgIHBvaW50czogW1xuICAgICAgeyB4OiAxMzQ1LCB5OiA2MTggfSxcbiAgICAgIHsgeDogMTI2MCwgeTogNDc1IH0sXG4gICAgICB7IHg6IDExODAsIHk6IDM0MiB9LFxuICAgICAgeyB4OiAxMjIyLCB5OiAyMzUgfSxcbiAgICAgIHsgeDogMTI2MCwgeTogMTQyIH0sXG4gICAgXSxcbiAgICByZXF1aXJlZENvbnZlcnNpb25zOiA0LFxuICAgIHRhcmdldEdhcnJpc29uSWQ6ICdnYXJfZWFzdCcsXG4gICAgY29udm95UGF0aDogW1xuICAgICAgeyB4OiAxMzQ1LCB5OiA2MTggfSxcbiAgICAgIHsgeDogMTI2MCwgeTogNDc1IH0sXG4gICAgICB7IHg6IDExODAsIHk6IDM0MiB9LFxuICAgICAgeyB4OiAxMjIyLCB5OiAyMzUgfSxcbiAgICAgIHsgeDogMTI2MCwgeTogMTQyIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbi8vIENyb3NzLWxpbmtzIGRyYXduIG9uIHRoZSBtYXAgc28gdGhlIGluc3BlY3RvciBjYW4gdHJhdmVyc2UgbGF0ZXJhbGx5IGNsZWFubHlcbmV4cG9ydCBjb25zdCBDUk9TU19ST0FEUzogQXJyYXk8QXJyYXk8eyB4OiBudW1iZXI7IHk6IG51bWJlciB9Pj4gPSBbXG4gIFtcbiAgICB7IHg6IDQyMCwgeTogMzQyIH0sXG4gICAgeyB4OiA2MTAsIHk6IDQxOCB9LFxuICAgIHsgeDogODAwLCB5OiA0OTIgfSxcbiAgXSxcbiAgW1xuICAgIHsgeDogODAwLCB5OiA0OTIgfSxcbiAgICB7IHg6IDk5MCwgeTogNDE4IH0sXG4gICAgeyB4OiAxMTgwLCB5OiAzNDIgfSxcbiAgXSxcbiAgW1xuICAgIHsgeDogNTYwLCB5OiA3NDUgfSxcbiAgICB7IHg6IDgwMCwgeTogNzY1IH0sXG4gICAgeyB4OiAxMDQwLCB5OiA3NDUgfSxcbiAgXSxcbl07XG5cbmV4cG9ydCBjb25zdCBRVU9UQV9DT05GSUdTOiBSZWNvcmQ8UXVvdGFNb2RlLCBRdW90YUNvbmZpZz4gPSB7XG4gIGxlbmllbnQ6IHtcbiAgICBtb2RlOiAnbGVuaWVudCcsXG4gICAgbGFiZWw6ICdMZW5pZW50JyxcbiAgICBjb252b3lTcGVlZE11bHQ6IDAuODUsXG4gICAgc3RhbXBUaW1lTXVsdDogMS4xNSxcbiAgICB1bnJlc3RQZXJTZWM6IC0xLjgsXG4gICAgc3RhbXBVbnJlc3REZWx0YTogLTEuNSxcbiAgICBzcGF3blJhdGVNdWx0OiAwLjg1LFxuICAgIHNjb3JlTXVsdDogMC45LFxuICB9LFxuICBzdGFuZGFyZDoge1xuICAgIG1vZGU6ICdzdGFuZGFyZCcsXG4gICAgbGFiZWw6ICdTdGFuZGFyZCcsXG4gICAgY29udm95U3BlZWRNdWx0OiAxLjE1LFxuICAgIHN0YW1wVGltZU11bHQ6IDEuMCxcbiAgICB1bnJlc3RQZXJTZWM6IDAuNDUsXG4gICAgc3RhbXBVbnJlc3REZWx0YTogMS40LFxuICAgIHNwYXduUmF0ZU11bHQ6IDEuMDUsXG4gICAgc2NvcmVNdWx0OiAxLjAsXG4gIH0sXG4gIGhhcnNoOiB7XG4gICAgbW9kZTogJ2hhcnNoJyxcbiAgICBsYWJlbDogJ0hhcnNoIExlZ2FsaXN0JyxcbiAgICBjb252b3lTcGVlZE11bHQ6IDEuNjUsXG4gICAgc3RhbXBUaW1lTXVsdDogMC42NSxcbiAgICB1bnJlc3RQZXJTZWM6IDIuODUsXG4gICAgc3RhbXBVbnJlc3REZWx0YTogNC41LFxuICAgIHNwYXduUmF0ZU11bHQ6IDEuMzIsXG4gICAgc2NvcmVNdWx0OiAxLjI1LFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFJBTktfVElFUlM6IFJhbmtUaWVyW10gPSBbXG4gIHsgbWluU2NvcmU6IDAsIHRpdGxlOiAnSnVuaW9yIFJvYWQgV2FyZGVuJyB9LFxuICB7IG1pblNjb3JlOiA5MDAsIHRpdGxlOiAnQnJvbnplIEdhdWdlIE92ZXJzZWVyJyB9LFxuICB7IG1pblNjb3JlOiAyMDAwLCB0aXRsZTogJ0hpZ2h3YXkgSW50ZW5kYW50JyB9LFxuICB7IG1pblNjb3JlOiAzNDAwLCB0aXRsZTogJ0ltcGVyaWFsIFN0YW5kYXJkaXplcicgfSxcbiAgeyBtaW5TY29yZTogNTIwMCwgdGl0bGU6ICdHcmFuZCBDaGFuY2VsbG9yIG9mIFJvYWRzJyB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFJhbmtGb3JTY29yZShzY29yZTogbnVtYmVyKTogc3RyaW5nIHtcbiAgbGV0IHJhbmsgPSBSQU5LX1RJRVJTWzBdLnRpdGxlO1xuICBmb3IgKGNvbnN0IHRpZXIgb2YgUkFOS19USUVSUykge1xuICAgIGlmIChzY29yZSA+PSB0aWVyLm1pblNjb3JlKSB7XG4gICAgICByYW5rID0gdGllci50aXRsZTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJhbms7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzYW1wbGVQb2x5bGluZShcbiAgcG9pbnRzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyIH0+LFxuICB0OiBudW1iZXJcbik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IGFuZ2xlOiBudW1iZXIgfSB7XG4gIGlmIChwb2ludHMubGVuZ3RoIDwgMikge1xuICAgIHJldHVybiB7IHg6IHBvaW50c1swXT8ueCA/PyAwLCB5OiBwb2ludHNbMF0/LnkgPz8gMCwgYW5nbGU6IC1NYXRoLlBJIC8gMiB9O1xuICB9XG4gIGNvbnN0IHNlZ0xlbmd0aHM6IG51bWJlcltdID0gW107XG4gIGxldCB0b3RhbCA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgIGNvbnN0IGR4ID0gcG9pbnRzW2kgKyAxXS54IC0gcG9pbnRzW2ldLng7XG4gICAgY29uc3QgZHkgPSBwb2ludHNbaSArIDFdLnkgLSBwb2ludHNbaV0ueTtcbiAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KGR4LCBkeSk7XG4gICAgc2VnTGVuZ3Rocy5wdXNoKGxlbik7XG4gICAgdG90YWwgKz0gbGVuO1xuICB9XG4gIGNvbnN0IHRhcmdldERpc3QgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB0KSkgKiB0b3RhbDtcbiAgbGV0IGFjYyA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgc2VnTGVuZ3Rocy5sZW5ndGg7IGkrKykge1xuICAgIGNvbnN0IHNlZ0xlbiA9IHNlZ0xlbmd0aHNbaV07XG4gICAgaWYgKGFjYyArIHNlZ0xlbiA+PSB0YXJnZXREaXN0IHx8IGkgPT09IHNlZ0xlbmd0aHMubGVuZ3RoIC0gMSkge1xuICAgICAgY29uc3QgbG9jYWxUID0gc2VnTGVuID4gMCA/ICh0YXJnZXREaXN0IC0gYWNjKSAvIHNlZ0xlbiA6IDA7XG4gICAgICBjb25zdCBwMCA9IHBvaW50c1tpXTtcbiAgICAgIGNvbnN0IHAxID0gcG9pbnRzW2kgKyAxXTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHg6IHAwLnggKyAocDEueCAtIHAwLngpICogbG9jYWxULFxuICAgICAgICB5OiBwMC55ICsgKHAxLnkgLSBwMC55KSAqIGxvY2FsVCxcbiAgICAgICAgYW5nbGU6IE1hdGguYXRhbjIocDEueSAtIHAwLnksIHAxLnggLSBwMC54KSxcbiAgICAgIH07XG4gICAgfVxuICAgIGFjYyArPSBzZWdMZW47XG4gIH1cbiAgY29uc3QgbGFzdCA9IHBvaW50c1twb2ludHMubGVuZ3RoIC0gMV07XG4gIHJldHVybiB7IHg6IGxhc3QueCwgeTogbGFzdC55LCBhbmdsZTogLU1hdGguUEkgLyAyIH07XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdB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
