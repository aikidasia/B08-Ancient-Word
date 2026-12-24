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

  // ../tmp/pf-build-phaser-shim-4NTfIj/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-4NTfIj/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/provinces.ts
  var PROVINCE_ORDER = [
    "italia",
    "gallia",
    "hispania",
    "britannia",
    "africa",
    "illyricum"
  ];
  var PROVINCE_CONFIGS = {
    italia: {
      id: "italia",
      name: "Italia",
      subtitle: "Imperial Seat of Ravenna",
      nx: 0.562,
      ny: 0.545,
      neighbors: ["gallia", "illyricum", "africa"],
      baseTax: 52,
      baseUpkeep: 24,
      initialLoyalty: 82,
      initialThreat: 18,
      isFrontier: false,
      polygon: [
        [0.495, 0.435],
        [0.555, 0.415],
        [0.595, 0.495],
        [0.648, 0.605],
        [0.618, 0.688],
        [0.552, 0.695],
        [0.515, 0.545],
        [0.488, 0.478]
      ]
    },
    gallia: {
      id: "gallia",
      name: "Gallia",
      subtitle: "Rhine Frontier Shield",
      nx: 0.365,
      ny: 0.375,
      neighbors: ["britannia", "hispania", "italia"],
      baseTax: 44,
      baseUpkeep: 28,
      initialLoyalty: 66,
      initialThreat: 44,
      isFrontier: true,
      polygon: [
        [0.245, 0.305],
        [0.375, 0.245],
        [0.468, 0.285],
        [0.455, 0.455],
        [0.372, 0.505],
        [0.285, 0.485]
      ]
    },
    hispania: {
      id: "hispania",
      name: "Hispania",
      subtitle: "Silver Mines & Estates",
      nx: 0.242,
      ny: 0.625,
      neighbors: ["gallia", "africa"],
      baseTax: 42,
      baseUpkeep: 16,
      initialLoyalty: 76,
      initialThreat: 16,
      isFrontier: false,
      polygon: [
        [0.155, 0.505],
        [0.345, 0.525],
        [0.335, 0.665],
        [0.215, 0.765],
        [0.145, 0.705]
      ]
    },
    britannia: {
      id: "britannia",
      name: "Britannia",
      subtitle: "Far Northern Wall",
      nx: 0.292,
      ny: 0.165,
      neighbors: ["gallia"],
      baseTax: 26,
      baseUpkeep: 22,
      initialLoyalty: 54,
      initialThreat: 38,
      isFrontier: true,
      polygon: [
        [0.228, 0.045],
        [0.338, 0.055],
        [0.362, 0.205],
        [0.232, 0.235]
      ]
    },
    africa: {
      id: "africa",
      name: "Africa",
      subtitle: "Granary of the West",
      nx: 0.452,
      ny: 0.835,
      neighbors: ["hispania", "italia"],
      baseTax: 58,
      baseUpkeep: 18,
      initialLoyalty: 72,
      initialThreat: 22,
      isFrontier: false,
      polygon: [
        [0.185, 0.795],
        [0.525, 0.745],
        [0.568, 0.925],
        [0.175, 0.955]
      ]
    },
    illyricum: {
      id: "illyricum",
      name: "Illyricum",
      subtitle: "Danube Gateway",
      nx: 0.648,
      ny: 0.482,
      neighbors: ["italia"],
      baseTax: 32,
      baseUpkeep: 26,
      initialLoyalty: 58,
      initialThreat: 52,
      isFrontier: true,
      polygon: [
        [0.578, 0.375],
        [0.705, 0.385],
        [0.735, 0.575],
        [0.645, 0.595],
        [0.585, 0.465]
      ]
    }
  };

  // src/scenes/MapScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var MapScene = class extends import_phaser.default.Scene {
    sim;
    mapImage;
    territoryGfx;
    roadsGfx;
    vignetteGfx;
    dustMotes = [];
    visuals = /* @__PURE__ */ new Map();
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    elapsed = 0;
    // Bound listener refs for clean shutdown
    onStateChangedBound;
    onMapToastBound;
    onCameraShakeBound;
    onResizeBound;
    constructor() {
      super({ key: "MapScene" });
    }
    setSimulation(sim) {
      this.sim = sim;
    }
    preload() {
      this.load.image("empire_map", "assets/backgrounds/empire_map.png");
      this.load.image("imperial_eagle", "assets/sprites/imperial_eagle.png");
      this.load.image("rebel_standard", "assets/sprites/rebel_standard.png");
      this.load.image("frontier_raiders", "assets/sprites/frontier_raiders.png");
      this.load.image("silver_coin", "assets/sprites/silver_coin.png");
    }
    create() {
      this.elapsed = 0;
      this.visuals.clear();
      this.dustMotes = [];
      this.mapImage = this.add.image(0, 0, "empire_map").setOrigin(0, 0).setDepth(0);
      this.territoryGfx = this.add.graphics().setDepth(2);
      this.roadsGfx = this.add.graphics().setDepth(3);
      for (const id of PROVINCE_ORDER) {
        this.createProvinceVisual(id);
      }
      this.vignetteGfx = this.add.graphics().setDepth(20);
      for (let i = 0; i < 24; i++) {
        const mote = this.add.circle(
          import_phaser.default.Math.Between(40, this.scale.width - 40),
          import_phaser.default.Math.Between(40, this.scale.height - 40),
          import_phaser.default.Math.FloatBetween(1.2, 2.8),
          13938487,
          import_phaser.default.Math.FloatBetween(0.08, 0.25)
        ).setDepth(21);
        this.dustMotes.push({
          sprite: mote,
          vx: import_phaser.default.Math.FloatBetween(-6, 6),
          vy: import_phaser.default.Math.FloatBetween(-9, -2),
          phase: import_phaser.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      this.onStateChangedBound = (s) => this.syncFromState(s);
      this.onMapToastBound = (t) => this.spawnFloatingToast(t);
      this.onCameraShakeBound = (intensity) => this.cameras.main.shake(220, intensity);
      this.onResizeBound = () => this.layoutMap();
      if (this.sim) {
        this.sim.on("stateChanged", this.onStateChangedBound);
        this.sim.on("mapToast", this.onMapToastBound);
        this.sim.on("cameraShake", this.onCameraShakeBound);
      }
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        this.scale.off("resize", this.onResizeBound);
        if (this.sim) {
          this.sim.off("stateChanged", this.onStateChangedBound);
          this.sim.off("mapToast", this.onMapToastBound);
          this.sim.off("cameraShake", this.onCameraShakeBound);
        }
      });
      this.layoutMap();
      if (this.sim) {
        this.syncFromState(this.sim.state);
      }
    }
    createProvinceVisual(id) {
      const cfg = PROVINCE_CONFIGS[id];
      const container = this.add.container(0, 0).setDepth(10);
      const ring = this.add.circle(0, 0, 32, 13938487, 0.16);
      ring.setStrokeStyle(3, 13938487, 0.95);
      const token = this.add.image(0, 0, "imperial_eagle").setDisplaySize(54, 54);
      token.setInteractive({ useHandCursor: true });
      token.on("pointerdown", () => {
        if (this.sim && this.sim.state.screen === "playing" && !this.sim.state.activeCrisis) {
          this.sim.selectProvince(id);
        }
      });
      const raiderBadge = this.add.image(24, -22, "frontier_raiders").setDisplaySize(28, 28).setVisible(false);
      const plaqueBg = this.add.rectangle(0, 36, 106, 24, 1970470, 0.92);
      plaqueBg.setStrokeStyle(1.5, 12951641, 0.9);
      plaqueBg.setInteractive({ useHandCursor: true });
      plaqueBg.on("pointerdown", () => {
        if (this.sim && this.sim.state.screen === "playing" && !this.sim.state.activeCrisis) {
          this.sim.selectProvince(id);
        }
      });
      const nameText = this.add.text(-5, 33, cfg.name.toUpperCase(), {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#E8DCC4"
      }).setOrigin(0.5, 0.5);
      const loyaltyTrack = this.add.rectangle(0, 44, 88, 4, 3877444, 0.95);
      const loyaltyFill = this.add.rectangle(-44, 44, 88, 4, 5878663, 1).setOrigin(0, 0.5);
      const econPip = this.add.circle(44, 33, 4.5, 13938487, 1);
      econPip.setStrokeStyle(1, 1970470, 1);
      container.add([
        ring,
        token,
        raiderBadge,
        plaqueBg,
        nameText,
        loyaltyTrack,
        loyaltyFill,
        econPip
      ]);
      this.visuals.set(id, {
        id,
        container,
        ring,
        token,
        raiderBadge,
        plaqueBg,
        nameText,
        loyaltyFill,
        econPip
      });
    }
    layoutMap() {
      const vw = this.scale.width;
      const vh = this.scale.height;
      const isCompact = vw <= 920 || vh <= 520;
      const topPad = isCompact ? 48 : 62;
      const rightPad = isCompact ? 256 : 318;
      const availW = Math.max(320, vw - rightPad);
      const availH = Math.max(240, vh - topPad);
      const scaleX = availW / (2048 * 0.72);
      const scaleY = availH / 1024;
      const scale = Math.max(Math.min(scaleX, scaleY), Math.max(vw / 2048, vh / 1024) * 0.95);
      const mapW = 2048 * scale;
      const mapH = 1024 * scale;
      const targetCenterX = availW * 0.5;
      const targetCenterY = topPad + availH * 0.5;
      let mapX = targetCenterX - mapW * 0.43;
      let mapY = targetCenterY - mapH * 0.5;
      mapX = Math.min(0, Math.max(vw - mapW, mapX));
      mapY = Math.min(topPad * 0.3, Math.max(vh - mapH, mapY));
      this.mapRect = { x: mapX, y: mapY, w: mapW, h: mapH };
      this.mapImage.setPosition(mapX, mapY).setDisplaySize(mapW, mapH);
      const tokenScale = import_phaser.default.Math.Clamp(Math.min(availW, availH) / 680, 0.72, 1.05);
      for (const id of PROVINCE_ORDER) {
        const cfg = PROVINCE_CONFIGS[id];
        const vis = this.visuals.get(id);
        if (!vis) continue;
        vis.container.setPosition(mapX + cfg.nx * mapW, mapY + cfg.ny * mapH);
        vis.container.setScale(tokenScale);
      }
      this.vignetteGfx.clear();
      this.vignetteGfx.fillStyle(1313306, 0.34);
      this.vignetteGfx.fillRect(0, 0, vw, topPad);
      this.vignetteGfx.lineStyle(3, 12951641, 0.35);
      this.vignetteGfx.strokeRect(2, topPad, vw - 4, vh - topPad - 2);
      if (this.sim) {
        this.redrawTerritoriesAndRoads(this.sim.state);
      }
    }
    syncFromState(state) {
      this.redrawTerritoriesAndRoads(state);
      for (const id of PROVINCE_ORDER) {
        const p = state.provinces[id];
        const vis = this.visuals.get(id);
        if (!vis) continue;
        const isSelected = state.selectedProvince === id && state.screen === "playing";
        vis.ring.setVisible(isSelected || p.seceded);
        if (p.seceded) {
          vis.ring.setStrokeStyle(3, 13123135, 0.95);
          vis.ring.setFillStyle(10365483, isSelected ? 0.3 : 0.16);
        } else {
          vis.ring.setStrokeStyle(3, 13938487, 0.98);
          vis.ring.setFillStyle(13938487, 0.18);
        }
        const targetKey = p.seceded ? "rebel_standard" : "imperial_eagle";
        if (vis.token.texture.key !== targetKey) {
          vis.token.setTexture(targetKey).setDisplaySize(54, 54);
        }
        vis.raiderBadge.setVisible(!p.seceded && p.threat >= 50);
        vis.plaqueBg.setStrokeStyle(
          isSelected ? 2.5 : 1.5,
          p.seceded ? 13123135 : isSelected ? 16768888 : 12951641,
          1
        );
        const pct = import_phaser.default.Math.Clamp(p.loyalty / 100, 0, 1);
        vis.loyaltyFill.width = Math.max(2, Math.round(88 * pct));
        const barColor = p.seceded ? 13123135 : p.loyalty >= 60 ? 5878663 : p.loyalty >= 30 ? 13938487 : 13123135;
        vis.loyaltyFill.setFillStyle(barColor, 1);
        const econColor = p.economicState === "coinage" ? 13938487 : p.economicState === "strained" ? 14719546 : 13123135;
        vis.econPip.setFillStyle(econColor, 1);
      }
    }
    redrawTerritoriesAndRoads(state) {
      this.territoryGfx.clear();
      this.roadsGfx.clear();
      const { x, y, w, h } = this.mapRect;
      for (const id of PROVINCE_ORDER) {
        const cfg = PROVINCE_CONFIGS[id];
        const p = state.provinces[id];
        const isSelected = state.selectedProvince === id && state.screen === "playing";
        const fillColor = p.seceded ? 10365483 : isSelected ? 4859205 : 3021366;
        const fillAlpha = p.seceded ? 0.28 : isSelected ? 0.22 : 0.1;
        const lineColor = p.seceded ? 13123135 : isSelected ? 13938487 : 12951641;
        const lineAlpha = p.seceded ? 0.72 : isSelected ? 0.75 : 0.28;
        this.territoryGfx.fillStyle(fillColor, fillAlpha);
        this.territoryGfx.lineStyle(isSelected ? 2.5 : 1.5, lineColor, lineAlpha);
        this.territoryGfx.beginPath();
        cfg.polygon.forEach(([px, py], idx) => {
          const sx = x + px * w;
          const sy = y + py * h;
          if (idx === 0) this.territoryGfx.moveTo(sx, sy);
          else this.territoryGfx.lineTo(sx, sy);
        });
        this.territoryGfx.closePath();
        this.territoryGfx.fillPath();
        this.territoryGfx.strokePath();
      }
      const drawn = /* @__PURE__ */ new Set();
      for (const id of PROVINCE_ORDER) {
        const cfg = PROVINCE_CONFIGS[id];
        const p1 = state.provinces[id];
        for (const nid of cfg.neighbors) {
          const key = [id, nid].sort().join("-");
          if (drawn.has(key)) continue;
          drawn.add(key);
          const ncfg = PROVINCE_CONFIGS[nid];
          const p2 = state.provinces[nid];
          const severed = p1.seceded || p2.seceded;
          this.roadsGfx.lineStyle(
            severed ? 2.5 : 2,
            severed ? 13123135 : 12951641,
            severed ? 0.7 : 0.45
          );
          this.roadsGfx.beginPath();
          this.roadsGfx.moveTo(x + cfg.nx * w, y + cfg.ny * h);
          this.roadsGfx.lineTo(x + ncfg.nx * w, y + ncfg.ny * h);
          this.roadsGfx.strokePath();
        }
      }
    }
    spawnFloatingToast(toast) {
      const vis = this.visuals.get(toast.provinceId);
      if (!vis) return;
      const label = this.add.text(vis.container.x, vis.container.y - 34, toast.text, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: toast.color,
        stroke: "#140A1A",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(30);
      this.tweens.add({
        targets: label,
        y: label.y - 36,
        alpha: 0,
        duration: 1250,
        ease: "Cubic.Out",
        onComplete: () => label.destroy()
      });
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.elapsed += dt;
      const pulse = 1 + Math.sin(this.elapsed * 3.6) * 0.08;
      const baseRaiderScale = 28 / 256;
      const raiderPulse = baseRaiderScale * (0.96 + Math.sin(this.elapsed * 5) * 0.08);
      for (const vis of this.visuals.values()) {
        if (vis.ring.visible) {
          vis.ring.setScale(pulse);
        }
        if (vis.raiderBadge.visible) {
          vis.raiderBadge.setScale(raiderPulse);
        }
      }
      const vw = this.scale.width;
      const vh = this.scale.height;
      for (const m of this.dustMotes) {
        m.sprite.x += (m.vx + Math.sin(this.elapsed + m.phase) * 4) * dt;
        m.sprite.y += m.vy * dt;
        if (m.sprite.y < -10) {
          m.sprite.y = vh + 10;
          m.sprite.x = import_phaser.default.Math.Between(20, Math.max(40, vw - 20));
        }
        if (m.sprite.x < -10) m.sprite.x = vw + 10;
        if (m.sprite.x > vw + 10) m.sprite.x = -10;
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
  var WarRoomAudio = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.36,
        sfxVolume: 0.65,
        muteStorageKey: "twilight_of_ravenna_muted",
        defaultSfxMinGapMs: 40
      });
    }
    async initAndUnlock() {
      this.audio.unlock();
      if (!this.loaded) {
        this.loaded = true;
        await this.audio.load({
          bgm: "assets/audio/ravenna_theme.mp3",
          wax_click: "assets/audio/wax_click.wav",
          coin_clink: "assets/audio/coin_clink.wav",
          debase_forge: "assets/audio/debase_forge.wav",
          parchment: "assets/audio/parchment.wav",
          crisis_horn: "assets/audio/crisis_horn.wav",
          rebel_drum: "assets/audio/rebel_drum.wav",
          season_advance: "assets/audio/season_advance.wav",
          victory_fanfare: "assets/audio/victory_fanfare.wav"
        });
      }
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.36, fadeMs: 900 });
      }
    }
    playSfx(key, volume = 0.7) {
      this.audio.unlock();
      if (!this.loaded) {
        void this.initAndUnlock();
        return;
      }
      this.audio.playSfx(key, { volume, jitter: 0.04 });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    dispose() {
      this.audio.dispose();
    }
  };

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/events.ts
  var clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  var CRISIS_EVENTS = [
    {
      id: "danube_goths",
      title: "Gothic Confederation at the Danube",
      provinceId: "illyricum",
      description: "Envoys of the Gothic confederation ride to Ravenna, demanding gold subsidies or fertile estates along the Illyrian frontier before winter.",
      choices: [
        {
          label: "Pay Annual Gold Tribute",
          effectSummary: "Treasury -60 \u2022 Illyricum Threat -28 \u2022 Stability +3",
          apply: (s) => {
            s.treasury -= 60;
            s.provinces.illyricum.threat = clamp(s.provinces.illyricum.threat - 28, 0, 100);
            s.stability = clamp(s.stability + 3, 0, 100);
            return "Gold chests quiet the Danube chieftains for now.";
          }
        },
        {
          label: "Settle Them as Foederati Allies",
          effectSummary: "Illyricum Threat -20 \u2022 Illyricum Loyalty -12 \u2022 Mercenary Reliance +12",
          apply: (s) => {
            s.provinces.illyricum.threat = clamp(s.provinces.illyricum.threat - 20, 0, 100);
            s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty - 12, 0, 100);
            s.mercenaryReliance = clamp(s.mercenaryReliance + 12, 0, 100);
            return "Federate warriors guard the passes, though Roman garrisons grumble.";
          }
        },
        {
          label: "Refuse & Fortify the Passes",
          effectSummary: "Treasury -25 \u2022 Illyricum Threat +14 \u2022 Loyalty +8",
          apply: (s) => {
            s.treasury -= 25;
            s.provinces.illyricum.threat = clamp(s.provinces.illyricum.threat + 14, 0, 100);
            s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty + 8, 0, 100);
            return "The legions cheer Imperial resolve, bracing for border raids.";
          }
        }
      ]
    },
    {
      id: "rhine_crossing",
      title: "Frozen Rhine Crossing",
      provinceId: "gallia",
      description: "A bitter freeze has bridged the Rhine. Migrating warbands pour into Gallia, burning villas and scattering tax collectors.",
      choices: [
        {
          label: "Dispatch Ravenna Field Army",
          effectSummary: "Treasury -55 \u2022 Gallia Threat -24 \u2022 Italia Loyalty -6",
          apply: (s) => {
            s.treasury -= 55;
            s.provinces.gallia.threat = clamp(s.provinces.gallia.threat - 24, 0, 100);
            s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty - 6, 0, 100);
            return "The comitatenses drive raiders back across the Rhine.";
          }
        },
        {
          label: "Recall Legions from Britannia",
          effectSummary: "Gallia Threat -22 \u2022 Britannia Loyalty -22 \u2022 Britannia Threat +15",
          apply: (s) => {
            s.provinces.gallia.threat = clamp(s.provinces.gallia.threat - 22, 0, 100);
            s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty - 22, 0, 100);
            s.provinces.britannia.threat = clamp(s.provinces.britannia.threat + 15, 0, 100);
            return "Gallia holds, but abandoned garrisons in Britannia whisper of secession.";
          }
        },
        {
          label: "Let Local Estates Fend for Themselves",
          effectSummary: "Gallia Loyalty -14 \u2022 Gallia Threat +12 \u2022 Stability -5",
          apply: (s) => {
            s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 14, 0, 100);
            s.provinces.gallia.threat = clamp(s.provinces.gallia.threat + 12, 0, 100);
            s.stability = clamp(s.stability - 5, 0, 100);
            return "Gallic nobles fortify private estates and withhold Imperial taxes.";
          }
        }
      ]
    },
    {
      id: "carthage_grain",
      title: "Carthage Grain Fleet Stalled",
      provinceId: "africa",
      description: "North African governors hold back the grain ships bound for Rome, protesting harsh levies and debased silver coins.",
      choices: [
        {
          label: "Grant Tax Relief in Africa",
          effectSummary: "Africa Tax -> Low \u2022 Africa Loyalty +18 \u2022 Stability +4",
          apply: (s) => {
            s.provinces.africa.taxLevel = "low";
            s.provinces.africa.loyalty = clamp(s.provinces.africa.loyalty + 18, 0, 100);
            s.stability = clamp(s.stability + 4, 0, 100);
            return "Grain sails again for Ostia, easing bread riots in Italia.";
          }
        },
        {
          label: "Pay Merchants in Pure Gold Solidi",
          effectSummary: "Treasury -50 \u2022 Inflation -5% \u2022 Africa Loyalty +10",
          apply: (s) => {
            s.treasury -= 50;
            s.inflation = clamp(s.inflation - 5, 5, 100);
            s.provinces.africa.loyalty = clamp(s.provinces.africa.loyalty + 10, 0, 100);
            return "Trusted gold restores confidence along the Carthage docks.";
          }
        },
        {
          label: "Seize Senatorial Granaries by Force",
          effectSummary: "Treasury +30 \u2022 Africa Loyalty -18 \u2022 Stability -6",
          apply: (s) => {
            s.treasury += 30;
            s.provinces.africa.loyalty = clamp(s.provinces.africa.loyalty - 18, 0, 100);
            s.stability = clamp(s.stability - 6, 0, 100);
            return "The fleet sails under armed guard, leaving bitter resentment in Africa.";
          }
        }
      ]
    },
    {
      id: "silver_mines",
      title: "Hispanian Silver Mines Flooding",
      provinceId: "hispania",
      description: "Water has flooded the deep shafts of Hispania. Without fresh silver bullion, the imperial mints cannot strike pure coinage.",
      choices: [
        {
          label: "Fund Hydraulic Drainage Works",
          effectSummary: "Treasury -55 \u2022 Coin Silver +6% \u2022 Inflation -5%",
          apply: (s) => {
            s.treasury -= 55;
            s.silverContent = clamp(s.silverContent + 6, 10, 100);
            s.inflation = clamp(s.inflation - 5, 5, 100);
            return "Roman engineers clear the shafts, restoring pure silver bullion.";
          }
        },
        {
          label: "Blend Copper into the Mint",
          effectSummary: "Treasury +75 \u2022 Coin Silver -8% \u2022 Inflation +10%",
          apply: (s) => {
            s.treasury += 75;
            s.silverContent = clamp(s.silverContent - 8, 10, 100);
            s.inflation = clamp(s.inflation + 10, 5, 100);
            return "Copper-core coins fill the coffers, but merchants immediately raise prices.";
          }
        }
      ]
    },
    {
      id: "britannia_usurper",
      title: "Purple Cloak in Britannia",
      provinceId: "britannia",
      description: "Disgruntled legions along the northern wall have acclaimed their commander Augustus, threatening to cross the Channel.",
      choices: [
        {
          label: "Send Gold Donative to Loyal Tribunes",
          effectSummary: "Treasury -60 \u2022 Britannia Loyalty +22 \u2022 Stability +3",
          apply: (s) => {
            s.treasury -= 60;
            s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty + 22, 0, 100);
            s.stability = clamp(s.stability + 3, 0, 100);
            return "Loyal officers arrest the pretender before his fleet can sail.";
          }
        },
        {
          label: "Negotiate Autonomous Command",
          effectSummary: "Britannia Loyalty +10 \u2022 Stability -6 \u2022 Gallia Loyalty -6",
          apply: (s) => {
            s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty + 10, 0, 100);
            s.stability = clamp(s.stability - 6, 0, 100);
            s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 6, 0, 100);
            return "A fragile truce holds, though imperial authority weakens in the West.";
          }
        },
        {
          label: "Condemn the Pretender Publicly",
          effectSummary: "Britannia Loyalty -20 \u2022 Italia Loyalty +6 \u2022 Stability -4",
          apply: (s) => {
            s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty - 20, 0, 100);
            s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty + 6, 0, 100);
            s.stability = clamp(s.stability - 4, 0, 100);
            return "Ravenna refuses compromise; British garrisons edge toward open revolt.";
          }
        }
      ]
    },
    {
      id: "palace_succession",
      title: "Succession Intrigue in Ravenna",
      provinceId: "italia",
      description: "Rival court factions contest the regency inside the palace marshes. Rumors of a palace coup shake provincial governors.",
      choices: [
        {
          label: "Pay Palatine Guard Donative",
          effectSummary: "Treasury -50 \u2022 Stability +10 \u2022 Italia Loyalty +10",
          apply: (s) => {
            s.treasury -= 50;
            s.stability = clamp(s.stability + 10, 0, 100);
            s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty + 10, 0, 100);
            return "Silver donatives secure the Palatine guards and silence court intrigue.";
          }
        },
        {
          label: "Purge Rival Courtiers",
          effectSummary: "Stability +4 \u2022 All Frontier Loyalty -7",
          apply: (s) => {
            s.stability = clamp(s.stability + 4, 0, 100);
            s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 7, 0, 100);
            s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty - 7, 0, 100);
            s.provinces.britannia.loyalty = clamp(s.provinces.britannia.loyalty - 7, 0, 100);
            return "Order returns to Ravenna, but frontier generals fear they are next.";
          }
        }
      ]
    },
    {
      id: "barter_markets",
      title: "Cities Abandon Silver Coinage",
      description: "Merchants in major markets refuse thin imperial silver, demanding grain, olive oil, and cloth in direct barter instead.",
      choices: [
        {
          label: "Recall & Restrike Pure Siliquae",
          effectSummary: "Treasury -70 \u2022 Coin Silver +10% \u2022 Inflation -12%",
          apply: (s) => {
            s.treasury -= 70;
            s.silverContent = clamp(s.silverContent + 10, 10, 100);
            s.inflation = clamp(s.inflation - 12, 5, 100);
            return "Fresh silver coinage revives urban markets across the West.";
          }
        },
        {
          label: "Accept Taxes in Kind (Grain & Cloaks)",
          effectSummary: "Treasury +20 \u2022 Inflation +6% \u2022 Stability -3",
          apply: (s) => {
            s.treasury += 20;
            s.inflation = clamp(s.inflation + 6, 5, 100);
            s.stability = clamp(s.stability - 3, 0, 100);
            return "Wagons of grain feed troops, but cash tax receipts shrink further.";
          }
        }
      ]
    },
    {
      id: "mercenary_arrears",
      title: "Mercenary Foederati Demand Arrears",
      provinceId: "gallia",
      description: "Hired frontier cavalry refuse to march until paid in unclipped gold, threatening to plunder the towns they were hired to protect.",
      choices: [
        {
          label: "Pay Full Gold Arrears",
          effectSummary: "Treasury -65 \u2022 Gallia Threat -15 \u2022 Mercenary Reliance -10",
          apply: (s) => {
            s.treasury -= 65;
            s.provinces.gallia.threat = clamp(s.provinces.gallia.threat - 15, 0, 100);
            s.mercenaryReliance = clamp(s.mercenaryReliance - 10, 0, 100);
            return "Paid in full, the horsemen return to patrolling the frontier.";
          }
        },
        {
          label: "Grant Them Abandoned Frontier Farms",
          effectSummary: "Gallia Loyalty -14 \u2022 Illyricum Loyalty -8 \u2022 Stability -4",
          apply: (s) => {
            s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 14, 0, 100);
            s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty - 8, 0, 100);
            s.stability = clamp(s.stability - 4, 0, 100);
            return "Land grants avert mutiny, but local taxpayers resent the new lords.";
          }
        },
        {
          label: "Refuse Their Demands",
          effectSummary: "Gallia Threat +20 \u2022 Gallia Loyalty -10 \u2022 Stability -5",
          apply: (s) => {
            s.provinces.gallia.threat = clamp(s.provinces.gallia.threat + 20, 0, 100);
            s.provinces.gallia.loyalty = clamp(s.provinces.gallia.loyalty - 10, 0, 100);
            s.stability = clamp(s.stability - 5, 0, 100);
            return "Enraged mercenaries raid Gallic supply depots along the roads.";
          }
        }
      ]
    },
    {
      id: "po_famine",
      title: "Blight in the Po Valley",
      provinceId: "italia",
      description: "Unseasonal floods ruin harvests across northern Italia. Refugees crowd Ravenna demanding imperial bread.",
      choices: [
        {
          label: "Open Imperial Emergency Granaries",
          effectSummary: "Treasury -45 \u2022 Italia Loyalty +14 \u2022 Stability +6",
          apply: (s) => {
            s.treasury -= 45;
            s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty + 14, 0, 100);
            s.stability = clamp(s.stability + 6, 0, 100);
            return "Imperial relief calms the crowds and honors the purple.";
          }
        },
        {
          label: "Levy Emergency Grain from Hispania",
          effectSummary: "Hispania Loyalty -14 \u2022 Italia Loyalty +6",
          apply: (s) => {
            s.provinces.hispania.loyalty = clamp(s.provinces.hispania.loyalty - 14, 0, 100);
            s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty + 6, 0, 100);
            return "Hispanian convoys feed Ravenna at the cost of Iberian goodwill.";
          }
        }
      ]
    },
    {
      id: "senate_levy",
      title: "Senators Resist War Contribution",
      provinceId: "italia",
      description: "Wealthy Roman senators shelter their gold on country estates while frontier garrisons beg for pay.",
      choices: [
        {
          label: "Enforce Imperial Wealth Levy",
          effectSummary: "Treasury +85 \u2022 Italia Loyalty -10 \u2022 Stability -5",
          apply: (s) => {
            s.treasury += 85;
            s.provinces.italia.loyalty = clamp(s.provinces.italia.loyalty - 10, 0, 100);
            s.stability = clamp(s.stability - 5, 0, 100);
            return "Tax agents collect chestfuls of gold from reluctant senators.";
          }
        },
        {
          label: "Offer Honors for Voluntary Loans",
          effectSummary: "Treasury +40 \u2022 Stability +4",
          apply: (s) => {
            s.treasury += 40;
            s.stability = clamp(s.stability + 4, 0, 100);
            return "A modest sum arrives in exchange for honorary consulships.";
          }
        }
      ]
    },
    {
      id: "pyrenees_raids",
      title: "Confederate Warbands Eye Hispania",
      provinceId: "hispania",
      description: "Fast-moving confederate columns probe the Pyrenees passes, threatening Hispania\u2019s unguarded cities and silver mines.",
      choices: [
        {
          label: "Fortify the Pyrenees Passes",
          effectSummary: "Treasury -45 \u2022 Hispania Threat -16 \u2022 Hispania Loyalty +10",
          apply: (s) => {
            s.treasury -= 45;
            s.provinces.hispania.threat = clamp(s.provinces.hispania.threat - 16, 0, 100);
            s.provinces.hispania.loyalty = clamp(s.provinces.hispania.loyalty + 10, 0, 100);
            return "Mountain garrisons seal the passes before raiders can descend.";
          }
        },
        {
          label: "Pay Safe-Passage Ransom",
          effectSummary: "Treasury -30 \u2022 Hispania Threat +8 \u2022 Inflation +4%",
          apply: (s) => {
            s.treasury -= 30;
            s.provinces.hispania.threat = clamp(s.provinces.hispania.threat + 8, 0, 100);
            s.inflation = clamp(s.inflation + 4, 5, 100);
            return "Gold buys a brief pause, though warbands linger near the passes.";
          }
        }
      ]
    },
    {
      id: "eastern_envoy",
      title: "Envoy from Constantinople",
      description: "The Eastern Court offers an emergency shipment of gold solidi\u2014if Ravenna cedes border customs along Illyricum.",
      choices: [
        {
          label: "Accept Eastern Gold Shipment",
          effectSummary: "Treasury +95 \u2022 Illyricum Loyalty -12 \u2022 Stability -3",
          apply: (s) => {
            s.treasury += 95;
            s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty - 12, 0, 100);
            s.stability = clamp(s.stability - 3, 0, 100);
            return "Constantinople\u2019s solidi refill the Ravenna treasury.";
          }
        },
        {
          label: "Decline & Assert Western Sovereignty",
          effectSummary: "Stability +7 \u2022 Illyricum Loyalty +8",
          apply: (s) => {
            s.stability = clamp(s.stability + 7, 0, 100);
            s.provinces.illyricum.loyalty = clamp(s.provinces.illyricum.loyalty + 8, 0, 100);
            return "Provincial governors applaud Ravenna\u2019s proud independence.";
          }
        }
      ]
    }
  ];

  // src/systems/simulation.ts
  var SEASONS = ["Spring", "Summer", "Autumn", "Winter"];
  var MAX_SEASONS = 16;
  var clamp2 = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  var ImperialSimulation = class extends eventemitter3_default {
    state;
    constructor() {
      super();
      this.state = this.createInitialState("title");
    }
    createInitialState(screen) {
      const provinces = {};
      for (const id of PROVINCE_ORDER) {
        const cfg = PROVINCE_CONFIGS[id];
        provinces[id] = {
          id,
          name: cfg.name,
          subtitle: cfg.subtitle,
          taxLevel: "normal",
          loyalty: cfg.initialLoyalty,
          threat: cfg.initialThreat,
          seceded: false,
          rebelStrength: 0,
          economicState: "coinage",
          reinforcedThisSeason: false,
          bribedThisSeason: false,
          subversionProgress: 0
        };
      }
      return {
        screen,
        seasonIndex: 0,
        maxSeasons: MAX_SEASONS,
        year: 395,
        seasonName: "Spring",
        treasury: 220,
        silverContent: 75,
        inflation: 22,
        stability: 78,
        mercenaryReliance: 15,
        debasedThisSeason: false,
        mercenariesThisSeason: false,
        selectedProvince: "italia",
        provinces,
        activeCrisis: null,
        usedEventIds: [],
        lastMessage: "Spring 395 AD: Inspect any Western province to set taxes, reinforce garrisons, or answer frontier threats.",
        lastMessageAlert: false,
        victory: false,
        endReason: "",
        score: 0
      };
    }
    startGame() {
      this.state = this.createInitialState("playing");
      this.recomputeEconomicStates();
      this.updateScore();
      this.emit("sound", "parchment");
      this.emit("stateChanged", this.state);
    }
    restart() {
      this.startGame();
    }
    selectProvince(id) {
      if (this.state.selectedProvince === id) return;
      this.state.selectedProvince = id;
      this.emit("sound", "wax_click");
      this.emit("stateChanged", this.state);
    }
    getProvinceTaxYield(p) {
      if (p.seceded) return 0;
      const cfg = PROVINCE_CONFIGS[p.id];
      const taxMult = p.taxLevel === "low" ? 0.65 : p.taxLevel === "high" ? 1.4 : 1;
      const econMult = p.economicState === "coinage" ? 1 : p.economicState === "strained" ? 0.72 : 0.35;
      const threatPenalty = Math.max(0.5, 1 - p.threat * 4e-3);
      return Math.round(cfg.baseTax * taxMult * econMult * threatPenalty);
    }
    getProjectedNetIncome() {
      let income = 0;
      let upkeep = 0;
      for (const id of PROVINCE_ORDER) {
        const p = this.state.provinces[id];
        const cfg = PROVINCE_CONFIGS[id];
        if (!p.seceded) {
          income += this.getProvinceTaxYield(p);
          upkeep += cfg.baseUpkeep;
        }
      }
      const mercUpkeep = Math.round(this.state.mercenaryReliance * 0.35);
      upkeep += mercUpkeep;
      return { income, upkeep, net: income - upkeep };
    }
    setTaxLevel(id, level) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      const p = this.state.provinces[id];
      if (p.seceded || p.taxLevel === level) return;
      p.taxLevel = level;
      this.recomputeEconomicStates();
      this.setMessage(`${p.name} tax burden set to ${level.toUpperCase()}.`, false);
      this.emit("sound", "wax_click");
      this.emit("stateChanged", this.state);
    }
    reinforceGarrison(id) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      const p = this.state.provinces[id];
      if (p.seceded || p.reinforcedThisSeason) return;
      const cost = 45;
      if (this.state.treasury < cost) {
        this.setMessage("Insufficient Solidi in the Ravenna treasury.", true);
        this.emit("sound", "wax_click");
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.treasury -= cost;
      p.reinforcedThisSeason = true;
      p.loyalty = clamp2(p.loyalty + 18, 0, 100);
      p.threat = clamp2(p.threat - 14, 0, 100);
      this.setMessage(
        `Paid and reinforced ${p.name} garrison (+18 Loyalty, -14 Frontier Threat).`,
        false
      );
      this.emit("sound", "coin_clink");
      this.emit("mapToast", { provinceId: id, text: "+18 Loyalty", color: "#8CE8B7" });
      this.emit("stateChanged", this.state);
    }
    bribeFrontier(id) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      const p = this.state.provinces[id];
      if (p.seceded || p.bribedThisSeason) return;
      const cost = 55;
      if (this.state.treasury < cost) {
        this.setMessage("Insufficient Solidi to bribe frontier confederations.", true);
        this.emit("sound", "wax_click");
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.treasury -= cost;
      p.bribedThisSeason = true;
      p.threat = clamp2(p.threat - 28, 0, 100);
      this.setMessage(
        `Diplomatic gold pacifies migrating tribes near ${p.name} (-28 Threat).`,
        false
      );
      this.emit("sound", "coin_clink");
      this.emit("mapToast", { provinceId: id, text: "-28 Threat", color: "#D4AF37" });
      this.emit("stateChanged", this.state);
    }
    reconquerProvince(id) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      const p = this.state.provinces[id];
      if (!p.seceded) return;
      const cost = 85;
      if (this.state.treasury < cost) {
        this.setMessage("Need 85 Solidi to fund a military reconquest campaign.", true);
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.treasury -= cost;
      this.state.stability = clamp2(this.state.stability - 4, 0, 100);
      p.seceded = false;
      p.rebelStrength = 0;
      p.subversionProgress = 0;
      p.loyalty = 45;
      p.threat = clamp2(p.threat - 10, 0, 100);
      this.setMessage(
        `Imperial legions reconquer ${p.name}! Civil war bloodshed costs -4% Stability.`,
        false
      );
      this.emit("sound", "rebel_drum");
      this.emit("cameraShake", 8e-3);
      this.emit("mapToast", { provinceId: id, text: "RECONQUERED!", color: "#D4AF37" });
      this.checkEndConditions();
      this.emit("stateChanged", this.state);
    }
    bribeRebels(id) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      const p = this.state.provinces[id];
      if (!p.seceded) return;
      const cost = 70;
      if (this.state.treasury < cost) {
        this.setMessage("Need 70 Solidi to bribe rebel commanders.", true);
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.treasury -= cost;
      this.state.inflation = clamp2(this.state.inflation + 4, 5, 100);
      p.seceded = false;
      p.rebelStrength = 0;
      p.subversionProgress = 0;
      p.loyalty = 56;
      this.recomputeEconomicStates();
      this.setMessage(
        `Diplomatic bribery returns ${p.name} to Imperial rule without bloodshed.`,
        false
      );
      this.emit("sound", "coin_clink");
      this.emit("mapToast", { provinceId: id, text: "RESTORED!", color: "#8CE8B7" });
      this.emit("stateChanged", this.state);
    }
    subvertGarrison(id) {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      const p = this.state.provinces[id];
      if (!p.seceded) return;
      const cost = 40;
      if (this.state.treasury < cost) {
        this.setMessage("Need 40 Solidi to fund covert garrison subversion.", true);
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.treasury -= cost;
      p.subversionProgress += 55;
      if (p.subversionProgress >= 100) {
        p.seceded = false;
        p.rebelStrength = 0;
        p.subversionProgress = 0;
        p.loyalty = 42;
        this.setMessage(
          `Subverted centurions open the gates of ${p.name} to Ravenna!`,
          false
        );
        this.emit("sound", "parchment");
        this.emit("mapToast", { provinceId: id, text: "SUBVERTED!", color: "#8CE8B7" });
      } else {
        this.setMessage(
          `Imperial agents weaken rebel hold in ${p.name} (${p.subversionProgress}% subversion). One more mission will flip it.`,
          false
        );
        this.emit("sound", "wax_click");
        this.emit("mapToast", { provinceId: id, text: "Subversion 55%", color: "#D4AF37" });
      }
      this.emit("stateChanged", this.state);
    }
    debaseCoinage() {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      if (this.state.debasedThisSeason || this.state.silverContent <= 15) return;
      this.state.debasedThisSeason = true;
      this.state.treasury += 130;
      this.state.silverContent = clamp2(this.state.silverContent - 12, 10, 100);
      this.state.inflation = clamp2(this.state.inflation + 16, 5, 100);
      this.state.stability = clamp2(this.state.stability - 3, 0, 100);
      this.recomputeEconomicStates();
      this.setMessage(
        "Silver coinage debased (+130 Solidi)! Silver drops -12%, Inflation spikes +16%\u2014cities turn toward barter.",
        true
      );
      this.emit("sound", "debase_forge");
      this.emit("cameraShake", 6e-3);
      this.emit("mapToast", { provinceId: "italia", text: "+130 Sol. / Inflation +16%", color: "#FFA2A3" });
      this.checkEndConditions();
      this.emit("stateChanged", this.state);
    }
    recruitMercenaries() {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      if (this.state.mercenariesThisSeason) return;
      const cost = 25;
      if (this.state.treasury < cost) {
        this.setMessage("Need 25 Solidi to hire frontier mercenaries.", true);
        this.emit("stateChanged", this.state);
        return;
      }
      this.state.treasury -= cost;
      this.state.mercenariesThisSeason = true;
      this.state.mercenaryReliance = clamp2(this.state.mercenaryReliance + 15, 0, 100);
      const targets = PROVINCE_ORDER.map((id) => this.state.provinces[id]).filter((p) => !p.seceded).sort((a, b) => b.threat - a.threat).slice(0, 2);
      for (const p of targets) {
        p.threat = clamp2(p.threat - 20, 0, 100);
        this.emit("mapToast", { provinceId: p.id, text: "Mercenaries -20 Threat", color: "#D4AF37" });
      }
      for (const id of PROVINCE_ORDER) {
        const p = this.state.provinces[id];
        if (!p.seceded && PROVINCE_CONFIGS[id].isFrontier) {
          p.loyalty = clamp2(p.loyalty - 9, 0, 100);
        }
      }
      this.setMessage(
        `Frontier mercenaries ease threats in ${targets.map((t) => t.name).join(" & ")}, but Roman border garrisons lose -9 Loyalty.`,
        true
      );
      this.emit("sound", "crisis_horn");
      this.emit("stateChanged", this.state);
    }
    chooseCrisis(choiceIndex) {
      const crisis = this.state.activeCrisis;
      if (!crisis || choiceIndex < 0 || choiceIndex >= crisis.choices.length) return;
      const summary = crisis.choices[choiceIndex].apply(this.state);
      this.state.activeCrisis = null;
      this.recomputeEconomicStates();
      this.checkSecessions();
      this.setMessage(summary, false);
      this.emit("sound", "parchment");
      this.checkEndConditions();
      this.updateScore();
      this.emit("stateChanged", this.state);
    }
    advanceSeason() {
      if (this.state.screen !== "playing" || this.state.activeCrisis) return;
      const { net } = this.getProjectedNetIncome();
      this.state.treasury += net;
      let unpaidPenalty = false;
      if (this.state.treasury < 0) {
        unpaidPenalty = true;
        this.state.treasury = 0;
        this.state.stability = clamp2(this.state.stability - 10, 0, 100);
        for (const id of PROVINCE_ORDER) {
          const p = this.state.provinces[id];
          if (!p.seceded) {
            p.loyalty = clamp2(p.loyalty - 16, 0, 100);
          }
        }
      }
      const targetInflation = clamp2(Math.round((100 - this.state.silverContent) * 0.92), 8, 96);
      if (this.state.inflation > targetInflation) {
        this.state.inflation = Math.max(targetInflation, this.state.inflation - 3);
      } else if (this.state.inflation < targetInflation) {
        this.state.inflation = Math.min(targetInflation, this.state.inflation + 4);
      }
      this.recomputeEconomicStates();
      let barterCount = 0;
      let highThreatRaids = 0;
      const seasonFactor = 1 + this.state.seasonIndex * 0.04;
      for (const id of PROVINCE_ORDER) {
        const p = this.state.provinces[id];
        const cfg = PROVINCE_CONFIGS[id];
        p.reinforcedThisSeason = false;
        p.bribedThisSeason = false;
        if (p.seceded) {
          p.rebelStrength = clamp2(p.rebelStrength + 6, 0, 100);
          for (const nid of cfg.neighbors) {
            const nb = this.state.provinces[nid];
            if (!nb.seceded) {
              nb.loyalty = clamp2(nb.loyalty - 6, 0, 100);
            }
          }
          continue;
        }
        if (p.economicState === "barter") barterCount++;
        if (p.taxLevel === "low") p.loyalty = clamp2(p.loyalty + 6, 0, 100);
        else if (p.taxLevel === "high") p.loyalty = clamp2(p.loyalty - 8, 0, 100);
        const threatDelta = Math.round((cfg.isFrontier ? 9 : 4) * seasonFactor);
        p.threat = clamp2(p.threat + threatDelta, 0, 100);
        if (p.threat >= 65) {
          highThreatRaids++;
          p.loyalty = clamp2(p.loyalty - 7, 0, 100);
        }
        if (this.state.mercenaryReliance >= 50 && cfg.isFrontier) {
          p.loyalty = clamp2(p.loyalty - 4, 0, 100);
        }
      }
      const newSecessions = this.checkSecessions();
      const secededCount = PROVINCE_ORDER.filter((id) => this.state.provinces[id].seceded).length;
      let stabilityDelta = 0;
      stabilityDelta -= secededCount * 6;
      stabilityDelta -= barterCount * 2;
      stabilityDelta -= highThreatRaids * 2;
      if (secededCount === 0 && !unpaidPenalty && highThreatRaids === 0 && barterCount <= 1) {
        stabilityDelta += 3;
      }
      this.state.stability = clamp2(this.state.stability + stabilityDelta, 0, 100);
      this.state.seasonIndex += 1;
      this.state.debasedThisSeason = false;
      this.state.mercenariesThisSeason = false;
      this.state.year = 395 + Math.floor(this.state.seasonIndex / 4);
      this.state.seasonName = SEASONS[this.state.seasonIndex % 4];
      if (newSecessions.length > 0) {
        this.setMessage(
          `REBELLION! ${newSecessions.join(", ")} seceded from the Empire! Tax revenue cut off.`,
          true
        );
        this.emit("sound", "rebel_drum");
        this.emit("cameraShake", 0.012);
      } else if (unpaidPenalty) {
        this.setMessage(
          "Treasury exhausted! Unpaid legions mutiny across the West (-16 Loyalty, -10% Stability).",
          true
        );
        this.emit("sound", "crisis_horn");
        this.emit("cameraShake", 9e-3);
      } else {
        const sign = net >= 0 ? "+" : "";
        this.setMessage(
          `${this.state.seasonName} ${this.state.year} AD: Net treasury ${sign}${net} Solidi. ${barterCount > 0 ? `${barterCount} province(s) slipping into barter.` : "Coinage circulates cleanly."}`,
          barterCount >= 2 || highThreatRaids > 0
        );
        this.emit("sound", "season_advance");
      }
      this.updateScore();
      if (this.checkEndConditions()) {
        this.emit("stateChanged", this.state);
        return;
      }
      this.triggerSeasonalCrisis();
      this.emit("stateChanged", this.state);
    }
    recomputeEconomicStates() {
      const inf = this.state.inflation;
      for (const id of PROVINCE_ORDER) {
        const p = this.state.provinces[id];
        const localStress = inf + (p.taxLevel === "high" ? 12 : p.taxLevel === "low" ? -6 : 0);
        if (localStress >= 62) {
          p.economicState = "barter";
        } else if (localStress >= 40) {
          p.economicState = "strained";
        } else {
          p.economicState = "coinage";
        }
      }
    }
    checkSecessions() {
      const newlySeceded = [];
      for (const id of PROVINCE_ORDER) {
        const p = this.state.provinces[id];
        if (!p.seceded && p.loyalty <= 0) {
          p.seceded = true;
          p.loyalty = 0;
          p.rebelStrength = 55;
          p.subversionProgress = 0;
          newlySeceded.push(p.name);
          this.emit("mapToast", { provinceId: id, text: "SECEDED!", color: "#FF6B6D" });
        }
      }
      return newlySeceded;
    }
    triggerSeasonalCrisis() {
      let pool = CRISIS_EVENTS.filter((e) => !this.state.usedEventIds.includes(e.id));
      if (pool.length === 0) {
        this.state.usedEventIds = [];
        pool = CRISIS_EVENTS;
      }
      const idx = (this.state.seasonIndex * 5 + Math.abs(this.state.treasury)) % pool.length;
      const picked = pool[idx];
      this.state.usedEventIds.push(picked.id);
      this.state.activeCrisis = picked;
      this.emit("sound", "crisis_horn");
    }
    checkEndConditions() {
      if (this.state.screen !== "playing") return true;
      if (this.state.stability <= 0) {
        this.state.screen = "gameover";
        this.state.victory = false;
        this.state.endReason = "Imperial legitimacy collapsed across the West. Rival warlords divide the provinces as Ravenna falls silent.";
        this.emit("sound", "rebel_drum");
        return true;
      }
      if (this.state.provinces.italia.seceded) {
        this.state.screen = "gameover";
        this.state.victory = false;
        this.state.endReason = "The garrisons of Italia itself have raised a usurper in Ravenna. The Western throne is lost.";
        this.emit("sound", "rebel_drum");
        return true;
      }
      if (this.state.seasonIndex >= this.state.maxSeasons) {
        this.state.screen = "gameover";
        this.state.victory = true;
        const held = PROVINCE_ORDER.filter((id) => !this.state.provinces[id].seceded).length;
        this.state.endReason = held >= 5 ? "Against invasion, debasement, and civil strife, your steady counsel preserved the Western Empire into a new century!" : "Through grim compromise and iron will, Ravenna endures\u2014though lost provinces linger beyond the eagles.";
        this.emit("sound", "victory_fanfare");
        return true;
      }
      return false;
    }
    updateScore() {
      const held = PROVINCE_ORDER.filter((id) => !this.state.provinces[id].seceded).length;
      this.state.score = Math.max(
        0,
        Math.round(
          this.state.seasonIndex * 100 + held * 120 + this.state.stability * 5 + this.state.silverContent * 4 + Math.min(300, this.state.treasury)
        )
      );
    }
    setMessage(msg, alert) {
      this.state.lastMessage = msg;
      this.state.lastMessageAlert = alert;
    }
  };

  // src/ui/WarRoomUI.ts
  var WarRoomUI = class {
    sim;
    audio;
    // Root panels
    topHud = document.getElementById("top-hud");
    mainWorkspace = document.getElementById("main-workspace");
    titleOverlay = document.getElementById("title-overlay");
    guideOverlay = document.getElementById("guide-overlay");
    crisisOverlay = document.getElementById("crisis-overlay");
    gameoverOverlay = document.getElementById("gameover-overlay");
    // Top HUD elements
    hudSeason = document.getElementById("hud-season");
    hudTurn = document.getElementById("hud-turn");
    valTreasury = document.getElementById("val-treasury");
    barTreasury = document.getElementById("bar-treasury");
    gaugeTreasury = document.getElementById("gauge-treasury");
    valSilver = document.getElementById("val-silver");
    barSilver = document.getElementById("bar-silver");
    gaugeSilver = document.getElementById("gauge-silver");
    valInflation = document.getElementById("val-inflation");
    barInflation = document.getElementById("bar-inflation");
    gaugeInflation = document.getElementById("gauge-inflation");
    valStability = document.getElementById("val-stability");
    barStability = document.getElementById("bar-stability");
    gaugeStability = document.getElementById("gauge-stability");
    btnMute = document.getElementById("btn-mute");
    // Inspector elements
    mapTicker = document.getElementById("map-ticker");
    inspName = document.getElementById("insp-name");
    inspSub = document.getElementById("insp-sub");
    inspStatus = document.getElementById("insp-status");
    inspLoyalty = document.getElementById("insp-loyalty");
    inspLoyaltyBar = document.getElementById("insp-loyalty-bar");
    inspThreat = document.getElementById("insp-threat");
    inspThreatBar = document.getElementById("insp-threat-bar");
    inspTaxYield = document.getElementById("insp-tax-yield");
    inspEcon = document.getElementById("insp-econ");
    loyalControls = document.getElementById("loyal-controls");
    rebelControls = document.getElementById("rebel-controls");
    taxButtons = Array.from(document.querySelectorAll(".tax-btn"));
    btnReinforce = document.getElementById("act-reinforce");
    btnBribe = document.getElementById("act-bribe");
    btnReconquer = document.getElementById("act-reconquer");
    btnRebelBribe = document.getElementById("act-rebel-bribe");
    btnSubvert = document.getElementById("act-subvert");
    btnDebase = document.getElementById("act-debase");
    btnMercenaries = document.getElementById("act-mercenaries");
    btnAdvance = document.getElementById("btn-advance");
    netPreview = document.getElementById("net-preview");
    // Crisis modal elements
    crisisKicker = document.getElementById("crisis-kicker");
    crisisTitle = document.getElementById("crisis-title");
    crisisBody = document.getElementById("crisis-body");
    crisisChoices = document.getElementById("crisis-choices");
    // End screen elements
    endSeal = document.getElementById("end-seal");
    endKicker = document.getElementById("end-kicker");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    sumSeasons = document.getElementById("sum-seasons");
    sumProvinces = document.getElementById("sum-provinces");
    sumSilver = document.getElementById("sum-silver");
    sumScore = document.getElementById("sum-score");
    lastCrisisId = null;
    constructor(sim, audio) {
      this.sim = sim;
      this.audio = audio;
      this.bindEvents();
      this.sim.on("stateChanged", (s) => this.render(s));
      this.sim.on("sound", (key) => this.audio.playSfx(key));
      this.render(this.sim.state);
    }
    bindEvents() {
      const unlock = () => void this.audio.initAndUnlock();
      document.getElementById("btn-start").addEventListener("click", () => {
        unlock();
        this.sim.startGame();
      });
      document.getElementById("btn-title-guide").addEventListener("click", () => {
        unlock();
        this.audio.playSfx("parchment");
        this.guideOverlay.classList.add("visible");
      });
      document.getElementById("btn-guide").addEventListener("click", () => {
        unlock();
        this.audio.playSfx("parchment");
        this.guideOverlay.classList.add("visible");
      });
      document.getElementById("btn-close-guide").addEventListener("click", () => {
        this.audio.playSfx("wax_click");
        this.guideOverlay.classList.remove("visible");
      });
      this.btnMute.addEventListener("click", () => {
        unlock();
        const muted = this.audio.toggleMute();
        this.btnMute.textContent = muted ? "\u2715" : "\u266A";
      });
      for (const btn of this.taxButtons) {
        btn.addEventListener("click", () => {
          unlock();
          const level = btn.dataset.tax;
          this.sim.setTaxLevel(this.sim.state.selectedProvince, level);
        });
      }
      this.btnReinforce.addEventListener("click", () => {
        unlock();
        this.sim.reinforceGarrison(this.sim.state.selectedProvince);
      });
      this.btnBribe.addEventListener("click", () => {
        unlock();
        this.sim.bribeFrontier(this.sim.state.selectedProvince);
      });
      this.btnReconquer.addEventListener("click", () => {
        unlock();
        this.sim.reconquerProvince(this.sim.state.selectedProvince);
      });
      this.btnRebelBribe.addEventListener("click", () => {
        unlock();
        this.sim.bribeRebels(this.sim.state.selectedProvince);
      });
      this.btnSubvert.addEventListener("click", () => {
        unlock();
        this.sim.subvertGarrison(this.sim.state.selectedProvince);
      });
      this.btnDebase.addEventListener("click", () => {
        unlock();
        this.sim.debaseCoinage();
      });
      this.btnMercenaries.addEventListener("click", () => {
        unlock();
        this.sim.recruitMercenaries();
      });
      this.btnAdvance.addEventListener("click", () => {
        unlock();
        this.sim.advanceSeason();
      });
      document.getElementById("btn-restart").addEventListener("click", () => {
        unlock();
        this.sim.restart();
      });
      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.guideOverlay.classList.contains("visible")) {
          this.guideOverlay.classList.remove("visible");
        }
      });
    }
    render(state) {
      const isPlaying = state.screen === "playing";
      this.titleOverlay.classList.toggle("visible", state.screen === "title");
      this.topHud.classList.toggle("visible", isPlaying || state.screen === "gameover");
      this.mainWorkspace.classList.toggle("visible", isPlaying);
      this.gameoverOverlay.classList.toggle("visible", state.screen === "gameover");
      this.hudSeason.textContent = `${state.seasonName} ${state.year} AD`;
      this.hudTurn.textContent = `Season ${Math.min(state.seasonIndex + 1, state.maxSeasons)} of ${state.maxSeasons}`;
      this.valTreasury.textContent = `${state.treasury} Solidi`;
      const treasPct = Math.min(100, Math.max(0, state.treasury / 320 * 100));
      this.barTreasury.style.width = `${treasPct}%`;
      this.barTreasury.style.backgroundColor = state.treasury < 50 ? "#C83E3F" : state.treasury < 110 ? "#C98A2C" : "#D4AF37";
      this.gaugeTreasury.classList.toggle("danger", state.treasury < 50);
      this.valSilver.textContent = `${state.silverContent}%`;
      this.barSilver.style.width = `${state.silverContent}%`;
      this.barSilver.style.backgroundColor = state.silverContent < 40 ? "#C83E3F" : state.silverContent < 60 ? "#C98A2C" : "#D9DDE3";
      this.gaugeSilver.classList.toggle("danger", state.silverContent < 40);
      this.valInflation.textContent = `${state.inflation}%`;
      this.barInflation.style.width = `${state.inflation}%`;
      this.barInflation.style.backgroundColor = state.inflation >= 60 ? "#C83E3F" : state.inflation >= 40 ? "#C98A2C" : "#59B387";
      this.gaugeInflation.classList.toggle("danger", state.inflation >= 60);
      this.valStability.textContent = `${state.stability}%`;
      this.barStability.style.width = `${state.stability}%`;
      this.barStability.style.backgroundColor = state.stability <= 30 ? "#C83E3F" : state.stability <= 55 ? "#C98A2C" : "#59B387";
      this.gaugeStability.classList.toggle("danger", state.stability <= 30);
      this.mapTicker.textContent = state.lastMessage;
      this.mapTicker.classList.toggle("alert", state.lastMessageAlert);
      const p = state.provinces[state.selectedProvince];
      this.inspName.textContent = p.name;
      this.inspSub.textContent = p.subtitle;
      this.inspStatus.textContent = p.seceded ? "Rebel Secession" : "Imperial Loyal";
      this.inspStatus.className = `status-pill ${p.seceded ? "rebel" : "loyal"}`;
      this.inspLoyalty.textContent = `${p.loyalty}%`;
      this.inspLoyaltyBar.style.width = `${p.loyalty}%`;
      this.inspLoyaltyBar.style.backgroundColor = p.loyalty <= 25 ? "#C83E3F" : p.loyalty <= 55 ? "#C98A2C" : "#59B387";
      this.inspThreat.textContent = `${p.threat}%`;
      this.inspThreatBar.style.width = `${p.threat}%`;
      this.inspThreatBar.style.backgroundColor = p.threat >= 65 ? "#C83E3F" : p.threat >= 40 ? "#C98A2C" : "#59B387";
      const yieldVal = this.sim.getProvinceTaxYield(p);
      this.inspTaxYield.textContent = p.seceded ? "Tax Cut Off (Rebel)" : `Est. Tax: +${yieldVal} Solidi`;
      const econLabels = { coinage: "Coinage", strained: "Strained", barter: "Barter (-65%)" };
      this.inspEcon.textContent = econLabels[p.economicState];
      this.inspEcon.className = `econ-tag ${p.economicState}`;
      this.loyalControls.style.display = p.seceded ? "none" : "block";
      this.rebelControls.style.display = p.seceded ? "block" : "none";
      for (const btn of this.taxButtons) {
        btn.classList.toggle("active", btn.dataset.tax === p.taxLevel);
      }
      const locked = Boolean(state.activeCrisis);
      this.btnReinforce.disabled = locked || p.reinforcedThisSeason || state.treasury < 45;
      this.btnBribe.disabled = locked || p.bribedThisSeason || state.treasury < 55;
      this.btnReconquer.disabled = locked || state.treasury < 85;
      this.btnRebelBribe.disabled = locked || state.treasury < 70;
      this.btnSubvert.disabled = locked || state.treasury < 40;
      this.btnDebase.disabled = locked || state.debasedThisSeason || state.silverContent <= 15;
      this.btnMercenaries.disabled = locked || state.mercenariesThisSeason || state.treasury < 25;
      this.btnAdvance.disabled = locked;
      const proj = this.sim.getProjectedNetIncome();
      const sign = proj.net >= 0 ? "+" : "";
      this.netPreview.textContent = `${sign}${proj.net} Sol.`;
      this.netPreview.className = `net-preview ${proj.net >= 0 ? "pos" : "neg"}`;
      if (state.activeCrisis && isPlaying) {
        this.crisisOverlay.classList.add("visible");
        if (this.lastCrisisId !== state.activeCrisis.id) {
          this.lastCrisisId = state.activeCrisis.id;
          this.crisisKicker.textContent = `Imperial Dispatch \u2022 ${state.seasonName} ${state.year} AD`;
          this.crisisTitle.textContent = state.activeCrisis.title;
          this.crisisBody.textContent = state.activeCrisis.description;
          this.crisisChoices.innerHTML = "";
          state.activeCrisis.choices.forEach((choice, idx) => {
            const btn = document.createElement("button");
            btn.className = "choice-btn";
            btn.innerHTML = `<span class="choice-label">${choice.label}</span><span class="choice-fx">${choice.effectSummary}</span>`;
            btn.addEventListener("click", () => this.sim.chooseCrisis(idx));
            this.crisisChoices.appendChild(btn);
          });
        }
      } else {
        this.lastCrisisId = null;
        this.crisisOverlay.classList.remove("visible");
      }
      if (state.screen === "gameover") {
        const held = PROVINCE_ORDER.filter((id) => !state.provinces[id].seceded).length;
        this.endSeal.src = state.victory ? "assets/sprites/imperial_eagle.png" : "assets/sprites/rebel_standard.png";
        this.endKicker.textContent = state.victory ? "Western Empire Preserved" : "Collapse of the West";
        this.endTitle.textContent = state.victory ? "Ravenna Endures" : "Twilight Falls on the West";
        this.endDesc.textContent = state.endReason;
        this.sumSeasons.textContent = `${state.seasonIndex} / ${state.maxSeasons}`;
        this.sumProvinces.textContent = `${held} / 6`;
        this.sumSilver.textContent = `${state.silverContent}%`;
        this.sumScore.textContent = `${state.score}`;
      }
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      try {
        await document.fonts.ready;
      } catch {
      }
    }
    const sim = new ImperialSimulation();
    const audio = new WarRoomAudio();
    const mapScene = new MapScene();
    mapScene.setSimulation(sim);
    const phaserGame = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "phaser-container",
      backgroundColor: "#1E1126",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [mapScene]
    });
    phaserGame.events.once("ready", () => {
      const canvas = phaserGame.canvas;
      if (canvas) {
        canvas.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
        });
      }
    });
    new WarRoomUI(sim, audio);
    window.game = {
      get state() {
        const s = sim.state;
        const secededCount = PROVINCE_ORDER.filter((id) => s.provinces[id].seceded).length;
        return {
          screen: s.screen,
          score: s.score,
          lives: s.stability,
          seasonIndex: s.seasonIndex,
          treasury: s.treasury,
          silverContent: s.silverContent,
          inflation: s.inflation,
          stability: s.stability,
          selectedProvince: s.selectedProvince,
          secededCount,
          hasActiveCrisis: Boolean(s.activeCrisis),
          player: { x: 0, y: 0 }
        };
      },
      sim(seconds) {
        const frames = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < frames; i++) {
          mapScene.update(i * 16.67, 16.67);
        }
      },
      pause() {
        phaserGame.scene.pause("MapScene");
      },
      resume() {
        phaserGame.scene.resume("MapScene");
      },
      startGame() {
        sim.startGame();
      },
      selectProvince(id) {
        sim.selectProvince(id);
      },
      advanceSeason() {
        sim.advanceSeason();
      },
      debaseCoinage() {
        sim.debaseCoinage();
      },
      recruitMercenaries() {
        sim.recruitMercenaries();
      },
      chooseCrisis(index) {
        sim.chooseCrisis(index);
      },
      restart() {
        sim.restart();
      }
    };
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTROVGZJai9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi9zcmMvZGF0YS9wcm92aW5jZXMudHMiLCAiLi4vc3JjL3NjZW5lcy9NYXBTY2VuZS50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vLi4vaG9tZS9zYW5kYm94L25vZGVfbW9kdWxlcy9ldmVudGVtaXR0ZXIzL2luZGV4Lm1qcyIsICIuLi9zcmMvZGF0YS9ldmVudHMudHMiLCAiLi4vc3JjL3N5c3RlbXMvc2ltdWxhdGlvbi50cyIsICIuLi9zcmMvdWkvV2FyUm9vbVVJLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIGhhcyA9IE9iamVjdC5wcm90b3R5cGUuaGFzT3duUHJvcGVydHlcbiAgLCBwcmVmaXggPSAnfic7XG5cbi8qKlxuICogQ29uc3RydWN0b3IgdG8gY3JlYXRlIGEgc3RvcmFnZSBmb3Igb3VyIGBFRWAgb2JqZWN0cy5cbiAqIEFuIGBFdmVudHNgIGluc3RhbmNlIGlzIGEgcGxhaW4gb2JqZWN0IHdob3NlIHByb3BlcnRpZXMgYXJlIGV2ZW50IG5hbWVzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRXZlbnRzKCkge31cblxuLy9cbi8vIFdlIHRyeSB0byBub3QgaW5oZXJpdCBmcm9tIGBPYmplY3QucHJvdG90eXBlYC4gSW4gc29tZSBlbmdpbmVzIGNyZWF0aW5nIGFuXG4vLyBpbnN0YW5jZSBpbiB0aGlzIHdheSBpcyBmYXN0ZXIgdGhhbiBjYWxsaW5nIGBPYmplY3QuY3JlYXRlKG51bGwpYCBkaXJlY3RseS5cbi8vIElmIGBPYmplY3QuY3JlYXRlKG51bGwpYCBpcyBub3Qgc3VwcG9ydGVkIHdlIHByZWZpeCB0aGUgZXZlbnQgbmFtZXMgd2l0aCBhXG4vLyBjaGFyYWN0ZXIgdG8gbWFrZSBzdXJlIHRoYXQgdGhlIGJ1aWx0LWluIG9iamVjdCBwcm9wZXJ0aWVzIGFyZSBub3Rcbi8vIG92ZXJyaWRkZW4gb3IgdXNlZCBhcyBhbiBhdHRhY2sgdmVjdG9yLlxuLy9cbmlmIChPYmplY3QuY3JlYXRlKSB7XG4gIEV2ZW50cy5wcm90b3R5cGUgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuXG4gIC8vXG4gIC8vIFRoaXMgaGFjayBpcyBuZWVkZWQgYmVjYXVzZSB0aGUgYF9fcHJvdG9fX2AgcHJvcGVydHkgaXMgc3RpbGwgaW5oZXJpdGVkIGluXG4gIC8vIHNvbWUgb2xkIGJyb3dzZXJzIGxpa2UgQW5kcm9pZCA0LCBpUGhvbmUgNS4xLCBPcGVyYSAxMSBhbmQgU2FmYXJpIDUuXG4gIC8vXG4gIGlmICghbmV3IEV2ZW50cygpLl9fcHJvdG9fXykgcHJlZml4ID0gZmFsc2U7XG59XG5cbi8qKlxuICogUmVwcmVzZW50YXRpb24gb2YgYSBzaW5nbGUgZXZlbnQgbGlzdGVuZXIuXG4gKlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gW29uY2U9ZmFsc2VdIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAY29uc3RydWN0b3JcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIEVFKGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHRoaXMuZm4gPSBmbjtcbiAgdGhpcy5jb250ZXh0ID0gY29udGV4dDtcbiAgdGhpcy5vbmNlID0gb25jZSB8fCBmYWxzZTtcbn1cblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0ge0V2ZW50RW1pdHRlcn0gZW1pdHRlciBSZWZlcmVuY2UgdG8gdGhlIGBFdmVudEVtaXR0ZXJgIGluc3RhbmNlLlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBjb250ZXh0IFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEBwYXJhbSB7Qm9vbGVhbn0gb25jZSBTcGVjaWZ5IGlmIHRoZSBsaXN0ZW5lciBpcyBhIG9uZS10aW1lIGxpc3RlbmVyLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn1cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGFkZExpc3RlbmVyKGVtaXR0ZXIsIGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICBpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGxpc3RlbmVyIG11c3QgYmUgYSBmdW5jdGlvbicpO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVyID0gbmV3IEVFKGZuLCBjb250ZXh0IHx8IGVtaXR0ZXIsIG9uY2UpXG4gICAgLCBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghZW1pdHRlci5fZXZlbnRzW2V2dF0pIGVtaXR0ZXIuX2V2ZW50c1tldnRdID0gbGlzdGVuZXIsIGVtaXR0ZXIuX2V2ZW50c0NvdW50Kys7XG4gIGVsc2UgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XS5mbikgZW1pdHRlci5fZXZlbnRzW2V2dF0ucHVzaChsaXN0ZW5lcik7XG4gIGVsc2UgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBbZW1pdHRlci5fZXZlbnRzW2V2dF0sIGxpc3RlbmVyXTtcblxuICByZXR1cm4gZW1pdHRlcjtcbn1cblxuLyoqXG4gKiBDbGVhciBldmVudCBieSBuYW1lLlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZ0IFRoZSBFdmVudCBuYW1lLlxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gY2xlYXJFdmVudChlbWl0dGVyLCBldnQpIHtcbiAgaWYgKC0tZW1pdHRlci5fZXZlbnRzQ291bnQgPT09IDApIGVtaXR0ZXIuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgZWxzZSBkZWxldGUgZW1pdHRlci5fZXZlbnRzW2V2dF07XG59XG5cbi8qKlxuICogTWluaW1hbCBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UgdGhhdCBpcyBtb2xkZWQgYWdhaW5zdCB0aGUgTm9kZS5qc1xuICogYEV2ZW50RW1pdHRlcmAgaW50ZXJmYWNlLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBFdmVudEVtaXR0ZXIoKSB7XG4gIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xufVxuXG4vKipcbiAqIFJldHVybiBhbiBhcnJheSBsaXN0aW5nIHRoZSBldmVudHMgZm9yIHdoaWNoIHRoZSBlbWl0dGVyIGhhcyByZWdpc3RlcmVkXG4gKiBsaXN0ZW5lcnMuXG4gKlxuICogQHJldHVybnMge0FycmF5fVxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmV2ZW50TmFtZXMgPSBmdW5jdGlvbiBldmVudE5hbWVzKCkge1xuICB2YXIgbmFtZXMgPSBbXVxuICAgICwgZXZlbnRzXG4gICAgLCBuYW1lO1xuXG4gIGlmICh0aGlzLl9ldmVudHNDb3VudCA9PT0gMCkgcmV0dXJuIG5hbWVzO1xuXG4gIGZvciAobmFtZSBpbiAoZXZlbnRzID0gdGhpcy5fZXZlbnRzKSkge1xuICAgIGlmIChoYXMuY2FsbChldmVudHMsIG5hbWUpKSBuYW1lcy5wdXNoKHByZWZpeCA/IG5hbWUuc2xpY2UoMSkgOiBuYW1lKTtcbiAgfVxuXG4gIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgcmV0dXJuIG5hbWVzLmNvbmNhdChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKGV2ZW50cykpO1xuICB9XG5cbiAgcmV0dXJuIG5hbWVzO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIGxpc3RlbmVycyByZWdpc3RlcmVkIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtBcnJheX0gVGhlIHJlZ2lzdGVyZWQgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVycyA9IGZ1bmN0aW9uIGxpc3RlbmVycyhldmVudCkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudFxuICAgICwgaGFuZGxlcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWhhbmRsZXJzKSByZXR1cm4gW107XG4gIGlmIChoYW5kbGVycy5mbikgcmV0dXJuIFtoYW5kbGVycy5mbl07XG5cbiAgZm9yICh2YXIgaSA9IDAsIGwgPSBoYW5kbGVycy5sZW5ndGgsIGVlID0gbmV3IEFycmF5KGwpOyBpIDwgbDsgaSsrKSB7XG4gICAgZWVbaV0gPSBoYW5kbGVyc1tpXS5mbjtcbiAgfVxuXG4gIHJldHVybiBlZTtcbn07XG5cbi8qKlxuICogUmV0dXJuIHRoZSBudW1iZXIgb2YgbGlzdGVuZXJzIGxpc3RlbmluZyB0byBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtOdW1iZXJ9IFRoZSBudW1iZXIgb2YgbGlzdGVuZXJzLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmxpc3RlbmVyQ291bnQgPSBmdW5jdGlvbiBsaXN0ZW5lckNvdW50KGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAoIWxpc3RlbmVycykgcmV0dXJuIDA7XG4gIGlmIChsaXN0ZW5lcnMuZm4pIHJldHVybiAxO1xuICByZXR1cm4gbGlzdGVuZXJzLmxlbmd0aDtcbn07XG5cbi8qKlxuICogQ2FsbHMgZWFjaCBvZiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0Jvb2xlYW59IGB0cnVlYCBpZiB0aGUgZXZlbnQgaGFkIGxpc3RlbmVycywgZWxzZSBgZmFsc2VgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmVtaXQgPSBmdW5jdGlvbiBlbWl0KGV2ZW50LCBhMSwgYTIsIGEzLCBhNCwgYTUpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCF0aGlzLl9ldmVudHNbZXZ0XSkgcmV0dXJuIGZhbHNlO1xuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XVxuICAgICwgbGVuID0gYXJndW1lbnRzLmxlbmd0aFxuICAgICwgYXJnc1xuICAgICwgaTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKGxpc3RlbmVycy5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnMuZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgY2FzZSAxOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQpLCB0cnVlO1xuICAgICAgY2FzZSAyOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExKSwgdHJ1ZTtcbiAgICAgIGNhc2UgMzogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIpLCB0cnVlO1xuICAgICAgY2FzZSA0OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMpLCB0cnVlO1xuICAgICAgY2FzZSA1OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0KSwgdHJ1ZTtcbiAgICAgIGNhc2UgNjogcmV0dXJuIGxpc3RlbmVycy5mbi5jYWxsKGxpc3RlbmVycy5jb250ZXh0LCBhMSwgYTIsIGEzLCBhNCwgYTUpLCB0cnVlO1xuICAgIH1cblxuICAgIGZvciAoaSA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaSA8IGxlbjsgaSsrKSB7XG4gICAgICBhcmdzW2kgLSAxXSA9IGFyZ3VtZW50c1tpXTtcbiAgICB9XG5cbiAgICBsaXN0ZW5lcnMuZm4uYXBwbHkobGlzdGVuZXJzLmNvbnRleHQsIGFyZ3MpO1xuICB9IGVsc2Uge1xuICAgIHZhciBsZW5ndGggPSBsaXN0ZW5lcnMubGVuZ3RoXG4gICAgICAsIGo7XG5cbiAgICBmb3IgKGkgPSAwOyBpIDwgbGVuZ3RoOyBpKyspIHtcbiAgICAgIGlmIChsaXN0ZW5lcnNbaV0ub25jZSkgdGhpcy5yZW1vdmVMaXN0ZW5lcihldmVudCwgbGlzdGVuZXJzW2ldLmZuLCB1bmRlZmluZWQsIHRydWUpO1xuXG4gICAgICBzd2l0Y2ggKGxlbikge1xuICAgICAgICBjYXNlIDE6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0KTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMjogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgMzogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMik7IGJyZWFrO1xuICAgICAgICBjYXNlIDQ6IGxpc3RlbmVyc1tpXS5mbi5jYWxsKGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhMSwgYTIsIGEzKTsgYnJlYWs7XG4gICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgaWYgKCFhcmdzKSBmb3IgKGogPSAxLCBhcmdzID0gbmV3IEFycmF5KGxlbiAtMSk7IGogPCBsZW47IGorKykge1xuICAgICAgICAgICAgYXJnc1tqIC0gMV0gPSBhcmd1bWVudHNbal07XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGlzdGVuZXJzW2ldLmZuLmFwcGx5KGxpc3RlbmVyc1tpXS5jb250ZXh0LCBhcmdzKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gdHJ1ZTtcbn07XG5cbi8qKlxuICogQWRkIGEgbGlzdGVuZXIgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gVGhlIGxpc3RlbmVyIGZ1bmN0aW9uLlxuICogQHBhcmFtIHsqfSBbY29udGV4dD10aGlzXSBUaGUgY29udGV4dCB0byBpbnZva2UgdGhlIGxpc3RlbmVyIHdpdGguXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub24gPSBmdW5jdGlvbiBvbihldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgZmFsc2UpO1xufTtcblxuLyoqXG4gKiBBZGQgYSBvbmUtdGltZSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbmNlID0gZnVuY3Rpb24gb25jZShldmVudCwgZm4sIGNvbnRleHQpIHtcbiAgcmV0dXJuIGFkZExpc3RlbmVyKHRoaXMsIGV2ZW50LCBmbiwgY29udGV4dCwgdHJ1ZSk7XG59O1xuXG4vKipcbiAqIFJlbW92ZSB0aGUgbGlzdGVuZXJzIG9mIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHBhcmFtIHtGdW5jdGlvbn0gZm4gT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IG1hdGNoIHRoaXMgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgT25seSByZW1vdmUgdGhlIGxpc3RlbmVycyB0aGF0IGhhdmUgdGhpcyBjb250ZXh0LlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIE9ubHkgcmVtb3ZlIG9uZS10aW1lIGxpc3RlbmVycy5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lciA9IGZ1bmN0aW9uIHJlbW92ZUxpc3RlbmVyKGV2ZW50LCBmbiwgY29udGV4dCwgb25jZSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gdGhpcztcbiAgaWYgKCFmbikge1xuICAgIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgICByZXR1cm4gdGhpcztcbiAgfVxuXG4gIHZhciBsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudHNbZXZ0XTtcblxuICBpZiAobGlzdGVuZXJzLmZuKSB7XG4gICAgaWYgKFxuICAgICAgbGlzdGVuZXJzLmZuID09PSBmbiAmJlxuICAgICAgKCFvbmNlIHx8IGxpc3RlbmVycy5vbmNlKSAmJlxuICAgICAgKCFjb250ZXh0IHx8IGxpc3RlbmVycy5jb250ZXh0ID09PSBjb250ZXh0KVxuICAgICkge1xuICAgICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIH1cbiAgfSBlbHNlIHtcbiAgICBmb3IgKHZhciBpID0gMCwgZXZlbnRzID0gW10sIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGg7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKFxuICAgICAgICBsaXN0ZW5lcnNbaV0uZm4gIT09IGZuIHx8XG4gICAgICAgIChvbmNlICYmICFsaXN0ZW5lcnNbaV0ub25jZSkgfHxcbiAgICAgICAgKGNvbnRleHQgJiYgbGlzdGVuZXJzW2ldLmNvbnRleHQgIT09IGNvbnRleHQpXG4gICAgICApIHtcbiAgICAgICAgZXZlbnRzLnB1c2gobGlzdGVuZXJzW2ldKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvL1xuICAgIC8vIFJlc2V0IHRoZSBhcnJheSwgb3IgcmVtb3ZlIGl0IGNvbXBsZXRlbHkgaWYgd2UgaGF2ZSBubyBtb3JlIGxpc3RlbmVycy5cbiAgICAvL1xuICAgIGlmIChldmVudHMubGVuZ3RoKSB0aGlzLl9ldmVudHNbZXZ0XSA9IGV2ZW50cy5sZW5ndGggPT09IDEgPyBldmVudHNbMF0gOiBldmVudHM7XG4gICAgZWxzZSBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8qKlxuICogUmVtb3ZlIGFsbCBsaXN0ZW5lcnMsIG9yIHRob3NlIG9mIHRoZSBzcGVjaWZpZWQgZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IFtldmVudF0gVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfSBgdGhpc2AuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlQWxsTGlzdGVuZXJzID0gZnVuY3Rpb24gcmVtb3ZlQWxsTGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQ7XG5cbiAgaWYgKGV2ZW50KSB7XG4gICAgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcbiAgICBpZiAodGhpcy5fZXZlbnRzW2V2dF0pIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfSBlbHNlIHtcbiAgICB0aGlzLl9ldmVudHMgPSBuZXcgRXZlbnRzKCk7XG4gICAgdGhpcy5fZXZlbnRzQ291bnQgPSAwO1xuICB9XG5cbiAgcmV0dXJuIHRoaXM7XG59O1xuXG4vL1xuLy8gQWxpYXMgbWV0aG9kcyBuYW1lcyBiZWNhdXNlIHBlb3BsZSByb2xsIGxpa2UgdGhhdC5cbi8vXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9mZiA9IEV2ZW50RW1pdHRlci5wcm90b3R5cGUucmVtb3ZlTGlzdGVuZXI7XG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLmFkZExpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgcHJlZml4LlxuLy9cbkV2ZW50RW1pdHRlci5wcmVmaXhlZCA9IHByZWZpeDtcblxuLy9cbi8vIEFsbG93IGBFdmVudEVtaXR0ZXJgIHRvIGJlIGltcG9ydGVkIGFzIG1vZHVsZSBuYW1lc3BhY2UuXG4vL1xuRXZlbnRFbWl0dGVyLkV2ZW50RW1pdHRlciA9IEV2ZW50RW1pdHRlcjtcblxuLy9cbi8vIEV4cG9zZSB0aGUgbW9kdWxlLlxuLy9cbmlmICgndW5kZWZpbmVkJyAhPT0gdHlwZW9mIG1vZHVsZSkge1xuICBtb2R1bGUuZXhwb3J0cyA9IEV2ZW50RW1pdHRlcjtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBQUk9WSU5DRV9PUkRFUiB9IGZyb20gJy4vZGF0YS9wcm92aW5jZXMnO1xuaW1wb3J0IHsgTWFwU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9NYXBTY2VuZSc7XG5pbXBvcnQgeyBXYXJSb29tQXVkaW8gfSBmcm9tICcuL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHsgSW1wZXJpYWxTaW11bGF0aW9uIH0gZnJvbSAnLi9zeXN0ZW1zL3NpbXVsYXRpb24nO1xuaW1wb3J0IHR5cGUgeyBQcm92aW5jZUlkIH0gZnJvbSAnLi90eXBlcyc7XG5pbXBvcnQgeyBXYXJSb29tVUkgfSBmcm9tICcuL3VpL1dhclJvb21VSSc7XG5cbmFzeW5jIGZ1bmN0aW9uIGJvb3RzdHJhcCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gQ29udGludWUgd2l0aCBmYWxsYmFjayBzZXJpZiBpZiBmb250IGxvYWRpbmcgZmFpbHNcbiAgICB9XG4gIH1cblxuICBjb25zdCBzaW0gPSBuZXcgSW1wZXJpYWxTaW11bGF0aW9uKCk7XG4gIGNvbnN0IGF1ZGlvID0gbmV3IFdhclJvb21BdWRpbygpO1xuICBjb25zdCBtYXBTY2VuZSA9IG5ldyBNYXBTY2VuZSgpO1xuICBtYXBTY2VuZS5zZXRTaW11bGF0aW9uKHNpbSk7XG5cbiAgY29uc3QgcGhhc2VyR2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAncGhhc2VyLWNvbnRhaW5lcicsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzFFMTEyNicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgICBoZWlnaHQ6IHdpbmRvdy5pbm5lckhlaWdodCxcbiAgICB9LFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NlbmU6IFttYXBTY2VuZV0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBwaGFzZXJHYW1lLmV2ZW50cy5vbmNlKCdyZWFkeScsICgpID0+IHtcbiAgICBjb25zdCBjYW52YXMgPSBwaGFzZXJHYW1lLmNhbnZhcztcbiAgICBpZiAoY2FudmFzKSB7XG4gICAgICBjYW52YXMuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pO1xuICAgIH1cbiAgfSk7XG5cbiAgLy8gTW91bnQgZGllZ2V0aWMgSFRNTC9DU1Mgd2FyLXJvb20gSFVEXG4gIG5ldyBXYXJSb29tVUkoc2ltLCBhdWRpbyk7XG5cbiAgLy8gRXhwb3NlIGRldGVybWluaXN0aWMgaGFuZGxlIGZvciBhdXRvbWF0ZWQgcGxheXRlc3RzICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzID0gc2ltLnN0YXRlO1xuICAgICAgY29uc3Qgc2VjZWRlZENvdW50ID0gUFJPVklOQ0VfT1JERVIuZmlsdGVyKChpZCkgPT4gcy5wcm92aW5jZXNbaWRdLnNlY2VkZWQpLmxlbmd0aDtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzLnNjb3JlLFxuICAgICAgICBsaXZlczogcy5zdGFiaWxpdHksXG4gICAgICAgIHNlYXNvbkluZGV4OiBzLnNlYXNvbkluZGV4LFxuICAgICAgICB0cmVhc3VyeTogcy50cmVhc3VyeSxcbiAgICAgICAgc2lsdmVyQ29udGVudDogcy5zaWx2ZXJDb250ZW50LFxuICAgICAgICBpbmZsYXRpb246IHMuaW5mbGF0aW9uLFxuICAgICAgICBzdGFiaWxpdHk6IHMuc3RhYmlsaXR5LFxuICAgICAgICBzZWxlY3RlZFByb3ZpbmNlOiBzLnNlbGVjdGVkUHJvdmluY2UsXG4gICAgICAgIHNlY2VkZWRDb3VudCxcbiAgICAgICAgaGFzQWN0aXZlQ3Jpc2lzOiBCb29sZWFuKHMuYWN0aXZlQ3Jpc2lzKSxcbiAgICAgICAgcGxheWVyOiB7IHg6IDAsIHk6IDAgfSxcbiAgICAgIH07XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICAvLyBBZHZhbmNlIFBoYXNlciBzY2VuZSBhbmltYXRpb24gZGV0ZXJtaW5pc3RpY2FsbHlcbiAgICAgIGNvbnN0IGZyYW1lcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAqIDYwKSk7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGZyYW1lczsgaSsrKSB7XG4gICAgICAgIG1hcFNjZW5lLnVwZGF0ZShpICogMTYuNjcsIDE2LjY3KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgcGhhc2VyR2FtZS5zY2VuZS5wYXVzZSgnTWFwU2NlbmUnKTtcbiAgICB9LFxuICAgIHJlc3VtZSgpIHtcbiAgICAgIHBoYXNlckdhbWUuc2NlbmUucmVzdW1lKCdNYXBTY2VuZScpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgc2VsZWN0UHJvdmluY2UoaWQ6IFByb3ZpbmNlSWQpIHtcbiAgICAgIHNpbS5zZWxlY3RQcm92aW5jZShpZCk7XG4gICAgfSxcbiAgICBhZHZhbmNlU2Vhc29uKCkge1xuICAgICAgc2ltLmFkdmFuY2VTZWFzb24oKTtcbiAgICB9LFxuICAgIGRlYmFzZUNvaW5hZ2UoKSB7XG4gICAgICBzaW0uZGViYXNlQ29pbmFnZSgpO1xuICAgIH0sXG4gICAgcmVjcnVpdE1lcmNlbmFyaWVzKCkge1xuICAgICAgc2ltLnJlY3J1aXRNZXJjZW5hcmllcygpO1xuICAgIH0sXG4gICAgY2hvb3NlQ3Jpc2lzKGluZGV4OiBudW1iZXIpIHtcbiAgICAgIHNpbS5jaG9vc2VDcmlzaXMoaW5kZXgpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpIHtcbiAgICAgIHNpbS5yZXN0YXJ0KCk7XG4gICAgfSxcbiAgfTtcbn1cblxudm9pZCBib290c3RyYXAoKTtcbiIsICJpbXBvcnQgdHlwZSB7IFByb3ZpbmNlQ29uZmlnLCBQcm92aW5jZUlkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgUFJPVklOQ0VfT1JERVI6IFByb3ZpbmNlSWRbXSA9IFtcbiAgJ2l0YWxpYScsXG4gICdnYWxsaWEnLFxuICAnaGlzcGFuaWEnLFxuICAnYnJpdGFubmlhJyxcbiAgJ2FmcmljYScsXG4gICdpbGx5cmljdW0nLFxuXTtcblxuZXhwb3J0IGNvbnN0IFBST1ZJTkNFX0NPTkZJR1M6IFJlY29yZDxQcm92aW5jZUlkLCBQcm92aW5jZUNvbmZpZz4gPSB7XG4gIGl0YWxpYToge1xuICAgIGlkOiAnaXRhbGlhJyxcbiAgICBuYW1lOiAnSXRhbGlhJyxcbiAgICBzdWJ0aXRsZTogJ0ltcGVyaWFsIFNlYXQgb2YgUmF2ZW5uYScsXG4gICAgbng6IDAuNTYyLFxuICAgIG55OiAwLjU0NSxcbiAgICBuZWlnaGJvcnM6IFsnZ2FsbGlhJywgJ2lsbHlyaWN1bScsICdhZnJpY2EnXSxcbiAgICBiYXNlVGF4OiA1MixcbiAgICBiYXNlVXBrZWVwOiAyNCxcbiAgICBpbml0aWFsTG95YWx0eTogODIsXG4gICAgaW5pdGlhbFRocmVhdDogMTgsXG4gICAgaXNGcm9udGllcjogZmFsc2UsXG4gICAgcG9seWdvbjogW1xuICAgICAgWzAuNDk1LCAwLjQzNV0sXG4gICAgICBbMC41NTUsIDAuNDE1XSxcbiAgICAgIFswLjU5NSwgMC40OTVdLFxuICAgICAgWzAuNjQ4LCAwLjYwNV0sXG4gICAgICBbMC42MTgsIDAuNjg4XSxcbiAgICAgIFswLjU1MiwgMC42OTVdLFxuICAgICAgWzAuNTE1LCAwLjU0NV0sXG4gICAgICBbMC40ODgsIDAuNDc4XSxcbiAgICBdLFxuICB9LFxuICBnYWxsaWE6IHtcbiAgICBpZDogJ2dhbGxpYScsXG4gICAgbmFtZTogJ0dhbGxpYScsXG4gICAgc3VidGl0bGU6ICdSaGluZSBGcm9udGllciBTaGllbGQnLFxuICAgIG54OiAwLjM2NSxcbiAgICBueTogMC4zNzUsXG4gICAgbmVpZ2hib3JzOiBbJ2JyaXRhbm5pYScsICdoaXNwYW5pYScsICdpdGFsaWEnXSxcbiAgICBiYXNlVGF4OiA0NCxcbiAgICBiYXNlVXBrZWVwOiAyOCxcbiAgICBpbml0aWFsTG95YWx0eTogNjYsXG4gICAgaW5pdGlhbFRocmVhdDogNDQsXG4gICAgaXNGcm9udGllcjogdHJ1ZSxcbiAgICBwb2x5Z29uOiBbXG4gICAgICBbMC4yNDUsIDAuMzA1XSxcbiAgICAgIFswLjM3NSwgMC4yNDVdLFxuICAgICAgWzAuNDY4LCAwLjI4NV0sXG4gICAgICBbMC40NTUsIDAuNDU1XSxcbiAgICAgIFswLjM3MiwgMC41MDVdLFxuICAgICAgWzAuMjg1LCAwLjQ4NV0sXG4gICAgXSxcbiAgfSxcbiAgaGlzcGFuaWE6IHtcbiAgICBpZDogJ2hpc3BhbmlhJyxcbiAgICBuYW1lOiAnSGlzcGFuaWEnLFxuICAgIHN1YnRpdGxlOiAnU2lsdmVyIE1pbmVzICYgRXN0YXRlcycsXG4gICAgbng6IDAuMjQyLFxuICAgIG55OiAwLjYyNSxcbiAgICBuZWlnaGJvcnM6IFsnZ2FsbGlhJywgJ2FmcmljYSddLFxuICAgIGJhc2VUYXg6IDQyLFxuICAgIGJhc2VVcGtlZXA6IDE2LFxuICAgIGluaXRpYWxMb3lhbHR5OiA3NixcbiAgICBpbml0aWFsVGhyZWF0OiAxNixcbiAgICBpc0Zyb250aWVyOiBmYWxzZSxcbiAgICBwb2x5Z29uOiBbXG4gICAgICBbMC4xNTUsIDAuNTA1XSxcbiAgICAgIFswLjM0NSwgMC41MjVdLFxuICAgICAgWzAuMzM1LCAwLjY2NV0sXG4gICAgICBbMC4yMTUsIDAuNzY1XSxcbiAgICAgIFswLjE0NSwgMC43MDVdLFxuICAgIF0sXG4gIH0sXG4gIGJyaXRhbm5pYToge1xuICAgIGlkOiAnYnJpdGFubmlhJyxcbiAgICBuYW1lOiAnQnJpdGFubmlhJyxcbiAgICBzdWJ0aXRsZTogJ0ZhciBOb3J0aGVybiBXYWxsJyxcbiAgICBueDogMC4yOTIsXG4gICAgbnk6IDAuMTY1LFxuICAgIG5laWdoYm9yczogWydnYWxsaWEnXSxcbiAgICBiYXNlVGF4OiAyNixcbiAgICBiYXNlVXBrZWVwOiAyMixcbiAgICBpbml0aWFsTG95YWx0eTogNTQsXG4gICAgaW5pdGlhbFRocmVhdDogMzgsXG4gICAgaXNGcm9udGllcjogdHJ1ZSxcbiAgICBwb2x5Z29uOiBbXG4gICAgICBbMC4yMjgsIDAuMDQ1XSxcbiAgICAgIFswLjMzOCwgMC4wNTVdLFxuICAgICAgWzAuMzYyLCAwLjIwNV0sXG4gICAgICBbMC4yMzIsIDAuMjM1XSxcbiAgICBdLFxuICB9LFxuICBhZnJpY2E6IHtcbiAgICBpZDogJ2FmcmljYScsXG4gICAgbmFtZTogJ0FmcmljYScsXG4gICAgc3VidGl0bGU6ICdHcmFuYXJ5IG9mIHRoZSBXZXN0JyxcbiAgICBueDogMC40NTIsXG4gICAgbnk6IDAuODM1LFxuICAgIG5laWdoYm9yczogWydoaXNwYW5pYScsICdpdGFsaWEnXSxcbiAgICBiYXNlVGF4OiA1OCxcbiAgICBiYXNlVXBrZWVwOiAxOCxcbiAgICBpbml0aWFsTG95YWx0eTogNzIsXG4gICAgaW5pdGlhbFRocmVhdDogMjIsXG4gICAgaXNGcm9udGllcjogZmFsc2UsXG4gICAgcG9seWdvbjogW1xuICAgICAgWzAuMTg1LCAwLjc5NV0sXG4gICAgICBbMC41MjUsIDAuNzQ1XSxcbiAgICAgIFswLjU2OCwgMC45MjVdLFxuICAgICAgWzAuMTc1LCAwLjk1NV0sXG4gICAgXSxcbiAgfSxcbiAgaWxseXJpY3VtOiB7XG4gICAgaWQ6ICdpbGx5cmljdW0nLFxuICAgIG5hbWU6ICdJbGx5cmljdW0nLFxuICAgIHN1YnRpdGxlOiAnRGFudWJlIEdhdGV3YXknLFxuICAgIG54OiAwLjY0OCxcbiAgICBueTogMC40ODIsXG4gICAgbmVpZ2hib3JzOiBbJ2l0YWxpYSddLFxuICAgIGJhc2VUYXg6IDMyLFxuICAgIGJhc2VVcGtlZXA6IDI2LFxuICAgIGluaXRpYWxMb3lhbHR5OiA1OCxcbiAgICBpbml0aWFsVGhyZWF0OiA1MixcbiAgICBpc0Zyb250aWVyOiB0cnVlLFxuICAgIHBvbHlnb246IFtcbiAgICAgIFswLjU3OCwgMC4zNzVdLFxuICAgICAgWzAuNzA1LCAwLjM4NV0sXG4gICAgICBbMC43MzUsIDAuNTc1XSxcbiAgICAgIFswLjY0NSwgMC41OTVdLFxuICAgICAgWzAuNTg1LCAwLjQ2NV0sXG4gICAgXSxcbiAgfSxcbn07XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgUFJPVklOQ0VfQ09ORklHUywgUFJPVklOQ0VfT1JERVIgfSBmcm9tICcuLi9kYXRhL3Byb3ZpbmNlcyc7XG5pbXBvcnQgdHlwZSB7IEltcGVyaWFsU2ltdWxhdGlvbiB9IGZyb20gJy4uL3N5c3RlbXMvc2ltdWxhdGlvbic7XG5pbXBvcnQgdHlwZSB7IEltcGVyaWFsU3RhdGUsIE1hcFRvYXN0RXZlbnQsIFByb3ZpbmNlSWQgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBQcm92aW5jZVZpc3VhbCB7XG4gIGlkOiBQcm92aW5jZUlkO1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHJpbmc6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHRva2VuOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHJhaWRlckJhZGdlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHBsYXF1ZUJnOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBuYW1lVGV4dDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIGxveWFsdHlGaWxsOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBlY29uUGlwOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xufVxuXG5leHBvcnQgY2xhc3MgTWFwU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIHNpbSE6IEltcGVyaWFsU2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBtYXBJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSB0ZXJyaXRvcnlHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcm9hZHNHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdmlnbmV0dGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZHVzdE1vdGVzOiBBcnJheTx7IHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkFyYzsgdng6IG51bWJlcjsgdnk6IG51bWJlcjsgcGhhc2U6IG51bWJlciB9PiA9IFtdO1xuICBwcml2YXRlIHZpc3VhbHMgPSBuZXcgTWFwPFByb3ZpbmNlSWQsIFByb3ZpbmNlVmlzdWFsPigpO1xuICBwcml2YXRlIG1hcFJlY3QgPSB7IHg6IDAsIHk6IDAsIHc6IDEyODAsIGg6IDcyMCB9O1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuXG4gIC8vIEJvdW5kIGxpc3RlbmVyIHJlZnMgZm9yIGNsZWFuIHNodXRkb3duXG4gIHByaXZhdGUgb25TdGF0ZUNoYW5nZWRCb3VuZCE6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB2b2lkO1xuICBwcml2YXRlIG9uTWFwVG9hc3RCb3VuZCE6ICh0OiBNYXBUb2FzdEV2ZW50KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uQ2FtZXJhU2hha2VCb3VuZCE6IChpbnRlbnNpdHk6IG51bWJlcikgPT4gdm9pZDtcbiAgcHJpdmF0ZSBvblJlc2l6ZUJvdW5kITogKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnTWFwU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIHNldFNpbXVsYXRpb24oc2ltOiBJbXBlcmlhbFNpbXVsYXRpb24pOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZW1waXJlX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvZW1waXJlX21hcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2ltcGVyaWFsX2VhZ2xlJywgJ2Fzc2V0cy9zcHJpdGVzL2ltcGVyaWFsX2VhZ2xlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncmViZWxfc3RhbmRhcmQnLCAnYXNzZXRzL3Nwcml0ZXMvcmViZWxfc3RhbmRhcmQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdmcm9udGllcl9yYWlkZXJzJywgJ2Fzc2V0cy9zcHJpdGVzL2Zyb250aWVyX3JhaWRlcnMucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzaWx2ZXJfY29pbicsICdhc3NldHMvc3ByaXRlcy9zaWx2ZXJfY29pbi5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkID0gMDtcbiAgICB0aGlzLnZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLmR1c3RNb3RlcyA9IFtdO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBwYXJjaG1lbnQgbWFwXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdlbXBpcmVfbWFwJykuc2V0T3JpZ2luKDAsIDApLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gTW9zYWljIHRlcnJpdG9yeSBoaWdobGlnaHRzICYgUm9tYW4gcm9hZHNcbiAgICB0aGlzLnRlcnJpdG9yeUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5yb2Fkc0dmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG5cbiAgICAvLyAzLiBQcm92aW5jZSBpbnRlcmFjdGl2ZSB0b2tlbnNcbiAgICBmb3IgKGNvbnN0IGlkIG9mIFBST1ZJTkNFX09SREVSKSB7XG4gICAgICB0aGlzLmNyZWF0ZVByb3ZpbmNlVmlzdWFsKGlkKTtcbiAgICB9XG5cbiAgICAvLyA0LiBXYXJtIFJhdmVubmEgY2FuZGxlbGlnaHQgdmlnbmV0dGUgJiBhbWJpZW50IGR1c3QgbW90ZXNcbiAgICB0aGlzLnZpZ25ldHRlR2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAyNDsgaSsrKSB7XG4gICAgICBjb25zdCBtb3RlID0gdGhpcy5hZGRcbiAgICAgICAgLmNpcmNsZShcbiAgICAgICAgICBQaGFzZXIuTWF0aC5CZXR3ZWVuKDQwLCB0aGlzLnNjYWxlLndpZHRoIC0gNDApLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkJldHdlZW4oNDAsIHRoaXMuc2NhbGUuaGVpZ2h0IC0gNDApLFxuICAgICAgICAgIFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigxLjIsIDIuOCksXG4gICAgICAgICAgMHhkNGFmMzcsXG4gICAgICAgICAgUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuMDgsIDAuMjUpXG4gICAgICAgIClcbiAgICAgICAgLnNldERlcHRoKDIxKTtcbiAgICAgIHRoaXMuZHVzdE1vdGVzLnB1c2goe1xuICAgICAgICBzcHJpdGU6IG1vdGUsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTYsIDYpLFxuICAgICAgICB2eTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKC05LCAtMiksXG4gICAgICAgIHBoYXNlOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSAqIDIpLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gNS4gU3Vic2NyaWJlIHRvIHNpbXVsYXRpb24gJiByZXNpemUgZXZlbnRzXG4gICAgdGhpcy5vblN0YXRlQ2hhbmdlZEJvdW5kID0gKHMpID0+IHRoaXMuc3luY0Zyb21TdGF0ZShzKTtcbiAgICB0aGlzLm9uTWFwVG9hc3RCb3VuZCA9ICh0KSA9PiB0aGlzLnNwYXduRmxvYXRpbmdUb2FzdCh0KTtcbiAgICB0aGlzLm9uQ2FtZXJhU2hha2VCb3VuZCA9IChpbnRlbnNpdHkpID0+IHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDIyMCwgaW50ZW5zaXR5KTtcbiAgICB0aGlzLm9uUmVzaXplQm91bmQgPSAoKSA9PiB0aGlzLmxheW91dE1hcCgpO1xuXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgdGhpcy5vblN0YXRlQ2hhbmdlZEJvdW5kKTtcbiAgICAgIHRoaXMuc2ltLm9uKCdtYXBUb2FzdCcsIHRoaXMub25NYXBUb2FzdEJvdW5kKTtcbiAgICAgIHRoaXMuc2ltLm9uKCdjYW1lcmFTaGFrZScsIHRoaXMub25DYW1lcmFTaGFrZUJvdW5kKTtcbiAgICB9XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcblxuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgICAgdGhpcy5zaW0ub2ZmKCdzdGF0ZUNoYW5nZWQnLCB0aGlzLm9uU3RhdGVDaGFuZ2VkQm91bmQpO1xuICAgICAgICB0aGlzLnNpbS5vZmYoJ21hcFRvYXN0JywgdGhpcy5vbk1hcFRvYXN0Qm91bmQpO1xuICAgICAgICB0aGlzLnNpbS5vZmYoJ2NhbWVyYVNoYWtlJywgdGhpcy5vbkNhbWVyYVNoYWtlQm91bmQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5sYXlvdXRNYXAoKTtcbiAgICBpZiAodGhpcy5zaW0pIHtcbiAgICAgIHRoaXMuc3luY0Zyb21TdGF0ZSh0aGlzLnNpbS5zdGF0ZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVQcm92aW5jZVZpc3VhbChpZDogUHJvdmluY2VJZCk6IHZvaWQge1xuICAgIGNvbnN0IGNmZyA9IFBST1ZJTkNFX0NPTkZJR1NbaWRdO1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXREZXB0aCgxMCk7XG5cbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDMyLCAweGQ0YWYzNywgMC4xNik7XG4gICAgcmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGQ0YWYzNywgMC45NSk7XG5cbiAgICBjb25zdCB0b2tlbiA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdpbXBlcmlhbF9lYWdsZScpLnNldERpc3BsYXlTaXplKDU0LCA1NCk7XG4gICAgdG9rZW4uc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIHRva2VuLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLnNpbSAmJiB0aGlzLnNpbS5zdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5zaW0uc3RhdGUuYWN0aXZlQ3Jpc2lzKSB7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdFByb3ZpbmNlKGlkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnN0IHJhaWRlckJhZGdlID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZSgyNCwgLTIyLCAnZnJvbnRpZXJfcmFpZGVycycpXG4gICAgICAuc2V0RGlzcGxheVNpemUoMjgsIDI4KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgY29uc3QgcGxhcXVlQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMzYsIDEwNiwgMjQsIDB4MWUxMTI2LCAwLjkyKTtcbiAgICBwbGFxdWVCZy5zZXRTdHJva2VTdHlsZSgxLjUsIDB4YzVhMDU5LCAwLjkpO1xuICAgIHBsYXF1ZUJnLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBwbGFxdWVCZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zaW0gJiYgdGhpcy5zaW0uc3RhdGUuc2NyZWVuID09PSAncGxheWluZycgJiYgIXRoaXMuc2ltLnN0YXRlLmFjdGl2ZUNyaXNpcykge1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RQcm92aW5jZShpZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBjb25zdCBuYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgtNSwgMzMsIGNmZy5uYW1lLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNFOERDQzQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpO1xuXG4gICAgY29uc3QgbG95YWx0eVRyYWNrID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDQ0LCA4OCwgNCwgMHgzYjJhNDQsIDAuOTUpO1xuICAgIGNvbnN0IGxveWFsdHlGaWxsID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoLTQ0LCA0NCwgODgsIDQsIDB4NTliMzg3LCAxKVxuICAgICAgLnNldE9yaWdpbigwLCAwLjUpO1xuXG4gICAgY29uc3QgZWNvblBpcCA9IHRoaXMuYWRkLmNpcmNsZSg0NCwgMzMsIDQuNSwgMHhkNGFmMzcsIDEpO1xuICAgIGVjb25QaXAuc2V0U3Ryb2tlU3R5bGUoMSwgMHgxZTExMjYsIDEpO1xuXG4gICAgY29udGFpbmVyLmFkZChbXG4gICAgICByaW5nLFxuICAgICAgdG9rZW4sXG4gICAgICByYWlkZXJCYWRnZSxcbiAgICAgIHBsYXF1ZUJnLFxuICAgICAgbmFtZVRleHQsXG4gICAgICBsb3lhbHR5VHJhY2ssXG4gICAgICBsb3lhbHR5RmlsbCxcbiAgICAgIGVjb25QaXAsXG4gICAgXSk7XG5cbiAgICB0aGlzLnZpc3VhbHMuc2V0KGlkLCB7XG4gICAgICBpZCxcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIHJpbmcsXG4gICAgICB0b2tlbixcbiAgICAgIHJhaWRlckJhZGdlLFxuICAgICAgcGxhcXVlQmcsXG4gICAgICBuYW1lVGV4dCxcbiAgICAgIGxveWFsdHlGaWxsLFxuICAgICAgZWNvblBpcCxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF5b3V0TWFwKCk6IHZvaWQge1xuICAgIGNvbnN0IHZ3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCB2aCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gUmVzZXJ2ZSBzcGFjZSBmb3IgdG9wIEhVRCBhbmQgcmlnaHQgaW5zcGVjdG9yIHBhbmVsIGR1cmluZyBnYW1lcGxheVxuICAgIGNvbnN0IGlzQ29tcGFjdCA9IHZ3IDw9IDkyMCB8fCB2aCA8PSA1MjA7XG4gICAgY29uc3QgdG9wUGFkID0gaXNDb21wYWN0ID8gNDggOiA2MjtcbiAgICBjb25zdCByaWdodFBhZCA9IGlzQ29tcGFjdCA/IDI1NiA6IDMxODtcblxuICAgIGNvbnN0IGF2YWlsVyA9IE1hdGgubWF4KDMyMCwgdncgLSByaWdodFBhZCk7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMjQwLCB2aCAtIHRvcFBhZCk7XG5cbiAgICAvLyBNYXAgc291cmNlIGlzIDIwNDh4MTAyNCAoMjoxKSwgV2VzdGVybiBwcm92aW5jZXMgc3BhbiBueCBpbiBbMC4xNC4uMC43NF0sIG55IGluIFswLjA0Li4wLjk1XVxuICAgIC8vIEZpdCB0aGUgV2VzdGVybiBFbXBpcmUgKDAuNzYgb2YgbWFwIHdpZHRoKSBjbGVhbmx5IGludG8gYXZhaWxXIHggYXZhaWxIXG4gICAgY29uc3Qgc2NhbGVYID0gYXZhaWxXIC8gKDIwNDggKiAwLjcyKTtcbiAgICBjb25zdCBzY2FsZVkgPSBhdmFpbEggLyAxMDI0O1xuICAgIGNvbnN0IHNjYWxlID0gTWF0aC5tYXgoTWF0aC5taW4oc2NhbGVYLCBzY2FsZVkpLCBNYXRoLm1heCh2dyAvIDIwNDgsIHZoIC8gMTAyNCkgKiAwLjk1KTtcblxuICAgIGNvbnN0IG1hcFcgPSAyMDQ4ICogc2NhbGU7XG4gICAgY29uc3QgbWFwSCA9IDEwMjQgKiBzY2FsZTtcblxuICAgIC8vIENlbnRlciB0aGUgV2VzdGVybiBwcm92aW5jZXMgKGNlbnRlcmVkIGF0IG54PTAuNDMsIG55PTAuNTApIGluc2lkZSB0aGUgdmlzaWJsZSBwbGF5ZmllbGRcbiAgICBjb25zdCB0YXJnZXRDZW50ZXJYID0gYXZhaWxXICogMC41O1xuICAgIGNvbnN0IHRhcmdldENlbnRlclkgPSB0b3BQYWQgKyBhdmFpbEggKiAwLjU7XG4gICAgbGV0IG1hcFggPSB0YXJnZXRDZW50ZXJYIC0gbWFwVyAqIDAuNDM7XG4gICAgbGV0IG1hcFkgPSB0YXJnZXRDZW50ZXJZIC0gbWFwSCAqIDAuNTtcblxuICAgIC8vIENsYW1wIHNvIG5vIGJsYW5rIHZvaWQgYXBwZWFycyBvbiBlZGdlc1xuICAgIG1hcFggPSBNYXRoLm1pbigwLCBNYXRoLm1heCh2dyAtIG1hcFcsIG1hcFgpKTtcbiAgICBtYXBZID0gTWF0aC5taW4odG9wUGFkICogMC4zLCBNYXRoLm1heCh2aCAtIG1hcEgsIG1hcFkpKTtcblxuICAgIHRoaXMubWFwUmVjdCA9IHsgeDogbWFwWCwgeTogbWFwWSwgdzogbWFwVywgaDogbWFwSCB9O1xuICAgIHRoaXMubWFwSW1hZ2Uuc2V0UG9zaXRpb24obWFwWCwgbWFwWSkuc2V0RGlzcGxheVNpemUobWFwVywgbWFwSCk7XG5cbiAgICAvLyBSZXBvc2l0aW9uIHByb3ZpbmNlIHRva2Vuc1xuICAgIGNvbnN0IHRva2VuU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLm1pbihhdmFpbFcsIGF2YWlsSCkgLyA2ODAsIDAuNzIsIDEuMDUpO1xuICAgIGZvciAoY29uc3QgaWQgb2YgUFJPVklOQ0VfT1JERVIpIHtcbiAgICAgIGNvbnN0IGNmZyA9IFBST1ZJTkNFX0NPTkZJR1NbaWRdO1xuICAgICAgY29uc3QgdmlzID0gdGhpcy52aXN1YWxzLmdldChpZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG4gICAgICB2aXMuY29udGFpbmVyLnNldFBvc2l0aW9uKG1hcFggKyBjZmcubnggKiBtYXBXLCBtYXBZICsgY2ZnLm55ICogbWFwSCk7XG4gICAgICB2aXMuY29udGFpbmVyLnNldFNjYWxlKHRva2VuU2NhbGUpO1xuICAgIH1cblxuICAgIC8vIFJlZHJhdyBzdWJ0bGUgY2FuZGxlbGl0IHZpZ25ldHRlIGJvcmRlclxuICAgIHRoaXMudmlnbmV0dGVHZnguY2xlYXIoKTtcbiAgICB0aGlzLnZpZ25ldHRlR2Z4LmZpbGxTdHlsZSgweDE0MGExYSwgMC4zNCk7XG4gICAgdGhpcy52aWduZXR0ZUdmeC5maWxsUmVjdCgwLCAwLCB2dywgdG9wUGFkKTtcbiAgICB0aGlzLnZpZ25ldHRlR2Z4LmxpbmVTdHlsZSgzLCAweGM1YTA1OSwgMC4zNSk7XG4gICAgdGhpcy52aWduZXR0ZUdmeC5zdHJva2VSZWN0KDIsIHRvcFBhZCwgdncgLSA0LCB2aCAtIHRvcFBhZCAtIDIpO1xuXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICB0aGlzLnJlZHJhd1RlcnJpdG9yaWVzQW5kUm9hZHModGhpcy5zaW0uc3RhdGUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzeW5jRnJvbVN0YXRlKHN0YXRlOiBJbXBlcmlhbFN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5yZWRyYXdUZXJyaXRvcmllc0FuZFJvYWRzKHN0YXRlKTtcblxuICAgIGZvciAoY29uc3QgaWQgb2YgUFJPVklOQ0VfT1JERVIpIHtcbiAgICAgIGNvbnN0IHAgPSBzdGF0ZS5wcm92aW5jZXNbaWRdO1xuICAgICAgY29uc3QgdmlzID0gdGhpcy52aXN1YWxzLmdldChpZCk7XG4gICAgICBpZiAoIXZpcykgY29udGludWU7XG5cbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzdGF0ZS5zZWxlY3RlZFByb3ZpbmNlID09PSBpZCAmJiBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJztcbiAgICAgIHZpcy5yaW5nLnNldFZpc2libGUoaXNTZWxlY3RlZCB8fCBwLnNlY2VkZWQpO1xuICAgICAgaWYgKHAuc2VjZWRlZCkge1xuICAgICAgICB2aXMucmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGM4M2UzZiwgMC45NSk7XG4gICAgICAgIHZpcy5yaW5nLnNldEZpbGxTdHlsZSgweDllMmEyYiwgaXNTZWxlY3RlZCA/IDAuMyA6IDAuMTYpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdmlzLnJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhkNGFmMzcsIDAuOTgpO1xuICAgICAgICB2aXMucmluZy5zZXRGaWxsU3R5bGUoMHhkNGFmMzcsIDAuMTgpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCB0YXJnZXRLZXkgPSBwLnNlY2VkZWQgPyAncmViZWxfc3RhbmRhcmQnIDogJ2ltcGVyaWFsX2VhZ2xlJztcbiAgICAgIGlmICh2aXMudG9rZW4udGV4dHVyZS5rZXkgIT09IHRhcmdldEtleSkge1xuICAgICAgICB2aXMudG9rZW4uc2V0VGV4dHVyZSh0YXJnZXRLZXkpLnNldERpc3BsYXlTaXplKDU0LCA1NCk7XG4gICAgICB9XG5cbiAgICAgIHZpcy5yYWlkZXJCYWRnZS5zZXRWaXNpYmxlKCFwLnNlY2VkZWQgJiYgcC50aHJlYXQgPj0gNTApO1xuICAgICAgdmlzLnBsYXF1ZUJnLnNldFN0cm9rZVN0eWxlKFxuICAgICAgICBpc1NlbGVjdGVkID8gMi41IDogMS41LFxuICAgICAgICBwLnNlY2VkZWQgPyAweGM4M2UzZiA6IGlzU2VsZWN0ZWQgPyAweGZmZGY3OCA6IDB4YzVhMDU5LFxuICAgICAgICAxXG4gICAgICApO1xuXG4gICAgICAvLyBMb3lhbHR5IGJhclxuICAgICAgY29uc3QgcGN0ID0gUGhhc2VyLk1hdGguQ2xhbXAocC5sb3lhbHR5IC8gMTAwLCAwLCAxKTtcbiAgICAgIHZpcy5sb3lhbHR5RmlsbC53aWR0aCA9IE1hdGgubWF4KDIsIE1hdGgucm91bmQoODggKiBwY3QpKTtcbiAgICAgIGNvbnN0IGJhckNvbG9yID0gcC5zZWNlZGVkXG4gICAgICAgID8gMHhjODNlM2ZcbiAgICAgICAgOiBwLmxveWFsdHkgPj0gNjBcbiAgICAgICAgPyAweDU5YjM4N1xuICAgICAgICA6IHAubG95YWx0eSA+PSAzMFxuICAgICAgICA/IDB4ZDRhZjM3XG4gICAgICAgIDogMHhjODNlM2Y7XG4gICAgICB2aXMubG95YWx0eUZpbGwuc2V0RmlsbFN0eWxlKGJhckNvbG9yLCAxKTtcblxuICAgICAgLy8gRWNvbm9taWMgc3RhdGUgcGlwXG4gICAgICBjb25zdCBlY29uQ29sb3IgPVxuICAgICAgICBwLmVjb25vbWljU3RhdGUgPT09ICdjb2luYWdlJ1xuICAgICAgICAgID8gMHhkNGFmMzdcbiAgICAgICAgICA6IHAuZWNvbm9taWNTdGF0ZSA9PT0gJ3N0cmFpbmVkJ1xuICAgICAgICAgID8gMHhlMDlhM2FcbiAgICAgICAgICA6IDB4YzgzZTNmO1xuICAgICAgdmlzLmVjb25QaXAuc2V0RmlsbFN0eWxlKGVjb25Db2xvciwgMSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdUZXJyaXRvcmllc0FuZFJvYWRzKHN0YXRlOiBJbXBlcmlhbFN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy50ZXJyaXRvcnlHZnguY2xlYXIoKTtcbiAgICB0aGlzLnJvYWRzR2Z4LmNsZWFyKCk7XG5cbiAgICBjb25zdCB7IHgsIHksIHcsIGggfSA9IHRoaXMubWFwUmVjdDtcblxuICAgIC8vIDEuIFN1YnRsZSBtb3NhaWMgdGVycml0b3J5IGZpbGxzXG4gICAgZm9yIChjb25zdCBpZCBvZiBQUk9WSU5DRV9PUkRFUikge1xuICAgICAgY29uc3QgY2ZnID0gUFJPVklOQ0VfQ09ORklHU1tpZF07XG4gICAgICBjb25zdCBwID0gc3RhdGUucHJvdmluY2VzW2lkXTtcbiAgICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSBzdGF0ZS5zZWxlY3RlZFByb3ZpbmNlID09PSBpZCAmJiBzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJztcblxuICAgICAgY29uc3QgZmlsbENvbG9yID0gcC5zZWNlZGVkID8gMHg5ZTJhMmIgOiBpc1NlbGVjdGVkID8gMHg0YTI1NDUgOiAweDJlMWEzNjtcbiAgICAgIGNvbnN0IGZpbGxBbHBoYSA9IHAuc2VjZWRlZCA/IDAuMjggOiBpc1NlbGVjdGVkID8gMC4yMiA6IDAuMTtcbiAgICAgIGNvbnN0IGxpbmVDb2xvciA9IHAuc2VjZWRlZCA/IDB4YzgzZTNmIDogaXNTZWxlY3RlZCA/IDB4ZDRhZjM3IDogMHhjNWEwNTk7XG4gICAgICBjb25zdCBsaW5lQWxwaGEgPSBwLnNlY2VkZWQgPyAwLjcyIDogaXNTZWxlY3RlZCA/IDAuNzUgOiAwLjI4O1xuXG4gICAgICB0aGlzLnRlcnJpdG9yeUdmeC5maWxsU3R5bGUoZmlsbENvbG9yLCBmaWxsQWxwaGEpO1xuICAgICAgdGhpcy50ZXJyaXRvcnlHZngubGluZVN0eWxlKGlzU2VsZWN0ZWQgPyAyLjUgOiAxLjUsIGxpbmVDb2xvciwgbGluZUFscGhhKTtcbiAgICAgIHRoaXMudGVycml0b3J5R2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgY2ZnLnBvbHlnb24uZm9yRWFjaCgoW3B4LCBweV0sIGlkeCkgPT4ge1xuICAgICAgICBjb25zdCBzeCA9IHggKyBweCAqIHc7XG4gICAgICAgIGNvbnN0IHN5ID0geSArIHB5ICogaDtcbiAgICAgICAgaWYgKGlkeCA9PT0gMCkgdGhpcy50ZXJyaXRvcnlHZngubW92ZVRvKHN4LCBzeSk7XG4gICAgICAgIGVsc2UgdGhpcy50ZXJyaXRvcnlHZngubGluZVRvKHN4LCBzeSk7XG4gICAgICB9KTtcbiAgICAgIHRoaXMudGVycml0b3J5R2Z4LmNsb3NlUGF0aCgpO1xuICAgICAgdGhpcy50ZXJyaXRvcnlHZnguZmlsbFBhdGgoKTtcbiAgICAgIHRoaXMudGVycml0b3J5R2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG5cbiAgICAvLyAyLiBJbXBlcmlhbCBSb21hbiByb2FkcyBjb25uZWN0aW5nIG5laWdoYm9yaW5nIHByb3ZpbmNlc1xuICAgIGNvbnN0IGRyYXduID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgZm9yIChjb25zdCBpZCBvZiBQUk9WSU5DRV9PUkRFUikge1xuICAgICAgY29uc3QgY2ZnID0gUFJPVklOQ0VfQ09ORklHU1tpZF07XG4gICAgICBjb25zdCBwMSA9IHN0YXRlLnByb3ZpbmNlc1tpZF07XG4gICAgICBmb3IgKGNvbnN0IG5pZCBvZiBjZmcubmVpZ2hib3JzKSB7XG4gICAgICAgIGNvbnN0IGtleSA9IFtpZCwgbmlkXS5zb3J0KCkuam9pbignLScpO1xuICAgICAgICBpZiAoZHJhd24uaGFzKGtleSkpIGNvbnRpbnVlO1xuICAgICAgICBkcmF3bi5hZGQoa2V5KTtcblxuICAgICAgICBjb25zdCBuY2ZnID0gUFJPVklOQ0VfQ09ORklHU1tuaWRdO1xuICAgICAgICBjb25zdCBwMiA9IHN0YXRlLnByb3ZpbmNlc1tuaWRdO1xuICAgICAgICBjb25zdCBzZXZlcmVkID0gcDEuc2VjZWRlZCB8fCBwMi5zZWNlZGVkO1xuXG4gICAgICAgIHRoaXMucm9hZHNHZngubGluZVN0eWxlKFxuICAgICAgICAgIHNldmVyZWQgPyAyLjUgOiAyLFxuICAgICAgICAgIHNldmVyZWQgPyAweGM4M2UzZiA6IDB4YzVhMDU5LFxuICAgICAgICAgIHNldmVyZWQgPyAwLjcgOiAwLjQ1XG4gICAgICAgICk7XG4gICAgICAgIHRoaXMucm9hZHNHZnguYmVnaW5QYXRoKCk7XG4gICAgICAgIHRoaXMucm9hZHNHZngubW92ZVRvKHggKyBjZmcubnggKiB3LCB5ICsgY2ZnLm55ICogaCk7XG4gICAgICAgIHRoaXMucm9hZHNHZngubGluZVRvKHggKyBuY2ZnLm54ICogdywgeSArIG5jZmcubnkgKiBoKTtcbiAgICAgICAgdGhpcy5yb2Fkc0dmeC5zdHJva2VQYXRoKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVG9hc3QodG9hc3Q6IE1hcFRvYXN0RXZlbnQpOiB2b2lkIHtcbiAgICBjb25zdCB2aXMgPSB0aGlzLnZpc3VhbHMuZ2V0KHRvYXN0LnByb3ZpbmNlSWQpO1xuICAgIGlmICghdmlzKSByZXR1cm47XG4gICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgLnRleHQodmlzLmNvbnRhaW5lci54LCB2aXMuY29udGFpbmVyLnkgLSAzNCwgdG9hc3QudGV4dCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiB0b2FzdC5jb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzE0MEExQScsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCgzMCk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogbGFiZWwsXG4gICAgICB5OiBsYWJlbC55IC0gMzYsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiAxMjUwLFxuICAgICAgZWFzZTogJ0N1YmljLk91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBsYWJlbC5kZXN0cm95KCksXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG5cbiAgICAvLyBHZW50bGUgcHVsc2Ugb24gc2VsZWN0ZWQgcmluZyAmIHJhaWRlciB3YXJuaW5nIGJhZGdlc1xuICAgIGNvbnN0IHB1bHNlID0gMSArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDMuNikgKiAwLjA4O1xuICAgIGNvbnN0IGJhc2VSYWlkZXJTY2FsZSA9IDI4IC8gMjU2O1xuICAgIGNvbnN0IHJhaWRlclB1bHNlID0gYmFzZVJhaWRlclNjYWxlICogKDAuOTYgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiA1LjApICogMC4wOCk7XG4gICAgZm9yIChjb25zdCB2aXMgb2YgdGhpcy52aXN1YWxzLnZhbHVlcygpKSB7XG4gICAgICBpZiAodmlzLnJpbmcudmlzaWJsZSkge1xuICAgICAgICB2aXMucmluZy5zZXRTY2FsZShwdWxzZSk7XG4gICAgICB9XG4gICAgICBpZiAodmlzLnJhaWRlckJhZGdlLnZpc2libGUpIHtcbiAgICAgICAgdmlzLnJhaWRlckJhZGdlLnNldFNjYWxlKHJhaWRlclB1bHNlKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBDYW5kbGVsaWdodCBkdXN0IG1vdGVzIGRyaWZ0aW5nIGFjcm9zcyB0aGUgd2FyIHJvb21cbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5kdXN0TW90ZXMpIHtcbiAgICAgIG0uc3ByaXRlLnggKz0gKG0udnggKyBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKyBtLnBoYXNlKSAqIDQpICogZHQ7XG4gICAgICBtLnNwcml0ZS55ICs9IG0udnkgKiBkdDtcbiAgICAgIGlmIChtLnNwcml0ZS55IDwgLTEwKSB7XG4gICAgICAgIG0uc3ByaXRlLnkgPSB2aCArIDEwO1xuICAgICAgICBtLnNwcml0ZS54ID0gUGhhc2VyLk1hdGguQmV0d2VlbigyMCwgTWF0aC5tYXgoNDAsIHZ3IC0gMjApKTtcbiAgICAgIH1cbiAgICAgIGlmIChtLnNwcml0ZS54IDwgLTEwKSBtLnNwcml0ZS54ID0gdncgKyAxMDtcbiAgICAgIGlmIChtLnNwcml0ZS54ID4gdncgKyAxMCkgbS5zcHJpdGUueCA9IC0xMDtcbiAgICB9XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCB0eXBlIFNvdW5kS2V5ID1cbiAgfCAnd2F4X2NsaWNrJ1xuICB8ICdjb2luX2NsaW5rJ1xuICB8ICdkZWJhc2VfZm9yZ2UnXG4gIHwgJ3BhcmNobWVudCdcbiAgfCAnY3Jpc2lzX2hvcm4nXG4gIHwgJ3JlYmVsX2RydW0nXG4gIHwgJ3NlYXNvbl9hZHZhbmNlJ1xuICB8ICd2aWN0b3J5X2ZhbmZhcmUnO1xuXG5leHBvcnQgY2xhc3MgV2FyUm9vbUF1ZGlvIHtcbiAgcHJpdmF0ZSByZWFkb25seSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM2LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICd0d2lsaWdodF9vZl9yYXZlbm5hX211dGVkJyxcbiAgICAgIGRlZmF1bHRTZnhNaW5HYXBNczogNDAsXG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgYXN5bmMgaW5pdEFuZFVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5sb2FkZWQpIHtcbiAgICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICAgIGJnbTogJ2Fzc2V0cy9hdWRpby9yYXZlbm5hX3RoZW1lLm1wMycsXG4gICAgICAgIHdheF9jbGljazogJ2Fzc2V0cy9hdWRpby93YXhfY2xpY2sud2F2JyxcbiAgICAgICAgY29pbl9jbGluazogJ2Fzc2V0cy9hdWRpby9jb2luX2NsaW5rLndhdicsXG4gICAgICAgIGRlYmFzZV9mb3JnZTogJ2Fzc2V0cy9hdWRpby9kZWJhc2VfZm9yZ2Uud2F2JyxcbiAgICAgICAgcGFyY2htZW50OiAnYXNzZXRzL2F1ZGlvL3BhcmNobWVudC53YXYnLFxuICAgICAgICBjcmlzaXNfaG9ybjogJ2Fzc2V0cy9hdWRpby9jcmlzaXNfaG9ybi53YXYnLFxuICAgICAgICByZWJlbF9kcnVtOiAnYXNzZXRzL2F1ZGlvL3JlYmVsX2RydW0ud2F2JyxcbiAgICAgICAgc2Vhc29uX2FkdmFuY2U6ICdhc3NldHMvYXVkaW8vc2Vhc29uX2FkdmFuY2Uud2F2JyxcbiAgICAgICAgdmljdG9yeV9mYW5mYXJlOiAnYXNzZXRzL2F1ZGlvL3ZpY3RvcnlfZmFuZmFyZS53YXYnLFxuICAgICAgfSk7XG4gICAgfVxuICAgIGlmICghdGhpcy5iZ21TdGFydGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNiwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlTZngoa2V5OiBTb3VuZEtleSwgdm9sdW1lID0gMC43KTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMubG9hZGVkKSB7XG4gICAgICB2b2lkIHRoaXMuaW5pdEFuZFVubG9jaygpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoa2V5LCB7IHZvbHVtZSwgaml0dGVyOiAwLjA0IH0pO1xuICB9XG5cbiAgcHVibGljIHRvZ2dsZU11dGUoKTogYm9vbGVhbiB7XG4gICAgdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5kaXNwb3NlKCk7XG4gIH1cbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJy4vaW5kZXguanMnXG5cbmV4cG9ydCB7IEV2ZW50RW1pdHRlciB9XG5leHBvcnQgZGVmYXVsdCBFdmVudEVtaXR0ZXJcbiIsICJpbXBvcnQgdHlwZSB7IENyaXNpc0V2ZW50LCBJbXBlcmlhbFN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5jb25zdCBjbGFtcCA9ICh2OiBudW1iZXIsIGxvOiBudW1iZXIsIGhpOiBudW1iZXIpOiBudW1iZXIgPT4gTWF0aC5tYXgobG8sIE1hdGgubWluKGhpLCB2KSk7XG5cbmV4cG9ydCBjb25zdCBDUklTSVNfRVZFTlRTOiBDcmlzaXNFdmVudFtdID0gW1xuICB7XG4gICAgaWQ6ICdkYW51YmVfZ290aHMnLFxuICAgIHRpdGxlOiAnR290aGljIENvbmZlZGVyYXRpb24gYXQgdGhlIERhbnViZScsXG4gICAgcHJvdmluY2VJZDogJ2lsbHlyaWN1bScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRW52b3lzIG9mIHRoZSBHb3RoaWMgY29uZmVkZXJhdGlvbiByaWRlIHRvIFJhdmVubmEsIGRlbWFuZGluZyBnb2xkIHN1YnNpZGllcyBvciBmZXJ0aWxlIGVzdGF0ZXMgYWxvbmcgdGhlIElsbHlyaWFuIGZyb250aWVyIGJlZm9yZSB3aW50ZXIuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUGF5IEFubnVhbCBHb2xkIFRyaWJ1dGUnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVHJlYXN1cnkgLTYwIFx1MjAyMiBJbGx5cmljdW0gVGhyZWF0IC0yOCBcdTIwMjIgU3RhYmlsaXR5ICszJyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSA2MDtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5pbGx5cmljdW0udGhyZWF0ID0gY2xhbXAocy5wcm92aW5jZXMuaWxseXJpY3VtLnRocmVhdCAtIDI4LCAwLCAxMDApO1xuICAgICAgICAgIHMuc3RhYmlsaXR5ID0gY2xhbXAocy5zdGFiaWxpdHkgKyAzLCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnR29sZCBjaGVzdHMgcXVpZXQgdGhlIERhbnViZSBjaGllZnRhaW5zIGZvciBub3cuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnU2V0dGxlIFRoZW0gYXMgRm9lZGVyYXRpIEFsbGllcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdJbGx5cmljdW0gVGhyZWF0IC0yMCBcdTIwMjIgSWxseXJpY3VtIExveWFsdHkgLTEyIFx1MjAyMiBNZXJjZW5hcnkgUmVsaWFuY2UgKzEyJyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy5wcm92aW5jZXMuaWxseXJpY3VtLnRocmVhdCA9IGNsYW1wKHMucHJvdmluY2VzLmlsbHlyaWN1bS50aHJlYXQgLSAyMCwgMCwgMTAwKTtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5pbGx5cmljdW0ubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLmlsbHlyaWN1bS5sb3lhbHR5IC0gMTIsIDAsIDEwMCk7XG4gICAgICAgICAgcy5tZXJjZW5hcnlSZWxpYW5jZSA9IGNsYW1wKHMubWVyY2VuYXJ5UmVsaWFuY2UgKyAxMiwgMCwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ0ZlZGVyYXRlIHdhcnJpb3JzIGd1YXJkIHRoZSBwYXNzZXMsIHRob3VnaCBSb21hbiBnYXJyaXNvbnMgZ3J1bWJsZS4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdSZWZ1c2UgJiBGb3J0aWZ5IHRoZSBQYXNzZXMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVHJlYXN1cnkgLTI1IFx1MjAyMiBJbGx5cmljdW0gVGhyZWF0ICsxNCBcdTIwMjIgTG95YWx0eSArOCcsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gMjU7XG4gICAgICAgICAgcy5wcm92aW5jZXMuaWxseXJpY3VtLnRocmVhdCA9IGNsYW1wKHMucHJvdmluY2VzLmlsbHlyaWN1bS50aHJlYXQgKyAxNCwgMCwgMTAwKTtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5pbGx5cmljdW0ubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLmlsbHlyaWN1bS5sb3lhbHR5ICsgOCwgMCwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ1RoZSBsZWdpb25zIGNoZWVyIEltcGVyaWFsIHJlc29sdmUsIGJyYWNpbmcgZm9yIGJvcmRlciByYWlkcy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdyaGluZV9jcm9zc2luZycsXG4gICAgdGl0bGU6ICdGcm96ZW4gUmhpbmUgQ3Jvc3NpbmcnLFxuICAgIHByb3ZpbmNlSWQ6ICdnYWxsaWEnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ0EgYml0dGVyIGZyZWV6ZSBoYXMgYnJpZGdlZCB0aGUgUmhpbmUuIE1pZ3JhdGluZyB3YXJiYW5kcyBwb3VyIGludG8gR2FsbGlhLCBidXJuaW5nIHZpbGxhcyBhbmQgc2NhdHRlcmluZyB0YXggY29sbGVjdG9ycy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdEaXNwYXRjaCBSYXZlbm5hIEZpZWxkIEFybXknLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVHJlYXN1cnkgLTU1IFx1MjAyMiBHYWxsaWEgVGhyZWF0IC0yNCBcdTIwMjIgSXRhbGlhIExveWFsdHkgLTYnLFxuICAgICAgICBhcHBseTogKHM6IEltcGVyaWFsU3RhdGUpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5IC09IDU1O1xuICAgICAgICAgIHMucHJvdmluY2VzLmdhbGxpYS50aHJlYXQgPSBjbGFtcChzLnByb3ZpbmNlcy5nYWxsaWEudGhyZWF0IC0gMjQsIDAsIDEwMCk7XG4gICAgICAgICAgcy5wcm92aW5jZXMuaXRhbGlhLmxveWFsdHkgPSBjbGFtcChzLnByb3ZpbmNlcy5pdGFsaWEubG95YWx0eSAtIDYsIDAsIDEwMCk7XG4gICAgICAgICAgcmV0dXJuICdUaGUgY29taXRhdGVuc2VzIGRyaXZlIHJhaWRlcnMgYmFjayBhY3Jvc3MgdGhlIFJoaW5lLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1JlY2FsbCBMZWdpb25zIGZyb20gQnJpdGFubmlhJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0dhbGxpYSBUaHJlYXQgLTIyIFx1MjAyMiBCcml0YW5uaWEgTG95YWx0eSAtMjIgXHUyMDIyIEJyaXRhbm5pYSBUaHJlYXQgKzE1JyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy5wcm92aW5jZXMuZ2FsbGlhLnRocmVhdCA9IGNsYW1wKHMucHJvdmluY2VzLmdhbGxpYS50aHJlYXQgLSAyMiwgMCwgMTAwKTtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5icml0YW5uaWEubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLmJyaXRhbm5pYS5sb3lhbHR5IC0gMjIsIDAsIDEwMCk7XG4gICAgICAgICAgcy5wcm92aW5jZXMuYnJpdGFubmlhLnRocmVhdCA9IGNsYW1wKHMucHJvdmluY2VzLmJyaXRhbm5pYS50aHJlYXQgKyAxNSwgMCwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ0dhbGxpYSBob2xkcywgYnV0IGFiYW5kb25lZCBnYXJyaXNvbnMgaW4gQnJpdGFubmlhIHdoaXNwZXIgb2Ygc2VjZXNzaW9uLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0xldCBMb2NhbCBFc3RhdGVzIEZlbmQgZm9yIFRoZW1zZWx2ZXMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnR2FsbGlhIExveWFsdHkgLTE0IFx1MjAyMiBHYWxsaWEgVGhyZWF0ICsxMiBcdTIwMjIgU3RhYmlsaXR5IC01JyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy5wcm92aW5jZXMuZ2FsbGlhLmxveWFsdHkgPSBjbGFtcChzLnByb3ZpbmNlcy5nYWxsaWEubG95YWx0eSAtIDE0LCAwLCAxMDApO1xuICAgICAgICAgIHMucHJvdmluY2VzLmdhbGxpYS50aHJlYXQgPSBjbGFtcChzLnByb3ZpbmNlcy5nYWxsaWEudGhyZWF0ICsgMTIsIDAsIDEwMCk7XG4gICAgICAgICAgcy5zdGFiaWxpdHkgPSBjbGFtcChzLnN0YWJpbGl0eSAtIDUsIDAsIDEwMCk7XG4gICAgICAgICAgcmV0dXJuICdHYWxsaWMgbm9ibGVzIGZvcnRpZnkgcHJpdmF0ZSBlc3RhdGVzIGFuZCB3aXRoaG9sZCBJbXBlcmlhbCB0YXhlcy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjYXJ0aGFnZV9ncmFpbicsXG4gICAgdGl0bGU6ICdDYXJ0aGFnZSBHcmFpbiBGbGVldCBTdGFsbGVkJyxcbiAgICBwcm92aW5jZUlkOiAnYWZyaWNhJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdOb3J0aCBBZnJpY2FuIGdvdmVybm9ycyBob2xkIGJhY2sgdGhlIGdyYWluIHNoaXBzIGJvdW5kIGZvciBSb21lLCBwcm90ZXN0aW5nIGhhcnNoIGxldmllcyBhbmQgZGViYXNlZCBzaWx2ZXIgY29pbnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnR3JhbnQgVGF4IFJlbGllZiBpbiBBZnJpY2EnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnQWZyaWNhIFRheCAtPiBMb3cgXHUyMDIyIEFmcmljYSBMb3lhbHR5ICsxOCBcdTIwMjIgU3RhYmlsaXR5ICs0JyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy5wcm92aW5jZXMuYWZyaWNhLnRheExldmVsID0gJ2xvdyc7XG4gICAgICAgICAgcy5wcm92aW5jZXMuYWZyaWNhLmxveWFsdHkgPSBjbGFtcChzLnByb3ZpbmNlcy5hZnJpY2EubG95YWx0eSArIDE4LCAwLCAxMDApO1xuICAgICAgICAgIHMuc3RhYmlsaXR5ID0gY2xhbXAocy5zdGFiaWxpdHkgKyA0LCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnR3JhaW4gc2FpbHMgYWdhaW4gZm9yIE9zdGlhLCBlYXNpbmcgYnJlYWQgcmlvdHMgaW4gSXRhbGlhLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1BheSBNZXJjaGFudHMgaW4gUHVyZSBHb2xkIFNvbGlkaScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdUcmVhc3VyeSAtNTAgXHUyMDIyIEluZmxhdGlvbiAtNSUgXHUyMDIyIEFmcmljYSBMb3lhbHR5ICsxMCcsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gNTA7XG4gICAgICAgICAgcy5pbmZsYXRpb24gPSBjbGFtcChzLmluZmxhdGlvbiAtIDUsIDUsIDEwMCk7XG4gICAgICAgICAgcy5wcm92aW5jZXMuYWZyaWNhLmxveWFsdHkgPSBjbGFtcChzLnByb3ZpbmNlcy5hZnJpY2EubG95YWx0eSArIDEwLCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnVHJ1c3RlZCBnb2xkIHJlc3RvcmVzIGNvbmZpZGVuY2UgYWxvbmcgdGhlIENhcnRoYWdlIGRvY2tzLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1NlaXplIFNlbmF0b3JpYWwgR3JhbmFyaWVzIGJ5IEZvcmNlJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1RyZWFzdXJ5ICszMCBcdTIwMjIgQWZyaWNhIExveWFsdHkgLTE4IFx1MjAyMiBTdGFiaWxpdHkgLTYnLFxuICAgICAgICBhcHBseTogKHM6IEltcGVyaWFsU3RhdGUpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5ICs9IDMwO1xuICAgICAgICAgIHMucHJvdmluY2VzLmFmcmljYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuYWZyaWNhLmxveWFsdHkgLSAxOCwgMCwgMTAwKTtcbiAgICAgICAgICBzLnN0YWJpbGl0eSA9IGNsYW1wKHMuc3RhYmlsaXR5IC0gNiwgMCwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ1RoZSBmbGVldCBzYWlscyB1bmRlciBhcm1lZCBndWFyZCwgbGVhdmluZyBiaXR0ZXIgcmVzZW50bWVudCBpbiBBZnJpY2EuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2lsdmVyX21pbmVzJyxcbiAgICB0aXRsZTogJ0hpc3BhbmlhbiBTaWx2ZXIgTWluZXMgRmxvb2RpbmcnLFxuICAgIHByb3ZpbmNlSWQ6ICdoaXNwYW5pYScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnV2F0ZXIgaGFzIGZsb29kZWQgdGhlIGRlZXAgc2hhZnRzIG9mIEhpc3BhbmlhLiBXaXRob3V0IGZyZXNoIHNpbHZlciBidWxsaW9uLCB0aGUgaW1wZXJpYWwgbWludHMgY2Fubm90IHN0cmlrZSBwdXJlIGNvaW5hZ2UuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRnVuZCBIeWRyYXVsaWMgRHJhaW5hZ2UgV29ya3MnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVHJlYXN1cnkgLTU1IFx1MjAyMiBDb2luIFNpbHZlciArNiUgXHUyMDIyIEluZmxhdGlvbiAtNSUnLFxuICAgICAgICBhcHBseTogKHM6IEltcGVyaWFsU3RhdGUpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5IC09IDU1O1xuICAgICAgICAgIHMuc2lsdmVyQ29udGVudCA9IGNsYW1wKHMuc2lsdmVyQ29udGVudCArIDYsIDEwLCAxMDApO1xuICAgICAgICAgIHMuaW5mbGF0aW9uID0gY2xhbXAocy5pbmZsYXRpb24gLSA1LCA1LCAxMDApO1xuICAgICAgICAgIHJldHVybiAnUm9tYW4gZW5naW5lZXJzIGNsZWFyIHRoZSBzaGFmdHMsIHJlc3RvcmluZyBwdXJlIHNpbHZlciBidWxsaW9uLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0JsZW5kIENvcHBlciBpbnRvIHRoZSBNaW50JyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1RyZWFzdXJ5ICs3NSBcdTIwMjIgQ29pbiBTaWx2ZXIgLTglIFx1MjAyMiBJbmZsYXRpb24gKzEwJScsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgKz0gNzU7XG4gICAgICAgICAgcy5zaWx2ZXJDb250ZW50ID0gY2xhbXAocy5zaWx2ZXJDb250ZW50IC0gOCwgMTAsIDEwMCk7XG4gICAgICAgICAgcy5pbmZsYXRpb24gPSBjbGFtcChzLmluZmxhdGlvbiArIDEwLCA1LCAxMDApO1xuICAgICAgICAgIHJldHVybiAnQ29wcGVyLWNvcmUgY29pbnMgZmlsbCB0aGUgY29mZmVycywgYnV0IG1lcmNoYW50cyBpbW1lZGlhdGVseSByYWlzZSBwcmljZXMuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnYnJpdGFubmlhX3VzdXJwZXInLFxuICAgIHRpdGxlOiAnUHVycGxlIENsb2FrIGluIEJyaXRhbm5pYScsXG4gICAgcHJvdmluY2VJZDogJ2JyaXRhbm5pYScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnRGlzZ3J1bnRsZWQgbGVnaW9ucyBhbG9uZyB0aGUgbm9ydGhlcm4gd2FsbCBoYXZlIGFjY2xhaW1lZCB0aGVpciBjb21tYW5kZXIgQXVndXN0dXMsIHRocmVhdGVuaW5nIHRvIGNyb3NzIHRoZSBDaGFubmVsLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ1NlbmQgR29sZCBEb25hdGl2ZSB0byBMb3lhbCBUcmlidW5lcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdUcmVhc3VyeSAtNjAgXHUyMDIyIEJyaXRhbm5pYSBMb3lhbHR5ICsyMiBcdTIwMjIgU3RhYmlsaXR5ICszJyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSA2MDtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5icml0YW5uaWEubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLmJyaXRhbm5pYS5sb3lhbHR5ICsgMjIsIDAsIDEwMCk7XG4gICAgICAgICAgcy5zdGFiaWxpdHkgPSBjbGFtcChzLnN0YWJpbGl0eSArIDMsIDAsIDEwMCk7XG4gICAgICAgICAgcmV0dXJuICdMb3lhbCBvZmZpY2VycyBhcnJlc3QgdGhlIHByZXRlbmRlciBiZWZvcmUgaGlzIGZsZWV0IGNhbiBzYWlsLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ05lZ290aWF0ZSBBdXRvbm9tb3VzIENvbW1hbmQnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnQnJpdGFubmlhIExveWFsdHkgKzEwIFx1MjAyMiBTdGFiaWxpdHkgLTYgXHUyMDIyIEdhbGxpYSBMb3lhbHR5IC02JyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy5wcm92aW5jZXMuYnJpdGFubmlhLmxveWFsdHkgPSBjbGFtcChzLnByb3ZpbmNlcy5icml0YW5uaWEubG95YWx0eSArIDEwLCAwLCAxMDApO1xuICAgICAgICAgIHMuc3RhYmlsaXR5ID0gY2xhbXAocy5zdGFiaWxpdHkgLSA2LCAwLCAxMDApO1xuICAgICAgICAgIHMucHJvdmluY2VzLmdhbGxpYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuZ2FsbGlhLmxveWFsdHkgLSA2LCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnQSBmcmFnaWxlIHRydWNlIGhvbGRzLCB0aG91Z2ggaW1wZXJpYWwgYXV0aG9yaXR5IHdlYWtlbnMgaW4gdGhlIFdlc3QuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQ29uZGVtbiB0aGUgUHJldGVuZGVyIFB1YmxpY2x5JyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0JyaXRhbm5pYSBMb3lhbHR5IC0yMCBcdTIwMjIgSXRhbGlhIExveWFsdHkgKzYgXHUyMDIyIFN0YWJpbGl0eSAtNCcsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMucHJvdmluY2VzLmJyaXRhbm5pYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuYnJpdGFubmlhLmxveWFsdHkgLSAyMCwgMCwgMTAwKTtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5pdGFsaWEubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLml0YWxpYS5sb3lhbHR5ICsgNiwgMCwgMTAwKTtcbiAgICAgICAgICBzLnN0YWJpbGl0eSA9IGNsYW1wKHMuc3RhYmlsaXR5IC0gNCwgMCwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ1JhdmVubmEgcmVmdXNlcyBjb21wcm9taXNlOyBCcml0aXNoIGdhcnJpc29ucyBlZGdlIHRvd2FyZCBvcGVuIHJldm9sdC4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwYWxhY2Vfc3VjY2Vzc2lvbicsXG4gICAgdGl0bGU6ICdTdWNjZXNzaW9uIEludHJpZ3VlIGluIFJhdmVubmEnLFxuICAgIHByb3ZpbmNlSWQ6ICdpdGFsaWEnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1JpdmFsIGNvdXJ0IGZhY3Rpb25zIGNvbnRlc3QgdGhlIHJlZ2VuY3kgaW5zaWRlIHRoZSBwYWxhY2UgbWFyc2hlcy4gUnVtb3JzIG9mIGEgcGFsYWNlIGNvdXAgc2hha2UgcHJvdmluY2lhbCBnb3Zlcm5vcnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnUGF5IFBhbGF0aW5lIEd1YXJkIERvbmF0aXZlJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1RyZWFzdXJ5IC01MCBcdTIwMjIgU3RhYmlsaXR5ICsxMCBcdTIwMjIgSXRhbGlhIExveWFsdHkgKzEwJyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSA1MDtcbiAgICAgICAgICBzLnN0YWJpbGl0eSA9IGNsYW1wKHMuc3RhYmlsaXR5ICsgMTAsIDAsIDEwMCk7XG4gICAgICAgICAgcy5wcm92aW5jZXMuaXRhbGlhLmxveWFsdHkgPSBjbGFtcChzLnByb3ZpbmNlcy5pdGFsaWEubG95YWx0eSArIDEwLCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnU2lsdmVyIGRvbmF0aXZlcyBzZWN1cmUgdGhlIFBhbGF0aW5lIGd1YXJkcyBhbmQgc2lsZW5jZSBjb3VydCBpbnRyaWd1ZS4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdQdXJnZSBSaXZhbCBDb3VydGllcnMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnU3RhYmlsaXR5ICs0IFx1MjAyMiBBbGwgRnJvbnRpZXIgTG95YWx0eSAtNycsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMuc3RhYmlsaXR5ID0gY2xhbXAocy5zdGFiaWxpdHkgKyA0LCAwLCAxMDApO1xuICAgICAgICAgIHMucHJvdmluY2VzLmdhbGxpYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuZ2FsbGlhLmxveWFsdHkgLSA3LCAwLCAxMDApO1xuICAgICAgICAgIHMucHJvdmluY2VzLmlsbHlyaWN1bS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuaWxseXJpY3VtLmxveWFsdHkgLSA3LCAwLCAxMDApO1xuICAgICAgICAgIHMucHJvdmluY2VzLmJyaXRhbm5pYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuYnJpdGFubmlhLmxveWFsdHkgLSA3LCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnT3JkZXIgcmV0dXJucyB0byBSYXZlbm5hLCBidXQgZnJvbnRpZXIgZ2VuZXJhbHMgZmVhciB0aGV5IGFyZSBuZXh0Lic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2JhcnRlcl9tYXJrZXRzJyxcbiAgICB0aXRsZTogJ0NpdGllcyBBYmFuZG9uIFNpbHZlciBDb2luYWdlJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdNZXJjaGFudHMgaW4gbWFqb3IgbWFya2V0cyByZWZ1c2UgdGhpbiBpbXBlcmlhbCBzaWx2ZXIsIGRlbWFuZGluZyBncmFpbiwgb2xpdmUgb2lsLCBhbmQgY2xvdGggaW4gZGlyZWN0IGJhcnRlciBpbnN0ZWFkLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ1JlY2FsbCAmIFJlc3RyaWtlIFB1cmUgU2lsaXF1YWUnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVHJlYXN1cnkgLTcwIFx1MjAyMiBDb2luIFNpbHZlciArMTAlIFx1MjAyMiBJbmZsYXRpb24gLTEyJScsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gNzA7XG4gICAgICAgICAgcy5zaWx2ZXJDb250ZW50ID0gY2xhbXAocy5zaWx2ZXJDb250ZW50ICsgMTAsIDEwLCAxMDApO1xuICAgICAgICAgIHMuaW5mbGF0aW9uID0gY2xhbXAocy5pbmZsYXRpb24gLSAxMiwgNSwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ0ZyZXNoIHNpbHZlciBjb2luYWdlIHJldml2ZXMgdXJiYW4gbWFya2V0cyBhY3Jvc3MgdGhlIFdlc3QuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnQWNjZXB0IFRheGVzIGluIEtpbmQgKEdyYWluICYgQ2xvYWtzKScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdUcmVhc3VyeSArMjAgXHUyMDIyIEluZmxhdGlvbiArNiUgXHUyMDIyIFN0YWJpbGl0eSAtMycsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgKz0gMjA7XG4gICAgICAgICAgcy5pbmZsYXRpb24gPSBjbGFtcChzLmluZmxhdGlvbiArIDYsIDUsIDEwMCk7XG4gICAgICAgICAgcy5zdGFiaWxpdHkgPSBjbGFtcChzLnN0YWJpbGl0eSAtIDMsIDAsIDEwMCk7XG4gICAgICAgICAgcmV0dXJuICdXYWdvbnMgb2YgZ3JhaW4gZmVlZCB0cm9vcHMsIGJ1dCBjYXNoIHRheCByZWNlaXB0cyBzaHJpbmsgZnVydGhlci4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdtZXJjZW5hcnlfYXJyZWFycycsXG4gICAgdGl0bGU6ICdNZXJjZW5hcnkgRm9lZGVyYXRpIERlbWFuZCBBcnJlYXJzJyxcbiAgICBwcm92aW5jZUlkOiAnZ2FsbGlhJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdIaXJlZCBmcm9udGllciBjYXZhbHJ5IHJlZnVzZSB0byBtYXJjaCB1bnRpbCBwYWlkIGluIHVuY2xpcHBlZCBnb2xkLCB0aHJlYXRlbmluZyB0byBwbHVuZGVyIHRoZSB0b3ducyB0aGV5IHdlcmUgaGlyZWQgdG8gcHJvdGVjdC4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdQYXkgRnVsbCBHb2xkIEFycmVhcnMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVHJlYXN1cnkgLTY1IFx1MjAyMiBHYWxsaWEgVGhyZWF0IC0xNSBcdTIwMjIgTWVyY2VuYXJ5IFJlbGlhbmNlIC0xMCcsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgLT0gNjU7XG4gICAgICAgICAgcy5wcm92aW5jZXMuZ2FsbGlhLnRocmVhdCA9IGNsYW1wKHMucHJvdmluY2VzLmdhbGxpYS50aHJlYXQgLSAxNSwgMCwgMTAwKTtcbiAgICAgICAgICBzLm1lcmNlbmFyeVJlbGlhbmNlID0gY2xhbXAocy5tZXJjZW5hcnlSZWxpYW5jZSAtIDEwLCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnUGFpZCBpbiBmdWxsLCB0aGUgaG9yc2VtZW4gcmV0dXJuIHRvIHBhdHJvbGxpbmcgdGhlIGZyb250aWVyLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ0dyYW50IFRoZW0gQWJhbmRvbmVkIEZyb250aWVyIEZhcm1zJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ0dhbGxpYSBMb3lhbHR5IC0xNCBcdTIwMjIgSWxseXJpY3VtIExveWFsdHkgLTggXHUyMDIyIFN0YWJpbGl0eSAtNCcsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMucHJvdmluY2VzLmdhbGxpYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuZ2FsbGlhLmxveWFsdHkgLSAxNCwgMCwgMTAwKTtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5pbGx5cmljdW0ubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLmlsbHlyaWN1bS5sb3lhbHR5IC0gOCwgMCwgMTAwKTtcbiAgICAgICAgICBzLnN0YWJpbGl0eSA9IGNsYW1wKHMuc3RhYmlsaXR5IC0gNCwgMCwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ0xhbmQgZ3JhbnRzIGF2ZXJ0IG11dGlueSwgYnV0IGxvY2FsIHRheHBheWVycyByZXNlbnQgdGhlIG5ldyBsb3Jkcy4nO1xuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgbGFiZWw6ICdSZWZ1c2UgVGhlaXIgRGVtYW5kcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdHYWxsaWEgVGhyZWF0ICsyMCBcdTIwMjIgR2FsbGlhIExveWFsdHkgLTEwIFx1MjAyMiBTdGFiaWxpdHkgLTUnLFxuICAgICAgICBhcHBseTogKHM6IEltcGVyaWFsU3RhdGUpID0+IHtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5nYWxsaWEudGhyZWF0ID0gY2xhbXAocy5wcm92aW5jZXMuZ2FsbGlhLnRocmVhdCArIDIwLCAwLCAxMDApO1xuICAgICAgICAgIHMucHJvdmluY2VzLmdhbGxpYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuZ2FsbGlhLmxveWFsdHkgLSAxMCwgMCwgMTAwKTtcbiAgICAgICAgICBzLnN0YWJpbGl0eSA9IGNsYW1wKHMuc3RhYmlsaXR5IC0gNSwgMCwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ0VucmFnZWQgbWVyY2VuYXJpZXMgcmFpZCBHYWxsaWMgc3VwcGx5IGRlcG90cyBhbG9uZyB0aGUgcm9hZHMuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAncG9fZmFtaW5lJyxcbiAgICB0aXRsZTogJ0JsaWdodCBpbiB0aGUgUG8gVmFsbGV5JyxcbiAgICBwcm92aW5jZUlkOiAnaXRhbGlhJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdVbnNlYXNvbmFsIGZsb29kcyBydWluIGhhcnZlc3RzIGFjcm9zcyBub3J0aGVybiBJdGFsaWEuIFJlZnVnZWVzIGNyb3dkIFJhdmVubmEgZGVtYW5kaW5nIGltcGVyaWFsIGJyZWFkLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ09wZW4gSW1wZXJpYWwgRW1lcmdlbmN5IEdyYW5hcmllcycsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdUcmVhc3VyeSAtNDUgXHUyMDIyIEl0YWxpYSBMb3lhbHR5ICsxNCBcdTIwMjIgU3RhYmlsaXR5ICs2JyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSA0NTtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5pdGFsaWEubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLml0YWxpYS5sb3lhbHR5ICsgMTQsIDAsIDEwMCk7XG4gICAgICAgICAgcy5zdGFiaWxpdHkgPSBjbGFtcChzLnN0YWJpbGl0eSArIDYsIDAsIDEwMCk7XG4gICAgICAgICAgcmV0dXJuICdJbXBlcmlhbCByZWxpZWYgY2FsbXMgdGhlIGNyb3dkcyBhbmQgaG9ub3JzIHRoZSBwdXJwbGUuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnTGV2eSBFbWVyZ2VuY3kgR3JhaW4gZnJvbSBIaXNwYW5pYScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdIaXNwYW5pYSBMb3lhbHR5IC0xNCBcdTIwMjIgSXRhbGlhIExveWFsdHkgKzYnLFxuICAgICAgICBhcHBseTogKHM6IEltcGVyaWFsU3RhdGUpID0+IHtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5oaXNwYW5pYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuaGlzcGFuaWEubG95YWx0eSAtIDE0LCAwLCAxMDApO1xuICAgICAgICAgIHMucHJvdmluY2VzLml0YWxpYS5sb3lhbHR5ID0gY2xhbXAocy5wcm92aW5jZXMuaXRhbGlhLmxveWFsdHkgKyA2LCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnSGlzcGFuaWFuIGNvbnZveXMgZmVlZCBSYXZlbm5hIGF0IHRoZSBjb3N0IG9mIEliZXJpYW4gZ29vZHdpbGwuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc2VuYXRlX2xldnknLFxuICAgIHRpdGxlOiAnU2VuYXRvcnMgUmVzaXN0IFdhciBDb250cmlidXRpb24nLFxuICAgIHByb3ZpbmNlSWQ6ICdpdGFsaWEnLFxuICAgIGRlc2NyaXB0aW9uOlxuICAgICAgJ1dlYWx0aHkgUm9tYW4gc2VuYXRvcnMgc2hlbHRlciB0aGVpciBnb2xkIG9uIGNvdW50cnkgZXN0YXRlcyB3aGlsZSBmcm9udGllciBnYXJyaXNvbnMgYmVnIGZvciBwYXkuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRW5mb3JjZSBJbXBlcmlhbCBXZWFsdGggTGV2eScsXG4gICAgICAgIGVmZmVjdFN1bW1hcnk6ICdUcmVhc3VyeSArODUgXHUyMDIyIEl0YWxpYSBMb3lhbHR5IC0xMCBcdTIwMjIgU3RhYmlsaXR5IC01JyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSArPSA4NTtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5pdGFsaWEubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLml0YWxpYS5sb3lhbHR5IC0gMTAsIDAsIDEwMCk7XG4gICAgICAgICAgcy5zdGFiaWxpdHkgPSBjbGFtcChzLnN0YWJpbGl0eSAtIDUsIDAsIDEwMCk7XG4gICAgICAgICAgcmV0dXJuICdUYXggYWdlbnRzIGNvbGxlY3QgY2hlc3RmdWxzIG9mIGdvbGQgZnJvbSByZWx1Y3RhbnQgc2VuYXRvcnMuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnT2ZmZXIgSG9ub3JzIGZvciBWb2x1bnRhcnkgTG9hbnMnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVHJlYXN1cnkgKzQwIFx1MjAyMiBTdGFiaWxpdHkgKzQnLFxuICAgICAgICBhcHBseTogKHM6IEltcGVyaWFsU3RhdGUpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5ICs9IDQwO1xuICAgICAgICAgIHMuc3RhYmlsaXR5ID0gY2xhbXAocy5zdGFiaWxpdHkgKyA0LCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnQSBtb2Rlc3Qgc3VtIGFycml2ZXMgaW4gZXhjaGFuZ2UgZm9yIGhvbm9yYXJ5IGNvbnN1bHNoaXBzLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3B5cmVuZWVzX3JhaWRzJyxcbiAgICB0aXRsZTogJ0NvbmZlZGVyYXRlIFdhcmJhbmRzIEV5ZSBIaXNwYW5pYScsXG4gICAgcHJvdmluY2VJZDogJ2hpc3BhbmlhJyxcbiAgICBkZXNjcmlwdGlvbjpcbiAgICAgICdGYXN0LW1vdmluZyBjb25mZWRlcmF0ZSBjb2x1bW5zIHByb2JlIHRoZSBQeXJlbmVlcyBwYXNzZXMsIHRocmVhdGVuaW5nIEhpc3BhbmlhXHUyMDE5cyB1bmd1YXJkZWQgY2l0aWVzIGFuZCBzaWx2ZXIgbWluZXMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRm9ydGlmeSB0aGUgUHlyZW5lZXMgUGFzc2VzJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1RyZWFzdXJ5IC00NSBcdTIwMjIgSGlzcGFuaWEgVGhyZWF0IC0xNiBcdTIwMjIgSGlzcGFuaWEgTG95YWx0eSArMTAnLFxuICAgICAgICBhcHBseTogKHM6IEltcGVyaWFsU3RhdGUpID0+IHtcbiAgICAgICAgICBzLnRyZWFzdXJ5IC09IDQ1O1xuICAgICAgICAgIHMucHJvdmluY2VzLmhpc3BhbmlhLnRocmVhdCA9IGNsYW1wKHMucHJvdmluY2VzLmhpc3BhbmlhLnRocmVhdCAtIDE2LCAwLCAxMDApO1xuICAgICAgICAgIHMucHJvdmluY2VzLmhpc3BhbmlhLmxveWFsdHkgPSBjbGFtcChzLnByb3ZpbmNlcy5oaXNwYW5pYS5sb3lhbHR5ICsgMTAsIDAsIDEwMCk7XG4gICAgICAgICAgcmV0dXJuICdNb3VudGFpbiBnYXJyaXNvbnMgc2VhbCB0aGUgcGFzc2VzIGJlZm9yZSByYWlkZXJzIGNhbiBkZXNjZW5kLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBsYWJlbDogJ1BheSBTYWZlLVBhc3NhZ2UgUmFuc29tJyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1RyZWFzdXJ5IC0zMCBcdTIwMjIgSGlzcGFuaWEgVGhyZWF0ICs4IFx1MjAyMiBJbmZsYXRpb24gKzQlJyxcbiAgICAgICAgYXBwbHk6IChzOiBJbXBlcmlhbFN0YXRlKSA9PiB7XG4gICAgICAgICAgcy50cmVhc3VyeSAtPSAzMDtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5oaXNwYW5pYS50aHJlYXQgPSBjbGFtcChzLnByb3ZpbmNlcy5oaXNwYW5pYS50aHJlYXQgKyA4LCAwLCAxMDApO1xuICAgICAgICAgIHMuaW5mbGF0aW9uID0gY2xhbXAocy5pbmZsYXRpb24gKyA0LCA1LCAxMDApO1xuICAgICAgICAgIHJldHVybiAnR29sZCBidXlzIGEgYnJpZWYgcGF1c2UsIHRob3VnaCB3YXJiYW5kcyBsaW5nZXIgbmVhciB0aGUgcGFzc2VzLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2Vhc3Rlcm5fZW52b3knLFxuICAgIHRpdGxlOiAnRW52b3kgZnJvbSBDb25zdGFudGlub3BsZScsXG4gICAgZGVzY3JpcHRpb246XG4gICAgICAnVGhlIEVhc3Rlcm4gQ291cnQgb2ZmZXJzIGFuIGVtZXJnZW5jeSBzaGlwbWVudCBvZiBnb2xkIHNvbGlkaVx1MjAxNGlmIFJhdmVubmEgY2VkZXMgYm9yZGVyIGN1c3RvbXMgYWxvbmcgSWxseXJpY3VtLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBsYWJlbDogJ0FjY2VwdCBFYXN0ZXJuIEdvbGQgU2hpcG1lbnQnLFxuICAgICAgICBlZmZlY3RTdW1tYXJ5OiAnVHJlYXN1cnkgKzk1IFx1MjAyMiBJbGx5cmljdW0gTG95YWx0eSAtMTIgXHUyMDIyIFN0YWJpbGl0eSAtMycsXG4gICAgICAgIGFwcGx5OiAoczogSW1wZXJpYWxTdGF0ZSkgPT4ge1xuICAgICAgICAgIHMudHJlYXN1cnkgKz0gOTU7XG4gICAgICAgICAgcy5wcm92aW5jZXMuaWxseXJpY3VtLmxveWFsdHkgPSBjbGFtcChzLnByb3ZpbmNlcy5pbGx5cmljdW0ubG95YWx0eSAtIDEyLCAwLCAxMDApO1xuICAgICAgICAgIHMuc3RhYmlsaXR5ID0gY2xhbXAocy5zdGFiaWxpdHkgLSAzLCAwLCAxMDApO1xuICAgICAgICAgIHJldHVybiAnQ29uc3RhbnRpbm9wbGVcdTIwMTlzIHNvbGlkaSByZWZpbGwgdGhlIFJhdmVubmEgdHJlYXN1cnkuJztcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGxhYmVsOiAnRGVjbGluZSAmIEFzc2VydCBXZXN0ZXJuIFNvdmVyZWlnbnR5JyxcbiAgICAgICAgZWZmZWN0U3VtbWFyeTogJ1N0YWJpbGl0eSArNyBcdTIwMjIgSWxseXJpY3VtIExveWFsdHkgKzgnLFxuICAgICAgICBhcHBseTogKHM6IEltcGVyaWFsU3RhdGUpID0+IHtcbiAgICAgICAgICBzLnN0YWJpbGl0eSA9IGNsYW1wKHMuc3RhYmlsaXR5ICsgNywgMCwgMTAwKTtcbiAgICAgICAgICBzLnByb3ZpbmNlcy5pbGx5cmljdW0ubG95YWx0eSA9IGNsYW1wKHMucHJvdmluY2VzLmlsbHlyaWN1bS5sb3lhbHR5ICsgOCwgMCwgMTAwKTtcbiAgICAgICAgICByZXR1cm4gJ1Byb3ZpbmNpYWwgZ292ZXJub3JzIGFwcGxhdWQgUmF2ZW5uYVx1MjAxOXMgcHJvdWQgaW5kZXBlbmRlbmNlLic7XG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5dO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnZXZlbnRlbWl0dGVyMyc7XG5pbXBvcnQgeyBDUklTSVNfRVZFTlRTIH0gZnJvbSAnLi4vZGF0YS9ldmVudHMnO1xuaW1wb3J0IHsgUFJPVklOQ0VfQ09ORklHUywgUFJPVklOQ0VfT1JERVIgfSBmcm9tICcuLi9kYXRhL3Byb3ZpbmNlcyc7XG5pbXBvcnQgdHlwZSB7XG4gIEVjb25vbWljU3RhdGUsXG4gIEltcGVyaWFsU3RhdGUsXG4gIE1hcFRvYXN0RXZlbnQsXG4gIFByb3ZpbmNlSWQsXG4gIFByb3ZpbmNlU3RhdGUsXG4gIFNlYXNvbk5hbWUsXG4gIFRheExldmVsLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgdHlwZSB7IFNvdW5kS2V5IH0gZnJvbSAnLi9hdWRpbyc7XG5cbmNvbnN0IFNFQVNPTlM6IFNlYXNvbk5hbWVbXSA9IFsnU3ByaW5nJywgJ1N1bW1lcicsICdBdXR1bW4nLCAnV2ludGVyJ107XG5jb25zdCBNQVhfU0VBU09OUyA9IDE2O1xuXG5jb25zdCBjbGFtcCA9ICh2OiBudW1iZXIsIGxvOiBudW1iZXIsIGhpOiBudW1iZXIpOiBudW1iZXIgPT4gTWF0aC5tYXgobG8sIE1hdGgubWluKGhpLCB2KSk7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoc3RhdGU6IEltcGVyaWFsU3RhdGUpID0+IHZvaWQ7XG4gIG1hcFRvYXN0OiAodG9hc3Q6IE1hcFRvYXN0RXZlbnQpID0+IHZvaWQ7XG4gIHNvdW5kOiAoa2V5OiBTb3VuZEtleSkgPT4gdm9pZDtcbiAgY2FtZXJhU2hha2U6IChpbnRlbnNpdHk6IG51bWJlcikgPT4gdm9pZDtcbn1cblxuZXhwb3J0IGNsYXNzIEltcGVyaWFsU2ltdWxhdGlvbiBleHRlbmRzIEV2ZW50RW1pdHRlcjxTaW1FdmVudHM+IHtcbiAgcHVibGljIHN0YXRlOiBJbXBlcmlhbFN0YXRlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5zdGF0ZSA9IHRoaXMuY3JlYXRlSW5pdGlhbFN0YXRlKCd0aXRsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUoc2NyZWVuOiBJbXBlcmlhbFN0YXRlWydzY3JlZW4nXSk6IEltcGVyaWFsU3RhdGUge1xuICAgIGNvbnN0IHByb3ZpbmNlcyA9IHt9IGFzIFJlY29yZDxQcm92aW5jZUlkLCBQcm92aW5jZVN0YXRlPjtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIFBST1ZJTkNFX09SREVSKSB7XG4gICAgICBjb25zdCBjZmcgPSBQUk9WSU5DRV9DT05GSUdTW2lkXTtcbiAgICAgIHByb3ZpbmNlc1tpZF0gPSB7XG4gICAgICAgIGlkLFxuICAgICAgICBuYW1lOiBjZmcubmFtZSxcbiAgICAgICAgc3VidGl0bGU6IGNmZy5zdWJ0aXRsZSxcbiAgICAgICAgdGF4TGV2ZWw6ICdub3JtYWwnLFxuICAgICAgICBsb3lhbHR5OiBjZmcuaW5pdGlhbExveWFsdHksXG4gICAgICAgIHRocmVhdDogY2ZnLmluaXRpYWxUaHJlYXQsXG4gICAgICAgIHNlY2VkZWQ6IGZhbHNlLFxuICAgICAgICByZWJlbFN0cmVuZ3RoOiAwLFxuICAgICAgICBlY29ub21pY1N0YXRlOiAnY29pbmFnZScsXG4gICAgICAgIHJlaW5mb3JjZWRUaGlzU2Vhc29uOiBmYWxzZSxcbiAgICAgICAgYnJpYmVkVGhpc1NlYXNvbjogZmFsc2UsXG4gICAgICAgIHN1YnZlcnNpb25Qcm9ncmVzczogMCxcbiAgICAgIH07XG4gICAgfVxuXG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbixcbiAgICAgIHNlYXNvbkluZGV4OiAwLFxuICAgICAgbWF4U2Vhc29uczogTUFYX1NFQVNPTlMsXG4gICAgICB5ZWFyOiAzOTUsXG4gICAgICBzZWFzb25OYW1lOiAnU3ByaW5nJyxcbiAgICAgIHRyZWFzdXJ5OiAyMjAsXG4gICAgICBzaWx2ZXJDb250ZW50OiA3NSxcbiAgICAgIGluZmxhdGlvbjogMjIsXG4gICAgICBzdGFiaWxpdHk6IDc4LFxuICAgICAgbWVyY2VuYXJ5UmVsaWFuY2U6IDE1LFxuICAgICAgZGViYXNlZFRoaXNTZWFzb246IGZhbHNlLFxuICAgICAgbWVyY2VuYXJpZXNUaGlzU2Vhc29uOiBmYWxzZSxcbiAgICAgIHNlbGVjdGVkUHJvdmluY2U6ICdpdGFsaWEnLFxuICAgICAgcHJvdmluY2VzLFxuICAgICAgYWN0aXZlQ3Jpc2lzOiBudWxsLFxuICAgICAgdXNlZEV2ZW50SWRzOiBbXSxcbiAgICAgIGxhc3RNZXNzYWdlOlxuICAgICAgICAnU3ByaW5nIDM5NSBBRDogSW5zcGVjdCBhbnkgV2VzdGVybiBwcm92aW5jZSB0byBzZXQgdGF4ZXMsIHJlaW5mb3JjZSBnYXJyaXNvbnMsIG9yIGFuc3dlciBmcm9udGllciB0aHJlYXRzLicsXG4gICAgICBsYXN0TWVzc2FnZUFsZXJ0OiBmYWxzZSxcbiAgICAgIHZpY3Rvcnk6IGZhbHNlLFxuICAgICAgZW5kUmVhc29uOiAnJyxcbiAgICAgIHNjb3JlOiAwLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgncGxheWluZycpO1xuICAgIHRoaXMucmVjb21wdXRlRWNvbm9taWNTdGF0ZXMoKTtcbiAgICB0aGlzLnVwZGF0ZVNjb3JlKCk7XG4gICAgdGhpcy5lbWl0KCdzb3VuZCcsICdwYXJjaG1lbnQnKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIHJlc3RhcnQoKTogdm9pZCB7XG4gICAgdGhpcy5zdGFydEdhbWUoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RQcm92aW5jZShpZDogUHJvdmluY2VJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNlbGVjdGVkUHJvdmluY2UgPT09IGlkKSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZFByb3ZpbmNlID0gaWQ7XG4gICAgdGhpcy5lbWl0KCdzb3VuZCcsICd3YXhfY2xpY2snKTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICB9XG5cbiAgcHVibGljIGdldFByb3ZpbmNlVGF4WWllbGQocDogUHJvdmluY2VTdGF0ZSk6IG51bWJlciB7XG4gICAgaWYgKHAuc2VjZWRlZCkgcmV0dXJuIDA7XG4gICAgY29uc3QgY2ZnID0gUFJPVklOQ0VfQ09ORklHU1twLmlkXTtcbiAgICBjb25zdCB0YXhNdWx0ID0gcC50YXhMZXZlbCA9PT0gJ2xvdycgPyAwLjY1IDogcC50YXhMZXZlbCA9PT0gJ2hpZ2gnID8gMS40IDogMS4wO1xuICAgIGNvbnN0IGVjb25NdWx0ID1cbiAgICAgIHAuZWNvbm9taWNTdGF0ZSA9PT0gJ2NvaW5hZ2UnID8gMS4wIDogcC5lY29ub21pY1N0YXRlID09PSAnc3RyYWluZWQnID8gMC43MiA6IDAuMzU7XG4gICAgY29uc3QgdGhyZWF0UGVuYWx0eSA9IE1hdGgubWF4KDAuNSwgMSAtIHAudGhyZWF0ICogMC4wMDQpO1xuICAgIHJldHVybiBNYXRoLnJvdW5kKGNmZy5iYXNlVGF4ICogdGF4TXVsdCAqIGVjb25NdWx0ICogdGhyZWF0UGVuYWx0eSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0UHJvamVjdGVkTmV0SW5jb21lKCk6IHsgaW5jb21lOiBudW1iZXI7IHVwa2VlcDogbnVtYmVyOyBuZXQ6IG51bWJlciB9IHtcbiAgICBsZXQgaW5jb21lID0gMDtcbiAgICBsZXQgdXBrZWVwID0gMDtcbiAgICBmb3IgKGNvbnN0IGlkIG9mIFBST1ZJTkNFX09SREVSKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5zdGF0ZS5wcm92aW5jZXNbaWRdO1xuICAgICAgY29uc3QgY2ZnID0gUFJPVklOQ0VfQ09ORklHU1tpZF07XG4gICAgICBpZiAoIXAuc2VjZWRlZCkge1xuICAgICAgICBpbmNvbWUgKz0gdGhpcy5nZXRQcm92aW5jZVRheFlpZWxkKHApO1xuICAgICAgICB1cGtlZXAgKz0gY2ZnLmJhc2VVcGtlZXA7XG4gICAgICB9XG4gICAgfVxuICAgIGNvbnN0IG1lcmNVcGtlZXAgPSBNYXRoLnJvdW5kKHRoaXMuc3RhdGUubWVyY2VuYXJ5UmVsaWFuY2UgKiAwLjM1KTtcbiAgICB1cGtlZXAgKz0gbWVyY1Vwa2VlcDtcbiAgICByZXR1cm4geyBpbmNvbWUsIHVwa2VlcCwgbmV0OiBpbmNvbWUgLSB1cGtlZXAgfTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRUYXhMZXZlbChpZDogUHJvdmluY2VJZCwgbGV2ZWw6IFRheExldmVsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMpIHJldHVybjtcbiAgICBjb25zdCBwID0gdGhpcy5zdGF0ZS5wcm92aW5jZXNbaWRdO1xuICAgIGlmIChwLnNlY2VkZWQgfHwgcC50YXhMZXZlbCA9PT0gbGV2ZWwpIHJldHVybjtcbiAgICBwLnRheExldmVsID0gbGV2ZWw7XG4gICAgdGhpcy5yZWNvbXB1dGVFY29ub21pY1N0YXRlcygpO1xuICAgIHRoaXMuc2V0TWVzc2FnZShgJHtwLm5hbWV9IHRheCBidXJkZW4gc2V0IHRvICR7bGV2ZWwudG9VcHBlckNhc2UoKX0uYCwgZmFsc2UpO1xuICAgIHRoaXMuZW1pdCgnc291bmQnLCAnd2F4X2NsaWNrJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyByZWluZm9yY2VHYXJyaXNvbihpZDogUHJvdmluY2VJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm47XG4gICAgY29uc3QgcCA9IHRoaXMuc3RhdGUucHJvdmluY2VzW2lkXTtcbiAgICBpZiAocC5zZWNlZGVkIHx8IHAucmVpbmZvcmNlZFRoaXNTZWFzb24pIHJldHVybjtcbiAgICBjb25zdCBjb3N0ID0gNDU7XG4gICAgaWYgKHRoaXMuc3RhdGUudHJlYXN1cnkgPCBjb3N0KSB7XG4gICAgICB0aGlzLnNldE1lc3NhZ2UoJ0luc3VmZmljaWVudCBTb2xpZGkgaW4gdGhlIFJhdmVubmEgdHJlYXN1cnkuJywgdHJ1ZSk7XG4gICAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3dheF9jbGljaycpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBjb3N0O1xuICAgIHAucmVpbmZvcmNlZFRoaXNTZWFzb24gPSB0cnVlO1xuICAgIHAubG95YWx0eSA9IGNsYW1wKHAubG95YWx0eSArIDE4LCAwLCAxMDApO1xuICAgIHAudGhyZWF0ID0gY2xhbXAocC50aHJlYXQgLSAxNCwgMCwgMTAwKTtcbiAgICB0aGlzLnNldE1lc3NhZ2UoXG4gICAgICBgUGFpZCBhbmQgcmVpbmZvcmNlZCAke3AubmFtZX0gZ2Fycmlzb24gKCsxOCBMb3lhbHR5LCAtMTQgRnJvbnRpZXIgVGhyZWF0KS5gLFxuICAgICAgZmFsc2VcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc291bmQnLCAnY29pbl9jbGluaycpO1xuICAgIHRoaXMuZW1pdCgnbWFwVG9hc3QnLCB7IHByb3ZpbmNlSWQ6IGlkLCB0ZXh0OiAnKzE4IExveWFsdHknLCBjb2xvcjogJyM4Q0U4QjcnIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgYnJpYmVGcm9udGllcihpZDogUHJvdmluY2VJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm47XG4gICAgY29uc3QgcCA9IHRoaXMuc3RhdGUucHJvdmluY2VzW2lkXTtcbiAgICBpZiAocC5zZWNlZGVkIHx8IHAuYnJpYmVkVGhpc1NlYXNvbikgcmV0dXJuO1xuICAgIGNvbnN0IGNvc3QgPSA1NTtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgIHRoaXMuc2V0TWVzc2FnZSgnSW5zdWZmaWNpZW50IFNvbGlkaSB0byBicmliZSBmcm9udGllciBjb25mZWRlcmF0aW9ucy4nLCB0cnVlKTtcbiAgICAgIHRoaXMuZW1pdCgnc291bmQnLCAnd2F4X2NsaWNrJyk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgcC5icmliZWRUaGlzU2Vhc29uID0gdHJ1ZTtcbiAgICBwLnRocmVhdCA9IGNsYW1wKHAudGhyZWF0IC0gMjgsIDAsIDEwMCk7XG4gICAgdGhpcy5zZXRNZXNzYWdlKFxuICAgICAgYERpcGxvbWF0aWMgZ29sZCBwYWNpZmllcyBtaWdyYXRpbmcgdHJpYmVzIG5lYXIgJHtwLm5hbWV9ICgtMjggVGhyZWF0KS5gLFxuICAgICAgZmFsc2VcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc291bmQnLCAnY29pbl9jbGluaycpO1xuICAgIHRoaXMuZW1pdCgnbWFwVG9hc3QnLCB7IHByb3ZpbmNlSWQ6IGlkLCB0ZXh0OiAnLTI4IFRocmVhdCcsIGNvbG9yOiAnI0Q0QUYzNycgfSk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyByZWNvbnF1ZXJQcm92aW5jZShpZDogUHJvdmluY2VJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm47XG4gICAgY29uc3QgcCA9IHRoaXMuc3RhdGUucHJvdmluY2VzW2lkXTtcbiAgICBpZiAoIXAuc2VjZWRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGNvc3QgPSA4NTtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgIHRoaXMuc2V0TWVzc2FnZSgnTmVlZCA4NSBTb2xpZGkgdG8gZnVuZCBhIG1pbGl0YXJ5IHJlY29ucXVlc3QgY2FtcGFpZ24uJywgdHJ1ZSk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLnRyZWFzdXJ5IC09IGNvc3Q7XG4gICAgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLnN0YXRlLnN0YWJpbGl0eSAtIDQsIDAsIDEwMCk7XG4gICAgcC5zZWNlZGVkID0gZmFsc2U7XG4gICAgcC5yZWJlbFN0cmVuZ3RoID0gMDtcbiAgICBwLnN1YnZlcnNpb25Qcm9ncmVzcyA9IDA7XG4gICAgcC5sb3lhbHR5ID0gNDU7XG4gICAgcC50aHJlYXQgPSBjbGFtcChwLnRocmVhdCAtIDEwLCAwLCAxMDApO1xuICAgIHRoaXMuc2V0TWVzc2FnZShcbiAgICAgIGBJbXBlcmlhbCBsZWdpb25zIHJlY29ucXVlciAke3AubmFtZX0hIENpdmlsIHdhciBibG9vZHNoZWQgY29zdHMgLTQlIFN0YWJpbGl0eS5gLFxuICAgICAgZmFsc2VcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc291bmQnLCAncmViZWxfZHJ1bScpO1xuICAgIHRoaXMuZW1pdCgnY2FtZXJhU2hha2UnLCAwLjAwOCk7XG4gICAgdGhpcy5lbWl0KCdtYXBUb2FzdCcsIHsgcHJvdmluY2VJZDogaWQsIHRleHQ6ICdSRUNPTlFVRVJFRCEnLCBjb2xvcjogJyNENEFGMzcnIH0pO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBicmliZVJlYmVscyhpZDogUHJvdmluY2VJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm47XG4gICAgY29uc3QgcCA9IHRoaXMuc3RhdGUucHJvdmluY2VzW2lkXTtcbiAgICBpZiAoIXAuc2VjZWRlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGNvc3QgPSA3MDtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IGNvc3QpIHtcbiAgICAgIHRoaXMuc2V0TWVzc2FnZSgnTmVlZCA3MCBTb2xpZGkgdG8gYnJpYmUgcmViZWwgY29tbWFuZGVycy4nLCB0cnVlKTtcbiAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgLT0gY29zdDtcbiAgICB0aGlzLnN0YXRlLmluZmxhdGlvbiA9IGNsYW1wKHRoaXMuc3RhdGUuaW5mbGF0aW9uICsgNCwgNSwgMTAwKTtcbiAgICBwLnNlY2VkZWQgPSBmYWxzZTtcbiAgICBwLnJlYmVsU3RyZW5ndGggPSAwO1xuICAgIHAuc3VidmVyc2lvblByb2dyZXNzID0gMDtcbiAgICBwLmxveWFsdHkgPSA1NjtcbiAgICB0aGlzLnJlY29tcHV0ZUVjb25vbWljU3RhdGVzKCk7XG4gICAgdGhpcy5zZXRNZXNzYWdlKFxuICAgICAgYERpcGxvbWF0aWMgYnJpYmVyeSByZXR1cm5zICR7cC5uYW1lfSB0byBJbXBlcmlhbCBydWxlIHdpdGhvdXQgYmxvb2RzaGVkLmAsXG4gICAgICBmYWxzZVxuICAgICk7XG4gICAgdGhpcy5lbWl0KCdzb3VuZCcsICdjb2luX2NsaW5rJyk7XG4gICAgdGhpcy5lbWl0KCdtYXBUb2FzdCcsIHsgcHJvdmluY2VJZDogaWQsIHRleHQ6ICdSRVNUT1JFRCEnLCBjb2xvcjogJyM4Q0U4QjcnIH0pO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgc3VidmVydEdhcnJpc29uKGlkOiBQcm92aW5jZUlkKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXMpIHJldHVybjtcbiAgICBjb25zdCBwID0gdGhpcy5zdGF0ZS5wcm92aW5jZXNbaWRdO1xuICAgIGlmICghcC5zZWNlZGVkKSByZXR1cm47XG4gICAgY29uc3QgY29zdCA9IDQwO1xuICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgY29zdCkge1xuICAgICAgdGhpcy5zZXRNZXNzYWdlKCdOZWVkIDQwIFNvbGlkaSB0byBmdW5kIGNvdmVydCBnYXJyaXNvbiBzdWJ2ZXJzaW9uLicsIHRydWUpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBjb3N0O1xuICAgIHAuc3VidmVyc2lvblByb2dyZXNzICs9IDU1O1xuICAgIGlmIChwLnN1YnZlcnNpb25Qcm9ncmVzcyA+PSAxMDApIHtcbiAgICAgIHAuc2VjZWRlZCA9IGZhbHNlO1xuICAgICAgcC5yZWJlbFN0cmVuZ3RoID0gMDtcbiAgICAgIHAuc3VidmVyc2lvblByb2dyZXNzID0gMDtcbiAgICAgIHAubG95YWx0eSA9IDQyO1xuICAgICAgdGhpcy5zZXRNZXNzYWdlKFxuICAgICAgICBgU3VidmVydGVkIGNlbnR1cmlvbnMgb3BlbiB0aGUgZ2F0ZXMgb2YgJHtwLm5hbWV9IHRvIFJhdmVubmEhYCxcbiAgICAgICAgZmFsc2VcbiAgICAgICk7XG4gICAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3BhcmNobWVudCcpO1xuICAgICAgdGhpcy5lbWl0KCdtYXBUb2FzdCcsIHsgcHJvdmluY2VJZDogaWQsIHRleHQ6ICdTVUJWRVJURUQhJywgY29sb3I6ICcjOENFOEI3JyB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zZXRNZXNzYWdlKFxuICAgICAgICBgSW1wZXJpYWwgYWdlbnRzIHdlYWtlbiByZWJlbCBob2xkIGluICR7cC5uYW1lfSAoJHtwLnN1YnZlcnNpb25Qcm9ncmVzc30lIHN1YnZlcnNpb24pLiBPbmUgbW9yZSBtaXNzaW9uIHdpbGwgZmxpcCBpdC5gLFxuICAgICAgICBmYWxzZVxuICAgICAgKTtcbiAgICAgIHRoaXMuZW1pdCgnc291bmQnLCAnd2F4X2NsaWNrJyk7XG4gICAgICB0aGlzLmVtaXQoJ21hcFRvYXN0JywgeyBwcm92aW5jZUlkOiBpZCwgdGV4dDogJ1N1YnZlcnNpb24gNTUlJywgY29sb3I6ICcjRDRBRjM3JyB9KTtcbiAgICB9XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBkZWJhc2VDb2luYWdlKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUuZGViYXNlZFRoaXNTZWFzb24gfHwgdGhpcy5zdGF0ZS5zaWx2ZXJDb250ZW50IDw9IDE1KSByZXR1cm47XG4gICAgdGhpcy5zdGF0ZS5kZWJhc2VkVGhpc1NlYXNvbiA9IHRydWU7XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSArPSAxMzA7XG4gICAgdGhpcy5zdGF0ZS5zaWx2ZXJDb250ZW50ID0gY2xhbXAodGhpcy5zdGF0ZS5zaWx2ZXJDb250ZW50IC0gMTIsIDEwLCAxMDApO1xuICAgIHRoaXMuc3RhdGUuaW5mbGF0aW9uID0gY2xhbXAodGhpcy5zdGF0ZS5pbmZsYXRpb24gKyAxNiwgNSwgMTAwKTtcbiAgICB0aGlzLnN0YXRlLnN0YWJpbGl0eSA9IGNsYW1wKHRoaXMuc3RhdGUuc3RhYmlsaXR5IC0gMywgMCwgMTAwKTtcbiAgICB0aGlzLnJlY29tcHV0ZUVjb25vbWljU3RhdGVzKCk7XG4gICAgdGhpcy5zZXRNZXNzYWdlKFxuICAgICAgJ1NpbHZlciBjb2luYWdlIGRlYmFzZWQgKCsxMzAgU29saWRpKSEgU2lsdmVyIGRyb3BzIC0xMiUsIEluZmxhdGlvbiBzcGlrZXMgKzE2JVx1MjAxNGNpdGllcyB0dXJuIHRvd2FyZCBiYXJ0ZXIuJyxcbiAgICAgIHRydWVcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnc291bmQnLCAnZGViYXNlX2ZvcmdlJyk7XG4gICAgdGhpcy5lbWl0KCdjYW1lcmFTaGFrZScsIDAuMDA2KTtcbiAgICB0aGlzLmVtaXQoJ21hcFRvYXN0JywgeyBwcm92aW5jZUlkOiAnaXRhbGlhJywgdGV4dDogJysxMzAgU29sLiAvIEluZmxhdGlvbiArMTYlJywgY29sb3I6ICcjRkZBMkEzJyB9KTtcbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJywgdGhpcy5zdGF0ZSk7XG4gIH1cblxuICBwdWJsaWMgcmVjcnVpdE1lcmNlbmFyaWVzKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm47XG4gICAgaWYgKHRoaXMuc3RhdGUubWVyY2VuYXJpZXNUaGlzU2Vhc29uKSByZXR1cm47XG4gICAgY29uc3QgY29zdCA9IDI1O1xuICAgIGlmICh0aGlzLnN0YXRlLnRyZWFzdXJ5IDwgY29zdCkge1xuICAgICAgdGhpcy5zZXRNZXNzYWdlKCdOZWVkIDI1IFNvbGlkaSB0byBoaXJlIGZyb250aWVyIG1lcmNlbmFyaWVzLicsIHRydWUpO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS50cmVhc3VyeSAtPSBjb3N0O1xuICAgIHRoaXMuc3RhdGUubWVyY2VuYXJpZXNUaGlzU2Vhc29uID0gdHJ1ZTtcbiAgICB0aGlzLnN0YXRlLm1lcmNlbmFyeVJlbGlhbmNlID0gY2xhbXAodGhpcy5zdGF0ZS5tZXJjZW5hcnlSZWxpYW5jZSArIDE1LCAwLCAxMDApO1xuXG4gICAgLy8gUGljayB0b3AgMiB0aHJlYXRlbmVkIGxveWFsIHByb3ZpbmNlcyB0byBib2xzdGVyXG4gICAgY29uc3QgdGFyZ2V0cyA9IFBST1ZJTkNFX09SREVSLm1hcCgoaWQpID0+IHRoaXMuc3RhdGUucHJvdmluY2VzW2lkXSlcbiAgICAgIC5maWx0ZXIoKHApID0+ICFwLnNlY2VkZWQpXG4gICAgICAuc29ydCgoYSwgYikgPT4gYi50aHJlYXQgLSBhLnRocmVhdClcbiAgICAgIC5zbGljZSgwLCAyKTtcblxuICAgIGZvciAoY29uc3QgcCBvZiB0YXJnZXRzKSB7XG4gICAgICBwLnRocmVhdCA9IGNsYW1wKHAudGhyZWF0IC0gMjAsIDAsIDEwMCk7XG4gICAgICB0aGlzLmVtaXQoJ21hcFRvYXN0JywgeyBwcm92aW5jZUlkOiBwLmlkLCB0ZXh0OiAnTWVyY2VuYXJpZXMgLTIwIFRocmVhdCcsIGNvbG9yOiAnI0Q0QUYzNycgfSk7XG4gICAgfVxuXG4gICAgLy8gUmVndWxhciBSb21hbiBib3JkZXIgZ2Fycmlzb25zIHJlc2VudCBtZXJjZW5hcnkgZmF2b3JpdGlzbVxuICAgIGZvciAoY29uc3QgaWQgb2YgUFJPVklOQ0VfT1JERVIpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnN0YXRlLnByb3ZpbmNlc1tpZF07XG4gICAgICBpZiAoIXAuc2VjZWRlZCAmJiBQUk9WSU5DRV9DT05GSUdTW2lkXS5pc0Zyb250aWVyKSB7XG4gICAgICAgIHAubG95YWx0eSA9IGNsYW1wKHAubG95YWx0eSAtIDksIDAsIDEwMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5zZXRNZXNzYWdlKFxuICAgICAgYEZyb250aWVyIG1lcmNlbmFyaWVzIGVhc2UgdGhyZWF0cyBpbiAke3RhcmdldHMubWFwKCh0KSA9PiB0Lm5hbWUpLmpvaW4oJyAmICcpfSwgYnV0IFJvbWFuIGJvcmRlciBnYXJyaXNvbnMgbG9zZSAtOSBMb3lhbHR5LmAsXG4gICAgICB0cnVlXG4gICAgKTtcbiAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ2NyaXNpc19ob3JuJyk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBjaG9vc2VDcmlzaXMoY2hvaWNlSW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNyaXNpcyA9IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzO1xuICAgIGlmICghY3Jpc2lzIHx8IGNob2ljZUluZGV4IDwgMCB8fCBjaG9pY2VJbmRleCA+PSBjcmlzaXMuY2hvaWNlcy5sZW5ndGgpIHJldHVybjtcbiAgICBjb25zdCBzdW1tYXJ5ID0gY3Jpc2lzLmNob2ljZXNbY2hvaWNlSW5kZXhdLmFwcGx5KHRoaXMuc3RhdGUpO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzID0gbnVsbDtcbiAgICB0aGlzLnJlY29tcHV0ZUVjb25vbWljU3RhdGVzKCk7XG4gICAgdGhpcy5jaGVja1NlY2Vzc2lvbnMoKTtcbiAgICB0aGlzLnNldE1lc3NhZ2Uoc3VtbWFyeSwgZmFsc2UpO1xuICAgIHRoaXMuZW1pdCgnc291bmQnLCAncGFyY2htZW50Jyk7XG4gICAgdGhpcy5jaGVja0VuZENvbmRpdGlvbnMoKTtcbiAgICB0aGlzLnVwZGF0ZVNjb3JlKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHB1YmxpYyBhZHZhbmNlU2Vhc29uKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzKSByZXR1cm47XG5cbiAgICAvLyAxLiBDb2xsZWN0IHRheGVzICYgcGF5IHVwa2VlcFxuICAgIGNvbnN0IHsgbmV0IH0gPSB0aGlzLmdldFByb2plY3RlZE5ldEluY29tZSgpO1xuICAgIHRoaXMuc3RhdGUudHJlYXN1cnkgKz0gbmV0O1xuXG4gICAgbGV0IHVucGFpZFBlbmFsdHkgPSBmYWxzZTtcbiAgICBpZiAodGhpcy5zdGF0ZS50cmVhc3VyeSA8IDApIHtcbiAgICAgIHVucGFpZFBlbmFsdHkgPSB0cnVlO1xuICAgICAgdGhpcy5zdGF0ZS50cmVhc3VyeSA9IDA7XG4gICAgICB0aGlzLnN0YXRlLnN0YWJpbGl0eSA9IGNsYW1wKHRoaXMuc3RhdGUuc3RhYmlsaXR5IC0gMTAsIDAsIDEwMCk7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIFBST1ZJTkNFX09SREVSKSB7XG4gICAgICAgIGNvbnN0IHAgPSB0aGlzLnN0YXRlLnByb3ZpbmNlc1tpZF07XG4gICAgICAgIGlmICghcC5zZWNlZGVkKSB7XG4gICAgICAgICAgcC5sb3lhbHR5ID0gY2xhbXAocC5sb3lhbHR5IC0gMTYsIDAsIDEwMCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBOYXR1cmFsIGluZmxhdGlvbiBkcmlmdCB0b3dhcmQgc2lsdmVyLWRldGVybWluZWQgYmFzZWxpbmVcbiAgICBjb25zdCB0YXJnZXRJbmZsYXRpb24gPSBjbGFtcChNYXRoLnJvdW5kKCgxMDAgLSB0aGlzLnN0YXRlLnNpbHZlckNvbnRlbnQpICogMC45MiksIDgsIDk2KTtcbiAgICBpZiAodGhpcy5zdGF0ZS5pbmZsYXRpb24gPiB0YXJnZXRJbmZsYXRpb24pIHtcbiAgICAgIHRoaXMuc3RhdGUuaW5mbGF0aW9uID0gTWF0aC5tYXgodGFyZ2V0SW5mbGF0aW9uLCB0aGlzLnN0YXRlLmluZmxhdGlvbiAtIDMpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZS5pbmZsYXRpb24gPCB0YXJnZXRJbmZsYXRpb24pIHtcbiAgICAgIHRoaXMuc3RhdGUuaW5mbGF0aW9uID0gTWF0aC5taW4odGFyZ2V0SW5mbGF0aW9uLCB0aGlzLnN0YXRlLmluZmxhdGlvbiArIDQpO1xuICAgIH1cbiAgICB0aGlzLnJlY29tcHV0ZUVjb25vbWljU3RhdGVzKCk7XG5cbiAgICAvLyAzLiBQZXItcHJvdmluY2Ugc2Vhc29uYWwgdXBkYXRlcyAodGF4ZXMsIHRocmVhdCBncm93dGgsIHJlYmVsIHNwaWxsb3ZlcilcbiAgICBsZXQgYmFydGVyQ291bnQgPSAwO1xuICAgIGxldCBoaWdoVGhyZWF0UmFpZHMgPSAwO1xuICAgIGNvbnN0IHNlYXNvbkZhY3RvciA9IDEgKyB0aGlzLnN0YXRlLnNlYXNvbkluZGV4ICogMC4wNDtcblxuICAgIGZvciAoY29uc3QgaWQgb2YgUFJPVklOQ0VfT1JERVIpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnN0YXRlLnByb3ZpbmNlc1tpZF07XG4gICAgICBjb25zdCBjZmcgPSBQUk9WSU5DRV9DT05GSUdTW2lkXTtcbiAgICAgIHAucmVpbmZvcmNlZFRoaXNTZWFzb24gPSBmYWxzZTtcbiAgICAgIHAuYnJpYmVkVGhpc1NlYXNvbiA9IGZhbHNlO1xuXG4gICAgICBpZiAocC5zZWNlZGVkKSB7XG4gICAgICAgIHAucmViZWxTdHJlbmd0aCA9IGNsYW1wKHAucmViZWxTdHJlbmd0aCArIDYsIDAsIDEwMCk7XG4gICAgICAgIC8vIFNlY2VkZWQgcHJvdmluY2Ugc3ByZWFkcyB1bnJlc3QgdG8gbG95YWwgbmVpZ2hib3JzXG4gICAgICAgIGZvciAoY29uc3QgbmlkIG9mIGNmZy5uZWlnaGJvcnMpIHtcbiAgICAgICAgICBjb25zdCBuYiA9IHRoaXMuc3RhdGUucHJvdmluY2VzW25pZF07XG4gICAgICAgICAgaWYgKCFuYi5zZWNlZGVkKSB7XG4gICAgICAgICAgICBuYi5sb3lhbHR5ID0gY2xhbXAobmIubG95YWx0eSAtIDYsIDAsIDEwMCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAocC5lY29ub21pY1N0YXRlID09PSAnYmFydGVyJykgYmFydGVyQ291bnQrKztcblxuICAgICAgLy8gVGF4IGJ1cmRlbiBlZmZlY3Qgb24gbG95YWx0eVxuICAgICAgaWYgKHAudGF4TGV2ZWwgPT09ICdsb3cnKSBwLmxveWFsdHkgPSBjbGFtcChwLmxveWFsdHkgKyA2LCAwLCAxMDApO1xuICAgICAgZWxzZSBpZiAocC50YXhMZXZlbCA9PT0gJ2hpZ2gnKSBwLmxveWFsdHkgPSBjbGFtcChwLmxveWFsdHkgLSA4LCAwLCAxMDApO1xuXG4gICAgICAvLyBGcm9udGllciBwcmVzc3VyZSByaXNlcyBuYXR1cmFsbHksIGZhc3RlciBvbiBib3JkZXIgcHJvdmluY2VzXG4gICAgICBjb25zdCB0aHJlYXREZWx0YSA9IE1hdGgucm91bmQoKGNmZy5pc0Zyb250aWVyID8gOSA6IDQpICogc2Vhc29uRmFjdG9yKTtcbiAgICAgIHAudGhyZWF0ID0gY2xhbXAocC50aHJlYXQgKyB0aHJlYXREZWx0YSwgMCwgMTAwKTtcblxuICAgICAgLy8gSGlnaCBmcm9udGllciB0aHJlYXQgZXJvZGVzIGxveWFsdHkgJiBzdGFiaWxpdHlcbiAgICAgIGlmIChwLnRocmVhdCA+PSA2NSkge1xuICAgICAgICBoaWdoVGhyZWF0UmFpZHMrKztcbiAgICAgICAgcC5sb3lhbHR5ID0gY2xhbXAocC5sb3lhbHR5IC0gNywgMCwgMTAwKTtcbiAgICAgIH1cblxuICAgICAgLy8gSGlnaCBtZXJjZW5hcnkgcmVsaWFuY2UgZXJvZGVzIGdhcnJpc29uIGxveWFsdHlcbiAgICAgIGlmICh0aGlzLnN0YXRlLm1lcmNlbmFyeVJlbGlhbmNlID49IDUwICYmIGNmZy5pc0Zyb250aWVyKSB7XG4gICAgICAgIHAubG95YWx0eSA9IGNsYW1wKHAubG95YWx0eSAtIDQsIDAsIDEwMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gNC4gQ2hlY2sgZm9yIG5ldyBzZWNlc3Npb25zXG4gICAgY29uc3QgbmV3U2VjZXNzaW9ucyA9IHRoaXMuY2hlY2tTZWNlc3Npb25zKCk7XG5cbiAgICAvLyA1LiBVcGRhdGUgSW1wZXJpYWwgU3RhYmlsaXR5XG4gICAgY29uc3Qgc2VjZWRlZENvdW50ID0gUFJPVklOQ0VfT1JERVIuZmlsdGVyKChpZCkgPT4gdGhpcy5zdGF0ZS5wcm92aW5jZXNbaWRdLnNlY2VkZWQpLmxlbmd0aDtcbiAgICBsZXQgc3RhYmlsaXR5RGVsdGEgPSAwO1xuICAgIHN0YWJpbGl0eURlbHRhIC09IHNlY2VkZWRDb3VudCAqIDY7XG4gICAgc3RhYmlsaXR5RGVsdGEgLT0gYmFydGVyQ291bnQgKiAyO1xuICAgIHN0YWJpbGl0eURlbHRhIC09IGhpZ2hUaHJlYXRSYWlkcyAqIDI7XG4gICAgaWYgKHNlY2VkZWRDb3VudCA9PT0gMCAmJiAhdW5wYWlkUGVuYWx0eSAmJiBoaWdoVGhyZWF0UmFpZHMgPT09IDAgJiYgYmFydGVyQ291bnQgPD0gMSkge1xuICAgICAgc3RhYmlsaXR5RGVsdGEgKz0gMztcbiAgICB9XG4gICAgdGhpcy5zdGF0ZS5zdGFiaWxpdHkgPSBjbGFtcCh0aGlzLnN0YXRlLnN0YWJpbGl0eSArIHN0YWJpbGl0eURlbHRhLCAwLCAxMDApO1xuXG4gICAgLy8gNi4gQWR2YW5jZSBjYWxlbmRhclxuICAgIHRoaXMuc3RhdGUuc2Vhc29uSW5kZXggKz0gMTtcbiAgICB0aGlzLnN0YXRlLmRlYmFzZWRUaGlzU2Vhc29uID0gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS5tZXJjZW5hcmllc1RoaXNTZWFzb24gPSBmYWxzZTtcbiAgICB0aGlzLnN0YXRlLnllYXIgPSAzOTUgKyBNYXRoLmZsb29yKHRoaXMuc3RhdGUuc2Vhc29uSW5kZXggLyA0KTtcbiAgICB0aGlzLnN0YXRlLnNlYXNvbk5hbWUgPSBTRUFTT05TW3RoaXMuc3RhdGUuc2Vhc29uSW5kZXggJSA0XTtcblxuICAgIC8vIDcuIEJ1aWxkIHN1bW1hcnkgdGlja2VyIG1lc3NhZ2VcbiAgICBpZiAobmV3U2VjZXNzaW9ucy5sZW5ndGggPiAwKSB7XG4gICAgICB0aGlzLnNldE1lc3NhZ2UoXG4gICAgICAgIGBSRUJFTExJT04hICR7bmV3U2VjZXNzaW9ucy5qb2luKCcsICcpfSBzZWNlZGVkIGZyb20gdGhlIEVtcGlyZSEgVGF4IHJldmVudWUgY3V0IG9mZi5gLFxuICAgICAgICB0cnVlXG4gICAgICApO1xuICAgICAgdGhpcy5lbWl0KCdzb3VuZCcsICdyZWJlbF9kcnVtJyk7XG4gICAgICB0aGlzLmVtaXQoJ2NhbWVyYVNoYWtlJywgMC4wMTIpO1xuICAgIH0gZWxzZSBpZiAodW5wYWlkUGVuYWx0eSkge1xuICAgICAgdGhpcy5zZXRNZXNzYWdlKFxuICAgICAgICAnVHJlYXN1cnkgZXhoYXVzdGVkISBVbnBhaWQgbGVnaW9ucyBtdXRpbnkgYWNyb3NzIHRoZSBXZXN0ICgtMTYgTG95YWx0eSwgLTEwJSBTdGFiaWxpdHkpLicsXG4gICAgICAgIHRydWVcbiAgICAgICk7XG4gICAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ2NyaXNpc19ob3JuJyk7XG4gICAgICB0aGlzLmVtaXQoJ2NhbWVyYVNoYWtlJywgMC4wMDkpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCBzaWduID0gbmV0ID49IDAgPyAnKycgOiAnJztcbiAgICAgIHRoaXMuc2V0TWVzc2FnZShcbiAgICAgICAgYCR7dGhpcy5zdGF0ZS5zZWFzb25OYW1lfSAke3RoaXMuc3RhdGUueWVhcn0gQUQ6IE5ldCB0cmVhc3VyeSAke3NpZ259JHtuZXR9IFNvbGlkaS4gJHtcbiAgICAgICAgICBiYXJ0ZXJDb3VudCA+IDAgPyBgJHtiYXJ0ZXJDb3VudH0gcHJvdmluY2Uocykgc2xpcHBpbmcgaW50byBiYXJ0ZXIuYCA6ICdDb2luYWdlIGNpcmN1bGF0ZXMgY2xlYW5seS4nXG4gICAgICAgIH1gLFxuICAgICAgICBiYXJ0ZXJDb3VudCA+PSAyIHx8IGhpZ2hUaHJlYXRSYWlkcyA+IDBcbiAgICAgICk7XG4gICAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3NlYXNvbl9hZHZhbmNlJyk7XG4gICAgfVxuXG4gICAgdGhpcy51cGRhdGVTY29yZSgpO1xuXG4gICAgLy8gOC4gQ2hlY2sgd2luIC8gbG9zcyBiZWZvcmUgcm9sbGluZyBhIGNyaXNpcyBldmVudFxuICAgIGlmICh0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpKSB7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcsIHRoaXMuc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIDkuIFRyaWdnZXIgYSBzZWFzb25hbCB3YXgtdGFibGV0IGNyaXNpcyBldmVudFxuICAgIHRoaXMudHJpZ2dlclNlYXNvbmFsQ3Jpc2lzKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnLCB0aGlzLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVjb21wdXRlRWNvbm9taWNTdGF0ZXMoKTogdm9pZCB7XG4gICAgY29uc3QgaW5mID0gdGhpcy5zdGF0ZS5pbmZsYXRpb247XG4gICAgZm9yIChjb25zdCBpZCBvZiBQUk9WSU5DRV9PUkRFUikge1xuICAgICAgY29uc3QgcCA9IHRoaXMuc3RhdGUucHJvdmluY2VzW2lkXTtcbiAgICAgIGNvbnN0IGxvY2FsU3RyZXNzID0gaW5mICsgKHAudGF4TGV2ZWwgPT09ICdoaWdoJyA/IDEyIDogcC50YXhMZXZlbCA9PT0gJ2xvdycgPyAtNiA6IDApO1xuICAgICAgaWYgKGxvY2FsU3RyZXNzID49IDYyKSB7XG4gICAgICAgIHAuZWNvbm9taWNTdGF0ZSA9ICdiYXJ0ZXInO1xuICAgICAgfSBlbHNlIGlmIChsb2NhbFN0cmVzcyA+PSA0MCkge1xuICAgICAgICBwLmVjb25vbWljU3RhdGUgPSAnc3RyYWluZWQnO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcC5lY29ub21pY1N0YXRlID0gJ2NvaW5hZ2UnO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tTZWNlc3Npb25zKCk6IHN0cmluZ1tdIHtcbiAgICBjb25zdCBuZXdseVNlY2VkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgZm9yIChjb25zdCBpZCBvZiBQUk9WSU5DRV9PUkRFUikge1xuICAgICAgY29uc3QgcCA9IHRoaXMuc3RhdGUucHJvdmluY2VzW2lkXTtcbiAgICAgIGlmICghcC5zZWNlZGVkICYmIHAubG95YWx0eSA8PSAwKSB7XG4gICAgICAgIHAuc2VjZWRlZCA9IHRydWU7XG4gICAgICAgIHAubG95YWx0eSA9IDA7XG4gICAgICAgIHAucmViZWxTdHJlbmd0aCA9IDU1O1xuICAgICAgICBwLnN1YnZlcnNpb25Qcm9ncmVzcyA9IDA7XG4gICAgICAgIG5ld2x5U2VjZWRlZC5wdXNoKHAubmFtZSk7XG4gICAgICAgIHRoaXMuZW1pdCgnbWFwVG9hc3QnLCB7IHByb3ZpbmNlSWQ6IGlkLCB0ZXh0OiAnU0VDRURFRCEnLCBjb2xvcjogJyNGRjZCNkQnIH0pO1xuICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gbmV3bHlTZWNlZGVkO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyU2Vhc29uYWxDcmlzaXMoKTogdm9pZCB7XG4gICAgbGV0IHBvb2wgPSBDUklTSVNfRVZFTlRTLmZpbHRlcigoZSkgPT4gIXRoaXMuc3RhdGUudXNlZEV2ZW50SWRzLmluY2x1ZGVzKGUuaWQpKTtcbiAgICBpZiAocG9vbC5sZW5ndGggPT09IDApIHtcbiAgICAgIHRoaXMuc3RhdGUudXNlZEV2ZW50SWRzID0gW107XG4gICAgICBwb29sID0gQ1JJU0lTX0VWRU5UUztcbiAgICB9XG4gICAgLy8gRGV0ZXJtaW5pc3RpYy1mcmllbmRseSBzZWxlY3Rpb24gc2VlZGVkIGJ5IHNlYXNvbkluZGV4ICYgdHJlYXN1cnlcbiAgICBjb25zdCBpZHggPSAodGhpcy5zdGF0ZS5zZWFzb25JbmRleCAqIDUgKyBNYXRoLmFicyh0aGlzLnN0YXRlLnRyZWFzdXJ5KSkgJSBwb29sLmxlbmd0aDtcbiAgICBjb25zdCBwaWNrZWQgPSBwb29sW2lkeF07XG4gICAgdGhpcy5zdGF0ZS51c2VkRXZlbnRJZHMucHVzaChwaWNrZWQuaWQpO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzID0gcGlja2VkO1xuICAgIHRoaXMuZW1pdCgnc291bmQnLCAnY3Jpc2lzX2hvcm4nKTtcbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tFbmRDb25kaXRpb25zKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gdHJ1ZTtcblxuICAgIGlmICh0aGlzLnN0YXRlLnN0YWJpbGl0eSA8PSAwKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgJ0ltcGVyaWFsIGxlZ2l0aW1hY3kgY29sbGFwc2VkIGFjcm9zcyB0aGUgV2VzdC4gUml2YWwgd2FybG9yZHMgZGl2aWRlIHRoZSBwcm92aW5jZXMgYXMgUmF2ZW5uYSBmYWxscyBzaWxlbnQuJztcbiAgICAgIHRoaXMuZW1pdCgnc291bmQnLCAncmViZWxfZHJ1bScpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUucHJvdmluY2VzLml0YWxpYS5zZWNlZGVkKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuc3RhdGUuZW5kUmVhc29uID1cbiAgICAgICAgJ1RoZSBnYXJyaXNvbnMgb2YgSXRhbGlhIGl0c2VsZiBoYXZlIHJhaXNlZCBhIHVzdXJwZXIgaW4gUmF2ZW5uYS4gVGhlIFdlc3Rlcm4gdGhyb25lIGlzIGxvc3QuJztcbiAgICAgIHRoaXMuZW1pdCgnc291bmQnLCAncmViZWxfZHJ1bScpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhdGUuc2Vhc29uSW5kZXggPj0gdGhpcy5zdGF0ZS5tYXhTZWFzb25zKSB7XG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnN0YXRlLnZpY3RvcnkgPSB0cnVlO1xuICAgICAgY29uc3QgaGVsZCA9IFBST1ZJTkNFX09SREVSLmZpbHRlcigoaWQpID0+ICF0aGlzLnN0YXRlLnByb3ZpbmNlc1tpZF0uc2VjZWRlZCkubGVuZ3RoO1xuICAgICAgdGhpcy5zdGF0ZS5lbmRSZWFzb24gPVxuICAgICAgICBoZWxkID49IDVcbiAgICAgICAgICA/ICdBZ2FpbnN0IGludmFzaW9uLCBkZWJhc2VtZW50LCBhbmQgY2l2aWwgc3RyaWZlLCB5b3VyIHN0ZWFkeSBjb3Vuc2VsIHByZXNlcnZlZCB0aGUgV2VzdGVybiBFbXBpcmUgaW50byBhIG5ldyBjZW50dXJ5ISdcbiAgICAgICAgICA6ICdUaHJvdWdoIGdyaW0gY29tcHJvbWlzZSBhbmQgaXJvbiB3aWxsLCBSYXZlbm5hIGVuZHVyZXNcdTIwMTR0aG91Z2ggbG9zdCBwcm92aW5jZXMgbGluZ2VyIGJleW9uZCB0aGUgZWFnbGVzLic7XG4gICAgICB0aGlzLmVtaXQoJ3NvdW5kJywgJ3ZpY3RvcnlfZmFuZmFyZScpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgcmV0dXJuIGZhbHNlO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTY29yZSgpOiB2b2lkIHtcbiAgICBjb25zdCBoZWxkID0gUFJPVklOQ0VfT1JERVIuZmlsdGVyKChpZCkgPT4gIXRoaXMuc3RhdGUucHJvdmluY2VzW2lkXS5zZWNlZGVkKS5sZW5ndGg7XG4gICAgdGhpcy5zdGF0ZS5zY29yZSA9IE1hdGgubWF4KFxuICAgICAgMCxcbiAgICAgIE1hdGgucm91bmQoXG4gICAgICAgIHRoaXMuc3RhdGUuc2Vhc29uSW5kZXggKiAxMDAgK1xuICAgICAgICAgIGhlbGQgKiAxMjAgK1xuICAgICAgICAgIHRoaXMuc3RhdGUuc3RhYmlsaXR5ICogNSArXG4gICAgICAgICAgdGhpcy5zdGF0ZS5zaWx2ZXJDb250ZW50ICogNCArXG4gICAgICAgICAgTWF0aC5taW4oMzAwLCB0aGlzLnN0YXRlLnRyZWFzdXJ5KVxuICAgICAgKVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIHNldE1lc3NhZ2UobXNnOiBzdHJpbmcsIGFsZXJ0OiBib29sZWFuKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZS5sYXN0TWVzc2FnZSA9IG1zZztcbiAgICB0aGlzLnN0YXRlLmxhc3RNZXNzYWdlQWxlcnQgPSBhbGVydDtcbiAgfVxufVxuIiwgImltcG9ydCB7IFBST1ZJTkNFX09SREVSIH0gZnJvbSAnLi4vZGF0YS9wcm92aW5jZXMnO1xuaW1wb3J0IHR5cGUgeyBXYXJSb29tQXVkaW8gfSBmcm9tICcuLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB0eXBlIHsgSW1wZXJpYWxTaW11bGF0aW9uIH0gZnJvbSAnLi4vc3lzdGVtcy9zaW11bGF0aW9uJztcbmltcG9ydCB0eXBlIHsgSW1wZXJpYWxTdGF0ZSwgVGF4TGV2ZWwgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjbGFzcyBXYXJSb29tVUkge1xuICBwcml2YXRlIHJlYWRvbmx5IHNpbTogSW1wZXJpYWxTaW11bGF0aW9uO1xuICBwcml2YXRlIHJlYWRvbmx5IGF1ZGlvOiBXYXJSb29tQXVkaW87XG5cbiAgLy8gUm9vdCBwYW5lbHNcbiAgcHJpdmF0ZSByZWFkb25seSB0b3BIdWQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9wLWh1ZCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBtYWluV29ya3NwYWNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21haW4td29ya3NwYWNlJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGd1aWRlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdndWlkZS1vdmVybGF5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGNyaXNpc092ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLW92ZXJsYXknKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ2FtZW92ZXJPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLW92ZXJsYXknKSE7XG5cbiAgLy8gVG9wIEhVRCBlbGVtZW50c1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFNlYXNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtc2Vhc29uJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGh1ZFR1cm4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXR1cm4nKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgdmFsVHJlYXN1cnkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLXRyZWFzdXJ5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGJhclRyZWFzdXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci10cmVhc3VyeScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBnYXVnZVRyZWFzdXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhdWdlLXRyZWFzdXJ5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHZhbFNpbHZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd2YWwtc2lsdmVyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGJhclNpbHZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdiYXItc2lsdmVyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGdhdWdlU2lsdmVyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhdWdlLXNpbHZlcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSB2YWxJbmZsYXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndmFsLWluZmxhdGlvbicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBiYXJJbmZsYXRpb24gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWluZmxhdGlvbicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBnYXVnZUluZmxhdGlvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdnYXVnZS1pbmZsYXRpb24nKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgdmFsU3RhYmlsaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3ZhbC1zdGFiaWxpdHknKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgYmFyU3RhYmlsaXR5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1zdGFiaWxpdHknKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZ2F1Z2VTdGFiaWxpdHkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2F1Z2Utc3RhYmlsaXR5JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSE7XG5cbiAgLy8gSW5zcGVjdG9yIGVsZW1lbnRzXG4gIHByaXZhdGUgcmVhZG9ubHkgbWFwVGlja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hcC10aWNrZXInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaW5zcE5hbWUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1uYW1lJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGluc3BTdWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1zdWInKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaW5zcFN0YXR1cyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXN0YXR1cycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBpbnNwTG95YWx0eSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWxveWFsdHknKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgaW5zcExveWFsdHlCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1sb3lhbHR5LWJhcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBpbnNwVGhyZWF0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2luc3AtdGhyZWF0JykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGluc3BUaHJlYXRCYXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC10aHJlYXQtYmFyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IGluc3BUYXhZaWVsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXRheC15aWVsZCcpITtcbiAgcHJpdmF0ZSByZWFkb25seSBpbnNwRWNvbiA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLWVjb24nKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgbG95YWxDb250cm9scyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsb3lhbC1jb250cm9scycpITtcbiAgcHJpdmF0ZSByZWFkb25seSByZWJlbENvbnRyb2xzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JlYmVsLWNvbnRyb2xzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHRheEJ1dHRvbnMgPSBBcnJheS5mcm9tKGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCcudGF4LWJ0bicpKTtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5SZWluZm9yY2UgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYWN0LXJlaW5mb3JjZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0bkJyaWJlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdC1icmliZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIHJlYWRvbmx5IGJ0blJlY29ucXVlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtcmVjb25xdWVyJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuUmViZWxCcmliZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtcmViZWwtYnJpYmUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5TdWJ2ZXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdC1zdWJ2ZXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgYnRuRGViYXNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2FjdC1kZWJhc2UnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5NZXJjZW5hcmllcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdhY3QtbWVyY2VuYXJpZXMnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBidG5BZHZhbmNlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1hZHZhbmNlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgcmVhZG9ubHkgbmV0UHJldmlldyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCduZXQtcHJldmlldycpITtcblxuICAvLyBDcmlzaXMgbW9kYWwgZWxlbWVudHNcbiAgcHJpdmF0ZSByZWFkb25seSBjcmlzaXNLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnY3Jpc2lzLWtpY2tlcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBjcmlzaXNUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtdGl0bGUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgY3Jpc2lzQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjcmlzaXMtYm9keScpITtcbiAgcHJpdmF0ZSByZWFkb25seSBjcmlzaXNDaG9pY2VzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NyaXNpcy1jaG9pY2VzJykhO1xuXG4gIC8vIEVuZCBzY3JlZW4gZWxlbWVudHNcbiAgcHJpdmF0ZSByZWFkb25seSBlbmRTZWFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zZWFsJykgYXMgSFRNTEltYWdlRWxlbWVudDtcbiAgcHJpdmF0ZSByZWFkb25seSBlbmRLaWNrZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZW5kLWtpY2tlcicpITtcbiAgcHJpdmF0ZSByZWFkb25seSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgcmVhZG9ubHkgZW5kRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVzYycpITtcbiAgcHJpdmF0ZSByZWFkb25seSBzdW1TZWFzb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1zZWFzb25zJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHN1bVByb3ZpbmNlcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tcHJvdmluY2VzJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHN1bVNpbHZlciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdW0tc2lsdmVyJykhO1xuICBwcml2YXRlIHJlYWRvbmx5IHN1bVNjb3JlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N1bS1zY29yZScpITtcblxuICBwcml2YXRlIGxhc3RDcmlzaXNJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBJbXBlcmlhbFNpbXVsYXRpb24sIGF1ZGlvOiBXYXJSb29tQXVkaW8pIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmF1ZGlvID0gYXVkaW87XG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gICAgdGhpcy5zaW0ub24oJ3N0YXRlQ2hhbmdlZCcsIChzKSA9PiB0aGlzLnJlbmRlcihzKSk7XG4gICAgdGhpcy5zaW0ub24oJ3NvdW5kJywgKGtleSkgPT4gdGhpcy5hdWRpby5wbGF5U2Z4KGtleSkpO1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLnN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgYmluZEV2ZW50cygpOiB2b2lkIHtcbiAgICBjb25zdCB1bmxvY2sgPSAoKSA9PiB2b2lkIHRoaXMuYXVkaW8uaW5pdEFuZFVubG9jaygpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9jaygpO1xuICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRpdGxlLWd1aWRlJykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrKCk7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3BhcmNobWVudCcpO1xuICAgICAgdGhpcy5ndWlkZU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1ndWlkZScpIS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9jaygpO1xuICAgICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdwYXJjaG1lbnQnKTtcbiAgICAgIHRoaXMuZ3VpZGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY2xvc2UtZ3VpZGUnKSEuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3dheF9jbGljaycpO1xuICAgICAgdGhpcy5ndWlkZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrKCk7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gbXV0ZWQgPyAnXHUyNzE1JyA6ICdcdTI2NkEnO1xuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy50YXhCdXR0b25zKSB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHVubG9jaygpO1xuICAgICAgICBjb25zdCBsZXZlbCA9IGJ0bi5kYXRhc2V0LnRheCBhcyBUYXhMZXZlbDtcbiAgICAgICAgdGhpcy5zaW0uc2V0VGF4TGV2ZWwodGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWRQcm92aW5jZSwgbGV2ZWwpO1xuICAgICAgfSk7XG4gICAgfVxuXG4gICAgdGhpcy5idG5SZWluZm9yY2UuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2soKTtcbiAgICAgIHRoaXMuc2ltLnJlaW5mb3JjZUdhcnJpc29uKHRoaXMuc2ltLnN0YXRlLnNlbGVjdGVkUHJvdmluY2UpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5CcmliZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9jaygpO1xuICAgICAgdGhpcy5zaW0uYnJpYmVGcm9udGllcih0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZFByb3ZpbmNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmVjb25xdWVyLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrKCk7XG4gICAgICB0aGlzLnNpbS5yZWNvbnF1ZXJQcm92aW5jZSh0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZFByb3ZpbmNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmViZWxCcmliZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9jaygpO1xuICAgICAgdGhpcy5zaW0uYnJpYmVSZWJlbHModGhpcy5zaW0uc3RhdGUuc2VsZWN0ZWRQcm92aW5jZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0blN1YnZlcnQuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB1bmxvY2soKTtcbiAgICAgIHRoaXMuc2ltLnN1YnZlcnRHYXJyaXNvbih0aGlzLnNpbS5zdGF0ZS5zZWxlY3RlZFByb3ZpbmNlKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuRGViYXNlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrKCk7XG4gICAgICB0aGlzLnNpbS5kZWJhc2VDb2luYWdlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk1lcmNlbmFyaWVzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrKCk7XG4gICAgICB0aGlzLnNpbS5yZWNydWl0TWVyY2VuYXJpZXMoKTtcbiAgICB9KTtcblxuICAgIHRoaXMuYnRuQWR2YW5jZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHVubG9jaygpO1xuICAgICAgdGhpcy5zaW0uYWR2YW5jZVNlYXNvbigpO1xuICAgIH0pO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykhLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdW5sb2NrKCk7XG4gICAgICB0aGlzLnNpbS5yZXN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICAvLyBLZXlib2FyZCBzaG9ydGN1dHMgZm9yIGRlc2t0b3AgYWNjZXNzaWJpbGl0eVxuICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgKGUpID0+IHtcbiAgICAgIGlmIChlLmtleSA9PT0gJ0VzY2FwZScgJiYgdGhpcy5ndWlkZU92ZXJsYXkuY2xhc3NMaXN0LmNvbnRhaW5zKCd2aXNpYmxlJykpIHtcbiAgICAgICAgdGhpcy5ndWlkZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIHJlbmRlcihzdGF0ZTogSW1wZXJpYWxTdGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGlzUGxheWluZyA9IHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpO1xuICAgIHRoaXMudG9wSHVkLmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBpc1BsYXlpbmcgfHwgc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInKTtcbiAgICB0aGlzLm1haW5Xb3Jrc3BhY2UuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIGlzUGxheWluZyk7XG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgndmlzaWJsZScsIHN0YXRlLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJyk7XG5cbiAgICAvLyBVcGRhdGUgdG9wIGdhdWdlc1xuICAgIHRoaXMuaHVkU2Vhc29uLnRleHRDb250ZW50ID0gYCR7c3RhdGUuc2Vhc29uTmFtZX0gJHtzdGF0ZS55ZWFyfSBBRGA7XG4gICAgdGhpcy5odWRUdXJuLnRleHRDb250ZW50ID0gYFNlYXNvbiAke01hdGgubWluKHN0YXRlLnNlYXNvbkluZGV4ICsgMSwgc3RhdGUubWF4U2Vhc29ucyl9IG9mICR7c3RhdGUubWF4U2Vhc29uc31gO1xuXG4gICAgdGhpcy52YWxUcmVhc3VyeS50ZXh0Q29udGVudCA9IGAke3N0YXRlLnRyZWFzdXJ5fSBTb2xpZGlgO1xuICAgIGNvbnN0IHRyZWFzUGN0ID0gTWF0aC5taW4oMTAwLCBNYXRoLm1heCgwLCAoc3RhdGUudHJlYXN1cnkgLyAzMjApICogMTAwKSk7XG4gICAgdGhpcy5iYXJUcmVhc3VyeS5zdHlsZS53aWR0aCA9IGAke3RyZWFzUGN0fSVgO1xuICAgIHRoaXMuYmFyVHJlYXN1cnkuc3R5bGUuYmFja2dyb3VuZENvbG9yID1cbiAgICAgIHN0YXRlLnRyZWFzdXJ5IDwgNTAgPyAnI0M4M0UzRicgOiBzdGF0ZS50cmVhc3VyeSA8IDExMCA/ICcjQzk4QTJDJyA6ICcjRDRBRjM3JztcbiAgICB0aGlzLmdhdWdlVHJlYXN1cnkuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgc3RhdGUudHJlYXN1cnkgPCA1MCk7XG5cbiAgICB0aGlzLnZhbFNpbHZlci50ZXh0Q29udGVudCA9IGAke3N0YXRlLnNpbHZlckNvbnRlbnR9JWA7XG4gICAgdGhpcy5iYXJTaWx2ZXIuc3R5bGUud2lkdGggPSBgJHtzdGF0ZS5zaWx2ZXJDb250ZW50fSVgO1xuICAgIHRoaXMuYmFyU2lsdmVyLnN0eWxlLmJhY2tncm91bmRDb2xvciA9XG4gICAgICBzdGF0ZS5zaWx2ZXJDb250ZW50IDwgNDAgPyAnI0M4M0UzRicgOiBzdGF0ZS5zaWx2ZXJDb250ZW50IDwgNjAgPyAnI0M5OEEyQycgOiAnI0Q5RERFMyc7XG4gICAgdGhpcy5nYXVnZVNpbHZlci5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBzdGF0ZS5zaWx2ZXJDb250ZW50IDwgNDApO1xuXG4gICAgdGhpcy52YWxJbmZsYXRpb24udGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5pbmZsYXRpb259JWA7XG4gICAgdGhpcy5iYXJJbmZsYXRpb24uc3R5bGUud2lkdGggPSBgJHtzdGF0ZS5pbmZsYXRpb259JWA7XG4gICAgdGhpcy5iYXJJbmZsYXRpb24uc3R5bGUuYmFja2dyb3VuZENvbG9yID1cbiAgICAgIHN0YXRlLmluZmxhdGlvbiA+PSA2MCA/ICcjQzgzRTNGJyA6IHN0YXRlLmluZmxhdGlvbiA+PSA0MCA/ICcjQzk4QTJDJyA6ICcjNTlCMzg3JztcbiAgICB0aGlzLmdhdWdlSW5mbGF0aW9uLmNsYXNzTGlzdC50b2dnbGUoJ2RhbmdlcicsIHN0YXRlLmluZmxhdGlvbiA+PSA2MCk7XG5cbiAgICB0aGlzLnZhbFN0YWJpbGl0eS50ZXh0Q29udGVudCA9IGAke3N0YXRlLnN0YWJpbGl0eX0lYDtcbiAgICB0aGlzLmJhclN0YWJpbGl0eS5zdHlsZS53aWR0aCA9IGAke3N0YXRlLnN0YWJpbGl0eX0lYDtcbiAgICB0aGlzLmJhclN0YWJpbGl0eS5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgc3RhdGUuc3RhYmlsaXR5IDw9IDMwID8gJyNDODNFM0YnIDogc3RhdGUuc3RhYmlsaXR5IDw9IDU1ID8gJyNDOThBMkMnIDogJyM1OUIzODcnO1xuICAgIHRoaXMuZ2F1Z2VTdGFiaWxpdHkuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgc3RhdGUuc3RhYmlsaXR5IDw9IDMwKTtcblxuICAgIC8vIFVwZGF0ZSB0aWNrZXJcbiAgICB0aGlzLm1hcFRpY2tlci50ZXh0Q29udGVudCA9IHN0YXRlLmxhc3RNZXNzYWdlO1xuICAgIHRoaXMubWFwVGlja2VyLmNsYXNzTGlzdC50b2dnbGUoJ2FsZXJ0Jywgc3RhdGUubGFzdE1lc3NhZ2VBbGVydCk7XG5cbiAgICAvLyBVcGRhdGUgc2VsZWN0ZWQgcHJvdmluY2UgaW5zcGVjdG9yXG4gICAgY29uc3QgcCA9IHN0YXRlLnByb3ZpbmNlc1tzdGF0ZS5zZWxlY3RlZFByb3ZpbmNlXTtcbiAgICB0aGlzLmluc3BOYW1lLnRleHRDb250ZW50ID0gcC5uYW1lO1xuICAgIHRoaXMuaW5zcFN1Yi50ZXh0Q29udGVudCA9IHAuc3VidGl0bGU7XG5cbiAgICB0aGlzLmluc3BTdGF0dXMudGV4dENvbnRlbnQgPSBwLnNlY2VkZWQgPyAnUmViZWwgU2VjZXNzaW9uJyA6ICdJbXBlcmlhbCBMb3lhbCc7XG4gICAgdGhpcy5pbnNwU3RhdHVzLmNsYXNzTmFtZSA9IGBzdGF0dXMtcGlsbCAke3Auc2VjZWRlZCA/ICdyZWJlbCcgOiAnbG95YWwnfWA7XG5cbiAgICB0aGlzLmluc3BMb3lhbHR5LnRleHRDb250ZW50ID0gYCR7cC5sb3lhbHR5fSVgO1xuICAgIHRoaXMuaW5zcExveWFsdHlCYXIuc3R5bGUud2lkdGggPSBgJHtwLmxveWFsdHl9JWA7XG4gICAgdGhpcy5pbnNwTG95YWx0eUJhci5zdHlsZS5iYWNrZ3JvdW5kQ29sb3IgPVxuICAgICAgcC5sb3lhbHR5IDw9IDI1ID8gJyNDODNFM0YnIDogcC5sb3lhbHR5IDw9IDU1ID8gJyNDOThBMkMnIDogJyM1OUIzODcnO1xuXG4gICAgdGhpcy5pbnNwVGhyZWF0LnRleHRDb250ZW50ID0gYCR7cC50aHJlYXR9JWA7XG4gICAgdGhpcy5pbnNwVGhyZWF0QmFyLnN0eWxlLndpZHRoID0gYCR7cC50aHJlYXR9JWA7XG4gICAgdGhpcy5pbnNwVGhyZWF0QmFyLnN0eWxlLmJhY2tncm91bmRDb2xvciA9XG4gICAgICBwLnRocmVhdCA+PSA2NSA/ICcjQzgzRTNGJyA6IHAudGhyZWF0ID49IDQwID8gJyNDOThBMkMnIDogJyM1OUIzODcnO1xuXG4gICAgY29uc3QgeWllbGRWYWwgPSB0aGlzLnNpbS5nZXRQcm92aW5jZVRheFlpZWxkKHApO1xuICAgIHRoaXMuaW5zcFRheFlpZWxkLnRleHRDb250ZW50ID0gcC5zZWNlZGVkXG4gICAgICA/ICdUYXggQ3V0IE9mZiAoUmViZWwpJ1xuICAgICAgOiBgRXN0LiBUYXg6ICske3lpZWxkVmFsfSBTb2xpZGlgO1xuXG4gICAgY29uc3QgZWNvbkxhYmVscyA9IHsgY29pbmFnZTogJ0NvaW5hZ2UnLCBzdHJhaW5lZDogJ1N0cmFpbmVkJywgYmFydGVyOiAnQmFydGVyICgtNjUlKScgfTtcbiAgICB0aGlzLmluc3BFY29uLnRleHRDb250ZW50ID0gZWNvbkxhYmVsc1twLmVjb25vbWljU3RhdGVdO1xuICAgIHRoaXMuaW5zcEVjb24uY2xhc3NOYW1lID0gYGVjb24tdGFnICR7cC5lY29ub21pY1N0YXRlfWA7XG5cbiAgICB0aGlzLmxveWFsQ29udHJvbHMuc3R5bGUuZGlzcGxheSA9IHAuc2VjZWRlZCA/ICdub25lJyA6ICdibG9jayc7XG4gICAgdGhpcy5yZWJlbENvbnRyb2xzLnN0eWxlLmRpc3BsYXkgPSBwLnNlY2VkZWQgPyAnYmxvY2snIDogJ25vbmUnO1xuXG4gICAgZm9yIChjb25zdCBidG4gb2YgdGhpcy50YXhCdXR0b25zKSB7XG4gICAgICBidG4uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgYnRuLmRhdGFzZXQudGF4ID09PSBwLnRheExldmVsKTtcbiAgICB9XG5cbiAgICBjb25zdCBsb2NrZWQgPSBCb29sZWFuKHN0YXRlLmFjdGl2ZUNyaXNpcyk7XG4gICAgdGhpcy5idG5SZWluZm9yY2UuZGlzYWJsZWQgPSBsb2NrZWQgfHwgcC5yZWluZm9yY2VkVGhpc1NlYXNvbiB8fCBzdGF0ZS50cmVhc3VyeSA8IDQ1O1xuICAgIHRoaXMuYnRuQnJpYmUuZGlzYWJsZWQgPSBsb2NrZWQgfHwgcC5icmliZWRUaGlzU2Vhc29uIHx8IHN0YXRlLnRyZWFzdXJ5IDwgNTU7XG4gICAgdGhpcy5idG5SZWNvbnF1ZXIuZGlzYWJsZWQgPSBsb2NrZWQgfHwgc3RhdGUudHJlYXN1cnkgPCA4NTtcbiAgICB0aGlzLmJ0blJlYmVsQnJpYmUuZGlzYWJsZWQgPSBsb2NrZWQgfHwgc3RhdGUudHJlYXN1cnkgPCA3MDtcbiAgICB0aGlzLmJ0blN1YnZlcnQuZGlzYWJsZWQgPSBsb2NrZWQgfHwgc3RhdGUudHJlYXN1cnkgPCA0MDtcbiAgICB0aGlzLmJ0bkRlYmFzZS5kaXNhYmxlZCA9IGxvY2tlZCB8fCBzdGF0ZS5kZWJhc2VkVGhpc1NlYXNvbiB8fCBzdGF0ZS5zaWx2ZXJDb250ZW50IDw9IDE1O1xuICAgIHRoaXMuYnRuTWVyY2VuYXJpZXMuZGlzYWJsZWQgPSBsb2NrZWQgfHwgc3RhdGUubWVyY2VuYXJpZXNUaGlzU2Vhc29uIHx8IHN0YXRlLnRyZWFzdXJ5IDwgMjU7XG4gICAgdGhpcy5idG5BZHZhbmNlLmRpc2FibGVkID0gbG9ja2VkO1xuXG4gICAgY29uc3QgcHJvaiA9IHRoaXMuc2ltLmdldFByb2plY3RlZE5ldEluY29tZSgpO1xuICAgIGNvbnN0IHNpZ24gPSBwcm9qLm5ldCA+PSAwID8gJysnIDogJyc7XG4gICAgdGhpcy5uZXRQcmV2aWV3LnRleHRDb250ZW50ID0gYCR7c2lnbn0ke3Byb2oubmV0fSBTb2wuYDtcbiAgICB0aGlzLm5ldFByZXZpZXcuY2xhc3NOYW1lID0gYG5ldC1wcmV2aWV3ICR7cHJvai5uZXQgPj0gMCA/ICdwb3MnIDogJ25lZyd9YDtcblxuICAgIC8vIENyaXNpcyBtb2RhbFxuICAgIGlmIChzdGF0ZS5hY3RpdmVDcmlzaXMgJiYgaXNQbGF5aW5nKSB7XG4gICAgICB0aGlzLmNyaXNpc092ZXJsYXkuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgICAgaWYgKHRoaXMubGFzdENyaXNpc0lkICE9PSBzdGF0ZS5hY3RpdmVDcmlzaXMuaWQpIHtcbiAgICAgICAgdGhpcy5sYXN0Q3Jpc2lzSWQgPSBzdGF0ZS5hY3RpdmVDcmlzaXMuaWQ7XG4gICAgICAgIHRoaXMuY3Jpc2lzS2lja2VyLnRleHRDb250ZW50ID0gYEltcGVyaWFsIERpc3BhdGNoIFx1MjAyMiAke3N0YXRlLnNlYXNvbk5hbWV9ICR7c3RhdGUueWVhcn0gQURgO1xuICAgICAgICB0aGlzLmNyaXNpc1RpdGxlLnRleHRDb250ZW50ID0gc3RhdGUuYWN0aXZlQ3Jpc2lzLnRpdGxlO1xuICAgICAgICB0aGlzLmNyaXNpc0JvZHkudGV4dENvbnRlbnQgPSBzdGF0ZS5hY3RpdmVDcmlzaXMuZGVzY3JpcHRpb247XG4gICAgICAgIHRoaXMuY3Jpc2lzQ2hvaWNlcy5pbm5lckhUTUwgPSAnJztcbiAgICAgICAgc3RhdGUuYWN0aXZlQ3Jpc2lzLmNob2ljZXMuZm9yRWFjaCgoY2hvaWNlLCBpZHgpID0+IHtcbiAgICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgICBidG4uY2xhc3NOYW1lID0gJ2Nob2ljZS1idG4nO1xuICAgICAgICAgIGJ0bi5pbm5lckhUTUwgPSBgPHNwYW4gY2xhc3M9XCJjaG9pY2UtbGFiZWxcIj4ke2Nob2ljZS5sYWJlbH08L3NwYW4+PHNwYW4gY2xhc3M9XCJjaG9pY2UtZnhcIj4ke2Nob2ljZS5lZmZlY3RTdW1tYXJ5fTwvc3Bhbj5gO1xuICAgICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHRoaXMuc2ltLmNob29zZUNyaXNpcyhpZHgpKTtcbiAgICAgICAgICB0aGlzLmNyaXNpc0Nob2ljZXMuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubGFzdENyaXNpc0lkID0gbnVsbDtcbiAgICAgIHRoaXMuY3Jpc2lzT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfVxuXG4gICAgLy8gRW5kIHNjcmVlblxuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIGNvbnN0IGhlbGQgPSBQUk9WSU5DRV9PUkRFUi5maWx0ZXIoKGlkKSA9PiAhc3RhdGUucHJvdmluY2VzW2lkXS5zZWNlZGVkKS5sZW5ndGg7XG4gICAgICB0aGlzLmVuZFNlYWwuc3JjID0gc3RhdGUudmljdG9yeVxuICAgICAgICA/ICdhc3NldHMvc3ByaXRlcy9pbXBlcmlhbF9lYWdsZS5wbmcnXG4gICAgICAgIDogJ2Fzc2V0cy9zcHJpdGVzL3JlYmVsX3N0YW5kYXJkLnBuZyc7XG4gICAgICB0aGlzLmVuZEtpY2tlci50ZXh0Q29udGVudCA9IHN0YXRlLnZpY3RvcnlcbiAgICAgICAgPyAnV2VzdGVybiBFbXBpcmUgUHJlc2VydmVkJ1xuICAgICAgICA6ICdDb2xsYXBzZSBvZiB0aGUgV2VzdCc7XG4gICAgICB0aGlzLmVuZFRpdGxlLnRleHRDb250ZW50ID0gc3RhdGUudmljdG9yeVxuICAgICAgICA/ICdSYXZlbm5hIEVuZHVyZXMnXG4gICAgICAgIDogJ1R3aWxpZ2h0IEZhbGxzIG9uIHRoZSBXZXN0JztcbiAgICAgIHRoaXMuZW5kRGVzYy50ZXh0Q29udGVudCA9IHN0YXRlLmVuZFJlYXNvbjtcbiAgICAgIHRoaXMuc3VtU2Vhc29ucy50ZXh0Q29udGVudCA9IGAke3N0YXRlLnNlYXNvbkluZGV4fSAvICR7c3RhdGUubWF4U2Vhc29uc31gO1xuICAgICAgdGhpcy5zdW1Qcm92aW5jZXMudGV4dENvbnRlbnQgPSBgJHtoZWxkfSAvIDZgO1xuICAgICAgdGhpcy5zdW1TaWx2ZXIudGV4dENvbnRlbnQgPSBgJHtzdGF0ZS5zaWx2ZXJDb250ZW50fSVgO1xuICAgICAgdGhpcy5zdW1TY29yZS50ZXh0Q29udGVudCA9IGAke3N0YXRlLnNjb3JlfWA7XG4gICAgfVxuICB9XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQSxhQUFPLFVBQVUsV0FBVztBQUFBO0FBQUE7OztBQ0E1QjtBQUFBO0FBQUE7QUFFQSxVQUFJLE1BQU0sT0FBTyxVQUFVO0FBQTNCLFVBQ0ksU0FBUztBQVNiLGVBQVMsU0FBUztBQUFBLE1BQUM7QUFTbkIsVUFBSSxPQUFPLFFBQVE7QUFDakIsZUFBTyxZQUFZLHVCQUFPLE9BQU8sSUFBSTtBQU1yQyxZQUFJLENBQUMsSUFBSSxPQUFPLEVBQUUsVUFBVyxVQUFTO0FBQUEsTUFDeEM7QUFXQSxlQUFTLEdBQUcsSUFBSSxTQUFTLE1BQU07QUFDN0IsYUFBSyxLQUFLO0FBQ1YsYUFBSyxVQUFVO0FBQ2YsYUFBSyxPQUFPLFFBQVE7QUFBQSxNQUN0QjtBQWFBLGVBQVMsWUFBWSxTQUFTLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDdEQsWUFBSSxPQUFPLE9BQU8sWUFBWTtBQUM1QixnQkFBTSxJQUFJLFVBQVUsaUNBQWlDO0FBQUEsUUFDdkQ7QUFFQSxZQUFJLFdBQVcsSUFBSSxHQUFHLElBQUksV0FBVyxTQUFTLElBQUksR0FDOUMsTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRyxTQUFRLFFBQVEsR0FBRyxJQUFJLFVBQVUsUUFBUTtBQUFBLGlCQUMzRCxDQUFDLFFBQVEsUUFBUSxHQUFHLEVBQUUsR0FBSSxTQUFRLFFBQVEsR0FBRyxFQUFFLEtBQUssUUFBUTtBQUFBLFlBQ2hFLFNBQVEsUUFBUSxHQUFHLElBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxHQUFHLFFBQVE7QUFFM0QsZUFBTztBQUFBLE1BQ1Q7QUFTQSxlQUFTLFdBQVcsU0FBUyxLQUFLO0FBQ2hDLFlBQUksRUFBRSxRQUFRLGlCQUFpQixFQUFHLFNBQVEsVUFBVSxJQUFJLE9BQU87QUFBQSxZQUMxRCxRQUFPLFFBQVEsUUFBUSxHQUFHO0FBQUEsTUFDakM7QUFTQSxlQUFTQSxnQkFBZTtBQUN0QixhQUFLLFVBQVUsSUFBSSxPQUFPO0FBQzFCLGFBQUssZUFBZTtBQUFBLE1BQ3RCO0FBU0EsTUFBQUEsY0FBYSxVQUFVLGFBQWEsU0FBUyxhQUFhO0FBQ3hELFlBQUksUUFBUSxDQUFDLEdBQ1QsUUFDQTtBQUVKLFlBQUksS0FBSyxpQkFBaUIsRUFBRyxRQUFPO0FBRXBDLGFBQUssUUFBUyxTQUFTLEtBQUssU0FBVTtBQUNwQyxjQUFJLElBQUksS0FBSyxRQUFRLElBQUksRUFBRyxPQUFNLEtBQUssU0FBUyxLQUFLLE1BQU0sQ0FBQyxJQUFJLElBQUk7QUFBQSxRQUN0RTtBQUVBLFlBQUksT0FBTyx1QkFBdUI7QUFDaEMsaUJBQU8sTUFBTSxPQUFPLE9BQU8sc0JBQXNCLE1BQU0sQ0FBQztBQUFBLFFBQzFEO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFTQSxNQUFBQSxjQUFhLFVBQVUsWUFBWSxTQUFTLFVBQVUsT0FBTztBQUMzRCxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVEsT0FDaEMsV0FBVyxLQUFLLFFBQVEsR0FBRztBQUUvQixZQUFJLENBQUMsU0FBVSxRQUFPLENBQUM7QUFDdkIsWUFBSSxTQUFTLEdBQUksUUFBTyxDQUFDLFNBQVMsRUFBRTtBQUVwQyxpQkFBUyxJQUFJLEdBQUcsSUFBSSxTQUFTLFFBQVEsS0FBSyxJQUFJLE1BQU0sQ0FBQyxHQUFHLElBQUksR0FBRyxLQUFLO0FBQ2xFLGFBQUcsQ0FBQyxJQUFJLFNBQVMsQ0FBQyxFQUFFO0FBQUEsUUFDdEI7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVNBLE1BQUFBLGNBQWEsVUFBVSxnQkFBZ0IsU0FBUyxjQUFjLE9BQU87QUFDbkUsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRLE9BQ2hDLFlBQVksS0FBSyxRQUFRLEdBQUc7QUFFaEMsWUFBSSxDQUFDLFVBQVcsUUFBTztBQUN2QixZQUFJLFVBQVUsR0FBSSxRQUFPO0FBQ3pCLGVBQU8sVUFBVTtBQUFBLE1BQ25CO0FBU0EsTUFBQUEsY0FBYSxVQUFVLE9BQU8sU0FBUyxLQUFLLE9BQU8sSUFBSSxJQUFJLElBQUksSUFBSSxJQUFJO0FBQ3JFLFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUTtBQUVwQyxZQUFJLENBQUMsS0FBSyxRQUFRLEdBQUcsRUFBRyxRQUFPO0FBRS9CLFlBQUksWUFBWSxLQUFLLFFBQVEsR0FBRyxHQUM1QixNQUFNLFVBQVUsUUFDaEIsTUFDQTtBQUVKLFlBQUksVUFBVSxJQUFJO0FBQ2hCLGNBQUksVUFBVSxLQUFNLE1BQUssZUFBZSxPQUFPLFVBQVUsSUFBSSxRQUFXLElBQUk7QUFFNUUsa0JBQVEsS0FBSztBQUFBLFlBQ1gsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsT0FBTyxHQUFHO0FBQUEsWUFDckQsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxFQUFFLEdBQUc7QUFBQSxZQUN6RCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksRUFBRSxHQUFHO0FBQUEsWUFDN0QsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLElBQUksRUFBRSxHQUFHO0FBQUEsWUFDakUsS0FBSztBQUFHLHFCQUFPLFVBQVUsR0FBRyxLQUFLLFVBQVUsU0FBUyxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxZQUNyRSxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxJQUFJLElBQUksRUFBRSxHQUFHO0FBQUEsVUFDM0U7QUFFQSxlQUFLLElBQUksR0FBRyxPQUFPLElBQUksTUFBTSxNQUFLLENBQUMsR0FBRyxJQUFJLEtBQUssS0FBSztBQUNsRCxpQkFBSyxJQUFJLENBQUMsSUFBSSxVQUFVLENBQUM7QUFBQSxVQUMzQjtBQUVBLG9CQUFVLEdBQUcsTUFBTSxVQUFVLFNBQVMsSUFBSTtBQUFBLFFBQzVDLE9BQU87QUFDTCxjQUFJLFNBQVMsVUFBVSxRQUNuQjtBQUVKLGVBQUssSUFBSSxHQUFHLElBQUksUUFBUSxLQUFLO0FBQzNCLGdCQUFJLFVBQVUsQ0FBQyxFQUFFLEtBQU0sTUFBSyxlQUFlLE9BQU8sVUFBVSxDQUFDLEVBQUUsSUFBSSxRQUFXLElBQUk7QUFFbEYsb0JBQVEsS0FBSztBQUFBLGNBQ1gsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsT0FBTztBQUFHO0FBQUEsY0FDcEQsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxFQUFFO0FBQUc7QUFBQSxjQUN4RCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLElBQUksRUFBRTtBQUFHO0FBQUEsY0FDNUQsS0FBSztBQUFHLDBCQUFVLENBQUMsRUFBRSxHQUFHLEtBQUssVUFBVSxDQUFDLEVBQUUsU0FBUyxJQUFJLElBQUksRUFBRTtBQUFHO0FBQUEsY0FDaEU7QUFDRSxvQkFBSSxDQUFDLEtBQU0sTUFBSyxJQUFJLEdBQUcsT0FBTyxJQUFJLE1BQU0sTUFBSyxDQUFDLEdBQUcsSUFBSSxLQUFLLEtBQUs7QUFDN0QsdUJBQUssSUFBSSxDQUFDLElBQUksVUFBVSxDQUFDO0FBQUEsZ0JBQzNCO0FBRUEsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsTUFBTSxVQUFVLENBQUMsRUFBRSxTQUFTLElBQUk7QUFBQSxZQUNwRDtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBRUEsZUFBTztBQUFBLE1BQ1Q7QUFXQSxNQUFBQSxjQUFhLFVBQVUsS0FBSyxTQUFTLEdBQUcsT0FBTyxJQUFJLFNBQVM7QUFDMUQsZUFBTyxZQUFZLE1BQU0sT0FBTyxJQUFJLFNBQVMsS0FBSztBQUFBLE1BQ3BEO0FBV0EsTUFBQUEsY0FBYSxVQUFVLE9BQU8sU0FBUyxLQUFLLE9BQU8sSUFBSSxTQUFTO0FBQzlELGVBQU8sWUFBWSxNQUFNLE9BQU8sSUFBSSxTQUFTLElBQUk7QUFBQSxNQUNuRDtBQVlBLE1BQUFBLGNBQWEsVUFBVSxpQkFBaUIsU0FBUyxlQUFlLE9BQU8sSUFBSSxTQUFTLE1BQU07QUFDeEYsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxLQUFLLFFBQVEsR0FBRyxFQUFHLFFBQU87QUFDL0IsWUFBSSxDQUFDLElBQUk7QUFDUCxxQkFBVyxNQUFNLEdBQUc7QUFDcEIsaUJBQU87QUFBQSxRQUNUO0FBRUEsWUFBSSxZQUFZLEtBQUssUUFBUSxHQUFHO0FBRWhDLFlBQUksVUFBVSxJQUFJO0FBQ2hCLGNBQ0UsVUFBVSxPQUFPLE9BQ2hCLENBQUMsUUFBUSxVQUFVLFVBQ25CLENBQUMsV0FBVyxVQUFVLFlBQVksVUFDbkM7QUFDQSx1QkFBVyxNQUFNLEdBQUc7QUFBQSxVQUN0QjtBQUFBLFFBQ0YsT0FBTztBQUNMLG1CQUFTLElBQUksR0FBRyxTQUFTLENBQUMsR0FBRyxTQUFTLFVBQVUsUUFBUSxJQUFJLFFBQVEsS0FBSztBQUN2RSxnQkFDRSxVQUFVLENBQUMsRUFBRSxPQUFPLE1BQ25CLFFBQVEsQ0FBQyxVQUFVLENBQUMsRUFBRSxRQUN0QixXQUFXLFVBQVUsQ0FBQyxFQUFFLFlBQVksU0FDckM7QUFDQSxxQkFBTyxLQUFLLFVBQVUsQ0FBQyxDQUFDO0FBQUEsWUFDMUI7QUFBQSxVQUNGO0FBS0EsY0FBSSxPQUFPLE9BQVEsTUFBSyxRQUFRLEdBQUcsSUFBSSxPQUFPLFdBQVcsSUFBSSxPQUFPLENBQUMsSUFBSTtBQUFBLGNBQ3BFLFlBQVcsTUFBTSxHQUFHO0FBQUEsUUFDM0I7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVNBLE1BQUFBLGNBQWEsVUFBVSxxQkFBcUIsU0FBUyxtQkFBbUIsT0FBTztBQUM3RSxZQUFJO0FBRUosWUFBSSxPQUFPO0FBQ1QsZ0JBQU0sU0FBUyxTQUFTLFFBQVE7QUFDaEMsY0FBSSxLQUFLLFFBQVEsR0FBRyxFQUFHLFlBQVcsTUFBTSxHQUFHO0FBQUEsUUFDN0MsT0FBTztBQUNMLGVBQUssVUFBVSxJQUFJLE9BQU87QUFDMUIsZUFBSyxlQUFlO0FBQUEsUUFDdEI7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQUtBLE1BQUFBLGNBQWEsVUFBVSxNQUFNQSxjQUFhLFVBQVU7QUFDcEQsTUFBQUEsY0FBYSxVQUFVLGNBQWNBLGNBQWEsVUFBVTtBQUs1RCxNQUFBQSxjQUFhLFdBQVc7QUFLeEIsTUFBQUEsY0FBYSxlQUFlQTtBQUs1QixVQUFJLGdCQUFnQixPQUFPLFFBQVE7QUFDakMsZUFBTyxVQUFVQTtBQUFBLE1BQ25CO0FBQUE7QUFBQTs7O0FDL1VBLE1BQUFDLGlCQUFtQjs7O0FDRVosTUFBTSxpQkFBK0I7QUFBQSxJQUMxQztBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUVPLE1BQU0sbUJBQXVEO0FBQUEsSUFDbEUsUUFBUTtBQUFBLE1BQ04sSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osV0FBVyxDQUFDLFVBQVUsYUFBYSxRQUFRO0FBQUEsTUFDM0MsU0FBUztBQUFBLE1BQ1QsWUFBWTtBQUFBLE1BQ1osZ0JBQWdCO0FBQUEsTUFDaEIsZUFBZTtBQUFBLE1BQ2YsWUFBWTtBQUFBLE1BQ1osU0FBUztBQUFBLFFBQ1AsQ0FBQyxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLFFBQ2IsQ0FBQyxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLFFBQ2IsQ0FBQyxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUMsT0FBTyxLQUFLO0FBQUEsTUFDZjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFdBQVcsQ0FBQyxhQUFhLFlBQVksUUFBUTtBQUFBLE1BQzdDLFNBQVM7QUFBQSxNQUNULFlBQVk7QUFBQSxNQUNaLGdCQUFnQjtBQUFBLE1BQ2hCLGVBQWU7QUFBQSxNQUNmLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxRQUNQLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLFFBQ2IsQ0FBQyxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLFFBQ2IsQ0FBQyxPQUFPLEtBQUs7QUFBQSxNQUNmO0FBQUEsSUFDRjtBQUFBLElBQ0EsVUFBVTtBQUFBLE1BQ1IsSUFBSTtBQUFBLE1BQ0osTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLE1BQ1YsSUFBSTtBQUFBLE1BQ0osSUFBSTtBQUFBLE1BQ0osV0FBVyxDQUFDLFVBQVUsUUFBUTtBQUFBLE1BQzlCLFNBQVM7QUFBQSxNQUNULFlBQVk7QUFBQSxNQUNaLGdCQUFnQjtBQUFBLE1BQ2hCLGVBQWU7QUFBQSxNQUNmLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxRQUNQLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLFFBQ2IsQ0FBQyxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLE1BQ2Y7QUFBQSxJQUNGO0FBQUEsSUFDQSxXQUFXO0FBQUEsTUFDVCxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixXQUFXLENBQUMsUUFBUTtBQUFBLE1BQ3BCLFNBQVM7QUFBQSxNQUNULFlBQVk7QUFBQSxNQUNaLGdCQUFnQjtBQUFBLE1BQ2hCLGVBQWU7QUFBQSxNQUNmLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxRQUNQLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLFFBQ2IsQ0FBQyxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUMsT0FBTyxLQUFLO0FBQUEsTUFDZjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLElBQUk7QUFBQSxNQUNKLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxNQUNWLElBQUk7QUFBQSxNQUNKLElBQUk7QUFBQSxNQUNKLFdBQVcsQ0FBQyxZQUFZLFFBQVE7QUFBQSxNQUNoQyxTQUFTO0FBQUEsTUFDVCxZQUFZO0FBQUEsTUFDWixnQkFBZ0I7QUFBQSxNQUNoQixlQUFlO0FBQUEsTUFDZixZQUFZO0FBQUEsTUFDWixTQUFTO0FBQUEsUUFDUCxDQUFDLE9BQU8sS0FBSztBQUFBLFFBQ2IsQ0FBQyxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLE1BQ2Y7QUFBQSxJQUNGO0FBQUEsSUFDQSxXQUFXO0FBQUEsTUFDVCxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsTUFDVixJQUFJO0FBQUEsTUFDSixJQUFJO0FBQUEsTUFDSixXQUFXLENBQUMsUUFBUTtBQUFBLE1BQ3BCLFNBQVM7QUFBQSxNQUNULFlBQVk7QUFBQSxNQUNaLGdCQUFnQjtBQUFBLE1BQ2hCLGVBQWU7QUFBQSxNQUNmLFlBQVk7QUFBQSxNQUNaLFNBQVM7QUFBQSxRQUNQLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLFFBQ2IsQ0FBQyxPQUFPLEtBQUs7QUFBQSxRQUNiLENBQUMsT0FBTyxLQUFLO0FBQUEsUUFDYixDQUFDLE9BQU8sS0FBSztBQUFBLE1BQ2Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDdElBLHNCQUFtQjtBQWlCWixNQUFNLFdBQU4sY0FBdUIsY0FBQUMsUUFBTyxNQUFNO0FBQUEsSUFDakM7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQSxZQUE4RixDQUFDO0FBQUEsSUFDL0YsVUFBVSxvQkFBSSxJQUFnQztBQUFBLElBQzlDLFVBQVUsRUFBRSxHQUFHLEdBQUcsR0FBRyxHQUFHLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxJQUN4QyxVQUFVO0FBQUE7QUFBQSxJQUdWO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFFUixjQUFjO0FBQ1osWUFBTSxFQUFFLEtBQUssV0FBVyxDQUFDO0FBQUEsSUFDM0I7QUFBQSxJQUVPLGNBQWMsS0FBK0I7QUFDbEQsV0FBSyxNQUFNO0FBQUEsSUFDYjtBQUFBLElBRU8sVUFBZ0I7QUFDckIsV0FBSyxLQUFLLE1BQU0sY0FBYyxtQ0FBbUM7QUFDakUsV0FBSyxLQUFLLE1BQU0sa0JBQWtCLG1DQUFtQztBQUNyRSxXQUFLLEtBQUssTUFBTSxrQkFBa0IsbUNBQW1DO0FBQ3JFLFdBQUssS0FBSyxNQUFNLG9CQUFvQixxQ0FBcUM7QUFDekUsV0FBSyxLQUFLLE1BQU0sZUFBZSxnQ0FBZ0M7QUFBQSxJQUNqRTtBQUFBLElBRU8sU0FBZTtBQUNwQixXQUFLLFVBQVU7QUFDZixXQUFLLFFBQVEsTUFBTTtBQUNuQixXQUFLLFlBQVksQ0FBQztBQUdsQixXQUFLLFdBQVcsS0FBSyxJQUFJLE1BQU0sR0FBRyxHQUFHLFlBQVksRUFBRSxVQUFVLEdBQUcsQ0FBQyxFQUFFLFNBQVMsQ0FBQztBQUc3RSxXQUFLLGVBQWUsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFDbEQsV0FBSyxXQUFXLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBRzlDLGlCQUFXLE1BQU0sZ0JBQWdCO0FBQy9CLGFBQUsscUJBQXFCLEVBQUU7QUFBQSxNQUM5QjtBQUdBLFdBQUssY0FBYyxLQUFLLElBQUksU0FBUyxFQUFFLFNBQVMsRUFBRTtBQUNsRCxlQUFTLElBQUksR0FBRyxJQUFJLElBQUksS0FBSztBQUMzQixjQUFNLE9BQU8sS0FBSyxJQUNmO0FBQUEsVUFDQyxjQUFBQSxRQUFPLEtBQUssUUFBUSxJQUFJLEtBQUssTUFBTSxRQUFRLEVBQUU7QUFBQSxVQUM3QyxjQUFBQSxRQUFPLEtBQUssUUFBUSxJQUFJLEtBQUssTUFBTSxTQUFTLEVBQUU7QUFBQSxVQUM5QyxjQUFBQSxRQUFPLEtBQUssYUFBYSxLQUFLLEdBQUc7QUFBQSxVQUNqQztBQUFBLFVBQ0EsY0FBQUEsUUFBTyxLQUFLLGFBQWEsTUFBTSxJQUFJO0FBQUEsUUFDckMsRUFDQyxTQUFTLEVBQUU7QUFDZCxhQUFLLFVBQVUsS0FBSztBQUFBLFVBQ2xCLFFBQVE7QUFBQSxVQUNSLElBQUksY0FBQUEsUUFBTyxLQUFLLGFBQWEsSUFBSSxDQUFDO0FBQUEsVUFDbEMsSUFBSSxjQUFBQSxRQUFPLEtBQUssYUFBYSxJQUFJLEVBQUU7QUFBQSxVQUNuQyxPQUFPLGNBQUFBLFFBQU8sS0FBSyxhQUFhLEdBQUcsS0FBSyxLQUFLLENBQUM7QUFBQSxRQUNoRCxDQUFDO0FBQUEsTUFDSDtBQUdBLFdBQUssc0JBQXNCLENBQUMsTUFBTSxLQUFLLGNBQWMsQ0FBQztBQUN0RCxXQUFLLGtCQUFrQixDQUFDLE1BQU0sS0FBSyxtQkFBbUIsQ0FBQztBQUN2RCxXQUFLLHFCQUFxQixDQUFDLGNBQWMsS0FBSyxRQUFRLEtBQUssTUFBTSxLQUFLLFNBQVM7QUFDL0UsV0FBSyxnQkFBZ0IsTUFBTSxLQUFLLFVBQVU7QUFFMUMsVUFBSSxLQUFLLEtBQUs7QUFDWixhQUFLLElBQUksR0FBRyxnQkFBZ0IsS0FBSyxtQkFBbUI7QUFDcEQsYUFBSyxJQUFJLEdBQUcsWUFBWSxLQUFLLGVBQWU7QUFDNUMsYUFBSyxJQUFJLEdBQUcsZUFBZSxLQUFLLGtCQUFrQjtBQUFBLE1BQ3BEO0FBQ0EsV0FBSyxNQUFNLEdBQUcsVUFBVSxLQUFLLGFBQWE7QUFFMUMsV0FBSyxPQUFPLEtBQUssWUFBWSxNQUFNO0FBQ2pDLGFBQUssTUFBTSxJQUFJLFVBQVUsS0FBSyxhQUFhO0FBQzNDLFlBQUksS0FBSyxLQUFLO0FBQ1osZUFBSyxJQUFJLElBQUksZ0JBQWdCLEtBQUssbUJBQW1CO0FBQ3JELGVBQUssSUFBSSxJQUFJLFlBQVksS0FBSyxlQUFlO0FBQzdDLGVBQUssSUFBSSxJQUFJLGVBQWUsS0FBSyxrQkFBa0I7QUFBQSxRQUNyRDtBQUFBLE1BQ0YsQ0FBQztBQUVELFdBQUssVUFBVTtBQUNmLFVBQUksS0FBSyxLQUFLO0FBQ1osYUFBSyxjQUFjLEtBQUssSUFBSSxLQUFLO0FBQUEsTUFDbkM7QUFBQSxJQUNGO0FBQUEsSUFFUSxxQkFBcUIsSUFBc0I7QUFDakQsWUFBTSxNQUFNLGlCQUFpQixFQUFFO0FBQy9CLFlBQU0sWUFBWSxLQUFLLElBQUksVUFBVSxHQUFHLENBQUMsRUFBRSxTQUFTLEVBQUU7QUFFdEQsWUFBTSxPQUFPLEtBQUssSUFBSSxPQUFPLEdBQUcsR0FBRyxJQUFJLFVBQVUsSUFBSTtBQUNyRCxXQUFLLGVBQWUsR0FBRyxVQUFVLElBQUk7QUFFckMsWUFBTSxRQUFRLEtBQUssSUFBSSxNQUFNLEdBQUcsR0FBRyxnQkFBZ0IsRUFBRSxlQUFlLElBQUksRUFBRTtBQUMxRSxZQUFNLGVBQWUsRUFBRSxlQUFlLEtBQUssQ0FBQztBQUM1QyxZQUFNLEdBQUcsZUFBZSxNQUFNO0FBQzVCLFlBQUksS0FBSyxPQUFPLEtBQUssSUFBSSxNQUFNLFdBQVcsYUFBYSxDQUFDLEtBQUssSUFBSSxNQUFNLGNBQWM7QUFDbkYsZUFBSyxJQUFJLGVBQWUsRUFBRTtBQUFBLFFBQzVCO0FBQUEsTUFDRixDQUFDO0FBRUQsWUFBTSxjQUFjLEtBQUssSUFDdEIsTUFBTSxJQUFJLEtBQUssa0JBQWtCLEVBQ2pDLGVBQWUsSUFBSSxFQUFFLEVBQ3JCLFdBQVcsS0FBSztBQUVuQixZQUFNLFdBQVcsS0FBSyxJQUFJLFVBQVUsR0FBRyxJQUFJLEtBQUssSUFBSSxTQUFVLElBQUk7QUFDbEUsZUFBUyxlQUFlLEtBQUssVUFBVSxHQUFHO0FBQzFDLGVBQVMsZUFBZSxFQUFFLGVBQWUsS0FBSyxDQUFDO0FBQy9DLGVBQVMsR0FBRyxlQUFlLE1BQU07QUFDL0IsWUFBSSxLQUFLLE9BQU8sS0FBSyxJQUFJLE1BQU0sV0FBVyxhQUFhLENBQUMsS0FBSyxJQUFJLE1BQU0sY0FBYztBQUNuRixlQUFLLElBQUksZUFBZSxFQUFFO0FBQUEsUUFDNUI7QUFBQSxNQUNGLENBQUM7QUFFRCxZQUFNLFdBQVcsS0FBSyxJQUNuQixLQUFLLElBQUksSUFBSSxJQUFJLEtBQUssWUFBWSxHQUFHO0FBQUEsUUFDcEMsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsT0FBTztBQUFBLE1BQ1QsQ0FBQyxFQUNBLFVBQVUsS0FBSyxHQUFHO0FBRXJCLFlBQU0sZUFBZSxLQUFLLElBQUksVUFBVSxHQUFHLElBQUksSUFBSSxHQUFHLFNBQVUsSUFBSTtBQUNwRSxZQUFNLGNBQWMsS0FBSyxJQUN0QixVQUFVLEtBQUssSUFBSSxJQUFJLEdBQUcsU0FBVSxDQUFDLEVBQ3JDLFVBQVUsR0FBRyxHQUFHO0FBRW5CLFlBQU0sVUFBVSxLQUFLLElBQUksT0FBTyxJQUFJLElBQUksS0FBSyxVQUFVLENBQUM7QUFDeEQsY0FBUSxlQUFlLEdBQUcsU0FBVSxDQUFDO0FBRXJDLGdCQUFVLElBQUk7QUFBQSxRQUNaO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLE1BQ0YsQ0FBQztBQUVELFdBQUssUUFBUSxJQUFJLElBQUk7QUFBQSxRQUNuQjtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUFBLElBRVEsWUFBa0I7QUFDeEIsWUFBTSxLQUFLLEtBQUssTUFBTTtBQUN0QixZQUFNLEtBQUssS0FBSyxNQUFNO0FBR3RCLFlBQU0sWUFBWSxNQUFNLE9BQU8sTUFBTTtBQUNyQyxZQUFNLFNBQVMsWUFBWSxLQUFLO0FBQ2hDLFlBQU0sV0FBVyxZQUFZLE1BQU07QUFFbkMsWUFBTSxTQUFTLEtBQUssSUFBSSxLQUFLLEtBQUssUUFBUTtBQUMxQyxZQUFNLFNBQVMsS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNO0FBSXhDLFlBQU0sU0FBUyxVQUFVLE9BQU87QUFDaEMsWUFBTSxTQUFTLFNBQVM7QUFDeEIsWUFBTSxRQUFRLEtBQUssSUFBSSxLQUFLLElBQUksUUFBUSxNQUFNLEdBQUcsS0FBSyxJQUFJLEtBQUssTUFBTSxLQUFLLElBQUksSUFBSSxJQUFJO0FBRXRGLFlBQU0sT0FBTyxPQUFPO0FBQ3BCLFlBQU0sT0FBTyxPQUFPO0FBR3BCLFlBQU0sZ0JBQWdCLFNBQVM7QUFDL0IsWUFBTSxnQkFBZ0IsU0FBUyxTQUFTO0FBQ3hDLFVBQUksT0FBTyxnQkFBZ0IsT0FBTztBQUNsQyxVQUFJLE9BQU8sZ0JBQWdCLE9BQU87QUFHbEMsYUFBTyxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksS0FBSyxNQUFNLElBQUksQ0FBQztBQUM1QyxhQUFPLEtBQUssSUFBSSxTQUFTLEtBQUssS0FBSyxJQUFJLEtBQUssTUFBTSxJQUFJLENBQUM7QUFFdkQsV0FBSyxVQUFVLEVBQUUsR0FBRyxNQUFNLEdBQUcsTUFBTSxHQUFHLE1BQU0sR0FBRyxLQUFLO0FBQ3BELFdBQUssU0FBUyxZQUFZLE1BQU0sSUFBSSxFQUFFLGVBQWUsTUFBTSxJQUFJO0FBRy9ELFlBQU0sYUFBYSxjQUFBQSxRQUFPLEtBQUssTUFBTSxLQUFLLElBQUksUUFBUSxNQUFNLElBQUksS0FBSyxNQUFNLElBQUk7QUFDL0UsaUJBQVcsTUFBTSxnQkFBZ0I7QUFDL0IsY0FBTSxNQUFNLGlCQUFpQixFQUFFO0FBQy9CLGNBQU0sTUFBTSxLQUFLLFFBQVEsSUFBSSxFQUFFO0FBQy9CLFlBQUksQ0FBQyxJQUFLO0FBQ1YsWUFBSSxVQUFVLFlBQVksT0FBTyxJQUFJLEtBQUssTUFBTSxPQUFPLElBQUksS0FBSyxJQUFJO0FBQ3BFLFlBQUksVUFBVSxTQUFTLFVBQVU7QUFBQSxNQUNuQztBQUdBLFdBQUssWUFBWSxNQUFNO0FBQ3ZCLFdBQUssWUFBWSxVQUFVLFNBQVUsSUFBSTtBQUN6QyxXQUFLLFlBQVksU0FBUyxHQUFHLEdBQUcsSUFBSSxNQUFNO0FBQzFDLFdBQUssWUFBWSxVQUFVLEdBQUcsVUFBVSxJQUFJO0FBQzVDLFdBQUssWUFBWSxXQUFXLEdBQUcsUUFBUSxLQUFLLEdBQUcsS0FBSyxTQUFTLENBQUM7QUFFOUQsVUFBSSxLQUFLLEtBQUs7QUFDWixhQUFLLDBCQUEwQixLQUFLLElBQUksS0FBSztBQUFBLE1BQy9DO0FBQUEsSUFDRjtBQUFBLElBRU8sY0FBYyxPQUE0QjtBQUMvQyxXQUFLLDBCQUEwQixLQUFLO0FBRXBDLGlCQUFXLE1BQU0sZ0JBQWdCO0FBQy9CLGNBQU0sSUFBSSxNQUFNLFVBQVUsRUFBRTtBQUM1QixjQUFNLE1BQU0sS0FBSyxRQUFRLElBQUksRUFBRTtBQUMvQixZQUFJLENBQUMsSUFBSztBQUVWLGNBQU0sYUFBYSxNQUFNLHFCQUFxQixNQUFNLE1BQU0sV0FBVztBQUNyRSxZQUFJLEtBQUssV0FBVyxjQUFjLEVBQUUsT0FBTztBQUMzQyxZQUFJLEVBQUUsU0FBUztBQUNiLGNBQUksS0FBSyxlQUFlLEdBQUcsVUFBVSxJQUFJO0FBQ3pDLGNBQUksS0FBSyxhQUFhLFVBQVUsYUFBYSxNQUFNLElBQUk7QUFBQSxRQUN6RCxPQUFPO0FBQ0wsY0FBSSxLQUFLLGVBQWUsR0FBRyxVQUFVLElBQUk7QUFDekMsY0FBSSxLQUFLLGFBQWEsVUFBVSxJQUFJO0FBQUEsUUFDdEM7QUFFQSxjQUFNLFlBQVksRUFBRSxVQUFVLG1CQUFtQjtBQUNqRCxZQUFJLElBQUksTUFBTSxRQUFRLFFBQVEsV0FBVztBQUN2QyxjQUFJLE1BQU0sV0FBVyxTQUFTLEVBQUUsZUFBZSxJQUFJLEVBQUU7QUFBQSxRQUN2RDtBQUVBLFlBQUksWUFBWSxXQUFXLENBQUMsRUFBRSxXQUFXLEVBQUUsVUFBVSxFQUFFO0FBQ3ZELFlBQUksU0FBUztBQUFBLFVBQ1gsYUFBYSxNQUFNO0FBQUEsVUFDbkIsRUFBRSxVQUFVLFdBQVcsYUFBYSxXQUFXO0FBQUEsVUFDL0M7QUFBQSxRQUNGO0FBR0EsY0FBTSxNQUFNLGNBQUFBLFFBQU8sS0FBSyxNQUFNLEVBQUUsVUFBVSxLQUFLLEdBQUcsQ0FBQztBQUNuRCxZQUFJLFlBQVksUUFBUSxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sS0FBSyxHQUFHLENBQUM7QUFDeEQsY0FBTSxXQUFXLEVBQUUsVUFDZixXQUNBLEVBQUUsV0FBVyxLQUNiLFVBQ0EsRUFBRSxXQUFXLEtBQ2IsV0FDQTtBQUNKLFlBQUksWUFBWSxhQUFhLFVBQVUsQ0FBQztBQUd4QyxjQUFNLFlBQ0osRUFBRSxrQkFBa0IsWUFDaEIsV0FDQSxFQUFFLGtCQUFrQixhQUNwQixXQUNBO0FBQ04sWUFBSSxRQUFRLGFBQWEsV0FBVyxDQUFDO0FBQUEsTUFDdkM7QUFBQSxJQUNGO0FBQUEsSUFFUSwwQkFBMEIsT0FBNEI7QUFDNUQsV0FBSyxhQUFhLE1BQU07QUFDeEIsV0FBSyxTQUFTLE1BQU07QUFFcEIsWUFBTSxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUUsSUFBSSxLQUFLO0FBRzVCLGlCQUFXLE1BQU0sZ0JBQWdCO0FBQy9CLGNBQU0sTUFBTSxpQkFBaUIsRUFBRTtBQUMvQixjQUFNLElBQUksTUFBTSxVQUFVLEVBQUU7QUFDNUIsY0FBTSxhQUFhLE1BQU0scUJBQXFCLE1BQU0sTUFBTSxXQUFXO0FBRXJFLGNBQU0sWUFBWSxFQUFFLFVBQVUsV0FBVyxhQUFhLFVBQVc7QUFDakUsY0FBTSxZQUFZLEVBQUUsVUFBVSxPQUFPLGFBQWEsT0FBTztBQUN6RCxjQUFNLFlBQVksRUFBRSxVQUFVLFdBQVcsYUFBYSxXQUFXO0FBQ2pFLGNBQU0sWUFBWSxFQUFFLFVBQVUsT0FBTyxhQUFhLE9BQU87QUFFekQsYUFBSyxhQUFhLFVBQVUsV0FBVyxTQUFTO0FBQ2hELGFBQUssYUFBYSxVQUFVLGFBQWEsTUFBTSxLQUFLLFdBQVcsU0FBUztBQUN4RSxhQUFLLGFBQWEsVUFBVTtBQUM1QixZQUFJLFFBQVEsUUFBUSxDQUFDLENBQUMsSUFBSSxFQUFFLEdBQUcsUUFBUTtBQUNyQyxnQkFBTSxLQUFLLElBQUksS0FBSztBQUNwQixnQkFBTSxLQUFLLElBQUksS0FBSztBQUNwQixjQUFJLFFBQVEsRUFBRyxNQUFLLGFBQWEsT0FBTyxJQUFJLEVBQUU7QUFBQSxjQUN6QyxNQUFLLGFBQWEsT0FBTyxJQUFJLEVBQUU7QUFBQSxRQUN0QyxDQUFDO0FBQ0QsYUFBSyxhQUFhLFVBQVU7QUFDNUIsYUFBSyxhQUFhLFNBQVM7QUFDM0IsYUFBSyxhQUFhLFdBQVc7QUFBQSxNQUMvQjtBQUdBLFlBQU0sUUFBUSxvQkFBSSxJQUFZO0FBQzlCLGlCQUFXLE1BQU0sZ0JBQWdCO0FBQy9CLGNBQU0sTUFBTSxpQkFBaUIsRUFBRTtBQUMvQixjQUFNLEtBQUssTUFBTSxVQUFVLEVBQUU7QUFDN0IsbUJBQVcsT0FBTyxJQUFJLFdBQVc7QUFDL0IsZ0JBQU0sTUFBTSxDQUFDLElBQUksR0FBRyxFQUFFLEtBQUssRUFBRSxLQUFLLEdBQUc7QUFDckMsY0FBSSxNQUFNLElBQUksR0FBRyxFQUFHO0FBQ3BCLGdCQUFNLElBQUksR0FBRztBQUViLGdCQUFNLE9BQU8saUJBQWlCLEdBQUc7QUFDakMsZ0JBQU0sS0FBSyxNQUFNLFVBQVUsR0FBRztBQUM5QixnQkFBTSxVQUFVLEdBQUcsV0FBVyxHQUFHO0FBRWpDLGVBQUssU0FBUztBQUFBLFlBQ1osVUFBVSxNQUFNO0FBQUEsWUFDaEIsVUFBVSxXQUFXO0FBQUEsWUFDckIsVUFBVSxNQUFNO0FBQUEsVUFDbEI7QUFDQSxlQUFLLFNBQVMsVUFBVTtBQUN4QixlQUFLLFNBQVMsT0FBTyxJQUFJLElBQUksS0FBSyxHQUFHLElBQUksSUFBSSxLQUFLLENBQUM7QUFDbkQsZUFBSyxTQUFTLE9BQU8sSUFBSSxLQUFLLEtBQUssR0FBRyxJQUFJLEtBQUssS0FBSyxDQUFDO0FBQ3JELGVBQUssU0FBUyxXQUFXO0FBQUEsUUFDM0I7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBRVEsbUJBQW1CLE9BQTRCO0FBQ3JELFlBQU0sTUFBTSxLQUFLLFFBQVEsSUFBSSxNQUFNLFVBQVU7QUFDN0MsVUFBSSxDQUFDLElBQUs7QUFDVixZQUFNLFFBQVEsS0FBSyxJQUNoQixLQUFLLElBQUksVUFBVSxHQUFHLElBQUksVUFBVSxJQUFJLElBQUksTUFBTSxNQUFNO0FBQUEsUUFDdkQsWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsV0FBVztBQUFBLFFBQ1gsT0FBTyxNQUFNO0FBQUEsUUFDYixRQUFRO0FBQUEsUUFDUixpQkFBaUI7QUFBQSxNQUNuQixDQUFDLEVBQ0EsVUFBVSxHQUFHLEVBQ2IsU0FBUyxFQUFFO0FBRWQsV0FBSyxPQUFPLElBQUk7QUFBQSxRQUNkLFNBQVM7QUFBQSxRQUNULEdBQUcsTUFBTSxJQUFJO0FBQUEsUUFDYixPQUFPO0FBQUEsUUFDUCxVQUFVO0FBQUEsUUFDVixNQUFNO0FBQUEsUUFDTixZQUFZLE1BQU0sTUFBTSxRQUFRO0FBQUEsTUFDbEMsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVPLE9BQU8sT0FBZSxPQUFxQjtBQUNoRCxZQUFNLEtBQUssS0FBSyxJQUFJLFFBQVEsS0FBTSxHQUFHO0FBQ3JDLFdBQUssV0FBVztBQUdoQixZQUFNLFFBQVEsSUFBSSxLQUFLLElBQUksS0FBSyxVQUFVLEdBQUcsSUFBSTtBQUNqRCxZQUFNLGtCQUFrQixLQUFLO0FBQzdCLFlBQU0sY0FBYyxtQkFBbUIsT0FBTyxLQUFLLElBQUksS0FBSyxVQUFVLENBQUcsSUFBSTtBQUM3RSxpQkFBVyxPQUFPLEtBQUssUUFBUSxPQUFPLEdBQUc7QUFDdkMsWUFBSSxJQUFJLEtBQUssU0FBUztBQUNwQixjQUFJLEtBQUssU0FBUyxLQUFLO0FBQUEsUUFDekI7QUFDQSxZQUFJLElBQUksWUFBWSxTQUFTO0FBQzNCLGNBQUksWUFBWSxTQUFTLFdBQVc7QUFBQSxRQUN0QztBQUFBLE1BQ0Y7QUFHQSxZQUFNLEtBQUssS0FBSyxNQUFNO0FBQ3RCLFlBQU0sS0FBSyxLQUFLLE1BQU07QUFDdEIsaUJBQVcsS0FBSyxLQUFLLFdBQVc7QUFDOUIsVUFBRSxPQUFPLE1BQU0sRUFBRSxLQUFLLEtBQUssSUFBSSxLQUFLLFVBQVUsRUFBRSxLQUFLLElBQUksS0FBSztBQUM5RCxVQUFFLE9BQU8sS0FBSyxFQUFFLEtBQUs7QUFDckIsWUFBSSxFQUFFLE9BQU8sSUFBSSxLQUFLO0FBQ3BCLFlBQUUsT0FBTyxJQUFJLEtBQUs7QUFDbEIsWUFBRSxPQUFPLElBQUksY0FBQUEsUUFBTyxLQUFLLFFBQVEsSUFBSSxLQUFLLElBQUksSUFBSSxLQUFLLEVBQUUsQ0FBQztBQUFBLFFBQzVEO0FBQ0EsWUFBSSxFQUFFLE9BQU8sSUFBSSxJQUFLLEdBQUUsT0FBTyxJQUFJLEtBQUs7QUFDeEMsWUFBSSxFQUFFLE9BQU8sSUFBSSxLQUFLLEdBQUksR0FBRSxPQUFPLElBQUk7QUFBQSxNQUN6QztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUM1VkEsTUFBTSwwQkFBMEI7QUFHaEMsTUFBTSxtQkFBbUIsb0JBQUksUUFBMkI7QUFFeEQsV0FBUyxnQkFBOEM7QUFDckQsV0FBUSxXQUErQztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxnQkFDUCxTQUNBLElBQ1k7QUFDWixRQUFJLGlCQUFpQixJQUFJLE9BQU8sR0FBRztBQUNqQyxhQUFPLFFBQVEsT0FBTyxJQUFJLE1BQU0sd0JBQXdCLENBQUM7QUFBQSxJQUMzRDtBQUNBLFdBQU8sSUFBSSxRQUFXLENBQUMsU0FBUyxXQUFXO0FBQ3pDLFVBQUksVUFBVTtBQUNkLFlBQU0sUUFBUSxXQUFXLE1BQU07QUFDN0IsWUFBSSxRQUFTO0FBQ2Isa0JBQVU7QUFDVix5QkFBaUIsSUFBSSxPQUFPO0FBQzVCLGdCQUFRO0FBQUEsVUFDTjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLE1BQzVDLEdBQUcsdUJBQXVCO0FBRTFCLGNBQVEsUUFBUSxFQUNiLEtBQUssRUFBRSxFQUNQO0FBQUEsUUFDQyxDQUFDLFVBQVU7QUFDVCx1QkFBYSxLQUFLO0FBQ2xCLGNBQUksQ0FBQyxTQUFTO0FBQ1osc0JBQVU7QUFDVixvQkFBUSxLQUFLO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFBQSxRQUNBLENBQUMsUUFBUTtBQUNQLHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG1CQUFPLEdBQUc7QUFBQSxVQUNaO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNKLENBQUM7QUFBQSxFQUNIO0FBRUEsV0FBUyxpQkFBb0IsS0FBYSxjQUFvQjtBQUM1RCxRQUFJO0FBQ0YsWUFBTSxNQUFNLFdBQVcsY0FBYyxRQUFRLEdBQUc7QUFDaEQsVUFBSSxRQUFRLFFBQVEsUUFBUSxPQUFXLFFBQU87QUFDOUMsYUFBTyxLQUFLLE1BQU0sR0FBRztBQUFBLElBQ3ZCLFFBQVE7QUFDTixhQUFPO0FBQUEsSUFDVDtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGtCQUFrQixLQUFhLE9BQXNCO0FBQzVELFFBQUk7QUFDRixVQUFJLFVBQVUsUUFBVztBQUN2QixtQkFBVyxjQUFjLFdBQVcsR0FBRztBQUN2QztBQUFBLE1BQ0Y7QUFDQSxZQUFNLGFBQWEsS0FBSyxVQUFVLEtBQUs7QUFDdkMsVUFBSSxlQUFlLFFBQVc7QUFDNUIsbUJBQVcsY0FBYyxRQUFRLEtBQUssVUFBVTtBQUFBLE1BQ2xEO0FBQUEsSUFDRixRQUFRO0FBQUEsSUFFUjtBQUFBLEVBQ0Y7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLGNBQTZCO0FBQzNFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGNBQU0sUUFBUSxNQUFNO0FBQUEsVUFBZ0I7QUFBQSxVQUFTLE1BQzNDLFFBQVEsSUFBTyxLQUFLLFlBQVk7QUFBQSxRQUNsQztBQUNBLGVBQU8sVUFBVSxRQUFRLFVBQVUsU0FBWSxlQUFlO0FBQUEsTUFDaEUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0EsV0FBTyxpQkFBaUIsS0FBSyxZQUFZO0FBQUEsRUFDM0M7QUFNQSxpQkFBc0IsVUFBYSxLQUFhLE9BQXNCO0FBQ3BFLFVBQU0sVUFBVSxjQUFjLEdBQUc7QUFDakMsUUFBSSxTQUFTLEtBQUs7QUFDaEIsVUFBSTtBQUNGLGVBQU8sTUFBTSxnQkFBZ0IsU0FBUyxNQUFNLFFBQVEsSUFBSSxLQUFLLEtBQUssQ0FBQztBQUFBLE1BQ3JFLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUNBLHNCQUFrQixLQUFLLEtBQUs7QUFDNUIsV0FBTztBQUFBLEVBQ1Q7OztBQ3hGQSxXQUFTLFFBQVEsR0FBbUI7QUFDbEMsV0FBTyxPQUFPLFNBQVMsQ0FBQyxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLENBQUMsQ0FBQyxJQUFJO0FBQUEsRUFDNUQ7QUFFQSxpQkFBZSxjQUFjLEtBQXNDO0FBQ2pFLFVBQU0sTUFBTSxNQUFNLFVBQTBCLEtBQUssSUFBSTtBQUNyRCxXQUFPLE9BQU8sUUFBUSxZQUFZLE1BQU07QUFBQSxFQUMxQztBQUVBLFdBQVMsZUFBZSxLQUFhLE9BQXNCO0FBQ3pELFNBQUssVUFBVSxLQUFLLEtBQUs7QUFBQSxFQUMzQjtBQUdPLFdBQVMsWUFBWSxVQUF3QixDQUFDLEdBQWlCO0FBQ3BFLFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksWUFBWSxRQUFRLFFBQVEsYUFBYSxHQUFHO0FBQ2hELFFBQUksUUFBUSxRQUFRLFFBQVEsU0FBUyxLQUFLO0FBQzFDLFVBQU0saUJBQWlCLFFBQVE7QUFDL0IsVUFBTSxxQkFBcUIsS0FBSyxJQUFJLEdBQUcsUUFBUSxzQkFBc0IsRUFBRTtBQUN2RSxVQUFNLE1BQU0sUUFBUSxRQUFRLE1BQU0sWUFBWSxJQUFJO0FBRWxELFFBQUksTUFBMkI7QUFDL0IsUUFBSSxhQUE4QjtBQUNsQyxRQUFJLFVBQTJCO0FBQy9CLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxXQUFXO0FBQ2YsUUFBSSxvQkFBb0I7QUFFeEIsVUFBTSxXQUFXLG9CQUFJLElBQXlCO0FBQzlDLFVBQU0sVUFBVSxvQkFBSSxJQUF5QjtBQUM3QyxVQUFNLGVBQWUsb0JBQUksSUFBMkI7QUFDcEQsVUFBTSxpQkFBaUIsb0JBQUksSUFBWTtBQUN2QyxVQUFNLGlCQUFpQixvQkFBSSxJQUF5QztBQUNwRSxVQUFNLFlBQVksb0JBQUksSUFBb0I7QUFFMUMsUUFBSSxhQUlPO0FBQ1gsUUFBSSxhQUF5RDtBQUM3RCxRQUFJLGdCQUErQjtBQUNuQyxRQUFJLGdCQUFnQjtBQUVwQixRQUFJLGdCQUFnQjtBQUNsQixXQUFLLGNBQWMsY0FBYyxFQUFFLEtBQUssQ0FBQyxVQUFVO0FBQ2pELFlBQUksQ0FBQyxZQUFZLENBQUMscUJBQXFCLFVBQVUsTUFBTTtBQUNyRCxrQkFBUTtBQUNSLG9CQUFVO0FBQUEsUUFDWjtBQUFBLE1BQ0YsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFlBQWtCO0FBQ3pCLFVBQUksV0FBWSxZQUFXLEtBQUssUUFBUSxRQUFRLElBQUk7QUFDcEQsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQ2xDLFVBQUksUUFBUyxTQUFRLEtBQUssUUFBUTtBQUFBLElBQ3BDO0FBRUEsYUFBUyxnQkFBcUM7QUFDNUMsVUFBSSxTQUFVLFFBQU87QUFDckIsVUFBSSxJQUFLLFFBQU87QUFDaEIsWUFBTSxPQUNKLFFBQVEsa0JBQ1AsTUFBTTtBQUNMLGNBQU0sV0FDSixXQUFXLGdCQUNWLFdBQ0U7QUFDTCxZQUFJLENBQUMsU0FBVSxPQUFNLElBQUksTUFBTSwwQkFBMEI7QUFDekQsZUFBTyxJQUFJLFNBQVM7QUFBQSxNQUN0QjtBQUNGLFVBQUk7QUFDRixjQUFNLEtBQUs7QUFDWCxxQkFBYSxJQUFJLFdBQVc7QUFDNUIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGtCQUFVLElBQUksV0FBVztBQUN6QixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsZ0JBQVEsUUFBUSxVQUFVO0FBQzFCLG1CQUFXLFFBQVEsSUFBSSxXQUFXO0FBQ2xDLGtCQUFVO0FBQ1YsZUFBTztBQUFBLE1BQ1QsUUFBUTtBQUNOLGNBQU07QUFDTixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFFQSxtQkFBZSxXQUFXLEtBQWdEO0FBQ3hFLFVBQUk7QUFFRixjQUFNLE1BQU0sTUFBTSxNQUFNLE9BQU8sR0FBRyxDQUFDO0FBQ25DLFlBQUksQ0FBQyxJQUFJLEdBQUksUUFBTztBQUNwQixlQUFPLE1BQU0sSUFBSSxZQUFZO0FBQUEsTUFDL0IsUUFBUTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLGNBQWMsVUFBK0M7QUFDMUUsVUFBSSxTQUFVLFFBQU87QUFDckIsWUFBTSxTQUFTLFFBQVEsSUFBSSxRQUFRO0FBQ25DLFVBQUksT0FBUSxRQUFPO0FBQ25CLFlBQU0sV0FBVyxlQUFlLElBQUksUUFBUTtBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUVyQixZQUFNLFFBQVEsWUFBWTtBQUN4QixZQUFJO0FBQ0YsZ0JBQU0sY0FBYyxhQUFhLElBQUksUUFBUTtBQUM3QyxjQUFJLGFBQWE7QUFDZixrQkFBTTtBQUNOLGdCQUFJLFNBQVUsUUFBTztBQUNyQixrQkFBTSxZQUFZLFFBQVEsSUFBSSxRQUFRO0FBQ3RDLGdCQUFJLFVBQVcsUUFBTztBQUFBLFVBQ3hCO0FBQ0EsZ0JBQU0sV0FBVyxjQUFjO0FBQy9CLGNBQUksQ0FBQyxTQUFVLFFBQU87QUFDdEIsY0FBSSxRQUFRLFNBQVMsSUFBSSxRQUFRO0FBQ2pDLGNBQUksQ0FBQyxPQUFPO0FBQ1YsZ0JBQUksZUFBZSxJQUFJLFFBQVEsRUFBRyxRQUFPO0FBQ3pDLGtCQUFNLFVBQVUsTUFBTSxXQUFXLFFBQVE7QUFDekMsZ0JBQUksQ0FBQyxXQUFXLFNBQVUsUUFBTztBQUNqQyxvQkFBUTtBQUFBLFVBQ1Y7QUFFQSxnQkFBTSxNQUFNLE1BQU0sU0FBUyxnQkFBZ0IsTUFBTSxNQUFNLENBQUMsQ0FBQztBQUN6RCxjQUFJLFNBQVUsUUFBTztBQUNyQixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsa0JBQVEsSUFBSSxVQUFVLEdBQUc7QUFDekIsaUJBQU87QUFBQSxRQUNULFFBQVE7QUFDTixtQkFBUyxPQUFPLFFBQVE7QUFDeEIsaUJBQU87QUFBQSxRQUNULFVBQUU7QUFDQSx5QkFBZSxPQUFPLFFBQVE7QUFBQSxRQUNoQztBQUFBLE1BQ0YsR0FBRztBQUNILHFCQUFlLElBQUksVUFBVSxJQUFJO0FBQ2pDLGFBQU87QUFBQSxJQUNUO0FBRUEsYUFBUyxRQUFRLFNBQVMsR0FBUztBQUNqQztBQUNBLG1CQUFhO0FBQ2Isc0JBQWdCO0FBQ2hCLFVBQUksQ0FBQyxXQUFZO0FBQ2pCLFlBQU0sU0FBUztBQUNmLG1CQUFhO0FBQ2IsVUFBSTtBQUNGLFlBQUksU0FBUyxLQUFLLE9BQU8sT0FBTyxLQUFLLEtBQUsseUJBQXlCO0FBQ2pFLGdCQUFNLElBQUksSUFBSTtBQUNkLGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsQ0FBQztBQUMxQyxpQkFBTyxLQUFLLEtBQUssaUJBQWlCLE9BQU8sS0FBSyxLQUFLLE9BQU8sQ0FBQztBQUMzRCxpQkFBTyxLQUFLLEtBQUssd0JBQXdCLEdBQUcsSUFBSSxTQUFTLEdBQUk7QUFDN0QsaUJBQU8sT0FBTyxLQUFLLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDdEMsT0FBTztBQUNMLGlCQUFPLE9BQU8sS0FBSztBQUFBLFFBQ3JCO0FBQUEsTUFDRixRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFFQSxhQUFTLFlBQVksS0FBYSxNQUFzQixLQUFtQjtBQUN6RSxzQkFBZ0I7QUFDaEIsV0FBSyxjQUFjLEdBQUcsRUFBRSxLQUFLLENBQUMsV0FBVztBQUN2QyxZQUFJLFFBQVEsaUJBQWlCLGtCQUFrQixLQUFLO0FBQ2xELDBCQUFnQjtBQUFBLFFBQ2xCO0FBQ0EsWUFBSSxZQUFZLFFBQVEsaUJBQWlCLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxTQUFTO0FBQ3BFO0FBQUEsUUFDRjtBQUNBLFlBQUksSUFBSSxVQUFVLGFBQWE7QUFDN0IsdUJBQWEsRUFBQyxLQUFLLEtBQUk7QUFDdkI7QUFBQSxRQUNGO0FBQ0EsY0FBTSxTQUFTLElBQUksbUJBQW1CO0FBQ3RDLGNBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsY0FBTSxZQUFZLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsZUFBTyxTQUFTO0FBQ2hCLGVBQU8sT0FBTyxLQUFLLFFBQVE7QUFDM0IsZUFBTyxRQUFRLElBQUk7QUFDbkIsYUFBSyxRQUFRLE9BQU87QUFDcEIsY0FBTSxTQUFTLEtBQUssSUFBSSxHQUFHLEtBQUssVUFBVSxDQUFDO0FBQzNDLFlBQUksU0FBUyxLQUFLLEtBQUssS0FBSyx5QkFBeUI7QUFDbkQsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsZUFBSyxLQUFLLGlCQUFpQixHQUFHLENBQUM7QUFDL0IsZUFBSyxLQUFLLHdCQUF3QixXQUFXLElBQUksU0FBUyxHQUFJO0FBQUEsUUFDaEUsT0FBTztBQUNMLGVBQUssS0FBSyxRQUFRO0FBQUEsUUFDcEI7QUFDQSxlQUFPLFVBQVUsTUFBTTtBQUNyQixjQUFJLFlBQVksV0FBVyxRQUFRO0FBQ2pDLHlCQUFhO0FBQUEsVUFDZjtBQUFBLFFBQ0Y7QUFDQSxlQUFPLE1BQU07QUFDYixxQkFBYSxFQUFDLEtBQUssUUFBUSxLQUFJO0FBQUEsTUFDakMsQ0FBQztBQUFBLElBQ0g7QUFFQSxhQUFTLFFBQVEsVUFBa0IsT0FBdUIsQ0FBQyxHQUFTO0FBQ2xFLFVBQUksU0FBVTtBQUNkLFVBQUksWUFBWSxRQUFRLFlBQVksa0JBQWtCLFNBQVU7QUFDaEUsY0FBUSxLQUFLLFVBQVUsQ0FBQztBQUN4QixZQUFNLE1BQU0sRUFBRTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxhQUFhO0FBQy9DLHFCQUFhLEVBQUMsS0FBSyxVQUFVLEtBQUk7QUFDakM7QUFBQSxNQUNGO0FBQ0Esa0JBQVksVUFBVSxNQUFNLEdBQUc7QUFBQSxJQUNqQztBQUVBLG1CQUFlLFNBQXdCO0FBQ3JDLFVBQUksU0FBVTtBQUNkLFlBQU0sV0FBVyxjQUFjO0FBQy9CLFVBQUksQ0FBQyxTQUFVO0FBQ2YsVUFBSSxTQUFTLFVBQVUsYUFBYTtBQUNsQyxZQUFJO0FBQ0YsZ0JBQU0sU0FBUyxPQUFPO0FBQUEsUUFDeEIsUUFBUTtBQUNOO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLFNBQVMsVUFBVSxXQUFXO0FBQ2hDLGNBQU0sTUFBTTtBQUNaLFlBQUksY0FBYyxDQUFDLFVBQVU7QUFDM0IsZ0JBQU0sRUFBQyxLQUFLLEtBQUksSUFBSTtBQUNwQix1QkFBYTtBQUNiLHNCQUFZLEtBQUssTUFBTSxhQUFhO0FBQUEsUUFDdEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLFVBQU0sUUFBUSxJQUFJLGdCQUFnQjtBQUNsQyxVQUFNLE1BQU8sV0FBaUM7QUFDOUMsUUFBSSxLQUFLLGtCQUFrQjtBQUN6QixZQUFNLFlBQVksTUFBTTtBQUN0QixhQUFLLE9BQU87QUFBQSxNQUNkO0FBQ0EsVUFBSSxpQkFBaUIsZUFBZSxXQUFXLEVBQUMsUUFBUSxNQUFNLE9BQU0sQ0FBQztBQUNyRSxVQUFJLGlCQUFpQixXQUFXLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQUEsSUFDbkU7QUFFQSxXQUFPO0FBQUEsTUFDTCxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQTtBQUFBLE1BQ0EsTUFBTSxLQUFLLFFBQVE7QUFDakIsWUFBSSxTQUFVLFFBQU8sRUFBQyxRQUFRLENBQUMsR0FBRyxRQUFRLE9BQU8sS0FBSyxNQUFNLEVBQUM7QUFDN0QsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sU0FBbUIsQ0FBQztBQUMxQixjQUFNLFFBQVE7QUFBQSxVQUNaLE9BQU8sUUFBUSxNQUFNLEVBQUUsSUFBSSxDQUFDLENBQUMsS0FBSyxHQUFHLE1BQU07QUFDekMsMkJBQWUsSUFBSSxHQUFHO0FBQ3RCLGtCQUFNLFFBQVEsWUFBWTtBQUN4QixvQkFBTSxRQUFRLE1BQU0sV0FBVyxHQUFHO0FBQ2xDLGtCQUFJLENBQUMsU0FBUyxVQUFVO0FBQ3RCLHVCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsY0FDRjtBQUNBLGtCQUFJLEtBQUs7QUFDUCxvQkFBSTtBQUNGLHdCQUFNLE1BQU0sTUFBTSxJQUFJLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3BELHNCQUFJLFVBQVU7QUFDWiwyQkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGtCQUNGO0FBQ0EsMEJBQVEsSUFBSSxLQUFLLEdBQUc7QUFDcEIseUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRixRQUFRO0FBQ04seUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxnQkFDRjtBQUFBLGNBQ0Y7QUFDQSx1QkFBUyxJQUFJLEtBQUssS0FBSztBQUN2QixxQkFBTyxLQUFLLEdBQUc7QUFBQSxZQUNqQixHQUFHO0FBQ0gsa0JBQU0sVUFBVSxLQUFLLFFBQVEsTUFBTTtBQUNqQyxrQkFBSSxhQUFhLElBQUksR0FBRyxNQUFNLFNBQVM7QUFDckMsNkJBQWEsT0FBTyxHQUFHO0FBQUEsY0FDekI7QUFBQSxZQUNGLENBQUM7QUFDRCx5QkFBYSxJQUFJLEtBQUssT0FBTztBQUM3QixtQkFBTztBQUFBLFVBQ1QsQ0FBQztBQUFBLFFBQ0g7QUFDQSxlQUFPLEVBQUMsUUFBUSxPQUFNO0FBQUEsTUFDeEI7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0EsUUFBUSxVQUFVLE9BQU8sQ0FBQyxHQUFHO0FBQzNCLFlBQUksWUFBWSxNQUFPO0FBQ3ZCLGNBQU0sV0FBVyxjQUFjO0FBQy9CLFlBQUksQ0FBQyxZQUFZLFNBQVMsVUFBVSxlQUFlLENBQUMsUUFBUztBQUM3RCxjQUFNLFNBQVMsS0FBSyxZQUFZO0FBQ2hDLGNBQU0sSUFBSSxJQUFJO0FBQ2QsY0FBTSxPQUFPLFVBQVUsSUFBSSxRQUFRO0FBQ25DLFlBQUksU0FBUyxLQUFLLFNBQVMsVUFBYSxJQUFJLE9BQU8sT0FBUTtBQUMzRCxrQkFBVSxJQUFJLFVBQVUsQ0FBQztBQUV6QixhQUFLLGNBQWMsUUFBUSxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQzVDLGNBQUksWUFBWSxTQUFTLENBQUMsVUFBVSxDQUFDLE9BQU8sQ0FBQyxRQUFTO0FBQ3RELGdCQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsZ0JBQU0sT0FBTyxJQUFJLFdBQVc7QUFDNUIsaUJBQU8sU0FBUztBQUNoQixnQkFBTSxXQUFXLEtBQUssUUFBUTtBQUM5QixnQkFBTSxTQUFTLEtBQUssVUFBVTtBQUM5QixjQUFJLE9BQU8sY0FBYztBQUN2QixtQkFBTyxhQUFhLFFBQ2xCLFNBQVMsSUFDTCxLQUFLLElBQUksTUFBTSxZQUFZLEtBQUssT0FBTyxJQUFJLElBQUksS0FBSyxNQUFNLElBQzFEO0FBQUEsVUFDUjtBQUNBLGVBQUssS0FBSyxRQUFRLFFBQVEsS0FBSyxVQUFVLENBQUM7QUFDMUMsaUJBQU8sUUFBUSxJQUFJO0FBQ25CLGVBQUssUUFBUSxPQUFPO0FBQ3BCLGlCQUFPLE1BQU07QUFBQSxRQUNmLENBQUM7QUFBQSxNQUNIO0FBQUEsTUFDQSxTQUFTLE1BQU07QUFDYiw0QkFBb0I7QUFDcEIsZ0JBQVEsUUFBUSxJQUFJO0FBQ3BCLGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUFBLE1BQzFEO0FBQUEsTUFDQSxhQUFhO0FBQ1gsNEJBQW9CO0FBQ3BCLGdCQUFRLENBQUM7QUFDVCxrQkFBVTtBQUNWLFlBQUksZUFBZ0IsZ0JBQWUsZ0JBQWdCLEtBQUs7QUFDeEQsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUFBLE1BQ2YsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLGFBQWEsUUFBUTtBQUNuQixvQkFBWSxRQUFRLE1BQU07QUFDMUIsa0JBQVU7QUFBQSxNQUNaO0FBQUEsTUFDQSxVQUFVO0FBQ1IsbUJBQVc7QUFDWCxnQkFBUTtBQUNSLGNBQU0sTUFBTTtBQUNaLGNBQU0sVUFBVTtBQUNoQixjQUFNO0FBQ04scUJBQWE7QUFDYixrQkFBVTtBQUNWLGtCQUFVO0FBQ1YsYUFBSyxTQUFTLFFBQVEsRUFBRSxNQUFNLE1BQU07QUFBQSxRQUFDLENBQUM7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUNoYk8sTUFBTSxlQUFOLE1BQW1CO0FBQUEsSUFDUDtBQUFBLElBQ1QsU0FBUztBQUFBLElBQ1QsYUFBYTtBQUFBLElBRXJCLGNBQWM7QUFDWixXQUFLLFFBQVEsWUFBWTtBQUFBLFFBQ3ZCLFdBQVc7QUFBQSxRQUNYLFdBQVc7QUFBQSxRQUNYLGdCQUFnQjtBQUFBLFFBQ2hCLG9CQUFvQjtBQUFBLE1BQ3RCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFQSxNQUFhLGdCQUErQjtBQUMxQyxXQUFLLE1BQU0sT0FBTztBQUNsQixVQUFJLENBQUMsS0FBSyxRQUFRO0FBQ2hCLGFBQUssU0FBUztBQUNkLGNBQU0sS0FBSyxNQUFNLEtBQUs7QUFBQSxVQUNwQixLQUFLO0FBQUEsVUFDTCxXQUFXO0FBQUEsVUFDWCxZQUFZO0FBQUEsVUFDWixjQUFjO0FBQUEsVUFDZCxXQUFXO0FBQUEsVUFDWCxhQUFhO0FBQUEsVUFDYixZQUFZO0FBQUEsVUFDWixnQkFBZ0I7QUFBQSxVQUNoQixpQkFBaUI7QUFBQSxRQUNuQixDQUFDO0FBQUEsTUFDSDtBQUNBLFVBQUksQ0FBQyxLQUFLLFlBQVk7QUFDcEIsYUFBSyxhQUFhO0FBQ2xCLGFBQUssTUFBTSxRQUFRLE9BQU8sRUFBRSxNQUFNLE1BQU0sUUFBUSxNQUFNLFFBQVEsSUFBSSxDQUFDO0FBQUEsTUFDckU7QUFBQSxJQUNGO0FBQUEsSUFFTyxRQUFRLEtBQWUsU0FBUyxLQUFXO0FBQ2hELFdBQUssTUFBTSxPQUFPO0FBQ2xCLFVBQUksQ0FBQyxLQUFLLFFBQVE7QUFDaEIsYUFBSyxLQUFLLGNBQWM7QUFDeEI7QUFBQSxNQUNGO0FBQ0EsV0FBSyxNQUFNLFFBQVEsS0FBSyxFQUFFLFFBQVEsUUFBUSxLQUFLLENBQUM7QUFBQSxJQUNsRDtBQUFBLElBRU8sYUFBc0I7QUFDM0IsV0FBSyxNQUFNLFdBQVc7QUFDdEIsYUFBTyxLQUFLLE1BQU0sUUFBUTtBQUFBLElBQzVCO0FBQUEsSUFFTyxVQUFtQjtBQUN4QixhQUFPLEtBQUssTUFBTSxRQUFRO0FBQUEsSUFDNUI7QUFBQSxJQUVPLFVBQWdCO0FBQ3JCLFdBQUssTUFBTSxRQUFRO0FBQUEsSUFDckI7QUFBQSxFQUNGOzs7QUNyRUEscUJBQXlCO0FBR3pCLE1BQU8sd0JBQVEsYUFBQUM7OztBQ0RmLE1BQU0sUUFBUSxDQUFDLEdBQVcsSUFBWSxPQUF1QixLQUFLLElBQUksSUFBSSxLQUFLLElBQUksSUFBSSxDQUFDLENBQUM7QUFFbEYsTUFBTSxnQkFBK0I7QUFBQSxJQUMxQztBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLE1BQ1osYUFDRTtBQUFBLE1BQ0YsU0FBUztBQUFBLFFBQ1A7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVk7QUFDZCxjQUFFLFVBQVUsVUFBVSxTQUFTLE1BQU0sRUFBRSxVQUFVLFVBQVUsU0FBUyxJQUFJLEdBQUcsR0FBRztBQUM5RSxjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksR0FBRyxHQUFHLEdBQUc7QUFDM0MsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLFFBQ0E7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFVBQVUsVUFBVSxTQUFTLE1BQU0sRUFBRSxVQUFVLFVBQVUsU0FBUyxJQUFJLEdBQUcsR0FBRztBQUM5RSxjQUFFLFVBQVUsVUFBVSxVQUFVLE1BQU0sRUFBRSxVQUFVLFVBQVUsVUFBVSxJQUFJLEdBQUcsR0FBRztBQUNoRixjQUFFLG9CQUFvQixNQUFNLEVBQUUsb0JBQW9CLElBQUksR0FBRyxHQUFHO0FBQzVELG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxRQUNBO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZO0FBQ2QsY0FBRSxVQUFVLFVBQVUsU0FBUyxNQUFNLEVBQUUsVUFBVSxVQUFVLFNBQVMsSUFBSSxHQUFHLEdBQUc7QUFDOUUsY0FBRSxVQUFVLFVBQVUsVUFBVSxNQUFNLEVBQUUsVUFBVSxVQUFVLFVBQVUsR0FBRyxHQUFHLEdBQUc7QUFDL0UsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLE1BQ1osYUFDRTtBQUFBLE1BQ0YsU0FBUztBQUFBLFFBQ1A7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVk7QUFDZCxjQUFFLFVBQVUsT0FBTyxTQUFTLE1BQU0sRUFBRSxVQUFVLE9BQU8sU0FBUyxJQUFJLEdBQUcsR0FBRztBQUN4RSxjQUFFLFVBQVUsT0FBTyxVQUFVLE1BQU0sRUFBRSxVQUFVLE9BQU8sVUFBVSxHQUFHLEdBQUcsR0FBRztBQUN6RSxtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGO0FBQUEsUUFDQTtBQUFBLFVBQ0UsT0FBTztBQUFBLFVBQ1AsZUFBZTtBQUFBLFVBQ2YsT0FBTyxDQUFDLE1BQXFCO0FBQzNCLGNBQUUsVUFBVSxPQUFPLFNBQVMsTUFBTSxFQUFFLFVBQVUsT0FBTyxTQUFTLElBQUksR0FBRyxHQUFHO0FBQ3hFLGNBQUUsVUFBVSxVQUFVLFVBQVUsTUFBTSxFQUFFLFVBQVUsVUFBVSxVQUFVLElBQUksR0FBRyxHQUFHO0FBQ2hGLGNBQUUsVUFBVSxVQUFVLFNBQVMsTUFBTSxFQUFFLFVBQVUsVUFBVSxTQUFTLElBQUksR0FBRyxHQUFHO0FBQzlFLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxRQUNBO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxVQUFVLE9BQU8sVUFBVSxNQUFNLEVBQUUsVUFBVSxPQUFPLFVBQVUsSUFBSSxHQUFHLEdBQUc7QUFDMUUsY0FBRSxVQUFVLE9BQU8sU0FBUyxNQUFNLEVBQUUsVUFBVSxPQUFPLFNBQVMsSUFBSSxHQUFHLEdBQUc7QUFDeEUsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzNDLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxNQUNaLGFBQ0U7QUFBQSxNQUNGLFNBQVM7QUFBQSxRQUNQO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxVQUFVLE9BQU8sV0FBVztBQUM5QixjQUFFLFVBQVUsT0FBTyxVQUFVLE1BQU0sRUFBRSxVQUFVLE9BQU8sVUFBVSxJQUFJLEdBQUcsR0FBRztBQUMxRSxjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksR0FBRyxHQUFHLEdBQUc7QUFDM0MsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLFFBQ0E7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVk7QUFDZCxjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksR0FBRyxHQUFHLEdBQUc7QUFDM0MsY0FBRSxVQUFVLE9BQU8sVUFBVSxNQUFNLEVBQUUsVUFBVSxPQUFPLFVBQVUsSUFBSSxHQUFHLEdBQUc7QUFDMUUsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLFFBQ0E7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVk7QUFDZCxjQUFFLFVBQVUsT0FBTyxVQUFVLE1BQU0sRUFBRSxVQUFVLE9BQU8sVUFBVSxJQUFJLEdBQUcsR0FBRztBQUMxRSxjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksR0FBRyxHQUFHLEdBQUc7QUFDM0MsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsWUFBWTtBQUFBLE1BQ1osYUFDRTtBQUFBLE1BQ0YsU0FBUztBQUFBLFFBQ1A7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVk7QUFDZCxjQUFFLGdCQUFnQixNQUFNLEVBQUUsZ0JBQWdCLEdBQUcsSUFBSSxHQUFHO0FBQ3BELGNBQUUsWUFBWSxNQUFNLEVBQUUsWUFBWSxHQUFHLEdBQUcsR0FBRztBQUMzQyxtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGO0FBQUEsUUFDQTtBQUFBLFVBQ0UsT0FBTztBQUFBLFVBQ1AsZUFBZTtBQUFBLFVBQ2YsT0FBTyxDQUFDLE1BQXFCO0FBQzNCLGNBQUUsWUFBWTtBQUNkLGNBQUUsZ0JBQWdCLE1BQU0sRUFBRSxnQkFBZ0IsR0FBRyxJQUFJLEdBQUc7QUFDcEQsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLElBQUksR0FBRyxHQUFHO0FBQzVDLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxNQUNaLGFBQ0U7QUFBQSxNQUNGLFNBQVM7QUFBQSxRQUNQO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZO0FBQ2QsY0FBRSxVQUFVLFVBQVUsVUFBVSxNQUFNLEVBQUUsVUFBVSxVQUFVLFVBQVUsSUFBSSxHQUFHLEdBQUc7QUFDaEYsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzNDLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxRQUNBO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxVQUFVLFVBQVUsVUFBVSxNQUFNLEVBQUUsVUFBVSxVQUFVLFVBQVUsSUFBSSxHQUFHLEdBQUc7QUFDaEYsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzNDLGNBQUUsVUFBVSxPQUFPLFVBQVUsTUFBTSxFQUFFLFVBQVUsT0FBTyxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQ3pFLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxRQUNBO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxVQUFVLFVBQVUsVUFBVSxNQUFNLEVBQUUsVUFBVSxVQUFVLFVBQVUsSUFBSSxHQUFHLEdBQUc7QUFDaEYsY0FBRSxVQUFVLE9BQU8sVUFBVSxNQUFNLEVBQUUsVUFBVSxPQUFPLFVBQVUsR0FBRyxHQUFHLEdBQUc7QUFDekUsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzNDLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxNQUNaLGFBQ0U7QUFBQSxNQUNGLFNBQVM7QUFBQSxRQUNQO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZO0FBQ2QsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLElBQUksR0FBRyxHQUFHO0FBQzVDLGNBQUUsVUFBVSxPQUFPLFVBQVUsTUFBTSxFQUFFLFVBQVUsT0FBTyxVQUFVLElBQUksR0FBRyxHQUFHO0FBQzFFLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxRQUNBO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzNDLGNBQUUsVUFBVSxPQUFPLFVBQVUsTUFBTSxFQUFFLFVBQVUsT0FBTyxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQ3pFLGNBQUUsVUFBVSxVQUFVLFVBQVUsTUFBTSxFQUFFLFVBQVUsVUFBVSxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQy9FLGNBQUUsVUFBVSxVQUFVLFVBQVUsTUFBTSxFQUFFLFVBQVUsVUFBVSxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQy9FLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLGFBQ0U7QUFBQSxNQUNGLFNBQVM7QUFBQSxRQUNQO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZO0FBQ2QsY0FBRSxnQkFBZ0IsTUFBTSxFQUFFLGdCQUFnQixJQUFJLElBQUksR0FBRztBQUNyRCxjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksSUFBSSxHQUFHLEdBQUc7QUFDNUMsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLFFBQ0E7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVk7QUFDZCxjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksR0FBRyxHQUFHLEdBQUc7QUFDM0MsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzNDLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxNQUNaLGFBQ0U7QUFBQSxNQUNGLFNBQVM7QUFBQSxRQUNQO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZO0FBQ2QsY0FBRSxVQUFVLE9BQU8sU0FBUyxNQUFNLEVBQUUsVUFBVSxPQUFPLFNBQVMsSUFBSSxHQUFHLEdBQUc7QUFDeEUsY0FBRSxvQkFBb0IsTUFBTSxFQUFFLG9CQUFvQixJQUFJLEdBQUcsR0FBRztBQUM1RCxtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGO0FBQUEsUUFDQTtBQUFBLFVBQ0UsT0FBTztBQUFBLFVBQ1AsZUFBZTtBQUFBLFVBQ2YsT0FBTyxDQUFDLE1BQXFCO0FBQzNCLGNBQUUsVUFBVSxPQUFPLFVBQVUsTUFBTSxFQUFFLFVBQVUsT0FBTyxVQUFVLElBQUksR0FBRyxHQUFHO0FBQzFFLGNBQUUsVUFBVSxVQUFVLFVBQVUsTUFBTSxFQUFFLFVBQVUsVUFBVSxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQy9FLGNBQUUsWUFBWSxNQUFNLEVBQUUsWUFBWSxHQUFHLEdBQUcsR0FBRztBQUMzQyxtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGO0FBQUEsUUFDQTtBQUFBLFVBQ0UsT0FBTztBQUFBLFVBQ1AsZUFBZTtBQUFBLFVBQ2YsT0FBTyxDQUFDLE1BQXFCO0FBQzNCLGNBQUUsVUFBVSxPQUFPLFNBQVMsTUFBTSxFQUFFLFVBQVUsT0FBTyxTQUFTLElBQUksR0FBRyxHQUFHO0FBQ3hFLGNBQUUsVUFBVSxPQUFPLFVBQVUsTUFBTSxFQUFFLFVBQVUsT0FBTyxVQUFVLElBQUksR0FBRyxHQUFHO0FBQzFFLGNBQUUsWUFBWSxNQUFNLEVBQUUsWUFBWSxHQUFHLEdBQUcsR0FBRztBQUMzQyxtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUNBO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxZQUFZO0FBQUEsTUFDWixhQUNFO0FBQUEsTUFDRixTQUFTO0FBQUEsUUFDUDtBQUFBLFVBQ0UsT0FBTztBQUFBLFVBQ1AsZUFBZTtBQUFBLFVBQ2YsT0FBTyxDQUFDLE1BQXFCO0FBQzNCLGNBQUUsWUFBWTtBQUNkLGNBQUUsVUFBVSxPQUFPLFVBQVUsTUFBTSxFQUFFLFVBQVUsT0FBTyxVQUFVLElBQUksR0FBRyxHQUFHO0FBQzFFLGNBQUUsWUFBWSxNQUFNLEVBQUUsWUFBWSxHQUFHLEdBQUcsR0FBRztBQUMzQyxtQkFBTztBQUFBLFVBQ1Q7QUFBQSxRQUNGO0FBQUEsUUFDQTtBQUFBLFVBQ0UsT0FBTztBQUFBLFVBQ1AsZUFBZTtBQUFBLFVBQ2YsT0FBTyxDQUFDLE1BQXFCO0FBQzNCLGNBQUUsVUFBVSxTQUFTLFVBQVUsTUFBTSxFQUFFLFVBQVUsU0FBUyxVQUFVLElBQUksR0FBRyxHQUFHO0FBQzlFLGNBQUUsVUFBVSxPQUFPLFVBQVUsTUFBTSxFQUFFLFVBQVUsT0FBTyxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQ3pFLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxNQUNaLGFBQ0U7QUFBQSxNQUNGLFNBQVM7QUFBQSxRQUNQO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZO0FBQ2QsY0FBRSxVQUFVLE9BQU8sVUFBVSxNQUFNLEVBQUUsVUFBVSxPQUFPLFVBQVUsSUFBSSxHQUFHLEdBQUc7QUFDMUUsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzNDLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxRQUNBO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZO0FBQ2QsY0FBRSxZQUFZLE1BQU0sRUFBRSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzNDLG1CQUFPO0FBQUEsVUFDVDtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLElBQ0E7QUFBQSxNQUNFLElBQUk7QUFBQSxNQUNKLE9BQU87QUFBQSxNQUNQLFlBQVk7QUFBQSxNQUNaLGFBQ0U7QUFBQSxNQUNGLFNBQVM7QUFBQSxRQUNQO0FBQUEsVUFDRSxPQUFPO0FBQUEsVUFDUCxlQUFlO0FBQUEsVUFDZixPQUFPLENBQUMsTUFBcUI7QUFDM0IsY0FBRSxZQUFZO0FBQ2QsY0FBRSxVQUFVLFNBQVMsU0FBUyxNQUFNLEVBQUUsVUFBVSxTQUFTLFNBQVMsSUFBSSxHQUFHLEdBQUc7QUFDNUUsY0FBRSxVQUFVLFNBQVMsVUFBVSxNQUFNLEVBQUUsVUFBVSxTQUFTLFVBQVUsSUFBSSxHQUFHLEdBQUc7QUFDOUUsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLFFBQ0E7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVk7QUFDZCxjQUFFLFVBQVUsU0FBUyxTQUFTLE1BQU0sRUFBRSxVQUFVLFNBQVMsU0FBUyxHQUFHLEdBQUcsR0FBRztBQUMzRSxjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksR0FBRyxHQUFHLEdBQUc7QUFDM0MsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFDQTtBQUFBLE1BQ0UsSUFBSTtBQUFBLE1BQ0osT0FBTztBQUFBLE1BQ1AsYUFDRTtBQUFBLE1BQ0YsU0FBUztBQUFBLFFBQ1A7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVk7QUFDZCxjQUFFLFVBQVUsVUFBVSxVQUFVLE1BQU0sRUFBRSxVQUFVLFVBQVUsVUFBVSxJQUFJLEdBQUcsR0FBRztBQUNoRixjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksR0FBRyxHQUFHLEdBQUc7QUFDM0MsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLFFBQ0E7QUFBQSxVQUNFLE9BQU87QUFBQSxVQUNQLGVBQWU7QUFBQSxVQUNmLE9BQU8sQ0FBQyxNQUFxQjtBQUMzQixjQUFFLFlBQVksTUFBTSxFQUFFLFlBQVksR0FBRyxHQUFHLEdBQUc7QUFDM0MsY0FBRSxVQUFVLFVBQVUsVUFBVSxNQUFNLEVBQUUsVUFBVSxVQUFVLFVBQVUsR0FBRyxHQUFHLEdBQUc7QUFDL0UsbUJBQU87QUFBQSxVQUNUO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDallBLE1BQU0sVUFBd0IsQ0FBQyxVQUFVLFVBQVUsVUFBVSxRQUFRO0FBQ3JFLE1BQU0sY0FBYztBQUVwQixNQUFNQyxTQUFRLENBQUMsR0FBVyxJQUFZLE9BQXVCLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxJQUFJLENBQUMsQ0FBQztBQVNsRixNQUFNLHFCQUFOLGNBQWlDLHNCQUF3QjtBQUFBLElBQ3ZEO0FBQUEsSUFFUCxjQUFjO0FBQ1osWUFBTTtBQUNOLFdBQUssUUFBUSxLQUFLLG1CQUFtQixPQUFPO0FBQUEsSUFDOUM7QUFBQSxJQUVRLG1CQUFtQixRQUFnRDtBQUN6RSxZQUFNLFlBQVksQ0FBQztBQUNuQixpQkFBVyxNQUFNLGdCQUFnQjtBQUMvQixjQUFNLE1BQU0saUJBQWlCLEVBQUU7QUFDL0Isa0JBQVUsRUFBRSxJQUFJO0FBQUEsVUFDZDtBQUFBLFVBQ0EsTUFBTSxJQUFJO0FBQUEsVUFDVixVQUFVLElBQUk7QUFBQSxVQUNkLFVBQVU7QUFBQSxVQUNWLFNBQVMsSUFBSTtBQUFBLFVBQ2IsUUFBUSxJQUFJO0FBQUEsVUFDWixTQUFTO0FBQUEsVUFDVCxlQUFlO0FBQUEsVUFDZixlQUFlO0FBQUEsVUFDZixzQkFBc0I7QUFBQSxVQUN0QixrQkFBa0I7QUFBQSxVQUNsQixvQkFBb0I7QUFBQSxRQUN0QjtBQUFBLE1BQ0Y7QUFFQSxhQUFPO0FBQUEsUUFDTDtBQUFBLFFBQ0EsYUFBYTtBQUFBLFFBQ2IsWUFBWTtBQUFBLFFBQ1osTUFBTTtBQUFBLFFBQ04sWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsZUFBZTtBQUFBLFFBQ2YsV0FBVztBQUFBLFFBQ1gsV0FBVztBQUFBLFFBQ1gsbUJBQW1CO0FBQUEsUUFDbkIsbUJBQW1CO0FBQUEsUUFDbkIsdUJBQXVCO0FBQUEsUUFDdkIsa0JBQWtCO0FBQUEsUUFDbEI7QUFBQSxRQUNBLGNBQWM7QUFBQSxRQUNkLGNBQWMsQ0FBQztBQUFBLFFBQ2YsYUFDRTtBQUFBLFFBQ0Ysa0JBQWtCO0FBQUEsUUFDbEIsU0FBUztBQUFBLFFBQ1QsV0FBVztBQUFBLFFBQ1gsT0FBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBQUEsSUFFTyxZQUFrQjtBQUN2QixXQUFLLFFBQVEsS0FBSyxtQkFBbUIsU0FBUztBQUM5QyxXQUFLLHdCQUF3QjtBQUM3QixXQUFLLFlBQVk7QUFDakIsV0FBSyxLQUFLLFNBQVMsV0FBVztBQUM5QixXQUFLLEtBQUssZ0JBQWdCLEtBQUssS0FBSztBQUFBLElBQ3RDO0FBQUEsSUFFTyxVQUFnQjtBQUNyQixXQUFLLFVBQVU7QUFBQSxJQUNqQjtBQUFBLElBRU8sZUFBZSxJQUFzQjtBQUMxQyxVQUFJLEtBQUssTUFBTSxxQkFBcUIsR0FBSTtBQUN4QyxXQUFLLE1BQU0sbUJBQW1CO0FBQzlCLFdBQUssS0FBSyxTQUFTLFdBQVc7QUFDOUIsV0FBSyxLQUFLLGdCQUFnQixLQUFLLEtBQUs7QUFBQSxJQUN0QztBQUFBLElBRU8sb0JBQW9CLEdBQTBCO0FBQ25ELFVBQUksRUFBRSxRQUFTLFFBQU87QUFDdEIsWUFBTSxNQUFNLGlCQUFpQixFQUFFLEVBQUU7QUFDakMsWUFBTSxVQUFVLEVBQUUsYUFBYSxRQUFRLE9BQU8sRUFBRSxhQUFhLFNBQVMsTUFBTTtBQUM1RSxZQUFNLFdBQ0osRUFBRSxrQkFBa0IsWUFBWSxJQUFNLEVBQUUsa0JBQWtCLGFBQWEsT0FBTztBQUNoRixZQUFNLGdCQUFnQixLQUFLLElBQUksS0FBSyxJQUFJLEVBQUUsU0FBUyxJQUFLO0FBQ3hELGFBQU8sS0FBSyxNQUFNLElBQUksVUFBVSxVQUFVLFdBQVcsYUFBYTtBQUFBLElBQ3BFO0FBQUEsSUFFTyx3QkFBeUU7QUFDOUUsVUFBSSxTQUFTO0FBQ2IsVUFBSSxTQUFTO0FBQ2IsaUJBQVcsTUFBTSxnQkFBZ0I7QUFDL0IsY0FBTSxJQUFJLEtBQUssTUFBTSxVQUFVLEVBQUU7QUFDakMsY0FBTSxNQUFNLGlCQUFpQixFQUFFO0FBQy9CLFlBQUksQ0FBQyxFQUFFLFNBQVM7QUFDZCxvQkFBVSxLQUFLLG9CQUFvQixDQUFDO0FBQ3BDLG9CQUFVLElBQUk7QUFBQSxRQUNoQjtBQUFBLE1BQ0Y7QUFDQSxZQUFNLGFBQWEsS0FBSyxNQUFNLEtBQUssTUFBTSxvQkFBb0IsSUFBSTtBQUNqRSxnQkFBVTtBQUNWLGFBQU8sRUFBRSxRQUFRLFFBQVEsS0FBSyxTQUFTLE9BQU87QUFBQSxJQUNoRDtBQUFBLElBRU8sWUFBWSxJQUFnQixPQUF1QjtBQUN4RCxVQUFJLEtBQUssTUFBTSxXQUFXLGFBQWEsS0FBSyxNQUFNLGFBQWM7QUFDaEUsWUFBTSxJQUFJLEtBQUssTUFBTSxVQUFVLEVBQUU7QUFDakMsVUFBSSxFQUFFLFdBQVcsRUFBRSxhQUFhLE1BQU87QUFDdkMsUUFBRSxXQUFXO0FBQ2IsV0FBSyx3QkFBd0I7QUFDN0IsV0FBSyxXQUFXLEdBQUcsRUFBRSxJQUFJLHNCQUFzQixNQUFNLFlBQVksQ0FBQyxLQUFLLEtBQUs7QUFDNUUsV0FBSyxLQUFLLFNBQVMsV0FBVztBQUM5QixXQUFLLEtBQUssZ0JBQWdCLEtBQUssS0FBSztBQUFBLElBQ3RDO0FBQUEsSUFFTyxrQkFBa0IsSUFBc0I7QUFDN0MsVUFBSSxLQUFLLE1BQU0sV0FBVyxhQUFhLEtBQUssTUFBTSxhQUFjO0FBQ2hFLFlBQU0sSUFBSSxLQUFLLE1BQU0sVUFBVSxFQUFFO0FBQ2pDLFVBQUksRUFBRSxXQUFXLEVBQUUscUJBQXNCO0FBQ3pDLFlBQU0sT0FBTztBQUNiLFVBQUksS0FBSyxNQUFNLFdBQVcsTUFBTTtBQUM5QixhQUFLLFdBQVcsZ0RBQWdELElBQUk7QUFDcEUsYUFBSyxLQUFLLFNBQVMsV0FBVztBQUM5QixhQUFLLEtBQUssZ0JBQWdCLEtBQUssS0FBSztBQUNwQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLE1BQU0sWUFBWTtBQUN2QixRQUFFLHVCQUF1QjtBQUN6QixRQUFFLFVBQVVBLE9BQU0sRUFBRSxVQUFVLElBQUksR0FBRyxHQUFHO0FBQ3hDLFFBQUUsU0FBU0EsT0FBTSxFQUFFLFNBQVMsSUFBSSxHQUFHLEdBQUc7QUFDdEMsV0FBSztBQUFBLFFBQ0gsdUJBQXVCLEVBQUUsSUFBSTtBQUFBLFFBQzdCO0FBQUEsTUFDRjtBQUNBLFdBQUssS0FBSyxTQUFTLFlBQVk7QUFDL0IsV0FBSyxLQUFLLFlBQVksRUFBRSxZQUFZLElBQUksTUFBTSxlQUFlLE9BQU8sVUFBVSxDQUFDO0FBQy9FLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxLQUFLO0FBQUEsSUFDdEM7QUFBQSxJQUVPLGNBQWMsSUFBc0I7QUFDekMsVUFBSSxLQUFLLE1BQU0sV0FBVyxhQUFhLEtBQUssTUFBTSxhQUFjO0FBQ2hFLFlBQU0sSUFBSSxLQUFLLE1BQU0sVUFBVSxFQUFFO0FBQ2pDLFVBQUksRUFBRSxXQUFXLEVBQUUsaUJBQWtCO0FBQ3JDLFlBQU0sT0FBTztBQUNiLFVBQUksS0FBSyxNQUFNLFdBQVcsTUFBTTtBQUM5QixhQUFLLFdBQVcseURBQXlELElBQUk7QUFDN0UsYUFBSyxLQUFLLFNBQVMsV0FBVztBQUM5QixhQUFLLEtBQUssZ0JBQWdCLEtBQUssS0FBSztBQUNwQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLE1BQU0sWUFBWTtBQUN2QixRQUFFLG1CQUFtQjtBQUNyQixRQUFFLFNBQVNBLE9BQU0sRUFBRSxTQUFTLElBQUksR0FBRyxHQUFHO0FBQ3RDLFdBQUs7QUFBQSxRQUNILGtEQUFrRCxFQUFFLElBQUk7QUFBQSxRQUN4RDtBQUFBLE1BQ0Y7QUFDQSxXQUFLLEtBQUssU0FBUyxZQUFZO0FBQy9CLFdBQUssS0FBSyxZQUFZLEVBQUUsWUFBWSxJQUFJLE1BQU0sY0FBYyxPQUFPLFVBQVUsQ0FBQztBQUM5RSxXQUFLLEtBQUssZ0JBQWdCLEtBQUssS0FBSztBQUFBLElBQ3RDO0FBQUEsSUFFTyxrQkFBa0IsSUFBc0I7QUFDN0MsVUFBSSxLQUFLLE1BQU0sV0FBVyxhQUFhLEtBQUssTUFBTSxhQUFjO0FBQ2hFLFlBQU0sSUFBSSxLQUFLLE1BQU0sVUFBVSxFQUFFO0FBQ2pDLFVBQUksQ0FBQyxFQUFFLFFBQVM7QUFDaEIsWUFBTSxPQUFPO0FBQ2IsVUFBSSxLQUFLLE1BQU0sV0FBVyxNQUFNO0FBQzlCLGFBQUssV0FBVywwREFBMEQsSUFBSTtBQUM5RSxhQUFLLEtBQUssZ0JBQWdCLEtBQUssS0FBSztBQUNwQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLE1BQU0sWUFBWTtBQUN2QixXQUFLLE1BQU0sWUFBWUEsT0FBTSxLQUFLLE1BQU0sWUFBWSxHQUFHLEdBQUcsR0FBRztBQUM3RCxRQUFFLFVBQVU7QUFDWixRQUFFLGdCQUFnQjtBQUNsQixRQUFFLHFCQUFxQjtBQUN2QixRQUFFLFVBQVU7QUFDWixRQUFFLFNBQVNBLE9BQU0sRUFBRSxTQUFTLElBQUksR0FBRyxHQUFHO0FBQ3RDLFdBQUs7QUFBQSxRQUNILDhCQUE4QixFQUFFLElBQUk7QUFBQSxRQUNwQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLEtBQUssU0FBUyxZQUFZO0FBQy9CLFdBQUssS0FBSyxlQUFlLElBQUs7QUFDOUIsV0FBSyxLQUFLLFlBQVksRUFBRSxZQUFZLElBQUksTUFBTSxnQkFBZ0IsT0FBTyxVQUFVLENBQUM7QUFDaEYsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxLQUFLLGdCQUFnQixLQUFLLEtBQUs7QUFBQSxJQUN0QztBQUFBLElBRU8sWUFBWSxJQUFzQjtBQUN2QyxVQUFJLEtBQUssTUFBTSxXQUFXLGFBQWEsS0FBSyxNQUFNLGFBQWM7QUFDaEUsWUFBTSxJQUFJLEtBQUssTUFBTSxVQUFVLEVBQUU7QUFDakMsVUFBSSxDQUFDLEVBQUUsUUFBUztBQUNoQixZQUFNLE9BQU87QUFDYixVQUFJLEtBQUssTUFBTSxXQUFXLE1BQU07QUFDOUIsYUFBSyxXQUFXLDZDQUE2QyxJQUFJO0FBQ2pFLGFBQUssS0FBSyxnQkFBZ0IsS0FBSyxLQUFLO0FBQ3BDO0FBQUEsTUFDRjtBQUNBLFdBQUssTUFBTSxZQUFZO0FBQ3ZCLFdBQUssTUFBTSxZQUFZQSxPQUFNLEtBQUssTUFBTSxZQUFZLEdBQUcsR0FBRyxHQUFHO0FBQzdELFFBQUUsVUFBVTtBQUNaLFFBQUUsZ0JBQWdCO0FBQ2xCLFFBQUUscUJBQXFCO0FBQ3ZCLFFBQUUsVUFBVTtBQUNaLFdBQUssd0JBQXdCO0FBQzdCLFdBQUs7QUFBQSxRQUNILDhCQUE4QixFQUFFLElBQUk7QUFBQSxRQUNwQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLEtBQUssU0FBUyxZQUFZO0FBQy9CLFdBQUssS0FBSyxZQUFZLEVBQUUsWUFBWSxJQUFJLE1BQU0sYUFBYSxPQUFPLFVBQVUsQ0FBQztBQUM3RSxXQUFLLEtBQUssZ0JBQWdCLEtBQUssS0FBSztBQUFBLElBQ3RDO0FBQUEsSUFFTyxnQkFBZ0IsSUFBc0I7QUFDM0MsVUFBSSxLQUFLLE1BQU0sV0FBVyxhQUFhLEtBQUssTUFBTSxhQUFjO0FBQ2hFLFlBQU0sSUFBSSxLQUFLLE1BQU0sVUFBVSxFQUFFO0FBQ2pDLFVBQUksQ0FBQyxFQUFFLFFBQVM7QUFDaEIsWUFBTSxPQUFPO0FBQ2IsVUFBSSxLQUFLLE1BQU0sV0FBVyxNQUFNO0FBQzlCLGFBQUssV0FBVyxzREFBc0QsSUFBSTtBQUMxRSxhQUFLLEtBQUssZ0JBQWdCLEtBQUssS0FBSztBQUNwQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLE1BQU0sWUFBWTtBQUN2QixRQUFFLHNCQUFzQjtBQUN4QixVQUFJLEVBQUUsc0JBQXNCLEtBQUs7QUFDL0IsVUFBRSxVQUFVO0FBQ1osVUFBRSxnQkFBZ0I7QUFDbEIsVUFBRSxxQkFBcUI7QUFDdkIsVUFBRSxVQUFVO0FBQ1osYUFBSztBQUFBLFVBQ0gsMENBQTBDLEVBQUUsSUFBSTtBQUFBLFVBQ2hEO0FBQUEsUUFDRjtBQUNBLGFBQUssS0FBSyxTQUFTLFdBQVc7QUFDOUIsYUFBSyxLQUFLLFlBQVksRUFBRSxZQUFZLElBQUksTUFBTSxjQUFjLE9BQU8sVUFBVSxDQUFDO0FBQUEsTUFDaEYsT0FBTztBQUNMLGFBQUs7QUFBQSxVQUNILHdDQUF3QyxFQUFFLElBQUksS0FBSyxFQUFFLGtCQUFrQjtBQUFBLFVBQ3ZFO0FBQUEsUUFDRjtBQUNBLGFBQUssS0FBSyxTQUFTLFdBQVc7QUFDOUIsYUFBSyxLQUFLLFlBQVksRUFBRSxZQUFZLElBQUksTUFBTSxrQkFBa0IsT0FBTyxVQUFVLENBQUM7QUFBQSxNQUNwRjtBQUNBLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxLQUFLO0FBQUEsSUFDdEM7QUFBQSxJQUVPLGdCQUFzQjtBQUMzQixVQUFJLEtBQUssTUFBTSxXQUFXLGFBQWEsS0FBSyxNQUFNLGFBQWM7QUFDaEUsVUFBSSxLQUFLLE1BQU0scUJBQXFCLEtBQUssTUFBTSxpQkFBaUIsR0FBSTtBQUNwRSxXQUFLLE1BQU0sb0JBQW9CO0FBQy9CLFdBQUssTUFBTSxZQUFZO0FBQ3ZCLFdBQUssTUFBTSxnQkFBZ0JBLE9BQU0sS0FBSyxNQUFNLGdCQUFnQixJQUFJLElBQUksR0FBRztBQUN2RSxXQUFLLE1BQU0sWUFBWUEsT0FBTSxLQUFLLE1BQU0sWUFBWSxJQUFJLEdBQUcsR0FBRztBQUM5RCxXQUFLLE1BQU0sWUFBWUEsT0FBTSxLQUFLLE1BQU0sWUFBWSxHQUFHLEdBQUcsR0FBRztBQUM3RCxXQUFLLHdCQUF3QjtBQUM3QixXQUFLO0FBQUEsUUFDSDtBQUFBLFFBQ0E7QUFBQSxNQUNGO0FBQ0EsV0FBSyxLQUFLLFNBQVMsY0FBYztBQUNqQyxXQUFLLEtBQUssZUFBZSxJQUFLO0FBQzlCLFdBQUssS0FBSyxZQUFZLEVBQUUsWUFBWSxVQUFVLE1BQU0sOEJBQThCLE9BQU8sVUFBVSxDQUFDO0FBQ3BHLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssS0FBSyxnQkFBZ0IsS0FBSyxLQUFLO0FBQUEsSUFDdEM7QUFBQSxJQUVPLHFCQUEyQjtBQUNoQyxVQUFJLEtBQUssTUFBTSxXQUFXLGFBQWEsS0FBSyxNQUFNLGFBQWM7QUFDaEUsVUFBSSxLQUFLLE1BQU0sc0JBQXVCO0FBQ3RDLFlBQU0sT0FBTztBQUNiLFVBQUksS0FBSyxNQUFNLFdBQVcsTUFBTTtBQUM5QixhQUFLLFdBQVcsZ0RBQWdELElBQUk7QUFDcEUsYUFBSyxLQUFLLGdCQUFnQixLQUFLLEtBQUs7QUFDcEM7QUFBQSxNQUNGO0FBQ0EsV0FBSyxNQUFNLFlBQVk7QUFDdkIsV0FBSyxNQUFNLHdCQUF3QjtBQUNuQyxXQUFLLE1BQU0sb0JBQW9CQSxPQUFNLEtBQUssTUFBTSxvQkFBb0IsSUFBSSxHQUFHLEdBQUc7QUFHOUUsWUFBTSxVQUFVLGVBQWUsSUFBSSxDQUFDLE9BQU8sS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDLEVBQ2hFLE9BQU8sQ0FBQyxNQUFNLENBQUMsRUFBRSxPQUFPLEVBQ3hCLEtBQUssQ0FBQyxHQUFHLE1BQU0sRUFBRSxTQUFTLEVBQUUsTUFBTSxFQUNsQyxNQUFNLEdBQUcsQ0FBQztBQUViLGlCQUFXLEtBQUssU0FBUztBQUN2QixVQUFFLFNBQVNBLE9BQU0sRUFBRSxTQUFTLElBQUksR0FBRyxHQUFHO0FBQ3RDLGFBQUssS0FBSyxZQUFZLEVBQUUsWUFBWSxFQUFFLElBQUksTUFBTSwwQkFBMEIsT0FBTyxVQUFVLENBQUM7QUFBQSxNQUM5RjtBQUdBLGlCQUFXLE1BQU0sZ0JBQWdCO0FBQy9CLGNBQU0sSUFBSSxLQUFLLE1BQU0sVUFBVSxFQUFFO0FBQ2pDLFlBQUksQ0FBQyxFQUFFLFdBQVcsaUJBQWlCLEVBQUUsRUFBRSxZQUFZO0FBQ2pELFlBQUUsVUFBVUEsT0FBTSxFQUFFLFVBQVUsR0FBRyxHQUFHLEdBQUc7QUFBQSxRQUN6QztBQUFBLE1BQ0Y7QUFFQSxXQUFLO0FBQUEsUUFDSCx3Q0FBd0MsUUFBUSxJQUFJLENBQUMsTUFBTSxFQUFFLElBQUksRUFBRSxLQUFLLEtBQUssQ0FBQztBQUFBLFFBQzlFO0FBQUEsTUFDRjtBQUNBLFdBQUssS0FBSyxTQUFTLGFBQWE7QUFDaEMsV0FBSyxLQUFLLGdCQUFnQixLQUFLLEtBQUs7QUFBQSxJQUN0QztBQUFBLElBRU8sYUFBYSxhQUEyQjtBQUM3QyxZQUFNLFNBQVMsS0FBSyxNQUFNO0FBQzFCLFVBQUksQ0FBQyxVQUFVLGNBQWMsS0FBSyxlQUFlLE9BQU8sUUFBUSxPQUFRO0FBQ3hFLFlBQU0sVUFBVSxPQUFPLFFBQVEsV0FBVyxFQUFFLE1BQU0sS0FBSyxLQUFLO0FBQzVELFdBQUssTUFBTSxlQUFlO0FBQzFCLFdBQUssd0JBQXdCO0FBQzdCLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssV0FBVyxTQUFTLEtBQUs7QUFDOUIsV0FBSyxLQUFLLFNBQVMsV0FBVztBQUM5QixXQUFLLG1CQUFtQjtBQUN4QixXQUFLLFlBQVk7QUFDakIsV0FBSyxLQUFLLGdCQUFnQixLQUFLLEtBQUs7QUFBQSxJQUN0QztBQUFBLElBRU8sZ0JBQXNCO0FBQzNCLFVBQUksS0FBSyxNQUFNLFdBQVcsYUFBYSxLQUFLLE1BQU0sYUFBYztBQUdoRSxZQUFNLEVBQUUsSUFBSSxJQUFJLEtBQUssc0JBQXNCO0FBQzNDLFdBQUssTUFBTSxZQUFZO0FBRXZCLFVBQUksZ0JBQWdCO0FBQ3BCLFVBQUksS0FBSyxNQUFNLFdBQVcsR0FBRztBQUMzQix3QkFBZ0I7QUFDaEIsYUFBSyxNQUFNLFdBQVc7QUFDdEIsYUFBSyxNQUFNLFlBQVlBLE9BQU0sS0FBSyxNQUFNLFlBQVksSUFBSSxHQUFHLEdBQUc7QUFDOUQsbUJBQVcsTUFBTSxnQkFBZ0I7QUFDL0IsZ0JBQU0sSUFBSSxLQUFLLE1BQU0sVUFBVSxFQUFFO0FBQ2pDLGNBQUksQ0FBQyxFQUFFLFNBQVM7QUFDZCxjQUFFLFVBQVVBLE9BQU0sRUFBRSxVQUFVLElBQUksR0FBRyxHQUFHO0FBQUEsVUFDMUM7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUdBLFlBQU0sa0JBQWtCQSxPQUFNLEtBQUssT0FBTyxNQUFNLEtBQUssTUFBTSxpQkFBaUIsSUFBSSxHQUFHLEdBQUcsRUFBRTtBQUN4RixVQUFJLEtBQUssTUFBTSxZQUFZLGlCQUFpQjtBQUMxQyxhQUFLLE1BQU0sWUFBWSxLQUFLLElBQUksaUJBQWlCLEtBQUssTUFBTSxZQUFZLENBQUM7QUFBQSxNQUMzRSxXQUFXLEtBQUssTUFBTSxZQUFZLGlCQUFpQjtBQUNqRCxhQUFLLE1BQU0sWUFBWSxLQUFLLElBQUksaUJBQWlCLEtBQUssTUFBTSxZQUFZLENBQUM7QUFBQSxNQUMzRTtBQUNBLFdBQUssd0JBQXdCO0FBRzdCLFVBQUksY0FBYztBQUNsQixVQUFJLGtCQUFrQjtBQUN0QixZQUFNLGVBQWUsSUFBSSxLQUFLLE1BQU0sY0FBYztBQUVsRCxpQkFBVyxNQUFNLGdCQUFnQjtBQUMvQixjQUFNLElBQUksS0FBSyxNQUFNLFVBQVUsRUFBRTtBQUNqQyxjQUFNLE1BQU0saUJBQWlCLEVBQUU7QUFDL0IsVUFBRSx1QkFBdUI7QUFDekIsVUFBRSxtQkFBbUI7QUFFckIsWUFBSSxFQUFFLFNBQVM7QUFDYixZQUFFLGdCQUFnQkEsT0FBTSxFQUFFLGdCQUFnQixHQUFHLEdBQUcsR0FBRztBQUVuRCxxQkFBVyxPQUFPLElBQUksV0FBVztBQUMvQixrQkFBTSxLQUFLLEtBQUssTUFBTSxVQUFVLEdBQUc7QUFDbkMsZ0JBQUksQ0FBQyxHQUFHLFNBQVM7QUFDZixpQkFBRyxVQUFVQSxPQUFNLEdBQUcsVUFBVSxHQUFHLEdBQUcsR0FBRztBQUFBLFlBQzNDO0FBQUEsVUFDRjtBQUNBO0FBQUEsUUFDRjtBQUVBLFlBQUksRUFBRSxrQkFBa0IsU0FBVTtBQUdsQyxZQUFJLEVBQUUsYUFBYSxNQUFPLEdBQUUsVUFBVUEsT0FBTSxFQUFFLFVBQVUsR0FBRyxHQUFHLEdBQUc7QUFBQSxpQkFDeEQsRUFBRSxhQUFhLE9BQVEsR0FBRSxVQUFVQSxPQUFNLEVBQUUsVUFBVSxHQUFHLEdBQUcsR0FBRztBQUd2RSxjQUFNLGNBQWMsS0FBSyxPQUFPLElBQUksYUFBYSxJQUFJLEtBQUssWUFBWTtBQUN0RSxVQUFFLFNBQVNBLE9BQU0sRUFBRSxTQUFTLGFBQWEsR0FBRyxHQUFHO0FBRy9DLFlBQUksRUFBRSxVQUFVLElBQUk7QUFDbEI7QUFDQSxZQUFFLFVBQVVBLE9BQU0sRUFBRSxVQUFVLEdBQUcsR0FBRyxHQUFHO0FBQUEsUUFDekM7QUFHQSxZQUFJLEtBQUssTUFBTSxxQkFBcUIsTUFBTSxJQUFJLFlBQVk7QUFDeEQsWUFBRSxVQUFVQSxPQUFNLEVBQUUsVUFBVSxHQUFHLEdBQUcsR0FBRztBQUFBLFFBQ3pDO0FBQUEsTUFDRjtBQUdBLFlBQU0sZ0JBQWdCLEtBQUssZ0JBQWdCO0FBRzNDLFlBQU0sZUFBZSxlQUFlLE9BQU8sQ0FBQyxPQUFPLEtBQUssTUFBTSxVQUFVLEVBQUUsRUFBRSxPQUFPLEVBQUU7QUFDckYsVUFBSSxpQkFBaUI7QUFDckIsd0JBQWtCLGVBQWU7QUFDakMsd0JBQWtCLGNBQWM7QUFDaEMsd0JBQWtCLGtCQUFrQjtBQUNwQyxVQUFJLGlCQUFpQixLQUFLLENBQUMsaUJBQWlCLG9CQUFvQixLQUFLLGVBQWUsR0FBRztBQUNyRiwwQkFBa0I7QUFBQSxNQUNwQjtBQUNBLFdBQUssTUFBTSxZQUFZQSxPQUFNLEtBQUssTUFBTSxZQUFZLGdCQUFnQixHQUFHLEdBQUc7QUFHMUUsV0FBSyxNQUFNLGVBQWU7QUFDMUIsV0FBSyxNQUFNLG9CQUFvQjtBQUMvQixXQUFLLE1BQU0sd0JBQXdCO0FBQ25DLFdBQUssTUFBTSxPQUFPLE1BQU0sS0FBSyxNQUFNLEtBQUssTUFBTSxjQUFjLENBQUM7QUFDN0QsV0FBSyxNQUFNLGFBQWEsUUFBUSxLQUFLLE1BQU0sY0FBYyxDQUFDO0FBRzFELFVBQUksY0FBYyxTQUFTLEdBQUc7QUFDNUIsYUFBSztBQUFBLFVBQ0gsY0FBYyxjQUFjLEtBQUssSUFBSSxDQUFDO0FBQUEsVUFDdEM7QUFBQSxRQUNGO0FBQ0EsYUFBSyxLQUFLLFNBQVMsWUFBWTtBQUMvQixhQUFLLEtBQUssZUFBZSxLQUFLO0FBQUEsTUFDaEMsV0FBVyxlQUFlO0FBQ3hCLGFBQUs7QUFBQSxVQUNIO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFDQSxhQUFLLEtBQUssU0FBUyxhQUFhO0FBQ2hDLGFBQUssS0FBSyxlQUFlLElBQUs7QUFBQSxNQUNoQyxPQUFPO0FBQ0wsY0FBTSxPQUFPLE9BQU8sSUFBSSxNQUFNO0FBQzlCLGFBQUs7QUFBQSxVQUNILEdBQUcsS0FBSyxNQUFNLFVBQVUsSUFBSSxLQUFLLE1BQU0sSUFBSSxxQkFBcUIsSUFBSSxHQUFHLEdBQUcsWUFDeEUsY0FBYyxJQUFJLEdBQUcsV0FBVyx1Q0FBdUMsNkJBQ3pFO0FBQUEsVUFDQSxlQUFlLEtBQUssa0JBQWtCO0FBQUEsUUFDeEM7QUFDQSxhQUFLLEtBQUssU0FBUyxnQkFBZ0I7QUFBQSxNQUNyQztBQUVBLFdBQUssWUFBWTtBQUdqQixVQUFJLEtBQUssbUJBQW1CLEdBQUc7QUFDN0IsYUFBSyxLQUFLLGdCQUFnQixLQUFLLEtBQUs7QUFDcEM7QUFBQSxNQUNGO0FBR0EsV0FBSyxzQkFBc0I7QUFDM0IsV0FBSyxLQUFLLGdCQUFnQixLQUFLLEtBQUs7QUFBQSxJQUN0QztBQUFBLElBRVEsMEJBQWdDO0FBQ3RDLFlBQU0sTUFBTSxLQUFLLE1BQU07QUFDdkIsaUJBQVcsTUFBTSxnQkFBZ0I7QUFDL0IsY0FBTSxJQUFJLEtBQUssTUFBTSxVQUFVLEVBQUU7QUFDakMsY0FBTSxjQUFjLE9BQU8sRUFBRSxhQUFhLFNBQVMsS0FBSyxFQUFFLGFBQWEsUUFBUSxLQUFLO0FBQ3BGLFlBQUksZUFBZSxJQUFJO0FBQ3JCLFlBQUUsZ0JBQWdCO0FBQUEsUUFDcEIsV0FBVyxlQUFlLElBQUk7QUFDNUIsWUFBRSxnQkFBZ0I7QUFBQSxRQUNwQixPQUFPO0FBQ0wsWUFBRSxnQkFBZ0I7QUFBQSxRQUNwQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxrQkFBNEI7QUFDbEMsWUFBTSxlQUF5QixDQUFDO0FBQ2hDLGlCQUFXLE1BQU0sZ0JBQWdCO0FBQy9CLGNBQU0sSUFBSSxLQUFLLE1BQU0sVUFBVSxFQUFFO0FBQ2pDLFlBQUksQ0FBQyxFQUFFLFdBQVcsRUFBRSxXQUFXLEdBQUc7QUFDaEMsWUFBRSxVQUFVO0FBQ1osWUFBRSxVQUFVO0FBQ1osWUFBRSxnQkFBZ0I7QUFDbEIsWUFBRSxxQkFBcUI7QUFDdkIsdUJBQWEsS0FBSyxFQUFFLElBQUk7QUFDeEIsZUFBSyxLQUFLLFlBQVksRUFBRSxZQUFZLElBQUksTUFBTSxZQUFZLE9BQU8sVUFBVSxDQUFDO0FBQUEsUUFDOUU7QUFBQSxNQUNGO0FBQ0EsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVRLHdCQUE4QjtBQUNwQyxVQUFJLE9BQU8sY0FBYyxPQUFPLENBQUMsTUFBTSxDQUFDLEtBQUssTUFBTSxhQUFhLFNBQVMsRUFBRSxFQUFFLENBQUM7QUFDOUUsVUFBSSxLQUFLLFdBQVcsR0FBRztBQUNyQixhQUFLLE1BQU0sZUFBZSxDQUFDO0FBQzNCLGVBQU87QUFBQSxNQUNUO0FBRUEsWUFBTSxPQUFPLEtBQUssTUFBTSxjQUFjLElBQUksS0FBSyxJQUFJLEtBQUssTUFBTSxRQUFRLEtBQUssS0FBSztBQUNoRixZQUFNLFNBQVMsS0FBSyxHQUFHO0FBQ3ZCLFdBQUssTUFBTSxhQUFhLEtBQUssT0FBTyxFQUFFO0FBQ3RDLFdBQUssTUFBTSxlQUFlO0FBQzFCLFdBQUssS0FBSyxTQUFTLGFBQWE7QUFBQSxJQUNsQztBQUFBLElBRVEscUJBQThCO0FBQ3BDLFVBQUksS0FBSyxNQUFNLFdBQVcsVUFBVyxRQUFPO0FBRTVDLFVBQUksS0FBSyxNQUFNLGFBQWEsR0FBRztBQUM3QixhQUFLLE1BQU0sU0FBUztBQUNwQixhQUFLLE1BQU0sVUFBVTtBQUNyQixhQUFLLE1BQU0sWUFDVDtBQUNGLGFBQUssS0FBSyxTQUFTLFlBQVk7QUFDL0IsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLEtBQUssTUFBTSxVQUFVLE9BQU8sU0FBUztBQUN2QyxhQUFLLE1BQU0sU0FBUztBQUNwQixhQUFLLE1BQU0sVUFBVTtBQUNyQixhQUFLLE1BQU0sWUFDVDtBQUNGLGFBQUssS0FBSyxTQUFTLFlBQVk7QUFDL0IsZUFBTztBQUFBLE1BQ1Q7QUFFQSxVQUFJLEtBQUssTUFBTSxlQUFlLEtBQUssTUFBTSxZQUFZO0FBQ25ELGFBQUssTUFBTSxTQUFTO0FBQ3BCLGFBQUssTUFBTSxVQUFVO0FBQ3JCLGNBQU0sT0FBTyxlQUFlLE9BQU8sQ0FBQyxPQUFPLENBQUMsS0FBSyxNQUFNLFVBQVUsRUFBRSxFQUFFLE9BQU8sRUFBRTtBQUM5RSxhQUFLLE1BQU0sWUFDVCxRQUFRLElBQ0oseUhBQ0E7QUFDTixhQUFLLEtBQUssU0FBUyxpQkFBaUI7QUFDcEMsZUFBTztBQUFBLE1BQ1Q7QUFFQSxhQUFPO0FBQUEsSUFDVDtBQUFBLElBRVEsY0FBb0I7QUFDMUIsWUFBTSxPQUFPLGVBQWUsT0FBTyxDQUFDLE9BQU8sQ0FBQyxLQUFLLE1BQU0sVUFBVSxFQUFFLEVBQUUsT0FBTyxFQUFFO0FBQzlFLFdBQUssTUFBTSxRQUFRLEtBQUs7QUFBQSxRQUN0QjtBQUFBLFFBQ0EsS0FBSztBQUFBLFVBQ0gsS0FBSyxNQUFNLGNBQWMsTUFDdkIsT0FBTyxNQUNQLEtBQUssTUFBTSxZQUFZLElBQ3ZCLEtBQUssTUFBTSxnQkFBZ0IsSUFDM0IsS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNLFFBQVE7QUFBQSxRQUNyQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxXQUFXLEtBQWEsT0FBc0I7QUFDcEQsV0FBSyxNQUFNLGNBQWM7QUFDekIsV0FBSyxNQUFNLG1CQUFtQjtBQUFBLElBQ2hDO0FBQUEsRUFDRjs7O0FDN2pCTyxNQUFNLFlBQU4sTUFBZ0I7QUFBQSxJQUNKO0FBQUEsSUFDQTtBQUFBO0FBQUEsSUFHQSxTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsSUFDMUMsZ0JBQWdCLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN4RCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsa0JBQWtCLFNBQVMsZUFBZSxrQkFBa0I7QUFBQTtBQUFBLElBRzVELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxnQkFBZ0IsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3hELFlBQVksU0FBUyxlQUFlLFlBQVk7QUFBQSxJQUNoRCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsaUJBQWlCLFNBQVMsZUFBZSxpQkFBaUI7QUFBQSxJQUMxRCxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGlCQUFpQixTQUFTLGVBQWUsaUJBQWlCO0FBQUEsSUFDMUQsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBO0FBQUEsSUFHNUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxpQkFBaUIsU0FBUyxlQUFlLGtCQUFrQjtBQUFBLElBQzNELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxnQkFBZ0IsU0FBUyxlQUFlLGlCQUFpQjtBQUFBLElBQ3pELGVBQWUsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3ZELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxnQkFBZ0IsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBQ3hELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsYUFBYSxNQUFNLEtBQUssU0FBUyxpQkFBb0MsVUFBVSxDQUFDO0FBQUEsSUFDaEYsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxlQUFlLFNBQVMsZUFBZSxlQUFlO0FBQUEsSUFDdEQsZ0JBQWdCLFNBQVMsZUFBZSxpQkFBaUI7QUFBQSxJQUN6RCxhQUFhLFNBQVMsZUFBZSxhQUFhO0FBQUEsSUFDbEQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELGlCQUFpQixTQUFTLGVBQWUsaUJBQWlCO0FBQUEsSUFDMUQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQTtBQUFBLElBR2xELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUE7QUFBQSxJQUd4RCxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUM5QyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsYUFBYSxTQUFTLGVBQWUsYUFBYTtBQUFBLElBQ2xELGVBQWUsU0FBUyxlQUFlLGVBQWU7QUFBQSxJQUN0RCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBRXZELGVBQThCO0FBQUEsSUFFdEMsWUFBWSxLQUF5QixPQUFxQjtBQUN4RCxXQUFLLE1BQU07QUFDWCxXQUFLLFFBQVE7QUFDYixXQUFLLFdBQVc7QUFDaEIsV0FBSyxJQUFJLEdBQUcsZ0JBQWdCLENBQUMsTUFBTSxLQUFLLE9BQU8sQ0FBQyxDQUFDO0FBQ2pELFdBQUssSUFBSSxHQUFHLFNBQVMsQ0FBQyxRQUFRLEtBQUssTUFBTSxRQUFRLEdBQUcsQ0FBQztBQUNyRCxXQUFLLE9BQU8sS0FBSyxJQUFJLEtBQUs7QUFBQSxJQUM1QjtBQUFBLElBRVEsYUFBbUI7QUFDekIsWUFBTSxTQUFTLE1BQU0sS0FBSyxLQUFLLE1BQU0sY0FBYztBQUVuRCxlQUFTLGVBQWUsV0FBVyxFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDcEUsZUFBTztBQUNQLGFBQUssSUFBSSxVQUFVO0FBQUEsTUFDckIsQ0FBQztBQUVELGVBQVMsZUFBZSxpQkFBaUIsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQzFFLGVBQU87QUFDUCxhQUFLLE1BQU0sUUFBUSxXQUFXO0FBQzlCLGFBQUssYUFBYSxVQUFVLElBQUksU0FBUztBQUFBLE1BQzNDLENBQUM7QUFFRCxlQUFTLGVBQWUsV0FBVyxFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDcEUsZUFBTztBQUNQLGFBQUssTUFBTSxRQUFRLFdBQVc7QUFDOUIsYUFBSyxhQUFhLFVBQVUsSUFBSSxTQUFTO0FBQUEsTUFDM0MsQ0FBQztBQUVELGVBQVMsZUFBZSxpQkFBaUIsRUFBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQzFFLGFBQUssTUFBTSxRQUFRLFdBQVc7QUFDOUIsYUFBSyxhQUFhLFVBQVUsT0FBTyxTQUFTO0FBQUEsTUFDOUMsQ0FBQztBQUVELFdBQUssUUFBUSxpQkFBaUIsU0FBUyxNQUFNO0FBQzNDLGVBQU87QUFDUCxjQUFNLFFBQVEsS0FBSyxNQUFNLFdBQVc7QUFDcEMsYUFBSyxRQUFRLGNBQWMsUUFBUSxXQUFNO0FBQUEsTUFDM0MsQ0FBQztBQUVELGlCQUFXLE9BQU8sS0FBSyxZQUFZO0FBQ2pDLFlBQUksaUJBQWlCLFNBQVMsTUFBTTtBQUNsQyxpQkFBTztBQUNQLGdCQUFNLFFBQVEsSUFBSSxRQUFRO0FBQzFCLGVBQUssSUFBSSxZQUFZLEtBQUssSUFBSSxNQUFNLGtCQUFrQixLQUFLO0FBQUEsUUFDN0QsQ0FBQztBQUFBLE1BQ0g7QUFFQSxXQUFLLGFBQWEsaUJBQWlCLFNBQVMsTUFBTTtBQUNoRCxlQUFPO0FBQ1AsYUFBSyxJQUFJLGtCQUFrQixLQUFLLElBQUksTUFBTSxnQkFBZ0I7QUFBQSxNQUM1RCxDQUFDO0FBRUQsV0FBSyxTQUFTLGlCQUFpQixTQUFTLE1BQU07QUFDNUMsZUFBTztBQUNQLGFBQUssSUFBSSxjQUFjLEtBQUssSUFBSSxNQUFNLGdCQUFnQjtBQUFBLE1BQ3hELENBQUM7QUFFRCxXQUFLLGFBQWEsaUJBQWlCLFNBQVMsTUFBTTtBQUNoRCxlQUFPO0FBQ1AsYUFBSyxJQUFJLGtCQUFrQixLQUFLLElBQUksTUFBTSxnQkFBZ0I7QUFBQSxNQUM1RCxDQUFDO0FBRUQsV0FBSyxjQUFjLGlCQUFpQixTQUFTLE1BQU07QUFDakQsZUFBTztBQUNQLGFBQUssSUFBSSxZQUFZLEtBQUssSUFBSSxNQUFNLGdCQUFnQjtBQUFBLE1BQ3RELENBQUM7QUFFRCxXQUFLLFdBQVcsaUJBQWlCLFNBQVMsTUFBTTtBQUM5QyxlQUFPO0FBQ1AsYUFBSyxJQUFJLGdCQUFnQixLQUFLLElBQUksTUFBTSxnQkFBZ0I7QUFBQSxNQUMxRCxDQUFDO0FBRUQsV0FBSyxVQUFVLGlCQUFpQixTQUFTLE1BQU07QUFDN0MsZUFBTztBQUNQLGFBQUssSUFBSSxjQUFjO0FBQUEsTUFDekIsQ0FBQztBQUVELFdBQUssZUFBZSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2xELGVBQU87QUFDUCxhQUFLLElBQUksbUJBQW1CO0FBQUEsTUFDOUIsQ0FBQztBQUVELFdBQUssV0FBVyxpQkFBaUIsU0FBUyxNQUFNO0FBQzlDLGVBQU87QUFDUCxhQUFLLElBQUksY0FBYztBQUFBLE1BQ3pCLENBQUM7QUFFRCxlQUFTLGVBQWUsYUFBYSxFQUFHLGlCQUFpQixTQUFTLE1BQU07QUFDdEUsZUFBTztBQUNQLGFBQUssSUFBSSxRQUFRO0FBQUEsTUFDbkIsQ0FBQztBQUdELGFBQU8saUJBQWlCLFdBQVcsQ0FBQyxNQUFNO0FBQ3hDLFlBQUksRUFBRSxRQUFRLFlBQVksS0FBSyxhQUFhLFVBQVUsU0FBUyxTQUFTLEdBQUc7QUFDekUsZUFBSyxhQUFhLFVBQVUsT0FBTyxTQUFTO0FBQUEsUUFDOUM7QUFBQSxNQUNGLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFTyxPQUFPLE9BQTRCO0FBQ3hDLFlBQU0sWUFBWSxNQUFNLFdBQVc7QUFDbkMsV0FBSyxhQUFhLFVBQVUsT0FBTyxXQUFXLE1BQU0sV0FBVyxPQUFPO0FBQ3RFLFdBQUssT0FBTyxVQUFVLE9BQU8sV0FBVyxhQUFhLE1BQU0sV0FBVyxVQUFVO0FBQ2hGLFdBQUssY0FBYyxVQUFVLE9BQU8sV0FBVyxTQUFTO0FBQ3hELFdBQUssZ0JBQWdCLFVBQVUsT0FBTyxXQUFXLE1BQU0sV0FBVyxVQUFVO0FBRzVFLFdBQUssVUFBVSxjQUFjLEdBQUcsTUFBTSxVQUFVLElBQUksTUFBTSxJQUFJO0FBQzlELFdBQUssUUFBUSxjQUFjLFVBQVUsS0FBSyxJQUFJLE1BQU0sY0FBYyxHQUFHLE1BQU0sVUFBVSxDQUFDLE9BQU8sTUFBTSxVQUFVO0FBRTdHLFdBQUssWUFBWSxjQUFjLEdBQUcsTUFBTSxRQUFRO0FBQ2hELFlBQU0sV0FBVyxLQUFLLElBQUksS0FBSyxLQUFLLElBQUksR0FBSSxNQUFNLFdBQVcsTUFBTyxHQUFHLENBQUM7QUFDeEUsV0FBSyxZQUFZLE1BQU0sUUFBUSxHQUFHLFFBQVE7QUFDMUMsV0FBSyxZQUFZLE1BQU0sa0JBQ3JCLE1BQU0sV0FBVyxLQUFLLFlBQVksTUFBTSxXQUFXLE1BQU0sWUFBWTtBQUN2RSxXQUFLLGNBQWMsVUFBVSxPQUFPLFVBQVUsTUFBTSxXQUFXLEVBQUU7QUFFakUsV0FBSyxVQUFVLGNBQWMsR0FBRyxNQUFNLGFBQWE7QUFDbkQsV0FBSyxVQUFVLE1BQU0sUUFBUSxHQUFHLE1BQU0sYUFBYTtBQUNuRCxXQUFLLFVBQVUsTUFBTSxrQkFDbkIsTUFBTSxnQkFBZ0IsS0FBSyxZQUFZLE1BQU0sZ0JBQWdCLEtBQUssWUFBWTtBQUNoRixXQUFLLFlBQVksVUFBVSxPQUFPLFVBQVUsTUFBTSxnQkFBZ0IsRUFBRTtBQUVwRSxXQUFLLGFBQWEsY0FBYyxHQUFHLE1BQU0sU0FBUztBQUNsRCxXQUFLLGFBQWEsTUFBTSxRQUFRLEdBQUcsTUFBTSxTQUFTO0FBQ2xELFdBQUssYUFBYSxNQUFNLGtCQUN0QixNQUFNLGFBQWEsS0FBSyxZQUFZLE1BQU0sYUFBYSxLQUFLLFlBQVk7QUFDMUUsV0FBSyxlQUFlLFVBQVUsT0FBTyxVQUFVLE1BQU0sYUFBYSxFQUFFO0FBRXBFLFdBQUssYUFBYSxjQUFjLEdBQUcsTUFBTSxTQUFTO0FBQ2xELFdBQUssYUFBYSxNQUFNLFFBQVEsR0FBRyxNQUFNLFNBQVM7QUFDbEQsV0FBSyxhQUFhLE1BQU0sa0JBQ3RCLE1BQU0sYUFBYSxLQUFLLFlBQVksTUFBTSxhQUFhLEtBQUssWUFBWTtBQUMxRSxXQUFLLGVBQWUsVUFBVSxPQUFPLFVBQVUsTUFBTSxhQUFhLEVBQUU7QUFHcEUsV0FBSyxVQUFVLGNBQWMsTUFBTTtBQUNuQyxXQUFLLFVBQVUsVUFBVSxPQUFPLFNBQVMsTUFBTSxnQkFBZ0I7QUFHL0QsWUFBTSxJQUFJLE1BQU0sVUFBVSxNQUFNLGdCQUFnQjtBQUNoRCxXQUFLLFNBQVMsY0FBYyxFQUFFO0FBQzlCLFdBQUssUUFBUSxjQUFjLEVBQUU7QUFFN0IsV0FBSyxXQUFXLGNBQWMsRUFBRSxVQUFVLG9CQUFvQjtBQUM5RCxXQUFLLFdBQVcsWUFBWSxlQUFlLEVBQUUsVUFBVSxVQUFVLE9BQU87QUFFeEUsV0FBSyxZQUFZLGNBQWMsR0FBRyxFQUFFLE9BQU87QUFDM0MsV0FBSyxlQUFlLE1BQU0sUUFBUSxHQUFHLEVBQUUsT0FBTztBQUM5QyxXQUFLLGVBQWUsTUFBTSxrQkFDeEIsRUFBRSxXQUFXLEtBQUssWUFBWSxFQUFFLFdBQVcsS0FBSyxZQUFZO0FBRTlELFdBQUssV0FBVyxjQUFjLEdBQUcsRUFBRSxNQUFNO0FBQ3pDLFdBQUssY0FBYyxNQUFNLFFBQVEsR0FBRyxFQUFFLE1BQU07QUFDNUMsV0FBSyxjQUFjLE1BQU0sa0JBQ3ZCLEVBQUUsVUFBVSxLQUFLLFlBQVksRUFBRSxVQUFVLEtBQUssWUFBWTtBQUU1RCxZQUFNLFdBQVcsS0FBSyxJQUFJLG9CQUFvQixDQUFDO0FBQy9DLFdBQUssYUFBYSxjQUFjLEVBQUUsVUFDOUIsd0JBQ0EsY0FBYyxRQUFRO0FBRTFCLFlBQU0sYUFBYSxFQUFFLFNBQVMsV0FBVyxVQUFVLFlBQVksUUFBUSxnQkFBZ0I7QUFDdkYsV0FBSyxTQUFTLGNBQWMsV0FBVyxFQUFFLGFBQWE7QUFDdEQsV0FBSyxTQUFTLFlBQVksWUFBWSxFQUFFLGFBQWE7QUFFckQsV0FBSyxjQUFjLE1BQU0sVUFBVSxFQUFFLFVBQVUsU0FBUztBQUN4RCxXQUFLLGNBQWMsTUFBTSxVQUFVLEVBQUUsVUFBVSxVQUFVO0FBRXpELGlCQUFXLE9BQU8sS0FBSyxZQUFZO0FBQ2pDLFlBQUksVUFBVSxPQUFPLFVBQVUsSUFBSSxRQUFRLFFBQVEsRUFBRSxRQUFRO0FBQUEsTUFDL0Q7QUFFQSxZQUFNLFNBQVMsUUFBUSxNQUFNLFlBQVk7QUFDekMsV0FBSyxhQUFhLFdBQVcsVUFBVSxFQUFFLHdCQUF3QixNQUFNLFdBQVc7QUFDbEYsV0FBSyxTQUFTLFdBQVcsVUFBVSxFQUFFLG9CQUFvQixNQUFNLFdBQVc7QUFDMUUsV0FBSyxhQUFhLFdBQVcsVUFBVSxNQUFNLFdBQVc7QUFDeEQsV0FBSyxjQUFjLFdBQVcsVUFBVSxNQUFNLFdBQVc7QUFDekQsV0FBSyxXQUFXLFdBQVcsVUFBVSxNQUFNLFdBQVc7QUFDdEQsV0FBSyxVQUFVLFdBQVcsVUFBVSxNQUFNLHFCQUFxQixNQUFNLGlCQUFpQjtBQUN0RixXQUFLLGVBQWUsV0FBVyxVQUFVLE1BQU0seUJBQXlCLE1BQU0sV0FBVztBQUN6RixXQUFLLFdBQVcsV0FBVztBQUUzQixZQUFNLE9BQU8sS0FBSyxJQUFJLHNCQUFzQjtBQUM1QyxZQUFNLE9BQU8sS0FBSyxPQUFPLElBQUksTUFBTTtBQUNuQyxXQUFLLFdBQVcsY0FBYyxHQUFHLElBQUksR0FBRyxLQUFLLEdBQUc7QUFDaEQsV0FBSyxXQUFXLFlBQVksZUFBZSxLQUFLLE9BQU8sSUFBSSxRQUFRLEtBQUs7QUFHeEUsVUFBSSxNQUFNLGdCQUFnQixXQUFXO0FBQ25DLGFBQUssY0FBYyxVQUFVLElBQUksU0FBUztBQUMxQyxZQUFJLEtBQUssaUJBQWlCLE1BQU0sYUFBYSxJQUFJO0FBQy9DLGVBQUssZUFBZSxNQUFNLGFBQWE7QUFDdkMsZUFBSyxhQUFhLGNBQWMsNEJBQXVCLE1BQU0sVUFBVSxJQUFJLE1BQU0sSUFBSTtBQUNyRixlQUFLLFlBQVksY0FBYyxNQUFNLGFBQWE7QUFDbEQsZUFBSyxXQUFXLGNBQWMsTUFBTSxhQUFhO0FBQ2pELGVBQUssY0FBYyxZQUFZO0FBQy9CLGdCQUFNLGFBQWEsUUFBUSxRQUFRLENBQUMsUUFBUSxRQUFRO0FBQ2xELGtCQUFNLE1BQU0sU0FBUyxjQUFjLFFBQVE7QUFDM0MsZ0JBQUksWUFBWTtBQUNoQixnQkFBSSxZQUFZLDhCQUE4QixPQUFPLEtBQUssa0NBQWtDLE9BQU8sYUFBYTtBQUNoSCxnQkFBSSxpQkFBaUIsU0FBUyxNQUFNLEtBQUssSUFBSSxhQUFhLEdBQUcsQ0FBQztBQUM5RCxpQkFBSyxjQUFjLFlBQVksR0FBRztBQUFBLFVBQ3BDLENBQUM7QUFBQSxRQUNIO0FBQUEsTUFDRixPQUFPO0FBQ0wsYUFBSyxlQUFlO0FBQ3BCLGFBQUssY0FBYyxVQUFVLE9BQU8sU0FBUztBQUFBLE1BQy9DO0FBR0EsVUFBSSxNQUFNLFdBQVcsWUFBWTtBQUMvQixjQUFNLE9BQU8sZUFBZSxPQUFPLENBQUMsT0FBTyxDQUFDLE1BQU0sVUFBVSxFQUFFLEVBQUUsT0FBTyxFQUFFO0FBQ3pFLGFBQUssUUFBUSxNQUFNLE1BQU0sVUFDckIsc0NBQ0E7QUFDSixhQUFLLFVBQVUsY0FBYyxNQUFNLFVBQy9CLDZCQUNBO0FBQ0osYUFBSyxTQUFTLGNBQWMsTUFBTSxVQUM5QixvQkFDQTtBQUNKLGFBQUssUUFBUSxjQUFjLE1BQU07QUFDakMsYUFBSyxXQUFXLGNBQWMsR0FBRyxNQUFNLFdBQVcsTUFBTSxNQUFNLFVBQVU7QUFDeEUsYUFBSyxhQUFhLGNBQWMsR0FBRyxJQUFJO0FBQ3ZDLGFBQUssVUFBVSxjQUFjLEdBQUcsTUFBTSxhQUFhO0FBQ25ELGFBQUssU0FBUyxjQUFjLEdBQUcsTUFBTSxLQUFLO0FBQUEsTUFDNUM7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FUM1NBLGlCQUFlLFlBQTJCO0FBQ3hDLFFBQUksU0FBUyxTQUFTLFNBQVMsTUFBTSxPQUFPO0FBQzFDLFVBQUk7QUFDRixjQUFNLFNBQVMsTUFBTTtBQUFBLE1BQ3ZCLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUVBLFVBQU0sTUFBTSxJQUFJLG1CQUFtQjtBQUNuQyxVQUFNLFFBQVEsSUFBSSxhQUFhO0FBQy9CLFVBQU0sV0FBVyxJQUFJLFNBQVM7QUFDOUIsYUFBUyxjQUFjLEdBQUc7QUFFMUIsVUFBTSxhQUFhLElBQUksZUFBQUMsUUFBTyxLQUFLO0FBQUEsTUFDakMsTUFBTSxlQUFBQSxRQUFPO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixpQkFBaUI7QUFBQSxNQUNqQixPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLE9BQU8sT0FBTztBQUFBLFFBQ2QsUUFBUSxPQUFPO0FBQUEsTUFDakI7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLFdBQVc7QUFBQSxRQUNYLGNBQWM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsT0FBTyxDQUFDLFFBQVE7QUFBQSxJQUNsQixDQUFDO0FBR0QsZUFBVyxPQUFPLEtBQUssU0FBUyxNQUFNO0FBQ3BDLFlBQU0sU0FBUyxXQUFXO0FBQzFCLFVBQUksUUFBUTtBQUNWLGVBQU8saUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDakQsWUFBRSxlQUFlO0FBQUEsUUFDbkIsQ0FBQztBQUFBLE1BQ0g7QUFBQSxJQUNGLENBQUM7QUFHRCxRQUFJLFVBQVUsS0FBSyxLQUFLO0FBR3hCLFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsY0FBTSxJQUFJLElBQUk7QUFDZCxjQUFNLGVBQWUsZUFBZSxPQUFPLENBQUMsT0FBTyxFQUFFLFVBQVUsRUFBRSxFQUFFLE9BQU8sRUFBRTtBQUM1RSxlQUFPO0FBQUEsVUFDTCxRQUFRLEVBQUU7QUFBQSxVQUNWLE9BQU8sRUFBRTtBQUFBLFVBQ1QsT0FBTyxFQUFFO0FBQUEsVUFDVCxhQUFhLEVBQUU7QUFBQSxVQUNmLFVBQVUsRUFBRTtBQUFBLFVBQ1osZUFBZSxFQUFFO0FBQUEsVUFDakIsV0FBVyxFQUFFO0FBQUEsVUFDYixXQUFXLEVBQUU7QUFBQSxVQUNiLGtCQUFrQixFQUFFO0FBQUEsVUFDcEI7QUFBQSxVQUNBLGlCQUFpQixRQUFRLEVBQUUsWUFBWTtBQUFBLFVBQ3ZDLFFBQVEsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsUUFDdkI7QUFBQSxNQUNGO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBRW5CLGNBQU0sU0FBUyxLQUFLLElBQUksR0FBRyxLQUFLLE1BQU0sVUFBVSxFQUFFLENBQUM7QUFDbkQsaUJBQVMsSUFBSSxHQUFHLElBQUksUUFBUSxLQUFLO0FBQy9CLG1CQUFTLE9BQU8sSUFBSSxPQUFPLEtBQUs7QUFBQSxRQUNsQztBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixtQkFBVyxNQUFNLE1BQU0sVUFBVTtBQUFBLE1BQ25DO0FBQUEsTUFDQSxTQUFTO0FBQ1AsbUJBQVcsTUFBTSxPQUFPLFVBQVU7QUFBQSxNQUNwQztBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksVUFBVTtBQUFBLE1BQ2hCO0FBQUEsTUFDQSxlQUFlLElBQWdCO0FBQzdCLFlBQUksZUFBZSxFQUFFO0FBQUEsTUFDdkI7QUFBQSxNQUNBLGdCQUFnQjtBQUNkLFlBQUksY0FBYztBQUFBLE1BQ3BCO0FBQUEsTUFDQSxnQkFBZ0I7QUFDZCxZQUFJLGNBQWM7QUFBQSxNQUNwQjtBQUFBLE1BQ0EscUJBQXFCO0FBQ25CLFlBQUksbUJBQW1CO0FBQUEsTUFDekI7QUFBQSxNQUNBLGFBQWEsT0FBZTtBQUMxQixZQUFJLGFBQWEsS0FBSztBQUFBLE1BQ3hCO0FBQUEsTUFDQSxVQUFVO0FBQ1IsWUFBSSxRQUFRO0FBQUEsTUFDZDtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxVQUFVOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgImNsYW1wIiwgIlBoYXNlciJdCn0K
