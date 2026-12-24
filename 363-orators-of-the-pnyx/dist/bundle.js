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

  // ../tmp/pf-build-phaser-shim-olRzwh/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-olRzwh/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // ../home/sandbox/node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../home/sandbox/node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context, once) {
        this.fn = fn;
        this.context = context;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context) {
        return addListener(this, event, fn, context, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context) {
        return addListener(this, event, fn, context, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context || listeners.context === context)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context && listeners[i].context !== context) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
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

  // src/scenes/AssemblyScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var AssemblyScene = class extends import_phaser.default.Scene {
    bg;
    orator;
    urnGraphic;
    crowd = [];
    sunMotes = [];
    elapsed = 0;
    oratorGestureTimer = 0;
    latestState = null;
    resizeHandler;
    constructor() {
      super({ key: "AssemblyScene" });
    }
    preload() {
      this.load.image("pnyx_bg", "assets/backgrounds/pnyx_backdrop.png");
      this.load.image("orator", "assets/sprites/orator.png");
      this.load.image("klepsydra", "assets/sprites/klepsydra.png");
      this.load.image("ostrakon", "assets/sprites/ostrakon.png");
    }
    create() {
      this.crowd = [];
      this.sunMotes = [];
      this.elapsed = 0;
      this.oratorGestureTimer = 0;
      this.bg = this.add.image(0, 0, "pnyx_bg").setOrigin(0.5, 0.5).setDepth(0);
      for (let i = 0; i < 24; i++) {
        const mote = this.add.circle(
          import_phaser.default.Math.Between(0, this.scale.width),
          import_phaser.default.Math.Between(0, Math.round(this.scale.height * 0.65)),
          import_phaser.default.Math.FloatBetween(1.5, 3.8),
          16642768,
          0.35
        ).setDepth(2);
        this.sunMotes.push({
          g: mote,
          vx: import_phaser.default.Math.FloatBetween(-10, -2),
          vy: import_phaser.default.Math.FloatBetween(3, 10),
          baseAlpha: import_phaser.default.Math.FloatBetween(0.18, 0.48)
        });
      }
      this.urnGraphic = this.add.graphics().setDepth(8);
      this.drawVotingUrn();
      this.orator = this.add.image(0, 0, "orator").setOrigin(0.5, 0.92).setDepth(12);
      this.buildCrowd();
      this.layoutScene(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layoutScene(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = void 0;
        }
      });
      if (this.latestState) {
        this.syncState(this.latestState);
      }
      this.game.events.emit("assembly-scene-ready", this);
    }
    drawVotingUrn() {
      const g = this.urnGraphic;
      g.clear();
      g.fillStyle(1775122, 0.35);
      g.fillEllipse(0, 26, 46, 12);
      g.fillStyle(10176035, 1);
      g.fillRoundedRect(-18, -12, 36, 36, 10);
      g.lineStyle(2.5, 1775122, 1);
      g.strokeRoundedRect(-18, -12, 36, 36, 10);
      g.fillStyle(14988380, 1);
      g.fillRoundedRect(-22, -18, 44, 9, 4);
      g.strokeRoundedRect(-22, -18, 44, 9, 4);
      g.fillStyle(1775122, 1);
      g.fillRect(-17, 2, 34, 5);
      g.fillStyle(14988380, 1);
      for (let x = -14; x <= 10; x += 8) {
        g.fillRect(x, 3, 4, 3);
      }
    }
    buildCrowd() {
      const factionOrder = ["merchants", "sailors", "farmers"];
      const factionColors = {
        merchants: 14988380,
        sailors: 3043230,
        farmers: 13130290
      };
      const rows = [
        { count: 12, ny: 0.56, scale: 0.72, xMin: 0.37, xMax: 0.8 },
        { count: 12, ny: 0.63, scale: 0.86, xMin: 0.35, xMax: 0.83 },
        { count: 12, ny: 0.71, scale: 1, xMin: 0.34, xMax: 0.86 }
      ];
      let idx = 0;
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        for (let c = 0; c < row.count; c++) {
          const t = c / (row.count - 1);
          const fIdx = Math.min(2, Math.floor(t * 3));
          const faction = factionOrder[fIdx];
          const color = factionColors[faction];
          const container = this.add.container(0, 0).setDepth(5 + r);
          const body = this.add.graphics();
          body.fillStyle(1775122, 0.25);
          body.fillEllipse(0, 2, 22, 7);
          body.fillStyle(color, 1);
          body.fillRoundedRect(-10, -28, 20, 28, 6);
          body.lineStyle(2, 1775122, 1);
          body.strokeRoundedRect(-10, -28, 20, 28, 6);
          body.fillStyle(16117730, 0.92);
          body.fillTriangle(-9, -27, 8, -27, -9, -11);
          body.lineStyle(1.5, 1775122, 1);
          body.strokeTriangle(-9, -27, 8, -27, -9, -11);
          body.fillStyle(14261100, 1);
          body.fillCircle(0, -36, 7.5);
          body.lineStyle(2, 1775122, 1);
          body.strokeCircle(0, -36, 7.5);
          body.fillStyle(1775122, 1);
          body.fillEllipse(0, -40, 14, 6);
          const arm = this.add.graphics();
          this.drawCitizenArm(arm, false, color);
          container.add([body, arm]);
          const jitterX = (idx * 17 % 11 - 5) * 2e-3;
          const jitterY = (idx * 13 % 7 - 3) * 3e-3;
          this.crowd.push({
            container,
            faction,
            nx: row.xMin + t * (row.xMax - row.xMin) + jitterX,
            ny: row.ny + jitterY,
            baseScale: row.scale,
            phaseOffset: idx * 0.45,
            arm,
            isYes: idx % 2 === 0
          });
          idx++;
        }
      }
    }
    drawCitizenArm(g, raised, color) {
      g.clear();
      if (raised) {
        g.lineStyle(4, 1775122, 1);
        g.beginPath();
        g.moveTo(8, -22);
        g.lineTo(14, -44);
        g.strokePath();
        g.lineStyle(2.5, 14261100, 1);
        g.beginPath();
        g.moveTo(8, -22);
        g.lineTo(14, -44);
        g.strokePath();
        g.fillStyle(16117730, 1);
        g.fillCircle(14, -46, 3.2);
        g.lineStyle(1.5, 1775122, 1);
        g.strokeCircle(14, -46, 3.2);
      } else {
        g.lineStyle(4, 1775122, 1);
        g.beginPath();
        g.moveTo(8, -22);
        g.lineTo(12, -10);
        g.strokePath();
        g.lineStyle(2.2, color, 1);
        g.beginPath();
        g.moveTo(8, -22);
        g.lineTo(12, -10);
        g.strokePath();
      }
    }
    layoutScene(width, height) {
      if (!this.bg || !this.orator) return;
      const scaleX = width / this.bg.width;
      const scaleY = height / this.bg.height;
      const coverScale = Math.max(scaleX, scaleY);
      this.bg.setPosition(width * 0.5, height * 0.5).setScale(coverScale);
      const oratorScale = import_phaser.default.Math.Clamp(height * 0.46 / 512, 0.34, 0.82);
      this.orator.setPosition(width * 0.16, height * 0.72).setScale(oratorScale);
      const urnScale = import_phaser.default.Math.Clamp(height / 720, 0.65, 1.15);
      this.urnGraphic.setPosition(width * 0.28, height * 0.66).setScale(urnScale);
      const crowdGlobalScale = import_phaser.default.Math.Clamp(height / 720, 0.58, 1.12);
      for (const m of this.crowd) {
        m.container.setPosition(width * m.nx, height * m.ny);
        m.container.setScale(m.baseScale * crowdGlobalScale);
      }
    }
    syncState(state) {
      this.latestState = state;
      if (!this.crowd.length) return;
      const factionColors = {
        merchants: 14988380,
        sailors: 3043230,
        farmers: 13130290
      };
      const yesRatio = state.projectedYesPct / 100;
      const yesCount = Math.round(this.crowd.length * yesRatio);
      this.crowd.forEach((m, i) => {
        const f = state.factions[m.faction];
        const isYes = state.phase === "deliberation" || state.phase === "result" ? i < yesCount : f.support >= 52;
        if (m.isYes !== isYes) {
          m.isYes = isYes;
          this.drawCitizenArm(m.arm, isYes, factionColors[m.faction]);
        }
        m.container.setAlpha(f.exiledSeasons > 0 ? 0.55 : 1);
      });
    }
    triggerOratorGesture() {
      this.oratorGestureTimer = 0.65;
    }
    launchVotePebbles(passed) {
      if (!this.urnGraphic) return;
      const targetX = this.urnGraphic.x;
      const targetY = this.urnGraphic.y - 16;
      const sampleStep = Math.max(1, Math.floor(this.crowd.length / 18));
      for (let i = 0; i < this.crowd.length; i += sampleStep) {
        const m = this.crowd[i];
        const pebbleColor = m.isYes ? 16249315 : 2826522;
        const p = this.add.circle(m.container.x, m.container.y - 34, 4.5, pebbleColor, 1).setStrokeStyle(1.5, 1775122).setDepth(20);
        const midX = (m.container.x + targetX) * 0.5;
        const midY = Math.min(m.container.y, targetY) - import_phaser.default.Math.Between(55, 115);
        this.tweens.add({
          targets: p,
          x: targetX + import_phaser.default.Math.Between(-10, 10),
          y: targetY,
          duration: import_phaser.default.Math.Between(380, 650),
          delay: import_phaser.default.Math.Between(0, 220),
          ease: "Quad.easeIn",
          onUpdate: (tw) => {
            const prog = tw.progress;
            const arcOffset = Math.sin(prog * Math.PI) * (midY - targetY) * 0.45;
            p.y += arcOffset * 0.04;
          },
          onComplete: () => {
            p.destroy();
          }
        });
      }
      const label = this.add.text(targetX, targetY - 36, passed ? "PASSED!" : "REJECTED!", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "22px",
        fontStyle: "bold",
        color: passed ? "#F5EFE2" : "#FFD4CC",
        backgroundColor: passed ? "#4B7A34" : "#9E2A2B",
        padding: { x: 10, y: 4 }
      }).setOrigin(0.5).setDepth(25);
      this.tweens.add({
        targets: label,
        y: targetY - 82,
        alpha: 0,
        duration: 1150,
        ease: "Cubic.easeOut",
        onComplete: () => label.destroy()
      });
    }
    launchOstrakaShards(banished) {
      if (!this.urnGraphic) return;
      const targetX = this.urnGraphic.x;
      const targetY = this.urnGraphic.y - 14;
      for (let i = 0; i < 12; i++) {
        const m = this.crowd[i * 3 % this.crowd.length];
        const shard = this.add.image(m.container.x, m.container.y - 30, "ostrakon").setScale(0.14).setDepth(22);
        this.tweens.add({
          targets: shard,
          x: targetX + import_phaser.default.Math.Between(-14, 14),
          y: targetY,
          angle: import_phaser.default.Math.Between(-240, 240),
          duration: import_phaser.default.Math.Between(420, 720),
          delay: i * 30,
          ease: "Quad.easeIn",
          onComplete: () => shard.destroy()
        });
      }
      if (banished) {
        this.cameras.main.shake(260, 6e-3);
      }
    }
    triggerSpartanShake() {
      this.cameras.main.shake(320, 8e-3);
    }
    stepSimulation(dtSeconds) {
      this.elapsed += dtSeconds;
      if (this.orator) {
        const baseY = this.scale.height * 0.72;
        const breathe = Math.sin(this.elapsed * 2.2) * 2.5;
        let gestureBounce = 0;
        if (this.oratorGestureTimer > 0) {
          this.oratorGestureTimer = Math.max(0, this.oratorGestureTimer - dtSeconds);
          gestureBounce = -Math.sin(this.oratorGestureTimer / 0.65 * Math.PI) * 14;
        }
        this.orator.y = baseY + breathe + gestureBounce;
      }
      const h = this.scale.height;
      for (const m of this.crowd) {
        const bobSpeed = m.isYes ? 4.4 : 2.1;
        const bobAmp = m.isYes ? 3.2 : 1.2;
        m.container.y = h * m.ny + Math.sin(this.elapsed * bobSpeed + m.phaseOffset) * bobAmp;
      }
      for (const sm of this.sunMotes) {
        sm.g.x += sm.vx * dtSeconds;
        sm.g.y += sm.vy * dtSeconds;
        sm.g.alpha = sm.baseAlpha + Math.sin(this.elapsed * 1.8 + sm.g.x * 0.02) * 0.14;
        if (sm.g.x < -10) sm.g.x = this.scale.width + 10;
        if (sm.g.y > this.scale.height * 0.72) {
          sm.g.y = -8;
          sm.g.x = import_phaser.default.Math.Between(0, this.scale.width);
        }
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
  };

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

  // src/systems/audio.ts
  var AudioController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.7,
        muteStorageKey: "orators_pnyx_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_pnyx.mp3",
        klepsydra: "assets/audio/sfx_klepsydra.wav",
        ostrakon: "assets/audio/sfx_ostrakon.wav",
        pebble: "assets/audio/sfx_pebble.wav",
        cheer: "assets/audio/sfx_cheer.wav",
        murmur: "assets/audio/sfx_murmur.wav",
        coin: "assets/audio/sfx_coin.wav",
        spartan: "assets/audio/sfx_spartan.wav",
        click: "assets/audio/sfx_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key, volume = 0.72) {
      this.audio.playSfx(key, { volume, jitter: 0.05 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/policies.ts
  var POLICY_POOL = [
    {
      id: "naval_expedition_aegean",
      title: "Aegean Trireme Expedition",
      category: "naval",
      cost: 12,
      summary: "Dispatch 40 triremes to secure island trade lanes and deter Spartan raids.",
      historicalNote: "Athens relied on citizen rowers (thetes) and naval leagues to counter Sparta\u2019s land hoplite army.",
      isNavalExpedition: true,
      factionBias: { merchants: 14, sailors: 22, farmers: -10 },
      onPass: { fleet: 16, sparta: -12, merchants: 8, sailors: 10, farmers: -4 },
      onFail: { fleet: -14, grain: -14, sparta: 15, merchants: -8, sailors: -8 }
    },
    {
      id: "naval_expedition_corinth",
      title: "Corinthian Gulf Naval Sweep",
      category: "naval",
      cost: 14,
      summary: "Project Athenian naval power near Peloponnesian harbors to protect grain convoys.",
      historicalNote: "When the Athenian Assembly refused fleet funding, Spartan allies swiftly cut off maritime commerce.",
      isNavalExpedition: true,
      factionBias: { merchants: 12, sailors: 20, farmers: -12 },
      onPass: { fleet: 18, grain: 6, sparta: -14, sailors: 12, merchants: 6, farmers: -5 },
      onFail: { fleet: -15, grain: -14, sparta: 16, merchants: -10, farmers: -6 }
    },
    {
      id: "naval_shipyards",
      title: "Piraeus Dockyard Refit",
      category: "naval",
      cost: 10,
      summary: "Fund timber imports and shipwright wages to keep trireme hulls seaworthy.",
      historicalNote: "The fortified harbor of Piraeus linked Athens directly to Aegean trade and grain shipments.",
      factionBias: { merchants: 14, sailors: 16, farmers: -4 },
      onPass: { fleet: 14, merchants: 6, sailors: 8, sparta: -6 }
    },
    {
      id: "grain_pontic_convoy",
      title: "Black Sea Grain Convoy",
      category: "grain",
      cost: 10,
      summary: "Escort merchant grain ships from the Pontus to refill Athens\u2019 public granaries.",
      historicalNote: "Attica\u2019s rocky soil could not feed Athens alone; imported Black Sea grain was vital for survival.",
      factionBias: { merchants: 16, sailors: 8, farmers: 4 },
      onPass: { grain: 22, fleet: 4, merchants: 8, sailors: 6 }
    },
    {
      id: "grain_eleusis_reserve",
      title: "Eleusis Harvest Reserve",
      category: "grain",
      cost: 8,
      summary: "Pay Attic farmers fair silver rates to store surplus barley for winter shortages.",
      historicalNote: "Supporting local Attic smallholders stabilized food prices and strengthened farmer loyalty.",
      factionBias: { merchants: -4, sailors: 4, farmers: 22 },
      onPass: { grain: 18, farmers: 12, sailors: 4 }
    },
    {
      id: "grain_price_commission",
      title: "Sitophylakes Grain Wardens",
      category: "grain",
      cost: 5,
      summary: "Appoint elected grain wardens to curb hoarding and stabilize bread prices.",
      historicalNote: "Athenian democracy used elected market officials (sitophylakes) to prevent grain profiteering.",
      factionBias: { merchants: -10, sailors: 14, farmers: 12 },
      onPass: { grain: 14, sailors: 8, farmers: 6, merchants: -6 }
    },
    {
      id: "festival_dionysia",
      title: "Grand City Dionysia",
      category: "festival",
      cost: 14,
      summary: "Sponsor tragic plays, choruses, and public feasts\u2014huge crowd appeal, risky if grain is low.",
      historicalNote: "Civic festivals united the demos, but lavish spending without grain security emptied the treasury.",
      isPopulist: true,
      factionBias: { merchants: 8, sailors: 18, farmers: 14 },
      onPass: { merchants: 8, sailors: 12, farmers: 10, sparta: 4 }
    },
    {
      id: "festival_panathenaea",
      title: "Panathenaic Games & Banquet",
      category: "festival",
      cost: 16,
      summary: "Celebrate Athena with athletic prizes and olive-oil amphorae for all citizens.",
      historicalNote: "Populist banquets won swift applause on the Pnyx, yet drained silver needed for grain and ships.",
      isPopulist: true,
      factionBias: { merchants: 10, sailors: 16, farmers: 16 },
      onPass: { merchants: 10, sailors: 12, farmers: 12, grain: -4 }
    },
    {
      id: "festival_theoric",
      title: "Theoric Theater Stipend",
      category: "festival",
      cost: 11,
      summary: "Distribute two-obol theater grants so poorer citizens can attend civic performances.",
      historicalNote: "Debates over spending surplus silver on theater funds vs. naval defense defined Athenian politics.",
      isPopulist: true,
      factionBias: { merchants: -4, sailors: 22, farmers: 10 },
      onPass: { sailors: 14, farmers: 8, fleet: -4 }
    },
    {
      id: "civic_metic_charter",
      title: "Metic Merchant Trade Charter",
      category: "civic",
      cost: 0,
      summary: "Lower harbor dues for resident foreigners (metics) without extending Assembly voting rights.",
      historicalNote: "In Athens, only adult male citizens voted at the Pnyx; metics paid taxes and drove commerce.",
      factionBias: { merchants: 22, sailors: 2, farmers: -10 },
      onPass: { treasury: 16, fleet: 6, merchants: 12, farmers: -6 }
    },
    {
      id: "civic_citizenship_roll",
      title: "Strict Citizenship Scrutiny",
      category: "civic",
      cost: 4,
      summary: "Affirm that only men with two Athenian-born parents may vote on the Pnyx.",
      historicalNote: "Historical Athenian democracy was direct for citizens, yet excluded women, metics, and enslaved people.",
      factionBias: { merchants: -12, sailors: 6, farmers: 20 },
      onPass: { treasury: 6, farmers: 12, sailors: 4, merchants: -10 }
    },
    {
      id: "civic_silver_mines",
      title: "Laurion Silver Lease",
      category: "civic",
      cost: 0,
      summary: "Auction fresh silver-mining leases at Laurion to replenish the state treasury.",
      historicalNote: "Laurion\u2019s silver veins funded both Athens\u2019 trireme navy and its marble civic monuments.",
      factionBias: { merchants: 14, sailors: 4, farmers: 2 },
      onPass: { treasury: 20, merchants: 6, farmers: -4, sparta: 4 }
    },
    {
      id: "civic_harbor_tariff",
      title: "Aegean Port Levy",
      category: "civic",
      cost: 0,
      summary: "Collect a 2% customs duty on luxury amphorae and wine entering Piraeus.",
      historicalNote: "Unlike Sparta\u2019s iron-bar isolation, Athens financed democracy through bustling maritime tariffs.",
      factionBias: { merchants: -14, sailors: 10, farmers: 10 },
      onPass: { treasury: 18, merchants: -8, sailors: 4, farmers: 4 }
    },
    {
      id: "sparta_long_walls",
      title: "Reinforce the Long Walls",
      category: "sparta",
      cost: 12,
      summary: "Strengthen the stone corridor linking Athens to Piraeus against Spartan land sieges.",
      historicalNote: "The Long Walls let Athens survive Spartan invasions as long as its fleet kept grain ships flowing.",
      factionBias: { merchants: 8, sailors: 12, farmers: -6 },
      onPass: { sparta: -15, fleet: 6, grain: 6, farmers: -4 }
    },
    {
      id: "sparta_diplomacy_envoy",
      title: "Envoy to the Spartan Gerousia",
      category: "sparta",
      cost: 6,
      summary: "Negotiate a seasonal olive-harvest truce with Sparta\u2019s council of 28 elders.",
      historicalNote: "While Athens voted openly in the Assembly, Spartan policy was controlled by two kings, Ephors, and the Gerousia.",
      factionBias: { merchants: 8, sailors: -12, farmers: 20 },
      onPass: { sparta: -14, grain: 8, farmers: 10, sailors: -8 }
    },
    {
      id: "naval_blockade_relief",
      title: "Trireme Convoy Escort",
      category: "naval",
      cost: 11,
      summary: "Send fast triremes to break Spartan-allied privateers and keep maritime trade open.",
      historicalNote: "Naval consensus kept Athens\u2019 commercial lifelines open when land roads were threatened.",
      isNavalExpedition: true,
      factionBias: { merchants: 18, sailors: 16, farmers: -6 },
      onPass: { fleet: 15, grain: 10, sparta: -10, merchants: 10, sailors: 8 },
      onFail: { fleet: -14, grain: -14, sparta: 14, merchants: -10 }
    }
  ];
  var ORATORY_TACTICS = [
    {
      id: "appeal_demos",
      label: "Appeal to the Demos",
      cost: 0,
      waterCost: 1,
      desc: "Rally citizens who favor this decree (+12% Yes).",
      apply: (policy) => {
        let best = "merchants";
        let maxB = -999;
        ["merchants", "sailors", "farmers"].forEach((f) => {
          if (policy.factionBias[f] > maxB) {
            maxB = policy.factionBias[f];
            best = f;
          }
        });
        return {
          yesBonus: 12,
          favoredFaction: best,
          feedback: `Your speech rallies the ${best} on the Pnyx (+12% Yes).`
        };
      }
    },
    {
      id: "civic_stipend",
      label: "Assembly Stipend",
      cost: 8,
      waterCost: 1,
      desc: "Pay 8 Drachmae to sway undecided citizens (+17% Yes).",
      apply: () => ({
        yesBonus: 17,
        feedback: "Assembly attendance stipends draw eager voters (+17% Yes)."
      })
    },
    {
      id: "solon_law",
      label: "Invoke Solon's Law",
      cost: 0,
      waterCost: 1,
      desc: "Appeal to constitutional balance (+10% Yes, -3 Spartan Threat).",
      apply: () => ({
        yesBonus: 10,
        spartaDelta: -3,
        feedback: "Citing Solon\u2019s balanced laws calms factional anger (+10% Yes)."
      })
    },
    {
      id: "contrast_sparta",
      label: "Challenge Sparta",
      cost: 0,
      waterCost: 1,
      desc: "Contrast Athenian liberty with Spartan oligarchy (+15% on Naval/Sparta, +8% else).",
      apply: (policy) => {
        const strong = policy.category === "naval" || policy.category === "sparta";
        return {
          yesBonus: strong ? 15 : 8,
          spartaDelta: -4,
          feedback: strong ? "Citizens roar in defense of Athenian liberty against Sparta (+15% Yes)!" : "Pride in open debate lifts the Assembly (+8% Yes)."
        };
      }
    }
  ];
  var POWER_VACUUM_EVENTS = [
    {
      title: "Power Vacuum After Ostracism!",
      description: "With a prominent leader exiled by pottery shards, an ambitious young demagogue demands emergency authority over the Pnyx agenda.",
      choices: [
        {
          label: "Share Council Oversight",
          desc: "Pay 10 Drachmae to form a rotating citizen committee (+6 all factions).",
          effects: { treasury: -10, merchants: 6, sailors: 6, farmers: 6 },
          resultText: "Rotating citizen committees steady the Assembly and curb demagoguery."
        },
        {
          label: "Let Rival Factions Compete",
          desc: "Save silver, but fierce debate slows defenses (+8 Spartan Threat, +6 Treasury).",
          effects: { treasury: 6, sparta: 8, sailors: -5, farmers: -5 },
          resultText: "Factional rivalry fills the void; Spartan scouts note Athens\u2019 distraction."
        }
      ]
    },
    {
      title: "Unexpected Leadership Demand",
      description: "Following the ostracism, the vacated faction demands immediate grain guarantees before cooperating with rival blocs.",
      choices: [
        {
          label: "Release Emergency Grain",
          desc: "Distribute 10 Grain from reserves to restore civic trust (+8 all factions).",
          effects: { grain: -10, merchants: 8, sailors: 8, farmers: 8 },
          resultText: "Generous grain rations heal the Assembly rift after the banishment."
        },
        {
          label: "Stand Firm on Procedure",
          desc: "Preserve grain, but rivals press harder (+6 Fleet, -8 Farmers, -6 Sailors).",
          effects: { fleet: 6, farmers: -8, sailors: -6 },
          resultText: "Strict adherence to Assembly rules holds the granary, though tempers simmer."
        }
      ]
    }
  ];
  var ATHENS_VS_SPARTA_NOTES = [
    "Direct Democracy: Adult male citizens debated and voted directly on the Pnyx\u2014no elected representatives stood between them and law.",
    "Spartan Oligarchy: Sparta vested power in two hereditary kings, five Ephors, and a 28-elder Gerousia chosen for life.",
    "Citizenship Limits: Athenian democracy was revolutionary yet limited\u2014women, resident metics, and enslaved people could not vote.",
    "Ostracism Safeguard: Athenians scratched names on pottery shards (ostraka) to exile any leader suspected of aiming for tyranny.",
    "Sea Power vs. Land Power: Athens relied on trireme fleets and Black Sea grain; Sparta relied on land hoplites and helot agriculture."
  ];

  // src/systems/simulation.ts
  var SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  var MAX_SEASONS = 12;
  var MAX_WATER = 3;
  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, Math.round(v)));
  }
  function createInitialFactions() {
    return {
      merchants: {
        id: "merchants",
        name: "Merchants",
        leaderName: "Milon of the Docks",
        roleDesc: "Piraeus traders & metic commerce allies",
        colorHex: "#E4B45C",
        colorInt: 14988380,
        avatarPath: "assets/sprites/leader_merchant.png",
        support: 56,
        exiledSeasons: 0
      },
      sailors: {
        id: "sailors",
        name: "Sailors",
        leaderName: "Ariston the Oarsman",
        roleDesc: "Citizen trireme rowers (thetes)",
        colorHex: "#2E6F9E",
        colorInt: 3043230,
        avatarPath: "assets/sprites/leader_sailor.png",
        support: 58,
        exiledSeasons: 0
      },
      farmers: {
        id: "farmers",
        name: "Farmers",
        leaderName: "Damon of the Groves",
        roleDesc: "Attic landholders & olive growers",
        colorHex: "#C85A32",
        colorInt: 13130290,
        avatarPath: "assets/sprites/leader_farmer.png",
        support: 55,
        exiledSeasons: 0
      }
    };
  }
  var AssemblySim = class extends eventemitter3_default {
    screen = "title";
    phase = "agenda";
    seasonIndex = 1;
    treasury = 60;
    grain = 65;
    fleet = 60;
    sparta = 20;
    policySurcharge = 0;
    surchargeSeasons = 0;
    waterMeasures = MAX_WATER;
    tacticBonus = 0;
    passedBills = 0;
    ostracismsCount = 0;
    victory = false;
    endReason = "";
    factions = createInitialFactions();
    currentAgenda = [];
    selectedPolicy = null;
    usedTactics = [];
    pendingVacuum = null;
    vacuumQueued = false;
    lastResult = null;
    usedPolicyIds = /* @__PURE__ */ new Set();
    rngSeed = 1337;
    constructor() {
      super();
      this.dealAgenda();
    }
    rand() {
      this.rngSeed = this.rngSeed * 1664525 + 1013904223 >>> 0;
      return this.rngSeed / 4294967296;
    }
    startNewTerm(seed = Date.now() & 65535) {
      this.rngSeed = seed || 1337;
      this.screen = "playing";
      this.phase = "agenda";
      this.seasonIndex = 1;
      this.treasury = 60;
      this.grain = 65;
      this.fleet = 60;
      this.sparta = 20;
      this.policySurcharge = 0;
      this.surchargeSeasons = 0;
      this.waterMeasures = MAX_WATER;
      this.tacticBonus = 0;
      this.passedBills = 0;
      this.ostracismsCount = 0;
      this.victory = false;
      this.endReason = "";
      this.factions = createInitialFactions();
      this.selectedPolicy = null;
      this.usedTactics = [];
      this.pendingVacuum = null;
      this.vacuumQueued = false;
      this.lastResult = null;
      this.usedPolicyIds.clear();
      this.dealAgenda();
      this.emitState();
    }
    getEffectivePolicyCost(policy) {
      if (policy.cost <= 0) return 0;
      return policy.cost + this.policySurcharge;
    }
    computeProjectedYesPct(policy) {
      if (!policy) return 50;
      const fList = ["merchants", "sailors", "farmers"];
      let weighted = 0;
      let totalWeight = 0;
      for (const id of fList) {
        const f = this.factions[id];
        const weight = f.exiledSeasons > 0 ? 0.65 : 1;
        const factionVote = f.support + policy.factionBias[id];
        weighted += factionVote * weight;
        totalWeight += weight;
      }
      let pct = weighted / totalWeight + this.tacticBonus;
      if (this.grain < 35 && policy.category !== "grain") {
        pct -= 8;
      }
      const effCost = this.getEffectivePolicyCost(policy);
      if (effCost > this.treasury) {
        pct -= 22;
      } else if (effCost > 0 && this.treasury < 25) {
        pct -= 8;
      }
      return clamp(pct, 8, 95);
    }
    dealAgenda() {
      const pickFrom = (predicate, exclude) => {
        let candidates = POLICY_POOL.filter(
          (p) => predicate(p) && !exclude.has(p.id) && !this.usedPolicyIds.has(p.id)
        );
        if (candidates.length === 0) {
          candidates = POLICY_POOL.filter((p) => predicate(p) && !exclude.has(p.id));
        }
        const idx = Math.floor(this.rand() * candidates.length);
        return candidates[idx] ?? POLICY_POOL[0];
      };
      const chosenIds = /* @__PURE__ */ new Set();
      const card1 = pickFrom((p) => p.category === "naval" || p.category === "sparta", chosenIds);
      chosenIds.add(card1.id);
      const card2 = pickFrom((p) => p.category === "grain" || p.category === "civic", chosenIds);
      chosenIds.add(card2.id);
      const card3 = pickFrom(
        (p) => p.category === "festival" || p.category === "civic" || p.category === "naval",
        chosenIds
      );
      chosenIds.add(card3.id);
      this.currentAgenda = [card1, card2, card3];
    }
    selectPolicy(index) {
      if (this.screen !== "playing" || this.phase !== "agenda") return false;
      const card = this.currentAgenda[index];
      if (!card) return false;
      this.selectedPolicy = card;
      this.phase = "deliberation";
      this.waterMeasures = MAX_WATER;
      this.tacticBonus = 0;
      this.usedTactics = [];
      this.emitState();
      return true;
    }
    backToAgenda() {
      if (this.screen !== "playing" || this.phase !== "deliberation") return;
      if (this.usedTactics.length > 0) return;
      this.selectedPolicy = null;
      this.phase = "agenda";
      this.emitState();
    }
    useTactic(tacticId) {
      if (this.screen !== "playing" || this.phase !== "deliberation" || !this.selectedPolicy) {
        return false;
      }
      const tactic = ORATORY_TACTICS.find((t) => t.id === tacticId);
      if (!tactic) return false;
      if (this.usedTactics.includes(tactic.id)) return false;
      if (this.waterMeasures < tactic.waterCost) return false;
      if (tactic.cost > 0 && this.treasury < tactic.cost) return false;
      this.waterMeasures -= tactic.waterCost;
      if (tactic.cost > 0) {
        this.treasury = clamp(this.treasury - tactic.cost, 0, 100);
        this.emit("coinSpent");
      }
      const res = tactic.apply(this.selectedPolicy);
      this.tacticBonus += res.yesBonus;
      if (res.spartaDelta) {
        this.sparta = clamp(this.sparta + res.spartaDelta, 0, 100);
      }
      if (res.favoredFaction) {
        this.factions[res.favoredFaction].support = clamp(
          this.factions[res.favoredFaction].support + 3,
          0,
          100
        );
      }
      this.usedTactics.push(tactic.id);
      const yesPct = this.computeProjectedYesPct(this.selectedPolicy);
      this.emit("tacticUsed", { tacticId: tactic.id, feedback: res.feedback, yesPct });
      this.emitState();
      return true;
    }
    callVote() {
      if (this.screen !== "playing" || this.phase !== "deliberation" || !this.selectedPolicy) {
        return false;
      }
      const policy = this.selectedPolicy;
      const yesPct = this.computeProjectedYesPct(policy);
      const swing = Math.round((this.rand() - 0.5) * 6);
      const finalYes = clamp(yesPct + swing, 5, 96);
      const passed = finalYes >= 50;
      let isNavalFail = false;
      let isPopulistCrisis = false;
      let headline = "";
      let details = "";
      this.usedPolicyIds.add(policy.id);
      if (this.usedPolicyIds.size > 11) {
        this.usedPolicyIds.clear();
      }
      if (passed) {
        this.passedBills++;
        const effCost = this.getEffectivePolicyCost(policy);
        this.treasury = clamp(this.treasury - effCost, 0, 100);
        this.applyEffects(policy.onPass);
        headline = `Decree Passed (${finalYes}% YES): ${policy.title}`;
        details = effCost > 0 ? `Spent ${effCost} Drachmae. ` : "No Treasury outlay. ";
        if (policy.isPopulist && this.grain < 40) {
          isPopulistCrisis = true;
          this.treasury = clamp(this.treasury - 18, 0, 100);
          details += "CRISIS: Populist festival spending during low Grain Security triggered emergency food bailouts (-18 extra Drachmae)!";
        } else {
          details += policy.summary;
        }
      } else {
        headline = `Decree Rejected (${finalYes}% YES): ${policy.title}`;
        if (policy.isNavalExpedition) {
          isNavalFail = true;
          this.applyEffects(
            policy.onFail ?? { fleet: -14, grain: -14, sparta: 15, merchants: -8, sailors: -8 }
          );
          details = "SPARTAN ADVANCE: With the naval expedition voted down, maritime trade is blocked and Sparta seizes key land grain routes (-14 Fleet, -14 Grain, +15 Spartan Threat)!";
          this.emit("spartanAlert");
        } else {
          this.sparta = clamp(this.sparta + 4, 0, 100);
          details = "The Assembly declined the proposal; rival blocs murmur while Sparta watches Athens debate (+4 Spartan Threat).";
        }
      }
      const portTax = Math.round(this.fleet * 0.12);
      this.treasury = clamp(this.treasury + portTax, 0, 100);
      this.grain = clamp(this.grain - 6, 0, 100);
      if (this.fleet < 40) {
        this.sparta = clamp(this.sparta + 5, 0, 100);
      }
      this.lastResult = {
        badgeText: passed ? "Passed by the Demos" : "Voted Down",
        badgeType: passed ? "pass" : "fail",
        headline,
        details,
        civicNote: policy.historicalNote,
        yesPct: finalYes
      };
      this.phase = "result";
      this.emit("voteResolved", { passed, yesPct: finalYes, isNavalFail, isPopulistCrisis });
      this.checkEndConditions();
      this.emitState();
      return true;
    }
    resolveOstracism(target) {
      if (this.screen !== "playing" || this.phase !== "ostracism") return false;
      let banished = null;
      if (target !== "defend") {
        banished = target;
      } else {
        this.treasury = clamp(this.treasury - 6, 0, 100);
        this.emit("coinSpent");
      }
      if (banished) {
        this.ostracismsCount++;
        const f = this.factions[banished];
        f.exiledSeasons = 2;
        f.support = clamp(f.support - 14, 10, 100);
        ["merchants", "sailors", "farmers"].forEach((id) => {
          if (id !== banished) {
            this.factions[id].support = clamp(this.factions[id].support + 10, 0, 100);
          }
        });
        this.policySurcharge = 6;
        this.surchargeSeasons = 2;
        this.vacuumQueued = true;
        this.lastResult = {
          badgeText: "Ostracism Enacted",
          badgeType: "ostracism",
          headline: `${f.leaderName} (${f.name}) Banished for 10 Years!`,
          details: "Rival factions gain +10 influence, policy costs rise by +6 Drachmae for 2 seasons, and a power vacuum looms next season.",
          civicNote: "Athenian Ostracism exiled overly dominant leaders by pottery shard (ostrakon) vote\u2014protecting democracy, yet risking sudden instability."
        };
      } else {
        ["merchants", "sailors", "farmers"].forEach((id) => {
          this.factions[id].support = clamp(this.factions[id].support + 4, 0, 100);
        });
        this.lastResult = {
          badgeText: "Ostracism Averted",
          badgeType: "pass",
          headline: "No Citizen Banished This Year",
          details: "Your 6 Drachmae civic conciliation pacified the Assembly. All factions gain +4 support and policy costs remain steady.",
          civicNote: "Unlike Sparta\u2019s secretive Ephors, Athens required 6,000 citizen ostraka shards before banishing any statesman."
        };
      }
      this.phase = "result";
      this.emit("ostracismResolved", { banished });
      this.checkEndConditions();
      this.emitState();
      return true;
    }
    resolveWageDemand(payExtra) {
      if (this.screen !== "playing" || this.phase !== "wage_demand") return false;
      if (payExtra) {
        this.treasury = clamp(this.treasury - 8, 0, 100);
        this.factions.sailors.support = clamp(this.factions.sailors.support + 6, 0, 100);
        this.emit("coinSpent");
        this.lastResult = {
          badgeText: "Wages Granted",
          badgeType: "pass",
          headline: "Sailor Oarsmen Paid Higher Rations (-8 Drachmae)",
          details: "The trireme crews stay at their oars despite the grain shortage (+6 Sailors).",
          civicNote: "Poorer Athenian citizens (thetes) rowed the fleet; during grain shortages their leverage at the Pnyx surged."
        };
      } else {
        this.fleet = clamp(this.fleet - 14, 0, 100);
        this.factions.sailors.support = clamp(this.factions.sailors.support - 12, 0, 100);
        this.sparta = clamp(this.sparta + 6, 0, 100);
        this.emit("spartanAlert");
        this.lastResult = {
          badgeText: "Fleet Unrest",
          badgeType: "fail",
          headline: "Sailors Strike Over Grain Shortage!",
          details: "Refusing higher wages leaves triremes undermanned (-14 Fleet, -12 Sailors, +6 Spartan Threat).",
          civicNote: "Without loyal citizen rowers, Athens\u2019 naval edge over Sparta quickly erodes."
        };
      }
      this.phase = "agenda";
      this.checkEndConditions();
      this.emitState();
      return true;
    }
    resolvePowerVacuum(choiceIndex) {
      if (this.screen !== "playing" || this.phase !== "power_vacuum" || !this.pendingVacuum) {
        return false;
      }
      const choice = this.pendingVacuum.choices[choiceIndex];
      this.applyEffects(choice.effects);
      this.lastResult = {
        badgeText: "Power Vacuum Answered",
        badgeType: "ostracism",
        headline: this.pendingVacuum.title,
        details: choice.resultText,
        civicNote: "Banishing a faction leader cleared one threat, but direct democracy constantly had to manage ambitious newcomers."
      };
      this.pendingVacuum = null;
      this.phase = "agenda";
      this.checkEndConditions();
      this.emitState();
      return true;
    }
    nextTurn() {
      if (this.screen !== "playing" || this.phase !== "result") return false;
      if (this.seasonIndex >= MAX_SEASONS) {
        this.finishGame(
          true,
          "Three full years complete! Athens\u2019 Direct Democracy endured through open debate, civic balance, and maritime vigilance."
        );
        this.emitState();
        return true;
      }
      this.seasonIndex++;
      this.selectedPolicy = null;
      this.usedTactics = [];
      this.tacticBonus = 0;
      this.waterMeasures = MAX_WATER;
      ["merchants", "sailors", "farmers"].forEach((id) => {
        if (this.factions[id].exiledSeasons > 0) {
          this.factions[id].exiledSeasons--;
        }
      });
      if (this.surchargeSeasons > 0) {
        this.surchargeSeasons--;
        if (this.surchargeSeasons === 0) {
          this.policySurcharge = 0;
        }
      }
      if (this.seasonIndex % 4 === 0) {
        this.phase = "ostracism";
        this.emitState();
        return true;
      }
      this.dealAgenda();
      if (this.vacuumQueued) {
        this.vacuumQueued = false;
        const idx = Math.floor(this.rand() * POWER_VACUUM_EVENTS.length);
        this.pendingVacuum = POWER_VACUUM_EVENTS[idx] ?? POWER_VACUUM_EVENTS[0];
        this.phase = "power_vacuum";
        this.emitState();
        return true;
      }
      if (this.grain < 35) {
        this.phase = "wage_demand";
        this.emitState();
        return true;
      }
      this.phase = "agenda";
      this.emitState();
      return true;
    }
    applyEffects(e) {
      if (e.treasury) this.treasury = clamp(this.treasury + e.treasury, 0, 100);
      if (e.grain) this.grain = clamp(this.grain + e.grain, 0, 100);
      if (e.fleet) this.fleet = clamp(this.fleet + e.fleet, 0, 100);
      if (e.sparta) this.sparta = clamp(this.sparta + e.sparta, 0, 100);
      if (e.merchants) {
        this.factions.merchants.support = clamp(this.factions.merchants.support + e.merchants, 0, 100);
      }
      if (e.sailors) {
        this.factions.sailors.support = clamp(this.factions.sailors.support + e.sailors, 0, 100);
      }
      if (e.farmers) {
        this.factions.farmers.support = clamp(this.factions.farmers.support + e.farmers, 0, 100);
      }
    }
    checkEndConditions() {
      if (this.treasury <= 0) {
        this.finishGame(
          false,
          "Treasury Collapse! Without silver drachmae to pay rowers or import grain, the Athenian Assembly falls into crisis."
        );
      } else if (this.grain <= 0) {
        this.finishGame(
          false,
          "Famine in Attica! Empty granaries force Athens to sue for harsh terms from Sparta\u2019s oligarchy."
        );
      } else if (this.fleet <= 0) {
        this.finishGame(
          false,
          "Maritime Collapse! With the trireme fleet crippled, Sparta blocks Piraeus and chokes Athenian trade."
        );
      } else if (this.sparta >= 100) {
        this.finishGame(
          false,
          "Spartan Oligarchy Prevails! Spartan hoplites occupy Attica and replace the Pnyx Assembly with an oligarchic council."
        );
      }
    }
    finishGame(victory, reason) {
      this.screen = "gameover";
      this.victory = victory;
      this.endReason = reason;
    }
    computeScore() {
      const avgFaction = (this.factions.merchants.support + this.factions.sailors.support + this.factions.farmers.support) / 3;
      const base = this.seasonIndex * 45 + this.treasury * 3 + this.grain * 3 + this.fleet * 3 + (100 - this.sparta) * 2 + Math.round(avgFaction * 2) + this.passedBills * 25;
      return Math.max(0, Math.round(this.victory ? base + 300 : base));
    }
    getActiveAlerts() {
      const alerts = [];
      if (this.grain < 35) {
        alerts.push({
          text: "Grain Shortage (<35): Sailors demand +8 Drachmae wages; populist festivals will drain the Treasury!",
          crisis: true
        });
      }
      if (this.policySurcharge > 0) {
        alerts.push({
          text: `Post-Ostracism Disruption: Policy costs +${this.policySurcharge} Drachmae (${this.surchargeSeasons} seasons left).`,
          crisis: true
        });
      }
      if (this.sparta >= 70) {
        alerts.push({
          text: "Spartan Threat High: Pass naval or diplomatic decrees before Sparta overwhelms Attica!",
          crisis: true
        });
      }
      if (alerts.length === 0) {
        const note = ATHENS_VS_SPARTA_NOTES[(this.seasonIndex - 1) % ATHENS_VS_SPARTA_NOTES.length];
        alerts.push({ text: note, crisis: false });
      }
      return alerts;
    }
    getSnapshot() {
      const year = Math.floor((this.seasonIndex - 1) / 4) + 1;
      const seasonName = SEASONS[(this.seasonIndex - 1) % 4];
      const lives = (this.treasury > 0 ? 1 : 0) + (this.grain > 0 ? 1 : 0) + (this.fleet > 0 ? 1 : 0) + (this.sparta < 100 ? 1 : 0);
      return {
        screen: this.screen,
        phase: this.phase,
        seasonIndex: this.seasonIndex,
        maxSeasons: MAX_SEASONS,
        year,
        seasonName,
        treasury: this.treasury,
        grain: this.grain,
        fleet: this.fleet,
        sparta: this.sparta,
        score: this.computeScore(),
        lives,
        policySurcharge: this.policySurcharge,
        surchargeSeasons: this.surchargeSeasons,
        waterMeasures: this.waterMeasures,
        maxWaterMeasures: MAX_WATER,
        projectedYesPct: this.computeProjectedYesPct(this.selectedPolicy),
        passedBills: this.passedBills,
        ostracismsCount: this.ostracismsCount,
        victory: this.victory,
        endReason: this.endReason,
        factions: {
          merchants: { ...this.factions.merchants },
          sailors: { ...this.factions.sailors },
          farmers: { ...this.factions.farmers }
        },
        currentAgenda: [...this.currentAgenda],
        selectedPolicy: this.selectedPolicy,
        usedTactics: [...this.usedTactics],
        pendingVacuum: this.pendingVacuum,
        lastResult: this.lastResult,
        activeAlerts: this.getActiveAlerts(),
        player: { x: 240, y: 420 }
      };
    }
    emitState() {
      this.emit("stateChanged", this.getSnapshot());
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    constructor(sim, audio, onStartRequested) {
      this.sim = sim;
      this.audio = audio;
      this.onStartRequested = onStartRequested;
      this.btnStart.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.play("klepsydra", 0.8);
        this.onStartRequested();
      });
      this.btnMute.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      this.btnHelp.addEventListener("click", () => {
        this.audio.play("click", 0.6);
        this.helpOverlay.classList.remove("hidden");
      });
      this.btnCloseHelp.addEventListener("click", () => {
        this.audio.play("click", 0.6);
        this.helpOverlay.classList.add("hidden");
      });
      this.sim.on("tacticUsed", ({ feedback }) => {
        this.tacticToast = feedback;
      });
    }
    sim;
    audio;
    topHud = document.getElementById("top-hud");
    midRow = document.getElementById("mid-row");
    bottomDock = document.getElementById("bottom-dock");
    dockContent = document.getElementById("dock-content");
    alertStack = document.getElementById("alert-stack");
    factionPanel = document.getElementById("faction-panel");
    titleOverlay = document.getElementById("title-overlay");
    helpOverlay = document.getElementById("help-overlay");
    gameoverOverlay = document.getElementById("gameover-overlay");
    gameoverBody = document.getElementById("gameover-body");
    bestScoreBadge = document.getElementById("best-score-badge");
    btnStart = document.getElementById("btn-start");
    btnMute = document.getElementById("btn-mute");
    btnHelp = document.getElementById("btn-help");
    btnCloseHelp = document.getElementById("btn-close-help");
    seasonTitle = document.getElementById("season-title");
    seasonSub = document.getElementById("season-sub");
    onStartRequested;
    tacticToast = "";
    setBestScore(record) {
      this.bestScoreBadge.textContent = record.bestScore > 0 ? `Best Legacy Score: ${record.bestScore} (${record.termsCompleted} terms)` : "Best Legacy Score: \u2014";
    }
    render(state) {
      this.btnMute.textContent = this.audio.isMuted() ? "\u{1F507}" : "\u{1F50A}";
      if (state.screen === "title") {
        this.titleOverlay.classList.remove("hidden");
        this.gameoverOverlay.classList.add("hidden");
        this.topHud.classList.add("hidden");
        this.midRow.classList.add("hidden");
        this.bottomDock.classList.add("hidden");
        return;
      }
      this.titleOverlay.classList.add("hidden");
      this.topHud.classList.remove("hidden");
      this.midRow.classList.remove("hidden");
      const seasonsUntilOstracism = 4 - state.seasonIndex % 4;
      const ostracismLabel = state.seasonIndex % 4 === 0 ? "Ostracism Session!" : `Ostracism in ${seasonsUntilOstracism}`;
      this.seasonTitle.textContent = `Year ${state.year} \xB7 ${state.seasonName}`;
      this.seasonSub.textContent = `Session ${state.seasonIndex} / ${state.maxSeasons} \xB7 ${ostracismLabel}`;
      this.updateMeter("treasury", state.treasury, state.treasury <= 20);
      this.updateMeter("grain", state.grain, state.grain < 35);
      this.updateMeter("fleet", state.fleet, state.fleet < 35);
      this.updateMeter("sparta", state.sparta, state.sparta >= 70);
      this.alertStack.innerHTML = "";
      for (const a of state.activeAlerts) {
        const div = document.createElement("div");
        div.className = `status-pill${a.crisis ? " crisis" : ""}`;
        div.textContent = a.text;
        this.alertStack.appendChild(div);
      }
      this.renderFactions(state);
      if (state.screen === "gameover") {
        this.bottomDock.classList.add("hidden");
        this.renderGameOver(state);
        return;
      }
      this.gameoverOverlay.classList.add("hidden");
      this.bottomDock.classList.remove("hidden");
      switch (state.phase) {
        case "agenda":
          this.tacticToast = "";
          this.renderAgendaDock(state);
          break;
        case "deliberation":
          this.renderDeliberationDock(state);
          break;
        case "ostracism":
          this.renderOstracismDock(state);
          break;
        case "wage_demand":
          this.renderWageDemandDock(state);
          break;
        case "power_vacuum":
          this.renderPowerVacuumDock(state);
          break;
        case "result":
          this.renderResultDock(state);
          break;
        default:
          break;
      }
    }
    updateMeter(key, value, danger) {
      const valEl = document.getElementById(`val-${key}`);
      const barEl = document.getElementById(`bar-${key}`);
      const boxEl = document.getElementById(`meter-${key}`);
      if (valEl) valEl.textContent = String(value);
      if (barEl) barEl.style.width = `${Math.max(0, Math.min(100, value))}%`;
      if (boxEl) boxEl.classList.toggle("danger", danger);
    }
    renderFactions(state) {
      this.factionPanel.innerHTML = "";
      const ids = ["merchants", "sailors", "farmers"];
      for (const id of ids) {
        const f = state.factions[id];
        const card = document.createElement("div");
        card.className = `faction-card${f.exiledSeasons > 0 ? " exiled" : ""}`;
        const statusTag = f.exiledSeasons > 0 ? `<span style="color:#9E2A2B;font-size:11px;">Exiled (${f.exiledSeasons})</span>` : `<span>${f.support}%</span>`;
        card.innerHTML = `
        <img class="faction-avatar" src="${f.avatarPath}" alt="${f.name}" />
        <div class="faction-info">
          <div class="faction-name">
            <span>${f.name}</span>
            ${statusTag}
          </div>
          <div class="faction-leader">${f.leaderName}</div>
          <div class="faction-bar-track">
            <div class="faction-bar-fill" style="width:${f.support}%; background:${f.colorHex};"></div>
          </div>
        </div>
      `;
        this.factionPanel.appendChild(card);
      }
    }
    renderAgendaDock(state) {
      const surchargeNote = state.policySurcharge > 0 ? ` (+${state.policySurcharge} Drachmae Ostracism surcharge active)` : "";
      this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title">Assembly Agenda \xB7 Choose a Proposal to Champion</div>
        <div class="dock-hint">Select 1 decree to debate before the citizens of Athens${surchargeNote}</div>
      </div>
      <div class="policy-grid" id="policy-grid"></div>
    `;
      const grid = document.getElementById("policy-grid");
      state.currentAgenda.forEach((p, idx) => {
        const effCost = this.sim.getEffectivePolicyCost(p);
        const projYes = this.sim.computeProjectedYesPct(p);
        const btn = document.createElement("button");
        btn.className = "policy-card";
        btn.dataset.policyIndex = String(idx);
        const warnText = p.isPopulist && state.grain < 40 ? `Est. ${projYes}% \xB7 \u26A0 Low Grain Risk` : p.isNavalExpedition ? `Est. ${projYes}% \xB7 \u2693 Fail = Blockade` : `Est. Vote: ${projYes}% YES`;
        btn.innerHTML = `
        <div class="policy-top">
          <span class="cat-tag ${p.category}">${p.category}</span>
          <span class="cost-tag">${effCost > 0 ? `${effCost} Drachmae` : "Revenue / Free"}</span>
        </div>
        <div class="policy-name">${p.title}</div>
        <div class="policy-desc">${p.summary}</div>
        <div class="policy-meta">
          <span>${warnText}</span>
          <span style="color:#8F3718;">Debate \u2192</span>
        </div>
      `;
        btn.addEventListener("click", () => {
          this.audio.play("click", 0.65);
          this.sim.selectPolicy(idx);
        });
        grid.appendChild(btn);
      });
    }
    renderDeliberationDock(state) {
      const p = state.selectedPolicy;
      if (!p) return;
      const effCost = this.sim.getEffectivePolicyCost(p);
      const pipsHtml = Array.from({ length: state.maxWaterMeasures }, (_, i) => {
        const full = i < state.waterMeasures;
        return `<div class="water-pip${full ? " full" : ""}"></div>`;
      }).join("");
      this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title">Debating: ${p.title} <span style="font-size:13px;color:#8F3718;">(${effCost > 0 ? `${effCost} Drachmae` : "No Cost"})</span></div>
        <div class="dock-hint">${this.tacticToast || "Spend Klepsydra water measures to sway the live Assembly before calling the vote."}</div>
      </div>
      <div class="delib-layout">
        <div class="klepsydra-box">
          <img class="klepsydra-img" src="assets/sprites/klepsydra.png" alt="Klepsydra Water-Clock" />
          <div class="klepsydra-info">
            <div style="font-size:13px;font-weight:700;">Klepsydra Clock</div>
            <div style="font-size:11.5px;color:#554334;">${state.waterMeasures} / ${state.maxWaterMeasures} measures left</div>
            <div class="water-pips">${pipsHtml}</div>
            ${state.usedTactics.length === 0 ? '<button id="btn-back-agenda" class="secondary-btn" style="min-height:32px;padding:3px 8px;font-size:12px;margin-top:4px;">\u2190 Change Decree</button>' : ""}
          </div>
        </div>

        <div class="tactics-grid" id="tactics-grid"></div>

        <div class="vote-action-box">
          <div>
            <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-bottom:4px;">
              <span>Projected Vote</span>
              <span style="color:${state.projectedYesPct >= 50 ? "#3E6B29" : "#9E2A2B"}">${state.projectedYesPct}% YES</span>
            </div>
            <div class="vote-bar-track">
              <div class="vote-bar-yes" style="width:${state.projectedYesPct}%"></div>
              <div class="vote-bar-mid"></div>
            </div>
          </div>
          <button id="btn-call-vote" class="primary-btn">Call the Vote</button>
        </div>
      </div>
    `;
      const backBtn = document.getElementById("btn-back-agenda");
      if (backBtn) {
        backBtn.addEventListener("click", () => {
          this.audio.play("click", 0.55);
          this.sim.backToAgenda();
        });
      }
      const tacticsGrid = document.getElementById("tactics-grid");
      for (const t of ORATORY_TACTICS) {
        const used = state.usedTactics.includes(t.id);
        const disabled = used || state.waterMeasures < t.waterCost || t.cost > 0 && state.treasury < t.cost;
        const btn = document.createElement("button");
        btn.className = "tactic-btn";
        btn.disabled = disabled;
        btn.innerHTML = `
        <div class="tactic-title">
          <span>${t.label}</span>
          <span style="color:#8F3718;">${t.cost > 0 ? `-${t.cost} Dr` : "1 Water"}</span>
        </div>
        <div class="tactic-sub">${used ? "Spoken this session" : t.desc}</div>
      `;
        btn.addEventListener("click", () => {
          this.audio.play("klepsydra", 0.72);
          this.sim.useTactic(t.id);
        });
        tacticsGrid.appendChild(btn);
      }
      const callVoteBtn = document.getElementById("btn-call-vote");
      callVoteBtn.addEventListener("click", () => {
        this.audio.play("pebble", 0.8);
        this.sim.callVote();
      });
    }
    renderOstracismDock(state) {
      this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title">Annual Ostracism Vote \xB7 Scratch a Name on Terracotta Shards</div>
        <div class="dock-hint">Banishing a leader boosts rivals (+10), raises policy costs (+6 for 2 seasons), and sparks a power vacuum.</div>
      </div>
      <div class="ostracism-grid" id="ostracism-grid"></div>
    `;
      const grid = document.getElementById("ostracism-grid");
      const ids = ["merchants", "sailors", "farmers"];
      for (const id of ids) {
        const f = state.factions[id];
        const btn = document.createElement("button");
        btn.className = "ostrakon-card";
        btn.innerHTML = `
        <img src="assets/sprites/ostrakon.png" alt="Ostrakon Shard" />
        <div style="font-size:14px;font-weight:700;">Banish ${f.leaderName}</div>
        <div style="font-size:12px;color:#554334;">${f.name} (${f.support}%)</div>
        <div style="font-size:11.5px;font-weight:700;color:#9E2A2B;">Cast Ostrakon \u2192</div>
      `;
        btn.addEventListener("click", () => {
          this.audio.play("ostrakon", 0.85);
          this.sim.resolveOstracism(id);
        });
        grid.appendChild(btn);
      }
      const defendBtn = document.createElement("button");
      defendBtn.className = "ostrakon-card";
      defendBtn.style.background = "#F3EAD7";
      defendBtn.innerHTML = `
      <img src="assets/sprites/klepsydra.png" alt="Defend Unity" />
      <div style="font-size:14px;font-weight:700;">Defend Civic Unity</div>
      <div style="font-size:12px;color:#554334;">Pay 6 Drachmae \xB7 No Exile</div>
      <div style="font-size:11.5px;font-weight:700;color:#4B7A34;">Calm Assembly \u2192</div>
    `;
      defendBtn.addEventListener("click", () => {
        this.audio.play("klepsydra", 0.75);
        this.sim.resolveOstracism("defend");
      });
      grid.appendChild(defendBtn);
    }
    renderWageDemandDock(state) {
      this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title" style="color:#9E2A2B;">Grain Shortage! Sailors Demand Higher Wages</div>
        <div class="dock-hint">With Grain at ${state.grain}, citizen trireme rowers demand extra silver to stay at their oars.</div>
      </div>
      <div class="result-row">
        <button id="btn-pay-sailors" class="primary-btn" style="flex:1;">Pay +8 Drachmae Hazard Wages (+6 Sailors)</button>
        <button id="btn-refuse-sailors" class="secondary-btn" style="flex:1;">Refuse Demand (-14 Fleet, -12 Sailors, +6 Sparta)</button>
      </div>
    `;
      document.getElementById("btn-pay-sailors").addEventListener("click", () => {
        this.audio.play("coin", 0.8);
        this.sim.resolveWageDemand(true);
      });
      document.getElementById("btn-refuse-sailors").addEventListener("click", () => {
        this.audio.play("spartan", 0.8);
        this.sim.resolveWageDemand(false);
      });
    }
    renderPowerVacuumDock(state) {
      const ev = state.pendingVacuum;
      if (!ev) return;
      this.dockContent.innerHTML = `
      <div class="dock-header">
        <div class="dock-title" style="color:#8F3718;">${ev.title}</div>
        <div class="dock-hint">${ev.description}</div>
      </div>
      <div class="result-row">
        <button id="btn-vac-0" class="primary-btn" style="flex:1;text-align:left;">
          <div>${ev.choices[0].label}</div>
          <div style="font-size:12px;font-weight:400;opacity:0.92;">${ev.choices[0].desc}</div>
        </button>
        <button id="btn-vac-1" class="secondary-btn" style="flex:1;text-align:left;">
          <div>${ev.choices[1].label}</div>
          <div style="font-size:12px;font-weight:400;">${ev.choices[1].desc}</div>
        </button>
      </div>
    `;
      document.getElementById("btn-vac-0").addEventListener("click", () => {
        this.audio.play("click", 0.75);
        this.sim.resolvePowerVacuum(0);
      });
      document.getElementById("btn-vac-1").addEventListener("click", () => {
        this.audio.play("click", 0.75);
        this.sim.resolvePowerVacuum(1);
      });
    }
    renderResultDock(state) {
      const r = state.lastResult;
      if (!r) return;
      const isFinal = state.seasonIndex >= state.maxSeasons;
      this.dockContent.innerHTML = `
      <div class="result-row">
        <div class="result-copy">
          <span class="result-badge ${r.badgeType}">${r.badgeText}</span>
          <div style="font-size:16px;font-weight:700;color:#1B1612;">${r.headline}</div>
          <div style="font-size:13px;color:#3D3024;margin-top:2px;">${r.details}</div>
          <div class="civic-note">${r.civicNote}</div>
        </div>
        <button id="btn-next-season" class="primary-btn" style="min-width:175px;">
          ${isFinal ? "View Civic Legacy \u2192" : "Next Season \u2192"}
        </button>
      </div>
    `;
      document.getElementById("btn-next-season").addEventListener("click", () => {
        this.audio.play("klepsydra", 0.7);
        this.sim.nextTurn();
      });
    }
    renderGameOver(state) {
      this.gameoverOverlay.classList.remove("hidden");
      const rank = !state.victory ? "Democracy Imperiled" : state.score >= 1450 ? "Periclean Statesman" : state.score >= 1200 ? "Pillar of the Pnyx" : "Steadfast Citizen-Orator";
      this.gameoverBody.innerHTML = `
      <div class="title-eyebrow">${state.victory ? "Term Complete \xB7 Athenian Legacy" : "Assembly Crisis \xB7 Term Ended"}</div>
      <h2 class="game-title" style="font-size:32px;">${rank}</h2>
      <p class="title-sub">${state.endReason}</p>
      <div class="summary-grid">
        <div class="summary-stat"><span>Legacy Score</span><strong>${state.score}</strong></div>
        <div class="summary-stat"><span>Seasons Led</span><strong>${state.seasonIndex} / ${state.maxSeasons}</strong></div>
        <div class="summary-stat"><span>Treasury / Grain</span><strong>${state.treasury} / ${state.grain}</strong></div>
        <div class="summary-stat"><span>Fleet / Sparta Threat</span><strong>${state.fleet} / ${state.sparta}</strong></div>
        <div class="summary-stat"><span>Decrees Passed</span><strong>${state.passedBills}</strong></div>
        <div class="summary-stat"><span>Ostracisms Enacted</span><strong>${state.ostracismsCount}</strong></div>
      </div>
      <div class="civic-note" style="font-size:13.5px;">
        <strong>Athens vs. Sparta Comparison:</strong> Where Sparta enforced stability through a rigid military oligarchy (two kings, Ephors, and a 28-elder Gerousia), Athens entrusted war, grain, and law to open citizen debate on the Pnyx\u2014demanding constant coalition-building, fiscal discipline, and vigilance against both famine and faction.
      </div>
      <div style="display:flex;justify-content:center;margin-top:4px;">
        <button id="btn-restart" class="primary-btn" style="min-width:220px;">Begin New Assembly Term</button>
      </div>
    `;
      document.getElementById("btn-restart").addEventListener("click", () => {
        this.audio.play("klepsydra", 0.8);
        this.sim.startNewTerm();
      });
    }
  };

  // src/main.ts
  var DEFAULT_RECORD = { bestScore: 0, termsCompleted: 0 };
  async function boot() {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    const audio = new AudioController();
    void audio.preload();
    const sim = new AssemblySim();
    let saveRecord = await loadState("orators_pnyx_record", DEFAULT_RECORD);
    if (!saveRecord || typeof saveRecord !== "object") {
      saveRecord = { ...DEFAULT_RECORD };
    }
    let activeScene = null;
    let paused = false;
    const hud = new HudController(sim, audio, () => {
      sim.startNewTerm();
    });
    hud.setBestScore(saveRecord);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#1B1612",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [AssemblyScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    game.events.on("assembly-scene-ready", (scene) => {
      activeScene = scene;
      scene.syncState(sim.getSnapshot());
    });
    sim.on("stateChanged", (snap) => {
      hud.render(snap);
      activeScene?.syncState(snap);
      if (snap.screen === "gameover") {
        const newBest = Math.max(saveRecord.bestScore, snap.score);
        const terms = saveRecord.termsCompleted + (snap.victory ? 1 : 0);
        if (newBest !== saveRecord.bestScore || terms !== saveRecord.termsCompleted) {
          saveRecord = { bestScore: newBest, termsCompleted: terms };
          hud.setBestScore(saveRecord);
          void saveState("orators_pnyx_record", saveRecord);
        }
      }
    });
    sim.on("tacticUsed", () => {
      activeScene?.triggerOratorGesture();
    });
    sim.on("voteResolved", ({ passed, isNavalFail, isPopulistCrisis }) => {
      activeScene?.triggerOratorGesture();
      activeScene?.launchVotePebbles(passed);
      if (isNavalFail) {
        audio.play("spartan", 0.85);
        activeScene?.triggerSpartanShake();
      } else if (isPopulistCrisis) {
        audio.play("murmur", 0.85);
        activeScene?.triggerSpartanShake();
      } else if (passed) {
        audio.play("cheer", 0.78);
      } else {
        audio.play("murmur", 0.75);
      }
    });
    sim.on("ostracismResolved", ({ banished }) => {
      activeScene?.launchOstrakaShards(Boolean(banished));
      if (banished) {
        audio.play("murmur", 0.82);
      } else {
        audio.play("cheer", 0.72);
      }
    });
    sim.on("spartanAlert", () => {
      activeScene?.triggerSpartanShake();
    });
    sim.on("coinSpent", () => {
      audio.play("coin", 0.65);
    });
    window.addEventListener("keydown", (e) => {
      const snap = sim.getSnapshot();
      if (snap.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        audio.unlockAndStartBgm();
        audio.play("klepsydra", 0.8);
        sim.startNewTerm();
      } else if (snap.screen === "playing" && snap.phase === "result" && e.key === "Enter") {
        e.preventDefault();
        audio.play("klepsydra", 0.7);
        sim.nextTurn();
      } else if (snap.screen === "playing" && snap.phase === "agenda") {
        if (e.key === "1" || e.key === "2" || e.key === "3") {
          audio.play("click", 0.65);
          sim.selectPolicy(Number(e.key) - 1);
        }
      }
    });
    hud.render(sim.getSnapshot());
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        if (paused) return;
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          activeScene?.stepSimulation(dt);
        }
      },
      pause() {
        paused = true;
        game.scene.pause("AssemblyScene");
      },
      resume() {
        paused = false;
        game.scene.resume("AssemblyScene");
      },
      startGame() {
        sim.startNewTerm();
      },
      selectPolicy(index) {
        sim.selectPolicy(index);
      },
      callVote() {
        sim.callVote();
      },
      nextTurn() {
        sim.nextTurn();
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLW9sUnp3aC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9zY2VuZXMvQXNzZW1ibHlTY2VuZS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL2F1ZGlvLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2RhdGEvcG9saWNpZXMudHMiLCAiLi4vc3JjL3N5c3RlbXMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkvSHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgcHJlZml4ID0gJ34nO1xuXG4vKipcbiAqIENvbnN0cnVjdG9yIHRvIGNyZWF0ZSBhIHN0b3JhZ2UgZm9yIG91ciBgRUVgIG9iamVjdHMuXG4gKiBBbiBgRXZlbnRzYCBpbnN0YW5jZSBpcyBhIHBsYWluIG9iamVjdCB3aG9zZSBwcm9wZXJ0aWVzIGFyZSBldmVudCBuYW1lcy5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEV2ZW50cygpIHt9XG5cbi8vXG4vLyBXZSB0cnkgdG8gbm90IGluaGVyaXQgZnJvbSBgT2JqZWN0LnByb3RvdHlwZWAuIEluIHNvbWUgZW5naW5lcyBjcmVhdGluZyBhblxuLy8gaW5zdGFuY2UgaW4gdGhpcyB3YXkgaXMgZmFzdGVyIHRoYW4gY2FsbGluZyBgT2JqZWN0LmNyZWF0ZShudWxsKWAgZGlyZWN0bHkuXG4vLyBJZiBgT2JqZWN0LmNyZWF0ZShudWxsKWAgaXMgbm90IHN1cHBvcnRlZCB3ZSBwcmVmaXggdGhlIGV2ZW50IG5hbWVzIHdpdGggYVxuLy8gY2hhcmFjdGVyIHRvIG1ha2Ugc3VyZSB0aGF0IHRoZSBidWlsdC1pbiBvYmplY3QgcHJvcGVydGllcyBhcmUgbm90XG4vLyBvdmVycmlkZGVuIG9yIHVzZWQgYXMgYW4gYXR0YWNrIHZlY3Rvci5cbi8vXG5pZiAoT2JqZWN0LmNyZWF0ZSkge1xuICBFdmVudHMucHJvdG90eXBlID0gT2JqZWN0LmNyZWF0ZShudWxsKTtcblxuICAvL1xuICAvLyBUaGlzIGhhY2sgaXMgbmVlZGVkIGJlY2F1c2UgdGhlIGBfX3Byb3RvX19gIHByb3BlcnR5IGlzIHN0aWxsIGluaGVyaXRlZCBpblxuICAvLyBzb21lIG9sZCBicm93c2VycyBsaWtlIEFuZHJvaWQgNCwgaVBob25lIDUuMSwgT3BlcmEgMTEgYW5kIFNhZmFyaSA1LlxuICAvL1xuICBpZiAoIW5ldyBFdmVudHMoKS5fX3Byb3RvX18pIHByZWZpeCA9IGZhbHNlO1xufVxuXG4vKipcbiAqIFJlcHJlc2VudGF0aW9uIG9mIGEgc2luZ2xlIGV2ZW50IGxpc3RlbmVyLlxuICpcbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IFtvbmNlPWZhbHNlXSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFRShmbiwgY29udGV4dCwgb25jZSkge1xuICB0aGlzLmZuID0gZm47XG4gIHRoaXMuY29udGV4dCA9IGNvbnRleHQ7XG4gIHRoaXMub25jZSA9IG9uY2UgfHwgZmFsc2U7XG59XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9XG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBhZGRMaXN0ZW5lcihlbWl0dGVyLCBldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgaWYgKHR5cGVvZiBmbiAhPT0gJ2Z1bmN0aW9uJykge1xuICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1RoZSBsaXN0ZW5lciBtdXN0IGJlIGEgZnVuY3Rpb24nKTtcbiAgfVxuXG4gIHZhciBsaXN0ZW5lciA9IG5ldyBFRShmbiwgY29udGV4dCB8fCBlbWl0dGVyLCBvbmNlKVxuICAgICwgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdKSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IGxpc3RlbmVyLCBlbWl0dGVyLl9ldmVudHNDb3VudCsrO1xuICBlbHNlIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0uZm4pIGVtaXR0ZXIuX2V2ZW50c1tldnRdLnB1c2gobGlzdGVuZXIpO1xuICBlbHNlIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gW2VtaXR0ZXIuX2V2ZW50c1tldnRdLCBsaXN0ZW5lcl07XG5cbiAgcmV0dXJuIGVtaXR0ZXI7XG59XG5cbi8qKlxuICogQ2xlYXIgZXZlbnQgYnkgbmFtZS5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2dCBUaGUgRXZlbnQgbmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGNsZWFyRXZlbnQoZW1pdHRlciwgZXZ0KSB7XG4gIGlmICgtLWVtaXR0ZXIuX2V2ZW50c0NvdW50ID09PSAwKSBlbWl0dGVyLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIGVsc2UgZGVsZXRlIGVtaXR0ZXIuX2V2ZW50c1tldnRdO1xufVxuXG4vKipcbiAqIE1pbmltYWwgYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlIHRoYXQgaXMgbW9sZGVkIGFnYWluc3QgdGhlIE5vZGUuanNcbiAqIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZS5cbiAqXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gRXZlbnRFbWl0dGVyKCkge1xuICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbn1cblxuLyoqXG4gKiBSZXR1cm4gYW4gYXJyYXkgbGlzdGluZyB0aGUgZXZlbnRzIGZvciB3aGljaCB0aGUgZW1pdHRlciBoYXMgcmVnaXN0ZXJlZFxuICogbGlzdGVuZXJzLlxuICpcbiAqIEByZXR1cm5zIHtBcnJheX1cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5ldmVudE5hbWVzID0gZnVuY3Rpb24gZXZlbnROYW1lcygpIHtcbiAgdmFyIG5hbWVzID0gW11cbiAgICAsIGV2ZW50c1xuICAgICwgbmFtZTtcblxuICBpZiAodGhpcy5fZXZlbnRzQ291bnQgPT09IDApIHJldHVybiBuYW1lcztcblxuICBmb3IgKG5hbWUgaW4gKGV2ZW50cyA9IHRoaXMuX2V2ZW50cykpIHtcbiAgICBpZiAoaGFzLmNhbGwoZXZlbnRzLCBuYW1lKSkgbmFtZXMucHVzaChwcmVmaXggPyBuYW1lLnNsaWNlKDEpIDogbmFtZSk7XG4gIH1cblxuICBpZiAoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scykge1xuICAgIHJldHVybiBuYW1lcy5jb25jYXQoT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhldmVudHMpKTtcbiAgfVxuXG4gIHJldHVybiBuYW1lcztcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7QXJyYXl9IFRoZSByZWdpc3RlcmVkIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lcnMgPSBmdW5jdGlvbiBsaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGhhbmRsZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFoYW5kbGVycykgcmV0dXJuIFtdO1xuICBpZiAoaGFuZGxlcnMuZm4pIHJldHVybiBbaGFuZGxlcnMuZm5dO1xuXG4gIGZvciAodmFyIGkgPSAwLCBsID0gaGFuZGxlcnMubGVuZ3RoLCBlZSA9IG5ldyBBcnJheShsKTsgaSA8IGw7IGkrKykge1xuICAgIGVlW2ldID0gaGFuZGxlcnNbaV0uZm47XG4gIH1cblxuICByZXR1cm4gZWU7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbnVtYmVyIG9mIGxpc3RlbmVycyBsaXN0ZW5pbmcgdG8gYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7TnVtYmVyfSBUaGUgbnVtYmVyIG9mIGxpc3RlbmVycy5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5saXN0ZW5lckNvdW50ID0gZnVuY3Rpb24gbGlzdGVuZXJDb3VudChldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKCFsaXN0ZW5lcnMpIHJldHVybiAwO1xuICBpZiAobGlzdGVuZXJzLmZuKSByZXR1cm4gMTtcbiAgcmV0dXJuIGxpc3RlbmVycy5sZW5ndGg7XG59O1xuXG4vKipcbiAqIENhbGxzIGVhY2ggb2YgdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIGV2ZW50IGhhZCBsaXN0ZW5lcnMsIGVsc2UgYGZhbHNlYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5lbWl0ID0gZnVuY3Rpb24gZW1pdChldmVudCwgYTEsIGEyLCBhMywgYTQsIGE1KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiBmYWxzZTtcblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF1cbiAgICAsIGxlbiA9IGFyZ3VtZW50cy5sZW5ndGhcbiAgICAsIGFyZ3NcbiAgICAsIGk7XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChsaXN0ZW5lcnMub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgc3dpdGNoIChsZW4pIHtcbiAgICAgIGNhc2UgMTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgMjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSksIHRydWU7XG4gICAgICBjYXNlIDM6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNDogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzKSwgdHJ1ZTtcbiAgICAgIGNhc2UgNTogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCksIHRydWU7XG4gICAgICBjYXNlIDY6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQsIGE1KSwgdHJ1ZTtcbiAgICB9XG5cbiAgICBmb3IgKGkgPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGkgPCBsZW47IGkrKykge1xuICAgICAgYXJnc1tpIC0gMV0gPSBhcmd1bWVudHNbaV07XG4gICAgfVxuXG4gICAgbGlzdGVuZXJzLmZuLmFwcGx5KGxpc3RlbmVycy5jb250ZXh0LCBhcmdzKTtcbiAgfSBlbHNlIHtcbiAgICB2YXIgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aFxuICAgICAgLCBqO1xuXG4gICAgZm9yIChpID0gMDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAobGlzdGVuZXJzW2ldLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVyc1tpXS5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgICAgc3dpdGNoIChsZW4pIHtcbiAgICAgICAgY2FzZSAxOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCk7IGJyZWFrO1xuICAgICAgICBjYXNlIDI6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSk7IGJyZWFrO1xuICAgICAgICBjYXNlIDM6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIpOyBicmVhaztcbiAgICAgICAgY2FzZSA0OiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyLCBhMyk7IGJyZWFrO1xuICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgIGlmICghYXJncykgZm9yIChqID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBqIDwgbGVuOyBqKyspIHtcbiAgICAgICAgICAgIGFyZ3NbaiAtIDFdID0gYXJndW1lbnRzW2pdO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGxpc3RlbmVyc1tpXS5mbi5hcHBseShsaXN0ZW5lcnNbaV0uY29udGV4dCwgYXJncyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcmV0dXJuIHRydWU7XG59O1xuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uID0gZnVuY3Rpb24gb24oZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIGZhbHNlKTtcbn07XG5cbi8qKlxuICogQWRkIGEgb25lLXRpbWUgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub25jZSA9IGZ1bmN0aW9uIG9uY2UoZXZlbnQsIGZuLCBjb250ZXh0KSB7XG4gIHJldHVybiBhZGRMaXN0ZW5lcih0aGlzLCBldmVudCwgZm4sIGNvbnRleHQsIHRydWUpO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgdGhlIGxpc3RlbmVycyBvZiBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBtYXRjaCB0aGlzIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IE9ubHkgcmVtb3ZlIHRoZSBsaXN0ZW5lcnMgdGhhdCBoYXZlIHRoaXMgY29udGV4dC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBPbmx5IHJlbW92ZSBvbmUtdGltZSBsaXN0ZW5lcnMuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXIgPSBmdW5jdGlvbiByZW1vdmVMaXN0ZW5lcihldmVudCwgZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIHRoaXM7XG4gIGlmICghZm4pIHtcbiAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgcmV0dXJuIHRoaXM7XG4gIH1cblxuICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRzW2V2dF07XG5cbiAgaWYgKGxpc3RlbmVycy5mbikge1xuICAgIGlmIChcbiAgICAgIGxpc3RlbmVycy5mbiA9PT0gZm4gJiZcbiAgICAgICghb25jZSB8fCBsaXN0ZW5lcnMub25jZSkgJiZcbiAgICAgICghY29udGV4dCB8fCBsaXN0ZW5lcnMuY29udGV4dCA9PT0gY29udGV4dClcbiAgICApIHtcbiAgICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgZm9yICh2YXIgaSA9IDAsIGV2ZW50cyA9IFtdLCBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChcbiAgICAgICAgbGlzdGVuZXJzW2ldLmZuICE9PSBmbiB8fFxuICAgICAgICAob25jZSAmJiAhbGlzdGVuZXJzW2ldLm9uY2UpIHx8XG4gICAgICAgIChjb250ZXh0ICYmIGxpc3RlbmVyc1tpXS5jb250ZXh0ICE9PSBjb250ZXh0KVxuICAgICAgKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKGxpc3RlbmVyc1tpXSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy9cbiAgICAvLyBSZXNldCB0aGUgYXJyYXksIG9yIHJlbW92ZSBpdCBjb21wbGV0ZWx5IGlmIHdlIGhhdmUgbm8gbW9yZSBsaXN0ZW5lcnMuXG4gICAgLy9cbiAgICBpZiAoZXZlbnRzLmxlbmd0aCkgdGhpcy5fZXZlbnRzW2V2dF0gPSBldmVudHMubGVuZ3RoID09PSAxID8gZXZlbnRzWzBdIDogZXZlbnRzO1xuICAgIGVsc2UgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vKipcbiAqIFJlbW92ZSBhbGwgbGlzdGVuZXJzLCBvciB0aG9zZSBvZiB0aGUgc3BlY2lmaWVkIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBbZXZlbnRdIFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUFsbExpc3RlbmVycyA9IGZ1bmN0aW9uIHJlbW92ZUFsbExpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0O1xuXG4gIGlmIChldmVudCkge1xuICAgIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG4gICAgaWYgKHRoaXMuX2V2ZW50c1tldnRdKSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH0gZWxzZSB7XG4gICAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICAgIHRoaXMuX2V2ZW50c0NvdW50ID0gMDtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLy9cbi8vIEFsaWFzIG1ldGhvZHMgbmFtZXMgYmVjYXVzZSBwZW9wbGUgcm9sbCBsaWtlIHRoYXQuXG4vL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vZmYgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyO1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5hZGRMaXN0ZW5lciA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUub247XG5cbi8vXG4vLyBFeHBvc2UgdGhlIHByZWZpeC5cbi8vXG5FdmVudEVtaXR0ZXIucHJlZml4ZWQgPSBwcmVmaXg7XG5cbi8vXG4vLyBBbGxvdyBgRXZlbnRFbWl0dGVyYCB0byBiZSBpbXBvcnRlZCBhcyBtb2R1bGUgbmFtZXNwYWNlLlxuLy9cbkV2ZW50RW1pdHRlci5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXI7XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5pZiAoJ3VuZGVmaW5lZCcgIT09IHR5cGVvZiBtb2R1bGUpIHtcbiAgbW9kdWxlLmV4cG9ydHMgPSBFdmVudEVtaXR0ZXI7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgbG9hZFN0YXRlLCBzYXZlU3RhdGUgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcbmltcG9ydCB7IEFzc2VtYmx5U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Bc3NlbWJseVNjZW5lJztcbmltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4vc3lzdGVtcy9hdWRpbyc7XG5pbXBvcnQgeyBBc3NlbWJseVNpbSB9IGZyb20gJy4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB7IFNhdmVSZWNvcmQgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL0h1ZENvbnRyb2xsZXInO1xuXG5jb25zdCBERUZBVUxUX1JFQ09SRDogU2F2ZVJlY29yZCA9IHsgYmVzdFNjb3JlOiAwLCB0ZXJtc0NvbXBsZXRlZDogMCB9O1xuXG5hc3luYyBmdW5jdGlvbiBib290KCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gIH1cblxuICBjb25zdCBhdWRpbyA9IG5ldyBBdWRpb0NvbnRyb2xsZXIoKTtcbiAgdm9pZCBhdWRpby5wcmVsb2FkKCk7XG5cbiAgY29uc3Qgc2ltID0gbmV3IEFzc2VtYmx5U2ltKCk7XG4gIGxldCBzYXZlUmVjb3JkID0gYXdhaXQgbG9hZFN0YXRlPFNhdmVSZWNvcmQ+KCdvcmF0b3JzX3BueXhfcmVjb3JkJywgREVGQVVMVF9SRUNPUkQpO1xuICBpZiAoIXNhdmVSZWNvcmQgfHwgdHlwZW9mIHNhdmVSZWNvcmQgIT09ICdvYmplY3QnKSB7XG4gICAgc2F2ZVJlY29yZCA9IHsgLi4uREVGQVVMVF9SRUNPUkQgfTtcbiAgfVxuXG4gIGxldCBhY3RpdmVTY2VuZTogQXNzZW1ibHlTY2VuZSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGF1c2VkID0gZmFsc2U7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBhdWRpbywgKCkgPT4ge1xuICAgIHNpbS5zdGFydE5ld1Rlcm0oKTtcbiAgfSk7XG4gIGh1ZC5zZXRCZXN0U2NvcmUoc2F2ZVJlY29yZCk7XG5cbiAgLy8gUGhhc2VyIDQgR2FtZSBDb25maWd1cmF0aW9uXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFCMTYxMicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW0Fzc2VtYmx5U2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgZ2FtZS5ldmVudHMub24oJ2Fzc2VtYmx5LXNjZW5lLXJlYWR5JywgKHNjZW5lOiBBc3NlbWJseVNjZW5lKSA9PiB7XG4gICAgYWN0aXZlU2NlbmUgPSBzY2VuZTtcbiAgICBzY2VuZS5zeW5jU3RhdGUoc2ltLmdldFNuYXBzaG90KCkpO1xuICB9KTtcblxuICAvLyBTeW5jIHNpbXVsYXRpb24gZXZlbnRzIC0+IFBoYXNlciBzY2VuZSArIEF1ZGlvICsgSFVEICsgUGVyc2lzdGVudCBTdG9yYWdlXG4gIHNpbS5vbignc3RhdGVDaGFuZ2VkJywgKHNuYXApID0+IHtcbiAgICBodWQucmVuZGVyKHNuYXApO1xuICAgIGFjdGl2ZVNjZW5lPy5zeW5jU3RhdGUoc25hcCk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIGNvbnN0IG5ld0Jlc3QgPSBNYXRoLm1heChzYXZlUmVjb3JkLmJlc3RTY29yZSwgc25hcC5zY29yZSk7XG4gICAgICBjb25zdCB0ZXJtcyA9IHNhdmVSZWNvcmQudGVybXNDb21wbGV0ZWQgKyAoc25hcC52aWN0b3J5ID8gMSA6IDApO1xuICAgICAgaWYgKG5ld0Jlc3QgIT09IHNhdmVSZWNvcmQuYmVzdFNjb3JlIHx8IHRlcm1zICE9PSBzYXZlUmVjb3JkLnRlcm1zQ29tcGxldGVkKSB7XG4gICAgICAgIHNhdmVSZWNvcmQgPSB7IGJlc3RTY29yZTogbmV3QmVzdCwgdGVybXNDb21wbGV0ZWQ6IHRlcm1zIH07XG4gICAgICAgIGh1ZC5zZXRCZXN0U2NvcmUoc2F2ZVJlY29yZCk7XG4gICAgICAgIHZvaWQgc2F2ZVN0YXRlKCdvcmF0b3JzX3BueXhfcmVjb3JkJywgc2F2ZVJlY29yZCk7XG4gICAgICB9XG4gICAgfVxuICB9KTtcblxuICBzaW0ub24oJ3RhY3RpY1VzZWQnLCAoKSA9PiB7XG4gICAgYWN0aXZlU2NlbmU/LnRyaWdnZXJPcmF0b3JHZXN0dXJlKCk7XG4gIH0pO1xuXG4gIHNpbS5vbigndm90ZVJlc29sdmVkJywgKHsgcGFzc2VkLCBpc05hdmFsRmFpbCwgaXNQb3B1bGlzdENyaXNpcyB9KSA9PiB7XG4gICAgYWN0aXZlU2NlbmU/LnRyaWdnZXJPcmF0b3JHZXN0dXJlKCk7XG4gICAgYWN0aXZlU2NlbmU/LmxhdW5jaFZvdGVQZWJibGVzKHBhc3NlZCk7XG4gICAgaWYgKGlzTmF2YWxGYWlsKSB7XG4gICAgICBhdWRpby5wbGF5KCdzcGFydGFuJywgMC44NSk7XG4gICAgICBhY3RpdmVTY2VuZT8udHJpZ2dlclNwYXJ0YW5TaGFrZSgpO1xuICAgIH0gZWxzZSBpZiAoaXNQb3B1bGlzdENyaXNpcykge1xuICAgICAgYXVkaW8ucGxheSgnbXVybXVyJywgMC44NSk7XG4gICAgICBhY3RpdmVTY2VuZT8udHJpZ2dlclNwYXJ0YW5TaGFrZSgpO1xuICAgIH0gZWxzZSBpZiAocGFzc2VkKSB7XG4gICAgICBhdWRpby5wbGF5KCdjaGVlcicsIDAuNzgpO1xuICAgIH0gZWxzZSB7XG4gICAgICBhdWRpby5wbGF5KCdtdXJtdXInLCAwLjc1KTtcbiAgICB9XG4gIH0pO1xuXG4gIHNpbS5vbignb3N0cmFjaXNtUmVzb2x2ZWQnLCAoeyBiYW5pc2hlZCB9KSA9PiB7XG4gICAgYWN0aXZlU2NlbmU/LmxhdW5jaE9zdHJha2FTaGFyZHMoQm9vbGVhbihiYW5pc2hlZCkpO1xuICAgIGlmIChiYW5pc2hlZCkge1xuICAgICAgYXVkaW8ucGxheSgnbXVybXVyJywgMC44Mik7XG4gICAgfSBlbHNlIHtcbiAgICAgIGF1ZGlvLnBsYXkoJ2NoZWVyJywgMC43Mik7XG4gICAgfVxuICB9KTtcblxuICBzaW0ub24oJ3NwYXJ0YW5BbGVydCcsICgpID0+IHtcbiAgICBhY3RpdmVTY2VuZT8udHJpZ2dlclNwYXJ0YW5TaGFrZSgpO1xuICB9KTtcblxuICBzaW0ub24oJ2NvaW5TcGVudCcsICgpID0+IHtcbiAgICBhdWRpby5wbGF5KCdjb2luJywgMC42NSk7XG4gIH0pO1xuXG4gIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBhY2Nlc3NpYmlsaXR5XG4gIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICBjb25zdCBzbmFwID0gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgaWYgKHNuYXAuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGF1ZGlvLnBsYXkoJ2tsZXBzeWRyYScsIDAuOCk7XG4gICAgICBzaW0uc3RhcnROZXdUZXJtKCk7XG4gICAgfSBlbHNlIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXAucGhhc2UgPT09ICdyZXN1bHQnICYmIGUua2V5ID09PSAnRW50ZXInKSB7XG4gICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICBhdWRpby5wbGF5KCdrbGVwc3lkcmEnLCAwLjcpO1xuICAgICAgc2ltLm5leHRUdXJuKCk7XG4gICAgfSBlbHNlIGlmIChzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmIHNuYXAucGhhc2UgPT09ICdhZ2VuZGEnKSB7XG4gICAgICBpZiAoZS5rZXkgPT09ICcxJyB8fCBlLmtleSA9PT0gJzInIHx8IGUua2V5ID09PSAnMycpIHtcbiAgICAgICAgYXVkaW8ucGxheSgnY2xpY2snLCAwLjY1KTtcbiAgICAgICAgc2ltLnNlbGVjdFBvbGljeShOdW1iZXIoZS5rZXkpIC0gMSk7XG4gICAgICB9XG4gICAgfVxuICB9KTtcblxuICAvLyBSZW5kZXIgaW5pdGlhbCB0aXRsZSBzY3JlZW5cbiAgaHVkLnJlbmRlcihzaW0uZ2V0U25hcHNob3QoKSk7XG5cbiAgLy8gRXhwb3NlIHR5cGVkIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgZGV0ZXJtaW5pc3RpYyB0ZXN0aW5nICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBpZiAocGF1c2VkKSByZXR1cm47XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBhY3RpdmVTY2VuZT8uc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBwYXVzZWQgPSB0cnVlO1xuICAgICAgZ2FtZS5zY2VuZS5wYXVzZSgnQXNzZW1ibHlTY2VuZScpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgcGF1c2VkID0gZmFsc2U7XG4gICAgICBnYW1lLnNjZW5lLnJlc3VtZSgnQXNzZW1ibHlTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0TmV3VGVybSgpO1xuICAgIH0sXG4gICAgc2VsZWN0UG9saWN5KGluZGV4OiBudW1iZXIpIHtcbiAgICAgIHNpbS5zZWxlY3RQb2xpY3koaW5kZXgpO1xuICAgIH0sXG4gICAgY2FsbFZvdGUoKSB7XG4gICAgICBzaW0uY2FsbFZvdGUoKTtcbiAgICB9LFxuICAgIG5leHRUdXJuKCkge1xuICAgICAgc2ltLm5leHRUdXJuKCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290KCk7XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgRmFjdGlvbklkLCBHYW1lU3RhdGVTbmFwc2hvdCB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIENyb3dkTWVtYmVyIHtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBmYWN0aW9uOiBGYWN0aW9uSWQ7XG4gIG54OiBudW1iZXI7IC8vIG5vcm1hbGl6ZWQgMC4uMSBwb3NpdGlvblxuICBueTogbnVtYmVyO1xuICBiYXNlU2NhbGU6IG51bWJlcjtcbiAgcGhhc2VPZmZzZXQ6IG51bWJlcjtcbiAgYXJtOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGlzWWVzOiBib29sZWFuO1xufVxuXG5leHBvcnQgY2xhc3MgQXNzZW1ibHlTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgYmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgb3JhdG9yITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIHVybkdyYXBoaWMhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgY3Jvd2Q6IENyb3dkTWVtYmVyW10gPSBbXTtcbiAgcHJpdmF0ZSBzdW5Nb3RlczogeyBnOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBiYXNlQWxwaGE6IG51bWJlciB9W10gPSBbXTtcbiAgcHJpdmF0ZSBlbGFwc2VkID0gMDtcbiAgcHJpdmF0ZSBvcmF0b3JHZXN0dXJlVGltZXIgPSAwO1xuICBwcml2YXRlIGxhdGVzdFN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdBc3NlbWJseVNjZW5lJyB9KTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwbnl4X2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9wbnl4X2JhY2tkcm9wLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnb3JhdG9yJywgJ2Fzc2V0cy9zcHJpdGVzL29yYXRvci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2tsZXBzeWRyYScsICdhc3NldHMvc3ByaXRlcy9rbGVwc3lkcmEucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdvc3RyYWtvbicsICdhc3NldHMvc3ByaXRlcy9vc3RyYWtvbi5wbmcnKTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNyb3dkID0gW107XG4gICAgdGhpcy5zdW5Nb3RlcyA9IFtdO1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gICAgdGhpcy5vcmF0b3JHZXN0dXJlVGltZXIgPSAwO1xuXG4gICAgLy8gMS4gU3VubGl0IFBueXggSGlsbCBCYWNrZHJvcFxuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncG55eF9iZycpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0RGVwdGgoMCk7XG5cbiAgICAvLyAyLiBXYXJtIEFlZ2VhbiBTdW5iZWFtIER1c3QgTW90ZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI0OyBpKyspIHtcbiAgICAgIGNvbnN0IG1vdGUgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMCwgdGhpcy5zY2FsZS53aWR0aCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCBNYXRoLnJvdW5kKHRoaXMuc2NhbGUuaGVpZ2h0ICogMC42NSkpLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxLjUsIDMuOCksXG4gICAgICAgICAgMHhmZGYyZDAsXG4gICAgICAgICAgMC4zNVxuICAgICAgICApXG4gICAgICAgIC5zZXREZXB0aCgyKTtcbiAgICAgIHRoaXMuc3VuTW90ZXMucHVzaCh7XG4gICAgICAgIGc6IG1vdGUsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTEwLCAtMiksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMywgMTApLFxuICAgICAgICBiYXNlQWxwaGE6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjE4LCAwLjQ4KSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIDMuIENlbnRyYWwgQnJvbnplIFZvdGluZyBVcm4gKEthZG9zKSBuZWFyIHRoZSBCZW1hXG4gICAgdGhpcy51cm5HcmFwaGljID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg4KTtcbiAgICB0aGlzLmRyYXdWb3RpbmdVcm4oKTtcblxuICAgIC8vIDQuIEF0aGVuaWFuIE9yYXRvciBob2xkaW5nIHRoZSBCcm9uemUgS2xlcHN5ZHJhIGF0IHRoZSBCZW1hIHBvZGl1bVxuICAgIHRoaXMub3JhdG9yID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ29yYXRvcicpLnNldE9yaWdpbigwLjUsIDAuOTIpLnNldERlcHRoKDEyKTtcblxuICAgIC8vIDUuIExpdmUgVm90aW5nIEFzc2VtYmx5IENyb3dkICgzNiBBdHRpYy12YXNlIGNpdGl6ZW5zIGFjcm9zcyB0ZXJyYWNlZCBzbG9wZXMpXG4gICAgdGhpcy5idWlsZENyb3dkKCk7XG5cbiAgICAvLyBSZXNwb25zaXZlIGxheW91dFxuICAgIHRoaXMubGF5b3V0U2NlbmUodGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMucmVzaXplSGFuZGxlciA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRTY2VuZShnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnJlc2l6ZUhhbmRsZXIpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgICAgIHRoaXMucmVzaXplSGFuZGxlciA9IHVuZGVmaW5lZDtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGlmICh0aGlzLmxhdGVzdFN0YXRlKSB7XG4gICAgICB0aGlzLnN5bmNTdGF0ZSh0aGlzLmxhdGVzdFN0YXRlKTtcbiAgICB9XG5cbiAgICB0aGlzLmdhbWUuZXZlbnRzLmVtaXQoJ2Fzc2VtYmx5LXNjZW5lLXJlYWR5JywgdGhpcyk7XG4gIH1cblxuICBwcml2YXRlIGRyYXdWb3RpbmdVcm4oKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMudXJuR3JhcGhpYztcbiAgICBnLmNsZWFyKCk7XG4gICAgLy8gVGVycmFjb3R0YSAmIGJyb256ZSB2b3RpbmcgdXJuIHNpbGhvdWV0dGVcbiAgICBnLmZpbGxTdHlsZSgweDFiMTYxMiwgMC4zNSk7XG4gICAgZy5maWxsRWxsaXBzZSgwLCAyNiwgNDYsIDEyKTtcbiAgICBnLmZpbGxTdHlsZSgweDliNDYyMywgMSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoLTE4LCAtMTIsIDM2LCAzNiwgMTApO1xuICAgIGcubGluZVN0eWxlKDIuNSwgMHgxYjE2MTIsIDEpO1xuICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoLTE4LCAtMTIsIDM2LCAzNiwgMTApO1xuICAgIC8vIEJyb256ZSByaW1cbiAgICBnLmZpbGxTdHlsZSgweGU0YjQ1YywgMSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoLTIyLCAtMTgsIDQ0LCA5LCA0KTtcbiAgICBnLnN0cm9rZVJvdW5kZWRSZWN0KC0yMiwgLTE4LCA0NCwgOSwgNCk7XG4gICAgLy8gR3JlZWsga2V5IGJhbmRcbiAgICBnLmZpbGxTdHlsZSgweDFiMTYxMiwgMSk7XG4gICAgZy5maWxsUmVjdCgtMTcsIDIsIDM0LCA1KTtcbiAgICBnLmZpbGxTdHlsZSgweGU0YjQ1YywgMSk7XG4gICAgZm9yIChsZXQgeCA9IC0xNDsgeCA8PSAxMDsgeCArPSA4KSB7XG4gICAgICBnLmZpbGxSZWN0KHgsIDMsIDQsIDMpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRDcm93ZCgpOiB2b2lkIHtcbiAgICBjb25zdCBmYWN0aW9uT3JkZXI6IEZhY3Rpb25JZFtdID0gWydtZXJjaGFudHMnLCAnc2FpbG9ycycsICdmYXJtZXJzJ107XG4gICAgY29uc3QgZmFjdGlvbkNvbG9yczogUmVjb3JkPEZhY3Rpb25JZCwgbnVtYmVyPiA9IHtcbiAgICAgIG1lcmNoYW50czogMHhlNGI0NWMsXG4gICAgICBzYWlsb3JzOiAweDJlNmY5ZSxcbiAgICAgIGZhcm1lcnM6IDB4Yzg1YTMyLFxuICAgIH07XG5cbiAgICAvLyAzIHJvd3Mgb2YgMTIgY2l0aXplbnMgc2VhdGVkIG9uIHRoZSByb2NreSBQbnl4IHRlcnJhY2VzIChjZW50ZXItcmlnaHQpXG4gICAgY29uc3Qgcm93cyA9IFtcbiAgICAgIHsgY291bnQ6IDEyLCBueTogMC41Niwgc2NhbGU6IDAuNzIsIHhNaW46IDAuMzcsIHhNYXg6IDAuODAgfSxcbiAgICAgIHsgY291bnQ6IDEyLCBueTogMC42Mywgc2NhbGU6IDAuODYsIHhNaW46IDAuMzUsIHhNYXg6IDAuODMgfSxcbiAgICAgIHsgY291bnQ6IDEyLCBueTogMC43MSwgc2NhbGU6IDEuMCwgeE1pbjogMC4zNCwgeE1heDogMC44NiB9LFxuICAgIF07XG5cbiAgICBsZXQgaWR4ID0gMDtcbiAgICBmb3IgKGxldCByID0gMDsgciA8IHJvd3MubGVuZ3RoOyByKyspIHtcbiAgICAgIGNvbnN0IHJvdyA9IHJvd3Nbcl07XG4gICAgICBmb3IgKGxldCBjID0gMDsgYyA8IHJvdy5jb3VudDsgYysrKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjIC8gKHJvdy5jb3VudCAtIDEpO1xuICAgICAgICAvLyBHcm91cCB2aXN1YWxseSBpbnRvIDMgZmFjdGlvbiBibG9jcyAobGVmdDogTWVyY2hhbnRzLCBjZW50ZXI6IFNhaWxvcnMsIHJpZ2h0OiBGYXJtZXJzKVxuICAgICAgICBjb25zdCBmSWR4ID0gTWF0aC5taW4oMiwgTWF0aC5mbG9vcih0ICogMykpO1xuICAgICAgICBjb25zdCBmYWN0aW9uID0gZmFjdGlvbk9yZGVyW2ZJZHhdO1xuICAgICAgICBjb25zdCBjb2xvciA9IGZhY3Rpb25Db2xvcnNbZmFjdGlvbl07XG5cbiAgICAgICAgY29uc3QgY29udGFpbmVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApLnNldERlcHRoKDUgKyByKTtcblxuICAgICAgICAvLyBBdHRpYy12YXNlIHN0eWxpemVkIGNpdGl6ZW4gZmlndXJlXG4gICAgICAgIGNvbnN0IGJvZHkgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgICAgICAvLyBTaGFkb3dcbiAgICAgICAgYm9keS5maWxsU3R5bGUoMHgxYjE2MTIsIDAuMjUpO1xuICAgICAgICBib2R5LmZpbGxFbGxpcHNlKDAsIDIsIDIyLCA3KTtcbiAgICAgICAgLy8gVHVuaWMgLyBDaGl0b25cbiAgICAgICAgYm9keS5maWxsU3R5bGUoY29sb3IsIDEpO1xuICAgICAgICBib2R5LmZpbGxSb3VuZGVkUmVjdCgtMTAsIC0yOCwgMjAsIDI4LCA2KTtcbiAgICAgICAgYm9keS5saW5lU3R5bGUoMiwgMHgxYjE2MTIsIDEpO1xuICAgICAgICBib2R5LnN0cm9rZVJvdW5kZWRSZWN0KC0xMCwgLTI4LCAyMCwgMjgsIDYpO1xuICAgICAgICAvLyBDcmVhbSBzaG91bGRlciBkcmFwZVxuICAgICAgICBib2R5LmZpbGxTdHlsZSgweGY1ZWZlMiwgMC45Mik7XG4gICAgICAgIGJvZHkuZmlsbFRyaWFuZ2xlKC05LCAtMjcsIDgsIC0yNywgLTksIC0xMSk7XG4gICAgICAgIGJvZHkubGluZVN0eWxlKDEuNSwgMHgxYjE2MTIsIDEpO1xuICAgICAgICBib2R5LnN0cm9rZVRyaWFuZ2xlKC05LCAtMjcsIDgsIC0yNywgLTksIC0xMSk7XG4gICAgICAgIC8vIEhlYWQgJiBkYXJrIEF0dGljIGJlYXJkL2hhaXJcbiAgICAgICAgYm9keS5maWxsU3R5bGUoMHhkOTliNmMsIDEpO1xuICAgICAgICBib2R5LmZpbGxDaXJjbGUoMCwgLTM2LCA3LjUpO1xuICAgICAgICBib2R5LmxpbmVTdHlsZSgyLCAweDFiMTYxMiwgMSk7XG4gICAgICAgIGJvZHkuc3Ryb2tlQ2lyY2xlKDAsIC0zNiwgNy41KTtcbiAgICAgICAgYm9keS5maWxsU3R5bGUoMHgxYjE2MTIsIDEpO1xuICAgICAgICBib2R5LmZpbGxFbGxpcHNlKDAsIC00MCwgMTQsIDYpO1xuXG4gICAgICAgIGNvbnN0IGFybSA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgICAgIHRoaXMuZHJhd0NpdGl6ZW5Bcm0oYXJtLCBmYWxzZSwgY29sb3IpO1xuXG4gICAgICAgIGNvbnRhaW5lci5hZGQoW2JvZHksIGFybV0pO1xuXG4gICAgICAgIGNvbnN0IGppdHRlclggPSAoKGlkeCAqIDE3KSAlIDExIC0gNSkgKiAwLjAwMjtcbiAgICAgICAgY29uc3Qgaml0dGVyWSA9ICgoaWR4ICogMTMpICUgNyAtIDMpICogMC4wMDM7XG5cbiAgICAgICAgdGhpcy5jcm93ZC5wdXNoKHtcbiAgICAgICAgICBjb250YWluZXIsXG4gICAgICAgICAgZmFjdGlvbixcbiAgICAgICAgICBueDogcm93LnhNaW4gKyB0ICogKHJvdy54TWF4IC0gcm93LnhNaW4pICsgaml0dGVyWCxcbiAgICAgICAgICBueTogcm93Lm55ICsgaml0dGVyWSxcbiAgICAgICAgICBiYXNlU2NhbGU6IHJvdy5zY2FsZSxcbiAgICAgICAgICBwaGFzZU9mZnNldDogaWR4ICogMC40NSxcbiAgICAgICAgICBhcm0sXG4gICAgICAgICAgaXNZZXM6IGlkeCAlIDIgPT09IDAsXG4gICAgICAgIH0pO1xuICAgICAgICBpZHgrKztcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdDaXRpemVuQXJtKGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgcmFpc2VkOiBib29sZWFuLCBjb2xvcjogbnVtYmVyKTogdm9pZCB7XG4gICAgZy5jbGVhcigpO1xuICAgIGlmIChyYWlzZWQpIHtcbiAgICAgIC8vIFJhaXNlZCB2b3RpbmcgaGFuZCAoY2hlaXJvdG9uaWEgXHUyMDE0IHNob3cgb2YgaGFuZHMgb24gdGhlIFBueXghKVxuICAgICAgZy5saW5lU3R5bGUoNCwgMHgxYjE2MTIsIDEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKDgsIC0yMik7XG4gICAgICBnLmxpbmVUbygxNCwgLTQ0KTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgICAgZy5saW5lU3R5bGUoMi41LCAweGQ5OWI2YywgMSk7XG4gICAgICBnLmJlZ2luUGF0aCgpO1xuICAgICAgZy5tb3ZlVG8oOCwgLTIyKTtcbiAgICAgIGcubGluZVRvKDE0LCAtNDQpO1xuICAgICAgZy5zdHJva2VQYXRoKCk7XG4gICAgICAvLyBXaGl0ZSB2b3RpbmcgcGViYmxlIC8gcmFpc2VkIHBhbG0gaGlnaGxpZ2h0XG4gICAgICBnLmZpbGxTdHlsZSgweGY1ZWZlMiwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMTQsIC00NiwgMy4yKTtcbiAgICAgIGcubGluZVN0eWxlKDEuNSwgMHgxYjE2MTIsIDEpO1xuICAgICAgZy5zdHJva2VDaXJjbGUoMTQsIC00NiwgMy4yKTtcbiAgICB9IGVsc2Uge1xuICAgICAgLy8gUmVzdGluZyBhcm1cbiAgICAgIGcubGluZVN0eWxlKDQsIDB4MWIxNjEyLCAxKTtcbiAgICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgICBnLm1vdmVUbyg4LCAtMjIpO1xuICAgICAgZy5saW5lVG8oMTIsIC0xMCk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcbiAgICAgIGcubGluZVN0eWxlKDIuMiwgY29sb3IsIDEpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIGcubW92ZVRvKDgsIC0yMik7XG4gICAgICBnLmxpbmVUbygxMiwgLTEwKTtcbiAgICAgIGcuc3Ryb2tlUGF0aCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0U2NlbmUod2lkdGg6IG51bWJlciwgaGVpZ2h0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuYmcgfHwgIXRoaXMub3JhdG9yKSByZXR1cm47XG5cbiAgICAvLyBDb3Zlci1maXQgYmFja2dyb3VuZFxuICAgIGNvbnN0IHNjYWxlWCA9IHdpZHRoIC8gdGhpcy5iZy53aWR0aDtcbiAgICBjb25zdCBzY2FsZVkgPSBoZWlnaHQgLyB0aGlzLmJnLmhlaWdodDtcbiAgICBjb25zdCBjb3ZlclNjYWxlID0gTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpO1xuICAgIHRoaXMuYmcuc2V0UG9zaXRpb24od2lkdGggKiAwLjUsIGhlaWdodCAqIDAuNSkuc2V0U2NhbGUoY292ZXJTY2FsZSk7XG5cbiAgICAvLyBQb3NpdGlvbiBPcmF0b3Igb24gdGhlIGxlZnQgQmVtYSBzdG9uZSBwb2RpdW1cbiAgICBjb25zdCBvcmF0b3JTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKChoZWlnaHQgKiAwLjQ2KSAvIDUxMiwgMC4zNCwgMC44Mik7XG4gICAgdGhpcy5vcmF0b3Iuc2V0UG9zaXRpb24od2lkdGggKiAwLjE2LCBoZWlnaHQgKiAwLjcyKS5zZXRTY2FsZShvcmF0b3JTY2FsZSk7XG5cbiAgICAvLyBQb3NpdGlvbiBCcm9uemUgVm90aW5nIFVybiBiZXR3ZWVuIG9yYXRvciBhbmQgY3Jvd2RcbiAgICBjb25zdCB1cm5TY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKGhlaWdodCAvIDcyMCwgMC42NSwgMS4xNSk7XG4gICAgdGhpcy51cm5HcmFwaGljLnNldFBvc2l0aW9uKHdpZHRoICogMC4yOCwgaGVpZ2h0ICogMC42Nikuc2V0U2NhbGUodXJuU2NhbGUpO1xuXG4gICAgLy8gUG9zaXRpb24gbGl2ZSBBc3NlbWJseSBDcm93ZCBvbiB0aGUgcm9ja3kgdGVycmFjZXNcbiAgICBjb25zdCBjcm93ZEdsb2JhbFNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoaGVpZ2h0IC8gNzIwLCAwLjU4LCAxLjEyKTtcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5jcm93ZCkge1xuICAgICAgbS5jb250YWluZXIuc2V0UG9zaXRpb24od2lkdGggKiBtLm54LCBoZWlnaHQgKiBtLm55KTtcbiAgICAgIG0uY29udGFpbmVyLnNldFNjYWxlKG0uYmFzZVNjYWxlICogY3Jvd2RHbG9iYWxTY2FsZSk7XG4gICAgfVxuICB9XG5cbiAgc3luY1N0YXRlKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMubGF0ZXN0U3RhdGUgPSBzdGF0ZTtcbiAgICBpZiAoIXRoaXMuY3Jvd2QubGVuZ3RoKSByZXR1cm47XG5cbiAgICBjb25zdCBmYWN0aW9uQ29sb3JzOiBSZWNvcmQ8RmFjdGlvbklkLCBudW1iZXI+ID0ge1xuICAgICAgbWVyY2hhbnRzOiAweGU0YjQ1YyxcbiAgICAgIHNhaWxvcnM6IDB4MmU2ZjllLFxuICAgICAgZmFybWVyczogMHhjODVhMzIsXG4gICAgfTtcblxuICAgIGNvbnN0IHllc1JhdGlvID0gc3RhdGUucHJvamVjdGVkWWVzUGN0IC8gMTAwO1xuICAgIGNvbnN0IHllc0NvdW50ID0gTWF0aC5yb3VuZCh0aGlzLmNyb3dkLmxlbmd0aCAqIHllc1JhdGlvKTtcblxuICAgIHRoaXMuY3Jvd2QuZm9yRWFjaCgobSwgaSkgPT4ge1xuICAgICAgY29uc3QgZiA9IHN0YXRlLmZhY3Rpb25zW20uZmFjdGlvbl07XG4gICAgICAvLyBEZXRlcm1pbmlzdGljIG1peCBzbyBlYWNoIGZhY3Rpb24gcmVmbGVjdHMgaXRzIG93biBzdXBwb3J0ICsgYmlsbCBiaWFzXG4gICAgICBjb25zdCBpc1llcyA9XG4gICAgICAgIHN0YXRlLnBoYXNlID09PSAnZGVsaWJlcmF0aW9uJyB8fCBzdGF0ZS5waGFzZSA9PT0gJ3Jlc3VsdCdcbiAgICAgICAgICA/IGkgPCB5ZXNDb3VudFxuICAgICAgICAgIDogZi5zdXBwb3J0ID49IDUyO1xuICAgICAgaWYgKG0uaXNZZXMgIT09IGlzWWVzKSB7XG4gICAgICAgIG0uaXNZZXMgPSBpc1llcztcbiAgICAgICAgdGhpcy5kcmF3Q2l0aXplbkFybShtLmFybSwgaXNZZXMsIGZhY3Rpb25Db2xvcnNbbS5mYWN0aW9uXSk7XG4gICAgICB9XG4gICAgICBtLmNvbnRhaW5lci5zZXRBbHBoYShmLmV4aWxlZFNlYXNvbnMgPiAwID8gMC41NSA6IDEuMCk7XG4gICAgfSk7XG4gIH1cblxuICB0cmlnZ2VyT3JhdG9yR2VzdHVyZSgpOiB2b2lkIHtcbiAgICB0aGlzLm9yYXRvckdlc3R1cmVUaW1lciA9IDAuNjU7XG4gIH1cblxuICBsYXVuY2hWb3RlUGViYmxlcyhwYXNzZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudXJuR3JhcGhpYykgcmV0dXJuO1xuICAgIGNvbnN0IHRhcmdldFggPSB0aGlzLnVybkdyYXBoaWMueDtcbiAgICBjb25zdCB0YXJnZXRZID0gdGhpcy51cm5HcmFwaGljLnkgLSAxNjtcblxuICAgIC8vIExhdW5jaCAxOCBmbHlpbmcgdm90aW5nIHBlYmJsZXMgKHdoaXRlIGZvciBZRVMsIGRhcmsgb2JzaWRpYW4gZm9yIE5PKSBmcm9tIGNyb3dkIHRvIHVyblxuICAgIGNvbnN0IHNhbXBsZVN0ZXAgPSBNYXRoLm1heCgxLCBNYXRoLmZsb29yKHRoaXMuY3Jvd2QubGVuZ3RoIC8gMTgpKTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuY3Jvd2QubGVuZ3RoOyBpICs9IHNhbXBsZVN0ZXApIHtcbiAgICAgIGNvbnN0IG0gPSB0aGlzLmNyb3dkW2ldO1xuICAgICAgY29uc3QgcGViYmxlQ29sb3IgPSBtLmlzWWVzID8gMHhmN2YxZTMgOiAweDJiMjExYTtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKG0uY29udGFpbmVyLngsIG0uY29udGFpbmVyLnkgLSAzNCwgNC41LCBwZWJibGVDb2xvciwgMSlcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHgxYjE2MTIpXG4gICAgICAgIC5zZXREZXB0aCgyMCk7XG5cbiAgICAgIGNvbnN0IG1pZFggPSAobS5jb250YWluZXIueCArIHRhcmdldFgpICogMC41O1xuICAgICAgY29uc3QgbWlkWSA9IE1hdGgubWluKG0uY29udGFpbmVyLnksIHRhcmdldFkpIC0gUGhhc2VyLk1hdGguQmV0d2Vlbig1NSwgMTE1KTtcblxuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogcCxcbiAgICAgICAgeDogdGFyZ2V0WCArIFBoYXNlci5NYXRoLkJldHdlZW4oLTEwLCAxMCksXG4gICAgICAgIHk6IHRhcmdldFksXG4gICAgICAgIGR1cmF0aW9uOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKDM4MCwgNjUwKSxcbiAgICAgICAgZGVsYXk6IFBoYXNlci5NYXRoLkJldHdlZW4oMCwgMjIwKSxcbiAgICAgICAgZWFzZTogJ1F1YWQuZWFzZUluJyxcbiAgICAgICAgb25VcGRhdGU6ICh0dykgPT4ge1xuICAgICAgICAgIGNvbnN0IHByb2cgPSB0dy5wcm9ncmVzcztcbiAgICAgICAgICAvLyBQYXJhYm9saWMgYXJjIG92ZXJsYXlcbiAgICAgICAgICBjb25zdCBhcmNPZmZzZXQgPSBNYXRoLnNpbihwcm9nICogTWF0aC5QSSkgKiAobWlkWSAtIHRhcmdldFkpICogMC40NTtcbiAgICAgICAgICBwLnkgKz0gYXJjT2Zmc2V0ICogMC4wNDtcbiAgICAgICAgfSxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4ge1xuICAgICAgICAgIHAuZGVzdHJveSgpO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gRmxvYXRpbmcgdm90ZSBiYW5uZXIgcHVsc2UgYWJvdmUgdXJuXG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodGFyZ2V0WCwgdGFyZ2V0WSAtIDM2LCBwYXNzZWQgPyAnUEFTU0VEIScgOiAnUkVKRUNURUQhJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMnB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBwYXNzZWQgPyAnI0Y1RUZFMicgOiAnI0ZGRDRDQycsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogcGFzc2VkID8gJyM0QjdBMzQnIDogJyM5RTJBMkInLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDEwLCB5OiA0IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMjUpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGxhYmVsLFxuICAgICAgeTogdGFyZ2V0WSAtIDgyLFxuICAgICAgYWxwaGE6IDAsXG4gICAgICBkdXJhdGlvbjogMTE1MCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IGxhYmVsLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIGxhdW5jaE9zdHJha2FTaGFyZHMoYmFuaXNoZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudXJuR3JhcGhpYykgcmV0dXJuO1xuICAgIGNvbnN0IHRhcmdldFggPSB0aGlzLnVybkdyYXBoaWMueDtcbiAgICBjb25zdCB0YXJnZXRZID0gdGhpcy51cm5HcmFwaGljLnkgLSAxNDtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMTI7IGkrKykge1xuICAgICAgY29uc3QgbSA9IHRoaXMuY3Jvd2RbKGkgKiAzKSAlIHRoaXMuY3Jvd2QubGVuZ3RoXTtcbiAgICAgIGNvbnN0IHNoYXJkID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKG0uY29udGFpbmVyLngsIG0uY29udGFpbmVyLnkgLSAzMCwgJ29zdHJha29uJylcbiAgICAgICAgLnNldFNjYWxlKDAuMTQpXG4gICAgICAgIC5zZXREZXB0aCgyMik7XG5cbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHNoYXJkLFxuICAgICAgICB4OiB0YXJnZXRYICsgUGhhc2VyLk1hdGguQmV0d2VlbigtMTQsIDE0KSxcbiAgICAgICAgeTogdGFyZ2V0WSxcbiAgICAgICAgYW5nbGU6IFBoYXNlci5NYXRoLkJldHdlZW4oLTI0MCwgMjQwKSxcbiAgICAgICAgZHVyYXRpb246IFBoYXNlci5NYXRoLkJldHdlZW4oNDIwLCA3MjApLFxuICAgICAgICBkZWxheTogaSAqIDMwLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlSW4nLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiBzaGFyZC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAoYmFuaXNoZWQpIHtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDI2MCwgMC4wMDYpO1xuICAgIH1cbiAgfVxuXG4gIHRyaWdnZXJTcGFydGFuU2hha2UoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMzIwLCAwLjAwOCk7XG4gIH1cblxuICBzdGVwU2ltdWxhdGlvbihkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdFNlY29uZHM7XG5cbiAgICAvLyBHZW50bGUgT3JhdG9yIGJyZWF0aGluZyArIGdlc3R1cmUgYm91bmNlXG4gICAgaWYgKHRoaXMub3JhdG9yKSB7XG4gICAgICBjb25zdCBiYXNlWSA9IHRoaXMuc2NhbGUuaGVpZ2h0ICogMC43MjtcbiAgICAgIGNvbnN0IGJyZWF0aGUgPSBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjIpICogMi41O1xuICAgICAgbGV0IGdlc3R1cmVCb3VuY2UgPSAwO1xuICAgICAgaWYgKHRoaXMub3JhdG9yR2VzdHVyZVRpbWVyID4gMCkge1xuICAgICAgICB0aGlzLm9yYXRvckdlc3R1cmVUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMub3JhdG9yR2VzdHVyZVRpbWVyIC0gZHRTZWNvbmRzKTtcbiAgICAgICAgZ2VzdHVyZUJvdW5jZSA9IC1NYXRoLnNpbigodGhpcy5vcmF0b3JHZXN0dXJlVGltZXIgLyAwLjY1KSAqIE1hdGguUEkpICogMTQ7XG4gICAgICB9XG4gICAgICB0aGlzLm9yYXRvci55ID0gYmFzZVkgKyBicmVhdGhlICsgZ2VzdHVyZUJvdW5jZTtcbiAgICB9XG5cbiAgICAvLyBMaXZlIGNyb3dkIGJvYmJpbmdcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgZm9yIChjb25zdCBtIG9mIHRoaXMuY3Jvd2QpIHtcbiAgICAgIGNvbnN0IGJvYlNwZWVkID0gbS5pc1llcyA/IDQuNCA6IDIuMTtcbiAgICAgIGNvbnN0IGJvYkFtcCA9IG0uaXNZZXMgPyAzLjIgOiAxLjI7XG4gICAgICBtLmNvbnRhaW5lci55ID0gaCAqIG0ubnkgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiBib2JTcGVlZCArIG0ucGhhc2VPZmZzZXQpICogYm9iQW1wO1xuICAgIH1cblxuICAgIC8vIFN1bmJlYW0gbW90ZXMgZHJpZnRcbiAgICBmb3IgKGNvbnN0IHNtIG9mIHRoaXMuc3VuTW90ZXMpIHtcbiAgICAgIHNtLmcueCArPSBzbS52eCAqIGR0U2Vjb25kcztcbiAgICAgIHNtLmcueSArPSBzbS52eSAqIGR0U2Vjb25kcztcbiAgICAgIHNtLmcuYWxwaGEgPSBzbS5iYXNlQWxwaGEgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAxLjggKyBzbS5nLnggKiAwLjAyKSAqIDAuMTQ7XG4gICAgICBpZiAoc20uZy54IDwgLTEwKSBzbS5nLnggPSB0aGlzLnNjYWxlLndpZHRoICsgMTA7XG4gICAgICBpZiAoc20uZy55ID4gdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjcyKSB7XG4gICAgICAgIHNtLmcueSA9IC04O1xuICAgICAgICBzbS5nLnggPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDAsIHRoaXMuc2NhbGUud2lkdGgpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMDUpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhLZXkgPVxuICB8ICdrbGVwc3lkcmEnXG4gIHwgJ29zdHJha29uJ1xuICB8ICdwZWJibGUnXG4gIHwgJ2NoZWVyJ1xuICB8ICdtdXJtdXInXG4gIHwgJ2NvaW4nXG4gIHwgJ3NwYXJ0YW4nXG4gIHwgJ2NsaWNrJztcblxuZXhwb3J0IGNsYXNzIEF1ZGlvQ29udHJvbGxlciB7XG4gIHByaXZhdGUgYXVkaW86IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5hdWRpbyA9IGNyZWF0ZUF1ZGlvKHtcbiAgICAgIGJnbVZvbHVtZTogMC4zNCxcbiAgICAgIHNmeFZvbHVtZTogMC43LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdvcmF0b3JzX3BueXhfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3BueXgubXAzJyxcbiAgICAgIGtsZXBzeWRyYTogJ2Fzc2V0cy9hdWRpby9zZnhfa2xlcHN5ZHJhLndhdicsXG4gICAgICBvc3RyYWtvbjogJ2Fzc2V0cy9hdWRpby9zZnhfb3N0cmFrb24ud2F2JyxcbiAgICAgIHBlYmJsZTogJ2Fzc2V0cy9hdWRpby9zZnhfcGViYmxlLndhdicsXG4gICAgICBjaGVlcjogJ2Fzc2V0cy9hdWRpby9zZnhfY2hlZXIud2F2JyxcbiAgICAgIG11cm11cjogJ2Fzc2V0cy9hdWRpby9zZnhfbXVybXVyLndhdicsXG4gICAgICBjb2luOiAnYXNzZXRzL2F1ZGlvL3NmeF9jb2luLndhdicsXG4gICAgICBzcGFydGFuOiAnYXNzZXRzL2F1ZGlvL3NmeF9zcGFydGFuLndhdicsXG4gICAgICBjbGljazogJ2Fzc2V0cy9hdWRpby9zZnhfY2xpY2sud2F2JyxcbiAgICB9KTtcbiAgfVxuXG4gIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDYwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwbGF5KGtleTogU2Z4S2V5LCB2b2x1bWUgPSAwLjcyKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNSB9KTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IE9yYXRvcnlUYWN0aWMsIFBvbGljeUNhcmQsIFBvd2VyVmFjdXVtRXZlbnQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBQT0xJQ1lfUE9PTDogUG9saWN5Q2FyZFtdID0gW1xuICB7XG4gICAgaWQ6ICduYXZhbF9leHBlZGl0aW9uX2FlZ2VhbicsXG4gICAgdGl0bGU6ICdBZWdlYW4gVHJpcmVtZSBFeHBlZGl0aW9uJyxcbiAgICBjYXRlZ29yeTogJ25hdmFsJyxcbiAgICBjb3N0OiAxMixcbiAgICBzdW1tYXJ5OiAnRGlzcGF0Y2ggNDAgdHJpcmVtZXMgdG8gc2VjdXJlIGlzbGFuZCB0cmFkZSBsYW5lcyBhbmQgZGV0ZXIgU3BhcnRhbiByYWlkcy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQXRoZW5zIHJlbGllZCBvbiBjaXRpemVuIHJvd2VycyAodGhldGVzKSBhbmQgbmF2YWwgbGVhZ3VlcyB0byBjb3VudGVyIFNwYXJ0YVx1MjAxOXMgbGFuZCBob3BsaXRlIGFybXkuJyxcbiAgICBpc05hdmFsRXhwZWRpdGlvbjogdHJ1ZSxcbiAgICBmYWN0aW9uQmlhczogeyBtZXJjaGFudHM6IDE0LCBzYWlsb3JzOiAyMiwgZmFybWVyczogLTEwIH0sXG4gICAgb25QYXNzOiB7IGZsZWV0OiAxNiwgc3BhcnRhOiAtMTIsIG1lcmNoYW50czogOCwgc2FpbG9yczogMTAsIGZhcm1lcnM6IC00IH0sXG4gICAgb25GYWlsOiB7IGZsZWV0OiAtMTQsIGdyYWluOiAtMTQsIHNwYXJ0YTogMTUsIG1lcmNoYW50czogLTgsIHNhaWxvcnM6IC04IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ25hdmFsX2V4cGVkaXRpb25fY29yaW50aCcsXG4gICAgdGl0bGU6ICdDb3JpbnRoaWFuIEd1bGYgTmF2YWwgU3dlZXAnLFxuICAgIGNhdGVnb3J5OiAnbmF2YWwnLFxuICAgIGNvc3Q6IDE0LFxuICAgIHN1bW1hcnk6ICdQcm9qZWN0IEF0aGVuaWFuIG5hdmFsIHBvd2VyIG5lYXIgUGVsb3Bvbm5lc2lhbiBoYXJib3JzIHRvIHByb3RlY3QgZ3JhaW4gY29udm95cy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnV2hlbiB0aGUgQXRoZW5pYW4gQXNzZW1ibHkgcmVmdXNlZCBmbGVldCBmdW5kaW5nLCBTcGFydGFuIGFsbGllcyBzd2lmdGx5IGN1dCBvZmYgbWFyaXRpbWUgY29tbWVyY2UuJyxcbiAgICBpc05hdmFsRXhwZWRpdGlvbjogdHJ1ZSxcbiAgICBmYWN0aW9uQmlhczogeyBtZXJjaGFudHM6IDEyLCBzYWlsb3JzOiAyMCwgZmFybWVyczogLTEyIH0sXG4gICAgb25QYXNzOiB7IGZsZWV0OiAxOCwgZ3JhaW46IDYsIHNwYXJ0YTogLTE0LCBzYWlsb3JzOiAxMiwgbWVyY2hhbnRzOiA2LCBmYXJtZXJzOiAtNSB9LFxuICAgIG9uRmFpbDogeyBmbGVldDogLTE1LCBncmFpbjogLTE0LCBzcGFydGE6IDE2LCBtZXJjaGFudHM6IC0xMCwgZmFybWVyczogLTYgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbmF2YWxfc2hpcHlhcmRzJyxcbiAgICB0aXRsZTogJ1BpcmFldXMgRG9ja3lhcmQgUmVmaXQnLFxuICAgIGNhdGVnb3J5OiAnbmF2YWwnLFxuICAgIGNvc3Q6IDEwLFxuICAgIHN1bW1hcnk6ICdGdW5kIHRpbWJlciBpbXBvcnRzIGFuZCBzaGlwd3JpZ2h0IHdhZ2VzIHRvIGtlZXAgdHJpcmVtZSBodWxscyBzZWF3b3J0aHkuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ1RoZSBmb3J0aWZpZWQgaGFyYm9yIG9mIFBpcmFldXMgbGlua2VkIEF0aGVucyBkaXJlY3RseSB0byBBZWdlYW4gdHJhZGUgYW5kIGdyYWluIHNoaXBtZW50cy4nLFxuICAgIGZhY3Rpb25CaWFzOiB7IG1lcmNoYW50czogMTQsIHNhaWxvcnM6IDE2LCBmYXJtZXJzOiAtNCB9LFxuICAgIG9uUGFzczogeyBmbGVldDogMTQsIG1lcmNoYW50czogNiwgc2FpbG9yczogOCwgc3BhcnRhOiAtNiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdncmFpbl9wb250aWNfY29udm95JyxcbiAgICB0aXRsZTogJ0JsYWNrIFNlYSBHcmFpbiBDb252b3knLFxuICAgIGNhdGVnb3J5OiAnZ3JhaW4nLFxuICAgIGNvc3Q6IDEwLFxuICAgIHN1bW1hcnk6ICdFc2NvcnQgbWVyY2hhbnQgZ3JhaW4gc2hpcHMgZnJvbSB0aGUgUG9udHVzIHRvIHJlZmlsbCBBdGhlbnNcdTIwMTkgcHVibGljIGdyYW5hcmllcy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQXR0aWNhXHUyMDE5cyByb2NreSBzb2lsIGNvdWxkIG5vdCBmZWVkIEF0aGVucyBhbG9uZTsgaW1wb3J0ZWQgQmxhY2sgU2VhIGdyYWluIHdhcyB2aXRhbCBmb3Igc3Vydml2YWwuJyxcbiAgICBmYWN0aW9uQmlhczogeyBtZXJjaGFudHM6IDE2LCBzYWlsb3JzOiA4LCBmYXJtZXJzOiA0IH0sXG4gICAgb25QYXNzOiB7IGdyYWluOiAyMiwgZmxlZXQ6IDQsIG1lcmNoYW50czogOCwgc2FpbG9yczogNiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdncmFpbl9lbGV1c2lzX3Jlc2VydmUnLFxuICAgIHRpdGxlOiAnRWxldXNpcyBIYXJ2ZXN0IFJlc2VydmUnLFxuICAgIGNhdGVnb3J5OiAnZ3JhaW4nLFxuICAgIGNvc3Q6IDgsXG4gICAgc3VtbWFyeTogJ1BheSBBdHRpYyBmYXJtZXJzIGZhaXIgc2lsdmVyIHJhdGVzIHRvIHN0b3JlIHN1cnBsdXMgYmFybGV5IGZvciB3aW50ZXIgc2hvcnRhZ2VzLicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdTdXBwb3J0aW5nIGxvY2FsIEF0dGljIHNtYWxsaG9sZGVycyBzdGFiaWxpemVkIGZvb2QgcHJpY2VzIGFuZCBzdHJlbmd0aGVuZWQgZmFybWVyIGxveWFsdHkuJyxcbiAgICBmYWN0aW9uQmlhczogeyBtZXJjaGFudHM6IC00LCBzYWlsb3JzOiA0LCBmYXJtZXJzOiAyMiB9LFxuICAgIG9uUGFzczogeyBncmFpbjogMTgsIGZhcm1lcnM6IDEyLCBzYWlsb3JzOiA0IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2dyYWluX3ByaWNlX2NvbW1pc3Npb24nLFxuICAgIHRpdGxlOiAnU2l0b3BoeWxha2VzIEdyYWluIFdhcmRlbnMnLFxuICAgIGNhdGVnb3J5OiAnZ3JhaW4nLFxuICAgIGNvc3Q6IDUsXG4gICAgc3VtbWFyeTogJ0FwcG9pbnQgZWxlY3RlZCBncmFpbiB3YXJkZW5zIHRvIGN1cmIgaG9hcmRpbmcgYW5kIHN0YWJpbGl6ZSBicmVhZCBwcmljZXMuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0F0aGVuaWFuIGRlbW9jcmFjeSB1c2VkIGVsZWN0ZWQgbWFya2V0IG9mZmljaWFscyAoc2l0b3BoeWxha2VzKSB0byBwcmV2ZW50IGdyYWluIHByb2ZpdGVlcmluZy4nLFxuICAgIGZhY3Rpb25CaWFzOiB7IG1lcmNoYW50czogLTEwLCBzYWlsb3JzOiAxNCwgZmFybWVyczogMTIgfSxcbiAgICBvblBhc3M6IHsgZ3JhaW46IDE0LCBzYWlsb3JzOiA4LCBmYXJtZXJzOiA2LCBtZXJjaGFudHM6IC02IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Zlc3RpdmFsX2Rpb255c2lhJyxcbiAgICB0aXRsZTogJ0dyYW5kIENpdHkgRGlvbnlzaWEnLFxuICAgIGNhdGVnb3J5OiAnZmVzdGl2YWwnLFxuICAgIGNvc3Q6IDE0LFxuICAgIHN1bW1hcnk6ICdTcG9uc29yIHRyYWdpYyBwbGF5cywgY2hvcnVzZXMsIGFuZCBwdWJsaWMgZmVhc3RzXHUyMDE0aHVnZSBjcm93ZCBhcHBlYWwsIHJpc2t5IGlmIGdyYWluIGlzIGxvdy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnQ2l2aWMgZmVzdGl2YWxzIHVuaXRlZCB0aGUgZGVtb3MsIGJ1dCBsYXZpc2ggc3BlbmRpbmcgd2l0aG91dCBncmFpbiBzZWN1cml0eSBlbXB0aWVkIHRoZSB0cmVhc3VyeS4nLFxuICAgIGlzUG9wdWxpc3Q6IHRydWUsXG4gICAgZmFjdGlvbkJpYXM6IHsgbWVyY2hhbnRzOiA4LCBzYWlsb3JzOiAxOCwgZmFybWVyczogMTQgfSxcbiAgICBvblBhc3M6IHsgbWVyY2hhbnRzOiA4LCBzYWlsb3JzOiAxMiwgZmFybWVyczogMTAsIHNwYXJ0YTogNCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdmZXN0aXZhbF9wYW5hdGhlbmFlYScsXG4gICAgdGl0bGU6ICdQYW5hdGhlbmFpYyBHYW1lcyAmIEJhbnF1ZXQnLFxuICAgIGNhdGVnb3J5OiAnZmVzdGl2YWwnLFxuICAgIGNvc3Q6IDE2LFxuICAgIHN1bW1hcnk6ICdDZWxlYnJhdGUgQXRoZW5hIHdpdGggYXRobGV0aWMgcHJpemVzIGFuZCBvbGl2ZS1vaWwgYW1waG9yYWUgZm9yIGFsbCBjaXRpemVucy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnUG9wdWxpc3QgYmFucXVldHMgd29uIHN3aWZ0IGFwcGxhdXNlIG9uIHRoZSBQbnl4LCB5ZXQgZHJhaW5lZCBzaWx2ZXIgbmVlZGVkIGZvciBncmFpbiBhbmQgc2hpcHMuJyxcbiAgICBpc1BvcHVsaXN0OiB0cnVlLFxuICAgIGZhY3Rpb25CaWFzOiB7IG1lcmNoYW50czogMTAsIHNhaWxvcnM6IDE2LCBmYXJtZXJzOiAxNiB9LFxuICAgIG9uUGFzczogeyBtZXJjaGFudHM6IDEwLCBzYWlsb3JzOiAxMiwgZmFybWVyczogMTIsIGdyYWluOiAtNCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdmZXN0aXZhbF90aGVvcmljJyxcbiAgICB0aXRsZTogJ1RoZW9yaWMgVGhlYXRlciBTdGlwZW5kJyxcbiAgICBjYXRlZ29yeTogJ2Zlc3RpdmFsJyxcbiAgICBjb3N0OiAxMSxcbiAgICBzdW1tYXJ5OiAnRGlzdHJpYnV0ZSB0d28tb2JvbCB0aGVhdGVyIGdyYW50cyBzbyBwb29yZXIgY2l0aXplbnMgY2FuIGF0dGVuZCBjaXZpYyBwZXJmb3JtYW5jZXMuJyxcbiAgICBoaXN0b3JpY2FsTm90ZTogJ0RlYmF0ZXMgb3ZlciBzcGVuZGluZyBzdXJwbHVzIHNpbHZlciBvbiB0aGVhdGVyIGZ1bmRzIHZzLiBuYXZhbCBkZWZlbnNlIGRlZmluZWQgQXRoZW5pYW4gcG9saXRpY3MuJyxcbiAgICBpc1BvcHVsaXN0OiB0cnVlLFxuICAgIGZhY3Rpb25CaWFzOiB7IG1lcmNoYW50czogLTQsIHNhaWxvcnM6IDIyLCBmYXJtZXJzOiAxMCB9LFxuICAgIG9uUGFzczogeyBzYWlsb3JzOiAxNCwgZmFybWVyczogOCwgZmxlZXQ6IC00IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NpdmljX21ldGljX2NoYXJ0ZXInLFxuICAgIHRpdGxlOiAnTWV0aWMgTWVyY2hhbnQgVHJhZGUgQ2hhcnRlcicsXG4gICAgY2F0ZWdvcnk6ICdjaXZpYycsXG4gICAgY29zdDogMCxcbiAgICBzdW1tYXJ5OiAnTG93ZXIgaGFyYm9yIGR1ZXMgZm9yIHJlc2lkZW50IGZvcmVpZ25lcnMgKG1ldGljcykgd2l0aG91dCBleHRlbmRpbmcgQXNzZW1ibHkgdm90aW5nIHJpZ2h0cy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnSW4gQXRoZW5zLCBvbmx5IGFkdWx0IG1hbGUgY2l0aXplbnMgdm90ZWQgYXQgdGhlIFBueXg7IG1ldGljcyBwYWlkIHRheGVzIGFuZCBkcm92ZSBjb21tZXJjZS4nLFxuICAgIGZhY3Rpb25CaWFzOiB7IG1lcmNoYW50czogMjIsIHNhaWxvcnM6IDIsIGZhcm1lcnM6IC0xMCB9LFxuICAgIG9uUGFzczogeyB0cmVhc3VyeTogMTYsIGZsZWV0OiA2LCBtZXJjaGFudHM6IDEyLCBmYXJtZXJzOiAtNiB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaXZpY19jaXRpemVuc2hpcF9yb2xsJyxcbiAgICB0aXRsZTogJ1N0cmljdCBDaXRpemVuc2hpcCBTY3J1dGlueScsXG4gICAgY2F0ZWdvcnk6ICdjaXZpYycsXG4gICAgY29zdDogNCxcbiAgICBzdW1tYXJ5OiAnQWZmaXJtIHRoYXQgb25seSBtZW4gd2l0aCB0d28gQXRoZW5pYW4tYm9ybiBwYXJlbnRzIG1heSB2b3RlIG9uIHRoZSBQbnl4LicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdIaXN0b3JpY2FsIEF0aGVuaWFuIGRlbW9jcmFjeSB3YXMgZGlyZWN0IGZvciBjaXRpemVucywgeWV0IGV4Y2x1ZGVkIHdvbWVuLCBtZXRpY3MsIGFuZCBlbnNsYXZlZCBwZW9wbGUuJyxcbiAgICBmYWN0aW9uQmlhczogeyBtZXJjaGFudHM6IC0xMiwgc2FpbG9yczogNiwgZmFybWVyczogMjAgfSxcbiAgICBvblBhc3M6IHsgdHJlYXN1cnk6IDYsIGZhcm1lcnM6IDEyLCBzYWlsb3JzOiA0LCBtZXJjaGFudHM6IC0xMCB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaXZpY19zaWx2ZXJfbWluZXMnLFxuICAgIHRpdGxlOiAnTGF1cmlvbiBTaWx2ZXIgTGVhc2UnLFxuICAgIGNhdGVnb3J5OiAnY2l2aWMnLFxuICAgIGNvc3Q6IDAsXG4gICAgc3VtbWFyeTogJ0F1Y3Rpb24gZnJlc2ggc2lsdmVyLW1pbmluZyBsZWFzZXMgYXQgTGF1cmlvbiB0byByZXBsZW5pc2ggdGhlIHN0YXRlIHRyZWFzdXJ5LicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdMYXVyaW9uXHUyMDE5cyBzaWx2ZXIgdmVpbnMgZnVuZGVkIGJvdGggQXRoZW5zXHUyMDE5IHRyaXJlbWUgbmF2eSBhbmQgaXRzIG1hcmJsZSBjaXZpYyBtb251bWVudHMuJyxcbiAgICBmYWN0aW9uQmlhczogeyBtZXJjaGFudHM6IDE0LCBzYWlsb3JzOiA0LCBmYXJtZXJzOiAyIH0sXG4gICAgb25QYXNzOiB7IHRyZWFzdXJ5OiAyMCwgbWVyY2hhbnRzOiA2LCBmYXJtZXJzOiAtNCwgc3BhcnRhOiA0IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NpdmljX2hhcmJvcl90YXJpZmYnLFxuICAgIHRpdGxlOiAnQWVnZWFuIFBvcnQgTGV2eScsXG4gICAgY2F0ZWdvcnk6ICdjaXZpYycsXG4gICAgY29zdDogMCxcbiAgICBzdW1tYXJ5OiAnQ29sbGVjdCBhIDIlIGN1c3RvbXMgZHV0eSBvbiBsdXh1cnkgYW1waG9yYWUgYW5kIHdpbmUgZW50ZXJpbmcgUGlyYWV1cy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnVW5saWtlIFNwYXJ0YVx1MjAxOXMgaXJvbi1iYXIgaXNvbGF0aW9uLCBBdGhlbnMgZmluYW5jZWQgZGVtb2NyYWN5IHRocm91Z2ggYnVzdGxpbmcgbWFyaXRpbWUgdGFyaWZmcy4nLFxuICAgIGZhY3Rpb25CaWFzOiB7IG1lcmNoYW50czogLTE0LCBzYWlsb3JzOiAxMCwgZmFybWVyczogMTAgfSxcbiAgICBvblBhc3M6IHsgdHJlYXN1cnk6IDE4LCBtZXJjaGFudHM6IC04LCBzYWlsb3JzOiA0LCBmYXJtZXJzOiA0IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NwYXJ0YV9sb25nX3dhbGxzJyxcbiAgICB0aXRsZTogJ1JlaW5mb3JjZSB0aGUgTG9uZyBXYWxscycsXG4gICAgY2F0ZWdvcnk6ICdzcGFydGEnLFxuICAgIGNvc3Q6IDEyLFxuICAgIHN1bW1hcnk6ICdTdHJlbmd0aGVuIHRoZSBzdG9uZSBjb3JyaWRvciBsaW5raW5nIEF0aGVucyB0byBQaXJhZXVzIGFnYWluc3QgU3BhcnRhbiBsYW5kIHNpZWdlcy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnVGhlIExvbmcgV2FsbHMgbGV0IEF0aGVucyBzdXJ2aXZlIFNwYXJ0YW4gaW52YXNpb25zIGFzIGxvbmcgYXMgaXRzIGZsZWV0IGtlcHQgZ3JhaW4gc2hpcHMgZmxvd2luZy4nLFxuICAgIGZhY3Rpb25CaWFzOiB7IG1lcmNoYW50czogOCwgc2FpbG9yczogMTIsIGZhcm1lcnM6IC02IH0sXG4gICAgb25QYXNzOiB7IHNwYXJ0YTogLTE1LCBmbGVldDogNiwgZ3JhaW46IDYsIGZhcm1lcnM6IC00IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3NwYXJ0YV9kaXBsb21hY3lfZW52b3knLFxuICAgIHRpdGxlOiAnRW52b3kgdG8gdGhlIFNwYXJ0YW4gR2Vyb3VzaWEnLFxuICAgIGNhdGVnb3J5OiAnc3BhcnRhJyxcbiAgICBjb3N0OiA2LFxuICAgIHN1bW1hcnk6ICdOZWdvdGlhdGUgYSBzZWFzb25hbCBvbGl2ZS1oYXJ2ZXN0IHRydWNlIHdpdGggU3BhcnRhXHUyMDE5cyBjb3VuY2lsIG9mIDI4IGVsZGVycy4nLFxuICAgIGhpc3RvcmljYWxOb3RlOiAnV2hpbGUgQXRoZW5zIHZvdGVkIG9wZW5seSBpbiB0aGUgQXNzZW1ibHksIFNwYXJ0YW4gcG9saWN5IHdhcyBjb250cm9sbGVkIGJ5IHR3byBraW5ncywgRXBob3JzLCBhbmQgdGhlIEdlcm91c2lhLicsXG4gICAgZmFjdGlvbkJpYXM6IHsgbWVyY2hhbnRzOiA4LCBzYWlsb3JzOiAtMTIsIGZhcm1lcnM6IDIwIH0sXG4gICAgb25QYXNzOiB7IHNwYXJ0YTogLTE0LCBncmFpbjogOCwgZmFybWVyczogMTAsIHNhaWxvcnM6IC04IH0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ25hdmFsX2Jsb2NrYWRlX3JlbGllZicsXG4gICAgdGl0bGU6ICdUcmlyZW1lIENvbnZveSBFc2NvcnQnLFxuICAgIGNhdGVnb3J5OiAnbmF2YWwnLFxuICAgIGNvc3Q6IDExLFxuICAgIHN1bW1hcnk6ICdTZW5kIGZhc3QgdHJpcmVtZXMgdG8gYnJlYWsgU3BhcnRhbi1hbGxpZWQgcHJpdmF0ZWVycyBhbmQga2VlcCBtYXJpdGltZSB0cmFkZSBvcGVuLicsXG4gICAgaGlzdG9yaWNhbE5vdGU6ICdOYXZhbCBjb25zZW5zdXMga2VwdCBBdGhlbnNcdTIwMTkgY29tbWVyY2lhbCBsaWZlbGluZXMgb3BlbiB3aGVuIGxhbmQgcm9hZHMgd2VyZSB0aHJlYXRlbmVkLicsXG4gICAgaXNOYXZhbEV4cGVkaXRpb246IHRydWUsXG4gICAgZmFjdGlvbkJpYXM6IHsgbWVyY2hhbnRzOiAxOCwgc2FpbG9yczogMTYsIGZhcm1lcnM6IC02IH0sXG4gICAgb25QYXNzOiB7IGZsZWV0OiAxNSwgZ3JhaW46IDEwLCBzcGFydGE6IC0xMCwgbWVyY2hhbnRzOiAxMCwgc2FpbG9yczogOCB9LFxuICAgIG9uRmFpbDogeyBmbGVldDogLTE0LCBncmFpbjogLTE0LCBzcGFydGE6IDE0LCBtZXJjaGFudHM6IC0xMCB9LFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IE9SQVRPUllfVEFDVElDUzogT3JhdG9yeVRhY3RpY1tdID0gW1xuICB7XG4gICAgaWQ6ICdhcHBlYWxfZGVtb3MnLFxuICAgIGxhYmVsOiAnQXBwZWFsIHRvIHRoZSBEZW1vcycsXG4gICAgY29zdDogMCxcbiAgICB3YXRlckNvc3Q6IDEsXG4gICAgZGVzYzogJ1JhbGx5IGNpdGl6ZW5zIHdobyBmYXZvciB0aGlzIGRlY3JlZSAoKzEyJSBZZXMpLicsXG4gICAgYXBwbHk6IChwb2xpY3kpID0+IHtcbiAgICAgIGxldCBiZXN0OiAnbWVyY2hhbnRzJyB8ICdzYWlsb3JzJyB8ICdmYXJtZXJzJyA9ICdtZXJjaGFudHMnO1xuICAgICAgbGV0IG1heEIgPSAtOTk5O1xuICAgICAgKFsnbWVyY2hhbnRzJywgJ3NhaWxvcnMnLCAnZmFybWVycyddIGFzIGNvbnN0KS5mb3JFYWNoKChmKSA9PiB7XG4gICAgICAgIGlmIChwb2xpY3kuZmFjdGlvbkJpYXNbZl0gPiBtYXhCKSB7XG4gICAgICAgICAgbWF4QiA9IHBvbGljeS5mYWN0aW9uQmlhc1tmXTtcbiAgICAgICAgICBiZXN0ID0gZjtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB5ZXNCb251czogMTIsXG4gICAgICAgIGZhdm9yZWRGYWN0aW9uOiBiZXN0LFxuICAgICAgICBmZWVkYmFjazogYFlvdXIgc3BlZWNoIHJhbGxpZXMgdGhlICR7YmVzdH0gb24gdGhlIFBueXggKCsxMiUgWWVzKS5gLFxuICAgICAgfTtcbiAgICB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjaXZpY19zdGlwZW5kJyxcbiAgICBsYWJlbDogJ0Fzc2VtYmx5IFN0aXBlbmQnLFxuICAgIGNvc3Q6IDgsXG4gICAgd2F0ZXJDb3N0OiAxLFxuICAgIGRlc2M6ICdQYXkgOCBEcmFjaG1hZSB0byBzd2F5IHVuZGVjaWRlZCBjaXRpemVucyAoKzE3JSBZZXMpLicsXG4gICAgYXBwbHk6ICgpID0+ICh7XG4gICAgICB5ZXNCb251czogMTcsXG4gICAgICBmZWVkYmFjazogJ0Fzc2VtYmx5IGF0dGVuZGFuY2Ugc3RpcGVuZHMgZHJhdyBlYWdlciB2b3RlcnMgKCsxNyUgWWVzKS4nLFxuICAgIH0pLFxuICB9LFxuICB7XG4gICAgaWQ6ICdzb2xvbl9sYXcnLFxuICAgIGxhYmVsOiBcIkludm9rZSBTb2xvbidzIExhd1wiLFxuICAgIGNvc3Q6IDAsXG4gICAgd2F0ZXJDb3N0OiAxLFxuICAgIGRlc2M6ICdBcHBlYWwgdG8gY29uc3RpdHV0aW9uYWwgYmFsYW5jZSAoKzEwJSBZZXMsIC0zIFNwYXJ0YW4gVGhyZWF0KS4nLFxuICAgIGFwcGx5OiAoKSA9PiAoe1xuICAgICAgeWVzQm9udXM6IDEwLFxuICAgICAgc3BhcnRhRGVsdGE6IC0zLFxuICAgICAgZmVlZGJhY2s6ICdDaXRpbmcgU29sb25cdTIwMTlzIGJhbGFuY2VkIGxhd3MgY2FsbXMgZmFjdGlvbmFsIGFuZ2VyICgrMTAlIFllcykuJyxcbiAgICB9KSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29udHJhc3Rfc3BhcnRhJyxcbiAgICBsYWJlbDogJ0NoYWxsZW5nZSBTcGFydGEnLFxuICAgIGNvc3Q6IDAsXG4gICAgd2F0ZXJDb3N0OiAxLFxuICAgIGRlc2M6ICdDb250cmFzdCBBdGhlbmlhbiBsaWJlcnR5IHdpdGggU3BhcnRhbiBvbGlnYXJjaHkgKCsxNSUgb24gTmF2YWwvU3BhcnRhLCArOCUgZWxzZSkuJyxcbiAgICBhcHBseTogKHBvbGljeSkgPT4ge1xuICAgICAgY29uc3Qgc3Ryb25nID0gcG9saWN5LmNhdGVnb3J5ID09PSAnbmF2YWwnIHx8IHBvbGljeS5jYXRlZ29yeSA9PT0gJ3NwYXJ0YSc7XG4gICAgICByZXR1cm4ge1xuICAgICAgICB5ZXNCb251czogc3Ryb25nID8gMTUgOiA4LFxuICAgICAgICBzcGFydGFEZWx0YTogLTQsXG4gICAgICAgIGZlZWRiYWNrOiBzdHJvbmdcbiAgICAgICAgICA/ICdDaXRpemVucyByb2FyIGluIGRlZmVuc2Ugb2YgQXRoZW5pYW4gbGliZXJ0eSBhZ2FpbnN0IFNwYXJ0YSAoKzE1JSBZZXMpISdcbiAgICAgICAgICA6ICdQcmlkZSBpbiBvcGVuIGRlYmF0ZSBsaWZ0cyB0aGUgQXNzZW1ibHkgKCs4JSBZZXMpLicsXG4gICAgICB9O1xuICAgIH0sXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgUE9XRVJfVkFDVVVNX0VWRU5UUzogUG93ZXJWYWN1dW1FdmVudFtdID0gW1xuICB7XG4gICAgdGl0bGU6ICdQb3dlciBWYWN1dW0gQWZ0ZXIgT3N0cmFjaXNtIScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnV2l0aCBhIHByb21pbmVudCBsZWFkZXIgZXhpbGVkIGJ5IHBvdHRlcnkgc2hhcmRzLCBhbiBhbWJpdGlvdXMgeW91bmcgZGVtYWdvZ3VlIGRlbWFuZHMgZW1lcmdlbmN5IGF1dGhvcml0eSBvdmVyIHRoZSBQbnl4IGFnZW5kYS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdTaGFyZSBDb3VuY2lsIE92ZXJzaWdodCcsXG4gICAgICAgIGRlc2M6ICdQYXkgMTAgRHJhY2htYWUgdG8gZm9ybSBhIHJvdGF0aW5nIGNpdGl6ZW4gY29tbWl0dGVlICgrNiBhbGwgZmFjdGlvbnMpLicsXG4gICAgICAgIGVmZmVjdHM6IHsgdHJlYXN1cnk6IC0xMCwgbWVyY2hhbnRzOiA2LCBzYWlsb3JzOiA2LCBmYXJtZXJzOiA2IH0sXG4gICAgICAgIHJlc3VsdFRleHQ6ICdSb3RhdGluZyBjaXRpemVuIGNvbW1pdHRlZXMgc3RlYWR5IHRoZSBBc3NlbWJseSBhbmQgY3VyYiBkZW1hZ29ndWVyeS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdMZXQgUml2YWwgRmFjdGlvbnMgQ29tcGV0ZScsXG4gICAgICAgIGRlc2M6ICdTYXZlIHNpbHZlciwgYnV0IGZpZXJjZSBkZWJhdGUgc2xvd3MgZGVmZW5zZXMgKCs4IFNwYXJ0YW4gVGhyZWF0LCArNiBUcmVhc3VyeSkuJyxcbiAgICAgICAgZWZmZWN0czogeyB0cmVhc3VyeTogNiwgc3BhcnRhOiA4LCBzYWlsb3JzOiAtNSwgZmFybWVyczogLTUgfSxcbiAgICAgICAgcmVzdWx0VGV4dDogJ0ZhY3Rpb25hbCByaXZhbHJ5IGZpbGxzIHRoZSB2b2lkOyBTcGFydGFuIHNjb3V0cyBub3RlIEF0aGVuc1x1MjAxOSBkaXN0cmFjdGlvbi4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgdGl0bGU6ICdVbmV4cGVjdGVkIExlYWRlcnNoaXAgRGVtYW5kJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdGb2xsb3dpbmcgdGhlIG9zdHJhY2lzbSwgdGhlIHZhY2F0ZWQgZmFjdGlvbiBkZW1hbmRzIGltbWVkaWF0ZSBncmFpbiBndWFyYW50ZWVzIGJlZm9yZSBjb29wZXJhdGluZyB3aXRoIHJpdmFsIGJsb2NzLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ1JlbGVhc2UgRW1lcmdlbmN5IEdyYWluJyxcbiAgICAgICAgZGVzYzogJ0Rpc3RyaWJ1dGUgMTAgR3JhaW4gZnJvbSByZXNlcnZlcyB0byByZXN0b3JlIGNpdmljIHRydXN0ICgrOCBhbGwgZmFjdGlvbnMpLicsXG4gICAgICAgIGVmZmVjdHM6IHsgZ3JhaW46IC0xMCwgbWVyY2hhbnRzOiA4LCBzYWlsb3JzOiA4LCBmYXJtZXJzOiA4IH0sXG4gICAgICAgIHJlc3VsdFRleHQ6ICdHZW5lcm91cyBncmFpbiByYXRpb25zIGhlYWwgdGhlIEFzc2VtYmx5IHJpZnQgYWZ0ZXIgdGhlIGJhbmlzaG1lbnQuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnU3RhbmQgRmlybSBvbiBQcm9jZWR1cmUnLFxuICAgICAgICBkZXNjOiAnUHJlc2VydmUgZ3JhaW4sIGJ1dCByaXZhbHMgcHJlc3MgaGFyZGVyICgrNiBGbGVldCwgLTggRmFybWVycywgLTYgU2FpbG9ycykuJyxcbiAgICAgICAgZWZmZWN0czogeyBmbGVldDogNiwgZmFybWVyczogLTgsIHNhaWxvcnM6IC02IH0sXG4gICAgICAgIHJlc3VsdFRleHQ6ICdTdHJpY3QgYWRoZXJlbmNlIHRvIEFzc2VtYmx5IHJ1bGVzIGhvbGRzIHRoZSBncmFuYXJ5LCB0aG91Z2ggdGVtcGVycyBzaW1tZXIuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBBVEhFTlNfVlNfU1BBUlRBX05PVEVTOiBzdHJpbmdbXSA9IFtcbiAgJ0RpcmVjdCBEZW1vY3JhY3k6IEFkdWx0IG1hbGUgY2l0aXplbnMgZGViYXRlZCBhbmQgdm90ZWQgZGlyZWN0bHkgb24gdGhlIFBueXhcdTIwMTRubyBlbGVjdGVkIHJlcHJlc2VudGF0aXZlcyBzdG9vZCBiZXR3ZWVuIHRoZW0gYW5kIGxhdy4nLFxuICAnU3BhcnRhbiBPbGlnYXJjaHk6IFNwYXJ0YSB2ZXN0ZWQgcG93ZXIgaW4gdHdvIGhlcmVkaXRhcnkga2luZ3MsIGZpdmUgRXBob3JzLCBhbmQgYSAyOC1lbGRlciBHZXJvdXNpYSBjaG9zZW4gZm9yIGxpZmUuJyxcbiAgJ0NpdGl6ZW5zaGlwIExpbWl0czogQXRoZW5pYW4gZGVtb2NyYWN5IHdhcyByZXZvbHV0aW9uYXJ5IHlldCBsaW1pdGVkXHUyMDE0d29tZW4sIHJlc2lkZW50IG1ldGljcywgYW5kIGVuc2xhdmVkIHBlb3BsZSBjb3VsZCBub3Qgdm90ZS4nLFxuICAnT3N0cmFjaXNtIFNhZmVndWFyZDogQXRoZW5pYW5zIHNjcmF0Y2hlZCBuYW1lcyBvbiBwb3R0ZXJ5IHNoYXJkcyAob3N0cmFrYSkgdG8gZXhpbGUgYW55IGxlYWRlciBzdXNwZWN0ZWQgb2YgYWltaW5nIGZvciB0eXJhbm55LicsXG4gICdTZWEgUG93ZXIgdnMuIExhbmQgUG93ZXI6IEF0aGVucyByZWxpZWQgb24gdHJpcmVtZSBmbGVldHMgYW5kIEJsYWNrIFNlYSBncmFpbjsgU3BhcnRhIHJlbGllZCBvbiBsYW5kIGhvcGxpdGVzIGFuZCBoZWxvdCBhZ3JpY3VsdHVyZS4nLFxuXTtcbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQVRIRU5TX1ZTX1NQQVJUQV9OT1RFUyxcbiAgT1JBVE9SWV9UQUNUSUNTLFxuICBQT0xJQ1lfUE9PTCxcbiAgUE9XRVJfVkFDVVVNX0VWRU5UUyxcbn0gZnJvbSAnLi4vZGF0YS9wb2xpY2llcyc7XG5pbXBvcnQge1xuICBGYWN0aW9uSWQsXG4gIEZhY3Rpb25TdGF0ZSxcbiAgR2FtZVNjcmVlbixcbiAgR2FtZVN0YXRlU25hcHNob3QsXG4gIFBvbGljeUNhcmQsXG4gIFBvbGljeUVmZmVjdHMsXG4gIFBvd2VyVmFjdXVtRXZlbnQsXG4gIFNlYXNvbk5hbWUsXG4gIFR1cm5QaGFzZSxcbiAgVHVyblJlc3VsdCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBTRUFTT05TOiBTZWFzb25OYW1lW10gPSBbJ1NwcmluZycsICdTdW1tZXInLCAnQXV0dW1uJywgJ1dpbnRlciddO1xuY29uc3QgTUFYX1NFQVNPTlMgPSAxMjtcbmNvbnN0IE1BWF9XQVRFUiA9IDM7XG5cbmZ1bmN0aW9uIGNsYW1wKHY6IG51bWJlciwgbG86IG51bWJlciwgaGk6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChsbywgTWF0aC5taW4oaGksIE1hdGgucm91bmQodikpKTtcbn1cblxuZnVuY3Rpb24gY3JlYXRlSW5pdGlhbEZhY3Rpb25zKCk6IFJlY29yZDxGYWN0aW9uSWQsIEZhY3Rpb25TdGF0ZT4ge1xuICByZXR1cm4ge1xuICAgIG1lcmNoYW50czoge1xuICAgICAgaWQ6ICdtZXJjaGFudHMnLFxuICAgICAgbmFtZTogJ01lcmNoYW50cycsXG4gICAgICBsZWFkZXJOYW1lOiAnTWlsb24gb2YgdGhlIERvY2tzJyxcbiAgICAgIHJvbGVEZXNjOiAnUGlyYWV1cyB0cmFkZXJzICYgbWV0aWMgY29tbWVyY2UgYWxsaWVzJyxcbiAgICAgIGNvbG9ySGV4OiAnI0U0QjQ1QycsXG4gICAgICBjb2xvckludDogMHhlNGI0NWMsXG4gICAgICBhdmF0YXJQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbGVhZGVyX21lcmNoYW50LnBuZycsXG4gICAgICBzdXBwb3J0OiA1NixcbiAgICAgIGV4aWxlZFNlYXNvbnM6IDAsXG4gICAgfSxcbiAgICBzYWlsb3JzOiB7XG4gICAgICBpZDogJ3NhaWxvcnMnLFxuICAgICAgbmFtZTogJ1NhaWxvcnMnLFxuICAgICAgbGVhZGVyTmFtZTogJ0FyaXN0b24gdGhlIE9hcnNtYW4nLFxuICAgICAgcm9sZURlc2M6ICdDaXRpemVuIHRyaXJlbWUgcm93ZXJzICh0aGV0ZXMpJyxcbiAgICAgIGNvbG9ySGV4OiAnIzJFNkY5RScsXG4gICAgICBjb2xvckludDogMHgyZTZmOWUsXG4gICAgICBhdmF0YXJQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbGVhZGVyX3NhaWxvci5wbmcnLFxuICAgICAgc3VwcG9ydDogNTgsXG4gICAgICBleGlsZWRTZWFzb25zOiAwLFxuICAgIH0sXG4gICAgZmFybWVyczoge1xuICAgICAgaWQ6ICdmYXJtZXJzJyxcbiAgICAgIG5hbWU6ICdGYXJtZXJzJyxcbiAgICAgIGxlYWRlck5hbWU6ICdEYW1vbiBvZiB0aGUgR3JvdmVzJyxcbiAgICAgIHJvbGVEZXNjOiAnQXR0aWMgbGFuZGhvbGRlcnMgJiBvbGl2ZSBncm93ZXJzJyxcbiAgICAgIGNvbG9ySGV4OiAnI0M4NUEzMicsXG4gICAgICBjb2xvckludDogMHhjODVhMzIsXG4gICAgICBhdmF0YXJQYXRoOiAnYXNzZXRzL3Nwcml0ZXMvbGVhZGVyX2Zhcm1lci5wbmcnLFxuICAgICAgc3VwcG9ydDogNTUsXG4gICAgICBleGlsZWRTZWFzb25zOiAwLFxuICAgIH0sXG4gIH07XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc25hcDogR2FtZVN0YXRlU25hcHNob3QpID0+IHZvaWQ7XG4gIHRhY3RpY1VzZWQ6IChwYXlsb2FkOiB7IHRhY3RpY0lkOiBzdHJpbmc7IGZlZWRiYWNrOiBzdHJpbmc7IHllc1BjdDogbnVtYmVyIH0pID0+IHZvaWQ7XG4gIHZvdGVSZXNvbHZlZDogKHBheWxvYWQ6IHtcbiAgICBwYXNzZWQ6IGJvb2xlYW47XG4gICAgeWVzUGN0OiBudW1iZXI7XG4gICAgaXNOYXZhbEZhaWw6IGJvb2xlYW47XG4gICAgaXNQb3B1bGlzdENyaXNpczogYm9vbGVhbjtcbiAgfSkgPT4gdm9pZDtcbiAgb3N0cmFjaXNtUmVzb2x2ZWQ6IChwYXlsb2FkOiB7IGJhbmlzaGVkOiBGYWN0aW9uSWQgfCBudWxsIH0pID0+IHZvaWQ7XG4gIHNwYXJ0YW5BbGVydDogKCkgPT4gdm9pZDtcbiAgY29pblNwZW50OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgQXNzZW1ibHlTaW0gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHByaXZhdGUgc2NyZWVuOiBHYW1lU2NyZWVuID0gJ3RpdGxlJztcbiAgcHJpdmF0ZSBwaGFzZTogVHVyblBoYXNlID0gJ2FnZW5kYSc7XG4gIHByaXZhdGUgc2Vhc29uSW5kZXggPSAxO1xuICBwcml2YXRlIHRyZWFzdXJ5ID0gNjA7XG4gIHByaXZhdGUgZ3JhaW4gPSA2NTtcbiAgcHJpdmF0ZSBmbGVldCA9IDYwO1xuICBwcml2YXRlIHNwYXJ0YSA9IDIwO1xuICBwcml2YXRlIHBvbGljeVN1cmNoYXJnZSA9IDA7XG4gIHByaXZhdGUgc3VyY2hhcmdlU2Vhc29ucyA9IDA7XG4gIHByaXZhdGUgd2F0ZXJNZWFzdXJlcyA9IE1BWF9XQVRFUjtcbiAgcHJpdmF0ZSB0YWN0aWNCb251cyA9IDA7XG4gIHByaXZhdGUgcGFzc2VkQmlsbHMgPSAwO1xuICBwcml2YXRlIG9zdHJhY2lzbXNDb3VudCA9IDA7XG4gIHByaXZhdGUgdmljdG9yeSA9IGZhbHNlO1xuICBwcml2YXRlIGVuZFJlYXNvbiA9ICcnO1xuICBwcml2YXRlIGZhY3Rpb25zOiBSZWNvcmQ8RmFjdGlvbklkLCBGYWN0aW9uU3RhdGU+ID0gY3JlYXRlSW5pdGlhbEZhY3Rpb25zKCk7XG4gIHByaXZhdGUgY3VycmVudEFnZW5kYTogUG9saWN5Q2FyZFtdID0gW107XG4gIHByaXZhdGUgc2VsZWN0ZWRQb2xpY3k6IFBvbGljeUNhcmQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB1c2VkVGFjdGljczogc3RyaW5nW10gPSBbXTtcbiAgcHJpdmF0ZSBwZW5kaW5nVmFjdXVtOiBQb3dlclZhY3V1bUV2ZW50IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgdmFjdXVtUXVldWVkID0gZmFsc2U7XG4gIHByaXZhdGUgbGFzdFJlc3VsdDogVHVyblJlc3VsdCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHVzZWRQb2xpY3lJZHMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgcHJpdmF0ZSBybmdTZWVkID0gMTMzNztcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuZGVhbEFnZW5kYSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByYW5kKCk6IG51bWJlciB7XG4gICAgdGhpcy5ybmdTZWVkID0gKHRoaXMucm5nU2VlZCAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTZWVkIC8gNDI5NDk2NzI5NjtcbiAgfVxuXG4gIHN0YXJ0TmV3VGVybShzZWVkID0gRGF0ZS5ub3coKSAmIDB4ZmZmZik6IHZvaWQge1xuICAgIHRoaXMucm5nU2VlZCA9IHNlZWQgfHwgMTMzNztcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLnBoYXNlID0gJ2FnZW5kYSc7XG4gICAgdGhpcy5zZWFzb25JbmRleCA9IDE7XG4gICAgdGhpcy50cmVhc3VyeSA9IDYwO1xuICAgIHRoaXMuZ3JhaW4gPSA2NTtcbiAgICB0aGlzLmZsZWV0ID0gNjA7XG4gICAgdGhpcy5zcGFydGEgPSAyMDtcbiAgICB0aGlzLnBvbGljeVN1cmNoYXJnZSA9IDA7XG4gICAgdGhpcy5zdXJjaGFyZ2VTZWFzb25zID0gMDtcbiAgICB0aGlzLndhdGVyTWVhc3VyZXMgPSBNQVhfV0FURVI7XG4gICAgdGhpcy50YWN0aWNCb251cyA9IDA7XG4gICAgdGhpcy5wYXNzZWRCaWxscyA9IDA7XG4gICAgdGhpcy5vc3RyYWNpc21zQ291bnQgPSAwO1xuICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgIHRoaXMuZW5kUmVhc29uID0gJyc7XG4gICAgdGhpcy5mYWN0aW9ucyA9IGNyZWF0ZUluaXRpYWxGYWN0aW9ucygpO1xuICAgIHRoaXMuc2VsZWN0ZWRQb2xpY3kgPSBudWxsO1xuICAgIHRoaXMudXNlZFRhY3RpY3MgPSBbXTtcbiAgICB0aGlzLnBlbmRpbmdWYWN1dW0gPSBudWxsO1xuICAgIHRoaXMudmFjdXVtUXVldWVkID0gZmFsc2U7XG4gICAgdGhpcy5sYXN0UmVzdWx0ID0gbnVsbDtcbiAgICB0aGlzLnVzZWRQb2xpY3lJZHMuY2xlYXIoKTtcbiAgICB0aGlzLmRlYWxBZ2VuZGEoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgZ2V0RWZmZWN0aXZlUG9saWN5Q29zdChwb2xpY3k6IFBvbGljeUNhcmQpOiBudW1iZXIge1xuICAgIGlmIChwb2xpY3kuY29zdCA8PSAwKSByZXR1cm4gMDtcbiAgICByZXR1cm4gcG9saWN5LmNvc3QgKyB0aGlzLnBvbGljeVN1cmNoYXJnZTtcbiAgfVxuXG4gIGNvbXB1dGVQcm9qZWN0ZWRZZXNQY3QocG9saWN5OiBQb2xpY3lDYXJkIHwgbnVsbCk6IG51bWJlciB7XG4gICAgaWYgKCFwb2xpY3kpIHJldHVybiA1MDtcbiAgICBjb25zdCBmTGlzdDogRmFjdGlvbklkW10gPSBbJ21lcmNoYW50cycsICdzYWlsb3JzJywgJ2Zhcm1lcnMnXTtcbiAgICBsZXQgd2VpZ2h0ZWQgPSAwO1xuICAgIGxldCB0b3RhbFdlaWdodCA9IDA7XG5cbiAgICBmb3IgKGNvbnN0IGlkIG9mIGZMaXN0KSB7XG4gICAgICBjb25zdCBmID0gdGhpcy5mYWN0aW9uc1tpZF07XG4gICAgICAvLyBFeGlsZWQgZmFjdGlvbiBoYXMgcmVkdWNlZCBjb2hlc2lvbiBvbiB0aGUgUG55eFxuICAgICAgY29uc3Qgd2VpZ2h0ID0gZi5leGlsZWRTZWFzb25zID4gMCA/IDAuNjUgOiAxLjA7XG4gICAgICBjb25zdCBmYWN0aW9uVm90ZSA9IGYuc3VwcG9ydCArIHBvbGljeS5mYWN0aW9uQmlhc1tpZF07XG4gICAgICB3ZWlnaHRlZCArPSBmYWN0aW9uVm90ZSAqIHdlaWdodDtcbiAgICAgIHRvdGFsV2VpZ2h0ICs9IHdlaWdodDtcbiAgICB9XG5cbiAgICBsZXQgcGN0ID0gd2VpZ2h0ZWQgLyB0b3RhbFdlaWdodCArIHRoaXMudGFjdGljQm9udXM7XG5cbiAgICAvLyBHcmFpbiBzaG9ydGFnZSBsb3dlcnMgbW9vZCB1bmxlc3MgcG9saWN5IGZpeGVzIGdyYWluXG4gICAgaWYgKHRoaXMuZ3JhaW4gPCAzNSAmJiBwb2xpY3kuY2F0ZWdvcnkgIT09ICdncmFpbicpIHtcbiAgICAgIHBjdCAtPSA4O1xuICAgIH1cbiAgICAvLyBDb3N0bHkgYmlsbHMgZmFjZSBza2VwdGljaXNtIGlmIHRyZWFzdXJ5IGlzIGxvd1xuICAgIGNvbnN0IGVmZkNvc3QgPSB0aGlzLmdldEVmZmVjdGl2ZVBvbGljeUNvc3QocG9saWN5KTtcbiAgICBpZiAoZWZmQ29zdCA+IHRoaXMudHJlYXN1cnkpIHtcbiAgICAgIHBjdCAtPSAyMjtcbiAgICB9IGVsc2UgaWYgKGVmZkNvc3QgPiAwICYmIHRoaXMudHJlYXN1cnkgPCAyNSkge1xuICAgICAgcGN0IC09IDg7XG4gICAgfVxuXG4gICAgcmV0dXJuIGNsYW1wKHBjdCwgOCwgOTUpO1xuICB9XG5cbiAgcHJpdmF0ZSBkZWFsQWdlbmRhKCk6IHZvaWQge1xuICAgIGNvbnN0IHBpY2tGcm9tID0gKHByZWRpY2F0ZTogKHA6IFBvbGljeUNhcmQpID0+IGJvb2xlYW4sIGV4Y2x1ZGU6IFNldDxzdHJpbmc+KTogUG9saWN5Q2FyZCA9PiB7XG4gICAgICBsZXQgY2FuZGlkYXRlcyA9IFBPTElDWV9QT09MLmZpbHRlcihcbiAgICAgICAgKHApID0+IHByZWRpY2F0ZShwKSAmJiAhZXhjbHVkZS5oYXMocC5pZCkgJiYgIXRoaXMudXNlZFBvbGljeUlkcy5oYXMocC5pZClcbiAgICAgICk7XG4gICAgICBpZiAoY2FuZGlkYXRlcy5sZW5ndGggPT09IDApIHtcbiAgICAgICAgY2FuZGlkYXRlcyA9IFBPTElDWV9QT09MLmZpbHRlcigocCkgPT4gcHJlZGljYXRlKHApICYmICFleGNsdWRlLmhhcyhwLmlkKSk7XG4gICAgICB9XG4gICAgICBjb25zdCBpZHggPSBNYXRoLmZsb29yKHRoaXMucmFuZCgpICogY2FuZGlkYXRlcy5sZW5ndGgpO1xuICAgICAgcmV0dXJuIGNhbmRpZGF0ZXNbaWR4XSA/PyBQT0xJQ1lfUE9PTFswXTtcbiAgICB9O1xuXG4gICAgY29uc3QgY2hvc2VuSWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgY29uc3QgY2FyZDEgPSBwaWNrRnJvbSgocCkgPT4gcC5jYXRlZ29yeSA9PT0gJ25hdmFsJyB8fCBwLmNhdGVnb3J5ID09PSAnc3BhcnRhJywgY2hvc2VuSWRzKTtcbiAgICBjaG9zZW5JZHMuYWRkKGNhcmQxLmlkKTtcbiAgICBjb25zdCBjYXJkMiA9IHBpY2tGcm9tKChwKSA9PiBwLmNhdGVnb3J5ID09PSAnZ3JhaW4nIHx8IHAuY2F0ZWdvcnkgPT09ICdjaXZpYycsIGNob3Nlbklkcyk7XG4gICAgY2hvc2VuSWRzLmFkZChjYXJkMi5pZCk7XG4gICAgY29uc3QgY2FyZDMgPSBwaWNrRnJvbShcbiAgICAgIChwKSA9PiBwLmNhdGVnb3J5ID09PSAnZmVzdGl2YWwnIHx8IHAuY2F0ZWdvcnkgPT09ICdjaXZpYycgfHwgcC5jYXRlZ29yeSA9PT0gJ25hdmFsJyxcbiAgICAgIGNob3Nlbklkc1xuICAgICk7XG4gICAgY2hvc2VuSWRzLmFkZChjYXJkMy5pZCk7XG5cbiAgICB0aGlzLmN1cnJlbnRBZ2VuZGEgPSBbY2FyZDEsIGNhcmQyLCBjYXJkM107XG4gIH1cblxuICBzZWxlY3RQb2xpY3koaW5kZXg6IG51bWJlcik6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdhZ2VuZGEnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgY2FyZCA9IHRoaXMuY3VycmVudEFnZW5kYVtpbmRleF07XG4gICAgaWYgKCFjYXJkKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5zZWxlY3RlZFBvbGljeSA9IGNhcmQ7XG4gICAgdGhpcy5waGFzZSA9ICdkZWxpYmVyYXRpb24nO1xuICAgIHRoaXMud2F0ZXJNZWFzdXJlcyA9IE1BWF9XQVRFUjtcbiAgICB0aGlzLnRhY3RpY0JvbnVzID0gMDtcbiAgICB0aGlzLnVzZWRUYWN0aWNzID0gW107XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGJhY2tUb0FnZW5kYSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBoYXNlICE9PSAnZGVsaWJlcmF0aW9uJykgcmV0dXJuO1xuICAgIGlmICh0aGlzLnVzZWRUYWN0aWNzLmxlbmd0aCA+IDApIHJldHVybjsgLy8gQWxyZWFkeSBjb21taXR0ZWQgc3BlYWtpbmcgdGltZVxuICAgIHRoaXMuc2VsZWN0ZWRQb2xpY3kgPSBudWxsO1xuICAgIHRoaXMucGhhc2UgPSAnYWdlbmRhJztcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgdXNlVGFjdGljKHRhY3RpY0lkOiBzdHJpbmcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBoYXNlICE9PSAnZGVsaWJlcmF0aW9uJyB8fCAhdGhpcy5zZWxlY3RlZFBvbGljeSkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCB0YWN0aWMgPSBPUkFUT1JZX1RBQ1RJQ1MuZmluZCgodCkgPT4gdC5pZCA9PT0gdGFjdGljSWQpO1xuICAgIGlmICghdGFjdGljKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMudXNlZFRhY3RpY3MuaW5jbHVkZXModGFjdGljLmlkKSkgcmV0dXJuIGZhbHNlO1xuICAgIGlmICh0aGlzLndhdGVyTWVhc3VyZXMgPCB0YWN0aWMud2F0ZXJDb3N0KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRhY3RpYy5jb3N0ID4gMCAmJiB0aGlzLnRyZWFzdXJ5IDwgdGFjdGljLmNvc3QpIHJldHVybiBmYWxzZTtcblxuICAgIHRoaXMud2F0ZXJNZWFzdXJlcyAtPSB0YWN0aWMud2F0ZXJDb3N0O1xuICAgIGlmICh0YWN0aWMuY29zdCA+IDApIHtcbiAgICAgIHRoaXMudHJlYXN1cnkgPSBjbGFtcCh0aGlzLnRyZWFzdXJ5IC0gdGFjdGljLmNvc3QsIDAsIDEwMCk7XG4gICAgICB0aGlzLmVtaXQoJ2NvaW5TcGVudCcpO1xuICAgIH1cblxuICAgIGNvbnN0IHJlcyA9IHRhY3RpYy5hcHBseSh0aGlzLnNlbGVjdGVkUG9saWN5KTtcbiAgICB0aGlzLnRhY3RpY0JvbnVzICs9IHJlcy55ZXNCb251cztcbiAgICBpZiAocmVzLnNwYXJ0YURlbHRhKSB7XG4gICAgICB0aGlzLnNwYXJ0YSA9IGNsYW1wKHRoaXMuc3BhcnRhICsgcmVzLnNwYXJ0YURlbHRhLCAwLCAxMDApO1xuICAgIH1cbiAgICBpZiAocmVzLmZhdm9yZWRGYWN0aW9uKSB7XG4gICAgICB0aGlzLmZhY3Rpb25zW3Jlcy5mYXZvcmVkRmFjdGlvbl0uc3VwcG9ydCA9IGNsYW1wKFxuICAgICAgICB0aGlzLmZhY3Rpb25zW3Jlcy5mYXZvcmVkRmFjdGlvbl0uc3VwcG9ydCArIDMsXG4gICAgICAgIDAsXG4gICAgICAgIDEwMFxuICAgICAgKTtcbiAgICB9XG4gICAgdGhpcy51c2VkVGFjdGljcy5wdXNoKHRhY3RpYy5pZCk7XG5cbiAgICBjb25zdCB5ZXNQY3QgPSB0aGlzLmNvbXB1dGVQcm9qZWN0ZWRZZXNQY3QodGhpcy5zZWxlY3RlZFBvbGljeSk7XG4gICAgdGhpcy5lbWl0KCd0YWN0aWNVc2VkJywgeyB0YWN0aWNJZDogdGFjdGljLmlkLCBmZWVkYmFjazogcmVzLmZlZWRiYWNrLCB5ZXNQY3QgfSk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIGNhbGxWb3RlKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMucGhhc2UgIT09ICdkZWxpYmVyYXRpb24nIHx8ICF0aGlzLnNlbGVjdGVkUG9saWN5KSB7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIGNvbnN0IHBvbGljeSA9IHRoaXMuc2VsZWN0ZWRQb2xpY3k7XG4gICAgY29uc3QgeWVzUGN0ID0gdGhpcy5jb21wdXRlUHJvamVjdGVkWWVzUGN0KHBvbGljeSk7XG4gICAgLy8gU2xpZ2h0IHJlYWxpc3RpYyBhc3NlbWJseSBzd2luZyAoLTMuLiszJSlcbiAgICBjb25zdCBzd2luZyA9IE1hdGgucm91bmQoKHRoaXMucmFuZCgpIC0gMC41KSAqIDYpO1xuICAgIGNvbnN0IGZpbmFsWWVzID0gY2xhbXAoeWVzUGN0ICsgc3dpbmcsIDUsIDk2KTtcbiAgICBjb25zdCBwYXNzZWQgPSBmaW5hbFllcyA+PSA1MDtcblxuICAgIGxldCBpc05hdmFsRmFpbCA9IGZhbHNlO1xuICAgIGxldCBpc1BvcHVsaXN0Q3Jpc2lzID0gZmFsc2U7XG4gICAgbGV0IGhlYWRsaW5lID0gJyc7XG4gICAgbGV0IGRldGFpbHMgPSAnJztcblxuICAgIHRoaXMudXNlZFBvbGljeUlkcy5hZGQocG9saWN5LmlkKTtcbiAgICBpZiAodGhpcy51c2VkUG9saWN5SWRzLnNpemUgPiAxMSkge1xuICAgICAgdGhpcy51c2VkUG9saWN5SWRzLmNsZWFyKCk7XG4gICAgfVxuXG4gICAgaWYgKHBhc3NlZCkge1xuICAgICAgdGhpcy5wYXNzZWRCaWxscysrO1xuICAgICAgY29uc3QgZWZmQ29zdCA9IHRoaXMuZ2V0RWZmZWN0aXZlUG9saWN5Q29zdChwb2xpY3kpO1xuICAgICAgdGhpcy50cmVhc3VyeSA9IGNsYW1wKHRoaXMudHJlYXN1cnkgLSBlZmZDb3N0LCAwLCAxMDApO1xuICAgICAgdGhpcy5hcHBseUVmZmVjdHMocG9saWN5Lm9uUGFzcyk7XG5cbiAgICAgIGhlYWRsaW5lID0gYERlY3JlZSBQYXNzZWQgKCR7ZmluYWxZZXN9JSBZRVMpOiAke3BvbGljeS50aXRsZX1gO1xuICAgICAgZGV0YWlscyA9IGVmZkNvc3QgPiAwID8gYFNwZW50ICR7ZWZmQ29zdH0gRHJhY2htYWUuIGAgOiAnTm8gVHJlYXN1cnkgb3V0bGF5LiAnO1xuXG4gICAgICAvLyBTaG9ydC10ZXJtIHBvcHVsaXN0IHNwZW5kaW5nIHdpdGhvdXQgZ3JhaW4gc2VjdXJpdHkgY29sbGFwc2VzIHRyZWFzdXJ5IVxuICAgICAgaWYgKHBvbGljeS5pc1BvcHVsaXN0ICYmIHRoaXMuZ3JhaW4gPCA0MCkge1xuICAgICAgICBpc1BvcHVsaXN0Q3Jpc2lzID0gdHJ1ZTtcbiAgICAgICAgdGhpcy50cmVhc3VyeSA9IGNsYW1wKHRoaXMudHJlYXN1cnkgLSAxOCwgMCwgMTAwKTtcbiAgICAgICAgZGV0YWlscyArPVxuICAgICAgICAgICdDUklTSVM6IFBvcHVsaXN0IGZlc3RpdmFsIHNwZW5kaW5nIGR1cmluZyBsb3cgR3JhaW4gU2VjdXJpdHkgdHJpZ2dlcmVkIGVtZXJnZW5jeSBmb29kIGJhaWxvdXRzICgtMTggZXh0cmEgRHJhY2htYWUpISc7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBkZXRhaWxzICs9IHBvbGljeS5zdW1tYXJ5O1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBoZWFkbGluZSA9IGBEZWNyZWUgUmVqZWN0ZWQgKCR7ZmluYWxZZXN9JSBZRVMpOiAke3BvbGljeS50aXRsZX1gO1xuICAgICAgaWYgKHBvbGljeS5pc05hdmFsRXhwZWRpdGlvbikge1xuICAgICAgICBpc05hdmFsRmFpbCA9IHRydWU7XG4gICAgICAgIHRoaXMuYXBwbHlFZmZlY3RzKFxuICAgICAgICAgIHBvbGljeS5vbkZhaWwgPz8geyBmbGVldDogLTE0LCBncmFpbjogLTE0LCBzcGFydGE6IDE1LCBtZXJjaGFudHM6IC04LCBzYWlsb3JzOiAtOCB9XG4gICAgICAgICk7XG4gICAgICAgIGRldGFpbHMgPVxuICAgICAgICAgICdTUEFSVEFOIEFEVkFOQ0U6IFdpdGggdGhlIG5hdmFsIGV4cGVkaXRpb24gdm90ZWQgZG93biwgbWFyaXRpbWUgdHJhZGUgaXMgYmxvY2tlZCBhbmQgU3BhcnRhIHNlaXplcyBrZXkgbGFuZCBncmFpbiByb3V0ZXMgKC0xNCBGbGVldCwgLTE0IEdyYWluLCArMTUgU3BhcnRhbiBUaHJlYXQpISc7XG4gICAgICAgIHRoaXMuZW1pdCgnc3BhcnRhbkFsZXJ0Jyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBNaWxkIGZydXN0cmF0aW9uIHdoZW4gYSBiaWxsIGZhaWxzXG4gICAgICAgIHRoaXMuc3BhcnRhID0gY2xhbXAodGhpcy5zcGFydGEgKyA0LCAwLCAxMDApO1xuICAgICAgICBkZXRhaWxzID1cbiAgICAgICAgICAnVGhlIEFzc2VtYmx5IGRlY2xpbmVkIHRoZSBwcm9wb3NhbDsgcml2YWwgYmxvY3MgbXVybXVyIHdoaWxlIFNwYXJ0YSB3YXRjaGVzIEF0aGVucyBkZWJhdGUgKCs0IFNwYXJ0YW4gVGhyZWF0KS4nO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFNlYXNvbmFsIGJhc2VsaW5lIHVwa2VlcCAoZ3JhaW4gY29uc3VtcHRpb24gKyBtb2Rlc3QgcG9ydCB0YXhlcylcbiAgICBjb25zdCBwb3J0VGF4ID0gTWF0aC5yb3VuZCh0aGlzLmZsZWV0ICogMC4xMik7XG4gICAgdGhpcy50cmVhc3VyeSA9IGNsYW1wKHRoaXMudHJlYXN1cnkgKyBwb3J0VGF4LCAwLCAxMDApO1xuICAgIHRoaXMuZ3JhaW4gPSBjbGFtcCh0aGlzLmdyYWluIC0gNiwgMCwgMTAwKTtcblxuICAgIC8vIFNwYXJ0YW4gcHJlc3N1cmUgcmlzZXMgZ2VudGx5IGlmIGZsZWV0IGlzIHdlYWtcbiAgICBpZiAodGhpcy5mbGVldCA8IDQwKSB7XG4gICAgICB0aGlzLnNwYXJ0YSA9IGNsYW1wKHRoaXMuc3BhcnRhICsgNSwgMCwgMTAwKTtcbiAgICB9XG5cbiAgICB0aGlzLmxhc3RSZXN1bHQgPSB7XG4gICAgICBiYWRnZVRleHQ6IHBhc3NlZCA/ICdQYXNzZWQgYnkgdGhlIERlbW9zJyA6ICdWb3RlZCBEb3duJyxcbiAgICAgIGJhZGdlVHlwZTogcGFzc2VkID8gJ3Bhc3MnIDogJ2ZhaWwnLFxuICAgICAgaGVhZGxpbmUsXG4gICAgICBkZXRhaWxzLFxuICAgICAgY2l2aWNOb3RlOiBwb2xpY3kuaGlzdG9yaWNhbE5vdGUsXG4gICAgICB5ZXNQY3Q6IGZpbmFsWWVzLFxuICAgIH07XG5cbiAgICB0aGlzLnBoYXNlID0gJ3Jlc3VsdCc7XG4gICAgdGhpcy5lbWl0KCd2b3RlUmVzb2x2ZWQnLCB7IHBhc3NlZCwgeWVzUGN0OiBmaW5hbFllcywgaXNOYXZhbEZhaWwsIGlzUG9wdWxpc3RDcmlzaXMgfSk7XG5cbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICByZXNvbHZlT3N0cmFjaXNtKHRhcmdldDogRmFjdGlvbklkIHwgJ2RlZmVuZCcpOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBoYXNlICE9PSAnb3N0cmFjaXNtJykgcmV0dXJuIGZhbHNlO1xuXG4gICAgbGV0IGJhbmlzaGVkOiBGYWN0aW9uSWQgfCBudWxsID0gbnVsbDtcbiAgICBpZiAodGFyZ2V0ICE9PSAnZGVmZW5kJykge1xuICAgICAgYmFuaXNoZWQgPSB0YXJnZXQ7XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIERlZmVuZGluZyBjb3N0cyA2IERyYWNobWFlIHRvIGNhbG0gdGhlIGNyb3dkOyBpZiBhIGZhY3Rpb24gaXMgZXh0cmVtZWx5IHBvbGFyaXplZCAoPDM1KSwgaXQgbWF5IHN0aWxsIGJlIG9zdHJhY2l6ZWRcbiAgICAgIHRoaXMudHJlYXN1cnkgPSBjbGFtcCh0aGlzLnRyZWFzdXJ5IC0gNiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuZW1pdCgnY29pblNwZW50Jyk7XG4gICAgfVxuXG4gICAgaWYgKGJhbmlzaGVkKSB7XG4gICAgICB0aGlzLm9zdHJhY2lzbXNDb3VudCsrO1xuICAgICAgY29uc3QgZiA9IHRoaXMuZmFjdGlvbnNbYmFuaXNoZWRdO1xuICAgICAgZi5leGlsZWRTZWFzb25zID0gMjtcbiAgICAgIGYuc3VwcG9ydCA9IGNsYW1wKGYuc3VwcG9ydCAtIDE0LCAxMCwgMTAwKTtcblxuICAgICAgLy8gUml2YWwgZmFjdGlvbnMgZ2FpbiBpbmZsdWVuY2VcbiAgICAgIChbJ21lcmNoYW50cycsICdzYWlsb3JzJywgJ2Zhcm1lcnMnXSBhcyBGYWN0aW9uSWRbXSkuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgICAgaWYgKGlkICE9PSBiYW5pc2hlZCkge1xuICAgICAgICAgIHRoaXMuZmFjdGlvbnNbaWRdLnN1cHBvcnQgPSBjbGFtcCh0aGlzLmZhY3Rpb25zW2lkXS5zdXBwb3J0ICsgMTAsIDAsIDEwMCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuXG4gICAgICAvLyBQb2xpY3kgY29zdHMgdGVtcG9yYXJpbHkgaW5jcmVhc2VcbiAgICAgIHRoaXMucG9saWN5U3VyY2hhcmdlID0gNjtcbiAgICAgIHRoaXMuc3VyY2hhcmdlU2Vhc29ucyA9IDI7XG4gICAgICAvLyBQb3dlciB2YWN1dW0gY3JlYXRlcyB1bmV4cGVjdGVkIGxlYWRlcnNoaXAgZGVtYW5kIG5leHQgc2Vhc29uXG4gICAgICB0aGlzLnZhY3V1bVF1ZXVlZCA9IHRydWU7XG5cbiAgICAgIHRoaXMubGFzdFJlc3VsdCA9IHtcbiAgICAgICAgYmFkZ2VUZXh0OiAnT3N0cmFjaXNtIEVuYWN0ZWQnLFxuICAgICAgICBiYWRnZVR5cGU6ICdvc3RyYWNpc20nLFxuICAgICAgICBoZWFkbGluZTogYCR7Zi5sZWFkZXJOYW1lfSAoJHtmLm5hbWV9KSBCYW5pc2hlZCBmb3IgMTAgWWVhcnMhYCxcbiAgICAgICAgZGV0YWlsczpcbiAgICAgICAgICAnUml2YWwgZmFjdGlvbnMgZ2FpbiArMTAgaW5mbHVlbmNlLCBwb2xpY3kgY29zdHMgcmlzZSBieSArNiBEcmFjaG1hZSBmb3IgMiBzZWFzb25zLCBhbmQgYSBwb3dlciB2YWN1dW0gbG9vbXMgbmV4dCBzZWFzb24uJyxcbiAgICAgICAgY2l2aWNOb3RlOlxuICAgICAgICAgICdBdGhlbmlhbiBPc3RyYWNpc20gZXhpbGVkIG92ZXJseSBkb21pbmFudCBsZWFkZXJzIGJ5IHBvdHRlcnkgc2hhcmQgKG9zdHJha29uKSB2b3RlXHUyMDE0cHJvdGVjdGluZyBkZW1vY3JhY3ksIHlldCByaXNraW5nIHN1ZGRlbiBpbnN0YWJpbGl0eS4nLFxuICAgICAgfTtcbiAgICB9IGVsc2Uge1xuICAgICAgKFsnbWVyY2hhbnRzJywgJ3NhaWxvcnMnLCAnZmFybWVycyddIGFzIEZhY3Rpb25JZFtdKS5mb3JFYWNoKChpZCkgPT4ge1xuICAgICAgICB0aGlzLmZhY3Rpb25zW2lkXS5zdXBwb3J0ID0gY2xhbXAodGhpcy5mYWN0aW9uc1tpZF0uc3VwcG9ydCArIDQsIDAsIDEwMCk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMubGFzdFJlc3VsdCA9IHtcbiAgICAgICAgYmFkZ2VUZXh0OiAnT3N0cmFjaXNtIEF2ZXJ0ZWQnLFxuICAgICAgICBiYWRnZVR5cGU6ICdwYXNzJyxcbiAgICAgICAgaGVhZGxpbmU6ICdObyBDaXRpemVuIEJhbmlzaGVkIFRoaXMgWWVhcicsXG4gICAgICAgIGRldGFpbHM6XG4gICAgICAgICAgJ1lvdXIgNiBEcmFjaG1hZSBjaXZpYyBjb25jaWxpYXRpb24gcGFjaWZpZWQgdGhlIEFzc2VtYmx5LiBBbGwgZmFjdGlvbnMgZ2FpbiArNCBzdXBwb3J0IGFuZCBwb2xpY3kgY29zdHMgcmVtYWluIHN0ZWFkeS4nLFxuICAgICAgICBjaXZpY05vdGU6XG4gICAgICAgICAgJ1VubGlrZSBTcGFydGFcdTIwMTlzIHNlY3JldGl2ZSBFcGhvcnMsIEF0aGVucyByZXF1aXJlZCA2LDAwMCBjaXRpemVuIG9zdHJha2Egc2hhcmRzIGJlZm9yZSBiYW5pc2hpbmcgYW55IHN0YXRlc21hbi4nLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICB0aGlzLnBoYXNlID0gJ3Jlc3VsdCc7XG4gICAgdGhpcy5lbWl0KCdvc3RyYWNpc21SZXNvbHZlZCcsIHsgYmFuaXNoZWQgfSk7XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcmVzb2x2ZVdhZ2VEZW1hbmQocGF5RXh0cmE6IGJvb2xlYW4pOiBib29sZWFuIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBoYXNlICE9PSAnd2FnZV9kZW1hbmQnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHBheUV4dHJhKSB7XG4gICAgICB0aGlzLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy50cmVhc3VyeSAtIDgsIDAsIDEwMCk7XG4gICAgICB0aGlzLmZhY3Rpb25zLnNhaWxvcnMuc3VwcG9ydCA9IGNsYW1wKHRoaXMuZmFjdGlvbnMuc2FpbG9ycy5zdXBwb3J0ICsgNiwgMCwgMTAwKTtcbiAgICAgIHRoaXMuZW1pdCgnY29pblNwZW50Jyk7XG4gICAgICB0aGlzLmxhc3RSZXN1bHQgPSB7XG4gICAgICAgIGJhZGdlVGV4dDogJ1dhZ2VzIEdyYW50ZWQnLFxuICAgICAgICBiYWRnZVR5cGU6ICdwYXNzJyxcbiAgICAgICAgaGVhZGxpbmU6ICdTYWlsb3IgT2Fyc21lbiBQYWlkIEhpZ2hlciBSYXRpb25zICgtOCBEcmFjaG1hZSknLFxuICAgICAgICBkZXRhaWxzOiAnVGhlIHRyaXJlbWUgY3Jld3Mgc3RheSBhdCB0aGVpciBvYXJzIGRlc3BpdGUgdGhlIGdyYWluIHNob3J0YWdlICgrNiBTYWlsb3JzKS4nLFxuICAgICAgICBjaXZpY05vdGU6XG4gICAgICAgICAgJ1Bvb3JlciBBdGhlbmlhbiBjaXRpemVucyAodGhldGVzKSByb3dlZCB0aGUgZmxlZXQ7IGR1cmluZyBncmFpbiBzaG9ydGFnZXMgdGhlaXIgbGV2ZXJhZ2UgYXQgdGhlIFBueXggc3VyZ2VkLicsXG4gICAgICB9O1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmZsZWV0ID0gY2xhbXAodGhpcy5mbGVldCAtIDE0LCAwLCAxMDApO1xuICAgICAgdGhpcy5mYWN0aW9ucy5zYWlsb3JzLnN1cHBvcnQgPSBjbGFtcCh0aGlzLmZhY3Rpb25zLnNhaWxvcnMuc3VwcG9ydCAtIDEyLCAwLCAxMDApO1xuICAgICAgdGhpcy5zcGFydGEgPSBjbGFtcCh0aGlzLnNwYXJ0YSArIDYsIDAsIDEwMCk7XG4gICAgICB0aGlzLmVtaXQoJ3NwYXJ0YW5BbGVydCcpO1xuICAgICAgdGhpcy5sYXN0UmVzdWx0ID0ge1xuICAgICAgICBiYWRnZVRleHQ6ICdGbGVldCBVbnJlc3QnLFxuICAgICAgICBiYWRnZVR5cGU6ICdmYWlsJyxcbiAgICAgICAgaGVhZGxpbmU6ICdTYWlsb3JzIFN0cmlrZSBPdmVyIEdyYWluIFNob3J0YWdlIScsXG4gICAgICAgIGRldGFpbHM6XG4gICAgICAgICAgJ1JlZnVzaW5nIGhpZ2hlciB3YWdlcyBsZWF2ZXMgdHJpcmVtZXMgdW5kZXJtYW5uZWQgKC0xNCBGbGVldCwgLTEyIFNhaWxvcnMsICs2IFNwYXJ0YW4gVGhyZWF0KS4nLFxuICAgICAgICBjaXZpY05vdGU6XG4gICAgICAgICAgJ1dpdGhvdXQgbG95YWwgY2l0aXplbiByb3dlcnMsIEF0aGVuc1x1MjAxOSBuYXZhbCBlZGdlIG92ZXIgU3BhcnRhIHF1aWNrbHkgZXJvZGVzLicsXG4gICAgICB9O1xuICAgIH1cblxuICAgIHRoaXMucGhhc2UgPSAnYWdlbmRhJztcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICByZXNvbHZlUG93ZXJWYWN1dW0oY2hvaWNlSW5kZXg6IDAgfCAxKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5waGFzZSAhPT0gJ3Bvd2VyX3ZhY3V1bScgfHwgIXRoaXMucGVuZGluZ1ZhY3V1bSkge1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICBjb25zdCBjaG9pY2UgPSB0aGlzLnBlbmRpbmdWYWN1dW0uY2hvaWNlc1tjaG9pY2VJbmRleF07XG4gICAgdGhpcy5hcHBseUVmZmVjdHMoY2hvaWNlLmVmZmVjdHMpO1xuICAgIHRoaXMubGFzdFJlc3VsdCA9IHtcbiAgICAgIGJhZGdlVGV4dDogJ1Bvd2VyIFZhY3V1bSBBbnN3ZXJlZCcsXG4gICAgICBiYWRnZVR5cGU6ICdvc3RyYWNpc20nLFxuICAgICAgaGVhZGxpbmU6IHRoaXMucGVuZGluZ1ZhY3V1bS50aXRsZSxcbiAgICAgIGRldGFpbHM6IGNob2ljZS5yZXN1bHRUZXh0LFxuICAgICAgY2l2aWNOb3RlOlxuICAgICAgICAnQmFuaXNoaW5nIGEgZmFjdGlvbiBsZWFkZXIgY2xlYXJlZCBvbmUgdGhyZWF0LCBidXQgZGlyZWN0IGRlbW9jcmFjeSBjb25zdGFudGx5IGhhZCB0byBtYW5hZ2UgYW1iaXRpb3VzIG5ld2NvbWVycy4nLFxuICAgIH07XG4gICAgdGhpcy5wZW5kaW5nVmFjdXVtID0gbnVsbDtcbiAgICB0aGlzLnBoYXNlID0gJ2FnZW5kYSc7XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgbmV4dFR1cm4oKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5waGFzZSAhPT0gJ3Jlc3VsdCcpIHJldHVybiBmYWxzZTtcblxuICAgIGlmICh0aGlzLnNlYXNvbkluZGV4ID49IE1BWF9TRUFTT05TKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgIHRydWUsXG4gICAgICAgICdUaHJlZSBmdWxsIHllYXJzIGNvbXBsZXRlISBBdGhlbnNcdTIwMTkgRGlyZWN0IERlbW9jcmFjeSBlbmR1cmVkIHRocm91Z2ggb3BlbiBkZWJhdGUsIGNpdmljIGJhbGFuY2UsIGFuZCBtYXJpdGltZSB2aWdpbGFuY2UuJ1xuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICB0aGlzLnNlYXNvbkluZGV4Kys7XG4gICAgdGhpcy5zZWxlY3RlZFBvbGljeSA9IG51bGw7XG4gICAgdGhpcy51c2VkVGFjdGljcyA9IFtdO1xuICAgIHRoaXMudGFjdGljQm9udXMgPSAwO1xuICAgIHRoaXMud2F0ZXJNZWFzdXJlcyA9IE1BWF9XQVRFUjtcblxuICAgIC8vIFRpY2sgZG93biBleGlsZSB0aW1lcnMgYW5kIHBvbGljeSBjb3N0IHN1cmNoYXJnZVxuICAgIChbJ21lcmNoYW50cycsICdzYWlsb3JzJywgJ2Zhcm1lcnMnXSBhcyBGYWN0aW9uSWRbXSkuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgIGlmICh0aGlzLmZhY3Rpb25zW2lkXS5leGlsZWRTZWFzb25zID4gMCkge1xuICAgICAgICB0aGlzLmZhY3Rpb25zW2lkXS5leGlsZWRTZWFzb25zLS07XG4gICAgICB9XG4gICAgfSk7XG4gICAgaWYgKHRoaXMuc3VyY2hhcmdlU2Vhc29ucyA+IDApIHtcbiAgICAgIHRoaXMuc3VyY2hhcmdlU2Vhc29ucy0tO1xuICAgICAgaWYgKHRoaXMuc3VyY2hhcmdlU2Vhc29ucyA9PT0gMCkge1xuICAgICAgICB0aGlzLnBvbGljeVN1cmNoYXJnZSA9IDA7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQW5udWFsIE9zdHJhY2lzbSBldmVyeSA0dGggc2Vhc29uIChTZWFzb25zIDQsIDgsIDEyKVxuICAgIGlmICh0aGlzLnNlYXNvbkluZGV4ICUgNCA9PT0gMCkge1xuICAgICAgdGhpcy5waGFzZSA9ICdvc3RyYWNpc20nO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHRoaXMuZGVhbEFnZW5kYSgpO1xuXG4gICAgLy8gQ2hlY2sgUG93ZXIgVmFjdXVtIGZpcnN0IGlmIGFuIG9zdHJhY2lzbSBqdXN0IG9jY3VycmVkXG4gICAgaWYgKHRoaXMudmFjdXVtUXVldWVkKSB7XG4gICAgICB0aGlzLnZhY3V1bVF1ZXVlZCA9IGZhbHNlO1xuICAgICAgY29uc3QgaWR4ID0gTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIFBPV0VSX1ZBQ1VVTV9FVkVOVFMubGVuZ3RoKTtcbiAgICAgIHRoaXMucGVuZGluZ1ZhY3V1bSA9IFBPV0VSX1ZBQ1VVTV9FVkVOVFNbaWR4XSA/PyBQT1dFUl9WQUNVVU1fRVZFTlRTWzBdO1xuICAgICAgdGhpcy5waGFzZSA9ICdwb3dlcl92YWN1dW0nO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIC8vIENoZWNrIEdyYWluIFNob3J0YWdlIFNhaWxvciBXYWdlIERlbWFuZFxuICAgIGlmICh0aGlzLmdyYWluIDwgMzUpIHtcbiAgICAgIHRoaXMucGhhc2UgPSAnd2FnZV9kZW1hbmQnO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIHRoaXMucGhhc2UgPSAnYWdlbmRhJztcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseUVmZmVjdHMoZTogUG9saWN5RWZmZWN0cyk6IHZvaWQge1xuICAgIGlmIChlLnRyZWFzdXJ5KSB0aGlzLnRyZWFzdXJ5ID0gY2xhbXAodGhpcy50cmVhc3VyeSArIGUudHJlYXN1cnksIDAsIDEwMCk7XG4gICAgaWYgKGUuZ3JhaW4pIHRoaXMuZ3JhaW4gPSBjbGFtcCh0aGlzLmdyYWluICsgZS5ncmFpbiwgMCwgMTAwKTtcbiAgICBpZiAoZS5mbGVldCkgdGhpcy5mbGVldCA9IGNsYW1wKHRoaXMuZmxlZXQgKyBlLmZsZWV0LCAwLCAxMDApO1xuICAgIGlmIChlLnNwYXJ0YSkgdGhpcy5zcGFydGEgPSBjbGFtcCh0aGlzLnNwYXJ0YSArIGUuc3BhcnRhLCAwLCAxMDApO1xuICAgIGlmIChlLm1lcmNoYW50cykge1xuICAgICAgdGhpcy5mYWN0aW9ucy5tZXJjaGFudHMuc3VwcG9ydCA9IGNsYW1wKHRoaXMuZmFjdGlvbnMubWVyY2hhbnRzLnN1cHBvcnQgKyBlLm1lcmNoYW50cywgMCwgMTAwKTtcbiAgICB9XG4gICAgaWYgKGUuc2FpbG9ycykge1xuICAgICAgdGhpcy5mYWN0aW9ucy5zYWlsb3JzLnN1cHBvcnQgPSBjbGFtcCh0aGlzLmZhY3Rpb25zLnNhaWxvcnMuc3VwcG9ydCArIGUuc2FpbG9ycywgMCwgMTAwKTtcbiAgICB9XG4gICAgaWYgKGUuZmFybWVycykge1xuICAgICAgdGhpcy5mYWN0aW9ucy5mYXJtZXJzLnN1cHBvcnQgPSBjbGFtcCh0aGlzLmZhY3Rpb25zLmZhcm1lcnMuc3VwcG9ydCArIGUuZmFybWVycywgMCwgMTAwKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNoZWNrRW5kQ29uZGl0aW9ucygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy50cmVhc3VyeSA8PSAwKSB7XG4gICAgICB0aGlzLmZpbmlzaEdhbWUoXG4gICAgICAgIGZhbHNlLFxuICAgICAgICAnVHJlYXN1cnkgQ29sbGFwc2UhIFdpdGhvdXQgc2lsdmVyIGRyYWNobWFlIHRvIHBheSByb3dlcnMgb3IgaW1wb3J0IGdyYWluLCB0aGUgQXRoZW5pYW4gQXNzZW1ibHkgZmFsbHMgaW50byBjcmlzaXMuJ1xuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZ3JhaW4gPD0gMCkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgJ0ZhbWluZSBpbiBBdHRpY2EhIEVtcHR5IGdyYW5hcmllcyBmb3JjZSBBdGhlbnMgdG8gc3VlIGZvciBoYXJzaCB0ZXJtcyBmcm9tIFNwYXJ0YVx1MjAxOXMgb2xpZ2FyY2h5LidcbiAgICAgICk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmZsZWV0IDw9IDApIHtcbiAgICAgIHRoaXMuZmluaXNoR2FtZShcbiAgICAgICAgZmFsc2UsXG4gICAgICAgICdNYXJpdGltZSBDb2xsYXBzZSEgV2l0aCB0aGUgdHJpcmVtZSBmbGVldCBjcmlwcGxlZCwgU3BhcnRhIGJsb2NrcyBQaXJhZXVzIGFuZCBjaG9rZXMgQXRoZW5pYW4gdHJhZGUuJ1xuICAgICAgKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuc3BhcnRhID49IDEwMCkge1xuICAgICAgdGhpcy5maW5pc2hHYW1lKFxuICAgICAgICBmYWxzZSxcbiAgICAgICAgJ1NwYXJ0YW4gT2xpZ2FyY2h5IFByZXZhaWxzISBTcGFydGFuIGhvcGxpdGVzIG9jY3VweSBBdHRpY2EgYW5kIHJlcGxhY2UgdGhlIFBueXggQXNzZW1ibHkgd2l0aCBhbiBvbGlnYXJjaGljIGNvdW5jaWwuJ1xuICAgICAgKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaEdhbWUodmljdG9yeTogYm9vbGVhbiwgcmVhc29uOiBzdHJpbmcpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgdGhpcy52aWN0b3J5ID0gdmljdG9yeTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9IHJlYXNvbjtcbiAgfVxuXG4gIGNvbXB1dGVTY29yZSgpOiBudW1iZXIge1xuICAgIGNvbnN0IGF2Z0ZhY3Rpb24gPVxuICAgICAgKHRoaXMuZmFjdGlvbnMubWVyY2hhbnRzLnN1cHBvcnQgK1xuICAgICAgICB0aGlzLmZhY3Rpb25zLnNhaWxvcnMuc3VwcG9ydCArXG4gICAgICAgIHRoaXMuZmFjdGlvbnMuZmFybWVycy5zdXBwb3J0KSAvXG4gICAgICAzO1xuICAgIGNvbnN0IGJhc2UgPVxuICAgICAgdGhpcy5zZWFzb25JbmRleCAqIDQ1ICtcbiAgICAgIHRoaXMudHJlYXN1cnkgKiAzICtcbiAgICAgIHRoaXMuZ3JhaW4gKiAzICtcbiAgICAgIHRoaXMuZmxlZXQgKiAzICtcbiAgICAgICgxMDAgLSB0aGlzLnNwYXJ0YSkgKiAyICtcbiAgICAgIE1hdGgucm91bmQoYXZnRmFjdGlvbiAqIDIpICtcbiAgICAgIHRoaXMucGFzc2VkQmlsbHMgKiAyNTtcbiAgICByZXR1cm4gTWF0aC5tYXgoMCwgTWF0aC5yb3VuZCh0aGlzLnZpY3RvcnkgPyBiYXNlICsgMzAwIDogYmFzZSkpO1xuICB9XG5cbiAgZ2V0QWN0aXZlQWxlcnRzKCk6IHsgdGV4dDogc3RyaW5nOyBjcmlzaXM6IGJvb2xlYW4gfVtdIHtcbiAgICBjb25zdCBhbGVydHM6IHsgdGV4dDogc3RyaW5nOyBjcmlzaXM6IGJvb2xlYW4gfVtdID0gW107XG4gICAgaWYgKHRoaXMuZ3JhaW4gPCAzNSkge1xuICAgICAgYWxlcnRzLnB1c2goe1xuICAgICAgICB0ZXh0OiAnR3JhaW4gU2hvcnRhZ2UgKDwzNSk6IFNhaWxvcnMgZGVtYW5kICs4IERyYWNobWFlIHdhZ2VzOyBwb3B1bGlzdCBmZXN0aXZhbHMgd2lsbCBkcmFpbiB0aGUgVHJlYXN1cnkhJyxcbiAgICAgICAgY3Jpc2lzOiB0cnVlLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICh0aGlzLnBvbGljeVN1cmNoYXJnZSA+IDApIHtcbiAgICAgIGFsZXJ0cy5wdXNoKHtcbiAgICAgICAgdGV4dDogYFBvc3QtT3N0cmFjaXNtIERpc3J1cHRpb246IFBvbGljeSBjb3N0cyArJHt0aGlzLnBvbGljeVN1cmNoYXJnZX0gRHJhY2htYWUgKCR7dGhpcy5zdXJjaGFyZ2VTZWFzb25zfSBzZWFzb25zIGxlZnQpLmAsXG4gICAgICAgIGNyaXNpczogdHJ1ZSxcbiAgICAgIH0pO1xuICAgIH1cbiAgICBpZiAodGhpcy5zcGFydGEgPj0gNzApIHtcbiAgICAgIGFsZXJ0cy5wdXNoKHtcbiAgICAgICAgdGV4dDogJ1NwYXJ0YW4gVGhyZWF0IEhpZ2g6IFBhc3MgbmF2YWwgb3IgZGlwbG9tYXRpYyBkZWNyZWVzIGJlZm9yZSBTcGFydGEgb3ZlcndoZWxtcyBBdHRpY2EhJyxcbiAgICAgICAgY3Jpc2lzOiB0cnVlLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmIChhbGVydHMubGVuZ3RoID09PSAwKSB7XG4gICAgICBjb25zdCBub3RlID0gQVRIRU5TX1ZTX1NQQVJUQV9OT1RFU1sodGhpcy5zZWFzb25JbmRleCAtIDEpICUgQVRIRU5TX1ZTX1NQQVJUQV9OT1RFUy5sZW5ndGhdO1xuICAgICAgYWxlcnRzLnB1c2goeyB0ZXh0OiBub3RlLCBjcmlzaXM6IGZhbHNlIH0pO1xuICAgIH1cbiAgICByZXR1cm4gYWxlcnRzO1xuICB9XG5cbiAgZ2V0U25hcHNob3QoKTogR2FtZVN0YXRlU25hcHNob3Qge1xuICAgIGNvbnN0IHllYXIgPSBNYXRoLmZsb29yKCh0aGlzLnNlYXNvbkluZGV4IC0gMSkgLyA0KSArIDE7XG4gICAgY29uc3Qgc2Vhc29uTmFtZSA9IFNFQVNPTlNbKHRoaXMuc2Vhc29uSW5kZXggLSAxKSAlIDRdO1xuICAgIGNvbnN0IGxpdmVzID1cbiAgICAgICh0aGlzLnRyZWFzdXJ5ID4gMCA/IDEgOiAwKSArXG4gICAgICAodGhpcy5ncmFpbiA+IDAgPyAxIDogMCkgK1xuICAgICAgKHRoaXMuZmxlZXQgPiAwID8gMSA6IDApICtcbiAgICAgICh0aGlzLnNwYXJ0YSA8IDEwMCA/IDEgOiAwKTtcblxuICAgIHJldHVybiB7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgcGhhc2U6IHRoaXMucGhhc2UsXG4gICAgICBzZWFzb25JbmRleDogdGhpcy5zZWFzb25JbmRleCxcbiAgICAgIG1heFNlYXNvbnM6IE1BWF9TRUFTT05TLFxuICAgICAgeWVhcixcbiAgICAgIHNlYXNvbk5hbWUsXG4gICAgICB0cmVhc3VyeTogdGhpcy50cmVhc3VyeSxcbiAgICAgIGdyYWluOiB0aGlzLmdyYWluLFxuICAgICAgZmxlZXQ6IHRoaXMuZmxlZXQsXG4gICAgICBzcGFydGE6IHRoaXMuc3BhcnRhLFxuICAgICAgc2NvcmU6IHRoaXMuY29tcHV0ZVNjb3JlKCksXG4gICAgICBsaXZlcyxcbiAgICAgIHBvbGljeVN1cmNoYXJnZTogdGhpcy5wb2xpY3lTdXJjaGFyZ2UsXG4gICAgICBzdXJjaGFyZ2VTZWFzb25zOiB0aGlzLnN1cmNoYXJnZVNlYXNvbnMsXG4gICAgICB3YXRlck1lYXN1cmVzOiB0aGlzLndhdGVyTWVhc3VyZXMsXG4gICAgICBtYXhXYXRlck1lYXN1cmVzOiBNQVhfV0FURVIsXG4gICAgICBwcm9qZWN0ZWRZZXNQY3Q6IHRoaXMuY29tcHV0ZVByb2plY3RlZFllc1BjdCh0aGlzLnNlbGVjdGVkUG9saWN5KSxcbiAgICAgIHBhc3NlZEJpbGxzOiB0aGlzLnBhc3NlZEJpbGxzLFxuICAgICAgb3N0cmFjaXNtc0NvdW50OiB0aGlzLm9zdHJhY2lzbXNDb3VudCxcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICAgIGVuZFJlYXNvbjogdGhpcy5lbmRSZWFzb24sXG4gICAgICBmYWN0aW9uczoge1xuICAgICAgICBtZXJjaGFudHM6IHsgLi4udGhpcy5mYWN0aW9ucy5tZXJjaGFudHMgfSxcbiAgICAgICAgc2FpbG9yczogeyAuLi50aGlzLmZhY3Rpb25zLnNhaWxvcnMgfSxcbiAgICAgICAgZmFybWVyczogeyAuLi50aGlzLmZhY3Rpb25zLmZhcm1lcnMgfSxcbiAgICAgIH0sXG4gICAgICBjdXJyZW50QWdlbmRhOiBbLi4udGhpcy5jdXJyZW50QWdlbmRhXSxcbiAgICAgIHNlbGVjdGVkUG9saWN5OiB0aGlzLnNlbGVjdGVkUG9saWN5LFxuICAgICAgdXNlZFRhY3RpY3M6IFsuLi50aGlzLnVzZWRUYWN0aWNzXSxcbiAgICAgIHBlbmRpbmdWYWN1dW06IHRoaXMucGVuZGluZ1ZhY3V1bSxcbiAgICAgIGxhc3RSZXN1bHQ6IHRoaXMubGFzdFJlc3VsdCxcbiAgICAgIGFjdGl2ZUFsZXJ0czogdGhpcy5nZXRBY3RpdmVBbGVydHMoKSxcbiAgICAgIHBsYXllcjogeyB4OiAyNDAsIHk6IDQyMCB9LFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGVtaXRTdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuZ2V0U25hcHNob3QoKSk7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBPUkFUT1JZX1RBQ1RJQ1MgfSBmcm9tICcuLi9kYXRhL3BvbGljaWVzJztcbmltcG9ydCB7IEF1ZGlvQ29udHJvbGxlciB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHsgQXNzZW1ibHlTaW0gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHsgRmFjdGlvbklkLCBHYW1lU3RhdGVTbmFwc2hvdCwgU2F2ZVJlY29yZCB9IGZyb20gJy4uL3R5cGVzJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHRvcEh1ZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b3AtaHVkJykhO1xuICBwcml2YXRlIG1pZFJvdyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtaWQtcm93JykhO1xuICBwcml2YXRlIGJvdHRvbURvY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYm90dG9tLWRvY2snKSE7XG4gIHByaXZhdGUgZG9ja0NvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZG9jay1jb250ZW50JykhO1xuICBwcml2YXRlIGFsZXJ0U3RhY2sgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWxlcnQtc3RhY2snKSE7XG4gIHByaXZhdGUgZmFjdGlvblBhbmVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2ZhY3Rpb24tcGFuZWwnKSE7XG5cbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBoZWxwT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdoZWxwLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgZ2FtZW92ZXJPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgZ2FtZW92ZXJCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLWJvZHknKSE7XG4gIHByaXZhdGUgYmVzdFNjb3JlQmFkZ2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmVzdC1zY29yZS1iYWRnZScpITtcblxuICBwcml2YXRlIGJ0blN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5IZWxwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1oZWxwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuQ2xvc2VIZWxwID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jbG9zZS1oZWxwJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBzZWFzb25UaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzZWFzb24tdGl0bGUnKSE7XG4gIHByaXZhdGUgc2Vhc29uU3ViID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3NlYXNvbi1zdWInKSE7XG5cbiAgcHJpdmF0ZSBvblN0YXJ0UmVxdWVzdGVkOiAoKSA9PiB2b2lkO1xuICBwcml2YXRlIHRhY3RpY1RvYXN0ID0gJyc7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgcHJpdmF0ZSBzaW06IEFzc2VtYmx5U2ltLFxuICAgIHByaXZhdGUgYXVkaW86IEF1ZGlvQ29udHJvbGxlcixcbiAgICBvblN0YXJ0UmVxdWVzdGVkOiAoKSA9PiB2b2lkXG4gICkge1xuICAgIHRoaXMub25TdGFydFJlcXVlc3RlZCA9IG9uU3RhcnRSZXF1ZXN0ZWQ7XG5cbiAgICB0aGlzLmJ0blN0YXJ0LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdrbGVwc3lkcmEnLCAwLjgpO1xuICAgICAgdGhpcy5vblN0YXJ0UmVxdWVzdGVkKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHVEODNEXHVERDA3JyA6ICdcdUQ4M0RcdUREMEEnO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5IZWxwLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby5wbGF5KCdjbGljaycsIDAuNik7XG4gICAgICB0aGlzLmhlbHBPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5DbG9zZUhlbHAuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC42KTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNpbS5vbigndGFjdGljVXNlZCcsICh7IGZlZWRiYWNrIH0pID0+IHtcbiAgICAgIHRoaXMudGFjdGljVG9hc3QgPSBmZWVkYmFjaztcbiAgICB9KTtcbiAgfVxuXG4gIHNldEJlc3RTY29yZShyZWNvcmQ6IFNhdmVSZWNvcmQpOiB2b2lkIHtcbiAgICB0aGlzLmJlc3RTY29yZUJhZGdlLnRleHRDb250ZW50ID1cbiAgICAgIHJlY29yZC5iZXN0U2NvcmUgPiAwXG4gICAgICAgID8gYEJlc3QgTGVnYWN5IFNjb3JlOiAke3JlY29yZC5iZXN0U2NvcmV9ICgke3JlY29yZC50ZXJtc0NvbXBsZXRlZH0gdGVybXMpYFxuICAgICAgICA6ICdCZXN0IExlZ2FjeSBTY29yZTogXHUyMDE0JztcbiAgfVxuXG4gIHJlbmRlcihzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmJ0bk11dGUudGV4dENvbnRlbnQgPSB0aGlzLmF1ZGlvLmlzTXV0ZWQoKSA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG5cbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnKSB7XG4gICAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuZ2FtZW92ZXJPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgICAgdGhpcy50b3BIdWQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLm1pZFJvdy5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuYm90dG9tRG9jay5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICB0aGlzLnRvcEh1ZC5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICB0aGlzLm1pZFJvdy5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgIC8vIFVwZGF0ZSBTZWFzb24gQmFkZ2VcbiAgICBjb25zdCBzZWFzb25zVW50aWxPc3RyYWNpc20gPSA0IC0gKHN0YXRlLnNlYXNvbkluZGV4ICUgNCk7XG4gICAgY29uc3Qgb3N0cmFjaXNtTGFiZWwgPVxuICAgICAgc3RhdGUuc2Vhc29uSW5kZXggJSA0ID09PSAwXG4gICAgICAgID8gJ09zdHJhY2lzbSBTZXNzaW9uISdcbiAgICAgICAgOiBgT3N0cmFjaXNtIGluICR7c2Vhc29uc1VudGlsT3N0cmFjaXNtfWA7XG4gICAgdGhpcy5zZWFzb25UaXRsZS50ZXh0Q29udGVudCA9IGBZZWFyICR7c3RhdGUueWVhcn0gXHUwMEI3ICR7c3RhdGUuc2Vhc29uTmFtZX1gO1xuICAgIHRoaXMuc2Vhc29uU3ViLnRleHRDb250ZW50ID0gYFNlc3Npb24gJHtzdGF0ZS5zZWFzb25JbmRleH0gLyAke3N0YXRlLm1heFNlYXNvbnN9IFx1MDBCNyAke29zdHJhY2lzbUxhYmVsfWA7XG5cbiAgICAvLyBVcGRhdGUgUmVzb3VyY2UgTWV0ZXJzXG4gICAgdGhpcy51cGRhdGVNZXRlcigndHJlYXN1cnknLCBzdGF0ZS50cmVhc3VyeSwgc3RhdGUudHJlYXN1cnkgPD0gMjApO1xuICAgIHRoaXMudXBkYXRlTWV0ZXIoJ2dyYWluJywgc3RhdGUuZ3JhaW4sIHN0YXRlLmdyYWluIDwgMzUpO1xuICAgIHRoaXMudXBkYXRlTWV0ZXIoJ2ZsZWV0Jywgc3RhdGUuZmxlZXQsIHN0YXRlLmZsZWV0IDwgMzUpO1xuICAgIHRoaXMudXBkYXRlTWV0ZXIoJ3NwYXJ0YScsIHN0YXRlLnNwYXJ0YSwgc3RhdGUuc3BhcnRhID49IDcwKTtcblxuICAgIC8vIFVwZGF0ZSBBbGVydHMgLyBDaXZpYyBOb3Rlc1xuICAgIHRoaXMuYWxlcnRTdGFjay5pbm5lckhUTUwgPSAnJztcbiAgICBmb3IgKGNvbnN0IGEgb2Ygc3RhdGUuYWN0aXZlQWxlcnRzKSB7XG4gICAgICBjb25zdCBkaXYgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGRpdi5jbGFzc05hbWUgPSBgc3RhdHVzLXBpbGwke2EuY3Jpc2lzID8gJyBjcmlzaXMnIDogJyd9YDtcbiAgICAgIGRpdi50ZXh0Q29udGVudCA9IGEudGV4dDtcbiAgICAgIHRoaXMuYWxlcnRTdGFjay5hcHBlbmRDaGlsZChkaXYpO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSBGYWN0aW9uIFN1cHBvcnQgQ2FyZHNcbiAgICB0aGlzLnJlbmRlckZhY3Rpb25zKHN0YXRlKTtcblxuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMuYm90dG9tRG9jay5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMucmVuZGVyR2FtZU92ZXIoc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMuZ2FtZW92ZXJPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ2hpZGRlbicpO1xuICAgIHRoaXMuYm90dG9tRG9jay5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcblxuICAgIC8vIFJlbmRlciBCb3R0b20gQXNzZW1ibHkgRG9jayBmb3IgY3VycmVudCBwaGFzZVxuICAgIHN3aXRjaCAoc3RhdGUucGhhc2UpIHtcbiAgICAgIGNhc2UgJ2FnZW5kYSc6XG4gICAgICAgIHRoaXMudGFjdGljVG9hc3QgPSAnJztcbiAgICAgICAgdGhpcy5yZW5kZXJBZ2VuZGFEb2NrKHN0YXRlKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdkZWxpYmVyYXRpb24nOlxuICAgICAgICB0aGlzLnJlbmRlckRlbGliZXJhdGlvbkRvY2soc3RhdGUpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ29zdHJhY2lzbSc6XG4gICAgICAgIHRoaXMucmVuZGVyT3N0cmFjaXNtRG9jayhzdGF0ZSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnd2FnZV9kZW1hbmQnOlxuICAgICAgICB0aGlzLnJlbmRlcldhZ2VEZW1hbmREb2NrKHN0YXRlKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdwb3dlcl92YWN1dW0nOlxuICAgICAgICB0aGlzLnJlbmRlclBvd2VyVmFjdXVtRG9jayhzdGF0ZSk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAncmVzdWx0JzpcbiAgICAgICAgdGhpcy5yZW5kZXJSZXN1bHREb2NrKHN0YXRlKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBkZWZhdWx0OlxuICAgICAgICBicmVhaztcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZU1ldGVyKGtleTogc3RyaW5nLCB2YWx1ZTogbnVtYmVyLCBkYW5nZXI6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCB2YWxFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGB2YWwtJHtrZXl9YCk7XG4gICAgY29uc3QgYmFyRWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChgYmFyLSR7a2V5fWApO1xuICAgIGNvbnN0IGJveEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYG1ldGVyLSR7a2V5fWApO1xuICAgIGlmICh2YWxFbCkgdmFsRWwudGV4dENvbnRlbnQgPSBTdHJpbmcodmFsdWUpO1xuICAgIGlmIChiYXJFbCkgYmFyRWwuc3R5bGUud2lkdGggPSBgJHtNYXRoLm1heCgwLCBNYXRoLm1pbigxMDAsIHZhbHVlKSl9JWA7XG4gICAgaWYgKGJveEVsKSBib3hFbC5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBkYW5nZXIpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJGYWN0aW9ucyhzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmZhY3Rpb25QYW5lbC5pbm5lckhUTUwgPSAnJztcbiAgICBjb25zdCBpZHM6IEZhY3Rpb25JZFtdID0gWydtZXJjaGFudHMnLCAnc2FpbG9ycycsICdmYXJtZXJzJ107XG4gICAgZm9yIChjb25zdCBpZCBvZiBpZHMpIHtcbiAgICAgIGNvbnN0IGYgPSBzdGF0ZS5mYWN0aW9uc1tpZF07XG4gICAgICBjb25zdCBjYXJkID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICBjYXJkLmNsYXNzTmFtZSA9IGBmYWN0aW9uLWNhcmQke2YuZXhpbGVkU2Vhc29ucyA+IDAgPyAnIGV4aWxlZCcgOiAnJ31gO1xuICAgICAgY29uc3Qgc3RhdHVzVGFnID1cbiAgICAgICAgZi5leGlsZWRTZWFzb25zID4gMFxuICAgICAgICAgID8gYDxzcGFuIHN0eWxlPVwiY29sb3I6IzlFMkEyQjtmb250LXNpemU6MTFweDtcIj5FeGlsZWQgKCR7Zi5leGlsZWRTZWFzb25zfSk8L3NwYW4+YFxuICAgICAgICAgIDogYDxzcGFuPiR7Zi5zdXBwb3J0fSU8L3NwYW4+YDtcblxuICAgICAgY2FyZC5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxpbWcgY2xhc3M9XCJmYWN0aW9uLWF2YXRhclwiIHNyYz1cIiR7Zi5hdmF0YXJQYXRofVwiIGFsdD1cIiR7Zi5uYW1lfVwiIC8+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJmYWN0aW9uLWluZm9cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmFjdGlvbi1uYW1lXCI+XG4gICAgICAgICAgICA8c3Bhbj4ke2YubmFtZX08L3NwYW4+XG4gICAgICAgICAgICAke3N0YXR1c1RhZ31cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmFjdGlvbi1sZWFkZXJcIj4ke2YubGVhZGVyTmFtZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZmFjdGlvbi1iYXItdHJhY2tcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJmYWN0aW9uLWJhci1maWxsXCIgc3R5bGU9XCJ3aWR0aDoke2Yuc3VwcG9ydH0lOyBiYWNrZ3JvdW5kOiR7Zi5jb2xvckhleH07XCI+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICAgIHRoaXMuZmFjdGlvblBhbmVsLmFwcGVuZENoaWxkKGNhcmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQWdlbmRhRG9jayhzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBzdXJjaGFyZ2VOb3RlID1cbiAgICAgIHN0YXRlLnBvbGljeVN1cmNoYXJnZSA+IDBcbiAgICAgICAgPyBgICgrJHtzdGF0ZS5wb2xpY3lTdXJjaGFyZ2V9IERyYWNobWFlIE9zdHJhY2lzbSBzdXJjaGFyZ2UgYWN0aXZlKWBcbiAgICAgICAgOiAnJztcblxuICAgIHRoaXMuZG9ja0NvbnRlbnQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImRvY2staGVhZGVyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkb2NrLXRpdGxlXCI+QXNzZW1ibHkgQWdlbmRhIFx1MDBCNyBDaG9vc2UgYSBQcm9wb3NhbCB0byBDaGFtcGlvbjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9jay1oaW50XCI+U2VsZWN0IDEgZGVjcmVlIHRvIGRlYmF0ZSBiZWZvcmUgdGhlIGNpdGl6ZW5zIG9mIEF0aGVucyR7c3VyY2hhcmdlTm90ZX08L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInBvbGljeS1ncmlkXCIgaWQ9XCJwb2xpY3ktZ3JpZFwiPjwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBncmlkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3BvbGljeS1ncmlkJykhO1xuICAgIHN0YXRlLmN1cnJlbnRBZ2VuZGEuZm9yRWFjaCgocCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBlZmZDb3N0ID0gdGhpcy5zaW0uZ2V0RWZmZWN0aXZlUG9saWN5Q29zdChwKTtcbiAgICAgIGNvbnN0IHByb2pZZXMgPSB0aGlzLnNpbS5jb21wdXRlUHJvamVjdGVkWWVzUGN0KHApO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3BvbGljeS1jYXJkJztcbiAgICAgIGJ0bi5kYXRhc2V0LnBvbGljeUluZGV4ID0gU3RyaW5nKGlkeCk7XG5cbiAgICAgIGNvbnN0IHdhcm5UZXh0ID1cbiAgICAgICAgcC5pc1BvcHVsaXN0ICYmIHN0YXRlLmdyYWluIDwgNDBcbiAgICAgICAgICA/IGBFc3QuICR7cHJvalllc30lIFx1MDBCNyBcdTI2QTAgTG93IEdyYWluIFJpc2tgXG4gICAgICAgICAgOiBwLmlzTmF2YWxFeHBlZGl0aW9uXG4gICAgICAgICAgICA/IGBFc3QuICR7cHJvalllc30lIFx1MDBCNyBcdTI2OTMgRmFpbCA9IEJsb2NrYWRlYFxuICAgICAgICAgICAgOiBgRXN0LiBWb3RlOiAke3Byb2pZZXN9JSBZRVNgO1xuXG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9saWN5LXRvcFwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2F0LXRhZyAke3AuY2F0ZWdvcnl9XCI+JHtwLmNhdGVnb3J5fTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNvc3QtdGFnXCI+JHtlZmZDb3N0ID4gMCA/IGAke2VmZkNvc3R9IERyYWNobWFlYCA6ICdSZXZlbnVlIC8gRnJlZSd9PC9zcGFuPlxuICAgICAgICA8L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvbGljeS1uYW1lXCI+JHtwLnRpdGxlfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwicG9saWN5LWRlc2NcIj4ke3Auc3VtbWFyeX08L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInBvbGljeS1tZXRhXCI+XG4gICAgICAgICAgPHNwYW4+JHt3YXJuVGV4dH08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gc3R5bGU9XCJjb2xvcjojOEYzNzE4O1wiPkRlYmF0ZSBcdTIxOTI8L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcblxuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC42NSk7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdFBvbGljeShpZHgpO1xuICAgICAgfSk7XG4gICAgICBncmlkLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckRlbGliZXJhdGlvbkRvY2soc3RhdGU6IEdhbWVTdGF0ZVNuYXBzaG90KTogdm9pZCB7XG4gICAgY29uc3QgcCA9IHN0YXRlLnNlbGVjdGVkUG9saWN5O1xuICAgIGlmICghcCkgcmV0dXJuO1xuICAgIGNvbnN0IGVmZkNvc3QgPSB0aGlzLnNpbS5nZXRFZmZlY3RpdmVQb2xpY3lDb3N0KHApO1xuICAgIGNvbnN0IHBpcHNIdG1sID0gQXJyYXkuZnJvbSh7IGxlbmd0aDogc3RhdGUubWF4V2F0ZXJNZWFzdXJlcyB9LCAoXywgaSkgPT4ge1xuICAgICAgY29uc3QgZnVsbCA9IGkgPCBzdGF0ZS53YXRlck1lYXN1cmVzO1xuICAgICAgcmV0dXJuIGA8ZGl2IGNsYXNzPVwid2F0ZXItcGlwJHtmdWxsID8gJyBmdWxsJyA6ICcnfVwiPjwvZGl2PmA7XG4gICAgfSkuam9pbignJyk7XG5cbiAgICB0aGlzLmRvY2tDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJkb2NrLWhlYWRlclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9jay10aXRsZVwiPkRlYmF0aW5nOiAke3AudGl0bGV9IDxzcGFuIHN0eWxlPVwiZm9udC1zaXplOjEzcHg7Y29sb3I6IzhGMzcxODtcIj4oJHtlZmZDb3N0ID4gMCA/IGAke2VmZkNvc3R9IERyYWNobWFlYCA6ICdObyBDb3N0J30pPC9zcGFuPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9jay1oaW50XCI+JHt0aGlzLnRhY3RpY1RvYXN0IHx8ICdTcGVuZCBLbGVwc3lkcmEgd2F0ZXIgbWVhc3VyZXMgdG8gc3dheSB0aGUgbGl2ZSBBc3NlbWJseSBiZWZvcmUgY2FsbGluZyB0aGUgdm90ZS4nfTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiZGVsaWItbGF5b3V0XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJrbGVwc3lkcmEtYm94XCI+XG4gICAgICAgICAgPGltZyBjbGFzcz1cImtsZXBzeWRyYS1pbWdcIiBzcmM9XCJhc3NldHMvc3ByaXRlcy9rbGVwc3lkcmEucG5nXCIgYWx0PVwiS2xlcHN5ZHJhIFdhdGVyLUNsb2NrXCIgLz5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwia2xlcHN5ZHJhLWluZm9cIj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTNweDtmb250LXdlaWdodDo3MDA7XCI+S2xlcHN5ZHJhIENsb2NrPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjExLjVweDtjb2xvcjojNTU0MzM0O1wiPiR7c3RhdGUud2F0ZXJNZWFzdXJlc30gLyAke3N0YXRlLm1heFdhdGVyTWVhc3VyZXN9IG1lYXN1cmVzIGxlZnQ8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ3YXRlci1waXBzXCI+JHtwaXBzSHRtbH08L2Rpdj5cbiAgICAgICAgICAgICR7XG4gICAgICAgICAgICAgIHN0YXRlLnVzZWRUYWN0aWNzLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgICAgID8gJzxidXR0b24gaWQ9XCJidG4tYmFjay1hZ2VuZGFcIiBjbGFzcz1cInNlY29uZGFyeS1idG5cIiBzdHlsZT1cIm1pbi1oZWlnaHQ6MzJweDtwYWRkaW5nOjNweCA4cHg7Zm9udC1zaXplOjEycHg7bWFyZ2luLXRvcDo0cHg7XCI+XHUyMTkwIENoYW5nZSBEZWNyZWU8L2J1dHRvbj4nXG4gICAgICAgICAgICAgICAgOiAnJ1xuICAgICAgICAgICAgfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwidGFjdGljcy1ncmlkXCIgaWQ9XCJ0YWN0aWNzLWdyaWRcIj48L2Rpdj5cblxuICAgICAgICA8ZGl2IGNsYXNzPVwidm90ZS1hY3Rpb24tYm94XCI+XG4gICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgIDxkaXYgc3R5bGU9XCJkaXNwbGF5OmZsZXg7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47Zm9udC1zaXplOjEzcHg7Zm9udC13ZWlnaHQ6NzAwO21hcmdpbi1ib3R0b206NHB4O1wiPlxuICAgICAgICAgICAgICA8c3Bhbj5Qcm9qZWN0ZWQgVm90ZTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gc3R5bGU9XCJjb2xvcjoke3N0YXRlLnByb2plY3RlZFllc1BjdCA+PSA1MCA/ICcjM0U2QjI5JyA6ICcjOUUyQTJCJ31cIj4ke3N0YXRlLnByb2plY3RlZFllc1BjdH0lIFlFUzwvc3Bhbj5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInZvdGUtYmFyLXRyYWNrXCI+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2b3RlLWJhci15ZXNcIiBzdHlsZT1cIndpZHRoOiR7c3RhdGUucHJvamVjdGVkWWVzUGN0fSVcIj48L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInZvdGUtYmFyLW1pZFwiPjwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1jYWxsLXZvdGVcIiBjbGFzcz1cInByaW1hcnktYnRuXCI+Q2FsbCB0aGUgVm90ZTwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBjb25zdCBiYWNrQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1iYWNrLWFnZW5kYScpO1xuICAgIGlmIChiYWNrQnRuKSB7XG4gICAgICBiYWNrQnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC41NSk7XG4gICAgICAgIHRoaXMuc2ltLmJhY2tUb0FnZW5kYSgpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgY29uc3QgdGFjdGljc0dyaWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGFjdGljcy1ncmlkJykhO1xuICAgIGZvciAoY29uc3QgdCBvZiBPUkFUT1JZX1RBQ1RJQ1MpIHtcbiAgICAgIGNvbnN0IHVzZWQgPSBzdGF0ZS51c2VkVGFjdGljcy5pbmNsdWRlcyh0LmlkKTtcbiAgICAgIGNvbnN0IGRpc2FibGVkID1cbiAgICAgICAgdXNlZCB8fCBzdGF0ZS53YXRlck1lYXN1cmVzIDwgdC53YXRlckNvc3QgfHwgKHQuY29zdCA+IDAgJiYgc3RhdGUudHJlYXN1cnkgPCB0LmNvc3QpO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3RhY3RpYy1idG4nO1xuICAgICAgYnRuLmRpc2FibGVkID0gZGlzYWJsZWQ7XG4gICAgICBidG4uaW5uZXJIVE1MID0gYFxuICAgICAgICA8ZGl2IGNsYXNzPVwidGFjdGljLXRpdGxlXCI+XG4gICAgICAgICAgPHNwYW4+JHt0LmxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICA8c3BhbiBzdHlsZT1cImNvbG9yOiM4RjM3MTg7XCI+JHt0LmNvc3QgPiAwID8gYC0ke3QuY29zdH0gRHJgIDogJzEgV2F0ZXInfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJ0YWN0aWMtc3ViXCI+JHt1c2VkID8gJ1Nwb2tlbiB0aGlzIHNlc3Npb24nIDogdC5kZXNjfTwvZGl2PlxuICAgICAgYDtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5hdWRpby5wbGF5KCdrbGVwc3lkcmEnLCAwLjcyKTtcbiAgICAgICAgdGhpcy5zaW0udXNlVGFjdGljKHQuaWQpO1xuICAgICAgfSk7XG4gICAgICB0YWN0aWNzR3JpZC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cblxuICAgIGNvbnN0IGNhbGxWb3RlQnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jYWxsLXZvdGUnKSE7XG4gICAgY2FsbFZvdGVCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ3BlYmJsZScsIDAuOCk7XG4gICAgICB0aGlzLnNpbS5jYWxsVm90ZSgpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJPc3RyYWNpc21Eb2NrKHN0YXRlOiBHYW1lU3RhdGVTbmFwc2hvdCk6IHZvaWQge1xuICAgIHRoaXMuZG9ja0NvbnRlbnQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImRvY2staGVhZGVyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkb2NrLXRpdGxlXCI+QW5udWFsIE9zdHJhY2lzbSBWb3RlIFx1MDBCNyBTY3JhdGNoIGEgTmFtZSBvbiBUZXJyYWNvdHRhIFNoYXJkczwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9jay1oaW50XCI+QmFuaXNoaW5nIGEgbGVhZGVyIGJvb3N0cyByaXZhbHMgKCsxMCksIHJhaXNlcyBwb2xpY3kgY29zdHMgKCs2IGZvciAyIHNlYXNvbnMpLCBhbmQgc3BhcmtzIGEgcG93ZXIgdmFjdXVtLjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwib3N0cmFjaXNtLWdyaWRcIiBpZD1cIm9zdHJhY2lzbS1ncmlkXCI+PC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IGdyaWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb3N0cmFjaXNtLWdyaWQnKSE7XG4gICAgY29uc3QgaWRzOiBGYWN0aW9uSWRbXSA9IFsnbWVyY2hhbnRzJywgJ3NhaWxvcnMnLCAnZmFybWVycyddO1xuICAgIGZvciAoY29uc3QgaWQgb2YgaWRzKSB7XG4gICAgICBjb25zdCBmID0gc3RhdGUuZmFjdGlvbnNbaWRdO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ29zdHJha29uLWNhcmQnO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy9vc3RyYWtvbi5wbmdcIiBhbHQ9XCJPc3RyYWtvbiBTaGFyZFwiIC8+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTRweDtmb250LXdlaWdodDo3MDA7XCI+QmFuaXNoICR7Zi5sZWFkZXJOYW1lfTwvZGl2PlxuICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7Y29sb3I6IzU1NDMzNDtcIj4ke2YubmFtZX0gKCR7Zi5zdXBwb3J0fSUpPC9kaXY+XG4gICAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTEuNXB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojOUUyQTJCO1wiPkNhc3QgT3N0cmFrb24gXHUyMTkyPC9kaXY+XG4gICAgICBgO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLmF1ZGlvLnBsYXkoJ29zdHJha29uJywgMC44NSk7XG4gICAgICAgIHRoaXMuc2ltLnJlc29sdmVPc3RyYWNpc20oaWQpO1xuICAgICAgfSk7XG4gICAgICBncmlkLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgfVxuXG4gICAgY29uc3QgZGVmZW5kQnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgZGVmZW5kQnRuLmNsYXNzTmFtZSA9ICdvc3RyYWtvbi1jYXJkJztcbiAgICBkZWZlbmRCdG4uc3R5bGUuYmFja2dyb3VuZCA9ICcjRjNFQUQ3JztcbiAgICBkZWZlbmRCdG4uaW5uZXJIVE1MID0gYFxuICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy9rbGVwc3lkcmEucG5nXCIgYWx0PVwiRGVmZW5kIFVuaXR5XCIgLz5cbiAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTRweDtmb250LXdlaWdodDo3MDA7XCI+RGVmZW5kIENpdmljIFVuaXR5PC9kaXY+XG4gICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7Y29sb3I6IzU1NDMzNDtcIj5QYXkgNiBEcmFjaG1hZSBcdTAwQjcgTm8gRXhpbGU8L2Rpdj5cbiAgICAgIDxkaXYgc3R5bGU9XCJmb250LXNpemU6MTEuNXB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojNEI3QTM0O1wiPkNhbG0gQXNzZW1ibHkgXHUyMTkyPC9kaXY+XG4gICAgYDtcbiAgICBkZWZlbmRCdG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2tsZXBzeWRyYScsIDAuNzUpO1xuICAgICAgdGhpcy5zaW0ucmVzb2x2ZU9zdHJhY2lzbSgnZGVmZW5kJyk7XG4gICAgfSk7XG4gICAgZ3JpZC5hcHBlbmRDaGlsZChkZWZlbmRCdG4pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJXYWdlRGVtYW5kRG9jayhzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmRvY2tDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJkb2NrLWhlYWRlclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZG9jay10aXRsZVwiIHN0eWxlPVwiY29sb3I6IzlFMkEyQjtcIj5HcmFpbiBTaG9ydGFnZSEgU2FpbG9ycyBEZW1hbmQgSGlnaGVyIFdhZ2VzPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkb2NrLWhpbnRcIj5XaXRoIEdyYWluIGF0ICR7c3RhdGUuZ3JhaW59LCBjaXRpemVuIHRyaXJlbWUgcm93ZXJzIGRlbWFuZCBleHRyYSBzaWx2ZXIgdG8gc3RheSBhdCB0aGVpciBvYXJzLjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVzdWx0LXJvd1wiPlxuICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXBheS1zYWlsb3JzXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiIHN0eWxlPVwiZmxleDoxO1wiPlBheSArOCBEcmFjaG1hZSBIYXphcmQgV2FnZXMgKCs2IFNhaWxvcnMpPC9idXR0b24+XG4gICAgICAgIDxidXR0b24gaWQ9XCJidG4tcmVmdXNlLXNhaWxvcnNcIiBjbGFzcz1cInNlY29uZGFyeS1idG5cIiBzdHlsZT1cImZsZXg6MTtcIj5SZWZ1c2UgRGVtYW5kICgtMTQgRmxlZXQsIC0xMiBTYWlsb3JzLCArNiBTcGFydGEpPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF5LXNhaWxvcnMnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NvaW4nLCAwLjgpO1xuICAgICAgdGhpcy5zaW0ucmVzb2x2ZVdhZ2VEZW1hbmQodHJ1ZSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZWZ1c2Utc2FpbG9ycycpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnc3BhcnRhbicsIDAuOCk7XG4gICAgICB0aGlzLnNpbS5yZXNvbHZlV2FnZURlbWFuZChmYWxzZSk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclBvd2VyVmFjdXVtRG9jayhzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCBldiA9IHN0YXRlLnBlbmRpbmdWYWN1dW07XG4gICAgaWYgKCFldikgcmV0dXJuO1xuICAgIHRoaXMuZG9ja0NvbnRlbnQuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cImRvY2staGVhZGVyXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkb2NrLXRpdGxlXCIgc3R5bGU9XCJjb2xvcjojOEYzNzE4O1wiPiR7ZXYudGl0bGV9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJkb2NrLWhpbnRcIj4ke2V2LmRlc2NyaXB0aW9ufTwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwicmVzdWx0LXJvd1wiPlxuICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXZhYy0wXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiIHN0eWxlPVwiZmxleDoxO3RleHQtYWxpZ246bGVmdDtcIj5cbiAgICAgICAgICA8ZGl2PiR7ZXYuY2hvaWNlc1swXS5sYWJlbH08L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEycHg7Zm9udC13ZWlnaHQ6NDAwO29wYWNpdHk6MC45MjtcIj4ke2V2LmNob2ljZXNbMF0uZGVzY308L2Rpdj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDxidXR0b24gaWQ9XCJidG4tdmFjLTFcIiBjbGFzcz1cInNlY29uZGFyeS1idG5cIiBzdHlsZT1cImZsZXg6MTt0ZXh0LWFsaWduOmxlZnQ7XCI+XG4gICAgICAgICAgPGRpdj4ke2V2LmNob2ljZXNbMV0ubGFiZWx9PC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxMnB4O2ZvbnQtd2VpZ2h0OjQwMDtcIj4ke2V2LmNob2ljZXNbMV0uZGVzY308L2Rpdj5cbiAgICAgICAgPC9idXR0b24+XG4gICAgICA8L2Rpdj5cbiAgICBgO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tdmFjLTAnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2NsaWNrJywgMC43NSk7XG4gICAgICB0aGlzLnNpbS5yZXNvbHZlUG93ZXJWYWN1dW0oMCk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi12YWMtMScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuYXVkaW8ucGxheSgnY2xpY2snLCAwLjc1KTtcbiAgICAgIHRoaXMuc2ltLnJlc29sdmVQb3dlclZhY3V1bSgxKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUmVzdWx0RG9jayhzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICBjb25zdCByID0gc3RhdGUubGFzdFJlc3VsdDtcbiAgICBpZiAoIXIpIHJldHVybjtcbiAgICBjb25zdCBpc0ZpbmFsID0gc3RhdGUuc2Vhc29uSW5kZXggPj0gc3RhdGUubWF4U2Vhc29ucztcbiAgICB0aGlzLmRvY2tDb250ZW50LmlubmVySFRNTCA9IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJyZXN1bHQtcm93XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZXN1bHQtY29weVwiPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwicmVzdWx0LWJhZGdlICR7ci5iYWRnZVR5cGV9XCI+JHtyLmJhZGdlVGV4dH08L3NwYW4+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cImZvbnQtc2l6ZToxNnB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojMUIxNjEyO1wiPiR7ci5oZWFkbGluZX08L2Rpdj5cbiAgICAgICAgICA8ZGl2IHN0eWxlPVwiZm9udC1zaXplOjEzcHg7Y29sb3I6IzNEMzAyNDttYXJnaW4tdG9wOjJweDtcIj4ke3IuZGV0YWlsc308L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2l2aWMtbm90ZVwiPiR7ci5jaXZpY05vdGV9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLW5leHQtc2Vhc29uXCIgY2xhc3M9XCJwcmltYXJ5LWJ0blwiIHN0eWxlPVwibWluLXdpZHRoOjE3NXB4O1wiPlxuICAgICAgICAgICR7aXNGaW5hbCA/ICdWaWV3IENpdmljIExlZ2FjeSBcdTIxOTInIDogJ05leHQgU2Vhc29uIFx1MjE5Mid9XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbmV4dC1zZWFzb24nKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2tsZXBzeWRyYScsIDAuNyk7XG4gICAgICB0aGlzLnNpbS5uZXh0VHVybigpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHYW1lT3ZlcihzdGF0ZTogR2FtZVN0YXRlU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCdoaWRkZW4nKTtcbiAgICBjb25zdCByYW5rID0gIXN0YXRlLnZpY3RvcnlcbiAgICAgID8gJ0RlbW9jcmFjeSBJbXBlcmlsZWQnXG4gICAgICA6IHN0YXRlLnNjb3JlID49IDE0NTBcbiAgICAgICAgPyAnUGVyaWNsZWFuIFN0YXRlc21hbidcbiAgICAgICAgOiBzdGF0ZS5zY29yZSA+PSAxMjAwXG4gICAgICAgICAgPyAnUGlsbGFyIG9mIHRoZSBQbnl4J1xuICAgICAgICAgIDogJ1N0ZWFkZmFzdCBDaXRpemVuLU9yYXRvcic7XG5cbiAgICB0aGlzLmdhbWVvdmVyQm9keS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtZXllYnJvd1wiPiR7c3RhdGUudmljdG9yeSA/ICdUZXJtIENvbXBsZXRlIFx1MDBCNyBBdGhlbmlhbiBMZWdhY3knIDogJ0Fzc2VtYmx5IENyaXNpcyBcdTAwQjcgVGVybSBFbmRlZCd9PC9kaXY+XG4gICAgICA8aDIgY2xhc3M9XCJnYW1lLXRpdGxlXCIgc3R5bGU9XCJmb250LXNpemU6MzJweDtcIj4ke3Jhbmt9PC9oMj5cbiAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3ViXCI+JHtzdGF0ZS5lbmRSZWFzb259PC9wPlxuICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktZ3JpZFwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PHNwYW4+TGVnYWN5IFNjb3JlPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5zY29yZX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPlNlYXNvbnMgTGVkPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5zZWFzb25JbmRleH0gLyAke3N0YXRlLm1heFNlYXNvbnN9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48c3Bhbj5UcmVhc3VyeSAvIEdyYWluPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS50cmVhc3VyeX0gLyAke3N0YXRlLmdyYWlufTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PHNwYW4+RmxlZXQgLyBTcGFydGEgVGhyZWF0PC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5mbGVldH0gLyAke3N0YXRlLnNwYXJ0YX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPkRlY3JlZXMgUGFzc2VkPC9zcGFuPjxzdHJvbmc+JHtzdGF0ZS5wYXNzZWRCaWxsc308L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxzcGFuPk9zdHJhY2lzbXMgRW5hY3RlZDwvc3Bhbj48c3Ryb25nPiR7c3RhdGUub3N0cmFjaXNtc0NvdW50fTwvc3Ryb25nPjwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgICA8ZGl2IGNsYXNzPVwiY2l2aWMtbm90ZVwiIHN0eWxlPVwiZm9udC1zaXplOjEzLjVweDtcIj5cbiAgICAgICAgPHN0cm9uZz5BdGhlbnMgdnMuIFNwYXJ0YSBDb21wYXJpc29uOjwvc3Ryb25nPiBXaGVyZSBTcGFydGEgZW5mb3JjZWQgc3RhYmlsaXR5IHRocm91Z2ggYSByaWdpZCBtaWxpdGFyeSBvbGlnYXJjaHkgKHR3byBraW5ncywgRXBob3JzLCBhbmQgYSAyOC1lbGRlciBHZXJvdXNpYSksIEF0aGVucyBlbnRydXN0ZWQgd2FyLCBncmFpbiwgYW5kIGxhdyB0byBvcGVuIGNpdGl6ZW4gZGViYXRlIG9uIHRoZSBQbnl4XHUyMDE0ZGVtYW5kaW5nIGNvbnN0YW50IGNvYWxpdGlvbi1idWlsZGluZywgZmlzY2FsIGRpc2NpcGxpbmUsIGFuZCB2aWdpbGFuY2UgYWdhaW5zdCBib3RoIGZhbWluZSBhbmQgZmFjdGlvbi5cbiAgICAgIDwvZGl2PlxuICAgICAgPGRpdiBzdHlsZT1cImRpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO21hcmdpbi10b3A6NHB4O1wiPlxuICAgICAgICA8YnV0dG9uIGlkPVwiYnRuLXJlc3RhcnRcIiBjbGFzcz1cInByaW1hcnktYnRuXCIgc3R5bGU9XCJtaW4td2lkdGg6MjIwcHg7XCI+QmVnaW4gTmV3IEFzc2VtYmx5IFRlcm08L2J1dHRvbj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXkoJ2tsZXBzeWRyYScsIDAuOCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld1Rlcm0oKTtcbiAgICB9KTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FBU0EsZUFBUyxXQUFXLFNBQVMsS0FBSztBQUNoQyxZQUFJLEVBQUUsUUFBUSxpQkFBaUIsRUFBRyxTQUFRLFVBQVUsSUFBSSxPQUFPO0FBQUEsWUFDMUQsUUFBTyxRQUFRLFFBQVEsR0FBRztBQUFBLE1BQ2pDO0FBU0EsZUFBU0EsZ0JBQWU7QUFDdEIsYUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixhQUFLLGVBQWU7QUFBQSxNQUN0QjtBQVNBLE1BQUFBLGNBQWEsVUFBVSxhQUFhLFNBQVMsYUFBYTtBQUN4RCxZQUFJLFFBQVEsQ0FBQyxHQUNULFFBQ0E7QUFFSixZQUFJLEtBQUssaUJBQWlCLEVBQUcsUUFBTztBQUVwQyxhQUFLLFFBQVMsU0FBUyxLQUFLLFNBQVU7QUFDcEMsY0FBSSxJQUFJLEtBQUssUUFBUSxJQUFJLEVBQUcsT0FBTSxLQUFLLFNBQVMsS0FBSyxNQUFNLENBQUMsSUFBSSxJQUFJO0FBQUEsUUFDdEU7QUFFQSxZQUFJLE9BQU8sdUJBQXVCO0FBQ2hDLGlCQUFPLE1BQU0sT0FBTyxPQUFPLHNCQUFzQixNQUFNLENBQUM7QUFBQSxRQUMxRDtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLFlBQVksU0FBUyxVQUFVLE9BQU87QUFDM0QsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRLE9BQ2hDLFdBQVcsS0FBSyxRQUFRLEdBQUc7QUFFL0IsWUFBSSxDQUFDLFNBQVUsUUFBTyxDQUFDO0FBQ3ZCLFlBQUksU0FBUyxHQUFJLFFBQU8sQ0FBQyxTQUFTLEVBQUU7QUFFcEMsaUJBQVMsSUFBSSxHQUFHLElBQUksU0FBUyxRQUFRLEtBQUssSUFBSSxNQUFNLENBQUMsR0FBRyxJQUFJLEdBQUcsS0FBSztBQUNsRSxhQUFHLENBQUMsSUFBSSxTQUFTLENBQUMsRUFBRTtBQUFBLFFBQ3RCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUsZ0JBQWdCLFNBQVMsY0FBYyxPQUFPO0FBQ25FLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUSxPQUNoQyxZQUFZLEtBQUssUUFBUSxHQUFHO0FBRWhDLFlBQUksQ0FBQyxVQUFXLFFBQU87QUFDdkIsWUFBSSxVQUFVLEdBQUksUUFBTztBQUN6QixlQUFPLFVBQVU7QUFBQSxNQUNuQjtBQVNBLE1BQUFBLGNBQWEsVUFBVSxPQUFPLFNBQVMsS0FBSyxPQUFPLElBQUksSUFBSSxJQUFJLElBQUksSUFBSTtBQUNyRSxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLEtBQUssUUFBUSxHQUFHLEVBQUcsUUFBTztBQUUvQixZQUFJLFlBQVksS0FBSyxRQUFRLEdBQUcsR0FDNUIsTUFBTSxVQUFVLFFBQ2hCLE1BQ0E7QUFFSixZQUFJLFVBQVUsSUFBSTtBQUNoQixjQUFJLFVBQVUsS0FBTSxNQUFLLGVBQWUsT0FBTyxVQUFVLElBQUksUUFBVyxJQUFJO0FBRTVFLGtCQUFRLEtBQUs7QUFBQSxZQUNYLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLE9BQU8sR0FBRztBQUFBLFlBQ3JELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsRUFBRSxHQUFHO0FBQUEsWUFDekQsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQzdELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQ2pFLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHO0FBQUEsWUFDckUsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFVBQzNFO0FBRUEsZUFBSyxJQUFJLEdBQUcsT0FBTyxJQUFJLE1BQU0sTUFBSyxDQUFDLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDbEQsaUJBQUssSUFBSSxDQUFDLElBQUksVUFBVSxDQUFDO0FBQUEsVUFDM0I7QUFFQSxvQkFBVSxHQUFHLE1BQU0sVUFBVSxTQUFTLElBQUk7QUFBQSxRQUM1QyxPQUFPO0FBQ0wsY0FBSSxTQUFTLFVBQVUsUUFDbkI7QUFFSixlQUFLLElBQUksR0FBRyxJQUFJLFFBQVEsS0FBSztBQUMzQixnQkFBSSxVQUFVLENBQUMsRUFBRSxLQUFNLE1BQUssZUFBZSxPQUFPLFVBQVUsQ0FBQyxFQUFFLElBQUksUUFBVyxJQUFJO0FBRWxGLG9CQUFRLEtBQUs7QUFBQSxjQUNYLEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLE9BQU87QUFBRztBQUFBLGNBQ3BELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsRUFBRTtBQUFHO0FBQUEsY0FDeEQsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJLEVBQUU7QUFBRztBQUFBLGNBQzVELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSSxJQUFJLEVBQUU7QUFBRztBQUFBLGNBQ2hFO0FBQ0Usb0JBQUksQ0FBQyxLQUFNLE1BQUssSUFBSSxHQUFHLE9BQU8sSUFBSSxNQUFNLE1BQUssQ0FBQyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQzdELHVCQUFLLElBQUksQ0FBQyxJQUFJLFVBQVUsQ0FBQztBQUFBLGdCQUMzQjtBQUVBLDBCQUFVLENBQUMsRUFBRSxHQUFHLE1BQU0sVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJO0FBQUEsWUFDcEQ7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBV0EsTUFBQUEsY0FBYSxVQUFVLEtBQUssU0FBUyxHQUFHLE9BQU8sSUFBSSxTQUFTO0FBQzFELGVBQU8sWUFBWSxNQUFNLE9BQU8sSUFBSSxTQUFTLEtBQUs7QUFBQSxNQUNwRDtBQVdBLE1BQUFBLGNBQWEsVUFBVSxPQUFPLFNBQVMsS0FBSyxPQUFPLElBQUksU0FBUztBQUM5RCxlQUFPLFlBQVksTUFBTSxPQUFPLElBQUksU0FBUyxJQUFJO0FBQUEsTUFDbkQ7QUFZQSxNQUFBQSxjQUFhLFVBQVUsaUJBQWlCLFNBQVMsZUFBZSxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3hGLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsS0FBSyxRQUFRLEdBQUcsRUFBRyxRQUFPO0FBQy9CLFlBQUksQ0FBQyxJQUFJO0FBQ1AscUJBQVcsTUFBTSxHQUFHO0FBQ3BCLGlCQUFPO0FBQUEsUUFDVDtBQUVBLFlBQUksWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxZQUFJLFVBQVUsSUFBSTtBQUNoQixjQUNFLFVBQVUsT0FBTyxPQUNoQixDQUFDLFFBQVEsVUFBVSxVQUNuQixDQUFDLFdBQVcsVUFBVSxZQUFZLFVBQ25DO0FBQ0EsdUJBQVcsTUFBTSxHQUFHO0FBQUEsVUFDdEI7QUFBQSxRQUNGLE9BQU87QUFDTCxtQkFBUyxJQUFJLEdBQUcsU0FBUyxDQUFDLEdBQUcsU0FBUyxVQUFVLFFBQVEsSUFBSSxRQUFRLEtBQUs7QUFDdkUsZ0JBQ0UsVUFBVSxDQUFDLEVBQUUsT0FBTyxNQUNuQixRQUFRLENBQUMsVUFBVSxDQUFDLEVBQUUsUUFDdEIsV0FBVyxVQUFVLENBQUMsRUFBRSxZQUFZLFNBQ3JDO0FBQ0EscUJBQU8sS0FBSyxVQUFVLENBQUMsQ0FBQztBQUFBLFlBQzFCO0FBQUEsVUFDRjtBQUtBLGNBQUksT0FBTyxPQUFRLE1BQUssUUFBUSxHQUFHLElBQUksT0FBTyxXQUFXLElBQUksT0FBTyxDQUFDLElBQUk7QUFBQSxjQUNwRSxZQUFXLE1BQU0sR0FBRztBQUFBLFFBQzNCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUscUJBQXFCLFNBQVMsbUJBQW1CLE9BQU87QUFDN0UsWUFBSTtBQUVKLFlBQUksT0FBTztBQUNULGdCQUFNLFNBQVMsU0FBUyxRQUFRO0FBQ2hDLGNBQUksS0FBSyxRQUFRLEdBQUcsRUFBRyxZQUFXLE1BQU0sR0FBRztBQUFBLFFBQzdDLE9BQU87QUFDTCxlQUFLLFVBQVUsSUFBSSxPQUFPO0FBQzFCLGVBQUssZUFBZTtBQUFBLFFBQ3RCO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFLQSxNQUFBQSxjQUFhLFVBQVUsTUFBTUEsY0FBYSxVQUFVO0FBQ3BELE1BQUFBLGNBQWEsVUFBVSxjQUFjQSxjQUFhLFVBQVU7QUFLNUQsTUFBQUEsY0FBYSxXQUFXO0FBS3hCLE1BQUFBLGNBQWEsZUFBZUE7QUFLNUIsVUFBSSxnQkFBZ0IsT0FBTyxRQUFRO0FBQ2pDLGVBQU8sVUFBVUE7QUFBQSxNQUNuQjtBQUFBO0FBQUE7OztBQy9VQSxNQUFBQyxpQkFBbUI7OztBQzREbkIsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG1CQUFPLEdBQUc7QUFBQSxVQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNKLENBQUM7QUFBQSxFQUNIO0FBRUEsV0FBUyxpQkFBb0IsS0FBYSxjQUFvQjtBQUM1RCxRQUFJO0FBQ0YsWUFBTSxNQUFNLFdBQVcsY0FBYyxRQUFRLEdBQUc7QUFDaEQsVUFBSSxRQUFRLFFBQVEsUUFBUSxPQUFXLFFBQU87QUFDOUMsYUFBTyxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ3ZCLFFBQVE7QUFDTixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGtCQUFrQixLQUFhLE9BQXNCO0FBQzVELFFBQUk7QUFDRixVQUFJLFVBQVUsUUFBVztBQUN2QixtQkFBVyxjQUFjLFdBQVcsR0FBRztBQUN2QztBQUFBLE1BQ0Y7QUFDQSxZQUFNLGFBQWEsS0FBSyxVQUFVLEtBQUs7QUFDdkMsVUFBSSxlQUFlLFFBQVc7QUFDNUIsbUJBQVcsY0FBYyxRQUFRLEtBQUssVUFBVTtBQUFBLE1BQ2xEO0FBQUEsSUFDRixRQUFRO0FBQUEsSUFFUjtBQUFBLEVBQ0Y7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLGNBQTZCO0FBQzNFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGNBQU0sUUFBUSxNQUFNO0FBQUEsVUFBZ0I7QUFBQSxVQUFTLE1BQzNDLFFBQVEsSUFBTyxLQUFLLFlBQVk7QUFBQSxRQUNsQztBQUNBLGVBQU8sVUFBVSxRQUFRLFVBQVUsU0FBWSxlQUFlO0FBQUEsTUFDaEUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0EsV0FBTyxpQkFBaUIsS0FBSyxZQUFZO0FBQUEsRUFDM0M7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLE9BQXNCO0FBQ3BFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGVBQU8sTUFBTSxnQkFBZ0IsU0FBUyxNQUFNLFFBQVEsSUFBSSxLQUFLLEtBQUssQ0FBQztBQUFBLE1BQ3JFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLHNCQUFrQixLQUFLLEtBQUs7QUFDNUIsV0FBTztBQUFBLEVBQ1Q7OztBQ3hLQSxzQkFBbUI7QUFjWixNQUFNLGdCQUFOLGNBQTRCLGNBQUFDLFFBQU8sTUFBTTtBQUFBLElBQ3RDO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBLFFBQXVCLENBQUM7QUFBQSxJQUN4QixXQUF1RixDQUFDO0FBQUEsSUFDeEYsVUFBVTtBQUFBLElBQ1YscUJBQXFCO0FBQUEsSUFDckIsY0FBd0M7QUFBQSxJQUN4QztBQUFBLElBRVIsY0FBYztBQUNaLFlBQU0sRUFBRSxLQUFLLGdCQUFnQixDQUFDO0FBQUEsSUFDaEM7QUFBQSxJQUVBLFVBQWdCO0FBQ2QsV0FBSyxLQUFLLE1BQU0sV0FBVyxzQ0FBc0M7QUFDakUsV0FBSyxLQUFLLE1BQU0sVUFBVSwyQkFBMkI7QUFDckQsV0FBSyxLQUFLLE1BQU0sYUFBYSw4QkFBOEI7QUFDM0QsV0FBSyxLQUFLLE1BQU0sWUFBWSw2QkFBNkI7QUFBQSxJQUMzRDtBQUFBLElBRUEsU0FBZTtBQUNiLFdBQUssUUFBUSxDQUFDO0FBQ2QsV0FBSyxXQUFXLENBQUM7QUFDakIsV0FBSyxVQUFVO0FBQ2YsV0FBSyxxQkFBcUI7QUFHMUIsV0FBSyxLQUFLLEtBQUssSUFBSSxNQUFNLEdBQUcsR0FBRyxTQUFTLEVBQUUsVUFBVSxLQUFLLEdBQUcsRUFBRSxTQUFTLENBQUM7QUFHeEUsZUFBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLEtBQUs7QUFDM0IsY0FBTSxPQUFPLEtBQUssSUFDZjtBQUFBLFVBQ0MsY0FBQUEsUUFBTyxLQUFLLFFBQVEsR0FBRyxLQUFLLE1BQU0sS0FBSztBQUFBLFVBQ3ZDLGNBQUFBLFFBQU8sS0FBSyxRQUFRLEdBQUcsS0FBSyxNQUFNLEtBQUssTUFBTSxTQUFTLElBQUksQ0FBQztBQUFBLFVBQzNELGNBQUFBLFFBQU8sS0FBSyxhQUFhLEtBQUssR0FBRztBQUFBLFVBQ2pDO0FBQUEsVUFDQTtBQUFBLFFBQ0YsRUFDQyxTQUFTLENBQUM7QUFDYixhQUFLLFNBQVMsS0FBSztBQUFBLFVBQ2pCLEdBQUc7QUFBQSxVQUNILElBQUksY0FBQUEsUUFBTyxLQUFLLGFBQWEsS0FBSyxFQUFFO0FBQUEsVUFDcEMsSUFBSSxjQUFBQSxRQUFPLEtBQUssYUFBYSxHQUFHLEVBQUU7QUFBQSxVQUNsQyxXQUFXLGNBQUFBLFFBQU8sS0FBSyxhQUFhLE1BQU0sSUFBSTtBQUFBLFFBQ2hELENBQUM7QUFBQSxNQUNIO0FBR0EsV0FBSyxhQUFhLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBQ2hELFdBQUssY0FBYztBQUduQixXQUFLLFNBQVMsS0FBSyxJQUFJLE1BQU0sR0FBRyxHQUFHLFFBQVEsRUFBRSxVQUFVLEtBQUssSUFBSSxFQUFFLFNBQVMsRUFBRTtBQUc3RSxXQUFLLFdBQVc7QUFHaEIsV0FBSyxZQUFZLEtBQUssTUFBTSxPQUFPLEtBQUssTUFBTSxNQUFNO0FBQ3BELFdBQUssZ0JBQWdCLENBQUMsYUFBa0M7QUFDdEQsYUFBSyxZQUFZLFNBQVMsT0FBTyxTQUFTLE1BQU07QUFBQSxNQUNsRDtBQUNBLFdBQUssTUFBTSxHQUFHLFVBQVUsS0FBSyxhQUFhO0FBRTFDLFdBQUssT0FBTyxLQUFLLFlBQVksTUFBTTtBQUNqQyxZQUFJLEtBQUssZUFBZTtBQUN0QixlQUFLLE1BQU0sSUFBSSxVQUFVLEtBQUssYUFBYTtBQUMzQyxlQUFLLGdCQUFnQjtBQUFBLFFBQ3ZCO0FBQUEsTUFDRixDQUFDO0FBRUQsVUFBSSxLQUFLLGFBQWE7QUFDcEIsYUFBSyxVQUFVLEtBQUssV0FBVztBQUFBLE1BQ2pDO0FBRUEsV0FBSyxLQUFLLE9BQU8sS0FBSyx3QkFBd0IsSUFBSTtBQUFBLElBQ3BEO0FBQUEsSUFFUSxnQkFBc0I7QUFDNUIsWUFBTSxJQUFJLEtBQUs7QUFDZixRQUFFLE1BQU07QUFFUixRQUFFLFVBQVUsU0FBVSxJQUFJO0FBQzFCLFFBQUUsWUFBWSxHQUFHLElBQUksSUFBSSxFQUFFO0FBQzNCLFFBQUUsVUFBVSxVQUFVLENBQUM7QUFDdkIsUUFBRSxnQkFBZ0IsS0FBSyxLQUFLLElBQUksSUFBSSxFQUFFO0FBQ3RDLFFBQUUsVUFBVSxLQUFLLFNBQVUsQ0FBQztBQUM1QixRQUFFLGtCQUFrQixLQUFLLEtBQUssSUFBSSxJQUFJLEVBQUU7QUFFeEMsUUFBRSxVQUFVLFVBQVUsQ0FBQztBQUN2QixRQUFFLGdCQUFnQixLQUFLLEtBQUssSUFBSSxHQUFHLENBQUM7QUFDcEMsUUFBRSxrQkFBa0IsS0FBSyxLQUFLLElBQUksR0FBRyxDQUFDO0FBRXRDLFFBQUUsVUFBVSxTQUFVLENBQUM7QUFDdkIsUUFBRSxTQUFTLEtBQUssR0FBRyxJQUFJLENBQUM7QUFDeEIsUUFBRSxVQUFVLFVBQVUsQ0FBQztBQUN2QixlQUFTLElBQUksS0FBSyxLQUFLLElBQUksS0FBSyxHQUFHO0FBQ2pDLFVBQUUsU0FBUyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsTUFDdkI7QUFBQSxJQUNGO0FBQUEsSUFFUSxhQUFtQjtBQUN6QixZQUFNLGVBQTRCLENBQUMsYUFBYSxXQUFXLFNBQVM7QUFDcEUsWUFBTSxnQkFBMkM7QUFBQSxRQUMvQyxXQUFXO0FBQUEsUUFDWCxTQUFTO0FBQUEsUUFDVCxTQUFTO0FBQUEsTUFDWDtBQUdBLFlBQU0sT0FBTztBQUFBLFFBQ1gsRUFBRSxPQUFPLElBQUksSUFBSSxNQUFNLE9BQU8sTUFBTSxNQUFNLE1BQU0sTUFBTSxJQUFLO0FBQUEsUUFDM0QsRUFBRSxPQUFPLElBQUksSUFBSSxNQUFNLE9BQU8sTUFBTSxNQUFNLE1BQU0sTUFBTSxLQUFLO0FBQUEsUUFDM0QsRUFBRSxPQUFPLElBQUksSUFBSSxNQUFNLE9BQU8sR0FBSyxNQUFNLE1BQU0sTUFBTSxLQUFLO0FBQUEsTUFDNUQ7QUFFQSxVQUFJLE1BQU07QUFDVixlQUFTLElBQUksR0FBRyxJQUFJLEtBQUssUUFBUSxLQUFLO0FBQ3BDLGNBQU0sTUFBTSxLQUFLLENBQUM7QUFDbEIsaUJBQVMsSUFBSSxHQUFHLElBQUksSUFBSSxPQUFPLEtBQUs7QUFDbEMsZ0JBQU0sSUFBSSxLQUFLLElBQUksUUFBUTtBQUUzQixnQkFBTSxPQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxJQUFJLENBQUMsQ0FBQztBQUMxQyxnQkFBTSxVQUFVLGFBQWEsSUFBSTtBQUNqQyxnQkFBTSxRQUFRLGNBQWMsT0FBTztBQUVuQyxnQkFBTSxZQUFZLEtBQUssSUFBSSxVQUFVLEdBQUcsQ0FBQyxFQUFFLFNBQVMsSUFBSSxDQUFDO0FBR3pELGdCQUFNLE9BQU8sS0FBSyxJQUFJLFNBQVM7QUFFL0IsZUFBSyxVQUFVLFNBQVUsSUFBSTtBQUM3QixlQUFLLFlBQVksR0FBRyxHQUFHLElBQUksQ0FBQztBQUU1QixlQUFLLFVBQVUsT0FBTyxDQUFDO0FBQ3ZCLGVBQUssZ0JBQWdCLEtBQUssS0FBSyxJQUFJLElBQUksQ0FBQztBQUN4QyxlQUFLLFVBQVUsR0FBRyxTQUFVLENBQUM7QUFDN0IsZUFBSyxrQkFBa0IsS0FBSyxLQUFLLElBQUksSUFBSSxDQUFDO0FBRTFDLGVBQUssVUFBVSxVQUFVLElBQUk7QUFDN0IsZUFBSyxhQUFhLElBQUksS0FBSyxHQUFHLEtBQUssSUFBSSxHQUFHO0FBQzFDLGVBQUssVUFBVSxLQUFLLFNBQVUsQ0FBQztBQUMvQixlQUFLLGVBQWUsSUFBSSxLQUFLLEdBQUcsS0FBSyxJQUFJLEdBQUc7QUFFNUMsZUFBSyxVQUFVLFVBQVUsQ0FBQztBQUMxQixlQUFLLFdBQVcsR0FBRyxLQUFLLEdBQUc7QUFDM0IsZUFBSyxVQUFVLEdBQUcsU0FBVSxDQUFDO0FBQzdCLGVBQUssYUFBYSxHQUFHLEtBQUssR0FBRztBQUM3QixlQUFLLFVBQVUsU0FBVSxDQUFDO0FBQzFCLGVBQUssWUFBWSxHQUFHLEtBQUssSUFBSSxDQUFDO0FBRTlCLGdCQUFNLE1BQU0sS0FBSyxJQUFJLFNBQVM7QUFDOUIsZUFBSyxlQUFlLEtBQUssT0FBTyxLQUFLO0FBRXJDLG9CQUFVLElBQUksQ0FBQyxNQUFNLEdBQUcsQ0FBQztBQUV6QixnQkFBTSxXQUFZLE1BQU0sS0FBTSxLQUFLLEtBQUs7QUFDeEMsZ0JBQU0sV0FBWSxNQUFNLEtBQU0sSUFBSSxLQUFLO0FBRXZDLGVBQUssTUFBTSxLQUFLO0FBQUEsWUFDZDtBQUFBLFlBQ0E7QUFBQSxZQUNBLElBQUksSUFBSSxPQUFPLEtBQUssSUFBSSxPQUFPLElBQUksUUFBUTtBQUFBLFlBQzNDLElBQUksSUFBSSxLQUFLO0FBQUEsWUFDYixXQUFXLElBQUk7QUFBQSxZQUNmLGFBQWEsTUFBTTtBQUFBLFlBQ25CO0FBQUEsWUFDQSxPQUFPLE1BQU0sTUFBTTtBQUFBLFVBQ3JCLENBQUM7QUFDRDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsZUFBZSxHQUFnQyxRQUFpQixPQUFxQjtBQUMzRixRQUFFLE1BQU07QUFDUixVQUFJLFFBQVE7QUFFVixVQUFFLFVBQVUsR0FBRyxTQUFVLENBQUM7QUFDMUIsVUFBRSxVQUFVO0FBQ1osVUFBRSxPQUFPLEdBQUcsR0FBRztBQUNmLFVBQUUsT0FBTyxJQUFJLEdBQUc7QUFDaEIsVUFBRSxXQUFXO0FBQ2IsVUFBRSxVQUFVLEtBQUssVUFBVSxDQUFDO0FBQzVCLFVBQUUsVUFBVTtBQUNaLFVBQUUsT0FBTyxHQUFHLEdBQUc7QUFDZixVQUFFLE9BQU8sSUFBSSxHQUFHO0FBQ2hCLFVBQUUsV0FBVztBQUViLFVBQUUsVUFBVSxVQUFVLENBQUM7QUFDdkIsVUFBRSxXQUFXLElBQUksS0FBSyxHQUFHO0FBQ3pCLFVBQUUsVUFBVSxLQUFLLFNBQVUsQ0FBQztBQUM1QixVQUFFLGFBQWEsSUFBSSxLQUFLLEdBQUc7QUFBQSxNQUM3QixPQUFPO0FBRUwsVUFBRSxVQUFVLEdBQUcsU0FBVSxDQUFDO0FBQzFCLFVBQUUsVUFBVTtBQUNaLFVBQUUsT0FBTyxHQUFHLEdBQUc7QUFDZixVQUFFLE9BQU8sSUFBSSxHQUFHO0FBQ2hCLFVBQUUsV0FBVztBQUNiLFVBQUUsVUFBVSxLQUFLLE9BQU8sQ0FBQztBQUN6QixVQUFFLFVBQVU7QUFDWixVQUFFLE9BQU8sR0FBRyxHQUFHO0FBQ2YsVUFBRSxPQUFPLElBQUksR0FBRztBQUNoQixVQUFFLFdBQVc7QUFBQSxNQUNmO0FBQUEsSUFDRjtBQUFBLElBRVEsWUFBWSxPQUFlLFFBQXNCO0FBQ3ZELFVBQUksQ0FBQyxLQUFLLE1BQU0sQ0FBQyxLQUFLLE9BQVE7QUFHOUIsWUFBTSxTQUFTLFFBQVEsS0FBSyxHQUFHO0FBQy9CLFlBQU0sU0FBUyxTQUFTLEtBQUssR0FBRztBQUNoQyxZQUFNLGFBQWEsS0FBSyxJQUFJLFFBQVEsTUFBTTtBQUMxQyxXQUFLLEdBQUcsWUFBWSxRQUFRLEtBQUssU0FBUyxHQUFHLEVBQUUsU0FBUyxVQUFVO0FBR2xFLFlBQU0sY0FBYyxjQUFBQSxRQUFPLEtBQUssTUFBTyxTQUFTLE9BQVEsS0FBSyxNQUFNLElBQUk7QUFDdkUsV0FBSyxPQUFPLFlBQVksUUFBUSxNQUFNLFNBQVMsSUFBSSxFQUFFLFNBQVMsV0FBVztBQUd6RSxZQUFNLFdBQVcsY0FBQUEsUUFBTyxLQUFLLE1BQU0sU0FBUyxLQUFLLE1BQU0sSUFBSTtBQUMzRCxXQUFLLFdBQVcsWUFBWSxRQUFRLE1BQU0sU0FBUyxJQUFJLEVBQUUsU0FBUyxRQUFRO0FBRzFFLFlBQU0sbUJBQW1CLGNBQUFBLFFBQU8sS0FBSyxNQUFNLFNBQVMsS0FBSyxNQUFNLElBQUk7QUFDbkUsaUJBQVcsS0FBSyxLQUFLLE9BQU87QUFDMUIsVUFBRSxVQUFVLFlBQVksUUFBUSxFQUFFLElBQUksU0FBUyxFQUFFLEVBQUU7QUFDbkQsVUFBRSxVQUFVLFNBQVMsRUFBRSxZQUFZLGdCQUFnQjtBQUFBLE1BQ3JEO0FBQUEsSUFDRjtBQUFBLElBRUEsVUFBVSxPQUFnQztBQUN4QyxXQUFLLGNBQWM7QUFDbkIsVUFBSSxDQUFDLEtBQUssTUFBTSxPQUFRO0FBRXhCLFlBQU0sZ0JBQTJDO0FBQUEsUUFDL0MsV0FBVztBQUFBLFFBQ1gsU0FBUztBQUFBLFFBQ1QsU0FBUztBQUFBLE1BQ1g7QUFFQSxZQUFNLFdBQVcsTUFBTSxrQkFBa0I7QUFDekMsWUFBTSxXQUFXLEtBQUssTUFBTSxLQUFLLE1BQU0sU0FBUyxRQUFRO0FBRXhELFdBQUssTUFBTSxRQUFRLENBQUMsR0FBRyxNQUFNO0FBQzNCLGNBQU0sSUFBSSxNQUFNLFNBQVMsRUFBRSxPQUFPO0FBRWxDLGNBQU0sUUFDSixNQUFNLFVBQVUsa0JBQWtCLE1BQU0sVUFBVSxXQUM5QyxJQUFJLFdBQ0osRUFBRSxXQUFXO0FBQ25CLFlBQUksRUFBRSxVQUFVLE9BQU87QUFDckIsWUFBRSxRQUFRO0FBQ1YsZUFBSyxlQUFlLEVBQUUsS0FBSyxPQUFPLGNBQWMsRUFBRSxPQUFPLENBQUM7QUFBQSxRQUM1RDtBQUNBLFVBQUUsVUFBVSxTQUFTLEVBQUUsZ0JBQWdCLElBQUksT0FBTyxDQUFHO0FBQUEsTUFDdkQsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVBLHVCQUE2QjtBQUMzQixXQUFLLHFCQUFxQjtBQUFBLElBQzVCO0FBQUEsSUFFQSxrQkFBa0IsUUFBdUI7QUFDdkMsVUFBSSxDQUFDLEtBQUssV0FBWTtBQUN0QixZQUFNLFVBQVUsS0FBSyxXQUFXO0FBQ2hDLFlBQU0sVUFBVSxLQUFLLFdBQVcsSUFBSTtBQUdwQyxZQUFNLGFBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLEtBQUssTUFBTSxTQUFTLEVBQUUsQ0FBQztBQUNqRSxlQUFTLElBQUksR0FBRyxJQUFJLEtBQUssTUFBTSxRQUFRLEtBQUssWUFBWTtBQUN0RCxjQUFNLElBQUksS0FBSyxNQUFNLENBQUM7QUFDdEIsY0FBTSxjQUFjLEVBQUUsUUFBUSxXQUFXO0FBQ3pDLGNBQU0sSUFBSSxLQUFLLElBQ1osT0FBTyxFQUFFLFVBQVUsR0FBRyxFQUFFLFVBQVUsSUFBSSxJQUFJLEtBQUssYUFBYSxDQUFDLEVBQzdELGVBQWUsS0FBSyxPQUFRLEVBQzVCLFNBQVMsRUFBRTtBQUVkLGNBQU0sUUFBUSxFQUFFLFVBQVUsSUFBSSxXQUFXO0FBQ3pDLGNBQU0sT0FBTyxLQUFLLElBQUksRUFBRSxVQUFVLEdBQUcsT0FBTyxJQUFJLGNBQUFBLFFBQU8sS0FBSyxRQUFRLElBQUksR0FBRztBQUUzRSxhQUFLLE9BQU8sSUFBSTtBQUFBLFVBQ2QsU0FBUztBQUFBLFVBQ1QsR0FBRyxVQUFVLGNBQUFBLFFBQU8sS0FBSyxRQUFRLEtBQUssRUFBRTtBQUFBLFVBQ3hDLEdBQUc7QUFBQSxVQUNILFVBQVUsY0FBQUEsUUFBTyxLQUFLLFFBQVEsS0FBSyxHQUFHO0FBQUEsVUFDdEMsT0FBTyxjQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLEdBQUc7QUFBQSxVQUNqQyxNQUFNO0FBQUEsVUFDTixVQUFVLENBQUMsT0FBTztBQUNoQixrQkFBTSxPQUFPLEdBQUc7QUFFaEIsa0JBQU0sWUFBWSxLQUFLLElBQUksT0FBTyxLQUFLLEVBQUUsS0FBSyxPQUFPLFdBQVc7QUFDaEUsY0FBRSxLQUFLLFlBQVk7QUFBQSxVQUNyQjtBQUFBLFVBQ0EsWUFBWSxNQUFNO0FBQ2hCLGNBQUUsUUFBUTtBQUFBLFVBQ1o7QUFBQSxRQUNGLENBQUM7QUFBQSxNQUNIO0FBR0EsWUFBTSxRQUFRLEtBQUssSUFDaEIsS0FBSyxTQUFTLFVBQVUsSUFBSSxTQUFTLFlBQVksYUFBYTtBQUFBLFFBQzdELFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLFdBQVc7QUFBQSxRQUNYLE9BQU8sU0FBUyxZQUFZO0FBQUEsUUFDNUIsaUJBQWlCLFNBQVMsWUFBWTtBQUFBLFFBQ3RDLFNBQVMsRUFBRSxHQUFHLElBQUksR0FBRyxFQUFFO0FBQUEsTUFDekIsQ0FBQyxFQUNBLFVBQVUsR0FBRyxFQUNiLFNBQVMsRUFBRTtBQUVkLFdBQUssT0FBTyxJQUFJO0FBQUEsUUFDZCxTQUFTO0FBQUEsUUFDVCxHQUFHLFVBQVU7QUFBQSxRQUNiLE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxRQUNWLE1BQU07QUFBQSxRQUNOLFlBQVksTUFBTSxNQUFNLFFBQVE7QUFBQSxNQUNsQyxDQUFDO0FBQUEsSUFDSDtBQUFBLElBRUEsb0JBQW9CLFVBQXlCO0FBQzNDLFVBQUksQ0FBQyxLQUFLLFdBQVk7QUFDdEIsWUFBTSxVQUFVLEtBQUssV0FBVztBQUNoQyxZQUFNLFVBQVUsS0FBSyxXQUFXLElBQUk7QUFFcEMsZUFBUyxJQUFJLEdBQUcsSUFBSSxJQUFJLEtBQUs7QUFDM0IsY0FBTSxJQUFJLEtBQUssTUFBTyxJQUFJLElBQUssS0FBSyxNQUFNLE1BQU07QUFDaEQsY0FBTSxRQUFRLEtBQUssSUFDaEIsTUFBTSxFQUFFLFVBQVUsR0FBRyxFQUFFLFVBQVUsSUFBSSxJQUFJLFVBQVUsRUFDbkQsU0FBUyxJQUFJLEVBQ2IsU0FBUyxFQUFFO0FBRWQsYUFBSyxPQUFPLElBQUk7QUFBQSxVQUNkLFNBQVM7QUFBQSxVQUNULEdBQUcsVUFBVSxjQUFBQSxRQUFPLEtBQUssUUFBUSxLQUFLLEVBQUU7QUFBQSxVQUN4QyxHQUFHO0FBQUEsVUFDSCxPQUFPLGNBQUFBLFFBQU8sS0FBSyxRQUFRLE1BQU0sR0FBRztBQUFBLFVBQ3BDLFVBQVUsY0FBQUEsUUFBTyxLQUFLLFFBQVEsS0FBSyxHQUFHO0FBQUEsVUFDdEMsT0FBTyxJQUFJO0FBQUEsVUFDWCxNQUFNO0FBQUEsVUFDTixZQUFZLE1BQU0sTUFBTSxRQUFRO0FBQUEsUUFDbEMsQ0FBQztBQUFBLE1BQ0g7QUFFQSxVQUFJLFVBQVU7QUFDWixhQUFLLFFBQVEsS0FBSyxNQUFNLEtBQUssSUFBSztBQUFBLE1BQ3BDO0FBQUEsSUFDRjtBQUFBLElBRUEsc0JBQTRCO0FBQzFCLFdBQUssUUFBUSxLQUFLLE1BQU0sS0FBSyxJQUFLO0FBQUEsSUFDcEM7QUFBQSxJQUVBLGVBQWUsV0FBeUI7QUFDdEMsV0FBSyxXQUFXO0FBR2hCLFVBQUksS0FBSyxRQUFRO0FBQ2YsY0FBTSxRQUFRLEtBQUssTUFBTSxTQUFTO0FBQ2xDLGNBQU0sVUFBVSxLQUFLLElBQUksS0FBSyxVQUFVLEdBQUcsSUFBSTtBQUMvQyxZQUFJLGdCQUFnQjtBQUNwQixZQUFJLEtBQUsscUJBQXFCLEdBQUc7QUFDL0IsZUFBSyxxQkFBcUIsS0FBSyxJQUFJLEdBQUcsS0FBSyxxQkFBcUIsU0FBUztBQUN6RSwwQkFBZ0IsQ0FBQyxLQUFLLElBQUssS0FBSyxxQkFBcUIsT0FBUSxLQUFLLEVBQUUsSUFBSTtBQUFBLFFBQzFFO0FBQ0EsYUFBSyxPQUFPLElBQUksUUFBUSxVQUFVO0FBQUEsTUFDcEM7QUFHQSxZQUFNLElBQUksS0FBSyxNQUFNO0FBQ3JCLGlCQUFXLEtBQUssS0FBSyxPQUFPO0FBQzFCLGNBQU0sV0FBVyxFQUFFLFFBQVEsTUFBTTtBQUNqQyxjQUFNLFNBQVMsRUFBRSxRQUFRLE1BQU07QUFDL0IsVUFBRSxVQUFVLElBQUksSUFBSSxFQUFFLEtBQUssS0FBSyxJQUFJLEtBQUssVUFBVSxXQUFXLEVBQUUsV0FBVyxJQUFJO0FBQUEsTUFDakY7QUFHQSxpQkFBVyxNQUFNLEtBQUssVUFBVTtBQUM5QixXQUFHLEVBQUUsS0FBSyxHQUFHLEtBQUs7QUFDbEIsV0FBRyxFQUFFLEtBQUssR0FBRyxLQUFLO0FBQ2xCLFdBQUcsRUFBRSxRQUFRLEdBQUcsWUFBWSxLQUFLLElBQUksS0FBSyxVQUFVLE1BQU0sR0FBRyxFQUFFLElBQUksSUFBSSxJQUFJO0FBQzNFLFlBQUksR0FBRyxFQUFFLElBQUksSUFBSyxJQUFHLEVBQUUsSUFBSSxLQUFLLE1BQU0sUUFBUTtBQUM5QyxZQUFJLEdBQUcsRUFBRSxJQUFJLEtBQUssTUFBTSxTQUFTLE1BQU07QUFDckMsYUFBRyxFQUFFLElBQUk7QUFDVCxhQUFHLEVBQUUsSUFBSSxjQUFBQSxRQUFPLEtBQUssUUFBUSxHQUFHLEtBQUssTUFBTSxLQUFLO0FBQUEsUUFDbEQ7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRUEsT0FBTyxPQUFlLE9BQXFCO0FBQ3pDLFlBQU0sS0FBSyxLQUFLLElBQUksUUFBUSxLQUFNLElBQUk7QUFDdEMsV0FBSyxlQUFlLEVBQUU7QUFBQSxJQUN4QjtBQUFBLEVBQ0Y7OztBQy9VQSxXQUFTLFFBQVEsR0FBbUI7QUFDbEMsV0FBTyxPQUFPLFNBQVMsQ0FBQyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLENBQUMsQ0FBQyxJQUFJO0FBQUEsRUFDNUQ7QUFFQSxpQkFBZSxjQUFjLEtBQXNDO0FBQ2pFLFVBQU0sTUFBTSxNQUFNLFVBQTBCLEtBQUssSUFBSTtBQUNyRCxXQUFPLE9BQU8sUUFBUSxZQUFZLE1BQU07QUFBQSxFQUMxQztBQUVBLFdBQVMsZUFBZSxLQUFhLE9BQXNCO0FBQ3pELFNBQUssVUFBVSxLQUFLLEtBQUs7QUFBQSxFQUMzQjtBQUdPLFdBQVMsWUFBWSxVQUF3QixDQUFDLEdBQWlCO0FBQ3BFLFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksUUFBUSxRQUFRLFFBQVEsU0FBUyxLQUFLO0FBQzFDLFVBQU0saUJBQWlCLFFBQVE7QUFDL0IsVUFBTSxxQkFBcUIsS0FBSyxJQUFJLEdBQUcsUUFBUSxzQkFBc0IsRUFBRTtBQUN2RSxVQUFNLE1BQU0sUUFBUSxRQUFRLE1BQU0sWUFBWSxJQUFJO0FBRWxELFFBQUksTUFBMkI7QUFDL0IsUUFBSSxhQUE4QjtBQUNsQyxRQUFJLFVBQTJCO0FBQy9CLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxXQUFXO0FBQ2YsUUFBSSxvQkFBb0I7QUFFeEIsVUFBTSxXQUFXLG9CQUFJLElBQXlCO0FBQzlDLFVBQU0sVUFBVSxvQkFBSSxJQUF5QjtBQUM3QyxVQUFNLGVBQWUsb0JBQUksSUFBMkI7QUFDcEQsVUFBTSxpQkFBaUIsb0JBQUksSUFBWTtBQUN2QyxVQUFNLGlCQUFpQixvQkFBSSxJQUF5QztBQUNwRSxVQUFNLFlBQVksb0JBQUksSUFBb0I7QUFFMUMsUUFBSSxhQUlPO0FBQ1gsUUFBSSxhQUF5RDtBQUM3RCxRQUFJLGdCQUErQjtBQUNuQyxRQUFJLGdCQUFnQjtBQUVwQixRQUFJLGdCQUFnQjtBQUNsQixXQUFLLGNBQWMsY0FBYyxFQUFFLEtBQUssQ0FBQyxVQUFVO0FBQ2pELFlBQUksQ0FBQyxZQUFZLENBQUMscUJBQXFCLFVBQVUsTUFBTTtBQUNyRCxrQkFBUTtBQUNSLG9CQUFVO0FBQUEsUUFDWjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFlBQWtCO0FBQ3pCLFVBQUksV0FBWSxZQUFXLEtBQUssUUFBUSxRQUFRLElBQUk7QUFDcEQsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQ2xDLFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUFBLElBQ3BDO0FBRUEsYUFBUyxnQkFBcUM7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFDckIsVUFBSSxJQUFLLFFBQU87QUFDaEIsWUFBTSxPQUNKLFFBQVEsa0JBQ1AsTUFBTTtBQUNMLGNBQU0sV0FDSixXQUFXLGdCQUNWLFdBQ0U7QUFDTCxZQUFJLENBQUMsU0FBVSxPQUFNLElBQUksTUFBTSwwQkFBMEI7QUFDekQsZUFBTyxJQUFJLFNBQVM7QUFBQSxNQUN0QjtBQUNGLFVBQUk7QUFDRixjQUFNLEtBQUs7QUFDWCxxQkFBYSxJQUFJLFdBQVc7QUFDNUIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGtCQUFVLElBQUksV0FBVztBQUN6QixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLG1CQUFXLFFBQVEsSUFBSSxXQUFXO0FBQ2xDLGtCQUFVO0FBQ1YsZUFBTztBQUFBLE1BQ1QsUUFBUTtBQUNOLGNBQU07QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxXQUFXLEtBQWdEO0FBQ3hFLFVBQUk7QUFFRixjQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sR0FBRyxDQUFDO0FBQ25DLFlBQUksQ0FBQyxJQUFJLEdBQUksUUFBTztBQUNwQixlQUFPLE1BQU0sSUFBSSxZQUFZO0FBQUEsTUFDL0IsUUFBUTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLGNBQWMsVUFBK0M7QUFDMUUsVUFBSSxTQUFVLFFBQU87QUFDckIsWUFBTSxTQUFTLFFBQVEsSUFBSSxRQUFRO0FBQ25DLFVBQUksT0FBUSxRQUFPO0FBQ25CLFlBQU0sV0FBVyxlQUFlLElBQUksUUFBUTtBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUVyQixZQUFNLFFBQVEsWUFBWTtBQUN4QixZQUFJO0FBQ0YsZ0JBQU0sY0FBYyxhQUFhLElBQUksUUFBUTtBQUM3QyxjQUFJLGFBQWE7QUFDZixrQkFBTTtBQUNOLGdCQUFJLFNBQVUsUUFBTztBQUNyQixrQkFBTSxZQUFZLFFBQVEsSUFBSSxRQUFRO0FBQ3RDLGdCQUFJLFVBQVcsUUFBTztBQUFBLFVBQ3hCO0FBQ0EsZ0JBQU0sV0FBVyxjQUFjO0FBQy9CLGNBQUksQ0FBQyxTQUFVLFFBQU87QUFDdEIsY0FBSSxRQUFRLFNBQVMsSUFBSSxRQUFRO0FBQ2pDLGNBQUksQ0FBQyxPQUFPO0FBQ1YsZ0JBQUksZUFBZSxJQUFJLFFBQVEsRUFBRyxRQUFPO0FBQ3pDLGtCQUFNLFVBQVUsTUFBTSxXQUFXLFFBQVE7QUFDekMsZ0JBQUksQ0FBQyxXQUFXLFNBQVUsUUFBTztBQUNqQyxvQkFBUTtBQUFBLFVBQ1Y7QUFFQSxnQkFBTSxNQUFNLE1BQU0sU0FBUyxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUN6RCxjQUFJLFNBQVUsUUFBTztBQUNyQixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsa0JBQVEsSUFBSSxVQUFVLEdBQUc7QUFDekIsaUJBQU87QUFBQSxRQUNULFFBQVE7QUFDTixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsaUJBQU87QUFBQSxRQUNULFVBQUU7QUFDQSx5QkFBZSxPQUFPLFFBQVE7QUFBQSxRQUNoQztBQUFBLE1BQ0YsR0FBRztBQUNILHFCQUFlLElBQUksVUFBVSxJQUFJO0FBQ2pDLGFBQU87QUFBQSxJQUNUO0FBRUEsYUFBUyxRQUFRLFNBQVMsR0FBUztBQUNqQztBQUNBLG1CQUFhO0FBQ2Isc0JBQWdCO0FBQ2hCLFVBQUksQ0FBQyxXQUFZO0FBQ2pCLFlBQU0sU0FBUztBQUNmLG1CQUFhO0FBQ2IsVUFBSTtBQUNGLFlBQUksU0FBUyxLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUsseUJBQXlCO0FBQ2pFLGdCQUFNLElBQUksSUFBSTtBQUNkLGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsQ0FBQztBQUMxQyxpQkFBTyxLQUFLLEtBQUssaUJBQWlCLE9BQU8sS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUMzRCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLEdBQUcsSUFBSSxTQUFTLEdBQUk7QUFDN0QsaUJBQU8sT0FBTyxLQUFLLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDdEMsT0FBTztBQUNMLGlCQUFPLE9BQU8sS0FBSztBQUFBLFFBQ3JCO0FBQUEsTUFDRixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxhQUFTLFlBQVksS0FBYSxNQUFzQixLQUFtQjtBQUN6RSxzQkFBZ0I7QUFDaEIsV0FBSyxjQUFjLEdBQUcsRUFBRSxLQUFLLENBQUMsV0FBVztBQUN2QyxZQUFJLFFBQVEsaUJBQWlCLGtCQUFrQixLQUFLO0FBQ2xELDBCQUFnQjtBQUFBLFFBQ2xCO0FBQ0EsWUFBSSxZQUFZLFFBQVEsaUJBQWlCLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTO0FBQ3BFO0FBQUEsUUFDRjtBQUNBLFlBQUksSUFBSSxVQUFVLGFBQWE7QUFDN0IsdUJBQWEsRUFBQyxLQUFLLEtBQUk7QUFDdkI7QUFBQSxRQUNGO0FBQ0EsY0FBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGNBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsY0FBTSxZQUFZLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsZUFBTyxTQUFTO0FBQ2hCLGVBQU8sT0FBTyxLQUFLLFFBQVE7QUFDM0IsZUFBTyxRQUFRLElBQUk7QUFDbkIsYUFBSyxRQUFRLE9BQU87QUFDcEIsY0FBTSxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssVUFBVSxDQUFDO0FBQzNDLFlBQUksU0FBUyxLQUFLLEtBQUssS0FBSyx5QkFBeUI7QUFDbkQsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBSyxLQUFLLGlCQUFpQixHQUFHLENBQUM7QUFDL0IsZUFBSyxLQUFLLHdCQUF3QixXQUFXLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDaEUsT0FBTztBQUNMLGVBQUssS0FBSyxRQUFRO0FBQUEsUUFDcEI7QUFDQSxlQUFPLFVBQVUsTUFBTTtBQUNyQixjQUFJLFlBQVksV0FBVyxRQUFRO0FBQ2pDLHlCQUFhO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLE1BQU07QUFDYixxQkFBYSxFQUFDLEtBQUssUUFBUSxLQUFJO0FBQUEsTUFDakMsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFFBQVEsVUFBa0IsT0FBdUIsQ0FBQyxHQUFTO0FBQ2xFLFVBQUksU0FBVTtBQUNkLFVBQUksWUFBWSxRQUFRLFlBQVksa0JBQWtCLFNBQVU7QUFDaEUsY0FBUSxLQUFLLFVBQVUsQ0FBQztBQUN4QixZQUFNLE1BQU0sRUFBRTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxhQUFhO0FBQy9DLHFCQUFhLEVBQUMsS0FBSyxVQUFVLEtBQUk7QUFDakM7QUFBQSxNQUNGO0FBQ0Esa0JBQVksVUFBVSxNQUFNLEdBQUc7QUFBQSxJQUNqQztBQUVBLG1CQUFlLFNBQXdCO0FBQ3JDLFVBQUksU0FBVTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxTQUFVO0FBQ2YsVUFBSSxTQUFTLFVBQVUsYUFBYTtBQUNsQyxZQUFJO0FBQ0YsZ0JBQU0sU0FBUyxPQUFPO0FBQUEsUUFDeEIsUUFBUTtBQUNOO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLFNBQVMsVUFBVSxXQUFXO0FBQ2hDLGNBQU0sTUFBTTtBQUNaLFlBQUksY0FBYyxDQUFDLFVBQVU7QUFDM0IsZ0JBQU0sRUFBQyxLQUFLLEtBQUksSUFBSTtBQUNwQix1QkFBYTtBQUNiLHNCQUFZLEtBQUssTUFBTSxhQUFhO0FBQUEsUUFDdEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFVBQU0sUUFBUSxJQUFJLGdCQUFnQjtBQUNsQyxVQUFNLE1BQU8sV0FBaUM7QUFDOUMsUUFBSSxLQUFLLGtCQUFrQjtBQUN6QixZQUFNLFlBQVksTUFBTTtBQUN0QixhQUFLLE9BQU87QUFBQSxNQUNkO0FBQ0EsVUFBSSxpQkFBaUIsZUFBZSxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUNyRSxVQUFJLGlCQUFpQixXQUFXLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQUEsSUFDbkU7QUFFQSxXQUFPO0FBQUEsTUFDTCxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0EsTUFBTSxLQUFLLFFBQVE7QUFDakIsWUFBSSxTQUFVLFFBQU8sRUFBQyxRQUFRLENBQUMsR0FBRyxRQUFRLE9BQU8sS0FBSyxNQUFNLEVBQUM7QUFDN0QsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFFBQVE7QUFBQSxVQUNaLE9BQU8sUUFBUSxNQUFNLEVBQUUsSUFBSSxDQUFDLENBQUMsS0FBSyxHQUFHLE1BQU07QUFDekMsMkJBQWUsSUFBSSxHQUFHO0FBQ3RCLGtCQUFNLFFBQVEsWUFBWTtBQUN4QixvQkFBTSxRQUFRLE1BQU0sV0FBVyxHQUFHO0FBQ2xDLGtCQUFJLENBQUMsU0FBUyxVQUFVO0FBQ3RCLHVCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsY0FDRjtBQUNBLGtCQUFJLEtBQUs7QUFDUCxvQkFBSTtBQUNGLHdCQUFNLE1BQU0sTUFBTSxJQUFJLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3BELHNCQUFJLFVBQVU7QUFDWiwyQkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGtCQUNGO0FBQ0EsMEJBQVEsSUFBSSxLQUFLLEdBQUc7QUFDcEIseUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRixRQUFRO0FBQ04seUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRjtBQUFBLGNBQ0Y7QUFDQSx1QkFBUyxJQUFJLEtBQUssS0FBSztBQUN2QixxQkFBTyxLQUFLLEdBQUc7QUFBQSxZQUNqQixHQUFHO0FBQ0gsa0JBQU0sVUFBVSxLQUFLLFFBQVEsTUFBTTtBQUNqQyxrQkFBSSxhQUFhLElBQUksR0FBRyxNQUFNLFNBQVM7QUFDckMsNkJBQWEsT0FBTyxHQUFHO0FBQUEsY0FDekI7QUFBQSxZQUNGLENBQUM7QUFDRCx5QkFBYSxJQUFJLEtBQUssT0FBTztBQUM3QixtQkFBTztBQUFBLFVBQ1QsQ0FBQztBQUFBLFFBQ0g7QUFDQSxlQUFPLEVBQUMsUUFBUSxPQUFNO0FBQUEsTUFDeEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsUUFBUSxVQUFVLE9BQU8sQ0FBQyxHQUFHO0FBQzNCLFlBQUksWUFBWSxNQUFPO0FBQ3ZCLGNBQU0sV0FBVyxjQUFjO0FBQy9CLFlBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxlQUFlLENBQUMsUUFBUztBQUM3RCxjQUFNLFNBQVMsS0FBSyxZQUFZO0FBQ2hDLGNBQU0sSUFBSSxJQUFJO0FBQ2QsY0FBTSxPQUFPLFVBQVUsSUFBSSxRQUFRO0FBQ25DLFlBQUksU0FBUyxLQUFLLFNBQVMsVUFBYSxJQUFJLE9BQU8sT0FBUTtBQUMzRCxrQkFBVSxJQUFJLFVBQVUsQ0FBQztBQUV6QixhQUFLLGNBQWMsUUFBUSxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQzVDLGNBQUksWUFBWSxTQUFTLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxRQUFTO0FBQ3RELGdCQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsZ0JBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsaUJBQU8sU0FBUztBQUNoQixnQkFBTSxXQUFXLEtBQUssUUFBUTtBQUM5QixnQkFBTSxTQUFTLEtBQUssVUFBVTtBQUM5QixjQUFJLE9BQU8sY0FBYztBQUN2QixtQkFBTyxhQUFhLFFBQ2xCLFNBQVMsSUFDTCxLQUFLLElBQUksTUFBTSxZQUFZLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxNQUFNLElBQzFEO0FBQUEsVUFDUjtBQUNBLGVBQUssS0FBSyxRQUFRLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsaUJBQU8sUUFBUSxJQUFJO0FBQ25CLGVBQUssUUFBUSxPQUFPO0FBQ3BCLGlCQUFPLE1BQU07QUFBQSxRQUNmLENBQUM7QUFBQSxNQUNIO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFDYiw0QkFBb0I7QUFDcEIsZ0JBQVEsUUFBUSxJQUFJO0FBQ3BCLGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUFBLE1BQzFEO0FBQUEsTUFDQSxhQUFhO0FBQ1gsNEJBQW9CO0FBQ3BCLGdCQUFRLENBQUM7QUFDVCxrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFDeEQsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUFBLE1BQ2YsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxVQUFVO0FBQ1IsbUJBQVc7QUFDWCxnQkFBUTtBQUNSLGNBQU0sTUFBTTtBQUNaLGNBQU0sVUFBVTtBQUNoQixjQUFNO0FBQ04scUJBQWE7QUFDYixrQkFBVTtBQUNWLGtCQUFVO0FBQ1YsYUFBSyxTQUFTLFFBQVEsRUFBRSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUNoYk8sTUFBTSxrQkFBTixNQUFzQjtBQUFBLElBQ25CO0FBQUEsSUFDQSxTQUFTO0FBQUEsSUFDVCxhQUFhO0FBQUEsSUFFckIsY0FBYztBQUNaLFdBQUssUUFBUSxZQUFZO0FBQUEsUUFDdkIsV0FBVztBQUFBLFFBQ1gsV0FBVztBQUFBLFFBQ1gsZ0JBQWdCO0FBQUEsUUFDaEIsb0JBQW9CO0FBQUEsTUFDdEIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVBLE1BQU0sVUFBeUI7QUFDN0IsVUFBSSxLQUFLLE9BQVE7QUFDakIsV0FBSyxTQUFTO0FBQ2QsWUFBTSxLQUFLLE1BQU0sS0FBSztBQUFBLFFBQ3BCLEtBQUs7QUFBQSxRQUNMLFdBQVc7QUFBQSxRQUNYLFVBQVU7QUFBQSxRQUNWLFFBQVE7QUFBQSxRQUNSLE9BQU87QUFBQSxRQUNQLFFBQVE7QUFBQSxRQUNSLE1BQU07QUFBQSxRQUNOLFNBQVM7QUFBQSxRQUNULE9BQU87QUFBQSxNQUNULENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFQSxvQkFBMEI7QUFDeEIsV0FBSyxNQUFNLE9BQU87QUFDbEIsVUFBSSxDQUFDLEtBQUssWUFBWTtBQUNwQixhQUFLLGFBQWE7QUFDbEIsYUFBSyxNQUFNLFFBQVEsT0FBTyxFQUFFLE1BQU0sTUFBTSxRQUFRLE1BQU0sUUFBUSxJQUFJLENBQUM7QUFBQSxNQUNyRTtBQUFBLElBQ0Y7QUFBQSxJQUVBLEtBQUssS0FBYSxTQUFTLE1BQVk7QUFDckMsV0FBSyxNQUFNLFFBQVEsS0FBSyxFQUFFLFFBQVEsUUFBUSxLQUFLLENBQUM7QUFBQSxJQUNsRDtBQUFBLElBRUEsYUFBc0I7QUFDcEIsWUFBTSxRQUFRLEtBQUssTUFBTSxXQUFXO0FBQ3BDLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFQSxVQUFtQjtBQUNqQixhQUFPLEtBQUssTUFBTSxRQUFRO0FBQUEsSUFDNUI7QUFBQSxFQUNGOzs7QUM5REEscUJBQXlCO0FBR3pCLE1BQU8sd0JBQVEsYUFBQUM7OztBQ0RSLE1BQU0sY0FBNEI7QUFBQSxJQUN2QztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsZ0JBQWdCO0FBQUEsTUFDaEIsbUJBQW1CO0FBQUEsTUFDbkIsYUFBYSxFQUFFLFdBQVcsSUFBSSxTQUFTLElBQUksU0FBUyxJQUFJO0FBQUEsTUFDeEQsUUFBUSxFQUFFLE9BQU8sSUFBSSxRQUFRLEtBQUssV0FBVyxHQUFHLFNBQVMsSUFBSSxTQUFTLEdBQUc7QUFBQSxNQUN6RSxRQUFRLEVBQUUsT0FBTyxLQUFLLE9BQU8sS0FBSyxRQUFRLElBQUksV0FBVyxJQUFJLFNBQVMsR0FBRztBQUFBLElBQzNFO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsZ0JBQWdCO0FBQUEsTUFDaEIsbUJBQW1CO0FBQUEsTUFDbkIsYUFBYSxFQUFFLFdBQVcsSUFBSSxTQUFTLElBQUksU0FBUyxJQUFJO0FBQUEsTUFDeEQsUUFBUSxFQUFFLE9BQU8sSUFBSSxPQUFPLEdBQUcsUUFBUSxLQUFLLFNBQVMsSUFBSSxXQUFXLEdBQUcsU0FBUyxHQUFHO0FBQUEsTUFDbkYsUUFBUSxFQUFFLE9BQU8sS0FBSyxPQUFPLEtBQUssUUFBUSxJQUFJLFdBQVcsS0FBSyxTQUFTLEdBQUc7QUFBQSxJQUM1RTtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLGFBQWEsRUFBRSxXQUFXLElBQUksU0FBUyxJQUFJLFNBQVMsR0FBRztBQUFBLE1BQ3ZELFFBQVEsRUFBRSxPQUFPLElBQUksV0FBVyxHQUFHLFNBQVMsR0FBRyxRQUFRLEdBQUc7QUFBQSxJQUM1RDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLGFBQWEsRUFBRSxXQUFXLElBQUksU0FBUyxHQUFHLFNBQVMsRUFBRTtBQUFBLE1BQ3JELFFBQVEsRUFBRSxPQUFPLElBQUksT0FBTyxHQUFHLFdBQVcsR0FBRyxTQUFTLEVBQUU7QUFBQSxJQUMxRDtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLE1BQU07QUFBQSxNQUNOLFNBQVM7QUFBQSxNQUNULGdCQUFnQjtBQUFBLE1BQ2hCLGFBQWEsRUFBRSxXQUFXLElBQUksU0FBUyxHQUFHLFNBQVMsR0FBRztBQUFBLE1BQ3RELFFBQVEsRUFBRSxPQUFPLElBQUksU0FBUyxJQUFJLFNBQVMsRUFBRTtBQUFBLElBQy9DO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsZ0JBQWdCO0FBQUEsTUFDaEIsYUFBYSxFQUFFLFdBQVcsS0FBSyxTQUFTLElBQUksU0FBUyxHQUFHO0FBQUEsTUFDeEQsUUFBUSxFQUFFLE9BQU8sSUFBSSxTQUFTLEdBQUcsU0FBUyxHQUFHLFdBQVcsR0FBRztBQUFBLElBQzdEO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsZ0JBQWdCO0FBQUEsTUFDaEIsWUFBWTtBQUFBLE1BQ1osYUFBYSxFQUFFLFdBQVcsR0FBRyxTQUFTLElBQUksU0FBUyxHQUFHO0FBQUEsTUFDdEQsUUFBUSxFQUFFLFdBQVcsR0FBRyxTQUFTLElBQUksU0FBUyxJQUFJLFFBQVEsRUFBRTtBQUFBLElBQzlEO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsZ0JBQWdCO0FBQUEsTUFDaEIsWUFBWTtBQUFBLE1BQ1osYUFBYSxFQUFFLFdBQVcsSUFBSSxTQUFTLElBQUksU0FBUyxHQUFHO0FBQUEsTUFDdkQsUUFBUSxFQUFFLFdBQVcsSUFBSSxTQUFTLElBQUksU0FBUyxJQUFJLE9BQU8sR0FBRztBQUFBLElBQy9EO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsTUFBTTtBQUFBLE1BQ04sU0FBUztBQUFBLE1BQ1QsZ0JBQWdCO0FBQUEsTUFDaEIsWUFBWTtBQUFBLE1BQ1osYUFBYSxFQUFFLFdBQVcsSUFBSSxTQUFTLElBQUksU0FBUyxHQUFHO0FBQUEsTUFDdkQsUUFBUSxFQUFFLFNBQVMsSUFBSSxTQUFTLEdBQUcsT0FBTyxHQUFHO0FBQUEsSUFDL0M7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixhQUFhLEVBQUUsV0FBVyxJQUFJLFNBQVMsR0FBRyxTQUFTLElBQUk7QUFBQSxNQUN2RCxRQUFRLEVBQUUsVUFBVSxJQUFJLE9BQU8sR0FBRyxXQUFXLElBQUksU0FBUyxHQUFHO0FBQUEsSUFDL0Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixhQUFhLEVBQUUsV0FBVyxLQUFLLFNBQVMsR0FBRyxTQUFTLEdBQUc7QUFBQSxNQUN2RCxRQUFRLEVBQUUsVUFBVSxHQUFHLFNBQVMsSUFBSSxTQUFTLEdBQUcsV0FBVyxJQUFJO0FBQUEsSUFDakU7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixhQUFhLEVBQUUsV0FBVyxJQUFJLFNBQVMsR0FBRyxTQUFTLEVBQUU7QUFBQSxNQUNyRCxRQUFRLEVBQUUsVUFBVSxJQUFJLFdBQVcsR0FBRyxTQUFTLElBQUksUUFBUSxFQUFFO0FBQUEsSUFDL0Q7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixhQUFhLEVBQUUsV0FBVyxLQUFLLFNBQVMsSUFBSSxTQUFTLEdBQUc7QUFBQSxNQUN4RCxRQUFRLEVBQUUsVUFBVSxJQUFJLFdBQVcsSUFBSSxTQUFTLEdBQUcsU0FBUyxFQUFFO0FBQUEsSUFDaEU7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixhQUFhLEVBQUUsV0FBVyxHQUFHLFNBQVMsSUFBSSxTQUFTLEdBQUc7QUFBQSxNQUN0RCxRQUFRLEVBQUUsUUFBUSxLQUFLLE9BQU8sR0FBRyxPQUFPLEdBQUcsU0FBUyxHQUFHO0FBQUEsSUFDekQ7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixhQUFhLEVBQUUsV0FBVyxHQUFHLFNBQVMsS0FBSyxTQUFTLEdBQUc7QUFBQSxNQUN2RCxRQUFRLEVBQUUsUUFBUSxLQUFLLE9BQU8sR0FBRyxTQUFTLElBQUksU0FBUyxHQUFHO0FBQUEsSUFDNUQ7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixNQUFNO0FBQUEsTUFDTixTQUFTO0FBQUEsTUFDVCxnQkFBZ0I7QUFBQSxNQUNoQixtQkFBbUI7QUFBQSxNQUNuQixhQUFhLEVBQUUsV0FBVyxJQUFJLFNBQVMsSUFBSSxTQUFTLEdBQUc7QUFBQSxNQUN2RCxRQUFRLEVBQUUsT0FBTyxJQUFJLE9BQU8sSUFBSSxRQUFRLEtBQUssV0FBVyxJQUFJLFNBQVMsRUFBRTtBQUFBLE1BQ3ZFLFFBQVEsRUFBRSxPQUFPLEtBQUssT0FBTyxLQUFLLFFBQVEsSUFBSSxXQUFXLElBQUk7QUFBQSxJQUMvRDtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGtCQUFtQztBQUFBLElBQzlDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixPQUFPLENBQUMsV0FBVztBQUNqQixZQUFJLE9BQTRDO0FBQ2hELFlBQUksT0FBTztBQUNYLFFBQUMsQ0FBQyxhQUFhLFdBQVcsU0FBUyxFQUFZLFFBQVEsQ0FBQyxNQUFNO0FBQzVELGNBQUksT0FBTyxZQUFZLENBQUMsSUFBSSxNQUFNO0FBQ2hDLG1CQUFPLE9BQU8sWUFBWSxDQUFDO0FBQzNCLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0YsQ0FBQztBQUNELGVBQU87QUFBQSxVQUNMLFVBQVU7QUFBQSxVQUNWLGdCQUFnQjtBQUFBLFVBQ2hCLFVBQVUsMkJBQTJCLElBQUk7QUFBQSxRQUMzQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsTUFBTTtBQUFBLE1BQ04sT0FBTyxPQUFPO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsTUFDWjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxNQUFNO0FBQUEsTUFDTixPQUFPLE9BQU87QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLGFBQWE7QUFBQSxRQUNiLFVBQVU7QUFBQSxNQUNaO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFdBQVc7QUFBQSxNQUNYLE1BQU07QUFBQSxNQUNOLE9BQU8sQ0FBQyxXQUFXO0FBQ2pCLGNBQU0sU0FBUyxPQUFPLGFBQWEsV0FBVyxPQUFPLGFBQWE7QUFDbEUsZUFBTztBQUFBLFVBQ0wsVUFBVSxTQUFTLEtBQUs7QUFBQSxVQUN4QixhQUFhO0FBQUEsVUFDYixVQUFVLFNBQ04sNEVBQ0E7QUFBQSxRQUNOO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRU8sTUFBTSxzQkFBMEM7QUFBQSxJQUNyRDtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsYUFDRTtBQUFBLE1BQ0YsU0FBUztBQUFBLFFBQ1A7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLE1BQU07QUFBQSxVQUNOLFNBQVMsRUFBRSxVQUFVLEtBQUssV0FBVyxHQUFHLFNBQVMsR0FBRyxTQUFTLEVBQUU7QUFBQSxVQUMvRCxZQUFZO0FBQUEsUUFDZDtBQUFBLFFBQ0E7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLE1BQU07QUFBQSxVQUNOLFNBQVMsRUFBRSxVQUFVLEdBQUcsUUFBUSxHQUFHLFNBQVMsSUFBSSxTQUFTLEdBQUc7QUFBQSxVQUM1RCxZQUFZO0FBQUEsUUFDZDtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsYUFDRTtBQUFBLE1BQ0YsU0FBUztBQUFBLFFBQ1A7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLE1BQU07QUFBQSxVQUNOLFNBQVMsRUFBRSxPQUFPLEtBQUssV0FBVyxHQUFHLFNBQVMsR0FBRyxTQUFTLEVBQUU7QUFBQSxVQUM1RCxZQUFZO0FBQUEsUUFDZDtBQUFBLFFBQ0E7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLE1BQU07QUFBQSxVQUNOLFNBQVMsRUFBRSxPQUFPLEdBQUcsU0FBUyxJQUFJLFNBQVMsR0FBRztBQUFBLFVBQzlDLFlBQVk7QUFBQSxRQUNkO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRU8sTUFBTSx5QkFBbUM7QUFBQSxJQUM5QztBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNGOzs7QUMxUUEsTUFBTSxVQUF3QixDQUFDLFVBQVUsVUFBVSxVQUFVLFFBQVE7QUFDckUsTUFBTSxjQUFjO0FBQ3BCLE1BQU0sWUFBWTtBQUVsQixXQUFTLE1BQU0sR0FBVyxJQUFZLElBQW9CO0FBQ3hELFdBQU8sS0FBSyxJQUFJLElBQUksS0FBSyxJQUFJLElBQUksS0FBSyxNQUFNLENBQUMsQ0FBQyxDQUFDO0FBQUEsRUFDakQ7QUFFQSxXQUFTLHdCQUF5RDtBQUNoRSxXQUFPO0FBQUEsTUFDTCxXQUFXO0FBQUEsUUFDVCxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixVQUFVO0FBQUEsUUFDVixZQUFZO0FBQUEsUUFDWixTQUFTO0FBQUEsUUFDVCxlQUFlO0FBQUEsTUFDakI7QUFBQSxNQUNBLFNBQVM7QUFBQSxRQUNQLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLFVBQVU7QUFBQSxRQUNWLFVBQVU7QUFBQSxRQUNWLFlBQVk7QUFBQSxRQUNaLFNBQVM7QUFBQSxRQUNULGVBQWU7QUFBQSxNQUNqQjtBQUFBLE1BQ0EsU0FBUztBQUFBLFFBQ1AsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsVUFBVTtBQUFBLFFBQ1YsVUFBVTtBQUFBLFFBQ1YsWUFBWTtBQUFBLFFBQ1osU0FBUztBQUFBLFFBQ1QsZUFBZTtBQUFBLE1BQ2pCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFnQk8sTUFBTSxjQUFOLGNBQTBCLHNCQUF3QjtBQUFBLElBQy9DLFNBQXFCO0FBQUEsSUFDckIsUUFBbUI7QUFBQSxJQUNuQixjQUFjO0FBQUEsSUFDZCxXQUFXO0FBQUEsSUFDWCxRQUFRO0FBQUEsSUFDUixRQUFRO0FBQUEsSUFDUixTQUFTO0FBQUEsSUFDVCxrQkFBa0I7QUFBQSxJQUNsQixtQkFBbUI7QUFBQSxJQUNuQixnQkFBZ0I7QUFBQSxJQUNoQixjQUFjO0FBQUEsSUFDZCxjQUFjO0FBQUEsSUFDZCxrQkFBa0I7QUFBQSxJQUNsQixVQUFVO0FBQUEsSUFDVixZQUFZO0FBQUEsSUFDWixXQUE0QyxzQkFBc0I7QUFBQSxJQUNsRSxnQkFBOEIsQ0FBQztBQUFBLElBQy9CLGlCQUFvQztBQUFBLElBQ3BDLGNBQXdCLENBQUM7QUFBQSxJQUN6QixnQkFBeUM7QUFBQSxJQUN6QyxlQUFlO0FBQUEsSUFDZixhQUFnQztBQUFBLElBQ2hDLGdCQUFnQixvQkFBSSxJQUFZO0FBQUEsSUFDaEMsVUFBVTtBQUFBLElBRWxCLGNBQWM7QUFDWixZQUFNO0FBQ04sV0FBSyxXQUFXO0FBQUEsSUFDbEI7QUFBQSxJQUVRLE9BQWU7QUFDckIsV0FBSyxVQUFXLEtBQUssVUFBVSxVQUFVLGVBQWdCO0FBQ3pELGFBQU8sS0FBSyxVQUFVO0FBQUEsSUFDeEI7QUFBQSxJQUVBLGFBQWEsT0FBTyxLQUFLLElBQUksSUFBSSxPQUFjO0FBQzdDLFdBQUssVUFBVSxRQUFRO0FBQ3ZCLFdBQUssU0FBUztBQUNkLFdBQUssUUFBUTtBQUNiLFdBQUssY0FBYztBQUNuQixXQUFLLFdBQVc7QUFDaEIsV0FBSyxRQUFRO0FBQ2IsV0FBSyxRQUFRO0FBQ2IsV0FBSyxTQUFTO0FBQ2QsV0FBSyxrQkFBa0I7QUFDdkIsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxnQkFBZ0I7QUFDckIsV0FBSyxjQUFjO0FBQ25CLFdBQUssY0FBYztBQUNuQixXQUFLLGtCQUFrQjtBQUN2QixXQUFLLFVBQVU7QUFDZixXQUFLLFlBQVk7QUFDakIsV0FBSyxXQUFXLHNCQUFzQjtBQUN0QyxXQUFLLGlCQUFpQjtBQUN0QixXQUFLLGNBQWMsQ0FBQztBQUNwQixXQUFLLGdCQUFnQjtBQUNyQixXQUFLLGVBQWU7QUFDcEIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssY0FBYyxNQUFNO0FBQ3pCLFdBQUssV0FBVztBQUNoQixXQUFLLFVBQVU7QUFBQSxJQUNqQjtBQUFBLElBRUEsdUJBQXVCLFFBQTRCO0FBQ2pELFVBQUksT0FBTyxRQUFRLEVBQUcsUUFBTztBQUM3QixhQUFPLE9BQU8sT0FBTyxLQUFLO0FBQUEsSUFDNUI7QUFBQSxJQUVBLHVCQUF1QixRQUFtQztBQUN4RCxVQUFJLENBQUMsT0FBUSxRQUFPO0FBQ3BCLFlBQU0sUUFBcUIsQ0FBQyxhQUFhLFdBQVcsU0FBUztBQUM3RCxVQUFJLFdBQVc7QUFDZixVQUFJLGNBQWM7QUFFbEIsaUJBQVcsTUFBTSxPQUFPO0FBQ3RCLGNBQU0sSUFBSSxLQUFLLFNBQVMsRUFBRTtBQUUxQixjQUFNLFNBQVMsRUFBRSxnQkFBZ0IsSUFBSSxPQUFPO0FBQzVDLGNBQU0sY0FBYyxFQUFFLFVBQVUsT0FBTyxZQUFZLEVBQUU7QUFDckQsb0JBQVksY0FBYztBQUMxQix1QkFBZTtBQUFBLE1BQ2pCO0FBRUEsVUFBSSxNQUFNLFdBQVcsY0FBYyxLQUFLO0FBR3hDLFVBQUksS0FBSyxRQUFRLE1BQU0sT0FBTyxhQUFhLFNBQVM7QUFDbEQsZUFBTztBQUFBLE1BQ1Q7QUFFQSxZQUFNLFVBQVUsS0FBSyx1QkFBdUIsTUFBTTtBQUNsRCxVQUFJLFVBQVUsS0FBSyxVQUFVO0FBQzNCLGVBQU87QUFBQSxNQUNULFdBQVcsVUFBVSxLQUFLLEtBQUssV0FBVyxJQUFJO0FBQzVDLGVBQU87QUFBQSxNQUNUO0FBRUEsYUFBTyxNQUFNLEtBQUssR0FBRyxFQUFFO0FBQUEsSUFDekI7QUFBQSxJQUVRLGFBQW1CO0FBQ3pCLFlBQU0sV0FBVyxDQUFDLFdBQXVDLFlBQXFDO0FBQzVGLFlBQUksYUFBYSxZQUFZO0FBQUEsVUFDM0IsQ0FBQyxNQUFNLFVBQVUsQ0FBQyxLQUFLLENBQUMsUUFBUSxJQUFJLEVBQUUsRUFBRSxLQUFLLENBQUMsS0FBSyxjQUFjLElBQUksRUFBRSxFQUFFO0FBQUEsUUFDM0U7QUFDQSxZQUFJLFdBQVcsV0FBVyxHQUFHO0FBQzNCLHVCQUFhLFlBQVksT0FBTyxDQUFDLE1BQU0sVUFBVSxDQUFDLEtBQUssQ0FBQyxRQUFRLElBQUksRUFBRSxFQUFFLENBQUM7QUFBQSxRQUMzRTtBQUNBLGNBQU0sTUFBTSxLQUFLLE1BQU0sS0FBSyxLQUFLLElBQUksV0FBVyxNQUFNO0FBQ3RELGVBQU8sV0FBVyxHQUFHLEtBQUssWUFBWSxDQUFDO0FBQUEsTUFDekM7QUFFQSxZQUFNLFlBQVksb0JBQUksSUFBWTtBQUNsQyxZQUFNLFFBQVEsU0FBUyxDQUFDLE1BQU0sRUFBRSxhQUFhLFdBQVcsRUFBRSxhQUFhLFVBQVUsU0FBUztBQUMxRixnQkFBVSxJQUFJLE1BQU0sRUFBRTtBQUN0QixZQUFNLFFBQVEsU0FBUyxDQUFDLE1BQU0sRUFBRSxhQUFhLFdBQVcsRUFBRSxhQUFhLFNBQVMsU0FBUztBQUN6RixnQkFBVSxJQUFJLE1BQU0sRUFBRTtBQUN0QixZQUFNLFFBQVE7QUFBQSxRQUNaLENBQUMsTUFBTSxFQUFFLGFBQWEsY0FBYyxFQUFFLGFBQWEsV0FBVyxFQUFFLGFBQWE7QUFBQSxRQUM3RTtBQUFBLE1BQ0Y7QUFDQSxnQkFBVSxJQUFJLE1BQU0sRUFBRTtBQUV0QixXQUFLLGdCQUFnQixDQUFDLE9BQU8sT0FBTyxLQUFLO0FBQUEsSUFDM0M7QUFBQSxJQUVBLGFBQWEsT0FBd0I7QUFDbkMsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsU0FBVSxRQUFPO0FBQ2pFLFlBQU0sT0FBTyxLQUFLLGNBQWMsS0FBSztBQUNyQyxVQUFJLENBQUMsS0FBTSxRQUFPO0FBQ2xCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssUUFBUTtBQUNiLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssY0FBYztBQUNuQixXQUFLLGNBQWMsQ0FBQztBQUNwQixXQUFLLFVBQVU7QUFDZixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsZUFBcUI7QUFDbkIsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsZUFBZ0I7QUFDaEUsVUFBSSxLQUFLLFlBQVksU0FBUyxFQUFHO0FBQ2pDLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssUUFBUTtBQUNiLFdBQUssVUFBVTtBQUFBLElBQ2pCO0FBQUEsSUFFQSxVQUFVLFVBQTJCO0FBQ25DLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLGtCQUFrQixDQUFDLEtBQUssZ0JBQWdCO0FBQ3RGLGVBQU87QUFBQSxNQUNUO0FBQ0EsWUFBTSxTQUFTLGdCQUFnQixLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sUUFBUTtBQUM1RCxVQUFJLENBQUMsT0FBUSxRQUFPO0FBQ3BCLFVBQUksS0FBSyxZQUFZLFNBQVMsT0FBTyxFQUFFLEVBQUcsUUFBTztBQUNqRCxVQUFJLEtBQUssZ0JBQWdCLE9BQU8sVUFBVyxRQUFPO0FBQ2xELFVBQUksT0FBTyxPQUFPLEtBQUssS0FBSyxXQUFXLE9BQU8sS0FBTSxRQUFPO0FBRTNELFdBQUssaUJBQWlCLE9BQU87QUFDN0IsVUFBSSxPQUFPLE9BQU8sR0FBRztBQUNuQixhQUFLLFdBQVcsTUFBTSxLQUFLLFdBQVcsT0FBTyxNQUFNLEdBQUcsR0FBRztBQUN6RCxhQUFLLEtBQUssV0FBVztBQUFBLE1BQ3ZCO0FBRUEsWUFBTSxNQUFNLE9BQU8sTUFBTSxLQUFLLGNBQWM7QUFDNUMsV0FBSyxlQUFlLElBQUk7QUFDeEIsVUFBSSxJQUFJLGFBQWE7QUFDbkIsYUFBSyxTQUFTLE1BQU0sS0FBSyxTQUFTLElBQUksYUFBYSxHQUFHLEdBQUc7QUFBQSxNQUMzRDtBQUNBLFVBQUksSUFBSSxnQkFBZ0I7QUFDdEIsYUFBSyxTQUFTLElBQUksY0FBYyxFQUFFLFVBQVU7QUFBQSxVQUMxQyxLQUFLLFNBQVMsSUFBSSxjQUFjLEVBQUUsVUFBVTtBQUFBLFVBQzVDO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQ0EsV0FBSyxZQUFZLEtBQUssT0FBTyxFQUFFO0FBRS9CLFlBQU0sU0FBUyxLQUFLLHVCQUF1QixLQUFLLGNBQWM7QUFDOUQsV0FBSyxLQUFLLGNBQWMsRUFBRSxVQUFVLE9BQU8sSUFBSSxVQUFVLElBQUksVUFBVSxPQUFPLENBQUM7QUFDL0UsV0FBSyxVQUFVO0FBQ2YsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLFdBQW9CO0FBQ2xCLFVBQUksS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLGtCQUFrQixDQUFDLEtBQUssZ0JBQWdCO0FBQ3RGLGVBQU87QUFBQSxNQUNUO0FBQ0EsWUFBTSxTQUFTLEtBQUs7QUFDcEIsWUFBTSxTQUFTLEtBQUssdUJBQXVCLE1BQU07QUFFakQsWUFBTSxRQUFRLEtBQUssT0FBTyxLQUFLLEtBQUssSUFBSSxPQUFPLENBQUM7QUFDaEQsWUFBTSxXQUFXLE1BQU0sU0FBUyxPQUFPLEdBQUcsRUFBRTtBQUM1QyxZQUFNLFNBQVMsWUFBWTtBQUUzQixVQUFJLGNBQWM7QUFDbEIsVUFBSSxtQkFBbUI7QUFDdkIsVUFBSSxXQUFXO0FBQ2YsVUFBSSxVQUFVO0FBRWQsV0FBSyxjQUFjLElBQUksT0FBTyxFQUFFO0FBQ2hDLFVBQUksS0FBSyxjQUFjLE9BQU8sSUFBSTtBQUNoQyxhQUFLLGNBQWMsTUFBTTtBQUFBLE1BQzNCO0FBRUEsVUFBSSxRQUFRO0FBQ1YsYUFBSztBQUNMLGNBQU0sVUFBVSxLQUFLLHVCQUF1QixNQUFNO0FBQ2xELGFBQUssV0FBVyxNQUFNLEtBQUssV0FBVyxTQUFTLEdBQUcsR0FBRztBQUNyRCxhQUFLLGFBQWEsT0FBTyxNQUFNO0FBRS9CLG1CQUFXLGtCQUFrQixRQUFRLFdBQVcsT0FBTyxLQUFLO0FBQzVELGtCQUFVLFVBQVUsSUFBSSxTQUFTLE9BQU8sZ0JBQWdCO0FBR3hELFlBQUksT0FBTyxjQUFjLEtBQUssUUFBUSxJQUFJO0FBQ3hDLDZCQUFtQjtBQUNuQixlQUFLLFdBQVcsTUFBTSxLQUFLLFdBQVcsSUFBSSxHQUFHLEdBQUc7QUFDaEQscUJBQ0U7QUFBQSxRQUNKLE9BQU87QUFDTCxxQkFBVyxPQUFPO0FBQUEsUUFDcEI7QUFBQSxNQUNGLE9BQU87QUFDTCxtQkFBVyxvQkFBb0IsUUFBUSxXQUFXLE9BQU8sS0FBSztBQUM5RCxZQUFJLE9BQU8sbUJBQW1CO0FBQzVCLHdCQUFjO0FBQ2QsZUFBSztBQUFBLFlBQ0gsT0FBTyxVQUFVLEVBQUUsT0FBTyxLQUFLLE9BQU8sS0FBSyxRQUFRLElBQUksV0FBVyxJQUFJLFNBQVMsR0FBRztBQUFBLFVBQ3BGO0FBQ0Esb0JBQ0U7QUFDRixlQUFLLEtBQUssY0FBYztBQUFBLFFBQzFCLE9BQU87QUFFTCxlQUFLLFNBQVMsTUFBTSxLQUFLLFNBQVMsR0FBRyxHQUFHLEdBQUc7QUFDM0Msb0JBQ0U7QUFBQSxRQUNKO0FBQUEsTUFDRjtBQUdBLFlBQU0sVUFBVSxLQUFLLE1BQU0sS0FBSyxRQUFRLElBQUk7QUFDNUMsV0FBSyxXQUFXLE1BQU0sS0FBSyxXQUFXLFNBQVMsR0FBRyxHQUFHO0FBQ3JELFdBQUssUUFBUSxNQUFNLEtBQUssUUFBUSxHQUFHLEdBQUcsR0FBRztBQUd6QyxVQUFJLEtBQUssUUFBUSxJQUFJO0FBQ25CLGFBQUssU0FBUyxNQUFNLEtBQUssU0FBUyxHQUFHLEdBQUcsR0FBRztBQUFBLE1BQzdDO0FBRUEsV0FBSyxhQUFhO0FBQUEsUUFDaEIsV0FBVyxTQUFTLHdCQUF3QjtBQUFBLFFBQzVDLFdBQVcsU0FBUyxTQUFTO0FBQUEsUUFDN0I7QUFBQSxRQUNBO0FBQUEsUUFDQSxXQUFXLE9BQU87QUFBQSxRQUNsQixRQUFRO0FBQUEsTUFDVjtBQUVBLFdBQUssUUFBUTtBQUNiLFdBQUssS0FBSyxnQkFBZ0IsRUFBRSxRQUFRLFFBQVEsVUFBVSxhQUFhLGlCQUFpQixDQUFDO0FBRXJGLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssVUFBVTtBQUNmLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFQSxpQkFBaUIsUUFBdUM7QUFDdEQsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsWUFBYSxRQUFPO0FBRXBFLFVBQUksV0FBNkI7QUFDakMsVUFBSSxXQUFXLFVBQVU7QUFDdkIsbUJBQVc7QUFBQSxNQUNiLE9BQU87QUFFTCxhQUFLLFdBQVcsTUFBTSxLQUFLLFdBQVcsR0FBRyxHQUFHLEdBQUc7QUFDL0MsYUFBSyxLQUFLLFdBQVc7QUFBQSxNQUN2QjtBQUVBLFVBQUksVUFBVTtBQUNaLGFBQUs7QUFDTCxjQUFNLElBQUksS0FBSyxTQUFTLFFBQVE7QUFDaEMsVUFBRSxnQkFBZ0I7QUFDbEIsVUFBRSxVQUFVLE1BQU0sRUFBRSxVQUFVLElBQUksSUFBSSxHQUFHO0FBR3pDLFFBQUMsQ0FBQyxhQUFhLFdBQVcsU0FBUyxFQUFrQixRQUFRLENBQUMsT0FBTztBQUNuRSxjQUFJLE9BQU8sVUFBVTtBQUNuQixpQkFBSyxTQUFTLEVBQUUsRUFBRSxVQUFVLE1BQU0sS0FBSyxTQUFTLEVBQUUsRUFBRSxVQUFVLElBQUksR0FBRyxHQUFHO0FBQUEsVUFDMUU7QUFBQSxRQUNGLENBQUM7QUFHRCxhQUFLLGtCQUFrQjtBQUN2QixhQUFLLG1CQUFtQjtBQUV4QixhQUFLLGVBQWU7QUFFcEIsYUFBSyxhQUFhO0FBQUEsVUFDaEIsV0FBVztBQUFBLFVBQ1gsV0FBVztBQUFBLFVBQ1gsVUFBVSxHQUFHLEVBQUUsVUFBVSxLQUFLLEVBQUUsSUFBSTtBQUFBLFVBQ3BDLFNBQ0U7QUFBQSxVQUNGLFdBQ0U7QUFBQSxRQUNKO0FBQUEsTUFDRixPQUFPO0FBQ0wsUUFBQyxDQUFDLGFBQWEsV0FBVyxTQUFTLEVBQWtCLFFBQVEsQ0FBQyxPQUFPO0FBQ25FLGVBQUssU0FBUyxFQUFFLEVBQUUsVUFBVSxNQUFNLEtBQUssU0FBUyxFQUFFLEVBQUUsVUFBVSxHQUFHLEdBQUcsR0FBRztBQUFBLFFBQ3pFLENBQUM7QUFDRCxhQUFLLGFBQWE7QUFBQSxVQUNoQixXQUFXO0FBQUEsVUFDWCxXQUFXO0FBQUEsVUFDWCxVQUFVO0FBQUEsVUFDVixTQUNFO0FBQUEsVUFDRixXQUNFO0FBQUEsUUFDSjtBQUFBLE1BQ0Y7QUFFQSxXQUFLLFFBQVE7QUFDYixXQUFLLEtBQUsscUJBQXFCLEVBQUUsU0FBUyxDQUFDO0FBQzNDLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssVUFBVTtBQUNmLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFQSxrQkFBa0IsVUFBNEI7QUFDNUMsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsY0FBZSxRQUFPO0FBQ3RFLFVBQUksVUFBVTtBQUNaLGFBQUssV0FBVyxNQUFNLEtBQUssV0FBVyxHQUFHLEdBQUcsR0FBRztBQUMvQyxhQUFLLFNBQVMsUUFBUSxVQUFVLE1BQU0sS0FBSyxTQUFTLFFBQVEsVUFBVSxHQUFHLEdBQUcsR0FBRztBQUMvRSxhQUFLLEtBQUssV0FBVztBQUNyQixhQUFLLGFBQWE7QUFBQSxVQUNoQixXQUFXO0FBQUEsVUFDWCxXQUFXO0FBQUEsVUFDWCxVQUFVO0FBQUEsVUFDVixTQUFTO0FBQUEsVUFDVCxXQUNFO0FBQUEsUUFDSjtBQUFBLE1BQ0YsT0FBTztBQUNMLGFBQUssUUFBUSxNQUFNLEtBQUssUUFBUSxJQUFJLEdBQUcsR0FBRztBQUMxQyxhQUFLLFNBQVMsUUFBUSxVQUFVLE1BQU0sS0FBSyxTQUFTLFFBQVEsVUFBVSxJQUFJLEdBQUcsR0FBRztBQUNoRixhQUFLLFNBQVMsTUFBTSxLQUFLLFNBQVMsR0FBRyxHQUFHLEdBQUc7QUFDM0MsYUFBSyxLQUFLLGNBQWM7QUFDeEIsYUFBSyxhQUFhO0FBQUEsVUFDaEIsV0FBVztBQUFBLFVBQ1gsV0FBVztBQUFBLFVBQ1gsVUFBVTtBQUFBLFVBQ1YsU0FDRTtBQUFBLFVBQ0YsV0FDRTtBQUFBLFFBQ0o7QUFBQSxNQUNGO0FBRUEsV0FBSyxRQUFRO0FBQ2IsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxVQUFVO0FBQ2YsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVBLG1CQUFtQixhQUE2QjtBQUM5QyxVQUFJLEtBQUssV0FBVyxhQUFhLEtBQUssVUFBVSxrQkFBa0IsQ0FBQyxLQUFLLGVBQWU7QUFDckYsZUFBTztBQUFBLE1BQ1Q7QUFDQSxZQUFNLFNBQVMsS0FBSyxjQUFjLFFBQVEsV0FBVztBQUNyRCxXQUFLLGFBQWEsT0FBTyxPQUFPO0FBQ2hDLFdBQUssYUFBYTtBQUFBLFFBQ2hCLFdBQVc7QUFBQSxRQUNYLFdBQVc7QUFBQSxRQUNYLFVBQVUsS0FBSyxjQUFjO0FBQUEsUUFDN0IsU0FBUyxPQUFPO0FBQUEsUUFDaEIsV0FDRTtBQUFBLE1BQ0o7QUFDQSxXQUFLLGdCQUFnQjtBQUNyQixXQUFLLFFBQVE7QUFDYixXQUFLLG1CQUFtQjtBQUN4QixXQUFLLFVBQVU7QUFDZixhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsV0FBb0I7QUFDbEIsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsU0FBVSxRQUFPO0FBRWpFLFVBQUksS0FBSyxlQUFlLGFBQWE7QUFDbkMsYUFBSztBQUFBLFVBQ0g7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUNBLGFBQUssVUFBVTtBQUNmLGVBQU87QUFBQSxNQUNUO0FBRUEsV0FBSztBQUNMLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssY0FBYyxDQUFDO0FBQ3BCLFdBQUssY0FBYztBQUNuQixXQUFLLGdCQUFnQjtBQUdyQixNQUFDLENBQUMsYUFBYSxXQUFXLFNBQVMsRUFBa0IsUUFBUSxDQUFDLE9BQU87QUFDbkUsWUFBSSxLQUFLLFNBQVMsRUFBRSxFQUFFLGdCQUFnQixHQUFHO0FBQ3ZDLGVBQUssU0FBUyxFQUFFLEVBQUU7QUFBQSxRQUNwQjtBQUFBLE1BQ0YsQ0FBQztBQUNELFVBQUksS0FBSyxtQkFBbUIsR0FBRztBQUM3QixhQUFLO0FBQ0wsWUFBSSxLQUFLLHFCQUFxQixHQUFHO0FBQy9CLGVBQUssa0JBQWtCO0FBQUEsUUFDekI7QUFBQSxNQUNGO0FBR0EsVUFBSSxLQUFLLGNBQWMsTUFBTSxHQUFHO0FBQzlCLGFBQUssUUFBUTtBQUNiLGFBQUssVUFBVTtBQUNmLGVBQU87QUFBQSxNQUNUO0FBRUEsV0FBSyxXQUFXO0FBR2hCLFVBQUksS0FBSyxjQUFjO0FBQ3JCLGFBQUssZUFBZTtBQUNwQixjQUFNLE1BQU0sS0FBSyxNQUFNLEtBQUssS0FBSyxJQUFJLG9CQUFvQixNQUFNO0FBQy9ELGFBQUssZ0JBQWdCLG9CQUFvQixHQUFHLEtBQUssb0JBQW9CLENBQUM7QUFDdEUsYUFBSyxRQUFRO0FBQ2IsYUFBSyxVQUFVO0FBQ2YsZUFBTztBQUFBLE1BQ1Q7QUFHQSxVQUFJLEtBQUssUUFBUSxJQUFJO0FBQ25CLGFBQUssUUFBUTtBQUNiLGFBQUssVUFBVTtBQUNmLGVBQU87QUFBQSxNQUNUO0FBRUEsV0FBSyxRQUFRO0FBQ2IsV0FBSyxVQUFVO0FBQ2YsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVRLGFBQWEsR0FBd0I7QUFDM0MsVUFBSSxFQUFFLFNBQVUsTUFBSyxXQUFXLE1BQU0sS0FBSyxXQUFXLEVBQUUsVUFBVSxHQUFHLEdBQUc7QUFDeEUsVUFBSSxFQUFFLE1BQU8sTUFBSyxRQUFRLE1BQU0sS0FBSyxRQUFRLEVBQUUsT0FBTyxHQUFHLEdBQUc7QUFDNUQsVUFBSSxFQUFFLE1BQU8sTUFBSyxRQUFRLE1BQU0sS0FBSyxRQUFRLEVBQUUsT0FBTyxHQUFHLEdBQUc7QUFDNUQsVUFBSSxFQUFFLE9BQVEsTUFBSyxTQUFTLE1BQU0sS0FBSyxTQUFTLEVBQUUsUUFBUSxHQUFHLEdBQUc7QUFDaEUsVUFBSSxFQUFFLFdBQVc7QUFDZixhQUFLLFNBQVMsVUFBVSxVQUFVLE1BQU0sS0FBSyxTQUFTLFVBQVUsVUFBVSxFQUFFLFdBQVcsR0FBRyxHQUFHO0FBQUEsTUFDL0Y7QUFDQSxVQUFJLEVBQUUsU0FBUztBQUNiLGFBQUssU0FBUyxRQUFRLFVBQVUsTUFBTSxLQUFLLFNBQVMsUUFBUSxVQUFVLEVBQUUsU0FBUyxHQUFHLEdBQUc7QUFBQSxNQUN6RjtBQUNBLFVBQUksRUFBRSxTQUFTO0FBQ2IsYUFBSyxTQUFTLFFBQVEsVUFBVSxNQUFNLEtBQUssU0FBUyxRQUFRLFVBQVUsRUFBRSxTQUFTLEdBQUcsR0FBRztBQUFBLE1BQ3pGO0FBQUEsSUFDRjtBQUFBLElBRVEscUJBQTJCO0FBQ2pDLFVBQUksS0FBSyxZQUFZLEdBQUc7QUFDdEIsYUFBSztBQUFBLFVBQ0g7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUFBLE1BQ0YsV0FBVyxLQUFLLFNBQVMsR0FBRztBQUMxQixhQUFLO0FBQUEsVUFDSDtBQUFBLFVBQ0E7QUFBQSxRQUNGO0FBQUEsTUFDRixXQUFXLEtBQUssU0FBUyxHQUFHO0FBQzFCLGFBQUs7QUFBQSxVQUNIO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFBQSxNQUNGLFdBQVcsS0FBSyxVQUFVLEtBQUs7QUFDN0IsYUFBSztBQUFBLFVBQ0g7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxXQUFXLFNBQWtCLFFBQXNCO0FBQ3pELFdBQUssU0FBUztBQUNkLFdBQUssVUFBVTtBQUNmLFdBQUssWUFBWTtBQUFBLElBQ25CO0FBQUEsSUFFQSxlQUF1QjtBQUNyQixZQUFNLGNBQ0gsS0FBSyxTQUFTLFVBQVUsVUFDdkIsS0FBSyxTQUFTLFFBQVEsVUFDdEIsS0FBSyxTQUFTLFFBQVEsV0FDeEI7QUFDRixZQUFNLE9BQ0osS0FBSyxjQUFjLEtBQ25CLEtBQUssV0FBVyxJQUNoQixLQUFLLFFBQVEsSUFDYixLQUFLLFFBQVEsS0FDWixNQUFNLEtBQUssVUFBVSxJQUN0QixLQUFLLE1BQU0sYUFBYSxDQUFDLElBQ3pCLEtBQUssY0FBYztBQUNyQixhQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxLQUFLLFVBQVUsT0FBTyxNQUFNLElBQUksQ0FBQztBQUFBLElBQ2pFO0FBQUEsSUFFQSxrQkFBdUQ7QUFDckQsWUFBTSxTQUE4QyxDQUFDO0FBQ3JELFVBQUksS0FBSyxRQUFRLElBQUk7QUFDbkIsZUFBTyxLQUFLO0FBQUEsVUFDVixNQUFNO0FBQUEsVUFDTixRQUFRO0FBQUEsUUFDVixDQUFDO0FBQUEsTUFDSDtBQUNBLFVBQUksS0FBSyxrQkFBa0IsR0FBRztBQUM1QixlQUFPLEtBQUs7QUFBQSxVQUNWLE1BQU0sNENBQTRDLEtBQUssZUFBZSxjQUFjLEtBQUssZ0JBQWdCO0FBQUEsVUFDekcsUUFBUTtBQUFBLFFBQ1YsQ0FBQztBQUFBLE1BQ0g7QUFDQSxVQUFJLEtBQUssVUFBVSxJQUFJO0FBQ3JCLGVBQU8sS0FBSztBQUFBLFVBQ1YsTUFBTTtBQUFBLFVBQ04sUUFBUTtBQUFBLFFBQ1YsQ0FBQztBQUFBLE1BQ0g7QUFDQSxVQUFJLE9BQU8sV0FBVyxHQUFHO0FBQ3ZCLGNBQU0sT0FBTyx3QkFBd0IsS0FBSyxjQUFjLEtBQUssdUJBQXVCLE1BQU07QUFDMUYsZUFBTyxLQUFLLEVBQUUsTUFBTSxNQUFNLFFBQVEsTUFBTSxDQUFDO0FBQUEsTUFDM0M7QUFDQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRUEsY0FBaUM7QUFDL0IsWUFBTSxPQUFPLEtBQUssT0FBTyxLQUFLLGNBQWMsS0FBSyxDQUFDLElBQUk7QUFDdEQsWUFBTSxhQUFhLFNBQVMsS0FBSyxjQUFjLEtBQUssQ0FBQztBQUNyRCxZQUFNLFNBQ0gsS0FBSyxXQUFXLElBQUksSUFBSSxNQUN4QixLQUFLLFFBQVEsSUFBSSxJQUFJLE1BQ3JCLEtBQUssUUFBUSxJQUFJLElBQUksTUFDckIsS0FBSyxTQUFTLE1BQU0sSUFBSTtBQUUzQixhQUFPO0FBQUEsUUFDTCxRQUFRLEtBQUs7QUFBQSxRQUNiLE9BQU8sS0FBSztBQUFBLFFBQ1osYUFBYSxLQUFLO0FBQUEsUUFDbEIsWUFBWTtBQUFBLFFBQ1o7QUFBQSxRQUNBO0FBQUEsUUFDQSxVQUFVLEtBQUs7QUFBQSxRQUNmLE9BQU8sS0FBSztBQUFBLFFBQ1osT0FBTyxLQUFLO0FBQUEsUUFDWixRQUFRLEtBQUs7QUFBQSxRQUNiLE9BQU8sS0FBSyxhQUFhO0FBQUEsUUFDekI7QUFBQSxRQUNBLGlCQUFpQixLQUFLO0FBQUEsUUFDdEIsa0JBQWtCLEtBQUs7QUFBQSxRQUN2QixlQUFlLEtBQUs7QUFBQSxRQUNwQixrQkFBa0I7QUFBQSxRQUNsQixpQkFBaUIsS0FBSyx1QkFBdUIsS0FBSyxjQUFjO0FBQUEsUUFDaEUsYUFBYSxLQUFLO0FBQUEsUUFDbEIsaUJBQWlCLEtBQUs7QUFBQSxRQUN0QixTQUFTLEtBQUs7QUFBQSxRQUNkLFdBQVcsS0FBSztBQUFBLFFBQ2hCLFVBQVU7QUFBQSxVQUNSLFdBQVcsRUFBRSxHQUFHLEtBQUssU0FBUyxVQUFVO0FBQUEsVUFDeEMsU0FBUyxFQUFFLEdBQUcsS0FBSyxTQUFTLFFBQVE7QUFBQSxVQUNwQyxTQUFTLEVBQUUsR0FBRyxLQUFLLFNBQVMsUUFBUTtBQUFBLFFBQ3RDO0FBQUEsUUFDQSxlQUFlLENBQUMsR0FBRyxLQUFLLGFBQWE7QUFBQSxRQUNyQyxnQkFBZ0IsS0FBSztBQUFBLFFBQ3JCLGFBQWEsQ0FBQyxHQUFHLEtBQUssV0FBVztBQUFBLFFBQ2pDLGVBQWUsS0FBSztBQUFBLFFBQ3BCLFlBQVksS0FBSztBQUFBLFFBQ2pCLGNBQWMsS0FBSyxnQkFBZ0I7QUFBQSxRQUNuQyxRQUFRLEVBQUUsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLE1BQzNCO0FBQUEsSUFDRjtBQUFBLElBRVEsWUFBa0I7QUFDeEIsV0FBSyxLQUFLLGdCQUFnQixLQUFLLFlBQVksQ0FBQztBQUFBLElBQzlDO0FBQUEsRUFDRjs7O0FDdnBCTyxNQUFNLGdCQUFOLE1BQW9CO0FBQUEsSUF5QnpCLFlBQ1UsS0FDQSxPQUNSLGtCQUNBO0FBSFE7QUFDQTtBQUdSLFdBQUssbUJBQW1CO0FBRXhCLFdBQUssU0FBUyxpQkFBaUIsU0FBUyxNQUFNO0FBQzVDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsYUFBSyxNQUFNLEtBQUssYUFBYSxHQUFHO0FBQ2hDLGFBQUssaUJBQWlCO0FBQUEsTUFDeEIsQ0FBQztBQUVELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGFBQUssTUFBTSxrQkFBa0I7QUFDN0IsY0FBTSxRQUFRLEtBQUssTUFBTSxXQUFXO0FBQ3BDLGFBQUssUUFBUSxjQUFjLFFBQVEsY0FBTztBQUFBLE1BQzVDLENBQUM7QUFFRCxXQUFLLFFBQVEsaUJBQWlCLFNBQVMsTUFBTTtBQUMzQyxhQUFLLE1BQU0sS0FBSyxTQUFTLEdBQUc7QUFDNUIsYUFBSyxZQUFZLFVBQVUsT0FBTyxRQUFRO0FBQUEsTUFDNUMsQ0FBQztBQUVELFdBQUssYUFBYSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2hELGFBQUssTUFBTSxLQUFLLFNBQVMsR0FBRztBQUM1QixhQUFLLFlBQVksVUFBVSxJQUFJLFFBQVE7QUFBQSxNQUN6QyxDQUFDO0FBRUQsV0FBSyxJQUFJLEdBQUcsY0FBYyxDQUFDLEVBQUUsU0FBUyxNQUFNO0FBQzFDLGFBQUssY0FBYztBQUFBLE1BQ3JCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUEvQlU7QUFBQSxJQUNBO0FBQUEsSUExQkYsU0FBUyxTQUFTLGVBQWUsU0FBUztBQUFBLElBQzFDLFNBQVMsU0FBUyxlQUFlLFNBQVM7QUFBQSxJQUMxQyxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFFdEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxrQkFBa0IsU0FBUyxlQUFlLGtCQUFrQjtBQUFBLElBQzVELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxpQkFBaUIsU0FBUyxlQUFlLGtCQUFrQjtBQUFBLElBRTNELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBRXZELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFFaEQ7QUFBQSxJQUNBLGNBQWM7QUFBQSxJQW9DdEIsYUFBYSxRQUEwQjtBQUNyQyxXQUFLLGVBQWUsY0FDbEIsT0FBTyxZQUFZLElBQ2Ysc0JBQXNCLE9BQU8sU0FBUyxLQUFLLE9BQU8sY0FBYyxZQUNoRTtBQUFBLElBQ1I7QUFBQSxJQUVBLE9BQU8sT0FBZ0M7QUFDckMsV0FBSyxRQUFRLGNBQWMsS0FBSyxNQUFNLFFBQVEsSUFBSSxjQUFPO0FBRXpELFVBQUksTUFBTSxXQUFXLFNBQVM7QUFDNUIsYUFBSyxhQUFhLFVBQVUsT0FBTyxRQUFRO0FBQzNDLGFBQUssZ0JBQWdCLFVBQVUsSUFBSSxRQUFRO0FBQzNDLGFBQUssT0FBTyxVQUFVLElBQUksUUFBUTtBQUNsQyxhQUFLLE9BQU8sVUFBVSxJQUFJLFFBQVE7QUFDbEMsYUFBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDO0FBQUEsTUFDRjtBQUVBLFdBQUssYUFBYSxVQUFVLElBQUksUUFBUTtBQUN4QyxXQUFLLE9BQU8sVUFBVSxPQUFPLFFBQVE7QUFDckMsV0FBSyxPQUFPLFVBQVUsT0FBTyxRQUFRO0FBR3JDLFlBQU0sd0JBQXdCLElBQUssTUFBTSxjQUFjO0FBQ3ZELFlBQU0saUJBQ0osTUFBTSxjQUFjLE1BQU0sSUFDdEIsdUJBQ0EsZ0JBQWdCLHFCQUFxQjtBQUMzQyxXQUFLLFlBQVksY0FBYyxRQUFRLE1BQU0sSUFBSSxTQUFNLE1BQU0sVUFBVTtBQUN2RSxXQUFLLFVBQVUsY0FBYyxXQUFXLE1BQU0sV0FBVyxNQUFNLE1BQU0sVUFBVSxTQUFNLGNBQWM7QUFHbkcsV0FBSyxZQUFZLFlBQVksTUFBTSxVQUFVLE1BQU0sWUFBWSxFQUFFO0FBQ2pFLFdBQUssWUFBWSxTQUFTLE1BQU0sT0FBTyxNQUFNLFFBQVEsRUFBRTtBQUN2RCxXQUFLLFlBQVksU0FBUyxNQUFNLE9BQU8sTUFBTSxRQUFRLEVBQUU7QUFDdkQsV0FBSyxZQUFZLFVBQVUsTUFBTSxRQUFRLE1BQU0sVUFBVSxFQUFFO0FBRzNELFdBQUssV0FBVyxZQUFZO0FBQzVCLGlCQUFXLEtBQUssTUFBTSxjQUFjO0FBQ2xDLGNBQU0sTUFBTSxTQUFTLGNBQWMsS0FBSztBQUN4QyxZQUFJLFlBQVksY0FBYyxFQUFFLFNBQVMsWUFBWSxFQUFFO0FBQ3ZELFlBQUksY0FBYyxFQUFFO0FBQ3BCLGFBQUssV0FBVyxZQUFZLEdBQUc7QUFBQSxNQUNqQztBQUdBLFdBQUssZUFBZSxLQUFLO0FBRXpCLFVBQUksTUFBTSxXQUFXLFlBQVk7QUFDL0IsYUFBSyxXQUFXLFVBQVUsSUFBSSxRQUFRO0FBQ3RDLGFBQUssZUFBZSxLQUFLO0FBQ3pCO0FBQUEsTUFDRjtBQUVBLFdBQUssZ0JBQWdCLFVBQVUsSUFBSSxRQUFRO0FBQzNDLFdBQUssV0FBVyxVQUFVLE9BQU8sUUFBUTtBQUd6QyxjQUFRLE1BQU0sT0FBTztBQUFBLFFBQ25CLEtBQUs7QUFDSCxlQUFLLGNBQWM7QUFDbkIsZUFBSyxpQkFBaUIsS0FBSztBQUMzQjtBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssdUJBQXVCLEtBQUs7QUFDakM7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLG9CQUFvQixLQUFLO0FBQzlCO0FBQUEsUUFDRixLQUFLO0FBQ0gsZUFBSyxxQkFBcUIsS0FBSztBQUMvQjtBQUFBLFFBQ0YsS0FBSztBQUNILGVBQUssc0JBQXNCLEtBQUs7QUFDaEM7QUFBQSxRQUNGLEtBQUs7QUFDSCxlQUFLLGlCQUFpQixLQUFLO0FBQzNCO0FBQUEsUUFDRjtBQUNFO0FBQUEsTUFDSjtBQUFBLElBQ0Y7QUFBQSxJQUVRLFlBQVksS0FBYSxPQUFlLFFBQXVCO0FBQ3JFLFlBQU0sUUFBUSxTQUFTLGVBQWUsT0FBTyxHQUFHLEVBQUU7QUFDbEQsWUFBTSxRQUFRLFNBQVMsZUFBZSxPQUFPLEdBQUcsRUFBRTtBQUNsRCxZQUFNLFFBQVEsU0FBUyxlQUFlLFNBQVMsR0FBRyxFQUFFO0FBQ3BELFVBQUksTUFBTyxPQUFNLGNBQWMsT0FBTyxLQUFLO0FBQzNDLFVBQUksTUFBTyxPQUFNLE1BQU0sUUFBUSxHQUFHLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxLQUFLLEtBQUssQ0FBQyxDQUFDO0FBQ25FLFVBQUksTUFBTyxPQUFNLFVBQVUsT0FBTyxVQUFVLE1BQU07QUFBQSxJQUNwRDtBQUFBLElBRVEsZUFBZSxPQUFnQztBQUNyRCxXQUFLLGFBQWEsWUFBWTtBQUM5QixZQUFNLE1BQW1CLENBQUMsYUFBYSxXQUFXLFNBQVM7QUFDM0QsaUJBQVcsTUFBTSxLQUFLO0FBQ3BCLGNBQU0sSUFBSSxNQUFNLFNBQVMsRUFBRTtBQUMzQixjQUFNLE9BQU8sU0FBUyxjQUFjLEtBQUs7QUFDekMsYUFBSyxZQUFZLGVBQWUsRUFBRSxnQkFBZ0IsSUFBSSxZQUFZLEVBQUU7QUFDcEUsY0FBTSxZQUNKLEVBQUUsZ0JBQWdCLElBQ2QsdURBQXVELEVBQUUsYUFBYSxhQUN0RSxTQUFTLEVBQUUsT0FBTztBQUV4QixhQUFLLFlBQVk7QUFBQSwyQ0FDb0IsRUFBRSxVQUFVLFVBQVUsRUFBRSxJQUFJO0FBQUE7QUFBQTtBQUFBLG9CQUduRCxFQUFFLElBQUk7QUFBQSxjQUNaLFNBQVM7QUFBQTtBQUFBLHdDQUVpQixFQUFFLFVBQVU7QUFBQTtBQUFBLHlEQUVLLEVBQUUsT0FBTyxpQkFBaUIsRUFBRSxRQUFRO0FBQUE7QUFBQTtBQUFBO0FBSXZGLGFBQUssYUFBYSxZQUFZLElBQUk7QUFBQSxNQUNwQztBQUFBLElBQ0Y7QUFBQSxJQUVRLGlCQUFpQixPQUFnQztBQUN2RCxZQUFNLGdCQUNKLE1BQU0sa0JBQWtCLElBQ3BCLE1BQU0sTUFBTSxlQUFlLDBDQUMzQjtBQUVOLFdBQUssWUFBWSxZQUFZO0FBQUE7QUFBQTtBQUFBLHdGQUd1RCxhQUFhO0FBQUE7QUFBQTtBQUFBO0FBS2pHLFlBQU0sT0FBTyxTQUFTLGVBQWUsYUFBYTtBQUNsRCxZQUFNLGNBQWMsUUFBUSxDQUFDLEdBQUcsUUFBUTtBQUN0QyxjQUFNLFVBQVUsS0FBSyxJQUFJLHVCQUF1QixDQUFDO0FBQ2pELGNBQU0sVUFBVSxLQUFLLElBQUksdUJBQXVCLENBQUM7QUFDakQsY0FBTSxNQUFNLFNBQVMsY0FBYyxRQUFRO0FBQzNDLFlBQUksWUFBWTtBQUNoQixZQUFJLFFBQVEsY0FBYyxPQUFPLEdBQUc7QUFFcEMsY0FBTSxXQUNKLEVBQUUsY0FBYyxNQUFNLFFBQVEsS0FDMUIsUUFBUSxPQUFPLGlDQUNmLEVBQUUsb0JBQ0EsUUFBUSxPQUFPLGtDQUNmLGNBQWMsT0FBTztBQUU3QixZQUFJLFlBQVk7QUFBQTtBQUFBLGlDQUVXLEVBQUUsUUFBUSxLQUFLLEVBQUUsUUFBUTtBQUFBLG1DQUN2QixVQUFVLElBQUksR0FBRyxPQUFPLGNBQWMsZ0JBQWdCO0FBQUE7QUFBQSxtQ0FFdEQsRUFBRSxLQUFLO0FBQUEsbUNBQ1AsRUFBRSxPQUFPO0FBQUE7QUFBQSxrQkFFMUIsUUFBUTtBQUFBO0FBQUE7QUFBQTtBQUtwQixZQUFJLGlCQUFpQixTQUFTLE1BQU07QUFDbEMsZUFBSyxNQUFNLEtBQUssU0FBUyxJQUFJO0FBQzdCLGVBQUssSUFBSSxhQUFhLEdBQUc7QUFBQSxRQUMzQixDQUFDO0FBQ0QsYUFBSyxZQUFZLEdBQUc7QUFBQSxNQUN0QixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsdUJBQXVCLE9BQWdDO0FBQzdELFlBQU0sSUFBSSxNQUFNO0FBQ2hCLFVBQUksQ0FBQyxFQUFHO0FBQ1IsWUFBTSxVQUFVLEtBQUssSUFBSSx1QkFBdUIsQ0FBQztBQUNqRCxZQUFNLFdBQVcsTUFBTSxLQUFLLEVBQUUsUUFBUSxNQUFNLGlCQUFpQixHQUFHLENBQUMsR0FBRyxNQUFNO0FBQ3hFLGNBQU0sT0FBTyxJQUFJLE1BQU07QUFDdkIsZUFBTyx3QkFBd0IsT0FBTyxVQUFVLEVBQUU7QUFBQSxNQUNwRCxDQUFDLEVBQUUsS0FBSyxFQUFFO0FBRVYsV0FBSyxZQUFZLFlBQVk7QUFBQTtBQUFBLDRDQUVXLEVBQUUsS0FBSyxpREFBaUQsVUFBVSxJQUFJLEdBQUcsT0FBTyxjQUFjLFNBQVM7QUFBQSxpQ0FDbEgsS0FBSyxlQUFlLG1GQUFtRjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLDJEQU83RSxNQUFNLGFBQWEsTUFBTSxNQUFNLGdCQUFnQjtBQUFBLHNDQUNwRSxRQUFRO0FBQUEsY0FFaEMsTUFBTSxZQUFZLFdBQVcsSUFDekIsNEpBQ0EsRUFDTjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBLG1DQVV1QixNQUFNLG1CQUFtQixLQUFLLFlBQVksU0FBUyxLQUFLLE1BQU0sZUFBZTtBQUFBO0FBQUE7QUFBQSx1REFHekQsTUFBTSxlQUFlO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFTeEUsWUFBTSxVQUFVLFNBQVMsZUFBZSxpQkFBaUI7QUFDekQsVUFBSSxTQUFTO0FBQ1gsZ0JBQVEsaUJBQWlCLFNBQVMsTUFBTTtBQUN0QyxlQUFLLE1BQU0sS0FBSyxTQUFTLElBQUk7QUFDN0IsZUFBSyxJQUFJLGFBQWE7QUFBQSxRQUN4QixDQUFDO0FBQUEsTUFDSDtBQUVBLFlBQU0sY0FBYyxTQUFTLGVBQWUsY0FBYztBQUMxRCxpQkFBVyxLQUFLLGlCQUFpQjtBQUMvQixjQUFNLE9BQU8sTUFBTSxZQUFZLFNBQVMsRUFBRSxFQUFFO0FBQzVDLGNBQU0sV0FDSixRQUFRLE1BQU0sZ0JBQWdCLEVBQUUsYUFBYyxFQUFFLE9BQU8sS0FBSyxNQUFNLFdBQVcsRUFBRTtBQUNqRixjQUFNLE1BQU0sU0FBUyxjQUFjLFFBQVE7QUFDM0MsWUFBSSxZQUFZO0FBQ2hCLFlBQUksV0FBVztBQUNmLFlBQUksWUFBWTtBQUFBO0FBQUEsa0JBRUosRUFBRSxLQUFLO0FBQUEseUNBQ2dCLEVBQUUsT0FBTyxJQUFJLElBQUksRUFBRSxJQUFJLFFBQVEsU0FBUztBQUFBO0FBQUEsa0NBRS9DLE9BQU8sd0JBQXdCLEVBQUUsSUFBSTtBQUFBO0FBRWpFLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxlQUFLLE1BQU0sS0FBSyxhQUFhLElBQUk7QUFDakMsZUFBSyxJQUFJLFVBQVUsRUFBRSxFQUFFO0FBQUEsUUFDekIsQ0FBQztBQUNELG9CQUFZLFlBQVksR0FBRztBQUFBLE1BQzdCO0FBRUEsWUFBTSxjQUFjLFNBQVMsZUFBZSxlQUFlO0FBQzNELGtCQUFZLGlCQUFpQixTQUFTLE1BQU07QUFDMUMsYUFBSyxNQUFNLEtBQUssVUFBVSxHQUFHO0FBQzdCLGFBQUssSUFBSSxTQUFTO0FBQUEsTUFDcEIsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLG9CQUFvQixPQUFnQztBQUMxRCxXQUFLLFlBQVksWUFBWTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQVE3QixZQUFNLE9BQU8sU0FBUyxlQUFlLGdCQUFnQjtBQUNyRCxZQUFNLE1BQW1CLENBQUMsYUFBYSxXQUFXLFNBQVM7QUFDM0QsaUJBQVcsTUFBTSxLQUFLO0FBQ3BCLGNBQU0sSUFBSSxNQUFNLFNBQVMsRUFBRTtBQUMzQixjQUFNLE1BQU0sU0FBUyxjQUFjLFFBQVE7QUFDM0MsWUFBSSxZQUFZO0FBQ2hCLFlBQUksWUFBWTtBQUFBO0FBQUEsOERBRXdDLEVBQUUsVUFBVTtBQUFBLHFEQUNyQixFQUFFLElBQUksS0FBSyxFQUFFLE9BQU87QUFBQTtBQUFBO0FBR25FLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxlQUFLLE1BQU0sS0FBSyxZQUFZLElBQUk7QUFDaEMsZUFBSyxJQUFJLGlCQUFpQixFQUFFO0FBQUEsUUFDOUIsQ0FBQztBQUNELGFBQUssWUFBWSxHQUFHO0FBQUEsTUFDdEI7QUFFQSxZQUFNLFlBQVksU0FBUyxjQUFjLFFBQVE7QUFDakQsZ0JBQVUsWUFBWTtBQUN0QixnQkFBVSxNQUFNLGFBQWE7QUFDN0IsZ0JBQVUsWUFBWTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFNdEIsZ0JBQVUsaUJBQWlCLFNBQVMsTUFBTTtBQUN4QyxhQUFLLE1BQU0sS0FBSyxhQUFhLElBQUk7QUFDakMsYUFBSyxJQUFJLGlCQUFpQixRQUFRO0FBQUEsTUFDcEMsQ0FBQztBQUNELFdBQUssWUFBWSxTQUFTO0FBQUEsSUFDNUI7QUFBQSxJQUVRLHFCQUFxQixPQUFnQztBQUMzRCxXQUFLLFlBQVksWUFBWTtBQUFBO0FBQUE7QUFBQSwrQ0FHYyxNQUFNLEtBQUs7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFPdEQsZUFBUyxlQUFlLGlCQUFpQixFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDMUUsYUFBSyxNQUFNLEtBQUssUUFBUSxHQUFHO0FBQzNCLGFBQUssSUFBSSxrQkFBa0IsSUFBSTtBQUFBLE1BQ2pDLENBQUM7QUFDRCxlQUFTLGVBQWUsb0JBQW9CLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUM3RSxhQUFLLE1BQU0sS0FBSyxXQUFXLEdBQUc7QUFDOUIsYUFBSyxJQUFJLGtCQUFrQixLQUFLO0FBQUEsTUFDbEMsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLHNCQUFzQixPQUFnQztBQUM1RCxZQUFNLEtBQUssTUFBTTtBQUNqQixVQUFJLENBQUMsR0FBSTtBQUNULFdBQUssWUFBWSxZQUFZO0FBQUE7QUFBQSx5REFFd0IsR0FBRyxLQUFLO0FBQUEsaUNBQ2hDLEdBQUcsV0FBVztBQUFBO0FBQUE7QUFBQTtBQUFBLGlCQUk5QixHQUFHLFFBQVEsQ0FBQyxFQUFFLEtBQUs7QUFBQSxzRUFDa0MsR0FBRyxRQUFRLENBQUMsRUFBRSxJQUFJO0FBQUE7QUFBQTtBQUFBLGlCQUd2RSxHQUFHLFFBQVEsQ0FBQyxFQUFFLEtBQUs7QUFBQSx5REFDcUIsR0FBRyxRQUFRLENBQUMsRUFBRSxJQUFJO0FBQUE7QUFBQTtBQUFBO0FBSXZFLGVBQVMsZUFBZSxXQUFXLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUNwRSxhQUFLLE1BQU0sS0FBSyxTQUFTLElBQUk7QUFDN0IsYUFBSyxJQUFJLG1CQUFtQixDQUFDO0FBQUEsTUFDL0IsQ0FBQztBQUNELGVBQVMsZUFBZSxXQUFXLEVBQUcsaUJBQWlCLFNBQVMsTUFBTTtBQUNwRSxhQUFLLE1BQU0sS0FBSyxTQUFTLElBQUk7QUFDN0IsYUFBSyxJQUFJLG1CQUFtQixDQUFDO0FBQUEsTUFDL0IsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLGlCQUFpQixPQUFnQztBQUN2RCxZQUFNLElBQUksTUFBTTtBQUNoQixVQUFJLENBQUMsRUFBRztBQUNSLFlBQU0sVUFBVSxNQUFNLGVBQWUsTUFBTTtBQUMzQyxXQUFLLFlBQVksWUFBWTtBQUFBO0FBQUE7QUFBQSxzQ0FHSyxFQUFFLFNBQVMsS0FBSyxFQUFFLFNBQVM7QUFBQSx1RUFDTSxFQUFFLFFBQVE7QUFBQSxzRUFDWCxFQUFFLE9BQU87QUFBQSxvQ0FDM0MsRUFBRSxTQUFTO0FBQUE7QUFBQTtBQUFBLFlBR25DLFVBQVUsNkJBQXdCLG9CQUFlO0FBQUE7QUFBQTtBQUFBO0FBS3pELGVBQVMsZUFBZSxpQkFBaUIsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQzFFLGFBQUssTUFBTSxLQUFLLGFBQWEsR0FBRztBQUNoQyxhQUFLLElBQUksU0FBUztBQUFBLE1BQ3BCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxlQUFlLE9BQWdDO0FBQ3JELFdBQUssZ0JBQWdCLFVBQVUsT0FBTyxRQUFRO0FBQzlDLFlBQU0sT0FBTyxDQUFDLE1BQU0sVUFDaEIsd0JBQ0EsTUFBTSxTQUFTLE9BQ2Isd0JBQ0EsTUFBTSxTQUFTLE9BQ2IsdUJBQ0E7QUFFUixXQUFLLGFBQWEsWUFBWTtBQUFBLG1DQUNDLE1BQU0sVUFBVSx1Q0FBb0MsaUNBQThCO0FBQUEsdURBQzlELElBQUk7QUFBQSw2QkFDOUIsTUFBTSxTQUFTO0FBQUE7QUFBQSxxRUFFeUIsTUFBTSxLQUFLO0FBQUEsb0VBQ1osTUFBTSxXQUFXLE1BQU0sTUFBTSxVQUFVO0FBQUEseUVBQ2xDLE1BQU0sUUFBUSxNQUFNLE1BQU0sS0FBSztBQUFBLDhFQUMxQixNQUFNLEtBQUssTUFBTSxNQUFNLE1BQU07QUFBQSx1RUFDcEMsTUFBTSxXQUFXO0FBQUEsMkVBQ2IsTUFBTSxlQUFlO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQVU1RixlQUFTLGVBQWUsYUFBYSxFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDdEUsYUFBSyxNQUFNLEtBQUssYUFBYSxHQUFHO0FBQ2hDLGFBQUssSUFBSSxhQUFhO0FBQUEsTUFDeEIsQ0FBQztBQUFBLElBQ0g7QUFBQSxFQUNGOzs7QVJsZEEsTUFBTSxpQkFBNkIsRUFBRSxXQUFXLEdBQUcsZ0JBQWdCLEVBQUU7QUFFckUsaUJBQWUsT0FBc0I7QUFDbkMsUUFBSSxTQUFTLE9BQU8sT0FBTztBQUN6QixZQUFNLFNBQVMsTUFBTTtBQUFBLElBQ3ZCO0FBRUEsVUFBTSxRQUFRLElBQUksZ0JBQWdCO0FBQ2xDLFNBQUssTUFBTSxRQUFRO0FBRW5CLFVBQU0sTUFBTSxJQUFJLFlBQVk7QUFDNUIsUUFBSSxhQUFhLE1BQU0sVUFBc0IsdUJBQXVCLGNBQWM7QUFDbEYsUUFBSSxDQUFDLGNBQWMsT0FBTyxlQUFlLFVBQVU7QUFDakQsbUJBQWEsRUFBRSxHQUFHLGVBQWU7QUFBQSxJQUNuQztBQUVBLFFBQUksY0FBb0M7QUFDeEMsUUFBSSxTQUFTO0FBRWIsVUFBTSxNQUFNLElBQUksY0FBYyxLQUFLLE9BQU8sTUFBTTtBQUM5QyxVQUFJLGFBQWE7QUFBQSxJQUNuQixDQUFDO0FBQ0QsUUFBSSxhQUFhLFVBQVU7QUFHM0IsVUFBTSxPQUFPLElBQUksZUFBQUMsUUFBTyxLQUFLO0FBQUEsTUFDM0IsTUFBTSxlQUFBQSxRQUFPO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixPQUFPLE9BQU87QUFBQSxNQUNkLFFBQVEsT0FBTztBQUFBLE1BQ2YsaUJBQWlCO0FBQUEsTUFDakIsT0FBTztBQUFBLFFBQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxRQUNuQixZQUFZLGVBQUFBLFFBQU8sTUFBTTtBQUFBLE1BQzNCO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLE9BQU8sQ0FBQyxhQUFhO0FBQUEsSUFDdkIsQ0FBQztBQUdELFNBQUssUUFBUSxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUN2RCxRQUFFLGVBQWU7QUFBQSxJQUNuQixDQUFDO0FBRUQsU0FBSyxPQUFPLEdBQUcsd0JBQXdCLENBQUMsVUFBeUI7QUFDL0Qsb0JBQWM7QUFDZCxZQUFNLFVBQVUsSUFBSSxZQUFZLENBQUM7QUFBQSxJQUNuQyxDQUFDO0FBR0QsUUFBSSxHQUFHLGdCQUFnQixDQUFDLFNBQVM7QUFDL0IsVUFBSSxPQUFPLElBQUk7QUFDZixtQkFBYSxVQUFVLElBQUk7QUFFM0IsVUFBSSxLQUFLLFdBQVcsWUFBWTtBQUM5QixjQUFNLFVBQVUsS0FBSyxJQUFJLFdBQVcsV0FBVyxLQUFLLEtBQUs7QUFDekQsY0FBTSxRQUFRLFdBQVcsa0JBQWtCLEtBQUssVUFBVSxJQUFJO0FBQzlELFlBQUksWUFBWSxXQUFXLGFBQWEsVUFBVSxXQUFXLGdCQUFnQjtBQUMzRSx1QkFBYSxFQUFFLFdBQVcsU0FBUyxnQkFBZ0IsTUFBTTtBQUN6RCxjQUFJLGFBQWEsVUFBVTtBQUMzQixlQUFLLFVBQVUsdUJBQXVCLFVBQVU7QUFBQSxRQUNsRDtBQUFBLE1BQ0Y7QUFBQSxJQUNGLENBQUM7QUFFRCxRQUFJLEdBQUcsY0FBYyxNQUFNO0FBQ3pCLG1CQUFhLHFCQUFxQjtBQUFBLElBQ3BDLENBQUM7QUFFRCxRQUFJLEdBQUcsZ0JBQWdCLENBQUMsRUFBRSxRQUFRLGFBQWEsaUJBQWlCLE1BQU07QUFDcEUsbUJBQWEscUJBQXFCO0FBQ2xDLG1CQUFhLGtCQUFrQixNQUFNO0FBQ3JDLFVBQUksYUFBYTtBQUNmLGNBQU0sS0FBSyxXQUFXLElBQUk7QUFDMUIscUJBQWEsb0JBQW9CO0FBQUEsTUFDbkMsV0FBVyxrQkFBa0I7QUFDM0IsY0FBTSxLQUFLLFVBQVUsSUFBSTtBQUN6QixxQkFBYSxvQkFBb0I7QUFBQSxNQUNuQyxXQUFXLFFBQVE7QUFDakIsY0FBTSxLQUFLLFNBQVMsSUFBSTtBQUFBLE1BQzFCLE9BQU87QUFDTCxjQUFNLEtBQUssVUFBVSxJQUFJO0FBQUEsTUFDM0I7QUFBQSxJQUNGLENBQUM7QUFFRCxRQUFJLEdBQUcscUJBQXFCLENBQUMsRUFBRSxTQUFTLE1BQU07QUFDNUMsbUJBQWEsb0JBQW9CLFFBQVEsUUFBUSxDQUFDO0FBQ2xELFVBQUksVUFBVTtBQUNaLGNBQU0sS0FBSyxVQUFVLElBQUk7QUFBQSxNQUMzQixPQUFPO0FBQ0wsY0FBTSxLQUFLLFNBQVMsSUFBSTtBQUFBLE1BQzFCO0FBQUEsSUFDRixDQUFDO0FBRUQsUUFBSSxHQUFHLGdCQUFnQixNQUFNO0FBQzNCLG1CQUFhLG9CQUFvQjtBQUFBLElBQ25DLENBQUM7QUFFRCxRQUFJLEdBQUcsYUFBYSxNQUFNO0FBQ3hCLFlBQU0sS0FBSyxRQUFRLElBQUk7QUFBQSxJQUN6QixDQUFDO0FBR0QsV0FBTyxpQkFBaUIsV0FBVyxDQUFDLE1BQU07QUFDeEMsWUFBTSxPQUFPLElBQUksWUFBWTtBQUM3QixVQUFJLEtBQUssV0FBVyxZQUFZLEVBQUUsUUFBUSxXQUFXLEVBQUUsUUFBUSxNQUFNO0FBQ25FLFVBQUUsZUFBZTtBQUNqQixjQUFNLGtCQUFrQjtBQUN4QixjQUFNLEtBQUssYUFBYSxHQUFHO0FBQzNCLFlBQUksYUFBYTtBQUFBLE1BQ25CLFdBQVcsS0FBSyxXQUFXLGFBQWEsS0FBSyxVQUFVLFlBQVksRUFBRSxRQUFRLFNBQVM7QUFDcEYsVUFBRSxlQUFlO0FBQ2pCLGNBQU0sS0FBSyxhQUFhLEdBQUc7QUFDM0IsWUFBSSxTQUFTO0FBQUEsTUFDZixXQUFXLEtBQUssV0FBVyxhQUFhLEtBQUssVUFBVSxVQUFVO0FBQy9ELFlBQUksRUFBRSxRQUFRLE9BQU8sRUFBRSxRQUFRLE9BQU8sRUFBRSxRQUFRLEtBQUs7QUFDbkQsZ0JBQU0sS0FBSyxTQUFTLElBQUk7QUFDeEIsY0FBSSxhQUFhLE9BQU8sRUFBRSxHQUFHLElBQUksQ0FBQztBQUFBLFFBQ3BDO0FBQUEsTUFDRjtBQUFBLElBQ0YsQ0FBQztBQUdELFFBQUksT0FBTyxJQUFJLFlBQVksQ0FBQztBQUc1QixXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSSxZQUFZO0FBQUEsTUFDekI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsWUFBSSxPQUFRO0FBQ1osY0FBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxVQUFVLEVBQUUsQ0FBQztBQUNsRCxjQUFNLEtBQUssVUFBVTtBQUNyQixpQkFBUyxJQUFJLEdBQUcsSUFBSSxPQUFPLEtBQUs7QUFDOUIsdUJBQWEsZUFBZSxFQUFFO0FBQUEsUUFDaEM7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04saUJBQVM7QUFDVCxhQUFLLE1BQU0sTUFBTSxlQUFlO0FBQUEsTUFDbEM7QUFBQSxNQUNBLFNBQVM7QUFDUCxpQkFBUztBQUNULGFBQUssTUFBTSxPQUFPLGVBQWU7QUFBQSxNQUNuQztBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksYUFBYTtBQUFBLE1BQ25CO0FBQUEsTUFDQSxhQUFhLE9BQWU7QUFDMUIsWUFBSSxhQUFhLEtBQUs7QUFBQSxNQUN4QjtBQUFBLE1BQ0EsV0FBVztBQUNULFlBQUksU0FBUztBQUFBLE1BQ2Y7QUFBQSxNQUNBLFdBQVc7QUFDVCxZQUFJLFNBQVM7QUFBQSxNQUNmO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxPQUFLLEtBQUs7IiwKICAibmFtZXMiOiBbIkV2ZW50RW1pdHRlciIsICJpbXBvcnRfcGhhc2VyIiwgIlBoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIl0KfQo=
