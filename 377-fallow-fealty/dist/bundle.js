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

  // ../tmp/pf-build-phaser-shim-ZmKuAl/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-ZmKuAl/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/ManorScene.ts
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
  var audio = createAudio({
    bgmVolume: 0.34,
    sfxVolume: 0.62,
    muteStorageKey: "fallow_fealty_muted",
    defaultSfxMinGapMs: 45
  });
  var loadedPromise = null;
  var bgmStarted = false;
  function preloadAudioTracks() {
    if (!loadedPromise) {
      loadedPromise = audio.load({
        bgm: "assets/audio/manor_theme.mp3",
        step: "assets/audio/sfx_step.wav",
        tally: "assets/audio/sfx_tally.wav",
        harvest: "assets/audio/sfx_harvest.wav",
        mill: "assets/audio/sfx_mill.wav",
        feast: "assets/audio/sfx_feast.wav",
        winter: "assets/audio/sfx_winter.wav",
        warn: "assets/audio/sfx_warn.wav",
        ui: "assets/audio/sfx_ui.wav"
      }).then(() => void 0).catch(() => void 0);
    }
    return loadedPromise;
  }
  function unlockAndStartBgm() {
    audio.unlock();
    void preloadAudioTracks().then(() => {
      if (!bgmStarted) {
        bgmStarted = true;
        audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    });
  }
  function playSfx(name, opts) {
    audio.playSfx(name, {
      volume: opts?.volume ?? 0.65,
      rate: opts?.rate ?? 1,
      jitter: opts?.jitter ?? 0.05
    });
  }
  function toggleAudioMute() {
    return audio.toggleMute();
  }
  function isAudioMuted() {
    return audio.isMuted();
  }

  // src/sim.ts
  var SEASON_LABELS = {
    spring: "Spring",
    summer: "Summer",
    autumn: "Autumn",
    winter: "Winter"
  };
  var SEASON_COLORS = {
    spring: "#5ea84f",
    summer: "#e0a938",
    autumn: "#c45b28",
    winter: "#7fb3d5"
  };
  var CROP_SPECS = {
    wheat: {
      id: "wheat",
      label: "Winter Wheat",
      shortLabel: "Wheat",
      baseYield: 46,
      nitrogenDelta: -30,
      summary: "High grain yield (~46 bu), drains -30% soil nitrogen."
    },
    oats: {
      id: "oats",
      label: "Spring Oats & Legumes",
      shortLabel: "Oats/Legumes",
      baseYield: 28,
      nitrogenDelta: 10,
      summary: "Steady grain (~28 bu), legumes restore +10% nitrogen."
    },
    fallow: {
      id: "fallow",
      label: "Fallow Pasture",
      shortLabel: "Fallow",
      baseYield: 0,
      nitrogenDelta: 38,
      summary: "Rested grazing pasture: restores +38% nitrogen & resets fatigue."
    }
  };
  var MILL_FEE_SPECS = {
    low: { label: "Low", rateText: "5% toll", bonusGrain: 4, loyaltyPerSeason: 4 },
    medium: { label: "Fair", rateText: "15% toll", bonusGrain: 12, loyaltyPerSeason: -2 },
    high: { label: "Steep", rateText: "30% toll", bonusGrain: 22, loyaltyPerSeason: -10 }
  };
  var LABOR_SPECS = {
    2: { label: "2 days/wk", mult: 0.88, loyaltyPerSeason: 4 },
    3: { label: "3 days/wk", mult: 1.05, loyaltyPerSeason: -2 },
    4: { label: "4 days/wk", mult: 1.22, loyaltyPerSeason: -9 }
  };
  var REPAIR_COST_GRAIN = 12;
  var REPAIR_GAIN = 40;
  var FEAST_COST_GRAIN = 20;
  var FEAST_LOYALTY_GAIN = 18;
  function getLordQuotaForYear(year) {
    return 45 + year * 5;
  }
  function createInitialState() {
    return {
      screen: "title",
      year: 1,
      targetYears: 5,
      endlessMode: false,
      season: "spring",
      grain: 65,
      serfs: 12,
      maxSerfs: 16,
      loyalty: 76,
      millCondition: 90,
      millFee: "medium",
      laborDays: 3,
      lordQuota: getLordQuotaForYear(1),
      lordStrikes: 0,
      score: 0,
      feastHeldThisAutumn: false,
      winterRationsAllocated: false,
      winterChoice: null,
      fields: [
        { id: "field_north", name: "North Field", crop: "wheat", nitrogen: 85, consecutiveCrops: 0, lastYield: 0 },
        { id: "field_west", name: "West Field", crop: "oats", nitrogen: 70, consecutiveCrops: 1, lastYield: 0 },
        { id: "field_south", name: "South Field", crop: "fallow", nitrogen: 48, consecutiveCrops: 2, lastYield: 0 }
      ],
      chronicle: [
        {
          year: 1,
          season: "spring",
          text: "You take up the wooden tally stick as Bailiff of Oakhaven Manor. Assign crops across the three fields before Summer.",
          tone: "info"
        }
      ],
      lastSummary: null,
      gameOverReason: ""
    };
  }
  function isFieldExhausted(field) {
    if (field.crop === "fallow") return false;
    return field.nitrogen < 40 || field.consecutiveCrops >= 2;
  }
  function getConsecutivePenalty(consecutiveCrops) {
    if (consecutiveCrops <= 1) return 1;
    if (consecutiveCrops === 2) return 0.72;
    if (consecutiveCrops === 3) return 0.45;
    return 0.25;
  }
  function getProjectedFieldYield(state, field) {
    const spec = CROP_SPECS[field.crop];
    if (spec.baseYield === 0) return 0;
    const nitrogenFactor = Math.max(0.25, Math.min(1.1, 0.25 + field.nitrogen / 100 * 0.85));
    const fatigueFactor = getConsecutivePenalty(field.consecutiveCrops);
    const laborFactor = LABOR_SPECS[state.laborDays].mult * Math.min(1.15, Math.max(0.35, state.serfs / 11));
    const millFactor = 0.55 + state.millCondition / 100 * 0.45;
    return Math.max(4, Math.round(spec.baseYield * nitrogenFactor * fatigueFactor * laborFactor * millFactor));
  }
  function getProjectedTotalHarvest(state) {
    const fieldSum = state.fields.reduce((acc, f) => acc + getProjectedFieldYield(state, f), 0);
    const feeBonus = MILL_FEE_SPECS[state.millFee].bonusGrain;
    return fieldSum + feeBonus;
  }
  function getWinterRationCost(state, choice) {
    if (choice === "full") return state.serfs * 2;
    if (choice === "half") return state.serfs;
    return 0;
  }
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }
  function pushChronicle(state, text, tone) {
    state.chronicle.unshift({
      year: state.year,
      season: state.season,
      text,
      tone
    });
    if (state.chronicle.length > 36) {
      state.chronicle.length = 36;
    }
  }
  function assignFieldCrop(state, fieldId, crop) {
    const field = state.fields.find((f) => f.id === fieldId);
    if (!field) return false;
    if (state.season !== "spring") return false;
    field.crop = crop;
    return true;
  }
  function setMillFee(state, tier) {
    state.millFee = tier;
  }
  function setLaborDays(state, days) {
    state.laborDays = days;
  }
  function repairWatermill(state) {
    if (state.millCondition >= 100) {
      return { ok: false, message: "The watermill wheel is already in fine repair." };
    }
    if (state.grain < REPAIR_COST_GRAIN) {
      return { ok: false, message: `Need ${REPAIR_COST_GRAIN} bu of grain to fund timber & millstone repairs.` };
    }
    state.grain -= REPAIR_COST_GRAIN;
    state.millCondition = clamp(state.millCondition + REPAIR_GAIN, 0, 100);
    pushChronicle(state, `Repaired the stone watermill (${state.millCondition}% condition) for ${REPAIR_COST_GRAIN} bu grain.`, "good");
    return { ok: true, message: `Watermill repaired to ${state.millCondition}%!` };
  }
  function hostHarvestBanquet(state) {
    if (state.season !== "autumn") {
      return { ok: false, message: "Harvest Banquets are held in Autumn after the fields are reaped." };
    }
    if (state.feastHeldThisAutumn) {
      return { ok: false, message: "A Harvest Banquet has already been celebrated this Autumn." };
    }
    if (state.grain < FEAST_COST_GRAIN) {
      return { ok: false, message: `Need ${FEAST_COST_GRAIN} bu of surplus grain for a Harvest Banquet.` };
    }
    state.grain -= FEAST_COST_GRAIN;
    state.loyalty = clamp(state.loyalty + FEAST_LOYALTY_GAIN, 0, 100);
    state.feastHeldThisAutumn = true;
    state.score += 120;
    pushChronicle(state, `Hosted a joyful Harvest Banquet! Serf loyalty rose to ${state.loyalty}%.`, "good");
    return { ok: true, message: `Harvest Banquet held! Loyalty +${FEAST_LOYALTY_GAIN}%.` };
  }
  function allocateWinterRations(state, choice) {
    if (state.season !== "winter") {
      return { ok: false, message: "Emergency granary reserves are allocated during Winter blizzards." };
    }
    const cost = getWinterRationCost(state, choice);
    if (state.grain < cost) {
      return { ok: false, message: `Not enough grain in the granary (need ${cost} bu).` };
    }
    state.grain -= cost;
    state.winterRationsAllocated = true;
    state.winterChoice = choice;
    if (choice === "full") {
      state.loyalty = clamp(state.loyalty + 8, 0, 100);
      pushChronicle(state, `Distributed full winter granary rations (${cost} bu). Cottages stayed warm and loyal.`, "good");
      return { ok: true, message: `Full winter rations distributed (${cost} bu). Loyalty +8%!` };
    }
    if (choice === "half") {
      state.loyalty = clamp(state.loyalty - 9, 0, 100);
      pushChronicle(state, `Issued half winter rations (${cost} bu). Serfs shivered through the frost (-9% loyalty).`, "warn");
      return { ok: true, message: `Half rations issued (${cost} bu). Loyalty -9%.` };
    }
    state.loyalty = clamp(state.loyalty - 24, 0, 100);
    pushChronicle(state, `Withheld winter granary reserves! Hungry serfs resent the manor (-24% loyalty).`, "bad");
    return { ok: true, message: `Granary withheld! Loyalty -24%.` };
  }
  function advanceSeason(state) {
    const details = [];
    let harvestTotal = 0;
    let quotaPaid = true;
    let serfsFled = 0;
    let tone = "info";
    let headline = "";
    const currentSeason = state.season;
    const feeLoyalty = MILL_FEE_SPECS[state.millFee].loyaltyPerSeason;
    const laborLoyalty = LABOR_SPECS[state.laborDays].loyaltyPerSeason;
    const hasFallow = state.fields.some((f) => f.crop === "fallow");
    const grazingBonus = hasFallow ? 2 : -2;
    const totalLoyaltyDelta = feeLoyalty + laborLoyalty + grazingBonus;
    if (currentSeason === "spring") {
      state.loyalty = clamp(state.loyalty + totalLoyaltyDelta, 0, 100);
      for (const f of state.fields) {
        if (f.crop === "fallow") {
          f.consecutiveCrops = 0;
        } else {
          f.consecutiveCrops += 1;
        }
      }
      state.season = "summer";
      headline = `Summer arrives in Year ${state.year}`;
      details.push(`Crops sprout across North, West, and South Fields.`);
      if (!hasFallow) {
        details.push(`Warning: No field was left Fallow \u2014 soil fatigue will hurt yields!`);
        tone = "warn";
      } else {
        details.push(`Livestock graze the Fallow Pasture, restoring soil fertility.`);
      }
      if (totalLoyaltyDelta !== 0) {
        details.push(`Feudal dues & labor shifted Serf Loyalty by ${totalLoyaltyDelta > 0 ? "+" : ""}${totalLoyaltyDelta}%.`);
      }
      pushChronicle(state, details.join(" "), tone);
    } else if (currentSeason === "summer") {
      state.loyalty = clamp(state.loyalty + totalLoyaltyDelta, 0, 100);
      state.feastHeldThisAutumn = false;
      for (const f of state.fields) {
        const y = getProjectedFieldYield(state, f);
        f.lastYield = y;
        harvestTotal += y;
        const delta = CROP_SPECS[f.crop].nitrogenDelta;
        f.nitrogen = clamp(f.nitrogen + delta, 5, 100);
      }
      const millToll = MILL_FEE_SPECS[state.millFee].bonusGrain;
      harvestTotal += millToll;
      state.grain += harvestTotal;
      state.millCondition = clamp(state.millCondition - 16, 15, 100);
      if (state.grain >= state.lordQuota) {
        state.grain -= state.lordQuota;
        quotaPaid = true;
        state.score += 180 + Math.round(harvestTotal * 2) + state.loyalty;
        details.push(`Reaped ${harvestTotal} bu (incl. ${millToll} bu mill toll).`);
        details.push(`Delivered the Lord's ${state.lordQuota} bu feudal grain quota in full.`);
        tone = "good";
      } else {
        quotaPaid = false;
        state.grain = 0;
        state.lordStrikes += 1;
        details.push(`Reaped ${harvestTotal} bu \u2014 short of the Lord's ${state.lordQuota} bu quota!`);
        details.push(`The Knight issues a stern feudal warning (${state.lordStrikes}/2 strikes).`);
        tone = "bad";
      }
      serfsFled = checkCharterTownFlight(state, details);
      state.season = "autumn";
      headline = `Autumn Harvest \u2014 ${harvestTotal} bu Reaped`;
      pushChronicle(state, details.join(" "), tone);
    } else if (currentSeason === "autumn") {
      state.loyalty = clamp(state.loyalty + Math.round(totalLoyaltyDelta * 0.5), 0, 100);
      state.winterRationsAllocated = false;
      state.winterChoice = null;
      state.millCondition = clamp(state.millCondition - 8, 10, 100);
      serfsFled = checkCharterTownFlight(state, details);
      state.season = "winter";
      headline = `Winter Blizzard Strikes Year ${state.year}`;
      details.push(`Snow buries the lanes. Visit the Manor Hall to allocate emergency granary reserves!`);
      tone = serfsFled > 0 ? "bad" : "warn";
      pushChronicle(state, details.join(" "), tone);
    } else {
      if (!state.winterRationsAllocated) {
        const halfCost = getWinterRationCost(state, "half");
        if (state.grain >= halfCost) {
          allocateWinterRations(state, "half");
        } else {
          allocateWinterRations(state, "none");
        }
      }
      serfsFled = checkCharterTownFlight(state, details);
      if (state.loyalty >= 82 && state.serfs < state.maxSerfs && serfsFled === 0) {
        state.serfs += 1;
        details.push(`Word of your fair stewardship drew +1 new serf household to the cottages.`);
        tone = "good";
      }
      state.year += 1;
      state.season = "spring";
      state.lordQuota = getLordQuotaForYear(state.year);
      state.winterRationsAllocated = false;
      state.winterChoice = null;
      state.feastHeldThisAutumn = false;
      state.score += 100 + state.serfs * 12;
      headline = `Spring Dawns \u2014 Year ${state.year}`;
      details.unshift(`Frost thaws across the estate. Rotate your three fields for Year ${state.year}!`);
      pushChronicle(state, details.join(" "), tone);
    }
    if (state.lordStrikes >= 2) {
      state.screen = "gameover";
      state.gameOverReason = "You failed to meet the Lord's feudal grain quota twice. Your wooden tally stick and bailiff office have been revoked.";
    } else if (state.serfs <= 0) {
      state.screen = "gameover";
      state.gameOverReason = "Every serf fled to the growing charter towns. Without laborers, the manor fields lie abandoned.";
    } else if (!state.endlessMode && state.year > state.targetYears && state.screen === "playing") {
      state.screen = "victory";
      state.score += state.grain * 3 + state.loyalty * 5 + state.serfs * 25;
    }
    const summary = {
      headline,
      details,
      harvestTotal,
      quotaPaid,
      serfsFled,
      tone
    };
    state.lastSummary = summary;
    return summary;
  }
  function checkCharterTownFlight(state, details) {
    let fled = 0;
    if (state.loyalty < 20) {
      fled = Math.min(state.serfs, 2);
    } else if (state.loyalty < 36) {
      fled = Math.min(state.serfs, 1);
    }
    if (fled > 0) {
      state.serfs -= fled;
      details.push(`${fled} serf${fled > 1 ? "s" : ""} fled down the south road to the growing Charter Towns!`);
    }
    return fled;
  }
  function continueEndlessMode(state) {
    state.endlessMode = true;
    state.screen = "playing";
  }

  // src/hud.ts
  var ManorHud = class {
    constructor(callbacks) {
      this.callbacks = callbacks;
      this.btnStart.disabled = false;
      this.bindStaticEvents();
      this.updateDeviceHint();
    }
    callbacks;
    hudTop = document.getElementById("hud-top");
    hudBottom = document.getElementById("hud-bottom");
    titleScreen = document.getElementById("title-screen");
    inspectorCard = document.getElementById("inspector-card");
    ledgerModal = document.getElementById("ledger-modal");
    ledgerBody = document.getElementById("ledger-body");
    endModal = document.getElementById("end-modal");
    endCard = document.getElementById("end-card");
    toastBanner = document.getElementById("toast-banner");
    soilStrip = document.getElementById("soil-strip");
    elSeasonDot = document.getElementById("season-dot");
    elSeason = document.getElementById("hud-season");
    elGoal = document.getElementById("hud-goal");
    elGrain = document.getElementById("hud-grain");
    elSerfs = document.getElementById("hud-serfs");
    elLoyalty = document.getElementById("hud-loyalty");
    elMill = document.getElementById("hud-mill");
    elQuota = document.getElementById("hud-quota");
    elControlHint = document.getElementById("control-hint");
    btnStart = document.getElementById("btn-start");
    btnAdvance = document.getElementById("btn-advance");
    btnLedger = document.getElementById("btn-ledger");
    btnLedgerClose = document.getElementById("btn-ledger-close");
    btnMute = document.getElementById("btn-mute");
    activeInspector = null;
    activeLedgerTab = "fields";
    toastTimer = null;
    lastState = null;
    abortController = new AbortController();
    destroy() {
      this.abortController.abort();
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
        this.toastTimer = null;
      }
    }
    updateDeviceHint() {
      const isTouch = window.matchMedia("(pointer: coarse)").matches;
      this.elControlHint.textContent = isTouch ? "Tap lanes to walk \u2022 Tap fields & buildings to manage" : "WASD / Arrows or Click to walk \u2022 Click fields & buildings to manage";
    }
    bindStaticEvents() {
      const sig = { signal: this.abortController.signal };
      this.btnStart.addEventListener(
        "click",
        (e) => {
          e.stopPropagation();
          this.callbacks.onStart();
        },
        sig
      );
      this.titleScreen.addEventListener(
        "click",
        (e) => {
          if (e.target === this.titleScreen) {
            this.callbacks.onStart();
          }
        },
        sig
      );
      this.btnAdvance.addEventListener(
        "click",
        () => {
          this.callbacks.onAdvanceSeason();
        },
        sig
      );
      this.btnLedger.addEventListener(
        "click",
        () => {
          this.toggleLedger(true);
        },
        sig
      );
      this.btnLedgerClose.addEventListener(
        "click",
        () => {
          this.toggleLedger(false);
        },
        sig
      );
      this.ledgerModal.addEventListener(
        "click",
        (e) => {
          if (e.target === this.ledgerModal) this.toggleLedger(false);
        },
        sig
      );
      const tabButtons = Array.from(this.ledgerModal.querySelectorAll("[data-ledger-tab]"));
      for (const btn of tabButtons) {
        btn.addEventListener(
          "click",
          () => {
            const tab = btn.dataset.ledgerTab;
            this.activeLedgerTab = tab;
            for (const b of tabButtons) {
              b.classList.toggle("btn-active", b === btn);
            }
            if (this.lastState) this.renderLedgerBody(this.lastState);
          },
          sig
        );
      }
      this.btnMute.addEventListener(
        "click",
        () => {
          const muted = this.callbacks.onToggleMute();
          this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
        },
        sig
      );
    }
    setMutedLabel(muted) {
      this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
    }
    showToast(message, durationMs = 3600) {
      this.toastBanner.textContent = message;
      this.toastBanner.classList.add("visible");
      if (this.toastTimer !== null) {
        window.clearTimeout(this.toastTimer);
      }
      this.toastTimer = window.setTimeout(() => {
        this.toastBanner.classList.remove("visible");
        this.toastTimer = null;
      }, durationMs);
    }
    toggleLedger(force) {
      const show = force !== void 0 ? force : this.ledgerModal.classList.contains("hidden");
      this.ledgerModal.classList.toggle("hidden", !show);
      if (show && this.lastState) {
        this.renderLedgerBody(this.lastState);
      }
    }
    isModalOpen() {
      return !this.ledgerModal.classList.contains("hidden") || !this.endModal.classList.contains("hidden");
    }
    setInspector(id) {
      this.activeInspector = id;
      if (id !== null) {
        this.toastBanner.classList.remove("visible");
      }
      if (this.lastState) {
        this.renderInspector(this.lastState);
      }
    }
    getInspector() {
      return this.activeInspector;
    }
    sync(state) {
      this.lastState = state;
      const isTitle = state.screen === "title";
      const isPlaying = state.screen === "playing";
      const isEnd = state.screen === "victory" || state.screen === "gameover";
      this.titleScreen.classList.toggle("hidden", !isTitle);
      this.hudTop.classList.toggle("hidden", isTitle);
      this.hudBottom.classList.toggle("hidden", !isPlaying);
      this.endModal.classList.toggle("hidden", !isEnd);
      if (isTitle) {
        this.inspectorCard.classList.add("hidden");
        this.ledgerModal.classList.add("hidden");
        return;
      }
      this.elSeasonDot.style.background = SEASON_COLORS[state.season];
      this.elSeason.textContent = `${SEASON_LABELS[state.season]}, Year ${state.year}`;
      this.elGoal.textContent = state.endlessMode ? `Endless Chronicle \u2022 Score ${state.score}` : `Year ${Math.min(state.year, state.targetYears)} of ${state.targetYears} \u2022 Strikes ${state.lordStrikes}/2`;
      this.elGrain.textContent = `${state.grain} bu`;
      this.elGrain.className = `stat-value ${state.grain >= state.lordQuota ? "stat-good" : state.grain < 25 ? "stat-bad" : "stat-warn"}`;
      this.elSerfs.textContent = `${state.serfs}`;
      this.elSerfs.className = `stat-value ${state.serfs >= 10 ? "stat-good" : state.serfs <= 4 ? "stat-bad" : "stat-warn"}`;
      this.elLoyalty.textContent = `${state.loyalty}%`;
      this.elLoyalty.className = `stat-value ${state.loyalty >= 65 ? "stat-good" : state.loyalty < 38 ? "stat-bad" : "stat-warn"}`;
      this.elMill.textContent = `${state.millCondition}%`;
      this.elMill.className = `stat-value ${state.millCondition >= 70 ? "stat-good" : state.millCondition < 40 ? "stat-bad" : "stat-warn"}`;
      this.elQuota.textContent = `${state.lordQuota} bu`;
      this.elQuota.className = `stat-value ${state.lordStrikes > 0 ? "stat-bad" : ""}`;
      if (state.season === "spring") {
        this.btnAdvance.textContent = "Plant & Enter Summer \u2192";
        this.btnAdvance.className = "btn btn-forest";
      } else if (state.season === "summer") {
        this.btnAdvance.textContent = "Reap Autumn Harvest \u2192";
        this.btnAdvance.className = "btn btn-primary";
      } else if (state.season === "autumn") {
        this.btnAdvance.textContent = "Brace for Winter \u2192";
        this.btnAdvance.className = "btn btn-frost";
      } else if (!state.winterRationsAllocated) {
        this.btnAdvance.textContent = "Allocate Winter Reserves!";
        this.btnAdvance.className = "btn btn-primary";
      } else {
        this.btnAdvance.textContent = `Dawn Year ${state.year + 1} Spring \u2192`;
        this.btnAdvance.className = "btn btn-forest";
      }
      this.renderSoilStrip(state);
      this.renderInspector(state);
      if (!this.ledgerModal.classList.contains("hidden")) {
        this.renderLedgerBody(state);
      }
      if (isEnd) {
        this.renderEndModal(state);
      }
    }
    renderSoilStrip(state) {
      this.soilStrip.innerHTML = "";
      for (const f of state.fields) {
        const exhausted = isFieldExhausted(f);
        const chip = document.createElement("div");
        chip.className = "soil-chip";
        const barColor = f.nitrogen >= 60 ? "#3b823f" : f.nitrogen >= 38 ? "#c98a22" : "#a82c2c";
        chip.innerHTML = `
        <div class="soil-chip-head">
          <span>${f.name.replace(" Field", "")}</span>
          <span style="color:${barColor}">${f.nitrogen}% N</span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${f.nitrogen}%;background:${barColor}"></div></div>
        <div class="soil-chip-crop">${CROP_SPECS[f.crop].shortLabel}${exhausted ? " \u26A0 Wilted" : ""}</div>
      `;
        chip.addEventListener("click", () => {
          this.callbacks.onSelectLocation(f.id);
        });
        this.soilStrip.appendChild(chip);
      }
    }
    renderInspector(state) {
      if (!this.activeInspector || state.screen !== "playing") {
        this.inspectorCard.classList.add("hidden");
        return;
      }
      this.inspectorCard.classList.remove("hidden");
      if (this.activeInspector === "field_north" || this.activeInspector === "field_west" || this.activeInspector === "field_south") {
        const field = state.fields.find((f) => f.id === this.activeInspector);
        this.renderFieldInspector(state, field);
      } else if (this.activeInspector === "watermill") {
        this.renderWatermillInspector(state);
      } else if (this.activeInspector === "manor_hall") {
        this.renderManorHallInspector(state);
      } else if (this.activeInspector === "cottages") {
        this.renderCottagesInspector(state);
      }
    }
    renderFieldInspector(state, field) {
      const canPlant = state.season === "spring";
      const exhausted = isFieldExhausted(field);
      const projected = getProjectedFieldYield(state, field);
      const barColor = field.nitrogen >= 60 ? "#3b823f" : field.nitrogen >= 38 ? "#c98a22" : "#a82c2c";
      this.inspectorCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">${field.name}</h2>
          <div class="card-sub">Strip-Farmed Plot &bull; ${CROP_SPECS[field.crop].label}</div>
        </div>
        <button class="btn btn-sm card-close" id="insp-close">&times;</button>
      </div>

      <div class="card-section">
        <div class="section-label">Soil Nitrogen Fertility: ${field.nitrogen}%</div>
        <div class="bar-track" style="height:10px;margin-bottom:6px;">
          <div class="bar-fill" style="width:${field.nitrogen}%;background:${barColor}"></div>
        </div>
        <div style="font-size:13px;color:var(--ink-muted);">
          Consecutive cropped years: <strong>${field.consecutiveCrops}</strong> &bull;
          Projected yield: <strong>${projected} bu</strong>
        </div>
      </div>

      ${exhausted ? `
        <div class="card-section warn-box">
          <strong>Exhausted Soil!</strong> Skipping the fallow cycle has wilted these strips. Rotate to <strong>Fallow Pasture</strong> next Spring to restore nitrogen.
        </div>
      ` : ""}

      <div class="card-section">
        <div class="section-label">${canPlant ? "Assign Crop for Year " + state.year : "Crop Rotation (Changes in Spring)"}</div>
        <div class="choice-grid" id="crop-choices"></div>
      </div>
    `;
      this.inspectorCard.querySelector("#insp-close").addEventListener("click", () => {
        this.callbacks.onSelectLocation(null);
      });
      const container = this.inspectorCard.querySelector("#crop-choices");
      ["wheat", "oats", "fallow"].forEach((cropKey) => {
        const spec = CROP_SPECS[cropKey];
        const btn = document.createElement("button");
        btn.className = `btn choice-btn ${field.crop === cropKey ? "btn-active" : ""}`;
        btn.disabled = !canPlant;
        btn.innerHTML = `
        <span class="choice-btn-title">${spec.label}</span>
        <span class="choice-btn-desc">${spec.summary}</span>
      `;
        btn.addEventListener("click", () => {
          this.callbacks.onAssignCrop(field.id, cropKey);
        });
        container.appendChild(btn);
      });
    }
    renderWatermillInspector(state) {
      const canRepair = state.millCondition < 100 && state.grain >= REPAIR_COST_GRAIN;
      const eff = Math.round((0.55 + state.millCondition / 100 * 0.45) * 100);
      this.inspectorCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">Stone Watermill</h2>
          <div class="card-sub">Milling Efficiency: ${eff}% &bull; Condition: ${state.millCondition}%</div>
        </div>
        <button class="btn btn-sm card-close" id="insp-close">&times;</button>
      </div>

      <div class="card-section">
        <div class="section-label">Mill Wheel &amp; Stone Repair</div>
        <button class="btn btn-forest" style="width:100%;" id="btn-repair-mill" ${canRepair ? "" : "disabled"}>
          Repair Watermill (+${REPAIR_GAIN}% cond, costs ${REPAIR_COST_GRAIN} bu)
        </button>
      </div>

      <div class="card-section">
        <div class="section-label">Peasant Mill Fee (Banality Toll)</div>
        <div class="choice-row" id="mill-fee-row"></div>
        <div style="font-size:12.5px;color:var(--ink-muted);margin-top:6px;">
          Current toll adds <strong>+${MILL_FEE_SPECS[state.millFee].bonusGrain} bu</strong> at Autumn harvest
          and shifts loyalty <strong>${MILL_FEE_SPECS[state.millFee].loyaltyPerSeason > 0 ? "+" : ""}${MILL_FEE_SPECS[state.millFee].loyaltyPerSeason}%</strong> per season.
        </div>
      </div>
    `;
      this.inspectorCard.querySelector("#insp-close").addEventListener("click", () => {
        this.callbacks.onSelectLocation(null);
      });
      this.inspectorCard.querySelector("#btn-repair-mill").addEventListener("click", () => {
        this.callbacks.onRepairMill();
      });
      const row = this.inspectorCard.querySelector("#mill-fee-row");
      ["low", "medium", "high"].forEach((tier) => {
        const spec = MILL_FEE_SPECS[tier];
        const btn = document.createElement("button");
        btn.className = `btn btn-sm ${state.millFee === tier ? "btn-active" : ""}`;
        btn.innerHTML = `${spec.label}<br><small>${spec.rateText}</small>`;
        btn.addEventListener("click", () => this.callbacks.onSetMillFee(tier));
        row.appendChild(btn);
      });
    }
    renderManorHallInspector(state) {
      const projectedHarvest = getProjectedTotalHarvest(state);
      const isAutumn = state.season === "autumn";
      const isWinter = state.season === "winter";
      const canFeast = isAutumn && !state.feastHeldThisAutumn && state.grain >= FEAST_COST_GRAIN;
      let seasonalHtml = "";
      if (isWinter) {
        const fullCost = getWinterRationCost(state, "full");
        const halfCost = getWinterRationCost(state, "half");
        seasonalHtml = `
        <div class="card-section warn-box">
          <strong>Winter Blizzard Crisis!</strong> Allocate emergency granary reserves for your ${state.serfs} serfs before Spring.
        </div>
        <div class="card-section">
          <div class="section-label">Emergency Granary Reserves ${state.winterRationsAllocated ? "(Allocated)" : ""}</div>
          <div class="choice-grid" id="winter-choices">
            <button class="btn choice-btn ${state.winterChoice === "full" ? "btn-active" : ""}" data-winter="full" ${state.winterRationsAllocated || state.grain < fullCost ? "disabled" : ""}>
              <span class="choice-btn-title">Full Rations (${fullCost} bu)</span>
              <span class="choice-btn-desc">Warm hearths &amp; full loaves. Serf Loyalty +8%.</span>
            </button>
            <button class="btn choice-btn ${state.winterChoice === "half" ? "btn-active" : ""}" data-winter="half" ${state.winterRationsAllocated || state.grain < halfCost ? "disabled" : ""}>
              <span class="choice-btn-title">Half Rations (${halfCost} bu)</span>
              <span class="choice-btn-desc">Stretch the granary. Serf Loyalty -9%.</span>
            </button>
            <button class="btn choice-btn ${state.winterChoice === "none" ? "btn-active" : ""}" data-winter="none" ${state.winterRationsAllocated ? "disabled" : ""}>
              <span class="choice-btn-title">Withhold Reserves (0 bu)</span>
              <span class="choice-btn-desc">Save grain for Spring. Loyalty -24%, risk charter-town flight.</span>
            </button>
          </div>
        </div>
      `;
      } else if (isAutumn) {
        seasonalHtml = `
        <div class="card-section">
          <div class="section-label">Autumn Harvest Banquet</div>
          <button class="btn btn-primary" style="width:100%;" id="btn-feast" ${canFeast ? "" : "disabled"}>
            ${state.feastHeldThisAutumn ? "Banquet Celebrated This Autumn!" : `Host Harvest Banquet (${FEAST_COST_GRAIN} bu \u2192 +${FEAST_LOYALTY_GAIN}% Loyalty)`}
          </button>
        </div>
      `;
      }
      this.inspectorCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">Manor Hall &amp; Granary</h2>
          <div class="card-sub">Feudal Dues &bull; Granary: ${state.grain} bu</div>
        </div>
        <button class="btn btn-sm card-close" id="insp-close">&times;</button>
      </div>

      <div class="card-section info-box">
        <strong>Lord's Autumn Quota:</strong> ${state.lordQuota} bu/year (Strikes: ${state.lordStrikes}/2)<br>
        <strong>Projected Harvest:</strong> ~${projectedHarvest} bu
      </div>

      <div class="card-section">
        <div class="section-label">Serf Labor-Day Obligations</div>
        <div class="choice-row" id="labor-row"></div>
        <div style="font-size:12.5px;color:var(--ink-muted);margin-top:6px;">
          Output factor: <strong>${Math.round(LABOR_SPECS[state.laborDays].mult * 100)}%</strong> &bull;
          Loyalty drift: <strong>${LABOR_SPECS[state.laborDays].loyaltyPerSeason > 0 ? "+" : ""}${LABOR_SPECS[state.laborDays].loyaltyPerSeason}%</strong>/season.
        </div>
      </div>

      ${seasonalHtml}
    `;
      this.inspectorCard.querySelector("#insp-close").addEventListener("click", () => {
        this.callbacks.onSelectLocation(null);
      });
      const laborRow = this.inspectorCard.querySelector("#labor-row");
      [2, 3, 4].forEach((days) => {
        const btn = document.createElement("button");
        btn.className = `btn btn-sm ${state.laborDays === days ? "btn-active" : ""}`;
        btn.textContent = LABOR_SPECS[days].label;
        btn.addEventListener("click", () => this.callbacks.onSetLaborDays(days));
        laborRow.appendChild(btn);
      });
      const feastBtn = this.inspectorCard.querySelector("#btn-feast");
      if (feastBtn) {
        feastBtn.addEventListener("click", () => this.callbacks.onHostBanquet());
      }
      const winterBtns = this.inspectorCard.querySelectorAll("[data-winter]");
      winterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          this.callbacks.onAllocateWinter(btn.dataset.winter);
        });
      });
    }
    renderCottagesInspector(state) {
      const flightRisk = state.loyalty < 36;
      this.inspectorCard.innerHTML = `
      <div class="card-header">
        <div>
          <h2 class="card-title">Peasant Cottages</h2>
          <div class="card-sub">${state.serfs} Serf Households &bull; Loyalty ${state.loyalty}%</div>
        </div>
        <button class="btn btn-sm card-close" id="insp-close">&times;</button>
      </div>

      <div class="card-section ${flightRisk ? "warn-box" : "info-box"}">
        ${flightRisk ? "<strong>Flight to Charter Towns!</strong> Loyalty is below 36%. Over-taxed serfs are slipping south to seek freedom in growing charter towns. Lower fees, ease labor days, or host an Autumn Harvest Banquet!" : state.loyalty >= 82 ? "<strong>Content Village:</strong> High loyalty keeps labor strong and attracts new peasant families each Spring." : "<strong>Steady Hearths:</strong> Serfs tend both their own strips and the Lord's demesne in exchange for protection and fair customs."}
      </div>

      <div class="card-section" style="font-size:13.5px;line-height:1.45;">
        <strong>Current Obligations:</strong><br>
        &bull; Labor Days: <strong>${LABOR_SPECS[state.laborDays].label}</strong> (Manor Hall)<br>
        &bull; Mill Fee: <strong>${MILL_FEE_SPECS[state.millFee].label} (${MILL_FEE_SPECS[state.millFee].rateText})</strong> (Watermill)<br>
        &bull; Winter Rations Needed: <strong>${state.serfs * 2} bu</strong> (Full) / <strong>${state.serfs} bu</strong> (Half)
      </div>
    `;
      this.inspectorCard.querySelector("#insp-close").addEventListener("click", () => {
        this.callbacks.onSelectLocation(null);
      });
    }
    renderLedgerBody(state) {
      if (this.activeLedgerTab === "fields") {
        this.ledgerBody.innerHTML = `
        <h3>The Three-Field Crop Rotation System</h3>
        <p>In medieval Europe, manors divided arable land into <strong>three open fields</strong> farmed in long strips. Instead of leaving half the land idle, farmers rotated crops across three years to keep soil fertile and produce more food.</p>
        <p>&bull; <strong>Winter Wheat:</strong> Produces the largest grain harvest for bread and feudal quotas, but heavily drains soil nitrogen (<strong>-30%</strong>).</p>
        <p>&bull; <strong>Spring Oats &amp; Legumes:</strong> Provides steady harvest while peas and beans naturally fix nitrogen back into the soil (<strong>+10%</strong>).</p>
        <p>&bull; <strong>Fallow Pasture:</strong> Resting a field lets clover grow and sheep/livestock graze, restoring <strong>+38% nitrogen</strong> and clearing soil fatigue.</p>
        <p><strong>Warning:</strong> Planting the same field for 2&ndash;3+ consecutive years without a Fallow rest causes yields to plunge steeply and turns the strips dull, brown, and wilted.</p>
      `;
      } else if (this.activeLedgerTab === "feudal") {
        this.ledgerBody.innerHTML = `
        <h3>Manorial Economy &amp; Mutual Obligations</h3>
        <p>A medieval manor was a self-sufficient community bound by custom between the <strong>Lord/Knights</strong> and the <strong>Peasant Serfs</strong>:</p>
        <p>&bull; <strong>Feudal Quota:</strong> Every Autumn, the manor must deliver grain to support the Lord and his knights. Failing twice revokes your bailiff office.</p>
        <p>&bull; <strong>Labor Days &amp; Mill Fees:</strong> Serfs owe weekly labor on the manor's fields and pay a toll at the Lord's stone watermill. Pushing fees or labor too high drains serf loyalty.</p>
        <p>&bull; <strong>Charter Towns:</strong> If loyalty falls below <strong>36%</strong>, serfs flee down the south road to growing medieval charter towns in search of freedom, shrinking your workforce.</p>
        <p>&bull; <strong>Banquets &amp; Winter Reserves:</strong> Spend surplus grain on an Autumn <strong>Harvest Banquet</strong> to raise loyalty, and keep grain in the granary for <strong>Winter Blizzard</strong> rations.</p>
      `;
      } else {
        const items = state.chronicle.map(
          (c) => `
          <div class="chronicle-item">
            <strong>Year ${c.year} &bull; ${SEASON_LABELS[c.season]}:</strong> ${c.text}
          </div>
        `
        ).join("");
        this.ledgerBody.innerHTML = `<h3>Estate Chronicle</h3>${items || "<p>No entries yet.</p>"}`;
      }
    }
    renderEndModal(state) {
      const isVictory = state.screen === "victory";
      this.endCard.innerHTML = `
      <div class="title-crest">${isVictory ? "Five-Year Chronicle Complete" : "Bailiff Office Revoked"}</div>
      <h2 class="title-h1" style="font-size:34px;margin-bottom:8px;">
        ${isVictory ? "Oakhaven Manor Thrives!" : "The Manor Falters"}
      </h2>
      <p class="title-sub" style="margin-bottom:12px;">
        ${isVictory ? "Through wise three-field rotations and fair feudal stewardship, your estate weathered five turning years with full granaries and loyal hearths." : state.gameOverReason}
      </p>
      <div class="end-stats">
        <div class="end-stat-box">
          <div class="stat-label">Final Score</div>
          <div class="stat-value">${state.score}</div>
        </div>
        <div class="end-stat-box">
          <div class="stat-label">Years Served</div>
          <div class="stat-value">${Math.max(1, state.year - (isVictory ? 1 : 0))}</div>
        </div>
        <div class="end-stat-box">
          <div class="stat-label">Serfs Remaining</div>
          <div class="stat-value">${state.serfs}</div>
        </div>
        <div class="end-stat-box">
          <div class="stat-label">Granary &amp; Loyalty</div>
          <div class="stat-value">${state.grain} bu &bull; ${state.loyalty}%</div>
        </div>
      </div>
      <div class="end-actions">
        ${isVictory ? '<button class="btn btn-forest" id="btn-endless">Continue Endless Mode</button>' : ""}
        <button class="btn btn-primary" id="btn-restart">Begin New Chronicle</button>
      </div>
    `;
      const restartBtn = this.endCard.querySelector("#btn-restart");
      restartBtn.addEventListener("click", () => this.callbacks.onRestart());
      const endlessBtn = this.endCard.querySelector("#btn-endless");
      if (endlessBtn) {
        endlessBtn.addEventListener("click", () => this.callbacks.onContinueEndless());
      }
    }
  };

  // src/scenes/ManorScene.ts
  var WORLD_W = 1600;
  var WORLD_H = 1040;
  var BAILIFF_SPEED = 205;
  var BAILIFF_HEIGHT = 86;
  var SERF_HEIGHT = 78;
  var SEASON_GROUND_TINT = {
    spring: 16055528,
    summer: 16774092,
    autumn: 15911319,
    winter: 14412535
  };
  var SEASON_TREE_TINT = {
    spring: 15136980,
    summer: 16777215,
    autumn: 15768404,
    winter: 12769515
  };
  var LANDMARKS = [
    { id: "manor_hall", label: "Manor Hall & Granary", x: 790, y: 235, interactX: 790, interactY: 365, radius: 135 },
    { id: "watermill", label: "Stone Watermill", x: 1295, y: 465, interactX: 1175, interactY: 525, radius: 125 },
    { id: "cottages", label: "Peasant Cottages", x: 285, y: 470, interactX: 395, interactY: 530, radius: 125 },
    { id: "field_north", label: "North Field", x: 425, y: 245, interactX: 545, interactY: 335, radius: 130 },
    { id: "field_west", label: "West Field", x: 430, y: 760, interactX: 550, interactY: 695, radius: 130 },
    { id: "field_south", label: "South Field", x: 960, y: 765, interactX: 935, interactY: 660, radius: 130 }
  ];
  var ManorScene = class extends import_phaser.default.Scene {
    manorState;
    hud;
    meadowTile;
    seasonOverlay;
    streamGraphics;
    streamPhase = 0;
    bailiff;
    bailiffShadow;
    bailiffFacing = "down";
    bailiffCurrentAnim = "";
    tallyTimer = 0;
    stepSfxTimer = 0;
    walkTarget = null;
    targetRing;
    animMeta = {};
    fieldPatchSprites = {
      field_north: [],
      field_west: [],
      field_south: []
    };
    fieldSignTexts = {};
    fieldBars = {};
    oakTrees = [];
    serfs = [];
    weatherMotes = [];
    cursors;
    wasd;
    paused = false;
    lastGamepadInteract = false;
    resizeHandler;
    constructor() {
      super({ key: "ManorScene" });
    }
    init() {
      this.manorState = createInitialState();
      this.walkTarget = null;
      this.tallyTimer = 0;
      this.stepSfxTimer = 0;
      this.bailiffFacing = "down";
      this.bailiffCurrentAnim = "";
      this.paused = false;
      this.serfs = [];
      this.oakTrees = [];
      this.weatherMotes = [];
      this.fieldPatchSprites = { field_north: [], field_west: [], field_south: [] };
    }
    preload() {
      const packs = [
        "bailiff_idle",
        "bailiff_walk_side",
        "bailiff_walk_down",
        "bailiff_walk_up",
        "bailiff_tally",
        "serf_idle",
        "serf_walk_side"
      ];
      for (const p of packs) {
        this.load.pack(`${p}_pack`, `assets/${p}/pack.json`);
      }
      this.load.image("meadow_tile", "assets/backgrounds/meadow_tile.png");
      this.load.image("manor_hall", "assets/sprites/manor_hall.png");
      this.load.image("watermill", "assets/sprites/watermill.png");
      this.load.image("cottage", "assets/sprites/cottage.png");
      this.load.image("oak_tree", "assets/sprites/oak_tree.png");
      this.load.spritesheet("crops_sheet", "assets/sprites/crops_sheet_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
    }
    create() {
      this.readAnimMetadata();
      this.buildWorldGround();
      this.buildStreamAndBridge();
      this.buildFields();
      this.buildBuildingsAndTrees();
      this.buildBailiff();
      this.buildSerfs();
      this.buildWeatherMotes();
      this.setupCameraAndInput();
      this.setupHud();
      this.applySeasonVisuals();
      this.registerWindowHandle();
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
        this.hud?.destroy();
      });
    }
    readAnimMetadata() {
      const names = [
        "bailiff_idle",
        "bailiff_walk_side",
        "bailiff_walk_down",
        "bailiff_walk_up",
        "bailiff_tally",
        "serf_idle",
        "serf_walk_side"
      ];
      for (const name of names) {
        const json = this.cache.json.get(`${name}__anims`);
        this.animMeta[name] = {
          origin: json?.origin ?? [0.5, 0.96],
          cycleSeconds: json?.cycleSeconds ?? 0.85,
          strideHeights: json?.strideHeights ?? 0.9
        };
      }
    }
    buildWorldGround() {
      const tex = this.textures.get("meadow_tile");
      tex.setFilter(import_phaser.default.Textures.FilterMode.LINEAR);
      this.meadowTile = this.add.tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, "meadow_tile").setDepth(0);
      const lanes = this.add.graphics().setDepth(2);
      const drawStoneRoad = (points, width) => {
        lanes.lineStyle(width + 14, 9137991, 0.72);
        lanes.beginPath();
        lanes.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++) lanes.lineTo(points[i][0], points[i][1]);
        lanes.strokePath();
        lanes.lineStyle(width, 13285526, 0.92);
        lanes.beginPath();
        lanes.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++) lanes.lineTo(points[i][0], points[i][1]);
        lanes.strokePath();
        lanes.lineStyle(Math.max(6, width - 16), 14602418, 0.55);
        lanes.beginPath();
        lanes.moveTo(points[0][0], points[0][1]);
        for (let i = 1; i < points.length; i++) lanes.lineTo(points[i][0], points[i][1]);
        lanes.strokePath();
      };
      drawStoneRoad([[790, 340], [790, 520], [740, 620], [740, 1030]], 44);
      drawStoneRoad([[790, 520], [560, 520], [390, 520]], 38);
      drawStoneRoad([[560, 520], [545, 340]], 32);
      drawStoneRoad([[560, 520], [555, 690]], 32);
      drawStoneRoad([[790, 520], [1195, 520]], 38);
      drawStoneRoad([[740, 620], [935, 650]], 32);
      lanes.fillStyle(10127467, 0.45);
      for (let i = 0; i < 65; i++) {
        const px = 410 + i * 173 % 780;
        const py = 504 + i * 47 % 32;
        lanes.fillCircle(px, py, 2.5 + i % 3);
      }
      this.add.text(740, 995, "\u2193 South Road to Charter Towns", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#fdf5e1",
        backgroundColor: "#4b331d",
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5).setDepth(5);
    }
    buildStreamAndBridge() {
      this.streamGraphics = this.add.graphics().setDepth(3);
      this.drawStream(0);
      const bridge = this.add.graphics().setDepth(4);
      bridge.fillStyle(8219476, 1);
      bridge.fillRoundedRect(1085, 488, 120, 64, 8);
      bridge.fillStyle(13219992, 1);
      bridge.fillRoundedRect(1092, 496, 106, 48, 5);
      bridge.lineStyle(3, 5193259, 0.9);
      bridge.strokeRoundedRect(1085, 488, 120, 64, 8);
      bridge.fillStyle(9337956, 1);
      bridge.fillRect(1090, 486, 110, 7);
      bridge.fillRect(1090, 547, 110, 7);
    }
    drawStream(phase) {
      const g = this.streamGraphics;
      g.clear();
      const isWinter = this.manorState.season === "winter";
      const bankColor = isWinter ? 10137280 : 7956554;
      const waterColor = isWinter ? 10340323 : 5148600;
      const rippleColor = isWinter ? 15398655 : 10868976;
      const pts = [
        [1175, -20],
        [1140, 210],
        [1155, 465],
        [1145, 720],
        [1190, 1060]
      ];
      g.lineStyle(86, bankColor, 0.85);
      g.beginPath();
      g.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
      g.strokePath();
      g.lineStyle(66, waterColor, 0.95);
      g.beginPath();
      g.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
      g.strokePath();
      g.lineStyle(2.5, rippleColor, isWinter ? 0.45 : 0.65);
      for (let i = 0; i < 16; i++) {
        const y = (i * 70 + phase * 38) % (WORLD_H + 60) - 30;
        const x = 1148 + Math.sin(y * 0.012) * 14 + (i % 3 - 1) * 12;
        g.beginPath();
        g.moveTo(x - 6, y);
        g.lineTo(x + 6, y + 10);
        g.strokePath();
      }
    }
    buildFields() {
      const fieldCoords = [
        { id: "field_north", cx: 385, cy: 235, title: "North Field" },
        { id: "field_west", cx: 390, cy: 775, title: "West Field" },
        { id: "field_south", cx: 955, cy: 785, title: "South Field" }
      ];
      for (const fc of fieldCoords) {
        const border = this.add.graphics().setDepth(4);
        border.fillStyle(7032366, 0.45);
        border.fillRoundedRect(fc.cx - 178, fc.cy - 102, 356, 204, 14);
        border.lineStyle(3, 6045216, 0.85);
        border.strokeRoundedRect(fc.cx - 178, fc.cy - 102, 356, 204, 14);
        const patches = [];
        for (let row = 0; row < 2; row++) {
          for (let col = 0; col < 3; col++) {
            const px = fc.cx - 106 + col * 106;
            const py = fc.cy - 44 + row * 88;
            const sp = this.add.sprite(px, py, "crops_sheet", 0).setScale(0.45).setDepth(5 + row * 0.1);
            patches.push(sp);
          }
        }
        this.fieldPatchSprites[fc.id] = patches;
        const hitZone = this.add.zone(fc.cx, fc.cy, 350, 200).setInteractive({ useHandCursor: true }).setDepth(15);
        hitZone.on("pointerdown", (pointer) => {
          pointer.event.stopPropagation();
          this.walkAndInspect(fc.id);
        });
        const signBg = this.add.graphics().setDepth(16);
        signBg.fillStyle(16116434, 0.94);
        signBg.fillRoundedRect(fc.cx - 98, fc.cy - 134, 196, 42, 7);
        signBg.lineStyle(2, 8082985, 1);
        signBg.strokeRoundedRect(fc.cx - 98, fc.cy - 134, 196, 42, 7);
        const signText = this.add.text(fc.cx, fc.cy - 122, fc.title, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "13.5px",
          fontStyle: "bold",
          color: "#2b1d12"
        }).setOrigin(0.5, 0).setDepth(17);
        this.fieldSignTexts[fc.id] = signText;
        const bar = this.add.graphics().setDepth(17);
        this.fieldBars[fc.id] = bar;
      }
      this.refreshFieldVisuals();
    }
    buildBuildingsAndTrees() {
      const hall = this.add.image(790, 225, "manor_hall").setScale(0.54).setDepth(10).setInteractive({ useHandCursor: true });
      hall.on("pointerdown", (p) => {
        p.event.stopPropagation();
        this.walkAndInspect("manor_hall");
      });
      this.addLandmarkBadge(790, 95, "Manor Hall & Granary");
      const mill = this.add.image(1285, 445, "watermill").setScale(0.52).setDepth(11).setInteractive({ useHandCursor: true });
      mill.on("pointerdown", (p) => {
        p.event.stopPropagation();
        this.walkAndInspect("watermill");
      });
      this.addLandmarkBadge(1285, 322, "Stone Watermill");
      const c1 = this.add.image(250, 445, "cottage").setScale(0.46).setDepth(10).setInteractive({ useHandCursor: true });
      const c2 = this.add.image(350, 520, "cottage").setScale(0.42).setFlipX(true).setDepth(11).setInteractive({ useHandCursor: true });
      const onCottageClick = (p) => {
        p.event.stopPropagation();
        this.walkAndInspect("cottages");
      };
      c1.on("pointerdown", onCottageClick);
      c2.on("pointerdown", onCottageClick);
      this.addLandmarkBadge(250, 366, "Peasant Cottages");
      const treeCoords = [
        [115, 130, 0.44],
        [635, 110, 0.38],
        [1015, 125, 0.43],
        [1425, 155, 0.45],
        [100, 560, 0.42],
        [125, 920, 0.46],
        [1435, 765, 0.44],
        [1355, 925, 0.4],
        [620, 945, 0.36]
      ];
      for (const [tx, ty, sc] of treeCoords) {
        const tree = this.add.image(tx, ty, "oak_tree").setScale(sc).setDepth(9 + ty * 4e-3);
        this.oakTrees.push(tree);
      }
      this.seasonOverlay = this.add.rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 0, 0).setDepth(45);
    }
    addLandmarkBadge(x, y, text) {
      this.add.text(x, y, text, {
        fontFamily: "MedievalSharp, Georgia, serif",
        fontSize: "15px",
        color: "#2b1d12",
        backgroundColor: "#f5ead2",
        padding: { x: 9, y: 4 }
      }).setOrigin(0.5).setDepth(18);
    }
    buildBailiff() {
      this.targetRing = this.add.circle(0, 0, 14, 15781755, 0.25).setStrokeStyle(2.5, 9380900, 0.85).setVisible(false).setDepth(12);
      this.bailiffShadow = this.add.ellipse(790, 468, 34, 14, 2299403, 0.32).setDepth(19);
      this.bailiff = this.add.sprite(790, 468, "bailiff_idle__f000").setDepth(20);
      this.playBailiffAnim("bailiff_idle", false);
    }
    playBailiffAnim(key, flipX, speedPx = 0) {
      this.bailiff.setFlipX(flipX);
      if (this.bailiffCurrentAnim !== key) {
        this.bailiffCurrentAnim = key;
        const meta = this.animMeta[key] ?? { origin: [0.5, 0.96], cycleSeconds: 0.85, strideHeights: 0.9 };
        this.bailiff.setOrigin(meta.origin[0], meta.origin[1]);
        if (this.anims.exists(key)) {
          this.bailiff.play(key, true);
        }
      }
      if (speedPx > 1 && key.includes("walk")) {
        const meta = this.animMeta[key] ?? { origin: [0.5, 0.96], cycleSeconds: 0.85, strideHeights: 0.9 };
        const rate = import_phaser.default.Math.Clamp(speedPx * meta.cycleSeconds / (meta.strideHeights * BAILIFF_HEIGHT), 0.7, 1.85);
        this.bailiff.anims.timeScale = rate;
      } else {
        this.bailiff.anims.timeScale = 1;
      }
    }
    buildSerfs() {
      const waypoints = [
        [435, 530],
        [540, 355],
        [545, 685],
        [940, 650],
        [1135, 520]
      ];
      for (let i = 0; i < 4; i++) {
        const start = waypoints[i % waypoints.length];
        const sprite = this.add.sprite(start[0], start[1], "serf_idle__f000").setDepth(19);
        const meta = this.animMeta["serf_idle"] ?? { origin: [0.5, 0.95], cycleSeconds: 1, strideHeights: 0.9 };
        sprite.setOrigin(meta.origin[0], meta.origin[1]);
        if (this.anims.exists("serf_idle")) sprite.play("serf_idle");
        this.serfs.push({
          sprite,
          homeX: start[0],
          homeY: start[1],
          targetX: waypoints[(i + 1) % waypoints.length][0],
          targetY: waypoints[(i + 1) % waypoints.length][1],
          waitTimer: 1.2 + i * 0.8,
          fleeing: false,
          speed: 68 + i * 8
        });
      }
    }
    buildWeatherMotes() {
      for (let i = 0; i < 36; i++) {
        const x = import_phaser.default.Math.Between(0, WORLD_W);
        const y = import_phaser.default.Math.Between(0, WORLD_H);
        const gfx = this.add.circle(x, y, import_phaser.default.Math.Between(2, 4), 16777215, 0.65).setDepth(46);
        this.weatherMotes.push({
          gfx,
          vx: import_phaser.default.Math.FloatBetween(-18, 22),
          vy: import_phaser.default.Math.FloatBetween(18, 45),
          swayPhase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
    }
    setupCameraAndInput() {
      this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
      this.cameras.main.startFollow(this.bailiff, true, 0.1, 0.1);
      const applyLayout = () => {
        const w = this.scale.width;
        const h = this.scale.height;
        const zoom = import_phaser.default.Math.Clamp(Math.min(w / 1180, h / 690), 0.62, 1.15);
        this.cameras.main.setZoom(zoom);
      };
      applyLayout();
      this.resizeHandler = applyLayout;
      this.scale.on("resize", applyLayout);
      this.input.on("pointerdown", (pointer) => {
        if (this.manorState.screen !== "playing" || this.hud.isModalOpen()) return;
        unlockAndStartBgm();
        const wx = import_phaser.default.Math.Clamp(pointer.worldX, 90, WORLD_W - 90);
        const wy = import_phaser.default.Math.Clamp(pointer.worldY, 110, WORLD_H - 70);
        this.walkTarget = { x: wx, y: wy };
        this.targetRing.setPosition(wx, wy).setVisible(true);
      });
      if (this.input.keyboard) {
        this.cursors = this.input.keyboard.createCursorKeys();
        this.wasd = {
          W: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W),
          A: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A),
          S: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S),
          D: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D),
          E: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E),
          SPACE: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE),
          L: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.L),
          M: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.M),
          ESC: this.input.keyboard.addKey(import_phaser.default.Input.Keyboard.KeyCodes.ESC)
        };
        this.wasd.E.on("down", () => this.tryInteractNearest());
        this.wasd.SPACE.on("down", () => {
          if (this.manorState.screen === "title") {
            this.startGame();
          } else if (this.manorState.screen === "playing" && !this.hud.isModalOpen()) {
            this.tryInteractNearest();
          }
        });
        this.wasd.L.on("down", () => {
          if (this.manorState.screen === "playing") {
            playSfx("ui");
            this.hud.toggleLedger();
          }
        });
        this.wasd.M.on("down", () => {
          const muted = toggleAudioMute();
          this.hud.setMutedLabel(muted);
        });
        this.wasd.ESC.on("down", () => {
          if (this.hud.isModalOpen()) {
            this.hud.toggleLedger(false);
          } else if (this.hud.getInspector()) {
            this.hud.setInspector(null);
          }
        });
      }
    }
    setupHud() {
      this.hud = new ManorHud({
        onStart: () => this.startGame(),
        onRestart: () => {
          playSfx("ui");
          this.scene.restart();
        },
        onContinueEndless: () => {
          playSfx("feast");
          continueEndlessMode(this.manorState);
          this.hud.sync(this.manorState);
          this.hud.showToast("Endless Chronicle unlocked! Keep Oakhaven Manor flourishing.");
        },
        onAdvanceSeason: () => this.handleAdvanceSeason(),
        onAssignCrop: (fieldId, crop) => this.handleAssignCrop(fieldId, crop),
        onSetMillFee: (tier) => this.handleSetMillFee(tier),
        onSetLaborDays: (days) => this.handleSetLaborDays(days),
        onRepairMill: () => this.handleRepairMill(),
        onHostBanquet: () => this.handleHostBanquet(),
        onAllocateWinter: (choice) => this.handleAllocateWinter(choice),
        onSelectLocation: (id) => {
          if (id) {
            this.walkAndInspect(id);
          } else {
            playSfx("ui", { volume: 0.45 });
            this.hud.setInspector(null);
          }
        },
        onToggleMute: () => toggleAudioMute()
      });
      this.hud.setMutedLabel(isAudioMuted());
      this.hud.sync(this.manorState);
    }
    startGame() {
      if (this.manorState.screen !== "title") return;
      unlockAndStartBgm();
      playSfx("tally");
      this.manorState.screen = "playing";
      this.hud.sync(this.manorState);
      this.hud.showToast("Year 1 Spring: Inspect your three fields to assign crops, then advance to Summer!");
    }
    walkAndInspect(id) {
      if (this.manorState.screen !== "playing") return;
      unlockAndStartBgm();
      const lm = LANDMARKS.find((l) => l.id === id);
      if (!lm) return;
      const dist = import_phaser.default.Math.Distance.Between(this.bailiff.x, this.bailiff.y, lm.interactX, lm.interactY);
      if (dist <= 95) {
        this.openInspectorWithTally(id);
      } else {
        this.walkTarget = { x: lm.interactX, y: lm.interactY, pendingInteract: id };
        this.targetRing.setPosition(lm.interactX, lm.interactY).setVisible(true);
        this.hud.setInspector(id);
        playSfx("ui", { volume: 0.5 });
      }
    }
    openInspectorWithTally(id) {
      this.triggerTallyAnim();
      playSfx("tally");
      this.hud.setInspector(id);
    }
    triggerTallyAnim() {
      this.tallyTimer = 0.7;
      this.playBailiffAnim("bailiff_tally", false);
    }
    tryInteractNearest() {
      let best = null;
      let bestDist = Infinity;
      for (const lm of LANDMARKS) {
        const d = import_phaser.default.Math.Distance.Between(this.bailiff.x, this.bailiff.y, lm.x, lm.y);
        if (d < lm.radius + 75 && d < bestDist) {
          best = lm;
          bestDist = d;
        }
      }
      if (best) {
        this.openInspectorWithTally(best.id);
      }
    }
    handleAssignCrop(fieldId, crop) {
      if (assignFieldCrop(this.manorState, fieldId, crop)) {
        this.triggerTallyAnim();
        playSfx("tally");
        this.refreshFieldVisuals();
        this.hud.sync(this.manorState);
        const f = this.manorState.fields.find((x) => x.id === fieldId);
        this.spawnFloatingText(this.bailiff.x, this.bailiff.y - 60, `${f.name}: ${CROP_SPECS[crop].shortLabel}`, "#2e5d34");
      }
    }
    handleSetMillFee(tier) {
      setMillFee(this.manorState, tier);
      this.triggerTallyAnim();
      playSfx("mill", { volume: 0.45 });
      this.hud.sync(this.manorState);
    }
    handleSetLaborDays(days) {
      setLaborDays(this.manorState, days);
      this.triggerTallyAnim();
      playSfx("tally");
      this.hud.sync(this.manorState);
    }
    handleRepairMill() {
      const res = repairWatermill(this.manorState);
      if (res.ok) {
        this.triggerTallyAnim();
        playSfx("mill");
        this.spawnFloatingText(1275, 420, "+40% Mill Repair!", "#2e5d34");
      } else {
        playSfx("warn", { volume: 0.45 });
      }
      this.hud.showToast(res.message);
      this.hud.sync(this.manorState);
    }
    handleHostBanquet() {
      const res = hostHarvestBanquet(this.manorState);
      if (res.ok) {
        this.triggerTallyAnim();
        playSfx("feast");
        this.spawnFloatingText(790, 290, "Harvest Banquet! +18% Loyalty", "#a63232");
      } else {
        playSfx("warn", { volume: 0.45 });
      }
      this.hud.showToast(res.message);
      this.hud.sync(this.manorState);
    }
    handleAllocateWinter(choice) {
      const res = allocateWinterRations(this.manorState, choice);
      if (res.ok) {
        this.triggerTallyAnim();
        playSfx(choice === "full" ? "feast" : choice === "half" ? "tally" : "warn");
        this.spawnFloatingText(790, 290, choice === "full" ? "Full Winter Rations!" : choice === "half" ? "Half Rations Issued" : "Reserves Withheld!", choice === "none" ? "#9c1f1f" : "#2e5d34");
      }
      this.hud.showToast(res.message);
      this.hud.sync(this.manorState);
    }
    handleAdvanceSeason() {
      if (this.manorState.screen !== "playing") return;
      unlockAndStartBgm();
      if (this.manorState.season === "winter" && !this.manorState.winterRationsAllocated) {
        playSfx("winter");
        this.walkAndInspect("manor_hall");
        this.hud.showToast("Winter Blizzard: Choose emergency granary rations at the Manor Hall first!");
        return;
      }
      const summary = advanceSeason(this.manorState);
      if (this.manorState.season === "autumn") {
        playSfx(summary.quotaPaid ? "harvest" : "warn");
        this.spawnFloatingText(790, 310, `+${summary.harvestTotal} bu Harvested!`, "#c68d2c");
      } else if (this.manorState.season === "winter") {
        playSfx("winter");
        this.hud.setInspector("manor_hall");
      } else if (this.manorState.season === "spring") {
        playSfx("feast", { volume: 0.45 });
      } else {
        playSfx("tally");
      }
      if (summary.serfsFled > 0) {
        playSfx("warn");
        this.triggerSerfFlightVisual();
      }
      this.applySeasonVisuals();
      this.refreshFieldVisuals();
      this.hud.sync(this.manorState);
      this.hud.showToast(`${summary.headline} \u2014 ${summary.details[0] ?? ""}`, 4600);
    }
    triggerSerfFlightVisual() {
      const walker = this.serfs.find((s) => !s.fleeing);
      if (walker) {
        walker.fleeing = true;
        walker.targetX = 740;
        walker.targetY = WORLD_H + 60;
        this.spawnFloatingText(walker.sprite.x, walker.sprite.y - 50, "Fleeing to Charter Town!", "#9c1f1f");
      }
    }
    spawnFloatingText(x, y, message, color) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "16px",
        fontStyle: "bold",
        color,
        backgroundColor: "#faf2df",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5).setDepth(50);
      this.tweens.add({
        targets: txt,
        y: y - 48,
        alpha: 0,
        duration: 1550,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    refreshFieldVisuals() {
      const isWinter = this.manorState.season === "winter";
      for (const f of this.manorState.fields) {
        const exhausted = isFieldExhausted(f);
        let frame = 0;
        if (exhausted) {
          frame = 3;
        } else if (f.crop === "wheat") {
          frame = 0;
        } else if (f.crop === "oats") {
          frame = 1;
        } else {
          frame = 2;
        }
        for (const sp of this.fieldPatchSprites[f.id]) {
          sp.setFrame(frame);
          if (isWinter) {
            sp.setTint(13690098);
          } else if (exhausted) {
            sp.setTint(11902078);
          } else {
            sp.clearTint();
          }
        }
        const sign = this.fieldSignTexts[f.id];
        if (sign) {
          sign.setText(`${f.name} \u2022 ${CROP_SPECS[f.crop].shortLabel}`);
        }
        const bar = this.fieldBars[f.id];
        if (bar && sign) {
          bar.clear();
          const bx = sign.x - 84;
          const by = sign.y + 20;
          bar.fillStyle(4862749, 0.25);
          bar.fillRoundedRect(bx, by, 168, 7, 3);
          const col = f.nitrogen >= 60 ? 3899967 : f.nitrogen >= 38 ? 13208098 : 11021356;
          bar.fillStyle(col, 1);
          bar.fillRoundedRect(bx, by, Math.max(4, 168 * f.nitrogen / 100), 7, 3);
        }
      }
    }
    applySeasonVisuals() {
      const s = this.manorState.season;
      this.meadowTile.setTint(SEASON_GROUND_TINT[s]);
      for (const tree of this.oakTrees) {
        tree.setTint(SEASON_TREE_TINT[s]);
      }
      if (s === "winter") {
        this.seasonOverlay.setFillStyle(11062760, 0.16);
      } else if (s === "autumn") {
        this.seasonOverlay.setFillStyle(13925932, 0.08);
      } else if (s === "summer") {
        this.seasonOverlay.setFillStyle(16765530, 0.06);
      } else {
        this.seasonOverlay.setFillStyle(10215536, 0.04);
      }
      for (const m of this.weatherMotes) {
        if (s === "spring") {
          m.gfx.setFillStyle(16771826, 0.72);
          m.vx = import_phaser.default.Math.FloatBetween(8, 22);
          m.vy = import_phaser.default.Math.FloatBetween(12, 26);
        } else if (s === "summer") {
          m.gfx.setFillStyle(16773283, 0.55);
          m.vx = import_phaser.default.Math.FloatBetween(-10, 10);
          m.vy = import_phaser.default.Math.FloatBetween(-12, 12);
        } else if (s === "autumn") {
          m.gfx.setFillStyle(14248743, 0.78);
          m.vx = import_phaser.default.Math.FloatBetween(-26, -10);
          m.vy = import_phaser.default.Math.FloatBetween(24, 48);
        } else {
          m.gfx.setFillStyle(16120831, 0.88);
          m.vx = import_phaser.default.Math.FloatBetween(-65, -35);
          m.vy = import_phaser.default.Math.FloatBetween(65, 110);
        }
      }
      this.drawStream(this.streamPhase);
    }
    update(_time, delta) {
      if (this.paused) return;
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.streamPhase += dt;
      this.drawStream(this.streamPhase);
      for (const m of this.weatherMotes) {
        m.swayPhase += dt * 2.2;
        m.gfx.x += (m.vx + Math.sin(m.swayPhase) * 14) * dt;
        m.gfx.y += m.vy * dt;
        if (m.gfx.x < -10) m.gfx.x = WORLD_W + 10;
        if (m.gfx.x > WORLD_W + 10) m.gfx.x = -10;
        if (m.gfx.y < -10) m.gfx.y = WORLD_H + 10;
        if (m.gfx.y > WORLD_H + 10) m.gfx.y = -10;
      }
      this.updateSerfs(dt);
      if (this.manorState.screen === "playing" && !this.hud.isModalOpen()) {
        this.updateBailiff(dt);
      } else if (this.tallyTimer <= 0) {
        this.playBailiffAnim("bailiff_idle", false);
      }
      this.syncWindowHandle();
    }
    updateBailiff(dt) {
      if (this.tallyTimer > 0) {
        this.tallyTimer -= dt;
        if (this.tallyTimer <= 0) {
          this.playBailiffAnim("bailiff_idle", false);
        }
        return;
      }
      let vx = 0;
      let vy = 0;
      if (this.cursors && this.wasd) {
        if (this.cursors.left.isDown || this.wasd.A.isDown) vx -= 1;
        if (this.cursors.right.isDown || this.wasd.D.isDown) vx += 1;
        if (this.cursors.up.isDown || this.wasd.W.isDown) vy -= 1;
        if (this.cursors.down.isDown || this.wasd.S.isDown) vy += 1;
      }
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const pad = pads[0];
      if (pad) {
        if (Math.abs(pad.axes[0] ?? 0) > 0.25) vx += pad.axes[0];
        if (Math.abs(pad.axes[1] ?? 0) > 0.25) vy += pad.axes[1];
        const interactDown = Boolean(pad.buttons[0]?.pressed);
        if (interactDown && !this.lastGamepadInteract) {
          this.tryInteractNearest();
        }
        this.lastGamepadInteract = interactDown;
      }
      if (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05) {
        this.walkTarget = null;
        this.targetRing.setVisible(false);
      } else if (this.walkTarget) {
        const dx = this.walkTarget.x - this.bailiff.x;
        const dy = this.walkTarget.y - this.bailiff.y;
        const dist = Math.hypot(dx, dy);
        if (dist <= 10) {
          const pending = this.walkTarget.pendingInteract;
          this.walkTarget = null;
          this.targetRing.setVisible(false);
          if (pending) {
            this.openInspectorWithTally(pending);
          }
        } else {
          vx = dx / dist;
          vy = dy / dist;
        }
      }
      const mag = Math.hypot(vx, vy);
      if (mag > 0.05) {
        const nx = vx / Math.max(1, mag);
        const ny = vy / Math.max(1, mag);
        this.bailiff.x = import_phaser.default.Math.Clamp(this.bailiff.x + nx * BAILIFF_SPEED * dt, 75, WORLD_W - 75);
        this.bailiff.y = import_phaser.default.Math.Clamp(this.bailiff.y + ny * BAILIFF_SPEED * dt, 105, WORLD_H - 50);
        this.bailiffShadow.setPosition(this.bailiff.x, this.bailiff.y - 2);
        this.bailiff.setDepth(20 + this.bailiff.y * 5e-3);
        if (Math.abs(nx) >= Math.abs(ny)) {
          this.bailiffFacing = nx >= 0 ? "right" : "left";
          this.playBailiffAnim("bailiff_walk_side", this.bailiffFacing === "left", BAILIFF_SPEED);
        } else if (ny > 0) {
          this.bailiffFacing = "down";
          this.playBailiffAnim("bailiff_walk_down", false, BAILIFF_SPEED);
        } else {
          this.bailiffFacing = "up";
          this.playBailiffAnim("bailiff_walk_up", false, BAILIFF_SPEED);
        }
        this.stepSfxTimer -= dt;
        if (this.stepSfxTimer <= 0) {
          this.stepSfxTimer = 0.34;
          playSfx("step", { volume: 0.28, jitter: 0.12 });
        }
      } else {
        this.playBailiffAnim("bailiff_idle", false);
      }
    }
    updateSerfs(dt) {
      const waypoints = [
        [355, 555],
        [540, 350],
        [545, 685],
        [935, 650],
        [1135, 520],
        [790, 420]
      ];
      for (const s of this.serfs) {
        if (s.fleeing) {
          const dx = s.targetX - s.sprite.x;
          const dy = s.targetY - s.sprite.y;
          const d = Math.hypot(dx, dy);
          if (d < 12) {
            s.fleeing = false;
            s.sprite.setPosition(340, 540);
            s.waitTimer = 2;
          } else {
            s.sprite.x += dx / d * 115 * dt;
            s.sprite.y += dy / d * 115 * dt;
            this.setSerfAnim(s, "serf_walk_side", dx < 0, 115);
          }
          continue;
        }
        if (s.waitTimer > 0) {
          s.waitTimer -= dt;
          this.setSerfAnim(s, "serf_idle", s.sprite.flipX, 0);
          if (s.waitTimer <= 0) {
            const pick = waypoints[import_phaser.default.Math.Between(0, waypoints.length - 1)];
            s.targetX = pick[0] + import_phaser.default.Math.Between(-24, 24);
            s.targetY = pick[1] + import_phaser.default.Math.Between(-18, 18);
          }
        } else {
          const dx = s.targetX - s.sprite.x;
          const dy = s.targetY - s.sprite.y;
          const d = Math.hypot(dx, dy);
          if (d < 10) {
            s.waitTimer = import_phaser.default.Math.FloatBetween(1.8, 4);
          } else {
            s.sprite.x += dx / d * s.speed * dt;
            s.sprite.y += dy / d * s.speed * dt;
            s.sprite.setDepth(19 + s.sprite.y * 5e-3);
            this.setSerfAnim(s, "serf_walk_side", dx < 0, s.speed);
          }
        }
      }
    }
    setSerfAnim(agent, key, flipX, speedPx) {
      agent.sprite.setFlipX(flipX);
      if (agent.sprite.anims.currentAnim?.key !== key) {
        const meta = this.animMeta[key] ?? { origin: [0.5, 0.95], cycleSeconds: 0.9, strideHeights: 0.9 };
        agent.sprite.setOrigin(meta.origin[0], meta.origin[1]);
        if (this.anims.exists(key)) {
          agent.sprite.play(key, true);
        }
      }
      if (speedPx > 1 && key === "serf_walk_side") {
        const meta = this.animMeta[key] ?? { origin: [0.5, 0.95], cycleSeconds: 0.9, strideHeights: 0.9 };
        agent.sprite.anims.timeScale = import_phaser.default.Math.Clamp(speedPx * meta.cycleSeconds / (meta.strideHeights * SERF_HEIGHT), 0.65, 1.7);
      } else {
        agent.sprite.anims.timeScale = 1;
      }
    }
    registerWindowHandle() {
      window.game = {
        state: {
          screen: this.manorState.screen,
          score: this.manorState.score,
          lives: Math.max(0, 2 - this.manorState.lordStrikes),
          year: this.manorState.year,
          season: this.manorState.season,
          grain: this.manorState.grain,
          serfs: this.manorState.serfs,
          loyalty: this.manorState.loyalty,
          millCondition: this.manorState.millCondition,
          player: { x: Math.round(this.bailiff.x), y: Math.round(this.bailiff.y) }
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds * 60));
          const dt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.stepSimulation(dt);
          }
        },
        pause: () => {
          this.paused = true;
        },
        resume: () => {
          this.paused = false;
        },
        advanceSeason: () => {
          this.handleAdvanceSeason();
        },
        openInspector: (id) => {
          this.hud.setInspector(id);
        }
      };
    }
    syncWindowHandle() {
      if (!window.game) return;
      const st = window.game.state;
      st.screen = this.manorState.screen;
      st.score = this.manorState.score;
      st.lives = Math.max(0, 2 - this.manorState.lordStrikes);
      st.year = this.manorState.year;
      st.season = this.manorState.season;
      st.grain = this.manorState.grain;
      st.serfs = this.manorState.serfs;
      st.loyalty = this.manorState.loyalty;
      st.millCondition = this.manorState.millCondition;
      st.player.x = Math.round(this.bailiff.x);
      st.player.y = Math.round(this.bailiff.y);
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
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser2.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser2.default.Textures.WrapMode.REPEAT && f.u0 === 0 && f.v0 === 1 && f.u1 === 1 && f.v1 === 0;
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
  function boot() {
    void preloadAudioTracks();
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      backgroundColor: "#2a2016",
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
        postBoot: (game) => {
          enableTileSpriteHardwareRepeat(game);
          const canvas = game.canvas;
          if (canvas) {
            canvas.addEventListener("webglcontextlost", (e) => {
              e.preventDefault();
            });
          }
        }
      },
      scene: [ManorScene]
    };
    new import_phaser2.default.Game(config);
  }
  boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVptS3VBbC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvTWFub3JTY2VuZS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvLnRzIiwgIi4uL3NyYy9zaW0udHMiLCAiLi4vc3JjL2h1ZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBNYW5vclNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvTWFub3JTY2VuZSc7XG5pbXBvcnQgeyBwcmVsb2FkQXVkaW9UcmFja3MgfSBmcm9tICcuL2F1ZGlvJztcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IG5vZGVzID0gKGdhbWUucmVuZGVyZXIgYXMgdW5rbm93biBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKG5hbWU6IHN0cmluZykgPT4gYW55IH0gfSk/LnJlbmRlck5vZGVzO1xuICBjb25zdCBzdWJtaXR0ZXIgPSBub2Rlcz8uZ2V0Tm9kZT8uKCdTdWJtaXR0ZXJUaWxlU3ByaXRlJyk7XG4gIGNvbnN0IHRleHR1cmVyID0gbm9kZXM/LmdldE5vZGU/LignVGV4dHVyZXJUaWxlU3ByaXRlJyk7XG4gIGlmICghc3VibWl0dGVyIHx8ICF0ZXh0dXJlciB8fCB0ZXh0dXJlci5faHdSZXBlYXRQYXRjaGVkKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAodGhpczogYW55LCBjdHg6IGFueSwgZ286IGFueSwgZWw6IGFueSkge1xuICAgIG9yaWdSdW4uY2FsbCh0aGlzLCBjdHgsIGdvLCBlbCk7XG4gICAgY29uc3QgZiA9IHRoaXMuZnJhbWU7XG4gICAgY29uc3QgZ2xUZXggPSBmPy5zb3VyY2U/LmdsVGV4dHVyZTtcbiAgICBjb25zdCBod1JlcGVhdCA9XG4gICAgICAhZ28uaXNDcm9wcGVkICYmXG4gICAgICBnbFRleD8ud3JhcFMgPT09IFBoYXNlci5UZXh0dXJlcy5XcmFwTW9kZS5SRVBFQVQgJiZcbiAgICAgIGdsVGV4Py53cmFwVCA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZi51MCA9PT0gMCAmJlxuICAgICAgZi52MCA9PT0gMSAmJlxuICAgICAgZi51MSA9PT0gMSAmJlxuICAgICAgZi52MSA9PT0gMDtcbiAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIGlmIChod1JlcGVhdCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmZ1bmN0aW9uIGJvb3QoKTogdm9pZCB7XG4gIHZvaWQgcHJlbG9hZEF1ZGlvVHJhY2tzKCk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzJhMjAxNicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgY2FsbGJhY2tzOiB7XG4gICAgICBwb3N0Qm9vdDogKGdhbWU6IFBoYXNlci5HYW1lKSA9PiB7XG4gICAgICAgIGVuYWJsZVRpbGVTcHJpdGVIYXJkd2FyZVJlcGVhdChnYW1lKTtcbiAgICAgICAgY29uc3QgY2FudmFzID0gZ2FtZS5jYW52YXM7XG4gICAgICAgIGlmIChjYW52YXMpIHtcbiAgICAgICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgfSxcbiAgICBzY2VuZTogW01hbm9yU2NlbmVdLFxuICB9O1xuXG4gIG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xufVxuXG5ib290KCk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgcGxheVNmeCwgdW5sb2NrQW5kU3RhcnRCZ20sIHRvZ2dsZUF1ZGlvTXV0ZSwgaXNBdWRpb011dGVkIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgTWFub3JIdWQgfSBmcm9tICcuLi9odWQnO1xuaW1wb3J0IHtcbiAgQ1JPUF9TUEVDUyxcbiAgYWR2YW5jZVNlYXNvbixcbiAgYWxsb2NhdGVXaW50ZXJSYXRpb25zLFxuICBhc3NpZ25GaWVsZENyb3AsXG4gIGNvbnRpbnVlRW5kbGVzc01vZGUsXG4gIGNyZWF0ZUluaXRpYWxTdGF0ZSxcbiAgaG9zdEhhcnZlc3RCYW5xdWV0LFxuICBpc0ZpZWxkRXhoYXVzdGVkLFxuICByZXBhaXJXYXRlcm1pbGwsXG4gIHNldExhYm9yRGF5cyxcbiAgc2V0TWlsbEZlZSxcbn0gZnJvbSAnLi4vc2ltJztcbmltcG9ydCB0eXBlIHsgQ3JvcFR5cGUsIEZpZWxkU3RhdGUsIEludGVyYWN0YWJsZUlkLCBMYWJvclRpZXIsIE1hbm9yU3RhdGUsIE1pbGxGZWVUaWVyLCBTZWFzb24sIFdpbnRlclJhdGlvbkNob2ljZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIEFuaW1NZXRhIHtcbiAgb3JpZ2luOiBbbnVtYmVyLCBudW1iZXJdO1xuICBjeWNsZVNlY29uZHM6IG51bWJlcjtcbiAgc3RyaWRlSGVpZ2h0czogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgTGFuZG1hcmtDb25maWcge1xuICBpZDogSW50ZXJhY3RhYmxlSWQ7XG4gIGxhYmVsOiBzdHJpbmc7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBpbnRlcmFjdFg6IG51bWJlcjtcbiAgaW50ZXJhY3RZOiBudW1iZXI7XG4gIHJhZGl1czogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU2VyZkFnZW50IHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBob21lWDogbnVtYmVyO1xuICBob21lWTogbnVtYmVyO1xuICB0YXJnZXRYOiBudW1iZXI7XG4gIHRhcmdldFk6IG51bWJlcjtcbiAgd2FpdFRpbWVyOiBudW1iZXI7XG4gIGZsZWVpbmc6IGJvb2xlYW47XG4gIHNwZWVkOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBXZWF0aGVyTW90ZSB7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgc3dheVBoYXNlOiBudW1iZXI7XG59XG5cbmNvbnN0IFdPUkxEX1cgPSAxNjAwO1xuY29uc3QgV09STERfSCA9IDEwNDA7XG5jb25zdCBCQUlMSUZGX1NQRUVEID0gMjA1O1xuY29uc3QgQkFJTElGRl9IRUlHSFQgPSA4NjtcbmNvbnN0IFNFUkZfSEVJR0hUID0gNzg7XG5cbmNvbnN0IFNFQVNPTl9HUk9VTkRfVElOVDogUmVjb3JkPFNlYXNvbiwgbnVtYmVyPiA9IHtcbiAgc3ByaW5nOiAweGY0ZmNlOCxcbiAgc3VtbWVyOiAweGZmZjNjYyxcbiAgYXV0dW1uOiAweGYyYzk5NyxcbiAgd2ludGVyOiAweGRiZWFmNyxcbn07XG5cbmNvbnN0IFNFQVNPTl9UUkVFX1RJTlQ6IFJlY29yZDxTZWFzb24sIG51bWJlcj4gPSB7XG4gIHNwcmluZzogMHhlNmY4ZDQsXG4gIHN1bW1lcjogMHhmZmZmZmYsXG4gIGF1dHVtbjogMHhmMDliNTQsXG4gIHdpbnRlcjogMHhjMmQ4ZWIsXG59O1xuXG5jb25zdCBMQU5ETUFSS1M6IExhbmRtYXJrQ29uZmlnW10gPSBbXG4gIHsgaWQ6ICdtYW5vcl9oYWxsJywgbGFiZWw6ICdNYW5vciBIYWxsICYgR3JhbmFyeScsIHg6IDc5MCwgeTogMjM1LCBpbnRlcmFjdFg6IDc5MCwgaW50ZXJhY3RZOiAzNjUsIHJhZGl1czogMTM1IH0sXG4gIHsgaWQ6ICd3YXRlcm1pbGwnLCBsYWJlbDogJ1N0b25lIFdhdGVybWlsbCcsIHg6IDEyOTUsIHk6IDQ2NSwgaW50ZXJhY3RYOiAxMTc1LCBpbnRlcmFjdFk6IDUyNSwgcmFkaXVzOiAxMjUgfSxcbiAgeyBpZDogJ2NvdHRhZ2VzJywgbGFiZWw6ICdQZWFzYW50IENvdHRhZ2VzJywgeDogMjg1LCB5OiA0NzAsIGludGVyYWN0WDogMzk1LCBpbnRlcmFjdFk6IDUzMCwgcmFkaXVzOiAxMjUgfSxcbiAgeyBpZDogJ2ZpZWxkX25vcnRoJywgbGFiZWw6ICdOb3J0aCBGaWVsZCcsIHg6IDQyNSwgeTogMjQ1LCBpbnRlcmFjdFg6IDU0NSwgaW50ZXJhY3RZOiAzMzUsIHJhZGl1czogMTMwIH0sXG4gIHsgaWQ6ICdmaWVsZF93ZXN0JywgbGFiZWw6ICdXZXN0IEZpZWxkJywgeDogNDMwLCB5OiA3NjAsIGludGVyYWN0WDogNTUwLCBpbnRlcmFjdFk6IDY5NSwgcmFkaXVzOiAxMzAgfSxcbiAgeyBpZDogJ2ZpZWxkX3NvdXRoJywgbGFiZWw6ICdTb3V0aCBGaWVsZCcsIHg6IDk2MCwgeTogNzY1LCBpbnRlcmFjdFg6IDkzNSwgaW50ZXJhY3RZOiA2NjAsIHJhZGl1czogMTMwIH0sXG5dO1xuXG5leHBvcnQgY2xhc3MgTWFub3JTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgbWFub3JTdGF0ZSE6IE1hbm9yU3RhdGU7XG4gIHByaXZhdGUgaHVkITogTWFub3JIdWQ7XG5cbiAgcHJpdmF0ZSBtZWFkb3dUaWxlITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgc2Vhc29uT3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgc3RyZWFtR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgc3RyZWFtUGhhc2UgPSAwO1xuXG4gIHByaXZhdGUgYmFpbGlmZiE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgYmFpbGlmZlNoYWRvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5FbGxpcHNlO1xuICBwcml2YXRlIGJhaWxpZmZGYWNpbmc6ICdkb3duJyB8ICd1cCcgfCAncmlnaHQnIHwgJ2xlZnQnID0gJ2Rvd24nO1xuICBwcml2YXRlIGJhaWxpZmZDdXJyZW50QW5pbSA9ICcnO1xuICBwcml2YXRlIHRhbGx5VGltZXIgPSAwO1xuICBwcml2YXRlIHN0ZXBTZnhUaW1lciA9IDA7XG5cbiAgcHJpdmF0ZSB3YWxrVGFyZ2V0OiB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBwZW5kaW5nSW50ZXJhY3Q/OiBJbnRlcmFjdGFibGVJZCB9IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdGFyZ2V0UmluZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG5cbiAgcHJpdmF0ZSBhbmltTWV0YTogUmVjb3JkPHN0cmluZywgQW5pbU1ldGE+ID0ge307XG4gIHByaXZhdGUgZmllbGRQYXRjaFNwcml0ZXM6IFJlY29yZDxGaWVsZFN0YXRlWydpZCddLCBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlW10+ID0ge1xuICAgIGZpZWxkX25vcnRoOiBbXSxcbiAgICBmaWVsZF93ZXN0OiBbXSxcbiAgICBmaWVsZF9zb3V0aDogW10sXG4gIH07XG4gIHByaXZhdGUgZmllbGRTaWduVGV4dHM6IFJlY29yZDxGaWVsZFN0YXRlWydpZCddLCBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dD4gPSB7fSBhcyBSZWNvcmQ8RmllbGRTdGF0ZVsnaWQnXSwgUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ+O1xuICBwcml2YXRlIGZpZWxkQmFyczogUmVjb3JkPEZpZWxkU3RhdGVbJ2lkJ10sIFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcz4gPSB7fSBhcyBSZWNvcmQ8RmllbGRTdGF0ZVsnaWQnXSwgUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzPjtcbiAgcHJpdmF0ZSBvYWtUcmVlczogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlW10gPSBbXTtcbiAgcHJpdmF0ZSBzZXJmczogU2VyZkFnZW50W10gPSBbXTtcbiAgcHJpdmF0ZSB3ZWF0aGVyTW90ZXM6IFdlYXRoZXJNb3RlW10gPSBbXTtcblxuICBwcml2YXRlIGN1cnNvcnMhOiBQaGFzZXIuVHlwZXMuSW5wdXQuS2V5Ym9hcmQuQ3Vyc29yS2V5cztcbiAgcHJpdmF0ZSB3YXNkIToge1xuICAgIFc6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgQTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBTOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIEQ6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgRTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBTUEFDRTogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBMOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIE06IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgRVNDOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICB9O1xuXG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdEdhbWVwYWRJbnRlcmFjdCA9IGZhbHNlO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFub3JTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdCgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbm9yU3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgICB0aGlzLndhbGtUYXJnZXQgPSBudWxsO1xuICAgIHRoaXMudGFsbHlUaW1lciA9IDA7XG4gICAgdGhpcy5zdGVwU2Z4VGltZXIgPSAwO1xuICAgIHRoaXMuYmFpbGlmZkZhY2luZyA9ICdkb3duJztcbiAgICB0aGlzLmJhaWxpZmZDdXJyZW50QW5pbSA9ICcnO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5zZXJmcyA9IFtdO1xuICAgIHRoaXMub2FrVHJlZXMgPSBbXTtcbiAgICB0aGlzLndlYXRoZXJNb3RlcyA9IFtdO1xuICAgIHRoaXMuZmllbGRQYXRjaFNwcml0ZXMgPSB7IGZpZWxkX25vcnRoOiBbXSwgZmllbGRfd2VzdDogW10sIGZpZWxkX3NvdXRoOiBbXSB9O1xuICB9XG5cbiAgcHVibGljIHByZWxvYWQoKTogdm9pZCB7XG4gICAgLy8gTG9hZCBhbmltYXRpb24gcGFja3MgYmVmb3JlIGFueSBzZXRQYXRoXG4gICAgY29uc3QgcGFja3MgPSBbXG4gICAgICAnYmFpbGlmZl9pZGxlJyxcbiAgICAgICdiYWlsaWZmX3dhbGtfc2lkZScsXG4gICAgICAnYmFpbGlmZl93YWxrX2Rvd24nLFxuICAgICAgJ2JhaWxpZmZfd2Fsa191cCcsXG4gICAgICAnYmFpbGlmZl90YWxseScsXG4gICAgICAnc2VyZl9pZGxlJyxcbiAgICAgICdzZXJmX3dhbGtfc2lkZScsXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgcGFja3MpIHtcbiAgICAgIHRoaXMubG9hZC5wYWNrKGAke3B9X3BhY2tgLCBgYXNzZXRzLyR7cH0vcGFjay5qc29uYCk7XG4gICAgfVxuXG4gICAgdGhpcy5sb2FkLmltYWdlKCdtZWFkb3dfdGlsZScsICdhc3NldHMvYmFja2dyb3VuZHMvbWVhZG93X3RpbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYW5vcl9oYWxsJywgJ2Fzc2V0cy9zcHJpdGVzL21hbm9yX2hhbGwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXRlcm1pbGwnLCAnYXNzZXRzL3Nwcml0ZXMvd2F0ZXJtaWxsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY290dGFnZScsICdhc3NldHMvc3ByaXRlcy9jb3R0YWdlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb2FrX3RyZWUnLCAnYXNzZXRzL3Nwcml0ZXMvb2FrX3RyZWUucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdjcm9wc19zaGVldCcsICdhc3NldHMvc3ByaXRlcy9jcm9wc19zaGVldF80eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogMjU2LFxuICAgICAgZnJhbWVIZWlnaHQ6IDI1NixcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5yZWFkQW5pbU1ldGFkYXRhKCk7XG4gICAgdGhpcy5idWlsZFdvcmxkR3JvdW5kKCk7XG4gICAgdGhpcy5idWlsZFN0cmVhbUFuZEJyaWRnZSgpO1xuICAgIHRoaXMuYnVpbGRGaWVsZHMoKTtcbiAgICB0aGlzLmJ1aWxkQnVpbGRpbmdzQW5kVHJlZXMoKTtcbiAgICB0aGlzLmJ1aWxkQmFpbGlmZigpO1xuICAgIHRoaXMuYnVpbGRTZXJmcygpO1xuICAgIHRoaXMuYnVpbGRXZWF0aGVyTW90ZXMoKTtcbiAgICB0aGlzLnNldHVwQ2FtZXJhQW5kSW5wdXQoKTtcbiAgICB0aGlzLnNldHVwSHVkKCk7XG4gICAgdGhpcy5hcHBseVNlYXNvblZpc3VhbHMoKTtcbiAgICB0aGlzLnJlZ2lzdGVyV2luZG93SGFuZGxlKCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICAgIHRoaXMucmVzaXplSGFuZGxlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIHRoaXMuaHVkPy5kZXN0cm95KCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlYWRBbmltTWV0YWRhdGEoKTogdm9pZCB7XG4gICAgY29uc3QgbmFtZXMgPSBbXG4gICAgICAnYmFpbGlmZl9pZGxlJyxcbiAgICAgICdiYWlsaWZmX3dhbGtfc2lkZScsXG4gICAgICAnYmFpbGlmZl93YWxrX2Rvd24nLFxuICAgICAgJ2JhaWxpZmZfd2Fsa191cCcsXG4gICAgICAnYmFpbGlmZl90YWxseScsXG4gICAgICAnc2VyZl9pZGxlJyxcbiAgICAgICdzZXJmX3dhbGtfc2lkZScsXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IG5hbWUgb2YgbmFtZXMpIHtcbiAgICAgIGNvbnN0IGpzb24gPSB0aGlzLmNhY2hlLmpzb24uZ2V0KGAke25hbWV9X19hbmltc2ApIGFzXG4gICAgICAgIHwgeyBvcmlnaW4/OiBbbnVtYmVyLCBudW1iZXJdOyBjeWNsZVNlY29uZHM/OiBudW1iZXI7IHN0cmlkZUhlaWdodHM/OiBudW1iZXIgfVxuICAgICAgICB8IHVuZGVmaW5lZDtcbiAgICAgIHRoaXMuYW5pbU1ldGFbbmFtZV0gPSB7XG4gICAgICAgIG9yaWdpbjoganNvbj8ub3JpZ2luID8/IFswLjUsIDAuOTZdLFxuICAgICAgICBjeWNsZVNlY29uZHM6IGpzb24/LmN5Y2xlU2Vjb25kcyA/PyAwLjg1LFxuICAgICAgICBzdHJpZGVIZWlnaHRzOiBqc29uPy5zdHJpZGVIZWlnaHRzID8/IDAuOSxcbiAgICAgIH07XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFdvcmxkR3JvdW5kKCk6IHZvaWQge1xuICAgIC8vIFNlYW1sZXNzIG1lYWRvdyB0aWxlIHVzaW5nIGhhcmR3YXJlIHJlcGVhdFxuICAgIGNvbnN0IHRleCA9IHRoaXMudGV4dHVyZXMuZ2V0KCdtZWFkb3dfdGlsZScpO1xuICAgIHRleC5zZXRGaWx0ZXIoUGhhc2VyLlRleHR1cmVzLkZpbHRlck1vZGUuTElORUFSKTtcbiAgICB0aGlzLm1lYWRvd1RpbGUgPSB0aGlzLmFkZC50aWxlU3ByaXRlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgV09STERfVywgV09STERfSCwgJ21lYWRvd190aWxlJykuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyBTdG9uZSBjb2JibGVzdG9uZSBsYW5lcyBjb25uZWN0aW5nIE1hbm9yIEhhbGwsIEZpZWxkcywgQ290dGFnZXMsIFdhdGVybWlsbCwgYW5kIFNvdXRoIENoYXJ0ZXIgUm9hZFxuICAgIGNvbnN0IGxhbmVzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIGNvbnN0IGRyYXdTdG9uZVJvYWQgPSAocG9pbnRzOiBbbnVtYmVyLCBudW1iZXJdW10sIHdpZHRoOiBudW1iZXIpID0+IHtcbiAgICAgIC8vIE91dGVyIGVhcnRoeSBzaG91bGRlclxuICAgICAgbGFuZXMubGluZVN0eWxlKHdpZHRoICsgMTQsIDB4OGI2ZjQ3LCAwLjcyKTtcbiAgICAgIGxhbmVzLmJlZ2luUGF0aCgpO1xuICAgICAgbGFuZXMubW92ZVRvKHBvaW50c1swXVswXSwgcG9pbnRzWzBdWzFdKTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcG9pbnRzLmxlbmd0aDsgaSsrKSBsYW5lcy5saW5lVG8ocG9pbnRzW2ldWzBdLCBwb2ludHNbaV1bMV0pO1xuICAgICAgbGFuZXMuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBNYWluIHdhcm0gY29iYmxlc3RvbmUgYmVkXG4gICAgICBsYW5lcy5saW5lU3R5bGUod2lkdGgsIDB4Y2FiODk2LCAwLjkyKTtcbiAgICAgIGxhbmVzLmJlZ2luUGF0aCgpO1xuICAgICAgbGFuZXMubW92ZVRvKHBvaW50c1swXVswXSwgcG9pbnRzWzBdWzFdKTtcbiAgICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcG9pbnRzLmxlbmd0aDsgaSsrKSBsYW5lcy5saW5lVG8ocG9pbnRzW2ldWzBdLCBwb2ludHNbaV1bMV0pO1xuICAgICAgbGFuZXMuc3Ryb2tlUGF0aCgpO1xuXG4gICAgICAvLyBTdWJ0bGUgaW5uZXIgaGlnaGxpZ2h0IHN0b25lc1xuICAgICAgbGFuZXMubGluZVN0eWxlKE1hdGgubWF4KDYsIHdpZHRoIC0gMTYpLCAweGRlZDBiMiwgMC41NSk7XG4gICAgICBsYW5lcy5iZWdpblBhdGgoKTtcbiAgICAgIGxhbmVzLm1vdmVUbyhwb2ludHNbMF1bMF0sIHBvaW50c1swXVsxXSk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHBvaW50cy5sZW5ndGg7IGkrKykgbGFuZXMubGluZVRvKHBvaW50c1tpXVswXSwgcG9pbnRzW2ldWzFdKTtcbiAgICAgIGxhbmVzLnN0cm9rZVBhdGgoKTtcbiAgICB9O1xuXG4gICAgLy8gQ2VudHJhbCBzcGluZTogTWFub3IgSGFsbCAtPiBDcm9zc3JvYWRzIC0+IFNvdXRoIFJvYWQgKHRvIENoYXJ0ZXIgVG93bnMpXG4gICAgZHJhd1N0b25lUm9hZChbWzc5MCwgMzQwXSwgWzc5MCwgNTIwXSwgWzc0MCwgNjIwXSwgWzc0MCwgMTAzMF1dLCA0NCk7XG4gICAgLy8gV2VzdCBsYW5lOiBDcm9zc3JvYWRzIC0+IENvdHRhZ2VzICYgTm9ydGgvV2VzdCBGaWVsZHNcbiAgICBkcmF3U3RvbmVSb2FkKFtbNzkwLCA1MjBdLCBbNTYwLCA1MjBdLCBbMzkwLCA1MjBdXSwgMzgpO1xuICAgIGRyYXdTdG9uZVJvYWQoW1s1NjAsIDUyMF0sIFs1NDUsIDM0MF1dLCAzMik7XG4gICAgZHJhd1N0b25lUm9hZChbWzU2MCwgNTIwXSwgWzU1NSwgNjkwXV0sIDMyKTtcbiAgICAvLyBFYXN0IGxhbmU6IENyb3Nzcm9hZHMgLT4gQnJpZGdlIC0+IFdhdGVybWlsbCAmIFNvdXRoIEZpZWxkXG4gICAgZHJhd1N0b25lUm9hZChbWzc5MCwgNTIwXSwgWzExOTUsIDUyMF1dLCAzOCk7XG4gICAgZHJhd1N0b25lUm9hZChbWzc0MCwgNjIwXSwgWzkzNSwgNjUwXV0sIDMyKTtcblxuICAgIC8vIFNjYXR0ZXIgc3RvbmUgY29iYmxlIHBlYmJsZXMgYWxvbmcgbWFpbiBjcm9zc3JvYWRzXG4gICAgbGFuZXMuZmlsbFN0eWxlKDB4OWE4ODZiLCAwLjQ1KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY1OyBpKyspIHtcbiAgICAgIGNvbnN0IHB4ID0gNDEwICsgKChpICogMTczKSAlIDc4MCk7XG4gICAgICBjb25zdCBweSA9IDUwNCArICgoaSAqIDQ3KSAlIDMyKTtcbiAgICAgIGxhbmVzLmZpbGxDaXJjbGUocHgsIHB5LCAyLjUgKyAoaSAlIDMpKTtcbiAgICB9XG5cbiAgICAvLyBDaGFydGVyIFRvd24gc2lnbnBvc3QgYXQgdGhlIHNvdXRoIGV4aXRcbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoNzQwLCA5OTUsICdcdTIxOTMgU291dGggUm9hZCB0byBDaGFydGVyIFRvd25zJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZkZjVlMScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyM0YjMzMWQnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDQgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg1KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTdHJlYW1BbmRCcmlkZ2UoKTogdm9pZCB7XG4gICAgdGhpcy5zdHJlYW1HcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG4gICAgdGhpcy5kcmF3U3RyZWFtKDApO1xuXG4gICAgLy8gU3RvbmUgYXJjaCBmb290YnJpZGdlIG92ZXIgdGhlIHN0cmVhbSBvbiB0aGUgZWFzdCBsYW5lICh4IH4gMTE1MCwgeSB+IDUyMClcbiAgICBjb25zdCBicmlkZ2UgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgIGJyaWRnZS5maWxsU3R5bGUoMHg3ZDZiNTQsIDEpO1xuICAgIGJyaWRnZS5maWxsUm91bmRlZFJlY3QoMTA4NSwgNDg4LCAxMjAsIDY0LCA4KTtcbiAgICBicmlkZ2UuZmlsbFN0eWxlKDB4YzliODk4LCAxKTtcbiAgICBicmlkZ2UuZmlsbFJvdW5kZWRSZWN0KDEwOTIsIDQ5NiwgMTA2LCA0OCwgNSk7XG4gICAgYnJpZGdlLmxpbmVTdHlsZSgzLCAweDRmM2UyYiwgMC45KTtcbiAgICBicmlkZ2Uuc3Ryb2tlUm91bmRlZFJlY3QoMTA4NSwgNDg4LCAxMjAsIDY0LCA4KTtcbiAgICAvLyBCcmlkZ2UgcGFyYXBldCBub3RjaGVzXG4gICAgYnJpZGdlLmZpbGxTdHlsZSgweDhlN2M2NCwgMSk7XG4gICAgYnJpZGdlLmZpbGxSZWN0KDEwOTAsIDQ4NiwgMTEwLCA3KTtcbiAgICBicmlkZ2UuZmlsbFJlY3QoMTA5MCwgNTQ3LCAxMTAsIDcpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3U3RyZWFtKHBoYXNlOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5zdHJlYW1HcmFwaGljcztcbiAgICBnLmNsZWFyKCk7XG5cbiAgICBjb25zdCBpc1dpbnRlciA9IHRoaXMubWFub3JTdGF0ZS5zZWFzb24gPT09ICd3aW50ZXInO1xuICAgIGNvbnN0IGJhbmtDb2xvciA9IGlzV2ludGVyID8gMHg5YWFlYzAgOiAweDc5Njg0YTtcbiAgICBjb25zdCB3YXRlckNvbG9yID0gaXNXaW50ZXIgPyAweDlkYzdlMyA6IDB4NGU4ZmI4O1xuICAgIGNvbnN0IHJpcHBsZUNvbG9yID0gaXNXaW50ZXIgPyAweGVhZjZmZiA6IDB4YTVkOGYwO1xuXG4gICAgLy8gR2VudGxlIHdpbmRpbmcgZWFzdGVybiBtaWxsc3RyZWFtIHBhc3NpbmcgdW5kZXIgdGhlIGxlZnQgd2F0ZXJ3aGVlbCBvZiB0aGUgd2F0ZXJtaWxsICh4IH4gMTE0NSlcbiAgICBjb25zdCBwdHM6IFtudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICAgIFsxMTc1LCAtMjBdLFxuICAgICAgWzExNDAsIDIxMF0sXG4gICAgICBbMTE1NSwgNDY1XSxcbiAgICAgIFsxMTQ1LCA3MjBdLFxuICAgICAgWzExOTAsIDEwNjBdLFxuICAgIF07XG5cbiAgICBnLmxpbmVTdHlsZSg4NiwgYmFua0NvbG9yLCAwLjg1KTtcbiAgICBnLmJlZ2luUGF0aCgpO1xuICAgIGcubW92ZVRvKHB0c1swXVswXSwgcHRzWzBdWzFdKTtcbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHB0cy5sZW5ndGg7IGkrKykgZy5saW5lVG8ocHRzW2ldWzBdLCBwdHNbaV1bMV0pO1xuICAgIGcuc3Ryb2tlUGF0aCgpO1xuXG4gICAgZy5saW5lU3R5bGUoNjYsIHdhdGVyQ29sb3IsIDAuOTUpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8ocHRzWzBdWzBdLCBwdHNbMF1bMV0pO1xuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgcHRzLmxlbmd0aDsgaSsrKSBnLmxpbmVUbyhwdHNbaV1bMF0sIHB0c1tpXVsxXSk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG5cbiAgICAvLyBBbmltYXRlZCB3YXRlciByaXBwbGVzXG4gICAgZy5saW5lU3R5bGUoMi41LCByaXBwbGVDb2xvciwgaXNXaW50ZXIgPyAwLjQ1IDogMC42NSk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxNjsgaSsrKSB7XG4gICAgICBjb25zdCB5ID0gKChpICogNzAgKyBwaGFzZSAqIDM4KSAlIChXT1JMRF9IICsgNjApKSAtIDMwO1xuICAgICAgY29uc3QgeCA9IDExNDggKyBNYXRoLnNpbih5ICogMC4wMTIpICogMTQgKyAoKGkgJSAzKSAtIDEpICogMTI7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oeCAtIDYsIHkpO1xuICAgICAgZy5saW5lVG8oeCArIDYsIHkgKyAxMCk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkRmllbGRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGZpZWxkQ29vcmRzOiB7IGlkOiBGaWVsZFN0YXRlWydpZCddOyBjeDogbnVtYmVyOyBjeTogbnVtYmVyOyB0aXRsZTogc3RyaW5nIH1bXSA9IFtcbiAgICAgIHsgaWQ6ICdmaWVsZF9ub3J0aCcsIGN4OiAzODUsIGN5OiAyMzUsIHRpdGxlOiAnTm9ydGggRmllbGQnIH0sXG4gICAgICB7IGlkOiAnZmllbGRfd2VzdCcsIGN4OiAzOTAsIGN5OiA3NzUsIHRpdGxlOiAnV2VzdCBGaWVsZCcgfSxcbiAgICAgIHsgaWQ6ICdmaWVsZF9zb3V0aCcsIGN4OiA5NTUsIGN5OiA3ODUsIHRpdGxlOiAnU291dGggRmllbGQnIH0sXG4gICAgXTtcblxuICAgIGZvciAoY29uc3QgZmMgb2YgZmllbGRDb29yZHMpIHtcbiAgICAgIC8vIFdvb2RlbiBmZW5jZSAvIGVhcnRoIGJvcmRlciBiYWNraW5nXG4gICAgICBjb25zdCBib3JkZXIgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQpO1xuICAgICAgYm9yZGVyLmZpbGxTdHlsZSgweDZiNGUyZSwgMC40NSk7XG4gICAgICBib3JkZXIuZmlsbFJvdW5kZWRSZWN0KGZjLmN4IC0gMTc4LCBmYy5jeSAtIDEwMiwgMzU2LCAyMDQsIDE0KTtcbiAgICAgIGJvcmRlci5saW5lU3R5bGUoMywgMHg1YzNlMjAsIDAuODUpO1xuICAgICAgYm9yZGVyLnN0cm9rZVJvdW5kZWRSZWN0KGZjLmN4IC0gMTc4LCBmYy5jeSAtIDEwMiwgMzU2LCAyMDQsIDE0KTtcblxuICAgICAgLy8gM3gyIGdyaWQgb2Ygc3RyaXAtZmFybWVkIGNyb3Agc3ByaXRlcyAoZnJvbSBjcm9wc19zaGVldCA0eDEpXG4gICAgICBjb25zdCBwYXRjaGVzOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlW10gPSBbXTtcbiAgICAgIGZvciAobGV0IHJvdyA9IDA7IHJvdyA8IDI7IHJvdysrKSB7XG4gICAgICAgIGZvciAobGV0IGNvbCA9IDA7IGNvbCA8IDM7IGNvbCsrKSB7XG4gICAgICAgICAgY29uc3QgcHggPSBmYy5jeCAtIDEwNiArIGNvbCAqIDEwNjtcbiAgICAgICAgICBjb25zdCBweSA9IGZjLmN5IC0gNDQgKyByb3cgKiA4ODtcbiAgICAgICAgICBjb25zdCBzcCA9IHRoaXMuYWRkLnNwcml0ZShweCwgcHksICdjcm9wc19zaGVldCcsIDApLnNldFNjYWxlKDAuNDUpLnNldERlcHRoKDUgKyByb3cgKiAwLjEpO1xuICAgICAgICAgIHBhdGNoZXMucHVzaChzcCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuZmllbGRQYXRjaFNwcml0ZXNbZmMuaWRdID0gcGF0Y2hlcztcblxuICAgICAgLy8gSW50ZXJhY3RpdmUgaGl0IHpvbmUgZm9yIGNsaWNraW5nIHRoZSBmaWVsZFxuICAgICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkXG4gICAgICAgIC56b25lKGZjLmN4LCBmYy5jeSwgMzUwLCAyMDApXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSlcbiAgICAgICAgLnNldERlcHRoKDE1KTtcbiAgICAgIGhpdFpvbmUub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICAgIHBvaW50ZXIuZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICAgIHRoaXMud2Fsa0FuZEluc3BlY3QoZmMuaWQpO1xuICAgICAgfSk7XG5cbiAgICAgIC8vIFBhcmNobWVudCBzaWducG9zdCBiYWRnZSBhYm92ZSBmaWVsZFxuICAgICAgY29uc3Qgc2lnbkJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNik7XG4gICAgICBzaWduQmcuZmlsbFN0eWxlKDB4ZjVlYWQyLCAwLjk0KTtcbiAgICAgIHNpZ25CZy5maWxsUm91bmRlZFJlY3QoZmMuY3ggLSA5OCwgZmMuY3kgLSAxMzQsIDE5NiwgNDIsIDcpO1xuICAgICAgc2lnbkJnLmxpbmVTdHlsZSgyLCAweDdiNTYyOSwgMSk7XG4gICAgICBzaWduQmcuc3Ryb2tlUm91bmRlZFJlY3QoZmMuY3ggLSA5OCwgZmMuY3kgLSAxMzQsIDE5NiwgNDIsIDcpO1xuXG4gICAgICBjb25zdCBzaWduVGV4dCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KGZjLmN4LCBmYy5jeSAtIDEyMiwgZmMudGl0bGUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEzLjVweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6ICcjMmIxZDEyJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAgIC5zZXREZXB0aCgxNyk7XG4gICAgICB0aGlzLmZpZWxkU2lnblRleHRzW2ZjLmlkXSA9IHNpZ25UZXh0O1xuXG4gICAgICBjb25zdCBiYXIgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDE3KTtcbiAgICAgIHRoaXMuZmllbGRCYXJzW2ZjLmlkXSA9IGJhcjtcbiAgICB9XG5cbiAgICB0aGlzLnJlZnJlc2hGaWVsZFZpc3VhbHMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRCdWlsZGluZ3NBbmRUcmVlcygpOiB2b2lkIHtcbiAgICAvLyBNYW5vciBIYWxsICYgR3JhbmFyeSAoY2VudGVyLW5vcnRoKVxuICAgIGNvbnN0IGhhbGwgPSB0aGlzLmFkZC5pbWFnZSg3OTAsIDIyNSwgJ21hbm9yX2hhbGwnKS5zZXRTY2FsZSgwLjU0KS5zZXREZXB0aCgxMCkuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGhhbGwub24oJ3BvaW50ZXJkb3duJywgKHA6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBwLmV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgdGhpcy53YWxrQW5kSW5zcGVjdCgnbWFub3JfaGFsbCcpO1xuICAgIH0pO1xuICAgIHRoaXMuYWRkTGFuZG1hcmtCYWRnZSg3OTAsIDk1LCAnTWFub3IgSGFsbCAmIEdyYW5hcnknKTtcblxuICAgIC8vIFN0b25lIFdhdGVybWlsbCAoZWFzdCwgd2hlZWwgb3ZlcmhhbmdpbmcgdGhlIG1pbGxzdHJlYW0pXG4gICAgY29uc3QgbWlsbCA9IHRoaXMuYWRkLmltYWdlKDEyODUsIDQ0NSwgJ3dhdGVybWlsbCcpLnNldFNjYWxlKDAuNTIpLnNldERlcHRoKDExKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgbWlsbC5vbigncG9pbnRlcmRvd24nLCAocDogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHAuZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICB0aGlzLndhbGtBbmRJbnNwZWN0KCd3YXRlcm1pbGwnKTtcbiAgICB9KTtcbiAgICB0aGlzLmFkZExhbmRtYXJrQmFkZ2UoMTI4NSwgMzIyLCAnU3RvbmUgV2F0ZXJtaWxsJyk7XG5cbiAgICAvLyBQZWFzYW50IENvdHRhZ2VzICh3ZXN0IHZpbGxhZ2UgY2x1c3RlcjogMiBjb3p5IGNvdHRhZ2VzKVxuICAgIGNvbnN0IGMxID0gdGhpcy5hZGQuaW1hZ2UoMjUwLCA0NDUsICdjb3R0YWdlJykuc2V0U2NhbGUoMC40Nikuc2V0RGVwdGgoMTApLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjb25zdCBjMiA9IHRoaXMuYWRkLmltYWdlKDM1MCwgNTIwLCAnY290dGFnZScpLnNldFNjYWxlKDAuNDIpLnNldEZsaXBYKHRydWUpLnNldERlcHRoKDExKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgY29uc3Qgb25Db3R0YWdlQ2xpY2sgPSAocDogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHAuZXZlbnQuc3RvcFByb3BhZ2F0aW9uKCk7XG4gICAgICB0aGlzLndhbGtBbmRJbnNwZWN0KCdjb3R0YWdlcycpO1xuICAgIH07XG4gICAgYzEub24oJ3BvaW50ZXJkb3duJywgb25Db3R0YWdlQ2xpY2spO1xuICAgIGMyLm9uKCdwb2ludGVyZG93bicsIG9uQ290dGFnZUNsaWNrKTtcbiAgICB0aGlzLmFkZExhbmRtYXJrQmFkZ2UoMjUwLCAzNjYsICdQZWFzYW50IENvdHRhZ2VzJyk7XG5cbiAgICAvLyBEZWNvcmF0aXZlIE9hayBUcmVlcyBmcmFtaW5nIHRoZSBtYW5vciBwZXJpbWV0ZXJcbiAgICBjb25zdCB0cmVlQ29vcmRzOiBbbnVtYmVyLCBudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICAgIFsxMTUsIDEzMCwgMC40NF0sXG4gICAgICBbNjM1LCAxMTAsIDAuMzhdLFxuICAgICAgWzEwMTUsIDEyNSwgMC40M10sXG4gICAgICBbMTQyNSwgMTU1LCAwLjQ1XSxcbiAgICAgIFsxMDAsIDU2MCwgMC40Ml0sXG4gICAgICBbMTI1LCA5MjAsIDAuNDZdLFxuICAgICAgWzE0MzUsIDc2NSwgMC40NF0sXG4gICAgICBbMTM1NSwgOTI1LCAwLjQwXSxcbiAgICAgIFs2MjAsIDk0NSwgMC4zNl0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IFt0eCwgdHksIHNjXSBvZiB0cmVlQ29vcmRzKSB7XG4gICAgICBjb25zdCB0cmVlID0gdGhpcy5hZGQuaW1hZ2UodHgsIHR5LCAnb2FrX3RyZWUnKS5zZXRTY2FsZShzYykuc2V0RGVwdGgoOSArIHR5ICogMC4wMDQpO1xuICAgICAgdGhpcy5vYWtUcmVlcy5wdXNoKHRyZWUpO1xuICAgIH1cblxuICAgIC8vIFN1YnRsZSBmdWxsLXdvcmxkIHNlYXNvbmFsIHRpbnQgb3ZlcmxheVxuICAgIHRoaXMuc2Vhc29uT3ZlcmxheSA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKFdPUkxEX1cgLyAyLCBXT1JMRF9IIC8gMiwgV09STERfVywgV09STERfSCwgMHgwMDAwMDAsIDApXG4gICAgICAuc2V0RGVwdGgoNDUpO1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRMYW5kbWFya0JhZGdlKHg6IG51bWJlciwgeTogbnVtYmVyLCB0ZXh0OiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoeCwgeSwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnTWVkaWV2YWxTaGFycCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBjb2xvcjogJyMyYjFkMTInLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjZjVlYWQyJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA5LCB5OiA0IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMTgpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZEJhaWxpZmYoKTogdm9pZCB7XG4gICAgdGhpcy50YXJnZXRSaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDE0LCAweGYwY2Y3YiwgMC4yNSkuc2V0U3Ryb2tlU3R5bGUoMi41LCAweDhmMjQyNCwgMC44NSkuc2V0VmlzaWJsZShmYWxzZSkuc2V0RGVwdGgoMTIpO1xuXG4gICAgdGhpcy5iYWlsaWZmU2hhZG93ID0gdGhpcy5hZGQuZWxsaXBzZSg3OTAsIDQ2OCwgMzQsIDE0LCAweDIzMTYwYiwgMC4zMikuc2V0RGVwdGgoMTkpO1xuICAgIHRoaXMuYmFpbGlmZiA9IHRoaXMuYWRkLnNwcml0ZSg3OTAsIDQ2OCwgJ2JhaWxpZmZfaWRsZV9fZjAwMCcpLnNldERlcHRoKDIwKTtcbiAgICB0aGlzLnBsYXlCYWlsaWZmQW5pbSgnYmFpbGlmZl9pZGxlJywgZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSBwbGF5QmFpbGlmZkFuaW0oa2V5OiBzdHJpbmcsIGZsaXBYOiBib29sZWFuLCBzcGVlZFB4ID0gMCk6IHZvaWQge1xuICAgIHRoaXMuYmFpbGlmZi5zZXRGbGlwWChmbGlwWCk7XG4gICAgaWYgKHRoaXMuYmFpbGlmZkN1cnJlbnRBbmltICE9PSBrZXkpIHtcbiAgICAgIHRoaXMuYmFpbGlmZkN1cnJlbnRBbmltID0ga2V5O1xuICAgICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGFba2V5XSA/PyB7IG9yaWdpbjogWzAuNSwgMC45Nl0sIGN5Y2xlU2Vjb25kczogMC44NSwgc3RyaWRlSGVpZ2h0czogMC45IH07XG4gICAgICB0aGlzLmJhaWxpZmYuc2V0T3JpZ2luKG1ldGEub3JpZ2luWzBdLCBtZXRhLm9yaWdpblsxXSk7XG4gICAgICBpZiAodGhpcy5hbmltcy5leGlzdHMoa2V5KSkge1xuICAgICAgICB0aGlzLmJhaWxpZmYucGxheShrZXksIHRydWUpO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmIChzcGVlZFB4ID4gMSAmJiBrZXkuaW5jbHVkZXMoJ3dhbGsnKSkge1xuICAgICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGFba2V5XSA/PyB7IG9yaWdpbjogWzAuNSwgMC45Nl0sIGN5Y2xlU2Vjb25kczogMC44NSwgc3RyaWRlSGVpZ2h0czogMC45IH07XG4gICAgICBjb25zdCByYXRlID0gUGhhc2VyLk1hdGguQ2xhbXAoKHNwZWVkUHggKiBtZXRhLmN5Y2xlU2Vjb25kcykgLyAobWV0YS5zdHJpZGVIZWlnaHRzICogQkFJTElGRl9IRUlHSFQpLCAwLjcsIDEuODUpO1xuICAgICAgdGhpcy5iYWlsaWZmLmFuaW1zLnRpbWVTY2FsZSA9IHJhdGU7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYmFpbGlmZi5hbmltcy50aW1lU2NhbGUgPSAxO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRTZXJmcygpOiB2b2lkIHtcbiAgICAvLyA0IHZpc2libGUgcGVhc2FudCBzZXJmIE5QQ3Mgc3Ryb2xsaW5nIGJldHdlZW4gY290dGFnZXMsIGZpZWxkcywgYW5kIG1pbGxcbiAgICBjb25zdCB3YXlwb2ludHM6IFtudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICAgIFs0MzUsIDUzMF0sXG4gICAgICBbNTQwLCAzNTVdLFxuICAgICAgWzU0NSwgNjg1XSxcbiAgICAgIFs5NDAsIDY1MF0sXG4gICAgICBbMTEzNSwgNTIwXSxcbiAgICBdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICBjb25zdCBzdGFydCA9IHdheXBvaW50c1tpICUgd2F5cG9pbnRzLmxlbmd0aF07XG4gICAgICBjb25zdCBzcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoc3RhcnRbMF0sIHN0YXJ0WzFdLCAnc2VyZl9pZGxlX19mMDAwJykuc2V0RGVwdGgoMTkpO1xuICAgICAgY29uc3QgbWV0YSA9IHRoaXMuYW5pbU1ldGFbJ3NlcmZfaWRsZSddID8/IHsgb3JpZ2luOiBbMC41LCAwLjk1XSwgY3ljbGVTZWNvbmRzOiAxLCBzdHJpZGVIZWlnaHRzOiAwLjkgfTtcbiAgICAgIHNwcml0ZS5zZXRPcmlnaW4obWV0YS5vcmlnaW5bMF0sIG1ldGEub3JpZ2luWzFdKTtcbiAgICAgIGlmICh0aGlzLmFuaW1zLmV4aXN0cygnc2VyZl9pZGxlJykpIHNwcml0ZS5wbGF5KCdzZXJmX2lkbGUnKTtcblxuICAgICAgdGhpcy5zZXJmcy5wdXNoKHtcbiAgICAgICAgc3ByaXRlLFxuICAgICAgICBob21lWDogc3RhcnRbMF0sXG4gICAgICAgIGhvbWVZOiBzdGFydFsxXSxcbiAgICAgICAgdGFyZ2V0WDogd2F5cG9pbnRzWyhpICsgMSkgJSB3YXlwb2ludHMubGVuZ3RoXVswXSxcbiAgICAgICAgdGFyZ2V0WTogd2F5cG9pbnRzWyhpICsgMSkgJSB3YXlwb2ludHMubGVuZ3RoXVsxXSxcbiAgICAgICAgd2FpdFRpbWVyOiAxLjIgKyBpICogMC44LFxuICAgICAgICBmbGVlaW5nOiBmYWxzZSxcbiAgICAgICAgc3BlZWQ6IDY4ICsgaSAqIDgsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkV2VhdGhlck1vdGVzKCk6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzY7IGkrKykge1xuICAgICAgY29uc3QgeCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMCwgV09STERfVyk7XG4gICAgICBjb25zdCB5ID0gUGhhc2VyLk1hdGguQmV0d2VlbigwLCBXT1JMRF9IKTtcbiAgICAgIGNvbnN0IGdmeCA9IHRoaXMuYWRkLmNpcmNsZSh4LCB5LCBQaGFzZXIuTWF0aC5CZXR3ZWVuKDIsIDQpLCAweGZmZmZmZiwgMC42NSkuc2V0RGVwdGgoNDYpO1xuICAgICAgdGhpcy53ZWF0aGVyTW90ZXMucHVzaCh7XG4gICAgICAgIGdmeCxcbiAgICAgICAgdng6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMTgsIDIyKSxcbiAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxOCwgNDUpLFxuICAgICAgICBzd2F5UGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNldHVwQ2FtZXJhQW5kSW5wdXQoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0Qm91bmRzKDAsIDAsIFdPUkxEX1csIFdPUkxEX0gpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnN0YXJ0Rm9sbG93KHRoaXMuYmFpbGlmZiwgdHJ1ZSwgMC4xLCAwLjEpO1xuXG4gICAgY29uc3QgYXBwbHlMYXlvdXQgPSAoKSA9PiB7XG4gICAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICAgIC8vIEZpdCBlc3RhdGUgY29tZm9ydGFibHkgYWNyb3NzIGRlc2t0b3AsIGVkaXRvciBwYW5lLCBhbmQgbW9iaWxlIGxhbmRzY2FwZVxuICAgICAgY29uc3Qgem9vbSA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGgubWluKHcgLyAxMTgwLCBoIC8gNjkwKSwgMC42MiwgMS4xNSk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zZXRab29tKHpvb20pO1xuICAgIH07XG4gICAgYXBwbHlMYXlvdXQoKTtcbiAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSBhcHBseUxheW91dDtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCBhcHBseUxheW91dCk7XG5cbiAgICAvLyBHcm91bmQgY2xpY2svdGFwLXRvLXdhbGtcbiAgICB0aGlzLmlucHV0Lm9uKCdwb2ludGVyZG93bicsIChwb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlcikgPT4ge1xuICAgICAgaWYgKHRoaXMubWFub3JTdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLmh1ZC5pc01vZGFsT3BlbigpKSByZXR1cm47XG4gICAgICB1bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3Qgd3ggPSBQaGFzZXIuTWF0aC5DbGFtcChwb2ludGVyLndvcmxkWCwgOTAsIFdPUkxEX1cgLSA5MCk7XG4gICAgICBjb25zdCB3eSA9IFBoYXNlci5NYXRoLkNsYW1wKHBvaW50ZXIud29ybGRZLCAxMTAsIFdPUkxEX0ggLSA3MCk7XG4gICAgICB0aGlzLndhbGtUYXJnZXQgPSB7IHg6IHd4LCB5OiB3eSB9O1xuICAgICAgdGhpcy50YXJnZXRSaW5nLnNldFBvc2l0aW9uKHd4LCB3eSkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLmlucHV0LmtleWJvYXJkKSB7XG4gICAgICB0aGlzLmN1cnNvcnMgPSB0aGlzLmlucHV0LmtleWJvYXJkLmNyZWF0ZUN1cnNvcktleXMoKTtcbiAgICAgIHRoaXMud2FzZCA9IHtcbiAgICAgICAgVzogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlcpLFxuICAgICAgICBBOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuQSksXG4gICAgICAgIFM6IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TKSxcbiAgICAgICAgRDogdGhpcy5pbnB1dC5rZXlib2FyZC5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkQpLFxuICAgICAgICBFOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRSksXG4gICAgICAgIFNQQUNFOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU1BBQ0UpLFxuICAgICAgICBMOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuTCksXG4gICAgICAgIE06IHRoaXMuaW5wdXQua2V5Ym9hcmQuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5NKSxcbiAgICAgICAgRVNDOiB0aGlzLmlucHV0LmtleWJvYXJkLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRVNDKSxcbiAgICAgIH07XG5cbiAgICAgIHRoaXMud2FzZC5FLm9uKCdkb3duJywgKCkgPT4gdGhpcy50cnlJbnRlcmFjdE5lYXJlc3QoKSk7XG4gICAgICB0aGlzLndhc2QuU1BBQ0Uub24oJ2Rvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLm1hbm9yU3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICAgICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLm1hbm9yU3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuaHVkLmlzTW9kYWxPcGVuKCkpIHtcbiAgICAgICAgICB0aGlzLnRyeUludGVyYWN0TmVhcmVzdCgpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICAgIHRoaXMud2FzZC5MLm9uKCdkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5tYW5vclN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgICAgcGxheVNmeCgndWknKTtcbiAgICAgICAgICB0aGlzLmh1ZC50b2dnbGVMZWRnZXIoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICB0aGlzLndhc2QuTS5vbignZG93bicsICgpID0+IHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0b2dnbGVBdWRpb011dGUoKTtcbiAgICAgICAgdGhpcy5odWQuc2V0TXV0ZWRMYWJlbChtdXRlZCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMud2FzZC5FU0Mub24oJ2Rvd24nLCAoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmh1ZC5pc01vZGFsT3BlbigpKSB7XG4gICAgICAgICAgdGhpcy5odWQudG9nZ2xlTGVkZ2VyKGZhbHNlKTtcbiAgICAgICAgfSBlbHNlIGlmICh0aGlzLmh1ZC5nZXRJbnNwZWN0b3IoKSkge1xuICAgICAgICAgIHRoaXMuaHVkLnNldEluc3BlY3RvcihudWxsKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cEh1ZCgpOiB2b2lkIHtcbiAgICB0aGlzLmh1ZCA9IG5ldyBNYW5vckh1ZCh7XG4gICAgICBvblN0YXJ0OiAoKSA9PiB0aGlzLnN0YXJ0R2FtZSgpLFxuICAgICAgb25SZXN0YXJ0OiAoKSA9PiB7XG4gICAgICAgIHBsYXlTZngoJ3VpJyk7XG4gICAgICAgIHRoaXMuc2NlbmUucmVzdGFydCgpO1xuICAgICAgfSxcbiAgICAgIG9uQ29udGludWVFbmRsZXNzOiAoKSA9PiB7XG4gICAgICAgIHBsYXlTZngoJ2ZlYXN0Jyk7XG4gICAgICAgIGNvbnRpbnVlRW5kbGVzc01vZGUodGhpcy5tYW5vclN0YXRlKTtcbiAgICAgICAgdGhpcy5odWQuc3luYyh0aGlzLm1hbm9yU3RhdGUpO1xuICAgICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoJ0VuZGxlc3MgQ2hyb25pY2xlIHVubG9ja2VkISBLZWVwIE9ha2hhdmVuIE1hbm9yIGZsb3VyaXNoaW5nLicpO1xuICAgICAgfSxcbiAgICAgIG9uQWR2YW5jZVNlYXNvbjogKCkgPT4gdGhpcy5oYW5kbGVBZHZhbmNlU2Vhc29uKCksXG4gICAgICBvbkFzc2lnbkNyb3A6IChmaWVsZElkLCBjcm9wKSA9PiB0aGlzLmhhbmRsZUFzc2lnbkNyb3AoZmllbGRJZCwgY3JvcCksXG4gICAgICBvblNldE1pbGxGZWU6ICh0aWVyKSA9PiB0aGlzLmhhbmRsZVNldE1pbGxGZWUodGllciksXG4gICAgICBvblNldExhYm9yRGF5czogKGRheXMpID0+IHRoaXMuaGFuZGxlU2V0TGFib3JEYXlzKGRheXMpLFxuICAgICAgb25SZXBhaXJNaWxsOiAoKSA9PiB0aGlzLmhhbmRsZVJlcGFpck1pbGwoKSxcbiAgICAgIG9uSG9zdEJhbnF1ZXQ6ICgpID0+IHRoaXMuaGFuZGxlSG9zdEJhbnF1ZXQoKSxcbiAgICAgIG9uQWxsb2NhdGVXaW50ZXI6IChjaG9pY2UpID0+IHRoaXMuaGFuZGxlQWxsb2NhdGVXaW50ZXIoY2hvaWNlKSxcbiAgICAgIG9uU2VsZWN0TG9jYXRpb246IChpZCkgPT4ge1xuICAgICAgICBpZiAoaWQpIHtcbiAgICAgICAgICB0aGlzLndhbGtBbmRJbnNwZWN0KGlkKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBwbGF5U2Z4KCd1aScsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgICAgICAgIHRoaXMuaHVkLnNldEluc3BlY3RvcihudWxsKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIG9uVG9nZ2xlTXV0ZTogKCkgPT4gdG9nZ2xlQXVkaW9NdXRlKCksXG4gICAgfSk7XG4gICAgdGhpcy5odWQuc2V0TXV0ZWRMYWJlbChpc0F1ZGlvTXV0ZWQoKSk7XG4gICAgdGhpcy5odWQuc3luYyh0aGlzLm1hbm9yU3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubWFub3JTdGF0ZS5zY3JlZW4gIT09ICd0aXRsZScpIHJldHVybjtcbiAgICB1bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgIHBsYXlTZngoJ3RhbGx5Jyk7XG4gICAgdGhpcy5tYW5vclN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmh1ZC5zeW5jKHRoaXMubWFub3JTdGF0ZSk7XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KCdZZWFyIDEgU3ByaW5nOiBJbnNwZWN0IHlvdXIgdGhyZWUgZmllbGRzIHRvIGFzc2lnbiBjcm9wcywgdGhlbiBhZHZhbmNlIHRvIFN1bW1lciEnKTtcbiAgfVxuXG4gIHByaXZhdGUgd2Fsa0FuZEluc3BlY3QoaWQ6IEludGVyYWN0YWJsZUlkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubWFub3JTdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgY29uc3QgbG0gPSBMQU5ETUFSS1MuZmluZCgobCkgPT4gbC5pZCA9PT0gaWQpO1xuICAgIGlmICghbG0pIHJldHVybjtcblxuICAgIGNvbnN0IGRpc3QgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMuYmFpbGlmZi54LCB0aGlzLmJhaWxpZmYueSwgbG0uaW50ZXJhY3RYLCBsbS5pbnRlcmFjdFkpO1xuICAgIGlmIChkaXN0IDw9IDk1KSB7XG4gICAgICB0aGlzLm9wZW5JbnNwZWN0b3JXaXRoVGFsbHkoaWQpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLndhbGtUYXJnZXQgPSB7IHg6IGxtLmludGVyYWN0WCwgeTogbG0uaW50ZXJhY3RZLCBwZW5kaW5nSW50ZXJhY3Q6IGlkIH07XG4gICAgICB0aGlzLnRhcmdldFJpbmcuc2V0UG9zaXRpb24obG0uaW50ZXJhY3RYLCBsbS5pbnRlcmFjdFkpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB0aGlzLmh1ZC5zZXRJbnNwZWN0b3IoaWQpO1xuICAgICAgcGxheVNmeCgndWknLCB7IHZvbHVtZTogMC41IH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb3Blbkluc3BlY3RvcldpdGhUYWxseShpZDogSW50ZXJhY3RhYmxlSWQpOiB2b2lkIHtcbiAgICB0aGlzLnRyaWdnZXJUYWxseUFuaW0oKTtcbiAgICBwbGF5U2Z4KCd0YWxseScpO1xuICAgIHRoaXMuaHVkLnNldEluc3BlY3RvcihpZCk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJUYWxseUFuaW0oKTogdm9pZCB7XG4gICAgdGhpcy50YWxseVRpbWVyID0gMC43O1xuICAgIHRoaXMucGxheUJhaWxpZmZBbmltKCdiYWlsaWZmX3RhbGx5JywgZmFsc2UpO1xuICB9XG5cbiAgcHJpdmF0ZSB0cnlJbnRlcmFjdE5lYXJlc3QoKTogdm9pZCB7XG4gICAgbGV0IGJlc3Q6IExhbmRtYXJrQ29uZmlnIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REaXN0ID0gSW5maW5pdHk7XG4gICAgZm9yIChjb25zdCBsbSBvZiBMQU5ETUFSS1MpIHtcbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMuYmFpbGlmZi54LCB0aGlzLmJhaWxpZmYueSwgbG0ueCwgbG0ueSk7XG4gICAgICBpZiAoZCA8IGxtLnJhZGl1cyArIDc1ICYmIGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0ID0gbG07XG4gICAgICAgIGJlc3REaXN0ID0gZDtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGJlc3QpIHtcbiAgICAgIHRoaXMub3Blbkluc3BlY3RvcldpdGhUYWxseShiZXN0LmlkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUFzc2lnbkNyb3AoZmllbGRJZDogRmllbGRTdGF0ZVsnaWQnXSwgY3JvcDogQ3JvcFR5cGUpOiB2b2lkIHtcbiAgICBpZiAoYXNzaWduRmllbGRDcm9wKHRoaXMubWFub3JTdGF0ZSwgZmllbGRJZCwgY3JvcCkpIHtcbiAgICAgIHRoaXMudHJpZ2dlclRhbGx5QW5pbSgpO1xuICAgICAgcGxheVNmeCgndGFsbHknKTtcbiAgICAgIHRoaXMucmVmcmVzaEZpZWxkVmlzdWFscygpO1xuICAgICAgdGhpcy5odWQuc3luYyh0aGlzLm1hbm9yU3RhdGUpO1xuICAgICAgY29uc3QgZiA9IHRoaXMubWFub3JTdGF0ZS5maWVsZHMuZmluZCgoeCkgPT4geC5pZCA9PT0gZmllbGRJZCkhO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh0aGlzLmJhaWxpZmYueCwgdGhpcy5iYWlsaWZmLnkgLSA2MCwgYCR7Zi5uYW1lfTogJHtDUk9QX1NQRUNTW2Nyb3BdLnNob3J0TGFiZWx9YCwgJyMyZTVkMzQnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVNldE1pbGxGZWUodGllcjogTWlsbEZlZVRpZXIpOiB2b2lkIHtcbiAgICBzZXRNaWxsRmVlKHRoaXMubWFub3JTdGF0ZSwgdGllcik7XG4gICAgdGhpcy50cmlnZ2VyVGFsbHlBbmltKCk7XG4gICAgcGxheVNmeCgnbWlsbCcsIHsgdm9sdW1lOiAwLjQ1IH0pO1xuICAgIHRoaXMuaHVkLnN5bmModGhpcy5tYW5vclN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlU2V0TGFib3JEYXlzKGRheXM6IExhYm9yVGllcik6IHZvaWQge1xuICAgIHNldExhYm9yRGF5cyh0aGlzLm1hbm9yU3RhdGUsIGRheXMpO1xuICAgIHRoaXMudHJpZ2dlclRhbGx5QW5pbSgpO1xuICAgIHBsYXlTZngoJ3RhbGx5Jyk7XG4gICAgdGhpcy5odWQuc3luYyh0aGlzLm1hbm9yU3RhdGUpO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVSZXBhaXJNaWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IHJlcyA9IHJlcGFpcldhdGVybWlsbCh0aGlzLm1hbm9yU3RhdGUpO1xuICAgIGlmIChyZXMub2spIHtcbiAgICAgIHRoaXMudHJpZ2dlclRhbGx5QW5pbSgpO1xuICAgICAgcGxheVNmeCgnbWlsbCcpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCgxMjc1LCA0MjAsICcrNDAlIE1pbGwgUmVwYWlyIScsICcjMmU1ZDM0Jyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBsYXlTZngoJ3dhcm4nLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICB9XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KHJlcy5tZXNzYWdlKTtcbiAgICB0aGlzLmh1ZC5zeW5jKHRoaXMubWFub3JTdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUhvc3RCYW5xdWV0KCk6IHZvaWQge1xuICAgIGNvbnN0IHJlcyA9IGhvc3RIYXJ2ZXN0QmFucXVldCh0aGlzLm1hbm9yU3RhdGUpO1xuICAgIGlmIChyZXMub2spIHtcbiAgICAgIHRoaXMudHJpZ2dlclRhbGx5QW5pbSgpO1xuICAgICAgcGxheVNmeCgnZmVhc3QnKTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoNzkwLCAyOTAsICdIYXJ2ZXN0IEJhbnF1ZXQhICsxOCUgTG95YWx0eScsICcjYTYzMjMyJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHBsYXlTZngoJ3dhcm4nLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICB9XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KHJlcy5tZXNzYWdlKTtcbiAgICB0aGlzLmh1ZC5zeW5jKHRoaXMubWFub3JTdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUFsbG9jYXRlV2ludGVyKGNob2ljZTogV2ludGVyUmF0aW9uQ2hvaWNlKTogdm9pZCB7XG4gICAgY29uc3QgcmVzID0gYWxsb2NhdGVXaW50ZXJSYXRpb25zKHRoaXMubWFub3JTdGF0ZSwgY2hvaWNlKTtcbiAgICBpZiAocmVzLm9rKSB7XG4gICAgICB0aGlzLnRyaWdnZXJUYWxseUFuaW0oKTtcbiAgICAgIHBsYXlTZngoY2hvaWNlID09PSAnZnVsbCcgPyAnZmVhc3QnIDogY2hvaWNlID09PSAnaGFsZicgPyAndGFsbHknIDogJ3dhcm4nKTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoNzkwLCAyOTAsIGNob2ljZSA9PT0gJ2Z1bGwnID8gJ0Z1bGwgV2ludGVyIFJhdGlvbnMhJyA6IGNob2ljZSA9PT0gJ2hhbGYnID8gJ0hhbGYgUmF0aW9ucyBJc3N1ZWQnIDogJ1Jlc2VydmVzIFdpdGhoZWxkIScsIGNob2ljZSA9PT0gJ25vbmUnID8gJyM5YzFmMWYnIDogJyMyZTVkMzQnKTtcbiAgICB9XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KHJlcy5tZXNzYWdlKTtcbiAgICB0aGlzLmh1ZC5zeW5jKHRoaXMubWFub3JTdGF0ZSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZUFkdmFuY2VTZWFzb24oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubWFub3JTdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIHVubG9ja0FuZFN0YXJ0QmdtKCk7XG5cbiAgICAvLyBJZiB3aW50ZXIgYW5kIHJhdGlvbnMgaGF2ZW4ndCBiZWVuIGFsbG9jYXRlZCB5ZXQsIGd1aWRlIHBsYXllciB0byBNYW5vciBIYWxsIGltbWVkaWF0ZWx5XG4gICAgaWYgKHRoaXMubWFub3JTdGF0ZS5zZWFzb24gPT09ICd3aW50ZXInICYmICF0aGlzLm1hbm9yU3RhdGUud2ludGVyUmF0aW9uc0FsbG9jYXRlZCkge1xuICAgICAgcGxheVNmeCgnd2ludGVyJyk7XG4gICAgICB0aGlzLndhbGtBbmRJbnNwZWN0KCdtYW5vcl9oYWxsJyk7XG4gICAgICB0aGlzLmh1ZC5zaG93VG9hc3QoJ1dpbnRlciBCbGl6emFyZDogQ2hvb3NlIGVtZXJnZW5jeSBncmFuYXJ5IHJhdGlvbnMgYXQgdGhlIE1hbm9yIEhhbGwgZmlyc3QhJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgc3VtbWFyeSA9IGFkdmFuY2VTZWFzb24odGhpcy5tYW5vclN0YXRlKTtcblxuICAgIGlmICh0aGlzLm1hbm9yU3RhdGUuc2Vhc29uID09PSAnYXV0dW1uJykge1xuICAgICAgcGxheVNmeChzdW1tYXJ5LnF1b3RhUGFpZCA/ICdoYXJ2ZXN0JyA6ICd3YXJuJyk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KDc5MCwgMzEwLCBgKyR7c3VtbWFyeS5oYXJ2ZXN0VG90YWx9IGJ1IEhhcnZlc3RlZCFgLCAnI2M2OGQyYycpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5tYW5vclN0YXRlLnNlYXNvbiA9PT0gJ3dpbnRlcicpIHtcbiAgICAgIHBsYXlTZngoJ3dpbnRlcicpO1xuICAgICAgdGhpcy5odWQuc2V0SW5zcGVjdG9yKCdtYW5vcl9oYWxsJyk7XG4gICAgfSBlbHNlIGlmICh0aGlzLm1hbm9yU3RhdGUuc2Vhc29uID09PSAnc3ByaW5nJykge1xuICAgICAgcGxheVNmeCgnZmVhc3QnLCB7IHZvbHVtZTogMC40NSB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgcGxheVNmeCgndGFsbHknKTtcbiAgICB9XG5cbiAgICBpZiAoc3VtbWFyeS5zZXJmc0ZsZWQgPiAwKSB7XG4gICAgICBwbGF5U2Z4KCd3YXJuJyk7XG4gICAgICB0aGlzLnRyaWdnZXJTZXJmRmxpZ2h0VmlzdWFsKCk7XG4gICAgfVxuXG4gICAgdGhpcy5hcHBseVNlYXNvblZpc3VhbHMoKTtcbiAgICB0aGlzLnJlZnJlc2hGaWVsZFZpc3VhbHMoKTtcbiAgICB0aGlzLmh1ZC5zeW5jKHRoaXMubWFub3JTdGF0ZSk7XG4gICAgdGhpcy5odWQuc2hvd1RvYXN0KGAke3N1bW1hcnkuaGVhZGxpbmV9IFxcdTIwMTQgJHtzdW1tYXJ5LmRldGFpbHNbMF0gPz8gJyd9YCwgNDYwMCk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJTZXJmRmxpZ2h0VmlzdWFsKCk6IHZvaWQge1xuICAgIGNvbnN0IHdhbGtlciA9IHRoaXMuc2VyZnMuZmluZCgocykgPT4gIXMuZmxlZWluZyk7XG4gICAgaWYgKHdhbGtlcikge1xuICAgICAgd2Fsa2VyLmZsZWVpbmcgPSB0cnVlO1xuICAgICAgd2Fsa2VyLnRhcmdldFggPSA3NDA7XG4gICAgICB3YWxrZXIudGFyZ2V0WSA9IFdPUkxEX0ggKyA2MDtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQod2Fsa2VyLnNwcml0ZS54LCB3YWxrZXIuc3ByaXRlLnkgLSA1MCwgJ0ZsZWVpbmcgdG8gQ2hhcnRlciBUb3duIScsICcjOWMxZjFmJyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgbWVzc2FnZTogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2ZhZjJkZicsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDUwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gNDgsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNTUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVmcmVzaEZpZWxkVmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBpc1dpbnRlciA9IHRoaXMubWFub3JTdGF0ZS5zZWFzb24gPT09ICd3aW50ZXInO1xuICAgIGZvciAoY29uc3QgZiBvZiB0aGlzLm1hbm9yU3RhdGUuZmllbGRzKSB7XG4gICAgICBjb25zdCBleGhhdXN0ZWQgPSBpc0ZpZWxkRXhoYXVzdGVkKGYpO1xuICAgICAgLy8gRnJhbWUgMDogd2hlYXQsIDE6IG9hdHMvbGVndW1lcywgMjogZmFsbG93IHBhc3R1cmUsIDM6IHdpbHRlZCBkdWxsIGJyb3duIGV4aGF1c3RlZCBzb2lsXG4gICAgICBsZXQgZnJhbWUgPSAwO1xuICAgICAgaWYgKGV4aGF1c3RlZCkge1xuICAgICAgICBmcmFtZSA9IDM7XG4gICAgICB9IGVsc2UgaWYgKGYuY3JvcCA9PT0gJ3doZWF0Jykge1xuICAgICAgICBmcmFtZSA9IDA7XG4gICAgICB9IGVsc2UgaWYgKGYuY3JvcCA9PT0gJ29hdHMnKSB7XG4gICAgICAgIGZyYW1lID0gMTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGZyYW1lID0gMjtcbiAgICAgIH1cblxuICAgICAgZm9yIChjb25zdCBzcCBvZiB0aGlzLmZpZWxkUGF0Y2hTcHJpdGVzW2YuaWRdKSB7XG4gICAgICAgIHNwLnNldEZyYW1lKGZyYW1lKTtcbiAgICAgICAgaWYgKGlzV2ludGVyKSB7XG4gICAgICAgICAgc3Auc2V0VGludCgweGQwZTRmMik7XG4gICAgICAgIH0gZWxzZSBpZiAoZXhoYXVzdGVkKSB7XG4gICAgICAgICAgc3Auc2V0VGludCgweGI1OWM3ZSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgc3AuY2xlYXJUaW50KCk7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY29uc3Qgc2lnbiA9IHRoaXMuZmllbGRTaWduVGV4dHNbZi5pZF07XG4gICAgICBpZiAoc2lnbikge1xuICAgICAgICBzaWduLnNldFRleHQoYCR7Zi5uYW1lfSBcXHUyMDIyICR7Q1JPUF9TUEVDU1tmLmNyb3BdLnNob3J0TGFiZWx9YCk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGJhciA9IHRoaXMuZmllbGRCYXJzW2YuaWRdO1xuICAgICAgaWYgKGJhciAmJiBzaWduKSB7XG4gICAgICAgIGJhci5jbGVhcigpO1xuICAgICAgICBjb25zdCBieCA9IHNpZ24ueCAtIDg0O1xuICAgICAgICBjb25zdCBieSA9IHNpZ24ueSArIDIwO1xuICAgICAgICBiYXIuZmlsbFN0eWxlKDB4NGEzMzFkLCAwLjI1KTtcbiAgICAgICAgYmFyLmZpbGxSb3VuZGVkUmVjdChieCwgYnksIDE2OCwgNywgMyk7XG4gICAgICAgIGNvbnN0IGNvbCA9IGYubml0cm9nZW4gPj0gNjAgPyAweDNiODIzZiA6IGYubml0cm9nZW4gPj0gMzggPyAweGM5OGEyMiA6IDB4YTgyYzJjO1xuICAgICAgICBiYXIuZmlsbFN0eWxlKGNvbCwgMSk7XG4gICAgICAgIGJhci5maWxsUm91bmRlZFJlY3QoYngsIGJ5LCBNYXRoLm1heCg0LCAoMTY4ICogZi5uaXRyb2dlbikgLyAxMDApLCA3LCAzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFwcGx5U2Vhc29uVmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5tYW5vclN0YXRlLnNlYXNvbjtcbiAgICB0aGlzLm1lYWRvd1RpbGUuc2V0VGludChTRUFTT05fR1JPVU5EX1RJTlRbc10pO1xuXG4gICAgZm9yIChjb25zdCB0cmVlIG9mIHRoaXMub2FrVHJlZXMpIHtcbiAgICAgIHRyZWUuc2V0VGludChTRUFTT05fVFJFRV9USU5UW3NdKTtcbiAgICB9XG5cbiAgICBpZiAocyA9PT0gJ3dpbnRlcicpIHtcbiAgICAgIHRoaXMuc2Vhc29uT3ZlcmxheS5zZXRGaWxsU3R5bGUoMHhhOGNkZTgsIDAuMTYpO1xuICAgIH0gZWxzZSBpZiAocyA9PT0gJ2F1dHVtbicpIHtcbiAgICAgIHRoaXMuc2Vhc29uT3ZlcmxheS5zZXRGaWxsU3R5bGUoMHhkNDdlMmMsIDAuMDgpO1xuICAgIH0gZWxzZSBpZiAocyA9PT0gJ3N1bW1lcicpIHtcbiAgICAgIHRoaXMuc2Vhc29uT3ZlcmxheS5zZXRGaWxsU3R5bGUoMHhmZmQyNWEsIDAuMDYpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnNlYXNvbk92ZXJsYXkuc2V0RmlsbFN0eWxlKDB4OWJlMDcwLCAwLjA0KTtcbiAgICB9XG5cbiAgICAvLyBSZXRpbnQgc2Vhc29uYWwgd2VhdGhlciBwYXJ0aWNsZXNcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy53ZWF0aGVyTW90ZXMpIHtcbiAgICAgIGlmIChzID09PSAnc3ByaW5nJykge1xuICAgICAgICBtLmdmeC5zZXRGaWxsU3R5bGUoMHhmZmVhZjIsIDAuNzIpO1xuICAgICAgICBtLnZ4ID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDgsIDIyKTtcbiAgICAgICAgbS52eSA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxMiwgMjYpO1xuICAgICAgfSBlbHNlIGlmIChzID09PSAnc3VtbWVyJykge1xuICAgICAgICBtLmdmeC5zZXRGaWxsU3R5bGUoMHhmZmYwYTMsIDAuNTUpO1xuICAgICAgICBtLnZ4ID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0xMCwgMTApO1xuICAgICAgICBtLnZ5ID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0xMiwgMTIpO1xuICAgICAgfSBlbHNlIGlmIChzID09PSAnYXV0dW1uJykge1xuICAgICAgICBtLmdmeC5zZXRGaWxsU3R5bGUoMHhkOTZiMjcsIDAuNzgpO1xuICAgICAgICBtLnZ4ID0gUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC0yNiwgLTEwKTtcbiAgICAgICAgbS52eSA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigyNCwgNDgpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbS5nZnguc2V0RmlsbFN0eWxlKDB4ZjVmYmZmLCAwLjg4KTtcbiAgICAgICAgbS52eCA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtNjUsIC0zNSk7XG4gICAgICAgIG0udnkgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oNjUsIDExMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3U3RyZWFtKHRoaXMuc3RyZWFtUGhhc2UpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGF1c2VkKSByZXR1cm47XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMDUpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gQW5pbWF0ZSBzdHJlYW0gcmlwcGxlc1xuICAgIHRoaXMuc3RyZWFtUGhhc2UgKz0gZHQ7XG4gICAgdGhpcy5kcmF3U3RyZWFtKHRoaXMuc3RyZWFtUGhhc2UpO1xuXG4gICAgLy8gQW5pbWF0ZSB3ZWF0aGVyIG1vdGVzXG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMud2VhdGhlck1vdGVzKSB7XG4gICAgICBtLnN3YXlQaGFzZSArPSBkdCAqIDIuMjtcbiAgICAgIG0uZ2Z4LnggKz0gKG0udnggKyBNYXRoLnNpbihtLnN3YXlQaGFzZSkgKiAxNCkgKiBkdDtcbiAgICAgIG0uZ2Z4LnkgKz0gbS52eSAqIGR0O1xuICAgICAgaWYgKG0uZ2Z4LnggPCAtMTApIG0uZ2Z4LnggPSBXT1JMRF9XICsgMTA7XG4gICAgICBpZiAobS5nZngueCA+IFdPUkxEX1cgKyAxMCkgbS5nZngueCA9IC0xMDtcbiAgICAgIGlmIChtLmdmeC55IDwgLTEwKSBtLmdmeC55ID0gV09STERfSCArIDEwO1xuICAgICAgaWYgKG0uZ2Z4LnkgPiBXT1JMRF9IICsgMTApIG0uZ2Z4LnkgPSAtMTA7XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHN0cm9sbGluZyBzZXJmc1xuICAgIHRoaXMudXBkYXRlU2VyZnMoZHQpO1xuXG4gICAgLy8gVXBkYXRlIGJhaWxpZmYgbW92ZW1lbnQgJiBhbmltYXRpb25zXG4gICAgaWYgKHRoaXMubWFub3JTdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5odWQuaXNNb2RhbE9wZW4oKSkge1xuICAgICAgdGhpcy51cGRhdGVCYWlsaWZmKGR0KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMudGFsbHlUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnBsYXlCYWlsaWZmQW5pbSgnYmFpbGlmZl9pZGxlJywgZmFsc2UpO1xuICAgIH1cblxuICAgIHRoaXMuc3luY1dpbmRvd0hhbmRsZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVCYWlsaWZmKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50YWxseVRpbWVyID4gMCkge1xuICAgICAgdGhpcy50YWxseVRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMudGFsbHlUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMucGxheUJhaWxpZmZBbmltKCdiYWlsaWZmX2lkbGUnLCBmYWxzZSk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgbGV0IHZ4ID0gMDtcbiAgICBsZXQgdnkgPSAwO1xuXG4gICAgaWYgKHRoaXMuY3Vyc29ycyAmJiB0aGlzLndhc2QpIHtcbiAgICAgIGlmICh0aGlzLmN1cnNvcnMubGVmdC5pc0Rvd24gfHwgdGhpcy53YXNkLkEuaXNEb3duKSB2eCAtPSAxO1xuICAgICAgaWYgKHRoaXMuY3Vyc29ycy5yaWdodC5pc0Rvd24gfHwgdGhpcy53YXNkLkQuaXNEb3duKSB2eCArPSAxO1xuICAgICAgaWYgKHRoaXMuY3Vyc29ycy51cC5pc0Rvd24gfHwgdGhpcy53YXNkLlcuaXNEb3duKSB2eSAtPSAxO1xuICAgICAgaWYgKHRoaXMuY3Vyc29ycy5kb3duLmlzRG93biB8fCB0aGlzLndhc2QuUy5pc0Rvd24pIHZ5ICs9IDE7XG4gICAgfVxuXG4gICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0XG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcyA/IG5hdmlnYXRvci5nZXRHYW1lcGFkcygpIDogW107XG4gICAgY29uc3QgcGFkID0gcGFkc1swXTtcbiAgICBpZiAocGFkKSB7XG4gICAgICBpZiAoTWF0aC5hYnMocGFkLmF4ZXNbMF0gPz8gMCkgPiAwLjI1KSB2eCArPSBwYWQuYXhlc1swXTtcbiAgICAgIGlmIChNYXRoLmFicyhwYWQuYXhlc1sxXSA/PyAwKSA+IDAuMjUpIHZ5ICs9IHBhZC5heGVzWzFdO1xuICAgICAgY29uc3QgaW50ZXJhY3REb3duID0gQm9vbGVhbihwYWQuYnV0dG9uc1swXT8ucHJlc3NlZCk7XG4gICAgICBpZiAoaW50ZXJhY3REb3duICYmICF0aGlzLmxhc3RHYW1lcGFkSW50ZXJhY3QpIHtcbiAgICAgICAgdGhpcy50cnlJbnRlcmFjdE5lYXJlc3QoKTtcbiAgICAgIH1cbiAgICAgIHRoaXMubGFzdEdhbWVwYWRJbnRlcmFjdCA9IGludGVyYWN0RG93bjtcbiAgICB9XG5cbiAgICBpZiAoTWF0aC5hYnModngpID4gMC4wNSB8fCBNYXRoLmFicyh2eSkgPiAwLjA1KSB7XG4gICAgICAvLyBNYW51YWwgaW5wdXQgY2FuY2VscyBjbGljay10by13YWxrIHRhcmdldFxuICAgICAgdGhpcy53YWxrVGFyZ2V0ID0gbnVsbDtcbiAgICAgIHRoaXMudGFyZ2V0UmluZy5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMud2Fsa1RhcmdldCkge1xuICAgICAgY29uc3QgZHggPSB0aGlzLndhbGtUYXJnZXQueCAtIHRoaXMuYmFpbGlmZi54O1xuICAgICAgY29uc3QgZHkgPSB0aGlzLndhbGtUYXJnZXQueSAtIHRoaXMuYmFpbGlmZi55O1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgIGlmIChkaXN0IDw9IDEwKSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmcgPSB0aGlzLndhbGtUYXJnZXQucGVuZGluZ0ludGVyYWN0O1xuICAgICAgICB0aGlzLndhbGtUYXJnZXQgPSBudWxsO1xuICAgICAgICB0aGlzLnRhcmdldFJpbmcuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICAgIGlmIChwZW5kaW5nKSB7XG4gICAgICAgICAgdGhpcy5vcGVuSW5zcGVjdG9yV2l0aFRhbGx5KHBlbmRpbmcpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB2eCA9IGR4IC8gZGlzdDtcbiAgICAgICAgdnkgPSBkeSAvIGRpc3Q7XG4gICAgICB9XG4gICAgfVxuXG4gICAgY29uc3QgbWFnID0gTWF0aC5oeXBvdCh2eCwgdnkpO1xuICAgIGlmIChtYWcgPiAwLjA1KSB7XG4gICAgICBjb25zdCBueCA9IHZ4IC8gTWF0aC5tYXgoMSwgbWFnKTtcbiAgICAgIGNvbnN0IG55ID0gdnkgLyBNYXRoLm1heCgxLCBtYWcpO1xuICAgICAgdGhpcy5iYWlsaWZmLnggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLmJhaWxpZmYueCArIG54ICogQkFJTElGRl9TUEVFRCAqIGR0LCA3NSwgV09STERfVyAtIDc1KTtcbiAgICAgIHRoaXMuYmFpbGlmZi55ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5iYWlsaWZmLnkgKyBueSAqIEJBSUxJRkZfU1BFRUQgKiBkdCwgMTA1LCBXT1JMRF9IIC0gNTApO1xuICAgICAgdGhpcy5iYWlsaWZmU2hhZG93LnNldFBvc2l0aW9uKHRoaXMuYmFpbGlmZi54LCB0aGlzLmJhaWxpZmYueSAtIDIpO1xuICAgICAgdGhpcy5iYWlsaWZmLnNldERlcHRoKDIwICsgdGhpcy5iYWlsaWZmLnkgKiAwLjAwNSk7XG5cbiAgICAgIGlmIChNYXRoLmFicyhueCkgPj0gTWF0aC5hYnMobnkpKSB7XG4gICAgICAgIHRoaXMuYmFpbGlmZkZhY2luZyA9IG54ID49IDAgPyAncmlnaHQnIDogJ2xlZnQnO1xuICAgICAgICB0aGlzLnBsYXlCYWlsaWZmQW5pbSgnYmFpbGlmZl93YWxrX3NpZGUnLCB0aGlzLmJhaWxpZmZGYWNpbmcgPT09ICdsZWZ0JywgQkFJTElGRl9TUEVFRCk7XG4gICAgICB9IGVsc2UgaWYgKG55ID4gMCkge1xuICAgICAgICB0aGlzLmJhaWxpZmZGYWNpbmcgPSAnZG93bic7XG4gICAgICAgIHRoaXMucGxheUJhaWxpZmZBbmltKCdiYWlsaWZmX3dhbGtfZG93bicsIGZhbHNlLCBCQUlMSUZGX1NQRUVEKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMuYmFpbGlmZkZhY2luZyA9ICd1cCc7XG4gICAgICAgIHRoaXMucGxheUJhaWxpZmZBbmltKCdiYWlsaWZmX3dhbGtfdXAnLCBmYWxzZSwgQkFJTElGRl9TUEVFRCk7XG4gICAgICB9XG5cbiAgICAgIHRoaXMuc3RlcFNmeFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuc3RlcFNmeFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5zdGVwU2Z4VGltZXIgPSAwLjM0O1xuICAgICAgICBwbGF5U2Z4KCdzdGVwJywgeyB2b2x1bWU6IDAuMjgsIGppdHRlcjogMC4xMiB9KTtcbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wbGF5QmFpbGlmZkFuaW0oJ2JhaWxpZmZfaWRsZScsIGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVNlcmZzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCB3YXlwb2ludHM6IFtudW1iZXIsIG51bWJlcl1bXSA9IFtcbiAgICAgIFszNTUsIDU1NV0sXG4gICAgICBbNTQwLCAzNTBdLFxuICAgICAgWzU0NSwgNjg1XSxcbiAgICAgIFs5MzUsIDY1MF0sXG4gICAgICBbMTEzNSwgNTIwXSxcbiAgICAgIFs3OTAsIDQyMF0sXG4gICAgXTtcblxuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLnNlcmZzKSB7XG4gICAgICBpZiAocy5mbGVlaW5nKSB7XG4gICAgICAgIGNvbnN0IGR4ID0gcy50YXJnZXRYIC0gcy5zcHJpdGUueDtcbiAgICAgICAgY29uc3QgZHkgPSBzLnRhcmdldFkgLSBzLnNwcml0ZS55O1xuICAgICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgICBpZiAoZCA8IDEyKSB7XG4gICAgICAgICAgLy8gUmVzZXQgYmFjayB0byBjb3R0YWdlcyBpZiBzdGlsbCBzZXJmcyBsZWZ0LCByZXByZXNlbnRpbmcgcmVtYWluaW5nIHZpbGxhZ2Vyc1xuICAgICAgICAgIHMuZmxlZWluZyA9IGZhbHNlO1xuICAgICAgICAgIHMuc3ByaXRlLnNldFBvc2l0aW9uKDM0MCwgNTQwKTtcbiAgICAgICAgICBzLndhaXRUaW1lciA9IDIuMDtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzLnNwcml0ZS54ICs9IChkeCAvIGQpICogMTE1ICogZHQ7XG4gICAgICAgICAgcy5zcHJpdGUueSArPSAoZHkgLyBkKSAqIDExNSAqIGR0O1xuICAgICAgICAgIHRoaXMuc2V0U2VyZkFuaW0ocywgJ3NlcmZfd2Fsa19zaWRlJywgZHggPCAwLCAxMTUpO1xuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAocy53YWl0VGltZXIgPiAwKSB7XG4gICAgICAgIHMud2FpdFRpbWVyIC09IGR0O1xuICAgICAgICB0aGlzLnNldFNlcmZBbmltKHMsICdzZXJmX2lkbGUnLCBzLnNwcml0ZS5mbGlwWCwgMCk7XG4gICAgICAgIGlmIChzLndhaXRUaW1lciA8PSAwKSB7XG4gICAgICAgICAgY29uc3QgcGljayA9IHdheXBvaW50c1tQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIHdheXBvaW50cy5sZW5ndGggLSAxKV07XG4gICAgICAgICAgcy50YXJnZXRYID0gcGlja1swXSArIFBoYXNlci5NYXRoLkJldHdlZW4oLTI0LCAyNCk7XG4gICAgICAgICAgcy50YXJnZXRZID0gcGlja1sxXSArIFBoYXNlci5NYXRoLkJldHdlZW4oLTE4LCAxOCk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGNvbnN0IGR4ID0gcy50YXJnZXRYIC0gcy5zcHJpdGUueDtcbiAgICAgICAgY29uc3QgZHkgPSBzLnRhcmdldFkgLSBzLnNwcml0ZS55O1xuICAgICAgICBjb25zdCBkID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgICBpZiAoZCA8IDEwKSB7XG4gICAgICAgICAgcy53YWl0VGltZXIgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMS44LCA0LjApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHMuc3ByaXRlLnggKz0gKGR4IC8gZCkgKiBzLnNwZWVkICogZHQ7XG4gICAgICAgICAgcy5zcHJpdGUueSArPSAoZHkgLyBkKSAqIHMuc3BlZWQgKiBkdDtcbiAgICAgICAgICBzLnNwcml0ZS5zZXREZXB0aCgxOSArIHMuc3ByaXRlLnkgKiAwLjAwNSk7XG4gICAgICAgICAgdGhpcy5zZXRTZXJmQW5pbShzLCAnc2VyZl93YWxrX3NpZGUnLCBkeCA8IDAsIHMuc3BlZWQpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzZXRTZXJmQW5pbShhZ2VudDogU2VyZkFnZW50LCBrZXk6IHN0cmluZywgZmxpcFg6IGJvb2xlYW4sIHNwZWVkUHg6IG51bWJlcik6IHZvaWQge1xuICAgIGFnZW50LnNwcml0ZS5zZXRGbGlwWChmbGlwWCk7XG4gICAgaWYgKGFnZW50LnNwcml0ZS5hbmltcy5jdXJyZW50QW5pbT8ua2V5ICE9PSBrZXkpIHtcbiAgICAgIGNvbnN0IG1ldGEgPSB0aGlzLmFuaW1NZXRhW2tleV0gPz8geyBvcmlnaW46IFswLjUsIDAuOTVdLCBjeWNsZVNlY29uZHM6IDAuOSwgc3RyaWRlSGVpZ2h0czogMC45IH07XG4gICAgICBhZ2VudC5zcHJpdGUuc2V0T3JpZ2luKG1ldGEub3JpZ2luWzBdLCBtZXRhLm9yaWdpblsxXSk7XG4gICAgICBpZiAodGhpcy5hbmltcy5leGlzdHMoa2V5KSkge1xuICAgICAgICBhZ2VudC5zcHJpdGUucGxheShrZXksIHRydWUpO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoc3BlZWRQeCA+IDEgJiYga2V5ID09PSAnc2VyZl93YWxrX3NpZGUnKSB7XG4gICAgICBjb25zdCBtZXRhID0gdGhpcy5hbmltTWV0YVtrZXldID8/IHsgb3JpZ2luOiBbMC41LCAwLjk1XSwgY3ljbGVTZWNvbmRzOiAwLjksIHN0cmlkZUhlaWdodHM6IDAuOSB9O1xuICAgICAgYWdlbnQuc3ByaXRlLmFuaW1zLnRpbWVTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKChzcGVlZFB4ICogbWV0YS5jeWNsZVNlY29uZHMpIC8gKG1ldGEuc3RyaWRlSGVpZ2h0cyAqIFNFUkZfSEVJR0hUKSwgMC42NSwgMS43KTtcbiAgICB9IGVsc2Uge1xuICAgICAgYWdlbnQuc3ByaXRlLmFuaW1zLnRpbWVTY2FsZSA9IDE7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWdpc3RlcldpbmRvd0hhbmRsZSgpOiB2b2lkIHtcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB7XG4gICAgICAgIHNjcmVlbjogdGhpcy5tYW5vclN0YXRlLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHRoaXMubWFub3JTdGF0ZS5zY29yZSxcbiAgICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIDIgLSB0aGlzLm1hbm9yU3RhdGUubG9yZFN0cmlrZXMpLFxuICAgICAgICB5ZWFyOiB0aGlzLm1hbm9yU3RhdGUueWVhcixcbiAgICAgICAgc2Vhc29uOiB0aGlzLm1hbm9yU3RhdGUuc2Vhc29uLFxuICAgICAgICBncmFpbjogdGhpcy5tYW5vclN0YXRlLmdyYWluLFxuICAgICAgICBzZXJmczogdGhpcy5tYW5vclN0YXRlLnNlcmZzLFxuICAgICAgICBsb3lhbHR5OiB0aGlzLm1hbm9yU3RhdGUubG95YWx0eSxcbiAgICAgICAgbWlsbENvbmRpdGlvbjogdGhpcy5tYW5vclN0YXRlLm1pbGxDb25kaXRpb24sXG4gICAgICAgIHBsYXllcjogeyB4OiBNYXRoLnJvdW5kKHRoaXMuYmFpbGlmZi54KSwgeTogTWF0aC5yb3VuZCh0aGlzLmJhaWxpZmYueSkgfSxcbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBzdGVwczsgaSsrKSB7XG4gICAgICAgICAgdGhpcy5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnBhdXNlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgICB9LFxuICAgICAgYWR2YW5jZVNlYXNvbjogKCkgPT4ge1xuICAgICAgICB0aGlzLmhhbmRsZUFkdmFuY2VTZWFzb24oKTtcbiAgICAgIH0sXG4gICAgICBvcGVuSW5zcGVjdG9yOiAoaWQ6IEludGVyYWN0YWJsZUlkIHwgbnVsbCkgPT4ge1xuICAgICAgICB0aGlzLmh1ZC5zZXRJbnNwZWN0b3IoaWQpO1xuICAgICAgfSxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jV2luZG93SGFuZGxlKCk6IHZvaWQge1xuICAgIGlmICghd2luZG93LmdhbWUpIHJldHVybjtcbiAgICBjb25zdCBzdCA9IHdpbmRvdy5nYW1lLnN0YXRlO1xuICAgIHN0LnNjcmVlbiA9IHRoaXMubWFub3JTdGF0ZS5zY3JlZW47XG4gICAgc3Quc2NvcmUgPSB0aGlzLm1hbm9yU3RhdGUuc2NvcmU7XG4gICAgc3QubGl2ZXMgPSBNYXRoLm1heCgwLCAyIC0gdGhpcy5tYW5vclN0YXRlLmxvcmRTdHJpa2VzKTtcbiAgICBzdC55ZWFyID0gdGhpcy5tYW5vclN0YXRlLnllYXI7XG4gICAgc3Quc2Vhc29uID0gdGhpcy5tYW5vclN0YXRlLnNlYXNvbjtcbiAgICBzdC5ncmFpbiA9IHRoaXMubWFub3JTdGF0ZS5ncmFpbjtcbiAgICBzdC5zZXJmcyA9IHRoaXMubWFub3JTdGF0ZS5zZXJmcztcbiAgICBzdC5sb3lhbHR5ID0gdGhpcy5tYW5vclN0YXRlLmxveWFsdHk7XG4gICAgc3QubWlsbENvbmRpdGlvbiA9IHRoaXMubWFub3JTdGF0ZS5taWxsQ29uZGl0aW9uO1xuICAgIHN0LnBsYXllci54ID0gTWF0aC5yb3VuZCh0aGlzLmJhaWxpZmYueCk7XG4gICAgc3QucGxheWVyLnkgPSBNYXRoLnJvdW5kKHRoaXMuYmFpbGlmZi55KTtcbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbyB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID0gJ3N0ZXAnIHwgJ3RhbGx5JyB8ICdoYXJ2ZXN0JyB8ICdtaWxsJyB8ICdmZWFzdCcgfCAnd2ludGVyJyB8ICd3YXJuJyB8ICd1aSc7XG5cbmNvbnN0IGF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICBiZ21Wb2x1bWU6IDAuMzQsXG4gIHNmeFZvbHVtZTogMC42MixcbiAgbXV0ZVN0b3JhZ2VLZXk6ICdmYWxsb3dfZmVhbHR5X211dGVkJyxcbiAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbn0pO1xuXG5sZXQgbG9hZGVkUHJvbWlzZTogUHJvbWlzZTx2b2lkPiB8IG51bGwgPSBudWxsO1xubGV0IGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuZXhwb3J0IGZ1bmN0aW9uIHByZWxvYWRBdWRpb1RyYWNrcygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKCFsb2FkZWRQcm9taXNlKSB7XG4gICAgbG9hZGVkUHJvbWlzZSA9IGF1ZGlvXG4gICAgICAubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9tYW5vcl90aGVtZS5tcDMnLFxuICAgICAgICBzdGVwOiAnYXNzZXRzL2F1ZGlvL3NmeF9zdGVwLndhdicsXG4gICAgICAgIHRhbGx5OiAnYXNzZXRzL2F1ZGlvL3NmeF90YWxseS53YXYnLFxuICAgICAgICBoYXJ2ZXN0OiAnYXNzZXRzL2F1ZGlvL3NmeF9oYXJ2ZXN0LndhdicsXG4gICAgICAgIG1pbGw6ICdhc3NldHMvYXVkaW8vc2Z4X21pbGwud2F2JyxcbiAgICAgICAgZmVhc3Q6ICdhc3NldHMvYXVkaW8vc2Z4X2ZlYXN0LndhdicsXG4gICAgICAgIHdpbnRlcjogJ2Fzc2V0cy9hdWRpby9zZnhfd2ludGVyLndhdicsXG4gICAgICAgIHdhcm46ICdhc3NldHMvYXVkaW8vc2Z4X3dhcm4ud2F2JyxcbiAgICAgICAgdWk6ICdhc3NldHMvYXVkaW8vc2Z4X3VpLndhdicsXG4gICAgICB9KVxuICAgICAgLnRoZW4oKCkgPT4gdW5kZWZpbmVkKVxuICAgICAgLmNhdGNoKCgpID0+IHVuZGVmaW5lZCk7XG4gIH1cbiAgcmV0dXJuIGxvYWRlZFByb21pc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgYXVkaW8udW5sb2NrKCk7XG4gIHZvaWQgcHJlbG9hZEF1ZGlvVHJhY2tzKCkudGhlbigoKSA9PiB7XG4gICAgaWYgKCFiZ21TdGFydGVkKSB7XG4gICAgICBiZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIGF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcGxheVNmeChuYW1lOiBTZnhOYW1lLCBvcHRzPzogeyB2b2x1bWU/OiBudW1iZXI7IHJhdGU/OiBudW1iZXI7IGppdHRlcj86IG51bWJlciB9KTogdm9pZCB7XG4gIGF1ZGlvLnBsYXlTZngobmFtZSwge1xuICAgIHZvbHVtZTogb3B0cz8udm9sdW1lID8/IDAuNjUsXG4gICAgcmF0ZTogb3B0cz8ucmF0ZSA/PyAxLFxuICAgIGppdHRlcjogb3B0cz8uaml0dGVyID8/IDAuMDUsXG4gIH0pO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdG9nZ2xlQXVkaW9NdXRlKCk6IGJvb2xlYW4ge1xuICByZXR1cm4gYXVkaW8udG9nZ2xlTXV0ZSgpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNBdWRpb011dGVkKCk6IGJvb2xlYW4ge1xuICByZXR1cm4gYXVkaW8uaXNNdXRlZCgpO1xufVxuIiwgImltcG9ydCB0eXBlIHtcbiAgQ2hyb25pY2xlRW50cnksXG4gIENyb3BTcGVjLFxuICBDcm9wVHlwZSxcbiAgRmllbGRTdGF0ZSxcbiAgTGFib3JUaWVyLFxuICBNYW5vclN0YXRlLFxuICBNaWxsRmVlVGllcixcbiAgU2Vhc29uLFxuICBTZWFzb25FdmVudFN1bW1hcnksXG4gIFdpbnRlclJhdGlvbkNob2ljZSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBTRUFTT05TX09SREVSOiBTZWFzb25bXSA9IFsnc3ByaW5nJywgJ3N1bW1lcicsICdhdXR1bW4nLCAnd2ludGVyJ107XG5cbmV4cG9ydCBjb25zdCBTRUFTT05fTEFCRUxTOiBSZWNvcmQ8U2Vhc29uLCBzdHJpbmc+ID0ge1xuICBzcHJpbmc6ICdTcHJpbmcnLFxuICBzdW1tZXI6ICdTdW1tZXInLFxuICBhdXR1bW46ICdBdXR1bW4nLFxuICB3aW50ZXI6ICdXaW50ZXInLFxufTtcblxuZXhwb3J0IGNvbnN0IFNFQVNPTl9DT0xPUlM6IFJlY29yZDxTZWFzb24sIHN0cmluZz4gPSB7XG4gIHNwcmluZzogJyM1ZWE4NGYnLFxuICBzdW1tZXI6ICcjZTBhOTM4JyxcbiAgYXV0dW1uOiAnI2M0NWIyOCcsXG4gIHdpbnRlcjogJyM3ZmIzZDUnLFxufTtcblxuZXhwb3J0IGNvbnN0IENST1BfU1BFQ1M6IFJlY29yZDxDcm9wVHlwZSwgQ3JvcFNwZWM+ID0ge1xuICB3aGVhdDoge1xuICAgIGlkOiAnd2hlYXQnLFxuICAgIGxhYmVsOiAnV2ludGVyIFdoZWF0JyxcbiAgICBzaG9ydExhYmVsOiAnV2hlYXQnLFxuICAgIGJhc2VZaWVsZDogNDYsXG4gICAgbml0cm9nZW5EZWx0YTogLTMwLFxuICAgIHN1bW1hcnk6ICdIaWdoIGdyYWluIHlpZWxkICh+NDYgYnUpLCBkcmFpbnMgLTMwJSBzb2lsIG5pdHJvZ2VuLicsXG4gIH0sXG4gIG9hdHM6IHtcbiAgICBpZDogJ29hdHMnLFxuICAgIGxhYmVsOiAnU3ByaW5nIE9hdHMgJiBMZWd1bWVzJyxcbiAgICBzaG9ydExhYmVsOiAnT2F0cy9MZWd1bWVzJyxcbiAgICBiYXNlWWllbGQ6IDI4LFxuICAgIG5pdHJvZ2VuRGVsdGE6IDEwLFxuICAgIHN1bW1hcnk6ICdTdGVhZHkgZ3JhaW4gKH4yOCBidSksIGxlZ3VtZXMgcmVzdG9yZSArMTAlIG5pdHJvZ2VuLicsXG4gIH0sXG4gIGZhbGxvdzoge1xuICAgIGlkOiAnZmFsbG93JyxcbiAgICBsYWJlbDogJ0ZhbGxvdyBQYXN0dXJlJyxcbiAgICBzaG9ydExhYmVsOiAnRmFsbG93JyxcbiAgICBiYXNlWWllbGQ6IDAsXG4gICAgbml0cm9nZW5EZWx0YTogMzgsXG4gICAgc3VtbWFyeTogJ1Jlc3RlZCBncmF6aW5nIHBhc3R1cmU6IHJlc3RvcmVzICszOCUgbml0cm9nZW4gJiByZXNldHMgZmF0aWd1ZS4nLFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IE1JTExfRkVFX1NQRUNTOiBSZWNvcmQ8TWlsbEZlZVRpZXIsIHsgbGFiZWw6IHN0cmluZzsgcmF0ZVRleHQ6IHN0cmluZzsgYm9udXNHcmFpbjogbnVtYmVyOyBsb3lhbHR5UGVyU2Vhc29uOiBudW1iZXIgfT4gPSB7XG4gIGxvdzogeyBsYWJlbDogJ0xvdycsIHJhdGVUZXh0OiAnNSUgdG9sbCcsIGJvbnVzR3JhaW46IDQsIGxveWFsdHlQZXJTZWFzb246IDQgfSxcbiAgbWVkaXVtOiB7IGxhYmVsOiAnRmFpcicsIHJhdGVUZXh0OiAnMTUlIHRvbGwnLCBib251c0dyYWluOiAxMiwgbG95YWx0eVBlclNlYXNvbjogLTIgfSxcbiAgaGlnaDogeyBsYWJlbDogJ1N0ZWVwJywgcmF0ZVRleHQ6ICczMCUgdG9sbCcsIGJvbnVzR3JhaW46IDIyLCBsb3lhbHR5UGVyU2Vhc29uOiAtMTAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBMQUJPUl9TUEVDUzogUmVjb3JkPExhYm9yVGllciwgeyBsYWJlbDogc3RyaW5nOyBtdWx0OiBudW1iZXI7IGxveWFsdHlQZXJTZWFzb246IG51bWJlciB9PiA9IHtcbiAgMjogeyBsYWJlbDogJzIgZGF5cy93aycsIG11bHQ6IDAuODgsIGxveWFsdHlQZXJTZWFzb246IDQgfSxcbiAgMzogeyBsYWJlbDogJzMgZGF5cy93aycsIG11bHQ6IDEuMDUsIGxveWFsdHlQZXJTZWFzb246IC0yIH0sXG4gIDQ6IHsgbGFiZWw6ICc0IGRheXMvd2snLCBtdWx0OiAxLjIyLCBsb3lhbHR5UGVyU2Vhc29uOiAtOSB9LFxufTtcblxuZXhwb3J0IGNvbnN0IFJFUEFJUl9DT1NUX0dSQUlOID0gMTI7XG5leHBvcnQgY29uc3QgUkVQQUlSX0dBSU4gPSA0MDtcbmV4cG9ydCBjb25zdCBGRUFTVF9DT1NUX0dSQUlOID0gMjA7XG5leHBvcnQgY29uc3QgRkVBU1RfTE9ZQUxUWV9HQUlOID0gMTg7XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRMb3JkUXVvdGFGb3JZZWFyKHllYXI6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiA0NSArIHllYXIgKiA1OyAvLyBZZWFyIDE6IDUwLCBZZWFyIDI6IDU1LCBZZWFyIDM6IDYwLCBZZWFyIDQ6IDY1LCBZZWFyIDU6IDcwXG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsU3RhdGUoKTogTWFub3JTdGF0ZSB7XG4gIHJldHVybiB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHllYXI6IDEsXG4gICAgdGFyZ2V0WWVhcnM6IDUsXG4gICAgZW5kbGVzc01vZGU6IGZhbHNlLFxuICAgIHNlYXNvbjogJ3NwcmluZycsXG4gICAgZ3JhaW46IDY1LFxuICAgIHNlcmZzOiAxMixcbiAgICBtYXhTZXJmczogMTYsXG4gICAgbG95YWx0eTogNzYsXG4gICAgbWlsbENvbmRpdGlvbjogOTAsXG4gICAgbWlsbEZlZTogJ21lZGl1bScsXG4gICAgbGFib3JEYXlzOiAzLFxuICAgIGxvcmRRdW90YTogZ2V0TG9yZFF1b3RhRm9yWWVhcigxKSxcbiAgICBsb3JkU3RyaWtlczogMCxcbiAgICBzY29yZTogMCxcbiAgICBmZWFzdEhlbGRUaGlzQXV0dW1uOiBmYWxzZSxcbiAgICB3aW50ZXJSYXRpb25zQWxsb2NhdGVkOiBmYWxzZSxcbiAgICB3aW50ZXJDaG9pY2U6IG51bGwsXG4gICAgZmllbGRzOiBbXG4gICAgICB7IGlkOiAnZmllbGRfbm9ydGgnLCBuYW1lOiAnTm9ydGggRmllbGQnLCBjcm9wOiAnd2hlYXQnLCBuaXRyb2dlbjogODUsIGNvbnNlY3V0aXZlQ3JvcHM6IDAsIGxhc3RZaWVsZDogMCB9LFxuICAgICAgeyBpZDogJ2ZpZWxkX3dlc3QnLCBuYW1lOiAnV2VzdCBGaWVsZCcsIGNyb3A6ICdvYXRzJywgbml0cm9nZW46IDcwLCBjb25zZWN1dGl2ZUNyb3BzOiAxLCBsYXN0WWllbGQ6IDAgfSxcbiAgICAgIHsgaWQ6ICdmaWVsZF9zb3V0aCcsIG5hbWU6ICdTb3V0aCBGaWVsZCcsIGNyb3A6ICdmYWxsb3cnLCBuaXRyb2dlbjogNDgsIGNvbnNlY3V0aXZlQ3JvcHM6IDIsIGxhc3RZaWVsZDogMCB9LFxuICAgIF0sXG4gICAgY2hyb25pY2xlOiBbXG4gICAgICB7XG4gICAgICAgIHllYXI6IDEsXG4gICAgICAgIHNlYXNvbjogJ3NwcmluZycsXG4gICAgICAgIHRleHQ6ICdZb3UgdGFrZSB1cCB0aGUgd29vZGVuIHRhbGx5IHN0aWNrIGFzIEJhaWxpZmYgb2YgT2FraGF2ZW4gTWFub3IuIEFzc2lnbiBjcm9wcyBhY3Jvc3MgdGhlIHRocmVlIGZpZWxkcyBiZWZvcmUgU3VtbWVyLicsXG4gICAgICAgIHRvbmU6ICdpbmZvJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBsYXN0U3VtbWFyeTogbnVsbCxcbiAgICBnYW1lT3ZlclJlYXNvbjogJycsXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0ZpZWxkRXhoYXVzdGVkKGZpZWxkOiBGaWVsZFN0YXRlKTogYm9vbGVhbiB7XG4gIGlmIChmaWVsZC5jcm9wID09PSAnZmFsbG93JykgcmV0dXJuIGZhbHNlO1xuICByZXR1cm4gZmllbGQubml0cm9nZW4gPCA0MCB8fCBmaWVsZC5jb25zZWN1dGl2ZUNyb3BzID49IDI7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRDb25zZWN1dGl2ZVBlbmFsdHkoY29uc2VjdXRpdmVDcm9wczogbnVtYmVyKTogbnVtYmVyIHtcbiAgaWYgKGNvbnNlY3V0aXZlQ3JvcHMgPD0gMSkgcmV0dXJuIDEuMDtcbiAgaWYgKGNvbnNlY3V0aXZlQ3JvcHMgPT09IDIpIHJldHVybiAwLjcyO1xuICBpZiAoY29uc2VjdXRpdmVDcm9wcyA9PT0gMykgcmV0dXJuIDAuNDU7XG4gIHJldHVybiAwLjI1O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0UHJvamVjdGVkRmllbGRZaWVsZChzdGF0ZTogTWFub3JTdGF0ZSwgZmllbGQ6IEZpZWxkU3RhdGUpOiBudW1iZXIge1xuICBjb25zdCBzcGVjID0gQ1JPUF9TUEVDU1tmaWVsZC5jcm9wXTtcbiAgaWYgKHNwZWMuYmFzZVlpZWxkID09PSAwKSByZXR1cm4gMDtcblxuICBjb25zdCBuaXRyb2dlbkZhY3RvciA9IE1hdGgubWF4KDAuMjUsIE1hdGgubWluKDEuMSwgMC4yNSArIChmaWVsZC5uaXRyb2dlbiAvIDEwMCkgKiAwLjg1KSk7XG4gIGNvbnN0IGZhdGlndWVGYWN0b3IgPSBnZXRDb25zZWN1dGl2ZVBlbmFsdHkoZmllbGQuY29uc2VjdXRpdmVDcm9wcyk7XG4gIGNvbnN0IGxhYm9yRmFjdG9yID0gTEFCT1JfU1BFQ1Nbc3RhdGUubGFib3JEYXlzXS5tdWx0ICogTWF0aC5taW4oMS4xNSwgTWF0aC5tYXgoMC4zNSwgc3RhdGUuc2VyZnMgLyAxMSkpO1xuICBjb25zdCBtaWxsRmFjdG9yID0gMC41NSArIChzdGF0ZS5taWxsQ29uZGl0aW9uIC8gMTAwKSAqIDAuNDU7XG5cbiAgcmV0dXJuIE1hdGgubWF4KDQsIE1hdGgucm91bmQoc3BlYy5iYXNlWWllbGQgKiBuaXRyb2dlbkZhY3RvciAqIGZhdGlndWVGYWN0b3IgKiBsYWJvckZhY3RvciAqIG1pbGxGYWN0b3IpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFByb2plY3RlZFRvdGFsSGFydmVzdChzdGF0ZTogTWFub3JTdGF0ZSk6IG51bWJlciB7XG4gIGNvbnN0IGZpZWxkU3VtID0gc3RhdGUuZmllbGRzLnJlZHVjZSgoYWNjLCBmKSA9PiBhY2MgKyBnZXRQcm9qZWN0ZWRGaWVsZFlpZWxkKHN0YXRlLCBmKSwgMCk7XG4gIGNvbnN0IGZlZUJvbnVzID0gTUlMTF9GRUVfU1BFQ1Nbc3RhdGUubWlsbEZlZV0uYm9udXNHcmFpbjtcbiAgcmV0dXJuIGZpZWxkU3VtICsgZmVlQm9udXM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRXaW50ZXJSYXRpb25Db3N0KHN0YXRlOiBNYW5vclN0YXRlLCBjaG9pY2U6IFdpbnRlclJhdGlvbkNob2ljZSk6IG51bWJlciB7XG4gIGlmIChjaG9pY2UgPT09ICdmdWxsJykgcmV0dXJuIHN0YXRlLnNlcmZzICogMjtcbiAgaWYgKGNob2ljZSA9PT0gJ2hhbGYnKSByZXR1cm4gc3RhdGUuc2VyZnM7XG4gIHJldHVybiAwO1xufVxuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgdikpO1xufVxuXG5mdW5jdGlvbiBwdXNoQ2hyb25pY2xlKHN0YXRlOiBNYW5vclN0YXRlLCB0ZXh0OiBzdHJpbmcsIHRvbmU6IENocm9uaWNsZUVudHJ5Wyd0b25lJ10pOiB2b2lkIHtcbiAgc3RhdGUuY2hyb25pY2xlLnVuc2hpZnQoe1xuICAgIHllYXI6IHN0YXRlLnllYXIsXG4gICAgc2Vhc29uOiBzdGF0ZS5zZWFzb24sXG4gICAgdGV4dCxcbiAgICB0b25lLFxuICB9KTtcbiAgaWYgKHN0YXRlLmNocm9uaWNsZS5sZW5ndGggPiAzNikge1xuICAgIHN0YXRlLmNocm9uaWNsZS5sZW5ndGggPSAzNjtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYXNzaWduRmllbGRDcm9wKHN0YXRlOiBNYW5vclN0YXRlLCBmaWVsZElkOiBGaWVsZFN0YXRlWydpZCddLCBjcm9wOiBDcm9wVHlwZSk6IGJvb2xlYW4ge1xuICBjb25zdCBmaWVsZCA9IHN0YXRlLmZpZWxkcy5maW5kKChmKSA9PiBmLmlkID09PSBmaWVsZElkKTtcbiAgaWYgKCFmaWVsZCkgcmV0dXJuIGZhbHNlO1xuICBpZiAoc3RhdGUuc2Vhc29uICE9PSAnc3ByaW5nJykgcmV0dXJuIGZhbHNlO1xuICBmaWVsZC5jcm9wID0gY3JvcDtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRNaWxsRmVlKHN0YXRlOiBNYW5vclN0YXRlLCB0aWVyOiBNaWxsRmVlVGllcik6IHZvaWQge1xuICBzdGF0ZS5taWxsRmVlID0gdGllcjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldExhYm9yRGF5cyhzdGF0ZTogTWFub3JTdGF0ZSwgZGF5czogTGFib3JUaWVyKTogdm9pZCB7XG4gIHN0YXRlLmxhYm9yRGF5cyA9IGRheXM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZXBhaXJXYXRlcm1pbGwoc3RhdGU6IE1hbm9yU3RhdGUpOiB7IG9rOiBib29sZWFuOyBtZXNzYWdlOiBzdHJpbmcgfSB7XG4gIGlmIChzdGF0ZS5taWxsQ29uZGl0aW9uID49IDEwMCkge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ1RoZSB3YXRlcm1pbGwgd2hlZWwgaXMgYWxyZWFkeSBpbiBmaW5lIHJlcGFpci4nIH07XG4gIH1cbiAgaWYgKHN0YXRlLmdyYWluIDwgUkVQQUlSX0NPU1RfR1JBSU4pIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7UkVQQUlSX0NPU1RfR1JBSU59IGJ1IG9mIGdyYWluIHRvIGZ1bmQgdGltYmVyICYgbWlsbHN0b25lIHJlcGFpcnMuYCB9O1xuICB9XG4gIHN0YXRlLmdyYWluIC09IFJFUEFJUl9DT1NUX0dSQUlOO1xuICBzdGF0ZS5taWxsQ29uZGl0aW9uID0gY2xhbXAoc3RhdGUubWlsbENvbmRpdGlvbiArIFJFUEFJUl9HQUlOLCAwLCAxMDApO1xuICBwdXNoQ2hyb25pY2xlKHN0YXRlLCBgUmVwYWlyZWQgdGhlIHN0b25lIHdhdGVybWlsbCAoJHtzdGF0ZS5taWxsQ29uZGl0aW9ufSUgY29uZGl0aW9uKSBmb3IgJHtSRVBBSVJfQ09TVF9HUkFJTn0gYnUgZ3JhaW4uYCwgJ2dvb2QnKTtcbiAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBXYXRlcm1pbGwgcmVwYWlyZWQgdG8gJHtzdGF0ZS5taWxsQ29uZGl0aW9ufSUhYCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaG9zdEhhcnZlc3RCYW5xdWV0KHN0YXRlOiBNYW5vclN0YXRlKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICBpZiAoc3RhdGUuc2Vhc29uICE9PSAnYXV0dW1uJykge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0hhcnZlc3QgQmFucXVldHMgYXJlIGhlbGQgaW4gQXV0dW1uIGFmdGVyIHRoZSBmaWVsZHMgYXJlIHJlYXBlZC4nIH07XG4gIH1cbiAgaWYgKHN0YXRlLmZlYXN0SGVsZFRoaXNBdXR1bW4pIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6ICdBIEhhcnZlc3QgQmFucXVldCBoYXMgYWxyZWFkeSBiZWVuIGNlbGVicmF0ZWQgdGhpcyBBdXR1bW4uJyB9O1xuICB9XG4gIGlmIChzdGF0ZS5ncmFpbiA8IEZFQVNUX0NPU1RfR1JBSU4pIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIG1lc3NhZ2U6IGBOZWVkICR7RkVBU1RfQ09TVF9HUkFJTn0gYnUgb2Ygc3VycGx1cyBncmFpbiBmb3IgYSBIYXJ2ZXN0IEJhbnF1ZXQuYCB9O1xuICB9XG4gIHN0YXRlLmdyYWluIC09IEZFQVNUX0NPU1RfR1JBSU47XG4gIHN0YXRlLmxveWFsdHkgPSBjbGFtcChzdGF0ZS5sb3lhbHR5ICsgRkVBU1RfTE9ZQUxUWV9HQUlOLCAwLCAxMDApO1xuICBzdGF0ZS5mZWFzdEhlbGRUaGlzQXV0dW1uID0gdHJ1ZTtcbiAgc3RhdGUuc2NvcmUgKz0gMTIwO1xuICBwdXNoQ2hyb25pY2xlKHN0YXRlLCBgSG9zdGVkIGEgam95ZnVsIEhhcnZlc3QgQmFucXVldCEgU2VyZiBsb3lhbHR5IHJvc2UgdG8gJHtzdGF0ZS5sb3lhbHR5fSUuYCwgJ2dvb2QnKTtcbiAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBIYXJ2ZXN0IEJhbnF1ZXQgaGVsZCEgTG95YWx0eSArJHtGRUFTVF9MT1lBTFRZX0dBSU59JS5gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhbGxvY2F0ZVdpbnRlclJhdGlvbnMoc3RhdGU6IE1hbm9yU3RhdGUsIGNob2ljZTogV2ludGVyUmF0aW9uQ2hvaWNlKTogeyBvazogYm9vbGVhbjsgbWVzc2FnZTogc3RyaW5nIH0ge1xuICBpZiAoc3RhdGUuc2Vhc29uICE9PSAnd2ludGVyJykge1xuICAgIHJldHVybiB7IG9rOiBmYWxzZSwgbWVzc2FnZTogJ0VtZXJnZW5jeSBncmFuYXJ5IHJlc2VydmVzIGFyZSBhbGxvY2F0ZWQgZHVyaW5nIFdpbnRlciBibGl6emFyZHMuJyB9O1xuICB9XG4gIGNvbnN0IGNvc3QgPSBnZXRXaW50ZXJSYXRpb25Db3N0KHN0YXRlLCBjaG9pY2UpO1xuICBpZiAoc3RhdGUuZ3JhaW4gPCBjb3N0KSB7XG4gICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBtZXNzYWdlOiBgTm90IGVub3VnaCBncmFpbiBpbiB0aGUgZ3JhbmFyeSAobmVlZCAke2Nvc3R9IGJ1KS5gIH07XG4gIH1cbiAgc3RhdGUuZ3JhaW4gLT0gY29zdDtcbiAgc3RhdGUud2ludGVyUmF0aW9uc0FsbG9jYXRlZCA9IHRydWU7XG4gIHN0YXRlLndpbnRlckNob2ljZSA9IGNob2ljZTtcblxuICBpZiAoY2hvaWNlID09PSAnZnVsbCcpIHtcbiAgICBzdGF0ZS5sb3lhbHR5ID0gY2xhbXAoc3RhdGUubG95YWx0eSArIDgsIDAsIDEwMCk7XG4gICAgcHVzaENocm9uaWNsZShzdGF0ZSwgYERpc3RyaWJ1dGVkIGZ1bGwgd2ludGVyIGdyYW5hcnkgcmF0aW9ucyAoJHtjb3N0fSBidSkuIENvdHRhZ2VzIHN0YXllZCB3YXJtIGFuZCBsb3lhbC5gLCAnZ29vZCcpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBgRnVsbCB3aW50ZXIgcmF0aW9ucyBkaXN0cmlidXRlZCAoJHtjb3N0fSBidSkuIExveWFsdHkgKzglIWAgfTtcbiAgfVxuICBpZiAoY2hvaWNlID09PSAnaGFsZicpIHtcbiAgICBzdGF0ZS5sb3lhbHR5ID0gY2xhbXAoc3RhdGUubG95YWx0eSAtIDksIDAsIDEwMCk7XG4gICAgcHVzaENocm9uaWNsZShzdGF0ZSwgYElzc3VlZCBoYWxmIHdpbnRlciByYXRpb25zICgke2Nvc3R9IGJ1KS4gU2VyZnMgc2hpdmVyZWQgdGhyb3VnaCB0aGUgZnJvc3QgKC05JSBsb3lhbHR5KS5gLCAnd2FybicpO1xuICAgIHJldHVybiB7IG9rOiB0cnVlLCBtZXNzYWdlOiBgSGFsZiByYXRpb25zIGlzc3VlZCAoJHtjb3N0fSBidSkuIExveWFsdHkgLTklLmAgfTtcbiAgfVxuICBzdGF0ZS5sb3lhbHR5ID0gY2xhbXAoc3RhdGUubG95YWx0eSAtIDI0LCAwLCAxMDApO1xuICBwdXNoQ2hyb25pY2xlKHN0YXRlLCBgV2l0aGhlbGQgd2ludGVyIGdyYW5hcnkgcmVzZXJ2ZXMhIEh1bmdyeSBzZXJmcyByZXNlbnQgdGhlIG1hbm9yICgtMjQlIGxveWFsdHkpLmAsICdiYWQnKTtcbiAgcmV0dXJuIHsgb2s6IHRydWUsIG1lc3NhZ2U6IGBHcmFuYXJ5IHdpdGhoZWxkISBMb3lhbHR5IC0yNCUuYCB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYWR2YW5jZVNlYXNvbihzdGF0ZTogTWFub3JTdGF0ZSk6IFNlYXNvbkV2ZW50U3VtbWFyeSB7XG4gIGNvbnN0IGRldGFpbHM6IHN0cmluZ1tdID0gW107XG4gIGxldCBoYXJ2ZXN0VG90YWwgPSAwO1xuICBsZXQgcXVvdGFQYWlkID0gdHJ1ZTtcbiAgbGV0IHNlcmZzRmxlZCA9IDA7XG4gIGxldCB0b25lOiBTZWFzb25FdmVudFN1bW1hcnlbJ3RvbmUnXSA9ICdpbmZvJztcbiAgbGV0IGhlYWRsaW5lID0gJyc7XG5cbiAgY29uc3QgY3VycmVudFNlYXNvbiA9IHN0YXRlLnNlYXNvbjtcblxuICAvLyBMb3lhbHR5IGRyaWZ0IGZyb20gZmVlcyAmIGxhYm9yXG4gIGNvbnN0IGZlZUxveWFsdHkgPSBNSUxMX0ZFRV9TUEVDU1tzdGF0ZS5taWxsRmVlXS5sb3lhbHR5UGVyU2Vhc29uO1xuICBjb25zdCBsYWJvckxveWFsdHkgPSBMQUJPUl9TUEVDU1tzdGF0ZS5sYWJvckRheXNdLmxveWFsdHlQZXJTZWFzb247XG4gIGNvbnN0IGhhc0ZhbGxvdyA9IHN0YXRlLmZpZWxkcy5zb21lKChmKSA9PiBmLmNyb3AgPT09ICdmYWxsb3cnKTtcbiAgY29uc3QgZ3JhemluZ0JvbnVzID0gaGFzRmFsbG93ID8gMiA6IC0yO1xuICBjb25zdCB0b3RhbExveWFsdHlEZWx0YSA9IGZlZUxveWFsdHkgKyBsYWJvckxveWFsdHkgKyBncmF6aW5nQm9udXM7XG5cbiAgaWYgKGN1cnJlbnRTZWFzb24gPT09ICdzcHJpbmcnKSB7XG4gICAgLy8gU3ByaW5nIC0+IFN1bW1lcjogbG9jayBwbGFudGluZywgdXBkYXRlIGNvbnNlY3V0aXZlIGNyb3AgY291bnRlcnNcbiAgICBzdGF0ZS5sb3lhbHR5ID0gY2xhbXAoc3RhdGUubG95YWx0eSArIHRvdGFsTG95YWx0eURlbHRhLCAwLCAxMDApO1xuICAgIGZvciAoY29uc3QgZiBvZiBzdGF0ZS5maWVsZHMpIHtcbiAgICAgIGlmIChmLmNyb3AgPT09ICdmYWxsb3cnKSB7XG4gICAgICAgIGYuY29uc2VjdXRpdmVDcm9wcyA9IDA7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBmLmNvbnNlY3V0aXZlQ3JvcHMgKz0gMTtcbiAgICAgIH1cbiAgICB9XG4gICAgc3RhdGUuc2Vhc29uID0gJ3N1bW1lcic7XG4gICAgaGVhZGxpbmUgPSBgU3VtbWVyIGFycml2ZXMgaW4gWWVhciAke3N0YXRlLnllYXJ9YDtcbiAgICBkZXRhaWxzLnB1c2goYENyb3BzIHNwcm91dCBhY3Jvc3MgTm9ydGgsIFdlc3QsIGFuZCBTb3V0aCBGaWVsZHMuYCk7XG4gICAgaWYgKCFoYXNGYWxsb3cpIHtcbiAgICAgIGRldGFpbHMucHVzaChgV2FybmluZzogTm8gZmllbGQgd2FzIGxlZnQgRmFsbG93IFx1MjAxNCBzb2lsIGZhdGlndWUgd2lsbCBodXJ0IHlpZWxkcyFgKTtcbiAgICAgIHRvbmUgPSAnd2Fybic7XG4gICAgfSBlbHNlIHtcbiAgICAgIGRldGFpbHMucHVzaChgTGl2ZXN0b2NrIGdyYXplIHRoZSBGYWxsb3cgUGFzdHVyZSwgcmVzdG9yaW5nIHNvaWwgZmVydGlsaXR5LmApO1xuICAgIH1cbiAgICBpZiAodG90YWxMb3lhbHR5RGVsdGEgIT09IDApIHtcbiAgICAgIGRldGFpbHMucHVzaChgRmV1ZGFsIGR1ZXMgJiBsYWJvciBzaGlmdGVkIFNlcmYgTG95YWx0eSBieSAke3RvdGFsTG95YWx0eURlbHRhID4gMCA/ICcrJyA6ICcnfSR7dG90YWxMb3lhbHR5RGVsdGF9JS5gKTtcbiAgICB9XG4gICAgcHVzaENocm9uaWNsZShzdGF0ZSwgZGV0YWlscy5qb2luKCcgJyksIHRvbmUpO1xuICB9IGVsc2UgaWYgKGN1cnJlbnRTZWFzb24gPT09ICdzdW1tZXInKSB7XG4gICAgLy8gU3VtbWVyIC0+IEF1dHVtbjogSGFydmVzdCFcbiAgICBzdGF0ZS5sb3lhbHR5ID0gY2xhbXAoc3RhdGUubG95YWx0eSArIHRvdGFsTG95YWx0eURlbHRhLCAwLCAxMDApO1xuICAgIHN0YXRlLmZlYXN0SGVsZFRoaXNBdXR1bW4gPSBmYWxzZTtcblxuICAgIGZvciAoY29uc3QgZiBvZiBzdGF0ZS5maWVsZHMpIHtcbiAgICAgIGNvbnN0IHkgPSBnZXRQcm9qZWN0ZWRGaWVsZFlpZWxkKHN0YXRlLCBmKTtcbiAgICAgIGYubGFzdFlpZWxkID0geTtcbiAgICAgIGhhcnZlc3RUb3RhbCArPSB5O1xuICAgICAgLy8gQXBwbHkgc29pbCBuaXRyb2dlbiBjaGFuZ2VcbiAgICAgIGNvbnN0IGRlbHRhID0gQ1JPUF9TUEVDU1tmLmNyb3BdLm5pdHJvZ2VuRGVsdGE7XG4gICAgICBmLm5pdHJvZ2VuID0gY2xhbXAoZi5uaXRyb2dlbiArIGRlbHRhLCA1LCAxMDApO1xuICAgIH1cblxuICAgIGNvbnN0IG1pbGxUb2xsID0gTUlMTF9GRUVfU1BFQ1Nbc3RhdGUubWlsbEZlZV0uYm9udXNHcmFpbjtcbiAgICBoYXJ2ZXN0VG90YWwgKz0gbWlsbFRvbGw7XG4gICAgc3RhdGUuZ3JhaW4gKz0gaGFydmVzdFRvdGFsO1xuICAgIHN0YXRlLm1pbGxDb25kaXRpb24gPSBjbGFtcChzdGF0ZS5taWxsQ29uZGl0aW9uIC0gMTYsIDE1LCAxMDApO1xuXG4gICAgLy8gUGF5IExvcmQncyBhbm51YWwgZmV1ZGFsIGdyYWluIHF1b3RhXG4gICAgaWYgKHN0YXRlLmdyYWluID49IHN0YXRlLmxvcmRRdW90YSkge1xuICAgICAgc3RhdGUuZ3JhaW4gLT0gc3RhdGUubG9yZFF1b3RhO1xuICAgICAgcXVvdGFQYWlkID0gdHJ1ZTtcbiAgICAgIHN0YXRlLnNjb3JlICs9IDE4MCArIE1hdGgucm91bmQoaGFydmVzdFRvdGFsICogMikgKyBzdGF0ZS5sb3lhbHR5O1xuICAgICAgZGV0YWlscy5wdXNoKGBSZWFwZWQgJHtoYXJ2ZXN0VG90YWx9IGJ1IChpbmNsLiAke21pbGxUb2xsfSBidSBtaWxsIHRvbGwpLmApO1xuICAgICAgZGV0YWlscy5wdXNoKGBEZWxpdmVyZWQgdGhlIExvcmQncyAke3N0YXRlLmxvcmRRdW90YX0gYnUgZmV1ZGFsIGdyYWluIHF1b3RhIGluIGZ1bGwuYCk7XG4gICAgICB0b25lID0gJ2dvb2QnO1xuICAgIH0gZWxzZSB7XG4gICAgICBxdW90YVBhaWQgPSBmYWxzZTtcbiAgICAgIHN0YXRlLmdyYWluID0gMDtcbiAgICAgIHN0YXRlLmxvcmRTdHJpa2VzICs9IDE7XG4gICAgICBkZXRhaWxzLnB1c2goYFJlYXBlZCAke2hhcnZlc3RUb3RhbH0gYnUgXHUyMDE0IHNob3J0IG9mIHRoZSBMb3JkJ3MgJHtzdGF0ZS5sb3JkUXVvdGF9IGJ1IHF1b3RhIWApO1xuICAgICAgZGV0YWlscy5wdXNoKGBUaGUgS25pZ2h0IGlzc3VlcyBhIHN0ZXJuIGZldWRhbCB3YXJuaW5nICgke3N0YXRlLmxvcmRTdHJpa2VzfS8yIHN0cmlrZXMpLmApO1xuICAgICAgdG9uZSA9ICdiYWQnO1xuICAgIH1cblxuICAgIC8vIENoZWNrIHNlcmYgZmxpZ2h0IGlmIGxveWFsdHkgaXMgdmVyeSBsb3dcbiAgICBzZXJmc0ZsZWQgPSBjaGVja0NoYXJ0ZXJUb3duRmxpZ2h0KHN0YXRlLCBkZXRhaWxzKTtcblxuICAgIHN0YXRlLnNlYXNvbiA9ICdhdXR1bW4nO1xuICAgIGhlYWRsaW5lID0gYEF1dHVtbiBIYXJ2ZXN0IFx1MjAxNCAke2hhcnZlc3RUb3RhbH0gYnUgUmVhcGVkYDtcbiAgICBwdXNoQ2hyb25pY2xlKHN0YXRlLCBkZXRhaWxzLmpvaW4oJyAnKSwgdG9uZSk7XG4gIH0gZWxzZSBpZiAoY3VycmVudFNlYXNvbiA9PT0gJ2F1dHVtbicpIHtcbiAgICAvLyBBdXR1bW4gLT4gV2ludGVyOiBCbGl6emFyZCBiZWdpbnNcbiAgICBzdGF0ZS5sb3lhbHR5ID0gY2xhbXAoc3RhdGUubG95YWx0eSArIE1hdGgucm91bmQodG90YWxMb3lhbHR5RGVsdGEgKiAwLjUpLCAwLCAxMDApO1xuICAgIHN0YXRlLndpbnRlclJhdGlvbnNBbGxvY2F0ZWQgPSBmYWxzZTtcbiAgICBzdGF0ZS53aW50ZXJDaG9pY2UgPSBudWxsO1xuICAgIHN0YXRlLm1pbGxDb25kaXRpb24gPSBjbGFtcChzdGF0ZS5taWxsQ29uZGl0aW9uIC0gOCwgMTAsIDEwMCk7XG4gICAgc2VyZnNGbGVkID0gY2hlY2tDaGFydGVyVG93bkZsaWdodChzdGF0ZSwgZGV0YWlscyk7XG5cbiAgICBzdGF0ZS5zZWFzb24gPSAnd2ludGVyJztcbiAgICBoZWFkbGluZSA9IGBXaW50ZXIgQmxpenphcmQgU3RyaWtlcyBZZWFyICR7c3RhdGUueWVhcn1gO1xuICAgIGRldGFpbHMucHVzaChgU25vdyBidXJpZXMgdGhlIGxhbmVzLiBWaXNpdCB0aGUgTWFub3IgSGFsbCB0byBhbGxvY2F0ZSBlbWVyZ2VuY3kgZ3JhbmFyeSByZXNlcnZlcyFgKTtcbiAgICB0b25lID0gc2VyZnNGbGVkID4gMCA/ICdiYWQnIDogJ3dhcm4nO1xuICAgIHB1c2hDaHJvbmljbGUoc3RhdGUsIGRldGFpbHMuam9pbignICcpLCB0b25lKTtcbiAgfSBlbHNlIHtcbiAgICAvLyBXaW50ZXIgLT4gTmV4dCBZZWFyIFNwcmluZ1xuICAgIGlmICghc3RhdGUud2ludGVyUmF0aW9uc0FsbG9jYXRlZCkge1xuICAgICAgLy8gQXV0by1yZXNvbHZlIGlmIHBsYXllciBzb21laG93IHNraXBwZWRcbiAgICAgIGNvbnN0IGhhbGZDb3N0ID0gZ2V0V2ludGVyUmF0aW9uQ29zdChzdGF0ZSwgJ2hhbGYnKTtcbiAgICAgIGlmIChzdGF0ZS5ncmFpbiA+PSBoYWxmQ29zdCkge1xuICAgICAgICBhbGxvY2F0ZVdpbnRlclJhdGlvbnMoc3RhdGUsICdoYWxmJyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhbGxvY2F0ZVdpbnRlclJhdGlvbnMoc3RhdGUsICdub25lJyk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgc2VyZnNGbGVkID0gY2hlY2tDaGFydGVyVG93bkZsaWdodChzdGF0ZSwgZGV0YWlscyk7XG5cbiAgICAvLyBIaWdoIGxveWFsdHkgYXR0cmFjdHMgYSBuZXcgcGVhc2FudCBmYW1pbHlcbiAgICBpZiAoc3RhdGUubG95YWx0eSA+PSA4MiAmJiBzdGF0ZS5zZXJmcyA8IHN0YXRlLm1heFNlcmZzICYmIHNlcmZzRmxlZCA9PT0gMCkge1xuICAgICAgc3RhdGUuc2VyZnMgKz0gMTtcbiAgICAgIGRldGFpbHMucHVzaChgV29yZCBvZiB5b3VyIGZhaXIgc3Rld2FyZHNoaXAgZHJldyArMSBuZXcgc2VyZiBob3VzZWhvbGQgdG8gdGhlIGNvdHRhZ2VzLmApO1xuICAgICAgdG9uZSA9ICdnb29kJztcbiAgICB9XG5cbiAgICBzdGF0ZS55ZWFyICs9IDE7XG4gICAgc3RhdGUuc2Vhc29uID0gJ3NwcmluZyc7XG4gICAgc3RhdGUubG9yZFF1b3RhID0gZ2V0TG9yZFF1b3RhRm9yWWVhcihzdGF0ZS55ZWFyKTtcbiAgICBzdGF0ZS53aW50ZXJSYXRpb25zQWxsb2NhdGVkID0gZmFsc2U7XG4gICAgc3RhdGUud2ludGVyQ2hvaWNlID0gbnVsbDtcbiAgICBzdGF0ZS5mZWFzdEhlbGRUaGlzQXV0dW1uID0gZmFsc2U7XG4gICAgc3RhdGUuc2NvcmUgKz0gMTAwICsgc3RhdGUuc2VyZnMgKiAxMjtcblxuICAgIGhlYWRsaW5lID0gYFNwcmluZyBEYXducyBcdTIwMTQgWWVhciAke3N0YXRlLnllYXJ9YDtcbiAgICBkZXRhaWxzLnVuc2hpZnQoYEZyb3N0IHRoYXdzIGFjcm9zcyB0aGUgZXN0YXRlLiBSb3RhdGUgeW91ciB0aHJlZSBmaWVsZHMgZm9yIFllYXIgJHtzdGF0ZS55ZWFyfSFgKTtcbiAgICBwdXNoQ2hyb25pY2xlKHN0YXRlLCBkZXRhaWxzLmpvaW4oJyAnKSwgdG9uZSk7XG4gIH1cblxuICAvLyBDaGVjayBkZWZlYXQgLyB2aWN0b3J5IGNvbmRpdGlvbnNcbiAgaWYgKHN0YXRlLmxvcmRTdHJpa2VzID49IDIpIHtcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHN0YXRlLmdhbWVPdmVyUmVhc29uID0gJ1lvdSBmYWlsZWQgdG8gbWVldCB0aGUgTG9yZFxcJ3MgZmV1ZGFsIGdyYWluIHF1b3RhIHR3aWNlLiBZb3VyIHdvb2RlbiB0YWxseSBzdGljayBhbmQgYmFpbGlmZiBvZmZpY2UgaGF2ZSBiZWVuIHJldm9rZWQuJztcbiAgfSBlbHNlIGlmIChzdGF0ZS5zZXJmcyA8PSAwKSB7XG4gICAgc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICBzdGF0ZS5nYW1lT3ZlclJlYXNvbiA9ICdFdmVyeSBzZXJmIGZsZWQgdG8gdGhlIGdyb3dpbmcgY2hhcnRlciB0b3ducy4gV2l0aG91dCBsYWJvcmVycywgdGhlIG1hbm9yIGZpZWxkcyBsaWUgYWJhbmRvbmVkLic7XG4gIH0gZWxzZSBpZiAoIXN0YXRlLmVuZGxlc3NNb2RlICYmIHN0YXRlLnllYXIgPiBzdGF0ZS50YXJnZXRZZWFycyAmJiBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgIHN0YXRlLnNjcmVlbiA9ICd2aWN0b3J5JztcbiAgICBzdGF0ZS5zY29yZSArPSBzdGF0ZS5ncmFpbiAqIDMgKyBzdGF0ZS5sb3lhbHR5ICogNSArIHN0YXRlLnNlcmZzICogMjU7XG4gIH1cblxuICBjb25zdCBzdW1tYXJ5OiBTZWFzb25FdmVudFN1bW1hcnkgPSB7XG4gICAgaGVhZGxpbmUsXG4gICAgZGV0YWlscyxcbiAgICBoYXJ2ZXN0VG90YWwsXG4gICAgcXVvdGFQYWlkLFxuICAgIHNlcmZzRmxlZCxcbiAgICB0b25lLFxuICB9O1xuICBzdGF0ZS5sYXN0U3VtbWFyeSA9IHN1bW1hcnk7XG4gIHJldHVybiBzdW1tYXJ5O1xufVxuXG5mdW5jdGlvbiBjaGVja0NoYXJ0ZXJUb3duRmxpZ2h0KHN0YXRlOiBNYW5vclN0YXRlLCBkZXRhaWxzOiBzdHJpbmdbXSk6IG51bWJlciB7XG4gIGxldCBmbGVkID0gMDtcbiAgaWYgKHN0YXRlLmxveWFsdHkgPCAyMCkge1xuICAgIGZsZWQgPSBNYXRoLm1pbihzdGF0ZS5zZXJmcywgMik7XG4gIH0gZWxzZSBpZiAoc3RhdGUubG95YWx0eSA8IDM2KSB7XG4gICAgZmxlZCA9IE1hdGgubWluKHN0YXRlLnNlcmZzLCAxKTtcbiAgfVxuICBpZiAoZmxlZCA+IDApIHtcbiAgICBzdGF0ZS5zZXJmcyAtPSBmbGVkO1xuICAgIGRldGFpbHMucHVzaChgJHtmbGVkfSBzZXJmJHtmbGVkID4gMSA/ICdzJyA6ICcnfSBmbGVkIGRvd24gdGhlIHNvdXRoIHJvYWQgdG8gdGhlIGdyb3dpbmcgQ2hhcnRlciBUb3ducyFgKTtcbiAgfVxuICByZXR1cm4gZmxlZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbnRpbnVlRW5kbGVzc01vZGUoc3RhdGU6IE1hbm9yU3RhdGUpOiB2b2lkIHtcbiAgc3RhdGUuZW5kbGVzc01vZGUgPSB0cnVlO1xuICBzdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG59XG4iLCAiaW1wb3J0IHtcbiAgQ1JPUF9TUEVDUyxcbiAgRkVBU1RfQ09TVF9HUkFJTixcbiAgRkVBU1RfTE9ZQUxUWV9HQUlOLFxuICBMQUJPUl9TUEVDUyxcbiAgTUlMTF9GRUVfU1BFQ1MsXG4gIFJFUEFJUl9DT1NUX0dSQUlOLFxuICBSRVBBSVJfR0FJTixcbiAgU0VBU09OX0NPTE9SUyxcbiAgU0VBU09OX0xBQkVMUyxcbiAgZ2V0UHJvamVjdGVkRmllbGRZaWVsZCxcbiAgZ2V0UHJvamVjdGVkVG90YWxIYXJ2ZXN0LFxuICBnZXRXaW50ZXJSYXRpb25Db3N0LFxuICBpc0ZpZWxkRXhoYXVzdGVkLFxufSBmcm9tICcuL3NpbSc7XG5pbXBvcnQgdHlwZSB7XG4gIENyb3BUeXBlLFxuICBGaWVsZFN0YXRlLFxuICBJbnRlcmFjdGFibGVJZCxcbiAgTGFib3JUaWVyLFxuICBNYW5vclN0YXRlLFxuICBNaWxsRmVlVGllcixcbiAgV2ludGVyUmF0aW9uQ2hvaWNlLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblN0YXJ0OiAoKSA9PiB2b2lkO1xuICBvblJlc3RhcnQ6ICgpID0+IHZvaWQ7XG4gIG9uQ29udGludWVFbmRsZXNzOiAoKSA9PiB2b2lkO1xuICBvbkFkdmFuY2VTZWFzb246ICgpID0+IHZvaWQ7XG4gIG9uQXNzaWduQ3JvcDogKGZpZWxkSWQ6IEZpZWxkU3RhdGVbJ2lkJ10sIGNyb3A6IENyb3BUeXBlKSA9PiB2b2lkO1xuICBvblNldE1pbGxGZWU6ICh0aWVyOiBNaWxsRmVlVGllcikgPT4gdm9pZDtcbiAgb25TZXRMYWJvckRheXM6IChkYXlzOiBMYWJvclRpZXIpID0+IHZvaWQ7XG4gIG9uUmVwYWlyTWlsbDogKCkgPT4gdm9pZDtcbiAgb25Ib3N0QmFucXVldDogKCkgPT4gdm9pZDtcbiAgb25BbGxvY2F0ZVdpbnRlcjogKGNob2ljZTogV2ludGVyUmF0aW9uQ2hvaWNlKSA9PiB2b2lkO1xuICBvblNlbGVjdExvY2F0aW9uOiAoaWQ6IEludGVyYWN0YWJsZUlkIHwgbnVsbCkgPT4gdm9pZDtcbiAgb25Ub2dnbGVNdXRlOiAoKSA9PiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgTWFub3JIdWQge1xuICBwcml2YXRlIGh1ZFRvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtdG9wJykhO1xuICBwcml2YXRlIGh1ZEJvdHRvbSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm90dG9tJykhO1xuICBwcml2YXRlIHRpdGxlU2NyZWVuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RpdGxlLXNjcmVlbicpITtcbiAgcHJpdmF0ZSBpbnNwZWN0b3JDYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3BlY3Rvci1jYXJkJykhO1xuICBwcml2YXRlIGxlZGdlck1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1tb2RhbCcpITtcbiAgcHJpdmF0ZSBsZWRnZXJCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1ib2R5JykhO1xuICBwcml2YXRlIGVuZE1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1tb2RhbCcpITtcbiAgcHJpdmF0ZSBlbmRDYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1jYXJkJykhO1xuICBwcml2YXRlIHRvYXN0QmFubmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3RvYXN0LWJhbm5lcicpITtcbiAgcHJpdmF0ZSBzb2lsU3RyaXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc29pbC1zdHJpcCcpITtcblxuICBwcml2YXRlIGVsU2Vhc29uRG90ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYXNvbi1kb3QnKSE7XG4gIHByaXZhdGUgZWxTZWFzb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXNlYXNvbicpITtcbiAgcHJpdmF0ZSBlbEdvYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWdvYWwnKSE7XG4gIHByaXZhdGUgZWxHcmFpbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZ3JhaW4nKSE7XG4gIHByaXZhdGUgZWxTZXJmcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2VyZnMnKSE7XG4gIHByaXZhdGUgZWxMb3lhbHR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1sb3lhbHR5JykhO1xuICBwcml2YXRlIGVsTWlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtbWlsbCcpITtcbiAgcHJpdmF0ZSBlbFF1b3RhID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1xdW90YScpITtcbiAgcHJpdmF0ZSBlbENvbnRyb2xIaW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvbnRyb2wtaGludCcpITtcblxuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkFkdmFuY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWFkdmFuY2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5MZWRnZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxlZGdlcicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bkxlZGdlckNsb3NlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZWRnZXItY2xvc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBhY3RpdmVJbnNwZWN0b3I6IEludGVyYWN0YWJsZUlkIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYWN0aXZlTGVkZ2VyVGFiOiAnZmllbGRzJyB8ICdmZXVkYWwnIHwgJ2Nocm9uaWNsZScgPSAnZmllbGRzJztcbiAgcHJpdmF0ZSB0b2FzdFRpbWVyOiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0U3RhdGU6IE1hbm9yU3RhdGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBhYm9ydENvbnRyb2xsZXIgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG5cbiAgY29uc3RydWN0b3IocHJpdmF0ZSBjYWxsYmFja3M6IEh1ZENhbGxiYWNrcykge1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJpbmRTdGF0aWNFdmVudHMoKTtcbiAgICB0aGlzLnVwZGF0ZURldmljZUhpbnQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkZXN0cm95KCk6IHZvaWQge1xuICAgIHRoaXMuYWJvcnRDb250cm9sbGVyLmFib3J0KCk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgICAgdGhpcy50b2FzdFRpbWVyID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZURldmljZUhpbnQoKTogdm9pZCB7XG4gICAgY29uc3QgaXNUb3VjaCA9IHdpbmRvdy5tYXRjaE1lZGlhKCcocG9pbnRlcjogY29hcnNlKScpLm1hdGNoZXM7XG4gICAgdGhpcy5lbENvbnRyb2xIaW50LnRleHRDb250ZW50ID0gaXNUb3VjaFxuICAgICAgPyAnVGFwIGxhbmVzIHRvIHdhbGsgXFx1MjAyMiBUYXAgZmllbGRzICYgYnVpbGRpbmdzIHRvIG1hbmFnZSdcbiAgICAgIDogJ1dBU0QgLyBBcnJvd3Mgb3IgQ2xpY2sgdG8gd2FsayBcXHUyMDIyIENsaWNrIGZpZWxkcyAmIGJ1aWxkaW5ncyB0byBtYW5hZ2UnO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kU3RhdGljRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHNpZyA9IHsgc2lnbmFsOiB0aGlzLmFib3J0Q29udHJvbGxlci5zaWduYWwgfTtcblxuICAgIHRoaXMuYnRuU3RhcnQuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICdjbGljaycsXG4gICAgICAoZSkgPT4ge1xuICAgICAgICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblN0YXJ0KCk7XG4gICAgICB9LFxuICAgICAgc2lnLFxuICAgICk7XG5cbiAgICAvLyBBbHNvIGFsbG93IHRhcHBpbmcgYW55d2hlcmUgb24gdGl0bGUgYmFja2Ryb3AgdG8gc3RhcnRcbiAgICB0aGlzLnRpdGxlU2NyZWVuLmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAnY2xpY2snLFxuICAgICAgKGUpID0+IHtcbiAgICAgICAgaWYgKGUudGFyZ2V0ID09PSB0aGlzLnRpdGxlU2NyZWVuKSB7XG4gICAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFydCgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgc2lnLFxuICAgICk7XG5cbiAgICB0aGlzLmJ0bkFkdmFuY2UuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICdjbGljaycsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQWR2YW5jZVNlYXNvbigpO1xuICAgICAgfSxcbiAgICAgIHNpZyxcbiAgICApO1xuXG4gICAgdGhpcy5idG5MZWRnZXIuYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAgICdjbGljaycsXG4gICAgICAoKSA9PiB7XG4gICAgICAgIHRoaXMudG9nZ2xlTGVkZ2VyKHRydWUpO1xuICAgICAgfSxcbiAgICAgIHNpZyxcbiAgICApO1xuXG4gICAgdGhpcy5idG5MZWRnZXJDbG9zZS5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgJ2NsaWNrJyxcbiAgICAgICgpID0+IHtcbiAgICAgICAgdGhpcy50b2dnbGVMZWRnZXIoZmFsc2UpO1xuICAgICAgfSxcbiAgICAgIHNpZyxcbiAgICApO1xuXG4gICAgdGhpcy5sZWRnZXJNb2RhbC5hZGRFdmVudExpc3RlbmVyKFxuICAgICAgJ2NsaWNrJyxcbiAgICAgIChlKSA9PiB7XG4gICAgICAgIGlmIChlLnRhcmdldCA9PT0gdGhpcy5sZWRnZXJNb2RhbCkgdGhpcy50b2dnbGVMZWRnZXIoZmFsc2UpO1xuICAgICAgfSxcbiAgICAgIHNpZyxcbiAgICApO1xuXG4gICAgY29uc3QgdGFiQnV0dG9ucyA9IEFycmF5LmZyb20odGhpcy5sZWRnZXJNb2RhbC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtbGVkZ2VyLXRhYl0nKSk7XG4gICAgZm9yIChjb25zdCBidG4gb2YgdGFiQnV0dG9ucykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICdjbGljaycsXG4gICAgICAgICgpID0+IHtcbiAgICAgICAgICBjb25zdCB0YWIgPSBidG4uZGF0YXNldC5sZWRnZXJUYWIgYXMgJ2ZpZWxkcycgfCAnZmV1ZGFsJyB8ICdjaHJvbmljbGUnO1xuICAgICAgICAgIHRoaXMuYWN0aXZlTGVkZ2VyVGFiID0gdGFiO1xuICAgICAgICAgIGZvciAoY29uc3QgYiBvZiB0YWJCdXR0b25zKSB7XG4gICAgICAgICAgICBiLmNsYXNzTGlzdC50b2dnbGUoJ2J0bi1hY3RpdmUnLCBiID09PSBidG4pO1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAodGhpcy5sYXN0U3RhdGUpIHRoaXMucmVuZGVyTGVkZ2VyQm9keSh0aGlzLmxhc3RTdGF0ZSk7XG4gICAgICAgIH0sXG4gICAgICAgIHNpZyxcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAnY2xpY2snLFxuICAgICAgKCkgPT4ge1xuICAgICAgICBjb25zdCBtdXRlZCA9IHRoaXMuY2FsbGJhY2tzLm9uVG9nZ2xlTXV0ZSgpO1xuICAgICAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICAgICAgfSxcbiAgICAgIHNpZyxcbiAgICApO1xuICB9XG5cbiAgcHVibGljIHNldE11dGVkTGFiZWwobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSBtdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuICB9XG5cbiAgcHVibGljIHNob3dUb2FzdChtZXNzYWdlOiBzdHJpbmcsIGR1cmF0aW9uTXMgPSAzNjAwKTogdm9pZCB7XG4gICAgdGhpcy50b2FzdEJhbm5lci50ZXh0Q29udGVudCA9IG1lc3NhZ2U7XG4gICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgaWYgKHRoaXMudG9hc3RUaW1lciAhPT0gbnVsbCkge1xuICAgICAgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZXIpO1xuICAgIH1cbiAgICB0aGlzLnRvYXN0VGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnRvYXN0QmFubmVyLmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMudG9hc3RUaW1lciA9IG51bGw7XG4gICAgfSwgZHVyYXRpb25Ncyk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTGVkZ2VyKGZvcmNlPzogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHNob3cgPSBmb3JjZSAhPT0gdW5kZWZpbmVkID8gZm9yY2UgOiB0aGlzLmxlZGdlck1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG4gICAgdGhpcy5sZWRnZXJNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhc2hvdyk7XG4gICAgaWYgKHNob3cgJiYgdGhpcy5sYXN0U3RhdGUpIHtcbiAgICAgIHRoaXMucmVuZGVyTGVkZ2VyQm9keSh0aGlzLmxhc3RTdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGlzTW9kYWxPcGVuKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAhdGhpcy5sZWRnZXJNb2RhbC5jbGFzc0xpc3QuY29udGFpbnMoJ2hpZGRlbicpIHx8ICF0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5jb250YWlucygnaGlkZGVuJyk7XG4gIH1cblxuICBwdWJsaWMgc2V0SW5zcGVjdG9yKGlkOiBJbnRlcmFjdGFibGVJZCB8IG51bGwpOiB2b2lkIHtcbiAgICB0aGlzLmFjdGl2ZUluc3BlY3RvciA9IGlkO1xuICAgIGlmIChpZCAhPT0gbnVsbCkge1xuICAgICAgdGhpcy50b2FzdEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfVxuICAgIGlmICh0aGlzLmxhc3RTdGF0ZSkge1xuICAgICAgdGhpcy5yZW5kZXJJbnNwZWN0b3IodGhpcy5sYXN0U3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRJbnNwZWN0b3IoKTogSW50ZXJhY3RhYmxlSWQgfCBudWxsIHtcbiAgICByZXR1cm4gdGhpcy5hY3RpdmVJbnNwZWN0b3I7XG4gIH1cblxuICBwdWJsaWMgc3luYyhzdGF0ZTogTWFub3JTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMubGFzdFN0YXRlID0gc3RhdGU7XG5cbiAgICBjb25zdCBpc1RpdGxlID0gc3RhdGUuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIGNvbnN0IGlzRW5kID0gc3RhdGUuc2NyZWVuID09PSAndmljdG9yeScgfHwgc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInO1xuXG4gICAgdGhpcy50aXRsZVNjcmVlbi5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNUaXRsZSk7XG4gICAgdGhpcy5odWRUb3AuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSk7XG4gICAgdGhpcy5odWRCb3R0b20uY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgIWlzUGxheWluZyk7XG4gICAgdGhpcy5lbmRNb2RhbC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCAhaXNFbmQpO1xuXG4gICAgaWYgKGlzVGl0bGUpIHtcbiAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMubGVkZ2VyTW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVG9wIHN0YXRzXG4gICAgdGhpcy5lbFNlYXNvbkRvdC5zdHlsZS5iYWNrZ3JvdW5kID0gU0VBU09OX0NPTE9SU1tzdGF0ZS5zZWFzb25dO1xuICAgIHRoaXMuZWxTZWFzb24udGV4dENvbnRlbnQgPSBgJHtTRUFTT05fTEFCRUxTW3N0YXRlLnNlYXNvbl19LCBZZWFyICR7c3RhdGUueWVhcn1gO1xuICAgIHRoaXMuZWxHb2FsLnRleHRDb250ZW50ID0gc3RhdGUuZW5kbGVzc01vZGVcbiAgICAgID8gYEVuZGxlc3MgQ2hyb25pY2xlIFxcdTIwMjIgU2NvcmUgJHtzdGF0ZS5zY29yZX1gXG4gICAgICA6IGBZZWFyICR7TWF0aC5taW4oc3RhdGUueWVhciwgc3RhdGUudGFyZ2V0WWVhcnMpfSBvZiAke3N0YXRlLnRhcmdldFllYXJzfSBcXHUyMDIyIFN0cmlrZXMgJHtzdGF0ZS5sb3JkU3RyaWtlc30vMmA7XG5cbiAgICB0aGlzLmVsR3JhaW4udGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5ncmFpbn0gYnVgO1xuICAgIHRoaXMuZWxHcmFpbi5jbGFzc05hbWUgPSBgc3RhdC12YWx1ZSAke3N0YXRlLmdyYWluID49IHN0YXRlLmxvcmRRdW90YSA/ICdzdGF0LWdvb2QnIDogc3RhdGUuZ3JhaW4gPCAyNSA/ICdzdGF0LWJhZCcgOiAnc3RhdC13YXJuJ31gO1xuXG4gICAgdGhpcy5lbFNlcmZzLnRleHRDb250ZW50ID0gYCR7c3RhdGUuc2VyZnN9YDtcbiAgICB0aGlzLmVsU2VyZnMuY2xhc3NOYW1lID0gYHN0YXQtdmFsdWUgJHtzdGF0ZS5zZXJmcyA+PSAxMCA/ICdzdGF0LWdvb2QnIDogc3RhdGUuc2VyZnMgPD0gNCA/ICdzdGF0LWJhZCcgOiAnc3RhdC13YXJuJ31gO1xuXG4gICAgdGhpcy5lbExveWFsdHkudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5sb3lhbHR5fSVgO1xuICAgIHRoaXMuZWxMb3lhbHR5LmNsYXNzTmFtZSA9IGBzdGF0LXZhbHVlICR7c3RhdGUubG95YWx0eSA+PSA2NSA/ICdzdGF0LWdvb2QnIDogc3RhdGUubG95YWx0eSA8IDM4ID8gJ3N0YXQtYmFkJyA6ICdzdGF0LXdhcm4nfWA7XG5cbiAgICB0aGlzLmVsTWlsbC50ZXh0Q29udGVudCA9IGAke3N0YXRlLm1pbGxDb25kaXRpb259JWA7XG4gICAgdGhpcy5lbE1pbGwuY2xhc3NOYW1lID0gYHN0YXQtdmFsdWUgJHtzdGF0ZS5taWxsQ29uZGl0aW9uID49IDcwID8gJ3N0YXQtZ29vZCcgOiBzdGF0ZS5taWxsQ29uZGl0aW9uIDwgNDAgPyAnc3RhdC1iYWQnIDogJ3N0YXQtd2Fybid9YDtcblxuICAgIHRoaXMuZWxRdW90YS50ZXh0Q29udGVudCA9IGAke3N0YXRlLmxvcmRRdW90YX0gYnVgO1xuICAgIHRoaXMuZWxRdW90YS5jbGFzc05hbWUgPSBgc3RhdC12YWx1ZSAke3N0YXRlLmxvcmRTdHJpa2VzID4gMCA/ICdzdGF0LWJhZCcgOiAnJ31gO1xuXG4gICAgLy8gQWR2YW5jZSBidXR0b24gbGFiZWxcbiAgICBpZiAoc3RhdGUuc2Vhc29uID09PSAnc3ByaW5nJykge1xuICAgICAgdGhpcy5idG5BZHZhbmNlLnRleHRDb250ZW50ID0gJ1BsYW50ICYgRW50ZXIgU3VtbWVyIFxcdTIxOTInO1xuICAgICAgdGhpcy5idG5BZHZhbmNlLmNsYXNzTmFtZSA9ICdidG4gYnRuLWZvcmVzdCc7XG4gICAgfSBlbHNlIGlmIChzdGF0ZS5zZWFzb24gPT09ICdzdW1tZXInKSB7XG4gICAgICB0aGlzLmJ0bkFkdmFuY2UudGV4dENvbnRlbnQgPSAnUmVhcCBBdXR1bW4gSGFydmVzdCBcXHUyMTkyJztcbiAgICAgIHRoaXMuYnRuQWR2YW5jZS5jbGFzc05hbWUgPSAnYnRuIGJ0bi1wcmltYXJ5JztcbiAgICB9IGVsc2UgaWYgKHN0YXRlLnNlYXNvbiA9PT0gJ2F1dHVtbicpIHtcbiAgICAgIHRoaXMuYnRuQWR2YW5jZS50ZXh0Q29udGVudCA9ICdCcmFjZSBmb3IgV2ludGVyIFxcdTIxOTInO1xuICAgICAgdGhpcy5idG5BZHZhbmNlLmNsYXNzTmFtZSA9ICdidG4gYnRuLWZyb3N0JztcbiAgICB9IGVsc2UgaWYgKCFzdGF0ZS53aW50ZXJSYXRpb25zQWxsb2NhdGVkKSB7XG4gICAgICB0aGlzLmJ0bkFkdmFuY2UudGV4dENvbnRlbnQgPSAnQWxsb2NhdGUgV2ludGVyIFJlc2VydmVzISc7XG4gICAgICB0aGlzLmJ0bkFkdmFuY2UuY2xhc3NOYW1lID0gJ2J0biBidG4tcHJpbWFyeSc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuQWR2YW5jZS50ZXh0Q29udGVudCA9IGBEYXduIFllYXIgJHtzdGF0ZS55ZWFyICsgMX0gU3ByaW5nIFxcdTIxOTJgO1xuICAgICAgdGhpcy5idG5BZHZhbmNlLmNsYXNzTmFtZSA9ICdidG4gYnRuLWZvcmVzdCc7XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXJTb2lsU3RyaXAoc3RhdGUpO1xuICAgIHRoaXMucmVuZGVySW5zcGVjdG9yKHN0YXRlKTtcbiAgICBpZiAoIXRoaXMubGVkZ2VyTW9kYWwuY2xhc3NMaXN0LmNvbnRhaW5zKCdoaWRkZW4nKSkge1xuICAgICAgdGhpcy5yZW5kZXJMZWRnZXJCb2R5KHN0YXRlKTtcbiAgICB9XG4gICAgaWYgKGlzRW5kKSB7XG4gICAgICB0aGlzLnJlbmRlckVuZE1vZGFsKHN0YXRlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclNvaWxTdHJpcChzdGF0ZTogTWFub3JTdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuc29pbFN0cmlwLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgZiBvZiBzdGF0ZS5maWVsZHMpIHtcbiAgICAgIGNvbnN0IGV4aGF1c3RlZCA9IGlzRmllbGRFeGhhdXN0ZWQoZik7XG4gICAgICBjb25zdCBjaGlwID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjaGlwLmNsYXNzTmFtZSA9ICdzb2lsLWNoaXAnO1xuICAgICAgY29uc3QgYmFyQ29sb3IgPSBmLm5pdHJvZ2VuID49IDYwID8gJyMzYjgyM2YnIDogZi5uaXRyb2dlbiA+PSAzOCA/ICcjYzk4YTIyJyA6ICcjYTgyYzJjJztcbiAgICAgIGNoaXAuaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwic29pbC1jaGlwLWhlYWRcIj5cbiAgICAgICAgICA8c3Bhbj4ke2YubmFtZS5yZXBsYWNlKCcgRmllbGQnLCAnJyl9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIHN0eWxlPVwiY29sb3I6JHtiYXJDb2xvcn1cIj4ke2Yubml0cm9nZW59JSBOPC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImJhci10cmFja1wiPjxkaXYgY2xhc3M9XCJiYXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHtmLm5pdHJvZ2VufSU7YmFja2dyb3VuZDoke2JhckNvbG9yfVwiPjwvZGl2PjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic29pbC1jaGlwLWNyb3BcIj4ke0NST1BfU1BFQ1NbZi5jcm9wXS5zaG9ydExhYmVsfSR7ZXhoYXVzdGVkID8gJyBcXHUyNkEwIFdpbHRlZCcgOiAnJ308L2Rpdj5cbiAgICAgIGA7XG4gICAgICBjaGlwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdExvY2F0aW9uKGYuaWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnNvaWxTdHJpcC5hcHBlbmRDaGlsZChjaGlwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckluc3BlY3RvcihzdGF0ZTogTWFub3JTdGF0ZSk6IHZvaWQge1xuICAgIGlmICghdGhpcy5hY3RpdmVJbnNwZWN0b3IgfHwgc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmluc3BlY3RvckNhcmQuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG5cbiAgICBpZiAodGhpcy5hY3RpdmVJbnNwZWN0b3IgPT09ICdmaWVsZF9ub3J0aCcgfHwgdGhpcy5hY3RpdmVJbnNwZWN0b3IgPT09ICdmaWVsZF93ZXN0JyB8fCB0aGlzLmFjdGl2ZUluc3BlY3RvciA9PT0gJ2ZpZWxkX3NvdXRoJykge1xuICAgICAgY29uc3QgZmllbGQgPSBzdGF0ZS5maWVsZHMuZmluZCgoZikgPT4gZi5pZCA9PT0gdGhpcy5hY3RpdmVJbnNwZWN0b3IpITtcbiAgICAgIHRoaXMucmVuZGVyRmllbGRJbnNwZWN0b3Ioc3RhdGUsIGZpZWxkKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlSW5zcGVjdG9yID09PSAnd2F0ZXJtaWxsJykge1xuICAgICAgdGhpcy5yZW5kZXJXYXRlcm1pbGxJbnNwZWN0b3Ioc3RhdGUpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5hY3RpdmVJbnNwZWN0b3IgPT09ICdtYW5vcl9oYWxsJykge1xuICAgICAgdGhpcy5yZW5kZXJNYW5vckhhbGxJbnNwZWN0b3Ioc3RhdGUpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5hY3RpdmVJbnNwZWN0b3IgPT09ICdjb3R0YWdlcycpIHtcbiAgICAgIHRoaXMucmVuZGVyQ290dGFnZXNJbnNwZWN0b3Ioc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRmllbGRJbnNwZWN0b3Ioc3RhdGU6IE1hbm9yU3RhdGUsIGZpZWxkOiBGaWVsZFN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgY2FuUGxhbnQgPSBzdGF0ZS5zZWFzb24gPT09ICdzcHJpbmcnO1xuICAgIGNvbnN0IGV4aGF1c3RlZCA9IGlzRmllbGRFeGhhdXN0ZWQoZmllbGQpO1xuICAgIGNvbnN0IHByb2plY3RlZCA9IGdldFByb2plY3RlZEZpZWxkWWllbGQoc3RhdGUsIGZpZWxkKTtcbiAgICBjb25zdCBiYXJDb2xvciA9IGZpZWxkLm5pdHJvZ2VuID49IDYwID8gJyMzYjgyM2YnIDogZmllbGQubml0cm9nZW4gPj0gMzggPyAnI2M5OGEyMicgOiAnI2E4MmMyYyc7XG5cbiAgICB0aGlzLmluc3BlY3RvckNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImNhcmQtaGVhZGVyXCI+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwiY2FyZC10aXRsZVwiPiR7ZmllbGQubmFtZX08L2gyPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXN1YlwiPlN0cmlwLUZhcm1lZCBQbG90ICZidWxsOyAke0NST1BfU1BFQ1NbZmllbGQuY3JvcF0ubGFiZWx9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1zbSBjYXJkLWNsb3NlXCIgaWQ9XCJpbnNwLWNsb3NlXCI+JnRpbWVzOzwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIj5Tb2lsIE5pdHJvZ2VuIEZlcnRpbGl0eTogJHtmaWVsZC5uaXRyb2dlbn0lPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJiYXItdHJhY2tcIiBzdHlsZT1cImhlaWdodDoxMHB4O21hcmdpbi1ib3R0b206NnB4O1wiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJiYXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHtmaWVsZC5uaXRyb2dlbn0lO2JhY2tncm91bmQ6JHtiYXJDb2xvcn1cIj48L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTNweDtjb2xvcjp2YXIoLS1pbmstbXV0ZWQpO1wiPlxuICAgICAgICAgIENvbnNlY3V0aXZlIGNyb3BwZWQgeWVhcnM6IDxzdHJvbmc+JHtmaWVsZC5jb25zZWN1dGl2ZUNyb3BzfTwvc3Ryb25nPiAmYnVsbDtcbiAgICAgICAgICBQcm9qZWN0ZWQgeWllbGQ6IDxzdHJvbmc+JHtwcm9qZWN0ZWR9IGJ1PC9zdHJvbmc+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG5cbiAgICAgICR7ZXhoYXVzdGVkID8gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1zZWN0aW9uIHdhcm4tYm94XCI+XG4gICAgICAgICAgPHN0cm9uZz5FeGhhdXN0ZWQgU29pbCE8L3N0cm9uZz4gU2tpcHBpbmcgdGhlIGZhbGxvdyBjeWNsZSBoYXMgd2lsdGVkIHRoZXNlIHN0cmlwcy4gUm90YXRlIHRvIDxzdHJvbmc+RmFsbG93IFBhc3R1cmU8L3N0cm9uZz4gbmV4dCBTcHJpbmcgdG8gcmVzdG9yZSBuaXRyb2dlbi5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgIDogJyd9XG5cbiAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXNlY3Rpb25cIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIj4ke2NhblBsYW50ID8gJ0Fzc2lnbiBDcm9wIGZvciBZZWFyICcgKyBzdGF0ZS55ZWFyIDogJ0Nyb3AgUm90YXRpb24gKENoYW5nZXMgaW4gU3ByaW5nKSd9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaG9pY2UtZ3JpZFwiIGlkPVwiY3JvcC1jaG9pY2VzXCI+PC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5pbnNwZWN0b3JDYXJkLnF1ZXJ5U2VsZWN0b3IoJyNpbnNwLWNsb3NlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RMb2NhdGlvbihudWxsKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuaW5zcGVjdG9yQ2FyZC5xdWVyeVNlbGVjdG9yKCcjY3JvcC1jaG9pY2VzJykhO1xuICAgIChbJ3doZWF0JywgJ29hdHMnLCAnZmFsbG93J10gYXMgQ3JvcFR5cGVbXSkuZm9yRWFjaCgoY3JvcEtleSkgPT4ge1xuICAgICAgY29uc3Qgc3BlYyA9IENST1BfU1BFQ1NbY3JvcEtleV07XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSBgYnRuIGNob2ljZS1idG4gJHtmaWVsZC5jcm9wID09PSBjcm9wS2V5ID8gJ2J0bi1hY3RpdmUnIDogJyd9YDtcbiAgICAgIGJ0bi5kaXNhYmxlZCA9ICFjYW5QbGFudDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLWJ0bi10aXRsZVwiPiR7c3BlYy5sYWJlbH08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLWJ0bi1kZXNjXCI+JHtzcGVjLnN1bW1hcnl9PC9zcGFuPlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25Bc3NpZ25Dcm9wKGZpZWxkLmlkLCBjcm9wS2V5KTtcbiAgICAgIH0pO1xuICAgICAgY29udGFpbmVyLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlcldhdGVybWlsbEluc3BlY3RvcihzdGF0ZTogTWFub3JTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGNhblJlcGFpciA9IHN0YXRlLm1pbGxDb25kaXRpb24gPCAxMDAgJiYgc3RhdGUuZ3JhaW4gPj0gUkVQQUlSX0NPU1RfR1JBSU47XG4gICAgY29uc3QgZWZmID0gTWF0aC5yb3VuZCgoMC41NSArIChzdGF0ZS5taWxsQ29uZGl0aW9uIC8gMTAwKSAqIDAuNDUpICogMTAwKTtcblxuICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1oZWFkZXJcIj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJjYXJkLXRpdGxlXCI+U3RvbmUgV2F0ZXJtaWxsPC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1zdWJcIj5NaWxsaW5nIEVmZmljaWVuY3k6ICR7ZWZmfSUgJmJ1bGw7IENvbmRpdGlvbjogJHtzdGF0ZS5taWxsQ29uZGl0aW9ufSU8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXNtIGNhcmQtY2xvc2VcIiBpZD1cImluc3AtY2xvc2VcIj4mdGltZXM7PC9idXR0b24+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cImNhcmQtc2VjdGlvblwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic2VjdGlvbi1sYWJlbFwiPk1pbGwgV2hlZWwgJmFtcDsgU3RvbmUgUmVwYWlyPC9kaXY+XG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLWZvcmVzdFwiIHN0eWxlPVwid2lkdGg6MTAwJTtcIiBpZD1cImJ0bi1yZXBhaXItbWlsbFwiICR7Y2FuUmVwYWlyID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICBSZXBhaXIgV2F0ZXJtaWxsICgrJHtSRVBBSVJfR0FJTn0lIGNvbmQsIGNvc3RzICR7UkVQQUlSX0NPU1RfR1JBSU59IGJ1KVxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1zZWN0aW9uXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+UGVhc2FudCBNaWxsIEZlZSAoQmFuYWxpdHkgVG9sbCk8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1yb3dcIiBpZD1cIm1pbGwtZmVlLXJvd1wiPjwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEyLjVweDtjb2xvcjp2YXIoLS1pbmstbXV0ZWQpO21hcmdpbi10b3A6NnB4O1wiPlxuICAgICAgICAgIEN1cnJlbnQgdG9sbCBhZGRzIDxzdHJvbmc+KyR7TUlMTF9GRUVfU1BFQ1Nbc3RhdGUubWlsbEZlZV0uYm9udXNHcmFpbn0gYnU8L3N0cm9uZz4gYXQgQXV0dW1uIGhhcnZlc3RcbiAgICAgICAgICBhbmQgc2hpZnRzIGxveWFsdHkgPHN0cm9uZz4ke01JTExfRkVFX1NQRUNTW3N0YXRlLm1pbGxGZWVdLmxveWFsdHlQZXJTZWFzb24gPiAwID8gJysnIDogJyd9JHtNSUxMX0ZFRV9TUEVDU1tzdGF0ZS5taWxsRmVlXS5sb3lhbHR5UGVyU2Vhc29ufSU8L3N0cm9uZz4gcGVyIHNlYXNvbi5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgdGhpcy5pbnNwZWN0b3JDYXJkLnF1ZXJ5U2VsZWN0b3IoJyNpbnNwLWNsb3NlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RMb2NhdGlvbihudWxsKTtcbiAgICB9KTtcbiAgICB0aGlzLmluc3BlY3RvckNhcmQucXVlcnlTZWxlY3RvcignI2J0bi1yZXBhaXItbWlsbCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uUmVwYWlyTWlsbCgpO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgcm93ID0gdGhpcy5pbnNwZWN0b3JDYXJkLnF1ZXJ5U2VsZWN0b3IoJyNtaWxsLWZlZS1yb3cnKSE7XG4gICAgKFsnbG93JywgJ21lZGl1bScsICdoaWdoJ10gYXMgTWlsbEZlZVRpZXJbXSkuZm9yRWFjaCgodGllcikgPT4ge1xuICAgICAgY29uc3Qgc3BlYyA9IE1JTExfRkVFX1NQRUNTW3RpZXJdO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gYGJ0biBidG4tc20gJHtzdGF0ZS5taWxsRmVlID09PSB0aWVyID8gJ2J0bi1hY3RpdmUnIDogJyd9YDtcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgJHtzcGVjLmxhYmVsfTxicj48c21hbGw+JHtzcGVjLnJhdGVUZXh0fTwvc21hbGw+YDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uU2V0TWlsbEZlZSh0aWVyKSk7XG4gICAgICByb3cuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyTWFub3JIYWxsSW5zcGVjdG9yKHN0YXRlOiBNYW5vclN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgcHJvamVjdGVkSGFydmVzdCA9IGdldFByb2plY3RlZFRvdGFsSGFydmVzdChzdGF0ZSk7XG4gICAgY29uc3QgaXNBdXR1bW4gPSBzdGF0ZS5zZWFzb24gPT09ICdhdXR1bW4nO1xuICAgIGNvbnN0IGlzV2ludGVyID0gc3RhdGUuc2Vhc29uID09PSAnd2ludGVyJztcbiAgICBjb25zdCBjYW5GZWFzdCA9IGlzQXV0dW1uICYmICFzdGF0ZS5mZWFzdEhlbGRUaGlzQXV0dW1uICYmIHN0YXRlLmdyYWluID49IEZFQVNUX0NPU1RfR1JBSU47XG5cbiAgICBsZXQgc2Vhc29uYWxIdG1sID0gJyc7XG4gICAgaWYgKGlzV2ludGVyKSB7XG4gICAgICBjb25zdCBmdWxsQ29zdCA9IGdldFdpbnRlclJhdGlvbkNvc3Qoc3RhdGUsICdmdWxsJyk7XG4gICAgICBjb25zdCBoYWxmQ29zdCA9IGdldFdpbnRlclJhdGlvbkNvc3Qoc3RhdGUsICdoYWxmJyk7XG4gICAgICBzZWFzb25hbEh0bWwgPSBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXNlY3Rpb24gd2Fybi1ib3hcIj5cbiAgICAgICAgICA8c3Ryb25nPldpbnRlciBCbGl6emFyZCBDcmlzaXMhPC9zdHJvbmc+IEFsbG9jYXRlIGVtZXJnZW5jeSBncmFuYXJ5IHJlc2VydmVzIGZvciB5b3VyICR7c3RhdGUuc2VyZnN9IHNlcmZzIGJlZm9yZSBTcHJpbmcuXG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1zZWN0aW9uXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInNlY3Rpb24tbGFiZWxcIj5FbWVyZ2VuY3kgR3JhbmFyeSBSZXNlcnZlcyAke3N0YXRlLndpbnRlclJhdGlvbnNBbGxvY2F0ZWQgPyAnKEFsbG9jYXRlZCknIDogJyd9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1ncmlkXCIgaWQ9XCJ3aW50ZXItY2hvaWNlc1wiPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBjaG9pY2UtYnRuICR7c3RhdGUud2ludGVyQ2hvaWNlID09PSAnZnVsbCcgPyAnYnRuLWFjdGl2ZScgOiAnJ31cIiBkYXRhLXdpbnRlcj1cImZ1bGxcIiAke3N0YXRlLndpbnRlclJhdGlvbnNBbGxvY2F0ZWQgfHwgc3RhdGUuZ3JhaW4gPCBmdWxsQ29zdCA/ICdkaXNhYmxlZCcgOiAnJ30+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLWJ0bi10aXRsZVwiPkZ1bGwgUmF0aW9ucyAoJHtmdWxsQ29zdH0gYnUpPC9zcGFuPlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1idG4tZGVzY1wiPldhcm0gaGVhcnRocyAmYW1wOyBmdWxsIGxvYXZlcy4gU2VyZiBMb3lhbHR5ICs4JS48L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gY2hvaWNlLWJ0biAke3N0YXRlLndpbnRlckNob2ljZSA9PT0gJ2hhbGYnID8gJ2J0bi1hY3RpdmUnIDogJyd9XCIgZGF0YS13aW50ZXI9XCJoYWxmXCIgJHtzdGF0ZS53aW50ZXJSYXRpb25zQWxsb2NhdGVkIHx8IHN0YXRlLmdyYWluIDwgaGFsZkNvc3QgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1idG4tdGl0bGVcIj5IYWxmIFJhdGlvbnMgKCR7aGFsZkNvc3R9IGJ1KTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjaG9pY2UtYnRuLWRlc2NcIj5TdHJldGNoIHRoZSBncmFuYXJ5LiBTZXJmIExveWFsdHkgLTklLjwvc3Bhbj5cbiAgICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBjaG9pY2UtYnRuICR7c3RhdGUud2ludGVyQ2hvaWNlID09PSAnbm9uZScgPyAnYnRuLWFjdGl2ZScgOiAnJ31cIiBkYXRhLXdpbnRlcj1cIm5vbmVcIiAke3N0YXRlLndpbnRlclJhdGlvbnNBbGxvY2F0ZWQgPyAnZGlzYWJsZWQnIDogJyd9PlxuICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1idG4tdGl0bGVcIj5XaXRoaG9sZCBSZXNlcnZlcyAoMCBidSk8L3NwYW4+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLWJ0bi1kZXNjXCI+U2F2ZSBncmFpbiBmb3IgU3ByaW5nLiBMb3lhbHR5IC0yNCUsIHJpc2sgY2hhcnRlci10b3duIGZsaWdodC48L3NwYW4+XG4gICAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH0gZWxzZSBpZiAoaXNBdXR1bW4pIHtcbiAgICAgIHNlYXNvbmFsSHRtbCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImNhcmQtc2VjdGlvblwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+QXV0dW1uIEhhcnZlc3QgQmFucXVldDwvZGl2PlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBzdHlsZT1cIndpZHRoOjEwMCU7XCIgaWQ9XCJidG4tZmVhc3RcIiAke2NhbkZlYXN0ID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgICR7c3RhdGUuZmVhc3RIZWxkVGhpc0F1dHVtbiA/ICdCYW5xdWV0IENlbGVicmF0ZWQgVGhpcyBBdXR1bW4hJyA6IGBIb3N0IEhhcnZlc3QgQmFucXVldCAoJHtGRUFTVF9DT1NUX0dSQUlOfSBidSBcXHUyMTkyICske0ZFQVNUX0xPWUFMVFlfR0FJTn0lIExveWFsdHkpYH1cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH1cblxuICAgIHRoaXMuaW5zcGVjdG9yQ2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1oZWFkZXJcIj5cbiAgICAgICAgPGRpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJjYXJkLXRpdGxlXCI+TWFub3IgSGFsbCAmYW1wOyBHcmFuYXJ5PC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1zdWJcIj5GZXVkYWwgRHVlcyAmYnVsbDsgR3JhbmFyeTogJHtzdGF0ZS5ncmFpbn0gYnU8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXNtIGNhcmQtY2xvc2VcIiBpZD1cImluc3AtY2xvc2VcIj4mdGltZXM7PC9idXR0b24+XG4gICAgICA8L2Rpdj5cblxuICAgICAgPGRpdiBjbGFzcz1cImNhcmQtc2VjdGlvbiBpbmZvLWJveFwiPlxuICAgICAgICA8c3Ryb25nPkxvcmQncyBBdXR1bW4gUXVvdGE6PC9zdHJvbmc+ICR7c3RhdGUubG9yZFF1b3RhfSBidS95ZWFyIChTdHJpa2VzOiAke3N0YXRlLmxvcmRTdHJpa2VzfS8yKTxicj5cbiAgICAgICAgPHN0cm9uZz5Qcm9qZWN0ZWQgSGFydmVzdDo8L3N0cm9uZz4gfiR7cHJvamVjdGVkSGFydmVzdH0gYnVcbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1zZWN0aW9uXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzZWN0aW9uLWxhYmVsXCI+U2VyZiBMYWJvci1EYXkgT2JsaWdhdGlvbnM8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNob2ljZS1yb3dcIiBpZD1cImxhYm9yLXJvd1wiPjwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEyLjVweDtjb2xvcjp2YXIoLS1pbmstbXV0ZWQpO21hcmdpbi10b3A6NnB4O1wiPlxuICAgICAgICAgIE91dHB1dCBmYWN0b3I6IDxzdHJvbmc+JHtNYXRoLnJvdW5kKExBQk9SX1NQRUNTW3N0YXRlLmxhYm9yRGF5c10ubXVsdCAqIDEwMCl9JTwvc3Ryb25nPiAmYnVsbDtcbiAgICAgICAgICBMb3lhbHR5IGRyaWZ0OiA8c3Ryb25nPiR7TEFCT1JfU1BFQ1Nbc3RhdGUubGFib3JEYXlzXS5sb3lhbHR5UGVyU2Vhc29uID4gMCA/ICcrJyA6ICcnfSR7TEFCT1JfU1BFQ1Nbc3RhdGUubGFib3JEYXlzXS5sb3lhbHR5UGVyU2Vhc29ufSU8L3N0cm9uZz4vc2Vhc29uLlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICAke3NlYXNvbmFsSHRtbH1cbiAgICBgO1xuXG4gICAgdGhpcy5pbnNwZWN0b3JDYXJkLnF1ZXJ5U2VsZWN0b3IoJyNpbnNwLWNsb3NlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWxlY3RMb2NhdGlvbihudWxsKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGxhYm9yUm93ID0gdGhpcy5pbnNwZWN0b3JDYXJkLnF1ZXJ5U2VsZWN0b3IoJyNsYWJvci1yb3cnKSE7XG4gICAgKFsyLCAzLCA0XSBhcyBMYWJvclRpZXJbXSkuZm9yRWFjaCgoZGF5cykgPT4ge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gYGJ0biBidG4tc20gJHtzdGF0ZS5sYWJvckRheXMgPT09IGRheXMgPyAnYnRuLWFjdGl2ZScgOiAnJ31gO1xuICAgICAgYnRuLnRleHRDb250ZW50ID0gTEFCT1JfU1BFQ1NbZGF5c10ubGFiZWw7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vblNldExhYm9yRGF5cyhkYXlzKSk7XG4gICAgICBsYWJvclJvdy5hcHBlbmRDaGlsZChidG4pO1xuICAgIH0pO1xuXG4gICAgY29uc3QgZmVhc3RCdG4gPSB0aGlzLmluc3BlY3RvckNhcmQucXVlcnlTZWxlY3RvcignI2J0bi1mZWFzdCcpO1xuICAgIGlmIChmZWFzdEJ0bikge1xuICAgICAgZmVhc3RCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vbkhvc3RCYW5xdWV0KCkpO1xuICAgIH1cblxuICAgIGNvbnN0IHdpbnRlckJ0bnMgPSB0aGlzLmluc3BlY3RvckNhcmQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLXdpbnRlcl0nKTtcbiAgICB3aW50ZXJCdG5zLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkFsbG9jYXRlV2ludGVyKGJ0bi5kYXRhc2V0LndpbnRlciBhcyBXaW50ZXJSYXRpb25DaG9pY2UpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckNvdHRhZ2VzSW5zcGVjdG9yKHN0YXRlOiBNYW5vclN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgZmxpZ2h0UmlzayA9IHN0YXRlLmxveWFsdHkgPCAzNjtcbiAgICB0aGlzLmluc3BlY3RvckNhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImNhcmQtaGVhZGVyXCI+XG4gICAgICAgIDxkaXY+XG4gICAgICAgICAgPGgyIGNsYXNzPVwiY2FyZC10aXRsZVwiPlBlYXNhbnQgQ290dGFnZXM8L2gyPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXJkLXN1YlwiPiR7c3RhdGUuc2VyZnN9IFNlcmYgSG91c2Vob2xkcyAmYnVsbDsgTG95YWx0eSAke3N0YXRlLmxveWFsdHl9JTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tc20gY2FyZC1jbG9zZVwiIGlkPVwiaW5zcC1jbG9zZVwiPiZ0aW1lczs8L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1zZWN0aW9uICR7ZmxpZ2h0UmlzayA/ICd3YXJuLWJveCcgOiAnaW5mby1ib3gnfVwiPlxuICAgICAgICAke1xuICAgICAgICAgIGZsaWdodFJpc2tcbiAgICAgICAgICAgID8gJzxzdHJvbmc+RmxpZ2h0IHRvIENoYXJ0ZXIgVG93bnMhPC9zdHJvbmc+IExveWFsdHkgaXMgYmVsb3cgMzYlLiBPdmVyLXRheGVkIHNlcmZzIGFyZSBzbGlwcGluZyBzb3V0aCB0byBzZWVrIGZyZWVkb20gaW4gZ3Jvd2luZyBjaGFydGVyIHRvd25zLiBMb3dlciBmZWVzLCBlYXNlIGxhYm9yIGRheXMsIG9yIGhvc3QgYW4gQXV0dW1uIEhhcnZlc3QgQmFucXVldCEnXG4gICAgICAgICAgICA6IHN0YXRlLmxveWFsdHkgPj0gODJcbiAgICAgICAgICAgID8gJzxzdHJvbmc+Q29udGVudCBWaWxsYWdlOjwvc3Ryb25nPiBIaWdoIGxveWFsdHkga2VlcHMgbGFib3Igc3Ryb25nIGFuZCBhdHRyYWN0cyBuZXcgcGVhc2FudCBmYW1pbGllcyBlYWNoIFNwcmluZy4nXG4gICAgICAgICAgICA6ICc8c3Ryb25nPlN0ZWFkeSBIZWFydGhzOjwvc3Ryb25nPiBTZXJmcyB0ZW5kIGJvdGggdGhlaXIgb3duIHN0cmlwcyBhbmQgdGhlIExvcmRcXCdzIGRlbWVzbmUgaW4gZXhjaGFuZ2UgZm9yIHByb3RlY3Rpb24gYW5kIGZhaXIgY3VzdG9tcy4nXG4gICAgICAgIH1cbiAgICAgIDwvZGl2PlxuXG4gICAgICA8ZGl2IGNsYXNzPVwiY2FyZC1zZWN0aW9uXCIgc3R5bGU9XCJmb250LXNpemU6MTMuNXB4O2xpbmUtaGVpZ2h0OjEuNDU7XCI+XG4gICAgICAgIDxzdHJvbmc+Q3VycmVudCBPYmxpZ2F0aW9uczo8L3N0cm9uZz48YnI+XG4gICAgICAgICZidWxsOyBMYWJvciBEYXlzOiA8c3Ryb25nPiR7TEFCT1JfU1BFQ1Nbc3RhdGUubGFib3JEYXlzXS5sYWJlbH08L3N0cm9uZz4gKE1hbm9yIEhhbGwpPGJyPlxuICAgICAgICAmYnVsbDsgTWlsbCBGZWU6IDxzdHJvbmc+JHtNSUxMX0ZFRV9TUEVDU1tzdGF0ZS5taWxsRmVlXS5sYWJlbH0gKCR7TUlMTF9GRUVfU1BFQ1Nbc3RhdGUubWlsbEZlZV0ucmF0ZVRleHR9KTwvc3Ryb25nPiAoV2F0ZXJtaWxsKTxicj5cbiAgICAgICAgJmJ1bGw7IFdpbnRlciBSYXRpb25zIE5lZWRlZDogPHN0cm9uZz4ke3N0YXRlLnNlcmZzICogMn0gYnU8L3N0cm9uZz4gKEZ1bGwpIC8gPHN0cm9uZz4ke3N0YXRlLnNlcmZzfSBidTwvc3Ryb25nPiAoSGFsZilcbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICB0aGlzLmluc3BlY3RvckNhcmQucXVlcnlTZWxlY3RvcignI2luc3AtY2xvc2UnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblNlbGVjdExvY2F0aW9uKG51bGwpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJMZWRnZXJCb2R5KHN0YXRlOiBNYW5vclN0YXRlKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYWN0aXZlTGVkZ2VyVGFiID09PSAnZmllbGRzJykge1xuICAgICAgdGhpcy5sZWRnZXJCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGgzPlRoZSBUaHJlZS1GaWVsZCBDcm9wIFJvdGF0aW9uIFN5c3RlbTwvaDM+XG4gICAgICAgIDxwPkluIG1lZGlldmFsIEV1cm9wZSwgbWFub3JzIGRpdmlkZWQgYXJhYmxlIGxhbmQgaW50byA8c3Ryb25nPnRocmVlIG9wZW4gZmllbGRzPC9zdHJvbmc+IGZhcm1lZCBpbiBsb25nIHN0cmlwcy4gSW5zdGVhZCBvZiBsZWF2aW5nIGhhbGYgdGhlIGxhbmQgaWRsZSwgZmFybWVycyByb3RhdGVkIGNyb3BzIGFjcm9zcyB0aHJlZSB5ZWFycyB0byBrZWVwIHNvaWwgZmVydGlsZSBhbmQgcHJvZHVjZSBtb3JlIGZvb2QuPC9wPlxuICAgICAgICA8cD4mYnVsbDsgPHN0cm9uZz5XaW50ZXIgV2hlYXQ6PC9zdHJvbmc+IFByb2R1Y2VzIHRoZSBsYXJnZXN0IGdyYWluIGhhcnZlc3QgZm9yIGJyZWFkIGFuZCBmZXVkYWwgcXVvdGFzLCBidXQgaGVhdmlseSBkcmFpbnMgc29pbCBuaXRyb2dlbiAoPHN0cm9uZz4tMzAlPC9zdHJvbmc+KS48L3A+XG4gICAgICAgIDxwPiZidWxsOyA8c3Ryb25nPlNwcmluZyBPYXRzICZhbXA7IExlZ3VtZXM6PC9zdHJvbmc+IFByb3ZpZGVzIHN0ZWFkeSBoYXJ2ZXN0IHdoaWxlIHBlYXMgYW5kIGJlYW5zIG5hdHVyYWxseSBmaXggbml0cm9nZW4gYmFjayBpbnRvIHRoZSBzb2lsICg8c3Ryb25nPisxMCU8L3N0cm9uZz4pLjwvcD5cbiAgICAgICAgPHA+JmJ1bGw7IDxzdHJvbmc+RmFsbG93IFBhc3R1cmU6PC9zdHJvbmc+IFJlc3RpbmcgYSBmaWVsZCBsZXRzIGNsb3ZlciBncm93IGFuZCBzaGVlcC9saXZlc3RvY2sgZ3JhemUsIHJlc3RvcmluZyA8c3Ryb25nPiszOCUgbml0cm9nZW48L3N0cm9uZz4gYW5kIGNsZWFyaW5nIHNvaWwgZmF0aWd1ZS48L3A+XG4gICAgICAgIDxwPjxzdHJvbmc+V2FybmluZzo8L3N0cm9uZz4gUGxhbnRpbmcgdGhlIHNhbWUgZmllbGQgZm9yIDImbmRhc2g7MysgY29uc2VjdXRpdmUgeWVhcnMgd2l0aG91dCBhIEZhbGxvdyByZXN0IGNhdXNlcyB5aWVsZHMgdG8gcGx1bmdlIHN0ZWVwbHkgYW5kIHR1cm5zIHRoZSBzdHJpcHMgZHVsbCwgYnJvd24sIGFuZCB3aWx0ZWQuPC9wPlxuICAgICAgYDtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYWN0aXZlTGVkZ2VyVGFiID09PSAnZmV1ZGFsJykge1xuICAgICAgdGhpcy5sZWRnZXJCb2R5LmlubmVySFRNTCA9IGBcbiAgICAgICAgPGgzPk1hbm9yaWFsIEVjb25vbXkgJmFtcDsgTXV0dWFsIE9ibGlnYXRpb25zPC9oMz5cbiAgICAgICAgPHA+QSBtZWRpZXZhbCBtYW5vciB3YXMgYSBzZWxmLXN1ZmZpY2llbnQgY29tbXVuaXR5IGJvdW5kIGJ5IGN1c3RvbSBiZXR3ZWVuIHRoZSA8c3Ryb25nPkxvcmQvS25pZ2h0czwvc3Ryb25nPiBhbmQgdGhlIDxzdHJvbmc+UGVhc2FudCBTZXJmczwvc3Ryb25nPjo8L3A+XG4gICAgICAgIDxwPiZidWxsOyA8c3Ryb25nPkZldWRhbCBRdW90YTo8L3N0cm9uZz4gRXZlcnkgQXV0dW1uLCB0aGUgbWFub3IgbXVzdCBkZWxpdmVyIGdyYWluIHRvIHN1cHBvcnQgdGhlIExvcmQgYW5kIGhpcyBrbmlnaHRzLiBGYWlsaW5nIHR3aWNlIHJldm9rZXMgeW91ciBiYWlsaWZmIG9mZmljZS48L3A+XG4gICAgICAgIDxwPiZidWxsOyA8c3Ryb25nPkxhYm9yIERheXMgJmFtcDsgTWlsbCBGZWVzOjwvc3Ryb25nPiBTZXJmcyBvd2Ugd2Vla2x5IGxhYm9yIG9uIHRoZSBtYW5vcidzIGZpZWxkcyBhbmQgcGF5IGEgdG9sbCBhdCB0aGUgTG9yZCdzIHN0b25lIHdhdGVybWlsbC4gUHVzaGluZyBmZWVzIG9yIGxhYm9yIHRvbyBoaWdoIGRyYWlucyBzZXJmIGxveWFsdHkuPC9wPlxuICAgICAgICA8cD4mYnVsbDsgPHN0cm9uZz5DaGFydGVyIFRvd25zOjwvc3Ryb25nPiBJZiBsb3lhbHR5IGZhbGxzIGJlbG93IDxzdHJvbmc+MzYlPC9zdHJvbmc+LCBzZXJmcyBmbGVlIGRvd24gdGhlIHNvdXRoIHJvYWQgdG8gZ3Jvd2luZyBtZWRpZXZhbCBjaGFydGVyIHRvd25zIGluIHNlYXJjaCBvZiBmcmVlZG9tLCBzaHJpbmtpbmcgeW91ciB3b3JrZm9yY2UuPC9wPlxuICAgICAgICA8cD4mYnVsbDsgPHN0cm9uZz5CYW5xdWV0cyAmYW1wOyBXaW50ZXIgUmVzZXJ2ZXM6PC9zdHJvbmc+IFNwZW5kIHN1cnBsdXMgZ3JhaW4gb24gYW4gQXV0dW1uIDxzdHJvbmc+SGFydmVzdCBCYW5xdWV0PC9zdHJvbmc+IHRvIHJhaXNlIGxveWFsdHksIGFuZCBrZWVwIGdyYWluIGluIHRoZSBncmFuYXJ5IGZvciA8c3Ryb25nPldpbnRlciBCbGl6emFyZDwvc3Ryb25nPiByYXRpb25zLjwvcD5cbiAgICAgIGA7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGl0ZW1zID0gc3RhdGUuY2hyb25pY2xlXG4gICAgICAgIC5tYXAoXG4gICAgICAgICAgKGMpID0+IGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2hyb25pY2xlLWl0ZW1cIj5cbiAgICAgICAgICAgIDxzdHJvbmc+WWVhciAke2MueWVhcn0gJmJ1bGw7ICR7U0VBU09OX0xBQkVMU1tjLnNlYXNvbl19Ojwvc3Ryb25nPiAke2MudGV4dH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgYCxcbiAgICAgICAgKVxuICAgICAgICAuam9pbignJyk7XG4gICAgICB0aGlzLmxlZGdlckJvZHkuaW5uZXJIVE1MID0gYDxoMz5Fc3RhdGUgQ2hyb25pY2xlPC9oMz4ke2l0ZW1zIHx8ICc8cD5ObyBlbnRyaWVzIHlldC48L3A+J31gO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoc3RhdGU6IE1hbm9yU3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBpc1ZpY3RvcnkgPSBzdGF0ZS5zY3JlZW4gPT09ICd2aWN0b3J5JztcbiAgICB0aGlzLmVuZENhcmQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWNyZXN0XCI+JHtpc1ZpY3RvcnkgPyAnRml2ZS1ZZWFyIENocm9uaWNsZSBDb21wbGV0ZScgOiAnQmFpbGlmZiBPZmZpY2UgUmV2b2tlZCd9PC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJ0aXRsZS1oMVwiIHN0eWxlPVwiZm9udC1zaXplOjM0cHg7bWFyZ2luLWJvdHRvbTo4cHg7XCI+XG4gICAgICAgICR7aXNWaWN0b3J5ID8gJ09ha2hhdmVuIE1hbm9yIFRocml2ZXMhJyA6ICdUaGUgTWFub3IgRmFsdGVycyd9XG4gICAgICA8L2gyPlxuICAgICAgPHAgY2xhc3M9XCJ0aXRsZS1zdWJcIiBzdHlsZT1cIm1hcmdpbi1ib3R0b206MTJweDtcIj5cbiAgICAgICAgJHtcbiAgICAgICAgICBpc1ZpY3RvcnlcbiAgICAgICAgICAgID8gJ1Rocm91Z2ggd2lzZSB0aHJlZS1maWVsZCByb3RhdGlvbnMgYW5kIGZhaXIgZmV1ZGFsIHN0ZXdhcmRzaGlwLCB5b3VyIGVzdGF0ZSB3ZWF0aGVyZWQgZml2ZSB0dXJuaW5nIHllYXJzIHdpdGggZnVsbCBncmFuYXJpZXMgYW5kIGxveWFsIGhlYXJ0aHMuJ1xuICAgICAgICAgICAgOiBzdGF0ZS5nYW1lT3ZlclJlYXNvblxuICAgICAgICB9XG4gICAgICA8L3A+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLXN0YXRzXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1sYWJlbFwiPkZpbmFsIFNjb3JlPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtdmFsdWVcIj4ke3N0YXRlLnNjb3JlfTwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImVuZC1zdGF0LWJveFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWxhYmVsXCI+WWVhcnMgU2VydmVkPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtdmFsdWVcIj4ke01hdGgubWF4KDEsIHN0YXRlLnllYXIgLSAoaXNWaWN0b3J5ID8gMSA6IDApKX08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1sYWJlbFwiPlNlcmZzIFJlbWFpbmluZzwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlXCI+JHtzdGF0ZS5zZXJmc308L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJlbmQtc3RhdC1ib3hcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1sYWJlbFwiPkdyYW5hcnkgJmFtcDsgTG95YWx0eTwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LXZhbHVlXCI+JHtzdGF0ZS5ncmFpbn0gYnUgJmJ1bGw7ICR7c3RhdGUubG95YWx0eX0lPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZW5kLWFjdGlvbnNcIj5cbiAgICAgICAgJHtpc1ZpY3RvcnkgPyAnPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tZm9yZXN0XCIgaWQ9XCJidG4tZW5kbGVzc1wiPkNvbnRpbnVlIEVuZGxlc3MgTW9kZTwvYnV0dG9uPicgOiAnJ31cbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeVwiIGlkPVwiYnRuLXJlc3RhcnRcIj5CZWdpbiBOZXcgQ2hyb25pY2xlPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuXG4gICAgY29uc3QgcmVzdGFydEJ0biA9IHRoaXMuZW5kQ2FyZC5xdWVyeVNlbGVjdG9yKCcjYnRuLXJlc3RhcnQnKSE7XG4gICAgcmVzdGFydEJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2FsbGJhY2tzLm9uUmVzdGFydCgpKTtcblxuICAgIGNvbnN0IGVuZGxlc3NCdG4gPSB0aGlzLmVuZENhcmQucXVlcnlTZWxlY3RvcignI2J0bi1lbmRsZXNzJyk7XG4gICAgaWYgKGVuZGxlc3NCdG4pIHtcbiAgICAgIGVuZGxlc3NCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNhbGxiYWNrcy5vbkNvbnRpbnVlRW5kbGVzcygpKTtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDQW5CLHNCQUFtQjs7O0FDNERuQixNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1YsbUJBQU8sR0FBRztBQUFBLFVBQ1o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0g7QUFFQSxXQUFTLGlCQUFvQixLQUFhLGNBQW9CO0FBQzVELFFBQUk7QUFDRixZQUFNLE1BQU0sV0FBVyxjQUFjLFFBQVEsR0FBRztBQUNoRCxVQUFJLFFBQVEsUUFBUSxRQUFRLE9BQVcsUUFBTztBQUM5QyxhQUFPLEtBQUssTUFBTSxHQUFHO0FBQUEsSUFDdkIsUUFBUTtBQUNOLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUVBLFdBQVMsa0JBQWtCLEtBQWEsT0FBc0I7QUFDNUQsUUFBSTtBQUNGLFVBQUksVUFBVSxRQUFXO0FBQ3ZCLG1CQUFXLGNBQWMsV0FBVyxHQUFHO0FBQ3ZDO0FBQUEsTUFDRjtBQUNBLFlBQU0sYUFBYSxLQUFLLFVBQVUsS0FBSztBQUN2QyxVQUFJLGVBQWUsUUFBVztBQUM1QixtQkFBVyxjQUFjLFFBQVEsS0FBSyxVQUFVO0FBQUEsTUFDbEQ7QUFBQSxJQUNGLFFBQVE7QUFBQSxJQUVSO0FBQUEsRUFDRjtBQU1BLGlCQUFzQixVQUFhLEtBQWEsY0FBNkI7QUFDM0UsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsY0FBTSxRQUFRLE1BQU07QUFBQSxVQUFnQjtBQUFBLFVBQVMsTUFDM0MsUUFBUSxJQUFPLEtBQUssWUFBWTtBQUFBLFFBQ2xDO0FBQ0EsZUFBTyxVQUFVLFFBQVEsVUFBVSxTQUFZLGVBQWU7QUFBQSxNQUNoRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxXQUFPLGlCQUFpQixLQUFLLFlBQVk7QUFBQSxFQUMzQztBQU1BLGlCQUFzQixVQUFhLEtBQWEsT0FBc0I7QUFDcEUsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsZUFBTyxNQUFNLGdCQUFnQixTQUFTLE1BQU0sUUFBUSxJQUFJLEtBQUssS0FBSyxDQUFDO0FBQUEsTUFDckUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0Esc0JBQWtCLEtBQUssS0FBSztBQUM1QixXQUFPO0FBQUEsRUFDVDs7O0FDeEZBLFdBQVMsUUFBUSxHQUFtQjtBQUNsQyxXQUFPLE9BQU8sU0FBUyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUk7QUFBQSxFQUM1RDtBQUVBLGlCQUFlLGNBQWMsS0FBc0M7QUFDakUsVUFBTSxNQUFNLE1BQU0sVUFBMEIsS0FBSyxJQUFJO0FBQ3JELFdBQU8sT0FBTyxRQUFRLFlBQVksTUFBTTtBQUFBLEVBQzFDO0FBRUEsV0FBUyxlQUFlLEtBQWEsT0FBc0I7QUFDekQsU0FBSyxVQUFVLEtBQUssS0FBSztBQUFBLEVBQzNCO0FBR08sV0FBUyxZQUFZLFVBQXdCLENBQUMsR0FBaUI7QUFDcEUsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxRQUFRLFFBQVEsUUFBUSxTQUFTLEtBQUs7QUFDMUMsVUFBTSxpQkFBaUIsUUFBUTtBQUMvQixVQUFNLHFCQUFxQixLQUFLLElBQUksR0FBRyxRQUFRLHNCQUFzQixFQUFFO0FBQ3ZFLFVBQU0sTUFBTSxRQUFRLFFBQVEsTUFBTSxZQUFZLElBQUk7QUFFbEQsUUFBSSxNQUEyQjtBQUMvQixRQUFJLGFBQThCO0FBQ2xDLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFdBQVc7QUFDZixRQUFJLG9CQUFvQjtBQUV4QixVQUFNLFdBQVcsb0JBQUksSUFBeUI7QUFDOUMsVUFBTSxVQUFVLG9CQUFJLElBQXlCO0FBQzdDLFVBQU0sZUFBZSxvQkFBSSxJQUEyQjtBQUNwRCxVQUFNLGlCQUFpQixvQkFBSSxJQUFZO0FBQ3ZDLFVBQU0saUJBQWlCLG9CQUFJLElBQXlDO0FBQ3BFLFVBQU0sWUFBWSxvQkFBSSxJQUFvQjtBQUUxQyxRQUFJLGFBSU87QUFDWCxRQUFJLGFBQXlEO0FBQzdELFFBQUksZ0JBQStCO0FBQ25DLFFBQUksZ0JBQWdCO0FBRXBCLFFBQUksZ0JBQWdCO0FBQ2xCLFdBQUssY0FBYyxjQUFjLEVBQUUsS0FBSyxDQUFDLFVBQVU7QUFDakQsWUFBSSxDQUFDLFlBQVksQ0FBQyxxQkFBcUIsVUFBVSxNQUFNO0FBQ3JELGtCQUFRO0FBQ1Isb0JBQVU7QUFBQSxRQUNaO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsWUFBa0I7QUFDekIsVUFBSSxXQUFZLFlBQVcsS0FBSyxRQUFRLFFBQVEsSUFBSTtBQUNwRCxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFDbEMsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQUEsSUFDcEM7QUFFQSxhQUFTLGdCQUFxQztBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUNyQixVQUFJLElBQUssUUFBTztBQUNoQixZQUFNLE9BQ0osUUFBUSxrQkFDUCxNQUFNO0FBQ0wsY0FBTSxXQUNKLFdBQVcsZ0JBQ1YsV0FDRTtBQUNMLFlBQUksQ0FBQyxTQUFVLE9BQU0sSUFBSSxNQUFNLDBCQUEwQjtBQUN6RCxlQUFPLElBQUksU0FBUztBQUFBLE1BQ3RCO0FBQ0YsVUFBSTtBQUNGLGNBQU0sS0FBSztBQUNYLHFCQUFhLElBQUksV0FBVztBQUM1QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsbUJBQVcsUUFBUSxJQUFJLFdBQVc7QUFDbEMsa0JBQVU7QUFDVixlQUFPO0FBQUEsTUFDVCxRQUFRO0FBQ04sY0FBTTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLFdBQVcsS0FBZ0Q7QUFDeEUsVUFBSTtBQUVGLGNBQU0sTUFBTSxNQUFNLE1BQU0sT0FBTyxHQUFHLENBQUM7QUFDbkMsWUFBSSxDQUFDLElBQUksR0FBSSxRQUFPO0FBQ3BCLGVBQU8sTUFBTSxJQUFJLFlBQVk7QUFBQSxNQUMvQixRQUFRO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsY0FBYyxVQUErQztBQUMxRSxVQUFJLFNBQVUsUUFBTztBQUNyQixZQUFNLFNBQVMsUUFBUSxJQUFJLFFBQVE7QUFDbkMsVUFBSSxPQUFRLFFBQU87QUFDbkIsWUFBTSxXQUFXLGVBQWUsSUFBSSxRQUFRO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBRXJCLFlBQU0sUUFBUSxZQUFZO0FBQ3hCLFlBQUk7QUFDRixnQkFBTSxjQUFjLGFBQWEsSUFBSSxRQUFRO0FBQzdDLGNBQUksYUFBYTtBQUNmLGtCQUFNO0FBQ04sZ0JBQUksU0FBVSxRQUFPO0FBQ3JCLGtCQUFNLFlBQVksUUFBUSxJQUFJLFFBQVE7QUFDdEMsZ0JBQUksVUFBVyxRQUFPO0FBQUEsVUFDeEI7QUFDQSxnQkFBTSxXQUFXLGNBQWM7QUFDL0IsY0FBSSxDQUFDLFNBQVUsUUFBTztBQUN0QixjQUFJLFFBQVEsU0FBUyxJQUFJLFFBQVE7QUFDakMsY0FBSSxDQUFDLE9BQU87QUFDVixnQkFBSSxlQUFlLElBQUksUUFBUSxFQUFHLFFBQU87QUFDekMsa0JBQU0sVUFBVSxNQUFNLFdBQVcsUUFBUTtBQUN6QyxnQkFBSSxDQUFDLFdBQVcsU0FBVSxRQUFPO0FBQ2pDLG9CQUFRO0FBQUEsVUFDVjtBQUVBLGdCQUFNLE1BQU0sTUFBTSxTQUFTLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3pELGNBQUksU0FBVSxRQUFPO0FBQ3JCLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixrQkFBUSxJQUFJLFVBQVUsR0FBRztBQUN6QixpQkFBTztBQUFBLFFBQ1QsUUFBUTtBQUNOLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixpQkFBTztBQUFBLFFBQ1QsVUFBRTtBQUNBLHlCQUFlLE9BQU8sUUFBUTtBQUFBLFFBQ2hDO0FBQUEsTUFDRixHQUFHO0FBQ0gscUJBQWUsSUFBSSxVQUFVLElBQUk7QUFDakMsYUFBTztBQUFBLElBQ1Q7QUFFQSxhQUFTLFFBQVEsU0FBUyxHQUFTO0FBQ2pDO0FBQ0EsbUJBQWE7QUFDYixzQkFBZ0I7QUFDaEIsVUFBSSxDQUFDLFdBQVk7QUFDakIsWUFBTSxTQUFTO0FBQ2YsbUJBQWE7QUFDYixVQUFJO0FBQ0YsWUFBSSxTQUFTLEtBQUssT0FBTyxPQUFPLEtBQUssS0FBSyx5QkFBeUI7QUFDakUsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixDQUFDO0FBQzFDLGlCQUFPLEtBQUssS0FBSyxpQkFBaUIsT0FBTyxLQUFLLEtBQUssT0FBTyxDQUFDO0FBQzNELGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsR0FBRyxJQUFJLFNBQVMsR0FBSTtBQUM3RCxpQkFBTyxPQUFPLEtBQUssSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUN0QyxPQUFPO0FBQ0wsaUJBQU8sT0FBTyxLQUFLO0FBQUEsUUFDckI7QUFBQSxNQUNGLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUVBLGFBQVMsWUFBWSxLQUFhLE1BQXNCLEtBQW1CO0FBQ3pFLHNCQUFnQjtBQUNoQixXQUFLLGNBQWMsR0FBRyxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQ3ZDLFlBQUksUUFBUSxpQkFBaUIsa0JBQWtCLEtBQUs7QUFDbEQsMEJBQWdCO0FBQUEsUUFDbEI7QUFDQSxZQUFJLFlBQVksUUFBUSxpQkFBaUIsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFNBQVM7QUFDcEU7QUFBQSxRQUNGO0FBQ0EsWUFBSSxJQUFJLFVBQVUsYUFBYTtBQUM3Qix1QkFBYSxFQUFDLEtBQUssS0FBSTtBQUN2QjtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsY0FBTSxPQUFPLElBQUksV0FBVztBQUM1QixjQUFNLFlBQVksUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxlQUFPLFNBQVM7QUFDaEIsZUFBTyxPQUFPLEtBQUssUUFBUTtBQUMzQixlQUFPLFFBQVEsSUFBSTtBQUNuQixhQUFLLFFBQVEsT0FBTztBQUNwQixjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLENBQUM7QUFDM0MsWUFBSSxTQUFTLEtBQUssS0FBSyxLQUFLLHlCQUF5QjtBQUNuRCxnQkFBTSxJQUFJLElBQUk7QUFDZCxlQUFLLEtBQUssaUJBQWlCLEdBQUcsQ0FBQztBQUMvQixlQUFLLEtBQUssd0JBQXdCLFdBQVcsSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUNoRSxPQUFPO0FBQ0wsZUFBSyxLQUFLLFFBQVE7QUFBQSxRQUNwQjtBQUNBLGVBQU8sVUFBVSxNQUFNO0FBQ3JCLGNBQUksWUFBWSxXQUFXLFFBQVE7QUFDakMseUJBQWE7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUNBLGVBQU8sTUFBTTtBQUNiLHFCQUFhLEVBQUMsS0FBSyxRQUFRLEtBQUk7QUFBQSxNQUNqQyxDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsUUFBUSxVQUFrQixPQUF1QixDQUFDLEdBQVM7QUFDbEUsVUFBSSxTQUFVO0FBQ2QsVUFBSSxZQUFZLFFBQVEsWUFBWSxrQkFBa0IsU0FBVTtBQUNoRSxjQUFRLEtBQUssVUFBVSxDQUFDO0FBQ3hCLFlBQU0sTUFBTSxFQUFFO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGFBQWE7QUFDL0MscUJBQWEsRUFBQyxLQUFLLFVBQVUsS0FBSTtBQUNqQztBQUFBLE1BQ0Y7QUFDQSxrQkFBWSxVQUFVLE1BQU0sR0FBRztBQUFBLElBQ2pDO0FBRUEsbUJBQWUsU0FBd0I7QUFDckMsVUFBSSxTQUFVO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFNBQVU7QUFDZixVQUFJLFNBQVMsVUFBVSxhQUFhO0FBQ2xDLFlBQUk7QUFDRixnQkFBTSxTQUFTLE9BQU87QUFBQSxRQUN4QixRQUFRO0FBQ047QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFVBQUksU0FBUyxVQUFVLFdBQVc7QUFDaEMsY0FBTSxNQUFNO0FBQ1osWUFBSSxjQUFjLENBQUMsVUFBVTtBQUMzQixnQkFBTSxFQUFDLEtBQUssS0FBSSxJQUFJO0FBQ3BCLHVCQUFhO0FBQ2Isc0JBQVksS0FBSyxNQUFNLGFBQWE7QUFBQSxRQUN0QztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsVUFBTSxRQUFRLElBQUksZ0JBQWdCO0FBQ2xDLFVBQU0sTUFBTyxXQUFpQztBQUM5QyxRQUFJLEtBQUssa0JBQWtCO0FBQ3pCLFlBQU0sWUFBWSxNQUFNO0FBQ3RCLGFBQUssT0FBTztBQUFBLE1BQ2Q7QUFDQSxVQUFJLGlCQUFpQixlQUFlLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQ3JFLFVBQUksaUJBQWlCLFdBQVcsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFBQSxJQUNuRTtBQUVBLFdBQU87QUFBQSxNQUNMLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBO0FBQUEsTUFDQSxNQUFNLEtBQUssUUFBUTtBQUNqQixZQUFJLFNBQVUsUUFBTyxFQUFDLFFBQVEsQ0FBQyxHQUFHLFFBQVEsT0FBTyxLQUFLLE1BQU0sRUFBQztBQUM3RCxjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sUUFBUTtBQUFBLFVBQ1osT0FBTyxRQUFRLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQyxLQUFLLEdBQUcsTUFBTTtBQUN6QywyQkFBZSxJQUFJLEdBQUc7QUFDdEIsa0JBQU0sUUFBUSxZQUFZO0FBQ3hCLG9CQUFNLFFBQVEsTUFBTSxXQUFXLEdBQUc7QUFDbEMsa0JBQUksQ0FBQyxTQUFTLFVBQVU7QUFDdEIsdUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxjQUNGO0FBQ0Esa0JBQUksS0FBSztBQUNQLG9CQUFJO0FBQ0Ysd0JBQU0sTUFBTSxNQUFNLElBQUksZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDcEQsc0JBQUksVUFBVTtBQUNaLDJCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsa0JBQ0Y7QUFDQSwwQkFBUSxJQUFJLEtBQUssR0FBRztBQUNwQix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGLFFBQVE7QUFDTix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGO0FBQUEsY0FDRjtBQUNBLHVCQUFTLElBQUksS0FBSyxLQUFLO0FBQ3ZCLHFCQUFPLEtBQUssR0FBRztBQUFBLFlBQ2pCLEdBQUc7QUFDSCxrQkFBTSxVQUFVLEtBQUssUUFBUSxNQUFNO0FBQ2pDLGtCQUFJLGFBQWEsSUFBSSxHQUFHLE1BQU0sU0FBUztBQUNyQyw2QkFBYSxPQUFPLEdBQUc7QUFBQSxjQUN6QjtBQUFBLFlBQ0YsQ0FBQztBQUNELHlCQUFhLElBQUksS0FBSyxPQUFPO0FBQzdCLG1CQUFPO0FBQUEsVUFDVCxDQUFDO0FBQUEsUUFDSDtBQUNBLGVBQU8sRUFBQyxRQUFRLE9BQU07QUFBQSxNQUN4QjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxRQUFRLFVBQVUsT0FBTyxDQUFDLEdBQUc7QUFDM0IsWUFBSSxZQUFZLE1BQU87QUFDdkIsY0FBTSxXQUFXLGNBQWM7QUFDL0IsWUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGVBQWUsQ0FBQyxRQUFTO0FBQzdELGNBQU0sU0FBUyxLQUFLLFlBQVk7QUFDaEMsY0FBTSxJQUFJLElBQUk7QUFDZCxjQUFNLE9BQU8sVUFBVSxJQUFJLFFBQVE7QUFDbkMsWUFBSSxTQUFTLEtBQUssU0FBUyxVQUFhLElBQUksT0FBTyxPQUFRO0FBQzNELGtCQUFVLElBQUksVUFBVSxDQUFDO0FBRXpCLGFBQUssY0FBYyxRQUFRLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDNUMsY0FBSSxZQUFZLFNBQVMsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFFBQVM7QUFDdEQsZ0JBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxnQkFBTSxPQUFPLElBQUksV0FBVztBQUM1QixpQkFBTyxTQUFTO0FBQ2hCLGdCQUFNLFdBQVcsS0FBSyxRQUFRO0FBQzlCLGdCQUFNLFNBQVMsS0FBSyxVQUFVO0FBQzlCLGNBQUksT0FBTyxjQUFjO0FBQ3ZCLG1CQUFPLGFBQWEsUUFDbEIsU0FBUyxJQUNMLEtBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxPQUFPLElBQUksSUFBSSxLQUFLLE1BQU0sSUFDMUQ7QUFBQSxVQUNSO0FBQ0EsZUFBSyxLQUFLLFFBQVEsUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxpQkFBTyxRQUFRLElBQUk7QUFDbkIsZUFBSyxRQUFRLE9BQU87QUFDcEIsaUJBQU8sTUFBTTtBQUFBLFFBQ2YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUNiLDRCQUFvQjtBQUNwQixnQkFBUSxRQUFRLElBQUk7QUFDcEIsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQUEsTUFDMUQ7QUFBQSxNQUNBLGFBQWE7QUFDWCw0QkFBb0I7QUFDcEIsZ0JBQVEsQ0FBQztBQUNULGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUN4RCxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQUEsTUFDZixhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFVBQVU7QUFDUixtQkFBVztBQUNYLGdCQUFRO0FBQ1IsY0FBTSxNQUFNO0FBQ1osY0FBTSxVQUFVO0FBQ2hCLGNBQU07QUFDTixxQkFBYTtBQUNiLGtCQUFVO0FBQ1Ysa0JBQVU7QUFDVixhQUFLLFNBQVMsUUFBUSxFQUFFLE1BQU0sTUFBTTtBQUFBLFFBQUMsQ0FBQztBQUFBLE1BQ3hDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQ3hiQSxNQUFNLFFBQVEsWUFBWTtBQUFBLElBQ3hCLFdBQVc7QUFBQSxJQUNYLFdBQVc7QUFBQSxJQUNYLGdCQUFnQjtBQUFBLElBQ2hCLG9CQUFvQjtBQUFBLEVBQ3RCLENBQUM7QUFFRCxNQUFJLGdCQUFzQztBQUMxQyxNQUFJLGFBQWE7QUFFVixXQUFTLHFCQUFvQztBQUNsRCxRQUFJLENBQUMsZUFBZTtBQUNsQixzQkFBZ0IsTUFDYixLQUFLO0FBQUEsUUFDSixLQUFLO0FBQUEsUUFDTCxNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxTQUFTO0FBQUEsUUFDVCxNQUFNO0FBQUEsUUFDTixPQUFPO0FBQUEsUUFDUCxRQUFRO0FBQUEsUUFDUixNQUFNO0FBQUEsUUFDTixJQUFJO0FBQUEsTUFDTixDQUFDLEVBQ0EsS0FBSyxNQUFNLE1BQVMsRUFDcEIsTUFBTSxNQUFNLE1BQVM7QUFBQSxJQUMxQjtBQUNBLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxvQkFBMEI7QUFDeEMsVUFBTSxPQUFPO0FBQ2IsU0FBSyxtQkFBbUIsRUFBRSxLQUFLLE1BQU07QUFDbkMsVUFBSSxDQUFDLFlBQVk7QUFDZixxQkFBYTtBQUNiLGNBQU0sUUFBUSxPQUFPLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQ2hFO0FBQUEsSUFDRixDQUFDO0FBQUEsRUFDSDtBQUVPLFdBQVMsUUFBUSxNQUFlLE1BQWtFO0FBQ3ZHLFVBQU0sUUFBUSxNQUFNO0FBQUEsTUFDbEIsUUFBUSxNQUFNLFVBQVU7QUFBQSxNQUN4QixNQUFNLE1BQU0sUUFBUTtBQUFBLE1BQ3BCLFFBQVEsTUFBTSxVQUFVO0FBQUEsSUFDMUIsQ0FBQztBQUFBLEVBQ0g7QUFFTyxXQUFTLGtCQUEyQjtBQUN6QyxXQUFPLE1BQU0sV0FBVztBQUFBLEVBQzFCO0FBRU8sV0FBUyxlQUF3QjtBQUN0QyxXQUFPLE1BQU0sUUFBUTtBQUFBLEVBQ3ZCOzs7QUMzQ08sTUFBTSxnQkFBd0M7QUFBQSxJQUNuRCxRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsRUFDVjtBQUVPLE1BQU0sZ0JBQXdDO0FBQUEsSUFDbkQsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLElBQ1IsUUFBUTtBQUFBLEVBQ1Y7QUFFTyxNQUFNLGFBQXlDO0FBQUEsSUFDcEQsT0FBTztBQUFBLE1BQ0wsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLE1BQ1osV0FBVztBQUFBLE1BQ1gsZUFBZTtBQUFBLE1BQ2YsU0FBUztBQUFBLElBQ1g7QUFBQSxJQUNBLE1BQU07QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxNQUNaLFdBQVc7QUFBQSxNQUNYLGVBQWU7QUFBQSxNQUNmLFNBQVM7QUFBQSxJQUNYO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxlQUFlO0FBQUEsTUFDZixTQUFTO0FBQUEsSUFDWDtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGlCQUF5SDtBQUFBLElBQ3BJLEtBQUssRUFBRSxPQUFPLE9BQU8sVUFBVSxXQUFXLFlBQVksR0FBRyxrQkFBa0IsRUFBRTtBQUFBLElBQzdFLFFBQVEsRUFBRSxPQUFPLFFBQVEsVUFBVSxZQUFZLFlBQVksSUFBSSxrQkFBa0IsR0FBRztBQUFBLElBQ3BGLE1BQU0sRUFBRSxPQUFPLFNBQVMsVUFBVSxZQUFZLFlBQVksSUFBSSxrQkFBa0IsSUFBSTtBQUFBLEVBQ3RGO0FBRU8sTUFBTSxjQUE0RjtBQUFBLElBQ3ZHLEdBQUcsRUFBRSxPQUFPLGFBQWEsTUFBTSxNQUFNLGtCQUFrQixFQUFFO0FBQUEsSUFDekQsR0FBRyxFQUFFLE9BQU8sYUFBYSxNQUFNLE1BQU0sa0JBQWtCLEdBQUc7QUFBQSxJQUMxRCxHQUFHLEVBQUUsT0FBTyxhQUFhLE1BQU0sTUFBTSxrQkFBa0IsR0FBRztBQUFBLEVBQzVEO0FBRU8sTUFBTSxvQkFBb0I7QUFDMUIsTUFBTSxjQUFjO0FBQ3BCLE1BQU0sbUJBQW1CO0FBQ3pCLE1BQU0scUJBQXFCO0FBRTNCLFdBQVMsb0JBQW9CLE1BQXNCO0FBQ3hELFdBQU8sS0FBSyxPQUFPO0FBQUEsRUFDckI7QUFFTyxXQUFTLHFCQUFpQztBQUMvQyxXQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsTUFDUixNQUFNO0FBQUEsTUFDTixhQUFhO0FBQUEsTUFDYixhQUFhO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixPQUFPO0FBQUEsTUFDUCxPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixTQUFTO0FBQUEsTUFDVCxlQUFlO0FBQUEsTUFDZixTQUFTO0FBQUEsTUFDVCxXQUFXO0FBQUEsTUFDWCxXQUFXLG9CQUFvQixDQUFDO0FBQUEsTUFDaEMsYUFBYTtBQUFBLE1BQ2IsT0FBTztBQUFBLE1BQ1AscUJBQXFCO0FBQUEsTUFDckIsd0JBQXdCO0FBQUEsTUFDeEIsY0FBYztBQUFBLE1BQ2QsUUFBUTtBQUFBLFFBQ04sRUFBRSxJQUFJLGVBQWUsTUFBTSxlQUFlLE1BQU0sU0FBUyxVQUFVLElBQUksa0JBQWtCLEdBQUcsV0FBVyxFQUFFO0FBQUEsUUFDekcsRUFBRSxJQUFJLGNBQWMsTUFBTSxjQUFjLE1BQU0sUUFBUSxVQUFVLElBQUksa0JBQWtCLEdBQUcsV0FBVyxFQUFFO0FBQUEsUUFDdEcsRUFBRSxJQUFJLGVBQWUsTUFBTSxlQUFlLE1BQU0sVUFBVSxVQUFVLElBQUksa0JBQWtCLEdBQUcsV0FBVyxFQUFFO0FBQUEsTUFDNUc7QUFBQSxNQUNBLFdBQVc7QUFBQSxRQUNUO0FBQUEsVUFDRSxNQUFNO0FBQUEsVUFDTixRQUFRO0FBQUEsVUFDUixNQUFNO0FBQUEsVUFDTixNQUFNO0FBQUEsUUFDUjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGFBQWE7QUFBQSxNQUNiLGdCQUFnQjtBQUFBLElBQ2xCO0FBQUEsRUFDRjtBQUVPLFdBQVMsaUJBQWlCLE9BQTRCO0FBQzNELFFBQUksTUFBTSxTQUFTLFNBQVUsUUFBTztBQUNwQyxXQUFPLE1BQU0sV0FBVyxNQUFNLE1BQU0sb0JBQW9CO0FBQUEsRUFDMUQ7QUFFTyxXQUFTLHNCQUFzQixrQkFBa0M7QUFDdEUsUUFBSSxvQkFBb0IsRUFBRyxRQUFPO0FBQ2xDLFFBQUkscUJBQXFCLEVBQUcsUUFBTztBQUNuQyxRQUFJLHFCQUFxQixFQUFHLFFBQU87QUFDbkMsV0FBTztBQUFBLEVBQ1Q7QUFFTyxXQUFTLHVCQUF1QixPQUFtQixPQUEyQjtBQUNuRixVQUFNLE9BQU8sV0FBVyxNQUFNLElBQUk7QUFDbEMsUUFBSSxLQUFLLGNBQWMsRUFBRyxRQUFPO0FBRWpDLFVBQU0saUJBQWlCLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxLQUFLLE9BQVEsTUFBTSxXQUFXLE1BQU8sSUFBSSxDQUFDO0FBQ3pGLFVBQU0sZ0JBQWdCLHNCQUFzQixNQUFNLGdCQUFnQjtBQUNsRSxVQUFNLGNBQWMsWUFBWSxNQUFNLFNBQVMsRUFBRSxPQUFPLEtBQUssSUFBSSxNQUFNLEtBQUssSUFBSSxNQUFNLE1BQU0sUUFBUSxFQUFFLENBQUM7QUFDdkcsVUFBTSxhQUFhLE9BQVEsTUFBTSxnQkFBZ0IsTUFBTztBQUV4RCxXQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxLQUFLLFlBQVksaUJBQWlCLGdCQUFnQixjQUFjLFVBQVUsQ0FBQztBQUFBLEVBQzNHO0FBRU8sV0FBUyx5QkFBeUIsT0FBMkI7QUFDbEUsVUFBTSxXQUFXLE1BQU0sT0FBTyxPQUFPLENBQUMsS0FBSyxNQUFNLE1BQU0sdUJBQXVCLE9BQU8sQ0FBQyxHQUFHLENBQUM7QUFDMUYsVUFBTSxXQUFXLGVBQWUsTUFBTSxPQUFPLEVBQUU7QUFDL0MsV0FBTyxXQUFXO0FBQUEsRUFDcEI7QUFFTyxXQUFTLG9CQUFvQixPQUFtQixRQUFvQztBQUN6RixRQUFJLFdBQVcsT0FBUSxRQUFPLE1BQU0sUUFBUTtBQUM1QyxRQUFJLFdBQVcsT0FBUSxRQUFPLE1BQU07QUFDcEMsV0FBTztBQUFBLEVBQ1Q7QUFFQSxXQUFTLE1BQU0sR0FBVyxLQUFhLEtBQXFCO0FBQzFELFdBQU8sS0FBSyxJQUFJLEtBQUssS0FBSyxJQUFJLEtBQUssQ0FBQyxDQUFDO0FBQUEsRUFDdkM7QUFFQSxXQUFTLGNBQWMsT0FBbUIsTUFBYyxNQUFvQztBQUMxRixVQUFNLFVBQVUsUUFBUTtBQUFBLE1BQ3RCLE1BQU0sTUFBTTtBQUFBLE1BQ1osUUFBUSxNQUFNO0FBQUEsTUFDZDtBQUFBLE1BQ0E7QUFBQSxJQUNGLENBQUM7QUFDRCxRQUFJLE1BQU0sVUFBVSxTQUFTLElBQUk7QUFDL0IsWUFBTSxVQUFVLFNBQVM7QUFBQSxJQUMzQjtBQUFBLEVBQ0Y7QUFFTyxXQUFTLGdCQUFnQixPQUFtQixTQUEyQixNQUF5QjtBQUNyRyxVQUFNLFFBQVEsTUFBTSxPQUFPLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxPQUFPO0FBQ3ZELFFBQUksQ0FBQyxNQUFPLFFBQU87QUFDbkIsUUFBSSxNQUFNLFdBQVcsU0FBVSxRQUFPO0FBQ3RDLFVBQU0sT0FBTztBQUNiLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxXQUFXLE9BQW1CLE1BQXlCO0FBQ3JFLFVBQU0sVUFBVTtBQUFBLEVBQ2xCO0FBRU8sV0FBUyxhQUFhLE9BQW1CLE1BQXVCO0FBQ3JFLFVBQU0sWUFBWTtBQUFBLEVBQ3BCO0FBRU8sV0FBUyxnQkFBZ0IsT0FBcUQ7QUFDbkYsUUFBSSxNQUFNLGlCQUFpQixLQUFLO0FBQzlCLGFBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxpREFBaUQ7QUFBQSxJQUNoRjtBQUNBLFFBQUksTUFBTSxRQUFRLG1CQUFtQjtBQUNuQyxhQUFPLEVBQUUsSUFBSSxPQUFPLFNBQVMsUUFBUSxpQkFBaUIsbURBQW1EO0FBQUEsSUFDM0c7QUFDQSxVQUFNLFNBQVM7QUFDZixVQUFNLGdCQUFnQixNQUFNLE1BQU0sZ0JBQWdCLGFBQWEsR0FBRyxHQUFHO0FBQ3JFLGtCQUFjLE9BQU8saUNBQWlDLE1BQU0sYUFBYSxvQkFBb0IsaUJBQWlCLGNBQWMsTUFBTTtBQUNsSSxXQUFPLEVBQUUsSUFBSSxNQUFNLFNBQVMseUJBQXlCLE1BQU0sYUFBYSxLQUFLO0FBQUEsRUFDL0U7QUFFTyxXQUFTLG1CQUFtQixPQUFxRDtBQUN0RixRQUFJLE1BQU0sV0FBVyxVQUFVO0FBQzdCLGFBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxtRUFBbUU7QUFBQSxJQUNsRztBQUNBLFFBQUksTUFBTSxxQkFBcUI7QUFDN0IsYUFBTyxFQUFFLElBQUksT0FBTyxTQUFTLDZEQUE2RDtBQUFBLElBQzVGO0FBQ0EsUUFBSSxNQUFNLFFBQVEsa0JBQWtCO0FBQ2xDLGFBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyxRQUFRLGdCQUFnQiw4Q0FBOEM7QUFBQSxJQUNyRztBQUNBLFVBQU0sU0FBUztBQUNmLFVBQU0sVUFBVSxNQUFNLE1BQU0sVUFBVSxvQkFBb0IsR0FBRyxHQUFHO0FBQ2hFLFVBQU0sc0JBQXNCO0FBQzVCLFVBQU0sU0FBUztBQUNmLGtCQUFjLE9BQU8seURBQXlELE1BQU0sT0FBTyxNQUFNLE1BQU07QUFDdkcsV0FBTyxFQUFFLElBQUksTUFBTSxTQUFTLGtDQUFrQyxrQkFBa0IsS0FBSztBQUFBLEVBQ3ZGO0FBRU8sV0FBUyxzQkFBc0IsT0FBbUIsUUFBOEQ7QUFDckgsUUFBSSxNQUFNLFdBQVcsVUFBVTtBQUM3QixhQUFPLEVBQUUsSUFBSSxPQUFPLFNBQVMsb0VBQW9FO0FBQUEsSUFDbkc7QUFDQSxVQUFNLE9BQU8sb0JBQW9CLE9BQU8sTUFBTTtBQUM5QyxRQUFJLE1BQU0sUUFBUSxNQUFNO0FBQ3RCLGFBQU8sRUFBRSxJQUFJLE9BQU8sU0FBUyx5Q0FBeUMsSUFBSSxRQUFRO0FBQUEsSUFDcEY7QUFDQSxVQUFNLFNBQVM7QUFDZixVQUFNLHlCQUF5QjtBQUMvQixVQUFNLGVBQWU7QUFFckIsUUFBSSxXQUFXLFFBQVE7QUFDckIsWUFBTSxVQUFVLE1BQU0sTUFBTSxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQy9DLG9CQUFjLE9BQU8sNENBQTRDLElBQUkseUNBQXlDLE1BQU07QUFDcEgsYUFBTyxFQUFFLElBQUksTUFBTSxTQUFTLG9DQUFvQyxJQUFJLHFCQUFxQjtBQUFBLElBQzNGO0FBQ0EsUUFBSSxXQUFXLFFBQVE7QUFDckIsWUFBTSxVQUFVLE1BQU0sTUFBTSxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQy9DLG9CQUFjLE9BQU8sK0JBQStCLElBQUkseURBQXlELE1BQU07QUFDdkgsYUFBTyxFQUFFLElBQUksTUFBTSxTQUFTLHdCQUF3QixJQUFJLHFCQUFxQjtBQUFBLElBQy9FO0FBQ0EsVUFBTSxVQUFVLE1BQU0sTUFBTSxVQUFVLElBQUksR0FBRyxHQUFHO0FBQ2hELGtCQUFjLE9BQU8sbUZBQW1GLEtBQUs7QUFDN0csV0FBTyxFQUFFLElBQUksTUFBTSxTQUFTLGtDQUFrQztBQUFBLEVBQ2hFO0FBRU8sV0FBUyxjQUFjLE9BQXVDO0FBQ25FLFVBQU0sVUFBb0IsQ0FBQztBQUMzQixRQUFJLGVBQWU7QUFDbkIsUUFBSSxZQUFZO0FBQ2hCLFFBQUksWUFBWTtBQUNoQixRQUFJLE9BQW1DO0FBQ3ZDLFFBQUksV0FBVztBQUVmLFVBQU0sZ0JBQWdCLE1BQU07QUFHNUIsVUFBTSxhQUFhLGVBQWUsTUFBTSxPQUFPLEVBQUU7QUFDakQsVUFBTSxlQUFlLFlBQVksTUFBTSxTQUFTLEVBQUU7QUFDbEQsVUFBTSxZQUFZLE1BQU0sT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLFNBQVMsUUFBUTtBQUM5RCxVQUFNLGVBQWUsWUFBWSxJQUFJO0FBQ3JDLFVBQU0sb0JBQW9CLGFBQWEsZUFBZTtBQUV0RCxRQUFJLGtCQUFrQixVQUFVO0FBRTlCLFlBQU0sVUFBVSxNQUFNLE1BQU0sVUFBVSxtQkFBbUIsR0FBRyxHQUFHO0FBQy9ELGlCQUFXLEtBQUssTUFBTSxRQUFRO0FBQzVCLFlBQUksRUFBRSxTQUFTLFVBQVU7QUFDdkIsWUFBRSxtQkFBbUI7QUFBQSxRQUN2QixPQUFPO0FBQ0wsWUFBRSxvQkFBb0I7QUFBQSxRQUN4QjtBQUFBLE1BQ0Y7QUFDQSxZQUFNLFNBQVM7QUFDZixpQkFBVywwQkFBMEIsTUFBTSxJQUFJO0FBQy9DLGNBQVEsS0FBSyxvREFBb0Q7QUFDakUsVUFBSSxDQUFDLFdBQVc7QUFDZCxnQkFBUSxLQUFLLHlFQUFvRTtBQUNqRixlQUFPO0FBQUEsTUFDVCxPQUFPO0FBQ0wsZ0JBQVEsS0FBSywrREFBK0Q7QUFBQSxNQUM5RTtBQUNBLFVBQUksc0JBQXNCLEdBQUc7QUFDM0IsZ0JBQVEsS0FBSywrQ0FBK0Msb0JBQW9CLElBQUksTUFBTSxFQUFFLEdBQUcsaUJBQWlCLElBQUk7QUFBQSxNQUN0SDtBQUNBLG9CQUFjLE9BQU8sUUFBUSxLQUFLLEdBQUcsR0FBRyxJQUFJO0FBQUEsSUFDOUMsV0FBVyxrQkFBa0IsVUFBVTtBQUVyQyxZQUFNLFVBQVUsTUFBTSxNQUFNLFVBQVUsbUJBQW1CLEdBQUcsR0FBRztBQUMvRCxZQUFNLHNCQUFzQjtBQUU1QixpQkFBVyxLQUFLLE1BQU0sUUFBUTtBQUM1QixjQUFNLElBQUksdUJBQXVCLE9BQU8sQ0FBQztBQUN6QyxVQUFFLFlBQVk7QUFDZCx3QkFBZ0I7QUFFaEIsY0FBTSxRQUFRLFdBQVcsRUFBRSxJQUFJLEVBQUU7QUFDakMsVUFBRSxXQUFXLE1BQU0sRUFBRSxXQUFXLE9BQU8sR0FBRyxHQUFHO0FBQUEsTUFDL0M7QUFFQSxZQUFNLFdBQVcsZUFBZSxNQUFNLE9BQU8sRUFBRTtBQUMvQyxzQkFBZ0I7QUFDaEIsWUFBTSxTQUFTO0FBQ2YsWUFBTSxnQkFBZ0IsTUFBTSxNQUFNLGdCQUFnQixJQUFJLElBQUksR0FBRztBQUc3RCxVQUFJLE1BQU0sU0FBUyxNQUFNLFdBQVc7QUFDbEMsY0FBTSxTQUFTLE1BQU07QUFDckIsb0JBQVk7QUFDWixjQUFNLFNBQVMsTUFBTSxLQUFLLE1BQU0sZUFBZSxDQUFDLElBQUksTUFBTTtBQUMxRCxnQkFBUSxLQUFLLFVBQVUsWUFBWSxjQUFjLFFBQVEsaUJBQWlCO0FBQzFFLGdCQUFRLEtBQUssd0JBQXdCLE1BQU0sU0FBUyxpQ0FBaUM7QUFDckYsZUFBTztBQUFBLE1BQ1QsT0FBTztBQUNMLG9CQUFZO0FBQ1osY0FBTSxRQUFRO0FBQ2QsY0FBTSxlQUFlO0FBQ3JCLGdCQUFRLEtBQUssVUFBVSxZQUFZLGtDQUE2QixNQUFNLFNBQVMsWUFBWTtBQUMzRixnQkFBUSxLQUFLLDZDQUE2QyxNQUFNLFdBQVcsY0FBYztBQUN6RixlQUFPO0FBQUEsTUFDVDtBQUdBLGtCQUFZLHVCQUF1QixPQUFPLE9BQU87QUFFakQsWUFBTSxTQUFTO0FBQ2YsaUJBQVcseUJBQW9CLFlBQVk7QUFDM0Msb0JBQWMsT0FBTyxRQUFRLEtBQUssR0FBRyxHQUFHLElBQUk7QUFBQSxJQUM5QyxXQUFXLGtCQUFrQixVQUFVO0FBRXJDLFlBQU0sVUFBVSxNQUFNLE1BQU0sVUFBVSxLQUFLLE1BQU0sb0JBQW9CLEdBQUcsR0FBRyxHQUFHLEdBQUc7QUFDakYsWUFBTSx5QkFBeUI7QUFDL0IsWUFBTSxlQUFlO0FBQ3JCLFlBQU0sZ0JBQWdCLE1BQU0sTUFBTSxnQkFBZ0IsR0FBRyxJQUFJLEdBQUc7QUFDNUQsa0JBQVksdUJBQXVCLE9BQU8sT0FBTztBQUVqRCxZQUFNLFNBQVM7QUFDZixpQkFBVyxnQ0FBZ0MsTUFBTSxJQUFJO0FBQ3JELGNBQVEsS0FBSyxxRkFBcUY7QUFDbEcsYUFBTyxZQUFZLElBQUksUUFBUTtBQUMvQixvQkFBYyxPQUFPLFFBQVEsS0FBSyxHQUFHLEdBQUcsSUFBSTtBQUFBLElBQzlDLE9BQU87QUFFTCxVQUFJLENBQUMsTUFBTSx3QkFBd0I7QUFFakMsY0FBTSxXQUFXLG9CQUFvQixPQUFPLE1BQU07QUFDbEQsWUFBSSxNQUFNLFNBQVMsVUFBVTtBQUMzQixnQ0FBc0IsT0FBTyxNQUFNO0FBQUEsUUFDckMsT0FBTztBQUNMLGdDQUFzQixPQUFPLE1BQU07QUFBQSxRQUNyQztBQUFBLE1BQ0Y7QUFFQSxrQkFBWSx1QkFBdUIsT0FBTyxPQUFPO0FBR2pELFVBQUksTUFBTSxXQUFXLE1BQU0sTUFBTSxRQUFRLE1BQU0sWUFBWSxjQUFjLEdBQUc7QUFDMUUsY0FBTSxTQUFTO0FBQ2YsZ0JBQVEsS0FBSywyRUFBMkU7QUFDeEYsZUFBTztBQUFBLE1BQ1Q7QUFFQSxZQUFNLFFBQVE7QUFDZCxZQUFNLFNBQVM7QUFDZixZQUFNLFlBQVksb0JBQW9CLE1BQU0sSUFBSTtBQUNoRCxZQUFNLHlCQUF5QjtBQUMvQixZQUFNLGVBQWU7QUFDckIsWUFBTSxzQkFBc0I7QUFDNUIsWUFBTSxTQUFTLE1BQU0sTUFBTSxRQUFRO0FBRW5DLGlCQUFXLDRCQUF1QixNQUFNLElBQUk7QUFDNUMsY0FBUSxRQUFRLG9FQUFvRSxNQUFNLElBQUksR0FBRztBQUNqRyxvQkFBYyxPQUFPLFFBQVEsS0FBSyxHQUFHLEdBQUcsSUFBSTtBQUFBLElBQzlDO0FBR0EsUUFBSSxNQUFNLGVBQWUsR0FBRztBQUMxQixZQUFNLFNBQVM7QUFDZixZQUFNLGlCQUFpQjtBQUFBLElBQ3pCLFdBQVcsTUFBTSxTQUFTLEdBQUc7QUFDM0IsWUFBTSxTQUFTO0FBQ2YsWUFBTSxpQkFBaUI7QUFBQSxJQUN6QixXQUFXLENBQUMsTUFBTSxlQUFlLE1BQU0sT0FBTyxNQUFNLGVBQWUsTUFBTSxXQUFXLFdBQVc7QUFDN0YsWUFBTSxTQUFTO0FBQ2YsWUFBTSxTQUFTLE1BQU0sUUFBUSxJQUFJLE1BQU0sVUFBVSxJQUFJLE1BQU0sUUFBUTtBQUFBLElBQ3JFO0FBRUEsVUFBTSxVQUE4QjtBQUFBLE1BQ2xDO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxJQUNGO0FBQ0EsVUFBTSxjQUFjO0FBQ3BCLFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBUyx1QkFBdUIsT0FBbUIsU0FBMkI7QUFDNUUsUUFBSSxPQUFPO0FBQ1gsUUFBSSxNQUFNLFVBQVUsSUFBSTtBQUN0QixhQUFPLEtBQUssSUFBSSxNQUFNLE9BQU8sQ0FBQztBQUFBLElBQ2hDLFdBQVcsTUFBTSxVQUFVLElBQUk7QUFDN0IsYUFBTyxLQUFLLElBQUksTUFBTSxPQUFPLENBQUM7QUFBQSxJQUNoQztBQUNBLFFBQUksT0FBTyxHQUFHO0FBQ1osWUFBTSxTQUFTO0FBQ2YsY0FBUSxLQUFLLEdBQUcsSUFBSSxRQUFRLE9BQU8sSUFBSSxNQUFNLEVBQUUseURBQXlEO0FBQUEsSUFDMUc7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsb0JBQW9CLE9BQXlCO0FBQzNELFVBQU0sY0FBYztBQUNwQixVQUFNLFNBQVM7QUFBQSxFQUNqQjs7O0FDblhPLE1BQU0sV0FBTixNQUFlO0FBQUEsSUFrQ3BCLFlBQW9CLFdBQXlCO0FBQXpCO0FBQ2xCLFdBQUssU0FBUyxXQUFXO0FBQ3pCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssaUJBQWlCO0FBQUEsSUFDeEI7QUFBQSxJQUpvQjtBQUFBLElBakNaLFNBQVMsU0FBUyxlQUFlLFNBQVM7QUFBQSxJQUMxQyxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFFaEQsY0FBYyxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2xELFdBQVcsU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUMvQyxTQUFTLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDM0MsVUFBVSxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzdDLFVBQVUsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM3QyxZQUFZLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDakQsU0FBUyxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzNDLFVBQVUsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM3QyxnQkFBZ0IsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUV0RCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxpQkFBaUIsU0FBUyxlQUFlLGtCQUFrQjtBQUFBLElBQzNELFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUU1QyxrQkFBeUM7QUFBQSxJQUN6QyxrQkFBcUQ7QUFBQSxJQUNyRCxhQUE0QjtBQUFBLElBQzVCLFlBQStCO0FBQUEsSUFDL0Isa0JBQWtCLElBQUksZ0JBQWdCO0FBQUEsSUFRdkMsVUFBZ0I7QUFDckIsV0FBSyxnQkFBZ0IsTUFBTTtBQUMzQixVQUFJLEtBQUssZUFBZSxNQUFNO0FBQzVCLGVBQU8sYUFBYSxLQUFLLFVBQVU7QUFDbkMsYUFBSyxhQUFhO0FBQUEsTUFDcEI7QUFBQSxJQUNGO0FBQUEsSUFFUSxtQkFBeUI7QUFDL0IsWUFBTSxVQUFVLE9BQU8sV0FBVyxtQkFBbUIsRUFBRTtBQUN2RCxXQUFLLGNBQWMsY0FBYyxVQUM3Qiw4REFDQTtBQUFBLElBQ047QUFBQSxJQUVRLG1CQUF5QjtBQUMvQixZQUFNLE1BQU0sRUFBRSxRQUFRLEtBQUssZ0JBQWdCLE9BQU87QUFFbEQsV0FBSyxTQUFTO0FBQUEsUUFDWjtBQUFBLFFBQ0EsQ0FBQyxNQUFNO0FBQ0wsWUFBRSxnQkFBZ0I7QUFDbEIsZUFBSyxVQUFVLFFBQVE7QUFBQSxRQUN6QjtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBR0EsV0FBSyxZQUFZO0FBQUEsUUFDZjtBQUFBLFFBQ0EsQ0FBQyxNQUFNO0FBQ0wsY0FBSSxFQUFFLFdBQVcsS0FBSyxhQUFhO0FBQ2pDLGlCQUFLLFVBQVUsUUFBUTtBQUFBLFVBQ3pCO0FBQUEsUUFDRjtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBRUEsV0FBSyxXQUFXO0FBQUEsUUFDZDtBQUFBLFFBQ0EsTUFBTTtBQUNKLGVBQUssVUFBVSxnQkFBZ0I7QUFBQSxRQUNqQztBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBRUEsV0FBSyxVQUFVO0FBQUEsUUFDYjtBQUFBLFFBQ0EsTUFBTTtBQUNKLGVBQUssYUFBYSxJQUFJO0FBQUEsUUFDeEI7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUVBLFdBQUssZUFBZTtBQUFBLFFBQ2xCO0FBQUEsUUFDQSxNQUFNO0FBQ0osZUFBSyxhQUFhLEtBQUs7QUFBQSxRQUN6QjtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBRUEsV0FBSyxZQUFZO0FBQUEsUUFDZjtBQUFBLFFBQ0EsQ0FBQyxNQUFNO0FBQ0wsY0FBSSxFQUFFLFdBQVcsS0FBSyxZQUFhLE1BQUssYUFBYSxLQUFLO0FBQUEsUUFDNUQ7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUVBLFlBQU0sYUFBYSxNQUFNLEtBQUssS0FBSyxZQUFZLGlCQUFvQyxtQkFBbUIsQ0FBQztBQUN2RyxpQkFBVyxPQUFPLFlBQVk7QUFDNUIsWUFBSTtBQUFBLFVBQ0Y7QUFBQSxVQUNBLE1BQU07QUFDSixrQkFBTSxNQUFNLElBQUksUUFBUTtBQUN4QixpQkFBSyxrQkFBa0I7QUFDdkIsdUJBQVcsS0FBSyxZQUFZO0FBQzFCLGdCQUFFLFVBQVUsT0FBTyxjQUFjLE1BQU0sR0FBRztBQUFBLFlBQzVDO0FBQ0EsZ0JBQUksS0FBSyxVQUFXLE1BQUssaUJBQWlCLEtBQUssU0FBUztBQUFBLFVBQzFEO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBRUEsV0FBSyxRQUFRO0FBQUEsUUFDWDtBQUFBLFFBQ0EsTUFBTTtBQUNKLGdCQUFNLFFBQVEsS0FBSyxVQUFVLGFBQWE7QUFDMUMsZUFBSyxRQUFRLGNBQWMsUUFBUSxlQUFlO0FBQUEsUUFDcEQ7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVPLGNBQWMsT0FBc0I7QUFDekMsV0FBSyxRQUFRLGNBQWMsUUFBUSxlQUFlO0FBQUEsSUFDcEQ7QUFBQSxJQUVPLFVBQVUsU0FBaUIsYUFBYSxNQUFZO0FBQ3pELFdBQUssWUFBWSxjQUFjO0FBQy9CLFdBQUssWUFBWSxVQUFVLElBQUksU0FBUztBQUN4QyxVQUFJLEtBQUssZUFBZSxNQUFNO0FBQzVCLGVBQU8sYUFBYSxLQUFLLFVBQVU7QUFBQSxNQUNyQztBQUNBLFdBQUssYUFBYSxPQUFPLFdBQVcsTUFBTTtBQUN4QyxhQUFLLFlBQVksVUFBVSxPQUFPLFNBQVM7QUFDM0MsYUFBSyxhQUFhO0FBQUEsTUFDcEIsR0FBRyxVQUFVO0FBQUEsSUFDZjtBQUFBLElBRU8sYUFBYSxPQUF1QjtBQUN6QyxZQUFNLE9BQU8sVUFBVSxTQUFZLFFBQVEsS0FBSyxZQUFZLFVBQVUsU0FBUyxRQUFRO0FBQ3ZGLFdBQUssWUFBWSxVQUFVLE9BQU8sVUFBVSxDQUFDLElBQUk7QUFDakQsVUFBSSxRQUFRLEtBQUssV0FBVztBQUMxQixhQUFLLGlCQUFpQixLQUFLLFNBQVM7QUFBQSxNQUN0QztBQUFBLElBQ0Y7QUFBQSxJQUVPLGNBQXVCO0FBQzVCLGFBQU8sQ0FBQyxLQUFLLFlBQVksVUFBVSxTQUFTLFFBQVEsS0FBSyxDQUFDLEtBQUssU0FBUyxVQUFVLFNBQVMsUUFBUTtBQUFBLElBQ3JHO0FBQUEsSUFFTyxhQUFhLElBQWlDO0FBQ25ELFdBQUssa0JBQWtCO0FBQ3ZCLFVBQUksT0FBTyxNQUFNO0FBQ2YsYUFBSyxZQUFZLFVBQVUsT0FBTyxTQUFTO0FBQUEsTUFDN0M7QUFDQSxVQUFJLEtBQUssV0FBVztBQUNsQixhQUFLLGdCQUFnQixLQUFLLFNBQVM7QUFBQSxNQUNyQztBQUFBLElBQ0Y7QUFBQSxJQUVPLGVBQXNDO0FBQzNDLGFBQU8sS0FBSztBQUFBLElBQ2Q7QUFBQSxJQUVPLEtBQUssT0FBeUI7QUFDbkMsV0FBSyxZQUFZO0FBRWpCLFlBQU0sVUFBVSxNQUFNLFdBQVc7QUFDakMsWUFBTSxZQUFZLE1BQU0sV0FBVztBQUNuQyxZQUFNLFFBQVEsTUFBTSxXQUFXLGFBQWEsTUFBTSxXQUFXO0FBRTdELFdBQUssWUFBWSxVQUFVLE9BQU8sVUFBVSxDQUFDLE9BQU87QUFDcEQsV0FBSyxPQUFPLFVBQVUsT0FBTyxVQUFVLE9BQU87QUFDOUMsV0FBSyxVQUFVLFVBQVUsT0FBTyxVQUFVLENBQUMsU0FBUztBQUNwRCxXQUFLLFNBQVMsVUFBVSxPQUFPLFVBQVUsQ0FBQyxLQUFLO0FBRS9DLFVBQUksU0FBUztBQUNYLGFBQUssY0FBYyxVQUFVLElBQUksUUFBUTtBQUN6QyxhQUFLLFlBQVksVUFBVSxJQUFJLFFBQVE7QUFDdkM7QUFBQSxNQUNGO0FBR0EsV0FBSyxZQUFZLE1BQU0sYUFBYSxjQUFjLE1BQU0sTUFBTTtBQUM5RCxXQUFLLFNBQVMsY0FBYyxHQUFHLGNBQWMsTUFBTSxNQUFNLENBQUMsVUFBVSxNQUFNLElBQUk7QUFDOUUsV0FBSyxPQUFPLGNBQWMsTUFBTSxjQUM1QixrQ0FBa0MsTUFBTSxLQUFLLEtBQzdDLFFBQVEsS0FBSyxJQUFJLE1BQU0sTUFBTSxNQUFNLFdBQVcsQ0FBQyxPQUFPLE1BQU0sV0FBVyxtQkFBbUIsTUFBTSxXQUFXO0FBRS9HLFdBQUssUUFBUSxjQUFjLEdBQUcsTUFBTSxLQUFLO0FBQ3pDLFdBQUssUUFBUSxZQUFZLGNBQWMsTUFBTSxTQUFTLE1BQU0sWUFBWSxjQUFjLE1BQU0sUUFBUSxLQUFLLGFBQWEsV0FBVztBQUVqSSxXQUFLLFFBQVEsY0FBYyxHQUFHLE1BQU0sS0FBSztBQUN6QyxXQUFLLFFBQVEsWUFBWSxjQUFjLE1BQU0sU0FBUyxLQUFLLGNBQWMsTUFBTSxTQUFTLElBQUksYUFBYSxXQUFXO0FBRXBILFdBQUssVUFBVSxjQUFjLEdBQUcsTUFBTSxPQUFPO0FBQzdDLFdBQUssVUFBVSxZQUFZLGNBQWMsTUFBTSxXQUFXLEtBQUssY0FBYyxNQUFNLFVBQVUsS0FBSyxhQUFhLFdBQVc7QUFFMUgsV0FBSyxPQUFPLGNBQWMsR0FBRyxNQUFNLGFBQWE7QUFDaEQsV0FBSyxPQUFPLFlBQVksY0FBYyxNQUFNLGlCQUFpQixLQUFLLGNBQWMsTUFBTSxnQkFBZ0IsS0FBSyxhQUFhLFdBQVc7QUFFbkksV0FBSyxRQUFRLGNBQWMsR0FBRyxNQUFNLFNBQVM7QUFDN0MsV0FBSyxRQUFRLFlBQVksY0FBYyxNQUFNLGNBQWMsSUFBSSxhQUFhLEVBQUU7QUFHOUUsVUFBSSxNQUFNLFdBQVcsVUFBVTtBQUM3QixhQUFLLFdBQVcsY0FBYztBQUM5QixhQUFLLFdBQVcsWUFBWTtBQUFBLE1BQzlCLFdBQVcsTUFBTSxXQUFXLFVBQVU7QUFDcEMsYUFBSyxXQUFXLGNBQWM7QUFDOUIsYUFBSyxXQUFXLFlBQVk7QUFBQSxNQUM5QixXQUFXLE1BQU0sV0FBVyxVQUFVO0FBQ3BDLGFBQUssV0FBVyxjQUFjO0FBQzlCLGFBQUssV0FBVyxZQUFZO0FBQUEsTUFDOUIsV0FBVyxDQUFDLE1BQU0sd0JBQXdCO0FBQ3hDLGFBQUssV0FBVyxjQUFjO0FBQzlCLGFBQUssV0FBVyxZQUFZO0FBQUEsTUFDOUIsT0FBTztBQUNMLGFBQUssV0FBVyxjQUFjLGFBQWEsTUFBTSxPQUFPLENBQUM7QUFDekQsYUFBSyxXQUFXLFlBQVk7QUFBQSxNQUM5QjtBQUVBLFdBQUssZ0JBQWdCLEtBQUs7QUFDMUIsV0FBSyxnQkFBZ0IsS0FBSztBQUMxQixVQUFJLENBQUMsS0FBSyxZQUFZLFVBQVUsU0FBUyxRQUFRLEdBQUc7QUFDbEQsYUFBSyxpQkFBaUIsS0FBSztBQUFBLE1BQzdCO0FBQ0EsVUFBSSxPQUFPO0FBQ1QsYUFBSyxlQUFlLEtBQUs7QUFBQSxNQUMzQjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGdCQUFnQixPQUF5QjtBQUMvQyxXQUFLLFVBQVUsWUFBWTtBQUMzQixpQkFBVyxLQUFLLE1BQU0sUUFBUTtBQUM1QixjQUFNLFlBQVksaUJBQWlCLENBQUM7QUFDcEMsY0FBTSxPQUFPLFNBQVMsY0FBYyxLQUFLO0FBQ3pDLGFBQUssWUFBWTtBQUNqQixjQUFNLFdBQVcsRUFBRSxZQUFZLEtBQUssWUFBWSxFQUFFLFlBQVksS0FBSyxZQUFZO0FBQy9FLGFBQUssWUFBWTtBQUFBO0FBQUEsa0JBRUwsRUFBRSxLQUFLLFFBQVEsVUFBVSxFQUFFLENBQUM7QUFBQSwrQkFDZixRQUFRLEtBQUssRUFBRSxRQUFRO0FBQUE7QUFBQSxvRUFFYyxFQUFFLFFBQVEsZ0JBQWdCLFFBQVE7QUFBQSxzQ0FDaEUsV0FBVyxFQUFFLElBQUksRUFBRSxVQUFVLEdBQUcsWUFBWSxtQkFBbUIsRUFBRTtBQUFBO0FBRWpHLGFBQUssaUJBQWlCLFNBQVMsTUFBTTtBQUNuQyxlQUFLLFVBQVUsaUJBQWlCLEVBQUUsRUFBRTtBQUFBLFFBQ3RDLENBQUM7QUFDRCxhQUFLLFVBQVUsWUFBWSxJQUFJO0FBQUEsTUFDakM7QUFBQSxJQUNGO0FBQUEsSUFFUSxnQkFBZ0IsT0FBeUI7QUFDL0MsVUFBSSxDQUFDLEtBQUssbUJBQW1CLE1BQU0sV0FBVyxXQUFXO0FBQ3ZELGFBQUssY0FBYyxVQUFVLElBQUksUUFBUTtBQUN6QztBQUFBLE1BQ0Y7QUFFQSxXQUFLLGNBQWMsVUFBVSxPQUFPLFFBQVE7QUFFNUMsVUFBSSxLQUFLLG9CQUFvQixpQkFBaUIsS0FBSyxvQkFBb0IsZ0JBQWdCLEtBQUssb0JBQW9CLGVBQWU7QUFDN0gsY0FBTSxRQUFRLE1BQU0sT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sS0FBSyxlQUFlO0FBQ3BFLGFBQUsscUJBQXFCLE9BQU8sS0FBSztBQUFBLE1BQ3hDLFdBQVcsS0FBSyxvQkFBb0IsYUFBYTtBQUMvQyxhQUFLLHlCQUF5QixLQUFLO0FBQUEsTUFDckMsV0FBVyxLQUFLLG9CQUFvQixjQUFjO0FBQ2hELGFBQUsseUJBQXlCLEtBQUs7QUFBQSxNQUNyQyxXQUFXLEtBQUssb0JBQW9CLFlBQVk7QUFDOUMsYUFBSyx3QkFBd0IsS0FBSztBQUFBLE1BQ3BDO0FBQUEsSUFDRjtBQUFBLElBRVEscUJBQXFCLE9BQW1CLE9BQXlCO0FBQ3ZFLFlBQU0sV0FBVyxNQUFNLFdBQVc7QUFDbEMsWUFBTSxZQUFZLGlCQUFpQixLQUFLO0FBQ3hDLFlBQU0sWUFBWSx1QkFBdUIsT0FBTyxLQUFLO0FBQ3JELFlBQU0sV0FBVyxNQUFNLFlBQVksS0FBSyxZQUFZLE1BQU0sWUFBWSxLQUFLLFlBQVk7QUFFdkYsV0FBSyxjQUFjLFlBQVk7QUFBQTtBQUFBO0FBQUEsbUNBR0EsTUFBTSxJQUFJO0FBQUEsMkRBQ2MsV0FBVyxNQUFNLElBQUksRUFBRSxLQUFLO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLDhEQU16QixNQUFNLFFBQVE7QUFBQTtBQUFBLCtDQUU3QixNQUFNLFFBQVEsZ0JBQWdCLFFBQVE7QUFBQTtBQUFBO0FBQUEsK0NBR3RDLE1BQU0sZ0JBQWdCO0FBQUEscUNBQ2hDLFNBQVM7QUFBQTtBQUFBO0FBQUE7QUFBQSxRQUl0QyxZQUFZO0FBQUE7QUFBQTtBQUFBO0FBQUEsVUFJVixFQUFFO0FBQUE7QUFBQTtBQUFBLHFDQUd5QixXQUFXLDBCQUEwQixNQUFNLE9BQU8sbUNBQW1DO0FBQUE7QUFBQTtBQUFBO0FBS3RILFdBQUssY0FBYyxjQUFjLGFBQWEsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQy9FLGFBQUssVUFBVSxpQkFBaUIsSUFBSTtBQUFBLE1BQ3RDLENBQUM7QUFFRCxZQUFNLFlBQVksS0FBSyxjQUFjLGNBQWMsZUFBZTtBQUNsRSxNQUFDLENBQUMsU0FBUyxRQUFRLFFBQVEsRUFBaUIsUUFBUSxDQUFDLFlBQVk7QUFDL0QsY0FBTSxPQUFPLFdBQVcsT0FBTztBQUMvQixjQUFNLE1BQU0sU0FBUyxjQUFjLFFBQVE7QUFDM0MsWUFBSSxZQUFZLGtCQUFrQixNQUFNLFNBQVMsVUFBVSxlQUFlLEVBQUU7QUFDNUUsWUFBSSxXQUFXLENBQUM7QUFDaEIsWUFBSSxZQUFZO0FBQUEseUNBQ21CLEtBQUssS0FBSztBQUFBLHdDQUNYLEtBQUssT0FBTztBQUFBO0FBRTlDLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxlQUFLLFVBQVUsYUFBYSxNQUFNLElBQUksT0FBTztBQUFBLFFBQy9DLENBQUM7QUFDRCxrQkFBVSxZQUFZLEdBQUc7QUFBQSxNQUMzQixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEseUJBQXlCLE9BQXlCO0FBQ3hELFlBQU0sWUFBWSxNQUFNLGdCQUFnQixPQUFPLE1BQU0sU0FBUztBQUM5RCxZQUFNLE1BQU0sS0FBSyxPQUFPLE9BQVEsTUFBTSxnQkFBZ0IsTUFBTyxRQUFRLEdBQUc7QUFFeEUsV0FBSyxjQUFjLFlBQVk7QUFBQTtBQUFBO0FBQUE7QUFBQSxzREFJbUIsR0FBRyx1QkFBdUIsTUFBTSxhQUFhO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsa0ZBT2pCLFlBQVksS0FBSyxVQUFVO0FBQUEsK0JBQzlFLFdBQVcsaUJBQWlCLGlCQUFpQjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsdUNBUXJDLGVBQWUsTUFBTSxPQUFPLEVBQUUsVUFBVTtBQUFBLHVDQUN4QyxlQUFlLE1BQU0sT0FBTyxFQUFFLG1CQUFtQixJQUFJLE1BQU0sRUFBRSxHQUFHLGVBQWUsTUFBTSxPQUFPLEVBQUUsZ0JBQWdCO0FBQUE7QUFBQTtBQUFBO0FBS2pKLFdBQUssY0FBYyxjQUFjLGFBQWEsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQy9FLGFBQUssVUFBVSxpQkFBaUIsSUFBSTtBQUFBLE1BQ3RDLENBQUM7QUFDRCxXQUFLLGNBQWMsY0FBYyxrQkFBa0IsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ3BGLGFBQUssVUFBVSxhQUFhO0FBQUEsTUFDOUIsQ0FBQztBQUVELFlBQU0sTUFBTSxLQUFLLGNBQWMsY0FBYyxlQUFlO0FBQzVELE1BQUMsQ0FBQyxPQUFPLFVBQVUsTUFBTSxFQUFvQixRQUFRLENBQUMsU0FBUztBQUM3RCxjQUFNLE9BQU8sZUFBZSxJQUFJO0FBQ2hDLGNBQU0sTUFBTSxTQUFTLGNBQWMsUUFBUTtBQUMzQyxZQUFJLFlBQVksY0FBYyxNQUFNLFlBQVksT0FBTyxlQUFlLEVBQUU7QUFDeEUsWUFBSSxZQUFZLEdBQUcsS0FBSyxLQUFLLGNBQWMsS0FBSyxRQUFRO0FBQ3hELFlBQUksaUJBQWlCLFNBQVMsTUFBTSxLQUFLLFVBQVUsYUFBYSxJQUFJLENBQUM7QUFDckUsWUFBSSxZQUFZLEdBQUc7QUFBQSxNQUNyQixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEseUJBQXlCLE9BQXlCO0FBQ3hELFlBQU0sbUJBQW1CLHlCQUF5QixLQUFLO0FBQ3ZELFlBQU0sV0FBVyxNQUFNLFdBQVc7QUFDbEMsWUFBTSxXQUFXLE1BQU0sV0FBVztBQUNsQyxZQUFNLFdBQVcsWUFBWSxDQUFDLE1BQU0sdUJBQXVCLE1BQU0sU0FBUztBQUUxRSxVQUFJLGVBQWU7QUFDbkIsVUFBSSxVQUFVO0FBQ1osY0FBTSxXQUFXLG9CQUFvQixPQUFPLE1BQU07QUFDbEQsY0FBTSxXQUFXLG9CQUFvQixPQUFPLE1BQU07QUFDbEQsdUJBQWU7QUFBQTtBQUFBLGtHQUU2RSxNQUFNLEtBQUs7QUFBQTtBQUFBO0FBQUEsa0VBRzNDLE1BQU0seUJBQXlCLGdCQUFnQixFQUFFO0FBQUE7QUFBQSw0Q0FFdkUsTUFBTSxpQkFBaUIsU0FBUyxlQUFlLEVBQUUsd0JBQXdCLE1BQU0sMEJBQTBCLE1BQU0sUUFBUSxXQUFXLGFBQWEsRUFBRTtBQUFBLDZEQUNoSSxRQUFRO0FBQUE7QUFBQTtBQUFBLDRDQUd6QixNQUFNLGlCQUFpQixTQUFTLGVBQWUsRUFBRSx3QkFBd0IsTUFBTSwwQkFBMEIsTUFBTSxRQUFRLFdBQVcsYUFBYSxFQUFFO0FBQUEsNkRBQ2hJLFFBQVE7QUFBQTtBQUFBO0FBQUEsNENBR3pCLE1BQU0saUJBQWlCLFNBQVMsZUFBZSxFQUFFLHdCQUF3QixNQUFNLHlCQUF5QixhQUFhLEVBQUU7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQU8vSixXQUFXLFVBQVU7QUFDbkIsdUJBQWU7QUFBQTtBQUFBO0FBQUEsK0VBRzBELFdBQVcsS0FBSyxVQUFVO0FBQUEsY0FDM0YsTUFBTSxzQkFBc0Isb0NBQW9DLHlCQUF5QixnQkFBZ0IsZUFBZSxrQkFBa0IsWUFBWTtBQUFBO0FBQUE7QUFBQTtBQUFBLE1BSWhLO0FBRUEsV0FBSyxjQUFjLFlBQVk7QUFBQTtBQUFBO0FBQUE7QUFBQSw4REFJMkIsTUFBTSxLQUFLO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLGdEQU16QixNQUFNLFNBQVMsc0JBQXNCLE1BQU0sV0FBVztBQUFBLCtDQUN2RCxnQkFBZ0I7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxtQ0FPNUIsS0FBSyxNQUFNLFlBQVksTUFBTSxTQUFTLEVBQUUsT0FBTyxHQUFHLENBQUM7QUFBQSxtQ0FDbkQsWUFBWSxNQUFNLFNBQVMsRUFBRSxtQkFBbUIsSUFBSSxNQUFNLEVBQUUsR0FBRyxZQUFZLE1BQU0sU0FBUyxFQUFFLGdCQUFnQjtBQUFBO0FBQUE7QUFBQTtBQUFBLFFBSXZJLFlBQVk7QUFBQTtBQUdoQixXQUFLLGNBQWMsY0FBYyxhQUFhLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUMvRSxhQUFLLFVBQVUsaUJBQWlCLElBQUk7QUFBQSxNQUN0QyxDQUFDO0FBRUQsWUFBTSxXQUFXLEtBQUssY0FBYyxjQUFjLFlBQVk7QUFDOUQsTUFBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLEVBQWtCLFFBQVEsQ0FBQyxTQUFTO0FBQzNDLGNBQU0sTUFBTSxTQUFTLGNBQWMsUUFBUTtBQUMzQyxZQUFJLFlBQVksY0FBYyxNQUFNLGNBQWMsT0FBTyxlQUFlLEVBQUU7QUFDMUUsWUFBSSxjQUFjLFlBQVksSUFBSSxFQUFFO0FBQ3BDLFlBQUksaUJBQWlCLFNBQVMsTUFBTSxLQUFLLFVBQVUsZUFBZSxJQUFJLENBQUM7QUFDdkUsaUJBQVMsWUFBWSxHQUFHO0FBQUEsTUFDMUIsQ0FBQztBQUVELFlBQU0sV0FBVyxLQUFLLGNBQWMsY0FBYyxZQUFZO0FBQzlELFVBQUksVUFBVTtBQUNaLGlCQUFTLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxVQUFVLGNBQWMsQ0FBQztBQUFBLE1BQ3pFO0FBRUEsWUFBTSxhQUFhLEtBQUssY0FBYyxpQkFBb0MsZUFBZTtBQUN6RixpQkFBVyxRQUFRLENBQUMsUUFBUTtBQUMxQixZQUFJLGlCQUFpQixTQUFTLE1BQU07QUFDbEMsZUFBSyxVQUFVLGlCQUFpQixJQUFJLFFBQVEsTUFBNEI7QUFBQSxRQUMxRSxDQUFDO0FBQUEsTUFDSCxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsd0JBQXdCLE9BQXlCO0FBQ3ZELFlBQU0sYUFBYSxNQUFNLFVBQVU7QUFDbkMsV0FBSyxjQUFjLFlBQVk7QUFBQTtBQUFBO0FBQUE7QUFBQSxrQ0FJRCxNQUFNLEtBQUssbUNBQW1DLE1BQU0sT0FBTztBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsaUNBSzVELGFBQWEsYUFBYSxVQUFVO0FBQUEsVUFFM0QsYUFDSSxrTkFDQSxNQUFNLFdBQVcsS0FDakIscUhBQ0EsdUlBQ047QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLHFDQUs2QixZQUFZLE1BQU0sU0FBUyxFQUFFLEtBQUs7QUFBQSxtQ0FDcEMsZUFBZSxNQUFNLE9BQU8sRUFBRSxLQUFLLEtBQUssZUFBZSxNQUFNLE9BQU8sRUFBRSxRQUFRO0FBQUEsZ0RBQ2pFLE1BQU0sUUFBUSxDQUFDLGlDQUFpQyxNQUFNLEtBQUs7QUFBQTtBQUFBO0FBSXZHLFdBQUssY0FBYyxjQUFjLGFBQWEsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQy9FLGFBQUssVUFBVSxpQkFBaUIsSUFBSTtBQUFBLE1BQ3RDLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxpQkFBaUIsT0FBeUI7QUFDaEQsVUFBSSxLQUFLLG9CQUFvQixVQUFVO0FBQ3JDLGFBQUssV0FBVyxZQUFZO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQSxNQVE5QixXQUFXLEtBQUssb0JBQW9CLFVBQVU7QUFDNUMsYUFBSyxXQUFXLFlBQVk7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLE1BUTlCLE9BQU87QUFDTCxjQUFNLFFBQVEsTUFBTSxVQUNqQjtBQUFBLFVBQ0MsQ0FBQyxNQUFNO0FBQUE7QUFBQSwyQkFFVSxFQUFFLElBQUksV0FBVyxjQUFjLEVBQUUsTUFBTSxDQUFDLGNBQWMsRUFBRSxJQUFJO0FBQUE7QUFBQTtBQUFBLFFBRy9FLEVBQ0MsS0FBSyxFQUFFO0FBQ1YsYUFBSyxXQUFXLFlBQVksNEJBQTRCLFNBQVMsd0JBQXdCO0FBQUEsTUFDM0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxlQUFlLE9BQXlCO0FBQzlDLFlBQU0sWUFBWSxNQUFNLFdBQVc7QUFDbkMsV0FBSyxRQUFRLFlBQVk7QUFBQSxpQ0FDSSxZQUFZLGlDQUFpQyx3QkFBd0I7QUFBQTtBQUFBLFVBRTVGLFlBQVksNEJBQTRCLG1CQUFtQjtBQUFBO0FBQUE7QUFBQSxVQUkzRCxZQUNJLG9KQUNBLE1BQU0sY0FDWjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsb0NBSzRCLE1BQU0sS0FBSztBQUFBO0FBQUE7QUFBQTtBQUFBLG9DQUlYLEtBQUssSUFBSSxHQUFHLE1BQU0sUUFBUSxZQUFZLElBQUksRUFBRSxDQUFDO0FBQUE7QUFBQTtBQUFBO0FBQUEsb0NBSTdDLE1BQU0sS0FBSztBQUFBO0FBQUE7QUFBQTtBQUFBLG9DQUlYLE1BQU0sS0FBSyxjQUFjLE1BQU0sT0FBTztBQUFBO0FBQUE7QUFBQTtBQUFBLFVBSWhFLFlBQVksbUZBQW1GLEVBQUU7QUFBQTtBQUFBO0FBQUE7QUFLdkcsWUFBTSxhQUFhLEtBQUssUUFBUSxjQUFjLGNBQWM7QUFDNUQsaUJBQVcsaUJBQWlCLFNBQVMsTUFBTSxLQUFLLFVBQVUsVUFBVSxDQUFDO0FBRXJFLFlBQU0sYUFBYSxLQUFLLFFBQVEsY0FBYyxjQUFjO0FBQzVELFVBQUksWUFBWTtBQUNkLG1CQUFXLGlCQUFpQixTQUFTLE1BQU0sS0FBSyxVQUFVLGtCQUFrQixDQUFDO0FBQUEsTUFDL0U7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FML2tCQSxNQUFNLFVBQVU7QUFDaEIsTUFBTSxVQUFVO0FBQ2hCLE1BQU0sZ0JBQWdCO0FBQ3RCLE1BQU0saUJBQWlCO0FBQ3ZCLE1BQU0sY0FBYztBQUVwQixNQUFNLHFCQUE2QztBQUFBLElBQ2pELFFBQVE7QUFBQSxJQUNSLFFBQVE7QUFBQSxJQUNSLFFBQVE7QUFBQSxJQUNSLFFBQVE7QUFBQSxFQUNWO0FBRUEsTUFBTSxtQkFBMkM7QUFBQSxJQUMvQyxRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsRUFDVjtBQUVBLE1BQU0sWUFBOEI7QUFBQSxJQUNsQyxFQUFFLElBQUksY0FBYyxPQUFPLHdCQUF3QixHQUFHLEtBQUssR0FBRyxLQUFLLFdBQVcsS0FBSyxXQUFXLEtBQUssUUFBUSxJQUFJO0FBQUEsSUFDL0csRUFBRSxJQUFJLGFBQWEsT0FBTyxtQkFBbUIsR0FBRyxNQUFNLEdBQUcsS0FBSyxXQUFXLE1BQU0sV0FBVyxLQUFLLFFBQVEsSUFBSTtBQUFBLElBQzNHLEVBQUUsSUFBSSxZQUFZLE9BQU8sb0JBQW9CLEdBQUcsS0FBSyxHQUFHLEtBQUssV0FBVyxLQUFLLFdBQVcsS0FBSyxRQUFRLElBQUk7QUFBQSxJQUN6RyxFQUFFLElBQUksZUFBZSxPQUFPLGVBQWUsR0FBRyxLQUFLLEdBQUcsS0FBSyxXQUFXLEtBQUssV0FBVyxLQUFLLFFBQVEsSUFBSTtBQUFBLElBQ3ZHLEVBQUUsSUFBSSxjQUFjLE9BQU8sY0FBYyxHQUFHLEtBQUssR0FBRyxLQUFLLFdBQVcsS0FBSyxXQUFXLEtBQUssUUFBUSxJQUFJO0FBQUEsSUFDckcsRUFBRSxJQUFJLGVBQWUsT0FBTyxlQUFlLEdBQUcsS0FBSyxHQUFHLEtBQUssV0FBVyxLQUFLLFdBQVcsS0FBSyxRQUFRLElBQUk7QUFBQSxFQUN6RztBQUVPLE1BQU0sYUFBTixjQUF5QixjQUFBQyxRQUFPLE1BQU07QUFBQSxJQUNuQztBQUFBLElBQ0E7QUFBQSxJQUVBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBLGNBQWM7QUFBQSxJQUVkO0FBQUEsSUFDQTtBQUFBLElBQ0EsZ0JBQWtEO0FBQUEsSUFDbEQscUJBQXFCO0FBQUEsSUFDckIsYUFBYTtBQUFBLElBQ2IsZUFBZTtBQUFBLElBRWYsYUFBZ0Y7QUFBQSxJQUNoRjtBQUFBLElBRUEsV0FBcUMsQ0FBQztBQUFBLElBQ3RDLG9CQUEyRTtBQUFBLE1BQ2pGLGFBQWEsQ0FBQztBQUFBLE1BQ2QsWUFBWSxDQUFDO0FBQUEsTUFDYixhQUFhLENBQUM7QUFBQSxJQUNoQjtBQUFBLElBQ1EsaUJBQW9FLENBQUM7QUFBQSxJQUNyRSxZQUFtRSxDQUFDO0FBQUEsSUFDcEUsV0FBdUMsQ0FBQztBQUFBLElBQ3hDLFFBQXFCLENBQUM7QUFBQSxJQUN0QixlQUE4QixDQUFDO0FBQUEsSUFFL0I7QUFBQSxJQUNBO0FBQUEsSUFZQSxTQUFTO0FBQUEsSUFDVCxzQkFBc0I7QUFBQSxJQUN0QjtBQUFBLElBRVIsY0FBYztBQUNaLFlBQU0sRUFBRSxLQUFLLGFBQWEsQ0FBQztBQUFBLElBQzdCO0FBQUEsSUFFTyxPQUFhO0FBQ2xCLFdBQUssYUFBYSxtQkFBbUI7QUFDckMsV0FBSyxhQUFhO0FBQ2xCLFdBQUssYUFBYTtBQUNsQixXQUFLLGVBQWU7QUFDcEIsV0FBSyxnQkFBZ0I7QUFDckIsV0FBSyxxQkFBcUI7QUFDMUIsV0FBSyxTQUFTO0FBQ2QsV0FBSyxRQUFRLENBQUM7QUFDZCxXQUFLLFdBQVcsQ0FBQztBQUNqQixXQUFLLGVBQWUsQ0FBQztBQUNyQixXQUFLLG9CQUFvQixFQUFFLGFBQWEsQ0FBQyxHQUFHLFlBQVksQ0FBQyxHQUFHLGFBQWEsQ0FBQyxFQUFFO0FBQUEsSUFDOUU7QUFBQSxJQUVPLFVBQWdCO0FBRXJCLFlBQU0sUUFBUTtBQUFBLFFBQ1o7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQ0EsaUJBQVcsS0FBSyxPQUFPO0FBQ3JCLGFBQUssS0FBSyxLQUFLLEdBQUcsQ0FBQyxTQUFTLFVBQVUsQ0FBQyxZQUFZO0FBQUEsTUFDckQ7QUFFQSxXQUFLLEtBQUssTUFBTSxlQUFlLG9DQUFvQztBQUNuRSxXQUFLLEtBQUssTUFBTSxjQUFjLCtCQUErQjtBQUM3RCxXQUFLLEtBQUssTUFBTSxhQUFhLDhCQUE4QjtBQUMzRCxXQUFLLEtBQUssTUFBTSxXQUFXLDRCQUE0QjtBQUN2RCxXQUFLLEtBQUssTUFBTSxZQUFZLDZCQUE2QjtBQUN6RCxXQUFLLEtBQUssWUFBWSxlQUFlLHNDQUFzQztBQUFBLFFBQ3pFLFlBQVk7QUFBQSxRQUNaLGFBQWE7QUFBQSxNQUNmLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFTyxTQUFlO0FBQ3BCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUsscUJBQXFCO0FBQzFCLFdBQUssWUFBWTtBQUNqQixXQUFLLHVCQUF1QjtBQUM1QixXQUFLLGFBQWE7QUFDbEIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssa0JBQWtCO0FBQ3ZCLFdBQUssb0JBQW9CO0FBQ3pCLFdBQUssU0FBUztBQUNkLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUsscUJBQXFCO0FBRTFCLFdBQUssT0FBTyxLQUFLLFlBQVksTUFBTTtBQUNqQyxZQUFJLEtBQUssZUFBZTtBQUN0QixlQUFLLE1BQU0sSUFBSSxVQUFVLEtBQUssYUFBYTtBQUMzQyxlQUFLLGdCQUFnQjtBQUFBLFFBQ3ZCO0FBQ0EsYUFBSyxLQUFLLFFBQVE7QUFBQSxNQUNwQixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsbUJBQXlCO0FBQy9CLFlBQU0sUUFBUTtBQUFBLFFBQ1o7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQ0EsaUJBQVcsUUFBUSxPQUFPO0FBQ3hCLGNBQU0sT0FBTyxLQUFLLE1BQU0sS0FBSyxJQUFJLEdBQUcsSUFBSSxTQUFTO0FBR2pELGFBQUssU0FBUyxJQUFJLElBQUk7QUFBQSxVQUNwQixRQUFRLE1BQU0sVUFBVSxDQUFDLEtBQUssSUFBSTtBQUFBLFVBQ2xDLGNBQWMsTUFBTSxnQkFBZ0I7QUFBQSxVQUNwQyxlQUFlLE1BQU0saUJBQWlCO0FBQUEsUUFDeEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsbUJBQXlCO0FBRS9CLFlBQU0sTUFBTSxLQUFLLFNBQVMsSUFBSSxhQUFhO0FBQzNDLFVBQUksVUFBVSxjQUFBQSxRQUFPLFNBQVMsV0FBVyxNQUFNO0FBQy9DLFdBQUssYUFBYSxLQUFLLElBQUksV0FBVyxVQUFVLEdBQUcsVUFBVSxHQUFHLFNBQVMsU0FBUyxhQUFhLEVBQUUsU0FBUyxDQUFDO0FBRzNHLFlBQU0sUUFBUSxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsQ0FBQztBQUU1QyxZQUFNLGdCQUFnQixDQUFDLFFBQTRCLFVBQWtCO0FBRW5FLGNBQU0sVUFBVSxRQUFRLElBQUksU0FBVSxJQUFJO0FBQzFDLGNBQU0sVUFBVTtBQUNoQixjQUFNLE9BQU8sT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxFQUFFLENBQUMsQ0FBQztBQUN2QyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLFFBQVEsSUFBSyxPQUFNLE9BQU8sT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxFQUFFLENBQUMsQ0FBQztBQUMvRSxjQUFNLFdBQVc7QUFHakIsY0FBTSxVQUFVLE9BQU8sVUFBVSxJQUFJO0FBQ3JDLGNBQU0sVUFBVTtBQUNoQixjQUFNLE9BQU8sT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxFQUFFLENBQUMsQ0FBQztBQUN2QyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLFFBQVEsSUFBSyxPQUFNLE9BQU8sT0FBTyxDQUFDLEVBQUUsQ0FBQyxHQUFHLE9BQU8sQ0FBQyxFQUFFLENBQUMsQ0FBQztBQUMvRSxjQUFNLFdBQVc7QUFHakIsY0FBTSxVQUFVLEtBQUssSUFBSSxHQUFHLFFBQVEsRUFBRSxHQUFHLFVBQVUsSUFBSTtBQUN2RCxjQUFNLFVBQVU7QUFDaEIsY0FBTSxPQUFPLE9BQU8sQ0FBQyxFQUFFLENBQUMsR0FBRyxPQUFPLENBQUMsRUFBRSxDQUFDLENBQUM7QUFDdkMsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxRQUFRLElBQUssT0FBTSxPQUFPLE9BQU8sQ0FBQyxFQUFFLENBQUMsR0FBRyxPQUFPLENBQUMsRUFBRSxDQUFDLENBQUM7QUFDL0UsY0FBTSxXQUFXO0FBQUEsTUFDbkI7QUFHQSxvQkFBYyxDQUFDLENBQUMsS0FBSyxHQUFHLEdBQUcsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsS0FBSyxJQUFJLENBQUMsR0FBRyxFQUFFO0FBRW5FLG9CQUFjLENBQUMsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsS0FBSyxHQUFHLENBQUMsR0FBRyxFQUFFO0FBQ3RELG9CQUFjLENBQUMsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxDQUFDLEdBQUcsRUFBRTtBQUMxQyxvQkFBYyxDQUFDLENBQUMsS0FBSyxHQUFHLEdBQUcsQ0FBQyxLQUFLLEdBQUcsQ0FBQyxHQUFHLEVBQUU7QUFFMUMsb0JBQWMsQ0FBQyxDQUFDLEtBQUssR0FBRyxHQUFHLENBQUMsTUFBTSxHQUFHLENBQUMsR0FBRyxFQUFFO0FBQzNDLG9CQUFjLENBQUMsQ0FBQyxLQUFLLEdBQUcsR0FBRyxDQUFDLEtBQUssR0FBRyxDQUFDLEdBQUcsRUFBRTtBQUcxQyxZQUFNLFVBQVUsVUFBVSxJQUFJO0FBQzlCLGVBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxLQUFLO0FBQzNCLGNBQU0sS0FBSyxNQUFRLElBQUksTUFBTztBQUM5QixjQUFNLEtBQUssTUFBUSxJQUFJLEtBQU07QUFDN0IsY0FBTSxXQUFXLElBQUksSUFBSSxNQUFPLElBQUksQ0FBRTtBQUFBLE1BQ3hDO0FBR0EsV0FBSyxJQUNGLEtBQUssS0FBSyxLQUFLLHNDQUFpQztBQUFBLFFBQy9DLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYLE9BQU87QUFBQSxRQUNQLGlCQUFpQjtBQUFBLFFBQ2pCLFNBQVMsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsTUFDeEIsQ0FBQyxFQUNBLFVBQVUsR0FBRyxFQUNiLFNBQVMsQ0FBQztBQUFBLElBQ2Y7QUFBQSxJQUVRLHVCQUE2QjtBQUNuQyxXQUFLLGlCQUFpQixLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsQ0FBQztBQUNwRCxXQUFLLFdBQVcsQ0FBQztBQUdqQixZQUFNLFNBQVMsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFDN0MsYUFBTyxVQUFVLFNBQVUsQ0FBQztBQUM1QixhQUFPLGdCQUFnQixNQUFNLEtBQUssS0FBSyxJQUFJLENBQUM7QUFDNUMsYUFBTyxVQUFVLFVBQVUsQ0FBQztBQUM1QixhQUFPLGdCQUFnQixNQUFNLEtBQUssS0FBSyxJQUFJLENBQUM7QUFDNUMsYUFBTyxVQUFVLEdBQUcsU0FBVSxHQUFHO0FBQ2pDLGFBQU8sa0JBQWtCLE1BQU0sS0FBSyxLQUFLLElBQUksQ0FBQztBQUU5QyxhQUFPLFVBQVUsU0FBVSxDQUFDO0FBQzVCLGFBQU8sU0FBUyxNQUFNLEtBQUssS0FBSyxDQUFDO0FBQ2pDLGFBQU8sU0FBUyxNQUFNLEtBQUssS0FBSyxDQUFDO0FBQUEsSUFDbkM7QUFBQSxJQUVRLFdBQVcsT0FBcUI7QUFDdEMsWUFBTSxJQUFJLEtBQUs7QUFDZixRQUFFLE1BQU07QUFFUixZQUFNLFdBQVcsS0FBSyxXQUFXLFdBQVc7QUFDNUMsWUFBTSxZQUFZLFdBQVcsV0FBVztBQUN4QyxZQUFNLGFBQWEsV0FBVyxXQUFXO0FBQ3pDLFlBQU0sY0FBYyxXQUFXLFdBQVc7QUFHMUMsWUFBTSxNQUEwQjtBQUFBLFFBQzlCLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFDVixDQUFDLE1BQU0sR0FBRztBQUFBLFFBQ1YsQ0FBQyxNQUFNLEdBQUc7QUFBQSxRQUNWLENBQUMsTUFBTSxHQUFHO0FBQUEsUUFDVixDQUFDLE1BQU0sSUFBSTtBQUFBLE1BQ2I7QUFFQSxRQUFFLFVBQVUsSUFBSSxXQUFXLElBQUk7QUFDL0IsUUFBRSxVQUFVO0FBQ1osUUFBRSxPQUFPLElBQUksQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsRUFBRSxDQUFDLENBQUM7QUFDN0IsZUFBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLFFBQVEsSUFBSyxHQUFFLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQztBQUNsRSxRQUFFLFdBQVc7QUFFYixRQUFFLFVBQVUsSUFBSSxZQUFZLElBQUk7QUFDaEMsUUFBRSxVQUFVO0FBQ1osUUFBRSxPQUFPLElBQUksQ0FBQyxFQUFFLENBQUMsR0FBRyxJQUFJLENBQUMsRUFBRSxDQUFDLENBQUM7QUFDN0IsZUFBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLFFBQVEsSUFBSyxHQUFFLE9BQU8sSUFBSSxDQUFDLEVBQUUsQ0FBQyxHQUFHLElBQUksQ0FBQyxFQUFFLENBQUMsQ0FBQztBQUNsRSxRQUFFLFdBQVc7QUFHYixRQUFFLFVBQVUsS0FBSyxhQUFhLFdBQVcsT0FBTyxJQUFJO0FBQ3BELGVBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxLQUFLO0FBQzNCLGNBQU0sS0FBTSxJQUFJLEtBQUssUUFBUSxPQUFPLFVBQVUsTUFBTztBQUNyRCxjQUFNLElBQUksT0FBTyxLQUFLLElBQUksSUFBSSxLQUFLLElBQUksTUFBTyxJQUFJLElBQUssS0FBSztBQUM1RCxVQUFFLFVBQVU7QUFDWixVQUFFLE9BQU8sSUFBSSxHQUFHLENBQUM7QUFDakIsVUFBRSxPQUFPLElBQUksR0FBRyxJQUFJLEVBQUU7QUFDdEIsVUFBRSxXQUFXO0FBQUEsTUFDZjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGNBQW9CO0FBQzFCLFlBQU0sY0FBaUY7QUFBQSxRQUNyRixFQUFFLElBQUksZUFBZSxJQUFJLEtBQUssSUFBSSxLQUFLLE9BQU8sY0FBYztBQUFBLFFBQzVELEVBQUUsSUFBSSxjQUFjLElBQUksS0FBSyxJQUFJLEtBQUssT0FBTyxhQUFhO0FBQUEsUUFDMUQsRUFBRSxJQUFJLGVBQWUsSUFBSSxLQUFLLElBQUksS0FBSyxPQUFPLGNBQWM7QUFBQSxNQUM5RDtBQUVBLGlCQUFXLE1BQU0sYUFBYTtBQUU1QixjQUFNLFNBQVMsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFDN0MsZUFBTyxVQUFVLFNBQVUsSUFBSTtBQUMvQixlQUFPLGdCQUFnQixHQUFHLEtBQUssS0FBSyxHQUFHLEtBQUssS0FBSyxLQUFLLEtBQUssRUFBRTtBQUM3RCxlQUFPLFVBQVUsR0FBRyxTQUFVLElBQUk7QUFDbEMsZUFBTyxrQkFBa0IsR0FBRyxLQUFLLEtBQUssR0FBRyxLQUFLLEtBQUssS0FBSyxLQUFLLEVBQUU7QUFHL0QsY0FBTSxVQUF1QyxDQUFDO0FBQzlDLGlCQUFTLE1BQU0sR0FBRyxNQUFNLEdBQUcsT0FBTztBQUNoQyxtQkFBUyxNQUFNLEdBQUcsTUFBTSxHQUFHLE9BQU87QUFDaEMsa0JBQU0sS0FBSyxHQUFHLEtBQUssTUFBTSxNQUFNO0FBQy9CLGtCQUFNLEtBQUssR0FBRyxLQUFLLEtBQUssTUFBTTtBQUM5QixrQkFBTSxLQUFLLEtBQUssSUFBSSxPQUFPLElBQUksSUFBSSxlQUFlLENBQUMsRUFBRSxTQUFTLElBQUksRUFBRSxTQUFTLElBQUksTUFBTSxHQUFHO0FBQzFGLG9CQUFRLEtBQUssRUFBRTtBQUFBLFVBQ2pCO0FBQUEsUUFDRjtBQUNBLGFBQUssa0JBQWtCLEdBQUcsRUFBRSxJQUFJO0FBR2hDLGNBQU0sVUFBVSxLQUFLLElBQ2xCLEtBQUssR0FBRyxJQUFJLEdBQUcsSUFBSSxLQUFLLEdBQUcsRUFDM0IsZUFBZSxFQUFFLGVBQWUsS0FBSyxDQUFDLEVBQ3RDLFNBQVMsRUFBRTtBQUNkLGdCQUFRLEdBQUcsZUFBZSxDQUFDLFlBQWtDO0FBQzNELGtCQUFRLE1BQU0sZ0JBQWdCO0FBQzlCLGVBQUssZUFBZSxHQUFHLEVBQUU7QUFBQSxRQUMzQixDQUFDO0FBR0QsY0FBTSxTQUFTLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxFQUFFO0FBQzlDLGVBQU8sVUFBVSxVQUFVLElBQUk7QUFDL0IsZUFBTyxnQkFBZ0IsR0FBRyxLQUFLLElBQUksR0FBRyxLQUFLLEtBQUssS0FBSyxJQUFJLENBQUM7QUFDMUQsZUFBTyxVQUFVLEdBQUcsU0FBVSxDQUFDO0FBQy9CLGVBQU8sa0JBQWtCLEdBQUcsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLEtBQUssSUFBSSxDQUFDO0FBRTVELGNBQU0sV0FBVyxLQUFLLElBQ25CLEtBQUssR0FBRyxJQUFJLEdBQUcsS0FBSyxLQUFLLEdBQUcsT0FBTztBQUFBLFVBQ2xDLFlBQVk7QUFBQSxVQUNaLFVBQVU7QUFBQSxVQUNWLFdBQVc7QUFBQSxVQUNYLE9BQU87QUFBQSxRQUNULENBQUMsRUFDQSxVQUFVLEtBQUssQ0FBQyxFQUNoQixTQUFTLEVBQUU7QUFDZCxhQUFLLGVBQWUsR0FBRyxFQUFFLElBQUk7QUFFN0IsY0FBTSxNQUFNLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxFQUFFO0FBQzNDLGFBQUssVUFBVSxHQUFHLEVBQUUsSUFBSTtBQUFBLE1BQzFCO0FBRUEsV0FBSyxvQkFBb0I7QUFBQSxJQUMzQjtBQUFBLElBRVEseUJBQStCO0FBRXJDLFlBQU0sT0FBTyxLQUFLLElBQUksTUFBTSxLQUFLLEtBQUssWUFBWSxFQUFFLFNBQVMsSUFBSSxFQUFFLFNBQVMsRUFBRSxFQUFFLGVBQWUsRUFBRSxlQUFlLEtBQUssQ0FBQztBQUN0SCxXQUFLLEdBQUcsZUFBZSxDQUFDLE1BQTRCO0FBQ2xELFVBQUUsTUFBTSxnQkFBZ0I7QUFDeEIsYUFBSyxlQUFlLFlBQVk7QUFBQSxNQUNsQyxDQUFDO0FBQ0QsV0FBSyxpQkFBaUIsS0FBSyxJQUFJLHNCQUFzQjtBQUdyRCxZQUFNLE9BQU8sS0FBSyxJQUFJLE1BQU0sTUFBTSxLQUFLLFdBQVcsRUFBRSxTQUFTLElBQUksRUFBRSxTQUFTLEVBQUUsRUFBRSxlQUFlLEVBQUUsZUFBZSxLQUFLLENBQUM7QUFDdEgsV0FBSyxHQUFHLGVBQWUsQ0FBQyxNQUE0QjtBQUNsRCxVQUFFLE1BQU0sZ0JBQWdCO0FBQ3hCLGFBQUssZUFBZSxXQUFXO0FBQUEsTUFDakMsQ0FBQztBQUNELFdBQUssaUJBQWlCLE1BQU0sS0FBSyxpQkFBaUI7QUFHbEQsWUFBTSxLQUFLLEtBQUssSUFBSSxNQUFNLEtBQUssS0FBSyxTQUFTLEVBQUUsU0FBUyxJQUFJLEVBQUUsU0FBUyxFQUFFLEVBQUUsZUFBZSxFQUFFLGVBQWUsS0FBSyxDQUFDO0FBQ2pILFlBQU0sS0FBSyxLQUFLLElBQUksTUFBTSxLQUFLLEtBQUssU0FBUyxFQUFFLFNBQVMsSUFBSSxFQUFFLFNBQVMsSUFBSSxFQUFFLFNBQVMsRUFBRSxFQUFFLGVBQWUsRUFBRSxlQUFlLEtBQUssQ0FBQztBQUNoSSxZQUFNLGlCQUFpQixDQUFDLE1BQTRCO0FBQ2xELFVBQUUsTUFBTSxnQkFBZ0I7QUFDeEIsYUFBSyxlQUFlLFVBQVU7QUFBQSxNQUNoQztBQUNBLFNBQUcsR0FBRyxlQUFlLGNBQWM7QUFDbkMsU0FBRyxHQUFHLGVBQWUsY0FBYztBQUNuQyxXQUFLLGlCQUFpQixLQUFLLEtBQUssa0JBQWtCO0FBR2xELFlBQU0sYUFBeUM7QUFBQSxRQUM3QyxDQUFDLEtBQUssS0FBSyxJQUFJO0FBQUEsUUFDZixDQUFDLEtBQUssS0FBSyxJQUFJO0FBQUEsUUFDZixDQUFDLE1BQU0sS0FBSyxJQUFJO0FBQUEsUUFDaEIsQ0FBQyxNQUFNLEtBQUssSUFBSTtBQUFBLFFBQ2hCLENBQUMsS0FBSyxLQUFLLElBQUk7QUFBQSxRQUNmLENBQUMsS0FBSyxLQUFLLElBQUk7QUFBQSxRQUNmLENBQUMsTUFBTSxLQUFLLElBQUk7QUFBQSxRQUNoQixDQUFDLE1BQU0sS0FBSyxHQUFJO0FBQUEsUUFDaEIsQ0FBQyxLQUFLLEtBQUssSUFBSTtBQUFBLE1BQ2pCO0FBQ0EsaUJBQVcsQ0FBQyxJQUFJLElBQUksRUFBRSxLQUFLLFlBQVk7QUFDckMsY0FBTSxPQUFPLEtBQUssSUFBSSxNQUFNLElBQUksSUFBSSxVQUFVLEVBQUUsU0FBUyxFQUFFLEVBQUUsU0FBUyxJQUFJLEtBQUssSUFBSztBQUNwRixhQUFLLFNBQVMsS0FBSyxJQUFJO0FBQUEsTUFDekI7QUFHQSxXQUFLLGdCQUFnQixLQUFLLElBQ3ZCLFVBQVUsVUFBVSxHQUFHLFVBQVUsR0FBRyxTQUFTLFNBQVMsR0FBVSxDQUFDLEVBQ2pFLFNBQVMsRUFBRTtBQUFBLElBQ2hCO0FBQUEsSUFFUSxpQkFBaUIsR0FBVyxHQUFXLE1BQW9CO0FBQ2pFLFdBQUssSUFDRixLQUFLLEdBQUcsR0FBRyxNQUFNO0FBQUEsUUFDaEIsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsT0FBTztBQUFBLFFBQ1AsaUJBQWlCO0FBQUEsUUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxNQUN4QixDQUFDLEVBQ0EsVUFBVSxHQUFHLEVBQ2IsU0FBUyxFQUFFO0FBQUEsSUFDaEI7QUFBQSxJQUVRLGVBQXFCO0FBQzNCLFdBQUssYUFBYSxLQUFLLElBQUksT0FBTyxHQUFHLEdBQUcsSUFBSSxVQUFVLElBQUksRUFBRSxlQUFlLEtBQUssU0FBVSxJQUFJLEVBQUUsV0FBVyxLQUFLLEVBQUUsU0FBUyxFQUFFO0FBRTdILFdBQUssZ0JBQWdCLEtBQUssSUFBSSxRQUFRLEtBQUssS0FBSyxJQUFJLElBQUksU0FBVSxJQUFJLEVBQUUsU0FBUyxFQUFFO0FBQ25GLFdBQUssVUFBVSxLQUFLLElBQUksT0FBTyxLQUFLLEtBQUssb0JBQW9CLEVBQUUsU0FBUyxFQUFFO0FBQzFFLFdBQUssZ0JBQWdCLGdCQUFnQixLQUFLO0FBQUEsSUFDNUM7QUFBQSxJQUVRLGdCQUFnQixLQUFhLE9BQWdCLFVBQVUsR0FBUztBQUN0RSxXQUFLLFFBQVEsU0FBUyxLQUFLO0FBQzNCLFVBQUksS0FBSyx1QkFBdUIsS0FBSztBQUNuQyxhQUFLLHFCQUFxQjtBQUMxQixjQUFNLE9BQU8sS0FBSyxTQUFTLEdBQUcsS0FBSyxFQUFFLFFBQVEsQ0FBQyxLQUFLLElBQUksR0FBRyxjQUFjLE1BQU0sZUFBZSxJQUFJO0FBQ2pHLGFBQUssUUFBUSxVQUFVLEtBQUssT0FBTyxDQUFDLEdBQUcsS0FBSyxPQUFPLENBQUMsQ0FBQztBQUNyRCxZQUFJLEtBQUssTUFBTSxPQUFPLEdBQUcsR0FBRztBQUMxQixlQUFLLFFBQVEsS0FBSyxLQUFLLElBQUk7QUFBQSxRQUM3QjtBQUFBLE1BQ0Y7QUFFQSxVQUFJLFVBQVUsS0FBSyxJQUFJLFNBQVMsTUFBTSxHQUFHO0FBQ3ZDLGNBQU0sT0FBTyxLQUFLLFNBQVMsR0FBRyxLQUFLLEVBQUUsUUFBUSxDQUFDLEtBQUssSUFBSSxHQUFHLGNBQWMsTUFBTSxlQUFlLElBQUk7QUFDakcsY0FBTSxPQUFPLGNBQUFBLFFBQU8sS0FBSyxNQUFPLFVBQVUsS0FBSyxnQkFBaUIsS0FBSyxnQkFBZ0IsaUJBQWlCLEtBQUssSUFBSTtBQUMvRyxhQUFLLFFBQVEsTUFBTSxZQUFZO0FBQUEsTUFDakMsT0FBTztBQUNMLGFBQUssUUFBUSxNQUFNLFlBQVk7QUFBQSxNQUNqQztBQUFBLElBQ0Y7QUFBQSxJQUVRLGFBQW1CO0FBRXpCLFlBQU0sWUFBZ0M7QUFBQSxRQUNwQyxDQUFDLEtBQUssR0FBRztBQUFBLFFBQ1QsQ0FBQyxLQUFLLEdBQUc7QUFBQSxRQUNULENBQUMsS0FBSyxHQUFHO0FBQUEsUUFDVCxDQUFDLEtBQUssR0FBRztBQUFBLFFBQ1QsQ0FBQyxNQUFNLEdBQUc7QUFBQSxNQUNaO0FBQ0EsZUFBUyxJQUFJLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDMUIsY0FBTSxRQUFRLFVBQVUsSUFBSSxVQUFVLE1BQU07QUFDNUMsY0FBTSxTQUFTLEtBQUssSUFBSSxPQUFPLE1BQU0sQ0FBQyxHQUFHLE1BQU0sQ0FBQyxHQUFHLGlCQUFpQixFQUFFLFNBQVMsRUFBRTtBQUNqRixjQUFNLE9BQU8sS0FBSyxTQUFTLFdBQVcsS0FBSyxFQUFFLFFBQVEsQ0FBQyxLQUFLLElBQUksR0FBRyxjQUFjLEdBQUcsZUFBZSxJQUFJO0FBQ3RHLGVBQU8sVUFBVSxLQUFLLE9BQU8sQ0FBQyxHQUFHLEtBQUssT0FBTyxDQUFDLENBQUM7QUFDL0MsWUFBSSxLQUFLLE1BQU0sT0FBTyxXQUFXLEVBQUcsUUFBTyxLQUFLLFdBQVc7QUFFM0QsYUFBSyxNQUFNLEtBQUs7QUFBQSxVQUNkO0FBQUEsVUFDQSxPQUFPLE1BQU0sQ0FBQztBQUFBLFVBQ2QsT0FBTyxNQUFNLENBQUM7QUFBQSxVQUNkLFNBQVMsV0FBVyxJQUFJLEtBQUssVUFBVSxNQUFNLEVBQUUsQ0FBQztBQUFBLFVBQ2hELFNBQVMsV0FBVyxJQUFJLEtBQUssVUFBVSxNQUFNLEVBQUUsQ0FBQztBQUFBLFVBQ2hELFdBQVcsTUFBTSxJQUFJO0FBQUEsVUFDckIsU0FBUztBQUFBLFVBQ1QsT0FBTyxLQUFLLElBQUk7QUFBQSxRQUNsQixDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUVRLG9CQUEwQjtBQUNoQyxlQUFTLElBQUksR0FBRyxJQUFJLElBQUksS0FBSztBQUMzQixjQUFNLElBQUksY0FBQUEsUUFBTyxLQUFLLFFBQVEsR0FBRyxPQUFPO0FBQ3hDLGNBQU0sSUFBSSxjQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLE9BQU87QUFDeEMsY0FBTSxNQUFNLEtBQUssSUFBSSxPQUFPLEdBQUcsR0FBRyxjQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLENBQUMsR0FBRyxVQUFVLElBQUksRUFBRSxTQUFTLEVBQUU7QUFDeEYsYUFBSyxhQUFhLEtBQUs7QUFBQSxVQUNyQjtBQUFBLFVBQ0EsSUFBSSxjQUFBQSxRQUFPLEtBQUssYUFBYSxLQUFLLEVBQUU7QUFBQSxVQUNwQyxJQUFJLGNBQUFBLFFBQU8sS0FBSyxhQUFhLElBQUksRUFBRTtBQUFBLFVBQ25DLFdBQVcsY0FBQUEsUUFBTyxLQUFLLGFBQWEsR0FBRyxLQUFLLEtBQUssQ0FBQztBQUFBLFFBQ3BELENBQUM7QUFBQSxNQUNIO0FBQUEsSUFDRjtBQUFBLElBRVEsc0JBQTRCO0FBQ2xDLFdBQUssUUFBUSxLQUFLLFVBQVUsR0FBRyxHQUFHLFNBQVMsT0FBTztBQUNsRCxXQUFLLFFBQVEsS0FBSyxZQUFZLEtBQUssU0FBUyxNQUFNLEtBQUssR0FBRztBQUUxRCxZQUFNLGNBQWMsTUFBTTtBQUN4QixjQUFNLElBQUksS0FBSyxNQUFNO0FBQ3JCLGNBQU0sSUFBSSxLQUFLLE1BQU07QUFFckIsY0FBTSxPQUFPLGNBQUFBLFFBQU8sS0FBSyxNQUFNLEtBQUssSUFBSSxJQUFJLE1BQU0sSUFBSSxHQUFHLEdBQUcsTUFBTSxJQUFJO0FBQ3RFLGFBQUssUUFBUSxLQUFLLFFBQVEsSUFBSTtBQUFBLE1BQ2hDO0FBQ0Esa0JBQVk7QUFDWixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLE1BQU0sR0FBRyxVQUFVLFdBQVc7QUFHbkMsV0FBSyxNQUFNLEdBQUcsZUFBZSxDQUFDLFlBQWtDO0FBQzlELFlBQUksS0FBSyxXQUFXLFdBQVcsYUFBYSxLQUFLLElBQUksWUFBWSxFQUFHO0FBQ3BFLDBCQUFrQjtBQUNsQixjQUFNLEtBQUssY0FBQUEsUUFBTyxLQUFLLE1BQU0sUUFBUSxRQUFRLElBQUksVUFBVSxFQUFFO0FBQzdELGNBQU0sS0FBSyxjQUFBQSxRQUFPLEtBQUssTUFBTSxRQUFRLFFBQVEsS0FBSyxVQUFVLEVBQUU7QUFDOUQsYUFBSyxhQUFhLEVBQUUsR0FBRyxJQUFJLEdBQUcsR0FBRztBQUNqQyxhQUFLLFdBQVcsWUFBWSxJQUFJLEVBQUUsRUFBRSxXQUFXLElBQUk7QUFBQSxNQUNyRCxDQUFDO0FBRUQsVUFBSSxLQUFLLE1BQU0sVUFBVTtBQUN2QixhQUFLLFVBQVUsS0FBSyxNQUFNLFNBQVMsaUJBQWlCO0FBQ3BELGFBQUssT0FBTztBQUFBLFVBQ1YsR0FBRyxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzlELEdBQUcsS0FBSyxNQUFNLFNBQVMsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxVQUM5RCxHQUFHLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxDQUFDO0FBQUEsVUFDOUQsR0FBRyxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzlELEdBQUcsS0FBSyxNQUFNLFNBQVMsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxVQUM5RCxPQUFPLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxLQUFLO0FBQUEsVUFDdEUsR0FBRyxLQUFLLE1BQU0sU0FBUyxPQUFPLGNBQUFBLFFBQU8sTUFBTSxTQUFTLFNBQVMsQ0FBQztBQUFBLFVBQzlELEdBQUcsS0FBSyxNQUFNLFNBQVMsT0FBTyxjQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxVQUM5RCxLQUFLLEtBQUssTUFBTSxTQUFTLE9BQU8sY0FBQUEsUUFBTyxNQUFNLFNBQVMsU0FBUyxHQUFHO0FBQUEsUUFDcEU7QUFFQSxhQUFLLEtBQUssRUFBRSxHQUFHLFFBQVEsTUFBTSxLQUFLLG1CQUFtQixDQUFDO0FBQ3RELGFBQUssS0FBSyxNQUFNLEdBQUcsUUFBUSxNQUFNO0FBQy9CLGNBQUksS0FBSyxXQUFXLFdBQVcsU0FBUztBQUN0QyxpQkFBSyxVQUFVO0FBQUEsVUFDakIsV0FBVyxLQUFLLFdBQVcsV0FBVyxhQUFhLENBQUMsS0FBSyxJQUFJLFlBQVksR0FBRztBQUMxRSxpQkFBSyxtQkFBbUI7QUFBQSxVQUMxQjtBQUFBLFFBQ0YsQ0FBQztBQUNELGFBQUssS0FBSyxFQUFFLEdBQUcsUUFBUSxNQUFNO0FBQzNCLGNBQUksS0FBSyxXQUFXLFdBQVcsV0FBVztBQUN4QyxvQkFBUSxJQUFJO0FBQ1osaUJBQUssSUFBSSxhQUFhO0FBQUEsVUFDeEI7QUFBQSxRQUNGLENBQUM7QUFDRCxhQUFLLEtBQUssRUFBRSxHQUFHLFFBQVEsTUFBTTtBQUMzQixnQkFBTSxRQUFRLGdCQUFnQjtBQUM5QixlQUFLLElBQUksY0FBYyxLQUFLO0FBQUEsUUFDOUIsQ0FBQztBQUNELGFBQUssS0FBSyxJQUFJLEdBQUcsUUFBUSxNQUFNO0FBQzdCLGNBQUksS0FBSyxJQUFJLFlBQVksR0FBRztBQUMxQixpQkFBSyxJQUFJLGFBQWEsS0FBSztBQUFBLFVBQzdCLFdBQVcsS0FBSyxJQUFJLGFBQWEsR0FBRztBQUNsQyxpQkFBSyxJQUFJLGFBQWEsSUFBSTtBQUFBLFVBQzVCO0FBQUEsUUFDRixDQUFDO0FBQUEsTUFDSDtBQUFBLElBQ0Y7QUFBQSxJQUVRLFdBQWlCO0FBQ3ZCLFdBQUssTUFBTSxJQUFJLFNBQVM7QUFBQSxRQUN0QixTQUFTLE1BQU0sS0FBSyxVQUFVO0FBQUEsUUFDOUIsV0FBVyxNQUFNO0FBQ2Ysa0JBQVEsSUFBSTtBQUNaLGVBQUssTUFBTSxRQUFRO0FBQUEsUUFDckI7QUFBQSxRQUNBLG1CQUFtQixNQUFNO0FBQ3ZCLGtCQUFRLE9BQU87QUFDZiw4QkFBb0IsS0FBSyxVQUFVO0FBQ25DLGVBQUssSUFBSSxLQUFLLEtBQUssVUFBVTtBQUM3QixlQUFLLElBQUksVUFBVSw4REFBOEQ7QUFBQSxRQUNuRjtBQUFBLFFBQ0EsaUJBQWlCLE1BQU0sS0FBSyxvQkFBb0I7QUFBQSxRQUNoRCxjQUFjLENBQUMsU0FBUyxTQUFTLEtBQUssaUJBQWlCLFNBQVMsSUFBSTtBQUFBLFFBQ3BFLGNBQWMsQ0FBQyxTQUFTLEtBQUssaUJBQWlCLElBQUk7QUFBQSxRQUNsRCxnQkFBZ0IsQ0FBQyxTQUFTLEtBQUssbUJBQW1CLElBQUk7QUFBQSxRQUN0RCxjQUFjLE1BQU0sS0FBSyxpQkFBaUI7QUFBQSxRQUMxQyxlQUFlLE1BQU0sS0FBSyxrQkFBa0I7QUFBQSxRQUM1QyxrQkFBa0IsQ0FBQyxXQUFXLEtBQUsscUJBQXFCLE1BQU07QUFBQSxRQUM5RCxrQkFBa0IsQ0FBQyxPQUFPO0FBQ3hCLGNBQUksSUFBSTtBQUNOLGlCQUFLLGVBQWUsRUFBRTtBQUFBLFVBQ3hCLE9BQU87QUFDTCxvQkFBUSxNQUFNLEVBQUUsUUFBUSxLQUFLLENBQUM7QUFDOUIsaUJBQUssSUFBSSxhQUFhLElBQUk7QUFBQSxVQUM1QjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLGNBQWMsTUFBTSxnQkFBZ0I7QUFBQSxNQUN0QyxDQUFDO0FBQ0QsV0FBSyxJQUFJLGNBQWMsYUFBYSxDQUFDO0FBQ3JDLFdBQUssSUFBSSxLQUFLLEtBQUssVUFBVTtBQUFBLElBQy9CO0FBQUEsSUFFUSxZQUFrQjtBQUN4QixVQUFJLEtBQUssV0FBVyxXQUFXLFFBQVM7QUFDeEMsd0JBQWtCO0FBQ2xCLGNBQVEsT0FBTztBQUNmLFdBQUssV0FBVyxTQUFTO0FBQ3pCLFdBQUssSUFBSSxLQUFLLEtBQUssVUFBVTtBQUM3QixXQUFLLElBQUksVUFBVSxtRkFBbUY7QUFBQSxJQUN4RztBQUFBLElBRVEsZUFBZSxJQUEwQjtBQUMvQyxVQUFJLEtBQUssV0FBVyxXQUFXLFVBQVc7QUFDMUMsd0JBQWtCO0FBQ2xCLFlBQU0sS0FBSyxVQUFVLEtBQUssQ0FBQyxNQUFNLEVBQUUsT0FBTyxFQUFFO0FBQzVDLFVBQUksQ0FBQyxHQUFJO0FBRVQsWUFBTSxPQUFPLGNBQUFBLFFBQU8sS0FBSyxTQUFTLFFBQVEsS0FBSyxRQUFRLEdBQUcsS0FBSyxRQUFRLEdBQUcsR0FBRyxXQUFXLEdBQUcsU0FBUztBQUNwRyxVQUFJLFFBQVEsSUFBSTtBQUNkLGFBQUssdUJBQXVCLEVBQUU7QUFBQSxNQUNoQyxPQUFPO0FBQ0wsYUFBSyxhQUFhLEVBQUUsR0FBRyxHQUFHLFdBQVcsR0FBRyxHQUFHLFdBQVcsaUJBQWlCLEdBQUc7QUFDMUUsYUFBSyxXQUFXLFlBQVksR0FBRyxXQUFXLEdBQUcsU0FBUyxFQUFFLFdBQVcsSUFBSTtBQUN2RSxhQUFLLElBQUksYUFBYSxFQUFFO0FBQ3hCLGdCQUFRLE1BQU0sRUFBRSxRQUFRLElBQUksQ0FBQztBQUFBLE1BQy9CO0FBQUEsSUFDRjtBQUFBLElBRVEsdUJBQXVCLElBQTBCO0FBQ3ZELFdBQUssaUJBQWlCO0FBQ3RCLGNBQVEsT0FBTztBQUNmLFdBQUssSUFBSSxhQUFhLEVBQUU7QUFBQSxJQUMxQjtBQUFBLElBRVEsbUJBQXlCO0FBQy9CLFdBQUssYUFBYTtBQUNsQixXQUFLLGdCQUFnQixpQkFBaUIsS0FBSztBQUFBLElBQzdDO0FBQUEsSUFFUSxxQkFBMkI7QUFDakMsVUFBSSxPQUE4QjtBQUNsQyxVQUFJLFdBQVc7QUFDZixpQkFBVyxNQUFNLFdBQVc7QUFDMUIsY0FBTSxJQUFJLGNBQUFBLFFBQU8sS0FBSyxTQUFTLFFBQVEsS0FBSyxRQUFRLEdBQUcsS0FBSyxRQUFRLEdBQUcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUNqRixZQUFJLElBQUksR0FBRyxTQUFTLE1BQU0sSUFBSSxVQUFVO0FBQ3RDLGlCQUFPO0FBQ1AscUJBQVc7QUFBQSxRQUNiO0FBQUEsTUFDRjtBQUNBLFVBQUksTUFBTTtBQUNSLGFBQUssdUJBQXVCLEtBQUssRUFBRTtBQUFBLE1BQ3JDO0FBQUEsSUFDRjtBQUFBLElBRVEsaUJBQWlCLFNBQTJCLE1BQXNCO0FBQ3hFLFVBQUksZ0JBQWdCLEtBQUssWUFBWSxTQUFTLElBQUksR0FBRztBQUNuRCxhQUFLLGlCQUFpQjtBQUN0QixnQkFBUSxPQUFPO0FBQ2YsYUFBSyxvQkFBb0I7QUFDekIsYUFBSyxJQUFJLEtBQUssS0FBSyxVQUFVO0FBQzdCLGNBQU0sSUFBSSxLQUFLLFdBQVcsT0FBTyxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sT0FBTztBQUM3RCxhQUFLLGtCQUFrQixLQUFLLFFBQVEsR0FBRyxLQUFLLFFBQVEsSUFBSSxJQUFJLEdBQUcsRUFBRSxJQUFJLEtBQUssV0FBVyxJQUFJLEVBQUUsVUFBVSxJQUFJLFNBQVM7QUFBQSxNQUNwSDtBQUFBLElBQ0Y7QUFBQSxJQUVRLGlCQUFpQixNQUF5QjtBQUNoRCxpQkFBVyxLQUFLLFlBQVksSUFBSTtBQUNoQyxXQUFLLGlCQUFpQjtBQUN0QixjQUFRLFFBQVEsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUNoQyxXQUFLLElBQUksS0FBSyxLQUFLLFVBQVU7QUFBQSxJQUMvQjtBQUFBLElBRVEsbUJBQW1CLE1BQXVCO0FBQ2hELG1CQUFhLEtBQUssWUFBWSxJQUFJO0FBQ2xDLFdBQUssaUJBQWlCO0FBQ3RCLGNBQVEsT0FBTztBQUNmLFdBQUssSUFBSSxLQUFLLEtBQUssVUFBVTtBQUFBLElBQy9CO0FBQUEsSUFFUSxtQkFBeUI7QUFDL0IsWUFBTSxNQUFNLGdCQUFnQixLQUFLLFVBQVU7QUFDM0MsVUFBSSxJQUFJLElBQUk7QUFDVixhQUFLLGlCQUFpQjtBQUN0QixnQkFBUSxNQUFNO0FBQ2QsYUFBSyxrQkFBa0IsTUFBTSxLQUFLLHFCQUFxQixTQUFTO0FBQUEsTUFDbEUsT0FBTztBQUNMLGdCQUFRLFFBQVEsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUFBLE1BQ2xDO0FBQ0EsV0FBSyxJQUFJLFVBQVUsSUFBSSxPQUFPO0FBQzlCLFdBQUssSUFBSSxLQUFLLEtBQUssVUFBVTtBQUFBLElBQy9CO0FBQUEsSUFFUSxvQkFBMEI7QUFDaEMsWUFBTSxNQUFNLG1CQUFtQixLQUFLLFVBQVU7QUFDOUMsVUFBSSxJQUFJLElBQUk7QUFDVixhQUFLLGlCQUFpQjtBQUN0QixnQkFBUSxPQUFPO0FBQ2YsYUFBSyxrQkFBa0IsS0FBSyxLQUFLLGlDQUFpQyxTQUFTO0FBQUEsTUFDN0UsT0FBTztBQUNMLGdCQUFRLFFBQVEsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUFBLE1BQ2xDO0FBQ0EsV0FBSyxJQUFJLFVBQVUsSUFBSSxPQUFPO0FBQzlCLFdBQUssSUFBSSxLQUFLLEtBQUssVUFBVTtBQUFBLElBQy9CO0FBQUEsSUFFUSxxQkFBcUIsUUFBa0M7QUFDN0QsWUFBTSxNQUFNLHNCQUFzQixLQUFLLFlBQVksTUFBTTtBQUN6RCxVQUFJLElBQUksSUFBSTtBQUNWLGFBQUssaUJBQWlCO0FBQ3RCLGdCQUFRLFdBQVcsU0FBUyxVQUFVLFdBQVcsU0FBUyxVQUFVLE1BQU07QUFDMUUsYUFBSyxrQkFBa0IsS0FBSyxLQUFLLFdBQVcsU0FBUyx5QkFBeUIsV0FBVyxTQUFTLHdCQUF3QixzQkFBc0IsV0FBVyxTQUFTLFlBQVksU0FBUztBQUFBLE1BQzNMO0FBQ0EsV0FBSyxJQUFJLFVBQVUsSUFBSSxPQUFPO0FBQzlCLFdBQUssSUFBSSxLQUFLLEtBQUssVUFBVTtBQUFBLElBQy9CO0FBQUEsSUFFUSxzQkFBNEI7QUFDbEMsVUFBSSxLQUFLLFdBQVcsV0FBVyxVQUFXO0FBQzFDLHdCQUFrQjtBQUdsQixVQUFJLEtBQUssV0FBVyxXQUFXLFlBQVksQ0FBQyxLQUFLLFdBQVcsd0JBQXdCO0FBQ2xGLGdCQUFRLFFBQVE7QUFDaEIsYUFBSyxlQUFlLFlBQVk7QUFDaEMsYUFBSyxJQUFJLFVBQVUsNEVBQTRFO0FBQy9GO0FBQUEsTUFDRjtBQUVBLFlBQU0sVUFBVSxjQUFjLEtBQUssVUFBVTtBQUU3QyxVQUFJLEtBQUssV0FBVyxXQUFXLFVBQVU7QUFDdkMsZ0JBQVEsUUFBUSxZQUFZLFlBQVksTUFBTTtBQUM5QyxhQUFLLGtCQUFrQixLQUFLLEtBQUssSUFBSSxRQUFRLFlBQVksa0JBQWtCLFNBQVM7QUFBQSxNQUN0RixXQUFXLEtBQUssV0FBVyxXQUFXLFVBQVU7QUFDOUMsZ0JBQVEsUUFBUTtBQUNoQixhQUFLLElBQUksYUFBYSxZQUFZO0FBQUEsTUFDcEMsV0FBVyxLQUFLLFdBQVcsV0FBVyxVQUFVO0FBQzlDLGdCQUFRLFNBQVMsRUFBRSxRQUFRLEtBQUssQ0FBQztBQUFBLE1BQ25DLE9BQU87QUFDTCxnQkFBUSxPQUFPO0FBQUEsTUFDakI7QUFFQSxVQUFJLFFBQVEsWUFBWSxHQUFHO0FBQ3pCLGdCQUFRLE1BQU07QUFDZCxhQUFLLHdCQUF3QjtBQUFBLE1BQy9CO0FBRUEsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxvQkFBb0I7QUFDekIsV0FBSyxJQUFJLEtBQUssS0FBSyxVQUFVO0FBQzdCLFdBQUssSUFBSSxVQUFVLEdBQUcsUUFBUSxRQUFRLFdBQVcsUUFBUSxRQUFRLENBQUMsS0FBSyxFQUFFLElBQUksSUFBSTtBQUFBLElBQ25GO0FBQUEsSUFFUSwwQkFBZ0M7QUFDdEMsWUFBTSxTQUFTLEtBQUssTUFBTSxLQUFLLENBQUMsTUFBTSxDQUFDLEVBQUUsT0FBTztBQUNoRCxVQUFJLFFBQVE7QUFDVixlQUFPLFVBQVU7QUFDakIsZUFBTyxVQUFVO0FBQ2pCLGVBQU8sVUFBVSxVQUFVO0FBQzNCLGFBQUssa0JBQWtCLE9BQU8sT0FBTyxHQUFHLE9BQU8sT0FBTyxJQUFJLElBQUksNEJBQTRCLFNBQVM7QUFBQSxNQUNyRztBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUFrQixHQUFXLEdBQVcsU0FBaUIsT0FBcUI7QUFDcEYsWUFBTSxNQUFNLEtBQUssSUFDZCxLQUFLLEdBQUcsR0FBRyxTQUFTO0FBQUEsUUFDbkIsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1g7QUFBQSxRQUNBLGlCQUFpQjtBQUFBLFFBQ2pCLFNBQVMsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsTUFDeEIsQ0FBQyxFQUNBLFVBQVUsR0FBRyxFQUNiLFNBQVMsRUFBRTtBQUVkLFdBQUssT0FBTyxJQUFJO0FBQUEsUUFDZCxTQUFTO0FBQUEsUUFDVCxHQUFHLElBQUk7QUFBQSxRQUNQLE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxRQUNWLE1BQU07QUFBQSxRQUNOLFlBQVksTUFBTSxJQUFJLFFBQVE7QUFBQSxNQUNoQyxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsc0JBQTRCO0FBQ2xDLFlBQU0sV0FBVyxLQUFLLFdBQVcsV0FBVztBQUM1QyxpQkFBVyxLQUFLLEtBQUssV0FBVyxRQUFRO0FBQ3RDLGNBQU0sWUFBWSxpQkFBaUIsQ0FBQztBQUVwQyxZQUFJLFFBQVE7QUFDWixZQUFJLFdBQVc7QUFDYixrQkFBUTtBQUFBLFFBQ1YsV0FBVyxFQUFFLFNBQVMsU0FBUztBQUM3QixrQkFBUTtBQUFBLFFBQ1YsV0FBVyxFQUFFLFNBQVMsUUFBUTtBQUM1QixrQkFBUTtBQUFBLFFBQ1YsT0FBTztBQUNMLGtCQUFRO0FBQUEsUUFDVjtBQUVBLG1CQUFXLE1BQU0sS0FBSyxrQkFBa0IsRUFBRSxFQUFFLEdBQUc7QUFDN0MsYUFBRyxTQUFTLEtBQUs7QUFDakIsY0FBSSxVQUFVO0FBQ1osZUFBRyxRQUFRLFFBQVE7QUFBQSxVQUNyQixXQUFXLFdBQVc7QUFDcEIsZUFBRyxRQUFRLFFBQVE7QUFBQSxVQUNyQixPQUFPO0FBQ0wsZUFBRyxVQUFVO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFFQSxjQUFNLE9BQU8sS0FBSyxlQUFlLEVBQUUsRUFBRTtBQUNyQyxZQUFJLE1BQU07QUFDUixlQUFLLFFBQVEsR0FBRyxFQUFFLElBQUksV0FBVyxXQUFXLEVBQUUsSUFBSSxFQUFFLFVBQVUsRUFBRTtBQUFBLFFBQ2xFO0FBRUEsY0FBTSxNQUFNLEtBQUssVUFBVSxFQUFFLEVBQUU7QUFDL0IsWUFBSSxPQUFPLE1BQU07QUFDZixjQUFJLE1BQU07QUFDVixnQkFBTSxLQUFLLEtBQUssSUFBSTtBQUNwQixnQkFBTSxLQUFLLEtBQUssSUFBSTtBQUNwQixjQUFJLFVBQVUsU0FBVSxJQUFJO0FBQzVCLGNBQUksZ0JBQWdCLElBQUksSUFBSSxLQUFLLEdBQUcsQ0FBQztBQUNyQyxnQkFBTSxNQUFNLEVBQUUsWUFBWSxLQUFLLFVBQVcsRUFBRSxZQUFZLEtBQUssV0FBVztBQUN4RSxjQUFJLFVBQVUsS0FBSyxDQUFDO0FBQ3BCLGNBQUksZ0JBQWdCLElBQUksSUFBSSxLQUFLLElBQUksR0FBSSxNQUFNLEVBQUUsV0FBWSxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsUUFDekU7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEscUJBQTJCO0FBQ2pDLFlBQU0sSUFBSSxLQUFLLFdBQVc7QUFDMUIsV0FBSyxXQUFXLFFBQVEsbUJBQW1CLENBQUMsQ0FBQztBQUU3QyxpQkFBVyxRQUFRLEtBQUssVUFBVTtBQUNoQyxhQUFLLFFBQVEsaUJBQWlCLENBQUMsQ0FBQztBQUFBLE1BQ2xDO0FBRUEsVUFBSSxNQUFNLFVBQVU7QUFDbEIsYUFBSyxjQUFjLGFBQWEsVUFBVSxJQUFJO0FBQUEsTUFDaEQsV0FBVyxNQUFNLFVBQVU7QUFDekIsYUFBSyxjQUFjLGFBQWEsVUFBVSxJQUFJO0FBQUEsTUFDaEQsV0FBVyxNQUFNLFVBQVU7QUFDekIsYUFBSyxjQUFjLGFBQWEsVUFBVSxJQUFJO0FBQUEsTUFDaEQsT0FBTztBQUNMLGFBQUssY0FBYyxhQUFhLFVBQVUsSUFBSTtBQUFBLE1BQ2hEO0FBR0EsaUJBQVcsS0FBSyxLQUFLLGNBQWM7QUFDakMsWUFBSSxNQUFNLFVBQVU7QUFDbEIsWUFBRSxJQUFJLGFBQWEsVUFBVSxJQUFJO0FBQ2pDLFlBQUUsS0FBSyxjQUFBQSxRQUFPLEtBQUssYUFBYSxHQUFHLEVBQUU7QUFDckMsWUFBRSxLQUFLLGNBQUFBLFFBQU8sS0FBSyxhQUFhLElBQUksRUFBRTtBQUFBLFFBQ3hDLFdBQVcsTUFBTSxVQUFVO0FBQ3pCLFlBQUUsSUFBSSxhQUFhLFVBQVUsSUFBSTtBQUNqQyxZQUFFLEtBQUssY0FBQUEsUUFBTyxLQUFLLGFBQWEsS0FBSyxFQUFFO0FBQ3ZDLFlBQUUsS0FBSyxjQUFBQSxRQUFPLEtBQUssYUFBYSxLQUFLLEVBQUU7QUFBQSxRQUN6QyxXQUFXLE1BQU0sVUFBVTtBQUN6QixZQUFFLElBQUksYUFBYSxVQUFVLElBQUk7QUFDakMsWUFBRSxLQUFLLGNBQUFBLFFBQU8sS0FBSyxhQUFhLEtBQUssR0FBRztBQUN4QyxZQUFFLEtBQUssY0FBQUEsUUFBTyxLQUFLLGFBQWEsSUFBSSxFQUFFO0FBQUEsUUFDeEMsT0FBTztBQUNMLFlBQUUsSUFBSSxhQUFhLFVBQVUsSUFBSTtBQUNqQyxZQUFFLEtBQUssY0FBQUEsUUFBTyxLQUFLLGFBQWEsS0FBSyxHQUFHO0FBQ3hDLFlBQUUsS0FBSyxjQUFBQSxRQUFPLEtBQUssYUFBYSxJQUFJLEdBQUc7QUFBQSxRQUN6QztBQUFBLE1BQ0Y7QUFFQSxXQUFLLFdBQVcsS0FBSyxXQUFXO0FBQUEsSUFDbEM7QUFBQSxJQUVPLE9BQU8sT0FBZSxPQUFxQjtBQUNoRCxVQUFJLEtBQUssT0FBUTtBQUNqQixZQUFNLEtBQUssS0FBSyxJQUFJLFFBQVEsS0FBTSxJQUFJO0FBQ3RDLFdBQUssZUFBZSxFQUFFO0FBQUEsSUFDeEI7QUFBQSxJQUVRLGVBQWUsSUFBa0I7QUFFdkMsV0FBSyxlQUFlO0FBQ3BCLFdBQUssV0FBVyxLQUFLLFdBQVc7QUFHaEMsaUJBQVcsS0FBSyxLQUFLLGNBQWM7QUFDakMsVUFBRSxhQUFhLEtBQUs7QUFDcEIsVUFBRSxJQUFJLE1BQU0sRUFBRSxLQUFLLEtBQUssSUFBSSxFQUFFLFNBQVMsSUFBSSxNQUFNO0FBQ2pELFVBQUUsSUFBSSxLQUFLLEVBQUUsS0FBSztBQUNsQixZQUFJLEVBQUUsSUFBSSxJQUFJLElBQUssR0FBRSxJQUFJLElBQUksVUFBVTtBQUN2QyxZQUFJLEVBQUUsSUFBSSxJQUFJLFVBQVUsR0FBSSxHQUFFLElBQUksSUFBSTtBQUN0QyxZQUFJLEVBQUUsSUFBSSxJQUFJLElBQUssR0FBRSxJQUFJLElBQUksVUFBVTtBQUN2QyxZQUFJLEVBQUUsSUFBSSxJQUFJLFVBQVUsR0FBSSxHQUFFLElBQUksSUFBSTtBQUFBLE1BQ3hDO0FBR0EsV0FBSyxZQUFZLEVBQUU7QUFHbkIsVUFBSSxLQUFLLFdBQVcsV0FBVyxhQUFhLENBQUMsS0FBSyxJQUFJLFlBQVksR0FBRztBQUNuRSxhQUFLLGNBQWMsRUFBRTtBQUFBLE1BQ3ZCLFdBQVcsS0FBSyxjQUFjLEdBQUc7QUFDL0IsYUFBSyxnQkFBZ0IsZ0JBQWdCLEtBQUs7QUFBQSxNQUM1QztBQUVBLFdBQUssaUJBQWlCO0FBQUEsSUFDeEI7QUFBQSxJQUVRLGNBQWMsSUFBa0I7QUFDdEMsVUFBSSxLQUFLLGFBQWEsR0FBRztBQUN2QixhQUFLLGNBQWM7QUFDbkIsWUFBSSxLQUFLLGNBQWMsR0FBRztBQUN4QixlQUFLLGdCQUFnQixnQkFBZ0IsS0FBSztBQUFBLFFBQzVDO0FBQ0E7QUFBQSxNQUNGO0FBRUEsVUFBSSxLQUFLO0FBQ1QsVUFBSSxLQUFLO0FBRVQsVUFBSSxLQUFLLFdBQVcsS0FBSyxNQUFNO0FBQzdCLFlBQUksS0FBSyxRQUFRLEtBQUssVUFBVSxLQUFLLEtBQUssRUFBRSxPQUFRLE9BQU07QUFDMUQsWUFBSSxLQUFLLFFBQVEsTUFBTSxVQUFVLEtBQUssS0FBSyxFQUFFLE9BQVEsT0FBTTtBQUMzRCxZQUFJLEtBQUssUUFBUSxHQUFHLFVBQVUsS0FBSyxLQUFLLEVBQUUsT0FBUSxPQUFNO0FBQ3hELFlBQUksS0FBSyxRQUFRLEtBQUssVUFBVSxLQUFLLEtBQUssRUFBRSxPQUFRLE9BQU07QUFBQSxNQUM1RDtBQUdBLFlBQU0sT0FBTyxVQUFVLGNBQWMsVUFBVSxZQUFZLElBQUksQ0FBQztBQUNoRSxZQUFNLE1BQU0sS0FBSyxDQUFDO0FBQ2xCLFVBQUksS0FBSztBQUNQLFlBQUksS0FBSyxJQUFJLElBQUksS0FBSyxDQUFDLEtBQUssQ0FBQyxJQUFJLEtBQU0sT0FBTSxJQUFJLEtBQUssQ0FBQztBQUN2RCxZQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssQ0FBQyxLQUFLLENBQUMsSUFBSSxLQUFNLE9BQU0sSUFBSSxLQUFLLENBQUM7QUFDdkQsY0FBTSxlQUFlLFFBQVEsSUFBSSxRQUFRLENBQUMsR0FBRyxPQUFPO0FBQ3BELFlBQUksZ0JBQWdCLENBQUMsS0FBSyxxQkFBcUI7QUFDN0MsZUFBSyxtQkFBbUI7QUFBQSxRQUMxQjtBQUNBLGFBQUssc0JBQXNCO0FBQUEsTUFDN0I7QUFFQSxVQUFJLEtBQUssSUFBSSxFQUFFLElBQUksUUFBUSxLQUFLLElBQUksRUFBRSxJQUFJLE1BQU07QUFFOUMsYUFBSyxhQUFhO0FBQ2xCLGFBQUssV0FBVyxXQUFXLEtBQUs7QUFBQSxNQUNsQyxXQUFXLEtBQUssWUFBWTtBQUMxQixjQUFNLEtBQUssS0FBSyxXQUFXLElBQUksS0FBSyxRQUFRO0FBQzVDLGNBQU0sS0FBSyxLQUFLLFdBQVcsSUFBSSxLQUFLLFFBQVE7QUFDNUMsY0FBTSxPQUFPLEtBQUssTUFBTSxJQUFJLEVBQUU7QUFDOUIsWUFBSSxRQUFRLElBQUk7QUFDZCxnQkFBTSxVQUFVLEtBQUssV0FBVztBQUNoQyxlQUFLLGFBQWE7QUFDbEIsZUFBSyxXQUFXLFdBQVcsS0FBSztBQUNoQyxjQUFJLFNBQVM7QUFDWCxpQkFBSyx1QkFBdUIsT0FBTztBQUFBLFVBQ3JDO0FBQUEsUUFDRixPQUFPO0FBQ0wsZUFBSyxLQUFLO0FBQ1YsZUFBSyxLQUFLO0FBQUEsUUFDWjtBQUFBLE1BQ0Y7QUFFQSxZQUFNLE1BQU0sS0FBSyxNQUFNLElBQUksRUFBRTtBQUM3QixVQUFJLE1BQU0sTUFBTTtBQUNkLGNBQU0sS0FBSyxLQUFLLEtBQUssSUFBSSxHQUFHLEdBQUc7QUFDL0IsY0FBTSxLQUFLLEtBQUssS0FBSyxJQUFJLEdBQUcsR0FBRztBQUMvQixhQUFLLFFBQVEsSUFBSSxjQUFBQSxRQUFPLEtBQUssTUFBTSxLQUFLLFFBQVEsSUFBSSxLQUFLLGdCQUFnQixJQUFJLElBQUksVUFBVSxFQUFFO0FBQzdGLGFBQUssUUFBUSxJQUFJLGNBQUFBLFFBQU8sS0FBSyxNQUFNLEtBQUssUUFBUSxJQUFJLEtBQUssZ0JBQWdCLElBQUksS0FBSyxVQUFVLEVBQUU7QUFDOUYsYUFBSyxjQUFjLFlBQVksS0FBSyxRQUFRLEdBQUcsS0FBSyxRQUFRLElBQUksQ0FBQztBQUNqRSxhQUFLLFFBQVEsU0FBUyxLQUFLLEtBQUssUUFBUSxJQUFJLElBQUs7QUFFakQsWUFBSSxLQUFLLElBQUksRUFBRSxLQUFLLEtBQUssSUFBSSxFQUFFLEdBQUc7QUFDaEMsZUFBSyxnQkFBZ0IsTUFBTSxJQUFJLFVBQVU7QUFDekMsZUFBSyxnQkFBZ0IscUJBQXFCLEtBQUssa0JBQWtCLFFBQVEsYUFBYTtBQUFBLFFBQ3hGLFdBQVcsS0FBSyxHQUFHO0FBQ2pCLGVBQUssZ0JBQWdCO0FBQ3JCLGVBQUssZ0JBQWdCLHFCQUFxQixPQUFPLGFBQWE7QUFBQSxRQUNoRSxPQUFPO0FBQ0wsZUFBSyxnQkFBZ0I7QUFDckIsZUFBSyxnQkFBZ0IsbUJBQW1CLE9BQU8sYUFBYTtBQUFBLFFBQzlEO0FBRUEsYUFBSyxnQkFBZ0I7QUFDckIsWUFBSSxLQUFLLGdCQUFnQixHQUFHO0FBQzFCLGVBQUssZUFBZTtBQUNwQixrQkFBUSxRQUFRLEVBQUUsUUFBUSxNQUFNLFFBQVEsS0FBSyxDQUFDO0FBQUEsUUFDaEQ7QUFBQSxNQUNGLE9BQU87QUFDTCxhQUFLLGdCQUFnQixnQkFBZ0IsS0FBSztBQUFBLE1BQzVDO0FBQUEsSUFDRjtBQUFBLElBRVEsWUFBWSxJQUFrQjtBQUNwQyxZQUFNLFlBQWdDO0FBQUEsUUFDcEMsQ0FBQyxLQUFLLEdBQUc7QUFBQSxRQUNULENBQUMsS0FBSyxHQUFHO0FBQUEsUUFDVCxDQUFDLEtBQUssR0FBRztBQUFBLFFBQ1QsQ0FBQyxLQUFLLEdBQUc7QUFBQSxRQUNULENBQUMsTUFBTSxHQUFHO0FBQUEsUUFDVixDQUFDLEtBQUssR0FBRztBQUFBLE1BQ1g7QUFFQSxpQkFBVyxLQUFLLEtBQUssT0FBTztBQUMxQixZQUFJLEVBQUUsU0FBUztBQUNiLGdCQUFNLEtBQUssRUFBRSxVQUFVLEVBQUUsT0FBTztBQUNoQyxnQkFBTSxLQUFLLEVBQUUsVUFBVSxFQUFFLE9BQU87QUFDaEMsZ0JBQU0sSUFBSSxLQUFLLE1BQU0sSUFBSSxFQUFFO0FBQzNCLGNBQUksSUFBSSxJQUFJO0FBRVYsY0FBRSxVQUFVO0FBQ1osY0FBRSxPQUFPLFlBQVksS0FBSyxHQUFHO0FBQzdCLGNBQUUsWUFBWTtBQUFBLFVBQ2hCLE9BQU87QUFDTCxjQUFFLE9BQU8sS0FBTSxLQUFLLElBQUssTUFBTTtBQUMvQixjQUFFLE9BQU8sS0FBTSxLQUFLLElBQUssTUFBTTtBQUMvQixpQkFBSyxZQUFZLEdBQUcsa0JBQWtCLEtBQUssR0FBRyxHQUFHO0FBQUEsVUFDbkQ7QUFDQTtBQUFBLFFBQ0Y7QUFFQSxZQUFJLEVBQUUsWUFBWSxHQUFHO0FBQ25CLFlBQUUsYUFBYTtBQUNmLGVBQUssWUFBWSxHQUFHLGFBQWEsRUFBRSxPQUFPLE9BQU8sQ0FBQztBQUNsRCxjQUFJLEVBQUUsYUFBYSxHQUFHO0FBQ3BCLGtCQUFNLE9BQU8sVUFBVSxjQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLFVBQVUsU0FBUyxDQUFDLENBQUM7QUFDbkUsY0FBRSxVQUFVLEtBQUssQ0FBQyxJQUFJLGNBQUFBLFFBQU8sS0FBSyxRQUFRLEtBQUssRUFBRTtBQUNqRCxjQUFFLFVBQVUsS0FBSyxDQUFDLElBQUksY0FBQUEsUUFBTyxLQUFLLFFBQVEsS0FBSyxFQUFFO0FBQUEsVUFDbkQ7QUFBQSxRQUNGLE9BQU87QUFDTCxnQkFBTSxLQUFLLEVBQUUsVUFBVSxFQUFFLE9BQU87QUFDaEMsZ0JBQU0sS0FBSyxFQUFFLFVBQVUsRUFBRSxPQUFPO0FBQ2hDLGdCQUFNLElBQUksS0FBSyxNQUFNLElBQUksRUFBRTtBQUMzQixjQUFJLElBQUksSUFBSTtBQUNWLGNBQUUsWUFBWSxjQUFBQSxRQUFPLEtBQUssYUFBYSxLQUFLLENBQUc7QUFBQSxVQUNqRCxPQUFPO0FBQ0wsY0FBRSxPQUFPLEtBQU0sS0FBSyxJQUFLLEVBQUUsUUFBUTtBQUNuQyxjQUFFLE9BQU8sS0FBTSxLQUFLLElBQUssRUFBRSxRQUFRO0FBQ25DLGNBQUUsT0FBTyxTQUFTLEtBQUssRUFBRSxPQUFPLElBQUksSUFBSztBQUN6QyxpQkFBSyxZQUFZLEdBQUcsa0JBQWtCLEtBQUssR0FBRyxFQUFFLEtBQUs7QUFBQSxVQUN2RDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsWUFBWSxPQUFrQixLQUFhLE9BQWdCLFNBQXVCO0FBQ3hGLFlBQU0sT0FBTyxTQUFTLEtBQUs7QUFDM0IsVUFBSSxNQUFNLE9BQU8sTUFBTSxhQUFhLFFBQVEsS0FBSztBQUMvQyxjQUFNLE9BQU8sS0FBSyxTQUFTLEdBQUcsS0FBSyxFQUFFLFFBQVEsQ0FBQyxLQUFLLElBQUksR0FBRyxjQUFjLEtBQUssZUFBZSxJQUFJO0FBQ2hHLGNBQU0sT0FBTyxVQUFVLEtBQUssT0FBTyxDQUFDLEdBQUcsS0FBSyxPQUFPLENBQUMsQ0FBQztBQUNyRCxZQUFJLEtBQUssTUFBTSxPQUFPLEdBQUcsR0FBRztBQUMxQixnQkFBTSxPQUFPLEtBQUssS0FBSyxJQUFJO0FBQUEsUUFDN0I7QUFBQSxNQUNGO0FBQ0EsVUFBSSxVQUFVLEtBQUssUUFBUSxrQkFBa0I7QUFDM0MsY0FBTSxPQUFPLEtBQUssU0FBUyxHQUFHLEtBQUssRUFBRSxRQUFRLENBQUMsS0FBSyxJQUFJLEdBQUcsY0FBYyxLQUFLLGVBQWUsSUFBSTtBQUNoRyxjQUFNLE9BQU8sTUFBTSxZQUFZLGNBQUFBLFFBQU8sS0FBSyxNQUFPLFVBQVUsS0FBSyxnQkFBaUIsS0FBSyxnQkFBZ0IsY0FBYyxNQUFNLEdBQUc7QUFBQSxNQUNoSSxPQUFPO0FBQ0wsY0FBTSxPQUFPLE1BQU0sWUFBWTtBQUFBLE1BQ2pDO0FBQUEsSUFDRjtBQUFBLElBRVEsdUJBQTZCO0FBQ25DLGFBQU8sT0FBTztBQUFBLFFBQ1osT0FBTztBQUFBLFVBQ0wsUUFBUSxLQUFLLFdBQVc7QUFBQSxVQUN4QixPQUFPLEtBQUssV0FBVztBQUFBLFVBQ3ZCLE9BQU8sS0FBSyxJQUFJLEdBQUcsSUFBSSxLQUFLLFdBQVcsV0FBVztBQUFBLFVBQ2xELE1BQU0sS0FBSyxXQUFXO0FBQUEsVUFDdEIsUUFBUSxLQUFLLFdBQVc7QUFBQSxVQUN4QixPQUFPLEtBQUssV0FBVztBQUFBLFVBQ3ZCLE9BQU8sS0FBSyxXQUFXO0FBQUEsVUFDdkIsU0FBUyxLQUFLLFdBQVc7QUFBQSxVQUN6QixlQUFlLEtBQUssV0FBVztBQUFBLFVBQy9CLFFBQVEsRUFBRSxHQUFHLEtBQUssTUFBTSxLQUFLLFFBQVEsQ0FBQyxHQUFHLEdBQUcsS0FBSyxNQUFNLEtBQUssUUFBUSxDQUFDLEVBQUU7QUFBQSxRQUN6RTtBQUFBLFFBQ0EsS0FBSyxDQUFDLFlBQW9CO0FBQ3hCLGdCQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGdCQUFNLEtBQUssVUFBVTtBQUNyQixtQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsaUJBQUssZUFBZSxFQUFFO0FBQUEsVUFDeEI7QUFBQSxRQUNGO0FBQUEsUUFDQSxPQUFPLE1BQU07QUFDWCxlQUFLLFNBQVM7QUFBQSxRQUNoQjtBQUFBLFFBQ0EsUUFBUSxNQUFNO0FBQ1osZUFBSyxTQUFTO0FBQUEsUUFDaEI7QUFBQSxRQUNBLGVBQWUsTUFBTTtBQUNuQixlQUFLLG9CQUFvQjtBQUFBLFFBQzNCO0FBQUEsUUFDQSxlQUFlLENBQUMsT0FBOEI7QUFDNUMsZUFBSyxJQUFJLGFBQWEsRUFBRTtBQUFBLFFBQzFCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLG1CQUF5QjtBQUMvQixVQUFJLENBQUMsT0FBTyxLQUFNO0FBQ2xCLFlBQU0sS0FBSyxPQUFPLEtBQUs7QUFDdkIsU0FBRyxTQUFTLEtBQUssV0FBVztBQUM1QixTQUFHLFFBQVEsS0FBSyxXQUFXO0FBQzNCLFNBQUcsUUFBUSxLQUFLLElBQUksR0FBRyxJQUFJLEtBQUssV0FBVyxXQUFXO0FBQ3RELFNBQUcsT0FBTyxLQUFLLFdBQVc7QUFDMUIsU0FBRyxTQUFTLEtBQUssV0FBVztBQUM1QixTQUFHLFFBQVEsS0FBSyxXQUFXO0FBQzNCLFNBQUcsUUFBUSxLQUFLLFdBQVc7QUFDM0IsU0FBRyxVQUFVLEtBQUssV0FBVztBQUM3QixTQUFHLGdCQUFnQixLQUFLLFdBQVc7QUFDbkMsU0FBRyxPQUFPLElBQUksS0FBSyxNQUFNLEtBQUssUUFBUSxDQUFDO0FBQ3ZDLFNBQUcsT0FBTyxJQUFJLEtBQUssTUFBTSxLQUFLLFFBQVEsQ0FBQztBQUFBLElBQ3pDO0FBQUEsRUFDRjs7O0FEMW5DQSxXQUFTLCtCQUErQixNQUF5QjtBQUMvRCxVQUFNLFFBQVMsS0FBSyxVQUErRTtBQUNuRyxVQUFNLFlBQVksT0FBTyxVQUFVLHFCQUFxQjtBQUN4RCxVQUFNLFdBQVcsT0FBTyxVQUFVLG9CQUFvQjtBQUN0RCxRQUFJLENBQUMsYUFBYSxDQUFDLFlBQVksU0FBUyxpQkFBa0I7QUFDMUQsYUFBUyxtQkFBbUI7QUFDNUIsVUFBTSxVQUFVLFNBQVM7QUFDekIsYUFBUyxNQUFNLFNBQXFCLEtBQVUsSUFBUyxJQUFTO0FBQzlELGNBQVEsS0FBSyxNQUFNLEtBQUssSUFBSSxFQUFFO0FBQzlCLFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxRQUFRLEdBQUcsUUFBUTtBQUN6QixZQUFNLFdBQ0osQ0FBQyxHQUFHLGFBQ0osT0FBTyxVQUFVLGVBQUFDLFFBQU8sU0FBUyxTQUFTLFVBQzFDLE9BQU8sVUFBVSxlQUFBQSxRQUFPLFNBQVMsU0FBUyxVQUMxQyxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU8sS0FDVCxFQUFFLE9BQU87QUFDWCxnQkFBVSxlQUFlLFlBQVksQ0FBQztBQUN0QyxVQUFJLFVBQVU7QUFDWixjQUFNLElBQUksS0FBSyxTQUFTO0FBQ3hCLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQ2QsVUFBRSxDQUFDLElBQUksSUFBSSxFQUFFLENBQUM7QUFDZCxVQUFFLENBQUMsSUFBSSxJQUFJLEVBQUUsQ0FBQztBQUNkLFVBQUUsQ0FBQyxJQUFJLElBQUksRUFBRSxDQUFDO0FBQUEsTUFDaEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsT0FBYTtBQUNwQixTQUFLLG1CQUFtQjtBQUV4QixVQUFNLFNBQXVDO0FBQUEsTUFDM0MsTUFBTSxlQUFBQSxRQUFPO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLE9BQU8sT0FBTztBQUFBLFFBQ2QsUUFBUSxPQUFPO0FBQUEsTUFDakI7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsV0FBVztBQUFBLFFBQ1QsVUFBVSxDQUFDLFNBQXNCO0FBQy9CLHlDQUErQixJQUFJO0FBQ25DLGdCQUFNLFNBQVMsS0FBSztBQUNwQixjQUFJLFFBQVE7QUFDVixtQkFBTyxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUNqRCxnQkFBRSxlQUFlO0FBQUEsWUFDbkIsQ0FBQztBQUFBLFVBQ0g7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFVBQVU7QUFBQSxJQUNwQjtBQUVBLFFBQUksZUFBQUEsUUFBTyxLQUFLLE1BQU07QUFBQSxFQUN4QjtBQUVBLE9BQUs7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
