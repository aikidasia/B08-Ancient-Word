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

  // ../tmp/pf-build-phaser-shim-vQVoaO/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-vQVoaO/phaser-global-shim.cjs"(exports, module) {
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

  // ../home/sandbox/node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/historicalData.ts
  var TOTAL_MONTHS = 51;
  var SECONDS_PER_MONTH = 3.4;
  var EMERGENCY_GRAIN_COST = 120;
  var EMERGENCY_GRAIN_YIELD = 2.6;
  var INITIAL_POPULATION = 1e5;
  var INITIAL_TREASURY = 480;
  var INITIAL_GRAIN = 6;
  var MONTH_NAMES = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  function formatSimDate(monthIndex) {
    const baseMonths = 1347 * 12 + 9;
    const total = baseMonths + Math.floor(monthIndex);
    const year = Math.floor(total / 12);
    const month = total % 12;
    return `${MONTH_NAMES[month]} ${year}`;
  }
  var VENICE_POS = { nx: 0.215, ny: 0.085 };
  var SMUGGLER_WAYPOINTS = [
    { nx: 0.395, ny: 0.34 },
    { nx: 0.348, ny: 0.228 },
    { nx: 0.292, ny: 0.145 },
    { nx: 0.246, ny: 0.098 },
    { nx: 0.215, ny: 0.085 }
  ];
  function createInitialPorts() {
    return {
      venice: {
        id: "venice",
        name: "Venice",
        region: "Adriatic Lagoon",
        nx: 0.215,
        ny: 0.085,
        routeType: "grain",
        plagueOnsetMonth: 99,
        plaguePeakMonth: 99,
        plagueIntensity: 0,
        waypoints: [{ nx: 0.215, ny: 0.085 }]
      },
      caffa: {
        id: "caffa",
        name: "Caffa",
        region: "Black Sea",
        nx: 0.845,
        ny: 0.082,
        routeType: "grain",
        plagueOnsetMonth: 0,
        plaguePeakMonth: 4,
        plagueIntensity: 0.65,
        waypoints: [
          { nx: 0.845, ny: 0.082 },
          { nx: 0.735, ny: 0.205 },
          { nx: 0.675, ny: 0.305 },
          { nx: 0.585, ny: 0.425 },
          { nx: 0.535, ny: 0.565 },
          { nx: 0.445, ny: 0.545 },
          { nx: 0.385, ny: 0.365 },
          { nx: 0.315, ny: 0.225 },
          { nx: 0.215, ny: 0.085 }
        ]
      },
      constantinople: {
        id: "constantinople",
        name: "Constantinople",
        region: "Bosporus",
        nx: 0.675,
        ny: 0.305,
        routeType: "silk",
        plagueOnsetMonth: 2,
        plaguePeakMonth: 8,
        plagueIntensity: 0.18,
        waypoints: [
          { nx: 0.675, ny: 0.305 },
          { nx: 0.585, ny: 0.425 },
          { nx: 0.535, ny: 0.565 },
          { nx: 0.445, ny: 0.545 },
          { nx: 0.385, ny: 0.365 },
          { nx: 0.315, ny: 0.225 },
          { nx: 0.215, ny: 0.085 }
        ]
      },
      alexandria: {
        id: "alexandria",
        name: "Alexandria",
        region: "Nile Delta",
        nx: 0.735,
        ny: 0.895,
        routeType: "silk",
        plagueOnsetMonth: 5,
        plaguePeakMonth: 13,
        plagueIntensity: 0,
        waypoints: [
          { nx: 0.735, ny: 0.895 },
          { nx: 0.64, ny: 0.725 },
          { nx: 0.525, ny: 0.68 },
          { nx: 0.435, ny: 0.585 },
          { nx: 0.385, ny: 0.365 },
          { nx: 0.315, ny: 0.225 },
          { nx: 0.215, ny: 0.085 }
        ]
      },
      ragusa: {
        id: "ragusa",
        name: "Ragusa",
        region: "Dalmatia",
        nx: 0.365,
        ny: 0.255,
        routeType: "grain",
        plagueOnsetMonth: 8,
        plaguePeakMonth: 16,
        plagueIntensity: 0,
        waypoints: [
          { nx: 0.365, ny: 0.255 },
          { nx: 0.305, ny: 0.195 },
          { nx: 0.215, ny: 0.085 }
        ]
      },
      genoa: {
        id: "genoa",
        name: "Genoa",
        region: "Ligurian Sea",
        nx: 0.115,
        ny: 0.145,
        routeType: "silk",
        plagueOnsetMonth: 4,
        plaguePeakMonth: 11,
        plagueIntensity: 0.05,
        waypoints: [
          { nx: 0.115, ny: 0.145 },
          { nx: 0.155, ny: 0.34 },
          { nx: 0.225, ny: 0.46 },
          { nx: 0.335, ny: 0.52 },
          { nx: 0.385, ny: 0.38 },
          { nx: 0.315, ny: 0.225 },
          { nx: 0.215, ny: 0.085 }
        ]
      }
    };
  }
  var QUARANTINE_CONFIG = {
    open: {
      label: "Open Port",
      holdDays: 0,
      tariffMult: 1,
      transmissionMult: 1,
      smugglerPressure: 0.12
    },
    inspect14: {
      label: "14-Day Inspection",
      holdDays: 14,
      tariffMult: 0.72,
      transmissionMult: 0.42,
      smugglerPressure: 0.34
    },
    quarantina40: {
      label: "40-Day Quarantina",
      holdDays: 40,
      tariffMult: 0.38,
      transmissionMult: 0.1,
      smugglerPressure: 0.65
    }
  };
  var LABOR_CONFIG = {
    feudal: {
      label: "Feudal Dues",
      cashCostFactor: 0.35,
      harvestRetention: 0.45
    },
    mixed: {
      label: "Mixed Charter",
      cashCostFactor: 0.75,
      harvestRetention: 0.78
    },
    wages: {
      label: "Cash Wages",
      cashCostFactor: 1.18,
      harvestRetention: 1.05
    }
  };
  var SHIP_NAMES = [
    "San Marco",
    "Santa Maria",
    "Leone d\u2019Oro",
    "Stella Maris",
    "La Contarina",
    "San Giorgio",
    "La Dandola",
    "San Nicolo",
    "Il Doge",
    "La Morosina",
    "Santa Chiara",
    "San Pietro"
  ];
  var SMUGGLER_NAMES = [
    "Unmarked Fusta",
    "Night Lateen",
    "Istrian Contraband",
    "Dark Skiff",
    "Black-Sail Galley"
  ];
  var CLEAN_RUMORS = [
    "Crew appears vigorous; dry grain hold and clean bill of health.",
    "Harbor notary stamped healthy departure; no fever logged aboard.",
    "Sailed with fair wind; merchants report calm markets at origin.",
    "Oarsmen accounted for on muster roll; no sickness observed."
  ];
  var INFECTED_RUMORS = [
    "Two sailors taken with dark swellings off the Peloponnese.",
    "Rats spotted swarming the grain sacks during the night watch.",
    "Captain insists the fever was mere sea-ague, yet three berths lie empty.",
    "Harbor pilots report bodies cast overboard outside the Bosporus.",
    "Cargo smells of vinegar smoke; crew avoids inspection rail."
  ];
  var HISTORICAL_DISPATCHES = [
    {
      month: 0,
      text: "Ships from Caffa bring dark rumors of pestilence across the Black Sea.",
      severity: "plague"
    },
    {
      month: 4,
      text: "Pestilence reaches Genoa and Constantinople; Venetian Council weighs port closures.",
      severity: "plague"
    },
    {
      month: 9,
      text: "Alexandria and Ragusa report steep mortality. Smugglers prowl the Dalmatian islands.",
      severity: "plague"
    },
    {
      month: 16,
      text: "Labor Shortage \u2014 Surviving farmhands refuse unpaid feudal dues and demand silver wages.",
      severity: "economic"
    },
    {
      month: 26,
      text: "Artisans and vineyard laborers bargain across estate borders as wages surge.",
      severity: "economic"
    },
    {
      month: 38,
      text: "The great wave recedes in the eastern sea, leaving a transformed wage economy.",
      severity: "info"
    }
  ];

  // src/sim/simulation.ts
  var ORIGIN_PORTS = [
    "caffa",
    "constantinople",
    "alexandria",
    "ragusa",
    "genoa"
  ];
  function samplePolyline(points, t) {
    if (points.length <= 1) {
      return { nx: points[0].nx, ny: points[0].ny, heading: 0 };
    }
    const clamped = Math.max(0, Math.min(1, t));
    const segLengths = [];
    let total = 0;
    for (let i = 0; i < points.length - 1; i++) {
      const dx = points[i + 1].nx - points[i].nx;
      const dy = points[i + 1].ny - points[i].ny;
      const len = Math.hypot(dx, dy);
      segLengths.push(len);
      total += len;
    }
    if (total <= 1e-5) {
      return { nx: points[0].nx, ny: points[0].ny, heading: 0 };
    }
    let dist = clamped * total;
    for (let i = 0; i < segLengths.length; i++) {
      const len = segLengths[i];
      if (dist <= len || i === segLengths.length - 1) {
        const localT = len > 0 ? Math.min(1, Math.max(0, dist / len)) : 0;
        const a = points[i];
        const b = points[i + 1];
        return {
          nx: a.nx + (b.nx - a.nx) * localT,
          ny: a.ny + (b.ny - a.ny) * localT,
          heading: Math.atan2(b.ny - a.ny, b.nx - a.nx)
        };
      }
      dist -= len;
    }
    const last = points[points.length - 1];
    return { nx: last.nx, ny: last.ny, heading: 0 };
  }
  var QuarantinaSim = class extends eventemitter3_default {
    screen = "title";
    speed = 1;
    monthFloat = 0;
    lastRecordedMonth = -1;
    population = INITIAL_POPULATION;
    mortalityTotal = 0;
    infectionRate = 0;
    // 0..100
    treasury = INITIAL_TREASURY;
    grainMonths = INITIAL_GRAIN;
    wageIndex = 100;
    laborPoolPct = 100;
    unrest = 0;
    quarantinePolicy = "open";
    laborPolicy = "feudal";
    selectedShipId = null;
    ports = createInitialPorts();
    ships = [];
    history = [];
    chronicle = [];
    victory = false;
    endReason = "";
    smugglersIntercepted = 0;
    shipsCleared = 0;
    outbreakSlips = 0;
    rngState = 13471351;
    nextShipId = 1;
    shipSpawnCooldown = 0.6;
    smugglerCooldown = 3.2;
    triggeredDispatches = /* @__PURE__ */ new Set();
    constructor() {
      super();
      this.reset(false);
    }
    rand() {
      let t = this.rngState += 1831565813;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
    reset(startPlaying) {
      this.screen = startPlaying ? "playing" : "title";
      this.speed = 1;
      this.monthFloat = 0;
      this.lastRecordedMonth = -1;
      this.population = INITIAL_POPULATION;
      this.mortalityTotal = 0;
      this.infectionRate = 0;
      this.treasury = INITIAL_TREASURY;
      this.grainMonths = INITIAL_GRAIN;
      this.wageIndex = 100;
      this.laborPoolPct = 100;
      this.unrest = 0;
      this.quarantinePolicy = "open";
      this.laborPolicy = "feudal";
      this.selectedShipId = null;
      this.ports = createInitialPorts();
      this.ships = [];
      this.history = [];
      this.chronicle = [];
      this.victory = false;
      this.endReason = "";
      this.smugglersIntercepted = 0;
      this.shipsCleared = 0;
      this.outbreakSlips = 0;
      this.rngState = 13471351;
      this.nextShipId = 1;
      this.shipSpawnCooldown = 0.35;
      this.smugglerCooldown = 3.6;
      this.triggeredDispatches.clear();
      this.recordHistoryPoint(0);
      this.triggerDispatches(0);
      this.spawnMerchantShip("caffa", 0.32);
      this.spawnMerchantShip("ragusa", 0.18);
      this.emit("stateChanged");
    }
    startGame() {
      if (this.screen === "title") {
        this.screen = "playing";
        this.speed = 1;
        this.emit("stateChanged");
      } else if (this.screen === "gameover") {
        this.reset(true);
      }
    }
    setSpeed(speed) {
      this.speed = speed;
      this.emit("stateChanged");
    }
    setQuarantinePolicy(policy) {
      if (this.quarantinePolicy === policy) return;
      this.quarantinePolicy = policy;
      this.emit("event", {
        type: "policy_changed",
        message: `Port Decree updated: ${QUARANTINE_CONFIG[policy].label}`
      });
      this.emit("stateChanged");
    }
    setLaborPolicy(policy) {
      if (this.laborPolicy === policy) return;
      this.laborPolicy = policy;
      this.emit("event", {
        type: "policy_changed",
        message: `Estate Charter set: ${LABOR_CONFIG[policy].label}`
      });
      this.emit("stateChanged");
    }
    buyEmergencyGrain() {
      if (this.screen !== "playing") return false;
      if (this.treasury < EMERGENCY_GRAIN_COST) return false;
      this.treasury -= EMERGENCY_GRAIN_COST;
      this.grainMonths = Math.min(12, this.grainMonths + EMERGENCY_GRAIN_YIELD);
      this.addChronicle(
        `Imported clean northern grain (+${EMERGENCY_GRAIN_YIELD.toFixed(1)} mo) for ${EMERGENCY_GRAIN_COST} Ducats.`,
        "economic"
      );
      this.emit("event", {
        type: "emergency_grain",
        message: `Emergency grain convoy arrived (+${EMERGENCY_GRAIN_YIELD.toFixed(1)} mo)`,
        nx: VENICE_POS.nx,
        ny: VENICE_POS.ny,
        positive: true
      });
      this.emit("stateChanged");
      return true;
    }
    selectShip(shipId) {
      this.selectedShipId = shipId;
      this.emit("stateChanged");
    }
    getShipById(shipId) {
      if (shipId === null) return void 0;
      return this.ships.find((s) => s.id === shipId);
    }
    issueShipOrder(shipId, order) {
      const ship = this.getShipById(shipId);
      if (!ship) return;
      if (ship.isSmuggler) {
        this.interceptSmuggler(shipId);
        return;
      }
      ship.order = order;
      if (order === "turnaway") {
        ship.status = "turned_away";
        this.addChronicle(`Turned away ${ship.name} (${this.ports[ship.origin].name}) from the lagoon.`, "info");
        this.selectedShipId = null;
      } else if (ship.status === "quarantined") {
        if (order === "admit") {
          ship.holdDaysRemaining = 0;
          this.clearShipIntoVenice(ship, "open");
        } else if (order === "hold14") {
          ship.holdDaysRemaining = Math.min(ship.holdDaysRemaining, 14);
        } else if (order === "hold40") {
          ship.holdDaysRemaining = Math.max(ship.holdDaysRemaining, 40);
        }
      }
      this.emit("event", { type: "policy_changed" });
      this.emit("stateChanged");
    }
    interceptSmuggler(shipId) {
      const ship = this.getShipById(shipId);
      if (!ship || !ship.isSmuggler || ship.status !== "sailing") return false;
      ship.status = "intercepted";
      this.smugglersIntercepted += 1;
      const reward = 35;
      this.treasury += reward;
      this.addChronicle(
        `Harbor patrol intercepted ${ship.name}; seized contraband (+${reward} Ducats).`,
        "info"
      );
      this.emit("event", {
        type: "smuggler_intercepted",
        message: `Smuggler intercepted! (+${reward} Ducats)`,
        nx: ship.nx,
        ny: ship.ny,
        value: reward,
        positive: true
      });
      if (this.selectedShipId === shipId) {
        this.selectedShipId = null;
      }
      this.emit("stateChanged");
      return true;
    }
    getMonthlyPayroll() {
      const laborCfg = LABOR_CONFIG[this.laborPolicy];
      const baseEstateCost = 36;
      const wageFactor = this.wageIndex / 100;
      return Math.round(baseEstateCost * wageFactor * laborCfg.cashCostFactor);
    }
    getMonthlyLocalHarvest() {
      const laborCfg = LABOR_CONFIG[this.laborPolicy];
      const scarcity = Math.max(0, 1 - this.laborPoolPct / 100);
      let retention = laborCfg.harvestRetention;
      if (this.laborPolicy === "feudal") {
        retention = Math.max(0.22, 0.92 - scarcity * 1.35);
      } else if (this.laborPolicy === "mixed") {
        retention = Math.max(0.55, 0.96 - scarcity * 0.55);
      } else {
        retention = Math.min(1.08, 1 - scarcity * 0.15);
      }
      return Number((0.88 * (this.laborPoolPct / 100) * retention).toFixed(2));
    }
    getSmugglerThreatLabel() {
      const activeSmugglers = this.ships.filter((s) => s.isSmuggler && s.status === "sailing").length;
      if (activeSmugglers > 0) return `Active (${activeSmugglers})`;
      if (this.quarantinePolicy === "quarantina40") return "High";
      if (this.quarantinePolicy === "inspect14") return "Moderate";
      return "Low";
    }
    step(dtSeconds) {
      if (this.screen !== "playing" || this.speed === 0) return;
      const maxChunk = 0.25;
      let remaining = dtSeconds * this.speed;
      while (remaining > 1e-4) {
        const chunk = Math.min(maxChunk, remaining);
        this.stepChunk(chunk);
        remaining -= chunk;
        if (this.screen !== "playing") break;
      }
    }
    stepChunk(dtSec) {
      const dtMonths = dtSec / SECONDS_PER_MONTH;
      const dtDays = dtMonths * 30;
      this.monthFloat += dtMonths;
      this.updatePortPlagueWaves();
      this.shipSpawnCooldown -= dtMonths;
      if (this.shipSpawnCooldown <= 0) {
        const activeMerchants = this.ships.filter((s) => !s.isSmuggler && s.status === "sailing").length;
        if (activeMerchants < 5) {
          const origin = ORIGIN_PORTS[Math.floor(this.rand() * ORIGIN_PORTS.length)];
          this.spawnMerchantShip(origin, 0);
        }
        this.shipSpawnCooldown = 0.72 + this.rand() * 0.55;
      }
      const qCfg = QUARANTINE_CONFIG[this.quarantinePolicy];
      this.smugglerCooldown -= dtMonths * (0.65 + qCfg.smugglerPressure);
      if (this.smugglerCooldown <= 0 && this.monthFloat >= 1.5 && this.monthFloat < 44) {
        const activeSmugglers = this.ships.filter((s) => s.isSmuggler && s.status === "sailing").length;
        if (activeSmugglers < 2) {
          this.spawnSmugglerBoat();
        }
        this.smugglerCooldown = 3.1 + this.rand() * 2.4;
      }
      for (const ship of this.ships) {
        if (ship.status === "sailing") {
          ship.progress += ship.speed * dtMonths;
          const pts = ship.isSmuggler ? SMUGGLER_WAYPOINTS : this.ports[ship.origin].waypoints;
          const pos = samplePolyline(pts, Math.min(1, ship.progress));
          ship.nx = pos.nx;
          ship.ny = pos.ny;
          ship.heading = pos.heading;
          if (ship.progress >= 1) {
            if (ship.isSmuggler) {
              this.handleSmugglerArrival(ship);
            } else {
              this.handleMerchantArrival(ship);
            }
          }
        } else if (ship.status === "quarantined") {
          ship.holdDaysRemaining -= dtDays;
          const angle = this.monthFloat * 1.4 + ship.id * 1.7;
          ship.nx = VENICE_POS.nx + Math.cos(angle) * 0.022;
          ship.ny = VENICE_POS.ny + 0.026 + Math.sin(angle) * 0.015;
          if (ship.holdDaysRemaining <= 0) {
            const effPolicy = ship.order === "hold40" ? "quarantina40" : ship.order === "hold14" ? "inspect14" : this.quarantinePolicy;
            this.clearShipIntoVenice(ship, effPolicy);
          }
        }
      }
      this.ships = this.ships.filter(
        (s) => s.status === "sailing" || s.status === "quarantined"
      );
      if (this.selectedShipId !== null && !this.getShipById(this.selectedShipId)) {
        this.selectedShipId = null;
      }
      this.updateCityEconomyAndHealth(dtMonths);
      const wholeMonth = Math.floor(this.monthFloat);
      if (wholeMonth > this.lastRecordedMonth) {
        this.recordHistoryPoint(wholeMonth);
        this.triggerDispatches(wholeMonth);
      }
      this.checkEndConditions();
      this.emit("stateChanged");
    }
    updatePortPlagueWaves() {
      const m = this.monthFloat;
      for (const pid of ORIGIN_PORTS) {
        const p = this.ports[pid];
        if (m < p.plagueOnsetMonth) {
          p.plagueIntensity = 0;
        } else {
          const distFromPeak = Math.abs(m - p.plaguePeakMonth);
          const width = m < p.plaguePeakMonth ? 5.5 : 15;
          const wave = Math.exp(-(distFromPeak * distFromPeak) / (2 * width * width));
          p.plagueIntensity = Math.max(0.04, Math.min(1, wave * 0.95));
        }
      }
    }
    spawnMerchantShip(origin, initialProgress) {
      const port = this.ports[origin];
      const cargoRoll = this.rand();
      let cargo = port.routeType === "grain" ? "grain" : "silk";
      if (cargoRoll > 0.62) {
        cargo = port.routeType === "grain" ? "spices" : "grain";
      }
      const tariffValue = cargo === "silk" ? 58 + Math.floor(this.rand() * 32) : cargo === "spices" ? 50 + Math.floor(this.rand() * 26) : 30 + Math.floor(this.rand() * 18);
      const grainYield = cargo === "grain" ? Number((0.62 + this.rand() * 0.42).toFixed(2)) : 0.08;
      const infectChance = Math.min(0.88, port.plagueIntensity * 0.85);
      const infected = this.rand() < infectChance;
      const infectionLoad = infected ? 0.35 + port.plagueIntensity * 0.55 : 0;
      const rumorPool = infected ? this.rand() < 0.82 ? INFECTED_RUMORS : CLEAN_RUMORS : this.rand() < 0.9 ? CLEAN_RUMORS : INFECTED_RUMORS;
      const rumor = rumorPool[Math.floor(this.rand() * rumorPool.length)];
      const pos = samplePolyline(port.waypoints, initialProgress);
      const ship = {
        id: this.nextShipId++,
        name: SHIP_NAMES[Math.floor(this.rand() * SHIP_NAMES.length)],
        origin,
        cargo,
        tariffValue,
        grainYield,
        isSmuggler: false,
        infected,
        infectionLoad,
        rumor,
        progress: initialProgress,
        speed: 0.24 + this.rand() * 0.08,
        status: "sailing",
        holdDaysRemaining: 0,
        order: "auto",
        nx: pos.nx,
        ny: pos.ny,
        heading: pos.heading
      };
      this.ships.push(ship);
      this.emit("event", { type: "ship_spawned" });
    }
    spawnSmugglerBoat() {
      const pos = samplePolyline(SMUGGLER_WAYPOINTS, 0);
      const ship = {
        id: this.nextShipId++,
        name: SMUGGLER_NAMES[Math.floor(this.rand() * SMUGGLER_NAMES.length)],
        origin: "ragusa",
        cargo: "silk",
        tariffValue: 0,
        grainYield: 0,
        isSmuggler: true,
        infected: true,
        infectionLoad: 0.72,
        rumor: "Running dark without lantern or notary seal along the Dalmatian reefs.",
        progress: 0,
        speed: 0.36 + this.rand() * 0.08,
        status: "sailing",
        holdDaysRemaining: 0,
        order: "auto",
        nx: pos.nx,
        ny: pos.ny,
        heading: pos.heading
      };
      this.ships.push(ship);
      this.emit("event", {
        type: "ship_spawned",
        message: "Unmarked smuggler vessel sighted near the Adriatic reefs!",
        nx: pos.nx,
        ny: pos.ny
      });
    }
    handleMerchantArrival(ship) {
      let effPolicy = this.quarantinePolicy;
      if (ship.order === "admit") effPolicy = "open";
      else if (ship.order === "hold14") effPolicy = "inspect14";
      else if (ship.order === "hold40") effPolicy = "quarantina40";
      else if (ship.order === "turnaway") {
        ship.status = "turned_away";
        return;
      }
      const qCfg = QUARANTINE_CONFIG[effPolicy];
      if (qCfg.holdDays > 0) {
        ship.status = "quarantined";
        ship.holdDaysRemaining = qCfg.holdDays;
        this.emit("event", {
          type: "ship_quarantined",
          nx: VENICE_POS.nx,
          ny: VENICE_POS.ny
        });
      } else {
        this.clearShipIntoVenice(ship, "open");
      }
    }
    clearShipIntoVenice(ship, effPolicy) {
      ship.status = "cleared";
      this.shipsCleared += 1;
      const qCfg = QUARANTINE_CONFIG[effPolicy];
      const earned = Math.round(ship.tariffValue * qCfg.tariffMult);
      this.treasury += earned;
      this.grainMonths = Math.min(12, this.grainMonths + ship.grainYield);
      if (ship.infected) {
        const slipRisk = ship.infectionLoad * qCfg.transmissionMult;
        if (this.rand() < slipRisk) {
          const spike = 3.2 + ship.infectionLoad * 6.5 * qCfg.transmissionMult;
          this.infectionRate = Math.min(45, this.infectionRate + spike);
          this.outbreakSlips += 1;
          this.addChronicle(
            `Contagion slipped past harbor watch from ${ship.name} (${this.ports[ship.origin].name}).`,
            "plague"
          );
          this.emit("event", {
            type: "outbreak_slip",
            message: `Plague outbreak slipped ashore from ${ship.name}!`,
            nx: VENICE_POS.nx,
            ny: VENICE_POS.ny,
            positive: false
          });
          return;
        }
      }
      this.emit("event", {
        type: "ship_cleared",
        message: `${ship.name} cleared (+${earned} Ducats)`,
        nx: VENICE_POS.nx,
        ny: VENICE_POS.ny,
        value: earned,
        positive: true
      });
    }
    handleSmugglerArrival(ship) {
      ship.status = "cleared";
      this.outbreakSlips += 1;
      const spike = 6.5 + this.rand() * 4.5;
      this.infectionRate = Math.min(48, this.infectionRate + spike);
      this.addChronicle(
        `Illicit smuggler (${ship.name}) slipped past checkpoints\u2014rats and fever spread through the docks!`,
        "plague"
      );
      this.emit("event", {
        type: "smuggler_landed",
        message: "Smuggler slipped past checkpoints! Rodent scuttles echo in the warehouse district.",
        nx: VENICE_POS.nx,
        ny: VENICE_POS.ny,
        positive: false
      });
    }
    updateCityEconomyAndHealth(dtMonths) {
      const decayRate = this.quarantinePolicy === "quarantina40" ? 3.8 : this.quarantinePolicy === "inspect14" ? 2.7 : 1.7;
      if (this.infectionRate > 0) {
        const deaths = this.population * (this.infectionRate / 100) * 0.16 * dtMonths;
        this.population = Math.max(0, this.population - deaths);
        this.mortalityTotal += deaths;
        this.infectionRate = Math.max(0, this.infectionRate - decayRate * dtMonths);
      }
      const localHarvest = this.getMonthlyLocalHarvest();
      const consumption = 1.05 * (0.45 + 0.55 * (this.population / INITIAL_POPULATION));
      this.grainMonths = Math.max(0, Math.min(12, this.grainMonths + (localHarvest - consumption) * dtMonths));
      if (this.grainMonths <= 0.05) {
        const famineDeaths = this.population * 0.045 * dtMonths;
        this.population = Math.max(0, this.population - famineDeaths);
        this.mortalityTotal += famineDeaths;
      }
      this.laborPoolPct = Math.max(10, Math.min(100, this.population / INITIAL_POPULATION * 100));
      const scarcityRatio = (100 - this.laborPoolPct) / 100;
      const targetWage = 100 + scarcityRatio * 215 + (this.monthFloat > 15 ? 12 : 0);
      this.wageIndex += (targetWage - this.wageIndex) * Math.min(1, dtMonths * 1.4);
      const payroll = this.getMonthlyPayroll();
      const civicTax = 26 * (this.population / INITIAL_POPULATION);
      this.treasury += (civicTax - payroll) * dtMonths;
    }
    recordHistoryPoint(monthIdx) {
      this.lastRecordedMonth = monthIdx;
      this.history.push({
        monthIndex: monthIdx,
        label: formatSimDate(monthIdx),
        population: Math.round(this.population),
        wageIndex: Math.round(this.wageIndex),
        treasury: Math.round(this.treasury),
        infectionRate: Number(this.infectionRate.toFixed(1))
      });
    }
    triggerDispatches(monthIdx) {
      for (const d of HISTORICAL_DISPATCHES) {
        if (monthIdx >= d.month && !this.triggeredDispatches.has(d.month)) {
          this.triggeredDispatches.add(d.month);
          this.addChronicle(d.text, d.severity);
          if (monthIdx > 0) {
            this.emit("event", {
              type: "chronicle",
              message: d.text,
              positive: d.severity !== "plague"
            });
          }
        }
      }
    }
    addChronicle(text, severity) {
      this.chronicle.unshift({
        dateLabel: formatSimDate(this.monthFloat),
        text,
        severity
      });
      if (this.chronicle.length > 24) {
        this.chronicle.length = 24;
      }
    }
    checkEndConditions() {
      if (this.population < 3e4) {
        this.screen = "gameover";
        this.victory = false;
        this.endReason = "Venice\u2019s population fell below 30,000. Without laborers or merchants, the Serenissima could no longer sustain its lagoon.";
        this.emit("event", { type: "gameover", message: this.endReason, positive: false });
        return;
      }
      if (this.treasury < -300) {
        this.screen = "gameover";
        this.victory = false;
        this.endReason = "The Venetian treasury collapsed into insolvency below \u2212300 Ducats, halting both grain imports and harbor patrols.";
        this.emit("event", { type: "gameover", message: this.endReason, positive: false });
        return;
      }
      if (this.monthFloat >= TOTAL_MONTHS) {
        this.screen = "gameover";
        this.victory = true;
        this.endReason = "By January 1352, the great pestilence has receded. Your quarantines preserved the city, and Venice enters a new era of wage labor.";
        this.emit("event", { type: "gameover", message: this.endReason, positive: true });
      }
    }
    getPublicState() {
      const score = Math.max(
        0,
        Math.round(
          this.population * 0.04 + Math.max(0, this.treasury) * 2 + this.smugglersIntercepted * 120 + Math.floor(this.monthFloat) * 25
        )
      );
      const lives = Math.max(0, Math.min(3, Math.ceil((this.population - 3e4) / 23334)));
      return {
        screen: this.screen,
        score,
        lives,
        monthIndex: Math.floor(this.monthFloat),
        dateLabel: formatSimDate(this.monthFloat),
        population: Math.round(this.population),
        initialPopulation: INITIAL_POPULATION,
        mortalityTotal: Math.round(this.mortalityTotal),
        infectionRate: Number(this.infectionRate.toFixed(1)),
        treasury: Math.round(this.treasury),
        grainMonths: Number(this.grainMonths.toFixed(1)),
        wageIndex: Math.round(this.wageIndex),
        laborPoolPct: Math.round(this.laborPoolPct),
        quarantinePolicy: this.quarantinePolicy,
        laborPolicy: this.laborPolicy,
        speed: this.speed,
        selectedShipId: this.selectedShipId,
        victory: this.victory,
        endReason: this.endReason,
        shipsActive: this.ships.length,
        smugglersIntercepted: this.smugglersIntercepted,
        player: {
          x: VENICE_POS.nx,
          y: VENICE_POS.ny,
          quarantinePolicy: this.quarantinePolicy,
          laborPolicy: this.laborPolicy
        }
      };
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

  // src/audio/soundManager.ts
  var SoundManager = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.32,
        sfxVolume: 0.65,
        muteStorageKey: "quarantina_muted_v1",
        defaultSfxMinGapMs: 70
      });
    }
    async preload() {
      if (this.loaded) return;
      await this.audio.load({
        bgm: "assets/audio/bgm_venice.mp3",
        quill: "assets/audio/quill_click.wav",
        bell: "assets/audio/harbor_bell.wav",
        coin: "assets/audio/coin_clink.wav",
        scuttle: "assets/audio/rodent_scuttle.wav",
        intercept: "assets/audio/intercept.wav"
      });
      this.loaded = true;
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted && this.loaded) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playQuill() {
      this.audio.playSfx("quill", { volume: 0.55, jitter: 0.06 });
    }
    playBell() {
      this.audio.playSfx("bell", { volume: 0.48, jitter: 0.03, minGapMs: 350 });
    }
    playCoin() {
      this.audio.playSfx("coin", { volume: 0.55, jitter: 0.05 });
    }
    playRodentScuttle() {
      this.audio.playSfx("scuttle", { volume: 0.85, jitter: 0.08, minGapMs: 600 });
    }
    playIntercept() {
      this.audio.playSfx("intercept", { volume: 0.65, jitter: 0.04 });
    }
    toggleMute() {
      const muted = this.audio.toggleMute();
      return muted;
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/scenes/AtlasScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var AtlasScene = class extends import_phaser.default.Scene {
    sim;
    soundMgr;
    mapImage;
    frameGraphics;
    routeGraphics;
    haloGraphics;
    vignetteGraphics;
    legendText;
    portLabels = /* @__PURE__ */ new Map();
    shipSprites = /* @__PURE__ */ new Map();
    callouts = [];
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    pulseTime = 0;
    outbreakFlash = 0;
    onSimEventBound;
    onResizeBound;
    constructor() {
      super({ key: "AtlasScene" });
    }
    attach(sim, soundMgr) {
      this.sim = sim;
      this.soundMgr = soundMgr;
    }
    preload() {
      this.load.image("atlas_map", "assets/backgrounds/mediterranean_atlas.png");
      this.load.image("merchant_ship", "assets/sprites/merchant_ship.png");
      this.load.image("smuggler_boat", "assets/sprites/smuggler_boat.png");
      this.load.image("port_crest", "assets/sprites/port_crest_venice.png");
    }
    create() {
      this.portLabels.clear();
      this.shipSprites.clear();
      this.callouts = [];
      this.pulseTime = 0;
      this.outbreakFlash = 0;
      this.cameras.main.setBackgroundColor("#d6cab2");
      this.mapImage = this.add.image(0, 0, "atlas_map").setOrigin(0, 0).setDepth(0);
      this.frameGraphics = this.add.graphics().setDepth(1);
      this.routeGraphics = this.add.graphics().setDepth(2);
      this.haloGraphics = this.add.graphics().setDepth(3);
      this.vignetteGraphics = this.add.graphics().setDepth(20);
      this.legendText = this.add.text(0, 0, "Ochre: Grain Route   \u2022   Crimson: Silk & Spice Route   \u2022   Tap ships to inspect manifest or intercept smugglers", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        color: "#46382b",
        backgroundColor: "rgba(242, 233, 213, 0.88)",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5, 0).setDepth(6);
      const portIds = Object.keys(this.sim.ports);
      for (const pid of portIds) {
        const p = this.sim.ports[pid];
        const isVenice = pid === "venice";
        const label = this.add.text(0, 0, isVenice ? "VENICE" : p.name, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: isVenice ? "15px" : "13px",
          fontStyle: "bold",
          color: isVenice ? "#7a1f18" : "#2b2118",
          backgroundColor: "rgba(242, 233, 213, 0.86)",
          padding: { x: 5, y: 2 }
        }).setOrigin(0.5, 0).setDepth(6);
        this.portLabels.set(pid, label);
      }
      this.input.on("pointerdown", (_pointer, currentlyOver) => {
        this.soundMgr.unlockAndStartBgm();
        if (currentlyOver.length === 0 && this.sim.selectedShipId !== null) {
          this.sim.selectShip(null);
        }
      });
      this.onSimEventBound = (ev) => this.handleSimEvent(ev);
      this.sim.on("event", this.onSimEventBound);
      this.onResizeBound = (gameSize) => {
        this.layoutMap(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        this.sim.off("event", this.onSimEventBound);
        this.scale.off("resize", this.onResizeBound);
      });
      this.layoutMap(this.scale.width, this.scale.height);
    }
    layoutMap(viewW, viewH) {
      const topPad = viewH > 460 ? 58 : 44;
      const rightPad = viewW > 900 ? 332 : 8;
      const leftPad = viewW > 900 ? 12 : 8;
      const bottomPad = viewH > 460 ? 30 : 12;
      const availW = Math.max(300, viewW - rightPad - leftPad);
      const availH = Math.max(220, viewH - topPad - bottomPad);
      const mapAspect = 2048 / 1024;
      let drawW = availW;
      let drawH = drawW / mapAspect;
      if (drawH > availH) {
        drawH = availH;
        drawW = drawH * mapAspect;
      }
      const offsetX = leftPad + (availW - drawW) * 0.5;
      const offsetY = topPad + (availH - drawH) * 0.5;
      this.mapRect = { x: offsetX, y: offsetY, w: drawW, h: drawH };
      this.mapImage.setPosition(offsetX, offsetY).setDisplaySize(drawW, drawH);
      this.frameGraphics.clear();
      this.frameGraphics.lineStyle(2.5, 6048571, 0.9);
      this.frameGraphics.strokeRect(offsetX - 2, offsetY - 2, drawW + 4, drawH + 4);
      this.frameGraphics.lineStyle(1, 9402972, 0.7);
      this.frameGraphics.strokeRect(offsetX - 6, offsetY - 6, drawW + 12, drawH + 12);
      this.legendText.setPosition(offsetX + drawW * 0.5, offsetY + drawH + 9);
      this.legendText.setVisible(viewH > 450 && drawW > 540);
      for (const [pid, txt] of this.portLabels.entries()) {
        const p = this.sim.ports[pid];
        const pos = this.normToWorld(p.nx, p.ny);
        const yOffset = pid === "alexandria" ? -24 : 11;
        txt.setPosition(pos.x, pos.y + yOffset);
      }
    }
    normToWorld(nx, ny) {
      return {
        x: this.mapRect.x + nx * this.mapRect.w,
        y: this.mapRect.y + ny * this.mapRect.h
      };
    }
    handleSimEvent(ev) {
      if (ev.type === "outbreak_slip" || ev.type === "smuggler_landed") {
        this.outbreakFlash = 1;
        this.soundMgr.playRodentScuttle();
        if (ev.nx !== void 0 && ev.ny !== void 0) {
          this.spawnCallout(ev.nx, ev.ny, "OUTBREAK!", "#8b2e26");
        }
      } else if (ev.type === "smuggler_intercepted") {
        this.soundMgr.playIntercept();
        if (ev.nx !== void 0 && ev.ny !== void 0) {
          this.spawnCallout(ev.nx, ev.ny, `Intercepted +${ev.value ?? 35}d`, "#2f5a3a");
        }
      } else if (ev.type === "ship_cleared") {
        this.soundMgr.playCoin();
        if (ev.nx !== void 0 && ev.ny !== void 0 && ev.value) {
          this.spawnCallout(ev.nx, ev.ny, `+${ev.value} Ducats`, "#6e4c1a");
        }
      } else if (ev.type === "ship_quarantined") {
        this.soundMgr.playBell();
      } else if (ev.type === "emergency_grain") {
        this.soundMgr.playCoin();
        if (ev.nx !== void 0 && ev.ny !== void 0) {
          this.spawnCallout(ev.nx, ev.ny, "+Grain Convoy", "#2f5a3a");
        }
      }
    }
    spawnCallout(nx, ny, label, color) {
      while (this.callouts.length >= 2) {
        const oldest = this.callouts.shift();
        oldest?.text.destroy();
      }
      const pos = this.normToWorld(nx, ny);
      const staggerY = this.callouts.length * 22;
      const txt = this.add.text(pos.x, pos.y - 12 - staggerY, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color,
        backgroundColor: "rgba(246, 238, 220, 0.92)",
        padding: { x: 5, y: 2 }
      }).setOrigin(0.5).setDepth(15);
      this.callouts.push({ text: txt, age: 0, duration: 1.5, startY: pos.y - 12 - staggerY });
    }
    update(_time, delta) {
      const dtSec = Math.min(0.1, delta / 1e3);
      this.pulseTime += dtSec;
      if (this.sim.screen === "playing") {
        this.sim.step(dtSec);
      }
      this.drawRoutesAndHalos();
      this.syncShipSprites();
      this.updateCallouts(dtSec);
      this.drawOutbreakVignette(dtSec);
    }
    drawRoutesAndHalos() {
      const g = this.routeGraphics;
      const h = this.haloGraphics;
      g.clear();
      h.clear();
      const portIds = Object.keys(this.sim.ports);
      for (const pid of portIds) {
        if (pid === "venice") continue;
        const port = this.sim.ports[pid];
        const isGrain = port.routeType === "grain";
        const baseColor = isGrain ? 10119976 : 8074032;
        const pulseAlpha = 0.34 + 0.18 * Math.sin(this.pulseTime * 2.2 + port.plagueOnsetMonth);
        g.lineStyle(2.2, baseColor, pulseAlpha + port.plagueIntensity * 0.25);
        g.beginPath();
        port.waypoints.forEach((wp, idx) => {
          const pt = this.normToWorld(wp.nx, wp.ny);
          if (idx === 0) g.moveTo(pt.x, pt.y);
          else g.lineTo(pt.x, pt.y);
        });
        g.strokePath();
        const beadT = (this.pulseTime * 0.14 + port.plagueOnsetMonth * 0.17) % 1;
        const segIdx = Math.min(
          port.waypoints.length - 2,
          Math.floor(beadT * (port.waypoints.length - 1))
        );
        const localT = beadT * (port.waypoints.length - 1) - segIdx;
        const a = this.normToWorld(port.waypoints[segIdx].nx, port.waypoints[segIdx].ny);
        const b = this.normToWorld(port.waypoints[segIdx + 1].nx, port.waypoints[segIdx + 1].ny);
        g.fillStyle(baseColor, 0.72);
        g.fillCircle(a.x + (b.x - a.x) * localT, a.y + (b.y - a.y) * localT, 3.2);
      }
      g.lineStyle(1.4, 3879210, 0.28);
      for (let i = 0; i < SMUGGLER_WAYPOINTS.length - 1; i++) {
        const a = this.normToWorld(SMUGGLER_WAYPOINTS[i].nx, SMUGGLER_WAYPOINTS[i].ny);
        const b = this.normToWorld(SMUGGLER_WAYPOINTS[i + 1].nx, SMUGGLER_WAYPOINTS[i + 1].ny);
        g.lineBetween(a.x, a.y, b.x, b.y);
      }
      for (const pid of portIds) {
        const p = this.sim.ports[pid];
        const pt = this.normToWorld(p.nx, p.ny);
        if (pid === "venice") {
          const ringColor = this.sim.quarantinePolicy === "quarantina40" ? 9121318 : this.sim.quarantinePolicy === "inspect14" ? 10119976 : 4020805;
          const ringRadius = 15 + Math.sin(this.pulseTime * 3) * 2.5;
          h.lineStyle(2.5, ringColor, 0.85);
          h.strokeCircle(pt.x, pt.y, ringRadius);
          h.fillStyle(9121318, 0.95);
          h.fillCircle(pt.x, pt.y, 5.5);
          h.lineStyle(1.5, 15985366, 0.95);
          h.strokeCircle(pt.x, pt.y, 5.5);
        } else {
          if (p.plagueIntensity > 0.08) {
            const r = 8 + p.plagueIntensity * 18 + Math.sin(this.pulseTime * 3.1 + p.plagueOnsetMonth) * 3.5;
            h.fillStyle(9121318, 0.16 + p.plagueIntensity * 0.22);
            h.fillCircle(pt.x, pt.y, r);
            h.lineStyle(1.5, 9121318, 0.55);
            h.strokeCircle(pt.x, pt.y, r);
          }
          h.fillStyle(3812386, 0.95);
          h.fillCircle(pt.x, pt.y, 4.5);
          h.lineStyle(1.2, 15985366, 0.9);
          h.strokeCircle(pt.x, pt.y, 4.5);
        }
      }
    }
    syncShipSprites() {
      const activeIds = /* @__PURE__ */ new Set();
      const shipScale = Math.max(0.14, Math.min(0.21, this.mapRect.w / 5400));
      for (const ship of this.sim.ships) {
        activeIds.add(ship.id);
        let sprite = this.shipSprites.get(ship.id);
        if (!sprite) {
          const key = ship.isSmuggler ? "smuggler_boat" : "merchant_ship";
          sprite = this.add.image(0, 0, key).setDepth(10);
          sprite.setInteractive({ useHandCursor: true, hitArea: new import_phaser.default.Geom.Circle(128, 128, 128), hitAreaCallback: import_phaser.default.Geom.Circle.Contains });
          const capturedId = ship.id;
          sprite.on("pointerdown", () => {
            this.soundMgr.unlockAndStartBgm();
            const current = this.sim.getShipById(capturedId);
            if (!current) return;
            if (current.isSmuggler) {
              this.sim.interceptSmuggler(capturedId);
            } else {
              this.soundMgr.playQuill();
              this.sim.selectShip(capturedId);
            }
          });
          this.shipSprites.set(ship.id, sprite);
        }
        const pt = this.normToWorld(ship.nx, ship.ny);
        const bob = Math.sin(this.pulseTime * 3.2 + ship.id) * 2.2;
        sprite.setPosition(pt.x, pt.y + bob);
        sprite.setScale(shipScale);
        sprite.setFlipX(Math.cos(ship.heading) < 0);
        if (this.sim.selectedShipId === ship.id) {
          this.haloGraphics.lineStyle(2.4, 2826520, 0.95);
          this.haloGraphics.strokeCircle(pt.x, pt.y + bob, 22);
        } else if (ship.isSmuggler) {
          const pulse = 18 + Math.sin(this.pulseTime * 7) * 4;
          this.haloGraphics.lineStyle(2.2, 9121318, 0.9);
          this.haloGraphics.strokeCircle(pt.x, pt.y + bob, pulse);
        } else if (ship.status === "quarantined") {
          this.haloGraphics.lineStyle(1.8, 10119976, 0.85);
          this.haloGraphics.strokeCircle(pt.x, pt.y + bob, 16);
        }
      }
      for (const [id, sprite] of this.shipSprites.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.shipSprites.delete(id);
        }
      }
    }
    updateCallouts(dtSec) {
      for (let i = this.callouts.length - 1; i >= 0; i--) {
        const c = this.callouts[i];
        c.age += dtSec;
        const t = c.age / c.duration;
        if (t >= 1) {
          c.text.destroy();
          this.callouts.splice(i, 1);
        } else {
          c.text.setY(c.startY - t * 28);
          c.text.setAlpha(1 - t * t);
        }
      }
    }
    drawOutbreakVignette(dtSec) {
      this.vignetteGraphics.clear();
      if (this.outbreakFlash <= 0.01) return;
      this.outbreakFlash = Math.max(0, this.outbreakFlash - dtSec * 0.85);
      const w = this.scale.width;
      const h = this.scale.height;
      this.vignetteGraphics.lineStyle(18, 8135195, this.outbreakFlash * 0.45);
      this.vignetteGraphics.strokeRect(0, 0, w, h);
    }
  };

  // src/ui/hudController.ts
  var HudController = class {
    sim;
    soundMgr;
    hudTop = document.getElementById("hud-top");
    hudBody = document.getElementById("hud-body");
    titleOverlay = document.getElementById("title-overlay");
    gameoverOverlay = document.getElementById("gameover-overlay");
    btnStart = document.getElementById("btn-start");
    btnRestart = document.getElementById("btn-restart");
    statDate = document.getElementById("stat-date");
    statPop = document.getElementById("stat-pop");
    statInf = document.getElementById("stat-inf");
    statCoin = document.getElementById("stat-coin");
    statGrain = document.getElementById("stat-grain");
    statWage = document.getElementById("stat-wage");
    eventBanner = document.getElementById("event-banner");
    manifestCard = document.getElementById("manifest-card");
    manifestName = document.getElementById("manifest-ship-name");
    manifestBadge = document.getElementById("manifest-badge");
    manifestMeta = document.getElementById("manifest-meta");
    manifestRumor = document.getElementById("manifest-rumor");
    manifestActions = document.getElementById("manifest-actions");
    ledgerPanel = document.getElementById("ledger-panel");
    btnLedgerToggle = document.getElementById("btn-ledger-toggle");
    btnEmergencyGrain = document.getElementById("btn-emergency-grain");
    btnMute = document.getElementById("btn-mute");
    kvHeld = document.getElementById("kv-held");
    kvSmugglers = document.getElementById("kv-smugglers");
    kvLabor = document.getElementById("kv-labor");
    kvWageDemand = document.getElementById("kv-wage-demand");
    kvPayroll = document.getElementById("kv-payroll");
    kvHarvest = document.getElementById("kv-harvest");
    atlasChart = document.getElementById("atlas-chart");
    chronicleList = document.getElementById("chronicle-list");
    endSubtitle = document.getElementById("end-subtitle");
    endTitle = document.getElementById("end-title");
    endDesc = document.getElementById("end-desc");
    endSummary = document.getElementById("end-summary");
    bannerTimer = null;
    activeTab = "port";
    lastRenderedManifestId = -1;
    lastHistoryCount = -1;
    constructor(sim, soundMgr) {
      this.sim = sim;
      this.soundMgr = soundMgr;
      this.bindEvents();
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("event", (ev) => this.handleSimEvent(ev));
    }
    setReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Start \u2014 Assume Office";
      this.render();
    }
    bindEvents() {
      const triggerStart = () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playBell();
        this.sim.startGame();
      };
      this.btnStart.addEventListener("click", triggerStart);
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen === "title" && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          triggerStart();
        }
      });
      this.btnRestart.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.soundMgr.playBell();
        this.sim.reset(true);
      });
      [0, 1, 2].forEach((spd) => {
        const btn = document.getElementById(`btn-speed-${spd}`);
        btn?.addEventListener("click", () => {
          this.soundMgr.unlockAndStartBgm();
          this.soundMgr.playQuill();
          this.sim.setSpeed(spd);
        });
      });
      this.btnMute.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        const muted = this.soundMgr.toggleMute();
        this.btnMute.textContent = muted ? "Sound: Off" : "Sound: On";
      });
      this.btnLedgerToggle.addEventListener("click", () => {
        this.soundMgr.playQuill();
        const collapsed = this.ledgerPanel.classList.toggle("collapsed-mobile");
        this.btnLedgerToggle.classList.toggle("active", !collapsed);
      });
      document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.soundMgr.playQuill();
          const tab = btn.dataset.tab;
          this.activeTab = tab;
          document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          document.getElementById("tab-port").classList.toggle("hidden", tab !== "port");
          document.getElementById("tab-wage").classList.toggle("hidden", tab !== "wage");
          document.getElementById("tab-graph").classList.toggle("hidden", tab !== "graph");
          if (tab === "graph") {
            this.renderGraphAndChronicle(true);
          }
        });
      });
      document.querySelectorAll("[data-policy]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.soundMgr.unlockAndStartBgm();
          this.soundMgr.playBell();
          this.sim.setQuarantinePolicy(btn.dataset.policy);
        });
      });
      document.querySelectorAll("[data-labor]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.soundMgr.unlockAndStartBgm();
          this.soundMgr.playQuill();
          this.sim.setLaborPolicy(btn.dataset.labor);
        });
      });
      this.btnEmergencyGrain.addEventListener("click", () => {
        this.soundMgr.unlockAndStartBgm();
        this.sim.buyEmergencyGrain();
      });
    }
    handleSimEvent(ev) {
      if (ev.message && (ev.type === "outbreak_slip" || ev.type === "smuggler_landed" || ev.type === "smuggler_intercepted" || ev.type === "emergency_grain" || ev.type === "policy_changed" || ev.type === "chronicle")) {
        const isPlague = ev.type === "outbreak_slip" || ev.type === "smuggler_landed" || ev.positive === false;
        this.showBanner(ev.message, isPlague);
      }
    }
    showBanner(text, isPlague) {
      this.eventBanner.textContent = text;
      this.eventBanner.classList.toggle("plague", isPlague);
      this.eventBanner.classList.add("visible");
      if (this.bannerTimer !== null) {
        window.clearTimeout(this.bannerTimer);
      }
      this.bannerTimer = window.setTimeout(() => {
        this.eventBanner.classList.remove("visible");
      }, 3400);
    }
    render() {
      const st = this.sim.getPublicState();
      this.titleOverlay.classList.toggle("hidden", st.screen !== "title");
      this.gameoverOverlay.classList.toggle("hidden", st.screen !== "gameover");
      this.hudTop.classList.toggle("hidden", st.screen === "title");
      this.hudBody.classList.toggle("hidden", st.screen !== "playing");
      if (st.screen === "gameover") {
        this.renderGameOver();
      }
      this.statDate.textContent = st.dateLabel;
      this.statPop.textContent = st.population.toLocaleString();
      this.statPop.className = `stat-val ${st.population < 5e4 ? "danger" : st.population < 75e3 ? "warn" : ""}`;
      this.statInf.textContent = `${st.infectionRate.toFixed(1)}%`;
      this.statInf.className = `stat-val ${st.infectionRate >= 8 ? "danger" : st.infectionRate >= 2 ? "warn" : "good"}`;
      this.statCoin.textContent = `${st.treasury}d`;
      this.statCoin.className = `stat-val ${st.treasury < 0 ? "danger" : st.treasury < 140 ? "warn" : ""}`;
      this.statGrain.textContent = `${st.grainMonths.toFixed(1)} mo`;
      this.statGrain.className = `stat-val ${st.grainMonths < 1.5 ? "danger" : st.grainMonths < 3 ? "warn" : "good"}`;
      this.statWage.textContent = `${st.wageIndex}%`;
      this.statWage.className = `stat-val ${st.wageIndex >= 165 ? "danger" : st.wageIndex >= 125 ? "warn" : ""}`;
      [0, 1, 2].forEach((spd) => {
        document.getElementById(`btn-speed-${spd}`)?.classList.toggle("active", st.speed === spd);
      });
      this.btnMute.textContent = this.soundMgr.isMuted() ? "Sound: Off" : "Sound: On";
      document.querySelectorAll("[data-policy]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.policy === st.quarantinePolicy);
      });
      document.querySelectorAll("[data-labor]").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.labor === st.laborPolicy);
      });
      const heldCount = this.sim.ships.filter((s) => s.status === "quarantined").length;
      this.kvHeld.textContent = String(heldCount);
      this.kvSmugglers.textContent = this.sim.getSmugglerThreatLabel();
      this.btnEmergencyGrain.disabled = st.treasury < EMERGENCY_GRAIN_COST;
      this.kvLabor.textContent = `${st.laborPoolPct}%`;
      this.kvWageDemand.textContent = `${st.wageIndex}% of 1347`;
      this.kvPayroll.textContent = `${this.sim.getMonthlyPayroll()} Ducats`;
      this.kvHarvest.textContent = `${this.sim.getMonthlyLocalHarvest().toFixed(2)} mo/mo`;
      this.renderManifest();
      if (this.activeTab === "graph" || this.sim.history.length !== this.lastHistoryCount) {
        this.renderGraphAndChronicle(false);
      }
    }
    renderManifest() {
      const ship = this.sim.getShipById(this.sim.selectedShipId);
      if (!ship) {
        this.manifestCard.classList.add("hidden");
        this.lastRenderedManifestId = null;
        return;
      }
      this.manifestCard.classList.remove("hidden");
      const originPort = this.sim.ports[ship.origin];
      this.manifestName.textContent = ship.name;
      if (ship.isSmuggler) {
        this.manifestBadge.textContent = "Smuggler";
        this.manifestBadge.className = "badge plague";
      } else if (originPort.plagueIntensity >= 0.45) {
        this.manifestBadge.textContent = "High Risk";
        this.manifestBadge.className = "badge plague";
      } else if (originPort.plagueIntensity >= 0.15) {
        this.manifestBadge.textContent = "Watch";
        this.manifestBadge.className = "badge suspect";
      } else {
        this.manifestBadge.textContent = "Clear Port";
        this.manifestBadge.className = "badge clean";
      }
      const cargoCap = ship.cargo.charAt(0).toUpperCase() + ship.cargo.slice(1);
      const holdText = ship.status === "quarantined" ? `<br/><strong>Lazzaretto Hold:</strong> ${Math.ceil(ship.holdDaysRemaining)} days left` : "";
      this.manifestMeta.innerHTML = `
      <strong>Origin:</strong> ${originPort.name} (${originPort.region})<br/>
      <strong>Cargo:</strong> ${cargoCap} &bull; <strong>Tariff:</strong> ${ship.tariffValue}d &bull; <strong>Grain:</strong> +${ship.grainYield.toFixed(1)} mo${holdText}
    `;
      this.manifestRumor.textContent = `\u201C${ship.rumor}\u201D`;
      if (this.lastRenderedManifestId !== ship.id) {
        this.lastRenderedManifestId = ship.id;
        this.manifestActions.innerHTML = "";
        if (ship.isSmuggler) {
          const btn = document.createElement("button");
          btn.className = "btn-ink crimson";
          btn.style.gridColumn = "1 / -1";
          btn.textContent = "Intercept Smuggler (+35d)";
          btn.onclick = () => this.sim.interceptSmuggler(ship.id);
          this.manifestActions.appendChild(btn);
        } else {
          const orders = [
            { label: "Admit Now", order: "admit" },
            { label: "Hold 14d", order: "hold14" },
            { label: "Quarantina 40d", order: "hold40", cls: "crimson" },
            { label: "Turn Away", order: "turnaway" }
          ];
          for (const o of orders) {
            const btn = document.createElement("button");
            btn.className = `btn-ink ${o.cls ?? ""}`;
            btn.textContent = o.label;
            btn.onclick = () => {
              this.soundMgr.playQuill();
              this.sim.issueShipOrder(ship.id, o.order);
            };
            this.manifestActions.appendChild(btn);
          }
        }
      }
    }
    renderGraphAndChronicle(force) {
      if (!force && this.sim.history.length === this.lastHistoryCount) return;
      this.lastHistoryCount = this.sim.history.length;
      const pts = this.sim.history;
      const W = 280;
      const H = 120;
      const padL = 24;
      const padR = 8;
      const padT = 10;
      const padB = 18;
      const plotW = W - padL - padR;
      const plotH = H - padT - padB;
      const maxX = Math.max(12, pts.length - 1);
      const toX = (idx) => padL + idx / maxX * plotW;
      const popPath = pts.map((p, i) => {
        const x = toX(i);
        const y = padT + plotH * (1 - Math.max(0, Math.min(1, p.population / 1e5)));
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(" ");
      const wagePath = pts.map((p, i) => {
        const x = toX(i);
        const norm = Math.max(0, Math.min(1, (p.wageIndex - 80) / 180));
        const y = padT + plotH * (1 - norm);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(" ");
      const coinPath = pts.map((p, i) => {
        const x = toX(i);
        const norm = Math.max(0, Math.min(1, (p.treasury + 200) / 1200));
        const y = padT + plotH * (1 - norm);
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(" ");
      this.atlasChart.innerHTML = `
      <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${H - padB}" stroke="#9f8a69" stroke-width="1"/>
      <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" stroke="#9f8a69" stroke-width="1"/>
      <line x1="${padL}" y1="${padT + plotH * 0.5}" x2="${W - padR}" y2="${padT + plotH * 0.5}" stroke="#9f8a69" stroke-width="0.6" stroke-dasharray="3,3"/>
      <text x="2" y="${padT + 4}" font-size="9" fill="#5c4b3b">100k</text>
      <text x="5" y="${H - padB}" font-size="9" fill="#5c4b3b">0</text>
      <text x="${padL}" y="${H - 4}" font-size="9" fill="#5c4b3b">1347</text>
      <text x="${W - 28}" y="${H - 4}" font-size="9" fill="#5c4b3b">1351</text>
      <path d="${coinPath}" fill="none" stroke="#9a6b28" stroke-width="1.6" stroke-dasharray="3,2"/>
      <path d="${popPath}" fill="none" stroke="#3c4f59" stroke-width="2.2"/>
      <path d="${wagePath}" fill="none" stroke="#8b2e26" stroke-width="2.2"/>
    `;
      this.chronicleList.innerHTML = this.sim.chronicle.slice(0, 8).map(
        (c) => `<li class="${c.severity === "plague" ? "plague" : ""}"><strong>${c.dateLabel}:</strong> ${c.text}</li>`
      ).join("");
    }
    renderGameOver() {
      const st = this.sim.getPublicState();
      this.endSubtitle.textContent = st.victory ? "Venetian Chronicle \u2022 1347\u20131351" : "Ledger Closed Early";
      this.endTitle.textContent = st.victory ? "Venice Endures the Pestilence" : "The Lagoon Falters";
      this.endDesc.textContent = st.endReason;
      this.endSummary.innerHTML = `
      <div class="pillar"><strong>Surviving Population</strong>${st.population.toLocaleString()} / 100,000</div>
      <div class="pillar"><strong>Final Peasant Wage</strong>${st.wageIndex}% of 1347 baseline</div>
      <div class="pillar"><strong>Treasury Balance</strong>${st.treasury} Ducats</div>
      <div class="pillar"><strong>Smugglers Intercepted</strong>${st.smugglersIntercepted} vessels</div>
    `;
    }
  };

  // src/main.ts
  async function bootstrap() {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const sim = new QuarantinaSim();
    const soundMgr = new SoundManager();
    soundMgr.preload().catch(() => {
    });
    const hud = new HudController(sim, soundMgr);
    const atlasScene = new AtlasScene();
    atlasScene.attach(sim, soundMgr);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-root",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#c9beaa",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [atlasScene],
      callbacks: {
        postBoot: () => {
          hud.setReady();
        }
      }
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    window.game = {
      get state() {
        return sim.getPublicState();
      },
      sim(seconds) {
        if (sim.screen === "title") {
          sim.startGame();
        }
        sim.step(seconds);
        hud.render();
      },
      pause() {
        sim.setSpeed(0);
      },
      resume() {
        sim.setSpeed(1);
      },
      setQuarantine(policy) {
        sim.setQuarantinePolicy(policy);
      },
      setLabor(policy) {
        sim.setLaborPolicy(policy);
      },
      buyEmergencyGrain() {
        return sim.buyEmergencyGrain();
      },
      startGame() {
        sim.startGame();
      },
      restartGame() {
        sim.reset(true);
      }
    };
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLXZRVm9hTy9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2hpc3RvcmljYWxEYXRhLnRzIiwgIi4uL3NyYy9zaW0vc2ltdWxhdGlvbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL3NvdW5kTWFuYWdlci50cyIsICIuLi9zcmMvc2NlbmVzL0F0bGFzU2NlbmUudHMiLCAiLi4vc3JjL3VpL2h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IFF1YXJhbnRpbmFTaW0gfSBmcm9tICcuL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4vYXVkaW8vc291bmRNYW5hZ2VyJztcbmltcG9ydCB7IEF0bGFzU2NlbmUgfSBmcm9tICcuL3NjZW5lcy9BdGxhc1NjZW5lJztcbmltcG9ydCB7IEh1ZENvbnRyb2xsZXIgfSBmcm9tICcuL3VpL2h1ZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgTGFib3JQb2xpY3ksIFF1YXJhbnRpbmVQb2xpY3kgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBsb2NhbCBTcGVjdHJhbCBPRkwgZm9udHMgYmVmb3JlIHJlbmRlcmluZyBjYW52YXMgbGFiZWxzXG4gIGlmIChkb2N1bWVudC5mb250cyAmJiBkb2N1bWVudC5mb250cy5yZWFkeSkge1xuICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICB9XG5cbiAgY29uc3Qgc2ltID0gbmV3IFF1YXJhbnRpbmFTaW0oKTtcbiAgY29uc3Qgc291bmRNZ3IgPSBuZXcgU291bmRNYW5hZ2VyKCk7XG4gIHNvdW5kTWdyLnByZWxvYWQoKS5jYXRjaCgoKSA9PiB7XG4gICAgLy8gTm9uLWZhdGFsIGlmIGF1ZGlvIGRlY29kZSBpcyBkZWZlcnJlZCB1bnRpbCBnZXN0dXJlXG4gIH0pO1xuXG4gIGNvbnN0IGh1ZCA9IG5ldyBIdWRDb250cm9sbGVyKHNpbSwgc291bmRNZ3IpO1xuICBjb25zdCBhdGxhc1NjZW5lID0gbmV3IEF0bGFzU2NlbmUoKTtcbiAgYXRsYXNTY2VuZS5hdHRhY2goc2ltLCBzb3VuZE1ncik7XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZSh7XG4gICAgdHlwZTogUGhhc2VyLkFVVE8sXG4gICAgcGFyZW50OiAnZ2FtZS1yb290JyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnI2M5YmVhYScsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW2F0bGFzU2NlbmVdLFxuICAgIGNhbGxiYWNrczoge1xuICAgICAgcG9zdEJvb3Q6ICgpID0+IHtcbiAgICAgICAgaHVkLnNldFJlYWR5KCk7XG4gICAgICB9LFxuICAgIH0sXG4gIH0pO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFB1YmxpY1N0YXRlKCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBpZiAoc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJykge1xuICAgICAgICBzaW0uc3RhcnRHYW1lKCk7XG4gICAgICB9XG4gICAgICBzaW0uc3RlcChzZWNvbmRzKTtcbiAgICAgIGh1ZC5yZW5kZXIoKTtcbiAgICB9LFxuICAgIHBhdXNlKCkge1xuICAgICAgc2ltLnNldFNwZWVkKDApO1xuICAgIH0sXG4gICAgcmVzdW1lKCkge1xuICAgICAgc2ltLnNldFNwZWVkKDEpO1xuICAgIH0sXG4gICAgc2V0UXVhcmFudGluZShwb2xpY3k6IFF1YXJhbnRpbmVQb2xpY3kpIHtcbiAgICAgIHNpbS5zZXRRdWFyYW50aW5lUG9saWN5KHBvbGljeSk7XG4gICAgfSxcbiAgICBzZXRMYWJvcihwb2xpY3k6IExhYm9yUG9saWN5KSB7XG4gICAgICBzaW0uc2V0TGFib3JQb2xpY3kocG9saWN5KTtcbiAgICB9LFxuICAgIGJ1eUVtZXJnZW5jeUdyYWluKCkge1xuICAgICAgcmV0dXJuIHNpbS5idXlFbWVyZ2VuY3lHcmFpbigpO1xuICAgIH0sXG4gICAgc3RhcnRHYW1lKCkge1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH0sXG4gICAgcmVzdGFydEdhbWUoKSB7XG4gICAgICBzaW0ucmVzZXQodHJ1ZSk7XG4gICAgfSxcbiAgfTtcbn1cblxuYm9vdHN0cmFwKCk7XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICcuL2luZGV4LmpzJ1xuXG5leHBvcnQgeyBFdmVudEVtaXR0ZXIgfVxuZXhwb3J0IGRlZmF1bHQgRXZlbnRFbWl0dGVyXG4iLCAiaW1wb3J0IHsgUG9ydElkLCBQb3J0Tm9kZSwgUXVhcmFudGluZVBvbGljeSwgTGFib3JQb2xpY3ksIFdheXBvaW50IH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgVE9UQUxfTU9OVEhTID0gNTE7IC8vIE9jdCAxMzQ3ICgwKSAtPiBKYW4gMTM1MiAoNTEpXG5leHBvcnQgY29uc3QgU0VDT05EU19QRVJfTU9OVEggPSAzLjQ7IC8vIEF0IDF4IHNwZWVkLCBmdWxsIDQteWVhciBjYW1wYWlnbiB+Mi45IG1pblxuZXhwb3J0IGNvbnN0IEVNRVJHRU5DWV9HUkFJTl9DT1NUID0gMTIwO1xuZXhwb3J0IGNvbnN0IEVNRVJHRU5DWV9HUkFJTl9ZSUVMRCA9IDIuNjtcblxuZXhwb3J0IGNvbnN0IElOSVRJQUxfUE9QVUxBVElPTiA9IDEwMDAwMDtcbmV4cG9ydCBjb25zdCBJTklUSUFMX1RSRUFTVVJZID0gNDgwO1xuZXhwb3J0IGNvbnN0IElOSVRJQUxfR1JBSU4gPSA2LjA7XG5cbmV4cG9ydCBjb25zdCBNT05USF9OQU1FUyA9IFtcbiAgJ0phbicsICdGZWInLCAnTWFyJywgJ0FwcicsICdNYXknLCAnSnVuJyxcbiAgJ0p1bCcsICdBdWcnLCAnU2VwJywgJ09jdCcsICdOb3YnLCAnRGVjJyxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBmb3JtYXRTaW1EYXRlKG1vbnRoSW5kZXg6IG51bWJlcik6IHN0cmluZyB7XG4gIGNvbnN0IGJhc2VNb250aHMgPSAxMzQ3ICogMTIgKyA5OyAvLyBPY3QgMTM0N1xuICBjb25zdCB0b3RhbCA9IGJhc2VNb250aHMgKyBNYXRoLmZsb29yKG1vbnRoSW5kZXgpO1xuICBjb25zdCB5ZWFyID0gTWF0aC5mbG9vcih0b3RhbCAvIDEyKTtcbiAgY29uc3QgbW9udGggPSB0b3RhbCAlIDEyO1xuICByZXR1cm4gYCR7TU9OVEhfTkFNRVNbbW9udGhdfSAke3llYXJ9YDtcbn1cblxuZXhwb3J0IGNvbnN0IFZFTklDRV9QT1M6IFdheXBvaW50ID0geyBueDogMC4yMTUsIG55OiAwLjA4NSB9O1xuXG5leHBvcnQgY29uc3QgU01VR0dMRVJfV0FZUE9JTlRTOiBXYXlwb2ludFtdID0gW1xuICB7IG54OiAwLjM5NSwgbnk6IDAuMzQwIH0sXG4gIHsgbng6IDAuMzQ4LCBueTogMC4yMjggfSxcbiAgeyBueDogMC4yOTIsIG55OiAwLjE0NSB9LFxuICB7IG54OiAwLjI0Niwgbnk6IDAuMDk4IH0sXG4gIHsgbng6IDAuMjE1LCBueTogMC4wODUgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsUG9ydHMoKTogUmVjb3JkPFBvcnRJZCwgUG9ydE5vZGU+IHtcbiAgcmV0dXJuIHtcbiAgICB2ZW5pY2U6IHtcbiAgICAgIGlkOiAndmVuaWNlJyxcbiAgICAgIG5hbWU6ICdWZW5pY2UnLFxuICAgICAgcmVnaW9uOiAnQWRyaWF0aWMgTGFnb29uJyxcbiAgICAgIG54OiAwLjIxNSxcbiAgICAgIG55OiAwLjA4NSxcbiAgICAgIHJvdXRlVHlwZTogJ2dyYWluJyxcbiAgICAgIHBsYWd1ZU9uc2V0TW9udGg6IDk5LFxuICAgICAgcGxhZ3VlUGVha01vbnRoOiA5OSxcbiAgICAgIHBsYWd1ZUludGVuc2l0eTogMCxcbiAgICAgIHdheXBvaW50czogW3sgbng6IDAuMjE1LCBueTogMC4wODUgfV0sXG4gICAgfSxcbiAgICBjYWZmYToge1xuICAgICAgaWQ6ICdjYWZmYScsXG4gICAgICBuYW1lOiAnQ2FmZmEnLFxuICAgICAgcmVnaW9uOiAnQmxhY2sgU2VhJyxcbiAgICAgIG54OiAwLjg0NSxcbiAgICAgIG55OiAwLjA4MixcbiAgICAgIHJvdXRlVHlwZTogJ2dyYWluJyxcbiAgICAgIHBsYWd1ZU9uc2V0TW9udGg6IDAsXG4gICAgICBwbGFndWVQZWFrTW9udGg6IDQsXG4gICAgICBwbGFndWVJbnRlbnNpdHk6IDAuNjUsXG4gICAgICB3YXlwb2ludHM6IFtcbiAgICAgICAgeyBueDogMC44NDUsIG55OiAwLjA4MiB9LFxuICAgICAgICB7IG54OiAwLjczNSwgbnk6IDAuMjA1IH0sXG4gICAgICAgIHsgbng6IDAuNjc1LCBueTogMC4zMDUgfSxcbiAgICAgICAgeyBueDogMC41ODUsIG55OiAwLjQyNSB9LFxuICAgICAgICB7IG54OiAwLjUzNSwgbnk6IDAuNTY1IH0sXG4gICAgICAgIHsgbng6IDAuNDQ1LCBueTogMC41NDUgfSxcbiAgICAgICAgeyBueDogMC4zODUsIG55OiAwLjM2NSB9LFxuICAgICAgICB7IG54OiAwLjMxNSwgbnk6IDAuMjI1IH0sXG4gICAgICAgIHsgbng6IDAuMjE1LCBueTogMC4wODUgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICBjb25zdGFudGlub3BsZToge1xuICAgICAgaWQ6ICdjb25zdGFudGlub3BsZScsXG4gICAgICBuYW1lOiAnQ29uc3RhbnRpbm9wbGUnLFxuICAgICAgcmVnaW9uOiAnQm9zcG9ydXMnLFxuICAgICAgbng6IDAuNjc1LFxuICAgICAgbnk6IDAuMzA1LFxuICAgICAgcm91dGVUeXBlOiAnc2lsaycsXG4gICAgICBwbGFndWVPbnNldE1vbnRoOiAyLFxuICAgICAgcGxhZ3VlUGVha01vbnRoOiA4LFxuICAgICAgcGxhZ3VlSW50ZW5zaXR5OiAwLjE4LFxuICAgICAgd2F5cG9pbnRzOiBbXG4gICAgICAgIHsgbng6IDAuNjc1LCBueTogMC4zMDUgfSxcbiAgICAgICAgeyBueDogMC41ODUsIG55OiAwLjQyNSB9LFxuICAgICAgICB7IG54OiAwLjUzNSwgbnk6IDAuNTY1IH0sXG4gICAgICAgIHsgbng6IDAuNDQ1LCBueTogMC41NDUgfSxcbiAgICAgICAgeyBueDogMC4zODUsIG55OiAwLjM2NSB9LFxuICAgICAgICB7IG54OiAwLjMxNSwgbnk6IDAuMjI1IH0sXG4gICAgICAgIHsgbng6IDAuMjE1LCBueTogMC4wODUgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICBhbGV4YW5kcmlhOiB7XG4gICAgICBpZDogJ2FsZXhhbmRyaWEnLFxuICAgICAgbmFtZTogJ0FsZXhhbmRyaWEnLFxuICAgICAgcmVnaW9uOiAnTmlsZSBEZWx0YScsXG4gICAgICBueDogMC43MzUsXG4gICAgICBueTogMC44OTUsXG4gICAgICByb3V0ZVR5cGU6ICdzaWxrJyxcbiAgICAgIHBsYWd1ZU9uc2V0TW9udGg6IDUsXG4gICAgICBwbGFndWVQZWFrTW9udGg6IDEzLFxuICAgICAgcGxhZ3VlSW50ZW5zaXR5OiAwLjAsXG4gICAgICB3YXlwb2ludHM6IFtcbiAgICAgICAgeyBueDogMC43MzUsIG55OiAwLjg5NSB9LFxuICAgICAgICB7IG54OiAwLjY0MCwgbnk6IDAuNzI1IH0sXG4gICAgICAgIHsgbng6IDAuNTI1LCBueTogMC42ODAgfSxcbiAgICAgICAgeyBueDogMC40MzUsIG55OiAwLjU4NSB9LFxuICAgICAgICB7IG54OiAwLjM4NSwgbnk6IDAuMzY1IH0sXG4gICAgICAgIHsgbng6IDAuMzE1LCBueTogMC4yMjUgfSxcbiAgICAgICAgeyBueDogMC4yMTUsIG55OiAwLjA4NSB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHJhZ3VzYToge1xuICAgICAgaWQ6ICdyYWd1c2EnLFxuICAgICAgbmFtZTogJ1JhZ3VzYScsXG4gICAgICByZWdpb246ICdEYWxtYXRpYScsXG4gICAgICBueDogMC4zNjUsXG4gICAgICBueTogMC4yNTUsXG4gICAgICByb3V0ZVR5cGU6ICdncmFpbicsXG4gICAgICBwbGFndWVPbnNldE1vbnRoOiA4LFxuICAgICAgcGxhZ3VlUGVha01vbnRoOiAxNixcbiAgICAgIHBsYWd1ZUludGVuc2l0eTogMC4wLFxuICAgICAgd2F5cG9pbnRzOiBbXG4gICAgICAgIHsgbng6IDAuMzY1LCBueTogMC4yNTUgfSxcbiAgICAgICAgeyBueDogMC4zMDUsIG55OiAwLjE5NSB9LFxuICAgICAgICB7IG54OiAwLjIxNSwgbnk6IDAuMDg1IH0sXG4gICAgICBdLFxuICAgIH0sXG4gICAgZ2Vub2E6IHtcbiAgICAgIGlkOiAnZ2Vub2EnLFxuICAgICAgbmFtZTogJ0dlbm9hJyxcbiAgICAgIHJlZ2lvbjogJ0xpZ3VyaWFuIFNlYScsXG4gICAgICBueDogMC4xMTUsXG4gICAgICBueTogMC4xNDUsXG4gICAgICByb3V0ZVR5cGU6ICdzaWxrJyxcbiAgICAgIHBsYWd1ZU9uc2V0TW9udGg6IDQsXG4gICAgICBwbGFndWVQZWFrTW9udGg6IDExLFxuICAgICAgcGxhZ3VlSW50ZW5zaXR5OiAwLjA1LFxuICAgICAgd2F5cG9pbnRzOiBbXG4gICAgICAgIHsgbng6IDAuMTE1LCBueTogMC4xNDUgfSxcbiAgICAgICAgeyBueDogMC4xNTUsIG55OiAwLjM0MCB9LFxuICAgICAgICB7IG54OiAwLjIyNSwgbnk6IDAuNDYwIH0sXG4gICAgICAgIHsgbng6IDAuMzM1LCBueTogMC41MjAgfSxcbiAgICAgICAgeyBueDogMC4zODUsIG55OiAwLjM4MCB9LFxuICAgICAgICB7IG54OiAwLjMxNSwgbnk6IDAuMjI1IH0sXG4gICAgICAgIHsgbng6IDAuMjE1LCBueTogMC4wODUgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgfTtcbn1cblxuZXhwb3J0IGNvbnN0IFFVQVJBTlRJTkVfQ09ORklHOiBSZWNvcmQ8XG4gIFF1YXJhbnRpbmVQb2xpY3ksXG4gIHtcbiAgICBsYWJlbDogc3RyaW5nO1xuICAgIGhvbGREYXlzOiBudW1iZXI7XG4gICAgdGFyaWZmTXVsdDogbnVtYmVyO1xuICAgIHRyYW5zbWlzc2lvbk11bHQ6IG51bWJlcjtcbiAgICBzbXVnZ2xlclByZXNzdXJlOiBudW1iZXI7XG4gIH1cbj4gPSB7XG4gIG9wZW46IHtcbiAgICBsYWJlbDogJ09wZW4gUG9ydCcsXG4gICAgaG9sZERheXM6IDAsXG4gICAgdGFyaWZmTXVsdDogMS4wLFxuICAgIHRyYW5zbWlzc2lvbk11bHQ6IDEuMCxcbiAgICBzbXVnZ2xlclByZXNzdXJlOiAwLjEyLFxuICB9LFxuICBpbnNwZWN0MTQ6IHtcbiAgICBsYWJlbDogJzE0LURheSBJbnNwZWN0aW9uJyxcbiAgICBob2xkRGF5czogMTQsXG4gICAgdGFyaWZmTXVsdDogMC43MixcbiAgICB0cmFuc21pc3Npb25NdWx0OiAwLjQyLFxuICAgIHNtdWdnbGVyUHJlc3N1cmU6IDAuMzQsXG4gIH0sXG4gIHF1YXJhbnRpbmE0MDoge1xuICAgIGxhYmVsOiAnNDAtRGF5IFF1YXJhbnRpbmEnLFxuICAgIGhvbGREYXlzOiA0MCxcbiAgICB0YXJpZmZNdWx0OiAwLjM4LFxuICAgIHRyYW5zbWlzc2lvbk11bHQ6IDAuMSxcbiAgICBzbXVnZ2xlclByZXNzdXJlOiAwLjY1LFxuICB9LFxufTtcblxuZXhwb3J0IGNvbnN0IExBQk9SX0NPTkZJRzogUmVjb3JkPFxuICBMYWJvclBvbGljeSxcbiAge1xuICAgIGxhYmVsOiBzdHJpbmc7XG4gICAgY2FzaENvc3RGYWN0b3I6IG51bWJlcjtcbiAgICBoYXJ2ZXN0UmV0ZW50aW9uOiBudW1iZXI7XG4gIH1cbj4gPSB7XG4gIGZldWRhbDoge1xuICAgIGxhYmVsOiAnRmV1ZGFsIER1ZXMnLFxuICAgIGNhc2hDb3N0RmFjdG9yOiAwLjM1LFxuICAgIGhhcnZlc3RSZXRlbnRpb246IDAuNDUsXG4gIH0sXG4gIG1peGVkOiB7XG4gICAgbGFiZWw6ICdNaXhlZCBDaGFydGVyJyxcbiAgICBjYXNoQ29zdEZhY3RvcjogMC43NSxcbiAgICBoYXJ2ZXN0UmV0ZW50aW9uOiAwLjc4LFxuICB9LFxuICB3YWdlczoge1xuICAgIGxhYmVsOiAnQ2FzaCBXYWdlcycsXG4gICAgY2FzaENvc3RGYWN0b3I6IDEuMTgsXG4gICAgaGFydmVzdFJldGVudGlvbjogMS4wNSxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBTSElQX05BTUVTID0gW1xuICAnU2FuIE1hcmNvJyxcbiAgJ1NhbnRhIE1hcmlhJyxcbiAgJ0xlb25lIGRcdTIwMTlPcm8nLFxuICAnU3RlbGxhIE1hcmlzJyxcbiAgJ0xhIENvbnRhcmluYScsXG4gICdTYW4gR2lvcmdpbycsXG4gICdMYSBEYW5kb2xhJyxcbiAgJ1NhbiBOaWNvbG8nLFxuICAnSWwgRG9nZScsXG4gICdMYSBNb3Jvc2luYScsXG4gICdTYW50YSBDaGlhcmEnLFxuICAnU2FuIFBpZXRybycsXG5dO1xuXG5leHBvcnQgY29uc3QgU01VR0dMRVJfTkFNRVMgPSBbXG4gICdVbm1hcmtlZCBGdXN0YScsXG4gICdOaWdodCBMYXRlZW4nLFxuICAnSXN0cmlhbiBDb250cmFiYW5kJyxcbiAgJ0RhcmsgU2tpZmYnLFxuICAnQmxhY2stU2FpbCBHYWxsZXknLFxuXTtcblxuZXhwb3J0IGNvbnN0IENMRUFOX1JVTU9SUyA9IFtcbiAgJ0NyZXcgYXBwZWFycyB2aWdvcm91czsgZHJ5IGdyYWluIGhvbGQgYW5kIGNsZWFuIGJpbGwgb2YgaGVhbHRoLicsXG4gICdIYXJib3Igbm90YXJ5IHN0YW1wZWQgaGVhbHRoeSBkZXBhcnR1cmU7IG5vIGZldmVyIGxvZ2dlZCBhYm9hcmQuJyxcbiAgJ1NhaWxlZCB3aXRoIGZhaXIgd2luZDsgbWVyY2hhbnRzIHJlcG9ydCBjYWxtIG1hcmtldHMgYXQgb3JpZ2luLicsXG4gICdPYXJzbWVuIGFjY291bnRlZCBmb3Igb24gbXVzdGVyIHJvbGw7IG5vIHNpY2tuZXNzIG9ic2VydmVkLicsXG5dO1xuXG5leHBvcnQgY29uc3QgSU5GRUNURURfUlVNT1JTID0gW1xuICAnVHdvIHNhaWxvcnMgdGFrZW4gd2l0aCBkYXJrIHN3ZWxsaW5ncyBvZmYgdGhlIFBlbG9wb25uZXNlLicsXG4gICdSYXRzIHNwb3R0ZWQgc3dhcm1pbmcgdGhlIGdyYWluIHNhY2tzIGR1cmluZyB0aGUgbmlnaHQgd2F0Y2guJyxcbiAgJ0NhcHRhaW4gaW5zaXN0cyB0aGUgZmV2ZXIgd2FzIG1lcmUgc2VhLWFndWUsIHlldCB0aHJlZSBiZXJ0aHMgbGllIGVtcHR5LicsXG4gICdIYXJib3IgcGlsb3RzIHJlcG9ydCBib2RpZXMgY2FzdCBvdmVyYm9hcmQgb3V0c2lkZSB0aGUgQm9zcG9ydXMuJyxcbiAgJ0NhcmdvIHNtZWxscyBvZiB2aW5lZ2FyIHNtb2tlOyBjcmV3IGF2b2lkcyBpbnNwZWN0aW9uIHJhaWwuJyxcbl07XG5cbmV4cG9ydCBjb25zdCBISVNUT1JJQ0FMX0RJU1BBVENIRVM6IEFycmF5PHtcbiAgbW9udGg6IG51bWJlcjtcbiAgdGV4dDogc3RyaW5nO1xuICBzZXZlcml0eTogJ2luZm8nIHwgJ3BsYWd1ZScgfCAnZWNvbm9taWMnO1xufT4gPSBbXG4gIHtcbiAgICBtb250aDogMCxcbiAgICB0ZXh0OiAnU2hpcHMgZnJvbSBDYWZmYSBicmluZyBkYXJrIHJ1bW9ycyBvZiBwZXN0aWxlbmNlIGFjcm9zcyB0aGUgQmxhY2sgU2VhLicsXG4gICAgc2V2ZXJpdHk6ICdwbGFndWUnLFxuICB9LFxuICB7XG4gICAgbW9udGg6IDQsXG4gICAgdGV4dDogJ1Blc3RpbGVuY2UgcmVhY2hlcyBHZW5vYSBhbmQgQ29uc3RhbnRpbm9wbGU7IFZlbmV0aWFuIENvdW5jaWwgd2VpZ2hzIHBvcnQgY2xvc3VyZXMuJyxcbiAgICBzZXZlcml0eTogJ3BsYWd1ZScsXG4gIH0sXG4gIHtcbiAgICBtb250aDogOSxcbiAgICB0ZXh0OiAnQWxleGFuZHJpYSBhbmQgUmFndXNhIHJlcG9ydCBzdGVlcCBtb3J0YWxpdHkuIFNtdWdnbGVycyBwcm93bCB0aGUgRGFsbWF0aWFuIGlzbGFuZHMuJyxcbiAgICBzZXZlcml0eTogJ3BsYWd1ZScsXG4gIH0sXG4gIHtcbiAgICBtb250aDogMTYsXG4gICAgdGV4dDogJ0xhYm9yIFNob3J0YWdlIFx1MjAxNCBTdXJ2aXZpbmcgZmFybWhhbmRzIHJlZnVzZSB1bnBhaWQgZmV1ZGFsIGR1ZXMgYW5kIGRlbWFuZCBzaWx2ZXIgd2FnZXMuJyxcbiAgICBzZXZlcml0eTogJ2Vjb25vbWljJyxcbiAgfSxcbiAge1xuICAgIG1vbnRoOiAyNixcbiAgICB0ZXh0OiAnQXJ0aXNhbnMgYW5kIHZpbmV5YXJkIGxhYm9yZXJzIGJhcmdhaW4gYWNyb3NzIGVzdGF0ZSBib3JkZXJzIGFzIHdhZ2VzIHN1cmdlLicsXG4gICAgc2V2ZXJpdHk6ICdlY29ub21pYycsXG4gIH0sXG4gIHtcbiAgICBtb250aDogMzgsXG4gICAgdGV4dDogJ1RoZSBncmVhdCB3YXZlIHJlY2VkZXMgaW4gdGhlIGVhc3Rlcm4gc2VhLCBsZWF2aW5nIGEgdHJhbnNmb3JtZWQgd2FnZSBlY29ub215LicsXG4gICAgc2V2ZXJpdHk6ICdpbmZvJyxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IEV2ZW50RW1pdHRlciBmcm9tICdldmVudGVtaXR0ZXIzJztcbmltcG9ydCB7XG4gIENhcmdvVHlwZSxcbiAgQ2hyb25pY2xlRW50cnksXG4gIEhpc3RvcnlQb2ludCxcbiAgTGFib3JQb2xpY3ksXG4gIFBvcnRJZCxcbiAgUG9ydE5vZGUsXG4gIFB1YmxpY0dhbWVTdGF0ZSxcbiAgUXVhcmFudGluZVBvbGljeSxcbiAgU2NyZWVuU3RhdGUsXG4gIFNoaXBFbnRpdHksXG4gIFNoaXBPcmRlcixcbiAgU2ltRXZlbnQsXG4gIFdheXBvaW50LFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBDTEVBTl9SVU1PUlMsXG4gIGNyZWF0ZUluaXRpYWxQb3J0cyxcbiAgRU1FUkdFTkNZX0dSQUlOX0NPU1QsXG4gIEVNRVJHRU5DWV9HUkFJTl9ZSUVMRCxcbiAgZm9ybWF0U2ltRGF0ZSxcbiAgSElTVE9SSUNBTF9ESVNQQVRDSEVTLFxuICBJTkZFQ1RFRF9SVU1PUlMsXG4gIElOSVRJQUxfR1JBSU4sXG4gIElOSVRJQUxfUE9QVUxBVElPTixcbiAgSU5JVElBTF9UUkVBU1VSWSxcbiAgTEFCT1JfQ09ORklHLFxuICBRVUFSQU5USU5FX0NPTkZJRyxcbiAgU0VDT05EU19QRVJfTU9OVEgsXG4gIFNISVBfTkFNRVMsXG4gIFNNVUdHTEVSX05BTUVTLFxuICBTTVVHR0xFUl9XQVlQT0lOVFMsXG4gIFRPVEFMX01PTlRIUyxcbiAgVkVOSUNFX1BPUyxcbn0gZnJvbSAnLi4vZGF0YS9oaXN0b3JpY2FsRGF0YSc7XG5cbmNvbnN0IE9SSUdJTl9QT1JUUzogUG9ydElkW10gPSBbXG4gICdjYWZmYScsXG4gICdjb25zdGFudGlub3BsZScsXG4gICdhbGV4YW5kcmlhJyxcbiAgJ3JhZ3VzYScsXG4gICdnZW5vYScsXG5dO1xuXG5mdW5jdGlvbiBzYW1wbGVQb2x5bGluZShwb2ludHM6IFdheXBvaW50W10sIHQ6IG51bWJlcik6IHsgbng6IG51bWJlcjsgbnk6IG51bWJlcjsgaGVhZGluZzogbnVtYmVyIH0ge1xuICBpZiAocG9pbnRzLmxlbmd0aCA8PSAxKSB7XG4gICAgcmV0dXJuIHsgbng6IHBvaW50c1swXS5ueCwgbnk6IHBvaW50c1swXS5ueSwgaGVhZGluZzogMCB9O1xuICB9XG4gIGNvbnN0IGNsYW1wZWQgPSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCB0KSk7XG4gIGNvbnN0IHNlZ0xlbmd0aHM6IG51bWJlcltdID0gW107XG4gIGxldCB0b3RhbCA9IDA7XG4gIGZvciAobGV0IGkgPSAwOyBpIDwgcG9pbnRzLmxlbmd0aCAtIDE7IGkrKykge1xuICAgIGNvbnN0IGR4ID0gcG9pbnRzW2kgKyAxXS5ueCAtIHBvaW50c1tpXS5ueDtcbiAgICBjb25zdCBkeSA9IHBvaW50c1tpICsgMV0ubnkgLSBwb2ludHNbaV0ubnk7XG4gICAgY29uc3QgbGVuID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgIHNlZ0xlbmd0aHMucHVzaChsZW4pO1xuICAgIHRvdGFsICs9IGxlbjtcbiAgfVxuICBpZiAodG90YWwgPD0gMC4wMDAwMSkge1xuICAgIHJldHVybiB7IG54OiBwb2ludHNbMF0ubngsIG55OiBwb2ludHNbMF0ubnksIGhlYWRpbmc6IDAgfTtcbiAgfVxuICBsZXQgZGlzdCA9IGNsYW1wZWQgKiB0b3RhbDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBzZWdMZW5ndGhzLmxlbmd0aDsgaSsrKSB7XG4gICAgY29uc3QgbGVuID0gc2VnTGVuZ3Roc1tpXTtcbiAgICBpZiAoZGlzdCA8PSBsZW4gfHwgaSA9PT0gc2VnTGVuZ3Rocy5sZW5ndGggLSAxKSB7XG4gICAgICBjb25zdCBsb2NhbFQgPSBsZW4gPiAwID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgZGlzdCAvIGxlbikpIDogMDtcbiAgICAgIGNvbnN0IGEgPSBwb2ludHNbaV07XG4gICAgICBjb25zdCBiID0gcG9pbnRzW2kgKyAxXTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIG54OiBhLm54ICsgKGIubnggLSBhLm54KSAqIGxvY2FsVCxcbiAgICAgICAgbnk6IGEubnkgKyAoYi5ueSAtIGEubnkpICogbG9jYWxULFxuICAgICAgICBoZWFkaW5nOiBNYXRoLmF0YW4yKGIubnkgLSBhLm55LCBiLm54IC0gYS5ueCksXG4gICAgICB9O1xuICAgIH1cbiAgICBkaXN0IC09IGxlbjtcbiAgfVxuICBjb25zdCBsYXN0ID0gcG9pbnRzW3BvaW50cy5sZW5ndGggLSAxXTtcbiAgcmV0dXJuIHsgbng6IGxhc3QubngsIG55OiBsYXN0Lm55LCBoZWFkaW5nOiAwIH07XG59XG5cbmV4cG9ydCBjbGFzcyBRdWFyYW50aW5hU2ltIGV4dGVuZHMgRXZlbnRFbWl0dGVyPHtcbiAgZXZlbnQ6IChldjogU2ltRXZlbnQpID0+IHZvaWQ7XG4gIHN0YXRlQ2hhbmdlZDogKCkgPT4gdm9pZDtcbn0+IHtcbiAgcHVibGljIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwdWJsaWMgc3BlZWQ6IDAgfCAxIHwgMiA9IDE7XG4gIHB1YmxpYyBtb250aEZsb2F0ID0gMDtcbiAgcHVibGljIGxhc3RSZWNvcmRlZE1vbnRoID0gLTE7XG5cbiAgcHVibGljIHBvcHVsYXRpb24gPSBJTklUSUFMX1BPUFVMQVRJT047XG4gIHB1YmxpYyBtb3J0YWxpdHlUb3RhbCA9IDA7XG4gIHB1YmxpYyBpbmZlY3Rpb25SYXRlID0gMDsgLy8gMC4uMTAwXG4gIHB1YmxpYyB0cmVhc3VyeSA9IElOSVRJQUxfVFJFQVNVUlk7XG4gIHB1YmxpYyBncmFpbk1vbnRocyA9IElOSVRJQUxfR1JBSU47XG4gIHB1YmxpYyB3YWdlSW5kZXggPSAxMDA7XG4gIHB1YmxpYyBsYWJvclBvb2xQY3QgPSAxMDA7XG4gIHB1YmxpYyB1bnJlc3QgPSAwO1xuXG4gIHB1YmxpYyBxdWFyYW50aW5lUG9saWN5OiBRdWFyYW50aW5lUG9saWN5ID0gJ29wZW4nO1xuICBwdWJsaWMgbGFib3JQb2xpY3k6IExhYm9yUG9saWN5ID0gJ2ZldWRhbCc7XG4gIHB1YmxpYyBzZWxlY3RlZFNoaXBJZDogbnVtYmVyIHwgbnVsbCA9IG51bGw7XG5cbiAgcHVibGljIHBvcnRzOiBSZWNvcmQ8UG9ydElkLCBQb3J0Tm9kZT4gPSBjcmVhdGVJbml0aWFsUG9ydHMoKTtcbiAgcHVibGljIHNoaXBzOiBTaGlwRW50aXR5W10gPSBbXTtcbiAgcHVibGljIGhpc3Rvcnk6IEhpc3RvcnlQb2ludFtdID0gW107XG4gIHB1YmxpYyBjaHJvbmljbGU6IENocm9uaWNsZUVudHJ5W10gPSBbXTtcblxuICBwdWJsaWMgdmljdG9yeSA9IGZhbHNlO1xuICBwdWJsaWMgZW5kUmVhc29uID0gJyc7XG4gIHB1YmxpYyBzbXVnZ2xlcnNJbnRlcmNlcHRlZCA9IDA7XG4gIHB1YmxpYyBzaGlwc0NsZWFyZWQgPSAwO1xuICBwdWJsaWMgb3V0YnJlYWtTbGlwcyA9IDA7XG5cbiAgcHJpdmF0ZSBybmdTdGF0ZSA9IDEzNDcxMzUxO1xuICBwcml2YXRlIG5leHRTaGlwSWQgPSAxO1xuICBwcml2YXRlIHNoaXBTcGF3bkNvb2xkb3duID0gMC42O1xuICBwcml2YXRlIHNtdWdnbGVyQ29vbGRvd24gPSAzLjI7XG4gIHByaXZhdGUgdHJpZ2dlcmVkRGlzcGF0Y2hlcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCk7XG4gICAgdGhpcy5yZXNldChmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIHJhbmQoKTogbnVtYmVyIHtcbiAgICAvLyBNdWxiZXJyeTMyIGRldGVybWluaXN0aWMgc3RlcFxuICAgIGxldCB0ID0gKHRoaXMucm5nU3RhdGUgKz0gMHg2ZDJiNzlmNSk7XG4gICAgdCA9IE1hdGguaW11bCh0IF4gKHQgPj4+IDE1KSwgdCB8IDEpO1xuICAgIHQgXj0gdCArIE1hdGguaW11bCh0IF4gKHQgPj4+IDcpLCB0IHwgNjEpO1xuICAgIHJldHVybiAoKHQgXiAodCA+Pj4gMTQpKSA+Pj4gMCkgLyA0Mjk0OTY3Mjk2O1xuICB9XG5cbiAgcHVibGljIHJlc2V0KHN0YXJ0UGxheWluZzogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuID0gc3RhcnRQbGF5aW5nID8gJ3BsYXlpbmcnIDogJ3RpdGxlJztcbiAgICB0aGlzLnNwZWVkID0gMTtcbiAgICB0aGlzLm1vbnRoRmxvYXQgPSAwO1xuICAgIHRoaXMubGFzdFJlY29yZGVkTW9udGggPSAtMTtcblxuICAgIHRoaXMucG9wdWxhdGlvbiA9IElOSVRJQUxfUE9QVUxBVElPTjtcbiAgICB0aGlzLm1vcnRhbGl0eVRvdGFsID0gMDtcbiAgICB0aGlzLmluZmVjdGlvblJhdGUgPSAwO1xuICAgIHRoaXMudHJlYXN1cnkgPSBJTklUSUFMX1RSRUFTVVJZO1xuICAgIHRoaXMuZ3JhaW5Nb250aHMgPSBJTklUSUFMX0dSQUlOO1xuICAgIHRoaXMud2FnZUluZGV4ID0gMTAwO1xuICAgIHRoaXMubGFib3JQb29sUGN0ID0gMTAwO1xuICAgIHRoaXMudW5yZXN0ID0gMDtcblxuICAgIHRoaXMucXVhcmFudGluZVBvbGljeSA9ICdvcGVuJztcbiAgICB0aGlzLmxhYm9yUG9saWN5ID0gJ2ZldWRhbCc7XG4gICAgdGhpcy5zZWxlY3RlZFNoaXBJZCA9IG51bGw7XG5cbiAgICB0aGlzLnBvcnRzID0gY3JlYXRlSW5pdGlhbFBvcnRzKCk7XG4gICAgdGhpcy5zaGlwcyA9IFtdO1xuICAgIHRoaXMuaGlzdG9yeSA9IFtdO1xuICAgIHRoaXMuY2hyb25pY2xlID0gW107XG5cbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmVuZFJlYXNvbiA9ICcnO1xuICAgIHRoaXMuc211Z2dsZXJzSW50ZXJjZXB0ZWQgPSAwO1xuICAgIHRoaXMuc2hpcHNDbGVhcmVkID0gMDtcbiAgICB0aGlzLm91dGJyZWFrU2xpcHMgPSAwO1xuXG4gICAgdGhpcy5ybmdTdGF0ZSA9IDEzNDcxMzUxO1xuICAgIHRoaXMubmV4dFNoaXBJZCA9IDE7XG4gICAgdGhpcy5zaGlwU3Bhd25Db29sZG93biA9IDAuMzU7XG4gICAgdGhpcy5zbXVnZ2xlckNvb2xkb3duID0gMy42O1xuICAgIHRoaXMudHJpZ2dlcmVkRGlzcGF0Y2hlcy5jbGVhcigpO1xuXG4gICAgdGhpcy5yZWNvcmRIaXN0b3J5UG9pbnQoMCk7XG4gICAgdGhpcy50cmlnZ2VyRGlzcGF0Y2hlcygwKTtcblxuICAgIC8vIFNwYXduIDIgaW5pdGlhbCBzaGlwcyBhbHJlYWR5IGVuIHJvdXRlIHNvIHRoZSBhdGxhcyBmZWVscyBhbGl2ZSBpbW1lZGlhdGVseVxuICAgIHRoaXMuc3Bhd25NZXJjaGFudFNoaXAoJ2NhZmZhJywgMC4zMik7XG4gICAgdGhpcy5zcGF3bk1lcmNoYW50U2hpcCgncmFndXNhJywgMC4xOCk7XG5cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHN0YXJ0R2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgICAgdGhpcy5zcGVlZCA9IDE7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVzZXQodHJ1ZSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHNldFNwZWVkKHNwZWVkOiAwIHwgMSB8IDIpOiB2b2lkIHtcbiAgICB0aGlzLnNwZWVkID0gc3BlZWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRRdWFyYW50aW5lUG9saWN5KHBvbGljeTogUXVhcmFudGluZVBvbGljeSk6IHZvaWQge1xuICAgIGlmICh0aGlzLnF1YXJhbnRpbmVQb2xpY3kgPT09IHBvbGljeSkgcmV0dXJuO1xuICAgIHRoaXMucXVhcmFudGluZVBvbGljeSA9IHBvbGljeTtcbiAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgdHlwZTogJ3BvbGljeV9jaGFuZ2VkJyxcbiAgICAgIG1lc3NhZ2U6IGBQb3J0IERlY3JlZSB1cGRhdGVkOiAke1FVQVJBTlRJTkVfQ09ORklHW3BvbGljeV0ubGFiZWx9YCxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIHNldExhYm9yUG9saWN5KHBvbGljeTogTGFib3JQb2xpY3kpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5sYWJvclBvbGljeSA9PT0gcG9saWN5KSByZXR1cm47XG4gICAgdGhpcy5sYWJvclBvbGljeSA9IHBvbGljeTtcbiAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgdHlwZTogJ3BvbGljeV9jaGFuZ2VkJyxcbiAgICAgIG1lc3NhZ2U6IGBFc3RhdGUgQ2hhcnRlciBzZXQ6ICR7TEFCT1JfQ09ORklHW3BvbGljeV0ubGFiZWx9YCxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGJ1eUVtZXJnZW5jeUdyYWluKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPCBFTUVSR0VOQ1lfR1JBSU5fQ09TVCkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMudHJlYXN1cnkgLT0gRU1FUkdFTkNZX0dSQUlOX0NPU1Q7XG4gICAgdGhpcy5ncmFpbk1vbnRocyA9IE1hdGgubWluKDEyLCB0aGlzLmdyYWluTW9udGhzICsgRU1FUkdFTkNZX0dSQUlOX1lJRUxEKTtcbiAgICB0aGlzLmFkZENocm9uaWNsZShcbiAgICAgIGBJbXBvcnRlZCBjbGVhbiBub3J0aGVybiBncmFpbiAoKyR7RU1FUkdFTkNZX0dSQUlOX1lJRUxELnRvRml4ZWQoMSl9IG1vKSBmb3IgJHtFTUVSR0VOQ1lfR1JBSU5fQ09TVH0gRHVjYXRzLmAsXG4gICAgICAnZWNvbm9taWMnXG4gICAgKTtcbiAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgdHlwZTogJ2VtZXJnZW5jeV9ncmFpbicsXG4gICAgICBtZXNzYWdlOiBgRW1lcmdlbmN5IGdyYWluIGNvbnZveSBhcnJpdmVkICgrJHtFTUVSR0VOQ1lfR1JBSU5fWUlFTEQudG9GaXhlZCgxKX0gbW8pYCxcbiAgICAgIG54OiBWRU5JQ0VfUE9TLm54LFxuICAgICAgbnk6IFZFTklDRV9QT1MubnksXG4gICAgICBwb3NpdGl2ZTogdHJ1ZSxcbiAgICB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIHNlbGVjdFNoaXAoc2hpcElkOiBudW1iZXIgfCBudWxsKTogdm9pZCB7XG4gICAgdGhpcy5zZWxlY3RlZFNoaXBJZCA9IHNoaXBJZDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGdldFNoaXBCeUlkKHNoaXBJZDogbnVtYmVyIHwgbnVsbCk6IFNoaXBFbnRpdHkgfCB1bmRlZmluZWQge1xuICAgIGlmIChzaGlwSWQgPT09IG51bGwpIHJldHVybiB1bmRlZmluZWQ7XG4gICAgcmV0dXJuIHRoaXMuc2hpcHMuZmluZCgocykgPT4gcy5pZCA9PT0gc2hpcElkKTtcbiAgfVxuXG4gIHB1YmxpYyBpc3N1ZVNoaXBPcmRlcihzaGlwSWQ6IG51bWJlciwgb3JkZXI6IFNoaXBPcmRlcik6IHZvaWQge1xuICAgIGNvbnN0IHNoaXAgPSB0aGlzLmdldFNoaXBCeUlkKHNoaXBJZCk7XG4gICAgaWYgKCFzaGlwKSByZXR1cm47XG4gICAgaWYgKHNoaXAuaXNTbXVnZ2xlcikge1xuICAgICAgdGhpcy5pbnRlcmNlcHRTbXVnZ2xlcihzaGlwSWQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzaGlwLm9yZGVyID0gb3JkZXI7XG4gICAgaWYgKG9yZGVyID09PSAndHVybmF3YXknKSB7XG4gICAgICBzaGlwLnN0YXR1cyA9ICd0dXJuZWRfYXdheSc7XG4gICAgICB0aGlzLmFkZENocm9uaWNsZShgVHVybmVkIGF3YXkgJHtzaGlwLm5hbWV9ICgke3RoaXMucG9ydHNbc2hpcC5vcmlnaW5dLm5hbWV9KSBmcm9tIHRoZSBsYWdvb24uYCwgJ2luZm8nKTtcbiAgICAgIHRoaXMuc2VsZWN0ZWRTaGlwSWQgPSBudWxsO1xuICAgIH0gZWxzZSBpZiAoc2hpcC5zdGF0dXMgPT09ICdxdWFyYW50aW5lZCcpIHtcbiAgICAgIGlmIChvcmRlciA9PT0gJ2FkbWl0Jykge1xuICAgICAgICBzaGlwLmhvbGREYXlzUmVtYWluaW5nID0gMDtcbiAgICAgICAgdGhpcy5jbGVhclNoaXBJbnRvVmVuaWNlKHNoaXAsICdvcGVuJyk7XG4gICAgICB9IGVsc2UgaWYgKG9yZGVyID09PSAnaG9sZDE0Jykge1xuICAgICAgICBzaGlwLmhvbGREYXlzUmVtYWluaW5nID0gTWF0aC5taW4oc2hpcC5ob2xkRGF5c1JlbWFpbmluZywgMTQpO1xuICAgICAgfSBlbHNlIGlmIChvcmRlciA9PT0gJ2hvbGQ0MCcpIHtcbiAgICAgICAgc2hpcC5ob2xkRGF5c1JlbWFpbmluZyA9IE1hdGgubWF4KHNoaXAuaG9sZERheXNSZW1haW5pbmcsIDQwKTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5lbWl0KCdldmVudCcsIHsgdHlwZTogJ3BvbGljeV9jaGFuZ2VkJyB9KTtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGludGVyY2VwdFNtdWdnbGVyKHNoaXBJZDogbnVtYmVyKTogYm9vbGVhbiB7XG4gICAgY29uc3Qgc2hpcCA9IHRoaXMuZ2V0U2hpcEJ5SWQoc2hpcElkKTtcbiAgICBpZiAoIXNoaXAgfHwgIXNoaXAuaXNTbXVnZ2xlciB8fCBzaGlwLnN0YXR1cyAhPT0gJ3NhaWxpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgc2hpcC5zdGF0dXMgPSAnaW50ZXJjZXB0ZWQnO1xuICAgIHRoaXMuc211Z2dsZXJzSW50ZXJjZXB0ZWQgKz0gMTtcbiAgICBjb25zdCByZXdhcmQgPSAzNTtcbiAgICB0aGlzLnRyZWFzdXJ5ICs9IHJld2FyZDtcbiAgICB0aGlzLmFkZENocm9uaWNsZShcbiAgICAgIGBIYXJib3IgcGF0cm9sIGludGVyY2VwdGVkICR7c2hpcC5uYW1lfTsgc2VpemVkIGNvbnRyYWJhbmQgKCske3Jld2FyZH0gRHVjYXRzKS5gLFxuICAgICAgJ2luZm8nXG4gICAgKTtcbiAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgdHlwZTogJ3NtdWdnbGVyX2ludGVyY2VwdGVkJyxcbiAgICAgIG1lc3NhZ2U6IGBTbXVnZ2xlciBpbnRlcmNlcHRlZCEgKCske3Jld2FyZH0gRHVjYXRzKWAsXG4gICAgICBueDogc2hpcC5ueCxcbiAgICAgIG55OiBzaGlwLm55LFxuICAgICAgdmFsdWU6IHJld2FyZCxcbiAgICAgIHBvc2l0aXZlOiB0cnVlLFxuICAgIH0pO1xuICAgIGlmICh0aGlzLnNlbGVjdGVkU2hpcElkID09PSBzaGlwSWQpIHtcbiAgICAgIHRoaXMuc2VsZWN0ZWRTaGlwSWQgPSBudWxsO1xuICAgIH1cbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG5cbiAgcHVibGljIGdldE1vbnRobHlQYXlyb2xsKCk6IG51bWJlciB7XG4gICAgY29uc3QgbGFib3JDZmcgPSBMQUJPUl9DT05GSUdbdGhpcy5sYWJvclBvbGljeV07XG4gICAgY29uc3QgYmFzZUVzdGF0ZUNvc3QgPSAzNjtcbiAgICBjb25zdCB3YWdlRmFjdG9yID0gdGhpcy53YWdlSW5kZXggLyAxMDA7XG4gICAgcmV0dXJuIE1hdGgucm91bmQoYmFzZUVzdGF0ZUNvc3QgKiB3YWdlRmFjdG9yICogbGFib3JDZmcuY2FzaENvc3RGYWN0b3IpO1xuICB9XG5cbiAgcHVibGljIGdldE1vbnRobHlMb2NhbEhhcnZlc3QoKTogbnVtYmVyIHtcbiAgICBjb25zdCBsYWJvckNmZyA9IExBQk9SX0NPTkZJR1t0aGlzLmxhYm9yUG9saWN5XTtcbiAgICAvLyBXaGVuIGxhYm9yIHBvb2wgZHJvcHMsIGZldWRhbCBkdWVzIHN1ZmZlciBzdGVlcGx5IGZyb20gcGVhc2FudCBmbGlnaHRcbiAgICBjb25zdCBzY2FyY2l0eSA9IE1hdGgubWF4KDAsIDEgLSB0aGlzLmxhYm9yUG9vbFBjdCAvIDEwMCk7XG4gICAgbGV0IHJldGVudGlvbiA9IGxhYm9yQ2ZnLmhhcnZlc3RSZXRlbnRpb247XG4gICAgaWYgKHRoaXMubGFib3JQb2xpY3kgPT09ICdmZXVkYWwnKSB7XG4gICAgICByZXRlbnRpb24gPSBNYXRoLm1heCgwLjIyLCAwLjkyIC0gc2NhcmNpdHkgKiAxLjM1KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMubGFib3JQb2xpY3kgPT09ICdtaXhlZCcpIHtcbiAgICAgIHJldGVudGlvbiA9IE1hdGgubWF4KDAuNTUsIDAuOTYgLSBzY2FyY2l0eSAqIDAuNTUpO1xuICAgIH0gZWxzZSB7XG4gICAgICByZXRlbnRpb24gPSBNYXRoLm1pbigxLjA4LCAxLjAgLSBzY2FyY2l0eSAqIDAuMTUpO1xuICAgIH1cbiAgICByZXR1cm4gTnVtYmVyKCgwLjg4ICogKHRoaXMubGFib3JQb29sUGN0IC8gMTAwKSAqIHJldGVudGlvbikudG9GaXhlZCgyKSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0U211Z2dsZXJUaHJlYXRMYWJlbCgpOiBzdHJpbmcge1xuICAgIGNvbnN0IGFjdGl2ZVNtdWdnbGVycyA9IHRoaXMuc2hpcHMuZmlsdGVyKChzKSA9PiBzLmlzU211Z2dsZXIgJiYgcy5zdGF0dXMgPT09ICdzYWlsaW5nJykubGVuZ3RoO1xuICAgIGlmIChhY3RpdmVTbXVnZ2xlcnMgPiAwKSByZXR1cm4gYEFjdGl2ZSAoJHthY3RpdmVTbXVnZ2xlcnN9KWA7XG4gICAgaWYgKHRoaXMucXVhcmFudGluZVBvbGljeSA9PT0gJ3F1YXJhbnRpbmE0MCcpIHJldHVybiAnSGlnaCc7XG4gICAgaWYgKHRoaXMucXVhcmFudGluZVBvbGljeSA9PT0gJ2luc3BlY3QxNCcpIHJldHVybiAnTW9kZXJhdGUnO1xuICAgIHJldHVybiAnTG93JztcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5zcGVlZCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgLy8gU3ViLXN0ZXAgbGFyZ2Ugc2ltIGp1bXBzIGRldGVybWluaXN0aWNhbGx5XG4gICAgY29uc3QgbWF4Q2h1bmsgPSAwLjI1O1xuICAgIGxldCByZW1haW5pbmcgPSBkdFNlY29uZHMgKiB0aGlzLnNwZWVkO1xuICAgIHdoaWxlIChyZW1haW5pbmcgPiAwLjAwMDEpIHtcbiAgICAgIGNvbnN0IGNodW5rID0gTWF0aC5taW4obWF4Q2h1bmssIHJlbWFpbmluZyk7XG4gICAgICB0aGlzLnN0ZXBDaHVuayhjaHVuayk7XG4gICAgICByZW1haW5pbmcgLT0gY2h1bms7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgYnJlYWs7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdGVwQ2h1bmsoZHRTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0TW9udGhzID0gZHRTZWMgLyBTRUNPTkRTX1BFUl9NT05USDtcbiAgICBjb25zdCBkdERheXMgPSBkdE1vbnRocyAqIDMwO1xuICAgIHRoaXMubW9udGhGbG9hdCArPSBkdE1vbnRocztcblxuICAgIC8vIDEuIFVwZGF0ZSByZWdpb25hbCBwbGFndWUgd2F2ZXMgYWNyb3NzIE1lZGl0ZXJyYW5lYW4gcG9ydHNcbiAgICB0aGlzLnVwZGF0ZVBvcnRQbGFndWVXYXZlcygpO1xuXG4gICAgLy8gMi4gU3Bhd24gc2hpcHMgYW5kIHNtdWdnbGVyc1xuICAgIHRoaXMuc2hpcFNwYXduQ29vbGRvd24gLT0gZHRNb250aHM7XG4gICAgaWYgKHRoaXMuc2hpcFNwYXduQ29vbGRvd24gPD0gMCkge1xuICAgICAgY29uc3QgYWN0aXZlTWVyY2hhbnRzID0gdGhpcy5zaGlwcy5maWx0ZXIoKHMpID0+ICFzLmlzU211Z2dsZXIgJiYgcy5zdGF0dXMgPT09ICdzYWlsaW5nJykubGVuZ3RoO1xuICAgICAgaWYgKGFjdGl2ZU1lcmNoYW50cyA8IDUpIHtcbiAgICAgICAgY29uc3Qgb3JpZ2luID0gT1JJR0lOX1BPUlRTW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBPUklHSU5fUE9SVFMubGVuZ3RoKV07XG4gICAgICAgIHRoaXMuc3Bhd25NZXJjaGFudFNoaXAob3JpZ2luLCAwKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc2hpcFNwYXduQ29vbGRvd24gPSAwLjcyICsgdGhpcy5yYW5kKCkgKiAwLjU1O1xuICAgIH1cblxuICAgIGNvbnN0IHFDZmcgPSBRVUFSQU5USU5FX0NPTkZJR1t0aGlzLnF1YXJhbnRpbmVQb2xpY3ldO1xuICAgIHRoaXMuc211Z2dsZXJDb29sZG93biAtPSBkdE1vbnRocyAqICgwLjY1ICsgcUNmZy5zbXVnZ2xlclByZXNzdXJlKTtcbiAgICBpZiAodGhpcy5zbXVnZ2xlckNvb2xkb3duIDw9IDAgJiYgdGhpcy5tb250aEZsb2F0ID49IDEuNSAmJiB0aGlzLm1vbnRoRmxvYXQgPCA0NCkge1xuICAgICAgY29uc3QgYWN0aXZlU211Z2dsZXJzID0gdGhpcy5zaGlwcy5maWx0ZXIoKHMpID0+IHMuaXNTbXVnZ2xlciAmJiBzLnN0YXR1cyA9PT0gJ3NhaWxpbmcnKS5sZW5ndGg7XG4gICAgICBpZiAoYWN0aXZlU211Z2dsZXJzIDwgMikge1xuICAgICAgICB0aGlzLnNwYXduU211Z2dsZXJCb2F0KCk7XG4gICAgICB9XG4gICAgICB0aGlzLnNtdWdnbGVyQ29vbGRvd24gPSAzLjEgKyB0aGlzLnJhbmQoKSAqIDIuNDtcbiAgICB9XG5cbiAgICAvLyAzLiBBZHZhbmNlIHNoaXBzIGFsb25nIHRyYWRlIHJvdXRlcyAmIHF1YXJhbnRpbmUgaG9sZCB0aW1lcnNcbiAgICBmb3IgKGNvbnN0IHNoaXAgb2YgdGhpcy5zaGlwcykge1xuICAgICAgaWYgKHNoaXAuc3RhdHVzID09PSAnc2FpbGluZycpIHtcbiAgICAgICAgc2hpcC5wcm9ncmVzcyArPSBzaGlwLnNwZWVkICogZHRNb250aHM7XG4gICAgICAgIGNvbnN0IHB0cyA9IHNoaXAuaXNTbXVnZ2xlciA/IFNNVUdHTEVSX1dBWVBPSU5UUyA6IHRoaXMucG9ydHNbc2hpcC5vcmlnaW5dLndheXBvaW50cztcbiAgICAgICAgY29uc3QgcG9zID0gc2FtcGxlUG9seWxpbmUocHRzLCBNYXRoLm1pbigxLCBzaGlwLnByb2dyZXNzKSk7XG4gICAgICAgIHNoaXAubnggPSBwb3Mubng7XG4gICAgICAgIHNoaXAubnkgPSBwb3Mubnk7XG4gICAgICAgIHNoaXAuaGVhZGluZyA9IHBvcy5oZWFkaW5nO1xuXG4gICAgICAgIGlmIChzaGlwLnByb2dyZXNzID49IDEpIHtcbiAgICAgICAgICBpZiAoc2hpcC5pc1NtdWdnbGVyKSB7XG4gICAgICAgICAgICB0aGlzLmhhbmRsZVNtdWdnbGVyQXJyaXZhbChzaGlwKTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5oYW5kbGVNZXJjaGFudEFycml2YWwoc2hpcCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHNoaXAuc3RhdHVzID09PSAncXVhcmFudGluZWQnKSB7XG4gICAgICAgIHNoaXAuaG9sZERheXNSZW1haW5pbmcgLT0gZHREYXlzO1xuICAgICAgICAvLyBPcmJpdCBzdWJ0bHkgYXJvdW5kIFZlbmljZSBMYXp6YXJldHRvIGlzbGFuZFxuICAgICAgICBjb25zdCBhbmdsZSA9IHRoaXMubW9udGhGbG9hdCAqIDEuNCArIHNoaXAuaWQgKiAxLjc7XG4gICAgICAgIHNoaXAubnggPSBWRU5JQ0VfUE9TLm54ICsgTWF0aC5jb3MoYW5nbGUpICogMC4wMjI7XG4gICAgICAgIHNoaXAubnkgPSBWRU5JQ0VfUE9TLm55ICsgMC4wMjYgKyBNYXRoLnNpbihhbmdsZSkgKiAwLjAxNTtcbiAgICAgICAgaWYgKHNoaXAuaG9sZERheXNSZW1haW5pbmcgPD0gMCkge1xuICAgICAgICAgIGNvbnN0IGVmZlBvbGljeTogUXVhcmFudGluZVBvbGljeSA9XG4gICAgICAgICAgICBzaGlwLm9yZGVyID09PSAnaG9sZDQwJ1xuICAgICAgICAgICAgICA/ICdxdWFyYW50aW5hNDAnXG4gICAgICAgICAgICAgIDogc2hpcC5vcmRlciA9PT0gJ2hvbGQxNCdcbiAgICAgICAgICAgICAgPyAnaW5zcGVjdDE0J1xuICAgICAgICAgICAgICA6IHRoaXMucXVhcmFudGluZVBvbGljeTtcbiAgICAgICAgICB0aGlzLmNsZWFyU2hpcEludG9WZW5pY2Uoc2hpcCwgZWZmUG9saWN5KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIENsZWFuIHVwIHJlc29sdmVkIHNoaXBzXG4gICAgdGhpcy5zaGlwcyA9IHRoaXMuc2hpcHMuZmlsdGVyKFxuICAgICAgKHMpID0+IHMuc3RhdHVzID09PSAnc2FpbGluZycgfHwgcy5zdGF0dXMgPT09ICdxdWFyYW50aW5lZCdcbiAgICApO1xuICAgIGlmICh0aGlzLnNlbGVjdGVkU2hpcElkICE9PSBudWxsICYmICF0aGlzLmdldFNoaXBCeUlkKHRoaXMuc2VsZWN0ZWRTaGlwSWQpKSB7XG4gICAgICB0aGlzLnNlbGVjdGVkU2hpcElkID0gbnVsbDtcbiAgICB9XG5cbiAgICAvLyA0LiBVcmJhbiBtb3J0YWxpdHksIGluZmVjdGlvbiBkeW5hbWljcywgZ3JhaW4gY29uc3VtcHRpb24sIGFuZCBsYWJvci93YWdlIHNoaWZ0XG4gICAgdGhpcy51cGRhdGVDaXR5RWNvbm9teUFuZEhlYWx0aChkdE1vbnRocyk7XG5cbiAgICAvLyA1LiBSZWNvcmQgbW9udGhseSBoaXN0b3J5IHBvaW50ICYgaGlzdG9yaWNhbCBkaXNwYXRjaGVzXG4gICAgY29uc3Qgd2hvbGVNb250aCA9IE1hdGguZmxvb3IodGhpcy5tb250aEZsb2F0KTtcbiAgICBpZiAod2hvbGVNb250aCA+IHRoaXMubGFzdFJlY29yZGVkTW9udGgpIHtcbiAgICAgIHRoaXMucmVjb3JkSGlzdG9yeVBvaW50KHdob2xlTW9udGgpO1xuICAgICAgdGhpcy50cmlnZ2VyRGlzcGF0Y2hlcyh3aG9sZU1vbnRoKTtcbiAgICB9XG5cbiAgICAvLyA2LiBFdmFsdWF0ZSBXaW4vTG9zc1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUG9ydFBsYWd1ZVdhdmVzKCk6IHZvaWQge1xuICAgIGNvbnN0IG0gPSB0aGlzLm1vbnRoRmxvYXQ7XG4gICAgZm9yIChjb25zdCBwaWQgb2YgT1JJR0lOX1BPUlRTKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wb3J0c1twaWRdO1xuICAgICAgaWYgKG0gPCBwLnBsYWd1ZU9uc2V0TW9udGgpIHtcbiAgICAgICAgcC5wbGFndWVJbnRlbnNpdHkgPSAwO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZGlzdEZyb21QZWFrID0gTWF0aC5hYnMobSAtIHAucGxhZ3VlUGVha01vbnRoKTtcbiAgICAgICAgY29uc3Qgd2lkdGggPSBtIDwgcC5wbGFndWVQZWFrTW9udGggPyA1LjUgOiAxNS4wO1xuICAgICAgICBjb25zdCB3YXZlID0gTWF0aC5leHAoLShkaXN0RnJvbVBlYWsgKiBkaXN0RnJvbVBlYWspIC8gKDIgKiB3aWR0aCAqIHdpZHRoKSk7XG4gICAgICAgIHAucGxhZ3VlSW50ZW5zaXR5ID0gTWF0aC5tYXgoMC4wNCwgTWF0aC5taW4oMSwgd2F2ZSAqIDAuOTUpKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduTWVyY2hhbnRTaGlwKG9yaWdpbjogUG9ydElkLCBpbml0aWFsUHJvZ3Jlc3M6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHBvcnQgPSB0aGlzLnBvcnRzW29yaWdpbl07XG4gICAgY29uc3QgY2FyZ29Sb2xsID0gdGhpcy5yYW5kKCk7XG4gICAgbGV0IGNhcmdvOiBDYXJnb1R5cGUgPSBwb3J0LnJvdXRlVHlwZSA9PT0gJ2dyYWluJyA/ICdncmFpbicgOiAnc2lsayc7XG4gICAgaWYgKGNhcmdvUm9sbCA+IDAuNjIpIHtcbiAgICAgIGNhcmdvID0gcG9ydC5yb3V0ZVR5cGUgPT09ICdncmFpbicgPyAnc3BpY2VzJyA6ICdncmFpbic7XG4gICAgfVxuXG4gICAgY29uc3QgdGFyaWZmVmFsdWUgPVxuICAgICAgY2FyZ28gPT09ICdzaWxrJ1xuICAgICAgICA/IDU4ICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDMyKVxuICAgICAgICA6IGNhcmdvID09PSAnc3BpY2VzJ1xuICAgICAgICA/IDUwICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDI2KVxuICAgICAgICA6IDMwICsgTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIDE4KTtcblxuICAgIGNvbnN0IGdyYWluWWllbGQgPSBjYXJnbyA9PT0gJ2dyYWluJyA/IE51bWJlcigoMC42MiArIHRoaXMucmFuZCgpICogMC40MikudG9GaXhlZCgyKSkgOiAwLjA4O1xuXG4gICAgY29uc3QgaW5mZWN0Q2hhbmNlID0gTWF0aC5taW4oMC44OCwgcG9ydC5wbGFndWVJbnRlbnNpdHkgKiAwLjg1KTtcbiAgICBjb25zdCBpbmZlY3RlZCA9IHRoaXMucmFuZCgpIDwgaW5mZWN0Q2hhbmNlO1xuICAgIGNvbnN0IGluZmVjdGlvbkxvYWQgPSBpbmZlY3RlZCA/IDAuMzUgKyBwb3J0LnBsYWd1ZUludGVuc2l0eSAqIDAuNTUgOiAwO1xuXG4gICAgLy8gUnVtb3IgZ2l2ZXMgdHJ1dGhmdWwgY2x1ZXMgbW9zdCBvZiB0aGUgdGltZSwgd2l0aCBvY2Nhc2lvbmFsIGFtYmlndWl0eVxuICAgIGNvbnN0IHJ1bW9yUG9vbCA9IGluZmVjdGVkXG4gICAgICA/IHRoaXMucmFuZCgpIDwgMC44MlxuICAgICAgICA/IElORkVDVEVEX1JVTU9SU1xuICAgICAgICA6IENMRUFOX1JVTU9SU1xuICAgICAgOiB0aGlzLnJhbmQoKSA8IDAuOVxuICAgICAgPyBDTEVBTl9SVU1PUlNcbiAgICAgIDogSU5GRUNURURfUlVNT1JTO1xuICAgIGNvbnN0IHJ1bW9yID0gcnVtb3JQb29sW01hdGguZmxvb3IodGhpcy5yYW5kKCkgKiBydW1vclBvb2wubGVuZ3RoKV07XG5cbiAgICBjb25zdCBwb3MgPSBzYW1wbGVQb2x5bGluZShwb3J0LndheXBvaW50cywgaW5pdGlhbFByb2dyZXNzKTtcbiAgICBjb25zdCBzaGlwOiBTaGlwRW50aXR5ID0ge1xuICAgICAgaWQ6IHRoaXMubmV4dFNoaXBJZCsrLFxuICAgICAgbmFtZTogU0hJUF9OQU1FU1tNYXRoLmZsb29yKHRoaXMucmFuZCgpICogU0hJUF9OQU1FUy5sZW5ndGgpXSxcbiAgICAgIG9yaWdpbixcbiAgICAgIGNhcmdvLFxuICAgICAgdGFyaWZmVmFsdWUsXG4gICAgICBncmFpbllpZWxkLFxuICAgICAgaXNTbXVnZ2xlcjogZmFsc2UsXG4gICAgICBpbmZlY3RlZCxcbiAgICAgIGluZmVjdGlvbkxvYWQsXG4gICAgICBydW1vcixcbiAgICAgIHByb2dyZXNzOiBpbml0aWFsUHJvZ3Jlc3MsXG4gICAgICBzcGVlZDogMC4yNCArIHRoaXMucmFuZCgpICogMC4wOCxcbiAgICAgIHN0YXR1czogJ3NhaWxpbmcnLFxuICAgICAgaG9sZERheXNSZW1haW5pbmc6IDAsXG4gICAgICBvcmRlcjogJ2F1dG8nLFxuICAgICAgbng6IHBvcy5ueCxcbiAgICAgIG55OiBwb3MubnksXG4gICAgICBoZWFkaW5nOiBwb3MuaGVhZGluZyxcbiAgICB9O1xuICAgIHRoaXMuc2hpcHMucHVzaChzaGlwKTtcbiAgICB0aGlzLmVtaXQoJ2V2ZW50JywgeyB0eXBlOiAnc2hpcF9zcGF3bmVkJyB9KTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TbXVnZ2xlckJvYXQoKTogdm9pZCB7XG4gICAgY29uc3QgcG9zID0gc2FtcGxlUG9seWxpbmUoU01VR0dMRVJfV0FZUE9JTlRTLCAwKTtcbiAgICBjb25zdCBzaGlwOiBTaGlwRW50aXR5ID0ge1xuICAgICAgaWQ6IHRoaXMubmV4dFNoaXBJZCsrLFxuICAgICAgbmFtZTogU01VR0dMRVJfTkFNRVNbTWF0aC5mbG9vcih0aGlzLnJhbmQoKSAqIFNNVUdHTEVSX05BTUVTLmxlbmd0aCldLFxuICAgICAgb3JpZ2luOiAncmFndXNhJyxcbiAgICAgIGNhcmdvOiAnc2lsaycsXG4gICAgICB0YXJpZmZWYWx1ZTogMCxcbiAgICAgIGdyYWluWWllbGQ6IDAsXG4gICAgICBpc1NtdWdnbGVyOiB0cnVlLFxuICAgICAgaW5mZWN0ZWQ6IHRydWUsXG4gICAgICBpbmZlY3Rpb25Mb2FkOiAwLjcyLFxuICAgICAgcnVtb3I6ICdSdW5uaW5nIGRhcmsgd2l0aG91dCBsYW50ZXJuIG9yIG5vdGFyeSBzZWFsIGFsb25nIHRoZSBEYWxtYXRpYW4gcmVlZnMuJyxcbiAgICAgIHByb2dyZXNzOiAwLFxuICAgICAgc3BlZWQ6IDAuMzYgKyB0aGlzLnJhbmQoKSAqIDAuMDgsXG4gICAgICBzdGF0dXM6ICdzYWlsaW5nJyxcbiAgICAgIGhvbGREYXlzUmVtYWluaW5nOiAwLFxuICAgICAgb3JkZXI6ICdhdXRvJyxcbiAgICAgIG54OiBwb3MubngsXG4gICAgICBueTogcG9zLm55LFxuICAgICAgaGVhZGluZzogcG9zLmhlYWRpbmcsXG4gICAgfTtcbiAgICB0aGlzLnNoaXBzLnB1c2goc2hpcCk7XG4gICAgdGhpcy5lbWl0KCdldmVudCcsIHtcbiAgICAgIHR5cGU6ICdzaGlwX3NwYXduZWQnLFxuICAgICAgbWVzc2FnZTogJ1VubWFya2VkIHNtdWdnbGVyIHZlc3NlbCBzaWdodGVkIG5lYXIgdGhlIEFkcmlhdGljIHJlZWZzIScsXG4gICAgICBueDogcG9zLm54LFxuICAgICAgbnk6IHBvcy5ueSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlTWVyY2hhbnRBcnJpdmFsKHNoaXA6IFNoaXBFbnRpdHkpOiB2b2lkIHtcbiAgICBsZXQgZWZmUG9saWN5OiBRdWFyYW50aW5lUG9saWN5ID0gdGhpcy5xdWFyYW50aW5lUG9saWN5O1xuICAgIGlmIChzaGlwLm9yZGVyID09PSAnYWRtaXQnKSBlZmZQb2xpY3kgPSAnb3Blbic7XG4gICAgZWxzZSBpZiAoc2hpcC5vcmRlciA9PT0gJ2hvbGQxNCcpIGVmZlBvbGljeSA9ICdpbnNwZWN0MTQnO1xuICAgIGVsc2UgaWYgKHNoaXAub3JkZXIgPT09ICdob2xkNDAnKSBlZmZQb2xpY3kgPSAncXVhcmFudGluYTQwJztcbiAgICBlbHNlIGlmIChzaGlwLm9yZGVyID09PSAndHVybmF3YXknKSB7XG4gICAgICBzaGlwLnN0YXR1cyA9ICd0dXJuZWRfYXdheSc7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgcUNmZyA9IFFVQVJBTlRJTkVfQ09ORklHW2VmZlBvbGljeV07XG4gICAgaWYgKHFDZmcuaG9sZERheXMgPiAwKSB7XG4gICAgICBzaGlwLnN0YXR1cyA9ICdxdWFyYW50aW5lZCc7XG4gICAgICBzaGlwLmhvbGREYXlzUmVtYWluaW5nID0gcUNmZy5ob2xkRGF5cztcbiAgICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7XG4gICAgICAgIHR5cGU6ICdzaGlwX3F1YXJhbnRpbmVkJyxcbiAgICAgICAgbng6IFZFTklDRV9QT1MubngsXG4gICAgICAgIG55OiBWRU5JQ0VfUE9TLm55LFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY2xlYXJTaGlwSW50b1ZlbmljZShzaGlwLCAnb3BlbicpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2xlYXJTaGlwSW50b1ZlbmljZShzaGlwOiBTaGlwRW50aXR5LCBlZmZQb2xpY3k6IFF1YXJhbnRpbmVQb2xpY3kpOiB2b2lkIHtcbiAgICBzaGlwLnN0YXR1cyA9ICdjbGVhcmVkJztcbiAgICB0aGlzLnNoaXBzQ2xlYXJlZCArPSAxO1xuXG4gICAgY29uc3QgcUNmZyA9IFFVQVJBTlRJTkVfQ09ORklHW2VmZlBvbGljeV07XG4gICAgY29uc3QgZWFybmVkID0gTWF0aC5yb3VuZChzaGlwLnRhcmlmZlZhbHVlICogcUNmZy50YXJpZmZNdWx0KTtcbiAgICB0aGlzLnRyZWFzdXJ5ICs9IGVhcm5lZDtcbiAgICB0aGlzLmdyYWluTW9udGhzID0gTWF0aC5taW4oMTIsIHRoaXMuZ3JhaW5Nb250aHMgKyBzaGlwLmdyYWluWWllbGQpO1xuXG4gICAgaWYgKHNoaXAuaW5mZWN0ZWQpIHtcbiAgICAgIGNvbnN0IHNsaXBSaXNrID0gc2hpcC5pbmZlY3Rpb25Mb2FkICogcUNmZy50cmFuc21pc3Npb25NdWx0O1xuICAgICAgaWYgKHRoaXMucmFuZCgpIDwgc2xpcFJpc2spIHtcbiAgICAgICAgY29uc3Qgc3Bpa2UgPSAzLjIgKyBzaGlwLmluZmVjdGlvbkxvYWQgKiA2LjUgKiBxQ2ZnLnRyYW5zbWlzc2lvbk11bHQ7XG4gICAgICAgIHRoaXMuaW5mZWN0aW9uUmF0ZSA9IE1hdGgubWluKDQ1LCB0aGlzLmluZmVjdGlvblJhdGUgKyBzcGlrZSk7XG4gICAgICAgIHRoaXMub3V0YnJlYWtTbGlwcyArPSAxO1xuICAgICAgICB0aGlzLmFkZENocm9uaWNsZShcbiAgICAgICAgICBgQ29udGFnaW9uIHNsaXBwZWQgcGFzdCBoYXJib3Igd2F0Y2ggZnJvbSAke3NoaXAubmFtZX0gKCR7dGhpcy5wb3J0c1tzaGlwLm9yaWdpbl0ubmFtZX0pLmAsXG4gICAgICAgICAgJ3BsYWd1ZSdcbiAgICAgICAgKTtcbiAgICAgICAgdGhpcy5lbWl0KCdldmVudCcsIHtcbiAgICAgICAgICB0eXBlOiAnb3V0YnJlYWtfc2xpcCcsXG4gICAgICAgICAgbWVzc2FnZTogYFBsYWd1ZSBvdXRicmVhayBzbGlwcGVkIGFzaG9yZSBmcm9tICR7c2hpcC5uYW1lfSFgLFxuICAgICAgICAgIG54OiBWRU5JQ0VfUE9TLm54LFxuICAgICAgICAgIG55OiBWRU5JQ0VfUE9TLm55LFxuICAgICAgICAgIHBvc2l0aXZlOiBmYWxzZSxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoJ2V2ZW50Jywge1xuICAgICAgdHlwZTogJ3NoaXBfY2xlYXJlZCcsXG4gICAgICBtZXNzYWdlOiBgJHtzaGlwLm5hbWV9IGNsZWFyZWQgKCske2Vhcm5lZH0gRHVjYXRzKWAsXG4gICAgICBueDogVkVOSUNFX1BPUy5ueCxcbiAgICAgIG55OiBWRU5JQ0VfUE9TLm55LFxuICAgICAgdmFsdWU6IGVhcm5lZCxcbiAgICAgIHBvc2l0aXZlOiB0cnVlLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVTbXVnZ2xlckFycml2YWwoc2hpcDogU2hpcEVudGl0eSk6IHZvaWQge1xuICAgIHNoaXAuc3RhdHVzID0gJ2NsZWFyZWQnO1xuICAgIHRoaXMub3V0YnJlYWtTbGlwcyArPSAxO1xuICAgIGNvbnN0IHNwaWtlID0gNi41ICsgdGhpcy5yYW5kKCkgKiA0LjU7XG4gICAgdGhpcy5pbmZlY3Rpb25SYXRlID0gTWF0aC5taW4oNDgsIHRoaXMuaW5mZWN0aW9uUmF0ZSArIHNwaWtlKTtcbiAgICB0aGlzLmFkZENocm9uaWNsZShcbiAgICAgIGBJbGxpY2l0IHNtdWdnbGVyICgke3NoaXAubmFtZX0pIHNsaXBwZWQgcGFzdCBjaGVja3BvaW50c1x1MjAxNHJhdHMgYW5kIGZldmVyIHNwcmVhZCB0aHJvdWdoIHRoZSBkb2NrcyFgLFxuICAgICAgJ3BsYWd1ZSdcbiAgICApO1xuICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7XG4gICAgICB0eXBlOiAnc211Z2dsZXJfbGFuZGVkJyxcbiAgICAgIG1lc3NhZ2U6ICdTbXVnZ2xlciBzbGlwcGVkIHBhc3QgY2hlY2twb2ludHMhIFJvZGVudCBzY3V0dGxlcyBlY2hvIGluIHRoZSB3YXJlaG91c2UgZGlzdHJpY3QuJyxcbiAgICAgIG54OiBWRU5JQ0VfUE9TLm54LFxuICAgICAgbnk6IFZFTklDRV9QT1MubnksXG4gICAgICBwb3NpdGl2ZTogZmFsc2UsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNpdHlFY29ub215QW5kSGVhbHRoKGR0TW9udGhzOiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBBY3RpdmUgaW5mZWN0aW9uIG5hdHVyYWxseSBkZWNheXMgc2xvd2x5IHdpdGggcXVhcmFudGluZSBkaXNjaXBsaW5lLCBmYXN0ZXIgb25jZSB3YXZlcyBzdWJzaWRlXG4gICAgY29uc3QgZGVjYXlSYXRlID1cbiAgICAgIHRoaXMucXVhcmFudGluZVBvbGljeSA9PT0gJ3F1YXJhbnRpbmE0MCdcbiAgICAgICAgPyAzLjhcbiAgICAgICAgOiB0aGlzLnF1YXJhbnRpbmVQb2xpY3kgPT09ICdpbnNwZWN0MTQnXG4gICAgICAgID8gMi43XG4gICAgICAgIDogMS43O1xuICAgIGlmICh0aGlzLmluZmVjdGlvblJhdGUgPiAwKSB7XG4gICAgICAvLyBNb3J0YWxpdHkgcHJvcG9ydGlvbmFsIHRvIGFjdGl2ZSBpbmZlY3Rpb24gcmF0ZVxuICAgICAgY29uc3QgZGVhdGhzID0gdGhpcy5wb3B1bGF0aW9uICogKHRoaXMuaW5mZWN0aW9uUmF0ZSAvIDEwMCkgKiAwLjE2ICogZHRNb250aHM7XG4gICAgICB0aGlzLnBvcHVsYXRpb24gPSBNYXRoLm1heCgwLCB0aGlzLnBvcHVsYXRpb24gLSBkZWF0aHMpO1xuICAgICAgdGhpcy5tb3J0YWxpdHlUb3RhbCArPSBkZWF0aHM7XG4gICAgICB0aGlzLmluZmVjdGlvblJhdGUgPSBNYXRoLm1heCgwLCB0aGlzLmluZmVjdGlvblJhdGUgLSBkZWNheVJhdGUgKiBkdE1vbnRocyk7XG4gICAgfVxuXG4gICAgLy8gR3JhaW4gY29uc3VtcHRpb24gdnMgbG9jYWwgZXN0YXRlIGhhcnZlc3RcbiAgICBjb25zdCBsb2NhbEhhcnZlc3QgPSB0aGlzLmdldE1vbnRobHlMb2NhbEhhcnZlc3QoKTtcbiAgICBjb25zdCBjb25zdW1wdGlvbiA9IDEuMDUgKiAoMC40NSArIDAuNTUgKiAodGhpcy5wb3B1bGF0aW9uIC8gSU5JVElBTF9QT1BVTEFUSU9OKSk7XG4gICAgdGhpcy5ncmFpbk1vbnRocyA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEyLCB0aGlzLmdyYWluTW9udGhzICsgKGxvY2FsSGFydmVzdCAtIGNvbnN1bXB0aW9uKSAqIGR0TW9udGhzKSk7XG5cbiAgICAvLyBGYW1pbmUgbW9ydGFsaXR5IGlmIGdyYWluIHJlYWNoZXMgMFxuICAgIGlmICh0aGlzLmdyYWluTW9udGhzIDw9IDAuMDUpIHtcbiAgICAgIGNvbnN0IGZhbWluZURlYXRocyA9IHRoaXMucG9wdWxhdGlvbiAqIDAuMDQ1ICogZHRNb250aHM7XG4gICAgICB0aGlzLnBvcHVsYXRpb24gPSBNYXRoLm1heCgwLCB0aGlzLnBvcHVsYXRpb24gLSBmYW1pbmVEZWF0aHMpO1xuICAgICAgdGhpcy5tb3J0YWxpdHlUb3RhbCArPSBmYW1pbmVEZWF0aHM7XG4gICAgfVxuXG4gICAgLy8gUG9zdC1wbGFndWUgbGFib3Igc2hvcnRhZ2UgJiByaXNpbmcgcGVhc2FudCB3YWdlc1xuICAgIHRoaXMubGFib3JQb29sUGN0ID0gTWF0aC5tYXgoMTAsIE1hdGgubWluKDEwMCwgKHRoaXMucG9wdWxhdGlvbiAvIElOSVRJQUxfUE9QVUxBVElPTikgKiAxMDApKTtcbiAgICBjb25zdCBzY2FyY2l0eVJhdGlvID0gKDEwMCAtIHRoaXMubGFib3JQb29sUGN0KSAvIDEwMDtcbiAgICAvLyBBcyBsYWJvciBzaHJpbmtzLCBwZWFzYW50IHdhZ2VzIHJpc2Ugc3RlZXBseSAoaGlzdG9yaWNhbGx5IGRvdWJsaW5nIG9yIG1vcmUgYWZ0ZXIgMTM0OC0xMzUwKVxuICAgIGNvbnN0IHRhcmdldFdhZ2UgPSAxMDAgKyBzY2FyY2l0eVJhdGlvICogMjE1ICsgKHRoaXMubW9udGhGbG9hdCA+IDE1ID8gMTIgOiAwKTtcbiAgICB0aGlzLndhZ2VJbmRleCArPSAodGFyZ2V0V2FnZSAtIHRoaXMud2FnZUluZGV4KSAqIE1hdGgubWluKDEsIGR0TW9udGhzICogMS40KTtcblxuICAgIC8vIEVzdGF0ZSBwYXlyb2xsIHZzIGJhc2UgdXJiYW4gY2l2aWMgdGF4XG4gICAgY29uc3QgcGF5cm9sbCA9IHRoaXMuZ2V0TW9udGhseVBheXJvbGwoKTtcbiAgICBjb25zdCBjaXZpY1RheCA9IDI2ICogKHRoaXMucG9wdWxhdGlvbiAvIElOSVRJQUxfUE9QVUxBVElPTik7XG4gICAgdGhpcy50cmVhc3VyeSArPSAoY2l2aWNUYXggLSBwYXlyb2xsKSAqIGR0TW9udGhzO1xuICB9XG5cbiAgcHJpdmF0ZSByZWNvcmRIaXN0b3J5UG9pbnQobW9udGhJZHg6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMubGFzdFJlY29yZGVkTW9udGggPSBtb250aElkeDtcbiAgICB0aGlzLmhpc3RvcnkucHVzaCh7XG4gICAgICBtb250aEluZGV4OiBtb250aElkeCxcbiAgICAgIGxhYmVsOiBmb3JtYXRTaW1EYXRlKG1vbnRoSWR4KSxcbiAgICAgIHBvcHVsYXRpb246IE1hdGgucm91bmQodGhpcy5wb3B1bGF0aW9uKSxcbiAgICAgIHdhZ2VJbmRleDogTWF0aC5yb3VuZCh0aGlzLndhZ2VJbmRleCksXG4gICAgICB0cmVhc3VyeTogTWF0aC5yb3VuZCh0aGlzLnRyZWFzdXJ5KSxcbiAgICAgIGluZmVjdGlvblJhdGU6IE51bWJlcih0aGlzLmluZmVjdGlvblJhdGUudG9GaXhlZCgxKSksXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJEaXNwYXRjaGVzKG1vbnRoSWR4OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGQgb2YgSElTVE9SSUNBTF9ESVNQQVRDSEVTKSB7XG4gICAgICBpZiAobW9udGhJZHggPj0gZC5tb250aCAmJiAhdGhpcy50cmlnZ2VyZWREaXNwYXRjaGVzLmhhcyhkLm1vbnRoKSkge1xuICAgICAgICB0aGlzLnRyaWdnZXJlZERpc3BhdGNoZXMuYWRkKGQubW9udGgpO1xuICAgICAgICB0aGlzLmFkZENocm9uaWNsZShkLnRleHQsIGQuc2V2ZXJpdHkpO1xuICAgICAgICBpZiAobW9udGhJZHggPiAwKSB7XG4gICAgICAgICAgdGhpcy5lbWl0KCdldmVudCcsIHtcbiAgICAgICAgICAgIHR5cGU6ICdjaHJvbmljbGUnLFxuICAgICAgICAgICAgbWVzc2FnZTogZC50ZXh0LFxuICAgICAgICAgICAgcG9zaXRpdmU6IGQuc2V2ZXJpdHkgIT09ICdwbGFndWUnLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZGRDaHJvbmljbGUodGV4dDogc3RyaW5nLCBzZXZlcml0eTogJ2luZm8nIHwgJ3BsYWd1ZScgfCAnZWNvbm9taWMnKTogdm9pZCB7XG4gICAgdGhpcy5jaHJvbmljbGUudW5zaGlmdCh7XG4gICAgICBkYXRlTGFiZWw6IGZvcm1hdFNpbURhdGUodGhpcy5tb250aEZsb2F0KSxcbiAgICAgIHRleHQsXG4gICAgICBzZXZlcml0eSxcbiAgICB9KTtcbiAgICBpZiAodGhpcy5jaHJvbmljbGUubGVuZ3RoID4gMjQpIHtcbiAgICAgIHRoaXMuY2hyb25pY2xlLmxlbmd0aCA9IDI0O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tFbmRDb25kaXRpb25zKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLnBvcHVsYXRpb24gPCAzMDAwMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9XG4gICAgICAgICdWZW5pY2VcdTIwMTlzIHBvcHVsYXRpb24gZmVsbCBiZWxvdyAzMCwwMDAuIFdpdGhvdXQgbGFib3JlcnMgb3IgbWVyY2hhbnRzLCB0aGUgU2VyZW5pc3NpbWEgY291bGQgbm8gbG9uZ2VyIHN1c3RhaW4gaXRzIGxhZ29vbi4nO1xuICAgICAgdGhpcy5lbWl0KCdldmVudCcsIHsgdHlwZTogJ2dhbWVvdmVyJywgbWVzc2FnZTogdGhpcy5lbmRSZWFzb24sIHBvc2l0aXZlOiBmYWxzZSB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMudHJlYXN1cnkgPCAtMzAwKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuZW5kUmVhc29uID1cbiAgICAgICAgJ1RoZSBWZW5ldGlhbiB0cmVhc3VyeSBjb2xsYXBzZWQgaW50byBpbnNvbHZlbmN5IGJlbG93IFx1MjIxMjMwMCBEdWNhdHMsIGhhbHRpbmcgYm90aCBncmFpbiBpbXBvcnRzIGFuZCBoYXJib3IgcGF0cm9scy4nO1xuICAgICAgdGhpcy5lbWl0KCdldmVudCcsIHsgdHlwZTogJ2dhbWVvdmVyJywgbWVzc2FnZTogdGhpcy5lbmRSZWFzb24sIHBvc2l0aXZlOiBmYWxzZSB9KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKHRoaXMubW9udGhGbG9hdCA+PSBUT1RBTF9NT05USFMpIHtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMudmljdG9yeSA9IHRydWU7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9XG4gICAgICAgICdCeSBKYW51YXJ5IDEzNTIsIHRoZSBncmVhdCBwZXN0aWxlbmNlIGhhcyByZWNlZGVkLiBZb3VyIHF1YXJhbnRpbmVzIHByZXNlcnZlZCB0aGUgY2l0eSwgYW5kIFZlbmljZSBlbnRlcnMgYSBuZXcgZXJhIG9mIHdhZ2UgbGFib3IuJztcbiAgICAgIHRoaXMuZW1pdCgnZXZlbnQnLCB7IHR5cGU6ICdnYW1lb3ZlcicsIG1lc3NhZ2U6IHRoaXMuZW5kUmVhc29uLCBwb3NpdGl2ZTogdHJ1ZSB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0UHVibGljU3RhdGUoKTogUHVibGljR2FtZVN0YXRlIHtcbiAgICBjb25zdCBzY29yZSA9IE1hdGgubWF4KFxuICAgICAgMCxcbiAgICAgIE1hdGgucm91bmQoXG4gICAgICAgIHRoaXMucG9wdWxhdGlvbiAqIDAuMDQgK1xuICAgICAgICAgIE1hdGgubWF4KDAsIHRoaXMudHJlYXN1cnkpICogMiArXG4gICAgICAgICAgdGhpcy5zbXVnZ2xlcnNJbnRlcmNlcHRlZCAqIDEyMCArXG4gICAgICAgICAgTWF0aC5mbG9vcih0aGlzLm1vbnRoRmxvYXQpICogMjVcbiAgICAgIClcbiAgICApO1xuICAgIGNvbnN0IGxpdmVzID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMywgTWF0aC5jZWlsKCh0aGlzLnBvcHVsYXRpb24gLSAzMDAwMCkgLyAyMzMzNCkpKTtcbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHNjb3JlLFxuICAgICAgbGl2ZXMsXG4gICAgICBtb250aEluZGV4OiBNYXRoLmZsb29yKHRoaXMubW9udGhGbG9hdCksXG4gICAgICBkYXRlTGFiZWw6IGZvcm1hdFNpbURhdGUodGhpcy5tb250aEZsb2F0KSxcbiAgICAgIHBvcHVsYXRpb246IE1hdGgucm91bmQodGhpcy5wb3B1bGF0aW9uKSxcbiAgICAgIGluaXRpYWxQb3B1bGF0aW9uOiBJTklUSUFMX1BPUFVMQVRJT04sXG4gICAgICBtb3J0YWxpdHlUb3RhbDogTWF0aC5yb3VuZCh0aGlzLm1vcnRhbGl0eVRvdGFsKSxcbiAgICAgIGluZmVjdGlvblJhdGU6IE51bWJlcih0aGlzLmluZmVjdGlvblJhdGUudG9GaXhlZCgxKSksXG4gICAgICB0cmVhc3VyeTogTWF0aC5yb3VuZCh0aGlzLnRyZWFzdXJ5KSxcbiAgICAgIGdyYWluTW9udGhzOiBOdW1iZXIodGhpcy5ncmFpbk1vbnRocy50b0ZpeGVkKDEpKSxcbiAgICAgIHdhZ2VJbmRleDogTWF0aC5yb3VuZCh0aGlzLndhZ2VJbmRleCksXG4gICAgICBsYWJvclBvb2xQY3Q6IE1hdGgucm91bmQodGhpcy5sYWJvclBvb2xQY3QpLFxuICAgICAgcXVhcmFudGluZVBvbGljeTogdGhpcy5xdWFyYW50aW5lUG9saWN5LFxuICAgICAgbGFib3JQb2xpY3k6IHRoaXMubGFib3JQb2xpY3ksXG4gICAgICBzcGVlZDogdGhpcy5zcGVlZCxcbiAgICAgIHNlbGVjdGVkU2hpcElkOiB0aGlzLnNlbGVjdGVkU2hpcElkLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgZW5kUmVhc29uOiB0aGlzLmVuZFJlYXNvbixcbiAgICAgIHNoaXBzQWN0aXZlOiB0aGlzLnNoaXBzLmxlbmd0aCxcbiAgICAgIHNtdWdnbGVyc0ludGVyY2VwdGVkOiB0aGlzLnNtdWdnbGVyc0ludGVyY2VwdGVkLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IFZFTklDRV9QT1MubngsXG4gICAgICAgIHk6IFZFTklDRV9QT1MubnksXG4gICAgICAgIHF1YXJhbnRpbmVQb2xpY3k6IHRoaXMucXVhcmFudGluZVBvbGljeSxcbiAgICAgICAgbGFib3JQb2xpY3k6IHRoaXMubGFib3JQb2xpY3ksXG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIHR5cGUgQXVkaW9NYW5hZ2VyIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpbyc7XG5cbmV4cG9ydCBjbGFzcyBTb3VuZE1hbmFnZXIge1xuICBwcml2YXRlIGF1ZGlvOiBBdWRpb01hbmFnZXI7XG4gIHByaXZhdGUgbG9hZGVkID0gZmFsc2U7XG4gIHByaXZhdGUgYmdtU3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuYXVkaW8gPSBjcmVhdGVBdWRpbyh7XG4gICAgICBiZ21Wb2x1bWU6IDAuMzIsXG4gICAgICBzZnhWb2x1bWU6IDAuNjUsXG4gICAgICBtdXRlU3RvcmFnZUtleTogJ3F1YXJhbnRpbmFfbXV0ZWRfdjEnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA3MCxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyBwcmVsb2FkKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmICh0aGlzLmxvYWRlZCkgcmV0dXJuO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3ZlbmljZS5tcDMnLFxuICAgICAgcXVpbGw6ICdhc3NldHMvYXVkaW8vcXVpbGxfY2xpY2sud2F2JyxcbiAgICAgIGJlbGw6ICdhc3NldHMvYXVkaW8vaGFyYm9yX2JlbGwud2F2JyxcbiAgICAgIGNvaW46ICdhc3NldHMvYXVkaW8vY29pbl9jbGluay53YXYnLFxuICAgICAgc2N1dHRsZTogJ2Fzc2V0cy9hdWRpby9yb2RlbnRfc2N1dHRsZS53YXYnLFxuICAgICAgaW50ZXJjZXB0OiAnYXNzZXRzL2F1ZGlvL2ludGVyY2VwdC53YXYnLFxuICAgIH0pO1xuICAgIHRoaXMubG9hZGVkID0gdHJ1ZTtcbiAgfVxuXG4gIHB1YmxpYyB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnVubG9jaygpO1xuICAgIGlmICghdGhpcy5iZ21TdGFydGVkICYmIHRoaXMubG9hZGVkKSB7XG4gICAgICB0aGlzLmJnbVN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgdGhpcy5hdWRpby5wbGF5QmdtKCdiZ20nLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4zNCwgZmFkZU1zOiA5MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHBsYXlRdWlsbCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ3F1aWxsJywgeyB2b2x1bWU6IDAuNTUsIGppdHRlcjogMC4wNiB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5QmVsbCgpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngoJ2JlbGwnLCB7IHZvbHVtZTogMC40OCwgaml0dGVyOiAwLjAzLCBtaW5HYXBNczogMzUwIH0pO1xuICB9XG5cbiAgcHVibGljIHBsYXlDb2luKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnY29pbicsIHsgdm9sdW1lOiAwLjU1LCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICBwdWJsaWMgcGxheVJvZGVudFNjdXR0bGUoKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KCdzY3V0dGxlJywgeyB2b2x1bWU6IDAuODUsIGppdHRlcjogMC4wOCwgbWluR2FwTXM6IDYwMCB9KTtcbiAgfVxuXG4gIHB1YmxpYyBwbGF5SW50ZXJjZXB0KCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8ucGxheVNmeCgnaW50ZXJjZXB0JywgeyB2b2x1bWU6IDAuNjUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIGNvbnN0IG11dGVkID0gdGhpcy5hdWRpby50b2dnbGVNdXRlKCk7XG4gICAgcmV0dXJuIG11dGVkO1xuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgUXVhcmFudGluYVNpbSB9IGZyb20gJy4uL3NpbS9zaW11bGF0aW9uJztcbmltcG9ydCB7IFNvdW5kTWFuYWdlciB9IGZyb20gJy4uL2F1ZGlvL3NvdW5kTWFuYWdlcic7XG5pbXBvcnQgeyBQb3J0SWQsIFNpbUV2ZW50IH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgU01VR0dMRVJfV0FZUE9JTlRTLCBWRU5JQ0VfUE9TIH0gZnJvbSAnLi4vZGF0YS9oaXN0b3JpY2FsRGF0YSc7XG5cbmludGVyZmFjZSBNYXBUcmFuc2Zvcm0ge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBGbG9hdGluZ0NhbGxvdXQge1xuICB0ZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgYWdlOiBudW1iZXI7XG4gIGR1cmF0aW9uOiBudW1iZXI7XG4gIHN0YXJ0WTogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQXRsYXNTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogUXVhcmFudGluYVNpbTtcbiAgcHJpdmF0ZSBzb3VuZE1nciE6IFNvdW5kTWFuYWdlcjtcblxuICBwcml2YXRlIG1hcEltYWdlITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBwcml2YXRlIGZyYW1lR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgcm91dGVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBoYWxvR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdmlnbmV0dGVHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBsZWdlbmRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG5cbiAgcHJpdmF0ZSBwb3J0TGFiZWxzID0gbmV3IE1hcDxQb3J0SWQsIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0PigpO1xuICBwcml2YXRlIHNoaXBTcHJpdGVzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBjYWxsb3V0czogRmxvYXRpbmdDYWxsb3V0W10gPSBbXTtcblxuICBwcml2YXRlIG1hcFJlY3Q6IE1hcFRyYW5zZm9ybSA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwIH07XG4gIHByaXZhdGUgcHVsc2VUaW1lID0gMDtcbiAgcHJpdmF0ZSBvdXRicmVha0ZsYXNoID0gMDtcbiAgcHJpdmF0ZSBvblNpbUV2ZW50Qm91bmQhOiAoZXY6IFNpbUV2ZW50KSA9PiB2b2lkO1xuICBwcml2YXRlIG9uUmVzaXplQm91bmQhOiAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHZvaWQ7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoeyBrZXk6ICdBdGxhc1NjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhdHRhY2goc2ltOiBRdWFyYW50aW5hU2ltLCBzb3VuZE1ncjogU291bmRNYW5hZ2VyKTogdm9pZCB7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5zb3VuZE1nciA9IHNvdW5kTWdyO1xuICB9XG5cbiAgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2F0bGFzX21hcCcsICdhc3NldHMvYmFja2dyb3VuZHMvbWVkaXRlcnJhbmVhbl9hdGxhcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ21lcmNoYW50X3NoaXAnLCAnYXNzZXRzL3Nwcml0ZXMvbWVyY2hhbnRfc2hpcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3NtdWdnbGVyX2JvYXQnLCAnYXNzZXRzL3Nwcml0ZXMvc211Z2dsZXJfYm9hdC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BvcnRfY3Jlc3QnLCAnYXNzZXRzL3Nwcml0ZXMvcG9ydF9jcmVzdF92ZW5pY2UucG5nJyk7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5wb3J0TGFiZWxzLmNsZWFyKCk7XG4gICAgdGhpcy5zaGlwU3ByaXRlcy5jbGVhcigpO1xuICAgIHRoaXMuY2FsbG91dHMgPSBbXTtcbiAgICB0aGlzLnB1bHNlVGltZSA9IDA7XG4gICAgdGhpcy5vdXRicmVha0ZsYXNoID0gMDtcblxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJhY2tncm91bmRDb2xvcignI2Q2Y2FiMicpO1xuXG4gICAgdGhpcy5tYXBJbWFnZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdhdGxhc19tYXAnKS5zZXRPcmlnaW4oMCwgMCkuc2V0RGVwdGgoMCk7XG4gICAgdGhpcy5mcmFtZUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxKTtcbiAgICB0aGlzLnJvdXRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIpO1xuICAgIHRoaXMuaGFsb0dyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgzKTtcbiAgICB0aGlzLnZpZ25ldHRlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIwKTtcblxuICAgIHRoaXMubGVnZW5kVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnT2NocmU6IEdyYWluIFJvdXRlICAgXHUyMDIyICAgQ3JpbXNvbjogU2lsayAmIFNwaWNlIFJvdXRlICAgXHUyMDIyICAgVGFwIHNoaXBzIHRvIGluc3BlY3QgbWFuaWZlc3Qgb3IgaW50ZXJjZXB0IHNtdWdnbGVycycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnIzQ2MzgyYicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQyLCAyMzMsIDIxMywgMC44OCknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDgsIHk6IDMgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgIC5zZXREZXB0aCg2KTtcblxuICAgIC8vIENyZWF0ZSBjcmlzcCBoaXN0b3JpY2FsIGNhcnRvZ3JhcGhpYyBwb3J0IGxhYmVsc1xuICAgIGNvbnN0IHBvcnRJZHMgPSBPYmplY3Qua2V5cyh0aGlzLnNpbS5wb3J0cykgYXMgUG9ydElkW107XG4gICAgZm9yIChjb25zdCBwaWQgb2YgcG9ydElkcykge1xuICAgICAgY29uc3QgcCA9IHRoaXMuc2ltLnBvcnRzW3BpZF07XG4gICAgICBjb25zdCBpc1ZlbmljZSA9IHBpZCA9PT0gJ3ZlbmljZSc7XG4gICAgICBjb25zdCBsYWJlbCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KDAsIDAsIGlzVmVuaWNlID8gJ1ZFTklDRScgOiBwLm5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogaXNWZW5pY2UgPyAnMTVweCcgOiAnMTNweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IGlzVmVuaWNlID8gJyM3YTFmMTgnIDogJyMyYjIxMTgnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQyLCAyMzMsIDIxMywgMC44NiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNSwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgICAgLnNldERlcHRoKDYpO1xuICAgICAgdGhpcy5wb3J0TGFiZWxzLnNldChwaWQsIGxhYmVsKTtcbiAgICB9XG5cbiAgICAvLyBCYWNrZ3JvdW5kIGNsaWNrIGNsZWFycyBzaGlwIHNlbGVjdGlvblxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKF9wb2ludGVyOiBQaGFzZXIuSW5wdXQuUG9pbnRlciwgY3VycmVudGx5T3ZlcjogUGhhc2VyLkdhbWVPYmplY3RzLkdhbWVPYmplY3RbXSkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgaWYgKGN1cnJlbnRseU92ZXIubGVuZ3RoID09PSAwICYmIHRoaXMuc2ltLnNlbGVjdGVkU2hpcElkICE9PSBudWxsKSB7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdFNoaXAobnVsbCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICB0aGlzLm9uU2ltRXZlbnRCb3VuZCA9IChldjogU2ltRXZlbnQpID0+IHRoaXMuaGFuZGxlU2ltRXZlbnQoZXYpO1xuICAgIHRoaXMuc2ltLm9uKCdldmVudCcsIHRoaXMub25TaW1FdmVudEJvdW5kKTtcblxuICAgIHRoaXMub25SZXNpemVCb3VuZCA9IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4ge1xuICAgICAgdGhpcy5sYXlvdXRNYXAoZ2FtZVNpemUud2lkdGgsIGdhbWVTaXplLmhlaWdodCk7XG4gICAgfTtcbiAgICB0aGlzLnNjYWxlLm9uKCdyZXNpemUnLCB0aGlzLm9uUmVzaXplQm91bmQpO1xuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICB0aGlzLnNpbS5vZmYoJ2V2ZW50JywgdGhpcy5vblNpbUV2ZW50Qm91bmQpO1xuICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmxheW91dE1hcCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dE1hcCh2aWV3VzogbnVtYmVyLCB2aWV3SDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgdG9wUGFkID0gdmlld0ggPiA0NjAgPyA1OCA6IDQ0O1xuICAgIGNvbnN0IHJpZ2h0UGFkID0gdmlld1cgPiA5MDAgPyAzMzIgOiA4O1xuICAgIGNvbnN0IGxlZnRQYWQgPSB2aWV3VyA+IDkwMCA/IDEyIDogODtcbiAgICBjb25zdCBib3R0b21QYWQgPSB2aWV3SCA+IDQ2MCA/IDMwIDogMTI7XG4gICAgY29uc3QgYXZhaWxXID0gTWF0aC5tYXgoMzAwLCB2aWV3VyAtIHJpZ2h0UGFkIC0gbGVmdFBhZCk7XG4gICAgY29uc3QgYXZhaWxIID0gTWF0aC5tYXgoMjIwLCB2aWV3SCAtIHRvcFBhZCAtIGJvdHRvbVBhZCk7XG5cbiAgICBjb25zdCBtYXBBc3BlY3QgPSAyMDQ4IC8gMTAyNDtcbiAgICBsZXQgZHJhd1cgPSBhdmFpbFc7XG4gICAgbGV0IGRyYXdIID0gZHJhd1cgLyBtYXBBc3BlY3Q7XG4gICAgaWYgKGRyYXdIID4gYXZhaWxIKSB7XG4gICAgICBkcmF3SCA9IGF2YWlsSDtcbiAgICAgIGRyYXdXID0gZHJhd0ggKiBtYXBBc3BlY3Q7XG4gICAgfVxuXG4gICAgY29uc3Qgb2Zmc2V0WCA9IGxlZnRQYWQgKyAoYXZhaWxXIC0gZHJhd1cpICogMC41O1xuICAgIGNvbnN0IG9mZnNldFkgPSB0b3BQYWQgKyAoYXZhaWxIIC0gZHJhd0gpICogMC41O1xuXG4gICAgdGhpcy5tYXBSZWN0ID0geyB4OiBvZmZzZXRYLCB5OiBvZmZzZXRZLCB3OiBkcmF3VywgaDogZHJhd0ggfTtcbiAgICB0aGlzLm1hcEltYWdlLnNldFBvc2l0aW9uKG9mZnNldFgsIG9mZnNldFkpLnNldERpc3BsYXlTaXplKGRyYXdXLCBkcmF3SCk7XG5cbiAgICAvLyBEcmF3IGVuZ3JhdmVkIGRvdWJsZSBmb2xpbyBib3JkZXIgYXJvdW5kIGF0bGFzIG1hcFxuICAgIHRoaXMuZnJhbWVHcmFwaGljcy5jbGVhcigpO1xuICAgIHRoaXMuZnJhbWVHcmFwaGljcy5saW5lU3R5bGUoMi41LCAweDVjNGIzYiwgMC45KTtcbiAgICB0aGlzLmZyYW1lR3JhcGhpY3Muc3Ryb2tlUmVjdChvZmZzZXRYIC0gMiwgb2Zmc2V0WSAtIDIsIGRyYXdXICsgNCwgZHJhd0ggKyA0KTtcbiAgICB0aGlzLmZyYW1lR3JhcGhpY3MubGluZVN0eWxlKDEsIDB4OGY3YTVjLCAwLjcpO1xuICAgIHRoaXMuZnJhbWVHcmFwaGljcy5zdHJva2VSZWN0KG9mZnNldFggLSA2LCBvZmZzZXRZIC0gNiwgZHJhd1cgKyAxMiwgZHJhd0ggKyAxMik7XG5cbiAgICB0aGlzLmxlZ2VuZFRleHQuc2V0UG9zaXRpb24ob2Zmc2V0WCArIGRyYXdXICogMC41LCBvZmZzZXRZICsgZHJhd0ggKyA5KTtcbiAgICB0aGlzLmxlZ2VuZFRleHQuc2V0VmlzaWJsZSh2aWV3SCA+IDQ1MCAmJiBkcmF3VyA+IDU0MCk7XG5cbiAgICAvLyBSZXBvc2l0aW9uIHBvcnQgbGFiZWxzXG4gICAgZm9yIChjb25zdCBbcGlkLCB0eHRdIG9mIHRoaXMucG9ydExhYmVscy5lbnRyaWVzKCkpIHtcbiAgICAgIGNvbnN0IHAgPSB0aGlzLnNpbS5wb3J0c1twaWRdO1xuICAgICAgY29uc3QgcG9zID0gdGhpcy5ub3JtVG9Xb3JsZChwLm54LCBwLm55KTtcbiAgICAgIGNvbnN0IHlPZmZzZXQgPSBwaWQgPT09ICdhbGV4YW5kcmlhJyA/IC0yNCA6IDExO1xuICAgICAgdHh0LnNldFBvc2l0aW9uKHBvcy54LCBwb3MueSArIHlPZmZzZXQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgbm9ybVRvV29ybGQobng6IG51bWJlciwgbnk6IG51bWJlcik6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHg6IHRoaXMubWFwUmVjdC54ICsgbnggKiB0aGlzLm1hcFJlY3QudyxcbiAgICAgIHk6IHRoaXMubWFwUmVjdC55ICsgbnkgKiB0aGlzLm1hcFJlY3QuaCxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBoYW5kbGVTaW1FdmVudChldjogU2ltRXZlbnQpOiB2b2lkIHtcbiAgICBpZiAoZXYudHlwZSA9PT0gJ291dGJyZWFrX3NsaXAnIHx8IGV2LnR5cGUgPT09ICdzbXVnZ2xlcl9sYW5kZWQnKSB7XG4gICAgICB0aGlzLm91dGJyZWFrRmxhc2ggPSAxLjA7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXlSb2RlbnRTY3V0dGxlKCk7XG4gICAgICBpZiAoZXYubnggIT09IHVuZGVmaW5lZCAmJiBldi5ueSAhPT0gdW5kZWZpbmVkKSB7XG4gICAgICAgIHRoaXMuc3Bhd25DYWxsb3V0KGV2Lm54LCBldi5ueSwgJ09VVEJSRUFLIScsICcjOGIyZTI2Jyk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnc211Z2dsZXJfaW50ZXJjZXB0ZWQnKSB7XG4gICAgICB0aGlzLnNvdW5kTWdyLnBsYXlJbnRlcmNlcHQoKTtcbiAgICAgIGlmIChldi5ueCAhPT0gdW5kZWZpbmVkICYmIGV2Lm55ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdGhpcy5zcGF3bkNhbGxvdXQoZXYubngsIGV2Lm55LCBgSW50ZXJjZXB0ZWQgKyR7ZXYudmFsdWUgPz8gMzV9ZGAsICcjMmY1YTNhJyk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChldi50eXBlID09PSAnc2hpcF9jbGVhcmVkJykge1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5Q29pbigpO1xuICAgICAgaWYgKGV2Lm54ICE9PSB1bmRlZmluZWQgJiYgZXYubnkgIT09IHVuZGVmaW5lZCAmJiBldi52YWx1ZSkge1xuICAgICAgICB0aGlzLnNwYXduQ2FsbG91dChldi5ueCwgZXYubnksIGArJHtldi52YWx1ZX0gRHVjYXRzYCwgJyM2ZTRjMWEnKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKGV2LnR5cGUgPT09ICdzaGlwX3F1YXJhbnRpbmVkJykge1xuICAgICAgdGhpcy5zb3VuZE1nci5wbGF5QmVsbCgpO1xuICAgIH0gZWxzZSBpZiAoZXYudHlwZSA9PT0gJ2VtZXJnZW5jeV9ncmFpbicpIHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheUNvaW4oKTtcbiAgICAgIGlmIChldi5ueCAhPT0gdW5kZWZpbmVkICYmIGV2Lm55ICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgdGhpcy5zcGF3bkNhbGxvdXQoZXYubngsIGV2Lm55LCAnK0dyYWluIENvbnZveScsICcjMmY1YTNhJyk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkNhbGxvdXQobng6IG51bWJlciwgbnk6IG51bWJlciwgbGFiZWw6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIC8vIEtlZXAgYXQgbW9zdCAyIGFjdGl2ZSBjYWxsb3V0cyBzbyBmYXN0IHNpbXVsYXRpb24ganVtcHMgbmV2ZXIgc3RhY2sgb3ZlcmxhcHBpbmcgdGV4dFxuICAgIHdoaWxlICh0aGlzLmNhbGxvdXRzLmxlbmd0aCA+PSAyKSB7XG4gICAgICBjb25zdCBvbGRlc3QgPSB0aGlzLmNhbGxvdXRzLnNoaWZ0KCk7XG4gICAgICBvbGRlc3Q/LnRleHQuZGVzdHJveSgpO1xuICAgIH1cbiAgICBjb25zdCBwb3MgPSB0aGlzLm5vcm1Ub1dvcmxkKG54LCBueSk7XG4gICAgY29uc3Qgc3RhZ2dlclkgPSB0aGlzLmNhbGxvdXRzLmxlbmd0aCAqIDIyO1xuICAgIGNvbnN0IHR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwb3MueCwgcG9zLnkgLSAxMiAtIHN0YWdnZXJZLCBsYWJlbCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0NiwgMjM4LCAyMjAsIDAuOTIpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA1LCB5OiAyIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoMTUpO1xuICAgIHRoaXMuY2FsbG91dHMucHVzaCh7IHRleHQ6IHR4dCwgYWdlOiAwLCBkdXJhdGlvbjogMS41LCBzdGFydFk6IHBvcy55IC0gMTIgLSBzdGFnZ2VyWSB9KTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHRTZWMgPSBNYXRoLm1pbigwLjEsIGRlbHRhIC8gMTAwMCk7XG4gICAgdGhpcy5wdWxzZVRpbWUgKz0gZHRTZWM7XG5cbiAgICAvLyBBZHZhbmNlIHNpbXVsYXRpb24gaW4gcmVhbCB0aW1lIHdoZW4gcGxheWluZ1xuICAgIGlmICh0aGlzLnNpbS5zY3JlZW4gPT09ICdwbGF5aW5nJykge1xuICAgICAgdGhpcy5zaW0uc3RlcChkdFNlYyk7XG4gICAgfVxuXG4gICAgdGhpcy5kcmF3Um91dGVzQW5kSGFsb3MoKTtcbiAgICB0aGlzLnN5bmNTaGlwU3ByaXRlcygpO1xuICAgIHRoaXMudXBkYXRlQ2FsbG91dHMoZHRTZWMpO1xuICAgIHRoaXMuZHJhd091dGJyZWFrVmlnbmV0dGUoZHRTZWMpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3Um91dGVzQW5kSGFsb3MoKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMucm91dGVHcmFwaGljcztcbiAgICBjb25zdCBoID0gdGhpcy5oYWxvR3JhcGhpY3M7XG4gICAgZy5jbGVhcigpO1xuICAgIGguY2xlYXIoKTtcblxuICAgIGNvbnN0IHBvcnRJZHMgPSBPYmplY3Qua2V5cyh0aGlzLnNpbS5wb3J0cykgYXMgUG9ydElkW107XG4gICAgZm9yIChjb25zdCBwaWQgb2YgcG9ydElkcykge1xuICAgICAgaWYgKHBpZCA9PT0gJ3ZlbmljZScpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgcG9ydCA9IHRoaXMuc2ltLnBvcnRzW3BpZF07XG4gICAgICBjb25zdCBpc0dyYWluID0gcG9ydC5yb3V0ZVR5cGUgPT09ICdncmFpbic7XG4gICAgICBjb25zdCBiYXNlQ29sb3IgPSBpc0dyYWluID8gMHg5YTZiMjggOiAweDdiMzMzMDtcbiAgICAgIGNvbnN0IHB1bHNlQWxwaGEgPSAwLjM0ICsgMC4xOCAqIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogMi4yICsgcG9ydC5wbGFndWVPbnNldE1vbnRoKTtcblxuICAgICAgZy5saW5lU3R5bGUoMi4yLCBiYXNlQ29sb3IsIHB1bHNlQWxwaGEgKyBwb3J0LnBsYWd1ZUludGVuc2l0eSAqIDAuMjUpO1xuICAgICAgZy5iZWdpblBhdGgoKTtcbiAgICAgIHBvcnQud2F5cG9pbnRzLmZvckVhY2goKHdwLCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgcHQgPSB0aGlzLm5vcm1Ub1dvcmxkKHdwLm54LCB3cC5ueSk7XG4gICAgICAgIGlmIChpZHggPT09IDApIGcubW92ZVRvKHB0LngsIHB0LnkpO1xuICAgICAgICBlbHNlIGcubGluZVRvKHB0LngsIHB0LnkpO1xuICAgICAgfSk7XG4gICAgICBnLnN0cm9rZVBhdGgoKTtcblxuICAgICAgLy8gQW5pbWF0ZWQgZGlyZWN0aW9uYWwgYmVhZCBwdWxzaW5nIGFsb25nIHRoZSB0cmFkZSByb3V0ZSB0b3dhcmQgVmVuaWNlXG4gICAgICBjb25zdCBiZWFkVCA9ICh0aGlzLnB1bHNlVGltZSAqIDAuMTQgKyBwb3J0LnBsYWd1ZU9uc2V0TW9udGggKiAwLjE3KSAlIDE7XG4gICAgICBjb25zdCBzZWdJZHggPSBNYXRoLm1pbihcbiAgICAgICAgcG9ydC53YXlwb2ludHMubGVuZ3RoIC0gMixcbiAgICAgICAgTWF0aC5mbG9vcihiZWFkVCAqIChwb3J0LndheXBvaW50cy5sZW5ndGggLSAxKSlcbiAgICAgICk7XG4gICAgICBjb25zdCBsb2NhbFQgPSBiZWFkVCAqIChwb3J0LndheXBvaW50cy5sZW5ndGggLSAxKSAtIHNlZ0lkeDtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLm5vcm1Ub1dvcmxkKHBvcnQud2F5cG9pbnRzW3NlZ0lkeF0ubngsIHBvcnQud2F5cG9pbnRzW3NlZ0lkeF0ubnkpO1xuICAgICAgY29uc3QgYiA9IHRoaXMubm9ybVRvV29ybGQocG9ydC53YXlwb2ludHNbc2VnSWR4ICsgMV0ubngsIHBvcnQud2F5cG9pbnRzW3NlZ0lkeCArIDFdLm55KTtcbiAgICAgIGcuZmlsbFN0eWxlKGJhc2VDb2xvciwgMC43Mik7XG4gICAgICBnLmZpbGxDaXJjbGUoYS54ICsgKGIueCAtIGEueCkgKiBsb2NhbFQsIGEueSArIChiLnkgLSBhLnkpICogbG9jYWxULCAzLjIpO1xuICAgIH1cblxuICAgIC8vIFN1YnRsZSBkYXNoZWQgc2hhZG93IHBhdGggZm9yIHNtdWdnbGVycyBhbG9uZyBEYWxtYXRpYW4gY29hc3RcbiAgICBnLmxpbmVTdHlsZSgxLjQsIDB4M2IzMTJhLCAwLjI4KTtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IFNNVUdHTEVSX1dBWVBPSU5UUy5sZW5ndGggLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLm5vcm1Ub1dvcmxkKFNNVUdHTEVSX1dBWVBPSU5UU1tpXS5ueCwgU01VR0dMRVJfV0FZUE9JTlRTW2ldLm55KTtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLm5vcm1Ub1dvcmxkKFNNVUdHTEVSX1dBWVBPSU5UU1tpICsgMV0ubngsIFNNVUdHTEVSX1dBWVBPSU5UU1tpICsgMV0ubnkpO1xuICAgICAgZy5saW5lQmV0d2VlbihhLngsIGEueSwgYi54LCBiLnkpO1xuICAgIH1cblxuICAgIC8vIFBvcnQgbWFya2VycyAmIHB1bHNpbmcgY3JpbXNvbiBwbGFndWUgcmluZ3NcbiAgICBmb3IgKGNvbnN0IHBpZCBvZiBwb3J0SWRzKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5zaW0ucG9ydHNbcGlkXTtcbiAgICAgIGNvbnN0IHB0ID0gdGhpcy5ub3JtVG9Xb3JsZChwLm54LCBwLm55KTtcblxuICAgICAgaWYgKHBpZCA9PT0gJ3ZlbmljZScpIHtcbiAgICAgICAgY29uc3QgcmluZ0NvbG9yID1cbiAgICAgICAgICB0aGlzLnNpbS5xdWFyYW50aW5lUG9saWN5ID09PSAncXVhcmFudGluYTQwJ1xuICAgICAgICAgICAgPyAweDhiMmUyNlxuICAgICAgICAgICAgOiB0aGlzLnNpbS5xdWFyYW50aW5lUG9saWN5ID09PSAnaW5zcGVjdDE0J1xuICAgICAgICAgICAgPyAweDlhNmIyOFxuICAgICAgICAgICAgOiAweDNkNWE0NTtcbiAgICAgICAgY29uc3QgcmluZ1JhZGl1cyA9IDE1ICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAzKSAqIDIuNTtcbiAgICAgICAgaC5saW5lU3R5bGUoMi41LCByaW5nQ29sb3IsIDAuODUpO1xuICAgICAgICBoLnN0cm9rZUNpcmNsZShwdC54LCBwdC55LCByaW5nUmFkaXVzKTtcbiAgICAgICAgaC5maWxsU3R5bGUoMHg4YjJlMjYsIDAuOTUpO1xuICAgICAgICBoLmZpbGxDaXJjbGUocHQueCwgcHQueSwgNS41KTtcbiAgICAgICAgaC5saW5lU3R5bGUoMS41LCAweGYzZWFkNiwgMC45NSk7XG4gICAgICAgIGguc3Ryb2tlQ2lyY2xlKHB0LngsIHB0LnksIDUuNSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpZiAocC5wbGFndWVJbnRlbnNpdHkgPiAwLjA4KSB7XG4gICAgICAgICAgY29uc3QgciA9IDggKyBwLnBsYWd1ZUludGVuc2l0eSAqIDE4ICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiAzLjEgKyBwLnBsYWd1ZU9uc2V0TW9udGgpICogMy41O1xuICAgICAgICAgIGguZmlsbFN0eWxlKDB4OGIyZTI2LCAwLjE2ICsgcC5wbGFndWVJbnRlbnNpdHkgKiAwLjIyKTtcbiAgICAgICAgICBoLmZpbGxDaXJjbGUocHQueCwgcHQueSwgcik7XG4gICAgICAgICAgaC5saW5lU3R5bGUoMS41LCAweDhiMmUyNiwgMC41NSk7XG4gICAgICAgICAgaC5zdHJva2VDaXJjbGUocHQueCwgcHQueSwgcik7XG4gICAgICAgIH1cbiAgICAgICAgaC5maWxsU3R5bGUoMHgzYTJjMjIsIDAuOTUpO1xuICAgICAgICBoLmZpbGxDaXJjbGUocHQueCwgcHQueSwgNC41KTtcbiAgICAgICAgaC5saW5lU3R5bGUoMS4yLCAweGYzZWFkNiwgMC45KTtcbiAgICAgICAgaC5zdHJva2VDaXJjbGUocHQueCwgcHQueSwgNC41KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHN5bmNTaGlwU3ByaXRlcygpOiB2b2lkIHtcbiAgICBjb25zdCBhY3RpdmVJZHMgPSBuZXcgU2V0PG51bWJlcj4oKTtcbiAgICBjb25zdCBzaGlwU2NhbGUgPSBNYXRoLm1heCgwLjE0LCBNYXRoLm1pbigwLjIxLCB0aGlzLm1hcFJlY3QudyAvIDU0MDApKTtcblxuICAgIGZvciAoY29uc3Qgc2hpcCBvZiB0aGlzLnNpbS5zaGlwcykge1xuICAgICAgYWN0aXZlSWRzLmFkZChzaGlwLmlkKTtcbiAgICAgIGxldCBzcHJpdGUgPSB0aGlzLnNoaXBTcHJpdGVzLmdldChzaGlwLmlkKTtcbiAgICAgIGlmICghc3ByaXRlKSB7XG4gICAgICAgIGNvbnN0IGtleSA9IHNoaXAuaXNTbXVnZ2xlciA/ICdzbXVnZ2xlcl9ib2F0JyA6ICdtZXJjaGFudF9zaGlwJztcbiAgICAgICAgc3ByaXRlID0gdGhpcy5hZGQuaW1hZ2UoMCwgMCwga2V5KS5zZXREZXB0aCgxMCk7XG4gICAgICAgIHNwcml0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUsIGhpdEFyZWE6IG5ldyBQaGFzZXIuR2VvbS5DaXJjbGUoMTI4LCAxMjgsIDEyOCksIGhpdEFyZWFDYWxsYmFjazogUGhhc2VyLkdlb20uQ2lyY2xlLkNvbnRhaW5zIH0pO1xuICAgICAgICBjb25zdCBjYXB0dXJlZElkID0gc2hpcC5pZDtcbiAgICAgICAgc3ByaXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgICAgY29uc3QgY3VycmVudCA9IHRoaXMuc2ltLmdldFNoaXBCeUlkKGNhcHR1cmVkSWQpO1xuICAgICAgICAgIGlmICghY3VycmVudCkgcmV0dXJuO1xuICAgICAgICAgIGlmIChjdXJyZW50LmlzU211Z2dsZXIpIHtcbiAgICAgICAgICAgIHRoaXMuc2ltLmludGVyY2VwdFNtdWdnbGVyKGNhcHR1cmVkSWQpO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnNvdW5kTWdyLnBsYXlRdWlsbCgpO1xuICAgICAgICAgICAgdGhpcy5zaW0uc2VsZWN0U2hpcChjYXB0dXJlZElkKTtcbiAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnNoaXBTcHJpdGVzLnNldChzaGlwLmlkLCBzcHJpdGUpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBwdCA9IHRoaXMubm9ybVRvV29ybGQoc2hpcC5ueCwgc2hpcC5ueSk7XG4gICAgICBjb25zdCBib2IgPSBNYXRoLnNpbih0aGlzLnB1bHNlVGltZSAqIDMuMiArIHNoaXAuaWQpICogMi4yO1xuICAgICAgc3ByaXRlLnNldFBvc2l0aW9uKHB0LngsIHB0LnkgKyBib2IpO1xuICAgICAgc3ByaXRlLnNldFNjYWxlKHNoaXBTY2FsZSk7XG4gICAgICBzcHJpdGUuc2V0RmxpcFgoTWF0aC5jb3Moc2hpcC5oZWFkaW5nKSA8IDApO1xuXG4gICAgICAvLyBEcmF3IHNlbGVjdGlvbiByaW5nIG9yIHNtdWdnbGVyIGFsZXJ0IGhhbG9cbiAgICAgIGlmICh0aGlzLnNpbS5zZWxlY3RlZFNoaXBJZCA9PT0gc2hpcC5pZCkge1xuICAgICAgICB0aGlzLmhhbG9HcmFwaGljcy5saW5lU3R5bGUoMi40LCAweDJiMjExOCwgMC45NSk7XG4gICAgICAgIHRoaXMuaGFsb0dyYXBoaWNzLnN0cm9rZUNpcmNsZShwdC54LCBwdC55ICsgYm9iLCAyMik7XG4gICAgICB9IGVsc2UgaWYgKHNoaXAuaXNTbXVnZ2xlcikge1xuICAgICAgICBjb25zdCBwdWxzZSA9IDE4ICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiA3KSAqIDQ7XG4gICAgICAgIHRoaXMuaGFsb0dyYXBoaWNzLmxpbmVTdHlsZSgyLjIsIDB4OGIyZTI2LCAwLjkpO1xuICAgICAgICB0aGlzLmhhbG9HcmFwaGljcy5zdHJva2VDaXJjbGUocHQueCwgcHQueSArIGJvYiwgcHVsc2UpO1xuICAgICAgfSBlbHNlIGlmIChzaGlwLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmVkJykge1xuICAgICAgICB0aGlzLmhhbG9HcmFwaGljcy5saW5lU3R5bGUoMS44LCAweDlhNmIyOCwgMC44NSk7XG4gICAgICAgIHRoaXMuaGFsb0dyYXBoaWNzLnN0cm9rZUNpcmNsZShwdC54LCBwdC55ICsgYm9iLCAxNik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRGVzdHJveSBkZXBhcnRlZCBzcHJpdGVzXG4gICAgZm9yIChjb25zdCBbaWQsIHNwcml0ZV0gb2YgdGhpcy5zaGlwU3ByaXRlcy5lbnRyaWVzKCkpIHtcbiAgICAgIGlmICghYWN0aXZlSWRzLmhhcyhpZCkpIHtcbiAgICAgICAgc3ByaXRlLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5zaGlwU3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlQ2FsbG91dHMoZHRTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmNhbGxvdXRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBjID0gdGhpcy5jYWxsb3V0c1tpXTtcbiAgICAgIGMuYWdlICs9IGR0U2VjO1xuICAgICAgY29uc3QgdCA9IGMuYWdlIC8gYy5kdXJhdGlvbjtcbiAgICAgIGlmICh0ID49IDEpIHtcbiAgICAgICAgYy50ZXh0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jYWxsb3V0cy5zcGxpY2UoaSwgMSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjLnRleHQuc2V0WShjLnN0YXJ0WSAtIHQgKiAyOCk7XG4gICAgICAgIGMudGV4dC5zZXRBbHBoYSgxIC0gdCAqIHQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd091dGJyZWFrVmlnbmV0dGUoZHRTZWM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudmlnbmV0dGVHcmFwaGljcy5jbGVhcigpO1xuICAgIGlmICh0aGlzLm91dGJyZWFrRmxhc2ggPD0gMC4wMSkgcmV0dXJuO1xuICAgIHRoaXMub3V0YnJlYWtGbGFzaCA9IE1hdGgubWF4KDAsIHRoaXMub3V0YnJlYWtGbGFzaCAtIGR0U2VjICogMC44NSk7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuICAgIHRoaXMudmlnbmV0dGVHcmFwaGljcy5saW5lU3R5bGUoMTgsIDB4N2MyMjFiLCB0aGlzLm91dGJyZWFrRmxhc2ggKiAwLjQ1KTtcbiAgICB0aGlzLnZpZ25ldHRlR3JhcGhpY3Muc3Ryb2tlUmVjdCgwLCAwLCB3LCBoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IFF1YXJhbnRpbmFTaW0gfSBmcm9tICcuLi9zaW0vc2ltdWxhdGlvbic7XG5pbXBvcnQgeyBTb3VuZE1hbmFnZXIgfSBmcm9tICcuLi9hdWRpby9zb3VuZE1hbmFnZXInO1xuaW1wb3J0IHsgTGFib3JQb2xpY3ksIFF1YXJhbnRpbmVQb2xpY3ksIFNpbUV2ZW50IH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgRU1FUkdFTkNZX0dSQUlOX0NPU1QgfSBmcm9tICcuLi9kYXRhL2hpc3RvcmljYWxEYXRhJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogUXVhcmFudGluYVNpbTtcbiAgcHJpdmF0ZSBzb3VuZE1ncjogU291bmRNYW5hZ2VyO1xuXG4gIHByaXZhdGUgaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gIHByaXZhdGUgaHVkQm9keSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdodWQtYm9keScpITtcbiAgcHJpdmF0ZSB0aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBnYW1lb3Zlck92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItb3ZlcmxheScpITtcbiAgcHJpdmF0ZSBidG5TdGFydCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5SZXN0YXJ0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1yZXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBzdGF0RGF0ZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LWRhdGUnKSE7XG4gIHByaXZhdGUgc3RhdFBvcCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXBvcCcpITtcbiAgcHJpdmF0ZSBzdGF0SW5mID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtaW5mJykhO1xuICBwcml2YXRlIHN0YXRDb2luID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtY29pbicpITtcbiAgcHJpdmF0ZSBzdGF0R3JhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1ncmFpbicpITtcbiAgcHJpdmF0ZSBzdGF0V2FnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdzdGF0LXdhZ2UnKSE7XG5cbiAgcHJpdmF0ZSBldmVudEJhbm5lciA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1iYW5uZXInKSE7XG4gIHByaXZhdGUgbWFuaWZlc3RDYXJkID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hbmlmZXN0LWNhcmQnKSE7XG4gIHByaXZhdGUgbWFuaWZlc3ROYW1lID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hbmlmZXN0LXNoaXAtbmFtZScpITtcbiAgcHJpdmF0ZSBtYW5pZmVzdEJhZGdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hbmlmZXN0LWJhZGdlJykhO1xuICBwcml2YXRlIG1hbmlmZXN0TWV0YSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdtYW5pZmVzdC1tZXRhJykhO1xuICBwcml2YXRlIG1hbmlmZXN0UnVtb3IgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnbWFuaWZlc3QtcnVtb3InKSE7XG4gIHByaXZhdGUgbWFuaWZlc3RBY3Rpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ21hbmlmZXN0LWFjdGlvbnMnKSE7XG5cbiAgcHJpdmF0ZSBsZWRnZXJQYW5lbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWRnZXItcGFuZWwnKSE7XG4gIHByaXZhdGUgYnRuTGVkZ2VyVG9nZ2xlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1sZWRnZXItdG9nZ2xlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuRW1lcmdlbmN5R3JhaW4gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWVtZXJnZW5jeS1ncmFpbicpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICBwcml2YXRlIGJ0bk11dGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLW11dGUnKSBhcyBIVE1MQnV0dG9uRWxlbWVudDtcblxuICBwcml2YXRlIGt2SGVsZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdrdi1oZWxkJykhO1xuICBwcml2YXRlIGt2U211Z2dsZXJzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2t2LXNtdWdnbGVycycpITtcbiAgcHJpdmF0ZSBrdkxhYm9yID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2t2LWxhYm9yJykhO1xuICBwcml2YXRlIGt2V2FnZURlbWFuZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdrdi13YWdlLWRlbWFuZCcpITtcbiAgcHJpdmF0ZSBrdlBheXJvbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna3YtcGF5cm9sbCcpITtcbiAgcHJpdmF0ZSBrdkhhcnZlc3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgna3YtaGFydmVzdCcpITtcblxuICBwcml2YXRlIGF0bGFzQ2hhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYXRsYXMtY2hhcnQnKSE7XG4gIHByaXZhdGUgY2hyb25pY2xlTGlzdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjaHJvbmljbGUtbGlzdCcpITtcblxuICBwcml2YXRlIGVuZFN1YnRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdWJ0aXRsZScpITtcbiAgcHJpdmF0ZSBlbmRUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtdGl0bGUnKSE7XG4gIHByaXZhdGUgZW5kRGVzYyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtZGVzYycpITtcbiAgcHJpdmF0ZSBlbmRTdW1tYXJ5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5JykhO1xuXG4gIHByaXZhdGUgYmFubmVyVGltZXI6IG51bWJlciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGFjdGl2ZVRhYjogJ3BvcnQnIHwgJ3dhZ2UnIHwgJ2dyYXBoJyA9ICdwb3J0JztcbiAgcHJpdmF0ZSBsYXN0UmVuZGVyZWRNYW5pZmVzdElkOiBudW1iZXIgfCBudWxsID0gLTE7XG4gIHByaXZhdGUgbGFzdEhpc3RvcnlDb3VudCA9IC0xO1xuXG4gIGNvbnN0cnVjdG9yKHNpbTogUXVhcmFudGluYVNpbSwgc291bmRNZ3I6IFNvdW5kTWFuYWdlcikge1xuICAgIHRoaXMuc2ltID0gc2ltO1xuICAgIHRoaXMuc291bmRNZ3IgPSBzb3VuZE1ncjtcbiAgICB0aGlzLmJpbmRFdmVudHMoKTtcbiAgICB0aGlzLnNpbS5vbignc3RhdGVDaGFuZ2VkJywgKCkgPT4gdGhpcy5yZW5kZXIoKSk7XG4gICAgdGhpcy5zaW0ub24oJ2V2ZW50JywgKGV2OiBTaW1FdmVudCkgPT4gdGhpcy5oYW5kbGVTaW1FdmVudChldikpO1xuICB9XG5cbiAgcHVibGljIHNldFJlYWR5KCk6IHZvaWQge1xuICAgIHRoaXMuYnRuU3RhcnQuZGlzYWJsZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJ0blN0YXJ0LnRleHRDb250ZW50ID0gJ1N0YXJ0IFx1MjAxNCBBc3N1bWUgT2ZmaWNlJztcbiAgICB0aGlzLnJlbmRlcigpO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kRXZlbnRzKCk6IHZvaWQge1xuICAgIGNvbnN0IHRyaWdnZXJTdGFydCA9ICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheUJlbGwoKTtcbiAgICAgIHRoaXMuc2ltLnN0YXJ0R2FtZSgpO1xuICAgIH07XG4gICAgdGhpcy5idG5TdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsIHRyaWdnZXJTdGFydCk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiA9PT0gJ3RpdGxlJyAmJiAoZS5rZXkgPT09ICdFbnRlcicgfHwgZS5rZXkgPT09ICcgJykpIHtcbiAgICAgICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgICB0cmlnZ2VyU3RhcnQoKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuYnRuUmVzdGFydC5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheUJlbGwoKTtcbiAgICAgIHRoaXMuc2ltLnJlc2V0KHRydWUpO1xuICAgIH0pO1xuXG4gICAgLy8gU3BlZWQgY29udHJvbHNcbiAgICAoWzAsIDEsIDJdIGFzIGNvbnN0KS5mb3JFYWNoKChzcGQpID0+IHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKGBidG4tc3BlZWQtJHtzcGR9YCk7XG4gICAgICBidG4/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kTWdyLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICAgIHRoaXMuc291bmRNZ3IucGxheVF1aWxsKCk7XG4gICAgICAgIHRoaXMuc2ltLnNldFNwZWVkKHNwZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIC8vIE11dGUgdG9nZ2xlXG4gICAgdGhpcy5idG5NdXRlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZE1nci51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3QgbXV0ZWQgPSB0aGlzLnNvdW5kTWdyLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ1NvdW5kOiBPZmYnIDogJ1NvdW5kOiBPbic7XG4gICAgfSk7XG5cbiAgICAvLyBNb2JpbGUgbGVkZ2VyIGRyYXdlciB0b2dnbGVcbiAgICB0aGlzLmJ0bkxlZGdlclRvZ2dsZS5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IucGxheVF1aWxsKCk7XG4gICAgICBjb25zdCBjb2xsYXBzZWQgPSB0aGlzLmxlZGdlclBhbmVsLmNsYXNzTGlzdC50b2dnbGUoJ2NvbGxhcHNlZC1tb2JpbGUnKTtcbiAgICAgIHRoaXMuYnRuTGVkZ2VyVG9nZ2xlLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFjb2xsYXBzZWQpO1xuICAgIH0pO1xuXG4gICAgLy8gTGVkZ2VyIHRhYnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignLnRhYi1idG4nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgdGhpcy5zb3VuZE1nci5wbGF5UXVpbGwoKTtcbiAgICAgICAgY29uc3QgdGFiID0gYnRuLmRhdGFzZXQudGFiIGFzICdwb3J0JyB8ICd3YWdlJyB8ICdncmFwaCc7XG4gICAgICAgIHRoaXMuYWN0aXZlVGFiID0gdGFiO1xuICAgICAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsKCcudGFiLWJ0bicpLmZvckVhY2goKGIpID0+IGIuY2xhc3NMaXN0LnJlbW92ZSgnYWN0aXZlJykpO1xuICAgICAgICBidG4uY2xhc3NMaXN0LmFkZCgnYWN0aXZlJyk7XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWItcG9ydCcpIS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCB0YWIgIT09ICdwb3J0Jyk7XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWItd2FnZScpIS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCB0YWIgIT09ICd3YWdlJyk7XG4gICAgICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0YWItZ3JhcGgnKSEuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgdGFiICE9PSAnZ3JhcGgnKTtcbiAgICAgICAgaWYgKHRhYiA9PT0gJ2dyYXBoJykge1xuICAgICAgICAgIHRoaXMucmVuZGVyR3JhcGhBbmRDaHJvbmljbGUodHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gUXVhcmFudGluZSBwb2xpY3kgYnV0dG9uc1xuICAgIGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1wb2xpY3ldJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmRNZ3IudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zb3VuZE1nci5wbGF5QmVsbCgpO1xuICAgICAgICB0aGlzLnNpbS5zZXRRdWFyYW50aW5lUG9saWN5KGJ0bi5kYXRhc2V0LnBvbGljeSBhcyBRdWFyYW50aW5lUG9saWN5KTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgLy8gTGFib3IgcG9saWN5IGJ1dHRvbnNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtbGFib3JdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmRNZ3IudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgICAgdGhpcy5zb3VuZE1nci5wbGF5UXVpbGwoKTtcbiAgICAgICAgdGhpcy5zaW0uc2V0TGFib3JQb2xpY3koYnRuLmRhdGFzZXQubGFib3IgYXMgTGFib3JQb2xpY3kpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICAvLyBFbWVyZ2VuY3kgZ3JhaW4gYnV0dG9uXG4gICAgdGhpcy5idG5FbWVyZ2VuY3lHcmFpbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRNZ3IudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuc2ltLmJ1eUVtZXJnZW5jeUdyYWluKCk7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVNpbUV2ZW50KGV2OiBTaW1FdmVudCk6IHZvaWQge1xuICAgIGlmIChcbiAgICAgIGV2Lm1lc3NhZ2UgJiZcbiAgICAgIChldi50eXBlID09PSAnb3V0YnJlYWtfc2xpcCcgfHxcbiAgICAgICAgZXYudHlwZSA9PT0gJ3NtdWdnbGVyX2xhbmRlZCcgfHxcbiAgICAgICAgZXYudHlwZSA9PT0gJ3NtdWdnbGVyX2ludGVyY2VwdGVkJyB8fFxuICAgICAgICBldi50eXBlID09PSAnZW1lcmdlbmN5X2dyYWluJyB8fFxuICAgICAgICBldi50eXBlID09PSAncG9saWN5X2NoYW5nZWQnIHx8XG4gICAgICAgIGV2LnR5cGUgPT09ICdjaHJvbmljbGUnKVxuICAgICkge1xuICAgICAgY29uc3QgaXNQbGFndWUgPSBldi50eXBlID09PSAnb3V0YnJlYWtfc2xpcCcgfHwgZXYudHlwZSA9PT0gJ3NtdWdnbGVyX2xhbmRlZCcgfHwgZXYucG9zaXRpdmUgPT09IGZhbHNlO1xuICAgICAgdGhpcy5zaG93QmFubmVyKGV2Lm1lc3NhZ2UsIGlzUGxhZ3VlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dCYW5uZXIodGV4dDogc3RyaW5nLCBpc1BsYWd1ZTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuZXZlbnRCYW5uZXIudGV4dENvbnRlbnQgPSB0ZXh0O1xuICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LnRvZ2dsZSgncGxhZ3VlJywgaXNQbGFndWUpO1xuICAgIHRoaXMuZXZlbnRCYW5uZXIuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIGlmICh0aGlzLmJhbm5lclRpbWVyICE9PSBudWxsKSB7XG4gICAgICB3aW5kb3cuY2xlYXJUaW1lb3V0KHRoaXMuYmFubmVyVGltZXIpO1xuICAgIH1cbiAgICB0aGlzLmJhbm5lclRpbWVyID0gd2luZG93LnNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgdGhpcy5ldmVudEJhbm5lci5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfSwgMzQwMCk7XG4gIH1cblxuICBwdWJsaWMgcmVuZGVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHN0ID0gdGhpcy5zaW0uZ2V0UHVibGljU3RhdGUoKTtcblxuICAgIC8vIFNjcmVlbiB2aXNpYmlsaXR5XG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnRvZ2dsZSgnaGlkZGVuJywgc3Quc2NyZWVuICE9PSAndGl0bGUnKTtcbiAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzdC5zY3JlZW4gIT09ICdnYW1lb3ZlcicpO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5odWRCb2R5LmNsYXNzTGlzdC50b2dnbGUoJ2hpZGRlbicsIHN0LnNjcmVlbiAhPT0gJ3BsYXlpbmcnKTtcblxuICAgIGlmIChzdC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMucmVuZGVyR2FtZU92ZXIoKTtcbiAgICB9XG5cbiAgICAvLyBUb3AgSFVEIHN0YXRzXG4gICAgdGhpcy5zdGF0RGF0ZS50ZXh0Q29udGVudCA9IHN0LmRhdGVMYWJlbDtcbiAgICB0aGlzLnN0YXRQb3AudGV4dENvbnRlbnQgPSBzdC5wb3B1bGF0aW9uLnRvTG9jYWxlU3RyaW5nKCk7XG4gICAgdGhpcy5zdGF0UG9wLmNsYXNzTmFtZSA9IGBzdGF0LXZhbCAke3N0LnBvcHVsYXRpb24gPCA1MDAwMCA/ICdkYW5nZXInIDogc3QucG9wdWxhdGlvbiA8IDc1MDAwID8gJ3dhcm4nIDogJyd9YDtcblxuICAgIHRoaXMuc3RhdEluZi50ZXh0Q29udGVudCA9IGAke3N0LmluZmVjdGlvblJhdGUudG9GaXhlZCgxKX0lYDtcbiAgICB0aGlzLnN0YXRJbmYuY2xhc3NOYW1lID0gYHN0YXQtdmFsICR7c3QuaW5mZWN0aW9uUmF0ZSA+PSA4ID8gJ2RhbmdlcicgOiBzdC5pbmZlY3Rpb25SYXRlID49IDIgPyAnd2FybicgOiAnZ29vZCd9YDtcblxuICAgIHRoaXMuc3RhdENvaW4udGV4dENvbnRlbnQgPSBgJHtzdC50cmVhc3VyeX1kYDtcbiAgICB0aGlzLnN0YXRDb2luLmNsYXNzTmFtZSA9IGBzdGF0LXZhbCAke3N0LnRyZWFzdXJ5IDwgMCA/ICdkYW5nZXInIDogc3QudHJlYXN1cnkgPCAxNDAgPyAnd2FybicgOiAnJ31gO1xuXG4gICAgdGhpcy5zdGF0R3JhaW4udGV4dENvbnRlbnQgPSBgJHtzdC5ncmFpbk1vbnRocy50b0ZpeGVkKDEpfSBtb2A7XG4gICAgdGhpcy5zdGF0R3JhaW4uY2xhc3NOYW1lID0gYHN0YXQtdmFsICR7c3QuZ3JhaW5Nb250aHMgPCAxLjUgPyAnZGFuZ2VyJyA6IHN0LmdyYWluTW9udGhzIDwgMyA/ICd3YXJuJyA6ICdnb29kJ31gO1xuXG4gICAgdGhpcy5zdGF0V2FnZS50ZXh0Q29udGVudCA9IGAke3N0LndhZ2VJbmRleH0lYDtcbiAgICB0aGlzLnN0YXRXYWdlLmNsYXNzTmFtZSA9IGBzdGF0LXZhbCAke3N0LndhZ2VJbmRleCA+PSAxNjUgPyAnZGFuZ2VyJyA6IHN0LndhZ2VJbmRleCA+PSAxMjUgPyAnd2FybicgOiAnJ31gO1xuXG4gICAgLy8gU3BlZWQgYnV0dG9uc1xuICAgIChbMCwgMSwgMl0gYXMgY29uc3QpLmZvckVhY2goKHNwZCkgPT4ge1xuICAgICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoYGJ0bi1zcGVlZC0ke3NwZH1gKT8uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc3Quc3BlZWQgPT09IHNwZCk7XG4gICAgfSk7XG4gICAgdGhpcy5idG5NdXRlLnRleHRDb250ZW50ID0gdGhpcy5zb3VuZE1nci5pc011dGVkKCkgPyAnU291bmQ6IE9mZicgOiAnU291bmQ6IE9uJztcblxuICAgIC8vIFBvbGljeSBhY3RpdmUgY2FyZHNcbiAgICBkb2N1bWVudC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxCdXR0b25FbGVtZW50PignW2RhdGEtcG9saWN5XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGJ0bi5kYXRhc2V0LnBvbGljeSA9PT0gc3QucXVhcmFudGluZVBvbGljeSk7XG4gICAgfSk7XG4gICAgZG9jdW1lbnQucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWxhYm9yXScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIGJ0bi5kYXRhc2V0LmxhYm9yID09PSBzdC5sYWJvclBvbGljeSk7XG4gICAgfSk7XG5cbiAgICAvLyBQb3J0ICYgV2FnZSBsZWRnZXIgcmVhZG91dHNcbiAgICBjb25zdCBoZWxkQ291bnQgPSB0aGlzLnNpbS5zaGlwcy5maWx0ZXIoKHMpID0+IHMuc3RhdHVzID09PSAncXVhcmFudGluZWQnKS5sZW5ndGg7XG4gICAgdGhpcy5rdkhlbGQudGV4dENvbnRlbnQgPSBTdHJpbmcoaGVsZENvdW50KTtcbiAgICB0aGlzLmt2U211Z2dsZXJzLnRleHRDb250ZW50ID0gdGhpcy5zaW0uZ2V0U211Z2dsZXJUaHJlYXRMYWJlbCgpO1xuICAgIHRoaXMuYnRuRW1lcmdlbmN5R3JhaW4uZGlzYWJsZWQgPSBzdC50cmVhc3VyeSA8IEVNRVJHRU5DWV9HUkFJTl9DT1NUO1xuXG4gICAgdGhpcy5rdkxhYm9yLnRleHRDb250ZW50ID0gYCR7c3QubGFib3JQb29sUGN0fSVgO1xuICAgIHRoaXMua3ZXYWdlRGVtYW5kLnRleHRDb250ZW50ID0gYCR7c3Qud2FnZUluZGV4fSUgb2YgMTM0N2A7XG4gICAgdGhpcy5rdlBheXJvbGwudGV4dENvbnRlbnQgPSBgJHt0aGlzLnNpbS5nZXRNb250aGx5UGF5cm9sbCgpfSBEdWNhdHNgO1xuICAgIHRoaXMua3ZIYXJ2ZXN0LnRleHRDb250ZW50ID0gYCR7dGhpcy5zaW0uZ2V0TW9udGhseUxvY2FsSGFydmVzdCgpLnRvRml4ZWQoMil9IG1vL21vYDtcblxuICAgIC8vIFNoaXAgTWFuaWZlc3QgSW5zcGVjdG9yXG4gICAgdGhpcy5yZW5kZXJNYW5pZmVzdCgpO1xuXG4gICAgLy8gR3JhcGggJiBDaHJvbmljbGVcbiAgICBpZiAodGhpcy5hY3RpdmVUYWIgPT09ICdncmFwaCcgfHwgdGhpcy5zaW0uaGlzdG9yeS5sZW5ndGggIT09IHRoaXMubGFzdEhpc3RvcnlDb3VudCkge1xuICAgICAgdGhpcy5yZW5kZXJHcmFwaEFuZENocm9uaWNsZShmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJNYW5pZmVzdCgpOiB2b2lkIHtcbiAgICBjb25zdCBzaGlwID0gdGhpcy5zaW0uZ2V0U2hpcEJ5SWQodGhpcy5zaW0uc2VsZWN0ZWRTaGlwSWQpO1xuICAgIGlmICghc2hpcCkge1xuICAgICAgdGhpcy5tYW5pZmVzdENhcmQuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgICB0aGlzLmxhc3RSZW5kZXJlZE1hbmlmZXN0SWQgPSBudWxsO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIHRoaXMubWFuaWZlc3RDYXJkLmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIGNvbnN0IG9yaWdpblBvcnQgPSB0aGlzLnNpbS5wb3J0c1tzaGlwLm9yaWdpbl07XG4gICAgdGhpcy5tYW5pZmVzdE5hbWUudGV4dENvbnRlbnQgPSBzaGlwLm5hbWU7XG5cbiAgICBpZiAoc2hpcC5pc1NtdWdnbGVyKSB7XG4gICAgICB0aGlzLm1hbmlmZXN0QmFkZ2UudGV4dENvbnRlbnQgPSAnU211Z2dsZXInO1xuICAgICAgdGhpcy5tYW5pZmVzdEJhZGdlLmNsYXNzTmFtZSA9ICdiYWRnZSBwbGFndWUnO1xuICAgIH0gZWxzZSBpZiAob3JpZ2luUG9ydC5wbGFndWVJbnRlbnNpdHkgPj0gMC40NSkge1xuICAgICAgdGhpcy5tYW5pZmVzdEJhZGdlLnRleHRDb250ZW50ID0gJ0hpZ2ggUmlzayc7XG4gICAgICB0aGlzLm1hbmlmZXN0QmFkZ2UuY2xhc3NOYW1lID0gJ2JhZGdlIHBsYWd1ZSc7XG4gICAgfSBlbHNlIGlmIChvcmlnaW5Qb3J0LnBsYWd1ZUludGVuc2l0eSA+PSAwLjE1KSB7XG4gICAgICB0aGlzLm1hbmlmZXN0QmFkZ2UudGV4dENvbnRlbnQgPSAnV2F0Y2gnO1xuICAgICAgdGhpcy5tYW5pZmVzdEJhZGdlLmNsYXNzTmFtZSA9ICdiYWRnZSBzdXNwZWN0JztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5tYW5pZmVzdEJhZGdlLnRleHRDb250ZW50ID0gJ0NsZWFyIFBvcnQnO1xuICAgICAgdGhpcy5tYW5pZmVzdEJhZGdlLmNsYXNzTmFtZSA9ICdiYWRnZSBjbGVhbic7XG4gICAgfVxuXG4gICAgY29uc3QgY2FyZ29DYXAgPSBzaGlwLmNhcmdvLmNoYXJBdCgwKS50b1VwcGVyQ2FzZSgpICsgc2hpcC5jYXJnby5zbGljZSgxKTtcbiAgICBjb25zdCBob2xkVGV4dCA9XG4gICAgICBzaGlwLnN0YXR1cyA9PT0gJ3F1YXJhbnRpbmVkJ1xuICAgICAgICA/IGA8YnIvPjxzdHJvbmc+TGF6emFyZXR0byBIb2xkOjwvc3Ryb25nPiAke01hdGguY2VpbChzaGlwLmhvbGREYXlzUmVtYWluaW5nKX0gZGF5cyBsZWZ0YFxuICAgICAgICA6ICcnO1xuICAgIHRoaXMubWFuaWZlc3RNZXRhLmlubmVySFRNTCA9IGBcbiAgICAgIDxzdHJvbmc+T3JpZ2luOjwvc3Ryb25nPiAke29yaWdpblBvcnQubmFtZX0gKCR7b3JpZ2luUG9ydC5yZWdpb259KTxici8+XG4gICAgICA8c3Ryb25nPkNhcmdvOjwvc3Ryb25nPiAke2NhcmdvQ2FwfSAmYnVsbDsgPHN0cm9uZz5UYXJpZmY6PC9zdHJvbmc+ICR7c2hpcC50YXJpZmZWYWx1ZX1kICZidWxsOyA8c3Ryb25nPkdyYWluOjwvc3Ryb25nPiArJHtzaGlwLmdyYWluWWllbGQudG9GaXhlZCgxKX0gbW8ke2hvbGRUZXh0fVxuICAgIGA7XG4gICAgdGhpcy5tYW5pZmVzdFJ1bW9yLnRleHRDb250ZW50ID0gYFx1MjAxQyR7c2hpcC5ydW1vcn1cdTIwMURgO1xuXG4gICAgLy8gUmVidWlsZCBhY3Rpb24gYnV0dG9ucyBvbmx5IHdoZW4gc2VsZWN0ZWQgc2hpcCBjaGFuZ2VzXG4gICAgaWYgKHRoaXMubGFzdFJlbmRlcmVkTWFuaWZlc3RJZCAhPT0gc2hpcC5pZCkge1xuICAgICAgdGhpcy5sYXN0UmVuZGVyZWRNYW5pZmVzdElkID0gc2hpcC5pZDtcbiAgICAgIHRoaXMubWFuaWZlc3RBY3Rpb25zLmlubmVySFRNTCA9ICcnO1xuICAgICAgaWYgKHNoaXAuaXNTbXVnZ2xlcikge1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4taW5rIGNyaW1zb24nO1xuICAgICAgICBidG4uc3R5bGUuZ3JpZENvbHVtbiA9ICcxIC8gLTEnO1xuICAgICAgICBidG4udGV4dENvbnRlbnQgPSAnSW50ZXJjZXB0IFNtdWdnbGVyICgrMzVkKSc7XG4gICAgICAgIGJ0bi5vbmNsaWNrID0gKCkgPT4gdGhpcy5zaW0uaW50ZXJjZXB0U211Z2dsZXIoc2hpcC5pZCk7XG4gICAgICAgIHRoaXMubWFuaWZlc3RBY3Rpb25zLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBjb25zdCBvcmRlcnM6IEFycmF5PHsgbGFiZWw6IHN0cmluZzsgb3JkZXI6ICdhZG1pdCcgfCAnaG9sZDE0JyB8ICdob2xkNDAnIHwgJ3R1cm5hd2F5JzsgY2xzPzogc3RyaW5nIH0+ID0gW1xuICAgICAgICAgIHsgbGFiZWw6ICdBZG1pdCBOb3cnLCBvcmRlcjogJ2FkbWl0JyB9LFxuICAgICAgICAgIHsgbGFiZWw6ICdIb2xkIDE0ZCcsIG9yZGVyOiAnaG9sZDE0JyB9LFxuICAgICAgICAgIHsgbGFiZWw6ICdRdWFyYW50aW5hIDQwZCcsIG9yZGVyOiAnaG9sZDQwJywgY2xzOiAnY3JpbXNvbicgfSxcbiAgICAgICAgICB7IGxhYmVsOiAnVHVybiBBd2F5Jywgb3JkZXI6ICd0dXJuYXdheScgfSxcbiAgICAgICAgXTtcbiAgICAgICAgZm9yIChjb25zdCBvIG9mIG9yZGVycykge1xuICAgICAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgICAgIGJ0bi5jbGFzc05hbWUgPSBgYnRuLWluayAke28uY2xzID8/ICcnfWA7XG4gICAgICAgICAgYnRuLnRleHRDb250ZW50ID0gby5sYWJlbDtcbiAgICAgICAgICBidG4ub25jbGljayA9ICgpID0+IHtcbiAgICAgICAgICAgIHRoaXMuc291bmRNZ3IucGxheVF1aWxsKCk7XG4gICAgICAgICAgICB0aGlzLnNpbS5pc3N1ZVNoaXBPcmRlcihzaGlwLmlkLCBvLm9yZGVyKTtcbiAgICAgICAgICB9O1xuICAgICAgICAgIHRoaXMubWFuaWZlc3RBY3Rpb25zLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckdyYXBoQW5kQ2hyb25pY2xlKGZvcmNlOiBib29sZWFuKTogdm9pZCB7XG4gICAgaWYgKCFmb3JjZSAmJiB0aGlzLnNpbS5oaXN0b3J5Lmxlbmd0aCA9PT0gdGhpcy5sYXN0SGlzdG9yeUNvdW50KSByZXR1cm47XG4gICAgdGhpcy5sYXN0SGlzdG9yeUNvdW50ID0gdGhpcy5zaW0uaGlzdG9yeS5sZW5ndGg7XG5cbiAgICBjb25zdCBwdHMgPSB0aGlzLnNpbS5oaXN0b3J5O1xuICAgIGNvbnN0IFcgPSAyODA7XG4gICAgY29uc3QgSCA9IDEyMDtcbiAgICBjb25zdCBwYWRMID0gMjQ7XG4gICAgY29uc3QgcGFkUiA9IDg7XG4gICAgY29uc3QgcGFkVCA9IDEwO1xuICAgIGNvbnN0IHBhZEIgPSAxODtcbiAgICBjb25zdCBwbG90VyA9IFcgLSBwYWRMIC0gcGFkUjtcbiAgICBjb25zdCBwbG90SCA9IEggLSBwYWRUIC0gcGFkQjtcblxuICAgIGNvbnN0IG1heFggPSBNYXRoLm1heCgxMiwgcHRzLmxlbmd0aCAtIDEpO1xuICAgIGNvbnN0IHRvWCA9IChpZHg6IG51bWJlcikgPT4gcGFkTCArIChpZHggLyBtYXhYKSAqIHBsb3RXO1xuXG4gICAgY29uc3QgcG9wUGF0aCA9IHB0c1xuICAgICAgLm1hcCgocCwgaSkgPT4ge1xuICAgICAgICBjb25zdCB4ID0gdG9YKGkpO1xuICAgICAgICBjb25zdCB5ID0gcGFkVCArIHBsb3RIICogKDEgLSBNYXRoLm1heCgwLCBNYXRoLm1pbigxLCBwLnBvcHVsYXRpb24gLyAxMDAwMDApKSk7XG4gICAgICAgIHJldHVybiBgJHtpID09PSAwID8gJ00nIDogJ0wnfSR7eC50b0ZpeGVkKDEpfSwke3kudG9GaXhlZCgxKX1gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcgJyk7XG5cbiAgICBjb25zdCB3YWdlUGF0aCA9IHB0c1xuICAgICAgLm1hcCgocCwgaSkgPT4ge1xuICAgICAgICBjb25zdCB4ID0gdG9YKGkpO1xuICAgICAgICBjb25zdCBub3JtID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMSwgKHAud2FnZUluZGV4IC0gODApIC8gMTgwKSk7XG4gICAgICAgIGNvbnN0IHkgPSBwYWRUICsgcGxvdEggKiAoMSAtIG5vcm0pO1xuICAgICAgICByZXR1cm4gYCR7aSA9PT0gMCA/ICdNJyA6ICdMJ30ke3gudG9GaXhlZCgxKX0sJHt5LnRvRml4ZWQoMSl9YDtcbiAgICAgIH0pXG4gICAgICAuam9pbignICcpO1xuXG4gICAgY29uc3QgY29pblBhdGggPSBwdHNcbiAgICAgIC5tYXAoKHAsIGkpID0+IHtcbiAgICAgICAgY29uc3QgeCA9IHRvWChpKTtcbiAgICAgICAgY29uc3Qgbm9ybSA9IE1hdGgubWF4KDAsIE1hdGgubWluKDEsIChwLnRyZWFzdXJ5ICsgMjAwKSAvIDEyMDApKTtcbiAgICAgICAgY29uc3QgeSA9IHBhZFQgKyBwbG90SCAqICgxIC0gbm9ybSk7XG4gICAgICAgIHJldHVybiBgJHtpID09PSAwID8gJ00nIDogJ0wnfSR7eC50b0ZpeGVkKDEpfSwke3kudG9GaXhlZCgxKX1gO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcgJyk7XG5cbiAgICB0aGlzLmF0bGFzQ2hhcnQuaW5uZXJIVE1MID0gYFxuICAgICAgPGxpbmUgeDE9XCIke3BhZEx9XCIgeTE9XCIke3BhZFR9XCIgeDI9XCIke3BhZEx9XCIgeTI9XCIke0ggLSBwYWRCfVwiIHN0cm9rZT1cIiM5ZjhhNjlcIiBzdHJva2Utd2lkdGg9XCIxXCIvPlxuICAgICAgPGxpbmUgeDE9XCIke3BhZEx9XCIgeTE9XCIke0ggLSBwYWRCfVwiIHgyPVwiJHtXIC0gcGFkUn1cIiB5Mj1cIiR7SCAtIHBhZEJ9XCIgc3Ryb2tlPVwiIzlmOGE2OVwiIHN0cm9rZS13aWR0aD1cIjFcIi8+XG4gICAgICA8bGluZSB4MT1cIiR7cGFkTH1cIiB5MT1cIiR7cGFkVCArIHBsb3RIICogMC41fVwiIHgyPVwiJHtXIC0gcGFkUn1cIiB5Mj1cIiR7cGFkVCArIHBsb3RIICogMC41fVwiIHN0cm9rZT1cIiM5ZjhhNjlcIiBzdHJva2Utd2lkdGg9XCIwLjZcIiBzdHJva2UtZGFzaGFycmF5PVwiMywzXCIvPlxuICAgICAgPHRleHQgeD1cIjJcIiB5PVwiJHtwYWRUICsgNH1cIiBmb250LXNpemU9XCI5XCIgZmlsbD1cIiM1YzRiM2JcIj4xMDBrPC90ZXh0PlxuICAgICAgPHRleHQgeD1cIjVcIiB5PVwiJHtIIC0gcGFkQn1cIiBmb250LXNpemU9XCI5XCIgZmlsbD1cIiM1YzRiM2JcIj4wPC90ZXh0PlxuICAgICAgPHRleHQgeD1cIiR7cGFkTH1cIiB5PVwiJHtIIC0gNH1cIiBmb250LXNpemU9XCI5XCIgZmlsbD1cIiM1YzRiM2JcIj4xMzQ3PC90ZXh0PlxuICAgICAgPHRleHQgeD1cIiR7VyAtIDI4fVwiIHk9XCIke0ggLSA0fVwiIGZvbnQtc2l6ZT1cIjlcIiBmaWxsPVwiIzVjNGIzYlwiPjEzNTE8L3RleHQ+XG4gICAgICA8cGF0aCBkPVwiJHtjb2luUGF0aH1cIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiM5YTZiMjhcIiBzdHJva2Utd2lkdGg9XCIxLjZcIiBzdHJva2UtZGFzaGFycmF5PVwiMywyXCIvPlxuICAgICAgPHBhdGggZD1cIiR7cG9wUGF0aH1cIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMzYzRmNTlcIiBzdHJva2Utd2lkdGg9XCIyLjJcIi8+XG4gICAgICA8cGF0aCBkPVwiJHt3YWdlUGF0aH1cIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiM4YjJlMjZcIiBzdHJva2Utd2lkdGg9XCIyLjJcIi8+XG4gICAgYDtcblxuICAgIHRoaXMuY2hyb25pY2xlTGlzdC5pbm5lckhUTUwgPSB0aGlzLnNpbS5jaHJvbmljbGVcbiAgICAgIC5zbGljZSgwLCA4KVxuICAgICAgLm1hcChcbiAgICAgICAgKGMpID0+XG4gICAgICAgICAgYDxsaSBjbGFzcz1cIiR7Yy5zZXZlcml0eSA9PT0gJ3BsYWd1ZScgPyAncGxhZ3VlJyA6ICcnfVwiPjxzdHJvbmc+JHtjLmRhdGVMYWJlbH06PC9zdHJvbmc+ICR7Yy50ZXh0fTwvbGk+YFxuICAgICAgKVxuICAgICAgLmpvaW4oJycpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJHYW1lT3ZlcigpOiB2b2lkIHtcbiAgICBjb25zdCBzdCA9IHRoaXMuc2ltLmdldFB1YmxpY1N0YXRlKCk7XG4gICAgdGhpcy5lbmRTdWJ0aXRsZS50ZXh0Q29udGVudCA9IHN0LnZpY3RvcnkgPyAnVmVuZXRpYW4gQ2hyb25pY2xlIFx1MjAyMiAxMzQ3XHUyMDEzMTM1MScgOiAnTGVkZ2VyIENsb3NlZCBFYXJseSc7XG4gICAgdGhpcy5lbmRUaXRsZS50ZXh0Q29udGVudCA9IHN0LnZpY3RvcnkgPyAnVmVuaWNlIEVuZHVyZXMgdGhlIFBlc3RpbGVuY2UnIDogJ1RoZSBMYWdvb24gRmFsdGVycyc7XG4gICAgdGhpcy5lbmREZXNjLnRleHRDb250ZW50ID0gc3QuZW5kUmVhc29uO1xuICAgIHRoaXMuZW5kU3VtbWFyeS5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyXCI+PHN0cm9uZz5TdXJ2aXZpbmcgUG9wdWxhdGlvbjwvc3Ryb25nPiR7c3QucG9wdWxhdGlvbi50b0xvY2FsZVN0cmluZygpfSAvIDEwMCwwMDA8L2Rpdj5cbiAgICAgIDxkaXYgY2xhc3M9XCJwaWxsYXJcIj48c3Ryb25nPkZpbmFsIFBlYXNhbnQgV2FnZTwvc3Ryb25nPiR7c3Qud2FnZUluZGV4fSUgb2YgMTM0NyBiYXNlbGluZTwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInBpbGxhclwiPjxzdHJvbmc+VHJlYXN1cnkgQmFsYW5jZTwvc3Ryb25nPiR7c3QudHJlYXN1cnl9IER1Y2F0czwvZGl2PlxuICAgICAgPGRpdiBjbGFzcz1cInBpbGxhclwiPjxzdHJvbmc+U211Z2dsZXJzIEludGVyY2VwdGVkPC9zdHJvbmc+JHtzdC5zbXVnZ2xlcnNJbnRlcmNlcHRlZH0gdmVzc2VsczwvZGl2PlxuICAgIGA7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNBQVEsUUFBUSxHQUFHLElBQUksVUFBVSxRQUFRO0FBQUEsaUJBQzNELENBQUMsUUFBUSxRQUFRLEdBQUcsRUFBRSxHQUFJLFNBQVEsUUFBUSxHQUFHLEVBQUUsS0FBSyxRQUFRO0FBQUEsWUFDaEUsU0FBUSxRQUFRLEdBQUcsSUFBSSxDQUFDLFFBQVEsUUFBUSxHQUFHLEdBQUcsUUFBUTtBQUUzRCxlQUFPO0FBQUEsTUFDVDtBQVNBLGVBQVMsV0FBVyxTQUFTLEtBQUs7QUFDaEMsWUFBSSxFQUFFLFFBQVEsaUJBQWlCLEVBQUcsU0FBUSxVQUFVLElBQUksT0FBTztBQUFBLFlBQzFELFFBQU8sUUFBUSxRQUFRLEdBQUc7QUFBQSxNQUNqQztBQVNBLGVBQVNBLGdCQUFlO0FBQ3RCLGFBQUssVUFBVSxJQUFJLE9BQU87QUFDMUIsYUFBSyxlQUFlO0FBQUEsTUFDdEI7QUFTQSxNQUFBQSxjQUFhLFVBQVUsYUFBYSxTQUFTLGFBQWE7QUFDeEQsWUFBSSxRQUFRLENBQUMsR0FDVCxRQUNBO0FBRUosWUFBSSxLQUFLLGlCQUFpQixFQUFHLFFBQU87QUFFcEMsYUFBSyxRQUFTLFNBQVMsS0FBSyxTQUFVO0FBQ3BDLGNBQUksSUFBSSxLQUFLLFFBQVEsSUFBSSxFQUFHLE9BQU0sS0FBSyxTQUFTLEtBQUssTUFBTSxDQUFDLElBQUksSUFBSTtBQUFBLFFBQ3RFO0FBRUEsWUFBSSxPQUFPLHVCQUF1QjtBQUNoQyxpQkFBTyxNQUFNLE9BQU8sT0FBTyxzQkFBc0IsTUFBTSxDQUFDO0FBQUEsUUFDMUQ7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVNBLE1BQUFBLGNBQWEsVUFBVSxZQUFZLFNBQVMsVUFBVSxPQUFPO0FBQzNELFlBQUksTUFBTSxTQUFTLFNBQVMsUUFBUSxPQUNoQyxXQUFXLEtBQUssUUFBUSxHQUFHO0FBRS9CLFlBQUksQ0FBQyxTQUFVLFFBQU8sQ0FBQztBQUN2QixZQUFJLFNBQVMsR0FBSSxRQUFPLENBQUMsU0FBUyxFQUFFO0FBRXBDLGlCQUFTLElBQUksR0FBRyxJQUFJLFNBQVMsUUFBUSxLQUFLLElBQUksTUFBTSxDQUFDLEdBQUcsSUFBSSxHQUFHLEtBQUs7QUFDbEUsYUFBRyxDQUFDLElBQUksU0FBUyxDQUFDLEVBQUU7QUFBQSxRQUN0QjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLGdCQUFnQixTQUFTLGNBQWMsT0FBTztBQUNuRSxZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVEsT0FDaEMsWUFBWSxLQUFLLFFBQVEsR0FBRztBQUVoQyxZQUFJLENBQUMsVUFBVyxRQUFPO0FBQ3ZCLFlBQUksVUFBVSxHQUFJLFFBQU87QUFDekIsZUFBTyxVQUFVO0FBQUEsTUFDbkI7QUFTQSxNQUFBQSxjQUFhLFVBQVUsT0FBTyxTQUFTLEtBQUssT0FBTyxJQUFJLElBQUksSUFBSSxJQUFJLElBQUk7QUFDckUsWUFBSSxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxLQUFLLFFBQVEsR0FBRyxFQUFHLFFBQU87QUFFL0IsWUFBSSxZQUFZLEtBQUssUUFBUSxHQUFHLEdBQzVCLE1BQU0sVUFBVSxRQUNoQixNQUNBO0FBRUosWUFBSSxVQUFVLElBQUk7QUFDaEIsY0FBSSxVQUFVLEtBQU0sTUFBSyxlQUFlLE9BQU8sVUFBVSxJQUFJLFFBQVcsSUFBSTtBQUU1RSxrQkFBUSxLQUFLO0FBQUEsWUFDWCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxPQUFPLEdBQUc7QUFBQSxZQUNyRCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLEVBQUUsR0FBRztBQUFBLFlBQ3pELEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxFQUFFLEdBQUc7QUFBQSxZQUM3RCxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxZQUNqRSxLQUFLO0FBQUcscUJBQU8sVUFBVSxHQUFHLEtBQUssVUFBVSxTQUFTLElBQUksSUFBSSxJQUFJLEVBQUUsR0FBRztBQUFBLFlBQ3JFLEtBQUs7QUFBRyxxQkFBTyxVQUFVLEdBQUcsS0FBSyxVQUFVLFNBQVMsSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFLEdBQUc7QUFBQSxVQUMzRTtBQUVBLGVBQUssSUFBSSxHQUFHLE9BQU8sSUFBSSxNQUFNLE1BQUssQ0FBQyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQ2xELGlCQUFLLElBQUksQ0FBQyxJQUFJLFVBQVUsQ0FBQztBQUFBLFVBQzNCO0FBRUEsb0JBQVUsR0FBRyxNQUFNLFVBQVUsU0FBUyxJQUFJO0FBQUEsUUFDNUMsT0FBTztBQUNMLGNBQUksU0FBUyxVQUFVLFFBQ25CO0FBRUosZUFBSyxJQUFJLEdBQUcsSUFBSSxRQUFRLEtBQUs7QUFDM0IsZ0JBQUksVUFBVSxDQUFDLEVBQUUsS0FBTSxNQUFLLGVBQWUsT0FBTyxVQUFVLENBQUMsRUFBRSxJQUFJLFFBQVcsSUFBSTtBQUVsRixvQkFBUSxLQUFLO0FBQUEsY0FDWCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxPQUFPO0FBQUc7QUFBQSxjQUNwRCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLEVBQUU7QUFBRztBQUFBLGNBQ3hELEtBQUs7QUFBRywwQkFBVSxDQUFDLEVBQUUsR0FBRyxLQUFLLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSSxFQUFFO0FBQUc7QUFBQSxjQUM1RCxLQUFLO0FBQUcsMEJBQVUsQ0FBQyxFQUFFLEdBQUcsS0FBSyxVQUFVLENBQUMsRUFBRSxTQUFTLElBQUksSUFBSSxFQUFFO0FBQUc7QUFBQSxjQUNoRTtBQUNFLG9CQUFJLENBQUMsS0FBTSxNQUFLLElBQUksR0FBRyxPQUFPLElBQUksTUFBTSxNQUFLLENBQUMsR0FBRyxJQUFJLEtBQUssS0FBSztBQUM3RCx1QkFBSyxJQUFJLENBQUMsSUFBSSxVQUFVLENBQUM7QUFBQSxnQkFDM0I7QUFFQSwwQkFBVSxDQUFDLEVBQUUsR0FBRyxNQUFNLFVBQVUsQ0FBQyxFQUFFLFNBQVMsSUFBSTtBQUFBLFlBQ3BEO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFFQSxlQUFPO0FBQUEsTUFDVDtBQVdBLE1BQUFBLGNBQWEsVUFBVSxLQUFLLFNBQVMsR0FBRyxPQUFPLElBQUksU0FBUztBQUMxRCxlQUFPLFlBQVksTUFBTSxPQUFPLElBQUksU0FBUyxLQUFLO0FBQUEsTUFDcEQ7QUFXQSxNQUFBQSxjQUFhLFVBQVUsT0FBTyxTQUFTLEtBQUssT0FBTyxJQUFJLFNBQVM7QUFDOUQsZUFBTyxZQUFZLE1BQU0sT0FBTyxJQUFJLFNBQVMsSUFBSTtBQUFBLE1BQ25EO0FBWUEsTUFBQUEsY0FBYSxVQUFVLGlCQUFpQixTQUFTLGVBQWUsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN4RixZQUFJLE1BQU0sU0FBUyxTQUFTLFFBQVE7QUFFcEMsWUFBSSxDQUFDLEtBQUssUUFBUSxHQUFHLEVBQUcsUUFBTztBQUMvQixZQUFJLENBQUMsSUFBSTtBQUNQLHFCQUFXLE1BQU0sR0FBRztBQUNwQixpQkFBTztBQUFBLFFBQ1Q7QUFFQSxZQUFJLFlBQVksS0FBSyxRQUFRLEdBQUc7QUFFaEMsWUFBSSxVQUFVLElBQUk7QUFDaEIsY0FDRSxVQUFVLE9BQU8sT0FDaEIsQ0FBQyxRQUFRLFVBQVUsVUFDbkIsQ0FBQyxXQUFXLFVBQVUsWUFBWSxVQUNuQztBQUNBLHVCQUFXLE1BQU0sR0FBRztBQUFBLFVBQ3RCO0FBQUEsUUFDRixPQUFPO0FBQ0wsbUJBQVMsSUFBSSxHQUFHLFNBQVMsQ0FBQyxHQUFHLFNBQVMsVUFBVSxRQUFRLElBQUksUUFBUSxLQUFLO0FBQ3ZFLGdCQUNFLFVBQVUsQ0FBQyxFQUFFLE9BQU8sTUFDbkIsUUFBUSxDQUFDLFVBQVUsQ0FBQyxFQUFFLFFBQ3RCLFdBQVcsVUFBVSxDQUFDLEVBQUUsWUFBWSxTQUNyQztBQUNBLHFCQUFPLEtBQUssVUFBVSxDQUFDLENBQUM7QUFBQSxZQUMxQjtBQUFBLFVBQ0Y7QUFLQSxjQUFJLE9BQU8sT0FBUSxNQUFLLFFBQVEsR0FBRyxJQUFJLE9BQU8sV0FBVyxJQUFJLE9BQU8sQ0FBQyxJQUFJO0FBQUEsY0FDcEUsWUFBVyxNQUFNLEdBQUc7QUFBQSxRQUMzQjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBU0EsTUFBQUEsY0FBYSxVQUFVLHFCQUFxQixTQUFTLG1CQUFtQixPQUFPO0FBQzdFLFlBQUk7QUFFSixZQUFJLE9BQU87QUFDVCxnQkFBTSxTQUFTLFNBQVMsUUFBUTtBQUNoQyxjQUFJLEtBQUssUUFBUSxHQUFHLEVBQUcsWUFBVyxNQUFNLEdBQUc7QUFBQSxRQUM3QyxPQUFPO0FBQ0wsZUFBSyxVQUFVLElBQUksT0FBTztBQUMxQixlQUFLLGVBQWU7QUFBQSxRQUN0QjtBQUVBLGVBQU87QUFBQSxNQUNUO0FBS0EsTUFBQUEsY0FBYSxVQUFVLE1BQU1BLGNBQWEsVUFBVTtBQUNwRCxNQUFBQSxjQUFhLFVBQVUsY0FBY0EsY0FBYSxVQUFVO0FBSzVELE1BQUFBLGNBQWEsV0FBVztBQUt4QixNQUFBQSxjQUFhLGVBQWVBO0FBSzVCLFVBQUksZ0JBQWdCLE9BQU8sUUFBUTtBQUNqQyxlQUFPLFVBQVVBO0FBQUEsTUFDbkI7QUFBQTtBQUFBOzs7QUMvVUEsTUFBQUMsaUJBQW1COzs7QUNBbkIscUJBQXlCO0FBR3pCLE1BQU8sd0JBQVEsYUFBQUM7OztBQ0RSLE1BQU0sZUFBZTtBQUNyQixNQUFNLG9CQUFvQjtBQUMxQixNQUFNLHVCQUF1QjtBQUM3QixNQUFNLHdCQUF3QjtBQUU5QixNQUFNLHFCQUFxQjtBQUMzQixNQUFNLG1CQUFtQjtBQUN6QixNQUFNLGdCQUFnQjtBQUV0QixNQUFNLGNBQWM7QUFBQSxJQUN6QjtBQUFBLElBQU87QUFBQSxJQUFPO0FBQUEsSUFBTztBQUFBLElBQU87QUFBQSxJQUFPO0FBQUEsSUFDbkM7QUFBQSxJQUFPO0FBQUEsSUFBTztBQUFBLElBQU87QUFBQSxJQUFPO0FBQUEsSUFBTztBQUFBLEVBQ3JDO0FBRU8sV0FBUyxjQUFjLFlBQTRCO0FBQ3hELFVBQU0sYUFBYSxPQUFPLEtBQUs7QUFDL0IsVUFBTSxRQUFRLGFBQWEsS0FBSyxNQUFNLFVBQVU7QUFDaEQsVUFBTSxPQUFPLEtBQUssTUFBTSxRQUFRLEVBQUU7QUFDbEMsVUFBTSxRQUFRLFFBQVE7QUFDdEIsV0FBTyxHQUFHLFlBQVksS0FBSyxDQUFDLElBQUksSUFBSTtBQUFBLEVBQ3RDO0FBRU8sTUFBTSxhQUF1QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFFcEQsTUFBTSxxQkFBaUM7QUFBQSxJQUM1QyxFQUFFLElBQUksT0FBTyxJQUFJLEtBQU07QUFBQSxJQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxJQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxJQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxJQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxFQUN6QjtBQUVPLFdBQVMscUJBQStDO0FBQzdELFdBQU87QUFBQSxNQUNMLFFBQVE7QUFBQSxRQUNOLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFFBQVE7QUFBQSxRQUNSLElBQUk7QUFBQSxRQUNKLElBQUk7QUFBQSxRQUNKLFdBQVc7QUFBQSxRQUNYLGtCQUFrQjtBQUFBLFFBQ2xCLGlCQUFpQjtBQUFBLFFBQ2pCLGlCQUFpQjtBQUFBLFFBQ2pCLFdBQVcsQ0FBQyxFQUFFLElBQUksT0FBTyxJQUFJLE1BQU0sQ0FBQztBQUFBLE1BQ3RDO0FBQUEsTUFDQSxPQUFPO0FBQUEsUUFDTCxJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixRQUFRO0FBQUEsUUFDUixJQUFJO0FBQUEsUUFDSixJQUFJO0FBQUEsUUFDSixXQUFXO0FBQUEsUUFDWCxrQkFBa0I7QUFBQSxRQUNsQixpQkFBaUI7QUFBQSxRQUNqQixpQkFBaUI7QUFBQSxRQUNqQixXQUFXO0FBQUEsVUFDVCxFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxRQUN6QjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLGdCQUFnQjtBQUFBLFFBQ2QsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sUUFBUTtBQUFBLFFBQ1IsSUFBSTtBQUFBLFFBQ0osSUFBSTtBQUFBLFFBQ0osV0FBVztBQUFBLFFBQ1gsa0JBQWtCO0FBQUEsUUFDbEIsaUJBQWlCO0FBQUEsUUFDakIsaUJBQWlCO0FBQUEsUUFDakIsV0FBVztBQUFBLFVBQ1QsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDekI7QUFBQSxNQUNGO0FBQUEsTUFDQSxZQUFZO0FBQUEsUUFDVixJQUFJO0FBQUEsUUFDSixNQUFNO0FBQUEsUUFDTixRQUFRO0FBQUEsUUFDUixJQUFJO0FBQUEsUUFDSixJQUFJO0FBQUEsUUFDSixXQUFXO0FBQUEsUUFDWCxrQkFBa0I7QUFBQSxRQUNsQixpQkFBaUI7QUFBQSxRQUNqQixpQkFBaUI7QUFBQSxRQUNqQixXQUFXO0FBQUEsVUFDVCxFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksTUFBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLEtBQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxVQUN2QixFQUFFLElBQUksT0FBTyxJQUFJLE1BQU07QUFBQSxRQUN6QjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFBQSxRQUNOLElBQUk7QUFBQSxRQUNKLE1BQU07QUFBQSxRQUNOLFFBQVE7QUFBQSxRQUNSLElBQUk7QUFBQSxRQUNKLElBQUk7QUFBQSxRQUNKLFdBQVc7QUFBQSxRQUNYLGtCQUFrQjtBQUFBLFFBQ2xCLGlCQUFpQjtBQUFBLFFBQ2pCLGlCQUFpQjtBQUFBLFFBQ2pCLFdBQVc7QUFBQSxVQUNULEVBQUUsSUFBSSxPQUFPLElBQUksTUFBTTtBQUFBLFVBQ3ZCLEVBQUUsSUFBSSxPQUFPLElBQUksTUFBTTtBQUFBLFVBQ3ZCLEVBQUUsSUFBSSxPQUFPLElBQUksTUFBTTtBQUFBLFFBQ3pCO0FBQUEsTUFDRjtBQUFBLE1BQ0EsT0FBTztBQUFBLFFBQ0wsSUFBSTtBQUFBLFFBQ0osTUFBTTtBQUFBLFFBQ04sUUFBUTtBQUFBLFFBQ1IsSUFBSTtBQUFBLFFBQ0osSUFBSTtBQUFBLFFBQ0osV0FBVztBQUFBLFFBQ1gsa0JBQWtCO0FBQUEsUUFDbEIsaUJBQWlCO0FBQUEsUUFDakIsaUJBQWlCO0FBQUEsUUFDakIsV0FBVztBQUFBLFVBQ1QsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxLQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxLQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxLQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxLQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsVUFDdkIsRUFBRSxJQUFJLE9BQU8sSUFBSSxNQUFNO0FBQUEsUUFDekI7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFTyxNQUFNLG9CQVNUO0FBQUEsSUFDRixNQUFNO0FBQUEsTUFDSixPQUFPO0FBQUEsTUFDUCxVQUFVO0FBQUEsTUFDVixZQUFZO0FBQUEsTUFDWixrQkFBa0I7QUFBQSxNQUNsQixrQkFBa0I7QUFBQSxJQUNwQjtBQUFBLElBQ0EsV0FBVztBQUFBLE1BQ1QsT0FBTztBQUFBLE1BQ1AsVUFBVTtBQUFBLE1BQ1YsWUFBWTtBQUFBLE1BQ1osa0JBQWtCO0FBQUEsTUFDbEIsa0JBQWtCO0FBQUEsSUFDcEI7QUFBQSxJQUNBLGNBQWM7QUFBQSxNQUNaLE9BQU87QUFBQSxNQUNQLFVBQVU7QUFBQSxNQUNWLFlBQVk7QUFBQSxNQUNaLGtCQUFrQjtBQUFBLE1BQ2xCLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsRUFDRjtBQUVPLE1BQU0sZUFPVDtBQUFBLElBQ0YsUUFBUTtBQUFBLE1BQ04sT0FBTztBQUFBLE1BQ1AsZ0JBQWdCO0FBQUEsTUFDaEIsa0JBQWtCO0FBQUEsSUFDcEI7QUFBQSxJQUNBLE9BQU87QUFBQSxNQUNMLE9BQU87QUFBQSxNQUNQLGdCQUFnQjtBQUFBLE1BQ2hCLGtCQUFrQjtBQUFBLElBQ3BCO0FBQUEsSUFDQSxPQUFPO0FBQUEsTUFDTCxPQUFPO0FBQUEsTUFDUCxnQkFBZ0I7QUFBQSxNQUNoQixrQkFBa0I7QUFBQSxJQUNwQjtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGFBQWE7QUFBQSxJQUN4QjtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUVPLE1BQU0saUJBQWlCO0FBQUEsSUFDNUI7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUVPLE1BQU0sZUFBZTtBQUFBLElBQzFCO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUVPLE1BQU0sa0JBQWtCO0FBQUEsSUFDN0I7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsRUFDRjtBQUVPLE1BQU0sd0JBSVI7QUFBQSxJQUNIO0FBQUEsTUFDRSxPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsSUFDWjtBQUFBLElBQ0E7QUFBQSxNQUNFLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLElBQ1o7QUFBQSxJQUNBO0FBQUEsTUFDRSxPQUFPO0FBQUEsTUFDUCxNQUFNO0FBQUEsTUFDTixVQUFVO0FBQUEsSUFDWjtBQUFBLElBQ0E7QUFBQSxNQUNFLE9BQU87QUFBQSxNQUNQLE1BQU07QUFBQSxNQUNOLFVBQVU7QUFBQSxJQUNaO0FBQUEsSUFDQTtBQUFBLE1BQ0UsT0FBTztBQUFBLE1BQ1AsTUFBTTtBQUFBLE1BQ04sVUFBVTtBQUFBLElBQ1o7QUFBQSxFQUNGOzs7QUNuUEEsTUFBTSxlQUF5QjtBQUFBLElBQzdCO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGVBQWUsUUFBb0IsR0FBd0Q7QUFDbEcsUUFBSSxPQUFPLFVBQVUsR0FBRztBQUN0QixhQUFPLEVBQUUsSUFBSSxPQUFPLENBQUMsRUFBRSxJQUFJLElBQUksT0FBTyxDQUFDLEVBQUUsSUFBSSxTQUFTLEVBQUU7QUFBQSxJQUMxRDtBQUNBLFVBQU0sVUFBVSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxDQUFDLENBQUM7QUFDMUMsVUFBTSxhQUF1QixDQUFDO0FBQzlCLFFBQUksUUFBUTtBQUNaLGFBQVMsSUFBSSxHQUFHLElBQUksT0FBTyxTQUFTLEdBQUcsS0FBSztBQUMxQyxZQUFNLEtBQUssT0FBTyxJQUFJLENBQUMsRUFBRSxLQUFLLE9BQU8sQ0FBQyxFQUFFO0FBQ3hDLFlBQU0sS0FBSyxPQUFPLElBQUksQ0FBQyxFQUFFLEtBQUssT0FBTyxDQUFDLEVBQUU7QUFDeEMsWUFBTSxNQUFNLEtBQUssTUFBTSxJQUFJLEVBQUU7QUFDN0IsaUJBQVcsS0FBSyxHQUFHO0FBQ25CLGVBQVM7QUFBQSxJQUNYO0FBQ0EsUUFBSSxTQUFTLE1BQVM7QUFDcEIsYUFBTyxFQUFFLElBQUksT0FBTyxDQUFDLEVBQUUsSUFBSSxJQUFJLE9BQU8sQ0FBQyxFQUFFLElBQUksU0FBUyxFQUFFO0FBQUEsSUFDMUQ7QUFDQSxRQUFJLE9BQU8sVUFBVTtBQUNyQixhQUFTLElBQUksR0FBRyxJQUFJLFdBQVcsUUFBUSxLQUFLO0FBQzFDLFlBQU0sTUFBTSxXQUFXLENBQUM7QUFDeEIsVUFBSSxRQUFRLE9BQU8sTUFBTSxXQUFXLFNBQVMsR0FBRztBQUM5QyxjQUFNLFNBQVMsTUFBTSxJQUFJLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLE9BQU8sR0FBRyxDQUFDLElBQUk7QUFDaEUsY0FBTSxJQUFJLE9BQU8sQ0FBQztBQUNsQixjQUFNLElBQUksT0FBTyxJQUFJLENBQUM7QUFDdEIsZUFBTztBQUFBLFVBQ0wsSUFBSSxFQUFFLE1BQU0sRUFBRSxLQUFLLEVBQUUsTUFBTTtBQUFBLFVBQzNCLElBQUksRUFBRSxNQUFNLEVBQUUsS0FBSyxFQUFFLE1BQU07QUFBQSxVQUMzQixTQUFTLEtBQUssTUFBTSxFQUFFLEtBQUssRUFBRSxJQUFJLEVBQUUsS0FBSyxFQUFFLEVBQUU7QUFBQSxRQUM5QztBQUFBLE1BQ0Y7QUFDQSxjQUFRO0FBQUEsSUFDVjtBQUNBLFVBQU0sT0FBTyxPQUFPLE9BQU8sU0FBUyxDQUFDO0FBQ3JDLFdBQU8sRUFBRSxJQUFJLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxTQUFTLEVBQUU7QUFBQSxFQUNoRDtBQUVPLE1BQU0sZ0JBQU4sY0FBNEIsc0JBR2hDO0FBQUEsSUFDTSxTQUFzQjtBQUFBLElBQ3RCLFFBQW1CO0FBQUEsSUFDbkIsYUFBYTtBQUFBLElBQ2Isb0JBQW9CO0FBQUEsSUFFcEIsYUFBYTtBQUFBLElBQ2IsaUJBQWlCO0FBQUEsSUFDakIsZ0JBQWdCO0FBQUE7QUFBQSxJQUNoQixXQUFXO0FBQUEsSUFDWCxjQUFjO0FBQUEsSUFDZCxZQUFZO0FBQUEsSUFDWixlQUFlO0FBQUEsSUFDZixTQUFTO0FBQUEsSUFFVCxtQkFBcUM7QUFBQSxJQUNyQyxjQUEyQjtBQUFBLElBQzNCLGlCQUFnQztBQUFBLElBRWhDLFFBQWtDLG1CQUFtQjtBQUFBLElBQ3JELFFBQXNCLENBQUM7QUFBQSxJQUN2QixVQUEwQixDQUFDO0FBQUEsSUFDM0IsWUFBOEIsQ0FBQztBQUFBLElBRS9CLFVBQVU7QUFBQSxJQUNWLFlBQVk7QUFBQSxJQUNaLHVCQUF1QjtBQUFBLElBQ3ZCLGVBQWU7QUFBQSxJQUNmLGdCQUFnQjtBQUFBLElBRWYsV0FBVztBQUFBLElBQ1gsYUFBYTtBQUFBLElBQ2Isb0JBQW9CO0FBQUEsSUFDcEIsbUJBQW1CO0FBQUEsSUFDbkIsc0JBQXNCLG9CQUFJLElBQVk7QUFBQSxJQUU5QyxjQUFjO0FBQ1osWUFBTTtBQUNOLFdBQUssTUFBTSxLQUFLO0FBQUEsSUFDbEI7QUFBQSxJQUVRLE9BQWU7QUFFckIsVUFBSSxJQUFLLEtBQUssWUFBWTtBQUMxQixVQUFJLEtBQUssS0FBSyxJQUFLLE1BQU0sSUFBSyxJQUFJLENBQUM7QUFDbkMsV0FBSyxJQUFJLEtBQUssS0FBSyxJQUFLLE1BQU0sR0FBSSxJQUFJLEVBQUU7QUFDeEMsZUFBUyxJQUFLLE1BQU0sUUFBUyxLQUFLO0FBQUEsSUFDcEM7QUFBQSxJQUVPLE1BQU0sY0FBNkI7QUFDeEMsV0FBSyxTQUFTLGVBQWUsWUFBWTtBQUN6QyxXQUFLLFFBQVE7QUFDYixXQUFLLGFBQWE7QUFDbEIsV0FBSyxvQkFBb0I7QUFFekIsV0FBSyxhQUFhO0FBQ2xCLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssV0FBVztBQUNoQixXQUFLLGNBQWM7QUFDbkIsV0FBSyxZQUFZO0FBQ2pCLFdBQUssZUFBZTtBQUNwQixXQUFLLFNBQVM7QUFFZCxXQUFLLG1CQUFtQjtBQUN4QixXQUFLLGNBQWM7QUFDbkIsV0FBSyxpQkFBaUI7QUFFdEIsV0FBSyxRQUFRLG1CQUFtQjtBQUNoQyxXQUFLLFFBQVEsQ0FBQztBQUNkLFdBQUssVUFBVSxDQUFDO0FBQ2hCLFdBQUssWUFBWSxDQUFDO0FBRWxCLFdBQUssVUFBVTtBQUNmLFdBQUssWUFBWTtBQUNqQixXQUFLLHVCQUF1QjtBQUM1QixXQUFLLGVBQWU7QUFDcEIsV0FBSyxnQkFBZ0I7QUFFckIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssYUFBYTtBQUNsQixXQUFLLG9CQUFvQjtBQUN6QixXQUFLLG1CQUFtQjtBQUN4QixXQUFLLG9CQUFvQixNQUFNO0FBRS9CLFdBQUssbUJBQW1CLENBQUM7QUFDekIsV0FBSyxrQkFBa0IsQ0FBQztBQUd4QixXQUFLLGtCQUFrQixTQUFTLElBQUk7QUFDcEMsV0FBSyxrQkFBa0IsVUFBVSxJQUFJO0FBRXJDLFdBQUssS0FBSyxjQUFjO0FBQUEsSUFDMUI7QUFBQSxJQUVPLFlBQWtCO0FBQ3ZCLFVBQUksS0FBSyxXQUFXLFNBQVM7QUFDM0IsYUFBSyxTQUFTO0FBQ2QsYUFBSyxRQUFRO0FBQ2IsYUFBSyxLQUFLLGNBQWM7QUFBQSxNQUMxQixXQUFXLEtBQUssV0FBVyxZQUFZO0FBQ3JDLGFBQUssTUFBTSxJQUFJO0FBQUEsTUFDakI7QUFBQSxJQUNGO0FBQUEsSUFFTyxTQUFTLE9BQXdCO0FBQ3RDLFdBQUssUUFBUTtBQUNiLFdBQUssS0FBSyxjQUFjO0FBQUEsSUFDMUI7QUFBQSxJQUVPLG9CQUFvQixRQUFnQztBQUN6RCxVQUFJLEtBQUsscUJBQXFCLE9BQVE7QUFDdEMsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxLQUFLLFNBQVM7QUFBQSxRQUNqQixNQUFNO0FBQUEsUUFDTixTQUFTLHdCQUF3QixrQkFBa0IsTUFBTSxFQUFFLEtBQUs7QUFBQSxNQUNsRSxDQUFDO0FBQ0QsV0FBSyxLQUFLLGNBQWM7QUFBQSxJQUMxQjtBQUFBLElBRU8sZUFBZSxRQUEyQjtBQUMvQyxVQUFJLEtBQUssZ0JBQWdCLE9BQVE7QUFDakMsV0FBSyxjQUFjO0FBQ25CLFdBQUssS0FBSyxTQUFTO0FBQUEsUUFDakIsTUFBTTtBQUFBLFFBQ04sU0FBUyx1QkFBdUIsYUFBYSxNQUFNLEVBQUUsS0FBSztBQUFBLE1BQzVELENBQUM7QUFDRCxXQUFLLEtBQUssY0FBYztBQUFBLElBQzFCO0FBQUEsSUFFTyxvQkFBNkI7QUFDbEMsVUFBSSxLQUFLLFdBQVcsVUFBVyxRQUFPO0FBQ3RDLFVBQUksS0FBSyxXQUFXLHFCQUFzQixRQUFPO0FBQ2pELFdBQUssWUFBWTtBQUNqQixXQUFLLGNBQWMsS0FBSyxJQUFJLElBQUksS0FBSyxjQUFjLHFCQUFxQjtBQUN4RSxXQUFLO0FBQUEsUUFDSCxtQ0FBbUMsc0JBQXNCLFFBQVEsQ0FBQyxDQUFDLFlBQVksb0JBQW9CO0FBQUEsUUFDbkc7QUFBQSxNQUNGO0FBQ0EsV0FBSyxLQUFLLFNBQVM7QUFBQSxRQUNqQixNQUFNO0FBQUEsUUFDTixTQUFTLG9DQUFvQyxzQkFBc0IsUUFBUSxDQUFDLENBQUM7QUFBQSxRQUM3RSxJQUFJLFdBQVc7QUFBQSxRQUNmLElBQUksV0FBVztBQUFBLFFBQ2YsVUFBVTtBQUFBLE1BQ1osQ0FBQztBQUNELFdBQUssS0FBSyxjQUFjO0FBQ3hCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxXQUFXLFFBQTZCO0FBQzdDLFdBQUssaUJBQWlCO0FBQ3RCLFdBQUssS0FBSyxjQUFjO0FBQUEsSUFDMUI7QUFBQSxJQUVPLFlBQVksUUFBK0M7QUFDaEUsVUFBSSxXQUFXLEtBQU0sUUFBTztBQUM1QixhQUFPLEtBQUssTUFBTSxLQUFLLENBQUMsTUFBTSxFQUFFLE9BQU8sTUFBTTtBQUFBLElBQy9DO0FBQUEsSUFFTyxlQUFlLFFBQWdCLE9BQXdCO0FBQzVELFlBQU0sT0FBTyxLQUFLLFlBQVksTUFBTTtBQUNwQyxVQUFJLENBQUMsS0FBTTtBQUNYLFVBQUksS0FBSyxZQUFZO0FBQ25CLGFBQUssa0JBQWtCLE1BQU07QUFDN0I7QUFBQSxNQUNGO0FBQ0EsV0FBSyxRQUFRO0FBQ2IsVUFBSSxVQUFVLFlBQVk7QUFDeEIsYUFBSyxTQUFTO0FBQ2QsYUFBSyxhQUFhLGVBQWUsS0FBSyxJQUFJLEtBQUssS0FBSyxNQUFNLEtBQUssTUFBTSxFQUFFLElBQUksc0JBQXNCLE1BQU07QUFDdkcsYUFBSyxpQkFBaUI7QUFBQSxNQUN4QixXQUFXLEtBQUssV0FBVyxlQUFlO0FBQ3hDLFlBQUksVUFBVSxTQUFTO0FBQ3JCLGVBQUssb0JBQW9CO0FBQ3pCLGVBQUssb0JBQW9CLE1BQU0sTUFBTTtBQUFBLFFBQ3ZDLFdBQVcsVUFBVSxVQUFVO0FBQzdCLGVBQUssb0JBQW9CLEtBQUssSUFBSSxLQUFLLG1CQUFtQixFQUFFO0FBQUEsUUFDOUQsV0FBVyxVQUFVLFVBQVU7QUFDN0IsZUFBSyxvQkFBb0IsS0FBSyxJQUFJLEtBQUssbUJBQW1CLEVBQUU7QUFBQSxRQUM5RDtBQUFBLE1BQ0Y7QUFDQSxXQUFLLEtBQUssU0FBUyxFQUFFLE1BQU0saUJBQWlCLENBQUM7QUFDN0MsV0FBSyxLQUFLLGNBQWM7QUFBQSxJQUMxQjtBQUFBLElBRU8sa0JBQWtCLFFBQXlCO0FBQ2hELFlBQU0sT0FBTyxLQUFLLFlBQVksTUFBTTtBQUNwQyxVQUFJLENBQUMsUUFBUSxDQUFDLEtBQUssY0FBYyxLQUFLLFdBQVcsVUFBVyxRQUFPO0FBQ25FLFdBQUssU0FBUztBQUNkLFdBQUssd0JBQXdCO0FBQzdCLFlBQU0sU0FBUztBQUNmLFdBQUssWUFBWTtBQUNqQixXQUFLO0FBQUEsUUFDSCw2QkFBNkIsS0FBSyxJQUFJLHlCQUF5QixNQUFNO0FBQUEsUUFDckU7QUFBQSxNQUNGO0FBQ0EsV0FBSyxLQUFLLFNBQVM7QUFBQSxRQUNqQixNQUFNO0FBQUEsUUFDTixTQUFTLDJCQUEyQixNQUFNO0FBQUEsUUFDMUMsSUFBSSxLQUFLO0FBQUEsUUFDVCxJQUFJLEtBQUs7QUFBQSxRQUNULE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxNQUNaLENBQUM7QUFDRCxVQUFJLEtBQUssbUJBQW1CLFFBQVE7QUFDbEMsYUFBSyxpQkFBaUI7QUFBQSxNQUN4QjtBQUNBLFdBQUssS0FBSyxjQUFjO0FBQ3hCLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxvQkFBNEI7QUFDakMsWUFBTSxXQUFXLGFBQWEsS0FBSyxXQUFXO0FBQzlDLFlBQU0saUJBQWlCO0FBQ3ZCLFlBQU0sYUFBYSxLQUFLLFlBQVk7QUFDcEMsYUFBTyxLQUFLLE1BQU0saUJBQWlCLGFBQWEsU0FBUyxjQUFjO0FBQUEsSUFDekU7QUFBQSxJQUVPLHlCQUFpQztBQUN0QyxZQUFNLFdBQVcsYUFBYSxLQUFLLFdBQVc7QUFFOUMsWUFBTSxXQUFXLEtBQUssSUFBSSxHQUFHLElBQUksS0FBSyxlQUFlLEdBQUc7QUFDeEQsVUFBSSxZQUFZLFNBQVM7QUFDekIsVUFBSSxLQUFLLGdCQUFnQixVQUFVO0FBQ2pDLG9CQUFZLEtBQUssSUFBSSxNQUFNLE9BQU8sV0FBVyxJQUFJO0FBQUEsTUFDbkQsV0FBVyxLQUFLLGdCQUFnQixTQUFTO0FBQ3ZDLG9CQUFZLEtBQUssSUFBSSxNQUFNLE9BQU8sV0FBVyxJQUFJO0FBQUEsTUFDbkQsT0FBTztBQUNMLG9CQUFZLEtBQUssSUFBSSxNQUFNLElBQU0sV0FBVyxJQUFJO0FBQUEsTUFDbEQ7QUFDQSxhQUFPLFFBQVEsUUFBUSxLQUFLLGVBQWUsT0FBTyxXQUFXLFFBQVEsQ0FBQyxDQUFDO0FBQUEsSUFDekU7QUFBQSxJQUVPLHlCQUFpQztBQUN0QyxZQUFNLGtCQUFrQixLQUFLLE1BQU0sT0FBTyxDQUFDLE1BQU0sRUFBRSxjQUFjLEVBQUUsV0FBVyxTQUFTLEVBQUU7QUFDekYsVUFBSSxrQkFBa0IsRUFBRyxRQUFPLFdBQVcsZUFBZTtBQUMxRCxVQUFJLEtBQUsscUJBQXFCLGVBQWdCLFFBQU87QUFDckQsVUFBSSxLQUFLLHFCQUFxQixZQUFhLFFBQU87QUFDbEQsYUFBTztBQUFBLElBQ1Q7QUFBQSxJQUVPLEtBQUssV0FBeUI7QUFDbkMsVUFBSSxLQUFLLFdBQVcsYUFBYSxLQUFLLFVBQVUsRUFBRztBQUduRCxZQUFNLFdBQVc7QUFDakIsVUFBSSxZQUFZLFlBQVksS0FBSztBQUNqQyxhQUFPLFlBQVksTUFBUTtBQUN6QixjQUFNLFFBQVEsS0FBSyxJQUFJLFVBQVUsU0FBUztBQUMxQyxhQUFLLFVBQVUsS0FBSztBQUNwQixxQkFBYTtBQUNiLFlBQUksS0FBSyxXQUFXLFVBQVc7QUFBQSxNQUNqQztBQUFBLElBQ0Y7QUFBQSxJQUVRLFVBQVUsT0FBcUI7QUFDckMsWUFBTSxXQUFXLFFBQVE7QUFDekIsWUFBTSxTQUFTLFdBQVc7QUFDMUIsV0FBSyxjQUFjO0FBR25CLFdBQUssc0JBQXNCO0FBRzNCLFdBQUsscUJBQXFCO0FBQzFCLFVBQUksS0FBSyxxQkFBcUIsR0FBRztBQUMvQixjQUFNLGtCQUFrQixLQUFLLE1BQU0sT0FBTyxDQUFDLE1BQU0sQ0FBQyxFQUFFLGNBQWMsRUFBRSxXQUFXLFNBQVMsRUFBRTtBQUMxRixZQUFJLGtCQUFrQixHQUFHO0FBQ3ZCLGdCQUFNLFNBQVMsYUFBYSxLQUFLLE1BQU0sS0FBSyxLQUFLLElBQUksYUFBYSxNQUFNLENBQUM7QUFDekUsZUFBSyxrQkFBa0IsUUFBUSxDQUFDO0FBQUEsUUFDbEM7QUFDQSxhQUFLLG9CQUFvQixPQUFPLEtBQUssS0FBSyxJQUFJO0FBQUEsTUFDaEQ7QUFFQSxZQUFNLE9BQU8sa0JBQWtCLEtBQUssZ0JBQWdCO0FBQ3BELFdBQUssb0JBQW9CLFlBQVksT0FBTyxLQUFLO0FBQ2pELFVBQUksS0FBSyxvQkFBb0IsS0FBSyxLQUFLLGNBQWMsT0FBTyxLQUFLLGFBQWEsSUFBSTtBQUNoRixjQUFNLGtCQUFrQixLQUFLLE1BQU0sT0FBTyxDQUFDLE1BQU0sRUFBRSxjQUFjLEVBQUUsV0FBVyxTQUFTLEVBQUU7QUFDekYsWUFBSSxrQkFBa0IsR0FBRztBQUN2QixlQUFLLGtCQUFrQjtBQUFBLFFBQ3pCO0FBQ0EsYUFBSyxtQkFBbUIsTUFBTSxLQUFLLEtBQUssSUFBSTtBQUFBLE1BQzlDO0FBR0EsaUJBQVcsUUFBUSxLQUFLLE9BQU87QUFDN0IsWUFBSSxLQUFLLFdBQVcsV0FBVztBQUM3QixlQUFLLFlBQVksS0FBSyxRQUFRO0FBQzlCLGdCQUFNLE1BQU0sS0FBSyxhQUFhLHFCQUFxQixLQUFLLE1BQU0sS0FBSyxNQUFNLEVBQUU7QUFDM0UsZ0JBQU0sTUFBTSxlQUFlLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxRQUFRLENBQUM7QUFDMUQsZUFBSyxLQUFLLElBQUk7QUFDZCxlQUFLLEtBQUssSUFBSTtBQUNkLGVBQUssVUFBVSxJQUFJO0FBRW5CLGNBQUksS0FBSyxZQUFZLEdBQUc7QUFDdEIsZ0JBQUksS0FBSyxZQUFZO0FBQ25CLG1CQUFLLHNCQUFzQixJQUFJO0FBQUEsWUFDakMsT0FBTztBQUNMLG1CQUFLLHNCQUFzQixJQUFJO0FBQUEsWUFDakM7QUFBQSxVQUNGO0FBQUEsUUFDRixXQUFXLEtBQUssV0FBVyxlQUFlO0FBQ3hDLGVBQUsscUJBQXFCO0FBRTFCLGdCQUFNLFFBQVEsS0FBSyxhQUFhLE1BQU0sS0FBSyxLQUFLO0FBQ2hELGVBQUssS0FBSyxXQUFXLEtBQUssS0FBSyxJQUFJLEtBQUssSUFBSTtBQUM1QyxlQUFLLEtBQUssV0FBVyxLQUFLLFFBQVEsS0FBSyxJQUFJLEtBQUssSUFBSTtBQUNwRCxjQUFJLEtBQUsscUJBQXFCLEdBQUc7QUFDL0Isa0JBQU0sWUFDSixLQUFLLFVBQVUsV0FDWCxpQkFDQSxLQUFLLFVBQVUsV0FDZixjQUNBLEtBQUs7QUFDWCxpQkFBSyxvQkFBb0IsTUFBTSxTQUFTO0FBQUEsVUFDMUM7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUdBLFdBQUssUUFBUSxLQUFLLE1BQU07QUFBQSxRQUN0QixDQUFDLE1BQU0sRUFBRSxXQUFXLGFBQWEsRUFBRSxXQUFXO0FBQUEsTUFDaEQ7QUFDQSxVQUFJLEtBQUssbUJBQW1CLFFBQVEsQ0FBQyxLQUFLLFlBQVksS0FBSyxjQUFjLEdBQUc7QUFDMUUsYUFBSyxpQkFBaUI7QUFBQSxNQUN4QjtBQUdBLFdBQUssMkJBQTJCLFFBQVE7QUFHeEMsWUFBTSxhQUFhLEtBQUssTUFBTSxLQUFLLFVBQVU7QUFDN0MsVUFBSSxhQUFhLEtBQUssbUJBQW1CO0FBQ3ZDLGFBQUssbUJBQW1CLFVBQVU7QUFDbEMsYUFBSyxrQkFBa0IsVUFBVTtBQUFBLE1BQ25DO0FBR0EsV0FBSyxtQkFBbUI7QUFDeEIsV0FBSyxLQUFLLGNBQWM7QUFBQSxJQUMxQjtBQUFBLElBRVEsd0JBQThCO0FBQ3BDLFlBQU0sSUFBSSxLQUFLO0FBQ2YsaUJBQVcsT0FBTyxjQUFjO0FBQzlCLGNBQU0sSUFBSSxLQUFLLE1BQU0sR0FBRztBQUN4QixZQUFJLElBQUksRUFBRSxrQkFBa0I7QUFDMUIsWUFBRSxrQkFBa0I7QUFBQSxRQUN0QixPQUFPO0FBQ0wsZ0JBQU0sZUFBZSxLQUFLLElBQUksSUFBSSxFQUFFLGVBQWU7QUFDbkQsZ0JBQU0sUUFBUSxJQUFJLEVBQUUsa0JBQWtCLE1BQU07QUFDNUMsZ0JBQU0sT0FBTyxLQUFLLElBQUksRUFBRSxlQUFlLGlCQUFpQixJQUFJLFFBQVEsTUFBTTtBQUMxRSxZQUFFLGtCQUFrQixLQUFLLElBQUksTUFBTSxLQUFLLElBQUksR0FBRyxPQUFPLElBQUksQ0FBQztBQUFBLFFBQzdEO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUFrQixRQUFnQixpQkFBK0I7QUFDdkUsWUFBTSxPQUFPLEtBQUssTUFBTSxNQUFNO0FBQzlCLFlBQU0sWUFBWSxLQUFLLEtBQUs7QUFDNUIsVUFBSSxRQUFtQixLQUFLLGNBQWMsVUFBVSxVQUFVO0FBQzlELFVBQUksWUFBWSxNQUFNO0FBQ3BCLGdCQUFRLEtBQUssY0FBYyxVQUFVLFdBQVc7QUFBQSxNQUNsRDtBQUVBLFlBQU0sY0FDSixVQUFVLFNBQ04sS0FBSyxLQUFLLE1BQU0sS0FBSyxLQUFLLElBQUksRUFBRSxJQUNoQyxVQUFVLFdBQ1YsS0FBSyxLQUFLLE1BQU0sS0FBSyxLQUFLLElBQUksRUFBRSxJQUNoQyxLQUFLLEtBQUssTUFBTSxLQUFLLEtBQUssSUFBSSxFQUFFO0FBRXRDLFlBQU0sYUFBYSxVQUFVLFVBQVUsUUFBUSxPQUFPLEtBQUssS0FBSyxJQUFJLE1BQU0sUUFBUSxDQUFDLENBQUMsSUFBSTtBQUV4RixZQUFNLGVBQWUsS0FBSyxJQUFJLE1BQU0sS0FBSyxrQkFBa0IsSUFBSTtBQUMvRCxZQUFNLFdBQVcsS0FBSyxLQUFLLElBQUk7QUFDL0IsWUFBTSxnQkFBZ0IsV0FBVyxPQUFPLEtBQUssa0JBQWtCLE9BQU87QUFHdEUsWUFBTSxZQUFZLFdBQ2QsS0FBSyxLQUFLLElBQUksT0FDWixrQkFDQSxlQUNGLEtBQUssS0FBSyxJQUFJLE1BQ2QsZUFDQTtBQUNKLFlBQU0sUUFBUSxVQUFVLEtBQUssTUFBTSxLQUFLLEtBQUssSUFBSSxVQUFVLE1BQU0sQ0FBQztBQUVsRSxZQUFNLE1BQU0sZUFBZSxLQUFLLFdBQVcsZUFBZTtBQUMxRCxZQUFNLE9BQW1CO0FBQUEsUUFDdkIsSUFBSSxLQUFLO0FBQUEsUUFDVCxNQUFNLFdBQVcsS0FBSyxNQUFNLEtBQUssS0FBSyxJQUFJLFdBQVcsTUFBTSxDQUFDO0FBQUEsUUFDNUQ7QUFBQSxRQUNBO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBLFlBQVk7QUFBQSxRQUNaO0FBQUEsUUFDQTtBQUFBLFFBQ0E7QUFBQSxRQUNBLFVBQVU7QUFBQSxRQUNWLE9BQU8sT0FBTyxLQUFLLEtBQUssSUFBSTtBQUFBLFFBQzVCLFFBQVE7QUFBQSxRQUNSLG1CQUFtQjtBQUFBLFFBQ25CLE9BQU87QUFBQSxRQUNQLElBQUksSUFBSTtBQUFBLFFBQ1IsSUFBSSxJQUFJO0FBQUEsUUFDUixTQUFTLElBQUk7QUFBQSxNQUNmO0FBQ0EsV0FBSyxNQUFNLEtBQUssSUFBSTtBQUNwQixXQUFLLEtBQUssU0FBUyxFQUFFLE1BQU0sZUFBZSxDQUFDO0FBQUEsSUFDN0M7QUFBQSxJQUVRLG9CQUEwQjtBQUNoQyxZQUFNLE1BQU0sZUFBZSxvQkFBb0IsQ0FBQztBQUNoRCxZQUFNLE9BQW1CO0FBQUEsUUFDdkIsSUFBSSxLQUFLO0FBQUEsUUFDVCxNQUFNLGVBQWUsS0FBSyxNQUFNLEtBQUssS0FBSyxJQUFJLGVBQWUsTUFBTSxDQUFDO0FBQUEsUUFDcEUsUUFBUTtBQUFBLFFBQ1IsT0FBTztBQUFBLFFBQ1AsYUFBYTtBQUFBLFFBQ2IsWUFBWTtBQUFBLFFBQ1osWUFBWTtBQUFBLFFBQ1osVUFBVTtBQUFBLFFBQ1YsZUFBZTtBQUFBLFFBQ2YsT0FBTztBQUFBLFFBQ1AsVUFBVTtBQUFBLFFBQ1YsT0FBTyxPQUFPLEtBQUssS0FBSyxJQUFJO0FBQUEsUUFDNUIsUUFBUTtBQUFBLFFBQ1IsbUJBQW1CO0FBQUEsUUFDbkIsT0FBTztBQUFBLFFBQ1AsSUFBSSxJQUFJO0FBQUEsUUFDUixJQUFJLElBQUk7QUFBQSxRQUNSLFNBQVMsSUFBSTtBQUFBLE1BQ2Y7QUFDQSxXQUFLLE1BQU0sS0FBSyxJQUFJO0FBQ3BCLFdBQUssS0FBSyxTQUFTO0FBQUEsUUFDakIsTUFBTTtBQUFBLFFBQ04sU0FBUztBQUFBLFFBQ1QsSUFBSSxJQUFJO0FBQUEsUUFDUixJQUFJLElBQUk7QUFBQSxNQUNWLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxzQkFBc0IsTUFBd0I7QUFDcEQsVUFBSSxZQUE4QixLQUFLO0FBQ3ZDLFVBQUksS0FBSyxVQUFVLFFBQVMsYUFBWTtBQUFBLGVBQy9CLEtBQUssVUFBVSxTQUFVLGFBQVk7QUFBQSxlQUNyQyxLQUFLLFVBQVUsU0FBVSxhQUFZO0FBQUEsZUFDckMsS0FBSyxVQUFVLFlBQVk7QUFDbEMsYUFBSyxTQUFTO0FBQ2Q7QUFBQSxNQUNGO0FBRUEsWUFBTSxPQUFPLGtCQUFrQixTQUFTO0FBQ3hDLFVBQUksS0FBSyxXQUFXLEdBQUc7QUFDckIsYUFBSyxTQUFTO0FBQ2QsYUFBSyxvQkFBb0IsS0FBSztBQUM5QixhQUFLLEtBQUssU0FBUztBQUFBLFVBQ2pCLE1BQU07QUFBQSxVQUNOLElBQUksV0FBVztBQUFBLFVBQ2YsSUFBSSxXQUFXO0FBQUEsUUFDakIsQ0FBQztBQUFBLE1BQ0gsT0FBTztBQUNMLGFBQUssb0JBQW9CLE1BQU0sTUFBTTtBQUFBLE1BQ3ZDO0FBQUEsSUFDRjtBQUFBLElBRVEsb0JBQW9CLE1BQWtCLFdBQW1DO0FBQy9FLFdBQUssU0FBUztBQUNkLFdBQUssZ0JBQWdCO0FBRXJCLFlBQU0sT0FBTyxrQkFBa0IsU0FBUztBQUN4QyxZQUFNLFNBQVMsS0FBSyxNQUFNLEtBQUssY0FBYyxLQUFLLFVBQVU7QUFDNUQsV0FBSyxZQUFZO0FBQ2pCLFdBQUssY0FBYyxLQUFLLElBQUksSUFBSSxLQUFLLGNBQWMsS0FBSyxVQUFVO0FBRWxFLFVBQUksS0FBSyxVQUFVO0FBQ2pCLGNBQU0sV0FBVyxLQUFLLGdCQUFnQixLQUFLO0FBQzNDLFlBQUksS0FBSyxLQUFLLElBQUksVUFBVTtBQUMxQixnQkFBTSxRQUFRLE1BQU0sS0FBSyxnQkFBZ0IsTUFBTSxLQUFLO0FBQ3BELGVBQUssZ0JBQWdCLEtBQUssSUFBSSxJQUFJLEtBQUssZ0JBQWdCLEtBQUs7QUFDNUQsZUFBSyxpQkFBaUI7QUFDdEIsZUFBSztBQUFBLFlBQ0gsNENBQTRDLEtBQUssSUFBSSxLQUFLLEtBQUssTUFBTSxLQUFLLE1BQU0sRUFBRSxJQUFJO0FBQUEsWUFDdEY7QUFBQSxVQUNGO0FBQ0EsZUFBSyxLQUFLLFNBQVM7QUFBQSxZQUNqQixNQUFNO0FBQUEsWUFDTixTQUFTLHVDQUF1QyxLQUFLLElBQUk7QUFBQSxZQUN6RCxJQUFJLFdBQVc7QUFBQSxZQUNmLElBQUksV0FBVztBQUFBLFlBQ2YsVUFBVTtBQUFBLFVBQ1osQ0FBQztBQUNEO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFFQSxXQUFLLEtBQUssU0FBUztBQUFBLFFBQ2pCLE1BQU07QUFBQSxRQUNOLFNBQVMsR0FBRyxLQUFLLElBQUksY0FBYyxNQUFNO0FBQUEsUUFDekMsSUFBSSxXQUFXO0FBQUEsUUFDZixJQUFJLFdBQVc7QUFBQSxRQUNmLE9BQU87QUFBQSxRQUNQLFVBQVU7QUFBQSxNQUNaLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxzQkFBc0IsTUFBd0I7QUFDcEQsV0FBSyxTQUFTO0FBQ2QsV0FBSyxpQkFBaUI7QUFDdEIsWUFBTSxRQUFRLE1BQU0sS0FBSyxLQUFLLElBQUk7QUFDbEMsV0FBSyxnQkFBZ0IsS0FBSyxJQUFJLElBQUksS0FBSyxnQkFBZ0IsS0FBSztBQUM1RCxXQUFLO0FBQUEsUUFDSCxxQkFBcUIsS0FBSyxJQUFJO0FBQUEsUUFDOUI7QUFBQSxNQUNGO0FBQ0EsV0FBSyxLQUFLLFNBQVM7QUFBQSxRQUNqQixNQUFNO0FBQUEsUUFDTixTQUFTO0FBQUEsUUFDVCxJQUFJLFdBQVc7QUFBQSxRQUNmLElBQUksV0FBVztBQUFBLFFBQ2YsVUFBVTtBQUFBLE1BQ1osQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLDJCQUEyQixVQUF3QjtBQUV6RCxZQUFNLFlBQ0osS0FBSyxxQkFBcUIsaUJBQ3RCLE1BQ0EsS0FBSyxxQkFBcUIsY0FDMUIsTUFDQTtBQUNOLFVBQUksS0FBSyxnQkFBZ0IsR0FBRztBQUUxQixjQUFNLFNBQVMsS0FBSyxjQUFjLEtBQUssZ0JBQWdCLE9BQU8sT0FBTztBQUNyRSxhQUFLLGFBQWEsS0FBSyxJQUFJLEdBQUcsS0FBSyxhQUFhLE1BQU07QUFDdEQsYUFBSyxrQkFBa0I7QUFDdkIsYUFBSyxnQkFBZ0IsS0FBSyxJQUFJLEdBQUcsS0FBSyxnQkFBZ0IsWUFBWSxRQUFRO0FBQUEsTUFDNUU7QUFHQSxZQUFNLGVBQWUsS0FBSyx1QkFBdUI7QUFDakQsWUFBTSxjQUFjLFFBQVEsT0FBTyxRQUFRLEtBQUssYUFBYTtBQUM3RCxXQUFLLGNBQWMsS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLElBQUksS0FBSyxlQUFlLGVBQWUsZUFBZSxRQUFRLENBQUM7QUFHdkcsVUFBSSxLQUFLLGVBQWUsTUFBTTtBQUM1QixjQUFNLGVBQWUsS0FBSyxhQUFhLFFBQVE7QUFDL0MsYUFBSyxhQUFhLEtBQUssSUFBSSxHQUFHLEtBQUssYUFBYSxZQUFZO0FBQzVELGFBQUssa0JBQWtCO0FBQUEsTUFDekI7QUFHQSxXQUFLLGVBQWUsS0FBSyxJQUFJLElBQUksS0FBSyxJQUFJLEtBQU0sS0FBSyxhQUFhLHFCQUFzQixHQUFHLENBQUM7QUFDNUYsWUFBTSxpQkFBaUIsTUFBTSxLQUFLLGdCQUFnQjtBQUVsRCxZQUFNLGFBQWEsTUFBTSxnQkFBZ0IsT0FBTyxLQUFLLGFBQWEsS0FBSyxLQUFLO0FBQzVFLFdBQUssY0FBYyxhQUFhLEtBQUssYUFBYSxLQUFLLElBQUksR0FBRyxXQUFXLEdBQUc7QUFHNUUsWUFBTSxVQUFVLEtBQUssa0JBQWtCO0FBQ3ZDLFlBQU0sV0FBVyxNQUFNLEtBQUssYUFBYTtBQUN6QyxXQUFLLGFBQWEsV0FBVyxXQUFXO0FBQUEsSUFDMUM7QUFBQSxJQUVRLG1CQUFtQixVQUF3QjtBQUNqRCxXQUFLLG9CQUFvQjtBQUN6QixXQUFLLFFBQVEsS0FBSztBQUFBLFFBQ2hCLFlBQVk7QUFBQSxRQUNaLE9BQU8sY0FBYyxRQUFRO0FBQUEsUUFDN0IsWUFBWSxLQUFLLE1BQU0sS0FBSyxVQUFVO0FBQUEsUUFDdEMsV0FBVyxLQUFLLE1BQU0sS0FBSyxTQUFTO0FBQUEsUUFDcEMsVUFBVSxLQUFLLE1BQU0sS0FBSyxRQUFRO0FBQUEsUUFDbEMsZUFBZSxPQUFPLEtBQUssY0FBYyxRQUFRLENBQUMsQ0FBQztBQUFBLE1BQ3JELENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFUSxrQkFBa0IsVUFBd0I7QUFDaEQsaUJBQVcsS0FBSyx1QkFBdUI7QUFDckMsWUFBSSxZQUFZLEVBQUUsU0FBUyxDQUFDLEtBQUssb0JBQW9CLElBQUksRUFBRSxLQUFLLEdBQUc7QUFDakUsZUFBSyxvQkFBb0IsSUFBSSxFQUFFLEtBQUs7QUFDcEMsZUFBSyxhQUFhLEVBQUUsTUFBTSxFQUFFLFFBQVE7QUFDcEMsY0FBSSxXQUFXLEdBQUc7QUFDaEIsaUJBQUssS0FBSyxTQUFTO0FBQUEsY0FDakIsTUFBTTtBQUFBLGNBQ04sU0FBUyxFQUFFO0FBQUEsY0FDWCxVQUFVLEVBQUUsYUFBYTtBQUFBLFlBQzNCLENBQUM7QUFBQSxVQUNIO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxhQUFhLE1BQWMsVUFBZ0Q7QUFDakYsV0FBSyxVQUFVLFFBQVE7QUFBQSxRQUNyQixXQUFXLGNBQWMsS0FBSyxVQUFVO0FBQUEsUUFDeEM7QUFBQSxRQUNBO0FBQUEsTUFDRixDQUFDO0FBQ0QsVUFBSSxLQUFLLFVBQVUsU0FBUyxJQUFJO0FBQzlCLGFBQUssVUFBVSxTQUFTO0FBQUEsTUFDMUI7QUFBQSxJQUNGO0FBQUEsSUFFUSxxQkFBMkI7QUFDakMsVUFBSSxLQUFLLGFBQWEsS0FBTztBQUMzQixhQUFLLFNBQVM7QUFDZCxhQUFLLFVBQVU7QUFDZixhQUFLLFlBQ0g7QUFDRixhQUFLLEtBQUssU0FBUyxFQUFFLE1BQU0sWUFBWSxTQUFTLEtBQUssV0FBVyxVQUFVLE1BQU0sQ0FBQztBQUNqRjtBQUFBLE1BQ0Y7QUFDQSxVQUFJLEtBQUssV0FBVyxNQUFNO0FBQ3hCLGFBQUssU0FBUztBQUNkLGFBQUssVUFBVTtBQUNmLGFBQUssWUFDSDtBQUNGLGFBQUssS0FBSyxTQUFTLEVBQUUsTUFBTSxZQUFZLFNBQVMsS0FBSyxXQUFXLFVBQVUsTUFBTSxDQUFDO0FBQ2pGO0FBQUEsTUFDRjtBQUNBLFVBQUksS0FBSyxjQUFjLGNBQWM7QUFDbkMsYUFBSyxTQUFTO0FBQ2QsYUFBSyxVQUFVO0FBQ2YsYUFBSyxZQUNIO0FBQ0YsYUFBSyxLQUFLLFNBQVMsRUFBRSxNQUFNLFlBQVksU0FBUyxLQUFLLFdBQVcsVUFBVSxLQUFLLENBQUM7QUFBQSxNQUNsRjtBQUFBLElBQ0Y7QUFBQSxJQUVPLGlCQUFrQztBQUN2QyxZQUFNLFFBQVEsS0FBSztBQUFBLFFBQ2pCO0FBQUEsUUFDQSxLQUFLO0FBQUEsVUFDSCxLQUFLLGFBQWEsT0FDaEIsS0FBSyxJQUFJLEdBQUcsS0FBSyxRQUFRLElBQUksSUFDN0IsS0FBSyx1QkFBdUIsTUFDNUIsS0FBSyxNQUFNLEtBQUssVUFBVSxJQUFJO0FBQUEsUUFDbEM7QUFBQSxNQUNGO0FBQ0EsWUFBTSxRQUFRLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxHQUFHLEtBQUssTUFBTSxLQUFLLGFBQWEsT0FBUyxLQUFLLENBQUMsQ0FBQztBQUNuRixhQUFPO0FBQUEsUUFDTCxRQUFRLEtBQUs7QUFBQSxRQUNiO0FBQUEsUUFDQTtBQUFBLFFBQ0EsWUFBWSxLQUFLLE1BQU0sS0FBSyxVQUFVO0FBQUEsUUFDdEMsV0FBVyxjQUFjLEtBQUssVUFBVTtBQUFBLFFBQ3hDLFlBQVksS0FBSyxNQUFNLEtBQUssVUFBVTtBQUFBLFFBQ3RDLG1CQUFtQjtBQUFBLFFBQ25CLGdCQUFnQixLQUFLLE1BQU0sS0FBSyxjQUFjO0FBQUEsUUFDOUMsZUFBZSxPQUFPLEtBQUssY0FBYyxRQUFRLENBQUMsQ0FBQztBQUFBLFFBQ25ELFVBQVUsS0FBSyxNQUFNLEtBQUssUUFBUTtBQUFBLFFBQ2xDLGFBQWEsT0FBTyxLQUFLLFlBQVksUUFBUSxDQUFDLENBQUM7QUFBQSxRQUMvQyxXQUFXLEtBQUssTUFBTSxLQUFLLFNBQVM7QUFBQSxRQUNwQyxjQUFjLEtBQUssTUFBTSxLQUFLLFlBQVk7QUFBQSxRQUMxQyxrQkFBa0IsS0FBSztBQUFBLFFBQ3ZCLGFBQWEsS0FBSztBQUFBLFFBQ2xCLE9BQU8sS0FBSztBQUFBLFFBQ1osZ0JBQWdCLEtBQUs7QUFBQSxRQUNyQixTQUFTLEtBQUs7QUFBQSxRQUNkLFdBQVcsS0FBSztBQUFBLFFBQ2hCLGFBQWEsS0FBSyxNQUFNO0FBQUEsUUFDeEIsc0JBQXNCLEtBQUs7QUFBQSxRQUMzQixRQUFRO0FBQUEsVUFDTixHQUFHLFdBQVc7QUFBQSxVQUNkLEdBQUcsV0FBVztBQUFBLFVBQ2Qsa0JBQWtCLEtBQUs7QUFBQSxVQUN2QixhQUFhLEtBQUs7QUFBQSxRQUNwQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FDMXJCQSxNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFDWTtBQUNaLFFBQUksaUJBQWlCLElBQUksT0FBTyxHQUFHO0FBQ2pDLGFBQU8sUUFBUSxPQUFPLElBQUksTUFBTSx3QkFBd0IsQ0FBQztBQUFBLElBQzNEO0FBQ0EsV0FBTyxJQUFJLFFBQVcsQ0FBQyxTQUFTLFdBQVc7QUFDekMsVUFBSSxVQUFVO0FBQ2QsWUFBTSxRQUFRLFdBQVcsTUFBTTtBQUM3QixZQUFJLFFBQVM7QUFDYixrQkFBVTtBQUNWLHlCQUFpQixJQUFJLE9BQU87QUFDNUIsZ0JBQVE7QUFBQSxVQUNOO0FBQUEsUUFDRjtBQUNBLGVBQU8sSUFBSSxNQUFNLHdCQUF3QixDQUFDO0FBQUEsTUFDNUMsR0FBRyx1QkFBdUI7QUFFMUIsY0FBUSxRQUFRLEVBQ2IsS0FBSyxFQUFFLEVBQ1A7QUFBQSxRQUNDLENBQUMsVUFBVTtBQUNULHVCQUFhLEtBQUs7QUFDbEIsY0FBSSxDQUFDLFNBQVM7QUFDWixzQkFBVTtBQUNWLG9CQUFRLEtBQUs7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUFBLFFBQ0EsQ0FBQyxRQUFRO0FBQ1AsdUJBQWEsS0FBSztBQUNsQixjQUFJLENBQUMsU0FBUztBQUNaLHNCQUFVO0FBQ1YsbUJBQU8sR0FBRztBQUFBLFVBQ1o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0g7QUFFQSxXQUFTLGlCQUFvQixLQUFhLGNBQW9CO0FBQzVELFFBQUk7QUFDRixZQUFNLE1BQU0sV0FBVyxjQUFjLFFBQVEsR0FBRztBQUNoRCxVQUFJLFFBQVEsUUFBUSxRQUFRLE9BQVcsUUFBTztBQUM5QyxhQUFPLEtBQUssTUFBTSxHQUFHO0FBQUEsSUFDdkIsUUFBUTtBQUNOLGFBQU87QUFBQSxJQUNUO0FBQUEsRUFDRjtBQUVBLFdBQVMsa0JBQWtCLEtBQWEsT0FBc0I7QUFDNUQsUUFBSTtBQUNGLFVBQUksVUFBVSxRQUFXO0FBQ3ZCLG1CQUFXLGNBQWMsV0FBVyxHQUFHO0FBQ3ZDO0FBQUEsTUFDRjtBQUNBLFlBQU0sYUFBYSxLQUFLLFVBQVUsS0FBSztBQUN2QyxVQUFJLGVBQWUsUUFBVztBQUM1QixtQkFBVyxjQUFjLFFBQVEsS0FBSyxVQUFVO0FBQUEsTUFDbEQ7QUFBQSxJQUNGLFFBQVE7QUFBQSxJQUVSO0FBQUEsRUFDRjtBQU1BLGlCQUFzQixVQUFhLEtBQWEsY0FBNkI7QUFDM0UsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsY0FBTSxRQUFRLE1BQU07QUFBQSxVQUFnQjtBQUFBLFVBQVMsTUFDM0MsUUFBUSxJQUFPLEtBQUssWUFBWTtBQUFBLFFBQ2xDO0FBQ0EsZUFBTyxVQUFVLFFBQVEsVUFBVSxTQUFZLGVBQWU7QUFBQSxNQUNoRSxRQUFRO0FBQUEsTUFFUjtBQUFBLElBQ0Y7QUFDQSxXQUFPLGlCQUFpQixLQUFLLFlBQVk7QUFBQSxFQUMzQztBQU1BLGlCQUFzQixVQUFhLEtBQWEsT0FBc0I7QUFDcEUsVUFBTSxVQUFVLGNBQWMsR0FBRztBQUNqQyxRQUFJLFNBQVMsS0FBSztBQUNoQixVQUFJO0FBQ0YsZUFBTyxNQUFNLGdCQUFnQixTQUFTLE1BQU0sUUFBUSxJQUFJLEtBQUssS0FBSyxDQUFDO0FBQUEsTUFDckUsUUFBUTtBQUFBLE1BRVI7QUFBQSxJQUNGO0FBQ0Esc0JBQWtCLEtBQUssS0FBSztBQUM1QixXQUFPO0FBQUEsRUFDVDs7O0FDeEZBLFdBQVMsUUFBUSxHQUFtQjtBQUNsQyxXQUFPLE9BQU8sU0FBUyxDQUFDLElBQUksS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLEdBQUcsQ0FBQyxDQUFDLElBQUk7QUFBQSxFQUM1RDtBQUVBLGlCQUFlLGNBQWMsS0FBc0M7QUFDakUsVUFBTSxNQUFNLE1BQU0sVUFBMEIsS0FBSyxJQUFJO0FBQ3JELFdBQU8sT0FBTyxRQUFRLFlBQVksTUFBTTtBQUFBLEVBQzFDO0FBRUEsV0FBUyxlQUFlLEtBQWEsT0FBc0I7QUFDekQsU0FBSyxVQUFVLEtBQUssS0FBSztBQUFBLEVBQzNCO0FBR08sV0FBUyxZQUFZLFVBQXdCLENBQUMsR0FBaUI7QUFDcEUsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxZQUFZLFFBQVEsUUFBUSxhQUFhLEdBQUc7QUFDaEQsUUFBSSxRQUFRLFFBQVEsUUFBUSxTQUFTLEtBQUs7QUFDMUMsVUFBTSxpQkFBaUIsUUFBUTtBQUMvQixVQUFNLHFCQUFxQixLQUFLLElBQUksR0FBRyxRQUFRLHNCQUFzQixFQUFFO0FBQ3ZFLFVBQU0sTUFBTSxRQUFRLFFBQVEsTUFBTSxZQUFZLElBQUk7QUFFbEQsUUFBSSxNQUEyQjtBQUMvQixRQUFJLGFBQThCO0FBQ2xDLFFBQUksVUFBMkI7QUFDL0IsUUFBSSxVQUEyQjtBQUMvQixRQUFJLFdBQVc7QUFDZixRQUFJLG9CQUFvQjtBQUV4QixVQUFNLFdBQVcsb0JBQUksSUFBeUI7QUFDOUMsVUFBTSxVQUFVLG9CQUFJLElBQXlCO0FBQzdDLFVBQU0sZUFBZSxvQkFBSSxJQUEyQjtBQUNwRCxVQUFNLGlCQUFpQixvQkFBSSxJQUFZO0FBQ3ZDLFVBQU0saUJBQWlCLG9CQUFJLElBQXlDO0FBQ3BFLFVBQU0sWUFBWSxvQkFBSSxJQUFvQjtBQUUxQyxRQUFJLGFBSU87QUFDWCxRQUFJLGFBQXlEO0FBQzdELFFBQUksZ0JBQStCO0FBQ25DLFFBQUksZ0JBQWdCO0FBRXBCLFFBQUksZ0JBQWdCO0FBQ2xCLFdBQUssY0FBYyxjQUFjLEVBQUUsS0FBSyxDQUFDLFVBQVU7QUFDakQsWUFBSSxDQUFDLFlBQVksQ0FBQyxxQkFBcUIsVUFBVSxNQUFNO0FBQ3JELGtCQUFRO0FBQ1Isb0JBQVU7QUFBQSxRQUNaO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsWUFBa0I7QUFDekIsVUFBSSxXQUFZLFlBQVcsS0FBSyxRQUFRLFFBQVEsSUFBSTtBQUNwRCxVQUFJLFFBQVMsU0FBUSxLQUFLLFFBQVE7QUFDbEMsVUFBSSxRQUFTLFNBQVEsS0FBSyxRQUFRO0FBQUEsSUFDcEM7QUFFQSxhQUFTLGdCQUFxQztBQUM1QyxVQUFJLFNBQVUsUUFBTztBQUNyQixVQUFJLElBQUssUUFBTztBQUNoQixZQUFNLE9BQ0osUUFBUSxrQkFDUCxNQUFNO0FBQ0wsY0FBTSxXQUNKLFdBQVcsZ0JBQ1YsV0FDRTtBQUNMLFlBQUksQ0FBQyxTQUFVLE9BQU0sSUFBSSxNQUFNLDBCQUEwQjtBQUN6RCxlQUFPLElBQUksU0FBUztBQUFBLE1BQ3RCO0FBQ0YsVUFBSTtBQUNGLGNBQU0sS0FBSztBQUNYLHFCQUFhLElBQUksV0FBVztBQUM1QixrQkFBVSxJQUFJLFdBQVc7QUFDekIsa0JBQVUsSUFBSSxXQUFXO0FBQ3pCLGdCQUFRLFFBQVEsVUFBVTtBQUMxQixnQkFBUSxRQUFRLFVBQVU7QUFDMUIsbUJBQVcsUUFBUSxJQUFJLFdBQVc7QUFDbEMsa0JBQVU7QUFDVixlQUFPO0FBQUEsTUFDVCxRQUFRO0FBQ04sY0FBTTtBQUNOLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRjtBQUVBLG1CQUFlLFdBQVcsS0FBZ0Q7QUFDeEUsVUFBSTtBQUVGLGNBQU0sTUFBTSxNQUFNLE1BQU0sT0FBTyxHQUFHLENBQUM7QUFDbkMsWUFBSSxDQUFDLElBQUksR0FBSSxRQUFPO0FBQ3BCLGVBQU8sTUFBTSxJQUFJLFlBQVk7QUFBQSxNQUMvQixRQUFRO0FBQ04sZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBRUEsbUJBQWUsY0FBYyxVQUErQztBQUMxRSxVQUFJLFNBQVUsUUFBTztBQUNyQixZQUFNLFNBQVMsUUFBUSxJQUFJLFFBQVE7QUFDbkMsVUFBSSxPQUFRLFFBQU87QUFDbkIsWUFBTSxXQUFXLGVBQWUsSUFBSSxRQUFRO0FBQzVDLFVBQUksU0FBVSxRQUFPO0FBRXJCLFlBQU0sUUFBUSxZQUFZO0FBQ3hCLFlBQUk7QUFDRixnQkFBTSxjQUFjLGFBQWEsSUFBSSxRQUFRO0FBQzdDLGNBQUksYUFBYTtBQUNmLGtCQUFNO0FBQ04sZ0JBQUksU0FBVSxRQUFPO0FBQ3JCLGtCQUFNLFlBQVksUUFBUSxJQUFJLFFBQVE7QUFDdEMsZ0JBQUksVUFBVyxRQUFPO0FBQUEsVUFDeEI7QUFDQSxnQkFBTSxXQUFXLGNBQWM7QUFDL0IsY0FBSSxDQUFDLFNBQVUsUUFBTztBQUN0QixjQUFJLFFBQVEsU0FBUyxJQUFJLFFBQVE7QUFDakMsY0FBSSxDQUFDLE9BQU87QUFDVixnQkFBSSxlQUFlLElBQUksUUFBUSxFQUFHLFFBQU87QUFDekMsa0JBQU0sVUFBVSxNQUFNLFdBQVcsUUFBUTtBQUN6QyxnQkFBSSxDQUFDLFdBQVcsU0FBVSxRQUFPO0FBQ2pDLG9CQUFRO0FBQUEsVUFDVjtBQUVBLGdCQUFNLE1BQU0sTUFBTSxTQUFTLGdCQUFnQixNQUFNLE1BQU0sQ0FBQyxDQUFDO0FBQ3pELGNBQUksU0FBVSxRQUFPO0FBQ3JCLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixrQkFBUSxJQUFJLFVBQVUsR0FBRztBQUN6QixpQkFBTztBQUFBLFFBQ1QsUUFBUTtBQUNOLG1CQUFTLE9BQU8sUUFBUTtBQUN4QixpQkFBTztBQUFBLFFBQ1QsVUFBRTtBQUNBLHlCQUFlLE9BQU8sUUFBUTtBQUFBLFFBQ2hDO0FBQUEsTUFDRixHQUFHO0FBQ0gscUJBQWUsSUFBSSxVQUFVLElBQUk7QUFDakMsYUFBTztBQUFBLElBQ1Q7QUFFQSxhQUFTLFFBQVEsU0FBUyxHQUFTO0FBQ2pDO0FBQ0EsbUJBQWE7QUFDYixzQkFBZ0I7QUFDaEIsVUFBSSxDQUFDLFdBQVk7QUFDakIsWUFBTSxTQUFTO0FBQ2YsbUJBQWE7QUFDYixVQUFJO0FBQ0YsWUFBSSxTQUFTLEtBQUssT0FBTyxPQUFPLEtBQUssS0FBSyx5QkFBeUI7QUFDakUsZ0JBQU0sSUFBSSxJQUFJO0FBQ2QsaUJBQU8sS0FBSyxLQUFLLHdCQUF3QixDQUFDO0FBQzFDLGlCQUFPLEtBQUssS0FBSyxpQkFBaUIsT0FBTyxLQUFLLEtBQUssT0FBTyxDQUFDO0FBQzNELGlCQUFPLEtBQUssS0FBSyx3QkFBd0IsR0FBRyxJQUFJLFNBQVMsR0FBSTtBQUM3RCxpQkFBTyxPQUFPLEtBQUssSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUN0QyxPQUFPO0FBQ0wsaUJBQU8sT0FBTyxLQUFLO0FBQUEsUUFDckI7QUFBQSxNQUNGLFFBQVE7QUFBQSxNQUVSO0FBQUEsSUFDRjtBQUVBLGFBQVMsWUFBWSxLQUFhLE1BQXNCLEtBQW1CO0FBQ3pFLHNCQUFnQjtBQUNoQixXQUFLLGNBQWMsR0FBRyxFQUFFLEtBQUssQ0FBQyxXQUFXO0FBQ3ZDLFlBQUksUUFBUSxpQkFBaUIsa0JBQWtCLEtBQUs7QUFDbEQsMEJBQWdCO0FBQUEsUUFDbEI7QUFDQSxZQUFJLFlBQVksUUFBUSxpQkFBaUIsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFNBQVM7QUFDcEU7QUFBQSxRQUNGO0FBQ0EsWUFBSSxJQUFJLFVBQVUsYUFBYTtBQUM3Qix1QkFBYSxFQUFDLEtBQUssS0FBSTtBQUN2QjtBQUFBLFFBQ0Y7QUFDQSxjQUFNLFNBQVMsSUFBSSxtQkFBbUI7QUFDdEMsY0FBTSxPQUFPLElBQUksV0FBVztBQUM1QixjQUFNLFlBQVksUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxlQUFPLFNBQVM7QUFDaEIsZUFBTyxPQUFPLEtBQUssUUFBUTtBQUMzQixlQUFPLFFBQVEsSUFBSTtBQUNuQixhQUFLLFFBQVEsT0FBTztBQUNwQixjQUFNLFNBQVMsS0FBSyxJQUFJLEdBQUcsS0FBSyxVQUFVLENBQUM7QUFDM0MsWUFBSSxTQUFTLEtBQUssS0FBSyxLQUFLLHlCQUF5QjtBQUNuRCxnQkFBTSxJQUFJLElBQUk7QUFDZCxlQUFLLEtBQUssaUJBQWlCLEdBQUcsQ0FBQztBQUMvQixlQUFLLEtBQUssd0JBQXdCLFdBQVcsSUFBSSxTQUFTLEdBQUk7QUFBQSxRQUNoRSxPQUFPO0FBQ0wsZUFBSyxLQUFLLFFBQVE7QUFBQSxRQUNwQjtBQUNBLGVBQU8sVUFBVSxNQUFNO0FBQ3JCLGNBQUksWUFBWSxXQUFXLFFBQVE7QUFDakMseUJBQWE7QUFBQSxVQUNmO0FBQUEsUUFDRjtBQUNBLGVBQU8sTUFBTTtBQUNiLHFCQUFhLEVBQUMsS0FBSyxRQUFRLEtBQUk7QUFBQSxNQUNqQyxDQUFDO0FBQUEsSUFDSDtBQUVBLGFBQVMsUUFBUSxVQUFrQixPQUF1QixDQUFDLEdBQVM7QUFDbEUsVUFBSSxTQUFVO0FBQ2QsVUFBSSxZQUFZLFFBQVEsWUFBWSxrQkFBa0IsU0FBVTtBQUNoRSxjQUFRLEtBQUssVUFBVSxDQUFDO0FBQ3hCLFlBQU0sTUFBTSxFQUFFO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGFBQWE7QUFDL0MscUJBQWEsRUFBQyxLQUFLLFVBQVUsS0FBSTtBQUNqQztBQUFBLE1BQ0Y7QUFDQSxrQkFBWSxVQUFVLE1BQU0sR0FBRztBQUFBLElBQ2pDO0FBRUEsbUJBQWUsU0FBd0I7QUFDckMsVUFBSSxTQUFVO0FBQ2QsWUFBTSxXQUFXLGNBQWM7QUFDL0IsVUFBSSxDQUFDLFNBQVU7QUFDZixVQUFJLFNBQVMsVUFBVSxhQUFhO0FBQ2xDLFlBQUk7QUFDRixnQkFBTSxTQUFTLE9BQU87QUFBQSxRQUN4QixRQUFRO0FBQ047QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUNBLFVBQUksU0FBUyxVQUFVLFdBQVc7QUFDaEMsY0FBTSxNQUFNO0FBQ1osWUFBSSxjQUFjLENBQUMsVUFBVTtBQUMzQixnQkFBTSxFQUFDLEtBQUssS0FBSSxJQUFJO0FBQ3BCLHVCQUFhO0FBQ2Isc0JBQVksS0FBSyxNQUFNLGFBQWE7QUFBQSxRQUN0QztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBRUEsVUFBTSxRQUFRLElBQUksZ0JBQWdCO0FBQ2xDLFVBQU0sTUFBTyxXQUFpQztBQUM5QyxRQUFJLEtBQUssa0JBQWtCO0FBQ3pCLFlBQU0sWUFBWSxNQUFNO0FBQ3RCLGFBQUssT0FBTztBQUFBLE1BQ2Q7QUFDQSxVQUFJLGlCQUFpQixlQUFlLFdBQVcsRUFBQyxRQUFRLE1BQU0sT0FBTSxDQUFDO0FBQ3JFLFVBQUksaUJBQWlCLFdBQVcsV0FBVyxFQUFDLFFBQVEsTUFBTSxPQUFNLENBQUM7QUFBQSxJQUNuRTtBQUVBLFdBQU87QUFBQSxNQUNMLElBQUksVUFBVTtBQUNaLGVBQU87QUFBQSxNQUNUO0FBQUEsTUFDQSxJQUFJLFVBQVU7QUFDWixlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsSUFBSSxVQUFVO0FBQ1osZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUNBO0FBQUEsTUFDQSxNQUFNLEtBQUssUUFBUTtBQUNqQixZQUFJLFNBQVUsUUFBTyxFQUFDLFFBQVEsQ0FBQyxHQUFHLFFBQVEsT0FBTyxLQUFLLE1BQU0sRUFBQztBQUM3RCxjQUFNLFNBQW1CLENBQUM7QUFDMUIsY0FBTSxTQUFtQixDQUFDO0FBQzFCLGNBQU0sUUFBUTtBQUFBLFVBQ1osT0FBTyxRQUFRLE1BQU0sRUFBRSxJQUFJLENBQUMsQ0FBQyxLQUFLLEdBQUcsTUFBTTtBQUN6QywyQkFBZSxJQUFJLEdBQUc7QUFDdEIsa0JBQU0sUUFBUSxZQUFZO0FBQ3hCLG9CQUFNLFFBQVEsTUFBTSxXQUFXLEdBQUc7QUFDbEMsa0JBQUksQ0FBQyxTQUFTLFVBQVU7QUFDdEIsdUJBQU8sS0FBSyxHQUFHO0FBQ2Y7QUFBQSxjQUNGO0FBQ0Esa0JBQUksS0FBSztBQUNQLG9CQUFJO0FBQ0Ysd0JBQU0sTUFBTSxNQUFNLElBQUksZ0JBQWdCLE1BQU0sTUFBTSxDQUFDLENBQUM7QUFDcEQsc0JBQUksVUFBVTtBQUNaLDJCQUFPLEtBQUssR0FBRztBQUNmO0FBQUEsa0JBQ0Y7QUFDQSwwQkFBUSxJQUFJLEtBQUssR0FBRztBQUNwQix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGLFFBQVE7QUFDTix5QkFBTyxLQUFLLEdBQUc7QUFDZjtBQUFBLGdCQUNGO0FBQUEsY0FDRjtBQUNBLHVCQUFTLElBQUksS0FBSyxLQUFLO0FBQ3ZCLHFCQUFPLEtBQUssR0FBRztBQUFBLFlBQ2pCLEdBQUc7QUFDSCxrQkFBTSxVQUFVLEtBQUssUUFBUSxNQUFNO0FBQ2pDLGtCQUFJLGFBQWEsSUFBSSxHQUFHLE1BQU0sU0FBUztBQUNyQyw2QkFBYSxPQUFPLEdBQUc7QUFBQSxjQUN6QjtBQUFBLFlBQ0YsQ0FBQztBQUNELHlCQUFhLElBQUksS0FBSyxPQUFPO0FBQzdCLG1CQUFPO0FBQUEsVUFDVCxDQUFDO0FBQUEsUUFDSDtBQUNBLGVBQU8sRUFBQyxRQUFRLE9BQU07QUFBQSxNQUN4QjtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQSxRQUFRLFVBQVUsT0FBTyxDQUFDLEdBQUc7QUFDM0IsWUFBSSxZQUFZLE1BQU87QUFDdkIsY0FBTSxXQUFXLGNBQWM7QUFDL0IsWUFBSSxDQUFDLFlBQVksU0FBUyxVQUFVLGVBQWUsQ0FBQyxRQUFTO0FBQzdELGNBQU0sU0FBUyxLQUFLLFlBQVk7QUFDaEMsY0FBTSxJQUFJLElBQUk7QUFDZCxjQUFNLE9BQU8sVUFBVSxJQUFJLFFBQVE7QUFDbkMsWUFBSSxTQUFTLEtBQUssU0FBUyxVQUFhLElBQUksT0FBTyxPQUFRO0FBQzNELGtCQUFVLElBQUksVUFBVSxDQUFDO0FBRXpCLGFBQUssY0FBYyxRQUFRLEVBQUUsS0FBSyxDQUFDLFdBQVc7QUFDNUMsY0FBSSxZQUFZLFNBQVMsQ0FBQyxVQUFVLENBQUMsT0FBTyxDQUFDLFFBQVM7QUFDdEQsZ0JBQU0sU0FBUyxJQUFJLG1CQUFtQjtBQUN0QyxnQkFBTSxPQUFPLElBQUksV0FBVztBQUM1QixpQkFBTyxTQUFTO0FBQ2hCLGdCQUFNLFdBQVcsS0FBSyxRQUFRO0FBQzlCLGdCQUFNLFNBQVMsS0FBSyxVQUFVO0FBQzlCLGNBQUksT0FBTyxjQUFjO0FBQ3ZCLG1CQUFPLGFBQWEsUUFDbEIsU0FBUyxJQUNMLEtBQUssSUFBSSxNQUFNLFlBQVksS0FBSyxPQUFPLElBQUksSUFBSSxLQUFLLE1BQU0sSUFDMUQ7QUFBQSxVQUNSO0FBQ0EsZUFBSyxLQUFLLFFBQVEsUUFBUSxLQUFLLFVBQVUsQ0FBQztBQUMxQyxpQkFBTyxRQUFRLElBQUk7QUFDbkIsZUFBSyxRQUFRLE9BQU87QUFDcEIsaUJBQU8sTUFBTTtBQUFBLFFBQ2YsQ0FBQztBQUFBLE1BQ0g7QUFBQSxNQUNBLFNBQVMsTUFBTTtBQUNiLDRCQUFvQjtBQUNwQixnQkFBUSxRQUFRLElBQUk7QUFDcEIsa0JBQVU7QUFDVixZQUFJLGVBQWdCLGdCQUFlLGdCQUFnQixLQUFLO0FBQUEsTUFDMUQ7QUFBQSxNQUNBLGFBQWE7QUFDWCw0QkFBb0I7QUFDcEIsZ0JBQVEsQ0FBQztBQUNULGtCQUFVO0FBQ1YsWUFBSSxlQUFnQixnQkFBZSxnQkFBZ0IsS0FBSztBQUN4RCxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsU0FBUyxNQUFNO0FBQUEsTUFDZixhQUFhLFFBQVE7QUFDbkIsb0JBQVksUUFBUSxNQUFNO0FBQzFCLGtCQUFVO0FBQUEsTUFDWjtBQUFBLE1BQ0EsYUFBYSxRQUFRO0FBQ25CLG9CQUFZLFFBQVEsTUFBTTtBQUMxQixrQkFBVTtBQUFBLE1BQ1o7QUFBQSxNQUNBLFVBQVU7QUFDUixtQkFBVztBQUNYLGdCQUFRO0FBQ1IsY0FBTSxNQUFNO0FBQ1osY0FBTSxVQUFVO0FBQ2hCLGNBQU07QUFDTixxQkFBYTtBQUNiLGtCQUFVO0FBQ1Ysa0JBQVU7QUFDVixhQUFLLFNBQVMsUUFBUSxFQUFFLE1BQU0sTUFBTTtBQUFBLFFBQUMsQ0FBQztBQUFBLE1BQ3hDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQzFiTyxNQUFNLGVBQU4sTUFBbUI7QUFBQSxJQUNoQjtBQUFBLElBQ0EsU0FBUztBQUFBLElBQ1QsYUFBYTtBQUFBLElBRXJCLGNBQWM7QUFDWixXQUFLLFFBQVEsWUFBWTtBQUFBLFFBQ3ZCLFdBQVc7QUFBQSxRQUNYLFdBQVc7QUFBQSxRQUNYLGdCQUFnQjtBQUFBLFFBQ2hCLG9CQUFvQjtBQUFBLE1BQ3RCLENBQUM7QUFBQSxJQUNIO0FBQUEsSUFFQSxNQUFhLFVBQXlCO0FBQ3BDLFVBQUksS0FBSyxPQUFRO0FBQ2pCLFlBQU0sS0FBSyxNQUFNLEtBQUs7QUFBQSxRQUNwQixLQUFLO0FBQUEsUUFDTCxPQUFPO0FBQUEsUUFDUCxNQUFNO0FBQUEsUUFDTixNQUFNO0FBQUEsUUFDTixTQUFTO0FBQUEsUUFDVCxXQUFXO0FBQUEsTUFDYixDQUFDO0FBQ0QsV0FBSyxTQUFTO0FBQUEsSUFDaEI7QUFBQSxJQUVPLG9CQUEwQjtBQUMvQixXQUFLLE1BQU0sT0FBTztBQUNsQixVQUFJLENBQUMsS0FBSyxjQUFjLEtBQUssUUFBUTtBQUNuQyxhQUFLLGFBQWE7QUFDbEIsYUFBSyxNQUFNLFFBQVEsT0FBTyxFQUFFLE1BQU0sTUFBTSxRQUFRLE1BQU0sUUFBUSxJQUFJLENBQUM7QUFBQSxNQUNyRTtBQUFBLElBQ0Y7QUFBQSxJQUVPLFlBQWtCO0FBQ3ZCLFdBQUssTUFBTSxRQUFRLFNBQVMsRUFBRSxRQUFRLE1BQU0sUUFBUSxLQUFLLENBQUM7QUFBQSxJQUM1RDtBQUFBLElBRU8sV0FBaUI7QUFDdEIsV0FBSyxNQUFNLFFBQVEsUUFBUSxFQUFFLFFBQVEsTUFBTSxRQUFRLE1BQU0sVUFBVSxJQUFJLENBQUM7QUFBQSxJQUMxRTtBQUFBLElBRU8sV0FBaUI7QUFDdEIsV0FBSyxNQUFNLFFBQVEsUUFBUSxFQUFFLFFBQVEsTUFBTSxRQUFRLEtBQUssQ0FBQztBQUFBLElBQzNEO0FBQUEsSUFFTyxvQkFBMEI7QUFDL0IsV0FBSyxNQUFNLFFBQVEsV0FBVyxFQUFFLFFBQVEsTUFBTSxRQUFRLE1BQU0sVUFBVSxJQUFJLENBQUM7QUFBQSxJQUM3RTtBQUFBLElBRU8sZ0JBQXNCO0FBQzNCLFdBQUssTUFBTSxRQUFRLGFBQWEsRUFBRSxRQUFRLE1BQU0sUUFBUSxLQUFLLENBQUM7QUFBQSxJQUNoRTtBQUFBLElBRU8sYUFBc0I7QUFDM0IsWUFBTSxRQUFRLEtBQUssTUFBTSxXQUFXO0FBQ3BDLGFBQU87QUFBQSxJQUNUO0FBQUEsSUFFTyxVQUFtQjtBQUN4QixhQUFPLEtBQUssTUFBTSxRQUFRO0FBQUEsSUFDNUI7QUFBQSxFQUNGOzs7QUNqRUEsc0JBQW1CO0FBb0JaLE1BQU0sYUFBTixjQUF5QixjQUFBQyxRQUFPLE1BQU07QUFBQSxJQUNuQztBQUFBLElBQ0E7QUFBQSxJQUVBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUVBLGFBQWEsb0JBQUksSUFBcUM7QUFBQSxJQUN0RCxjQUFjLG9CQUFJLElBQXNDO0FBQUEsSUFDeEQsV0FBOEIsQ0FBQztBQUFBLElBRS9CLFVBQXdCLEVBQUUsR0FBRyxHQUFHLEdBQUcsR0FBRyxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsSUFDdEQsWUFBWTtBQUFBLElBQ1osZ0JBQWdCO0FBQUEsSUFDaEI7QUFBQSxJQUNBO0FBQUEsSUFFUixjQUFjO0FBQ1osWUFBTSxFQUFFLEtBQUssYUFBYSxDQUFDO0FBQUEsSUFDN0I7QUFBQSxJQUVPLE9BQU8sS0FBb0IsVUFBOEI7QUFDOUQsV0FBSyxNQUFNO0FBQ1gsV0FBSyxXQUFXO0FBQUEsSUFDbEI7QUFBQSxJQUVBLFVBQWdCO0FBQ2QsV0FBSyxLQUFLLE1BQU0sYUFBYSw0Q0FBNEM7QUFDekUsV0FBSyxLQUFLLE1BQU0saUJBQWlCLGtDQUFrQztBQUNuRSxXQUFLLEtBQUssTUFBTSxpQkFBaUIsa0NBQWtDO0FBQ25FLFdBQUssS0FBSyxNQUFNLGNBQWMsc0NBQXNDO0FBQUEsSUFDdEU7QUFBQSxJQUVBLFNBQWU7QUFDYixXQUFLLFdBQVcsTUFBTTtBQUN0QixXQUFLLFlBQVksTUFBTTtBQUN2QixXQUFLLFdBQVcsQ0FBQztBQUNqQixXQUFLLFlBQVk7QUFDakIsV0FBSyxnQkFBZ0I7QUFFckIsV0FBSyxRQUFRLEtBQUssbUJBQW1CLFNBQVM7QUFFOUMsV0FBSyxXQUFXLEtBQUssSUFBSSxNQUFNLEdBQUcsR0FBRyxXQUFXLEVBQUUsVUFBVSxHQUFHLENBQUMsRUFBRSxTQUFTLENBQUM7QUFDNUUsV0FBSyxnQkFBZ0IsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFDbkQsV0FBSyxnQkFBZ0IsS0FBSyxJQUFJLFNBQVMsRUFBRSxTQUFTLENBQUM7QUFDbkQsV0FBSyxlQUFlLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxDQUFDO0FBQ2xELFdBQUssbUJBQW1CLEtBQUssSUFBSSxTQUFTLEVBQUUsU0FBUyxFQUFFO0FBRXZELFdBQUssYUFBYSxLQUFLLElBQ3BCLEtBQUssR0FBRyxHQUFHLDZIQUFtSDtBQUFBLFFBQzdILFlBQVk7QUFBQSxRQUNaLFVBQVU7QUFBQSxRQUNWLE9BQU87QUFBQSxRQUNQLGlCQUFpQjtBQUFBLFFBQ2pCLFNBQVMsRUFBRSxHQUFHLEdBQUcsR0FBRyxFQUFFO0FBQUEsTUFDeEIsQ0FBQyxFQUNBLFVBQVUsS0FBSyxDQUFDLEVBQ2hCLFNBQVMsQ0FBQztBQUdiLFlBQU0sVUFBVSxPQUFPLEtBQUssS0FBSyxJQUFJLEtBQUs7QUFDMUMsaUJBQVcsT0FBTyxTQUFTO0FBQ3pCLGNBQU0sSUFBSSxLQUFLLElBQUksTUFBTSxHQUFHO0FBQzVCLGNBQU0sV0FBVyxRQUFRO0FBQ3pCLGNBQU0sUUFBUSxLQUFLLElBQ2hCLEtBQUssR0FBRyxHQUFHLFdBQVcsV0FBVyxFQUFFLE1BQU07QUFBQSxVQUN4QyxZQUFZO0FBQUEsVUFDWixVQUFVLFdBQVcsU0FBUztBQUFBLFVBQzlCLFdBQVc7QUFBQSxVQUNYLE9BQU8sV0FBVyxZQUFZO0FBQUEsVUFDOUIsaUJBQWlCO0FBQUEsVUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxRQUN4QixDQUFDLEVBQ0EsVUFBVSxLQUFLLENBQUMsRUFDaEIsU0FBUyxDQUFDO0FBQ2IsYUFBSyxXQUFXLElBQUksS0FBSyxLQUFLO0FBQUEsTUFDaEM7QUFHQSxXQUFLLE1BQU0sR0FBRyxlQUFlLENBQUMsVUFBZ0Msa0JBQW1EO0FBQy9HLGFBQUssU0FBUyxrQkFBa0I7QUFDaEMsWUFBSSxjQUFjLFdBQVcsS0FBSyxLQUFLLElBQUksbUJBQW1CLE1BQU07QUFDbEUsZUFBSyxJQUFJLFdBQVcsSUFBSTtBQUFBLFFBQzFCO0FBQUEsTUFDRixDQUFDO0FBRUQsV0FBSyxrQkFBa0IsQ0FBQyxPQUFpQixLQUFLLGVBQWUsRUFBRTtBQUMvRCxXQUFLLElBQUksR0FBRyxTQUFTLEtBQUssZUFBZTtBQUV6QyxXQUFLLGdCQUFnQixDQUFDLGFBQWtDO0FBQ3RELGFBQUssVUFBVSxTQUFTLE9BQU8sU0FBUyxNQUFNO0FBQUEsTUFDaEQ7QUFDQSxXQUFLLE1BQU0sR0FBRyxVQUFVLEtBQUssYUFBYTtBQUUxQyxXQUFLLE9BQU8sS0FBSyxZQUFZLE1BQU07QUFDakMsYUFBSyxJQUFJLElBQUksU0FBUyxLQUFLLGVBQWU7QUFDMUMsYUFBSyxNQUFNLElBQUksVUFBVSxLQUFLLGFBQWE7QUFBQSxNQUM3QyxDQUFDO0FBRUQsV0FBSyxVQUFVLEtBQUssTUFBTSxPQUFPLEtBQUssTUFBTSxNQUFNO0FBQUEsSUFDcEQ7QUFBQSxJQUVRLFVBQVUsT0FBZSxPQUFxQjtBQUNwRCxZQUFNLFNBQVMsUUFBUSxNQUFNLEtBQUs7QUFDbEMsWUFBTSxXQUFXLFFBQVEsTUFBTSxNQUFNO0FBQ3JDLFlBQU0sVUFBVSxRQUFRLE1BQU0sS0FBSztBQUNuQyxZQUFNLFlBQVksUUFBUSxNQUFNLEtBQUs7QUFDckMsWUFBTSxTQUFTLEtBQUssSUFBSSxLQUFLLFFBQVEsV0FBVyxPQUFPO0FBQ3ZELFlBQU0sU0FBUyxLQUFLLElBQUksS0FBSyxRQUFRLFNBQVMsU0FBUztBQUV2RCxZQUFNLFlBQVksT0FBTztBQUN6QixVQUFJLFFBQVE7QUFDWixVQUFJLFFBQVEsUUFBUTtBQUNwQixVQUFJLFFBQVEsUUFBUTtBQUNsQixnQkFBUTtBQUNSLGdCQUFRLFFBQVE7QUFBQSxNQUNsQjtBQUVBLFlBQU0sVUFBVSxXQUFXLFNBQVMsU0FBUztBQUM3QyxZQUFNLFVBQVUsVUFBVSxTQUFTLFNBQVM7QUFFNUMsV0FBSyxVQUFVLEVBQUUsR0FBRyxTQUFTLEdBQUcsU0FBUyxHQUFHLE9BQU8sR0FBRyxNQUFNO0FBQzVELFdBQUssU0FBUyxZQUFZLFNBQVMsT0FBTyxFQUFFLGVBQWUsT0FBTyxLQUFLO0FBR3ZFLFdBQUssY0FBYyxNQUFNO0FBQ3pCLFdBQUssY0FBYyxVQUFVLEtBQUssU0FBVSxHQUFHO0FBQy9DLFdBQUssY0FBYyxXQUFXLFVBQVUsR0FBRyxVQUFVLEdBQUcsUUFBUSxHQUFHLFFBQVEsQ0FBQztBQUM1RSxXQUFLLGNBQWMsVUFBVSxHQUFHLFNBQVUsR0FBRztBQUM3QyxXQUFLLGNBQWMsV0FBVyxVQUFVLEdBQUcsVUFBVSxHQUFHLFFBQVEsSUFBSSxRQUFRLEVBQUU7QUFFOUUsV0FBSyxXQUFXLFlBQVksVUFBVSxRQUFRLEtBQUssVUFBVSxRQUFRLENBQUM7QUFDdEUsV0FBSyxXQUFXLFdBQVcsUUFBUSxPQUFPLFFBQVEsR0FBRztBQUdyRCxpQkFBVyxDQUFDLEtBQUssR0FBRyxLQUFLLEtBQUssV0FBVyxRQUFRLEdBQUc7QUFDbEQsY0FBTSxJQUFJLEtBQUssSUFBSSxNQUFNLEdBQUc7QUFDNUIsY0FBTSxNQUFNLEtBQUssWUFBWSxFQUFFLElBQUksRUFBRSxFQUFFO0FBQ3ZDLGNBQU0sVUFBVSxRQUFRLGVBQWUsTUFBTTtBQUM3QyxZQUFJLFlBQVksSUFBSSxHQUFHLElBQUksSUFBSSxPQUFPO0FBQUEsTUFDeEM7QUFBQSxJQUNGO0FBQUEsSUFFUSxZQUFZLElBQVksSUFBc0M7QUFDcEUsYUFBTztBQUFBLFFBQ0wsR0FBRyxLQUFLLFFBQVEsSUFBSSxLQUFLLEtBQUssUUFBUTtBQUFBLFFBQ3RDLEdBQUcsS0FBSyxRQUFRLElBQUksS0FBSyxLQUFLLFFBQVE7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFBQSxJQUVRLGVBQWUsSUFBb0I7QUFDekMsVUFBSSxHQUFHLFNBQVMsbUJBQW1CLEdBQUcsU0FBUyxtQkFBbUI7QUFDaEUsYUFBSyxnQkFBZ0I7QUFDckIsYUFBSyxTQUFTLGtCQUFrQjtBQUNoQyxZQUFJLEdBQUcsT0FBTyxVQUFhLEdBQUcsT0FBTyxRQUFXO0FBQzlDLGVBQUssYUFBYSxHQUFHLElBQUksR0FBRyxJQUFJLGFBQWEsU0FBUztBQUFBLFFBQ3hEO0FBQUEsTUFDRixXQUFXLEdBQUcsU0FBUyx3QkFBd0I7QUFDN0MsYUFBSyxTQUFTLGNBQWM7QUFDNUIsWUFBSSxHQUFHLE9BQU8sVUFBYSxHQUFHLE9BQU8sUUFBVztBQUM5QyxlQUFLLGFBQWEsR0FBRyxJQUFJLEdBQUcsSUFBSSxnQkFBZ0IsR0FBRyxTQUFTLEVBQUUsS0FBSyxTQUFTO0FBQUEsUUFDOUU7QUFBQSxNQUNGLFdBQVcsR0FBRyxTQUFTLGdCQUFnQjtBQUNyQyxhQUFLLFNBQVMsU0FBUztBQUN2QixZQUFJLEdBQUcsT0FBTyxVQUFhLEdBQUcsT0FBTyxVQUFhLEdBQUcsT0FBTztBQUMxRCxlQUFLLGFBQWEsR0FBRyxJQUFJLEdBQUcsSUFBSSxJQUFJLEdBQUcsS0FBSyxXQUFXLFNBQVM7QUFBQSxRQUNsRTtBQUFBLE1BQ0YsV0FBVyxHQUFHLFNBQVMsb0JBQW9CO0FBQ3pDLGFBQUssU0FBUyxTQUFTO0FBQUEsTUFDekIsV0FBVyxHQUFHLFNBQVMsbUJBQW1CO0FBQ3hDLGFBQUssU0FBUyxTQUFTO0FBQ3ZCLFlBQUksR0FBRyxPQUFPLFVBQWEsR0FBRyxPQUFPLFFBQVc7QUFDOUMsZUFBSyxhQUFhLEdBQUcsSUFBSSxHQUFHLElBQUksaUJBQWlCLFNBQVM7QUFBQSxRQUM1RDtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxhQUFhLElBQVksSUFBWSxPQUFlLE9BQXFCO0FBRS9FLGFBQU8sS0FBSyxTQUFTLFVBQVUsR0FBRztBQUNoQyxjQUFNLFNBQVMsS0FBSyxTQUFTLE1BQU07QUFDbkMsZ0JBQVEsS0FBSyxRQUFRO0FBQUEsTUFDdkI7QUFDQSxZQUFNLE1BQU0sS0FBSyxZQUFZLElBQUksRUFBRTtBQUNuQyxZQUFNLFdBQVcsS0FBSyxTQUFTLFNBQVM7QUFDeEMsWUFBTSxNQUFNLEtBQUssSUFDZCxLQUFLLElBQUksR0FBRyxJQUFJLElBQUksS0FBSyxVQUFVLE9BQU87QUFBQSxRQUN6QyxZQUFZO0FBQUEsUUFDWixVQUFVO0FBQUEsUUFDVixXQUFXO0FBQUEsUUFDWDtBQUFBLFFBQ0EsaUJBQWlCO0FBQUEsUUFDakIsU0FBUyxFQUFFLEdBQUcsR0FBRyxHQUFHLEVBQUU7QUFBQSxNQUN4QixDQUFDLEVBQ0EsVUFBVSxHQUFHLEVBQ2IsU0FBUyxFQUFFO0FBQ2QsV0FBSyxTQUFTLEtBQUssRUFBRSxNQUFNLEtBQUssS0FBSyxHQUFHLFVBQVUsS0FBSyxRQUFRLElBQUksSUFBSSxLQUFLLFNBQVMsQ0FBQztBQUFBLElBQ3hGO0FBQUEsSUFFQSxPQUFPLE9BQWUsT0FBcUI7QUFDekMsWUFBTSxRQUFRLEtBQUssSUFBSSxLQUFLLFFBQVEsR0FBSTtBQUN4QyxXQUFLLGFBQWE7QUFHbEIsVUFBSSxLQUFLLElBQUksV0FBVyxXQUFXO0FBQ2pDLGFBQUssSUFBSSxLQUFLLEtBQUs7QUFBQSxNQUNyQjtBQUVBLFdBQUssbUJBQW1CO0FBQ3hCLFdBQUssZ0JBQWdCO0FBQ3JCLFdBQUssZUFBZSxLQUFLO0FBQ3pCLFdBQUsscUJBQXFCLEtBQUs7QUFBQSxJQUNqQztBQUFBLElBRVEscUJBQTJCO0FBQ2pDLFlBQU0sSUFBSSxLQUFLO0FBQ2YsWUFBTSxJQUFJLEtBQUs7QUFDZixRQUFFLE1BQU07QUFDUixRQUFFLE1BQU07QUFFUixZQUFNLFVBQVUsT0FBTyxLQUFLLEtBQUssSUFBSSxLQUFLO0FBQzFDLGlCQUFXLE9BQU8sU0FBUztBQUN6QixZQUFJLFFBQVEsU0FBVTtBQUN0QixjQUFNLE9BQU8sS0FBSyxJQUFJLE1BQU0sR0FBRztBQUMvQixjQUFNLFVBQVUsS0FBSyxjQUFjO0FBQ25DLGNBQU0sWUFBWSxVQUFVLFdBQVc7QUFDdkMsY0FBTSxhQUFhLE9BQU8sT0FBTyxLQUFLLElBQUksS0FBSyxZQUFZLE1BQU0sS0FBSyxnQkFBZ0I7QUFFdEYsVUFBRSxVQUFVLEtBQUssV0FBVyxhQUFhLEtBQUssa0JBQWtCLElBQUk7QUFDcEUsVUFBRSxVQUFVO0FBQ1osYUFBSyxVQUFVLFFBQVEsQ0FBQyxJQUFJLFFBQVE7QUFDbEMsZ0JBQU0sS0FBSyxLQUFLLFlBQVksR0FBRyxJQUFJLEdBQUcsRUFBRTtBQUN4QyxjQUFJLFFBQVEsRUFBRyxHQUFFLE9BQU8sR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLGNBQzdCLEdBQUUsT0FBTyxHQUFHLEdBQUcsR0FBRyxDQUFDO0FBQUEsUUFDMUIsQ0FBQztBQUNELFVBQUUsV0FBVztBQUdiLGNBQU0sU0FBUyxLQUFLLFlBQVksT0FBTyxLQUFLLG1CQUFtQixRQUFRO0FBQ3ZFLGNBQU0sU0FBUyxLQUFLO0FBQUEsVUFDbEIsS0FBSyxVQUFVLFNBQVM7QUFBQSxVQUN4QixLQUFLLE1BQU0sU0FBUyxLQUFLLFVBQVUsU0FBUyxFQUFFO0FBQUEsUUFDaEQ7QUFDQSxjQUFNLFNBQVMsU0FBUyxLQUFLLFVBQVUsU0FBUyxLQUFLO0FBQ3JELGNBQU0sSUFBSSxLQUFLLFlBQVksS0FBSyxVQUFVLE1BQU0sRUFBRSxJQUFJLEtBQUssVUFBVSxNQUFNLEVBQUUsRUFBRTtBQUMvRSxjQUFNLElBQUksS0FBSyxZQUFZLEtBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxJQUFJLEtBQUssVUFBVSxTQUFTLENBQUMsRUFBRSxFQUFFO0FBQ3ZGLFVBQUUsVUFBVSxXQUFXLElBQUk7QUFDM0IsVUFBRSxXQUFXLEVBQUUsS0FBSyxFQUFFLElBQUksRUFBRSxLQUFLLFFBQVEsRUFBRSxLQUFLLEVBQUUsSUFBSSxFQUFFLEtBQUssUUFBUSxHQUFHO0FBQUEsTUFDMUU7QUFHQSxRQUFFLFVBQVUsS0FBSyxTQUFVLElBQUk7QUFDL0IsZUFBUyxJQUFJLEdBQUcsSUFBSSxtQkFBbUIsU0FBUyxHQUFHLEtBQUs7QUFDdEQsY0FBTSxJQUFJLEtBQUssWUFBWSxtQkFBbUIsQ0FBQyxFQUFFLElBQUksbUJBQW1CLENBQUMsRUFBRSxFQUFFO0FBQzdFLGNBQU0sSUFBSSxLQUFLLFlBQVksbUJBQW1CLElBQUksQ0FBQyxFQUFFLElBQUksbUJBQW1CLElBQUksQ0FBQyxFQUFFLEVBQUU7QUFDckYsVUFBRSxZQUFZLEVBQUUsR0FBRyxFQUFFLEdBQUcsRUFBRSxHQUFHLEVBQUUsQ0FBQztBQUFBLE1BQ2xDO0FBR0EsaUJBQVcsT0FBTyxTQUFTO0FBQ3pCLGNBQU0sSUFBSSxLQUFLLElBQUksTUFBTSxHQUFHO0FBQzVCLGNBQU0sS0FBSyxLQUFLLFlBQVksRUFBRSxJQUFJLEVBQUUsRUFBRTtBQUV0QyxZQUFJLFFBQVEsVUFBVTtBQUNwQixnQkFBTSxZQUNKLEtBQUssSUFBSSxxQkFBcUIsaUJBQzFCLFVBQ0EsS0FBSyxJQUFJLHFCQUFxQixjQUM5QixXQUNBO0FBQ04sZ0JBQU0sYUFBYSxLQUFLLEtBQUssSUFBSSxLQUFLLFlBQVksQ0FBQyxJQUFJO0FBQ3ZELFlBQUUsVUFBVSxLQUFLLFdBQVcsSUFBSTtBQUNoQyxZQUFFLGFBQWEsR0FBRyxHQUFHLEdBQUcsR0FBRyxVQUFVO0FBQ3JDLFlBQUUsVUFBVSxTQUFVLElBQUk7QUFDMUIsWUFBRSxXQUFXLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRztBQUM1QixZQUFFLFVBQVUsS0FBSyxVQUFVLElBQUk7QUFDL0IsWUFBRSxhQUFhLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRztBQUFBLFFBQ2hDLE9BQU87QUFDTCxjQUFJLEVBQUUsa0JBQWtCLE1BQU07QUFDNUIsa0JBQU0sSUFBSSxJQUFJLEVBQUUsa0JBQWtCLEtBQUssS0FBSyxJQUFJLEtBQUssWUFBWSxNQUFNLEVBQUUsZ0JBQWdCLElBQUk7QUFDN0YsY0FBRSxVQUFVLFNBQVUsT0FBTyxFQUFFLGtCQUFrQixJQUFJO0FBQ3JELGNBQUUsV0FBVyxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFDMUIsY0FBRSxVQUFVLEtBQUssU0FBVSxJQUFJO0FBQy9CLGNBQUUsYUFBYSxHQUFHLEdBQUcsR0FBRyxHQUFHLENBQUM7QUFBQSxVQUM5QjtBQUNBLFlBQUUsVUFBVSxTQUFVLElBQUk7QUFDMUIsWUFBRSxXQUFXLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRztBQUM1QixZQUFFLFVBQVUsS0FBSyxVQUFVLEdBQUc7QUFDOUIsWUFBRSxhQUFhLEdBQUcsR0FBRyxHQUFHLEdBQUcsR0FBRztBQUFBLFFBQ2hDO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGtCQUF3QjtBQUM5QixZQUFNLFlBQVksb0JBQUksSUFBWTtBQUNsQyxZQUFNLFlBQVksS0FBSyxJQUFJLE1BQU0sS0FBSyxJQUFJLE1BQU0sS0FBSyxRQUFRLElBQUksSUFBSSxDQUFDO0FBRXRFLGlCQUFXLFFBQVEsS0FBSyxJQUFJLE9BQU87QUFDakMsa0JBQVUsSUFBSSxLQUFLLEVBQUU7QUFDckIsWUFBSSxTQUFTLEtBQUssWUFBWSxJQUFJLEtBQUssRUFBRTtBQUN6QyxZQUFJLENBQUMsUUFBUTtBQUNYLGdCQUFNLE1BQU0sS0FBSyxhQUFhLGtCQUFrQjtBQUNoRCxtQkFBUyxLQUFLLElBQUksTUFBTSxHQUFHLEdBQUcsR0FBRyxFQUFFLFNBQVMsRUFBRTtBQUM5QyxpQkFBTyxlQUFlLEVBQUUsZUFBZSxNQUFNLFNBQVMsSUFBSSxjQUFBQSxRQUFPLEtBQUssT0FBTyxLQUFLLEtBQUssR0FBRyxHQUFHLGlCQUFpQixjQUFBQSxRQUFPLEtBQUssT0FBTyxTQUFTLENBQUM7QUFDM0ksZ0JBQU0sYUFBYSxLQUFLO0FBQ3hCLGlCQUFPLEdBQUcsZUFBZSxNQUFNO0FBQzdCLGlCQUFLLFNBQVMsa0JBQWtCO0FBQ2hDLGtCQUFNLFVBQVUsS0FBSyxJQUFJLFlBQVksVUFBVTtBQUMvQyxnQkFBSSxDQUFDLFFBQVM7QUFDZCxnQkFBSSxRQUFRLFlBQVk7QUFDdEIsbUJBQUssSUFBSSxrQkFBa0IsVUFBVTtBQUFBLFlBQ3ZDLE9BQU87QUFDTCxtQkFBSyxTQUFTLFVBQVU7QUFDeEIsbUJBQUssSUFBSSxXQUFXLFVBQVU7QUFBQSxZQUNoQztBQUFBLFVBQ0YsQ0FBQztBQUNELGVBQUssWUFBWSxJQUFJLEtBQUssSUFBSSxNQUFNO0FBQUEsUUFDdEM7QUFFQSxjQUFNLEtBQUssS0FBSyxZQUFZLEtBQUssSUFBSSxLQUFLLEVBQUU7QUFDNUMsY0FBTSxNQUFNLEtBQUssSUFBSSxLQUFLLFlBQVksTUFBTSxLQUFLLEVBQUUsSUFBSTtBQUN2RCxlQUFPLFlBQVksR0FBRyxHQUFHLEdBQUcsSUFBSSxHQUFHO0FBQ25DLGVBQU8sU0FBUyxTQUFTO0FBQ3pCLGVBQU8sU0FBUyxLQUFLLElBQUksS0FBSyxPQUFPLElBQUksQ0FBQztBQUcxQyxZQUFJLEtBQUssSUFBSSxtQkFBbUIsS0FBSyxJQUFJO0FBQ3ZDLGVBQUssYUFBYSxVQUFVLEtBQUssU0FBVSxJQUFJO0FBQy9DLGVBQUssYUFBYSxhQUFhLEdBQUcsR0FBRyxHQUFHLElBQUksS0FBSyxFQUFFO0FBQUEsUUFDckQsV0FBVyxLQUFLLFlBQVk7QUFDMUIsZ0JBQU0sUUFBUSxLQUFLLEtBQUssSUFBSSxLQUFLLFlBQVksQ0FBQyxJQUFJO0FBQ2xELGVBQUssYUFBYSxVQUFVLEtBQUssU0FBVSxHQUFHO0FBQzlDLGVBQUssYUFBYSxhQUFhLEdBQUcsR0FBRyxHQUFHLElBQUksS0FBSyxLQUFLO0FBQUEsUUFDeEQsV0FBVyxLQUFLLFdBQVcsZUFBZTtBQUN4QyxlQUFLLGFBQWEsVUFBVSxLQUFLLFVBQVUsSUFBSTtBQUMvQyxlQUFLLGFBQWEsYUFBYSxHQUFHLEdBQUcsR0FBRyxJQUFJLEtBQUssRUFBRTtBQUFBLFFBQ3JEO0FBQUEsTUFDRjtBQUdBLGlCQUFXLENBQUMsSUFBSSxNQUFNLEtBQUssS0FBSyxZQUFZLFFBQVEsR0FBRztBQUNyRCxZQUFJLENBQUMsVUFBVSxJQUFJLEVBQUUsR0FBRztBQUN0QixpQkFBTyxRQUFRO0FBQ2YsZUFBSyxZQUFZLE9BQU8sRUFBRTtBQUFBLFFBQzVCO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLGVBQWUsT0FBcUI7QUFDMUMsZUFBUyxJQUFJLEtBQUssU0FBUyxTQUFTLEdBQUcsS0FBSyxHQUFHLEtBQUs7QUFDbEQsY0FBTSxJQUFJLEtBQUssU0FBUyxDQUFDO0FBQ3pCLFVBQUUsT0FBTztBQUNULGNBQU0sSUFBSSxFQUFFLE1BQU0sRUFBRTtBQUNwQixZQUFJLEtBQUssR0FBRztBQUNWLFlBQUUsS0FBSyxRQUFRO0FBQ2YsZUFBSyxTQUFTLE9BQU8sR0FBRyxDQUFDO0FBQUEsUUFDM0IsT0FBTztBQUNMLFlBQUUsS0FBSyxLQUFLLEVBQUUsU0FBUyxJQUFJLEVBQUU7QUFDN0IsWUFBRSxLQUFLLFNBQVMsSUFBSSxJQUFJLENBQUM7QUFBQSxRQUMzQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsSUFFUSxxQkFBcUIsT0FBcUI7QUFDaEQsV0FBSyxpQkFBaUIsTUFBTTtBQUM1QixVQUFJLEtBQUssaUJBQWlCLEtBQU07QUFDaEMsV0FBSyxnQkFBZ0IsS0FBSyxJQUFJLEdBQUcsS0FBSyxnQkFBZ0IsUUFBUSxJQUFJO0FBQ2xFLFlBQU0sSUFBSSxLQUFLLE1BQU07QUFDckIsWUFBTSxJQUFJLEtBQUssTUFBTTtBQUNyQixXQUFLLGlCQUFpQixVQUFVLElBQUksU0FBVSxLQUFLLGdCQUFnQixJQUFJO0FBQ3ZFLFdBQUssaUJBQWlCLFdBQVcsR0FBRyxHQUFHLEdBQUcsQ0FBQztBQUFBLElBQzdDO0FBQUEsRUFDRjs7O0FDdllPLE1BQU0sZ0JBQU4sTUFBb0I7QUFBQSxJQUNqQjtBQUFBLElBQ0E7QUFBQSxJQUVBLFNBQVMsU0FBUyxlQUFlLFNBQVM7QUFBQSxJQUMxQyxVQUFVLFNBQVMsZUFBZSxVQUFVO0FBQUEsSUFDNUMsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGtCQUFrQixTQUFTLGVBQWUsa0JBQWtCO0FBQUEsSUFDNUQsV0FBVyxTQUFTLGVBQWUsV0FBVztBQUFBLElBQzlDLGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUVsRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBQ2hELFdBQVcsU0FBUyxlQUFlLFdBQVc7QUFBQSxJQUU5QyxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGVBQWUsU0FBUyxlQUFlLG9CQUFvQjtBQUFBLElBQzNELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsZUFBZSxTQUFTLGVBQWUsZUFBZTtBQUFBLElBQ3RELGdCQUFnQixTQUFTLGVBQWUsZ0JBQWdCO0FBQUEsSUFDeEQsa0JBQWtCLFNBQVMsZUFBZSxrQkFBa0I7QUFBQSxJQUU1RCxjQUFjLFNBQVMsZUFBZSxjQUFjO0FBQUEsSUFDcEQsa0JBQWtCLFNBQVMsZUFBZSxtQkFBbUI7QUFBQSxJQUM3RCxvQkFBb0IsU0FBUyxlQUFlLHFCQUFxQjtBQUFBLElBQ2pFLFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUU1QyxTQUFTLFNBQVMsZUFBZSxTQUFTO0FBQUEsSUFDMUMsY0FBYyxTQUFTLGVBQWUsY0FBYztBQUFBLElBQ3BELFVBQVUsU0FBUyxlQUFlLFVBQVU7QUFBQSxJQUM1QyxlQUFlLFNBQVMsZUFBZSxnQkFBZ0I7QUFBQSxJQUN2RCxZQUFZLFNBQVMsZUFBZSxZQUFZO0FBQUEsSUFDaEQsWUFBWSxTQUFTLGVBQWUsWUFBWTtBQUFBLElBRWhELGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUNsRCxnQkFBZ0IsU0FBUyxlQUFlLGdCQUFnQjtBQUFBLElBRXhELGNBQWMsU0FBUyxlQUFlLGNBQWM7QUFBQSxJQUNwRCxXQUFXLFNBQVMsZUFBZSxXQUFXO0FBQUEsSUFDOUMsVUFBVSxTQUFTLGVBQWUsVUFBVTtBQUFBLElBQzVDLGFBQWEsU0FBUyxlQUFlLGFBQWE7QUFBQSxJQUVsRCxjQUE2QjtBQUFBLElBQzdCLFlBQXVDO0FBQUEsSUFDdkMseUJBQXdDO0FBQUEsSUFDeEMsbUJBQW1CO0FBQUEsSUFFM0IsWUFBWSxLQUFvQixVQUF3QjtBQUN0RCxXQUFLLE1BQU07QUFDWCxXQUFLLFdBQVc7QUFDaEIsV0FBSyxXQUFXO0FBQ2hCLFdBQUssSUFBSSxHQUFHLGdCQUFnQixNQUFNLEtBQUssT0FBTyxDQUFDO0FBQy9DLFdBQUssSUFBSSxHQUFHLFNBQVMsQ0FBQyxPQUFpQixLQUFLLGVBQWUsRUFBRSxDQUFDO0FBQUEsSUFDaEU7QUFBQSxJQUVPLFdBQWlCO0FBQ3RCLFdBQUssU0FBUyxXQUFXO0FBQ3pCLFdBQUssU0FBUyxjQUFjO0FBQzVCLFdBQUssT0FBTztBQUFBLElBQ2Q7QUFBQSxJQUVRLGFBQW1CO0FBQ3pCLFlBQU0sZUFBZSxNQUFNO0FBQ3pCLGFBQUssU0FBUyxrQkFBa0I7QUFDaEMsYUFBSyxTQUFTLFNBQVM7QUFDdkIsYUFBSyxJQUFJLFVBQVU7QUFBQSxNQUNyQjtBQUNBLFdBQUssU0FBUyxpQkFBaUIsU0FBUyxZQUFZO0FBQ3BELGFBQU8saUJBQWlCLFdBQVcsQ0FBQyxNQUFNO0FBQ3hDLFlBQUksS0FBSyxJQUFJLFdBQVcsWUFBWSxFQUFFLFFBQVEsV0FBVyxFQUFFLFFBQVEsTUFBTTtBQUN2RSxZQUFFLGVBQWU7QUFDakIsdUJBQWE7QUFBQSxRQUNmO0FBQUEsTUFDRixDQUFDO0FBRUQsV0FBSyxXQUFXLGlCQUFpQixTQUFTLE1BQU07QUFDOUMsYUFBSyxTQUFTLGtCQUFrQjtBQUNoQyxhQUFLLFNBQVMsU0FBUztBQUN2QixhQUFLLElBQUksTUFBTSxJQUFJO0FBQUEsTUFDckIsQ0FBQztBQUdELE1BQUMsQ0FBQyxHQUFHLEdBQUcsQ0FBQyxFQUFZLFFBQVEsQ0FBQyxRQUFRO0FBQ3BDLGNBQU0sTUFBTSxTQUFTLGVBQWUsYUFBYSxHQUFHLEVBQUU7QUFDdEQsYUFBSyxpQkFBaUIsU0FBUyxNQUFNO0FBQ25DLGVBQUssU0FBUyxrQkFBa0I7QUFDaEMsZUFBSyxTQUFTLFVBQVU7QUFDeEIsZUFBSyxJQUFJLFNBQVMsR0FBRztBQUFBLFFBQ3ZCLENBQUM7QUFBQSxNQUNILENBQUM7QUFHRCxXQUFLLFFBQVEsaUJBQWlCLFNBQVMsTUFBTTtBQUMzQyxhQUFLLFNBQVMsa0JBQWtCO0FBQ2hDLGNBQU0sUUFBUSxLQUFLLFNBQVMsV0FBVztBQUN2QyxhQUFLLFFBQVEsY0FBYyxRQUFRLGVBQWU7QUFBQSxNQUNwRCxDQUFDO0FBR0QsV0FBSyxnQkFBZ0IsaUJBQWlCLFNBQVMsTUFBTTtBQUNuRCxhQUFLLFNBQVMsVUFBVTtBQUN4QixjQUFNLFlBQVksS0FBSyxZQUFZLFVBQVUsT0FBTyxrQkFBa0I7QUFDdEUsYUFBSyxnQkFBZ0IsVUFBVSxPQUFPLFVBQVUsQ0FBQyxTQUFTO0FBQUEsTUFDNUQsQ0FBQztBQUdELGVBQVMsaUJBQW9DLFVBQVUsRUFBRSxRQUFRLENBQUMsUUFBUTtBQUN4RSxZQUFJLGlCQUFpQixTQUFTLE1BQU07QUFDbEMsZUFBSyxTQUFTLFVBQVU7QUFDeEIsZ0JBQU0sTUFBTSxJQUFJLFFBQVE7QUFDeEIsZUFBSyxZQUFZO0FBQ2pCLG1CQUFTLGlCQUFpQixVQUFVLEVBQUUsUUFBUSxDQUFDLE1BQU0sRUFBRSxVQUFVLE9BQU8sUUFBUSxDQUFDO0FBQ2pGLGNBQUksVUFBVSxJQUFJLFFBQVE7QUFDMUIsbUJBQVMsZUFBZSxVQUFVLEVBQUcsVUFBVSxPQUFPLFVBQVUsUUFBUSxNQUFNO0FBQzlFLG1CQUFTLGVBQWUsVUFBVSxFQUFHLFVBQVUsT0FBTyxVQUFVLFFBQVEsTUFBTTtBQUM5RSxtQkFBUyxlQUFlLFdBQVcsRUFBRyxVQUFVLE9BQU8sVUFBVSxRQUFRLE9BQU87QUFDaEYsY0FBSSxRQUFRLFNBQVM7QUFDbkIsaUJBQUssd0JBQXdCLElBQUk7QUFBQSxVQUNuQztBQUFBLFFBQ0YsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUdELGVBQVMsaUJBQW9DLGVBQWUsRUFBRSxRQUFRLENBQUMsUUFBUTtBQUM3RSxZQUFJLGlCQUFpQixTQUFTLE1BQU07QUFDbEMsZUFBSyxTQUFTLGtCQUFrQjtBQUNoQyxlQUFLLFNBQVMsU0FBUztBQUN2QixlQUFLLElBQUksb0JBQW9CLElBQUksUUFBUSxNQUEwQjtBQUFBLFFBQ3JFLENBQUM7QUFBQSxNQUNILENBQUM7QUFHRCxlQUFTLGlCQUFvQyxjQUFjLEVBQUUsUUFBUSxDQUFDLFFBQVE7QUFDNUUsWUFBSSxpQkFBaUIsU0FBUyxNQUFNO0FBQ2xDLGVBQUssU0FBUyxrQkFBa0I7QUFDaEMsZUFBSyxTQUFTLFVBQVU7QUFDeEIsZUFBSyxJQUFJLGVBQWUsSUFBSSxRQUFRLEtBQW9CO0FBQUEsUUFDMUQsQ0FBQztBQUFBLE1BQ0gsQ0FBQztBQUdELFdBQUssa0JBQWtCLGlCQUFpQixTQUFTLE1BQU07QUFDckQsYUFBSyxTQUFTLGtCQUFrQjtBQUNoQyxhQUFLLElBQUksa0JBQWtCO0FBQUEsTUFDN0IsQ0FBQztBQUFBLElBQ0g7QUFBQSxJQUVRLGVBQWUsSUFBb0I7QUFDekMsVUFDRSxHQUFHLFlBQ0YsR0FBRyxTQUFTLG1CQUNYLEdBQUcsU0FBUyxxQkFDWixHQUFHLFNBQVMsMEJBQ1osR0FBRyxTQUFTLHFCQUNaLEdBQUcsU0FBUyxvQkFDWixHQUFHLFNBQVMsY0FDZDtBQUNBLGNBQU0sV0FBVyxHQUFHLFNBQVMsbUJBQW1CLEdBQUcsU0FBUyxxQkFBcUIsR0FBRyxhQUFhO0FBQ2pHLGFBQUssV0FBVyxHQUFHLFNBQVMsUUFBUTtBQUFBLE1BQ3RDO0FBQUEsSUFDRjtBQUFBLElBRVEsV0FBVyxNQUFjLFVBQXlCO0FBQ3hELFdBQUssWUFBWSxjQUFjO0FBQy9CLFdBQUssWUFBWSxVQUFVLE9BQU8sVUFBVSxRQUFRO0FBQ3BELFdBQUssWUFBWSxVQUFVLElBQUksU0FBUztBQUN4QyxVQUFJLEtBQUssZ0JBQWdCLE1BQU07QUFDN0IsZUFBTyxhQUFhLEtBQUssV0FBVztBQUFBLE1BQ3RDO0FBQ0EsV0FBSyxjQUFjLE9BQU8sV0FBVyxNQUFNO0FBQ3pDLGFBQUssWUFBWSxVQUFVLE9BQU8sU0FBUztBQUFBLE1BQzdDLEdBQUcsSUFBSTtBQUFBLElBQ1Q7QUFBQSxJQUVPLFNBQWU7QUFDcEIsWUFBTSxLQUFLLEtBQUssSUFBSSxlQUFlO0FBR25DLFdBQUssYUFBYSxVQUFVLE9BQU8sVUFBVSxHQUFHLFdBQVcsT0FBTztBQUNsRSxXQUFLLGdCQUFnQixVQUFVLE9BQU8sVUFBVSxHQUFHLFdBQVcsVUFBVTtBQUN4RSxXQUFLLE9BQU8sVUFBVSxPQUFPLFVBQVUsR0FBRyxXQUFXLE9BQU87QUFDNUQsV0FBSyxRQUFRLFVBQVUsT0FBTyxVQUFVLEdBQUcsV0FBVyxTQUFTO0FBRS9ELFVBQUksR0FBRyxXQUFXLFlBQVk7QUFDNUIsYUFBSyxlQUFlO0FBQUEsTUFDdEI7QUFHQSxXQUFLLFNBQVMsY0FBYyxHQUFHO0FBQy9CLFdBQUssUUFBUSxjQUFjLEdBQUcsV0FBVyxlQUFlO0FBQ3hELFdBQUssUUFBUSxZQUFZLFlBQVksR0FBRyxhQUFhLE1BQVEsV0FBVyxHQUFHLGFBQWEsT0FBUSxTQUFTLEVBQUU7QUFFM0csV0FBSyxRQUFRLGNBQWMsR0FBRyxHQUFHLGNBQWMsUUFBUSxDQUFDLENBQUM7QUFDekQsV0FBSyxRQUFRLFlBQVksWUFBWSxHQUFHLGlCQUFpQixJQUFJLFdBQVcsR0FBRyxpQkFBaUIsSUFBSSxTQUFTLE1BQU07QUFFL0csV0FBSyxTQUFTLGNBQWMsR0FBRyxHQUFHLFFBQVE7QUFDMUMsV0FBSyxTQUFTLFlBQVksWUFBWSxHQUFHLFdBQVcsSUFBSSxXQUFXLEdBQUcsV0FBVyxNQUFNLFNBQVMsRUFBRTtBQUVsRyxXQUFLLFVBQVUsY0FBYyxHQUFHLEdBQUcsWUFBWSxRQUFRLENBQUMsQ0FBQztBQUN6RCxXQUFLLFVBQVUsWUFBWSxZQUFZLEdBQUcsY0FBYyxNQUFNLFdBQVcsR0FBRyxjQUFjLElBQUksU0FBUyxNQUFNO0FBRTdHLFdBQUssU0FBUyxjQUFjLEdBQUcsR0FBRyxTQUFTO0FBQzNDLFdBQUssU0FBUyxZQUFZLFlBQVksR0FBRyxhQUFhLE1BQU0sV0FBVyxHQUFHLGFBQWEsTUFBTSxTQUFTLEVBQUU7QUFHeEcsTUFBQyxDQUFDLEdBQUcsR0FBRyxDQUFDLEVBQVksUUFBUSxDQUFDLFFBQVE7QUFDcEMsaUJBQVMsZUFBZSxhQUFhLEdBQUcsRUFBRSxHQUFHLFVBQVUsT0FBTyxVQUFVLEdBQUcsVUFBVSxHQUFHO0FBQUEsTUFDMUYsQ0FBQztBQUNELFdBQUssUUFBUSxjQUFjLEtBQUssU0FBUyxRQUFRLElBQUksZUFBZTtBQUdwRSxlQUFTLGlCQUFvQyxlQUFlLEVBQUUsUUFBUSxDQUFDLFFBQVE7QUFDN0UsWUFBSSxVQUFVLE9BQU8sVUFBVSxJQUFJLFFBQVEsV0FBVyxHQUFHLGdCQUFnQjtBQUFBLE1BQzNFLENBQUM7QUFDRCxlQUFTLGlCQUFvQyxjQUFjLEVBQUUsUUFBUSxDQUFDLFFBQVE7QUFDNUUsWUFBSSxVQUFVLE9BQU8sVUFBVSxJQUFJLFFBQVEsVUFBVSxHQUFHLFdBQVc7QUFBQSxNQUNyRSxDQUFDO0FBR0QsWUFBTSxZQUFZLEtBQUssSUFBSSxNQUFNLE9BQU8sQ0FBQyxNQUFNLEVBQUUsV0FBVyxhQUFhLEVBQUU7QUFDM0UsV0FBSyxPQUFPLGNBQWMsT0FBTyxTQUFTO0FBQzFDLFdBQUssWUFBWSxjQUFjLEtBQUssSUFBSSx1QkFBdUI7QUFDL0QsV0FBSyxrQkFBa0IsV0FBVyxHQUFHLFdBQVc7QUFFaEQsV0FBSyxRQUFRLGNBQWMsR0FBRyxHQUFHLFlBQVk7QUFDN0MsV0FBSyxhQUFhLGNBQWMsR0FBRyxHQUFHLFNBQVM7QUFDL0MsV0FBSyxVQUFVLGNBQWMsR0FBRyxLQUFLLElBQUksa0JBQWtCLENBQUM7QUFDNUQsV0FBSyxVQUFVLGNBQWMsR0FBRyxLQUFLLElBQUksdUJBQXVCLEVBQUUsUUFBUSxDQUFDLENBQUM7QUFHNUUsV0FBSyxlQUFlO0FBR3BCLFVBQUksS0FBSyxjQUFjLFdBQVcsS0FBSyxJQUFJLFFBQVEsV0FBVyxLQUFLLGtCQUFrQjtBQUNuRixhQUFLLHdCQUF3QixLQUFLO0FBQUEsTUFDcEM7QUFBQSxJQUNGO0FBQUEsSUFFUSxpQkFBdUI7QUFDN0IsWUFBTSxPQUFPLEtBQUssSUFBSSxZQUFZLEtBQUssSUFBSSxjQUFjO0FBQ3pELFVBQUksQ0FBQyxNQUFNO0FBQ1QsYUFBSyxhQUFhLFVBQVUsSUFBSSxRQUFRO0FBQ3hDLGFBQUsseUJBQXlCO0FBQzlCO0FBQUEsTUFDRjtBQUVBLFdBQUssYUFBYSxVQUFVLE9BQU8sUUFBUTtBQUMzQyxZQUFNLGFBQWEsS0FBSyxJQUFJLE1BQU0sS0FBSyxNQUFNO0FBQzdDLFdBQUssYUFBYSxjQUFjLEtBQUs7QUFFckMsVUFBSSxLQUFLLFlBQVk7QUFDbkIsYUFBSyxjQUFjLGNBQWM7QUFDakMsYUFBSyxjQUFjLFlBQVk7QUFBQSxNQUNqQyxXQUFXLFdBQVcsbUJBQW1CLE1BQU07QUFDN0MsYUFBSyxjQUFjLGNBQWM7QUFDakMsYUFBSyxjQUFjLFlBQVk7QUFBQSxNQUNqQyxXQUFXLFdBQVcsbUJBQW1CLE1BQU07QUFDN0MsYUFBSyxjQUFjLGNBQWM7QUFDakMsYUFBSyxjQUFjLFlBQVk7QUFBQSxNQUNqQyxPQUFPO0FBQ0wsYUFBSyxjQUFjLGNBQWM7QUFDakMsYUFBSyxjQUFjLFlBQVk7QUFBQSxNQUNqQztBQUVBLFlBQU0sV0FBVyxLQUFLLE1BQU0sT0FBTyxDQUFDLEVBQUUsWUFBWSxJQUFJLEtBQUssTUFBTSxNQUFNLENBQUM7QUFDeEUsWUFBTSxXQUNKLEtBQUssV0FBVyxnQkFDWiwwQ0FBMEMsS0FBSyxLQUFLLEtBQUssaUJBQWlCLENBQUMsZUFDM0U7QUFDTixXQUFLLGFBQWEsWUFBWTtBQUFBLGlDQUNELFdBQVcsSUFBSSxLQUFLLFdBQVcsTUFBTTtBQUFBLGdDQUN0QyxRQUFRLG9DQUFvQyxLQUFLLFdBQVcscUNBQXFDLEtBQUssV0FBVyxRQUFRLENBQUMsQ0FBQyxNQUFNLFFBQVE7QUFBQTtBQUVySyxXQUFLLGNBQWMsY0FBYyxTQUFJLEtBQUssS0FBSztBQUcvQyxVQUFJLEtBQUssMkJBQTJCLEtBQUssSUFBSTtBQUMzQyxhQUFLLHlCQUF5QixLQUFLO0FBQ25DLGFBQUssZ0JBQWdCLFlBQVk7QUFDakMsWUFBSSxLQUFLLFlBQVk7QUFDbkIsZ0JBQU0sTUFBTSxTQUFTLGNBQWMsUUFBUTtBQUMzQyxjQUFJLFlBQVk7QUFDaEIsY0FBSSxNQUFNLGFBQWE7QUFDdkIsY0FBSSxjQUFjO0FBQ2xCLGNBQUksVUFBVSxNQUFNLEtBQUssSUFBSSxrQkFBa0IsS0FBSyxFQUFFO0FBQ3RELGVBQUssZ0JBQWdCLFlBQVksR0FBRztBQUFBLFFBQ3RDLE9BQU87QUFDTCxnQkFBTSxTQUFvRztBQUFBLFlBQ3hHLEVBQUUsT0FBTyxhQUFhLE9BQU8sUUFBUTtBQUFBLFlBQ3JDLEVBQUUsT0FBTyxZQUFZLE9BQU8sU0FBUztBQUFBLFlBQ3JDLEVBQUUsT0FBTyxrQkFBa0IsT0FBTyxVQUFVLEtBQUssVUFBVTtBQUFBLFlBQzNELEVBQUUsT0FBTyxhQUFhLE9BQU8sV0FBVztBQUFBLFVBQzFDO0FBQ0EscUJBQVcsS0FBSyxRQUFRO0FBQ3RCLGtCQUFNLE1BQU0sU0FBUyxjQUFjLFFBQVE7QUFDM0MsZ0JBQUksWUFBWSxXQUFXLEVBQUUsT0FBTyxFQUFFO0FBQ3RDLGdCQUFJLGNBQWMsRUFBRTtBQUNwQixnQkFBSSxVQUFVLE1BQU07QUFDbEIsbUJBQUssU0FBUyxVQUFVO0FBQ3hCLG1CQUFLLElBQUksZUFBZSxLQUFLLElBQUksRUFBRSxLQUFLO0FBQUEsWUFDMUM7QUFDQSxpQkFBSyxnQkFBZ0IsWUFBWSxHQUFHO0FBQUEsVUFDdEM7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUVRLHdCQUF3QixPQUFzQjtBQUNwRCxVQUFJLENBQUMsU0FBUyxLQUFLLElBQUksUUFBUSxXQUFXLEtBQUssaUJBQWtCO0FBQ2pFLFdBQUssbUJBQW1CLEtBQUssSUFBSSxRQUFRO0FBRXpDLFlBQU0sTUFBTSxLQUFLLElBQUk7QUFDckIsWUFBTSxJQUFJO0FBQ1YsWUFBTSxJQUFJO0FBQ1YsWUFBTSxPQUFPO0FBQ2IsWUFBTSxPQUFPO0FBQ2IsWUFBTSxPQUFPO0FBQ2IsWUFBTSxPQUFPO0FBQ2IsWUFBTSxRQUFRLElBQUksT0FBTztBQUN6QixZQUFNLFFBQVEsSUFBSSxPQUFPO0FBRXpCLFlBQU0sT0FBTyxLQUFLLElBQUksSUFBSSxJQUFJLFNBQVMsQ0FBQztBQUN4QyxZQUFNLE1BQU0sQ0FBQyxRQUFnQixPQUFRLE1BQU0sT0FBUTtBQUVuRCxZQUFNLFVBQVUsSUFDYixJQUFJLENBQUMsR0FBRyxNQUFNO0FBQ2IsY0FBTSxJQUFJLElBQUksQ0FBQztBQUNmLGNBQU0sSUFBSSxPQUFPLFNBQVMsSUFBSSxLQUFLLElBQUksR0FBRyxLQUFLLElBQUksR0FBRyxFQUFFLGFBQWEsR0FBTSxDQUFDO0FBQzVFLGVBQU8sR0FBRyxNQUFNLElBQUksTUFBTSxHQUFHLEdBQUcsRUFBRSxRQUFRLENBQUMsQ0FBQyxJQUFJLEVBQUUsUUFBUSxDQUFDLENBQUM7QUFBQSxNQUM5RCxDQUFDLEVBQ0EsS0FBSyxHQUFHO0FBRVgsWUFBTSxXQUFXLElBQ2QsSUFBSSxDQUFDLEdBQUcsTUFBTTtBQUNiLGNBQU0sSUFBSSxJQUFJLENBQUM7QUFDZixjQUFNLE9BQU8sS0FBSyxJQUFJLEdBQUcsS0FBSyxJQUFJLElBQUksRUFBRSxZQUFZLE1BQU0sR0FBRyxDQUFDO0FBQzlELGNBQU0sSUFBSSxPQUFPLFNBQVMsSUFBSTtBQUM5QixlQUFPLEdBQUcsTUFBTSxJQUFJLE1BQU0sR0FBRyxHQUFHLEVBQUUsUUFBUSxDQUFDLENBQUMsSUFBSSxFQUFFLFFBQVEsQ0FBQyxDQUFDO0FBQUEsTUFDOUQsQ0FBQyxFQUNBLEtBQUssR0FBRztBQUVYLFlBQU0sV0FBVyxJQUNkLElBQUksQ0FBQyxHQUFHLE1BQU07QUFDYixjQUFNLElBQUksSUFBSSxDQUFDO0FBQ2YsY0FBTSxPQUFPLEtBQUssSUFBSSxHQUFHLEtBQUssSUFBSSxJQUFJLEVBQUUsV0FBVyxPQUFPLElBQUksQ0FBQztBQUMvRCxjQUFNLElBQUksT0FBTyxTQUFTLElBQUk7QUFDOUIsZUFBTyxHQUFHLE1BQU0sSUFBSSxNQUFNLEdBQUcsR0FBRyxFQUFFLFFBQVEsQ0FBQyxDQUFDLElBQUksRUFBRSxRQUFRLENBQUMsQ0FBQztBQUFBLE1BQzlELENBQUMsRUFDQSxLQUFLLEdBQUc7QUFFWCxXQUFLLFdBQVcsWUFBWTtBQUFBLGtCQUNkLElBQUksU0FBUyxJQUFJLFNBQVMsSUFBSSxTQUFTLElBQUksSUFBSTtBQUFBLGtCQUMvQyxJQUFJLFNBQVMsSUFBSSxJQUFJLFNBQVMsSUFBSSxJQUFJLFNBQVMsSUFBSSxJQUFJO0FBQUEsa0JBQ3ZELElBQUksU0FBUyxPQUFPLFFBQVEsR0FBRyxTQUFTLElBQUksSUFBSSxTQUFTLE9BQU8sUUFBUSxHQUFHO0FBQUEsdUJBQ3RFLE9BQU8sQ0FBQztBQUFBLHVCQUNSLElBQUksSUFBSTtBQUFBLGlCQUNkLElBQUksUUFBUSxJQUFJLENBQUM7QUFBQSxpQkFDakIsSUFBSSxFQUFFLFFBQVEsSUFBSSxDQUFDO0FBQUEsaUJBQ25CLFFBQVE7QUFBQSxpQkFDUixPQUFPO0FBQUEsaUJBQ1AsUUFBUTtBQUFBO0FBR3JCLFdBQUssY0FBYyxZQUFZLEtBQUssSUFBSSxVQUNyQyxNQUFNLEdBQUcsQ0FBQyxFQUNWO0FBQUEsUUFDQyxDQUFDLE1BQ0MsY0FBYyxFQUFFLGFBQWEsV0FBVyxXQUFXLEVBQUUsYUFBYSxFQUFFLFNBQVMsY0FBYyxFQUFFLElBQUk7QUFBQSxNQUNyRyxFQUNDLEtBQUssRUFBRTtBQUFBLElBQ1o7QUFBQSxJQUVRLGlCQUF1QjtBQUM3QixZQUFNLEtBQUssS0FBSyxJQUFJLGVBQWU7QUFDbkMsV0FBSyxZQUFZLGNBQWMsR0FBRyxVQUFVLDZDQUFtQztBQUMvRSxXQUFLLFNBQVMsY0FBYyxHQUFHLFVBQVUsa0NBQWtDO0FBQzNFLFdBQUssUUFBUSxjQUFjLEdBQUc7QUFDOUIsV0FBSyxXQUFXLFlBQVk7QUFBQSxpRUFDaUMsR0FBRyxXQUFXLGVBQWUsQ0FBQztBQUFBLCtEQUNoQyxHQUFHLFNBQVM7QUFBQSw2REFDZCxHQUFHLFFBQVE7QUFBQSxrRUFDTixHQUFHLG9CQUFvQjtBQUFBO0FBQUEsSUFFdkY7QUFBQSxFQUNGOzs7QVJsWUEsaUJBQWUsWUFBMkI7QUFFeEMsUUFBSSxTQUFTLFNBQVMsU0FBUyxNQUFNLE9BQU87QUFDMUMsWUFBTSxTQUFTLE1BQU07QUFBQSxJQUN2QjtBQUVBLFVBQU0sTUFBTSxJQUFJLGNBQWM7QUFDOUIsVUFBTSxXQUFXLElBQUksYUFBYTtBQUNsQyxhQUFTLFFBQVEsRUFBRSxNQUFNLE1BQU07QUFBQSxJQUUvQixDQUFDO0FBRUQsVUFBTSxNQUFNLElBQUksY0FBYyxLQUFLLFFBQVE7QUFDM0MsVUFBTSxhQUFhLElBQUksV0FBVztBQUNsQyxlQUFXLE9BQU8sS0FBSyxRQUFRO0FBRS9CLFVBQU0sT0FBTyxJQUFJLGVBQUFDLFFBQU8sS0FBSztBQUFBLE1BQzNCLE1BQU0sZUFBQUEsUUFBTztBQUFBLE1BQ2IsUUFBUTtBQUFBLE1BQ1IsT0FBTyxPQUFPO0FBQUEsTUFDZCxRQUFRLE9BQU87QUFBQSxNQUNmLGlCQUFpQjtBQUFBLE1BQ2pCLE9BQU87QUFBQSxRQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsUUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0EsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxPQUFPLENBQUMsVUFBVTtBQUFBLE1BQ2xCLFdBQVc7QUFBQSxRQUNULFVBQVUsTUFBTTtBQUNkLGNBQUksU0FBUztBQUFBLFFBQ2Y7QUFBQSxNQUNGO0FBQUEsSUFDRixDQUFDO0FBR0QsU0FBSyxRQUFRLGlCQUFpQixvQkFBb0IsQ0FBQyxNQUFNO0FBQ3ZELFFBQUUsZUFBZTtBQUFBLElBQ25CLENBQUM7QUFHRCxXQUFPLE9BQU87QUFBQSxNQUNaLElBQUksUUFBUTtBQUNWLGVBQU8sSUFBSSxlQUFlO0FBQUEsTUFDNUI7QUFBQSxNQUNBLElBQUksU0FBaUI7QUFDbkIsWUFBSSxJQUFJLFdBQVcsU0FBUztBQUMxQixjQUFJLFVBQVU7QUFBQSxRQUNoQjtBQUNBLFlBQUksS0FBSyxPQUFPO0FBQ2hCLFlBQUksT0FBTztBQUFBLE1BQ2I7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFNBQVMsQ0FBQztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxTQUFTO0FBQ1AsWUFBSSxTQUFTLENBQUM7QUFBQSxNQUNoQjtBQUFBLE1BQ0EsY0FBYyxRQUEwQjtBQUN0QyxZQUFJLG9CQUFvQixNQUFNO0FBQUEsTUFDaEM7QUFBQSxNQUNBLFNBQVMsUUFBcUI7QUFDNUIsWUFBSSxlQUFlLE1BQU07QUFBQSxNQUMzQjtBQUFBLE1BQ0Esb0JBQW9CO0FBQ2xCLGVBQU8sSUFBSSxrQkFBa0I7QUFBQSxNQUMvQjtBQUFBLE1BQ0EsWUFBWTtBQUNWLFlBQUksVUFBVTtBQUFBLE1BQ2hCO0FBQUEsTUFDQSxjQUFjO0FBQ1osWUFBSSxNQUFNLElBQUk7QUFBQSxNQUNoQjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsWUFBVTsiLAogICJuYW1lcyI6IFsiRXZlbnRFbWl0dGVyIiwgImltcG9ydF9waGFzZXIiLCAiRXZlbnRFbWl0dGVyIiwgIlBoYXNlciIsICJQaGFzZXIiXQp9Cg==
