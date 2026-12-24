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

  // ../tmp/pf-build-phaser-shim-5OKLWW/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-5OKLWW/phaser-global-shim.cjs"(exports, module) {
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

  // src/audio/sound.ts
  var DomainAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.38,
        sfxVolume: 0.65,
        muteStorageKey: "shogunate_rice_ledger_muted",
        defaultSfxMinGapMs: 35
      });
    }
    async initAndUnlock() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load({
          bgm: "assets/audio/bgm_koto.mp3"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 900 });
      }
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    /** Crisp wooden soroban abacus bead click */
    playAbacusClick() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      const baseFreq = 980 + Math.random() * 240;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.032);
      gain.gain.setValueAtTime(1e-3, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 4e-3);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.042);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.045);
    }
    /** Traditional hyoshigi woodblock clack when sealing annual budget */
    playWoodblockClack() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      [0, 0.11].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        const freq = idx === 0 ? 1120 : 1260;
        osc.frequency.setValueAtTime(freq, now + offset);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.62, now + offset + 0.065);
        gain.gain.setValueAtTime(1e-3, now + offset);
        gain.gain.linearRampToValueAtTime(0.32, now + offset + 4e-3);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + offset + 0.075);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now + offset);
        osc.stop(now + offset + 0.08);
      });
    }
    /** Pentatonic koto/chime flourish for festivals and town upgrades */
    playFestivalChime() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const notes = [587.33, 659.25, 880, 1174.66];
      notes.forEach((freq, i) => {
        const t = now + i * 0.085;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(1e-3, t);
        gain.gain.linearRampToValueAtTime(0.18, t + 0.01);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.45);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(t);
        osc.stop(t + 0.48);
      });
    }
    /** Rushing wind & rumble when a typhoon strikes */
    playTyphoonWind() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const duration = 0.85;
      const bufferSize = Math.floor(ctx.sampleRate * duration);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(280, now);
      filter.frequency.exponentialRampToValueAtTime(640, now + 0.35);
      filter.frequency.exponentialRampToValueAtTime(210, now + duration);
      filter.Q.value = 1.6;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(1e-3, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.22);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + duration);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(dest);
      noise.start(now);
      noise.stop(now + duration);
    }
    /** Low temple gong warning for debt or critical morale/favor */
    playWarningGong() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.exponentialRampToValueAtTime(142, now + 0.65);
      gain.gain.setValueAtTime(1e-3, now);
      gain.gain.linearRampToValueAtTime(0.26, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.72);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(now);
      osc.stop(now + 0.75);
    }
    /** Crisp metallic coin clink for debt repayment */
    playCoinClink() {
      const ctx = this.audio.context;
      const dest = this.audio.sfxGain;
      if (!ctx || !dest || this.audio.isMuted()) return;
      const now = ctx.currentTime;
      [1560, 2090].forEach((freq, i) => {
        const t = now + i * 0.055;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, t);
        gain.gain.setValueAtTime(1e-3, t);
        gain.gain.linearRampToValueAtTime(0.14, t + 6e-3);
        gain.gain.exponentialRampToValueAtTime(1e-3, t + 0.16);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(t);
        osc.stop(t + 0.18);
      });
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/scenes/DomainScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/data/events.ts
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  var TOKUGAWA_GLOSSARY = [
    {
      term: "Koku (\u77F3)",
      definition: "The traditional Japanese measure of rice volume\u2014roughly 180 liters\u2014considered enough to feed one person for a year. Tokugawa domains were taxed and ranked by their annual koku output."
    },
    {
      term: "Sankin-Kotai (\u53C2\u52E4\u4EA4\u4EE3)",
      definition: 'The Shogunate\u2019s "alternate attendance" system requiring daimyo lords to travel in costly processions to Edo every other year while leaving their families in Edo as political guarantees of loyalty.'
    },
    {
      term: "Jokamachi (\u57CE\u4E0B\u753A)",
      definition: "A castle-town built around a daimyo\u2019s fortress. Artisans and merchants gathered here to supply samurai households, turning sleepy domains into thriving hubs of craft and trade."
    },
    {
      term: "Samurai Stipends (\u4FF8\u7984)",
      definition: "During the Tokugawa Peace, samurai served as salaried administrators rather than battlefield warriors, paid annual rice stipends from the domain granaries."
    },
    {
      term: "Merchant Debt & Fudasashi",
      definition: "Because samurai stipends and Edo processions required silver coin, domains relied on Osaka and Edo rice brokers (fudasashi). Overspending trapped many domains in compounding merchant debt."
    },
    {
      term: "Soroban (\u7B97\u76E4)",
      definition: "The Japanese wooden bead abacus used by domain stewards and castle-town merchants to tally harvests, canal repairs, and tax ledgers."
    }
  ];
  function buildDomainEvents() {
    return [
      {
        id: "autumn_typhoon",
        title: "Fierce Autumn Typhoon",
        tag: "Typhoon Warning",
        isTyphoon: true,
        description: "Gale winds and torrential rain sweep across the valley, overflowing the indigo river and threatening the earthen dikes of your terraced rice paddies.",
        historyNote: "<strong>Historical Note:</strong> Late-summer typhoons frequently ruined Tokugawa rice harvests. Domains with strong river embankments and reserve granaries avoided famine and peasant uprisings.",
        choices: [
          {
            id: "emergency_dikes",
            label: "Mobilize Emergency Dike Repair (\u2212120 koku)",
            effectText: "Protects terraced paddies (\u22128% paddy health instead of \u221224%), +6 Peasant Morale.",
            apply: (s) => {
              if (s.kokuReserve >= 120) {
                s.kokuReserve -= 120;
              } else {
                const shortfall = 120 - s.kokuReserve;
                s.kokuReserve = 0;
                s.merchantDebt += shortfall;
              }
              s.paddyHealth = clamp(s.paddyHealth - 8, 15, 100);
              s.peasantMorale = clamp(s.peasantMorale + 6, 0, 100);
              return "Workers reinforced the dikes before the storm crested!";
            }
          },
          {
            id: "weather_storm",
            label: "Shelter Granaries & Endure the Storm (0 koku)",
            effectText: "Saves rice reserve, but floods damage paddies (\u221224% paddy health, \u22126 Morale).",
            apply: (s) => {
              s.paddyHealth = clamp(s.paddyHealth - 24, 15, 100);
              s.peasantMorale = clamp(s.peasantMorale - 6, 0, 100);
              return "Floodwaters breached the lower terraces. Extra irrigation funds will be needed.";
            }
          }
        ]
      },
      {
        id: "artisan_silk_boom",
        title: "Jokamachi Artisan Guild Boom",
        tag: "Castle-Town Commerce",
        isFestival: true,
        description: "Master indigo dyers and lacquerware artisans seek a charter to open new workshops along the riverfront market street.",
        historyNote: "<strong>Historical Note:</strong> Under the Tokugawa Peace, castle-towns (jokamachi) flourished as specialty crafts\u2014pottery, silk, lacquer, and sake\u2014generated vital silver tax revenue.",
        choices: [
          {
            id: "grant_charter",
            label: "Grant Tax-Light Guild Charter (\u221260 koku)",
            effectText: "+14 Town Commerce, +100 koku commerce bonus next year, +5 Peasant Morale.",
            apply: (s) => {
              if (s.kokuReserve >= 60) {
                s.kokuReserve -= 60;
              } else {
                s.merchantDebt += 60 - s.kokuReserve;
                s.kokuReserve = 0;
              }
              s.commerceLevel = clamp(s.commerceLevel + 14, 0, 100);
              s.peasantMorale = clamp(s.peasantMorale + 5, 0, 100);
              return "New indigo-dyer storefronts line the jokamachi riverfront!";
            }
          },
          {
            id: "levy_license",
            label: "Levy Immediate Merchant License Fee (+110 koku)",
            effectText: "+110 koku now, +4 Town Commerce, \u22124 Peasant Morale.",
            apply: (s) => {
              s.kokuReserve += 110;
              s.commerceLevel = clamp(s.commerceLevel + 4, 0, 100);
              s.peasantMorale = clamp(s.peasantMorale - 4, 0, 100);
              return "Merchant fees swell the granary treasury immediately.";
            }
          }
        ]
      },
      {
        id: "shogunate_inspector",
        title: "Shogunate Inspector Arrives",
        tag: "Edo Mandate",
        description: "An official inspector (junkenshi) from Edo rides through the highway barrier gate to review your domain roads, castle walls, and tax ledgers.",
        historyNote: "<strong>Historical Note:</strong> The Tokugawa Shogunate dispatched traveling inspectors to monitor every daimyo\u2019s loyalty, castle upkeep, and governance.",
        choices: [
          {
            id: "lavish_banquet",
            label: "Host Formal Tea & Castle Inspection (\u221290 koku)",
            effectText: "+12 Shogunate Favor, +4 Samurai Loyalty.",
            apply: (s) => {
              if (s.kokuReserve >= 90) {
                s.kokuReserve -= 90;
              } else {
                s.merchantDebt += 90 - s.kokuReserve;
                s.kokuReserve = 0;
              }
              s.shogunateFavor = clamp(s.shogunateFavor + 12, 0, 100);
              s.samuraiLoyalty = clamp(s.samuraiLoyalty + 4, 0, 100);
              return "The Edo inspector praises your orderly castle and ledger!";
            }
          },
          {
            id: "modest_review",
            label: "Present Frugality & Honest Ledgers (0 koku)",
            effectText: "No cost; +4 Shogunate Favor if debt is under 200, else \u22126 Favor.",
            apply: (s) => {
              if (s.merchantDebt < 200) {
                s.shogunateFavor = clamp(s.shogunateFavor + 4, 0, 100);
                return "The inspector commends your frugal, debt-free stewardship.";
              } else {
                s.shogunateFavor = clamp(s.shogunateFavor - 6, 0, 100);
                return "The inspector frowns upon your mounting merchant debts.";
              }
            }
          }
        ]
      },
      {
        id: "peasant_petition",
        title: "Village Headmen Tax Petition",
        tag: "Rural Unrest",
        description: "Elders from the upper terraced villages gather peacefully at the river bridge, requesting a modest rice rebate after a taxing planting season.",
        historyNote: "<strong>Historical Note:</strong> Peasants formed the backbone of Tokugawa rice production. Ignoring village petitions risked hyakusho ikki (peasant uprisings), which also damaged a lord\u2019s standing in Edo.",
        choices: [
          {
            id: "grant_rebate",
            label: "Grant Granary Rice Rebate (\u221280 koku)",
            effectText: "+12 Peasant Morale, +5% Paddy Health as farmers tend terraces eagerly.",
            apply: (s) => {
              if (s.kokuReserve >= 80) {
                s.kokuReserve -= 80;
              } else {
                s.merchantDebt += 80 - s.kokuReserve;
                s.kokuReserve = 0;
              }
              s.peasantMorale = clamp(s.peasantMorale + 12, 0, 100);
              s.paddyHealth = clamp(s.paddyHealth + 5, 0, 100);
              return "Grateful villagers return to strengthen the upper rice terraces.";
            }
          },
          {
            id: "refuse_petition",
            label: "Uphold Full Rice Tax Collection (+50 koku)",
            effectText: "+50 koku now, \u221212 Peasant Morale, +4 Samurai Loyalty.",
            apply: (s) => {
              s.kokuReserve += 50;
              s.peasantMorale = clamp(s.peasantMorale - 12, 0, 100);
              s.samuraiLoyalty = clamp(s.samuraiLoyalty + 4, 0, 100);
              return "Full quotas are collected, but murmurs of discontent spread.";
            }
          }
        ]
      },
      {
        id: "autumn_festival",
        title: "Harvest Lantern Festival",
        tag: "Seasonal Festival",
        isFestival: true,
        description: "Town merchants and village shrines propose an autumn lantern festival along the riverfront to celebrate the Tokugawa peace and draw travelers from the Edo road.",
        historyNote: "<strong>Historical Note:</strong> Seasonal matsuri festivals unified samurai, artisans, and farmers while boosting inn and market trade along the highway.",
        choices: [
          {
            id: "sponsor_festival",
            label: "Sponsor Grand River Lanterns (\u221270 koku)",
            effectText: "+10 Peasant Morale, +8 Town Commerce, +5 Samurai Loyalty.",
            apply: (s) => {
              if (s.kokuReserve >= 70) {
                s.kokuReserve -= 70;
              } else {
                s.merchantDebt += 70 - s.kokuReserve;
                s.kokuReserve = 0;
              }
              s.peasantMorale = clamp(s.peasantMorale + 10, 0, 100);
              s.commerceLevel = clamp(s.commerceLevel + 8, 0, 100);
              s.samuraiLoyalty = clamp(s.samuraiLoyalty + 5, 0, 100);
              return "Vermilion lanterns illuminate the riverfront in joyful celebration!";
            }
          },
          {
            id: "quiet_observance",
            label: "Hold Modest Shrine Observance (0 koku)",
            effectText: "Saves rice reserve; +3 Peasant Morale.",
            apply: (s) => {
              s.peasantMorale = clamp(s.peasantMorale + 3, 0, 100);
              return "A quiet, dignified harvest prayer keeps the ledger steady.";
            }
          }
        ]
      },
      {
        id: "osaka_rice_surge",
        title: "Osaka Rice Exchange Surge",
        tag: "Merchant Market",
        description: "Rice prices at the Osaka Dojima Exchange have spiked! Brokers offer generous silver coin for surplus domain rice\u2014or favorable terms to clear existing debt.",
        historyNote: "<strong>Historical Note:</strong> Osaka\u2019s Dojima Rice Exchange became one of the world\u2019s earliest futures markets, where domains converted rice taxes into silver currency.",
        choices: [
          {
            id: "sell_surplus",
            label: "Export Rice to Osaka Exchange (+140 koku value)",
            effectText: "+140 koku treasury value, +5 Town Commerce, \u22124 Peasant Morale.",
            apply: (s) => {
              s.kokuReserve += 140;
              s.commerceLevel = clamp(s.commerceLevel + 5, 0, 100);
              s.peasantMorale = clamp(s.peasantMorale - 4, 0, 100);
              return "Osaka brokers pay top silver for your domain\u2019s prime harvest!";
            }
          },
          {
            id: "renegotiate_debt",
            label: "Renegotiate Merchant Debt Terms",
            effectText: "Cancels up to 180 koku of Merchant Debt (or +60 koku if debt-free).",
            apply: (s) => {
              if (s.merchantDebt > 0) {
                const cleared = Math.min(180, s.merchantDebt);
                s.merchantDebt -= cleared;
                return `Clever negotiation erased ${cleared} koku of merchant debt!`;
              } else {
                s.kokuReserve += 60;
                return "With clean books, brokers pay a 60 koku trade dividend!";
              }
            }
          }
        ]
      },
      {
        id: "summer_drought",
        title: "Dry Summer Winds",
        tag: "Weather Hazard",
        description: "Unusually sparse summer rains lower the valley river. Upper rice terraces risk cracking unless sluice gates are carefully managed.",
        historyNote: "<strong>Historical Note:</strong> Tokugawa domains invested heavily in mountain reservoirs and terraced sluice canals to double Japan\u2019s cultivated rice acreage over two centuries.",
        choices: [
          {
            id: "dredge_canals",
            label: "Dredge Mountain Sluices (\u221280 koku)",
            effectText: "+6% Paddy Health, prevents drought damage.",
            apply: (s) => {
              if (s.kokuReserve >= 80) {
                s.kokuReserve -= 80;
              } else {
                s.merchantDebt += 80 - s.kokuReserve;
                s.kokuReserve = 0;
              }
              s.paddyHealth = clamp(s.paddyHealth + 6, 0, 100);
              return "Mountain spring water flows cleanly through the upper terraces.";
            }
          },
          {
            id: "ration_water",
            label: "Ration Water Strictly (0 koku)",
            effectText: "\u221210% Paddy Health, \u22124 Peasant Morale, preserves granary.",
            apply: (s) => {
              s.paddyHealth = clamp(s.paddyHealth - 10, 15, 100);
              s.peasantMorale = clamp(s.peasantMorale - 4, 0, 100);
              return "Water rationing saved the core crop, though upper plots parched.";
            }
          }
        ]
      },
      {
        id: "samurai_academy",
        title: "Castle Retainer Academy",
        tag: "Samurai Quarters",
        description: "Senior retainers propose expanding the castle school to train younger samurai in calligraphy, accounting, and domain law during peacetime.",
        historyNote: "<strong>Historical Note:</strong> During 250 years of Tokugawa Peace, samurai transformed from warriors into educated bureaucrats, scholars, and domain administrators.",
        choices: [
          {
            id: "fund_academy",
            label: "Endow the Retainer School (\u221270 koku)",
            effectText: "+12 Samurai Loyalty, +6 Shogunate Favor.",
            apply: (s) => {
              if (s.kokuReserve >= 70) {
                s.kokuReserve -= 70;
              } else {
                s.merchantDebt += 70 - s.kokuReserve;
                s.kokuReserve = 0;
              }
              s.samuraiLoyalty = clamp(s.samuraiLoyalty + 12, 0, 100);
              s.shogunateFavor = clamp(s.shogunateFavor + 6, 0, 100);
              return "Scholarly retainers sharpen both brush and ledger in the keep!";
            }
          },
          {
            id: "defer_academy",
            label: "Defer Construction Until Harvests Grow (0 koku)",
            effectText: "No cost; \u22123 Samurai Loyalty.",
            apply: (s) => {
              s.samuraiLoyalty = clamp(s.samuraiLoyalty - 3, 0, 100);
              return "Retainers accept the delay, though morale cools slightly.";
            }
          }
        ]
      }
    ];
  }

  // src/sim/economy.ts
  var MAX_DEBT_LIMIT = 2400;
  function clamp2(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  function getTownTier(commerceLevel) {
    if (commerceLevel >= 72) return 3;
    if (commerceLevel >= 38) return 2;
    return 1;
  }
  function createInitialState() {
    return {
      screen: "title",
      year: 1,
      targetYears: 10,
      endlessMode: false,
      season: "Spring",
      isEdoYear: false,
      // Even years (2, 4, 6, 8, 10) are grand Edo Departure years
      kokuReserve: 620,
      lastHarvest: 540,
      lastCommerceIncome: 80,
      merchantDebt: 0,
      paddyHealth: 82,
      irrigationLevel: 1,
      commerceLevel: 24,
      shogunateFavor: 76,
      samuraiLoyalty: 78,
      peasantMorale: 76,
      typhoonActive: false,
      festivalActive: false,
      lastBannerText: "Year 1 Spring \u2014 Set your first annual koku ledger.",
      allocation: {
        samurai: 200,
        irrigation: 160,
        sankin: 120,
        town: 100
      },
      activeEvent: null,
      gameOverReason: null,
      score: 0,
      historyLog: []
    };
  }
  function computeSamuraiRequired(state2) {
    return 180 + Math.floor((state2.year - 1) / 3) * 20;
  }
  function computeSankinRequired(state2) {
    return state2.isEdoYear ? 220 : 100;
  }
  function computeIrrigationMaintenance(state2) {
    return 120 + (state2.irrigationLevel - 1) * 20;
  }
  function computeProjectedHarvest(state2) {
    const base = 420 + (state2.irrigationLevel - 1) * 75;
    const healthFactor = 0.45 + state2.paddyHealth / 100 * 0.7;
    const moraleFactor = 0.85 + state2.peasantMorale / 100 * 0.25;
    return Math.round(base * healthFactor * moraleFactor / 10) * 10;
  }
  function computeProjectedCommerce(state2) {
    const tier = getTownTier(state2.commerceLevel);
    const tierBonus = (tier - 1) * 45;
    return Math.round((45 + state2.commerceLevel * 2.1 + tierBonus) / 10) * 10;
  }
  function computeBudgetPreview(state2) {
    const alloc = state2.allocation;
    const totalAllocated = alloc.samurai + alloc.irrigation + alloc.sankin + alloc.town;
    const availableKoku = state2.kokuReserve;
    const netBalance = availableKoku - totalAllocated;
    return {
      availableKoku,
      totalAllocated,
      netBalance,
      projectedHarvest: computeProjectedHarvest(state2),
      projectedCommerce: computeProjectedCommerce(state2),
      samuraiRequired: computeSamuraiRequired(state2),
      sankinRequired: computeSankinRequired(state2),
      irrigationMaintenance: computeIrrigationMaintenance(state2)
    };
  }
  function setAllocationValue(state2, key, value) {
    state2.allocation[key] = clamp2(Math.round(value / 20) * 20, 0, 500);
  }
  function repayMerchantDebt(state2, amount = 100) {
    if (state2.merchantDebt <= 0 || state2.kokuReserve <= 0) return 0;
    const payable = Math.min(amount, state2.merchantDebt, state2.kokuReserve);
    state2.merchantDebt -= payable;
    state2.kokuReserve -= payable;
    state2.shogunateFavor = clamp2(state2.shogunateFavor + 2, 0, 100);
    recomputeScore(state2);
    return payable;
  }
  function recomputeScore(state2) {
    const pillarScore = state2.shogunateFavor * 6 + state2.samuraiLoyalty * 5 + state2.peasantMorale * 5;
    const infraScore = state2.paddyHealth * 4 + state2.commerceLevel * 7 + state2.irrigationLevel * 90;
    const wealthScore = Math.floor(state2.kokuReserve * 0.5) - Math.floor(state2.merchantDebt * 0.8);
    const yearBonus = (state2.year - 1) * 120;
    state2.score = Math.max(0, pillarScore + infraScore + wealthScore + yearBonus);
  }
  function checkFailureCondition(state2) {
    if (state2.shogunateFavor <= 0) {
      return "Domain Confiscation (Kaieki): Your failure to uphold Shogunate expectations and Edo duties led the Bakufu to strip your lord of this domain.";
    }
    if (state2.peasantMorale <= 0) {
      return "Peasant Uprising (Hyakusho Ikki): Exhausted by harsh levies and neglected terraces, villagers marched on the castle gates, forcing Shogunate intervention.";
    }
    if (state2.samuraiLoyalty <= 0) {
      return "Retainer Mutiny: Unpaid samurai retainers abandoned the castle keep, plunging the domain into disorder.";
    }
    if (state2.merchantDebt >= MAX_DEBT_LIMIT) {
      return "Merchant Bankruptcy: Compounding loans from Osaka rice brokers exceeded 2,400 koku, forcing creditors to seize the domain granaries.";
    }
    return null;
  }
  function evaluateDomainRank(state2) {
    recomputeScore(state2);
    const avgPillars = (state2.shogunateFavor + state2.samuraiLoyalty + state2.peasantMorale) / 3;
    if (avgPillars >= 78 && state2.merchantDebt === 0 && state2.commerceLevel >= 65) {
      return {
        rank: "S",
        title: "Grand Steward of the Tokugawa Peace",
        summary: "Your terraced paddies overflow with golden rice, the jokamachi sparkles with artisan guilds, and your Edo processions drew the Shogun\u2019s personal praise\u2014all without a single koku of debt."
      };
    }
    if (avgPillars >= 62 && state2.merchantDebt <= 300) {
      return {
        rank: "A",
        title: "Honored Domain Administrator",
        summary: "A steady soroban hand! Your domain weathered typhoons, honored its alternate-attendance duties, and grew a thriving castle-town."
      };
    }
    if (avgPillars >= 45) {
      return {
        rank: "B",
        title: "Steadfast Steward",
        summary: "You guided the domain safely through ten demanding years, though careful attention to irrigation and merchant debt will strengthen future harvests."
      };
    }
    return {
      rank: "C",
      title: "Weary Keeper of the Ledger",
      summary: "The domain endured its ten-year trial, yet unrest and strained granaries leave the next decade precarious."
    };
  }
  function pickAnnualEvent(state2) {
    const pool = buildDomainEvents();
    if (state2.year === 3 || state2.year === 7) {
      const typhoon = pool.find((e) => e.id === "autumn_typhoon");
      if (typhoon) return typhoon;
    }
    if (state2.peasantMorale < 55) {
      const petition = pool.find((e) => e.id === "peasant_petition");
      if (petition && state2.year % 2 === 1) return petition;
    }
    if (state2.merchantDebt > 250) {
      const osaka = pool.find((e) => e.id === "osaka_rice_surge");
      if (osaka && state2.year % 2 === 0) return osaka;
    }
    const index = (state2.year * 3 + Math.floor(state2.commerceLevel / 15)) % pool.length;
    return pool[index];
  }
  function resolveAnnualTurn(state2) {
    const prevTier = getTownTier(state2.commerceLevel);
    const alloc = state2.allocation;
    const totalSpent = alloc.samurai + alloc.irrigation + alloc.sankin + alloc.town;
    let debtAdded = 0;
    if (totalSpent <= state2.kokuReserve) {
      state2.kokuReserve -= totalSpent;
    } else {
      debtAdded = totalSpent - state2.kokuReserve;
      state2.kokuReserve = 0;
      state2.merchantDebt += debtAdded;
    }
    const samReq = computeSamuraiRequired(state2);
    if (alloc.samurai >= samReq + 40) {
      state2.samuraiLoyalty = clamp2(state2.samuraiLoyalty + 8, 0, 100);
    } else if (alloc.samurai >= samReq) {
      state2.samuraiLoyalty = clamp2(state2.samuraiLoyalty + 3, 0, 100);
    } else {
      const deficitRatio = (samReq - alloc.samurai) / Math.max(1, samReq);
      state2.samuraiLoyalty = clamp2(state2.samuraiLoyalty - Math.ceil(deficitRatio * 24), 0, 100);
      state2.peasantMorale = clamp2(state2.peasantMorale - 4, 0, 100);
    }
    const irrReq = computeIrrigationMaintenance(state2);
    if (alloc.irrigation >= irrReq + 80) {
      state2.paddyHealth = clamp2(state2.paddyHealth + 14, 0, 100);
      if (state2.irrigationLevel < 5 && state2.paddyHealth >= 88) {
        state2.irrigationLevel += 1;
      }
    } else if (alloc.irrigation >= irrReq) {
      state2.paddyHealth = clamp2(state2.paddyHealth + 6, 0, 100);
    } else {
      const deficit = irrReq - alloc.irrigation;
      state2.paddyHealth = clamp2(state2.paddyHealth - Math.ceil(deficit / 10), 15, 100);
    }
    const sankinReq = computeSankinRequired(state2);
    if (alloc.sankin >= sankinReq + 60) {
      state2.shogunateFavor = clamp2(state2.shogunateFavor + 10, 0, 100);
    } else if (alloc.sankin >= sankinReq) {
      state2.shogunateFavor = clamp2(state2.shogunateFavor + 3, 0, 100);
    } else {
      const deficitRatio = (sankinReq - alloc.sankin) / Math.max(1, sankinReq);
      state2.shogunateFavor = clamp2(state2.shogunateFavor - Math.ceil(deficitRatio * 26), 0, 100);
    }
    let festivalTriggered = false;
    if (alloc.town >= 160) {
      state2.commerceLevel = clamp2(state2.commerceLevel + 13, 0, 100);
      state2.peasantMorale = clamp2(state2.peasantMorale + 9, 0, 100);
      festivalTriggered = true;
    } else if (alloc.town >= 100) {
      state2.commerceLevel = clamp2(state2.commerceLevel + 7, 0, 100);
      state2.peasantMorale = clamp2(state2.peasantMorale + 4, 0, 100);
    } else if (alloc.town >= 40) {
      state2.commerceLevel = clamp2(state2.commerceLevel + 2, 0, 100);
    } else {
      state2.peasantMorale = clamp2(state2.peasantMorale - 5, 0, 100);
    }
    let interestCharged = 0;
    if (state2.merchantDebt > 0) {
      interestCharged = Math.round(state2.merchantDebt * 0.15 / 10) * 10;
      if (interestCharged < 10) interestCharged = 10;
      state2.merchantDebt += interestCharged;
      if (state2.merchantDebt > 700) {
        state2.shogunateFavor = clamp2(state2.shogunateFavor - 4, 0, 100);
      }
    }
    const harvestEarned = computeProjectedHarvest(state2);
    const commerceEarned = computeProjectedCommerce(state2);
    state2.lastHarvest = harvestEarned;
    state2.lastCommerceIncome = commerceEarned;
    state2.kokuReserve += harvestEarned + commerceEarned;
    const newTier = getTownTier(state2.commerceLevel);
    const townTierChanged = newTier > prevTier ? newTier : 0;
    state2.year += 1;
    state2.isEdoYear = state2.year % 2 === 0;
    state2.season = "Spring";
    state2.festivalActive = festivalTriggered;
    if (state2.isEdoYear && state2.allocation.sankin < 200) {
      state2.allocation.sankin = 220;
    } else if (!state2.isEdoYear && state2.allocation.sankin > 160) {
      state2.allocation.sankin = 100;
    }
    recomputeScore(state2);
    const failure = checkFailureCondition(state2);
    if (failure) {
      state2.gameOverReason = failure;
      state2.screen = "gameover";
      state2.activeEvent = null;
      state2.typhoonActive = false;
      return {
        harvestEarned,
        commerceEarned,
        interestCharged,
        debtAdded,
        typhoonTriggered: false,
        festivalTriggered,
        townTierChanged,
        summaryBanner: `Harvest +${harvestEarned} koku \xB7 Commerce +${commerceEarned} koku`,
        nextEvent: null
      };
    }
    if (!state2.endlessMode && state2.year > state2.targetYears) {
      state2.screen = "evaluating";
      state2.activeEvent = null;
      state2.typhoonActive = false;
      return {
        harvestEarned,
        commerceEarned,
        interestCharged,
        debtAdded,
        typhoonTriggered: false,
        festivalTriggered,
        townTierChanged,
        summaryBanner: `Ten-Year Stewardship Complete!`,
        nextEvent: null
      };
    }
    const nextEvent = pickAnnualEvent(state2);
    const typhoonTriggered = Boolean(nextEvent.isTyphoon);
    state2.typhoonActive = typhoonTriggered;
    state2.activeEvent = nextEvent;
    state2.screen = "event";
    const summaryBanner = `Harvest +${harvestEarned} koku \xB7 Commerce +${commerceEarned} koku${debtAdded > 0 ? ` \xB7 Borrowed ${debtAdded}` : ""}`;
    state2.lastBannerText = summaryBanner;
    state2.historyLog.push(`Year ${state2.year - 1}: ${summaryBanner}`);
    return {
      harvestEarned,
      commerceEarned,
      interestCharged,
      debtAdded,
      typhoonTriggered,
      festivalTriggered,
      townTierChanged,
      summaryBanner,
      nextEvent
    };
  }
  function applyActiveEventChoice(state2, choiceIndex) {
    if (!state2.activeEvent) return "";
    const choice = state2.activeEvent.choices[choiceIndex] ?? state2.activeEvent.choices[0];
    const outcome = choice.apply(state2);
    state2.activeEvent = null;
    state2.typhoonActive = false;
    state2.lastBannerText = outcome;
    recomputeScore(state2);
    const failure = checkFailureCondition(state2);
    if (failure) {
      state2.gameOverReason = failure;
      state2.screen = "gameover";
    } else {
      state2.screen = "playing";
    }
    return outcome;
  }

  // src/scenes/DomainScene.ts
  var MAP_W = 2048;
  var MAP_H = 1024;
  var PADDY_SPOTS = [
    { nx: 0.3, ny: 0.41, s: 0.72 },
    { nx: 0.43, ny: 0.41, s: 0.68 },
    { nx: 0.24, ny: 0.54, s: 0.78 },
    { nx: 0.38, ny: 0.57, s: 0.76 },
    { nx: 0.44, ny: 0.72, s: 0.8 }
  ];
  var DomainScene = class extends import_phaser.default.Scene {
    mapBg;
    castleSprite;
    paddySprites = [];
    townMain;
    townEast;
    townSouth;
    edoGateSprite;
    processionSprite;
    seasonTintRect;
    typhoonOverlay;
    particles = [];
    rainLines = [];
    lanternGlows = [];
    labelBadges = [];
    mapTx = { x: 0, y: 0, width: MAP_W, height: MAP_H, scale: 1 };
    currentState = null;
    onLandmarkClick = null;
    onReadyCallback = null;
    processionTween = null;
    ambientTime = 0;
    constructor() {
      super("DomainScene");
    }
    setCallbacks(onLandmarkClick, onReady) {
      this.onLandmarkClick = onLandmarkClick;
      this.onReadyCallback = onReady;
    }
    preload() {
      this.load.image("domain_map", "assets/backgrounds/domain_map.png");
      this.load.image("castle_keep", "assets/sprites/castle_keep.png");
      this.load.spritesheet("paddy_states", "assets/sprites/paddy_states_4x1.png", {
        frameWidth: 256,
        frameHeight: 256
      });
      this.load.spritesheet("town_district", "assets/sprites/town_district_4x1.png", {
        frameWidth: 512,
        frameHeight: 512
      });
      this.load.image("edo_gate", "assets/sprites/edo_gate.png");
      this.load.image("procession", "assets/sprites/procession.png");
    }
    create() {
      this.paddySprites = [];
      this.particles = [];
      this.rainLines = [];
      this.lanternGlows = [];
      this.labelBadges = [];
      this.mapBg = this.add.image(0, 0, "domain_map").setOrigin(0, 0).setDepth(0);
      for (let i = 0; i < PADDY_SPOTS.length; i++) {
        const paddy = this.add.sprite(0, 0, "paddy_states", 0).setOrigin(0.5, 0.5).setDepth(10 + i).setInteractive({ useHandCursor: true });
        paddy.on("pointerdown", () => this.emitLandmark("paddies", paddy));
        paddy.on("pointerover", () => paddy.setTint(16774614));
        paddy.on("pointerout", () => paddy.clearTint());
        this.paddySprites.push(paddy);
      }
      this.castleSprite = this.add.image(0, 0, "castle_keep").setOrigin(0.5, 0.85).setDepth(20).setInteractive({ useHandCursor: true });
      this.castleSprite.on("pointerdown", () => this.emitLandmark("castle", this.castleSprite));
      this.castleSprite.on("pointerover", () => this.castleSprite.setTint(16774614));
      this.castleSprite.on("pointerout", () => this.castleSprite.clearTint());
      this.townMain = this.add.sprite(0, 0, "town_district", 0).setOrigin(0.5, 0.65).setDepth(25).setInteractive({ useHandCursor: true });
      this.townEast = this.add.sprite(0, 0, "town_district", 0).setOrigin(0.5, 0.65).setDepth(26).setVisible(false).setInteractive({ useHandCursor: true });
      this.townSouth = this.add.sprite(0, 0, "town_district", 1).setOrigin(0.5, 0.65).setDepth(27).setVisible(false).setInteractive({ useHandCursor: true });
      [this.townMain, this.townEast, this.townSouth].forEach((s) => {
        s.on("pointerdown", () => this.emitLandmark("town", s));
        s.on("pointerover", () => s.setTint(16774614));
        s.on("pointerout", () => s.clearTint());
      });
      for (let i = 0; i < 6; i++) {
        const glow = this.add.circle(0, 0, 7, 16743234, 0.55).setDepth(28).setVisible(false);
        this.lanternGlows.push(glow);
      }
      this.edoGateSprite = this.add.image(0, 0, "edo_gate").setOrigin(0.5, 0.82).setDepth(30).setInteractive({ useHandCursor: true });
      this.edoGateSprite.on("pointerdown", () => this.emitLandmark("gate", this.edoGateSprite));
      this.edoGateSprite.on("pointerover", () => this.edoGateSprite.setTint(16774614));
      this.edoGateSprite.on("pointerout", () => this.edoGateSprite.clearTint());
      this.processionSprite = this.add.image(0, 0, "procession").setOrigin(0.5, 0.82).setDepth(32).setVisible(false);
      this.createLandmarkBadge("Castle Keep", 0.305, 0.288);
      this.createLandmarkBadge("Rice Terraces", 0.33, 0.61);
      this.createLandmarkBadge("Jokamachi", 0.71, 0.495);
      this.createLandmarkBadge("Edo Gate", 0.865, 0.735);
      this.seasonTintRect = this.add.rectangle(0, 0, 100, 100, 16770229, 0).setOrigin(0, 0).setDepth(40);
      this.typhoonOverlay = this.add.rectangle(0, 0, 100, 100, 1451064, 0).setOrigin(0, 0).setDepth(42);
      for (let i = 0; i < 28; i++) {
        const p = this.add.circle(
          import_phaser.default.Math.Between(0, this.scale.width),
          import_phaser.default.Math.Between(0, this.scale.height),
          import_phaser.default.Math.FloatBetween(2.2, 4.5),
          16234438,
          0.75
        );
        p.setDepth(45);
        this.particles.push({
          gfx: p,
          vx: import_phaser.default.Math.FloatBetween(12, 34),
          vy: import_phaser.default.Math.FloatBetween(10, 26),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2),
          baseAlpha: import_phaser.default.Math.FloatBetween(0.45, 0.85)
        });
      }
      for (let i = 0; i < 55; i++) {
        const line = this.add.line(0, 0, 0, 0, -14, 34, 13230066, 0.55).setDepth(48).setVisible(false);
        this.rainLines.push({
          gfx: line,
          speed: import_phaser.default.Math.FloatBetween(420, 680)
        });
      }
      this.layoutWorld(this.scale.width, this.scale.height);
      const onResize = (gameSize) => {
        this.layoutWorld(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", onResize);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
      });
      if (this.currentState) {
        this.syncState(this.currentState);
      }
      this.onReadyCallback?.();
    }
    createLandmarkBadge(text, nx, ny) {
      const label = this.add.text(0, 0, text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#1e232a",
        padding: { x: 7, y: 2 }
      }).setOrigin(0.5, 0.5);
      const bg = this.add.rectangle(0, 0, label.width + 8, label.height + 2, 16183262, 0.86).setStrokeStyle(1.2, 2112092, 0.75);
      const container = this.add.container(0, 0, [bg, label]).setDepth(35);
      this.labelBadges.push({ container, nx, ny });
    }
    emitLandmark(id, target) {
      this.tweens.add({
        targets: target,
        scaleX: target.scaleX * 1.07,
        scaleY: target.scaleY * 1.07,
        duration: 95,
        yoyo: true,
        ease: "Sine.easeOut"
      });
      this.onLandmarkClick?.(id);
    }
    toWorld(nx, ny) {
      return {
        x: this.mapTx.x + nx * this.mapTx.width,
        y: this.mapTx.y + ny * this.mapTx.height
      };
    }
    layoutWorld(viewW, viewH) {
      if (!this.mapBg) return;
      const scale = Math.max(viewW / MAP_W, viewH / MAP_H);
      const width = MAP_W * scale;
      const height = MAP_H * scale;
      const x = (viewW - width) * 0.5;
      const y = Math.min(0, (viewH - height) * 0.42);
      this.mapTx = { x, y, width, height, scale };
      this.mapBg.setPosition(x, y).setDisplaySize(width, height);
      const castlePos = this.toWorld(0.305, 0.252);
      this.castleSprite.setPosition(castlePos.x, castlePos.y).setScale(0.62 * scale);
      PADDY_SPOTS.forEach((spot, i) => {
        const pos = this.toWorld(spot.nx, spot.ny);
        this.paddySprites[i]?.setPosition(pos.x, pos.y).setScale(spot.s * scale);
      });
      const tMain = this.toWorld(0.7, 0.56);
      this.townMain.setPosition(tMain.x, tMain.y).setScale(0.68 * scale);
      const tEast = this.toWorld(0.8, 0.575);
      this.townEast.setPosition(tEast.x, tEast.y).setScale(0.48 * scale);
      const tSouth = this.toWorld(0.625, 0.6);
      this.townSouth.setPosition(tSouth.x, tSouth.y).setScale(0.45 * scale);
      const lanternOffsets = [
        { nx: 0.67, ny: 0.53 },
        { nx: 0.72, ny: 0.51 },
        { nx: 0.76, ny: 0.55 },
        { nx: 0.64, ny: 0.58 },
        { nx: 0.79, ny: 0.56 },
        { nx: 0.7, ny: 0.59 }
      ];
      lanternOffsets.forEach((o, i) => {
        const p = this.toWorld(o.nx, o.ny);
        this.lanternGlows[i]?.setPosition(p.x, p.y);
      });
      const gatePos = this.toWorld(0.865, 0.69);
      this.edoGateSprite.setPosition(gatePos.x, gatePos.y).setScale(0.56 * scale);
      this.processionSprite.setScale(0.52 * scale);
      this.labelBadges.forEach((b) => {
        const p = this.toWorld(b.nx, b.ny);
        b.container.setPosition(p.x, p.y);
        b.container.setScale(Math.max(0.82, Math.min(1.08, scale * 1.1)));
      });
      this.seasonTintRect.setPosition(0, 0).setSize(viewW, viewH);
      this.typhoonOverlay.setPosition(0, 0).setSize(viewW, viewH);
    }
    /** Sync visual domain map with current simulation state */
    syncState(state2) {
      this.currentState = state2;
      if (!this.mapBg || !this.paddySprites.length) return;
      const damagedCount = state2.paddyHealth < 40 ? 5 : state2.paddyHealth < 60 ? 3 : state2.paddyHealth < 74 ? 1 : 0;
      this.paddySprites.forEach((sprite, idx) => {
        if (idx < damagedCount) {
          sprite.setFrame(2);
        } else if (state2.season === "Autumn" || state2.paddyHealth >= 90) {
          sprite.setFrame(1);
        } else {
          sprite.setFrame(0);
        }
      });
      const tier = getTownTier(state2.commerceLevel);
      if (tier === 1) {
        this.townMain.setFrame(0).setVisible(true);
        this.townEast.setVisible(false);
        this.townSouth.setVisible(false);
      } else if (tier === 2) {
        this.townMain.setFrame(1).setVisible(true);
        this.townEast.setFrame(0).setVisible(true);
        this.townSouth.setVisible(false);
      } else {
        this.townMain.setFrame(2).setVisible(true);
        this.townEast.setFrame(1).setVisible(true);
        this.townSouth.setFrame(1).setVisible(true);
      }
      const showLanterns = state2.festivalActive || tier === 3;
      this.lanternGlows.forEach((g) => g.setVisible(showLanterns));
      this.applySeasonAtmosphere(state2.season, state2.typhoonActive);
    }
    applySeasonAtmosphere(season, typhoon) {
      const tintMap = {
        Spring: { color: 16770284, alpha: 0.05, particleColor: 16233156 },
        Summer: { color: 15136201, alpha: 0.04, particleColor: 16773258 },
        Autumn: { color: 16761464, alpha: 0.09, particleColor: 14241322 },
        Winter: { color: 13624053, alpha: 0.11, particleColor: 16777215 }
      };
      const cfg = tintMap[season];
      this.seasonTintRect.setFillStyle(cfg.color, cfg.alpha);
      this.particles.forEach((p) => {
        p.gfx.setFillStyle(cfg.particleColor, p.baseAlpha);
      });
      this.typhoonOverlay.setFillStyle(1451578, typhoon ? 0.34 : 0);
      this.rainLines.forEach((r) => {
        r.gfx.setVisible(typhoon);
        if (typhoon) {
          r.gfx.setPosition(
            import_phaser.default.Math.Between(0, this.scale.width),
            import_phaser.default.Math.Between(0, this.scale.height)
          );
        }
      });
      if (typhoon) {
        this.cameras.main.shake(420, 45e-4);
      }
    }
    /** Play animated seasonal transition + departing Sankin-Kotai procession */
    playYearTransition(harvestEarned, commerceEarned, isEdoDeparture, townUpgraded) {
      if (!this.mapBg) return;
      this.paddySprites.forEach((p, idx) => {
        if (this.currentState && this.currentState.paddyHealth >= 45) {
          p.setFrame(1);
        }
        this.tweens.add({
          targets: p,
          y: p.y - 4,
          duration: 180,
          delay: idx * 45,
          yoyo: true,
          ease: "Sine.easeInOut"
        });
      });
      const paddyPos = this.toWorld(0.36, 0.48);
      this.spawnFloatingText(paddyPos.x, paddyPos.y, `+${harvestEarned} koku`, "#b87614");
      const townPos = this.toWorld(0.71, 0.5);
      this.time.delayedCall(220, () => {
        this.spawnFloatingText(
          townPos.x,
          townPos.y,
          townUpgraded > 0 ? `Jokamachi Tier ${townUpgraded}!` : `+${commerceEarned} trade`,
          "#203a5c"
        );
      });
      this.playProcessionMarch(isEdoDeparture);
    }
    playProcessionMarch(isGrand) {
      if (this.processionTween) {
        this.processionTween.stop();
        this.processionTween = null;
      }
      const start = this.toWorld(0.68, 0.63);
      const mid = this.toWorld(0.84, 0.72);
      const end = this.toWorld(0.99, 0.84);
      this.processionSprite.setPosition(start.x, start.y).setAlpha(0).setScale((isGrand ? 0.62 : 0.48) * this.mapTx.scale).setVisible(true);
      this.processionTween = this.tweens.add({
        targets: this.processionSprite,
        x: [mid.x, end.x],
        y: [mid.y, end.y],
        alpha: { value: 1, duration: 280 },
        duration: isGrand ? 2200 : 1500,
        ease: "Sine.easeInOut",
        onComplete: () => {
          this.processionSprite.setVisible(false);
        }
      });
    }
    spawnFloatingText(x, y, message, colorHex) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: colorHex,
        stroke: "#f7f0de",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(60);
      this.tweens.add({
        targets: txt,
        y: y - 48,
        alpha: 0,
        duration: 1450,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta, 50) / 1e3;
      this.ambientTime += dt;
      const w = this.scale.width;
      const h = this.scale.height;
      for (let i = 0; i < this.particles.length; i++) {
        const p = this.particles[i];
        p.gfx.x += (p.vx + Math.sin(this.ambientTime * 1.8 + p.phase) * 14) * dt;
        p.gfx.y += p.vy * dt;
        if (p.gfx.x > w + 12) p.gfx.x = -12;
        if (p.gfx.y > h + 12) {
          p.gfx.y = -12;
          p.gfx.x = import_phaser.default.Math.Between(0, w);
        }
      }
      for (let i = 0; i < this.lanternGlows.length; i++) {
        const g = this.lanternGlows[i];
        if (g.visible) {
          g.setAlpha(0.35 + 0.25 * Math.sin(this.ambientTime * 3.4 + i * 1.1));
        }
      }
      if (this.currentState?.typhoonActive) {
        for (let i = 0; i < this.rainLines.length; i++) {
          const r = this.rainLines[i];
          r.gfx.x -= r.speed * 0.42 * dt;
          r.gfx.y += r.speed * dt;
          if (r.gfx.y > h + 40 || r.gfx.x < -40) {
            r.gfx.x = import_phaser.default.Math.Between(-40, w + 160);
            r.gfx.y = -30;
          }
        }
      }
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    cb;
    bannerTimer = null;
    ledgerCollapsed = false;
    // Core DOM refs
    titleOverlay = document.getElementById("title-overlay");
    topHud = document.getElementById("top-hud");
    ledgerDock = document.getElementById("ledger-dock");
    ledgerPanel = document.getElementById("ledger-panel");
    btnToggleLedger = document.getElementById("btn-toggle-ledger");
    hudYear = document.getElementById("hud-year");
    hudSeason = document.getElementById("hud-season");
    hudDuty = document.getElementById("hud-duty");
    hudKoku = document.getElementById("hud-koku");
    hudDebt = document.getElementById("hud-debt");
    hudFavor = document.getElementById("hud-favor");
    hudLoyalty = document.getElementById("hud-loyalty");
    hudMorale = document.getElementById("hud-morale");
    seasonBanner = document.getElementById("season-banner");
    landmarkCard = document.getElementById("landmark-card");
    landmarkTitle = document.getElementById("landmark-title");
    landmarkMeta = document.getElementById("landmark-meta");
    landmarkDesc = document.getElementById("landmark-desc");
    sliders = {
      samurai: document.getElementById("slider-samurai"),
      irrigation: document.getElementById("slider-irrigation"),
      sankin: document.getElementById("slider-sankin"),
      town: document.getElementById("slider-town")
    };
    valLabels = {
      samurai: document.getElementById("val-samurai"),
      irrigation: document.getElementById("val-irrigation"),
      sankin: document.getElementById("val-sankin"),
      town: document.getElementById("val-town")
    };
    hintLabels = {
      samurai: document.getElementById("hint-samurai"),
      irrigation: document.getElementById("hint-irrigation"),
      sankin: document.getElementById("hint-sankin"),
      town: document.getElementById("hint-town")
    };
    sumAvailable = document.getElementById("sum-available");
    sumAllocated = document.getElementById("sum-allocated");
    sumBalanceRow = document.getElementById("sum-balance-row");
    sumBalanceLabel = document.getElementById("sum-balance-label");
    sumBalance = document.getElementById("sum-balance");
    btnRepay = document.getElementById("btn-repay");
    btnSeal = document.getElementById("btn-seal");
    btnMute = document.getElementById("btn-mute");
    eventModal = document.getElementById("event-modal");
    eventTag = document.getElementById("event-tag");
    eventTitle = document.getElementById("event-title");
    eventBody = document.getElementById("event-body");
    eventHistory = document.getElementById("event-history");
    eventChoices = document.getElementById("event-choices");
    glossaryModal = document.getElementById("glossary-modal");
    glossaryGrid = document.getElementById("glossary-grid");
    endModal = document.getElementById("end-modal");
    endTag = document.getElementById("end-tag");
    endTitle = document.getElementById("end-title");
    endRank = document.getElementById("end-rank");
    endBody = document.getElementById("end-body");
    endStats = document.getElementById("end-stats");
    btnContinueEndless = document.getElementById("btn-continue-endless");
    constructor(cb) {
      this.cb = cb;
      this.bindEvents();
      this.populateGlossary();
    }
    bindEvents() {
      const startBtn = document.getElementById("btn-start");
      startBtn.addEventListener("click", () => this.cb.onStartGame());
      this.btnSeal.addEventListener("click", () => this.cb.onSealYear());
      this.btnRepay.addEventListener("click", () => this.cb.onRepayDebt());
      this.btnMute.addEventListener("click", () => {
        const muted = this.cb.onToggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      document.getElementById("btn-glossary").addEventListener("click", () => {
        this.glossaryModal.classList.remove("hidden");
      });
      document.getElementById("btn-close-glossary").addEventListener("click", () => {
        this.glossaryModal.classList.add("hidden");
      });
      document.getElementById("btn-glossary-ok").addEventListener("click", () => {
        this.glossaryModal.classList.add("hidden");
      });
      document.getElementById("btn-close-landmark").addEventListener("click", () => {
        this.landmarkCard.classList.add("hidden");
      });
      this.btnToggleLedger.addEventListener("click", () => {
        this.ledgerCollapsed = !this.ledgerCollapsed;
        this.ledgerPanel.classList.toggle("hidden", this.ledgerCollapsed);
        this.btnToggleLedger.textContent = this.ledgerCollapsed ? "Show Ledger" : "Hide Ledger";
      });
      this.btnContinueEndless.addEventListener("click", () => this.cb.onContinueEndless());
      document.getElementById("btn-restart").addEventListener("click", () => this.cb.onRestart());
      Object.keys(this.sliders).forEach((key) => {
        this.sliders[key].addEventListener("input", () => {
          const val = parseInt(this.sliders[key].value, 10);
          this.cb.onAllocationChange(key, val);
        });
      });
      document.querySelectorAll(".step-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.key;
          const delta = parseInt(btn.dataset.delta || "0", 10);
          const current = parseInt(this.sliders[key].value, 10);
          this.cb.onAllocationChange(key, current + delta);
        });
      });
    }
    populateGlossary() {
      this.glossaryGrid.innerHTML = "";
      TOKUGAWA_GLOSSARY.forEach((entry) => {
        const div = document.createElement("div");
        div.className = "glossary-item";
        div.innerHTML = `<h4>${entry.term}</h4><p>${entry.definition}</p>`;
        this.glossaryGrid.appendChild(div);
      });
    }
    showBanner(text, durationMs = 3400) {
      this.seasonBanner.textContent = text;
      this.seasonBanner.classList.remove("hidden");
      if (this.bannerTimer !== null) {
        window.clearTimeout(this.bannerTimer);
      }
      this.bannerTimer = window.setTimeout(() => {
        this.seasonBanner.classList.add("hidden");
        this.bannerTimer = null;
      }, durationMs);
    }
    showLandmarkInfo(id, state2) {
      const tier = getTownTier(state2.commerceLevel);
      const infoMap = {
        castle: {
          title: "Castle Keep (Tenshukaku)",
          meta: `Samurai Loyalty: ${state2.samuraiLoyalty}/100 \xB7 Shogunate Favor: ${state2.shogunateFavor}/100`,
          desc: "Seat of the daimyo and salaried samurai retainers. Under Tokugawa Peace, samurai govern the domain and rely on annual rice stipends from the castle granary."
        },
        paddies: {
          title: "Terraced Rice Paddies",
          meta: `Paddy Health: ${state2.paddyHealth}% \xB7 Irrigation Tier ${state2.irrigationLevel}/5`,
          desc: "Stepped paddies fed by mountain canals produce your annual koku harvest. Neglect or typhoon floods crack the dikes and reduce rice yield until repaired."
        },
        town: {
          title: "Jokamachi Castle-Town",
          meta: `Prosperity Tier ${tier}/3 \xB7 Commerce ${state2.commerceLevel}/100`,
          desc: "Artisans, tea merchants, and rice brokers gather beneath the castle walls. Investing in the town adds workshops, grows trade income, and raises peasant morale."
        },
        gate: {
          title: "Edo Highway Gate (Sekisho)",
          meta: state2.isEdoYear ? "This Year: Grand Edo Departure (220 koku target)" : "This Year: Home Domain Duty (100 koku upkeep)",
          desc: "Every second year, sankin-kotai requires an impressive samurai procession along this highway to Edo\u2014expensive, yet vital for Shogunate Favor."
        }
      };
      const info = infoMap[id];
      this.seasonBanner.classList.add("hidden");
      this.landmarkTitle.textContent = info.title;
      this.landmarkMeta.textContent = info.meta;
      this.landmarkDesc.textContent = info.desc;
      this.landmarkCard.classList.remove("hidden");
    }
    render(state2) {
      const isTitle = state2.screen === "title";
      this.titleOverlay.classList.toggle("hidden", !isTitle);
      this.topHud.classList.toggle("hidden", isTitle);
      this.ledgerDock.classList.toggle("hidden", isTitle || state2.screen === "gameover" || state2.screen === "evaluating");
      this.hudYear.textContent = state2.endlessMode ? `Year ${state2.year} (Endless)` : `Year ${Math.min(state2.year, state2.targetYears)} / ${state2.targetYears}`;
      this.hudSeason.textContent = `${state2.season} Ledger`;
      this.hudDuty.textContent = state2.isEdoYear ? "Edo Departure" : "Home Year";
      this.hudDuty.className = `duty-pill ${state2.isEdoYear ? "edo" : "home"}`;
      this.hudKoku.textContent = `${state2.kokuReserve}`;
      this.hudDebt.textContent = `${state2.merchantDebt}`;
      this.hudDebt.className = `stat-value ${state2.merchantDebt > 0 ? "warn" : ""}`;
      this.setPillarValue(this.hudFavor, state2.shogunateFavor);
      this.setPillarValue(this.hudLoyalty, state2.samuraiLoyalty);
      this.setPillarValue(this.hudMorale, state2.peasantMorale);
      const preview = computeBudgetPreview(state2);
      Object.keys(this.sliders).forEach((key) => {
        const val = state2.allocation[key];
        this.sliders[key].value = String(val);
        this.valLabels[key].textContent = `${val} koku`;
      });
      this.hintLabels.samurai.textContent = `Target: ${preview.samuraiRequired} koku \xB7 Retainer loyalty`;
      this.hintLabels.irrigation.textContent = `Paddy ${state2.paddyHealth}% \xB7 Est. harvest ~${preview.projectedHarvest}`;
      this.hintLabels.sankin.textContent = `Target: ${preview.sankinRequired} koku \xB7 ${state2.isEdoYear ? "Edo Procession Year!" : "Edo Residence Upkeep"}`;
      const townTier = getTownTier(state2.commerceLevel);
      this.hintLabels.town.textContent = `Tier ${townTier} Town \xB7 Est. trade ~${preview.projectedCommerce}`;
      this.sumAvailable.textContent = `${preview.availableKoku} koku`;
      this.sumAllocated.textContent = `${preview.totalAllocated} koku`;
      if (preview.netBalance >= 0) {
        this.sumBalanceRow.className = "summary-row surplus";
        this.sumBalanceLabel.textContent = "Surplus Saved";
        this.sumBalance.textContent = `+${preview.netBalance}`;
      } else {
        this.sumBalanceRow.className = "summary-row debt-warn";
        this.sumBalanceLabel.textContent = "Merchant Loan";
        this.sumBalance.textContent = `+${Math.abs(preview.netBalance)} debt`;
      }
      this.btnRepay.disabled = state2.merchantDebt <= 0 || state2.kokuReserve < 20;
      this.btnSeal.disabled = state2.screen !== "playing";
      if (state2.screen === "event" && state2.activeEvent) {
        this.renderEventModal(state2.activeEvent);
        this.eventModal.classList.remove("hidden");
      } else {
        this.eventModal.classList.add("hidden");
      }
      if (state2.screen === "evaluating" || state2.screen === "gameover") {
        this.renderEndModal(state2);
        this.endModal.classList.remove("hidden");
      } else {
        this.endModal.classList.add("hidden");
      }
    }
    setPillarValue(el, value) {
      el.textContent = `${value}`;
      if (value <= 30) {
        el.className = "stat-value warn";
      } else if (value >= 75) {
        el.className = "stat-value good";
      } else {
        el.className = "stat-value";
      }
    }
    renderEventModal(ev) {
      this.eventTag.textContent = ev.tag;
      this.eventTag.className = `event-tag ${ev.isTyphoon ? "typhoon" : ""}`;
      this.eventTitle.textContent = ev.title;
      this.eventBody.textContent = ev.description;
      this.eventHistory.innerHTML = ev.historyNote;
      this.eventChoices.innerHTML = "";
      ev.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.innerHTML = `<span class="choice-label">${choice.label}</span><span class="choice-effect">${choice.effectText}</span>`;
        btn.addEventListener("click", () => this.cb.onEventChoice(idx));
        this.eventChoices.appendChild(btn);
      });
    }
    renderEndModal(state2) {
      const isGameOver = state2.screen === "gameover";
      if (isGameOver) {
        this.endTag.textContent = "Shogunate Decree";
        this.endTag.className = "event-tag typhoon";
        this.endTitle.textContent = "Stewardship Ended";
        this.endRank.textContent = "\xD7";
        this.endBody.textContent = state2.gameOverReason || "The domain fell into crisis.";
        this.btnContinueEndless.classList.add("hidden");
      } else {
        const evalRes = evaluateDomainRank(state2);
        this.endTag.textContent = "10-Year Shogunate Evaluation";
        this.endTag.className = "event-tag";
        this.endTitle.textContent = evalRes.title;
        this.endRank.textContent = evalRes.rank;
        this.endBody.textContent = evalRes.summary;
        this.btnContinueEndless.classList.remove("hidden");
      }
      const tier = getTownTier(state2.commerceLevel);
      this.endStats.innerHTML = `
      <div class="eval-stat"><span>Years Served</span><strong>${Math.max(1, state2.year - 1)}</strong></div>
      <div class="eval-stat"><span>Koku Reserve</span><strong>${state2.kokuReserve}</strong></div>
      <div class="eval-stat"><span>Merchant Debt</span><strong>${state2.merchantDebt}</strong></div>
      <div class="eval-stat"><span>Shogunate Favor</span><strong>${state2.shogunateFavor}</strong></div>
      <div class="eval-stat"><span>Jokamachi Tier</span><strong>Tier ${tier}</strong></div>
      <div class="eval-stat"><span>Ledger Score</span><strong>${state2.score}</strong></div>
    `;
    }
  };

  // src/main.ts
  var audio = new DomainAudio();
  var state = createInitialState();
  var sceneReady = false;
  var isPaused = false;
  var domainScene = new DomainScene();
  var game = new import_phaser2.default.Game({
    type: import_phaser2.default.AUTO,
    parent: "game-container",
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: "#dfd3b8",
    scale: {
      mode: import_phaser2.default.Scale.RESIZE,
      autoCenter: import_phaser2.default.Scale.NO_CENTER
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR"
    },
    scene: [domainScene]
  });
  game.canvas?.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
  });
  var hud = new HudController({
    onStartGame: () => startGame(),
    onAllocationChange: (key, value) => {
      if (state.screen !== "playing") return;
      audio.initAndUnlock();
      setAllocationValue(state, key, value);
      audio.playAbacusClick();
      hud.render(state);
      syncWindowGameState();
    },
    onSealYear: () => sealYear(),
    onRepayDebt: () => {
      if (state.screen !== "playing") return;
      audio.initAndUnlock();
      const repaid = repayMerchantDebt(state, 100);
      if (repaid > 0) {
        audio.playCoinClink();
        hud.showBanner(`Repaid ${repaid} koku of Merchant Debt!`);
        hud.render(state);
        syncWindowGameState();
      }
    },
    onEventChoice: (choiceIndex) => resolveEventChoice(choiceIndex),
    onToggleMute: () => {
      audio.initAndUnlock();
      return audio.toggleMute();
    },
    onContinueEndless: () => {
      audio.initAndUnlock();
      audio.playFestivalChime();
      state.endlessMode = true;
      state.screen = "playing";
      hud.showBanner("Endless Reign Begins \u2014 Steward the domain through the ages!");
      domainScene.syncState(state);
      hud.render(state);
      syncWindowGameState();
    },
    onRestart: () => restartGame()
  });
  domainScene.setCallbacks(
    (landmarkId) => {
      if (state.screen === "title") return;
      audio.initAndUnlock();
      audio.playAbacusClick();
      hud.showLandmarkInfo(landmarkId, state);
    },
    () => {
      sceneReady = true;
      domainScene.syncState(state);
      hud.render(state);
      syncWindowGameState();
    }
  );
  function startGame() {
    if (state.screen !== "title") return;
    audio.initAndUnlock();
    audio.playWoodblockClack();
    state.screen = "playing";
    recomputeScore(state);
    if (sceneReady) {
      domainScene.syncState(state);
    }
    hud.render(state);
    hud.showBanner("Year 1 Spring \u2014 Balance your koku across the four pillars.");
    syncWindowGameState();
  }
  function sealYear() {
    if (state.screen !== "playing") return;
    audio.initAndUnlock();
    audio.playWoodblockClack();
    const wasEdoYear = state.isEdoYear;
    const result = resolveAnnualTurn(state);
    if (sceneReady) {
      domainScene.playYearTransition(
        result.harvestEarned,
        result.commerceEarned,
        wasEdoYear,
        result.townTierChanged
      );
      domainScene.syncState(state);
    }
    if (result.typhoonTriggered) {
      audio.playTyphoonWind();
    } else if (result.townTierChanged > 0 || result.festivalTriggered) {
      audio.playFestivalChime();
    } else if (result.debtAdded > 0 || state.shogunateFavor <= 30 || state.peasantMorale <= 30) {
      audio.playWarningGong();
    }
    hud.showBanner(result.summaryBanner, 3800);
    hud.render(state);
    syncWindowGameState();
  }
  function resolveEventChoice(index) {
    if (state.screen !== "event") return;
    audio.initAndUnlock();
    audio.playAbacusClick();
    const outcome = applyActiveEventChoice(state, index);
    if (state.screen === "gameover") {
      audio.playWarningGong();
    } else if (state.peasantMorale >= 80 && state.shogunateFavor >= 80) {
      audio.playFestivalChime();
    }
    if (sceneReady) {
      domainScene.syncState(state);
    }
    hud.showBanner(outcome, 3600);
    hud.render(state);
    syncWindowGameState();
  }
  function restartGame() {
    audio.initAndUnlock();
    audio.playWoodblockClack();
    state = createInitialState();
    state.screen = "playing";
    recomputeScore(state);
    if (sceneReady) {
      domainScene.syncState(state);
    }
    hud.render(state);
    hud.showBanner("New Ledger Opened \u2014 Year 1 Spring.");
    syncWindowGameState();
  }
  window.addEventListener("keydown", (e) => {
    if (state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      startGame();
    }
  });
  var gameHandle = {
    state: {
      screen: state.screen,
      score: state.score,
      lives: 3,
      year: state.year,
      season: state.season,
      kokuReserve: state.kokuReserve,
      merchantDebt: state.merchantDebt,
      shogunateFavor: state.shogunateFavor,
      samuraiLoyalty: state.samuraiLoyalty,
      peasantMorale: state.peasantMorale,
      paddyHealth: state.paddyHealth,
      commerceLevel: state.commerceLevel,
      typhoonActive: state.typhoonActive,
      player: { x: 0.305, y: 0.215 }
    },
    sim(seconds) {
      const steps = Math.max(1, Math.round(seconds * 60));
      const dt = 1e3 / 60;
      for (let i = 0; i < steps; i++) {
        if (!isPaused && sceneReady) {
          domainScene.update(performance.now(), dt);
        }
      }
      syncWindowGameState();
    },
    pause() {
      isPaused = true;
      game.loop.sleep();
    },
    resume() {
      isPaused = false;
      game.loop.wake();
    },
    startGame,
    sealYear,
    resolveEventChoice,
    restart: restartGame
  };
  function syncWindowGameState() {
    const s = gameHandle.state;
    s.screen = state.screen;
    s.score = state.score;
    s.year = state.year;
    s.season = state.season;
    s.kokuReserve = state.kokuReserve;
    s.merchantDebt = state.merchantDebt;
    s.shogunateFavor = state.shogunateFavor;
    s.samuraiLoyalty = state.samuraiLoyalty;
    s.peasantMorale = state.peasantMorale;
    s.paddyHealth = state.paddyHealth;
    s.commerceLevel = state.commerceLevel;
    s.typhoonActive = state.typhoonActive;
    s.lives = state.screen === "gameover" ? 0 : Math.max(1, Math.ceil(Math.min(state.shogunateFavor, state.samuraiLoyalty, state.peasantMorale) / 34));
  }
  window.game = gameHandle;
  document.fonts?.ready.then(() => {
    hud.render(state);
  });
  hud.render(state);
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTVPS0xXVy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8vc291bmQudHMiLCAiLi4vc3JjL3NjZW5lcy9Eb21haW5TY2VuZS50cyIsICIuLi9zcmMvZGF0YS9ldmVudHMudHMiLCAiLi4vc3JjL3NpbS9lY29ub215LnRzIiwgIi4uL3NyYy91aS9odWQudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQnVkZ2V0QWxsb2NhdGlvbiwgRG9tYWluU3RhdGUsIEdhbWVIYW5kbGUsIExhbmRtYXJrSWQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IERvbWFpbkF1ZGlvIH0gZnJvbSAnLi9hdWRpby9zb3VuZCc7XG5pbXBvcnQgeyBEb21haW5TY2VuZSB9IGZyb20gJy4vc2NlbmVzL0RvbWFpblNjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL2h1ZCc7XG5pbXBvcnQge1xuICBhcHBseUFjdGl2ZUV2ZW50Q2hvaWNlLFxuICBjcmVhdGVJbml0aWFsU3RhdGUsXG4gIHJlY29tcHV0ZVNjb3JlLFxuICByZXBheU1lcmNoYW50RGVidCxcbiAgcmVzb2x2ZUFubnVhbFR1cm4sXG4gIHNldEFsbG9jYXRpb25WYWx1ZSxcbn0gZnJvbSAnLi9zaW0vZWNvbm9teSc7XG5cbmNvbnN0IGF1ZGlvID0gbmV3IERvbWFpbkF1ZGlvKCk7XG5sZXQgc3RhdGU6IERvbWFpblN0YXRlID0gY3JlYXRlSW5pdGlhbFN0YXRlKCk7XG5sZXQgc2NlbmVSZWFkeSA9IGZhbHNlO1xubGV0IGlzUGF1c2VkID0gZmFsc2U7XG5cbmNvbnN0IGRvbWFpblNjZW5lID0gbmV3IERvbWFpblNjZW5lKCk7XG5cbmNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICBiYWNrZ3JvdW5kQ29sb3I6ICcjZGZkM2I4JyxcbiAgc2NhbGU6IHtcbiAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgIGF1dG9DZW50ZXI6IFBoYXNlci5TY2FsZS5OT19DRU5URVIsXG4gIH0sXG4gIHJlbmRlcjoge1xuICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gIH0sXG4gIHNjZW5lOiBbZG9tYWluU2NlbmVdLFxufSk7XG5cbi8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICBlLnByZXZlbnREZWZhdWx0KCk7XG59KTtcblxuY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoe1xuICBvblN0YXJ0R2FtZTogKCkgPT4gc3RhcnRHYW1lKCksXG4gIG9uQWxsb2NhdGlvbkNoYW5nZTogKGtleToga2V5b2YgQnVkZ2V0QWxsb2NhdGlvbiwgdmFsdWU6IG51bWJlcikgPT4ge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGF1ZGlvLmluaXRBbmRVbmxvY2soKTtcbiAgICBzZXRBbGxvY2F0aW9uVmFsdWUoc3RhdGUsIGtleSwgdmFsdWUpO1xuICAgIGF1ZGlvLnBsYXlBYmFjdXNDbGljaygpO1xuICAgIGh1ZC5yZW5kZXIoc3RhdGUpO1xuICAgIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTtcbiAgfSxcbiAgb25TZWFsWWVhcjogKCkgPT4gc2VhbFllYXIoKSxcbiAgb25SZXBheURlYnQ6ICgpID0+IHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICBhdWRpby5pbml0QW5kVW5sb2NrKCk7XG4gICAgY29uc3QgcmVwYWlkID0gcmVwYXlNZXJjaGFudERlYnQoc3RhdGUsIDEwMCk7XG4gICAgaWYgKHJlcGFpZCA+IDApIHtcbiAgICAgIGF1ZGlvLnBsYXlDb2luQ2xpbmsoKTtcbiAgICAgIGh1ZC5zaG93QmFubmVyKGBSZXBhaWQgJHtyZXBhaWR9IGtva3Ugb2YgTWVyY2hhbnQgRGVidCFgKTtcbiAgICAgIGh1ZC5yZW5kZXIoc3RhdGUpO1xuICAgICAgc3luY1dpbmRvd0dhbWVTdGF0ZSgpO1xuICAgIH1cbiAgfSxcbiAgb25FdmVudENob2ljZTogKGNob2ljZUluZGV4OiBudW1iZXIpID0+IHJlc29sdmVFdmVudENob2ljZShjaG9pY2VJbmRleCksXG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4ge1xuICAgIGF1ZGlvLmluaXRBbmRVbmxvY2soKTtcbiAgICByZXR1cm4gYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICB9LFxuICBvbkNvbnRpbnVlRW5kbGVzczogKCkgPT4ge1xuICAgIGF1ZGlvLmluaXRBbmRVbmxvY2soKTtcbiAgICBhdWRpby5wbGF5RmVzdGl2YWxDaGltZSgpO1xuICAgIHN0YXRlLmVuZGxlc3NNb2RlID0gdHJ1ZTtcbiAgICBzdGF0ZS5zY3JlZW4gPSAncGxheWluZyc7XG4gICAgaHVkLnNob3dCYW5uZXIoJ0VuZGxlc3MgUmVpZ24gQmVnaW5zIFx1MjAxNCBTdGV3YXJkIHRoZSBkb21haW4gdGhyb3VnaCB0aGUgYWdlcyEnKTtcbiAgICBkb21haW5TY2VuZS5zeW5jU3RhdGUoc3RhdGUpO1xuICAgIGh1ZC5yZW5kZXIoc3RhdGUpO1xuICAgIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTtcbiAgfSxcbiAgb25SZXN0YXJ0OiAoKSA9PiByZXN0YXJ0R2FtZSgpLFxufSk7XG5cbmRvbWFpblNjZW5lLnNldENhbGxiYWNrcyhcbiAgKGxhbmRtYXJrSWQ6IExhbmRtYXJrSWQpID0+IHtcbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSByZXR1cm47XG4gICAgYXVkaW8uaW5pdEFuZFVubG9jaygpO1xuICAgIGF1ZGlvLnBsYXlBYmFjdXNDbGljaygpO1xuICAgIGh1ZC5zaG93TGFuZG1hcmtJbmZvKGxhbmRtYXJrSWQsIHN0YXRlKTtcbiAgfSxcbiAgKCkgPT4ge1xuICAgIHNjZW5lUmVhZHkgPSB0cnVlO1xuICAgIGRvbWFpblNjZW5lLnN5bmNTdGF0ZShzdGF0ZSk7XG4gICAgaHVkLnJlbmRlcihzdGF0ZSk7XG4gICAgc3luY1dpbmRvd0dhbWVTdGF0ZSgpO1xuICB9XG4pO1xuXG5mdW5jdGlvbiBzdGFydEdhbWUoKTogdm9pZCB7XG4gIGlmIChzdGF0ZS5zY3JlZW4gIT09ICd0aXRsZScpIHJldHVybjtcbiAgYXVkaW8uaW5pdEFuZFVubG9jaygpO1xuICBhdWRpby5wbGF5V29vZGJsb2NrQ2xhY2soKTtcbiAgc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICByZWNvbXB1dGVTY29yZShzdGF0ZSk7XG4gIGlmIChzY2VuZVJlYWR5KSB7XG4gICAgZG9tYWluU2NlbmUuc3luY1N0YXRlKHN0YXRlKTtcbiAgfVxuICBodWQucmVuZGVyKHN0YXRlKTtcbiAgaHVkLnNob3dCYW5uZXIoJ1llYXIgMSBTcHJpbmcgXHUyMDE0IEJhbGFuY2UgeW91ciBrb2t1IGFjcm9zcyB0aGUgZm91ciBwaWxsYXJzLicpO1xuICBzeW5jV2luZG93R2FtZVN0YXRlKCk7XG59XG5cbmZ1bmN0aW9uIHNlYWxZZWFyKCk6IHZvaWQge1xuICBpZiAoc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgYXVkaW8uaW5pdEFuZFVubG9jaygpO1xuICBhdWRpby5wbGF5V29vZGJsb2NrQ2xhY2soKTtcblxuICBjb25zdCB3YXNFZG9ZZWFyID0gc3RhdGUuaXNFZG9ZZWFyO1xuICBjb25zdCByZXN1bHQgPSByZXNvbHZlQW5udWFsVHVybihzdGF0ZSk7XG5cbiAgaWYgKHNjZW5lUmVhZHkpIHtcbiAgICBkb21haW5TY2VuZS5wbGF5WWVhclRyYW5zaXRpb24oXG4gICAgICByZXN1bHQuaGFydmVzdEVhcm5lZCxcbiAgICAgIHJlc3VsdC5jb21tZXJjZUVhcm5lZCxcbiAgICAgIHdhc0Vkb1llYXIsXG4gICAgICByZXN1bHQudG93blRpZXJDaGFuZ2VkXG4gICAgKTtcbiAgICBkb21haW5TY2VuZS5zeW5jU3RhdGUoc3RhdGUpO1xuICB9XG5cbiAgaWYgKHJlc3VsdC50eXBob29uVHJpZ2dlcmVkKSB7XG4gICAgYXVkaW8ucGxheVR5cGhvb25XaW5kKCk7XG4gIH0gZWxzZSBpZiAocmVzdWx0LnRvd25UaWVyQ2hhbmdlZCA+IDAgfHwgcmVzdWx0LmZlc3RpdmFsVHJpZ2dlcmVkKSB7XG4gICAgYXVkaW8ucGxheUZlc3RpdmFsQ2hpbWUoKTtcbiAgfSBlbHNlIGlmIChyZXN1bHQuZGVidEFkZGVkID4gMCB8fCBzdGF0ZS5zaG9ndW5hdGVGYXZvciA8PSAzMCB8fCBzdGF0ZS5wZWFzYW50TW9yYWxlIDw9IDMwKSB7XG4gICAgYXVkaW8ucGxheVdhcm5pbmdHb25nKCk7XG4gIH1cblxuICBodWQuc2hvd0Jhbm5lcihyZXN1bHQuc3VtbWFyeUJhbm5lciwgMzgwMCk7XG4gIGh1ZC5yZW5kZXIoc3RhdGUpO1xuICBzeW5jV2luZG93R2FtZVN0YXRlKCk7XG59XG5cbmZ1bmN0aW9uIHJlc29sdmVFdmVudENob2ljZShpbmRleDogbnVtYmVyKTogdm9pZCB7XG4gIGlmIChzdGF0ZS5zY3JlZW4gIT09ICdldmVudCcpIHJldHVybjtcbiAgYXVkaW8uaW5pdEFuZFVubG9jaygpO1xuICBhdWRpby5wbGF5QWJhY3VzQ2xpY2soKTtcbiAgY29uc3Qgb3V0Y29tZSA9IGFwcGx5QWN0aXZlRXZlbnRDaG9pY2Uoc3RhdGUsIGluZGV4KTtcblxuICBpZiAoKHN0YXRlIGFzIERvbWFpblN0YXRlKS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICBhdWRpby5wbGF5V2FybmluZ0dvbmcoKTtcbiAgfSBlbHNlIGlmIChzdGF0ZS5wZWFzYW50TW9yYWxlID49IDgwICYmIHN0YXRlLnNob2d1bmF0ZUZhdm9yID49IDgwKSB7XG4gICAgYXVkaW8ucGxheUZlc3RpdmFsQ2hpbWUoKTtcbiAgfVxuXG4gIGlmIChzY2VuZVJlYWR5KSB7XG4gICAgZG9tYWluU2NlbmUuc3luY1N0YXRlKHN0YXRlKTtcbiAgfVxuICBodWQuc2hvd0Jhbm5lcihvdXRjb21lLCAzNjAwKTtcbiAgaHVkLnJlbmRlcihzdGF0ZSk7XG4gIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTtcbn1cblxuZnVuY3Rpb24gcmVzdGFydEdhbWUoKTogdm9pZCB7XG4gIGF1ZGlvLmluaXRBbmRVbmxvY2soKTtcbiAgYXVkaW8ucGxheVdvb2RibG9ja0NsYWNrKCk7XG4gIHN0YXRlID0gY3JlYXRlSW5pdGlhbFN0YXRlKCk7XG4gIHN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgcmVjb21wdXRlU2NvcmUoc3RhdGUpO1xuICBpZiAoc2NlbmVSZWFkeSkge1xuICAgIGRvbWFpblNjZW5lLnN5bmNTdGF0ZShzdGF0ZSk7XG4gIH1cbiAgaHVkLnJlbmRlcihzdGF0ZSk7XG4gIGh1ZC5zaG93QmFubmVyKCdOZXcgTGVkZ2VyIE9wZW5lZCBcdTIwMTQgWWVhciAxIFNwcmluZy4nKTtcbiAgc3luY1dpbmRvd0dhbWVTdGF0ZSgpO1xufVxuXG4vLyBLZXlib2FyZCBhY2Nlc3NpYmlsaXR5OiBFbnRlci9TcGFjZSBzdGFydHMgZnJvbSB0aXRsZSwgRW50ZXIgc2VhbHMgeWVhclxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICBzdGFydEdhbWUoKTtcbiAgfVxufSk7XG5cbi8vIERldGVybWluaXN0aWMgd2luZG93LmdhbWUgaGFuZGxlIGZvciBwbGF5dGVzdGluZyBhbmQgaW5zcGVjdGlvblxuY29uc3QgZ2FtZUhhbmRsZTogR2FtZUhhbmRsZSA9IHtcbiAgc3RhdGU6IHtcbiAgICBzY3JlZW46IHN0YXRlLnNjcmVlbixcbiAgICBzY29yZTogc3RhdGUuc2NvcmUsXG4gICAgbGl2ZXM6IDMsXG4gICAgeWVhcjogc3RhdGUueWVhcixcbiAgICBzZWFzb246IHN0YXRlLnNlYXNvbixcbiAgICBrb2t1UmVzZXJ2ZTogc3RhdGUua29rdVJlc2VydmUsXG4gICAgbWVyY2hhbnREZWJ0OiBzdGF0ZS5tZXJjaGFudERlYnQsXG4gICAgc2hvZ3VuYXRlRmF2b3I6IHN0YXRlLnNob2d1bmF0ZUZhdm9yLFxuICAgIHNhbXVyYWlMb3lhbHR5OiBzdGF0ZS5zYW11cmFpTG95YWx0eSxcbiAgICBwZWFzYW50TW9yYWxlOiBzdGF0ZS5wZWFzYW50TW9yYWxlLFxuICAgIHBhZGR5SGVhbHRoOiBzdGF0ZS5wYWRkeUhlYWx0aCxcbiAgICBjb21tZXJjZUxldmVsOiBzdGF0ZS5jb21tZXJjZUxldmVsLFxuICAgIHR5cGhvb25BY3RpdmU6IHN0YXRlLnR5cGhvb25BY3RpdmUsXG4gICAgcGxheWVyOiB7IHg6IDAuMzA1LCB5OiAwLjIxNSB9LFxuICB9LFxuICBzaW0oc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgIGNvbnN0IGR0ID0gMTAwMCAvIDYwO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgaWYgKCFpc1BhdXNlZCAmJiBzY2VuZVJlYWR5KSB7XG4gICAgICAgIGRvbWFpblNjZW5lLnVwZGF0ZShwZXJmb3JtYW5jZS5ub3coKSwgZHQpO1xuICAgICAgfVxuICAgIH1cbiAgICBzeW5jV2luZG93R2FtZVN0YXRlKCk7XG4gIH0sXG4gIHBhdXNlKCk6IHZvaWQge1xuICAgIGlzUGF1c2VkID0gdHJ1ZTtcbiAgICBnYW1lLmxvb3Auc2xlZXAoKTtcbiAgfSxcbiAgcmVzdW1lKCk6IHZvaWQge1xuICAgIGlzUGF1c2VkID0gZmFsc2U7XG4gICAgZ2FtZS5sb29wLndha2UoKTtcbiAgfSxcbiAgc3RhcnRHYW1lLFxuICBzZWFsWWVhcixcbiAgcmVzb2x2ZUV2ZW50Q2hvaWNlLFxuICByZXN0YXJ0OiByZXN0YXJ0R2FtZSxcbn07XG5cbmZ1bmN0aW9uIHN5bmNXaW5kb3dHYW1lU3RhdGUoKTogdm9pZCB7XG4gIGNvbnN0IHMgPSBnYW1lSGFuZGxlLnN0YXRlO1xuICBzLnNjcmVlbiA9IHN0YXRlLnNjcmVlbjtcbiAgcy5zY29yZSA9IHN0YXRlLnNjb3JlO1xuICBzLnllYXIgPSBzdGF0ZS55ZWFyO1xuICBzLnNlYXNvbiA9IHN0YXRlLnNlYXNvbjtcbiAgcy5rb2t1UmVzZXJ2ZSA9IHN0YXRlLmtva3VSZXNlcnZlO1xuICBzLm1lcmNoYW50RGVidCA9IHN0YXRlLm1lcmNoYW50RGVidDtcbiAgcy5zaG9ndW5hdGVGYXZvciA9IHN0YXRlLnNob2d1bmF0ZUZhdm9yO1xuICBzLnNhbXVyYWlMb3lhbHR5ID0gc3RhdGUuc2FtdXJhaUxveWFsdHk7XG4gIHMucGVhc2FudE1vcmFsZSA9IHN0YXRlLnBlYXNhbnRNb3JhbGU7XG4gIHMucGFkZHlIZWFsdGggPSBzdGF0ZS5wYWRkeUhlYWx0aDtcbiAgcy5jb21tZXJjZUxldmVsID0gc3RhdGUuY29tbWVyY2VMZXZlbDtcbiAgcy50eXBob29uQWN0aXZlID0gc3RhdGUudHlwaG9vbkFjdGl2ZTtcbiAgcy5saXZlcyA9IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyA/IDAgOiBNYXRoLm1heCgxLCBNYXRoLmNlaWwoTWF0aC5taW4oc3RhdGUuc2hvZ3VuYXRlRmF2b3IsIHN0YXRlLnNhbXVyYWlMb3lhbHR5LCBzdGF0ZS5wZWFzYW50TW9yYWxlKSAvIDM0KSk7XG59XG5cbndpbmRvdy5nYW1lID0gZ2FtZUhhbmRsZTtcblxuLy8gUmVuZGVyIGluaXRpYWwgdGl0bGUgc3RhdGUgb25jZSBmb250cyBhcmUgcmVhZHlcbmRvY3VtZW50LmZvbnRzPy5yZWFkeS50aGVuKCgpID0+IHtcbiAgaHVkLnJlbmRlcihzdGF0ZSk7XG59KTtcbmh1ZC5yZW5kZXIoc3RhdGUpO1xuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IGNsYXNzIERvbWFpbkF1ZGlvIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM4LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzaG9ndW5hdGVfcmljZV9sZWRnZXJfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiAzNSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXRBbmRVbmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX2tvdG8ubXAzJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzYsIGZhZGVNczogOTAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5hdWRpby5pc011dGVkKCk7XG4gIH1cblxuICAvKiogQ3Jpc3Agd29vZGVuIHNvcm9iYW4gYWJhY3VzIGJlYWQgY2xpY2sgKi9cbiAgcGxheUFiYWN1c0NsaWNrKCk6IHZvaWQge1xuICAgIGNvbnN0IGN0eCA9IHRoaXMuYXVkaW8uY29udGV4dDtcbiAgICBjb25zdCBkZXN0ID0gdGhpcy5hdWRpby5zZnhHYWluO1xuICAgIGlmICghY3R4IHx8ICFkZXN0IHx8IHRoaXMuYXVkaW8uaXNNdXRlZCgpKSByZXR1cm47XG5cbiAgICBjb25zdCBub3cgPSBjdHguY3VycmVudFRpbWU7XG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgY29uc3QgYmFzZUZyZXEgPSA5ODAgKyBNYXRoLnJhbmRvbSgpICogMjQwO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoYmFzZUZyZXEsIG5vdyk7XG4gICAgb3NjLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDM0MCwgbm93ICsgMC4wMzIpO1xuXG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjI0LCBub3cgKyAwLjAwNCk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMDQyKTtcblxuICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChkZXN0KTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjA0NSk7XG4gIH1cblxuICAvKiogVHJhZGl0aW9uYWwgaHlvc2hpZ2kgd29vZGJsb2NrIGNsYWNrIHdoZW4gc2VhbGluZyBhbm51YWwgYnVkZ2V0ICovXG4gIHBsYXlXb29kYmxvY2tDbGFjaygpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmF1ZGlvLmNvbnRleHQ7XG4gICAgY29uc3QgZGVzdCA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhZGVzdCB8fCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIFswLCAwLjExXS5mb3JFYWNoKChvZmZzZXQsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBjb25zdCBmcmVxID0gaWR4ID09PSAwID8gMTEyMCA6IDEyNjA7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIG5vdyArIG9mZnNldCk7XG4gICAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoZnJlcSAqIDAuNjIsIG5vdyArIG9mZnNldCArIDAuMDY1KTtcblxuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBvZmZzZXQpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMzIsIG5vdyArIG9mZnNldCArIDAuMDA0KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBvZmZzZXQgKyAwLjA3NSk7XG5cbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgICAgb3NjLnN0YXJ0KG5vdyArIG9mZnNldCk7XG4gICAgICBvc2Muc3RvcChub3cgKyBvZmZzZXQgKyAwLjA4KTtcbiAgICB9KTtcbiAgfVxuXG4gIC8qKiBQZW50YXRvbmljIGtvdG8vY2hpbWUgZmxvdXJpc2ggZm9yIGZlc3RpdmFscyBhbmQgdG93biB1cGdyYWRlcyAqL1xuICBwbGF5RmVzdGl2YWxDaGltZSgpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmF1ZGlvLmNvbnRleHQ7XG4gICAgY29uc3QgZGVzdCA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhZGVzdCB8fCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIC8vIEhpcmFqb3NoaS1pbnNwaXJlZCBwZW50YXRvbmljIG5vdGVzIChENSwgRTUsIEY1LCBBNSlcbiAgICBjb25zdCBub3RlcyA9IFs1ODcuMzMsIDY1OS4yNSwgODgwLjAsIDExNzQuNjZdO1xuICAgIG5vdGVzLmZvckVhY2goKGZyZXEsIGkpID0+IHtcbiAgICAgIGNvbnN0IHQgPSBub3cgKyBpICogMC4wODU7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHQpO1xuXG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTgsIHQgKyAwLjAxKTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCB0ICsgMC40NSk7XG5cbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGRlc3QpO1xuICAgICAgb3NjLnN0YXJ0KHQpO1xuICAgICAgb3NjLnN0b3AodCArIDAuNDgpO1xuICAgIH0pO1xuICB9XG5cbiAgLyoqIFJ1c2hpbmcgd2luZCAmIHJ1bWJsZSB3aGVuIGEgdHlwaG9vbiBzdHJpa2VzICovXG4gIHBsYXlUeXBob29uV2luZCgpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmF1ZGlvLmNvbnRleHQ7XG4gICAgY29uc3QgZGVzdCA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhZGVzdCB8fCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IGR1cmF0aW9uID0gMC44NTtcbiAgICBjb25zdCBidWZmZXJTaXplID0gTWF0aC5mbG9vcihjdHguc2FtcGxlUmF0ZSAqIGR1cmF0aW9uKTtcbiAgICBjb25zdCBidWZmZXIgPSBjdHguY3JlYXRlQnVmZmVyKDEsIGJ1ZmZlclNpemUsIGN0eC5zYW1wbGVSYXRlKTtcbiAgICBjb25zdCBkYXRhID0gYnVmZmVyLmdldENoYW5uZWxEYXRhKDApO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYnVmZmVyU2l6ZTsgaSsrKSB7XG4gICAgICBkYXRhW2ldID0gTWF0aC5yYW5kb20oKSAqIDIgLSAxO1xuICAgIH1cblxuICAgIGNvbnN0IG5vaXNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgIG5vaXNlLmJ1ZmZlciA9IGJ1ZmZlcjtcblxuICAgIGNvbnN0IGZpbHRlciA9IGN0eC5jcmVhdGVCaXF1YWRGaWx0ZXIoKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdiYW5kcGFzcyc7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgyODAsIG5vdyk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDY0MCwgbm93ICsgMC4zNSk7XG4gICAgZmlsdGVyLmZyZXF1ZW5jeS5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDIxMCwgbm93ICsgZHVyYXRpb24pO1xuICAgIGZpbHRlci5RLnZhbHVlID0gMS42O1xuXG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjI4LCBub3cgKyAwLjIyKTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgZHVyYXRpb24pO1xuXG4gICAgbm9pc2UuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pO1xuICAgIGdhaW4uY29ubmVjdChkZXN0KTtcbiAgICBub2lzZS5zdGFydChub3cpO1xuICAgIG5vaXNlLnN0b3Aobm93ICsgZHVyYXRpb24pO1xuICB9XG5cbiAgLyoqIExvdyB0ZW1wbGUgZ29uZyB3YXJuaW5nIGZvciBkZWJ0IG9yIGNyaXRpY2FsIG1vcmFsZS9mYXZvciAqL1xuICBwbGF5V2FybmluZ0dvbmcoKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5hdWRpby5jb250ZXh0O1xuICAgIGNvbnN0IGRlc3QgPSB0aGlzLmF1ZGlvLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIWRlc3QgfHwgdGhpcy5hdWRpby5pc011dGVkKCkpIHJldHVybjtcblxuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTY1LCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kuZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgxNDIsIG5vdyArIDAuNjUpO1xuXG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMDAxLCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLjI2LCBub3cgKyAwLjAyKTtcbiAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC43Mik7XG5cbiAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICBnYWluLmNvbm5lY3QoZGVzdCk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC43NSk7XG4gIH1cblxuICAvKiogQ3Jpc3AgbWV0YWxsaWMgY29pbiBjbGluayBmb3IgZGVidCByZXBheW1lbnQgKi9cbiAgcGxheUNvaW5DbGluaygpOiB2b2lkIHtcbiAgICBjb25zdCBjdHggPSB0aGlzLmF1ZGlvLmNvbnRleHQ7XG4gICAgY29uc3QgZGVzdCA9IHRoaXMuYXVkaW8uc2Z4R2FpbjtcbiAgICBpZiAoIWN0eCB8fCAhZGVzdCB8fCB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSkgcmV0dXJuO1xuXG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIFsxNTYwLCAyMDkwXS5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBjb25zdCB0ID0gbm93ICsgaSAqIDAuMDU1O1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIHQpO1xuXG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIHQpO1xuICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMTQsIHQgKyAwLjAwNik7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgdCArIDAuMTYpO1xuXG4gICAgICBvc2MuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChkZXN0KTtcbiAgICAgIG9zYy5zdGFydCh0KTtcbiAgICAgIG9zYy5zdG9wKHQgKyAwLjE4KTtcbiAgICB9KTtcbiAgfVxuXG4gIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBEb21haW5TdGF0ZSwgTGFuZG1hcmtJZCwgU2Vhc29uTmFtZSB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IGdldFRvd25UaWVyIH0gZnJvbSAnLi4vc2ltL2Vjb25vbXknO1xuXG5pbnRlcmZhY2UgTWFwVHJhbnNmb3JtIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHdpZHRoOiBudW1iZXI7XG4gIGhlaWdodDogbnVtYmVyO1xuICBzY2FsZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQW1iaWVudFBhcnRpY2xlIHtcbiAgZ2Z4OiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjIHwgUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgdng6IG51bWJlcjtcbiAgdnk6IG51bWJlcjtcbiAgcGhhc2U6IG51bWJlcjtcbiAgYmFzZUFscGhhOiBudW1iZXI7XG59XG5cbmNvbnN0IE1BUF9XID0gMjA0ODtcbmNvbnN0IE1BUF9IID0gMTAyNDtcblxuLy8gTm9ybWFsaXplZCBjb29yZGluYXRlcyBvbiBhc3NldHMvYmFja2dyb3VuZHMvZG9tYWluX21hcC5wbmdcbmNvbnN0IFBBRERZX1NQT1RTOiBBcnJheTx7IG54OiBudW1iZXI7IG55OiBudW1iZXI7IHM6IG51bWJlciB9PiA9IFtcbiAgeyBueDogMC4zMCwgbnk6IDAuNDEsIHM6IDAuNzIgfSxcbiAgeyBueDogMC40Mywgbnk6IDAuNDEsIHM6IDAuNjggfSxcbiAgeyBueDogMC4yNCwgbnk6IDAuNTQsIHM6IDAuNzggfSxcbiAgeyBueDogMC4zOCwgbnk6IDAuNTcsIHM6IDAuNzYgfSxcbiAgeyBueDogMC40NCwgbnk6IDAuNzIsIHM6IDAuODAgfSxcbl07XG5cbmV4cG9ydCBjbGFzcyBEb21haW5TY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgbWFwQmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY2FzdGxlU3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHBhZGR5U3ByaXRlczogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZVtdID0gW107XG4gIHByaXZhdGUgdG93bk1haW4hOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIHRvd25FYXN0ITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSB0b3duU291dGghOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIGVkb0dhdGVTcHJpdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgcHJvY2Vzc2lvblNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcblxuICBwcml2YXRlIHNlYXNvblRpbnRSZWN0ITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSB0eXBob29uT3ZlcmxheSE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgcGFydGljbGVzOiBBbWJpZW50UGFydGljbGVbXSA9IFtdO1xuICBwcml2YXRlIHJhaW5MaW5lczogQXJyYXk8eyBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5MaW5lOyBzcGVlZDogbnVtYmVyIH0+ID0gW107XG4gIHByaXZhdGUgbGFudGVybkdsb3dzOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjW10gPSBbXTtcbiAgcHJpdmF0ZSBsYWJlbEJhZGdlczogQXJyYXk8e1xuICAgIGNvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgICBueDogbnVtYmVyO1xuICAgIG55OiBudW1iZXI7XG4gIH0+ID0gW107XG5cbiAgcHJpdmF0ZSBtYXBUeDogTWFwVHJhbnNmb3JtID0geyB4OiAwLCB5OiAwLCB3aWR0aDogTUFQX1csIGhlaWdodDogTUFQX0gsIHNjYWxlOiAxIH07XG4gIHByaXZhdGUgY3VycmVudFN0YXRlOiBEb21haW5TdGF0ZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uTGFuZG1hcmtDbGljazogKChpZDogTGFuZG1hcmtJZCkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBvblJlYWR5Q2FsbGJhY2s6ICgoKSA9PiB2b2lkKSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHByb2Nlc3Npb25Ud2VlbjogUGhhc2VyLlR3ZWVucy5Ud2VlbiB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFtYmllbnRUaW1lID0gMDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignRG9tYWluU2NlbmUnKTtcbiAgfVxuXG4gIHNldENhbGxiYWNrcyhcbiAgICBvbkxhbmRtYXJrQ2xpY2s6IChpZDogTGFuZG1hcmtJZCkgPT4gdm9pZCxcbiAgICBvblJlYWR5OiAoKSA9PiB2b2lkXG4gICk6IHZvaWQge1xuICAgIHRoaXMub25MYW5kbWFya0NsaWNrID0gb25MYW5kbWFya0NsaWNrO1xuICAgIHRoaXMub25SZWFkeUNhbGxiYWNrID0gb25SZWFkeTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkb21haW5fbWFwJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9kb21haW5fbWFwLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnY2FzdGxlX2tlZXAnLCAnYXNzZXRzL3Nwcml0ZXMvY2FzdGxlX2tlZXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCdwYWRkeV9zdGF0ZXMnLCAnYXNzZXRzL3Nwcml0ZXMvcGFkZHlfc3RhdGVzXzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiAyNTYsXG4gICAgICBmcmFtZUhlaWdodDogMjU2LFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgndG93bl9kaXN0cmljdCcsICdhc3NldHMvc3ByaXRlcy90b3duX2Rpc3RyaWN0XzR4MS5wbmcnLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgIH0pO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZWRvX2dhdGUnLCAnYXNzZXRzL3Nwcml0ZXMvZWRvX2dhdGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwcm9jZXNzaW9uJywgJ2Fzc2V0cy9zcHJpdGVzL3Byb2Nlc3Npb24ucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5wYWRkeVNwcml0ZXMgPSBbXTtcbiAgICB0aGlzLnBhcnRpY2xlcyA9IFtdO1xuICAgIHRoaXMucmFpbkxpbmVzID0gW107XG4gICAgdGhpcy5sYW50ZXJuR2xvd3MgPSBbXTtcbiAgICB0aGlzLmxhYmVsQmFkZ2VzID0gW107XG5cbiAgICAvLyAxLiBCYXNlIFVraXlvLWUgRG9tYWluIE1hcFxuICAgIHRoaXMubWFwQmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnZG9tYWluX21hcCcpLnNldE9yaWdpbigwLCAwKS5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIFRlcnJhY2VkIFJpY2UgUGFkZGllcyAoNSBjbHVzdGVycyBhbG9uZyB0aGUgd2VzdCBiYW5rKVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgUEFERFlfU1BPVFMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHBhZGR5ID0gdGhpcy5hZGRcbiAgICAgICAgLnNwcml0ZSgwLCAwLCAncGFkZHlfc3RhdGVzJywgMClcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldERlcHRoKDEwICsgaSlcbiAgICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICAgIHBhZGR5Lm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMuZW1pdExhbmRtYXJrKCdwYWRkaWVzJywgcGFkZHkpKTtcbiAgICAgIHBhZGR5Lm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHBhZGR5LnNldFRpbnQoMHhmZmY1ZDYpKTtcbiAgICAgIHBhZGR5Lm9uKCdwb2ludGVyb3V0JywgKCkgPT4gcGFkZHkuY2xlYXJUaW50KCkpO1xuICAgICAgdGhpcy5wYWRkeVNwcml0ZXMucHVzaChwYWRkeSk7XG4gICAgfVxuXG4gICAgLy8gMy4gQ2FzdGxlIEtlZXAgKFRlbnNodWtha3UpIG9uIHRoZSB1cHBlci1sZWZ0IHN0b25lIHBsYXRlYXVcbiAgICB0aGlzLmNhc3RsZVNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UoMCwgMCwgJ2Nhc3RsZV9rZWVwJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjg1KVxuICAgICAgLnNldERlcHRoKDIwKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLmNhc3RsZVNwcml0ZS5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLmVtaXRMYW5kbWFyaygnY2FzdGxlJywgdGhpcy5jYXN0bGVTcHJpdGUpKTtcbiAgICB0aGlzLmNhc3RsZVNwcml0ZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB0aGlzLmNhc3RsZVNwcml0ZS5zZXRUaW50KDB4ZmZmNWQ2KSk7XG4gICAgdGhpcy5jYXN0bGVTcHJpdGUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB0aGlzLmNhc3RsZVNwcml0ZS5jbGVhclRpbnQoKSk7XG5cbiAgICAvLyA0LiBHcm93aW5nIEpva2FtYWNoaSAoQ2FzdGxlLVRvd24gTWVyY2hhbnQgJiBBcnRpc2FuIERpc3RyaWN0KVxuICAgIHRoaXMudG93bk1haW4gPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSgwLCAwLCAndG93bl9kaXN0cmljdCcsIDApXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC42NSlcbiAgICAgIC5zZXREZXB0aCgyNSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy50b3duRWFzdCA9IHRoaXMuYWRkXG4gICAgICAuc3ByaXRlKDAsIDAsICd0b3duX2Rpc3RyaWN0JywgMClcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjY1KVxuICAgICAgLnNldERlcHRoKDI2KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRoaXMudG93blNvdXRoID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUoMCwgMCwgJ3Rvd25fZGlzdHJpY3QnLCAxKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNjUpXG4gICAgICAuc2V0RGVwdGgoMjcpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBbdGhpcy50b3duTWFpbiwgdGhpcy50b3duRWFzdCwgdGhpcy50b3duU291dGhdLmZvckVhY2goKHMpID0+IHtcbiAgICAgIHMub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy5lbWl0TGFuZG1hcmsoJ3Rvd24nLCBzKSk7XG4gICAgICBzLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHMuc2V0VGludCgweGZmZjVkNikpO1xuICAgICAgcy5vbigncG9pbnRlcm91dCcsICgpID0+IHMuY2xlYXJUaW50KCkpO1xuICAgIH0pO1xuXG4gICAgLy8gRmVzdGl2YWwgbGFudGVybiBnbG93IG9yYnMgYXJvdW5kIHRoZSBqb2thbWFjaGlcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDY7IGkrKykge1xuICAgICAgY29uc3QgZ2xvdyA9IHRoaXMuYWRkXG4gICAgICAgIC5jaXJjbGUoMCwgMCwgNywgMHhmZjdiNDIsIDAuNTUpXG4gICAgICAgIC5zZXREZXB0aCgyOClcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy5sYW50ZXJuR2xvd3MucHVzaChnbG93KTtcbiAgICB9XG5cbiAgICAvLyA1LiBFZG8gSGlnaHdheSBHYXRlIChTZWtpc2hvKSBvbiB0aGUgYm90dG9tLXJpZ2h0IHJvYWRcbiAgICB0aGlzLmVkb0dhdGVTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdlZG9fZ2F0ZScpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC44MilcbiAgICAgIC5zZXREZXB0aCgzMClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5lZG9HYXRlU3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMuZW1pdExhbmRtYXJrKCdnYXRlJywgdGhpcy5lZG9HYXRlU3ByaXRlKSk7XG4gICAgdGhpcy5lZG9HYXRlU3ByaXRlLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHRoaXMuZWRvR2F0ZVNwcml0ZS5zZXRUaW50KDB4ZmZmNWQ2KSk7XG4gICAgdGhpcy5lZG9HYXRlU3ByaXRlLm9uKCdwb2ludGVyb3V0JywgKCkgPT4gdGhpcy5lZG9HYXRlU3ByaXRlLmNsZWFyVGludCgpKTtcblxuICAgIC8vIDYuIFNhbmtpbi1Lb3RhaSBQcm9jZXNzaW9uIChhbmltYXRlZCBhbG9uZyB0aGUgaGlnaHdheSlcbiAgICB0aGlzLnByb2Nlc3Npb25TcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdwcm9jZXNzaW9uJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjgyKVxuICAgICAgLnNldERlcHRoKDMyKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gNy4gU3VidGxlIFVraXlvLWUgTWFwIExhbmRtYXJrIFBsYXRlcyAoc21hbGwgZGllZ2V0aWMgY2FsbGlncmFwaHkgcGlsbHMpXG4gICAgdGhpcy5jcmVhdGVMYW5kbWFya0JhZGdlKCdDYXN0bGUgS2VlcCcsIDAuMzA1LCAwLjI4OCk7XG4gICAgdGhpcy5jcmVhdGVMYW5kbWFya0JhZGdlKCdSaWNlIFRlcnJhY2VzJywgMC4zMywgMC42MSk7XG4gICAgdGhpcy5jcmVhdGVMYW5kbWFya0JhZGdlKCdKb2thbWFjaGknLCAwLjcxLCAwLjQ5NSk7XG4gICAgdGhpcy5jcmVhdGVMYW5kbWFya0JhZGdlKCdFZG8gR2F0ZScsIDAuODY1LCAwLjczNSk7XG5cbiAgICAvLyA4LiBTZWFzb25hbCAmIFR5cGhvb24gQXRtb3NwaGVyaWMgT3ZlcmxheXNcbiAgICB0aGlzLnNlYXNvblRpbnRSZWN0ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMTAwLCAxMDAsIDB4ZmZlNGI1LCAwKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldERlcHRoKDQwKTtcbiAgICB0aGlzLnR5cGhvb25PdmVybGF5ID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoMCwgMCwgMTAwLCAxMDAsIDB4MTYyNDM4LCAwKVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldERlcHRoKDQyKTtcblxuICAgIC8vIDkuIEFtYmllbnQgc2Vhc29uYWwgcGFydGljbGVzIChwZXRhbHMgLyBmaXJlZmxpZXMgLyBsZWF2ZXMgLyBzbm93KVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjg7IGkrKykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuYWRkLmNpcmNsZShcbiAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCB0aGlzLnNjYWxlLndpZHRoKSxcbiAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCB0aGlzLnNjYWxlLmhlaWdodCksXG4gICAgICAgIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigyLjIsIDQuNSksXG4gICAgICAgIDB4ZjdiN2M2LFxuICAgICAgICAwLjc1XG4gICAgICApO1xuICAgICAgcC5zZXREZXB0aCg0NSk7XG4gICAgICB0aGlzLnBhcnRpY2xlcy5wdXNoKHtcbiAgICAgICAgZ2Z4OiBwLFxuICAgICAgICB2eDogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEyLCAzNCksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMTAsIDI2KSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICAgIGJhc2VBbHBoYTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuNDUsIDAuODUpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gMTAuIFR5cGhvb24gcmFpbiBzdHJlYWtzIChoaWRkZW4gdW50aWwgc3Rvcm0pXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCA1NTsgaSsrKSB7XG4gICAgICBjb25zdCBsaW5lID0gdGhpcy5hZGRcbiAgICAgICAgLmxpbmUoMCwgMCwgMCwgMCwgLTE0LCAzNCwgMHhjOWRmZjIsIDAuNTUpXG4gICAgICAgIC5zZXREZXB0aCg0OClcbiAgICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgdGhpcy5yYWluTGluZXMucHVzaCh7XG4gICAgICAgIGdmeDogbGluZSxcbiAgICAgICAgc3BlZWQ6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2Vlbig0MjAsIDY4MCksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmxheW91dFdvcmxkKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcblxuICAgIGNvbnN0IG9uUmVzaXplID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dFdvcmxkKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIG9uUmVzaXplKTtcbiAgICB9KTtcblxuICAgIGlmICh0aGlzLmN1cnJlbnRTdGF0ZSkge1xuICAgICAgdGhpcy5zeW5jU3RhdGUodGhpcy5jdXJyZW50U3RhdGUpO1xuICAgIH1cbiAgICB0aGlzLm9uUmVhZHlDYWxsYmFjaz8uKCk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZUxhbmRtYXJrQmFkZ2UodGV4dDogc3RyaW5nLCBueDogbnVtYmVyLCBueTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgdGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzFlMjMyYScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNywgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCBsYWJlbC53aWR0aCArIDgsIGxhYmVsLmhlaWdodCArIDIsIDB4ZjZlZmRlLCAwLjg2KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuMiwgMHgyMDNhNWMsIDAuNzUpO1xuXG4gICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDAsIFtiZywgbGFiZWxdKS5zZXREZXB0aCgzNSk7XG4gICAgdGhpcy5sYWJlbEJhZGdlcy5wdXNoKHsgY29udGFpbmVyLCBueCwgbnkgfSk7XG4gIH1cblxuICBwcml2YXRlIGVtaXRMYW5kbWFyayhpZDogTGFuZG1hcmtJZCwgdGFyZ2V0OiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdCk6IHZvaWQge1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0YXJnZXQsXG4gICAgICBzY2FsZVg6ICh0YXJnZXQgYXMgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlKS5zY2FsZVggKiAxLjA3LFxuICAgICAgc2NhbGVZOiAodGFyZ2V0IGFzIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSkuc2NhbGVZICogMS4wNyxcbiAgICAgIGR1cmF0aW9uOiA5NSxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICBlYXNlOiAnU2luZS5lYXNlT3V0JyxcbiAgICB9KTtcbiAgICB0aGlzLm9uTGFuZG1hcmtDbGljaz8uKGlkKTtcbiAgfVxuXG4gIHByaXZhdGUgdG9Xb3JsZChueDogbnVtYmVyLCBueTogbnVtYmVyKTogeyB4OiBudW1iZXI7IHk6IG51bWJlciB9IHtcbiAgICByZXR1cm4ge1xuICAgICAgeDogdGhpcy5tYXBUeC54ICsgbnggKiB0aGlzLm1hcFR4LndpZHRoLFxuICAgICAgeTogdGhpcy5tYXBUeC55ICsgbnkgKiB0aGlzLm1hcFR4LmhlaWdodCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRXb3JsZCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLm1hcEJnKSByZXR1cm47XG5cbiAgICAvLyBDb3ZlciB2aWV3cG9ydCBjbGVhbmx5IHdoaWxlIGtlZXBpbmcga2V5IGxhbmRtYXJrcyBjZW50ZXJlZCBhbmQgYWJvdmUgdGhlIGJvdHRvbSBsZWRnZXIgYmFyXG4gICAgY29uc3Qgc2NhbGUgPSBNYXRoLm1heCh2aWV3VyAvIE1BUF9XLCB2aWV3SCAvIE1BUF9IKTtcbiAgICBjb25zdCB3aWR0aCA9IE1BUF9XICogc2NhbGU7XG4gICAgY29uc3QgaGVpZ2h0ID0gTUFQX0ggKiBzY2FsZTtcbiAgICBjb25zdCB4ID0gKHZpZXdXIC0gd2lkdGgpICogMC41O1xuICAgIC8vIFNsaWdodCB1cHdhcmQgYmlhcyBzbyBib3R0b20gbGVkZ2VyIGRvZXNuJ3QgaGlkZSB0aGUgRWRvIGdhdGUgb3IgbG93ZXIgcGFkZGllc1xuICAgIGNvbnN0IHkgPSBNYXRoLm1pbigwLCAodmlld0ggLSBoZWlnaHQpICogMC40Mik7XG5cbiAgICB0aGlzLm1hcFR4ID0geyB4LCB5LCB3aWR0aCwgaGVpZ2h0LCBzY2FsZSB9O1xuXG4gICAgdGhpcy5tYXBCZy5zZXRQb3NpdGlvbih4LCB5KS5zZXREaXNwbGF5U2l6ZSh3aWR0aCwgaGVpZ2h0KTtcblxuICAgIC8vIENhc3RsZSBLZWVwIHNpdHMgYXRvcCB0aGUgdXBwZXItbGVmdCBzdG9uZSByZXRhaW5pbmcgd2FsbCBwbGF0ZWF1LCBmdWxseSBjbGVhciBvZiB0b3AgSFVEXG4gICAgY29uc3QgY2FzdGxlUG9zID0gdGhpcy50b1dvcmxkKDAuMzA1LCAwLjI1Mik7XG4gICAgdGhpcy5jYXN0bGVTcHJpdGUuc2V0UG9zaXRpb24oY2FzdGxlUG9zLngsIGNhc3RsZVBvcy55KS5zZXRTY2FsZSgwLjYyICogc2NhbGUpO1xuXG4gICAgLy8gNSBUZXJyYWNlZCBSaWNlIFBhZGRpZXMgYWxvbmcgdGhlIGhpbGxzaWRlIHRlcnJhY2VzXG4gICAgUEFERFlfU1BPVFMuZm9yRWFjaCgoc3BvdCwgaSkgPT4ge1xuICAgICAgY29uc3QgcG9zID0gdGhpcy50b1dvcmxkKHNwb3QubngsIHNwb3QubnkpO1xuICAgICAgdGhpcy5wYWRkeVNwcml0ZXNbaV0/LnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSkuc2V0U2NhbGUoc3BvdC5zICogc2NhbGUpO1xuICAgIH0pO1xuXG4gICAgLy8gSm9rYW1hY2hpIFRvd24gQ2x1c3RlcnMgb24gdGhlIHJpZ2h0IHJpdmVyZnJvbnQgY2xlYXJpbmdcbiAgICBjb25zdCB0TWFpbiA9IHRoaXMudG9Xb3JsZCgwLjcwLCAwLjU2KTtcbiAgICB0aGlzLnRvd25NYWluLnNldFBvc2l0aW9uKHRNYWluLngsIHRNYWluLnkpLnNldFNjYWxlKDAuNjggKiBzY2FsZSk7XG5cbiAgICBjb25zdCB0RWFzdCA9IHRoaXMudG9Xb3JsZCgwLjgwLCAwLjU3NSk7XG4gICAgdGhpcy50b3duRWFzdC5zZXRQb3NpdGlvbih0RWFzdC54LCB0RWFzdC55KS5zZXRTY2FsZSgwLjQ4ICogc2NhbGUpO1xuXG4gICAgY29uc3QgdFNvdXRoID0gdGhpcy50b1dvcmxkKDAuNjI1LCAwLjYwKTtcbiAgICB0aGlzLnRvd25Tb3V0aC5zZXRQb3NpdGlvbih0U291dGgueCwgdFNvdXRoLnkpLnNldFNjYWxlKDAuNDUgKiBzY2FsZSk7XG5cbiAgICAvLyBMYW50ZXJuIGdsb3cgY29vcmRpbmF0ZXMgYXJvdW5kIHRvd25cbiAgICBjb25zdCBsYW50ZXJuT2Zmc2V0cyA9IFtcbiAgICAgIHsgbng6IDAuNjcsIG55OiAwLjUzIH0sXG4gICAgICB7IG54OiAwLjcyLCBueTogMC41MSB9LFxuICAgICAgeyBueDogMC43Niwgbnk6IDAuNTUgfSxcbiAgICAgIHsgbng6IDAuNjQsIG55OiAwLjU4IH0sXG4gICAgICB7IG54OiAwLjc5LCBueTogMC41NiB9LFxuICAgICAgeyBueDogMC43MCwgbnk6IDAuNTkgfSxcbiAgICBdO1xuICAgIGxhbnRlcm5PZmZzZXRzLmZvckVhY2goKG8sIGkpID0+IHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnRvV29ybGQoby5ueCwgby5ueSk7XG4gICAgICB0aGlzLmxhbnRlcm5HbG93c1tpXT8uc2V0UG9zaXRpb24ocC54LCBwLnkpO1xuICAgIH0pO1xuXG4gICAgLy8gRWRvIEhpZ2h3YXkgR2F0ZSBzdHJhZGRsaW5nIHRoZSBsb3dlci1yaWdodCBjZWRhciByb2FkXG4gICAgY29uc3QgZ2F0ZVBvcyA9IHRoaXMudG9Xb3JsZCgwLjg2NSwgMC42OSk7XG4gICAgdGhpcy5lZG9HYXRlU3ByaXRlLnNldFBvc2l0aW9uKGdhdGVQb3MueCwgZ2F0ZVBvcy55KS5zZXRTY2FsZSgwLjU2ICogc2NhbGUpO1xuXG4gICAgLy8gUHJvY2Vzc2lvbiBzY2FsZVxuICAgIHRoaXMucHJvY2Vzc2lvblNwcml0ZS5zZXRTY2FsZSgwLjUyICogc2NhbGUpO1xuXG4gICAgLy8gTGFuZG1hcmsgYmFkZ2VzXG4gICAgdGhpcy5sYWJlbEJhZGdlcy5mb3JFYWNoKChiKSA9PiB7XG4gICAgICBjb25zdCBwID0gdGhpcy50b1dvcmxkKGIubngsIGIubnkpO1xuICAgICAgYi5jb250YWluZXIuc2V0UG9zaXRpb24ocC54LCBwLnkpO1xuICAgICAgYi5jb250YWluZXIuc2V0U2NhbGUoTWF0aC5tYXgoMC44MiwgTWF0aC5taW4oMS4wOCwgc2NhbGUgKiAxLjEpKSk7XG4gICAgfSk7XG5cbiAgICAvLyBBdG1vc3BoZXJpYyBvdmVybGF5c1xuICAgIHRoaXMuc2Vhc29uVGludFJlY3Quc2V0UG9zaXRpb24oMCwgMCkuc2V0U2l6ZSh2aWV3Vywgdmlld0gpO1xuICAgIHRoaXMudHlwaG9vbk92ZXJsYXkuc2V0UG9zaXRpb24oMCwgMCkuc2V0U2l6ZSh2aWV3Vywgdmlld0gpO1xuICB9XG5cbiAgLyoqIFN5bmMgdmlzdWFsIGRvbWFpbiBtYXAgd2l0aCBjdXJyZW50IHNpbXVsYXRpb24gc3RhdGUgKi9cbiAgc3luY1N0YXRlKHN0YXRlOiBEb21haW5TdGF0ZSk6IHZvaWQge1xuICAgIHRoaXMuY3VycmVudFN0YXRlID0gc3RhdGU7XG4gICAgaWYgKCF0aGlzLm1hcEJnIHx8ICF0aGlzLnBhZGR5U3ByaXRlcy5sZW5ndGgpIHJldHVybjtcblxuICAgIC8vIDEuIFVwZGF0ZSBSaWNlIFBhZGR5IHZpc3VhbCBmcmFtZXM6IDA9THVzaCBHcmVlbiwgMT1Hb2xkZW4gSGFydmVzdCwgMj1QYXJjaGVkL0RhbWFnZWRcbiAgICBjb25zdCBkYW1hZ2VkQ291bnQgPVxuICAgICAgc3RhdGUucGFkZHlIZWFsdGggPCA0MCA/IDUgOiBzdGF0ZS5wYWRkeUhlYWx0aCA8IDYwID8gMyA6IHN0YXRlLnBhZGR5SGVhbHRoIDwgNzQgPyAxIDogMDtcblxuICAgIHRoaXMucGFkZHlTcHJpdGVzLmZvckVhY2goKHNwcml0ZSwgaWR4KSA9PiB7XG4gICAgICBpZiAoaWR4IDwgZGFtYWdlZENvdW50KSB7XG4gICAgICAgIHNwcml0ZS5zZXRGcmFtZSgyKTsgLy8gU3Rvcm0tZGFtYWdlZCAvIGRyeSBjcmFja2VkIHBhZGR5XG4gICAgICB9IGVsc2UgaWYgKHN0YXRlLnNlYXNvbiA9PT0gJ0F1dHVtbicgfHwgc3RhdGUucGFkZHlIZWFsdGggPj0gOTApIHtcbiAgICAgICAgc3ByaXRlLnNldEZyYW1lKDEpOyAvLyBMdXNoIGdvbGRlbiBoYXJ2ZXN0IHBhZGR5XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzcHJpdGUuc2V0RnJhbWUoMCk7IC8vIEVtZXJhbGQgaXJyaWdhdGVkIHBhZGR5XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyAyLiBVcGRhdGUgSm9rYW1hY2hpIENhc3RsZS1Ub3duIGdyb3d0aCB0aWVyc1xuICAgIGNvbnN0IHRpZXIgPSBnZXRUb3duVGllcihzdGF0ZS5jb21tZXJjZUxldmVsKTtcbiAgICBpZiAodGllciA9PT0gMSkge1xuICAgICAgdGhpcy50b3duTWFpbi5zZXRGcmFtZSgwKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy50b3duRWFzdC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIHRoaXMudG93blNvdXRoLnNldFZpc2libGUoZmFsc2UpO1xuICAgIH0gZWxzZSBpZiAodGllciA9PT0gMikge1xuICAgICAgdGhpcy50b3duTWFpbi5zZXRGcmFtZSgxKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy50b3duRWFzdC5zZXRGcmFtZSgwKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy50b3duU291dGguc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMudG93bk1haW4uc2V0RnJhbWUoMikuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMudG93bkVhc3Quc2V0RnJhbWUoMSkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMudG93blNvdXRoLnNldEZyYW1lKDEpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgfVxuXG4gICAgLy8gRmVzdGl2YWwgbGFudGVybiBnbG93IHZpc2liaWxpdHlcbiAgICBjb25zdCBzaG93TGFudGVybnMgPSBzdGF0ZS5mZXN0aXZhbEFjdGl2ZSB8fCB0aWVyID09PSAzO1xuICAgIHRoaXMubGFudGVybkdsb3dzLmZvckVhY2goKGcpID0+IGcuc2V0VmlzaWJsZShzaG93TGFudGVybnMpKTtcblxuICAgIC8vIDMuIFNlYXNvbmFsIHRpbnQgJiBwYXJ0aWNsZSBwYWxldHRlXG4gICAgdGhpcy5hcHBseVNlYXNvbkF0bW9zcGhlcmUoc3RhdGUuc2Vhc29uLCBzdGF0ZS50eXBob29uQWN0aXZlKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlTZWFzb25BdG1vc3BoZXJlKHNlYXNvbjogU2Vhc29uTmFtZSwgdHlwaG9vbjogYm9vbGVhbik6IHZvaWQge1xuICAgIGNvbnN0IHRpbnRNYXA6IFJlY29yZDxTZWFzb25OYW1lLCB7IGNvbG9yOiBudW1iZXI7IGFscGhhOiBudW1iZXI7IHBhcnRpY2xlQ29sb3I6IG51bWJlciB9PiA9IHtcbiAgICAgIFNwcmluZzogeyBjb2xvcjogMHhmZmU0ZWMsIGFscGhhOiAwLjA1LCBwYXJ0aWNsZUNvbG9yOiAweGY3YjJjNCB9LFxuICAgICAgU3VtbWVyOiB7IGNvbG9yOiAweGU2ZjVjOSwgYWxwaGE6IDAuMDQsIHBhcnRpY2xlQ29sb3I6IDB4ZmZmMDhhIH0sXG4gICAgICBBdXR1bW46IHsgY29sb3I6IDB4ZmZjMjc4LCBhbHBoYTogMC4wOSwgcGFydGljbGVDb2xvcjogMHhkOTRlMmEgfSxcbiAgICAgIFdpbnRlcjogeyBjb2xvcjogMHhjZmUyZjUsIGFscGhhOiAwLjExLCBwYXJ0aWNsZUNvbG9yOiAweGZmZmZmZiB9LFxuICAgIH07XG4gICAgY29uc3QgY2ZnID0gdGludE1hcFtzZWFzb25dO1xuICAgIHRoaXMuc2Vhc29uVGludFJlY3Quc2V0RmlsbFN0eWxlKGNmZy5jb2xvciwgY2ZnLmFscGhhKTtcbiAgICB0aGlzLnBhcnRpY2xlcy5mb3JFYWNoKChwKSA9PiB7XG4gICAgICAocC5nZnggYXMgUGhhc2VyLkdhbWVPYmplY3RzLkFyYykuc2V0RmlsbFN0eWxlKGNmZy5wYXJ0aWNsZUNvbG9yLCBwLmJhc2VBbHBoYSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnR5cGhvb25PdmVybGF5LnNldEZpbGxTdHlsZSgweDE2MjYzYSwgdHlwaG9vbiA/IDAuMzQgOiAwKTtcbiAgICB0aGlzLnJhaW5MaW5lcy5mb3JFYWNoKChyKSA9PiB7XG4gICAgICByLmdmeC5zZXRWaXNpYmxlKHR5cGhvb24pO1xuICAgICAgaWYgKHR5cGhvb24pIHtcbiAgICAgICAgci5nZnguc2V0UG9zaXRpb24oXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCB0aGlzLnNjYWxlLndpZHRoKSxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIHRoaXMuc2NhbGUuaGVpZ2h0KVxuICAgICAgICApO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaWYgKHR5cGhvb24pIHtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDQyMCwgMC4wMDQ1KTtcbiAgICB9XG4gIH1cblxuICAvKiogUGxheSBhbmltYXRlZCBzZWFzb25hbCB0cmFuc2l0aW9uICsgZGVwYXJ0aW5nIFNhbmtpbi1Lb3RhaSBwcm9jZXNzaW9uICovXG4gIHBsYXlZZWFyVHJhbnNpdGlvbihcbiAgICBoYXJ2ZXN0RWFybmVkOiBudW1iZXIsXG4gICAgY29tbWVyY2VFYXJuZWQ6IG51bWJlcixcbiAgICBpc0Vkb0RlcGFydHVyZTogYm9vbGVhbixcbiAgICB0b3duVXBncmFkZWQ6IG51bWJlclxuICApOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMubWFwQmcpIHJldHVybjtcblxuICAgIC8vIEJyaWVmbHkgZmxhc2ggZ29sZGVuIEF1dHVtbiBoYXJ2ZXN0IG9uIHBhZGRpZXNcbiAgICB0aGlzLnBhZGR5U3ByaXRlcy5mb3JFYWNoKChwLCBpZHgpID0+IHtcbiAgICAgIGlmICh0aGlzLmN1cnJlbnRTdGF0ZSAmJiB0aGlzLmN1cnJlbnRTdGF0ZS5wYWRkeUhlYWx0aCA+PSA0NSkge1xuICAgICAgICBwLnNldEZyYW1lKDEpO1xuICAgICAgfVxuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogcCxcbiAgICAgICAgeTogcC55IC0gNCxcbiAgICAgICAgZHVyYXRpb246IDE4MCxcbiAgICAgICAgZGVsYXk6IGlkeCAqIDQ1LFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBGbG9hdGluZyBoYXJ2ZXN0IGNhbGxvdXQgb3ZlciBwYWRkaWVzXG4gICAgY29uc3QgcGFkZHlQb3MgPSB0aGlzLnRvV29ybGQoMC4zNiwgMC40OCk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChwYWRkeVBvcy54LCBwYWRkeVBvcy55LCBgKyR7aGFydmVzdEVhcm5lZH0ga29rdWAsICcjYjg3NjE0Jyk7XG5cbiAgICAvLyBGbG9hdGluZyBjb21tZXJjZSBjYWxsb3V0IG92ZXIgdG93blxuICAgIGNvbnN0IHRvd25Qb3MgPSB0aGlzLnRvV29ybGQoMC43MSwgMC41MCk7XG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDIyMCwgKCkgPT4ge1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgICAgdG93blBvcy54LFxuICAgICAgICB0b3duUG9zLnksXG4gICAgICAgIHRvd25VcGdyYWRlZCA+IDAgPyBgSm9rYW1hY2hpIFRpZXIgJHt0b3duVXBncmFkZWR9IWAgOiBgKyR7Y29tbWVyY2VFYXJuZWR9IHRyYWRlYCxcbiAgICAgICAgJyMyMDNhNWMnXG4gICAgICApO1xuICAgIH0pO1xuXG4gICAgLy8gQW5pbWF0ZSBTYW5raW4tS290YWkgcHJvY2Vzc2lvbiBtYXJjaGluZyB0b3dhcmQgdGhlIEVkbyBHYXRlXG4gICAgdGhpcy5wbGF5UHJvY2Vzc2lvbk1hcmNoKGlzRWRvRGVwYXJ0dXJlKTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheVByb2Nlc3Npb25NYXJjaChpc0dyYW5kOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucHJvY2Vzc2lvblR3ZWVuKSB7XG4gICAgICB0aGlzLnByb2Nlc3Npb25Ud2Vlbi5zdG9wKCk7XG4gICAgICB0aGlzLnByb2Nlc3Npb25Ud2VlbiA9IG51bGw7XG4gICAgfVxuICAgIGNvbnN0IHN0YXJ0ID0gdGhpcy50b1dvcmxkKDAuNjgsIDAuNjMpO1xuICAgIGNvbnN0IG1pZCA9IHRoaXMudG9Xb3JsZCgwLjg0LCAwLjcyKTtcbiAgICBjb25zdCBlbmQgPSB0aGlzLnRvV29ybGQoMC45OSwgMC44NCk7XG5cbiAgICB0aGlzLnByb2Nlc3Npb25TcHJpdGVcbiAgICAgIC5zZXRQb3NpdGlvbihzdGFydC54LCBzdGFydC55KVxuICAgICAgLnNldEFscGhhKDApXG4gICAgICAuc2V0U2NhbGUoKGlzR3JhbmQgPyAwLjYyIDogMC40OCkgKiB0aGlzLm1hcFR4LnNjYWxlKVxuICAgICAgLnNldFZpc2libGUodHJ1ZSk7XG5cbiAgICB0aGlzLnByb2Nlc3Npb25Ud2VlbiA9IHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0aGlzLnByb2Nlc3Npb25TcHJpdGUsXG4gICAgICB4OiBbbWlkLngsIGVuZC54XSxcbiAgICAgIHk6IFttaWQueSwgZW5kLnldLFxuICAgICAgYWxwaGE6IHsgdmFsdWU6IDEsIGR1cmF0aW9uOiAyODAgfSxcbiAgICAgIGR1cmF0aW9uOiBpc0dyYW5kID8gMjIwMCA6IDE1MDAsXG4gICAgICBlYXNlOiAnU2luZS5lYXNlSW5PdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICB0aGlzLnByb2Nlc3Npb25TcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgc3Bhd25GbG9hdGluZ1RleHQoeDogbnVtYmVyLCB5OiBudW1iZXIsIG1lc3NhZ2U6IHN0cmluZywgY29sb3JIZXg6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCBtZXNzYWdlLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6IGNvbG9ySGV4LFxuICAgICAgICBzdHJva2U6ICcjZjdmMGRlJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDYwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiB5IC0gNDgsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxNDUwLFxuICAgICAgZWFzZTogJ0N1YmljLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gdHh0LmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSwgNTApIC8gMTAwMDtcbiAgICB0aGlzLmFtYmllbnRUaW1lICs9IGR0O1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIEdlbnRsZSBkcmlmdCBvZiBzZWFzb25hbCBwZXRhbHMgLyBmaXJlZmxpZXMgLyBhdXR1bW4gbGVhdmVzIC8gc25vd1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5wYXJ0aWNsZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnBhcnRpY2xlc1tpXTtcbiAgICAgIHAuZ2Z4LnggKz0gKHAudnggKyBNYXRoLnNpbih0aGlzLmFtYmllbnRUaW1lICogMS44ICsgcC5waGFzZSkgKiAxNCkgKiBkdDtcbiAgICAgIHAuZ2Z4LnkgKz0gcC52eSAqIGR0O1xuICAgICAgaWYgKHAuZ2Z4LnggPiB3ICsgMTIpIHAuZ2Z4LnggPSAtMTI7XG4gICAgICBpZiAocC5nZngueSA+IGggKyAxMikge1xuICAgICAgICBwLmdmeC55ID0gLTEyO1xuICAgICAgICBwLmdmeC54ID0gUGhhc2VyLk1hdGguQmV0d2VlbigwLCB3KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBGZXN0aXZhbCBsYW50ZXJuIHN1YnRsZSB3YXJtIHB1bHNlXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmxhbnRlcm5HbG93cy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgZyA9IHRoaXMubGFudGVybkdsb3dzW2ldO1xuICAgICAgaWYgKGcudmlzaWJsZSkge1xuICAgICAgICBnLnNldEFscGhhKDAuMzUgKyAwLjI1ICogTWF0aC5zaW4odGhpcy5hbWJpZW50VGltZSAqIDMuNCArIGkgKiAxLjEpKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBUeXBob29uIGRyaXZpbmcgcmFpbiBzdHJlYWtzXG4gICAgaWYgKHRoaXMuY3VycmVudFN0YXRlPy50eXBob29uQWN0aXZlKSB7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMucmFpbkxpbmVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHIgPSB0aGlzLnJhaW5MaW5lc1tpXTtcbiAgICAgICAgci5nZngueCAtPSByLnNwZWVkICogMC40MiAqIGR0O1xuICAgICAgICByLmdmeC55ICs9IHIuc3BlZWQgKiBkdDtcbiAgICAgICAgaWYgKHIuZ2Z4LnkgPiBoICsgNDAgfHwgci5nZngueCA8IC00MCkge1xuICAgICAgICAgIHIuZ2Z4LnggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKC00MCwgdyArIDE2MCk7XG4gICAgICAgICAgci5nZngueSA9IC0zMDtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IERvbWFpbkV2ZW50LCBEb21haW5TdGF0ZSB9IGZyb20gJy4uL3R5cGVzJztcblxuZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGgucm91bmQodikpKTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBHbG9zc2FyeUVudHJ5IHtcbiAgdGVybTogc3RyaW5nO1xuICBkZWZpbml0aW9uOiBzdHJpbmc7XG59XG5cbmV4cG9ydCBjb25zdCBUT0tVR0FXQV9HTE9TU0FSWTogR2xvc3NhcnlFbnRyeVtdID0gW1xuICB7XG4gICAgdGVybTogJ0tva3UgKFx1NzdGMyknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnVGhlIHRyYWRpdGlvbmFsIEphcGFuZXNlIG1lYXN1cmUgb2YgcmljZSB2b2x1bWVcdTIwMTRyb3VnaGx5IDE4MCBsaXRlcnNcdTIwMTRjb25zaWRlcmVkIGVub3VnaCB0byBmZWVkIG9uZSBwZXJzb24gZm9yIGEgeWVhci4gVG9rdWdhd2EgZG9tYWlucyB3ZXJlIHRheGVkIGFuZCByYW5rZWQgYnkgdGhlaXIgYW5udWFsIGtva3Ugb3V0cHV0LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnU2Fua2luLUtvdGFpIChcdTUzQzJcdTUyRTRcdTRFQTRcdTRFRTMpJyxcbiAgICBkZWZpbml0aW9uOlxuICAgICAgJ1RoZSBTaG9ndW5hdGVcdTIwMTlzIFwiYWx0ZXJuYXRlIGF0dGVuZGFuY2VcIiBzeXN0ZW0gcmVxdWlyaW5nIGRhaW15byBsb3JkcyB0byB0cmF2ZWwgaW4gY29zdGx5IHByb2Nlc3Npb25zIHRvIEVkbyBldmVyeSBvdGhlciB5ZWFyIHdoaWxlIGxlYXZpbmcgdGhlaXIgZmFtaWxpZXMgaW4gRWRvIGFzIHBvbGl0aWNhbCBndWFyYW50ZWVzIG9mIGxveWFsdHkuJyxcbiAgfSxcbiAge1xuICAgIHRlcm06ICdKb2thbWFjaGkgKFx1NTdDRVx1NEUwQlx1NzUzQSknLFxuICAgIGRlZmluaXRpb246XG4gICAgICAnQSBjYXN0bGUtdG93biBidWlsdCBhcm91bmQgYSBkYWlteW9cdTIwMTlzIGZvcnRyZXNzLiBBcnRpc2FucyBhbmQgbWVyY2hhbnRzIGdhdGhlcmVkIGhlcmUgdG8gc3VwcGx5IHNhbXVyYWkgaG91c2Vob2xkcywgdHVybmluZyBzbGVlcHkgZG9tYWlucyBpbnRvIHRocml2aW5nIGh1YnMgb2YgY3JhZnQgYW5kIHRyYWRlLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnU2FtdXJhaSBTdGlwZW5kcyAoXHU0RkY4XHU3OTg0KScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdEdXJpbmcgdGhlIFRva3VnYXdhIFBlYWNlLCBzYW11cmFpIHNlcnZlZCBhcyBzYWxhcmllZCBhZG1pbmlzdHJhdG9ycyByYXRoZXIgdGhhbiBiYXR0bGVmaWVsZCB3YXJyaW9ycywgcGFpZCBhbm51YWwgcmljZSBzdGlwZW5kcyBmcm9tIHRoZSBkb21haW4gZ3JhbmFyaWVzLicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnTWVyY2hhbnQgRGVidCAmIEZ1ZGFzYXNoaScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdCZWNhdXNlIHNhbXVyYWkgc3RpcGVuZHMgYW5kIEVkbyBwcm9jZXNzaW9ucyByZXF1aXJlZCBzaWx2ZXIgY29pbiwgZG9tYWlucyByZWxpZWQgb24gT3Nha2EgYW5kIEVkbyByaWNlIGJyb2tlcnMgKGZ1ZGFzYXNoaSkuIE92ZXJzcGVuZGluZyB0cmFwcGVkIG1hbnkgZG9tYWlucyBpbiBjb21wb3VuZGluZyBtZXJjaGFudCBkZWJ0LicsXG4gIH0sXG4gIHtcbiAgICB0ZXJtOiAnU29yb2JhbiAoXHU3Qjk3XHU3NkU0KScsXG4gICAgZGVmaW5pdGlvbjpcbiAgICAgICdUaGUgSmFwYW5lc2Ugd29vZGVuIGJlYWQgYWJhY3VzIHVzZWQgYnkgZG9tYWluIHN0ZXdhcmRzIGFuZCBjYXN0bGUtdG93biBtZXJjaGFudHMgdG8gdGFsbHkgaGFydmVzdHMsIGNhbmFsIHJlcGFpcnMsIGFuZCB0YXggbGVkZ2Vycy4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGJ1aWxkRG9tYWluRXZlbnRzKCk6IERvbWFpbkV2ZW50W10ge1xuICByZXR1cm4gW1xuICAgIHtcbiAgICAgIGlkOiAnYXV0dW1uX3R5cGhvb24nLFxuICAgICAgdGl0bGU6ICdGaWVyY2UgQXV0dW1uIFR5cGhvb24nLFxuICAgICAgdGFnOiAnVHlwaG9vbiBXYXJuaW5nJyxcbiAgICAgIGlzVHlwaG9vbjogdHJ1ZSxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnR2FsZSB3aW5kcyBhbmQgdG9ycmVudGlhbCByYWluIHN3ZWVwIGFjcm9zcyB0aGUgdmFsbGV5LCBvdmVyZmxvd2luZyB0aGUgaW5kaWdvIHJpdmVyIGFuZCB0aHJlYXRlbmluZyB0aGUgZWFydGhlbiBkaWtlcyBvZiB5b3VyIHRlcnJhY2VkIHJpY2UgcGFkZGllcy4nLFxuICAgICAgaGlzdG9yeU5vdGU6XG4gICAgICAgICc8c3Ryb25nPkhpc3RvcmljYWwgTm90ZTo8L3N0cm9uZz4gTGF0ZS1zdW1tZXIgdHlwaG9vbnMgZnJlcXVlbnRseSBydWluZWQgVG9rdWdhd2EgcmljZSBoYXJ2ZXN0cy4gRG9tYWlucyB3aXRoIHN0cm9uZyByaXZlciBlbWJhbmttZW50cyBhbmQgcmVzZXJ2ZSBncmFuYXJpZXMgYXZvaWRlZCBmYW1pbmUgYW5kIHBlYXNhbnQgdXByaXNpbmdzLicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2VtZXJnZW5jeV9kaWtlcycsXG4gICAgICAgICAgbGFiZWw6ICdNb2JpbGl6ZSBFbWVyZ2VuY3kgRGlrZSBSZXBhaXIgKFx1MjIxMjEyMCBrb2t1KScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJ1Byb3RlY3RzIHRlcnJhY2VkIHBhZGRpZXMgKFx1MjIxMjglIHBhZGR5IGhlYWx0aCBpbnN0ZWFkIG9mIFx1MjIxMjI0JSksICs2IFBlYXNhbnQgTW9yYWxlLicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgaWYgKHMua29rdVJlc2VydmUgPj0gMTIwKSB7XG4gICAgICAgICAgICAgIHMua29rdVJlc2VydmUgLT0gMTIwO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgY29uc3Qgc2hvcnRmYWxsID0gMTIwIC0gcy5rb2t1UmVzZXJ2ZTtcbiAgICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSA9IDA7XG4gICAgICAgICAgICAgIHMubWVyY2hhbnREZWJ0ICs9IHNob3J0ZmFsbDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHMucGFkZHlIZWFsdGggPSBjbGFtcChzLnBhZGR5SGVhbHRoIC0gOCwgMTUsIDEwMCk7XG4gICAgICAgICAgICBzLnBlYXNhbnRNb3JhbGUgPSBjbGFtcChzLnBlYXNhbnRNb3JhbGUgKyA2LCAwLCAxMDApO1xuICAgICAgICAgICAgcmV0dXJuICdXb3JrZXJzIHJlaW5mb3JjZWQgdGhlIGRpa2VzIGJlZm9yZSB0aGUgc3Rvcm0gY3Jlc3RlZCEnO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3dlYXRoZXJfc3Rvcm0nLFxuICAgICAgICAgIGxhYmVsOiAnU2hlbHRlciBHcmFuYXJpZXMgJiBFbmR1cmUgdGhlIFN0b3JtICgwIGtva3UpJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnU2F2ZXMgcmljZSByZXNlcnZlLCBidXQgZmxvb2RzIGRhbWFnZSBwYWRkaWVzIChcdTIyMTIyNCUgcGFkZHkgaGVhbHRoLCBcdTIyMTI2IE1vcmFsZSkuJyxcbiAgICAgICAgICBhcHBseTogKHM6IERvbWFpblN0YXRlKSA9PiB7XG4gICAgICAgICAgICBzLnBhZGR5SGVhbHRoID0gY2xhbXAocy5wYWRkeUhlYWx0aCAtIDI0LCAxNSwgMTAwKTtcbiAgICAgICAgICAgIHMucGVhc2FudE1vcmFsZSA9IGNsYW1wKHMucGVhc2FudE1vcmFsZSAtIDYsIDAsIDEwMCk7XG4gICAgICAgICAgICByZXR1cm4gJ0Zsb29kd2F0ZXJzIGJyZWFjaGVkIHRoZSBsb3dlciB0ZXJyYWNlcy4gRXh0cmEgaXJyaWdhdGlvbiBmdW5kcyB3aWxsIGJlIG5lZWRlZC4nO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdhcnRpc2FuX3NpbGtfYm9vbScsXG4gICAgICB0aXRsZTogJ0pva2FtYWNoaSBBcnRpc2FuIEd1aWxkIEJvb20nLFxuICAgICAgdGFnOiAnQ2FzdGxlLVRvd24gQ29tbWVyY2UnLFxuICAgICAgaXNGZXN0aXZhbDogdHJ1ZSxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnTWFzdGVyIGluZGlnbyBkeWVycyBhbmQgbGFjcXVlcndhcmUgYXJ0aXNhbnMgc2VlayBhIGNoYXJ0ZXIgdG8gb3BlbiBuZXcgd29ya3Nob3BzIGFsb25nIHRoZSByaXZlcmZyb250IG1hcmtldCBzdHJlZXQuJyxcbiAgICAgIGhpc3RvcnlOb3RlOlxuICAgICAgICAnPHN0cm9uZz5IaXN0b3JpY2FsIE5vdGU6PC9zdHJvbmc+IFVuZGVyIHRoZSBUb2t1Z2F3YSBQZWFjZSwgY2FzdGxlLXRvd25zIChqb2thbWFjaGkpIGZsb3VyaXNoZWQgYXMgc3BlY2lhbHR5IGNyYWZ0c1x1MjAxNHBvdHRlcnksIHNpbGssIGxhY3F1ZXIsIGFuZCBzYWtlXHUyMDE0Z2VuZXJhdGVkIHZpdGFsIHNpbHZlciB0YXggcmV2ZW51ZS4nLFxuICAgICAgY2hvaWNlczogW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdncmFudF9jaGFydGVyJyxcbiAgICAgICAgICBsYWJlbDogJ0dyYW50IFRheC1MaWdodCBHdWlsZCBDaGFydGVyIChcdTIyMTI2MCBrb2t1KScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJysxNCBUb3duIENvbW1lcmNlLCArMTAwIGtva3UgY29tbWVyY2UgYm9udXMgbmV4dCB5ZWFyLCArNSBQZWFzYW50IE1vcmFsZS4nLFxuICAgICAgICAgIGFwcGx5OiAoczogRG9tYWluU3RhdGUpID0+IHtcbiAgICAgICAgICAgIGlmIChzLmtva3VSZXNlcnZlID49IDYwKSB7XG4gICAgICAgICAgICAgIHMua29rdVJlc2VydmUgLT0gNjA7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBzLm1lcmNoYW50RGVidCArPSA2MCAtIHMua29rdVJlc2VydmU7XG4gICAgICAgICAgICAgIHMua29rdVJlc2VydmUgPSAwO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcy5jb21tZXJjZUxldmVsID0gY2xhbXAocy5jb21tZXJjZUxldmVsICsgMTQsIDAsIDEwMCk7XG4gICAgICAgICAgICBzLnBlYXNhbnRNb3JhbGUgPSBjbGFtcChzLnBlYXNhbnRNb3JhbGUgKyA1LCAwLCAxMDApO1xuICAgICAgICAgICAgcmV0dXJuICdOZXcgaW5kaWdvLWR5ZXIgc3RvcmVmcm9udHMgbGluZSB0aGUgam9rYW1hY2hpIHJpdmVyZnJvbnQhJztcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdsZXZ5X2xpY2Vuc2UnLFxuICAgICAgICAgIGxhYmVsOiAnTGV2eSBJbW1lZGlhdGUgTWVyY2hhbnQgTGljZW5zZSBGZWUgKCsxMTAga29rdSknLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICcrMTEwIGtva3Ugbm93LCArNCBUb3duIENvbW1lcmNlLCBcdTIyMTI0IFBlYXNhbnQgTW9yYWxlLicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSArPSAxMTA7XG4gICAgICAgICAgICBzLmNvbW1lcmNlTGV2ZWwgPSBjbGFtcChzLmNvbW1lcmNlTGV2ZWwgKyA0LCAwLCAxMDApO1xuICAgICAgICAgICAgcy5wZWFzYW50TW9yYWxlID0gY2xhbXAocy5wZWFzYW50TW9yYWxlIC0gNCwgMCwgMTAwKTtcbiAgICAgICAgICAgIHJldHVybiAnTWVyY2hhbnQgZmVlcyBzd2VsbCB0aGUgZ3JhbmFyeSB0cmVhc3VyeSBpbW1lZGlhdGVseS4nO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdzaG9ndW5hdGVfaW5zcGVjdG9yJyxcbiAgICAgIHRpdGxlOiAnU2hvZ3VuYXRlIEluc3BlY3RvciBBcnJpdmVzJyxcbiAgICAgIHRhZzogJ0VkbyBNYW5kYXRlJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnQW4gb2ZmaWNpYWwgaW5zcGVjdG9yIChqdW5rZW5zaGkpIGZyb20gRWRvIHJpZGVzIHRocm91Z2ggdGhlIGhpZ2h3YXkgYmFycmllciBnYXRlIHRvIHJldmlldyB5b3VyIGRvbWFpbiByb2FkcywgY2FzdGxlIHdhbGxzLCBhbmQgdGF4IGxlZGdlcnMuJyxcbiAgICAgIGhpc3RvcnlOb3RlOlxuICAgICAgICAnPHN0cm9uZz5IaXN0b3JpY2FsIE5vdGU6PC9zdHJvbmc+IFRoZSBUb2t1Z2F3YSBTaG9ndW5hdGUgZGlzcGF0Y2hlZCB0cmF2ZWxpbmcgaW5zcGVjdG9ycyB0byBtb25pdG9yIGV2ZXJ5IGRhaW15b1x1MjAxOXMgbG95YWx0eSwgY2FzdGxlIHVwa2VlcCwgYW5kIGdvdmVybmFuY2UuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbGF2aXNoX2JhbnF1ZXQnLFxuICAgICAgICAgIGxhYmVsOiAnSG9zdCBGb3JtYWwgVGVhICYgQ2FzdGxlIEluc3BlY3Rpb24gKFx1MjIxMjkwIGtva3UpJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnKzEyIFNob2d1bmF0ZSBGYXZvciwgKzQgU2FtdXJhaSBMb3lhbHR5LicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgaWYgKHMua29rdVJlc2VydmUgPj0gOTApIHtcbiAgICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSAtPSA5MDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHMubWVyY2hhbnREZWJ0ICs9IDkwIC0gcy5rb2t1UmVzZXJ2ZTtcbiAgICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSA9IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBzLnNob2d1bmF0ZUZhdm9yID0gY2xhbXAocy5zaG9ndW5hdGVGYXZvciArIDEyLCAwLCAxMDApO1xuICAgICAgICAgICAgcy5zYW11cmFpTG95YWx0eSA9IGNsYW1wKHMuc2FtdXJhaUxveWFsdHkgKyA0LCAwLCAxMDApO1xuICAgICAgICAgICAgcmV0dXJuICdUaGUgRWRvIGluc3BlY3RvciBwcmFpc2VzIHlvdXIgb3JkZXJseSBjYXN0bGUgYW5kIGxlZGdlciEnO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ21vZGVzdF9yZXZpZXcnLFxuICAgICAgICAgIGxhYmVsOiAnUHJlc2VudCBGcnVnYWxpdHkgJiBIb25lc3QgTGVkZ2VycyAoMCBrb2t1KScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJ05vIGNvc3Q7ICs0IFNob2d1bmF0ZSBGYXZvciBpZiBkZWJ0IGlzIHVuZGVyIDIwMCwgZWxzZSBcdTIyMTI2IEZhdm9yLicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgaWYgKHMubWVyY2hhbnREZWJ0IDwgMjAwKSB7XG4gICAgICAgICAgICAgIHMuc2hvZ3VuYXRlRmF2b3IgPSBjbGFtcChzLnNob2d1bmF0ZUZhdm9yICsgNCwgMCwgMTAwKTtcbiAgICAgICAgICAgICAgcmV0dXJuICdUaGUgaW5zcGVjdG9yIGNvbW1lbmRzIHlvdXIgZnJ1Z2FsLCBkZWJ0LWZyZWUgc3Rld2FyZHNoaXAuJztcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHMuc2hvZ3VuYXRlRmF2b3IgPSBjbGFtcChzLnNob2d1bmF0ZUZhdm9yIC0gNiwgMCwgMTAwKTtcbiAgICAgICAgICAgICAgcmV0dXJuICdUaGUgaW5zcGVjdG9yIGZyb3ducyB1cG9uIHlvdXIgbW91bnRpbmcgbWVyY2hhbnQgZGVidHMuJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAncGVhc2FudF9wZXRpdGlvbicsXG4gICAgICB0aXRsZTogJ1ZpbGxhZ2UgSGVhZG1lbiBUYXggUGV0aXRpb24nLFxuICAgICAgdGFnOiAnUnVyYWwgVW5yZXN0JyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnRWxkZXJzIGZyb20gdGhlIHVwcGVyIHRlcnJhY2VkIHZpbGxhZ2VzIGdhdGhlciBwZWFjZWZ1bGx5IGF0IHRoZSByaXZlciBicmlkZ2UsIHJlcXVlc3RpbmcgYSBtb2Rlc3QgcmljZSByZWJhdGUgYWZ0ZXIgYSB0YXhpbmcgcGxhbnRpbmcgc2Vhc29uLicsXG4gICAgICBoaXN0b3J5Tm90ZTpcbiAgICAgICAgJzxzdHJvbmc+SGlzdG9yaWNhbCBOb3RlOjwvc3Ryb25nPiBQZWFzYW50cyBmb3JtZWQgdGhlIGJhY2tib25lIG9mIFRva3VnYXdhIHJpY2UgcHJvZHVjdGlvbi4gSWdub3JpbmcgdmlsbGFnZSBwZXRpdGlvbnMgcmlza2VkIGh5YWt1c2hvIGlra2kgKHBlYXNhbnQgdXByaXNpbmdzKSwgd2hpY2ggYWxzbyBkYW1hZ2VkIGEgbG9yZFx1MjAxOXMgc3RhbmRpbmcgaW4gRWRvLicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2dyYW50X3JlYmF0ZScsXG4gICAgICAgICAgbGFiZWw6ICdHcmFudCBHcmFuYXJ5IFJpY2UgUmViYXRlIChcdTIyMTI4MCBrb2t1KScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJysxMiBQZWFzYW50IE1vcmFsZSwgKzUlIFBhZGR5IEhlYWx0aCBhcyBmYXJtZXJzIHRlbmQgdGVycmFjZXMgZWFnZXJseS4nLFxuICAgICAgICAgIGFwcGx5OiAoczogRG9tYWluU3RhdGUpID0+IHtcbiAgICAgICAgICAgIGlmIChzLmtva3VSZXNlcnZlID49IDgwKSB7XG4gICAgICAgICAgICAgIHMua29rdVJlc2VydmUgLT0gODA7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBzLm1lcmNoYW50RGVidCArPSA4MCAtIHMua29rdVJlc2VydmU7XG4gICAgICAgICAgICAgIHMua29rdVJlc2VydmUgPSAwO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcy5wZWFzYW50TW9yYWxlID0gY2xhbXAocy5wZWFzYW50TW9yYWxlICsgMTIsIDAsIDEwMCk7XG4gICAgICAgICAgICBzLnBhZGR5SGVhbHRoID0gY2xhbXAocy5wYWRkeUhlYWx0aCArIDUsIDAsIDEwMCk7XG4gICAgICAgICAgICByZXR1cm4gJ0dyYXRlZnVsIHZpbGxhZ2VycyByZXR1cm4gdG8gc3RyZW5ndGhlbiB0aGUgdXBwZXIgcmljZSB0ZXJyYWNlcy4nO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3JlZnVzZV9wZXRpdGlvbicsXG4gICAgICAgICAgbGFiZWw6ICdVcGhvbGQgRnVsbCBSaWNlIFRheCBDb2xsZWN0aW9uICgrNTAga29rdSknLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICcrNTAga29rdSBub3csIFx1MjIxMjEyIFBlYXNhbnQgTW9yYWxlLCArNCBTYW11cmFpIExveWFsdHkuJyxcbiAgICAgICAgICBhcHBseTogKHM6IERvbWFpblN0YXRlKSA9PiB7XG4gICAgICAgICAgICBzLmtva3VSZXNlcnZlICs9IDUwO1xuICAgICAgICAgICAgcy5wZWFzYW50TW9yYWxlID0gY2xhbXAocy5wZWFzYW50TW9yYWxlIC0gMTIsIDAsIDEwMCk7XG4gICAgICAgICAgICBzLnNhbXVyYWlMb3lhbHR5ID0gY2xhbXAocy5zYW11cmFpTG95YWx0eSArIDQsIDAsIDEwMCk7XG4gICAgICAgICAgICByZXR1cm4gJ0Z1bGwgcXVvdGFzIGFyZSBjb2xsZWN0ZWQsIGJ1dCBtdXJtdXJzIG9mIGRpc2NvbnRlbnQgc3ByZWFkLic7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2F1dHVtbl9mZXN0aXZhbCcsXG4gICAgICB0aXRsZTogJ0hhcnZlc3QgTGFudGVybiBGZXN0aXZhbCcsXG4gICAgICB0YWc6ICdTZWFzb25hbCBGZXN0aXZhbCcsXG4gICAgICBpc0Zlc3RpdmFsOiB0cnVlLFxuICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICdUb3duIG1lcmNoYW50cyBhbmQgdmlsbGFnZSBzaHJpbmVzIHByb3Bvc2UgYW4gYXV0dW1uIGxhbnRlcm4gZmVzdGl2YWwgYWxvbmcgdGhlIHJpdmVyZnJvbnQgdG8gY2VsZWJyYXRlIHRoZSBUb2t1Z2F3YSBwZWFjZSBhbmQgZHJhdyB0cmF2ZWxlcnMgZnJvbSB0aGUgRWRvIHJvYWQuJyxcbiAgICAgIGhpc3RvcnlOb3RlOlxuICAgICAgICAnPHN0cm9uZz5IaXN0b3JpY2FsIE5vdGU6PC9zdHJvbmc+IFNlYXNvbmFsIG1hdHN1cmkgZmVzdGl2YWxzIHVuaWZpZWQgc2FtdXJhaSwgYXJ0aXNhbnMsIGFuZCBmYXJtZXJzIHdoaWxlIGJvb3N0aW5nIGlubiBhbmQgbWFya2V0IHRyYWRlIGFsb25nIHRoZSBoaWdod2F5LicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3Nwb25zb3JfZmVzdGl2YWwnLFxuICAgICAgICAgIGxhYmVsOiAnU3BvbnNvciBHcmFuZCBSaXZlciBMYW50ZXJucyAoXHUyMjEyNzAga29rdSknLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICcrMTAgUGVhc2FudCBNb3JhbGUsICs4IFRvd24gQ29tbWVyY2UsICs1IFNhbXVyYWkgTG95YWx0eS4nLFxuICAgICAgICAgIGFwcGx5OiAoczogRG9tYWluU3RhdGUpID0+IHtcbiAgICAgICAgICAgIGlmIChzLmtva3VSZXNlcnZlID49IDcwKSB7XG4gICAgICAgICAgICAgIHMua29rdVJlc2VydmUgLT0gNzA7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICBzLm1lcmNoYW50RGVidCArPSA3MCAtIHMua29rdVJlc2VydmU7XG4gICAgICAgICAgICAgIHMua29rdVJlc2VydmUgPSAwO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcy5wZWFzYW50TW9yYWxlID0gY2xhbXAocy5wZWFzYW50TW9yYWxlICsgMTAsIDAsIDEwMCk7XG4gICAgICAgICAgICBzLmNvbW1lcmNlTGV2ZWwgPSBjbGFtcChzLmNvbW1lcmNlTGV2ZWwgKyA4LCAwLCAxMDApO1xuICAgICAgICAgICAgcy5zYW11cmFpTG95YWx0eSA9IGNsYW1wKHMuc2FtdXJhaUxveWFsdHkgKyA1LCAwLCAxMDApO1xuICAgICAgICAgICAgcmV0dXJuICdWZXJtaWxpb24gbGFudGVybnMgaWxsdW1pbmF0ZSB0aGUgcml2ZXJmcm9udCBpbiBqb3lmdWwgY2VsZWJyYXRpb24hJztcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdxdWlldF9vYnNlcnZhbmNlJyxcbiAgICAgICAgICBsYWJlbDogJ0hvbGQgTW9kZXN0IFNocmluZSBPYnNlcnZhbmNlICgwIGtva3UpJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnU2F2ZXMgcmljZSByZXNlcnZlOyArMyBQZWFzYW50IE1vcmFsZS4nLFxuICAgICAgICAgIGFwcGx5OiAoczogRG9tYWluU3RhdGUpID0+IHtcbiAgICAgICAgICAgIHMucGVhc2FudE1vcmFsZSA9IGNsYW1wKHMucGVhc2FudE1vcmFsZSArIDMsIDAsIDEwMCk7XG4gICAgICAgICAgICByZXR1cm4gJ0EgcXVpZXQsIGRpZ25pZmllZCBoYXJ2ZXN0IHByYXllciBrZWVwcyB0aGUgbGVkZ2VyIHN0ZWFkeS4nO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdvc2FrYV9yaWNlX3N1cmdlJyxcbiAgICAgIHRpdGxlOiAnT3Nha2EgUmljZSBFeGNoYW5nZSBTdXJnZScsXG4gICAgICB0YWc6ICdNZXJjaGFudCBNYXJrZXQnLFxuICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICdSaWNlIHByaWNlcyBhdCB0aGUgT3Nha2EgRG9qaW1hIEV4Y2hhbmdlIGhhdmUgc3Bpa2VkISBCcm9rZXJzIG9mZmVyIGdlbmVyb3VzIHNpbHZlciBjb2luIGZvciBzdXJwbHVzIGRvbWFpbiByaWNlXHUyMDE0b3IgZmF2b3JhYmxlIHRlcm1zIHRvIGNsZWFyIGV4aXN0aW5nIGRlYnQuJyxcbiAgICAgIGhpc3RvcnlOb3RlOlxuICAgICAgICAnPHN0cm9uZz5IaXN0b3JpY2FsIE5vdGU6PC9zdHJvbmc+IE9zYWthXHUyMDE5cyBEb2ppbWEgUmljZSBFeGNoYW5nZSBiZWNhbWUgb25lIG9mIHRoZSB3b3JsZFx1MjAxOXMgZWFybGllc3QgZnV0dXJlcyBtYXJrZXRzLCB3aGVyZSBkb21haW5zIGNvbnZlcnRlZCByaWNlIHRheGVzIGludG8gc2lsdmVyIGN1cnJlbmN5LicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3NlbGxfc3VycGx1cycsXG4gICAgICAgICAgbGFiZWw6ICdFeHBvcnQgUmljZSB0byBPc2FrYSBFeGNoYW5nZSAoKzE0MCBrb2t1IHZhbHVlKScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJysxNDAga29rdSB0cmVhc3VyeSB2YWx1ZSwgKzUgVG93biBDb21tZXJjZSwgXHUyMjEyNCBQZWFzYW50IE1vcmFsZS4nLFxuICAgICAgICAgIGFwcGx5OiAoczogRG9tYWluU3RhdGUpID0+IHtcbiAgICAgICAgICAgIHMua29rdVJlc2VydmUgKz0gMTQwO1xuICAgICAgICAgICAgcy5jb21tZXJjZUxldmVsID0gY2xhbXAocy5jb21tZXJjZUxldmVsICsgNSwgMCwgMTAwKTtcbiAgICAgICAgICAgIHMucGVhc2FudE1vcmFsZSA9IGNsYW1wKHMucGVhc2FudE1vcmFsZSAtIDQsIDAsIDEwMCk7XG4gICAgICAgICAgICByZXR1cm4gJ09zYWthIGJyb2tlcnMgcGF5IHRvcCBzaWx2ZXIgZm9yIHlvdXIgZG9tYWluXHUyMDE5cyBwcmltZSBoYXJ2ZXN0ISc7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAncmVuZWdvdGlhdGVfZGVidCcsXG4gICAgICAgICAgbGFiZWw6ICdSZW5lZ290aWF0ZSBNZXJjaGFudCBEZWJ0IFRlcm1zJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnQ2FuY2VscyB1cCB0byAxODAga29rdSBvZiBNZXJjaGFudCBEZWJ0IChvciArNjAga29rdSBpZiBkZWJ0LWZyZWUpLicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgaWYgKHMubWVyY2hhbnREZWJ0ID4gMCkge1xuICAgICAgICAgICAgICBjb25zdCBjbGVhcmVkID0gTWF0aC5taW4oMTgwLCBzLm1lcmNoYW50RGVidCk7XG4gICAgICAgICAgICAgIHMubWVyY2hhbnREZWJ0IC09IGNsZWFyZWQ7XG4gICAgICAgICAgICAgIHJldHVybiBgQ2xldmVyIG5lZ290aWF0aW9uIGVyYXNlZCAke2NsZWFyZWR9IGtva3Ugb2YgbWVyY2hhbnQgZGVidCFgO1xuICAgICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSArPSA2MDtcbiAgICAgICAgICAgICAgcmV0dXJuICdXaXRoIGNsZWFuIGJvb2tzLCBicm9rZXJzIHBheSBhIDYwIGtva3UgdHJhZGUgZGl2aWRlbmQhJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnc3VtbWVyX2Ryb3VnaHQnLFxuICAgICAgdGl0bGU6ICdEcnkgU3VtbWVyIFdpbmRzJyxcbiAgICAgIHRhZzogJ1dlYXRoZXIgSGF6YXJkJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnVW51c3VhbGx5IHNwYXJzZSBzdW1tZXIgcmFpbnMgbG93ZXIgdGhlIHZhbGxleSByaXZlci4gVXBwZXIgcmljZSB0ZXJyYWNlcyByaXNrIGNyYWNraW5nIHVubGVzcyBzbHVpY2UgZ2F0ZXMgYXJlIGNhcmVmdWxseSBtYW5hZ2VkLicsXG4gICAgICBoaXN0b3J5Tm90ZTpcbiAgICAgICAgJzxzdHJvbmc+SGlzdG9yaWNhbCBOb3RlOjwvc3Ryb25nPiBUb2t1Z2F3YSBkb21haW5zIGludmVzdGVkIGhlYXZpbHkgaW4gbW91bnRhaW4gcmVzZXJ2b2lycyBhbmQgdGVycmFjZWQgc2x1aWNlIGNhbmFscyB0byBkb3VibGUgSmFwYW5cdTIwMTlzIGN1bHRpdmF0ZWQgcmljZSBhY3JlYWdlIG92ZXIgdHdvIGNlbnR1cmllcy4nLFxuICAgICAgY2hvaWNlczogW1xuICAgICAgICB7XG4gICAgICAgICAgaWQ6ICdkcmVkZ2VfY2FuYWxzJyxcbiAgICAgICAgICBsYWJlbDogJ0RyZWRnZSBNb3VudGFpbiBTbHVpY2VzIChcdTIyMTI4MCBrb2t1KScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJys2JSBQYWRkeSBIZWFsdGgsIHByZXZlbnRzIGRyb3VnaHQgZGFtYWdlLicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgaWYgKHMua29rdVJlc2VydmUgPj0gODApIHtcbiAgICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSAtPSA4MDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHMubWVyY2hhbnREZWJ0ICs9IDgwIC0gcy5rb2t1UmVzZXJ2ZTtcbiAgICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSA9IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBzLnBhZGR5SGVhbHRoID0gY2xhbXAocy5wYWRkeUhlYWx0aCArIDYsIDAsIDEwMCk7XG4gICAgICAgICAgICByZXR1cm4gJ01vdW50YWluIHNwcmluZyB3YXRlciBmbG93cyBjbGVhbmx5IHRocm91Z2ggdGhlIHVwcGVyIHRlcnJhY2VzLic7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAncmF0aW9uX3dhdGVyJyxcbiAgICAgICAgICBsYWJlbDogJ1JhdGlvbiBXYXRlciBTdHJpY3RseSAoMCBrb2t1KScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJ1x1MjIxMjEwJSBQYWRkeSBIZWFsdGgsIFx1MjIxMjQgUGVhc2FudCBNb3JhbGUsIHByZXNlcnZlcyBncmFuYXJ5LicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgcy5wYWRkeUhlYWx0aCA9IGNsYW1wKHMucGFkZHlIZWFsdGggLSAxMCwgMTUsIDEwMCk7XG4gICAgICAgICAgICBzLnBlYXNhbnRNb3JhbGUgPSBjbGFtcChzLnBlYXNhbnRNb3JhbGUgLSA0LCAwLCAxMDApO1xuICAgICAgICAgICAgcmV0dXJuICdXYXRlciByYXRpb25pbmcgc2F2ZWQgdGhlIGNvcmUgY3JvcCwgdGhvdWdoIHVwcGVyIHBsb3RzIHBhcmNoZWQuJztcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnc2FtdXJhaV9hY2FkZW15JyxcbiAgICAgIHRpdGxlOiAnQ2FzdGxlIFJldGFpbmVyIEFjYWRlbXknLFxuICAgICAgdGFnOiAnU2FtdXJhaSBRdWFydGVycycsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ1NlbmlvciByZXRhaW5lcnMgcHJvcG9zZSBleHBhbmRpbmcgdGhlIGNhc3RsZSBzY2hvb2wgdG8gdHJhaW4geW91bmdlciBzYW11cmFpIGluIGNhbGxpZ3JhcGh5LCBhY2NvdW50aW5nLCBhbmQgZG9tYWluIGxhdyBkdXJpbmcgcGVhY2V0aW1lLicsXG4gICAgICBoaXN0b3J5Tm90ZTpcbiAgICAgICAgJzxzdHJvbmc+SGlzdG9yaWNhbCBOb3RlOjwvc3Ryb25nPiBEdXJpbmcgMjUwIHllYXJzIG9mIFRva3VnYXdhIFBlYWNlLCBzYW11cmFpIHRyYW5zZm9ybWVkIGZyb20gd2FycmlvcnMgaW50byBlZHVjYXRlZCBidXJlYXVjcmF0cywgc2Nob2xhcnMsIGFuZCBkb21haW4gYWRtaW5pc3RyYXRvcnMuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnZnVuZF9hY2FkZW15JyxcbiAgICAgICAgICBsYWJlbDogJ0VuZG93IHRoZSBSZXRhaW5lciBTY2hvb2wgKFx1MjIxMjcwIGtva3UpJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnKzEyIFNhbXVyYWkgTG95YWx0eSwgKzYgU2hvZ3VuYXRlIEZhdm9yLicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgaWYgKHMua29rdVJlc2VydmUgPj0gNzApIHtcbiAgICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSAtPSA3MDtcbiAgICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAgIHMubWVyY2hhbnREZWJ0ICs9IDcwIC0gcy5rb2t1UmVzZXJ2ZTtcbiAgICAgICAgICAgICAgcy5rb2t1UmVzZXJ2ZSA9IDA7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBzLnNhbXVyYWlMb3lhbHR5ID0gY2xhbXAocy5zYW11cmFpTG95YWx0eSArIDEyLCAwLCAxMDApO1xuICAgICAgICAgICAgcy5zaG9ndW5hdGVGYXZvciA9IGNsYW1wKHMuc2hvZ3VuYXRlRmF2b3IgKyA2LCAwLCAxMDApO1xuICAgICAgICAgICAgcmV0dXJuICdTY2hvbGFybHkgcmV0YWluZXJzIHNoYXJwZW4gYm90aCBicnVzaCBhbmQgbGVkZ2VyIGluIHRoZSBrZWVwISc7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnZGVmZXJfYWNhZGVteScsXG4gICAgICAgICAgbGFiZWw6ICdEZWZlciBDb25zdHJ1Y3Rpb24gVW50aWwgSGFydmVzdHMgR3JvdyAoMCBrb2t1KScsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJ05vIGNvc3Q7IFx1MjIxMjMgU2FtdXJhaSBMb3lhbHR5LicsXG4gICAgICAgICAgYXBwbHk6IChzOiBEb21haW5TdGF0ZSkgPT4ge1xuICAgICAgICAgICAgcy5zYW11cmFpTG95YWx0eSA9IGNsYW1wKHMuc2FtdXJhaUxveWFsdHkgLSAzLCAwLCAxMDApO1xuICAgICAgICAgICAgcmV0dXJuICdSZXRhaW5lcnMgYWNjZXB0IHRoZSBkZWxheSwgdGhvdWdoIG1vcmFsZSBjb29scyBzbGlnaHRseS4nO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0sXG4gIF07XG59XG4iLCAiaW1wb3J0IHtcbiAgQnVkZ2V0QWxsb2NhdGlvbixcbiAgQnVkZ2V0UHJldmlldyxcbiAgRG9tYWluRXZlbnQsXG4gIERvbWFpblN0YXRlLFxuICBUdXJuUmVzb2x1dGlvbixcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgYnVpbGREb21haW5FdmVudHMgfSBmcm9tICcuLi9kYXRhL2V2ZW50cyc7XG5cbmNvbnN0IE1BWF9ERUJUX0xJTUlUID0gMjQwMDtcblxuZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGgucm91bmQodikpKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldFRvd25UaWVyKGNvbW1lcmNlTGV2ZWw6IG51bWJlcik6IG51bWJlciB7XG4gIGlmIChjb21tZXJjZUxldmVsID49IDcyKSByZXR1cm4gMztcbiAgaWYgKGNvbW1lcmNlTGV2ZWwgPj0gMzgpIHJldHVybiAyO1xuICByZXR1cm4gMTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxTdGF0ZSgpOiBEb21haW5TdGF0ZSB7XG4gIHJldHVybiB7XG4gICAgc2NyZWVuOiAndGl0bGUnLFxuICAgIHllYXI6IDEsXG4gICAgdGFyZ2V0WWVhcnM6IDEwLFxuICAgIGVuZGxlc3NNb2RlOiBmYWxzZSxcbiAgICBzZWFzb246ICdTcHJpbmcnLFxuICAgIGlzRWRvWWVhcjogZmFsc2UsIC8vIEV2ZW4geWVhcnMgKDIsIDQsIDYsIDgsIDEwKSBhcmUgZ3JhbmQgRWRvIERlcGFydHVyZSB5ZWFyc1xuXG4gICAga29rdVJlc2VydmU6IDYyMCxcbiAgICBsYXN0SGFydmVzdDogNTQwLFxuICAgIGxhc3RDb21tZXJjZUluY29tZTogODAsXG4gICAgbWVyY2hhbnREZWJ0OiAwLFxuXG4gICAgcGFkZHlIZWFsdGg6IDgyLFxuICAgIGlycmlnYXRpb25MZXZlbDogMSxcbiAgICBjb21tZXJjZUxldmVsOiAyNCxcblxuICAgIHNob2d1bmF0ZUZhdm9yOiA3NixcbiAgICBzYW11cmFpTG95YWx0eTogNzgsXG4gICAgcGVhc2FudE1vcmFsZTogNzYsXG5cbiAgICB0eXBob29uQWN0aXZlOiBmYWxzZSxcbiAgICBmZXN0aXZhbEFjdGl2ZTogZmFsc2UsXG4gICAgbGFzdEJhbm5lclRleHQ6ICdZZWFyIDEgU3ByaW5nIFx1MjAxNCBTZXQgeW91ciBmaXJzdCBhbm51YWwga29rdSBsZWRnZXIuJyxcblxuICAgIGFsbG9jYXRpb246IHtcbiAgICAgIHNhbXVyYWk6IDIwMCxcbiAgICAgIGlycmlnYXRpb246IDE2MCxcbiAgICAgIHNhbmtpbjogMTIwLFxuICAgICAgdG93bjogMTAwLFxuICAgIH0sXG5cbiAgICBhY3RpdmVFdmVudDogbnVsbCxcbiAgICBnYW1lT3ZlclJlYXNvbjogbnVsbCxcbiAgICBzY29yZTogMCxcbiAgICBoaXN0b3J5TG9nOiBbXSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNvbXB1dGVTYW11cmFpUmVxdWlyZWQoc3RhdGU6IERvbWFpblN0YXRlKTogbnVtYmVyIHtcbiAgLy8gQmFzZSBzYW11cmFpIHN0aXBlbmQgcmlzZXMgc2xpZ2h0bHkgYXMgdGhlIGRvbWFpbiBtYXR1cmVzXG4gIHJldHVybiAxODAgKyBNYXRoLmZsb29yKChzdGF0ZS55ZWFyIC0gMSkgLyAzKSAqIDIwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVNhbmtpblJlcXVpcmVkKHN0YXRlOiBEb21haW5TdGF0ZSk6IG51bWJlciB7XG4gIC8vIEFsdGVybmF0ZSBhdHRlbmRhbmNlIChzYW5raW4ta290YWkpOiBldmVuIHllYXJzIHJlcXVpcmUgYSBmdWxsIEVkbyBwcm9jZXNzaW9uIVxuICByZXR1cm4gc3RhdGUuaXNFZG9ZZWFyID8gMjIwIDogMTAwO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZUlycmlnYXRpb25NYWludGVuYW5jZShzdGF0ZTogRG9tYWluU3RhdGUpOiBudW1iZXIge1xuICByZXR1cm4gMTIwICsgKHN0YXRlLmlycmlnYXRpb25MZXZlbCAtIDEpICogMjA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlUHJvamVjdGVkSGFydmVzdChzdGF0ZTogRG9tYWluU3RhdGUpOiBudW1iZXIge1xuICBjb25zdCBiYXNlID0gNDIwICsgKHN0YXRlLmlycmlnYXRpb25MZXZlbCAtIDEpICogNzU7XG4gIGNvbnN0IGhlYWx0aEZhY3RvciA9IDAuNDUgKyAoc3RhdGUucGFkZHlIZWFsdGggLyAxMDApICogMC43O1xuICBjb25zdCBtb3JhbGVGYWN0b3IgPSAwLjg1ICsgKHN0YXRlLnBlYXNhbnRNb3JhbGUgLyAxMDApICogMC4yNTtcbiAgcmV0dXJuIE1hdGgucm91bmQoKGJhc2UgKiBoZWFsdGhGYWN0b3IgKiBtb3JhbGVGYWN0b3IpIC8gMTApICogMTA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlUHJvamVjdGVkQ29tbWVyY2Uoc3RhdGU6IERvbWFpblN0YXRlKTogbnVtYmVyIHtcbiAgY29uc3QgdGllciA9IGdldFRvd25UaWVyKHN0YXRlLmNvbW1lcmNlTGV2ZWwpO1xuICBjb25zdCB0aWVyQm9udXMgPSAodGllciAtIDEpICogNDU7XG4gIHJldHVybiBNYXRoLnJvdW5kKCg0NSArIHN0YXRlLmNvbW1lcmNlTGV2ZWwgKiAyLjEgKyB0aWVyQm9udXMpIC8gMTApICogMTA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjb21wdXRlQnVkZ2V0UHJldmlldyhzdGF0ZTogRG9tYWluU3RhdGUpOiBCdWRnZXRQcmV2aWV3IHtcbiAgY29uc3QgYWxsb2MgPSBzdGF0ZS5hbGxvY2F0aW9uO1xuICBjb25zdCB0b3RhbEFsbG9jYXRlZCA9IGFsbG9jLnNhbXVyYWkgKyBhbGxvYy5pcnJpZ2F0aW9uICsgYWxsb2Muc2Fua2luICsgYWxsb2MudG93bjtcbiAgY29uc3QgYXZhaWxhYmxlS29rdSA9IHN0YXRlLmtva3VSZXNlcnZlO1xuICBjb25zdCBuZXRCYWxhbmNlID0gYXZhaWxhYmxlS29rdSAtIHRvdGFsQWxsb2NhdGVkO1xuXG4gIHJldHVybiB7XG4gICAgYXZhaWxhYmxlS29rdSxcbiAgICB0b3RhbEFsbG9jYXRlZCxcbiAgICBuZXRCYWxhbmNlLFxuICAgIHByb2plY3RlZEhhcnZlc3Q6IGNvbXB1dGVQcm9qZWN0ZWRIYXJ2ZXN0KHN0YXRlKSxcbiAgICBwcm9qZWN0ZWRDb21tZXJjZTogY29tcHV0ZVByb2plY3RlZENvbW1lcmNlKHN0YXRlKSxcbiAgICBzYW11cmFpUmVxdWlyZWQ6IGNvbXB1dGVTYW11cmFpUmVxdWlyZWQoc3RhdGUpLFxuICAgIHNhbmtpblJlcXVpcmVkOiBjb21wdXRlU2Fua2luUmVxdWlyZWQoc3RhdGUpLFxuICAgIGlycmlnYXRpb25NYWludGVuYW5jZTogY29tcHV0ZUlycmlnYXRpb25NYWludGVuYW5jZShzdGF0ZSksXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRBbGxvY2F0aW9uVmFsdWUoXG4gIHN0YXRlOiBEb21haW5TdGF0ZSxcbiAga2V5OiBrZXlvZiBCdWRnZXRBbGxvY2F0aW9uLFxuICB2YWx1ZTogbnVtYmVyXG4pOiB2b2lkIHtcbiAgc3RhdGUuYWxsb2NhdGlvbltrZXldID0gY2xhbXAoTWF0aC5yb3VuZCh2YWx1ZSAvIDIwKSAqIDIwLCAwLCA1MDApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVwYXlNZXJjaGFudERlYnQoc3RhdGU6IERvbWFpblN0YXRlLCBhbW91bnQgPSAxMDApOiBudW1iZXIge1xuICBpZiAoc3RhdGUubWVyY2hhbnREZWJ0IDw9IDAgfHwgc3RhdGUua29rdVJlc2VydmUgPD0gMCkgcmV0dXJuIDA7XG4gIGNvbnN0IHBheWFibGUgPSBNYXRoLm1pbihhbW91bnQsIHN0YXRlLm1lcmNoYW50RGVidCwgc3RhdGUua29rdVJlc2VydmUpO1xuICBzdGF0ZS5tZXJjaGFudERlYnQgLT0gcGF5YWJsZTtcbiAgc3RhdGUua29rdVJlc2VydmUgLT0gcGF5YWJsZTtcbiAgc3RhdGUuc2hvZ3VuYXRlRmF2b3IgPSBjbGFtcChzdGF0ZS5zaG9ndW5hdGVGYXZvciArIDIsIDAsIDEwMCk7XG4gIHJlY29tcHV0ZVNjb3JlKHN0YXRlKTtcbiAgcmV0dXJuIHBheWFibGU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWNvbXB1dGVTY29yZShzdGF0ZTogRG9tYWluU3RhdGUpOiB2b2lkIHtcbiAgY29uc3QgcGlsbGFyU2NvcmUgPVxuICAgIHN0YXRlLnNob2d1bmF0ZUZhdm9yICogNiArIHN0YXRlLnNhbXVyYWlMb3lhbHR5ICogNSArIHN0YXRlLnBlYXNhbnRNb3JhbGUgKiA1O1xuICBjb25zdCBpbmZyYVNjb3JlID0gc3RhdGUucGFkZHlIZWFsdGggKiA0ICsgc3RhdGUuY29tbWVyY2VMZXZlbCAqIDcgKyBzdGF0ZS5pcnJpZ2F0aW9uTGV2ZWwgKiA5MDtcbiAgY29uc3Qgd2VhbHRoU2NvcmUgPSBNYXRoLmZsb29yKHN0YXRlLmtva3VSZXNlcnZlICogMC41KSAtIE1hdGguZmxvb3Ioc3RhdGUubWVyY2hhbnREZWJ0ICogMC44KTtcbiAgY29uc3QgeWVhckJvbnVzID0gKHN0YXRlLnllYXIgLSAxKSAqIDEyMDtcbiAgc3RhdGUuc2NvcmUgPSBNYXRoLm1heCgwLCBwaWxsYXJTY29yZSArIGluZnJhU2NvcmUgKyB3ZWFsdGhTY29yZSArIHllYXJCb251cyk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjaGVja0ZhaWx1cmVDb25kaXRpb24oc3RhdGU6IERvbWFpblN0YXRlKTogc3RyaW5nIHwgbnVsbCB7XG4gIGlmIChzdGF0ZS5zaG9ndW5hdGVGYXZvciA8PSAwKSB7XG4gICAgcmV0dXJuICdEb21haW4gQ29uZmlzY2F0aW9uIChLYWlla2kpOiBZb3VyIGZhaWx1cmUgdG8gdXBob2xkIFNob2d1bmF0ZSBleHBlY3RhdGlvbnMgYW5kIEVkbyBkdXRpZXMgbGVkIHRoZSBCYWt1ZnUgdG8gc3RyaXAgeW91ciBsb3JkIG9mIHRoaXMgZG9tYWluLic7XG4gIH1cbiAgaWYgKHN0YXRlLnBlYXNhbnRNb3JhbGUgPD0gMCkge1xuICAgIHJldHVybiAnUGVhc2FudCBVcHJpc2luZyAoSHlha3VzaG8gSWtraSk6IEV4aGF1c3RlZCBieSBoYXJzaCBsZXZpZXMgYW5kIG5lZ2xlY3RlZCB0ZXJyYWNlcywgdmlsbGFnZXJzIG1hcmNoZWQgb24gdGhlIGNhc3RsZSBnYXRlcywgZm9yY2luZyBTaG9ndW5hdGUgaW50ZXJ2ZW50aW9uLic7XG4gIH1cbiAgaWYgKHN0YXRlLnNhbXVyYWlMb3lhbHR5IDw9IDApIHtcbiAgICByZXR1cm4gJ1JldGFpbmVyIE11dGlueTogVW5wYWlkIHNhbXVyYWkgcmV0YWluZXJzIGFiYW5kb25lZCB0aGUgY2FzdGxlIGtlZXAsIHBsdW5naW5nIHRoZSBkb21haW4gaW50byBkaXNvcmRlci4nO1xuICB9XG4gIGlmIChzdGF0ZS5tZXJjaGFudERlYnQgPj0gTUFYX0RFQlRfTElNSVQpIHtcbiAgICByZXR1cm4gJ01lcmNoYW50IEJhbmtydXB0Y3k6IENvbXBvdW5kaW5nIGxvYW5zIGZyb20gT3Nha2EgcmljZSBicm9rZXJzIGV4Y2VlZGVkIDIsNDAwIGtva3UsIGZvcmNpbmcgY3JlZGl0b3JzIHRvIHNlaXplIHRoZSBkb21haW4gZ3JhbmFyaWVzLic7XG4gIH1cbiAgcmV0dXJuIG51bGw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBldmFsdWF0ZURvbWFpblJhbmsoc3RhdGU6IERvbWFpblN0YXRlKToge1xuICByYW5rOiAnUycgfCAnQScgfCAnQicgfCAnQyc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIHN1bW1hcnk6IHN0cmluZztcbn0ge1xuICByZWNvbXB1dGVTY29yZShzdGF0ZSk7XG4gIGNvbnN0IGF2Z1BpbGxhcnMgPSAoc3RhdGUuc2hvZ3VuYXRlRmF2b3IgKyBzdGF0ZS5zYW11cmFpTG95YWx0eSArIHN0YXRlLnBlYXNhbnRNb3JhbGUpIC8gMztcbiAgaWYgKGF2Z1BpbGxhcnMgPj0gNzggJiYgc3RhdGUubWVyY2hhbnREZWJ0ID09PSAwICYmIHN0YXRlLmNvbW1lcmNlTGV2ZWwgPj0gNjUpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcmFuazogJ1MnLFxuICAgICAgdGl0bGU6ICdHcmFuZCBTdGV3YXJkIG9mIHRoZSBUb2t1Z2F3YSBQZWFjZScsXG4gICAgICBzdW1tYXJ5OlxuICAgICAgICAnWW91ciB0ZXJyYWNlZCBwYWRkaWVzIG92ZXJmbG93IHdpdGggZ29sZGVuIHJpY2UsIHRoZSBqb2thbWFjaGkgc3BhcmtsZXMgd2l0aCBhcnRpc2FuIGd1aWxkcywgYW5kIHlvdXIgRWRvIHByb2Nlc3Npb25zIGRyZXcgdGhlIFNob2d1blx1MjAxOXMgcGVyc29uYWwgcHJhaXNlXHUyMDE0YWxsIHdpdGhvdXQgYSBzaW5nbGUga29rdSBvZiBkZWJ0LicsXG4gICAgfTtcbiAgfVxuICBpZiAoYXZnUGlsbGFycyA+PSA2MiAmJiBzdGF0ZS5tZXJjaGFudERlYnQgPD0gMzAwKSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHJhbms6ICdBJyxcbiAgICAgIHRpdGxlOiAnSG9ub3JlZCBEb21haW4gQWRtaW5pc3RyYXRvcicsXG4gICAgICBzdW1tYXJ5OlxuICAgICAgICAnQSBzdGVhZHkgc29yb2JhbiBoYW5kISBZb3VyIGRvbWFpbiB3ZWF0aGVyZWQgdHlwaG9vbnMsIGhvbm9yZWQgaXRzIGFsdGVybmF0ZS1hdHRlbmRhbmNlIGR1dGllcywgYW5kIGdyZXcgYSB0aHJpdmluZyBjYXN0bGUtdG93bi4nLFxuICAgIH07XG4gIH1cbiAgaWYgKGF2Z1BpbGxhcnMgPj0gNDUpIHtcbiAgICByZXR1cm4ge1xuICAgICAgcmFuazogJ0InLFxuICAgICAgdGl0bGU6ICdTdGVhZGZhc3QgU3Rld2FyZCcsXG4gICAgICBzdW1tYXJ5OlxuICAgICAgICAnWW91IGd1aWRlZCB0aGUgZG9tYWluIHNhZmVseSB0aHJvdWdoIHRlbiBkZW1hbmRpbmcgeWVhcnMsIHRob3VnaCBjYXJlZnVsIGF0dGVudGlvbiB0byBpcnJpZ2F0aW9uIGFuZCBtZXJjaGFudCBkZWJ0IHdpbGwgc3RyZW5ndGhlbiBmdXR1cmUgaGFydmVzdHMuJyxcbiAgICB9O1xuICB9XG4gIHJldHVybiB7XG4gICAgcmFuazogJ0MnLFxuICAgIHRpdGxlOiAnV2VhcnkgS2VlcGVyIG9mIHRoZSBMZWRnZXInLFxuICAgIHN1bW1hcnk6XG4gICAgICAnVGhlIGRvbWFpbiBlbmR1cmVkIGl0cyB0ZW4teWVhciB0cmlhbCwgeWV0IHVucmVzdCBhbmQgc3RyYWluZWQgZ3JhbmFyaWVzIGxlYXZlIHRoZSBuZXh0IGRlY2FkZSBwcmVjYXJpb3VzLicsXG4gIH07XG59XG5cbmZ1bmN0aW9uIHBpY2tBbm51YWxFdmVudChzdGF0ZTogRG9tYWluU3RhdGUpOiBEb21haW5FdmVudCB7XG4gIGNvbnN0IHBvb2wgPSBidWlsZERvbWFpbkV2ZW50cygpO1xuICAvLyBHdWFyYW50ZWUgYSBkcmFtYXRpYyB0eXBob29uIGFyb3VuZCBZZWFyIDMgYW5kIFllYXIgNyBzbyBwbGF5ZXJzIGV4cGVyaWVuY2Ugc3Rvcm0gcmVjb3ZlcnlcbiAgaWYgKHN0YXRlLnllYXIgPT09IDMgfHwgc3RhdGUueWVhciA9PT0gNykge1xuICAgIGNvbnN0IHR5cGhvb24gPSBwb29sLmZpbmQoKGUpID0+IGUuaWQgPT09ICdhdXR1bW5fdHlwaG9vbicpO1xuICAgIGlmICh0eXBob29uKSByZXR1cm4gdHlwaG9vbjtcbiAgfVxuICAvLyBSb3RhdGUgZGV0ZXJtaW5pc3RpY2FsbHkgd2l0aCBzbGlnaHQgdmFyaWV0eSBiYXNlZCBvbiB5ZWFyICsgZG9tYWluIHN0YXRlXG4gIGlmIChzdGF0ZS5wZWFzYW50TW9yYWxlIDwgNTUpIHtcbiAgICBjb25zdCBwZXRpdGlvbiA9IHBvb2wuZmluZCgoZSkgPT4gZS5pZCA9PT0gJ3BlYXNhbnRfcGV0aXRpb24nKTtcbiAgICBpZiAocGV0aXRpb24gJiYgc3RhdGUueWVhciAlIDIgPT09IDEpIHJldHVybiBwZXRpdGlvbjtcbiAgfVxuICBpZiAoc3RhdGUubWVyY2hhbnREZWJ0ID4gMjUwKSB7XG4gICAgY29uc3Qgb3Nha2EgPSBwb29sLmZpbmQoKGUpID0+IGUuaWQgPT09ICdvc2FrYV9yaWNlX3N1cmdlJyk7XG4gICAgaWYgKG9zYWthICYmIHN0YXRlLnllYXIgJSAyID09PSAwKSByZXR1cm4gb3Nha2E7XG4gIH1cbiAgY29uc3QgaW5kZXggPSAoc3RhdGUueWVhciAqIDMgKyBNYXRoLmZsb29yKHN0YXRlLmNvbW1lcmNlTGV2ZWwgLyAxNSkpICUgcG9vbC5sZW5ndGg7XG4gIHJldHVybiBwb29sW2luZGV4XTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVBbm51YWxUdXJuKHN0YXRlOiBEb21haW5TdGF0ZSk6IFR1cm5SZXNvbHV0aW9uIHtcbiAgY29uc3QgcHJldlRpZXIgPSBnZXRUb3duVGllcihzdGF0ZS5jb21tZXJjZUxldmVsKTtcbiAgY29uc3QgYWxsb2MgPSBzdGF0ZS5hbGxvY2F0aW9uO1xuICBjb25zdCB0b3RhbFNwZW50ID0gYWxsb2Muc2FtdXJhaSArIGFsbG9jLmlycmlnYXRpb24gKyBhbGxvYy5zYW5raW4gKyBhbGxvYy50b3duO1xuXG4gIC8vIDEuIFBheSBleHBlbnNlcyBmcm9tIGtva3UgcmVzZXJ2ZTsgYm9ycm93IHNob3J0ZmFsbCBmcm9tIE9zYWthIG1lcmNoYW50c1xuICBsZXQgZGVidEFkZGVkID0gMDtcbiAgaWYgKHRvdGFsU3BlbnQgPD0gc3RhdGUua29rdVJlc2VydmUpIHtcbiAgICBzdGF0ZS5rb2t1UmVzZXJ2ZSAtPSB0b3RhbFNwZW50O1xuICB9IGVsc2Uge1xuICAgIGRlYnRBZGRlZCA9IHRvdGFsU3BlbnQgLSBzdGF0ZS5rb2t1UmVzZXJ2ZTtcbiAgICBzdGF0ZS5rb2t1UmVzZXJ2ZSA9IDA7XG4gICAgc3RhdGUubWVyY2hhbnREZWJ0ICs9IGRlYnRBZGRlZDtcbiAgfVxuXG4gIC8vIDIuIEFwcGx5IFNhbXVyYWkgU3RpcGVuZHMgZWZmZWN0XG4gIGNvbnN0IHNhbVJlcSA9IGNvbXB1dGVTYW11cmFpUmVxdWlyZWQoc3RhdGUpO1xuICBpZiAoYWxsb2Muc2FtdXJhaSA+PSBzYW1SZXEgKyA0MCkge1xuICAgIHN0YXRlLnNhbXVyYWlMb3lhbHR5ID0gY2xhbXAoc3RhdGUuc2FtdXJhaUxveWFsdHkgKyA4LCAwLCAxMDApO1xuICB9IGVsc2UgaWYgKGFsbG9jLnNhbXVyYWkgPj0gc2FtUmVxKSB7XG4gICAgc3RhdGUuc2FtdXJhaUxveWFsdHkgPSBjbGFtcChzdGF0ZS5zYW11cmFpTG95YWx0eSArIDMsIDAsIDEwMCk7XG4gIH0gZWxzZSB7XG4gICAgY29uc3QgZGVmaWNpdFJhdGlvID0gKHNhbVJlcSAtIGFsbG9jLnNhbXVyYWkpIC8gTWF0aC5tYXgoMSwgc2FtUmVxKTtcbiAgICBzdGF0ZS5zYW11cmFpTG95YWx0eSA9IGNsYW1wKHN0YXRlLnNhbXVyYWlMb3lhbHR5IC0gTWF0aC5jZWlsKGRlZmljaXRSYXRpbyAqIDI0KSwgMCwgMTAwKTtcbiAgICBzdGF0ZS5wZWFzYW50TW9yYWxlID0gY2xhbXAoc3RhdGUucGVhc2FudE1vcmFsZSAtIDQsIDAsIDEwMCk7XG4gIH1cblxuICAvLyAzLiBBcHBseSBJcnJpZ2F0aW9uICYgVGVycmFjZXMgZWZmZWN0XG4gIGNvbnN0IGlyclJlcSA9IGNvbXB1dGVJcnJpZ2F0aW9uTWFpbnRlbmFuY2Uoc3RhdGUpO1xuICBpZiAoYWxsb2MuaXJyaWdhdGlvbiA+PSBpcnJSZXEgKyA4MCkge1xuICAgIHN0YXRlLnBhZGR5SGVhbHRoID0gY2xhbXAoc3RhdGUucGFkZHlIZWFsdGggKyAxNCwgMCwgMTAwKTtcbiAgICBpZiAoc3RhdGUuaXJyaWdhdGlvbkxldmVsIDwgNSAmJiBzdGF0ZS5wYWRkeUhlYWx0aCA+PSA4OCkge1xuICAgICAgc3RhdGUuaXJyaWdhdGlvbkxldmVsICs9IDE7XG4gICAgfVxuICB9IGVsc2UgaWYgKGFsbG9jLmlycmlnYXRpb24gPj0gaXJyUmVxKSB7XG4gICAgc3RhdGUucGFkZHlIZWFsdGggPSBjbGFtcChzdGF0ZS5wYWRkeUhlYWx0aCArIDYsIDAsIDEwMCk7XG4gIH0gZWxzZSB7XG4gICAgY29uc3QgZGVmaWNpdCA9IGlyclJlcSAtIGFsbG9jLmlycmlnYXRpb247XG4gICAgc3RhdGUucGFkZHlIZWFsdGggPSBjbGFtcChzdGF0ZS5wYWRkeUhlYWx0aCAtIE1hdGguY2VpbChkZWZpY2l0IC8gMTApLCAxNSwgMTAwKTtcbiAgfVxuXG4gIC8vIDQuIEFwcGx5IFNhbmtpbi1Lb3RhaSAoRWRvIFByb2Nlc3Npb24pIGVmZmVjdFxuICBjb25zdCBzYW5raW5SZXEgPSBjb21wdXRlU2Fua2luUmVxdWlyZWQoc3RhdGUpO1xuICBpZiAoYWxsb2Muc2Fua2luID49IHNhbmtpblJlcSArIDYwKSB7XG4gICAgc3RhdGUuc2hvZ3VuYXRlRmF2b3IgPSBjbGFtcChzdGF0ZS5zaG9ndW5hdGVGYXZvciArIDEwLCAwLCAxMDApO1xuICB9IGVsc2UgaWYgKGFsbG9jLnNhbmtpbiA+PSBzYW5raW5SZXEpIHtcbiAgICBzdGF0ZS5zaG9ndW5hdGVGYXZvciA9IGNsYW1wKHN0YXRlLnNob2d1bmF0ZUZhdm9yICsgMywgMCwgMTAwKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zdCBkZWZpY2l0UmF0aW8gPSAoc2Fua2luUmVxIC0gYWxsb2Muc2Fua2luKSAvIE1hdGgubWF4KDEsIHNhbmtpblJlcSk7XG4gICAgc3RhdGUuc2hvZ3VuYXRlRmF2b3IgPSBjbGFtcChzdGF0ZS5zaG9ndW5hdGVGYXZvciAtIE1hdGguY2VpbChkZWZpY2l0UmF0aW8gKiAyNiksIDAsIDEwMCk7XG4gIH1cblxuICAvLyA1LiBBcHBseSBKb2thbWFjaGkgJiBGZXN0aXZhbHMgZWZmZWN0XG4gIGxldCBmZXN0aXZhbFRyaWdnZXJlZCA9IGZhbHNlO1xuICBpZiAoYWxsb2MudG93biA+PSAxNjApIHtcbiAgICBzdGF0ZS5jb21tZXJjZUxldmVsID0gY2xhbXAoc3RhdGUuY29tbWVyY2VMZXZlbCArIDEzLCAwLCAxMDApO1xuICAgIHN0YXRlLnBlYXNhbnRNb3JhbGUgPSBjbGFtcChzdGF0ZS5wZWFzYW50TW9yYWxlICsgOSwgMCwgMTAwKTtcbiAgICBmZXN0aXZhbFRyaWdnZXJlZCA9IHRydWU7XG4gIH0gZWxzZSBpZiAoYWxsb2MudG93biA+PSAxMDApIHtcbiAgICBzdGF0ZS5jb21tZXJjZUxldmVsID0gY2xhbXAoc3RhdGUuY29tbWVyY2VMZXZlbCArIDcsIDAsIDEwMCk7XG4gICAgc3RhdGUucGVhc2FudE1vcmFsZSA9IGNsYW1wKHN0YXRlLnBlYXNhbnRNb3JhbGUgKyA0LCAwLCAxMDApO1xuICB9IGVsc2UgaWYgKGFsbG9jLnRvd24gPj0gNDApIHtcbiAgICBzdGF0ZS5jb21tZXJjZUxldmVsID0gY2xhbXAoc3RhdGUuY29tbWVyY2VMZXZlbCArIDIsIDAsIDEwMCk7XG4gIH0gZWxzZSB7XG4gICAgc3RhdGUucGVhc2FudE1vcmFsZSA9IGNsYW1wKHN0YXRlLnBlYXNhbnRNb3JhbGUgLSA1LCAwLCAxMDApO1xuICB9XG5cbiAgLy8gNi4gTWVyY2hhbnQgRGVidCBBbm51YWwgSW50ZXJlc3QgKDE1JSlcbiAgbGV0IGludGVyZXN0Q2hhcmdlZCA9IDA7XG4gIGlmIChzdGF0ZS5tZXJjaGFudERlYnQgPiAwKSB7XG4gICAgaW50ZXJlc3RDaGFyZ2VkID0gTWF0aC5yb3VuZCgoc3RhdGUubWVyY2hhbnREZWJ0ICogMC4xNSkgLyAxMCkgKiAxMDtcbiAgICBpZiAoaW50ZXJlc3RDaGFyZ2VkIDwgMTApIGludGVyZXN0Q2hhcmdlZCA9IDEwO1xuICAgIHN0YXRlLm1lcmNoYW50RGVidCArPSBpbnRlcmVzdENoYXJnZWQ7XG4gICAgaWYgKHN0YXRlLm1lcmNoYW50RGVidCA+IDcwMCkge1xuICAgICAgc3RhdGUuc2hvZ3VuYXRlRmF2b3IgPSBjbGFtcChzdGF0ZS5zaG9ndW5hdGVGYXZvciAtIDQsIDAsIDEwMCk7XG4gICAgfVxuICB9XG5cbiAgLy8gNy4gQ29tcHV0ZSBIYXJ2ZXN0ICYgQ29tbWVyY2UgSW5jb21lIGZvciB0aGUgeWVhclxuICBjb25zdCBoYXJ2ZXN0RWFybmVkID0gY29tcHV0ZVByb2plY3RlZEhhcnZlc3Qoc3RhdGUpO1xuICBjb25zdCBjb21tZXJjZUVhcm5lZCA9IGNvbXB1dGVQcm9qZWN0ZWRDb21tZXJjZShzdGF0ZSk7XG4gIHN0YXRlLmxhc3RIYXJ2ZXN0ID0gaGFydmVzdEVhcm5lZDtcbiAgc3RhdGUubGFzdENvbW1lcmNlSW5jb21lID0gY29tbWVyY2VFYXJuZWQ7XG4gIHN0YXRlLmtva3VSZXNlcnZlICs9IGhhcnZlc3RFYXJuZWQgKyBjb21tZXJjZUVhcm5lZDtcblxuICAvLyA4LiBDaGVjayBUb3duIFRpZXIgdXBncmFkZVxuICBjb25zdCBuZXdUaWVyID0gZ2V0VG93blRpZXIoc3RhdGUuY29tbWVyY2VMZXZlbCk7XG4gIGNvbnN0IHRvd25UaWVyQ2hhbmdlZCA9IG5ld1RpZXIgPiBwcmV2VGllciA/IG5ld1RpZXIgOiAwO1xuXG4gIC8vIDkuIEFkdmFuY2UgWWVhciAmIFBpY2sgQW5udWFsIEV2ZW50XG4gIHN0YXRlLnllYXIgKz0gMTtcbiAgc3RhdGUuaXNFZG9ZZWFyID0gc3RhdGUueWVhciAlIDIgPT09IDA7XG4gIHN0YXRlLnNlYXNvbiA9ICdTcHJpbmcnO1xuICBzdGF0ZS5mZXN0aXZhbEFjdGl2ZSA9IGZlc3RpdmFsVHJpZ2dlcmVkO1xuXG4gIC8vIEFkanVzdCBkZWZhdWx0IHNhbmtpbiBzbGlkZXIgZ2VudGx5IHRvIGhlbHAgZ3VpZGUgcGxheWVyIG9uIEVkbyB5ZWFycyB3aXRob3V0IG92ZXJyaWRpbmcgdGhlaXIgY2hvaWNlc1xuICBpZiAoc3RhdGUuaXNFZG9ZZWFyICYmIHN0YXRlLmFsbG9jYXRpb24uc2Fua2luIDwgMjAwKSB7XG4gICAgc3RhdGUuYWxsb2NhdGlvbi5zYW5raW4gPSAyMjA7XG4gIH0gZWxzZSBpZiAoIXN0YXRlLmlzRWRvWWVhciAmJiBzdGF0ZS5hbGxvY2F0aW9uLnNhbmtpbiA+IDE2MCkge1xuICAgIHN0YXRlLmFsbG9jYXRpb24uc2Fua2luID0gMTAwO1xuICB9XG5cbiAgcmVjb21wdXRlU2NvcmUoc3RhdGUpO1xuXG4gIC8vIENoZWNrIGdhbWUgb3ZlciBvciAxMC15ZWFyIGV2YWx1YXRpb25cbiAgY29uc3QgZmFpbHVyZSA9IGNoZWNrRmFpbHVyZUNvbmRpdGlvbihzdGF0ZSk7XG4gIGlmIChmYWlsdXJlKSB7XG4gICAgc3RhdGUuZ2FtZU92ZXJSZWFzb24gPSBmYWlsdXJlO1xuICAgIHN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgc3RhdGUuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHN0YXRlLnR5cGhvb25BY3RpdmUgPSBmYWxzZTtcbiAgICByZXR1cm4ge1xuICAgICAgaGFydmVzdEVhcm5lZCxcbiAgICAgIGNvbW1lcmNlRWFybmVkLFxuICAgICAgaW50ZXJlc3RDaGFyZ2VkLFxuICAgICAgZGVidEFkZGVkLFxuICAgICAgdHlwaG9vblRyaWdnZXJlZDogZmFsc2UsXG4gICAgICBmZXN0aXZhbFRyaWdnZXJlZCxcbiAgICAgIHRvd25UaWVyQ2hhbmdlZCxcbiAgICAgIHN1bW1hcnlCYW5uZXI6IGBIYXJ2ZXN0ICske2hhcnZlc3RFYXJuZWR9IGtva3UgXHUwMEI3IENvbW1lcmNlICske2NvbW1lcmNlRWFybmVkfSBrb2t1YCxcbiAgICAgIG5leHRFdmVudDogbnVsbCxcbiAgICB9O1xuICB9XG5cbiAgaWYgKCFzdGF0ZS5lbmRsZXNzTW9kZSAmJiBzdGF0ZS55ZWFyID4gc3RhdGUudGFyZ2V0WWVhcnMpIHtcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZXZhbHVhdGluZyc7XG4gICAgc3RhdGUuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHN0YXRlLnR5cGhvb25BY3RpdmUgPSBmYWxzZTtcbiAgICByZXR1cm4ge1xuICAgICAgaGFydmVzdEVhcm5lZCxcbiAgICAgIGNvbW1lcmNlRWFybmVkLFxuICAgICAgaW50ZXJlc3RDaGFyZ2VkLFxuICAgICAgZGVidEFkZGVkLFxuICAgICAgdHlwaG9vblRyaWdnZXJlZDogZmFsc2UsXG4gICAgICBmZXN0aXZhbFRyaWdnZXJlZCxcbiAgICAgIHRvd25UaWVyQ2hhbmdlZCxcbiAgICAgIHN1bW1hcnlCYW5uZXI6IGBUZW4tWWVhciBTdGV3YXJkc2hpcCBDb21wbGV0ZSFgLFxuICAgICAgbmV4dEV2ZW50OiBudWxsLFxuICAgIH07XG4gIH1cblxuICBjb25zdCBuZXh0RXZlbnQgPSBwaWNrQW5udWFsRXZlbnQoc3RhdGUpO1xuICBjb25zdCB0eXBob29uVHJpZ2dlcmVkID0gQm9vbGVhbihuZXh0RXZlbnQuaXNUeXBob29uKTtcbiAgc3RhdGUudHlwaG9vbkFjdGl2ZSA9IHR5cGhvb25UcmlnZ2VyZWQ7XG4gIHN0YXRlLmFjdGl2ZUV2ZW50ID0gbmV4dEV2ZW50O1xuICBzdGF0ZS5zY3JlZW4gPSAnZXZlbnQnO1xuXG4gIGNvbnN0IHN1bW1hcnlCYW5uZXIgPSBgSGFydmVzdCArJHtoYXJ2ZXN0RWFybmVkfSBrb2t1IFx1MDBCNyBDb21tZXJjZSArJHtjb21tZXJjZUVhcm5lZH0ga29rdSR7XG4gICAgZGVidEFkZGVkID4gMCA/IGAgXHUwMEI3IEJvcnJvd2VkICR7ZGVidEFkZGVkfWAgOiAnJ1xuICB9YDtcbiAgc3RhdGUubGFzdEJhbm5lclRleHQgPSBzdW1tYXJ5QmFubmVyO1xuICBzdGF0ZS5oaXN0b3J5TG9nLnB1c2goYFllYXIgJHtzdGF0ZS55ZWFyIC0gMX06ICR7c3VtbWFyeUJhbm5lcn1gKTtcblxuICByZXR1cm4ge1xuICAgIGhhcnZlc3RFYXJuZWQsXG4gICAgY29tbWVyY2VFYXJuZWQsXG4gICAgaW50ZXJlc3RDaGFyZ2VkLFxuICAgIGRlYnRBZGRlZCxcbiAgICB0eXBob29uVHJpZ2dlcmVkLFxuICAgIGZlc3RpdmFsVHJpZ2dlcmVkLFxuICAgIHRvd25UaWVyQ2hhbmdlZCxcbiAgICBzdW1tYXJ5QmFubmVyLFxuICAgIG5leHRFdmVudCxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5QWN0aXZlRXZlbnRDaG9pY2Uoc3RhdGU6IERvbWFpblN0YXRlLCBjaG9pY2VJbmRleDogbnVtYmVyKTogc3RyaW5nIHtcbiAgaWYgKCFzdGF0ZS5hY3RpdmVFdmVudCkgcmV0dXJuICcnO1xuICBjb25zdCBjaG9pY2UgPSBzdGF0ZS5hY3RpdmVFdmVudC5jaG9pY2VzW2Nob2ljZUluZGV4XSA/PyBzdGF0ZS5hY3RpdmVFdmVudC5jaG9pY2VzWzBdO1xuICBjb25zdCBvdXRjb21lID0gY2hvaWNlLmFwcGx5KHN0YXRlKTtcbiAgc3RhdGUuYWN0aXZlRXZlbnQgPSBudWxsO1xuICBzdGF0ZS50eXBob29uQWN0aXZlID0gZmFsc2U7XG4gIHN0YXRlLmxhc3RCYW5uZXJUZXh0ID0gb3V0Y29tZTtcbiAgcmVjb21wdXRlU2NvcmUoc3RhdGUpO1xuXG4gIGNvbnN0IGZhaWx1cmUgPSBjaGVja0ZhaWx1cmVDb25kaXRpb24oc3RhdGUpO1xuICBpZiAoZmFpbHVyZSkge1xuICAgIHN0YXRlLmdhbWVPdmVyUmVhc29uID0gZmFpbHVyZTtcbiAgICBzdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICB9IGVsc2Uge1xuICAgIHN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgfVxuICByZXR1cm4gb3V0Y29tZTtcbn1cbiIsICJpbXBvcnQge1xuICBCdWRnZXRBbGxvY2F0aW9uLFxuICBEb21haW5FdmVudCxcbiAgRG9tYWluU3RhdGUsXG4gIExhbmRtYXJrSWQsXG59IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7XG4gIGNvbXB1dGVCdWRnZXRQcmV2aWV3LFxuICBldmFsdWF0ZURvbWFpblJhbmssXG4gIGdldFRvd25UaWVyLFxufSBmcm9tICcuLi9zaW0vZWNvbm9teSc7XG5pbXBvcnQgeyBUT0tVR0FXQV9HTE9TU0FSWSB9IGZyb20gJy4uL2RhdGEvZXZlbnRzJztcblxuZXhwb3J0IGludGVyZmFjZSBIdWRDYWxsYmFja3Mge1xuICBvblN0YXJ0R2FtZTogKCkgPT4gdm9pZDtcbiAgb25BbGxvY2F0aW9uQ2hhbmdlOiAoa2V5OiBrZXlvZiBCdWRnZXRBbGxvY2F0aW9uLCB2YWx1ZTogbnVtYmVyKSA9PiB2b2lkO1xuICBvblNlYWxZZWFyOiAoKSA9PiB2b2lkO1xuICBvblJlcGF5RGVidDogKCkgPT4gdm9pZDtcbiAgb25FdmVudENob2ljZTogKGNob2ljZUluZGV4OiBudW1iZXIpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbiAgb25Db250aW51ZUVuZGxlc3M6ICgpID0+IHZvaWQ7XG4gIG9uUmVzdGFydDogKCkgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGNiOiBIdWRDYWxsYmFja3M7XG4gIHByaXZhdGUgYmFubmVyVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGxlZGdlckNvbGxhcHNlZCA9IGZhbHNlO1xuXG4gIC8vIENvcmUgRE9NIHJlZnNcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSB0b3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWh1ZCcpITtcbiAgcHJpdmF0ZSBsZWRnZXJEb2NrID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1kb2NrJykhO1xuICBwcml2YXRlIGxlZGdlclBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xlZGdlci1wYW5lbCcpITtcbiAgcHJpdmF0ZSBidG5Ub2dnbGVMZWRnZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1sZWRnZXInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGh1ZFllYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXllYXInKSE7XG4gIHByaXZhdGUgaHVkU2Vhc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zZWFzb24nKSE7XG4gIHByaXZhdGUgaHVkRHV0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtZHV0eScpITtcbiAgcHJpdmF0ZSBodWRLb2t1ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1rb2t1JykhO1xuICBwcml2YXRlIGh1ZERlYnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWRlYnQnKSE7XG4gIHByaXZhdGUgaHVkRmF2b3IgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWZhdm9yJykhO1xuICBwcml2YXRlIGh1ZExveWFsdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWxveWFsdHknKSE7XG4gIHByaXZhdGUgaHVkTW9yYWxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1tb3JhbGUnKSE7XG5cbiAgcHJpdmF0ZSBzZWFzb25CYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2Vhc29uLWJhbm5lcicpITtcbiAgcHJpdmF0ZSBsYW5kbWFya0NhcmQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbGFuZG1hcmstY2FyZCcpITtcbiAgcHJpdmF0ZSBsYW5kbWFya1RpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2xhbmRtYXJrLXRpdGxlJykhO1xuICBwcml2YXRlIGxhbmRtYXJrTWV0YSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYW5kbWFyay1tZXRhJykhO1xuICBwcml2YXRlIGxhbmRtYXJrRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsYW5kbWFyay1kZXNjJykhO1xuXG4gIHByaXZhdGUgc2xpZGVyczogUmVjb3JkPGtleW9mIEJ1ZGdldEFsbG9jYXRpb24sIEhUTUxJbnB1dEVsZW1lbnQ+ID0ge1xuICAgIHNhbXVyYWk6IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzbGlkZXItc2FtdXJhaScpIGFzIEhUTUxJbnB1dEVsZW1lbnQsXG4gICAgaXJyaWdhdGlvbjogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NsaWRlci1pcnJpZ2F0aW9uJykgYXMgSFRNTElucHV0RWxlbWVudCxcbiAgICBzYW5raW46IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzbGlkZXItc2Fua2luJykgYXMgSFRNTElucHV0RWxlbWVudCxcbiAgICB0b3duOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc2xpZGVyLXRvd24nKSBhcyBIVE1MSW5wdXRFbGVtZW50LFxuICB9O1xuXG4gIHByaXZhdGUgdmFsTGFiZWxzOiBSZWNvcmQ8a2V5b2YgQnVkZ2V0QWxsb2NhdGlvbiwgSFRNTEVsZW1lbnQ+ID0ge1xuICAgIHNhbXVyYWk6IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtc2FtdXJhaScpISxcbiAgICBpcnJpZ2F0aW9uOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWlycmlnYXRpb24nKSEsXG4gICAgc2Fua2luOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXNhbmtpbicpISxcbiAgICB0b3duOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXRvd24nKSEsXG4gIH07XG5cbiAgcHJpdmF0ZSBoaW50TGFiZWxzOiBSZWNvcmQ8a2V5b2YgQnVkZ2V0QWxsb2NhdGlvbiwgSFRNTEVsZW1lbnQ+ID0ge1xuICAgIHNhbXVyYWk6IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoaW50LXNhbXVyYWknKSEsXG4gICAgaXJyaWdhdGlvbjogZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtaXJyaWdhdGlvbicpISxcbiAgICBzYW5raW46IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoaW50LXNhbmtpbicpISxcbiAgICB0b3duOiBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGludC10b3duJykhLFxuICB9O1xuXG4gIHByaXZhdGUgc3VtQXZhaWxhYmxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1hdmFpbGFibGUnKSE7XG4gIHByaXZhdGUgc3VtQWxsb2NhdGVkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1hbGxvY2F0ZWQnKSE7XG4gIHByaXZhdGUgc3VtQmFsYW5jZVJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tYmFsYW5jZS1yb3cnKSE7XG4gIHByaXZhdGUgc3VtQmFsYW5jZUxhYmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1iYWxhbmNlLWxhYmVsJykhO1xuICBwcml2YXRlIHN1bUJhbGFuY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3VtLWJhbGFuY2UnKSE7XG4gIHByaXZhdGUgYnRuUmVwYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlcGF5JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuU2VhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc2VhbCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGV2ZW50TW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtbW9kYWwnKSE7XG4gIHByaXZhdGUgZXZlbnRUYWcgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtdGFnJykhO1xuICBwcml2YXRlIGV2ZW50VGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZXZlbnQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZXZlbnRCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWJvZHknKSE7XG4gIHByaXZhdGUgZXZlbnRIaXN0b3J5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWhpc3RvcnknKSE7XG4gIHByaXZhdGUgZXZlbnRDaG9pY2VzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWNob2ljZXMnKSE7XG5cbiAgcHJpdmF0ZSBnbG9zc2FyeU1vZGFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dsb3NzYXJ5LW1vZGFsJykhO1xuICBwcml2YXRlIGdsb3NzYXJ5R3JpZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnbG9zc2FyeS1ncmlkJykhO1xuXG4gIHByaXZhdGUgZW5kTW9kYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLW1vZGFsJykhO1xuICBwcml2YXRlIGVuZFRhZyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGFnJykhO1xuICBwcml2YXRlIGVuZFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC10aXRsZScpITtcbiAgcHJpdmF0ZSBlbmRSYW5rID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1yYW5rJykhO1xuICBwcml2YXRlIGVuZEJvZHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWJvZHknKSE7XG4gIHByaXZhdGUgZW5kU3RhdHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLXN0YXRzJykhO1xuICBwcml2YXRlIGJ0bkNvbnRpbnVlRW5kbGVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29udGludWUtZW5kbGVzcycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIGNvbnN0cnVjdG9yKGNiOiBIdWRDYWxsYmFja3MpIHtcbiAgICB0aGlzLmNiID0gY2I7XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5wb3B1bGF0ZUdsb3NzYXJ5KCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgY29uc3Qgc3RhcnRCdG4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykhO1xuICAgIHN0YXJ0QnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblN0YXJ0R2FtZSgpKTtcblxuICAgIHRoaXMuYnRuU2VhbC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25TZWFsWWVhcigpKTtcbiAgICB0aGlzLmJ0blJlcGF5LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vblJlcGF5RGVidCgpKTtcblxuICAgIHRoaXMuYnRuTXV0ZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5jYi5vblRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICAvLyBHbG9zc2FyeSBvcGVuL2Nsb3NlXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1nbG9zc2FyeScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZ2xvc3NhcnlNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9KTtcbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWdsb3NzYXJ5JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5nbG9zc2FyeU1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZ2xvc3Nhcnktb2snKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmdsb3NzYXJ5TW9kYWwuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICAvLyBMYW5kbWFyayBjYWxsb3V0IGNsb3NlXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1sYW5kbWFyaycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMubGFuZG1hcmtDYXJkLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgLy8gQ29tcGFjdCBtb2JpbGUgbGVkZ2VyIGNvbGxhcHNlIHRvZ2dsZVxuICAgIHRoaXMuYnRuVG9nZ2xlTGVkZ2VyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5sZWRnZXJDb2xsYXBzZWQgPSAhdGhpcy5sZWRnZXJDb2xsYXBzZWQ7XG4gICAgICB0aGlzLmxlZGdlclBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHRoaXMubGVkZ2VyQ29sbGFwc2VkKTtcbiAgICAgIHRoaXMuYnRuVG9nZ2xlTGVkZ2VyLnRleHRDb250ZW50ID0gdGhpcy5sZWRnZXJDb2xsYXBzZWQgPyAnU2hvdyBMZWRnZXInIDogJ0hpZGUgTGVkZ2VyJztcbiAgICB9KTtcblxuICAgIC8vIEVuZCBtb2RhbCBidXR0b25zXG4gICAgdGhpcy5idG5Db250aW51ZUVuZGxlc3MuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLmNiLm9uQ29udGludWVFbmRsZXNzKCkpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVzdGFydCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuY2Iub25SZXN0YXJ0KCkpO1xuXG4gICAgLy8gQWxsb2NhdGlvbiBzbGlkZXJzXG4gICAgKE9iamVjdC5rZXlzKHRoaXMuc2xpZGVycykgYXMgQXJyYXk8a2V5b2YgQnVkZ2V0QWxsb2NhdGlvbj4pLmZvckVhY2goKGtleSkgPT4ge1xuICAgICAgdGhpcy5zbGlkZXJzW2tleV0uYWRkRXZlbnRMaXN0ZW5lcignaW5wdXQnLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IHZhbCA9IHBhcnNlSW50KHRoaXMuc2xpZGVyc1trZXldLnZhbHVlLCAxMCk7XG4gICAgICAgIHRoaXMuY2Iub25BbGxvY2F0aW9uQ2hhbmdlKGtleSwgdmFsKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gU29yb2JhbiAtIC8gKyBzdGVwIGJ1dHRvbnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnN0ZXAtYnRuJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGtleSA9IGJ0bi5kYXRhc2V0LmtleSBhcyBrZXlvZiBCdWRnZXRBbGxvY2F0aW9uO1xuICAgICAgICBjb25zdCBkZWx0YSA9IHBhcnNlSW50KGJ0bi5kYXRhc2V0LmRlbHRhIHx8ICcwJywgMTApO1xuICAgICAgICBjb25zdCBjdXJyZW50ID0gcGFyc2VJbnQodGhpcy5zbGlkZXJzW2tleV0udmFsdWUsIDEwKTtcbiAgICAgICAgdGhpcy5jYi5vbkFsbG9jYXRpb25DaGFuZ2Uoa2V5LCBjdXJyZW50ICsgZGVsdGEpO1xuICAgICAgfSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHBvcHVsYXRlR2xvc3NhcnkoKTogdm9pZCB7XG4gICAgdGhpcy5nbG9zc2FyeUdyaWQuaW5uZXJIVE1MID0gJyc7XG4gICAgVE9LVUdBV0FfR0xPU1NBUlkuZm9yRWFjaCgoZW50cnkpID0+IHtcbiAgICAgIGNvbnN0IGRpdiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgZGl2LmNsYXNzTmFtZSA9ICdnbG9zc2FyeS1pdGVtJztcbiAgICAgIGRpdi5pbm5lckhUTUwgPSBgPGg0PiR7ZW50cnkudGVybX08L2g0PjxwPiR7ZW50cnkuZGVmaW5pdGlvbn08L3A+YDtcbiAgICAgIHRoaXMuZ2xvc3NhcnlHcmlkLmFwcGVuZENoaWxkKGRpdik7XG4gICAgfSk7XG4gIH1cblxuICBzaG93QmFubmVyKHRleHQ6IHN0cmluZywgZHVyYXRpb25NcyA9IDM0MDApOiB2b2lkIHtcbiAgICB0aGlzLnNlYXNvbkJhbm5lci50ZXh0Q29udGVudCA9IHRleHQ7XG4gICAgdGhpcy5zZWFzb25CYW5uZXIuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgaWYgKHRoaXMuYmFubmVyVGltZXIgIT09IG51bGwpIHtcbiAgICAgIHdpbmRvdy5jbGVhclRpbWVvdXQodGhpcy5iYW5uZXJUaW1lcik7XG4gICAgfVxuICAgIHRoaXMuYmFubmVyVGltZXIgPSB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICB0aGlzLnNlYXNvbkJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYmFubmVyVGltZXIgPSBudWxsO1xuICAgIH0sIGR1cmF0aW9uTXMpO1xuICB9XG5cbiAgc2hvd0xhbmRtYXJrSW5mbyhpZDogTGFuZG1hcmtJZCwgc3RhdGU6IERvbWFpblN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgdGllciA9IGdldFRvd25UaWVyKHN0YXRlLmNvbW1lcmNlTGV2ZWwpO1xuICAgIGNvbnN0IGluZm9NYXA6IFJlY29yZDxMYW5kbWFya0lkLCB7IHRpdGxlOiBzdHJpbmc7IG1ldGE6IHN0cmluZzsgZGVzYzogc3RyaW5nIH0+ID0ge1xuICAgICAgY2FzdGxlOiB7XG4gICAgICAgIHRpdGxlOiAnQ2FzdGxlIEtlZXAgKFRlbnNodWtha3UpJyxcbiAgICAgICAgbWV0YTogYFNhbXVyYWkgTG95YWx0eTogJHtzdGF0ZS5zYW11cmFpTG95YWx0eX0vMTAwIFx1MDBCNyBTaG9ndW5hdGUgRmF2b3I6ICR7c3RhdGUuc2hvZ3VuYXRlRmF2b3J9LzEwMGAsXG4gICAgICAgIGRlc2M6ICdTZWF0IG9mIHRoZSBkYWlteW8gYW5kIHNhbGFyaWVkIHNhbXVyYWkgcmV0YWluZXJzLiBVbmRlciBUb2t1Z2F3YSBQZWFjZSwgc2FtdXJhaSBnb3Zlcm4gdGhlIGRvbWFpbiBhbmQgcmVseSBvbiBhbm51YWwgcmljZSBzdGlwZW5kcyBmcm9tIHRoZSBjYXN0bGUgZ3JhbmFyeS4nLFxuICAgICAgfSxcbiAgICAgIHBhZGRpZXM6IHtcbiAgICAgICAgdGl0bGU6ICdUZXJyYWNlZCBSaWNlIFBhZGRpZXMnLFxuICAgICAgICBtZXRhOiBgUGFkZHkgSGVhbHRoOiAke3N0YXRlLnBhZGR5SGVhbHRofSUgXHUwMEI3IElycmlnYXRpb24gVGllciAke3N0YXRlLmlycmlnYXRpb25MZXZlbH0vNWAsXG4gICAgICAgIGRlc2M6ICdTdGVwcGVkIHBhZGRpZXMgZmVkIGJ5IG1vdW50YWluIGNhbmFscyBwcm9kdWNlIHlvdXIgYW5udWFsIGtva3UgaGFydmVzdC4gTmVnbGVjdCBvciB0eXBob29uIGZsb29kcyBjcmFjayB0aGUgZGlrZXMgYW5kIHJlZHVjZSByaWNlIHlpZWxkIHVudGlsIHJlcGFpcmVkLicsXG4gICAgICB9LFxuICAgICAgdG93bjoge1xuICAgICAgICB0aXRsZTogJ0pva2FtYWNoaSBDYXN0bGUtVG93bicsXG4gICAgICAgIG1ldGE6IGBQcm9zcGVyaXR5IFRpZXIgJHt0aWVyfS8zIFx1MDBCNyBDb21tZXJjZSAke3N0YXRlLmNvbW1lcmNlTGV2ZWx9LzEwMGAsXG4gICAgICAgIGRlc2M6ICdBcnRpc2FucywgdGVhIG1lcmNoYW50cywgYW5kIHJpY2UgYnJva2VycyBnYXRoZXIgYmVuZWF0aCB0aGUgY2FzdGxlIHdhbGxzLiBJbnZlc3RpbmcgaW4gdGhlIHRvd24gYWRkcyB3b3Jrc2hvcHMsIGdyb3dzIHRyYWRlIGluY29tZSwgYW5kIHJhaXNlcyBwZWFzYW50IG1vcmFsZS4nLFxuICAgICAgfSxcbiAgICAgIGdhdGU6IHtcbiAgICAgICAgdGl0bGU6ICdFZG8gSGlnaHdheSBHYXRlIChTZWtpc2hvKScsXG4gICAgICAgIG1ldGE6IHN0YXRlLmlzRWRvWWVhclxuICAgICAgICAgID8gJ1RoaXMgWWVhcjogR3JhbmQgRWRvIERlcGFydHVyZSAoMjIwIGtva3UgdGFyZ2V0KSdcbiAgICAgICAgICA6ICdUaGlzIFllYXI6IEhvbWUgRG9tYWluIER1dHkgKDEwMCBrb2t1IHVwa2VlcCknLFxuICAgICAgICBkZXNjOiAnRXZlcnkgc2Vjb25kIHllYXIsIHNhbmtpbi1rb3RhaSByZXF1aXJlcyBhbiBpbXByZXNzaXZlIHNhbXVyYWkgcHJvY2Vzc2lvbiBhbG9uZyB0aGlzIGhpZ2h3YXkgdG8gRWRvXHUyMDE0ZXhwZW5zaXZlLCB5ZXQgdml0YWwgZm9yIFNob2d1bmF0ZSBGYXZvci4nLFxuICAgICAgfSxcbiAgICB9O1xuICAgIGNvbnN0IGluZm8gPSBpbmZvTWFwW2lkXTtcbiAgICB0aGlzLnNlYXNvbkJhbm5lci5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmxhbmRtYXJrVGl0bGUudGV4dENvbnRlbnQgPSBpbmZvLnRpdGxlO1xuICAgIHRoaXMubGFuZG1hcmtNZXRhLnRleHRDb250ZW50ID0gaW5mby5tZXRhO1xuICAgIHRoaXMubGFuZG1hcmtEZXNjLnRleHRDb250ZW50ID0gaW5mby5kZXNjO1xuICAgIHRoaXMubGFuZG1hcmtDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcmVuZGVyKHN0YXRlOiBEb21haW5TdGF0ZSk6IHZvaWQge1xuICAgIC8vIDEuIFZpc2liaWxpdHkgb2YgdG9wLWxldmVsIHNjcmVlbnNcbiAgICBjb25zdCBpc1RpdGxlID0gc3RhdGUuc2NyZWVuID09PSAndGl0bGUnO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsICFpc1RpdGxlKTtcbiAgICB0aGlzLnRvcEh1ZC5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBpc1RpdGxlKTtcbiAgICB0aGlzLmxlZGdlckRvY2suY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgaXNUaXRsZSB8fCBzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicgfHwgc3RhdGUuc2NyZWVuID09PSAnZXZhbHVhdGluZycpO1xuXG4gICAgLy8gMi4gVG9wIFNjcm9sbCBCYXIgc3RhdHNcbiAgICB0aGlzLmh1ZFllYXIudGV4dENvbnRlbnQgPSBzdGF0ZS5lbmRsZXNzTW9kZVxuICAgICAgPyBgWWVhciAke3N0YXRlLnllYXJ9IChFbmRsZXNzKWBcbiAgICAgIDogYFllYXIgJHtNYXRoLm1pbihzdGF0ZS55ZWFyLCBzdGF0ZS50YXJnZXRZZWFycyl9IC8gJHtzdGF0ZS50YXJnZXRZZWFyc31gO1xuICAgIHRoaXMuaHVkU2Vhc29uLnRleHRDb250ZW50ID0gYCR7c3RhdGUuc2Vhc29ufSBMZWRnZXJgO1xuICAgIHRoaXMuaHVkRHV0eS50ZXh0Q29udGVudCA9IHN0YXRlLmlzRWRvWWVhciA/ICdFZG8gRGVwYXJ0dXJlJyA6ICdIb21lIFllYXInO1xuICAgIHRoaXMuaHVkRHV0eS5jbGFzc05hbWUgPSBgZHV0eS1waWxsICR7c3RhdGUuaXNFZG9ZZWFyID8gJ2VkbycgOiAnaG9tZSd9YDtcblxuICAgIHRoaXMuaHVkS29rdS50ZXh0Q29udGVudCA9IGAke3N0YXRlLmtva3VSZXNlcnZlfWA7XG4gICAgdGhpcy5odWREZWJ0LnRleHRDb250ZW50ID0gYCR7c3RhdGUubWVyY2hhbnREZWJ0fWA7XG4gICAgdGhpcy5odWREZWJ0LmNsYXNzTmFtZSA9IGBzdGF0LXZhbHVlICR7c3RhdGUubWVyY2hhbnREZWJ0ID4gMCA/ICd3YXJuJyA6ICcnfWA7XG5cbiAgICB0aGlzLnNldFBpbGxhclZhbHVlKHRoaXMuaHVkRmF2b3IsIHN0YXRlLnNob2d1bmF0ZUZhdm9yKTtcbiAgICB0aGlzLnNldFBpbGxhclZhbHVlKHRoaXMuaHVkTG95YWx0eSwgc3RhdGUuc2FtdXJhaUxveWFsdHkpO1xuICAgIHRoaXMuc2V0UGlsbGFyVmFsdWUodGhpcy5odWRNb3JhbGUsIHN0YXRlLnBlYXNhbnRNb3JhbGUpO1xuXG4gICAgLy8gMy4gU29yb2JhbiBBbGxvY2F0aW9uIENvbnRyb2xzICYgUHJldmlld1xuICAgIGNvbnN0IHByZXZpZXcgPSBjb21wdXRlQnVkZ2V0UHJldmlldyhzdGF0ZSk7XG4gICAgKE9iamVjdC5rZXlzKHRoaXMuc2xpZGVycykgYXMgQXJyYXk8a2V5b2YgQnVkZ2V0QWxsb2NhdGlvbj4pLmZvckVhY2goKGtleSkgPT4ge1xuICAgICAgY29uc3QgdmFsID0gc3RhdGUuYWxsb2NhdGlvbltrZXldO1xuICAgICAgdGhpcy5zbGlkZXJzW2tleV0udmFsdWUgPSBTdHJpbmcodmFsKTtcbiAgICAgIHRoaXMudmFsTGFiZWxzW2tleV0udGV4dENvbnRlbnQgPSBgJHt2YWx9IGtva3VgO1xuICAgIH0pO1xuXG4gICAgdGhpcy5oaW50TGFiZWxzLnNhbXVyYWkudGV4dENvbnRlbnQgPSBgVGFyZ2V0OiAke3ByZXZpZXcuc2FtdXJhaVJlcXVpcmVkfSBrb2t1IFx1MDBCNyBSZXRhaW5lciBsb3lhbHR5YDtcbiAgICB0aGlzLmhpbnRMYWJlbHMuaXJyaWdhdGlvbi50ZXh0Q29udGVudCA9IGBQYWRkeSAke3N0YXRlLnBhZGR5SGVhbHRofSUgXHUwMEI3IEVzdC4gaGFydmVzdCB+JHtwcmV2aWV3LnByb2plY3RlZEhhcnZlc3R9YDtcbiAgICB0aGlzLmhpbnRMYWJlbHMuc2Fua2luLnRleHRDb250ZW50ID0gYFRhcmdldDogJHtwcmV2aWV3LnNhbmtpblJlcXVpcmVkfSBrb2t1IFx1MDBCNyAke1xuICAgICAgc3RhdGUuaXNFZG9ZZWFyID8gJ0VkbyBQcm9jZXNzaW9uIFllYXIhJyA6ICdFZG8gUmVzaWRlbmNlIFVwa2VlcCdcbiAgICB9YDtcbiAgICBjb25zdCB0b3duVGllciA9IGdldFRvd25UaWVyKHN0YXRlLmNvbW1lcmNlTGV2ZWwpO1xuICAgIHRoaXMuaGludExhYmVscy50b3duLnRleHRDb250ZW50ID0gYFRpZXIgJHt0b3duVGllcn0gVG93biBcdTAwQjcgRXN0LiB0cmFkZSB+JHtwcmV2aWV3LnByb2plY3RlZENvbW1lcmNlfWA7XG5cbiAgICB0aGlzLnN1bUF2YWlsYWJsZS50ZXh0Q29udGVudCA9IGAke3ByZXZpZXcuYXZhaWxhYmxlS29rdX0ga29rdWA7XG4gICAgdGhpcy5zdW1BbGxvY2F0ZWQudGV4dENvbnRlbnQgPSBgJHtwcmV2aWV3LnRvdGFsQWxsb2NhdGVkfSBrb2t1YDtcblxuICAgIGlmIChwcmV2aWV3Lm5ldEJhbGFuY2UgPj0gMCkge1xuICAgICAgdGhpcy5zdW1CYWxhbmNlUm93LmNsYXNzTmFtZSA9ICdzdW1tYXJ5LXJvdyBzdXJwbHVzJztcbiAgICAgIHRoaXMuc3VtQmFsYW5jZUxhYmVsLnRleHRDb250ZW50ID0gJ1N1cnBsdXMgU2F2ZWQnO1xuICAgICAgdGhpcy5zdW1CYWxhbmNlLnRleHRDb250ZW50ID0gYCske3ByZXZpZXcubmV0QmFsYW5jZX1gO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN1bUJhbGFuY2VSb3cuY2xhc3NOYW1lID0gJ3N1bW1hcnktcm93IGRlYnQtd2Fybic7XG4gICAgICB0aGlzLnN1bUJhbGFuY2VMYWJlbC50ZXh0Q29udGVudCA9ICdNZXJjaGFudCBMb2FuJztcbiAgICAgIHRoaXMuc3VtQmFsYW5jZS50ZXh0Q29udGVudCA9IGArJHtNYXRoLmFicyhwcmV2aWV3Lm5ldEJhbGFuY2UpfSBkZWJ0YDtcbiAgICB9XG5cbiAgICB0aGlzLmJ0blJlcGF5LmRpc2FibGVkID0gc3RhdGUubWVyY2hhbnREZWJ0IDw9IDAgfHwgc3RhdGUua29rdVJlc2VydmUgPCAyMDtcbiAgICB0aGlzLmJ0blNlYWwuZGlzYWJsZWQgPSBzdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJztcblxuICAgIC8vIDQuIEV2ZW50IE1vZGFsXG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ2V2ZW50JyAmJiBzdGF0ZS5hY3RpdmVFdmVudCkge1xuICAgICAgdGhpcy5yZW5kZXJFdmVudE1vZGFsKHN0YXRlLmFjdGl2ZUV2ZW50KTtcbiAgICAgIHRoaXMuZXZlbnRNb2RhbC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ldmVudE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIC8vIDUuIEV2YWx1YXRpb24gb3IgR2FtZSBPdmVyIE1vZGFsXG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ2V2YWx1YXRpbmcnIHx8IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5yZW5kZXJFbmRNb2RhbChzdGF0ZSk7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZE1vZGFsLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0UGlsbGFyVmFsdWUoZWw6IEhUTUxFbGVtZW50LCB2YWx1ZTogbnVtYmVyKTogdm9pZCB7XG4gICAgZWwudGV4dENvbnRlbnQgPSBgJHt2YWx1ZX1gO1xuICAgIGlmICh2YWx1ZSA8PSAzMCkge1xuICAgICAgZWwuY2xhc3NOYW1lID0gJ3N0YXQtdmFsdWUgd2Fybic7XG4gICAgfSBlbHNlIGlmICh2YWx1ZSA+PSA3NSkge1xuICAgICAgZWwuY2xhc3NOYW1lID0gJ3N0YXQtdmFsdWUgZ29vZCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIGVsLmNsYXNzTmFtZSA9ICdzdGF0LXZhbHVlJztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckV2ZW50TW9kYWwoZXY6IERvbWFpbkV2ZW50KTogdm9pZCB7XG4gICAgdGhpcy5ldmVudFRhZy50ZXh0Q29udGVudCA9IGV2LnRhZztcbiAgICB0aGlzLmV2ZW50VGFnLmNsYXNzTmFtZSA9IGBldmVudC10YWcgJHtldi5pc1R5cGhvb24gPyAndHlwaG9vbicgOiAnJ31gO1xuICAgIHRoaXMuZXZlbnRUaXRsZS50ZXh0Q29udGVudCA9IGV2LnRpdGxlO1xuICAgIHRoaXMuZXZlbnRCb2R5LnRleHRDb250ZW50ID0gZXYuZGVzY3JpcHRpb247XG4gICAgdGhpcy5ldmVudEhpc3RvcnkuaW5uZXJIVE1MID0gZXYuaGlzdG9yeU5vdGU7XG5cbiAgICB0aGlzLmV2ZW50Q2hvaWNlcy5pbm5lckhUTUwgPSAnJztcbiAgICBldi5jaG9pY2VzLmZvckVhY2goKGNob2ljZSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi50eXBlID0gJ2J1dHRvbic7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ2Nob2ljZS1idG4nO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGA8c3BhbiBjbGFzcz1cImNob2ljZS1sYWJlbFwiPiR7Y2hvaWNlLmxhYmVsfTwvc3Bhbj48c3BhbiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj4ke2Nob2ljZS5lZmZlY3RUZXh0fTwvc3Bhbj5gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jYi5vbkV2ZW50Q2hvaWNlKGlkeCkpO1xuICAgICAgdGhpcy5ldmVudENob2ljZXMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoc3RhdGU6IERvbWFpblN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgaXNHYW1lT3ZlciA9IHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJztcbiAgICBpZiAoaXNHYW1lT3Zlcikge1xuICAgICAgdGhpcy5lbmRUYWcudGV4dENvbnRlbnQgPSAnU2hvZ3VuYXRlIERlY3JlZSc7XG4gICAgICB0aGlzLmVuZFRhZy5jbGFzc05hbWUgPSAnZXZlbnQtdGFnIHR5cGhvb24nO1xuICAgICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9ICdTdGV3YXJkc2hpcCBFbmRlZCc7XG4gICAgICB0aGlzLmVuZFJhbmsudGV4dENvbnRlbnQgPSAnXHUwMEQ3JztcbiAgICAgIHRoaXMuZW5kQm9keS50ZXh0Q29udGVudCA9IHN0YXRlLmdhbWVPdmVyUmVhc29uIHx8ICdUaGUgZG9tYWluIGZlbGwgaW50byBjcmlzaXMuJztcbiAgICAgIHRoaXMuYnRuQ29udGludWVFbmRsZXNzLmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBldmFsUmVzID0gZXZhbHVhdGVEb21haW5SYW5rKHN0YXRlKTtcbiAgICAgIHRoaXMuZW5kVGFnLnRleHRDb250ZW50ID0gJzEwLVllYXIgU2hvZ3VuYXRlIEV2YWx1YXRpb24nO1xuICAgICAgdGhpcy5lbmRUYWcuY2xhc3NOYW1lID0gJ2V2ZW50LXRhZyc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gZXZhbFJlcy50aXRsZTtcbiAgICAgIHRoaXMuZW5kUmFuay50ZXh0Q29udGVudCA9IGV2YWxSZXMucmFuaztcbiAgICAgIHRoaXMuZW5kQm9keS50ZXh0Q29udGVudCA9IGV2YWxSZXMuc3VtbWFyeTtcbiAgICAgIHRoaXMuYnRuQ29udGludWVFbmRsZXNzLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cblxuICAgIGNvbnN0IHRpZXIgPSBnZXRUb3duVGllcihzdGF0ZS5jb21tZXJjZUxldmVsKTtcbiAgICB0aGlzLmVuZFN0YXRzLmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJldmFsLXN0YXRcIj48c3Bhbj5ZZWFycyBTZXJ2ZWQ8L3NwYW4+PHN0cm9uZz4ke01hdGgubWF4KDEsIHN0YXRlLnllYXIgLSAxKX08L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJldmFsLXN0YXRcIj48c3Bhbj5Lb2t1IFJlc2VydmU8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLmtva3VSZXNlcnZlfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImV2YWwtc3RhdFwiPjxzcGFuPk1lcmNoYW50IERlYnQ8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLm1lcmNoYW50RGVidH08L3N0cm9uZz48L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJldmFsLXN0YXRcIj48c3Bhbj5TaG9ndW5hdGUgRmF2b3I8L3NwYW4+PHN0cm9uZz4ke3N0YXRlLnNob2d1bmF0ZUZhdm9yfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cImV2YWwtc3RhdFwiPjxzcGFuPkpva2FtYWNoaSBUaWVyPC9zcGFuPjxzdHJvbmc+VGllciAke3RpZXJ9PC9zdHJvbmc+PC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZXZhbC1zdGF0XCI+PHNwYW4+TGVkZ2VyIFNjb3JlPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5zY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICBgO1xuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QixNQUFBQSxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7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QUEsSUFDQSxTQUFTO0FBQUEsRUFDWDtBQUVBLFdBQVMsc0JBQTRCO0FBQ25DLFVBQU0sSUFBSSxXQUFXO0FBQ3JCLE1BQUUsU0FBUyxNQUFNO0FBQ2pCLE1BQUUsUUFBUSxNQUFNO0FBQ2hCLE1BQUUsT0FBTyxNQUFNO0FBQ2YsTUFBRSxTQUFTLE1BQU07QUFDakIsTUFBRSxjQUFjLE1BQU07QUFDdEIsTUFBRSxlQUFlLE1BQU07QUFDdkIsTUFBRSxpQkFBaUIsTUFBTTtBQUN6QixNQUFFLGlCQUFpQixNQUFNO0FBQ3pCLE1BQUUsZ0JBQWdCLE1BQU07QUFDeEIsTUFBRSxjQUFjLE1BQU07QUFDdEIsTUFBRSxnQkFBZ0IsTUFBTTtBQUN4QixNQUFFLGdCQUFnQixNQUFNO0FBQ3hCLE1BQUUsUUFBUSxNQUFNLFdBQVcsYUFBYSxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssS0FBSyxLQUFLLElBQUksTUFBTSxnQkFBZ0IsTUFBTSxnQkFBZ0IsTUFBTSxhQUFhLElBQUksRUFBRSxDQUFDO0FBQUEsRUFDbko7QUFFQSxTQUFPLE9BQU87QUFHZCxXQUFTLE9BQU8sTUFBTSxLQUFLLE1BQU07QUFDL0IsUUFBSSxPQUFPLEtBQUs7QUFBQSxFQUNsQixDQUFDO0FBQ0QsTUFBSSxPQUFPLEtBQUs7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiY2xhbXAiLCAic3RhdGUiLCAiUGhhc2VyIiwgInN0YXRlIiwgInN0YXRlIiwgIlBoYXNlciJdCn0K
