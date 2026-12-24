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

  // ../tmp/pf-build-phaser-shim-QbgMl0/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-QbgMl0/phaser-global-shim.cjs"(exports, module) {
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

  // src/data/atlasData.ts
  var MAP_WIDTH = 2048;
  var MAP_HEIGHT = 1024;
  var START_YEAR = 1517;
  var END_YEAR = 1555;
  var TARGET_TREATIES = 5;
  var TARGET_PRESSES = 4;
  var TOOLS = [
    {
      id: "select",
      name: "Inspect",
      shortName: "Inspect",
      cost: { ink: 0, ducats: 0, influence: 0 },
      hint: "Click or tap any city to inspect its confessional balance, literacy, and structures."
    },
    {
      id: "press",
      name: "Printing Press",
      shortName: "Press",
      cost: { ink: 12, ducats: 25, influence: 0 },
      hint: "Build a Printing Press (25 Ducats, 12 Ink) to radiate pamphlets along connected routes and generate Ink."
    },
    {
      id: "translation",
      name: "Translation",
      shortName: "Translate",
      cost: { ink: 18, ducats: 20, influence: 0 },
      hint: "Fund Vernacular Translation (20 Ducats, 18 Ink) to boost literacy and speed up regional pamphlet spread."
    },
    {
      id: "disputation",
      name: "Disputation",
      shortName: "Debate",
      cost: { ink: 10, ducats: 15, influence: 0 },
      hint: "Host a University Disputation (15 Ducats, 10 Ink) to sway scholars, raise literacy, and gain +22 Influence."
    },
    {
      id: "underground",
      name: "Underground",
      shortName: "Covert",
      cost: { ink: 14, ducats: 28, influence: 0 },
      hint: "Establish an Underground Press (28 Ducats, 14 Ink) to break Royal Embargoes and mobilize townspeople."
    },
    {
      id: "college",
      name: "College / Edict",
      shortName: "College",
      cost: { ink: 0, ducats: 22, influence: 14 },
      hint: "Build a Counter-Reformation College & Edict (22 Ducats, 14 Influence) to restore Catholic stability (+14% Stability)."
    },
    {
      id: "treaty",
      name: "Peace Treaty",
      shortName: "Treaty",
      cost: { ink: 0, ducats: 20, influence: 24 },
      hint: "Negotiate Peace of Augsburg (20 Ducats, 24 Influence) to lock regional borders and restore +18% Stability."
    }
  ];
  function createInitialCities() {
    return {
      wittenberg: {
        id: "wittenberg",
        name: "Wittenberg",
        region: "Electoral Saxony",
        x: 1090,
        y: 390,
        reformedPct: 68,
        literacy: 62,
        stability: 74,
        hasPress: true,
        hasUnderground: false,
        hasUniversity: true,
        hasCollege: false,
        translationLevel: 1,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      mainz: {
        id: "mainz",
        name: "Mainz",
        region: "Rhineland Electorate",
        x: 685,
        y: 575,
        reformedPct: 24,
        literacy: 66,
        stability: 80,
        hasPress: true,
        hasUnderground: false,
        hasUniversity: false,
        hasCollege: false,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      cologne: {
        id: "cologne",
        name: "Cologne",
        region: "Lower Rhine",
        x: 560,
        y: 455,
        reformedPct: 16,
        literacy: 50,
        stability: 84,
        hasPress: false,
        hasUnderground: false,
        hasUniversity: true,
        hasCollege: false,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      nuremberg: {
        id: "nuremberg",
        name: "Nuremberg",
        region: "Imperial Free City",
        x: 965,
        y: 600,
        reformedPct: 48,
        literacy: 56,
        stability: 76,
        hasPress: false,
        hasUnderground: false,
        hasUniversity: false,
        hasCollege: false,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      augsburg: {
        id: "augsburg",
        name: "Augsburg",
        region: "Swabian Diet Hub",
        x: 920,
        y: 755,
        reformedPct: 42,
        literacy: 54,
        stability: 72,
        hasPress: false,
        hasUnderground: false,
        hasUniversity: false,
        hasCollege: false,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      strasbourg: {
        id: "strasbourg",
        name: "Strasbourg",
        region: "Upper Rhine",
        x: 615,
        y: 700,
        reformedPct: 45,
        literacy: 58,
        stability: 76,
        hasPress: false,
        hasUnderground: false,
        hasUniversity: false,
        hasCollege: false,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      basel: {
        id: "basel",
        name: "Basel",
        region: "Swiss Confederacy",
        x: 645,
        y: 825,
        reformedPct: 52,
        literacy: 60,
        stability: 80,
        hasPress: false,
        hasUnderground: false,
        hasUniversity: true,
        hasCollege: false,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      geneva: {
        id: "geneva",
        name: "Geneva",
        region: "Alpine Crossroads",
        x: 450,
        y: 870,
        reformedPct: 55,
        literacy: 48,
        stability: 75,
        hasPress: false,
        hasUnderground: false,
        hasUniversity: false,
        hasCollege: false,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      prague: {
        id: "prague",
        name: "Prague",
        region: "Kingdom of Bohemia",
        x: 1275,
        y: 555,
        reformedPct: 38,
        literacy: 50,
        stability: 72,
        hasPress: false,
        hasUnderground: false,
        hasUniversity: true,
        hasCollege: false,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      },
      vienna: {
        id: "vienna",
        name: "Vienna",
        region: "Habsburg Archduchy",
        x: 1480,
        y: 750,
        reformedPct: 14,
        literacy: 48,
        stability: 86,
        hasPress: false,
        hasUnderground: false,
        hasUniversity: true,
        hasCollege: true,
        translationLevel: 0,
        treatySigned: false,
        treatyCreed: null,
        embargoed: false,
        embargoTimer: 0,
        disputationCooldown: 0
      }
    };
  }
  function createInitialRoutes() {
    return [
      { id: "r1", from: "cologne", to: "mainz", name: "Lower Rhine River", embargoed: false, embargoTimer: 0 },
      { id: "r2", from: "mainz", to: "strasbourg", name: "Upper Rhine Waterway", embargoed: false, embargoTimer: 0 },
      { id: "r3", from: "strasbourg", to: "basel", name: "Alsace Print Road", embargoed: false, embargoTimer: 0 },
      { id: "r4", from: "basel", to: "geneva", name: "Swiss Alpine Trail", embargoed: false, embargoTimer: 0 },
      { id: "r5", from: "mainz", to: "nuremberg", name: "Franconian Tradeway", embargoed: false, embargoTimer: 0 },
      { id: "r6", from: "wittenberg", to: "nuremberg", name: "Saxony-Franconia Road", embargoed: false, embargoTimer: 0 },
      { id: "r7", from: "wittenberg", to: "prague", name: "Elbe River Corridor", embargoed: false, embargoTimer: 0 },
      { id: "r8", from: "nuremberg", to: "augsburg", name: "Imperial Diet Highway", embargoed: false, embargoTimer: 0 },
      { id: "r9", from: "nuremberg", to: "prague", name: "Bohemian Forest Pass", embargoed: false, embargoTimer: 0 },
      { id: "r10", from: "strasbourg", to: "augsburg", name: "Swabian Post Route", embargoed: false, embargoTimer: 0 },
      { id: "r11", from: "basel", to: "augsburg", name: "Lake Constance Track", embargoed: false, embargoTimer: 0 },
      { id: "r12", from: "augsburg", to: "vienna", name: "Danube Imperial Route", embargoed: false, embargoTimer: 0 },
      { id: "r13", from: "prague", to: "vienna", name: "Moravian Courier Road", embargoed: false, embargoTimer: 0 },
      { id: "r14", from: "cologne", to: "wittenberg", name: "Northern Hanseatic Road", embargoed: false, embargoTimer: 0 }
    ];
  }
  function createHistoricalEvents() {
    return [
      {
        id: "wittenberg_spark",
        year: 1519,
        title: "The Wittenberg Pamphlet Surge",
        description: "Short vernacular broadsheets printed in Wittenberg are being reprinted in free cities within weeks, sparking debates in taverns and town halls.",
        choices: [
          {
            label: "Subsidize Vernacular Print Runs",
            effectText: "+24 Ink, +12% Literacy in Wittenberg & Nuremberg, slight stability dip (-4%)",
            apply: (ctx) => {
              ctx.ink += 24;
              ctx.cities.wittenberg.literacy = Math.min(100, ctx.cities.wittenberg.literacy + 12);
              ctx.cities.nuremberg.literacy = Math.min(100, ctx.cities.nuremberg.literacy + 12);
              ctx.cities.nuremberg.reformedPct = Math.min(95, ctx.cities.nuremberg.reformedPct + 10);
              ctx.cities.nuremberg.stability = Math.max(20, ctx.cities.nuremberg.stability - 4);
              ctx.addLog("Vernacular broadsheets surge across Saxony and Franconia.", "info");
            }
          },
          {
            label: "Petition Electoral Mediators",
            effectText: "+18 Influence, +8% Stability in Mainz & Augsburg",
            apply: (ctx) => {
              ctx.influence += 18;
              ctx.cities.mainz.stability = Math.min(100, ctx.cities.mainz.stability + 8);
              ctx.cities.augsburg.stability = Math.min(100, ctx.cities.augsburg.stability + 8);
              ctx.addLog("Electoral envoys urge measured scholarly debate.", "treaty");
            }
          }
        ]
      },
      {
        id: "diet_of_worms",
        year: 1521,
        title: "Imperial Edict at the Diet of Worms",
        description: "An Imperial assembly declares reformist broadsheets banned across royal roads, authorizing magistrates to seize presses along the Rhine.",
        choices: [
          {
            label: "Comply with Imperial Censorship",
            effectText: "+30 Ducats, +10% Stability, but a Royal Embargo strikes Mainz",
            apply: (ctx) => {
              ctx.ducats += 30;
              Object.values(ctx.cities).forEach((c) => {
                c.stability = Math.min(100, c.stability + 6);
              });
              ctx.imposeEmbargo("mainz");
              ctx.addLog("Diet of Worms edict enforced; imperial embargo hits the Rhine.", "alert");
            }
          },
          {
            label: "Shield Independent Print Guilds",
            effectText: "+22 Ink, +15 Influence, but -8% Stability in Imperial cities",
            apply: (ctx) => {
              ctx.ink += 22;
              ctx.influence += 15;
              ctx.cities.mainz.stability = Math.max(15, ctx.cities.mainz.stability - 8);
              ctx.cities.augsburg.stability = Math.max(15, ctx.cities.augsburg.stability - 8);
              ctx.addLog("Princes shelter independent print shops despite imperial decrees.", "info");
            }
          }
        ]
      },
      {
        id: "peasants_war",
        year: 1525,
        title: "Peasants\u2019 War Unrest",
        description: "Rural uprisings sweep Swabia and the Upper Rhine as pamphlets on civic rights fuel demands for tax relief and local reform.",
        choices: [
          {
            label: "Issue Civic Peace Broadsheets",
            effectText: "-15 Ink, +12% Stability across Swabia & Rhine cities",
            apply: (ctx) => {
              ctx.ink = Math.max(0, ctx.ink - 15);
              ["augsburg", "strasbourg", "basel", "nuremberg"].forEach((id) => {
                ctx.cities[id].stability = Math.min(100, ctx.cities[id].stability + 12);
              });
              ctx.addLog("Civic peace pamphlets calm unrest across Swabia and the Rhine.", "treaty");
            }
          },
          {
            label: "Fund Town Councils to Mediate",
            effectText: "-20 Ducats, +20 Influence, +8% Stability everywhere",
            apply: (ctx) => {
              ctx.ducats = Math.max(0, ctx.ducats - 20);
              ctx.influence += 20;
              Object.values(ctx.cities).forEach((c) => {
                c.stability = Math.min(100, c.stability + 8);
              });
              ctx.addLog("Town councils broker local truces during the 1525 unrest.", "treaty");
            }
          }
        ]
      },
      {
        id: "augsburg_confession",
        year: 1530,
        title: "The Augsburg Confession",
        description: "Reformed princes present a formal summary of beliefs at Augsburg, seeking legal recognition alongside Catholic territories within the Empire.",
        choices: [
          {
            label: "Distribute Multilingual Copies",
            effectText: "+24 Influence, +10% Literacy in Augsburg, Strasbourg & Prague",
            apply: (ctx) => {
              ctx.influence += 24;
              ["augsburg", "strasbourg", "prague"].forEach((id) => {
                ctx.cities[id].literacy = Math.min(100, ctx.cities[id].literacy + 10);
              });
              ctx.addLog("Printed summaries of the Augsburg Confession circulate widely.", "info");
            }
          },
          {
            label: "Draft Early Regional Compromises",
            effectText: "+25 Ducats, +10% Stability, Peace Treaties cost 6 less Influence",
            apply: (ctx) => {
              ctx.ducats += 25;
              ctx.setTreatyDiscount(6);
              Object.values(ctx.cities).forEach((c) => {
                c.stability = Math.min(100, c.stability + 6);
              });
              ctx.addLog("Imperial jurists draft early frameworks for regional peace treaties.", "treaty");
            }
          }
        ]
      },
      {
        id: "council_of_trent",
        year: 1545,
        title: "The Council of Trent Convenes",
        description: "Catholic reformers launch the Counter-Reformation, establishing scholarly colleges, clarifying doctrine, and curbing clerical abuses.",
        choices: [
          {
            label: "Charter Counter-Reformation Colleges",
            effectText: "Free College in Cologne & Prague, +12% Stability in Catholic cities",
            apply: (ctx) => {
              ctx.cities.cologne.hasCollege = true;
              ctx.cities.prague.hasCollege = true;
              ["cologne", "prague", "vienna", "mainz"].forEach((id) => {
                ctx.cities[id].stability = Math.min(100, ctx.cities[id].stability + 12);
                if (!ctx.cities[id].treatySigned) {
                  ctx.cities[id].reformedPct = Math.max(5, ctx.cities[id].reformedPct - 10);
                }
              });
              ctx.addLog("Council of Trent charters new colleges in Cologne and Prague.", "treaty");
            }
          },
          {
            label: "Focus on Diplomatic Envoys",
            effectText: "+30 Influence, +20 Ducats, clears active embargoes",
            apply: (ctx) => {
              ctx.influence += 30;
              ctx.ducats += 20;
              ctx.clearAllEmbargoes();
              ctx.addLog("Envoys lift trade blockades to prepare for a continental settlement.", "treaty");
            }
          }
        ]
      },
      {
        id: "princes_embargo",
        year: 1551,
        title: "Rival Princes Blockade Trade",
        description: "Rival coalitions tighten trade embargoes along Central European roads as diplomats race to finalize the Peace of Augsburg.",
        choices: [
          {
            label: "Sponsor Clandestine Couriers",
            effectText: "-20 Ducats, clears all active Embargoes, +20 Ink",
            apply: (ctx) => {
              ctx.ducats = Math.max(0, ctx.ducats - 20);
              ctx.ink += 20;
              ctx.clearAllEmbargoes();
              ctx.addLog("Underground couriers reopen print corridors across Central Europe.", "info");
            }
          },
          {
            label: "Summon the Peace of Augsburg Diet",
            effectText: "+28 Influence, +10% Stability, Peace Treaties cost 8 less Influence",
            apply: (ctx) => {
              ctx.influence += 28;
              ctx.setTreatyDiscount(8);
              Object.values(ctx.cities).forEach((c) => {
                c.stability = Math.min(100, c.stability + 10);
              });
              ctx.addLog("Delegates gather in Augsburg to seal regional confessional borders.", "treaty");
            }
          }
        ]
      }
    ];
  }

  // src/sim/AtlasSimulation.ts
  var AtlasSimulation = class extends eventemitter3_default {
    screen = "title";
    year = START_YEAR;
    paused = false;
    speed = 1;
    ink = 42;
    ducats = 100;
    influence = 38;
    treatyDiscount = 0;
    cities = createInitialCities();
    routes = createInitialRoutes();
    packets = [];
    logs = [];
    selectedCity = "wittenberg";
    selectedTool = "press";
    activeEvent = null;
    victory = false;
    endReason = "";
    eventsQueue = [];
    firedEventIds = /* @__PURE__ */ new Set();
    nextPacketId = 1;
    packetEmitTimer = 0;
    economyTimer = 0;
    embargoCycleTimer = 14;
    ambientTitleTimer = 0;
    rngState = 151701;
    constructor() {
      super();
      this.reset("title");
    }
    nextRand() {
      this.rngState = this.rngState * 1664525 + 1013904223 >>> 0;
      return this.rngState / 4294967295;
    }
    reset(targetScreen = "playing") {
      this.screen = targetScreen;
      this.year = START_YEAR;
      this.paused = false;
      this.speed = 1;
      this.ink = 42;
      this.ducats = 100;
      this.influence = 38;
      this.treatyDiscount = 0;
      this.cities = createInitialCities();
      this.routes = createInitialRoutes();
      this.packets = [];
      this.logs = [
        {
          year: 1517,
          text: "Presses in Wittenberg and Mainz hum as vernacular broadsheets enter Central Europe.",
          kind: "info"
        }
      ];
      this.selectedCity = "wittenberg";
      this.selectedTool = "press";
      this.activeEvent = null;
      this.victory = false;
      this.endReason = "";
      this.eventsQueue = createHistoricalEvents();
      this.firedEventIds.clear();
      this.packetEmitTimer = 0.6;
      this.economyTimer = 0;
      this.embargoCycleTimer = 15;
      this.ambientTitleTimer = 0;
      this.rngState = 151701;
      this.spawnPacket("wittenberg", "nuremberg", "reformed", 4, false);
      this.spawnPacket("mainz", "strasbourg", "catholic", 3, false);
      this.emit("stateChanged");
    }
    startGame() {
      if (this.screen !== "playing") {
        this.reset("playing");
      }
    }
    setPaused(p) {
      this.paused = p;
      this.emit("stateChanged");
    }
    setSpeed(s) {
      this.speed = s;
      this.paused = false;
      this.emit("stateChanged");
    }
    selectCity(cityId) {
      if (!this.cities[cityId]) return;
      this.selectedCity = cityId;
      this.emit("stateChanged");
    }
    selectTool(tool) {
      this.selectedTool = tool;
      this.emit("stateChanged");
    }
    getEffectiveCost(tool) {
      const def = TOOLS.find((t) => t.id === tool);
      if (!def) return { ink: 0, ducats: 0, influence: 0 };
      const influence = tool === "treaty" ? Math.max(8, def.cost.influence - this.treatyDiscount) : def.cost.influence;
      return { ink: def.cost.ink, ducats: def.cost.ducats, influence };
    }
    canAfford(tool) {
      const cost = this.getEffectiveCost(tool);
      return this.ink >= cost.ink && this.ducats >= cost.ducats && this.influence >= cost.influence;
    }
    addLog(text, kind = "info") {
      this.logs.unshift({ year: Math.floor(this.year), text, kind });
      if (this.logs.length > 18) this.logs.pop();
    }
    applyTool(tool, cityId) {
      if (this.screen !== "playing" || this.activeEvent) return false;
      const city = this.cities[cityId];
      if (!city) return false;
      this.selectedCity = cityId;
      if (tool === "select") {
        this.emit("stateChanged");
        return true;
      }
      const cost = this.getEffectiveCost(tool);
      if (!this.canAfford(tool)) {
        this.emit("feedback", {
          cityId,
          text: "Need more resources",
          color: "#9e2a2b",
          sfx: "ui_click"
        });
        this.emit("stateChanged");
        return false;
      }
      if (tool === "press") {
        if (city.hasPress) {
          this.emit("feedback", { cityId, text: "Press already active", color: "#7d5a38", sfx: "ui_click" });
          return false;
        }
        this.spend(cost);
        city.hasPress = true;
        city.literacy = Math.min(100, city.literacy + 10);
        this.addLog(`Printing Press established in ${city.name}.`, "info");
        this.emit("feedback", { cityId, text: "+Printing Press", color: "#1f5c6b", sfx: "press_thump" });
        this.emitPamphletsFrom(city, false);
      } else if (tool === "translation") {
        if (city.translationLevel >= 2) {
          this.emit("feedback", { cityId, text: "Max translation tier", color: "#7d5a38", sfx: "ui_click" });
          return false;
        }
        this.spend(cost);
        city.translationLevel += 1;
        city.literacy = Math.min(100, city.literacy + 20);
        if (!city.treatySigned) {
          city.reformedPct = Math.min(96, city.reformedPct + 12);
        }
        this.addLog(`Vernacular translation funded in ${city.name} (Literacy ${Math.round(city.literacy)}%).`, "info");
        this.emit("feedback", { cityId, text: "+Vernacular Edition", color: "#2b7b8e", sfx: "paper_rustle" });
        this.emitPamphletsFrom(city, false);
      } else if (tool === "disputation") {
        if (city.disputationCooldown > 0) {
          this.emit("feedback", { cityId, text: "Debate cooling down", color: "#7d5a38", sfx: "ui_click" });
          return false;
        }
        this.spend(cost);
        city.hasUniversity = true;
        city.disputationCooldown = 7;
        city.literacy = Math.min(100, city.literacy + 8);
        this.influence += 22;
        if (!city.treatySigned) {
          const delta = city.reformedPct >= 45 ? 10 : -8;
          city.reformedPct = Math.max(5, Math.min(95, city.reformedPct + delta));
        }
        this.addLog(`University Disputation in ${city.name} earns +22 Influence.`, "info");
        this.emit("feedback", { cityId, text: "+22 Influence", color: "#2c6e49", sfx: "debate_chime" });
      } else if (tool === "underground") {
        const affectedRoutes = this.routes.filter((r) => (r.from === cityId || r.to === cityId) && r.embargoed);
        if (city.hasUnderground && !city.embargoed && affectedRoutes.length === 0) {
          this.emit("feedback", { cityId, text: "Covert press already active", color: "#7d5a38", sfx: "ui_click" });
          return false;
        }
        this.spend(cost);
        city.hasUnderground = true;
        const brokeEmbargo = city.embargoed || affectedRoutes.length > 0;
        city.embargoed = false;
        city.embargoTimer = 0;
        affectedRoutes.forEach((r) => {
          r.embargoed = false;
          r.embargoTimer = 0;
        });
        city.stability = Math.max(15, city.stability - 4);
        this.addLog(
          brokeEmbargo ? `Underground press in ${city.name} breaks the Royal Embargo!` : `Underground press & townspeople mobilized in ${city.name}.`,
          "info"
        );
        this.emit("feedback", {
          cityId,
          text: brokeEmbargo ? "Embargo Broken!" : "+Underground Press",
          color: "#2b7b8e",
          sfx: "ink_stamp"
        });
        this.emitPamphletsFrom(city, true);
      } else if (tool === "college") {
        if (city.hasCollege && city.stability >= 95) {
          this.emit("feedback", { cityId, text: "College already fortified", color: "#7d5a38", sfx: "ui_click" });
          return false;
        }
        this.spend(cost);
        city.hasCollege = true;
        city.stability = Math.min(100, city.stability + 15);
        if (!city.treatySigned) {
          city.reformedPct = Math.max(6, city.reformedPct - 20);
        }
        this.addLog(`Counter-Reformation College & Edict stabilizes ${city.name}.`, "treaty");
        this.emit("feedback", { cityId, text: "+College & Stability", color: "#9e2a2b", sfx: "ink_stamp" });
      } else if (tool === "treaty") {
        if (city.treatySigned) {
          this.emit("feedback", { cityId, text: "Treaty already sealed", color: "#2c6e49", sfx: "ui_click" });
          return false;
        }
        this.spend(cost);
        city.treatySigned = true;
        city.treatyCreed = city.reformedPct >= 50 ? "reformed" : "catholic";
        city.reformedPct = city.treatyCreed === "reformed" ? Math.max(72, city.reformedPct) : Math.min(28, city.reformedPct);
        city.stability = Math.min(100, city.stability + 20);
        city.embargoed = false;
        city.embargoTimer = 0;
        this.routes.forEach((r) => {
          if (r.from === cityId || r.to === cityId) {
            r.embargoed = false;
            r.embargoTimer = 0;
          }
        });
        this.addLog(
          `Peace of Augsburg treaty sealed in ${city.name} (${city.treatyCreed === "reformed" ? "Reformed" : "Catholic"} settlement).`,
          "treaty"
        );
        this.emit("feedback", { cityId, text: "Treaty Sealed!", color: "#2c6e49", sfx: "treaty_seal" });
      }
      this.checkEndConditions();
      this.emit("stateChanged");
      return true;
    }
    spend(cost) {
      this.ink = Math.max(0, this.ink - cost.ink);
      this.ducats = Math.max(0, this.ducats - cost.ducats);
      this.influence = Math.max(0, this.influence - cost.influence);
    }
    chooseEvent(choiceIndex) {
      if (!this.activeEvent) return;
      const choice = this.activeEvent.choices[choiceIndex];
      if (!choice) return;
      const ctx = {
        cities: this.cities,
        routes: this.routes,
        ink: this.ink,
        ducats: this.ducats,
        influence: this.influence,
        addLog: (text, kind) => this.addLog(text, kind),
        imposeEmbargo: (preferredCity) => this.imposeEmbargo(preferredCity),
        clearAllEmbargoes: () => this.clearAllEmbargoes(),
        setTreatyDiscount: (amount) => {
          this.treatyDiscount = Math.max(this.treatyDiscount, amount);
        }
      };
      choice.apply(ctx);
      this.ink = ctx.ink;
      this.ducats = ctx.ducats;
      this.influence = ctx.influence;
      this.activeEvent = null;
      this.checkEndConditions();
      this.emit("stateChanged");
    }
    step(dtSeconds) {
      const clampedDt = Math.max(0, Math.min(dtSeconds, 0.25));
      if (this.screen === "title") {
        this.updatePackets(clampedDt * 0.65, false);
        this.ambientTitleTimer += clampedDt;
        if (this.ambientTitleTimer >= 2.2) {
          this.ambientTitleTimer = 0;
          const route = this.routes[Math.floor(this.nextRand() * this.routes.length)];
          if (route) {
            const forward = this.nextRand() > 0.5;
            this.spawnPacket(
              forward ? route.from : route.to,
              forward ? route.to : route.from,
              this.nextRand() > 0.45 ? "reformed" : "catholic",
              0,
              false
            );
          }
        }
        return;
      }
      if (this.screen !== "playing" || this.paused || this.activeEvent) return;
      const dt = clampedDt * this.speed;
      this.year = Math.min(END_YEAR, this.year + dt * 0.26);
      Object.values(this.cities).forEach((city) => {
        if (city.disputationCooldown > 0) {
          city.disputationCooldown = Math.max(0, city.disputationCooldown - dt);
        }
        if (city.embargoed) {
          city.embargoTimer -= dt;
          city.stability = Math.max(5, city.stability - dt * 0.7);
          if (city.embargoTimer <= 0) {
            city.embargoed = false;
          }
        }
        if (!city.treatySigned && city.reformedPct >= 32 && city.reformedPct <= 68) {
          city.stability = Math.max(10, city.stability - dt * 0.32);
        } else if (city.treatySigned || city.hasCollege) {
          city.stability = Math.min(100, city.stability + dt * 0.25);
        }
      });
      this.routes.forEach((route) => {
        if (route.embargoed) {
          route.embargoTimer -= dt;
          if (route.embargoTimer <= 0) {
            route.embargoed = false;
          }
        }
      });
      this.economyTimer += dt;
      if (this.economyTimer >= 1.6) {
        this.economyTimer -= 1.6;
        const cityList = Object.values(this.cities);
        const pressCount = cityList.filter((c) => c.hasPress && !c.embargoed).length;
        const covertCount = cityList.filter((c) => c.hasUnderground).length;
        const uniCount = cityList.filter((c) => c.hasUniversity).length;
        const collegeCount = cityList.filter((c) => c.hasCollege).length;
        const treatyCount = cityList.filter((c) => c.treatySigned).length;
        const openRoutes = this.routes.filter((r) => !r.embargoed).length;
        this.ink = Math.min(250, this.ink + 2 + pressCount * 2.5 + covertCount * 1.5);
        this.ducats = Math.min(400, this.ducats + 3 + Math.round(openRoutes * 0.55) + treatyCount * 1.2);
        this.influence = Math.min(200, this.influence + 1 + uniCount * 0.65 + collegeCount * 0.65 + treatyCount * 0.8);
      }
      this.packetEmitTimer += dt;
      if (this.packetEmitTimer >= 2.4) {
        this.packetEmitTimer -= 2.4;
        Object.values(this.cities).forEach((city) => {
          if (city.hasPress && !city.embargoed) {
            this.emitPamphletsFrom(city, false);
          } else if (city.hasUnderground) {
            this.emitPamphletsFrom(city, true);
          }
        });
      }
      this.updatePackets(dt, true);
      this.embargoCycleTimer -= dt;
      if (this.embargoCycleTimer <= 0) {
        this.embargoCycleTimer = 17 + this.nextRand() * 7;
        this.imposeEmbargo();
      }
      for (const ev of this.eventsQueue) {
        if (!this.firedEventIds.has(ev.id) && this.year >= ev.year) {
          this.firedEventIds.add(ev.id);
          this.activeEvent = ev;
          this.emit("eventTriggered", ev);
          this.emit("stateChanged");
          return;
        }
      }
      this.checkEndConditions();
      this.emit("stateChanged");
    }
    emitPamphletsFrom(city, clandestine) {
      const connected = this.routes.filter((r) => r.from === city.id || r.to === city.id);
      if (connected.length === 0) return;
      const open = connected.filter((r) => clandestine || !r.embargoed);
      if (open.length === 0) return;
      const chosen = open[Math.floor(this.nextRand() * open.length)];
      const targetId = chosen.from === city.id ? chosen.to : chosen.from;
      const creed = city.reformedPct >= 50 ? "reformed" : "catholic";
      const strength = 3.2 + city.translationLevel * 2.2 + city.literacy * 0.035;
      this.spawnPacket(city.id, targetId, creed, strength, clandestine);
    }
    spawnPacket(from, to, creed, strength, clandestine) {
      if (this.packets.length > 26) return;
      this.packets.push({
        id: this.nextPacketId++,
        from,
        to,
        progress: 0,
        speed: clandestine ? 0.34 : 0.28 + this.nextRand() * 0.08,
        creed,
        strength,
        clandestine
      });
    }
    updatePackets(dt, applyImpact) {
      for (let i = this.packets.length - 1; i >= 0; i--) {
        const p = this.packets[i];
        p.progress += p.speed * dt;
        if (p.progress >= 1) {
          this.packets.splice(i, 1);
          if (applyImpact && p.strength > 0) {
            const target = this.cities[p.to];
            if (target && !target.treatySigned) {
              const resistance = target.hasCollege && p.creed === "reformed" ? 0.5 : 1;
              const delta = p.strength * resistance * (p.creed === "reformed" ? 1 : -1);
              target.reformedPct = Math.max(4, Math.min(96, target.reformedPct + delta));
              target.literacy = Math.min(100, target.literacy + 0.8);
              this.emit("packetArrived", target.id, p.creed);
            }
          }
        }
      }
    }
    imposeEmbargo(preferredCity) {
      const activeEmbargoCount = Object.values(this.cities).filter((c) => c.embargoed).length + this.routes.filter((r) => r.embargoed).length;
      if (activeEmbargoCount >= 3) return;
      if (preferredCity && this.cities[preferredCity] && !this.cities[preferredCity].treatySigned) {
        const c = this.cities[preferredCity];
        c.embargoed = true;
        c.embargoTimer = 26;
        this.addLog(`Royal Embargo seals presses in ${c.name}! Use Underground Press or Treaty.`, "alert");
        this.emit("embargoTriggered", c.name);
        return;
      }
      const pressTargets = Object.values(this.cities).filter(
        (c) => c.hasPress && !c.treatySigned && !c.embargoed && !c.hasUnderground
      );
      if (pressTargets.length > 0 && this.nextRand() < 0.6) {
        const c = pressTargets[Math.floor(this.nextRand() * pressTargets.length)];
        c.embargoed = true;
        c.embargoTimer = 24;
        this.addLog(`Rival ruler imposes Royal Embargo on ${c.name}!`, "alert");
        this.emit("embargoTriggered", c.name);
        return;
      }
      const openRoutes = this.routes.filter(
        (r) => !r.embargoed && !(this.cities[r.from].treatySigned && this.cities[r.to].treatySigned)
      );
      if (openRoutes.length > 0) {
        const route = openRoutes[Math.floor(this.nextRand() * openRoutes.length)];
        route.embargoed = true;
        route.embargoTimer = 24;
        this.addLog(`Royal Embargo blocks the ${route.name}!`, "alert");
        this.emit("embargoTriggered", route.name);
      }
    }
    clearAllEmbargoes() {
      Object.values(this.cities).forEach((c) => {
        c.embargoed = false;
        c.embargoTimer = 0;
      });
      this.routes.forEach((r) => {
        r.embargoed = false;
        r.embargoTimer = 0;
      });
    }
    checkEndConditions() {
      if (this.screen !== "playing") return;
      const snap = this.getSnapshot();
      if (snap.stability <= 0) {
        this.screen = "gameover";
        this.victory = false;
        this.endReason = "Political stability collapsed into continental unrest before a lasting settlement could be negotiated.";
        this.emit("stateChanged");
        return;
      }
      if (snap.treatiesSigned >= 7 && snap.activePresses >= TARGET_PRESSES && snap.stability >= 45) {
        this.screen = "gameover";
        this.victory = true;
        this.endReason = "Your print network and diplomacy forged an early Peace of Augsburg across Central Europe, balancing confessional diversity with lasting order!";
        this.emit("stateChanged");
        return;
      }
      if (this.year >= END_YEAR) {
        this.screen = "gameover";
        if (snap.treatiesSigned >= TARGET_TREATIES && snap.activePresses >= TARGET_PRESSES && snap.stability > 20) {
          this.victory = true;
          this.endReason = "By 1555, the Peace of Augsburg (Cuius regio, eius religio) stabilized Central Europe while your vernacular print network reshaped literacy and political borders.";
        } else {
          this.victory = false;
          this.endReason = "The year 1555 arrived before enough regional Peace Treaties (5+) and Print Hubs (4+) were secured to stabilize Central Europe.";
        }
        this.emit("stateChanged");
      }
    }
    getSnapshot() {
      const list = Object.values(this.cities);
      const avgReformed = list.reduce((acc, c) => acc + c.reformedPct, 0) / list.length;
      const avgStability = list.reduce((acc, c) => acc + c.stability, 0) / list.length;
      const treatiesSigned = list.filter((c) => c.treatySigned).length;
      const activePresses = list.filter((c) => c.hasPress || c.hasUnderground).length;
      const reformedPct = Math.round(avgReformed);
      const catholicPct = 100 - reformedPct;
      const stability = Math.round(avgStability);
      const score = treatiesSigned * 250 + activePresses * 120 + stability * 5 + Math.round(this.year - START_YEAR) * 10;
      return {
        screen: this.screen,
        year: Math.floor(this.year),
        paused: this.paused,
        speed: this.speed,
        ink: Math.floor(this.ink),
        ducats: Math.floor(this.ducats),
        influence: Math.floor(this.influence),
        catholicPct,
        reformedPct,
        stability,
        treatiesSigned,
        targetTreaties: TARGET_TREATIES,
        activePresses,
        targetPresses: TARGET_PRESSES,
        selectedCity: this.selectedCity,
        selectedTool: this.selectedTool,
        activeEvent: this.activeEvent,
        victory: this.victory,
        endReason: this.endReason,
        score,
        lives: Math.max(0, Math.ceil(stability / 20)),
        player: { city: this.selectedCity, tool: this.selectedTool }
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

  // src/audio/SoundController.ts
  var SoundController = class {
    audio;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.audio = createAudio({
        bgmVolume: 0.28,
        sfxVolume: 0.65,
        defaultSfxMinGapMs: 65
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      await this.audio.load({
        bgm_chamber: "assets/audio/bgm_chamber.mp3",
        press_thump: "assets/audio/press_thump.wav",
        ink_stamp: "assets/audio/ink_stamp.wav",
        paper_rustle: "assets/audio/paper_rustle.wav",
        treaty_seal: "assets/audio/treaty_seal.wav",
        embargo_bell: "assets/audio/embargo_bell.wav",
        debate_chime: "assets/audio/debate_chime.wav",
        ui_click: "assets/audio/ui_click.wav"
      });
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm_chamber", { loop: true, volume: 0.28, fadeMs: 600 });
      }
    }
    playSfx(key, rate = 1) {
      this.audio.unlock();
      this.audio.playSfx(key, { rate, jitter: 0.05 });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
  };

  // src/scenes/AtlasScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var AtlasScene = class extends import_phaser.default.Scene {
    sim;
    soundCtrl;
    routeGfx;
    territoryGfx;
    routeEmbargoIcons = /* @__PURE__ */ new Map();
    cityVisuals = /* @__PURE__ */ new Map();
    packetSprites = /* @__PURE__ */ new Map();
    hoveredCity = null;
    isDragging = false;
    dragStartX = 0;
    dragStartY = 0;
    camStartScrollX = 0;
    camStartScrollY = 0;
    didDragMove = false;
    baseZoom = 0.65;
    pulseTime = 0;
    constructor() {
      super("AtlasScene");
    }
    bindSystems(sim, soundCtrl) {
      this.sim = sim;
      this.soundCtrl = soundCtrl;
    }
    preload() {
      this.load.image("europe_atlas", "assets/backgrounds/europe_atlas.png");
      this.load.image("press", "assets/sprites/press.png");
      this.load.image("underground_press", "assets/sprites/underground_press.png");
      this.load.image("university", "assets/sprites/university.png");
      this.load.image("college", "assets/sprites/college.png");
      this.load.image("embargo", "assets/sprites/embargo.png");
      this.load.image("treaty_seal", "assets/sprites/treaty_seal.png");
      this.load.image("pamphlet", "assets/sprites/pamphlet.png");
    }
    create() {
      this.cityVisuals.clear();
      this.routeEmbargoIcons.clear();
      this.packetSprites.clear();
      this.hoveredCity = null;
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.camStartScrollX = 0;
      this.camStartScrollY = 0;
      this.didDragMove = false;
      this.pulseTime = 0;
      this.add.image(MAP_WIDTH / 2, MAP_HEIGHT / 2, "europe_atlas").setDepth(0);
      this.territoryGfx = this.add.graphics().setDepth(2);
      this.routeGfx = this.add.graphics().setDepth(4);
      for (const route of this.sim.routes) {
        const a = this.sim.cities[route.from];
        const b = this.sim.cities[route.to];
        const icon = this.add.image((a.x + b.x) / 2, (a.y + b.y) / 2, "embargo").setDisplaySize(38, 38).setDepth(14).setVisible(false);
        this.routeEmbargoIcons.set(route.id, icon);
      }
      for (const city of Object.values(this.sim.cities)) {
        this.createCityNode(city);
      }
      this.cameras.main.setBounds(0, 0, MAP_WIDTH, MAP_HEIGHT);
      this.resetCameraView();
      this.input.on("pointerdown", (pointer) => {
        this.soundCtrl.unlockAndStartBgm();
        this.isDragging = true;
        this.didDragMove = false;
        this.dragStartX = pointer.x;
        this.dragStartY = pointer.y;
        this.camStartScrollX = this.cameras.main.scrollX;
        this.camStartScrollY = this.cameras.main.scrollY;
      });
      this.input.on("pointermove", (pointer) => {
        if (!this.isDragging || !pointer.isDown) return;
        const dx = pointer.x - this.dragStartX;
        const dy = pointer.y - this.dragStartY;
        if (Math.hypot(dx, dy) > 8) {
          this.didDragMove = true;
        }
        if (this.didDragMove) {
          const z = this.cameras.main.zoom;
          this.cameras.main.scrollX = this.camStartScrollX - dx / z;
          this.cameras.main.scrollY = this.camStartScrollY - dy / z;
        }
      });
      this.input.on("pointerup", () => {
        this.isDragging = false;
      });
      this.input.on("wheel", (_pointer, _gos, _dx, dy) => {
        const delta = dy > 0 ? -0.1 : 0.1;
        this.adjustZoom(delta);
      });
      const onResize = () => {
        this.resetCameraView();
      };
      this.scale.on("resize", onResize);
      const onFeedback = (fb) => {
        this.soundCtrl.playSfx(fb.sfx);
        this.spawnFloatingBanner(fb.cityId, fb.text, fb.color);
      };
      const onEmbargo = () => {
        this.soundCtrl.playSfx("embargo_bell");
      };
      const onPacket = (cityId, creed) => {
        this.spawnArrivalRipple(cityId, creed === "reformed" ? 2059130 : 10365483);
      };
      this.sim.on("feedback", onFeedback);
      this.sim.on("embargoTriggered", onEmbargo);
      this.sim.on("packetArrived", onPacket);
      this.events.once("shutdown", () => {
        this.scale.off("resize", onResize);
        this.sim.off("feedback", onFeedback);
        this.sim.off("embargoTriggered", onEmbargo);
        this.sim.off("packetArrived", onPacket);
      });
    }
    createCityNode(city) {
      const container = this.add.container(city.x, city.y).setDepth(10);
      const halo = this.add.graphics();
      const ring = this.add.graphics();
      const pressIcon = this.add.image(-36, -24, "press").setDisplaySize(34, 34).setVisible(false);
      const undergroundIcon = this.add.image(-36, 16, "underground_press").setDisplaySize(32, 32).setVisible(false);
      const uniIcon = this.add.image(36, -24, "university").setDisplaySize(34, 34).setVisible(false);
      const collegeIcon = this.add.image(36, 16, "college").setDisplaySize(34, 34).setVisible(false);
      const treatyIcon = this.add.image(0, -44, "treaty_seal").setDisplaySize(22, 42).setVisible(false);
      const embargoIcon = this.add.image(0, -4, "embargo").setDisplaySize(42, 42).setVisible(false);
      const nameText = this.add.text(0, 34, city.name, {
        fontFamily: "MedievalSharp, Spectral, Georgia, serif",
        fontSize: "18px",
        color: "#2a1d13",
        stroke: "#f8ecd2",
        strokeThickness: 3
      }).setOrigin(0.5);
      const nameBg = this.add.rectangle(0, 34, nameText.width + 16, 24, 16247761, 0.92).setStrokeStyle(1.5, 7294252, 0.95);
      const hitZone = this.add.zone(0, 0, 96, 92).setInteractive({ useHandCursor: true });
      hitZone.on("pointerover", () => {
        this.hoveredCity = city.id;
      });
      hitZone.on("pointerout", () => {
        if (this.hoveredCity === city.id) this.hoveredCity = null;
      });
      hitZone.on("pointerup", () => {
        if (this.didDragMove) return;
        this.soundCtrl.unlockAndStartBgm();
        if (this.sim.screen !== "playing") return;
        if (this.sim.selectedTool === "select") {
          this.soundCtrl.playSfx("ui_click");
          this.sim.selectCity(city.id);
        } else {
          this.sim.applyTool(this.sim.selectedTool, city.id);
        }
      });
      container.add([
        halo,
        ring,
        pressIcon,
        undergroundIcon,
        uniIcon,
        collegeIcon,
        treatyIcon,
        embargoIcon,
        nameBg,
        nameText,
        hitZone
      ]);
      this.cityVisuals.set(city.id, {
        container,
        halo,
        ring,
        nameBg,
        nameText,
        pressIcon,
        undergroundIcon,
        uniIcon,
        collegeIcon,
        treatyIcon,
        embargoIcon,
        hitZone
      });
    }
    adjustZoom(delta) {
      const cam = this.cameras.main;
      const minZoom = Math.max(0.45, this.baseZoom * 0.85);
      const maxZoom = Math.max(1.5, this.baseZoom * 2.2);
      cam.setZoom(import_phaser.default.Math.Clamp(cam.zoom + delta, minZoom, maxZoom));
    }
    resetCameraView() {
      const cam = this.cameras.main;
      if (!cam) return;
      const vw = this.scale.width;
      const vh = this.scale.height;
      const targetSpanW = vw >= 920 ? 1620 : 1440;
      const targetSpanH = 840;
      const zoomX = vw / targetSpanW;
      const zoomY = vh / targetSpanH;
      this.baseZoom = import_phaser.default.Math.Clamp(Math.min(zoomX, zoomY), 0.44, 1.2);
      cam.setZoom(this.baseZoom);
      const offsetX = vw >= 920 ? 95 : 0;
      cam.centerOn(985 + offsetX, 620);
    }
    spawnFloatingBanner(cityId, message, colorHex) {
      const city = this.sim.cities[cityId];
      if (!city) return;
      const txt = this.add.text(city.x, city.y - 46, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        fontStyle: "bold",
        color: colorHex,
        backgroundColor: "#fbf2dc",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5).setDepth(30);
      this.tweens.add({
        targets: txt,
        y: city.y - 96,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    spawnArrivalRipple(cityId, colorInt) {
      const city = this.sim.cities[cityId];
      if (!city) return;
      const circle = this.add.circle(city.x, city.y, 18, colorInt, 0).setStrokeStyle(3, colorInt, 0.85).setDepth(9);
      this.tweens.add({
        targets: circle,
        radius: 56,
        alpha: 0,
        duration: 650,
        ease: "Quad.easeOut",
        onComplete: () => circle.destroy()
      });
    }
    update(_time, delta) {
      const dt = delta / 1e3;
      this.pulseTime += dt;
      this.sim.step(dt);
      this.renderAtlas();
    }
    renderAtlas() {
      this.renderTerritories();
      this.renderRoutes();
      this.renderCities();
      this.renderPackets();
    }
    renderTerritories() {
      this.territoryGfx.clear();
      for (const city of Object.values(this.sim.cities)) {
        const refRatio = city.reformedPct / 100;
        const isContested = !city.treatySigned && city.reformedPct >= 34 && city.reformedPct <= 66;
        const radius = 84 + city.literacy * 0.55;
        const color = isContested ? 11897152 : refRatio >= 0.5 ? 2059130 : 10365483;
        this.territoryGfx.fillStyle(color, 0.14);
        this.territoryGfx.fillCircle(city.x, city.y, radius);
        this.territoryGfx.fillStyle(color, 0.18);
        this.territoryGfx.fillCircle(city.x, city.y, radius * 0.62);
        if (isContested) {
          this.territoryGfx.lineStyle(1.4, 7293476, 0.34);
          for (let offset = -54; offset <= 54; offset += 16) {
            this.territoryGfx.lineBetween(city.x + offset - 20, city.y - 38, city.x + offset + 20, city.y + 38);
          }
        }
      }
    }
    renderRoutes() {
      this.routeGfx.clear();
      for (const route of this.sim.routes) {
        const a = this.sim.cities[route.from];
        const b = this.sim.cities[route.to];
        const bothTreaty = a.treatySigned && b.treatySigned;
        if (route.embargoed) {
          this.routeGfx.lineStyle(4.5, 10365483, 0.85);
        } else if (bothTreaty) {
          this.routeGfx.lineStyle(3.5, 2911817, 0.78);
        } else {
          this.routeGfx.lineStyle(2.8, 6045478, 0.55);
        }
        this.drawDashedLine(this.routeGfx, a.x, a.y, b.x, b.y, route.embargoed ? 10 : 14, 8);
        const embIcon = this.routeEmbargoIcons.get(route.id);
        if (embIcon) {
          embIcon.setVisible(route.embargoed);
          if (route.embargoed) {
            const s = 1 + Math.sin(this.pulseTime * 5) * 0.06;
            embIcon.setScale(38 / 256 * s);
          }
        }
      }
    }
    drawDashedLine(gfx, x1, y1, x2, y2, dashLen, gapLen) {
      const dist = Math.hypot(x2 - x1, y2 - y1);
      const steps = Math.max(1, Math.floor(dist / (dashLen + gapLen)));
      const ux = (x2 - x1) / dist;
      const uy = (y2 - y1) / dist;
      for (let i = 0; i <= steps; i++) {
        const start = i * (dashLen + gapLen);
        const end = Math.min(dist, start + dashLen);
        if (start >= dist) break;
        gfx.lineBetween(x1 + ux * start, y1 + uy * start, x1 + ux * end, y1 + uy * end);
      }
    }
    renderCities() {
      for (const city of Object.values(this.sim.cities)) {
        const vis = this.cityVisuals.get(city.id);
        if (!vis) continue;
        const isSelected = this.sim.selectedCity === city.id;
        const isHovered = this.hoveredCity === city.id;
        vis.halo.clear();
        if (isSelected || isHovered) {
          const pulse = isSelected ? 34 + Math.sin(this.pulseTime * 4) * 3 : 32;
          vis.halo.lineStyle(isSelected ? 3.5 : 2.5, isSelected ? 13934919 : 3876373, 0.95);
          vis.halo.strokeCircle(0, 0, pulse);
        }
        vis.ring.clear();
        vis.ring.fillStyle(16445655, 0.96);
        vis.ring.fillCircle(0, 0, 21);
        const refRad = city.reformedPct / 100 * Math.PI * 2;
        vis.ring.lineStyle(6.5, 10365483, 1);
        vis.ring.beginPath();
        vis.ring.arc(0, 0, 17, -Math.PI / 2 + refRad, -Math.PI / 2 + Math.PI * 2, false);
        vis.ring.strokePath();
        if (city.reformedPct > 1) {
          vis.ring.lineStyle(6.5, 2059130, 1);
          vis.ring.beginPath();
          vis.ring.arc(0, 0, 17, -Math.PI / 2, -Math.PI / 2 + refRad, false);
          vis.ring.strokePath();
        }
        vis.ring.lineStyle(2.2, city.treatySigned ? 2911817 : 3876373, 1);
        vis.ring.strokeCircle(0, 0, 22);
        const stabColor = city.stability < 35 ? 10365483 : city.stability < 60 ? 12744737 : 2911817;
        vis.ring.fillStyle(stabColor, 1);
        vis.ring.fillCircle(0, 0, 6);
        vis.pressIcon.setVisible(city.hasPress);
        vis.undergroundIcon.setVisible(city.hasUnderground);
        vis.uniIcon.setVisible(city.hasUniversity);
        vis.collegeIcon.setVisible(city.hasCollege);
        vis.treatyIcon.setVisible(city.treatySigned);
        vis.embargoIcon.setVisible(city.embargoed);
        vis.nameBg.setStrokeStyle(isSelected ? 2.2 : 1.4, isSelected ? 10365483 : 7294252, 0.98);
      }
    }
    renderPackets() {
      const activeIds = /* @__PURE__ */ new Set();
      for (const p of this.sim.packets) {
        activeIds.add(p.id);
        const a = this.sim.cities[p.from];
        const b = this.sim.cities[p.to];
        const x = import_phaser.default.Math.Linear(a.x, b.x, p.progress);
        const y = import_phaser.default.Math.Linear(a.y, b.y, p.progress) - Math.sin(p.progress * Math.PI) * 14;
        let sprite = this.packetSprites.get(p.id);
        if (!sprite) {
          sprite = this.add.image(x, y, "pamphlet").setDisplaySize(24, 24).setDepth(16);
          this.packetSprites.set(p.id, sprite);
        }
        sprite.setPosition(x, y);
        sprite.setTint(p.creed === "reformed" ? 12446453 : 16239814);
        sprite.setRotation(Math.sin(p.progress * Math.PI * 2) * 0.16);
      }
      for (const [id, sprite] of this.packetSprites.entries()) {
        if (!activeIds.has(id)) {
          sprite.destroy();
          this.packetSprites.delete(id);
        }
      }
    }
  };

  // src/ui/HudController.ts
  var HudController = class {
    sim;
    soundCtrl;
    getScene;
    hudRoot;
    titleOverlay;
    eventOverlay;
    helpOverlay;
    endOverlay;
    rightColumn;
    toolbarEl;
    toolHintEl;
    lastEventId = null;
    lastScreen = "";
    constructor(sim, soundCtrl, getScene) {
      this.sim = sim;
      this.soundCtrl = soundCtrl;
      this.getScene = getScene;
      this.hudRoot = document.getElementById("hud-root");
      this.titleOverlay = document.getElementById("title-overlay");
      this.eventOverlay = document.getElementById("event-overlay");
      this.helpOverlay = document.getElementById("help-overlay");
      this.endOverlay = document.getElementById("end-overlay");
      this.rightColumn = document.getElementById("right-column");
      this.toolbarEl = document.getElementById("toolbar");
      this.toolHintEl = document.getElementById("tool-hint-pill");
      this.buildToolbar();
      this.bindControls();
      this.sim.on("stateChanged", () => this.render());
      this.sim.on("eventTriggered", () => {
        this.soundCtrl.playSfx("paper_rustle");
        this.render();
      });
      if (window.innerWidth <= 680 || window.innerHeight <= 460) {
        this.rightColumn.classList.add("collapsed");
      }
      this.render();
    }
    buildToolbar() {
      this.toolbarEl.innerHTML = "";
      for (const tool of TOOLS) {
        const btn = document.createElement("button");
        btn.className = "tool-btn";
        btn.dataset.tool = tool.id;
        btn.innerHTML = `
        <span class="tool-name">${tool.name}</span>
        <span class="tool-cost" data-cost-for="${tool.id}"></span>
      `;
        btn.addEventListener("click", () => {
          this.soundCtrl.unlockAndStartBgm();
          this.soundCtrl.playSfx("ui_click");
          this.sim.selectTool(tool.id);
        });
        this.toolbarEl.appendChild(btn);
      }
    }
    bindControls() {
      document.getElementById("btn-start-game")?.addEventListener("click", () => {
        this.soundCtrl.unlockAndStartBgm();
        this.soundCtrl.playSfx("treaty_seal");
        this.sim.startGame();
      });
      document.getElementById("btn-restart-game")?.addEventListener("click", () => {
        this.soundCtrl.unlockAndStartBgm();
        this.soundCtrl.playSfx("paper_rustle");
        this.sim.reset("playing");
      });
      document.getElementById("btn-pause")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("ui_click");
        this.sim.setPaused(!this.sim.paused);
      });
      document.getElementById("btn-speed-1")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("ui_click");
        this.sim.setSpeed(1);
      });
      document.getElementById("btn-speed-2")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("ui_click");
        this.sim.setSpeed(2);
      });
      document.getElementById("btn-mute")?.addEventListener("click", () => {
        const muted = this.soundCtrl.toggleMute();
        const btn = document.getElementById("btn-mute");
        if (btn) btn.textContent = muted ? "\u{1F507}" : "\u{1F50A}";
      });
      document.getElementById("btn-help")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("paper_rustle");
        this.helpOverlay.classList.remove("hidden");
        this.sim.setPaused(true);
      });
      document.getElementById("btn-close-help")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("ui_click");
        this.helpOverlay.classList.add("hidden");
        this.sim.setPaused(false);
      });
      document.getElementById("btn-toggle-inspector")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("ui_click");
        this.rightColumn.classList.toggle("collapsed");
      });
      document.getElementById("btn-zoom-in")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("ui_click");
        this.getScene()?.adjustZoom(0.16);
      });
      document.getElementById("btn-zoom-out")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("ui_click");
        this.getScene()?.adjustZoom(-0.16);
      });
      document.getElementById("btn-zoom-reset")?.addEventListener("click", () => {
        this.soundCtrl.playSfx("ui_click");
        this.getScene()?.resetCameraView();
      });
      window.addEventListener("keydown", (e) => {
        if (this.sim.screen !== "playing" || this.sim.activeEvent) return;
        if (e.code === "Space") {
          e.preventDefault();
          this.sim.setPaused(!this.sim.paused);
        } else if (e.key >= "1" && e.key <= "7") {
          const idx = Number(e.key) - 1;
          if (TOOLS[idx]) this.sim.selectTool(TOOLS[idx].id);
        }
      });
    }
    render() {
      const snap = this.sim.getSnapshot();
      this.titleOverlay.classList.toggle("hidden", snap.screen !== "title");
      this.hudRoot.classList.toggle("hud-hidden", snap.screen === "title");
      if (snap.screen === "gameover") {
        if (this.lastScreen !== "gameover") {
          this.renderEndModal(snap);
          this.soundCtrl.playSfx(snap.victory ? "treaty_seal" : "embargo_bell");
        }
        this.endOverlay.classList.remove("hidden");
      } else {
        this.endOverlay.classList.add("hidden");
      }
      this.lastScreen = snap.screen;
      if (snap.activeEvent) {
        if (this.lastEventId !== snap.activeEvent.id) {
          this.renderEventModal(snap.activeEvent);
          this.lastEventId = snap.activeEvent.id;
        }
        this.eventOverlay.classList.remove("hidden");
      } else {
        this.lastEventId = null;
        this.eventOverlay.classList.add("hidden");
      }
      this.setText("hud-year", String(snap.year));
      this.setText("hud-ink", String(snap.ink));
      this.setText("hud-ducats", String(snap.ducats));
      this.setText("hud-influence", String(snap.influence));
      this.setText("hud-catholic-pct", `${snap.catholicPct}%`);
      this.setText("hud-reformed-pct", `${snap.reformedPct}%`);
      this.setText("hud-stability-pct", `${snap.stability}%`);
      const barCath = document.getElementById("bar-catholic");
      const barRef = document.getElementById("bar-reformed");
      const barStab = document.getElementById("bar-stability");
      if (barCath) barCath.style.width = `${snap.catholicPct}%`;
      if (barRef) barRef.style.width = `${snap.reformedPct}%`;
      if (barStab) {
        barStab.style.width = `${snap.stability}%`;
        barStab.classList.toggle("warn", snap.stability < 55 && snap.stability >= 30);
        barStab.classList.toggle("danger", snap.stability < 30);
      }
      document.getElementById("btn-pause")?.classList.toggle("active", snap.paused);
      document.getElementById("btn-speed-1")?.classList.toggle("active", !snap.paused && snap.speed === 1);
      document.getElementById("btn-speed-2")?.classList.toggle("active", !snap.paused && snap.speed === 2);
      this.setText("hud-era-progress", `${snap.year - START_YEAR} / ${END_YEAR - START_YEAR} yrs`);
      const objTreaties = document.getElementById("obj-treaties");
      if (objTreaties) {
        objTreaties.classList.toggle("done", snap.treatiesSigned >= snap.targetTreaties);
        objTreaties.querySelector("strong").textContent = `${snap.treatiesSigned} / ${snap.targetTreaties}`;
      }
      const objPresses = document.getElementById("obj-presses");
      if (objPresses) {
        objPresses.classList.toggle("done", snap.activePresses >= snap.targetPresses);
        objPresses.querySelector("strong").textContent = `${snap.activePresses} / ${snap.targetPresses}`;
      }
      const objStab = document.getElementById("obj-stability");
      if (objStab) {
        objStab.classList.toggle("done", snap.stability > 20);
        objStab.querySelector("strong").textContent = `${snap.stability}%`;
      }
      const activeToolDef = TOOLS.find((t) => t.id === snap.selectedTool);
      if (activeToolDef) {
        this.toolHintEl.textContent = activeToolDef.hint;
      }
      for (const tool of TOOLS) {
        const btn = this.toolbarEl.querySelector(`[data-tool="${tool.id}"]`);
        if (btn) btn.classList.toggle("active", snap.selectedTool === tool.id);
        const costSpan = this.toolbarEl.querySelector(`[data-cost-for="${tool.id}"]`);
        if (costSpan) {
          const c = this.sim.getEffectiveCost(tool.id);
          const parts = [];
          if (c.ducats > 0) parts.push(`${c.ducats}D`);
          if (c.ink > 0) parts.push(`${c.ink}I`);
          if (c.influence > 0) parts.push(`${c.influence}Inf`);
          costSpan.textContent = parts.length > 0 ? parts.join(" \xB7 ") : "Free";
        }
      }
      this.renderInspector();
      this.renderChronicle();
    }
    renderInspector() {
      const city = this.sim.cities[this.sim.selectedCity];
      if (!city) return;
      this.setText("insp-name", city.name);
      this.setText("insp-region", city.region);
      const refPct = Math.round(city.reformedPct);
      const cathPct = 100 - refPct;
      const dominantLabel = refPct >= 50 ? `Reformed ${refPct}%` : `Catholic ${cathPct}%`;
      this.setText("insp-confession", dominantLabel);
      this.setText("insp-literacy", `${Math.round(city.literacy)}%`);
      this.setText("insp-stability", `${Math.round(city.stability)}%`);
      const inspCath = document.getElementById("insp-bar-cath");
      const inspRef = document.getElementById("insp-bar-ref");
      if (inspCath) inspCath.style.width = `${cathPct}%`;
      if (inspRef) inspRef.style.width = `${refPct}%`;
      const tagsEl = document.getElementById("insp-tags");
      if (tagsEl) {
        const tags = [];
        if (city.treatySigned) {
          tags.push(`<span class="status-tag treaty">Treaty: ${city.treatyCreed === "reformed" ? "Reformed" : "Catholic"}</span>`);
        }
        if (city.embargoed) {
          tags.push('<span class="status-tag embargo">Royal Embargo!</span>');
        }
        if (city.hasPress) tags.push('<span class="status-tag">Printing Press</span>');
        if (city.hasUnderground) tags.push('<span class="status-tag">Underground Press</span>');
        if (city.hasUniversity) tags.push('<span class="status-tag">University</span>');
        if (city.hasCollege) tags.push('<span class="status-tag">College</span>');
        if (city.translationLevel > 0) tags.push(`<span class="status-tag">Vernacular Lv.${city.translationLevel}</span>`);
        if (tags.length === 0) tags.push('<span class="status-tag">No Print Structures</span>');
        tagsEl.innerHTML = tags.join("");
      }
      const qaEl = document.getElementById("insp-quick-actions");
      if (qaEl) {
        const quickTools = [
          { id: "press", label: "+ Press", disabled: city.hasPress || !this.sim.canAfford("press") },
          { id: "translation", label: "+ Translate", disabled: city.translationLevel >= 2 || !this.sim.canAfford("translation") },
          { id: "disputation", label: "Debate (+Inf)", disabled: city.disputationCooldown > 0 || !this.sim.canAfford("disputation") },
          { id: "underground", label: city.embargoed ? "Break Embargo" : "+ Underground", disabled: !this.sim.canAfford("underground") },
          { id: "college", label: "+ College", disabled: !this.sim.canAfford("college") },
          { id: "treaty", label: "Seal Treaty", disabled: city.treatySigned || !this.sim.canAfford("treaty") }
        ];
        qaEl.innerHTML = "";
        for (const qt of quickTools) {
          const btn = document.createElement("button");
          btn.className = "btn-quick";
          btn.textContent = qt.label;
          btn.disabled = qt.disabled;
          btn.addEventListener("click", () => {
            this.soundCtrl.unlockAndStartBgm();
            this.sim.applyTool(qt.id, city.id);
          });
          qaEl.appendChild(btn);
        }
      }
    }
    renderChronicle() {
      const listEl = document.getElementById("chronicle-list");
      if (!listEl) return;
      listEl.innerHTML = this.sim.logs.slice(0, 5).map(
        (entry) => `<div class="log-entry ${entry.kind}"><span class="log-year">${entry.year}</span>${entry.text}</div>`
      ).join("");
    }
    renderEventModal(ev) {
      this.setText("event-year-pill", `Year ${ev.year} \u2022 Historical Dispatch`);
      this.setText("event-title", ev.title);
      this.setText("event-body", ev.description);
      const choicesEl = document.getElementById("event-choices");
      if (!choicesEl) return;
      choicesEl.innerHTML = "";
      ev.choices.forEach((choice, idx) => {
        const btn = document.createElement("button");
        btn.className = "btn-choice";
        btn.innerHTML = `
        <span class="choice-title">${choice.label}</span>
        <span class="choice-effect">${choice.effectText}</span>
      `;
        btn.addEventListener("click", () => {
          this.soundCtrl.playSfx("ink_stamp");
          this.sim.chooseEvent(idx);
        });
        choicesEl.appendChild(btn);
      });
    }
    renderEndModal(snap) {
      this.setText("end-badge", snap.victory ? `${snap.year} \u2022 Peace of Augsburg` : `${snap.year} \u2022 Era Concluded`);
      this.setText("end-title", snap.victory ? "Continental Settlement Achieved" : "Fragile Borders in 1555");
      this.setText("end-body", snap.endReason);
      const summaryEl = document.getElementById("end-summary");
      if (summaryEl) {
        summaryEl.innerHTML = `
        <div class="summary-stat"><div class="label">Treaties Sealed</div><div class="value">${snap.treatiesSigned} / 10</div></div>
        <div class="summary-stat"><div class="label">Active Print Hubs</div><div class="value">${snap.activePresses}</div></div>
        <div class="summary-stat"><div class="label">Confessional Map</div><div class="value">${snap.catholicPct}% C \xB7 ${snap.reformedPct}% R</div></div>
        <div class="summary-stat"><div class="label">Political Stability</div><div class="value">${snap.stability}%</div></div>
      `;
      }
    }
    setText(id, value) {
      const el = document.getElementById(id);
      if (el && el.textContent !== value) {
        el.textContent = value;
      }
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
    const sim = new AtlasSimulation();
    const soundCtrl = new SoundController();
    void soundCtrl.preload();
    const atlasScene = new AtlasScene();
    atlasScene.bindSystems(sim, soundCtrl);
    const game = new import_phaser2.default.Game({
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      backgroundColor: "#2b2118",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        width: window.innerWidth,
        height: window.innerHeight
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scene: [atlasScene]
    });
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const hud = new HudController(sim, soundCtrl, () => {
      const s = game.scene.getScene("AtlasScene");
      return s && s.sys?.isActive() ? s : null;
    });
    window.game = {
      get state() {
        return sim.getSnapshot();
      },
      sim(seconds) {
        const steps = Math.max(1, Math.ceil(seconds / 0.1));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          sim.step(dt);
        }
        hud.render();
      },
      pause() {
        sim.setPaused(true);
      },
      resume() {
        sim.setPaused(false);
      },
      start() {
        sim.startGame();
        hud.render();
      },
      restart() {
        sim.reset("playing");
        hud.render();
      },
      selectCity(cityId) {
        sim.selectCity(cityId);
      },
      selectTool(tool) {
        sim.selectTool(tool);
      },
      applyTool(tool, cityId) {
        return sim.applyTool(tool, cityId);
      },
      chooseEvent(choiceIndex) {
        sim.chooseEvent(choiceIndex);
      }
    };
  }
  void boot();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLVFiZ01sMC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uLy4uL2hvbWUvc2FuZGJveC9ub2RlX21vZHVsZXMvZXZlbnRlbWl0dGVyMy9pbmRleC5qcyIsICIuLi9zcmMvbWFpbi50cyIsICIuLi8uLi9ob21lL3NhbmRib3gvbm9kZV9tb2R1bGVzL2V2ZW50ZW1pdHRlcjMvaW5kZXgubWpzIiwgIi4uL3NyYy9kYXRhL2F0bGFzRGF0YS50cyIsICIuLi9zcmMvc2ltL0F0bGFzU2ltdWxhdGlvbi50cyIsICIuLi8uLi9vcHQvcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL2F1ZGlvL1NvdW5kQ29udHJvbGxlci50cyIsICIuLi9zcmMvc2NlbmVzL0F0bGFzU2NlbmUudHMiLCAiLi4vc3JjL3VpL0h1ZENvbnRyb2xsZXIudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbIm1vZHVsZS5leHBvcnRzID0gZ2xvYmFsVGhpcy5QaGFzZXI7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eVxuICAsIHByZWZpeCA9ICd+JztcblxuLyoqXG4gKiBDb25zdHJ1Y3RvciB0byBjcmVhdGUgYSBzdG9yYWdlIGZvciBvdXIgYEVFYCBvYmplY3RzLlxuICogQW4gYEV2ZW50c2AgaW5zdGFuY2UgaXMgYSBwbGFpbiBvYmplY3Qgd2hvc2UgcHJvcGVydGllcyBhcmUgZXZlbnQgbmFtZXMuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBFdmVudHMoKSB7fVxuXG4vL1xuLy8gV2UgdHJ5IHRvIG5vdCBpbmhlcml0IGZyb20gYE9iamVjdC5wcm90b3R5cGVgLiBJbiBzb21lIGVuZ2luZXMgY3JlYXRpbmcgYW5cbi8vIGluc3RhbmNlIGluIHRoaXMgd2F5IGlzIGZhc3RlciB0aGFuIGNhbGxpbmcgYE9iamVjdC5jcmVhdGUobnVsbClgIGRpcmVjdGx5LlxuLy8gSWYgYE9iamVjdC5jcmVhdGUobnVsbClgIGlzIG5vdCBzdXBwb3J0ZWQgd2UgcHJlZml4IHRoZSBldmVudCBuYW1lcyB3aXRoIGFcbi8vIGNoYXJhY3RlciB0byBtYWtlIHN1cmUgdGhhdCB0aGUgYnVpbHQtaW4gb2JqZWN0IHByb3BlcnRpZXMgYXJlIG5vdFxuLy8gb3ZlcnJpZGRlbiBvciB1c2VkIGFzIGFuIGF0dGFjayB2ZWN0b3IuXG4vL1xuaWYgKE9iamVjdC5jcmVhdGUpIHtcbiAgRXZlbnRzLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUobnVsbCk7XG5cbiAgLy9cbiAgLy8gVGhpcyBoYWNrIGlzIG5lZWRlZCBiZWNhdXNlIHRoZSBgX19wcm90b19fYCBwcm9wZXJ0eSBpcyBzdGlsbCBpbmhlcml0ZWQgaW5cbiAgLy8gc29tZSBvbGQgYnJvd3NlcnMgbGlrZSBBbmRyb2lkIDQsIGlQaG9uZSA1LjEsIE9wZXJhIDExIGFuZCBTYWZhcmkgNS5cbiAgLy9cbiAgaWYgKCFuZXcgRXZlbnRzKCkuX19wcm90b19fKSBwcmVmaXggPSBmYWxzZTtcbn1cblxuLyoqXG4gKiBSZXByZXNlbnRhdGlvbiBvZiBhIHNpbmdsZSBldmVudCBsaXN0ZW5lci5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBbb25jZT1mYWxzZV0gU3BlY2lmeSBpZiB0aGUgbGlzdGVuZXIgaXMgYSBvbmUtdGltZSBsaXN0ZW5lci5cbiAqIEBjb25zdHJ1Y3RvclxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gRUUoZm4sIGNvbnRleHQsIG9uY2UpIHtcbiAgdGhpcy5mbiA9IGZuO1xuICB0aGlzLmNvbnRleHQgPSBjb250ZXh0O1xuICB0aGlzLm9uY2UgPSBvbmNlIHx8IGZhbHNlO1xufVxuXG4vKipcbiAqIEFkZCBhIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7RXZlbnRFbWl0dGVyfSBlbWl0dGVyIFJlZmVyZW5jZSB0byB0aGUgYEV2ZW50RW1pdHRlcmAgaW5zdGFuY2UuXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IGNvbnRleHQgVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHBhcmFtIHtCb29sZWFufSBvbmNlIFNwZWNpZnkgaWYgdGhlIGxpc3RlbmVyIGlzIGEgb25lLXRpbWUgbGlzdGVuZXIuXG4gKiBAcmV0dXJucyB7RXZlbnRFbWl0dGVyfVxuICogQHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gYWRkTGlzdGVuZXIoZW1pdHRlciwgZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIGlmICh0eXBlb2YgZm4gIT09ICdmdW5jdGlvbicpIHtcbiAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdUaGUgbGlzdGVuZXIgbXVzdCBiZSBhIGZ1bmN0aW9uJyk7XG4gIH1cblxuICB2YXIgbGlzdGVuZXIgPSBuZXcgRUUoZm4sIGNvbnRleHQgfHwgZW1pdHRlciwgb25jZSlcbiAgICAsIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnQ7XG5cbiAgaWYgKCFlbWl0dGVyLl9ldmVudHNbZXZ0XSkgZW1pdHRlci5fZXZlbnRzW2V2dF0gPSBsaXN0ZW5lciwgZW1pdHRlci5fZXZlbnRzQ291bnQrKztcbiAgZWxzZSBpZiAoIWVtaXR0ZXIuX2V2ZW50c1tldnRdLmZuKSBlbWl0dGVyLl9ldmVudHNbZXZ0XS5wdXNoKGxpc3RlbmVyKTtcbiAgZWxzZSBlbWl0dGVyLl9ldmVudHNbZXZ0XSA9IFtlbWl0dGVyLl9ldmVudHNbZXZ0XSwgbGlzdGVuZXJdO1xuXG4gIHJldHVybiBlbWl0dGVyO1xufVxuXG4vKipcbiAqIENsZWFyIGV2ZW50IGJ5IG5hbWUuXG4gKlxuICogQHBhcmFtIHtFdmVudEVtaXR0ZXJ9IGVtaXR0ZXIgUmVmZXJlbmNlIHRvIHRoZSBgRXZlbnRFbWl0dGVyYCBpbnN0YW5jZS5cbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldnQgVGhlIEV2ZW50IG5hbWUuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBjbGVhckV2ZW50KGVtaXR0ZXIsIGV2dCkge1xuICBpZiAoLS1lbWl0dGVyLl9ldmVudHNDb3VudCA9PT0gMCkgZW1pdHRlci5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICBlbHNlIGRlbGV0ZSBlbWl0dGVyLl9ldmVudHNbZXZ0XTtcbn1cblxuLyoqXG4gKiBNaW5pbWFsIGBFdmVudEVtaXR0ZXJgIGludGVyZmFjZSB0aGF0IGlzIG1vbGRlZCBhZ2FpbnN0IHRoZSBOb2RlLmpzXG4gKiBgRXZlbnRFbWl0dGVyYCBpbnRlcmZhY2UuXG4gKlxuICogQGNvbnN0cnVjdG9yXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIEV2ZW50RW1pdHRlcigpIHtcbiAgdGhpcy5fZXZlbnRzID0gbmV3IEV2ZW50cygpO1xuICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG59XG5cbi8qKlxuICogUmV0dXJuIGFuIGFycmF5IGxpc3RpbmcgdGhlIGV2ZW50cyBmb3Igd2hpY2ggdGhlIGVtaXR0ZXIgaGFzIHJlZ2lzdGVyZWRcbiAqIGxpc3RlbmVycy5cbiAqXG4gKiBAcmV0dXJucyB7QXJyYXl9XG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZXZlbnROYW1lcyA9IGZ1bmN0aW9uIGV2ZW50TmFtZXMoKSB7XG4gIHZhciBuYW1lcyA9IFtdXG4gICAgLCBldmVudHNcbiAgICAsIG5hbWU7XG5cbiAgaWYgKHRoaXMuX2V2ZW50c0NvdW50ID09PSAwKSByZXR1cm4gbmFtZXM7XG5cbiAgZm9yIChuYW1lIGluIChldmVudHMgPSB0aGlzLl9ldmVudHMpKSB7XG4gICAgaWYgKGhhcy5jYWxsKGV2ZW50cywgbmFtZSkpIG5hbWVzLnB1c2gocHJlZml4ID8gbmFtZS5zbGljZSgxKSA6IG5hbWUpO1xuICB9XG5cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMpIHtcbiAgICByZXR1cm4gbmFtZXMuY29uY2F0KE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMoZXZlbnRzKSk7XG4gIH1cblxuICByZXR1cm4gbmFtZXM7XG59O1xuXG4vKipcbiAqIFJldHVybiB0aGUgbGlzdGVuZXJzIHJlZ2lzdGVyZWQgZm9yIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge0FycmF5fSBUaGUgcmVnaXN0ZXJlZCBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJzID0gZnVuY3Rpb24gbGlzdGVuZXJzKGV2ZW50KSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50XG4gICAgLCBoYW5kbGVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghaGFuZGxlcnMpIHJldHVybiBbXTtcbiAgaWYgKGhhbmRsZXJzLmZuKSByZXR1cm4gW2hhbmRsZXJzLmZuXTtcblxuICBmb3IgKHZhciBpID0gMCwgbCA9IGhhbmRsZXJzLmxlbmd0aCwgZWUgPSBuZXcgQXJyYXkobCk7IGkgPCBsOyBpKyspIHtcbiAgICBlZVtpXSA9IGhhbmRsZXJzW2ldLmZuO1xuICB9XG5cbiAgcmV0dXJuIGVlO1xufTtcblxuLyoqXG4gKiBSZXR1cm4gdGhlIG51bWJlciBvZiBsaXN0ZW5lcnMgbGlzdGVuaW5nIHRvIGEgZ2l2ZW4gZXZlbnQuXG4gKlxuICogQHBhcmFtIHsoU3RyaW5nfFN5bWJvbCl9IGV2ZW50IFRoZSBldmVudCBuYW1lLlxuICogQHJldHVybnMge051bWJlcn0gVGhlIG51bWJlciBvZiBsaXN0ZW5lcnMuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUubGlzdGVuZXJDb3VudCA9IGZ1bmN0aW9uIGxpc3RlbmVyQ291bnQoZXZlbnQpIHtcbiAgdmFyIGV2dCA9IHByZWZpeCA/IHByZWZpeCArIGV2ZW50IDogZXZlbnRcbiAgICAsIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmICghbGlzdGVuZXJzKSByZXR1cm4gMDtcbiAgaWYgKGxpc3RlbmVycy5mbikgcmV0dXJuIDE7XG4gIHJldHVybiBsaXN0ZW5lcnMubGVuZ3RoO1xufTtcblxuLyoqXG4gKiBDYWxscyBlYWNoIG9mIHRoZSBsaXN0ZW5lcnMgcmVnaXN0ZXJlZCBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gYHRydWVgIGlmIHRoZSBldmVudCBoYWQgbGlzdGVuZXJzLCBlbHNlIGBmYWxzZWAuXG4gKiBAcHVibGljXG4gKi9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuZW1pdCA9IGZ1bmN0aW9uIGVtaXQoZXZlbnQsIGExLCBhMiwgYTMsIGE0LCBhNSkge1xuICB2YXIgZXZ0ID0gcHJlZml4ID8gcHJlZml4ICsgZXZlbnQgOiBldmVudDtcblxuICBpZiAoIXRoaXMuX2V2ZW50c1tldnRdKSByZXR1cm4gZmFsc2U7XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdXG4gICAgLCBsZW4gPSBhcmd1bWVudHMubGVuZ3RoXG4gICAgLCBhcmdzXG4gICAgLCBpO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAobGlzdGVuZXJzLm9uY2UpIHRoaXMucmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGxpc3RlbmVycy5mbiwgdW5kZWZpbmVkLCB0cnVlKTtcblxuICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICBjYXNlIDE6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCksIHRydWU7XG4gICAgICBjYXNlIDI6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEpLCB0cnVlO1xuICAgICAgY2FzZSAzOiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiksIHRydWU7XG4gICAgICBjYXNlIDQ6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMyksIHRydWU7XG4gICAgICBjYXNlIDU6IHJldHVybiBsaXN0ZW5lcnMuZm4uY2FsbChsaXN0ZW5lcnMuY29udGV4dCwgYTEsIGEyLCBhMywgYTQpLCB0cnVlO1xuICAgICAgY2FzZSA2OiByZXR1cm4gbGlzdGVuZXJzLmZuLmNhbGwobGlzdGVuZXJzLmNvbnRleHQsIGExLCBhMiwgYTMsIGE0LCBhNSksIHRydWU7XG4gICAgfVxuXG4gICAgZm9yIChpID0gMSwgYXJncyA9IG5ldyBBcnJheShsZW4gLTEpOyBpIDwgbGVuOyBpKyspIHtcbiAgICAgIGFyZ3NbaSAtIDFdID0gYXJndW1lbnRzW2ldO1xuICAgIH1cblxuICAgIGxpc3RlbmVycy5mbi5hcHBseShsaXN0ZW5lcnMuY29udGV4dCwgYXJncyk7XG4gIH0gZWxzZSB7XG4gICAgdmFyIGxlbmd0aCA9IGxpc3RlbmVycy5sZW5ndGhcbiAgICAgICwgajtcblxuICAgIGZvciAoaSA9IDA7IGkgPCBsZW5ndGg7IGkrKykge1xuICAgICAgaWYgKGxpc3RlbmVyc1tpXS5vbmNlKSB0aGlzLnJlbW92ZUxpc3RlbmVyKGV2ZW50LCBsaXN0ZW5lcnNbaV0uZm4sIHVuZGVmaW5lZCwgdHJ1ZSk7XG5cbiAgICAgIHN3aXRjaCAobGVuKSB7XG4gICAgICAgIGNhc2UgMTogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQpOyBicmVhaztcbiAgICAgICAgY2FzZSAyOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEpOyBicmVhaztcbiAgICAgICAgY2FzZSAzOiBsaXN0ZW5lcnNbaV0uZm4uY2FsbChsaXN0ZW5lcnNbaV0uY29udGV4dCwgYTEsIGEyKTsgYnJlYWs7XG4gICAgICAgIGNhc2UgNDogbGlzdGVuZXJzW2ldLmZuLmNhbGwobGlzdGVuZXJzW2ldLmNvbnRleHQsIGExLCBhMiwgYTMpOyBicmVhaztcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICBpZiAoIWFyZ3MpIGZvciAoaiA9IDEsIGFyZ3MgPSBuZXcgQXJyYXkobGVuIC0xKTsgaiA8IGxlbjsgaisrKSB7XG4gICAgICAgICAgICBhcmdzW2ogLSAxXSA9IGFyZ3VtZW50c1tqXTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBsaXN0ZW5lcnNbaV0uZm4uYXBwbHkobGlzdGVuZXJzW2ldLmNvbnRleHQsIGFyZ3MpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHJldHVybiB0cnVlO1xufTtcblxuLyoqXG4gKiBBZGQgYSBsaXN0ZW5lciBmb3IgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBUaGUgbGlzdGVuZXIgZnVuY3Rpb24uXG4gKiBAcGFyYW0geyp9IFtjb250ZXh0PXRoaXNdIFRoZSBjb250ZXh0IHRvIGludm9rZSB0aGUgbGlzdGVuZXIgd2l0aC5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5vbiA9IGZ1bmN0aW9uIG9uKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCBmYWxzZSk7XG59O1xuXG4vKipcbiAqIEFkZCBhIG9uZS10aW1lIGxpc3RlbmVyIGZvciBhIGdpdmVuIGV2ZW50LlxuICpcbiAqIEBwYXJhbSB7KFN0cmluZ3xTeW1ib2wpfSBldmVudCBUaGUgZXZlbnQgbmFtZS5cbiAqIEBwYXJhbSB7RnVuY3Rpb259IGZuIFRoZSBsaXN0ZW5lciBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gW2NvbnRleHQ9dGhpc10gVGhlIGNvbnRleHQgdG8gaW52b2tlIHRoZSBsaXN0ZW5lciB3aXRoLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uY2UgPSBmdW5jdGlvbiBvbmNlKGV2ZW50LCBmbiwgY29udGV4dCkge1xuICByZXR1cm4gYWRkTGlzdGVuZXIodGhpcywgZXZlbnQsIGZuLCBjb250ZXh0LCB0cnVlKTtcbn07XG5cbi8qKlxuICogUmVtb3ZlIHRoZSBsaXN0ZW5lcnMgb2YgYSBnaXZlbiBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gZXZlbnQgVGhlIGV2ZW50IG5hbWUuXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBmbiBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgbWF0Y2ggdGhpcyBmdW5jdGlvbi5cbiAqIEBwYXJhbSB7Kn0gY29udGV4dCBPbmx5IHJlbW92ZSB0aGUgbGlzdGVuZXJzIHRoYXQgaGF2ZSB0aGlzIGNvbnRleHQuXG4gKiBAcGFyYW0ge0Jvb2xlYW59IG9uY2UgT25seSByZW1vdmUgb25lLXRpbWUgbGlzdGVuZXJzLlxuICogQHJldHVybnMge0V2ZW50RW1pdHRlcn0gYHRoaXNgLlxuICogQHB1YmxpY1xuICovXG5FdmVudEVtaXR0ZXIucHJvdG90eXBlLnJlbW92ZUxpc3RlbmVyID0gZnVuY3Rpb24gcmVtb3ZlTGlzdGVuZXIoZXZlbnQsIGZuLCBjb250ZXh0LCBvbmNlKSB7XG4gIHZhciBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuXG4gIGlmICghdGhpcy5fZXZlbnRzW2V2dF0pIHJldHVybiB0aGlzO1xuICBpZiAoIWZuKSB7XG4gICAgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICAgIHJldHVybiB0aGlzO1xuICB9XG5cbiAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50c1tldnRdO1xuXG4gIGlmIChsaXN0ZW5lcnMuZm4pIHtcbiAgICBpZiAoXG4gICAgICBsaXN0ZW5lcnMuZm4gPT09IGZuICYmXG4gICAgICAoIW9uY2UgfHwgbGlzdGVuZXJzLm9uY2UpICYmXG4gICAgICAoIWNvbnRleHQgfHwgbGlzdGVuZXJzLmNvbnRleHQgPT09IGNvbnRleHQpXG4gICAgKSB7XG4gICAgICBjbGVhckV2ZW50KHRoaXMsIGV2dCk7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGZvciAodmFyIGkgPSAwLCBldmVudHMgPSBbXSwgbGVuZ3RoID0gbGlzdGVuZXJzLmxlbmd0aDsgaSA8IGxlbmd0aDsgaSsrKSB7XG4gICAgICBpZiAoXG4gICAgICAgIGxpc3RlbmVyc1tpXS5mbiAhPT0gZm4gfHxcbiAgICAgICAgKG9uY2UgJiYgIWxpc3RlbmVyc1tpXS5vbmNlKSB8fFxuICAgICAgICAoY29udGV4dCAmJiBsaXN0ZW5lcnNbaV0uY29udGV4dCAhPT0gY29udGV4dClcbiAgICAgICkge1xuICAgICAgICBldmVudHMucHVzaChsaXN0ZW5lcnNbaV0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vXG4gICAgLy8gUmVzZXQgdGhlIGFycmF5LCBvciByZW1vdmUgaXQgY29tcGxldGVseSBpZiB3ZSBoYXZlIG5vIG1vcmUgbGlzdGVuZXJzLlxuICAgIC8vXG4gICAgaWYgKGV2ZW50cy5sZW5ndGgpIHRoaXMuX2V2ZW50c1tldnRdID0gZXZlbnRzLmxlbmd0aCA9PT0gMSA/IGV2ZW50c1swXSA6IGV2ZW50cztcbiAgICBlbHNlIGNsZWFyRXZlbnQodGhpcywgZXZ0KTtcbiAgfVxuXG4gIHJldHVybiB0aGlzO1xufTtcblxuLyoqXG4gKiBSZW1vdmUgYWxsIGxpc3RlbmVycywgb3IgdGhvc2Ugb2YgdGhlIHNwZWNpZmllZCBldmVudC5cbiAqXG4gKiBAcGFyYW0geyhTdHJpbmd8U3ltYm9sKX0gW2V2ZW50XSBUaGUgZXZlbnQgbmFtZS5cbiAqIEByZXR1cm5zIHtFdmVudEVtaXR0ZXJ9IGB0aGlzYC5cbiAqIEBwdWJsaWNcbiAqL1xuRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbiByZW1vdmVBbGxMaXN0ZW5lcnMoZXZlbnQpIHtcbiAgdmFyIGV2dDtcblxuICBpZiAoZXZlbnQpIHtcbiAgICBldnQgPSBwcmVmaXggPyBwcmVmaXggKyBldmVudCA6IGV2ZW50O1xuICAgIGlmICh0aGlzLl9ldmVudHNbZXZ0XSkgY2xlYXJFdmVudCh0aGlzLCBldnQpO1xuICB9IGVsc2Uge1xuICAgIHRoaXMuX2V2ZW50cyA9IG5ldyBFdmVudHMoKTtcbiAgICB0aGlzLl9ldmVudHNDb3VudCA9IDA7XG4gIH1cblxuICByZXR1cm4gdGhpcztcbn07XG5cbi8vXG4vLyBBbGlhcyBtZXRob2RzIG5hbWVzIGJlY2F1c2UgcGVvcGxlIHJvbGwgbGlrZSB0aGF0LlxuLy9cbkV2ZW50RW1pdHRlci5wcm90b3R5cGUub2ZmID0gRXZlbnRFbWl0dGVyLnByb3RvdHlwZS5yZW1vdmVMaXN0ZW5lcjtcbkV2ZW50RW1pdHRlci5wcm90b3R5cGUuYWRkTGlzdGVuZXIgPSBFdmVudEVtaXR0ZXIucHJvdG90eXBlLm9uO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBwcmVmaXguXG4vL1xuRXZlbnRFbWl0dGVyLnByZWZpeGVkID0gcHJlZml4O1xuXG4vL1xuLy8gQWxsb3cgYEV2ZW50RW1pdHRlcmAgdG8gYmUgaW1wb3J0ZWQgYXMgbW9kdWxlIG5hbWVzcGFjZS5cbi8vXG5FdmVudEVtaXR0ZXIuRXZlbnRFbWl0dGVyID0gRXZlbnRFbWl0dGVyO1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBtb2R1bGUuXG4vL1xuaWYgKCd1bmRlZmluZWQnICE9PSB0eXBlb2YgbW9kdWxlKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gRXZlbnRFbWl0dGVyO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEF0bGFzU2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltL0F0bGFzU2ltdWxhdGlvbic7XG5pbXBvcnQgeyBTb3VuZENvbnRyb2xsZXIgfSBmcm9tICcuL2F1ZGlvL1NvdW5kQ29udHJvbGxlcic7XG5pbXBvcnQgeyBBdGxhc1NjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQXRsYXNTY2VuZSc7XG5pbXBvcnQgeyBIdWRDb250cm9sbGVyIH0gZnJvbSAnLi91aS9IdWRDb250cm9sbGVyJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdCgpOiBQcm9taXNlPHZvaWQ+IHtcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gUHJvY2VlZCB3aXRoIGZhbGxiYWNrIGZvbnRzIGlmIGJyb3dzZXIgZGVsYXlzIGZvbnQgbG9hZFxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBBdGxhc1NpbXVsYXRpb24oKTtcbiAgY29uc3Qgc291bmRDdHJsID0gbmV3IFNvdW5kQ29udHJvbGxlcigpO1xuICB2b2lkIHNvdW5kQ3RybC5wcmVsb2FkKCk7XG5cbiAgY29uc3QgYXRsYXNTY2VuZSA9IG5ldyBBdGxhc1NjZW5lKCk7XG4gIGF0bGFzU2NlbmUuYmluZFN5c3RlbXMoc2ltLCBzb3VuZEN0cmwpO1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoe1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMmIyMTE4JyxcbiAgICBzY2FsZToge1xuICAgICAgbW9kZTogUGhhc2VyLlNjYWxlLlJFU0laRSxcbiAgICAgIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgfSxcbiAgICBzY2VuZTogW2F0bGFzU2NlbmVdLFxuICB9KTtcblxuICAvLyBIYW5kbGUgV2ViR0wgY29udGV4dCBsb3NzIGdyYWNlZnVsbHlcbiAgZ2FtZS5jYW52YXM/LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgfSk7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIoc2ltLCBzb3VuZEN0cmwsICgpID0+IHtcbiAgICBjb25zdCBzID0gZ2FtZS5zY2VuZS5nZXRTY2VuZSgnQXRsYXNTY2VuZScpIGFzIEF0bGFzU2NlbmUgfCBudWxsO1xuICAgIHJldHVybiBzICYmIHMuc3lzPy5pc0FjdGl2ZSgpID8gcyA6IG51bGw7XG4gIH0pO1xuXG4gIC8vIEV4cG9zZSBkZXRlcm1pbmlzdGljIHdpbmRvdy5nYW1lIGhhbmRsZSBmb3IgYXV0b21hdGVkIHBsYXl0ZXN0aW5nICYgaW5zcGVjdGlvblxuICB3aW5kb3cuZ2FtZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gc2ltLmdldFNuYXBzaG90KCk7XG4gICAgfSxcbiAgICBzaW0oc2Vjb25kczogbnVtYmVyKSB7XG4gICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGguY2VpbChzZWNvbmRzIC8gMC4xKSk7XG4gICAgICBjb25zdCBkdCA9IHNlY29uZHMgLyBzdGVwcztcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICBzaW0uc3RlcChkdCk7XG4gICAgICB9XG4gICAgICBodWQucmVuZGVyKCk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBzaW0uc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0KCkge1xuICAgICAgc2ltLnN0YXJ0R2FtZSgpO1xuICAgICAgaHVkLnJlbmRlcigpO1xuICAgIH0sXG4gICAgcmVzdGFydCgpIHtcbiAgICAgIHNpbS5yZXNldCgncGxheWluZycpO1xuICAgICAgaHVkLnJlbmRlcigpO1xuICAgIH0sXG4gICAgc2VsZWN0Q2l0eShjaXR5SWQpIHtcbiAgICAgIHNpbS5zZWxlY3RDaXR5KGNpdHlJZCk7XG4gICAgfSxcbiAgICBzZWxlY3RUb29sKHRvb2wpIHtcbiAgICAgIHNpbS5zZWxlY3RUb29sKHRvb2wpO1xuICAgIH0sXG4gICAgYXBwbHlUb29sKHRvb2wsIGNpdHlJZCkge1xuICAgICAgcmV0dXJuIHNpbS5hcHBseVRvb2wodG9vbCwgY2l0eUlkKTtcbiAgICB9LFxuICAgIGNob29zZUV2ZW50KGNob2ljZUluZGV4KSB7XG4gICAgICBzaW0uY2hvb3NlRXZlbnQoY2hvaWNlSW5kZXgpO1xuICAgIH0sXG4gIH07XG59XG5cbnZvaWQgYm9vdCgpO1xuIiwgImltcG9ydCBFdmVudEVtaXR0ZXIgZnJvbSAnLi9pbmRleC5qcydcblxuZXhwb3J0IHsgRXZlbnRFbWl0dGVyIH1cbmV4cG9ydCBkZWZhdWx0IEV2ZW50RW1pdHRlclxuIiwgImltcG9ydCB7IENpdHlJZCwgQ2l0eVN0YXRlLCBIaXN0b3JpY2FsRXZlbnQsIFJvdXRlU3RhdGUsIFRvb2xEZWZpbml0aW9uIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTUFQX1dJRFRIID0gMjA0ODtcbmV4cG9ydCBjb25zdCBNQVBfSEVJR0hUID0gMTAyNDtcbmV4cG9ydCBjb25zdCBTVEFSVF9ZRUFSID0gMTUxNztcbmV4cG9ydCBjb25zdCBFTkRfWUVBUiA9IDE1NTU7XG5leHBvcnQgY29uc3QgVEFSR0VUX1RSRUFUSUVTID0gNTtcbmV4cG9ydCBjb25zdCBUQVJHRVRfUFJFU1NFUyA9IDQ7XG5cbmV4cG9ydCBjb25zdCBUT09MUzogVG9vbERlZmluaXRpb25bXSA9IFtcbiAge1xuICAgIGlkOiAnc2VsZWN0JyxcbiAgICBuYW1lOiAnSW5zcGVjdCcsXG4gICAgc2hvcnROYW1lOiAnSW5zcGVjdCcsXG4gICAgY29zdDogeyBpbms6IDAsIGR1Y2F0czogMCwgaW5mbHVlbmNlOiAwIH0sXG4gICAgaGludDogJ0NsaWNrIG9yIHRhcCBhbnkgY2l0eSB0byBpbnNwZWN0IGl0cyBjb25mZXNzaW9uYWwgYmFsYW5jZSwgbGl0ZXJhY3ksIGFuZCBzdHJ1Y3R1cmVzLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3ByZXNzJyxcbiAgICBuYW1lOiAnUHJpbnRpbmcgUHJlc3MnLFxuICAgIHNob3J0TmFtZTogJ1ByZXNzJyxcbiAgICBjb3N0OiB7IGluazogMTIsIGR1Y2F0czogMjUsIGluZmx1ZW5jZTogMCB9LFxuICAgIGhpbnQ6ICdCdWlsZCBhIFByaW50aW5nIFByZXNzICgyNSBEdWNhdHMsIDEyIEluaykgdG8gcmFkaWF0ZSBwYW1waGxldHMgYWxvbmcgY29ubmVjdGVkIHJvdXRlcyBhbmQgZ2VuZXJhdGUgSW5rLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RyYW5zbGF0aW9uJyxcbiAgICBuYW1lOiAnVHJhbnNsYXRpb24nLFxuICAgIHNob3J0TmFtZTogJ1RyYW5zbGF0ZScsXG4gICAgY29zdDogeyBpbms6IDE4LCBkdWNhdHM6IDIwLCBpbmZsdWVuY2U6IDAgfSxcbiAgICBoaW50OiAnRnVuZCBWZXJuYWN1bGFyIFRyYW5zbGF0aW9uICgyMCBEdWNhdHMsIDE4IEluaykgdG8gYm9vc3QgbGl0ZXJhY3kgYW5kIHNwZWVkIHVwIHJlZ2lvbmFsIHBhbXBobGV0IHNwcmVhZC4nLFxuICB9LFxuICB7XG4gICAgaWQ6ICdkaXNwdXRhdGlvbicsXG4gICAgbmFtZTogJ0Rpc3B1dGF0aW9uJyxcbiAgICBzaG9ydE5hbWU6ICdEZWJhdGUnLFxuICAgIGNvc3Q6IHsgaW5rOiAxMCwgZHVjYXRzOiAxNSwgaW5mbHVlbmNlOiAwIH0sXG4gICAgaGludDogJ0hvc3QgYSBVbml2ZXJzaXR5IERpc3B1dGF0aW9uICgxNSBEdWNhdHMsIDEwIEluaykgdG8gc3dheSBzY2hvbGFycywgcmFpc2UgbGl0ZXJhY3ksIGFuZCBnYWluICsyMiBJbmZsdWVuY2UuJyxcbiAgfSxcbiAge1xuICAgIGlkOiAndW5kZXJncm91bmQnLFxuICAgIG5hbWU6ICdVbmRlcmdyb3VuZCcsXG4gICAgc2hvcnROYW1lOiAnQ292ZXJ0JyxcbiAgICBjb3N0OiB7IGluazogMTQsIGR1Y2F0czogMjgsIGluZmx1ZW5jZTogMCB9LFxuICAgIGhpbnQ6ICdFc3RhYmxpc2ggYW4gVW5kZXJncm91bmQgUHJlc3MgKDI4IER1Y2F0cywgMTQgSW5rKSB0byBicmVhayBSb3lhbCBFbWJhcmdvZXMgYW5kIG1vYmlsaXplIHRvd25zcGVvcGxlLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvbGxlZ2UnLFxuICAgIG5hbWU6ICdDb2xsZWdlIC8gRWRpY3QnLFxuICAgIHNob3J0TmFtZTogJ0NvbGxlZ2UnLFxuICAgIGNvc3Q6IHsgaW5rOiAwLCBkdWNhdHM6IDIyLCBpbmZsdWVuY2U6IDE0IH0sXG4gICAgaGludDogJ0J1aWxkIGEgQ291bnRlci1SZWZvcm1hdGlvbiBDb2xsZWdlICYgRWRpY3QgKDIyIER1Y2F0cywgMTQgSW5mbHVlbmNlKSB0byByZXN0b3JlIENhdGhvbGljIHN0YWJpbGl0eSAoKzE0JSBTdGFiaWxpdHkpLicsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RyZWF0eScsXG4gICAgbmFtZTogJ1BlYWNlIFRyZWF0eScsXG4gICAgc2hvcnROYW1lOiAnVHJlYXR5JyxcbiAgICBjb3N0OiB7IGluazogMCwgZHVjYXRzOiAyMCwgaW5mbHVlbmNlOiAyNCB9LFxuICAgIGhpbnQ6ICdOZWdvdGlhdGUgUGVhY2Ugb2YgQXVnc2J1cmcgKDIwIER1Y2F0cywgMjQgSW5mbHVlbmNlKSB0byBsb2NrIHJlZ2lvbmFsIGJvcmRlcnMgYW5kIHJlc3RvcmUgKzE4JSBTdGFiaWxpdHkuJyxcbiAgfSxcbl07XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsQ2l0aWVzKCk6IFJlY29yZDxDaXR5SWQsIENpdHlTdGF0ZT4ge1xuICByZXR1cm4ge1xuICAgIHdpdHRlbmJlcmc6IHtcbiAgICAgIGlkOiAnd2l0dGVuYmVyZycsXG4gICAgICBuYW1lOiAnV2l0dGVuYmVyZycsXG4gICAgICByZWdpb246ICdFbGVjdG9yYWwgU2F4b255JyxcbiAgICAgIHg6IDEwOTAsXG4gICAgICB5OiAzOTAsXG4gICAgICByZWZvcm1lZFBjdDogNjgsXG4gICAgICBsaXRlcmFjeTogNjIsXG4gICAgICBzdGFiaWxpdHk6IDc0LFxuICAgICAgaGFzUHJlc3M6IHRydWUsXG4gICAgICBoYXNVbmRlcmdyb3VuZDogZmFsc2UsXG4gICAgICBoYXNVbml2ZXJzaXR5OiB0cnVlLFxuICAgICAgaGFzQ29sbGVnZTogZmFsc2UsXG4gICAgICB0cmFuc2xhdGlvbkxldmVsOiAxLFxuICAgICAgdHJlYXR5U2lnbmVkOiBmYWxzZSxcbiAgICAgIHRyZWF0eUNyZWVkOiBudWxsLFxuICAgICAgZW1iYXJnb2VkOiBmYWxzZSxcbiAgICAgIGVtYmFyZ29UaW1lcjogMCxcbiAgICAgIGRpc3B1dGF0aW9uQ29vbGRvd246IDAsXG4gICAgfSxcbiAgICBtYWluejoge1xuICAgICAgaWQ6ICdtYWlueicsXG4gICAgICBuYW1lOiAnTWFpbnonLFxuICAgICAgcmVnaW9uOiAnUmhpbmVsYW5kIEVsZWN0b3JhdGUnLFxuICAgICAgeDogNjg1LFxuICAgICAgeTogNTc1LFxuICAgICAgcmVmb3JtZWRQY3Q6IDI0LFxuICAgICAgbGl0ZXJhY3k6IDY2LFxuICAgICAgc3RhYmlsaXR5OiA4MCxcbiAgICAgIGhhc1ByZXNzOiB0cnVlLFxuICAgICAgaGFzVW5kZXJncm91bmQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogZmFsc2UsXG4gICAgICBoYXNDb2xsZWdlOiBmYWxzZSxcbiAgICAgIHRyYW5zbGF0aW9uTGV2ZWw6IDAsXG4gICAgICB0cmVhdHlTaWduZWQ6IGZhbHNlLFxuICAgICAgdHJlYXR5Q3JlZWQ6IG51bGwsXG4gICAgICBlbWJhcmdvZWQ6IGZhbHNlLFxuICAgICAgZW1iYXJnb1RpbWVyOiAwLFxuICAgICAgZGlzcHV0YXRpb25Db29sZG93bjogMCxcbiAgICB9LFxuICAgIGNvbG9nbmU6IHtcbiAgICAgIGlkOiAnY29sb2duZScsXG4gICAgICBuYW1lOiAnQ29sb2duZScsXG4gICAgICByZWdpb246ICdMb3dlciBSaGluZScsXG4gICAgICB4OiA1NjAsXG4gICAgICB5OiA0NTUsXG4gICAgICByZWZvcm1lZFBjdDogMTYsXG4gICAgICBsaXRlcmFjeTogNTAsXG4gICAgICBzdGFiaWxpdHk6IDg0LFxuICAgICAgaGFzUHJlc3M6IGZhbHNlLFxuICAgICAgaGFzVW5kZXJncm91bmQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogdHJ1ZSxcbiAgICAgIGhhc0NvbGxlZ2U6IGZhbHNlLFxuICAgICAgdHJhbnNsYXRpb25MZXZlbDogMCxcbiAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICB0cmVhdHlDcmVlZDogbnVsbCxcbiAgICAgIGVtYmFyZ29lZDogZmFsc2UsXG4gICAgICBlbWJhcmdvVGltZXI6IDAsXG4gICAgICBkaXNwdXRhdGlvbkNvb2xkb3duOiAwLFxuICAgIH0sXG4gICAgbnVyZW1iZXJnOiB7XG4gICAgICBpZDogJ251cmVtYmVyZycsXG4gICAgICBuYW1lOiAnTnVyZW1iZXJnJyxcbiAgICAgIHJlZ2lvbjogJ0ltcGVyaWFsIEZyZWUgQ2l0eScsXG4gICAgICB4OiA5NjUsXG4gICAgICB5OiA2MDAsXG4gICAgICByZWZvcm1lZFBjdDogNDgsXG4gICAgICBsaXRlcmFjeTogNTYsXG4gICAgICBzdGFiaWxpdHk6IDc2LFxuICAgICAgaGFzUHJlc3M6IGZhbHNlLFxuICAgICAgaGFzVW5kZXJncm91bmQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogZmFsc2UsXG4gICAgICBoYXNDb2xsZWdlOiBmYWxzZSxcbiAgICAgIHRyYW5zbGF0aW9uTGV2ZWw6IDAsXG4gICAgICB0cmVhdHlTaWduZWQ6IGZhbHNlLFxuICAgICAgdHJlYXR5Q3JlZWQ6IG51bGwsXG4gICAgICBlbWJhcmdvZWQ6IGZhbHNlLFxuICAgICAgZW1iYXJnb1RpbWVyOiAwLFxuICAgICAgZGlzcHV0YXRpb25Db29sZG93bjogMCxcbiAgICB9LFxuICAgIGF1Z3NidXJnOiB7XG4gICAgICBpZDogJ2F1Z3NidXJnJyxcbiAgICAgIG5hbWU6ICdBdWdzYnVyZycsXG4gICAgICByZWdpb246ICdTd2FiaWFuIERpZXQgSHViJyxcbiAgICAgIHg6IDkyMCxcbiAgICAgIHk6IDc1NSxcbiAgICAgIHJlZm9ybWVkUGN0OiA0MixcbiAgICAgIGxpdGVyYWN5OiA1NCxcbiAgICAgIHN0YWJpbGl0eTogNzIsXG4gICAgICBoYXNQcmVzczogZmFsc2UsXG4gICAgICBoYXNVbmRlcmdyb3VuZDogZmFsc2UsXG4gICAgICBoYXNVbml2ZXJzaXR5OiBmYWxzZSxcbiAgICAgIGhhc0NvbGxlZ2U6IGZhbHNlLFxuICAgICAgdHJhbnNsYXRpb25MZXZlbDogMCxcbiAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICB0cmVhdHlDcmVlZDogbnVsbCxcbiAgICAgIGVtYmFyZ29lZDogZmFsc2UsXG4gICAgICBlbWJhcmdvVGltZXI6IDAsXG4gICAgICBkaXNwdXRhdGlvbkNvb2xkb3duOiAwLFxuICAgIH0sXG4gICAgc3RyYXNib3VyZzoge1xuICAgICAgaWQ6ICdzdHJhc2JvdXJnJyxcbiAgICAgIG5hbWU6ICdTdHJhc2JvdXJnJyxcbiAgICAgIHJlZ2lvbjogJ1VwcGVyIFJoaW5lJyxcbiAgICAgIHg6IDYxNSxcbiAgICAgIHk6IDcwMCxcbiAgICAgIHJlZm9ybWVkUGN0OiA0NSxcbiAgICAgIGxpdGVyYWN5OiA1OCxcbiAgICAgIHN0YWJpbGl0eTogNzYsXG4gICAgICBoYXNQcmVzczogZmFsc2UsXG4gICAgICBoYXNVbmRlcmdyb3VuZDogZmFsc2UsXG4gICAgICBoYXNVbml2ZXJzaXR5OiBmYWxzZSxcbiAgICAgIGhhc0NvbGxlZ2U6IGZhbHNlLFxuICAgICAgdHJhbnNsYXRpb25MZXZlbDogMCxcbiAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICB0cmVhdHlDcmVlZDogbnVsbCxcbiAgICAgIGVtYmFyZ29lZDogZmFsc2UsXG4gICAgICBlbWJhcmdvVGltZXI6IDAsXG4gICAgICBkaXNwdXRhdGlvbkNvb2xkb3duOiAwLFxuICAgIH0sXG4gICAgYmFzZWw6IHtcbiAgICAgIGlkOiAnYmFzZWwnLFxuICAgICAgbmFtZTogJ0Jhc2VsJyxcbiAgICAgIHJlZ2lvbjogJ1N3aXNzIENvbmZlZGVyYWN5JyxcbiAgICAgIHg6IDY0NSxcbiAgICAgIHk6IDgyNSxcbiAgICAgIHJlZm9ybWVkUGN0OiA1MixcbiAgICAgIGxpdGVyYWN5OiA2MCxcbiAgICAgIHN0YWJpbGl0eTogODAsXG4gICAgICBoYXNQcmVzczogZmFsc2UsXG4gICAgICBoYXNVbmRlcmdyb3VuZDogZmFsc2UsXG4gICAgICBoYXNVbml2ZXJzaXR5OiB0cnVlLFxuICAgICAgaGFzQ29sbGVnZTogZmFsc2UsXG4gICAgICB0cmFuc2xhdGlvbkxldmVsOiAwLFxuICAgICAgdHJlYXR5U2lnbmVkOiBmYWxzZSxcbiAgICAgIHRyZWF0eUNyZWVkOiBudWxsLFxuICAgICAgZW1iYXJnb2VkOiBmYWxzZSxcbiAgICAgIGVtYmFyZ29UaW1lcjogMCxcbiAgICAgIGRpc3B1dGF0aW9uQ29vbGRvd246IDAsXG4gICAgfSxcbiAgICBnZW5ldmE6IHtcbiAgICAgIGlkOiAnZ2VuZXZhJyxcbiAgICAgIG5hbWU6ICdHZW5ldmEnLFxuICAgICAgcmVnaW9uOiAnQWxwaW5lIENyb3Nzcm9hZHMnLFxuICAgICAgeDogNDUwLFxuICAgICAgeTogODcwLFxuICAgICAgcmVmb3JtZWRQY3Q6IDU1LFxuICAgICAgbGl0ZXJhY3k6IDQ4LFxuICAgICAgc3RhYmlsaXR5OiA3NSxcbiAgICAgIGhhc1ByZXNzOiBmYWxzZSxcbiAgICAgIGhhc1VuZGVyZ3JvdW5kOiBmYWxzZSxcbiAgICAgIGhhc1VuaXZlcnNpdHk6IGZhbHNlLFxuICAgICAgaGFzQ29sbGVnZTogZmFsc2UsXG4gICAgICB0cmFuc2xhdGlvbkxldmVsOiAwLFxuICAgICAgdHJlYXR5U2lnbmVkOiBmYWxzZSxcbiAgICAgIHRyZWF0eUNyZWVkOiBudWxsLFxuICAgICAgZW1iYXJnb2VkOiBmYWxzZSxcbiAgICAgIGVtYmFyZ29UaW1lcjogMCxcbiAgICAgIGRpc3B1dGF0aW9uQ29vbGRvd246IDAsXG4gICAgfSxcbiAgICBwcmFndWU6IHtcbiAgICAgIGlkOiAncHJhZ3VlJyxcbiAgICAgIG5hbWU6ICdQcmFndWUnLFxuICAgICAgcmVnaW9uOiAnS2luZ2RvbSBvZiBCb2hlbWlhJyxcbiAgICAgIHg6IDEyNzUsXG4gICAgICB5OiA1NTUsXG4gICAgICByZWZvcm1lZFBjdDogMzgsXG4gICAgICBsaXRlcmFjeTogNTAsXG4gICAgICBzdGFiaWxpdHk6IDcyLFxuICAgICAgaGFzUHJlc3M6IGZhbHNlLFxuICAgICAgaGFzVW5kZXJncm91bmQ6IGZhbHNlLFxuICAgICAgaGFzVW5pdmVyc2l0eTogdHJ1ZSxcbiAgICAgIGhhc0NvbGxlZ2U6IGZhbHNlLFxuICAgICAgdHJhbnNsYXRpb25MZXZlbDogMCxcbiAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICB0cmVhdHlDcmVlZDogbnVsbCxcbiAgICAgIGVtYmFyZ29lZDogZmFsc2UsXG4gICAgICBlbWJhcmdvVGltZXI6IDAsXG4gICAgICBkaXNwdXRhdGlvbkNvb2xkb3duOiAwLFxuICAgIH0sXG4gICAgdmllbm5hOiB7XG4gICAgICBpZDogJ3ZpZW5uYScsXG4gICAgICBuYW1lOiAnVmllbm5hJyxcbiAgICAgIHJlZ2lvbjogJ0hhYnNidXJnIEFyY2hkdWNoeScsXG4gICAgICB4OiAxNDgwLFxuICAgICAgeTogNzUwLFxuICAgICAgcmVmb3JtZWRQY3Q6IDE0LFxuICAgICAgbGl0ZXJhY3k6IDQ4LFxuICAgICAgc3RhYmlsaXR5OiA4NixcbiAgICAgIGhhc1ByZXNzOiBmYWxzZSxcbiAgICAgIGhhc1VuZGVyZ3JvdW5kOiBmYWxzZSxcbiAgICAgIGhhc1VuaXZlcnNpdHk6IHRydWUsXG4gICAgICBoYXNDb2xsZWdlOiB0cnVlLFxuICAgICAgdHJhbnNsYXRpb25MZXZlbDogMCxcbiAgICAgIHRyZWF0eVNpZ25lZDogZmFsc2UsXG4gICAgICB0cmVhdHlDcmVlZDogbnVsbCxcbiAgICAgIGVtYmFyZ29lZDogZmFsc2UsXG4gICAgICBlbWJhcmdvVGltZXI6IDAsXG4gICAgICBkaXNwdXRhdGlvbkNvb2xkb3duOiAwLFxuICAgIH0sXG4gIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVJbml0aWFsUm91dGVzKCk6IFJvdXRlU3RhdGVbXSB7XG4gIHJldHVybiBbXG4gICAgeyBpZDogJ3IxJywgZnJvbTogJ2NvbG9nbmUnLCB0bzogJ21haW56JywgbmFtZTogJ0xvd2VyIFJoaW5lIFJpdmVyJywgZW1iYXJnb2VkOiBmYWxzZSwgZW1iYXJnb1RpbWVyOiAwIH0sXG4gICAgeyBpZDogJ3IyJywgZnJvbTogJ21haW56JywgdG86ICdzdHJhc2JvdXJnJywgbmFtZTogJ1VwcGVyIFJoaW5lIFdhdGVyd2F5JywgZW1iYXJnb2VkOiBmYWxzZSwgZW1iYXJnb1RpbWVyOiAwIH0sXG4gICAgeyBpZDogJ3IzJywgZnJvbTogJ3N0cmFzYm91cmcnLCB0bzogJ2Jhc2VsJywgbmFtZTogJ0Fsc2FjZSBQcmludCBSb2FkJywgZW1iYXJnb2VkOiBmYWxzZSwgZW1iYXJnb1RpbWVyOiAwIH0sXG4gICAgeyBpZDogJ3I0JywgZnJvbTogJ2Jhc2VsJywgdG86ICdnZW5ldmEnLCBuYW1lOiAnU3dpc3MgQWxwaW5lIFRyYWlsJywgZW1iYXJnb2VkOiBmYWxzZSwgZW1iYXJnb1RpbWVyOiAwIH0sXG4gICAgeyBpZDogJ3I1JywgZnJvbTogJ21haW56JywgdG86ICdudXJlbWJlcmcnLCBuYW1lOiAnRnJhbmNvbmlhbiBUcmFkZXdheScsIGVtYmFyZ29lZDogZmFsc2UsIGVtYmFyZ29UaW1lcjogMCB9LFxuICAgIHsgaWQ6ICdyNicsIGZyb206ICd3aXR0ZW5iZXJnJywgdG86ICdudXJlbWJlcmcnLCBuYW1lOiAnU2F4b255LUZyYW5jb25pYSBSb2FkJywgZW1iYXJnb2VkOiBmYWxzZSwgZW1iYXJnb1RpbWVyOiAwIH0sXG4gICAgeyBpZDogJ3I3JywgZnJvbTogJ3dpdHRlbmJlcmcnLCB0bzogJ3ByYWd1ZScsIG5hbWU6ICdFbGJlIFJpdmVyIENvcnJpZG9yJywgZW1iYXJnb2VkOiBmYWxzZSwgZW1iYXJnb1RpbWVyOiAwIH0sXG4gICAgeyBpZDogJ3I4JywgZnJvbTogJ251cmVtYmVyZycsIHRvOiAnYXVnc2J1cmcnLCBuYW1lOiAnSW1wZXJpYWwgRGlldCBIaWdod2F5JywgZW1iYXJnb2VkOiBmYWxzZSwgZW1iYXJnb1RpbWVyOiAwIH0sXG4gICAgeyBpZDogJ3I5JywgZnJvbTogJ251cmVtYmVyZycsIHRvOiAncHJhZ3VlJywgbmFtZTogJ0JvaGVtaWFuIEZvcmVzdCBQYXNzJywgZW1iYXJnb2VkOiBmYWxzZSwgZW1iYXJnb1RpbWVyOiAwIH0sXG4gICAgeyBpZDogJ3IxMCcsIGZyb206ICdzdHJhc2JvdXJnJywgdG86ICdhdWdzYnVyZycsIG5hbWU6ICdTd2FiaWFuIFBvc3QgUm91dGUnLCBlbWJhcmdvZWQ6IGZhbHNlLCBlbWJhcmdvVGltZXI6IDAgfSxcbiAgICB7IGlkOiAncjExJywgZnJvbTogJ2Jhc2VsJywgdG86ICdhdWdzYnVyZycsIG5hbWU6ICdMYWtlIENvbnN0YW5jZSBUcmFjaycsIGVtYmFyZ29lZDogZmFsc2UsIGVtYmFyZ29UaW1lcjogMCB9LFxuICAgIHsgaWQ6ICdyMTInLCBmcm9tOiAnYXVnc2J1cmcnLCB0bzogJ3ZpZW5uYScsIG5hbWU6ICdEYW51YmUgSW1wZXJpYWwgUm91dGUnLCBlbWJhcmdvZWQ6IGZhbHNlLCBlbWJhcmdvVGltZXI6IDAgfSxcbiAgICB7IGlkOiAncjEzJywgZnJvbTogJ3ByYWd1ZScsIHRvOiAndmllbm5hJywgbmFtZTogJ01vcmF2aWFuIENvdXJpZXIgUm9hZCcsIGVtYmFyZ29lZDogZmFsc2UsIGVtYmFyZ29UaW1lcjogMCB9LFxuICAgIHsgaWQ6ICdyMTQnLCBmcm9tOiAnY29sb2duZScsIHRvOiAnd2l0dGVuYmVyZycsIG5hbWU6ICdOb3J0aGVybiBIYW5zZWF0aWMgUm9hZCcsIGVtYmFyZ29lZDogZmFsc2UsIGVtYmFyZ29UaW1lcjogMCB9LFxuICBdO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlSGlzdG9yaWNhbEV2ZW50cygpOiBIaXN0b3JpY2FsRXZlbnRbXSB7XG4gIHJldHVybiBbXG4gICAge1xuICAgICAgaWQ6ICd3aXR0ZW5iZXJnX3NwYXJrJyxcbiAgICAgIHllYXI6IDE1MTksXG4gICAgICB0aXRsZTogJ1RoZSBXaXR0ZW5iZXJnIFBhbXBobGV0IFN1cmdlJyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnU2hvcnQgdmVybmFjdWxhciBicm9hZHNoZWV0cyBwcmludGVkIGluIFdpdHRlbmJlcmcgYXJlIGJlaW5nIHJlcHJpbnRlZCBpbiBmcmVlIGNpdGllcyB3aXRoaW4gd2Vla3MsIHNwYXJraW5nIGRlYmF0ZXMgaW4gdGF2ZXJucyBhbmQgdG93biBoYWxscy4nLFxuICAgICAgY2hvaWNlczogW1xuICAgICAgICB7XG4gICAgICAgICAgbGFiZWw6ICdTdWJzaWRpemUgVmVybmFjdWxhciBQcmludCBSdW5zJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnKzI0IEluaywgKzEyJSBMaXRlcmFjeSBpbiBXaXR0ZW5iZXJnICYgTnVyZW1iZXJnLCBzbGlnaHQgc3RhYmlsaXR5IGRpcCAoLTQlKScsXG4gICAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICAgIGN0eC5pbmsgKz0gMjQ7XG4gICAgICAgICAgICBjdHguY2l0aWVzLndpdHRlbmJlcmcubGl0ZXJhY3kgPSBNYXRoLm1pbigxMDAsIGN0eC5jaXRpZXMud2l0dGVuYmVyZy5saXRlcmFjeSArIDEyKTtcbiAgICAgICAgICAgIGN0eC5jaXRpZXMubnVyZW1iZXJnLmxpdGVyYWN5ID0gTWF0aC5taW4oMTAwLCBjdHguY2l0aWVzLm51cmVtYmVyZy5saXRlcmFjeSArIDEyKTtcbiAgICAgICAgICAgIGN0eC5jaXRpZXMubnVyZW1iZXJnLnJlZm9ybWVkUGN0ID0gTWF0aC5taW4oOTUsIGN0eC5jaXRpZXMubnVyZW1iZXJnLnJlZm9ybWVkUGN0ICsgMTApO1xuICAgICAgICAgICAgY3R4LmNpdGllcy5udXJlbWJlcmcuc3RhYmlsaXR5ID0gTWF0aC5tYXgoMjAsIGN0eC5jaXRpZXMubnVyZW1iZXJnLnN0YWJpbGl0eSAtIDQpO1xuICAgICAgICAgICAgY3R4LmFkZExvZygnVmVybmFjdWxhciBicm9hZHNoZWV0cyBzdXJnZSBhY3Jvc3MgU2F4b255IGFuZCBGcmFuY29uaWEuJywgJ2luZm8nKTtcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbGFiZWw6ICdQZXRpdGlvbiBFbGVjdG9yYWwgTWVkaWF0b3JzJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnKzE4IEluZmx1ZW5jZSwgKzglIFN0YWJpbGl0eSBpbiBNYWlueiAmIEF1Z3NidXJnJyxcbiAgICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgICAgY3R4LmluZmx1ZW5jZSArPSAxODtcbiAgICAgICAgICAgIGN0eC5jaXRpZXMubWFpbnouc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCBjdHguY2l0aWVzLm1haW56LnN0YWJpbGl0eSArIDgpO1xuICAgICAgICAgICAgY3R4LmNpdGllcy5hdWdzYnVyZy5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIGN0eC5jaXRpZXMuYXVnc2J1cmcuc3RhYmlsaXR5ICsgOCk7XG4gICAgICAgICAgICBjdHguYWRkTG9nKCdFbGVjdG9yYWwgZW52b3lzIHVyZ2UgbWVhc3VyZWQgc2Nob2xhcmx5IGRlYmF0ZS4nLCAndHJlYXR5Jyk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2RpZXRfb2Zfd29ybXMnLFxuICAgICAgeWVhcjogMTUyMSxcbiAgICAgIHRpdGxlOiAnSW1wZXJpYWwgRWRpY3QgYXQgdGhlIERpZXQgb2YgV29ybXMnLFxuICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICdBbiBJbXBlcmlhbCBhc3NlbWJseSBkZWNsYXJlcyByZWZvcm1pc3QgYnJvYWRzaGVldHMgYmFubmVkIGFjcm9zcyByb3lhbCByb2FkcywgYXV0aG9yaXppbmcgbWFnaXN0cmF0ZXMgdG8gc2VpemUgcHJlc3NlcyBhbG9uZyB0aGUgUmhpbmUuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGxhYmVsOiAnQ29tcGx5IHdpdGggSW1wZXJpYWwgQ2Vuc29yc2hpcCcsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJyszMCBEdWNhdHMsICsxMCUgU3RhYmlsaXR5LCBidXQgYSBSb3lhbCBFbWJhcmdvIHN0cmlrZXMgTWFpbnonLFxuICAgICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgICBjdHguZHVjYXRzICs9IDMwO1xuICAgICAgICAgICAgT2JqZWN0LnZhbHVlcyhjdHguY2l0aWVzKS5mb3JFYWNoKChjKSA9PiB7XG4gICAgICAgICAgICAgIGMuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCBjLnN0YWJpbGl0eSArIDYpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBjdHguaW1wb3NlRW1iYXJnbygnbWFpbnonKTtcbiAgICAgICAgICAgIGN0eC5hZGRMb2coJ0RpZXQgb2YgV29ybXMgZWRpY3QgZW5mb3JjZWQ7IGltcGVyaWFsIGVtYmFyZ28gaGl0cyB0aGUgUmhpbmUuJywgJ2FsZXJ0Jyk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGxhYmVsOiAnU2hpZWxkIEluZGVwZW5kZW50IFByaW50IEd1aWxkcycsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJysyMiBJbmssICsxNSBJbmZsdWVuY2UsIGJ1dCAtOCUgU3RhYmlsaXR5IGluIEltcGVyaWFsIGNpdGllcycsXG4gICAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICAgIGN0eC5pbmsgKz0gMjI7XG4gICAgICAgICAgICBjdHguaW5mbHVlbmNlICs9IDE1O1xuICAgICAgICAgICAgY3R4LmNpdGllcy5tYWluei5zdGFiaWxpdHkgPSBNYXRoLm1heCgxNSwgY3R4LmNpdGllcy5tYWluei5zdGFiaWxpdHkgLSA4KTtcbiAgICAgICAgICAgIGN0eC5jaXRpZXMuYXVnc2J1cmcuc3RhYmlsaXR5ID0gTWF0aC5tYXgoMTUsIGN0eC5jaXRpZXMuYXVnc2J1cmcuc3RhYmlsaXR5IC0gOCk7XG4gICAgICAgICAgICBjdHguYWRkTG9nKCdQcmluY2VzIHNoZWx0ZXIgaW5kZXBlbmRlbnQgcHJpbnQgc2hvcHMgZGVzcGl0ZSBpbXBlcmlhbCBkZWNyZWVzLicsICdpbmZvJyk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ3BlYXNhbnRzX3dhcicsXG4gICAgICB5ZWFyOiAxNTI1LFxuICAgICAgdGl0bGU6ICdQZWFzYW50c1x1MjAxOSBXYXIgVW5yZXN0JyxcbiAgICAgIGRlc2NyaXB0aW9uOlxuICAgICAgICAnUnVyYWwgdXByaXNpbmdzIHN3ZWVwIFN3YWJpYSBhbmQgdGhlIFVwcGVyIFJoaW5lIGFzIHBhbXBobGV0cyBvbiBjaXZpYyByaWdodHMgZnVlbCBkZW1hbmRzIGZvciB0YXggcmVsaWVmIGFuZCBsb2NhbCByZWZvcm0uJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGxhYmVsOiAnSXNzdWUgQ2l2aWMgUGVhY2UgQnJvYWRzaGVldHMnLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICctMTUgSW5rLCArMTIlIFN0YWJpbGl0eSBhY3Jvc3MgU3dhYmlhICYgUmhpbmUgY2l0aWVzJyxcbiAgICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgICAgY3R4LmluayA9IE1hdGgubWF4KDAsIGN0eC5pbmsgLSAxNSk7XG4gICAgICAgICAgICAoWydhdWdzYnVyZycsICdzdHJhc2JvdXJnJywgJ2Jhc2VsJywgJ251cmVtYmVyZyddIGFzIENpdHlJZFtdKS5mb3JFYWNoKChpZCkgPT4ge1xuICAgICAgICAgICAgICBjdHguY2l0aWVzW2lkXS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIGN0eC5jaXRpZXNbaWRdLnN0YWJpbGl0eSArIDEyKTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgY3R4LmFkZExvZygnQ2l2aWMgcGVhY2UgcGFtcGhsZXRzIGNhbG0gdW5yZXN0IGFjcm9zcyBTd2FiaWEgYW5kIHRoZSBSaGluZS4nLCAndHJlYXR5Jyk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGxhYmVsOiAnRnVuZCBUb3duIENvdW5jaWxzIHRvIE1lZGlhdGUnLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICctMjAgRHVjYXRzLCArMjAgSW5mbHVlbmNlLCArOCUgU3RhYmlsaXR5IGV2ZXJ5d2hlcmUnLFxuICAgICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgICBjdHguZHVjYXRzID0gTWF0aC5tYXgoMCwgY3R4LmR1Y2F0cyAtIDIwKTtcbiAgICAgICAgICAgIGN0eC5pbmZsdWVuY2UgKz0gMjA7XG4gICAgICAgICAgICBPYmplY3QudmFsdWVzKGN0eC5jaXRpZXMpLmZvckVhY2goKGMpID0+IHtcbiAgICAgICAgICAgICAgYy5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIGMuc3RhYmlsaXR5ICsgOCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGN0eC5hZGRMb2coJ1Rvd24gY291bmNpbHMgYnJva2VyIGxvY2FsIHRydWNlcyBkdXJpbmcgdGhlIDE1MjUgdW5yZXN0LicsICd0cmVhdHknKTtcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICB9LFxuICAgIHtcbiAgICAgIGlkOiAnYXVnc2J1cmdfY29uZmVzc2lvbicsXG4gICAgICB5ZWFyOiAxNTMwLFxuICAgICAgdGl0bGU6ICdUaGUgQXVnc2J1cmcgQ29uZmVzc2lvbicsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ1JlZm9ybWVkIHByaW5jZXMgcHJlc2VudCBhIGZvcm1hbCBzdW1tYXJ5IG9mIGJlbGllZnMgYXQgQXVnc2J1cmcsIHNlZWtpbmcgbGVnYWwgcmVjb2duaXRpb24gYWxvbmdzaWRlIENhdGhvbGljIHRlcnJpdG9yaWVzIHdpdGhpbiB0aGUgRW1waXJlLicsXG4gICAgICBjaG9pY2VzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBsYWJlbDogJ0Rpc3RyaWJ1dGUgTXVsdGlsaW5ndWFsIENvcGllcycsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJysyNCBJbmZsdWVuY2UsICsxMCUgTGl0ZXJhY3kgaW4gQXVnc2J1cmcsIFN0cmFzYm91cmcgJiBQcmFndWUnLFxuICAgICAgICAgIGFwcGx5OiAoY3R4KSA9PiB7XG4gICAgICAgICAgICBjdHguaW5mbHVlbmNlICs9IDI0O1xuICAgICAgICAgICAgKFsnYXVnc2J1cmcnLCAnc3RyYXNib3VyZycsICdwcmFndWUnXSBhcyBDaXR5SWRbXSkuZm9yRWFjaCgoaWQpID0+IHtcbiAgICAgICAgICAgICAgY3R4LmNpdGllc1tpZF0ubGl0ZXJhY3kgPSBNYXRoLm1pbigxMDAsIGN0eC5jaXRpZXNbaWRdLmxpdGVyYWN5ICsgMTApO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgICAgICBjdHguYWRkTG9nKCdQcmludGVkIHN1bW1hcmllcyBvZiB0aGUgQXVnc2J1cmcgQ29uZmVzc2lvbiBjaXJjdWxhdGUgd2lkZWx5LicsICdpbmZvJyk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGxhYmVsOiAnRHJhZnQgRWFybHkgUmVnaW9uYWwgQ29tcHJvbWlzZXMnLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICcrMjUgRHVjYXRzLCArMTAlIFN0YWJpbGl0eSwgUGVhY2UgVHJlYXRpZXMgY29zdCA2IGxlc3MgSW5mbHVlbmNlJyxcbiAgICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgICAgY3R4LmR1Y2F0cyArPSAyNTtcbiAgICAgICAgICAgIGN0eC5zZXRUcmVhdHlEaXNjb3VudCg2KTtcbiAgICAgICAgICAgIE9iamVjdC52YWx1ZXMoY3R4LmNpdGllcykuZm9yRWFjaCgoYykgPT4ge1xuICAgICAgICAgICAgICBjLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgYy5zdGFiaWxpdHkgKyA2KTtcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgY3R4LmFkZExvZygnSW1wZXJpYWwganVyaXN0cyBkcmFmdCBlYXJseSBmcmFtZXdvcmtzIGZvciByZWdpb25hbCBwZWFjZSB0cmVhdGllcy4nLCAndHJlYXR5Jyk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgICB7XG4gICAgICBpZDogJ2NvdW5jaWxfb2ZfdHJlbnQnLFxuICAgICAgeWVhcjogMTU0NSxcbiAgICAgIHRpdGxlOiAnVGhlIENvdW5jaWwgb2YgVHJlbnQgQ29udmVuZXMnLFxuICAgICAgZGVzY3JpcHRpb246XG4gICAgICAgICdDYXRob2xpYyByZWZvcm1lcnMgbGF1bmNoIHRoZSBDb3VudGVyLVJlZm9ybWF0aW9uLCBlc3RhYmxpc2hpbmcgc2Nob2xhcmx5IGNvbGxlZ2VzLCBjbGFyaWZ5aW5nIGRvY3RyaW5lLCBhbmQgY3VyYmluZyBjbGVyaWNhbCBhYnVzZXMuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGxhYmVsOiAnQ2hhcnRlciBDb3VudGVyLVJlZm9ybWF0aW9uIENvbGxlZ2VzJyxcbiAgICAgICAgICBlZmZlY3RUZXh0OiAnRnJlZSBDb2xsZWdlIGluIENvbG9nbmUgJiBQcmFndWUsICsxMiUgU3RhYmlsaXR5IGluIENhdGhvbGljIGNpdGllcycsXG4gICAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICAgIGN0eC5jaXRpZXMuY29sb2duZS5oYXNDb2xsZWdlID0gdHJ1ZTtcbiAgICAgICAgICAgIGN0eC5jaXRpZXMucHJhZ3VlLmhhc0NvbGxlZ2UgPSB0cnVlO1xuICAgICAgICAgICAgKFsnY29sb2duZScsICdwcmFndWUnLCAndmllbm5hJywgJ21haW56J10gYXMgQ2l0eUlkW10pLmZvckVhY2goKGlkKSA9PiB7XG4gICAgICAgICAgICAgIGN0eC5jaXRpZXNbaWRdLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgY3R4LmNpdGllc1tpZF0uc3RhYmlsaXR5ICsgMTIpO1xuICAgICAgICAgICAgICBpZiAoIWN0eC5jaXRpZXNbaWRdLnRyZWF0eVNpZ25lZCkge1xuICAgICAgICAgICAgICAgIGN0eC5jaXRpZXNbaWRdLnJlZm9ybWVkUGN0ID0gTWF0aC5tYXgoNSwgY3R4LmNpdGllc1tpZF0ucmVmb3JtZWRQY3QgLSAxMCk7XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgICAgY3R4LmFkZExvZygnQ291bmNpbCBvZiBUcmVudCBjaGFydGVycyBuZXcgY29sbGVnZXMgaW4gQ29sb2duZSBhbmQgUHJhZ3VlLicsICd0cmVhdHknKTtcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbGFiZWw6ICdGb2N1cyBvbiBEaXBsb21hdGljIEVudm95cycsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJyszMCBJbmZsdWVuY2UsICsyMCBEdWNhdHMsIGNsZWFycyBhY3RpdmUgZW1iYXJnb2VzJyxcbiAgICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgICAgY3R4LmluZmx1ZW5jZSArPSAzMDtcbiAgICAgICAgICAgIGN0eC5kdWNhdHMgKz0gMjA7XG4gICAgICAgICAgICBjdHguY2xlYXJBbGxFbWJhcmdvZXMoKTtcbiAgICAgICAgICAgIGN0eC5hZGRMb2coJ0Vudm95cyBsaWZ0IHRyYWRlIGJsb2NrYWRlcyB0byBwcmVwYXJlIGZvciBhIGNvbnRpbmVudGFsIHNldHRsZW1lbnQuJywgJ3RyZWF0eScpO1xuICAgICAgICAgIH0sXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgIH0sXG4gICAge1xuICAgICAgaWQ6ICdwcmluY2VzX2VtYmFyZ28nLFxuICAgICAgeWVhcjogMTU1MSxcbiAgICAgIHRpdGxlOiAnUml2YWwgUHJpbmNlcyBCbG9ja2FkZSBUcmFkZScsXG4gICAgICBkZXNjcmlwdGlvbjpcbiAgICAgICAgJ1JpdmFsIGNvYWxpdGlvbnMgdGlnaHRlbiB0cmFkZSBlbWJhcmdvZXMgYWxvbmcgQ2VudHJhbCBFdXJvcGVhbiByb2FkcyBhcyBkaXBsb21hdHMgcmFjZSB0byBmaW5hbGl6ZSB0aGUgUGVhY2Ugb2YgQXVnc2J1cmcuJyxcbiAgICAgIGNob2ljZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIGxhYmVsOiAnU3BvbnNvciBDbGFuZGVzdGluZSBDb3VyaWVycycsXG4gICAgICAgICAgZWZmZWN0VGV4dDogJy0yMCBEdWNhdHMsIGNsZWFycyBhbGwgYWN0aXZlIEVtYmFyZ29lcywgKzIwIEluaycsXG4gICAgICAgICAgYXBwbHk6IChjdHgpID0+IHtcbiAgICAgICAgICAgIGN0eC5kdWNhdHMgPSBNYXRoLm1heCgwLCBjdHguZHVjYXRzIC0gMjApO1xuICAgICAgICAgICAgY3R4LmluayArPSAyMDtcbiAgICAgICAgICAgIGN0eC5jbGVhckFsbEVtYmFyZ29lcygpO1xuICAgICAgICAgICAgY3R4LmFkZExvZygnVW5kZXJncm91bmQgY291cmllcnMgcmVvcGVuIHByaW50IGNvcnJpZG9ycyBhY3Jvc3MgQ2VudHJhbCBFdXJvcGUuJywgJ2luZm8nKTtcbiAgICAgICAgICB9LFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgbGFiZWw6ICdTdW1tb24gdGhlIFBlYWNlIG9mIEF1Z3NidXJnIERpZXQnLFxuICAgICAgICAgIGVmZmVjdFRleHQ6ICcrMjggSW5mbHVlbmNlLCArMTAlIFN0YWJpbGl0eSwgUGVhY2UgVHJlYXRpZXMgY29zdCA4IGxlc3MgSW5mbHVlbmNlJyxcbiAgICAgICAgICBhcHBseTogKGN0eCkgPT4ge1xuICAgICAgICAgICAgY3R4LmluZmx1ZW5jZSArPSAyODtcbiAgICAgICAgICAgIGN0eC5zZXRUcmVhdHlEaXNjb3VudCg4KTtcbiAgICAgICAgICAgIE9iamVjdC52YWx1ZXMoY3R4LmNpdGllcykuZm9yRWFjaCgoYykgPT4ge1xuICAgICAgICAgICAgICBjLnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgYy5zdGFiaWxpdHkgKyAxMCk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgICAgIGN0eC5hZGRMb2coJ0RlbGVnYXRlcyBnYXRoZXIgaW4gQXVnc2J1cmcgdG8gc2VhbCByZWdpb25hbCBjb25mZXNzaW9uYWwgYm9yZGVycy4nLCAndHJlYXR5Jyk7XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgfSxcbiAgXTtcbn1cbiIsICJpbXBvcnQgRXZlbnRFbWl0dGVyIGZyb20gJ2V2ZW50ZW1pdHRlcjMnO1xuaW1wb3J0IHtcbiAgQWN0aW9uRmVlZGJhY2ssXG4gIEF0bGFzU25hcHNob3QsXG4gIENpdHlJZCxcbiAgQ2l0eVN0YXRlLFxuICBIaXN0b3JpY2FsRXZlbnQsXG4gIExvZ0VudHJ5LFxuICBQYW1waGxldFBhY2tldCxcbiAgUm91dGVTdGF0ZSxcbiAgU2NyZWVuTW9kZSxcbiAgU2ltdWxhdGlvbkNvbnRleHQsXG4gIFRvb2xJZCxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHtcbiAgY3JlYXRlSGlzdG9yaWNhbEV2ZW50cyxcbiAgY3JlYXRlSW5pdGlhbENpdGllcyxcbiAgY3JlYXRlSW5pdGlhbFJvdXRlcyxcbiAgRU5EX1lFQVIsXG4gIFNUQVJUX1lFQVIsXG4gIFRBUkdFVF9QUkVTU0VTLFxuICBUQVJHRVRfVFJFQVRJRVMsXG4gIFRPT0xTLFxufSBmcm9tICcuLi9kYXRhL2F0bGFzRGF0YSc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgU2ltRXZlbnRzIHtcbiAgc3RhdGVDaGFuZ2VkOiAoKSA9PiB2b2lkO1xuICBmZWVkYmFjazogKGZiOiBBY3Rpb25GZWVkYmFjaykgPT4gdm9pZDtcbiAgZXZlbnRUcmlnZ2VyZWQ6IChldjogSGlzdG9yaWNhbEV2ZW50KSA9PiB2b2lkO1xuICBlbWJhcmdvVHJpZ2dlcmVkOiAobGFiZWw6IHN0cmluZykgPT4gdm9pZDtcbiAgcGFja2V0QXJyaXZlZDogKGNpdHlJZDogQ2l0eUlkLCBjcmVlZDogJ2NhdGhvbGljJyB8ICdyZWZvcm1lZCcpID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBBdGxhc1NpbXVsYXRpb24gZXh0ZW5kcyBFdmVudEVtaXR0ZXI8U2ltRXZlbnRzPiB7XG4gIHB1YmxpYyBzY3JlZW46IFNjcmVlbk1vZGUgPSAndGl0bGUnO1xuICBwdWJsaWMgeWVhciA9IFNUQVJUX1lFQVI7XG4gIHB1YmxpYyBwYXVzZWQgPSBmYWxzZTtcbiAgcHVibGljIHNwZWVkOiAxIHwgMiA9IDE7XG5cbiAgcHVibGljIGluayA9IDQyO1xuICBwdWJsaWMgZHVjYXRzID0gMTAwO1xuICBwdWJsaWMgaW5mbHVlbmNlID0gMzg7XG4gIHB1YmxpYyB0cmVhdHlEaXNjb3VudCA9IDA7XG5cbiAgcHVibGljIGNpdGllczogUmVjb3JkPENpdHlJZCwgQ2l0eVN0YXRlPiA9IGNyZWF0ZUluaXRpYWxDaXRpZXMoKTtcbiAgcHVibGljIHJvdXRlczogUm91dGVTdGF0ZVtdID0gY3JlYXRlSW5pdGlhbFJvdXRlcygpO1xuICBwdWJsaWMgcGFja2V0czogUGFtcGhsZXRQYWNrZXRbXSA9IFtdO1xuICBwdWJsaWMgbG9nczogTG9nRW50cnlbXSA9IFtdO1xuXG4gIHB1YmxpYyBzZWxlY3RlZENpdHk6IENpdHlJZCA9ICd3aXR0ZW5iZXJnJztcbiAgcHVibGljIHNlbGVjdGVkVG9vbDogVG9vbElkID0gJ3ByZXNzJztcblxuICBwdWJsaWMgYWN0aXZlRXZlbnQ6IEhpc3RvcmljYWxFdmVudCB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgdmljdG9yeSA9IGZhbHNlO1xuICBwdWJsaWMgZW5kUmVhc29uID0gJyc7XG5cbiAgcHJpdmF0ZSBldmVudHNRdWV1ZTogSGlzdG9yaWNhbEV2ZW50W10gPSBbXTtcbiAgcHJpdmF0ZSBmaXJlZEV2ZW50SWRzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIHByaXZhdGUgbmV4dFBhY2tldElkID0gMTtcbiAgcHJpdmF0ZSBwYWNrZXRFbWl0VGltZXIgPSAwO1xuICBwcml2YXRlIGVjb25vbXlUaW1lciA9IDA7XG4gIHByaXZhdGUgZW1iYXJnb0N5Y2xlVGltZXIgPSAxNDtcbiAgcHJpdmF0ZSBhbWJpZW50VGl0bGVUaW1lciA9IDA7XG4gIHByaXZhdGUgcm5nU3RhdGUgPSAxNTE3MDE7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoKTtcbiAgICB0aGlzLnJlc2V0KCd0aXRsZScpO1xuICB9XG5cbiAgcHJpdmF0ZSBuZXh0UmFuZCgpOiBudW1iZXIge1xuICAgIHRoaXMucm5nU3RhdGUgPSAodGhpcy5ybmdTdGF0ZSAqIDE2NjQ1MjUgKyAxMDEzOTA0MjIzKSA+Pj4gMDtcbiAgICByZXR1cm4gdGhpcy5ybmdTdGF0ZSAvIDB4ZmZmZmZmZmY7XG4gIH1cblxuICBwdWJsaWMgcmVzZXQodGFyZ2V0U2NyZWVuOiBTY3JlZW5Nb2RlID0gJ3BsYXlpbmcnKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW4gPSB0YXJnZXRTY3JlZW47XG4gICAgdGhpcy55ZWFyID0gU1RBUlRfWUVBUjtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMuc3BlZWQgPSAxO1xuICAgIHRoaXMuaW5rID0gNDI7XG4gICAgdGhpcy5kdWNhdHMgPSAxMDA7XG4gICAgdGhpcy5pbmZsdWVuY2UgPSAzODtcbiAgICB0aGlzLnRyZWF0eURpc2NvdW50ID0gMDtcbiAgICB0aGlzLmNpdGllcyA9IGNyZWF0ZUluaXRpYWxDaXRpZXMoKTtcbiAgICB0aGlzLnJvdXRlcyA9IGNyZWF0ZUluaXRpYWxSb3V0ZXMoKTtcbiAgICB0aGlzLnBhY2tldHMgPSBbXTtcbiAgICB0aGlzLmxvZ3MgPSBbXG4gICAgICB7XG4gICAgICAgIHllYXI6IDE1MTcsXG4gICAgICAgIHRleHQ6ICdQcmVzc2VzIGluIFdpdHRlbmJlcmcgYW5kIE1haW56IGh1bSBhcyB2ZXJuYWN1bGFyIGJyb2Fkc2hlZXRzIGVudGVyIENlbnRyYWwgRXVyb3BlLicsXG4gICAgICAgIGtpbmQ6ICdpbmZvJyxcbiAgICAgIH0sXG4gICAgXTtcbiAgICB0aGlzLnNlbGVjdGVkQ2l0eSA9ICd3aXR0ZW5iZXJnJztcbiAgICB0aGlzLnNlbGVjdGVkVG9vbCA9ICdwcmVzcyc7XG4gICAgdGhpcy5hY3RpdmVFdmVudCA9IG51bGw7XG4gICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgdGhpcy5lbmRSZWFzb24gPSAnJztcbiAgICB0aGlzLmV2ZW50c1F1ZXVlID0gY3JlYXRlSGlzdG9yaWNhbEV2ZW50cygpO1xuICAgIHRoaXMuZmlyZWRFdmVudElkcy5jbGVhcigpO1xuICAgIHRoaXMucGFja2V0RW1pdFRpbWVyID0gMC42O1xuICAgIHRoaXMuZWNvbm9teVRpbWVyID0gMDtcbiAgICB0aGlzLmVtYmFyZ29DeWNsZVRpbWVyID0gMTU7XG4gICAgdGhpcy5hbWJpZW50VGl0bGVUaW1lciA9IDA7XG4gICAgdGhpcy5ybmdTdGF0ZSA9IDE1MTcwMTtcblxuICAgIC8vIFNwYXduIDIgaW5pdGlhbCBwYW1waGxldHMgc28gdGhlIGxpdmUgYXRsYXMgaW1tZWRpYXRlbHkgbG9va3MgYWxpdmVcbiAgICB0aGlzLnNwYXduUGFja2V0KCd3aXR0ZW5iZXJnJywgJ251cmVtYmVyZycsICdyZWZvcm1lZCcsIDQsIGZhbHNlKTtcbiAgICB0aGlzLnNwYXduUGFja2V0KCdtYWlueicsICdzdHJhc2JvdXJnJywgJ2NhdGhvbGljJywgMywgZmFsc2UpO1xuXG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydEdhbWUoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMucmVzZXQoJ3BsYXlpbmcnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc2V0UGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHA7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRTcGVlZChzOiAxIHwgMik6IHZvaWQge1xuICAgIHRoaXMuc3BlZWQgPSBzO1xuICAgIHRoaXMucGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RDaXR5KGNpdHlJZDogQ2l0eUlkKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmNpdGllc1tjaXR5SWRdKSByZXR1cm47XG4gICAgdGhpcy5zZWxlY3RlZENpdHkgPSBjaXR5SWQ7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzZWxlY3RUb29sKHRvb2w6IFRvb2xJZCk6IHZvaWQge1xuICAgIHRoaXMuc2VsZWN0ZWRUb29sID0gdG9vbDtcbiAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICB9XG5cbiAgcHVibGljIGdldEVmZmVjdGl2ZUNvc3QodG9vbDogVG9vbElkKTogeyBpbms6IG51bWJlcjsgZHVjYXRzOiBudW1iZXI7IGluZmx1ZW5jZTogbnVtYmVyIH0ge1xuICAgIGNvbnN0IGRlZiA9IFRPT0xTLmZpbmQoKHQpID0+IHQuaWQgPT09IHRvb2wpO1xuICAgIGlmICghZGVmKSByZXR1cm4geyBpbms6IDAsIGR1Y2F0czogMCwgaW5mbHVlbmNlOiAwIH07XG4gICAgY29uc3QgaW5mbHVlbmNlID1cbiAgICAgIHRvb2wgPT09ICd0cmVhdHknID8gTWF0aC5tYXgoOCwgZGVmLmNvc3QuaW5mbHVlbmNlIC0gdGhpcy50cmVhdHlEaXNjb3VudCkgOiBkZWYuY29zdC5pbmZsdWVuY2U7XG4gICAgcmV0dXJuIHsgaW5rOiBkZWYuY29zdC5pbmssIGR1Y2F0czogZGVmLmNvc3QuZHVjYXRzLCBpbmZsdWVuY2UgfTtcbiAgfVxuXG4gIHB1YmxpYyBjYW5BZmZvcmQodG9vbDogVG9vbElkKTogYm9vbGVhbiB7XG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0RWZmZWN0aXZlQ29zdCh0b29sKTtcbiAgICByZXR1cm4gdGhpcy5pbmsgPj0gY29zdC5pbmsgJiYgdGhpcy5kdWNhdHMgPj0gY29zdC5kdWNhdHMgJiYgdGhpcy5pbmZsdWVuY2UgPj0gY29zdC5pbmZsdWVuY2U7XG4gIH1cblxuICBwdWJsaWMgYWRkTG9nKHRleHQ6IHN0cmluZywga2luZDogJ2luZm8nIHwgJ2FsZXJ0JyB8ICd0cmVhdHknID0gJ2luZm8nKTogdm9pZCB7XG4gICAgdGhpcy5sb2dzLnVuc2hpZnQoeyB5ZWFyOiBNYXRoLmZsb29yKHRoaXMueWVhciksIHRleHQsIGtpbmQgfSk7XG4gICAgaWYgKHRoaXMubG9ncy5sZW5ndGggPiAxOCkgdGhpcy5sb2dzLnBvcCgpO1xuICB9XG5cbiAgcHVibGljIGFwcGx5VG9vbCh0b29sOiBUb29sSWQsIGNpdHlJZDogQ2l0eUlkKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5hY3RpdmVFdmVudCkgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGNpdHkgPSB0aGlzLmNpdGllc1tjaXR5SWRdO1xuICAgIGlmICghY2l0eSkgcmV0dXJuIGZhbHNlO1xuICAgIHRoaXMuc2VsZWN0ZWRDaXR5ID0gY2l0eUlkO1xuXG4gICAgaWYgKHRvb2wgPT09ICdzZWxlY3QnKSB7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuXG4gICAgY29uc3QgY29zdCA9IHRoaXMuZ2V0RWZmZWN0aXZlQ29zdCh0b29sKTtcbiAgICBpZiAoIXRoaXMuY2FuQWZmb3JkKHRvb2wpKSB7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywge1xuICAgICAgICBjaXR5SWQsXG4gICAgICAgIHRleHQ6ICdOZWVkIG1vcmUgcmVzb3VyY2VzJyxcbiAgICAgICAgY29sb3I6ICcjOWUyYTJiJyxcbiAgICAgICAgc2Z4OiAndWlfY2xpY2snLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmVtaXQoJ3N0YXRlQ2hhbmdlZCcpO1xuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGlmICh0b29sID09PSAncHJlc3MnKSB7XG4gICAgICBpZiAoY2l0eS5oYXNQcmVzcykge1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgeyBjaXR5SWQsIHRleHQ6ICdQcmVzcyBhbHJlYWR5IGFjdGl2ZScsIGNvbG9yOiAnIzdkNWEzOCcsIHNmeDogJ3VpX2NsaWNrJyB9KTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5zcGVuZChjb3N0KTtcbiAgICAgIGNpdHkuaGFzUHJlc3MgPSB0cnVlO1xuICAgICAgY2l0eS5saXRlcmFjeSA9IE1hdGgubWluKDEwMCwgY2l0eS5saXRlcmFjeSArIDEwKTtcbiAgICAgIHRoaXMuYWRkTG9nKGBQcmludGluZyBQcmVzcyBlc3RhYmxpc2hlZCBpbiAke2NpdHkubmFtZX0uYCwgJ2luZm8nKTtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IGNpdHlJZCwgdGV4dDogJytQcmludGluZyBQcmVzcycsIGNvbG9yOiAnIzFmNWM2YicsIHNmeDogJ3ByZXNzX3RodW1wJyB9KTtcbiAgICAgIHRoaXMuZW1pdFBhbXBobGV0c0Zyb20oY2l0eSwgZmFsc2UpO1xuICAgIH0gZWxzZSBpZiAodG9vbCA9PT0gJ3RyYW5zbGF0aW9uJykge1xuICAgICAgaWYgKGNpdHkudHJhbnNsYXRpb25MZXZlbCA+PSAyKSB7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IGNpdHlJZCwgdGV4dDogJ01heCB0cmFuc2xhdGlvbiB0aWVyJywgY29sb3I6ICcjN2Q1YTM4Jywgc2Z4OiAndWlfY2xpY2snIH0pO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLnNwZW5kKGNvc3QpO1xuICAgICAgY2l0eS50cmFuc2xhdGlvbkxldmVsICs9IDE7XG4gICAgICBjaXR5LmxpdGVyYWN5ID0gTWF0aC5taW4oMTAwLCBjaXR5LmxpdGVyYWN5ICsgMjApO1xuICAgICAgaWYgKCFjaXR5LnRyZWF0eVNpZ25lZCkge1xuICAgICAgICBjaXR5LnJlZm9ybWVkUGN0ID0gTWF0aC5taW4oOTYsIGNpdHkucmVmb3JtZWRQY3QgKyAxMik7XG4gICAgICB9XG4gICAgICB0aGlzLmFkZExvZyhgVmVybmFjdWxhciB0cmFuc2xhdGlvbiBmdW5kZWQgaW4gJHtjaXR5Lm5hbWV9IChMaXRlcmFjeSAke01hdGgucm91bmQoY2l0eS5saXRlcmFjeSl9JSkuYCwgJ2luZm8nKTtcbiAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IGNpdHlJZCwgdGV4dDogJytWZXJuYWN1bGFyIEVkaXRpb24nLCBjb2xvcjogJyMyYjdiOGUnLCBzZng6ICdwYXBlcl9ydXN0bGUnIH0pO1xuICAgICAgdGhpcy5lbWl0UGFtcGhsZXRzRnJvbShjaXR5LCBmYWxzZSk7XG4gICAgfSBlbHNlIGlmICh0b29sID09PSAnZGlzcHV0YXRpb24nKSB7XG4gICAgICBpZiAoY2l0eS5kaXNwdXRhdGlvbkNvb2xkb3duID4gMCkge1xuICAgICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgeyBjaXR5SWQsIHRleHQ6ICdEZWJhdGUgY29vbGluZyBkb3duJywgY29sb3I6ICcjN2Q1YTM4Jywgc2Z4OiAndWlfY2xpY2snIH0pO1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgICB9XG4gICAgICB0aGlzLnNwZW5kKGNvc3QpO1xuICAgICAgY2l0eS5oYXNVbml2ZXJzaXR5ID0gdHJ1ZTtcbiAgICAgIGNpdHkuZGlzcHV0YXRpb25Db29sZG93biA9IDc7XG4gICAgICBjaXR5LmxpdGVyYWN5ID0gTWF0aC5taW4oMTAwLCBjaXR5LmxpdGVyYWN5ICsgOCk7XG4gICAgICB0aGlzLmluZmx1ZW5jZSArPSAyMjtcbiAgICAgIGlmICghY2l0eS50cmVhdHlTaWduZWQpIHtcbiAgICAgICAgLy8gRGlzcHV0YXRpb24gcmVpbmZvcmNlcyB0aGUgc3Ryb25nZXIgbG9jYWwgc2Nob2xhcmx5IGN1cnJlbnRcbiAgICAgICAgY29uc3QgZGVsdGEgPSBjaXR5LnJlZm9ybWVkUGN0ID49IDQ1ID8gMTAgOiAtODtcbiAgICAgICAgY2l0eS5yZWZvcm1lZFBjdCA9IE1hdGgubWF4KDUsIE1hdGgubWluKDk1LCBjaXR5LnJlZm9ybWVkUGN0ICsgZGVsdGEpKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuYWRkTG9nKGBVbml2ZXJzaXR5IERpc3B1dGF0aW9uIGluICR7Y2l0eS5uYW1lfSBlYXJucyArMjIgSW5mbHVlbmNlLmAsICdpbmZvJyk7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgeyBjaXR5SWQsIHRleHQ6ICcrMjIgSW5mbHVlbmNlJywgY29sb3I6ICcjMmM2ZTQ5Jywgc2Z4OiAnZGViYXRlX2NoaW1lJyB9KTtcbiAgICB9IGVsc2UgaWYgKHRvb2wgPT09ICd1bmRlcmdyb3VuZCcpIHtcbiAgICAgIGNvbnN0IGFmZmVjdGVkUm91dGVzID0gdGhpcy5yb3V0ZXMuZmlsdGVyKChyKSA9PiAoci5mcm9tID09PSBjaXR5SWQgfHwgci50byA9PT0gY2l0eUlkKSAmJiByLmVtYmFyZ29lZCk7XG4gICAgICBpZiAoY2l0eS5oYXNVbmRlcmdyb3VuZCAmJiAhY2l0eS5lbWJhcmdvZWQgJiYgYWZmZWN0ZWRSb3V0ZXMubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IGNpdHlJZCwgdGV4dDogJ0NvdmVydCBwcmVzcyBhbHJlYWR5IGFjdGl2ZScsIGNvbG9yOiAnIzdkNWEzOCcsIHNmeDogJ3VpX2NsaWNrJyB9KTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5zcGVuZChjb3N0KTtcbiAgICAgIGNpdHkuaGFzVW5kZXJncm91bmQgPSB0cnVlO1xuICAgICAgY29uc3QgYnJva2VFbWJhcmdvID0gY2l0eS5lbWJhcmdvZWQgfHwgYWZmZWN0ZWRSb3V0ZXMubGVuZ3RoID4gMDtcbiAgICAgIGNpdHkuZW1iYXJnb2VkID0gZmFsc2U7XG4gICAgICBjaXR5LmVtYmFyZ29UaW1lciA9IDA7XG4gICAgICBhZmZlY3RlZFJvdXRlcy5mb3JFYWNoKChyKSA9PiB7XG4gICAgICAgIHIuZW1iYXJnb2VkID0gZmFsc2U7XG4gICAgICAgIHIuZW1iYXJnb1RpbWVyID0gMDtcbiAgICAgIH0pO1xuICAgICAgY2l0eS5zdGFiaWxpdHkgPSBNYXRoLm1heCgxNSwgY2l0eS5zdGFiaWxpdHkgLSA0KTtcbiAgICAgIHRoaXMuYWRkTG9nKFxuICAgICAgICBicm9rZUVtYmFyZ29cbiAgICAgICAgICA/IGBVbmRlcmdyb3VuZCBwcmVzcyBpbiAke2NpdHkubmFtZX0gYnJlYWtzIHRoZSBSb3lhbCBFbWJhcmdvIWBcbiAgICAgICAgICA6IGBVbmRlcmdyb3VuZCBwcmVzcyAmIHRvd25zcGVvcGxlIG1vYmlsaXplZCBpbiAke2NpdHkubmFtZX0uYCxcbiAgICAgICAgJ2luZm8nXG4gICAgICApO1xuICAgICAgdGhpcy5lbWl0KCdmZWVkYmFjaycsIHtcbiAgICAgICAgY2l0eUlkLFxuICAgICAgICB0ZXh0OiBicm9rZUVtYmFyZ28gPyAnRW1iYXJnbyBCcm9rZW4hJyA6ICcrVW5kZXJncm91bmQgUHJlc3MnLFxuICAgICAgICBjb2xvcjogJyMyYjdiOGUnLFxuICAgICAgICBzZng6ICdpbmtfc3RhbXAnLFxuICAgICAgfSk7XG4gICAgICB0aGlzLmVtaXRQYW1waGxldHNGcm9tKGNpdHksIHRydWUpO1xuICAgIH0gZWxzZSBpZiAodG9vbCA9PT0gJ2NvbGxlZ2UnKSB7XG4gICAgICBpZiAoY2l0eS5oYXNDb2xsZWdlICYmIGNpdHkuc3RhYmlsaXR5ID49IDk1KSB7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IGNpdHlJZCwgdGV4dDogJ0NvbGxlZ2UgYWxyZWFkeSBmb3J0aWZpZWQnLCBjb2xvcjogJyM3ZDVhMzgnLCBzZng6ICd1aV9jbGljaycgfSk7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3BlbmQoY29zdCk7XG4gICAgICBjaXR5Lmhhc0NvbGxlZ2UgPSB0cnVlO1xuICAgICAgY2l0eS5zdGFiaWxpdHkgPSBNYXRoLm1pbigxMDAsIGNpdHkuc3RhYmlsaXR5ICsgMTUpO1xuICAgICAgaWYgKCFjaXR5LnRyZWF0eVNpZ25lZCkge1xuICAgICAgICBjaXR5LnJlZm9ybWVkUGN0ID0gTWF0aC5tYXgoNiwgY2l0eS5yZWZvcm1lZFBjdCAtIDIwKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuYWRkTG9nKGBDb3VudGVyLVJlZm9ybWF0aW9uIENvbGxlZ2UgJiBFZGljdCBzdGFiaWxpemVzICR7Y2l0eS5uYW1lfS5gLCAndHJlYXR5Jyk7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgeyBjaXR5SWQsIHRleHQ6ICcrQ29sbGVnZSAmIFN0YWJpbGl0eScsIGNvbG9yOiAnIzllMmEyYicsIHNmeDogJ2lua19zdGFtcCcgfSk7XG4gICAgfSBlbHNlIGlmICh0b29sID09PSAndHJlYXR5Jykge1xuICAgICAgaWYgKGNpdHkudHJlYXR5U2lnbmVkKSB7XG4gICAgICAgIHRoaXMuZW1pdCgnZmVlZGJhY2snLCB7IGNpdHlJZCwgdGV4dDogJ1RyZWF0eSBhbHJlYWR5IHNlYWxlZCcsIGNvbG9yOiAnIzJjNmU0OScsIHNmeDogJ3VpX2NsaWNrJyB9KTtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5zcGVuZChjb3N0KTtcbiAgICAgIGNpdHkudHJlYXR5U2lnbmVkID0gdHJ1ZTtcbiAgICAgIGNpdHkudHJlYXR5Q3JlZWQgPSBjaXR5LnJlZm9ybWVkUGN0ID49IDUwID8gJ3JlZm9ybWVkJyA6ICdjYXRob2xpYyc7XG4gICAgICBjaXR5LnJlZm9ybWVkUGN0ID0gY2l0eS50cmVhdHlDcmVlZCA9PT0gJ3JlZm9ybWVkJyA/IE1hdGgubWF4KDcyLCBjaXR5LnJlZm9ybWVkUGN0KSA6IE1hdGgubWluKDI4LCBjaXR5LnJlZm9ybWVkUGN0KTtcbiAgICAgIGNpdHkuc3RhYmlsaXR5ID0gTWF0aC5taW4oMTAwLCBjaXR5LnN0YWJpbGl0eSArIDIwKTtcbiAgICAgIGNpdHkuZW1iYXJnb2VkID0gZmFsc2U7XG4gICAgICBjaXR5LmVtYmFyZ29UaW1lciA9IDA7XG4gICAgICB0aGlzLnJvdXRlcy5mb3JFYWNoKChyKSA9PiB7XG4gICAgICAgIGlmIChyLmZyb20gPT09IGNpdHlJZCB8fCByLnRvID09PSBjaXR5SWQpIHtcbiAgICAgICAgICByLmVtYmFyZ29lZCA9IGZhbHNlO1xuICAgICAgICAgIHIuZW1iYXJnb1RpbWVyID0gMDtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgICB0aGlzLmFkZExvZyhcbiAgICAgICAgYFBlYWNlIG9mIEF1Z3NidXJnIHRyZWF0eSBzZWFsZWQgaW4gJHtjaXR5Lm5hbWV9ICgke2NpdHkudHJlYXR5Q3JlZWQgPT09ICdyZWZvcm1lZCcgPyAnUmVmb3JtZWQnIDogJ0NhdGhvbGljJ30gc2V0dGxlbWVudCkuYCxcbiAgICAgICAgJ3RyZWF0eSdcbiAgICAgICk7XG4gICAgICB0aGlzLmVtaXQoJ2ZlZWRiYWNrJywgeyBjaXR5SWQsIHRleHQ6ICdUcmVhdHkgU2VhbGVkIScsIGNvbG9yOiAnIzJjNmU0OScsIHNmeDogJ3RyZWF0eV9zZWFsJyB9KTtcbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIHNwZW5kKGNvc3Q6IHsgaW5rOiBudW1iZXI7IGR1Y2F0czogbnVtYmVyOyBpbmZsdWVuY2U6IG51bWJlciB9KTogdm9pZCB7XG4gICAgdGhpcy5pbmsgPSBNYXRoLm1heCgwLCB0aGlzLmluayAtIGNvc3QuaW5rKTtcbiAgICB0aGlzLmR1Y2F0cyA9IE1hdGgubWF4KDAsIHRoaXMuZHVjYXRzIC0gY29zdC5kdWNhdHMpO1xuICAgIHRoaXMuaW5mbHVlbmNlID0gTWF0aC5tYXgoMCwgdGhpcy5pbmZsdWVuY2UgLSBjb3N0LmluZmx1ZW5jZSk7XG4gIH1cblxuICBwdWJsaWMgY2hvb3NlRXZlbnQoY2hvaWNlSW5kZXg6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5hY3RpdmVFdmVudCkgcmV0dXJuO1xuICAgIGNvbnN0IGNob2ljZSA9IHRoaXMuYWN0aXZlRXZlbnQuY2hvaWNlc1tjaG9pY2VJbmRleF07XG4gICAgaWYgKCFjaG9pY2UpIHJldHVybjtcblxuICAgIGNvbnN0IGN0eDogU2ltdWxhdGlvbkNvbnRleHQgPSB7XG4gICAgICBjaXRpZXM6IHRoaXMuY2l0aWVzLFxuICAgICAgcm91dGVzOiB0aGlzLnJvdXRlcyxcbiAgICAgIGluazogdGhpcy5pbmssXG4gICAgICBkdWNhdHM6IHRoaXMuZHVjYXRzLFxuICAgICAgaW5mbHVlbmNlOiB0aGlzLmluZmx1ZW5jZSxcbiAgICAgIGFkZExvZzogKHRleHQsIGtpbmQpID0+IHRoaXMuYWRkTG9nKHRleHQsIGtpbmQpLFxuICAgICAgaW1wb3NlRW1iYXJnbzogKHByZWZlcnJlZENpdHkpID0+IHRoaXMuaW1wb3NlRW1iYXJnbyhwcmVmZXJyZWRDaXR5KSxcbiAgICAgIGNsZWFyQWxsRW1iYXJnb2VzOiAoKSA9PiB0aGlzLmNsZWFyQWxsRW1iYXJnb2VzKCksXG4gICAgICBzZXRUcmVhdHlEaXNjb3VudDogKGFtb3VudCkgPT4ge1xuICAgICAgICB0aGlzLnRyZWF0eURpc2NvdW50ID0gTWF0aC5tYXgodGhpcy50cmVhdHlEaXNjb3VudCwgYW1vdW50KTtcbiAgICAgIH0sXG4gICAgfTtcblxuICAgIGNob2ljZS5hcHBseShjdHgpO1xuICAgIHRoaXMuaW5rID0gY3R4LmluaztcbiAgICB0aGlzLmR1Y2F0cyA9IGN0eC5kdWNhdHM7XG4gICAgdGhpcy5pbmZsdWVuY2UgPSBjdHguaW5mbHVlbmNlO1xuICAgIHRoaXMuYWN0aXZlRXZlbnQgPSBudWxsO1xuICAgIHRoaXMuY2hlY2tFbmRDb25kaXRpb25zKCk7XG4gICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgfVxuXG4gIHB1YmxpYyBzdGVwKGR0U2Vjb25kczogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgY2xhbXBlZER0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oZHRTZWNvbmRzLCAwLjI1KSk7XG5cbiAgICAvLyBLZWVwIHN1YnRsZSBwYW1waGxldHMgZHJpZnRpbmcgb24gdGhlIHRpdGxlIHNjcmVlbiBzbyB0aGUgbGl2ZSBtYXAgZmVlbHMgYWxpdmVcbiAgICBpZiAodGhpcy5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMudXBkYXRlUGFja2V0cyhjbGFtcGVkRHQgKiAwLjY1LCBmYWxzZSk7XG4gICAgICB0aGlzLmFtYmllbnRUaXRsZVRpbWVyICs9IGNsYW1wZWREdDtcbiAgICAgIGlmICh0aGlzLmFtYmllbnRUaXRsZVRpbWVyID49IDIuMikge1xuICAgICAgICB0aGlzLmFtYmllbnRUaXRsZVRpbWVyID0gMDtcbiAgICAgICAgY29uc3Qgcm91dGUgPSB0aGlzLnJvdXRlc1tNYXRoLmZsb29yKHRoaXMubmV4dFJhbmQoKSAqIHRoaXMucm91dGVzLmxlbmd0aCldO1xuICAgICAgICBpZiAocm91dGUpIHtcbiAgICAgICAgICBjb25zdCBmb3J3YXJkID0gdGhpcy5uZXh0UmFuZCgpID4gMC41O1xuICAgICAgICAgIHRoaXMuc3Bhd25QYWNrZXQoXG4gICAgICAgICAgICBmb3J3YXJkID8gcm91dGUuZnJvbSA6IHJvdXRlLnRvLFxuICAgICAgICAgICAgZm9yd2FyZCA/IHJvdXRlLnRvIDogcm91dGUuZnJvbSxcbiAgICAgICAgICAgIHRoaXMubmV4dFJhbmQoKSA+IDAuNDUgPyAncmVmb3JtZWQnIDogJ2NhdGhvbGljJyxcbiAgICAgICAgICAgIDAsXG4gICAgICAgICAgICBmYWxzZVxuICAgICAgICAgICk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLnBhdXNlZCB8fCB0aGlzLmFjdGl2ZUV2ZW50KSByZXR1cm47XG5cbiAgICBjb25zdCBkdCA9IGNsYW1wZWREdCAqIHRoaXMuc3BlZWQ7XG5cbiAgICAvLyBBZHZhbmNlIGhpc3RvcmljYWwgY2FsZW5kYXI6IH4wLjI2IHllYXJzIHBlciBzZWNvbmQgYXQgMXggKH4xNDZzIGZvciAxNTE3LT4xNTU1KVxuICAgIHRoaXMueWVhciA9IE1hdGgubWluKEVORF9ZRUFSLCB0aGlzLnllYXIgKyBkdCAqIDAuMjYpO1xuXG4gICAgLy8gQ29vbGRvd25zICYgZW1iYXJnbyB0aW1lcnNcbiAgICBPYmplY3QudmFsdWVzKHRoaXMuY2l0aWVzKS5mb3JFYWNoKChjaXR5KSA9PiB7XG4gICAgICBpZiAoY2l0eS5kaXNwdXRhdGlvbkNvb2xkb3duID4gMCkge1xuICAgICAgICBjaXR5LmRpc3B1dGF0aW9uQ29vbGRvd24gPSBNYXRoLm1heCgwLCBjaXR5LmRpc3B1dGF0aW9uQ29vbGRvd24gLSBkdCk7XG4gICAgICB9XG4gICAgICBpZiAoY2l0eS5lbWJhcmdvZWQpIHtcbiAgICAgICAgY2l0eS5lbWJhcmdvVGltZXIgLT0gZHQ7XG4gICAgICAgIGNpdHkuc3RhYmlsaXR5ID0gTWF0aC5tYXgoNSwgY2l0eS5zdGFiaWxpdHkgLSBkdCAqIDAuNyk7XG4gICAgICAgIGlmIChjaXR5LmVtYmFyZ29UaW1lciA8PSAwKSB7XG4gICAgICAgICAgY2l0eS5lbWJhcmdvZWQgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgLy8gQ29udGVzdGVkIGNpdGllcyAoMzIuLjY4JSkgd2l0aG91dCBhIHRyZWF0eSBleHBlcmllbmNlIGdyYWR1YWwgcG9saXRpY2FsIGZyaWN0aW9uXG4gICAgICBpZiAoIWNpdHkudHJlYXR5U2lnbmVkICYmIGNpdHkucmVmb3JtZWRQY3QgPj0gMzIgJiYgY2l0eS5yZWZvcm1lZFBjdCA8PSA2OCkge1xuICAgICAgICBjaXR5LnN0YWJpbGl0eSA9IE1hdGgubWF4KDEwLCBjaXR5LnN0YWJpbGl0eSAtIGR0ICogMC4zMik7XG4gICAgICB9IGVsc2UgaWYgKGNpdHkudHJlYXR5U2lnbmVkIHx8IGNpdHkuaGFzQ29sbGVnZSkge1xuICAgICAgICBjaXR5LnN0YWJpbGl0eSA9IE1hdGgubWluKDEwMCwgY2l0eS5zdGFiaWxpdHkgKyBkdCAqIDAuMjUpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5yb3V0ZXMuZm9yRWFjaCgocm91dGUpID0+IHtcbiAgICAgIGlmIChyb3V0ZS5lbWJhcmdvZWQpIHtcbiAgICAgICAgcm91dGUuZW1iYXJnb1RpbWVyIC09IGR0O1xuICAgICAgICBpZiAocm91dGUuZW1iYXJnb1RpbWVyIDw9IDApIHtcbiAgICAgICAgICByb3V0ZS5lbWJhcmdvZWQgPSBmYWxzZTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gUmVzb3VyY2UgaW5jb21lIHRpY2sgZXZlcnkgMS42c1xuICAgIHRoaXMuZWNvbm9teVRpbWVyICs9IGR0O1xuICAgIGlmICh0aGlzLmVjb25vbXlUaW1lciA+PSAxLjYpIHtcbiAgICAgIHRoaXMuZWNvbm9teVRpbWVyIC09IDEuNjtcbiAgICAgIGNvbnN0IGNpdHlMaXN0ID0gT2JqZWN0LnZhbHVlcyh0aGlzLmNpdGllcyk7XG4gICAgICBjb25zdCBwcmVzc0NvdW50ID0gY2l0eUxpc3QuZmlsdGVyKChjKSA9PiBjLmhhc1ByZXNzICYmICFjLmVtYmFyZ29lZCkubGVuZ3RoO1xuICAgICAgY29uc3QgY292ZXJ0Q291bnQgPSBjaXR5TGlzdC5maWx0ZXIoKGMpID0+IGMuaGFzVW5kZXJncm91bmQpLmxlbmd0aDtcbiAgICAgIGNvbnN0IHVuaUNvdW50ID0gY2l0eUxpc3QuZmlsdGVyKChjKSA9PiBjLmhhc1VuaXZlcnNpdHkpLmxlbmd0aDtcbiAgICAgIGNvbnN0IGNvbGxlZ2VDb3VudCA9IGNpdHlMaXN0LmZpbHRlcigoYykgPT4gYy5oYXNDb2xsZWdlKS5sZW5ndGg7XG4gICAgICBjb25zdCB0cmVhdHlDb3VudCA9IGNpdHlMaXN0LmZpbHRlcigoYykgPT4gYy50cmVhdHlTaWduZWQpLmxlbmd0aDtcbiAgICAgIGNvbnN0IG9wZW5Sb3V0ZXMgPSB0aGlzLnJvdXRlcy5maWx0ZXIoKHIpID0+ICFyLmVtYmFyZ29lZCkubGVuZ3RoO1xuXG4gICAgICB0aGlzLmluayA9IE1hdGgubWluKDI1MCwgdGhpcy5pbmsgKyAyICsgcHJlc3NDb3VudCAqIDIuNSArIGNvdmVydENvdW50ICogMS41KTtcbiAgICAgIHRoaXMuZHVjYXRzID0gTWF0aC5taW4oNDAwLCB0aGlzLmR1Y2F0cyArIDMgKyBNYXRoLnJvdW5kKG9wZW5Sb3V0ZXMgKiAwLjU1KSArIHRyZWF0eUNvdW50ICogMS4yKTtcbiAgICAgIHRoaXMuaW5mbHVlbmNlID0gTWF0aC5taW4oMjAwLCB0aGlzLmluZmx1ZW5jZSArIDEgKyB1bmlDb3VudCAqIDAuNjUgKyBjb2xsZWdlQ291bnQgKiAwLjY1ICsgdHJlYXR5Q291bnQgKiAwLjgpO1xuICAgIH1cblxuICAgIC8vIFBhbXBobGV0IGVtaXNzaW9uIHRpY2sgZXZlcnkgMi40c1xuICAgIHRoaXMucGFja2V0RW1pdFRpbWVyICs9IGR0O1xuICAgIGlmICh0aGlzLnBhY2tldEVtaXRUaW1lciA+PSAyLjQpIHtcbiAgICAgIHRoaXMucGFja2V0RW1pdFRpbWVyIC09IDIuNDtcbiAgICAgIE9iamVjdC52YWx1ZXModGhpcy5jaXRpZXMpLmZvckVhY2goKGNpdHkpID0+IHtcbiAgICAgICAgaWYgKGNpdHkuaGFzUHJlc3MgJiYgIWNpdHkuZW1iYXJnb2VkKSB7XG4gICAgICAgICAgdGhpcy5lbWl0UGFtcGhsZXRzRnJvbShjaXR5LCBmYWxzZSk7XG4gICAgICAgIH0gZWxzZSBpZiAoY2l0eS5oYXNVbmRlcmdyb3VuZCkge1xuICAgICAgICAgIHRoaXMuZW1pdFBhbXBobGV0c0Zyb20oY2l0eSwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFVwZGF0ZSB0cmF2ZWxpbmcgcGFtcGhsZXRzXG4gICAgdGhpcy51cGRhdGVQYWNrZXRzKGR0LCB0cnVlKTtcblxuICAgIC8vIFBlcmlvZGljIHJpdmFsIFJveWFsIEVtYmFyZ29lc1xuICAgIHRoaXMuZW1iYXJnb0N5Y2xlVGltZXIgLT0gZHQ7XG4gICAgaWYgKHRoaXMuZW1iYXJnb0N5Y2xlVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5lbWJhcmdvQ3ljbGVUaW1lciA9IDE3ICsgdGhpcy5uZXh0UmFuZCgpICogNztcbiAgICAgIHRoaXMuaW1wb3NlRW1iYXJnbygpO1xuICAgIH1cblxuICAgIC8vIFRyaWdnZXIgaGlzdG9yaWNhbCBtaWxlc3RvbmUgZGVjaXNpb24gZXZlbnRzXG4gICAgZm9yIChjb25zdCBldiBvZiB0aGlzLmV2ZW50c1F1ZXVlKSB7XG4gICAgICBpZiAoIXRoaXMuZmlyZWRFdmVudElkcy5oYXMoZXYuaWQpICYmIHRoaXMueWVhciA+PSBldi55ZWFyKSB7XG4gICAgICAgIHRoaXMuZmlyZWRFdmVudElkcy5hZGQoZXYuaWQpO1xuICAgICAgICB0aGlzLmFjdGl2ZUV2ZW50ID0gZXY7XG4gICAgICAgIHRoaXMuZW1pdCgnZXZlbnRUcmlnZ2VyZWQnLCBldik7XG4gICAgICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmNoZWNrRW5kQ29uZGl0aW9ucygpO1xuICAgIHRoaXMuZW1pdCgnc3RhdGVDaGFuZ2VkJyk7XG4gIH1cblxuICBwcml2YXRlIGVtaXRQYW1waGxldHNGcm9tKGNpdHk6IENpdHlTdGF0ZSwgY2xhbmRlc3RpbmU6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBjb25uZWN0ZWQgPSB0aGlzLnJvdXRlcy5maWx0ZXIoKHIpID0+IHIuZnJvbSA9PT0gY2l0eS5pZCB8fCByLnRvID09PSBjaXR5LmlkKTtcbiAgICBpZiAoY29ubmVjdGVkLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgLy8gRW1pdCBhbG9uZyAxLTIgcm91dGVzIHBlciBwdWxzZSB0byBrZWVwIG1hcCByZWFkYWJsZVxuICAgIGNvbnN0IG9wZW4gPSBjb25uZWN0ZWQuZmlsdGVyKChyKSA9PiBjbGFuZGVzdGluZSB8fCAhci5lbWJhcmdvZWQpO1xuICAgIGlmIChvcGVuLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgY2hvc2VuID0gb3BlbltNYXRoLmZsb29yKHRoaXMubmV4dFJhbmQoKSAqIG9wZW4ubGVuZ3RoKV07XG4gICAgY29uc3QgdGFyZ2V0SWQgPSBjaG9zZW4uZnJvbSA9PT0gY2l0eS5pZCA/IGNob3Nlbi50byA6IGNob3Nlbi5mcm9tO1xuICAgIGNvbnN0IGNyZWVkOiAnY2F0aG9saWMnIHwgJ3JlZm9ybWVkJyA9IGNpdHkucmVmb3JtZWRQY3QgPj0gNTAgPyAncmVmb3JtZWQnIDogJ2NhdGhvbGljJztcbiAgICBjb25zdCBzdHJlbmd0aCA9IDMuMiArIGNpdHkudHJhbnNsYXRpb25MZXZlbCAqIDIuMiArIGNpdHkubGl0ZXJhY3kgKiAwLjAzNTtcbiAgICB0aGlzLnNwYXduUGFja2V0KGNpdHkuaWQsIHRhcmdldElkLCBjcmVlZCwgc3RyZW5ndGgsIGNsYW5kZXN0aW5lKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25QYWNrZXQoXG4gICAgZnJvbTogQ2l0eUlkLFxuICAgIHRvOiBDaXR5SWQsXG4gICAgY3JlZWQ6ICdjYXRob2xpYycgfCAncmVmb3JtZWQnLFxuICAgIHN0cmVuZ3RoOiBudW1iZXIsXG4gICAgY2xhbmRlc3RpbmU6IGJvb2xlYW5cbiAgKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGFja2V0cy5sZW5ndGggPiAyNikgcmV0dXJuO1xuICAgIHRoaXMucGFja2V0cy5wdXNoKHtcbiAgICAgIGlkOiB0aGlzLm5leHRQYWNrZXRJZCsrLFxuICAgICAgZnJvbSxcbiAgICAgIHRvLFxuICAgICAgcHJvZ3Jlc3M6IDAsXG4gICAgICBzcGVlZDogY2xhbmRlc3RpbmUgPyAwLjM0IDogMC4yOCArIHRoaXMubmV4dFJhbmQoKSAqIDAuMDgsXG4gICAgICBjcmVlZCxcbiAgICAgIHN0cmVuZ3RoLFxuICAgICAgY2xhbmRlc3RpbmUsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBhY2tldHMoZHQ6IG51bWJlciwgYXBwbHlJbXBhY3Q6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5wYWNrZXRzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wYWNrZXRzW2ldO1xuICAgICAgcC5wcm9ncmVzcyArPSBwLnNwZWVkICogZHQ7XG4gICAgICBpZiAocC5wcm9ncmVzcyA+PSAxKSB7XG4gICAgICAgIHRoaXMucGFja2V0cy5zcGxpY2UoaSwgMSk7XG4gICAgICAgIGlmIChhcHBseUltcGFjdCAmJiBwLnN0cmVuZ3RoID4gMCkge1xuICAgICAgICAgIGNvbnN0IHRhcmdldCA9IHRoaXMuY2l0aWVzW3AudG9dO1xuICAgICAgICAgIGlmICh0YXJnZXQgJiYgIXRhcmdldC50cmVhdHlTaWduZWQpIHtcbiAgICAgICAgICAgIGNvbnN0IHJlc2lzdGFuY2UgPSB0YXJnZXQuaGFzQ29sbGVnZSAmJiBwLmNyZWVkID09PSAncmVmb3JtZWQnID8gMC41IDogMTtcbiAgICAgICAgICAgIGNvbnN0IGRlbHRhID0gcC5zdHJlbmd0aCAqIHJlc2lzdGFuY2UgKiAocC5jcmVlZCA9PT0gJ3JlZm9ybWVkJyA/IDEgOiAtMSk7XG4gICAgICAgICAgICB0YXJnZXQucmVmb3JtZWRQY3QgPSBNYXRoLm1heCg0LCBNYXRoLm1pbig5NiwgdGFyZ2V0LnJlZm9ybWVkUGN0ICsgZGVsdGEpKTtcbiAgICAgICAgICAgIHRhcmdldC5saXRlcmFjeSA9IE1hdGgubWluKDEwMCwgdGFyZ2V0LmxpdGVyYWN5ICsgMC44KTtcbiAgICAgICAgICAgIHRoaXMuZW1pdCgncGFja2V0QXJyaXZlZCcsIHRhcmdldC5pZCwgcC5jcmVlZCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGltcG9zZUVtYmFyZ28ocHJlZmVycmVkQ2l0eT86IENpdHlJZCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUVtYmFyZ29Db3VudCA9XG4gICAgICBPYmplY3QudmFsdWVzKHRoaXMuY2l0aWVzKS5maWx0ZXIoKGMpID0+IGMuZW1iYXJnb2VkKS5sZW5ndGggK1xuICAgICAgdGhpcy5yb3V0ZXMuZmlsdGVyKChyKSA9PiByLmVtYmFyZ29lZCkubGVuZ3RoO1xuICAgIGlmIChhY3RpdmVFbWJhcmdvQ291bnQgPj0gMykgcmV0dXJuO1xuXG4gICAgaWYgKHByZWZlcnJlZENpdHkgJiYgdGhpcy5jaXRpZXNbcHJlZmVycmVkQ2l0eV0gJiYgIXRoaXMuY2l0aWVzW3ByZWZlcnJlZENpdHldLnRyZWF0eVNpZ25lZCkge1xuICAgICAgY29uc3QgYyA9IHRoaXMuY2l0aWVzW3ByZWZlcnJlZENpdHldO1xuICAgICAgYy5lbWJhcmdvZWQgPSB0cnVlO1xuICAgICAgYy5lbWJhcmdvVGltZXIgPSAyNjtcbiAgICAgIHRoaXMuYWRkTG9nKGBSb3lhbCBFbWJhcmdvIHNlYWxzIHByZXNzZXMgaW4gJHtjLm5hbWV9ISBVc2UgVW5kZXJncm91bmQgUHJlc3Mgb3IgVHJlYXR5LmAsICdhbGVydCcpO1xuICAgICAgdGhpcy5lbWl0KCdlbWJhcmdvVHJpZ2dlcmVkJywgYy5uYW1lKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBQcmVmZXIgZW1iYXJnb2luZyBhbiBhY3RpdmUgcHJlc3MgY2l0eSB3aXRob3V0IGEgdHJlYXR5IG9yIGEgYnVzeSByb3V0ZVxuICAgIGNvbnN0IHByZXNzVGFyZ2V0cyA9IE9iamVjdC52YWx1ZXModGhpcy5jaXRpZXMpLmZpbHRlcihcbiAgICAgIChjKSA9PiBjLmhhc1ByZXNzICYmICFjLnRyZWF0eVNpZ25lZCAmJiAhYy5lbWJhcmdvZWQgJiYgIWMuaGFzVW5kZXJncm91bmRcbiAgICApO1xuICAgIGlmIChwcmVzc1RhcmdldHMubGVuZ3RoID4gMCAmJiB0aGlzLm5leHRSYW5kKCkgPCAwLjYpIHtcbiAgICAgIGNvbnN0IGMgPSBwcmVzc1RhcmdldHNbTWF0aC5mbG9vcih0aGlzLm5leHRSYW5kKCkgKiBwcmVzc1RhcmdldHMubGVuZ3RoKV07XG4gICAgICBjLmVtYmFyZ29lZCA9IHRydWU7XG4gICAgICBjLmVtYmFyZ29UaW1lciA9IDI0O1xuICAgICAgdGhpcy5hZGRMb2coYFJpdmFsIHJ1bGVyIGltcG9zZXMgUm95YWwgRW1iYXJnbyBvbiAke2MubmFtZX0hYCwgJ2FsZXJ0Jyk7XG4gICAgICB0aGlzLmVtaXQoJ2VtYmFyZ29UcmlnZ2VyZWQnLCBjLm5hbWUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9wZW5Sb3V0ZXMgPSB0aGlzLnJvdXRlcy5maWx0ZXIoXG4gICAgICAocikgPT4gIXIuZW1iYXJnb2VkICYmICEodGhpcy5jaXRpZXNbci5mcm9tXS50cmVhdHlTaWduZWQgJiYgdGhpcy5jaXRpZXNbci50b10udHJlYXR5U2lnbmVkKVxuICAgICk7XG4gICAgaWYgKG9wZW5Sb3V0ZXMubGVuZ3RoID4gMCkge1xuICAgICAgY29uc3Qgcm91dGUgPSBvcGVuUm91dGVzW01hdGguZmxvb3IodGhpcy5uZXh0UmFuZCgpICogb3BlblJvdXRlcy5sZW5ndGgpXTtcbiAgICAgIHJvdXRlLmVtYmFyZ29lZCA9IHRydWU7XG4gICAgICByb3V0ZS5lbWJhcmdvVGltZXIgPSAyNDtcbiAgICAgIHRoaXMuYWRkTG9nKGBSb3lhbCBFbWJhcmdvIGJsb2NrcyB0aGUgJHtyb3V0ZS5uYW1lfSFgLCAnYWxlcnQnKTtcbiAgICAgIHRoaXMuZW1pdCgnZW1iYXJnb1RyaWdnZXJlZCcsIHJvdXRlLm5hbWUpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBjbGVhckFsbEVtYmFyZ29lcygpOiB2b2lkIHtcbiAgICBPYmplY3QudmFsdWVzKHRoaXMuY2l0aWVzKS5mb3JFYWNoKChjKSA9PiB7XG4gICAgICBjLmVtYmFyZ29lZCA9IGZhbHNlO1xuICAgICAgYy5lbWJhcmdvVGltZXIgPSAwO1xuICAgIH0pO1xuICAgIHRoaXMucm91dGVzLmZvckVhY2goKHIpID0+IHtcbiAgICAgIHIuZW1iYXJnb2VkID0gZmFsc2U7XG4gICAgICByLmVtYmFyZ29UaW1lciA9IDA7XG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIGNoZWNrRW5kQ29uZGl0aW9ucygpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJykgcmV0dXJuO1xuICAgIGNvbnN0IHNuYXAgPSB0aGlzLmdldFNuYXBzaG90KCk7XG5cbiAgICBpZiAoc25hcC5zdGFiaWxpdHkgPD0gMCkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy52aWN0b3J5ID0gZmFsc2U7XG4gICAgICB0aGlzLmVuZFJlYXNvbiA9XG4gICAgICAgICdQb2xpdGljYWwgc3RhYmlsaXR5IGNvbGxhcHNlZCBpbnRvIGNvbnRpbmVudGFsIHVucmVzdCBiZWZvcmUgYSBsYXN0aW5nIHNldHRsZW1lbnQgY291bGQgYmUgbmVnb3RpYXRlZC4nO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBFYXJseSB0cml1bXBoIGlmIDcrIHRyZWF0aWVzIHNlYWxlZCAmIDQrIHByZXNzZXMgYWN0aXZlIHdpdGggaGVhbHRoeSBzdGFiaWxpdHlcbiAgICBpZiAoc25hcC50cmVhdGllc1NpZ25lZCA+PSA3ICYmIHNuYXAuYWN0aXZlUHJlc3NlcyA+PSBUQVJHRVRfUFJFU1NFUyAmJiBzbmFwLnN0YWJpbGl0eSA+PSA0NSkge1xuICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgdGhpcy52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgIHRoaXMuZW5kUmVhc29uID1cbiAgICAgICAgJ1lvdXIgcHJpbnQgbmV0d29yayBhbmQgZGlwbG9tYWN5IGZvcmdlZCBhbiBlYXJseSBQZWFjZSBvZiBBdWdzYnVyZyBhY3Jvc3MgQ2VudHJhbCBFdXJvcGUsIGJhbGFuY2luZyBjb25mZXNzaW9uYWwgZGl2ZXJzaXR5IHdpdGggbGFzdGluZyBvcmRlciEnO1xuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy55ZWFyID49IEVORF9ZRUFSKSB7XG4gICAgICB0aGlzLnNjcmVlbiA9ICdnYW1lb3Zlcic7XG4gICAgICBpZiAoc25hcC50cmVhdGllc1NpZ25lZCA+PSBUQVJHRVRfVFJFQVRJRVMgJiYgc25hcC5hY3RpdmVQcmVzc2VzID49IFRBUkdFVF9QUkVTU0VTICYmIHNuYXAuc3RhYmlsaXR5ID4gMjApIHtcbiAgICAgICAgdGhpcy52aWN0b3J5ID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5lbmRSZWFzb24gPVxuICAgICAgICAgICdCeSAxNTU1LCB0aGUgUGVhY2Ugb2YgQXVnc2J1cmcgKEN1aXVzIHJlZ2lvLCBlaXVzIHJlbGlnaW8pIHN0YWJpbGl6ZWQgQ2VudHJhbCBFdXJvcGUgd2hpbGUgeW91ciB2ZXJuYWN1bGFyIHByaW50IG5ldHdvcmsgcmVzaGFwZWQgbGl0ZXJhY3kgYW5kIHBvbGl0aWNhbCBib3JkZXJzLic7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgICAgdGhpcy5lbmRSZWFzb24gPVxuICAgICAgICAgICdUaGUgeWVhciAxNTU1IGFycml2ZWQgYmVmb3JlIGVub3VnaCByZWdpb25hbCBQZWFjZSBUcmVhdGllcyAoNSspIGFuZCBQcmludCBIdWJzICg0Kykgd2VyZSBzZWN1cmVkIHRvIHN0YWJpbGl6ZSBDZW50cmFsIEV1cm9wZS4nO1xuICAgICAgfVxuICAgICAgdGhpcy5lbWl0KCdzdGF0ZUNoYW5nZWQnKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgZ2V0U25hcHNob3QoKTogQXRsYXNTbmFwc2hvdCB7XG4gICAgY29uc3QgbGlzdCA9IE9iamVjdC52YWx1ZXModGhpcy5jaXRpZXMpO1xuICAgIGNvbnN0IGF2Z1JlZm9ybWVkID0gbGlzdC5yZWR1Y2UoKGFjYywgYykgPT4gYWNjICsgYy5yZWZvcm1lZFBjdCwgMCkgLyBsaXN0Lmxlbmd0aDtcbiAgICBjb25zdCBhdmdTdGFiaWxpdHkgPSBsaXN0LnJlZHVjZSgoYWNjLCBjKSA9PiBhY2MgKyBjLnN0YWJpbGl0eSwgMCkgLyBsaXN0Lmxlbmd0aDtcbiAgICBjb25zdCB0cmVhdGllc1NpZ25lZCA9IGxpc3QuZmlsdGVyKChjKSA9PiBjLnRyZWF0eVNpZ25lZCkubGVuZ3RoO1xuICAgIGNvbnN0IGFjdGl2ZVByZXNzZXMgPSBsaXN0LmZpbHRlcigoYykgPT4gYy5oYXNQcmVzcyB8fCBjLmhhc1VuZGVyZ3JvdW5kKS5sZW5ndGg7XG4gICAgY29uc3QgcmVmb3JtZWRQY3QgPSBNYXRoLnJvdW5kKGF2Z1JlZm9ybWVkKTtcbiAgICBjb25zdCBjYXRob2xpY1BjdCA9IDEwMCAtIHJlZm9ybWVkUGN0O1xuICAgIGNvbnN0IHN0YWJpbGl0eSA9IE1hdGgucm91bmQoYXZnU3RhYmlsaXR5KTtcbiAgICBjb25zdCBzY29yZSA9IHRyZWF0aWVzU2lnbmVkICogMjUwICsgYWN0aXZlUHJlc3NlcyAqIDEyMCArIHN0YWJpbGl0eSAqIDUgKyBNYXRoLnJvdW5kKHRoaXMueWVhciAtIFNUQVJUX1lFQVIpICogMTA7XG5cbiAgICByZXR1cm4ge1xuICAgICAgc2NyZWVuOiB0aGlzLnNjcmVlbixcbiAgICAgIHllYXI6IE1hdGguZmxvb3IodGhpcy55ZWFyKSxcbiAgICAgIHBhdXNlZDogdGhpcy5wYXVzZWQsXG4gICAgICBzcGVlZDogdGhpcy5zcGVlZCxcbiAgICAgIGluazogTWF0aC5mbG9vcih0aGlzLmluayksXG4gICAgICBkdWNhdHM6IE1hdGguZmxvb3IodGhpcy5kdWNhdHMpLFxuICAgICAgaW5mbHVlbmNlOiBNYXRoLmZsb29yKHRoaXMuaW5mbHVlbmNlKSxcbiAgICAgIGNhdGhvbGljUGN0LFxuICAgICAgcmVmb3JtZWRQY3QsXG4gICAgICBzdGFiaWxpdHksXG4gICAgICB0cmVhdGllc1NpZ25lZCxcbiAgICAgIHRhcmdldFRyZWF0aWVzOiBUQVJHRVRfVFJFQVRJRVMsXG4gICAgICBhY3RpdmVQcmVzc2VzLFxuICAgICAgdGFyZ2V0UHJlc3NlczogVEFSR0VUX1BSRVNTRVMsXG4gICAgICBzZWxlY3RlZENpdHk6IHRoaXMuc2VsZWN0ZWRDaXR5LFxuICAgICAgc2VsZWN0ZWRUb29sOiB0aGlzLnNlbGVjdGVkVG9vbCxcbiAgICAgIGFjdGl2ZUV2ZW50OiB0aGlzLmFjdGl2ZUV2ZW50LFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgZW5kUmVhc29uOiB0aGlzLmVuZFJlYXNvbixcbiAgICAgIHNjb3JlLFxuICAgICAgbGl2ZXM6IE1hdGgubWF4KDAsIE1hdGguY2VpbChzdGFiaWxpdHkgLyAyMCkpLFxuICAgICAgcGxheWVyOiB7IGNpdHk6IHRoaXMuc2VsZWN0ZWRDaXR5LCB0b29sOiB0aGlzLnNlbGVjdGVkVG9vbCB9LFxuICAgIH07XG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgUGxhdGZvcm0gc3RvcmFnZSwgYXV0by1zYXZlLCBhbmQgdG91Y2gtZ2FtZXBhZCBoZWxwZXJzIGZvclxuICogUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogV3JhcHMgYHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlYCAod2l0aCBhIHNhZmUgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2sgZm9yXG4gKiBsb2NhbCBwbGF5dGVzdHMgYW5kIHN0YW5kYWxvbmUgcHJldmlld3MpIGFuZCBgd2luZG93LnBpbGxvd2ZvcnQ/LmdhbWVwYWRgXG4gKiBzbyBnYW1lcyBkbyBub3QgbmVlZCB0byByZS1pbXBsZW1lbnQgcGVyc2lzdGVuY2UgcGx1bWJpbmcgb3IgcmVhZCBTREsgYC5kLnRzYFxuICogZmlsZXMgb24gZXZlcnkgYnVpbGQuXG4gKi9cblxuLyoqIEEgdG91Y2gtZ2FtZXBhZCBidXR0b24gc3BlYyBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IHR5cGUgR2FtZXBhZEJ1dHRvbiA9IHRydWUgfCBzdHJpbmcgfCB7bGFiZWw6IHN0cmluZzsga2V5OiBzdHJpbmd9O1xuXG4vKiogVG91Y2gtZ2FtZXBhZCBjb250cm9sIGxheW91dCBtYXRjaGluZyBgcGlsbG93Zm9ydC9nYW1lcGFkLmQudHNgLiAqL1xuZXhwb3J0IGludGVyZmFjZSBHYW1lcGFkQ29udHJvbHMge1xuICBkcGFkPzogdHJ1ZSB8ICdhcnJvd3MnIHwgJ3dhc2QnO1xuICBhPzogR2FtZXBhZEJ1dHRvbjtcbiAgYj86IEdhbWVwYWRCdXR0b247XG4gIHg/OiBHYW1lcGFkQnV0dG9uO1xuICB5PzogR2FtZXBhZEJ1dHRvbjtcbiAgbG9vaz86IChkeDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB2b2lkO1xuICB6b29tPzogdHJ1ZTtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHJlZ2lzdGVyQXV0b1NhdmUoKSwgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvc3RvcmFnZS5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXV0b1NhdmVPcHRpb25zIHtcbiAgLyoqIFBlcmlvZGljIHNhdmUgaW50ZXJ2YWwgaW4gbXMgKGRlZmF1bHQgMTAwMDAsIG1pbiAxMDAwOyAwIGRpc2FibGVzKS4gKi9cbiAgaW50ZXJ2YWxNcz86IG51bWJlcjtcbiAgLyoqIFdoZW4gc2V0LCBwZXJzaXN0cyB0aGUgY2FsbGJhY2sncyByZXR1cm4gdmFsdWUgdW5kZXIgdGhpcyBzaW5nbGUga2V5LiAqL1xuICBrZXk/OiBzdHJpbmc7XG59XG5cbi8qKiBDYWxsYmFjayBwYXNzZWQgdG8gcmVnaXN0ZXJBdXRvU2F2ZSgpLiAqL1xuZXhwb3J0IHR5cGUgQXV0b1NhdmVDYWxsYmFjayA9IChcbiAgcmVhc29uOiBzdHJpbmcsXG4pID0+XG4gIHwgUmVjb3JkPHN0cmluZywgdW5rbm93bj5cbiAgfCB1bmtub3duXG4gIHwgdm9pZFxuICB8IFByb21pc2U8UmVjb3JkPHN0cmluZywgdW5rbm93bj4gfCB1bmtub3duIHwgdm9pZD47XG5cbmludGVyZmFjZSBQaWxsb3dmb3J0U3RvcmFnZSB7XG4gIGdldDxUID0gdW5rbm93bj4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZT86IFQpOiBQcm9taXNlPFQgfCBudWxsPjtcbiAgc2V0PFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD47XG4gIGRlbGV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8dm9pZD47XG4gIG9uQXV0b1NhdmUoY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssIG9wdGlvbnM/OiBBdXRvU2F2ZU9wdGlvbnMpOiAoKSA9PiB2b2lkO1xufVxuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydEdsb2JhbCB7XG4gIHN0b3JhZ2U/OiBQaWxsb3dmb3J0U3RvcmFnZTtcbiAgZ2FtZXBhZD86IHtcbiAgICBzZXRDb250cm9scyhjb250cm9sczogR2FtZXBhZENvbnRyb2xzIHwgbnVsbCk6IHZvaWQ7XG4gIH07XG59XG5cbi8qKlxuICogTWF4IHRpbWUgKG1zKSB0byB3YWl0IGZvciB0aGUgcGFyZW50LWZyYW1lIHN0b3JhZ2UgYnJpZGdlIGJlZm9yZSBmYWxsaW5nIGJhY2tcbiAqIHRvIGBsb2NhbFN0b3JhZ2VgLiBQcmV2ZW50cyAxNXMgZnJlZXplcyB3aGVuIGEgZ2FtZSBpcyBlbWJlZGRlZCBpbiBhbiBpZnJhbWVcbiAqIHdpdGhvdXQgUGlsbG93Zm9ydCdzIHN0b3JhZ2UgaG9zdCAoZS5nLiBaaXBsaW5lIFN4UyBvciBDcm93ZFBpeCkuXG4gKi9cbmNvbnN0IEhPU1RfU1RPUkFHRV9USU1FT1VUX01TID0gMjAwMDtcblxuLyoqIFN0b3JhZ2UgaW5zdGFuY2VzIHRoYXQgdGltZWQgb3V0IHdpdGggbm8gaG9zdCByZXNwb25kZXIgKGNpcmN1aXQgYnJlYWtlcikuICovXG5jb25zdCB0aW1lZE91dFN0b3JhZ2VzID0gbmV3IFdlYWtTZXQ8UGlsbG93Zm9ydFN0b3JhZ2U+KCk7XG5cbmZ1bmN0aW9uIGdldFBpbGxvd2ZvcnQoKTogUGlsbG93Zm9ydEdsb2JhbCB8IHVuZGVmaW5lZCB7XG4gIHJldHVybiAoZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9KS5waWxsb3dmb3J0O1xufVxuXG5mdW5jdGlvbiBjYWxsSG9zdFN0b3JhZ2U8VD4oXG4gIHN0b3JhZ2U6IFBpbGxvd2ZvcnRTdG9yYWdlLFxuICBmbjogKCkgPT4gUHJvbWlzZTxUPixcbik6IFByb21pc2U8VD4ge1xuICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICByZXR1cm4gUHJvbWlzZS5yZWplY3QobmV3IEVycm9yKCdIb3N0IHN0b3JhZ2UgdGltZWQgb3V0JykpO1xuICB9XG4gIHJldHVybiBuZXcgUHJvbWlzZTxUPigocmVzb2x2ZSwgcmVqZWN0KSA9PiB7XG4gICAgbGV0IHNldHRsZWQgPSBmYWxzZTtcbiAgICBjb25zdCB0aW1lciA9IHNldFRpbWVvdXQoKCkgPT4ge1xuICAgICAgaWYgKHNldHRsZWQpIHJldHVybjtcbiAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgdGltZWRPdXRTdG9yYWdlcy5hZGQoc3RvcmFnZSk7XG4gICAgICBjb25zb2xlLndhcm4oXG4gICAgICAgICdbd2ViLWtpdF0gaG9zdCBzdG9yYWdlIHRpbWVkIG91dDsgZmFsbGluZyBiYWNrIHRvIGxvY2FsU3RvcmFnZSBmb3IgdGhpcyBzZXNzaW9uLicsXG4gICAgICApO1xuICAgICAgcmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgICB9LCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyk7XG5cbiAgICBQcm9taXNlLnJlc29sdmUoKVxuICAgICAgLnRoZW4oZm4pXG4gICAgICAudGhlbihcbiAgICAgICAgKHZhbHVlKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVzb2x2ZSh2YWx1ZSk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgICAoZXJyKSA9PiB7XG4gICAgICAgICAgY2xlYXJUaW1lb3V0KHRpbWVyKTtcbiAgICAgICAgICBpZiAoIXNldHRsZWQpIHtcbiAgICAgICAgICAgIHNldHRsZWQgPSB0cnVlO1xuICAgICAgICAgICAgcmVqZWN0KGVycik7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHJlYWRMb2NhbFN0b3JhZ2U8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFQge1xuICB0cnkge1xuICAgIGNvbnN0IHJhdyA9IGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5nZXRJdGVtKGtleSk7XG4gICAgaWYgKHJhdyA9PT0gbnVsbCB8fCByYXcgPT09IHVuZGVmaW5lZCkgcmV0dXJuIGRlZmF1bHRWYWx1ZTtcbiAgICByZXR1cm4gSlNPTi5wYXJzZShyYXcpIGFzIFQ7XG4gIH0gY2F0Y2gge1xuICAgIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gIH1cbn1cblxuZnVuY3Rpb24gd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5OiBzdHJpbmcsIHZhbHVlOiB1bmtub3duKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgaWYgKHZhbHVlID09PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IHNlcmlhbGl6ZWQgPSBKU09OLnN0cmluZ2lmeSh2YWx1ZSk7XG4gICAgaWYgKHNlcmlhbGl6ZWQgIT09IHVuZGVmaW5lZCkge1xuICAgICAgZ2xvYmFsVGhpcy5sb2NhbFN0b3JhZ2U/LnNldEl0ZW0oa2V5LCBzZXJpYWxpemVkKTtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIE9wYXF1ZSBibG9iOiBpZnJhbWVzIGFuZCBxdW90YSBlcnJvcnMgdGhyb3c7IGlnbm9yZSBzYWZlbHkuXG4gIH1cbn1cblxuLyoqXG4gKiBSZWFkcyBwZXJzaXN0ZWQgSlNPTiBmb3IgYGtleWAsIGZhbGxpbmcgYmFjayB0byBgbG9jYWxTdG9yYWdlYCBhbmQgdGhlblxuICogYGRlZmF1bHRWYWx1ZWAgd2hlbiBtaXNzaW5nIG9yIHVucmVhZGFibGUuXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBsb2FkU3RhdGU8VD4oa2V5OiBzdHJpbmcsIGRlZmF1bHRWYWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uZ2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbHVlID0gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+XG4gICAgICAgIHN0b3JhZ2UuZ2V0PFQ+KGtleSwgZGVmYXVsdFZhbHVlKSxcbiAgICAgICk7XG4gICAgICByZXR1cm4gdmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHVuZGVmaW5lZCA/IGRlZmF1bHRWYWx1ZSA6IHZhbHVlO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHJlYWRMb2NhbFN0b3JhZ2Uoa2V5LCBkZWZhdWx0VmFsdWUpO1xufVxuXG4vKipcbiAqIFBlcnNpc3RzIEpTT04tc2VyaWFsaXphYmxlIGB2YWx1ZWAgdW5kZXIgYGtleWAgdmlhIHBsYXRmb3JtIHN0b3JhZ2UsIGZhbGxpbmdcbiAqIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAuIE5ldmVyIHRocm93cyBvbiBzdG9yYWdlIHVuYXZhaWxhYmlsaXR5LlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc2F2ZVN0YXRlPFQ+KGtleTogc3RyaW5nLCB2YWx1ZTogVCk6IFByb21pc2U8VD4ge1xuICBjb25zdCBzdG9yYWdlID0gZ2V0UGlsbG93Zm9ydCgpPy5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZT8uc2V0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5zZXQoa2V5LCB2YWx1ZSkpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgd3JpdGVMb2NhbFN0b3JhZ2Uoa2V5LCB2YWx1ZSk7XG4gIHJldHVybiB2YWx1ZTtcbn1cblxuLyoqIERlbGV0ZXMgYGtleWAgZnJvbSBwbGF0Zm9ybSBzdG9yYWdlIChvciBgbG9jYWxTdG9yYWdlYCBmYWxsYmFjaykuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gZGVsZXRlU3RhdGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmRlbGV0ZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBjYWxsSG9zdFN0b3JhZ2Uoc3RvcmFnZSwgKCkgPT4gc3RvcmFnZS5kZWxldGUoa2V5KSk7XG4gICAgICByZXR1cm47XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBGYWxsIHRocm91Z2ggdG8gbG9jYWxTdG9yYWdlIGZhbGxiYWNrLlxuICAgIH1cbiAgfVxuICB0cnkge1xuICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5yZW1vdmVJdGVtKGtleSk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpbiBvcGFxdWUgaWZyYW1lcy5cbiAgfVxufVxuXG5mdW5jdGlvbiBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKFxuICBkYXRhOiB1bmtub3duLFxuICBvcHRpb25zOiBBdXRvU2F2ZU9wdGlvbnMsXG4pOiB2b2lkIHtcbiAgaWYgKGRhdGEgPT09IHVuZGVmaW5lZCB8fCBkYXRhID09PSBudWxsKSByZXR1cm47XG4gIGlmIChvcHRpb25zLmtleSkge1xuICAgIHdyaXRlTG9jYWxTdG9yYWdlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBmb3IgKGNvbnN0IFtrLCB2XSBvZiBPYmplY3QuZW50cmllcyhkYXRhIGFzIFJlY29yZDxzdHJpbmcsIHVua25vd24+KSkge1xuICAgICAgaWYgKHYgIT09IHVuZGVmaW5lZCkgd3JpdGVMb2NhbFN0b3JhZ2Uoaywgdik7XG4gICAgfVxuICB9XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogUHJvbWlzZTx2b2lkPiB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICBhd2FpdCBzYXZlU3RhdGUob3B0aW9ucy5rZXksIGRhdGEpO1xuICB9IGVsc2UgaWYgKHR5cGVvZiBkYXRhID09PSAnb2JqZWN0JyAmJiAhQXJyYXkuaXNBcnJheShkYXRhKSkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPilcbiAgICAgICAgLmZpbHRlcigoWywgdl0pID0+IHYgIT09IHVuZGVmaW5lZClcbiAgICAgICAgLm1hcCgoW2ssIHZdKSA9PiBzYXZlU3RhdGUoaywgdikpLFxuICAgICk7XG4gIH1cbn1cblxuLyoqXG4gKiBSZWdpc3RlcnMgYW4gYXV0by1zYXZlIGNhbGxiYWNrIHVzaW5nIGBwaWxsb3dmb3J0LnN0b3JhZ2Uub25BdXRvU2F2ZWAgd2hlblxuICogYXZhaWxhYmxlLCBvciBmYWxscyBiYWNrIHRvIGB2aXNpYmlsaXR5Y2hhbmdlYCwgYHBhZ2VoaWRlYCwgYW5kIGEgcGVyaW9kaWNcbiAqIHRpbWVyIHdyaXRpbmcgdGhyb3VnaCBgc2F2ZVN0YXRlYC4gUmV0dXJucyBgdW5zdWJzY3JpYmUoKWAuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKFxuICBjYWxsYmFjazogQXV0b1NhdmVDYWxsYmFjayxcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zID0ge30sXG4pOiAoKSA9PiB2b2lkIHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUgJiYgIXRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIHN0b3JhZ2Uub25BdXRvU2F2ZShhc3luYyAocmVhc29uKSA9PiB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGlmICh0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgICAgICBhd2FpdCBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoZGF0YSwgb3B0aW9ucyk7XG4gICAgICAgIHJldHVybiB1bmRlZmluZWQ7XG4gICAgICB9XG4gICAgICAvLyBNaXJyb3IgdG8gbG9jYWxTdG9yYWdlIChjYXVnaHQgbm8tb3AgaW4gcmVhbCBQaWxsb3dmb3J0IGdhbWUgaWZyYW1lcylcbiAgICAgIC8vIHNvIGhvc3RsZXNzIGlmcmFtZXMgc3RpbGwgcGVyc2lzdCBpZiBubyBlYXJsaWVyIHJlYWQgdGltZWQgb3V0LCB3aGlsZVxuICAgICAgLy8gcmV0dXJuaW5nIGBkYXRhYCBwcmVzZXJ2ZXMgc3RvcmFnZS5qcydzIHNldEJhdGNoICsgZmx1c2hJbW1lZGlhdGUuXG4gICAgICBtaXJyb3JBdXRvU2F2ZVRvTG9jYWxTdG9yYWdlKGRhdGEsIG9wdGlvbnMpO1xuICAgICAgcmV0dXJuIGRhdGE7XG4gICAgfSwgb3B0aW9ucyk7XG4gIH1cblxuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgY29uc3QgcnVuID0gYXN5bmMgKHJlYXNvbjogc3RyaW5nKSA9PiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGRhdGEgPSBhd2FpdCBjYWxsYmFjayhyZWFzb24pO1xuICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBjb25zb2xlLmVycm9yKCdbd2ViLWtpdF0gYXV0by1zYXZlOicsIGVycm9yKTtcbiAgICB9XG4gIH07XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IGxpc3RlbmVyT3B0cyA9IHtzaWduYWw6IGFib3J0LnNpZ25hbH07XG4gIGNvbnN0IGRvYyA9IChnbG9iYWxUaGlzIGFzIHtkb2N1bWVudD86IERvY3VtZW50fSkuZG9jdW1lbnQ7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGRvYz8uYWRkRXZlbnRMaXN0ZW5lcihcbiAgICAndmlzaWJpbGl0eWNoYW5nZScsXG4gICAgKCkgPT4ge1xuICAgICAgaWYgKGRvYz8udmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykgdm9pZCBydW4oJ3Zpc2liaWxpdHljaGFuZ2UnKTtcbiAgICB9LFxuICAgIGxpc3RlbmVyT3B0cyxcbiAgKTtcbiAgd2luPy5hZGRFdmVudExpc3RlbmVyKCdwYWdlaGlkZScsICgpID0+IHZvaWQgcnVuKCdwYWdlaGlkZScpLCBsaXN0ZW5lck9wdHMpO1xuXG4gIGNvbnN0IHJhd0ludGVydmFsID0gb3B0aW9ucy5pbnRlcnZhbE1zID8/IDEwMDAwO1xuICBsZXQgdGltZXI6IFJldHVyblR5cGU8dHlwZW9mIHNldEludGVydmFsPiB8IG51bGwgPSBudWxsO1xuICBpZiAoTnVtYmVyLmlzRmluaXRlKHJhd0ludGVydmFsKSAmJiByYXdJbnRlcnZhbCA+IDApIHtcbiAgICBjb25zdCBjbGFtcGVkTXMgPSBNYXRoLm1heCgxMDAwLCByYXdJbnRlcnZhbCk7XG4gICAgdGltZXIgPSBzZXRJbnRlcnZhbCgoKSA9PiB2b2lkIHJ1bignaW50ZXJ2YWwnKSwgY2xhbXBlZE1zKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PiB7XG4gICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgIGFib3J0LmFib3J0KCk7XG4gICAgaWYgKHRpbWVyICE9PSBudWxsKSBjbGVhckludGVydmFsKHRpbWVyKTtcbiAgfTtcbn1cblxuLyoqXG4gKiBTaG93cyBvciB1cGRhdGVzIHRvdWNoIGNvbnRyb2xzIG9uIHBob25lcywgb3IgaGlkZXMgdGhlbSB3aGVuIGBudWxsYC5cbiAqIFNhZmUgbm8tb3Agd2hlbiB0aGUgdG91Y2gtZ2FtZXBhZCBzY3JpcHQgaXMgbm90IGxvYWRlZC5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHNldFRvdWNoQ29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkIHtcbiAgdHJ5IHtcbiAgICAoXG4gICAgICBnbG9iYWxUaGlzIGFzIHtwaWxsb3dmb3J0PzogUGlsbG93Zm9ydEdsb2JhbH1cbiAgICApLnBpbGxvd2ZvcnQ/LmdhbWVwYWQ/LnNldENvbnRyb2xzKGNvbnRyb2xzKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gSWdub3JlIGlmIHRvdWNoLWdhbWVwYWQgaG9zdCBzY3JpcHQgaXMgdW5hdmFpbGFibGUuXG4gIH1cbn1cbiIsICIvKipcbiAqIEBmaWxlb3ZlcnZpZXcgRW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBwbHVtYmluZyBmb3IgUGlsbG93Zm9ydCBXZWIgZ2FtZXMuXG4gKlxuICogSGFuZGxlcyBmaXJzdC1nZXN0dXJlIEF1ZGlvQ29udGV4dCB1bmxvY2ssIGlmcmFtZS1zYWZlIGBmZXRjaChzdHJpbmcpYCBhdWRpb1xuICogbG9hZGluZywgbG9vcGluZyBCR00gd2l0aCBjcm9zc2ZhZGUvc3RvcCwgcmF0ZS1saW1pdGVkIG9uZS1zaG90IFNGWCwgdm9sdW1lXG4gKiBidXNlcywgYW5kIG9wdGlvbmFsIG11dGUgcGVyc2lzdGVuY2UuIENvbnRhaW5zIG5vIHByZXNldCBzb3VuZHM7IGV4cG9zZXNcbiAqIGBjb250ZXh0YCBhbmQgYHNmeEdhaW5gL2BiZ21HYWluYCBzbyBnYW1lcyB3aXRoIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzIGNhblxuICogY29ubmVjdCBpbnRvIHRoZSBzYW1lIHVubG9ja2VkLCBtdXRlLWF3YXJlIGJ1cy5cbiAqL1xuXG5pbXBvcnQge2xvYWRTdGF0ZSwgc2F2ZVN0YXRlfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L3BsYXRmb3JtJztcblxuLyoqIE9wdGlvbnMgZm9yIGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvT3B0aW9ucyB7XG4gIC8qKiBJbml0aWFsIEJHTSBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC41LiAqL1xuICBiZ21Wb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIFNGWCBidXMgZ2FpbiBpbiBbMCwgMV0uIERlZmF1bHQgMC44LiAqL1xuICBzZnhWb2x1bWU/OiBudW1iZXI7XG4gIC8qKiBJbml0aWFsIG11dGUgc3RhdGUgKG92ZXJyaWRkZW4gaWYgYG11dGVTdG9yYWdlS2V5YCBoYXMgYSBzYXZlZCB2YWx1ZSkuICovXG4gIG11dGVkPzogYm9vbGVhbjtcbiAgLyoqIFdoZW4gc2V0LCBsb2FkcyBhbmQgcGVyc2lzdHMgdGhlIG11dGUgYm9vbGVhbiB1bmRlciB0aGlzIHN0b3JhZ2Uga2V5LiAqL1xuICBtdXRlU3RvcmFnZUtleT86IHN0cmluZztcbiAgLyoqIERlZmF1bHQgbWluaW11bSBtcyBiZXR3ZWVuIGlkZW50aWNhbCBTRlggcGxheXMuIERlZmF1bHQgNDAuICovXG4gIGRlZmF1bHRTZnhNaW5HYXBNcz86IG51bWJlcjtcbiAgLyoqIFRlc3QgaG9vayBmb3Igc3VwcGx5aW5nIGEgZmFrZSBBdWRpb0NvbnRleHQuICovXG4gIGNyZWF0ZUNvbnRleHQ/OiAoKSA9PiBBdWRpb0NvbnRleHQ7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHRoZSBtb25vdG9uaWMgY2xvY2sgKG1zKS4gRGVmYXVsdHMgdG8gYHBlcmZvcm1hbmNlLm5vd2AuICovXG4gIG5vdz86ICgpID0+IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlCZ20oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQmdtUGxheU9wdGlvbnMge1xuICBsb29wPzogYm9vbGVhbjtcbiAgLyoqIFBlci10cmFjayBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIE9wdGlvbmFsIGZhZGUtaW4vb3V0IGR1cmF0aW9uIGluIG1zLiBEZWZhdWx0IDAuICovXG4gIGZhZGVNcz86IG51bWJlcjtcbn1cblxuLyoqIE9wdGlvbnMgZm9yIHBsYXlTZngoKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgU2Z4UGxheU9wdGlvbnMge1xuICAvKiogUGVyLXBsYXkgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBCYXNlIHBsYXliYWNrIHJhdGUuIERlZmF1bHQgMS4gKi9cbiAgcmF0ZT86IG51bWJlcjtcbiAgLyoqIFJhbmRvbSBcdTAwQjEgcGxheWJhY2sgcmF0ZSBzcHJlYWQgKGUuZy4gMC4wOCBcdTIxOTIgW3JhdGUtMC4wOCwgcmF0ZSswLjA4XSkuICovXG4gIGppdHRlcj86IG51bWJlcjtcbiAgLyoqIE1pbmltdW0gbXMgYmV0d2VlbiBwbGF5cyBvZiB0aGUgc2FtZSBrZXkuIERlZmF1bHRzIHRvIGBkZWZhdWx0U2Z4TWluR2FwTXNgLiAqL1xuICBtaW5HYXBNcz86IG51bWJlcjtcbn1cblxuLyoqIEhhbmRsZSByZXR1cm5lZCBieSBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb01hbmFnZXIge1xuICAvKiogVW5sb2NrZWQgQXVkaW9Db250ZXh0IChudWxsIGJlZm9yZSBmaXJzdCB1bmxvY2sgb3Igd2hlbiB1bnN1cHBvcnRlZCkuICovXG4gIHJlYWRvbmx5IGNvbnRleHQ6IEF1ZGlvQ29udGV4dCB8IG51bGw7XG4gIC8qKiBCR00gZ2FpbiBidXMgZm9yIGN1c3RvbSByb3V0aW5nLiAqL1xuICByZWFkb25seSBiZ21HYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBTRlggZ2FpbiBidXMgZm9yIGN1c3RvbSBXZWIgQXVkaW8gc3ludGhzLiAqL1xuICByZWFkb25seSBzZnhHYWluOiBHYWluTm9kZSB8IG51bGw7XG4gIC8qKiBMYXppbHkgY3JlYXRlcyBhbmQgcmVzdW1lcyB0aGUgQXVkaW9Db250ZXh0OyBzYWZlIHRvIGNhbGwgcmVwZWF0ZWRseS4gKi9cbiAgdW5sb2NrKCk6IFByb21pc2U8dm9pZD47XG4gIC8qKiBQcmVsb2FkcyBuYW1lZCBhdWRpbyBVUkxzIGluIHBhcmFsbGVsOyBuZXZlciByZWplY3RzIG9uIG1pc3NpbmcgZmlsZXMuICovXG4gIGxvYWQoXG4gICAgdHJhY2tzOiBSZWNvcmQ8c3RyaW5nLCBzdHJpbmcgfCBVUkw+LFxuICApOiBQcm9taXNlPHtsb2FkZWQ6IHN0cmluZ1tdOyBmYWlsZWQ6IHN0cmluZ1tdfT47XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGxvb3BpbmcgQkdNLiAqL1xuICBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBCZ21QbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhY3RpdmUgQkdNICh3aXRoIG9wdGlvbmFsIGZhZGUtb3V0IGluIG1zKS4gKi9cbiAgc3RvcEJnbShmYWRlTXM/OiBudW1iZXIpOiB2b2lkO1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBhIG9uZS1zaG90IFNGWC4gKi9cbiAgcGxheVNmeChrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogU2Z4UGxheU9wdGlvbnMpOiB2b2lkO1xuICBzZXRNdXRlZChtdXRlZDogYm9vbGVhbik6IHZvaWQ7XG4gIHRvZ2dsZU11dGUoKTogYm9vbGVhbjtcbiAgaXNNdXRlZCgpOiBib29sZWFuO1xuICBzZXRCZ21Wb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICBzZXRTZnhWb2x1bWUodm9sdW1lOiBudW1iZXIpOiB2b2lkO1xuICAvKiogU3RvcHMgYXVkaW8sIHJlbW92ZXMgZ2VzdHVyZSBsaXN0ZW5lcnMsIGFuZCBjbG9zZXMgdGhlIEF1ZGlvQ29udGV4dC4gKi9cbiAgZGlzcG9zZSgpOiB2b2lkO1xufVxuXG5mdW5jdGlvbiBjbGFtcDAxKHY6IG51bWJlcik6IG51bWJlciB7XG4gIHJldHVybiBOdW1iZXIuaXNGaW5pdGUodikgPyBNYXRoLm1pbigxLCBNYXRoLm1heCgwLCB2KSkgOiAwO1xufVxuXG5hc3luYyBmdW5jdGlvbiByZWFkU2F2ZWRNdXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTxib29sZWFuIHwgbnVsbD4ge1xuICBjb25zdCB2YWwgPSBhd2FpdCBsb2FkU3RhdGU8Ym9vbGVhbiB8IG51bGw+KGtleSwgbnVsbCk7XG4gIHJldHVybiB0eXBlb2YgdmFsID09PSAnYm9vbGVhbicgPyB2YWwgOiBudWxsO1xufVxuXG5mdW5jdGlvbiB3cml0ZVNhdmVkTXV0ZShrZXk6IHN0cmluZywgbXV0ZWQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgdm9pZCBzYXZlU3RhdGUoa2V5LCBtdXRlZCk7XG59XG5cbi8qKiBDcmVhdGVzIGFuIGVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gbWFuYWdlciB3aXRoIGF1dG9tYXRpYyBnZXN0dXJlIHVubG9jay4gKi9cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVBdWRpbyhvcHRpb25zOiBBdWRpb09wdGlvbnMgPSB7fSk6IEF1ZGlvTWFuYWdlciB7XG4gIGxldCBiZ21Wb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuYmdtVm9sdW1lID8/IDAuNSk7XG4gIGxldCBzZnhWb2x1bWUgPSBjbGFtcDAxKG9wdGlvbnMuc2Z4Vm9sdW1lID8/IDAuOCk7XG4gIGxldCBtdXRlZCA9IEJvb2xlYW4ob3B0aW9ucy5tdXRlZCA/PyBmYWxzZSk7XG4gIGNvbnN0IG11dGVTdG9yYWdlS2V5ID0gb3B0aW9ucy5tdXRlU3RvcmFnZUtleTtcbiAgY29uc3QgZGVmYXVsdFNmeE1pbkdhcE1zID0gTWF0aC5tYXgoMCwgb3B0aW9ucy5kZWZhdWx0U2Z4TWluR2FwTXMgPz8gNDApO1xuICBjb25zdCBub3cgPSBvcHRpb25zLm5vdyA/PyAoKCkgPT4gcGVyZm9ybWFuY2Uubm93KCkpO1xuXG4gIGxldCBjdHg6IEF1ZGlvQ29udGV4dCB8IG51bGwgPSBudWxsO1xuICBsZXQgbWFzdGVyR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBzZnhHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgZGlzcG9zZWQgPSBmYWxzZTtcbiAgbGV0IG11dGVFeHBsaWNpdGx5U2V0ID0gZmFsc2U7XG5cbiAgY29uc3QgcmF3Qnl0ZXMgPSBuZXcgTWFwPHN0cmluZywgQXJyYXlCdWZmZXI+KCk7XG4gIGNvbnN0IGRlY29kZWQgPSBuZXcgTWFwPHN0cmluZywgQXVkaW9CdWZmZXI+KCk7XG4gIGNvbnN0IHBlbmRpbmdMb2FkcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPHZvaWQ+PigpO1xuICBjb25zdCByZWdpc3RlcmVkS2V5cyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBjb25zdCBwZW5kaW5nRGVjb2RlcyA9IG5ldyBNYXA8c3RyaW5nLCBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4+KCk7XG4gIGNvbnN0IGxhc3RTZnhBdCA9IG5ldyBNYXA8c3RyaW5nLCBudW1iZXI+KCk7XG5cbiAgbGV0IGN1cnJlbnRCZ206IHtcbiAgICBrZXk6IHN0cmluZztcbiAgICBzb3VyY2U6IEF1ZGlvQnVmZmVyU291cmNlTm9kZTtcbiAgICBnYWluOiBHYWluTm9kZTtcbiAgfSB8IG51bGwgPSBudWxsO1xuICBsZXQgcGVuZGluZ0JnbToge2tleTogc3RyaW5nOyBvcHRzOiBCZ21QbGF5T3B0aW9uc30gfCBudWxsID0gbnVsbDtcbiAgbGV0IGxvYWRpbmdCZ21LZXk6IHN0cmluZyB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2VuZXJhdGlvbiA9IDA7XG5cbiAgaWYgKG11dGVTdG9yYWdlS2V5KSB7XG4gICAgdm9pZCByZWFkU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5KS50aGVuKChzYXZlZCkgPT4ge1xuICAgICAgaWYgKCFkaXNwb3NlZCAmJiAhbXV0ZUV4cGxpY2l0bHlTZXQgJiYgc2F2ZWQgIT09IG51bGwpIHtcbiAgICAgICAgbXV0ZWQgPSBzYXZlZDtcbiAgICAgICAgc3luY0dhaW5zKCk7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBzeW5jR2FpbnMoKTogdm9pZCB7XG4gICAgaWYgKG1hc3RlckdhaW4pIG1hc3RlckdhaW4uZ2Fpbi52YWx1ZSA9IG11dGVkID8gMCA6IDE7XG4gICAgaWYgKGJnbUdhaW4pIGJnbUdhaW4uZ2Fpbi52YWx1ZSA9IGJnbVZvbHVtZTtcbiAgICBpZiAoc2Z4R2Fpbikgc2Z4R2Fpbi5nYWluLnZhbHVlID0gc2Z4Vm9sdW1lO1xuICB9XG5cbiAgZnVuY3Rpb24gZW5zdXJlQ29udGV4dCgpOiBBdWRpb0NvbnRleHQgfCBudWxsIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGlmIChjdHgpIHJldHVybiBjdHg7XG4gICAgY29uc3QgY3RvciA9XG4gICAgICBvcHRpb25zLmNyZWF0ZUNvbnRleHQgPz9cbiAgICAgICgoKSA9PiB7XG4gICAgICAgIGNvbnN0IEF1ZGlvQ3R4ID1cbiAgICAgICAgICBnbG9iYWxUaGlzLkF1ZGlvQ29udGV4dCA/P1xuICAgICAgICAgIChnbG9iYWxUaGlzIGFzIHt3ZWJraXRBdWRpb0NvbnRleHQ/OiB0eXBlb2YgQXVkaW9Db250ZXh0fSlcbiAgICAgICAgICAgIC53ZWJraXRBdWRpb0NvbnRleHQ7XG4gICAgICAgIGlmICghQXVkaW9DdHgpIHRocm93IG5ldyBFcnJvcignQXVkaW9Db250ZXh0IHVuYXZhaWxhYmxlJyk7XG4gICAgICAgIHJldHVybiBuZXcgQXVkaW9DdHgoKTtcbiAgICAgIH0pO1xuICAgIHRyeSB7XG4gICAgICBjdHggPSBjdG9yKCk7XG4gICAgICBtYXN0ZXJHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgc2Z4R2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBzZnhHYWluLmNvbm5lY3QobWFzdGVyR2Fpbik7XG4gICAgICBtYXN0ZXJHYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9IGNhdGNoIHtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiBmZXRjaEJ5dGVzKHVybDogc3RyaW5nIHwgVVJMKTogUHJvbWlzZTxBcnJheUJ1ZmZlciB8IG51bGw+IHtcbiAgICB0cnkge1xuICAgICAgLy8gUGxhaW4gc3RyaW5nIGZldGNoKCkgd29ya3MgaW5zaWRlIHRoZSBibG9iOiBwcmV2aWV3IGlmcmFtZSBicmlkZ2UuXG4gICAgICBjb25zdCByZXMgPSBhd2FpdCBmZXRjaChTdHJpbmcodXJsKSk7XG4gICAgICBpZiAoIXJlcy5vaykgcmV0dXJuIG51bGw7XG4gICAgICByZXR1cm4gYXdhaXQgcmVzLmFycmF5QnVmZmVyKCk7XG4gICAgfSBjYXRjaCB7XG4gICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiByZXNvbHZlQnVmZmVyKGtleU9yVXJsOiBzdHJpbmcpOiBQcm9taXNlPEF1ZGlvQnVmZmVyIHwgbnVsbD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgY2FjaGVkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChjYWNoZWQpIHJldHVybiBjYWNoZWQ7XG4gICAgY29uc3QgaW5mbGlnaHQgPSBwZW5kaW5nRGVjb2Rlcy5nZXQoa2V5T3JVcmwpO1xuICAgIGlmIChpbmZsaWdodCkgcmV0dXJuIGluZmxpZ2h0O1xuXG4gICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBwZW5kaW5nTG9hZCA9IHBlbmRpbmdMb2Fkcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAocGVuZGluZ0xvYWQpIHtcbiAgICAgICAgICBhd2FpdCBwZW5kaW5nTG9hZDtcbiAgICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGFmdGVyTG9hZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoYWZ0ZXJMb2FkKSByZXR1cm4gYWZ0ZXJMb2FkO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm4gbnVsbDtcbiAgICAgICAgbGV0IGJ5dGVzID0gcmF3Qnl0ZXMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKCFieXRlcykge1xuICAgICAgICAgIGlmIChyZWdpc3RlcmVkS2V5cy5oYXMoa2V5T3JVcmwpKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBmZXRjaGVkID0gYXdhaXQgZmV0Y2hCeXRlcyhrZXlPclVybCk7XG4gICAgICAgICAgaWYgKCFmZXRjaGVkIHx8IGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBieXRlcyA9IGZldGNoZWQ7XG4gICAgICAgIH1cbiAgICAgICAgLy8gU2xpY2Ugc28gZGVjb2RlQXVkaW9EYXRhIGRldGFjaGluZyB0aGUgYnVmZmVyIGRvZXMgbm90IGNvcnJ1cHQgY2FjaGUuXG4gICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGF1ZGlvQ3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIGRlY29kZWQuc2V0KGtleU9yVXJsLCBidWYpO1xuICAgICAgICByZXR1cm4gYnVmO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJhd0J5dGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcGVuZGluZ0RlY29kZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgIH1cbiAgICB9KSgpO1xuICAgIHBlbmRpbmdEZWNvZGVzLnNldChrZXlPclVybCwgdGFzayk7XG4gICAgcmV0dXJuIHRhc2s7XG4gIH1cblxuICBmdW5jdGlvbiBzdG9wQmdtKGZhZGVNcyA9IDApOiB2b2lkIHtcbiAgICBiZ21HZW5lcmF0aW9uKys7XG4gICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgaWYgKCFjdXJyZW50QmdtKSByZXR1cm47XG4gICAgY29uc3QgYWN0aXZlID0gY3VycmVudEJnbTtcbiAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICB0cnkge1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgY3R4ICYmIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5jYW5jZWxTY2hlZHVsZWRWYWx1ZXM/Lih0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKGFjdGl2ZS5nYWluLmdhaW4udmFsdWUsIHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKDAsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCgpO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gU291cmNlIG1heSBhbHJlYWR5IGhhdmUgZW5kZWQuXG4gICAgfVxuICB9XG5cbiAgZnVuY3Rpb24gc3RhcnRCZ21Ob3coa2V5OiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zLCBnZW46IG51bWJlcik6IHZvaWQge1xuICAgIGxvYWRpbmdCZ21LZXkgPSBrZXk7XG4gICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleSkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICBpZiAoZ2VuID09PSBiZ21HZW5lcmF0aW9uICYmIGxvYWRpbmdCZ21LZXkgPT09IGtleSkge1xuICAgICAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICAgIH1cbiAgICAgIGlmIChkaXNwb3NlZCB8fCBnZW4gIT09IGJnbUdlbmVyYXRpb24gfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFiZ21HYWluKSB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGlmIChjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgIHBlbmRpbmdCZ20gPSB7a2V5LCBvcHRzfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBjb25zdCB0YXJnZXRWb2wgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNvdXJjZS5sb29wID0gb3B0cy5sb29wID8/IHRydWU7XG4gICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgIGdhaW4uY29ubmVjdChiZ21HYWluKTtcbiAgICAgIGNvbnN0IGZhZGVNcyA9IE1hdGgubWF4KDAsIG9wdHMuZmFkZU1zID8/IDApO1xuICAgICAgaWYgKGZhZGVNcyA+IDAgJiYgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGdhaW4uZ2Fpbi5zZXRWYWx1ZUF0VGltZT8uKDAsIHQpO1xuICAgICAgICBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUodGFyZ2V0Vm9sLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSB0YXJnZXRWb2w7XG4gICAgICB9XG4gICAgICBzb3VyY2Uub25lbmRlZCA9ICgpID0+IHtcbiAgICAgICAgaWYgKGN1cnJlbnRCZ20/LnNvdXJjZSA9PT0gc291cmNlKSB7XG4gICAgICAgICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgICAgIH1cbiAgICAgIH07XG4gICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIGN1cnJlbnRCZ20gPSB7a2V5LCBzb3VyY2UsIGdhaW59O1xuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucyA9IHt9KTogdm9pZCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgaWYgKGN1cnJlbnRCZ20/LmtleSA9PT0ga2V5T3JVcmwgfHwgbG9hZGluZ0JnbUtleSA9PT0ga2V5T3JVcmwpIHJldHVybjtcbiAgICBzdG9wQmdtKG9wdHMuZmFkZU1zID8/IDApO1xuICAgIGNvbnN0IGdlbiA9ICsrYmdtR2VuZXJhdGlvbjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgcGVuZGluZ0JnbSA9IHtrZXk6IGtleU9yVXJsLCBvcHRzfTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gICAgc3RhcnRCZ21Ob3coa2V5T3JVcmwsIG9wdHMsIGdlbik7XG4gIH1cblxuICBhc3luYyBmdW5jdGlvbiB1bmxvY2soKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm47XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuO1xuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGF3YWl0IGF1ZGlvQ3R4LnJlc3VtZSgpO1xuICAgICAgfSBjYXRjaCB7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAncnVubmluZycpIHtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBpZiAocGVuZGluZ0JnbSAmJiAhZGlzcG9zZWQpIHtcbiAgICAgICAgY29uc3Qge2tleSwgb3B0c30gPSBwZW5kaW5nQmdtO1xuICAgICAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICAgICAgc3RhcnRCZ21Ob3coa2V5LCBvcHRzLCBiZ21HZW5lcmF0aW9uKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBjb25zdCBhYm9ydCA9IG5ldyBBYm9ydENvbnRyb2xsZXIoKTtcbiAgY29uc3Qgd2luID0gKGdsb2JhbFRoaXMgYXMge3dpbmRvdz86IFdpbmRvd30pLndpbmRvdztcbiAgaWYgKHdpbj8uYWRkRXZlbnRMaXN0ZW5lcikge1xuICAgIGNvbnN0IG9uR2VzdHVyZSA9ICgpID0+IHtcbiAgICAgIHZvaWQgdW5sb2NrKCk7XG4gICAgfTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgZ2V0IGNvbnRleHQoKSB7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0sXG4gICAgZ2V0IGJnbUdhaW4oKSB7XG4gICAgICByZXR1cm4gYmdtR2FpbjtcbiAgICB9LFxuICAgIGdldCBzZnhHYWluKCkge1xuICAgICAgcmV0dXJuIHNmeEdhaW47XG4gICAgfSxcbiAgICB1bmxvY2ssXG4gICAgYXN5bmMgbG9hZCh0cmFja3MpIHtcbiAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIHtsb2FkZWQ6IFtdLCBmYWlsZWQ6IE9iamVjdC5rZXlzKHRyYWNrcyl9O1xuICAgICAgY29uc3QgbG9hZGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgY29uc3QgZmFpbGVkOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgYXdhaXQgUHJvbWlzZS5hbGwoXG4gICAgICAgIE9iamVjdC5lbnRyaWVzKHRyYWNrcykubWFwKChba2V5LCB1cmxdKSA9PiB7XG4gICAgICAgICAgcmVnaXN0ZXJlZEtleXMuYWRkKGtleSk7XG4gICAgICAgICAgY29uc3QgdGFzayA9IChhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBjb25zdCBieXRlcyA9IGF3YWl0IGZldGNoQnl0ZXModXJsKTtcbiAgICAgICAgICAgIGlmICghYnl0ZXMgfHwgZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgaWYgKGN0eCkge1xuICAgICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIGNvbnN0IGJ1ZiA9IGF3YWl0IGN0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICAgICAgICAgIGlmIChkaXNwb3NlZCkge1xuICAgICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgZGVjb2RlZC5zZXQoa2V5LCBidWYpO1xuICAgICAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9IGNhdGNoIHtcbiAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmF3Qnl0ZXMuc2V0KGtleSwgYnl0ZXMpO1xuICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICB9KSgpO1xuICAgICAgICAgIGNvbnN0IHRyYWNrZWQgPSB0YXNrLmZpbmFsbHkoKCkgPT4ge1xuICAgICAgICAgICAgaWYgKHBlbmRpbmdMb2Fkcy5nZXQoa2V5KSA9PT0gdHJhY2tlZCkge1xuICAgICAgICAgICAgICBwZW5kaW5nTG9hZHMuZGVsZXRlKGtleSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSk7XG4gICAgICAgICAgcGVuZGluZ0xvYWRzLnNldChrZXksIHRyYWNrZWQpO1xuICAgICAgICAgIHJldHVybiB0cmFja2VkO1xuICAgICAgICB9KSxcbiAgICAgICk7XG4gICAgICByZXR1cm4ge2xvYWRlZCwgZmFpbGVkfTtcbiAgICB9LFxuICAgIHBsYXlCZ20sXG4gICAgc3RvcEJnbSxcbiAgICBwbGF5U2Z4KGtleU9yVXJsLCBvcHRzID0ge30pIHtcbiAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCkgcmV0dXJuO1xuICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICBpZiAoIWF1ZGlvQ3R4IHx8IGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJyB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgY29uc3QgbWluR2FwID0gb3B0cy5taW5HYXBNcyA/PyBkZWZhdWx0U2Z4TWluR2FwTXM7XG4gICAgICBjb25zdCB0ID0gbm93KCk7XG4gICAgICBjb25zdCBwcmV2ID0gbGFzdFNmeEF0LmdldChrZXlPclVybCk7XG4gICAgICBpZiAobWluR2FwID4gMCAmJiBwcmV2ICE9PSB1bmRlZmluZWQgJiYgdCAtIHByZXYgPCBtaW5HYXApIHJldHVybjtcbiAgICAgIGxhc3RTZnhBdC5zZXQoa2V5T3JVcmwsIHQpO1xuXG4gICAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5T3JVcmwpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQgfHwgIWJ1ZmZlciB8fCAhY3R4IHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgICAgY29uc3QgZ2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICAgIGNvbnN0IGJhc2VSYXRlID0gb3B0cy5yYXRlID8/IDE7XG4gICAgICAgIGNvbnN0IGppdHRlciA9IG9wdHMuaml0dGVyID8/IDA7XG4gICAgICAgIGlmIChzb3VyY2UucGxheWJhY2tSYXRlKSB7XG4gICAgICAgICAgc291cmNlLnBsYXliYWNrUmF0ZS52YWx1ZSA9XG4gICAgICAgICAgICBqaXR0ZXIgPiAwXG4gICAgICAgICAgICAgID8gTWF0aC5tYXgoMC4yNSwgYmFzZVJhdGUgKyAoTWF0aC5yYW5kb20oKSAqIDIgLSAxKSAqIGppdHRlcilcbiAgICAgICAgICAgICAgOiBiYXNlUmF0ZTtcbiAgICAgICAgfVxuICAgICAgICBnYWluLmdhaW4udmFsdWUgPSBjbGFtcDAxKG9wdHMudm9sdW1lID8/IDEpO1xuICAgICAgICBzb3VyY2UuY29ubmVjdChnYWluKTtcbiAgICAgICAgZ2Fpbi5jb25uZWN0KHNmeEdhaW4pO1xuICAgICAgICBzb3VyY2Uuc3RhcnQoKTtcbiAgICAgIH0pO1xuICAgIH0sXG4gICAgc2V0TXV0ZWQobmV4dCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSBCb29sZWFuKG5leHQpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgfSxcbiAgICB0b2dnbGVNdXRlKCkge1xuICAgICAgbXV0ZUV4cGxpY2l0bHlTZXQgPSB0cnVlO1xuICAgICAgbXV0ZWQgPSAhbXV0ZWQ7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICAgIHJldHVybiBtdXRlZDtcbiAgICB9LFxuICAgIGlzTXV0ZWQ6ICgpID0+IG11dGVkLFxuICAgIHNldEJnbVZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIGJnbVZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgc2V0U2Z4Vm9sdW1lKHZvbHVtZSkge1xuICAgICAgc2Z4Vm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBkaXNwb3NlKCkge1xuICAgICAgZGlzcG9zZWQgPSB0cnVlO1xuICAgICAgc3RvcEJnbSgpO1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGNvbnN0IHRvQ2xvc2UgPSBjdHg7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgbWFzdGVyR2FpbiA9IG51bGw7XG4gICAgICBiZ21HYWluID0gbnVsbDtcbiAgICAgIHNmeEdhaW4gPSBudWxsO1xuICAgICAgdm9pZCB0b0Nsb3NlPy5jbG9zZT8uKCkuY2F0Y2goKCkgPT4ge30pO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgY3JlYXRlQXVkaW8sIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgY2xhc3MgU291bmRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjI4LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIGF3YWl0IHRoaXMuYXVkaW8ubG9hZCh7XG4gICAgICBiZ21fY2hhbWJlcjogJ2Fzc2V0cy9hdWRpby9iZ21fY2hhbWJlci5tcDMnLFxuICAgICAgcHJlc3NfdGh1bXA6ICdhc3NldHMvYXVkaW8vcHJlc3NfdGh1bXAud2F2JyxcbiAgICAgIGlua19zdGFtcDogJ2Fzc2V0cy9hdWRpby9pbmtfc3RhbXAud2F2JyxcbiAgICAgIHBhcGVyX3J1c3RsZTogJ2Fzc2V0cy9hdWRpby9wYXBlcl9ydXN0bGUud2F2JyxcbiAgICAgIHRyZWF0eV9zZWFsOiAnYXNzZXRzL2F1ZGlvL3RyZWF0eV9zZWFsLndhdicsXG4gICAgICBlbWJhcmdvX2JlbGw6ICdhc3NldHMvYXVkaW8vZW1iYXJnb19iZWxsLndhdicsXG4gICAgICBkZWJhdGVfY2hpbWU6ICdhc3NldHMvYXVkaW8vZGViYXRlX2NoaW1lLndhdicsXG4gICAgICB1aV9jbGljazogJ2Fzc2V0cy9hdWRpby91aV9jbGljay53YXYnLFxuICAgIH0pO1xuICB9XG5cbiAgdW5sb2NrQW5kU3RhcnRCZ20oKTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICBpZiAoIXRoaXMuYmdtU3RhcnRlZCkge1xuICAgICAgdGhpcy5iZ21TdGFydGVkID0gdHJ1ZTtcbiAgICAgIHRoaXMuYXVkaW8ucGxheUJnbSgnYmdtX2NoYW1iZXInLCB7IGxvb3A6IHRydWUsIHZvbHVtZTogMC4yOCwgZmFkZU1zOiA2MDAgfSk7XG4gICAgfVxuICB9XG5cbiAgcGxheVNmeChrZXk6IHN0cmluZywgcmF0ZSA9IDEuMCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgdGhpcy5hdWRpby5wbGF5U2Z4KGtleSwgeyByYXRlLCBqaXR0ZXI6IDAuMDUgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMuYXVkaW8uaXNNdXRlZCgpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQXRsYXNTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltL0F0bGFzU2ltdWxhdGlvbic7XG5pbXBvcnQgeyBTb3VuZENvbnRyb2xsZXIgfSBmcm9tICcuLi9hdWRpby9Tb3VuZENvbnRyb2xsZXInO1xuaW1wb3J0IHsgQWN0aW9uRmVlZGJhY2ssIENpdHlJZCwgQ2l0eVN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgTUFQX0hFSUdIVCwgTUFQX1dJRFRIIH0gZnJvbSAnLi4vZGF0YS9hdGxhc0RhdGEnO1xuXG5pbnRlcmZhY2UgQ2l0eVZpc3VhbHMge1xuICBjb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIGhhbG86IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBuYW1lQmc6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIG5hbWVUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJlc3NJY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHVuZGVyZ3JvdW5kSWNvbjogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB1bmlJY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGNvbGxlZ2VJY29uOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHRyZWF0eUljb246IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgZW1iYXJnb0ljb246IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgaGl0Wm9uZTogUGhhc2VyLkdhbWVPYmplY3RzLlpvbmU7XG59XG5cbmV4cG9ydCBjbGFzcyBBdGxhc1NjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzaW0hOiBBdGxhc1NpbXVsYXRpb247XG4gIHByaXZhdGUgc291bmRDdHJsITogU291bmRDb250cm9sbGVyO1xuXG4gIHByaXZhdGUgcm91dGVHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgdGVycml0b3J5R2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIHJvdXRlRW1iYXJnb0ljb25zID0gbmV3IE1hcDxzdHJpbmcsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcbiAgcHJpdmF0ZSBjaXR5VmlzdWFscyA9IG5ldyBNYXA8Q2l0eUlkLCBDaXR5VmlzdWFscz4oKTtcbiAgcHJpdmF0ZSBwYWNrZXRTcHJpdGVzID0gbmV3IE1hcDxudW1iZXIsIFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZT4oKTtcblxuICBwcml2YXRlIGhvdmVyZWRDaXR5OiBDaXR5SWQgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBpc0RyYWdnaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WCA9IDA7XG4gIHByaXZhdGUgZHJhZ1N0YXJ0WSA9IDA7XG4gIHByaXZhdGUgY2FtU3RhcnRTY3JvbGxYID0gMDtcbiAgcHJpdmF0ZSBjYW1TdGFydFNjcm9sbFkgPSAwO1xuICBwcml2YXRlIGRpZERyYWdNb3ZlID0gZmFsc2U7XG4gIHByaXZhdGUgYmFzZVpvb20gPSAwLjY1O1xuICBwcml2YXRlIHB1bHNlVGltZSA9IDA7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgc3VwZXIoJ0F0bGFzU2NlbmUnKTtcbiAgfVxuXG4gIHB1YmxpYyBiaW5kU3lzdGVtcyhzaW06IEF0bGFzU2ltdWxhdGlvbiwgc291bmRDdHJsOiBTb3VuZENvbnRyb2xsZXIpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLnNvdW5kQ3RybCA9IHNvdW5kQ3RybDtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdldXJvcGVfYXRsYXMnLCAnYXNzZXRzL2JhY2tncm91bmRzL2V1cm9wZV9hdGxhcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3ByZXNzJywgJ2Fzc2V0cy9zcHJpdGVzL3ByZXNzLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndW5kZXJncm91bmRfcHJlc3MnLCAnYXNzZXRzL3Nwcml0ZXMvdW5kZXJncm91bmRfcHJlc3MucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd1bml2ZXJzaXR5JywgJ2Fzc2V0cy9zcHJpdGVzL3VuaXZlcnNpdHkucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdjb2xsZWdlJywgJ2Fzc2V0cy9zcHJpdGVzL2NvbGxlZ2UucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdlbWJhcmdvJywgJ2Fzc2V0cy9zcHJpdGVzL2VtYmFyZ28ucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0cmVhdHlfc2VhbCcsICdhc3NldHMvc3ByaXRlcy90cmVhdHlfc2VhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BhbXBobGV0JywgJ2Fzc2V0cy9zcHJpdGVzL3BhbXBobGV0LnBuZycpO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIHRoaXMuY2l0eVZpc3VhbHMuY2xlYXIoKTtcbiAgICB0aGlzLnJvdXRlRW1iYXJnb0ljb25zLmNsZWFyKCk7XG4gICAgdGhpcy5wYWNrZXRTcHJpdGVzLmNsZWFyKCk7XG4gICAgdGhpcy5ob3ZlcmVkQ2l0eSA9IG51bGw7XG4gICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgdGhpcy5kcmFnU3RhcnRYID0gMDtcbiAgICB0aGlzLmRyYWdTdGFydFkgPSAwO1xuICAgIHRoaXMuY2FtU3RhcnRTY3JvbGxYID0gMDtcbiAgICB0aGlzLmNhbVN0YXJ0U2Nyb2xsWSA9IDA7XG4gICAgdGhpcy5kaWREcmFnTW92ZSA9IGZhbHNlO1xuICAgIHRoaXMucHVsc2VUaW1lID0gMDtcblxuICAgIC8vIEVuZ3JhdmVkIHBhcmNobWVudCBhdGxhcyBiYWNrZ3JvdW5kXG4gICAgdGhpcy5hZGQuaW1hZ2UoTUFQX1dJRFRIIC8gMiwgTUFQX0hFSUdIVCAvIDIsICdldXJvcGVfYXRsYXMnKS5zZXREZXB0aCgwKTtcblxuICAgIC8vIFNvZnQgY29sb3ItY29kZWQgdGVycml0b3J5IHNoaWZ0cyBsYXllclxuICAgIHRoaXMudGVycml0b3J5R2Z4ID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyKTtcblxuICAgIC8vIFRyYWRlICYgcml2ZXIgcm91dGVzIGxheWVyXG4gICAgdGhpcy5yb3V0ZUdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNCk7XG5cbiAgICAvLyBFbWJhcmdvIGljb25zIHBvc2l0aW9uZWQgYXQgcm91dGUgbWlkcG9pbnRzXG4gICAgZm9yIChjb25zdCByb3V0ZSBvZiB0aGlzLnNpbS5yb3V0ZXMpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5jaXRpZXNbcm91dGUuZnJvbV07XG4gICAgICBjb25zdCBiID0gdGhpcy5zaW0uY2l0aWVzW3JvdXRlLnRvXTtcbiAgICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoKGEueCArIGIueCkgLyAyLCAoYS55ICsgYi55KSAvIDIsICdlbWJhcmdvJylcbiAgICAgICAgLnNldERpc3BsYXlTaXplKDM4LCAzOClcbiAgICAgICAgLnNldERlcHRoKDE0KVxuICAgICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgICB0aGlzLnJvdXRlRW1iYXJnb0ljb25zLnNldChyb3V0ZS5pZCwgaWNvbik7XG4gICAgfVxuXG4gICAgLy8gQnVpbGQgaW50ZXJhY3RpdmUgY2l0eSBub2Rlc1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiBPYmplY3QudmFsdWVzKHRoaXMuc2ltLmNpdGllcykpIHtcbiAgICAgIHRoaXMuY3JlYXRlQ2l0eU5vZGUoY2l0eSk7XG4gICAgfVxuXG4gICAgLy8gQ2FtZXJhIGJvdW5kcyAmIHJlc3BvbnNpdmUgZnJhbWluZ1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCBNQVBfV0lEVEgsIE1BUF9IRUlHSFQpO1xuICAgIHRoaXMucmVzZXRDYW1lcmFWaWV3KCk7XG5cbiAgICAvLyBQYW4gJiB3aGVlbCB6b29tIGNvbnRyb2xzXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHRoaXMuc291bmRDdHJsLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLmlzRHJhZ2dpbmcgPSB0cnVlO1xuICAgICAgdGhpcy5kaWREcmFnTW92ZSA9IGZhbHNlO1xuICAgICAgdGhpcy5kcmFnU3RhcnRYID0gcG9pbnRlci54O1xuICAgICAgdGhpcy5kcmFnU3RhcnRZID0gcG9pbnRlci55O1xuICAgICAgdGhpcy5jYW1TdGFydFNjcm9sbFggPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYO1xuICAgICAgdGhpcy5jYW1TdGFydFNjcm9sbFkgPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZO1xuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcm1vdmUnLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIGlmICghdGhpcy5pc0RyYWdnaW5nIHx8ICFwb2ludGVyLmlzRG93bikgcmV0dXJuO1xuICAgICAgY29uc3QgZHggPSBwb2ludGVyLnggLSB0aGlzLmRyYWdTdGFydFg7XG4gICAgICBjb25zdCBkeSA9IHBvaW50ZXIueSAtIHRoaXMuZHJhZ1N0YXJ0WTtcbiAgICAgIGlmIChNYXRoLmh5cG90KGR4LCBkeSkgPiA4KSB7XG4gICAgICAgIHRoaXMuZGlkRHJhZ01vdmUgPSB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuZGlkRHJhZ01vdmUpIHtcbiAgICAgICAgY29uc3QgeiA9IHRoaXMuY2FtZXJhcy5tYWluLnpvb207XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNjcm9sbFggPSB0aGlzLmNhbVN0YXJ0U2Nyb2xsWCAtIGR4IC8gejtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWSA9IHRoaXMuY2FtU3RhcnRTY3JvbGxZIC0gZHkgLyB6O1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgdGhpcy5pc0RyYWdnaW5nID0gZmFsc2U7XG4gICAgfSk7XG5cbiAgICB0aGlzLmlucHV0Lm9uKCd3aGVlbCcsIChfcG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIsIF9nb3M6IHVua25vd24sIF9keDogbnVtYmVyLCBkeTogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBkZWx0YSA9IGR5ID4gMCA/IC0wLjEgOiAwLjE7XG4gICAgICB0aGlzLmFkanVzdFpvb20oZGVsdGEpO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgb25SZXNpemUgPSAoKSA9PiB7XG4gICAgICB0aGlzLnJlc2V0Q2FtZXJhVmlldygpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgb25SZXNpemUpO1xuXG4gICAgY29uc3Qgb25GZWVkYmFjayA9IChmYjogQWN0aW9uRmVlZGJhY2spID0+IHtcbiAgICAgIHRoaXMuc291bmRDdHJsLnBsYXlTZngoZmIuc2Z4KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0Jhbm5lcihmYi5jaXR5SWQsIGZiLnRleHQsIGZiLmNvbG9yKTtcbiAgICB9O1xuICAgIGNvbnN0IG9uRW1iYXJnbyA9ICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRDdHJsLnBsYXlTZngoJ2VtYmFyZ29fYmVsbCcpO1xuICAgIH07XG4gICAgY29uc3Qgb25QYWNrZXQgPSAoY2l0eUlkOiBDaXR5SWQsIGNyZWVkOiAnY2F0aG9saWMnIHwgJ3JlZm9ybWVkJykgPT4ge1xuICAgICAgdGhpcy5zcGF3bkFycml2YWxSaXBwbGUoY2l0eUlkLCBjcmVlZCA9PT0gJ3JlZm9ybWVkJyA/IDB4MWY2YjdhIDogMHg5ZTJhMmIpO1xuICAgIH07XG5cbiAgICB0aGlzLnNpbS5vbignZmVlZGJhY2snLCBvbkZlZWRiYWNrKTtcbiAgICB0aGlzLnNpbS5vbignZW1iYXJnb1RyaWdnZXJlZCcsIG9uRW1iYXJnbyk7XG4gICAgdGhpcy5zaW0ub24oJ3BhY2tldEFycml2ZWQnLCBvblBhY2tldCk7XG5cbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCBvblJlc2l6ZSk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ2ZlZWRiYWNrJywgb25GZWVkYmFjayk7XG4gICAgICB0aGlzLnNpbS5vZmYoJ2VtYmFyZ29UcmlnZ2VyZWQnLCBvbkVtYmFyZ28pO1xuICAgICAgdGhpcy5zaW0ub2ZmKCdwYWNrZXRBcnJpdmVkJywgb25QYWNrZXQpO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVDaXR5Tm9kZShjaXR5OiBDaXR5U3RhdGUpOiB2b2lkIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoY2l0eS54LCBjaXR5LnkpLnNldERlcHRoKDEwKTtcbiAgICBjb25zdCBoYWxvID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcblxuICAgIGNvbnN0IHByZXNzSWNvbiA9IHRoaXMuYWRkLmltYWdlKC0zNiwgLTI0LCAncHJlc3MnKS5zZXREaXNwbGF5U2l6ZSgzNCwgMzQpLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnN0IHVuZGVyZ3JvdW5kSWNvbiA9IHRoaXMuYWRkLmltYWdlKC0zNiwgMTYsICd1bmRlcmdyb3VuZF9wcmVzcycpLnNldERpc3BsYXlTaXplKDMyLCAzMikuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgY29uc3QgdW5pSWNvbiA9IHRoaXMuYWRkLmltYWdlKDM2LCAtMjQsICd1bml2ZXJzaXR5Jykuc2V0RGlzcGxheVNpemUoMzQsIDM0KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBjb25zdCBjb2xsZWdlSWNvbiA9IHRoaXMuYWRkLmltYWdlKDM2LCAxNiwgJ2NvbGxlZ2UnKS5zZXREaXNwbGF5U2l6ZSgzNCwgMzQpLnNldFZpc2libGUoZmFsc2UpO1xuICAgIGNvbnN0IHRyZWF0eUljb24gPSB0aGlzLmFkZC5pbWFnZSgwLCAtNDQsICd0cmVhdHlfc2VhbCcpLnNldERpc3BsYXlTaXplKDIyLCA0Mikuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgY29uc3QgZW1iYXJnb0ljb24gPSB0aGlzLmFkZC5pbWFnZSgwLCAtNCwgJ2VtYmFyZ28nKS5zZXREaXNwbGF5U2l6ZSg0MiwgNDIpLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgY29uc3QgbmFtZVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMzQsIGNpdHkubmFtZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnTWVkaWV2YWxTaGFycCwgU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgY29sb3I6ICcjMmExZDEzJyxcbiAgICAgICAgc3Ryb2tlOiAnI2Y4ZWNkMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBuYW1lQmcgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAzNCwgbmFtZVRleHQud2lkdGggKyAxNiwgMjQsIDB4ZjdlYmQxLCAwLjkyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHg2ZjRkMmMsIDAuOTUpO1xuXG4gICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgOTYsIDkyKS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBoaXRab25lLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIHRoaXMuaG92ZXJlZENpdHkgPSBjaXR5LmlkO1xuICAgIH0pO1xuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJvdXQnLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5ob3ZlcmVkQ2l0eSA9PT0gY2l0eS5pZCkgdGhpcy5ob3ZlcmVkQ2l0eSA9IG51bGw7XG4gICAgfSk7XG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcnVwJywgKCkgPT4ge1xuICAgICAgaWYgKHRoaXMuZGlkRHJhZ01vdmUpIHJldHVybjtcbiAgICAgIHRoaXMuc291bmRDdHJsLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBpZiAodGhpcy5zaW0uc2NyZWVuICE9PSAncGxheWluZycpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLnNpbS5zZWxlY3RlZFRvb2wgPT09ICdzZWxlY3QnKSB7XG4gICAgICAgIHRoaXMuc291bmRDdHJsLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdENpdHkoY2l0eS5pZCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnNpbS5hcHBseVRvb2wodGhpcy5zaW0uc2VsZWN0ZWRUb29sLCBjaXR5LmlkKTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW1xuICAgICAgaGFsbyxcbiAgICAgIHJpbmcsXG4gICAgICBwcmVzc0ljb24sXG4gICAgICB1bmRlcmdyb3VuZEljb24sXG4gICAgICB1bmlJY29uLFxuICAgICAgY29sbGVnZUljb24sXG4gICAgICB0cmVhdHlJY29uLFxuICAgICAgZW1iYXJnb0ljb24sXG4gICAgICBuYW1lQmcsXG4gICAgICBuYW1lVGV4dCxcbiAgICAgIGhpdFpvbmUsXG4gICAgXSk7XG5cbiAgICB0aGlzLmNpdHlWaXN1YWxzLnNldChjaXR5LmlkLCB7XG4gICAgICBjb250YWluZXIsXG4gICAgICBoYWxvLFxuICAgICAgcmluZyxcbiAgICAgIG5hbWVCZyxcbiAgICAgIG5hbWVUZXh0LFxuICAgICAgcHJlc3NJY29uLFxuICAgICAgdW5kZXJncm91bmRJY29uLFxuICAgICAgdW5pSWNvbixcbiAgICAgIGNvbGxlZ2VJY29uLFxuICAgICAgdHJlYXR5SWNvbixcbiAgICAgIGVtYmFyZ29JY29uLFxuICAgICAgaGl0Wm9uZSxcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhZGp1c3Rab29tKGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjYW0gPSB0aGlzLmNhbWVyYXMubWFpbjtcbiAgICBjb25zdCBtaW5ab29tID0gTWF0aC5tYXgoMC40NSwgdGhpcy5iYXNlWm9vbSAqIDAuODUpO1xuICAgIGNvbnN0IG1heFpvb20gPSBNYXRoLm1heCgxLjUsIHRoaXMuYmFzZVpvb20gKiAyLjIpO1xuICAgIGNhbS5zZXRab29tKFBoYXNlci5NYXRoLkNsYW1wKGNhbS56b29tICsgZGVsdGEsIG1pblpvb20sIG1heFpvb20pKTtcbiAgfVxuXG4gIHB1YmxpYyByZXNldENhbWVyYVZpZXcoKTogdm9pZCB7XG4gICAgY29uc3QgY2FtID0gdGhpcy5jYW1lcmFzLm1haW47XG4gICAgaWYgKCFjYW0pIHJldHVybjtcbiAgICBjb25zdCB2dyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgdmggPSB0aGlzLnNjYWxlLmhlaWdodDtcblxuICAgIC8vIEZyYW1lIGFsbCAxMCBDZW50cmFsIEV1cm9wZWFuIGNpdGllcyBjbGVhbmx5IGNsZWFyIG9mIHRvcCBiYXIsIHRvb2xiYXIsIGFuZCBzaWRlIHBhbmVsc1xuICAgIGNvbnN0IHRhcmdldFNwYW5XID0gdncgPj0gOTIwID8gMTYyMCA6IDE0NDA7XG4gICAgY29uc3QgdGFyZ2V0U3BhbkggPSA4NDA7XG4gICAgY29uc3Qgem9vbVggPSB2dyAvIHRhcmdldFNwYW5XO1xuICAgIGNvbnN0IHpvb21ZID0gdmggLyB0YXJnZXRTcGFuSDtcbiAgICB0aGlzLmJhc2Vab29tID0gUGhhc2VyLk1hdGguQ2xhbXAoTWF0aC5taW4oem9vbVgsIHpvb21ZKSwgMC40NCwgMS4yKTtcblxuICAgIGNhbS5zZXRab29tKHRoaXMuYmFzZVpvb20pO1xuICAgIGNvbnN0IG9mZnNldFggPSB2dyA+PSA5MjAgPyA5NSA6IDA7XG4gICAgY2FtLmNlbnRlck9uKDk4NSArIG9mZnNldFgsIDYyMCk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduRmxvYXRpbmdCYW5uZXIoY2l0eUlkOiBDaXR5SWQsIG1lc3NhZ2U6IHN0cmluZywgY29sb3JIZXg6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGNpdHkgPSB0aGlzLnNpbS5jaXRpZXNbY2l0eUlkXTtcbiAgICBpZiAoIWNpdHkpIHJldHVybjtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY2l0eS54LCBjaXR5LnkgLSA0NiwgbWVzc2FnZSwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBjb2xvckhleCxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2ZiZjJkYycsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogMyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDMwKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiB0eHQsXG4gICAgICB5OiBjaXR5LnkgLSA5NixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDEzNTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkFycml2YWxSaXBwbGUoY2l0eUlkOiBDaXR5SWQsIGNvbG9ySW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBjaXR5ID0gdGhpcy5zaW0uY2l0aWVzW2NpdHlJZF07XG4gICAgaWYgKCFjaXR5KSByZXR1cm47XG4gICAgY29uc3QgY2lyY2xlID0gdGhpcy5hZGQuY2lyY2xlKGNpdHkueCwgY2l0eS55LCAxOCwgY29sb3JJbnQsIDApLnNldFN0cm9rZVN0eWxlKDMsIGNvbG9ySW50LCAwLjg1KS5zZXREZXB0aCg5KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogY2lyY2xlLFxuICAgICAgcmFkaXVzOiA1NixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDY1MCxcbiAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgb25Db21wbGV0ZTogKCkgPT4gY2lyY2xlLmRlc3Ryb3koKSxcbiAgICB9KTtcbiAgfVxuXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBkZWx0YSAvIDEwMDA7XG4gICAgdGhpcy5wdWxzZVRpbWUgKz0gZHQ7XG4gICAgdGhpcy5zaW0uc3RlcChkdCk7XG4gICAgdGhpcy5yZW5kZXJBdGxhcygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJBdGxhcygpOiB2b2lkIHtcbiAgICB0aGlzLnJlbmRlclRlcnJpdG9yaWVzKCk7XG4gICAgdGhpcy5yZW5kZXJSb3V0ZXMoKTtcbiAgICB0aGlzLnJlbmRlckNpdGllcygpO1xuICAgIHRoaXMucmVuZGVyUGFja2V0cygpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJUZXJyaXRvcmllcygpOiB2b2lkIHtcbiAgICB0aGlzLnRlcnJpdG9yeUdmeC5jbGVhcigpO1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiBPYmplY3QudmFsdWVzKHRoaXMuc2ltLmNpdGllcykpIHtcbiAgICAgIGNvbnN0IHJlZlJhdGlvID0gY2l0eS5yZWZvcm1lZFBjdCAvIDEwMDtcbiAgICAgIGNvbnN0IGlzQ29udGVzdGVkID0gIWNpdHkudHJlYXR5U2lnbmVkICYmIGNpdHkucmVmb3JtZWRQY3QgPj0gMzQgJiYgY2l0eS5yZWZvcm1lZFBjdCA8PSA2NjtcblxuICAgICAgLy8gSGFuZC10aW50ZWQgd2F0ZXJjb2xvciB3YXNoIHJhZGl1cyBzY2FsZWQgYnkgbGl0ZXJhY3lcbiAgICAgIGNvbnN0IHJhZGl1cyA9IDg0ICsgY2l0eS5saXRlcmFjeSAqIDAuNTU7XG4gICAgICBjb25zdCBjb2xvciA9IGlzQ29udGVzdGVkID8gMHhiNTg5NDAgOiByZWZSYXRpbyA+PSAwLjUgPyAweDFmNmI3YSA6IDB4OWUyYTJiO1xuXG4gICAgICB0aGlzLnRlcnJpdG9yeUdmeC5maWxsU3R5bGUoY29sb3IsIDAuMTQpO1xuICAgICAgdGhpcy50ZXJyaXRvcnlHZnguZmlsbENpcmNsZShjaXR5LngsIGNpdHkueSwgcmFkaXVzKTtcbiAgICAgIHRoaXMudGVycml0b3J5R2Z4LmZpbGxTdHlsZShjb2xvciwgMC4xOCk7XG4gICAgICB0aGlzLnRlcnJpdG9yeUdmeC5maWxsQ2lyY2xlKGNpdHkueCwgY2l0eS55LCByYWRpdXMgKiAwLjYyKTtcblxuICAgICAgLy8gU3VidGxlIGVuZ3JhdmVkIGhhdGNoaW5nIGxpbmVzIGZvciBjb250ZXN0ZWQgem9uZXNcbiAgICAgIGlmIChpc0NvbnRlc3RlZCkge1xuICAgICAgICB0aGlzLnRlcnJpdG9yeUdmeC5saW5lU3R5bGUoMS40LCAweDZmNGEyNCwgMC4zNCk7XG4gICAgICAgIGZvciAobGV0IG9mZnNldCA9IC01NDsgb2Zmc2V0IDw9IDU0OyBvZmZzZXQgKz0gMTYpIHtcbiAgICAgICAgICB0aGlzLnRlcnJpdG9yeUdmeC5saW5lQmV0d2VlbihjaXR5LnggKyBvZmZzZXQgLSAyMCwgY2l0eS55IC0gMzgsIGNpdHkueCArIG9mZnNldCArIDIwLCBjaXR5LnkgKyAzOCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlclJvdXRlcygpOiB2b2lkIHtcbiAgICB0aGlzLnJvdXRlR2Z4LmNsZWFyKCk7XG4gICAgZm9yIChjb25zdCByb3V0ZSBvZiB0aGlzLnNpbS5yb3V0ZXMpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLnNpbS5jaXRpZXNbcm91dGUuZnJvbV07XG4gICAgICBjb25zdCBiID0gdGhpcy5zaW0uY2l0aWVzW3JvdXRlLnRvXTtcbiAgICAgIGNvbnN0IGJvdGhUcmVhdHkgPSBhLnRyZWF0eVNpZ25lZCAmJiBiLnRyZWF0eVNpZ25lZDtcblxuICAgICAgaWYgKHJvdXRlLmVtYmFyZ29lZCkge1xuICAgICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVTdHlsZSg0LjUsIDB4OWUyYTJiLCAwLjg1KTtcbiAgICAgIH0gZWxzZSBpZiAoYm90aFRyZWF0eSkge1xuICAgICAgICB0aGlzLnJvdXRlR2Z4LmxpbmVTdHlsZSgzLjUsIDB4MmM2ZTQ5LCAwLjc4KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHRoaXMucm91dGVHZngubGluZVN0eWxlKDIuOCwgMHg1YzNmMjYsIDAuNTUpO1xuICAgICAgfVxuXG4gICAgICB0aGlzLmRyYXdEYXNoZWRMaW5lKHRoaXMucm91dGVHZngsIGEueCwgYS55LCBiLngsIGIueSwgcm91dGUuZW1iYXJnb2VkID8gMTAgOiAxNCwgOCk7XG5cbiAgICAgIGNvbnN0IGVtYkljb24gPSB0aGlzLnJvdXRlRW1iYXJnb0ljb25zLmdldChyb3V0ZS5pZCk7XG4gICAgICBpZiAoZW1iSWNvbikge1xuICAgICAgICBlbWJJY29uLnNldFZpc2libGUocm91dGUuZW1iYXJnb2VkKTtcbiAgICAgICAgaWYgKHJvdXRlLmVtYmFyZ29lZCkge1xuICAgICAgICAgIGNvbnN0IHMgPSAxICsgTWF0aC5zaW4odGhpcy5wdWxzZVRpbWUgKiA1KSAqIDAuMDY7XG4gICAgICAgICAgZW1iSWNvbi5zZXRTY2FsZSgoMzggLyAyNTYpICogcyk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRyYXdEYXNoZWRMaW5lKFxuICAgIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzLFxuICAgIHgxOiBudW1iZXIsXG4gICAgeTE6IG51bWJlcixcbiAgICB4MjogbnVtYmVyLFxuICAgIHkyOiBudW1iZXIsXG4gICAgZGFzaExlbjogbnVtYmVyLFxuICAgIGdhcExlbjogbnVtYmVyXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGRpc3QgPSBNYXRoLmh5cG90KHgyIC0geDEsIHkyIC0geTEpO1xuICAgIGNvbnN0IHN0ZXBzID0gTWF0aC5tYXgoMSwgTWF0aC5mbG9vcihkaXN0IC8gKGRhc2hMZW4gKyBnYXBMZW4pKSk7XG4gICAgY29uc3QgdXggPSAoeDIgLSB4MSkgLyBkaXN0O1xuICAgIGNvbnN0IHV5ID0gKHkyIC0geTEpIC8gZGlzdDtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IHN0ZXBzOyBpKyspIHtcbiAgICAgIGNvbnN0IHN0YXJ0ID0gaSAqIChkYXNoTGVuICsgZ2FwTGVuKTtcbiAgICAgIGNvbnN0IGVuZCA9IE1hdGgubWluKGRpc3QsIHN0YXJ0ICsgZGFzaExlbik7XG4gICAgICBpZiAoc3RhcnQgPj0gZGlzdCkgYnJlYWs7XG4gICAgICBnZngubGluZUJldHdlZW4oeDEgKyB1eCAqIHN0YXJ0LCB5MSArIHV5ICogc3RhcnQsIHgxICsgdXggKiBlbmQsIHkxICsgdXkgKiBlbmQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ2l0aWVzKCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgY2l0eSBvZiBPYmplY3QudmFsdWVzKHRoaXMuc2ltLmNpdGllcykpIHtcbiAgICAgIGNvbnN0IHZpcyA9IHRoaXMuY2l0eVZpc3VhbHMuZ2V0KGNpdHkuaWQpO1xuICAgICAgaWYgKCF2aXMpIGNvbnRpbnVlO1xuXG4gICAgICBjb25zdCBpc1NlbGVjdGVkID0gdGhpcy5zaW0uc2VsZWN0ZWRDaXR5ID09PSBjaXR5LmlkO1xuICAgICAgY29uc3QgaXNIb3ZlcmVkID0gdGhpcy5ob3ZlcmVkQ2l0eSA9PT0gY2l0eS5pZDtcblxuICAgICAgdmlzLmhhbG8uY2xlYXIoKTtcbiAgICAgIGlmIChpc1NlbGVjdGVkIHx8IGlzSG92ZXJlZCkge1xuICAgICAgICBjb25zdCBwdWxzZSA9IGlzU2VsZWN0ZWQgPyAzNCArIE1hdGguc2luKHRoaXMucHVsc2VUaW1lICogNCkgKiAzIDogMzI7XG4gICAgICAgIHZpcy5oYWxvLmxpbmVTdHlsZShpc1NlbGVjdGVkID8gMy41IDogMi41LCBpc1NlbGVjdGVkID8gMHhkNGExNDcgOiAweDNiMjYxNSwgMC45NSk7XG4gICAgICAgIHZpcy5oYWxvLnN0cm9rZUNpcmNsZSgwLCAwLCBwdWxzZSk7XG4gICAgICB9XG5cbiAgICAgIC8vIE1lZGFsbGlvbiBzaG93aW5nIENhdGhvbGljIHZzIFJlZm9ybWVkIGNvbmZlc3Npb25hbCBhcmNcbiAgICAgIHZpcy5yaW5nLmNsZWFyKCk7XG4gICAgICB2aXMucmluZy5maWxsU3R5bGUoMHhmYWYwZDcsIDAuOTYpO1xuICAgICAgdmlzLnJpbmcuZmlsbENpcmNsZSgwLCAwLCAyMSk7XG5cbiAgICAgIGNvbnN0IHJlZlJhZCA9IChjaXR5LnJlZm9ybWVkUGN0IC8gMTAwKSAqIE1hdGguUEkgKiAyO1xuICAgICAgLy8gQ2F0aG9saWMgY3JpbXNvbiBhcmNcbiAgICAgIHZpcy5yaW5nLmxpbmVTdHlsZSg2LjUsIDB4OWUyYTJiLCAxKTtcbiAgICAgIHZpcy5yaW5nLmJlZ2luUGF0aCgpO1xuICAgICAgdmlzLnJpbmcuYXJjKDAsIDAsIDE3LCAtTWF0aC5QSSAvIDIgKyByZWZSYWQsIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyLCBmYWxzZSk7XG4gICAgICB2aXMucmluZy5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIFJlZm9ybWVkIHRlYWwgYXJjXG4gICAgICBpZiAoY2l0eS5yZWZvcm1lZFBjdCA+IDEpIHtcbiAgICAgICAgdmlzLnJpbmcubGluZVN0eWxlKDYuNSwgMHgxZjZiN2EsIDEpO1xuICAgICAgICB2aXMucmluZy5iZWdpblBhdGgoKTtcbiAgICAgICAgdmlzLnJpbmcuYXJjKDAsIDAsIDE3LCAtTWF0aC5QSSAvIDIsIC1NYXRoLlBJIC8gMiArIHJlZlJhZCwgZmFsc2UpO1xuICAgICAgICB2aXMucmluZy5zdHJva2VQYXRoKCk7XG4gICAgICB9XG5cbiAgICAgIC8vIE91dGVyIHNlcGlhIGluayByaW5nIChvciB0cmVhdHkgZW1lcmFsZCBib3JkZXIpXG4gICAgICB2aXMucmluZy5saW5lU3R5bGUoMi4yLCBjaXR5LnRyZWF0eVNpZ25lZCA/IDB4MmM2ZTQ5IDogMHgzYjI2MTUsIDEpO1xuICAgICAgdmlzLnJpbmcuc3Ryb2tlQ2lyY2xlKDAsIDAsIDIyKTtcblxuICAgICAgLy8gQ2VudGVyIHN0YWJpbGl0eSBkb3RcbiAgICAgIGNvbnN0IHN0YWJDb2xvciA9IGNpdHkuc3RhYmlsaXR5IDwgMzUgPyAweDllMmEyYiA6IGNpdHkuc3RhYmlsaXR5IDwgNjAgPyAweGMyNzgyMSA6IDB4MmM2ZTQ5O1xuICAgICAgdmlzLnJpbmcuZmlsbFN0eWxlKHN0YWJDb2xvciwgMSk7XG4gICAgICB2aXMucmluZy5maWxsQ2lyY2xlKDAsIDAsIDYpO1xuXG4gICAgICAvLyBUb2dnbGUgc3RydWN0dXJlIHN0YW1wIHNwcml0ZXNcbiAgICAgIHZpcy5wcmVzc0ljb24uc2V0VmlzaWJsZShjaXR5Lmhhc1ByZXNzKTtcbiAgICAgIHZpcy51bmRlcmdyb3VuZEljb24uc2V0VmlzaWJsZShjaXR5Lmhhc1VuZGVyZ3JvdW5kKTtcbiAgICAgIHZpcy51bmlJY29uLnNldFZpc2libGUoY2l0eS5oYXNVbml2ZXJzaXR5KTtcbiAgICAgIHZpcy5jb2xsZWdlSWNvbi5zZXRWaXNpYmxlKGNpdHkuaGFzQ29sbGVnZSk7XG4gICAgICB2aXMudHJlYXR5SWNvbi5zZXRWaXNpYmxlKGNpdHkudHJlYXR5U2lnbmVkKTtcbiAgICAgIHZpcy5lbWJhcmdvSWNvbi5zZXRWaXNpYmxlKGNpdHkuZW1iYXJnb2VkKTtcblxuICAgICAgdmlzLm5hbWVCZy5zZXRTdHJva2VTdHlsZShpc1NlbGVjdGVkID8gMi4yIDogMS40LCBpc1NlbGVjdGVkID8gMHg5ZTJhMmIgOiAweDZmNGQyYywgMC45OCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJQYWNrZXRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGFjdGl2ZUlkcyA9IG5ldyBTZXQ8bnVtYmVyPigpO1xuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnNpbS5wYWNrZXRzKSB7XG4gICAgICBhY3RpdmVJZHMuYWRkKHAuaWQpO1xuICAgICAgY29uc3QgYSA9IHRoaXMuc2ltLmNpdGllc1twLmZyb21dO1xuICAgICAgY29uc3QgYiA9IHRoaXMuc2ltLmNpdGllc1twLnRvXTtcbiAgICAgIGNvbnN0IHggPSBQaGFzZXIuTWF0aC5MaW5lYXIoYS54LCBiLngsIHAucHJvZ3Jlc3MpO1xuICAgICAgY29uc3QgeSA9IFBoYXNlci5NYXRoLkxpbmVhcihhLnksIGIueSwgcC5wcm9ncmVzcykgLSBNYXRoLnNpbihwLnByb2dyZXNzICogTWF0aC5QSSkgKiAxNDtcblxuICAgICAgbGV0IHNwcml0ZSA9IHRoaXMucGFja2V0U3ByaXRlcy5nZXQocC5pZCk7XG4gICAgICBpZiAoIXNwcml0ZSkge1xuICAgICAgICBzcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSh4LCB5LCAncGFtcGhsZXQnKS5zZXREaXNwbGF5U2l6ZSgyNCwgMjQpLnNldERlcHRoKDE2KTtcbiAgICAgICAgdGhpcy5wYWNrZXRTcHJpdGVzLnNldChwLmlkLCBzcHJpdGUpO1xuICAgICAgfVxuICAgICAgc3ByaXRlLnNldFBvc2l0aW9uKHgsIHkpO1xuICAgICAgc3ByaXRlLnNldFRpbnQocC5jcmVlZCA9PT0gJ3JlZm9ybWVkJyA/IDB4YmRlYWY1IDogMHhmN2NjYzYpO1xuICAgICAgc3ByaXRlLnNldFJvdGF0aW9uKE1hdGguc2luKHAucHJvZ3Jlc3MgKiBNYXRoLlBJICogMikgKiAwLjE2KTtcbiAgICB9XG5cbiAgICBmb3IgKGNvbnN0IFtpZCwgc3ByaXRlXSBvZiB0aGlzLnBhY2tldFNwcml0ZXMuZW50cmllcygpKSB7XG4gICAgICBpZiAoIWFjdGl2ZUlkcy5oYXMoaWQpKSB7XG4gICAgICAgIHNwcml0ZS5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMucGFja2V0U3ByaXRlcy5kZWxldGUoaWQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIiwgImltcG9ydCB7IEF0bGFzU2ltdWxhdGlvbiB9IGZyb20gJy4uL3NpbS9BdGxhc1NpbXVsYXRpb24nO1xuaW1wb3J0IHsgU291bmRDb250cm9sbGVyIH0gZnJvbSAnLi4vYXVkaW8vU291bmRDb250cm9sbGVyJztcbmltcG9ydCB7IEF0bGFzU2NlbmUgfSBmcm9tICcuLi9zY2VuZXMvQXRsYXNTY2VuZSc7XG5pbXBvcnQgeyBIaXN0b3JpY2FsRXZlbnQsIFRvb2xJZCB9IGZyb20gJy4uL3R5cGVzJztcbmltcG9ydCB7IEVORF9ZRUFSLCBTVEFSVF9ZRUFSLCBUT09MUyB9IGZyb20gJy4uL2RhdGEvYXRsYXNEYXRhJztcblxuZXhwb3J0IGNsYXNzIEh1ZENvbnRyb2xsZXIge1xuICBwcml2YXRlIHNpbTogQXRsYXNTaW11bGF0aW9uO1xuICBwcml2YXRlIHNvdW5kQ3RybDogU291bmRDb250cm9sbGVyO1xuICBwcml2YXRlIGdldFNjZW5lOiAoKSA9PiBBdGxhc1NjZW5lIHwgbnVsbDtcblxuICBwcml2YXRlIGh1ZFJvb3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRpdGxlT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZXZlbnRPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBoZWxwT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZW5kT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgcmlnaHRDb2x1bW46IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRvb2xiYXJFbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdG9vbEhpbnRFbDogSFRNTEVsZW1lbnQ7XG5cbiAgcHJpdmF0ZSBsYXN0RXZlbnRJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgbGFzdFNjcmVlbjogc3RyaW5nID0gJyc7XG5cbiAgY29uc3RydWN0b3Ioc2ltOiBBdGxhc1NpbXVsYXRpb24sIHNvdW5kQ3RybDogU291bmRDb250cm9sbGVyLCBnZXRTY2VuZTogKCkgPT4gQXRsYXNTY2VuZSB8IG51bGwpIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLnNvdW5kQ3RybCA9IHNvdW5kQ3RybDtcbiAgICB0aGlzLmdldFNjZW5lID0gZ2V0U2NlbmU7XG5cbiAgICB0aGlzLmh1ZFJvb3QgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXJvb3QnKSE7XG4gICAgdGhpcy50aXRsZU92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndGl0bGUtb3ZlcmxheScpITtcbiAgICB0aGlzLmV2ZW50T3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdldmVudC1vdmVybGF5JykhO1xuICAgIHRoaXMuaGVscE92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGVscC1vdmVybGF5JykhO1xuICAgIHRoaXMuZW5kT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdlbmQtb3ZlcmxheScpITtcbiAgICB0aGlzLnJpZ2h0Q29sdW1uID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3JpZ2h0LWNvbHVtbicpITtcbiAgICB0aGlzLnRvb2xiYXJFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b29sYmFyJykhO1xuICAgIHRoaXMudG9vbEhpbnRFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b29sLWhpbnQtcGlsbCcpITtcblxuICAgIHRoaXMuYnVpbGRUb29sYmFyKCk7XG4gICAgdGhpcy5iaW5kQ29udHJvbHMoKTtcblxuICAgIHRoaXMuc2ltLm9uKCdzdGF0ZUNoYW5nZWQnLCAoKSA9PiB0aGlzLnJlbmRlcigpKTtcbiAgICB0aGlzLnNpbS5vbignZXZlbnRUcmlnZ2VyZWQnLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kQ3RybC5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnKTtcbiAgICAgIHRoaXMucmVuZGVyKCk7XG4gICAgfSk7XG5cbiAgICAvLyBTdGFydCBjb2xsYXBzZWQgb24gdmVyeSBzbWFsbCBtb2JpbGUgc2NyZWVucyBzbyBtYXAgc3RheXMgdW5jbHV0dGVyZWRcbiAgICBpZiAod2luZG93LmlubmVyV2lkdGggPD0gNjgwIHx8IHdpbmRvdy5pbm5lckhlaWdodCA8PSA0NjApIHtcbiAgICAgIHRoaXMucmlnaHRDb2x1bW4uY2xhc3NMaXN0LmFkZCgnY29sbGFwc2VkJyk7XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXIoKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRUb29sYmFyKCk6IHZvaWQge1xuICAgIHRoaXMudG9vbGJhckVsLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgdG9vbCBvZiBUT09MUykge1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnYnV0dG9uJyk7XG4gICAgICBidG4uY2xhc3NOYW1lID0gJ3Rvb2wtYnRuJztcbiAgICAgIGJ0bi5kYXRhc2V0LnRvb2wgPSB0b29sLmlkO1xuICAgICAgYnRuLmlubmVySFRNTCA9IGBcbiAgICAgICAgPHNwYW4gY2xhc3M9XCJ0b29sLW5hbWVcIj4ke3Rvb2wubmFtZX08L3NwYW4+XG4gICAgICAgIDxzcGFuIGNsYXNzPVwidG9vbC1jb3N0XCIgZGF0YS1jb3N0LWZvcj1cIiR7dG9vbC5pZH1cIj48L3NwYW4+XG4gICAgICBgO1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICB0aGlzLnNvdW5kQ3RybC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICB0aGlzLnNvdW5kQ3RybC5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgICB0aGlzLnNpbS5zZWxlY3RUb29sKHRvb2wuaWQpO1xuICAgICAgfSk7XG4gICAgICB0aGlzLnRvb2xiYXJFbC5hcHBlbmRDaGlsZChidG4pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYmluZENvbnRyb2xzKCk6IHZvaWQge1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3RhcnQtZ2FtZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRDdHJsLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kQ3RybC5wbGF5U2Z4KCd0cmVhdHlfc2VhbCcpO1xuICAgICAgdGhpcy5zaW0uc3RhcnRHYW1lKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXJlc3RhcnQtZ2FtZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRDdHJsLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnNvdW5kQ3RybC5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnKTtcbiAgICAgIHRoaXMuc2ltLnJlc2V0KCdwbGF5aW5nJyk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXBhdXNlJyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZEN0cmwucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZCghdGhpcy5zaW0ucGF1c2VkKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRDdHJsLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZXRTcGVlZCgxKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRDdHJsLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLnNpbS5zZXRTcGVlZCgyKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbXV0ZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIGNvbnN0IG11dGVkID0gdGhpcy5zb3VuZEN0cmwudG9nZ2xlTXV0ZSgpO1xuICAgICAgY29uc3QgYnRuID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJyk7XG4gICAgICBpZiAoYnRuKSBidG4udGV4dENvbnRlbnQgPSBtdXRlZCA/ICdcdUQ4M0RcdUREMDcnIDogJ1x1RDgzRFx1REQwQSc7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWhlbHAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kQ3RybC5wbGF5U2Z4KCdwYXBlcl9ydXN0bGUnKTtcbiAgICAgIHRoaXMuaGVscE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgICB0aGlzLnNpbS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWNsb3NlLWhlbHAnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kQ3RybC5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5oZWxwT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCdoaWRkZW4nKTtcbiAgICAgIHRoaXMuc2ltLnNldFBhdXNlZChmYWxzZSk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXRvZ2dsZS1pbnNwZWN0b3InKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kQ3RybC5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5yaWdodENvbHVtbi5jbGFzc0xpc3QudG9nZ2xlKCdjb2xsYXBzZWQnKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tem9vbS1pbicpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmRDdHJsLnBsYXlTZngoJ3VpX2NsaWNrJyk7XG4gICAgICB0aGlzLmdldFNjZW5lKCk/LmFkanVzdFpvb20oMC4xNik7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXpvb20tb3V0Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5zb3VuZEN0cmwucGxheVNmeCgndWlfY2xpY2snKTtcbiAgICAgIHRoaXMuZ2V0U2NlbmUoKT8uYWRqdXN0Wm9vbSgtMC4xNik7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXpvb20tcmVzZXQnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kQ3RybC5wbGF5U2Z4KCd1aV9jbGljaycpO1xuICAgICAgdGhpcy5nZXRTY2VuZSgpPy5yZXNldENhbWVyYVZpZXcoKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyBmb3IgZGVza3RvcCBjb21mb3J0XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCAoZSkgPT4ge1xuICAgICAgaWYgKHRoaXMuc2ltLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMuc2ltLmFjdGl2ZUV2ZW50KSByZXR1cm47XG4gICAgICBpZiAoZS5jb2RlID09PSAnU3BhY2UnKSB7XG4gICAgICAgIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgdGhpcy5zaW0uc2V0UGF1c2VkKCF0aGlzLnNpbS5wYXVzZWQpO1xuICAgICAgfSBlbHNlIGlmIChlLmtleSA+PSAnMScgJiYgZS5rZXkgPD0gJzcnKSB7XG4gICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihlLmtleSkgLSAxO1xuICAgICAgICBpZiAoVE9PTFNbaWR4XSkgdGhpcy5zaW0uc2VsZWN0VG9vbChUT09MU1tpZHhdLmlkKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoKTogdm9pZCB7XG4gICAgY29uc3Qgc25hcCA9IHRoaXMuc2ltLmdldFNuYXBzaG90KCk7XG5cbiAgICAvLyBTY3JlZW4gb3ZlcmxheXNcbiAgICB0aGlzLnRpdGxlT3ZlcmxheS5jbGFzc0xpc3QudG9nZ2xlKCdoaWRkZW4nLCBzbmFwLnNjcmVlbiAhPT0gJ3RpdGxlJyk7XG4gICAgdGhpcy5odWRSb290LmNsYXNzTGlzdC50b2dnbGUoJ2h1ZC1oaWRkZW4nLCBzbmFwLnNjcmVlbiA9PT0gJ3RpdGxlJyk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIGlmICh0aGlzLmxhc3RTY3JlZW4gIT09ICdnYW1lb3ZlcicpIHtcbiAgICAgICAgdGhpcy5yZW5kZXJFbmRNb2RhbChzbmFwKTtcbiAgICAgICAgdGhpcy5zb3VuZEN0cmwucGxheVNmeChzbmFwLnZpY3RvcnkgPyAndHJlYXR5X3NlYWwnIDogJ2VtYmFyZ29fYmVsbCcpO1xuICAgICAgfVxuICAgICAgdGhpcy5lbmRPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ2hpZGRlbicpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmVuZE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuICAgIHRoaXMubGFzdFNjcmVlbiA9IHNuYXAuc2NyZWVuO1xuXG4gICAgLy8gSGlzdG9yaWNhbCBFdmVudCBNb2RhbFxuICAgIGlmIChzbmFwLmFjdGl2ZUV2ZW50KSB7XG4gICAgICBpZiAodGhpcy5sYXN0RXZlbnRJZCAhPT0gc25hcC5hY3RpdmVFdmVudC5pZCkge1xuICAgICAgICB0aGlzLnJlbmRlckV2ZW50TW9kYWwoc25hcC5hY3RpdmVFdmVudCk7XG4gICAgICAgIHRoaXMubGFzdEV2ZW50SWQgPSBzbmFwLmFjdGl2ZUV2ZW50LmlkO1xuICAgICAgfVxuICAgICAgdGhpcy5ldmVudE92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgnaGlkZGVuJyk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMubGFzdEV2ZW50SWQgPSBudWxsO1xuICAgICAgdGhpcy5ldmVudE92ZXJsYXkuY2xhc3NMaXN0LmFkZCgnaGlkZGVuJyk7XG4gICAgfVxuXG4gICAgLy8gVG9wIGJhciBzdGF0c1xuICAgIHRoaXMuc2V0VGV4dCgnaHVkLXllYXInLCBTdHJpbmcoc25hcC55ZWFyKSk7XG4gICAgdGhpcy5zZXRUZXh0KCdodWQtaW5rJywgU3RyaW5nKHNuYXAuaW5rKSk7XG4gICAgdGhpcy5zZXRUZXh0KCdodWQtZHVjYXRzJywgU3RyaW5nKHNuYXAuZHVjYXRzKSk7XG4gICAgdGhpcy5zZXRUZXh0KCdodWQtaW5mbHVlbmNlJywgU3RyaW5nKHNuYXAuaW5mbHVlbmNlKSk7XG4gICAgdGhpcy5zZXRUZXh0KCdodWQtY2F0aG9saWMtcGN0JywgYCR7c25hcC5jYXRob2xpY1BjdH0lYCk7XG4gICAgdGhpcy5zZXRUZXh0KCdodWQtcmVmb3JtZWQtcGN0JywgYCR7c25hcC5yZWZvcm1lZFBjdH0lYCk7XG4gICAgdGhpcy5zZXRUZXh0KCdodWQtc3RhYmlsaXR5LXBjdCcsIGAke3NuYXAuc3RhYmlsaXR5fSVgKTtcblxuICAgIGNvbnN0IGJhckNhdGggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLWNhdGhvbGljJyk7XG4gICAgY29uc3QgYmFyUmVmID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Jhci1yZWZvcm1lZCcpO1xuICAgIGNvbnN0IGJhclN0YWIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYmFyLXN0YWJpbGl0eScpO1xuICAgIGlmIChiYXJDYXRoKSBiYXJDYXRoLnN0eWxlLndpZHRoID0gYCR7c25hcC5jYXRob2xpY1BjdH0lYDtcbiAgICBpZiAoYmFyUmVmKSBiYXJSZWYuc3R5bGUud2lkdGggPSBgJHtzbmFwLnJlZm9ybWVkUGN0fSVgO1xuICAgIGlmIChiYXJTdGFiKSB7XG4gICAgICBiYXJTdGFiLnN0eWxlLndpZHRoID0gYCR7c25hcC5zdGFiaWxpdHl9JWA7XG4gICAgICBiYXJTdGFiLmNsYXNzTGlzdC50b2dnbGUoJ3dhcm4nLCBzbmFwLnN0YWJpbGl0eSA8IDU1ICYmIHNuYXAuc3RhYmlsaXR5ID49IDMwKTtcbiAgICAgIGJhclN0YWIuY2xhc3NMaXN0LnRvZ2dsZSgnZGFuZ2VyJywgc25hcC5zdGFiaWxpdHkgPCAzMCk7XG4gICAgfVxuXG4gICAgLy8gU3BlZWQgYnV0dG9uc1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcGF1c2UnKT8uY2xhc3NMaXN0LnRvZ2dsZSgnYWN0aXZlJywgc25hcC5wYXVzZWQpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tc3BlZWQtMScpPy5jbGFzc0xpc3QudG9nZ2xlKCdhY3RpdmUnLCAhc25hcC5wYXVzZWQgJiYgc25hcC5zcGVlZCA9PT0gMSk7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zcGVlZC0yJyk/LmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsICFzbmFwLnBhdXNlZCAmJiBzbmFwLnNwZWVkID09PSAyKTtcblxuICAgIC8vIE9iamVjdGl2ZSB0cmFja2VyXG4gICAgdGhpcy5zZXRUZXh0KCdodWQtZXJhLXByb2dyZXNzJywgYCR7c25hcC55ZWFyIC0gU1RBUlRfWUVBUn0gLyAke0VORF9ZRUFSIC0gU1RBUlRfWUVBUn0geXJzYCk7XG4gICAgY29uc3Qgb2JqVHJlYXRpZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2JqLXRyZWF0aWVzJyk7XG4gICAgaWYgKG9ialRyZWF0aWVzKSB7XG4gICAgICBvYmpUcmVhdGllcy5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgc25hcC50cmVhdGllc1NpZ25lZCA+PSBzbmFwLnRhcmdldFRyZWF0aWVzKTtcbiAgICAgIG9ialRyZWF0aWVzLnF1ZXJ5U2VsZWN0b3IoJ3N0cm9uZycpIS50ZXh0Q29udGVudCA9IGAke3NuYXAudHJlYXRpZXNTaWduZWR9IC8gJHtzbmFwLnRhcmdldFRyZWF0aWVzfWA7XG4gICAgfVxuICAgIGNvbnN0IG9ialByZXNzZXMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnb2JqLXByZXNzZXMnKTtcbiAgICBpZiAob2JqUHJlc3Nlcykge1xuICAgICAgb2JqUHJlc3Nlcy5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgc25hcC5hY3RpdmVQcmVzc2VzID49IHNuYXAudGFyZ2V0UHJlc3Nlcyk7XG4gICAgICBvYmpQcmVzc2VzLnF1ZXJ5U2VsZWN0b3IoJ3N0cm9uZycpIS50ZXh0Q29udGVudCA9IGAke3NuYXAuYWN0aXZlUHJlc3Nlc30gLyAke3NuYXAudGFyZ2V0UHJlc3Nlc31gO1xuICAgIH1cbiAgICBjb25zdCBvYmpTdGFiID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ29iai1zdGFiaWxpdHknKTtcbiAgICBpZiAob2JqU3RhYikge1xuICAgICAgb2JqU3RhYi5jbGFzc0xpc3QudG9nZ2xlKCdkb25lJywgc25hcC5zdGFiaWxpdHkgPiAyMCk7XG4gICAgICBvYmpTdGFiLnF1ZXJ5U2VsZWN0b3IoJ3N0cm9uZycpIS50ZXh0Q29udGVudCA9IGAke3NuYXAuc3RhYmlsaXR5fSVgO1xuICAgIH1cblxuICAgIC8vIFRvb2xiYXIgYWN0aXZlIHN0YXRlICYgY29zdHNcbiAgICBjb25zdCBhY3RpdmVUb29sRGVmID0gVE9PTFMuZmluZCgodCkgPT4gdC5pZCA9PT0gc25hcC5zZWxlY3RlZFRvb2wpO1xuICAgIGlmIChhY3RpdmVUb29sRGVmKSB7XG4gICAgICB0aGlzLnRvb2xIaW50RWwudGV4dENvbnRlbnQgPSBhY3RpdmVUb29sRGVmLmhpbnQ7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCB0b29sIG9mIFRPT0xTKSB7XG4gICAgICBjb25zdCBidG4gPSB0aGlzLnRvb2xiYXJFbC5xdWVyeVNlbGVjdG9yKGBbZGF0YS10b29sPVwiJHt0b29sLmlkfVwiXWApO1xuICAgICAgaWYgKGJ0bikgYnRuLmNsYXNzTGlzdC50b2dnbGUoJ2FjdGl2ZScsIHNuYXAuc2VsZWN0ZWRUb29sID09PSB0b29sLmlkKTtcbiAgICAgIGNvbnN0IGNvc3RTcGFuID0gdGhpcy50b29sYmFyRWwucXVlcnlTZWxlY3RvcihgW2RhdGEtY29zdC1mb3I9XCIke3Rvb2wuaWR9XCJdYCk7XG4gICAgICBpZiAoY29zdFNwYW4pIHtcbiAgICAgICAgY29uc3QgYyA9IHRoaXMuc2ltLmdldEVmZmVjdGl2ZUNvc3QodG9vbC5pZCk7XG4gICAgICAgIGNvbnN0IHBhcnRzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgICBpZiAoYy5kdWNhdHMgPiAwKSBwYXJ0cy5wdXNoKGAke2MuZHVjYXRzfURgKTtcbiAgICAgICAgaWYgKGMuaW5rID4gMCkgcGFydHMucHVzaChgJHtjLmlua31JYCk7XG4gICAgICAgIGlmIChjLmluZmx1ZW5jZSA+IDApIHBhcnRzLnB1c2goYCR7Yy5pbmZsdWVuY2V9SW5mYCk7XG4gICAgICAgIGNvc3RTcGFuLnRleHRDb250ZW50ID0gcGFydHMubGVuZ3RoID4gMCA/IHBhcnRzLmpvaW4oJyBcdTAwQjcgJykgOiAnRnJlZSc7XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXJJbnNwZWN0b3IoKTtcbiAgICB0aGlzLnJlbmRlckNocm9uaWNsZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJJbnNwZWN0b3IoKTogdm9pZCB7XG4gICAgY29uc3QgY2l0eSA9IHRoaXMuc2ltLmNpdGllc1t0aGlzLnNpbS5zZWxlY3RlZENpdHldO1xuICAgIGlmICghY2l0eSkgcmV0dXJuO1xuXG4gICAgdGhpcy5zZXRUZXh0KCdpbnNwLW5hbWUnLCBjaXR5Lm5hbWUpO1xuICAgIHRoaXMuc2V0VGV4dCgnaW5zcC1yZWdpb24nLCBjaXR5LnJlZ2lvbik7XG5cbiAgICBjb25zdCByZWZQY3QgPSBNYXRoLnJvdW5kKGNpdHkucmVmb3JtZWRQY3QpO1xuICAgIGNvbnN0IGNhdGhQY3QgPSAxMDAgLSByZWZQY3Q7XG4gICAgY29uc3QgZG9taW5hbnRMYWJlbCA9IHJlZlBjdCA+PSA1MCA/IGBSZWZvcm1lZCAke3JlZlBjdH0lYCA6IGBDYXRob2xpYyAke2NhdGhQY3R9JWA7XG4gICAgdGhpcy5zZXRUZXh0KCdpbnNwLWNvbmZlc3Npb24nLCBkb21pbmFudExhYmVsKTtcbiAgICB0aGlzLnNldFRleHQoJ2luc3AtbGl0ZXJhY3knLCBgJHtNYXRoLnJvdW5kKGNpdHkubGl0ZXJhY3kpfSVgKTtcbiAgICB0aGlzLnNldFRleHQoJ2luc3Atc3RhYmlsaXR5JywgYCR7TWF0aC5yb3VuZChjaXR5LnN0YWJpbGl0eSl9JWApO1xuXG4gICAgY29uc3QgaW5zcENhdGggPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1iYXItY2F0aCcpO1xuICAgIGNvbnN0IGluc3BSZWYgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaW5zcC1iYXItcmVmJyk7XG4gICAgaWYgKGluc3BDYXRoKSBpbnNwQ2F0aC5zdHlsZS53aWR0aCA9IGAke2NhdGhQY3R9JWA7XG4gICAgaWYgKGluc3BSZWYpIGluc3BSZWYuc3R5bGUud2lkdGggPSBgJHtyZWZQY3R9JWA7XG5cbiAgICAvLyBTdGF0dXMgdGFnc1xuICAgIGNvbnN0IHRhZ3NFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXRhZ3MnKTtcbiAgICBpZiAodGFnc0VsKSB7XG4gICAgICBjb25zdCB0YWdzOiBzdHJpbmdbXSA9IFtdO1xuICAgICAgaWYgKGNpdHkudHJlYXR5U2lnbmVkKSB7XG4gICAgICAgIHRhZ3MucHVzaChgPHNwYW4gY2xhc3M9XCJzdGF0dXMtdGFnIHRyZWF0eVwiPlRyZWF0eTogJHtjaXR5LnRyZWF0eUNyZWVkID09PSAncmVmb3JtZWQnID8gJ1JlZm9ybWVkJyA6ICdDYXRob2xpYyd9PC9zcGFuPmApO1xuICAgICAgfVxuICAgICAgaWYgKGNpdHkuZW1iYXJnb2VkKSB7XG4gICAgICAgIHRhZ3MucHVzaCgnPHNwYW4gY2xhc3M9XCJzdGF0dXMtdGFnIGVtYmFyZ29cIj5Sb3lhbCBFbWJhcmdvITwvc3Bhbj4nKTtcbiAgICAgIH1cbiAgICAgIGlmIChjaXR5Lmhhc1ByZXNzKSB0YWdzLnB1c2goJzxzcGFuIGNsYXNzPVwic3RhdHVzLXRhZ1wiPlByaW50aW5nIFByZXNzPC9zcGFuPicpO1xuICAgICAgaWYgKGNpdHkuaGFzVW5kZXJncm91bmQpIHRhZ3MucHVzaCgnPHNwYW4gY2xhc3M9XCJzdGF0dXMtdGFnXCI+VW5kZXJncm91bmQgUHJlc3M8L3NwYW4+Jyk7XG4gICAgICBpZiAoY2l0eS5oYXNVbml2ZXJzaXR5KSB0YWdzLnB1c2goJzxzcGFuIGNsYXNzPVwic3RhdHVzLXRhZ1wiPlVuaXZlcnNpdHk8L3NwYW4+Jyk7XG4gICAgICBpZiAoY2l0eS5oYXNDb2xsZWdlKSB0YWdzLnB1c2goJzxzcGFuIGNsYXNzPVwic3RhdHVzLXRhZ1wiPkNvbGxlZ2U8L3NwYW4+Jyk7XG4gICAgICBpZiAoY2l0eS50cmFuc2xhdGlvbkxldmVsID4gMCkgdGFncy5wdXNoKGA8c3BhbiBjbGFzcz1cInN0YXR1cy10YWdcIj5WZXJuYWN1bGFyIEx2LiR7Y2l0eS50cmFuc2xhdGlvbkxldmVsfTwvc3Bhbj5gKTtcbiAgICAgIGlmICh0YWdzLmxlbmd0aCA9PT0gMCkgdGFncy5wdXNoKCc8c3BhbiBjbGFzcz1cInN0YXR1cy10YWdcIj5ObyBQcmludCBTdHJ1Y3R1cmVzPC9zcGFuPicpO1xuICAgICAgdGFnc0VsLmlubmVySFRNTCA9IHRhZ3Muam9pbignJyk7XG4gICAgfVxuXG4gICAgLy8gUXVpY2stYWN0aW9uIGJ1dHRvbnMgZm9yIHRoZSBzZWxlY3RlZCBjaXR5XG4gICAgY29uc3QgcWFFbCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdpbnNwLXF1aWNrLWFjdGlvbnMnKTtcbiAgICBpZiAocWFFbCkge1xuICAgICAgY29uc3QgcXVpY2tUb29sczogeyBpZDogVG9vbElkOyBsYWJlbDogc3RyaW5nOyBkaXNhYmxlZDogYm9vbGVhbiB9W10gPSBbXG4gICAgICAgIHsgaWQ6ICdwcmVzcycsIGxhYmVsOiAnKyBQcmVzcycsIGRpc2FibGVkOiBjaXR5Lmhhc1ByZXNzIHx8ICF0aGlzLnNpbS5jYW5BZmZvcmQoJ3ByZXNzJykgfSxcbiAgICAgICAgeyBpZDogJ3RyYW5zbGF0aW9uJywgbGFiZWw6ICcrIFRyYW5zbGF0ZScsIGRpc2FibGVkOiBjaXR5LnRyYW5zbGF0aW9uTGV2ZWwgPj0gMiB8fCAhdGhpcy5zaW0uY2FuQWZmb3JkKCd0cmFuc2xhdGlvbicpIH0sXG4gICAgICAgIHsgaWQ6ICdkaXNwdXRhdGlvbicsIGxhYmVsOiAnRGViYXRlICgrSW5mKScsIGRpc2FibGVkOiBjaXR5LmRpc3B1dGF0aW9uQ29vbGRvd24gPiAwIHx8ICF0aGlzLnNpbS5jYW5BZmZvcmQoJ2Rpc3B1dGF0aW9uJykgfSxcbiAgICAgICAgeyBpZDogJ3VuZGVyZ3JvdW5kJywgbGFiZWw6IGNpdHkuZW1iYXJnb2VkID8gJ0JyZWFrIEVtYmFyZ28nIDogJysgVW5kZXJncm91bmQnLCBkaXNhYmxlZDogIXRoaXMuc2ltLmNhbkFmZm9yZCgndW5kZXJncm91bmQnKSB9LFxuICAgICAgICB7IGlkOiAnY29sbGVnZScsIGxhYmVsOiAnKyBDb2xsZWdlJywgZGlzYWJsZWQ6ICF0aGlzLnNpbS5jYW5BZmZvcmQoJ2NvbGxlZ2UnKSB9LFxuICAgICAgICB7IGlkOiAndHJlYXR5JywgbGFiZWw6ICdTZWFsIFRyZWF0eScsIGRpc2FibGVkOiBjaXR5LnRyZWF0eVNpZ25lZCB8fCAhdGhpcy5zaW0uY2FuQWZmb3JkKCd0cmVhdHknKSB9LFxuICAgICAgXTtcblxuICAgICAgcWFFbC5pbm5lckhUTUwgPSAnJztcbiAgICAgIGZvciAoY29uc3QgcXQgb2YgcXVpY2tUb29scykge1xuICAgICAgICBjb25zdCBidG4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdidXR0b24nKTtcbiAgICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4tcXVpY2snO1xuICAgICAgICBidG4udGV4dENvbnRlbnQgPSBxdC5sYWJlbDtcbiAgICAgICAgYnRuLmRpc2FibGVkID0gcXQuZGlzYWJsZWQ7XG4gICAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgICB0aGlzLnNvdW5kQ3RybC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgICAgIHRoaXMuc2ltLmFwcGx5VG9vbChxdC5pZCwgY2l0eS5pZCk7XG4gICAgICAgIH0pO1xuICAgICAgICBxYUVsLmFwcGVuZENoaWxkKGJ0bik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJDaHJvbmljbGUoKTogdm9pZCB7XG4gICAgY29uc3QgbGlzdEVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Nocm9uaWNsZS1saXN0Jyk7XG4gICAgaWYgKCFsaXN0RWwpIHJldHVybjtcbiAgICBsaXN0RWwuaW5uZXJIVE1MID0gdGhpcy5zaW0ubG9nc1xuICAgICAgLnNsaWNlKDAsIDUpXG4gICAgICAubWFwKFxuICAgICAgICAoZW50cnkpID0+XG4gICAgICAgICAgYDxkaXYgY2xhc3M9XCJsb2ctZW50cnkgJHtlbnRyeS5raW5kfVwiPjxzcGFuIGNsYXNzPVwibG9nLXllYXJcIj4ke2VudHJ5LnllYXJ9PC9zcGFuPiR7ZW50cnkudGV4dH08L2Rpdj5gXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckV2ZW50TW9kYWwoZXY6IEhpc3RvcmljYWxFdmVudCk6IHZvaWQge1xuICAgIHRoaXMuc2V0VGV4dCgnZXZlbnQteWVhci1waWxsJywgYFllYXIgJHtldi55ZWFyfSBcdTIwMjIgSGlzdG9yaWNhbCBEaXNwYXRjaGApO1xuICAgIHRoaXMuc2V0VGV4dCgnZXZlbnQtdGl0bGUnLCBldi50aXRsZSk7XG4gICAgdGhpcy5zZXRUZXh0KCdldmVudC1ib2R5JywgZXYuZGVzY3JpcHRpb24pO1xuXG4gICAgY29uc3QgY2hvaWNlc0VsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2V2ZW50LWNob2ljZXMnKTtcbiAgICBpZiAoIWNob2ljZXNFbCkgcmV0dXJuO1xuICAgIGNob2ljZXNFbC5pbm5lckhUTUwgPSAnJztcblxuICAgIGV2LmNob2ljZXMuZm9yRWFjaCgoY2hvaWNlLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGJ0biA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2J1dHRvbicpO1xuICAgICAgYnRuLmNsYXNzTmFtZSA9ICdidG4tY2hvaWNlJztcbiAgICAgIGJ0bi5pbm5lckhUTUwgPSBgXG4gICAgICAgIDxzcGFuIGNsYXNzPVwiY2hvaWNlLXRpdGxlXCI+JHtjaG9pY2UubGFiZWx9PC9zcGFuPlxuICAgICAgICA8c3BhbiBjbGFzcz1cImNob2ljZS1lZmZlY3RcIj4ke2Nob2ljZS5lZmZlY3RUZXh0fTwvc3Bhbj5cbiAgICAgIGA7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIHRoaXMuc291bmRDdHJsLnBsYXlTZngoJ2lua19zdGFtcCcpO1xuICAgICAgICB0aGlzLnNpbS5jaG9vc2VFdmVudChpZHgpO1xuICAgICAgfSk7XG4gICAgICBjaG9pY2VzRWwuYXBwZW5kQ2hpbGQoYnRuKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyRW5kTW9kYWwoc25hcDogUmV0dXJuVHlwZTxBdGxhc1NpbXVsYXRpb25bJ2dldFNuYXBzaG90J10+KTogdm9pZCB7XG4gICAgdGhpcy5zZXRUZXh0KCdlbmQtYmFkZ2UnLCBzbmFwLnZpY3RvcnkgPyBgJHtzbmFwLnllYXJ9IFx1MjAyMiBQZWFjZSBvZiBBdWdzYnVyZ2AgOiBgJHtzbmFwLnllYXJ9IFx1MjAyMiBFcmEgQ29uY2x1ZGVkYCk7XG4gICAgdGhpcy5zZXRUZXh0KCdlbmQtdGl0bGUnLCBzbmFwLnZpY3RvcnkgPyAnQ29udGluZW50YWwgU2V0dGxlbWVudCBBY2hpZXZlZCcgOiAnRnJhZ2lsZSBCb3JkZXJzIGluIDE1NTUnKTtcbiAgICB0aGlzLnNldFRleHQoJ2VuZC1ib2R5Jywgc25hcC5lbmRSZWFzb24pO1xuXG4gICAgY29uc3Qgc3VtbWFyeUVsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2VuZC1zdW1tYXJ5Jyk7XG4gICAgaWYgKHN1bW1hcnlFbCkge1xuICAgICAgc3VtbWFyeUVsLmlubmVySFRNTCA9IGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxkaXYgY2xhc3M9XCJsYWJlbFwiPlRyZWF0aWVzIFNlYWxlZDwvZGl2PjxkaXYgY2xhc3M9XCJ2YWx1ZVwiPiR7c25hcC50cmVhdGllc1NpZ25lZH0gLyAxMDwvZGl2PjwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwic3VtbWFyeS1zdGF0XCI+PGRpdiBjbGFzcz1cImxhYmVsXCI+QWN0aXZlIFByaW50IEh1YnM8L2Rpdj48ZGl2IGNsYXNzPVwidmFsdWVcIj4ke3NuYXAuYWN0aXZlUHJlc3Nlc308L2Rpdj48L2Rpdj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInN1bW1hcnktc3RhdFwiPjxkaXYgY2xhc3M9XCJsYWJlbFwiPkNvbmZlc3Npb25hbCBNYXA8L2Rpdj48ZGl2IGNsYXNzPVwidmFsdWVcIj4ke3NuYXAuY2F0aG9saWNQY3R9JSBDIFx1MDBCNyAke3NuYXAucmVmb3JtZWRQY3R9JSBSPC9kaXY+PC9kaXY+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJzdW1tYXJ5LXN0YXRcIj48ZGl2IGNsYXNzPVwibGFiZWxcIj5Qb2xpdGljYWwgU3RhYmlsaXR5PC9kaXY+PGRpdiBjbGFzcz1cInZhbHVlXCI+JHtzbmFwLnN0YWJpbGl0eX0lPC9kaXY+PC9kaXY+XG4gICAgICBgO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2V0VGV4dChpZDogc3RyaW5nLCB2YWx1ZTogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgZWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChpZCk7XG4gICAgaWYgKGVsICYmIGVsLnRleHRDb250ZW50ICE9PSB2YWx1ZSkge1xuICAgICAgZWwudGV4dENvbnRlbnQgPSB2YWx1ZTtcbiAgICB9XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCO0FBQUE7QUFBQTtBQUVBLFVBQUksTUFBTSxPQUFPLFVBQVU7QUFBM0IsVUFDSSxTQUFTO0FBU2IsZUFBUyxTQUFTO0FBQUEsTUFBQztBQVNuQixVQUFJLE9BQU8sUUFBUTtBQUNqQixlQUFPLFlBQVksdUJBQU8sT0FBTyxJQUFJO0FBTXJDLFlBQUksQ0FBQyxJQUFJLE9BQU8sRUFBRSxVQUFXLFVBQVM7QUFBQSxNQUN4QztBQVdBLGVBQVMsR0FBRyxJQUFJLFNBQVMsTUFBTTtBQUM3QixhQUFLLEtBQUs7QUFDVixhQUFLLFVBQVU7QUFDZixhQUFLLE9BQU8sUUFBUTtBQUFBLE1BQ3RCO0FBYUEsZUFBUyxZQUFZLFNBQVMsT0FBTyxJQUFJLFNBQVMsTUFBTTtBQUN0RCxZQUFJLE9BQU8sT0FBTyxZQUFZO0FBQzVCLGdCQUFNLElBQUksVUFBVSxpQ0FBaUM7QUFBQSxRQUN2RDtBQUVBLFlBQUksV0FBVyxJQUFJLEdBQUcsSUFBSSxXQUFXLFNBQVMsSUFBSSxHQUM5QyxNQUFNLFNBQVMsU0FBUyxRQUFRO0FBRXBDLFlBQUksQ0FBQyxRQUFRLFFBQVEsR0FBRyxFQUFHLFNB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QUEsTUFDakIsT0FBTztBQUFBLFFBQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxRQUNuQixPQUFPLE9BQU87QUFBQSxRQUNkLFFBQVEsT0FBTztBQUFBLE1BQ2pCO0FBQUEsTUFDQSxRQUFRO0FBQUEsUUFDTixXQUFXO0FBQUEsUUFDWCxjQUFjO0FBQUEsTUFDaEI7QUFBQSxNQUNBLE9BQU8sQ0FBQyxVQUFVO0FBQUEsSUFDcEIsQ0FBQztBQUdELFNBQUssUUFBUSxpQkFBaUIsb0JBQW9CLENBQUMsTUFBTTtBQUN2RCxRQUFFLGVBQWU7QUFBQSxJQUNuQixDQUFDO0FBRUQsVUFBTSxNQUFNLElBQUksY0FBYyxLQUFLLFdBQVcsTUFBTTtBQUNsRCxZQUFNLElBQUksS0FBSyxNQUFNLFNBQVMsWUFBWTtBQUMxQyxhQUFPLEtBQUssRUFBRSxLQUFLLFNBQVMsSUFBSSxJQUFJO0FBQUEsSUFDdEMsQ0FBQztBQUdELFdBQU8sT0FBTztBQUFBLE1BQ1osSUFBSSxRQUFRO0FBQ1YsZUFBTyxJQUFJLFlBQVk7QUFBQSxNQUN6QjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLFVBQVUsR0FBRyxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixjQUFJLEtBQUssRUFBRTtBQUFBLFFBQ2I7QUFDQSxZQUFJLE9BQU87QUFBQSxNQUNiO0FBQUEsTUFDQSxRQUFRO0FBQ04sWUFBSSxVQUFVLElBQUk7QUFBQSxNQUNwQjtBQUFBLE1BQ0EsU0FBUztBQUNQLFlBQUksVUFBVSxLQUFLO0FBQUEsTUFDckI7QUFBQSxNQUNBLFFBQVE7QUFDTixZQUFJLFVBQVU7QUFDZCxZQUFJLE9BQU87QUFBQSxNQUNiO0FBQUEsTUFDQSxVQUFVO0FBQ1IsWUFBSSxNQUFNLFNBQVM7QUFDbkIsWUFBSSxPQUFPO0FBQUEsTUFDYjtBQUFBLE1BQ0EsV0FBVyxRQUFRO0FBQ2pCLFlBQUksV0FBVyxNQUFNO0FBQUEsTUFDdkI7QUFBQSxNQUNBLFdBQVcsTUFBTTtBQUNmLFlBQUksV0FBVyxJQUFJO0FBQUEsTUFDckI7QUFBQSxNQUNBLFVBQVUsTUFBTSxRQUFRO0FBQ3RCLGVBQU8sSUFBSSxVQUFVLE1BQU0sTUFBTTtBQUFBLE1BQ25DO0FBQUEsTUFDQSxZQUFZLGFBQWE7QUFDdkIsWUFBSSxZQUFZLFdBQVc7QUFBQSxNQUM3QjtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsT0FBSyxLQUFLOyIsCiAgIm5hbWVzIjogWyJFdmVudEVtaXR0ZXIiLCAiaW1wb3J0X3BoYXNlciIsICJFdmVudEVtaXR0ZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
