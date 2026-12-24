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

  // ../tmp/pf-build-phaser-shim-zIF7YW/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-zIF7YW/phaser-global-shim.cjs"(exports, module) {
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

  // src/scenes/ForumScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var ForumScene = class extends import_phaser.default.Scene {
    sim;
    bg;
    skyTint;
    dictatorAura;
    magistrate;
    senator;
    tribune;
    consulLeft;
    consulRight;
    shadows = [];
    dustMotes = [];
    // Live animated Bronze Scales of the Forum
    scalesContainer;
    scalesBeam;
    leftPanContainer;
    rightPanContainer;
    balanceGlow;
    currentTilt = 0;
    targetTilt = 0;
    elapsed = 0;
    isDictatorSprite = false;
    onStateBound;
    onReactionBound;
    onResizeBound;
    constructor() {
      super("ForumScene");
    }
    init(data) {
      this.sim = data.sim;
      this.elapsed = 0;
      this.currentTilt = 0;
      this.targetTilt = 0;
      this.isDictatorSprite = false;
    }
    preload() {
      this.load.image("roman_forum", "assets/backgrounds/roman_forum.png");
      this.load.image("magistrate", "assets/sprites/magistrate.png");
      this.load.image("magistrate_dictator", "assets/sprites/magistrate_dictator.png");
      this.load.image("senator", "assets/sprites/senator.png");
      this.load.image("tribune", "assets/sprites/tribune.png");
      this.load.image("consul", "assets/sprites/consul.png");
      this.load.image("scales_emblem", "assets/sprites/scales_emblem.png");
    }
    create() {
      this.bg = this.add.image(0, 0, "roman_forum").setOrigin(0.5, 0.5).setDepth(0);
      this.skyTint = this.add.rectangle(0, 0, 1280, 720, 7017504, 0).setOrigin(0.5, 0.5).setDepth(1);
      this.shadows = [];
      for (let i = 0; i < 5; i++) {
        this.shadows.push(this.add.ellipse(0, 0, 90, 22, 1971212, 0.34).setDepth(3));
      }
      this.dictatorAura = this.add.circle(0, 0, 88, 9313827, 0).setDepth(4);
      this.consulLeft = this.add.image(0, 0, "consul").setOrigin(0.5, 0.96).setDepth(5);
      this.consulRight = this.add.image(0, 0, "consul").setOrigin(0.5, 0.96).setFlipX(true).setDepth(5);
      this.senator = this.add.image(0, 0, "senator").setOrigin(0.5, 0.96).setDepth(6);
      this.tribune = this.add.image(0, 0, "tribune").setOrigin(0.5, 0.96).setDepth(6);
      this.magistrate = this.add.image(0, 0, "magistrate").setOrigin(0.5, 0.96).setDepth(8);
      this.createAnimatedScales();
      this.dustMotes = [];
      for (let i = 0; i < 22; i++) {
        const mote = this.add.circle(
          import_phaser.default.Math.Between(0, this.scale.width),
          import_phaser.default.Math.Between(0, this.scale.height),
          import_phaser.default.Math.FloatBetween(1.5, 3.2),
          16770728,
          import_phaser.default.Math.FloatBetween(0.15, 0.45)
        ).setDepth(9);
        this.dustMotes.push({
          g: mote,
          vx: import_phaser.default.Math.FloatBetween(5, 16),
          vy: import_phaser.default.Math.FloatBetween(-6, 4),
          baseAlpha: mote.alpha
        });
      }
      this.layoutScene(this.scale.width, this.scale.height);
      this.onStateBound = (s) => this.syncFromState(s);
      this.onReactionBound = (r) => this.playReaction(r);
      this.onResizeBound = (size) => this.layoutScene(size.width, size.height);
      this.sim.on("state-change", this.onStateBound);
      this.sim.on("forum-reaction", this.onReactionBound);
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        this.sim.off("state-change", this.onStateBound);
        this.sim.off("forum-reaction", this.onReactionBound);
        this.scale.off("resize", this.onResizeBound);
      });
      this.syncFromState(this.sim.state);
    }
    createAnimatedScales() {
      this.scalesContainer = this.add.container(0, 0).setDepth(7);
      this.balanceGlow = this.add.circle(0, -40, 62, 15911275, 0.16);
      this.scalesContainer.add(this.balanceGlow);
      const pillar = this.add.graphics();
      pillar.fillStyle(15589834, 1);
      pillar.lineStyle(2, 6046759, 1);
      pillar.fillRoundedRect(-24, 18, 48, 22, 4);
      pillar.strokeRoundedRect(-24, 18, 48, 22, 4);
      pillar.fillStyle(11896381, 1);
      pillar.fillRect(-5, -52, 10, 72);
      pillar.strokeRect(-5, -52, 10, 72);
      pillar.fillStyle(14463062, 1);
      pillar.fillCircle(0, -56, 9);
      pillar.strokeCircle(0, -56, 9);
      this.scalesContainer.add(pillar);
      this.scalesBeam = this.add.graphics();
      this.scalesBeam.setPosition(0, -48);
      this.scalesBeam.fillStyle(13211202, 1);
      this.scalesBeam.lineStyle(2, 5059864, 1);
      this.scalesBeam.fillRoundedRect(-76, -4, 152, 8, 4);
      this.scalesBeam.strokeRoundedRect(-76, -4, 152, 8, 4);
      this.scalesBeam.fillStyle(15780203, 1);
      this.scalesBeam.fillCircle(-72, 0, 5);
      this.scalesBeam.fillCircle(72, 0, 5);
      this.scalesContainer.add(this.scalesBeam);
      this.leftPanContainer = this.createScalePan("SENATE", 8071273);
      this.rightPanContainer = this.createScalePan("PLEBS", 11946278);
      this.scalesContainer.add([this.leftPanContainer, this.rightPanContainer]);
    }
    createScalePan(label, accentColor) {
      const c = this.add.container(0, 0);
      const g = this.add.graphics();
      g.lineStyle(2, 8017702, 1);
      g.lineBetween(0, 0, -22, 34);
      g.lineBetween(0, 0, 22, 34);
      g.fillStyle(13145411, 1);
      g.lineStyle(2, 5059864, 1);
      g.fillEllipse(0, 36, 52, 14);
      g.strokeEllipse(0, 36, 52, 14);
      g.fillStyle(accentColor, 0.92);
      g.fillCircle(0, 33, 8);
      c.add(g);
      const txt = this.add.text(0, 50, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#fff8e8",
        stroke: "#2a1d12",
        strokeThickness: 3
      }).setOrigin(0.5, 0.5);
      c.add(txt);
      return c;
    }
    layoutScene(w, h) {
      const cx = w * 0.5;
      const stageY = h * 0.56;
      const bgScale = Math.max(w / 2048, h / 1024) * 1.04;
      this.bg.setPosition(cx, h * 0.5).setScale(bgScale);
      this.skyTint.setPosition(cx, h * 0.5).setSize(w, h);
      const charScale = import_phaser.default.Math.Clamp(h / 1200, 0.34, 0.72);
      const spread = Math.min(w * 0.34, 380);
      this.magistrate.setPosition(cx, stageY + 26 * charScale).setScale(charScale * 1.04);
      this.consulLeft.setPosition(cx - spread * 0.52, stageY + 2 * charScale).setScale(charScale * 0.92);
      this.consulRight.setPosition(cx + spread * 0.52, stageY + 2 * charScale).setScale(charScale * 0.92);
      this.senator.setPosition(cx - spread * 0.98, stageY + 20 * charScale).setScale(charScale);
      this.tribune.setPosition(cx + spread * 0.98, stageY + 20 * charScale).setScale(charScale);
      const chars = [this.magistrate, this.consulLeft, this.consulRight, this.senator, this.tribune];
      chars.forEach((ch, idx) => {
        this.shadows[idx].setPosition(ch.x, ch.y - 4).setDisplaySize(96 * ch.scaleX, 22 * ch.scaleY);
      });
      this.dictatorAura.setPosition(this.magistrate.x, this.magistrate.y - 120 * charScale);
      this.dictatorAura.setScale(charScale * 1.15);
      const scalesScale = import_phaser.default.Math.Clamp(h / 860, 0.52, 0.84);
      this.scalesContainer.setPosition(cx, Math.max(96, h * 0.2)).setScale(scalesScale);
    }
    syncFromState(s) {
      const diff = s.meters.plebs - s.meters.senate;
      this.targetTilt = import_phaser.default.Math.Clamp(diff * 85e-4, -0.34, 0.34);
      const erosion = (100 - s.meters.maxStability) / 100;
      this.skyTint.setAlpha(erosion * 0.34);
      const wantDictator = s.autocracyLevel >= 2;
      if (wantDictator !== this.isDictatorSprite) {
        this.isDictatorSprite = wantDictator;
        this.magistrate.setTexture(wantDictator ? "magistrate_dictator" : "magistrate");
        if (wantDictator) {
          this.cameras.main.shake(260, 6e-3);
        }
      }
      this.dictatorAura.setAlpha(s.autocracyLevel >= 2 ? 0.32 : s.autocracyLevel === 1 ? 0.14 : 0);
      const balanced = Math.abs(diff) <= 15 && s.meters.stability >= 50;
      this.balanceGlow.setFillStyle(
        s.autocracyLevel >= 2 ? 10361636 : balanced ? 15911275 : 14256700,
        balanced ? 0.26 : 0.14
      );
    }
    playReaction(reaction) {
      let targetX = this.scale.width * 0.5;
      let targetY = this.scale.height * 0.36;
      let sprite = null;
      if (reaction.actor === "magistrate") sprite = this.magistrate;
      else if (reaction.actor === "senator") sprite = this.senator;
      else if (reaction.actor === "tribune") sprite = this.tribune;
      else if (reaction.actor === "consul") sprite = this.consulLeft;
      if (sprite) {
        targetX = sprite.x;
        targetY = sprite.y - sprite.displayHeight * 0.85;
        this.tweens.add({
          targets: sprite,
          y: sprite.y - 12,
          duration: 140,
          yoyo: true,
          ease: "Quad.easeOut"
        });
      } else if (reaction.actor === "scales") {
        targetX = this.scalesContainer.x;
        targetY = this.scalesContainer.y - 46;
      }
      if (reaction.tone === "decree") {
        this.cameras.main.shake(280, 7e-3);
        this.cameras.main.flash(260, 142, 30, 35, false);
      }
      const bgHex = reaction.tone === "positive" ? "#285e36" : reaction.tone === "negative" ? "#9e1e23" : reaction.tone === "decree" ? "#591c4e" : "#3d2f22";
      const badge = this.add.text(targetX, targetY, ` ${reaction.text} `, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#fff8eb",
        backgroundColor: bgHex,
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5, 0.5).setDepth(20);
      this.tweens.add({
        targets: badge,
        y: targetY - 34,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => badge.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.elapsed += dt;
      this.sim.step(dt);
      const sway = Math.sin(this.elapsed * 1.9) * 0.025;
      this.currentTilt = import_phaser.default.Math.Linear(this.currentTilt, this.targetTilt + sway, Math.min(1, dt * 5));
      this.scalesBeam.setRotation(this.currentTilt);
      const armLen = 72;
      const lx = -Math.cos(this.currentTilt) * armLen;
      const ly = -48 - Math.sin(this.currentTilt) * armLen;
      const rx = Math.cos(this.currentTilt) * armLen;
      const ry = -48 + Math.sin(this.currentTilt) * armLen;
      this.leftPanContainer.setPosition(lx, ly);
      this.rightPanContainer.setPosition(rx, ry);
      const breath = Math.sin(this.elapsed * 2.2) * 8e-3;
      this.magistrate.scaleY = Math.abs(this.magistrate.scaleX) * (1 + breath);
      this.senator.scaleY = Math.abs(this.senator.scaleX) * (1 - breath * 0.7);
      this.tribune.scaleY = Math.abs(this.tribune.scaleX) * (1 + breath * 0.8);
      const w = this.scale.width;
      const h = this.scale.height;
      for (const m of this.dustMotes) {
        m.g.x += m.vx * dt;
        m.g.y += m.vy * dt;
        m.g.alpha = m.baseAlpha * (0.65 + 0.35 * Math.sin(this.elapsed * 2 + m.g.x * 0.02));
        if (m.g.x > w + 10) m.g.x = -10;
        if (m.g.y < -10) m.g.y = h + 10;
        if (m.g.y > h + 10) m.g.y = -10;
      }
    }
  };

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

  // src/systems/audio.ts
  var ForumAudio = class {
    mgr;
    bgmLoaded = false;
    bgmStarted = false;
    constructor() {
      this.mgr = createAudio({
        bgmVolume: 0.38,
        sfxVolume: 0.72,
        muteStorageKey: "scales_of_forum_muted",
        defaultSfxMinGapMs: 40
      });
    }
    async init() {
      if (this.bgmLoaded) return;
      try {
        const res = await this.mgr.load({ bgm: "assets/audio/forum_bgm.mp3" });
        this.bgmLoaded = res.loaded.includes("bgm");
      } catch {
        this.bgmLoaded = false;
      }
    }
    unlockAndStartBgm() {
      this.mgr.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        void this.init().then(() => {
          if (this.bgmLoaded) {
            this.mgr.playBgm("bgm", { loop: true, volume: 0.42, fadeMs: 900 });
          }
        });
      }
    }
    toggleMute() {
      const muted = this.mgr.toggleMute();
      return muted;
    }
    isMuted() {
      return this.mgr.isMuted();
    }
    getCtx() {
      if (this.mgr.isMuted()) return null;
      const ctx = this.mgr.context;
      const out = this.mgr.sfxGain;
      if (!ctx || !out || ctx.state !== "running") return null;
      return { ctx, out };
    }
    playClick() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.05);
      osc.connect(gain).connect(out);
      osc.start(now);
      osc.stop(now + 0.055);
    }
    playScroll() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const dur = 0.14;
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin(i / data.length * Math.PI);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1900, now);
      filter.Q.setValueAtTime(1.4, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + dur);
      src.connect(filter).connect(gain).connect(out);
      src.start(now);
    }
    playStamp() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.13);
      gain.gain.setValueAtTime(0.36, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.15);
      osc.connect(gain).connect(out);
      osc.start(now);
      osc.stop(now + 0.16);
    }
    playScaleClink() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const freqs = [880, 1320];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.05);
        gain.gain.setValueAtTime(0.14, now + idx * 0.05);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + idx * 0.05 + 0.28);
        osc.connect(gain).connect(out);
        osc.start(now + idx * 0.05);
        osc.stop(now + idx * 0.05 + 0.3);
      });
    }
    playVetoHorn() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc2.type = "sawtooth";
      osc.frequency.setValueAtTime(185, now);
      osc.frequency.linearRampToValueAtTime(155, now + 0.42);
      osc2.frequency.setValueAtTime(187, now);
      osc2.frequency.linearRampToValueAtTime(157, now + 0.42);
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(720, now);
      gain.gain.setValueAtTime(1e-3, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.48);
      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain).connect(out);
      osc.start(now);
      osc2.start(now);
      osc.stop(now + 0.5);
      osc2.stop(now + 0.5);
    }
    playCheer() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      const notes = [392, 493.88, 587.33, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.065);
        gain.gain.setValueAtTime(0.14, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + i * 0.065 + 0.42);
        osc.connect(gain).connect(out);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.45);
      });
    }
    playDecreeDrum() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      [0, 0.16].forEach((offset, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(idx === 0 ? 112 : 84, now + offset);
        osc.frequency.exponentialRampToValueAtTime(36, now + offset + 0.34);
        gain.gain.setValueAtTime(0.42, now + offset);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + offset + 0.38);
        osc.connect(gain).connect(out);
        osc.start(now + offset);
        osc.stop(now + offset + 0.4);
      });
    }
    playTrialBell() {
      const audio = this.getCtx();
      if (!audio) return;
      const { ctx, out } = audio;
      const now = ctx.currentTime;
      [330, 495, 660].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.16 / (idx + 1), now);
        gain.gain.exponentialRampToValueAtTime(1e-3, now + 0.75);
        osc.connect(gain).connect(out);
        osc.start(now);
        osc.stop(now + 0.78);
      });
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/crises.ts
  var CRISES = [
    {
      id: "land_reform",
      category: "Agrarian Crisis",
      title: "The Public Land Reform Bill",
      description: "Returning citizen-soldiers find their farms absorbed by vast Patrician estates. Plebeians demand redistribution of conquered public land (ager publicus).",
      options: [
        {
          id: "land_plebs",
          label: "Cap Patrician Estates",
          lean: "plebeian",
          summary: "Enforce strict acreage limits and grant plots to landless veterans.",
          effects: { plebs: 18, senate: -16, consuls: -4, treasury: -6, stability: 4 },
          tribunePassBias: 30,
          senatePassBias: -24,
          assemblyPassBias: 20,
          compromiseEffects: { plebs: 10, senate: -5, treasury: -10 },
          compromiseNote: "Compensate senators from the Treasury for reclaimed parcels."
        },
        {
          id: "land_patrician",
          label: "Confirm Estate Leases",
          lean: "patrician",
          summary: "Protect Patrician landholders and collect modest rent for the Treasury.",
          effects: { senate: 16, treasury: 14, plebs: -18, stability: -4 },
          tribunePassBias: -28,
          senatePassBias: 25,
          assemblyPassBias: -20,
          compromiseEffects: { senate: 8, treasury: 6, plebs: -6 },
          compromiseNote: "Guarantee veteran stipends from the lease revenues."
        },
        {
          id: "land_compromise",
          label: "Frontier Colony Grants",
          lean: "compromise",
          summary: "Leave Italian estates intact while founding new veteran colonies abroad.",
          effects: { plebs: 9, senate: 6, consuls: 8, treasury: -12, stability: 6 },
          tribunePassBias: 10,
          senatePassBias: 8,
          assemblyPassBias: 12,
          compromiseEffects: { treasury: -6, consuls: 4 },
          compromiseNote: "Add a joint Senate-Tribune land commission to oversee borders."
        },
        {
          id: "land_infra",
          label: "Appian Road Labor Works",
          lean: "infrastructure",
          summary: "Assign restless unemployed citizens to pave military highways for steady wages.",
          effects: { plebs: 12, consuls: 6, treasury: -14, senate: 2, stability: 5 },
          tribunePassBias: 14,
          senatePassBias: 4,
          assemblyPassBias: 14,
          compromiseEffects: { treasury: -8, senate: 4 },
          compromiseNote: "Contract Patrician stone quarries to supply the road crews."
        }
      ]
    },
    {
      id: "grain_shortage",
      category: "Supply Crisis",
      title: "Mediterranean Grain Shortage",
      description: "Storms sank Sicilian grain barges. Bread prices have tripled in the Subura, and crowds gather angrily outside the Rostra.",
      options: [
        {
          id: "grain_dole",
          label: "Emergency Grain Dole",
          lean: "plebeian",
          summary: "Subsidize half-price grain for every registered Roman household.",
          effects: { plebs: 20, treasury: -18, senate: -10, stability: 5 },
          tribunePassBias: 32,
          senatePassBias: -20,
          assemblyPassBias: 24,
          compromiseEffects: { plebs: 12, treasury: -12, senate: -2 },
          compromiseNote: "Limit the subsidized ration to needy families verified by censors."
        },
        {
          id: "grain_merchants",
          label: "Open Merchant Auctions",
          lean: "patrician",
          summary: "Let Patrician shipping syndicates import grain at market rates.",
          effects: { senate: 14, treasury: 12, plebs: -16, consuls: -4 },
          tribunePassBias: -26,
          senatePassBias: 24,
          assemblyPassBias: -18,
          compromiseEffects: { senate: 6, treasury: 4, plebs: -5 },
          compromiseNote: "Cap maximum bread prices for thirty days."
        },
        {
          id: "grain_granaries",
          label: "Build Public Granaries",
          lean: "infrastructure",
          summary: "Employ hungry citizens to erect state horrea along the Tiber wharves.",
          effects: { plebs: 11, senate: 4, treasury: -12, consuls: 6, stability: 6 },
          tribunePassBias: 12,
          senatePassBias: 6,
          assemblyPassBias: 14,
          compromiseEffects: { treasury: -6, senate: 5 },
          compromiseNote: "Grant warehouse oversight to senior aediles."
        }
      ]
    },
    {
      id: "frontier_war",
      category: "Military Crisis",
      title: "Northern Frontier War Levy",
      description: "Raiding warbands threaten Rome\u2019s northern allies. Both Consuls demand fresh legions, but the plebeian citizenry is exhausted from campaigning.",
      options: [
        {
          id: "war_consuls",
          label: "Full Consular Levy",
          lean: "patrician",
          summary: "Conscript two full legions immediately under joint Consular command.",
          effects: { consuls: 18, senate: 12, plebs: -15, treasury: -10 },
          tribunePassBias: -22,
          senatePassBias: 22,
          assemblyPassBias: -14,
          compromiseEffects: { consuls: 10, plebs: -5, treasury: -12 },
          compromiseNote: "Promise double war-booty shares to conscripted soldiers."
        },
        {
          id: "war_volunteer",
          label: "Paid Volunteer Legions",
          lean: "plebeian",
          summary: "Recruit volunteers with Treasury enlistment bonuses instead of forced drafts.",
          effects: { plebs: 14, consuls: 10, treasury: -18, senate: -8 },
          tribunePassBias: 24,
          senatePassBias: -16,
          assemblyPassBias: 18,
          compromiseEffects: { treasury: -10, senate: 2, consuls: 6 },
          compromiseNote: "Levy an allied Italian auxiliary cohort to trim Treasury costs."
        },
        {
          id: "war_diplomacy",
          label: "Allied Garrison Treaty",
          lean: "compromise",
          summary: "Send one Consul with a compact force and negotiate buffer treaties.",
          effects: { consuls: 6, senate: 6, plebs: 6, treasury: -8, stability: 5 },
          tribunePassBias: 12,
          senatePassBias: 10,
          assemblyPassBias: 10,
          compromiseEffects: { consuls: 4, treasury: -5 },
          compromiseNote: "Require Senate ratification of all frontier treaty clauses."
        }
      ]
    },
    {
      id: "debt_relief",
      category: "Civic Unrest",
      title: "The Debt Bondage Crisis",
      description: "Smallholders buried in high-interest loans face seizure under archaic debt contracts. Plebeian crowds threaten to secede to the Sacred Mount.",
      options: [
        {
          id: "debt_cancel",
          label: "Abolish Debt Bondage",
          lean: "plebeian",
          summary: "Outlaw enslavement for debt and forgive overdue wartime interest.",
          effects: { plebs: 22, senate: -18, treasury: -8, stability: 6 },
          tribunePassBias: 34,
          senatePassBias: -26,
          assemblyPassBias: 24,
          compromiseEffects: { plebs: 13, senate: -6, treasury: -10 },
          compromiseNote: "Protect principal loans while banning personal bondage."
        },
        {
          id: "debt_enforce",
          label: "Uphold Contract Law",
          lean: "patrician",
          summary: "Enforce existing creditor claims strictly to steady Roman banking.",
          effects: { senate: 18, treasury: 12, plebs: -20, stability: -5 },
          tribunePassBias: -30,
          senatePassBias: 26,
          assemblyPassBias: -22,
          compromiseEffects: { senate: 9, plebs: -7, treasury: 4 },
          compromiseNote: "Grant debtors a twelve-month grace period before foreclosure."
        },
        {
          id: "debt_aqueduct",
          label: "Aqueduct Debt-Work Program",
          lean: "infrastructure",
          summary: "Let indebted citizens clear obligations through paid labor on the Aqua Marcia.",
          effects: { plebs: 12, senate: 5, treasury: -12, consuls: 5, stability: 7 },
          tribunePassBias: 14,
          senatePassBias: 8,
          assemblyPassBias: 14,
          compromiseEffects: { treasury: -6, plebs: 6 },
          compromiseNote: "Cap interest rates under a new Twelve Tables amendment."
        }
      ]
    },
    {
      id: "consular_rivalry",
      category: "Executive Rift",
      title: "Deadlock Between Dual Consuls",
      description: "Rome\u2019s two Consuls publicly clash over who commands the Adriatic fleet. Without unity, executive orders are paralyzing the Forum.",
      options: [
        {
          id: "consul_rotate",
          label: "Alternating Command Law",
          lean: "compromise",
          summary: "Codify alternating monthly command with Senate strategic oversight.",
          effects: { consuls: 16, senate: 8, plebs: 4, stability: 7 },
          tribunePassBias: 10,
          senatePassBias: 14,
          assemblyPassBias: 10,
          compromiseEffects: { consuls: 10, senate: 4, treasury: -4 },
          compromiseNote: "Add a Tribune observer to the naval supply ledger."
        },
        {
          id: "consul_senate",
          label: "Senate Assigns Provinces",
          lean: "patrician",
          summary: "Empower the Senate to assign fixed consular spheres by lot.",
          effects: { senate: 16, consuls: 10, plebs: -12, treasury: 4 },
          tribunePassBias: -18,
          senatePassBias: 26,
          assemblyPassBias: -10,
          compromiseEffects: { senate: 8, consuls: 6, plebs: -3 },
          compromiseNote: "Allow the Assembly to confirm emergency fleet funding."
        },
        {
          id: "consul_assembly",
          label: "Assembly Elects Admiral",
          lean: "plebeian",
          summary: "Let the Centuriate Assembly vote directly on naval command.",
          effects: { plebs: 15, consuls: -8, senate: -14, stability: 4 },
          tribunePassBias: 24,
          senatePassBias: -20,
          assemblyPassBias: 22,
          compromiseEffects: { plebs: 8, senate: -4, consuls: 4 },
          compromiseNote: "Restrict candidates to sitting Consuls and Praetors."
        }
      ]
    },
    {
      id: "court_reform",
      category: "Constitutional Law",
      title: "Corruption in the Extortion Courts",
      description: "Provincial governors acquitted by all-Patrician juries have sparked scandal. Citizens demand fair courts grounded in the Twelve Tables.",
      options: [
        {
          id: "court_mixed",
          label: "Mixed Citizen Juries",
          lean: "compromise",
          summary: "Seat both Senators and Equestrian/Plebeian jurors in equal halves.",
          effects: { plebs: 12, senate: -4, consuls: 8, treasury: 6, stability: 8 },
          tribunePassBias: 16,
          senatePassBias: 2,
          assemblyPassBias: 16,
          compromiseEffects: { senate: 4, plebs: 6, treasury: 4 },
          compromiseNote: "Require a two-thirds majority to convict sitting magistrates."
        },
        {
          id: "court_tribune",
          label: "Plebeian Oversight Tribunals",
          lean: "plebeian",
          summary: "Hand judicial review of governors directly to Plebeian juries.",
          effects: { plebs: 18, senate: -18, treasury: 10, stability: 3 },
          tribunePassBias: 30,
          senatePassBias: -26,
          assemblyPassBias: 22,
          compromiseEffects: { plebs: 10, senate: -6, treasury: 6 },
          compromiseNote: "Preserve Senate appeal rights on capital sentences."
        },
        {
          id: "court_senate",
          label: "Internal Senate Censors",
          lean: "patrician",
          summary: "Let senior Censors police corruption privately within the Senate.",
          effects: { senate: 15, consuls: 6, plebs: -16, treasury: 4 },
          tribunePassBias: -24,
          senatePassBias: 24,
          assemblyPassBias: -16,
          compromiseEffects: { senate: 8, plebs: -5 },
          compromiseNote: "Publish Censor audit rolls openly in the Forum."
        }
      ]
    },
    {
      id: "tax_harvest",
      category: "Treasury Crisis",
      title: "Treasury Deficit & Harbor Dues",
      description: "Ongoing wars and public works have drained the Temple of Saturn\u2019s coffers. Rome must raise revenue without igniting a civic revolt.",
      options: [
        {
          id: "tax_luxury",
          label: "Patrician Luxury Tariff",
          lean: "plebeian",
          summary: "Tax imported silk, marble villas, and noble estates to refill the coffers.",
          effects: { treasury: 20, plebs: 12, senate: -16 },
          tribunePassBias: 26,
          senatePassBias: -24,
          assemblyPassBias: 18,
          compromiseEffects: { treasury: 13, senate: -6, plebs: 6 },
          compromiseNote: "Exempt military horses and civic temple donations."
        },
        {
          id: "tax_salt",
          label: "Port & Salt Customs Duty",
          lean: "patrician",
          summary: "Raise Ostia harbor tolls and state salt prices across the city.",
          effects: { treasury: 22, senate: 12, plebs: -16, stability: -4 },
          tribunePassBias: -24,
          senatePassBias: 22,
          assemblyPassBias: -18,
          compromiseEffects: { treasury: 14, plebs: -6, senate: 6 },
          compromiseNote: "Exempt basic grain barges from the new Ostia harbor toll."
        },
        {
          id: "tax_harbor_works",
          label: "Ostia Port Expansion",
          lean: "infrastructure",
          summary: "Mobilize civic work crews to dredge Ostia harbor, boosting trade revenue.",
          effects: { treasury: 14, plebs: 8, senate: 8, consuls: 6, stability: 6 },
          tribunePassBias: 14,
          senatePassBias: 12,
          assemblyPassBias: 14,
          compromiseEffects: { treasury: 8, consuls: 4 },
          compromiseNote: "Guarantee fair merchant wharf charters for ten years."
        }
      ]
    },
    {
      id: "citizenship_bill",
      category: "Final Constitutional Test",
      title: "The Italian Allies & Civic Compact",
      description: "Rome\u2019s loyal Italian allies demand voting rights after decades of fighting alongside the legions. Your final bill will define the Republic\u2019s legacy.",
      options: [
        {
          id: "ally_full",
          label: "Gradual Civic Enfranchisement",
          lean: "compromise",
          summary: "Extend Roman citizenship step-by-step to loyal allied towns under the Twelve Tables.",
          effects: { plebs: 12, senate: 8, consuls: 12, treasury: -8, stability: 10 },
          tribunePassBias: 14,
          senatePassBias: 10,
          assemblyPassBias: 14,
          compromiseEffects: { senate: 5, plebs: 6, treasury: -6 },
          compromiseNote: "Enroll new citizens across balanced voting tribes."
        },
        {
          id: "ally_open",
          label: "Immediate Universal Franchise",
          lean: "plebeian",
          summary: "Grant instant voting rights to all allied soldiers and farmers.",
          effects: { plebs: 20, consuls: 10, senate: -18, stability: 5 },
          tribunePassBias: 28,
          senatePassBias: -26,
          assemblyPassBias: 18,
          compromiseEffects: { plebs: 12, senate: -6, consuls: 6 },
          compromiseNote: "Require allied magistrates to swear loyalty to the Senate."
        },
        {
          id: "ally_restrict",
          label: "Preserve Exclusive Franchise",
          lean: "patrician",
          summary: "Keep Roman voting privileges strictly within the old Patrician tribes.",
          effects: { senate: 18, treasury: 10, plebs: -14, consuls: -10, stability: -6 },
          tribunePassBias: -22,
          senatePassBias: 26,
          assemblyPassBias: -16,
          compromiseEffects: { senate: 10, consuls: -2, plebs: -5 },
          compromiseNote: "Grant Latin trade privileges in place of full votes."
        }
      ]
    }
  ];
  var EMERGENCY_TRIALS = [
    {
      title: "Emergency Senate Impeachment Trial",
      accuser: "Senior Patrician Censors",
      charge: "Alarmed by eroded checks and restless factions, the Senate convenes an Emergency Trial on the Forum steps to judge your magistracy.",
      choices: [
        {
          id: "trial_twelve_tables",
          label: "Cite the Twelve Tables",
          tag: "Constitutional Defense",
          summary: "Invoke Table IX: no citizen may be condemned without open Assembly trial.",
          effects: { stability: 8, plebs: 8, consuls: 6, senate: -4 },
          outcomeText: "Your mastery of the Twelve Tables earns applause from jurists and citizens. The trial adjourns peacefully."
        },
        {
          id: "trial_concession",
          label: "Offer Senate Audit Concession",
          tag: "Compromise",
          summary: "Open Treasury ledgers to Senate auditors and accept formal censure.",
          effects: { senate: 14, treasury: -8, plebs: -4, stability: 4 },
          outcomeText: "The Senators accept your transparent audit. Patrician anger cools, and constitutional order holds."
        },
        {
          id: "trial_dismiss",
          label: "Disperse Court by Decree",
          tag: "Emergency Decree",
          summary: "Order lictors to clear the Rostra and declare yourself immune from prosecution.",
          isDecree: true,
          effects: { consuls: -8, senate: -12, plebs: -6 },
          maxStabilityPenalty: 22,
          outcomeText: "Armed lictors scatter the prosecutors. You silence the trial\u2014at a severe, permanent cost to Republic Stability."
        }
      ]
    },
    {
      title: "Tribune Constitutional Inquest",
      accuser: "College of Plebeian Tribunes",
      charge: "Plebeian Tribunes summon you before the Rostra, charging that executive overreach threatens the sacred rights of Roman citizens.",
      choices: [
        {
          id: "inquest_oath",
          label: "Swear Civic Restraint Oath",
          tag: "Constitutional Defense",
          summary: "Publicly reaffirm Tribune sacrosanctity and pledge open votes.",
          effects: { plebs: 14, stability: 8, senate: -4 },
          outcomeText: "The crowd roars approval as you swear upon the bronze Twelve Tables. Trust in the Republic rebounds."
        },
        {
          id: "inquest_consuls",
          label: "Summon Dual Consuls as Witnesses",
          tag: "Institutional Balance",
          summary: "Have both Consuls testify that your measures preserved the frontier.",
          effects: { consuls: 10, senate: 6, plebs: 4, treasury: -6 },
          outcomeText: "Both Consuls stand beside you with their fasces lowered in respect. The inquest closes in balance."
        },
        {
          id: "inquest_suspend",
          label: "Suspend Tribune Veto Power",
          tag: "Emergency Decree",
          summary: "Invoke emergency martial authority to strip Tribunes of floor privileges.",
          isDecree: true,
          effects: { plebs: -14, senate: 6, consuls: -6 },
          maxStabilityPenalty: 24,
          outcomeText: "The Forum falls dead silent as the Tribune staff is lowered. The Republic edges dangerously close to autocracy."
        }
      ]
    }
  ];
  var TWELVE_TABLES_GUIDE = [
    {
      roman: "Senate (Patricians)",
      title: "Treasury & Foreign Policy",
      body: "Aristocratic elders who control Rome\u2019s Treasury and ratify major bills. If Senate Influence or Treasury drops to 0, the Republic collapses."
    },
    {
      roman: "Tribunes (Plebeians)",
      title: "The Sacred Veto Power",
      body: 'Elected champions of the common citizens (Plebeians). They can VETO ("I forbid") any law that harms Plebeian Trust.'
    },
    {
      roman: "Dual Consuls",
      title: "Shared Executive Command",
      body: "Two chief magistrates elected for one-year terms who check each other\u2019s power and lead legions. Consular Unity keeps the state steady."
    },
    {
      roman: "Public Assemblies",
      title: "Citizen Ratification",
      body: "Roman citizens gather in the Forum to vote laws up or down. Balanced compromises earn broad support across all three branches."
    },
    {
      roman: "The Twelve Tables",
      title: "Written Rule of Law (450 BCE)",
      body: "Bronze law tablets displayed in the Forum so Patricians and Plebeians alike are governed by public, predictable laws\u2014not arbitrary whims."
    },
    {
      roman: "Autocracy Drift",
      title: "Danger of Emergency Decrees",
      body: "Bypassing a veto or Senate block solves a crisis instantly, but PERMANENTLY lowers maximum Republic Stability. At 0 Stability, the Republic falls to Dictatorship."
    }
  ];

  // src/systems/simulation.ts
  var MAX_TURNS = 8;
  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, Math.round(v)));
  }
  var ForumSimulation = class extends eventemitter3_default {
    state;
    checkTimer = 0;
    paused = false;
    trialCounter = 0;
    lastTrialTurn = -3;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      const meters = {
        senate: 62,
        plebs: 62,
        consuls: 65,
        treasury: 64,
        stability: 100,
        maxStability: 100
      };
      return {
        screen,
        phase: "drafting",
        turn: 1,
        maxTurns: MAX_TURNS,
        score: 0,
        lives: 3,
        meters,
        rank: "Aedile of the Forum",
        autocracyLevel: 0,
        decreesBypassed: 0,
        vetoesRespected: 0,
        lawsPassed: 0,
        trialsSurvived: 0,
        currentCrisis: CRISES[0],
        selectedPolicy: null,
        checks: this.createFreshChecks(),
        activeCheckIndex: -1,
        lastOutcomeText: "",
        currentTrial: null,
        ending: null,
        twelveTablesOpen: false,
        muted: false
      };
    }
    createFreshChecks() {
      return [
        { kind: "tribune", title: "Tribune Veto Check", status: "pending", reason: "" },
        { kind: "senate", title: "Senate Treasury Approval", status: "pending", reason: "" },
        { kind: "assembly", title: "Public Assembly Vote", status: "pending", reason: "" }
      ];
    }
    startNewGame() {
      this.checkTimer = 0;
      this.paused = false;
      this.trialCounter = 0;
      this.lastTrialTurn = -3;
      const prevMuted = this.state.muted;
      this.state = this.createInitialState("playing");
      this.state.muted = prevMuted;
      this.emit("sfx", "scroll");
      this.emit("forum-reaction", {
        actor: "magistrate",
        text: "The Forum is in session!",
        tone: "neutral"
      });
      this.emitState();
    }
    setPaused(paused) {
      this.paused = paused;
    }
    setMutedFlag(muted) {
      this.state.muted = muted;
      this.emitState();
    }
    toggleTwelveTables(open) {
      this.state.twelveTablesOpen = open ?? !this.state.twelveTablesOpen;
      this.emit("sfx", "scroll");
      this.emitState();
    }
    /** Advance deterministic timers (used by Phaser update & window.game.sim) */
    step(dt) {
      if (this.paused || this.state.screen !== "playing") return;
      if (this.state.phase === "checking" && this.checkTimer > 0) {
        this.checkTimer -= dt;
        if (this.checkTimer <= 0) {
          this.evaluateNextCheck();
        }
      }
    }
    selectPolicy(index) {
      if (this.state.screen !== "playing" || this.state.phase !== "drafting") return;
      const crisis = this.state.currentCrisis;
      if (!crisis || index < 0 || index >= crisis.options.length) return;
      const option = crisis.options[index];
      this.state.selectedPolicy = option;
      this.state.checks = this.createFreshChecks();
      this.state.activeCheckIndex = 0;
      this.state.checks[0].status = "active";
      this.state.phase = "checking";
      this.state.lastOutcomeText = `Drafting "${option.label}" \u2014 submitting to constitutional review...`;
      this.checkTimer = 0.55;
      this.emit("sfx", "scroll");
      this.emit("forum-reaction", {
        actor: "magistrate",
        text: option.label,
        tone: "neutral"
      });
      this.emitState();
    }
    evaluateCheckScore(kind, policy) {
      const m = this.state.meters;
      if (kind === "tribune") {
        const score = m.plebs + policy.tribunePassBias;
        if (score >= 48) {
          return { passed: true, reason: "Tribunes stand down \u2014 Plebeian rights are respected." };
        }
        return {
          passed: false,
          reason: "VETO! Plebeian Tribunes block the bill to shield common citizens from hardship."
        };
      }
      if (kind === "senate") {
        const treasuryDrag = (policy.effects.treasury ?? 0) < -12 && m.treasury < 38 ? -14 : 0;
        const score = m.senate + policy.senatePassBias + treasuryDrag;
        if (score >= 48) {
          return { passed: true, reason: "The Senate ratifies the funding and legal terms." };
        }
        return {
          passed: false,
          reason: "SENATE BLOCK! Patrician Senators refuse to authorize Treasury funds for this bill."
        };
      }
      const combined = m.plebs * 0.55 + m.consuls * 0.45 + policy.assemblyPassBias;
      if (combined >= 50) {
        return { passed: true, reason: "The Public Assembly cheers and votes the law into force!" };
      }
      return {
        passed: false,
        reason: "ASSEMBLY REJECTION! Citizens shout down the proposal on the Forum steps."
      };
    }
    evaluateNextCheck() {
      const idx = this.state.activeCheckIndex;
      const policy = this.state.selectedPolicy;
      if (!policy || idx < 0 || idx >= this.state.checks.length) return;
      const check = this.state.checks[idx];
      const result = this.evaluateCheckScore(check.kind, policy);
      if (result.passed) {
        check.status = "passed";
        check.reason = result.reason;
        this.emit("sfx", "scale");
        const actor = check.kind === "tribune" ? "tribune" : check.kind === "senate" ? "senator" : "consul";
        this.emit("forum-reaction", {
          actor,
          text: check.kind === "tribune" ? "No Veto" : check.kind === "senate" ? "Approved!" : "Aye!",
          tone: "positive"
        });
        this.advanceCheckPipeline();
      } else {
        check.status = "blocked";
        check.reason = result.reason;
        this.state.phase = "blocked";
        this.state.lastOutcomeText = result.reason;
        this.emit("sfx", "veto");
        const actor = check.kind === "tribune" ? "tribune" : check.kind === "senate" ? "senator" : "scales";
        this.emit("forum-reaction", {
          actor,
          text: check.kind === "tribune" ? "VETO!" : check.kind === "senate" ? "BLOCKED!" : "NAY!",
          tone: "negative"
        });
        this.emitState();
      }
    }
    resolveBlocked(action) {
      if (this.state.screen !== "playing" || this.state.phase !== "blocked") return;
      const idx = this.state.activeCheckIndex;
      const policy = this.state.selectedPolicy;
      if (!policy || idx < 0 || idx >= this.state.checks.length) return;
      const check = this.state.checks[idx];
      if (action === "compromise") {
        this.applyEffects(policy.compromiseEffects);
        this.applyEffects({ stability: 3 });
        this.state.vetoesRespected += 1;
        this.state.score += 120;
        check.status = "passed";
        check.reason = `Amended by compromise: ${policy.compromiseNote}`;
        this.emit("sfx", "scale");
        this.emit("forum-reaction", {
          actor: "scales",
          text: "Compromise Struck!",
          tone: "positive"
        });
        this.advanceCheckPipeline();
        return;
      }
      if (action === "bypass") {
        const permanentLoss = 24;
        this.state.decreesBypassed += 1;
        this.state.meters.maxStability = clamp(this.state.meters.maxStability - permanentLoss, 0, 100);
        this.state.meters.stability = clamp(
          Math.min(this.state.meters.stability - permanentLoss, this.state.meters.maxStability),
          0,
          this.state.meters.maxStability
        );
        this.state.lives = Math.max(0, 3 - this.state.decreesBypassed);
        check.status = "bypassed";
        check.reason = "BYPASSED BY EMERGENCY DECREE! The crisis is forced through, but constitutional stability is permanently eroded.";
        this.updateRankAndAutocracy();
        this.emit("sfx", "decree");
        this.emit("forum-reaction", {
          actor: "magistrate",
          text: "EMERGENCY DECREE!",
          tone: "decree"
        });
        if (this.checkImmediateEnding()) {
          this.emitState();
          return;
        }
        this.advanceCheckPipeline();
        return;
      }
      this.state.vetoesRespected += 1;
      this.applyEffects({ stability: -4, consuls: -5 });
      this.state.phase = "resolved";
      this.state.lastOutcomeText = "You respectfully withdrew the contested bill. Constitutional checks held firm, though the crisis lingers.";
      this.emit("sfx", "stamp");
      this.emit("forum-reaction", {
        actor: "magistrate",
        text: "Bill Withdrawn",
        tone: "neutral"
      });
      this.checkImmediateEnding();
      this.emitState();
    }
    advanceCheckPipeline() {
      const nextIdx = this.state.activeCheckIndex + 1;
      if (nextIdx < this.state.checks.length) {
        this.state.activeCheckIndex = nextIdx;
        this.state.checks[nextIdx].status = "active";
        this.state.phase = "checking";
        this.checkTimer = 0.52;
        this.emitState();
        return;
      }
      const policy = this.state.selectedPolicy;
      this.applyEffects(policy.effects);
      this.state.lawsPassed += 1;
      const balanceGap = Math.abs(this.state.meters.senate - this.state.meters.plebs);
      const balanceBonus = balanceGap <= 15 ? 200 : balanceGap <= 30 ? 100 : 40;
      this.state.score += 150 + balanceBonus;
      this.updateRankAndAutocracy();
      this.state.phase = "resolved";
      this.state.lastOutcomeText = `Law Enacted: "${policy.label}" is inscribed upon the Forum tablets!`;
      const anyBypassed = this.state.checks.some((c) => c.status === "bypassed");
      this.emit("sfx", anyBypassed ? "stamp" : "cheer");
      this.emit("forum-reaction", {
        actor: "scales",
        text: anyBypassed ? "Decree Enforced" : "Law Enacted!",
        tone: anyBypassed ? "decree" : "positive"
      });
      this.checkImmediateEnding();
      this.emitState();
    }
    nextTurn() {
      if (this.state.screen !== "playing" || this.state.phase !== "resolved") return;
      if (this.checkImmediateEnding()) {
        this.emitState();
        return;
      }
      const shouldTriggerTrial = this.state.turn >= 2 && this.state.turn < this.state.maxTurns && this.state.turn - this.lastTrialTurn >= 3 && (this.state.meters.senate <= 36 || this.state.meters.plebs <= 36 || this.state.decreesBypassed >= 2);
      if (shouldTriggerTrial) {
        this.lastTrialTurn = this.state.turn;
        const trial = EMERGENCY_TRIALS[this.trialCounter % EMERGENCY_TRIALS.length];
        this.trialCounter += 1;
        this.state.currentTrial = trial;
        this.state.phase = "trial";
        this.emit("sfx", "trial");
        this.emit("forum-reaction", {
          actor: "senator",
          text: "EMERGENCY TRIAL!",
          tone: "negative"
        });
        this.emitState();
        return;
      }
      this.advanceToNextCrisis();
    }
    resolveTrial(choiceIndex) {
      if (this.state.screen !== "playing" || this.state.phase !== "trial") return;
      const trial = this.state.currentTrial;
      if (!trial || choiceIndex < 0 || choiceIndex >= trial.choices.length) return;
      const choice = trial.choices[choiceIndex];
      this.applyEffects(choice.effects);
      if (choice.isDecree) {
        const pen = choice.maxStabilityPenalty ?? 22;
        this.state.decreesBypassed += 1;
        this.state.meters.maxStability = clamp(this.state.meters.maxStability - pen, 0, 100);
        this.state.meters.stability = clamp(
          Math.min(this.state.meters.stability - pen, this.state.meters.maxStability),
          0,
          this.state.meters.maxStability
        );
        this.state.lives = Math.max(0, 3 - this.state.decreesBypassed);
        this.emit("sfx", "decree");
        this.emit("forum-reaction", {
          actor: "magistrate",
          text: "COURT DISPERSED!",
          tone: "decree"
        });
      } else {
        this.state.trialsSurvived += 1;
        this.state.score += 180;
        this.emit("sfx", "cheer");
        this.emit("forum-reaction", {
          actor: "consul",
          text: "Trial Adjourned",
          tone: "positive"
        });
      }
      this.updateRankAndAutocracy();
      this.state.currentTrial = null;
      this.state.lastOutcomeText = choice.outcomeText;
      if (this.checkImmediateEnding()) {
        this.emitState();
        return;
      }
      this.advanceToNextCrisis();
    }
    advanceToNextCrisis() {
      if (this.state.turn >= this.state.maxTurns) {
        this.finishTermEnding();
        this.emitState();
        return;
      }
      this.state.turn += 1;
      this.state.currentCrisis = CRISES[(this.state.turn - 1) % CRISES.length];
      this.state.selectedPolicy = null;
      this.state.checks = this.createFreshChecks();
      this.state.activeCheckIndex = -1;
      this.state.phase = "drafting";
      this.updateRankAndAutocracy();
      this.emit("sfx", "scroll");
      this.emitState();
    }
    applyEffects(effects) {
      const m = this.state.meters;
      if (effects.senate) m.senate = clamp(m.senate + effects.senate, 0, 100);
      if (effects.plebs) m.plebs = clamp(m.plebs + effects.plebs, 0, 100);
      if (effects.consuls) m.consuls = clamp(m.consuls + effects.consuls, 0, 100);
      if (effects.treasury) m.treasury = clamp(m.treasury + effects.treasury, 0, 100);
      if (effects.stability) {
        m.stability = clamp(m.stability + effects.stability, 0, m.maxStability);
      }
    }
    updateRankAndAutocracy() {
      const s = this.state;
      const cap = s.meters.maxStability;
      if (s.meters.stability <= 0 || cap <= 10) {
        s.autocracyLevel = 3;
        s.rank = "Dictator Perpetuo";
      } else if (cap <= 55 || s.decreesBypassed >= 2) {
        s.autocracyLevel = 2;
        s.rank = "Dictator Rei Publicae";
      } else if (cap <= 80 || s.decreesBypassed === 1) {
        s.autocracyLevel = 1;
        s.rank = "Censor Extraordinary";
      } else {
        s.autocracyLevel = 0;
        if (s.turn >= 6) s.rank = "Consul of Rome";
        else if (s.turn >= 3) s.rank = "Praetor of the Forum";
        else s.rank = "Aedile of the Forum";
      }
    }
    checkImmediateEnding() {
      const m = this.state.meters;
      if (m.stability <= 0) {
        this.setEnding({
          kind: "autocracy",
          title: "Absolute Dictator",
          subtitle: "The Republic Has Fallen to Autocracy",
          verdict: "By repeatedly bypassing Tribunes, Senators, and Assemblies through Emergency Decrees, you permanently shattered Rome\u2019s constitutional checks. You rule alone\u2014and the Republic is no more."
        });
        return true;
      }
      const collapsed = [];
      if (m.senate <= 0) collapsed.push("Senate Influence");
      if (m.plebs <= 0) collapsed.push("Plebeian Trust");
      if (m.consuls <= 0) collapsed.push("Consular Unity");
      if (m.treasury <= 0) collapsed.push("the Roman Treasury");
      if (collapsed.length > 0) {
        this.setEnding({
          kind: "impeached",
          title: "Impeached by the Forum",
          subtitle: `Collapse of ${collapsed[0]}`,
          verdict: `With ${collapsed.join(" and ")} exhausted, rival factions drove you from the Rostra. A Roman magistrate must keep every pillar of the Republic standing.`
        });
        return true;
      }
      return false;
    }
    finishTermEnding() {
      const m = this.state.meters;
      if (m.stability >= 55 && this.state.decreesBypassed <= 1) {
        this.state.score += 500 + m.stability * 4;
        this.setEnding({
          kind: "true_republican",
          title: "True Republican",
          subtitle: "Guardian of the Twelve Tables",
          verdict: "You guided Rome through eight crises while honoring Tribune vetoes, Senate deliberation, and public votes. The Scales of the Forum stand balanced and free!"
        });
      } else {
        this.state.score += 250 + m.stability * 2;
        this.setEnding({
          kind: "fragile_republic",
          title: "Fragile Republic",
          subtitle: "Term Survived Under Strain",
          verdict: "Rome weathered the crises, yet emergency decrees left lasting scars on constitutional checks. Future magistrates will face a heavier burden to keep autocracy at bay."
        });
      }
    }
    setEnding(info) {
      this.state.ending = info;
      this.state.screen = "gameover";
      this.emit("sfx", info.kind === "true_republican" ? "cheer" : "decree");
    }
    emitState() {
      this.emit("state-change", this.state);
    }
  };

  // src/ui/ForumUI.ts
  var METER_META = [
    {
      key: "senate",
      label: "Senate",
      color: "#7b2869",
      tip: "Patrician Senate Influence. Controls Treasury funding & ratifies bills. At 0, the Senate impeaches you."
    },
    {
      key: "plebs",
      label: "Plebeians",
      color: "#c25128",
      tip: "Plebeian Citizen Trust. Low trust triggers Tribune Vetoes and Assembly rejections."
    },
    {
      key: "consuls",
      label: "Consuls",
      color: "#346894",
      tip: "Dual Consular Unity. Keeps legions and executive commands working in harmony."
    },
    {
      key: "treasury",
      label: "Treasury",
      color: "#b88628",
      tip: "Roman Treasury (Denarii). Funds grain doles, armies, and public infrastructure projects."
    },
    {
      key: "stability",
      label: "Stability",
      color: "#2f6b3e",
      tip: "Republic Stability. Bypassing checks via Emergency Decrees permanently lowers the max cap toward Autocracy."
    }
  ];
  function formatEffects(effects) {
    const labels = {
      senate: "Senate",
      plebs: "Plebs",
      consuls: "Consuls",
      treasury: "Treasury",
      stability: "Stability"
    };
    return Object.keys(effects).filter((k) => effects[k] && effects[k] !== 0).map((k) => {
      const val = effects[k];
      const cls = val > 0 ? "pos" : "neg";
      const sign = val > 0 ? "+" : "";
      return `<span class="chip ${cls}">${labels[k]} ${sign}${val}</span>`;
    }).join("");
  }
  function leanLabel(lean) {
    switch (lean) {
      case "patrician":
        return "Patrician";
      case "plebeian":
        return "Plebeian";
      case "compromise":
        return "Compromise";
      case "infrastructure":
        return "Public Works";
    }
  }
  var ForumUI = class {
    root;
    sim;
    audio;
    constructor(root, sim, audio) {
      this.root = root;
      this.sim = sim;
      this.audio = audio;
      this.sim.on("state-change", (state) => this.render(state));
      this.bindKeyboard();
      this.render(this.sim.state);
    }
    bindKeyboard() {
      window.addEventListener("keydown", (e) => {
        const s = this.sim.state;
        if (e.key === "m" || e.key === "M") {
          const muted = this.audio.toggleMute();
          this.sim.setMutedFlag(muted);
          return;
        }
        if (s.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          this.audio.unlockAndStartBgm();
          this.sim.startNewGame();
          return;
        }
        if (s.screen === "playing") {
          if (e.key === "t" || e.key === "T") {
            this.sim.toggleTwelveTables();
            return;
          }
          if (s.twelveTablesOpen && e.key === "Escape") {
            this.sim.toggleTwelveTables(false);
            return;
          }
          if (s.phase === "drafting") {
            const idx = Number(e.key) - 1;
            if (idx >= 0 && idx <= 3) {
              this.sim.selectPolicy(idx);
            }
          } else if (s.phase === "resolved" && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            this.sim.nextTurn();
          }
        }
      });
    }
    render(s) {
      if (s.screen === "title") {
        this.root.innerHTML = this.renderTitleOverlay();
        this.wireTitleEvents();
        return;
      }
      const hudHtml = this.renderTopHud(s);
      const deckHtml = s.screen === "playing" ? this.renderBottomDeck(s) : "";
      const tablesModal = s.twelveTablesOpen ? this.renderTwelveTablesModal() : "";
      const endingModal = s.screen === "gameover" && s.ending ? this.renderEndingModal(s) : "";
      this.root.innerHTML = `${hudHtml}${deckHtml}${tablesModal}${endingModal}`;
      this.wireGameplayEvents(s);
    }
    renderTitleOverlay() {
      return `
      <div class="overlay-backdrop" id="title-overlay">
        <div class="overlay-card">
          <div class="roman-eyebrow">SPQR \u2022 Roman Republic Strategy</div>
          <h1 class="title-heading">Scales of the Forum</h1>
          <p class="title-subtitle">
            Stand upon the Rostra as a Roman civic magistrate. Draft laws through eight crises while balancing Patrician Senators, Plebeian Tribunes, and Dual Consuls.
          </p>
          <div class="how-to-grid">
            <div class="how-to-item">
              <strong>1. Draft Laws</strong>
              Resolve land reform, grain shortages, and war levies via compromise or public works.
            </div>
            <div class="how-to-item">
              <strong>2. Pass Checks</strong>
              Survive Tribune Vetoes, Senate Treasury approval, and Public Assembly votes.
            </div>
            <div class="how-to-item">
              <strong>3. Guard the Republic</strong>
              Emergency Decrees force laws through\u2014but permanently erode Stability toward Dictatorship.
            </div>
          </div>
          <button class="btn btn-primary start-btn" id="btn-start-game" type="button">
            Enter the Forum
          </button>
        </div>
      </div>
    `;
    }
    renderTopHud(s) {
      const metersHtml = METER_META.map((meta) => {
        const val = s.meters[meta.key];
        const critical = val <= 25 ? "critical" : "";
        const lostCap = meta.key === "stability" ? 100 - s.meters.maxStability : 0;
        const capHtml = lostCap > 0 ? `<div class="meter-cap-lost" style="width:${lostCap}%" title="Permanent Autocracy Drift"></div>` : "";
        const valLabel = meta.key === "stability" && lostCap > 0 ? `${val}/${s.meters.maxStability}` : `${val}`;
        return `
        <div class="meter-pill ${critical}" tabindex="0">
          <div class="meter-header">
            <span class="meter-label">${meta.label}</span>
            <span class="meter-val">${valLabel}</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width:${val}%;background:${meta.color};"></div>
            ${capHtml}
          </div>
          <div class="meter-tooltip">${meta.tip}</div>
        </div>
      `;
      }).join("");
      const autocratCls = s.autocracyLevel >= 2 ? "autocrat" : "";
      const muteLabel = s.muted ? "Sound: Off" : "Sound: On";
      return `
      <header class="hud-top">
        <div class="hud-identity">
          <span class="rank-badge ${autocratCls}">${s.rank}</span>
          <span class="term-counter">Crisis ${s.turn} / ${s.maxTurns}</span>
        </div>
        <div class="hud-meters">${metersHtml}</div>
        <div class="hud-actions">
          <button class="icon-btn" id="btn-tables" type="button">XII Tables</button>
          <button class="icon-btn" id="btn-mute" type="button">${muteLabel}</button>
        </div>
      </header>
    `;
    }
    renderBottomDeck(s) {
      if (s.phase === "trial" && s.currentTrial) {
        const t = s.currentTrial;
        const choicesHtml = t.choices.map(
          (c, i) => `
          <button class="policy-card" data-trial-idx="${i}" type="button">
            <div>
              <div class="policy-card-top">
                <span class="policy-tag ${c.isDecree ? "patrician" : "compromise"}">${c.tag}</span>
              </div>
              <div class="policy-name">${c.label}</div>
              <div class="policy-summary">${c.summary}</div>
            </div>
            <div class="effect-chips">
              ${formatEffects(c.effects)}
              ${c.isDecree ? '<span class="chip neg">Max Stability -22</span>' : ""}
            </div>
          </button>
        `
        ).join("");
        return `
        <section class="deck-wrapper">
          <div class="deck-header">
            <div>
              <div class="crisis-kicker">Emergency Trial \u2022 ${t.accuser}</div>
              <h2 class="crisis-title">${t.title}</h2>
            </div>
          </div>
          <p class="crisis-desc">${t.charge}</p>
          <div class="policy-grid">${choicesHtml}</div>
        </section>
      `;
      }
      const crisis = s.currentCrisis;
      if (!crisis) return "";
      if (s.phase === "drafting") {
        const cards = crisis.options.map(
          (opt, idx) => `
          <button class="policy-card" data-policy-idx="${idx}" type="button">
            <div>
              <div class="policy-card-top">
                <span class="policy-tag ${opt.lean}">${leanLabel(opt.lean)}</span>
                <span class="chip neu">#${idx + 1}</span>
              </div>
              <div class="policy-name">${opt.label}</div>
              <div class="policy-summary">${opt.summary}</div>
            </div>
            <div class="effect-chips">${formatEffects(opt.effects)}</div>
          </button>
        `
        ).join("");
        return `
        <section class="deck-wrapper">
          <div class="deck-header">
            <div>
              <div class="crisis-kicker">${crisis.category}</div>
              <h2 class="crisis-title">${crisis.title}</h2>
            </div>
            <span class="chip neu">Score: ${s.score}</span>
          </div>
          <p class="crisis-desc">${crisis.description}</p>
          <div class="policy-grid">${cards}</div>
        </section>
      `;
      }
      const checksHtml = s.checks.map(
        (c) => `
        <div class="check-node ${c.status}">
          <span>${c.title}</span>
          <span class="check-status-badge">${c.status}</span>
        </div>
      `
      ).join("");
      let actionsHtml = "";
      if (s.phase === "blocked" && s.selectedPolicy) {
        actionsHtml = `
        <button class="btn btn-compromise" id="btn-compromise" type="button" title="${s.selectedPolicy.compromiseNote}">
          Amend & Compromise
        </button>
        <button class="btn btn-decree" id="btn-bypass" type="button">
          Bypass Check (Decree -24 Max Stability)
        </button>
        <button class="btn btn-secondary" id="btn-withdraw" type="button">
          Withdraw Bill
        </button>
      `;
      } else if (s.phase === "resolved") {
        actionsHtml = `
        <button class="btn btn-primary" id="btn-next-turn" type="button">
          ${s.turn >= s.maxTurns ? "Conclude Term" : "Next Crisis"}
        </button>
      `;
      }
      const compromiseHint = s.phase === "blocked" && s.selectedPolicy ? `<br><small style="color:var(--ink-muted)">Compromise term: ${s.selectedPolicy.compromiseNote}</small>` : "";
      return `
      <section class="deck-wrapper">
        <div class="deck-header">
          <div>
            <div class="crisis-kicker">Constitutional Review \u2022 ${crisis.title}</div>
            <h2 class="crisis-title">${s.selectedPolicy?.label ?? ""}</h2>
          </div>
          <span class="chip neu">Score: ${s.score}</span>
        </div>
        <div class="checks-strip">${checksHtml}</div>
        <div class="resolution-box">
          <div class="resolution-text">${s.lastOutcomeText}${compromiseHint}</div>
          <div class="resolution-actions">${actionsHtml}</div>
        </div>
      </section>
    `;
    }
    renderTwelveTablesModal() {
      const entries = TWELVE_TABLES_GUIDE.map(
        (a) => `
      <div class="table-entry">
        <h4>${a.roman} \u2014 ${a.title}</h4>
        <p>${a.body}</p>
      </div>
    `
      ).join("");
      return `
      <div class="overlay-backdrop" id="tables-modal">
        <div class="overlay-card wide">
          <div class="roman-eyebrow">Constitutional Reference</div>
          <h2 class="crisis-title">The Twelve Tables &amp; Checks of the Republic</h2>
          <div class="tables-list">${entries}</div>
          <div style="text-align:right">
            <button class="btn btn-primary" id="btn-close-tables" type="button">Return to Forum</button>
          </div>
        </div>
      </div>
    `;
    }
    renderEndingModal(s) {
      const e = s.ending;
      return `
      <div class="overlay-backdrop" id="ending-overlay">
        <div class="overlay-card">
          <div class="roman-eyebrow">${e.subtitle}</div>
          <h2 class="title-heading">${e.title}</h2>
          <p class="title-subtitle">${e.verdict}</p>
          <div class="ending-stats">
            <div class="stat-box"><span>Final Title</span><strong>${s.rank.split(" ")[0]}</strong></div>
            <div class="stat-box"><span>Stability</span><strong>${s.meters.stability}/${s.meters.maxStability}</strong></div>
            <div class="stat-box"><span>Laws Passed</span><strong>${s.lawsPassed}</strong></div>
            <div class="stat-box"><span>Decrees Used</span><strong>${s.decreesBypassed}</strong></div>
            <div class="stat-box"><span>Score</span><strong>${s.score}</strong></div>
          </div>
          <button class="btn btn-primary start-btn" id="btn-restart-game" type="button">
            Begin New Term
          </button>
        </div>
      </div>
    `;
    }
    wireTitleEvents() {
      const startBtn = this.root.querySelector("#btn-start-game");
      startBtn?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
      });
    }
    wireGameplayEvents(s) {
      this.root.querySelector("#btn-tables")?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.toggleTwelveTables();
      });
      this.root.querySelector("#btn-close-tables")?.addEventListener("click", () => {
        this.sim.toggleTwelveTables(false);
      });
      this.root.querySelector("#btn-mute")?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        const muted = this.audio.toggleMute();
        this.sim.setMutedFlag(muted);
      });
      if (s.phase === "drafting") {
        this.root.querySelectorAll("[data-policy-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            this.audio.unlockAndStartBgm();
            const idx = Number(btn.dataset.policyIdx);
            this.sim.selectPolicy(idx);
          });
        });
      } else if (s.phase === "blocked") {
        this.root.querySelector("#btn-compromise")?.addEventListener("click", () => {
          this.sim.resolveBlocked("compromise");
        });
        this.root.querySelector("#btn-bypass")?.addEventListener("click", () => {
          this.sim.resolveBlocked("bypass");
        });
        this.root.querySelector("#btn-withdraw")?.addEventListener("click", () => {
          this.sim.resolveBlocked("withdraw");
        });
      } else if (s.phase === "resolved") {
        this.root.querySelector("#btn-next-turn")?.addEventListener("click", () => {
          this.sim.nextTurn();
        });
      } else if (s.phase === "trial") {
        this.root.querySelectorAll("[data-trial-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.trialIdx);
            this.sim.resolveTrial(idx);
          });
        });
      }
      this.root.querySelector("#btn-restart-game")?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.sim.startNewGame();
      });
    }
  };

  // src/main.ts
  function bootstrap() {
    const sim = new ForumSimulation();
    const audio = new ForumAudio();
    void audio.init();
    sim.setMutedFlag(audio.isMuted());
    sim.on("sfx", (kind) => {
      switch (kind) {
        case "click":
          audio.playClick();
          break;
        case "scroll":
          audio.playScroll();
          break;
        case "stamp":
          audio.playStamp();
          break;
        case "scale":
          audio.playScaleClink();
          break;
        case "veto":
          audio.playVetoHorn();
          break;
        case "cheer":
          audio.playCheer();
          break;
        case "decree":
          audio.playDecreeDrum();
          break;
        case "trial":
          audio.playTrialBell();
          break;
      }
    });
    const uiRoot = document.getElementById("ui-root");
    if (uiRoot) {
      new ForumUI(uiRoot, sim, audio);
    }
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#231a12",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: []
    };
    const phaserGame = new import_phaser2.default.Game(config);
    phaserGame.scene.add("ForumScene", ForumScene, true, { sim });
    phaserGame.events.once("ready", () => {
      phaserGame.canvas?.addEventListener("webglcontextlost", (ev) => {
        ev.preventDefault();
      });
    });
    const handle = {
      get state() {
        const s = sim.state;
        return {
          screen: s.screen,
          phase: s.phase,
          score: s.score,
          lives: s.lives,
          turn: s.turn,
          maxTurns: s.maxTurns,
          meters: { ...s.meters },
          rank: s.rank,
          autocracyLevel: s.autocracyLevel,
          decreesBypassed: s.decreesBypassed,
          ending: s.ending?.kind ?? null,
          player: { rank: s.rank, autocracyLevel: s.autocracyLevel }
        };
      },
      sim(seconds) {
        const stepDt = 1 / 60;
        const steps = Math.max(1, Math.round(seconds / stepDt));
        for (let i = 0; i < steps; i++) {
          sim.step(stepDt);
        }
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      startNewGame() {
        sim.startNewGame();
      },
      selectPolicy(index) {
        sim.selectPolicy(index);
      },
      resolveBlocked(action) {
        sim.resolveBlocked(action);
      },
      nextTurn() {
        sim.nextTurn();
      },
      resolveTrial(choiceIndex) {
        sim.resolveTrial(choiceIndex);
      },
      toggleTwelveTables(open) {
        sim.toggleTwelveTables(open);
      }
    };
    window.game = handle;
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXpJRjdZVy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvc2NlbmVzL0ZvcnVtU2NlbmUudHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL2F1ZGlvLnRzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5tanMiLCAiLi4vc3JjL2RhdGEvY3Jpc2VzLnRzIiwgIi4uL3NyYy9zeXN0ZW1zL3NpbXVsYXRpb24udHMiLCAiLi4vc3JjL3VpL0ZvcnVtVUkudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEZvcnVtU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Gb3J1bVNjZW5lJztcbmltcG9ydCB7IEZvcnVtQXVkaW8gfSBmcm9tICcuL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHsgRm9ydW1TaW11bGF0aW9uIH0gZnJvbSAnLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBHYW1lSGFuZGxlIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBGb3J1bVVJIH0gZnJvbSAnLi91aS9Gb3J1bVVJJztcblxuZnVuY3Rpb24gYm9vdHN0cmFwKCk6IHZvaWQge1xuICBjb25zdCBzaW0gPSBuZXcgRm9ydW1TaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IEZvcnVtQXVkaW8oKTtcbiAgdm9pZCBhdWRpby5pbml0KCk7XG5cbiAgc2ltLnNldE11dGVkRmxhZyhhdWRpby5pc011dGVkKCkpO1xuXG4gIHNpbS5vbignc2Z4JywgKGtpbmQpID0+IHtcbiAgICBzd2l0Y2ggKGtpbmQpIHtcbiAgICAgIGNhc2UgJ2NsaWNrJzpcbiAgICAgICAgYXVkaW8ucGxheUNsaWNrKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc2Nyb2xsJzpcbiAgICAgICAgYXVkaW8ucGxheVNjcm9sbCgpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3N0YW1wJzpcbiAgICAgICAgYXVkaW8ucGxheVN0YW1wKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAnc2NhbGUnOlxuICAgICAgICBhdWRpby5wbGF5U2NhbGVDbGluaygpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ3ZldG8nOlxuICAgICAgICBhdWRpby5wbGF5VmV0b0hvcm4oKTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlICdjaGVlcic6XG4gICAgICAgIGF1ZGlvLnBsYXlDaGVlcigpO1xuICAgICAgICBicmVhaztcbiAgICAgIGNhc2UgJ2RlY3JlZSc6XG4gICAgICAgIGF1ZGlvLnBsYXlEZWNyZWVEcnVtKCk7XG4gICAgICAgIGJyZWFrO1xuICAgICAgY2FzZSAndHJpYWwnOlxuICAgICAgICBhdWRpby5wbGF5VHJpYWxCZWxsKCk7XG4gICAgICAgIGJyZWFrO1xuICAgIH1cbiAgfSk7XG5cbiAgY29uc3QgdWlSb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLXJvb3QnKTtcbiAgaWYgKHVpUm9vdCkge1xuICAgIG5ldyBGb3J1bVVJKHVpUm9vdCwgc2ltLCBhdWRpbyk7XG4gIH1cblxuICBjb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1jb250YWluZXInLFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMyMzFhMTInLFxuICAgIHNjYWxlOiB7XG4gICAgICBtb2RlOiBQaGFzZXIuU2NhbGUuUkVTSVpFLFxuICAgICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgfSxcbiAgICByZW5kZXI6IHtcbiAgICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICAgIG1pcG1hcEZpbHRlcjogJ0xJTkVBUl9NSVBNQVBfTElORUFSJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbXSxcbiAgfTtcblxuICBjb25zdCBwaGFzZXJHYW1lID0gbmV3IFBoYXNlci5HYW1lKGNvbmZpZyk7XG4gIHBoYXNlckdhbWUuc2NlbmUuYWRkKCdGb3J1bVNjZW5lJywgRm9ydW1TY2VuZSwgdHJ1ZSwgeyBzaW0gfSk7XG5cbiAgLy8gSGFuZGxlIFdlYkdMIGNvbnRleHQgbG9zcyBncmFjZWZ1bGx5XG4gIHBoYXNlckdhbWUuZXZlbnRzLm9uY2UoJ3JlYWR5JywgKCkgPT4ge1xuICAgIHBoYXNlckdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGV2KSA9PiB7XG4gICAgICBldi5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIH0pO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIGluc3BlY3Rpb24gJiBwbGF5dGVzdGluZ1xuICBjb25zdCBoYW5kbGU6IEdhbWVIYW5kbGUgPSB7XG4gICAgZ2V0IHN0YXRlKCkge1xuICAgICAgY29uc3QgcyA9IHNpbS5zdGF0ZTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICAgIHBoYXNlOiBzLnBoYXNlLFxuICAgICAgICBzY29yZTogcy5zY29yZSxcbiAgICAgICAgbGl2ZXM6IHMubGl2ZXMsXG4gICAgICAgIHR1cm46IHMudHVybixcbiAgICAgICAgbWF4VHVybnM6IHMubWF4VHVybnMsXG4gICAgICAgIG1ldGVyczogeyAuLi5zLm1ldGVycyB9LFxuICAgICAgICByYW5rOiBzLnJhbmssXG4gICAgICAgIGF1dG9jcmFjeUxldmVsOiBzLmF1dG9jcmFjeUxldmVsLFxuICAgICAgICBkZWNyZWVzQnlwYXNzZWQ6IHMuZGVjcmVlc0J5cGFzc2VkLFxuICAgICAgICBlbmRpbmc6IHMuZW5kaW5nPy5raW5kID8/IG51bGwsXG4gICAgICAgIHBsYXllcjogeyByYW5rOiBzLnJhbmssIGF1dG9jcmFjeUxldmVsOiBzLmF1dG9jcmFjeUxldmVsIH0sXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgY29uc3Qgc3RlcER0ID0gMSAvIDYwO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyBzdGVwRHQpKTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChzdGVwRHQpO1xuICAgICAgfVxuICAgIH0sXG4gICAgcGF1c2UoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKHRydWUpO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSxcbiAgICBzdGFydE5ld0dhbWUoKSB7XG4gICAgICBzaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSxcbiAgICBzZWxlY3RQb2xpY3koaW5kZXg6IG51bWJlcikge1xuICAgICAgc2ltLnNlbGVjdFBvbGljeShpbmRleCk7XG4gICAgfSxcbiAgICByZXNvbHZlQmxvY2tlZChhY3Rpb24pIHtcbiAgICAgIHNpbS5yZXNvbHZlQmxvY2tlZChhY3Rpb24pO1xuICAgIH0sXG4gICAgbmV4dFR1cm4oKSB7XG4gICAgICBzaW0ubmV4dFR1cm4oKTtcbiAgICB9LFxuICAgIHJlc29sdmVUcmlhbChjaG9pY2VJbmRleDogbnVtYmVyKSB7XG4gICAgICBzaW0ucmVzb2x2ZVRyaWFsKGNob2ljZUluZGV4KTtcbiAgICB9LFxuICAgIHRvZ2dsZVR3ZWx2ZVRhYmxlcyhvcGVuPzogYm9vbGVhbikge1xuICAgICAgc2ltLnRvZ2dsZVR3ZWx2ZVRhYmxlcyhvcGVuKTtcbiAgICB9LFxuICB9O1xuXG4gIHdpbmRvdy5nYW1lID0gaGFuZGxlO1xufVxuXG5pZiAoZG9jdW1lbnQucmVhZHlTdGF0ZSA9PT0gJ2xvYWRpbmcnKSB7XG4gIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ0RPTUNvbnRlbnRMb2FkZWQnLCBib290c3RyYXApO1xufSBlbHNlIHtcbiAgYm9vdHN0cmFwKCk7XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHR5cGUgeyBGb3J1bVNpbXVsYXRpb24gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBGb3J1bVJlYWN0aW9uLCBTaW11bGF0aW9uU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBGb3J1bVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBGb3J1bVNpbXVsYXRpb247XG4gIHByaXZhdGUgYmchOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc2t5VGludCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgZGljdGF0b3JBdXJhITogUGhhc2VyLkdhbWVPYmplY3RzLkFyYztcblxuICBwcml2YXRlIG1hZ2lzdHJhdGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgc2VuYXRvciE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB0cmlidW5lITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGNvbnN1bExlZnQhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY29uc3VsUmlnaHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG5cbiAgcHJpdmF0ZSBzaGFkb3dzOiBQaGFzZXIuR2FtZU9iamVjdHMuRWxsaXBzZVtdID0gW107XG4gIHByaXZhdGUgZHVzdE1vdGVzOiBBcnJheTx7IGc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7IHZ4OiBudW1iZXI7IHZ5OiBudW1iZXI7IGJhc2VBbHBoYTogbnVtYmVyIH0+ID0gW107XG5cbiAgLy8gTGl2ZSBhbmltYXRlZCBCcm9uemUgU2NhbGVzIG9mIHRoZSBGb3J1bVxuICBwcml2YXRlIHNjYWxlc0NvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgc2NhbGVzQmVhbSE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBsZWZ0UGFuQ29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSByaWdodFBhbkNvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYmFsYW5jZUdsb3chOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBwcml2YXRlIGN1cnJlbnRUaWx0ID0gMDtcbiAgcHJpdmF0ZSB0YXJnZXRUaWx0ID0gMDtcblxuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuICBwcml2YXRlIGlzRGljdGF0b3JTcHJpdGUgPSBmYWxzZTtcblxuICBwcml2YXRlIG9uU3RhdGVCb3VuZCE6IChzOiBTaW11bGF0aW9uU3RhdGUpID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZWFjdGlvbkJvdW5kITogKHI6IEZvcnVtUmVhY3Rpb24pID0+IHZvaWQ7XG4gIHByaXZhdGUgb25SZXNpemVCb3VuZCE6IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcignRm9ydW1TY2VuZScpO1xuICB9XG5cbiAgaW5pdChkYXRhOiB7IHNpbTogRm9ydW1TaW11bGF0aW9uIH0pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IGRhdGEuc2ltO1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG4gICAgdGhpcy5jdXJyZW50VGlsdCA9IDA7XG4gICAgdGhpcy50YXJnZXRUaWx0ID0gMDtcbiAgICB0aGlzLmlzRGljdGF0b3JTcHJpdGUgPSBmYWxzZTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdyb21hbl9mb3J1bScsICdhc3NldHMvYmFja2dyb3VuZHMvcm9tYW5fZm9ydW0ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYWdpc3RyYXRlJywgJ2Fzc2V0cy9zcHJpdGVzL21hZ2lzdHJhdGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdtYWdpc3RyYXRlX2RpY3RhdG9yJywgJ2Fzc2V0cy9zcHJpdGVzL21hZ2lzdHJhdGVfZGljdGF0b3IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzZW5hdG9yJywgJ2Fzc2V0cy9zcHJpdGVzL3NlbmF0b3IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0cmlidW5lJywgJ2Fzc2V0cy9zcHJpdGVzL3RyaWJ1bmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb25zdWwnLCAnYXNzZXRzL3Nwcml0ZXMvY29uc3VsLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2NhbGVzX2VtYmxlbScsICdhc3NldHMvc3ByaXRlcy9zY2FsZXNfZW1ibGVtLnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuYmcgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAncm9tYW5fZm9ydW0nKS5zZXRPcmlnaW4oMC41LCAwLjUpLnNldERlcHRoKDApO1xuXG4gICAgLy8gU3VidGxlIGF0bW9zcGhlcmljIHN1bmxpZ2h0IC8gc3Rvcm0tZHVzayBvdmVybGF5IGFzIEF1dG9jcmFjeSBEcmlmdCByaXNlc1xuICAgIHRoaXMuc2t5VGludCA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDEyODAsIDcyMCwgMHg2YjE0MjAsIDApXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDEpO1xuXG4gICAgLy8gR3JvdW5kIHNoYWRvd3NcbiAgICB0aGlzLnNoYWRvd3MgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDU7IGkrKykge1xuICAgICAgdGhpcy5zaGFkb3dzLnB1c2godGhpcy5hZGQuZWxsaXBzZSgwLCAwLCA5MCwgMjIsIDB4MWUxNDBjLCAwLjM0KS5zZXREZXB0aCgzKSk7XG4gICAgfVxuXG4gICAgLy8gRGljdGF0b3IgYXVyYSBiZWhpbmQgdGhlIE1hZ2lzdHJhdGVcbiAgICB0aGlzLmRpY3RhdG9yQXVyYSA9IHRoaXMuYWRkXG4gICAgICAuY2lyY2xlKDAsIDAsIDg4LCAweDhlMWUyMywgMClcbiAgICAgIC5zZXREZXB0aCg0KTtcblxuICAgIC8vIER1YWwgQ29uc3VscyBmbGFua2luZyB0aGUgdXBwZXIgUm9zdHJhXG4gICAgdGhpcy5jb25zdWxMZWZ0ID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ2NvbnN1bCcpLnNldE9yaWdpbigwLjUsIDAuOTYpLnNldERlcHRoKDUpO1xuICAgIHRoaXMuY29uc3VsUmlnaHQgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdjb25zdWwnKVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuOTYpXG4gICAgICAuc2V0RmxpcFgodHJ1ZSlcbiAgICAgIC5zZXREZXB0aCg1KTtcblxuICAgIC8vIFBhdHJpY2lhbiBTZW5hdG9yIChsZWZ0KSAmIFBsZWJlaWFuIFRyaWJ1bmUgKHJpZ2h0KVxuICAgIHRoaXMuc2VuYXRvciA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdzZW5hdG9yJykuc2V0T3JpZ2luKDAuNSwgMC45Nikuc2V0RGVwdGgoNik7XG4gICAgdGhpcy50cmlidW5lID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwgJ3RyaWJ1bmUnKS5zZXRPcmlnaW4oMC41LCAwLjk2KS5zZXREZXB0aCg2KTtcblxuICAgIC8vIE1hZ2lzdHJhdGUgc3RhbmRpbmcgcHJvbWluZW50bHkgb24gdGhlIFJvc3RyYVxuICAgIHRoaXMubWFnaXN0cmF0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdtYWdpc3RyYXRlJykuc2V0T3JpZ2luKDAuNSwgMC45Nikuc2V0RGVwdGgoOCk7XG5cbiAgICAvLyBCdWlsZCBsaXZlIGFuaW1hdGVkIFNjYWxlcyBvZiB0aGUgRm9ydW1cbiAgICB0aGlzLmNyZWF0ZUFuaW1hdGVkU2NhbGVzKCk7XG5cbiAgICAvLyBGbG9hdGluZyBzdW5saXQgTWVkaXRlcnJhbmVhbiBkdXN0IG1vdGVzXG4gICAgdGhpcy5kdXN0TW90ZXMgPSBbXTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDIyOyBpKyspIHtcbiAgICAgIGNvbnN0IG1vdGUgPSB0aGlzLmFkZFxuICAgICAgICAuY2lyY2xlKFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oMCwgdGhpcy5zY2FsZS53aWR0aCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguQmV0d2VlbigwLCB0aGlzLnNjYWxlLmhlaWdodCksXG4gICAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDEuNSwgMy4yKSxcbiAgICAgICAgICAweGZmZTZhOCxcbiAgICAgICAgICBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4xNSwgMC40NSlcbiAgICAgICAgKVxuICAgICAgICAuc2V0RGVwdGgoOSk7XG4gICAgICB0aGlzLmR1c3RNb3Rlcy5wdXNoKHtcbiAgICAgICAgZzogbW90ZSxcbiAgICAgICAgdng6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2Vlbig1LCAxNiksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTYsIDQpLFxuICAgICAgICBiYXNlQWxwaGE6IG1vdGUuYWxwaGEsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmxheW91dFNjZW5lKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcblxuICAgIC8vIFN1YnNjcmliZSB0byBzaW11bGF0aW9uIGFuZCByZXNpemUgZXZlbnRzXG4gICAgdGhpcy5vblN0YXRlQm91bmQgPSAocykgPT4gdGhpcy5zeW5jRnJvbVN0YXRlKHMpO1xuICAgIHRoaXMub25SZWFjdGlvbkJvdW5kID0gKHIpID0+IHRoaXMucGxheVJlYWN0aW9uKHIpO1xuICAgIHRoaXMub25SZXNpemVCb3VuZCA9IChzaXplKSA9PiB0aGlzLmxheW91dFNjZW5lKHNpemUud2lkdGgsIHNpemUuaGVpZ2h0KTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZS1jaGFuZ2UnLCB0aGlzLm9uU3RhdGVCb3VuZCk7XG4gICAgdGhpcy5zaW0ub24oJ2ZvcnVtLXJlYWN0aW9uJywgdGhpcy5vblJlYWN0aW9uQm91bmQpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLm9mZignc3RhdGUtY2hhbmdlJywgdGhpcy5vblN0YXRlQm91bmQpO1xuICAgICAgdGhpcy5zaW0ub2ZmKCdmb3J1bS1yZWFjdGlvbicsIHRoaXMub25SZWFjdGlvbkJvdW5kKTtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jRnJvbVN0YXRlKHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlQW5pbWF0ZWRTY2FsZXMoKTogdm9pZCB7XG4gICAgdGhpcy5zY2FsZXNDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNyk7XG5cbiAgICB0aGlzLmJhbGFuY2VHbG93ID0gdGhpcy5hZGQuY2lyY2xlKDAsIC00MCwgNjIsIDB4ZjJjOTZiLCAwLjE2KTtcbiAgICB0aGlzLnNjYWxlc0NvbnRhaW5lci5hZGQodGhpcy5iYWxhbmNlR2xvdyk7XG5cbiAgICAvLyBDZW50cmFsIG1hcmJsZSBwaWxsYXIgKyBicm9uemUgZmluaWFsXG4gICAgY29uc3QgcGlsbGFyID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBwaWxsYXIuZmlsbFN0eWxlKDB4ZWRlMWNhLCAxKTtcbiAgICBwaWxsYXIubGluZVN0eWxlKDIsIDB4NWM0NDI3LCAxKTtcbiAgICBwaWxsYXIuZmlsbFJvdW5kZWRSZWN0KC0yNCwgMTgsIDQ4LCAyMiwgNCk7XG4gICAgcGlsbGFyLnN0cm9rZVJvdW5kZWRSZWN0KC0yNCwgMTgsIDQ4LCAyMiwgNCk7XG4gICAgcGlsbGFyLmZpbGxTdHlsZSgweGI1ODYzZCwgMSk7XG4gICAgcGlsbGFyLmZpbGxSZWN0KC01LCAtNTIsIDEwLCA3Mik7XG4gICAgcGlsbGFyLnN0cm9rZVJlY3QoLTUsIC01MiwgMTAsIDcyKTtcbiAgICBwaWxsYXIuZmlsbFN0eWxlKDB4ZGNiMDU2LCAxKTtcbiAgICBwaWxsYXIuZmlsbENpcmNsZSgwLCAtNTYsIDkpO1xuICAgIHBpbGxhci5zdHJva2VDaXJjbGUoMCwgLTU2LCA5KTtcbiAgICB0aGlzLnNjYWxlc0NvbnRhaW5lci5hZGQocGlsbGFyKTtcblxuICAgIC8vIFRpbHRpbmcgYnJvbnplIGJlYW1cbiAgICB0aGlzLnNjYWxlc0JlYW0gPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIHRoaXMuc2NhbGVzQmVhbS5zZXRQb3NpdGlvbigwLCAtNDgpO1xuICAgIHRoaXMuc2NhbGVzQmVhbS5maWxsU3R5bGUoMHhjOTk2NDIsIDEpO1xuICAgIHRoaXMuc2NhbGVzQmVhbS5saW5lU3R5bGUoMiwgMHg0ZDM1MTgsIDEpO1xuICAgIHRoaXMuc2NhbGVzQmVhbS5maWxsUm91bmRlZFJlY3QoLTc2LCAtNCwgMTUyLCA4LCA0KTtcbiAgICB0aGlzLnNjYWxlc0JlYW0uc3Ryb2tlUm91bmRlZFJlY3QoLTc2LCAtNCwgMTUyLCA4LCA0KTtcbiAgICB0aGlzLnNjYWxlc0JlYW0uZmlsbFN0eWxlKDB4ZjBjOTZiLCAxKTtcbiAgICB0aGlzLnNjYWxlc0JlYW0uZmlsbENpcmNsZSgtNzIsIDAsIDUpO1xuICAgIHRoaXMuc2NhbGVzQmVhbS5maWxsQ2lyY2xlKDcyLCAwLCA1KTtcbiAgICB0aGlzLnNjYWxlc0NvbnRhaW5lci5hZGQodGhpcy5zY2FsZXNCZWFtKTtcblxuICAgIC8vIExlZnQgUGFuIChTZW5hdGUpXG4gICAgdGhpcy5sZWZ0UGFuQ29udGFpbmVyID0gdGhpcy5jcmVhdGVTY2FsZVBhbignU0VOQVRFJywgMHg3YjI4NjkpO1xuICAgIC8vIFJpZ2h0IFBhbiAoUGxlYnMpXG4gICAgdGhpcy5yaWdodFBhbkNvbnRhaW5lciA9IHRoaXMuY3JlYXRlU2NhbGVQYW4oJ1BMRUJTJywgMHhiNjQ5MjYpO1xuICAgIHRoaXMuc2NhbGVzQ29udGFpbmVyLmFkZChbdGhpcy5sZWZ0UGFuQ29udGFpbmVyLCB0aGlzLnJpZ2h0UGFuQ29udGFpbmVyXSk7XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVNjYWxlUGFuKGxhYmVsOiBzdHJpbmcsIGFjY2VudENvbG9yOiBudW1iZXIpOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHtcbiAgICBjb25zdCBjID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIGNvbnN0IGcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGcubGluZVN0eWxlKDIsIDB4N2E1NzI2LCAxKTtcbiAgICBnLmxpbmVCZXR3ZWVuKDAsIDAsIC0yMiwgMzQpO1xuICAgIGcubGluZUJldHdlZW4oMCwgMCwgMjIsIDM0KTtcbiAgICBnLmZpbGxTdHlsZSgweGM4OTU0MywgMSk7XG4gICAgZy5saW5lU3R5bGUoMiwgMHg0ZDM1MTgsIDEpO1xuICAgIGcuZmlsbEVsbGlwc2UoMCwgMzYsIDUyLCAxNCk7XG4gICAgZy5zdHJva2VFbGxpcHNlKDAsIDM2LCA1MiwgMTQpO1xuICAgIGcuZmlsbFN0eWxlKGFjY2VudENvbG9yLCAwLjkyKTtcbiAgICBnLmZpbGxDaXJjbGUoMCwgMzMsIDgpO1xuICAgIGMuYWRkKGcpO1xuXG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDUwLCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjhlOCcsXG4gICAgICAgIHN0cm9rZTogJyMyYTFkMTInLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDMsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSk7XG4gICAgYy5hZGQodHh0KTtcbiAgICByZXR1cm4gYztcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0U2NlbmUodzogbnVtYmVyLCBoOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IHcgKiAwLjU7XG4gICAgLy8gU2hpZnQgZm9jYWwgc3RhZ2Ugc2xpZ2h0bHkgdXB3YXJkIHNvIHRoZSBib3R0b20gTGF3IERyYWZ0aW5nIERlY2sgbmV2ZXIgb2JzY3VyZXMgdGhlIGNoYXJhY3RlcnNcbiAgICBjb25zdCBzdGFnZVkgPSBoICogMC41NjtcblxuICAgIC8vIENvdmVyIHNjYWxpbmcgZm9yIFJvbWFuIEZvcnVtIGJhY2tkcm9wIHdpdGggc2xpZ2h0IG92ZXJzY2FuIHNvIG5vIGVkZ2UgZ2FwcyBldmVyIGFwcGVhclxuICAgIGNvbnN0IGJnU2NhbGUgPSBNYXRoLm1heCh3IC8gMjA0OCwgaCAvIDEwMjQpICogMS4wNDtcbiAgICB0aGlzLmJnLnNldFBvc2l0aW9uKGN4LCBoICogMC41KS5zZXRTY2FsZShiZ1NjYWxlKTtcbiAgICB0aGlzLnNreVRpbnQuc2V0UG9zaXRpb24oY3gsIGggKiAwLjUpLnNldFNpemUodywgaCk7XG5cbiAgICAvLyBDaGFyYWN0ZXIgc2NhbGUgcmVsYXRpdmUgdG8gdmlld3BvcnQgaGVpZ2h0XG4gICAgY29uc3QgY2hhclNjYWxlID0gUGhhc2VyLk1hdGguQ2xhbXAoaCAvIDEyMDAsIDAuMzQsIDAuNzIpO1xuICAgIGNvbnN0IHNwcmVhZCA9IE1hdGgubWluKHcgKiAwLjM0LCAzODApO1xuXG4gICAgLy8gTWFnaXN0cmF0ZSBjZW50ZXItZnJvbnQgb24gdGhlIFJvc3RyYVxuICAgIHRoaXMubWFnaXN0cmF0ZS5zZXRQb3NpdGlvbihjeCwgc3RhZ2VZICsgMjYgKiBjaGFyU2NhbGUpLnNldFNjYWxlKGNoYXJTY2FsZSAqIDEuMDQpO1xuXG4gICAgLy8gRHVhbCBDb25zdWxzIGZsYW5raW5nIHNsaWdodGx5IGJlaGluZFxuICAgIHRoaXMuY29uc3VsTGVmdFxuICAgICAgLnNldFBvc2l0aW9uKGN4IC0gc3ByZWFkICogMC41Miwgc3RhZ2VZICsgMiAqIGNoYXJTY2FsZSlcbiAgICAgIC5zZXRTY2FsZShjaGFyU2NhbGUgKiAwLjkyKTtcbiAgICB0aGlzLmNvbnN1bFJpZ2h0XG4gICAgICAuc2V0UG9zaXRpb24oY3ggKyBzcHJlYWQgKiAwLjUyLCBzdGFnZVkgKyAyICogY2hhclNjYWxlKVxuICAgICAgLnNldFNjYWxlKGNoYXJTY2FsZSAqIDAuOTIpO1xuXG4gICAgLy8gUGF0cmljaWFuIFNlbmF0b3Igb24gbGVmdCwgUGxlYmVpYW4gVHJpYnVuZSBvbiByaWdodFxuICAgIHRoaXMuc2VuYXRvci5zZXRQb3NpdGlvbihjeCAtIHNwcmVhZCAqIDAuOTgsIHN0YWdlWSArIDIwICogY2hhclNjYWxlKS5zZXRTY2FsZShjaGFyU2NhbGUpO1xuICAgIHRoaXMudHJpYnVuZS5zZXRQb3NpdGlvbihjeCArIHNwcmVhZCAqIDAuOTgsIHN0YWdlWSArIDIwICogY2hhclNjYWxlKS5zZXRTY2FsZShjaGFyU2NhbGUpO1xuXG4gICAgLy8gUG9zaXRpb24gc2hhZG93cyBiZW5lYXRoIGVhY2ggY2hhcmFjdGVyXG4gICAgY29uc3QgY2hhcnMgPSBbdGhpcy5tYWdpc3RyYXRlLCB0aGlzLmNvbnN1bExlZnQsIHRoaXMuY29uc3VsUmlnaHQsIHRoaXMuc2VuYXRvciwgdGhpcy50cmlidW5lXTtcbiAgICBjaGFycy5mb3JFYWNoKChjaCwgaWR4KSA9PiB7XG4gICAgICB0aGlzLnNoYWRvd3NbaWR4XVxuICAgICAgICAuc2V0UG9zaXRpb24oY2gueCwgY2gueSAtIDQpXG4gICAgICAgIC5zZXREaXNwbGF5U2l6ZSg5NiAqIGNoLnNjYWxlWCwgMjIgKiBjaC5zY2FsZVkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5kaWN0YXRvckF1cmEuc2V0UG9zaXRpb24odGhpcy5tYWdpc3RyYXRlLngsIHRoaXMubWFnaXN0cmF0ZS55IC0gMTIwICogY2hhclNjYWxlKTtcbiAgICB0aGlzLmRpY3RhdG9yQXVyYS5zZXRTY2FsZShjaGFyU2NhbGUgKiAxLjE1KTtcblxuICAgIC8vIExpdmUgQnJvbnplIFNjYWxlcyBjZW50ZXJlZCBjbGVhbmx5IGFib3ZlIHRoZSBNYWdpc3RyYXRlIGFuZCBSb3N0cmFcbiAgICBjb25zdCBzY2FsZXNTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKGggLyA4NjAsIDAuNTIsIDAuODQpO1xuICAgIHRoaXMuc2NhbGVzQ29udGFpbmVyLnNldFBvc2l0aW9uKGN4LCBNYXRoLm1heCg5NiwgaCAqIDAuMjApKS5zZXRTY2FsZShzY2FsZXNTY2FsZSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNGcm9tU3RhdGUoczogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgLy8gVGlsdCBzY2FsZXMgYmFzZWQgb24gU2VuYXRlIEluZmx1ZW5jZSAobGVmdCkgdnMgUGxlYmVpYW4gVHJ1c3QgKHJpZ2h0KVxuICAgIGNvbnN0IGRpZmYgPSBzLm1ldGVycy5wbGVicyAtIHMubWV0ZXJzLnNlbmF0ZTsgLy8gcG9zaXRpdmUgLT4gcmlnaHQgcGFuIGhlYXZpZXJcbiAgICB0aGlzLnRhcmdldFRpbHQgPSBQaGFzZXIuTWF0aC5DbGFtcChkaWZmICogMC4wMDg1LCAtMC4zNCwgMC4zNCk7XG5cbiAgICAvLyBTaGlmdCBhdG1vc3BoZXJlIHRvd2FyZCBzdG9ybXkgY3JpbXNvbiBkdXNrIGFzIG1heFN0YWJpbGl0eSBlcm9kZXNcbiAgICBjb25zdCBlcm9zaW9uID0gKDEwMCAtIHMubWV0ZXJzLm1heFN0YWJpbGl0eSkgLyAxMDA7XG4gICAgdGhpcy5za3lUaW50LnNldEFscGhhKGVyb3Npb24gKiAwLjM0KTtcblxuICAgIC8vIFRyYW5zZm9ybSBNYWdpc3RyYXRlIGludG8gRGljdGF0b3Igc3ByaXRlIHdoZW4gQXV0b2NyYWN5IExldmVsID49IDJcbiAgICBjb25zdCB3YW50RGljdGF0b3IgPSBzLmF1dG9jcmFjeUxldmVsID49IDI7XG4gICAgaWYgKHdhbnREaWN0YXRvciAhPT0gdGhpcy5pc0RpY3RhdG9yU3ByaXRlKSB7XG4gICAgICB0aGlzLmlzRGljdGF0b3JTcHJpdGUgPSB3YW50RGljdGF0b3I7XG4gICAgICB0aGlzLm1hZ2lzdHJhdGUuc2V0VGV4dHVyZSh3YW50RGljdGF0b3IgPyAnbWFnaXN0cmF0ZV9kaWN0YXRvcicgOiAnbWFnaXN0cmF0ZScpO1xuICAgICAgaWYgKHdhbnREaWN0YXRvcikge1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyNjAsIDAuMDA2KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmRpY3RhdG9yQXVyYS5zZXRBbHBoYShzLmF1dG9jcmFjeUxldmVsID49IDIgPyAwLjMyIDogcy5hdXRvY3JhY3lMZXZlbCA9PT0gMSA/IDAuMTQgOiAwKTtcblxuICAgIC8vIEdsb3cgZ3JlZW4vZ29sZCB3aGVuIGJhbGFuY2VkLCByZWQgd2hlbiBjcml0aWNhbGx5IHRpbHRlZFxuICAgIGNvbnN0IGJhbGFuY2VkID0gTWF0aC5hYnMoZGlmZikgPD0gMTUgJiYgcy5tZXRlcnMuc3RhYmlsaXR5ID49IDUwO1xuICAgIHRoaXMuYmFsYW5jZUdsb3cuc2V0RmlsbFN0eWxlKFxuICAgICAgcy5hdXRvY3JhY3lMZXZlbCA+PSAyID8gMHg5ZTFiMjQgOiBiYWxhbmNlZCA/IDB4ZjJjOTZiIDogMHhkOThhM2MsXG4gICAgICBiYWxhbmNlZCA/IDAuMjYgOiAwLjE0XG4gICAgKTtcbiAgfVxuXG4gIHByaXZhdGUgcGxheVJlYWN0aW9uKHJlYWN0aW9uOiBGb3J1bVJlYWN0aW9uKTogdm9pZCB7XG4gICAgbGV0IHRhcmdldFggPSB0aGlzLnNjYWxlLndpZHRoICogMC41O1xuICAgIGxldCB0YXJnZXRZID0gdGhpcy5zY2FsZS5oZWlnaHQgKiAwLjM2O1xuICAgIGxldCBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IG51bGwgPSBudWxsO1xuXG4gICAgaWYgKHJlYWN0aW9uLmFjdG9yID09PSAnbWFnaXN0cmF0ZScpIHNwcml0ZSA9IHRoaXMubWFnaXN0cmF0ZTtcbiAgICBlbHNlIGlmIChyZWFjdGlvbi5hY3RvciA9PT0gJ3NlbmF0b3InKSBzcHJpdGUgPSB0aGlzLnNlbmF0b3I7XG4gICAgZWxzZSBpZiAocmVhY3Rpb24uYWN0b3IgPT09ICd0cmlidW5lJykgc3ByaXRlID0gdGhpcy50cmlidW5lO1xuICAgIGVsc2UgaWYgKHJlYWN0aW9uLmFjdG9yID09PSAnY29uc3VsJykgc3ByaXRlID0gdGhpcy5jb25zdWxMZWZ0O1xuXG4gICAgaWYgKHNwcml0ZSkge1xuICAgICAgdGFyZ2V0WCA9IHNwcml0ZS54O1xuICAgICAgdGFyZ2V0WSA9IHNwcml0ZS55IC0gc3ByaXRlLmRpc3BsYXlIZWlnaHQgKiAwLjg1O1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogc3ByaXRlLFxuICAgICAgICB5OiBzcHJpdGUueSAtIDEyLFxuICAgICAgICBkdXJhdGlvbjogMTQwLFxuICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICBlYXNlOiAnUXVhZC5lYXNlT3V0JyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAocmVhY3Rpb24uYWN0b3IgPT09ICdzY2FsZXMnKSB7XG4gICAgICB0YXJnZXRYID0gdGhpcy5zY2FsZXNDb250YWluZXIueDtcbiAgICAgIHRhcmdldFkgPSB0aGlzLnNjYWxlc0NvbnRhaW5lci55IC0gNDY7XG4gICAgfVxuXG4gICAgaWYgKHJlYWN0aW9uLnRvbmUgPT09ICdkZWNyZWUnKSB7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgyODAsIDAuMDA3KTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLmZsYXNoKDI2MCwgMTQyLCAzMCwgMzUsIGZhbHNlKTtcbiAgICB9XG5cbiAgICBjb25zdCBiZ0hleCA9XG4gICAgICByZWFjdGlvbi50b25lID09PSAncG9zaXRpdmUnXG4gICAgICAgID8gJyMyODVlMzYnXG4gICAgICAgIDogcmVhY3Rpb24udG9uZSA9PT0gJ25lZ2F0aXZlJ1xuICAgICAgICAgID8gJyM5ZTFlMjMnXG4gICAgICAgICAgOiByZWFjdGlvbi50b25lID09PSAnZGVjcmVlJ1xuICAgICAgICAgICAgPyAnIzU5MWM0ZSdcbiAgICAgICAgICAgIDogJyMzZDJmMjInO1xuXG4gICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodGFyZ2V0WCwgdGFyZ2V0WSwgYCAke3JlYWN0aW9uLnRleHR9IGAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZWInLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6IGJnSGV4LFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDQgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDIwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBiYWRnZSxcbiAgICAgIHk6IHRhcmdldFkgLSAzNCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDEzNTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBiYWRnZS5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oZGVsdGEgLyAxMDAwLCAwLjEpO1xuICAgIHRoaXMuZWxhcHNlZCArPSBkdDtcbiAgICB0aGlzLnNpbS5zdGVwKGR0KTtcblxuICAgIC8vIFNtb290aGx5IGFuaW1hdGUgU2NhbGVzIG9mIHRoZSBGb3J1bSB0aWx0ICsgZ2VudGxlIHN3YXlcbiAgICBjb25zdCBzd2F5ID0gTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMS45KSAqIDAuMDI1O1xuICAgIHRoaXMuY3VycmVudFRpbHQgPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5jdXJyZW50VGlsdCwgdGhpcy50YXJnZXRUaWx0ICsgc3dheSwgTWF0aC5taW4oMSwgZHQgKiA1KSk7XG4gICAgdGhpcy5zY2FsZXNCZWFtLnNldFJvdGF0aW9uKHRoaXMuY3VycmVudFRpbHQpO1xuXG4gICAgY29uc3QgYXJtTGVuID0gNzI7XG4gICAgY29uc3QgbHggPSAtTWF0aC5jb3ModGhpcy5jdXJyZW50VGlsdCkgKiBhcm1MZW47XG4gICAgY29uc3QgbHkgPSAtNDggLSBNYXRoLnNpbih0aGlzLmN1cnJlbnRUaWx0KSAqIGFybUxlbjtcbiAgICBjb25zdCByeCA9IE1hdGguY29zKHRoaXMuY3VycmVudFRpbHQpICogYXJtTGVuO1xuICAgIGNvbnN0IHJ5ID0gLTQ4ICsgTWF0aC5zaW4odGhpcy5jdXJyZW50VGlsdCkgKiBhcm1MZW47XG5cbiAgICB0aGlzLmxlZnRQYW5Db250YWluZXIuc2V0UG9zaXRpb24obHgsIGx5KTtcbiAgICB0aGlzLnJpZ2h0UGFuQ29udGFpbmVyLnNldFBvc2l0aW9uKHJ4LCByeSk7XG5cbiAgICAvLyBTdWJ0bGUgaWRsZSBicmVhdGhpbmcgZm9yIGNoYXJhY3RlcnNcbiAgICBjb25zdCBicmVhdGggPSBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyLjIpICogMC4wMDg7XG4gICAgdGhpcy5tYWdpc3RyYXRlLnNjYWxlWSA9IE1hdGguYWJzKHRoaXMubWFnaXN0cmF0ZS5zY2FsZVgpICogKDEgKyBicmVhdGgpO1xuICAgIHRoaXMuc2VuYXRvci5zY2FsZVkgPSBNYXRoLmFicyh0aGlzLnNlbmF0b3Iuc2NhbGVYKSAqICgxIC0gYnJlYXRoICogMC43KTtcbiAgICB0aGlzLnRyaWJ1bmUuc2NhbGVZID0gTWF0aC5hYnModGhpcy50cmlidW5lLnNjYWxlWCkgKiAoMSArIGJyZWF0aCAqIDAuOCk7XG5cbiAgICAvLyBEcmlmdCB3YXJtIHN1bmxpdCBkdXN0IG1vdGVzXG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIGZvciAoY29uc3QgbSBvZiB0aGlzLmR1c3RNb3Rlcykge1xuICAgICAgbS5nLnggKz0gbS52eCAqIGR0O1xuICAgICAgbS5nLnkgKz0gbS52eSAqIGR0O1xuICAgICAgbS5nLmFscGhhID0gbS5iYXNlQWxwaGEgKiAoMC42NSArIDAuMzUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAyICsgbS5nLnggKiAwLjAyKSk7XG4gICAgICBpZiAobS5nLnggPiB3ICsgMTApIG0uZy54ID0gLTEwO1xuICAgICAgaWYgKG0uZy55IDwgLTEwKSBtLmcueSA9IGggKyAxMDtcbiAgICAgIGlmIChtLmcueSA+IGggKyAxMCkgbS5nLnkgPSAtMTA7XG4gICAgfVxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgRm9ydW1BdWRpbyB7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWdyOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgYmdtTG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMubWdyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM4LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzY2FsZXNfb2ZfZm9ydW1fbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA0MCxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMuYmdtTG9hZGVkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IHRoaXMubWdyLmxvYWQoeyBiZ206ICdhc3NldHMvYXVkaW8vZm9ydW1fYmdtLm1wMycgfSk7XG4gICAgICB0aGlzLmJnbUxvYWRlZCA9IHJlcy5sb2FkZWQuaW5jbHVkZXMoJ2JnbScpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgdGhpcy5iZ21Mb2FkZWQgPSBmYWxzZTtcbiAgICB9XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1nci51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHZvaWQgdGhpcy5pbml0KCkudGhlbigoKSA9PiB7XG4gICAgICAgIGlmICh0aGlzLmJnbUxvYWRlZCkge1xuICAgICAgICAgIHRoaXMubWdyLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjQyLCBmYWRlTXM6IDkwMCB9KTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuIHtcbiAgICBjb25zdCBtdXRlZCA9IHRoaXMubWdyLnRvZ2dsZU11dGUoKTtcbiAgICByZXR1cm4gbXV0ZWQ7XG4gIH1cblxuICBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1nci5pc011dGVkKCk7XG4gIH1cblxuICBwcml2YXRlIGdldEN0eCgpOiB7IGN0eDogQXVkaW9Db250ZXh0OyBvdXQ6IEdhaW5Ob2RlIH0gfCBudWxsIHtcbiAgICBpZiAodGhpcy5tZ3IuaXNNdXRlZCgpKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjdHggPSB0aGlzLm1nci5jb250ZXh0O1xuICAgIGNvbnN0IG91dCA9IHRoaXMubWdyLnNmeEdhaW47XG4gICAgaWYgKCFjdHggfHwgIW91dCB8fCBjdHguc3RhdGUgIT09ICdydW5uaW5nJykgcmV0dXJuIG51bGw7XG4gICAgcmV0dXJuIHsgY3R4LCBvdXQgfTtcbiAgfVxuXG4gIHBsYXlDbGljaygpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3RyaWFuZ2xlJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDUyMCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMjQwLCBub3cgKyAwLjA0NSk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTgsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIDAuMDUpO1xuICAgIG9zYy5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2Muc3RvcChub3cgKyAwLjA1NSk7XG4gIH1cblxuICBwbGF5U2Nyb2xsKCk6IHZvaWQge1xuICAgIGNvbnN0IGF1ZGlvID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIWF1ZGlvKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gYXVkaW87XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IGR1ciA9IDAuMTQ7XG4gICAgY29uc3QgYnVmID0gY3R4LmNyZWF0ZUJ1ZmZlcigxLCBNYXRoLmZsb29yKGN0eC5zYW1wbGVSYXRlICogZHVyKSwgY3R4LnNhbXBsZVJhdGUpO1xuICAgIGNvbnN0IGRhdGEgPSBidWYuZ2V0Q2hhbm5lbERhdGEoMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBkYXRhLmxlbmd0aDsgaSsrKSB7XG4gICAgICBkYXRhW2ldID0gKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBNYXRoLnNpbigoaSAvIGRhdGEubGVuZ3RoKSAqIE1hdGguUEkpO1xuICAgIH1cbiAgICBjb25zdCBzcmMgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgc3JjLmJ1ZmZlciA9IGJ1ZjtcbiAgICBjb25zdCBmaWx0ZXIgPSBjdHguY3JlYXRlQmlxdWFkRmlsdGVyKCk7XG4gICAgZmlsdGVyLnR5cGUgPSAnYmFuZHBhc3MnO1xuICAgIGZpbHRlci5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTkwMCwgbm93KTtcbiAgICBmaWx0ZXIuUS5zZXRWYWx1ZUF0VGltZSgxLjQsIG5vdyk7XG4gICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTYsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIGR1cik7XG4gICAgc3JjLmNvbm5lY3QoZmlsdGVyKS5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICBzcmMuc3RhcnQobm93KTtcbiAgfVxuXG4gIHBsYXlTdGFtcCgpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAvLyBTdG9uZSBnYXZlbCAvIHdheCBzZWFsIHRodW1wXG4gICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDE2MCwgbm93KTtcbiAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoNTIsIG5vdyArIDAuMTMpO1xuICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZSgwLjM2LCBub3cpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjE1KTtcbiAgICBvc2MuY29ubmVjdChnYWluKS5jb25uZWN0KG91dCk7XG4gICAgb3NjLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC4xNik7XG4gIH1cblxuICBwbGF5U2NhbGVDbGluaygpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICBjb25zdCBmcmVxcyA9IFs4ODAsIDEzMjBdO1xuICAgIGZyZXFzLmZvckVhY2goKGYsIGlkeCkgPT4ge1xuICAgICAgY29uc3Qgb3NjID0gY3R4LmNyZWF0ZU9zY2lsbGF0b3IoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgb3NjLnR5cGUgPSAnc2luZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGYsIG5vdyArIGlkeCAqIDAuMDUpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTQsIG5vdyArIGlkeCAqIDAuMDUpO1xuICAgICAgZ2Fpbi5nYWluLmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMC4wMDEsIG5vdyArIGlkeCAqIDAuMDUgKyAwLjI4KTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydChub3cgKyBpZHggKiAwLjA1KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIGlkeCAqIDAuMDUgKyAwLjMpO1xuICAgIH0pO1xuICB9XG5cbiAgcGxheVZldG9Ib3JuKCk6IHZvaWQge1xuICAgIGNvbnN0IGF1ZGlvID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIWF1ZGlvKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gYXVkaW87XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3Qgb3NjMiA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgIG9zYy50eXBlID0gJ3Nhd3Rvb3RoJztcbiAgICBvc2MyLnR5cGUgPSAnc2F3dG9vdGgnO1xuICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoMTg1LCBub3cpO1xuICAgIG9zYy5mcmVxdWVuY3kubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMTU1LCBub3cgKyAwLjQyKTtcbiAgICBvc2MyLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZSgxODcsIG5vdyk7XG4gICAgb3NjMi5mcmVxdWVuY3kubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMTU3LCBub3cgKyAwLjQyKTtcbiAgICBmaWx0ZXIudHlwZSA9ICdsb3dwYXNzJztcbiAgICBmaWx0ZXIuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKDcyMCwgbm93KTtcbiAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4wMDEsIG5vdyk7XG4gICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAuMjQsIG5vdyArIDAuMDQpO1xuICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyAwLjQ4KTtcbiAgICBvc2MuY29ubmVjdChmaWx0ZXIpO1xuICAgIG9zYzIuY29ubmVjdChmaWx0ZXIpO1xuICAgIGZpbHRlci5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICBvc2Muc3RhcnQobm93KTtcbiAgICBvc2MyLnN0YXJ0KG5vdyk7XG4gICAgb3NjLnN0b3Aobm93ICsgMC41KTtcbiAgICBvc2MyLnN0b3Aobm93ICsgMC41KTtcbiAgfVxuXG4gIHBsYXlDaGVlcigpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAvLyBOb2JsZSBtYWpvciB0cmlhZCBseXJlIGFycGVnZ2lvXG4gICAgY29uc3Qgbm90ZXMgPSBbMzkyLCA0OTMuODgsIDU4Ny4zMywgNzgzLjk5XTtcbiAgICBub3Rlcy5mb3JFYWNoKChmcmVxLCBpKSA9PiB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICd0cmlhbmdsZSc7XG4gICAgICBvc2MuZnJlcXVlbmN5LnNldFZhbHVlQXRUaW1lKGZyZXEsIG5vdyArIGkgKiAwLjA2NSk7XG4gICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWUoMC4xNCwgbm93ICsgaSAqIDAuMDY1KTtcbiAgICAgIGdhaW4uZ2Fpbi5leHBvbmVudGlhbFJhbXBUb1ZhbHVlQXRUaW1lKDAuMDAxLCBub3cgKyBpICogMC4wNjUgKyAwLjQyKTtcbiAgICAgIG9zYy5jb25uZWN0KGdhaW4pLmNvbm5lY3Qob3V0KTtcbiAgICAgIG9zYy5zdGFydChub3cgKyBpICogMC4wNjUpO1xuICAgICAgb3NjLnN0b3Aobm93ICsgaSAqIDAuMDY1ICsgMC40NSk7XG4gICAgfSk7XG4gIH1cblxuICBwbGF5RGVjcmVlRHJ1bSgpOiB2b2lkIHtcbiAgICBjb25zdCBhdWRpbyA9IHRoaXMuZ2V0Q3R4KCk7XG4gICAgaWYgKCFhdWRpbykgcmV0dXJuO1xuICAgIGNvbnN0IHsgY3R4LCBvdXQgfSA9IGF1ZGlvO1xuICAgIGNvbnN0IG5vdyA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAvLyBEZWVwIG9taW5vdXMgZG91YmxlIHdhciBkcnVtICsgbG93IG1pbm9yIGZpZnRoXG4gICAgWzAsIDAuMTZdLmZvckVhY2goKG9mZnNldCwgaWR4KSA9PiB7XG4gICAgICBjb25zdCBvc2MgPSBjdHguY3JlYXRlT3NjaWxsYXRvcigpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBvc2MudHlwZSA9ICdzaW5lJztcbiAgICAgIG9zYy5mcmVxdWVuY3kuc2V0VmFsdWVBdFRpbWUoaWR4ID09PSAwID8gMTEyIDogODQsIG5vdyArIG9mZnNldCk7XG4gICAgICBvc2MuZnJlcXVlbmN5LmV4cG9uZW50aWFsUmFtcFRvVmFsdWVBdFRpbWUoMzYsIG5vdyArIG9mZnNldCArIDAuMzQpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuNDIsIG5vdyArIG9mZnNldCk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgb2Zmc2V0ICsgMC4zOCk7XG4gICAgICBvc2MuY29ubmVjdChnYWluKS5jb25uZWN0KG91dCk7XG4gICAgICBvc2Muc3RhcnQobm93ICsgb2Zmc2V0KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIG9mZnNldCArIDAuNCk7XG4gICAgfSk7XG4gIH1cblxuICBwbGF5VHJpYWxCZWxsKCk6IHZvaWQge1xuICAgIGNvbnN0IGF1ZGlvID0gdGhpcy5nZXRDdHgoKTtcbiAgICBpZiAoIWF1ZGlvKSByZXR1cm47XG4gICAgY29uc3QgeyBjdHgsIG91dCB9ID0gYXVkaW87XG4gICAgY29uc3Qgbm93ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgIFszMzAsIDQ5NSwgNjYwXS5mb3JFYWNoKChmcmVxLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IG9zYyA9IGN0eC5jcmVhdGVPc2NpbGxhdG9yKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIG9zYy50eXBlID0gJ3NpbmUnO1xuICAgICAgb3NjLmZyZXF1ZW5jeS5zZXRWYWx1ZUF0VGltZShmcmVxLCBub3cpO1xuICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lKDAuMTYgLyAoaWR4ICsgMSksIG5vdyk7XG4gICAgICBnYWluLmdhaW4uZXhwb25lbnRpYWxSYW1wVG9WYWx1ZUF0VGltZSgwLjAwMSwgbm93ICsgMC43NSk7XG4gICAgICBvc2MuY29ubmVjdChnYWluKS5jb25uZWN0KG91dCk7XG4gICAgICBvc2Muc3RhcnQobm93KTtcbiAgICAgIG9zYy5zdG9wKG5vdyArIDAuNzgpO1xuICAgIH0pO1xuICB9XG59XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHR5cGUgeyBDcmlzaXMsIFRyaWFsRXZlbnQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBDUklTRVM6IENyaXNpc1tdID0gW1xuICB7XG4gICAgaWQ6ICdsYW5kX3JlZm9ybScsXG4gICAgY2F0ZWdvcnk6ICdBZ3JhcmlhbiBDcmlzaXMnLFxuICAgIHRpdGxlOiAnVGhlIFB1YmxpYyBMYW5kIFJlZm9ybSBCaWxsJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdSZXR1cm5pbmcgY2l0aXplbi1zb2xkaWVycyBmaW5kIHRoZWlyIGZhcm1zIGFic29yYmVkIGJ5IHZhc3QgUGF0cmljaWFuIGVzdGF0ZXMuIFBsZWJlaWFucyBkZW1hbmQgcmVkaXN0cmlidXRpb24gb2YgY29ucXVlcmVkIHB1YmxpYyBsYW5kIChhZ2VyIHB1YmxpY3VzKS4nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsYW5kX3BsZWJzJyxcbiAgICAgICAgbGFiZWw6ICdDYXAgUGF0cmljaWFuIEVzdGF0ZXMnLFxuICAgICAgICBsZWFuOiAncGxlYmVpYW4nLFxuICAgICAgICBzdW1tYXJ5OiAnRW5mb3JjZSBzdHJpY3QgYWNyZWFnZSBsaW1pdHMgYW5kIGdyYW50IHBsb3RzIHRvIGxhbmRsZXNzIHZldGVyYW5zLicsXG4gICAgICAgIGVmZmVjdHM6IHsgcGxlYnM6IDE4LCBzZW5hdGU6IC0xNiwgY29uc3VsczogLTQsIHRyZWFzdXJ5OiAtNiwgc3RhYmlsaXR5OiA0IH0sXG4gICAgICAgIHRyaWJ1bmVQYXNzQmlhczogMzAsXG4gICAgICAgIHNlbmF0ZVBhc3NCaWFzOiAtMjQsXG4gICAgICAgIGFzc2VtYmx5UGFzc0JpYXM6IDIwLFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyBwbGViczogMTAsIHNlbmF0ZTogLTUsIHRyZWFzdXJ5OiAtMTAgfSxcbiAgICAgICAgY29tcHJvbWlzZU5vdGU6ICdDb21wZW5zYXRlIHNlbmF0b3JzIGZyb20gdGhlIFRyZWFzdXJ5IGZvciByZWNsYWltZWQgcGFyY2Vscy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsYW5kX3BhdHJpY2lhbicsXG4gICAgICAgIGxhYmVsOiAnQ29uZmlybSBFc3RhdGUgTGVhc2VzJyxcbiAgICAgICAgbGVhbjogJ3BhdHJpY2lhbicsXG4gICAgICAgIHN1bW1hcnk6ICdQcm90ZWN0IFBhdHJpY2lhbiBsYW5kaG9sZGVycyBhbmQgY29sbGVjdCBtb2Rlc3QgcmVudCBmb3IgdGhlIFRyZWFzdXJ5LicsXG4gICAgICAgIGVmZmVjdHM6IHsgc2VuYXRlOiAxNiwgdHJlYXN1cnk6IDE0LCBwbGViczogLTE4LCBzdGFiaWxpdHk6IC00IH0sXG4gICAgICAgIHRyaWJ1bmVQYXNzQmlhczogLTI4LFxuICAgICAgICBzZW5hdGVQYXNzQmlhczogMjUsXG4gICAgICAgIGFzc2VtYmx5UGFzc0JpYXM6IC0yMCxcbiAgICAgICAgY29tcHJvbWlzZUVmZmVjdHM6IHsgc2VuYXRlOiA4LCB0cmVhc3VyeTogNiwgcGxlYnM6IC02IH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnR3VhcmFudGVlIHZldGVyYW4gc3RpcGVuZHMgZnJvbSB0aGUgbGVhc2UgcmV2ZW51ZXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnbGFuZF9jb21wcm9taXNlJyxcbiAgICAgICAgbGFiZWw6ICdGcm9udGllciBDb2xvbnkgR3JhbnRzJyxcbiAgICAgICAgbGVhbjogJ2NvbXByb21pc2UnLFxuICAgICAgICBzdW1tYXJ5OiAnTGVhdmUgSXRhbGlhbiBlc3RhdGVzIGludGFjdCB3aGlsZSBmb3VuZGluZyBuZXcgdmV0ZXJhbiBjb2xvbmllcyBhYnJvYWQuJyxcbiAgICAgICAgZWZmZWN0czogeyBwbGViczogOSwgc2VuYXRlOiA2LCBjb25zdWxzOiA4LCB0cmVhc3VyeTogLTEyLCBzdGFiaWxpdHk6IDYgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAxMCxcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDgsXG4gICAgICAgIGFzc2VtYmx5UGFzc0JpYXM6IDEyLFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyB0cmVhc3VyeTogLTYsIGNvbnN1bHM6IDQgfSxcbiAgICAgICAgY29tcHJvbWlzZU5vdGU6ICdBZGQgYSBqb2ludCBTZW5hdGUtVHJpYnVuZSBsYW5kIGNvbW1pc3Npb24gdG8gb3ZlcnNlZSBib3JkZXJzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2xhbmRfaW5mcmEnLFxuICAgICAgICBsYWJlbDogJ0FwcGlhbiBSb2FkIExhYm9yIFdvcmtzJyxcbiAgICAgICAgbGVhbjogJ2luZnJhc3RydWN0dXJlJyxcbiAgICAgICAgc3VtbWFyeTogJ0Fzc2lnbiByZXN0bGVzcyB1bmVtcGxveWVkIGNpdGl6ZW5zIHRvIHBhdmUgbWlsaXRhcnkgaGlnaHdheXMgZm9yIHN0ZWFkeSB3YWdlcy4nLFxuICAgICAgICBlZmZlY3RzOiB7IHBsZWJzOiAxMiwgY29uc3VsczogNiwgdHJlYXN1cnk6IC0xNCwgc2VuYXRlOiAyLCBzdGFiaWxpdHk6IDUgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAxNCxcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDQsXG4gICAgICAgIGFzc2VtYmx5UGFzc0JpYXM6IDE0LFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyB0cmVhc3VyeTogLTgsIHNlbmF0ZTogNCB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ0NvbnRyYWN0IFBhdHJpY2lhbiBzdG9uZSBxdWFycmllcyB0byBzdXBwbHkgdGhlIHJvYWQgY3Jld3MuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ3JhaW5fc2hvcnRhZ2UnLFxuICAgIGNhdGVnb3J5OiAnU3VwcGx5IENyaXNpcycsXG4gICAgdGl0bGU6ICdNZWRpdGVycmFuZWFuIEdyYWluIFNob3J0YWdlJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdTdG9ybXMgc2FuayBTaWNpbGlhbiBncmFpbiBiYXJnZXMuIEJyZWFkIHByaWNlcyBoYXZlIHRyaXBsZWQgaW4gdGhlIFN1YnVyYSwgYW5kIGNyb3dkcyBnYXRoZXIgYW5ncmlseSBvdXRzaWRlIHRoZSBSb3N0cmEuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnZ3JhaW5fZG9sZScsXG4gICAgICAgIGxhYmVsOiAnRW1lcmdlbmN5IEdyYWluIERvbGUnLFxuICAgICAgICBsZWFuOiAncGxlYmVpYW4nLFxuICAgICAgICBzdW1tYXJ5OiAnU3Vic2lkaXplIGhhbGYtcHJpY2UgZ3JhaW4gZm9yIGV2ZXJ5IHJlZ2lzdGVyZWQgUm9tYW4gaG91c2Vob2xkLicsXG4gICAgICAgIGVmZmVjdHM6IHsgcGxlYnM6IDIwLCB0cmVhc3VyeTogLTE4LCBzZW5hdGU6IC0xMCwgc3RhYmlsaXR5OiA1IH0sXG4gICAgICAgIHRyaWJ1bmVQYXNzQmlhczogMzIsXG4gICAgICAgIHNlbmF0ZVBhc3NCaWFzOiAtMjAsXG4gICAgICAgIGFzc2VtYmx5UGFzc0JpYXM6IDI0LFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyBwbGViczogMTIsIHRyZWFzdXJ5OiAtMTIsIHNlbmF0ZTogLTIgfSxcbiAgICAgICAgY29tcHJvbWlzZU5vdGU6ICdMaW1pdCB0aGUgc3Vic2lkaXplZCByYXRpb24gdG8gbmVlZHkgZmFtaWxpZXMgdmVyaWZpZWQgYnkgY2Vuc29ycy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdncmFpbl9tZXJjaGFudHMnLFxuICAgICAgICBsYWJlbDogJ09wZW4gTWVyY2hhbnQgQXVjdGlvbnMnLFxuICAgICAgICBsZWFuOiAncGF0cmljaWFuJyxcbiAgICAgICAgc3VtbWFyeTogJ0xldCBQYXRyaWNpYW4gc2hpcHBpbmcgc3luZGljYXRlcyBpbXBvcnQgZ3JhaW4gYXQgbWFya2V0IHJhdGVzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgc2VuYXRlOiAxNCwgdHJlYXN1cnk6IDEyLCBwbGViczogLTE2LCBjb25zdWxzOiAtNCB9LFxuICAgICAgICB0cmlidW5lUGFzc0JpYXM6IC0yNixcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDI0LFxuICAgICAgICBhc3NlbWJseVBhc3NCaWFzOiAtMTgsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHNlbmF0ZTogNiwgdHJlYXN1cnk6IDQsIHBsZWJzOiAtNSB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ0NhcCBtYXhpbXVtIGJyZWFkIHByaWNlcyBmb3IgdGhpcnR5IGRheXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZ3JhaW5fZ3JhbmFyaWVzJyxcbiAgICAgICAgbGFiZWw6ICdCdWlsZCBQdWJsaWMgR3JhbmFyaWVzJyxcbiAgICAgICAgbGVhbjogJ2luZnJhc3RydWN0dXJlJyxcbiAgICAgICAgc3VtbWFyeTogJ0VtcGxveSBodW5ncnkgY2l0aXplbnMgdG8gZXJlY3Qgc3RhdGUgaG9ycmVhIGFsb25nIHRoZSBUaWJlciB3aGFydmVzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgcGxlYnM6IDExLCBzZW5hdGU6IDQsIHRyZWFzdXJ5OiAtMTIsIGNvbnN1bHM6IDYsIHN0YWJpbGl0eTogNiB9LFxuICAgICAgICB0cmlidW5lUGFzc0JpYXM6IDEyLFxuICAgICAgICBzZW5hdGVQYXNzQmlhczogNixcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogMTQsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHRyZWFzdXJ5OiAtNiwgc2VuYXRlOiA1IH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnR3JhbnQgd2FyZWhvdXNlIG92ZXJzaWdodCB0byBzZW5pb3IgYWVkaWxlcy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmcm9udGllcl93YXInLFxuICAgIGNhdGVnb3J5OiAnTWlsaXRhcnkgQ3Jpc2lzJyxcbiAgICB0aXRsZTogJ05vcnRoZXJuIEZyb250aWVyIFdhciBMZXZ5JyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdSYWlkaW5nIHdhcmJhbmRzIHRocmVhdGVuIFJvbWVcdTIwMTlzIG5vcnRoZXJuIGFsbGllcy4gQm90aCBDb25zdWxzIGRlbWFuZCBmcmVzaCBsZWdpb25zLCBidXQgdGhlIHBsZWJlaWFuIGNpdGl6ZW5yeSBpcyBleGhhdXN0ZWQgZnJvbSBjYW1wYWlnbmluZy4nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3YXJfY29uc3VscycsXG4gICAgICAgIGxhYmVsOiAnRnVsbCBDb25zdWxhciBMZXZ5JyxcbiAgICAgICAgbGVhbjogJ3BhdHJpY2lhbicsXG4gICAgICAgIHN1bW1hcnk6ICdDb25zY3JpcHQgdHdvIGZ1bGwgbGVnaW9ucyBpbW1lZGlhdGVseSB1bmRlciBqb2ludCBDb25zdWxhciBjb21tYW5kLicsXG4gICAgICAgIGVmZmVjdHM6IHsgY29uc3VsczogMTgsIHNlbmF0ZTogMTIsIHBsZWJzOiAtMTUsIHRyZWFzdXJ5OiAtMTAgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAtMjIsXG4gICAgICAgIHNlbmF0ZVBhc3NCaWFzOiAyMixcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogLTE0LFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyBjb25zdWxzOiAxMCwgcGxlYnM6IC01LCB0cmVhc3VyeTogLTEyIH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnUHJvbWlzZSBkb3VibGUgd2FyLWJvb3R5IHNoYXJlcyB0byBjb25zY3JpcHRlZCBzb2xkaWVycy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3YXJfdm9sdW50ZWVyJyxcbiAgICAgICAgbGFiZWw6ICdQYWlkIFZvbHVudGVlciBMZWdpb25zJyxcbiAgICAgICAgbGVhbjogJ3BsZWJlaWFuJyxcbiAgICAgICAgc3VtbWFyeTogJ1JlY3J1aXQgdm9sdW50ZWVycyB3aXRoIFRyZWFzdXJ5IGVubGlzdG1lbnQgYm9udXNlcyBpbnN0ZWFkIG9mIGZvcmNlZCBkcmFmdHMuJyxcbiAgICAgICAgZWZmZWN0czogeyBwbGViczogMTQsIGNvbnN1bHM6IDEwLCB0cmVhc3VyeTogLTE4LCBzZW5hdGU6IC04IH0sXG4gICAgICAgIHRyaWJ1bmVQYXNzQmlhczogMjQsXG4gICAgICAgIHNlbmF0ZVBhc3NCaWFzOiAtMTYsXG4gICAgICAgIGFzc2VtYmx5UGFzc0JpYXM6IDE4LFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyB0cmVhc3VyeTogLTEwLCBzZW5hdGU6IDIsIGNvbnN1bHM6IDYgfSxcbiAgICAgICAgY29tcHJvbWlzZU5vdGU6ICdMZXZ5IGFuIGFsbGllZCBJdGFsaWFuIGF1eGlsaWFyeSBjb2hvcnQgdG8gdHJpbSBUcmVhc3VyeSBjb3N0cy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd3YXJfZGlwbG9tYWN5JyxcbiAgICAgICAgbGFiZWw6ICdBbGxpZWQgR2Fycmlzb24gVHJlYXR5JyxcbiAgICAgICAgbGVhbjogJ2NvbXByb21pc2UnLFxuICAgICAgICBzdW1tYXJ5OiAnU2VuZCBvbmUgQ29uc3VsIHdpdGggYSBjb21wYWN0IGZvcmNlIGFuZCBuZWdvdGlhdGUgYnVmZmVyIHRyZWF0aWVzLicsXG4gICAgICAgIGVmZmVjdHM6IHsgY29uc3VsczogNiwgc2VuYXRlOiA2LCBwbGViczogNiwgdHJlYXN1cnk6IC04LCBzdGFiaWxpdHk6IDUgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAxMixcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDEwLFxuICAgICAgICBhc3NlbWJseVBhc3NCaWFzOiAxMCxcbiAgICAgICAgY29tcHJvbWlzZUVmZmVjdHM6IHsgY29uc3VsczogNCwgdHJlYXN1cnk6IC01IH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnUmVxdWlyZSBTZW5hdGUgcmF0aWZpY2F0aW9uIG9mIGFsbCBmcm9udGllciB0cmVhdHkgY2xhdXNlcy4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkZWJ0X3JlbGllZicsXG4gICAgY2F0ZWdvcnk6ICdDaXZpYyBVbnJlc3QnLFxuICAgIHRpdGxlOiAnVGhlIERlYnQgQm9uZGFnZSBDcmlzaXMnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1NtYWxsaG9sZGVycyBidXJpZWQgaW4gaGlnaC1pbnRlcmVzdCBsb2FucyBmYWNlIHNlaXp1cmUgdW5kZXIgYXJjaGFpYyBkZWJ0IGNvbnRyYWN0cy4gUGxlYmVpYW4gY3Jvd2RzIHRocmVhdGVuIHRvIHNlY2VkZSB0byB0aGUgU2FjcmVkIE1vdW50LicsXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2RlYnRfY2FuY2VsJyxcbiAgICAgICAgbGFiZWw6ICdBYm9saXNoIERlYnQgQm9uZGFnZScsXG4gICAgICAgIGxlYW46ICdwbGViZWlhbicsXG4gICAgICAgIHN1bW1hcnk6ICdPdXRsYXcgZW5zbGF2ZW1lbnQgZm9yIGRlYnQgYW5kIGZvcmdpdmUgb3ZlcmR1ZSB3YXJ0aW1lIGludGVyZXN0LicsXG4gICAgICAgIGVmZmVjdHM6IHsgcGxlYnM6IDIyLCBzZW5hdGU6IC0xOCwgdHJlYXN1cnk6IC04LCBzdGFiaWxpdHk6IDYgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAzNCxcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IC0yNixcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogMjQsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHBsZWJzOiAxMywgc2VuYXRlOiAtNiwgdHJlYXN1cnk6IC0xMCB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ1Byb3RlY3QgcHJpbmNpcGFsIGxvYW5zIHdoaWxlIGJhbm5pbmcgcGVyc29uYWwgYm9uZGFnZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdkZWJ0X2VuZm9yY2UnLFxuICAgICAgICBsYWJlbDogJ1VwaG9sZCBDb250cmFjdCBMYXcnLFxuICAgICAgICBsZWFuOiAncGF0cmljaWFuJyxcbiAgICAgICAgc3VtbWFyeTogJ0VuZm9yY2UgZXhpc3RpbmcgY3JlZGl0b3IgY2xhaW1zIHN0cmljdGx5IHRvIHN0ZWFkeSBSb21hbiBiYW5raW5nLicsXG4gICAgICAgIGVmZmVjdHM6IHsgc2VuYXRlOiAxOCwgdHJlYXN1cnk6IDEyLCBwbGViczogLTIwLCBzdGFiaWxpdHk6IC01IH0sXG4gICAgICAgIHRyaWJ1bmVQYXNzQmlhczogLTMwLFxuICAgICAgICBzZW5hdGVQYXNzQmlhczogMjYsXG4gICAgICAgIGFzc2VtYmx5UGFzc0JpYXM6IC0yMixcbiAgICAgICAgY29tcHJvbWlzZUVmZmVjdHM6IHsgc2VuYXRlOiA5LCBwbGViczogLTcsIHRyZWFzdXJ5OiA0IH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnR3JhbnQgZGVidG9ycyBhIHR3ZWx2ZS1tb250aCBncmFjZSBwZXJpb2QgYmVmb3JlIGZvcmVjbG9zdXJlLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2RlYnRfYXF1ZWR1Y3QnLFxuICAgICAgICBsYWJlbDogJ0FxdWVkdWN0IERlYnQtV29yayBQcm9ncmFtJyxcbiAgICAgICAgbGVhbjogJ2luZnJhc3RydWN0dXJlJyxcbiAgICAgICAgc3VtbWFyeTogJ0xldCBpbmRlYnRlZCBjaXRpemVucyBjbGVhciBvYmxpZ2F0aW9ucyB0aHJvdWdoIHBhaWQgbGFib3Igb24gdGhlIEFxdWEgTWFyY2lhLicsXG4gICAgICAgIGVmZmVjdHM6IHsgcGxlYnM6IDEyLCBzZW5hdGU6IDUsIHRyZWFzdXJ5OiAtMTIsIGNvbnN1bHM6IDUsIHN0YWJpbGl0eTogNyB9LFxuICAgICAgICB0cmlidW5lUGFzc0JpYXM6IDE0LFxuICAgICAgICBzZW5hdGVQYXNzQmlhczogOCxcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogMTQsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHRyZWFzdXJ5OiAtNiwgcGxlYnM6IDYgfSxcbiAgICAgICAgY29tcHJvbWlzZU5vdGU6ICdDYXAgaW50ZXJlc3QgcmF0ZXMgdW5kZXIgYSBuZXcgVHdlbHZlIFRhYmxlcyBhbWVuZG1lbnQuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY29uc3VsYXJfcml2YWxyeScsXG4gICAgY2F0ZWdvcnk6ICdFeGVjdXRpdmUgUmlmdCcsXG4gICAgdGl0bGU6ICdEZWFkbG9jayBCZXR3ZWVuIER1YWwgQ29uc3VscycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnUm9tZVx1MjAxOXMgdHdvIENvbnN1bHMgcHVibGljbHkgY2xhc2ggb3ZlciB3aG8gY29tbWFuZHMgdGhlIEFkcmlhdGljIGZsZWV0LiBXaXRob3V0IHVuaXR5LCBleGVjdXRpdmUgb3JkZXJzIGFyZSBwYXJhbHl6aW5nIHRoZSBGb3J1bS4nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb25zdWxfcm90YXRlJyxcbiAgICAgICAgbGFiZWw6ICdBbHRlcm5hdGluZyBDb21tYW5kIExhdycsXG4gICAgICAgIGxlYW46ICdjb21wcm9taXNlJyxcbiAgICAgICAgc3VtbWFyeTogJ0NvZGlmeSBhbHRlcm5hdGluZyBtb250aGx5IGNvbW1hbmQgd2l0aCBTZW5hdGUgc3RyYXRlZ2ljIG92ZXJzaWdodC4nLFxuICAgICAgICBlZmZlY3RzOiB7IGNvbnN1bHM6IDE2LCBzZW5hdGU6IDgsIHBsZWJzOiA0LCBzdGFiaWxpdHk6IDcgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAxMCxcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDE0LFxuICAgICAgICBhc3NlbWJseVBhc3NCaWFzOiAxMCxcbiAgICAgICAgY29tcHJvbWlzZUVmZmVjdHM6IHsgY29uc3VsczogMTAsIHNlbmF0ZTogNCwgdHJlYXN1cnk6IC00IH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnQWRkIGEgVHJpYnVuZSBvYnNlcnZlciB0byB0aGUgbmF2YWwgc3VwcGx5IGxlZGdlci4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb25zdWxfc2VuYXRlJyxcbiAgICAgICAgbGFiZWw6ICdTZW5hdGUgQXNzaWducyBQcm92aW5jZXMnLFxuICAgICAgICBsZWFuOiAncGF0cmljaWFuJyxcbiAgICAgICAgc3VtbWFyeTogJ0VtcG93ZXIgdGhlIFNlbmF0ZSB0byBhc3NpZ24gZml4ZWQgY29uc3VsYXIgc3BoZXJlcyBieSBsb3QuJyxcbiAgICAgICAgZWZmZWN0czogeyBzZW5hdGU6IDE2LCBjb25zdWxzOiAxMCwgcGxlYnM6IC0xMiwgdHJlYXN1cnk6IDQgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAtMTgsXG4gICAgICAgIHNlbmF0ZVBhc3NCaWFzOiAyNixcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogLTEwLFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyBzZW5hdGU6IDgsIGNvbnN1bHM6IDYsIHBsZWJzOiAtMyB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ0FsbG93IHRoZSBBc3NlbWJseSB0byBjb25maXJtIGVtZXJnZW5jeSBmbGVldCBmdW5kaW5nLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NvbnN1bF9hc3NlbWJseScsXG4gICAgICAgIGxhYmVsOiAnQXNzZW1ibHkgRWxlY3RzIEFkbWlyYWwnLFxuICAgICAgICBsZWFuOiAncGxlYmVpYW4nLFxuICAgICAgICBzdW1tYXJ5OiAnTGV0IHRoZSBDZW50dXJpYXRlIEFzc2VtYmx5IHZvdGUgZGlyZWN0bHkgb24gbmF2YWwgY29tbWFuZC4nLFxuICAgICAgICBlZmZlY3RzOiB7IHBsZWJzOiAxNSwgY29uc3VsczogLTgsIHNlbmF0ZTogLTE0LCBzdGFiaWxpdHk6IDQgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAyNCxcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IC0yMCxcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogMjIsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHBsZWJzOiA4LCBzZW5hdGU6IC00LCBjb25zdWxzOiA0IH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnUmVzdHJpY3QgY2FuZGlkYXRlcyB0byBzaXR0aW5nIENvbnN1bHMgYW5kIFByYWV0b3JzLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvdXJ0X3JlZm9ybScsXG4gICAgY2F0ZWdvcnk6ICdDb25zdGl0dXRpb25hbCBMYXcnLFxuICAgIHRpdGxlOiAnQ29ycnVwdGlvbiBpbiB0aGUgRXh0b3J0aW9uIENvdXJ0cycsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnUHJvdmluY2lhbCBnb3Zlcm5vcnMgYWNxdWl0dGVkIGJ5IGFsbC1QYXRyaWNpYW4ganVyaWVzIGhhdmUgc3BhcmtlZCBzY2FuZGFsLiBDaXRpemVucyBkZW1hbmQgZmFpciBjb3VydHMgZ3JvdW5kZWQgaW4gdGhlIFR3ZWx2ZSBUYWJsZXMuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnY291cnRfbWl4ZWQnLFxuICAgICAgICBsYWJlbDogJ01peGVkIENpdGl6ZW4gSnVyaWVzJyxcbiAgICAgICAgbGVhbjogJ2NvbXByb21pc2UnLFxuICAgICAgICBzdW1tYXJ5OiAnU2VhdCBib3RoIFNlbmF0b3JzIGFuZCBFcXVlc3RyaWFuL1BsZWJlaWFuIGp1cm9ycyBpbiBlcXVhbCBoYWx2ZXMuJyxcbiAgICAgICAgZWZmZWN0czogeyBwbGViczogMTIsIHNlbmF0ZTogLTQsIGNvbnN1bHM6IDgsIHRyZWFzdXJ5OiA2LCBzdGFiaWxpdHk6IDggfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAxNixcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDIsXG4gICAgICAgIGFzc2VtYmx5UGFzc0JpYXM6IDE2LFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyBzZW5hdGU6IDQsIHBsZWJzOiA2LCB0cmVhc3VyeTogNCB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ1JlcXVpcmUgYSB0d28tdGhpcmRzIG1ham9yaXR5IHRvIGNvbnZpY3Qgc2l0dGluZyBtYWdpc3RyYXRlcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb3VydF90cmlidW5lJyxcbiAgICAgICAgbGFiZWw6ICdQbGViZWlhbiBPdmVyc2lnaHQgVHJpYnVuYWxzJyxcbiAgICAgICAgbGVhbjogJ3BsZWJlaWFuJyxcbiAgICAgICAgc3VtbWFyeTogJ0hhbmQganVkaWNpYWwgcmV2aWV3IG9mIGdvdmVybm9ycyBkaXJlY3RseSB0byBQbGViZWlhbiBqdXJpZXMuJyxcbiAgICAgICAgZWZmZWN0czogeyBwbGViczogMTgsIHNlbmF0ZTogLTE4LCB0cmVhc3VyeTogMTAsIHN0YWJpbGl0eTogMyB9LFxuICAgICAgICB0cmlidW5lUGFzc0JpYXM6IDMwLFxuICAgICAgICBzZW5hdGVQYXNzQmlhczogLTI2LFxuICAgICAgICBhc3NlbWJseVBhc3NCaWFzOiAyMixcbiAgICAgICAgY29tcHJvbWlzZUVmZmVjdHM6IHsgcGxlYnM6IDEwLCBzZW5hdGU6IC02LCB0cmVhc3VyeTogNiB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ1ByZXNlcnZlIFNlbmF0ZSBhcHBlYWwgcmlnaHRzIG9uIGNhcGl0YWwgc2VudGVuY2VzLicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2NvdXJ0X3NlbmF0ZScsXG4gICAgICAgIGxhYmVsOiAnSW50ZXJuYWwgU2VuYXRlIENlbnNvcnMnLFxuICAgICAgICBsZWFuOiAncGF0cmljaWFuJyxcbiAgICAgICAgc3VtbWFyeTogJ0xldCBzZW5pb3IgQ2Vuc29ycyBwb2xpY2UgY29ycnVwdGlvbiBwcml2YXRlbHkgd2l0aGluIHRoZSBTZW5hdGUuJyxcbiAgICAgICAgZWZmZWN0czogeyBzZW5hdGU6IDE1LCBjb25zdWxzOiA2LCBwbGViczogLTE2LCB0cmVhc3VyeTogNCB9LFxuICAgICAgICB0cmlidW5lUGFzc0JpYXM6IC0yNCxcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDI0LFxuICAgICAgICBhc3NlbWJseVBhc3NCaWFzOiAtMTYsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHNlbmF0ZTogOCwgcGxlYnM6IC01IH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnUHVibGlzaCBDZW5zb3IgYXVkaXQgcm9sbHMgb3Blbmx5IGluIHRoZSBGb3J1bS4nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICd0YXhfaGFydmVzdCcsXG4gICAgY2F0ZWdvcnk6ICdUcmVhc3VyeSBDcmlzaXMnLFxuICAgIHRpdGxlOiAnVHJlYXN1cnkgRGVmaWNpdCAmIEhhcmJvciBEdWVzJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdPbmdvaW5nIHdhcnMgYW5kIHB1YmxpYyB3b3JrcyBoYXZlIGRyYWluZWQgdGhlIFRlbXBsZSBvZiBTYXR1cm5cdTIwMTlzIGNvZmZlcnMuIFJvbWUgbXVzdCByYWlzZSByZXZlbnVlIHdpdGhvdXQgaWduaXRpbmcgYSBjaXZpYyByZXZvbHQuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAndGF4X2x1eHVyeScsXG4gICAgICAgIGxhYmVsOiAnUGF0cmljaWFuIEx1eHVyeSBUYXJpZmYnLFxuICAgICAgICBsZWFuOiAncGxlYmVpYW4nLFxuICAgICAgICBzdW1tYXJ5OiAnVGF4IGltcG9ydGVkIHNpbGssIG1hcmJsZSB2aWxsYXMsIGFuZCBub2JsZSBlc3RhdGVzIHRvIHJlZmlsbCB0aGUgY29mZmVycy4nLFxuICAgICAgICBlZmZlY3RzOiB7IHRyZWFzdXJ5OiAyMCwgcGxlYnM6IDEyLCBzZW5hdGU6IC0xNiB9LFxuICAgICAgICB0cmlidW5lUGFzc0JpYXM6IDI2LFxuICAgICAgICBzZW5hdGVQYXNzQmlhczogLTI0LFxuICAgICAgICBhc3NlbWJseVBhc3NCaWFzOiAxOCxcbiAgICAgICAgY29tcHJvbWlzZUVmZmVjdHM6IHsgdHJlYXN1cnk6IDEzLCBzZW5hdGU6IC02LCBwbGViczogNiB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ0V4ZW1wdCBtaWxpdGFyeSBob3JzZXMgYW5kIGNpdmljIHRlbXBsZSBkb25hdGlvbnMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndGF4X3NhbHQnLFxuICAgICAgICBsYWJlbDogJ1BvcnQgJiBTYWx0IEN1c3RvbXMgRHV0eScsXG4gICAgICAgIGxlYW46ICdwYXRyaWNpYW4nLFxuICAgICAgICBzdW1tYXJ5OiAnUmFpc2UgT3N0aWEgaGFyYm9yIHRvbGxzIGFuZCBzdGF0ZSBzYWx0IHByaWNlcyBhY3Jvc3MgdGhlIGNpdHkuJyxcbiAgICAgICAgZWZmZWN0czogeyB0cmVhc3VyeTogMjIsIHNlbmF0ZTogMTIsIHBsZWJzOiAtMTYsIHN0YWJpbGl0eTogLTQgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAtMjQsXG4gICAgICAgIHNlbmF0ZVBhc3NCaWFzOiAyMixcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogLTE4LFxuICAgICAgICBjb21wcm9taXNlRWZmZWN0czogeyB0cmVhc3VyeTogMTQsIHBsZWJzOiAtNiwgc2VuYXRlOiA2IH0sXG4gICAgICAgIGNvbXByb21pc2VOb3RlOiAnRXhlbXB0IGJhc2ljIGdyYWluIGJhcmdlcyBmcm9tIHRoZSBuZXcgT3N0aWEgaGFyYm9yIHRvbGwuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndGF4X2hhcmJvcl93b3JrcycsXG4gICAgICAgIGxhYmVsOiAnT3N0aWEgUG9ydCBFeHBhbnNpb24nLFxuICAgICAgICBsZWFuOiAnaW5mcmFzdHJ1Y3R1cmUnLFxuICAgICAgICBzdW1tYXJ5OiAnTW9iaWxpemUgY2l2aWMgd29yayBjcmV3cyB0byBkcmVkZ2UgT3N0aWEgaGFyYm9yLCBib29zdGluZyB0cmFkZSByZXZlbnVlLicsXG4gICAgICAgIGVmZmVjdHM6IHsgdHJlYXN1cnk6IDE0LCBwbGViczogOCwgc2VuYXRlOiA4LCBjb25zdWxzOiA2LCBzdGFiaWxpdHk6IDYgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAxNCxcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDEyLFxuICAgICAgICBhc3NlbWJseVBhc3NCaWFzOiAxNCxcbiAgICAgICAgY29tcHJvbWlzZUVmZmVjdHM6IHsgdHJlYXN1cnk6IDgsIGNvbnN1bHM6IDQgfSxcbiAgICAgICAgY29tcHJvbWlzZU5vdGU6ICdHdWFyYW50ZWUgZmFpciBtZXJjaGFudCB3aGFyZiBjaGFydGVycyBmb3IgdGVuIHllYXJzLicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NpdGl6ZW5zaGlwX2JpbGwnLFxuICAgIGNhdGVnb3J5OiAnRmluYWwgQ29uc3RpdHV0aW9uYWwgVGVzdCcsXG4gICAgdGl0bGU6ICdUaGUgSXRhbGlhbiBBbGxpZXMgJiBDaXZpYyBDb21wYWN0JyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdSb21lXHUyMDE5cyBsb3lhbCBJdGFsaWFuIGFsbGllcyBkZW1hbmQgdm90aW5nIHJpZ2h0cyBhZnRlciBkZWNhZGVzIG9mIGZpZ2h0aW5nIGFsb25nc2lkZSB0aGUgbGVnaW9ucy4gWW91ciBmaW5hbCBiaWxsIHdpbGwgZGVmaW5lIHRoZSBSZXB1YmxpY1x1MjAxOXMgbGVnYWN5LicsXG4gICAgb3B0aW9uczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2FsbHlfZnVsbCcsXG4gICAgICAgIGxhYmVsOiAnR3JhZHVhbCBDaXZpYyBFbmZyYW5jaGlzZW1lbnQnLFxuICAgICAgICBsZWFuOiAnY29tcHJvbWlzZScsXG4gICAgICAgIHN1bW1hcnk6ICdFeHRlbmQgUm9tYW4gY2l0aXplbnNoaXAgc3RlcC1ieS1zdGVwIHRvIGxveWFsIGFsbGllZCB0b3ducyB1bmRlciB0aGUgVHdlbHZlIFRhYmxlcy4nLFxuICAgICAgICBlZmZlY3RzOiB7IHBsZWJzOiAxMiwgc2VuYXRlOiA4LCBjb25zdWxzOiAxMiwgdHJlYXN1cnk6IC04LCBzdGFiaWxpdHk6IDEwIH0sXG4gICAgICAgIHRyaWJ1bmVQYXNzQmlhczogMTQsXG4gICAgICAgIHNlbmF0ZVBhc3NCaWFzOiAxMCxcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogMTQsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHNlbmF0ZTogNSwgcGxlYnM6IDYsIHRyZWFzdXJ5OiAtNiB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ0Vucm9sbCBuZXcgY2l0aXplbnMgYWNyb3NzIGJhbGFuY2VkIHZvdGluZyB0cmliZXMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYWxseV9vcGVuJyxcbiAgICAgICAgbGFiZWw6ICdJbW1lZGlhdGUgVW5pdmVyc2FsIEZyYW5jaGlzZScsXG4gICAgICAgIGxlYW46ICdwbGViZWlhbicsXG4gICAgICAgIHN1bW1hcnk6ICdHcmFudCBpbnN0YW50IHZvdGluZyByaWdodHMgdG8gYWxsIGFsbGllZCBzb2xkaWVycyBhbmQgZmFybWVycy4nLFxuICAgICAgICBlZmZlY3RzOiB7IHBsZWJzOiAyMCwgY29uc3VsczogMTAsIHNlbmF0ZTogLTE4LCBzdGFiaWxpdHk6IDUgfSxcbiAgICAgICAgdHJpYnVuZVBhc3NCaWFzOiAyOCxcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IC0yNixcbiAgICAgICAgYXNzZW1ibHlQYXNzQmlhczogMTgsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHBsZWJzOiAxMiwgc2VuYXRlOiAtNiwgY29uc3VsczogNiB9LFxuICAgICAgICBjb21wcm9taXNlTm90ZTogJ1JlcXVpcmUgYWxsaWVkIG1hZ2lzdHJhdGVzIHRvIHN3ZWFyIGxveWFsdHkgdG8gdGhlIFNlbmF0ZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhbGx5X3Jlc3RyaWN0JyxcbiAgICAgICAgbGFiZWw6ICdQcmVzZXJ2ZSBFeGNsdXNpdmUgRnJhbmNoaXNlJyxcbiAgICAgICAgbGVhbjogJ3BhdHJpY2lhbicsXG4gICAgICAgIHN1bW1hcnk6ICdLZWVwIFJvbWFuIHZvdGluZyBwcml2aWxlZ2VzIHN0cmljdGx5IHdpdGhpbiB0aGUgb2xkIFBhdHJpY2lhbiB0cmliZXMuJyxcbiAgICAgICAgZWZmZWN0czogeyBzZW5hdGU6IDE4LCB0cmVhc3VyeTogMTAsIHBsZWJzOiAtMTQsIGNvbnN1bHM6IC0xMCwgc3RhYmlsaXR5OiAtNiB9LFxuICAgICAgICB0cmlidW5lUGFzc0JpYXM6IC0yMixcbiAgICAgICAgc2VuYXRlUGFzc0JpYXM6IDI2LFxuICAgICAgICBhc3NlbWJseVBhc3NCaWFzOiAtMTYsXG4gICAgICAgIGNvbXByb21pc2VFZmZlY3RzOiB7IHNlbmF0ZTogMTAsIGNvbnN1bHM6IC0yLCBwbGViczogLTUgfSxcbiAgICAgICAgY29tcHJvbWlzZU5vdGU6ICdHcmFudCBMYXRpbiB0cmFkZSBwcml2aWxlZ2VzIGluIHBsYWNlIG9mIGZ1bGwgdm90ZXMuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBFTUVSR0VOQ1lfVFJJQUxTOiBUcmlhbEV2ZW50W10gPSBbXG4gIHtcbiAgICB0aXRsZTogJ0VtZXJnZW5jeSBTZW5hdGUgSW1wZWFjaG1lbnQgVHJpYWwnLFxuICAgIGFjY3VzZXI6ICdTZW5pb3IgUGF0cmljaWFuIENlbnNvcnMnLFxuICAgIGNoYXJnZTpcbiAgICAgICdBbGFybWVkIGJ5IGVyb2RlZCBjaGVja3MgYW5kIHJlc3RsZXNzIGZhY3Rpb25zLCB0aGUgU2VuYXRlIGNvbnZlbmVzIGFuIEVtZXJnZW5jeSBUcmlhbCBvbiB0aGUgRm9ydW0gc3RlcHMgdG8ganVkZ2UgeW91ciBtYWdpc3RyYWN5LicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3RyaWFsX3R3ZWx2ZV90YWJsZXMnLFxuICAgICAgICBsYWJlbDogJ0NpdGUgdGhlIFR3ZWx2ZSBUYWJsZXMnLFxuICAgICAgICB0YWc6ICdDb25zdGl0dXRpb25hbCBEZWZlbnNlJyxcbiAgICAgICAgc3VtbWFyeTogJ0ludm9rZSBUYWJsZSBJWDogbm8gY2l0aXplbiBtYXkgYmUgY29uZGVtbmVkIHdpdGhvdXQgb3BlbiBBc3NlbWJseSB0cmlhbC4nLFxuICAgICAgICBlZmZlY3RzOiB7IHN0YWJpbGl0eTogOCwgcGxlYnM6IDgsIGNvbnN1bHM6IDYsIHNlbmF0ZTogLTQgfSxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ1lvdXIgbWFzdGVyeSBvZiB0aGUgVHdlbHZlIFRhYmxlcyBlYXJucyBhcHBsYXVzZSBmcm9tIGp1cmlzdHMgYW5kIGNpdGl6ZW5zLiBUaGUgdHJpYWwgYWRqb3VybnMgcGVhY2VmdWxseS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0cmlhbF9jb25jZXNzaW9uJyxcbiAgICAgICAgbGFiZWw6ICdPZmZlciBTZW5hdGUgQXVkaXQgQ29uY2Vzc2lvbicsXG4gICAgICAgIHRhZzogJ0NvbXByb21pc2UnLFxuICAgICAgICBzdW1tYXJ5OiAnT3BlbiBUcmVhc3VyeSBsZWRnZXJzIHRvIFNlbmF0ZSBhdWRpdG9ycyBhbmQgYWNjZXB0IGZvcm1hbCBjZW5zdXJlLicsXG4gICAgICAgIGVmZmVjdHM6IHsgc2VuYXRlOiAxNCwgdHJlYXN1cnk6IC04LCBwbGViczogLTQsIHN0YWJpbGl0eTogNCB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnVGhlIFNlbmF0b3JzIGFjY2VwdCB5b3VyIHRyYW5zcGFyZW50IGF1ZGl0LiBQYXRyaWNpYW4gYW5nZXIgY29vbHMsIGFuZCBjb25zdGl0dXRpb25hbCBvcmRlciBob2xkcy4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0cmlhbF9kaXNtaXNzJyxcbiAgICAgICAgbGFiZWw6ICdEaXNwZXJzZSBDb3VydCBieSBEZWNyZWUnLFxuICAgICAgICB0YWc6ICdFbWVyZ2VuY3kgRGVjcmVlJyxcbiAgICAgICAgc3VtbWFyeTogJ09yZGVyIGxpY3RvcnMgdG8gY2xlYXIgdGhlIFJvc3RyYSBhbmQgZGVjbGFyZSB5b3Vyc2VsZiBpbW11bmUgZnJvbSBwcm9zZWN1dGlvbi4nLFxuICAgICAgICBpc0RlY3JlZTogdHJ1ZSxcbiAgICAgICAgZWZmZWN0czogeyBjb25zdWxzOiAtOCwgc2VuYXRlOiAtMTIsIHBsZWJzOiAtNiB9LFxuICAgICAgICBtYXhTdGFiaWxpdHlQZW5hbHR5OiAyMixcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ0FybWVkIGxpY3RvcnMgc2NhdHRlciB0aGUgcHJvc2VjdXRvcnMuIFlvdSBzaWxlbmNlIHRoZSB0cmlhbFx1MjAxNGF0IGEgc2V2ZXJlLCBwZXJtYW5lbnQgY29zdCB0byBSZXB1YmxpYyBTdGFiaWxpdHkuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIHRpdGxlOiAnVHJpYnVuZSBDb25zdGl0dXRpb25hbCBJbnF1ZXN0JyxcbiAgICBhY2N1c2VyOiAnQ29sbGVnZSBvZiBQbGViZWlhbiBUcmlidW5lcycsXG4gICAgY2hhcmdlOlxuICAgICAgJ1BsZWJlaWFuIFRyaWJ1bmVzIHN1bW1vbiB5b3UgYmVmb3JlIHRoZSBSb3N0cmEsIGNoYXJnaW5nIHRoYXQgZXhlY3V0aXZlIG92ZXJyZWFjaCB0aHJlYXRlbnMgdGhlIHNhY3JlZCByaWdodHMgb2YgUm9tYW4gY2l0aXplbnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnaW5xdWVzdF9vYXRoJyxcbiAgICAgICAgbGFiZWw6ICdTd2VhciBDaXZpYyBSZXN0cmFpbnQgT2F0aCcsXG4gICAgICAgIHRhZzogJ0NvbnN0aXR1dGlvbmFsIERlZmVuc2UnLFxuICAgICAgICBzdW1tYXJ5OiAnUHVibGljbHkgcmVhZmZpcm0gVHJpYnVuZSBzYWNyb3NhbmN0aXR5IGFuZCBwbGVkZ2Ugb3BlbiB2b3Rlcy4nLFxuICAgICAgICBlZmZlY3RzOiB7IHBsZWJzOiAxNCwgc3RhYmlsaXR5OiA4LCBzZW5hdGU6IC00IH0sXG4gICAgICAgIG91dGNvbWVUZXh0OlxuICAgICAgICAgICdUaGUgY3Jvd2Qgcm9hcnMgYXBwcm92YWwgYXMgeW91IHN3ZWFyIHVwb24gdGhlIGJyb256ZSBUd2VsdmUgVGFibGVzLiBUcnVzdCBpbiB0aGUgUmVwdWJsaWMgcmVib3VuZHMuJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnaW5xdWVzdF9jb25zdWxzJyxcbiAgICAgICAgbGFiZWw6ICdTdW1tb24gRHVhbCBDb25zdWxzIGFzIFdpdG5lc3NlcycsXG4gICAgICAgIHRhZzogJ0luc3RpdHV0aW9uYWwgQmFsYW5jZScsXG4gICAgICAgIHN1bW1hcnk6ICdIYXZlIGJvdGggQ29uc3VscyB0ZXN0aWZ5IHRoYXQgeW91ciBtZWFzdXJlcyBwcmVzZXJ2ZWQgdGhlIGZyb250aWVyLicsXG4gICAgICAgIGVmZmVjdHM6IHsgY29uc3VsczogMTAsIHNlbmF0ZTogNiwgcGxlYnM6IDQsIHRyZWFzdXJ5OiAtNiB9LFxuICAgICAgICBvdXRjb21lVGV4dDpcbiAgICAgICAgICAnQm90aCBDb25zdWxzIHN0YW5kIGJlc2lkZSB5b3Ugd2l0aCB0aGVpciBmYXNjZXMgbG93ZXJlZCBpbiByZXNwZWN0LiBUaGUgaW5xdWVzdCBjbG9zZXMgaW4gYmFsYW5jZS4nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdpbnF1ZXN0X3N1c3BlbmQnLFxuICAgICAgICBsYWJlbDogJ1N1c3BlbmQgVHJpYnVuZSBWZXRvIFBvd2VyJyxcbiAgICAgICAgdGFnOiAnRW1lcmdlbmN5IERlY3JlZScsXG4gICAgICAgIHN1bW1hcnk6ICdJbnZva2UgZW1lcmdlbmN5IG1hcnRpYWwgYXV0aG9yaXR5IHRvIHN0cmlwIFRyaWJ1bmVzIG9mIGZsb29yIHByaXZpbGVnZXMuJyxcbiAgICAgICAgaXNEZWNyZWU6IHRydWUsXG4gICAgICAgIGVmZmVjdHM6IHsgcGxlYnM6IC0xNCwgc2VuYXRlOiA2LCBjb25zdWxzOiAtNiB9LFxuICAgICAgICBtYXhTdGFiaWxpdHlQZW5hbHR5OiAyNCxcbiAgICAgICAgb3V0Y29tZVRleHQ6XG4gICAgICAgICAgJ1RoZSBGb3J1bSBmYWxscyBkZWFkIHNpbGVudCBhcyB0aGUgVHJpYnVuZSBzdGFmZiBpcyBsb3dlcmVkLiBUaGUgUmVwdWJsaWMgZWRnZXMgZGFuZ2Vyb3VzbHkgY2xvc2UgdG8gYXV0b2NyYWN5LicsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuXG5leHBvcnQgaW50ZXJmYWNlIFR3ZWx2ZVRhYmxlQXJ0aWNsZSB7XG4gIHJvbWFuOiBzdHJpbmc7XG4gIHRpdGxlOiBzdHJpbmc7XG4gIGJvZHk6IHN0cmluZztcbn1cblxuZXhwb3J0IGNvbnN0IFRXRUxWRV9UQUJMRVNfR1VJREU6IFR3ZWx2ZVRhYmxlQXJ0aWNsZVtdID0gW1xuICB7XG4gICAgcm9tYW46ICdTZW5hdGUgKFBhdHJpY2lhbnMpJyxcbiAgICB0aXRsZTogJ1RyZWFzdXJ5ICYgRm9yZWlnbiBQb2xpY3knLFxuICAgIGJvZHk6ICdBcmlzdG9jcmF0aWMgZWxkZXJzIHdobyBjb250cm9sIFJvbWVcdTIwMTlzIFRyZWFzdXJ5IGFuZCByYXRpZnkgbWFqb3IgYmlsbHMuIElmIFNlbmF0ZSBJbmZsdWVuY2Ugb3IgVHJlYXN1cnkgZHJvcHMgdG8gMCwgdGhlIFJlcHVibGljIGNvbGxhcHNlcy4nLFxuICB9LFxuICB7XG4gICAgcm9tYW46ICdUcmlidW5lcyAoUGxlYmVpYW5zKScsXG4gICAgdGl0bGU6ICdUaGUgU2FjcmVkIFZldG8gUG93ZXInLFxuICAgIGJvZHk6ICdFbGVjdGVkIGNoYW1waW9ucyBvZiB0aGUgY29tbW9uIGNpdGl6ZW5zIChQbGViZWlhbnMpLiBUaGV5IGNhbiBWRVRPIChcIkkgZm9yYmlkXCIpIGFueSBsYXcgdGhhdCBoYXJtcyBQbGViZWlhbiBUcnVzdC4nLFxuICB9LFxuICB7XG4gICAgcm9tYW46ICdEdWFsIENvbnN1bHMnLFxuICAgIHRpdGxlOiAnU2hhcmVkIEV4ZWN1dGl2ZSBDb21tYW5kJyxcbiAgICBib2R5OiAnVHdvIGNoaWVmIG1hZ2lzdHJhdGVzIGVsZWN0ZWQgZm9yIG9uZS15ZWFyIHRlcm1zIHdobyBjaGVjayBlYWNoIG90aGVyXHUyMDE5cyBwb3dlciBhbmQgbGVhZCBsZWdpb25zLiBDb25zdWxhciBVbml0eSBrZWVwcyB0aGUgc3RhdGUgc3RlYWR5LicsXG4gIH0sXG4gIHtcbiAgICByb21hbjogJ1B1YmxpYyBBc3NlbWJsaWVzJyxcbiAgICB0aXRsZTogJ0NpdGl6ZW4gUmF0aWZpY2F0aW9uJyxcbiAgICBib2R5OiAnUm9tYW4gY2l0aXplbnMgZ2F0aGVyIGluIHRoZSBGb3J1bSB0byB2b3RlIGxhd3MgdXAgb3IgZG93bi4gQmFsYW5jZWQgY29tcHJvbWlzZXMgZWFybiBicm9hZCBzdXBwb3J0IGFjcm9zcyBhbGwgdGhyZWUgYnJhbmNoZXMuJyxcbiAgfSxcbiAge1xuICAgIHJvbWFuOiAnVGhlIFR3ZWx2ZSBUYWJsZXMnLFxuICAgIHRpdGxlOiAnV3JpdHRlbiBSdWxlIG9mIExhdyAoNDUwIEJDRSknLFxuICAgIGJvZHk6ICdCcm9uemUgbGF3IHRhYmxldHMgZGlzcGxheWVkIGluIHRoZSBGb3J1bSBzbyBQYXRyaWNpYW5zIGFuZCBQbGViZWlhbnMgYWxpa2UgYXJlIGdvdmVybmVkIGJ5IHB1YmxpYywgcHJlZGljdGFibGUgbGF3c1x1MjAxNG5vdCBhcmJpdHJhcnkgd2hpbXMuJyxcbiAgfSxcbiAge1xuICAgIHJvbWFuOiAnQXV0b2NyYWN5IERyaWZ0JyxcbiAgICB0aXRsZTogJ0RhbmdlciBvZiBFbWVyZ2VuY3kgRGVjcmVlcycsXG4gICAgYm9keTogJ0J5cGFzc2luZyBhIHZldG8gb3IgU2VuYXRlIGJsb2NrIHNvbHZlcyBhIGNyaXNpcyBpbnN0YW50bHksIGJ1dCBQRVJNQU5FTlRMWSBsb3dlcnMgbWF4aW11bSBSZXB1YmxpYyBTdGFiaWxpdHkuIEF0IDAgU3RhYmlsaXR5LCB0aGUgUmVwdWJsaWMgZmFsbHMgdG8gRGljdGF0b3JzaGlwLicsXG4gIH0sXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBDUklTRVMsIEVNRVJHRU5DWV9UUklBTFMgfSBmcm9tICcuLi9kYXRhL2NyaXNlcyc7XG5pbXBvcnQgdHlwZSB7XG4gIENoZWNrS2luZCxcbiAgQ2hlY2tSZWNvcmQsXG4gIEVuZGluZ0luZm8sXG4gIEZvcnVtUmVhY3Rpb24sXG4gIE1ldGVyS2V5LFxuICBNZXRlcnMsXG4gIFBvbGljeU9wdGlvbixcbiAgU2ltdWxhdGlvblN0YXRlLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgJ3N0YXRlLWNoYW5nZSc6IChzdGF0ZTogU2ltdWxhdGlvblN0YXRlKSA9PiB2b2lkO1xuICAnZm9ydW0tcmVhY3Rpb24nOiAocmVhY3Rpb246IEZvcnVtUmVhY3Rpb24pID0+IHZvaWQ7XG4gICdzZngnOiAoa2luZDogJ2NsaWNrJyB8ICdzY3JvbGwnIHwgJ3N0YW1wJyB8ICdzY2FsZScgfCAndmV0bycgfCAnY2hlZXInIHwgJ2RlY3JlZScgfCAndHJpYWwnKSA9PiB2b2lkO1xufVxuXG5jb25zdCBNQVhfVFVSTlMgPSA4O1xuXG5mdW5jdGlvbiBjbGFtcCh2OiBudW1iZXIsIG1pbjogbnVtYmVyLCBtYXg6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBNYXRoLm1heChtaW4sIE1hdGgubWluKG1heCwgTWF0aC5yb3VuZCh2KSkpO1xufVxuXG5leHBvcnQgY2xhc3MgRm9ydW1TaW11bGF0aW9uIGV4dGVuZHMgRXZlbnRFbWl0dGVyPFNpbUV2ZW50cz4ge1xuICBwdWJsaWMgc3RhdGU6IFNpbXVsYXRpb25TdGF0ZTtcbiAgcHJpdmF0ZSBjaGVja1RpbWVyID0gMDtcbiAgcHJpdmF0ZSBwYXVzZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSB0cmlhbENvdW50ZXIgPSAwO1xuICBwcml2YXRlIGxhc3RUcmlhbFR1cm4gPSAtMztcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcigpO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgndGl0bGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlSW5pdGlhbFN0YXRlKHNjcmVlbjogJ3RpdGxlJyB8ICdwbGF5aW5nJyk6IFNpbXVsYXRpb25TdGF0ZSB7XG4gICAgY29uc3QgbWV0ZXJzOiBNZXRlcnMgPSB7XG4gICAgICBzZW5hdGU6IDYyLFxuICAgICAgcGxlYnM6IDYyLFxuICAgICAgY29uc3VsczogNjUsXG4gICAgICB0cmVhc3VyeTogNjQsXG4gICAgICBzdGFiaWxpdHk6IDEwMCxcbiAgICAgIG1heFN0YWJpbGl0eTogMTAwLFxuICAgIH07XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHBoYXNlOiAnZHJhZnRpbmcnLFxuICAgICAgdHVybjogMSxcbiAgICAgIG1heFR1cm5zOiBNQVhfVFVSTlMsXG4gICAgICBzY29yZTogMCxcbiAgICAgIGxpdmVzOiAzLFxuICAgICAgbWV0ZXJzLFxuICAgICAgcmFuazogJ0FlZGlsZSBvZiB0aGUgRm9ydW0nLFxuICAgICAgYXV0b2NyYWN5TGV2ZWw6IDAsXG4gICAgICBkZWNyZWVzQnlwYXNzZWQ6IDAsXG4gICAgICB2ZXRvZXNSZXNwZWN0ZWQ6IDAsXG4gICAgICBsYXdzUGFzc2VkOiAwLFxuICAgICAgdHJpYWxzU3Vydml2ZWQ6IDAsXG4gICAgICBjdXJyZW50Q3Jpc2lzOiBDUklTRVNbMF0sXG4gICAgICBzZWxlY3RlZFBvbGljeTogbnVsbCxcbiAgICAgIGNoZWNrczogdGhpcy5jcmVhdGVGcmVzaENoZWNrcygpLFxuICAgICAgYWN0aXZlQ2hlY2tJbmRleDogLTEsXG4gICAgICBsYXN0T3V0Y29tZVRleHQ6ICcnLFxuICAgICAgY3VycmVudFRyaWFsOiBudWxsLFxuICAgICAgZW5kaW5nOiBudWxsLFxuICAgICAgdHdlbHZlVGFibGVzT3BlbjogZmFsc2UsXG4gICAgICBtdXRlZDogZmFsc2UsXG4gICAgfTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRnJlc2hDaGVja3MoKTogQ2hlY2tSZWNvcmRbXSB7XG4gICAgcmV0dXJuIFtcbiAgICAgIHsga2luZDogJ3RyaWJ1bmUnLCB0aXRsZTogJ1RyaWJ1bmUgVmV0byBDaGVjaycsIHN0YXR1czogJ3BlbmRpbmcnLCByZWFzb246ICcnIH0sXG4gICAgICB7IGtpbmQ6ICdzZW5hdGUnLCB0aXRsZTogJ1NlbmF0ZSBUcmVhc3VyeSBBcHByb3ZhbCcsIHN0YXR1czogJ3BlbmRpbmcnLCByZWFzb246ICcnIH0sXG4gICAgICB7IGtpbmQ6ICdhc3NlbWJseScsIHRpdGxlOiAnUHVibGljIEFzc2VtYmx5IFZvdGUnLCBzdGF0dXM6ICdwZW5kaW5nJywgcmVhc29uOiAnJyB9LFxuICAgIF07XG4gIH1cblxuICBzdGFydE5ld0dhbWUoKTogdm9pZCB7XG4gICAgdGhpcy5jaGVja1RpbWVyID0gMDtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMudHJpYWxDb3VudGVyID0gMDtcbiAgICB0aGlzLmxhc3RUcmlhbFR1cm4gPSAtMztcbiAgICBjb25zdCBwcmV2TXV0ZWQgPSB0aGlzLnN0YXRlLm11dGVkO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgncGxheWluZycpO1xuICAgIHRoaXMuc3RhdGUubXV0ZWQgPSBwcmV2TXV0ZWQ7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2Nyb2xsJyk7XG4gICAgdGhpcy5lbWl0KCdmb3J1bS1yZWFjdGlvbicsIHtcbiAgICAgIGFjdG9yOiAnbWFnaXN0cmF0ZScsXG4gICAgICB0ZXh0OiAnVGhlIEZvcnVtIGlzIGluIHNlc3Npb24hJyxcbiAgICAgIHRvbmU6ICduZXV0cmFsJyxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgc2V0UGF1c2VkKHBhdXNlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMucGF1c2VkID0gcGF1c2VkO1xuICB9XG5cbiAgc2V0TXV0ZWRGbGFnKG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5tdXRlZCA9IG11dGVkO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICB0b2dnbGVUd2VsdmVUYWJsZXMob3Blbj86IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLnR3ZWx2ZVRhYmxlc09wZW4gPSBvcGVuID8/ICF0aGlzLnN0YXRlLnR3ZWx2ZVRhYmxlc09wZW47XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2Nyb2xsJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIC8qKiBBZHZhbmNlIGRldGVybWluaXN0aWMgdGltZXJzICh1c2VkIGJ5IFBoYXNlciB1cGRhdGUgJiB3aW5kb3cuZ2FtZS5zaW0pICovXG4gIHN0ZXAoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBhdXNlZCB8fCB0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUucGhhc2UgPT09ICdjaGVja2luZycgJiYgdGhpcy5jaGVja1RpbWVyID4gMCkge1xuICAgICAgdGhpcy5jaGVja1RpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMuY2hlY2tUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMuZXZhbHVhdGVOZXh0Q2hlY2soKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBzZWxlY3RQb2xpY3koaW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGhhc2UgIT09ICdkcmFmdGluZycpIHJldHVybjtcbiAgICBjb25zdCBjcmlzaXMgPSB0aGlzLnN0YXRlLmN1cnJlbnRDcmlzaXM7XG4gICAgaWYgKCFjcmlzaXMgfHwgaW5kZXggPCAwIHx8IGluZGV4ID49IGNyaXNpcy5vcHRpb25zLmxlbmd0aCkgcmV0dXJuO1xuXG4gICAgY29uc3Qgb3B0aW9uID0gY3Jpc2lzLm9wdGlvbnNbaW5kZXhdO1xuICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRQb2xpY3kgPSBvcHRpb247XG4gICAgdGhpcy5zdGF0ZS5jaGVja3MgPSB0aGlzLmNyZWF0ZUZyZXNoQ2hlY2tzKCk7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVDaGVja0luZGV4ID0gMDtcbiAgICB0aGlzLnN0YXRlLmNoZWNrc1swXS5zdGF0dXMgPSAnYWN0aXZlJztcbiAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ2NoZWNraW5nJztcbiAgICB0aGlzLnN0YXRlLmxhc3RPdXRjb21lVGV4dCA9IGBEcmFmdGluZyBcIiR7b3B0aW9uLmxhYmVsfVwiIFx1MjAxNCBzdWJtaXR0aW5nIHRvIGNvbnN0aXR1dGlvbmFsIHJldmlldy4uLmA7XG4gICAgdGhpcy5jaGVja1RpbWVyID0gMC41NTtcblxuICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3Njcm9sbCcpO1xuICAgIHRoaXMuZW1pdCgnZm9ydW0tcmVhY3Rpb24nLCB7XG4gICAgICBhY3RvcjogJ21hZ2lzdHJhdGUnLFxuICAgICAgdGV4dDogb3B0aW9uLmxhYmVsLFxuICAgICAgdG9uZTogJ25ldXRyYWwnLFxuICAgIH0pO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGV2YWx1YXRlQ2hlY2tTY29yZShraW5kOiBDaGVja0tpbmQsIHBvbGljeTogUG9saWN5T3B0aW9uKTogeyBwYXNzZWQ6IGJvb2xlYW47IHJlYXNvbjogc3RyaW5nIH0ge1xuICAgIGNvbnN0IG0gPSB0aGlzLnN0YXRlLm1ldGVycztcbiAgICBpZiAoa2luZCA9PT0gJ3RyaWJ1bmUnKSB7XG4gICAgICBjb25zdCBzY29yZSA9IG0ucGxlYnMgKyBwb2xpY3kudHJpYnVuZVBhc3NCaWFzO1xuICAgICAgaWYgKHNjb3JlID49IDQ4KSB7XG4gICAgICAgIHJldHVybiB7IHBhc3NlZDogdHJ1ZSwgcmVhc29uOiAnVHJpYnVuZXMgc3RhbmQgZG93biBcdTIwMTQgUGxlYmVpYW4gcmlnaHRzIGFyZSByZXNwZWN0ZWQuJyB9O1xuICAgICAgfVxuICAgICAgcmV0dXJuIHtcbiAgICAgICAgcGFzc2VkOiBmYWxzZSxcbiAgICAgICAgcmVhc29uOiAnVkVUTyEgUGxlYmVpYW4gVHJpYnVuZXMgYmxvY2sgdGhlIGJpbGwgdG8gc2hpZWxkIGNvbW1vbiBjaXRpemVucyBmcm9tIGhhcmRzaGlwLicsXG4gICAgICB9O1xuICAgIH1cbiAgICBpZiAoa2luZCA9PT0gJ3NlbmF0ZScpIHtcbiAgICAgIGNvbnN0IHRyZWFzdXJ5RHJhZyA9IChwb2xpY3kuZWZmZWN0cy50cmVhc3VyeSA/PyAwKSA8IC0xMiAmJiBtLnRyZWFzdXJ5IDwgMzggPyAtMTQgOiAwO1xuICAgICAgY29uc3Qgc2NvcmUgPSBtLnNlbmF0ZSArIHBvbGljeS5zZW5hdGVQYXNzQmlhcyArIHRyZWFzdXJ5RHJhZztcbiAgICAgIGlmIChzY29yZSA+PSA0OCkge1xuICAgICAgICByZXR1cm4geyBwYXNzZWQ6IHRydWUsIHJlYXNvbjogJ1RoZSBTZW5hdGUgcmF0aWZpZXMgdGhlIGZ1bmRpbmcgYW5kIGxlZ2FsIHRlcm1zLicgfTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7XG4gICAgICAgIHBhc3NlZDogZmFsc2UsXG4gICAgICAgIHJlYXNvbjogJ1NFTkFURSBCTE9DSyEgUGF0cmljaWFuIFNlbmF0b3JzIHJlZnVzZSB0byBhdXRob3JpemUgVHJlYXN1cnkgZnVuZHMgZm9yIHRoaXMgYmlsbC4nLFxuICAgICAgfTtcbiAgICB9XG4gICAgLy8gUHVibGljIEFzc2VtYmx5IFZvdGVcbiAgICBjb25zdCBjb21iaW5lZCA9IG0ucGxlYnMgKiAwLjU1ICsgbS5jb25zdWxzICogMC40NSArIHBvbGljeS5hc3NlbWJseVBhc3NCaWFzO1xuICAgIGlmIChjb21iaW5lZCA+PSA1MCkge1xuICAgICAgcmV0dXJuIHsgcGFzc2VkOiB0cnVlLCByZWFzb246ICdUaGUgUHVibGljIEFzc2VtYmx5IGNoZWVycyBhbmQgdm90ZXMgdGhlIGxhdyBpbnRvIGZvcmNlIScgfTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgIHBhc3NlZDogZmFsc2UsXG4gICAgICByZWFzb246ICdBU1NFTUJMWSBSRUpFQ1RJT04hIENpdGl6ZW5zIHNob3V0IGRvd24gdGhlIHByb3Bvc2FsIG9uIHRoZSBGb3J1bSBzdGVwcy4nLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIGV2YWx1YXRlTmV4dENoZWNrKCk6IHZvaWQge1xuICAgIGNvbnN0IGlkeCA9IHRoaXMuc3RhdGUuYWN0aXZlQ2hlY2tJbmRleDtcbiAgICBjb25zdCBwb2xpY3kgPSB0aGlzLnN0YXRlLnNlbGVjdGVkUG9saWN5O1xuICAgIGlmICghcG9saWN5IHx8IGlkeCA8IDAgfHwgaWR4ID49IHRoaXMuc3RhdGUuY2hlY2tzLmxlbmd0aCkgcmV0dXJuO1xuXG4gICAgY29uc3QgY2hlY2sgPSB0aGlzLnN0YXRlLmNoZWNrc1tpZHhdO1xuICAgIGNvbnN0IHJlc3VsdCA9IHRoaXMuZXZhbHVhdGVDaGVja1Njb3JlKGNoZWNrLmtpbmQsIHBvbGljeSk7XG5cbiAgICBpZiAocmVzdWx0LnBhc3NlZCkge1xuICAgICAgY2hlY2suc3RhdHVzID0gJ3Bhc3NlZCc7XG4gICAgICBjaGVjay5yZWFzb24gPSByZXN1bHQucmVhc29uO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAnc2NhbGUnKTtcbiAgICAgIGNvbnN0IGFjdG9yID1cbiAgICAgICAgY2hlY2sua2luZCA9PT0gJ3RyaWJ1bmUnID8gJ3RyaWJ1bmUnIDogY2hlY2sua2luZCA9PT0gJ3NlbmF0ZScgPyAnc2VuYXRvcicgOiAnY29uc3VsJztcbiAgICAgIHRoaXMuZW1pdCgnZm9ydW0tcmVhY3Rpb24nLCB7XG4gICAgICAgIGFjdG9yLFxuICAgICAgICB0ZXh0OiBjaGVjay5raW5kID09PSAndHJpYnVuZScgPyAnTm8gVmV0bycgOiBjaGVjay5raW5kID09PSAnc2VuYXRlJyA/ICdBcHByb3ZlZCEnIDogJ0F5ZSEnLFxuICAgICAgICB0b25lOiAncG9zaXRpdmUnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmFkdmFuY2VDaGVja1BpcGVsaW5lKCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNoZWNrLnN0YXR1cyA9ICdibG9ja2VkJztcbiAgICAgIGNoZWNrLnJlYXNvbiA9IHJlc3VsdC5yZWFzb247XG4gICAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ2Jsb2NrZWQnO1xuICAgICAgdGhpcy5zdGF0ZS5sYXN0T3V0Y29tZVRleHQgPSByZXN1bHQucmVhc29uO1xuICAgICAgdGhpcy5lbWl0KCdzZngnLCAndmV0bycpO1xuICAgICAgY29uc3QgYWN0b3IgPVxuICAgICAgICBjaGVjay5raW5kID09PSAndHJpYnVuZScgPyAndHJpYnVuZScgOiBjaGVjay5raW5kID09PSAnc2VuYXRlJyA/ICdzZW5hdG9yJyA6ICdzY2FsZXMnO1xuICAgICAgdGhpcy5lbWl0KCdmb3J1bS1yZWFjdGlvbicsIHtcbiAgICAgICAgYWN0b3IsXG4gICAgICAgIHRleHQ6IGNoZWNrLmtpbmQgPT09ICd0cmlidW5lJyA/ICdWRVRPIScgOiBjaGVjay5raW5kID09PSAnc2VuYXRlJyA/ICdCTE9DS0VEIScgOiAnTkFZIScsXG4gICAgICAgIHRvbmU6ICduZWdhdGl2ZScsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgfVxuICB9XG5cbiAgcmVzb2x2ZUJsb2NrZWQoYWN0aW9uOiAnY29tcHJvbWlzZScgfCAnYnlwYXNzJyB8ICd3aXRoZHJhdycpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnN0YXRlLnBoYXNlICE9PSAnYmxvY2tlZCcpIHJldHVybjtcbiAgICBjb25zdCBpZHggPSB0aGlzLnN0YXRlLmFjdGl2ZUNoZWNrSW5kZXg7XG4gICAgY29uc3QgcG9saWN5ID0gdGhpcy5zdGF0ZS5zZWxlY3RlZFBvbGljeTtcbiAgICBpZiAoIXBvbGljeSB8fCBpZHggPCAwIHx8IGlkeCA+PSB0aGlzLnN0YXRlLmNoZWNrcy5sZW5ndGgpIHJldHVybjtcblxuICAgIGNvbnN0IGNoZWNrID0gdGhpcy5zdGF0ZS5jaGVja3NbaWR4XTtcblxuICAgIGlmIChhY3Rpb24gPT09ICdjb21wcm9taXNlJykge1xuICAgICAgLy8gUmVzcGVjdCB0aGUgY2hlY2ssIGFtZW5kIHRoZSBsYXcgd2l0aCBjb21wcm9taXNlIGNvc3RzLCBhbmQgcGFzcyB0aGlzIGNoZWNrIGNsZWFubHlcbiAgICAgIHRoaXMuYXBwbHlFZmZlY3RzKHBvbGljeS5jb21wcm9taXNlRWZmZWN0cyk7XG4gICAgICB0aGlzLmFwcGx5RWZmZWN0cyh7IHN0YWJpbGl0eTogMyB9KTtcbiAgICAgIHRoaXMuc3RhdGUudmV0b2VzUmVzcGVjdGVkICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDEyMDtcbiAgICAgIGNoZWNrLnN0YXR1cyA9ICdwYXNzZWQnO1xuICAgICAgY2hlY2sucmVhc29uID0gYEFtZW5kZWQgYnkgY29tcHJvbWlzZTogJHtwb2xpY3kuY29tcHJvbWlzZU5vdGV9YDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3NjYWxlJyk7XG4gICAgICB0aGlzLmVtaXQoJ2ZvcnVtLXJlYWN0aW9uJywge1xuICAgICAgICBhY3RvcjogJ3NjYWxlcycsXG4gICAgICAgIHRleHQ6ICdDb21wcm9taXNlIFN0cnVjayEnLFxuICAgICAgICB0b25lOiAncG9zaXRpdmUnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmFkdmFuY2VDaGVja1BpcGVsaW5lKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKGFjdGlvbiA9PT0gJ2J5cGFzcycpIHtcbiAgICAgIC8vIEVtZXJnZW5jeSBEZWNyZWUhIFBlcm1hbmVudGx5IGVyb2RlcyBtYXggUmVwdWJsaWMgU3RhYmlsaXR5IC0+IEF1dG9jcmFjeSBEcmlmdFxuICAgICAgY29uc3QgcGVybWFuZW50TG9zcyA9IDI0O1xuICAgICAgdGhpcy5zdGF0ZS5kZWNyZWVzQnlwYXNzZWQgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUubWV0ZXJzLm1heFN0YWJpbGl0eSA9IGNsYW1wKHRoaXMuc3RhdGUubWV0ZXJzLm1heFN0YWJpbGl0eSAtIHBlcm1hbmVudExvc3MsIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLm1ldGVycy5zdGFiaWxpdHkgPSBjbGFtcChcbiAgICAgICAgTWF0aC5taW4odGhpcy5zdGF0ZS5tZXRlcnMuc3RhYmlsaXR5IC0gcGVybWFuZW50TG9zcywgdGhpcy5zdGF0ZS5tZXRlcnMubWF4U3RhYmlsaXR5KSxcbiAgICAgICAgMCxcbiAgICAgICAgdGhpcy5zdGF0ZS5tZXRlcnMubWF4U3RhYmlsaXR5XG4gICAgICApO1xuICAgICAgdGhpcy5zdGF0ZS5saXZlcyA9IE1hdGgubWF4KDAsIDMgLSB0aGlzLnN0YXRlLmRlY3JlZXNCeXBhc3NlZCk7XG4gICAgICBjaGVjay5zdGF0dXMgPSAnYnlwYXNzZWQnO1xuICAgICAgY2hlY2sucmVhc29uID1cbiAgICAgICAgJ0JZUEFTU0VEIEJZIEVNRVJHRU5DWSBERUNSRUUhIFRoZSBjcmlzaXMgaXMgZm9yY2VkIHRocm91Z2gsIGJ1dCBjb25zdGl0dXRpb25hbCBzdGFiaWxpdHkgaXMgcGVybWFuZW50bHkgZXJvZGVkLic7XG4gICAgICB0aGlzLnVwZGF0ZVJhbmtBbmRBdXRvY3JhY3koKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RlY3JlZScpO1xuICAgICAgdGhpcy5lbWl0KCdmb3J1bS1yZWFjdGlvbicsIHtcbiAgICAgICAgYWN0b3I6ICdtYWdpc3RyYXRlJyxcbiAgICAgICAgdGV4dDogJ0VNRVJHRU5DWSBERUNSRUUhJyxcbiAgICAgICAgdG9uZTogJ2RlY3JlZScsXG4gICAgICB9KTtcblxuICAgICAgaWYgKHRoaXMuY2hlY2tJbW1lZGlhdGVFbmRpbmcoKSkge1xuICAgICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIC8vIEJ5cGFzc2luZyBwdXNoZXMgc3RyYWlnaHQgdGhyb3VnaCB0aGUgcmVtYWluaW5nIGNoZWNrKHMpIGZvciB0aGlzIGNyaXNpc1xuICAgICAgdGhpcy5hZHZhbmNlQ2hlY2tQaXBlbGluZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFdpdGhkcmF3IHRoZSBiaWxsIGNsZWFubHkgd2l0aG91dCBhdXRvY3JhY3kgZHJpZnRcbiAgICB0aGlzLnN0YXRlLnZldG9lc1Jlc3BlY3RlZCArPSAxO1xuICAgIHRoaXMuYXBwbHlFZmZlY3RzKHsgc3RhYmlsaXR5OiAtNCwgY29uc3VsczogLTUgfSk7XG4gICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdyZXNvbHZlZCc7XG4gICAgdGhpcy5zdGF0ZS5sYXN0T3V0Y29tZVRleHQgPVxuICAgICAgJ1lvdSByZXNwZWN0ZnVsbHkgd2l0aGRyZXcgdGhlIGNvbnRlc3RlZCBiaWxsLiBDb25zdGl0dXRpb25hbCBjaGVja3MgaGVsZCBmaXJtLCB0aG91Z2ggdGhlIGNyaXNpcyBsaW5nZXJzLic7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc3RhbXAnKTtcbiAgICB0aGlzLmVtaXQoJ2ZvcnVtLXJlYWN0aW9uJywge1xuICAgICAgYWN0b3I6ICdtYWdpc3RyYXRlJyxcbiAgICAgIHRleHQ6ICdCaWxsIFdpdGhkcmF3bicsXG4gICAgICB0b25lOiAnbmV1dHJhbCcsXG4gICAgfSk7XG4gICAgdGhpcy5jaGVja0ltbWVkaWF0ZUVuZGluZygpO1xuICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gIH1cblxuICBwcml2YXRlIGFkdmFuY2VDaGVja1BpcGVsaW5lKCk6IHZvaWQge1xuICAgIGNvbnN0IG5leHRJZHggPSB0aGlzLnN0YXRlLmFjdGl2ZUNoZWNrSW5kZXggKyAxO1xuICAgIGlmIChuZXh0SWR4IDwgdGhpcy5zdGF0ZS5jaGVja3MubGVuZ3RoKSB7XG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZUNoZWNrSW5kZXggPSBuZXh0SWR4O1xuICAgICAgdGhpcy5zdGF0ZS5jaGVja3NbbmV4dElkeF0uc3RhdHVzID0gJ2FjdGl2ZSc7XG4gICAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ2NoZWNraW5nJztcbiAgICAgIHRoaXMuY2hlY2tUaW1lciA9IDAuNTI7XG4gICAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIEFsbCAzIGNvbnN0aXR1dGlvbmFsIGNoZWNrcyBjbGVhcmVkISBFbmFjdCB0aGUgbGF3LlxuICAgIGNvbnN0IHBvbGljeSA9IHRoaXMuc3RhdGUuc2VsZWN0ZWRQb2xpY3khO1xuICAgIHRoaXMuYXBwbHlFZmZlY3RzKHBvbGljeS5lZmZlY3RzKTtcbiAgICB0aGlzLnN0YXRlLmxhd3NQYXNzZWQgKz0gMTtcblxuICAgIC8vIEJvbnVzIHBvaW50cyBmb3IgYmFsYW5jZWQgUmVwdWJsaWMgZ292ZXJuYW5jZVxuICAgIGNvbnN0IGJhbGFuY2VHYXAgPSBNYXRoLmFicyh0aGlzLnN0YXRlLm1ldGVycy5zZW5hdGUgLSB0aGlzLnN0YXRlLm1ldGVycy5wbGVicyk7XG4gICAgY29uc3QgYmFsYW5jZUJvbnVzID0gYmFsYW5jZUdhcCA8PSAxNSA/IDIwMCA6IGJhbGFuY2VHYXAgPD0gMzAgPyAxMDAgOiA0MDtcbiAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDE1MCArIGJhbGFuY2VCb251cztcblxuICAgIHRoaXMudXBkYXRlUmFua0FuZEF1dG9jcmFjeSgpO1xuICAgIHRoaXMuc3RhdGUucGhhc2UgPSAncmVzb2x2ZWQnO1xuICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVUZXh0ID0gYExhdyBFbmFjdGVkOiBcIiR7cG9saWN5LmxhYmVsfVwiIGlzIGluc2NyaWJlZCB1cG9uIHRoZSBGb3J1bSB0YWJsZXRzIWA7XG5cbiAgICBjb25zdCBhbnlCeXBhc3NlZCA9IHRoaXMuc3RhdGUuY2hlY2tzLnNvbWUoKGMpID0+IGMuc3RhdHVzID09PSAnYnlwYXNzZWQnKTtcbiAgICB0aGlzLmVtaXQoJ3NmeCcsIGFueUJ5cGFzc2VkID8gJ3N0YW1wJyA6ICdjaGVlcicpO1xuICAgIHRoaXMuZW1pdCgnZm9ydW0tcmVhY3Rpb24nLCB7XG4gICAgICBhY3RvcjogJ3NjYWxlcycsXG4gICAgICB0ZXh0OiBhbnlCeXBhc3NlZCA/ICdEZWNyZWUgRW5mb3JjZWQnIDogJ0xhdyBFbmFjdGVkIScsXG4gICAgICB0b25lOiBhbnlCeXBhc3NlZCA/ICdkZWNyZWUnIDogJ3Bvc2l0aXZlJyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hlY2tJbW1lZGlhdGVFbmRpbmcoKTtcbiAgICB0aGlzLmVtaXRTdGF0ZSgpO1xuICB9XG5cbiAgbmV4dFR1cm4oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5waGFzZSAhPT0gJ3Jlc29sdmVkJykgcmV0dXJuO1xuXG4gICAgaWYgKHRoaXMuY2hlY2tJbW1lZGlhdGVFbmRpbmcoKSkge1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBDaGVjayB3aGV0aGVyIGhpZ2ggU2VuYXRlIHByZXNzdXJlIG9yIEF1dG9jcmFjeSBEcmlmdCB0cmlnZ2VycyBhbiBFbWVyZ2VuY3kgVHJpYWxcbiAgICBjb25zdCBzaG91bGRUcmlnZ2VyVHJpYWwgPVxuICAgICAgdGhpcy5zdGF0ZS50dXJuID49IDIgJiZcbiAgICAgIHRoaXMuc3RhdGUudHVybiA8IHRoaXMuc3RhdGUubWF4VHVybnMgJiZcbiAgICAgIHRoaXMuc3RhdGUudHVybiAtIHRoaXMubGFzdFRyaWFsVHVybiA+PSAzICYmXG4gICAgICAodGhpcy5zdGF0ZS5tZXRlcnMuc2VuYXRlIDw9IDM2IHx8XG4gICAgICAgIHRoaXMuc3RhdGUubWV0ZXJzLnBsZWJzIDw9IDM2IHx8XG4gICAgICAgIHRoaXMuc3RhdGUuZGVjcmVlc0J5cGFzc2VkID49IDIpO1xuXG4gICAgaWYgKHNob3VsZFRyaWdnZXJUcmlhbCkge1xuICAgICAgdGhpcy5sYXN0VHJpYWxUdXJuID0gdGhpcy5zdGF0ZS50dXJuO1xuICAgICAgY29uc3QgdHJpYWwgPSBFTUVSR0VOQ1lfVFJJQUxTW3RoaXMudHJpYWxDb3VudGVyICUgRU1FUkdFTkNZX1RSSUFMUy5sZW5ndGhdO1xuICAgICAgdGhpcy50cmlhbENvdW50ZXIgKz0gMTtcbiAgICAgIHRoaXMuc3RhdGUuY3VycmVudFRyaWFsID0gdHJpYWw7XG4gICAgICB0aGlzLnN0YXRlLnBoYXNlID0gJ3RyaWFsJztcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ3RyaWFsJyk7XG4gICAgICB0aGlzLmVtaXQoJ2ZvcnVtLXJlYWN0aW9uJywge1xuICAgICAgICBhY3RvcjogJ3NlbmF0b3InLFxuICAgICAgICB0ZXh0OiAnRU1FUkdFTkNZIFRSSUFMIScsXG4gICAgICAgIHRvbmU6ICduZWdhdGl2ZScsXG4gICAgICB9KTtcbiAgICAgIHRoaXMuZW1pdFN0YXRlKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5hZHZhbmNlVG9OZXh0Q3Jpc2lzKCk7XG4gIH1cblxuICByZXNvbHZlVHJpYWwoY2hvaWNlSW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUucGhhc2UgIT09ICd0cmlhbCcpIHJldHVybjtcbiAgICBjb25zdCB0cmlhbCA9IHRoaXMuc3RhdGUuY3VycmVudFRyaWFsO1xuICAgIGlmICghdHJpYWwgfHwgY2hvaWNlSW5kZXggPCAwIHx8IGNob2ljZUluZGV4ID49IHRyaWFsLmNob2ljZXMubGVuZ3RoKSByZXR1cm47XG5cbiAgICBjb25zdCBjaG9pY2UgPSB0cmlhbC5jaG9pY2VzW2Nob2ljZUluZGV4XTtcbiAgICB0aGlzLmFwcGx5RWZmZWN0cyhjaG9pY2UuZWZmZWN0cyk7XG5cbiAgICBpZiAoY2hvaWNlLmlzRGVjcmVlKSB7XG4gICAgICBjb25zdCBwZW4gPSBjaG9pY2UubWF4U3RhYmlsaXR5UGVuYWx0eSA/PyAyMjtcbiAgICAgIHRoaXMuc3RhdGUuZGVjcmVlc0J5cGFzc2VkICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLm1ldGVycy5tYXhTdGFiaWxpdHkgPSBjbGFtcCh0aGlzLnN0YXRlLm1ldGVycy5tYXhTdGFiaWxpdHkgLSBwZW4sIDAsIDEwMCk7XG4gICAgICB0aGlzLnN0YXRlLm1ldGVycy5zdGFiaWxpdHkgPSBjbGFtcChcbiAgICAgICAgTWF0aC5taW4odGhpcy5zdGF0ZS5tZXRlcnMuc3RhYmlsaXR5IC0gcGVuLCB0aGlzLnN0YXRlLm1ldGVycy5tYXhTdGFiaWxpdHkpLFxuICAgICAgICAwLFxuICAgICAgICB0aGlzLnN0YXRlLm1ldGVycy5tYXhTdGFiaWxpdHlcbiAgICAgICk7XG4gICAgICB0aGlzLnN0YXRlLmxpdmVzID0gTWF0aC5tYXgoMCwgMyAtIHRoaXMuc3RhdGUuZGVjcmVlc0J5cGFzc2VkKTtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2RlY3JlZScpO1xuICAgICAgdGhpcy5lbWl0KCdmb3J1bS1yZWFjdGlvbicsIHtcbiAgICAgICAgYWN0b3I6ICdtYWdpc3RyYXRlJyxcbiAgICAgICAgdGV4dDogJ0NPVVJUIERJU1BFUlNFRCEnLFxuICAgICAgICB0b25lOiAnZGVjcmVlJyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXRlLnRyaWFsc1N1cnZpdmVkICs9IDE7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDE4MDtcbiAgICAgIHRoaXMuZW1pdCgnc2Z4JywgJ2NoZWVyJyk7XG4gICAgICB0aGlzLmVtaXQoJ2ZvcnVtLXJlYWN0aW9uJywge1xuICAgICAgICBhY3RvcjogJ2NvbnN1bCcsXG4gICAgICAgIHRleHQ6ICdUcmlhbCBBZGpvdXJuZWQnLFxuICAgICAgICB0b25lOiAncG9zaXRpdmUnLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVSYW5rQW5kQXV0b2NyYWN5KCk7XG4gICAgdGhpcy5zdGF0ZS5jdXJyZW50VHJpYWwgPSBudWxsO1xuICAgIHRoaXMuc3RhdGUubGFzdE91dGNvbWVUZXh0ID0gY2hvaWNlLm91dGNvbWVUZXh0O1xuXG4gICAgaWYgKHRoaXMuY2hlY2tJbW1lZGlhdGVFbmRpbmcoKSkge1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmFkdmFuY2VUb05leHRDcmlzaXMoKTtcbiAgfVxuXG4gIHByaXZhdGUgYWR2YW5jZVRvTmV4dENyaXNpcygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zdGF0ZS50dXJuID49IHRoaXMuc3RhdGUubWF4VHVybnMpIHtcbiAgICAgIHRoaXMuZmluaXNoVGVybUVuZGluZygpO1xuICAgICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnR1cm4gKz0gMTtcbiAgICB0aGlzLnN0YXRlLmN1cnJlbnRDcmlzaXMgPSBDUklTRVNbKHRoaXMuc3RhdGUudHVybiAtIDEpICUgQ1JJU0VTLmxlbmd0aF07XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZFBvbGljeSA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5jaGVja3MgPSB0aGlzLmNyZWF0ZUZyZXNoQ2hlY2tzKCk7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVDaGVja0luZGV4ID0gLTE7XG4gICAgdGhpcy5zdGF0ZS5waGFzZSA9ICdkcmFmdGluZyc7XG4gICAgdGhpcy51cGRhdGVSYW5rQW5kQXV0b2NyYWN5KCk7XG4gICAgdGhpcy5lbWl0KCdzZngnLCAnc2Nyb2xsJyk7XG4gICAgdGhpcy5lbWl0U3RhdGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlFZmZlY3RzKGVmZmVjdHM6IFBhcnRpYWw8UmVjb3JkPE1ldGVyS2V5LCBudW1iZXI+Pik6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLnN0YXRlLm1ldGVycztcbiAgICBpZiAoZWZmZWN0cy5zZW5hdGUpIG0uc2VuYXRlID0gY2xhbXAobS5zZW5hdGUgKyBlZmZlY3RzLnNlbmF0ZSwgMCwgMTAwKTtcbiAgICBpZiAoZWZmZWN0cy5wbGVicykgbS5wbGVicyA9IGNsYW1wKG0ucGxlYnMgKyBlZmZlY3RzLnBsZWJzLCAwLCAxMDApO1xuICAgIGlmIChlZmZlY3RzLmNvbnN1bHMpIG0uY29uc3VscyA9IGNsYW1wKG0uY29uc3VscyArIGVmZmVjdHMuY29uc3VscywgMCwgMTAwKTtcbiAgICBpZiAoZWZmZWN0cy50cmVhc3VyeSkgbS50cmVhc3VyeSA9IGNsYW1wKG0udHJlYXN1cnkgKyBlZmZlY3RzLnRyZWFzdXJ5LCAwLCAxMDApO1xuICAgIGlmIChlZmZlY3RzLnN0YWJpbGl0eSkge1xuICAgICAgbS5zdGFiaWxpdHkgPSBjbGFtcChtLnN0YWJpbGl0eSArIGVmZmVjdHMuc3RhYmlsaXR5LCAwLCBtLm1heFN0YWJpbGl0eSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVSYW5rQW5kQXV0b2NyYWN5KCk6IHZvaWQge1xuICAgIGNvbnN0IHMgPSB0aGlzLnN0YXRlO1xuICAgIGNvbnN0IGNhcCA9IHMubWV0ZXJzLm1heFN0YWJpbGl0eTtcbiAgICBpZiAocy5tZXRlcnMuc3RhYmlsaXR5IDw9IDAgfHwgY2FwIDw9IDEwKSB7XG4gICAgICBzLmF1dG9jcmFjeUxldmVsID0gMztcbiAgICAgIHMucmFuayA9ICdEaWN0YXRvciBQZXJwZXR1byc7XG4gICAgfSBlbHNlIGlmIChjYXAgPD0gNTUgfHwgcy5kZWNyZWVzQnlwYXNzZWQgPj0gMikge1xuICAgICAgcy5hdXRvY3JhY3lMZXZlbCA9IDI7XG4gICAgICBzLnJhbmsgPSAnRGljdGF0b3IgUmVpIFB1YmxpY2FlJztcbiAgICB9IGVsc2UgaWYgKGNhcCA8PSA4MCB8fCBzLmRlY3JlZXNCeXBhc3NlZCA9PT0gMSkge1xuICAgICAgcy5hdXRvY3JhY3lMZXZlbCA9IDE7XG4gICAgICBzLnJhbmsgPSAnQ2Vuc29yIEV4dHJhb3JkaW5hcnknO1xuICAgIH0gZWxzZSB7XG4gICAgICBzLmF1dG9jcmFjeUxldmVsID0gMDtcbiAgICAgIGlmIChzLnR1cm4gPj0gNikgcy5yYW5rID0gJ0NvbnN1bCBvZiBSb21lJztcbiAgICAgIGVsc2UgaWYgKHMudHVybiA+PSAzKSBzLnJhbmsgPSAnUHJhZXRvciBvZiB0aGUgRm9ydW0nO1xuICAgICAgZWxzZSBzLnJhbmsgPSAnQWVkaWxlIG9mIHRoZSBGb3J1bSc7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjaGVja0ltbWVkaWF0ZUVuZGluZygpOiBib29sZWFuIHtcbiAgICBjb25zdCBtID0gdGhpcy5zdGF0ZS5tZXRlcnM7XG4gICAgaWYgKG0uc3RhYmlsaXR5IDw9IDApIHtcbiAgICAgIHRoaXMuc2V0RW5kaW5nKHtcbiAgICAgICAga2luZDogJ2F1dG9jcmFjeScsXG4gICAgICAgIHRpdGxlOiAnQWJzb2x1dGUgRGljdGF0b3InLFxuICAgICAgICBzdWJ0aXRsZTogJ1RoZSBSZXB1YmxpYyBIYXMgRmFsbGVuIHRvIEF1dG9jcmFjeScsXG4gICAgICAgIHZlcmRpY3Q6XG4gICAgICAgICAgJ0J5IHJlcGVhdGVkbHkgYnlwYXNzaW5nIFRyaWJ1bmVzLCBTZW5hdG9ycywgYW5kIEFzc2VtYmxpZXMgdGhyb3VnaCBFbWVyZ2VuY3kgRGVjcmVlcywgeW91IHBlcm1hbmVudGx5IHNoYXR0ZXJlZCBSb21lXHUyMDE5cyBjb25zdGl0dXRpb25hbCBjaGVja3MuIFlvdSBydWxlIGFsb25lXHUyMDE0YW5kIHRoZSBSZXB1YmxpYyBpcyBubyBtb3JlLicsXG4gICAgICB9KTtcbiAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cblxuICAgIGNvbnN0IGNvbGxhcHNlZDogc3RyaW5nW10gPSBbXTtcbiAgICBpZiAobS5zZW5hdGUgPD0gMCkgY29sbGFwc2VkLnB1c2goJ1NlbmF0ZSBJbmZsdWVuY2UnKTtcbiAgICBpZiAobS5wbGVicyA8PSAwKSBjb2xsYXBzZWQucHVzaCgnUGxlYmVpYW4gVHJ1c3QnKTtcbiAgICBpZiAobS5jb25zdWxzIDw9IDApIGNvbGxhcHNlZC5wdXNoKCdDb25zdWxhciBVbml0eScpO1xuICAgIGlmIChtLnRyZWFzdXJ5IDw9IDApIGNvbGxhcHNlZC5wdXNoKCd0aGUgUm9tYW4gVHJlYXN1cnknKTtcblxuICAgIGlmIChjb2xsYXBzZWQubGVuZ3RoID4gMCkge1xuICAgICAgdGhpcy5zZXRFbmRpbmcoe1xuICAgICAgICBraW5kOiAnaW1wZWFjaGVkJyxcbiAgICAgICAgdGl0bGU6ICdJbXBlYWNoZWQgYnkgdGhlIEZvcnVtJyxcbiAgICAgICAgc3VidGl0bGU6IGBDb2xsYXBzZSBvZiAke2NvbGxhcHNlZFswXX1gLFxuICAgICAgICB2ZXJkaWN0OiBgV2l0aCAke2NvbGxhcHNlZC5qb2luKCcgYW5kICcpfSBleGhhdXN0ZWQsIHJpdmFsIGZhY3Rpb25zIGRyb3ZlIHlvdSBmcm9tIHRoZSBSb3N0cmEuIEEgUm9tYW4gbWFnaXN0cmF0ZSBtdXN0IGtlZXAgZXZlcnkgcGlsbGFyIG9mIHRoZSBSZXB1YmxpYyBzdGFuZGluZy5gLFxuICAgICAgfSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG5cbiAgICByZXR1cm4gZmFsc2U7XG4gIH1cblxuICBwcml2YXRlIGZpbmlzaFRlcm1FbmRpbmcoKTogdm9pZCB7XG4gICAgY29uc3QgbSA9IHRoaXMuc3RhdGUubWV0ZXJzO1xuICAgIGlmIChtLnN0YWJpbGl0eSA+PSA1NSAmJiB0aGlzLnN0YXRlLmRlY3JlZXNCeXBhc3NlZCA8PSAxKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDUwMCArIG0uc3RhYmlsaXR5ICogNDtcbiAgICAgIHRoaXMuc2V0RW5kaW5nKHtcbiAgICAgICAga2luZDogJ3RydWVfcmVwdWJsaWNhbicsXG4gICAgICAgIHRpdGxlOiAnVHJ1ZSBSZXB1YmxpY2FuJyxcbiAgICAgICAgc3VidGl0bGU6ICdHdWFyZGlhbiBvZiB0aGUgVHdlbHZlIFRhYmxlcycsXG4gICAgICAgIHZlcmRpY3Q6XG4gICAgICAgICAgJ1lvdSBndWlkZWQgUm9tZSB0aHJvdWdoIGVpZ2h0IGNyaXNlcyB3aGlsZSBob25vcmluZyBUcmlidW5lIHZldG9lcywgU2VuYXRlIGRlbGliZXJhdGlvbiwgYW5kIHB1YmxpYyB2b3Rlcy4gVGhlIFNjYWxlcyBvZiB0aGUgRm9ydW0gc3RhbmQgYmFsYW5jZWQgYW5kIGZyZWUhJyxcbiAgICAgIH0pO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnN0YXRlLnNjb3JlICs9IDI1MCArIG0uc3RhYmlsaXR5ICogMjtcbiAgICAgIHRoaXMuc2V0RW5kaW5nKHtcbiAgICAgICAga2luZDogJ2ZyYWdpbGVfcmVwdWJsaWMnLFxuICAgICAgICB0aXRsZTogJ0ZyYWdpbGUgUmVwdWJsaWMnLFxuICAgICAgICBzdWJ0aXRsZTogJ1Rlcm0gU3Vydml2ZWQgVW5kZXIgU3RyYWluJyxcbiAgICAgICAgdmVyZGljdDpcbiAgICAgICAgICAnUm9tZSB3ZWF0aGVyZWQgdGhlIGNyaXNlcywgeWV0IGVtZXJnZW5jeSBkZWNyZWVzIGxlZnQgbGFzdGluZyBzY2FycyBvbiBjb25zdGl0dXRpb25hbCBjaGVja3MuIEZ1dHVyZSBtYWdpc3RyYXRlcyB3aWxsIGZhY2UgYSBoZWF2aWVyIGJ1cmRlbiB0byBrZWVwIGF1dG9jcmFjeSBhdCBiYXkuJyxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0RW5kaW5nKGluZm86IEVuZGluZ0luZm8pOiB2b2lkIHtcbiAgICB0aGlzLnN0YXRlLmVuZGluZyA9IGluZm87XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuZW1pdCgnc2Z4JywgaW5mby5raW5kID09PSAndHJ1ZV9yZXB1YmxpY2FuJyA/ICdjaGVlcicgOiAnZGVjcmVlJyk7XG4gIH1cblxuICBwcml2YXRlIGVtaXRTdGF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlLWNoYW5nZScsIHRoaXMuc3RhdGUpO1xuICB9XG59XG4iLCAiaW1wb3J0IHsgVFdFTFZFX1RBQkxFU19HVUlERSB9IGZyb20gJy4uL2RhdGEvY3Jpc2VzJztcbmltcG9ydCB0eXBlIHsgRm9ydW1BdWRpbyB9IGZyb20gJy4uL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHR5cGUgeyBGb3J1bVNpbXVsYXRpb24gfSBmcm9tICcuLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBNZXRlcktleSwgUG9saWN5T3B0aW9uLCBTaW11bGF0aW9uU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmNvbnN0IE1FVEVSX01FVEE6IEFycmF5PHtcbiAga2V5OiBNZXRlcktleTtcbiAgbGFiZWw6IHN0cmluZztcbiAgY29sb3I6IHN0cmluZztcbiAgdGlwOiBzdHJpbmc7XG59PiA9IFtcbiAge1xuICAgIGtleTogJ3NlbmF0ZScsXG4gICAgbGFiZWw6ICdTZW5hdGUnLFxuICAgIGNvbG9yOiAnIzdiMjg2OScsXG4gICAgdGlwOiAnUGF0cmljaWFuIFNlbmF0ZSBJbmZsdWVuY2UuIENvbnRyb2xzIFRyZWFzdXJ5IGZ1bmRpbmcgJiByYXRpZmllcyBiaWxscy4gQXQgMCwgdGhlIFNlbmF0ZSBpbXBlYWNoZXMgeW91LicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdwbGVicycsXG4gICAgbGFiZWw6ICdQbGViZWlhbnMnLFxuICAgIGNvbG9yOiAnI2MyNTEyOCcsXG4gICAgdGlwOiAnUGxlYmVpYW4gQ2l0aXplbiBUcnVzdC4gTG93IHRydXN0IHRyaWdnZXJzIFRyaWJ1bmUgVmV0b2VzIGFuZCBBc3NlbWJseSByZWplY3Rpb25zLicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdjb25zdWxzJyxcbiAgICBsYWJlbDogJ0NvbnN1bHMnLFxuICAgIGNvbG9yOiAnIzM0Njg5NCcsXG4gICAgdGlwOiAnRHVhbCBDb25zdWxhciBVbml0eS4gS2VlcHMgbGVnaW9ucyBhbmQgZXhlY3V0aXZlIGNvbW1hbmRzIHdvcmtpbmcgaW4gaGFybW9ueS4nLFxuICB9LFxuICB7XG4gICAga2V5OiAndHJlYXN1cnknLFxuICAgIGxhYmVsOiAnVHJlYXN1cnknLFxuICAgIGNvbG9yOiAnI2I4ODYyOCcsXG4gICAgdGlwOiAnUm9tYW4gVHJlYXN1cnkgKERlbmFyaWkpLiBGdW5kcyBncmFpbiBkb2xlcywgYXJtaWVzLCBhbmQgcHVibGljIGluZnJhc3RydWN0dXJlIHByb2plY3RzLicsXG4gIH0sXG4gIHtcbiAgICBrZXk6ICdzdGFiaWxpdHknLFxuICAgIGxhYmVsOiAnU3RhYmlsaXR5JyxcbiAgICBjb2xvcjogJyMyZjZiM2UnLFxuICAgIHRpcDogJ1JlcHVibGljIFN0YWJpbGl0eS4gQnlwYXNzaW5nIGNoZWNrcyB2aWEgRW1lcmdlbmN5IERlY3JlZXMgcGVybWFuZW50bHkgbG93ZXJzIHRoZSBtYXggY2FwIHRvd2FyZCBBdXRvY3JhY3kuJyxcbiAgfSxcbl07XG5cbmZ1bmN0aW9uIGZvcm1hdEVmZmVjdHMoZWZmZWN0czogUGFydGlhbDxSZWNvcmQ8TWV0ZXJLZXksIG51bWJlcj4+KTogc3RyaW5nIHtcbiAgY29uc3QgbGFiZWxzOiBSZWNvcmQ8TWV0ZXJLZXksIHN0cmluZz4gPSB7XG4gICAgc2VuYXRlOiAnU2VuYXRlJyxcbiAgICBwbGViczogJ1BsZWJzJyxcbiAgICBjb25zdWxzOiAnQ29uc3VscycsXG4gICAgdHJlYXN1cnk6ICdUcmVhc3VyeScsXG4gICAgc3RhYmlsaXR5OiAnU3RhYmlsaXR5JyxcbiAgfTtcbiAgcmV0dXJuIChPYmplY3Qua2V5cyhlZmZlY3RzKSBhcyBNZXRlcktleVtdKVxuICAgIC5maWx0ZXIoKGspID0+IGVmZmVjdHNba10gJiYgZWZmZWN0c1trXSAhPT0gMClcbiAgICAubWFwKChrKSA9PiB7XG4gICAgICBjb25zdCB2YWwgPSBlZmZlY3RzW2tdITtcbiAgICAgIGNvbnN0IGNscyA9IHZhbCA+IDAgPyAncG9zJyA6ICduZWcnO1xuICAgICAgY29uc3Qgc2lnbiA9IHZhbCA+IDAgPyAnKycgOiAnJztcbiAgICAgIHJldHVybiBgPHNwYW4gY2xhc3M9XCJjaGlwICR7Y2xzfVwiPiR7bGFiZWxzW2tdfSAke3NpZ259JHt2YWx9PC9zcGFuPmA7XG4gICAgfSlcbiAgICAuam9pbignJyk7XG59XG5cbmZ1bmN0aW9uIGxlYW5MYWJlbChsZWFuOiBQb2xpY3lPcHRpb25bJ2xlYW4nXSk6IHN0cmluZyB7XG4gIHN3aXRjaCAobGVhbikge1xuICAgIGNhc2UgJ3BhdHJpY2lhbic6XG4gICAgICByZXR1cm4gJ1BhdHJpY2lhbic7XG4gICAgY2FzZSAncGxlYmVpYW4nOlxuICAgICAgcmV0dXJuICdQbGViZWlhbic7XG4gICAgY2FzZSAnY29tcHJvbWlzZSc6XG4gICAgICByZXR1cm4gJ0NvbXByb21pc2UnO1xuICAgIGNhc2UgJ2luZnJhc3RydWN0dXJlJzpcbiAgICAgIHJldHVybiAnUHVibGljIFdvcmtzJztcbiAgfVxufVxuXG5leHBvcnQgY2xhc3MgRm9ydW1VSSB7XG4gIHByaXZhdGUgcmVhZG9ubHkgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgc2ltOiBGb3J1bVNpbXVsYXRpb247XG4gIHByaXZhdGUgcmVhZG9ubHkgYXVkaW86IEZvcnVtQXVkaW87XG5cbiAgY29uc3RydWN0b3Iocm9vdDogSFRNTEVsZW1lbnQsIHNpbTogRm9ydW1TaW11bGF0aW9uLCBhdWRpbzogRm9ydW1BdWRpbykge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5hdWRpbyA9IGF1ZGlvO1xuXG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlLWNoYW5nZScsIChzdGF0ZSkgPT4gdGhpcy5yZW5kZXIoc3RhdGUpKTtcbiAgICB0aGlzLmJpbmRLZXlib2FyZCgpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEtleWJvYXJkKCk6IHZvaWQge1xuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGNvbnN0IHMgPSB0aGlzLnNpbS5zdGF0ZTtcbiAgICAgIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5zaW0uc2V0TXV0ZWRGbGFnKG11dGVkKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKHMuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICAgIGlmIChlLmtleSA9PT0gJ3QnIHx8IGUua2V5ID09PSAnVCcpIHtcbiAgICAgICAgICB0aGlzLnNpbS50b2dnbGVUd2VsdmVUYWJsZXMoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cbiAgICAgICAgaWYgKHMudHdlbHZlVGFibGVzT3BlbiAmJiBlLmtleSA9PT0gJ0VzY2FwZScpIHtcbiAgICAgICAgICB0aGlzLnNpbS50b2dnbGVUd2VsdmVUYWJsZXMoZmFsc2UpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgICBpZiAocy5waGFzZSA9PT0gJ2RyYWZ0aW5nJykge1xuICAgICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihlLmtleSkgLSAxO1xuICAgICAgICAgIGlmIChpZHggPj0gMCAmJiBpZHggPD0gMykge1xuICAgICAgICAgICAgdGhpcy5zaW0uc2VsZWN0UG9saWN5KGlkeCk7XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2UgaWYgKHMucGhhc2UgPT09ICdyZXNvbHZlZCcgJiYgKGUua2V5ID09PSAnRW50ZXInIHx8IGUua2V5ID09PSAnICcpKSB7XG4gICAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICAgIHRoaXMuc2ltLm5leHRUdXJuKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHJlbmRlcihzOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICBpZiAocy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSB0aGlzLnJlbmRlclRpdGxlT3ZlcmxheSgpO1xuICAgICAgdGhpcy53aXJlVGl0bGVFdmVudHMoKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBodWRIdG1sID0gdGhpcy5yZW5kZXJUb3BIdWQocyk7XG4gICAgY29uc3QgZGVja0h0bWwgPSBzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnID8gdGhpcy5yZW5kZXJCb3R0b21EZWNrKHMpIDogJyc7XG4gICAgY29uc3QgdGFibGVzTW9kYWwgPSBzLnR3ZWx2ZVRhYmxlc09wZW4gPyB0aGlzLnJlbmRlclR3ZWx2ZVRhYmxlc01vZGFsKCkgOiAnJztcbiAgICBjb25zdCBlbmRpbmdNb2RhbCA9IHMuc2NyZWVuID09PSAnZ2FtZW92ZXInICYmIHMuZW5kaW5nID8gdGhpcy5yZW5kZXJFbmRpbmdNb2RhbChzKSA6ICcnO1xuXG4gICAgdGhpcy5yb290LmlubmVySFRNTCA9IGAke2h1ZEh0bWx9JHtkZWNrSHRtbH0ke3RhYmxlc01vZGFsfSR7ZW5kaW5nTW9kYWx9YDtcbiAgICB0aGlzLndpcmVHYW1lcGxheUV2ZW50cyhzKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGl0bGVPdmVybGF5KCk6IHN0cmluZyB7XG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJvdmVybGF5LWJhY2tkcm9wXCIgaWQ9XCJ0aXRsZS1vdmVybGF5XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJvdmVybGF5LWNhcmRcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicm9tYW4tZXllYnJvd1wiPlNQUVIgXHUyMDIyIFJvbWFuIFJlcHVibGljIFN0cmF0ZWd5PC9kaXY+XG4gICAgICAgICAgPGgxIGNsYXNzPVwidGl0bGUtaGVhZGluZ1wiPlNjYWxlcyBvZiB0aGUgRm9ydW08L2gxPlxuICAgICAgICAgIDxwIGNsYXNzPVwidGl0bGUtc3VidGl0bGVcIj5cbiAgICAgICAgICAgIFN0YW5kIHVwb24gdGhlIFJvc3RyYSBhcyBhIFJvbWFuIGNpdmljIG1hZ2lzdHJhdGUuIERyYWZ0IGxhd3MgdGhyb3VnaCBlaWdodCBjcmlzZXMgd2hpbGUgYmFsYW5jaW5nIFBhdHJpY2lhbiBTZW5hdG9ycywgUGxlYmVpYW4gVHJpYnVuZXMsIGFuZCBEdWFsIENvbnN1bHMuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJob3ctdG8tZ3JpZFwiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImhvdy10by1pdGVtXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+MS4gRHJhZnQgTGF3czwvc3Ryb25nPlxuICAgICAgICAgICAgICBSZXNvbHZlIGxhbmQgcmVmb3JtLCBncmFpbiBzaG9ydGFnZXMsIGFuZCB3YXIgbGV2aWVzIHZpYSBjb21wcm9taXNlIG9yIHB1YmxpYyB3b3Jrcy5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImhvdy10by1pdGVtXCI+XG4gICAgICAgICAgICAgIDxzdHJvbmc+Mi4gUGFzcyBDaGVja3M8L3N0cm9uZz5cbiAgICAgICAgICAgICAgU3Vydml2ZSBUcmlidW5lIFZldG9lcywgU2VuYXRlIFRyZWFzdXJ5IGFwcHJvdmFsLCBhbmQgUHVibGljIEFzc2VtYmx5IHZvdGVzLlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiaG93LXRvLWl0ZW1cIj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4zLiBHdWFyZCB0aGUgUmVwdWJsaWM8L3N0cm9uZz5cbiAgICAgICAgICAgICAgRW1lcmdlbmN5IERlY3JlZXMgZm9yY2UgbGF3cyB0aHJvdWdoXHUyMDE0YnV0IHBlcm1hbmVudGx5IGVyb2RlIFN0YWJpbGl0eSB0b3dhcmQgRGljdGF0b3JzaGlwLlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeSBzdGFydC1idG5cIiBpZD1cImJ0bi1zdGFydC1nYW1lXCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgRW50ZXIgdGhlIEZvcnVtXG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVG9wSHVkKHM6IFNpbXVsYXRpb25TdGF0ZSk6IHN0cmluZyB7XG4gICAgY29uc3QgbWV0ZXJzSHRtbCA9IE1FVEVSX01FVEEubWFwKChtZXRhKSA9PiB7XG4gICAgICBjb25zdCB2YWwgPSBzLm1ldGVyc1ttZXRhLmtleV07XG4gICAgICBjb25zdCBjcml0aWNhbCA9IHZhbCA8PSAyNSA/ICdjcml0aWNhbCcgOiAnJztcbiAgICAgIGNvbnN0IGxvc3RDYXAgPSBtZXRhLmtleSA9PT0gJ3N0YWJpbGl0eScgPyAxMDAgLSBzLm1ldGVycy5tYXhTdGFiaWxpdHkgOiAwO1xuICAgICAgY29uc3QgY2FwSHRtbCA9XG4gICAgICAgIGxvc3RDYXAgPiAwXG4gICAgICAgICAgPyBgPGRpdiBjbGFzcz1cIm1ldGVyLWNhcC1sb3N0XCIgc3R5bGU9XCJ3aWR0aDoke2xvc3RDYXB9JVwiIHRpdGxlPVwiUGVybWFuZW50IEF1dG9jcmFjeSBEcmlmdFwiPjwvZGl2PmBcbiAgICAgICAgICA6ICcnO1xuICAgICAgY29uc3QgdmFsTGFiZWwgPVxuICAgICAgICBtZXRhLmtleSA9PT0gJ3N0YWJpbGl0eScgJiYgbG9zdENhcCA+IDBcbiAgICAgICAgICA/IGAke3ZhbH0vJHtzLm1ldGVycy5tYXhTdGFiaWxpdHl9YFxuICAgICAgICAgIDogYCR7dmFsfWA7XG5cbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci1waWxsICR7Y3JpdGljYWx9XCIgdGFiaW5kZXg9XCIwXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWhlYWRlclwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJtZXRlci1sYWJlbFwiPiR7bWV0YS5sYWJlbH08L3NwYW4+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cIm1ldGVyLXZhbFwiPiR7dmFsTGFiZWx9PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci10cmFja1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7dmFsfSU7YmFja2dyb3VuZDoke21ldGEuY29sb3J9O1wiPjwvZGl2PlxuICAgICAgICAgICAgJHtjYXBIdG1sfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci10b29sdGlwXCI+JHttZXRhLnRpcH08L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH0pLmpvaW4oJycpO1xuXG4gICAgY29uc3QgYXV0b2NyYXRDbHMgPSBzLmF1dG9jcmFjeUxldmVsID49IDIgPyAnYXV0b2NyYXQnIDogJyc7XG4gICAgY29uc3QgbXV0ZUxhYmVsID0gcy5tdXRlZCA/ICdTb3VuZDogT2ZmJyA6ICdTb3VuZDogT24nO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxoZWFkZXIgY2xhc3M9XCJodWQtdG9wXCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtaWRlbnRpdHlcIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cInJhbmstYmFkZ2UgJHthdXRvY3JhdENsc31cIj4ke3MucmFua308L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0ZXJtLWNvdW50ZXJcIj5DcmlzaXMgJHtzLnR1cm59IC8gJHtzLm1heFR1cm5zfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJodWQtbWV0ZXJzXCI+JHttZXRlcnNIdG1sfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwiaHVkLWFjdGlvbnNcIj5cbiAgICAgICAgICA8YnV0dG9uIGNsYXNzPVwiaWNvbi1idG5cIiBpZD1cImJ0bi10YWJsZXNcIiB0eXBlPVwiYnV0dG9uXCI+WElJIFRhYmxlczwvYnV0dG9uPlxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJpY29uLWJ0blwiIGlkPVwiYnRuLW11dGVcIiB0eXBlPVwiYnV0dG9uXCI+JHttdXRlTGFiZWx9PC9idXR0b24+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9oZWFkZXI+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQm90dG9tRGVjayhzOiBTaW11bGF0aW9uU3RhdGUpOiBzdHJpbmcge1xuICAgIGlmIChzLnBoYXNlID09PSAndHJpYWwnICYmIHMuY3VycmVudFRyaWFsKSB7XG4gICAgICBjb25zdCB0ID0gcy5jdXJyZW50VHJpYWw7XG4gICAgICBjb25zdCBjaG9pY2VzSHRtbCA9IHQuY2hvaWNlc1xuICAgICAgICAubWFwKFxuICAgICAgICAgIChjLCBpKSA9PiBgXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cInBvbGljeS1jYXJkXCIgZGF0YS10cmlhbC1pZHg9XCIke2l9XCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICAgPGRpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbGljeS1jYXJkLXRvcFwiPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwicG9saWN5LXRhZyAke2MuaXNEZWNyZWUgPyAncGF0cmljaWFuJyA6ICdjb21wcm9taXNlJ31cIj4ke2MudGFnfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb2xpY3ktbmFtZVwiPiR7Yy5sYWJlbH08L2Rpdj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbGljeS1zdW1tYXJ5XCI+JHtjLnN1bW1hcnl9PC9kaXY+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJlZmZlY3QtY2hpcHNcIj5cbiAgICAgICAgICAgICAgJHtmb3JtYXRFZmZlY3RzKGMuZWZmZWN0cyl9XG4gICAgICAgICAgICAgICR7Yy5pc0RlY3JlZSA/ICc8c3BhbiBjbGFzcz1cImNoaXAgbmVnXCI+TWF4IFN0YWJpbGl0eSAtMjI8L3NwYW4+JyA6ICcnfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9idXR0b24+XG4gICAgICAgIGBcbiAgICAgICAgKVxuICAgICAgICAuam9pbignJyk7XG5cbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxzZWN0aW9uIGNsYXNzPVwiZGVjay13cmFwcGVyXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRlY2staGVhZGVyXCI+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY3Jpc2lzLWtpY2tlclwiPkVtZXJnZW5jeSBUcmlhbCBcdTIwMjIgJHt0LmFjY3VzZXJ9PC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBjbGFzcz1cImNyaXNpcy10aXRsZVwiPiR7dC50aXRsZX08L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPHAgY2xhc3M9XCJjcmlzaXMtZGVzY1wiPiR7dC5jaGFyZ2V9PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb2xpY3ktZ3JpZFwiPiR7Y2hvaWNlc0h0bWx9PC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgY29uc3QgY3Jpc2lzID0gcy5jdXJyZW50Q3Jpc2lzO1xuICAgIGlmICghY3Jpc2lzKSByZXR1cm4gJyc7XG5cbiAgICBpZiAocy5waGFzZSA9PT0gJ2RyYWZ0aW5nJykge1xuICAgICAgY29uc3QgY2FyZHMgPSBjcmlzaXMub3B0aW9uc1xuICAgICAgICAubWFwKFxuICAgICAgICAgIChvcHQsIGlkeCkgPT4gYFxuICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJwb2xpY3ktY2FyZFwiIGRhdGEtcG9saWN5LWlkeD1cIiR7aWR4fVwiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb2xpY3ktY2FyZC10b3BcIj5cbiAgICAgICAgICAgICAgICA8c3BhbiBjbGFzcz1cInBvbGljeS10YWcgJHtvcHQubGVhbn1cIj4ke2xlYW5MYWJlbChvcHQubGVhbil9PC9zcGFuPlxuICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hpcCBuZXVcIj4jJHtpZHggKyAxfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb2xpY3ktbmFtZVwiPiR7b3B0LmxhYmVsfTwvZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9saWN5LXN1bW1hcnlcIj4ke29wdC5zdW1tYXJ5fTwvZGl2PlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZWZmZWN0LWNoaXBzXCI+JHtmb3JtYXRFZmZlY3RzKG9wdC5lZmZlY3RzKX08L2Rpdj5cbiAgICAgICAgICA8L2J1dHRvbj5cbiAgICAgICAgYFxuICAgICAgICApXG4gICAgICAgIC5qb2luKCcnKTtcblxuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJkZWNrLXdyYXBwZXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVjay1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXY+XG4gICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMta2lja2VyXCI+JHtjcmlzaXMuY2F0ZWdvcnl9PC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBjbGFzcz1cImNyaXNpcy10aXRsZVwiPiR7Y3Jpc2lzLnRpdGxlfTwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hpcCBuZXVcIj5TY29yZTogJHtzLnNjb3JlfTwvc3Bhbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBjbGFzcz1cImNyaXNpcy1kZXNjXCI+JHtjcmlzaXMuZGVzY3JpcHRpb259PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb2xpY3ktZ3JpZFwiPiR7Y2FyZHN9PC9kaXY+XG4gICAgICAgIDwvc2VjdGlvbj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgLy8gQ2hlY2tpbmcgLyBCbG9ja2VkIC8gUmVzb2x2ZWQgcGlwZWxpbmUgdmlld1xuICAgIGNvbnN0IGNoZWNrc0h0bWwgPSBzLmNoZWNrc1xuICAgICAgLm1hcChcbiAgICAgICAgKGMpID0+IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImNoZWNrLW5vZGUgJHtjLnN0YXR1c31cIj5cbiAgICAgICAgICA8c3Bhbj4ke2MudGl0bGV9PC9zcGFuPlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hlY2stc3RhdHVzLWJhZGdlXCI+JHtjLnN0YXR1c308L3NwYW4+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuXG4gICAgbGV0IGFjdGlvbnNIdG1sID0gJyc7XG4gICAgaWYgKHMucGhhc2UgPT09ICdibG9ja2VkJyAmJiBzLnNlbGVjdGVkUG9saWN5KSB7XG4gICAgICBhY3Rpb25zSHRtbCA9IGBcbiAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tY29tcHJvbWlzZVwiIGlkPVwiYnRuLWNvbXByb21pc2VcIiB0eXBlPVwiYnV0dG9uXCIgdGl0bGU9XCIke3Muc2VsZWN0ZWRQb2xpY3kuY29tcHJvbWlzZU5vdGV9XCI+XG4gICAgICAgICAgQW1lbmQgJiBDb21wcm9taXNlXG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1kZWNyZWVcIiBpZD1cImJ0bi1ieXBhc3NcIiB0eXBlPVwiYnV0dG9uXCI+XG4gICAgICAgICAgQnlwYXNzIENoZWNrIChEZWNyZWUgLTI0IE1heCBTdGFiaWxpdHkpXG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1zZWNvbmRhcnlcIiBpZD1cImJ0bi13aXRoZHJhd1wiIHR5cGU9XCJidXR0b25cIj5cbiAgICAgICAgICBXaXRoZHJhdyBCaWxsXG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgYDtcbiAgICB9IGVsc2UgaWYgKHMucGhhc2UgPT09ICdyZXNvbHZlZCcpIHtcbiAgICAgIGFjdGlvbnNIdG1sID0gYFxuICAgICAgICA8YnV0dG9uIGNsYXNzPVwiYnRuIGJ0bi1wcmltYXJ5XCIgaWQ9XCJidG4tbmV4dC10dXJuXCIgdHlwZT1cImJ1dHRvblwiPlxuICAgICAgICAgICR7cy50dXJuID49IHMubWF4VHVybnMgPyAnQ29uY2x1ZGUgVGVybScgOiAnTmV4dCBDcmlzaXMnfVxuICAgICAgICA8L2J1dHRvbj5cbiAgICAgIGA7XG4gICAgfVxuXG4gICAgY29uc3QgY29tcHJvbWlzZUhpbnQgPVxuICAgICAgcy5waGFzZSA9PT0gJ2Jsb2NrZWQnICYmIHMuc2VsZWN0ZWRQb2xpY3lcbiAgICAgICAgPyBgPGJyPjxzbWFsbCBzdHlsZT1cImNvbG9yOnZhcigtLWluay1tdXRlZClcIj5Db21wcm9taXNlIHRlcm06ICR7cy5zZWxlY3RlZFBvbGljeS5jb21wcm9taXNlTm90ZX08L3NtYWxsPmBcbiAgICAgICAgOiAnJztcblxuICAgIHJldHVybiBgXG4gICAgICA8c2VjdGlvbiBjbGFzcz1cImRlY2std3JhcHBlclwiPlxuICAgICAgICA8ZGl2IGNsYXNzPVwiZGVjay1oZWFkZXJcIj5cbiAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy1raWNrZXJcIj5Db25zdGl0dXRpb25hbCBSZXZpZXcgXHUyMDIyICR7Y3Jpc2lzLnRpdGxlfTwvZGl2PlxuICAgICAgICAgICAgPGgyIGNsYXNzPVwiY3Jpc2lzLXRpdGxlXCI+JHtzLnNlbGVjdGVkUG9saWN5Py5sYWJlbCA/PyAnJ308L2gyPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2hpcCBuZXVcIj5TY29yZTogJHtzLnNjb3JlfTwvc3Bhbj5cbiAgICAgICAgPC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJjaGVja3Mtc3RyaXBcIj4ke2NoZWNrc0h0bWx9PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJyZXNvbHV0aW9uLWJveFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyZXNvbHV0aW9uLXRleHRcIj4ke3MubGFzdE91dGNvbWVUZXh0fSR7Y29tcHJvbWlzZUhpbnR9PC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJlc29sdXRpb24tYWN0aW9uc1wiPiR7YWN0aW9uc0h0bWx9PC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9zZWN0aW9uPlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclR3ZWx2ZVRhYmxlc01vZGFsKCk6IHN0cmluZyB7XG4gICAgY29uc3QgZW50cmllcyA9IFRXRUxWRV9UQUJMRVNfR1VJREUubWFwKFxuICAgICAgKGEpID0+IGBcbiAgICAgIDxkaXYgY2xhc3M9XCJ0YWJsZS1lbnRyeVwiPlxuICAgICAgICA8aDQ+JHthLnJvbWFufSBcdTIwMTQgJHthLnRpdGxlfTwvaDQ+XG4gICAgICAgIDxwPiR7YS5ib2R5fTwvcD5cbiAgICAgIDwvZGl2PlxuICAgIGBcbiAgICApLmpvaW4oJycpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxkaXYgY2xhc3M9XCJvdmVybGF5LWJhY2tkcm9wXCIgaWQ9XCJ0YWJsZXMtbW9kYWxcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm92ZXJsYXktY2FyZCB3aWRlXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInJvbWFuLWV5ZWJyb3dcIj5Db25zdGl0dXRpb25hbCBSZWZlcmVuY2U8L2Rpdj5cbiAgICAgICAgICA8aDIgY2xhc3M9XCJjcmlzaXMtdGl0bGVcIj5UaGUgVHdlbHZlIFRhYmxlcyAmYW1wOyBDaGVja3Mgb2YgdGhlIFJlcHVibGljPC9oMj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGFibGVzLWxpc3RcIj4ke2VudHJpZXN9PC9kaXY+XG4gICAgICAgICAgPGRpdiBzdHlsZT1cInRleHQtYWxpZ246cmlnaHRcIj5cbiAgICAgICAgICAgIDxidXR0b24gY2xhc3M9XCJidG4gYnRuLXByaW1hcnlcIiBpZD1cImJ0bi1jbG9zZS10YWJsZXNcIiB0eXBlPVwiYnV0dG9uXCI+UmV0dXJuIHRvIEZvcnVtPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kaW5nTW9kYWwoczogU2ltdWxhdGlvblN0YXRlKTogc3RyaW5nIHtcbiAgICBjb25zdCBlID0gcy5lbmRpbmchO1xuICAgIHJldHVybiBgXG4gICAgICA8ZGl2IGNsYXNzPVwib3ZlcmxheS1iYWNrZHJvcFwiIGlkPVwiZW5kaW5nLW92ZXJsYXlcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cIm92ZXJsYXktY2FyZFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJyb21hbi1leWVicm93XCI+JHtlLnN1YnRpdGxlfTwvZGl2PlxuICAgICAgICAgIDxoMiBjbGFzcz1cInRpdGxlLWhlYWRpbmdcIj4ke2UudGl0bGV9PC9oMj5cbiAgICAgICAgICA8cCBjbGFzcz1cInRpdGxlLXN1YnRpdGxlXCI+JHtlLnZlcmRpY3R9PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJlbmRpbmctc3RhdHNcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPkZpbmFsIFRpdGxlPC9zcGFuPjxzdHJvbmc+JHtzLnJhbmsuc3BsaXQoJyAnKVswXX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPlN0YWJpbGl0eTwvc3Bhbj48c3Ryb25nPiR7cy5tZXRlcnMuc3RhYmlsaXR5fS8ke3MubWV0ZXJzLm1heFN0YWJpbGl0eX08L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJzdGF0LWJveFwiPjxzcGFuPkxhd3MgUGFzc2VkPC9zcGFuPjxzdHJvbmc+JHtzLmxhd3NQYXNzZWR9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwic3RhdC1ib3hcIj48c3Bhbj5EZWNyZWVzIFVzZWQ8L3NwYW4+PHN0cm9uZz4ke3MuZGVjcmVlc0J5cGFzc2VkfTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInN0YXQtYm94XCI+PHNwYW4+U2NvcmU8L3NwYW4+PHN0cm9uZz4ke3Muc2NvcmV9PC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImJ0biBidG4tcHJpbWFyeSBzdGFydC1idG5cIiBpZD1cImJ0bi1yZXN0YXJ0LWdhbWVcIiB0eXBlPVwiYnV0dG9uXCI+XG4gICAgICAgICAgICBCZWdpbiBOZXcgVGVybVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGA7XG4gIH1cblxuICBwcml2YXRlIHdpcmVUaXRsZUV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCBzdGFydEJ0biA9IHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yPEhUTUxCdXR0b25FbGVtZW50PignI2J0bi1zdGFydC1nYW1lJyk7XG4gICAgc3RhcnRCdG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgdGhpcy5zaW0uc3RhcnROZXdHYW1lKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHdpcmVHYW1lcGxheUV2ZW50cyhzOiBTaW11bGF0aW9uU3RhdGUpOiB2b2lkIHtcbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi10YWJsZXMnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS50b2dnbGVUd2VsdmVUYWJsZXMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLWNsb3NlLXRhYmxlcycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc2ltLnRvZ2dsZVR3ZWx2ZVRhYmxlcyhmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1tdXRlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLmF1ZGlvLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc2ltLnNldE11dGVkRmxhZyhtdXRlZCk7XG4gICAgfSk7XG5cbiAgICBpZiAocy5waGFzZSA9PT0gJ2RyYWZ0aW5nJykge1xuICAgICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1wb2xpY3ktaWR4XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgdGhpcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihidG4uZGF0YXNldC5wb2xpY3lJZHgpO1xuICAgICAgICAgIHRoaXMuc2ltLnNlbGVjdFBvbGljeShpZHgpO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAocy5waGFzZSA9PT0gJ2Jsb2NrZWQnKSB7XG4gICAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1jb21wcm9taXNlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNpbS5yZXNvbHZlQmxvY2tlZCgnY29tcHJvbWlzZScpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1ieXBhc3MnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnJlc29sdmVCbG9ja2VkKCdieXBhc3MnKTtcbiAgICAgIH0pO1xuICAgICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4td2l0aGRyYXcnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLnJlc29sdmVCbG9ja2VkKCd3aXRoZHJhdycpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIGlmIChzLnBoYXNlID09PSAncmVzb2x2ZWQnKSB7XG4gICAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1uZXh0LXR1cm4nKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc2ltLm5leHRUdXJuKCk7XG4gICAgICB9KTtcbiAgICB9IGVsc2UgaWYgKHMucGhhc2UgPT09ICd0cmlhbCcpIHtcbiAgICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtdHJpYWwtaWR4XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgICAgY29uc3QgaWR4ID0gTnVtYmVyKGJ0bi5kYXRhc2V0LnRyaWFsSWR4KTtcbiAgICAgICAgICB0aGlzLnNpbS5yZXNvbHZlVHJpYWwoaWR4KTtcbiAgICAgICAgfSk7XG4gICAgICB9KTtcbiAgICB9XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1yZXN0YXJ0LWdhbWUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNpbS5zdGFydE5ld0dhbWUoKTtcbiAgICB9KTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUI7QUFBQTtBQUFBO0FBRUEsVUFBSSxNQUFNLE9BQU8sVUFBVTtBQUEzQixVQUNJLFNBQVM7QUFTYixlQUFTLFNBQVM7QUFBQSxNQUFDO0FBU25CLFVBQUksT0FBTyxRQUFRO0FBQ2pCLGVBQU8sWUFBWSx1QkFBTyxPQUFPLElBQUk7QUFNckMsWUFBSSxDQUFDLElBQUksT0FBTyxFQUFFLFVBQVcsVUFBUztBQUFBLE1BQ3hDO0FBV0EsZUFBUyxHQUFHLElBQUksU0FBUyxNQUFNO0FBQzdCLGFBQUssS0FBSztBQUNWLGFBQUssVUFBVTtBQUNmLGFBQUssT0FBTyxRQUFRO0FBQUEsTUFDdEI7QUFhQSxlQUFTLFlBQVksU0FBUyxPQUFPLElBQUksU0FBUyxNQUFNO0FBQ3RELFlBQUksT0FBTyxPQUFPLFlBQVk7QUFDNUIsZ0JBQU0sSUFBSSxVQUFVLGlDQUFpQztBQUFBLFFBQ3ZEO0FBRUEsWUFBSSxXQUFXLElBQUksR0FBRyxJQUFJLFdBQVcsU0FBUyxJQUFJLEdBQzlDLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUcsU0FBUSxRQUFRLEdBQUcsSUFBSSxVQUFVLFFBQVE7QUFBQSxpQkFDM0QsQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFFLEdBQUksU0FBUSxRQUFRLEdBQUcsRUFBRSxLQUFLLFFBQVE7QUFBQSxZQUNoRSxTQUFRLFFBQVEsR0FBRyxJQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsR0FBRyxRQUFRO0FBRTNELGVBQU87QUFBQSxNQUNUO0FBU0EsZUFBUyxXQUFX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TUFBTTtBQUN6QyxlQUFXLE1BQU0sSUFBSSxjQUFjLFlBQVksTUFBTSxFQUFFLElBQUksQ0FBQztBQUc1RCxlQUFXLE9BQU8sS0FBSyxTQUFTLE1BQU07QUFDcEMsaUJBQVcsUUFBUSxpQkFBaUIsb0JBQW9CLENBQUMsT0FBTztBQUM5RCxXQUFHLGVBQWU7QUFBQSxNQUNwQixDQUFDO0FBQUEsSUFDSCxDQUFDO0FBR0QsVUFBTSxTQUFxQjtBQUFBLE1BQ3pCLElBQUksUUFBUTtBQUNWLGNBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBTztBQUFBLFVBQ0wsUUFBUSxFQUFFO0FBQUEsVUFDVixPQUFPLEVBQUU7QUFBQSxVQUNULE9BQU8sRUFBRTtBQUFBLFVBQ1QsT0FBTyxFQUFFO0FBQUEsVUFDVCxNQUFNLEVBQUU7QUFBQSxVQUNSLFVBQVUsRUFBRTtBQUFBLFVBQ1osUUFBUSxFQUFFLEdBQUcsRUFBRSxPQUFPO0FBQUEsVUFDdEIsTUFBTSxFQUFFO0FBQUEsVUFDUixnQkFBZ0IsRUFBRTtBQUFBLFVBQ2xCLGlCQUFpQixFQUFFO0FBQUEsVUFDbkIsUUFBUSxFQUFFLFFBQVEsUUFBUTtBQUFBLFVBQzFCLFFBQVEsRUFBRSxNQUFNLEVBQUUsTUFBTSxnQkFBZ0IsRUFBRSxlQUFlO0FBQUEsUUFDM0Q7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLGNBQU0sU0FBUyxJQUFJO0FBQ25CLGNBQU0sUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxNQUFNLENBQUM7QUFDdEQsaUJBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxLQUFLO0FBQzlCLGNBQUksS0FBSyxNQUFNO0FBQUEsUUFDakI7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxVQUFVLElBQUk7QUFBQSxNQUNwQjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksVUFBVSxLQUFLO0FBQUEsTUFDckI7QUFBQSxNQUNBLGVBQWU7QUFDYixZQUFJLGFBQWE7QUFBQSxNQUNuQjtBQUFBLE1BQ0EsYUFBYSxPQUFlO0FBQzFCLFlBQUksYUFBYSxLQUFLO0FBQUEsTUFDeEI7QUFBQSxNQUNBLGVBQWUsUUFBUTtBQUNyQixZQUFJLGVBQWUsTUFBTTtBQUFBLE1BQzNCO0FBQUEsTUFDQSxXQUFXO0FBQ1QsWUFBSSxTQUFTO0FBQUEsTUFDZjtBQUFBLE1BQ0EsYUFBYSxhQUFxQjtBQUNoQyxZQUFJLGFBQWEsV0FBVztBQUFBLE1BQzlCO0FBQUEsTUFDQSxtQkFBbUIsTUFBZ0I7QUFDakMsWUFBSSxtQkFBbUIsSUFBSTtBQUFBLE1BQzdCO0FBQUEsSUFDRjtBQUVBLFdBQU8sT0FBTztBQUFBLEVBQ2hCO0FBRUEsTUFBSSxTQUFTLGVBQWUsV0FBVztBQUNyQyxhQUFTLGlCQUFpQixvQkFBb0IsU0FBUztBQUFBLEVBQ3pELE9BQU87QUFDTCxjQUFVO0FBQUEsRUFDWjsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIkV2ZW50RW1pdHRlciIsICJQaGFzZXIiXQp9Cg==
