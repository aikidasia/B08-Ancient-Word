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

  // ../tmp/pf-build-phaser-shim-oC7WNf/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-oC7WNf/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/data.ts
  var JUPITER_NIGHTS = [
    {
      id: 0,
      label: "Night I",
      date: "Jan 7, 1610",
      moons: [-0.46, 0.28, 0.56, 0.8],
      note: "One companion west of Jupiter, three aligned to the east."
    },
    {
      id: 1,
      label: "Night II",
      date: "Jan 8, 1610",
      moons: [-0.76, -0.44, -0.24, 0.42],
      note: "Three companions have swung to the west; one remains east."
    },
    {
      id: 2,
      label: "Night III",
      date: "Jan 10, 1610",
      moons: [-0.62, -0.3, 0.34, 0.72],
      note: "Balanced pair on either side\u2014clearly carried along with Jupiter."
    },
    {
      id: 3,
      label: "Night IV",
      date: "Jan 11, 1610",
      moons: [-0.82, -0.58, -0.36, -0.18],
      note: "All four moons gathered west of Jupiter in a straight orbital plane!"
    }
  ];
  var VENUS_PHASES = [
    {
      id: "crescent",
      label: "Crescent",
      date: "Oct 1610",
      illumination: 0.22,
      apparentRadius: 48,
      hint: "Thin bright sickle\u2014Venus is near Earth and appears very large."
    },
    {
      id: "quarter",
      label: "Quarter",
      date: "Nov 1610",
      illumination: 0.5,
      apparentRadius: 34,
      hint: "Half-lit disc\u2014Venus sits at greatest angle from the Sun."
    },
    {
      id: "gibbous",
      label: "Gibbous",
      date: "Dec 1610",
      illumination: 0.78,
      apparentRadius: 24,
      hint: "More than half lit and noticeably smaller\u2014moving behind the Sun!"
    },
    {
      id: "full",
      label: "Full",
      date: "Jan 1611",
      illumination: 0.96,
      apparentRadius: 19,
      hint: "Nearly fully illuminated and tiny\u2014directly across the far side of the Sun!"
    }
  ];
  var DEFENSE_QUESTIONS = [
    {
      id: "q_jupiter",
      objection: "\u201CYoung scholar, ancient philosophy is clear: every celestial sphere must revolve around the Earth! How dare your spyglass claim otherwise?\u201D",
      options: [
        {
          id: "opt_jupiter_moons",
          label: "Present Night I\u2013IV Log: Jupiter\u2019s 4 moons shift nightly around Jupiter, proving Earth is not the sole center of orbit.",
          correct: true,
          feedback: "Air-tight evidence! Four moons visibly circle Jupiter itself\u2014contradicting a single Earth-centered cosmos."
        },
        {
          id: "opt_fog",
          label: "Argue that canal fog bent the starlight into four false reflections.",
          correct: false,
          feedback: "The professor scoffs! Fog blurs stars, but your crisp-air sketches tracked real orbital motion across four nights."
        },
        {
          id: "opt_lens",
          label: "Claim the brass telescope is enchanted and cannot be questioned.",
          correct: false,
          feedback: "Empirical science relies on repeatable observation, not authority or magic. Present your recorded sketches!"
        }
      ]
    },
    {
      id: "q_venus",
      objection: "\u201CEven if Jupiter has companions, Ptolemy\u2019s epicycles still keep Earth at the center of the heavens! Why can\u2019t the geocentric model explain Venus?\u201D",
      options: [
        {
          id: "opt_ptolemy_ok",
          label: "Admit that Ptolemy\u2019s epicycle produces every phase of Venus.",
          correct: false,
          feedback: "Check your Model Lab! In Ptolemy\u2019s model, Venus stays between Earth and the Sun, so it can only ever show New or Crescent phases."
        },
        {
          id: "opt_venus_phases",
          label: "Present Venus Phase Log & Copernican Model: Venus shows Gibbous and Full phases, which is physically possible only if Venus orbits the Sun.",
          correct: true,
          feedback: "Decisive proof! Because Venus displays small Gibbous and Full phases, it must pass behind the Sun\u2014confirming the Copernican heliocentric orbit."
        },
        {
          id: "opt_venus_fixed",
          label: "Claim Venus never changes brightness or shape in the sky.",
          correct: false,
          feedback: "Your own sketches show Venus changing from a large Crescent to a small Full disc!"
        }
      ]
    }
  ];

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
  var audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.7,
    muteStorageKey: "starry_messenger_muted",
    defaultSfxMinGapMs: 65
  });
  var loaded = false;
  var bgmStarted = false;
  var sound = {
    async initAndUnlock() {
      audio.unlock();
      if (!loaded) {
        loaded = true;
        await audio.load({
          bgm: "assets/audio/bgm_padua_observatory.mp3",
          grind: "assets/audio/sfx_grind.wav",
          ink: "assets/audio/sfx_ink.wav",
          brass: "assets/audio/sfx_brass_click.wav",
          fog: "assets/audio/sfx_fog.wav",
          discovery: "assets/audio/sfx_discovery.wav",
          page: "assets/audio/sfx_page.wav",
          error: "assets/audio/sfx_error.wav"
        });
      }
      if (!bgmStarted) {
        bgmStarted = true;
        audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    },
    grind() {
      audio.playSfx("grind", { volume: 0.42, jitter: 0.12, minGapMs: 140 });
    },
    ink() {
      audio.playSfx("ink", { volume: 0.65, jitter: 0.08, minGapMs: 80 });
    },
    brass() {
      audio.playSfx("brass", { volume: 0.6, jitter: 0.06, minGapMs: 70 });
    },
    fog() {
      audio.playSfx("fog", { volume: 0.38, minGapMs: 900 });
    },
    discovery() {
      audio.playSfx("discovery", { volume: 0.78, minGapMs: 250 });
    },
    page() {
      audio.playSfx("page", { volume: 0.52, jitter: 0.06, minGapMs: 120 });
    },
    error() {
      audio.playSfx("error", { volume: 0.55, minGapMs: 160 });
    },
    toggleMute() {
      return audio.toggleMute();
    },
    isMuted() {
      return audio.isMuted();
    }
  };

  // src/scenes/ObservatoryScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var ObservatoryScene = class extends import_phaser.default.Scene {
    labState;
    onStateChanged;
    onToast;
    bgWorkshop;
    bgNight;
    jupiterSprite;
    gfx;
    fgGfx;
    labelTexts = [];
    insetLabel;
    insetSubLabel;
    stars = [];
    scratches = [];
    sparks = [];
    pulses = [];
    elapsed = 0;
    fogClock = 0;
    // starts in clear crisp air!
    wasFoggy = false;
    isPointerDown = false;
    lastPointerX = 0;
    lastPointerY = 0;
    polishPadX = 0;
    polishPadY = 0;
    polishPadVisible = false;
    // Workspace bounds computed on resize
    wsX = 420;
    wsY = 360;
    wsR = 200;
    // Cached moon hit targets inside eyepiece
    moonPositions = [];
    // Cached predicted phase from orbital model
    currentModelPhase = "crescent";
    currentModelIllum = 0.25;
    currentModelDistNorm = 0.5;
    boundResize;
    constructor() {
      super("ObservatoryScene");
    }
    bindCallbacks(state2, onStateChanged, onToast) {
      this.labState = state2;
      this.onStateChanged = onStateChanged;
      this.onToast = onToast;
    }
    preload() {
      this.load.image("bg_workshop", "assets/bg_workshop.png");
      this.load.image("bg_night", "assets/bg_night_sky.png");
      this.load.image("jupiter", "assets/jupiter.png");
      this.load.image("wax_seal", "assets/wax_seal.png");
    }
    create() {
      this.elapsed = 0;
      this.fogClock = 0.6;
      this.wasFoggy = false;
      this.isPointerDown = false;
      this.sparks = [];
      this.pulses = [];
      this.labelTexts = [];
      this.bgWorkshop = this.add.image(0, 0, "bg_workshop").setOrigin(0.5, 0.5).setDepth(0);
      this.bgNight = this.add.image(0, 0, "bg_night").setOrigin(0.5, 0.5).setDepth(0);
      this.gfx = this.add.graphics().setDepth(2);
      this.jupiterSprite = this.add.image(0, 0, "jupiter").setOrigin(0.5, 0.5).setDepth(3).setVisible(false);
      this.fgGfx = this.add.graphics().setDepth(4);
      const labelStyle = {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#f5e6c4",
        stroke: "#090e1c",
        strokeThickness: 4
      };
      for (let i = 0; i < 4; i++) {
        const t = this.add.text(0, 0, "", labelStyle).setOrigin(0.5, 0.5).setDepth(6).setVisible(false);
        this.labelTexts.push(t);
      }
      this.insetLabel = this.add.text(0, 0, "View from Earth", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#ffdf73",
        stroke: "#090e1c",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5).setDepth(6).setVisible(false);
      this.insetSubLabel = this.add.text(0, 0, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#f7ead0",
        stroke: "#090e1c",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5).setDepth(6).setVisible(false);
      this.initStars();
      this.initScratches();
      this.updateLayout();
      this.boundResize = () => this.updateLayout();
      this.scale.on("resize", this.boundResize);
      this.events.once("shutdown", () => {
        if (this.boundResize) {
          this.scale.off("resize", this.boundResize);
        }
      });
      this.input.on("pointerdown", (pointer) => {
        sound.initAndUnlock().catch(() => {
        });
        this.isPointerDown = true;
        this.lastPointerX = pointer.x;
        this.lastPointerY = pointer.y;
        this.handlePointerDown(pointer.x, pointer.y);
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isPointerDown) return;
        this.handlePointerMove(pointer.x, pointer.y);
        this.lastPointerX = pointer.x;
        this.lastPointerY = pointer.y;
      });
      this.input.on("pointerup", () => {
        this.isPointerDown = false;
        this.polishPadVisible = false;
      });
    }
    initStars() {
      this.stars = [];
      for (let i = 0; i < 85; i++) {
        const s1 = Math.sin(i * 12.9898) * 43758.5453;
        const s2 = Math.sin(i * 78.233) * 19341.231;
        const nx = s1 - Math.floor(s1);
        const ny = s2 - Math.floor(s2);
        this.stars.push({
          nx,
          ny,
          size: 1 + i % 3 * 0.75,
          phase: i * 0.9 % (Math.PI * 2),
          speed: 1.2 + i % 5 * 0.45
        });
      }
    }
    initScratches() {
      this.scratches = [];
      for (let i = 0; i < 18; i++) {
        const a = i / 18 * Math.PI * 2 + i % 3 * 0.35;
        const dist = 0.14 + i * 37 % 68 / 100;
        this.scratches.push({
          x: Math.cos(a) * dist,
          y: Math.sin(a) * dist,
          len: 0.18 + i * 19 % 24 / 100,
          angle: a + 0.65 + i % 4 * 0.3,
          alpha: 0.78
        });
      }
    }
    updateLayout() {
      const w = this.scale.width;
      const h = this.scale.height;
      for (const bg of [this.bgWorkshop, this.bgNight]) {
        if (!bg) continue;
        bg.setPosition(w * 0.5, h * 0.5);
        const scale = Math.max(w / bg.width, h / bg.height);
        bg.setScale(scale);
      }
      const isPortrait = w <= 640 && h > w;
      if (this.labState?.screen === "title") {
        this.wsX = w * 0.5;
        this.wsY = h * 0.5;
        this.wsR = Math.min(w, h) * 0.36;
      } else if (isPortrait) {
        const topPad = 56;
        const availH = h * 0.48 - topPad;
        this.wsX = w * 0.5;
        this.wsY = topPad + availH * 0.56;
        this.wsR = Math.max(84, Math.min(w * 0.36, availH * 0.44));
      } else {
        const panelW = w <= 900 ? 295 : 356;
        const topPad = h <= 460 ? 98 : 88;
        const availW = Math.max(240, w - panelW - 16);
        const availH = Math.max(180, h - topPad - 12);
        this.wsX = availW * 0.5 + 8;
        this.wsY = topPad + availH * 0.52;
        this.wsR = Math.max(88, Math.min(availW * 0.37, availH * 0.43, 220));
      }
    }
    triggerGoldenPulse(x, y, maxR) {
      const px = x ?? this.wsX;
      const py = y ?? this.wsY;
      const mr = maxR ?? this.wsR * 1.15;
      this.pulses.push({ x: px, y: py, r: 16, maxR: mr, alpha: 0.95, color: 16768883 });
      for (let i = 0; i < 20; i++) {
        const ang = i / 20 * Math.PI * 2 + Math.random() * 0.2;
        const spd = 45 + Math.random() * 110;
        this.sparks.push({
          x: px,
          y: py,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0,
          maxLife: 0.65 + Math.random() * 0.45,
          color: i % 2 === 0 ? 16768883 : 16774609,
          size: 2 + Math.random() * 2.5
        });
      }
    }
    clearCanalFogNow() {
      this.fogClock = 0.2;
      this.labState.fogDensity = 0;
      this.labState.isCrispAir = true;
      sound.brass();
      this.onToast("Calm pocket of crisp air \u2014 sketch now!");
      this.onStateChanged();
    }
    stepSimulation(dtSeconds) {
      const dt = Math.min(Math.max(dtSeconds, 0), 0.1);
      this.elapsed += dt;
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const sp = this.sparks[i];
        sp.life += dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 0.96;
        sp.vy *= 0.96;
        if (sp.life >= sp.maxLife) this.sparks.splice(i, 1);
      }
      for (let i = this.pulses.length - 1; i >= 0; i--) {
        const p = this.pulses[i];
        p.r += (p.maxR - p.r) * Math.min(1, dt * 4.5);
        p.alpha -= dt * 1.15;
        if (p.alpha <= 0) this.pulses.splice(i, 1);
      }
      if (!this.labState) return;
      if (this.labState.screen === "playing" && this.labState.stage === "observe") {
        this.fogClock = (this.fogClock + dt) % 9.5;
        let density = 0;
        if (this.fogClock < 5.6) {
          density = 0.05 + 0.05 * Math.sin(this.fogClock * 1.1);
        } else if (this.fogClock < 6.5) {
          density = (this.fogClock - 5.6) / 0.9;
        } else if (this.fogClock < 8.4) {
          density = 0.88 + 0.1 * Math.sin(this.fogClock * 3);
        } else {
          density = Math.max(0, 1 - (this.fogClock - 8.4) / 1.1);
        }
        this.labState.fogDensity = import_phaser.default.Math.Clamp(density, 0, 1);
        const isCrisp = this.labState.fogDensity < 0.32;
        if (!isCrisp && !this.wasFoggy) {
          sound.fog();
        }
        this.wasFoggy = !isCrisp;
        if (isCrisp !== this.labState.isCrispAir) {
          this.labState.isCrispAir = isCrisp;
          this.onStateChanged();
        }
      }
      if (this.labState.screen === "playing" && this.labState.stage === "models") {
        if (this.labState.modelPlaying) {
          this.labState.orbitAngle = (this.labState.orbitAngle + dt * 0.85) % (Math.PI * 2);
        }
        this.updateOrbitalPhaseTelemetry();
      }
    }
    handlePointerDown(x, y) {
      if (!this.labState || this.labState.screen !== "playing") return;
      if (this.labState.stage === "lens") {
        const d = import_phaser.default.Math.Distance.Between(x, y, this.wsX, this.wsY);
        if (d <= this.wsR * 0.95) {
          this.polishPadVisible = true;
          this.polishPadX = x;
          this.polishPadY = y;
          this.applyLensPolish(x, y, 4.2);
        }
      } else if (this.labState.stage === "observe") {
        if (this.labState.skyTarget === "jupiter") {
          const d = import_phaser.default.Math.Distance.Between(x, y, this.wsX, this.wsY);
          if (d <= this.wsR * 0.98) {
            this.trySketchMoonAt(x, y);
          }
        }
      } else if (this.labState.stage === "models") {
        const d = import_phaser.default.Math.Distance.Between(x, y, this.wsX, this.wsY);
        if (d <= this.wsR * 1.15) {
          this.labState.modelPlaying = false;
          this.setOrbitAngleFromPointer(x, y);
        }
      }
    }
    handlePointerMove(x, y) {
      if (!this.labState || this.labState.screen !== "playing") return;
      if (this.labState.stage === "lens") {
        const d = import_phaser.default.Math.Distance.Between(x, y, this.wsX, this.wsY);
        if (d <= this.wsR * 0.95) {
          const moveDist = import_phaser.default.Math.Distance.Between(x, y, this.lastPointerX, this.lastPointerY);
          this.polishPadVisible = true;
          this.polishPadX = x;
          this.polishPadY = y;
          if (moveDist > 2) {
            this.applyLensPolish(x, y, Math.min(moveDist * 0.16, 4.5));
          }
        }
      } else if (this.labState.stage === "models") {
        const d = import_phaser.default.Math.Distance.Between(x, y, this.wsX, this.wsY);
        if (d <= this.wsR * 1.25) {
          this.setOrbitAngleFromPointer(x, y);
        }
      }
    }
    setOrbitAngleFromPointer(x, y) {
      const ang = Math.atan2(y - this.wsY, x - this.wsX);
      this.labState.orbitAngle = (ang + Math.PI * 2) % (Math.PI * 2);
      this.updateOrbitalPhaseTelemetry();
      this.onStateChanged();
    }
    applyLensPolish(x, y, amount) {
      if (this.labState.lensComplete) return;
      this.labState.lensClarity = Math.min(100, this.labState.lensClarity + amount);
      sound.grind();
      const nx = (x - this.wsX) / (this.wsR * 0.85);
      const ny = (y - this.wsY) / (this.wsR * 0.85);
      for (const sc of this.scratches) {
        const dist = import_phaser.default.Math.Distance.Between(nx, ny, sc.x, sc.y);
        if (dist < 0.55) {
          sc.alpha = Math.max(0, sc.alpha - amount * 0.035);
        } else {
          sc.alpha = Math.max(0, sc.alpha - amount * 8e-3);
        }
      }
      for (let i = 0; i < 3; i++) {
        this.sparks.push({
          x: x + (Math.random() - 0.5) * 18,
          y: y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 48,
          vy: (Math.random() - 0.5) * 48,
          life: 0,
          maxLife: 0.35 + Math.random() * 0.25,
          color: 16182226,
          size: 1.5 + Math.random() * 1.8
        });
      }
      if (this.labState.lensClarity >= 100 && !this.labState.lensComplete) {
        this.labState.lensComplete = true;
        this.labState.score += 150;
        for (const sc of this.scratches) sc.alpha = 0;
        sound.discovery();
        this.triggerGoldenPulse(this.wsX, this.wsY, this.wsR * 1.25);
        this.onToast("Lens polished to 20\xD7 clarity! Ready for Night Sky Log.");
      }
      this.onStateChanged();
    }
    trySketchMoonAt(x, y) {
      if (!this.labState.isCrispAir) {
        sound.error();
        this.onToast("Canal fog blurs the sky \u2014 wait for a crisp air pocket!");
        return;
      }
      const nightIdx = this.labState.jupiterNightIndex;
      const sketched = this.labState.jupiterSketched[nightIdx];
      let bestIdx = -1;
      let bestDist = 42;
      for (const m of this.moonPositions) {
        if (sketched[m.index]) continue;
        const dist = import_phaser.default.Math.Distance.Between(x, y, m.x, m.y);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = m.index;
        }
      }
      if (bestIdx >= 0) {
        this.sketchJupiterMoon(nightIdx, bestIdx);
      } else {
        const remaining = sketched.filter((v) => !v).length;
        if (remaining > 0) {
          this.onToast("Click directly on a glowing gold-ringed moon beside Jupiter!");
        }
      }
    }
    sketchJupiterMoon(nightIdx, moonIdx) {
      if (!this.labState.isCrispAir) {
        sound.error();
        this.onToast("Canal fog obscures the view \u2014 wait for crisp air!");
        return;
      }
      const sketched = this.labState.jupiterSketched[nightIdx];
      if (sketched[moonIdx]) return;
      sketched[moonIdx] = true;
      this.labState.score += 25;
      sound.ink();
      const pos = this.moonPositions.find((m) => m.index === moonIdx);
      if (pos) {
        this.triggerGoldenPulse(pos.x, pos.y, 44);
      }
      if (sketched.every(Boolean)) {
        this.labState.score += 50;
        sound.discovery();
        this.triggerGoldenPulse(this.wsX, this.wsY, this.wsR * 1.1);
        const allNightsDone = this.labState.jupiterSketched.every((arr) => arr.every(Boolean));
        if (allNightsDone) {
          this.labState.jupiterComplete = true;
          this.onToast("All 4 nights logged! Jupiter\u2019s moons orbit Jupiter \u2014 now observe Venus.");
        } else {
          const nextNight = this.labState.jupiterSketched.findIndex((arr) => !arr.every(Boolean));
          if (nextNight >= 0) {
            this.labState.jupiterNightIndex = nextNight;
            this.onToast(`Night ${nightIdx + 1} recorded! Advancing to ${JUPITER_NIGHTS[nextNight].label}.`);
          }
        }
      }
      this.onStateChanged();
    }
    computeOrbitalGeometry() {
      const cx = this.wsX;
      const cy = this.wsY;
      const R = this.wsR * 0.88;
      const a = this.labState.orbitAngle;
      let sunX = cx;
      let sunY = cy;
      let earthX = cx;
      let earthY = cy;
      let venusX = cx;
      let venusY = cy;
      let epicycleCenterX = cx;
      let epicycleCenterY = cy;
      let epicycleR = R * 0.28;
      if (this.labState.activeModel === "ptolemaic") {
        earthX = cx;
        earthY = cy;
        const sunAngle = -Math.PI * 0.15;
        sunX = cx + Math.cos(sunAngle) * R * 0.92;
        sunY = cy + Math.sin(sunAngle) * R * 0.92;
        epicycleCenterX = cx + Math.cos(sunAngle) * R * 0.48;
        epicycleCenterY = cy + Math.sin(sunAngle) * R * 0.48;
        epicycleR = R * 0.26;
        venusX = epicycleCenterX + Math.cos(a) * epicycleR;
        venusY = epicycleCenterY + Math.sin(a) * epicycleR;
      } else {
        sunX = cx;
        sunY = cy;
        earthX = cx - R * 0.86;
        earthY = cy + R * 0.12;
        const venusOrbitR = R * 0.46;
        venusX = cx + Math.cos(a) * venusOrbitR;
        venusY = cy + Math.sin(a) * venusOrbitR;
      }
      const vsx = sunX - venusX;
      const vsy = sunY - venusY;
      const vex = earthX - venusX;
      const vey = earthY - venusY;
      const vsLen = Math.hypot(vsx, vsy) || 1;
      const veLen = Math.hypot(vex, vey) || 1;
      const cosPhase = import_phaser.default.Math.Clamp((vsx * vex + vsy * vey) / (vsLen * veLen), -1, 1);
      const illumination = (1 + cosPhase) * 0.5;
      const distNorm = import_phaser.default.Math.Clamp(veLen / (R * 1.4), 0.25, 1);
      let phaseId = "crescent";
      if (illumination < 0.08) phaseId = "new";
      else if (illumination < 0.38) phaseId = "crescent";
      else if (illumination < 0.62) phaseId = "quarter";
      else if (illumination < 0.88) phaseId = "gibbous";
      else phaseId = "full";
      return {
        sunX,
        sunY,
        earthX,
        earthY,
        venusX,
        venusY,
        epicycleCenterX,
        epicycleCenterY,
        epicycleR,
        illumination,
        distNorm,
        phaseId
      };
    }
    updateOrbitalPhaseTelemetry() {
      const geom = this.computeOrbitalGeometry();
      this.currentModelPhase = geom.phaseId;
      this.currentModelIllum = geom.illumination;
      this.currentModelDistNorm = geom.distNorm;
      if (geom.phaseId !== "new") {
        const arr = this.labState.activeModel === "ptolemaic" ? this.labState.ptolemaicObservedPhases : this.labState.copernicanObservedPhases;
        if (!arr.includes(geom.phaseId)) {
          arr.push(geom.phaseId);
          if (this.labState.activeModel === "copernican" && (geom.phaseId === "gibbous" || geom.phaseId === "full")) {
            this.triggerGoldenPulse(geom.venusX, geom.venusY, 55);
          }
          this.onStateChanged();
        }
      }
      const degEl = document.getElementById("orbit-deg-label");
      const predEl = document.getElementById("orbit-pred-label");
      const sliderEl = document.getElementById("orbit-slider");
      const deg = Math.round(this.labState.orbitAngle * 180 / Math.PI);
      const phaseName = geom.phaseId === "new" ? "New" : geom.phaseId.charAt(0).toUpperCase() + geom.phaseId.slice(1);
      if (degEl) degEl.textContent = `Venus Orbit: ${deg}\xB0`;
      if (predEl) predEl.textContent = `Predicted: ${phaseName} (${Math.round(geom.illumination * 100)}%)`;
      if (sliderEl && this.labState.modelPlaying) sliderEl.value = String(deg);
    }
    update(_time, delta) {
      this.stepSimulation(delta / 1e3);
      this.renderFrame();
    }
    renderFrame() {
      this.gfx.clear();
      this.fgGfx.clear();
      this.jupiterSprite.setVisible(false);
      this.insetLabel.setVisible(false);
      this.insetSubLabel.setVisible(false);
      for (const t of this.labelTexts) t.setVisible(false);
      if (!this.labState) return;
      const isWorkshop = this.labState.screen === "playing" && this.labState.stage === "lens";
      this.bgWorkshop.setVisible(isWorkshop);
      this.bgNight.setVisible(!isWorkshop);
      if (this.labState.screen === "title" || this.labState.stage === "defense") {
        this.renderStarfieldAndAstrolabe();
      } else if (this.labState.stage === "lens") {
        this.renderLensWorkshop();
      } else if (this.labState.stage === "observe") {
        this.renderNightTelescope();
      } else if (this.labState.stage === "models") {
        this.renderOrbitalModels();
      }
      this.renderSparksAndPulses();
    }
    renderStarfieldAndAstrolabe() {
      const w = this.scale.width;
      const h = this.scale.height;
      for (const st of this.stars) {
        const alpha = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(this.elapsed * st.speed + st.phase));
        this.gfx.fillStyle(16773058, alpha);
        this.gfx.fillCircle(st.nx * w, st.ny * h * 0.78, st.size);
      }
      const cx = w * 0.5;
      const cy = h * 0.46;
      const r = Math.min(w, h) * 0.38;
      this.gfx.lineStyle(1.5, 15780206, 0.24);
      this.gfx.strokeCircle(cx, cy, r);
      this.gfx.strokeCircle(cx, cy, r * 0.68);
      const rot = this.elapsed * 0.12;
      this.gfx.beginPath();
      this.gfx.moveTo(cx + Math.cos(rot) * r, cy + Math.sin(rot) * r);
      this.gfx.lineTo(cx - Math.cos(rot) * r, cy - Math.sin(rot) * r);
      this.gfx.moveTo(cx + Math.cos(rot + Math.PI * 0.5) * r, cy + Math.sin(rot + Math.PI * 0.5) * r);
      this.gfx.lineTo(cx - Math.cos(rot + Math.PI * 0.5) * r, cy - Math.sin(rot + Math.PI * 0.5) * r);
      this.gfx.strokePath();
    }
    renderLensWorkshop() {
      const cx = this.wsX;
      const cy = this.wsY;
      const r = this.wsR * 0.84;
      const clarity = this.labState.lensClarity / 100;
      this.gfx.fillStyle(722692, 0.46);
      this.gfx.fillCircle(cx + 8, cy + 12, r + 22);
      this.gfx.fillStyle(4861977, 1);
      this.gfx.fillCircle(cx, cy, r + 22);
      this.gfx.lineStyle(4, 13211451, 1);
      this.gfx.strokeCircle(cx, cy, r + 20);
      this.gfx.fillStyle(9200678, 1);
      this.gfx.fillCircle(cx, cy, r + 11);
      this.gfx.lineStyle(2, 16110714, 0.9);
      this.gfx.strokeCircle(cx, cy, r + 10);
      for (let i = 0; i < 24; i++) {
        const ang = i / 24 * Math.PI * 2;
        const r1 = r + 11;
        const r2 = r + (i % 3 === 0 ? 19 : 15);
        this.gfx.lineStyle(1.5, 2759180, 0.65);
        this.gfx.beginPath();
        this.gfx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
        this.gfx.lineTo(cx + Math.cos(ang) * r2, cy + Math.sin(ang) * r2);
        this.gfx.strokePath();
      }
      this.gfx.fillStyle(1451328, 0.42 + clarity * 0.42);
      this.gfx.fillCircle(cx, cy, r);
      if (clarity > 0.25) {
        const starAlpha = (clarity - 0.25) * 0.95;
        for (let i = 0; i < 14; i++) {
          const a = i * 2.3999;
          const d = i * 29 % 78 / 100 * r * 0.85;
          const sx = cx + Math.cos(a) * d;
          const sy = cy + Math.sin(a) * d;
          this.gfx.fillStyle(16773058, starAlpha * (0.5 + 0.5 * Math.sin(this.elapsed * 3 + i)));
          this.gfx.fillCircle(sx, sy, 1.5 + i % 2);
        }
      }
      const hazeAlpha = Math.max(0, (1 - clarity) * 0.62);
      if (hazeAlpha > 0.01) {
        this.gfx.fillStyle(15261381, hazeAlpha);
        this.gfx.fillCircle(cx, cy, r - 2);
      }
      this.gfx.lineStyle(6, 16777215, 0.14 + clarity * 0.26);
      this.gfx.beginPath();
      this.gfx.arc(cx, cy, r * 0.76, -Math.PI * 0.78, -Math.PI * 0.34);
      this.gfx.strokePath();
      for (const sc of this.scratches) {
        if (sc.alpha <= 0.02) continue;
        const sx = cx + sc.x * r * 0.82;
        const sy = cy + sc.y * r * 0.82;
        const half = sc.len * r * 0.5;
        const dx = Math.cos(sc.angle) * half;
        const dy = Math.sin(sc.angle) * half;
        this.fgGfx.lineStyle(2, 16182226, sc.alpha);
        this.fgGfx.beginPath();
        this.fgGfx.moveTo(sx - dx, sy - dy);
        this.fgGfx.lineTo(sx + dx, sy + dy);
        this.fgGfx.strokePath();
      }
      if (this.labState.lensClarity < 2) {
        this.labelTexts[0].setText("Rub Glass to Polish").setPosition(cx, cy + r * 0.56).setVisible(true);
      }
      if (this.labState.lensComplete) {
        const pulse = 0.55 + 0.45 * Math.sin(this.elapsed * 4);
        this.fgGfx.lineStyle(4, 16768883, pulse);
        this.fgGfx.strokeCircle(cx, cy, r + 4);
      }
      if (this.polishPadVisible && !this.labState.lensComplete) {
        this.fgGfx.fillStyle(7226146, 0.9);
        this.fgGfx.fillCircle(this.polishPadX, this.polishPadY, 24);
        this.fgGfx.lineStyle(2, 14198866, 0.9);
        this.fgGfx.strokeCircle(this.polishPadX, this.polishPadY, 24);
        this.fgGfx.fillStyle(16774620, 0.35);
        this.fgGfx.fillCircle(this.polishPadX - 6, this.polishPadY - 6, 8);
      }
    }
    renderNightTelescope() {
      const cx = this.wsX;
      const cy = this.wsY;
      const r = this.wsR * 0.86;
      this.gfx.fillStyle(395538, 0.6);
      this.gfx.fillCircle(cx + 6, cy + 10, r + 28);
      this.gfx.fillStyle(3810324, 1);
      this.gfx.fillCircle(cx, cy, r + 26);
      this.gfx.lineStyle(2, 7030568, 0.85);
      this.gfx.strokeCircle(cx, cy, r + 22);
      this.gfx.fillStyle(11896111, 1);
      this.gfx.fillCircle(cx, cy, r + 13);
      this.gfx.lineStyle(3, this.labState.isCrispAir ? 16768883 : 8154712, 0.95);
      this.gfx.strokeCircle(cx, cy, r + 13);
      this.gfx.fillStyle(396056, 1);
      this.gfx.fillCircle(cx, cy, r);
      this.gfx.lineStyle(1, 13211451, 0.22);
      this.gfx.beginPath();
      this.gfx.moveTo(cx - r + 6, cy);
      this.gfx.lineTo(cx + r - 6, cy);
      this.gfx.moveTo(cx, cy - r + 6);
      this.gfx.lineTo(cx, cy + r - 6);
      this.gfx.strokePath();
      const turb = this.labState.fogDensity * 3.5;
      for (let i = 0; i < 36; i++) {
        const ang = i * 2.3999;
        const d = Math.sqrt((i + 1) / 38) * (r - 12);
        const sx = cx + Math.cos(ang) * d + Math.sin(this.elapsed * 9 + i) * turb * 0.5;
        const sy = cy + Math.sin(ang) * d;
        const alpha = (1 - this.labState.fogDensity * 0.78) * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(this.elapsed * 2.5 + i)));
        this.gfx.fillStyle(16773577, alpha);
        this.gfx.fillCircle(sx, sy, 1 + i % 2 * 0.7);
      }
      const jitterX = Math.sin(this.elapsed * 13) * turb;
      const jitterY = Math.cos(this.elapsed * 11) * turb * 0.6;
      if (this.labState.skyTarget === "jupiter") {
        const jupSize = Math.max(38, r * 0.28);
        this.jupiterSprite.setVisible(true).setPosition(cx + jitterX, cy + jitterY).setDisplaySize(jupSize, jupSize).setAlpha(Math.max(0.22, 1 - this.labState.fogDensity * 0.72));
        const nightIdx = this.labState.jupiterNightIndex;
        const night = JUPITER_NIGHTS[nightIdx];
        const sketched = this.labState.jupiterSketched[nightIdx];
        this.moonPositions = [];
        this.fgGfx.lineStyle(1, 15780206, 0.16);
        this.fgGfx.beginPath();
        this.fgGfx.moveTo(cx - r * 0.88, cy);
        this.fgGfx.lineTo(cx + r * 0.88, cy);
        this.fgGfx.strokePath();
        night.moons.forEach((normOffset, idx) => {
          const mx = cx + normOffset * (r * 0.82) + jitterX;
          const my = cy + (idx % 2 === 0 ? -2 : 2) + jitterY;
          this.moonPositions.push({ x: mx, y: my, index: idx });
          const isSketched = sketched[idx];
          const visAlpha = Math.max(0.18, 1 - this.labState.fogDensity * 0.82);
          this.fgGfx.fillStyle(isSketched ? 16768883 : 15660543, visAlpha * 0.35);
          this.fgGfx.fillCircle(mx, my, isSketched ? 11 : 8);
          this.fgGfx.fillStyle(isSketched ? 16773022 : 16777215, visAlpha);
          this.fgGfx.fillCircle(mx, my, 4.2);
          if (!isSketched && this.labState.isCrispAir) {
            const pulseR = 12 + Math.sin(this.elapsed * 5 + idx) * 3;
            this.fgGfx.lineStyle(1.8, 16768883, 0.82);
            this.fgGfx.strokeCircle(mx, my, pulseR);
          } else if (isSketched) {
            this.fgGfx.lineStyle(2, 16768883, 0.9);
            this.fgGfx.strokeCircle(mx, my, 9);
          }
        });
        this.labelTexts[0].setText("W").setPosition(cx - r + 18, cy - 14).setVisible(true);
        this.labelTexts[1].setText("E").setPosition(cx + r - 18, cy - 14).setVisible(true);
      } else {
        const phaseData = VENUS_PHASES[this.labState.venusCycleIndex];
        const scaleFactor = r / 170;
        const vRadius = Math.max(14, phaseData.apparentRadius * scaleFactor);
        const visAlpha = Math.max(0.2, 1 - this.labState.fogDensity * 0.75);
        this.drawVenusPhaseDisc(
          this.fgGfx,
          cx + jitterX,
          cy + jitterY,
          vRadius,
          phaseData.illumination,
          visAlpha
        );
        if (this.labState.venusRecorded[phaseData.id]) {
          const pulse = 0.55 + 0.45 * Math.sin(this.elapsed * 4);
          this.fgGfx.lineStyle(2.5, 16768883, pulse);
          this.fgGfx.strokeCircle(cx, cy, vRadius + 14);
        }
      }
      if (this.labState.fogDensity > 0.08) {
        const fd = this.labState.fogDensity;
        for (let i = 0; i < 6; i++) {
          const drift = (this.elapsed * (18 + i * 5) + i * 73) % (r * 2.2) - r * 1.1;
          const fy = cy + (i - 2.5) / 3 * r * 0.72;
          const fx = cx + drift * 0.55;
          const cloudR = Math.min(r * 0.55, r - Math.hypot(fx - cx, fy - cy) + 28);
          if (cloudR > 16) {
            this.fgGfx.fillStyle(11056841, fd * 0.34);
            this.fgGfx.fillCircle(fx, fy, cloudR * 0.65);
          }
        }
        this.fgGfx.fillStyle(9741240, fd * 0.36);
        this.fgGfx.fillCircle(cx, cy, r - 2);
      }
      if (this.labState.isCrispAir) {
        const glow = 0.4 + 0.35 * Math.sin(this.elapsed * 4.5);
        this.fgGfx.lineStyle(3, 16768883, glow);
        this.fgGfx.strokeCircle(cx, cy, r + 4);
      }
    }
    drawVenusPhaseDisc(graphics, cx, cy, radius, illumination, alpha) {
      graphics.fillStyle(16773058, alpha * 0.16);
      graphics.fillCircle(cx, cy, radius * 1.38);
      graphics.fillStyle(1252661, alpha);
      graphics.fillCircle(cx, cy, radius);
      const k = 1 - 2 * import_phaser.default.Math.Clamp(illumination, 0, 1);
      graphics.fillStyle(16773572, alpha);
      const steps = Math.max(18, Math.round(radius * 1.6));
      for (let i = -steps; i <= steps; i++) {
        const ny = i / steps;
        const halfW = Math.sqrt(Math.max(0, 1 - ny * ny));
        const xRight = cx + halfW * radius;
        const xLeft = cx + k * halfW * radius;
        if (xRight > xLeft) {
          graphics.fillRect(xLeft, cy + ny * radius - 0.8, xRight - xLeft, 1.8);
        }
      }
      graphics.lineStyle(1.5, 15780206, alpha * 0.65);
      graphics.strokeCircle(cx, cy, radius);
    }
    renderOrbitalModels() {
      const cx = this.wsX;
      const cy = this.wsY;
      const R = this.wsR * 0.88;
      const geom = this.computeOrbitalGeometry();
      this.gfx.fillStyle(593954, 0.88);
      this.gfx.fillCircle(cx, cy, R + 24);
      this.gfx.lineStyle(2.5, 13211451, 0.9);
      this.gfx.strokeCircle(cx, cy, R + 24);
      this.gfx.lineStyle(1, 15780206, 0.25);
      this.gfx.strokeCircle(cx, cy, R + 16);
      if (this.labState.activeModel === "ptolemaic") {
        this.gfx.lineStyle(1.5, 15780206, 0.35);
        this.gfx.strokeCircle(cx, cy, R * 0.92);
        this.gfx.lineStyle(1.5, 9349592, 0.35);
        this.gfx.strokeCircle(cx, cy, R * 0.48);
        this.gfx.lineStyle(1.2, 15780206, 0.35);
        this.gfx.beginPath();
        this.gfx.moveTo(geom.earthX, geom.earthY);
        this.gfx.lineTo(geom.sunX, geom.sunY);
        this.gfx.strokePath();
        this.gfx.lineStyle(2, 16768883, 0.72);
        this.gfx.strokeCircle(geom.epicycleCenterX, geom.epicycleCenterY, geom.epicycleR);
        this.gfx.fillStyle(15780206, 0.75);
        this.gfx.fillCircle(geom.epicycleCenterX, geom.epicycleCenterY, 3);
      } else {
        this.gfx.lineStyle(2, 16768883, 0.78);
        this.gfx.strokeCircle(cx, cy, R * 0.46);
        this.gfx.lineStyle(1.8, 7251672, 0.55);
        this.gfx.strokeCircle(cx, cy, R * 0.87);
      }
      this.fgGfx.lineStyle(1.8, 16768883, 0.52);
      this.fgGfx.beginPath();
      this.fgGfx.moveTo(geom.sunX, geom.sunY);
      this.fgGfx.lineTo(geom.venusX, geom.venusY);
      this.fgGfx.strokePath();
      this.fgGfx.lineStyle(1.8, 8110847, 0.65);
      this.fgGfx.beginPath();
      this.fgGfx.moveTo(geom.earthX, geom.earthY);
      this.fgGfx.lineTo(geom.venusX, geom.venusY);
      this.fgGfx.strokePath();
      this.fgGfx.fillStyle(16768883, 0.25);
      this.fgGfx.fillCircle(geom.sunX, geom.sunY, 26);
      this.fgGfx.fillStyle(16103485, 1);
      this.fgGfx.fillCircle(geom.sunX, geom.sunY, 16);
      this.fgGfx.fillStyle(16774592, 1);
      this.fgGfx.fillCircle(geom.sunX - 3, geom.sunY - 3, 7);
      this.fgGfx.fillStyle(3831989, 1);
      this.fgGfx.fillCircle(geom.earthX, geom.earthY, 12);
      this.fgGfx.fillStyle(6530664, 0.9);
      this.fgGfx.fillCircle(geom.earthX - 3, geom.earthY - 2, 4.5);
      this.fgGfx.fillCircle(geom.earthX + 4, geom.earthY + 3, 3.5);
      this.fgGfx.lineStyle(1.5, 11065599, 0.85);
      this.fgGfx.strokeCircle(geom.earthX, geom.earthY, 12);
      const sunDir = Math.atan2(geom.sunY - geom.venusY, geom.sunX - geom.venusX);
      this.fgGfx.fillStyle(1450040, 1);
      this.fgGfx.fillCircle(geom.venusX, geom.venusY, 10);
      this.fgGfx.fillStyle(16773310, 1);
      this.fgGfx.slice(geom.venusX, geom.venusY, 10, sunDir - Math.PI * 0.5, sunDir + Math.PI * 0.5, false);
      this.fgGfx.fillPath();
      this.fgGfx.lineStyle(1.8, 16768883, 0.95);
      this.fgGfx.strokeCircle(geom.venusX, geom.venusY, 10);
      if (this.labState.activeModel === "copernican" && (geom.phaseId === "gibbous" || geom.phaseId === "full")) {
        const pulse = 0.5 + 0.5 * Math.sin(this.elapsed * 6);
        this.fgGfx.lineStyle(3, 16768883, pulse);
        this.fgGfx.strokeCircle(geom.venusX, geom.venusY, 17 + pulse * 5);
      }
      this.labelTexts[0].setText("Sun").setPosition(geom.sunX, geom.sunY + 26).setVisible(true);
      this.labelTexts[1].setText("Earth").setPosition(geom.earthX, geom.earthY + 22).setVisible(true);
      this.labelTexts[2].setText("Venus").setPosition(geom.venusX, geom.venusY - 19).setVisible(true);
      const insetR = Math.max(32, Math.min(44, this.wsR * 0.22));
      const insetX = Math.max(insetR + 18, cx - R - 18);
      const insetY = Math.min(this.scale.height - insetR - 30, cy + R - 10);
      this.fgGfx.fillStyle(527901, 0.95);
      this.fgGfx.fillCircle(insetX, insetY, insetR);
      this.fgGfx.lineStyle(2.5, 13211451, 1);
      this.fgGfx.strokeCircle(insetX, insetY, insetR);
      const apparentR = import_phaser.default.Math.Clamp((1.15 - geom.distNorm) * insetR * 0.62, 8, insetR * 0.58);
      this.drawVenusPhaseDisc(this.fgGfx, insetX, insetY, apparentR, geom.illumination, 1);
      const phaseName = geom.phaseId === "new" ? "New" : geom.phaseId.charAt(0).toUpperCase() + geom.phaseId.slice(1);
      this.insetLabel.setPosition(insetX, insetY - insetR - 12).setVisible(true);
      this.insetSubLabel.setText(`${phaseName} (${Math.round(geom.illumination * 100)}%)`).setPosition(insetX, insetY + insetR + 13).setVisible(true);
    }
    renderSparksAndPulses() {
      for (const p of this.pulses) {
        this.fgGfx.lineStyle(3, p.color, Math.max(0, p.alpha));
        this.fgGfx.strokeCircle(p.x, p.y, p.r);
      }
      for (const sp of this.sparks) {
        const a = 1 - sp.life / sp.maxLife;
        this.fgGfx.fillStyle(sp.color, a);
        this.fgGfx.fillCircle(sp.x, sp.y, sp.size);
      }
    }
  };

  // src/ui.ts
  var NotebookUI = class {
    titleOverlay = document.getElementById("title-overlay");
    uiRoot = document.getElementById("ui-root");
    btnStart = document.getElementById("btn-start");
    btnMute = document.getElementById("btn-mute");
    scorePill = document.getElementById("score-pill");
    objectiveBanner = document.getElementById("objective-banner");
    toastBanner = document.getElementById("toast-banner");
    defenseSlot = document.getElementById("defense-stage-slot");
    notebookTitle = document.getElementById("notebook-title");
    notebookDate = document.getElementById("notebook-date");
    notebookBody = document.getElementById("notebook-body");
    stageTabs = Array.from(document.querySelectorAll(".stage-tab"));
    toastTimer = null;
    actions;
    constructor(actions) {
      this.actions = actions;
      this.btnStart.addEventListener("click", () => {
        sound.initAndUnlock().catch(() => {
        });
        sound.page();
        this.actions.onStartGame();
      });
      this.btnMute.addEventListener("click", () => {
        sound.initAndUnlock().catch(() => {
        });
        const muted = sound.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      for (const tab of this.stageTabs) {
        tab.addEventListener("click", () => {
          const stage = tab.dataset.stage;
          if (!stage) return;
          sound.page();
          this.actions.onSelectStage(stage);
        });
      }
    }
    showToast(msg) {
      this.toastBanner.textContent = msg;
      this.toastBanner.classList.add("visible");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.remove("visible");
      }, 2800);
    }
    render(state2) {
      if (state2.screen === "title") {
        this.titleOverlay.classList.remove("hidden");
        this.uiRoot.classList.add("hidden");
        return;
      }
      this.titleOverlay.classList.add("hidden");
      this.uiRoot.classList.remove("hidden");
      const proofsCount = (state2.proofJupiter ? 1 : 0) + (state2.proofPtolemaicFails ? 1 : 0) + (state2.proofCopernicanMatches ? 1 : 0);
      this.scorePill.textContent = `Proofs: ${proofsCount} / 3 \u2022 ${state2.score} pts`;
      this.btnMute.textContent = sound.isMuted() ? "Sound: Off" : "Sound: On";
      for (const tab of this.stageTabs) {
        const s = tab.dataset.stage;
        tab.classList.toggle("active", state2.stage === s);
        const isDone = s === "lens" && state2.lensComplete || s === "observe" && state2.jupiterComplete && state2.venusComplete || s === "models" && proofsCount === 3 || s === "defense" && state2.victory;
        tab.classList.toggle("done", isDone);
        const unlocked = s === "lens" || s === "observe" && state2.lensComplete || s === "models" && (state2.jupiterComplete || state2.venusComplete) || s === "defense" && proofsCount === 3;
        tab.disabled = !unlocked;
      }
      this.defenseSlot.innerHTML = "";
      if (state2.stage === "lens") {
        this.renderLensStage(state2);
      } else if (state2.stage === "observe") {
        this.renderObserveStage(state2);
      } else if (state2.stage === "models") {
        this.renderModelsStage(state2, proofsCount);
      } else if (state2.stage === "defense") {
        this.renderDefenseStage(state2);
      }
    }
    renderLensStage(state2) {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      this.objectiveBanner.innerHTML = state2.lensComplete ? "<strong>Lens Ready!</strong> Your 20\xD7 objective glass is spotless. Advance to the <strong>Night Sky Log</strong>." : `<strong>Workshop Goal:</strong> ${isTouch ? "Rub your finger" : "Click and drag"} across the glass lens disc to polish away scratches before nightfall.`;
      this.notebookTitle.textContent = "I. Lens Workshop";
      this.notebookDate.textContent = "Daytime \u2022 Padua";
      const clarity = Math.round(state2.lensClarity);
      const mag = (3 + clarity / 100 * 17).toFixed(1);
      this.notebookBody.innerHTML = `
      <div class="nb-section">
        <div class="nb-section-title"><span>Optical Clarity</span><span>${clarity}%</span></div>
        <div class="meter-track"><div class="meter-fill ${clarity >= 100 ? "crisp" : ""}" style="width:${clarity}%"></div></div>
        <div class="row-between">
          <span>Magnification: ${mag}\xD7</span>
          <span>${clarity >= 100 ? "\u2605 Crystal Clear" : "Grinding Glass..."}</span>
        </div>
      </div>
      <div class="nb-section">
        <div class="nb-section-title"><span>Natural Philosopher\u2019s Note</span></div>
        <p class="nb-copy">
          Ordinary spyglasses magnify barely 3\xD7. By hand-polishing our Venetian glass disc to 20\xD7 power, Jupiter\u2019s faint companions and Venus\u2019s hidden phases will come into crisp focus tonight.
        </p>
      </div>
      ${state2.lensComplete ? `<button id="nb-next-night" class="btn-primary btn-gold" type="button">Mount Lens & Observe Night Sky \u2192</button>` : ""}
    `;
      const nextBtn = document.getElementById("nb-next-night");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          sound.page();
          this.actions.onSelectStage("observe");
        });
      }
    }
    renderObserveStage(state2) {
      const airPct = Math.round((1 - state2.fogDensity) * 100);
      const airStatus = state2.isCrispAir ? "CRISP AIR \u2014 SKETCH NOW" : "CANAL FOG \u2014 WAIT";
      this.notebookTitle.textContent = "II. Night Sky Log";
      this.notebookDate.textContent = state2.skyTarget === "jupiter" ? JUPITER_NIGHTS[state2.jupiterNightIndex].date : VENUS_PHASES[state2.venusCycleIndex].date;
      if (state2.skyTarget === "jupiter") {
        const rem = state2.jupiterSketched[state2.jupiterNightIndex].filter((v) => !v).length;
        this.objectiveBanner.innerHTML = state2.jupiterComplete ? "<strong>Jupiter Complete!</strong> Switch target to <strong>Venus</strong> to record its phases." : state2.isCrispAir ? `<strong>Crisp Air Window!</strong> Click the <strong>${rem} glowing moon${rem === 1 ? "" : "s"}</strong> inside the eyepiece (or click below) to ink ${JUPITER_NIGHTS[state2.jupiterNightIndex].label}.` : "<strong>Canal Fog Rolling In:</strong> Wait for crisp air (or tap Wait for Clear Air) before sketching.";
      } else {
        const curPhase = VENUS_PHASES[state2.venusCycleIndex];
        this.objectiveBanner.innerHTML = state2.venusComplete ? "<strong>All Observations Logged!</strong> Open <strong>III. Orbital Models</strong> to test Ptolemy vs. Copernicus." : state2.isCrispAir ? `<strong>Crisp Air Window!</strong> Inspect Venus (${curPhase.date}) and stamp its matching phase in your notebook.` : "<strong>Canal Fog Rolling In:</strong> Wait for a calm pocket of crisp air to record Venus\u2019s phase.";
      }
      let targetHtml = "";
      if (state2.skyTarget === "jupiter") {
        const rows = JUPITER_NIGHTS.map((n, idx) => {
          const sketched = state2.jupiterSketched[idx];
          const done = sketched.every(Boolean);
          const active = idx === state2.jupiterNightIndex;
          const dots = n.moons.map((offset, mIdx) => {
            if (!sketched[mIdx]) return "";
            const leftPct = 50 + offset * 44;
            return `<span class="night-strip-moon" style="left:${leftPct}%"></span>`;
          }).join("");
          return `
          <div class="night-row ${active ? "active" : ""} ${done ? "proven" : ""}" data-night="${idx}">
            <span style="font-size:12px;font-weight:700;min-width:52px">${n.label}</span>
            <div class="night-strip">
              <span class="night-strip-jup"></span>
              ${dots}
            </div>
            <span style="font-size:12px;font-weight:700;min-width:28px;text-align:right">${done ? "\u2605" : `${sketched.filter(Boolean).length}/4`}</span>
          </div>
        `;
        }).join("");
        const curSketched = state2.jupiterSketched[state2.jupiterNightIndex];
        const nextMoonIdx = curSketched.findIndex((v) => !v);
        targetHtml = `
        <div class="nb-section">
          <div class="nb-section-title"><span>Jupiter\u2019s 4 Moons</span><span>${state2.jupiterSketched.filter((a) => a.every(Boolean)).length}/4 Nights</span></div>
          ${rows}
          ${!state2.jupiterComplete && nextMoonIdx >= 0 ? `<button id="nb-ink-moon" class="btn-secondary" style="width:100%;margin-top:4px" type="button">Ink Next Moon in Eyepiece (${nextMoonIdx + 1}/4)</button>` : `<p class="nb-copy" style="margin-top:4px;font-weight:700;color:#7a4e0c">\u2605 Finding: The 4 moons shift nightly around Jupiter\u2014not Earth!</p>`}
        </div>
      `;
      } else {
        const curPhase = VENUS_PHASES[state2.venusCycleIndex];
        const recordedCount = Object.values(state2.venusRecorded).filter(Boolean).length;
        const buttons = VENUS_PHASES.map((p) => {
          const rec = state2.venusRecorded[p.id];
          return `
          <button class="phase-btn ${rec ? "recorded" : ""}" data-phase="${p.id}" type="button">
            <span>${p.label}${rec ? " \u2713" : ""}</span>
          </button>
        `;
        }).join("");
        targetHtml = `
        <div class="nb-section">
          <div class="nb-section-title"><span>Phases of Venus</span><span>${recordedCount}/4 Logged</span></div>
          <p class="nb-copy" style="margin-bottom:6px">${state2.venusComplete ? "\u2605 Complete cycle logged: Crescent, Quarter, Gibbous, and Full!" : `Observing <strong>${curPhase.date}</strong>: Select the matching phase seen in the eyepiece.`}</p>
          <div class="phase-grid">${buttons}</div>
        </div>
      `;
      }
      const bothDone = state2.jupiterComplete && state2.venusComplete;
      this.notebookBody.innerHTML = `
      <div class="nb-section">
        <div class="nb-section-title"><span>Telescope Target</span></div>
        <div class="btn-group">
          <button id="tgt-jupiter" class="btn-secondary ${state2.skyTarget === "jupiter" ? "active" : ""}" type="button">Jupiter ${state2.jupiterComplete ? "\u2605" : ""}</button>
          <button id="tgt-venus" class="btn-secondary ${state2.skyTarget === "venus" ? "active" : ""}" type="button">Venus ${state2.venusComplete ? "\u2605" : ""}</button>
        </div>
      </div>

      <div class="nb-section">
        <div class="nb-section-title"><span>Atmospheric Seeing</span><span style="color:${state2.isCrispAir ? "#2a6e4c" : "#6c778a"}">${airStatus}</span></div>
        <div class="meter-track"><div class="meter-fill ${state2.isCrispAir ? "crisp" : "fog"}" style="width:${airPct}%"></div></div>
        ${!state2.isCrispAir ? `<button id="nb-wait-clear" class="btn-secondary" style="width:100%;margin-top:4px" type="button">Wait for Calm Air</button>` : ""}
      </div>

      ${targetHtml}

      ${bothDone ? `<button id="nb-goto-models" class="btn-primary btn-gold" type="button">Test Planetary Models \u2192</button>` : state2.jupiterComplete && state2.skyTarget === "jupiter" ? `<button id="nb-switch-venus" class="btn-primary" type="button">Aim Telescope at Venus \u2192</button>` : ""}
    `;
      document.getElementById("tgt-jupiter")?.addEventListener("click", () => {
        sound.brass();
        this.actions.onSelectSkyTarget("jupiter");
      });
      document.getElementById("tgt-venus")?.addEventListener("click", () => {
        sound.brass();
        this.actions.onSelectSkyTarget("venus");
      });
      document.getElementById("nb-wait-clear")?.addEventListener("click", () => {
        this.actions.onClearFog();
      });
      document.getElementById("nb-switch-venus")?.addEventListener("click", () => {
        sound.brass();
        this.actions.onSelectSkyTarget("venus");
      });
      document.getElementById("nb-goto-models")?.addEventListener("click", () => {
        sound.page();
        this.actions.onSelectStage("models");
      });
      this.notebookBody.querySelectorAll(".night-row").forEach((row) => {
        row.addEventListener("click", () => {
          const idx = Number(row.dataset.night);
          if (!Number.isNaN(idx)) {
            sound.brass();
            this.actions.onSelectJupiterNight(idx);
          }
        });
      });
      document.getElementById("nb-ink-moon")?.addEventListener("click", () => {
        const idx = state2.jupiterNightIndex;
        const nextMoon = state2.jupiterSketched[idx].findIndex((v) => !v);
        if (nextMoon >= 0) this.actions.onSketchJupiterMoon(idx, nextMoon);
      });
      this.notebookBody.querySelectorAll(".phase-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const phase = btn.dataset.phase;
          if (phase) this.actions.onSelectVenusPhaseAnswer(phase);
        });
      });
    }
    renderModelsStage(state2, proofsCount) {
      this.notebookTitle.textContent = "III. Orbital Models";
      this.notebookDate.textContent = "Empirical Test";
      const readout = this.actions.getModelReadout();
      const deg = Math.round(state2.orbitAngle * 180 / Math.PI);
      this.objectiveBanner.innerHTML = proofsCount === 3 ? "<strong>All 3 Empirical Proofs Sealed!</strong> Present your notebook in <strong>IV. Thesis Defense</strong>." : "<strong>Model Test:</strong> Run both the <strong>Ptolemaic</strong> and <strong>Copernican</strong> orbits to see which model physically reproduces Venus\u2019s Gibbous & Full phases!";
      const ptolTested = state2.ptolemaicObservedPhases.length > 0;
      const copHasGibbousOrFull = state2.copernicanObservedPhases.includes("gibbous") || state2.copernicanObservedPhases.includes("full");
      this.notebookBody.innerHTML = `
      <div class="nb-section">
        <div class="nb-section-title"><span>Select Planetary Model</span></div>
        <div class="btn-group">
          <button id="mdl-ptol" class="btn-secondary ${state2.activeModel === "ptolemaic" ? "active" : ""}" type="button">Ptolemaic (Geocentric)</button>
          <button id="mdl-cop" class="btn-secondary ${state2.activeModel === "copernican" ? "active" : ""}" type="button">Copernican (Heliocentric)</button>
        </div>
        <div class="row-between" style="margin-top:8px">
          <span id="orbit-deg-label">Venus Orbit: ${deg}\xB0</span>
          <span id="orbit-pred-label">Predicted: ${readout.phase} (${Math.round(readout.illumination * 100)}%)</span>
        </div>
        <input id="orbit-slider" class="brass-slider" type="range" min="0" max="360" value="${deg}">
        <div class="btn-group" style="margin-top:4px">
          <button id="mdl-play" class="btn-secondary" type="button">${state2.modelPlaying ? "Pause Orbit" : "Play Orbit"}</button>
          <button id="mdl-step" class="btn-secondary" type="button">Step +45\xB0</button>
        </div>
      </div>

      <div class="nb-section">
        <div class="nb-section-title"><span>Empirical Evidence Checklist</span><span>${proofsCount}/3</span></div>

        <div class="evidence-item ${state2.proofJupiter ? "proven" : ""}">
          <div class="evidence-check">${state2.proofJupiter ? "\u2605" : "1"}</div>
          <div style="flex:1">
            <strong>Jupiter\u2019s Moons:</strong> 4 moons orbit Jupiter across 4 nights.
            ${!state2.proofJupiter ? `<div style="margin-top:4px"><button id="btn-proof-jup" class="btn-secondary" style="width:100%" type="button" ${state2.jupiterComplete ? "" : "disabled"}>Seal Proof: Not All Bodies Orbit Earth</button></div>` : ""}
          </div>
        </div>

        <div class="evidence-item ${state2.proofPtolemaicFails ? "proven" : ""}">
          <div class="evidence-check">${state2.proofPtolemaicFails ? "\u2605" : "2"}</div>
          <div style="flex:1">
            <strong>Ptolemaic Test:</strong> Epicycle stays between Earth & Sun \u2014 produces Crescent/New only.
            ${!state2.proofPtolemaicFails ? `<div style="margin-top:4px"><button id="btn-proof-ptol" class="btn-secondary" style="width:100%" type="button" ${ptolTested ? "" : "disabled"}>Seal Proof: Ptolemaic Fails Gibbous/Full</button></div>` : ""}
          </div>
        </div>

        <div class="evidence-item ${state2.proofCopernicanMatches ? "proven" : ""}">
          <div class="evidence-check">${state2.proofCopernicanMatches ? "\u2605" : "3"}</div>
          <div style="flex:1">
            <strong>Copernican Test:</strong> Venus passes behind Sun \u2014 reproduces Gibbous & Full!
            ${!state2.proofCopernicanMatches ? `<div style="margin-top:4px"><button id="btn-proof-cop" class="btn-secondary" style="width:100%" type="button" ${copHasGibbousOrFull ? "" : "disabled"}>${copHasGibbousOrFull ? "Seal Proof: Copernican Matches Sky!" : "Run Copernican to Gibbous/Full"}</button></div>` : ""}
          </div>
        </div>
      </div>

      ${proofsCount === 3 ? `<button id="nb-goto-defense" class="btn-primary btn-gold" type="button">Defend Your Notebook \u2192</button>` : ""}
    `;
      document.getElementById("mdl-ptol")?.addEventListener("click", () => {
        sound.brass();
        this.actions.onSelectModel("ptolemaic");
      });
      document.getElementById("mdl-cop")?.addEventListener("click", () => {
        sound.brass();
        this.actions.onSelectModel("copernican");
      });
      document.getElementById("mdl-play")?.addEventListener("click", () => {
        sound.brass();
        this.actions.onToggleModelPlay();
      });
      document.getElementById("mdl-step")?.addEventListener("click", () => {
        sound.brass();
        this.actions.onStepOrbit();
      });
      const slider = document.getElementById("orbit-slider");
      if (slider) {
        slider.addEventListener("input", () => {
          const rad = Number(slider.value) * Math.PI / 180;
          this.actions.onSetOrbitAngle(rad);
        });
      }
      document.getElementById("btn-proof-jup")?.addEventListener("click", () => this.actions.onLogProof("jupiter"));
      document.getElementById("btn-proof-ptol")?.addEventListener("click", () => this.actions.onLogProof("ptolemaic"));
      document.getElementById("btn-proof-cop")?.addEventListener("click", () => this.actions.onLogProof("copernican"));
      document.getElementById("nb-goto-defense")?.addEventListener("click", () => {
        sound.page();
        this.actions.onSelectStage("defense");
      });
    }
    renderDefenseStage(state2) {
      this.notebookTitle.textContent = "IV. Thesis Defense";
      this.notebookDate.textContent = "University of Padua";
      this.notebookBody.innerHTML = `
      <div class="nb-section">
        <div class="nb-section-title"><span>Your Sealed Evidence</span><span>3/3 \u2605</span></div>
        <div class="evidence-item proven"><div class="evidence-check">\u2605</div><div><strong>Jupiter\u2019s 4 Moons:</strong> Orbit Jupiter nightly\u2014proving Earth is not the sole center of motion.</div></div>
        <div class="evidence-item proven"><div class="evidence-check">\u2605</div><div><strong>Ptolemaic Failure:</strong> Geocentric epicycle only yields Crescent & New Venus.</div></div>
        <div class="evidence-item proven"><div class="evidence-check">\u2605</div><div><strong>Copernican Match:</strong> Heliocentric orbit reproduces full Crescent \u2192 Full Venus phases.</div></div>
      </div>
    `;
      if (state2.victory) {
        this.objectiveBanner.innerHTML = "<strong>Empirical Triumph!</strong> Your Padua observations have overturned the ancient geocentric model.";
        this.defenseSlot.innerHTML = `
        <div class="defense-card">
          <div class="defense-speaker">
            <img class="victory-seal" src="assets/wax_seal.png" alt="Golden Astronomy Seal">
            <div>
              <div class="title-kicker">Starry Messenger Published \u2022 1610</div>
              <h2 style="margin:2px 0 6px;font-size:24px;color:var(--ink)">Heliocentric Model Proven!</h2>
              <p class="nb-copy">Your empirical sketches and orbital tests convinced fellow scholars across Europe. Score: <strong>${state2.score} pts</strong>.</p>
            </div>
          </div>
          <div class="nb-section" style="margin-bottom:12px">
            <div class="nb-section-title"><span>What You Proved</span></div>
            <p class="nb-copy">1. <strong>Empirical Method:</strong> Repeated telescopic observations beat ancient authority.<br>
            2. <strong>Jupiter\u2019s Moons:</strong> Celestial bodies can orbit centers other than Earth.<br>
            3. <strong>Phases of Venus:</strong> Observing Gibbous & Full Venus proves Venus orbits the Sun.</p>
          </div>
          <button id="btn-play-again" class="btn-primary btn-gold" type="button">Begin New Observatory Run</button>
        </div>
      `;
        document.getElementById("btn-play-again")?.addEventListener("click", () => {
          sound.page();
          this.actions.onRestart();
        });
        return;
      }
      const q = DEFENSE_QUESTIONS[Math.min(state2.defenseStep, DEFENSE_QUESTIONS.length - 1)];
      this.objectiveBanner.innerHTML = `<strong>Academic Debate (${state2.defenseStep + 1} / ${DEFENSE_QUESTIONS.length}):</strong> Present the right empirical evidence to refute the Aristotelian professor.`;
      const choicesHtml = q.options.map(
        (opt) => `<button class="defense-choice-btn" data-opt="${opt.id}" type="button">${opt.label}</button>`
      ).join("");
      this.defenseSlot.innerHTML = `
      <div class="defense-card">
        <div class="defense-speaker">
          <div class="speaker-avatar"><img src="assets/professor_portrait.png" alt="Aristotelian Professor"></div>
          <div>
            <div class="title-kicker">Skeptical Aristotelian Professor</div>
            <p class="nb-copy" style="font-style:italic;font-size:15px">${q.objection}</p>
          </div>
        </div>
        ${state2.defenseFeedback ? `<div class="nb-section" style="margin-bottom:8px;border-color:var(--crimson);background:rgba(143,45,36,0.08)"><p class="nb-copy" style="color:var(--crimson);font-weight:700">${state2.defenseFeedback}</p></div>` : ""}
        <div class="defense-choices">${choicesHtml}</div>
      </div>
    `;
      this.defenseSlot.querySelectorAll(".defense-choice-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const optId = btn.dataset.opt;
          if (optId) this.actions.onAnswerDefense(optId);
        });
      });
    }
  };

  // src/main.ts
  function createInitialState() {
    return {
      screen: "title",
      stage: "lens",
      score: 0,
      lensClarity: 0,
      lensComplete: false,
      skyTarget: "jupiter",
      jupiterNightIndex: 0,
      jupiterSketched: [
        [false, false, false, false],
        [false, false, false, false],
        [false, false, false, false],
        [false, false, false, false]
      ],
      jupiterComplete: false,
      venusCycleIndex: 0,
      venusRecorded: {
        crescent: false,
        quarter: false,
        gibbous: false,
        full: false
      },
      venusComplete: false,
      fogDensity: 0.05,
      isCrispAir: true,
      activeModel: "ptolemaic",
      modelPlaying: true,
      orbitAngle: 0.4,
      ptolemaicObservedPhases: [],
      copernicanObservedPhases: [],
      proofJupiter: false,
      proofPtolemaicFails: false,
      proofCopernicanMatches: false,
      defenseStep: 0,
      defenseFeedback: "",
      victory: false
    };
  }
  var state = createInitialState();
  var scene = new ObservatoryScene();
  var ui;
  function syncUI() {
    if (ui) ui.render(state);
    syncWindowHandle();
  }
  function syncWindowHandle() {
    const proofsCount = (state.proofJupiter ? 1 : 0) + (state.proofPtolemaicFails ? 1 : 0) + (state.proofCopernicanMatches ? 1 : 0);
    if (window.game) {
      window.game.state = {
        screen: state.screen,
        stage: state.stage,
        score: state.score,
        lives: 3,
        lensClarity: Math.round(state.lensClarity),
        proofsCount,
        victory: state.victory,
        player: {
          stage: state.stage,
          skyTarget: state.skyTarget,
          activeModel: state.activeModel
        }
      };
    }
  }
  ui = new NotebookUI({
    onStartGame: () => {
      state.screen = "playing";
      state.stage = "lens";
      scene.updateLayout();
      syncUI();
    },
    onSelectStage: (stage) => {
      state.stage = stage;
      scene.updateLayout();
      syncUI();
    },
    onSelectSkyTarget: (target) => {
      state.skyTarget = target;
      syncUI();
    },
    onSelectJupiterNight: (idx) => {
      state.jupiterNightIndex = import_phaser2.default.Math.Clamp(idx, 0, 3);
      syncUI();
    },
    onSketchJupiterMoon: (nightIdx, moonIdx) => {
      scene.sketchJupiterMoon(nightIdx, moonIdx);
    },
    onSelectVenusPhaseAnswer: (phase) => {
      if (!state.isCrispAir) {
        sound.error();
        ui.showToast("Canal fog blurs Venus \u2014 wait for crisp air!");
        return;
      }
      const targetPhase = VENUS_PHASES[state.venusCycleIndex];
      if (phase === targetPhase.id) {
        if (!state.venusRecorded[phase]) {
          state.venusRecorded[phase] = true;
          state.score += 60;
          sound.ink();
          scene.triggerGoldenPulse();
          const nextIdx = VENUS_PHASES.findIndex((p) => !state.venusRecorded[p.id]);
          if (nextIdx >= 0) {
            state.venusCycleIndex = nextIdx;
            ui.showToast(`${targetPhase.label} recorded! Observing ${VENUS_PHASES[nextIdx].date}.`);
          } else {
            state.venusComplete = true;
            state.score += 100;
            sound.discovery();
            ui.showToast("Full cycle of Venus logged! Ready for Orbital Models.");
          }
        }
      } else {
        sound.error();
        ui.showToast(`Look closely at the lit portion of Venus \u2014 that is not ${phase}!`);
      }
      syncUI();
    },
    onClearFog: () => {
      scene.clearCanalFogNow();
    },
    onSelectModel: (model) => {
      state.activeModel = model;
      state.orbitAngle = model === "ptolemaic" ? 0.5 : 0.25;
      state.modelPlaying = true;
      syncUI();
    },
    onToggleModelPlay: () => {
      state.modelPlaying = !state.modelPlaying;
      syncUI();
    },
    onStepOrbit: () => {
      state.modelPlaying = false;
      state.orbitAngle = (state.orbitAngle + Math.PI / 4) % (Math.PI * 2);
      scene.stepSimulation(0.016);
      syncUI();
    },
    onSetOrbitAngle: (angleRad) => {
      state.modelPlaying = false;
      state.orbitAngle = angleRad;
      scene.stepSimulation(0.016);
      syncUI();
    },
    onLogProof: (proof) => {
      if (proof === "jupiter" && !state.proofJupiter) {
        state.proofJupiter = true;
        state.score += 120;
        sound.discovery();
        scene.triggerGoldenPulse();
        ui.showToast("Proof I sealed in golden ink: Jupiter carries its own moons!");
      } else if (proof === "ptolemaic" && !state.proofPtolemaicFails) {
        state.proofPtolemaicFails = true;
        state.score += 120;
        sound.discovery();
        scene.triggerGoldenPulse();
        ui.showToast("Proof II sealed: Ptolemaic epicycle cannot produce Gibbous or Full Venus!");
      } else if (proof === "copernican" && !state.proofCopernicanMatches) {
        state.proofCopernicanMatches = true;
        state.score += 150;
        sound.discovery();
        scene.triggerGoldenPulse();
        ui.showToast("Proof III sealed: Copernican heliocentric orbit matches every phase!");
      }
      syncUI();
    },
    onAnswerDefense: (optionId) => {
      const q = DEFENSE_QUESTIONS[state.defenseStep];
      if (!q) return;
      const chosen = q.options.find((o) => o.id === optionId);
      if (!chosen) return;
      if (chosen.correct) {
        state.defenseFeedback = "";
        state.score += 150;
        sound.discovery();
        scene.triggerGoldenPulse();
        ui.showToast(chosen.feedback);
        state.defenseStep += 1;
        if (state.defenseStep >= DEFENSE_QUESTIONS.length) {
          state.victory = true;
          state.screen = "gameover";
        }
      } else {
        sound.error();
        state.defenseFeedback = chosen.feedback;
      }
      syncUI();
    },
    onRestart: () => {
      state = createInitialState();
      state.screen = "playing";
      scene.bindCallbacks(state, syncUI, (msg) => ui.showToast(msg));
      scene.initScratches();
      scene.updateLayout();
      syncUI();
    },
    getModelReadout: () => {
      const p = scene.currentModelPhase;
      return {
        phase: p.charAt(0).toUpperCase() + p.slice(1),
        illumination: scene.currentModelIllum
      };
    }
  });
  scene.bindCallbacks(state, syncUI, (msg) => ui.showToast(msg));
  var config = {
    type: import_phaser2.default.AUTO,
    parent: "game-container",
    backgroundColor: "#070b17",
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
  var phaserGame = new import_phaser2.default.Game(config);
  phaserGame.events.once("ready", () => {
    phaserGame.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
  });
  window.game = {
    state: {
      screen: "title",
      stage: "lens",
      score: 0,
      lives: 3,
      lensClarity: 0,
      proofsCount: 0,
      victory: false,
      player: { stage: "lens", skyTarget: "jupiter", activeModel: "ptolemaic" }
    },
    sim(seconds) {
      const steps = Math.max(1, Math.ceil(seconds / 0.05));
      const dt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        scene.stepSimulation(dt);
      }
      syncUI();
    },
    pause() {
      phaserGame.loop.sleep();
    },
    resume() {
      phaserGame.loop.wake();
    },
    setStage(stage) {
      state.screen = "playing";
      state.stage = stage;
      scene.updateLayout();
      syncUI();
    },
    completeLens() {
      state.lensClarity = 100;
      state.lensComplete = true;
      state.score = Math.max(state.score, 150);
      syncUI();
    },
    completeObservations() {
      state.lensClarity = 100;
      state.lensComplete = true;
      state.jupiterSketched = [
        [true, true, true, true],
        [true, true, true, true],
        [true, true, true, true],
        [true, true, true, true]
      ];
      state.jupiterComplete = true;
      state.venusRecorded = { crescent: true, quarter: true, gibbous: true, full: true };
      state.venusComplete = true;
      syncUI();
    },
    completeModels() {
      state.proofJupiter = true;
      state.proofPtolemaicFails = true;
      state.proofCopernicanMatches = true;
      syncUI();
    }
  };
  document.fonts.ready.then(() => {
    syncUI();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLW9DN1dOZi9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9kYXRhLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9PYnNlcnZhdG9yeVNjZW5lLnRzIiwgIi4uL3NyYy91aS50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBERUZFTlNFX1FVRVNUSU9OUywgVkVOVVNfUEhBU0VTIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBPYnNlcnZhdG9yeVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvT2JzZXJ2YXRvcnlTY2VuZSc7XG5pbXBvcnQgeyBMYWJTdGF0ZSwgTW9kZWxUeXBlLCBTa3lUYXJnZXQsIFN0YWdlSWQsIFZlbnVzUGhhc2VJZCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgTm90ZWJvb2tVSSB9IGZyb20gJy4vdWknO1xuXG5mdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGUoKTogTGFiU3RhdGUge1xuICByZXR1cm4ge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBzdGFnZTogJ2xlbnMnLFxuICAgIHNjb3JlOiAwLFxuICAgIGxlbnNDbGFyaXR5OiAwLFxuICAgIGxlbnNDb21wbGV0ZTogZmFsc2UsXG4gICAgc2t5VGFyZ2V0OiAnanVwaXRlcicsXG4gICAganVwaXRlck5pZ2h0SW5kZXg6IDAsXG4gICAganVwaXRlclNrZXRjaGVkOiBbXG4gICAgICBbZmFsc2UsIGZhbHNlLCBmYWxzZSwgZmFsc2VdLFxuICAgICAgW2ZhbHNlLCBmYWxzZSwgZmFsc2UsIGZhbHNlXSxcbiAgICAgIFtmYWxzZSwgZmFsc2UsIGZhbHNlLCBmYWxzZV0sXG4gICAgICBbZmFsc2UsIGZhbHNlLCBmYWxzZSwgZmFsc2VdXG4gICAgXSxcbiAgICBqdXBpdGVyQ29tcGxldGU6IGZhbHNlLFxuICAgIHZlbnVzQ3ljbGVJbmRleDogMCxcbiAgICB2ZW51c1JlY29yZGVkOiB7XG4gICAgICBjcmVzY2VudDogZmFsc2UsXG4gICAgICBxdWFydGVyOiBmYWxzZSxcbiAgICAgIGdpYmJvdXM6IGZhbHNlLFxuICAgICAgZnVsbDogZmFsc2VcbiAgICB9LFxuICAgIHZlbnVzQ29tcGxldGU6IGZhbHNlLFxuICAgIGZvZ0RlbnNpdHk6IDAuMDUsXG4gICAgaXNDcmlzcEFpcjogdHJ1ZSxcbiAgICBhY3RpdmVNb2RlbDogJ3B0b2xlbWFpYycsXG4gICAgbW9kZWxQbGF5aW5nOiB0cnVlLFxuICAgIG9yYml0QW5nbGU6IDAuNCxcbiAgICBwdG9sZW1haWNPYnNlcnZlZFBoYXNlczogW10sXG4gICAgY29wZXJuaWNhbk9ic2VydmVkUGhhc2VzOiBbXSxcbiAgICBwcm9vZkp1cGl0ZXI6IGZhbHNlLFxuICAgIHByb29mUHRvbGVtYWljRmFpbHM6IGZhbHNlLFxuICAgIHByb29mQ29wZXJuaWNhbk1hdGNoZXM6IGZhbHNlLFxuICAgIGRlZmVuc2VTdGVwOiAwLFxuICAgIGRlZmVuc2VGZWVkYmFjazogJycsXG4gICAgdmljdG9yeTogZmFsc2VcbiAgfTtcbn1cblxubGV0IHN0YXRlOiBMYWJTdGF0ZSA9IGNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuY29uc3Qgc2NlbmUgPSBuZXcgT2JzZXJ2YXRvcnlTY2VuZSgpO1xubGV0IHVpOiBOb3RlYm9va1VJO1xuXG5mdW5jdGlvbiBzeW5jVUkoKTogdm9pZCB7XG4gIGlmICh1aSkgdWkucmVuZGVyKHN0YXRlKTtcbiAgc3luY1dpbmRvd0hhbmRsZSgpO1xufVxuXG5mdW5jdGlvbiBzeW5jV2luZG93SGFuZGxlKCk6IHZvaWQge1xuICBjb25zdCBwcm9vZnNDb3VudCA9XG4gICAgKHN0YXRlLnByb29mSnVwaXRlciA/IDEgOiAwKSArXG4gICAgKHN0YXRlLnByb29mUHRvbGVtYWljRmFpbHMgPyAxIDogMCkgK1xuICAgIChzdGF0ZS5wcm9vZkNvcGVybmljYW5NYXRjaGVzID8gMSA6IDApO1xuXG4gIGlmICh3aW5kb3cuZ2FtZSkge1xuICAgIHdpbmRvdy5nYW1lLnN0YXRlID0ge1xuICAgICAgc2NyZWVuOiBzdGF0ZS5zY3JlZW4sXG4gICAgICBzdGFnZTogc3RhdGUuc3RhZ2UsXG4gICAgICBzY29yZTogc3RhdGUuc2NvcmUsXG4gICAgICBsaXZlczogMyxcbiAgICAgIGxlbnNDbGFyaXR5OiBNYXRoLnJvdW5kKHN0YXRlLmxlbnNDbGFyaXR5KSxcbiAgICAgIHByb29mc0NvdW50LFxuICAgICAgdmljdG9yeTogc3RhdGUudmljdG9yeSxcbiAgICAgIHBsYXllcjoge1xuICAgICAgICBzdGFnZTogc3RhdGUuc3RhZ2UsXG4gICAgICAgIHNreVRhcmdldDogc3RhdGUuc2t5VGFyZ2V0LFxuICAgICAgICBhY3RpdmVNb2RlbDogc3RhdGUuYWN0aXZlTW9kZWxcbiAgICAgIH1cbiAgICB9O1xuICB9XG59XG5cbnVpID0gbmV3IE5vdGVib29rVUkoe1xuICBvblN0YXJ0R2FtZTogKCkgPT4ge1xuICAgIHN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICBzdGF0ZS5zdGFnZSA9ICdsZW5zJztcbiAgICBzY2VuZS51cGRhdGVMYXlvdXQoKTtcbiAgICBzeW5jVUkoKTtcbiAgfSxcblxuICBvblNlbGVjdFN0YWdlOiAoc3RhZ2U6IFN0YWdlSWQpID0+IHtcbiAgICBzdGF0ZS5zdGFnZSA9IHN0YWdlO1xuICAgIHNjZW5lLnVwZGF0ZUxheW91dCgpO1xuICAgIHN5bmNVSSgpO1xuICB9LFxuXG4gIG9uU2VsZWN0U2t5VGFyZ2V0OiAodGFyZ2V0OiBTa3lUYXJnZXQpID0+IHtcbiAgICBzdGF0ZS5za3lUYXJnZXQgPSB0YXJnZXQ7XG4gICAgc3luY1VJKCk7XG4gIH0sXG5cbiAgb25TZWxlY3RKdXBpdGVyTmlnaHQ6IChpZHg6IG51bWJlcikgPT4ge1xuICAgIHN0YXRlLmp1cGl0ZXJOaWdodEluZGV4ID0gUGhhc2VyLk1hdGguQ2xhbXAoaWR4LCAwLCAzKTtcbiAgICBzeW5jVUkoKTtcbiAgfSxcblxuICBvblNrZXRjaEp1cGl0ZXJNb29uOiAobmlnaHRJZHg6IG51bWJlciwgbW9vbklkeDogbnVtYmVyKSA9PiB7XG4gICAgc2NlbmUuc2tldGNoSnVwaXRlck1vb24obmlnaHRJZHgsIG1vb25JZHgpO1xuICB9LFxuXG4gIG9uU2VsZWN0VmVudXNQaGFzZUFuc3dlcjogKHBoYXNlOiBWZW51c1BoYXNlSWQpID0+IHtcbiAgICBpZiAoIXN0YXRlLmlzQ3Jpc3BBaXIpIHtcbiAgICAgIHNvdW5kLmVycm9yKCk7XG4gICAgICB1aS5zaG93VG9hc3QoJ0NhbmFsIGZvZyBibHVycyBWZW51cyBcdTIwMTQgd2FpdCBmb3IgY3Jpc3AgYWlyIScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCB0YXJnZXRQaGFzZSA9IFZFTlVTX1BIQVNFU1tzdGF0ZS52ZW51c0N5Y2xlSW5kZXhdO1xuICAgIGlmIChwaGFzZSA9PT0gdGFyZ2V0UGhhc2UuaWQpIHtcbiAgICAgIGlmICghc3RhdGUudmVudXNSZWNvcmRlZFtwaGFzZV0pIHtcbiAgICAgICAgc3RhdGUudmVudXNSZWNvcmRlZFtwaGFzZV0gPSB0cnVlO1xuICAgICAgICBzdGF0ZS5zY29yZSArPSA2MDtcbiAgICAgICAgc291bmQuaW5rKCk7XG4gICAgICAgIHNjZW5lLnRyaWdnZXJHb2xkZW5QdWxzZSgpO1xuXG4gICAgICAgIGNvbnN0IG5leHRJZHggPSBWRU5VU19QSEFTRVMuZmluZEluZGV4KChwKSA9PiAhc3RhdGUudmVudXNSZWNvcmRlZFtwLmlkXSk7XG4gICAgICAgIGlmIChuZXh0SWR4ID49IDApIHtcbiAgICAgICAgICBzdGF0ZS52ZW51c0N5Y2xlSW5kZXggPSBuZXh0SWR4O1xuICAgICAgICAgIHVpLnNob3dUb2FzdChgJHt0YXJnZXRQaGFzZS5sYWJlbH0gcmVjb3JkZWQhIE9ic2VydmluZyAke1ZFTlVTX1BIQVNFU1tuZXh0SWR4XS5kYXRlfS5gKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzdGF0ZS52ZW51c0NvbXBsZXRlID0gdHJ1ZTtcbiAgICAgICAgICBzdGF0ZS5zY29yZSArPSAxMDA7XG4gICAgICAgICAgc291bmQuZGlzY292ZXJ5KCk7XG4gICAgICAgICAgdWkuc2hvd1RvYXN0KCdGdWxsIGN5Y2xlIG9mIFZlbnVzIGxvZ2dlZCEgUmVhZHkgZm9yIE9yYml0YWwgTW9kZWxzLicpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHNvdW5kLmVycm9yKCk7XG4gICAgICB1aS5zaG93VG9hc3QoYExvb2sgY2xvc2VseSBhdCB0aGUgbGl0IHBvcnRpb24gb2YgVmVudXMgXHUyMDE0IHRoYXQgaXMgbm90ICR7cGhhc2V9IWApO1xuICAgIH1cbiAgICBzeW5jVUkoKTtcbiAgfSxcblxuICBvbkNsZWFyRm9nOiAoKSA9PiB7XG4gICAgc2NlbmUuY2xlYXJDYW5hbEZvZ05vdygpO1xuICB9LFxuXG4gIG9uU2VsZWN0TW9kZWw6IChtb2RlbDogTW9kZWxUeXBlKSA9PiB7XG4gICAgc3RhdGUuYWN0aXZlTW9kZWwgPSBtb2RlbDtcbiAgICBzdGF0ZS5vcmJpdEFuZ2xlID0gbW9kZWwgPT09ICdwdG9sZW1haWMnID8gMC41IDogMC4yNTtcbiAgICBzdGF0ZS5tb2RlbFBsYXlpbmcgPSB0cnVlO1xuICAgIHN5bmNVSSgpO1xuICB9LFxuXG4gIG9uVG9nZ2xlTW9kZWxQbGF5OiAoKSA9PiB7XG4gICAgc3RhdGUubW9kZWxQbGF5aW5nID0gIXN0YXRlLm1vZGVsUGxheWluZztcbiAgICBzeW5jVUkoKTtcbiAgfSxcblxuICBvblN0ZXBPcmJpdDogKCkgPT4ge1xuICAgIHN0YXRlLm1vZGVsUGxheWluZyA9IGZhbHNlO1xuICAgIHN0YXRlLm9yYml0QW5nbGUgPSAoc3RhdGUub3JiaXRBbmdsZSArIE1hdGguUEkgLyA0KSAlIChNYXRoLlBJICogMik7XG4gICAgc2NlbmUuc3RlcFNpbXVsYXRpb24oMC4wMTYpO1xuICAgIHN5bmNVSSgpO1xuICB9LFxuXG4gIG9uU2V0T3JiaXRBbmdsZTogKGFuZ2xlUmFkOiBudW1iZXIpID0+IHtcbiAgICBzdGF0ZS5tb2RlbFBsYXlpbmcgPSBmYWxzZTtcbiAgICBzdGF0ZS5vcmJpdEFuZ2xlID0gYW5nbGVSYWQ7XG4gICAgc2NlbmUuc3RlcFNpbXVsYXRpb24oMC4wMTYpO1xuICAgIHN5bmNVSSgpO1xuICB9LFxuXG4gIG9uTG9nUHJvb2Y6IChwcm9vZikgPT4ge1xuICAgIGlmIChwcm9vZiA9PT0gJ2p1cGl0ZXInICYmICFzdGF0ZS5wcm9vZkp1cGl0ZXIpIHtcbiAgICAgIHN0YXRlLnByb29mSnVwaXRlciA9IHRydWU7XG4gICAgICBzdGF0ZS5zY29yZSArPSAxMjA7XG4gICAgICBzb3VuZC5kaXNjb3ZlcnkoKTtcbiAgICAgIHNjZW5lLnRyaWdnZXJHb2xkZW5QdWxzZSgpO1xuICAgICAgdWkuc2hvd1RvYXN0KCdQcm9vZiBJIHNlYWxlZCBpbiBnb2xkZW4gaW5rOiBKdXBpdGVyIGNhcnJpZXMgaXRzIG93biBtb29ucyEnKTtcbiAgICB9IGVsc2UgaWYgKHByb29mID09PSAncHRvbGVtYWljJyAmJiAhc3RhdGUucHJvb2ZQdG9sZW1haWNGYWlscykge1xuICAgICAgc3RhdGUucHJvb2ZQdG9sZW1haWNGYWlscyA9IHRydWU7XG4gICAgICBzdGF0ZS5zY29yZSArPSAxMjA7XG4gICAgICBzb3VuZC5kaXNjb3ZlcnkoKTtcbiAgICAgIHNjZW5lLnRyaWdnZXJHb2xkZW5QdWxzZSgpO1xuICAgICAgdWkuc2hvd1RvYXN0KCdQcm9vZiBJSSBzZWFsZWQ6IFB0b2xlbWFpYyBlcGljeWNsZSBjYW5ub3QgcHJvZHVjZSBHaWJib3VzIG9yIEZ1bGwgVmVudXMhJyk7XG4gICAgfSBlbHNlIGlmIChwcm9vZiA9PT0gJ2NvcGVybmljYW4nICYmICFzdGF0ZS5wcm9vZkNvcGVybmljYW5NYXRjaGVzKSB7XG4gICAgICBzdGF0ZS5wcm9vZkNvcGVybmljYW5NYXRjaGVzID0gdHJ1ZTtcbiAgICAgIHN0YXRlLnNjb3JlICs9IDE1MDtcbiAgICAgIHNvdW5kLmRpc2NvdmVyeSgpO1xuICAgICAgc2NlbmUudHJpZ2dlckdvbGRlblB1bHNlKCk7XG4gICAgICB1aS5zaG93VG9hc3QoJ1Byb29mIElJSSBzZWFsZWQ6IENvcGVybmljYW4gaGVsaW9jZW50cmljIG9yYml0IG1hdGNoZXMgZXZlcnkgcGhhc2UhJyk7XG4gICAgfVxuICAgIHN5bmNVSSgpO1xuICB9LFxuXG4gIG9uQW5zd2VyRGVmZW5zZTogKG9wdGlvbklkOiBzdHJpbmcpID0+IHtcbiAgICBjb25zdCBxID0gREVGRU5TRV9RVUVTVElPTlNbc3RhdGUuZGVmZW5zZVN0ZXBdO1xuICAgIGlmICghcSkgcmV0dXJuO1xuICAgIGNvbnN0IGNob3NlbiA9IHEub3B0aW9ucy5maW5kKChvKSA9PiBvLmlkID09PSBvcHRpb25JZCk7XG4gICAgaWYgKCFjaG9zZW4pIHJldHVybjtcblxuICAgIGlmIChjaG9zZW4uY29ycmVjdCkge1xuICAgICAgc3RhdGUuZGVmZW5zZUZlZWRiYWNrID0gJyc7XG4gICAgICBzdGF0ZS5zY29yZSArPSAxNTA7XG4gICAgICBzb3VuZC5kaXNjb3ZlcnkoKTtcbiAgICAgIHNjZW5lLnRyaWdnZXJHb2xkZW5QdWxzZSgpO1xuICAgICAgdWkuc2hvd1RvYXN0KGNob3Nlbi5mZWVkYmFjayk7XG4gICAgICBzdGF0ZS5kZWZlbnNlU3RlcCArPSAxO1xuICAgICAgaWYgKHN0YXRlLmRlZmVuc2VTdGVwID49IERFRkVOU0VfUVVFU1RJT05TLmxlbmd0aCkge1xuICAgICAgICBzdGF0ZS52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgc291bmQuZXJyb3IoKTtcbiAgICAgIHN0YXRlLmRlZmVuc2VGZWVkYmFjayA9IGNob3Nlbi5mZWVkYmFjaztcbiAgICB9XG4gICAgc3luY1VJKCk7XG4gIH0sXG5cbiAgb25SZXN0YXJ0OiAoKSA9PiB7XG4gICAgc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgICBzdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgc2NlbmUuYmluZENhbGxiYWNrcyhzdGF0ZSwgc3luY1VJLCAobXNnKSA9PiB1aS5zaG93VG9hc3QobXNnKSk7XG4gICAgc2NlbmUuaW5pdFNjcmF0Y2hlcygpO1xuICAgIHNjZW5lLnVwZGF0ZUxheW91dCgpO1xuICAgIHN5bmNVSSgpO1xuICB9LFxuXG4gIGdldE1vZGVsUmVhZG91dDogKCkgPT4ge1xuICAgIGNvbnN0IHAgPSBzY2VuZS5jdXJyZW50TW9kZWxQaGFzZTtcbiAgICByZXR1cm4ge1xuICAgICAgcGhhc2U6IHAuY2hhckF0KDApLnRvVXBwZXJDYXNlKCkgKyBwLnNsaWNlKDEpLFxuICAgICAgaWxsdW1pbmF0aW9uOiBzY2VuZS5jdXJyZW50TW9kZWxJbGx1bVxuICAgIH07XG4gIH1cbn0pO1xuXG5zY2VuZS5iaW5kQ2FsbGJhY2tzKHN0YXRlLCBzeW5jVUksIChtc2cpID0+IHVpLnNob3dUb2FzdChtc2cpKTtcblxuY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICBiYWNrZ3JvdW5kQ29sb3I6ICcjMDcwYjE3JyxcbiAgc2NhbGU6IHtcbiAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodFxuICB9LFxuICByZW5kZXI6IHtcbiAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInXG4gIH0sXG4gIHNjZW5lOiBbc2NlbmVdXG59O1xuXG5jb25zdCBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG5cbi8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxucGhhc2VyR2FtZS5ldmVudHMub25jZSgncmVhZHknLCAoKSA9PiB7XG4gIHBoYXNlckdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xufSk7XG5cbi8vIEV4cG9zZSB0eXBlZCB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGRldGVybWluaXN0aWMgcGxheXRlc3RpbmdcbndpbmRvdy5nYW1lID0ge1xuICBzdGF0ZToge1xuICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICBzdGFnZTogJ2xlbnMnLFxuICAgIHNjb3JlOiAwLFxuICAgIGxpdmVzOiAzLFxuICAgIGxlbnNDbGFyaXR5OiAwLFxuICAgIHByb29mc0NvdW50OiAwLFxuICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgIHBsYXllcjogeyBzdGFnZTogJ2xlbnMnLCBza3lUYXJnZXQ6ICdqdXBpdGVyJywgYWN0aXZlTW9kZWw6ICdwdG9sZW1haWMnIH1cbiAgfSxcbiAgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5jZWlsKHNlY29uZHMgLyAwLjA1KSk7XG4gICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICBzY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgfVxuICAgIHN5bmNVSSgpO1xuICB9LFxuICBwYXVzZSgpOiB2b2lkIHtcbiAgICBwaGFzZXJHYW1lLmxvb3Auc2xlZXAoKTtcbiAgfSxcbiAgcmVzdW1lKCk6IHZvaWQge1xuICAgIHBoYXNlckdhbWUubG9vcC53YWtlKCk7XG4gIH0sXG4gIHNldFN0YWdlKHN0YWdlOiBTdGFnZUlkKTogdm9pZCB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHN0YXRlLnN0YWdlID0gc3RhZ2U7XG4gICAgc2NlbmUudXBkYXRlTGF5b3V0KCk7XG4gICAgc3luY1VJKCk7XG4gIH0sXG4gIGNvbXBsZXRlTGVucygpOiB2b2lkIHtcbiAgICBzdGF0ZS5sZW5zQ2xhcml0eSA9IDEwMDtcbiAgICBzdGF0ZS5sZW5zQ29tcGxldGUgPSB0cnVlO1xuICAgIHN0YXRlLnNjb3JlID0gTWF0aC5tYXgoc3RhdGUuc2NvcmUsIDE1MCk7XG4gICAgc3luY1VJKCk7XG4gIH0sXG4gIGNvbXBsZXRlT2JzZXJ2YXRpb25zKCk6IHZvaWQge1xuICAgIHN0YXRlLmxlbnNDbGFyaXR5ID0gMTAwO1xuICAgIHN0YXRlLmxlbnNDb21wbGV0ZSA9IHRydWU7XG4gICAgc3RhdGUuanVwaXRlclNrZXRjaGVkID0gW1xuICAgICAgW3RydWUsIHRydWUsIHRydWUsIHRydWVdLFxuICAgICAgW3RydWUsIHRydWUsIHRydWUsIHRydWVdLFxuICAgICAgW3RydWUsIHRydWUsIHRydWUsIHRydWVdLFxuICAgICAgW3RydWUsIHRydWUsIHRydWUsIHRydWVdXG4gICAgXTtcbiAgICBzdGF0ZS5qdXBpdGVyQ29tcGxldGUgPSB0cnVlO1xuICAgIHN0YXRlLnZlbnVzUmVjb3JkZWQgPSB7IGNyZXNjZW50OiB0cnVlLCBxdWFydGVyOiB0cnVlLCBnaWJib3VzOiB0cnVlLCBmdWxsOiB0cnVlIH07XG4gICAgc3RhdGUudmVudXNDb21wbGV0ZSA9IHRydWU7XG4gICAgc3luY1VJKCk7XG4gIH0sXG4gIGNvbXBsZXRlTW9kZWxzKCk6IHZvaWQge1xuICAgIHN0YXRlLnByb29mSnVwaXRlciA9IHRydWU7XG4gICAgc3RhdGUucHJvb2ZQdG9sZW1haWNGYWlscyA9IHRydWU7XG4gICAgc3RhdGUucHJvb2ZDb3Blcm5pY2FuTWF0Y2hlcyA9IHRydWU7XG4gICAgc3luY1VJKCk7XG4gIH1cbn07XG5cbi8vIFdhaXQgZm9yIFNwZWN0cmFsIG9mZmxpbmUgZm9udHMgdGhlbiByZW5kZXIgaW5pdGlhbCBVSVxuZG9jdW1lbnQuZm9udHMucmVhZHkudGhlbigoKSA9PiB7XG4gIHN5bmNVSSgpO1xufSk7XG4iLCAiaW1wb3J0IHsgRGVmZW5zZVF1ZXN0aW9uLCBKdXBpdGVyTmlnaHREYXRhLCBWZW51c1BoYXNlRGF0YSB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgSlVQSVRFUl9OSUdIVFM6IEp1cGl0ZXJOaWdodERhdGFbXSA9IFtcbiAge1xuICAgIGlkOiAwLFxuICAgIGxhYmVsOiAnTmlnaHQgSScsXG4gICAgZGF0ZTogJ0phbiA3LCAxNjEwJyxcbiAgICBtb29uczogWy0wLjQ2LCAwLjI4LCAwLjU2LCAwLjgwXSxcbiAgICBub3RlOiAnT25lIGNvbXBhbmlvbiB3ZXN0IG9mIEp1cGl0ZXIsIHRocmVlIGFsaWduZWQgdG8gdGhlIGVhc3QuJ1xuICB9LFxuICB7XG4gICAgaWQ6IDEsXG4gICAgbGFiZWw6ICdOaWdodCBJSScsXG4gICAgZGF0ZTogJ0phbiA4LCAxNjEwJyxcbiAgICBtb29uczogWy0wLjc2LCAtMC40NCwgLTAuMjQsIDAuNDJdLFxuICAgIG5vdGU6ICdUaHJlZSBjb21wYW5pb25zIGhhdmUgc3d1bmcgdG8gdGhlIHdlc3Q7IG9uZSByZW1haW5zIGVhc3QuJ1xuICB9LFxuICB7XG4gICAgaWQ6IDIsXG4gICAgbGFiZWw6ICdOaWdodCBJSUknLFxuICAgIGRhdGU6ICdKYW4gMTAsIDE2MTAnLFxuICAgIG1vb25zOiBbLTAuNjIsIC0wLjMwLCAwLjM0LCAwLjcyXSxcbiAgICBub3RlOiAnQmFsYW5jZWQgcGFpciBvbiBlaXRoZXIgc2lkZVx1MjAxNGNsZWFybHkgY2FycmllZCBhbG9uZyB3aXRoIEp1cGl0ZXIuJ1xuICB9LFxuICB7XG4gICAgaWQ6IDMsXG4gICAgbGFiZWw6ICdOaWdodCBJVicsXG4gICAgZGF0ZTogJ0phbiAxMSwgMTYxMCcsXG4gICAgbW9vbnM6IFstMC44MiwgLTAuNTgsIC0wLjM2LCAtMC4xOF0sXG4gICAgbm90ZTogJ0FsbCBmb3VyIG1vb25zIGdhdGhlcmVkIHdlc3Qgb2YgSnVwaXRlciBpbiBhIHN0cmFpZ2h0IG9yYml0YWwgcGxhbmUhJ1xuICB9XG5dO1xuXG5leHBvcnQgY29uc3QgVkVOVVNfUEhBU0VTOiBWZW51c1BoYXNlRGF0YVtdID0gW1xuICB7XG4gICAgaWQ6ICdjcmVzY2VudCcsXG4gICAgbGFiZWw6ICdDcmVzY2VudCcsXG4gICAgZGF0ZTogJ09jdCAxNjEwJyxcbiAgICBpbGx1bWluYXRpb246IDAuMjIsXG4gICAgYXBwYXJlbnRSYWRpdXM6IDQ4LFxuICAgIGhpbnQ6ICdUaGluIGJyaWdodCBzaWNrbGVcdTIwMTRWZW51cyBpcyBuZWFyIEVhcnRoIGFuZCBhcHBlYXJzIHZlcnkgbGFyZ2UuJ1xuICB9LFxuICB7XG4gICAgaWQ6ICdxdWFydGVyJyxcbiAgICBsYWJlbDogJ1F1YXJ0ZXInLFxuICAgIGRhdGU6ICdOb3YgMTYxMCcsXG4gICAgaWxsdW1pbmF0aW9uOiAwLjUwLFxuICAgIGFwcGFyZW50UmFkaXVzOiAzNCxcbiAgICBoaW50OiAnSGFsZi1saXQgZGlzY1x1MjAxNFZlbnVzIHNpdHMgYXQgZ3JlYXRlc3QgYW5nbGUgZnJvbSB0aGUgU3VuLidcbiAgfSxcbiAge1xuICAgIGlkOiAnZ2liYm91cycsXG4gICAgbGFiZWw6ICdHaWJib3VzJyxcbiAgICBkYXRlOiAnRGVjIDE2MTAnLFxuICAgIGlsbHVtaW5hdGlvbjogMC43OCxcbiAgICBhcHBhcmVudFJhZGl1czogMjQsXG4gICAgaGludDogJ01vcmUgdGhhbiBoYWxmIGxpdCBhbmQgbm90aWNlYWJseSBzbWFsbGVyXHUyMDE0bW92aW5nIGJlaGluZCB0aGUgU3VuISdcbiAgfSxcbiAge1xuICAgIGlkOiAnZnVsbCcsXG4gICAgbGFiZWw6ICdGdWxsJyxcbiAgICBkYXRlOiAnSmFuIDE2MTEnLFxuICAgIGlsbHVtaW5hdGlvbjogMC45NixcbiAgICBhcHBhcmVudFJhZGl1czogMTksXG4gICAgaGludDogJ05lYXJseSBmdWxseSBpbGx1bWluYXRlZCBhbmQgdGlueVx1MjAxNGRpcmVjdGx5IGFjcm9zcyB0aGUgZmFyIHNpZGUgb2YgdGhlIFN1biEnXG4gIH1cbl07XG5cbmV4cG9ydCBjb25zdCBERUZFTlNFX1FVRVNUSU9OUzogRGVmZW5zZVF1ZXN0aW9uW10gPSBbXG4gIHtcbiAgICBpZDogJ3FfanVwaXRlcicsXG4gICAgb2JqZWN0aW9uOlxuICAgICAgJ1x1MjAxQ1lvdW5nIHNjaG9sYXIsIGFuY2llbnQgcGhpbG9zb3BoeSBpcyBjbGVhcjogZXZlcnkgY2VsZXN0aWFsIHNwaGVyZSBtdXN0IHJldm9sdmUgYXJvdW5kIHRoZSBFYXJ0aCEgSG93IGRhcmUgeW91ciBzcHlnbGFzcyBjbGFpbSBvdGhlcndpc2U/XHUyMDFEJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnb3B0X2p1cGl0ZXJfbW9vbnMnLFxuICAgICAgICBsYWJlbDogJ1ByZXNlbnQgTmlnaHQgSVx1MjAxM0lWIExvZzogSnVwaXRlclx1MjAxOXMgNCBtb29ucyBzaGlmdCBuaWdodGx5IGFyb3VuZCBKdXBpdGVyLCBwcm92aW5nIEVhcnRoIGlzIG5vdCB0aGUgc29sZSBjZW50ZXIgb2Ygb3JiaXQuJyxcbiAgICAgICAgY29ycmVjdDogdHJ1ZSxcbiAgICAgICAgZmVlZGJhY2s6ICdBaXItdGlnaHQgZXZpZGVuY2UhIEZvdXIgbW9vbnMgdmlzaWJseSBjaXJjbGUgSnVwaXRlciBpdHNlbGZcdTIwMTRjb250cmFkaWN0aW5nIGEgc2luZ2xlIEVhcnRoLWNlbnRlcmVkIGNvc21vcy4nXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ29wdF9mb2cnLFxuICAgICAgICBsYWJlbDogJ0FyZ3VlIHRoYXQgY2FuYWwgZm9nIGJlbnQgdGhlIHN0YXJsaWdodCBpbnRvIGZvdXIgZmFsc2UgcmVmbGVjdGlvbnMuJyxcbiAgICAgICAgY29ycmVjdDogZmFsc2UsXG4gICAgICAgIGZlZWRiYWNrOiAnVGhlIHByb2Zlc3NvciBzY29mZnMhIEZvZyBibHVycyBzdGFycywgYnV0IHlvdXIgY3Jpc3AtYWlyIHNrZXRjaGVzIHRyYWNrZWQgcmVhbCBvcmJpdGFsIG1vdGlvbiBhY3Jvc3MgZm91ciBuaWdodHMuJ1xuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvcHRfbGVucycsXG4gICAgICAgIGxhYmVsOiAnQ2xhaW0gdGhlIGJyYXNzIHRlbGVzY29wZSBpcyBlbmNoYW50ZWQgYW5kIGNhbm5vdCBiZSBxdWVzdGlvbmVkLicsXG4gICAgICAgIGNvcnJlY3Q6IGZhbHNlLFxuICAgICAgICBmZWVkYmFjazogJ0VtcGlyaWNhbCBzY2llbmNlIHJlbGllcyBvbiByZXBlYXRhYmxlIG9ic2VydmF0aW9uLCBub3QgYXV0aG9yaXR5IG9yIG1hZ2ljLiBQcmVzZW50IHlvdXIgcmVjb3JkZWQgc2tldGNoZXMhJ1xuICAgICAgfVxuICAgIF1cbiAgfSxcbiAge1xuICAgIGlkOiAncV92ZW51cycsXG4gICAgb2JqZWN0aW9uOlxuICAgICAgJ1x1MjAxQ0V2ZW4gaWYgSnVwaXRlciBoYXMgY29tcGFuaW9ucywgUHRvbGVteVx1MjAxOXMgZXBpY3ljbGVzIHN0aWxsIGtlZXAgRWFydGggYXQgdGhlIGNlbnRlciBvZiB0aGUgaGVhdmVucyEgV2h5IGNhblx1MjAxOXQgdGhlIGdlb2NlbnRyaWMgbW9kZWwgZXhwbGFpbiBWZW51cz9cdTIwMUQnLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdvcHRfcHRvbGVteV9vaycsXG4gICAgICAgIGxhYmVsOiAnQWRtaXQgdGhhdCBQdG9sZW15XHUyMDE5cyBlcGljeWNsZSBwcm9kdWNlcyBldmVyeSBwaGFzZSBvZiBWZW51cy4nLFxuICAgICAgICBjb3JyZWN0OiBmYWxzZSxcbiAgICAgICAgZmVlZGJhY2s6ICdDaGVjayB5b3VyIE1vZGVsIExhYiEgSW4gUHRvbGVteVx1MjAxOXMgbW9kZWwsIFZlbnVzIHN0YXlzIGJldHdlZW4gRWFydGggYW5kIHRoZSBTdW4sIHNvIGl0IGNhbiBvbmx5IGV2ZXIgc2hvdyBOZXcgb3IgQ3Jlc2NlbnQgcGhhc2VzLidcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnb3B0X3ZlbnVzX3BoYXNlcycsXG4gICAgICAgIGxhYmVsOiAnUHJlc2VudCBWZW51cyBQaGFzZSBMb2cgJiBDb3Blcm5pY2FuIE1vZGVsOiBWZW51cyBzaG93cyBHaWJib3VzIGFuZCBGdWxsIHBoYXNlcywgd2hpY2ggaXMgcGh5c2ljYWxseSBwb3NzaWJsZSBvbmx5IGlmIFZlbnVzIG9yYml0cyB0aGUgU3VuLicsXG4gICAgICAgIGNvcnJlY3Q6IHRydWUsXG4gICAgICAgIGZlZWRiYWNrOiAnRGVjaXNpdmUgcHJvb2YhIEJlY2F1c2UgVmVudXMgZGlzcGxheXMgc21hbGwgR2liYm91cyBhbmQgRnVsbCBwaGFzZXMsIGl0IG11c3QgcGFzcyBiZWhpbmQgdGhlIFN1blx1MjAxNGNvbmZpcm1pbmcgdGhlIENvcGVybmljYW4gaGVsaW9jZW50cmljIG9yYml0LidcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnb3B0X3ZlbnVzX2ZpeGVkJyxcbiAgICAgICAgbGFiZWw6ICdDbGFpbSBWZW51cyBuZXZlciBjaGFuZ2VzIGJyaWdodG5lc3Mgb3Igc2hhcGUgaW4gdGhlIHNreS4nLFxuICAgICAgICBjb3JyZWN0OiBmYWxzZSxcbiAgICAgICAgZmVlZGJhY2s6ICdZb3VyIG93biBza2V0Y2hlcyBzaG93IFZlbnVzIGNoYW5naW5nIGZyb20gYSBsYXJnZSBDcmVzY2VudCB0byBhIHNtYWxsIEZ1bGwgZGlzYyEnXG4gICAgICB9XG4gICAgXVxuICB9XG5dO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbyB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5jb25zdCBhdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgYmdtVm9sdW1lOiAwLjM0LFxuICBzZnhWb2x1bWU6IDAuNyxcbiAgbXV0ZVN0b3JhZ2VLZXk6ICdzdGFycnlfbWVzc2VuZ2VyX211dGVkJyxcbiAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NVxufSk7XG5cbmxldCBsb2FkZWQgPSBmYWxzZTtcbmxldCBiZ21TdGFydGVkID0gZmFsc2U7XG5cbmV4cG9ydCBjb25zdCBzb3VuZCA9IHtcbiAgYXN5bmMgaW5pdEFuZFVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBhdWRpby51bmxvY2soKTtcbiAgICBpZiAoIWxvYWRlZCkge1xuICAgICAgbG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IGF1ZGlvLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3BhZHVhX29ic2VydmF0b3J5Lm1wMycsXG4gICAgICAgIGdyaW5kOiAnYXNzZXRzL2F1ZGlvL3NmeF9ncmluZC53YXYnLFxuICAgICAgICBpbms6ICdhc3NldHMvYXVkaW8vc2Z4X2luay53YXYnLFxuICAgICAgICBicmFzczogJ2Fzc2V0cy9hdWRpby9zZnhfYnJhc3NfY2xpY2sud2F2JyxcbiAgICAgICAgZm9nOiAnYXNzZXRzL2F1ZGlvL3NmeF9mb2cud2F2JyxcbiAgICAgICAgZGlzY292ZXJ5OiAnYXNzZXRzL2F1ZGlvL3NmeF9kaXNjb3Zlcnkud2F2JyxcbiAgICAgICAgcGFnZTogJ2Fzc2V0cy9hdWRpby9zZnhfcGFnZS53YXYnLFxuICAgICAgICBlcnJvcjogJ2Fzc2V0cy9hdWRpby9zZnhfZXJyb3Iud2F2J1xuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghYmdtU3RhcnRlZCkge1xuICAgICAgYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICBhdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9LFxuXG4gIGdyaW5kKCk6IHZvaWQge1xuICAgIGF1ZGlvLnBsYXlTZngoJ2dyaW5kJywgeyB2b2x1bWU6IDAuNDIsIGppdHRlcjogMC4xMiwgbWluR2FwTXM6IDE0MCB9KTtcbiAgfSxcblxuICBpbmsoKTogdm9pZCB7XG4gICAgYXVkaW8ucGxheVNmeCgnaW5rJywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wOCwgbWluR2FwTXM6IDgwIH0pO1xuICB9LFxuXG4gIGJyYXNzKCk6IHZvaWQge1xuICAgIGF1ZGlvLnBsYXlTZngoJ2JyYXNzJywgeyB2b2x1bWU6IDAuNiwgaml0dGVyOiAwLjA2LCBtaW5HYXBNczogNzAgfSk7XG4gIH0sXG5cbiAgZm9nKCk6IHZvaWQge1xuICAgIGF1ZGlvLnBsYXlTZngoJ2ZvZycsIHsgdm9sdW1lOiAwLjM4LCBtaW5HYXBNczogOTAwIH0pO1xuICB9LFxuXG4gIGRpc2NvdmVyeSgpOiB2b2lkIHtcbiAgICBhdWRpby5wbGF5U2Z4KCdkaXNjb3ZlcnknLCB7IHZvbHVtZTogMC43OCwgbWluR2FwTXM6IDI1MCB9KTtcbiAgfSxcblxuICBwYWdlKCk6IHZvaWQge1xuICAgIGF1ZGlvLnBsYXlTZngoJ3BhZ2UnLCB7IHZvbHVtZTogMC41Miwgaml0dGVyOiAwLjA2LCBtaW5HYXBNczogMTIwIH0pO1xuICB9LFxuXG4gIGVycm9yKCk6IHZvaWQge1xuICAgIGF1ZGlvLnBsYXlTZngoJ2Vycm9yJywgeyB2b2x1bWU6IDAuNTUsIG1pbkdhcE1zOiAxNjAgfSk7XG4gIH0sXG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICB9LFxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIGF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBKVVBJVEVSX05JR0hUUywgVkVOVVNfUEhBU0VTIH0gZnJvbSAnLi4vZGF0YSc7XG5pbXBvcnQgeyBzb3VuZCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7IExhYlN0YXRlLCBWZW51c1BoYXNlSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBTY3JhdGNoIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGxlbjogbnVtYmVyO1xuICBhbmdsZTogbnVtYmVyO1xuICBhbHBoYTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU3RhciB7XG4gIG54OiBudW1iZXI7XG4gIG55OiBudW1iZXI7XG4gIHNpemU6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNwYXJrIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIHZ5OiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgbWF4TGlmZTogbnVtYmVyO1xuICBjb2xvcjogbnVtYmVyO1xuICBzaXplOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBQdWxzZVJpbmcge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgcjogbnVtYmVyO1xuICBtYXhSOiBudW1iZXI7XG4gIGFscGhhOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG59XG5cbmV4cG9ydCBjbGFzcyBPYnNlcnZhdG9yeVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBsYWJTdGF0ZSE6IExhYlN0YXRlO1xuICBwcml2YXRlIG9uU3RhdGVDaGFuZ2VkITogKCkgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblRvYXN0ITogKG1zZzogc3RyaW5nKSA9PiB2b2lkO1xuXG4gIHByaXZhdGUgYmdXb3Jrc2hvcCE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBiZ05pZ2h0ITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGp1cGl0ZXJTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgZ2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGZnR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGxhYmVsVGV4dHM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcbiAgcHJpdmF0ZSBpbnNldExhYmVsITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgaW5zZXRTdWJMYWJlbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIHByaXZhdGUgc3RhcnM6IFN0YXJbXSA9IFtdO1xuICBwcml2YXRlIHNjcmF0Y2hlczogU2NyYXRjaFtdID0gW107XG4gIHByaXZhdGUgc3BhcmtzOiBTcGFya1tdID0gW107XG4gIHByaXZhdGUgcHVsc2VzOiBQdWxzZVJpbmdbXSA9IFtdO1xuXG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG4gIHByaXZhdGUgZm9nQ2xvY2sgPSAwOyAvLyBzdGFydHMgaW4gY2xlYXIgY3Jpc3AgYWlyIVxuICBwcml2YXRlIHdhc0ZvZ2d5ID0gZmFsc2U7XG4gIHByaXZhdGUgaXNQb2ludGVyRG93biA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RQb2ludGVyWCA9IDA7XG4gIHByaXZhdGUgbGFzdFBvaW50ZXJZID0gMDtcbiAgcHJpdmF0ZSBwb2xpc2hQYWRYID0gMDtcbiAgcHJpdmF0ZSBwb2xpc2hQYWRZID0gMDtcbiAgcHJpdmF0ZSBwb2xpc2hQYWRWaXNpYmxlID0gZmFsc2U7XG5cbiAgLy8gV29ya3NwYWNlIGJvdW5kcyBjb21wdXRlZCBvbiByZXNpemVcbiAgcHJpdmF0ZSB3c1ggPSA0MjA7XG4gIHByaXZhdGUgd3NZID0gMzYwO1xuICBwcml2YXRlIHdzUiA9IDIwMDtcblxuICAvLyBDYWNoZWQgbW9vbiBoaXQgdGFyZ2V0cyBpbnNpZGUgZXllcGllY2VcbiAgcHJpdmF0ZSBtb29uUG9zaXRpb25zOiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBpbmRleDogbnVtYmVyIH1bXSA9IFtdO1xuXG4gIC8vIENhY2hlZCBwcmVkaWN0ZWQgcGhhc2UgZnJvbSBvcmJpdGFsIG1vZGVsXG4gIHB1YmxpYyBjdXJyZW50TW9kZWxQaGFzZTogVmVudXNQaGFzZUlkIHwgJ25ldycgPSAnY3Jlc2NlbnQnO1xuICBwdWJsaWMgY3VycmVudE1vZGVsSWxsdW0gPSAwLjI1O1xuICBwdWJsaWMgY3VycmVudE1vZGVsRGlzdE5vcm0gPSAwLjU7XG5cbiAgcHJpdmF0ZSBib3VuZFJlc2l6ZT86ICgpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ09ic2VydmF0b3J5U2NlbmUnKTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kQ2FsbGJhY2tzKFxuICAgIHN0YXRlOiBMYWJTdGF0ZSxcbiAgICBvblN0YXRlQ2hhbmdlZDogKCkgPT4gdm9pZCxcbiAgICBvblRvYXN0OiAobXNnOiBzdHJpbmcpID0+IHZvaWRcbiAgKTogdm9pZCB7XG4gICAgdGhpcy5sYWJTdGF0ZSA9IHN0YXRlO1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWQgPSBvblN0YXRlQ2hhbmdlZDtcbiAgICB0aGlzLm9uVG9hc3QgPSBvblRvYXN0O1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX3dvcmtzaG9wJywgJ2Fzc2V0cy9iZ193b3Jrc2hvcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JnX25pZ2h0JywgJ2Fzc2V0cy9iZ19uaWdodF9za3kucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdqdXBpdGVyJywgJ2Fzc2V0cy9qdXBpdGVyLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnd2F4X3NlYWwnLCAnYXNzZXRzL3dheF9zZWFsLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gICAgdGhpcy5mb2dDbG9jayA9IDAuNjtcbiAgICB0aGlzLndhc0ZvZ2d5ID0gZmFsc2U7XG4gICAgdGhpcy5pc1BvaW50ZXJEb3duID0gZmFsc2U7XG4gICAgdGhpcy5zcGFya3MgPSBbXTtcbiAgICB0aGlzLnB1bHNlcyA9IFtdO1xuICAgIHRoaXMubGFiZWxUZXh0cyA9IFtdO1xuXG4gICAgdGhpcy5iZ1dvcmtzaG9wID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2JnX3dvcmtzaG9wJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcbiAgICB0aGlzLmJnTmlnaHQgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnYmdfbmlnaHQnKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgdGhpcy5nZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuanVwaXRlclNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdqdXBpdGVyJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgzKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLmZnR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg0KTtcblxuICAgIC8vIE9yYml0YWwgZGlhZ3JhbSBsYWJlbHMgKHJldXNlZCBjbGVhbmx5KVxuICAgIGNvbnN0IGxhYmVsU3R5bGU6IFBoYXNlci5UeXBlcy5HYW1lT2JqZWN0cy5UZXh0LlRleHRTdHlsZSA9IHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgY29sb3I6ICcjZjVlNmM0JyxcbiAgICAgIHN0cm9rZTogJyMwOTBlMWMnLFxuICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA0XG4gICAgfTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQ7IGkrKykge1xuICAgICAgY29uc3QgdCA9IHRoaXMuYWRkLnRleHQoMCwgMCwgJycsIGxhYmVsU3R5bGUpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoNikuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLmxhYmVsVGV4dHMucHVzaCh0KTtcbiAgICB9XG5cbiAgICB0aGlzLmluc2V0TGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ1ZpZXcgZnJvbSBFYXJ0aCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmRmNzMnLFxuICAgICAgICBzdHJva2U6ICcjMDkwZTFjJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiAzXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgIC5zZXREZXB0aCg2KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy5pbnNldFN1YkxhYmVsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEzcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjdlYWQwJyxcbiAgICAgICAgc3Ryb2tlOiAnIzA5MGUxYycsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogM1xuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoNilcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIHRoaXMuaW5pdFN0YXJzKCk7XG4gICAgdGhpcy5pbml0U2NyYXRjaGVzKCk7XG4gICAgdGhpcy51cGRhdGVMYXlvdXQoKTtcblxuICAgIHRoaXMuYm91bmRSZXNpemUgPSAoKSA9PiB0aGlzLnVwZGF0ZUxheW91dCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuYm91bmRSZXNpemUpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMuYm91bmRSZXNpemUpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUG9pbnRlciBpbnB1dCBmb3IgbGVucyBncmluZGluZywgY2xpY2tpbmcgSnVwaXRlcidzIG1vb25zLCBhbmQgZHJhZ2dpbmcgVmVudXMgb3JiaXRcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgc291bmQuaW5pdEFuZFVubG9jaygpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIHRoaXMuaXNQb2ludGVyRG93biA9IHRydWU7XG4gICAgICB0aGlzLmxhc3RQb2ludGVyWCA9IHBvaW50ZXIueDtcbiAgICAgIHRoaXMubGFzdFBvaW50ZXJZID0gcG9pbnRlci55O1xuICAgICAgdGhpcy5oYW5kbGVQb2ludGVyRG93bihwb2ludGVyLngsIHBvaW50ZXIueSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVybW92ZScsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKCF0aGlzLmlzUG9pbnRlckRvd24pIHJldHVybjtcbiAgICAgIHRoaXMuaGFuZGxlUG9pbnRlck1vdmUocG9pbnRlci54LCBwb2ludGVyLnkpO1xuICAgICAgdGhpcy5sYXN0UG9pbnRlclggPSBwb2ludGVyLng7XG4gICAgICB0aGlzLmxhc3RQb2ludGVyWSA9IHBvaW50ZXIueTtcbiAgICB9KTtcblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJ1cCcsICgpID0+IHtcbiAgICAgIHRoaXMuaXNQb2ludGVyRG93biA9IGZhbHNlO1xuICAgICAgdGhpcy5wb2xpc2hQYWRWaXNpYmxlID0gZmFsc2U7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGluaXRTdGFycygpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXJzID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA4NTsgaSsrKSB7XG4gICAgICAvLyBEZXRlcm1pbmlzdGljIHBzZXVkby1yYW5kb20gc3RhcnNcbiAgICAgIGNvbnN0IHMxID0gTWF0aC5zaW4oaSAqIDEyLjk4OTgpICogNDM3NTguNTQ1MztcbiAgICAgIGNvbnN0IHMyID0gTWF0aC5zaW4oaSAqIDc4LjIzMykgKiAxOTM0MS4yMzE7XG4gICAgICBjb25zdCBueCA9IHMxIC0gTWF0aC5mbG9vcihzMSk7XG4gICAgICBjb25zdCBueSA9IHMyIC0gTWF0aC5mbG9vcihzMik7XG4gICAgICB0aGlzLnN0YXJzLnB1c2goe1xuICAgICAgICBueCxcbiAgICAgICAgbnksXG4gICAgICAgIHNpemU6IDEgKyAoaSAlIDMpICogMC43NSxcbiAgICAgICAgcGhhc2U6IChpICogMC45KSAlIChNYXRoLlBJICogMiksXG4gICAgICAgIHNwZWVkOiAxLjIgKyAoaSAlIDUpICogMC40NVxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGluaXRTY3JhdGNoZXMoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JhdGNoZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE4OyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSAoaSAvIDE4KSAqIE1hdGguUEkgKiAyICsgKGkgJSAzKSAqIDAuMzU7XG4gICAgICBjb25zdCBkaXN0ID0gMC4xNCArICgoaSAqIDM3KSAlIDY4KSAvIDEwMDtcbiAgICAgIHRoaXMuc2NyYXRjaGVzLnB1c2goe1xuICAgICAgICB4OiBNYXRoLmNvcyhhKSAqIGRpc3QsXG4gICAgICAgIHk6IE1hdGguc2luKGEpICogZGlzdCxcbiAgICAgICAgbGVuOiAwLjE4ICsgKChpICogMTkpICUgMjQpIC8gMTAwLFxuICAgICAgICBhbmdsZTogYSArIDAuNjUgKyAoaSAlIDQpICogMC4zLFxuICAgICAgICBhbHBoYTogMC43OFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVwZGF0ZUxheW91dCgpOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG5cbiAgICAvLyBDb3Zlci1zY2FsZSBiYWNrZ3JvdW5kc1xuICAgIGZvciAoY29uc3QgYmcgb2YgW3RoaXMuYmdXb3Jrc2hvcCwgdGhpcy5iZ05pZ2h0XSkge1xuICAgICAgaWYgKCFiZykgY29udGludWU7XG4gICAgICBiZy5zZXRQb3NpdGlvbih3ICogMC41LCBoICogMC41KTtcbiAgICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgodyAvIGJnLndpZHRoLCBoIC8gYmcuaGVpZ2h0KTtcbiAgICAgIGJnLnNldFNjYWxlKHNjYWxlKTtcbiAgICB9XG5cbiAgICAvLyBEZXRlcm1pbmUgd29ya3NwYWNlIGNlbnRlciBjbGVhciBvZiB0b3AgSFVEICYgcmlnaHQgbm90ZWJvb2sgcGFuZWxcbiAgICBjb25zdCBpc1BvcnRyYWl0ID0gdyA8PSA2NDAgJiYgaCA+IHc7XG4gICAgaWYgKHRoaXMubGFiU3RhdGU/LnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgdGhpcy53c1ggPSB3ICogMC41O1xuICAgICAgdGhpcy53c1kgPSBoICogMC41O1xuICAgICAgdGhpcy53c1IgPSBNYXRoLm1pbih3LCBoKSAqIDAuMzY7XG4gICAgfSBlbHNlIGlmIChpc1BvcnRyYWl0KSB7XG4gICAgICBjb25zdCB0b3BQYWQgPSA1NjtcbiAgICAgIGNvbnN0IGF2YWlsSCA9IGggKiAwLjQ4IC0gdG9wUGFkO1xuICAgICAgdGhpcy53c1ggPSB3ICogMC41O1xuICAgICAgdGhpcy53c1kgPSB0b3BQYWQgKyBhdmFpbEggKiAwLjU2O1xuICAgICAgdGhpcy53c1IgPSBNYXRoLm1heCg4NCwgTWF0aC5taW4odyAqIDAuMzYsIGF2YWlsSCAqIDAuNDQpKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgcGFuZWxXID0gdyA8PSA5MDAgPyAyOTUgOiAzNTY7XG4gICAgICBjb25zdCB0b3BQYWQgPSBoIDw9IDQ2MCA/IDk4IDogODg7XG4gICAgICBjb25zdCBhdmFpbFcgPSBNYXRoLm1heCgyNDAsIHcgLSBwYW5lbFcgLSAxNik7XG4gICAgICBjb25zdCBhdmFpbEggPSBNYXRoLm1heCgxODAsIGggLSB0b3BQYWQgLSAxMik7XG4gICAgICB0aGlzLndzWCA9IGF2YWlsVyAqIDAuNSArIDg7XG4gICAgICB0aGlzLndzWSA9IHRvcFBhZCArIGF2YWlsSCAqIDAuNTI7XG4gICAgICB0aGlzLndzUiA9IE1hdGgubWF4KDg4LCBNYXRoLm1pbihhdmFpbFcgKiAwLjM3LCBhdmFpbEggKiAwLjQzLCAyMjApKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdHJpZ2dlckdvbGRlblB1bHNlKHg/OiBudW1iZXIsIHk/OiBudW1iZXIsIG1heFI/OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBweCA9IHggPz8gdGhpcy53c1g7XG4gICAgY29uc3QgcHkgPSB5ID8/IHRoaXMud3NZO1xuICAgIGNvbnN0IG1yID0gbWF4UiA/PyB0aGlzLndzUiAqIDEuMTU7XG4gICAgdGhpcy5wdWxzZXMucHVzaCh7IHg6IHB4LCB5OiBweSwgcjogMTYsIG1heFI6IG1yLCBhbHBoYTogMC45NSwgY29sb3I6IDB4ZmZkZjczIH0pO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjA7IGkrKykge1xuICAgICAgY29uc3QgYW5nID0gKGkgLyAyMCkgKiBNYXRoLlBJICogMiArIE1hdGgucmFuZG9tKCkgKiAwLjI7XG4gICAgICBjb25zdCBzcGQgPSA0NSArIE1hdGgucmFuZG9tKCkgKiAxMTA7XG4gICAgICB0aGlzLnNwYXJrcy5wdXNoKHtcbiAgICAgICAgeDogcHgsXG4gICAgICAgIHk6IHB5LFxuICAgICAgICB2eDogTWF0aC5jb3MoYW5nKSAqIHNwZCxcbiAgICAgICAgdnk6IE1hdGguc2luKGFuZykgKiBzcGQsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDAuNjUgKyBNYXRoLnJhbmRvbSgpICogMC40NSxcbiAgICAgICAgY29sb3I6IGkgJSAyID09PSAwID8gMHhmZmRmNzMgOiAweGZmZjVkMSxcbiAgICAgICAgc2l6ZTogMiArIE1hdGgucmFuZG9tKCkgKiAyLjVcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjbGVhckNhbmFsRm9nTm93KCk6IHZvaWQge1xuICAgIC8vIEp1bXAgZm9nIGNsb2NrIGNsZWFubHkgdG8gc3RhcnQgb2YgYSBjYWxtIGNyaXNwLWFpciBwb2NrZXRcbiAgICB0aGlzLmZvZ0Nsb2NrID0gMC4yO1xuICAgIHRoaXMubGFiU3RhdGUuZm9nRGVuc2l0eSA9IDA7XG4gICAgdGhpcy5sYWJTdGF0ZS5pc0NyaXNwQWlyID0gdHJ1ZTtcbiAgICBzb3VuZC5icmFzcygpO1xuICAgIHRoaXMub25Ub2FzdCgnQ2FsbSBwb2NrZXQgb2YgY3Jpc3AgYWlyIFx1MjAxNCBza2V0Y2ggbm93IScpO1xuICAgIHRoaXMub25TdGF0ZUNoYW5nZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oTWF0aC5tYXgoZHRTZWNvbmRzLCAwKSwgMC4xKTtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG5cbiAgICAvLyBVcGRhdGUgc3BhcmtzICYgcHVsc2UgcmluZ3NcbiAgICBmb3IgKGxldCBpID0gdGhpcy5zcGFya3MubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5zcGFya3NbaV07XG4gICAgICBzcC5saWZlICs9IGR0O1xuICAgICAgc3AueCArPSBzcC52eCAqIGR0O1xuICAgICAgc3AueSArPSBzcC52eSAqIGR0O1xuICAgICAgc3AudnggKj0gMC45NjtcbiAgICAgIHNwLnZ5ICo9IDAuOTY7XG4gICAgICBpZiAoc3AubGlmZSA+PSBzcC5tYXhMaWZlKSB0aGlzLnNwYXJrcy5zcGxpY2UoaSwgMSk7XG4gICAgfVxuICAgIGZvciAobGV0IGkgPSB0aGlzLnB1bHNlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgcCA9IHRoaXMucHVsc2VzW2ldO1xuICAgICAgcC5yICs9IChwLm1heFIgLSBwLnIpICogTWF0aC5taW4oMSwgZHQgKiA0LjUpO1xuICAgICAgcC5hbHBoYSAtPSBkdCAqIDEuMTU7XG4gICAgICBpZiAocC5hbHBoYSA8PSAwKSB0aGlzLnB1bHNlcy5zcGxpY2UoaSwgMSk7XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmxhYlN0YXRlKSByZXR1cm47XG5cbiAgICAvLyBTdGFnZSAyOiBDYW5hbCBmb2cgY3ljbGUgKDkuNXMgdG90YWw6IH42LjBzIGNyaXNwIGNsZWFyIGFpciwgfjMuNXMgcm9sbGluZyBjYW5hbCBmb2cpXG4gICAgaWYgKHRoaXMubGFiU3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy5sYWJTdGF0ZS5zdGFnZSA9PT0gJ29ic2VydmUnKSB7XG4gICAgICB0aGlzLmZvZ0Nsb2NrID0gKHRoaXMuZm9nQ2xvY2sgKyBkdCkgJSA5LjU7XG4gICAgICBsZXQgZGVuc2l0eSA9IDA7XG4gICAgICBpZiAodGhpcy5mb2dDbG9jayA8IDUuNikge1xuICAgICAgICBkZW5zaXR5ID0gMC4wNSArIDAuMDUgKiBNYXRoLnNpbih0aGlzLmZvZ0Nsb2NrICogMS4xKTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5mb2dDbG9jayA8IDYuNSkge1xuICAgICAgICBkZW5zaXR5ID0gKHRoaXMuZm9nQ2xvY2sgLSA1LjYpIC8gMC45O1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmZvZ0Nsb2NrIDwgOC40KSB7XG4gICAgICAgIGRlbnNpdHkgPSAwLjg4ICsgMC4xICogTWF0aC5zaW4odGhpcy5mb2dDbG9jayAqIDMuMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkZW5zaXR5ID0gTWF0aC5tYXgoMCwgMSAtICh0aGlzLmZvZ0Nsb2NrIC0gOC40KSAvIDEuMSk7XG4gICAgICB9XG4gICAgICB0aGlzLmxhYlN0YXRlLmZvZ0RlbnNpdHkgPSBQaGFzZXIuTWF0aC5DbGFtcChkZW5zaXR5LCAwLCAxKTtcbiAgICAgIGNvbnN0IGlzQ3Jpc3AgPSB0aGlzLmxhYlN0YXRlLmZvZ0RlbnNpdHkgPCAwLjMyO1xuICAgICAgaWYgKCFpc0NyaXNwICYmICF0aGlzLndhc0ZvZ2d5KSB7XG4gICAgICAgIHNvdW5kLmZvZygpO1xuICAgICAgfVxuICAgICAgdGhpcy53YXNGb2dneSA9ICFpc0NyaXNwO1xuICAgICAgaWYgKGlzQ3Jpc3AgIT09IHRoaXMubGFiU3RhdGUuaXNDcmlzcEFpcikge1xuICAgICAgICB0aGlzLmxhYlN0YXRlLmlzQ3Jpc3BBaXIgPSBpc0NyaXNwO1xuICAgICAgICB0aGlzLm9uU3RhdGVDaGFuZ2VkKCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gU3RhZ2UgMzogT3JiaXRhbCBtb2RlbCBhbmltYXRpb25cbiAgICBpZiAodGhpcy5sYWJTdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiB0aGlzLmxhYlN0YXRlLnN0YWdlID09PSAnbW9kZWxzJykge1xuICAgICAgaWYgKHRoaXMubGFiU3RhdGUubW9kZWxQbGF5aW5nKSB7XG4gICAgICAgIHRoaXMubGFiU3RhdGUub3JiaXRBbmdsZSA9ICh0aGlzLmxhYlN0YXRlLm9yYml0QW5nbGUgKyBkdCAqIDAuODUpICUgKE1hdGguUEkgKiAyKTtcbiAgICAgIH1cbiAgICAgIHRoaXMudXBkYXRlT3JiaXRhbFBoYXNlVGVsZW1ldHJ5KCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVQb2ludGVyRG93bih4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5sYWJTdGF0ZSB8fCB0aGlzLmxhYlN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG5cbiAgICBpZiAodGhpcy5sYWJTdGF0ZS5zdGFnZSA9PT0gJ2xlbnMnKSB7XG4gICAgICBjb25zdCBkID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih4LCB5LCB0aGlzLndzWCwgdGhpcy53c1kpO1xuICAgICAgaWYgKGQgPD0gdGhpcy53c1IgKiAwLjk1KSB7XG4gICAgICAgIHRoaXMucG9saXNoUGFkVmlzaWJsZSA9IHRydWU7XG4gICAgICAgIHRoaXMucG9saXNoUGFkWCA9IHg7XG4gICAgICAgIHRoaXMucG9saXNoUGFkWSA9IHk7XG4gICAgICAgIHRoaXMuYXBwbHlMZW5zUG9saXNoKHgsIHksIDQuMik7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmxhYlN0YXRlLnN0YWdlID09PSAnb2JzZXJ2ZScpIHtcbiAgICAgIGlmICh0aGlzLmxhYlN0YXRlLnNreVRhcmdldCA9PT0gJ2p1cGl0ZXInKSB7XG4gICAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHgsIHksIHRoaXMud3NYLCB0aGlzLndzWSk7XG4gICAgICAgIGlmIChkIDw9IHRoaXMud3NSICogMC45OCkge1xuICAgICAgICAgIHRoaXMudHJ5U2tldGNoTW9vbkF0KHgsIHkpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmxhYlN0YXRlLnN0YWdlID09PSAnbW9kZWxzJykge1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeCwgeSwgdGhpcy53c1gsIHRoaXMud3NZKTtcbiAgICAgIGlmIChkIDw9IHRoaXMud3NSICogMS4xNSkge1xuICAgICAgICB0aGlzLmxhYlN0YXRlLm1vZGVsUGxheWluZyA9IGZhbHNlO1xuICAgICAgICB0aGlzLnNldE9yYml0QW5nbGVGcm9tUG9pbnRlcih4LCB5KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVBvaW50ZXJNb3ZlKHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxhYlN0YXRlIHx8IHRoaXMubGFiU3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcblxuICAgIGlmICh0aGlzLmxhYlN0YXRlLnN0YWdlID09PSAnbGVucycpIHtcbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHgsIHksIHRoaXMud3NYLCB0aGlzLndzWSk7XG4gICAgICBpZiAoZCA8PSB0aGlzLndzUiAqIDAuOTUpIHtcbiAgICAgICAgY29uc3QgbW92ZURpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHgsIHksIHRoaXMubGFzdFBvaW50ZXJYLCB0aGlzLmxhc3RQb2ludGVyWSk7XG4gICAgICAgIHRoaXMucG9saXNoUGFkVmlzaWJsZSA9IHRydWU7XG4gICAgICAgIHRoaXMucG9saXNoUGFkWCA9IHg7XG4gICAgICAgIHRoaXMucG9saXNoUGFkWSA9IHk7XG4gICAgICAgIGlmIChtb3ZlRGlzdCA+IDIpIHtcbiAgICAgICAgICB0aGlzLmFwcGx5TGVuc1BvbGlzaCh4LCB5LCBNYXRoLm1pbihtb3ZlRGlzdCAqIDAuMTYsIDQuNSkpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmxhYlN0YXRlLnN0YWdlID09PSAnbW9kZWxzJykge1xuICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4oeCwgeSwgdGhpcy53c1gsIHRoaXMud3NZKTtcbiAgICAgIGlmIChkIDw9IHRoaXMud3NSICogMS4yNSkge1xuICAgICAgICB0aGlzLnNldE9yYml0QW5nbGVGcm9tUG9pbnRlcih4LCB5KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldE9yYml0QW5nbGVGcm9tUG9pbnRlcih4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGFuZyA9IE1hdGguYXRhbjIoeSAtIHRoaXMud3NZLCB4IC0gdGhpcy53c1gpO1xuICAgIHRoaXMubGFiU3RhdGUub3JiaXRBbmdsZSA9IChhbmcgKyBNYXRoLlBJICogMikgJSAoTWF0aC5QSSAqIDIpO1xuICAgIHRoaXMudXBkYXRlT3JiaXRhbFBoYXNlVGVsZW1ldHJ5KCk7XG4gICAgdGhpcy5vblN0YXRlQ2hhbmdlZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseUxlbnNQb2xpc2goeDogbnVtYmVyLCB5OiBudW1iZXIsIGFtb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubGFiU3RhdGUubGVuc0NvbXBsZXRlKSByZXR1cm47XG4gICAgdGhpcy5sYWJTdGF0ZS5sZW5zQ2xhcml0eSA9IE1hdGgubWluKDEwMCwgdGhpcy5sYWJTdGF0ZS5sZW5zQ2xhcml0eSArIGFtb3VudCk7XG4gICAgc291bmQuZ3JpbmQoKTtcblxuICAgIC8vIEZhZGUgbmVhcmJ5IHNjcmF0Y2hlc1xuICAgIGNvbnN0IG54ID0gKHggLSB0aGlzLndzWCkgLyAodGhpcy53c1IgKiAwLjg1KTtcbiAgICBjb25zdCBueSA9ICh5IC0gdGhpcy53c1kpIC8gKHRoaXMud3NSICogMC44NSk7XG4gICAgZm9yIChjb25zdCBzYyBvZiB0aGlzLnNjcmF0Y2hlcykge1xuICAgICAgY29uc3QgZGlzdCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4obngsIG55LCBzYy54LCBzYy55KTtcbiAgICAgIGlmIChkaXN0IDwgMC41NSkge1xuICAgICAgICBzYy5hbHBoYSA9IE1hdGgubWF4KDAsIHNjLmFscGhhIC0gYW1vdW50ICogMC4wMzUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc2MuYWxwaGEgPSBNYXRoLm1heCgwLCBzYy5hbHBoYSAtIGFtb3VudCAqIDAuMDA4KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBHbGFzcy1kdXN0IHNwYXJrbGVzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzOyBpKyspIHtcbiAgICAgIHRoaXMuc3BhcmtzLnB1c2goe1xuICAgICAgICB4OiB4ICsgKE1hdGgucmFuZG9tKCkgLSAwLjUpICogMTgsXG4gICAgICAgIHk6IHkgKyAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAxOCxcbiAgICAgICAgdng6IChNYXRoLnJhbmRvbSgpIC0gMC41KSAqIDQ4LFxuICAgICAgICB2eTogKE1hdGgucmFuZG9tKCkgLSAwLjUpICogNDgsXG4gICAgICAgIGxpZmU6IDAsXG4gICAgICAgIG1heExpZmU6IDAuMzUgKyBNYXRoLnJhbmRvbSgpICogMC4yNSxcbiAgICAgICAgY29sb3I6IDB4ZjZlYmQyLFxuICAgICAgICBzaXplOiAxLjUgKyBNYXRoLnJhbmRvbSgpICogMS44XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5sYWJTdGF0ZS5sZW5zQ2xhcml0eSA+PSAxMDAgJiYgIXRoaXMubGFiU3RhdGUubGVuc0NvbXBsZXRlKSB7XG4gICAgICB0aGlzLmxhYlN0YXRlLmxlbnNDb21wbGV0ZSA9IHRydWU7XG4gICAgICB0aGlzLmxhYlN0YXRlLnNjb3JlICs9IDE1MDtcbiAgICAgIGZvciAoY29uc3Qgc2Mgb2YgdGhpcy5zY3JhdGNoZXMpIHNjLmFscGhhID0gMDtcbiAgICAgIHNvdW5kLmRpc2NvdmVyeSgpO1xuICAgICAgdGhpcy50cmlnZ2VyR29sZGVuUHVsc2UodGhpcy53c1gsIHRoaXMud3NZLCB0aGlzLndzUiAqIDEuMjUpO1xuICAgICAgdGhpcy5vblRvYXN0KCdMZW5zIHBvbGlzaGVkIHRvIDIwXHUwMEQ3IGNsYXJpdHkhIFJlYWR5IGZvciBOaWdodCBTa3kgTG9nLicpO1xuICAgIH1cbiAgICB0aGlzLm9uU3RhdGVDaGFuZ2VkKCk7XG4gIH1cblxuICBwcml2YXRlIHRyeVNrZXRjaE1vb25BdCh4OiBudW1iZXIsIHk6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5sYWJTdGF0ZS5pc0NyaXNwQWlyKSB7XG4gICAgICBzb3VuZC5lcnJvcigpO1xuICAgICAgdGhpcy5vblRvYXN0KCdDYW5hbCBmb2cgYmx1cnMgdGhlIHNreSBcdTIwMTQgd2FpdCBmb3IgYSBjcmlzcCBhaXIgcG9ja2V0IScpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG5pZ2h0SWR4ID0gdGhpcy5sYWJTdGF0ZS5qdXBpdGVyTmlnaHRJbmRleDtcbiAgICBjb25zdCBza2V0Y2hlZCA9IHRoaXMubGFiU3RhdGUuanVwaXRlclNrZXRjaGVkW25pZ2h0SWR4XTtcblxuICAgIGxldCBiZXN0SWR4ID0gLTE7XG4gICAgbGV0IGJlc3REaXN0ID0gNDI7IC8vIGdlbmVyb3VzIHRvdWNoL2NsaWNrIHRhcmdldFxuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLm1vb25Qb3NpdGlvbnMpIHtcbiAgICAgIGlmIChza2V0Y2hlZFttLmluZGV4XSkgY29udGludWU7XG4gICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih4LCB5LCBtLngsIG0ueSk7XG4gICAgICBpZiAoZGlzdCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3REaXN0ID0gZGlzdDtcbiAgICAgICAgYmVzdElkeCA9IG0uaW5kZXg7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGJlc3RJZHggPj0gMCkge1xuICAgICAgdGhpcy5za2V0Y2hKdXBpdGVyTW9vbihuaWdodElkeCwgYmVzdElkeCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIElmIGNsaWNraW5nIGluc2lkZSBleWVwaWVjZSBuZWFyIGFueSB1bnNrZXRjaGVkIG1vb24sIGdpdmUgZ2VudGxlIGhpbnRcbiAgICAgIGNvbnN0IHJlbWFpbmluZyA9IHNrZXRjaGVkLmZpbHRlcigodikgPT4gIXYpLmxlbmd0aDtcbiAgICAgIGlmIChyZW1haW5pbmcgPiAwKSB7XG4gICAgICAgIHRoaXMub25Ub2FzdCgnQ2xpY2sgZGlyZWN0bHkgb24gYSBnbG93aW5nIGdvbGQtcmluZ2VkIG1vb24gYmVzaWRlIEp1cGl0ZXIhJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNrZXRjaEp1cGl0ZXJNb29uKG5pZ2h0SWR4OiBudW1iZXIsIG1vb25JZHg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5sYWJTdGF0ZS5pc0NyaXNwQWlyKSB7XG4gICAgICBzb3VuZC5lcnJvcigpO1xuICAgICAgdGhpcy5vblRvYXN0KCdDYW5hbCBmb2cgb2JzY3VyZXMgdGhlIHZpZXcgXHUyMDE0IHdhaXQgZm9yIGNyaXNwIGFpciEnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2tldGNoZWQgPSB0aGlzLmxhYlN0YXRlLmp1cGl0ZXJTa2V0Y2hlZFtuaWdodElkeF07XG4gICAgaWYgKHNrZXRjaGVkW21vb25JZHhdKSByZXR1cm47XG5cbiAgICBza2V0Y2hlZFttb29uSWR4XSA9IHRydWU7XG4gICAgdGhpcy5sYWJTdGF0ZS5zY29yZSArPSAyNTtcbiAgICBzb3VuZC5pbmsoKTtcblxuICAgIGNvbnN0IHBvcyA9IHRoaXMubW9vblBvc2l0aW9ucy5maW5kKChtKSA9PiBtLmluZGV4ID09PSBtb29uSWR4KTtcbiAgICBpZiAocG9zKSB7XG4gICAgICB0aGlzLnRyaWdnZXJHb2xkZW5QdWxzZShwb3MueCwgcG9zLnksIDQ0KTtcbiAgICB9XG5cbiAgICBpZiAoc2tldGNoZWQuZXZlcnkoQm9vbGVhbikpIHtcbiAgICAgIHRoaXMubGFiU3RhdGUuc2NvcmUgKz0gNTA7XG4gICAgICBzb3VuZC5kaXNjb3ZlcnkoKTtcbiAgICAgIHRoaXMudHJpZ2dlckdvbGRlblB1bHNlKHRoaXMud3NYLCB0aGlzLndzWSwgdGhpcy53c1IgKiAxLjEpO1xuICAgICAgY29uc3QgYWxsTmlnaHRzRG9uZSA9IHRoaXMubGFiU3RhdGUuanVwaXRlclNrZXRjaGVkLmV2ZXJ5KChhcnIpID0+IGFyci5ldmVyeShCb29sZWFuKSk7XG4gICAgICBpZiAoYWxsTmlnaHRzRG9uZSkge1xuICAgICAgICB0aGlzLmxhYlN0YXRlLmp1cGl0ZXJDb21wbGV0ZSA9IHRydWU7XG4gICAgICAgIHRoaXMub25Ub2FzdCgnQWxsIDQgbmlnaHRzIGxvZ2dlZCEgSnVwaXRlclx1MjAxOXMgbW9vbnMgb3JiaXQgSnVwaXRlciBcdTIwMTQgbm93IG9ic2VydmUgVmVudXMuJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBuZXh0TmlnaHQgPSB0aGlzLmxhYlN0YXRlLmp1cGl0ZXJTa2V0Y2hlZC5maW5kSW5kZXgoKGFycikgPT4gIWFyci5ldmVyeShCb29sZWFuKSk7XG4gICAgICAgIGlmIChuZXh0TmlnaHQgPj0gMCkge1xuICAgICAgICAgIHRoaXMubGFiU3RhdGUuanVwaXRlck5pZ2h0SW5kZXggPSBuZXh0TmlnaHQ7XG4gICAgICAgICAgdGhpcy5vblRvYXN0KGBOaWdodCAke25pZ2h0SWR4ICsgMX0gcmVjb3JkZWQhIEFkdmFuY2luZyB0byAke0pVUElURVJfTklHSFRTW25leHROaWdodF0ubGFiZWx9LmApO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMub25TdGF0ZUNoYW5nZWQoKTtcbiAgfVxuXG4gIHByaXZhdGUgY29tcHV0ZU9yYml0YWxHZW9tZXRyeSgpOiB7XG4gICAgc3VuWDogbnVtYmVyO1xuICAgIHN1blk6IG51bWJlcjtcbiAgICBlYXJ0aFg6IG51bWJlcjtcbiAgICBlYXJ0aFk6IG51bWJlcjtcbiAgICB2ZW51c1g6IG51bWJlcjtcbiAgICB2ZW51c1k6IG51bWJlcjtcbiAgICBlcGljeWNsZUNlbnRlclg6IG51bWJlcjtcbiAgICBlcGljeWNsZUNlbnRlclk6IG51bWJlcjtcbiAgICBlcGljeWNsZVI6IG51bWJlcjtcbiAgICBpbGx1bWluYXRpb246IG51bWJlcjtcbiAgICBkaXN0Tm9ybTogbnVtYmVyO1xuICAgIHBoYXNlSWQ6IFZlbnVzUGhhc2VJZCB8ICduZXcnO1xuICB9IHtcbiAgICBjb25zdCBjeCA9IHRoaXMud3NYO1xuICAgIGNvbnN0IGN5ID0gdGhpcy53c1k7XG4gICAgY29uc3QgUiA9IHRoaXMud3NSICogMC44ODtcbiAgICBjb25zdCBhID0gdGhpcy5sYWJTdGF0ZS5vcmJpdEFuZ2xlO1xuXG4gICAgbGV0IHN1blggPSBjeDtcbiAgICBsZXQgc3VuWSA9IGN5O1xuICAgIGxldCBlYXJ0aFggPSBjeDtcbiAgICBsZXQgZWFydGhZID0gY3k7XG4gICAgbGV0IHZlbnVzWCA9IGN4O1xuICAgIGxldCB2ZW51c1kgPSBjeTtcbiAgICBsZXQgZXBpY3ljbGVDZW50ZXJYID0gY3g7XG4gICAgbGV0IGVwaWN5Y2xlQ2VudGVyWSA9IGN5O1xuICAgIGxldCBlcGljeWNsZVIgPSBSICogMC4yODtcblxuICAgIGlmICh0aGlzLmxhYlN0YXRlLmFjdGl2ZU1vZGVsID09PSAncHRvbGVtYWljJykge1xuICAgICAgLy8gRWFydGggYXQgY2VudGVyOyBTdW4gc2xvd2x5IG9yYml0cyBvciBzaXRzIGF0IGZpeGVkIHJpZ2h0LXVwcGVyIGFuZ2xlIHNvIGVwaWN5Y2xlIHN0YXlzIHN0cmljdGx5IGJldHdlZW4gRWFydGggJiBTdW5cbiAgICAgIGVhcnRoWCA9IGN4O1xuICAgICAgZWFydGhZID0gY3k7XG4gICAgICBjb25zdCBzdW5BbmdsZSA9IC1NYXRoLlBJICogMC4xNTtcbiAgICAgIHN1blggPSBjeCArIE1hdGguY29zKHN1bkFuZ2xlKSAqIFIgKiAwLjkyO1xuICAgICAgc3VuWSA9IGN5ICsgTWF0aC5zaW4oc3VuQW5nbGUpICogUiAqIDAuOTI7XG5cbiAgICAgIC8vIEVwaWN5Y2xlIGNlbnRlciBsb2NrZWQgb24gRWFydGgtU3VuIGxpbmUgKFB0b2xlbWFpYyBib3VuZCBlbG9uZ2F0aW9uKVxuICAgICAgZXBpY3ljbGVDZW50ZXJYID0gY3ggKyBNYXRoLmNvcyhzdW5BbmdsZSkgKiBSICogMC40ODtcbiAgICAgIGVwaWN5Y2xlQ2VudGVyWSA9IGN5ICsgTWF0aC5zaW4oc3VuQW5nbGUpICogUiAqIDAuNDg7XG4gICAgICBlcGljeWNsZVIgPSBSICogMC4yNjtcbiAgICAgIHZlbnVzWCA9IGVwaWN5Y2xlQ2VudGVyWCArIE1hdGguY29zKGEpICogZXBpY3ljbGVSO1xuICAgICAgdmVudXNZID0gZXBpY3ljbGVDZW50ZXJZICsgTWF0aC5zaW4oYSkgKiBlcGljeWNsZVI7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIENvcGVybmljYW4gSGVsaW9jZW50cmljOiBTdW4gYXQgY2VudGVyLCBWZW51cyBpbm5lciBvcmJpdCwgRWFydGggb3V0ZXIgb3JiaXRcbiAgICAgIHN1blggPSBjeDtcbiAgICAgIHN1blkgPSBjeTtcbiAgICAgIGVhcnRoWCA9IGN4IC0gUiAqIDAuODY7XG4gICAgICBlYXJ0aFkgPSBjeSArIFIgKiAwLjEyO1xuICAgICAgY29uc3QgdmVudXNPcmJpdFIgPSBSICogMC40NjtcbiAgICAgIHZlbnVzWCA9IGN4ICsgTWF0aC5jb3MoYSkgKiB2ZW51c09yYml0UjtcbiAgICAgIHZlbnVzWSA9IGN5ICsgTWF0aC5zaW4oYSkgKiB2ZW51c09yYml0UjtcbiAgICB9XG5cbiAgICAvLyBQaHlzaWNhbCBwaGFzZSBhbmdsZTogYW5nbGUgYXQgVmVudXMgYmV0d2VlbiB2ZWN0b3IgdG8gU3VuIGFuZCB2ZWN0b3IgdG8gRWFydGhcbiAgICBjb25zdCB2c3ggPSBzdW5YIC0gdmVudXNYO1xuICAgIGNvbnN0IHZzeSA9IHN1blkgLSB2ZW51c1k7XG4gICAgY29uc3QgdmV4ID0gZWFydGhYIC0gdmVudXNYO1xuICAgIGNvbnN0IHZleSA9IGVhcnRoWSAtIHZlbnVzWTtcbiAgICBjb25zdCB2c0xlbiA9IE1hdGguaHlwb3QodnN4LCB2c3kpIHx8IDE7XG4gICAgY29uc3QgdmVMZW4gPSBNYXRoLmh5cG90KHZleCwgdmV5KSB8fCAxO1xuICAgIGNvbnN0IGNvc1BoYXNlID0gUGhhc2VyLk1hdGguQ2xhbXAoKHZzeCAqIHZleCArIHZzeSAqIHZleSkgLyAodnNMZW4gKiB2ZUxlbiksIC0xLCAxKTtcbiAgICBjb25zdCBpbGx1bWluYXRpb24gPSAoMSArIGNvc1BoYXNlKSAqIDAuNTtcblxuICAgIC8vIERpc3RhbmNlIG5vcm1hbGl6YXRpb24gZm9yIGFwcGFyZW50IHNpemVcbiAgICBjb25zdCBkaXN0Tm9ybSA9IFBoYXNlci5NYXRoLkNsYW1wKHZlTGVuIC8gKFIgKiAxLjQpLCAwLjI1LCAxLjApO1xuXG4gICAgbGV0IHBoYXNlSWQ6IFZlbnVzUGhhc2VJZCB8ICduZXcnID0gJ2NyZXNjZW50JztcbiAgICBpZiAoaWxsdW1pbmF0aW9uIDwgMC4wOCkgcGhhc2VJZCA9ICduZXcnO1xuICAgIGVsc2UgaWYgKGlsbHVtaW5hdGlvbiA8IDAuMzgpIHBoYXNlSWQgPSAnY3Jlc2NlbnQnO1xuICAgIGVsc2UgaWYgKGlsbHVtaW5hdGlvbiA8IDAuNjIpIHBoYXNlSWQgPSAncXVhcnRlcic7XG4gICAgZWxzZSBpZiAoaWxsdW1pbmF0aW9uIDwgMC44OCkgcGhhc2VJZCA9ICdnaWJib3VzJztcbiAgICBlbHNlIHBoYXNlSWQgPSAnZnVsbCc7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc3VuWCxcbiAgICAgIHN1blksXG4gICAgICBlYXJ0aFgsXG4gICAgICBlYXJ0aFksXG4gICAgICB2ZW51c1gsXG4gICAgICB2ZW51c1ksXG4gICAgICBlcGljeWNsZUNlbnRlclgsXG4gICAgICBlcGljeWNsZUNlbnRlclksXG4gICAgICBlcGljeWNsZVIsXG4gICAgICBpbGx1bWluYXRpb24sXG4gICAgICBkaXN0Tm9ybSxcbiAgICAgIHBoYXNlSWRcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVPcmJpdGFsUGhhc2VUZWxlbWV0cnkoKTogdm9pZCB7XG4gICAgY29uc3QgZ2VvbSA9IHRoaXMuY29tcHV0ZU9yYml0YWxHZW9tZXRyeSgpO1xuICAgIHRoaXMuY3VycmVudE1vZGVsUGhhc2UgPSBnZW9tLnBoYXNlSWQ7XG4gICAgdGhpcy5jdXJyZW50TW9kZWxJbGx1bSA9IGdlb20uaWxsdW1pbmF0aW9uO1xuICAgIHRoaXMuY3VycmVudE1vZGVsRGlzdE5vcm0gPSBnZW9tLmRpc3ROb3JtO1xuXG4gICAgaWYgKGdlb20ucGhhc2VJZCAhPT0gJ25ldycpIHtcbiAgICAgIGNvbnN0IGFyciA9XG4gICAgICAgIHRoaXMubGFiU3RhdGUuYWN0aXZlTW9kZWwgPT09ICdwdG9sZW1haWMnXG4gICAgICAgICAgPyB0aGlzLmxhYlN0YXRlLnB0b2xlbWFpY09ic2VydmVkUGhhc2VzXG4gICAgICAgICAgOiB0aGlzLmxhYlN0YXRlLmNvcGVybmljYW5PYnNlcnZlZFBoYXNlcztcbiAgICAgIGlmICghYXJyLmluY2x1ZGVzKGdlb20ucGhhc2VJZCkpIHtcbiAgICAgICAgYXJyLnB1c2goZ2VvbS5waGFzZUlkKTtcbiAgICAgICAgaWYgKHRoaXMubGFiU3RhdGUuYWN0aXZlTW9kZWwgPT09ICdjb3Blcm5pY2FuJyAmJiAoZ2VvbS5waGFzZUlkID09PSAnZ2liYm91cycgfHwgZ2VvbS5waGFzZUlkID09PSAnZnVsbCcpKSB7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyR29sZGVuUHVsc2UoZ2VvbS52ZW51c1gsIGdlb20udmVudXNZLCA1NSk7XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5vblN0YXRlQ2hhbmdlZCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGNvbnN0IGRlZ0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29yYml0LWRlZy1sYWJlbCcpO1xuICAgIGNvbnN0IHByZWRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcmJpdC1wcmVkLWxhYmVsJyk7XG4gICAgY29uc3Qgc2xpZGVyRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3JiaXQtc2xpZGVyJykgYXMgSFRNTElucHV0RWxlbWVudCB8IG51bGw7XG4gICAgY29uc3QgZGVnID0gTWF0aC5yb3VuZCgodGhpcy5sYWJTdGF0ZS5vcmJpdEFuZ2xlICogMTgwKSAvIE1hdGguUEkpO1xuICAgIGNvbnN0IHBoYXNlTmFtZSA9XG4gICAgICBnZW9tLnBoYXNlSWQgPT09ICduZXcnXG4gICAgICAgID8gJ05ldydcbiAgICAgICAgOiBnZW9tLnBoYXNlSWQuY2hhckF0KDApLnRvVXBwZXJDYXNlKCkgKyBnZW9tLnBoYXNlSWQuc2xpY2UoMSk7XG4gICAgaWYgKGRlZ0VsKSBkZWdFbC50ZXh0Q29udGVudCA9IGBWZW51cyBPcmJpdDogJHtkZWd9XHUwMEIwYDtcbiAgICBpZiAocHJlZEVsKSBwcmVkRWwudGV4dENvbnRlbnQgPSBgUHJlZGljdGVkOiAke3BoYXNlTmFtZX0gKCR7TWF0aC5yb3VuZChnZW9tLmlsbHVtaW5hdGlvbiAqIDEwMCl9JSlgO1xuICAgIGlmIChzbGlkZXJFbCAmJiB0aGlzLmxhYlN0YXRlLm1vZGVsUGxheWluZykgc2xpZGVyRWwudmFsdWUgPSBTdHJpbmcoZGVnKTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMucmVuZGVyRnJhbWUoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRnJhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5nZnguY2xlYXIoKTtcbiAgICB0aGlzLmZnR2Z4LmNsZWFyKCk7XG4gICAgdGhpcy5qdXBpdGVyU3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMuaW5zZXRMYWJlbC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB0aGlzLmluc2V0U3ViTGFiZWwuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgZm9yIChjb25zdCB0IG9mIHRoaXMubGFiZWxUZXh0cykgdC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGlmICghdGhpcy5sYWJTdGF0ZSkgcmV0dXJuO1xuXG4gICAgY29uc3QgaXNXb3Jrc2hvcCA9IHRoaXMubGFiU3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgdGhpcy5sYWJTdGF0ZS5zdGFnZSA9PT0gJ2xlbnMnO1xuICAgIHRoaXMuYmdXb3Jrc2hvcC5zZXRWaXNpYmxlKGlzV29ya3Nob3ApO1xuICAgIHRoaXMuYmdOaWdodC5zZXRWaXNpYmxlKCFpc1dvcmtzaG9wKTtcblxuICAgIGlmICh0aGlzLmxhYlN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyB8fCB0aGlzLmxhYlN0YXRlLnN0YWdlID09PSAnZGVmZW5zZScpIHtcbiAgICAgIHRoaXMucmVuZGVyU3RhcmZpZWxkQW5kQXN0cm9sYWJlKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmxhYlN0YXRlLnN0YWdlID09PSAnbGVucycpIHtcbiAgICAgIHRoaXMucmVuZGVyTGVuc1dvcmtzaG9wKCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmxhYlN0YXRlLnN0YWdlID09PSAnb2JzZXJ2ZScpIHtcbiAgICAgIHRoaXMucmVuZGVyTmlnaHRUZWxlc2NvcGUoKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubGFiU3RhdGUuc3RhZ2UgPT09ICdtb2RlbHMnKSB7XG4gICAgICB0aGlzLnJlbmRlck9yYml0YWxNb2RlbHMoKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlbmRlclNwYXJrc0FuZFB1bHNlcygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJTdGFyZmllbGRBbmRBc3Ryb2xhYmUoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gVHdpbmtsaW5nIHN0YXJzIGFjcm9zcyBuaWdodCBza3lcbiAgICBmb3IgKGNvbnN0IHN0IG9mIHRoaXMuc3RhcnMpIHtcbiAgICAgIGNvbnN0IGFscGhhID0gMC4zNSArIDAuNjUgKiAoMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogc3Quc3BlZWQgKyBzdC5waGFzZSkpO1xuICAgICAgdGhpcy5nZnguZmlsbFN0eWxlKDB4ZmZlZmMyLCBhbHBoYSk7XG4gICAgICB0aGlzLmdmeC5maWxsQ2lyY2xlKHN0Lm54ICogdywgc3QubnkgKiBoICogMC43OCwgc3Quc2l6ZSk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIHJvdGF0aW5nIGdvbGRlbiBhc3Ryb2xhYmUgYXJjc1xuICAgIGNvbnN0IGN4ID0gdyAqIDAuNTtcbiAgICBjb25zdCBjeSA9IGggKiAwLjQ2O1xuICAgIGNvbnN0IHIgPSBNYXRoLm1pbih3LCBoKSAqIDAuMzg7XG4gICAgdGhpcy5nZngubGluZVN0eWxlKDEuNSwgMHhmMGM5NmUsIDAuMjQpO1xuICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIHIpO1xuICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIHIgKiAwLjY4KTtcbiAgICBjb25zdCByb3QgPSB0aGlzLmVsYXBzZWQgKiAwLjEyO1xuICAgIHRoaXMuZ2Z4LmJlZ2luUGF0aCgpO1xuICAgIHRoaXMuZ2Z4Lm1vdmVUbyhjeCArIE1hdGguY29zKHJvdCkgKiByLCBjeSArIE1hdGguc2luKHJvdCkgKiByKTtcbiAgICB0aGlzLmdmeC5saW5lVG8oY3ggLSBNYXRoLmNvcyhyb3QpICogciwgY3kgLSBNYXRoLnNpbihyb3QpICogcik7XG4gICAgdGhpcy5nZngubW92ZVRvKGN4ICsgTWF0aC5jb3Mocm90ICsgTWF0aC5QSSAqIDAuNSkgKiByLCBjeSArIE1hdGguc2luKHJvdCArIE1hdGguUEkgKiAwLjUpICogcik7XG4gICAgdGhpcy5nZngubGluZVRvKGN4IC0gTWF0aC5jb3Mocm90ICsgTWF0aC5QSSAqIDAuNSkgKiByLCBjeSAtIE1hdGguc2luKHJvdCArIE1hdGguUEkgKiAwLjUpICogcik7XG4gICAgdGhpcy5nZnguc3Ryb2tlUGF0aCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJMZW5zV29ya3Nob3AoKTogdm9pZCB7XG4gICAgY29uc3QgY3ggPSB0aGlzLndzWDtcbiAgICBjb25zdCBjeSA9IHRoaXMud3NZO1xuICAgIGNvbnN0IHIgPSB0aGlzLndzUiAqIDAuODQ7XG4gICAgY29uc3QgY2xhcml0eSA9IHRoaXMubGFiU3RhdGUubGVuc0NsYXJpdHkgLyAxMDA7XG5cbiAgICAvLyBTb2Z0IGNhc3Qgc2hhZG93IG9uIHdvcmtiZW5jaFxuICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweDBiMDcwNCwgMC40Nik7XG4gICAgdGhpcy5nZnguZmlsbENpcmNsZShjeCArIDgsIGN5ICsgMTIsIHIgKyAyMik7XG5cbiAgICAvLyBPdXRlciBicmFzcyAmIHdhbG51dCBsZW5zIGdyaW5kaW5nIGppZ1xuICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweDRhMzAxOSwgMSk7XG4gICAgdGhpcy5nZnguZmlsbENpcmNsZShjeCwgY3ksIHIgKyAyMik7XG4gICAgdGhpcy5nZngubGluZVN0eWxlKDQsIDB4Yzk5NzNiLCAxKTtcbiAgICB0aGlzLmdmeC5zdHJva2VDaXJjbGUoY3gsIGN5LCByICsgMjApO1xuICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweDhjNjQyNiwgMSk7XG4gICAgdGhpcy5nZnguZmlsbENpcmNsZShjeCwgY3ksIHIgKyAxMSk7XG4gICAgdGhpcy5nZngubGluZVN0eWxlKDIsIDB4ZjVkNDdhLCAwLjkpO1xuICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIHIgKyAxMCk7XG5cbiAgICAvLyBFbmdyYXZlZCBicmFzcyB0aWNrIG1hcmtzXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyNDsgaSsrKSB7XG4gICAgICBjb25zdCBhbmcgPSAoaSAvIDI0KSAqIE1hdGguUEkgKiAyO1xuICAgICAgY29uc3QgcjEgPSByICsgMTE7XG4gICAgICBjb25zdCByMiA9IHIgKyAoaSAlIDMgPT09IDAgPyAxOSA6IDE1KTtcbiAgICAgIHRoaXMuZ2Z4LmxpbmVTdHlsZSgxLjUsIDB4MmExYTBjLCAwLjY1KTtcbiAgICAgIHRoaXMuZ2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5nZngubW92ZVRvKGN4ICsgTWF0aC5jb3MoYW5nKSAqIHIxLCBjeSArIE1hdGguc2luKGFuZykgKiByMSk7XG4gICAgICB0aGlzLmdmeC5saW5lVG8oY3ggKyBNYXRoLmNvcyhhbmcpICogcjIsIGN5ICsgTWF0aC5zaW4oYW5nKSAqIHIyKTtcbiAgICAgIHRoaXMuZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyBHbGFzcyBkaXNjIGludGVyaW9yOiB0cmFuc2l0aW9ucyBmcm9tIGZyb3N0ZWQgaGF6eSBncmV5LWJsdWUgdG8gY3J5c3RhbCBkZWVwIHNhcHBoaXJlLWFtYmVyIGNsYXJpdHlcbiAgICB0aGlzLmdmeC5maWxsU3R5bGUoMHgxNjI1NDAsIDAuNDIgKyBjbGFyaXR5ICogMC40Mik7XG4gICAgdGhpcy5nZnguZmlsbENpcmNsZShjeCwgY3ksIHIpO1xuXG4gICAgLy8gU3VidGxlIG1hZ25pZmllZCBzdGFybGlnaHQgcGVla2luZyB0aHJvdWdoIGFzIGxlbnMgY2xlYXJzIVxuICAgIGlmIChjbGFyaXR5ID4gMC4yNSkge1xuICAgICAgY29uc3Qgc3RhckFscGhhID0gKGNsYXJpdHkgLSAwLjI1KSAqIDAuOTU7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IDE0OyBpKyspIHtcbiAgICAgICAgY29uc3QgYSA9IGkgKiAyLjM5OTk7XG4gICAgICAgIGNvbnN0IGQgPSAoKGkgKiAyOSkgJSA3OCkgLyAxMDAgKiByICogMC44NTtcbiAgICAgICAgY29uc3Qgc3ggPSBjeCArIE1hdGguY29zKGEpICogZDtcbiAgICAgICAgY29uc3Qgc3kgPSBjeSArIE1hdGguc2luKGEpICogZDtcbiAgICAgICAgdGhpcy5nZnguZmlsbFN0eWxlKDB4ZmZlZmMyLCBzdGFyQWxwaGEgKiAoMC41ICsgMC41ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMyArIGkpKSk7XG4gICAgICAgIHRoaXMuZ2Z4LmZpbGxDaXJjbGUoc3gsIHN5LCAxLjUgKyAoaSAlIDIpKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBGcm9zdGVkIGdyaW5kaW5nIGhhemUgdGhhdCBjbGVhcnMgd2l0aCBwb2xpc2hcbiAgICBjb25zdCBoYXplQWxwaGEgPSBNYXRoLm1heCgwLCAoMSAtIGNsYXJpdHkpICogMC42Mik7XG4gICAgaWYgKGhhemVBbHBoYSA+IDAuMDEpIHtcbiAgICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweGU4ZGVjNSwgaGF6ZUFscGhhKTtcbiAgICAgIHRoaXMuZ2Z4LmZpbGxDaXJjbGUoY3gsIGN5LCByIC0gMik7XG4gICAgfVxuXG4gICAgLy8gR2xhc3Mgc3BlY3VsYXIgaGlnaGxpZ2h0IGN1cnZlXG4gICAgdGhpcy5nZngubGluZVN0eWxlKDYsIDB4ZmZmZmZmLCAwLjE0ICsgY2xhcml0eSAqIDAuMjYpO1xuICAgIHRoaXMuZ2Z4LmJlZ2luUGF0aCgpO1xuICAgIHRoaXMuZ2Z4LmFyYyhjeCwgY3ksIHIgKiAwLjc2LCAtTWF0aC5QSSAqIDAuNzgsIC1NYXRoLlBJICogMC4zNCk7XG4gICAgdGhpcy5nZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gUmVtYWluaW5nIHNjcmF0Y2hlcyBvbiBnbGFzc1xuICAgIGZvciAoY29uc3Qgc2Mgb2YgdGhpcy5zY3JhdGNoZXMpIHtcbiAgICAgIGlmIChzYy5hbHBoYSA8PSAwLjAyKSBjb250aW51ZTtcbiAgICAgIGNvbnN0IHN4ID0gY3ggKyBzYy54ICogciAqIDAuODI7XG4gICAgICBjb25zdCBzeSA9IGN5ICsgc2MueSAqIHIgKiAwLjgyO1xuICAgICAgY29uc3QgaGFsZiA9IHNjLmxlbiAqIHIgKiAwLjU7XG4gICAgICBjb25zdCBkeCA9IE1hdGguY29zKHNjLmFuZ2xlKSAqIGhhbGY7XG4gICAgICBjb25zdCBkeSA9IE1hdGguc2luKHNjLmFuZ2xlKSAqIGhhbGY7XG4gICAgICB0aGlzLmZnR2Z4LmxpbmVTdHlsZSgyLCAweGY2ZWJkMiwgc2MuYWxwaGEpO1xuICAgICAgdGhpcy5mZ0dmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuZmdHZngubW92ZVRvKHN4IC0gZHgsIHN5IC0gZHkpO1xuICAgICAgdGhpcy5mZ0dmeC5saW5lVG8oc3ggKyBkeCwgc3kgKyBkeSk7XG4gICAgICB0aGlzLmZnR2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgcHJvbXB0IG9uIHVudG91Y2hlZCBsZW5zIHNvIHBsYXllcnMgaW1tZWRpYXRlbHkga25vdyB0byBydWIgdGhlIGdsYXNzXG4gICAgaWYgKHRoaXMubGFiU3RhdGUubGVuc0NsYXJpdHkgPCAyKSB7XG4gICAgICB0aGlzLmxhYmVsVGV4dHNbMF1cbiAgICAgICAgLnNldFRleHQoJ1J1YiBHbGFzcyB0byBQb2xpc2gnKVxuICAgICAgICAuc2V0UG9zaXRpb24oY3gsIGN5ICsgciAqIDAuNTYpXG4gICAgICAgIC5zZXRWaXNpYmxlKHRydWUpO1xuICAgIH1cblxuICAgIC8vIEdvbGRlbiBjb21wbGV0aW9uIGhhbG9cbiAgICBpZiAodGhpcy5sYWJTdGF0ZS5sZW5zQ29tcGxldGUpIHtcbiAgICAgIGNvbnN0IHB1bHNlID0gMC41NSArIDAuNDUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA0KTtcbiAgICAgIHRoaXMuZmdHZngubGluZVN0eWxlKDQsIDB4ZmZkZjczLCBwdWxzZSk7XG4gICAgICB0aGlzLmZnR2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIHIgKyA0KTtcbiAgICB9XG5cbiAgICAvLyBMZWF0aGVyIHBvbGlzaGluZyBwYWQgd2hpbGUgZHJhZ2dpbmdcbiAgICBpZiAodGhpcy5wb2xpc2hQYWRWaXNpYmxlICYmICF0aGlzLmxhYlN0YXRlLmxlbnNDb21wbGV0ZSkge1xuICAgICAgdGhpcy5mZ0dmeC5maWxsU3R5bGUoMHg2ZTQzMjIsIDAuOSk7XG4gICAgICB0aGlzLmZnR2Z4LmZpbGxDaXJjbGUodGhpcy5wb2xpc2hQYWRYLCB0aGlzLnBvbGlzaFBhZFksIDI0KTtcbiAgICAgIHRoaXMuZmdHZngubGluZVN0eWxlKDIsIDB4ZDhhODUyLCAwLjkpO1xuICAgICAgdGhpcy5mZ0dmeC5zdHJva2VDaXJjbGUodGhpcy5wb2xpc2hQYWRYLCB0aGlzLnBvbGlzaFBhZFksIDI0KTtcbiAgICAgIHRoaXMuZmdHZnguZmlsbFN0eWxlKDB4ZmZmNWRjLCAwLjM1KTtcbiAgICAgIHRoaXMuZmdHZnguZmlsbENpcmNsZSh0aGlzLnBvbGlzaFBhZFggLSA2LCB0aGlzLnBvbGlzaFBhZFkgLSA2LCA4KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlck5pZ2h0VGVsZXNjb3BlKCk6IHZvaWQge1xuICAgIGNvbnN0IGN4ID0gdGhpcy53c1g7XG4gICAgY29uc3QgY3kgPSB0aGlzLndzWTtcbiAgICBjb25zdCByID0gdGhpcy53c1IgKiAwLjg2O1xuXG4gICAgLy8gT3V0ZXIgbGVhdGhlci13cmFwcGVkIGJyYXNzIHRlbGVzY29wZSBiZXplbFxuICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweDA2MDkxMiwgMC42KTtcbiAgICB0aGlzLmdmeC5maWxsQ2lyY2xlKGN4ICsgNiwgY3kgKyAxMCwgciArIDI4KTtcblxuICAgIC8vIEFnZWQgbGVhdGhlciBzbGVldmUgcmluZ1xuICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweDNhMjQxNCwgMSk7XG4gICAgdGhpcy5nZnguZmlsbENpcmNsZShjeCwgY3ksIHIgKyAyNik7XG4gICAgdGhpcy5nZngubGluZVN0eWxlKDIsIDB4NmI0NzI4LCAwLjg1KTtcbiAgICB0aGlzLmdmeC5zdHJva2VDaXJjbGUoY3gsIGN5LCByICsgMjIpO1xuXG4gICAgLy8gQnVybmlzaGVkIGJyYXNzIGV5ZXBpZWNlIHJpbVxuICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweGI1ODUyZiwgMSk7XG4gICAgdGhpcy5nZnguZmlsbENpcmNsZShjeCwgY3ksIHIgKyAxMyk7XG4gICAgdGhpcy5nZngubGluZVN0eWxlKDMsIHRoaXMubGFiU3RhdGUuaXNDcmlzcEFpciA/IDB4ZmZkZjczIDogMHg3YzZlNTgsIDAuOTUpO1xuICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIHIgKyAxMyk7XG5cbiAgICAvLyBEZWVwIG1pZG5pZ2h0IHNreSBhcGVydHVyZVxuICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweDA2MGIxOCwgMSk7XG4gICAgdGhpcy5nZnguZmlsbENpcmNsZShjeCwgY3ksIHIpO1xuXG4gICAgLy8gU3VidGxlIGJyYXNzIGNyb3NzaGFpciByZXRpY2xlXG4gICAgdGhpcy5nZngubGluZVN0eWxlKDEsIDB4Yzk5NzNiLCAwLjIyKTtcbiAgICB0aGlzLmdmeC5iZWdpblBhdGgoKTtcbiAgICB0aGlzLmdmeC5tb3ZlVG8oY3ggLSByICsgNiwgY3kpO1xuICAgIHRoaXMuZ2Z4LmxpbmVUbyhjeCArIHIgLSA2LCBjeSk7XG4gICAgdGhpcy5nZngubW92ZVRvKGN4LCBjeSAtIHIgKyA2KTtcbiAgICB0aGlzLmdmeC5saW5lVG8oY3gsIGN5ICsgciAtIDYpO1xuICAgIHRoaXMuZ2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgIC8vIFN0YXJzIGluc2lkZSBleWVwaWVjZVxuICAgIGNvbnN0IHR1cmIgPSB0aGlzLmxhYlN0YXRlLmZvZ0RlbnNpdHkgKiAzLjU7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAzNjsgaSsrKSB7XG4gICAgICBjb25zdCBhbmcgPSBpICogMi4zOTk5O1xuICAgICAgY29uc3QgZCA9IE1hdGguc3FydCgoaSArIDEpIC8gMzgpICogKHIgLSAxMik7XG4gICAgICBjb25zdCBzeCA9IGN4ICsgTWF0aC5jb3MoYW5nKSAqIGQgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA5ICsgaSkgKiB0dXJiICogMC41O1xuICAgICAgY29uc3Qgc3kgPSBjeSArIE1hdGguc2luKGFuZykgKiBkO1xuICAgICAgY29uc3QgYWxwaGEgPSAoMSAtIHRoaXMubGFiU3RhdGUuZm9nRGVuc2l0eSAqIDAuNzgpICogKDAuMzUgKyAwLjY1ICogKDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDIuNSArIGkpKSk7XG4gICAgICB0aGlzLmdmeC5maWxsU3R5bGUoMHhmZmYxYzksIGFscGhhKTtcbiAgICAgIHRoaXMuZ2Z4LmZpbGxDaXJjbGUoc3gsIHN5LCAxICsgKGkgJSAyKSAqIDAuNyk7XG4gICAgfVxuXG4gICAgY29uc3Qgaml0dGVyWCA9IE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEzKSAqIHR1cmI7XG4gICAgY29uc3Qgaml0dGVyWSA9IE1hdGguY29zKHRoaXMuZWxhcHNlZCAqIDExKSAqIHR1cmIgKiAwLjY7XG5cbiAgICBpZiAodGhpcy5sYWJTdGF0ZS5za3lUYXJnZXQgPT09ICdqdXBpdGVyJykge1xuICAgICAgLy8gUmVuZGVyIEp1cGl0ZXIgc3ByaXRlIGluIGNlbnRlclxuICAgICAgY29uc3QganVwU2l6ZSA9IE1hdGgubWF4KDM4LCByICogMC4yOCk7XG4gICAgICB0aGlzLmp1cGl0ZXJTcHJpdGVcbiAgICAgICAgLnNldFZpc2libGUodHJ1ZSlcbiAgICAgICAgLnNldFBvc2l0aW9uKGN4ICsgaml0dGVyWCwgY3kgKyBqaXR0ZXJZKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoanVwU2l6ZSwganVwU2l6ZSlcbiAgICAgICAgLnNldEFscGhhKE1hdGgubWF4KDAuMjIsIDEgLSB0aGlzLmxhYlN0YXRlLmZvZ0RlbnNpdHkgKiAwLjcyKSk7XG5cbiAgICAgIC8vIFJlbmRlciBKdXBpdGVyJ3MgNCBtb29ucyBmb3IgdGhlIGN1cnJlbnQgbmlnaHRcbiAgICAgIGNvbnN0IG5pZ2h0SWR4ID0gdGhpcy5sYWJTdGF0ZS5qdXBpdGVyTmlnaHRJbmRleDtcbiAgICAgIGNvbnN0IG5pZ2h0ID0gSlVQSVRFUl9OSUdIVFNbbmlnaHRJZHhdO1xuICAgICAgY29uc3Qgc2tldGNoZWQgPSB0aGlzLmxhYlN0YXRlLmp1cGl0ZXJTa2V0Y2hlZFtuaWdodElkeF07XG4gICAgICB0aGlzLm1vb25Qb3NpdGlvbnMgPSBbXTtcblxuICAgICAgLy8gRmFpbnQgZXF1YXRvcmlhbCBndWlkZSBsaW5lXG4gICAgICB0aGlzLmZnR2Z4LmxpbmVTdHlsZSgxLCAweGYwYzk2ZSwgMC4xNik7XG4gICAgICB0aGlzLmZnR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5mZ0dmeC5tb3ZlVG8oY3ggLSByICogMC44OCwgY3kpO1xuICAgICAgdGhpcy5mZ0dmeC5saW5lVG8oY3ggKyByICogMC44OCwgY3kpO1xuICAgICAgdGhpcy5mZ0dmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAgIG5pZ2h0Lm1vb25zLmZvckVhY2goKG5vcm1PZmZzZXQsIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBteCA9IGN4ICsgbm9ybU9mZnNldCAqIChyICogMC44MikgKyBqaXR0ZXJYO1xuICAgICAgICBjb25zdCBteSA9IGN5ICsgKGlkeCAlIDIgPT09IDAgPyAtMiA6IDIpICsgaml0dGVyWTtcbiAgICAgICAgdGhpcy5tb29uUG9zaXRpb25zLnB1c2goeyB4OiBteCwgeTogbXksIGluZGV4OiBpZHggfSk7XG5cbiAgICAgICAgY29uc3QgaXNTa2V0Y2hlZCA9IHNrZXRjaGVkW2lkeF07XG4gICAgICAgIGNvbnN0IHZpc0FscGhhID0gTWF0aC5tYXgoMC4xOCwgMSAtIHRoaXMubGFiU3RhdGUuZm9nRGVuc2l0eSAqIDAuODIpO1xuXG4gICAgICAgIC8vIFNvZnQgc3RhcmxpZ2h0IGdsb3dcbiAgICAgICAgdGhpcy5mZ0dmeC5maWxsU3R5bGUoaXNTa2V0Y2hlZCA/IDB4ZmZkZjczIDogMHhlZWY1ZmYsIHZpc0FscGhhICogMC4zNSk7XG4gICAgICAgIHRoaXMuZmdHZnguZmlsbENpcmNsZShteCwgbXksIGlzU2tldGNoZWQgPyAxMSA6IDgpO1xuICAgICAgICAvLyBDb3JlIG1vb24gZG90XG4gICAgICAgIHRoaXMuZmdHZnguZmlsbFN0eWxlKGlzU2tldGNoZWQgPyAweGZmZWY5ZSA6IDB4ZmZmZmZmLCB2aXNBbHBoYSk7XG4gICAgICAgIHRoaXMuZmdHZnguZmlsbENpcmNsZShteCwgbXksIDQuMik7XG5cbiAgICAgICAgLy8gUHVsc2luZyByZXRpY2xlIG9uIHVuc2tldGNoZWQgbW9vbnMgZHVyaW5nIENyaXNwIEFpclxuICAgICAgICBpZiAoIWlzU2tldGNoZWQgJiYgdGhpcy5sYWJTdGF0ZS5pc0NyaXNwQWlyKSB7XG4gICAgICAgICAgY29uc3QgcHVsc2VSID0gMTIgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA1ICsgaWR4KSAqIDM7XG4gICAgICAgICAgdGhpcy5mZ0dmeC5saW5lU3R5bGUoMS44LCAweGZmZGY3MywgMC44Mik7XG4gICAgICAgICAgdGhpcy5mZ0dmeC5zdHJva2VDaXJjbGUobXgsIG15LCBwdWxzZVIpO1xuICAgICAgICB9IGVsc2UgaWYgKGlzU2tldGNoZWQpIHtcbiAgICAgICAgICB0aGlzLmZnR2Z4LmxpbmVTdHlsZSgyLCAweGZmZGY3MywgMC45KTtcbiAgICAgICAgICB0aGlzLmZnR2Z4LnN0cm9rZUNpcmNsZShteCwgbXksIDkpO1xuICAgICAgICB9XG4gICAgICB9KTtcblxuICAgICAgLy8gV2VzdCAvIEVhc3QgZXllcGllY2UgY2FyZGluYWwgbGFiZWxzXG4gICAgICB0aGlzLmxhYmVsVGV4dHNbMF0uc2V0VGV4dCgnVycpLnNldFBvc2l0aW9uKGN4IC0gciArIDE4LCBjeSAtIDE0KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5sYWJlbFRleHRzWzFdLnNldFRleHQoJ0UnKS5zZXRQb3NpdGlvbihjeCArIHIgLSAxOCwgY3kgLSAxNCkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gUmVuZGVyIFZlbnVzIHdpdGggYWNjdXJhdGUgcGhhc2UgJiBhcHBhcmVudCBkaWFtZXRlciFcbiAgICAgIGNvbnN0IHBoYXNlRGF0YSA9IFZFTlVTX1BIQVNFU1t0aGlzLmxhYlN0YXRlLnZlbnVzQ3ljbGVJbmRleF07XG4gICAgICBjb25zdCBzY2FsZUZhY3RvciA9IHIgLyAxNzA7XG4gICAgICBjb25zdCB2UmFkaXVzID0gTWF0aC5tYXgoMTQsIHBoYXNlRGF0YS5hcHBhcmVudFJhZGl1cyAqIHNjYWxlRmFjdG9yKTtcbiAgICAgIGNvbnN0IHZpc0FscGhhID0gTWF0aC5tYXgoMC4yLCAxIC0gdGhpcy5sYWJTdGF0ZS5mb2dEZW5zaXR5ICogMC43NSk7XG5cbiAgICAgIHRoaXMuZHJhd1ZlbnVzUGhhc2VEaXNjKFxuICAgICAgICB0aGlzLmZnR2Z4LFxuICAgICAgICBjeCArIGppdHRlclgsXG4gICAgICAgIGN5ICsgaml0dGVyWSxcbiAgICAgICAgdlJhZGl1cyxcbiAgICAgICAgcGhhc2VEYXRhLmlsbHVtaW5hdGlvbixcbiAgICAgICAgdmlzQWxwaGFcbiAgICAgICk7XG5cbiAgICAgIGlmICh0aGlzLmxhYlN0YXRlLnZlbnVzUmVjb3JkZWRbcGhhc2VEYXRhLmlkXSkge1xuICAgICAgICBjb25zdCBwdWxzZSA9IDAuNTUgKyAwLjQ1ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNCk7XG4gICAgICAgIHRoaXMuZmdHZngubGluZVN0eWxlKDIuNSwgMHhmZmRmNzMsIHB1bHNlKTtcbiAgICAgICAgdGhpcy5mZ0dmeC5zdHJva2VDaXJjbGUoY3gsIGN5LCB2UmFkaXVzICsgMTQpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFJvbGxpbmcgVmVuZXRpYW4gY2FuYWwgZm9nIGNsb3VkcyBjbGlwcGVkIG5pY2VseSBpbnNpZGUgZXllcGllY2UgY2lyY2xlXG4gICAgaWYgKHRoaXMubGFiU3RhdGUuZm9nRGVuc2l0eSA+IDAuMDgpIHtcbiAgICAgIGNvbnN0IGZkID0gdGhpcy5sYWJTdGF0ZS5mb2dEZW5zaXR5O1xuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCA2OyBpKyspIHtcbiAgICAgICAgY29uc3QgZHJpZnQgPSAoKHRoaXMuZWxhcHNlZCAqICgxOCArIGkgKiA1KSArIGkgKiA3MykgJSAociAqIDIuMikpIC0gciAqIDEuMTtcbiAgICAgICAgY29uc3QgZnkgPSBjeSArICgoaSAtIDIuNSkgLyAzKSAqIHIgKiAwLjcyO1xuICAgICAgICBjb25zdCBmeCA9IGN4ICsgZHJpZnQgKiAwLjU1O1xuICAgICAgICBjb25zdCBjbG91ZFIgPSBNYXRoLm1pbihyICogMC41NSwgciAtIE1hdGguaHlwb3QoZnggLSBjeCwgZnkgLSBjeSkgKyAyOCk7XG4gICAgICAgIGlmIChjbG91ZFIgPiAxNikge1xuICAgICAgICAgIHRoaXMuZmdHZnguZmlsbFN0eWxlKDB4YThiNmM5LCBmZCAqIDAuMzQpO1xuICAgICAgICAgIHRoaXMuZmdHZnguZmlsbENpcmNsZShmeCwgZnksIGNsb3VkUiAqIDAuNjUpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICAvLyBPdmVyYWxsIG1pbGt5IHZlaWwgaW5zaWRlIGxlbnNcbiAgICAgIHRoaXMuZmdHZnguZmlsbFN0eWxlKDB4OTRhM2I4LCBmZCAqIDAuMzYpO1xuICAgICAgdGhpcy5mZ0dmeC5maWxsQ2lyY2xlKGN4LCBjeSwgciAtIDIpO1xuICAgIH1cblxuICAgIC8vIEV5ZXBpZWNlIGNyaXNwLWFpciBnbG93aW5nIGJyYXNzIHJpbSBpbmRpY2F0b3JcbiAgICBpZiAodGhpcy5sYWJTdGF0ZS5pc0NyaXNwQWlyKSB7XG4gICAgICBjb25zdCBnbG93ID0gMC40ICsgMC4zNSAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDQuNSk7XG4gICAgICB0aGlzLmZnR2Z4LmxpbmVTdHlsZSgzLCAweGZmZGY3MywgZ2xvdyk7XG4gICAgICB0aGlzLmZnR2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIHIgKyA0KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdWZW51c1BoYXNlRGlzYyhcbiAgICBncmFwaGljczogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIGN4OiBudW1iZXIsXG4gICAgY3k6IG51bWJlcixcbiAgICByYWRpdXM6IG51bWJlcixcbiAgICBpbGx1bWluYXRpb246IG51bWJlcixcbiAgICBhbHBoYTogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIC8vIFN1YnRsZSBvdXRlciBnbG93XG4gICAgZ3JhcGhpY3MuZmlsbFN0eWxlKDB4ZmZlZmMyLCBhbHBoYSAqIDAuMTYpO1xuICAgIGdyYXBoaWNzLmZpbGxDaXJjbGUoY3gsIGN5LCByYWRpdXMgKiAxLjM4KTtcblxuICAgIC8vIERhcmsgdW5saXQgbmlnaHQgc2lkZSBvZiBWZW51c1xuICAgIGdyYXBoaWNzLmZpbGxTdHlsZSgweDEzMWQzNSwgYWxwaGEpO1xuICAgIGdyYXBoaWNzLmZpbGxDaXJjbGUoY3gsIGN5LCByYWRpdXMpO1xuXG4gICAgLy8gTGl0IHNpZGUgcmVuZGVyZWQgdmlhIGhvcml6b250YWwgc2NhbmxpbmUgY2hvcmRzIGZvciBleGFjdCBhc3Ryb25vbWljYWwgdGVybWluYXRvciFcbiAgICAvLyBpbGx1bWluYXRpb24gaW4gWzAuLjFdOiByaWdodCBsaW1iIGlzIHN1bmxpdDsgdGVybWluYXRvciB4ID0gcmFkaXVzICogKDEgLSAyICogaWxsdW1pbmF0aW9uKSAqIGNvcyh0aGV0YSlcbiAgICBjb25zdCBrID0gMSAtIDIgKiBQaGFzZXIuTWF0aC5DbGFtcChpbGx1bWluYXRpb24sIDAsIDEpO1xuICAgIGdyYXBoaWNzLmZpbGxTdHlsZSgweGZmZjFjNCwgYWxwaGEpO1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMTgsIE1hdGgucm91bmQocmFkaXVzICogMS42KSk7XG4gICAgZm9yIChsZXQgaSA9IC1zdGVwczsgaSA8PSBzdGVwczsgaSsrKSB7XG4gICAgICBjb25zdCBueSA9IGkgLyBzdGVwcztcbiAgICAgIGNvbnN0IGhhbGZXID0gTWF0aC5zcXJ0KE1hdGgubWF4KDAsIDEgLSBueSAqIG55KSk7XG4gICAgICBjb25zdCB4UmlnaHQgPSBjeCArIGhhbGZXICogcmFkaXVzO1xuICAgICAgY29uc3QgeExlZnQgPSBjeCArIGsgKiBoYWxmVyAqIHJhZGl1cztcbiAgICAgIGlmICh4UmlnaHQgPiB4TGVmdCkge1xuICAgICAgICBncmFwaGljcy5maWxsUmVjdCh4TGVmdCwgY3kgKyBueSAqIHJhZGl1cyAtIDAuOCwgeFJpZ2h0IC0geExlZnQsIDEuOCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRGVsaWNhdGUgbGltYiBvdXRsaW5lXG4gICAgZ3JhcGhpY3MubGluZVN0eWxlKDEuNSwgMHhmMGM5NmUsIGFscGhhICogMC42NSk7XG4gICAgZ3JhcGhpY3Muc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgcmFkaXVzKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyT3JiaXRhbE1vZGVscygpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IHRoaXMud3NYO1xuICAgIGNvbnN0IGN5ID0gdGhpcy53c1k7XG4gICAgY29uc3QgUiA9IHRoaXMud3NSICogMC44ODtcbiAgICBjb25zdCBnZW9tID0gdGhpcy5jb21wdXRlT3JiaXRhbEdlb21ldHJ5KCk7XG5cbiAgICAvLyBQYXJjaG1lbnQtZWRnZWQgY2VsZXN0aWFsIGNoYXJ0IGNpcmNsZVxuICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweDA5MTAyMiwgMC44OCk7XG4gICAgdGhpcy5nZnguZmlsbENpcmNsZShjeCwgY3ksIFIgKyAyNCk7XG4gICAgdGhpcy5nZngubGluZVN0eWxlKDIuNSwgMHhjOTk3M2IsIDAuOSk7XG4gICAgdGhpcy5nZnguc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgUiArIDI0KTtcbiAgICB0aGlzLmdmeC5saW5lU3R5bGUoMSwgMHhmMGM5NmUsIDAuMjUpO1xuICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIFIgKyAxNik7XG5cbiAgICBpZiAodGhpcy5sYWJTdGF0ZS5hY3RpdmVNb2RlbCA9PT0gJ3B0b2xlbWFpYycpIHtcbiAgICAgIC8vIFN1bidzIGRlZmVyZW50IGFyb3VuZCBFYXJ0aFxuICAgICAgdGhpcy5nZngubGluZVN0eWxlKDEuNSwgMHhmMGM5NmUsIDAuMzUpO1xuICAgICAgdGhpcy5nZnguc3Ryb2tlQ2lyY2xlKGN4LCBjeSwgUiAqIDAuOTIpO1xuICAgICAgLy8gRGVmZXJlbnQgb2YgVmVudXMncyBlcGljeWNsZSBjZW50ZXJcbiAgICAgIHRoaXMuZ2Z4LmxpbmVTdHlsZSgxLjUsIDB4OGVhOWQ4LCAwLjM1KTtcbiAgICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIFIgKiAwLjQ4KTtcbiAgICAgIC8vIEVhcnRoLVN1biBhbGlnbm1lbnQgbGluZVxuICAgICAgdGhpcy5nZngubGluZVN0eWxlKDEuMiwgMHhmMGM5NmUsIDAuMzUpO1xuICAgICAgdGhpcy5nZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLmdmeC5tb3ZlVG8oZ2VvbS5lYXJ0aFgsIGdlb20uZWFydGhZKTtcbiAgICAgIHRoaXMuZ2Z4LmxpbmVUbyhnZW9tLnN1blgsIGdlb20uc3VuWSk7XG4gICAgICB0aGlzLmdmeC5zdHJva2VQYXRoKCk7XG4gICAgICAvLyBWZW51cydzIEVwaWN5Y2xlIGNpcmNsZVxuICAgICAgdGhpcy5nZngubGluZVN0eWxlKDIsIDB4ZmZkZjczLCAwLjcyKTtcbiAgICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShnZW9tLmVwaWN5Y2xlQ2VudGVyWCwgZ2VvbS5lcGljeWNsZUNlbnRlclksIGdlb20uZXBpY3ljbGVSKTtcbiAgICAgIHRoaXMuZ2Z4LmZpbGxTdHlsZSgweGYwYzk2ZSwgMC43NSk7XG4gICAgICB0aGlzLmdmeC5maWxsQ2lyY2xlKGdlb20uZXBpY3ljbGVDZW50ZXJYLCBnZW9tLmVwaWN5Y2xlQ2VudGVyWSwgMyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIENvcGVybmljYW4gY29uY2VudHJpYyBvcmJpdHMgYXJvdW5kIFN1blxuICAgICAgdGhpcy5nZngubGluZVN0eWxlKDIsIDB4ZmZkZjczLCAwLjc4KTtcbiAgICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIFIgKiAwLjQ2KTsgLy8gVmVudXMgb3JiaXRcbiAgICAgIHRoaXMuZ2Z4LmxpbmVTdHlsZSgxLjgsIDB4NmVhNmQ4LCAwLjU1KTtcbiAgICAgIHRoaXMuZ2Z4LnN0cm9rZUNpcmNsZShjeCwgY3ksIFIgKiAwLjg3KTsgLy8gRWFydGggb3JiaXRcbiAgICB9XG5cbiAgICAvLyBTdW5saWdodCByYXkgKFN1biAtPiBWZW51cykgYW5kIFNpZ2h0bGluZSAoRWFydGggLT4gVmVudXMpXG4gICAgdGhpcy5mZ0dmeC5saW5lU3R5bGUoMS44LCAweGZmZGY3MywgMC41Mik7XG4gICAgdGhpcy5mZ0dmeC5iZWdpblBhdGgoKTtcbiAgICB0aGlzLmZnR2Z4Lm1vdmVUbyhnZW9tLnN1blgsIGdlb20uc3VuWSk7XG4gICAgdGhpcy5mZ0dmeC5saW5lVG8oZ2VvbS52ZW51c1gsIGdlb20udmVudXNZKTtcbiAgICB0aGlzLmZnR2Z4LnN0cm9rZVBhdGgoKTtcblxuICAgIHRoaXMuZmdHZngubGluZVN0eWxlKDEuOCwgMHg3YmMyZmYsIDAuNjUpO1xuICAgIHRoaXMuZmdHZnguYmVnaW5QYXRoKCk7XG4gICAgdGhpcy5mZ0dmeC5tb3ZlVG8oZ2VvbS5lYXJ0aFgsIGdlb20uZWFydGhZKTtcbiAgICB0aGlzLmZnR2Z4LmxpbmVUbyhnZW9tLnZlbnVzWCwgZ2VvbS52ZW51c1kpO1xuICAgIHRoaXMuZmdHZnguc3Ryb2tlUGF0aCgpO1xuXG4gICAgLy8gRHJhdyBTdW5cbiAgICB0aGlzLmZnR2Z4LmZpbGxTdHlsZSgweGZmZGY3MywgMC4yNSk7XG4gICAgdGhpcy5mZ0dmeC5maWxsQ2lyY2xlKGdlb20uc3VuWCwgZ2VvbS5zdW5ZLCAyNik7XG4gICAgdGhpcy5mZ0dmeC5maWxsU3R5bGUoMHhmNWI4M2QsIDEpO1xuICAgIHRoaXMuZmdHZnguZmlsbENpcmNsZShnZW9tLnN1blgsIGdlb20uc3VuWSwgMTYpO1xuICAgIHRoaXMuZmdHZnguZmlsbFN0eWxlKDB4ZmZmNWMwLCAxKTtcbiAgICB0aGlzLmZnR2Z4LmZpbGxDaXJjbGUoZ2VvbS5zdW5YIC0gMywgZ2VvbS5zdW5ZIC0gMywgNyk7XG5cbiAgICAvLyBEcmF3IEVhcnRoXG4gICAgdGhpcy5mZ0dmeC5maWxsU3R5bGUoMHgzYTc4YjUsIDEpO1xuICAgIHRoaXMuZmdHZnguZmlsbENpcmNsZShnZW9tLmVhcnRoWCwgZ2VvbS5lYXJ0aFksIDEyKTtcbiAgICB0aGlzLmZnR2Z4LmZpbGxTdHlsZSgweDYzYTY2OCwgMC45KTtcbiAgICB0aGlzLmZnR2Z4LmZpbGxDaXJjbGUoZ2VvbS5lYXJ0aFggLSAzLCBnZW9tLmVhcnRoWSAtIDIsIDQuNSk7XG4gICAgdGhpcy5mZ0dmeC5maWxsQ2lyY2xlKGdlb20uZWFydGhYICsgNCwgZ2VvbS5lYXJ0aFkgKyAzLCAzLjUpO1xuICAgIHRoaXMuZmdHZngubGluZVN0eWxlKDEuNSwgMHhhOGQ4ZmYsIDAuODUpO1xuICAgIHRoaXMuZmdHZnguc3Ryb2tlQ2lyY2xlKGdlb20uZWFydGhYLCBnZW9tLmVhcnRoWSwgMTIpO1xuXG4gICAgLy8gRHJhdyBWZW51cyB3aXRoIHN1bmxpdCBoZW1pc3BoZXJlIGZhY2luZyB0aGUgU3VuIVxuICAgIGNvbnN0IHN1bkRpciA9IE1hdGguYXRhbjIoZ2VvbS5zdW5ZIC0gZ2VvbS52ZW51c1ksIGdlb20uc3VuWCAtIGdlb20udmVudXNYKTtcbiAgICB0aGlzLmZnR2Z4LmZpbGxTdHlsZSgweDE2MjAzOCwgMSk7XG4gICAgdGhpcy5mZ0dmeC5maWxsQ2lyY2xlKGdlb20udmVudXNYLCBnZW9tLnZlbnVzWSwgMTApO1xuICAgIHRoaXMuZmdHZnguZmlsbFN0eWxlKDB4ZmZmMGJlLCAxKTtcbiAgICB0aGlzLmZnR2Z4LnNsaWNlKGdlb20udmVudXNYLCBnZW9tLnZlbnVzWSwgMTAsIHN1bkRpciAtIE1hdGguUEkgKiAwLjUsIHN1bkRpciArIE1hdGguUEkgKiAwLjUsIGZhbHNlKTtcbiAgICB0aGlzLmZnR2Z4LmZpbGxQYXRoKCk7XG4gICAgdGhpcy5mZ0dmeC5saW5lU3R5bGUoMS44LCAweGZmZGY3MywgMC45NSk7XG4gICAgdGhpcy5mZ0dmeC5zdHJva2VDaXJjbGUoZ2VvbS52ZW51c1gsIGdlb20udmVudXNZLCAxMCk7XG5cbiAgICAvLyBHb2xkZW4gc3RhcmxpZ2h0IHB1bHNlIGFyb3VuZCBwcm92ZW4gQ29wZXJuaWNhbiBnaWJib3VzL2Z1bGwgYWxpZ25tZW50XG4gICAgaWYgKFxuICAgICAgdGhpcy5sYWJTdGF0ZS5hY3RpdmVNb2RlbCA9PT0gJ2NvcGVybmljYW4nICYmXG4gICAgICAoZ2VvbS5waGFzZUlkID09PSAnZ2liYm91cycgfHwgZ2VvbS5waGFzZUlkID09PSAnZnVsbCcpXG4gICAgKSB7XG4gICAgICBjb25zdCBwdWxzZSA9IDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDYpO1xuICAgICAgdGhpcy5mZ0dmeC5saW5lU3R5bGUoMywgMHhmZmRmNzMsIHB1bHNlKTtcbiAgICAgIHRoaXMuZmdHZnguc3Ryb2tlQ2lyY2xlKGdlb20udmVudXNYLCBnZW9tLnZlbnVzWSwgMTcgKyBwdWxzZSAqIDUpO1xuICAgIH1cblxuICAgIC8vIExhYmVscyBmb3IgU3VuLCBFYXJ0aCwgVmVudXNcbiAgICB0aGlzLmxhYmVsVGV4dHNbMF0uc2V0VGV4dCgnU3VuJykuc2V0UG9zaXRpb24oZ2VvbS5zdW5YLCBnZW9tLnN1blkgKyAyNikuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLmxhYmVsVGV4dHNbMV0uc2V0VGV4dCgnRWFydGgnKS5zZXRQb3NpdGlvbihnZW9tLmVhcnRoWCwgZ2VvbS5lYXJ0aFkgKyAyMikuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLmxhYmVsVGV4dHNbMl0uc2V0VGV4dCgnVmVudXMnKS5zZXRQb3NpdGlvbihnZW9tLnZlbnVzWCwgZ2VvbS52ZW51c1kgLSAxOSkuc2V0VmlzaWJsZSh0cnVlKTtcblxuICAgIC8vIFByZWRpY3RlZCBWaWV3IGZyb20gRWFydGggbWluaS1leWVwaWVjZSBpbnNldCAoYm90dG9tLWxlZnQgb2Ygd29ya3NwYWNlKVxuICAgIGNvbnN0IGluc2V0UiA9IE1hdGgubWF4KDMyLCBNYXRoLm1pbig0NCwgdGhpcy53c1IgKiAwLjIyKSk7XG4gICAgY29uc3QgaW5zZXRYID0gTWF0aC5tYXgoaW5zZXRSICsgMTgsIGN4IC0gUiAtIDE4KTtcbiAgICBjb25zdCBpbnNldFkgPSBNYXRoLm1pbih0aGlzLnNjYWxlLmhlaWdodCAtIGluc2V0UiAtIDMwLCBjeSArIFIgLSAxMCk7XG5cbiAgICB0aGlzLmZnR2Z4LmZpbGxTdHlsZSgweDA4MGUxZCwgMC45NSk7XG4gICAgdGhpcy5mZ0dmeC5maWxsQ2lyY2xlKGluc2V0WCwgaW5zZXRZLCBpbnNldFIpO1xuICAgIHRoaXMuZmdHZngubGluZVN0eWxlKDIuNSwgMHhjOTk3M2IsIDEpO1xuICAgIHRoaXMuZmdHZnguc3Ryb2tlQ2lyY2xlKGluc2V0WCwgaW5zZXRZLCBpbnNldFIpO1xuXG4gICAgY29uc3QgYXBwYXJlbnRSID0gUGhhc2VyLk1hdGguQ2xhbXAoKDEuMTUgLSBnZW9tLmRpc3ROb3JtKSAqIGluc2V0UiAqIDAuNjIsIDgsIGluc2V0UiAqIDAuNTgpO1xuICAgIHRoaXMuZHJhd1ZlbnVzUGhhc2VEaXNjKHRoaXMuZmdHZngsIGluc2V0WCwgaW5zZXRZLCBhcHBhcmVudFIsIGdlb20uaWxsdW1pbmF0aW9uLCAxKTtcblxuICAgIGNvbnN0IHBoYXNlTmFtZSA9XG4gICAgICBnZW9tLnBoYXNlSWQgPT09ICduZXcnXG4gICAgICAgID8gJ05ldydcbiAgICAgICAgOiBnZW9tLnBoYXNlSWQuY2hhckF0KDApLnRvVXBwZXJDYXNlKCkgKyBnZW9tLnBoYXNlSWQuc2xpY2UoMSk7XG4gICAgdGhpcy5pbnNldExhYmVsLnNldFBvc2l0aW9uKGluc2V0WCwgaW5zZXRZIC0gaW5zZXRSIC0gMTIpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5pbnNldFN1YkxhYmVsXG4gICAgICAuc2V0VGV4dChgJHtwaGFzZU5hbWV9ICgke01hdGgucm91bmQoZ2VvbS5pbGx1bWluYXRpb24gKiAxMDApfSUpYClcbiAgICAgIC5zZXRQb3NpdGlvbihpbnNldFgsIGluc2V0WSArIGluc2V0UiArIDEzKVxuICAgICAgLnNldFZpc2libGUodHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNwYXJrc0FuZFB1bHNlcygpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wdWxzZXMpIHtcbiAgICAgIHRoaXMuZmdHZngubGluZVN0eWxlKDMsIHAuY29sb3IsIE1hdGgubWF4KDAsIHAuYWxwaGEpKTtcbiAgICAgIHRoaXMuZmdHZnguc3Ryb2tlQ2lyY2xlKHAueCwgcC55LCBwLnIpO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IHNwIG9mIHRoaXMuc3BhcmtzKSB7XG4gICAgICBjb25zdCBhID0gMSAtIHNwLmxpZmUgLyBzcC5tYXhMaWZlO1xuICAgICAgdGhpcy5mZ0dmeC5maWxsU3R5bGUoc3AuY29sb3IsIGEpO1xuICAgICAgdGhpcy5mZ0dmeC5maWxsQ2lyY2xlKHNwLngsIHNwLnksIHNwLnNpemUpO1xuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IERFRkVOU0VfUVVFU1RJT05TLCBKVVBJVEVSX05JR0hUUywgVkVOVVNfUEhBU0VTIH0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IHNvdW5kIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQgeyBMYWJTdGF0ZSwgTW9kZWxUeXBlLCBTa3lUYXJnZXQsIFN0YWdlSWQsIFZlbnVzUGhhc2VJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFVJQWN0aW9ucyB7XG4gIG9uU3RhcnRHYW1lOiAoKSA9PiB2b2lkO1xuICBvblNlbGVjdFN0YWdlOiAoc3RhZ2U6IFN0YWdlSWQpID0+IHZvaWQ7XG4gIG9uU2VsZWN0U2t5VGFyZ2V0OiAodGFyZ2V0OiBTa3lUYXJnZXQpID0+IHZvaWQ7XG4gIG9uU2VsZWN0SnVwaXRlck5pZ2h0OiAoaWR4OiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uU2tldGNoSnVwaXRlck1vb246IChuaWdodElkeDogbnVtYmVyLCBtb29uSWR4OiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uU2VsZWN0VmVudXNQaGFzZUFuc3dlcjogKHBoYXNlOiBWZW51c1BoYXNlSWQpID0+IHZvaWQ7XG4gIG9uQ2xlYXJGb2c6ICgpID0+IHZvaWQ7XG4gIG9uU2VsZWN0TW9kZWw6IChtb2RlbDogTW9kZWxUeXBlKSA9PiB2b2lkO1xuICBvblRvZ2dsZU1vZGVsUGxheTogKCkgPT4gdm9pZDtcbiAgb25TdGVwT3JiaXQ6ICgpID0+IHZvaWQ7XG4gIG9uU2V0T3JiaXRBbmdsZTogKGFuZ2xlUmFkOiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uTG9nUHJvb2Y6IChwcm9vZjogJ2p1cGl0ZXInIHwgJ3B0b2xlbWFpYycgfCAnY29wZXJuaWNhbicpID0+IHZvaWQ7XG4gIG9uQW5zd2VyRGVmZW5zZTogKG9wdGlvbklkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbiAgZ2V0TW9kZWxSZWFkb3V0OiAoKSA9PiB7IHBoYXNlOiBzdHJpbmc7IGlsbHVtaW5hdGlvbjogbnVtYmVyIH07XG59XG5cbmV4cG9ydCBjbGFzcyBOb3RlYm9va1VJIHtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB1aVJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndWktcm9vdCcpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgc2NvcmVQaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Njb3JlLXBpbGwnKSE7XG4gIHByaXZhdGUgb2JqZWN0aXZlQmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29iamVjdGl2ZS1iYW5uZXInKSE7XG4gIHByaXZhdGUgdG9hc3RCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9hc3QtYmFubmVyJykhO1xuICBwcml2YXRlIGRlZmVuc2VTbG90ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2RlZmVuc2Utc3RhZ2Utc2xvdCcpITtcbiAgcHJpdmF0ZSBub3RlYm9va1RpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ25vdGVib29rLXRpdGxlJykhO1xuICBwcml2YXRlIG5vdGVib29rRGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdub3RlYm9vay1kYXRlJykhO1xuICBwcml2YXRlIG5vdGVib29rQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdub3RlYm9vay1ib2R5JykhO1xuICBwcml2YXRlIHN0YWdlVGFicyA9IEFycmF5LmZyb20oZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5zdGFnZS10YWInKSk7XG5cbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhY3Rpb25zOiBVSUFjdGlvbnM7XG5cbiAgY29uc3RydWN0b3IoYWN0aW9uczogVUlBY3Rpb25zKSB7XG4gICAgdGhpcy5hY3Rpb25zID0gYWN0aW9ucztcblxuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5pbml0QW5kVW5sb2NrKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgc291bmQucGFnZSgpO1xuICAgICAgdGhpcy5hY3Rpb25zLm9uU3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5pbml0QW5kVW5sb2NrKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgY29uc3QgbXV0ZWQgPSBzb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCB0YWIgb2YgdGhpcy5zdGFnZVRhYnMpIHtcbiAgICAgIHRhYi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3Qgc3RhZ2UgPSB0YWIuZGF0YXNldC5zdGFnZSBhcyBTdGFnZUlkO1xuICAgICAgICBpZiAoIXN0YWdlKSByZXR1cm47XG4gICAgICAgIHNvdW5kLnBhZ2UoKTtcbiAgICAgICAgdGhpcy5hY3Rpb25zLm9uU2VsZWN0U3RhZ2Uoc3RhZ2UpO1xuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChtc2c6IHN0cmluZyk6IHZvaWQge1xuICAgIHRoaXMudG9hc3RCYW5uZXIudGV4dENvbnRlbnQgPSBtc2c7XG4gICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB9LCAyODAwKTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc3RhdGU6IExhYlN0YXRlKTogdm9pZCB7XG4gICAgLy8gVGl0bGUgdnMgQWN0aXZlIEhVRFxuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgdGhpcy51aVJvb3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy51aVJvb3QuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICBjb25zdCBwcm9vZnNDb3VudCA9XG4gICAgICAoc3RhdGUucHJvb2ZKdXBpdGVyID8gMSA6IDApICtcbiAgICAgIChzdGF0ZS5wcm9vZlB0b2xlbWFpY0ZhaWxzID8gMSA6IDApICtcbiAgICAgIChzdGF0ZS5wcm9vZkNvcGVybmljYW5NYXRjaGVzID8gMSA6IDApO1xuXG4gICAgdGhpcy5zY29yZVBpbGwudGV4dENvbnRlbnQgPSBgUHJvb2ZzOiAke3Byb29mc0NvdW50fSAvIDMgXHUyMDIyICR7c3RhdGUuc2NvcmV9IHB0c2A7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gc291bmQuaXNNdXRlZCgpID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG5cbiAgICAvLyBVcGRhdGUgdG9wIHRhYnNcbiAgICBmb3IgKGNvbnN0IHRhYiBvZiB0aGlzLnN0YWdlVGFicykge1xuICAgICAgY29uc3QgcyA9IHRhYi5kYXRhc2V0LnN0YWdlIGFzIFN0YWdlSWQ7XG4gICAgICB0YWIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3RhdGUuc3RhZ2UgPT09IHMpO1xuICAgICAgY29uc3QgaXNEb25lID1cbiAgICAgICAgKHMgPT09ICdsZW5zJyAmJiBzdGF0ZS5sZW5zQ29tcGxldGUpIHx8XG4gICAgICAgIChzID09PSAnb2JzZXJ2ZScgJiYgc3RhdGUuanVwaXRlckNvbXBsZXRlICYmIHN0YXRlLnZlbnVzQ29tcGxldGUpIHx8XG4gICAgICAgIChzID09PSAnbW9kZWxzJyAmJiBwcm9vZnNDb3VudCA9PT0gMykgfHxcbiAgICAgICAgKHMgPT09ICdkZWZlbnNlJyAmJiBzdGF0ZS52aWN0b3J5KTtcbiAgICAgIHRhYi5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgaXNEb25lKTtcblxuICAgICAgLy8gVW5sb2NrIHByb2dyZXNzaW9uIHNtb290aGx5XG4gICAgICBjb25zdCB1bmxvY2tlZCA9XG4gICAgICAgIHMgPT09ICdsZW5zJyB8fFxuICAgICAgICAocyA9PT0gJ29ic2VydmUnICYmIHN0YXRlLmxlbnNDb21wbGV0ZSkgfHxcbiAgICAgICAgKHMgPT09ICdtb2RlbHMnICYmIChzdGF0ZS5qdXBpdGVyQ29tcGxldGUgfHwgc3RhdGUudmVudXNDb21wbGV0ZSkpIHx8XG4gICAgICAgIChzID09PSAnZGVmZW5zZScgJiYgcHJvb2ZzQ291bnQgPT09IDMpO1xuICAgICAgdGFiLmRpc2FibGVkID0gIXVubG9ja2VkO1xuICAgIH1cblxuICAgIHRoaXMuZGVmZW5zZVNsb3QuaW5uZXJIVE1MID0gJyc7XG5cbiAgICBpZiAoc3RhdGUuc3RhZ2UgPT09ICdsZW5zJykge1xuICAgICAgdGhpcy5yZW5kZXJMZW5zU3RhZ2Uoc3RhdGUpO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc3RhZ2UgPT09ICdvYnNlcnZlJykge1xuICAgICAgdGhpcy5yZW5kZXJPYnNlcnZlU3RhZ2Uoc3RhdGUpO1xuICAgIH0gZWxzZSBpZiAoc3RhdGUuc3RhZ2UgPT09ICdtb2RlbHMnKSB7XG4gICAgICB0aGlzLnJlbmRlck1vZGVsc1N0YWdlKHN0YXRlLCBwcm9vZnNDb3VudCk7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5zdGFnZSA9PT0gJ2RlZmVuc2UnKSB7XG4gICAgICB0aGlzLnJlbmRlckRlZmVuc2VTdGFnZShzdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJMZW5zU3RhZ2Uoc3RhdGU6IExhYlN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgaXNUb3VjaCA9IHdpbmRvdy5tYXRjaE1lZGlhKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgdGhpcy5vYmplY3RpdmVCYW5uZXIuaW5uZXJIVE1MID0gc3RhdGUubGVuc0NvbXBsZXRlXG4gICAgICA/ICc8c3Ryb25nPkxlbnMgUmVhZHkhPC9zdHJvbmc+IFlvdXIgMjBcdTAwRDcgb2JqZWN0aXZlIGdsYXNzIGlzIHNwb3RsZXNzLiBBZHZhbmNlIHRvIHRoZSA8c3Ryb25nPk5pZ2h0IFNreSBMb2c8L3N0cm9uZz4uJ1xuICAgICAgOiBgPHN0cm9uZz5Xb3Jrc2hvcCBHb2FsOjwvc3Ryb25nPiAke2lzVG91Y2ggPyAnUnViIHlvdXIgZmluZ2VyJyA6ICdDbGljayBhbmQgZHJhZyd9IGFjcm9zcyB0aGUgZ2xhc3MgbGVucyBkaXNjIHRvIHBvbGlzaCBhd2F5IHNjcmF0Y2hlcyBiZWZvcmUgbmlnaHRmYWxsLmA7XG5cbiAgICB0aGlzLm5vdGVib29rVGl0bGUudGV4dENvbnRlbnQgPSAnSS4gTGVucyBXb3Jrc2hvcCc7XG4gICAgdGhpcy5ub3RlYm9va0RhdGUudGV4dENvbnRlbnQgPSAnRGF5dGltZSBcdTIwMjIgUGFkdWEnO1xuXG4gICAgY29uc3QgY2xhcml0eSA9IE1hdGgucm91bmQoc3RhdGUubGVuc0NsYXJpdHkpO1xuICAgIGNvbnN0IG1hZyA9ICgzICsgKGNsYXJpdHkgLyAxMDApICogMTcpLnRvRml4ZWQoMSk7XG5cbiAgICB0aGlzLm5vdGVib29rQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibmItc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibmItc2VjdGlvbi10aXRsZVwiPjxzcGFuPk9wdGljYWwgQ2xhcml0eTwvc3Bhbj48c3Bhbj4ke2NsYXJpdHl9JTwvc3Bhbj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+PGRpdiBjbGFzcz1cIm1ldGVyLWZpbGwgJHtjbGFyaXR5ID49IDEwMCA/ICdjcmlzcCcgOiAnJ31cIiBzdHlsZT1cIndpZHRoOiR7Y2xhcml0eX0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyb3ctYmV0d2VlblwiPlxuICAgICAgICAgIDxzcGFuPk1hZ25pZmljYXRpb246ICR7bWFnfVx1MDBENzwvc3Bhbj5cbiAgICAgICAgICA8c3Bhbj4ke2NsYXJpdHkgPj0gMTAwID8gJ1x1MjYwNSBDcnlzdGFsIENsZWFyJyA6ICdHcmluZGluZyBHbGFzcy4uLid9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb24tdGl0bGVcIj48c3Bhbj5OYXR1cmFsIFBoaWxvc29waGVyXHUyMDE5cyBOb3RlPC9zcGFuPjwvZGl2PlxuICAgICAgICA8cCBjbGFzcz1cIm5iLWNvcHlcIj5cbiAgICAgICAgICBPcmRpbmFyeSBzcHlnbGFzc2VzIG1hZ25pZnkgYmFyZWx5IDNcdTAwRDcuIEJ5IGhhbmQtcG9saXNoaW5nIG91ciBWZW5ldGlhbiBnbGFzcyBkaXNjIHRvIDIwXHUwMEQ3IHBvd2VyLCBKdXBpdGVyXHUyMDE5cyBmYWludCBjb21wYW5pb25zIGFuZCBWZW51c1x1MjAxOXMgaGlkZGVuIHBoYXNlcyB3aWxsIGNvbWUgaW50byBjcmlzcCBmb2N1cyB0b25pZ2h0LlxuICAgICAgICA8L3A+XG4gICAgICA8L2Rpdj5cbiAgICAgICR7XG4gICAgICAgIHN0YXRlLmxlbnNDb21wbGV0ZVxuICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJuYi1uZXh0LW5pZ2h0XCIgY2xhc3M9XCJidG4tcHJpbWFyeSBidG4tZ29sZFwiIHR5cGU9XCJidXR0b25cIj5Nb3VudCBMZW5zICYgT2JzZXJ2ZSBOaWdodCBTa3kgXHUyMTkyPC9idXR0b24+YFxuICAgICAgICAgIDogJydcbiAgICAgIH1cbiAgICBgO1xuXG4gICAgY29uc3QgbmV4dEJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCduYi1uZXh0LW5pZ2h0Jyk7XG4gICAgaWYgKG5leHRCdG4pIHtcbiAgICAgIG5leHRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHNvdW5kLnBhZ2UoKTtcbiAgICAgICAgdGhpcy5hY3Rpb25zLm9uU2VsZWN0U3RhZ2UoJ29ic2VydmUnKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyT2JzZXJ2ZVN0YWdlKHN0YXRlOiBMYWJTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGFpclBjdCA9IE1hdGgucm91bmQoKDEgLSBzdGF0ZS5mb2dEZW5zaXR5KSAqIDEwMCk7XG4gICAgY29uc3QgYWlyU3RhdHVzID0gc3RhdGUuaXNDcmlzcEFpciA/ICdDUklTUCBBSVIgXHUyMDE0IFNLRVRDSCBOT1cnIDogJ0NBTkFMIEZPRyBcdTIwMTQgV0FJVCc7XG5cbiAgICB0aGlzLm5vdGVib29rVGl0bGUudGV4dENvbnRlbnQgPSAnSUkuIE5pZ2h0IFNreSBMb2cnO1xuICAgIHRoaXMubm90ZWJvb2tEYXRlLnRleHRDb250ZW50ID1cbiAgICAgIHN0YXRlLnNreVRhcmdldCA9PT0gJ2p1cGl0ZXInXG4gICAgICAgID8gSlVQSVRFUl9OSUdIVFNbc3RhdGUuanVwaXRlck5pZ2h0SW5kZXhdLmRhdGVcbiAgICAgICAgOiBWRU5VU19QSEFTRVNbc3RhdGUudmVudXNDeWNsZUluZGV4XS5kYXRlO1xuXG4gICAgaWYgKHN0YXRlLnNreVRhcmdldCA9PT0gJ2p1cGl0ZXInKSB7XG4gICAgICBjb25zdCByZW0gPSBzdGF0ZS5qdXBpdGVyU2tldGNoZWRbc3RhdGUuanVwaXRlck5pZ2h0SW5kZXhdLmZpbHRlcigodikgPT4gIXYpLmxlbmd0aDtcbiAgICAgIHRoaXMub2JqZWN0aXZlQmFubmVyLmlubmVySFRNTCA9IHN0YXRlLmp1cGl0ZXJDb21wbGV0ZVxuICAgICAgICA/ICc8c3Ryb25nPkp1cGl0ZXIgQ29tcGxldGUhPC9zdHJvbmc+IFN3aXRjaCB0YXJnZXQgdG8gPHN0cm9uZz5WZW51czwvc3Ryb25nPiB0byByZWNvcmQgaXRzIHBoYXNlcy4nXG4gICAgICAgIDogc3RhdGUuaXNDcmlzcEFpclxuICAgICAgICA/IGA8c3Ryb25nPkNyaXNwIEFpciBXaW5kb3chPC9zdHJvbmc+IENsaWNrIHRoZSA8c3Ryb25nPiR7cmVtfSBnbG93aW5nIG1vb24ke3JlbSA9PT0gMSA/ICcnIDogJ3MnfTwvc3Ryb25nPiBpbnNpZGUgdGhlIGV5ZXBpZWNlIChvciBjbGljayBiZWxvdykgdG8gaW5rICR7SlVQSVRFUl9OSUdIVFNbc3RhdGUuanVwaXRlck5pZ2h0SW5kZXhdLmxhYmVsfS5gXG4gICAgICAgIDogJzxzdHJvbmc+Q2FuYWwgRm9nIFJvbGxpbmcgSW46PC9zdHJvbmc+IFdhaXQgZm9yIGNyaXNwIGFpciAob3IgdGFwIFdhaXQgZm9yIENsZWFyIEFpcikgYmVmb3JlIHNrZXRjaGluZy4nO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBjdXJQaGFzZSA9IFZFTlVTX1BIQVNFU1tzdGF0ZS52ZW51c0N5Y2xlSW5kZXhdO1xuICAgICAgdGhpcy5vYmplY3RpdmVCYW5uZXIuaW5uZXJIVE1MID0gc3RhdGUudmVudXNDb21wbGV0ZVxuICAgICAgICA/ICc8c3Ryb25nPkFsbCBPYnNlcnZhdGlvbnMgTG9nZ2VkITwvc3Ryb25nPiBPcGVuIDxzdHJvbmc+SUlJLiBPcmJpdGFsIE1vZGVsczwvc3Ryb25nPiB0byB0ZXN0IFB0b2xlbXkgdnMuIENvcGVybmljdXMuJ1xuICAgICAgICA6IHN0YXRlLmlzQ3Jpc3BBaXJcbiAgICAgICAgPyBgPHN0cm9uZz5DcmlzcCBBaXIgV2luZG93ITwvc3Ryb25nPiBJbnNwZWN0IFZlbnVzICgke2N1clBoYXNlLmRhdGV9KSBhbmQgc3RhbXAgaXRzIG1hdGNoaW5nIHBoYXNlIGluIHlvdXIgbm90ZWJvb2suYFxuICAgICAgICA6ICc8c3Ryb25nPkNhbmFsIEZvZyBSb2xsaW5nIEluOjwvc3Ryb25nPiBXYWl0IGZvciBhIGNhbG0gcG9ja2V0IG9mIGNyaXNwIGFpciB0byByZWNvcmQgVmVudXNcdTIwMTlzIHBoYXNlLic7XG4gICAgfVxuXG4gICAgbGV0IHRhcmdldEh0bWwgPSAnJztcbiAgICBpZiAoc3RhdGUuc2t5VGFyZ2V0ID09PSAnanVwaXRlcicpIHtcbiAgICAgIGNvbnN0IHJvd3MgPSBKVVBJVEVSX05JR0hUUy5tYXAoKG4sIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBza2V0Y2hlZCA9IHN0YXRlLmp1cGl0ZXJTa2V0Y2hlZFtpZHhdO1xuICAgICAgICBjb25zdCBkb25lID0gc2tldGNoZWQuZXZlcnkoQm9vbGVhbik7XG4gICAgICAgIGNvbnN0IGFjdGl2ZSA9IGlkeCA9PT0gc3RhdGUuanVwaXRlck5pZ2h0SW5kZXg7XG4gICAgICAgIGNvbnN0IGRvdHMgPSBuLm1vb25zXG4gICAgICAgICAgLm1hcCgob2Zmc2V0LCBtSWR4KSA9PiB7XG4gICAgICAgICAgICBpZiAoIXNrZXRjaGVkW21JZHhdKSByZXR1cm4gJyc7XG4gICAgICAgICAgICBjb25zdCBsZWZ0UGN0ID0gNTAgKyBvZmZzZXQgKiA0NDtcbiAgICAgICAgICAgIHJldHVybiBgPHNwYW4gY2xhc3M9XCJuaWdodC1zdHJpcC1tb29uXCIgc3R5bGU9XCJsZWZ0OiR7bGVmdFBjdH0lXCI+PC9zcGFuPmA7XG4gICAgICAgICAgfSlcbiAgICAgICAgICAuam9pbignJyk7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm5pZ2h0LXJvdyAke2FjdGl2ZSA/ICdhY3RpdmUnIDogJyd9ICR7ZG9uZSA/ICdwcm92ZW4nIDogJyd9XCIgZGF0YS1uaWdodD1cIiR7aWR4fVwiPlxuICAgICAgICAgICAgPHNwYW4gc3R5bGU9XCJmb250LXNpemU6MTJweDtmb250LXdlaWdodDo3MDA7bWluLXdpZHRoOjUycHhcIj4ke24ubGFiZWx9PC9zcGFuPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5pZ2h0LXN0cmlwXCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwibmlnaHQtc3RyaXAtanVwXCI+PC9zcGFuPlxuICAgICAgICAgICAgICAke2RvdHN9XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEycHg7Zm9udC13ZWlnaHQ6NzAwO21pbi13aWR0aDoyOHB4O3RleHQtYWxpZ246cmlnaHRcIj4ke2RvbmUgPyAnXHUyNjA1JyA6IGAke3NrZXRjaGVkLmZpbHRlcihCb29sZWFuKS5sZW5ndGh9LzRgfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYDtcbiAgICAgIH0pLmpvaW4oJycpO1xuXG4gICAgICBjb25zdCBjdXJTa2V0Y2hlZCA9IHN0YXRlLmp1cGl0ZXJTa2V0Y2hlZFtzdGF0ZS5qdXBpdGVyTmlnaHRJbmRleF07XG4gICAgICBjb25zdCBuZXh0TW9vbklkeCA9IGN1clNrZXRjaGVkLmZpbmRJbmRleCgodikgPT4gIXYpO1xuXG4gICAgICB0YXJnZXRIdG1sID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwibmItc2VjdGlvblwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJuYi1zZWN0aW9uLXRpdGxlXCI+PHNwYW4+SnVwaXRlclx1MjAxOXMgNCBNb29uczwvc3Bhbj48c3Bhbj4ke3N0YXRlLmp1cGl0ZXJTa2V0Y2hlZC5maWx0ZXIoKGEpID0+IGEuZXZlcnkoQm9vbGVhbikpLmxlbmd0aH0vNCBOaWdodHM8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgJHtyb3dzfVxuICAgICAgICAgICR7XG4gICAgICAgICAgICAhc3RhdGUuanVwaXRlckNvbXBsZXRlICYmIG5leHRNb29uSWR4ID49IDBcbiAgICAgICAgICAgICAgPyBgPGJ1dHRvbiBpZD1cIm5iLWluay1tb29uXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCIgc3R5bGU9XCJ3aWR0aDoxMDAlO21hcmdpbi10b3A6NHB4XCIgdHlwZT1cImJ1dHRvblwiPkluayBOZXh0IE1vb24gaW4gRXllcGllY2UgKCR7bmV4dE1vb25JZHggKyAxfS80KTwvYnV0dG9uPmBcbiAgICAgICAgICAgICAgOiBgPHAgY2xhc3M9XCJuYi1jb3B5XCIgc3R5bGU9XCJtYXJnaW4tdG9wOjRweDtmb250LXdlaWdodDo3MDA7Y29sb3I6IzdhNGUwY1wiPlx1MjYwNSBGaW5kaW5nOiBUaGUgNCBtb29ucyBzaGlmdCBuaWdodGx5IGFyb3VuZCBKdXBpdGVyXHUyMDE0bm90IEVhcnRoITwvcD5gXG4gICAgICAgICAgfVxuICAgICAgICA8L2Rpdj5cbiAgICAgIGA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGN1clBoYXNlID0gVkVOVVNfUEhBU0VTW3N0YXRlLnZlbnVzQ3ljbGVJbmRleF07XG4gICAgICBjb25zdCByZWNvcmRlZENvdW50ID0gT2JqZWN0LnZhbHVlcyhzdGF0ZS52ZW51c1JlY29yZGVkKS5maWx0ZXIoQm9vbGVhbikubGVuZ3RoO1xuICAgICAgY29uc3QgYnV0dG9ucyA9IFZFTlVTX1BIQVNFUy5tYXAoKHApID0+IHtcbiAgICAgICAgY29uc3QgcmVjID0gc3RhdGUudmVudXNSZWNvcmRlZFtwLmlkXTtcbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwicGhhc2UtYnRuICR7cmVjID8gJ3JlY29yZGVkJyA6ICcnfVwiIGRhdGEtcGhhc2U9XCIke3AuaWR9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgPHNwYW4+JHtwLmxhYmVsfSR7cmVjID8gJyBcdTI3MTMnIDogJyd9PC9zcGFuPlxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICBgO1xuICAgICAgfSkuam9pbignJyk7XG5cbiAgICAgIHRhcmdldEh0bWwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJuYi1zZWN0aW9uXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb24tdGl0bGVcIj48c3Bhbj5QaGFzZXMgb2YgVmVudXM8L3NwYW4+PHNwYW4+JHtyZWNvcmRlZENvdW50fS80IExvZ2dlZDwvc3Bhbj48L2Rpdj5cbiAgICAgICAgICA8cCBjbGFzcz1cIm5iLWNvcHlcIiBzdHlsZT1cIm1hcmdpbi1ib3R0b206NnB4XCI+JHtzdGF0ZS52ZW51c0NvbXBsZXRlID8gJ1x1MjYwNSBDb21wbGV0ZSBjeWNsZSBsb2dnZWQ6IENyZXNjZW50LCBRdWFydGVyLCBHaWJib3VzLCBhbmQgRnVsbCEnIDogYE9ic2VydmluZyA8c3Ryb25nPiR7Y3VyUGhhc2UuZGF0ZX08L3N0cm9uZz46IFNlbGVjdCB0aGUgbWF0Y2hpbmcgcGhhc2Ugc2VlbiBpbiB0aGUgZXllcGllY2UuYH08L3A+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInBoYXNlLWdyaWRcIj4ke2J1dHRvbnN9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9XG5cbiAgICBjb25zdCBib3RoRG9uZSA9IHN0YXRlLmp1cGl0ZXJDb21wbGV0ZSAmJiBzdGF0ZS52ZW51c0NvbXBsZXRlO1xuXG4gICAgdGhpcy5ub3RlYm9va0JvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb24tdGl0bGVcIj48c3Bhbj5UZWxlc2NvcGUgVGFyZ2V0PC9zcGFuPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYnRuLWdyb3VwXCI+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cInRndC1qdXBpdGVyXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5ICR7c3RhdGUuc2t5VGFyZ2V0ID09PSAnanVwaXRlcicgPyAnYWN0aXZlJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj5KdXBpdGVyICR7c3RhdGUuanVwaXRlckNvbXBsZXRlID8gJ1x1MjYwNScgOiAnJ308L2J1dHRvbj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwidGd0LXZlbnVzXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5ICR7c3RhdGUuc2t5VGFyZ2V0ID09PSAndmVudXMnID8gJ2FjdGl2ZScgOiAnJ31cIiB0eXBlPVwiYnV0dG9uXCI+VmVudXMgJHtzdGF0ZS52ZW51c0NvbXBsZXRlID8gJ1x1MjYwNScgOiAnJ308L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb24tdGl0bGVcIj48c3Bhbj5BdG1vc3BoZXJpYyBTZWVpbmc8L3NwYW4+PHNwYW4gc3R5bGU9XCJjb2xvcjoke3N0YXRlLmlzQ3Jpc3BBaXIgPyAnIzJhNmU0YycgOiAnIzZjNzc4YSd9XCI+JHthaXJTdGF0dXN9PC9zcGFuPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItdHJhY2tcIj48ZGl2IGNsYXNzPVwibWV0ZXItZmlsbCAke3N0YXRlLmlzQ3Jpc3BBaXIgPyAnY3Jpc3AnIDogJ2ZvZyd9XCIgc3R5bGU9XCJ3aWR0aDoke2FpclBjdH0lXCI+PC9kaXY+PC9kaXY+XG4gICAgICAgICR7XG4gICAgICAgICAgIXN0YXRlLmlzQ3Jpc3BBaXJcbiAgICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJuYi13YWl0LWNsZWFyXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCIgc3R5bGU9XCJ3aWR0aDoxMDAlO21hcmdpbi10b3A6NHB4XCIgdHlwZT1cImJ1dHRvblwiPldhaXQgZm9yIENhbG0gQWlyPC9idXR0b24+YFxuICAgICAgICAgICAgOiAnJ1xuICAgICAgICB9XG4gICAgICA8L2Rpdj5cblxuICAgICAgJHt0YXJnZXRIdG1sfVxuXG4gICAgICAke1xuICAgICAgICBib3RoRG9uZVxuICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJuYi1nb3RvLW1vZGVsc1wiIGNsYXNzPVwiYnRuLXByaW1hcnkgYnRuLWdvbGRcIiB0eXBlPVwiYnV0dG9uXCI+VGVzdCBQbGFuZXRhcnkgTW9kZWxzIFx1MjE5MjwvYnV0dG9uPmBcbiAgICAgICAgICA6IHN0YXRlLmp1cGl0ZXJDb21wbGV0ZSAmJiBzdGF0ZS5za3lUYXJnZXQgPT09ICdqdXBpdGVyJ1xuICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJuYi1zd2l0Y2gtdmVudXNcIiBjbGFzcz1cImJ0bi1wcmltYXJ5XCIgdHlwZT1cImJ1dHRvblwiPkFpbSBUZWxlc2NvcGUgYXQgVmVudXMgXHUyMTkyPC9idXR0b24+YFxuICAgICAgICAgIDogJydcbiAgICAgIH1cbiAgICBgO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RndC1qdXBpdGVyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQuYnJhc3MoKTtcbiAgICAgIHRoaXMuYWN0aW9ucy5vblNlbGVjdFNreVRhcmdldCgnanVwaXRlcicpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0Z3QtdmVudXMnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5icmFzcygpO1xuICAgICAgdGhpcy5hY3Rpb25zLm9uU2VsZWN0U2t5VGFyZ2V0KCd2ZW51cycpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCduYi13YWl0LWNsZWFyJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hY3Rpb25zLm9uQ2xlYXJGb2coKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmItc3dpdGNoLXZlbnVzJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQuYnJhc3MoKTtcbiAgICAgIHRoaXMuYWN0aW9ucy5vblNlbGVjdFNreVRhcmdldCgndmVudXMnKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmItZ290by1tb2RlbHMnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5wYWdlKCk7XG4gICAgICB0aGlzLmFjdGlvbnMub25TZWxlY3RTdGFnZSgnbW9kZWxzJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLm5vdGVib29rQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignLm5pZ2h0LXJvdycpLmZvckVhY2goKHJvdykgPT4ge1xuICAgICAgcm93LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBpZHggPSBOdW1iZXIocm93LmRhdGFzZXQubmlnaHQpO1xuICAgICAgICBpZiAoIU51bWJlci5pc05hTihpZHgpKSB7XG4gICAgICAgICAgc291bmQuYnJhc3MoKTtcbiAgICAgICAgICB0aGlzLmFjdGlvbnMub25TZWxlY3RKdXBpdGVyTmlnaHQoaWR4KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmItaW5rLW1vb24nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBpZHggPSBzdGF0ZS5qdXBpdGVyTmlnaHRJbmRleDtcbiAgICAgIGNvbnN0IG5leHRNb29uID0gc3RhdGUuanVwaXRlclNrZXRjaGVkW2lkeF0uZmluZEluZGV4KCh2KSA9PiAhdik7XG4gICAgICBpZiAobmV4dE1vb24gPj0gMCkgdGhpcy5hY3Rpb25zLm9uU2tldGNoSnVwaXRlck1vb24oaWR4LCBuZXh0TW9vbik7XG4gICAgfSk7XG5cbiAgICB0aGlzLm5vdGVib29rQm9keS5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnBoYXNlLWJ0bicpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBwaGFzZSA9IGJ0bi5kYXRhc2V0LnBoYXNlIGFzIFZlbnVzUGhhc2VJZDtcbiAgICAgICAgaWYgKHBoYXNlKSB0aGlzLmFjdGlvbnMub25TZWxlY3RWZW51c1BoYXNlQW5zd2VyKHBoYXNlKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJNb2RlbHNTdGFnZShzdGF0ZTogTGFiU3RhdGUsIHByb29mc0NvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLm5vdGVib29rVGl0bGUudGV4dENvbnRlbnQgPSAnSUlJLiBPcmJpdGFsIE1vZGVscyc7XG4gICAgdGhpcy5ub3RlYm9va0RhdGUudGV4dENvbnRlbnQgPSAnRW1waXJpY2FsIFRlc3QnO1xuXG4gICAgY29uc3QgcmVhZG91dCA9IHRoaXMuYWN0aW9ucy5nZXRNb2RlbFJlYWRvdXQoKTtcbiAgICBjb25zdCBkZWcgPSBNYXRoLnJvdW5kKChzdGF0ZS5vcmJpdEFuZ2xlICogMTgwKSAvIE1hdGguUEkpO1xuXG4gICAgdGhpcy5vYmplY3RpdmVCYW5uZXIuaW5uZXJIVE1MID1cbiAgICAgIHByb29mc0NvdW50ID09PSAzXG4gICAgICAgID8gJzxzdHJvbmc+QWxsIDMgRW1waXJpY2FsIFByb29mcyBTZWFsZWQhPC9zdHJvbmc+IFByZXNlbnQgeW91ciBub3RlYm9vayBpbiA8c3Ryb25nPklWLiBUaGVzaXMgRGVmZW5zZTwvc3Ryb25nPi4nXG4gICAgICAgIDogJzxzdHJvbmc+TW9kZWwgVGVzdDo8L3N0cm9uZz4gUnVuIGJvdGggdGhlIDxzdHJvbmc+UHRvbGVtYWljPC9zdHJvbmc+IGFuZCA8c3Ryb25nPkNvcGVybmljYW48L3N0cm9uZz4gb3JiaXRzIHRvIHNlZSB3aGljaCBtb2RlbCBwaHlzaWNhbGx5IHJlcHJvZHVjZXMgVmVudXNcdTIwMTlzIEdpYmJvdXMgJiBGdWxsIHBoYXNlcyEnO1xuXG4gICAgY29uc3QgcHRvbFRlc3RlZCA9IHN0YXRlLnB0b2xlbWFpY09ic2VydmVkUGhhc2VzLmxlbmd0aCA+IDA7XG4gICAgY29uc3QgY29wSGFzR2liYm91c09yRnVsbCA9XG4gICAgICBzdGF0ZS5jb3Blcm5pY2FuT2JzZXJ2ZWRQaGFzZXMuaW5jbHVkZXMoJ2dpYmJvdXMnKSB8fFxuICAgICAgc3RhdGUuY29wZXJuaWNhbk9ic2VydmVkUGhhc2VzLmluY2x1ZGVzKCdmdWxsJyk7XG5cbiAgICB0aGlzLm5vdGVib29rQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwibmItc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwibmItc2VjdGlvbi10aXRsZVwiPjxzcGFuPlNlbGVjdCBQbGFuZXRhcnkgTW9kZWw8L3NwYW4+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJidG4tZ3JvdXBcIj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwibWRsLXB0b2xcIiBjbGFzcz1cImJ0bi1zZWNvbmRhcnkgJHtzdGF0ZS5hY3RpdmVNb2RlbCA9PT0gJ3B0b2xlbWFpYycgPyAnYWN0aXZlJyA6ICcnfVwiIHR5cGU9XCJidXR0b25cIj5QdG9sZW1haWMgKEdlb2NlbnRyaWMpPC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cIm1kbC1jb3BcIiBjbGFzcz1cImJ0bi1zZWNvbmRhcnkgJHtzdGF0ZS5hY3RpdmVNb2RlbCA9PT0gJ2NvcGVybmljYW4nID8gJ2FjdGl2ZScgOiAnJ31cIiB0eXBlPVwiYnV0dG9uXCI+Q29wZXJuaWNhbiAoSGVsaW9jZW50cmljKTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInJvdy1iZXR3ZWVuXCIgc3R5bGU9XCJtYXJnaW4tdG9wOjhweFwiPlxuICAgICAgICAgIDxzcGFuIGlkPVwib3JiaXQtZGVnLWxhYmVsXCI+VmVudXMgT3JiaXQ6ICR7ZGVnfVx1MDBCMDwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBpZD1cIm9yYml0LXByZWQtbGFiZWxcIj5QcmVkaWN0ZWQ6ICR7cmVhZG91dC5waGFzZX0gKCR7TWF0aC5yb3VuZChyZWFkb3V0LmlsbHVtaW5hdGlvbiAqIDEwMCl9JSk8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8aW5wdXQgaWQ9XCJvcmJpdC1zbGlkZXJcIiBjbGFzcz1cImJyYXNzLXNsaWRlclwiIHR5cGU9XCJyYW5nZVwiIG1pbj1cIjBcIiBtYXg9XCIzNjBcIiB2YWx1ZT1cIiR7ZGVnfVwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiYnRuLWdyb3VwXCIgc3R5bGU9XCJtYXJnaW4tdG9wOjRweFwiPlxuICAgICAgICAgIDxidXR0b24gaWQ9XCJtZGwtcGxheVwiIGNsYXNzPVwiYnRuLXNlY29uZGFyeVwiIHR5cGU9XCJidXR0b25cIj4ke3N0YXRlLm1vZGVsUGxheWluZyA/ICdQYXVzZSBPcmJpdCcgOiAnUGxheSBPcmJpdCd9PC9idXR0b24+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cIm1kbC1zdGVwXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCIgdHlwZT1cImJ1dHRvblwiPlN0ZXAgKzQ1XHUwMEIwPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJuYi1zZWN0aW9uXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJuYi1zZWN0aW9uLXRpdGxlXCI+PHNwYW4+RW1waXJpY2FsIEV2aWRlbmNlIENoZWNrbGlzdDwvc3Bhbj48c3Bhbj4ke3Byb29mc0NvdW50fS8zPC9zcGFuPjwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJldmlkZW5jZS1pdGVtICR7c3RhdGUucHJvb2ZKdXBpdGVyID8gJ3Byb3ZlbicgOiAnJ31cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXZpZGVuY2UtY2hlY2tcIj4ke3N0YXRlLnByb29mSnVwaXRlciA/ICdcdTI2MDUnIDogJzEnfTwvZGl2PlxuICAgICAgICAgIDxkaXYgc3R5bGU9XCJmbGV4OjFcIj5cbiAgICAgICAgICAgIDxzdHJvbmc+SnVwaXRlclx1MjAxOXMgTW9vbnM6PC9zdHJvbmc+IDQgbW9vbnMgb3JiaXQgSnVwaXRlciBhY3Jvc3MgNCBuaWdodHMuXG4gICAgICAgICAgICAke1xuICAgICAgICAgICAgICAhc3RhdGUucHJvb2ZKdXBpdGVyXG4gICAgICAgICAgICAgICAgPyBgPGRpdiBzdHlsZT1cIm1hcmdpbi10b3A6NHB4XCI+PGJ1dHRvbiBpZD1cImJ0bi1wcm9vZi1qdXBcIiBjbGFzcz1cImJ0bi1zZWNvbmRhcnlcIiBzdHlsZT1cIndpZHRoOjEwMCVcIiB0eXBlPVwiYnV0dG9uXCIgJHtzdGF0ZS5qdXBpdGVyQ29tcGxldGUgPyAnJyA6ICdkaXNhYmxlZCd9PlNlYWwgUHJvb2Y6IE5vdCBBbGwgQm9kaWVzIE9yYml0IEVhcnRoPC9idXR0b24+PC9kaXY+YFxuICAgICAgICAgICAgICAgIDogJydcbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPGRpdiBjbGFzcz1cImV2aWRlbmNlLWl0ZW0gJHtzdGF0ZS5wcm9vZlB0b2xlbWFpY0ZhaWxzID8gJ3Byb3ZlbicgOiAnJ31cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZXZpZGVuY2UtY2hlY2tcIj4ke3N0YXRlLnByb29mUHRvbGVtYWljRmFpbHMgPyAnXHUyNjA1JyA6ICcyJ308L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZmxleDoxXCI+XG4gICAgICAgICAgICA8c3Ryb25nPlB0b2xlbWFpYyBUZXN0Ojwvc3Ryb25nPiBFcGljeWNsZSBzdGF5cyBiZXR3ZWVuIEVhcnRoICYgU3VuIFx1MjAxNCBwcm9kdWNlcyBDcmVzY2VudC9OZXcgb25seS5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgICFzdGF0ZS5wcm9vZlB0b2xlbWFpY0ZhaWxzXG4gICAgICAgICAgICAgICAgPyBgPGRpdiBzdHlsZT1cIm1hcmdpbi10b3A6NHB4XCI+PGJ1dHRvbiBpZD1cImJ0bi1wcm9vZi1wdG9sXCIgY2xhc3M9XCJidG4tc2Vjb25kYXJ5XCIgc3R5bGU9XCJ3aWR0aDoxMDAlXCIgdHlwZT1cImJ1dHRvblwiICR7cHRvbFRlc3RlZCA/ICcnIDogJ2Rpc2FibGVkJ30+U2VhbCBQcm9vZjogUHRvbGVtYWljIEZhaWxzIEdpYmJvdXMvRnVsbDwvYnV0dG9uPjwvZGl2PmBcbiAgICAgICAgICAgICAgICA6ICcnXG4gICAgICAgICAgICB9XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuXG4gICAgICAgIDxkaXYgY2xhc3M9XCJldmlkZW5jZS1pdGVtICR7c3RhdGUucHJvb2ZDb3Blcm5pY2FuTWF0Y2hlcyA/ICdwcm92ZW4nIDogJyd9XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImV2aWRlbmNlLWNoZWNrXCI+JHtzdGF0ZS5wcm9vZkNvcGVybmljYW5NYXRjaGVzID8gJ1x1MjYwNScgOiAnMyd9PC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImZsZXg6MVwiPlxuICAgICAgICAgICAgPHN0cm9uZz5Db3Blcm5pY2FuIFRlc3Q6PC9zdHJvbmc+IFZlbnVzIHBhc3NlcyBiZWhpbmQgU3VuIFx1MjAxNCByZXByb2R1Y2VzIEdpYmJvdXMgJiBGdWxsIVxuICAgICAgICAgICAgJHtcbiAgICAgICAgICAgICAgIXN0YXRlLnByb29mQ29wZXJuaWNhbk1hdGNoZXNcbiAgICAgICAgICAgICAgICA/IGA8ZGl2IHN0eWxlPVwibWFyZ2luLXRvcDo0cHhcIj48YnV0dG9uIGlkPVwiYnRuLXByb29mLWNvcFwiIGNsYXNzPVwiYnRuLXNlY29uZGFyeVwiIHN0eWxlPVwid2lkdGg6MTAwJVwiIHR5cGU9XCJidXR0b25cIiAke2NvcEhhc0dpYmJvdXNPckZ1bGwgPyAnJyA6ICdkaXNhYmxlZCd9PiR7Y29wSGFzR2liYm91c09yRnVsbCA/ICdTZWFsIFByb29mOiBDb3Blcm5pY2FuIE1hdGNoZXMgU2t5IScgOiAnUnVuIENvcGVybmljYW4gdG8gR2liYm91cy9GdWxsJ308L2J1dHRvbj48L2Rpdj5gXG4gICAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICAke1xuICAgICAgICBwcm9vZnNDb3VudCA9PT0gM1xuICAgICAgICAgID8gYDxidXR0b24gaWQ9XCJuYi1nb3RvLWRlZmVuc2VcIiBjbGFzcz1cImJ0bi1wcmltYXJ5IGJ0bi1nb2xkXCIgdHlwZT1cImJ1dHRvblwiPkRlZmVuZCBZb3VyIE5vdGVib29rIFx1MjE5MjwvYnV0dG9uPmBcbiAgICAgICAgICA6ICcnXG4gICAgICB9XG4gICAgYDtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtZGwtcHRvbCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHNvdW5kLmJyYXNzKCk7XG4gICAgICB0aGlzLmFjdGlvbnMub25TZWxlY3RNb2RlbCgncHRvbGVtYWljJyk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21kbC1jb3AnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5icmFzcygpO1xuICAgICAgdGhpcy5hY3Rpb25zLm9uU2VsZWN0TW9kZWwoJ2NvcGVybmljYW4nKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWRsLXBsYXknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBzb3VuZC5icmFzcygpO1xuICAgICAgdGhpcy5hY3Rpb25zLm9uVG9nZ2xlTW9kZWxQbGF5KCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21kbC1zdGVwJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQuYnJhc3MoKTtcbiAgICAgIHRoaXMuYWN0aW9ucy5vblN0ZXBPcmJpdCgpO1xuICAgIH0pO1xuICAgIGNvbnN0IHNsaWRlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdvcmJpdC1zbGlkZXInKSBhcyBIVE1MSW5wdXRFbGVtZW50IHwgbnVsbDtcbiAgICBpZiAoc2xpZGVyKSB7XG4gICAgICBzbGlkZXIuYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHJhZCA9IChOdW1iZXIoc2xpZGVyLnZhbHVlKSAqIE1hdGguUEkpIC8gMTgwO1xuICAgICAgICB0aGlzLmFjdGlvbnMub25TZXRPcmJpdEFuZ2xlKHJhZCk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXByb29mLWp1cCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vbkxvZ1Byb29mKCdqdXBpdGVyJykpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcHJvb2YtcHRvbCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuYWN0aW9ucy5vbkxvZ1Byb29mKCdwdG9sZW1haWMnKSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wcm9vZi1jb3AnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmFjdGlvbnMub25Mb2dQcm9vZignY29wZXJuaWNhbicpKTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmItZ290by1kZWZlbnNlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgc291bmQucGFnZSgpO1xuICAgICAgdGhpcy5hY3Rpb25zLm9uU2VsZWN0U3RhZ2UoJ2RlZmVuc2UnKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRGVmZW5zZVN0YWdlKHN0YXRlOiBMYWJTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMubm90ZWJvb2tUaXRsZS50ZXh0Q29udGVudCA9ICdJVi4gVGhlc2lzIERlZmVuc2UnO1xuICAgIHRoaXMubm90ZWJvb2tEYXRlLnRleHRDb250ZW50ID0gJ1VuaXZlcnNpdHkgb2YgUGFkdWEnO1xuXG4gICAgdGhpcy5ub3RlYm9va0JvZHkuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb24tdGl0bGVcIj48c3Bhbj5Zb3VyIFNlYWxlZCBFdmlkZW5jZTwvc3Bhbj48c3Bhbj4zLzMgXHUyNjA1PC9zcGFuPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXZpZGVuY2UtaXRlbSBwcm92ZW5cIj48ZGl2IGNsYXNzPVwiZXZpZGVuY2UtY2hlY2tcIj5cdTI2MDU8L2Rpdj48ZGl2PjxzdHJvbmc+SnVwaXRlclx1MjAxOXMgNCBNb29uczo8L3N0cm9uZz4gT3JiaXQgSnVwaXRlciBuaWdodGx5XHUyMDE0cHJvdmluZyBFYXJ0aCBpcyBub3QgdGhlIHNvbGUgY2VudGVyIG9mIG1vdGlvbi48L2Rpdj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImV2aWRlbmNlLWl0ZW0gcHJvdmVuXCI+PGRpdiBjbGFzcz1cImV2aWRlbmNlLWNoZWNrXCI+XHUyNjA1PC9kaXY+PGRpdj48c3Ryb25nPlB0b2xlbWFpYyBGYWlsdXJlOjwvc3Ryb25nPiBHZW9jZW50cmljIGVwaWN5Y2xlIG9ubHkgeWllbGRzIENyZXNjZW50ICYgTmV3IFZlbnVzLjwvZGl2PjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZXZpZGVuY2UtaXRlbSBwcm92ZW5cIj48ZGl2IGNsYXNzPVwiZXZpZGVuY2UtY2hlY2tcIj5cdTI2MDU8L2Rpdj48ZGl2PjxzdHJvbmc+Q29wZXJuaWNhbiBNYXRjaDo8L3N0cm9uZz4gSGVsaW9jZW50cmljIG9yYml0IHJlcHJvZHVjZXMgZnVsbCBDcmVzY2VudCBcdTIxOTIgRnVsbCBWZW51cyBwaGFzZXMuPC9kaXY+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgaWYgKHN0YXRlLnZpY3RvcnkpIHtcbiAgICAgIHRoaXMub2JqZWN0aXZlQmFubmVyLmlubmVySFRNTCA9XG4gICAgICAgICc8c3Ryb25nPkVtcGlyaWNhbCBUcml1bXBoITwvc3Ryb25nPiBZb3VyIFBhZHVhIG9ic2VydmF0aW9ucyBoYXZlIG92ZXJ0dXJuZWQgdGhlIGFuY2llbnQgZ2VvY2VudHJpYyBtb2RlbC4nO1xuICAgICAgdGhpcy5kZWZlbnNlU2xvdC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJkZWZlbnNlLWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVmZW5zZS1zcGVha2VyXCI+XG4gICAgICAgICAgICA8aW1nIGNsYXNzPVwidmljdG9yeS1zZWFsXCIgc3JjPVwiYXNzZXRzL3dheF9zZWFsLnBuZ1wiIGFsdD1cIkdvbGRlbiBBc3Ryb25vbXkgU2VhbFwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWtpY2tlclwiPlN0YXJyeSBNZXNzZW5nZXIgUHVibGlzaGVkIFx1MjAyMiAxNjEwPC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBzdHlsZT1cIm1hcmdpbjoycHggMCA2cHg7Zm9udC1zaXplOjI0cHg7Y29sb3I6dmFyKC0taW5rKVwiPkhlbGlvY2VudHJpYyBNb2RlbCBQcm92ZW4hPC9oMj5cbiAgICAgICAgICAgICAgPHAgY2xhc3M9XCJuYi1jb3B5XCI+WW91ciBlbXBpcmljYWwgc2tldGNoZXMgYW5kIG9yYml0YWwgdGVzdHMgY29udmluY2VkIGZlbGxvdyBzY2hvbGFycyBhY3Jvc3MgRXVyb3BlLiBTY29yZTogPHN0cm9uZz4ke3N0YXRlLnNjb3JlfSBwdHM8L3N0cm9uZz4uPC9wPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb25cIiBzdHlsZT1cIm1hcmdpbi1ib3R0b206MTJweFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm5iLXNlY3Rpb24tdGl0bGVcIj48c3Bhbj5XaGF0IFlvdSBQcm92ZWQ8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cIm5iLWNvcHlcIj4xLiA8c3Ryb25nPkVtcGlyaWNhbCBNZXRob2Q6PC9zdHJvbmc+IFJlcGVhdGVkIHRlbGVzY29waWMgb2JzZXJ2YXRpb25zIGJlYXQgYW5jaWVudCBhdXRob3JpdHkuPGJyPlxuICAgICAgICAgICAgMi4gPHN0cm9uZz5KdXBpdGVyXHUyMDE5cyBNb29uczo8L3N0cm9uZz4gQ2VsZXN0aWFsIGJvZGllcyBjYW4gb3JiaXQgY2VudGVycyBvdGhlciB0aGFuIEVhcnRoLjxicj5cbiAgICAgICAgICAgIDMuIDxzdHJvbmc+UGhhc2VzIG9mIFZlbnVzOjwvc3Ryb25nPiBPYnNlcnZpbmcgR2liYm91cyAmIEZ1bGwgVmVudXMgcHJvdmVzIFZlbnVzIG9yYml0cyB0aGUgU3VuLjwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXBsYXktYWdhaW5cIiBjbGFzcz1cImJ0bi1wcmltYXJ5IGJ0bi1nb2xkXCIgdHlwZT1cImJ1dHRvblwiPkJlZ2luIE5ldyBPYnNlcnZhdG9yeSBSdW48L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBzb3VuZC5wYWdlKCk7XG4gICAgICAgIHRoaXMuYWN0aW9ucy5vblJlc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHEgPSBERUZFTlNFX1FVRVNUSU9OU1tNYXRoLm1pbihzdGF0ZS5kZWZlbnNlU3RlcCwgREVGRU5TRV9RVUVTVElPTlMubGVuZ3RoIC0gMSldO1xuICAgIHRoaXMub2JqZWN0aXZlQmFubmVyLmlubmVySFRNTCA9IGA8c3Ryb25nPkFjYWRlbWljIERlYmF0ZSAoJHtzdGF0ZS5kZWZlbnNlU3RlcCArIDF9IC8gJHtERUZFTlNFX1FVRVNUSU9OUy5sZW5ndGh9KTo8L3N0cm9uZz4gUHJlc2VudCB0aGUgcmlnaHQgZW1waXJpY2FsIGV2aWRlbmNlIHRvIHJlZnV0ZSB0aGUgQXJpc3RvdGVsaWFuIHByb2Zlc3Nvci5gO1xuXG4gICAgY29uc3QgY2hvaWNlc0h0bWwgPSBxLm9wdGlvbnNcbiAgICAgIC5tYXAoXG4gICAgICAgIChvcHQpID0+XG4gICAgICAgICAgYDxidXR0b24gY2xhc3M9XCJkZWZlbnNlLWNob2ljZS1idG5cIiBkYXRhLW9wdD1cIiR7b3B0LmlkfVwiIHR5cGU9XCJidXR0b25cIj4ke29wdC5sYWJlbH08L2J1dHRvbj5gXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLmRlZmVuc2VTbG90LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJkZWZlbnNlLWNhcmRcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImRlZmVuc2Utc3BlYWtlclwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzcGVha2VyLWF2YXRhclwiPjxpbWcgc3JjPVwiYXNzZXRzL3Byb2Zlc3Nvcl9wb3J0cmFpdC5wbmdcIiBhbHQ9XCJBcmlzdG90ZWxpYW4gUHJvZmVzc29yXCI+PC9kaXY+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1raWNrZXJcIj5Ta2VwdGljYWwgQXJpc3RvdGVsaWFuIFByb2Zlc3NvcjwvZGl2PlxuICAgICAgICAgICAgPHAgY2xhc3M9XCJuYi1jb3B5XCIgc3R5bGU9XCJmb250LXN0eWxlOml0YWxpYztmb250LXNpemU6MTVweFwiPiR7cS5vYmplY3Rpb259PC9wPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgJHtcbiAgICAgICAgICBzdGF0ZS5kZWZlbnNlRmVlZGJhY2tcbiAgICAgICAgICAgID8gYDxkaXYgY2xhc3M9XCJuYi1zZWN0aW9uXCIgc3R5bGU9XCJtYXJnaW4tYm90dG9tOjhweDtib3JkZXItY29sb3I6dmFyKC0tY3JpbXNvbik7YmFja2dyb3VuZDpyZ2JhKDE0Myw0NSwzNiwwLjA4KVwiPjxwIGNsYXNzPVwibmItY29weVwiIHN0eWxlPVwiY29sb3I6dmFyKC0tY3JpbXNvbik7Zm9udC13ZWlnaHQ6NzAwXCI+JHtzdGF0ZS5kZWZlbnNlRmVlZGJhY2t9PC9wPjwvZGl2PmBcbiAgICAgICAgICAgIDogJydcbiAgICAgICAgfVxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVmZW5zZS1jaG9pY2VzXCI+JHtjaG9pY2VzSHRtbH08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmRlZmVuc2VTbG90LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcuZGVmZW5zZS1jaG9pY2UtYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IG9wdElkID0gYnRuLmRhdGFzZXQub3B0O1xuICAgICAgICBpZiAob3B0SWQpIHRoaXMuYWN0aW9ucy5vbkFuc3dlckRlZmVuc2Uob3B0SWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDRVosTUFBTSxpQkFBcUM7QUFBQSxJQUNoRDtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sT0FBTyxDQUFDLE9BQU8sTUFBTSxNQUFNLEdBQUk7QUFBQSxNQUMvQixNQUFNO0FBQUEsSUFDUjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLE9BQU8sQ0FBQyxPQUFPLE9BQU8sT0FBTyxJQUFJO0FBQUEsTUFDakMsTUFBTTtBQUFBLElBQ1I7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxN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RUFDSCxDQUFDO0FBR0QsU0FBTyxPQUFPO0FBQUEsSUFDWixPQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixTQUFTO0FBQUEsTUFDVCxRQUFRLEVBQUUsT0FBTyxRQUFRLFdBQVcsV0FBVyxhQUFhLFlBQVk7QUFBQSxJQUMxRTtBQUFBLElBQ0EsSUFBSSxTQUF1QjtBQUN6QixZQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLFVBQVUsSUFBSSxDQUFDO0FBQ25ELFlBQU0sS0FBSyxVQUFVO0FBQ3JCLGVBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQU0sZUFBZSxFQUFFO0FBQUEsTUFDekI7QUFDQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBQ0EsUUFBYztBQUNaLGlCQUFXLEtBQUssTUFBTTtBQUFBLElBQ3hCO0FBQUEsSUFDQSxTQUFlO0FBQ2IsaUJBQVcsS0FBSyxLQUFLO0FBQUEsSUFDdkI7QUFBQSxJQUNBLFNBQVMsT0FBc0I7QUFDN0IsWUFBTSxTQUFTO0FBQ2YsWUFBTSxRQUFRO0FBQ2QsWUFBTSxhQUFhO0FBQ25CLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFDQSxlQUFxQjtBQUNuQixZQUFNLGNBQWM7QUFDcEIsWUFBTSxlQUFlO0FBQ3JCLFlBQU0sUUFBUSxLQUFLLElBQUksTUFBTSxPQUFPLEdBQUc7QUFDdkMsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUNBLHVCQUE2QjtBQUMzQixZQUFNLGNBQWM7QUFDcEIsWUFBTSxlQUFlO0FBQ3JCLFlBQU0sa0JBQWtCO0FBQUEsUUFDdEIsQ0FBQyxNQUFNLE1BQU0sTUFBTSxJQUFJO0FBQUEsUUFDdkIsQ0FBQyxNQUFNLE1BQU0sTUFBTSxJQUFJO0FBQUEsUUFDdkIsQ0FBQyxNQUFNLE1BQU0sTUFBTSxJQUFJO0FBQUEsUUFDdkIsQ0FBQyxNQUFNLE1BQU0sTUFBTSxJQUFJO0FBQUEsTUFDekI7QUFDQSxZQUFNLGtCQUFrQjtBQUN4QixZQUFNLGdCQUFnQixFQUFFLFVBQVUsTUFBTSxTQUFTLE1BQU0sU0FBUyxNQUFNLE1BQU0sS0FBSztBQUNqRixZQUFNLGdCQUFnQjtBQUN0QixhQUFPO0FBQUEsSUFDVDtBQUFBLElBQ0EsaUJBQXVCO0FBQ3JCLFlBQU0sZUFBZTtBQUNyQixZQUFNLHNCQUFzQjtBQUM1QixZQUFNLHlCQUF5QjtBQUMvQixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFHQSxXQUFTLE1BQU0sTUFBTSxLQUFLLE1BQU07QUFDOUIsV0FBTztBQUFBLEVBQ1QsQ0FBQzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJsb2FkZWQiLCAiUGhhc2VyIiwgInN0YXRlIiwgInN0YXRlIiwgIlBoYXNlciJdCn0K
