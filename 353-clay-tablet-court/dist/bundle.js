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

  // ../tmp/pf-build-phaser-shim-bPmKIn/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-bPmKIn/phaser-global-shim.cjs"(exports, module) {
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
    bgm: "assets/audio/babylon_court_bgm.mp3",
    tablet_tap: "assets/audio/sfx_tablet_tap.wav",
    stele_chisel: "assets/audio/sfx_stele_chisel.wav",
    seal_stamp: "assets/audio/sfx_seal_stamp.wav",
    correct_ruling: "assets/audio/sfx_correct_ruling.wav",
    wrong_class: "assets/audio/sfx_wrong_class.wav",
    unrest: "assets/audio/sfx_unrest.wav"
  };
  var CourtAudio = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.78,
        muteStorageKey: "clay_tablet_court_muted",
        defaultSfxMinGapMs: 40
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.manager.load(TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      try {
        this.manager.unlock();
        if (!this.bgmStarted) {
          this.bgmStarted = true;
          this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
        }
      } catch {
      }
    }
    playSfx(key, volume = 0.85) {
      try {
        this.manager.unlock();
        this.manager.playSfx(key, { volume, jitter: 0.04 });
      } catch {
      }
    }
    toggleMute() {
      const muted = this.manager.toggleMute();
      return muted;
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/scenes/CourtroomScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var CourtroomScene = class extends import_phaser.default.Scene {
    bg;
    stele;
    magistrate;
    plaintiffShadow;
    defendantShadow;
    plaintiffSprite;
    defendantSprite;
    sealSprite;
    unrestOverlay;
    torches = [];
    dustMotes = [];
    elapsed = 0;
    unrestFlash = 0;
    stelePulse = 0;
    readyCallback;
    bgRect = { x: 0, y: 0, w: 1280, h: 720, scale: 1 };
    onResizeBound;
    constructor() {
      super({ key: "CourtroomScene" });
    }
    setReadyCallback(cb) {
      this.readyCallback = cb;
    }
    preload() {
      this.load.image("courtroom_bg", "assets/backgrounds/courtroom_bg.png");
      this.load.image("magistrate", "assets/sprites/magistrate.png");
      this.load.image("basalt_stele", "assets/sprites/basalt_stele.png");
      this.load.image("noble_awilu", "assets/sprites/noble_awilu.png");
      this.load.image("commoner_mushkenu", "assets/sprites/commoner_mushkenu.png");
      this.load.image("merchant", "assets/sprites/merchant.png");
      this.load.image("enslaved_wardu", "assets/sprites/enslaved_wardu.png");
      this.load.image("royal_seal", "assets/sprites/royal_seal.png");
    }
    create() {
      this.elapsed = 0;
      this.unrestFlash = 0;
      this.stelePulse = 0;
      this.torches = [];
      this.dustMotes = [];
      this.bg = this.add.image(0, 0, "courtroom_bg").setOrigin(0.5, 0.5).setDepth(0);
      const torchCoords = [
        { normX: 0.456, normY: 0.165, phase: 0 },
        { normX: 0.778, normY: 0.305, phase: 2.1 }
      ];
      for (const tc of torchCoords) {
        const halo = this.add.circle(0, 0, 120, 16754237, 0.22).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(2);
        const core = this.add.circle(0, 0, 44, 16768901, 0.34).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(3);
        this.torches.push({ halo, core, ...tc });
      }
      this.stele = this.add.image(0, 0, "basalt_stele").setOrigin(0.5, 1).setDepth(5);
      this.magistrate = this.add.image(0, 0, "magistrate").setOrigin(0.5, 1).setDepth(6);
      this.plaintiffShadow = this.add.ellipse(0, 0, 74, 22, 788485, 0.42).setDepth(7).setVisible(false);
      this.defendantShadow = this.add.ellipse(0, 0, 74, 22, 788485, 0.42).setDepth(7).setVisible(false);
      this.plaintiffSprite = this.add.image(0, 0, "noble_awilu").setOrigin(0.5, 1).setDepth(8).setVisible(false);
      this.defendantSprite = this.add.image(0, 0, "commoner_mushkenu").setOrigin(0.5, 1).setDepth(8).setVisible(false);
      this.sealSprite = this.add.image(0, 0, "royal_seal").setOrigin(0.5, 0.5).setDepth(14).setAlpha(0).setVisible(false);
      for (let i = 0; i < 24; i++) {
        const dot = this.add.circle(
          import_phaser.default.Math.Between(0, this.scale.width),
          import_phaser.default.Math.Between(0, this.scale.height),
          import_phaser.default.Math.FloatBetween(1.4, 3),
          16308108,
          0.35
        ).setBlendMode(import_phaser.default.BlendModes.ADD).setDepth(9);
        this.dustMotes.push({
          dot,
          vx: import_phaser.default.Math.FloatBetween(-6, 8),
          vy: import_phaser.default.Math.FloatBetween(-10, -3),
          baseAlpha: import_phaser.default.Math.FloatBetween(0.18, 0.42),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.unrestOverlay = this.add.rectangle(0, 0, this.scale.width, this.scale.height, 13117472, 0).setOrigin(0, 0).setDepth(12);
      this.layoutScene(this.scale.width, this.scale.height);
      this.onResizeBound = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
      if (this.readyCallback) {
        this.readyCallback();
      }
    }
    stepSimulation(dtSeconds) {
      this.elapsed += dtSeconds;
      for (const torch of this.torches) {
        const flicker = Math.sin(this.elapsed * 7.2 + torch.phase) * 0.08 + Math.sin(this.elapsed * 13.7 + torch.phase * 1.7) * 0.05;
        torch.halo.setScale(1 + flicker);
        torch.halo.setAlpha(0.2 + flicker * 0.5);
        torch.core.setScale(1 + flicker * 1.2);
        torch.core.setAlpha(0.32 + flicker * 0.6);
      }
      const breath = Math.sin(this.elapsed * 2.1) * 0.012;
      if (this.magistrate) {
        const baseScale = this.magistrate.getData("baseScale") || 0.45;
        this.magistrate.setScale(baseScale, baseScale * (1 + breath));
      }
      if (this.stelePulse > 0) {
        this.stelePulse = Math.max(0, this.stelePulse - dtSeconds * 1.8);
        const glow = 1 + this.stelePulse * 0.06;
        const baseScale = this.stele.getData("baseScale") || 0.46;
        this.stele.setScale(baseScale * glow);
      }
      if (this.unrestFlash > 0) {
        this.unrestFlash = Math.max(0, this.unrestFlash - dtSeconds * 1.4);
        this.unrestOverlay.setFillStyle(13117472, this.unrestFlash * 0.34);
      }
      const w = this.scale.width;
      const h = this.scale.height;
      for (const mote of this.dustMotes) {
        mote.dot.x += mote.vx * dtSeconds;
        mote.dot.y += mote.vy * dtSeconds;
        if (mote.dot.y < -10) mote.dot.y = h + 10;
        if (mote.dot.x < -10) mote.dot.x = w + 10;
        if (mote.dot.x > w + 10) mote.dot.x = -10;
        mote.dot.setAlpha(mote.baseAlpha * (0.65 + 0.35 * Math.sin(this.elapsed * 2.4 + mote.phase)));
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.stepSimulation(dt);
    }
    setLitigants(plaintiffKey, defendantKey) {
      if (!this.plaintiffSprite || !this.defendantSprite) return;
      this.plaintiffSprite.setTexture(plaintiffKey).setVisible(true);
      this.defendantSprite.setTexture(defendantKey).setVisible(true);
      this.plaintiffShadow.setVisible(true);
      this.defendantShadow.setVisible(true);
      this.plaintiffSprite.setFlipX(false);
      this.defendantSprite.setFlipX(true);
      this.positionCharacters();
      const pTargetX = this.plaintiffSprite.x;
      const dTargetX = this.defendantSprite.x;
      this.plaintiffSprite.setX(pTargetX - 42).setAlpha(0);
      this.defendantSprite.setX(dTargetX + 42).setAlpha(0);
      this.tweens.killTweensOf([this.plaintiffSprite, this.defendantSprite]);
      this.tweens.add({
        targets: this.plaintiffSprite,
        x: pTargetX,
        alpha: 1,
        duration: 320,
        ease: "Cubic.easeOut"
      });
      this.tweens.add({
        targets: this.defendantSprite,
        x: dTargetX,
        alpha: 1,
        duration: 320,
        ease: "Cubic.easeOut"
      });
    }
    hideLitigants() {
      if (!this.plaintiffSprite) return;
      this.plaintiffSprite.setVisible(false);
      this.defendantSprite.setVisible(false);
      this.plaintiffShadow.setVisible(false);
      this.defendantShadow.setVisible(false);
    }
    pulseStele() {
      this.stelePulse = 1;
    }
    playRulingEffect(outcome) {
      if (!this.sealSprite) return;
      const cx = this.scale.width * 0.5;
      const cy = Math.max(92, this.scale.height * 0.2);
      this.tweens.killTweensOf(this.sealSprite);
      this.sealSprite.setPosition(cx, cy).setVisible(true).setAlpha(0).setScale(1.1).setRotation(-0.18);
      if (outcome === "exact") {
        this.sealSprite.clearTint();
      } else if (outcome === "arbitrary") {
        this.sealSprite.setTint(16742246);
        this.unrestFlash = 1;
        this.cameras.main.shake(320, 9e-3);
      } else {
        this.sealSprite.setTint(16764791);
        this.cameras.main.shake(160, 4e-3);
      }
      const targetScale = Math.min(0.46, this.scale.height * 0.16 / 256);
      this.tweens.add({
        targets: this.sealSprite,
        alpha: 0.96,
        scale: targetScale,
        rotation: 0,
        duration: 240,
        ease: "Back.easeOut",
        onComplete: () => {
          this.tweens.add({
            targets: this.sealSprite,
            alpha: 0,
            delay: 650,
            duration: 350,
            ease: "Sine.easeIn",
            onComplete: () => {
              this.sealSprite.setVisible(false);
            }
          });
        }
      });
    }
    layoutScene(width, height) {
      if (!this.bg) return;
      const texW = 2048;
      const texH = 1024;
      const scale = Math.max(width / texW, height / texH);
      const drawW = texW * scale;
      const drawH = texH * scale;
      const centerX = width * 0.5;
      const centerY = Math.min(height * 0.58, drawH * 0.5);
      this.bg.setPosition(centerX, centerY).setScale(scale);
      this.bgRect = {
        x: centerX - drawW * 0.5,
        y: centerY - drawH * 0.5,
        w: drawW,
        h: drawH,
        scale
      };
      this.unrestOverlay.setSize(width, height);
      for (const torch of this.torches) {
        const tx = this.bgRect.x + this.bgRect.w * torch.normX;
        const ty = this.bgRect.y + this.bgRect.h * torch.normY;
        torch.halo.setPosition(tx, ty).setRadius(110 * scale);
        torch.core.setPosition(tx, ty).setRadius(38 * scale);
      }
      this.positionCharacters();
    }
    positionCharacters() {
      const s = this.bgRect.scale;
      const steleScale = 0.42 * s;
      const magScale = 0.44 * s;
      const litScale = 0.48 * s;
      const steleX = this.bgRect.x + this.bgRect.w * 0.535;
      const steleY = this.bgRect.y + this.bgRect.h * 0.305;
      this.stele.setPosition(steleX, steleY).setScale(steleScale).setData("baseScale", steleScale);
      const magX = this.bgRect.x + this.bgRect.w * 0.625;
      const magY = this.bgRect.y + this.bgRect.h * 0.315;
      this.magistrate.setPosition(magX, magY).setScale(magScale).setData("baseScale", magScale);
      const pX = this.bgRect.x + this.bgRect.w * 0.31;
      const pY = this.bgRect.y + this.bgRect.h * 0.355;
      this.plaintiffSprite.setPosition(pX, pY).setScale(litScale * 0.94);
      this.plaintiffShadow.setPosition(pX, pY - 5 * s).setScale(s * 0.9);
      const dX = this.bgRect.x + this.bgRect.w * 0.415;
      const dY = this.bgRect.y + this.bgRect.h * 0.365;
      this.defendantSprite.setPosition(dX, dY).setScale(litScale * 0.94);
      this.defendantShadow.setPosition(dX, dY - 5 * s).setScale(s * 0.9);
    }
  };

  // src/data/cases.ts
  var COURT_CASES = [
    {
      id: "case_1_collapsed_storehouse",
      title: "The Collapsed Mud-Brick Storehouse",
      category: "Property",
      summary: "A newly built grain storehouse wall collapsed during the night, crushing 12 sacks of barley. Fortunately, no one was inside or injured.",
      relevantLawCode: "\xA7 232",
      relevantLawExcerpt: "\xA7 232: When a poorly built structure collapses and destroys goods (with no loss of life), the builder must replace all ruined goods and rebuild the fallen wall at his own expense.",
      plaintiff: {
        name: "Enlil-Bani",
        occupation: "Estate Owner",
        socialClass: "Awilu",
        spriteKey: "noble_awilu",
        testimony: "\u201CBuilder Rim-Sin used damp mud bricks! The wall caved in and ruined twelve sacks of my finest barley.\u201D"
      },
      defendant: {
        name: "Rim-Sin",
        occupation: "Master Builder",
        socialClass: "Mushkenu",
        spriteKey: "commoner_mushkenu",
        testimony: "\u201CI admit my mortar was hasty, Magistrate\u2014yet no one was hurt! Surely I should not lose my life over grain.\u201D"
      },
      options: [
        {
          id: "c1_prop_harsh",
          text: "Apply \xA7 229: Sentence the builder to death for constructing a collapsing wall.",
          outcomeType: "wrong_prop",
          deltaStability: -10,
          deltaMerchant: -8,
          deltaConsistency: -10,
          headline: "Disproportionate Ruling",
          feedback: "Too harsh! \xA7 229 applies only when a collapse kills the homeowner. Because only barley and a wall were damaged, \xA7 232 requires material restitution, not execution."
        },
        {
          id: "c1_exact",
          text: "Apply \xA7 232: Order Rim-Sin to replace all 12 barley sacks and rebuild the wall at his own cost.",
          outcomeType: "exact",
          deltaStability: 6,
          deltaMerchant: 6,
          deltaConsistency: 12,
          headline: "Statutory Ruling Upheld",
          feedback: "Exact match! Under \xA7 232, when negligence damages only goods and walls, proportionality means full material replacement and rebuilding\u2014no more, no less."
        },
        {
          id: "c1_wrong_class",
          text: "Order the noble homeowner to pay half the repair cost since he hired a Mushkenu builder.",
          outcomeType: "wrong_class",
          deltaStability: -8,
          deltaMerchant: -6,
          deltaConsistency: -9,
          headline: "Misapplied Responsibility",
          feedback: "The Code holds builders strictly responsible for faulty construction regardless of the client\u2019s wealth. Check \xA7 232 on the Property stele."
        },
        {
          id: "c1_arbitrary",
          text: "Ignore the stele and order both men to split the ruined barley in silence.",
          outcomeType: "arbitrary",
          deltaStability: -24,
          deltaMerchant: -16,
          deltaConsistency: -20,
          headline: "Public Unrest \u2014 Arbitrary Ruling!",
          feedback: "Citizens protest outside the gate! Ignoring the public basalt stele destroys trust in written law, which was carved specifically so judges could not invent rules on a whim."
        }
      ]
    },
    {
      id: "case_2_flooded_barley",
      title: "The Breached Euphrates Canal Dike",
      category: "Agriculture",
      summary: "Spring snowmelt swelled the canal. Farmer Nur-Adad failed to repair cracks in his section of the dike, and floodwaters washed away his neighbor\u2019s barley field.",
      relevantLawCode: "\xA7 53",
      relevantLawExcerpt: "\xA7 53: If a farmer fails to strengthen his irrigation dike and the breach floods his neighbor\u2019s field, he must replace the ruined grain in full.",
      plaintiff: {
        name: "Warad-Sin",
        occupation: "Barley Farmer",
        socialClass: "Mushkenu",
        spriteKey: "commoner_mushkenu",
        testimony: "\u201CI warned Nur-Adad twice about his crumbling earthen bank! Now my entire spring barley crop is drowned.\u201D"
      },
      defendant: {
        name: "Nur-Adad",
        occupation: "Canal Landholder",
        socialClass: "Awilu",
        spriteKey: "noble_awilu",
        testimony: "\u201CThe Euphrates rises every spring! Why should an Awilu pay full grain to a commoner over river mud?\u201D"
      },
      options: [
        {
          id: "c2_exact",
          text: "Apply \xA7 53: Order Nur-Adad to repay the full harvest of ruined barley to Warad-Sin.",
          outcomeType: "exact",
          deltaStability: 7,
          deltaMerchant: 5,
          deltaConsistency: 12,
          headline: "Statutory Ruling Upheld",
          feedback: "Well judged! Babylon\u2019s survival depended on shared irrigation canals. \xA7 53 requires full grain restitution from any negligent dike owner."
        },
        {
          id: "c2_wrong_class",
          text: "Excuse Nur-Adad from paying grain because he is an Awilu and Warad-Sin is only a Mushkenu.",
          outcomeType: "wrong_class",
          deltaStability: -12,
          deltaMerchant: -6,
          deltaConsistency: -10,
          headline: "Misapplied Social Class",
          feedback: "While social class mattered in injury cases, \xA7 53 does not excuse nobles from maintaining irrigation dikes. Unchecked floods threaten the whole city."
        },
        {
          id: "c2_wrong_prop",
          text: "Fine Nur-Adad just 2 shekels of silver as a symbolic warning.",
          outcomeType: "wrong_prop",
          deltaStability: -9,
          deltaMerchant: -5,
          deltaConsistency: -9,
          headline: "Disproportionate Ruling",
          feedback: "Too lenient! A tiny token fine leaves Warad-Sin unable to feed his family. \xA7 53 requires replacing the entire lost barley harvest."
        },
        {
          id: "c2_arbitrary",
          text: "Blame the river spirits and seize both farms for the royal treasury.",
          outcomeType: "arbitrary",
          deltaStability: -26,
          deltaMerchant: -14,
          deltaConsistency: -20,
          headline: "Public Unrest \u2014 Arbitrary Ruling!",
          feedback: "Outrage erupts in the courtyard! Seizing farms without a written statute violates the core purpose of Hammurabi\u2019s public code: predictable, written justice."
        }
      ]
    },
    {
      id: "case_3_unsealed_receipt",
      title: "The Unsealed Silver Caravan",
      category: "Commerce",
      summary: "Caravan merchant Shamash-Hazir entrusted 15 shekels of wool to trading agent Iddin-Dagan. Iddin-Dagan claims he already repaid the silver, but he holds no sealed clay receipt.",
      relevantLawCode: "\xA7 104",
      relevantLawExcerpt: "\xA7 104: A trading agent must obtain a sealed clay receipt when repaying a merchant. Without a sealed receipt, unrecorded repayments cannot be claimed in court.",
      plaintiff: {
        name: "Shamash-Hazir",
        occupation: "Caravan Merchant",
        socialClass: "Awilu",
        spriteKey: "merchant",
        testimony: "\u201CHere is our original contract tablet for 15 shekels of wool. Iddin-Dagan has brought me neither silver nor a sealed receipt!\u201D"
      },
      defendant: {
        name: "Iddin-Dagan",
        occupation: "Trading Agent",
        socialClass: "Mushkenu",
        spriteKey: "commoner_mushkenu",
        testimony: "\u201CI handed him the silver at the city gate last month! We were in a rush, so I did not ask for a sealed clay receipt.\u201D"
      },
      options: [
        {
          id: "c3_wrong_prop",
          text: "Apply \xA7 107: Force the merchant to pay the agent 6 times the silver for denying payment.",
          outcomeType: "wrong_prop",
          deltaStability: -8,
          deltaMerchant: -16,
          deltaConsistency: -10,
          headline: "Misapplied Commerce Statute",
          feedback: "Merchants are alarmed! \xA7 107 only applies when the agent proves repayment with witnesses or a seal. Without a sealed receipt, \xA7 104 governs the dispute."
        },
        {
          id: "c3_arbitrary",
          text: "Flip a bronze scale weight to decide who is telling the truth.",
          outcomeType: "arbitrary",
          deltaStability: -24,
          deltaMerchant: -20,
          deltaConsistency: -20,
          headline: "Public Unrest \u2014 Arbitrary Ruling!",
          feedback: "Caravan guilds protest! Deciding commercial contracts by chance undermines written record-keeping and drives trade away from Babylon."
        },
        {
          id: "c3_exact",
          text: "Apply \xA7 104: Rule for the merchant because unsealed repayments cannot be claimed in court.",
          outcomeType: "exact",
          deltaStability: 5,
          deltaMerchant: 10,
          deltaConsistency: 12,
          headline: "Statutory Ruling Upheld",
          feedback: "Consistent with \xA7 104! Requiring sealed clay receipts made long-distance Mesopotamian trade verifiable and prevented endless word-against-word disputes."
        },
        {
          id: "c3_wrong_class",
          text: "Cancel the debt because commoner agents should not have to keep clay receipts.",
          outcomeType: "wrong_class",
          deltaStability: -8,
          deltaMerchant: -14,
          deltaConsistency: -10,
          headline: "Misapplied Commercial Rule",
          feedback: "Contract rules applied strictly to all trading agents under \xA7 104 so merchants could trust caravan agreements."
        }
      ]
    },
    {
      id: "case_4_market_scuffle",
      title: "The Market Square Bone-Break",
      category: "Injury",
      summary: "During a heated argument over a pottery stall, noble Bel-Marduk struck potter Sin-Iqisha with a bronze staff, breaking the potter\u2019s arm.",
      relevantLawCode: "\xA7 198",
      relevantLawExcerpt: "\xA7 198: If an Awilu (noble) breaks the bone or puts out the eye of a Mushkenu (commoner), he pays 1 mina (60 shekels) of silver instead of physical retaliation.",
      plaintiff: {
        name: "Sin-Iqisha",
        occupation: "Market Potter",
        socialClass: "Mushkenu",
        spriteKey: "commoner_mushkenu",
        testimony: "\u201CNoble Bel-Marduk shattered my arm when I asked him to step back from my kiln! I cannot shape clay for months.\u201D"
      },
      defendant: {
        name: "Bel-Marduk",
        occupation: "Noble Landowner",
        socialClass: "Awilu",
        spriteKey: "noble_awilu",
        testimony: "\u201CI lost my temper, Magistrate. I will obey what is carved on the basalt stele\u2014check my rank and his carefully!\u201D"
      },
      options: [
        {
          id: "c4_wrong_class",
          text: 'Apply \xA7 196: Break Bel-Marduk\u2019s own arm ("a bone for a bone") for equal retaliation.',
          outcomeType: "wrong_class",
          deltaStability: -10,
          deltaMerchant: -4,
          deltaConsistency: -10,
          headline: "Wrong Social Class Tier!",
          feedback: 'Careful! \xA7 196 ("eye for an eye / bone for a bone") applied ONLY when an Awilu injured another Awilu. Because Sin-Iqisha is a Mushkenu, \xA7 198 sets a 1-mina silver fine.'
        },
        {
          id: "c4_exact",
          text: "Apply \xA7 198: Order Bel-Marduk to pay 1 mina (60 shekels) of silver to Sin-Iqisha.",
          outcomeType: "exact",
          deltaStability: 6,
          deltaMerchant: 5,
          deltaConsistency: 12,
          headline: "Statutory Ruling Upheld",
          feedback: "Accurate reading of the stele! The Code of Hammurabi was NOT equal for all classes: physical retaliation (\xA7 196) applied between nobles, while injuring a Mushkenu carried a 1-mina silver fine (\xA7 198)."
        },
        {
          id: "c4_wrong_prop",
          text: "Apply \xA7 199: Order Bel-Marduk to pay half an enslaved worker\u2019s value in silver.",
          outcomeType: "wrong_prop",
          deltaStability: -8,
          deltaMerchant: -4,
          deltaConsistency: -10,
          headline: "Wrong Social Class Tier!",
          feedback: "Sin-Iqisha is a free Mushkenu (commoner), not a Wardu (enslaved person). Check \xA7 198 on the Injury stele for injuries against a Mushkenu."
        },
        {
          id: "c4_arbitrary",
          text: "Dismiss the case completely and tell the potter to apologize to the noble.",
          outcomeType: "arbitrary",
          deltaStability: -25,
          deltaMerchant: -12,
          deltaConsistency: -20,
          headline: "Public Unrest \u2014 Arbitrary Ruling!",
          feedback: "Artisans march in protest! Even though Babylon\u2019s code was unequal across classes, it still guaranteed a clear, enforceable silver penalty when a noble harmed a commoner."
        }
      ]
    },
    {
      id: "case_5_stolen_temple_ox",
      title: "The Stolen Temple Ox",
      category: "Property",
      summary: "Cart driver Kubu was caught leading away a prized plowing ox branded with the emblem of the Great Temple of Babylon.",
      relevantLawCode: "\xA7 8",
      relevantLawExcerpt: "\xA7 8: Theft of an ox, sheep, donkey, or boat from the Temple or Palace requires 30\xD7 restitution; theft from a Mushkenu requires 10\xD7 restitution.",
      plaintiff: {
        name: "Nergal-Usur",
        occupation: "Temple Steward",
        socialClass: "Awilu",
        spriteKey: "noble_awilu",
        testimony: "\u201CKubu stole this branded ox straight from the Great Temple\u2019s courtyard! The stele sets a strict penalty for Temple property.\u201D"
      },
      defendant: {
        name: "Kubu",
        occupation: "Cart Driver",
        socialClass: "Mushkenu",
        spriteKey: "commoner_mushkenu",
        testimony: "\u201CI took the ox, Magistrate, and I am ready to pay restitution\u2014just treat it like any commoner\u2019s ox, please!\u201D"
      },
      options: [
        {
          id: "c5_wrong_class",
          text: "Order Kubu to repay 10 times the ox\u2019s value, the same as stealing from a Mushkenu.",
          outcomeType: "wrong_class",
          deltaStability: -10,
          deltaMerchant: -6,
          deltaConsistency: -10,
          headline: "Wrong Ownership Tier!",
          feedback: "Look closely at \xA7 8: 10\xD7 repayment applies to a Mushkenu\u2019s livestock. Because this ox belonged to the Temple, the Code mandates 30\xD7 repayment."
        },
        {
          id: "c5_wrong_prop",
          text: "Apply \xA7 245: Order Kubu simply to return the ox (1 for 1) with no extra fine.",
          outcomeType: "wrong_prop",
          deltaStability: -10,
          deltaMerchant: -10,
          deltaConsistency: -10,
          headline: "Disproportionate Ruling",
          feedback: "\xA7 245 is for accidental neglect of a rented ox, not deliberate theft! \xA7 8 requires heavy 30\xD7 restitution for stealing Temple property."
        },
        {
          id: "c5_arbitrary",
          text: "Keep the ox for your own magistrate\u2019s estate and banish Kubu without consulting the stele.",
          outcomeType: "arbitrary",
          deltaStability: -26,
          deltaMerchant: -15,
          deltaConsistency: -20,
          headline: "Public Unrest \u2014 Arbitrary Ruling!",
          feedback: "Citizens accuse the court of corruption! A magistrate must enforce the carved law\u2014not invent personal rewards outside the Code."
        },
        {
          id: "c5_exact",
          text: "Apply \xA7 8 (Temple Tier): Order Kubu to repay 30 times the ox\u2019s value to the Great Temple.",
          outcomeType: "exact",
          deltaStability: 7,
          deltaMerchant: 6,
          deltaConsistency: 12,
          headline: "Statutory Ruling Upheld",
          feedback: "Exact statute applied! \xA7 8 shows how early Babylonian law protected state and temple institutions with triple the fine (30\xD7) compared to commoner property (10\xD7)."
        }
      ]
    },
    {
      id: "case_6_injured_wardu",
      title: "The Chariot & the Weaver\u2019s Laborer",
      category: "Injury",
      summary: "Noble chariot owner Nabu-Apla sped through the weavers\u2019 alley and struck a Wardu (enslaved worker) belonging to merchant Damqatum, breaking the worker\u2019s leg.",
      relevantLawCode: "\xA7 199",
      relevantLawExcerpt: "\xA7 199: If an Awilu puts out the eye or breaks the bone of another household\u2019s Wardu (enslaved person), he must pay half the enslaved person\u2019s value in silver to the owner.",
      plaintiff: {
        name: "Damqatum",
        occupation: "Textile Merchant (Owner)",
        socialClass: "Awilu",
        spriteKey: "merchant",
        testimony: "\u201CNabu-Apla\u2019s reckless chariot broke the leg of my skilled Wardu weaver! He cannot work the loom for the season.\u201D"
      },
      defendant: {
        name: "Nabu-Apla",
        occupation: "Noble Charioteer",
        socialClass: "Awilu",
        spriteKey: "noble_awilu",
        testimony: "\u201CIt was an accident in a narrow lane! I know I owe silver under the Code\u2014tell me the exact amount for a Wardu.\u201D"
      },
      options: [
        {
          id: "c6_wrong_class",
          text: "Apply \xA7 196: Break Nabu-Apla\u2019s own leg because both household owners are Awilu.",
          outcomeType: "wrong_class",
          deltaStability: -10,
          deltaMerchant: -5,
          deltaConsistency: -10,
          headline: "Wrong Social Class Tier!",
          feedback: "The injured person is a Wardu, not an Awilu. Under Hammurabi\u2019s hierarchy, \xA7 199 sets silver compensation (half the Wardu\u2019s value) paid to the owner."
        },
        {
          id: "c6_exact",
          text: "Apply \xA7 199: Order Nabu-Apla to pay half the Wardu\u2019s value in silver to Damqatum.",
          outcomeType: "exact",
          deltaStability: 6,
          deltaMerchant: 7,
          deltaConsistency: 12,
          headline: "Statutory Ruling Upheld",
          feedback: "Historically accurate to \xA7 199! Notice how the Code treated Wardu legally as household property\u2014compensated with silver to the owner rather than equal retaliation."
        },
        {
          id: "c6_wrong_prop",
          text: "Apply \xA7 198: Order Nabu-Apla to pay 1 full mina (60 shekels) of silver directly to the Wardu.",
          outcomeType: "wrong_prop",
          deltaStability: -8,
          deltaMerchant: -5,
          deltaConsistency: -9,
          headline: "Misapplied Injury Statute",
          feedback: "\xA7 198 (1 mina of silver) applies to a free Mushkenu. For a Wardu, \xA7 199 specifies half the enslaved worker\u2019s value paid to the owner."
        },
        {
          id: "c6_arbitrary",
          text: "Confiscate Nabu-Apla\u2019s chariot and auction it to the crowd.",
          outcomeType: "arbitrary",
          deltaStability: -24,
          deltaMerchant: -14,
          deltaConsistency: -20,
          headline: "Public Unrest \u2014 Arbitrary Ruling!",
          feedback: "Nobles and merchants alike protest! Inventing punishments not carved on the stele erodes confidence in Babylon\u2019s written legal system."
        }
      ]
    },
    {
      id: "case_7_drought_loan",
      title: "The Drought-Stricken Harvest Loan",
      category: "Commerce",
      summary: "A blistering summer drought withered every barley stalk in the southern valley. Money-lender Taribatum still demands full silver interest from farmer Gimil-Gula.",
      relevantLawCode: "\xA7 48",
      relevantLawExcerpt: "\xA7 48: If a storm or drought destroys a debtor\u2019s entire crop, the farmer owes no grain or interest for that year, and the clay debt tablet is paused.",
      plaintiff: {
        name: "Taribatum",
        occupation: "Silver Lender",
        socialClass: "Awilu",
        spriteKey: "merchant",
        testimony: "\u201CA contract is a contract! Gimil-Gula borrowed silver for seed, and I want my full interest paid this harvest.\u201D"
      },
      defendant: {
        name: "Gimil-Gula",
        occupation: "Valley Farmer",
        socialClass: "Mushkenu",
        spriteKey: "commoner_mushkenu",
        testimony: "\u201CEvery canal ran dry and my entire crop burned in the sun! Does the basalt stele not protect farmers in a drought year?\u201D"
      },
      options: [
        {
          id: "c7_wrong_prop",
          text: "Order Gimil-Gula to pay half the interest now so the lender gets something.",
          outcomeType: "wrong_prop",
          deltaStability: -9,
          deltaMerchant: -6,
          deltaConsistency: -10,
          headline: "Incomplete Statutory Protection",
          feedback: "\xA7 48 does not split the interest\u2014it cancels interest completely for a drought year so ruined farmers are not forced into permanent debt."
        },
        {
          id: "c7_wrong_class",
          text: "Force Gimil-Gula into debt-servitude because an Awilu lender outranks a Mushkenu farmer.",
          outcomeType: "wrong_class",
          deltaStability: -14,
          deltaMerchant: -5,
          deltaConsistency: -12,
          headline: "Ignored Written Protection!",
          feedback: "Even though Taribatum is an Awilu, \xA7 48 explicitly protects commoner farmers from interest payments when drought or flood destroys the harvest."
        },
        {
          id: "c7_exact",
          text: "Apply \xA7 48: Waive all interest for this drought year and pause the clay debt tablet.",
          outcomeType: "exact",
          deltaStability: 8,
          deltaMerchant: 5,
          deltaConsistency: 12,
          headline: "Statutory Ruling Upheld",
          feedback: "Well ruled! \xA7 48 shows that Hammurabi\u2019s Code also contained consumer and farmer protections to prevent crop failures from collapsing the economy."
        },
        {
          id: "c7_arbitrary",
          text: "Smash the clay loan tablet permanently and fine Taribatum 30 shekels for asking.",
          outcomeType: "arbitrary",
          deltaStability: -22,
          deltaMerchant: -22,
          deltaConsistency: -20,
          headline: "Public Unrest \u2014 Arbitrary Ruling!",
          feedback: "Merchants refuse to lend seed silver! \xA7 48 pauses interest for one bad year\u2014it does not erase the original loan or punish lenders arbitrarily."
        }
      ]
    }
  ];

  // src/data/laws.ts
  var STELE_LAWS = [
    // PROPERTY
    {
      id: "law_229",
      code: "\xA7 229",
      title: "Collapsed House \u2014 Homeowner Killed",
      category: "Property",
      text: "If a builder constructs a house poorly and it collapses, causing the death of the homeowner, that builder shall face the same fatal penalty.",
      principle: "Strict proportionality (lex talionis) for fatal negligence."
    },
    {
      id: "law_232",
      code: "\xA7 232",
      title: "Collapsed House \u2014 Goods & Walls Damaged",
      category: "Property",
      text: "If a poorly built house collapses and destroys property or grain\u2014with no loss of life\u2014the builder must replace all ruined goods and rebuild the fallen wall at his own expense.",
      principle: "Exact material restitution when only property is damaged."
    },
    {
      id: "law_8",
      code: "\xA7 8",
      title: "Theft of Temple, Palace, or Commoner Goods",
      category: "Property",
      text: "If a person steals an ox, sheep, donkey, or boat belonging to the Temple or Palace, they must repay 30 times its value. If it belongs to a Mushkenu (commoner), they must repay 10 times its value.",
      principle: "Penalties scale sharply by the social status of the owner."
    },
    // AGRICULTURE
    {
      id: "law_53",
      code: "\xA7 53",
      title: "Neglected Canal Dike & Flooded Field",
      category: "Agriculture",
      text: "If a farmer neglects to maintain his irrigation dike and a breach floods his neighbor\u2019s barley field, he must replace the entire lost harvest in grain.",
      principle: "Proportional restitution protects shared Mesopotamian irrigation."
    },
    {
      id: "law_55",
      code: "\xA7 55",
      title: "Careless Irrigation Watering",
      category: "Agriculture",
      text: "If a farmer opens his canal ditch carelessly and floods a neighbor\u2019s planted land, he must measure out grain equal to the neighbor\u2019s ruined crop.",
      principle: "Hold negligent farmers accountable for measurable crop loss."
    },
    {
      id: "law_245",
      code: "\xA7 245",
      title: "Neglected Hired Ox",
      category: "Agriculture",
      text: "If a person rents an ox and causes its death through mistreatment or neglect, they must replace it ox for ox to the owner.",
      principle: "Equal replacement for lost working livestock."
    },
    // COMMERCE
    {
      id: "law_104",
      code: "\xA7 104",
      title: "Merchant & Trading Agent Sealed Receipt",
      category: "Commerce",
      text: "When a merchant entrusts grain, wool, or silver to an agent to trade, the agent must obtain a sealed clay receipt upon repayment. Unsealed payments cannot be claimed in court.",
      principle: "Written clay receipts protect reliable trade contracts."
    },
    {
      id: "law_107",
      code: "\xA7 107",
      title: "Merchant Denying Verified Repayment",
      category: "Commerce",
      text: "If an agent returns all silver with witnesses or a seal and the merchant falsely denies receiving it, the dishonest merchant must repay the agent 6 times the disputed amount.",
      principle: "Severe fines deter contract fraud by wealthy merchants."
    },
    {
      id: "law_48",
      code: "\xA7 48",
      title: "Storm or Drought Debt Relief",
      category: "Commerce",
      text: "If a farmer owes silver on a harvest loan and a flood or severe drought destroys the crop, the farmer owes no grain or interest that year; the clay debt tablet is paused.",
      principle: "Written protection prevents natural disasters from ruining farmers."
    },
    // INJURY
    {
      id: "law_196",
      code: "\xA7 196",
      title: "Serious Injury \u2014 Awilu to Awilu",
      category: "Injury",
      text: 'If an Awilu (noble) puts out the eye or breaks the bone of another Awilu, his own eye or bone shall suffer the same injury ("an eye for an eye").',
      principle: "Physical proportionality applies between equal nobles (Awilu)."
    },
    {
      id: "law_198",
      code: "\xA7 198",
      title: "Serious Injury \u2014 Awilu to Mushkenu",
      category: "Injury",
      text: "If an Awilu (noble) puts out the eye or breaks the bone of a Mushkenu (commoner), he does not face physical retaliation; instead, he must pay 1 mina (60 shekels) of silver.",
      principle: "Social class changes physical retaliation into a silver fine."
    },
    {
      id: "law_199",
      code: "\xA7 199",
      title: "Serious Injury \u2014 Awilu to Wardu",
      category: "Injury",
      text: "If an Awilu (noble) puts out the eye or breaks the bone of another household\u2019s Wardu (enslaved person), he must pay half the enslaved person\u2019s value in silver to the owner.",
      principle: "Wardu were legally classed as household property under the Code."
    }
  ];
  function getLawsByCategory(category) {
    return STELE_LAWS.filter((law) => law.category === category);
  }

  // src/ui/CourtUI.ts
  var INITIAL_STABILITY = 75;
  var INITIAL_MERCHANT = 70;
  var INITIAL_CONSISTENCY = 70;
  function clampMeter(val) {
    return Math.max(0, Math.min(100, Math.round(val)));
  }
  function classBadgeCss(cls) {
    if (cls === "Awilu") return "class-badge class-awilu";
    if (cls === "Mushkenu") return "class-badge class-mushkenu";
    return "class-badge class-wardu";
  }
  function classDisplayLabel(cls) {
    if (cls === "Awilu") return "Awilu \xB7 Noble";
    if (cls === "Mushkenu") return "Mushkenu \xB7 Commoner";
    return "Wardu \xB7 Enslaved";
  }
  function meterColor(val) {
    if (val >= 60) return "#3ca367";
    if (val >= 30) return "#d48c2c";
    return "#c93b3b";
  }
  var CourtUI = class {
    scene;
    audio;
    state;
    // DOM Elements
    titleOverlay = document.getElementById("title-overlay");
    btnBegin = document.getElementById("btn-begin");
    hudBar = document.getElementById("hud-bar");
    hudCasePill = document.getElementById("hud-case-pill");
    workspace = document.getElementById("court-workspace");
    stageCaption = document.getElementById("stage-caption");
    valStability = document.getElementById("val-stability");
    barStability = document.getElementById("bar-stability");
    valMerchant = document.getElementById("val-merchant");
    barMerchant = document.getElementById("bar-merchant");
    valConsistency = document.getElementById("val-consistency");
    barConsistency = document.getElementById("bar-consistency");
    btnMute = document.getElementById("btn-mute");
    btnToggleStele = document.getElementById("btn-toggle-stele");
    stelePanel = document.getElementById("stele-panel");
    steleTabs = document.getElementById("stele-tabs");
    steleLaws = document.getElementById("stele-laws");
    caseTitle = document.getElementById("case-title");
    caseCategory = document.getElementById("case-category");
    caseSummary = document.getElementById("case-summary");
    plaintiffName = document.getElementById("plaintiff-name");
    plaintiffClass = document.getElementById("plaintiff-class");
    plaintiffQuote = document.getElementById("plaintiff-quote");
    defendantName = document.getElementById("defendant-name");
    defendantClass = document.getElementById("defendant-class");
    defendantQuote = document.getElementById("defendant-quote");
    rulingsList = document.getElementById("rulings-list");
    verdictModal = document.getElementById("verdict-modal");
    verdictBanner = document.getElementById("verdict-banner");
    verdictHeading = document.getElementById("verdict-heading");
    verdictText = document.getElementById("verdict-text");
    verdictStatute = document.getElementById("verdict-statute");
    verdictDeltas = document.getElementById("verdict-deltas");
    btnNextCase = document.getElementById("btn-next-case");
    summaryModal = document.getElementById("summary-modal");
    summaryBanner = document.getElementById("summary-banner");
    summaryHeading = document.getElementById("summary-heading");
    summaryGrade = document.getElementById("summary-grade");
    sumStability = document.getElementById("sum-stability");
    sumMerchant = document.getElementById("sum-merchant");
    sumConsistency = document.getElementById("sum-consistency");
    summaryTakeaway = document.getElementById("summary-takeaway");
    btnRetry = document.getElementById("btn-retry");
    sceneReady = false;
    constructor(scene, audio) {
      this.scene = scene;
      this.audio = audio;
      this.state = this.createInitialState();
      this.bindEvents();
      this.renderSteleCategory("Property");
      this.syncMuteButton();
    }
    createInitialState() {
      return {
        screen: "title",
        score: 0,
        lives: 1,
        caseIndex: 0,
        totalCases: COURT_CASES.length,
        exactRulings: 0,
        arbitraryRulings: 0,
        awaitingNext: false,
        meters: {
          stability: INITIAL_STABILITY,
          merchantTrust: INITIAL_MERCHANT,
          consistency: INITIAL_CONSISTENCY
        },
        player: {
          role: "Royal Babylonian Magistrate",
          activeCategory: "Property"
        }
      };
    }
    markSceneReady() {
      this.sceneReady = true;
      this.btnBegin.disabled = false;
      this.btnBegin.textContent = "Begin Court";
    }
    startCourt() {
      if (!this.sceneReady) return;
      this.audio.unlockAndStartBgm();
      this.audio.playSfx("seal_stamp", 0.8);
      this.state = this.createInitialState();
      this.state.screen = "playing";
      this.titleOverlay.classList.add("hidden");
      this.summaryModal.classList.remove("visible");
      this.verdictModal.classList.remove("visible");
      this.hudBar.classList.add("visible");
      this.workspace.classList.add("visible");
      this.updateMetersUI();
      this.loadCase(0);
    }
    restart() {
      this.startCourt();
    }
    selectRuling(optionIndex) {
      if (this.state.screen !== "playing" || this.state.awaitingNext) return;
      const currentCase = COURT_CASES[this.state.caseIndex];
      if (!currentCase) return;
      const option = currentCase.options[optionIndex];
      if (!option) return;
      this.state.awaitingNext = true;
      this.stelePanel.classList.remove("mobile-open");
      const buttons = this.rulingsList.querySelectorAll("button");
      buttons.forEach((b) => b.disabled = true);
      this.state.meters.stability = clampMeter(this.state.meters.stability + option.deltaStability);
      this.state.meters.merchantTrust = clampMeter(
        this.state.meters.merchantTrust + option.deltaMerchant
      );
      this.state.meters.consistency = clampMeter(
        this.state.meters.consistency + option.deltaConsistency
      );
      if (option.outcomeType === "exact") {
        this.state.exactRulings += 1;
        this.state.score += 150;
        this.audio.playSfx("seal_stamp", 0.75);
        this.audio.playSfx("correct_ruling", 0.85);
      } else if (option.outcomeType === "arbitrary") {
        this.state.arbitraryRulings += 1;
        this.audio.playSfx("unrest", 0.9);
      } else {
        this.state.score += 40;
        this.audio.playSfx("wrong_class", 0.85);
      }
      this.scene.playRulingEffect(option.outcomeType);
      this.updateMetersUI();
      this.showVerdictModal(currentCase, option);
    }
    nextCase() {
      if (this.state.screen !== "playing" || !this.state.awaitingNext) return;
      this.audio.playSfx("tablet_tap", 0.75);
      this.verdictModal.classList.remove("visible");
      this.state.awaitingNext = false;
      if (this.state.meters.stability <= 0) {
        this.state.lives = 0;
        this.showEndSummary(true);
        return;
      }
      const nextIdx = this.state.caseIndex + 1;
      if (nextIdx >= COURT_CASES.length) {
        this.showEndSummary(false);
        return;
      }
      this.loadCase(nextIdx);
    }
    loadCase(index) {
      this.state.caseIndex = index;
      const c = COURT_CASES[index];
      this.hudCasePill.textContent = `Case ${index + 1} / ${COURT_CASES.length}`;
      this.caseTitle.textContent = c.title;
      this.caseCategory.textContent = c.category;
      this.caseSummary.textContent = c.summary;
      this.plaintiffName.textContent = `${c.plaintiff.name} (${c.plaintiff.occupation})`;
      this.plaintiffClass.className = classBadgeCss(c.plaintiff.socialClass);
      this.plaintiffClass.textContent = classDisplayLabel(c.plaintiff.socialClass);
      this.plaintiffQuote.textContent = c.plaintiff.testimony;
      this.defendantName.textContent = `${c.defendant.name} (${c.defendant.occupation})`;
      this.defendantClass.className = classBadgeCss(c.defendant.socialClass);
      this.defendantClass.textContent = classDisplayLabel(c.defendant.socialClass);
      this.defendantQuote.textContent = c.defendant.testimony;
      this.stageCaption.textContent = `${c.plaintiff.name} (${c.plaintiff.socialClass}) vs. ${c.defendant.name} (${c.defendant.socialClass}) \u2014 Consult the ${c.category} Stele`;
      this.rulingsList.innerHTML = "";
      c.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "ruling-btn";
        btn.innerHTML = `<span class="ruling-num">${idx + 1}</span><span>${opt.text}</span>`;
        btn.addEventListener("click", () => this.selectRuling(idx));
        this.rulingsList.appendChild(btn);
      });
      this.scene.setLitigants(c.plaintiff.spriteKey, c.defendant.spriteKey);
    }
    showVerdictModal(c, opt) {
      this.verdictHeading.textContent = opt.headline;
      this.verdictText.textContent = opt.feedback;
      this.verdictStatute.textContent = `Basalt Stele Reference \u2014 ${c.relevantLawExcerpt}`;
      if (opt.outcomeType === "exact") {
        this.verdictBanner.className = "verdict-banner banner-exact";
        this.verdictBanner.textContent = `Code Followed (${c.relevantLawCode})`;
      } else if (opt.outcomeType === "arbitrary") {
        this.verdictBanner.className = "verdict-banner banner-unrest";
        this.verdictBanner.textContent = "Public Unrest Triggered!";
      } else {
        this.verdictBanner.className = "verdict-banner banner-warn";
        this.verdictBanner.textContent = `Check Statute ${c.relevantLawCode}`;
      }
      const deltas = [
        { label: "Civic Stability", val: opt.deltaStability },
        { label: "Merchant Trust", val: opt.deltaMerchant },
        { label: "Statutory Consistency", val: opt.deltaConsistency }
      ];
      this.verdictDeltas.innerHTML = deltas.map((d) => {
        const cls = d.val > 0 ? "delta-pos" : d.val < 0 ? "delta-neg" : "delta-zero";
        const sign = d.val > 0 ? "+" : "";
        return `<span class="delta-pill ${cls}">${d.label} ${sign}${d.val}</span>`;
      }).join("");
      if (this.state.meters.stability <= 0) {
        this.btnNextCase.textContent = "Face the Royal Council";
      } else if (this.state.caseIndex + 1 >= COURT_CASES.length) {
        this.btnNextCase.textContent = "View Final Verdict";
      } else {
        this.btnNextCase.textContent = "Next Case";
      }
      this.verdictModal.classList.add("visible");
    }
    showEndSummary(removedFromOffice) {
      this.state.screen = "gameover";
      this.scene.hideLitigants();
      const { stability, merchantTrust, consistency } = this.state.meters;
      const avg = Math.round((stability + merchantTrust + consistency) / 3);
      this.state.score += avg * 3;
      this.sumStability.textContent = String(stability);
      this.sumMerchant.textContent = String(merchantTrust);
      this.sumConsistency.textContent = String(consistency);
      if (removedFromOffice) {
        this.summaryBanner.className = "verdict-banner banner-unrest";
        this.summaryBanner.textContent = "Removed From Office";
        this.summaryHeading.textContent = "Public Unrest Overwhelms the Court";
        this.summaryGrade.textContent = `Civic Stability fell to 0 after ${this.state.exactRulings} exact rulings. Arbitrary or inconsistent rulings caused Babylon\u2019s citizens and merchants to lose faith in the court.`;
      } else {
        let rank = "Junior Scribe";
        if (this.state.exactRulings >= 6 && avg >= 75) {
          rank = "Chief Magistrate of Babylon";
        } else if (this.state.exactRulings >= 4 && avg >= 55) {
          rank = "Royal Seal Adjudicator";
        }
        this.summaryBanner.className = "verdict-banner banner-exact";
        this.summaryBanner.textContent = `Rank: ${rank}`;
        this.summaryHeading.textContent = "Magistrate\u2019s Final Verdict";
        this.summaryGrade.textContent = `You upheld the written Code of Hammurabi in ${this.state.exactRulings} of ${COURT_CASES.length} disputes (Score: ${this.state.score}).`;
      }
      this.summaryTakeaway.textContent = "Historical Takeaway: Carved onto a public black basalt stele around 1750 BCE, the Code of Hammurabi established predictable, written laws so magistrates could not rule arbitrarily\u2014while also revealing how social class (Awilu, Mushkenu, Wardu) and proportionality shaped ancient Babylonian justice.";
      this.summaryModal.classList.add("visible");
    }
    updateMetersUI() {
      const { stability, merchantTrust, consistency } = this.state.meters;
      this.valStability.textContent = String(stability);
      this.barStability.style.width = `${stability}%`;
      this.barStability.style.backgroundColor = meterColor(stability);
      this.valMerchant.textContent = String(merchantTrust);
      this.barMerchant.style.width = `${merchantTrust}%`;
      this.barMerchant.style.backgroundColor = meterColor(merchantTrust);
      this.valConsistency.textContent = String(consistency);
      this.barConsistency.style.width = `${consistency}%`;
      this.barConsistency.style.backgroundColor = meterColor(consistency);
    }
    renderSteleCategory(category) {
      this.state.player.activeCategory = category;
      const tabs = this.steleTabs.querySelectorAll(".stele-tab");
      tabs.forEach((tab) => {
        const isActive = tab.dataset.cat === category;
        tab.classList.toggle("active", isActive);
        tab.setAttribute("aria-selected", String(isActive));
      });
      const laws = getLawsByCategory(category);
      this.steleLaws.innerHTML = laws.map(
        (law) => `
      <article class="law-card">
        <div class="law-head">
          <span class="law-code">${law.code}</span>
          <span class="law-name">${law.title}</span>
        </div>
        <p class="law-text">${law.text}</p>
        <p class="law-note">Key Principle: ${law.principle}</p>
      </article>`
      ).join("");
    }
    syncMuteButton() {
      const muted = this.audio.isMuted();
      this.btnMute.textContent = muted ? "Sound Off" : "Sound On";
    }
    bindEvents() {
      this.btnBegin.addEventListener("click", () => this.startCourt());
      this.btnNextCase.addEventListener("click", () => this.nextCase());
      this.btnRetry.addEventListener("click", () => this.restart());
      this.btnMute.addEventListener("click", () => {
        this.audio.toggleMute();
        this.syncMuteButton();
      });
      this.btnToggleStele.addEventListener("click", () => {
        this.audio.playSfx("stele_chisel", 0.65);
        this.stelePanel.classList.toggle("mobile-open");
      });
      this.steleTabs.addEventListener("click", (ev) => {
        const target = ev.target.closest(".stele-tab");
        if (!target) return;
        const cat = target.dataset.cat;
        if (!cat) return;
        this.audio.playSfx("stele_chisel", 0.7);
        this.scene.pulseStele();
        this.renderSteleCategory(cat);
      });
      window.addEventListener("keydown", (ev) => {
        if (ev.key === "m" || ev.key === "M") {
          this.audio.toggleMute();
          this.syncMuteButton();
          return;
        }
        if (this.state.screen === "title" && (ev.key === "Enter" || ev.key === " ")) {
          ev.preventDefault();
          this.startCourt();
          return;
        }
        if (this.state.screen === "playing") {
          if (this.state.awaitingNext && (ev.key === "Enter" || ev.key === " ")) {
            ev.preventDefault();
            this.nextCase();
            return;
          }
          if (!this.state.awaitingNext) {
            const num = parseInt(ev.key, 10);
            if (num >= 1 && num <= 4) {
              this.selectRuling(num - 1);
            }
          }
        } else if (this.state.screen === "gameover" && (ev.key === "Enter" || ev.key === " ")) {
          ev.preventDefault();
          this.restart();
        }
      });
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
    const audio = new CourtAudio();
    void audio.preload();
    const courtroomScene = new CourtroomScene();
    const ui = new CourtUI(courtroomScene, audio);
    courtroomScene.setReadyCallback(() => {
      ui.markSceneReady();
    });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#0d121c",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [courtroomScene]
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.events.once("ready", () => {
      const canvas = phaserGame.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    window.game = {
      get state() {
        return ui.state;
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          courtroomScene.stepSimulation(dt);
        }
      },
      pause() {
        phaserGame.scene.pause("CourtroomScene");
      },
      resume() {
        phaserGame.scene.resume("CourtroomScene");
      },
      startCourt() {
        ui.startCourt();
      },
      selectRuling(optionIndex) {
        ui.selectRuling(optionIndex);
      },
      nextCase() {
        ui.nextCase();
      },
      restart() {
        ui.restart();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWJQbUtJbi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9Db3VydHJvb21TY2VuZS50cyIsICIuLi9zcmMvZGF0YS9jYXNlcy50cyIsICIuLi9zcmMvZGF0YS9sYXdzLnRzIiwgIi4uL3NyYy91aS9Db3VydFVJLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IENvdXJ0QXVkaW8gfSBmcm9tICcuL2F1ZGlvJztcbmltcG9ydCB7IENvdXJ0cm9vbVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQ291cnRyb29tU2NlbmUnO1xuaW1wb3J0IHsgQ291cnRVSSB9IGZyb20gJy4vdWkvQ291cnRVSSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3QoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBkb2N1bWVudC5mb250cy5yZWFkeTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFByb2NlZWQgZXZlbiBpZiBmb250IHJlYWRpbmVzcyByZWplY3RzXG4gICAgfVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgQ291cnRBdWRpbygpO1xuICB2b2lkIGF1ZGlvLnByZWxvYWQoKTtcblxuICBjb25zdCBjb3VydHJvb21TY2VuZSA9IG5ldyBDb3VydHJvb21TY2VuZSgpO1xuICBjb25zdCB1aSA9IG5ldyBDb3VydFVJKGNvdXJ0cm9vbVNjZW5lLCBhdWRpbyk7XG5cbiAgY291cnRyb29tU2NlbmUuc2V0UmVhZHlDYWxsYmFjaygoKSA9PiB7XG4gICAgdWkubWFya1NjZW5lUmVhZHkoKTtcbiAgfSk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMGQxMjFjJyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLk5PX0NFTlRFUixcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFtjb3VydHJvb21TY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBwaGFzZXJHYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBwaGFzZXJHYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgd2luZG93LmdhbWUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgcmV0dXJuIHVpLnN0YXRlO1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgY291cnRyb29tU2NlbmUuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBwaGFzZXJHYW1lLnNjZW5lLnBhdXNlKCdDb3VydHJvb21TY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5yZXN1bWUoJ0NvdXJ0cm9vbVNjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydENvdXJ0KCkge1xuICAgICAgdWkuc3RhcnRDb3VydCgpO1xuICAgIH0sXG4gICAgc2VsZWN0UnVsaW5nKG9wdGlvbkluZGV4OiBudW1iZXIpIHtcbiAgICAgIHVpLnNlbGVjdFJ1bGluZyhvcHRpb25JbmRleCk7XG4gICAgfSxcbiAgICBuZXh0Q2FzZSgpIHtcbiAgICAgIHVpLm5leHRDYXNlKCk7XG4gICAgfSxcbiAgICByZXN0YXJ0KCkge1xuICAgICAgdWkucmVzdGFydCgpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID1cbiAgfCAndGFibGV0X3RhcCdcbiAgfCAnc3RlbGVfY2hpc2VsJ1xuICB8ICdzZWFsX3N0YW1wJ1xuICB8ICdjb3JyZWN0X3J1bGluZydcbiAgfCAnd3JvbmdfY2xhc3MnXG4gIHwgJ3VucmVzdCc7XG5cbmNvbnN0IFRSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2JhYnlsb25fY291cnRfYmdtLm1wMycsXG4gIHRhYmxldF90YXA6ICdhc3NldHMvYXVkaW8vc2Z4X3RhYmxldF90YXAud2F2JyxcbiAgc3RlbGVfY2hpc2VsOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGVsZV9jaGlzZWwud2F2JyxcbiAgc2VhbF9zdGFtcDogJ2Fzc2V0cy9hdWRpby9zZnhfc2VhbF9zdGFtcC53YXYnLFxuICBjb3JyZWN0X3J1bGluZzogJ2Fzc2V0cy9hdWRpby9zZnhfY29ycmVjdF9ydWxpbmcud2F2JyxcbiAgd3JvbmdfY2xhc3M6ICdhc3NldHMvYXVkaW8vc2Z4X3dyb25nX2NsYXNzLndhdicsXG4gIHVucmVzdDogJ2Fzc2V0cy9hdWRpby9zZnhfdW5yZXN0LndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQ291cnRBdWRpbyB7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWFuYWdlcjogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLm1hbmFnZXIgPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzQsXG4gICAgICBzZnhWb2x1bWU6IDAuNzgsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ2NsYXlfdGFibGV0X2NvdXJ0X211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IHRoaXMubWFuYWdlci5sb2FkKFRSQUNLUyk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBHcmFjZWZ1bCBmYWxsYmFjayBpZiBhdWRpbyBkZWNvZGUgZmFpbHMgaW4gaGVhZGxlc3MgZW52aXJvbm1lbnRzXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRyeSB7XG4gICAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGF1dG9wbGF5IGVycm9ycyBiZWZvcmUgZ2VzdHVyZVxuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5U2Z4KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjg1KTogdm9pZCB7XG4gICAgdHJ5IHtcbiAgICAgIHRoaXMubWFuYWdlci51bmxvY2soKTtcbiAgICAgIHRoaXMubWFuYWdlci5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNCB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBpZiBhdWRpbyBjb250ZXh0IHVuYXZhaWxhYmxlXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIuaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHR5cGUgeyBSdWxpbmdPdXRjb21lVHlwZSwgU3ByaXRlUm9sZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFRvcmNoR2xvdyB7XG4gIGhhbG86IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIGNvcmU6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIG5vcm1YOiBudW1iZXI7XG4gIG5vcm1ZOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBEdXN0TW90ZSB7XG4gIGRvdDogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgYmFzZUFscGhhOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBDb3VydHJvb21TY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc3RlbGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgbWFnaXN0cmF0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBwbGFpbnRpZmZTaGFkb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgcHJpdmF0ZSBkZWZlbmRhbnRTaGFkb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZTtcbiAgcHJpdmF0ZSBwbGFpbnRpZmZTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZGVmZW5kYW50U3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHNlYWxTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgdW5yZXN0T3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG5cbiAgcHJpdmF0ZSB0b3JjaGVzOiBUb3JjaEdsb3dbXSA9IFtdO1xuICBwcml2YXRlIGR1c3RNb3RlczogRHVzdE1vdGVbXSA9IFtdO1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIHVucmVzdEZsYXNoID0gMDtcbiAgcHJpdmF0ZSBzdGVsZVB1bHNlID0gMDtcbiAgcHJpdmF0ZSByZWFkeUNhbGxiYWNrPzogKCkgPT4gdm9pZDtcblxuICBwcml2YXRlIGJnUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwLCBzY2FsZTogMSB9O1xuICBwcml2YXRlIG9uUmVzaXplQm91bmQ/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdDb3VydHJvb21TY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgc2V0UmVhZHlDYWxsYmFjayhjYjogKCkgPT4gdm9pZCk6IHZvaWQge1xuICAgIHRoaXMucmVhZHlDYWxsYmFjayA9IGNiO1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb3VydHJvb21fYmcnLCAnYXNzZXRzL2JhY2tncm91bmRzL2NvdXJ0cm9vbV9iZy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21hZ2lzdHJhdGUnLCAnYXNzZXRzL3Nwcml0ZXMvbWFnaXN0cmF0ZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2Jhc2FsdF9zdGVsZScsICdhc3NldHMvc3ByaXRlcy9iYXNhbHRfc3RlbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdub2JsZV9hd2lsdScsICdhc3NldHMvc3ByaXRlcy9ub2JsZV9hd2lsdS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NvbW1vbmVyX211c2hrZW51JywgJ2Fzc2V0cy9zcHJpdGVzL2NvbW1vbmVyX211c2hrZW51LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbWVyY2hhbnQnLCAnYXNzZXRzL3Nwcml0ZXMvbWVyY2hhbnQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdlbnNsYXZlZF93YXJkdScsICdhc3NldHMvc3ByaXRlcy9lbnNsYXZlZF93YXJkdS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3JveWFsX3NlYWwnLCAnYXNzZXRzL3Nwcml0ZXMvcm95YWxfc2VhbC5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLnVucmVzdEZsYXNoID0gMDtcbiAgICB0aGlzLnN0ZWxlUHVsc2UgPSAwO1xuICAgIHRoaXMudG9yY2hlcyA9IFtdO1xuICAgIHRoaXMuZHVzdE1vdGVzID0gW107XG5cbiAgICB0aGlzLmJnID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NvdXJ0cm9vbV9iZycpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBXYXJtIHRvcmNobGlnaHQgZ2xvd3Mgb3ZlciB0aGUgdHdvIGNvdXJ0cm9vbSBicmF6aWVyc1xuICAgIGNvbnN0IHRvcmNoQ29vcmRzID0gW1xuICAgICAgeyBub3JtWDogMC40NTYsIG5vcm1ZOiAwLjE2NSwgcGhhc2U6IDAgfSxcbiAgICAgIHsgbm9ybVg6IDAuNzc4LCBub3JtWTogMC4zMDUsIHBoYXNlOiAyLjEgfSxcbiAgICBdO1xuICAgIGZvciAoY29uc3QgdGMgb2YgdG9yY2hDb29yZHMpIHtcbiAgICAgIGNvbnN0IGhhbG8gPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKDAsIDAsIDEyMCwgMHhmZmE2M2QsIDAuMjIpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0RGVwdGgoMik7XG4gICAgICBjb25zdCBjb3JlID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZSgwLCAwLCA0NCwgMHhmZmRmODUsIDAuMzQpXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0RGVwdGgoMyk7XG4gICAgICB0aGlzLnRvcmNoZXMucHVzaCh7IGhhbG8sIGNvcmUsIC4uLnRjIH0pO1xuICAgIH1cblxuICAgIC8vIENhcnZlZCBCYXNhbHQgU3RlbGUgJiBSb3lhbCBNYWdpc3RyYXRlIG9uIHRoZSByYWlzZWQgZGFpc1xuICAgIHRoaXMuc3RlbGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmFzYWx0X3N0ZWxlJykuc2V0T3JpZ2luKDAuNSwgMSkuc2V0RGVwdGgoNSk7XG4gICAgdGhpcy5tYWdpc3RyYXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ21hZ2lzdHJhdGUnKS5zZXRPcmlnaW4oMC41LCAxKS5zZXREZXB0aCg2KTtcblxuICAgIC8vIExpdGlnYW50IGdyb3VuZCBzaGFkb3dzICYgc3ByaXRlc1xuICAgIHRoaXMucGxhaW50aWZmU2hhZG93ID0gdGhpcy5hZGRcbiAgICAgIC5lbGxpcHNlKDAsIDAsIDc0LCAyMiwgMHgwYzA4MDUsIDAuNDIpXG4gICAgICAuc2V0RGVwdGgoNylcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLmRlZmVuZGFudFNoYWRvdyA9IHRoaXMuYWRkXG4gICAgICAuZWxsaXBzZSgwLCAwLCA3NCwgMjIsIDB4MGMwODA1LCAwLjQyKVxuICAgICAgLnNldERlcHRoKDcpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICB0aGlzLnBsYWludGlmZlNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ25vYmxlX2F3aWx1JylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldERlcHRoKDgpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICB0aGlzLmRlZmVuZGFudFNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ2NvbW1vbmVyX211c2hrZW51JylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldERlcHRoKDgpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBSb3lhbCBzZWFsIHN0YW1wIG92ZXJsYXkgKGhpZGRlbiB1bnRpbCBydWxpbmcpXG4gICAgdGhpcy5zZWFsU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgwLCAwLCAncm95YWxfc2VhbCcpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgLnNldEFscGhhKDApXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBTdWJ0bGUgYXRtb3NwaGVyaWMgZHVzdCBtb3RlcyBkcmlmdGluZyBpbiB0b3JjaGxpZ2h0XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyNDsgaSsrKSB7XG4gICAgICBjb25zdCBkb3QgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMCwgdGhpcy5zY2FsZS53aWR0aCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCB0aGlzLnNjYWxlLmhlaWdodCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuNCwgMy4wKSxcbiAgICAgICAgICAweGY4ZDc4YyxcbiAgICAgICAgICAwLjM1XG4gICAgICAgIClcbiAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAgIC5zZXREZXB0aCg5KTtcbiAgICAgIHRoaXMuZHVzdE1vdGVzLnB1c2goe1xuICAgICAgICBkb3QsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTYsIDgpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0xMCwgLTMpLFxuICAgICAgICBiYXNlQWxwaGE6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjE4LCAwLjQyKSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBSZWQtb3JhbmdlIGZsYXNoIHRpbnQgb3ZlcmxheSBvbiBwdWJsaWMgdW5yZXN0XG4gICAgdGhpcy51bnJlc3RPdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgdGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQsIDB4YzgyODIwLCAwKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldERlcHRoKDEyKTtcblxuICAgIHRoaXMubGF5b3V0U2NlbmUodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuXG4gICAgdGhpcy5vblJlc2l6ZUJvdW5kID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFNjZW5lKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMub25SZXNpemVCb3VuZCkge1xuICAgICAgICB0aGlzLnNjYWxlLm9mZigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGlmICh0aGlzLnJlYWR5Q2FsbGJhY2spIHtcbiAgICAgIHRoaXMucmVhZHlDYWxsYmFjaygpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdFNlY29uZHM7XG5cbiAgICAvLyBGbGlja2VyIHRvcmNobGlnaHQgaGFsb3NcbiAgICBmb3IgKGNvbnN0IHRvcmNoIG9mIHRoaXMudG9yY2hlcykge1xuICAgICAgY29uc3QgZmxpY2tlciA9XG4gICAgICAgIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDcuMiArIHRvcmNoLnBoYXNlKSAqIDAuMDggK1xuICAgICAgICBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxMy43ICsgdG9yY2gucGhhc2UgKiAxLjcpICogMC4wNTtcbiAgICAgIHRvcmNoLmhhbG8uc2V0U2NhbGUoMSArIGZsaWNrZXIpO1xuICAgICAgdG9yY2guaGFsby5zZXRBbHBoYSgwLjIgKyBmbGlja2VyICogMC41KTtcbiAgICAgIHRvcmNoLmNvcmUuc2V0U2NhbGUoMSArIGZsaWNrZXIgKiAxLjIpO1xuICAgICAgdG9yY2guY29yZS5zZXRBbHBoYSgwLjMyICsgZmxpY2tlciAqIDAuNik7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIGlkbGUgYnJlYXRoaW5nIG9uIG1hZ2lzdHJhdGUgJiBsaXRpZ2FudHNcbiAgICBjb25zdCBicmVhdGggPSBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjEpICogMC4wMTI7XG4gICAgaWYgKHRoaXMubWFnaXN0cmF0ZSkge1xuICAgICAgY29uc3QgYmFzZVNjYWxlID0gdGhpcy5tYWdpc3RyYXRlLmdldERhdGEoJ2Jhc2VTY2FsZScpIHx8IDAuNDU7XG4gICAgICB0aGlzLm1hZ2lzdHJhdGUuc2V0U2NhbGUoYmFzZVNjYWxlLCBiYXNlU2NhbGUgKiAoMSArIGJyZWF0aCkpO1xuICAgIH1cblxuICAgIC8vIFN0ZWxlIGdvbGRlbiBoaWdobGlnaHQgcHVsc2Ugd2hlbiBwbGF5ZXIgY2hlY2tzIGxhd3NcbiAgICBpZiAodGhpcy5zdGVsZVB1bHNlID4gMCkge1xuICAgICAgdGhpcy5zdGVsZVB1bHNlID0gTWF0aC5tYXgoMCwgdGhpcy5zdGVsZVB1bHNlIC0gZHRTZWNvbmRzICogMS44KTtcbiAgICAgIGNvbnN0IGdsb3cgPSAxICsgdGhpcy5zdGVsZVB1bHNlICogMC4wNjtcbiAgICAgIGNvbnN0IGJhc2VTY2FsZSA9IHRoaXMuc3RlbGUuZ2V0RGF0YSgnYmFzZVNjYWxlJykgfHwgMC40NjtcbiAgICAgIHRoaXMuc3RlbGUuc2V0U2NhbGUoYmFzZVNjYWxlICogZ2xvdyk7XG4gICAgfVxuXG4gICAgLy8gVW5yZXN0IGZsYXNoIGRlY2F5XG4gICAgaWYgKHRoaXMudW5yZXN0Rmxhc2ggPiAwKSB7XG4gICAgICB0aGlzLnVucmVzdEZsYXNoID0gTWF0aC5tYXgoMCwgdGhpcy51bnJlc3RGbGFzaCAtIGR0U2Vjb25kcyAqIDEuNCk7XG4gICAgICB0aGlzLnVucmVzdE92ZXJsYXkuc2V0RmlsbFN0eWxlKDB4YzgyODIwLCB0aGlzLnVucmVzdEZsYXNoICogMC4zNCk7XG4gICAgfVxuXG4gICAgLy8gRHJpZnQgZHVzdCBtb3Rlc1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBmb3IgKGNvbnN0IG1vdGUgb2YgdGhpcy5kdXN0TW90ZXMpIHtcbiAgICAgIG1vdGUuZG90LnggKz0gbW90ZS52eCAqIGR0U2Vjb25kcztcbiAgICAgIG1vdGUuZG90LnkgKz0gbW90ZS52eSAqIGR0U2Vjb25kcztcbiAgICAgIGlmIChtb3RlLmRvdC55IDwgLTEwKSBtb3RlLmRvdC55ID0gaCArIDEwO1xuICAgICAgaWYgKG1vdGUuZG90LnggPCAtMTApIG1vdGUuZG90LnggPSB3ICsgMTA7XG4gICAgICBpZiAobW90ZS5kb3QueCA+IHcgKyAxMCkgbW90ZS5kb3QueCA9IC0xMDtcbiAgICAgIG1vdGUuZG90LnNldEFscGhhKG1vdGUuYmFzZUFscGhhICogKDAuNjUgKyAwLjM1ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMi40ICsgbW90ZS5waGFzZSkpKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRMaXRpZ2FudHMocGxhaW50aWZmS2V5OiBTcHJpdGVSb2xlLCBkZWZlbmRhbnRLZXk6IFNwcml0ZVJvbGUpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucGxhaW50aWZmU3ByaXRlIHx8ICF0aGlzLmRlZmVuZGFudFNwcml0ZSkgcmV0dXJuO1xuXG4gICAgdGhpcy5wbGFpbnRpZmZTcHJpdGUuc2V0VGV4dHVyZShwbGFpbnRpZmZLZXkpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5kZWZlbmRhbnRTcHJpdGUuc2V0VGV4dHVyZShkZWZlbmRhbnRLZXkpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5wbGFpbnRpZmZTaGFkb3cuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLmRlZmVuZGFudFNoYWRvdy5zZXRWaXNpYmxlKHRydWUpO1xuXG4gICAgLy8gRmxpcCBwbGFpbnRpZmYgc3VidGx5IHRvIGZhY2UgdG93YXJkIGNlbnRlci1yaWdodCwgZGVmZW5kYW50IHRvd2FyZCBjZW50ZXItbGVmdFxuICAgIHRoaXMucGxhaW50aWZmU3ByaXRlLnNldEZsaXBYKGZhbHNlKTtcbiAgICB0aGlzLmRlZmVuZGFudFNwcml0ZS5zZXRGbGlwWCh0cnVlKTtcblxuICAgIHRoaXMucG9zaXRpb25DaGFyYWN0ZXJzKCk7XG5cbiAgICAvLyBTbW9vdGggZW50cmFuY2Ugc2xpZGVcbiAgICBjb25zdCBwVGFyZ2V0WCA9IHRoaXMucGxhaW50aWZmU3ByaXRlLng7XG4gICAgY29uc3QgZFRhcmdldFggPSB0aGlzLmRlZmVuZGFudFNwcml0ZS54O1xuICAgIHRoaXMucGxhaW50aWZmU3ByaXRlLnNldFgocFRhcmdldFggLSA0Mikuc2V0QWxwaGEoMCk7XG4gICAgdGhpcy5kZWZlbmRhbnRTcHJpdGUuc2V0WChkVGFyZ2V0WCArIDQyKS5zZXRBbHBoYSgwKTtcblxuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZihbdGhpcy5wbGFpbnRpZmZTcHJpdGUsIHRoaXMuZGVmZW5kYW50U3ByaXRlXSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMucGxhaW50aWZmU3ByaXRlLFxuICAgICAgeDogcFRhcmdldFgsXG4gICAgICBhbHBoYTogMSxcbiAgICAgIGR1cmF0aW9uOiAzMjAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgfSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuZGVmZW5kYW50U3ByaXRlLFxuICAgICAgeDogZFRhcmdldFgsXG4gICAgICBhbHBoYTogMSxcbiAgICAgIGR1cmF0aW9uOiAzMjAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgaGlkZUxpdGlnYW50cygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMucGxhaW50aWZmU3ByaXRlKSByZXR1cm47XG4gICAgdGhpcy5wbGFpbnRpZmZTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5kZWZlbmRhbnRTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5wbGFpbnRpZmZTaGFkb3cuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5kZWZlbmRhbnRTaGFkb3cuc2V0VmlzaWJsZShmYWxzZSk7XG4gIH1cblxuICBwdWJsaWMgcHVsc2VTdGVsZSgpOiB2b2lkIHtcbiAgICB0aGlzLnN0ZWxlUHVsc2UgPSAxLjA7XG4gIH1cblxuICBwdWJsaWMgcGxheVJ1bGluZ0VmZmVjdChvdXRjb21lOiBSdWxpbmdPdXRjb21lVHlwZSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zZWFsU3ByaXRlKSByZXR1cm47XG5cbiAgICAvLyBQb3NpdGlvbiByb3lhbCBzZWFsIGluIHVwcGVyIGNlbnRlciBjb3VydHJvb20gd2luZG93XG4gICAgY29uc3QgY3ggPSB0aGlzLnNjYWxlLndpZHRoICogMC41O1xuICAgIGNvbnN0IGN5ID0gTWF0aC5tYXgoOTIsIHRoaXMuc2NhbGUuaGVpZ2h0ICogMC4yKTtcblxuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLnNlYWxTcHJpdGUpO1xuICAgIHRoaXMuc2VhbFNwcml0ZVxuICAgICAgLnNldFBvc2l0aW9uKGN4LCBjeSlcbiAgICAgIC5zZXRWaXNpYmxlKHRydWUpXG4gICAgICAuc2V0QWxwaGEoMClcbiAgICAgIC5zZXRTY2FsZSgxLjEpXG4gICAgICAuc2V0Um90YXRpb24oLTAuMTgpO1xuXG4gICAgaWYgKG91dGNvbWUgPT09ICdleGFjdCcpIHtcbiAgICAgIHRoaXMuc2VhbFNwcml0ZS5jbGVhclRpbnQoKTtcbiAgICB9IGVsc2UgaWYgKG91dGNvbWUgPT09ICdhcmJpdHJhcnknKSB7XG4gICAgICB0aGlzLnNlYWxTcHJpdGUuc2V0VGludCgweGZmNzc2Nik7XG4gICAgICB0aGlzLnVucmVzdEZsYXNoID0gMS4wO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMzIwLCAwLjAwOSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2VhbFNwcml0ZS5zZXRUaW50KDB4ZmZjZjc3KTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDE2MCwgMC4wMDQpO1xuICAgIH1cblxuICAgIGNvbnN0IHRhcmdldFNjYWxlID0gTWF0aC5taW4oMC40NiwgKHRoaXMuc2NhbGUuaGVpZ2h0ICogMC4xNikgLyAyNTYpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnNlYWxTcHJpdGUsXG4gICAgICBhbHBoYTogMC45NixcbiAgICAgIHNjYWxlOiB0YXJnZXRTY2FsZSxcbiAgICAgIHJvdGF0aW9uOiAwLFxuICAgICAgZHVyYXRpb246IDI0MCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgICAgIHRhcmdldHM6IHRoaXMuc2VhbFNwcml0ZSxcbiAgICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgICBkZWxheTogNjUwLFxuICAgICAgICAgIGR1cmF0aW9uOiAzNTAsXG4gICAgICAgICAgZWFzZTogJ1NpbmUuZWFzZUluJyxcbiAgICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgICB0aGlzLnNlYWxTcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRTY2VuZSh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5iZykgcmV0dXJuO1xuXG4gICAgLy8gQ292ZXIgdmlld3BvcnQgd2hpbGUgYmlhc2luZyBzbGlnaHRseSB1cHdhcmQgc28gdGhlIGRhaXMgYW5kIGJyYXppZXJzIHN0YXkgdmlzaWJsZSBhYm92ZSB0aGUgVUkgcGFuZWxzXG4gICAgY29uc3QgdGV4VyA9IDIwNDg7XG4gICAgY29uc3QgdGV4SCA9IDEwMjQ7XG4gICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heCh3aWR0aCAvIHRleFcsIGhlaWdodCAvIHRleEgpO1xuICAgIGNvbnN0IGRyYXdXID0gdGV4VyAqIHNjYWxlO1xuICAgIGNvbnN0IGRyYXdIID0gdGV4SCAqIHNjYWxlO1xuICAgIGNvbnN0IGNlbnRlclggPSB3aWR0aCAqIDAuNTtcbiAgICBjb25zdCBjZW50ZXJZID0gTWF0aC5taW4oaGVpZ2h0ICogMC41OCwgZHJhd0ggKiAwLjUpO1xuXG4gICAgdGhpcy5iZy5zZXRQb3NpdGlvbihjZW50ZXJYLCBjZW50ZXJZKS5zZXRTY2FsZShzY2FsZSk7XG4gICAgdGhpcy5iZ1JlY3QgPSB7XG4gICAgICB4OiBjZW50ZXJYIC0gZHJhd1cgKiAwLjUsXG4gICAgICB5OiBjZW50ZXJZIC0gZHJhd0ggKiAwLjUsXG4gICAgICB3OiBkcmF3VyxcbiAgICAgIGg6IGRyYXdILFxuICAgICAgc2NhbGUsXG4gICAgfTtcblxuICAgIHRoaXMudW5yZXN0T3ZlcmxheS5zZXRTaXplKHdpZHRoLCBoZWlnaHQpO1xuXG4gICAgZm9yIChjb25zdCB0b3JjaCBvZiB0aGlzLnRvcmNoZXMpIHtcbiAgICAgIGNvbnN0IHR4ID0gdGhpcy5iZ1JlY3QueCArIHRoaXMuYmdSZWN0LncgKiB0b3JjaC5ub3JtWDtcbiAgICAgIGNvbnN0IHR5ID0gdGhpcy5iZ1JlY3QueSArIHRoaXMuYmdSZWN0LmggKiB0b3JjaC5ub3JtWTtcbiAgICAgIHRvcmNoLmhhbG8uc2V0UG9zaXRpb24odHgsIHR5KS5zZXRSYWRpdXMoMTEwICogc2NhbGUpO1xuICAgICAgdG9yY2guY29yZS5zZXRQb3NpdGlvbih0eCwgdHkpLnNldFJhZGl1cygzOCAqIHNjYWxlKTtcbiAgICB9XG5cbiAgICB0aGlzLnBvc2l0aW9uQ2hhcmFjdGVycygpO1xuICB9XG5cbiAgcHJpdmF0ZSBwb3NpdGlvbkNoYXJhY3RlcnMoKTogdm9pZCB7XG4gICAgY29uc3QgcyA9IHRoaXMuYmdSZWN0LnNjYWxlO1xuICAgIC8vIFNjYWxlIHNwcml0ZXMgcHJvcG9ydGlvbmFsbHkgdG8gY291cnRyb29tIGJhY2tncm91bmRcbiAgICBjb25zdCBzdGVsZVNjYWxlID0gMC40MiAqIHM7XG4gICAgY29uc3QgbWFnU2NhbGUgPSAwLjQ0ICogcztcbiAgICBjb25zdCBsaXRTY2FsZSA9IDAuNDggKiBzO1xuXG4gICAgLy8gRGFpcyBwb3NpdGlvbnMgKHVwcGVyIGNlbnRlci1yaWdodCBvZiBjb3VydHJvb21fYmcucG5nKVxuICAgIGNvbnN0IHN0ZWxlWCA9IHRoaXMuYmdSZWN0LnggKyB0aGlzLmJnUmVjdC53ICogMC41MzU7XG4gICAgY29uc3Qgc3RlbGVZID0gdGhpcy5iZ1JlY3QueSArIHRoaXMuYmdSZWN0LmggKiAwLjMwNTtcbiAgICB0aGlzLnN0ZWxlLnNldFBvc2l0aW9uKHN0ZWxlWCwgc3RlbGVZKS5zZXRTY2FsZShzdGVsZVNjYWxlKS5zZXREYXRhKCdiYXNlU2NhbGUnLCBzdGVsZVNjYWxlKTtcblxuICAgIGNvbnN0IG1hZ1ggPSB0aGlzLmJnUmVjdC54ICsgdGhpcy5iZ1JlY3QudyAqIDAuNjI1O1xuICAgIGNvbnN0IG1hZ1kgPSB0aGlzLmJnUmVjdC55ICsgdGhpcy5iZ1JlY3QuaCAqIDAuMzE1O1xuICAgIHRoaXMubWFnaXN0cmF0ZS5zZXRQb3NpdGlvbihtYWdYLCBtYWdZKS5zZXRTY2FsZShtYWdTY2FsZSkuc2V0RGF0YSgnYmFzZVNjYWxlJywgbWFnU2NhbGUpO1xuXG4gICAgLy8gTGl0aWdhbnRzIHN0YW5kaW5nIHByb21pbmVudGx5IGluIHRoZSBzdW5saXQgY291cnRyb29tIHN0YWdlIGluIGZyb250IG9mIHRoZSBkYWlzXG4gICAgY29uc3QgcFggPSB0aGlzLmJnUmVjdC54ICsgdGhpcy5iZ1JlY3QudyAqIDAuMzE7XG4gICAgY29uc3QgcFkgPSB0aGlzLmJnUmVjdC55ICsgdGhpcy5iZ1JlY3QuaCAqIDAuMzU1O1xuICAgIHRoaXMucGxhaW50aWZmU3ByaXRlLnNldFBvc2l0aW9uKHBYLCBwWSkuc2V0U2NhbGUobGl0U2NhbGUgKiAwLjk0KTtcbiAgICB0aGlzLnBsYWludGlmZlNoYWRvdy5zZXRQb3NpdGlvbihwWCwgcFkgLSA1ICogcykuc2V0U2NhbGUocyAqIDAuOSk7XG5cbiAgICBjb25zdCBkWCA9IHRoaXMuYmdSZWN0LnggKyB0aGlzLmJnUmVjdC53ICogMC40MTU7XG4gICAgY29uc3QgZFkgPSB0aGlzLmJnUmVjdC55ICsgdGhpcy5iZ1JlY3QuaCAqIDAuMzY1O1xuICAgIHRoaXMuZGVmZW5kYW50U3ByaXRlLnNldFBvc2l0aW9uKGRYLCBkWSkuc2V0U2NhbGUobGl0U2NhbGUgKiAwLjk0KTtcbiAgICB0aGlzLmRlZmVuZGFudFNoYWRvdy5zZXRQb3NpdGlvbihkWCwgZFkgLSA1ICogcykuc2V0U2NhbGUocyAqIDAuOSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IENvdXJ0Q2FzZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IENPVVJUX0NBU0VTOiBDb3VydENhc2VbXSA9IFtcbiAge1xuICAgIGlkOiAnY2FzZV8xX2NvbGxhcHNlZF9zdG9yZWhvdXNlJyxcbiAgICB0aXRsZTogJ1RoZSBDb2xsYXBzZWQgTXVkLUJyaWNrIFN0b3JlaG91c2UnLFxuICAgIGNhdGVnb3J5OiAnUHJvcGVydHknLFxuICAgIHN1bW1hcnk6XG4gICAgICAnQSBuZXdseSBidWlsdCBncmFpbiBzdG9yZWhvdXNlIHdhbGwgY29sbGFwc2VkIGR1cmluZyB0aGUgbmlnaHQsIGNydXNoaW5nIDEyIHNhY2tzIG9mIGJhcmxleS4gRm9ydHVuYXRlbHksIG5vIG9uZSB3YXMgaW5zaWRlIG9yIGluanVyZWQuJyxcbiAgICByZWxldmFudExhd0NvZGU6ICdcdTAwQTcgMjMyJyxcbiAgICByZWxldmFudExhd0V4Y2VycHQ6XG4gICAgICAnXHUwMEE3IDIzMjogV2hlbiBhIHBvb3JseSBidWlsdCBzdHJ1Y3R1cmUgY29sbGFwc2VzIGFuZCBkZXN0cm95cyBnb29kcyAod2l0aCBubyBsb3NzIG9mIGxpZmUpLCB0aGUgYnVpbGRlciBtdXN0IHJlcGxhY2UgYWxsIHJ1aW5lZCBnb29kcyBhbmQgcmVidWlsZCB0aGUgZmFsbGVuIHdhbGwgYXQgaGlzIG93biBleHBlbnNlLicsXG4gICAgcGxhaW50aWZmOiB7XG4gICAgICBuYW1lOiAnRW5saWwtQmFuaScsXG4gICAgICBvY2N1cGF0aW9uOiAnRXN0YXRlIE93bmVyJyxcbiAgICAgIHNvY2lhbENsYXNzOiAnQXdpbHUnLFxuICAgICAgc3ByaXRlS2V5OiAnbm9ibGVfYXdpbHUnLFxuICAgICAgdGVzdGltb255OlxuICAgICAgICAnXHUyMDFDQnVpbGRlciBSaW0tU2luIHVzZWQgZGFtcCBtdWQgYnJpY2tzISBUaGUgd2FsbCBjYXZlZCBpbiBhbmQgcnVpbmVkIHR3ZWx2ZSBzYWNrcyBvZiBteSBmaW5lc3QgYmFybGV5Llx1MjAxRCcsXG4gICAgfSxcbiAgICBkZWZlbmRhbnQ6IHtcbiAgICAgIG5hbWU6ICdSaW0tU2luJyxcbiAgICAgIG9jY3VwYXRpb246ICdNYXN0ZXIgQnVpbGRlcicsXG4gICAgICBzb2NpYWxDbGFzczogJ011c2hrZW51JyxcbiAgICAgIHNwcml0ZUtleTogJ2NvbW1vbmVyX211c2hrZW51JyxcbiAgICAgIHRlc3RpbW9ueTpcbiAgICAgICAgJ1x1MjAxQ0kgYWRtaXQgbXkgbW9ydGFyIHdhcyBoYXN0eSwgTWFnaXN0cmF0ZVx1MjAxNHlldCBubyBvbmUgd2FzIGh1cnQhIFN1cmVseSBJIHNob3VsZCBub3QgbG9zZSBteSBsaWZlIG92ZXIgZ3JhaW4uXHUyMDFEJyxcbiAgICB9LFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjMV9wcm9wX2hhcnNoJyxcbiAgICAgICAgdGV4dDogJ0FwcGx5IFx1MDBBNyAyMjk6IFNlbnRlbmNlIHRoZSBidWlsZGVyIHRvIGRlYXRoIGZvciBjb25zdHJ1Y3RpbmcgYSBjb2xsYXBzaW5nIHdhbGwuJyxcbiAgICAgICAgb3V0Y29tZVR5cGU6ICd3cm9uZ19wcm9wJyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IC0xMCxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTgsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0xMCxcbiAgICAgICAgaGVhZGxpbmU6ICdEaXNwcm9wb3J0aW9uYXRlIFJ1bGluZycsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdUb28gaGFyc2ghIFx1MDBBNyAyMjkgYXBwbGllcyBvbmx5IHdoZW4gYSBjb2xsYXBzZSBraWxscyB0aGUgaG9tZW93bmVyLiBCZWNhdXNlIG9ubHkgYmFybGV5IGFuZCBhIHdhbGwgd2VyZSBkYW1hZ2VkLCBcdTAwQTcgMjMyIHJlcXVpcmVzIG1hdGVyaWFsIHJlc3RpdHV0aW9uLCBub3QgZXhlY3V0aW9uLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2MxX2V4YWN0JyxcbiAgICAgICAgdGV4dDogJ0FwcGx5IFx1MDBBNyAyMzI6IE9yZGVyIFJpbS1TaW4gdG8gcmVwbGFjZSBhbGwgMTIgYmFybGV5IHNhY2tzIGFuZCByZWJ1aWxkIHRoZSB3YWxsIGF0IGhpcyBvd24gY29zdC4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ2V4YWN0JyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IDYsXG4gICAgICAgIGRlbHRhTWVyY2hhbnQ6IDYsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IDEyLFxuICAgICAgICBoZWFkbGluZTogJ1N0YXR1dG9yeSBSdWxpbmcgVXBoZWxkJyxcbiAgICAgICAgZmVlZGJhY2s6XG4gICAgICAgICAgJ0V4YWN0IG1hdGNoISBVbmRlciBcdTAwQTcgMjMyLCB3aGVuIG5lZ2xpZ2VuY2UgZGFtYWdlcyBvbmx5IGdvb2RzIGFuZCB3YWxscywgcHJvcG9ydGlvbmFsaXR5IG1lYW5zIGZ1bGwgbWF0ZXJpYWwgcmVwbGFjZW1lbnQgYW5kIHJlYnVpbGRpbmdcdTIwMTRubyBtb3JlLCBubyBsZXNzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2MxX3dyb25nX2NsYXNzJyxcbiAgICAgICAgdGV4dDogJ09yZGVyIHRoZSBub2JsZSBob21lb3duZXIgdG8gcGF5IGhhbGYgdGhlIHJlcGFpciBjb3N0IHNpbmNlIGhlIGhpcmVkIGEgTXVzaGtlbnUgYnVpbGRlci4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ3dyb25nX2NsYXNzJyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IC04LFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtNixcbiAgICAgICAgZGVsdGFDb25zaXN0ZW5jeTogLTksXG4gICAgICAgIGhlYWRsaW5lOiAnTWlzYXBwbGllZCBSZXNwb25zaWJpbGl0eScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdUaGUgQ29kZSBob2xkcyBidWlsZGVycyBzdHJpY3RseSByZXNwb25zaWJsZSBmb3IgZmF1bHR5IGNvbnN0cnVjdGlvbiByZWdhcmRsZXNzIG9mIHRoZSBjbGllbnRcdTIwMTlzIHdlYWx0aC4gQ2hlY2sgXHUwMEE3IDIzMiBvbiB0aGUgUHJvcGVydHkgc3RlbGUuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzFfYXJiaXRyYXJ5JyxcbiAgICAgICAgdGV4dDogJ0lnbm9yZSB0aGUgc3RlbGUgYW5kIG9yZGVyIGJvdGggbWVuIHRvIHNwbGl0IHRoZSBydWluZWQgYmFybGV5IGluIHNpbGVuY2UuJyxcbiAgICAgICAgb3V0Y29tZVR5cGU6ICdhcmJpdHJhcnknLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogLTI0LFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtMTYsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0yMCxcbiAgICAgICAgaGVhZGxpbmU6ICdQdWJsaWMgVW5yZXN0IFx1MjAxNCBBcmJpdHJhcnkgUnVsaW5nIScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdDaXRpemVucyBwcm90ZXN0IG91dHNpZGUgdGhlIGdhdGUhIElnbm9yaW5nIHRoZSBwdWJsaWMgYmFzYWx0IHN0ZWxlIGRlc3Ryb3lzIHRydXN0IGluIHdyaXR0ZW4gbGF3LCB3aGljaCB3YXMgY2FydmVkIHNwZWNpZmljYWxseSBzbyBqdWRnZXMgY291bGQgbm90IGludmVudCBydWxlcyBvbiBhIHdoaW0uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FzZV8yX2Zsb29kZWRfYmFybGV5JyxcbiAgICB0aXRsZTogJ1RoZSBCcmVhY2hlZCBFdXBocmF0ZXMgQ2FuYWwgRGlrZScsXG4gICAgY2F0ZWdvcnk6ICdBZ3JpY3VsdHVyZScsXG4gICAgc3VtbWFyeTpcbiAgICAgICdTcHJpbmcgc25vd21lbHQgc3dlbGxlZCB0aGUgY2FuYWwuIEZhcm1lciBOdXItQWRhZCBmYWlsZWQgdG8gcmVwYWlyIGNyYWNrcyBpbiBoaXMgc2VjdGlvbiBvZiB0aGUgZGlrZSwgYW5kIGZsb29kd2F0ZXJzIHdhc2hlZCBhd2F5IGhpcyBuZWlnaGJvclx1MjAxOXMgYmFybGV5IGZpZWxkLicsXG4gICAgcmVsZXZhbnRMYXdDb2RlOiAnXHUwMEE3IDUzJyxcbiAgICByZWxldmFudExhd0V4Y2VycHQ6XG4gICAgICAnXHUwMEE3IDUzOiBJZiBhIGZhcm1lciBmYWlscyB0byBzdHJlbmd0aGVuIGhpcyBpcnJpZ2F0aW9uIGRpa2UgYW5kIHRoZSBicmVhY2ggZmxvb2RzIGhpcyBuZWlnaGJvclx1MjAxOXMgZmllbGQsIGhlIG11c3QgcmVwbGFjZSB0aGUgcnVpbmVkIGdyYWluIGluIGZ1bGwuJyxcbiAgICBwbGFpbnRpZmY6IHtcbiAgICAgIG5hbWU6ICdXYXJhZC1TaW4nLFxuICAgICAgb2NjdXBhdGlvbjogJ0JhcmxleSBGYXJtZXInLFxuICAgICAgc29jaWFsQ2xhc3M6ICdNdXNoa2VudScsXG4gICAgICBzcHJpdGVLZXk6ICdjb21tb25lcl9tdXNoa2VudScsXG4gICAgICB0ZXN0aW1vbnk6XG4gICAgICAgICdcdTIwMUNJIHdhcm5lZCBOdXItQWRhZCB0d2ljZSBhYm91dCBoaXMgY3J1bWJsaW5nIGVhcnRoZW4gYmFuayEgTm93IG15IGVudGlyZSBzcHJpbmcgYmFybGV5IGNyb3AgaXMgZHJvd25lZC5cdTIwMUQnLFxuICAgIH0sXG4gICAgZGVmZW5kYW50OiB7XG4gICAgICBuYW1lOiAnTnVyLUFkYWQnLFxuICAgICAgb2NjdXBhdGlvbjogJ0NhbmFsIExhbmRob2xkZXInLFxuICAgICAgc29jaWFsQ2xhc3M6ICdBd2lsdScsXG4gICAgICBzcHJpdGVLZXk6ICdub2JsZV9hd2lsdScsXG4gICAgICB0ZXN0aW1vbnk6XG4gICAgICAgICdcdTIwMUNUaGUgRXVwaHJhdGVzIHJpc2VzIGV2ZXJ5IHNwcmluZyEgV2h5IHNob3VsZCBhbiBBd2lsdSBwYXkgZnVsbCBncmFpbiB0byBhIGNvbW1vbmVyIG92ZXIgcml2ZXIgbXVkP1x1MjAxRCcsXG4gICAgfSxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzJfZXhhY3QnLFxuICAgICAgICB0ZXh0OiAnQXBwbHkgXHUwMEE3IDUzOiBPcmRlciBOdXItQWRhZCB0byByZXBheSB0aGUgZnVsbCBoYXJ2ZXN0IG9mIHJ1aW5lZCBiYXJsZXkgdG8gV2FyYWQtU2luLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnZXhhY3QnLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogNyxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogNSxcbiAgICAgICAgZGVsdGFDb25zaXN0ZW5jeTogMTIsXG4gICAgICAgIGhlYWRsaW5lOiAnU3RhdHV0b3J5IFJ1bGluZyBVcGhlbGQnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnV2VsbCBqdWRnZWQhIEJhYnlsb25cdTIwMTlzIHN1cnZpdmFsIGRlcGVuZGVkIG9uIHNoYXJlZCBpcnJpZ2F0aW9uIGNhbmFscy4gXHUwMEE3IDUzIHJlcXVpcmVzIGZ1bGwgZ3JhaW4gcmVzdGl0dXRpb24gZnJvbSBhbnkgbmVnbGlnZW50IGRpa2Ugb3duZXIuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzJfd3JvbmdfY2xhc3MnLFxuICAgICAgICB0ZXh0OiAnRXhjdXNlIE51ci1BZGFkIGZyb20gcGF5aW5nIGdyYWluIGJlY2F1c2UgaGUgaXMgYW4gQXdpbHUgYW5kIFdhcmFkLVNpbiBpcyBvbmx5IGEgTXVzaGtlbnUuJyxcbiAgICAgICAgb3V0Y29tZVR5cGU6ICd3cm9uZ19jbGFzcycsXG4gICAgICAgIGRlbHRhU3RhYmlsaXR5OiAtMTIsXG4gICAgICAgIGRlbHRhTWVyY2hhbnQ6IC02LFxuICAgICAgICBkZWx0YUNvbnNpc3RlbmN5OiAtMTAsXG4gICAgICAgIGhlYWRsaW5lOiAnTWlzYXBwbGllZCBTb2NpYWwgQ2xhc3MnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnV2hpbGUgc29jaWFsIGNsYXNzIG1hdHRlcmVkIGluIGluanVyeSBjYXNlcywgXHUwMEE3IDUzIGRvZXMgbm90IGV4Y3VzZSBub2JsZXMgZnJvbSBtYWludGFpbmluZyBpcnJpZ2F0aW9uIGRpa2VzLiBVbmNoZWNrZWQgZmxvb2RzIHRocmVhdGVuIHRoZSB3aG9sZSBjaXR5LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2MyX3dyb25nX3Byb3AnLFxuICAgICAgICB0ZXh0OiAnRmluZSBOdXItQWRhZCBqdXN0IDIgc2hla2VscyBvZiBzaWx2ZXIgYXMgYSBzeW1ib2xpYyB3YXJuaW5nLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnd3JvbmdfcHJvcCcsXG4gICAgICAgIGRlbHRhU3RhYmlsaXR5OiAtOSxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTUsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC05LFxuICAgICAgICBoZWFkbGluZTogJ0Rpc3Byb3BvcnRpb25hdGUgUnVsaW5nJyxcbiAgICAgICAgZmVlZGJhY2s6XG4gICAgICAgICAgJ1RvbyBsZW5pZW50ISBBIHRpbnkgdG9rZW4gZmluZSBsZWF2ZXMgV2FyYWQtU2luIHVuYWJsZSB0byBmZWVkIGhpcyBmYW1pbHkuIFx1MDBBNyA1MyByZXF1aXJlcyByZXBsYWNpbmcgdGhlIGVudGlyZSBsb3N0IGJhcmxleSBoYXJ2ZXN0LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2MyX2FyYml0cmFyeScsXG4gICAgICAgIHRleHQ6ICdCbGFtZSB0aGUgcml2ZXIgc3Bpcml0cyBhbmQgc2VpemUgYm90aCBmYXJtcyBmb3IgdGhlIHJveWFsIHRyZWFzdXJ5LicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnYXJiaXRyYXJ5JyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IC0yNixcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTE0LFxuICAgICAgICBkZWx0YUNvbnNpc3RlbmN5OiAtMjAsXG4gICAgICAgIGhlYWRsaW5lOiAnUHVibGljIFVucmVzdCBcdTIwMTQgQXJiaXRyYXJ5IFJ1bGluZyEnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnT3V0cmFnZSBlcnVwdHMgaW4gdGhlIGNvdXJ0eWFyZCEgU2VpemluZyBmYXJtcyB3aXRob3V0IGEgd3JpdHRlbiBzdGF0dXRlIHZpb2xhdGVzIHRoZSBjb3JlIHB1cnBvc2Ugb2YgSGFtbXVyYWJpXHUyMDE5cyBwdWJsaWMgY29kZTogcHJlZGljdGFibGUsIHdyaXR0ZW4ganVzdGljZS4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXNlXzNfdW5zZWFsZWRfcmVjZWlwdCcsXG4gICAgdGl0bGU6ICdUaGUgVW5zZWFsZWQgU2lsdmVyIENhcmF2YW4nLFxuICAgIGNhdGVnb3J5OiAnQ29tbWVyY2UnLFxuICAgIHN1bW1hcnk6XG4gICAgICAnQ2FyYXZhbiBtZXJjaGFudCBTaGFtYXNoLUhhemlyIGVudHJ1c3RlZCAxNSBzaGVrZWxzIG9mIHdvb2wgdG8gdHJhZGluZyBhZ2VudCBJZGRpbi1EYWdhbi4gSWRkaW4tRGFnYW4gY2xhaW1zIGhlIGFscmVhZHkgcmVwYWlkIHRoZSBzaWx2ZXIsIGJ1dCBoZSBob2xkcyBubyBzZWFsZWQgY2xheSByZWNlaXB0LicsXG4gICAgcmVsZXZhbnRMYXdDb2RlOiAnXHUwMEE3IDEwNCcsXG4gICAgcmVsZXZhbnRMYXdFeGNlcnB0OlxuICAgICAgJ1x1MDBBNyAxMDQ6IEEgdHJhZGluZyBhZ2VudCBtdXN0IG9idGFpbiBhIHNlYWxlZCBjbGF5IHJlY2VpcHQgd2hlbiByZXBheWluZyBhIG1lcmNoYW50LiBXaXRob3V0IGEgc2VhbGVkIHJlY2VpcHQsIHVucmVjb3JkZWQgcmVwYXltZW50cyBjYW5ub3QgYmUgY2xhaW1lZCBpbiBjb3VydC4nLFxuICAgIHBsYWludGlmZjoge1xuICAgICAgbmFtZTogJ1NoYW1hc2gtSGF6aXInLFxuICAgICAgb2NjdXBhdGlvbjogJ0NhcmF2YW4gTWVyY2hhbnQnLFxuICAgICAgc29jaWFsQ2xhc3M6ICdBd2lsdScsXG4gICAgICBzcHJpdGVLZXk6ICdtZXJjaGFudCcsXG4gICAgICB0ZXN0aW1vbnk6XG4gICAgICAgICdcdTIwMUNIZXJlIGlzIG91ciBvcmlnaW5hbCBjb250cmFjdCB0YWJsZXQgZm9yIDE1IHNoZWtlbHMgb2Ygd29vbC4gSWRkaW4tRGFnYW4gaGFzIGJyb3VnaHQgbWUgbmVpdGhlciBzaWx2ZXIgbm9yIGEgc2VhbGVkIHJlY2VpcHQhXHUyMDFEJyxcbiAgICB9LFxuICAgIGRlZmVuZGFudDoge1xuICAgICAgbmFtZTogJ0lkZGluLURhZ2FuJyxcbiAgICAgIG9jY3VwYXRpb246ICdUcmFkaW5nIEFnZW50JyxcbiAgICAgIHNvY2lhbENsYXNzOiAnTXVzaGtlbnUnLFxuICAgICAgc3ByaXRlS2V5OiAnY29tbW9uZXJfbXVzaGtlbnUnLFxuICAgICAgdGVzdGltb255OlxuICAgICAgICAnXHUyMDFDSSBoYW5kZWQgaGltIHRoZSBzaWx2ZXIgYXQgdGhlIGNpdHkgZ2F0ZSBsYXN0IG1vbnRoISBXZSB3ZXJlIGluIGEgcnVzaCwgc28gSSBkaWQgbm90IGFzayBmb3IgYSBzZWFsZWQgY2xheSByZWNlaXB0Llx1MjAxRCcsXG4gICAgfSxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzNfd3JvbmdfcHJvcCcsXG4gICAgICAgIHRleHQ6ICdBcHBseSBcdTAwQTcgMTA3OiBGb3JjZSB0aGUgbWVyY2hhbnQgdG8gcGF5IHRoZSBhZ2VudCA2IHRpbWVzIHRoZSBzaWx2ZXIgZm9yIGRlbnlpbmcgcGF5bWVudC4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ3dyb25nX3Byb3AnLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogLTgsXG4gICAgICAgIGRlbHRhTWVyY2hhbnQ6IC0xNixcbiAgICAgICAgZGVsdGFDb25zaXN0ZW5jeTogLTEwLFxuICAgICAgICBoZWFkbGluZTogJ01pc2FwcGxpZWQgQ29tbWVyY2UgU3RhdHV0ZScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdNZXJjaGFudHMgYXJlIGFsYXJtZWQhIFx1MDBBNyAxMDcgb25seSBhcHBsaWVzIHdoZW4gdGhlIGFnZW50IHByb3ZlcyByZXBheW1lbnQgd2l0aCB3aXRuZXNzZXMgb3IgYSBzZWFsLiBXaXRob3V0IGEgc2VhbGVkIHJlY2VpcHQsIFx1MDBBNyAxMDQgZ292ZXJucyB0aGUgZGlzcHV0ZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjM19hcmJpdHJhcnknLFxuICAgICAgICB0ZXh0OiAnRmxpcCBhIGJyb256ZSBzY2FsZSB3ZWlnaHQgdG8gZGVjaWRlIHdobyBpcyB0ZWxsaW5nIHRoZSB0cnV0aC4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ2FyYml0cmFyeScsXG4gICAgICAgIGRlbHRhU3RhYmlsaXR5OiAtMjQsXG4gICAgICAgIGRlbHRhTWVyY2hhbnQ6IC0yMCxcbiAgICAgICAgZGVsdGFDb25zaXN0ZW5jeTogLTIwLFxuICAgICAgICBoZWFkbGluZTogJ1B1YmxpYyBVbnJlc3QgXHUyMDE0IEFyYml0cmFyeSBSdWxpbmchJyxcbiAgICAgICAgZmVlZGJhY2s6XG4gICAgICAgICAgJ0NhcmF2YW4gZ3VpbGRzIHByb3Rlc3QhIERlY2lkaW5nIGNvbW1lcmNpYWwgY29udHJhY3RzIGJ5IGNoYW5jZSB1bmRlcm1pbmVzIHdyaXR0ZW4gcmVjb3JkLWtlZXBpbmcgYW5kIGRyaXZlcyB0cmFkZSBhd2F5IGZyb20gQmFieWxvbi4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjM19leGFjdCcsXG4gICAgICAgIHRleHQ6ICdBcHBseSBcdTAwQTcgMTA0OiBSdWxlIGZvciB0aGUgbWVyY2hhbnQgYmVjYXVzZSB1bnNlYWxlZCByZXBheW1lbnRzIGNhbm5vdCBiZSBjbGFpbWVkIGluIGNvdXJ0LicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnZXhhY3QnLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogNSxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogMTAsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IDEyLFxuICAgICAgICBoZWFkbGluZTogJ1N0YXR1dG9yeSBSdWxpbmcgVXBoZWxkJyxcbiAgICAgICAgZmVlZGJhY2s6XG4gICAgICAgICAgJ0NvbnNpc3RlbnQgd2l0aCBcdTAwQTcgMTA0ISBSZXF1aXJpbmcgc2VhbGVkIGNsYXkgcmVjZWlwdHMgbWFkZSBsb25nLWRpc3RhbmNlIE1lc29wb3RhbWlhbiB0cmFkZSB2ZXJpZmlhYmxlIGFuZCBwcmV2ZW50ZWQgZW5kbGVzcyB3b3JkLWFnYWluc3Qtd29yZCBkaXNwdXRlcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjM193cm9uZ19jbGFzcycsXG4gICAgICAgIHRleHQ6ICdDYW5jZWwgdGhlIGRlYnQgYmVjYXVzZSBjb21tb25lciBhZ2VudHMgc2hvdWxkIG5vdCBoYXZlIHRvIGtlZXAgY2xheSByZWNlaXB0cy4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ3dyb25nX2NsYXNzJyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IC04LFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtMTQsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0xMCxcbiAgICAgICAgaGVhZGxpbmU6ICdNaXNhcHBsaWVkIENvbW1lcmNpYWwgUnVsZScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdDb250cmFjdCBydWxlcyBhcHBsaWVkIHN0cmljdGx5IHRvIGFsbCB0cmFkaW5nIGFnZW50cyB1bmRlciBcdTAwQTcgMTA0IHNvIG1lcmNoYW50cyBjb3VsZCB0cnVzdCBjYXJhdmFuIGFncmVlbWVudHMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FzZV80X21hcmtldF9zY3VmZmxlJyxcbiAgICB0aXRsZTogJ1RoZSBNYXJrZXQgU3F1YXJlIEJvbmUtQnJlYWsnLFxuICAgIGNhdGVnb3J5OiAnSW5qdXJ5JyxcbiAgICBzdW1tYXJ5OlxuICAgICAgJ0R1cmluZyBhIGhlYXRlZCBhcmd1bWVudCBvdmVyIGEgcG90dGVyeSBzdGFsbCwgbm9ibGUgQmVsLU1hcmR1ayBzdHJ1Y2sgcG90dGVyIFNpbi1JcWlzaGEgd2l0aCBhIGJyb256ZSBzdGFmZiwgYnJlYWtpbmcgdGhlIHBvdHRlclx1MjAxOXMgYXJtLicsXG4gICAgcmVsZXZhbnRMYXdDb2RlOiAnXHUwMEE3IDE5OCcsXG4gICAgcmVsZXZhbnRMYXdFeGNlcnB0OlxuICAgICAgJ1x1MDBBNyAxOTg6IElmIGFuIEF3aWx1IChub2JsZSkgYnJlYWtzIHRoZSBib25lIG9yIHB1dHMgb3V0IHRoZSBleWUgb2YgYSBNdXNoa2VudSAoY29tbW9uZXIpLCBoZSBwYXlzIDEgbWluYSAoNjAgc2hla2Vscykgb2Ygc2lsdmVyIGluc3RlYWQgb2YgcGh5c2ljYWwgcmV0YWxpYXRpb24uJyxcbiAgICBwbGFpbnRpZmY6IHtcbiAgICAgIG5hbWU6ICdTaW4tSXFpc2hhJyxcbiAgICAgIG9jY3VwYXRpb246ICdNYXJrZXQgUG90dGVyJyxcbiAgICAgIHNvY2lhbENsYXNzOiAnTXVzaGtlbnUnLFxuICAgICAgc3ByaXRlS2V5OiAnY29tbW9uZXJfbXVzaGtlbnUnLFxuICAgICAgdGVzdGltb255OlxuICAgICAgICAnXHUyMDFDTm9ibGUgQmVsLU1hcmR1ayBzaGF0dGVyZWQgbXkgYXJtIHdoZW4gSSBhc2tlZCBoaW0gdG8gc3RlcCBiYWNrIGZyb20gbXkga2lsbiEgSSBjYW5ub3Qgc2hhcGUgY2xheSBmb3IgbW9udGhzLlx1MjAxRCcsXG4gICAgfSxcbiAgICBkZWZlbmRhbnQ6IHtcbiAgICAgIG5hbWU6ICdCZWwtTWFyZHVrJyxcbiAgICAgIG9jY3VwYXRpb246ICdOb2JsZSBMYW5kb3duZXInLFxuICAgICAgc29jaWFsQ2xhc3M6ICdBd2lsdScsXG4gICAgICBzcHJpdGVLZXk6ICdub2JsZV9hd2lsdScsXG4gICAgICB0ZXN0aW1vbnk6XG4gICAgICAgICdcdTIwMUNJIGxvc3QgbXkgdGVtcGVyLCBNYWdpc3RyYXRlLiBJIHdpbGwgb2JleSB3aGF0IGlzIGNhcnZlZCBvbiB0aGUgYmFzYWx0IHN0ZWxlXHUyMDE0Y2hlY2sgbXkgcmFuayBhbmQgaGlzIGNhcmVmdWxseSFcdTIwMUQnLFxuICAgIH0sXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2M0X3dyb25nX2NsYXNzJyxcbiAgICAgICAgdGV4dDogJ0FwcGx5IFx1MDBBNyAxOTY6IEJyZWFrIEJlbC1NYXJkdWtcdTIwMTlzIG93biBhcm0gKFwiYSBib25lIGZvciBhIGJvbmVcIikgZm9yIGVxdWFsIHJldGFsaWF0aW9uLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnd3JvbmdfY2xhc3MnLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogLTEwLFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtNCxcbiAgICAgICAgZGVsdGFDb25zaXN0ZW5jeTogLTEwLFxuICAgICAgICBoZWFkbGluZTogJ1dyb25nIFNvY2lhbCBDbGFzcyBUaWVyIScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdDYXJlZnVsISBcdTAwQTcgMTk2IChcImV5ZSBmb3IgYW4gZXllIC8gYm9uZSBmb3IgYSBib25lXCIpIGFwcGxpZWQgT05MWSB3aGVuIGFuIEF3aWx1IGluanVyZWQgYW5vdGhlciBBd2lsdS4gQmVjYXVzZSBTaW4tSXFpc2hhIGlzIGEgTXVzaGtlbnUsIFx1MDBBNyAxOTggc2V0cyBhIDEtbWluYSBzaWx2ZXIgZmluZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjNF9leGFjdCcsXG4gICAgICAgIHRleHQ6ICdBcHBseSBcdTAwQTcgMTk4OiBPcmRlciBCZWwtTWFyZHVrIHRvIHBheSAxIG1pbmEgKDYwIHNoZWtlbHMpIG9mIHNpbHZlciB0byBTaW4tSXFpc2hhLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnZXhhY3QnLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogNixcbiAgICAgICAgZGVsdGFNZXJjaGFudDogNSxcbiAgICAgICAgZGVsdGFDb25zaXN0ZW5jeTogMTIsXG4gICAgICAgIGhlYWRsaW5lOiAnU3RhdHV0b3J5IFJ1bGluZyBVcGhlbGQnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnQWNjdXJhdGUgcmVhZGluZyBvZiB0aGUgc3RlbGUhIFRoZSBDb2RlIG9mIEhhbW11cmFiaSB3YXMgTk9UIGVxdWFsIGZvciBhbGwgY2xhc3NlczogcGh5c2ljYWwgcmV0YWxpYXRpb24gKFx1MDBBNyAxOTYpIGFwcGxpZWQgYmV0d2VlbiBub2JsZXMsIHdoaWxlIGluanVyaW5nIGEgTXVzaGtlbnUgY2FycmllZCBhIDEtbWluYSBzaWx2ZXIgZmluZSAoXHUwMEE3IDE5OCkuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzRfd3JvbmdfcHJvcCcsXG4gICAgICAgIHRleHQ6ICdBcHBseSBcdTAwQTcgMTk5OiBPcmRlciBCZWwtTWFyZHVrIHRvIHBheSBoYWxmIGFuIGVuc2xhdmVkIHdvcmtlclx1MjAxOXMgdmFsdWUgaW4gc2lsdmVyLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnd3JvbmdfcHJvcCcsXG4gICAgICAgIGRlbHRhU3RhYmlsaXR5OiAtOCxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTQsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0xMCxcbiAgICAgICAgaGVhZGxpbmU6ICdXcm9uZyBTb2NpYWwgQ2xhc3MgVGllciEnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnU2luLUlxaXNoYSBpcyBhIGZyZWUgTXVzaGtlbnUgKGNvbW1vbmVyKSwgbm90IGEgV2FyZHUgKGVuc2xhdmVkIHBlcnNvbikuIENoZWNrIFx1MDBBNyAxOTggb24gdGhlIEluanVyeSBzdGVsZSBmb3IgaW5qdXJpZXMgYWdhaW5zdCBhIE11c2hrZW51LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2M0X2FyYml0cmFyeScsXG4gICAgICAgIHRleHQ6ICdEaXNtaXNzIHRoZSBjYXNlIGNvbXBsZXRlbHkgYW5kIHRlbGwgdGhlIHBvdHRlciB0byBhcG9sb2dpemUgdG8gdGhlIG5vYmxlLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnYXJiaXRyYXJ5JyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IC0yNSxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTEyLFxuICAgICAgICBkZWx0YUNvbnNpc3RlbmN5OiAtMjAsXG4gICAgICAgIGhlYWRsaW5lOiAnUHVibGljIFVucmVzdCBcdTIwMTQgQXJiaXRyYXJ5IFJ1bGluZyEnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnQXJ0aXNhbnMgbWFyY2ggaW4gcHJvdGVzdCEgRXZlbiB0aG91Z2ggQmFieWxvblx1MjAxOXMgY29kZSB3YXMgdW5lcXVhbCBhY3Jvc3MgY2xhc3NlcywgaXQgc3RpbGwgZ3VhcmFudGVlZCBhIGNsZWFyLCBlbmZvcmNlYWJsZSBzaWx2ZXIgcGVuYWx0eSB3aGVuIGEgbm9ibGUgaGFybWVkIGEgY29tbW9uZXIuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FzZV81X3N0b2xlbl90ZW1wbGVfb3gnLFxuICAgIHRpdGxlOiAnVGhlIFN0b2xlbiBUZW1wbGUgT3gnLFxuICAgIGNhdGVnb3J5OiAnUHJvcGVydHknLFxuICAgIHN1bW1hcnk6XG4gICAgICAnQ2FydCBkcml2ZXIgS3VidSB3YXMgY2F1Z2h0IGxlYWRpbmcgYXdheSBhIHByaXplZCBwbG93aW5nIG94IGJyYW5kZWQgd2l0aCB0aGUgZW1ibGVtIG9mIHRoZSBHcmVhdCBUZW1wbGUgb2YgQmFieWxvbi4nLFxuICAgIHJlbGV2YW50TGF3Q29kZTogJ1x1MDBBNyA4JyxcbiAgICByZWxldmFudExhd0V4Y2VycHQ6XG4gICAgICAnXHUwMEE3IDg6IFRoZWZ0IG9mIGFuIG94LCBzaGVlcCwgZG9ua2V5LCBvciBib2F0IGZyb20gdGhlIFRlbXBsZSBvciBQYWxhY2UgcmVxdWlyZXMgMzBcdTAwRDcgcmVzdGl0dXRpb247IHRoZWZ0IGZyb20gYSBNdXNoa2VudSByZXF1aXJlcyAxMFx1MDBENyByZXN0aXR1dGlvbi4nLFxuICAgIHBsYWludGlmZjoge1xuICAgICAgbmFtZTogJ05lcmdhbC1Vc3VyJyxcbiAgICAgIG9jY3VwYXRpb246ICdUZW1wbGUgU3Rld2FyZCcsXG4gICAgICBzb2NpYWxDbGFzczogJ0F3aWx1JyxcbiAgICAgIHNwcml0ZUtleTogJ25vYmxlX2F3aWx1JyxcbiAgICAgIHRlc3RpbW9ueTpcbiAgICAgICAgJ1x1MjAxQ0t1YnUgc3RvbGUgdGhpcyBicmFuZGVkIG94IHN0cmFpZ2h0IGZyb20gdGhlIEdyZWF0IFRlbXBsZVx1MjAxOXMgY291cnR5YXJkISBUaGUgc3RlbGUgc2V0cyBhIHN0cmljdCBwZW5hbHR5IGZvciBUZW1wbGUgcHJvcGVydHkuXHUyMDFEJyxcbiAgICB9LFxuICAgIGRlZmVuZGFudDoge1xuICAgICAgbmFtZTogJ0t1YnUnLFxuICAgICAgb2NjdXBhdGlvbjogJ0NhcnQgRHJpdmVyJyxcbiAgICAgIHNvY2lhbENsYXNzOiAnTXVzaGtlbnUnLFxuICAgICAgc3ByaXRlS2V5OiAnY29tbW9uZXJfbXVzaGtlbnUnLFxuICAgICAgdGVzdGltb255OlxuICAgICAgICAnXHUyMDFDSSB0b29rIHRoZSBveCwgTWFnaXN0cmF0ZSwgYW5kIEkgYW0gcmVhZHkgdG8gcGF5IHJlc3RpdHV0aW9uXHUyMDE0anVzdCB0cmVhdCBpdCBsaWtlIGFueSBjb21tb25lclx1MjAxOXMgb3gsIHBsZWFzZSFcdTIwMUQnLFxuICAgIH0sXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2M1X3dyb25nX2NsYXNzJyxcbiAgICAgICAgdGV4dDogJ09yZGVyIEt1YnUgdG8gcmVwYXkgMTAgdGltZXMgdGhlIG94XHUyMDE5cyB2YWx1ZSwgdGhlIHNhbWUgYXMgc3RlYWxpbmcgZnJvbSBhIE11c2hrZW51LicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnd3JvbmdfY2xhc3MnLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogLTEwLFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtNixcbiAgICAgICAgZGVsdGFDb25zaXN0ZW5jeTogLTEwLFxuICAgICAgICBoZWFkbGluZTogJ1dyb25nIE93bmVyc2hpcCBUaWVyIScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdMb29rIGNsb3NlbHkgYXQgXHUwMEE3IDg6IDEwXHUwMEQ3IHJlcGF5bWVudCBhcHBsaWVzIHRvIGEgTXVzaGtlbnVcdTIwMTlzIGxpdmVzdG9jay4gQmVjYXVzZSB0aGlzIG94IGJlbG9uZ2VkIHRvIHRoZSBUZW1wbGUsIHRoZSBDb2RlIG1hbmRhdGVzIDMwXHUwMEQ3IHJlcGF5bWVudC4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjNV93cm9uZ19wcm9wJyxcbiAgICAgICAgdGV4dDogJ0FwcGx5IFx1MDBBNyAyNDU6IE9yZGVyIEt1YnUgc2ltcGx5IHRvIHJldHVybiB0aGUgb3ggKDEgZm9yIDEpIHdpdGggbm8gZXh0cmEgZmluZS4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ3dyb25nX3Byb3AnLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogLTEwLFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtMTAsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0xMCxcbiAgICAgICAgaGVhZGxpbmU6ICdEaXNwcm9wb3J0aW9uYXRlIFJ1bGluZycsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdcdTAwQTcgMjQ1IGlzIGZvciBhY2NpZGVudGFsIG5lZ2xlY3Qgb2YgYSByZW50ZWQgb3gsIG5vdCBkZWxpYmVyYXRlIHRoZWZ0ISBcdTAwQTcgOCByZXF1aXJlcyBoZWF2eSAzMFx1MDBENyByZXN0aXR1dGlvbiBmb3Igc3RlYWxpbmcgVGVtcGxlIHByb3BlcnR5LicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2M1X2FyYml0cmFyeScsXG4gICAgICAgIHRleHQ6ICdLZWVwIHRoZSBveCBmb3IgeW91ciBvd24gbWFnaXN0cmF0ZVx1MjAxOXMgZXN0YXRlIGFuZCBiYW5pc2ggS3VidSB3aXRob3V0IGNvbnN1bHRpbmcgdGhlIHN0ZWxlLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnYXJiaXRyYXJ5JyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IC0yNixcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTE1LFxuICAgICAgICBkZWx0YUNvbnNpc3RlbmN5OiAtMjAsXG4gICAgICAgIGhlYWRsaW5lOiAnUHVibGljIFVucmVzdCBcdTIwMTQgQXJiaXRyYXJ5IFJ1bGluZyEnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnQ2l0aXplbnMgYWNjdXNlIHRoZSBjb3VydCBvZiBjb3JydXB0aW9uISBBIG1hZ2lzdHJhdGUgbXVzdCBlbmZvcmNlIHRoZSBjYXJ2ZWQgbGF3XHUyMDE0bm90IGludmVudCBwZXJzb25hbCByZXdhcmRzIG91dHNpZGUgdGhlIENvZGUuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzVfZXhhY3QnLFxuICAgICAgICB0ZXh0OiAnQXBwbHkgXHUwMEE3IDggKFRlbXBsZSBUaWVyKTogT3JkZXIgS3VidSB0byByZXBheSAzMCB0aW1lcyB0aGUgb3hcdTIwMTlzIHZhbHVlIHRvIHRoZSBHcmVhdCBUZW1wbGUuJyxcbiAgICAgICAgb3V0Y29tZVR5cGU6ICdleGFjdCcsXG4gICAgICAgIGRlbHRhU3RhYmlsaXR5OiA3LFxuICAgICAgICBkZWx0YU1lcmNoYW50OiA2LFxuICAgICAgICBkZWx0YUNvbnNpc3RlbmN5OiAxMixcbiAgICAgICAgaGVhZGxpbmU6ICdTdGF0dXRvcnkgUnVsaW5nIFVwaGVsZCcsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdFeGFjdCBzdGF0dXRlIGFwcGxpZWQhIFx1MDBBNyA4IHNob3dzIGhvdyBlYXJseSBCYWJ5bG9uaWFuIGxhdyBwcm90ZWN0ZWQgc3RhdGUgYW5kIHRlbXBsZSBpbnN0aXR1dGlvbnMgd2l0aCB0cmlwbGUgdGhlIGZpbmUgKDMwXHUwMEQ3KSBjb21wYXJlZCB0byBjb21tb25lciBwcm9wZXJ0eSAoMTBcdTAwRDcpLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Nhc2VfNl9pbmp1cmVkX3dhcmR1JyxcbiAgICB0aXRsZTogJ1RoZSBDaGFyaW90ICYgdGhlIFdlYXZlclx1MjAxOXMgTGFib3JlcicsXG4gICAgY2F0ZWdvcnk6ICdJbmp1cnknLFxuICAgIHN1bW1hcnk6XG4gICAgICAnTm9ibGUgY2hhcmlvdCBvd25lciBOYWJ1LUFwbGEgc3BlZCB0aHJvdWdoIHRoZSB3ZWF2ZXJzXHUyMDE5IGFsbGV5IGFuZCBzdHJ1Y2sgYSBXYXJkdSAoZW5zbGF2ZWQgd29ya2VyKSBiZWxvbmdpbmcgdG8gbWVyY2hhbnQgRGFtcWF0dW0sIGJyZWFraW5nIHRoZSB3b3JrZXJcdTIwMTlzIGxlZy4nLFxuICAgIHJlbGV2YW50TGF3Q29kZTogJ1x1MDBBNyAxOTknLFxuICAgIHJlbGV2YW50TGF3RXhjZXJwdDpcbiAgICAgICdcdTAwQTcgMTk5OiBJZiBhbiBBd2lsdSBwdXRzIG91dCB0aGUgZXllIG9yIGJyZWFrcyB0aGUgYm9uZSBvZiBhbm90aGVyIGhvdXNlaG9sZFx1MjAxOXMgV2FyZHUgKGVuc2xhdmVkIHBlcnNvbiksIGhlIG11c3QgcGF5IGhhbGYgdGhlIGVuc2xhdmVkIHBlcnNvblx1MjAxOXMgdmFsdWUgaW4gc2lsdmVyIHRvIHRoZSBvd25lci4nLFxuICAgIHBsYWludGlmZjoge1xuICAgICAgbmFtZTogJ0RhbXFhdHVtJyxcbiAgICAgIG9jY3VwYXRpb246ICdUZXh0aWxlIE1lcmNoYW50IChPd25lciknLFxuICAgICAgc29jaWFsQ2xhc3M6ICdBd2lsdScsXG4gICAgICBzcHJpdGVLZXk6ICdtZXJjaGFudCcsXG4gICAgICB0ZXN0aW1vbnk6XG4gICAgICAgICdcdTIwMUNOYWJ1LUFwbGFcdTIwMTlzIHJlY2tsZXNzIGNoYXJpb3QgYnJva2UgdGhlIGxlZyBvZiBteSBza2lsbGVkIFdhcmR1IHdlYXZlciEgSGUgY2Fubm90IHdvcmsgdGhlIGxvb20gZm9yIHRoZSBzZWFzb24uXHUyMDFEJyxcbiAgICB9LFxuICAgIGRlZmVuZGFudDoge1xuICAgICAgbmFtZTogJ05hYnUtQXBsYScsXG4gICAgICBvY2N1cGF0aW9uOiAnTm9ibGUgQ2hhcmlvdGVlcicsXG4gICAgICBzb2NpYWxDbGFzczogJ0F3aWx1JyxcbiAgICAgIHNwcml0ZUtleTogJ25vYmxlX2F3aWx1JyxcbiAgICAgIHRlc3RpbW9ueTpcbiAgICAgICAgJ1x1MjAxQ0l0IHdhcyBhbiBhY2NpZGVudCBpbiBhIG5hcnJvdyBsYW5lISBJIGtub3cgSSBvd2Ugc2lsdmVyIHVuZGVyIHRoZSBDb2RlXHUyMDE0dGVsbCBtZSB0aGUgZXhhY3QgYW1vdW50IGZvciBhIFdhcmR1Llx1MjAxRCcsXG4gICAgfSxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzZfd3JvbmdfY2xhc3MnLFxuICAgICAgICB0ZXh0OiAnQXBwbHkgXHUwMEE3IDE5NjogQnJlYWsgTmFidS1BcGxhXHUyMDE5cyBvd24gbGVnIGJlY2F1c2UgYm90aCBob3VzZWhvbGQgb3duZXJzIGFyZSBBd2lsdS4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ3dyb25nX2NsYXNzJyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IC0xMCxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTUsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0xMCxcbiAgICAgICAgaGVhZGxpbmU6ICdXcm9uZyBTb2NpYWwgQ2xhc3MgVGllciEnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnVGhlIGluanVyZWQgcGVyc29uIGlzIGEgV2FyZHUsIG5vdCBhbiBBd2lsdS4gVW5kZXIgSGFtbXVyYWJpXHUyMDE5cyBoaWVyYXJjaHksIFx1MDBBNyAxOTkgc2V0cyBzaWx2ZXIgY29tcGVuc2F0aW9uIChoYWxmIHRoZSBXYXJkdVx1MjAxOXMgdmFsdWUpIHBhaWQgdG8gdGhlIG93bmVyLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2M2X2V4YWN0JyxcbiAgICAgICAgdGV4dDogJ0FwcGx5IFx1MDBBNyAxOTk6IE9yZGVyIE5hYnUtQXBsYSB0byBwYXkgaGFsZiB0aGUgV2FyZHVcdTIwMTlzIHZhbHVlIGluIHNpbHZlciB0byBEYW1xYXR1bS4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ2V4YWN0JyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IDYsXG4gICAgICAgIGRlbHRhTWVyY2hhbnQ6IDcsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IDEyLFxuICAgICAgICBoZWFkbGluZTogJ1N0YXR1dG9yeSBSdWxpbmcgVXBoZWxkJyxcbiAgICAgICAgZmVlZGJhY2s6XG4gICAgICAgICAgJ0hpc3RvcmljYWxseSBhY2N1cmF0ZSB0byBcdTAwQTcgMTk5ISBOb3RpY2UgaG93IHRoZSBDb2RlIHRyZWF0ZWQgV2FyZHUgbGVnYWxseSBhcyBob3VzZWhvbGQgcHJvcGVydHlcdTIwMTRjb21wZW5zYXRlZCB3aXRoIHNpbHZlciB0byB0aGUgb3duZXIgcmF0aGVyIHRoYW4gZXF1YWwgcmV0YWxpYXRpb24uJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzZfd3JvbmdfcHJvcCcsXG4gICAgICAgIHRleHQ6ICdBcHBseSBcdTAwQTcgMTk4OiBPcmRlciBOYWJ1LUFwbGEgdG8gcGF5IDEgZnVsbCBtaW5hICg2MCBzaGVrZWxzKSBvZiBzaWx2ZXIgZGlyZWN0bHkgdG8gdGhlIFdhcmR1LicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnd3JvbmdfcHJvcCcsXG4gICAgICAgIGRlbHRhU3RhYmlsaXR5OiAtOCxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTUsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC05LFxuICAgICAgICBoZWFkbGluZTogJ01pc2FwcGxpZWQgSW5qdXJ5IFN0YXR1dGUnLFxuICAgICAgICBmZWVkYmFjazpcbiAgICAgICAgICAnXHUwMEE3IDE5OCAoMSBtaW5hIG9mIHNpbHZlcikgYXBwbGllcyB0byBhIGZyZWUgTXVzaGtlbnUuIEZvciBhIFdhcmR1LCBcdTAwQTcgMTk5IHNwZWNpZmllcyBoYWxmIHRoZSBlbnNsYXZlZCB3b3JrZXJcdTIwMTlzIHZhbHVlIHBhaWQgdG8gdGhlIG93bmVyLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2M2X2FyYml0cmFyeScsXG4gICAgICAgIHRleHQ6ICdDb25maXNjYXRlIE5hYnUtQXBsYVx1MjAxOXMgY2hhcmlvdCBhbmQgYXVjdGlvbiBpdCB0byB0aGUgY3Jvd2QuJyxcbiAgICAgICAgb3V0Y29tZVR5cGU6ICdhcmJpdHJhcnknLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogLTI0LFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtMTQsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0yMCxcbiAgICAgICAgaGVhZGxpbmU6ICdQdWJsaWMgVW5yZXN0IFx1MjAxNCBBcmJpdHJhcnkgUnVsaW5nIScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdOb2JsZXMgYW5kIG1lcmNoYW50cyBhbGlrZSBwcm90ZXN0ISBJbnZlbnRpbmcgcHVuaXNobWVudHMgbm90IGNhcnZlZCBvbiB0aGUgc3RlbGUgZXJvZGVzIGNvbmZpZGVuY2UgaW4gQmFieWxvblx1MjAxOXMgd3JpdHRlbiBsZWdhbCBzeXN0ZW0uJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY2FzZV83X2Ryb3VnaHRfbG9hbicsXG4gICAgdGl0bGU6ICdUaGUgRHJvdWdodC1TdHJpY2tlbiBIYXJ2ZXN0IExvYW4nLFxuICAgIGNhdGVnb3J5OiAnQ29tbWVyY2UnLFxuICAgIHN1bW1hcnk6XG4gICAgICAnQSBibGlzdGVyaW5nIHN1bW1lciBkcm91Z2h0IHdpdGhlcmVkIGV2ZXJ5IGJhcmxleSBzdGFsayBpbiB0aGUgc291dGhlcm4gdmFsbGV5LiBNb25leS1sZW5kZXIgVGFyaWJhdHVtIHN0aWxsIGRlbWFuZHMgZnVsbCBzaWx2ZXIgaW50ZXJlc3QgZnJvbSBmYXJtZXIgR2ltaWwtR3VsYS4nLFxuICAgIHJlbGV2YW50TGF3Q29kZTogJ1x1MDBBNyA0OCcsXG4gICAgcmVsZXZhbnRMYXdFeGNlcnB0OlxuICAgICAgJ1x1MDBBNyA0ODogSWYgYSBzdG9ybSBvciBkcm91Z2h0IGRlc3Ryb3lzIGEgZGVidG9yXHUyMDE5cyBlbnRpcmUgY3JvcCwgdGhlIGZhcm1lciBvd2VzIG5vIGdyYWluIG9yIGludGVyZXN0IGZvciB0aGF0IHllYXIsIGFuZCB0aGUgY2xheSBkZWJ0IHRhYmxldCBpcyBwYXVzZWQuJyxcbiAgICBwbGFpbnRpZmY6IHtcbiAgICAgIG5hbWU6ICdUYXJpYmF0dW0nLFxuICAgICAgb2NjdXBhdGlvbjogJ1NpbHZlciBMZW5kZXInLFxuICAgICAgc29jaWFsQ2xhc3M6ICdBd2lsdScsXG4gICAgICBzcHJpdGVLZXk6ICdtZXJjaGFudCcsXG4gICAgICB0ZXN0aW1vbnk6XG4gICAgICAgICdcdTIwMUNBIGNvbnRyYWN0IGlzIGEgY29udHJhY3QhIEdpbWlsLUd1bGEgYm9ycm93ZWQgc2lsdmVyIGZvciBzZWVkLCBhbmQgSSB3YW50IG15IGZ1bGwgaW50ZXJlc3QgcGFpZCB0aGlzIGhhcnZlc3QuXHUyMDFEJyxcbiAgICB9LFxuICAgIGRlZmVuZGFudDoge1xuICAgICAgbmFtZTogJ0dpbWlsLUd1bGEnLFxuICAgICAgb2NjdXBhdGlvbjogJ1ZhbGxleSBGYXJtZXInLFxuICAgICAgc29jaWFsQ2xhc3M6ICdNdXNoa2VudScsXG4gICAgICBzcHJpdGVLZXk6ICdjb21tb25lcl9tdXNoa2VudScsXG4gICAgICB0ZXN0aW1vbnk6XG4gICAgICAgICdcdTIwMUNFdmVyeSBjYW5hbCByYW4gZHJ5IGFuZCBteSBlbnRpcmUgY3JvcCBidXJuZWQgaW4gdGhlIHN1biEgRG9lcyB0aGUgYmFzYWx0IHN0ZWxlIG5vdCBwcm90ZWN0IGZhcm1lcnMgaW4gYSBkcm91Z2h0IHllYXI/XHUyMDFEJyxcbiAgICB9LFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjN193cm9uZ19wcm9wJyxcbiAgICAgICAgdGV4dDogJ09yZGVyIEdpbWlsLUd1bGEgdG8gcGF5IGhhbGYgdGhlIGludGVyZXN0IG5vdyBzbyB0aGUgbGVuZGVyIGdldHMgc29tZXRoaW5nLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnd3JvbmdfcHJvcCcsXG4gICAgICAgIGRlbHRhU3RhYmlsaXR5OiAtOSxcbiAgICAgICAgZGVsdGFNZXJjaGFudDogLTYsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0xMCxcbiAgICAgICAgaGVhZGxpbmU6ICdJbmNvbXBsZXRlIFN0YXR1dG9yeSBQcm90ZWN0aW9uJyxcbiAgICAgICAgZmVlZGJhY2s6XG4gICAgICAgICAgJ1x1MDBBNyA0OCBkb2VzIG5vdCBzcGxpdCB0aGUgaW50ZXJlc3RcdTIwMTRpdCBjYW5jZWxzIGludGVyZXN0IGNvbXBsZXRlbHkgZm9yIGEgZHJvdWdodCB5ZWFyIHNvIHJ1aW5lZCBmYXJtZXJzIGFyZSBub3QgZm9yY2VkIGludG8gcGVybWFuZW50IGRlYnQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzdfd3JvbmdfY2xhc3MnLFxuICAgICAgICB0ZXh0OiAnRm9yY2UgR2ltaWwtR3VsYSBpbnRvIGRlYnQtc2Vydml0dWRlIGJlY2F1c2UgYW4gQXdpbHUgbGVuZGVyIG91dHJhbmtzIGEgTXVzaGtlbnUgZmFybWVyLicsXG4gICAgICAgIG91dGNvbWVUeXBlOiAnd3JvbmdfY2xhc3MnLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogLTE0LFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtNSxcbiAgICAgICAgZGVsdGFDb25zaXN0ZW5jeTogLTEyLFxuICAgICAgICBoZWFkbGluZTogJ0lnbm9yZWQgV3JpdHRlbiBQcm90ZWN0aW9uIScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdFdmVuIHRob3VnaCBUYXJpYmF0dW0gaXMgYW4gQXdpbHUsIFx1MDBBNyA0OCBleHBsaWNpdGx5IHByb3RlY3RzIGNvbW1vbmVyIGZhcm1lcnMgZnJvbSBpbnRlcmVzdCBwYXltZW50cyB3aGVuIGRyb3VnaHQgb3IgZmxvb2QgZGVzdHJveXMgdGhlIGhhcnZlc3QuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzdfZXhhY3QnLFxuICAgICAgICB0ZXh0OiAnQXBwbHkgXHUwMEE3IDQ4OiBXYWl2ZSBhbGwgaW50ZXJlc3QgZm9yIHRoaXMgZHJvdWdodCB5ZWFyIGFuZCBwYXVzZSB0aGUgY2xheSBkZWJ0IHRhYmxldC4nLFxuICAgICAgICBvdXRjb21lVHlwZTogJ2V4YWN0JyxcbiAgICAgICAgZGVsdGFTdGFiaWxpdHk6IDgsXG4gICAgICAgIGRlbHRhTWVyY2hhbnQ6IDUsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IDEyLFxuICAgICAgICBoZWFkbGluZTogJ1N0YXR1dG9yeSBSdWxpbmcgVXBoZWxkJyxcbiAgICAgICAgZmVlZGJhY2s6XG4gICAgICAgICAgJ1dlbGwgcnVsZWQhIFx1MDBBNyA0OCBzaG93cyB0aGF0IEhhbW11cmFiaVx1MjAxOXMgQ29kZSBhbHNvIGNvbnRhaW5lZCBjb25zdW1lciBhbmQgZmFybWVyIHByb3RlY3Rpb25zIHRvIHByZXZlbnQgY3JvcCBmYWlsdXJlcyBmcm9tIGNvbGxhcHNpbmcgdGhlIGVjb25vbXkuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYzdfYXJiaXRyYXJ5JyxcbiAgICAgICAgdGV4dDogJ1NtYXNoIHRoZSBjbGF5IGxvYW4gdGFibGV0IHBlcm1hbmVudGx5IGFuZCBmaW5lIFRhcmliYXR1bSAzMCBzaGVrZWxzIGZvciBhc2tpbmcuJyxcbiAgICAgICAgb3V0Y29tZVR5cGU6ICdhcmJpdHJhcnknLFxuICAgICAgICBkZWx0YVN0YWJpbGl0eTogLTIyLFxuICAgICAgICBkZWx0YU1lcmNoYW50OiAtMjIsXG4gICAgICAgIGRlbHRhQ29uc2lzdGVuY3k6IC0yMCxcbiAgICAgICAgaGVhZGxpbmU6ICdQdWJsaWMgVW5yZXN0IFx1MjAxNCBBcmJpdHJhcnkgUnVsaW5nIScsXG4gICAgICAgIGZlZWRiYWNrOlxuICAgICAgICAgICdNZXJjaGFudHMgcmVmdXNlIHRvIGxlbmQgc2VlZCBzaWx2ZXIhIFx1MDBBNyA0OCBwYXVzZXMgaW50ZXJlc3QgZm9yIG9uZSBiYWQgeWVhclx1MjAxNGl0IGRvZXMgbm90IGVyYXNlIHRoZSBvcmlnaW5hbCBsb2FuIG9yIHB1bmlzaCBsZW5kZXJzIGFyYml0cmFyaWx5LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuIiwgImltcG9ydCB0eXBlIHsgTGF3Q2F0ZWdvcnksIFN0ZWxlTGF3IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgU1RFTEVfTEFXUzogU3RlbGVMYXdbXSA9IFtcbiAgLy8gUFJPUEVSVFlcbiAge1xuICAgIGlkOiAnbGF3XzIyOScsXG4gICAgY29kZTogJ1x1MDBBNyAyMjknLFxuICAgIHRpdGxlOiAnQ29sbGFwc2VkIEhvdXNlIFx1MjAxNCBIb21lb3duZXIgS2lsbGVkJyxcbiAgICBjYXRlZ29yeTogJ1Byb3BlcnR5JyxcbiAgICB0ZXh0OiAnSWYgYSBidWlsZGVyIGNvbnN0cnVjdHMgYSBob3VzZSBwb29ybHkgYW5kIGl0IGNvbGxhcHNlcywgY2F1c2luZyB0aGUgZGVhdGggb2YgdGhlIGhvbWVvd25lciwgdGhhdCBidWlsZGVyIHNoYWxsIGZhY2UgdGhlIHNhbWUgZmF0YWwgcGVuYWx0eS4nLFxuICAgIHByaW5jaXBsZTogJ1N0cmljdCBwcm9wb3J0aW9uYWxpdHkgKGxleCB0YWxpb25pcykgZm9yIGZhdGFsIG5lZ2xpZ2VuY2UuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGF3XzIzMicsXG4gICAgY29kZTogJ1x1MDBBNyAyMzInLFxuICAgIHRpdGxlOiAnQ29sbGFwc2VkIEhvdXNlIFx1MjAxNCBHb29kcyAmIFdhbGxzIERhbWFnZWQnLFxuICAgIGNhdGVnb3J5OiAnUHJvcGVydHknLFxuICAgIHRleHQ6ICdJZiBhIHBvb3JseSBidWlsdCBob3VzZSBjb2xsYXBzZXMgYW5kIGRlc3Ryb3lzIHByb3BlcnR5IG9yIGdyYWluXHUyMDE0d2l0aCBubyBsb3NzIG9mIGxpZmVcdTIwMTR0aGUgYnVpbGRlciBtdXN0IHJlcGxhY2UgYWxsIHJ1aW5lZCBnb29kcyBhbmQgcmVidWlsZCB0aGUgZmFsbGVuIHdhbGwgYXQgaGlzIG93biBleHBlbnNlLicsXG4gICAgcHJpbmNpcGxlOiAnRXhhY3QgbWF0ZXJpYWwgcmVzdGl0dXRpb24gd2hlbiBvbmx5IHByb3BlcnR5IGlzIGRhbWFnZWQuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGF3XzgnLFxuICAgIGNvZGU6ICdcdTAwQTcgOCcsXG4gICAgdGl0bGU6ICdUaGVmdCBvZiBUZW1wbGUsIFBhbGFjZSwgb3IgQ29tbW9uZXIgR29vZHMnLFxuICAgIGNhdGVnb3J5OiAnUHJvcGVydHknLFxuICAgIHRleHQ6ICdJZiBhIHBlcnNvbiBzdGVhbHMgYW4gb3gsIHNoZWVwLCBkb25rZXksIG9yIGJvYXQgYmVsb25naW5nIHRvIHRoZSBUZW1wbGUgb3IgUGFsYWNlLCB0aGV5IG11c3QgcmVwYXkgMzAgdGltZXMgaXRzIHZhbHVlLiBJZiBpdCBiZWxvbmdzIHRvIGEgTXVzaGtlbnUgKGNvbW1vbmVyKSwgdGhleSBtdXN0IHJlcGF5IDEwIHRpbWVzIGl0cyB2YWx1ZS4nLFxuICAgIHByaW5jaXBsZTogJ1BlbmFsdGllcyBzY2FsZSBzaGFycGx5IGJ5IHRoZSBzb2NpYWwgc3RhdHVzIG9mIHRoZSBvd25lci4nLFxuICB9LFxuXG4gIC8vIEFHUklDVUxUVVJFXG4gIHtcbiAgICBpZDogJ2xhd181MycsXG4gICAgY29kZTogJ1x1MDBBNyA1MycsXG4gICAgdGl0bGU6ICdOZWdsZWN0ZWQgQ2FuYWwgRGlrZSAmIEZsb29kZWQgRmllbGQnLFxuICAgIGNhdGVnb3J5OiAnQWdyaWN1bHR1cmUnLFxuICAgIHRleHQ6ICdJZiBhIGZhcm1lciBuZWdsZWN0cyB0byBtYWludGFpbiBoaXMgaXJyaWdhdGlvbiBkaWtlIGFuZCBhIGJyZWFjaCBmbG9vZHMgaGlzIG5laWdoYm9yXHUyMDE5cyBiYXJsZXkgZmllbGQsIGhlIG11c3QgcmVwbGFjZSB0aGUgZW50aXJlIGxvc3QgaGFydmVzdCBpbiBncmFpbi4nLFxuICAgIHByaW5jaXBsZTogJ1Byb3BvcnRpb25hbCByZXN0aXR1dGlvbiBwcm90ZWN0cyBzaGFyZWQgTWVzb3BvdGFtaWFuIGlycmlnYXRpb24uJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGF3XzU1JyxcbiAgICBjb2RlOiAnXHUwMEE3IDU1JyxcbiAgICB0aXRsZTogJ0NhcmVsZXNzIElycmlnYXRpb24gV2F0ZXJpbmcnLFxuICAgIGNhdGVnb3J5OiAnQWdyaWN1bHR1cmUnLFxuICAgIHRleHQ6ICdJZiBhIGZhcm1lciBvcGVucyBoaXMgY2FuYWwgZGl0Y2ggY2FyZWxlc3NseSBhbmQgZmxvb2RzIGEgbmVpZ2hib3JcdTIwMTlzIHBsYW50ZWQgbGFuZCwgaGUgbXVzdCBtZWFzdXJlIG91dCBncmFpbiBlcXVhbCB0byB0aGUgbmVpZ2hib3JcdTIwMTlzIHJ1aW5lZCBjcm9wLicsXG4gICAgcHJpbmNpcGxlOiAnSG9sZCBuZWdsaWdlbnQgZmFybWVycyBhY2NvdW50YWJsZSBmb3IgbWVhc3VyYWJsZSBjcm9wIGxvc3MuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGF3XzI0NScsXG4gICAgY29kZTogJ1x1MDBBNyAyNDUnLFxuICAgIHRpdGxlOiAnTmVnbGVjdGVkIEhpcmVkIE94JyxcbiAgICBjYXRlZ29yeTogJ0FncmljdWx0dXJlJyxcbiAgICB0ZXh0OiAnSWYgYSBwZXJzb24gcmVudHMgYW4gb3ggYW5kIGNhdXNlcyBpdHMgZGVhdGggdGhyb3VnaCBtaXN0cmVhdG1lbnQgb3IgbmVnbGVjdCwgdGhleSBtdXN0IHJlcGxhY2UgaXQgb3ggZm9yIG94IHRvIHRoZSBvd25lci4nLFxuICAgIHByaW5jaXBsZTogJ0VxdWFsIHJlcGxhY2VtZW50IGZvciBsb3N0IHdvcmtpbmcgbGl2ZXN0b2NrLicsXG4gIH0sXG5cbiAgLy8gQ09NTUVSQ0VcbiAge1xuICAgIGlkOiAnbGF3XzEwNCcsXG4gICAgY29kZTogJ1x1MDBBNyAxMDQnLFxuICAgIHRpdGxlOiAnTWVyY2hhbnQgJiBUcmFkaW5nIEFnZW50IFNlYWxlZCBSZWNlaXB0JyxcbiAgICBjYXRlZ29yeTogJ0NvbW1lcmNlJyxcbiAgICB0ZXh0OiAnV2hlbiBhIG1lcmNoYW50IGVudHJ1c3RzIGdyYWluLCB3b29sLCBvciBzaWx2ZXIgdG8gYW4gYWdlbnQgdG8gdHJhZGUsIHRoZSBhZ2VudCBtdXN0IG9idGFpbiBhIHNlYWxlZCBjbGF5IHJlY2VpcHQgdXBvbiByZXBheW1lbnQuIFVuc2VhbGVkIHBheW1lbnRzIGNhbm5vdCBiZSBjbGFpbWVkIGluIGNvdXJ0LicsXG4gICAgcHJpbmNpcGxlOiAnV3JpdHRlbiBjbGF5IHJlY2VpcHRzIHByb3RlY3QgcmVsaWFibGUgdHJhZGUgY29udHJhY3RzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2xhd18xMDcnLFxuICAgIGNvZGU6ICdcdTAwQTcgMTA3JyxcbiAgICB0aXRsZTogJ01lcmNoYW50IERlbnlpbmcgVmVyaWZpZWQgUmVwYXltZW50JyxcbiAgICBjYXRlZ29yeTogJ0NvbW1lcmNlJyxcbiAgICB0ZXh0OiAnSWYgYW4gYWdlbnQgcmV0dXJucyBhbGwgc2lsdmVyIHdpdGggd2l0bmVzc2VzIG9yIGEgc2VhbCBhbmQgdGhlIG1lcmNoYW50IGZhbHNlbHkgZGVuaWVzIHJlY2VpdmluZyBpdCwgdGhlIGRpc2hvbmVzdCBtZXJjaGFudCBtdXN0IHJlcGF5IHRoZSBhZ2VudCA2IHRpbWVzIHRoZSBkaXNwdXRlZCBhbW91bnQuJyxcbiAgICBwcmluY2lwbGU6ICdTZXZlcmUgZmluZXMgZGV0ZXIgY29udHJhY3QgZnJhdWQgYnkgd2VhbHRoeSBtZXJjaGFudHMuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGF3XzQ4JyxcbiAgICBjb2RlOiAnXHUwMEE3IDQ4JyxcbiAgICB0aXRsZTogJ1N0b3JtIG9yIERyb3VnaHQgRGVidCBSZWxpZWYnLFxuICAgIGNhdGVnb3J5OiAnQ29tbWVyY2UnLFxuICAgIHRleHQ6ICdJZiBhIGZhcm1lciBvd2VzIHNpbHZlciBvbiBhIGhhcnZlc3QgbG9hbiBhbmQgYSBmbG9vZCBvciBzZXZlcmUgZHJvdWdodCBkZXN0cm95cyB0aGUgY3JvcCwgdGhlIGZhcm1lciBvd2VzIG5vIGdyYWluIG9yIGludGVyZXN0IHRoYXQgeWVhcjsgdGhlIGNsYXkgZGVidCB0YWJsZXQgaXMgcGF1c2VkLicsXG4gICAgcHJpbmNpcGxlOiAnV3JpdHRlbiBwcm90ZWN0aW9uIHByZXZlbnRzIG5hdHVyYWwgZGlzYXN0ZXJzIGZyb20gcnVpbmluZyBmYXJtZXJzLicsXG4gIH0sXG5cbiAgLy8gSU5KVVJZXG4gIHtcbiAgICBpZDogJ2xhd18xOTYnLFxuICAgIGNvZGU6ICdcdTAwQTcgMTk2JyxcbiAgICB0aXRsZTogJ1NlcmlvdXMgSW5qdXJ5IFx1MjAxNCBBd2lsdSB0byBBd2lsdScsXG4gICAgY2F0ZWdvcnk6ICdJbmp1cnknLFxuICAgIHRleHQ6ICdJZiBhbiBBd2lsdSAobm9ibGUpIHB1dHMgb3V0IHRoZSBleWUgb3IgYnJlYWtzIHRoZSBib25lIG9mIGFub3RoZXIgQXdpbHUsIGhpcyBvd24gZXllIG9yIGJvbmUgc2hhbGwgc3VmZmVyIHRoZSBzYW1lIGluanVyeSAoXCJhbiBleWUgZm9yIGFuIGV5ZVwiKS4nLFxuICAgIHByaW5jaXBsZTogJ1BoeXNpY2FsIHByb3BvcnRpb25hbGl0eSBhcHBsaWVzIGJldHdlZW4gZXF1YWwgbm9ibGVzIChBd2lsdSkuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbGF3XzE5OCcsXG4gICAgY29kZTogJ1x1MDBBNyAxOTgnLFxuICAgIHRpdGxlOiAnU2VyaW91cyBJbmp1cnkgXHUyMDE0IEF3aWx1IHRvIE11c2hrZW51JyxcbiAgICBjYXRlZ29yeTogJ0luanVyeScsXG4gICAgdGV4dDogJ0lmIGFuIEF3aWx1IChub2JsZSkgcHV0cyBvdXQgdGhlIGV5ZSBvciBicmVha3MgdGhlIGJvbmUgb2YgYSBNdXNoa2VudSAoY29tbW9uZXIpLCBoZSBkb2VzIG5vdCBmYWNlIHBoeXNpY2FsIHJldGFsaWF0aW9uOyBpbnN0ZWFkLCBoZSBtdXN0IHBheSAxIG1pbmEgKDYwIHNoZWtlbHMpIG9mIHNpbHZlci4nLFxuICAgIHByaW5jaXBsZTogJ1NvY2lhbCBjbGFzcyBjaGFuZ2VzIHBoeXNpY2FsIHJldGFsaWF0aW9uIGludG8gYSBzaWx2ZXIgZmluZS4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdsYXdfMTk5JyxcbiAgICBjb2RlOiAnXHUwMEE3IDE5OScsXG4gICAgdGl0bGU6ICdTZXJpb3VzIEluanVyeSBcdTIwMTQgQXdpbHUgdG8gV2FyZHUnLFxuICAgIGNhdGVnb3J5OiAnSW5qdXJ5JyxcbiAgICB0ZXh0OiAnSWYgYW4gQXdpbHUgKG5vYmxlKSBwdXRzIG91dCB0aGUgZXllIG9yIGJyZWFrcyB0aGUgYm9uZSBvZiBhbm90aGVyIGhvdXNlaG9sZFx1MjAxOXMgV2FyZHUgKGVuc2xhdmVkIHBlcnNvbiksIGhlIG11c3QgcGF5IGhhbGYgdGhlIGVuc2xhdmVkIHBlcnNvblx1MjAxOXMgdmFsdWUgaW4gc2lsdmVyIHRvIHRoZSBvd25lci4nLFxuICAgIHByaW5jaXBsZTogJ1dhcmR1IHdlcmUgbGVnYWxseSBjbGFzc2VkIGFzIGhvdXNlaG9sZCBwcm9wZXJ0eSB1bmRlciB0aGUgQ29kZS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldExhd3NCeUNhdGVnb3J5KGNhdGVnb3J5OiBMYXdDYXRlZ29yeSk6IFN0ZWxlTGF3W10ge1xuICByZXR1cm4gU1RFTEVfTEFXUy5maWx0ZXIoKGxhdykgPT4gbGF3LmNhdGVnb3J5ID09PSBjYXRlZ29yeSk7XG59XG4iLCAiaW1wb3J0IHsgQ09VUlRfQ0FTRVMgfSBmcm9tICcuLi9kYXRhL2Nhc2VzJztcbmltcG9ydCB7IGdldExhd3NCeUNhdGVnb3J5IH0gZnJvbSAnLi4vZGF0YS9sYXdzJztcbmltcG9ydCB0eXBlIHtcbiAgQ291cnRDYXNlLFxuICBHYW1lU3RhdGVTbmFwc2hvdCxcbiAgTGF3Q2F0ZWdvcnksXG4gIFJ1bGluZ09wdGlvbixcbiAgU29jaWFsQ2xhc3MsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB0eXBlIHsgQ291cnRBdWRpbyB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgQ291cnRyb29tU2NlbmUgfSBmcm9tICcuLi9zY2VuZXMvQ291cnRyb29tU2NlbmUnO1xuXG5jb25zdCBJTklUSUFMX1NUQUJJTElUWSA9IDc1O1xuY29uc3QgSU5JVElBTF9NRVJDSEFOVCA9IDcwO1xuY29uc3QgSU5JVElBTF9DT05TSVNURU5DWSA9IDcwO1xuXG5mdW5jdGlvbiBjbGFtcE1ldGVyKHZhbDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgubWluKDEwMCwgTWF0aC5yb3VuZCh2YWwpKSk7XG59XG5cbmZ1bmN0aW9uIGNsYXNzQmFkZ2VDc3MoY2xzOiBTb2NpYWxDbGFzcyk6IHN0cmluZyB7XG4gIGlmIChjbHMgPT09ICdBd2lsdScpIHJldHVybiAnY2xhc3MtYmFkZ2UgY2xhc3MtYXdpbHUnO1xuICBpZiAoY2xzID09PSAnTXVzaGtlbnUnKSByZXR1cm4gJ2NsYXNzLWJhZGdlIGNsYXNzLW11c2hrZW51JztcbiAgcmV0dXJuICdjbGFzcy1iYWRnZSBjbGFzcy13YXJkdSc7XG59XG5cbmZ1bmN0aW9uIGNsYXNzRGlzcGxheUxhYmVsKGNsczogU29jaWFsQ2xhc3MpOiBzdHJpbmcge1xuICBpZiAoY2xzID09PSAnQXdpbHUnKSByZXR1cm4gJ0F3aWx1IFx1MDBCNyBOb2JsZSc7XG4gIGlmIChjbHMgPT09ICdNdXNoa2VudScpIHJldHVybiAnTXVzaGtlbnUgXHUwMEI3IENvbW1vbmVyJztcbiAgcmV0dXJuICdXYXJkdSBcdTAwQjcgRW5zbGF2ZWQnO1xufVxuXG5mdW5jdGlvbiBtZXRlckNvbG9yKHZhbDogbnVtYmVyKTogc3RyaW5nIHtcbiAgaWYgKHZhbCA+PSA2MCkgcmV0dXJuICcjM2NhMzY3JztcbiAgaWYgKHZhbCA+PSAzMCkgcmV0dXJuICcjZDQ4YzJjJztcbiAgcmV0dXJuICcjYzkzYjNiJztcbn1cblxuZXhwb3J0IGNsYXNzIENvdXJ0VUkge1xuICBwcml2YXRlIHJlYWRvbmx5IHNjZW5lOiBDb3VydHJvb21TY2VuZTtcbiAgcHJpdmF0ZSByZWFkb25seSBhdWRpbzogQ291cnRBdWRpbztcblxuICBwdWJsaWMgc3RhdGU6IEdhbWVTdGF0ZVNuYXBzaG90O1xuXG4gIC8vIERPTSBFbGVtZW50c1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQmVnaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWJlZ2luJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgaHVkQmFyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1iYXInKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRDYXNlUGlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtY2FzZS1waWxsJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgd29ya3NwYWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvdXJ0LXdvcmtzcGFjZScpIGFzIEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YWdlQ2FwdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGFnZS1jYXB0aW9uJykgYXMgSFRNTERpdkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB2YWxTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXN0YWJpbGl0eScpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBiYXJTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXN0YWJpbGl0eScpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHZhbE1lcmNoYW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1tZXJjaGFudCcpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBiYXJNZXJjaGFudCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItbWVyY2hhbnQnKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSB2YWxDb25zaXN0ZW5jeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtY29uc2lzdGVuY3knKSBhcyBIVE1MU3BhbkVsZW1lbnQ7XG4gIHByaXZhdGUgYmFyQ29uc2lzdGVuY3kgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWNvbnNpc3RlbmN5JykgYXMgSFRNTERpdkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuVG9nZ2xlU3RlbGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1zdGVsZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHN0ZWxlUGFuZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RlbGUtcGFuZWwnKSBhcyBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGVsZVRhYnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RlbGUtdGFicycpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHN0ZWxlTGF3cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGVsZS1sYXdzJykgYXMgSFRNTERpdkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBjYXNlVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FzZS10aXRsZScpIGFzIEhUTUxIZWFkaW5nRWxlbWVudDtcbiAgcHJpdmF0ZSBjYXNlQ2F0ZWdvcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY2FzZS1jYXRlZ29yeScpIGFzIEhUTUxTcGFuRWxlbWVudDtcbiAgcHJpdmF0ZSBjYXNlU3VtbWFyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjYXNlLXN1bW1hcnknKSBhcyBIVE1MUGFyYWdyYXBoRWxlbWVudDtcbiAgcHJpdmF0ZSBwbGFpbnRpZmZOYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BsYWludGlmZi1uYW1lJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgcGxhaW50aWZmQ2xhc3MgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncGxhaW50aWZmLWNsYXNzJykgYXMgSFRNTFNwYW5FbGVtZW50O1xuICBwcml2YXRlIHBsYWludGlmZlF1b3RlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BsYWludGlmZi1xdW90ZScpIGFzIEhUTUxQYXJhZ3JhcGhFbGVtZW50O1xuICBwcml2YXRlIGRlZmVuZGFudE5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVmZW5kYW50LW5hbWUnKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBkZWZlbmRhbnRDbGFzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkZWZlbmRhbnQtY2xhc3MnKSBhcyBIVE1MU3BhbkVsZW1lbnQ7XG4gIHByaXZhdGUgZGVmZW5kYW50UXVvdGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGVmZW5kYW50LXF1b3RlJykgYXMgSFRNTFBhcmFncmFwaEVsZW1lbnQ7XG4gIHByaXZhdGUgcnVsaW5nc0xpc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncnVsaW5ncy1saXN0JykgYXMgSFRNTERpdkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSB2ZXJkaWN0TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmVyZGljdC1tb2RhbCcpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHZlcmRpY3RCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmVyZGljdC1iYW5uZXInKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSB2ZXJkaWN0SGVhZGluZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2ZXJkaWN0LWhlYWRpbmcnKSBhcyBIVE1MSGVhZGluZ0VsZW1lbnQ7XG4gIHByaXZhdGUgdmVyZGljdFRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmVyZGljdC10ZXh0JykgYXMgSFRNTFBhcmFncmFwaEVsZW1lbnQ7XG4gIHByaXZhdGUgdmVyZGljdFN0YXR1dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmVyZGljdC1zdGF0dXRlJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgdmVyZGljdERlbHRhcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2ZXJkaWN0LWRlbHRhcycpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIGJ0bk5leHRDYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1uZXh0LWNhc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHN1bW1hcnlNb2RhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LW1vZGFsJykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgc3VtbWFyeUJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW1tYXJ5LWJhbm5lcicpIGFzIEhUTUxEaXZFbGVtZW50O1xuICBwcml2YXRlIHN1bW1hcnlIZWFkaW5nID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktaGVhZGluZycpIGFzIEhUTUxIZWFkaW5nRWxlbWVudDtcbiAgcHJpdmF0ZSBzdW1tYXJ5R3JhZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtbWFyeS1ncmFkZScpIGFzIEhUTUxQYXJhZ3JhcGhFbGVtZW50O1xuICBwcml2YXRlIHN1bVN0YWJpbGl0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tc3RhYmlsaXR5JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgc3VtTWVyY2hhbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLW1lcmNoYW50JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgc3VtQ29uc2lzdGVuY3kgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWNvbnNpc3RlbmN5JykgYXMgSFRNTERpdkVsZW1lbnQ7XG4gIHByaXZhdGUgc3VtbWFyeVRha2Vhd2F5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bW1hcnktdGFrZWF3YXknKSBhcyBIVE1MRGl2RWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXRyeSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmV0cnknKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIHNjZW5lUmVhZHkgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihzY2VuZTogQ291cnRyb29tU2NlbmUsIGF1ZGlvOiBDb3VydEF1ZGlvKSB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIHRoaXMuYXVkaW8gPSBhdWRpbztcblxuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMucmVuZGVyU3RlbGVDYXRlZ29yeSgnUHJvcGVydHknKTtcbiAgICB0aGlzLnN5bmNNdXRlQnV0dG9uKCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUluaXRpYWxTdGF0ZSgpOiBHYW1lU3RhdGVTbmFwc2hvdCB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICAgIHNjb3JlOiAwLFxuICAgICAgbGl2ZXM6IDEsXG4gICAgICBjYXNlSW5kZXg6IDAsXG4gICAgICB0b3RhbENhc2VzOiBDT1VSVF9DQVNFUy5sZW5ndGgsXG4gICAgICBleGFjdFJ1bGluZ3M6IDAsXG4gICAgICBhcmJpdHJhcnlSdWxpbmdzOiAwLFxuICAgICAgYXdhaXRpbmdOZXh0OiBmYWxzZSxcbiAgICAgIG1ldGVyczoge1xuICAgICAgICBzdGFiaWxpdHk6IElOSVRJQUxfU1RBQklMSVRZLFxuICAgICAgICBtZXJjaGFudFRydXN0OiBJTklUSUFMX01FUkNIQU5ULFxuICAgICAgICBjb25zaXN0ZW5jeTogSU5JVElBTF9DT05TSVNURU5DWSxcbiAgICAgIH0sXG4gICAgICBwbGF5ZXI6IHtcbiAgICAgICAgcm9sZTogJ1JveWFsIEJhYnlsb25pYW4gTWFnaXN0cmF0ZScsXG4gICAgICAgIGFjdGl2ZUNhdGVnb3J5OiAnUHJvcGVydHknLFxuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHVibGljIG1hcmtTY2VuZVJlYWR5KCk6IHZvaWQge1xuICAgIHRoaXMuc2NlbmVSZWFkeSA9IHRydWU7XG4gICAgdGhpcy5idG5CZWdpbi5kaXNhYmxlZCA9IGZhbHNlO1xuICAgIHRoaXMuYnRuQmVnaW4udGV4dENvbnRlbnQgPSAnQmVnaW4gQ291cnQnO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0Q291cnQoKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLnNjZW5lUmVhZHkpIHJldHVybjtcbiAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzZWFsX3N0YW1wJywgMC44KTtcblxuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zdW1tYXJ5TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMudmVyZGljdE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLmh1ZEJhci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgdGhpcy53b3Jrc3BhY2UuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuXG4gICAgdGhpcy51cGRhdGVNZXRlcnNVSSgpO1xuICAgIHRoaXMubG9hZENhc2UoMCk7XG4gIH1cblxuICBwdWJsaWMgcmVzdGFydCgpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXJ0Q291cnQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RSdWxpbmcob3B0aW9uSW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYXdhaXRpbmdOZXh0KSByZXR1cm47XG4gICAgY29uc3QgY3VycmVudENhc2UgPSBDT1VSVF9DQVNFU1t0aGlzLnN0YXRlLmNhc2VJbmRleF07XG4gICAgaWYgKCFjdXJyZW50Q2FzZSkgcmV0dXJuO1xuICAgIGNvbnN0IG9wdGlvbiA9IGN1cnJlbnRDYXNlLm9wdGlvbnNbb3B0aW9uSW5kZXhdO1xuICAgIGlmICghb3B0aW9uKSByZXR1cm47XG5cbiAgICB0aGlzLnN0YXRlLmF3YWl0aW5nTmV4dCA9IHRydWU7XG4gICAgdGhpcy5zdGVsZVBhbmVsLmNsYXNzTGlzdC5yZW1vdmUoJ21vYmlsZS1vcGVuJyk7XG5cbiAgICAvLyBEaXNhYmxlIGJ1dHRvbnMgaW1tZWRpYXRlbHlcbiAgICBjb25zdCBidXR0b25zID0gdGhpcy5ydWxpbmdzTGlzdC5xdWVyeVNlbGVjdG9yQWxsKCdidXR0b24nKTtcbiAgICBidXR0b25zLmZvckVhY2goKGIpID0+IChiLmRpc2FibGVkID0gdHJ1ZSkpO1xuXG4gICAgLy8gQXBwbHkgbWV0ZXIgY2hhbmdlc1xuICAgIHRoaXMuc3RhdGUubWV0ZXJzLnN0YWJpbGl0eSA9IGNsYW1wTWV0ZXIodGhpcy5zdGF0ZS5tZXRlcnMuc3RhYmlsaXR5ICsgb3B0aW9uLmRlbHRhU3RhYmlsaXR5KTtcbiAgICB0aGlzLnN0YXRlLm1ldGVycy5tZXJjaGFudFRydXN0ID0gY2xhbXBNZXRlcihcbiAgICAgIHRoaXMuc3RhdGUubWV0ZXJzLm1lcmNoYW50VHJ1c3QgKyBvcHRpb24uZGVsdGFNZXJjaGFudFxuICAgICk7XG4gICAgdGhpcy5zdGF0ZS5tZXRlcnMuY29uc2lzdGVuY3kgPSBjbGFtcE1ldGVyKFxuICAgICAgdGhpcy5zdGF0ZS5tZXRlcnMuY29uc2lzdGVuY3kgKyBvcHRpb24uZGVsdGFDb25zaXN0ZW5jeVxuICAgICk7XG5cbiAgICBpZiAob3B0aW9uLm91dGNvbWVUeXBlID09PSAnZXhhY3QnKSB7XG4gICAgICB0aGlzLnN0YXRlLmV4YWN0UnVsaW5ncyArPSAxO1xuICAgICAgdGhpcy5zdGF0ZS5zY29yZSArPSAxNTA7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3NlYWxfc3RhbXAnLCAwLjc1KTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY29ycmVjdF9ydWxpbmcnLCAwLjg1KTtcbiAgICB9IGVsc2UgaWYgKG9wdGlvbi5vdXRjb21lVHlwZSA9PT0gJ2FyYml0cmFyeScpIHtcbiAgICAgIHRoaXMuc3RhdGUuYXJiaXRyYXJ5UnVsaW5ncyArPSAxO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd1bnJlc3QnLCAwLjkpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDQwO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd3cm9uZ19jbGFzcycsIDAuODUpO1xuICAgIH1cblxuICAgIHRoaXMuc2NlbmUucGxheVJ1bGluZ0VmZmVjdChvcHRpb24ub3V0Y29tZVR5cGUpO1xuICAgIHRoaXMudXBkYXRlTWV0ZXJzVUkoKTtcbiAgICB0aGlzLnNob3dWZXJkaWN0TW9kYWwoY3VycmVudENhc2UsIG9wdGlvbik7XG4gIH1cblxuICBwdWJsaWMgbmV4dENhc2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgIXRoaXMuc3RhdGUuYXdhaXRpbmdOZXh0KSByZXR1cm47XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCd0YWJsZXRfdGFwJywgMC43NSk7XG4gICAgdGhpcy52ZXJkaWN0TW9kYWwuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIHRoaXMuc3RhdGUuYXdhaXRpbmdOZXh0ID0gZmFsc2U7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5tZXRlcnMuc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgIHRoaXMuc3RhdGUubGl2ZXMgPSAwO1xuICAgICAgdGhpcy5zaG93RW5kU3VtbWFyeSh0cnVlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBuZXh0SWR4ID0gdGhpcy5zdGF0ZS5jYXNlSW5kZXggKyAxO1xuICAgIGlmIChuZXh0SWR4ID49IENPVVJUX0NBU0VTLmxlbmd0aCkge1xuICAgICAgdGhpcy5zaG93RW5kU3VtbWFyeShmYWxzZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5sb2FkQ2FzZShuZXh0SWR4KTtcbiAgfVxuXG4gIHByaXZhdGUgbG9hZENhc2UoaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuY2FzZUluZGV4ID0gaW5kZXg7XG4gICAgY29uc3QgYyA9IENPVVJUX0NBU0VTW2luZGV4XTtcbiAgICB0aGlzLmh1ZENhc2VQaWxsLnRleHRDb250ZW50ID0gYENhc2UgJHtpbmRleCArIDF9IC8gJHtDT1VSVF9DQVNFUy5sZW5ndGh9YDtcbiAgICB0aGlzLmNhc2VUaXRsZS50ZXh0Q29udGVudCA9IGMudGl0bGU7XG4gICAgdGhpcy5jYXNlQ2F0ZWdvcnkudGV4dENvbnRlbnQgPSBjLmNhdGVnb3J5O1xuICAgIHRoaXMuY2FzZVN1bW1hcnkudGV4dENvbnRlbnQgPSBjLnN1bW1hcnk7XG5cbiAgICB0aGlzLnBsYWludGlmZk5hbWUudGV4dENvbnRlbnQgPSBgJHtjLnBsYWludGlmZi5uYW1lfSAoJHtjLnBsYWludGlmZi5vY2N1cGF0aW9ufSlgO1xuICAgIHRoaXMucGxhaW50aWZmQ2xhc3MuY2xhc3NOYW1lID0gY2xhc3NCYWRnZUNzcyhjLnBsYWludGlmZi5zb2NpYWxDbGFzcyk7XG4gICAgdGhpcy5wbGFpbnRpZmZDbGFzcy50ZXh0Q29udGVudCA9IGNsYXNzRGlzcGxheUxhYmVsKGMucGxhaW50aWZmLnNvY2lhbENsYXNzKTtcbiAgICB0aGlzLnBsYWludGlmZlF1b3RlLnRleHRDb250ZW50ID0gYy5wbGFpbnRpZmYudGVzdGltb255O1xuXG4gICAgdGhpcy5kZWZlbmRhbnROYW1lLnRleHRDb250ZW50ID0gYCR7Yy5kZWZlbmRhbnQubmFtZX0gKCR7Yy5kZWZlbmRhbnQub2NjdXBhdGlvbn0pYDtcbiAgICB0aGlzLmRlZmVuZGFudENsYXNzLmNsYXNzTmFtZSA9IGNsYXNzQmFkZ2VDc3MoYy5kZWZlbmRhbnQuc29jaWFsQ2xhc3MpO1xuICAgIHRoaXMuZGVmZW5kYW50Q2xhc3MudGV4dENvbnRlbnQgPSBjbGFzc0Rpc3BsYXlMYWJlbChjLmRlZmVuZGFudC5zb2NpYWxDbGFzcyk7XG4gICAgdGhpcy5kZWZlbmRhbnRRdW90ZS50ZXh0Q29udGVudCA9IGMuZGVmZW5kYW50LnRlc3RpbW9ueTtcblxuICAgIHRoaXMuc3RhZ2VDYXB0aW9uLnRleHRDb250ZW50ID0gYCR7Yy5wbGFpbnRpZmYubmFtZX0gKCR7Yy5wbGFpbnRpZmYuc29jaWFsQ2xhc3N9KSB2cy4gJHtjLmRlZmVuZGFudC5uYW1lfSAoJHtjLmRlZmVuZGFudC5zb2NpYWxDbGFzc30pIFx1MjAxNCBDb25zdWx0IHRoZSAke2MuY2F0ZWdvcnl9IFN0ZWxlYDtcblxuICAgIC8vIFJlbmRlciA0IHJ1bGluZyBjaG9pY2UgYnV0dG9uc1xuICAgIHRoaXMucnVsaW5nc0xpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgYy5vcHRpb25zLmZvckVhY2goKG9wdCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3J1bGluZy1idG4nO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cInJ1bGluZy1udW1cIj4ke2lkeCArIDF9PC9zcGFuPjxzcGFuPiR7b3B0LnRleHR9PC9zcGFuPmA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNlbGVjdFJ1bGluZyhpZHgpKTtcbiAgICAgIHRoaXMucnVsaW5nc0xpc3QuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcblxuICAgIC8vIFVwZGF0ZSBQaGFzZXIgY291cnRyb29tIGNoYXJhY3RlcnNcbiAgICB0aGlzLnNjZW5lLnNldExpdGlnYW50cyhjLnBsYWludGlmZi5zcHJpdGVLZXksIGMuZGVmZW5kYW50LnNwcml0ZUtleSk7XG4gIH1cblxuICBwcml2YXRlIHNob3dWZXJkaWN0TW9kYWwoYzogQ291cnRDYXNlLCBvcHQ6IFJ1bGluZ09wdGlvbik6IHZvaWQge1xuICAgIHRoaXMudmVyZGljdEhlYWRpbmcudGV4dENvbnRlbnQgPSBvcHQuaGVhZGxpbmU7XG4gICAgdGhpcy52ZXJkaWN0VGV4dC50ZXh0Q29udGVudCA9IG9wdC5mZWVkYmFjaztcbiAgICB0aGlzLnZlcmRpY3RTdGF0dXRlLnRleHRDb250ZW50ID0gYEJhc2FsdCBTdGVsZSBSZWZlcmVuY2UgXHUyMDE0ICR7Yy5yZWxldmFudExhd0V4Y2VycHR9YDtcblxuICAgIGlmIChvcHQub3V0Y29tZVR5cGUgPT09ICdleGFjdCcpIHtcbiAgICAgIHRoaXMudmVyZGljdEJhbm5lci5jbGFzc05hbWUgPSAndmVyZGljdC1iYW5uZXIgYmFubmVyLWV4YWN0JztcbiAgICAgIHRoaXMudmVyZGljdEJhbm5lci50ZXh0Q29udGVudCA9IGBDb2RlIEZvbGxvd2VkICgke2MucmVsZXZhbnRMYXdDb2RlfSlgO1xuICAgIH0gZWxzZSBpZiAob3B0Lm91dGNvbWVUeXBlID09PSAnYXJiaXRyYXJ5Jykge1xuICAgICAgdGhpcy52ZXJkaWN0QmFubmVyLmNsYXNzTmFtZSA9ICd2ZXJkaWN0LWJhbm5lciBiYW5uZXItdW5yZXN0JztcbiAgICAgIHRoaXMudmVyZGljdEJhbm5lci50ZXh0Q29udGVudCA9ICdQdWJsaWMgVW5yZXN0IFRyaWdnZXJlZCEnO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnZlcmRpY3RCYW5uZXIuY2xhc3NOYW1lID0gJ3ZlcmRpY3QtYmFubmVyIGJhbm5lci13YXJuJztcbiAgICAgIHRoaXMudmVyZGljdEJhbm5lci50ZXh0Q29udGVudCA9IGBDaGVjayBTdGF0dXRlICR7Yy5yZWxldmFudExhd0NvZGV9YDtcbiAgICB9XG5cbiAgICBjb25zdCBkZWx0YXMgPSBbXG4gICAgICB7IGxhYmVsOiAnQ2l2aWMgU3RhYmlsaXR5JywgdmFsOiBvcHQuZGVsdGFTdGFiaWxpdHkgfSxcbiAgICAgIHsgbGFiZWw6ICdNZXJjaGFudCBUcnVzdCcsIHZhbDogb3B0LmRlbHRhTWVyY2hhbnQgfSxcbiAgICAgIHsgbGFiZWw6ICdTdGF0dXRvcnkgQ29uc2lzdGVuY3knLCB2YWw6IG9wdC5kZWx0YUNvbnNpc3RlbmN5IH0sXG4gICAgXTtcbiAgICB0aGlzLnZlcmRpY3REZWx0YXMuaW5uZXJIVE1MID0gZGVsdGFzXG4gICAgICAubWFwKChkKSA9PiB7XG4gICAgICAgIGNvbnN0IGNscyA9IGQudmFsID4gMCA/ICdkZWx0YS1wb3MnIDogZC52YWwgPCAwID8gJ2RlbHRhLW5lZycgOiAnZGVsdGEtemVybyc7XG4gICAgICAgIGNvbnN0IHNpZ24gPSBkLnZhbCA+IDAgPyAnKycgOiAnJztcbiAgICAgICAgcmV0dXJuIGA8c3BhbiBjbGFzcz1cImRlbHRhLXBpbGwgJHtjbHN9XCI+JHtkLmxhYmVsfSAke3NpZ259JHtkLnZhbH08L3NwYW4+YDtcbiAgICAgIH0pXG4gICAgICAuam9pbignJyk7XG5cbiAgICBpZiAodGhpcy5zdGF0ZS5tZXRlcnMuc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgIHRoaXMuYnRuTmV4dENhc2UudGV4dENvbnRlbnQgPSAnRmFjZSB0aGUgUm95YWwgQ291bmNpbCc7XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLmNhc2VJbmRleCArIDEgPj0gQ09VUlRfQ0FTRVMubGVuZ3RoKSB7XG4gICAgICB0aGlzLmJ0bk5leHRDYXNlLnRleHRDb250ZW50ID0gJ1ZpZXcgRmluYWwgVmVyZGljdCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuTmV4dENhc2UudGV4dENvbnRlbnQgPSAnTmV4dCBDYXNlJztcbiAgICB9XG5cbiAgICB0aGlzLnZlcmRpY3RNb2RhbC5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cblxuICBwcml2YXRlIHNob3dFbmRTdW1tYXJ5KHJlbW92ZWRGcm9tT2ZmaWNlOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuc2NlbmUuaGlkZUxpdGlnYW50cygpO1xuXG4gICAgY29uc3QgeyBzdGFiaWxpdHksIG1lcmNoYW50VHJ1c3QsIGNvbnNpc3RlbmN5IH0gPSB0aGlzLnN0YXRlLm1ldGVycztcbiAgICBjb25zdCBhdmcgPSBNYXRoLnJvdW5kKChzdGFiaWxpdHkgKyBtZXJjaGFudFRydXN0ICsgY29uc2lzdGVuY3kpIC8gMyk7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSArPSBhdmcgKiAzO1xuXG4gICAgdGhpcy5zdW1TdGFiaWxpdHkudGV4dENvbnRlbnQgPSBTdHJpbmcoc3RhYmlsaXR5KTtcbiAgICB0aGlzLnN1bU1lcmNoYW50LnRleHRDb250ZW50ID0gU3RyaW5nKG1lcmNoYW50VHJ1c3QpO1xuICAgIHRoaXMuc3VtQ29uc2lzdGVuY3kudGV4dENvbnRlbnQgPSBTdHJpbmcoY29uc2lzdGVuY3kpO1xuXG4gICAgaWYgKHJlbW92ZWRGcm9tT2ZmaWNlKSB7XG4gICAgICB0aGlzLnN1bW1hcnlCYW5uZXIuY2xhc3NOYW1lID0gJ3ZlcmRpY3QtYmFubmVyIGJhbm5lci11bnJlc3QnO1xuICAgICAgdGhpcy5zdW1tYXJ5QmFubmVyLnRleHRDb250ZW50ID0gJ1JlbW92ZWQgRnJvbSBPZmZpY2UnO1xuICAgICAgdGhpcy5zdW1tYXJ5SGVhZGluZy50ZXh0Q29udGVudCA9ICdQdWJsaWMgVW5yZXN0IE92ZXJ3aGVsbXMgdGhlIENvdXJ0JztcbiAgICAgIHRoaXMuc3VtbWFyeUdyYWRlLnRleHRDb250ZW50ID0gYENpdmljIFN0YWJpbGl0eSBmZWxsIHRvIDAgYWZ0ZXIgJHt0aGlzLnN0YXRlLmV4YWN0UnVsaW5nc30gZXhhY3QgcnVsaW5ncy4gQXJiaXRyYXJ5IG9yIGluY29uc2lzdGVudCBydWxpbmdzIGNhdXNlZCBCYWJ5bG9uXHUyMDE5cyBjaXRpemVucyBhbmQgbWVyY2hhbnRzIHRvIGxvc2UgZmFpdGggaW4gdGhlIGNvdXJ0LmA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGxldCByYW5rID0gJ0p1bmlvciBTY3JpYmUnO1xuICAgICAgaWYgKHRoaXMuc3RhdGUuZXhhY3RSdWxpbmdzID49IDYgJiYgYXZnID49IDc1KSB7XG4gICAgICAgIHJhbmsgPSAnQ2hpZWYgTWFnaXN0cmF0ZSBvZiBCYWJ5bG9uJztcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5leGFjdFJ1bGluZ3MgPj0gNCAmJiBhdmcgPj0gNTUpIHtcbiAgICAgICAgcmFuayA9ICdSb3lhbCBTZWFsIEFkanVkaWNhdG9yJztcbiAgICAgIH1cbiAgICAgIHRoaXMuc3VtbWFyeUJhbm5lci5jbGFzc05hbWUgPSAndmVyZGljdC1iYW5uZXIgYmFubmVyLWV4YWN0JztcbiAgICAgIHRoaXMuc3VtbWFyeUJhbm5lci50ZXh0Q29udGVudCA9IGBSYW5rOiAke3Jhbmt9YDtcbiAgICAgIHRoaXMuc3VtbWFyeUhlYWRpbmcudGV4dENvbnRlbnQgPSAnTWFnaXN0cmF0ZVx1MjAxOXMgRmluYWwgVmVyZGljdCc7XG4gICAgICB0aGlzLnN1bW1hcnlHcmFkZS50ZXh0Q29udGVudCA9IGBZb3UgdXBoZWxkIHRoZSB3cml0dGVuIENvZGUgb2YgSGFtbXVyYWJpIGluICR7dGhpcy5zdGF0ZS5leGFjdFJ1bGluZ3N9IG9mICR7Q09VUlRfQ0FTRVMubGVuZ3RofSBkaXNwdXRlcyAoU2NvcmU6ICR7dGhpcy5zdGF0ZS5zY29yZX0pLmA7XG4gICAgfVxuXG4gICAgdGhpcy5zdW1tYXJ5VGFrZWF3YXkudGV4dENvbnRlbnQgPVxuICAgICAgJ0hpc3RvcmljYWwgVGFrZWF3YXk6IENhcnZlZCBvbnRvIGEgcHVibGljIGJsYWNrIGJhc2FsdCBzdGVsZSBhcm91bmQgMTc1MCBCQ0UsIHRoZSBDb2RlIG9mIEhhbW11cmFiaSBlc3RhYmxpc2hlZCBwcmVkaWN0YWJsZSwgd3JpdHRlbiBsYXdzIHNvIG1hZ2lzdHJhdGVzIGNvdWxkIG5vdCBydWxlIGFyYml0cmFyaWx5XHUyMDE0d2hpbGUgYWxzbyByZXZlYWxpbmcgaG93IHNvY2lhbCBjbGFzcyAoQXdpbHUsIE11c2hrZW51LCBXYXJkdSkgYW5kIHByb3BvcnRpb25hbGl0eSBzaGFwZWQgYW5jaWVudCBCYWJ5bG9uaWFuIGp1c3RpY2UuJztcblxuICAgIHRoaXMuc3VtbWFyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTWV0ZXJzVUkoKTogdm9pZCB7XG4gICAgY29uc3QgeyBzdGFiaWxpdHksIG1lcmNoYW50VHJ1c3QsIGNvbnNpc3RlbmN5IH0gPSB0aGlzLnN0YXRlLm1ldGVycztcblxuICAgIHRoaXMudmFsU3RhYmlsaXR5LnRleHRDb250ZW50ID0gU3RyaW5nKHN0YWJpbGl0eSk7XG4gICAgdGhpcy5iYXJTdGFiaWxpdHkuc3R5bGUud2lkdGggPSBgJHtzdGFiaWxpdHl9JWA7XG4gICAgdGhpcy5iYXJTdGFiaWxpdHkuc3R5bGUuYmFja2dyb3VuZENvbG9yID0gbWV0ZXJDb2xvcihzdGFiaWxpdHkpO1xuXG4gICAgdGhpcy52YWxNZXJjaGFudC50ZXh0Q29udGVudCA9IFN0cmluZyhtZXJjaGFudFRydXN0KTtcbiAgICB0aGlzLmJhck1lcmNoYW50LnN0eWxlLndpZHRoID0gYCR7bWVyY2hhbnRUcnVzdH0lYDtcbiAgICB0aGlzLmJhck1lcmNoYW50LnN0eWxlLmJhY2tncm91bmRDb2xvciA9IG1ldGVyQ29sb3IobWVyY2hhbnRUcnVzdCk7XG5cbiAgICB0aGlzLnZhbENvbnNpc3RlbmN5LnRleHRDb250ZW50ID0gU3RyaW5nKGNvbnNpc3RlbmN5KTtcbiAgICB0aGlzLmJhckNvbnNpc3RlbmN5LnN0eWxlLndpZHRoID0gYCR7Y29uc2lzdGVuY3l9JWA7XG4gICAgdGhpcy5iYXJDb25zaXN0ZW5jeS5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPSBtZXRlckNvbG9yKGNvbnNpc3RlbmN5KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyU3RlbGVDYXRlZ29yeShjYXRlZ29yeTogTGF3Q2F0ZWdvcnkpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnBsYXllci5hY3RpdmVDYXRlZ29yeSA9IGNhdGVnb3J5O1xuXG4gICAgY29uc3QgdGFicyA9IHRoaXMuc3RlbGVUYWJzLnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuc3RlbGUtdGFiJyk7XG4gICAgdGFicy5mb3JFYWNoKCh0YWIpID0+IHtcbiAgICAgIGNvbnN0IGlzQWN0aXZlID0gdGFiLmRhdGFzZXQuY2F0ID09PSBjYXRlZ29yeTtcbiAgICAgIHRhYi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBpc0FjdGl2ZSk7XG4gICAgICB0YWIuc2V0QXR0cmlidXRlKCdhcmlhLXNlbGVjdGVkJywgU3RyaW5nKGlzQWN0aXZlKSk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBsYXdzID0gZ2V0TGF3c0J5Q2F0ZWdvcnkoY2F0ZWdvcnkpO1xuICAgIHRoaXMuc3RlbGVMYXdzLmlubmVySFRNTCA9IGxhd3NcbiAgICAgIC5tYXAoXG4gICAgICAgIChsYXcpID0+IGBcbiAgICAgIDxhcnRpY2xlIGNsYXNzPVwibGF3LWNhcmRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImxhdy1oZWFkXCI+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJsYXctY29kZVwiPiR7bGF3LmNvZGV9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwibGF3LW5hbWVcIj4ke2xhdy50aXRsZX08L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8cCBjbGFzcz1cImxhdy10ZXh0XCI+JHtsYXcudGV4dH08L3A+XG4gICAgICAgIDxwIGNsYXNzPVwibGF3LW5vdGVcIj5LZXkgUHJpbmNpcGxlOiAke2xhdy5wcmluY2lwbGV9PC9wPlxuICAgICAgPC9hcnRpY2xlPmBcbiAgICAgIClcbiAgICAgIC5qb2luKCcnKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY011dGVCdXR0b24oKTogdm9pZCB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZCBPZmYnIDogJ1NvdW5kIE9uJztcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICB0aGlzLmJ0bkJlZ2luLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zdGFydENvdXJ0KCkpO1xuICAgIHRoaXMuYnRuTmV4dENhc2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLm5leHRDYXNlKCkpO1xuICAgIHRoaXMuYnRuUmV0cnkuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnJlc3RhcnQoKSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc3luY011dGVCdXR0b24oKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuVG9nZ2xlU3RlbGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3N0ZWxlX2NoaXNlbCcsIDAuNjUpO1xuICAgICAgdGhpcy5zdGVsZVBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ21vYmlsZS1vcGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN0ZWxlVGFicy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIChldikgPT4ge1xuICAgICAgY29uc3QgdGFyZ2V0ID0gKGV2LnRhcmdldCBhcyBIVE1MRWxlbWVudCkuY2xvc2VzdDxIVE1MQnV0dG9uRWxlbWVudD4oJy5zdGVsZS10YWInKTtcbiAgICAgIGlmICghdGFyZ2V0KSByZXR1cm47XG4gICAgICBjb25zdCBjYXQgPSB0YXJnZXQuZGF0YXNldC5jYXQgYXMgTGF3Q2F0ZWdvcnkgfCB1bmRlZmluZWQ7XG4gICAgICBpZiAoIWNhdCkgcmV0dXJuO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzdGVsZV9jaGlzZWwnLCAwLjcpO1xuICAgICAgdGhpcy5zY2VuZS5wdWxzZVN0ZWxlKCk7XG4gICAgICB0aGlzLnJlbmRlclN0ZWxlQ2F0ZWdvcnkoY2F0KTtcbiAgICB9KTtcblxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGV2KSA9PiB7XG4gICAgICBpZiAoZXYua2V5ID09PSAnbScgfHwgZXYua2V5ID09PSAnTScpIHtcbiAgICAgICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMuc3luY011dGVCdXR0b24oKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuXG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScgJiYgKGV2LmtleSA9PT0gJ0VudGVyJyB8fCBldi5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zdGFydENvdXJ0KCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgICAgaWYgKHRoaXMuc3RhdGUuYXdhaXRpbmdOZXh0ICYmIChldi5rZXkgPT09ICdFbnRlcicgfHwgZXYua2V5ID09PSAnICcpKSB7XG4gICAgICAgICAgZXYucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICB0aGlzLm5leHRDYXNlKCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICAgIGlmICghdGhpcy5zdGF0ZS5hd2FpdGluZ05leHQpIHtcbiAgICAgICAgICBjb25zdCBudW0gPSBwYXJzZUludChldi5rZXksIDEwKTtcbiAgICAgICAgICBpZiAobnVtID49IDEgJiYgbnVtIDw9IDQpIHtcbiAgICAgICAgICAgIHRoaXMuc2VsZWN0UnVsaW5nKG51bSAtIDEpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyAmJiAoZXYua2V5ID09PSAnRW50ZXInIHx8IGV2LmtleSA9PT0gJyAnKSkge1xuICAgICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnJlc3RhcnQoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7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QUVELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxHQUFHO0FBQUEsTUFDWjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5Qix5QkFBZSxlQUFlLEVBQUU7QUFBQSxRQUNsQztBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixtQkFBVyxNQUFNLE1BQU0sZ0JBQWdCO0FBQUEsTUFDekM7QUFBQSxNQUNBLFNBQVM7QUFDUCxtQkFBVyxNQUFNLE9BQU8sZ0JBQWdCO0FBQUEsTUFDMUM7QUFBQSxNQUNBLGFBQWE7QUFDWCxXQUFHLFdBQVc7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsYUFBYSxhQUFxQjtBQUNoQyxXQUFHLGFBQWEsV0FBVztBQUFBLE1BQzdCO0FBQUEsTUFDQSxXQUFXO0FBQ1QsV0FBRyxTQUFTO0FBQUEsTUFDZDtBQUFBLE1BQ0EsVUFBVTtBQUNSLFdBQUcsUUFBUTtBQUFBLE1BQ2I7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLE9BQUssS0FBSzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIl0KfQo=
