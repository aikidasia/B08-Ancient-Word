(() => {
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
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.62,
        muteStorageKey: "interwar_shockwave_muted",
        defaultSfxMinGapMs: 55
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_interwar.mp3",
        ticker: "assets/audio/sfx_ticker.wav",
        select: "assets/audio/sfx_select.wav",
        lever: "assets/audio/sfx_lever.wav",
        telegram: "assets/audio/sfx_telegram.wav",
        alarm: "assets/audio/sfx_alarm.wav",
        victory: "assets/audio/sfx_victory.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, fadeMs: 600 });
      }
    }
    play(key, volume = 1) {
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // src/data.ts
  var NATION_ORDER = ["USA", "DEU", "GBR", "FRA", "LAT"];
  var MONTH_NAMES = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC"
  ];
  var TARIFF_HINTS = {
    open: "+Global trade & partner exports",
    moderate: "Balanced revenue tariff",
    wall: "Slashes trade arcs; triggers retaliation"
  };
  var MONETARY_HINTS = {
    gold: "Deflationary peg; high bank stress",
    managed: "Moderate credit accommodation",
    devalue: "Cuts unemployment; boosts exports"
  };
  var FISCAL_HINTS = {
    austerity: "Cuts deficit; deepens joblessness",
    neutral: "Baseline public spending",
    works: "Strong jobs & stability stimulus"
  };
  function createInitialNations() {
    return {
      USA: {
        id: "USA",
        name: "United States",
        shortName: "USA",
        role: "Wall Street Creditor & Industrial Core",
        mapX: 0.22,
        mapY: 0.37,
        unemployment: 5.2,
        stability: 84,
        tradeOutput: 100,
        debtStress: 28,
        policy: { tariff: "moderate", monetary: "gold", fiscal: "austerity" },
        collapsed: false,
        collapseLockMonths: 0,
        brief: "Wall Street crash recalls short-term credit from Europe and weakens global import demand."
      },
      DEU: {
        id: "DEU",
        name: "Germany",
        shortName: "DEU",
        role: "War-Debt Borrower & Industrial Hub",
        mapX: 0.86,
        mapY: 0.27,
        unemployment: 9.4,
        stability: 64,
        tradeOutput: 96,
        debtStress: 58,
        policy: { tariff: "moderate", monetary: "gold", fiscal: "austerity" },
        collapsed: false,
        collapseLockMonths: 0,
        brief: "Reliant on US short-term Dawes/Young loans; banking freezes rapidly fuel political extremism."
      },
      GBR: {
        id: "GBR",
        name: "Great Britain",
        shortName: "GBR",
        role: "Sterling Finance & Imperial Trade Hub",
        mapX: 0.66,
        mapY: 0.16,
        unemployment: 8.6,
        stability: 80,
        tradeOutput: 98,
        debtStress: 34,
        policy: { tariff: "open", monetary: "gold", fiscal: "austerity" },
        collapsed: false,
        collapseLockMonths: 0,
        brief: "Overvalued Gold Standard parity squeezes British exports and exposes London gold reserves."
      },
      FRA: {
        id: "FRA",
        name: "France",
        shortName: "FRA",
        role: "Gold Bloc Anchor & Continental Power",
        mapX: 0.72,
        mapY: 0.5,
        unemployment: 4.5,
        stability: 78,
        tradeOutput: 98,
        debtStress: 22,
        policy: { tariff: "moderate", monetary: "gold", fiscal: "neutral" },
        collapsed: false,
        collapseLockMonths: 0,
        brief: "Massive gold reserves cushion early shocks, but clinging to gold hurts if rivals devalue."
      },
      LAT: {
        id: "LAT",
        name: "Latin America",
        shortName: "LAT",
        role: "Commodity Exporters (Coffee, Wheat, Tin)",
        mapX: 0.43,
        mapY: 0.75,
        unemployment: 7,
        stability: 70,
        tradeOutput: 100,
        debtStress: 48,
        policy: { tariff: "open", monetary: "gold", fiscal: "neutral" },
        collapsed: false,
        collapseLockMonths: 0,
        brief: "Heavily exposed to collapsing raw-material prices, foreign tariffs, and dollar debt service."
      }
    };
  }
  function createInitialLinks() {
    return [
      { id: "usa-deu", from: "USA", to: "DEU", label: "War-Debt Credit & Machinery", baseWeight: 1.15, volume: 96, blocked: false, arcCurve: -0.14 },
      { id: "usa-gbr", from: "USA", to: "GBR", label: "Transatlantic Capital & Goods", baseWeight: 1.2, volume: 100, blocked: false, arcCurve: -0.18 },
      { id: "usa-lat", from: "USA", to: "LAT", label: "Commodities & Dollar Loans", baseWeight: 1.1, volume: 100, blocked: false, arcCurve: -0.15 },
      { id: "gbr-deu", from: "GBR", to: "DEU", label: "European Banking & Steel", baseWeight: 1, volume: 96, blocked: false, arcCurve: -0.1 },
      { id: "gbr-fra", from: "GBR", to: "FRA", label: "Channel Trade & Gold Flows", baseWeight: 0.95, volume: 98, blocked: false, arcCurve: 0.14 },
      { id: "deu-fra", from: "DEU", to: "FRA", label: "Reparations & Coal/Steel", baseWeight: 0.95, volume: 95, blocked: false, arcCurve: 0.12 },
      { id: "gbr-lat", from: "GBR", to: "LAT", label: "Sterling Commodities & Shipping", baseWeight: 1, volume: 98, blocked: false, arcCurve: 0.16 }
    ];
  }
  function formatDate(year, month) {
    return `${MONTH_NAMES[(month - 1) % 12]} ${year}`;
  }
  function getScheduledCrisis(state) {
    const { year, month, triggeredEvents } = state;
    const dateLabel = formatDate(year, month);
    if (year === 1930 && month === 6 && !triggeredEvents.includes("smoot_hawley")) {
      return {
        id: "smoot_hawley",
        title: "Smoot-Hawley Tariff Bill Reaches Desk",
        dateLabel,
        body: "Amid falling US farm prices, Congress passes sweeping tariff hikes on 20,000 imported goods. Over 1,000 economists warn of a retaliatory trade war that will shatter global commerce.",
        choices: [
          {
            id: "sign_wall",
            label: "Enact Smoot-Hawley Tariff Wall",
            effectSummary: "USA -> Tariff Wall | Global Trade -12 | Sparks European retaliation",
            apply: (s) => {
              s.nations.USA.policy.tariff = "wall";
              s.nations.USA.unemployment = Math.max(2, s.nations.USA.unemployment - 0.8);
              s.nations.LAT.tradeOutput = Math.max(20, s.nations.LAT.tradeOutput - 14);
              s.nations.DEU.tradeOutput = Math.max(20, s.nations.DEU.tradeOutput - 10);
              s.commodityIndex = Math.max(25, s.commodityIndex - 12);
              return "SMOOT-HAWLEY SIGNED: US ERECTS TARIFF WALL \u2014 TRADING PARTNERS THREATEN RETALIATION";
            }
          },
          {
            id: "veto_open",
            label: "Veto Bill & Convene Geneva Tariff Truce",
            effectSummary: "USA -> Open Trade | Influence -15 | Global Trade +6",
            apply: (s) => {
              s.nations.USA.policy.tariff = "open";
              s.influence = Math.max(0, s.influence - 15);
              s.nations.LAT.tradeOutput = Math.min(120, s.nations.LAT.tradeOutput + 6);
              s.nations.USA.stability = Math.max(10, s.nations.USA.stability - 4);
              return "GENEVA TARIFF TRUCE: US VETOES SMOOT-HAWLEY \u2014 ATLANTIC TRADE LANES REMAIN OPEN";
            }
          }
        ]
      };
    }
    if (year === 1931 && month === 5 && !triggeredEvents.includes("creditanstalt")) {
      return {
        id: "creditanstalt",
        title: "Central European Banking Panic",
        dateLabel,
        body: "Vienna\u2019s Creditanstalt collapses, triggering a ferocious bank run across Germany. Short-term Wall Street loans are being pulled overnight, threatening German solvency and democratic order.",
        choices: [
          {
            id: "moratorium",
            label: "Declare War-Debt Moratorium & Liquidity Bridge",
            effectSummary: "DEU Debt Stress -20, Stability +10 | Influence -20",
            apply: (s) => {
              s.influence = Math.max(0, s.influence - 20);
              s.nations.DEU.debtStress = Math.max(10, s.nations.DEU.debtStress - 20);
              s.nations.DEU.stability = Math.min(100, s.nations.DEU.stability + 10);
              s.nations.DEU.unemployment = Math.max(3, s.nations.DEU.unemployment - 2.2);
              return "HOOVER-STYLE MORATORIUM: EMERGENCY CREDIT BRIDGE HALTS GERMAN BANK RUN";
            }
          },
          {
            id: "austerity_freeze",
            label: "Enforce Gold Parity & Emergency Austerity",
            effectSummary: "DEU -> Rigid Gold + Austerity | DEU Unemp +5%, Stability -14",
            apply: (s) => {
              s.nations.DEU.policy.monetary = "gold";
              s.nations.DEU.policy.fiscal = "austerity";
              s.nations.DEU.unemployment = Math.min(45, s.nations.DEU.unemployment + 5);
              s.nations.DEU.stability = Math.max(0, s.nations.DEU.stability - 14);
              s.nations.GBR.debtStress = Math.min(100, s.nations.GBR.debtStress + 10);
              return "DANATBANK CLOSES: GERMAN CREDIT FREEZE SENDS UNEMPLOYMENT SURGING";
            }
          }
        ]
      };
    }
    if (year === 1931 && month === 9 && !triggeredEvents.includes("sterling_crisis")) {
      return {
        id: "sterling_crisis",
        title: "Run on the Bank of England",
        dateLabel,
        body: "Gold drains rapidly from London vaults as European banks scramble for bullion. Britain faces a historic choice: abandon the Gold Standard or slash wages and public budgets to defend sterling.",
        choices: [
          {
            id: "leave_gold",
            label: "Suspend Gold Standard & Float Sterling",
            effectSummary: "GBR -> Off Gold | GBR Unemp -3%, Exports +8 | FRA Gold Bloc pressure",
            apply: (s) => {
              s.nations.GBR.policy.monetary = "devalue";
              s.nations.GBR.unemployment = Math.max(2, s.nations.GBR.unemployment - 3);
              s.nations.GBR.tradeOutput = Math.min(120, s.nations.GBR.tradeOutput + 8);
              s.nations.GBR.stability = Math.min(100, s.nations.GBR.stability + 6);
              if (s.nations.FRA.policy.monetary === "gold") {
                s.nations.FRA.tradeOutput = Math.max(20, s.nations.FRA.tradeOutput - 6);
              }
              return "BRITAIN EXITS GOLD STANDARD: STERLING DEVALUATION SPARKS EXPORT RELIEF";
            }
          },
          {
            id: "defend_gold",
            label: "Defend Gold Parity with Steep Rate Hikes",
            effectSummary: "GBR -> Rigid Gold + Austerity | GBR Unemp +4%, Stability -10",
            apply: (s) => {
              s.nations.GBR.policy.monetary = "gold";
              s.nations.GBR.policy.fiscal = "austerity";
              s.nations.GBR.unemployment = Math.min(45, s.nations.GBR.unemployment + 4);
              s.nations.GBR.stability = Math.max(0, s.nations.GBR.stability - 10);
              return "BANK OF ENGLAND HIKES RATES: BRUTAL DEFLATION SQUEEZES BRITISH INDUSTRY";
            }
          }
        ]
      };
    }
    if (year === 1932 && month === 7 && !triggeredEvents.includes("commodity_crash")) {
      return {
        id: "commodity_crash",
        title: "Global Commodity Price Collapse",
        dateLabel,
        body: "Coffee, wheat, tin, and nitrate prices plunge to half their 1929 value. Latin American exporters face sovereign default unless creditor nations lower barriers or restructure debts.",
        choices: [
          {
            id: "stabilize_commodities",
            label: "Coordinate Commodity Credit & Open Markets",
            effectSummary: "LAT -> Off Gold + Public Works | Commodity Index +14 | Influence -15",
            apply: (s) => {
              s.influence = Math.max(0, s.influence - 15);
              s.commodityIndex = Math.min(115, s.commodityIndex + 14);
              s.nations.LAT.policy.monetary = "devalue";
              s.nations.LAT.policy.fiscal = "works";
              s.nations.LAT.stability = Math.min(100, s.nations.LAT.stability + 10);
              s.nations.LAT.unemployment = Math.max(3, s.nations.LAT.unemployment - 2.5);
              return "COMMODITY ACCORD SIGNED: DEBT RELIEF STABILIZES LATIN AMERICAN EXPORTERS";
            }
          },
          {
            id: "default_wave",
            label: "Leave Exporters to Market Deflation",
            effectSummary: "Commodity Index -15 | LAT Stability -15, Trade -14",
            apply: (s) => {
              s.commodityIndex = Math.max(20, s.commodityIndex - 15);
              s.nations.LAT.stability = Math.max(0, s.nations.LAT.stability - 15);
              s.nations.LAT.tradeOutput = Math.max(15, s.nations.LAT.tradeOutput - 14);
              s.nations.LAT.unemployment = Math.min(45, s.nations.LAT.unemployment + 4.5);
              return "COMMODITY CRASH: COFFEE & WHEAT PLUNGE \u2014 SOVEREIGN DEFAULTS SPREAD";
            }
          }
        ]
      };
    }
    if (year === 1933 && month === 6 && !triggeredEvents.includes("london_conference")) {
      return {
        id: "london_conference",
        title: "London World Economic Conference",
        dateLabel,
        body: "Delegates from 66 nations gather to end beggar-thy-neighbor policies. Will the great powers coordinate counter-cyclical recovery and currency reflation, or splinter into rival blocs?",
        choices: [
          {
            id: "coordinated_reflation",
            label: "Launch Coordinated Reflation & Public Works",
            effectSummary: "USA & FRA -> Public Works | All Nations Stability +6 | Influence -20",
            apply: (s) => {
              s.influence = Math.max(0, s.influence - 20);
              s.nations.USA.policy.monetary = "devalue";
              s.nations.USA.policy.fiscal = "works";
              if (!s.nations.FRA.collapsed) {
                s.nations.FRA.policy.fiscal = "works";
              }
              for (const id of NATION_ORDER) {
                if (!s.nations[id].collapsed) {
                  s.nations[id].stability = Math.min(100, s.nations[id].stability + 6);
                  s.nations[id].tradeOutput = Math.min(125, s.nations[id].tradeOutput + 5);
                }
              }
              return "LONDON RECOVERY PACT: COORDINATED PUBLIC WORKS LIFT GLOBAL DEMAND";
            }
          },
          {
            id: "rival_blocs",
            label: "Conference Collapses into Rival Currency Blocs",
            effectSummary: "FRA -> Tariff Wall | Global Trade -8 | Influence +15",
            apply: (s) => {
              s.influence = Math.min(100, s.influence + 15);
              s.nations.FRA.policy.tariff = "wall";
              s.nations.USA.tradeOutput = Math.max(20, s.nations.USA.tradeOutput - 6);
              s.nations.GBR.tradeOutput = Math.max(20, s.nations.GBR.tradeOutput - 6);
              return "LONDON CONFERENCE FAILS: NATIONS RETREAT INTO PROTECTIONIST BLOCS";
            }
          }
        ]
      };
    }
    const wallCount = NATION_ORDER.filter((id) => state.nations[id].policy.tariff === "wall").length;
    if (wallCount >= 2 && !triggeredEvents.includes("tariff_spiral") && state.monthsElapsed >= 12) {
      return {
        id: "tariff_spiral",
        title: "Retaliatory Tariff Spiral!",
        dateLabel,
        body: "Beggar-thy-neighbor tariff walls have provoked tit-for-tat import quotas across the Atlantic. Merchant shipping sits idle in harbor as bilateral trade arcs fracture.",
        choices: [
          {
            id: "rollback_tariffs",
            label: "Broker Reciprocal Tariff Reductions",
            effectSummary: "Shifts Tariff Walls to Moderate | Influence -20 | Trade recovers",
            apply: (s) => {
              s.influence = Math.max(0, s.influence - 20);
              for (const id of NATION_ORDER) {
                if (!s.nations[id].collapsed && s.nations[id].policy.tariff === "wall") {
                  s.nations[id].policy.tariff = "moderate";
                }
              }
              return "RECIPROCAL TRADE ACCORD: RETALIATORY TARIFF WALLS ROLLED BACK";
            }
          },
          {
            id: "endure_spiral",
            label: "Accept Protectionist Retaliation",
            effectSummary: "All nations Trade Output -8 | Commodity Index -10",
            apply: (s) => {
              s.commodityIndex = Math.max(15, s.commodityIndex - 10);
              for (const id of NATION_ORDER) {
                s.nations[id].tradeOutput = Math.max(15, s.nations[id].tradeOutput - 8);
              }
              return "GLOBAL TRADE SPIRAL: RETALIATORY QUOTAS STRANGLE WORLD SHIPPING";
            }
          }
        ]
      };
    }
    return null;
  }

  // src/mapRenderer.ts
  var CROP = { x0: 0.22, y0: 0.08, x1: 0.94, y1: 0.94 };
  var MapRenderer = class {
    canvas;
    ctx;
    bgImg;
    bgLoaded = false;
    cssW = 800;
    cssH = 500;
    dpr = 1;
    mapRect = { x: 0, y: 0, w: 800, h: 500 };
    nodePositions = {
      USA: { x: 0, y: 0, r: 34 },
      DEU: { x: 0, y: 0, r: 34 },
      GBR: { x: 0, y: 0, r: 34 },
      FRA: { x: 0, y: 0, r: 34 },
      LAT: { x: 0, y: 0, r: 34 }
    };
    hoverNation = null;
    onSelect;
    resizeObserver = null;
    constructor(canvas, onSelect) {
      this.canvas = canvas;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("2D canvas context unavailable");
      this.ctx = ctx;
      this.onSelect = onSelect;
      this.bgImg = new Image();
      this.bgImg.onload = () => {
        this.bgLoaded = true;
      };
      this.bgImg.src = "assets/art_deco_map_bg.png";
      this.bindEvents();
      this.resize();
    }
    bindEvents() {
      this.canvas.addEventListener("pointerdown", this.handlePointerDown);
      this.canvas.addEventListener("pointermove", this.handlePointerMove);
      this.canvas.addEventListener("pointerleave", this.handlePointerLeave);
      window.addEventListener("resize", this.resize);
      if (typeof ResizeObserver !== "undefined" && this.canvas.parentElement) {
        this.resizeObserver = new ResizeObserver(() => this.resize());
        this.resizeObserver.observe(this.canvas.parentElement);
      }
    }
    dispose() {
      this.canvas.removeEventListener("pointerdown", this.handlePointerDown);
      this.canvas.removeEventListener("pointermove", this.handlePointerMove);
      this.canvas.removeEventListener("pointerleave", this.handlePointerLeave);
      window.removeEventListener("resize", this.resize);
      this.resizeObserver?.disconnect();
    }
    resize = () => {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      this.cssW = Math.max(200, Math.floor(rect.width));
      this.cssH = Math.max(180, Math.floor(rect.height));
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this.cssW * this.dpr);
      this.canvas.height = Math.floor(this.cssH * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      const padX = Math.max(36, this.cssW * 0.06);
      const padY = Math.max(34, this.cssH * 0.07);
      this.mapRect = {
        x: padX,
        y: padY,
        w: Math.max(120, this.cssW - padX * 2),
        h: Math.max(120, this.cssH - padY * 2 - 16)
        // leave room for bottom-left legend
      };
    };
    hitTest(clientX, clientY) {
      const rect = this.canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let best = null;
      let bestDist = Infinity;
      for (const id of NATION_ORDER) {
        const p = this.nodePositions[id];
        const hitRadius = Math.max(p.r + 12, 44);
        const d = Math.hypot(x - p.x, y - p.y);
        if (d <= hitRadius && d < bestDist) {
          best = id;
          bestDist = d;
        }
      }
      return best;
    }
    handlePointerDown = (e) => {
      const hit = this.hitTest(e.clientX, e.clientY);
      if (hit) {
        this.onSelect(hit);
      }
    };
    handlePointerMove = (e) => {
      const hit = this.hitTest(e.clientX, e.clientY);
      this.hoverNation = hit;
      this.canvas.style.cursor = hit ? "pointer" : "default";
    };
    handlePointerLeave = () => {
      this.hoverNation = null;
      this.canvas.style.cursor = "default";
    };
    render(state, animTimeSec) {
      const ctx = this.ctx;
      const w = this.cssW;
      const h = this.cssH;
      ctx.fillStyle = "#0b121e";
      ctx.fillRect(0, 0, w, h);
      if (this.bgLoaded && this.bgImg.naturalWidth > 0) {
        const iw = this.bgImg.naturalWidth;
        const ih = this.bgImg.naturalHeight;
        const sx = iw * CROP.x0;
        const sy = ih * CROP.y0;
        const sw = iw * (CROP.x1 - CROP.x0);
        const sh = ih * (CROP.y1 - CROP.y0);
        const srcAspect = sw / sh;
        const dstAspect = w / h;
        let drawW = w;
        let drawH = h;
        let drawX = 0;
        let drawY = 0;
        if (dstAspect > srcAspect) {
          drawW = w;
          drawH = w / srcAspect;
          drawY = (h - drawH) * 0.5;
        } else {
          drawH = h;
          drawW = h * srcAspect;
          drawX = (w - drawW) * 0.5;
        }
        ctx.save();
        ctx.globalAlpha = 0.92;
        ctx.drawImage(this.bgImg, sx, sy, sw, sh, drawX, drawY, drawW, drawH);
        ctx.restore();
      }
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      vig.addColorStop(0, "rgba(11, 18, 30, 0.04)");
      vig.addColorStop(1, "rgba(6, 10, 18, 0.55)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(201, 162, 75, 0.28)";
      ctx.lineWidth = 1;
      ctx.strokeRect(8.5, 8.5, w - 17, h - 17);
      const dialR = Math.max(24, Math.min(36, Math.min(w, h) * 0.072));
      for (const id of NATION_ORDER) {
        const n = state.nations[id];
        this.nodePositions[id] = {
          x: this.mapRect.x + n.mapX * this.mapRect.w,
          y: this.mapRect.y + n.mapY * this.mapRect.h,
          r: dialR
        };
      }
      for (const link of state.links) {
        this.drawTradeArc(ctx, link, state, animTimeSec);
      }
      for (const id of NATION_ORDER) {
        const n = state.nations[id];
        const pos = this.nodePositions[id];
        const isSelected = state.selectedNation === id;
        const isHover = this.hoverNation === id;
        this.drawNationDial(ctx, n, pos.x, pos.y, pos.r, isSelected, isHover, animTimeSec);
      }
    }
    drawTradeArc(ctx, link, state, t) {
      const a = this.nodePositions[link.from];
      const b = this.nodePositions[link.to];
      const mx = (a.x + b.x) * 0.5;
      const my = (a.y + b.y) * 0.5;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.hypot(dx, dy) || 1;
      const nx = -dy / dist;
      const ny = dx / dist;
      const cpx = mx + nx * dist * link.arcCurve;
      const cpy = my + ny * dist * link.arcCurve;
      const isHighlighted = state.selectedNation === link.from || state.selectedNation === link.to;
      const normVol = Math.max(0.08, Math.min(1.2, link.volume / 100));
      let color = "#38c998";
      let glow = "rgba(56, 201, 152, 0.24)";
      if (link.blocked || link.volume < 42) {
        color = "#e04a3f";
        glow = "rgba(224, 74, 63, 0.25)";
      } else if (link.volume < 74) {
        color = "#e8b84b";
        glow = "rgba(232, 184, 75, 0.24)";
      }
      const lineW = (1.6 + normVol * 3.4) * (isHighlighted ? 1.2 : 0.92);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cpx, cpy, b.x, b.y);
      ctx.strokeStyle = glow;
      ctx.lineWidth = lineW + 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.quadraticCurveTo(cpx, cpy, b.x, b.y);
      ctx.strokeStyle = color;
      ctx.lineWidth = lineW;
      ctx.globalAlpha = isHighlighted ? 0.96 : 0.68;
      if (link.blocked) {
        ctx.setLineDash([7, 6]);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      const pulseCount = link.blocked ? 1 : 2;
      const speed = (0.14 + normVol * 0.22) * (state.paused ? 0.25 : 1);
      for (let i = 0; i < pulseCount; i++) {
        const u = (t * speed + i / pulseCount + link.from.charCodeAt(0) % 7 * 0.13) % 1;
        const inv = 1 - u;
        const px = inv * inv * a.x + 2 * inv * u * cpx + u * u * b.x;
        const py = inv * inv * a.y + 2 * inv * u * cpy + u * u * b.y;
        ctx.beginPath();
        ctx.arc(px, py, isHighlighted ? 3.5 : 2.6, 0, Math.PI * 2);
        ctx.fillStyle = link.blocked ? "#ff9c94" : "#fff4d4";
        ctx.globalAlpha = isHighlighted ? 0.95 : 0.78;
        ctx.fill();
      }
      if (link.blocked) {
        const midX = 0.25 * a.x + 0.5 * cpx + 0.25 * b.x;
        const midY = 0.25 * a.y + 0.5 * cpy + 0.25 * b.y;
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = "#5e1411";
        ctx.strokeStyle = "#ff7a70";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.rect(midX - 6, midY - 6, 12, 12);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(midX - 3, midY - 3);
        ctx.lineTo(midX + 3, midY + 3);
        ctx.moveTo(midX + 3, midY - 3);
        ctx.lineTo(midX - 3, midY + 3);
        ctx.stroke();
      }
      ctx.restore();
    }
    drawNationDial(ctx, n, x, y, r, isSelected, isHover, t) {
      ctx.save();
      if (isSelected || isHover) {
        const pulse = isSelected ? 1 + Math.sin(t * 4) * 0.08 : 1.03;
        ctx.beginPath();
        ctx.arc(x, y, (r + 9) * pulse, 0, Math.PI * 2);
        ctx.strokeStyle = isSelected ? "rgba(232, 199, 117, 0.85)" : "rgba(232, 199, 117, 0.42)";
        ctx.lineWidth = isSelected ? 2.2 : 1.4;
        ctx.setLineDash([6, 4]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.beginPath();
      ctx.arc(x, y + 3, r + 3, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.52)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fillStyle = n.collapsed ? "#2a1013" : "#111b2b";
      ctx.fill();
      ctx.strokeStyle = isSelected ? "#f4d98d" : n.collapsed ? "#e04a3f" : "#c9a24b";
      ctx.lineWidth = isSelected ? 2.6 : 1.8;
      ctx.stroke();
      const startAngle = -Math.PI * 0.5;
      const stabFrac = Math.max(0.02, n.stability / 100);
      const stabColor = n.stability < 30 ? "#e04a3f" : n.stability < 55 ? "#e8b84b" : "#38c998";
      ctx.beginPath();
      ctx.arc(x, y, r - 4, startAngle, startAngle + Math.PI * 2 * stabFrac);
      ctx.strokeStyle = stabColor;
      ctx.lineWidth = 3.2;
      ctx.stroke();
      const unempFrac = Math.min(1, n.unemployment / 35);
      const unempColor = n.unemployment > 22 ? "#e04a3f" : n.unemployment > 13 ? "#e8b84b" : "#7ac9b0";
      ctx.beginPath();
      ctx.arc(x, y, r - 9, Math.PI * 0.78, Math.PI * 0.78 + Math.PI * 1.44 * unempFrac);
      ctx.strokeStyle = unempColor;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.fillStyle = "#f3ead6";
      ctx.font = `700 ${Math.round(r * 0.42)}px SpaceMono, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(n.shortName, x, y - r * 0.14);
      ctx.fillStyle = unempColor;
      ctx.font = `700 ${Math.round(r * 0.3)}px SpaceMono, monospace`;
      ctx.fillText(`${n.unemployment.toFixed(0)}%`, x, y + r * 0.27);
      const tags = [];
      if (n.collapsed) {
        tags.push("COLLAPSED");
      } else {
        if (n.policy.tariff === "wall") tags.push("WALL");
        if (n.policy.monetary === "gold") tags.push("GOLD");
        else if (n.policy.monetary === "devalue") tags.push("FLOAT");
        if (n.policy.fiscal === "works") tags.push("WORKS");
      }
      const tagText = tags.slice(0, 2).join(" \xB7 ") || "NEUTRAL";
      ctx.font = "700 9.5px SpaceMono, monospace";
      const textW = ctx.measureText(tagText).width;
      const pillW = textW + 12;
      const pillH = 15;
      const pillX = x - pillW * 0.5;
      const pillY = y + r + 5;
      ctx.fillStyle = n.collapsed ? "rgba(130, 24, 20, 0.94)" : n.policy.tariff === "wall" ? "rgba(92, 34, 24, 0.92)" : "rgba(12, 20, 34, 0.88)";
      ctx.strokeStyle = n.collapsed ? "#ff7a70" : "rgba(201, 162, 75, 0.65)";
      ctx.lineWidth = 1;
      ctx.fillRect(pillX, pillY, pillW, pillH);
      ctx.strokeRect(pillX, pillY, pillW, pillH);
      ctx.fillStyle = n.collapsed ? "#ffdedc" : "#f3ead6";
      ctx.fillText(tagText, x, pillY + pillH * 0.5 + 0.5);
      ctx.restore();
    }
  };

  // src/simulation.ts
  var alertCounter = 1;
  var POLICY_SHIFT_COST = 10;
  function createInitialState() {
    const nations = createInitialNations();
    const links = createInitialLinks();
    const state = {
      screen: "title",
      year: 1929,
      month: 10,
      monthsElapsed: 0,
      maxMonths: 86,
      // Oct 1929 -> Dec 1936
      paused: false,
      speed: 1,
      influence: 100,
      globalTrade: 100,
      avgUnemployment: 6.9,
      globalStability: 75,
      commodityIndex: 100,
      selectedNation: "USA",
      nations,
      links,
      activeCrisis: null,
      triggeredEvents: [],
      score: 0,
      grade: "B",
      verdict: "",
      collapseReason: null,
      ticker: [
        { text: "OCT 1929 \xB7 WALL STREET CRASHES \u2014 DJIA PLUNGES AS MARGIN CALLS SWEEP NEW YORK", tone: "crit" },
        { text: "GENEVA DESK \xB7 LEAGUE OF NATIONS MONITORS GERMAN WAR-DEBT LOANS & ATLANTIC TRADE", tone: "neutral" },
        { text: "COMMODITIES \xB7 WHEAT & COFFEE MARKETS BRACE FOR FALLING IMPORT DEMAND", tone: "neutral" },
        { text: "GOLD STANDARD \xB7 LONDON & PARIS DEFEND BULLION PARITY AMID CREDIT TIGHTENING", tone: "neutral" }
      ],
      lastAlert: null
    };
    recomputeAggregates(state);
    return state;
  }
  function pushTicker(state, text, tone = "neutral") {
    state.ticker.unshift({ text, tone });
    if (state.ticker.length > 10) {
      state.ticker.length = 10;
    }
  }
  function setAlert(state, text, crit = false) {
    state.lastAlert = { text, crit, id: alertCounter++ };
  }
  function applyPolicyChange(state, nationId, lever, value) {
    const nation = state.nations[nationId];
    if (!nation) return { ok: false, reason: "Unknown nation" };
    if (nation.collapsed) {
      setAlert(state, `${nation.name} government collapsed \u2014 policy locked (${nation.collapseLockMonths}m)`, true);
      return { ok: false, reason: "Government collapsed" };
    }
    if (nation.policy[lever] === value) {
      return { ok: false, reason: "Already active" };
    }
    if (state.influence < POLICY_SHIFT_COST) {
      setAlert(state, `Need ${POLICY_SHIFT_COST} League Influence to shift policy`, false);
      return { ok: false, reason: "Insufficient influence" };
    }
    state.influence = Math.max(0, state.influence - POLICY_SHIFT_COST);
    if (lever === "tariff") {
      nation.policy.tariff = value;
      const label = value === "wall" ? "TARIFF WALL" : value === "open" ? "OPEN TRADE" : "MODERATE TARIFFS";
      pushTicker(
        state,
        `${formatDate(state.year, state.month)} \xB7 ${nation.shortName} ADOPTS ${label}`,
        value === "wall" ? "crit" : value === "open" ? "good" : "neutral"
      );
    } else if (lever === "monetary") {
      nation.policy.monetary = value;
      const label = value === "gold" ? "RIGID GOLD STANDARD" : value === "devalue" ? "OFF-GOLD DEVALUATION" : "MANAGED FLOAT";
      pushTicker(
        state,
        `${formatDate(state.year, state.month)} \xB7 ${nation.shortName} SHIFTS TO ${label}`,
        value === "devalue" ? "good" : value === "gold" ? "crit" : "neutral"
      );
    } else {
      nation.policy.fiscal = value;
      const label = value === "works" ? "PUBLIC WORKS STIMULUS" : value === "austerity" ? "BUDGET AUSTERITY" : "NEUTRAL BUDGET";
      pushTicker(
        state,
        `${formatDate(state.year, state.month)} \xB7 ${nation.shortName} ENACTS ${label}`,
        value === "works" ? "good" : value === "austerity" ? "crit" : "neutral"
      );
    }
    recomputeAggregates(state);
    return { ok: true };
  }
  function resolveCrisis(state, choiceIndex) {
    if (!state.activeCrisis) return false;
    const choice = state.activeCrisis.choices[choiceIndex];
    if (!choice) return false;
    const headline = choice.apply(state);
    pushTicker(state, `${formatDate(state.year, state.month)} \xB7 ${headline}`, "neutral");
    setAlert(state, headline, false);
    state.activeCrisis = null;
    state.paused = false;
    recomputeAggregates(state);
    return true;
  }
  function stepMonth(state) {
    if (state.screen !== "playing" || state.activeCrisis) {
      return { crisisTriggered: false, collapseTriggered: false, ended: false };
    }
    state.monthsElapsed += 1;
    state.month += 1;
    if (state.month > 12) {
      state.month = 1;
      state.year += 1;
    }
    state.influence = Math.min(100, state.influence + 5.5);
    const t = state.monthsElapsed;
    const shockIntensity = t <= 18 ? 1.05 : t <= 36 ? 0.85 : t <= 54 ? 0.5 : 0.28;
    let wallCount = 0;
    let devalueCount = 0;
    let openCount = 0;
    for (const id of NATION_ORDER) {
      const p = state.nations[id].policy;
      if (p.tariff === "wall") wallCount++;
      if (p.tariff === "open") openCount++;
      if (p.monetary === "devalue") devalueCount++;
    }
    const commodityTarget = clamp(
      102 - wallCount * 14 + openCount * 5 - (state.avgUnemployment - 7) * 1.4 - shockIntensity * 14,
      20,
      120
    );
    state.commodityIndex += (commodityTarget - state.commodityIndex) * 0.14;
    for (const link of state.links) {
      const a = state.nations[link.from];
      const b = state.nations[link.to];
      let tariffFactor = 1;
      if (a.policy.tariff === "wall") tariffFactor *= 0.54;
      else if (a.policy.tariff === "open") tariffFactor *= 1.09;
      if (b.policy.tariff === "wall") tariffFactor *= 0.54;
      else if (b.policy.tariff === "open") tariffFactor *= 1.09;
      const collapsePenalty = (a.collapsed ? 0.65 : 1) * (b.collapsed ? 0.65 : 1);
      const demandFactor = clamp(1.12 - (a.unemployment + b.unemployment) / 2 * 0.015, 0.45, 1.15);
      const commodityBoost = link.from === "LAT" || link.to === "LAT" ? state.commodityIndex / 100 : 1;
      const targetVol = clamp(100 * tariffFactor * collapsePenalty * demandFactor * commodityBoost, 8, 125);
      link.volume += (targetVol - link.volume) * 0.22;
      link.blocked = a.policy.tariff === "wall" || b.policy.tariff === "wall";
    }
    let collapseTriggered = false;
    const usa = state.nations.USA;
    for (const id of NATION_ORDER) {
      const n = state.nations[id];
      const myLinks = state.links.filter((l) => l.from === id || l.to === id);
      const avgLinkVol = myLinks.reduce((sum, l) => sum + l.volume, 0) / Math.max(1, myLinks.length);
      let exportBonus = 0;
      if (n.policy.monetary === "devalue") exportBonus += 8;
      else if (n.policy.monetary === "gold" && devalueCount >= 2) exportBonus -= 11;
      const tradeTarget = clamp(avgLinkVol + exportBonus, 15, 125);
      n.tradeOutput += (tradeTarget - n.tradeOutput) * 0.2;
      let dUnemp = shockIntensity * 0.72;
      if (n.tradeOutput < 75) {
        dUnemp += (75 - n.tradeOutput) * 0.018;
      } else if (n.tradeOutput > 88) {
        dUnemp -= (n.tradeOutput - 88) * 0.016;
      }
      if (id === "DEU" && (usa.policy.monetary === "gold" || usa.unemployment > 16)) {
        dUnemp += 0.36;
        n.debtStress = clamp(n.debtStress + 0.8, 0, 100);
      }
      if (id === "LAT" && state.commodityIndex < 72) {
        dUnemp += (72 - state.commodityIndex) * 0.014;
      }
      if (n.policy.monetary === "gold") {
        dUnemp += 0.42 + (devalueCount >= 2 ? 0.35 : 0);
        n.debtStress = clamp(n.debtStress + 0.45, 0, 100);
      } else if (n.policy.monetary === "managed") {
        dUnemp -= 0.08;
        n.debtStress = clamp(n.debtStress - 0.15, 0, 100);
      } else {
        dUnemp -= 0.62;
        n.debtStress = clamp(n.debtStress - 0.55, 0, 100);
      }
      if (n.policy.fiscal === "austerity") {
        dUnemp += 0.48;
        n.debtStress = clamp(n.debtStress - 0.6, 0, 100);
      } else if (n.policy.fiscal === "works") {
        const synergy = n.policy.monetary === "devalue" ? 1.35 : n.policy.monetary === "gold" ? 0.65 : 1;
        dUnemp -= 0.78 * synergy;
        n.debtStress = clamp(n.debtStress + 0.35, 0, 100);
      }
      if (n.policy.tariff === "wall") {
        dUnemp += wallCount >= 2 ? 0.28 : -0.06;
      } else if (n.policy.tariff === "open") {
        dUnemp -= 0.12;
      }
      n.unemployment = clamp(n.unemployment + dUnemp, 2.5, 42);
      let dStab = 0;
      if (n.unemployment > 22) dStab -= (n.unemployment - 22) * 0.19;
      else if (n.unemployment > 14) dStab -= (n.unemployment - 14) * 0.09;
      else if (n.unemployment < 10) dStab += 0.75;
      if (n.policy.fiscal === "works") dStab += 0.55;
      if (n.policy.fiscal === "austerity" && n.unemployment > 14) dStab -= 0.55;
      if (n.tradeOutput < 55) dStab -= 0.5;
      if (n.debtStress > 75) dStab -= 0.35;
      if (n.collapsed) {
        n.collapseLockMonths = Math.max(0, n.collapseLockMonths - 1);
        if (n.collapseLockMonths === 0) {
          n.collapsed = false;
          n.stability = 26;
          pushTicker(state, `${formatDate(state.year, state.month)} \xB7 ${n.name.toUpperCase()} FORMS EMERGENCY COALITION GOVERNMENT`, "neutral");
        }
      } else {
        n.stability = clamp(n.stability + dStab, 0, 100);
        if (n.stability < 24 && n.stability > 0 && n.policy.tariff !== "wall" && state.monthsElapsed % 6 === 0) {
          n.policy.tariff = "wall";
          setAlert(state, `${n.name}: Radical pressure forces border tariff closure!`, true);
          pushTicker(state, `${formatDate(state.year, state.month)} \xB7 ${n.shortName} RADICAL FACTIONS FORCE BORDER TARIFF WALL`, "crit");
        }
        if (n.stability <= 0) {
          n.collapsed = true;
          n.collapseLockMonths = 18;
          n.policy.tariff = "wall";
          n.policy.fiscal = "austerity";
          collapseTriggered = true;
          setAlert(state, `GOVERNMENT COLLAPSE IN ${n.name.toUpperCase()}! Autarky imposed.`, true);
          pushTicker(state, `${formatDate(state.year, state.month)} \xB7 CRISIS: ${n.name.toUpperCase()} GOVERNMENT COLLAPSES INTO RADICAL AUTARKY`, "crit");
        }
      }
    }
    recomputeAggregates(state);
    const collapsedCount = NATION_ORDER.filter((id) => state.nations[id].collapsed).length;
    if (collapsedCount >= 3) {
      state.collapseReason = "Three major economies collapsed into radical autarky, shattering the interwar international order.";
      finalizeGame(state);
      return { crisisTriggered: false, collapseTriggered, ended: true };
    }
    if (state.monthsElapsed >= state.maxMonths) {
      finalizeGame(state);
      return { crisisTriggered: false, collapseTriggered, ended: true };
    }
    const crisis = getScheduledCrisis(state);
    if (crisis) {
      state.triggeredEvents.push(crisis.id);
      state.activeCrisis = crisis;
      state.paused = true;
      return { crisisTriggered: true, collapseTriggered, ended: false };
    }
    return { crisisTriggered: false, collapseTriggered, ended: false };
  }
  function recomputeAggregates(state) {
    const linkSum = state.links.reduce((acc, l) => acc + l.volume * l.baseWeight, 0);
    const weightSum = state.links.reduce((acc, l) => acc + l.baseWeight, 0);
    state.globalTrade = Math.round(clamp(linkSum / Math.max(0.01, weightSum), 0, 130));
    let unempSum = 0;
    let stabSum = 0;
    for (const id of NATION_ORDER) {
      unempSum += state.nations[id].unemployment;
      stabSum += state.nations[id].stability;
    }
    state.avgUnemployment = Math.round(unempSum / NATION_ORDER.length * 10) / 10;
    state.globalStability = Math.round(stabSum / NATION_ORDER.length);
    const intactCount = NATION_ORDER.filter((id) => !state.nations[id].collapsed).length;
    const rawScore = state.globalTrade * 4.5 + state.globalStability * 4 + Math.max(0, 32 - state.avgUnemployment) * 9 + intactCount * 45;
    state.score = Math.max(0, Math.round(rawScore));
  }
  function finalizeGame(state) {
    recomputeAggregates(state);
    state.screen = "gameover";
    state.paused = true;
    const intactCount = NATION_ORDER.filter((id) => !state.nations[id].collapsed).length;
    if (state.collapseReason || intactCount <= 2) {
      state.grade = "F";
      state.verdict = "Systemic Global Collapse";
    } else if (state.score >= 920 && state.globalTrade >= 85 && intactCount === 5) {
      state.grade = "S";
      state.verdict = "Golden Recovery & Open Trade";
    } else if (state.score >= 800 && state.globalTrade >= 70 && intactCount >= 4) {
      state.grade = "A";
      state.verdict = "Coordinated Stabilization";
    } else if (state.score >= 670 && intactCount >= 4) {
      state.grade = "B";
      state.verdict = "Uneven Interwar Recovery";
    } else if (state.score >= 520) {
      state.grade = "C";
      state.verdict = "Fragmented Trade Blocs";
    } else {
      state.grade = "D";
      state.verdict = "Deepening Depression";
    }
  }
  function buildPolicyLesson(state) {
    const offGold = NATION_ORDER.filter((id) => state.nations[id].policy.monetary === "devalue").length;
    const works = NATION_ORDER.filter((id) => state.nations[id].policy.fiscal === "works").length;
    const walls = NATION_ORDER.filter((id) => state.nations[id].policy.tariff === "wall").length;
    if (walls >= 2) {
      return "Historical Lesson: Beggar-thy-neighbor tariff walls (like Smoot-Hawley) triggered retaliatory trade contraction, starving exporters of revenue and deepening unemployment worldwide.";
    }
    if (offGold >= 3 && works >= 2) {
      return 'Historical Lesson: Breaking the "Golden Fetters" of the Gold Standard while pairing currency devaluation with counter-cyclical public works and open trade proved the fastest path out of the 1930s slump.';
    }
    if (offGold <= 1) {
      return "Historical Lesson: Clinging to rigid Gold-Standard austerity transmitted deflation across borders and prevented central banks from halting bank runs and mass unemployment.";
    }
    return "Historical Lesson: Managing the 1930s crisis required balancing monetary flexibility (leaving Gold), domestic stimulus (Public Works), and international trade cooperation to preserve democratic stability.";
  }
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  // src/main.ts
  var SECONDS_PER_MONTH_1X = 2;
  var InterwarShockwaveApp = class {
    state;
    renderer;
    sound;
    rafId = 0;
    lastFrameMs = 0;
    animTimeSec = 0;
    monthAccumSec = 0;
    tickerOffsetPx = 0;
    tickerKey = "";
    bestScore = 0;
    toastTimeout = null;
    lastAlertId = 0;
    // Cached DOM references
    elDate = document.getElementById("hud-date");
    elTrade = document.getElementById("hud-trade");
    elUnemp = document.getElementById("hud-unemp");
    elStability = document.getElementById("hud-stability");
    elInfluence = document.getElementById("hud-influence");
    btnPause = document.getElementById("btn-pause");
    btnSpeed1 = document.getElementById("btn-speed-1");
    btnSpeed2 = document.getElementById("btn-speed-2");
    btnMute = document.getElementById("btn-mute");
    btnReset = document.getElementById("btn-reset");
    elNationTabs = document.getElementById("nation-tabs");
    elDossierName = document.getElementById("dossier-name");
    elDossierRole = document.getElementById("dossier-role");
    elDossierBadge = document.getElementById("dossier-badge");
    elDossierBrief = document.getElementById("dossier-brief");
    elBaroUnempVal = document.getElementById("baro-unemp-val");
    elBaroUnempFill = document.getElementById("baro-unemp-fill");
    elBaroStabVal = document.getElementById("baro-stab-val");
    elBaroStabFill = document.getElementById("baro-stab-fill");
    elBaroTradeVal = document.getElementById("baro-trade-val");
    elBaroTradeFill = document.getElementById("baro-trade-fill");
    elHintTariff = document.getElementById("hint-tariff");
    elHintMonetary = document.getElementById("hint-monetary");
    elHintFiscal = document.getElementById("hint-fiscal");
    elTickerTrack = document.getElementById("ticker-track");
    elAlertToast = document.getElementById("alert-toast");
    elTitleOverlay = document.getElementById("title-overlay");
    elBestScoreBadge = document.getElementById("best-score-badge");
    btnStart = document.getElementById("btn-start");
    elDispatchOverlay = document.getElementById("dispatch-overlay");
    elDispatchDate = document.getElementById("dispatch-date");
    elDispatchTitle = document.getElementById("dispatch-title");
    elDispatchBody = document.getElementById("dispatch-body");
    elDispatchChoices = document.getElementById("dispatch-choices");
    elReportOverlay = document.getElementById("report-overlay");
    elReportKicker = document.getElementById("report-kicker");
    elReportGrade = document.getElementById("report-grade");
    elReportVerdict = document.getElementById("report-verdict");
    elReportSummary = document.getElementById("report-summary");
    elRepTrade = document.getElementById("rep-trade");
    elRepUnemp = document.getElementById("rep-unemp");
    elRepGovs = document.getElementById("rep-govs");
    elRepScore = document.getElementById("rep-score");
    elReportLesson = document.getElementById("report-lesson");
    btnPlayAgain = document.getElementById("btn-play-again");
    constructor() {
      this.state = createInitialState();
      this.sound = new SoundController();
      const canvas = document.getElementById("map-canvas");
      this.renderer = new MapRenderer(canvas, (id) => this.selectNation(id));
      this.buildNationTabs();
      this.bindUI();
      this.exposeWindowHandle();
      this.syncUI();
      void this.initAsync();
      this.lastFrameMs = performance.now();
      this.rafId = requestAnimationFrame(this.loop);
    }
    async initAsync() {
      await Promise.all([
        document.fonts?.ready ?? Promise.resolve(),
        this.sound.preload(),
        loadState("high_score", 0).then((v) => {
          if (Number.isFinite(v) && v > 0) {
            this.bestScore = v;
            this.elBestScoreBadge.textContent = `BEST ANALYST SCORE: ${this.bestScore}`;
            this.elBestScoreBadge.classList.remove("hidden");
          }
        })
      ]);
      this.updateMuteIcon();
    }
    buildNationTabs() {
      this.elNationTabs.innerHTML = "";
      for (const id of NATION_ORDER) {
        const btn = document.createElement("button");
        btn.className = "nation-tab";
        btn.dataset.nation = id;
        btn.textContent = id;
        btn.setAttribute("role", "tab");
        btn.addEventListener("click", () => this.selectNation(id));
        this.elNationTabs.appendChild(btn);
      }
    }
    bindUI() {
      this.btnStart.addEventListener("click", () => this.startGame());
      this.btnPlayAgain.addEventListener("click", () => this.resetGame(true));
      this.btnReset.addEventListener("click", () => this.resetGame(true));
      this.btnPause.addEventListener("click", () => this.togglePause());
      this.btnSpeed1.addEventListener("click", () => this.setSpeed(1));
      this.btnSpeed2.addEventListener("click", () => this.setSpeed(2));
      this.btnMute.addEventListener("click", () => {
        this.sound.unlockAndStartBgm();
        this.sound.toggleMute();
        this.updateMuteIcon();
      });
      this.bindLeverGroup("switches-tariff", "tariff");
      this.bindLeverGroup("switches-monetary", "monetary");
      this.bindLeverGroup("switches-fiscal", "fiscal");
      window.addEventListener("keydown", (e) => {
        if (this.state.screen === "title" && (e.code === "Enter" || e.code === "Space")) {
          e.preventDefault();
          this.startGame();
          return;
        }
        if (this.state.screen !== "playing") return;
        if (this.state.activeCrisis) return;
        if (e.code === "Space") {
          e.preventDefault();
          this.togglePause();
        } else if (e.key === "1") {
          this.setSpeed(1);
        } else if (e.key === "2") {
          this.setSpeed(2);
        } else if (e.key === "m" || e.key === "M") {
          this.sound.toggleMute();
          this.updateMuteIcon();
        } else if (e.code === "ArrowRight" || e.code === "Tab") {
          e.preventDefault();
          const idx = (NATION_ORDER.indexOf(this.state.selectedNation) + 1) % NATION_ORDER.length;
          this.selectNation(NATION_ORDER[idx]);
        } else if (e.code === "ArrowLeft") {
          e.preventDefault();
          const idx = (NATION_ORDER.indexOf(this.state.selectedNation) - 1 + NATION_ORDER.length) % NATION_ORDER.length;
          this.selectNation(NATION_ORDER[idx]);
        }
      });
    }
    bindLeverGroup(containerId, lever) {
      const container = document.getElementById(containerId);
      if (!container) return;
      const buttons = Array.from(container.querySelectorAll(".lever-btn"));
      for (const btn of buttons) {
        btn.addEventListener("click", () => {
          const val = btn.dataset.val;
          this.setPolicy(this.state.selectedNation, lever, val);
        });
      }
    }
    startGame() {
      this.sound.unlockAndStartBgm();
      this.sound.play("lever");
      this.state.screen = "playing";
      this.state.paused = false;
      this.elTitleOverlay.classList.add("hidden");
      this.elReportOverlay.classList.add("hidden");
      this.syncUI();
      requestAnimationFrame(() => this.renderer.resize());
    }
    resetGame(startImmediately = true) {
      this.sound.unlockAndStartBgm();
      this.sound.play("lever");
      this.state = createInitialState();
      this.monthAccumSec = 0;
      this.lastAlertId = 0;
      if (startImmediately) {
        this.state.screen = "playing";
        this.elTitleOverlay.classList.add("hidden");
      } else {
        this.elTitleOverlay.classList.remove("hidden");
      }
      this.elDispatchOverlay.classList.add("hidden");
      this.elReportOverlay.classList.add("hidden");
      this.syncUI();
      requestAnimationFrame(() => this.renderer.resize());
    }
    togglePause() {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      this.state.paused = !this.state.paused;
      this.sound.play("select", 0.8);
      this.syncUI();
    }
    setSpeed(speed) {
      this.state.speed = speed;
      if (this.state.paused && !this.state.activeCrisis) {
        this.state.paused = false;
      }
      this.sound.play("select", 0.8);
      this.syncUI();
    }
    selectNation(id) {
      if (!this.state.nations[id]) return;
      this.state.selectedNation = id;
      if (this.state.screen === "playing") {
        this.sound.play("select", 0.85);
      }
      this.syncUI();
    }
    setPolicy(nationId, lever, value) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return false;
      const res = applyPolicyChange(this.state, nationId, lever, value);
      if (res.ok) {
        this.sound.play("lever");
      } else {
        this.sound.play("alarm", 0.45);
      }
      this.syncUI();
      return res.ok;
    }
    chooseCrisisOption(index) {
      const ok = resolveCrisis(this.state, index);
      if (ok) {
        this.sound.play("lever");
        this.elDispatchOverlay.classList.add("hidden");
        this.syncUI();
      }
      return ok;
    }
    stepSimSeconds(seconds) {
      const clamped = Math.max(0, Math.min(seconds, 120));
      this.animTimeSec += clamped;
      if (this.state.screen !== "playing" || this.state.paused || this.state.activeCrisis) {
        return;
      }
      const rate = this.state.speed === 2 ? SECONDS_PER_MONTH_1X * 0.5 : SECONDS_PER_MONTH_1X;
      this.monthAccumSec += clamped;
      let changed = false;
      while (this.monthAccumSec >= rate) {
        this.monthAccumSec -= rate;
        const result = stepMonth(this.state);
        changed = true;
        if (result.collapseTriggered) {
          this.sound.play("alarm", 1);
        } else if (result.crisisTriggered) {
          this.sound.play("telegram", 1);
          break;
        } else if (result.ended) {
          this.onGameEnded();
          break;
        } else {
          this.sound.play("ticker", 0.35);
        }
      }
      if (changed) {
        this.syncUI();
      }
    }
    onGameEnded() {
      this.sound.play(this.state.grade === "F" ? "alarm" : "victory", 0.9);
      if (this.state.score > this.bestScore) {
        this.bestScore = this.state.score;
        void saveState("high_score", this.bestScore);
        this.elBestScoreBadge.textContent = `BEST ANALYST SCORE: ${this.bestScore}`;
        this.elBestScoreBadge.classList.remove("hidden");
      }
      this.renderReportCard();
    }
    renderReportCard() {
      const s = this.state;
      const intact = NATION_ORDER.filter((id) => !s.nations[id].collapsed).length;
      this.elReportKicker.textContent = s.collapseReason ? `EMERGENCY HALT \xB7 ${formatDate(s.year, s.month)}` : "LEAGUE OF NATIONS \xB7 DEC 1936 FINAL REPORT CARD";
      this.elReportGrade.textContent = s.grade;
      this.elReportVerdict.textContent = s.verdict;
      this.elReportSummary.textContent = s.collapseReason ?? `You guided the international desk from Black Tuesday through December 1936 with World Trade at ${s.globalTrade} and ${intact} of 5 governments intact.`;
      this.elRepTrade.textContent = String(s.globalTrade);
      this.elRepUnemp.textContent = `${s.avgUnemployment.toFixed(1)}%`;
      this.elRepGovs.textContent = `${intact} / ${NATION_ORDER.length}`;
      this.elRepScore.textContent = String(s.score);
      this.elReportLesson.textContent = buildPolicyLesson(s);
      this.elReportOverlay.classList.remove("hidden");
    }
    renderDispatchModal() {
      const crisis = this.state.activeCrisis;
      if (!crisis) {
        this.elDispatchOverlay.classList.add("hidden");
        return;
      }
      this.elDispatchDate.textContent = crisis.dateLabel;
      this.elDispatchTitle.textContent = crisis.title;
      this.elDispatchBody.textContent = crisis.body;
      this.elDispatchChoices.innerHTML = "";
      crisis.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.className = "dispatch-choice-btn";
        btn.innerHTML = `<span class="choice-label">${choice.label}</span><span class="choice-meta">${choice.effectSummary}</span>`;
        btn.addEventListener("click", () => this.chooseCrisisOption(idx));
        this.elDispatchChoices.appendChild(btn);
      });
      this.elDispatchOverlay.classList.remove("hidden");
    }
    syncUI() {
      const s = this.state;
      document.getElementById("app")?.classList.toggle("on-title", s.screen === "title");
      this.elDate.textContent = formatDate(s.year, s.month);
      this.elTrade.textContent = String(s.globalTrade);
      this.elTrade.className = `mono-readout metric-val ${s.globalTrade >= 75 ? "val-good" : s.globalTrade >= 50 ? "val-warn" : "val-crit"}`;
      this.elUnemp.textContent = `${s.avgUnemployment.toFixed(1)}%`;
      this.elUnemp.className = `mono-readout metric-val ${s.avgUnemployment <= 12 ? "val-good" : s.avgUnemployment <= 20 ? "val-warn" : "val-crit"}`;
      this.elStability.textContent = String(s.globalStability);
      this.elStability.className = `mono-readout metric-val ${s.globalStability >= 60 ? "val-good" : s.globalStability >= 38 ? "val-warn" : "val-crit"}`;
      this.elInfluence.textContent = String(Math.floor(s.influence));
      this.btnPause.textContent = s.paused ? "\u25B6" : "\u275A\u275A";
      this.btnPause.classList.toggle("active", s.paused);
      this.btnSpeed1.classList.toggle("active", !s.paused && s.speed === 1);
      this.btnSpeed2.classList.toggle("active", !s.paused && s.speed === 2);
      const tabs = Array.from(this.elNationTabs.querySelectorAll(".nation-tab"));
      for (const tab of tabs) {
        const id = tab.dataset.nation;
        const n2 = s.nations[id];
        tab.classList.toggle("active", id === s.selectedNation);
        tab.classList.toggle("tab-crit", n2.collapsed || n2.stability < 30);
      }
      const n = s.nations[s.selectedNation];
      this.elDossierName.textContent = n.name;
      this.elDossierRole.textContent = n.role;
      this.elDossierBrief.textContent = n.collapsed ? `Emergency autarky in effect (${n.collapseLockMonths} months remaining). Policy levers locked until coalition restores order.` : n.brief;
      if (n.collapsed) {
        this.elDossierBadge.textContent = "COLLAPSED";
        this.elDossierBadge.className = "status-badge collapsed";
      } else if (n.stability < 30 || n.unemployment > 24) {
        this.elDossierBadge.textContent = "CRISIS";
        this.elDossierBadge.className = "status-badge crit";
      } else if (n.stability < 55 || n.unemployment > 14) {
        this.elDossierBadge.textContent = "STRAINED";
        this.elDossierBadge.className = "status-badge warn";
      } else {
        this.elDossierBadge.textContent = "STABLE";
        this.elDossierBadge.className = "status-badge";
      }
      this.elBaroUnempVal.textContent = `${n.unemployment.toFixed(1)}%`;
      this.elBaroUnempFill.style.width = `${Math.min(100, n.unemployment / 40 * 100)}%`;
      this.elBaroUnempFill.className = `baro-fill ${n.unemployment > 22 ? "fill-crit" : n.unemployment > 13 ? "fill-warn" : "fill-good"}`;
      this.elBaroStabVal.textContent = `${Math.round(n.stability)}`;
      this.elBaroStabFill.style.width = `${Math.min(100, n.stability)}%`;
      this.elBaroStabFill.className = `baro-fill ${n.stability < 30 ? "fill-crit" : n.stability < 55 ? "fill-warn" : "fill-good"}`;
      this.elBaroTradeVal.textContent = `${Math.round(n.tradeOutput)}`;
      this.elBaroTradeFill.style.width = `${Math.min(100, n.tradeOutput / 120 * 100)}%`;
      this.elHintTariff.textContent = TARIFF_HINTS[n.policy.tariff];
      this.elHintMonetary.textContent = MONETARY_HINTS[n.policy.monetary];
      this.elHintFiscal.textContent = FISCAL_HINTS[n.policy.fiscal];
      this.syncLeverGroup("switches-tariff", n.policy.tariff, n.collapsed, "wall");
      this.syncLeverGroup("switches-monetary", n.policy.monetary, n.collapsed, "gold");
      this.syncLeverGroup("switches-fiscal", n.policy.fiscal, n.collapsed, "austerity");
      if (s.lastAlert && s.lastAlert.id !== this.lastAlertId) {
        this.lastAlertId = s.lastAlert.id;
        this.elAlertToast.textContent = s.lastAlert.text;
        this.elAlertToast.classList.toggle("crit", s.lastAlert.crit);
        this.elAlertToast.classList.remove("hidden");
        if (this.toastTimeout !== null) window.clearTimeout(this.toastTimeout);
        this.toastTimeout = window.setTimeout(() => {
          this.elAlertToast.classList.add("hidden");
        }, 3600);
      }
      const key = s.ticker.map((t) => t.text).join("|") + `|${s.globalTrade}|${Math.round(s.commodityIndex)}`;
      if (key !== this.tickerKey) {
        this.tickerKey = key;
        const quotes = [
          `WORLD TRADE ${s.globalTrade}`,
          `COMMODITIES ${Math.round(s.commodityIndex)}`,
          `AVG UNEMP ${s.avgUnemployment.toFixed(1)}%`
        ];
        const itemsHtml = [
          ...quotes.map((q) => `<span><span class="tick-sep">\u25C6</span><strong>${q}</strong></span>`),
          ...s.ticker.map(
            (item) => `<span class="${item.tone === "good" ? "tick-up" : item.tone === "crit" ? "tick-down" : ""}"><span class="tick-sep">\u25C6</span>${item.text}</span>`
          )
        ].join("");
        this.elTickerTrack.innerHTML = itemsHtml + itemsHtml;
      }
      if (s.activeCrisis) {
        this.renderDispatchModal();
      } else {
        this.elDispatchOverlay.classList.add("hidden");
      }
      this.updateWindowState();
    }
    syncLeverGroup(containerId, activeVal, locked, dangerVal) {
      const container = document.getElementById(containerId);
      if (!container) return;
      const buttons = Array.from(container.querySelectorAll(".lever-btn"));
      for (const btn of buttons) {
        const isAct = btn.dataset.val === activeVal;
        btn.classList.toggle("active", isAct && activeVal !== dangerVal);
        btn.classList.toggle("active-danger", isAct && activeVal === dangerVal);
        btn.disabled = locked;
      }
    }
    updateMuteIcon() {
      this.btnMute.textContent = this.sound.isMuted() ? "\u{1F507}" : "\u{1F50A}";
    }
    loop = (nowMs) => {
      const dt = Math.min(0.1, Math.max(0, (nowMs - this.lastFrameMs) / 1e3));
      this.lastFrameMs = nowMs;
      this.stepSimSeconds(dt);
      this.renderer.render(this.state, this.animTimeSec);
      const halfWidth = this.elTickerTrack.scrollWidth * 0.5;
      if (halfWidth > 20) {
        this.tickerOffsetPx = (this.tickerOffsetPx + dt * 42) % halfWidth;
        this.elTickerTrack.style.transform = `translate3d(${-this.tickerOffsetPx}px, 0, 0)`;
      }
      this.rafId = requestAnimationFrame(this.loop);
    };
    updateWindowState() {
      if (!window.game) return;
      const intact = NATION_ORDER.filter((id) => !this.state.nations[id].collapsed).length;
      window.game.state = {
        screen: this.state.screen,
        score: this.state.score,
        lives: intact,
        player: {
          selectedNation: this.state.selectedNation,
          influence: Math.floor(this.state.influence)
        },
        year: this.state.year,
        month: this.state.month,
        globalTrade: this.state.globalTrade,
        avgUnemployment: this.state.avgUnemployment,
        globalStability: this.state.globalStability,
        paused: this.state.paused,
        activeCrisisId: this.state.activeCrisis?.id ?? null
      };
    }
    exposeWindowHandle() {
      window.game = {
        state: {
          screen: this.state.screen,
          score: this.state.score,
          lives: 5,
          player: { selectedNation: this.state.selectedNation, influence: 100 },
          year: this.state.year,
          month: this.state.month,
          globalTrade: this.state.globalTrade,
          avgUnemployment: this.state.avgUnemployment,
          globalStability: this.state.globalStability,
          paused: this.state.paused,
          activeCrisisId: null
        },
        sim: (seconds) => {
          this.stepSimSeconds(seconds);
          this.renderer.render(this.state, this.animTimeSec);
        },
        pause: () => {
          this.state.paused = true;
          this.syncUI();
        },
        resume: () => {
          if (!this.state.activeCrisis) {
            this.state.paused = false;
            this.syncUI();
          }
        },
        start: () => this.startGame(),
        reset: () => this.resetGame(true),
        selectNation: (id) => this.selectNation(id),
        setPolicy: (id, lever, val) => this.setPolicy(id, lever, val),
        resolveCrisis: (idx) => this.chooseCrisisOption(idx)
      };
    }
  };
  window.addEventListener("DOMContentLoaded", () => {
    new InterwarShockwaveApp();
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9hdWRpby50cyIsICIuLi9zcmMvZGF0YS50cyIsICIuLi9zcmMvbWFwUmVuZGVyZXIudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL21haW4udHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIi8qKlxuICogQGZpbGVvdmVydmlldyBQbGF0Zm9ybSBzdG9yYWdlLCBhdXRvLXNhdmUsIGFuZCB0b3VjaC1nYW1lcGFkIGhlbHBlcnMgZm9yXG4gKiBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBXcmFwcyBgd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2VgICh3aXRoIGEgc2FmZSBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjayBmb3JcbiAqIGxvY2FsIHBsYXl0ZXN0cyBhbmQgc3RhbmRhbG9uZSBwcmV2aWV3cykgYW5kIGB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZGBcbiAqIHNvIGdhbWVzIGRvIG5vdCBuZWVkIHRvIHJlLWltcGxlbWVudCBwZXJzaXN0ZW5jZSBwbHVtYmluZyBvciByZWFkIFNESyBgLmQudHNgXG4gKiBmaWxlcyBvbiBldmVyeSBidWlsZC5cbiAqL1xuXG4vKiogQSB0b3VjaC1nYW1lcGFkIGJ1dHRvbiBzcGVjIG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgdHlwZSBHYW1lcGFkQnV0dG9uID0gdHJ1ZSB8IHN0cmluZyB8IHtsYWJlbDogc3RyaW5nOyBrZXk6IHN0cmluZ307XG5cbi8qKiBUb3VjaC1nYW1lcGFkIGNvbnRyb2wgbGF5b3V0IG1hdGNoaW5nIGBwaWxsb3dmb3J0L2dhbWVwYWQuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEdhbWVwYWRDb250cm9scyB7XG4gIGRwYWQ/OiB0cnVlIHwgJ2Fycm93cycgfCAnd2FzZCc7XG4gIGE/OiBHYW1lcGFkQnV0dG9uO1xuICBiPzogR2FtZXBhZEJ1dHRvbjtcbiAgeD86IEdhbWVwYWRCdXR0b247XG4gIHk/OiBHYW1lcGFkQnV0dG9uO1xuICBsb29rPzogKGR4OiBudW1iZXIsIGR5OiBudW1iZXIpID0+IHZvaWQ7XG4gIHpvb20/OiB0cnVlO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcmVnaXN0ZXJBdXRvU2F2ZSgpLCBtYXRjaGluZyBgcGlsbG93Zm9ydC9zdG9yYWdlLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdXRvU2F2ZU9wdGlvbnMge1xuICAvKiogUGVyaW9kaWMgc2F2ZSBpbnRlcnZhbCBpbiBtcyAoZGVmYXVsdCAxMDAwMCwgbWluIDEwMDA7IDAgZGlzYWJsZXMpLiAqL1xuICBpbnRlcnZhbE1zPzogbnVtYmVyO1xuICAvKiogV2hlbiBzZXQsIHBlcnNpc3RzIHRoZSBjYWxsYmFjaydzIHJldHVybiB2YWx1ZSB1bmRlciB0aGlzIHNpbmdsZSBrZXkuICovXG4gIGtleT86IHN0cmluZztcbn1cblxuLyoqIENhbGxiYWNrIHBhc3NlZCB0byByZWdpc3RlckF1dG9TYXZlKCkuICovXG5leHBvcnQgdHlwZSBBdXRvU2F2ZUNhbGxiYWNrID0gKFxuICByZWFzb246IHN0cmluZyxcbikgPT5cbiAgfCBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPlxuICB8IHVua25vd25cbiAgfCB2b2lkXG4gIHwgUHJvbWlzZTxSZWNvcmQ8c3RyaW5nLCB1bmtub3duPiB8IHVua25vd24gfCB2b2lkPjtcblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRTdG9yYWdlIHtcbiAgZ2V0PFQgPSB1bmtub3duPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlPzogVCk6IFByb21pc2U8VCB8IG51bGw+O1xuICBzZXQ8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPjtcbiAgZGVsZXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPjtcbiAgb25BdXRvU2F2ZShjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjaywgb3B0aW9ucz86IEF1dG9TYXZlT3B0aW9ucyk6ICgpID0+IHZvaWQ7XG59XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0R2xvYmFsIHtcbiAgc3RvcmFnZT86IFBpbGxvd2ZvcnRTdG9yYWdlO1xuICBnYW1lcGFkPzoge1xuICAgIHNldENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZDtcbiAgfTtcbn1cblxuLyoqXG4gKiBNYXggdGltZSAobXMpIHRvIHdhaXQgZm9yIHRoZSBwYXJlbnQtZnJhbWUgc3RvcmFnZSBicmlkZ2UgYmVmb3JlIGZhbGxpbmcgYmFja1xuICogdG8gYGxvY2FsU3RvcmFnZWAuIFByZXZlbnRzIDE1cyBmcmVlemVzIHdoZW4gYSBnYW1lIGlzIGVtYmVkZGVkIGluIGFuIGlmcmFtZVxuICogd2l0aG91dCBQaWxsb3dmb3J0J3Mgc3RvcmFnZSBob3N0IChlLmcuIFppcGxpbmUgU3hTIG9yIENyb3dkUGl4KS5cbiAqL1xuY29uc3QgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMgPSAyMDAwO1xuXG4vKiogU3RvcmFnZSBpbnN0YW5jZXMgdGhhdCB0aW1lZCBvdXQgd2l0aCBubyBob3N0IHJlc3BvbmRlciAoY2lyY3VpdCBicmVha2VyKS4gKi9cbmNvbnN0IHRpbWVkT3V0U3RvcmFnZXMgPSBuZXcgV2Vha1NldDxQaWxsb3dmb3J0U3RvcmFnZT4oKTtcblxuZnVuY3Rpb24gZ2V0UGlsbG93Zm9ydCgpOiBQaWxsb3dmb3J0R2xvYmFsIHwgdW5kZWZpbmVkIHtcbiAgcmV0dXJuIChnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH0pLnBpbGxvd2ZvcnQ7XG59XG5cbmZ1bmN0aW9uIGNhbGxIb3N0U3RvcmFnZTxUPihcbiAgc3RvcmFnZTogUGlsbG93Zm9ydFN0b3JhZ2UsXG4gIGZuOiAoKSA9PiBQcm9taXNlPFQ+LFxuKTogUHJvbWlzZTxUPiB7XG4gIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBQcm9taXNlLnJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gIH1cbiAgcmV0dXJuIG5ldyBQcm9taXNlPFQ+KChyZXNvbHZlLCByZWplY3QpID0+IHtcbiAgICBsZXQgc2V0dGxlZCA9IGZhbHNlO1xuICAgIGNvbnN0IHRpbWVyID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICBpZiAoc2V0dGxlZCkgcmV0dXJuO1xuICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICB0aW1lZE91dFN0b3JhZ2VzLmFkZChzdG9yYWdlKTtcbiAgICAgIGNvbnNvbGUud2FybihcbiAgICAgICAgJ1t3ZWIta2l0XSBob3N0IHN0b3JhZ2UgdGltZWQgb3V0OyBmYWxsaW5nIGJhY2sgdG8gbG9jYWxTdG9yYWdlIGZvciB0aGlzIHNlc3Npb24uJyxcbiAgICAgICk7XG4gICAgICByZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICAgIH0sIEhPU1RfU1RPUkFHRV9USU1FT1VUX01TKTtcblxuICAgIFByb21pc2UucmVzb2x2ZSgpXG4gICAgICAudGhlbihmbilcbiAgICAgIC50aGVuKFxuICAgICAgICAodmFsdWUpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZXNvbHZlKHZhbHVlKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICAgIChlcnIpID0+IHtcbiAgICAgICAgICBjbGVhclRpbWVvdXQodGltZXIpO1xuICAgICAgICAgIGlmICghc2V0dGxlZCkge1xuICAgICAgICAgICAgc2V0dGxlZCA9IHRydWU7XG4gICAgICAgICAgICByZWplY3QoZXJyKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0sXG4gICAgICApO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVhZExvY2FsU3RvcmFnZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogVCB7XG4gIHRyeSB7XG4gICAgY29uc3QgcmF3ID0gZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LmdldEl0ZW0oa2V5KTtcbiAgICBpZiAocmF3ID09PSBudWxsIHx8IHJhdyA9PT0gdW5kZWZpbmVkKSByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICAgIHJldHVybiBKU09OLnBhcnNlKHJhdykgYXMgVDtcbiAgfSBjYXRjaCB7XG4gICAgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgfVxufVxuXG5mdW5jdGlvbiB3cml0ZUxvY2FsU3RvcmFnZShrZXk6IHN0cmluZywgdmFsdWU6IHVua25vd24pOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICBpZiAodmFsdWUgPT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgY29uc3Qgc2VyaWFsaXplZCA9IEpTT04uc3RyaW5naWZ5KHZhbHVlKTtcbiAgICBpZiAoc2VyaWFsaXplZCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uc2V0SXRlbShrZXksIHNlcmlhbGl6ZWQpO1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gT3BhcXVlIGJsb2I6IGlmcmFtZXMgYW5kIHF1b3RhIGVycm9ycyB0aHJvdzsgaWdub3JlIHNhZmVseS5cbiAgfVxufVxuXG4vKipcbiAqIFJlYWRzIHBlcnNpc3RlZCBKU09OIGZvciBga2V5YCwgZmFsbGluZyBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgIGFuZCB0aGVuXG4gKiBgZGVmYXVsdFZhbHVlYCB3aGVuIG1pc3Npbmcgb3IgdW5yZWFkYWJsZS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGxvYWRTdGF0ZTxUPihrZXk6IHN0cmluZywgZGVmYXVsdFZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5nZXQpIHtcbiAgICB0cnkge1xuICAgICAgY29uc3QgdmFsdWUgPSBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT5cbiAgICAgICAgc3RvcmFnZS5nZXQ8VD4oa2V5LCBkZWZhdWx0VmFsdWUpLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWZpbmVkID8gZGVmYXVsdFZhbHVlIDogdmFsdWU7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICByZXR1cm4gcmVhZExvY2FsU3RvcmFnZShrZXksIGRlZmF1bHRWYWx1ZSk7XG59XG5cbi8qKlxuICogUGVyc2lzdHMgSlNPTi1zZXJpYWxpemFibGUgYHZhbHVlYCB1bmRlciBga2V5YCB2aWEgcGxhdGZvcm0gc3RvcmFnZSwgZmFsbGluZ1xuICogYmFjayB0byBgbG9jYWxTdG9yYWdlYC4gTmV2ZXIgdGhyb3dzIG9uIHN0b3JhZ2UgdW5hdmFpbGFiaWxpdHkuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlU3RhdGU8VD4oa2V5OiBzdHJpbmcsIHZhbHVlOiBUKTogUHJvbWlzZTxUPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5zZXQpIHtcbiAgICB0cnkge1xuICAgICAgcmV0dXJuIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLnNldChrZXksIHZhbHVlKSk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB3cml0ZUxvY2FsU3RvcmFnZShrZXksIHZhbHVlKTtcbiAgcmV0dXJuIHZhbHVlO1xufVxuXG4vKiogRGVsZXRlcyBga2V5YCBmcm9tIHBsYXRmb3JtIHN0b3JhZ2UgKG9yIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrKS4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBkZWxldGVTdGF0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZGVsZXRlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PiBzdG9yYWdlLmRlbGV0ZShrZXkpKTtcbiAgICAgIHJldHVybjtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnJlbW92ZUl0ZW0oa2V5KTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGluIG9wYXF1ZSBpZnJhbWVzLlxuICB9XG59XG5cbmZ1bmN0aW9uIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IHZvaWQge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgd3JpdGVMb2NhbFN0b3JhZ2Uob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGZvciAoY29uc3QgW2ssIHZdIG9mIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pKSB7XG4gICAgICBpZiAodiAhPT0gdW5kZWZpbmVkKSB3cml0ZUxvY2FsU3RvcmFnZShrLCB2KTtcbiAgICB9XG4gIH1cbn1cblxuYXN5bmMgZnVuY3Rpb24gcGVyc2lzdEF1dG9TYXZlUmVzdWx0KFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIGF3YWl0IHNhdmVTdGF0ZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KVxuICAgICAgICAuZmlsdGVyKChbLCB2XSkgPT4gdiAhPT0gdW5kZWZpbmVkKVxuICAgICAgICAubWFwKChbaywgdl0pID0+IHNhdmVTdGF0ZShrLCB2KSksXG4gICAgKTtcbiAgfVxufVxuXG4vKipcbiAqIFJlZ2lzdGVycyBhbiBhdXRvLXNhdmUgY2FsbGJhY2sgdXNpbmcgYHBpbGxvd2ZvcnQuc3RvcmFnZS5vbkF1dG9TYXZlYCB3aGVuXG4gKiBhdmFpbGFibGUsIG9yIGZhbGxzIGJhY2sgdG8gYHZpc2liaWxpdHljaGFuZ2VgLCBgcGFnZWhpZGVgLCBhbmQgYSBwZXJpb2RpY1xuICogdGltZXIgd3JpdGluZyB0aHJvdWdoIGBzYXZlU3RhdGVgLiBSZXR1cm5zIGB1bnN1YnNjcmliZSgpYC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyQXV0b1NhdmUoXG4gIGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMgPSB7fSxcbik6ICgpID0+IHZvaWQge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8ub25BdXRvU2F2ZSAmJiAhdGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKGFzeW5jIChyZWFzb24pID0+IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICAgICAgcmV0dXJuIHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICAgIC8vIE1pcnJvciB0byBsb2NhbFN0b3JhZ2UgKGNhdWdodCBuby1vcCBpbiByZWFsIFBpbGxvd2ZvcnQgZ2FtZSBpZnJhbWVzKVxuICAgICAgLy8gc28gaG9zdGxlc3MgaWZyYW1lcyBzdGlsbCBwZXJzaXN0IGlmIG5vIGVhcmxpZXIgcmVhZCB0aW1lZCBvdXQsIHdoaWxlXG4gICAgICAvLyByZXR1cm5pbmcgYGRhdGFgIHByZXNlcnZlcyBzdG9yYWdlLmpzJ3Mgc2V0QmF0Y2ggKyBmbHVzaEltbWVkaWF0ZS5cbiAgICAgIG1pcnJvckF1dG9TYXZlVG9Mb2NhbFN0b3JhZ2UoZGF0YSwgb3B0aW9ucyk7XG4gICAgICByZXR1cm4gZGF0YTtcbiAgICB9LCBvcHRpb25zKTtcbiAgfVxuXG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBjb25zdCBydW4gPSBhc3luYyAocmVhc29uOiBzdHJpbmcpID0+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICB0cnkge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ1t3ZWIta2l0XSBhdXRvLXNhdmU6JywgZXJyb3IpO1xuICAgIH1cbiAgfTtcblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3QgbGlzdGVuZXJPcHRzID0ge3NpZ25hbDogYWJvcnQuc2lnbmFsfTtcbiAgY29uc3QgZG9jID0gKGdsb2JhbFRoaXMgYXMge2RvY3VtZW50PzogRG9jdW1lbnR9KS5kb2N1bWVudDtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgZG9jPy5hZGRFdmVudExpc3RlbmVyKFxuICAgICd2aXNpYmlsaXR5Y2hhbmdlJyxcbiAgICAoKSA9PiB7XG4gICAgICBpZiAoZG9jPy52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB2b2lkIHJ1bigndmlzaWJpbGl0eWNoYW5nZScpO1xuICAgIH0sXG4gICAgbGlzdGVuZXJPcHRzLFxuICApO1xuICB3aW4/LmFkZEV2ZW50TGlzdGVuZXIoJ3BhZ2VoaWRlJywgKCkgPT4gdm9pZCBydW4oJ3BhZ2VoaWRlJyksIGxpc3RlbmVyT3B0cyk7XG5cbiAgY29uc3QgcmF3SW50ZXJ2YWwgPSBvcHRpb25zLmludGVydmFsTXMgPz8gMTAwMDA7XG4gIGxldCB0aW1lcjogUmV0dXJuVHlwZTx0eXBlb2Ygc2V0SW50ZXJ2YWw+IHwgbnVsbCA9IG51bGw7XG4gIGlmIChOdW1iZXIuaXNGaW5pdGUocmF3SW50ZXJ2YWwpICYmIHJhd0ludGVydmFsID4gMCkge1xuICAgIGNvbnN0IGNsYW1wZWRNcyA9IE1hdGgubWF4KDEwMDAsIHJhd0ludGVydmFsKTtcbiAgICB0aW1lciA9IHNldEludGVydmFsKCgpID0+IHZvaWQgcnVuKCdpbnRlcnZhbCcpLCBjbGFtcGVkTXMpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgYWJvcnQuYWJvcnQoKTtcbiAgICBpZiAodGltZXIgIT09IG51bGwpIGNsZWFySW50ZXJ2YWwodGltZXIpO1xuICB9O1xufVxuXG4vKipcbiAqIFNob3dzIG9yIHVwZGF0ZXMgdG91Y2ggY29udHJvbHMgb24gcGhvbmVzLCBvciBoaWRlcyB0aGVtIHdoZW4gYG51bGxgLlxuICogU2FmZSBuby1vcCB3aGVuIHRoZSB0b3VjaC1nYW1lcGFkIHNjcmlwdCBpcyBub3QgbG9hZGVkLlxuICovXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIChcbiAgICAgIGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfVxuICAgICkucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMoY29udHJvbHMpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaWYgdG91Y2gtZ2FtZXBhZCBob3N0IHNjcmlwdCBpcyB1bmF2YWlsYWJsZS5cbiAgfVxufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuZXhwb3J0IHR5cGUgU2Z4S2V5ID0gJ3RpY2tlcicgfCAnc2VsZWN0JyB8ICdsZXZlcicgfCAndGVsZWdyYW0nIHwgJ2FsYXJtJyB8ICd2aWN0b3J5JztcblxuZXhwb3J0IGNsYXNzIFNvdW5kQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC42MixcbiAgICAgIG11dGVTdG9yYWdlS2V5OiAnaW50ZXJ3YXJfc2hvY2t3YXZlX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNTUsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgcHJlbG9hZCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAodGhpcy5sb2FkZWQpIHJldHVybjtcbiAgICB0aGlzLmxvYWRlZCA9IHRydWU7XG4gICAgYXdhaXQgdGhpcy5hdWRpby5sb2FkKHtcbiAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9iZ21faW50ZXJ3YXIubXAzJyxcbiAgICAgIHRpY2tlcjogJ2Fzc2V0cy9hdWRpby9zZnhfdGlja2VyLndhdicsXG4gICAgICBzZWxlY3Q6ICdhc3NldHMvYXVkaW8vc2Z4X3NlbGVjdC53YXYnLFxuICAgICAgbGV2ZXI6ICdhc3NldHMvYXVkaW8vc2Z4X2xldmVyLndhdicsXG4gICAgICB0ZWxlZ3JhbTogJ2Fzc2V0cy9hdWRpby9zZnhfdGVsZWdyYW0ud2F2JyxcbiAgICAgIGFsYXJtOiAnYXNzZXRzL2F1ZGlvL3NmeF9hbGFybS53YXYnLFxuICAgICAgdmljdG9yeTogJ2Fzc2V0cy9hdWRpby9zZnhfdmljdG9yeS53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXkoa2V5OiBTZnhLZXksIHZvbHVtZSA9IDEuMCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeChrZXksIHsgdm9sdW1lLCBqaXR0ZXI6IDAuMDQgfSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiBtdXRlZDtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBkaXNwb3NlKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8uZGlzcG9zZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHR5cGUge1xuICBDcmlzaXNFdmVudCxcbiAgRmlzY2FsUG9saWN5LFxuICBNb25ldGFyeVBvbGljeSxcbiAgTmF0aW9uSWQsXG4gIE5hdGlvblN0YXRlLFxuICBTaW11bGF0aW9uU3RhdGUsXG4gIFRhcmlmZlBvbGljeSxcbiAgVHJhZGVMaW5rLFxufSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IE5BVElPTl9PUkRFUjogTmF0aW9uSWRbXSA9IFsnVVNBJywgJ0RFVScsICdHQlInLCAnRlJBJywgJ0xBVCddO1xuXG5leHBvcnQgY29uc3QgTU9OVEhfTkFNRVMgPSBbXG4gICdKQU4nLCAnRkVCJywgJ01BUicsICdBUFInLCAnTUFZJywgJ0pVTicsXG4gICdKVUwnLCAnQVVHJywgJ1NFUCcsICdPQ1QnLCAnTk9WJywgJ0RFQycsXG5dO1xuXG5leHBvcnQgY29uc3QgVEFSSUZGX0hJTlRTOiBSZWNvcmQ8VGFyaWZmUG9saWN5LCBzdHJpbmc+ID0ge1xuICBvcGVuOiAnK0dsb2JhbCB0cmFkZSAmIHBhcnRuZXIgZXhwb3J0cycsXG4gIG1vZGVyYXRlOiAnQmFsYW5jZWQgcmV2ZW51ZSB0YXJpZmYnLFxuICB3YWxsOiAnU2xhc2hlcyB0cmFkZSBhcmNzOyB0cmlnZ2VycyByZXRhbGlhdGlvbicsXG59O1xuXG5leHBvcnQgY29uc3QgTU9ORVRBUllfSElOVFM6IFJlY29yZDxNb25ldGFyeVBvbGljeSwgc3RyaW5nPiA9IHtcbiAgZ29sZDogJ0RlZmxhdGlvbmFyeSBwZWc7IGhpZ2ggYmFuayBzdHJlc3MnLFxuICBtYW5hZ2VkOiAnTW9kZXJhdGUgY3JlZGl0IGFjY29tbW9kYXRpb24nLFxuICBkZXZhbHVlOiAnQ3V0cyB1bmVtcGxveW1lbnQ7IGJvb3N0cyBleHBvcnRzJyxcbn07XG5cbmV4cG9ydCBjb25zdCBGSVNDQUxfSElOVFM6IFJlY29yZDxGaXNjYWxQb2xpY3ksIHN0cmluZz4gPSB7XG4gIGF1c3Rlcml0eTogJ0N1dHMgZGVmaWNpdDsgZGVlcGVucyBqb2JsZXNzbmVzcycsXG4gIG5ldXRyYWw6ICdCYXNlbGluZSBwdWJsaWMgc3BlbmRpbmcnLFxuICB3b3JrczogJ1N0cm9uZyBqb2JzICYgc3RhYmlsaXR5IHN0aW11bHVzJyxcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsTmF0aW9ucygpOiBSZWNvcmQ8TmF0aW9uSWQsIE5hdGlvblN0YXRlPiB7XG4gIHJldHVybiB7XG4gICAgVVNBOiB7XG4gICAgICBpZDogJ1VTQScsXG4gICAgICBuYW1lOiAnVW5pdGVkIFN0YXRlcycsXG4gICAgICBzaG9ydE5hbWU6ICdVU0EnLFxuICAgICAgcm9sZTogJ1dhbGwgU3RyZWV0IENyZWRpdG9yICYgSW5kdXN0cmlhbCBDb3JlJyxcbiAgICAgIG1hcFg6IDAuMjIsXG4gICAgICBtYXBZOiAwLjM3LFxuICAgICAgdW5lbXBsb3ltZW50OiA1LjIsXG4gICAgICBzdGFiaWxpdHk6IDg0LFxuICAgICAgdHJhZGVPdXRwdXQ6IDEwMCxcbiAgICAgIGRlYnRTdHJlc3M6IDI4LFxuICAgICAgcG9saWN5OiB7IHRhcmlmZjogJ21vZGVyYXRlJywgbW9uZXRhcnk6ICdnb2xkJywgZmlzY2FsOiAnYXVzdGVyaXR5JyB9LFxuICAgICAgY29sbGFwc2VkOiBmYWxzZSxcbiAgICAgIGNvbGxhcHNlTG9ja01vbnRoczogMCxcbiAgICAgIGJyaWVmOiAnV2FsbCBTdHJlZXQgY3Jhc2ggcmVjYWxscyBzaG9ydC10ZXJtIGNyZWRpdCBmcm9tIEV1cm9wZSBhbmQgd2Vha2VucyBnbG9iYWwgaW1wb3J0IGRlbWFuZC4nLFxuICAgIH0sXG4gICAgREVVOiB7XG4gICAgICBpZDogJ0RFVScsXG4gICAgICBuYW1lOiAnR2VybWFueScsXG4gICAgICBzaG9ydE5hbWU6ICdERVUnLFxuICAgICAgcm9sZTogJ1dhci1EZWJ0IEJvcnJvd2VyICYgSW5kdXN0cmlhbCBIdWInLFxuICAgICAgbWFwWDogMC44NixcbiAgICAgIG1hcFk6IDAuMjcsXG4gICAgICB1bmVtcGxveW1lbnQ6IDkuNCxcbiAgICAgIHN0YWJpbGl0eTogNjQsXG4gICAgICB0cmFkZU91dHB1dDogOTYsXG4gICAgICBkZWJ0U3RyZXNzOiA1OCxcbiAgICAgIHBvbGljeTogeyB0YXJpZmY6ICdtb2RlcmF0ZScsIG1vbmV0YXJ5OiAnZ29sZCcsIGZpc2NhbDogJ2F1c3Rlcml0eScgfSxcbiAgICAgIGNvbGxhcHNlZDogZmFsc2UsXG4gICAgICBjb2xsYXBzZUxvY2tNb250aHM6IDAsXG4gICAgICBicmllZjogJ1JlbGlhbnQgb24gVVMgc2hvcnQtdGVybSBEYXdlcy9Zb3VuZyBsb2FuczsgYmFua2luZyBmcmVlemVzIHJhcGlkbHkgZnVlbCBwb2xpdGljYWwgZXh0cmVtaXNtLicsXG4gICAgfSxcbiAgICBHQlI6IHtcbiAgICAgIGlkOiAnR0JSJyxcbiAgICAgIG5hbWU6ICdHcmVhdCBCcml0YWluJyxcbiAgICAgIHNob3J0TmFtZTogJ0dCUicsXG4gICAgICByb2xlOiAnU3RlcmxpbmcgRmluYW5jZSAmIEltcGVyaWFsIFRyYWRlIEh1YicsXG4gICAgICBtYXBYOiAwLjY2LFxuICAgICAgbWFwWTogMC4xNixcbiAgICAgIHVuZW1wbG95bWVudDogOC42LFxuICAgICAgc3RhYmlsaXR5OiA4MCxcbiAgICAgIHRyYWRlT3V0cHV0OiA5OCxcbiAgICAgIGRlYnRTdHJlc3M6IDM0LFxuICAgICAgcG9saWN5OiB7IHRhcmlmZjogJ29wZW4nLCBtb25ldGFyeTogJ2dvbGQnLCBmaXNjYWw6ICdhdXN0ZXJpdHknIH0sXG4gICAgICBjb2xsYXBzZWQ6IGZhbHNlLFxuICAgICAgY29sbGFwc2VMb2NrTW9udGhzOiAwLFxuICAgICAgYnJpZWY6ICdPdmVydmFsdWVkIEdvbGQgU3RhbmRhcmQgcGFyaXR5IHNxdWVlemVzIEJyaXRpc2ggZXhwb3J0cyBhbmQgZXhwb3NlcyBMb25kb24gZ29sZCByZXNlcnZlcy4nLFxuICAgIH0sXG4gICAgRlJBOiB7XG4gICAgICBpZDogJ0ZSQScsXG4gICAgICBuYW1lOiAnRnJhbmNlJyxcbiAgICAgIHNob3J0TmFtZTogJ0ZSQScsXG4gICAgICByb2xlOiAnR29sZCBCbG9jIEFuY2hvciAmIENvbnRpbmVudGFsIFBvd2VyJyxcbiAgICAgIG1hcFg6IDAuNzIsXG4gICAgICBtYXBZOiAwLjUwLFxuICAgICAgdW5lbXBsb3ltZW50OiA0LjUsXG4gICAgICBzdGFiaWxpdHk6IDc4LFxuICAgICAgdHJhZGVPdXRwdXQ6IDk4LFxuICAgICAgZGVidFN0cmVzczogMjIsXG4gICAgICBwb2xpY3k6IHsgdGFyaWZmOiAnbW9kZXJhdGUnLCBtb25ldGFyeTogJ2dvbGQnLCBmaXNjYWw6ICduZXV0cmFsJyB9LFxuICAgICAgY29sbGFwc2VkOiBmYWxzZSxcbiAgICAgIGNvbGxhcHNlTG9ja01vbnRoczogMCxcbiAgICAgIGJyaWVmOiAnTWFzc2l2ZSBnb2xkIHJlc2VydmVzIGN1c2hpb24gZWFybHkgc2hvY2tzLCBidXQgY2xpbmdpbmcgdG8gZ29sZCBodXJ0cyBpZiByaXZhbHMgZGV2YWx1ZS4nLFxuICAgIH0sXG4gICAgTEFUOiB7XG4gICAgICBpZDogJ0xBVCcsXG4gICAgICBuYW1lOiAnTGF0aW4gQW1lcmljYScsXG4gICAgICBzaG9ydE5hbWU6ICdMQVQnLFxuICAgICAgcm9sZTogJ0NvbW1vZGl0eSBFeHBvcnRlcnMgKENvZmZlZSwgV2hlYXQsIFRpbiknLFxuICAgICAgbWFwWDogMC40MyxcbiAgICAgIG1hcFk6IDAuNzUsXG4gICAgICB1bmVtcGxveW1lbnQ6IDcuMCxcbiAgICAgIHN0YWJpbGl0eTogNzAsXG4gICAgICB0cmFkZU91dHB1dDogMTAwLFxuICAgICAgZGVidFN0cmVzczogNDgsXG4gICAgICBwb2xpY3k6IHsgdGFyaWZmOiAnb3BlbicsIG1vbmV0YXJ5OiAnZ29sZCcsIGZpc2NhbDogJ25ldXRyYWwnIH0sXG4gICAgICBjb2xsYXBzZWQ6IGZhbHNlLFxuICAgICAgY29sbGFwc2VMb2NrTW9udGhzOiAwLFxuICAgICAgYnJpZWY6ICdIZWF2aWx5IGV4cG9zZWQgdG8gY29sbGFwc2luZyByYXctbWF0ZXJpYWwgcHJpY2VzLCBmb3JlaWduIHRhcmlmZnMsIGFuZCBkb2xsYXIgZGVidCBzZXJ2aWNlLicsXG4gICAgfSxcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxMaW5rcygpOiBUcmFkZUxpbmtbXSB7XG4gIHJldHVybiBbXG4gICAgeyBpZDogJ3VzYS1kZXUnLCBmcm9tOiAnVVNBJywgdG86ICdERVUnLCBsYWJlbDogJ1dhci1EZWJ0IENyZWRpdCAmIE1hY2hpbmVyeScsIGJhc2VXZWlnaHQ6IDEuMTUsIHZvbHVtZTogOTYsIGJsb2NrZWQ6IGZhbHNlLCBhcmNDdXJ2ZTogLTAuMTQgfSxcbiAgICB7IGlkOiAndXNhLWdicicsIGZyb206ICdVU0EnLCB0bzogJ0dCUicsIGxhYmVsOiAnVHJhbnNhdGxhbnRpYyBDYXBpdGFsICYgR29vZHMnLCBiYXNlV2VpZ2h0OiAxLjIsIHZvbHVtZTogMTAwLCBibG9ja2VkOiBmYWxzZSwgYXJjQ3VydmU6IC0wLjE4IH0sXG4gICAgeyBpZDogJ3VzYS1sYXQnLCBmcm9tOiAnVVNBJywgdG86ICdMQVQnLCBsYWJlbDogJ0NvbW1vZGl0aWVzICYgRG9sbGFyIExvYW5zJywgYmFzZVdlaWdodDogMS4xLCB2b2x1bWU6IDEwMCwgYmxvY2tlZDogZmFsc2UsIGFyY0N1cnZlOiAtMC4xNSB9LFxuICAgIHsgaWQ6ICdnYnItZGV1JywgZnJvbTogJ0dCUicsIHRvOiAnREVVJywgbGFiZWw6ICdFdXJvcGVhbiBCYW5raW5nICYgU3RlZWwnLCBiYXNlV2VpZ2h0OiAxLjAsIHZvbHVtZTogOTYsIGJsb2NrZWQ6IGZhbHNlLCBhcmNDdXJ2ZTogLTAuMTAgfSxcbiAgICB7IGlkOiAnZ2JyLWZyYScsIGZyb206ICdHQlInLCB0bzogJ0ZSQScsIGxhYmVsOiAnQ2hhbm5lbCBUcmFkZSAmIEdvbGQgRmxvd3MnLCBiYXNlV2VpZ2h0OiAwLjk1LCB2b2x1bWU6IDk4LCBibG9ja2VkOiBmYWxzZSwgYXJjQ3VydmU6IDAuMTQgfSxcbiAgICB7IGlkOiAnZGV1LWZyYScsIGZyb206ICdERVUnLCB0bzogJ0ZSQScsIGxhYmVsOiAnUmVwYXJhdGlvbnMgJiBDb2FsL1N0ZWVsJywgYmFzZVdlaWdodDogMC45NSwgdm9sdW1lOiA5NSwgYmxvY2tlZDogZmFsc2UsIGFyY0N1cnZlOiAwLjEyIH0sXG4gICAgeyBpZDogJ2dici1sYXQnLCBmcm9tOiAnR0JSJywgdG86ICdMQVQnLCBsYWJlbDogJ1N0ZXJsaW5nIENvbW1vZGl0aWVzICYgU2hpcHBpbmcnLCBiYXNlV2VpZ2h0OiAxLjAsIHZvbHVtZTogOTgsIGJsb2NrZWQ6IGZhbHNlLCBhcmNDdXJ2ZTogMC4xNiB9LFxuICBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZm9ybWF0RGF0ZSh5ZWFyOiBudW1iZXIsIG1vbnRoOiBudW1iZXIpOiBzdHJpbmcge1xuICByZXR1cm4gYCR7TU9OVEhfTkFNRVNbKG1vbnRoIC0gMSkgJSAxMl19ICR7eWVhcn1gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0U2NoZWR1bGVkQ3Jpc2lzKHN0YXRlOiBTaW11bGF0aW9uU3RhdGUpOiBDcmlzaXNFdmVudCB8IG51bGwge1xuICBjb25zdCB7IHllYXIsIG1vbnRoLCB0cmlnZ2VyZWRFdmVudHMgfSA9IHN0YXRlO1xuICBjb25zdCBkYXRlTGFiZWwgPSBmb3JtYXREYXRlKHllYXIsIG1vbnRoKTtcblxuICAvLyAxLiBKdW4gMTkzMDogU21vb3QtSGF3bGV5IFRhcmlmZiBBY3RcbiAgaWYgKHllYXIgPT09IDE5MzAgJiYgbW9udGggPT09IDYgJiYgIXRyaWdnZXJlZEV2ZW50cy5pbmNsdWRlcygnc21vb3RfaGF3bGV5JykpIHtcbiAgICByZXR1cm4ge1xuICAgICAgaWQ6ICdzbW9vdF9oYXdsZXknLFxuICAgICAgdGl0bGU6ICdTbW9vdC1IYXdsZXkgVGFyaWZmIEJpbGwgUmVhY2hlcyBEZXNrJyxcbiAgICAgIGRhdGVMYWJlbCxcbiAgICAgIGJvZHk6ICdBbWlkIGZhbGxpbmcgVVMgZmFybSBwcmljZXMsIENvbmdyZXNzIHBhc3NlcyBzd2VlcGluZyB0YXJpZmYgaGlrZXMgb24gMjAsMDAwIGltcG9ydGVkIGdvb2RzLiBPdmVyIDEsMDAwIGVjb25vbWlzdHMgd2FybiBvZiBhIHJldGFsaWF0b3J5IHRyYWRlIHdhciB0aGF0IHdpbGwgc2hhdHRlciBnbG9iYWwgY29tbWVyY2UuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnc2lnbl93YWxsJyxcbiAgICAgICAgICBsYWJlbDogJ0VuYWN0IFNtb290LUhhd2xleSBUYXJpZmYgV2FsbCcsXG4gICAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1VTQSAtPiBUYXJpZmYgV2FsbCB8IEdsb2JhbCBUcmFkZSAtMTIgfCBTcGFya3MgRXVyb3BlYW4gcmV0YWxpYXRpb24nLFxuICAgICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgICAgcy5uYXRpb25zLlVTQS5wb2xpY3kudGFyaWZmID0gJ3dhbGwnO1xuICAgICAgICAgICAgcy5uYXRpb25zLlVTQS51bmVtcGxveW1lbnQgPSBNYXRoLm1heCgyLCBzLm5hdGlvbnMuVVNBLnVuZW1wbG95bWVudCAtIDAuOCk7XG4gICAgICAgICAgICBzLm5hdGlvbnMuTEFULnRyYWRlT3V0cHV0ID0gTWF0aC5tYXgoMjAsIHMubmF0aW9ucy5MQVQudHJhZGVPdXRwdXQgLSAxNCk7XG4gICAgICAgICAgICBzLm5hdGlvbnMuREVVLnRyYWRlT3V0cHV0ID0gTWF0aC5tYXgoMjAsIHMubmF0aW9ucy5ERVUudHJhZGVPdXRwdXQgLSAxMCk7XG4gICAgICAgICAgICBzLmNvbW1vZGl0eUluZGV4ID0gTWF0aC5tYXgoMjUsIHMuY29tbW9kaXR5SW5kZXggLSAxMik7XG4gICAgICAgICAgICByZXR1cm4gJ1NNT09ULUhBV0xFWSBTSUdORUQ6IFVTIEVSRUNUUyBUQVJJRkYgV0FMTCBcdTIwMTQgVFJBRElORyBQQVJUTkVSUyBUSFJFQVRFTiBSRVRBTElBVElPTic7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAndmV0b19vcGVuJyxcbiAgICAgICAgICBsYWJlbDogJ1ZldG8gQmlsbCAmIENvbnZlbmUgR2VuZXZhIFRhcmlmZiBUcnVjZScsXG4gICAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1VTQSAtPiBPcGVuIFRyYWRlIHwgSW5mbHVlbmNlIC0xNSB8IEdsb2JhbCBUcmFkZSArNicsXG4gICAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgICBzLm5hdGlvbnMuVVNBLnBvbGljeS50YXJpZmYgPSAnb3Blbic7XG4gICAgICAgICAgICBzLmluZmx1ZW5jZSA9IE1hdGgubWF4KDAsIHMuaW5mbHVlbmNlIC0gMTUpO1xuICAgICAgICAgICAgcy5uYXRpb25zLkxBVC50cmFkZU91dHB1dCA9IE1hdGgubWluKDEyMCwgcy5uYXRpb25zLkxBVC50cmFkZU91dHB1dCArIDYpO1xuICAgICAgICAgICAgcy5uYXRpb25zLlVTQS5zdGFiaWxpdHkgPSBNYXRoLm1heCgxMCwgcy5uYXRpb25zLlVTQS5zdGFiaWxpdHkgLSA0KTtcbiAgICAgICAgICAgIHJldHVybiAnR0VORVZBIFRBUklGRiBUUlVDRTogVVMgVkVUT0VTIFNNT09ULUhBV0xFWSBcdTIwMTQgQVRMQU5USUMgVFJBREUgTEFORVMgUkVNQUlOIE9QRU4nO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH07XG4gIH1cblxuICAvLyAyLiBNYXkgMTkzMTogQ2VudHJhbCBFdXJvcGVhbiBCYW5raW5nIFBhbmljIChDcmVkaXRhbnN0YWx0IC8gRGFuYXRiYW5rKVxuICBpZiAoeWVhciA9PT0gMTkzMSAmJiBtb250aCA9PT0gNSAmJiAhdHJpZ2dlcmVkRXZlbnRzLmluY2x1ZGVzKCdjcmVkaXRhbnN0YWx0JykpIHtcbiAgICByZXR1cm4ge1xuICAgICAgaWQ6ICdjcmVkaXRhbnN0YWx0JyxcbiAgICAgIHRpdGxlOiAnQ2VudHJhbCBFdXJvcGVhbiBCYW5raW5nIFBhbmljJyxcbiAgICAgIGRhdGVMYWJlbCxcbiAgICAgIGJvZHk6ICdWaWVubmFcdTIwMTlzIENyZWRpdGFuc3RhbHQgY29sbGFwc2VzLCB0cmlnZ2VyaW5nIGEgZmVyb2Npb3VzIGJhbmsgcnVuIGFjcm9zcyBHZXJtYW55LiBTaG9ydC10ZXJtIFdhbGwgU3RyZWV0IGxvYW5zIGFyZSBiZWluZyBwdWxsZWQgb3Zlcm5pZ2h0LCB0aHJlYXRlbmluZyBHZXJtYW4gc29sdmVuY3kgYW5kIGRlbW9jcmF0aWMgb3JkZXIuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnbW9yYXRvcml1bScsXG4gICAgICAgICAgbGFiZWw6ICdEZWNsYXJlIFdhci1EZWJ0IE1vcmF0b3JpdW0gJiBMaXF1aWRpdHkgQnJpZGdlJyxcbiAgICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnREVVIERlYnQgU3RyZXNzIC0yMCwgU3RhYmlsaXR5ICsxMCB8IEluZmx1ZW5jZSAtMjAnLFxuICAgICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgICAgcy5pbmZsdWVuY2UgPSBNYXRoLm1heCgwLCBzLmluZmx1ZW5jZSAtIDIwKTtcbiAgICAgICAgICAgIHMubmF0aW9ucy5ERVUuZGVidFN0cmVzcyA9IE1hdGgubWF4KDEwLCBzLm5hdGlvbnMuREVVLmRlYnRTdHJlc3MgLSAyMCk7XG4gICAgICAgICAgICBzLm5hdGlvbnMuREVVLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgcy5uYXRpb25zLkRFVS5zdGFiaWxpdHkgKyAxMCk7XG4gICAgICAgICAgICBzLm5hdGlvbnMuREVVLnVuZW1wbG95bWVudCA9IE1hdGgubWF4KDMsIHMubmF0aW9ucy5ERVUudW5lbXBsb3ltZW50IC0gMi4yKTtcbiAgICAgICAgICAgIHJldHVybiAnSE9PVkVSLVNUWUxFIE1PUkFUT1JJVU06IEVNRVJHRU5DWSBDUkVESVQgQlJJREdFIEhBTFRTIEdFUk1BTiBCQU5LIFJVTic7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnYXVzdGVyaXR5X2ZyZWV6ZScsXG4gICAgICAgICAgbGFiZWw6ICdFbmZvcmNlIEdvbGQgUGFyaXR5ICYgRW1lcmdlbmN5IEF1c3Rlcml0eScsXG4gICAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0RFVSAtPiBSaWdpZCBHb2xkICsgQXVzdGVyaXR5IHwgREVVIFVuZW1wICs1JSwgU3RhYmlsaXR5IC0xNCcsXG4gICAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgICBzLm5hdGlvbnMuREVVLnBvbGljeS5tb25ldGFyeSA9ICdnb2xkJztcbiAgICAgICAgICAgIHMubmF0aW9ucy5ERVUucG9saWN5LmZpc2NhbCA9ICdhdXN0ZXJpdHknO1xuICAgICAgICAgICAgcy5uYXRpb25zLkRFVS51bmVtcGxveW1lbnQgPSBNYXRoLm1pbig0NSwgcy5uYXRpb25zLkRFVS51bmVtcGxveW1lbnQgKyA1LjApO1xuICAgICAgICAgICAgcy5uYXRpb25zLkRFVS5zdGFiaWxpdHkgPSBNYXRoLm1heCgwLCBzLm5hdGlvbnMuREVVLnN0YWJpbGl0eSAtIDE0KTtcbiAgICAgICAgICAgIHMubmF0aW9ucy5HQlIuZGVidFN0cmVzcyA9IE1hdGgubWluKDEwMCwgcy5uYXRpb25zLkdCUi5kZWJ0U3RyZXNzICsgMTApO1xuICAgICAgICAgICAgcmV0dXJuICdEQU5BVEJBTksgQ0xPU0VTOiBHRVJNQU4gQ1JFRElUIEZSRUVaRSBTRU5EUyBVTkVNUExPWU1FTlQgU1VSR0lORyc7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfTtcbiAgfVxuXG4gIC8vIDMuIFNlcCAxOTMxOiBTdGVybGluZyBHb2xkIFN0YW5kYXJkIENyaXNpc1xuICBpZiAoeWVhciA9PT0gMTkzMSAmJiBtb250aCA9PT0gOSAmJiAhdHJpZ2dlcmVkRXZlbnRzLmluY2x1ZGVzKCdzdGVybGluZ19jcmlzaXMnKSkge1xuICAgIHJldHVybiB7XG4gICAgICBpZDogJ3N0ZXJsaW5nX2NyaXNpcycsXG4gICAgICB0aXRsZTogJ1J1biBvbiB0aGUgQmFuayBvZiBFbmdsYW5kJyxcbiAgICAgIGRhdGVMYWJlbCxcbiAgICAgIGJvZHk6ICdHb2xkIGRyYWlucyByYXBpZGx5IGZyb20gTG9uZG9uIHZhdWx0cyBhcyBFdXJvcGVhbiBiYW5rcyBzY3JhbWJsZSBmb3IgYnVsbGlvbi4gQnJpdGFpbiBmYWNlcyBhIGhpc3RvcmljIGNob2ljZTogYWJhbmRvbiB0aGUgR29sZCBTdGFuZGFyZCBvciBzbGFzaCB3YWdlcyBhbmQgcHVibGljIGJ1ZGdldHMgdG8gZGVmZW5kIHN0ZXJsaW5nLicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2xlYXZlX2dvbGQnLFxuICAgICAgICAgIGxhYmVsOiAnU3VzcGVuZCBHb2xkIFN0YW5kYXJkICYgRmxvYXQgU3RlcmxpbmcnLFxuICAgICAgICAgIGVmZmVjdFN1bW1hcnk6ICdHQlIgLT4gT2ZmIEdvbGQgfCBHQlIgVW5lbXAgLTMlLCBFeHBvcnRzICs4IHwgRlJBIEdvbGQgQmxvYyBwcmVzc3VyZScsXG4gICAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgICBzLm5hdGlvbnMuR0JSLnBvbGljeS5tb25ldGFyeSA9ICdkZXZhbHVlJztcbiAgICAgICAgICAgIHMubmF0aW9ucy5HQlIudW5lbXBsb3ltZW50ID0gTWF0aC5tYXgoMiwgcy5uYXRpb25zLkdCUi51bmVtcGxveW1lbnQgLSAzLjApO1xuICAgICAgICAgICAgcy5uYXRpb25zLkdCUi50cmFkZU91dHB1dCA9IE1hdGgubWluKDEyMCwgcy5uYXRpb25zLkdCUi50cmFkZU91dHB1dCArIDgpO1xuICAgICAgICAgICAgcy5uYXRpb25zLkdCUi5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIHMubmF0aW9ucy5HQlIuc3RhYmlsaXR5ICsgNik7XG4gICAgICAgICAgICBpZiAocy5uYXRpb25zLkZSQS5wb2xpY3kubW9uZXRhcnkgPT09ICdnb2xkJykge1xuICAgICAgICAgICAgICBzLm5hdGlvbnMuRlJBLnRyYWRlT3V0cHV0ID0gTWF0aC5tYXgoMjAsIHMubmF0aW9ucy5GUkEudHJhZGVPdXRwdXQgLSA2KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiAnQlJJVEFJTiBFWElUUyBHT0xEIFNUQU5EQVJEOiBTVEVSTElORyBERVZBTFVBVElPTiBTUEFSS1MgRVhQT1JUIFJFTElFRic7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAnZGVmZW5kX2dvbGQnLFxuICAgICAgICAgIGxhYmVsOiAnRGVmZW5kIEdvbGQgUGFyaXR5IHdpdGggU3RlZXAgUmF0ZSBIaWtlcycsXG4gICAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0dCUiAtPiBSaWdpZCBHb2xkICsgQXVzdGVyaXR5IHwgR0JSIFVuZW1wICs0JSwgU3RhYmlsaXR5IC0xMCcsXG4gICAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgICBzLm5hdGlvbnMuR0JSLnBvbGljeS5tb25ldGFyeSA9ICdnb2xkJztcbiAgICAgICAgICAgIHMubmF0aW9ucy5HQlIucG9saWN5LmZpc2NhbCA9ICdhdXN0ZXJpdHknO1xuICAgICAgICAgICAgcy5uYXRpb25zLkdCUi51bmVtcGxveW1lbnQgPSBNYXRoLm1pbig0NSwgcy5uYXRpb25zLkdCUi51bmVtcGxveW1lbnQgKyA0LjApO1xuICAgICAgICAgICAgcy5uYXRpb25zLkdCUi5zdGFiaWxpdHkgPSBNYXRoLm1heCgwLCBzLm5hdGlvbnMuR0JSLnN0YWJpbGl0eSAtIDEwKTtcbiAgICAgICAgICAgIHJldHVybiAnQkFOSyBPRiBFTkdMQU5EIEhJS0VTIFJBVEVTOiBCUlVUQUwgREVGTEFUSU9OIFNRVUVFWkVTIEJSSVRJU0ggSU5EVVNUUlknO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH07XG4gIH1cblxuICAvLyA0LiBKdWwgMTkzMjogR2xvYmFsIENvbW1vZGl0eSBQcmljZSBDcmFzaFxuICBpZiAoeWVhciA9PT0gMTkzMiAmJiBtb250aCA9PT0gNyAmJiAhdHJpZ2dlcmVkRXZlbnRzLmluY2x1ZGVzKCdjb21tb2RpdHlfY3Jhc2gnKSkge1xuICAgIHJldHVybiB7XG4gICAgICBpZDogJ2NvbW1vZGl0eV9jcmFzaCcsXG4gICAgICB0aXRsZTogJ0dsb2JhbCBDb21tb2RpdHkgUHJpY2UgQ29sbGFwc2UnLFxuICAgICAgZGF0ZUxhYmVsLFxuICAgICAgYm9keTogJ0NvZmZlZSwgd2hlYXQsIHRpbiwgYW5kIG5pdHJhdGUgcHJpY2VzIHBsdW5nZSB0byBoYWxmIHRoZWlyIDE5MjkgdmFsdWUuIExhdGluIEFtZXJpY2FuIGV4cG9ydGVycyBmYWNlIHNvdmVyZWlnbiBkZWZhdWx0IHVubGVzcyBjcmVkaXRvciBuYXRpb25zIGxvd2VyIGJhcnJpZXJzIG9yIHJlc3RydWN0dXJlIGRlYnRzLicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3N0YWJpbGl6ZV9jb21tb2RpdGllcycsXG4gICAgICAgICAgbGFiZWw6ICdDb29yZGluYXRlIENvbW1vZGl0eSBDcmVkaXQgJiBPcGVuIE1hcmtldHMnLFxuICAgICAgICAgIGVmZmVjdFN1bW1hcnk6ICdMQVQgLT4gT2ZmIEdvbGQgKyBQdWJsaWMgV29ya3MgfCBDb21tb2RpdHkgSW5kZXggKzE0IHwgSW5mbHVlbmNlIC0xNScsXG4gICAgICAgICAgYXBwbHk6IChzKSA9PiB7XG4gICAgICAgICAgICBzLmluZmx1ZW5jZSA9IE1hdGgubWF4KDAsIHMuaW5mbHVlbmNlIC0gMTUpO1xuICAgICAgICAgICAgcy5jb21tb2RpdHlJbmRleCA9IE1hdGgubWluKDExNSwgcy5jb21tb2RpdHlJbmRleCArIDE0KTtcbiAgICAgICAgICAgIHMubmF0aW9ucy5MQVQucG9saWN5Lm1vbmV0YXJ5ID0gJ2RldmFsdWUnO1xuICAgICAgICAgICAgcy5uYXRpb25zLkxBVC5wb2xpY3kuZmlzY2FsID0gJ3dvcmtzJztcbiAgICAgICAgICAgIHMubmF0aW9ucy5MQVQuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCBzLm5hdGlvbnMuTEFULnN0YWJpbGl0eSArIDEwKTtcbiAgICAgICAgICAgIHMubmF0aW9ucy5MQVQudW5lbXBsb3ltZW50ID0gTWF0aC5tYXgoMywgcy5uYXRpb25zLkxBVC51bmVtcGxveW1lbnQgLSAyLjUpO1xuICAgICAgICAgICAgcmV0dXJuICdDT01NT0RJVFkgQUNDT1JEIFNJR05FRDogREVCVCBSRUxJRUYgU1RBQklMSVpFUyBMQVRJTiBBTUVSSUNBTiBFWFBPUlRFUlMnO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2RlZmF1bHRfd2F2ZScsXG4gICAgICAgICAgbGFiZWw6ICdMZWF2ZSBFeHBvcnRlcnMgdG8gTWFya2V0IERlZmxhdGlvbicsXG4gICAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0NvbW1vZGl0eSBJbmRleCAtMTUgfCBMQVQgU3RhYmlsaXR5IC0xNSwgVHJhZGUgLTE0JyxcbiAgICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICAgIHMuY29tbW9kaXR5SW5kZXggPSBNYXRoLm1heCgyMCwgcy5jb21tb2RpdHlJbmRleCAtIDE1KTtcbiAgICAgICAgICAgIHMubmF0aW9ucy5MQVQuc3RhYmlsaXR5ID0gTWF0aC5tYXgoMCwgcy5uYXRpb25zLkxBVC5zdGFiaWxpdHkgLSAxNSk7XG4gICAgICAgICAgICBzLm5hdGlvbnMuTEFULnRyYWRlT3V0cHV0ID0gTWF0aC5tYXgoMTUsIHMubmF0aW9ucy5MQVQudHJhZGVPdXRwdXQgLSAxNCk7XG4gICAgICAgICAgICBzLm5hdGlvbnMuTEFULnVuZW1wbG95bWVudCA9IE1hdGgubWluKDQ1LCBzLm5hdGlvbnMuTEFULnVuZW1wbG95bWVudCArIDQuNSk7XG4gICAgICAgICAgICByZXR1cm4gJ0NPTU1PRElUWSBDUkFTSDogQ09GRkVFICYgV0hFQVQgUExVTkdFIFx1MjAxNCBTT1ZFUkVJR04gREVGQVVMVFMgU1BSRUFEJztcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICB9XG5cbiAgLy8gNS4gSnVuIDE5MzM6IExvbmRvbiBXb3JsZCBFY29ub21pYyBDb25mZXJlbmNlXG4gIGlmICh5ZWFyID09PSAxOTMzICYmIG1vbnRoID09PSA2ICYmICF0cmlnZ2VyZWRFdmVudHMuaW5jbHVkZXMoJ2xvbmRvbl9jb25mZXJlbmNlJykpIHtcbiAgICByZXR1cm4ge1xuICAgICAgaWQ6ICdsb25kb25fY29uZmVyZW5jZScsXG4gICAgICB0aXRsZTogJ0xvbmRvbiBXb3JsZCBFY29ub21pYyBDb25mZXJlbmNlJyxcbiAgICAgIGRhdGVMYWJlbCxcbiAgICAgIGJvZHk6ICdEZWxlZ2F0ZXMgZnJvbSA2NiBuYXRpb25zIGdhdGhlciB0byBlbmQgYmVnZ2FyLXRoeS1uZWlnaGJvciBwb2xpY2llcy4gV2lsbCB0aGUgZ3JlYXQgcG93ZXJzIGNvb3JkaW5hdGUgY291bnRlci1jeWNsaWNhbCByZWNvdmVyeSBhbmQgY3VycmVuY3kgcmVmbGF0aW9uLCBvciBzcGxpbnRlciBpbnRvIHJpdmFsIGJsb2NzPycsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2Nvb3JkaW5hdGVkX3JlZmxhdGlvbicsXG4gICAgICAgICAgbGFiZWw6ICdMYXVuY2ggQ29vcmRpbmF0ZWQgUmVmbGF0aW9uICYgUHVibGljIFdvcmtzJyxcbiAgICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVVNBICYgRlJBIC0+IFB1YmxpYyBXb3JrcyB8IEFsbCBOYXRpb25zIFN0YWJpbGl0eSArNiB8IEluZmx1ZW5jZSAtMjAnLFxuICAgICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgICAgcy5pbmZsdWVuY2UgPSBNYXRoLm1heCgwLCBzLmluZmx1ZW5jZSAtIDIwKTtcbiAgICAgICAgICAgIHMubmF0aW9ucy5VU0EucG9saWN5Lm1vbmV0YXJ5ID0gJ2RldmFsdWUnO1xuICAgICAgICAgICAgcy5uYXRpb25zLlVTQS5wb2xpY3kuZmlzY2FsID0gJ3dvcmtzJztcbiAgICAgICAgICAgIGlmICghcy5uYXRpb25zLkZSQS5jb2xsYXBzZWQpIHtcbiAgICAgICAgICAgICAgcy5uYXRpb25zLkZSQS5wb2xpY3kuZmlzY2FsID0gJ3dvcmtzJztcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGZvciAoY29uc3QgaWQgb2YgTkFUSU9OX09SREVSKSB7XG4gICAgICAgICAgICAgIGlmICghcy5uYXRpb25zW2lkXS5jb2xsYXBzZWQpIHtcbiAgICAgICAgICAgICAgICBzLm5hdGlvbnNbaWRdLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgcy5uYXRpb25zW2lkXS5zdGFiaWxpdHkgKyA2KTtcbiAgICAgICAgICAgICAgICBzLm5hdGlvbnNbaWRdLnRyYWRlT3V0cHV0ID0gTWF0aC5taW4oMTI1LCBzLm5hdGlvbnNbaWRdLnRyYWRlT3V0cHV0ICsgNSk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiAnTE9ORE9OIFJFQ09WRVJZIFBBQ1Q6IENPT1JESU5BVEVEIFBVQkxJQyBXT1JLUyBMSUZUIEdMT0JBTCBERU1BTkQnO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ3JpdmFsX2Jsb2NzJyxcbiAgICAgICAgICBsYWJlbDogJ0NvbmZlcmVuY2UgQ29sbGFwc2VzIGludG8gUml2YWwgQ3VycmVuY3kgQmxvY3MnLFxuICAgICAgICAgIGVmZmVjdFN1bW1hcnk6ICdGUkEgLT4gVGFyaWZmIFdhbGwgfCBHbG9iYWwgVHJhZGUgLTggfCBJbmZsdWVuY2UgKzE1JyxcbiAgICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICAgIHMuaW5mbHVlbmNlID0gTWF0aC5taW4oMTAwLCBzLmluZmx1ZW5jZSArIDE1KTtcbiAgICAgICAgICAgIHMubmF0aW9ucy5GUkEucG9saWN5LnRhcmlmZiA9ICd3YWxsJztcbiAgICAgICAgICAgIHMubmF0aW9ucy5VU0EudHJhZGVPdXRwdXQgPSBNYXRoLm1heCgyMCwgcy5uYXRpb25zLlVTQS50cmFkZU91dHB1dCAtIDYpO1xuICAgICAgICAgICAgcy5uYXRpb25zLkdCUi50cmFkZU91dHB1dCA9IE1hdGgubWF4KDIwLCBzLm5hdGlvbnMuR0JSLnRyYWRlT3V0cHV0IC0gNik7XG4gICAgICAgICAgICByZXR1cm4gJ0xPTkRPTiBDT05GRVJFTkNFIEZBSUxTOiBOQVRJT05TIFJFVFJFQVQgSU5UTyBQUk9URUNUSU9OSVNUIEJMT0NTJztcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9O1xuICB9XG5cbiAgLy8gRHluYW1pYyBTeXN0ZW1pYyBFdmVudDogUmV0YWxpYXRvcnkgVGFyaWZmIFNwaXJhbFxuICBjb25zdCB3YWxsQ291bnQgPSBOQVRJT05fT1JERVIuZmlsdGVyKChpZCkgPT4gc3RhdGUubmF0aW9uc1tpZF0ucG9saWN5LnRhcmlmZiA9PT0gJ3dhbGwnKS5sZW5ndGg7XG4gIGlmICh3YWxsQ291bnQgPj0gMiAmJiAhdHJpZ2dlcmVkRXZlbnRzLmluY2x1ZGVzKCd0YXJpZmZfc3BpcmFsJykgJiYgc3RhdGUubW9udGhzRWxhcHNlZCA+PSAxMikge1xuICAgIHJldHVybiB7XG4gICAgICBpZDogJ3RhcmlmZl9zcGlyYWwnLFxuICAgICAgdGl0bGU6ICdSZXRhbGlhdG9yeSBUYXJpZmYgU3BpcmFsIScsXG4gICAgICBkYXRlTGFiZWwsXG4gICAgICBib2R5OiAnQmVnZ2FyLXRoeS1uZWlnaGJvciB0YXJpZmYgd2FsbHMgaGF2ZSBwcm92b2tlZCB0aXQtZm9yLXRhdCBpbXBvcnQgcXVvdGFzIGFjcm9zcyB0aGUgQXRsYW50aWMuIE1lcmNoYW50IHNoaXBwaW5nIHNpdHMgaWRsZSBpbiBoYXJib3IgYXMgYmlsYXRlcmFsIHRyYWRlIGFyY3MgZnJhY3R1cmUuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGlkOiAncm9sbGJhY2tfdGFyaWZmcycsXG4gICAgICAgICAgbGFiZWw6ICdCcm9rZXIgUmVjaXByb2NhbCBUYXJpZmYgUmVkdWN0aW9ucycsXG4gICAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1NoaWZ0cyBUYXJpZmYgV2FsbHMgdG8gTW9kZXJhdGUgfCBJbmZsdWVuY2UgLTIwIHwgVHJhZGUgcmVjb3ZlcnMnLFxuICAgICAgICAgIGFwcGx5OiAocykgPT4ge1xuICAgICAgICAgICAgcy5pbmZsdWVuY2UgPSBNYXRoLm1heCgwLCBzLmluZmx1ZW5jZSAtIDIwKTtcbiAgICAgICAgICAgIGZvciAoY29uc3QgaWQgb2YgTkFUSU9OX09SREVSKSB7XG4gICAgICAgICAgICAgIGlmICghcy5uYXRpb25zW2lkXS5jb2xsYXBzZWQgJiYgcy5uYXRpb25zW2lkXS5wb2xpY3kudGFyaWZmID09PSAnd2FsbCcpIHtcbiAgICAgICAgICAgICAgICBzLm5hdGlvbnNbaWRdLnBvbGljeS50YXJpZmYgPSAnbW9kZXJhdGUnO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByZXR1cm4gJ1JFQ0lQUk9DQUwgVFJBREUgQUNDT1JEOiBSRVRBTElBVE9SWSBUQVJJRkYgV0FMTFMgUk9MTEVEIEJBQ0snO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBpZDogJ2VuZHVyZV9zcGlyYWwnLFxuICAgICAgICAgIGxhYmVsOiAnQWNjZXB0IFByb3RlY3Rpb25pc3QgUmV0YWxpYXRpb24nLFxuICAgICAgICAgIGVmZmVjdFN1bW1hcnk6ICdBbGwgbmF0aW9ucyBUcmFkZSBPdXRwdXQgLTggfCBDb21tb2RpdHkgSW5kZXggLTEwJyxcbiAgICAgICAgICBhcHBseTogKHMpID0+IHtcbiAgICAgICAgICAgIHMuY29tbW9kaXR5SW5kZXggPSBNYXRoLm1heCgxNSwgcy5jb21tb2RpdHlJbmRleCAtIDEwKTtcbiAgICAgICAgICAgIGZvciAoY29uc3QgaWQgb2YgTkFUSU9OX09SREVSKSB7XG4gICAgICAgICAgICAgIHMubmF0aW9uc1tpZF0udHJhZGVPdXRwdXQgPSBNYXRoLm1heCgxNSwgcy5uYXRpb25zW2lkXS50cmFkZU91dHB1dCAtIDgpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuICdHTE9CQUwgVFJBREUgU1BJUkFMOiBSRVRBTElBVE9SWSBRVU9UQVMgU1RSQU5HTEUgV09STEQgU0hJUFBJTkcnO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH07XG4gIH1cblxuICByZXR1cm4gbnVsbDtcbn1cbiIsICJpbXBvcnQgeyBOQVRJT05fT1JERVIgfSBmcm9tICcuL2RhdGEnO1xuaW1wb3J0IHR5cGUgeyBOYXRpb25JZCwgTmF0aW9uU3RhdGUsIFNpbXVsYXRpb25TdGF0ZSwgVHJhZGVMaW5rIH0gZnJvbSAnLi90eXBlcyc7XG5cbmludGVyZmFjZSBSZWN0IHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xufVxuXG4vLyBDcm9wIHdpbmRvdyBvZiBhc3NldHMvYXJ0X2RlY29fbWFwX2JnLnBuZyBmb2N1c2VkIG9uIHRoZSBBdGxhbnRpYyBXb3JsZCAoQW1lcmljYXMgKyBFdXJvcGUpXG5jb25zdCBDUk9QID0geyB4MDogMC4yMiwgeTA6IDAuMDgsIHgxOiAwLjk0LCB5MTogMC45NCB9O1xuXG5leHBvcnQgY2xhc3MgTWFwUmVuZGVyZXIge1xuICBwcml2YXRlIGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQ7XG4gIHByaXZhdGUgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQ7XG4gIHByaXZhdGUgYmdJbWc6IEhUTUxJbWFnZUVsZW1lbnQ7XG4gIHByaXZhdGUgYmdMb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBjc3NXID0gODAwO1xuICBwcml2YXRlIGNzc0ggPSA1MDA7XG4gIHByaXZhdGUgZHByID0gMTtcbiAgcHJpdmF0ZSBtYXBSZWN0OiBSZWN0ID0geyB4OiAwLCB5OiAwLCB3OiA4MDAsIGg6IDUwMCB9O1xuICBwcml2YXRlIG5vZGVQb3NpdGlvbnM6IFJlY29yZDxOYXRpb25JZCwgeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgcjogbnVtYmVyIH0+ID0ge1xuICAgIFVTQTogeyB4OiAwLCB5OiAwLCByOiAzNCB9LFxuICAgIERFVTogeyB4OiAwLCB5OiAwLCByOiAzNCB9LFxuICAgIEdCUjogeyB4OiAwLCB5OiAwLCByOiAzNCB9LFxuICAgIEZSQTogeyB4OiAwLCB5OiAwLCByOiAzNCB9LFxuICAgIExBVDogeyB4OiAwLCB5OiAwLCByOiAzNCB9LFxuICB9O1xuICBwcml2YXRlIGhvdmVyTmF0aW9uOiBOYXRpb25JZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG9uU2VsZWN0OiAoaWQ6IE5hdGlvbklkKSA9PiB2b2lkO1xuICBwcml2YXRlIHJlc2l6ZU9ic2VydmVyOiBSZXNpemVPYnNlcnZlciB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKGNhbnZhczogSFRNTENhbnZhc0VsZW1lbnQsIG9uU2VsZWN0OiAoaWQ6IE5hdGlvbklkKSA9PiB2b2lkKSB7XG4gICAgdGhpcy5jYW52YXMgPSBjYW52YXM7XG4gICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoJzJkJyk7XG4gICAgaWYgKCFjdHgpIHRocm93IG5ldyBFcnJvcignMkQgY2FudmFzIGNvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICB0aGlzLmN0eCA9IGN0eDtcbiAgICB0aGlzLm9uU2VsZWN0ID0gb25TZWxlY3Q7XG5cbiAgICB0aGlzLmJnSW1nID0gbmV3IEltYWdlKCk7XG4gICAgdGhpcy5iZ0ltZy5vbmxvYWQgPSAoKSA9PiB7XG4gICAgICB0aGlzLmJnTG9hZGVkID0gdHJ1ZTtcbiAgICB9O1xuICAgIHRoaXMuYmdJbWcuc3JjID0gJ2Fzc2V0cy9hcnRfZGVjb19tYXBfYmcucG5nJztcblxuICAgIHRoaXMuYmluZEV2ZW50cygpO1xuICAgIHRoaXMucmVzaXplKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgdGhpcy5jYW52YXMuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCB0aGlzLmhhbmRsZVBvaW50ZXJEb3duKTtcbiAgICB0aGlzLmNhbnZhcy5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIHRoaXMuaGFuZGxlUG9pbnRlck1vdmUpO1xuICAgIHRoaXMuY2FudmFzLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJsZWF2ZScsIHRoaXMuaGFuZGxlUG9pbnRlckxlYXZlKTtcbiAgICB3aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5yZXNpemUpO1xuICAgIGlmICh0eXBlb2YgUmVzaXplT2JzZXJ2ZXIgIT09ICd1bmRlZmluZWQnICYmIHRoaXMuY2FudmFzLnBhcmVudEVsZW1lbnQpIHtcbiAgICAgIHRoaXMucmVzaXplT2JzZXJ2ZXIgPSBuZXcgUmVzaXplT2JzZXJ2ZXIoKCkgPT4gdGhpcy5yZXNpemUoKSk7XG4gICAgICB0aGlzLnJlc2l6ZU9ic2VydmVyLm9ic2VydmUodGhpcy5jYW52YXMucGFyZW50RWxlbWVudCk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5jYW52YXMucmVtb3ZlRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCB0aGlzLmhhbmRsZVBvaW50ZXJEb3duKTtcbiAgICB0aGlzLmNhbnZhcy5yZW1vdmVFdmVudExpc3RlbmVyKCdwb2ludGVybW92ZScsIHRoaXMuaGFuZGxlUG9pbnRlck1vdmUpO1xuICAgIHRoaXMuY2FudmFzLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJsZWF2ZScsIHRoaXMuaGFuZGxlUG9pbnRlckxlYXZlKTtcbiAgICB3aW5kb3cucmVtb3ZlRXZlbnRMaXN0ZW5lcigncmVzaXplJywgdGhpcy5yZXNpemUpO1xuICAgIHRoaXMucmVzaXplT2JzZXJ2ZXI/LmRpc2Nvbm5lY3QoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNpemUgPSAoKTogdm9pZCA9PiB7XG4gICAgY29uc3QgcGFyZW50ID0gdGhpcy5jYW52YXMucGFyZW50RWxlbWVudDtcbiAgICBpZiAoIXBhcmVudCkgcmV0dXJuO1xuICAgIGNvbnN0IHJlY3QgPSBwYXJlbnQuZ2V0Qm91bmRpbmdDbGllbnRSZWN0KCk7XG4gICAgdGhpcy5jc3NXID0gTWF0aC5tYXgoMjAwLCBNYXRoLmZsb29yKHJlY3Qud2lkdGgpKTtcbiAgICB0aGlzLmNzc0ggPSBNYXRoLm1heCgxODAsIE1hdGguZmxvb3IocmVjdC5oZWlnaHQpKTtcbiAgICB0aGlzLmRwciA9IE1hdGgubWluKHdpbmRvdy5kZXZpY2VQaXhlbFJhdGlvIHx8IDEsIDIpO1xuXG4gICAgdGhpcy5jYW52YXMud2lkdGggPSBNYXRoLmZsb29yKHRoaXMuY3NzVyAqIHRoaXMuZHByKTtcbiAgICB0aGlzLmNhbnZhcy5oZWlnaHQgPSBNYXRoLmZsb29yKHRoaXMuY3NzSCAqIHRoaXMuZHByKTtcbiAgICB0aGlzLmN0eC5zZXRUcmFuc2Zvcm0odGhpcy5kcHIsIDAsIDAsIHRoaXMuZHByLCAwLCAwKTtcblxuICAgIC8vIFNhZmUgaW5uZXIgZnJhbWUgZm9yIG1hcCBub2RlcyBzbyBkaWFscyBuZXZlciBjbGlwIGVkZ2VzXG4gICAgY29uc3QgcGFkWCA9IE1hdGgubWF4KDM2LCB0aGlzLmNzc1cgKiAwLjA2KTtcbiAgICBjb25zdCBwYWRZID0gTWF0aC5tYXgoMzQsIHRoaXMuY3NzSCAqIDAuMDcpO1xuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IHBhZFgsXG4gICAgICB5OiBwYWRZLFxuICAgICAgdzogTWF0aC5tYXgoMTIwLCB0aGlzLmNzc1cgLSBwYWRYICogMiksXG4gICAgICBoOiBNYXRoLm1heCgxMjAsIHRoaXMuY3NzSCAtIHBhZFkgKiAyIC0gMTYpLCAvLyBsZWF2ZSByb29tIGZvciBib3R0b20tbGVmdCBsZWdlbmRcbiAgICB9O1xuICB9O1xuXG4gIHByaXZhdGUgaGl0VGVzdChjbGllbnRYOiBudW1iZXIsIGNsaWVudFk6IG51bWJlcik6IE5hdGlvbklkIHwgbnVsbCB7XG4gICAgY29uc3QgcmVjdCA9IHRoaXMuY2FudmFzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpO1xuICAgIGNvbnN0IHggPSBjbGllbnRYIC0gcmVjdC5sZWZ0O1xuICAgIGNvbnN0IHkgPSBjbGllbnRZIC0gcmVjdC50b3A7XG4gICAgbGV0IGJlc3Q6IE5hdGlvbklkIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REaXN0ID0gSW5maW5pdHk7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIE5BVElPTl9PUkRFUikge1xuICAgICAgY29uc3QgcCA9IHRoaXMubm9kZVBvc2l0aW9uc1tpZF07XG4gICAgICBjb25zdCBoaXRSYWRpdXMgPSBNYXRoLm1heChwLnIgKyAxMiwgNDQpO1xuICAgICAgY29uc3QgZCA9IE1hdGguaHlwb3QoeCAtIHAueCwgeSAtIHAueSk7XG4gICAgICBpZiAoZCA8PSBoaXRSYWRpdXMgJiYgZCA8IGJlc3REaXN0KSB7XG4gICAgICAgIGJlc3QgPSBpZDtcbiAgICAgICAgYmVzdERpc3QgPSBkO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gYmVzdDtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlUG9pbnRlckRvd24gPSAoZTogUG9pbnRlckV2ZW50KTogdm9pZCA9PiB7XG4gICAgY29uc3QgaGl0ID0gdGhpcy5oaXRUZXN0KGUuY2xpZW50WCwgZS5jbGllbnRZKTtcbiAgICBpZiAoaGl0KSB7XG4gICAgICB0aGlzLm9uU2VsZWN0KGhpdCk7XG4gICAgfVxuICB9O1xuXG4gIHByaXZhdGUgaGFuZGxlUG9pbnRlck1vdmUgPSAoZTogUG9pbnRlckV2ZW50KTogdm9pZCA9PiB7XG4gICAgY29uc3QgaGl0ID0gdGhpcy5oaXRUZXN0KGUuY2xpZW50WCwgZS5jbGllbnRZKTtcbiAgICB0aGlzLmhvdmVyTmF0aW9uID0gaGl0O1xuICAgIHRoaXMuY2FudmFzLnN0eWxlLmN1cnNvciA9IGhpdCA/ICdwb2ludGVyJyA6ICdkZWZhdWx0JztcbiAgfTtcblxuICBwcml2YXRlIGhhbmRsZVBvaW50ZXJMZWF2ZSA9ICgpOiB2b2lkID0+IHtcbiAgICB0aGlzLmhvdmVyTmF0aW9uID0gbnVsbDtcbiAgICB0aGlzLmNhbnZhcy5zdHlsZS5jdXJzb3IgPSAnZGVmYXVsdCc7XG4gIH07XG5cbiAgcHVibGljIHJlbmRlcihzdGF0ZTogU2ltdWxhdGlvblN0YXRlLCBhbmltVGltZVNlYzogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY3R4ID0gdGhpcy5jdHg7XG4gICAgY29uc3QgdyA9IHRoaXMuY3NzVztcbiAgICBjb25zdCBoID0gdGhpcy5jc3NIO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBBcnQtRGVjbyBNYXBcbiAgICBjdHguZmlsbFN0eWxlID0gJyMwYjEyMWUnO1xuICAgIGN0eC5maWxsUmVjdCgwLCAwLCB3LCBoKTtcblxuICAgIGlmICh0aGlzLmJnTG9hZGVkICYmIHRoaXMuYmdJbWcubmF0dXJhbFdpZHRoID4gMCkge1xuICAgICAgY29uc3QgaXcgPSB0aGlzLmJnSW1nLm5hdHVyYWxXaWR0aDtcbiAgICAgIGNvbnN0IGloID0gdGhpcy5iZ0ltZy5uYXR1cmFsSGVpZ2h0O1xuICAgICAgY29uc3Qgc3ggPSBpdyAqIENST1AueDA7XG4gICAgICBjb25zdCBzeSA9IGloICogQ1JPUC55MDtcbiAgICAgIGNvbnN0IHN3ID0gaXcgKiAoQ1JPUC54MSAtIENST1AueDApO1xuICAgICAgY29uc3Qgc2ggPSBpaCAqIChDUk9QLnkxIC0gQ1JPUC55MCk7XG5cbiAgICAgIC8vIENvdmVyIHNjYWxpbmcgc28gdGhlcmUgYXJlIG5vIGVtcHR5IGJsYWNrIGJhcnNcbiAgICAgIGNvbnN0IHNyY0FzcGVjdCA9IHN3IC8gc2g7XG4gICAgICBjb25zdCBkc3RBc3BlY3QgPSB3IC8gaDtcbiAgICAgIGxldCBkcmF3VyA9IHc7XG4gICAgICBsZXQgZHJhd0ggPSBoO1xuICAgICAgbGV0IGRyYXdYID0gMDtcbiAgICAgIGxldCBkcmF3WSA9IDA7XG4gICAgICBpZiAoZHN0QXNwZWN0ID4gc3JjQXNwZWN0KSB7XG4gICAgICAgIGRyYXdXID0gdztcbiAgICAgICAgZHJhd0ggPSB3IC8gc3JjQXNwZWN0O1xuICAgICAgICBkcmF3WSA9IChoIC0gZHJhd0gpICogMC41O1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZHJhd0ggPSBoO1xuICAgICAgICBkcmF3VyA9IGggKiBzcmNBc3BlY3Q7XG4gICAgICAgIGRyYXdYID0gKHcgLSBkcmF3VykgKiAwLjU7XG4gICAgICB9XG4gICAgICBjdHguc2F2ZSgpO1xuICAgICAgY3R4Lmdsb2JhbEFscGhhID0gMC45MjtcbiAgICAgIGN0eC5kcmF3SW1hZ2UodGhpcy5iZ0ltZywgc3gsIHN5LCBzdywgc2gsIGRyYXdYLCBkcmF3WSwgZHJhd1csIGRyYXdIKTtcbiAgICAgIGN0eC5yZXN0b3JlKCk7XG4gICAgfVxuXG4gICAgLy8gU3VidGxlIGRhcmsgdmlnbmV0dGUgJiBBcnQtRGVjbyBicmFzcyBpbm5lciBmcmFtZVxuICAgIGNvbnN0IHZpZyA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCh3ICogMC41LCBoICogMC41LCBNYXRoLm1pbih3LCBoKSAqIDAuMjUsIHcgKiAwLjUsIGggKiAwLjUsIE1hdGgubWF4KHcsIGgpICogMC43Mik7XG4gICAgdmlnLmFkZENvbG9yU3RvcCgwLCAncmdiYSgxMSwgMTgsIDMwLCAwLjA0KScpO1xuICAgIHZpZy5hZGRDb2xvclN0b3AoMSwgJ3JnYmEoNiwgMTAsIDE4LCAwLjU1KScpO1xuICAgIGN0eC5maWxsU3R5bGUgPSB2aWc7XG4gICAgY3R4LmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuXG4gICAgY3R4LnN0cm9rZVN0eWxlID0gJ3JnYmEoMjAxLCAxNjIsIDc1LCAwLjI4KSc7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDE7XG4gICAgY3R4LnN0cm9rZVJlY3QoOC41LCA4LjUsIHcgLSAxNywgaCAtIDE3KTtcblxuICAgIC8vIDIuIENvbXB1dGUgcmVzcG9uc2l2ZSBkaWFsIHJhZGl1cyAmIHBvc2l0aW9uc1xuICAgIGNvbnN0IGRpYWxSID0gTWF0aC5tYXgoMjQsIE1hdGgubWluKDM2LCBNYXRoLm1pbih3LCBoKSAqIDAuMDcyKSk7XG4gICAgZm9yIChjb25zdCBpZCBvZiBOQVRJT05fT1JERVIpIHtcbiAgICAgIGNvbnN0IG4gPSBzdGF0ZS5uYXRpb25zW2lkXTtcbiAgICAgIHRoaXMubm9kZVBvc2l0aW9uc1tpZF0gPSB7XG4gICAgICAgIHg6IHRoaXMubWFwUmVjdC54ICsgbi5tYXBYICogdGhpcy5tYXBSZWN0LncsXG4gICAgICAgIHk6IHRoaXMubWFwUmVjdC55ICsgbi5tYXBZICogdGhpcy5tYXBSZWN0LmgsXG4gICAgICAgIHI6IGRpYWxSLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICAvLyAzLiBEcmF3IGFuaW1hdGVkIFRyYWRlIEFyY3NcbiAgICBmb3IgKGNvbnN0IGxpbmsgb2Ygc3RhdGUubGlua3MpIHtcbiAgICAgIHRoaXMuZHJhd1RyYWRlQXJjKGN0eCwgbGluaywgc3RhdGUsIGFuaW1UaW1lU2VjKTtcbiAgICB9XG5cbiAgICAvLyA0LiBEcmF3IEJyYXNzIE5hdGlvbiBEaWFsc1xuICAgIGZvciAoY29uc3QgaWQgb2YgTkFUSU9OX09SREVSKSB7XG4gICAgICBjb25zdCBuID0gc3RhdGUubmF0aW9uc1tpZF07XG4gICAgICBjb25zdCBwb3MgPSB0aGlzLm5vZGVQb3NpdGlvbnNbaWRdO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHN0YXRlLnNlbGVjdGVkTmF0aW9uID09PSBpZDtcbiAgICAgIGNvbnN0IGlzSG92ZXIgPSB0aGlzLmhvdmVyTmF0aW9uID09PSBpZDtcbiAgICAgIHRoaXMuZHJhd05hdGlvbkRpYWwoY3R4LCBuLCBwb3MueCwgcG9zLnksIHBvcy5yLCBpc1NlbGVjdGVkLCBpc0hvdmVyLCBhbmltVGltZVNlYyk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkcmF3VHJhZGVBcmMoXG4gICAgY3R4OiBDYW52YXNSZW5kZXJpbmdDb250ZXh0MkQsXG4gICAgbGluazogVHJhZGVMaW5rLFxuICAgIHN0YXRlOiBTaW11bGF0aW9uU3RhdGUsXG4gICAgdDogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGEgPSB0aGlzLm5vZGVQb3NpdGlvbnNbbGluay5mcm9tXTtcbiAgICBjb25zdCBiID0gdGhpcy5ub2RlUG9zaXRpb25zW2xpbmsudG9dO1xuICAgIGNvbnN0IG14ID0gKGEueCArIGIueCkgKiAwLjU7XG4gICAgY29uc3QgbXkgPSAoYS55ICsgYi55KSAqIDAuNTtcbiAgICBjb25zdCBkeCA9IGIueCAtIGEueDtcbiAgICBjb25zdCBkeSA9IGIueSAtIGEueTtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpIHx8IDE7XG4gICAgLy8gUGVycGVuZGljdWxhciBvZmZzZXQgZm9yIGdyYWNlZnVsIEFydC1EZWNvIGN1cnZlXG4gICAgY29uc3QgbnggPSAtZHkgLyBkaXN0O1xuICAgIGNvbnN0IG55ID0gZHggLyBkaXN0O1xuICAgIGNvbnN0IGNweCA9IG14ICsgbnggKiBkaXN0ICogbGluay5hcmNDdXJ2ZTtcbiAgICBjb25zdCBjcHkgPSBteSArIG55ICogZGlzdCAqIGxpbmsuYXJjQ3VydmU7XG5cbiAgICBjb25zdCBpc0hpZ2hsaWdodGVkID0gc3RhdGUuc2VsZWN0ZWROYXRpb24gPT09IGxpbmsuZnJvbSB8fCBzdGF0ZS5zZWxlY3RlZE5hdGlvbiA9PT0gbGluay50bztcbiAgICBjb25zdCBub3JtVm9sID0gTWF0aC5tYXgoMC4wOCwgTWF0aC5taW4oMS4yLCBsaW5rLnZvbHVtZSAvIDEwMCkpO1xuXG4gICAgbGV0IGNvbG9yID0gJyMzOGM5OTgnOyAvLyBoZWFsdGh5IGVtZXJhbGRcbiAgICBsZXQgZ2xvdyA9ICdyZ2JhKDU2LCAyMDEsIDE1MiwgMC4yNCknO1xuICAgIGlmIChsaW5rLmJsb2NrZWQgfHwgbGluay52b2x1bWUgPCA0Mikge1xuICAgICAgY29sb3IgPSAnI2UwNGEzZic7IC8vIHRhcmlmZiB3YWxsIC8gZnJlZXplXG4gICAgICBnbG93ID0gJ3JnYmEoMjI0LCA3NCwgNjMsIDAuMjUpJztcbiAgICB9IGVsc2UgaWYgKGxpbmsudm9sdW1lIDwgNzQpIHtcbiAgICAgIGNvbG9yID0gJyNlOGI4NGInOyAvLyBzdHJhaW5lZCBnb2xkL2FtYmVyXG4gICAgICBnbG93ID0gJ3JnYmEoMjMyLCAxODQsIDc1LCAwLjI0KSc7XG4gICAgfVxuXG4gICAgY29uc3QgbGluZVcgPSAoMS42ICsgbm9ybVZvbCAqIDMuNCkgKiAoaXNIaWdobGlnaHRlZCA/IDEuMiA6IDAuOTIpO1xuXG4gICAgY3R4LnNhdmUoKTtcbiAgICAvLyBTb2Z0IG91dGVyIGdsb3dcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyhhLngsIGEueSk7XG4gICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oY3B4LCBjcHksIGIueCwgYi55KTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBnbG93O1xuICAgIGN0eC5saW5lV2lkdGggPSBsaW5lVyArIDQ7XG4gICAgY3R4LnN0cm9rZSgpO1xuXG4gICAgLy8gTWFpbiB0cmFkZSBhcmNcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4Lm1vdmVUbyhhLngsIGEueSk7XG4gICAgY3R4LnF1YWRyYXRpY0N1cnZlVG8oY3B4LCBjcHksIGIueCwgYi55KTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBjb2xvcjtcbiAgICBjdHgubGluZVdpZHRoID0gbGluZVc7XG4gICAgY3R4Lmdsb2JhbEFscGhhID0gaXNIaWdobGlnaHRlZCA/IDAuOTYgOiAwLjY4O1xuICAgIGlmIChsaW5rLmJsb2NrZWQpIHtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNywgNl0pO1xuICAgIH1cbiAgICBjdHguc3Ryb2tlKCk7XG4gICAgY3R4LnNldExpbmVEYXNoKFtdKTtcblxuICAgIC8vIEFuaW1hdGVkIHRyYWRlIHB1bHNlcyBhbG9uZyBjdXJ2ZVxuICAgIGNvbnN0IHB1bHNlQ291bnQgPSBsaW5rLmJsb2NrZWQgPyAxIDogMjtcbiAgICBjb25zdCBzcGVlZCA9ICgwLjE0ICsgbm9ybVZvbCAqIDAuMjIpICogKHN0YXRlLnBhdXNlZCA/IDAuMjUgOiAxKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHB1bHNlQ291bnQ7IGkrKykge1xuICAgICAgY29uc3QgdSA9ICh0ICogc3BlZWQgKyBpIC8gcHVsc2VDb3VudCArIChsaW5rLmZyb20uY2hhckNvZGVBdCgwKSAlIDcpICogMC4xMykgJSAxO1xuICAgICAgY29uc3QgaW52ID0gMSAtIHU7XG4gICAgICBjb25zdCBweCA9IGludiAqIGludiAqIGEueCArIDIgKiBpbnYgKiB1ICogY3B4ICsgdSAqIHUgKiBiLng7XG4gICAgICBjb25zdCBweSA9IGludiAqIGludiAqIGEueSArIDIgKiBpbnYgKiB1ICogY3B5ICsgdSAqIHUgKiBiLnk7XG5cbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5hcmMocHgsIHB5LCBpc0hpZ2hsaWdodGVkID8gMy41IDogMi42LCAwLCBNYXRoLlBJICogMik7XG4gICAgICBjdHguZmlsbFN0eWxlID0gbGluay5ibG9ja2VkID8gJyNmZjljOTQnIDogJyNmZmY0ZDQnO1xuICAgICAgY3R4Lmdsb2JhbEFscGhhID0gaXNIaWdobGlnaHRlZCA/IDAuOTUgOiAwLjc4O1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICB9XG5cbiAgICAvLyBUYXJpZmYgd2FsbCBiYXJyaWVyIHRpY2sgYXQgbWlkcG9pbnQgd2hlbiBibG9ja2VkXG4gICAgaWYgKGxpbmsuYmxvY2tlZCkge1xuICAgICAgY29uc3QgbWlkWCA9IDAuMjUgKiBhLnggKyAwLjUgKiBjcHggKyAwLjI1ICogYi54O1xuICAgICAgY29uc3QgbWlkWSA9IDAuMjUgKiBhLnkgKyAwLjUgKiBjcHkgKyAwLjI1ICogYi55O1xuICAgICAgY3R4Lmdsb2JhbEFscGhhID0gMC45NTtcbiAgICAgIGN0eC5maWxsU3R5bGUgPSAnIzVlMTQxMSc7XG4gICAgICBjdHguc3Ryb2tlU3R5bGUgPSAnI2ZmN2E3MCc7XG4gICAgICBjdHgubGluZVdpZHRoID0gMS40O1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LnJlY3QobWlkWCAtIDYsIG1pZFkgLSA2LCAxMiwgMTIpO1xuICAgICAgY3R4LmZpbGwoKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICAgIGN0eC5tb3ZlVG8obWlkWCAtIDMsIG1pZFkgLSAzKTtcbiAgICAgIGN0eC5saW5lVG8obWlkWCArIDMsIG1pZFkgKyAzKTtcbiAgICAgIGN0eC5tb3ZlVG8obWlkWCArIDMsIG1pZFkgLSAzKTtcbiAgICAgIGN0eC5saW5lVG8obWlkWCAtIDMsIG1pZFkgKyAzKTtcbiAgICAgIGN0eC5zdHJva2UoKTtcbiAgICB9XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3TmF0aW9uRGlhbChcbiAgICBjdHg6IENhbnZhc1JlbmRlcmluZ0NvbnRleHQyRCxcbiAgICBuOiBOYXRpb25TdGF0ZSxcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHI6IG51bWJlcixcbiAgICBpc1NlbGVjdGVkOiBib29sZWFuLFxuICAgIGlzSG92ZXI6IGJvb2xlYW4sXG4gICAgdDogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGN0eC5zYXZlKCk7XG5cbiAgICAvLyBQdWxzaW5nIHNlbGVjdGlvbiBoYWxvXG4gICAgaWYgKGlzU2VsZWN0ZWQgfHwgaXNIb3Zlcikge1xuICAgICAgY29uc3QgcHVsc2UgPSBpc1NlbGVjdGVkID8gMSArIE1hdGguc2luKHQgKiA0KSAqIDAuMDggOiAxLjAzO1xuICAgICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgICAgY3R4LmFyYyh4LCB5LCAociArIDkpICogcHVsc2UsIDAsIE1hdGguUEkgKiAyKTtcbiAgICAgIGN0eC5zdHJva2VTdHlsZSA9IGlzU2VsZWN0ZWQgPyAncmdiYSgyMzIsIDE5OSwgMTE3LCAwLjg1KScgOiAncmdiYSgyMzIsIDE5OSwgMTE3LCAwLjQyKSc7XG4gICAgICBjdHgubGluZVdpZHRoID0gaXNTZWxlY3RlZCA/IDIuMiA6IDEuNDtcbiAgICAgIGN0eC5zZXRMaW5lRGFzaChbNiwgNF0pO1xuICAgICAgY3R4LnN0cm9rZSgpO1xuICAgICAgY3R4LnNldExpbmVEYXNoKFtdKTtcbiAgICB9XG5cbiAgICAvLyBEcm9wIHNoYWRvd1xuICAgIGN0eC5iZWdpblBhdGgoKTtcbiAgICBjdHguYXJjKHgsIHkgKyAzLCByICsgMywgMCwgTWF0aC5QSSAqIDIpO1xuICAgIGN0eC5maWxsU3R5bGUgPSAncmdiYSgwLCAwLCAwLCAwLjUyKSc7XG4gICAgY3R4LmZpbGwoKTtcblxuICAgIC8vIERhcmsgQXJ0LURlY28gbWVkYWxsaW9uIGJhc2VcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyh4LCB5LCByLCAwLCBNYXRoLlBJICogMik7XG4gICAgY3R4LmZpbGxTdHlsZSA9IG4uY29sbGFwc2VkID8gJyMyYTEwMTMnIDogJyMxMTFiMmInO1xuICAgIGN0eC5maWxsKCk7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gaXNTZWxlY3RlZCA/ICcjZjRkOThkJyA6IG4uY29sbGFwc2VkID8gJyNlMDRhM2YnIDogJyNjOWEyNGInO1xuICAgIGN0eC5saW5lV2lkdGggPSBpc1NlbGVjdGVkID8gMi42IDogMS44O1xuICAgIGN0eC5zdHJva2UoKTtcblxuICAgIC8vIE91dGVyIFN0YWJpbGl0eSBSaW5nICh0b3AtY2xvY2t3aXNlIGFyYylcbiAgICBjb25zdCBzdGFydEFuZ2xlID0gLU1hdGguUEkgKiAwLjU7XG4gICAgY29uc3Qgc3RhYkZyYWMgPSBNYXRoLm1heCgwLjAyLCBuLnN0YWJpbGl0eSAvIDEwMCk7XG4gICAgY29uc3Qgc3RhYkNvbG9yID0gbi5zdGFiaWxpdHkgPCAzMCA/ICcjZTA0YTNmJyA6IG4uc3RhYmlsaXR5IDwgNTUgPyAnI2U4Yjg0YicgOiAnIzM4Yzk5OCc7XG4gICAgY3R4LmJlZ2luUGF0aCgpO1xuICAgIGN0eC5hcmMoeCwgeSwgciAtIDQsIHN0YXJ0QW5nbGUsIHN0YXJ0QW5nbGUgKyBNYXRoLlBJICogMiAqIHN0YWJGcmFjKTtcbiAgICBjdHguc3Ryb2tlU3R5bGUgPSBzdGFiQ29sb3I7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDMuMjtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBJbm5lciBVbmVtcGxveW1lbnQgQmFyb21ldGVyIEFyYyAoYm90dG9tIHN3ZWVwKVxuICAgIGNvbnN0IHVuZW1wRnJhYyA9IE1hdGgubWluKDEsIG4udW5lbXBsb3ltZW50IC8gMzUpO1xuICAgIGNvbnN0IHVuZW1wQ29sb3IgPSBuLnVuZW1wbG95bWVudCA+IDIyID8gJyNlMDRhM2YnIDogbi51bmVtcGxveW1lbnQgPiAxMyA/ICcjZThiODRiJyA6ICcjN2FjOWIwJztcbiAgICBjdHguYmVnaW5QYXRoKCk7XG4gICAgY3R4LmFyYyh4LCB5LCByIC0gOSwgTWF0aC5QSSAqIDAuNzgsIE1hdGguUEkgKiAwLjc4ICsgTWF0aC5QSSAqIDEuNDQgKiB1bmVtcEZyYWMpO1xuICAgIGN0eC5zdHJva2VTdHlsZSA9IHVuZW1wQ29sb3I7XG4gICAgY3R4LmxpbmVXaWR0aCA9IDIuMjtcbiAgICBjdHguc3Ryb2tlKCk7XG5cbiAgICAvLyBDZW50ZXIgTmF0aW9uIENvZGUgJiBVbmVtcGxveW1lbnQgJVxuICAgIGN0eC5maWxsU3R5bGUgPSAnI2YzZWFkNic7XG4gICAgY3R4LmZvbnQgPSBgNzAwICR7TWF0aC5yb3VuZChyICogMC40Mil9cHggU3BhY2VNb25vLCBtb25vc3BhY2VgO1xuICAgIGN0eC50ZXh0QWxpZ24gPSAnY2VudGVyJztcbiAgICBjdHgudGV4dEJhc2VsaW5lID0gJ21pZGRsZSc7XG4gICAgY3R4LmZpbGxUZXh0KG4uc2hvcnROYW1lLCB4LCB5IC0gciAqIDAuMTQpO1xuXG4gICAgY3R4LmZpbGxTdHlsZSA9IHVuZW1wQ29sb3I7XG4gICAgY3R4LmZvbnQgPSBgNzAwICR7TWF0aC5yb3VuZChyICogMC4zMCl9cHggU3BhY2VNb25vLCBtb25vc3BhY2VgO1xuICAgIGN0eC5maWxsVGV4dChgJHtuLnVuZW1wbG95bWVudC50b0ZpeGVkKDApfSVgLCB4LCB5ICsgciAqIDAuMjcpO1xuXG4gICAgLy8gQ29tcGFjdCBQb2xpY3kgLyBDcmlzaXMgVGFnIFBsYXRlIGJlbG93IGRpYWxcbiAgICBjb25zdCB0YWdzOiBzdHJpbmdbXSA9IFtdO1xuICAgIGlmIChuLmNvbGxhcHNlZCkge1xuICAgICAgdGFncy5wdXNoKCdDT0xMQVBTRUQnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKG4ucG9saWN5LnRhcmlmZiA9PT0gJ3dhbGwnKSB0YWdzLnB1c2goJ1dBTEwnKTtcbiAgICAgIGlmIChuLnBvbGljeS5tb25ldGFyeSA9PT0gJ2dvbGQnKSB0YWdzLnB1c2goJ0dPTEQnKTtcbiAgICAgIGVsc2UgaWYgKG4ucG9saWN5Lm1vbmV0YXJ5ID09PSAnZGV2YWx1ZScpIHRhZ3MucHVzaCgnRkxPQVQnKTtcbiAgICAgIGlmIChuLnBvbGljeS5maXNjYWwgPT09ICd3b3JrcycpIHRhZ3MucHVzaCgnV09SS1MnKTtcbiAgICB9XG4gICAgY29uc3QgdGFnVGV4dCA9IHRhZ3Muc2xpY2UoMCwgMikuam9pbignIFx1MDBCNyAnKSB8fCAnTkVVVFJBTCc7XG4gICAgY3R4LmZvbnQgPSAnNzAwIDkuNXB4IFNwYWNlTW9ubywgbW9ub3NwYWNlJztcbiAgICBjb25zdCB0ZXh0VyA9IGN0eC5tZWFzdXJlVGV4dCh0YWdUZXh0KS53aWR0aDtcbiAgICBjb25zdCBwaWxsVyA9IHRleHRXICsgMTI7XG4gICAgY29uc3QgcGlsbEggPSAxNTtcbiAgICBjb25zdCBwaWxsWCA9IHggLSBwaWxsVyAqIDAuNTtcbiAgICBjb25zdCBwaWxsWSA9IHkgKyByICsgNTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSBuLmNvbGxhcHNlZFxuICAgICAgPyAncmdiYSgxMzAsIDI0LCAyMCwgMC45NCknXG4gICAgICA6IG4ucG9saWN5LnRhcmlmZiA9PT0gJ3dhbGwnXG4gICAgICA/ICdyZ2JhKDkyLCAzNCwgMjQsIDAuOTIpJ1xuICAgICAgOiAncmdiYSgxMiwgMjAsIDM0LCAwLjg4KSc7XG4gICAgY3R4LnN0cm9rZVN0eWxlID0gbi5jb2xsYXBzZWQgPyAnI2ZmN2E3MCcgOiAncmdiYSgyMDEsIDE2MiwgNzUsIDAuNjUpJztcbiAgICBjdHgubGluZVdpZHRoID0gMTtcbiAgICBjdHguZmlsbFJlY3QocGlsbFgsIHBpbGxZLCBwaWxsVywgcGlsbEgpO1xuICAgIGN0eC5zdHJva2VSZWN0KHBpbGxYLCBwaWxsWSwgcGlsbFcsIHBpbGxIKTtcblxuICAgIGN0eC5maWxsU3R5bGUgPSBuLmNvbGxhcHNlZCA/ICcjZmZkZWRjJyA6ICcjZjNlYWQ2JztcbiAgICBjdHguZmlsbFRleHQodGFnVGV4dCwgeCwgcGlsbFkgKyBwaWxsSCAqIDAuNSArIDAuNSk7XG5cbiAgICBjdHgucmVzdG9yZSgpO1xuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgY3JlYXRlSW5pdGlhbExpbmtzLFxuICBjcmVhdGVJbml0aWFsTmF0aW9ucyxcbiAgZm9ybWF0RGF0ZSxcbiAgZ2V0U2NoZWR1bGVkQ3Jpc2lzLFxuICBOQVRJT05fT1JERVIsXG59IGZyb20gJy4vZGF0YSc7XG5pbXBvcnQgdHlwZSB7XG4gIEZpc2NhbFBvbGljeSxcbiAgTW9uZXRhcnlQb2xpY3ksXG4gIE5hdGlvbklkLFxuICBTaW11bGF0aW9uU3RhdGUsXG4gIFRhcmlmZlBvbGljeSxcbiAgVGlja2VySXRlbSxcbn0gZnJvbSAnLi90eXBlcyc7XG5cbmxldCBhbGVydENvdW50ZXIgPSAxO1xuXG5leHBvcnQgY29uc3QgUE9MSUNZX1NISUZUX0NPU1QgPSAxMDtcblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUluaXRpYWxTdGF0ZSgpOiBTaW11bGF0aW9uU3RhdGUge1xuICBjb25zdCBuYXRpb25zID0gY3JlYXRlSW5pdGlhbE5hdGlvbnMoKTtcbiAgY29uc3QgbGlua3MgPSBjcmVhdGVJbml0aWFsTGlua3MoKTtcbiAgY29uc3Qgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSA9IHtcbiAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgeWVhcjogMTkyOSxcbiAgICBtb250aDogMTAsXG4gICAgbW9udGhzRWxhcHNlZDogMCxcbiAgICBtYXhNb250aHM6IDg2LCAvLyBPY3QgMTkyOSAtPiBEZWMgMTkzNlxuICAgIHBhdXNlZDogZmFsc2UsXG4gICAgc3BlZWQ6IDEsXG4gICAgaW5mbHVlbmNlOiAxMDAsXG4gICAgZ2xvYmFsVHJhZGU6IDEwMCxcbiAgICBhdmdVbmVtcGxveW1lbnQ6IDYuOSxcbiAgICBnbG9iYWxTdGFiaWxpdHk6IDc1LFxuICAgIGNvbW1vZGl0eUluZGV4OiAxMDAsXG4gICAgc2VsZWN0ZWROYXRpb246ICdVU0EnLFxuICAgIG5hdGlvbnMsXG4gICAgbGlua3MsXG4gICAgYWN0aXZlQ3Jpc2lzOiBudWxsLFxuICAgIHRyaWdnZXJlZEV2ZW50czogW10sXG4gICAgc2NvcmU6IDAsXG4gICAgZ3JhZGU6ICdCJyxcbiAgICB2ZXJkaWN0OiAnJyxcbiAgICBjb2xsYXBzZVJlYXNvbjogbnVsbCxcbiAgICB0aWNrZXI6IFtcbiAgICAgIHsgdGV4dDogJ09DVCAxOTI5IFx1MDBCNyBXQUxMIFNUUkVFVCBDUkFTSEVTIFx1MjAxNCBESklBIFBMVU5HRVMgQVMgTUFSR0lOIENBTExTIFNXRUVQIE5FVyBZT1JLJywgdG9uZTogJ2NyaXQnIH0sXG4gICAgICB7IHRleHQ6ICdHRU5FVkEgREVTSyBcdTAwQjcgTEVBR1VFIE9GIE5BVElPTlMgTU9OSVRPUlMgR0VSTUFOIFdBUi1ERUJUIExPQU5TICYgQVRMQU5USUMgVFJBREUnLCB0b25lOiAnbmV1dHJhbCcgfSxcbiAgICAgIHsgdGV4dDogJ0NPTU1PRElUSUVTIFx1MDBCNyBXSEVBVCAmIENPRkZFRSBNQVJLRVRTIEJSQUNFIEZPUiBGQUxMSU5HIElNUE9SVCBERU1BTkQnLCB0b25lOiAnbmV1dHJhbCcgfSxcbiAgICAgIHsgdGV4dDogJ0dPTEQgU1RBTkRBUkQgXHUwMEI3IExPTkRPTiAmIFBBUklTIERFRkVORCBCVUxMSU9OIFBBUklUWSBBTUlEIENSRURJVCBUSUdIVEVOSU5HJywgdG9uZTogJ25ldXRyYWwnIH0sXG4gICAgXSxcbiAgICBsYXN0QWxlcnQ6IG51bGwsXG4gIH07XG4gIHJlY29tcHV0ZUFnZ3JlZ2F0ZXMoc3RhdGUpO1xuICByZXR1cm4gc3RhdGU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwdXNoVGlja2VyKHN0YXRlOiBTaW11bGF0aW9uU3RhdGUsIHRleHQ6IHN0cmluZywgdG9uZTogVGlja2VySXRlbVsndG9uZSddID0gJ25ldXRyYWwnKTogdm9pZCB7XG4gIHN0YXRlLnRpY2tlci51bnNoaWZ0KHsgdGV4dCwgdG9uZSB9KTtcbiAgaWYgKHN0YXRlLnRpY2tlci5sZW5ndGggPiAxMCkge1xuICAgIHN0YXRlLnRpY2tlci5sZW5ndGggPSAxMDtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0QWxlcnQoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSwgdGV4dDogc3RyaW5nLCBjcml0ID0gZmFsc2UpOiB2b2lkIHtcbiAgc3RhdGUubGFzdEFsZXJ0ID0geyB0ZXh0LCBjcml0LCBpZDogYWxlcnRDb3VudGVyKysgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5UG9saWN5Q2hhbmdlKFxuICBzdGF0ZTogU2ltdWxhdGlvblN0YXRlLFxuICBuYXRpb25JZDogTmF0aW9uSWQsXG4gIGxldmVyOiAndGFyaWZmJyB8ICdtb25ldGFyeScgfCAnZmlzY2FsJyxcbiAgdmFsdWU6IFRhcmlmZlBvbGljeSB8IE1vbmV0YXJ5UG9saWN5IHwgRmlzY2FsUG9saWN5XG4pOiB7IG9rOiBib29sZWFuOyByZWFzb24/OiBzdHJpbmcgfSB7XG4gIGNvbnN0IG5hdGlvbiA9IHN0YXRlLm5hdGlvbnNbbmF0aW9uSWRdO1xuICBpZiAoIW5hdGlvbikgcmV0dXJuIHsgb2s6IGZhbHNlLCByZWFzb246ICdVbmtub3duIG5hdGlvbicgfTtcbiAgaWYgKG5hdGlvbi5jb2xsYXBzZWQpIHtcbiAgICBzZXRBbGVydChzdGF0ZSwgYCR7bmF0aW9uLm5hbWV9IGdvdmVybm1lbnQgY29sbGFwc2VkIFx1MjAxNCBwb2xpY3kgbG9ja2VkICgke25hdGlvbi5jb2xsYXBzZUxvY2tNb250aHN9bSlgLCB0cnVlKTtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0dvdmVybm1lbnQgY29sbGFwc2VkJyB9O1xuICB9XG4gIGlmIChuYXRpb24ucG9saWN5W2xldmVyXSA9PT0gdmFsdWUpIHtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0FscmVhZHkgYWN0aXZlJyB9O1xuICB9XG4gIGlmIChzdGF0ZS5pbmZsdWVuY2UgPCBQT0xJQ1lfU0hJRlRfQ09TVCkge1xuICAgIHNldEFsZXJ0KHN0YXRlLCBgTmVlZCAke1BPTElDWV9TSElGVF9DT1NUfSBMZWFndWUgSW5mbHVlbmNlIHRvIHNoaWZ0IHBvbGljeWAsIGZhbHNlKTtcbiAgICByZXR1cm4geyBvazogZmFsc2UsIHJlYXNvbjogJ0luc3VmZmljaWVudCBpbmZsdWVuY2UnIH07XG4gIH1cblxuICBzdGF0ZS5pbmZsdWVuY2UgPSBNYXRoLm1heCgwLCBzdGF0ZS5pbmZsdWVuY2UgLSBQT0xJQ1lfU0hJRlRfQ09TVCk7XG5cbiAgaWYgKGxldmVyID09PSAndGFyaWZmJykge1xuICAgIG5hdGlvbi5wb2xpY3kudGFyaWZmID0gdmFsdWUgYXMgVGFyaWZmUG9saWN5O1xuICAgIGNvbnN0IGxhYmVsID0gdmFsdWUgPT09ICd3YWxsJyA/ICdUQVJJRkYgV0FMTCcgOiB2YWx1ZSA9PT0gJ29wZW4nID8gJ09QRU4gVFJBREUnIDogJ01PREVSQVRFIFRBUklGRlMnO1xuICAgIHB1c2hUaWNrZXIoXG4gICAgICBzdGF0ZSxcbiAgICAgIGAke2Zvcm1hdERhdGUoc3RhdGUueWVhciwgc3RhdGUubW9udGgpfSBcdTAwQjcgJHtuYXRpb24uc2hvcnROYW1lfSBBRE9QVFMgJHtsYWJlbH1gLFxuICAgICAgdmFsdWUgPT09ICd3YWxsJyA/ICdjcml0JyA6IHZhbHVlID09PSAnb3BlbicgPyAnZ29vZCcgOiAnbmV1dHJhbCdcbiAgICApO1xuICB9IGVsc2UgaWYgKGxldmVyID09PSAnbW9uZXRhcnknKSB7XG4gICAgbmF0aW9uLnBvbGljeS5tb25ldGFyeSA9IHZhbHVlIGFzIE1vbmV0YXJ5UG9saWN5O1xuICAgIGNvbnN0IGxhYmVsID0gdmFsdWUgPT09ICdnb2xkJyA/ICdSSUdJRCBHT0xEIFNUQU5EQVJEJyA6IHZhbHVlID09PSAnZGV2YWx1ZScgPyAnT0ZGLUdPTEQgREVWQUxVQVRJT04nIDogJ01BTkFHRUQgRkxPQVQnO1xuICAgIHB1c2hUaWNrZXIoXG4gICAgICBzdGF0ZSxcbiAgICAgIGAke2Zvcm1hdERhdGUoc3RhdGUueWVhciwgc3RhdGUubW9udGgpfSBcdTAwQjcgJHtuYXRpb24uc2hvcnROYW1lfSBTSElGVFMgVE8gJHtsYWJlbH1gLFxuICAgICAgdmFsdWUgPT09ICdkZXZhbHVlJyA/ICdnb29kJyA6IHZhbHVlID09PSAnZ29sZCcgPyAnY3JpdCcgOiAnbmV1dHJhbCdcbiAgICApO1xuICB9IGVsc2Uge1xuICAgIG5hdGlvbi5wb2xpY3kuZmlzY2FsID0gdmFsdWUgYXMgRmlzY2FsUG9saWN5O1xuICAgIGNvbnN0IGxhYmVsID0gdmFsdWUgPT09ICd3b3JrcycgPyAnUFVCTElDIFdPUktTIFNUSU1VTFVTJyA6IHZhbHVlID09PSAnYXVzdGVyaXR5JyA/ICdCVURHRVQgQVVTVEVSSVRZJyA6ICdORVVUUkFMIEJVREdFVCc7XG4gICAgcHVzaFRpY2tlcihcbiAgICAgIHN0YXRlLFxuICAgICAgYCR7Zm9ybWF0RGF0ZShzdGF0ZS55ZWFyLCBzdGF0ZS5tb250aCl9IFx1MDBCNyAke25hdGlvbi5zaG9ydE5hbWV9IEVOQUNUUyAke2xhYmVsfWAsXG4gICAgICB2YWx1ZSA9PT0gJ3dvcmtzJyA/ICdnb29kJyA6IHZhbHVlID09PSAnYXVzdGVyaXR5JyA/ICdjcml0JyA6ICduZXV0cmFsJ1xuICAgICk7XG4gIH1cblxuICByZWNvbXB1dGVBZ2dyZWdhdGVzKHN0YXRlKTtcbiAgcmV0dXJuIHsgb2s6IHRydWUgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlc29sdmVDcmlzaXMoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSwgY2hvaWNlSW5kZXg6IG51bWJlcik6IGJvb2xlYW4ge1xuICBpZiAoIXN0YXRlLmFjdGl2ZUNyaXNpcykgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBjaG9pY2UgPSBzdGF0ZS5hY3RpdmVDcmlzaXMuY2hvaWNlc1tjaG9pY2VJbmRleF07XG4gIGlmICghY2hvaWNlKSByZXR1cm4gZmFsc2U7XG5cbiAgY29uc3QgaGVhZGxpbmUgPSBjaG9pY2UuYXBwbHkoc3RhdGUpO1xuICBwdXNoVGlja2VyKHN0YXRlLCBgJHtmb3JtYXREYXRlKHN0YXRlLnllYXIsIHN0YXRlLm1vbnRoKX0gXHUwMEI3ICR7aGVhZGxpbmV9YCwgJ25ldXRyYWwnKTtcbiAgc2V0QWxlcnQoc3RhdGUsIGhlYWRsaW5lLCBmYWxzZSk7XG4gIHN0YXRlLmFjdGl2ZUNyaXNpcyA9IG51bGw7XG4gIHN0YXRlLnBhdXNlZCA9IGZhbHNlO1xuICByZWNvbXB1dGVBZ2dyZWdhdGVzKHN0YXRlKTtcbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzdGVwTW9udGgoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSk6IHtcbiAgY3Jpc2lzVHJpZ2dlcmVkOiBib29sZWFuO1xuICBjb2xsYXBzZVRyaWdnZXJlZDogYm9vbGVhbjtcbiAgZW5kZWQ6IGJvb2xlYW47XG59IHtcbiAgaWYgKHN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHN0YXRlLmFjdGl2ZUNyaXNpcykge1xuICAgIHJldHVybiB7IGNyaXNpc1RyaWdnZXJlZDogZmFsc2UsIGNvbGxhcHNlVHJpZ2dlcmVkOiBmYWxzZSwgZW5kZWQ6IGZhbHNlIH07XG4gIH1cblxuICAvLyBBZHZhbmNlIGNhbGVuZGFyXG4gIHN0YXRlLm1vbnRoc0VsYXBzZWQgKz0gMTtcbiAgc3RhdGUubW9udGggKz0gMTtcbiAgaWYgKHN0YXRlLm1vbnRoID4gMTIpIHtcbiAgICBzdGF0ZS5tb250aCA9IDE7XG4gICAgc3RhdGUueWVhciArPSAxO1xuICB9XG5cbiAgLy8gUmVnZW5lcmF0ZSBMZWFndWUgZGlwbG9tYXRpYyBpbmZsdWVuY2VcbiAgc3RhdGUuaW5mbHVlbmNlID0gTWF0aC5taW4oMTAwLCBzdGF0ZS5pbmZsdWVuY2UgKyA1LjUpO1xuXG4gIC8vIE1hY3JvIHNob2Nrd2F2ZSB3YXZlOiBzaGFycCBjb250cmFjdGlvbiAxOTI5LTE5MzIsIGdyYWR1YWxseSBtb2RlcmF0aW5nIGlmIHBvbGljaWVzIHN0YWJpbGl6ZVxuICBjb25zdCB0ID0gc3RhdGUubW9udGhzRWxhcHNlZDtcbiAgY29uc3Qgc2hvY2tJbnRlbnNpdHkgPVxuICAgIHQgPD0gMTggPyAxLjA1IDpcbiAgICB0IDw9IDM2ID8gMC44NSA6XG4gICAgdCA8PSA1NCA/IDAuNTAgOlxuICAgIDAuMjg7XG5cbiAgLy8gQ291bnQgZ2xvYmFsIHBvbGljeSBzdGFuY2VzIGZvciBjcm9zcy1ib3JkZXIgY29udGFnaW9uXG4gIGxldCB3YWxsQ291bnQgPSAwO1xuICBsZXQgZGV2YWx1ZUNvdW50ID0gMDtcbiAgbGV0IG9wZW5Db3VudCA9IDA7XG4gIGZvciAoY29uc3QgaWQgb2YgTkFUSU9OX09SREVSKSB7XG4gICAgY29uc3QgcCA9IHN0YXRlLm5hdGlvbnNbaWRdLnBvbGljeTtcbiAgICBpZiAocC50YXJpZmYgPT09ICd3YWxsJykgd2FsbENvdW50Kys7XG4gICAgaWYgKHAudGFyaWZmID09PSAnb3BlbicpIG9wZW5Db3VudCsrO1xuICAgIGlmIChwLm1vbmV0YXJ5ID09PSAnZGV2YWx1ZScpIGRldmFsdWVDb3VudCsrO1xuICB9XG5cbiAgLy8gVXBkYXRlIENvbW1vZGl0eSBJbmRleCAoaGl0IGhhcmQgYnkgdGFyaWZmIHdhbGxzICYgaGlnaCBnbG9iYWwgdW5lbXBsb3ltZW50KVxuICBjb25zdCBjb21tb2RpdHlUYXJnZXQgPSBjbGFtcChcbiAgICAxMDIgLSB3YWxsQ291bnQgKiAxNCArIG9wZW5Db3VudCAqIDUgLSAoc3RhdGUuYXZnVW5lbXBsb3ltZW50IC0gNykgKiAxLjQgLSBzaG9ja0ludGVuc2l0eSAqIDE0LFxuICAgIDIwLFxuICAgIDEyMFxuICApO1xuICBzdGF0ZS5jb21tb2RpdHlJbmRleCArPSAoY29tbW9kaXR5VGFyZ2V0IC0gc3RhdGUuY29tbW9kaXR5SW5kZXgpICogMC4xNDtcblxuICAvLyBVcGRhdGUgYmlsYXRlcmFsIFRyYWRlIExpbmtzXG4gIGZvciAoY29uc3QgbGluayBvZiBzdGF0ZS5saW5rcykge1xuICAgIGNvbnN0IGEgPSBzdGF0ZS5uYXRpb25zW2xpbmsuZnJvbV07XG4gICAgY29uc3QgYiA9IHN0YXRlLm5hdGlvbnNbbGluay50b107XG5cbiAgICBsZXQgdGFyaWZmRmFjdG9yID0gMS4wO1xuICAgIGlmIChhLnBvbGljeS50YXJpZmYgPT09ICd3YWxsJykgdGFyaWZmRmFjdG9yICo9IDAuNTQ7XG4gICAgZWxzZSBpZiAoYS5wb2xpY3kudGFyaWZmID09PSAnb3BlbicpIHRhcmlmZkZhY3RvciAqPSAxLjA5O1xuICAgIGlmIChiLnBvbGljeS50YXJpZmYgPT09ICd3YWxsJykgdGFyaWZmRmFjdG9yICo9IDAuNTQ7XG4gICAgZWxzZSBpZiAoYi5wb2xpY3kudGFyaWZmID09PSAnb3BlbicpIHRhcmlmZkZhY3RvciAqPSAxLjA5O1xuXG4gICAgY29uc3QgY29sbGFwc2VQZW5hbHR5ID0gKGEuY29sbGFwc2VkID8gMC42NSA6IDEpICogKGIuY29sbGFwc2VkID8gMC42NSA6IDEpO1xuICAgIGNvbnN0IGRlbWFuZEZhY3RvciA9IGNsYW1wKDEuMTIgLSAoKGEudW5lbXBsb3ltZW50ICsgYi51bmVtcGxveW1lbnQpIC8gMikgKiAwLjAxNSwgMC40NSwgMS4xNSk7XG4gICAgY29uc3QgY29tbW9kaXR5Qm9vc3QgPSAobGluay5mcm9tID09PSAnTEFUJyB8fCBsaW5rLnRvID09PSAnTEFUJykgPyAoc3RhdGUuY29tbW9kaXR5SW5kZXggLyAxMDApIDogMS4wO1xuXG4gICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAoMTAwICogdGFyaWZmRmFjdG9yICogY29sbGFwc2VQZW5hbHR5ICogZGVtYW5kRmFjdG9yICogY29tbW9kaXR5Qm9vc3QsIDgsIDEyNSk7XG4gICAgbGluay52b2x1bWUgKz0gKHRhcmdldFZvbCAtIGxpbmsudm9sdW1lKSAqIDAuMjI7XG4gICAgbGluay5ibG9ja2VkID0gYS5wb2xpY3kudGFyaWZmID09PSAnd2FsbCcgfHwgYi5wb2xpY3kudGFyaWZmID09PSAnd2FsbCc7XG4gIH1cblxuICAvLyBVcGRhdGUgZWFjaCBuYXRpb24ncyBtYWNybyBpbmRpY2F0b3JzXG4gIGxldCBjb2xsYXBzZVRyaWdnZXJlZCA9IGZhbHNlO1xuICBjb25zdCB1c2EgPSBzdGF0ZS5uYXRpb25zLlVTQTtcblxuICBmb3IgKGNvbnN0IGlkIG9mIE5BVElPTl9PUkRFUikge1xuICAgIGNvbnN0IG4gPSBzdGF0ZS5uYXRpb25zW2lkXTtcblxuICAgIC8vIEF2ZXJhZ2UgdHJhZGUgbGluayBoZWFsdGggZm9yIHRoaXMgbmF0aW9uXG4gICAgY29uc3QgbXlMaW5rcyA9IHN0YXRlLmxpbmtzLmZpbHRlcigobCkgPT4gbC5mcm9tID09PSBpZCB8fCBsLnRvID09PSBpZCk7XG4gICAgY29uc3QgYXZnTGlua1ZvbCA9IG15TGlua3MucmVkdWNlKChzdW0sIGwpID0+IHN1bSArIGwudm9sdW1lLCAwKSAvIE1hdGgubWF4KDEsIG15TGlua3MubGVuZ3RoKTtcblxuICAgIC8vIFRyYWRlIG91dHB1dCB0cmFja3MgYmlsYXRlcmFsIGxpbmtzICsgbW9uZXRhcnkgY29tcGV0aXRpdmVuZXNzXG4gICAgbGV0IGV4cG9ydEJvbnVzID0gMDtcbiAgICBpZiAobi5wb2xpY3kubW9uZXRhcnkgPT09ICdkZXZhbHVlJykgZXhwb3J0Qm9udXMgKz0gODtcbiAgICBlbHNlIGlmIChuLnBvbGljeS5tb25ldGFyeSA9PT0gJ2dvbGQnICYmIGRldmFsdWVDb3VudCA+PSAyKSBleHBvcnRCb251cyAtPSAxMTsgLy8gR29sZGVuIEZldHRlcnMgc3F1ZWV6ZSFcbiAgICBjb25zdCB0cmFkZVRhcmdldCA9IGNsYW1wKGF2Z0xpbmtWb2wgKyBleHBvcnRCb251cywgMTUsIDEyNSk7XG4gICAgbi50cmFkZU91dHB1dCArPSAodHJhZGVUYXJnZXQgLSBuLnRyYWRlT3V0cHV0KSAqIDAuMjtcblxuICAgIC8vIFVuZW1wbG95bWVudCBkZWx0YVxuICAgIGxldCBkVW5lbXAgPSBzaG9ja0ludGVuc2l0eSAqIDAuNzI7IC8vIHVuZGVybHlpbmcgMTkyOSBzaG9ja3dhdmUgcHJlc3N1cmVcblxuICAgIC8vIFRyYWRlIGNvbnRhZ2lvblxuICAgIGlmIChuLnRyYWRlT3V0cHV0IDwgNzUpIHtcbiAgICAgIGRVbmVtcCArPSAoNzUgLSBuLnRyYWRlT3V0cHV0KSAqIDAuMDE4O1xuICAgIH0gZWxzZSBpZiAobi50cmFkZU91dHB1dCA+IDg4KSB7XG4gICAgICBkVW5lbXAgLT0gKG4udHJhZGVPdXRwdXQgLSA4OCkgKiAwLjAxNjtcbiAgICB9XG5cbiAgICAvLyBXYWxsIFN0cmVldCAtPiBHZXJtYW55IHdhci1kZWJ0IGNyZWRpdCBjb250YWdpb25cbiAgICBpZiAoaWQgPT09ICdERVUnICYmICh1c2EucG9saWN5Lm1vbmV0YXJ5ID09PSAnZ29sZCcgfHwgdXNhLnVuZW1wbG95bWVudCA+IDE2KSkge1xuICAgICAgZFVuZW1wICs9IDAuMzY7XG4gICAgICBuLmRlYnRTdHJlc3MgPSBjbGFtcChuLmRlYnRTdHJlc3MgKyAwLjgsIDAsIDEwMCk7XG4gICAgfVxuXG4gICAgLy8gQ29tbW9kaXR5IHByaWNlIGNvbnRhZ2lvbiAtPiBMYXRpbiBBbWVyaWNhXG4gICAgaWYgKGlkID09PSAnTEFUJyAmJiBzdGF0ZS5jb21tb2RpdHlJbmRleCA8IDcyKSB7XG4gICAgICBkVW5lbXAgKz0gKDcyIC0gc3RhdGUuY29tbW9kaXR5SW5kZXgpICogMC4wMTQ7XG4gICAgfVxuXG4gICAgLy8gTW9uZXRhcnkgcG9saWN5IGVmZmVjdHNcbiAgICBpZiAobi5wb2xpY3kubW9uZXRhcnkgPT09ICdnb2xkJykge1xuICAgICAgZFVuZW1wICs9IDAuNDIgKyAoZGV2YWx1ZUNvdW50ID49IDIgPyAwLjM1IDogMCk7XG4gICAgICBuLmRlYnRTdHJlc3MgPSBjbGFtcChuLmRlYnRTdHJlc3MgKyAwLjQ1LCAwLCAxMDApO1xuICAgIH0gZWxzZSBpZiAobi5wb2xpY3kubW9uZXRhcnkgPT09ICdtYW5hZ2VkJykge1xuICAgICAgZFVuZW1wIC09IDAuMDg7XG4gICAgICBuLmRlYnRTdHJlc3MgPSBjbGFtcChuLmRlYnRTdHJlc3MgLSAwLjE1LCAwLCAxMDApO1xuICAgIH0gZWxzZSB7XG4gICAgICAvLyBPZmYgR29sZCAvIERldmFsdWVcbiAgICAgIGRVbmVtcCAtPSAwLjYyO1xuICAgICAgbi5kZWJ0U3RyZXNzID0gY2xhbXAobi5kZWJ0U3RyZXNzIC0gMC41NSwgMCwgMTAwKTtcbiAgICB9XG5cbiAgICAvLyBGaXNjYWwgcG9saWN5IGVmZmVjdHMgKHN5bmVyZ3kgd2hlbiBwYWlyZWQgd2l0aCBPZmYgR29sZCEpXG4gICAgaWYgKG4ucG9saWN5LmZpc2NhbCA9PT0gJ2F1c3Rlcml0eScpIHtcbiAgICAgIGRVbmVtcCArPSAwLjQ4O1xuICAgICAgbi5kZWJ0U3RyZXNzID0gY2xhbXAobi5kZWJ0U3RyZXNzIC0gMC42LCAwLCAxMDApO1xuICAgIH0gZWxzZSBpZiAobi5wb2xpY3kuZmlzY2FsID09PSAnd29ya3MnKSB7XG4gICAgICBjb25zdCBzeW5lcmd5ID0gbi5wb2xpY3kubW9uZXRhcnkgPT09ICdkZXZhbHVlJyA/IDEuMzUgOiBuLnBvbGljeS5tb25ldGFyeSA9PT0gJ2dvbGQnID8gMC42NSA6IDEuMDtcbiAgICAgIGRVbmVtcCAtPSAwLjc4ICogc3luZXJneTtcbiAgICAgIG4uZGVidFN0cmVzcyA9IGNsYW1wKG4uZGVidFN0cmVzcyArIDAuMzUsIDAsIDEwMCk7XG4gICAgfVxuXG4gICAgLy8gVGFyaWZmIHNob3J0LXJ1biB2cyBsb25nLXJ1bjogdGlueSBzaGllbGQgaWYgYWxvbmUsIGhlYXZ5IGRyYWcgd2hlbiBnbG9iYWwgd2FsbHMgcmlzZVxuICAgIGlmIChuLnBvbGljeS50YXJpZmYgPT09ICd3YWxsJykge1xuICAgICAgZFVuZW1wICs9IHdhbGxDb3VudCA+PSAyID8gMC4yOCA6IC0wLjA2O1xuICAgIH0gZWxzZSBpZiAobi5wb2xpY3kudGFyaWZmID09PSAnb3BlbicpIHtcbiAgICAgIGRVbmVtcCAtPSAwLjEyO1xuICAgIH1cblxuICAgIG4udW5lbXBsb3ltZW50ID0gY2xhbXAobi51bmVtcGxveW1lbnQgKyBkVW5lbXAsIDIuNSwgNDIpO1xuXG4gICAgLy8gUG9saXRpY2FsIFN0YWJpbGl0eSBkZWx0YVxuICAgIGxldCBkU3RhYiA9IDA7XG4gICAgaWYgKG4udW5lbXBsb3ltZW50ID4gMjIpIGRTdGFiIC09IChuLnVuZW1wbG95bWVudCAtIDIyKSAqIDAuMTk7XG4gICAgZWxzZSBpZiAobi51bmVtcGxveW1lbnQgPiAxNCkgZFN0YWIgLT0gKG4udW5lbXBsb3ltZW50IC0gMTQpICogMC4wOTtcbiAgICBlbHNlIGlmIChuLnVuZW1wbG95bWVudCA8IDEwKSBkU3RhYiArPSAwLjc1O1xuXG4gICAgaWYgKG4ucG9saWN5LmZpc2NhbCA9PT0gJ3dvcmtzJykgZFN0YWIgKz0gMC41NTtcbiAgICBpZiAobi5wb2xpY3kuZmlzY2FsID09PSAnYXVzdGVyaXR5JyAmJiBuLnVuZW1wbG95bWVudCA+IDE0KSBkU3RhYiAtPSAwLjU1O1xuICAgIGlmIChuLnRyYWRlT3V0cHV0IDwgNTUpIGRTdGFiIC09IDAuNTtcbiAgICBpZiAobi5kZWJ0U3RyZXNzID4gNzUpIGRTdGFiIC09IDAuMzU7XG5cbiAgICBpZiAobi5jb2xsYXBzZWQpIHtcbiAgICAgIG4uY29sbGFwc2VMb2NrTW9udGhzID0gTWF0aC5tYXgoMCwgbi5jb2xsYXBzZUxvY2tNb250aHMgLSAxKTtcbiAgICAgIGlmIChuLmNvbGxhcHNlTG9ja01vbnRocyA9PT0gMCkge1xuICAgICAgICBuLmNvbGxhcHNlZCA9IGZhbHNlO1xuICAgICAgICBuLnN0YWJpbGl0eSA9IDI2O1xuICAgICAgICBwdXNoVGlja2VyKHN0YXRlLCBgJHtmb3JtYXREYXRlKHN0YXRlLnllYXIsIHN0YXRlLm1vbnRoKX0gXHUwMEI3ICR7bi5uYW1lLnRvVXBwZXJDYXNlKCl9IEZPUk1TIEVNRVJHRU5DWSBDT0FMSVRJT04gR09WRVJOTUVOVGAsICduZXV0cmFsJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIG4uc3RhYmlsaXR5ID0gY2xhbXAobi5zdGFiaWxpdHkgKyBkU3RhYiwgMCwgMTAwKTtcblxuICAgICAgLy8gUmFkaWNhbGl6ZWQgYm9yZGVyIGNsb3N1cmUgd2FybmluZyBiZWxvdyAyNCBzdGFiaWxpdHlcbiAgICAgIGlmIChuLnN0YWJpbGl0eSA8IDI0ICYmIG4uc3RhYmlsaXR5ID4gMCAmJiBuLnBvbGljeS50YXJpZmYgIT09ICd3YWxsJyAmJiBzdGF0ZS5tb250aHNFbGFwc2VkICUgNiA9PT0gMCkge1xuICAgICAgICBuLnBvbGljeS50YXJpZmYgPSAnd2FsbCc7XG4gICAgICAgIHNldEFsZXJ0KHN0YXRlLCBgJHtuLm5hbWV9OiBSYWRpY2FsIHByZXNzdXJlIGZvcmNlcyBib3JkZXIgdGFyaWZmIGNsb3N1cmUhYCwgdHJ1ZSk7XG4gICAgICAgIHB1c2hUaWNrZXIoc3RhdGUsIGAke2Zvcm1hdERhdGUoc3RhdGUueWVhciwgc3RhdGUubW9udGgpfSBcdTAwQjcgJHtuLnNob3J0TmFtZX0gUkFESUNBTCBGQUNUSU9OUyBGT1JDRSBCT1JERVIgVEFSSUZGIFdBTExgLCAnY3JpdCcpO1xuICAgICAgfVxuXG4gICAgICAvLyBHb3Zlcm5tZW50IENvbGxhcHNlIGF0IDAgc3RhYmlsaXR5XG4gICAgICBpZiAobi5zdGFiaWxpdHkgPD0gMCkge1xuICAgICAgICBuLmNvbGxhcHNlZCA9IHRydWU7XG4gICAgICAgIG4uY29sbGFwc2VMb2NrTW9udGhzID0gMTg7XG4gICAgICAgIG4ucG9saWN5LnRhcmlmZiA9ICd3YWxsJztcbiAgICAgICAgbi5wb2xpY3kuZmlzY2FsID0gJ2F1c3Rlcml0eSc7XG4gICAgICAgIGNvbGxhcHNlVHJpZ2dlcmVkID0gdHJ1ZTtcbiAgICAgICAgc2V0QWxlcnQoc3RhdGUsIGBHT1ZFUk5NRU5UIENPTExBUFNFIElOICR7bi5uYW1lLnRvVXBwZXJDYXNlKCl9ISBBdXRhcmt5IGltcG9zZWQuYCwgdHJ1ZSk7XG4gICAgICAgIHB1c2hUaWNrZXIoc3RhdGUsIGAke2Zvcm1hdERhdGUoc3RhdGUueWVhciwgc3RhdGUubW9udGgpfSBcdTAwQjcgQ1JJU0lTOiAke24ubmFtZS50b1VwcGVyQ2FzZSgpfSBHT1ZFUk5NRU5UIENPTExBUFNFUyBJTlRPIFJBRElDQUwgQVVUQVJLWWAsICdjcml0Jyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmVjb21wdXRlQWdncmVnYXRlcyhzdGF0ZSk7XG5cbiAgLy8gQ2hlY2sgZWFybHkgY2FzY2FkaW5nIGdsb2JhbCBjb2xsYXBzZSAoMysgbmF0aW9ucyBjb2xsYXBzZWQgYXQgb25jZSlcbiAgY29uc3QgY29sbGFwc2VkQ291bnQgPSBOQVRJT05fT1JERVIuZmlsdGVyKChpZCkgPT4gc3RhdGUubmF0aW9uc1tpZF0uY29sbGFwc2VkKS5sZW5ndGg7XG4gIGlmIChjb2xsYXBzZWRDb3VudCA+PSAzKSB7XG4gICAgc3RhdGUuY29sbGFwc2VSZWFzb24gPSAnVGhyZWUgbWFqb3IgZWNvbm9taWVzIGNvbGxhcHNlZCBpbnRvIHJhZGljYWwgYXV0YXJreSwgc2hhdHRlcmluZyB0aGUgaW50ZXJ3YXIgaW50ZXJuYXRpb25hbCBvcmRlci4nO1xuICAgIGZpbmFsaXplR2FtZShzdGF0ZSk7XG4gICAgcmV0dXJuIHsgY3Jpc2lzVHJpZ2dlcmVkOiBmYWxzZSwgY29sbGFwc2VUcmlnZ2VyZWQsIGVuZGVkOiB0cnVlIH07XG4gIH1cblxuICAvLyBDaGVjayBlbmQgb2YgMTkzNiB0aW1lbGluZVxuICBpZiAoc3RhdGUubW9udGhzRWxhcHNlZCA+PSBzdGF0ZS5tYXhNb250aHMpIHtcbiAgICBmaW5hbGl6ZUdhbWUoc3RhdGUpO1xuICAgIHJldHVybiB7IGNyaXNpc1RyaWdnZXJlZDogZmFsc2UsIGNvbGxhcHNlVHJpZ2dlcmVkLCBlbmRlZDogdHJ1ZSB9O1xuICB9XG5cbiAgLy8gQ2hlY2sgc2NoZWR1bGVkL3N5c3RlbWljIGNyaXNpcyBkaXNwYXRjaFxuICBjb25zdCBjcmlzaXMgPSBnZXRTY2hlZHVsZWRDcmlzaXMoc3RhdGUpO1xuICBpZiAoY3Jpc2lzKSB7XG4gICAgc3RhdGUudHJpZ2dlcmVkRXZlbnRzLnB1c2goY3Jpc2lzLmlkKTtcbiAgICBzdGF0ZS5hY3RpdmVDcmlzaXMgPSBjcmlzaXM7XG4gICAgc3RhdGUucGF1c2VkID0gdHJ1ZTtcbiAgICByZXR1cm4geyBjcmlzaXNUcmlnZ2VyZWQ6IHRydWUsIGNvbGxhcHNlVHJpZ2dlcmVkLCBlbmRlZDogZmFsc2UgfTtcbiAgfVxuXG4gIHJldHVybiB7IGNyaXNpc1RyaWdnZXJlZDogZmFsc2UsIGNvbGxhcHNlVHJpZ2dlcmVkLCBlbmRlZDogZmFsc2UgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlY29tcHV0ZUFnZ3JlZ2F0ZXMoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSk6IHZvaWQge1xuICBjb25zdCBsaW5rU3VtID0gc3RhdGUubGlua3MucmVkdWNlKChhY2MsIGwpID0+IGFjYyArIGwudm9sdW1lICogbC5iYXNlV2VpZ2h0LCAwKTtcbiAgY29uc3Qgd2VpZ2h0U3VtID0gc3RhdGUubGlua3MucmVkdWNlKChhY2MsIGwpID0+IGFjYyArIGwuYmFzZVdlaWdodCwgMCk7XG4gIHN0YXRlLmdsb2JhbFRyYWRlID0gTWF0aC5yb3VuZChjbGFtcChsaW5rU3VtIC8gTWF0aC5tYXgoMC4wMSwgd2VpZ2h0U3VtKSwgMCwgMTMwKSk7XG5cbiAgbGV0IHVuZW1wU3VtID0gMDtcbiAgbGV0IHN0YWJTdW0gPSAwO1xuICBmb3IgKGNvbnN0IGlkIG9mIE5BVElPTl9PUkRFUikge1xuICAgIHVuZW1wU3VtICs9IHN0YXRlLm5hdGlvbnNbaWRdLnVuZW1wbG95bWVudDtcbiAgICBzdGFiU3VtICs9IHN0YXRlLm5hdGlvbnNbaWRdLnN0YWJpbGl0eTtcbiAgfVxuICBzdGF0ZS5hdmdVbmVtcGxveW1lbnQgPSBNYXRoLnJvdW5kKCh1bmVtcFN1bSAvIE5BVElPTl9PUkRFUi5sZW5ndGgpICogMTApIC8gMTA7XG4gIHN0YXRlLmdsb2JhbFN0YWJpbGl0eSA9IE1hdGgucm91bmQoc3RhYlN1bSAvIE5BVElPTl9PUkRFUi5sZW5ndGgpO1xuXG4gIC8vIExpdmUgYW5hbHlzdCBzY29yZVxuICBjb25zdCBpbnRhY3RDb3VudCA9IE5BVElPTl9PUkRFUi5maWx0ZXIoKGlkKSA9PiAhc3RhdGUubmF0aW9uc1tpZF0uY29sbGFwc2VkKS5sZW5ndGg7XG4gIGNvbnN0IHJhd1Njb3JlID1cbiAgICBzdGF0ZS5nbG9iYWxUcmFkZSAqIDQuNSArXG4gICAgc3RhdGUuZ2xvYmFsU3RhYmlsaXR5ICogNC4wICtcbiAgICBNYXRoLm1heCgwLCAzMiAtIHN0YXRlLmF2Z1VuZW1wbG95bWVudCkgKiA5LjAgK1xuICAgIGludGFjdENvdW50ICogNDU7XG4gIHN0YXRlLnNjb3JlID0gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZChyYXdTY29yZSkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZmluYWxpemVHYW1lKHN0YXRlOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgcmVjb21wdXRlQWdncmVnYXRlcyhzdGF0ZSk7XG4gIHN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gIHN0YXRlLnBhdXNlZCA9IHRydWU7XG5cbiAgY29uc3QgaW50YWN0Q291bnQgPSBOQVRJT05fT1JERVIuZmlsdGVyKChpZCkgPT4gIXN0YXRlLm5hdGlvbnNbaWRdLmNvbGxhcHNlZCkubGVuZ3RoO1xuICBpZiAoc3RhdGUuY29sbGFwc2VSZWFzb24gfHwgaW50YWN0Q291bnQgPD0gMikge1xuICAgIHN0YXRlLmdyYWRlID0gJ0YnO1xuICAgIHN0YXRlLnZlcmRpY3QgPSAnU3lzdGVtaWMgR2xvYmFsIENvbGxhcHNlJztcbiAgfSBlbHNlIGlmIChzdGF0ZS5zY29yZSA+PSA5MjAgJiYgc3RhdGUuZ2xvYmFsVHJhZGUgPj0gODUgJiYgaW50YWN0Q291bnQgPT09IDUpIHtcbiAgICBzdGF0ZS5ncmFkZSA9ICdTJztcbiAgICBzdGF0ZS52ZXJkaWN0ID0gJ0dvbGRlbiBSZWNvdmVyeSAmIE9wZW4gVHJhZGUnO1xuICB9IGVsc2UgaWYgKHN0YXRlLnNjb3JlID49IDgwMCAmJiBzdGF0ZS5nbG9iYWxUcmFkZSA+PSA3MCAmJiBpbnRhY3RDb3VudCA+PSA0KSB7XG4gICAgc3RhdGUuZ3JhZGUgPSAnQSc7XG4gICAgc3RhdGUudmVyZGljdCA9ICdDb29yZGluYXRlZCBTdGFiaWxpemF0aW9uJztcbiAgfSBlbHNlIGlmIChzdGF0ZS5zY29yZSA+PSA2NzAgJiYgaW50YWN0Q291bnQgPj0gNCkge1xuICAgIHN0YXRlLmdyYWRlID0gJ0InO1xuICAgIHN0YXRlLnZlcmRpY3QgPSAnVW5ldmVuIEludGVyd2FyIFJlY292ZXJ5JztcbiAgfSBlbHNlIGlmIChzdGF0ZS5zY29yZSA+PSA1MjApIHtcbiAgICBzdGF0ZS5ncmFkZSA9ICdDJztcbiAgICBzdGF0ZS52ZXJkaWN0ID0gJ0ZyYWdtZW50ZWQgVHJhZGUgQmxvY3MnO1xuICB9IGVsc2Uge1xuICAgIHN0YXRlLmdyYWRlID0gJ0QnO1xuICAgIHN0YXRlLnZlcmRpY3QgPSAnRGVlcGVuaW5nIERlcHJlc3Npb24nO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBidWlsZFBvbGljeUxlc3NvbihzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogc3RyaW5nIHtcbiAgY29uc3Qgb2ZmR29sZCA9IE5BVElPTl9PUkRFUi5maWx0ZXIoKGlkKSA9PiBzdGF0ZS5uYXRpb25zW2lkXS5wb2xpY3kubW9uZXRhcnkgPT09ICdkZXZhbHVlJykubGVuZ3RoO1xuICBjb25zdCB3b3JrcyA9IE5BVElPTl9PUkRFUi5maWx0ZXIoKGlkKSA9PiBzdGF0ZS5uYXRpb25zW2lkXS5wb2xpY3kuZmlzY2FsID09PSAnd29ya3MnKS5sZW5ndGg7XG4gIGNvbnN0IHdhbGxzID0gTkFUSU9OX09SREVSLmZpbHRlcigoaWQpID0+IHN0YXRlLm5hdGlvbnNbaWRdLnBvbGljeS50YXJpZmYgPT09ICd3YWxsJykubGVuZ3RoO1xuXG4gIGlmICh3YWxscyA+PSAyKSB7XG4gICAgcmV0dXJuICdIaXN0b3JpY2FsIExlc3NvbjogQmVnZ2FyLXRoeS1uZWlnaGJvciB0YXJpZmYgd2FsbHMgKGxpa2UgU21vb3QtSGF3bGV5KSB0cmlnZ2VyZWQgcmV0YWxpYXRvcnkgdHJhZGUgY29udHJhY3Rpb24sIHN0YXJ2aW5nIGV4cG9ydGVycyBvZiByZXZlbnVlIGFuZCBkZWVwZW5pbmcgdW5lbXBsb3ltZW50IHdvcmxkd2lkZS4nO1xuICB9XG4gIGlmIChvZmZHb2xkID49IDMgJiYgd29ya3MgPj0gMikge1xuICAgIHJldHVybiAnSGlzdG9yaWNhbCBMZXNzb246IEJyZWFraW5nIHRoZSBcIkdvbGRlbiBGZXR0ZXJzXCIgb2YgdGhlIEdvbGQgU3RhbmRhcmQgd2hpbGUgcGFpcmluZyBjdXJyZW5jeSBkZXZhbHVhdGlvbiB3aXRoIGNvdW50ZXItY3ljbGljYWwgcHVibGljIHdvcmtzIGFuZCBvcGVuIHRyYWRlIHByb3ZlZCB0aGUgZmFzdGVzdCBwYXRoIG91dCBvZiB0aGUgMTkzMHMgc2x1bXAuJztcbiAgfVxuICBpZiAob2ZmR29sZCA8PSAxKSB7XG4gICAgcmV0dXJuICdIaXN0b3JpY2FsIExlc3NvbjogQ2xpbmdpbmcgdG8gcmlnaWQgR29sZC1TdGFuZGFyZCBhdXN0ZXJpdHkgdHJhbnNtaXR0ZWQgZGVmbGF0aW9uIGFjcm9zcyBib3JkZXJzIGFuZCBwcmV2ZW50ZWQgY2VudHJhbCBiYW5rcyBmcm9tIGhhbHRpbmcgYmFuayBydW5zIGFuZCBtYXNzIHVuZW1wbG95bWVudC4nO1xuICB9XG4gIHJldHVybiAnSGlzdG9yaWNhbCBMZXNzb246IE1hbmFnaW5nIHRoZSAxOTMwcyBjcmlzaXMgcmVxdWlyZWQgYmFsYW5jaW5nIG1vbmV0YXJ5IGZsZXhpYmlsaXR5IChsZWF2aW5nIEdvbGQpLCBkb21lc3RpYyBzdGltdWx1cyAoUHVibGljIFdvcmtzKSwgYW5kIGludGVybmF0aW9uYWwgdHJhZGUgY29vcGVyYXRpb24gdG8gcHJlc2VydmUgZGVtb2NyYXRpYyBzdGFiaWxpdHkuJztcbn1cblxuZnVuY3Rpb24gY2xhbXAodjogbnVtYmVyLCBtaW46IG51bWJlciwgbWF4OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIHYpKTtcbn1cbiIsICJpbXBvcnQgeyBsb2FkU3RhdGUsIHNhdmVTdGF0ZSB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi9hdWRpbyc7XG5pbXBvcnQge1xuICBGSVNDQUxfSElOVFMsXG4gIGZvcm1hdERhdGUsXG4gIE1PTkVUQVJZX0hJTlRTLFxuICBOQVRJT05fT1JERVIsXG4gIFRBUklGRl9ISU5UUyxcbn0gZnJvbSAnLi9kYXRhJztcbmltcG9ydCB7IE1hcFJlbmRlcmVyIH0gZnJvbSAnLi9tYXBSZW5kZXJlcic7XG5pbXBvcnQge1xuICBhcHBseVBvbGljeUNoYW5nZSxcbiAgYnVpbGRQb2xpY3lMZXNzb24sXG4gIGNyZWF0ZUluaXRpYWxTdGF0ZSxcbiAgcmVzb2x2ZUNyaXNpcyxcbiAgc3RlcE1vbnRoLFxufSBmcm9tICcuL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUge1xuICBGaXNjYWxQb2xpY3ksXG4gIE1vbmV0YXJ5UG9saWN5LFxuICBOYXRpb25JZCxcbiAgU2ltdWxhdGlvblN0YXRlLFxuICBUYXJpZmZQb2xpY3ksXG59IGZyb20gJy4vdHlwZXMnO1xuXG5jb25zdCBTRUNPTkRTX1BFUl9NT05USF8xWCA9IDIuMDtcblxuY2xhc3MgSW50ZXJ3YXJTaG9ja3dhdmVBcHAge1xuICBwcml2YXRlIHN0YXRlOiBTaW11bGF0aW9uU3RhdGU7XG4gIHByaXZhdGUgcmVuZGVyZXI6IE1hcFJlbmRlcmVyO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZENvbnRyb2xsZXI7XG4gIHByaXZhdGUgcmFmSWQgPSAwO1xuICBwcml2YXRlIGxhc3RGcmFtZU1zID0gMDtcbiAgcHJpdmF0ZSBhbmltVGltZVNlYyA9IDA7XG4gIHByaXZhdGUgbW9udGhBY2N1bVNlYyA9IDA7XG4gIHByaXZhdGUgdGlja2VyT2Zmc2V0UHggPSAwO1xuICBwcml2YXRlIHRpY2tlcktleSA9ICcnO1xuICBwcml2YXRlIGJlc3RTY29yZSA9IDA7XG4gIHByaXZhdGUgdG9hc3RUaW1lb3V0OiBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBsYXN0QWxlcnRJZCA9IDA7XG5cbiAgLy8gQ2FjaGVkIERPTSByZWZlcmVuY2VzXG4gIHByaXZhdGUgZWxEYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1kYXRlJykhO1xuICBwcml2YXRlIGVsVHJhZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXRyYWRlJykhO1xuICBwcml2YXRlIGVsVW5lbXAgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXVuZW1wJykhO1xuICBwcml2YXRlIGVsU3RhYmlsaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1zdGFiaWxpdHknKSE7XG4gIHByaXZhdGUgZWxJbmZsdWVuY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWluZmx1ZW5jZScpITtcbiAgcHJpdmF0ZSBidG5QYXVzZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDEgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLTEnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TcGVlZDIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXNwZWVkLTInKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuUmVzZXQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc2V0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBlbE5hdGlvblRhYnMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbmF0aW9uLXRhYnMnKSE7XG4gIHByaXZhdGUgZWxEb3NzaWVyTmFtZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb3NzaWVyLW5hbWUnKSE7XG4gIHByaXZhdGUgZWxEb3NzaWVyUm9sZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb3NzaWVyLXJvbGUnKSE7XG4gIHByaXZhdGUgZWxEb3NzaWVyQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9zc2llci1iYWRnZScpITtcbiAgcHJpdmF0ZSBlbERvc3NpZXJCcmllZiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkb3NzaWVyLWJyaWVmJykhO1xuICBwcml2YXRlIGVsQmFyb1VuZW1wVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhcm8tdW5lbXAtdmFsJykhO1xuICBwcml2YXRlIGVsQmFyb1VuZW1wRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXJvLXVuZW1wLWZpbGwnKSE7XG4gIHByaXZhdGUgZWxCYXJvU3RhYlZhbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXJvLXN0YWItdmFsJykhO1xuICBwcml2YXRlIGVsQmFyb1N0YWJGaWxsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhcm8tc3RhYi1maWxsJykhO1xuICBwcml2YXRlIGVsQmFyb1RyYWRlVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhcm8tdHJhZGUtdmFsJykhO1xuICBwcml2YXRlIGVsQmFyb1RyYWRlRmlsbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXJvLXRyYWRlLWZpbGwnKSE7XG4gIHByaXZhdGUgZWxIaW50VGFyaWZmID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtdGFyaWZmJykhO1xuICBwcml2YXRlIGVsSGludE1vbmV0YXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtbW9uZXRhcnknKSE7XG4gIHByaXZhdGUgZWxIaW50RmlzY2FsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2hpbnQtZmlzY2FsJykhO1xuXG4gIHByaXZhdGUgZWxUaWNrZXJUcmFjayA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aWNrZXItdHJhY2snKSE7XG4gIHByaXZhdGUgZWxBbGVydFRvYXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FsZXJ0LXRvYXN0JykhO1xuXG4gIHByaXZhdGUgZWxUaXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbEJlc3RTY29yZUJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jlc3Qtc2NvcmUtYmFkZ2UnKSE7XG4gIHByaXZhdGUgYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBlbERpc3BhdGNoT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNwYXRjaC1vdmVybGF5JykhO1xuICBwcml2YXRlIGVsRGlzcGF0Y2hEYXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLWRhdGUnKSE7XG4gIHByaXZhdGUgZWxEaXNwYXRjaFRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLXRpdGxlJykhO1xuICBwcml2YXRlIGVsRGlzcGF0Y2hCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc3BhdGNoLWJvZHknKSE7XG4gIHByaXZhdGUgZWxEaXNwYXRjaENob2ljZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZGlzcGF0Y2gtY2hvaWNlcycpITtcblxuICBwcml2YXRlIGVsUmVwb3J0T3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBlbFJlcG9ydEtpY2tlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQta2lja2VyJykhO1xuICBwcml2YXRlIGVsUmVwb3J0R3JhZGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwb3J0LWdyYWRlJykhO1xuICBwcml2YXRlIGVsUmVwb3J0VmVyZGljdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXBvcnQtdmVyZGljdCcpITtcbiAgcHJpdmF0ZSBlbFJlcG9ydFN1bW1hcnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwb3J0LXN1bW1hcnknKSE7XG4gIHByaXZhdGUgZWxSZXBUcmFkZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXAtdHJhZGUnKSE7XG4gIHByaXZhdGUgZWxSZXBVbmVtcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdyZXAtdW5lbXAnKSE7XG4gIHByaXZhdGUgZWxSZXBHb3ZzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcC1nb3ZzJykhO1xuICBwcml2YXRlIGVsUmVwU2NvcmUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgncmVwLXNjb3JlJykhO1xuICBwcml2YXRlIGVsUmVwb3J0TGVzc29uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlcG9ydC1sZXNzb24nKSE7XG4gIHByaXZhdGUgYnRuUGxheUFnYWluID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1wbGF5LWFnYWluJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5zdGF0ZSA9IGNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICAgIHRoaXMuc291bmQgPSBuZXcgU291bmRDb250cm9sbGVyKCk7XG4gICAgY29uc3QgY2FudmFzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcC1jYW52YXMnKSBhcyBIVE1MQ2FudmFzRWxlbWVudDtcbiAgICB0aGlzLnJlbmRlcmVyID0gbmV3IE1hcFJlbmRlcmVyKGNhbnZhcywgKGlkKSA9PiB0aGlzLnNlbGVjdE5hdGlvbihpZCkpO1xuXG4gICAgdGhpcy5idWlsZE5hdGlvblRhYnMoKTtcbiAgICB0aGlzLmJpbmRVSSgpO1xuICAgIHRoaXMuZXhwb3NlV2luZG93SGFuZGxlKCk7XG4gICAgdGhpcy5zeW5jVUkoKTtcblxuICAgIHZvaWQgdGhpcy5pbml0QXN5bmMoKTtcbiAgICB0aGlzLmxhc3RGcmFtZU1zID0gcGVyZm9ybWFuY2Uubm93KCk7XG4gICAgdGhpcy5yYWZJZCA9IHJlcXVlc3RBbmltYXRpb25GcmFtZSh0aGlzLmxvb3ApO1xuICB9XG5cbiAgcHJpdmF0ZSBhc3luYyBpbml0QXN5bmMoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgYXdhaXQgUHJvbWlzZS5hbGwoW1xuICAgICAgZG9jdW1lbnQuZm9udHM/LnJlYWR5ID8/IFByb21pc2UucmVzb2x2ZSgpLFxuICAgICAgdGhpcy5zb3VuZC5wcmVsb2FkKCksXG4gICAgICBsb2FkU3RhdGU8bnVtYmVyPignaGlnaF9zY29yZScsIDApLnRoZW4oKHYpID0+IHtcbiAgICAgICAgaWYgKE51bWJlci5pc0Zpbml0ZSh2KSAmJiB2ID4gMCkge1xuICAgICAgICAgIHRoaXMuYmVzdFNjb3JlID0gdjtcbiAgICAgICAgICB0aGlzLmVsQmVzdFNjb3JlQmFkZ2UudGV4dENvbnRlbnQgPSBgQkVTVCBBTkFMWVNUIFNDT1JFOiAke3RoaXMuYmVzdFNjb3JlfWA7XG4gICAgICAgICAgdGhpcy5lbEJlc3RTY29yZUJhZGdlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgICAgICB9XG4gICAgICB9KSxcbiAgICBdKTtcbiAgICB0aGlzLnVwZGF0ZU11dGVJY29uKCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkTmF0aW9uVGFicygpOiB2b2lkIHtcbiAgICB0aGlzLmVsTmF0aW9uVGFicy5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGlkIG9mIE5BVElPTl9PUkRFUikge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ25hdGlvbi10YWInO1xuICAgICAgYnRuLmRhdGFzZXQubmF0aW9uID0gaWQ7XG4gICAgICBidG4udGV4dENvbnRlbnQgPSBpZDtcbiAgICAgIGJ0bi5zZXRBdHRyaWJ1dGUoJ3JvbGUnLCAndGFiJyk7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNlbGVjdE5hdGlvbihpZCkpO1xuICAgICAgdGhpcy5lbE5hdGlvblRhYnMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJpbmRVSSgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zdGFydEdhbWUoKSk7XG4gICAgdGhpcy5idG5QbGF5QWdhaW4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnJlc2V0R2FtZSh0cnVlKSk7XG4gICAgdGhpcy5idG5SZXNldC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMucmVzZXRHYW1lKHRydWUpKTtcblxuICAgIHRoaXMuYnRuUGF1c2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnRvZ2dsZVBhdXNlKCkpO1xuICAgIHRoaXMuYnRuU3BlZWQxLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5zZXRTcGVlZCgxKSk7XG4gICAgdGhpcy5idG5TcGVlZDIuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB0aGlzLnNldFNwZWVkKDIpKTtcbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMudXBkYXRlTXV0ZUljb24oKTtcbiAgICB9KTtcblxuICAgIC8vIFBvbGljeSBsZXZlciBzd2l0Y2hlc1xuICAgIHRoaXMuYmluZExldmVyR3JvdXAoJ3N3aXRjaGVzLXRhcmlmZicsICd0YXJpZmYnKTtcbiAgICB0aGlzLmJpbmRMZXZlckdyb3VwKCdzd2l0Y2hlcy1tb25ldGFyeScsICdtb25ldGFyeScpO1xuICAgIHRoaXMuYmluZExldmVyR3JvdXAoJ3N3aXRjaGVzLWZpc2NhbCcsICdmaXNjYWwnKTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0c1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5jb2RlID09PSAnRW50ZXInIHx8IGUuY29kZSA9PT0gJ1NwYWNlJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnN0YXJ0R2FtZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgICAgaWYgKHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm47XG5cbiAgICAgIGlmIChlLmNvZGUgPT09ICdTcGFjZScpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0aGlzLnRvZ2dsZVBhdXNlKCk7XG4gICAgICB9IGVsc2UgaWYgKGUua2V5ID09PSAnMScpIHtcbiAgICAgICAgdGhpcy5zZXRTcGVlZCgxKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5rZXkgPT09ICcyJykge1xuICAgICAgICB0aGlzLnNldFNwZWVkKDIpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgICAgdGhpcy5zb3VuZC50b2dnbGVNdXRlKCk7XG4gICAgICAgIHRoaXMudXBkYXRlTXV0ZUljb24oKTtcbiAgICAgIH0gZWxzZSBpZiAoZS5jb2RlID09PSAnQXJyb3dSaWdodCcgfHwgZS5jb2RlID09PSAnVGFiJykge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIGNvbnN0IGlkeCA9IChOQVRJT05fT1JERVIuaW5kZXhPZih0aGlzLnN0YXRlLnNlbGVjdGVkTmF0aW9uKSArIDEpICUgTkFUSU9OX09SREVSLmxlbmd0aDtcbiAgICAgICAgdGhpcy5zZWxlY3ROYXRpb24oTkFUSU9OX09SREVSW2lkeF0pO1xuICAgICAgfSBlbHNlIGlmIChlLmNvZGUgPT09ICdBcnJvd0xlZnQnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgY29uc3QgaWR4ID0gKE5BVElPTl9PUkRFUi5pbmRleE9mKHRoaXMuc3RhdGUuc2VsZWN0ZWROYXRpb24pIC0gMSArIE5BVElPTl9PUkRFUi5sZW5ndGgpICUgTkFUSU9OX09SREVSLmxlbmd0aDtcbiAgICAgICAgdGhpcy5zZWxlY3ROYXRpb24oTkFUSU9OX09SREVSW2lkeF0pO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kTGV2ZXJHcm91cChjb250YWluZXJJZDogc3RyaW5nLCBsZXZlcjogJ3RhcmlmZicgfCAnbW9uZXRhcnknIHwgJ2Zpc2NhbCcpOiB2b2lkIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChjb250YWluZXJJZCk7XG4gICAgaWYgKCFjb250YWluZXIpIHJldHVybjtcbiAgICBjb25zdCBidXR0b25zID0gQXJyYXkuZnJvbShjb250YWluZXIucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5sZXZlci1idG4nKSk7XG4gICAgZm9yIChjb25zdCBidG4gb2YgYnV0dG9ucykge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCB2YWwgPSBidG4uZGF0YXNldC52YWwgYXMgVGFyaWZmUG9saWN5IHwgTW9uZXRhcnlQb2xpY3kgfCBGaXNjYWxQb2xpY3k7XG4gICAgICAgIHRoaXMuc2V0UG9saWN5KHRoaXMuc3RhdGUuc2VsZWN0ZWROYXRpb24sIGxldmVyLCB2YWwpO1xuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5zb3VuZC5wbGF5KCdsZXZlcicpO1xuICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuc3RhdGUucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbFRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLmVsUmVwb3J0T3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnN5bmNVSSgpO1xuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB0aGlzLnJlbmRlcmVyLnJlc2l6ZSgpKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldEdhbWUoc3RhcnRJbW1lZGlhdGVseSA9IHRydWUpOiB2b2lkIHtcbiAgICB0aGlzLnNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5zb3VuZC5wbGF5KCdsZXZlcicpO1xuICAgIHRoaXMuc3RhdGUgPSBjcmVhdGVJbml0aWFsU3RhdGUoKTtcbiAgICB0aGlzLm1vbnRoQWNjdW1TZWMgPSAwO1xuICAgIHRoaXMubGFzdEFsZXJ0SWQgPSAwO1xuICAgIGlmIChzdGFydEltbWVkaWF0ZWx5KSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICAgIHRoaXMuZWxUaXRsZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxUaXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfVxuICAgIHRoaXMuZWxEaXNwYXRjaE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5lbFJlcG9ydE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgdGhpcy5zeW5jVUkoKTtcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4gdGhpcy5yZW5kZXJlci5yZXNpemUoKSk7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlUGF1c2UoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMpIHJldHVybjtcbiAgICB0aGlzLnN0YXRlLnBhdXNlZCA9ICF0aGlzLnN0YXRlLnBhdXNlZDtcbiAgICB0aGlzLnNvdW5kLnBsYXkoJ3NlbGVjdCcsIDAuOCk7XG4gICAgdGhpcy5zeW5jVUkoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTcGVlZChzcGVlZDogMSB8IDIpOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnNwZWVkID0gc3BlZWQ7XG4gICAgaWYgKHRoaXMuc3RhdGUucGF1c2VkICYmICF0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcykge1xuICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICB9XG4gICAgdGhpcy5zb3VuZC5wbGF5KCdzZWxlY3QnLCAwLjgpO1xuICAgIHRoaXMuc3luY1VJKCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0TmF0aW9uKGlkOiBOYXRpb25JZCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zdGF0ZS5uYXRpb25zW2lkXSkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWROYXRpb24gPSBpZDtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zb3VuZC5wbGF5KCdzZWxlY3QnLCAwLjg1KTtcbiAgICB9XG4gICAgdGhpcy5zeW5jVUkoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRQb2xpY3koXG4gICAgbmF0aW9uSWQ6IE5hdGlvbklkLFxuICAgIGxldmVyOiAndGFyaWZmJyB8ICdtb25ldGFyeScgfCAnZmlzY2FsJyxcbiAgICB2YWx1ZTogVGFyaWZmUG9saWN5IHwgTW9uZXRhcnlQb2xpY3kgfCBGaXNjYWxQb2xpY3lcbiAgKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCByZXMgPSBhcHBseVBvbGljeUNoYW5nZSh0aGlzLnN0YXRlLCBuYXRpb25JZCwgbGV2ZXIsIHZhbHVlKTtcbiAgICBpZiAocmVzLm9rKSB7XG4gICAgICB0aGlzLnNvdW5kLnBsYXkoJ2xldmVyJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnYWxhcm0nLCAwLjQ1KTtcbiAgICB9XG4gICAgdGhpcy5zeW5jVUkoKTtcbiAgICByZXR1cm4gcmVzLm9rO1xuICB9XG5cbiAgcHVibGljIGNob29zZUNyaXNpc09wdGlvbihpbmRleDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgY29uc3Qgb2sgPSByZXNvbHZlQ3Jpc2lzKHRoaXMuc3RhdGUsIGluZGV4KTtcbiAgICBpZiAob2spIHtcbiAgICAgIHRoaXMuc291bmQucGxheSgnbGV2ZXInKTtcbiAgICAgIHRoaXMuZWxEaXNwYXRjaE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnN5bmNVSSgpO1xuICAgIH1cbiAgICByZXR1cm4gb2s7XG4gIH1cblxuICBwdWJsaWMgc3RlcFNpbVNlY29uZHMoc2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZCA9IE1hdGgubWF4KDAsIE1hdGgubWluKHNlY29uZHMsIDEyMCkpO1xuICAgIHRoaXMuYW5pbVRpbWVTZWMgKz0gY2xhbXBlZDtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBhdXNlZCB8fCB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpcykge1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCByYXRlID0gdGhpcy5zdGF0ZS5zcGVlZCA9PT0gMiA/IFNFQ09ORFNfUEVSX01PTlRIXzFYICogMC41IDogU0VDT05EU19QRVJfTU9OVEhfMVg7XG4gICAgdGhpcy5tb250aEFjY3VtU2VjICs9IGNsYW1wZWQ7XG5cbiAgICBsZXQgY2hhbmdlZCA9IGZhbHNlO1xuICAgIHdoaWxlICh0aGlzLm1vbnRoQWNjdW1TZWMgPj0gcmF0ZSkge1xuICAgICAgdGhpcy5tb250aEFjY3VtU2VjIC09IHJhdGU7XG4gICAgICBjb25zdCByZXN1bHQgPSBzdGVwTW9udGgodGhpcy5zdGF0ZSk7XG4gICAgICBjaGFuZ2VkID0gdHJ1ZTtcblxuICAgICAgaWYgKHJlc3VsdC5jb2xsYXBzZVRyaWdnZXJlZCkge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ2FsYXJtJywgMS4wKTtcbiAgICAgIH0gZWxzZSBpZiAocmVzdWx0LmNyaXNpc1RyaWdnZXJlZCkge1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXkoJ3RlbGVncmFtJywgMS4wKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICB9IGVsc2UgaWYgKHJlc3VsdC5lbmRlZCkge1xuICAgICAgICB0aGlzLm9uR2FtZUVuZGVkKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5KCd0aWNrZXInLCAwLjM1KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoY2hhbmdlZCkge1xuICAgICAgdGhpcy5zeW5jVUkoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIG9uR2FtZUVuZGVkKCk6IHZvaWQge1xuICAgIHRoaXMuc291bmQucGxheSh0aGlzLnN0YXRlLmdyYWRlID09PSAnRicgPyAnYWxhcm0nIDogJ3ZpY3RvcnknLCAwLjkpO1xuICAgIGlmICh0aGlzLnN0YXRlLnNjb3JlID4gdGhpcy5iZXN0U2NvcmUpIHtcbiAgICAgIHRoaXMuYmVzdFNjb3JlID0gdGhpcy5zdGF0ZS5zY29yZTtcbiAgICAgIHZvaWQgc2F2ZVN0YXRlKCdoaWdoX3Njb3JlJywgdGhpcy5iZXN0U2NvcmUpO1xuICAgICAgdGhpcy5lbEJlc3RTY29yZUJhZGdlLnRleHRDb250ZW50ID0gYEJFU1QgQU5BTFlTVCBTQ09SRTogJHt0aGlzLmJlc3RTY29yZX1gO1xuICAgICAgdGhpcy5lbEJlc3RTY29yZUJhZGdlLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH1cbiAgICB0aGlzLnJlbmRlclJlcG9ydENhcmQoKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmVwb3J0Q2FyZCgpOiB2b2lkIHtcbiAgICBjb25zdCBzID0gdGhpcy5zdGF0ZTtcbiAgICBjb25zdCBpbnRhY3QgPSBOQVRJT05fT1JERVIuZmlsdGVyKChpZCkgPT4gIXMubmF0aW9uc1tpZF0uY29sbGFwc2VkKS5sZW5ndGg7XG4gICAgdGhpcy5lbFJlcG9ydEtpY2tlci50ZXh0Q29udGVudCA9IHMuY29sbGFwc2VSZWFzb25cbiAgICAgID8gYEVNRVJHRU5DWSBIQUxUIFx1MDBCNyAke2Zvcm1hdERhdGUocy55ZWFyLCBzLm1vbnRoKX1gXG4gICAgICA6ICdMRUFHVUUgT0YgTkFUSU9OUyBcdTAwQjcgREVDIDE5MzYgRklOQUwgUkVQT1JUIENBUkQnO1xuICAgIHRoaXMuZWxSZXBvcnRHcmFkZS50ZXh0Q29udGVudCA9IHMuZ3JhZGU7XG4gICAgdGhpcy5lbFJlcG9ydFZlcmRpY3QudGV4dENvbnRlbnQgPSBzLnZlcmRpY3Q7XG4gICAgdGhpcy5lbFJlcG9ydFN1bW1hcnkudGV4dENvbnRlbnQgPVxuICAgICAgcy5jb2xsYXBzZVJlYXNvbiA/P1xuICAgICAgYFlvdSBndWlkZWQgdGhlIGludGVybmF0aW9uYWwgZGVzayBmcm9tIEJsYWNrIFR1ZXNkYXkgdGhyb3VnaCBEZWNlbWJlciAxOTM2IHdpdGggV29ybGQgVHJhZGUgYXQgJHtzLmdsb2JhbFRyYWRlfSBhbmQgJHtpbnRhY3R9IG9mIDUgZ292ZXJubWVudHMgaW50YWN0LmA7XG5cbiAgICB0aGlzLmVsUmVwVHJhZGUudGV4dENvbnRlbnQgPSBTdHJpbmcocy5nbG9iYWxUcmFkZSk7XG4gICAgdGhpcy5lbFJlcFVuZW1wLnRleHRDb250ZW50ID0gYCR7cy5hdmdVbmVtcGxveW1lbnQudG9GaXhlZCgxKX0lYDtcbiAgICB0aGlzLmVsUmVwR292cy50ZXh0Q29udGVudCA9IGAke2ludGFjdH0gLyAke05BVElPTl9PUkRFUi5sZW5ndGh9YDtcbiAgICB0aGlzLmVsUmVwU2NvcmUudGV4dENvbnRlbnQgPSBTdHJpbmcocy5zY29yZSk7XG4gICAgdGhpcy5lbFJlcG9ydExlc3Nvbi50ZXh0Q29udGVudCA9IGJ1aWxkUG9saWN5TGVzc29uKHMpO1xuICAgIHRoaXMuZWxSZXBvcnRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJEaXNwYXRjaE1vZGFsKCk6IHZvaWQge1xuICAgIGNvbnN0IGNyaXNpcyA9IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzO1xuICAgIGlmICghY3Jpc2lzKSB7XG4gICAgICB0aGlzLmVsRGlzcGF0Y2hPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmVsRGlzcGF0Y2hEYXRlLnRleHRDb250ZW50ID0gY3Jpc2lzLmRhdGVMYWJlbDtcbiAgICB0aGlzLmVsRGlzcGF0Y2hUaXRsZS50ZXh0Q29udGVudCA9IGNyaXNpcy50aXRsZTtcbiAgICB0aGlzLmVsRGlzcGF0Y2hCb2R5LnRleHRDb250ZW50ID0gY3Jpc2lzLmJvZHk7XG4gICAgdGhpcy5lbERpc3BhdGNoQ2hvaWNlcy5pbm5lckhUTUwgPSAnJztcblxuICAgIGNyaXNpcy5jaG9pY2VzLmZvckVhY2goKGNob2ljZSwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgIGJ0bi5jbGFzc05hbWUgPSAnZGlzcGF0Y2gtY2hvaWNlLWJ0bic7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYDxzcGFuIGNsYXNzPVwiY2hvaWNlLWxhYmVsXCI+JHtjaG9pY2UubGFiZWx9PC9zcGFuPjxzcGFuIGNsYXNzPVwiY2hvaWNlLW1ldGFcIj4ke2Nob2ljZS5lZmZlY3RTdW1tYXJ5fTwvc3Bhbj5gO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4gdGhpcy5jaG9vc2VDcmlzaXNPcHRpb24oaWR4KSk7XG4gICAgICB0aGlzLmVsRGlzcGF0Y2hDaG9pY2VzLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfSk7XG4gICAgdGhpcy5lbERpc3BhdGNoT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1VJKCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhcHAnKT8uY2xhc3NMaXN0LnRvZ2dsZSgnb24tdGl0bGUnLCBzLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG5cbiAgICAvLyBUb3AgSFVEXG4gICAgdGhpcy5lbERhdGUudGV4dENvbnRlbnQgPSBmb3JtYXREYXRlKHMueWVhciwgcy5tb250aCk7XG4gICAgdGhpcy5lbFRyYWRlLnRleHRDb250ZW50ID0gU3RyaW5nKHMuZ2xvYmFsVHJhZGUpO1xuICAgIHRoaXMuZWxUcmFkZS5jbGFzc05hbWUgPSBgbW9uby1yZWFkb3V0IG1ldHJpYy12YWwgJHtcbiAgICAgIHMuZ2xvYmFsVHJhZGUgPj0gNzUgPyAndmFsLWdvb2QnIDogcy5nbG9iYWxUcmFkZSA+PSA1MCA/ICd2YWwtd2FybicgOiAndmFsLWNyaXQnXG4gICAgfWA7XG5cbiAgICB0aGlzLmVsVW5lbXAudGV4dENvbnRlbnQgPSBgJHtzLmF2Z1VuZW1wbG95bWVudC50b0ZpeGVkKDEpfSVgO1xuICAgIHRoaXMuZWxVbmVtcC5jbGFzc05hbWUgPSBgbW9uby1yZWFkb3V0IG1ldHJpYy12YWwgJHtcbiAgICAgIHMuYXZnVW5lbXBsb3ltZW50IDw9IDEyID8gJ3ZhbC1nb29kJyA6IHMuYXZnVW5lbXBsb3ltZW50IDw9IDIwID8gJ3ZhbC13YXJuJyA6ICd2YWwtY3JpdCdcbiAgICB9YDtcblxuICAgIHRoaXMuZWxTdGFiaWxpdHkudGV4dENvbnRlbnQgPSBTdHJpbmcocy5nbG9iYWxTdGFiaWxpdHkpO1xuICAgIHRoaXMuZWxTdGFiaWxpdHkuY2xhc3NOYW1lID0gYG1vbm8tcmVhZG91dCBtZXRyaWMtdmFsICR7XG4gICAgICBzLmdsb2JhbFN0YWJpbGl0eSA+PSA2MCA/ICd2YWwtZ29vZCcgOiBzLmdsb2JhbFN0YWJpbGl0eSA+PSAzOCA/ICd2YWwtd2FybicgOiAndmFsLWNyaXQnXG4gICAgfWA7XG5cbiAgICB0aGlzLmVsSW5mbHVlbmNlLnRleHRDb250ZW50ID0gU3RyaW5nKE1hdGguZmxvb3Iocy5pbmZsdWVuY2UpKTtcblxuICAgIHRoaXMuYnRuUGF1c2UudGV4dENvbnRlbnQgPSBzLnBhdXNlZCA/ICdcdTI1QjYnIDogJ1x1Mjc1QVx1Mjc1QSc7XG4gICAgdGhpcy5idG5QYXVzZS5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBzLnBhdXNlZCk7XG4gICAgdGhpcy5idG5TcGVlZDEuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgIXMucGF1c2VkICYmIHMuc3BlZWQgPT09IDEpO1xuICAgIHRoaXMuYnRuU3BlZWQyLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFzLnBhdXNlZCAmJiBzLnNwZWVkID09PSAyKTtcblxuICAgIC8vIE5hdGlvbiBUYWJzXG4gICAgY29uc3QgdGFicyA9IEFycmF5LmZyb20odGhpcy5lbE5hdGlvblRhYnMucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5uYXRpb24tdGFiJykpO1xuICAgIGZvciAoY29uc3QgdGFiIG9mIHRhYnMpIHtcbiAgICAgIGNvbnN0IGlkID0gdGFiLmRhdGFzZXQubmF0aW9uIGFzIE5hdGlvbklkO1xuICAgICAgY29uc3QgbiA9IHMubmF0aW9uc1tpZF07XG4gICAgICB0YWIuY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgaWQgPT09IHMuc2VsZWN0ZWROYXRpb24pO1xuICAgICAgdGFiLmNsYXNzTGlzdC50b2dnbGUoJ3RhYi1jcml0Jywgbi5jb2xsYXBzZWQgfHwgbi5zdGFiaWxpdHkgPCAzMCk7XG4gICAgfVxuXG4gICAgLy8gU2VsZWN0ZWQgTmF0aW9uIERvc3NpZXJcbiAgICBjb25zdCBuID0gcy5uYXRpb25zW3Muc2VsZWN0ZWROYXRpb25dO1xuICAgIHRoaXMuZWxEb3NzaWVyTmFtZS50ZXh0Q29udGVudCA9IG4ubmFtZTtcbiAgICB0aGlzLmVsRG9zc2llclJvbGUudGV4dENvbnRlbnQgPSBuLnJvbGU7XG4gICAgdGhpcy5lbERvc3NpZXJCcmllZi50ZXh0Q29udGVudCA9IG4uY29sbGFwc2VkXG4gICAgICA/IGBFbWVyZ2VuY3kgYXV0YXJreSBpbiBlZmZlY3QgKCR7bi5jb2xsYXBzZUxvY2tNb250aHN9IG1vbnRocyByZW1haW5pbmcpLiBQb2xpY3kgbGV2ZXJzIGxvY2tlZCB1bnRpbCBjb2FsaXRpb24gcmVzdG9yZXMgb3JkZXIuYFxuICAgICAgOiBuLmJyaWVmO1xuXG4gICAgaWYgKG4uY29sbGFwc2VkKSB7XG4gICAgICB0aGlzLmVsRG9zc2llckJhZGdlLnRleHRDb250ZW50ID0gJ0NPTExBUFNFRCc7XG4gICAgICB0aGlzLmVsRG9zc2llckJhZGdlLmNsYXNzTmFtZSA9ICdzdGF0dXMtYmFkZ2UgY29sbGFwc2VkJztcbiAgICB9IGVsc2UgaWYgKG4uc3RhYmlsaXR5IDwgMzAgfHwgbi51bmVtcGxveW1lbnQgPiAyNCkge1xuICAgICAgdGhpcy5lbERvc3NpZXJCYWRnZS50ZXh0Q29udGVudCA9ICdDUklTSVMnO1xuICAgICAgdGhpcy5lbERvc3NpZXJCYWRnZS5jbGFzc05hbWUgPSAnc3RhdHVzLWJhZGdlIGNyaXQnO1xuICAgIH0gZWxzZSBpZiAobi5zdGFiaWxpdHkgPCA1NSB8fCBuLnVuZW1wbG95bWVudCA+IDE0KSB7XG4gICAgICB0aGlzLmVsRG9zc2llckJhZGdlLnRleHRDb250ZW50ID0gJ1NUUkFJTkVEJztcbiAgICAgIHRoaXMuZWxEb3NzaWVyQmFkZ2UuY2xhc3NOYW1lID0gJ3N0YXR1cy1iYWRnZSB3YXJuJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5lbERvc3NpZXJCYWRnZS50ZXh0Q29udGVudCA9ICdTVEFCTEUnO1xuICAgICAgdGhpcy5lbERvc3NpZXJCYWRnZS5jbGFzc05hbWUgPSAnc3RhdHVzLWJhZGdlJztcbiAgICB9XG5cbiAgICAvLyBCYXJvbWV0ZXJzXG4gICAgdGhpcy5lbEJhcm9VbmVtcFZhbC50ZXh0Q29udGVudCA9IGAke24udW5lbXBsb3ltZW50LnRvRml4ZWQoMSl9JWA7XG4gICAgdGhpcy5lbEJhcm9VbmVtcEZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1pbigxMDAsIChuLnVuZW1wbG95bWVudCAvIDQwKSAqIDEwMCl9JWA7XG4gICAgdGhpcy5lbEJhcm9VbmVtcEZpbGwuY2xhc3NOYW1lID0gYGJhcm8tZmlsbCAke1xuICAgICAgbi51bmVtcGxveW1lbnQgPiAyMiA/ICdmaWxsLWNyaXQnIDogbi51bmVtcGxveW1lbnQgPiAxMyA/ICdmaWxsLXdhcm4nIDogJ2ZpbGwtZ29vZCdcbiAgICB9YDtcblxuICAgIHRoaXMuZWxCYXJvU3RhYlZhbC50ZXh0Q29udGVudCA9IGAke01hdGgucm91bmQobi5zdGFiaWxpdHkpfWA7XG4gICAgdGhpcy5lbEJhcm9TdGFiRmlsbC5zdHlsZS53aWR0aCA9IGAke01hdGgubWluKDEwMCwgbi5zdGFiaWxpdHkpfSVgO1xuICAgIHRoaXMuZWxCYXJvU3RhYkZpbGwuY2xhc3NOYW1lID0gYGJhcm8tZmlsbCAke1xuICAgICAgbi5zdGFiaWxpdHkgPCAzMCA/ICdmaWxsLWNyaXQnIDogbi5zdGFiaWxpdHkgPCA1NSA/ICdmaWxsLXdhcm4nIDogJ2ZpbGwtZ29vZCdcbiAgICB9YDtcblxuICAgIHRoaXMuZWxCYXJvVHJhZGVWYWwudGV4dENvbnRlbnQgPSBgJHtNYXRoLnJvdW5kKG4udHJhZGVPdXRwdXQpfWA7XG4gICAgdGhpcy5lbEJhcm9UcmFkZUZpbGwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1pbigxMDAsIChuLnRyYWRlT3V0cHV0IC8gMTIwKSAqIDEwMCl9JWA7XG5cbiAgICAvLyBQb2xpY3kgbGV2ZXJzXG4gICAgdGhpcy5lbEhpbnRUYXJpZmYudGV4dENvbnRlbnQgPSBUQVJJRkZfSElOVFNbbi5wb2xpY3kudGFyaWZmXTtcbiAgICB0aGlzLmVsSGludE1vbmV0YXJ5LnRleHRDb250ZW50ID0gTU9ORVRBUllfSElOVFNbbi5wb2xpY3kubW9uZXRhcnldO1xuICAgIHRoaXMuZWxIaW50RmlzY2FsLnRleHRDb250ZW50ID0gRklTQ0FMX0hJTlRTW24ucG9saWN5LmZpc2NhbF07XG5cbiAgICB0aGlzLnN5bmNMZXZlckdyb3VwKCdzd2l0Y2hlcy10YXJpZmYnLCBuLnBvbGljeS50YXJpZmYsIG4uY29sbGFwc2VkLCAnd2FsbCcpO1xuICAgIHRoaXMuc3luY0xldmVyR3JvdXAoJ3N3aXRjaGVzLW1vbmV0YXJ5Jywgbi5wb2xpY3kubW9uZXRhcnksIG4uY29sbGFwc2VkLCAnZ29sZCcpO1xuICAgIHRoaXMuc3luY0xldmVyR3JvdXAoJ3N3aXRjaGVzLWZpc2NhbCcsIG4ucG9saWN5LmZpc2NhbCwgbi5jb2xsYXBzZWQsICdhdXN0ZXJpdHknKTtcblxuICAgIC8vIEFsZXJ0IFRvYXN0XG4gICAgaWYgKHMubGFzdEFsZXJ0ICYmIHMubGFzdEFsZXJ0LmlkICE9PSB0aGlzLmxhc3RBbGVydElkKSB7XG4gICAgICB0aGlzLmxhc3RBbGVydElkID0gcy5sYXN0QWxlcnQuaWQ7XG4gICAgICB0aGlzLmVsQWxlcnRUb2FzdC50ZXh0Q29udGVudCA9IHMubGFzdEFsZXJ0LnRleHQ7XG4gICAgICB0aGlzLmVsQWxlcnRUb2FzdC5jbGFzc0xpc3QudG9nZ2xlKCdjcml0Jywgcy5sYXN0QWxlcnQuY3JpdCk7XG4gICAgICB0aGlzLmVsQWxlcnRUb2FzdC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIGlmICh0aGlzLnRvYXN0VGltZW91dCAhPT0gbnVsbCkgd2luZG93LmNsZWFyVGltZW91dCh0aGlzLnRvYXN0VGltZW91dCk7XG4gICAgICB0aGlzLnRvYXN0VGltZW91dCA9IHdpbmRvdy5zZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGhpcy5lbEFsZXJ0VG9hc3QuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB9LCAzNjAwKTtcbiAgICB9XG5cbiAgICAvLyBUaWNrZXItdGFwZSBjb250ZW50IHN5bmNcbiAgICBjb25zdCBrZXkgPSBzLnRpY2tlci5tYXAoKHQpID0+IHQudGV4dCkuam9pbignfCcpICsgYHwke3MuZ2xvYmFsVHJhZGV9fCR7TWF0aC5yb3VuZChzLmNvbW1vZGl0eUluZGV4KX1gO1xuICAgIGlmIChrZXkgIT09IHRoaXMudGlja2VyS2V5KSB7XG4gICAgICB0aGlzLnRpY2tlcktleSA9IGtleTtcbiAgICAgIGNvbnN0IHF1b3RlcyA9IFtcbiAgICAgICAgYFdPUkxEIFRSQURFICR7cy5nbG9iYWxUcmFkZX1gLFxuICAgICAgICBgQ09NTU9ESVRJRVMgJHtNYXRoLnJvdW5kKHMuY29tbW9kaXR5SW5kZXgpfWAsXG4gICAgICAgIGBBVkcgVU5FTVAgJHtzLmF2Z1VuZW1wbG95bWVudC50b0ZpeGVkKDEpfSVgLFxuICAgICAgXTtcbiAgICAgIGNvbnN0IGl0ZW1zSHRtbCA9IFtcbiAgICAgICAgLi4ucXVvdGVzLm1hcCgocSkgPT4gYDxzcGFuPjxzcGFuIGNsYXNzPVwidGljay1zZXBcIj5cdTI1QzY8L3NwYW4+PHN0cm9uZz4ke3F9PC9zdHJvbmc+PC9zcGFuPmApLFxuICAgICAgICAuLi5zLnRpY2tlci5tYXAoXG4gICAgICAgICAgKGl0ZW0pID0+XG4gICAgICAgICAgICBgPHNwYW4gY2xhc3M9XCIke2l0ZW0udG9uZSA9PT0gJ2dvb2QnID8gJ3RpY2stdXAnIDogaXRlbS50b25lID09PSAnY3JpdCcgPyAndGljay1kb3duJyA6ICcnfVwiPjxzcGFuIGNsYXNzPVwidGljay1zZXBcIj5cdTI1QzY8L3NwYW4+JHtpdGVtLnRleHR9PC9zcGFuPmBcbiAgICAgICAgKSxcbiAgICAgIF0uam9pbignJyk7XG4gICAgICAvLyBEdXBsaWNhdGUgb25jZSBmb3Igc2VhbWxlc3Mgd3JhcGFyb3VuZFxuICAgICAgdGhpcy5lbFRpY2tlclRyYWNrLmlubmVySFRNTCA9IGl0ZW1zSHRtbCArIGl0ZW1zSHRtbDtcbiAgICB9XG5cbiAgICAvLyBEaXNwYXRjaCBNb2RhbFxuICAgIGlmIChzLmFjdGl2ZUNyaXNpcykge1xuICAgICAgdGhpcy5yZW5kZXJEaXNwYXRjaE1vZGFsKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZWxEaXNwYXRjaE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVXaW5kb3dTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jTGV2ZXJHcm91cChcbiAgICBjb250YWluZXJJZDogc3RyaW5nLFxuICAgIGFjdGl2ZVZhbDogc3RyaW5nLFxuICAgIGxvY2tlZDogYm9vbGVhbixcbiAgICBkYW5nZXJWYWw6IHN0cmluZ1xuICApOiB2b2lkIHtcbiAgICBjb25zdCBjb250YWluZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChjb250YWluZXJJZCk7XG4gICAgaWYgKCFjb250YWluZXIpIHJldHVybjtcbiAgICBjb25zdCBidXR0b25zID0gQXJyYXkuZnJvbShjb250YWluZXIucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJy5sZXZlci1idG4nKSk7XG4gICAgZm9yIChjb25zdCBidG4gb2YgYnV0dG9ucykge1xuICAgICAgY29uc3QgaXNBY3QgPSBidG4uZGF0YXNldC52YWwgPT09IGFjdGl2ZVZhbDtcbiAgICAgIGJ0bi5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCBpc0FjdCAmJiBhY3RpdmVWYWwgIT09IGRhbmdlclZhbCk7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlLWRhbmdlcicsIGlzQWN0ICYmIGFjdGl2ZVZhbCA9PT0gZGFuZ2VyVmFsKTtcbiAgICAgIGJ0bi5kaXNhYmxlZCA9IGxvY2tlZDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU11dGVJY29uKCk6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IHRoaXMuc291bmQuaXNNdXRlZCgpID8gJ1x1RDgzRFx1REQwNycgOiAnXHVEODNEXHVERDBBJztcbiAgfVxuXG4gIHByaXZhdGUgbG9vcCA9IChub3dNczogbnVtYmVyKTogdm9pZCA9PiB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbigwLjEsIE1hdGgubWF4KDAsIChub3dNcyAtIHRoaXMubGFzdEZyYW1lTXMpIC8gMTAwMCkpO1xuICAgIHRoaXMubGFzdEZyYW1lTXMgPSBub3dNcztcblxuICAgIHRoaXMuc3RlcFNpbVNlY29uZHMoZHQpO1xuICAgIHRoaXMucmVuZGVyZXIucmVuZGVyKHRoaXMuc3RhdGUsIHRoaXMuYW5pbVRpbWVTZWMpO1xuXG4gICAgLy8gU21vb3RoIHRpY2tlci10YXBlIHJpYmJvbiBzY3JvbGxcbiAgICBjb25zdCBoYWxmV2lkdGggPSB0aGlzLmVsVGlja2VyVHJhY2suc2Nyb2xsV2lkdGggKiAwLjU7XG4gICAgaWYgKGhhbGZXaWR0aCA+IDIwKSB7XG4gICAgICB0aGlzLnRpY2tlck9mZnNldFB4ID0gKHRoaXMudGlja2VyT2Zmc2V0UHggKyBkdCAqIDQyKSAlIGhhbGZXaWR0aDtcbiAgICAgIHRoaXMuZWxUaWNrZXJUcmFjay5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlM2QoJHstdGhpcy50aWNrZXJPZmZzZXRQeH1weCwgMCwgMClgO1xuICAgIH1cblxuICAgIHRoaXMucmFmSWQgPSByZXF1ZXN0QW5pbWF0aW9uRnJhbWUodGhpcy5sb29wKTtcbiAgfTtcblxuICBwcml2YXRlIHVwZGF0ZVdpbmRvd1N0YXRlKCk6IHZvaWQge1xuICAgIGlmICghd2luZG93LmdhbWUpIHJldHVybjtcbiAgICBjb25zdCBpbnRhY3QgPSBOQVRJT05fT1JERVIuZmlsdGVyKChpZCkgPT4gIXRoaXMuc3RhdGUubmF0aW9uc1tpZF0uY29sbGFwc2VkKS5sZW5ndGg7XG4gICAgd2luZG93LmdhbWUuc3RhdGUgPSB7XG4gICAgICBzY3JlZW46IHRoaXMuc3RhdGUuc2NyZWVuLFxuICAgICAgc2NvcmU6IHRoaXMuc3RhdGUuc2NvcmUsXG4gICAgICBsaXZlczogaW50YWN0LFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHNlbGVjdGVkTmF0aW9uOiB0aGlzLnN0YXRlLnNlbGVjdGVkTmF0aW9uLFxuICAgICAgICBpbmZsdWVuY2U6IE1hdGguZmxvb3IodGhpcy5zdGF0ZS5pbmZsdWVuY2UpLFxuICAgICAgfSxcbiAgICAgIHllYXI6IHRoaXMuc3RhdGUueWVhcixcbiAgICAgIG1vbnRoOiB0aGlzLnN0YXRlLm1vbnRoLFxuICAgICAgZ2xvYmFsVHJhZGU6IHRoaXMuc3RhdGUuZ2xvYmFsVHJhZGUsXG4gICAgICBhdmdVbmVtcGxveW1lbnQ6IHRoaXMuc3RhdGUuYXZnVW5lbXBsb3ltZW50LFxuICAgICAgZ2xvYmFsU3RhYmlsaXR5OiB0aGlzLnN0YXRlLmdsb2JhbFN0YWJpbGl0eSxcbiAgICAgIHBhdXNlZDogdGhpcy5zdGF0ZS5wYXVzZWQsXG4gICAgICBhY3RpdmVDcmlzaXNJZDogdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXM/LmlkID8/IG51bGwsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgZXhwb3NlV2luZG93SGFuZGxlKCk6IHZvaWQge1xuICAgIHdpbmRvdy5nYW1lID0ge1xuICAgICAgc3RhdGU6IHtcbiAgICAgICAgc2NyZWVuOiB0aGlzLnN0YXRlLnNjcmVlbixcbiAgICAgICAgc2NvcmU6IHRoaXMuc3RhdGUuc2NvcmUsXG4gICAgICAgIGxpdmVzOiA1LFxuICAgICAgICBwbGF5ZXI6IHsgc2VsZWN0ZWROYXRpb246IHRoaXMuc3RhdGUuc2VsZWN0ZWROYXRpb24sIGluZmx1ZW5jZTogMTAwIH0sXG4gICAgICAgIHllYXI6IHRoaXMuc3RhdGUueWVhcixcbiAgICAgICAgbW9udGg6IHRoaXMuc3RhdGUubW9udGgsXG4gICAgICAgIGdsb2JhbFRyYWRlOiB0aGlzLnN0YXRlLmdsb2JhbFRyYWRlLFxuICAgICAgICBhdmdVbmVtcGxveW1lbnQ6IHRoaXMuc3RhdGUuYXZnVW5lbXBsb3ltZW50LFxuICAgICAgICBnbG9iYWxTdGFiaWxpdHk6IHRoaXMuc3RhdGUuZ2xvYmFsU3RhYmlsaXR5LFxuICAgICAgICBwYXVzZWQ6IHRoaXMuc3RhdGUucGF1c2VkLFxuICAgICAgICBhY3RpdmVDcmlzaXNJZDogbnVsbCxcbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgdGhpcy5zdGVwU2ltU2Vjb25kcyhzZWNvbmRzKTtcbiAgICAgICAgdGhpcy5yZW5kZXJlci5yZW5kZXIodGhpcy5zdGF0ZSwgdGhpcy5hbmltVGltZVNlYyk7XG4gICAgICB9LFxuICAgICAgcGF1c2U6ICgpID0+IHtcbiAgICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSB0cnVlO1xuICAgICAgICB0aGlzLnN5bmNVSSgpO1xuICAgICAgfSxcbiAgICAgIHJlc3VtZTogKCkgPT4ge1xuICAgICAgICBpZiAoIXRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSB7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5wYXVzZWQgPSBmYWxzZTtcbiAgICAgICAgICB0aGlzLnN5bmNVSSgpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgc3RhcnQ6ICgpID0+IHRoaXMuc3RhcnRHYW1lKCksXG4gICAgICByZXNldDogKCkgPT4gdGhpcy5yZXNldEdhbWUodHJ1ZSksXG4gICAgICBzZWxlY3ROYXRpb246IChpZDogTmF0aW9uSWQpID0+IHRoaXMuc2VsZWN0TmF0aW9uKGlkKSxcbiAgICAgIHNldFBvbGljeTogKGlkLCBsZXZlciwgdmFsKSA9PiB0aGlzLnNldFBvbGljeShpZCwgbGV2ZXIsIHZhbCksXG4gICAgICByZXNvbHZlQ3Jpc2lzOiAoaWR4OiBudW1iZXIpID0+IHRoaXMuY2hvb3NlQ3Jpc2lzT3B0aW9uKGlkeCksXG4gICAgfTtcbiAgfVxufVxuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignRE9NQ29udGVudExvYWRlZCcsICgpID0+IHtcbiAgbmV3IEludGVyd2FyU2hvY2t3YXZlQXBwKCk7XG59KTtcbiJdLAogICJtYXBwaW5ncyI6ICI7O0FBNERBLE1BQU0sMEJBQTBCO0FBR2hDLE1BQU0sbUJBQW1CLG9CQUFJLFFBQTJCO0FBRXhELFdBQVMsZ0JBQThDO0FBQ3JELFdBQVEsV0FBK0M7QUFBQSxFQUN6RDtBQUVBLFdBQVMsZ0JBQ1AsU0FDQSxJQUNZO0FBQ1osUUFBSSxpQkFBaUIsSUFBSSxPQUFPLEdBQUc7QUFDakMsYUFBTyxRQUFRLE9BQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsSUFDM0Q7QUFDQSxXQUFPLElBQUksUUFBVyxDQUFDLFNBQVMsV0FBVztBQUN6QyxVQUFJLFVBQVU7QUFDZCxZQUFNLFFBQVEsV0FBVyxNQUFNO0FBQzdCLFlBQUksUUFBUztBQUNiLGtCQUFVO0FBQ1YseUJBQWlCLElBQUksT0FBTztBQUM1QixnQkFBUTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsZUFBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxNQUM1QyxHQUFHLHVCQUF1QjtBQUUxQixjQUFRLFFBQVEsRUFDYixLQUFLLEVBQUUsRUFDUDtBQUFBLFFBQ0MsQ0FBQyxVQUFVO0FBQ1QsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1Ysb0JBQVEsS0FBSztBQUFBLFVBQ2Y7QUFBQSxRQUNGO0FBQUEsUUFDQSxDQUFDLFFBQVE7QUFDUCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixtQkFBTyxHQUFHO0FBQUEsVUFDWjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDSixDQUFDO0FBQUEsRUFDSDtBQUVBLFdBQVMsaUJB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
