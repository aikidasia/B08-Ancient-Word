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

  // ../tmp/pf-build-phaser-shim-lwk6qe/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-lwk6qe/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/scenes/LibraryScene.ts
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

  // src/data/knowledge.ts
  var WORLD_WIDTH = 1440;
  var WORLD_HEIGHT = 860;
  var REGIONS = {
    greece: {
      id: "greece",
      name: "Greece & Mediterranean",
      shortName: "Greece",
      color: 2515640,
      hex: "#2662b8",
      sailTint: 14412287,
      originPort: "Athens & Rhodes"
    },
    egypt: {
      id: "egypt",
      name: "Ptolemaic Egypt",
      shortName: "Egypt",
      color: 13734950,
      hex: "#c2831a",
      sailTint: 16772802,
      originPort: "Memphis & Syene"
    },
    persia: {
      id: "persia",
      name: "Babylon & Persia",
      shortName: "Persia",
      color: 10239346,
      hex: "#9c3d72",
      sailTint: 16243178,
      originPort: "Babylon & Susa"
    },
    india: {
      id: "india",
      name: "Mauryan India",
      shortName: "India",
      color: 2786649,
      hex: "#2a8559",
      sailTint: 14022116,
      originPort: "Pataliputra & Barygaza"
    }
  };
  var SUBJECT_WINGS = [
    {
      id: "geometry",
      name: "Geometry & Math",
      shortName: "Geometry",
      x: 245,
      y: 195,
      accentColor: 2778820,
      accentHex: "#2a66c4",
      requiredRegions: ["greece", "egypt"],
      breakthroughId: "earths_circumference"
    },
    {
      id: "astronomy",
      name: "Astronomy & Stars",
      shortName: "Astronomy",
      x: 1195,
      y: 195,
      accentColor: 8077217,
      accentHex: "#7b3fa1",
      requiredRegions: ["greece", "persia"],
      breakthroughId: "planetary_models"
    },
    {
      id: "medicine",
      name: "Medicine & Anatomy",
      shortName: "Medicine",
      x: 245,
      y: 440,
      accentColor: 2786649,
      accentHex: "#2a8559",
      requiredRegions: ["egypt", "india"],
      breakthroughId: "hellenistic_medicine"
    },
    {
      id: "geography",
      name: "Engineering & Maps",
      shortName: "Engineering",
      x: 1195,
      y: 440,
      accentColor: 12737835,
      accentHex: "#c25d2b",
      requiredRegions: ["greece", "persia"],
      breakthroughId: "hydraulic_engineering"
    }
  ];
  var BREAKTHROUGHS = [
    {
      id: "earths_circumference",
      title: "Earth's Circumference",
      wingId: "geometry",
      regions: ["greece", "egypt"],
      summary: "Greece + Egypt in Geometry & Math",
      fact: "By comparing noon shadow angles in Alexandria (Greek geometry) with Egyptian royal pace-surveyors measuring the road to Syene, Eratosthenes calculated Earth\u2019s circumference within 2% of its true size!",
      prestigeBonus: 300
    },
    {
      id: "planetary_models",
      title: "Heliocentric & Planetary Models",
      wingId: "astronomy",
      regions: ["greece", "persia"],
      summary: "Greece + Persia in Astronomy & Stars",
      fact: "Alexandrian scholars combined Greek geometric models (like Aristarchus\u2019s sun-centered hypothesis) with centuries of Babylonian eclipse and planetary clay tablets to chart the heavens.",
      prestigeBonus: 300
    },
    {
      id: "hellenistic_medicine",
      title: "Hellenistic Anatomy & Medicine",
      wingId: "medicine",
      regions: ["egypt", "india"],
      summary: "Egypt + India in Medicine & Anatomy",
      fact: "In Alexandria, physicians like Herophilus blended Egyptian surgical papyri and anatomical knowledge with Indian botanical remedies and Greek clinical observation, mapping the human pulse and nervous system.",
      prestigeBonus: 300
    },
    {
      id: "hydraulic_engineering",
      title: "Hydraulic & Mechanical Engineering",
      wingId: "geography",
      regions: ["greece", "persia"],
      summary: "Greece + Persia in Engineering & Maps",
      fact: "Combining Greek gear and lever theory (Archimedes & Ctesibius) with Persian underground qanat aqueducts and Egyptian Nile water-lifters birthed water clocks, force pumps, and irrigation screws!",
      prestigeBonus: 300
    }
  ];
  var WILDCARDS = [
    {
      id: "water_organ",
      title: "Hydraulis Water Organ",
      fact: "Unexpected cross-wing synergy! Blending music theory with hydraulic pressure inspired Ctesibius\u2019s water-powered pipe organ\u2014an ancient Alexandrian marvel.",
      prestigeBonus: 180
    },
    {
      id: "temple_doors",
      title: "Steam-Powered Temple Doors",
      fact: "Mixing mechanical geometry with ritual architecture sparked Hero of Alexandria\u2019s famous automatic temple doors powered by heated air and counterweights!",
      prestigeBonus: 180
    },
    {
      id: "star_spice_chart",
      title: "Monsoon Star-Navigation Chart",
      fact: "Pairing Indian Ocean wind logs with Mediterranean astronomy helped Hellenistic sailors cross the open sea directly to India using seasonal monsoon winds.",
      prestigeBonus: 180
    },
    {
      id: "harmonic_pulse",
      title: "Musical Pulse-Ratio Treatise",
      fact: "Blending mathematical ratios with medical observation led Alexandrian doctors to measure human heartbeats using musical rhythm patterns!",
      prestigeBonus: 180
    },
    {
      id: "pharos_mirror",
      title: "Pharos Lighthouse Mirror Optics",
      fact: "Cross-pollinating bronze metallurgy with Greek geometry refined the great curved mirrors atop the Lighthouse of Alexandria, visible miles out to sea.",
      prestigeBonus: 180
    }
  ];
  var AUTHENTIC_SCROLLS = [
    // Geometry & Math
    {
      templateId: "gr_shadow",
      title: "Shadow-Angle Geometry",
      scholar: "Eratosthenes",
      region: "greece",
      subject: "geometry",
      fact: "Measures the 7.2\xB0 noon sun angle in Alexandria during the summer solstice.",
      isForgery: false
    },
    {
      templateId: "eg_survey",
      title: "Syene Royal Pace Records",
      scholar: "Egyptian Bematists",
      region: "egypt",
      subject: "geometry",
      fact: "Precise Nile-valley surveying records measuring 5,000 stadia from Syene to Alexandria.",
      isForgery: false
    },
    {
      templateId: "gr_elements",
      title: "Elements of Geometry",
      scholar: "Euclid of Alexandria",
      region: "greece",
      subject: "geometry",
      fact: "Axioms and proofs of plane and solid geometry taught for over two millennia.",
      isForgery: false
    },
    {
      templateId: "in_numerals",
      title: "Sanskrit Calculation Sutras",
      scholar: "Indian Mathematicians",
      region: "india",
      subject: "geometry",
      fact: "Clever geometric chord methods and positional arithmetic traded via Red Sea ports.",
      isForgery: false
    },
    // Astronomy & Stars
    {
      templateId: "gr_heliocentric",
      title: "On the Sizes of Sun & Moon",
      scholar: "Aristarchus of Samos",
      region: "greece",
      subject: "astronomy",
      fact: "Proposes a bold geometric model placing the Sun at the center of the planetary system.",
      isForgery: false
    },
    {
      templateId: "pe_eclipses",
      title: "Babylonian Eclipse Tables",
      scholar: "Chaldean Astronomers",
      region: "persia",
      subject: "astronomy",
      fact: "Six centuries of meticulous lunar and planetary cycle observations from Babylon.",
      isForgery: false
    },
    {
      templateId: "pe_zodiac",
      title: "360-Degree Sky Coordinates",
      scholar: "Seleucid Scribes",
      region: "persia",
      subject: "astronomy",
      fact: "Base-60 angular measurements dividing the sky circle into 360 degrees.",
      isForgery: false
    },
    {
      templateId: "eg_decans",
      title: "Nile Star-Clock Decans",
      scholar: "Temple of Heliopolis",
      region: "egypt",
      subject: "astronomy",
      fact: "Tracks Sirius\u2019s heliacal rising to predict the annual Nile flood.",
      isForgery: false
    },
    // Medicine & Anatomy
    {
      templateId: "eg_papyri",
      title: "Surgical & Anatomy Papyri",
      scholar: "Memphis Physicians",
      region: "egypt",
      subject: "medicine",
      fact: "Centuries of Egyptian wound care, splinting, and detailed anatomical study.",
      isForgery: false
    },
    {
      templateId: "in_herbalism",
      title: "Ayurvedic Botanical Codex",
      scholar: "Mauryan Herbalists",
      region: "india",
      subject: "medicine",
      fact: "Catalogs hundreds of medicinal spices, roots, and surgical herbs from India.",
      isForgery: false
    },
    {
      templateId: "gr_pulse",
      title: "Treatise on the Human Pulse",
      scholar: "Herophilus",
      region: "greece",
      subject: "medicine",
      fact: "Distinguishes arteries from veins and connects nerves directly to the brain.",
      isForgery: false
    },
    // Engineering & Maps
    {
      templateId: "gr_screw",
      title: "Spiral Water-Screw Plans",
      scholar: "Archimedes & Ctesibius",
      region: "greece",
      subject: "geography",
      fact: "Mechanical gears, bronze pistons, and spiral screws that lift water effortlessly.",
      isForgery: false
    },
    {
      templateId: "pe_qanat",
      title: "Persian Qanat Aqueducts",
      scholar: "Susa Canal Engineers",
      region: "persia",
      subject: "geography",
      fact: "Gently sloped underground channels transporting mountain water across arid plains.",
      isForgery: false
    },
    {
      templateId: "eg_nilometer",
      title: "Nilometer & Irrigation Maps",
      scholar: "Ptolemaic Hydrologists",
      region: "egypt",
      subject: "geography",
      fact: "Stone gauges and basin canals balancing Nile floodwaters for Egyptian harvests.",
      isForgery: false
    },
    {
      templateId: "in_monsoon",
      title: "Erythraean Sea Trade Log",
      scholar: "Indian Ocean Navigators",
      region: "india",
      subject: "geography",
      fact: "Maps harbors and seasonal winds linking Alexandria\u2019s Red Sea ports to India.",
      isForgery: false
    }
  ];
  var FORGED_SCROLLS = [
    {
      templateId: "fake_flat",
      title: "Treatise on the Cube Earth",
      scholar: "\u201CDefinitely Aristotle\u201D",
      region: "greece",
      subject: "geometry",
      fact: "Claims the Mediterranean is a giant marble bathtub held up by dolphins.",
      isForgery: true,
      clue: "Suspicious seal! Signed \u201CDefinitely Aristotle\u201D in fresh wet ink."
    },
    {
      templateId: "fake_stars",
      title: "Cheese-Moon Star Charts",
      scholar: "Unknown Dock Peddler",
      region: "persia",
      subject: "astronomy",
      fact: "Insists eclipses happen when giant sky-goats nibble on the Moon.",
      isForgery: true,
      clue: "Cracked wax seal & smudged forged cuneiform!"
    },
    {
      templateId: "fake_elixir",
      title: "Gold-Dust Snail Elixir",
      scholar: "Self-Proclaimed Oracle",
      region: "egypt",
      subject: "medicine",
      fact: "Promises instant invisibility if you swallow three bronze coins at noon.",
      isForgery: true,
      clue: "Counterfeit papyrus! Contains obvious charlatan nonsense."
    },
    {
      templateId: "fake_river",
      title: "Map of the Uphill Nile",
      scholar: "Shady Merchant",
      region: "india",
      subject: "geography",
      fact: "Draws Alexandria upside down and claims rivers flow uphill on Tuesdays.",
      isForgery: true,
      clue: "Forgery alert! Sloppy counterfeit ink and absurd geography."
    }
  ];
  function getWingDef(id) {
    return SUBJECT_WINGS.find((w) => w.id === id) || SUBJECT_WINGS[0];
  }
  function getBreakthroughForWing(id) {
    return BREAKTHROUGHS.find((b) => b.wingId === id);
  }

  // src/scenes/LibraryScene.ts
  var BERTHS = [
    { index: 0, x: 245, dockY: 742, waterY: 910, pierX: 245, pierTopY: 635 },
    { index: 1, x: 545, dockY: 742, waterY: 910, pierX: 545, pierTopY: 635 },
    { index: 2, x: 895, dockY: 742, waterY: 910, pierX: 895, pierTopY: 635 },
    { index: 3, x: 1195, dockY: 742, waterY: 910, pierX: 1195, pierTopY: 635 }
  ];
  var ROTUNDA_X = 720;
  var ROTUNDA_Y = 335;
  var DESK_X = 720;
  var DESK_Y = 425;
  var BRAZIER_X = 910;
  var BRAZIER_Y = 445;
  var ARCHIVIST_SPEED = 270;
  var COPYIST_SPEED = 235;
  var LECTURE_COOLDOWN = 16;
  var LibraryScene = class extends import_phaser.default.Scene {
    callbacks;
    // Game state
    sceneReady = false;
    pendingStart = false;
    screen = "title";
    modalPaused = false;
    paused = false;
    pressure = 10;
    prestige = 0;
    bestPrestige = 0;
    breakthroughsUnlocked = [];
    wildcardsUnlocked = 0;
    forgeriesDebunked = 0;
    victory = false;
    endlessMode = false;
    lectureCooldown = 0;
    shipSpawnTimer = 1;
    scrollCounter = 0;
    elapsedTime = 0;
    hudSyncTimer = 0;
    hintText = "Click a docked ship to dispatch a copyist, then catalog scrolls into Subject Wings!";
    // Entities
    playerSprite;
    playerCarriedBadge;
    playerCarriedScroll = null;
    playerMoveTarget = null;
    playerAnim = "archivist_idle";
    playerActionTimer = 0;
    playerFacingLeft = false;
    copyists = [];
    ships = [];
    wings = /* @__PURE__ */ new Map();
    deskScrolls = [];
    deskScrollNodes = [];
    beams = [];
    // Visual helpers
    beamGraphics;
    waveGraphics;
    dustMotes = [];
    moteGraphics;
    dragGhost = null;
    draggingScroll = null;
    brazierRing;
    lecturePulseRadius = 0;
    lecturePulseAlpha = 0;
    // Input
    cursors;
    keyW;
    keyA;
    keyS;
    keyD;
    keyE;
    keySpace;
    keyL;
    animMeta = {};
    onResizeBound;
    constructor() {
      super({ key: "LibraryScene" });
    }
    setCallbacks(callbacks) {
      this.callbacks = callbacks;
    }
    preload() {
      this.load.image("bg_library", "assets/backgrounds/library_hall.png");
      this.load.image("sprite_archivist_static", "assets/archivist_idle.png");
      this.load.image("sprite_copyist_static", "assets/copyist_idle.png");
      this.load.image("sprite_ship", "assets/sprites/merchant_ship.png");
      this.load.image("sprite_shelf", "assets/sprites/scroll_shelf.png");
      this.load.image("sprite_column", "assets/sprites/marble_column.png");
      this.load.image("sprite_lectern", "assets/sprites/lectern_desk.png");
      this.load.image("sprite_scroll", "assets/sprites/scroll_item.png");
      const packs = [
        "archivist_idle",
        "archivist_walk",
        "archivist_lecture",
        "copyist_idle",
        "copyist_walk"
      ];
      for (const key of packs) {
        this.load.pack(`${key}_pack`, `assets/${key}/pack.json`);
      }
    }
    init() {
      this.sceneReady = false;
      this.screen = "title";
      this.modalPaused = false;
      this.paused = false;
      this.pressure = 10;
      this.prestige = 0;
      this.breakthroughsUnlocked = [];
      this.wildcardsUnlocked = 0;
      this.forgeriesDebunked = 0;
      this.victory = false;
      this.endlessMode = false;
      this.lectureCooldown = 0;
      this.shipSpawnTimer = 1.2;
      this.scrollCounter = 0;
      this.elapsedTime = 0;
      this.hudSyncTimer = 0;
      this.playerCarriedScroll = null;
      this.playerMoveTarget = null;
      this.playerAnim = "archivist_idle";
      this.playerActionTimer = 0;
      this.playerFacingLeft = false;
      this.copyists = [];
      this.ships = [];
      this.wings = /* @__PURE__ */ new Map();
      this.deskScrolls = [];
      this.deskScrollNodes = [];
      this.beams = [];
      this.draggingScroll = null;
      this.dragGhost = null;
      this.lecturePulseRadius = 0;
      this.lecturePulseAlpha = 0;
      this.hintText = "Click a docked ship to dispatch a copyist, then catalog scrolls into Subject Wings!";
    }
    create() {
      this.cameras.main.setBackgroundColor("#16395c");
      this.readAnimationMetadata();
      loadState("scrolls_of_alexandria_stats", { bestPrestige: 0 }).then((saved) => {
        if (saved && typeof saved.bestPrestige === "number") {
          this.bestPrestige = Math.max(this.bestPrestige, saved.bestPrestige);
        }
      });
      const bg = this.add.image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, "bg_library");
      bg.setDisplaySize(WORLD_WIDTH, WORLD_HEIGHT);
      bg.setDepth(0);
      this.waveGraphics = this.add.graphics().setDepth(2);
      this.moteGraphics = this.add.graphics().setDepth(45);
      this.dustMotes = [];
      for (let i = 0; i < 28; i++) {
        this.dustMotes.push({
          x: Math.random() * WORLD_WIDTH,
          y: Math.random() * 600,
          r: 1.4 + Math.random() * 2.4,
          vx: 6 + Math.random() * 10,
          vy: 3 + Math.random() * 7,
          a: 0.2 + Math.random() * 0.45
        });
      }
      const colPositions = [
        { x: 470, y: 120 },
        { x: 970, y: 120 },
        { x: 470, y: 550 },
        { x: 970, y: 550 }
      ];
      for (const p of colPositions) {
        const col = this.add.image(p.x, p.y, "sprite_column");
        col.setScale(0.46);
        col.setOrigin(0.5, 0.85);
        col.setDepth(Math.floor(p.y));
      }
      this.beamGraphics = this.add.graphics().setDepth(60);
      this.buildCentralDesk();
      this.buildDiscardBrazier();
      for (const def of SUBJECT_WINGS) {
        this.buildWing(def);
      }
      this.buildCopyists();
      this.buildPlayer();
      this.setupInput();
      this.layoutCamera(this.scale.width, this.scale.height);
      this.onResizeBound = (gameSize) => {
        this.layoutCamera(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.onResizeBound);
      this.events.once("shutdown", () => {
        if (this.onResizeBound) {
          this.scale.off("resize", this.onResizeBound);
        }
      });
      this.spawnShip(0, AUTHENTIC_SCROLLS[0]);
      this.spawnShip(2, AUTHENTIC_SCROLLS[1]);
      this.sceneReady = true;
      this.callbacks?.onReady();
      if (this.pendingStart) {
        this.pendingStart = false;
        this.beginPlay();
      } else {
        this.emitHud();
      }
    }
    readAnimationMetadata() {
      const keys = [
        "archivist_idle",
        "archivist_walk",
        "archivist_lecture",
        "copyist_idle",
        "copyist_walk"
      ];
      for (const k of keys) {
        const json = this.cache.json.get(`${k}__anims`);
        if (json) {
          this.animMeta[k] = {
            origin: Array.isArray(json.origin) ? [json.origin[0], json.origin[1]] : [0.5, 0.92],
            cycleSeconds: typeof json.cycleSeconds === "number" ? json.cycleSeconds : 0.9,
            strideHeights: typeof json.strideHeights === "number" ? json.strideHeights : 0.9
          };
        }
      }
    }
    playEntityAnim(sprite, animKey, fallbackKey, speedPx = 0, bodyHeight = 90) {
      if (this.anims.exists(animKey)) {
        const meta = this.animMeta[animKey];
        if (meta) {
          sprite.setOrigin(meta.origin[0], meta.origin[1]);
        } else {
          sprite.setOrigin(0.5, 0.92);
        }
        if (sprite.anims.currentAnim?.key !== animKey || !sprite.anims.isPlaying) {
          sprite.play(animKey);
        }
        if (animKey.endsWith("_walk") && speedPx > 10) {
          const cycle = meta?.cycleSeconds ?? 0.85;
          const stride = meta?.strideHeights ?? 0.9;
          const rate = import_phaser.default.Math.Clamp(speedPx * cycle / (stride * bodyHeight), 0.7, 1.85);
          sprite.anims.timeScale = rate;
        } else {
          sprite.anims.timeScale = 1;
        }
      } else {
        sprite.setTexture(fallbackKey);
        sprite.setOrigin(0.5, 0.92);
      }
    }
    layoutCamera(viewW, viewH) {
      const cam = this.cameras.main;
      if (!cam || viewW <= 0 || viewH <= 0) return;
      const zoom = Math.min(viewW / WORLD_WIDTH, viewH / WORLD_HEIGHT);
      cam.setZoom(zoom);
      cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2);
    }
    buildCentralDesk() {
      const desk = this.add.image(DESK_X, DESK_Y, "sprite_lectern");
      desk.setScale(0.56);
      desk.setOrigin(0.5, 0.72);
      desk.setDepth(DESK_Y);
      const lblBg = this.add.graphics().setDepth(DESK_Y + 2);
      lblBg.fillStyle(1451067, 0.86);
      lblBg.fillRoundedRect(DESK_X - 88, DESK_Y + 34, 176, 24, 6);
      lblBg.lineStyle(1.5, 13934910, 0.9);
      lblBg.strokeRoundedRect(DESK_X - 88, DESK_Y + 34, 176, 24, 6);
      this.add.text(DESK_X, DESK_Y + 46, "RECEIVING DESK", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f7d273"
      }).setOrigin(0.5).setDepth(DESK_Y + 3);
    }
    buildDiscardBrazier() {
      this.brazierRing = this.add.graphics().setDepth(BRAZIER_Y - 5);
      this.drawBrazier(false);
      const zone = this.add.zone(BRAZIER_X, BRAZIER_Y, 96, 80).setInteractive({ useHandCursor: true }).setDepth(BRAZIER_Y + 10);
      zone.on("pointerover", () => {
        this.drawBrazier(true);
        this.callbacks.onTooltip({
          title: "Forgery Brazier (Discard)",
          body: "Click or drop a suspected Forged Text here to burn it! Catching fakes earns +60 Prestige and lowers Pressure."
        });
      });
      zone.on("pointerout", () => {
        this.drawBrazier(false);
        this.callbacks.onTooltip(null);
      });
      zone.on("pointerdown", (pointer) => {
        pointer.event?.stopPropagation();
        if (this.screen !== "playing" || this.modalPaused) return;
        if (this.playerCarriedScroll) {
          this.discardScroll(this.playerCarriedScroll);
          this.playerCarriedScroll = null;
          this.refreshPlayerBadge();
          this.emitHud();
        }
      });
      this.add.text(BRAZIER_X, BRAZIER_Y + 32, "BURN FAKE", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#ffd7b0",
        backgroundColor: "rgba(65, 22, 16, 0.85)",
        padding: { x: 6, y: 2 }
      }).setOrigin(0.5).setDepth(BRAZIER_Y + 6);
    }
    drawBrazier(highlight) {
      const g = this.brazierRing;
      g.clear();
      g.fillStyle(highlight ? 7021076 : 3873557, 0.85);
      g.fillCircle(BRAZIER_X, BRAZIER_Y, 30);
      g.lineStyle(highlight ? 3 : 2, highlight ? 16754253 : 13927742, 1);
      g.strokeCircle(BRAZIER_X, BRAZIER_Y, 30);
      g.fillStyle(16739115, 0.9);
      g.fillCircle(BRAZIER_X, BRAZIER_Y - 2, 14);
      g.fillStyle(16765545, 0.95);
      g.fillCircle(BRAZIER_X, BRAZIER_Y - 5, 7);
    }
    buildWing(def) {
      const container = this.add.container(def.x, def.y).setDepth(def.y);
      const highlightRing = this.add.graphics();
      container.add(highlightRing);
      const shelf = this.add.image(0, -10, "sprite_shelf");
      shelf.setScale(0.54);
      shelf.setOrigin(0.5, 0.5);
      container.add(shelf);
      const plate = this.add.graphics();
      plate.fillStyle(1451067, 0.9);
      plate.fillRoundedRect(-102, -96, 204, 30, 8);
      plate.lineStyle(2, def.accentColor, 1);
      plate.strokeRoundedRect(-102, -96, 204, 30, 8);
      container.add(plate);
      const titleTxt = this.add.text(0, -81, def.name.toUpperCase(), {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "13px",
        fontStyle: "bold",
        color: "#f8f1df"
      }).setOrigin(0.5);
      container.add(titleTxt);
      const r1 = REGIONS[def.requiredRegions[0]];
      const r2 = REGIONS[def.requiredRegions[1]];
      const statusText = this.add.text(0, 74, `Pair: ${r1.shortName} + ${r2.shortName}`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "12px",
        fontStyle: "bold",
        color: "#f7d273",
        backgroundColor: "rgba(18, 28, 46, 0.88)",
        padding: { x: 8, y: 3 }
      }).setOrigin(0.5);
      container.add(statusText);
      const hitZone = this.add.zone(0, 0, 210, 170).setInteractive({ useHandCursor: true });
      container.add(hitZone);
      hitZone.on("pointerover", () => {
        this.drawWingHighlight(def.id, true);
        const bt = getBreakthroughForWing(def.id);
        const wing = this.wings.get(def.id);
        const status = wing.breakthroughDone ? "Breakthrough unlocked! Mix any 2 different regions of other subjects here for Wildcard bonuses." : `Goal: File authentic ${r1.shortName} + ${r2.shortName} scrolls here to unlock "${bt?.title}".`;
        this.callbacks.onTooltip({
          title: `${def.name} Wing`,
          body: status
        });
      });
      hitZone.on("pointerout", () => {
        this.drawWingHighlight(def.id, false);
        this.callbacks.onTooltip(null);
      });
      hitZone.on("pointerdown", (pointer) => {
        pointer.event?.stopPropagation();
        if (this.screen !== "playing" || this.modalPaused) return;
        if (this.playerCarriedScroll) {
          const scroll = this.playerCarriedScroll;
          this.playerCarriedScroll = null;
          this.refreshPlayerBadge();
          this.fileScrollInWing(scroll, def.id);
        } else {
          this.playerMoveTarget = { x: def.x + (def.x < WORLD_WIDTH / 2 ? 120 : -120), y: def.y + 30 };
        }
      });
      const runtime = {
        def,
        scrolls: [],
        breakthroughDone: false,
        container,
        highlightRing,
        statusText,
        slotNodes: []
      };
      this.wings.set(def.id, runtime);
      this.drawWingHighlight(def.id, false);
    }
    drawWingHighlight(id, hover) {
      const w = this.wings.get(id);
      if (!w) return;
      const g = w.highlightRing;
      g.clear();
      const alpha = hover ? 0.32 : w.breakthroughDone ? 0.2 : 0.12;
      g.fillStyle(w.breakthroughDone ? 4114824 : w.def.accentColor, alpha);
      g.fillRoundedRect(-108, -72, 216, 140, 16);
      g.lineStyle(hover ? 3 : 2, w.breakthroughDone ? 6156968 : w.def.accentColor, hover ? 0.95 : 0.55);
      g.strokeRoundedRect(-108, -72, 216, 140, 16);
    }
    buildCopyists() {
      const homes = [
        { x: 615, y: 525 },
        { x: 720, y: 545 },
        { x: 825, y: 525 }
      ];
      for (let i = 0; i < homes.length; i++) {
        const h = homes[i];
        const texKey = this.anims.exists("copyist_idle") ? "copyist_idle__f000" : "sprite_copyist_static";
        const sprite = this.add.sprite(h.x, h.y, texKey);
        sprite.setDepth(h.y);
        this.playEntityAnim(sprite, "copyist_idle", "sprite_copyist_static");
        const badge = this.add.container(h.x, h.y - 78).setDepth(h.y + 20).setVisible(false);
        const scrollIcon = this.add.image(0, 0, "sprite_scroll").setScale(0.18);
        badge.add(scrollIcon);
        this.copyists.push({
          id: i,
          state: "idle",
          homeX: h.x,
          homeY: h.y,
          targetShipId: null,
          carrying: null,
          copyTimer: 0,
          sprite,
          badge,
          currentAnim: "copyist_idle"
        });
      }
    }
    buildPlayer() {
      const texKey = this.anims.exists("archivist_idle") ? "archivist_idle__f000" : "sprite_archivist_static";
      this.playerSprite = this.add.sprite(ROTUNDA_X, ROTUNDA_Y, texKey);
      this.playerSprite.setDepth(ROTUNDA_Y);
      this.playEntityAnim(this.playerSprite, "archivist_idle", "sprite_archivist_static");
      this.playerCarriedBadge = this.add.container(ROTUNDA_X, ROTUNDA_Y - 96).setDepth(900).setVisible(false);
    }
    refreshPlayerBadge() {
      this.playerCarriedBadge.removeAll(true);
      if (!this.playerCarriedScroll) {
        this.playerCarriedBadge.setVisible(false);
        return;
      }
      const s = this.playerCarriedScroll;
      const reg = REGIONS[s.region];
      const bg = this.add.graphics();
      bg.fillStyle(s.isForgery ? 7019805 : 1451067, 0.94);
      bg.fillRoundedRect(-64, -22, 128, 36, 8);
      bg.lineStyle(2, s.isForgery ? 15223869 : reg.color, 1);
      bg.strokeRoundedRect(-64, -22, 128, 36, 8);
      const icon = this.add.image(-42, -4, "sprite_scroll").setScale(0.16);
      const txt = this.add.text(8, -4, `${reg.shortName}
${getWingDef(s.subject).shortName}`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#f8f1df",
        align: "center",
        lineSpacing: -2
      }).setOrigin(0.5);
      this.playerCarriedBadge.add([bg, icon, txt]);
      this.playerCarriedBadge.setVisible(true);
    }
    setupInput() {
      const kb = this.input.keyboard;
      if (kb) {
        this.cursors = kb.createCursorKeys();
        this.keyW = kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.W);
        this.keyA = kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.A);
        this.keyS = kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.S);
        this.keyD = kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.D);
        this.keyE = kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.E);
        this.keySpace = kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.SPACE);
        this.keyL = kb.addKey(import_phaser.default.Input.Keyboard.KeyCodes.L);
        this.keyL.on("down", () => {
          if (this.screen === "playing" && !this.modalPaused) {
            this.hostPublicLecture();
          }
        });
        const handleInteract = () => {
          if (this.screen === "playing" && !this.modalPaused) {
            this.interactNearby();
          }
        };
        this.keyE.on("down", handleInteract);
        this.keySpace.on("down", handleInteract);
      }
      this.input.on("pointerdown", (pointer, currentlyOver) => {
        if (this.screen !== "playing" || this.modalPaused) return;
        this.callbacks.audio.unlockAndStartBgm();
        if (currentlyOver.length === 0) {
          const wx = import_phaser.default.Math.Clamp(pointer.worldX, 110, WORLD_WIDTH - 110);
          const wy = import_phaser.default.Math.Clamp(pointer.worldY, 120, 610);
          this.playerMoveTarget = { x: wx, y: wy };
        }
      });
      this.input.on("pointermove", (pointer) => {
        if (this.draggingScroll && this.dragGhost) {
          this.dragGhost.setPosition(pointer.worldX, pointer.worldY);
        }
      });
      this.input.on("pointerup", (pointer) => {
        if (!this.draggingScroll) return;
        const { scroll, fromWing } = this.draggingScroll;
        this.draggingScroll = null;
        if (this.dragGhost) {
          this.dragGhost.destroy();
          this.dragGhost = null;
        }
        if (import_phaser.default.Math.Distance.Between(pointer.worldX, pointer.worldY, BRAZIER_X, BRAZIER_Y) < 62) {
          this.removeScrollFromOrigin(scroll, fromWing);
          this.discardScroll(scroll);
          this.emitHud();
          return;
        }
        for (const wing of this.wings.values()) {
          if (Math.abs(pointer.worldX - wing.def.x) < 118 && Math.abs(pointer.worldY - wing.def.y) < 92) {
            if (fromWing !== wing.def.id) {
              this.removeScrollFromOrigin(scroll, fromWing);
              this.fileScrollInWing(scroll, wing.def.id);
            }
            return;
          }
        }
        if (!fromWing && !this.playerCarriedScroll) {
          this.removeScrollFromOrigin(scroll, void 0);
          this.playerCarriedScroll = scroll;
          scroll.location = "player";
          this.callbacks.audio.play("scroll", 0.65);
          this.refreshPlayerBadge();
          this.hintText = `Carrying ${REGIONS[scroll.region].shortName} (${getWingDef(scroll.subject).shortName}). Click a Subject Wing or Burn Fake!`;
          this.emitHud();
        }
      });
    }
    removeScrollFromOrigin(scroll, fromWing) {
      if (fromWing) {
        const w = this.wings.get(fromWing);
        if (w) {
          w.scrolls = w.scrolls.filter((s) => s.id !== scroll.id);
          this.refreshWingSlots(fromWing);
        }
      } else {
        this.deskScrolls = this.deskScrolls.filter((s) => s.id !== scroll.id);
        this.refreshDeskScrolls();
      }
    }
    // Public lifecycle API
    startNewGame() {
      this.callbacks.audio.unlockAndStartBgm();
      this.callbacks.audio.play("click", 0.7);
      if (!this.sceneReady) {
        this.pendingStart = true;
        return;
      }
      if (this.screen === "gameover") {
        this.pendingStart = true;
        this.scene.restart();
        return;
      }
      this.beginPlay();
    }
    beginPlay() {
      this.screen = "playing";
      this.modalPaused = false;
      this.paused = false;
      this.pressure = 10;
      this.prestige = 0;
      this.breakthroughsUnlocked = [];
      this.wildcardsUnlocked = 0;
      this.forgeriesDebunked = 0;
      this.victory = false;
      this.endlessMode = false;
      this.lectureCooldown = 0;
      this.shipSpawnTimer = 2.5;
      this.hintText = "Click a docked ship to send a copyist, then carry or drag scrolls to the Subject Wings!";
      this.emitHud();
    }
    continueEndless() {
      this.endlessMode = true;
      this.screen = "playing";
      this.modalPaused = false;
      this.pressure = Math.min(this.pressure, 30);
      this.hintText = "Endless Curation Mode! Chase Wildcard Breakthroughs and new Prestige records!";
      this.emitHud();
    }
    setModalPaused(open) {
      this.modalPaused = open;
    }
    setPaused(p) {
      this.paused = p;
    }
    // Deterministic step for both Phaser update and window.game.sim(seconds)
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.05);
      this.stepSimulation(dt);
    }
    sim(seconds) {
      const step = 1 / 60;
      let rem = Math.max(0, seconds);
      while (rem > 1e-4) {
        const dt = Math.min(step, rem);
        this.stepSimulation(dt);
        rem -= dt;
      }
    }
    stepSimulation(dt) {
      this.elapsedTime += dt;
      this.renderAmbientEffects(dt);
      this.renderBeams(dt);
      if (this.paused || this.modalPaused) return;
      if (this.screen !== "playing") {
        this.updateShips(dt, false);
        return;
      }
      if (this.lectureCooldown > 0) {
        this.lectureCooldown = Math.max(0, this.lectureCooldown - dt);
      }
      this.updatePlayer(dt);
      this.updateCopyists(dt);
      this.updateShips(dt, true);
      this.shipSpawnTimer -= dt;
      if (this.shipSpawnTimer <= 0) {
        this.spawnSmartShip();
        this.shipSpawnTimer = import_phaser.default.Math.FloatBetween(5.2, 7.6);
      }
      const forgeries = this.countForgeriesInLibrary();
      if (forgeries > 0) {
        this.addPressure(forgeries * 1.45 * dt);
      } else if (this.deskScrolls.length >= 5) {
        this.addPressure(0.9 * dt);
      }
      this.hudSyncTimer += dt;
      if (this.hudSyncTimer >= 0.15) {
        this.hudSyncTimer = 0;
        this.emitHud();
      }
    }
    updatePlayer(dt) {
      if (this.playerActionTimer > 0) {
        this.playerActionTimer = Math.max(0, this.playerActionTimer - dt);
        if (this.playerActionTimer <= 0) {
          this.playEntityAnim(this.playerSprite, "archivist_idle", "sprite_archivist_static");
        }
        this.playerCarriedBadge.setPosition(this.playerSprite.x, this.playerSprite.y - 96);
        return;
      }
      let vx = 0;
      let vy = 0;
      if (this.cursors?.left.isDown || this.keyA?.isDown) vx -= 1;
      if (this.cursors?.right.isDown || this.keyD?.isDown) vx += 1;
      if (this.cursors?.up.isDown || this.keyW?.isDown) vy -= 1;
      if (this.cursors?.down.isDown || this.keyS?.isDown) vy += 1;
      const pads = navigator.getGamepads?.();
      if (pads && pads[0]) {
        const gx = pads[0].axes[0] || 0;
        const gy = pads[0].axes[1] || 0;
        if (Math.abs(gx) > 0.2) vx += gx;
        if (Math.abs(gy) > 0.2) vy += gy;
      }
      if (Math.abs(vx) > 0.05 || Math.abs(vy) > 0.05) {
        this.playerMoveTarget = null;
        const len = Math.hypot(vx, vy);
        vx = vx / len * ARCHIVIST_SPEED;
        vy = vy / len * ARCHIVIST_SPEED;
      } else if (this.playerMoveTarget) {
        const dx = this.playerMoveTarget.x - this.playerSprite.x;
        const dy = this.playerMoveTarget.y - this.playerSprite.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 10) {
          vx = dx / dist * ARCHIVIST_SPEED;
          vy = dy / dist * ARCHIVIST_SPEED;
        } else {
          this.playerMoveTarget = null;
        }
      }
      const speed = Math.hypot(vx, vy);
      if (speed > 8) {
        this.playerSprite.x = import_phaser.default.Math.Clamp(this.playerSprite.x + vx * dt, 90, WORLD_WIDTH - 90);
        this.playerSprite.y = import_phaser.default.Math.Clamp(this.playerSprite.y + vy * dt, 115, 615);
        this.playerSprite.setDepth(Math.floor(this.playerSprite.y));
        if (vx < -10) this.playerFacingLeft = true;
        else if (vx > 10) this.playerFacingLeft = false;
        this.playerSprite.setFlipX(this.playerFacingLeft);
        this.playEntityAnim(this.playerSprite, "archivist_walk", "sprite_archivist_static", speed, 96);
      } else {
        this.playEntityAnim(this.playerSprite, "archivist_idle", "sprite_archivist_static");
      }
      this.playerCarriedBadge.setPosition(this.playerSprite.x, this.playerSprite.y - 96);
    }
    interactNearby() {
      const px = this.playerSprite.x;
      const py = this.playerSprite.y;
      if (this.playerCarriedScroll) {
        for (const wing of this.wings.values()) {
          if (import_phaser.default.Math.Distance.Between(px, py, wing.def.x, wing.def.y) < 165) {
            const s = this.playerCarriedScroll;
            this.playerCarriedScroll = null;
            this.refreshPlayerBadge();
            this.fileScrollInWing(s, wing.def.id);
            return;
          }
        }
        if (import_phaser.default.Math.Distance.Between(px, py, BRAZIER_X, BRAZIER_Y) < 110) {
          const s = this.playerCarriedScroll;
          this.playerCarriedScroll = null;
          this.refreshPlayerBadge();
          this.discardScroll(s);
          this.emitHud();
          return;
        }
      } else {
        if (import_phaser.default.Math.Distance.Between(px, py, DESK_X, DESK_Y) < 150 && this.deskScrolls.length > 0) {
          const s = this.deskScrolls.shift();
          this.playerCarriedScroll = s;
          s.location = "player";
          this.callbacks.audio.play("scroll", 0.65);
          this.refreshDeskScrolls();
          this.refreshPlayerBadge();
          this.emitHud();
          return;
        }
      }
      const docked = this.ships.find((sh) => sh.state === "docked");
      if (docked) {
        this.dispatchCopyistToShip(docked);
      }
    }
    spawnSmartShip() {
      const occupied = new Set(this.ships.map((s) => s.berthIndex));
      const freeBerths = BERTHS.filter((b) => !occupied.has(b.index));
      if (freeBerths.length === 0) return;
      const berth = import_phaser.default.Utils.Array.GetRandom(freeBerths);
      let template;
      if (this.prestige >= 40 && Math.random() < 0.22 && this.countForgeriesInLibrary() < 2) {
        template = import_phaser.default.Utils.Array.GetRandom(FORGED_SCROLLS);
      } else {
        const remaining = BREAKTHROUGHS.filter((b) => !this.breakthroughsUnlocked.includes(b.id));
        if (remaining.length > 0 && Math.random() < 0.72) {
          const targetBt = import_phaser.default.Utils.Array.GetRandom(remaining);
          const wing = this.wings.get(targetBt.wingId);
          const existingRegions = new Set(
            (wing?.scrolls || []).filter((s) => !s.isForgery).map((s) => s.region)
          );
          const missingRegions = targetBt.regions.filter((r) => !existingRegions.has(r));
          const desiredRegion = missingRegions.length > 0 ? import_phaser.default.Utils.Array.GetRandom(missingRegions) : import_phaser.default.Utils.Array.GetRandom(targetBt.regions);
          const candidates = AUTHENTIC_SCROLLS.filter(
            (t) => t.subject === targetBt.wingId && t.region === desiredRegion
          );
          template = candidates.length > 0 ? import_phaser.default.Utils.Array.GetRandom(candidates) : import_phaser.default.Utils.Array.GetRandom(AUTHENTIC_SCROLLS);
        } else {
          template = import_phaser.default.Utils.Array.GetRandom(AUTHENTIC_SCROLLS);
        }
      }
      this.spawnShip(berth.index, template);
      if (this.screen === "playing") {
        this.callbacks.audio.play("ship", 0.45);
      }
    }
    spawnShip(berthIndex, template) {
      const berth = BERTHS[berthIndex];
      const scrollId = `scroll_${++this.scrollCounter}`;
      const scroll = {
        id: scrollId,
        templateId: template.templateId,
        title: template.title,
        scholar: template.scholar,
        region: template.region,
        subject: template.subject,
        fact: template.fact,
        isForgery: template.isForgery,
        clue: template.clue,
        location: "ship"
      };
      const container = this.add.container(berth.x, berth.waterY).setDepth(750);
      const shipSprite = this.add.image(0, 0, "sprite_ship").setScale(0.55);
      shipSprite.setTint(REGIONS[scroll.region].sailTint);
      const reg = REGIONS[scroll.region];
      const banner = this.add.graphics();
      banner.fillStyle(1253430, 0.92);
      banner.fillRoundedRect(-64, -74, 128, 36, 8);
      banner.lineStyle(2, reg.color, 1);
      banner.strokeRoundedRect(-64, -74, 128, 36, 8);
      const lbl = this.add.text(0, -56, `${reg.shortName}
${getWingDef(scroll.subject).shortName}`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11.5px",
        fontStyle: "bold",
        color: "#f8f1df",
        align: "center",
        lineSpacing: -2
      }).setOrigin(0.5);
      const patienceArc = this.add.graphics();
      const hit = this.add.zone(0, -10, 145, 130).setInteractive({ useHandCursor: true });
      container.add([shipSprite, banner, lbl, patienceArc, hit]);
      const entity = {
        id: `ship_${this.scrollCounter}`,
        berthIndex,
        scroll,
        state: "arriving",
        patience: 26,
        maxPatience: 26,
        container,
        shipSprite,
        patienceArc,
        bobPhase: Math.random() * Math.PI * 2
      };
      hit.on("pointerover", () => {
        shipSprite.setScale(0.59);
        this.callbacks.onTooltip({
          title: `Merchant Ship from ${reg.originPort}`,
          region: scroll.region,
          body: `Cargo: "${scroll.title}" (${getWingDef(scroll.subject).name}). Click to dispatch a copyist!`
        });
      });
      hit.on("pointerout", () => {
        shipSprite.setScale(0.55);
        this.callbacks.onTooltip(null);
      });
      hit.on("pointerdown", (pointer) => {
        pointer.event?.stopPropagation();
        if (this.screen !== "playing" || this.modalPaused) return;
        this.callbacks.audio.unlockAndStartBgm();
        this.dispatchCopyistToShip(entity);
      });
      this.ships.push(entity);
    }
    dispatchCopyistToShip(ship) {
      if (ship.state !== "docked") return;
      if (this.deskScrolls.length >= 6) {
        this.callbacks.audio.play("warning", 0.6);
        this.spawnFloatingText(DESK_X, DESK_Y - 50, "Receiving Desk Full!", "#ff7659");
        return;
      }
      const free = this.copyists.find((c) => c.state === "idle");
      if (!free) {
        this.callbacks.audio.play("warning", 0.55);
        this.spawnFloatingText(ship.container.x, ship.container.y - 60, "All Copyists Busy!", "#ffd06b");
        return;
      }
      ship.state = "inspecting";
      free.state = "to_ship";
      free.targetShipId = ship.id;
      this.callbacks.audio.play("dispatch", 0.68);
      this.spawnFloatingText(free.sprite.x, free.sprite.y - 75, "Dispatching!", "#f7d273");
      this.emitHud();
    }
    updateShips(dt, tickPatience) {
      for (let i = this.ships.length - 1; i >= 0; i--) {
        const sh = this.ships[i];
        const berth = BERTHS[sh.berthIndex];
        sh.bobPhase += dt * 2.4;
        if (sh.state === "arriving") {
          sh.container.y = import_phaser.default.Math.Linear(sh.container.y, berth.dockY, Math.min(1, dt * 3.2));
          if (Math.abs(sh.container.y - berth.dockY) < 3) {
            sh.container.y = berth.dockY;
            sh.state = "docked";
          }
        } else if (sh.state === "docked" || sh.state === "inspecting") {
          sh.container.y = berth.dockY + Math.sin(sh.bobPhase) * 3.5;
          if (tickPatience && sh.state === "docked") {
            sh.patience -= dt;
            if (sh.patience <= 0) {
              sh.state = "departing";
              this.addPressure(11);
              this.callbacks.audio.play("warning", 0.65);
              this.spawnFloatingText(berth.x, berth.dockY - 70, "Ship Left! +11% Pressure", "#ff6e57");
            }
          }
        } else if (sh.state === "departing") {
          sh.container.y += 140 * dt;
          sh.container.alpha = Math.max(0, sh.container.alpha - dt * 0.9);
          if (sh.container.y > berth.waterY + 40) {
            sh.container.destroy();
            this.ships.splice(i, 1);
            continue;
          }
        }
        sh.patienceArc.clear();
        if (sh.state === "docked") {
          const frac = import_phaser.default.Math.Clamp(sh.patience / sh.maxPatience, 0, 1);
          const col = frac > 0.45 ? 4973450 : frac > 0.22 ? 16106818 : 16730422;
          sh.patienceArc.lineStyle(4, 989739, 0.7);
          sh.patienceArc.strokeCircle(50, -56, 12);
          sh.patienceArc.lineStyle(4, col, 1);
          sh.patienceArc.beginPath();
          sh.patienceArc.arc(50, -56, 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac, false);
          sh.patienceArc.strokePath();
        } else if (sh.state === "inspecting") {
          sh.patienceArc.fillStyle(16241267, 0.95);
          sh.patienceArc.fillCircle(50, -56, 7);
        }
      }
    }
    updateCopyists(dt) {
      for (const c of this.copyists) {
        if (c.state === "idle") {
          const dx = c.homeX - c.sprite.x;
          const dy = c.homeY - c.sprite.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 6) {
            c.sprite.x += dx / dist * COPYIST_SPEED * dt;
            c.sprite.y += dy / dist * COPYIST_SPEED * dt;
            c.sprite.setFlipX(dx < -5);
            c.sprite.setDepth(Math.floor(c.sprite.y));
            this.playEntityAnim(c.sprite, "copyist_walk", "sprite_copyist_static", COPYIST_SPEED, 80);
          } else {
            this.playEntityAnim(c.sprite, "copyist_idle", "sprite_copyist_static");
          }
          c.badge.setVisible(false);
          continue;
        }
        if (c.state === "to_ship") {
          const ship = this.ships.find((s) => s.id === c.targetShipId);
          if (!ship || ship.state === "departing") {
            c.state = "idle";
            c.targetShipId = null;
            continue;
          }
          const berth = BERTHS[ship.berthIndex];
          const dx = berth.pierX - c.sprite.x;
          const dy = berth.pierTopY - c.sprite.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 10) {
            c.sprite.x += dx / dist * COPYIST_SPEED * dt;
            c.sprite.y += dy / dist * COPYIST_SPEED * dt;
            c.sprite.setFlipX(dx < -5);
            c.sprite.setDepth(Math.floor(c.sprite.y));
            this.playEntityAnim(c.sprite, "copyist_walk", "sprite_copyist_static", COPYIST_SPEED, 80);
          } else {
            c.state = "copying";
            c.copyTimer = 0.85;
            this.playEntityAnim(c.sprite, "copyist_idle", "sprite_copyist_static");
            this.callbacks.audio.play("scroll", 0.55);
            this.spawnFloatingText(c.sprite.x, c.sprite.y - 68, "Copying Scroll...", "#ffe596");
          }
        } else if (c.state === "copying") {
          c.copyTimer -= dt;
          if (c.copyTimer <= 0) {
            const ship = this.ships.find((s) => s.id === c.targetShipId);
            if (ship) {
              c.carrying = ship.scroll;
              c.carrying.location = "copyist";
              ship.state = "departing";
            }
            c.targetShipId = null;
            c.state = "to_desk";
          }
        } else if (c.state === "to_desk") {
          const tx = DESK_X + (c.id - 1) * 40;
          const ty = DESK_Y + 60;
          const dx = tx - c.sprite.x;
          const dy = ty - c.sprite.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 10) {
            c.sprite.x += dx / dist * COPYIST_SPEED * dt;
            c.sprite.y += dy / dist * COPYIST_SPEED * dt;
            c.sprite.setFlipX(dx < -5);
            c.sprite.setDepth(Math.floor(c.sprite.y));
            this.playEntityAnim(c.sprite, "copyist_walk", "sprite_copyist_static", COPYIST_SPEED, 80);
            c.badge.setPosition(c.sprite.x, c.sprite.y - 78).setVisible(true);
          } else {
            if (c.carrying) {
              this.deliverScrollToDesk(c.carrying);
              c.carrying = null;
            }
            c.badge.setVisible(false);
            c.state = "idle";
            this.emitHud();
          }
        }
      }
    }
    deliverScrollToDesk(scroll) {
      scroll.location = "desk";
      this.deskScrolls.push(scroll);
      this.callbacks.audio.play("catalog", 0.55);
      this.refreshDeskScrolls();
      if (scroll.isForgery) {
        this.spawnFloatingText(DESK_X, DESK_Y - 58, "Suspicious Scroll Arrived!", "#ff9671");
        this.hintText = "Inspect scrolls carefully! Burn suspected fakes at the Brazier or host a Public Lecture.";
      } else {
        this.spawnFloatingText(DESK_X, DESK_Y - 58, `${REGIONS[scroll.region].shortName} Scroll Ready!`, "#9ef5c7");
        this.hintText = "Click or drag scrolls from the Receiving Desk into a Subject Wing!";
      }
      this.emitHud();
    }
    refreshDeskScrolls() {
      for (const node of this.deskScrollNodes) {
        node.destroy();
      }
      this.deskScrollNodes = [];
      const count = this.deskScrolls.length;
      const spacing = 74;
      const startX = DESK_X - (count - 1) * spacing / 2;
      this.deskScrolls.forEach((scroll, idx) => {
        const sx = startX + idx * spacing;
        const sy = DESK_Y - 38;
        const node = this.createScrollChip(scroll, sx, sy, void 0);
        this.deskScrollNodes.push(node);
      });
    }
    createScrollChip(scroll, x, y, fromWing) {
      const reg = REGIONS[scroll.region];
      const node = this.add.container(x, y).setDepth(700);
      const card = this.add.graphics();
      const borderCol = scroll.isForgery ? 13063222 : reg.color;
      card.fillStyle(scroll.isForgery ? 16179156 : 16511708, 0.96);
      card.fillRoundedRect(-32, -26, 64, 52, 9);
      card.lineStyle(2.5, borderCol, 1);
      card.strokeRoundedRect(-32, -26, 64, 52, 9);
      const icon = this.add.image(0, -8, "sprite_scroll").setScale(0.18);
      if (scroll.isForgery) {
        icon.setTint(16763576);
      }
      const tag = this.add.text(0, 14, `${reg.shortName.slice(0, 3).toUpperCase()}\xB7${getWingDef(scroll.subject).shortName.slice(0, 3).toUpperCase()}`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "10px",
        fontStyle: "bold",
        color: "#1b263b"
      }).setOrigin(0.5);
      const hit = this.add.zone(0, 0, 68, 56).setInteractive({ useHandCursor: true });
      node.add([card, icon, tag, hit]);
      hit.on("pointerover", () => {
        node.setScale(1.08);
        const clueText = scroll.isForgery && scroll.clue ? ` \u26A0 ${scroll.clue}` : "";
        this.callbacks.onTooltip({
          title: `${scroll.title} \u2014 ${scroll.scholar}`,
          region: scroll.region,
          body: `[${getWingDef(scroll.subject).name}] ${scroll.fact}${clueText}`
        });
      });
      hit.on("pointerout", () => {
        node.setScale(1);
        this.callbacks.onTooltip(null);
      });
      hit.on("pointerdown", (pointer) => {
        pointer.event?.stopPropagation();
        if (this.screen !== "playing" || this.modalPaused) return;
        this.callbacks.audio.unlockAndStartBgm();
        this.startScrollDrag(scroll, pointer.worldX, pointer.worldY, fromWing);
      });
      return node;
    }
    startScrollDrag(scroll, wx, wy, fromWing) {
      this.draggingScroll = { scroll, fromWing };
      const ghost = this.add.container(wx, wy).setDepth(980);
      const reg = REGIONS[scroll.region];
      const bg = this.add.graphics();
      bg.fillStyle(1451067, 0.92);
      bg.fillRoundedRect(-44, -22, 88, 44, 9);
      bg.lineStyle(2, reg.color, 1);
      bg.strokeRoundedRect(-44, -22, 88, 44, 9);
      const icon = this.add.image(-24, 0, "sprite_scroll").setScale(0.16);
      const txt = this.add.text(12, 0, reg.shortName, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "11px",
        fontStyle: "bold",
        color: "#f8f1df"
      }).setOrigin(0.5);
      ghost.add([bg, icon, txt]);
      this.dragGhost = ghost;
      this.callbacks.audio.play("scroll", 0.5);
    }
    fileScrollInWing(scroll, wingId) {
      const wing = this.wings.get(wingId);
      if (!wing) return;
      if (wing.scrolls.length >= 3) {
        wing.scrolls.shift();
      }
      scroll.location = "wing";
      scroll.wingId = wingId;
      wing.scrolls.push(scroll);
      this.refreshWingSlots(wingId);
      if (scroll.isForgery) {
        this.addPressure(8);
        this.callbacks.audio.play("warning", 0.65);
        this.spawnFloatingText(wing.def.x, wing.def.y - 65, "Forged Text Shelved! +8% Pressure", "#ff644e");
        this.hintText = "A Forged Text is polluting a wing! Host a Public Lecture [L] or drag it to the Brazier!";
        this.emitHud();
        return;
      }
      const matchesSubject = scroll.subject === wingId;
      this.addPrestige(matchesSubject ? 45 : 30);
      this.addPressure(-3);
      this.callbacks.audio.play("catalog", 0.72);
      this.spawnFloatingText(
        wing.def.x,
        wing.def.y - 68,
        matchesSubject ? "+45 Prestige!" : "+30 Wildcard Mix!",
        "#8ff5c1"
      );
      this.checkWingSynthesis(wingId);
      this.emitHud();
    }
    refreshWingSlots(wingId) {
      const wing = this.wings.get(wingId);
      if (!wing) return;
      for (const n of wing.slotNodes) {
        n.destroy();
      }
      wing.slotNodes = [];
      const offsets = [-68, 0, 68];
      wing.scrolls.forEach((scroll, i) => {
        const sx = wing.def.x + offsets[i];
        const sy = wing.def.y + 34;
        const chip = this.createScrollChip(scroll, sx, sy, wingId);
        wing.slotNodes.push(chip);
      });
    }
    checkWingSynthesis(wingId) {
      const wing = this.wings.get(wingId);
      if (!wing) return;
      if (wing.scrolls.some((s) => s.isForgery)) {
        return;
      }
      const authentic = wing.scrolls.filter((s) => !s.isForgery);
      const bt = getBreakthroughForWing(wingId);
      if (bt && !wing.breakthroughDone) {
        const [reqA, reqB] = bt.regions;
        const hasA = authentic.some((s) => s.region === reqA);
        const hasB = authentic.some((s) => s.region === reqB);
        if (hasA && hasB) {
          wing.breakthroughDone = true;
          this.breakthroughsUnlocked.push(bt.id);
          this.addPrestige(bt.prestigeBonus);
          this.addPressure(-16);
          wing.scrolls = [];
          this.refreshWingSlots(wingId);
          wing.statusText.setText("\u2713 BREAKTHROUGH UNLOCKED");
          wing.statusText.setColor("#7effb6");
          this.drawWingHighlight(wingId, false);
          this.beams.push({
            fromX: wing.def.x,
            fromY: wing.def.y,
            toX: ROTUNDA_X,
            toY: ROTUNDA_Y,
            color: 16241267,
            life: 9999,
            maxLife: 9999,
            permanent: true
          });
          this.triggerArchivistLecturePose();
          this.callbacks.audio.play("breakthrough", 0.85);
          this.cameras.main.flash(360, 255, 238, 175, false);
          this.callbacks.onDiscovery({
            title: bt.title,
            kicker: `Hellenistic Breakthrough (${this.breakthroughsUnlocked.length} / ${BREAKTHROUGHS.length})`,
            regions: bt.regions,
            fact: bt.fact,
            prestigeBonus: bt.prestigeBonus,
            isWildcard: false
          });
          if (this.breakthroughsUnlocked.length >= BREAKTHROUGHS.length && !this.endlessMode) {
            this.victory = true;
            this.screen = "gameover";
            this.saveBestPrestige();
          }
          return;
        }
      }
      if (authentic.length >= 2) {
        const mismatched = authentic.some((s) => s.subject !== wingId);
        const uniqueRegions = Array.from(new Set(authentic.map((s) => s.region)));
        if (mismatched && uniqueRegions.length >= 2) {
          const wc = WILDCARDS[this.wildcardsUnlocked % WILDCARDS.length];
          this.wildcardsUnlocked += 1;
          this.addPrestige(wc.prestigeBonus);
          this.addPressure(-10);
          wing.scrolls = [];
          this.refreshWingSlots(wingId);
          this.beams.push({
            fromX: wing.def.x,
            fromY: wing.def.y,
            toX: ROTUNDA_X,
            toY: ROTUNDA_Y,
            color: 5105896,
            life: 4.5,
            maxLife: 4.5,
            permanent: false
          });
          this.triggerArchivistLecturePose();
          this.callbacks.audio.play("wildcard", 0.8);
          this.callbacks.onDiscovery({
            title: wc.title,
            kicker: "Wildcard Cross-Wing Breakthrough!",
            regions: uniqueRegions.slice(0, 2),
            fact: wc.fact,
            prestigeBonus: wc.prestigeBonus,
            isWildcard: true
          });
        }
      }
    }
    discardScroll(scroll) {
      if (scroll.isForgery) {
        this.forgeriesDebunked += 1;
        this.addPrestige(60);
        this.addPressure(-8);
        this.callbacks.audio.play("forgery", 0.78);
        this.spawnFloatingText(BRAZIER_X, BRAZIER_Y - 45, "Forgery Burned! +60 Prestige", "#7effb6");
      } else {
        this.addPrestige(-10);
        this.callbacks.audio.play("warning", 0.55);
        this.spawnFloatingText(BRAZIER_X, BRAZIER_Y - 45, "Authentic Scroll Lost! -10", "#ff9d76");
      }
    }
    hostPublicLecture() {
      if (this.screen !== "playing" || this.modalPaused || this.lectureCooldown > 0.1) {
        return false;
      }
      this.lectureCooldown = LECTURE_COOLDOWN;
      this.triggerArchivistLecturePose();
      this.callbacks.audio.play("lecture", 0.85);
      this.lecturePulseRadius = 30;
      this.lecturePulseAlpha = 1;
      let purged = 0;
      const keptDesk = [];
      for (const s of this.deskScrolls) {
        if (s.isForgery) {
          purged += 1;
        } else {
          keptDesk.push(s);
        }
      }
      this.deskScrolls = keptDesk;
      this.refreshDeskScrolls();
      if (this.playerCarriedScroll?.isForgery) {
        purged += 1;
        this.playerCarriedScroll = null;
        this.refreshPlayerBadge();
      }
      for (const [id, w] of this.wings.entries()) {
        const before = w.scrolls.length;
        w.scrolls = w.scrolls.filter((s) => !s.isForgery);
        const removed = before - w.scrolls.length;
        if (removed > 0) {
          purged += removed;
          this.refreshWingSlots(id);
          this.spawnFloatingText(w.def.x, w.def.y - 50, `Debunked ${removed} Forgery!`, "#ffd76b");
        }
      }
      this.forgeriesDebunked += purged;
      const bonus = 35 + purged * 75;
      this.addPrestige(bonus);
      this.addPressure(-(20 + purged * 6));
      this.spawnFloatingText(
        ROTUNDA_X,
        ROTUNDA_Y - 70,
        purged > 0 ? `Public Lecture! ${purged} Fake(s) Debunked (+${bonus})` : `Public Lecture! Patronage Restored (+${bonus})`,
        "#ffe580"
      );
      this.emitHud();
      return true;
    }
    triggerArchivistLecturePose() {
      this.playerActionTimer = 0.85;
      this.playEntityAnim(this.playerSprite, "archivist_lecture", "sprite_archivist_static");
    }
    countForgeriesInLibrary() {
      let count = this.deskScrolls.filter((s) => s.isForgery).length;
      if (this.playerCarriedScroll?.isForgery) count += 1;
      for (const w of this.wings.values()) {
        count += w.scrolls.filter((s) => s.isForgery).length;
      }
      return count;
    }
    addPrestige(delta) {
      this.prestige = Math.max(0, this.prestige + delta);
      if (this.prestige > this.bestPrestige) {
        this.bestPrestige = this.prestige;
      }
    }
    saveBestPrestige() {
      saveState("scrolls_of_alexandria_stats", { bestPrestige: this.bestPrestige }).catch(() => {
      });
    }
    addPressure(delta) {
      this.pressure = import_phaser.default.Math.Clamp(this.pressure + delta, 0, 100);
      if (this.pressure >= 100 && this.screen === "playing") {
        this.victory = false;
        this.screen = "gameover";
        this.callbacks.audio.play("warning", 0.9);
        this.saveBestPrestige();
        this.emitHud();
      }
    }
    renderAmbientEffects(dt) {
      const wg = this.waveGraphics;
      wg.clear();
      wg.lineStyle(2, 13498111, 0.34);
      for (let i = 0; i < 12; i++) {
        const y = 695 + i % 4 * 42;
        const x = (i * 155 + this.elapsedTime * 18) % (WORLD_WIDTH + 120) - 60;
        const len = 34 + Math.sin(this.elapsedTime * 2 + i) * 12;
        wg.lineBetween(x, y, x + len, y);
      }
      const mg = this.moteGraphics;
      mg.clear();
      for (const m of this.dustMotes) {
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        if (m.x > WORLD_WIDTH) m.x = 0;
        if (m.y > 620) m.y = 10;
        const pulse = m.a * (0.65 + 0.35 * Math.sin(this.elapsedTime * 2.2 + m.x * 0.02));
        mg.fillStyle(16771491, pulse);
        mg.fillCircle(m.x, m.y, m.r);
      }
    }
    renderBeams(dt) {
      const g = this.beamGraphics;
      g.clear();
      if (this.lecturePulseAlpha > 0.01) {
        this.lecturePulseRadius += 720 * dt;
        this.lecturePulseAlpha = Math.max(0, this.lecturePulseAlpha - dt * 1.15);
        g.lineStyle(6, 16768888, this.lecturePulseAlpha);
        g.strokeCircle(ROTUNDA_X, ROTUNDA_Y, this.lecturePulseRadius);
        g.lineStyle(2, 16777215, this.lecturePulseAlpha * 0.7);
        g.strokeCircle(ROTUNDA_X, ROTUNDA_Y, this.lecturePulseRadius * 0.92);
      }
      for (let i = this.beams.length - 1; i >= 0; i--) {
        const b = this.beams[i];
        if (!b.permanent) {
          b.life -= dt;
          if (b.life <= 0) {
            this.beams.splice(i, 1);
            continue;
          }
        }
        const alpha = b.permanent ? 0.65 + 0.2 * Math.sin(this.elapsedTime * 3.5) : Math.min(1, b.life / 1.5);
        g.lineStyle(8, b.color, alpha * 0.28);
        g.lineBetween(b.fromX, b.fromY, b.toX, b.toY);
        g.lineStyle(3, b.color, alpha * 0.9);
        g.lineBetween(b.fromX, b.fromY, b.toX, b.toY);
        const t = (this.elapsedTime * 0.55 + i * 0.33) % 1;
        const sx = import_phaser.default.Math.Linear(b.fromX, b.toX, t);
        const sy = import_phaser.default.Math.Linear(b.fromY, b.toY, t);
        g.fillStyle(16777215, alpha);
        g.fillCircle(sx, sy, 5);
      }
    }
    spawnFloatingText(x, y, message, color) {
      const txt = this.add.text(x, y, message, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color,
        stroke: "#141c2b",
        strokeThickness: 4
      }).setOrigin(0.5).setDepth(950);
      this.tweens.add({
        targets: txt,
        y: y - 44,
        alpha: 0,
        duration: 1350,
        ease: "Cubic.easeOut",
        onComplete: () => txt.destroy()
      });
    }
    emitHud() {
      if (!this.callbacks) return;
      this.callbacks.onHudUpdate({
        screen: this.screen,
        pressure: this.pressure,
        prestige: this.prestige,
        bestPrestige: this.bestPrestige,
        breakthroughsUnlocked: [...this.breakthroughsUnlocked],
        wildcardsUnlocked: this.wildcardsUnlocked,
        forgeriesDebunked: this.forgeriesDebunked,
        forgeriesInLibrary: this.countForgeriesInLibrary(),
        copyistsAvailable: this.copyists.filter((c) => c.state === "idle").length,
        copyistsTotal: this.copyists.length,
        lectureCooldown: this.lectureCooldown,
        lectureMaxCooldown: LECTURE_COOLDOWN,
        carriedScroll: this.playerCarriedScroll,
        victory: this.victory,
        endlessMode: this.endlessMode,
        hint: this.hintText
      });
    }
    getDebugState() {
      return {
        screen: this.screen,
        score: this.prestige,
        lives: Math.max(0, Math.ceil((100 - this.pressure) / 25)),
        pressure: Math.round(this.pressure),
        breakthroughs: this.breakthroughsUnlocked.length,
        wildcards: this.wildcardsUnlocked,
        forgeriesDebunked: this.forgeriesDebunked,
        copyistsAvailable: this.copyists.filter((c) => c.state === "idle").length,
        shipsDocked: this.ships.filter((s) => s.state === "docked").length,
        deskScrolls: this.deskScrolls.length,
        player: {
          x: Math.round(this.playerSprite?.x ?? ROTUNDA_X),
          y: Math.round(this.playerSprite?.y ?? ROTUNDA_Y),
          carrying: this.playerCarriedScroll?.title ?? null
        },
        victory: this.victory
      };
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
  var SFX_TRACKS = {
    bgm: "assets/audio/alexandria_theme.mp3",
    scroll: "assets/audio/sfx_scroll.wav",
    dispatch: "assets/audio/sfx_dispatch.wav",
    catalog: "assets/audio/sfx_catalog.wav",
    breakthrough: "assets/audio/sfx_breakthrough.wav",
    wildcard: "assets/audio/sfx_wildcard.wav",
    lecture: "assets/audio/sfx_lecture.wav",
    ship: "assets/audio/sfx_ship.wav",
    forgery: "assets/audio/sfx_forgery.wav",
    warning: "assets/audio/sfx_warning.wav",
    click: "assets/audio/sfx_click.wav"
  };
  var AudioSystem = class {
    manager;
    loaded = false;
    bgmStarted = false;
    constructor() {
      this.manager = createAudio({
        bgmVolume: 0.34,
        sfxVolume: 0.65,
        muteStorageKey: "scrolls_of_alexandria_muted",
        defaultSfxMinGapMs: 65
      });
    }
    async init() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.manager.load(SFX_TRACKS);
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.manager.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.manager.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
      }
    }
    play(key, volume = 0.7, jitter = 0.04) {
      if (key === "bgm") return;
      this.manager.playSfx(key, { volume, jitter });
    }
    toggleMute() {
      return this.manager.toggleMute();
    }
    isMuted() {
      return this.manager.isMuted();
    }
  };

  // src/ui/hud.ts
  var HudController = class {
    cb;
    hudTop;
    hudBottom;
    pressurePct;
    pressureFill;
    breakthroughsVal;
    prestigeVal;
    copyistsVal;
    btnLecture;
    btnLectureText;
    forgeryBadge;
    btnMute;
    tooltipCard;
    tooltipTitle;
    tooltipBody;
    hintBanner;
    titleOverlay;
    btnStart;
    discoveryOverlay;
    discoveryKicker;
    discoveryTitle;
    discoveryRegions;
    discoveryFact;
    codexOverlay;
    codexList;
    gameoverOverlay;
    gameoverKicker;
    gameoverTitle;
    gameoverSubtitle;
    statBreakthroughs;
    statPrestige;
    statForgeries;
    btnEndless;
    lastUnlocked = [];
    isTouch = false;
    constructor(cb) {
      this.cb = cb;
      this.isTouch = typeof window !== "undefined" && window.matchMedia?.("(pointer: coarse)").matches;
      this.hudTop = document.getElementById("hud-top");
      this.hudBottom = document.getElementById("hud-bottom");
      this.pressurePct = document.getElementById("hud-pressure-pct");
      this.pressureFill = document.getElementById("hud-pressure-fill");
      this.breakthroughsVal = document.getElementById("hud-breakthroughs");
      this.prestigeVal = document.getElementById("hud-prestige");
      this.copyistsVal = document.getElementById("hud-copyists");
      this.btnLecture = document.getElementById("btn-lecture");
      this.btnLectureText = document.getElementById("btn-lecture-text");
      this.forgeryBadge = document.getElementById("lecture-forgery-badge");
      this.btnMute = document.getElementById("btn-mute");
      this.tooltipCard = document.getElementById("tooltip-card");
      this.tooltipTitle = document.getElementById("tooltip-title");
      this.tooltipBody = document.getElementById("tooltip-body");
      this.hintBanner = document.getElementById("hint-banner");
      this.titleOverlay = document.getElementById("title-overlay");
      this.btnStart = document.getElementById("btn-start");
      this.btnStart.disabled = true;
      this.btnStart.textContent = "Preparing Library...";
      this.discoveryOverlay = document.getElementById("discovery-overlay");
      this.discoveryKicker = document.getElementById("discovery-kicker");
      this.discoveryTitle = document.getElementById("discovery-title");
      this.discoveryRegions = document.getElementById("discovery-regions");
      this.discoveryFact = document.getElementById("discovery-fact");
      this.codexOverlay = document.getElementById("codex-overlay");
      this.codexList = document.getElementById("codex-list");
      this.gameoverOverlay = document.getElementById("gameover-overlay");
      this.gameoverKicker = document.getElementById("gameover-kicker");
      this.gameoverTitle = document.getElementById("gameover-title");
      this.gameoverSubtitle = document.getElementById("gameover-subtitle");
      this.statBreakthroughs = document.getElementById("stat-breakthroughs");
      this.statPrestige = document.getElementById("stat-prestige");
      this.statForgeries = document.getElementById("stat-forgeries");
      this.btnEndless = document.getElementById("btn-endless");
      this.bindEvents();
    }
    setReady() {
      this.btnStart.disabled = false;
      this.btnStart.textContent = "Enter the Great Library";
    }
    bindEvents() {
      document.getElementById("btn-start")?.addEventListener("click", () => {
        this.titleOverlay.classList.remove("visible");
        this.cb.onStartGame();
      });
      document.getElementById("btn-replay")?.addEventListener("click", () => {
        this.gameoverOverlay.classList.remove("visible");
        this.cb.onReplay();
      });
      this.btnEndless.addEventListener("click", () => {
        this.gameoverOverlay.classList.remove("visible");
        this.cb.onContinueEndless();
      });
      this.btnLecture.addEventListener("click", () => {
        this.cb.onHostLecture();
      });
      document.getElementById("btn-discovery-continue")?.addEventListener("click", () => {
        this.discoveryOverlay.classList.remove("visible");
        this.cb.onModalToggle(false);
      });
      const openCodex = () => {
        this.renderCodex(this.lastUnlocked);
        this.codexOverlay.classList.add("visible");
        this.cb.onModalToggle(true);
      };
      document.getElementById("btn-codex")?.addEventListener("click", openCodex);
      document.getElementById("breakthroughs-pill")?.addEventListener("click", openCodex);
      document.getElementById("btn-codex-close")?.addEventListener("click", () => {
        this.codexOverlay.classList.remove("visible");
        this.cb.onModalToggle(false);
      });
      this.btnMute.addEventListener("click", () => {
        const muted = this.cb.onToggleMute();
        this.setMutedLabel(muted);
      });
    }
    setMutedLabel(muted) {
      this.btnMute.textContent = muted ? "Muted" : "Sound";
    }
    update(snap) {
      this.lastUnlocked = snap.breakthroughsUnlocked;
      const playing = snap.screen === "playing";
      this.hudTop.classList.toggle("visible", playing);
      this.hudBottom.classList.toggle("visible", playing);
      if (snap.screen === "title") {
        this.titleOverlay.classList.add("visible");
        this.gameoverOverlay.classList.remove("visible");
        this.discoveryOverlay.classList.remove("visible");
        this.codexOverlay.classList.remove("visible");
        return;
      }
      this.titleOverlay.classList.remove("visible");
      const pct = Math.max(0, Math.min(100, Math.round(snap.pressure)));
      this.pressurePct.textContent = `${pct}%`;
      this.pressureFill.style.width = `${pct}%`;
      this.pressureFill.classList.toggle("danger", pct >= 72);
      this.breakthroughsVal.textContent = `${snap.breakthroughsUnlocked.length} / ${BREAKTHROUGHS.length}`;
      this.prestigeVal.textContent = `${snap.prestige}`;
      this.copyistsVal.textContent = `${snap.copyistsAvailable} / ${snap.copyistsTotal}`;
      if (snap.lectureCooldown > 0.1) {
        this.btnLecture.disabled = true;
        this.btnLectureText.textContent = `Lecture (${Math.ceil(snap.lectureCooldown)}s)`;
      } else {
        this.btnLecture.disabled = false;
        this.btnLectureText.textContent = this.isTouch ? "Lecture" : "Public Lecture [L]";
      }
      if (snap.forgeriesInLibrary > 0) {
        this.forgeryBadge.style.display = "inline-block";
        this.forgeryBadge.textContent = `${snap.forgeriesInLibrary}`;
      } else {
        this.forgeryBadge.style.display = "none";
      }
      this.hintBanner.textContent = snap.hint;
      if (snap.screen === "gameover") {
        this.showGameOver(snap);
      } else {
        this.gameoverOverlay.classList.remove("visible");
      }
    }
    showDiscovery(ev) {
      this.discoveryKicker.textContent = ev.kicker;
      this.discoveryTitle.textContent = ev.title;
      this.discoveryRegions.innerHTML = "";
      for (const r of ev.regions) {
        const meta = REGIONS[r];
        const tag = document.createElement("span");
        tag.className = "region-tag";
        tag.style.background = meta.hex;
        tag.textContent = meta.name;
        this.discoveryRegions.appendChild(tag);
      }
      const bonus = document.createElement("span");
      bonus.className = "region-tag";
      bonus.style.background = "#b88329";
      bonus.textContent = `+${ev.prestigeBonus} Prestige`;
      this.discoveryRegions.appendChild(bonus);
      this.discoveryFact.textContent = ev.fact;
      this.discoveryOverlay.classList.add("visible");
      this.cb.onModalToggle(true);
    }
    showTooltip(info) {
      if (!info) {
        this.tooltipCard.classList.remove("visible");
        return;
      }
      this.tooltipTitle.innerHTML = "";
      if (info.region) {
        const meta = REGIONS[info.region];
        const tag = document.createElement("span");
        tag.className = "region-tag";
        tag.style.background = meta.hex;
        tag.textContent = meta.shortName;
        this.tooltipTitle.appendChild(tag);
      }
      const span = document.createElement("span");
      span.textContent = info.title;
      this.tooltipTitle.appendChild(span);
      this.tooltipBody.textContent = info.body;
      this.tooltipCard.classList.add("visible");
    }
    renderCodex(unlockedIds) {
      this.codexList.innerHTML = "";
      for (const b of BREAKTHROUGHS) {
        const done = unlockedIds.includes(b.id);
        const row = document.createElement("div");
        row.className = `codex-row${done ? " unlocked" : ""}`;
        const left = document.createElement("div");
        const t = document.createElement("strong");
        t.style.display = "block";
        t.style.color = "#132c54";
        t.textContent = `${done ? "\u2713 " : ""}${b.title}`;
        const sub = document.createElement("span");
        sub.style.fontSize = "13px";
        sub.style.color = "#5c4632";
        sub.textContent = b.summary;
        left.appendChild(t);
        left.appendChild(sub);
        const right = document.createElement("div");
        right.style.display = "flex";
        right.style.gap = "4px";
        for (const r of b.regions) {
          const tag = document.createElement("span");
          tag.className = "region-tag";
          tag.style.background = REGIONS[r].hex;
          tag.textContent = REGIONS[r].shortName;
          right.appendChild(tag);
        }
        row.appendChild(left);
        row.appendChild(right);
        this.codexList.appendChild(row);
      }
    }
    showGameOver(snap) {
      this.discoveryOverlay.classList.remove("visible");
      this.codexOverlay.classList.remove("visible");
      if (snap.victory) {
        this.gameoverKicker.textContent = "Golden Age of Alexandria";
        this.gameoverTitle.textContent = "Hellenistic Triumph!";
        this.gameoverSubtitle.textContent = `You united Greek, Egyptian, Persian, and Indian scholarship to unlock all 4 epoch-making Hellenistic breakthroughs! Best Prestige: ${snap.bestPrestige}.`;
        this.btnEndless.style.display = snap.endlessMode ? "none" : "inline-flex";
      } else {
        this.gameoverKicker.textContent = "Royal Patronage Lost";
        this.gameoverTitle.textContent = "Political Pressure Overwhelmed";
        this.gameoverSubtitle.textContent = `Forgeries and harbor delays cost the Library the royal court\u2019s favor. Host Public Lectures to debunk fakes and keep copyists moving! Best Prestige: ${snap.bestPrestige}.`;
        this.btnEndless.style.display = "none";
      }
      this.statBreakthroughs.textContent = `${snap.breakthroughsUnlocked.length} / ${BREAKTHROUGHS.length}`;
      this.statPrestige.textContent = `${snap.prestige}`;
      this.statForgeries.textContent = `${snap.forgeriesDebunked}`;
      this.gameoverOverlay.classList.add("visible");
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
    const audio = new AudioSystem();
    audio.init();
    const libraryScene = new LibraryScene();
    const hud = new HudController({
      onStartGame: () => {
        libraryScene.startNewGame();
      },
      onReplay: () => {
        libraryScene.startNewGame();
      },
      onContinueEndless: () => {
        libraryScene.continueEndless();
      },
      onHostLecture: () => {
        libraryScene.hostPublicLecture();
      },
      onToggleMute: () => audio.toggleMute(),
      onModalToggle: (open) => {
        libraryScene.setModalPaused(open);
      }
    });
    hud.setMutedLabel(audio.isMuted());
    libraryScene.setCallbacks({
      audio,
      onReady: () => hud.setReady(),
      onHudUpdate: (snap) => hud.update(snap),
      onDiscovery: (ev) => hud.showDiscovery(ev),
      onTooltip: (info) => hud.showTooltip(info)
    });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#16395c",
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR"
      },
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      scene: [libraryScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const handle = {
      get state() {
        return libraryScene.getDebugState();
      },
      sim(seconds) {
        libraryScene.sim(seconds);
      },
      pause() {
        libraryScene.setPaused(true);
      },
      resume() {
        libraryScene.setPaused(false);
      },
      startNewGame() {
        libraryScene.startNewGame();
      },
      hostLecture() {
        return libraryScene.hostPublicLecture();
      }
    };
    window.game = handle;
  }
  bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWx3azZxZS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvTGlicmFyeVNjZW5lLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vc3JjL2RhdGEva25vd2xlZGdlLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvYXVkaW8udHMiLCAiLi4vc3JjL3N5c3RlbXMvYXVkaW8udHMiLCAiLi4vc3JjL3VpL2h1ZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBMaWJyYXJ5U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9MaWJyYXJ5U2NlbmUnO1xuaW1wb3J0IHsgQXVkaW9TeXN0ZW0gfSBmcm9tICcuL3N5c3RlbXMvYXVkaW8nO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvaHVkJztcbmltcG9ydCB7IEdhbWVIYW5kbGUgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICAvLyBXYWl0IGZvciBvZmZsaW5lIFNwZWN0cmFsIGZvbnRzIGJlZm9yZSByZW5kZXJpbmcgQ2FudmFzIHRleHRcbiAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgdHJ5IHtcbiAgICAgIGF3YWl0IGRvY3VtZW50LmZvbnRzLnJlYWR5O1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gaWdub3JlXG4gICAgfVxuICB9XG5cbiAgY29uc3QgYXVkaW8gPSBuZXcgQXVkaW9TeXN0ZW0oKTtcbiAgYXVkaW8uaW5pdCgpO1xuXG4gIGNvbnN0IGxpYnJhcnlTY2VuZSA9IG5ldyBMaWJyYXJ5U2NlbmUoKTtcblxuICBjb25zdCBodWQgPSBuZXcgSHVkQ29udHJvbGxlcih7XG4gICAgb25TdGFydEdhbWU6ICgpID0+IHtcbiAgICAgIGxpYnJhcnlTY2VuZS5zdGFydE5ld0dhbWUoKTtcbiAgICB9LFxuICAgIG9uUmVwbGF5OiAoKSA9PiB7XG4gICAgICBsaWJyYXJ5U2NlbmUuc3RhcnROZXdHYW1lKCk7XG4gICAgfSxcbiAgICBvbkNvbnRpbnVlRW5kbGVzczogKCkgPT4ge1xuICAgICAgbGlicmFyeVNjZW5lLmNvbnRpbnVlRW5kbGVzcygpO1xuICAgIH0sXG4gICAgb25Ib3N0TGVjdHVyZTogKCkgPT4ge1xuICAgICAgbGlicmFyeVNjZW5lLmhvc3RQdWJsaWNMZWN0dXJlKCk7XG4gICAgfSxcbiAgICBvblRvZ2dsZU11dGU6ICgpID0+IGF1ZGlvLnRvZ2dsZU11dGUoKSxcbiAgICBvbk1vZGFsVG9nZ2xlOiAob3BlbjogYm9vbGVhbikgPT4ge1xuICAgICAgbGlicmFyeVNjZW5lLnNldE1vZGFsUGF1c2VkKG9wZW4pO1xuICAgIH0sXG4gIH0pO1xuXG4gIGh1ZC5zZXRNdXRlZExhYmVsKGF1ZGlvLmlzTXV0ZWQoKSk7XG5cbiAgbGlicmFyeVNjZW5lLnNldENhbGxiYWNrcyh7XG4gICAgYXVkaW8sXG4gICAgb25SZWFkeTogKCkgPT4gaHVkLnNldFJlYWR5KCksXG4gICAgb25IdWRVcGRhdGU6IChzbmFwKSA9PiBodWQudXBkYXRlKHNuYXApLFxuICAgIG9uRGlzY292ZXJ5OiAoZXYpID0+IGh1ZC5zaG93RGlzY292ZXJ5KGV2KSxcbiAgICBvblRvb2x0aXA6IChpbmZvKSA9PiBodWQuc2hvd1Rvb2x0aXAoaW5mbyksXG4gIH0pO1xuXG4gIGNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgICB0eXBlOiBQaGFzZXIuQVVUTyxcbiAgICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gICAgd2lkdGg6IHdpbmRvdy5pbm5lcldpZHRoLFxuICAgIGhlaWdodDogd2luZG93LmlubmVySGVpZ2h0LFxuICAgIGJhY2tncm91bmRDb2xvcjogJyMxNjM5NWMnLFxuICAgIHJlbmRlcjoge1xuICAgICAgYW50aWFsaWFzOiB0cnVlLFxuICAgICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICAgIH0sXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgc2NlbmU6IFtsaWJyYXJ5U2NlbmVdLFxuICB9O1xuXG4gIGNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcblxuICAvLyBXZWJHTCBjb250ZXh0IGxvc3Mgc2FmZWd1YXJkXG4gIGdhbWUuY2FudmFzPy5hZGRFdmVudExpc3RlbmVyKCd3ZWJnbGNvbnRleHRsb3N0JywgKGUpID0+IHtcbiAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gIH0pO1xuXG4gIGNvbnN0IGhhbmRsZTogR2FtZUhhbmRsZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICByZXR1cm4gbGlicmFyeVNjZW5lLmdldERlYnVnU3RhdGUoKTtcbiAgICB9LFxuICAgIHNpbShzZWNvbmRzOiBudW1iZXIpIHtcbiAgICAgIGxpYnJhcnlTY2VuZS5zaW0oc2Vjb25kcyk7XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIGxpYnJhcnlTY2VuZS5zZXRQYXVzZWQodHJ1ZSk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBsaWJyYXJ5U2NlbmUuc2V0UGF1c2VkKGZhbHNlKTtcbiAgICB9LFxuICAgIHN0YXJ0TmV3R2FtZSgpIHtcbiAgICAgIGxpYnJhcnlTY2VuZS5zdGFydE5ld0dhbWUoKTtcbiAgICB9LFxuICAgIGhvc3RMZWN0dXJlKCkge1xuICAgICAgcmV0dXJuIGxpYnJhcnlTY2VuZS5ob3N0UHVibGljTGVjdHVyZSgpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG59XG5cbmJvb3RzdHJhcCgpO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGxvYWRTdGF0ZSwgc2F2ZVN0YXRlIH0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5pbXBvcnQge1xuICBBVVRIRU5USUNfU0NST0xMUyxcbiAgQlJFQUtUSFJPVUdIUyxcbiAgRk9SR0VEX1NDUk9MTFMsXG4gIFJFR0lPTlMsXG4gIFNVQkpFQ1RfV0lOR1MsXG4gIFdJTERDQVJEUyxcbiAgV09STERfSEVJR0hULFxuICBXT1JMRF9XSURUSCxcbiAgZ2V0QnJlYWt0aHJvdWdoRm9yV2luZyxcbiAgZ2V0V2luZ0RlZixcbn0gZnJvbSAnLi4vZGF0YS9rbm93bGVkZ2UnO1xuaW1wb3J0IHsgQXVkaW9TeXN0ZW0gfSBmcm9tICcuLi9zeXN0ZW1zL2F1ZGlvJztcbmltcG9ydCB7XG4gIERpc2NvdmVyeUV2ZW50LFxuICBHYW1lU3RhdGVEZWJ1ZyxcbiAgSHVkU25hcHNob3QsXG4gIFJlZ2lvbklkLFxuICBTY3JlZW5TdGF0ZSxcbiAgU2Nyb2xsSW5zdGFuY2UsXG4gIFNjcm9sbFRlbXBsYXRlLFxuICBTdWJqZWN0SWQsXG4gIFN1YmplY3RXaW5nRGVmLFxuICBUb29sdGlwSW5mbyxcbn0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIExpYnJhcnlTY2VuZUNhbGxiYWNrcyB7XG4gIGF1ZGlvOiBBdWRpb1N5c3RlbTtcbiAgb25SZWFkeTogKCkgPT4gdm9pZDtcbiAgb25IdWRVcGRhdGU6IChzbmFwOiBIdWRTbmFwc2hvdCkgPT4gdm9pZDtcbiAgb25EaXNjb3Zlcnk6IChldjogRGlzY292ZXJ5RXZlbnQpID0+IHZvaWQ7XG4gIG9uVG9vbHRpcDogKGluZm86IFRvb2x0aXBJbmZvIHwgbnVsbCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIEJlcnRoRGVmIHtcbiAgaW5kZXg6IG51bWJlcjtcbiAgeDogbnVtYmVyO1xuICBkb2NrWTogbnVtYmVyO1xuICB3YXRlclk6IG51bWJlcjtcbiAgcGllclg6IG51bWJlcjtcbiAgcGllclRvcFk6IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIFNoaXBFbnRpdHkge1xuICBpZDogc3RyaW5nO1xuICBiZXJ0aEluZGV4OiBudW1iZXI7XG4gIHNjcm9sbDogU2Nyb2xsSW5zdGFuY2U7XG4gIHN0YXRlOiAnYXJyaXZpbmcnIHwgJ2RvY2tlZCcgfCAnaW5zcGVjdGluZycgfCAnZGVwYXJ0aW5nJztcbiAgcGF0aWVuY2U6IG51bWJlcjtcbiAgbWF4UGF0aWVuY2U6IG51bWJlcjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBzaGlwU3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHBhdGllbmNlQXJjOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIGJvYlBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBDb3B5aXN0RW50aXR5IHtcbiAgaWQ6IG51bWJlcjtcbiAgc3RhdGU6ICdpZGxlJyB8ICd0b19zaGlwJyB8ICdjb3B5aW5nJyB8ICd0b19kZXNrJztcbiAgaG9tZVg6IG51bWJlcjtcbiAgaG9tZVk6IG51bWJlcjtcbiAgdGFyZ2V0U2hpcElkOiBzdHJpbmcgfCBudWxsO1xuICBjYXJyeWluZzogU2Nyb2xsSW5zdGFuY2UgfCBudWxsO1xuICBjb3B5VGltZXI6IG51bWJlcjtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBiYWRnZTogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgY3VycmVudEFuaW06IHN0cmluZztcbn1cblxuaW50ZXJmYWNlIFdpbmdSdW50aW1lIHtcbiAgZGVmOiBTdWJqZWN0V2luZ0RlZjtcbiAgc2Nyb2xsczogU2Nyb2xsSW5zdGFuY2VbXTtcbiAgYnJlYWt0aHJvdWdoRG9uZTogYm9vbGVhbjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBoaWdobGlnaHRSaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHN0YXR1c1RleHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBzbG90Tm9kZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXJbXTtcbn1cblxuaW50ZXJmYWNlIENvbm5lY3Rpb25CZWFtIHtcbiAgZnJvbVg6IG51bWJlcjtcbiAgZnJvbVk6IG51bWJlcjtcbiAgdG9YOiBudW1iZXI7XG4gIHRvWTogbnVtYmVyO1xuICBjb2xvcjogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgcGVybWFuZW50OiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgQW5pbU1ldGEge1xuICBvcmlnaW46IFtudW1iZXIsIG51bWJlcl07XG4gIGN5Y2xlU2Vjb25kczogbnVtYmVyO1xuICBzdHJpZGVIZWlnaHRzOiBudW1iZXI7XG59XG5cbmNvbnN0IEJFUlRIUzogQmVydGhEZWZbXSA9IFtcbiAgeyBpbmRleDogMCwgeDogMjQ1LCBkb2NrWTogNzQyLCB3YXRlclk6IDkxMCwgcGllclg6IDI0NSwgcGllclRvcFk6IDYzNSB9LFxuICB7IGluZGV4OiAxLCB4OiA1NDUsIGRvY2tZOiA3NDIsIHdhdGVyWTogOTEwLCBwaWVyWDogNTQ1LCBwaWVyVG9wWTogNjM1IH0sXG4gIHsgaW5kZXg6IDIsIHg6IDg5NSwgZG9ja1k6IDc0Miwgd2F0ZXJZOiA5MTAsIHBpZXJYOiA4OTUsIHBpZXJUb3BZOiA2MzUgfSxcbiAgeyBpbmRleDogMywgeDogMTE5NSwgZG9ja1k6IDc0Miwgd2F0ZXJZOiA5MTAsIHBpZXJYOiAxMTk1LCBwaWVyVG9wWTogNjM1IH0sXG5dO1xuXG5jb25zdCBST1RVTkRBX1ggPSA3MjA7XG5jb25zdCBST1RVTkRBX1kgPSAzMzU7XG5jb25zdCBERVNLX1ggPSA3MjA7XG5jb25zdCBERVNLX1kgPSA0MjU7XG5jb25zdCBCUkFaSUVSX1ggPSA5MTA7XG5jb25zdCBCUkFaSUVSX1kgPSA0NDU7XG5cbmNvbnN0IEFSQ0hJVklTVF9TUEVFRCA9IDI3MDtcbmNvbnN0IENPUFlJU1RfU1BFRUQgPSAyMzU7XG5jb25zdCBMRUNUVVJFX0NPT0xET1dOID0gMTY7XG5cbmV4cG9ydCBjbGFzcyBMaWJyYXJ5U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIGNhbGxiYWNrcyE6IExpYnJhcnlTY2VuZUNhbGxiYWNrcztcblxuICAvLyBHYW1lIHN0YXRlXG4gIHByaXZhdGUgc2NlbmVSZWFkeSA9IGZhbHNlO1xuICBwcml2YXRlIHBlbmRpbmdTdGFydCA9IGZhbHNlO1xuICBwcml2YXRlIHNjcmVlbjogU2NyZWVuU3RhdGUgPSAndGl0bGUnO1xuICBwcml2YXRlIG1vZGFsUGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgcGF1c2VkID0gZmFsc2U7XG4gIHByaXZhdGUgcHJlc3N1cmUgPSAxMDtcbiAgcHJpdmF0ZSBwcmVzdGlnZSA9IDA7XG4gIHByaXZhdGUgYmVzdFByZXN0aWdlID0gMDtcbiAgcHJpdmF0ZSBicmVha3Rocm91Z2hzVW5sb2NrZWQ6IHN0cmluZ1tdID0gW107XG4gIHByaXZhdGUgd2lsZGNhcmRzVW5sb2NrZWQgPSAwO1xuICBwcml2YXRlIGZvcmdlcmllc0RlYnVua2VkID0gMDtcbiAgcHJpdmF0ZSB2aWN0b3J5ID0gZmFsc2U7XG4gIHByaXZhdGUgZW5kbGVzc01vZGUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsZWN0dXJlQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIHNoaXBTcGF3blRpbWVyID0gMS4wO1xuICBwcml2YXRlIHNjcm9sbENvdW50ZXIgPSAwO1xuICBwcml2YXRlIGVsYXBzZWRUaW1lID0gMDtcbiAgcHJpdmF0ZSBodWRTeW5jVGltZXIgPSAwO1xuICBwcml2YXRlIGhpbnRUZXh0ID0gJ0NsaWNrIGEgZG9ja2VkIHNoaXAgdG8gZGlzcGF0Y2ggYSBjb3B5aXN0LCB0aGVuIGNhdGFsb2cgc2Nyb2xscyBpbnRvIFN1YmplY3QgV2luZ3MhJztcblxuICAvLyBFbnRpdGllc1xuICBwcml2YXRlIHBsYXllclNwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgcGxheWVyQ2FycmllZEJhZGdlITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBwbGF5ZXJDYXJyaWVkU2Nyb2xsOiBTY3JvbGxJbnN0YW5jZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBsYXllck1vdmVUYXJnZXQ6IHsgeDogbnVtYmVyOyB5OiBudW1iZXIgfSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHBsYXllckFuaW0gPSAnYXJjaGl2aXN0X2lkbGUnO1xuICBwcml2YXRlIHBsYXllckFjdGlvblRpbWVyID0gMDtcbiAgcHJpdmF0ZSBwbGF5ZXJGYWNpbmdMZWZ0ID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBjb3B5aXN0czogQ29weWlzdEVudGl0eVtdID0gW107XG4gIHByaXZhdGUgc2hpcHM6IFNoaXBFbnRpdHlbXSA9IFtdO1xuICBwcml2YXRlIHdpbmdzOiBNYXA8U3ViamVjdElkLCBXaW5nUnVudGltZT4gPSBuZXcgTWFwKCk7XG4gIHByaXZhdGUgZGVza1Njcm9sbHM6IFNjcm9sbEluc3RhbmNlW10gPSBbXTtcbiAgcHJpdmF0ZSBkZXNrU2Nyb2xsTm9kZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXJbXSA9IFtdO1xuICBwcml2YXRlIGJlYW1zOiBDb25uZWN0aW9uQmVhbVtdID0gW107XG5cbiAgLy8gVmlzdWFsIGhlbHBlcnNcbiAgcHJpdmF0ZSBiZWFtR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgd2F2ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGR1c3RNb3RlczogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgcjogbnVtYmVyOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBhOiBudW1iZXIgfVtdID0gW107XG4gIHByaXZhdGUgbW90ZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGRyYWdHaG9zdDogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGRyYWdnaW5nU2Nyb2xsOiB7IHNjcm9sbDogU2Nyb2xsSW5zdGFuY2U7IGZyb21XaW5nPzogU3ViamVjdElkIH0gfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBicmF6aWVyUmluZyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBsZWN0dXJlUHVsc2VSYWRpdXMgPSAwO1xuICBwcml2YXRlIGxlY3R1cmVQdWxzZUFscGhhID0gMDtcblxuICAvLyBJbnB1dFxuICBwcml2YXRlIGN1cnNvcnM/OiBQaGFzZXIuVHlwZXMuSW5wdXQuS2V5Ym9hcmQuQ3Vyc29yS2V5cztcbiAgcHJpdmF0ZSBrZXlXPzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlBPzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlTPzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlEPzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlFPzogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgcHJpdmF0ZSBrZXlTcGFjZT86IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIHByaXZhdGUga2V5TD86IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG5cbiAgcHJpdmF0ZSBhbmltTWV0YTogUmVjb3JkPHN0cmluZywgQW5pbU1ldGE+ID0ge307XG4gIHByaXZhdGUgb25SZXNpemVCb3VuZD86IChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0xpYnJhcnlTY2VuZScgfSk7XG4gIH1cblxuICBzZXRDYWxsYmFja3MoY2FsbGJhY2tzOiBMaWJyYXJ5U2NlbmVDYWxsYmFja3MpOiB2b2lkIHtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdiZ19saWJyYXJ5JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9saWJyYXJ5X2hhbGwucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzcHJpdGVfYXJjaGl2aXN0X3N0YXRpYycsICdhc3NldHMvYXJjaGl2aXN0X2lkbGUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzcHJpdGVfY29weWlzdF9zdGF0aWMnLCAnYXNzZXRzL2NvcHlpc3RfaWRsZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3Nwcml0ZV9zaGlwJywgJ2Fzc2V0cy9zcHJpdGVzL21lcmNoYW50X3NoaXAucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzcHJpdGVfc2hlbGYnLCAnYXNzZXRzL3Nwcml0ZXMvc2Nyb2xsX3NoZWxmLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3ByaXRlX2NvbHVtbicsICdhc3NldHMvc3ByaXRlcy9tYXJibGVfY29sdW1uLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3ByaXRlX2xlY3Rlcm4nLCAnYXNzZXRzL3Nwcml0ZXMvbGVjdGVybl9kZXNrLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc3ByaXRlX3Njcm9sbCcsICdhc3NldHMvc3ByaXRlcy9zY3JvbGxfaXRlbS5wbmcnKTtcblxuICAgIC8vIExvYWQgYW5pbWF0ZWQgY2hhcmFjdGVyIHBhY2tzXG4gICAgY29uc3QgcGFja3MgPSBbXG4gICAgICAnYXJjaGl2aXN0X2lkbGUnLFxuICAgICAgJ2FyY2hpdmlzdF93YWxrJyxcbiAgICAgICdhcmNoaXZpc3RfbGVjdHVyZScsXG4gICAgICAnY29weWlzdF9pZGxlJyxcbiAgICAgICdjb3B5aXN0X3dhbGsnLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBrZXkgb2YgcGFja3MpIHtcbiAgICAgIHRoaXMubG9hZC5wYWNrKGAke2tleX1fcGFja2AsIGBhc3NldHMvJHtrZXl9L3BhY2suanNvbmApO1xuICAgIH1cbiAgfVxuXG4gIGluaXQoKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZVJlYWR5ID0gZmFsc2U7XG4gICAgdGhpcy5zY3JlZW4gPSAndGl0bGUnO1xuICAgIHRoaXMubW9kYWxQYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnBhdXNlZCA9IGZhbHNlO1xuICAgIHRoaXMucHJlc3N1cmUgPSAxMDtcbiAgICB0aGlzLnByZXN0aWdlID0gMDtcbiAgICB0aGlzLmJyZWFrdGhyb3VnaHNVbmxvY2tlZCA9IFtdO1xuICAgIHRoaXMud2lsZGNhcmRzVW5sb2NrZWQgPSAwO1xuICAgIHRoaXMuZm9yZ2VyaWVzRGVidW5rZWQgPSAwO1xuICAgIHRoaXMudmljdG9yeSA9IGZhbHNlO1xuICAgIHRoaXMuZW5kbGVzc01vZGUgPSBmYWxzZTtcbiAgICB0aGlzLmxlY3R1cmVDb29sZG93biA9IDA7XG4gICAgdGhpcy5zaGlwU3Bhd25UaW1lciA9IDEuMjtcbiAgICB0aGlzLnNjcm9sbENvdW50ZXIgPSAwO1xuICAgIHRoaXMuZWxhcHNlZFRpbWUgPSAwO1xuICAgIHRoaXMuaHVkU3luY1RpbWVyID0gMDtcbiAgICB0aGlzLnBsYXllckNhcnJpZWRTY3JvbGwgPSBudWxsO1xuICAgIHRoaXMucGxheWVyTW92ZVRhcmdldCA9IG51bGw7XG4gICAgdGhpcy5wbGF5ZXJBbmltID0gJ2FyY2hpdmlzdF9pZGxlJztcbiAgICB0aGlzLnBsYXllckFjdGlvblRpbWVyID0gMDtcbiAgICB0aGlzLnBsYXllckZhY2luZ0xlZnQgPSBmYWxzZTtcbiAgICB0aGlzLmNvcHlpc3RzID0gW107XG4gICAgdGhpcy5zaGlwcyA9IFtdO1xuICAgIHRoaXMud2luZ3MgPSBuZXcgTWFwKCk7XG4gICAgdGhpcy5kZXNrU2Nyb2xscyA9IFtdO1xuICAgIHRoaXMuZGVza1Njcm9sbE5vZGVzID0gW107XG4gICAgdGhpcy5iZWFtcyA9IFtdO1xuICAgIHRoaXMuZHJhZ2dpbmdTY3JvbGwgPSBudWxsO1xuICAgIHRoaXMuZHJhZ0dob3N0ID0gbnVsbDtcbiAgICB0aGlzLmxlY3R1cmVQdWxzZVJhZGl1cyA9IDA7XG4gICAgdGhpcy5sZWN0dXJlUHVsc2VBbHBoYSA9IDA7XG4gICAgdGhpcy5oaW50VGV4dCA9ICdDbGljayBhIGRvY2tlZCBzaGlwIHRvIGRpc3BhdGNoIGEgY29weWlzdCwgdGhlbiBjYXRhbG9nIHNjcm9sbHMgaW50byBTdWJqZWN0IFdpbmdzISc7XG4gIH1cblxuICBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2V0QmFja2dyb3VuZENvbG9yKCcjMTYzOTVjJyk7XG4gICAgdGhpcy5yZWFkQW5pbWF0aW9uTWV0YWRhdGEoKTtcblxuICAgIC8vIExvYWQgcGVyc2lzdGVkIGJlc3QgcHJlc3RpZ2VcbiAgICBsb2FkU3RhdGU8eyBiZXN0UHJlc3RpZ2U6IG51bWJlciB9Pignc2Nyb2xsc19vZl9hbGV4YW5kcmlhX3N0YXRzJywgeyBiZXN0UHJlc3RpZ2U6IDAgfSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmIChzYXZlZCAmJiB0eXBlb2Ygc2F2ZWQuYmVzdFByZXN0aWdlID09PSAnbnVtYmVyJykge1xuICAgICAgICB0aGlzLmJlc3RQcmVzdGlnZSA9IE1hdGgubWF4KHRoaXMuYmVzdFByZXN0aWdlLCBzYXZlZC5iZXN0UHJlc3RpZ2UpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBpbWFnZSBtYXBwZWQgdG8gMTQ0MCB4IDg2MCB3b3JsZFxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoV09STERfV0lEVEggLyAyLCBXT1JMRF9IRUlHSFQgLyAyLCAnYmdfbGlicmFyeScpO1xuICAgIGJnLnNldERpc3BsYXlTaXplKFdPUkxEX1dJRFRILCBXT1JMRF9IRUlHSFQpO1xuICAgIGJnLnNldERlcHRoKDApO1xuXG4gICAgLy8gMi4gQW1iaWVudCB3YXRlciBzaGltbWVyICYgc3VubGl0IGR1c3QgbW90ZXNcbiAgICB0aGlzLndhdmVHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMik7XG4gICAgdGhpcy5tb3RlR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDQ1KTtcbiAgICB0aGlzLmR1c3RNb3RlcyA9IFtdO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjg7IGkrKykge1xuICAgICAgdGhpcy5kdXN0TW90ZXMucHVzaCh7XG4gICAgICAgIHg6IE1hdGgucmFuZG9tKCkgKiBXT1JMRF9XSURUSCxcbiAgICAgICAgeTogTWF0aC5yYW5kb20oKSAqIDYwMCxcbiAgICAgICAgcjogMS40ICsgTWF0aC5yYW5kb20oKSAqIDIuNCxcbiAgICAgICAgdng6IDYgKyBNYXRoLnJhbmRvbSgpICogMTAsXG4gICAgICAgIHZ5OiAzICsgTWF0aC5yYW5kb20oKSAqIDcsXG4gICAgICAgIGE6IDAuMiArIE1hdGgucmFuZG9tKCkgKiAwLjQ1LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gMy4gRGVjb3JhdGl2ZSBzdW5saXQgbWFyYmxlIGNvbHVtbnMgZmxhbmtpbmcgdGhlIGhhbGxcbiAgICBjb25zdCBjb2xQb3NpdGlvbnMgPSBbXG4gICAgICB7IHg6IDQ3MCwgeTogMTIwIH0sXG4gICAgICB7IHg6IDk3MCwgeTogMTIwIH0sXG4gICAgICB7IHg6IDQ3MCwgeTogNTUwIH0sXG4gICAgICB7IHg6IDk3MCwgeTogNTUwIH0sXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IHAgb2YgY29sUG9zaXRpb25zKSB7XG4gICAgICBjb25zdCBjb2wgPSB0aGlzLmFkZC5pbWFnZShwLngsIHAueSwgJ3Nwcml0ZV9jb2x1bW4nKTtcbiAgICAgIGNvbC5zZXRTY2FsZSgwLjQ2KTtcbiAgICAgIGNvbC5zZXRPcmlnaW4oMC41LCAwLjg1KTtcbiAgICAgIGNvbC5zZXREZXB0aChNYXRoLmZsb29yKHAueSkpO1xuICAgIH1cblxuICAgIC8vIDQuIENvbm5lY3Rpb24gYmVhbXMgbGF5ZXIgKHVuZGVyIGNoYXJhY3RlcnMsIGFib3ZlIGZsb29yKVxuICAgIHRoaXMuYmVhbUdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCg2MCk7XG5cbiAgICAvLyA1LiBDZW50cmFsIFJlY2VpdmluZyBEZXNrICYgTGVjdHVyZSBQb2RpdW0gKyBEaXNjYXJkIEJyYXppZXJcbiAgICB0aGlzLmJ1aWxkQ2VudHJhbERlc2soKTtcbiAgICB0aGlzLmJ1aWxkRGlzY2FyZEJyYXppZXIoKTtcblxuICAgIC8vIDYuIEZvdXIgU3ViamVjdCBXaW5nc1xuICAgIGZvciAoY29uc3QgZGVmIG9mIFNVQkpFQ1RfV0lOR1MpIHtcbiAgICAgIHRoaXMuYnVpbGRXaW5nKGRlZik7XG4gICAgfVxuXG4gICAgLy8gNy4gVGhyZWUgQ29weWlzdHNcbiAgICB0aGlzLmJ1aWxkQ29weWlzdHMoKTtcblxuICAgIC8vIDguIENoaWVmIEFyY2hpdmlzdCAoUGxheWVyKVxuICAgIHRoaXMuYnVpbGRQbGF5ZXIoKTtcblxuICAgIC8vIDkuIElucHV0IGJpbmRpbmdzXG4gICAgdGhpcy5zZXR1cElucHV0KCk7XG5cbiAgICAvLyAxMC4gUmVzcG9uc2l2ZSBjYW1lcmEgZnJhbWluZ1xuICAgIHRoaXMubGF5b3V0Q2FtZXJhKHRoaXMuc2NhbGUud2lkdGgsIHRoaXMuc2NhbGUuaGVpZ2h0KTtcbiAgICB0aGlzLm9uUmVzaXplQm91bmQgPSAoZ2FtZVNpemU6IFBoYXNlci5TdHJ1Y3RzLlNpemUpID0+IHtcbiAgICAgIHRoaXMubGF5b3V0Q2FtZXJhKGdhbWVTaXplLndpZHRoLCBnYW1lU2l6ZS5oZWlnaHQpO1xuICAgIH07XG4gICAgdGhpcy5zY2FsZS5vbigncmVzaXplJywgdGhpcy5vblJlc2l6ZUJvdW5kKTtcbiAgICB0aGlzLmV2ZW50cy5vbmNlKCdzaHV0ZG93bicsICgpID0+IHtcbiAgICAgIGlmICh0aGlzLm9uUmVzaXplQm91bmQpIHtcbiAgICAgICAgdGhpcy5zY2FsZS5vZmYoJ3Jlc2l6ZScsIHRoaXMub25SZXNpemVCb3VuZCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBTcGF3biAyIGluaXRpYWwgc2hpcHMgaW4gdGhlIGJhY2tncm91bmQgc28gdGhlIGxpdmUgdGl0bGUgd29ybGQgZmVlbHMgdmlicmFudCFcbiAgICB0aGlzLnNwYXduU2hpcCgwLCBBVVRIRU5USUNfU0NST0xMU1swXSk7IC8vIEVyYXRvc3RoZW5lcyBTaGFkb3ctQW5nbGUgKEdyZWVjZSlcbiAgICB0aGlzLnNwYXduU2hpcCgyLCBBVVRIRU5USUNfU0NST0xMU1sxXSk7IC8vIFN5ZW5lIFJveWFsIFBhY2UgKEVneXB0KVxuXG4gICAgdGhpcy5zY2VuZVJlYWR5ID0gdHJ1ZTtcbiAgICB0aGlzLmNhbGxiYWNrcz8ub25SZWFkeSgpO1xuICAgIGlmICh0aGlzLnBlbmRpbmdTdGFydCkge1xuICAgICAgdGhpcy5wZW5kaW5nU3RhcnQgPSBmYWxzZTtcbiAgICAgIHRoaXMuYmVnaW5QbGF5KCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVhZEFuaW1hdGlvbk1ldGFkYXRhKCk6IHZvaWQge1xuICAgIGNvbnN0IGtleXMgPSBbXG4gICAgICAnYXJjaGl2aXN0X2lkbGUnLFxuICAgICAgJ2FyY2hpdmlzdF93YWxrJyxcbiAgICAgICdhcmNoaXZpc3RfbGVjdHVyZScsXG4gICAgICAnY29weWlzdF9pZGxlJyxcbiAgICAgICdjb3B5aXN0X3dhbGsnLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBrIG9mIGtleXMpIHtcbiAgICAgIGNvbnN0IGpzb24gPSB0aGlzLmNhY2hlLmpzb24uZ2V0KGAke2t9X19hbmltc2ApO1xuICAgICAgaWYgKGpzb24pIHtcbiAgICAgICAgdGhpcy5hbmltTWV0YVtrXSA9IHtcbiAgICAgICAgICBvcmlnaW46IEFycmF5LmlzQXJyYXkoanNvbi5vcmlnaW4pID8gW2pzb24ub3JpZ2luWzBdLCBqc29uLm9yaWdpblsxXV0gOiBbMC41LCAwLjkyXSxcbiAgICAgICAgICBjeWNsZVNlY29uZHM6IHR5cGVvZiBqc29uLmN5Y2xlU2Vjb25kcyA9PT0gJ251bWJlcicgPyBqc29uLmN5Y2xlU2Vjb25kcyA6IDAuOSxcbiAgICAgICAgICBzdHJpZGVIZWlnaHRzOiB0eXBlb2YganNvbi5zdHJpZGVIZWlnaHRzID09PSAnbnVtYmVyJyA/IGpzb24uc3RyaWRlSGVpZ2h0cyA6IDAuOSxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBsYXlFbnRpdHlBbmltKFxuICAgIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZSxcbiAgICBhbmltS2V5OiBzdHJpbmcsXG4gICAgZmFsbGJhY2tLZXk6IHN0cmluZyxcbiAgICBzcGVlZFB4ID0gMCxcbiAgICBib2R5SGVpZ2h0ID0gOTBcbiAgKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuYW5pbXMuZXhpc3RzKGFuaW1LZXkpKSB7XG4gICAgICBjb25zdCBtZXRhID0gdGhpcy5hbmltTWV0YVthbmltS2V5XTtcbiAgICAgIGlmIChtZXRhKSB7XG4gICAgICAgIHNwcml0ZS5zZXRPcmlnaW4obWV0YS5vcmlnaW5bMF0sIG1ldGEub3JpZ2luWzFdKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNwcml0ZS5zZXRPcmlnaW4oMC41LCAwLjkyKTtcbiAgICAgIH1cbiAgICAgIGlmIChzcHJpdGUuYW5pbXMuY3VycmVudEFuaW0/LmtleSAhPT0gYW5pbUtleSB8fCAhc3ByaXRlLmFuaW1zLmlzUGxheWluZykge1xuICAgICAgICBzcHJpdGUucGxheShhbmltS2V5KTtcbiAgICAgIH1cbiAgICAgIGlmIChhbmltS2V5LmVuZHNXaXRoKCdfd2FsaycpICYmIHNwZWVkUHggPiAxMCkge1xuICAgICAgICBjb25zdCBjeWNsZSA9IG1ldGE/LmN5Y2xlU2Vjb25kcyA/PyAwLjg1O1xuICAgICAgICBjb25zdCBzdHJpZGUgPSBtZXRhPy5zdHJpZGVIZWlnaHRzID8/IDAuOTtcbiAgICAgICAgY29uc3QgcmF0ZSA9IFBoYXNlci5NYXRoLkNsYW1wKChzcGVlZFB4ICogY3ljbGUpIC8gKHN0cmlkZSAqIGJvZHlIZWlnaHQpLCAwLjcsIDEuODUpO1xuICAgICAgICBzcHJpdGUuYW5pbXMudGltZVNjYWxlID0gcmF0ZTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHNwcml0ZS5hbmltcy50aW1lU2NhbGUgPSAxO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICBzcHJpdGUuc2V0VGV4dHVyZShmYWxsYmFja0tleSk7XG4gICAgICBzcHJpdGUuc2V0T3JpZ2luKDAuNSwgMC45Mik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBsYXlvdXRDYW1lcmEodmlld1c6IG51bWJlciwgdmlld0g6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGNhbSA9IHRoaXMuY2FtZXJhcy5tYWluO1xuICAgIGlmICghY2FtIHx8IHZpZXdXIDw9IDAgfHwgdmlld0ggPD0gMCkgcmV0dXJuO1xuICAgIGNvbnN0IHpvb20gPSBNYXRoLm1pbih2aWV3VyAvIFdPUkxEX1dJRFRILCB2aWV3SCAvIFdPUkxEX0hFSUdIVCk7XG4gICAgY2FtLnNldFpvb20oem9vbSk7XG4gICAgY2FtLmNlbnRlck9uKFdPUkxEX1dJRFRIIC8gMiwgV09STERfSEVJR0hUIC8gMik7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQ2VudHJhbERlc2soKTogdm9pZCB7XG4gICAgY29uc3QgZGVzayA9IHRoaXMuYWRkLmltYWdlKERFU0tfWCwgREVTS19ZLCAnc3ByaXRlX2xlY3Rlcm4nKTtcbiAgICBkZXNrLnNldFNjYWxlKDAuNTYpO1xuICAgIGRlc2suc2V0T3JpZ2luKDAuNSwgMC43Mik7XG4gICAgZGVzay5zZXREZXB0aChERVNLX1kpO1xuXG4gICAgY29uc3QgbGJsQmcgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKERFU0tfWSArIDIpO1xuICAgIGxibEJnLmZpbGxTdHlsZSgweDE2MjQzYiwgMC44Nik7XG4gICAgbGJsQmcuZmlsbFJvdW5kZWRSZWN0KERFU0tfWCAtIDg4LCBERVNLX1kgKyAzNCwgMTc2LCAyNCwgNik7XG4gICAgbGJsQmcubGluZVN0eWxlKDEuNSwgMHhkNGExM2UsIDAuOSk7XG4gICAgbGJsQmcuc3Ryb2tlUm91bmRlZFJlY3QoREVTS19YIC0gODgsIERFU0tfWSArIDM0LCAxNzYsIDI0LCA2KTtcblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dChERVNLX1gsIERFU0tfWSArIDQ2LCAnUkVDRUlWSU5HIERFU0snLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjdkMjczJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aChERVNLX1kgKyAzKTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGREaXNjYXJkQnJhemllcigpOiB2b2lkIHtcbiAgICB0aGlzLmJyYXppZXJSaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aChCUkFaSUVSX1kgLSA1KTtcbiAgICB0aGlzLmRyYXdCcmF6aWVyKGZhbHNlKTtcblxuICAgIGNvbnN0IHpvbmUgPSB0aGlzLmFkZC56b25lKEJSQVpJRVJfWCwgQlJBWklFUl9ZLCA5NiwgODApLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KS5zZXREZXB0aChCUkFaSUVSX1kgKyAxMCk7XG4gICAgem9uZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICB0aGlzLmRyYXdCcmF6aWVyKHRydWUpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25Ub29sdGlwKHtcbiAgICAgICAgdGl0bGU6ICdGb3JnZXJ5IEJyYXppZXIgKERpc2NhcmQpJyxcbiAgICAgICAgYm9keTogJ0NsaWNrIG9yIGRyb3AgYSBzdXNwZWN0ZWQgRm9yZ2VkIFRleHQgaGVyZSB0byBidXJuIGl0ISBDYXRjaGluZyBmYWtlcyBlYXJucyArNjAgUHJlc3RpZ2UgYW5kIGxvd2VycyBQcmVzc3VyZS4nLFxuICAgICAgfSk7XG4gICAgfSk7XG4gICAgem9uZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHRoaXMuZHJhd0JyYXppZXIoZmFsc2UpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25Ub29sdGlwKG51bGwpO1xuICAgIH0pO1xuICAgIHpvbmUub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBwb2ludGVyLmV2ZW50Py5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMubW9kYWxQYXVzZWQpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLnBsYXllckNhcnJpZWRTY3JvbGwpIHtcbiAgICAgICAgdGhpcy5kaXNjYXJkU2Nyb2xsKHRoaXMucGxheWVyQ2FycmllZFNjcm9sbCk7XG4gICAgICAgIHRoaXMucGxheWVyQ2FycmllZFNjcm9sbCA9IG51bGw7XG4gICAgICAgIHRoaXMucmVmcmVzaFBsYXllckJhZGdlKCk7XG4gICAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5hZGRcbiAgICAgIC50ZXh0KEJSQVpJRVJfWCwgQlJBWklFUl9ZICsgMzIsICdCVVJOIEZBS0UnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZkN2IwJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSg2NSwgMjIsIDE2LCAwLjg1KScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKEJSQVpJRVJfWSArIDYpO1xuICB9XG5cbiAgcHJpdmF0ZSBkcmF3QnJhemllcihoaWdobGlnaHQ6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCBnID0gdGhpcy5icmF6aWVyUmluZztcbiAgICBnLmNsZWFyKCk7XG4gICAgZy5maWxsU3R5bGUoaGlnaGxpZ2h0ID8gMHg2YjIyMTQgOiAweDNiMWIxNSwgMC44NSk7XG4gICAgZy5maWxsQ2lyY2xlKEJSQVpJRVJfWCwgQlJBWklFUl9ZLCAzMCk7XG4gICAgZy5saW5lU3R5bGUoaGlnaGxpZ2h0ID8gMyA6IDIsIGhpZ2hsaWdodCA/IDB4ZmZhNjRkIDogMHhkNDg1M2UsIDEpO1xuICAgIGcuc3Ryb2tlQ2lyY2xlKEJSQVpJRVJfWCwgQlJBWklFUl9ZLCAzMCk7XG4gICAgLy8gV2FybSBlbWJlciBnbG93XG4gICAgZy5maWxsU3R5bGUoMHhmZjZiMmIsIDAuOSk7XG4gICAgZy5maWxsQ2lyY2xlKEJSQVpJRVJfWCwgQlJBWklFUl9ZIC0gMiwgMTQpO1xuICAgIGcuZmlsbFN0eWxlKDB4ZmZkMjY5LCAwLjk1KTtcbiAgICBnLmZpbGxDaXJjbGUoQlJBWklFUl9YLCBCUkFaSUVSX1kgLSA1LCA3KTtcbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRXaW5nKGRlZjogU3ViamVjdFdpbmdEZWYpOiB2b2lkIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoZGVmLngsIGRlZi55KS5zZXREZXB0aChkZWYueSk7XG5cbiAgICAvLyBIaWdobGlnaHQgZmxvb3IgcGxhdGVcbiAgICBjb25zdCBoaWdobGlnaHRSaW5nID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb250YWluZXIuYWRkKGhpZ2hsaWdodFJpbmcpO1xuXG4gICAgLy8gU2hlbGYgc3ByaXRlXG4gICAgY29uc3Qgc2hlbGYgPSB0aGlzLmFkZC5pbWFnZSgwLCAtMTAsICdzcHJpdGVfc2hlbGYnKTtcbiAgICBzaGVsZi5zZXRTY2FsZSgwLjU0KTtcbiAgICBzaGVsZi5zZXRPcmlnaW4oMC41LCAwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQoc2hlbGYpO1xuXG4gICAgLy8gV2luZyBuYW1lcGxhdGVcbiAgICBjb25zdCBwbGF0ZSA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG4gICAgcGxhdGUuZmlsbFN0eWxlKDB4MTYyNDNiLCAwLjkpO1xuICAgIHBsYXRlLmZpbGxSb3VuZGVkUmVjdCgtMTAyLCAtOTYsIDIwNCwgMzAsIDgpO1xuICAgIHBsYXRlLmxpbmVTdHlsZSgyLCBkZWYuYWNjZW50Q29sb3IsIDEpO1xuICAgIHBsYXRlLnN0cm9rZVJvdW5kZWRSZWN0KC0xMDIsIC05NiwgMjA0LCAzMCwgOCk7XG4gICAgY29udGFpbmVyLmFkZChwbGF0ZSk7XG5cbiAgICBjb25zdCB0aXRsZVR4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtODEsIGRlZi5uYW1lLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmOGYxZGYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb250YWluZXIuYWRkKHRpdGxlVHh0KTtcblxuICAgIC8vIFJlZ2lvbmFsIHJlY2lwZSBiYWRnZSBiZWxvdyBzaGVsZlxuICAgIGNvbnN0IHIxID0gUkVHSU9OU1tkZWYucmVxdWlyZWRSZWdpb25zWzBdXTtcbiAgICBjb25zdCByMiA9IFJFR0lPTlNbZGVmLnJlcXVpcmVkUmVnaW9uc1sxXV07XG4gICAgY29uc3Qgc3RhdHVzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCA3NCwgYFBhaXI6ICR7cjEuc2hvcnROYW1lfSArICR7cjIuc2hvcnROYW1lfWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmN2QyNzMnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDE4LCAyOCwgNDYsIDAuODgpJyxcbiAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiAzIH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGNvbnRhaW5lci5hZGQoc3RhdHVzVGV4dCk7XG5cbiAgICAvLyBJbnRlcmFjdGl2ZSBkcm9wL2NsaWNrIGhpdCBhcmVhXG4gICAgY29uc3QgaGl0Wm9uZSA9IHRoaXMuYWRkLnpvbmUoMCwgMCwgMjEwLCAxNzApLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjb250YWluZXIuYWRkKGhpdFpvbmUpO1xuXG4gICAgaGl0Wm9uZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICB0aGlzLmRyYXdXaW5nSGlnaGxpZ2h0KGRlZi5pZCwgdHJ1ZSk7XG4gICAgICBjb25zdCBidCA9IGdldEJyZWFrdGhyb3VnaEZvcldpbmcoZGVmLmlkKTtcbiAgICAgIGNvbnN0IHdpbmcgPSB0aGlzLndpbmdzLmdldChkZWYuaWQpITtcbiAgICAgIGNvbnN0IHN0YXR1cyA9IHdpbmcuYnJlYWt0aHJvdWdoRG9uZVxuICAgICAgICA/ICdCcmVha3Rocm91Z2ggdW5sb2NrZWQhIE1peCBhbnkgMiBkaWZmZXJlbnQgcmVnaW9ucyBvZiBvdGhlciBzdWJqZWN0cyBoZXJlIGZvciBXaWxkY2FyZCBib251c2VzLidcbiAgICAgICAgOiBgR29hbDogRmlsZSBhdXRoZW50aWMgJHtyMS5zaG9ydE5hbWV9ICsgJHtyMi5zaG9ydE5hbWV9IHNjcm9sbHMgaGVyZSB0byB1bmxvY2sgXCIke2J0Py50aXRsZX1cIi5gO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25Ub29sdGlwKHtcbiAgICAgICAgdGl0bGU6IGAke2RlZi5uYW1lfSBXaW5nYCxcbiAgICAgICAgYm9keTogc3RhdHVzLFxuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBoaXRab25lLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgdGhpcy5kcmF3V2luZ0hpZ2hsaWdodChkZWYuaWQsIGZhbHNlKTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uVG9vbHRpcChudWxsKTtcbiAgICB9KTtcblxuICAgIGhpdFpvbmUub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBwb2ludGVyLmV2ZW50Py5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMubW9kYWxQYXVzZWQpIHJldHVybjtcbiAgICAgIGlmICh0aGlzLnBsYXllckNhcnJpZWRTY3JvbGwpIHtcbiAgICAgICAgY29uc3Qgc2Nyb2xsID0gdGhpcy5wbGF5ZXJDYXJyaWVkU2Nyb2xsO1xuICAgICAgICB0aGlzLnBsYXllckNhcnJpZWRTY3JvbGwgPSBudWxsO1xuICAgICAgICB0aGlzLnJlZnJlc2hQbGF5ZXJCYWRnZSgpO1xuICAgICAgICB0aGlzLmZpbGVTY3JvbGxJbldpbmcoc2Nyb2xsLCBkZWYuaWQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gV2FsayBhcmNoaXZpc3QgdG8gd2luZ1xuICAgICAgICB0aGlzLnBsYXllck1vdmVUYXJnZXQgPSB7IHg6IGRlZi54ICsgKGRlZi54IDwgV09STERfV0lEVEggLyAyID8gMTIwIDogLTEyMCksIHk6IGRlZi55ICsgMzAgfTtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIGNvbnN0IHJ1bnRpbWU6IFdpbmdSdW50aW1lID0ge1xuICAgICAgZGVmLFxuICAgICAgc2Nyb2xsczogW10sXG4gICAgICBicmVha3Rocm91Z2hEb25lOiBmYWxzZSxcbiAgICAgIGNvbnRhaW5lcixcbiAgICAgIGhpZ2hsaWdodFJpbmcsXG4gICAgICBzdGF0dXNUZXh0LFxuICAgICAgc2xvdE5vZGVzOiBbXSxcbiAgICB9O1xuICAgIHRoaXMud2luZ3Muc2V0KGRlZi5pZCwgcnVudGltZSk7XG4gICAgdGhpcy5kcmF3V2luZ0hpZ2hsaWdodChkZWYuaWQsIGZhbHNlKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd1dpbmdIaWdobGlnaHQoaWQ6IFN1YmplY3RJZCwgaG92ZXI6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBjb25zdCB3ID0gdGhpcy53aW5ncy5nZXQoaWQpO1xuICAgIGlmICghdykgcmV0dXJuO1xuICAgIGNvbnN0IGcgPSB3LmhpZ2hsaWdodFJpbmc7XG4gICAgZy5jbGVhcigpO1xuICAgIGNvbnN0IGFscGhhID0gaG92ZXIgPyAwLjMyIDogdy5icmVha3Rocm91Z2hEb25lID8gMC4yIDogMC4xMjtcbiAgICBnLmZpbGxTdHlsZSh3LmJyZWFrdGhyb3VnaERvbmUgPyAweDNlYzk4OCA6IHcuZGVmLmFjY2VudENvbG9yLCBhbHBoYSk7XG4gICAgZy5maWxsUm91bmRlZFJlY3QoLTEwOCwgLTcyLCAyMTYsIDE0MCwgMTYpO1xuICAgIGcubGluZVN0eWxlKGhvdmVyID8gMyA6IDIsIHcuYnJlYWt0aHJvdWdoRG9uZSA/IDB4NWRmMmE4IDogdy5kZWYuYWNjZW50Q29sb3IsIGhvdmVyID8gMC45NSA6IDAuNTUpO1xuICAgIGcuc3Ryb2tlUm91bmRlZFJlY3QoLTEwOCwgLTcyLCAyMTYsIDE0MCwgMTYpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZENvcHlpc3RzKCk6IHZvaWQge1xuICAgIGNvbnN0IGhvbWVzID0gW1xuICAgICAgeyB4OiA2MTUsIHk6IDUyNSB9LFxuICAgICAgeyB4OiA3MjAsIHk6IDU0NSB9LFxuICAgICAgeyB4OiA4MjUsIHk6IDUyNSB9LFxuICAgIF07XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBob21lcy5sZW5ndGg7IGkrKykge1xuICAgICAgY29uc3QgaCA9IGhvbWVzW2ldO1xuICAgICAgY29uc3QgdGV4S2V5ID0gdGhpcy5hbmltcy5leGlzdHMoJ2NvcHlpc3RfaWRsZScpID8gJ2NvcHlpc3RfaWRsZV9fZjAwMCcgOiAnc3ByaXRlX2NvcHlpc3Rfc3RhdGljJztcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZShoLngsIGgueSwgdGV4S2V5KTtcbiAgICAgIHNwcml0ZS5zZXREZXB0aChoLnkpO1xuICAgICAgdGhpcy5wbGF5RW50aXR5QW5pbShzcHJpdGUsICdjb3B5aXN0X2lkbGUnLCAnc3ByaXRlX2NvcHlpc3Rfc3RhdGljJyk7XG5cbiAgICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGQuY29udGFpbmVyKGgueCwgaC55IC0gNzgpLnNldERlcHRoKGgueSArIDIwKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIGNvbnN0IHNjcm9sbEljb24gPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnc3ByaXRlX3Njcm9sbCcpLnNldFNjYWxlKDAuMTgpO1xuICAgICAgYmFkZ2UuYWRkKHNjcm9sbEljb24pO1xuXG4gICAgICB0aGlzLmNvcHlpc3RzLnB1c2goe1xuICAgICAgICBpZDogaSxcbiAgICAgICAgc3RhdGU6ICdpZGxlJyxcbiAgICAgICAgaG9tZVg6IGgueCxcbiAgICAgICAgaG9tZVk6IGgueSxcbiAgICAgICAgdGFyZ2V0U2hpcElkOiBudWxsLFxuICAgICAgICBjYXJyeWluZzogbnVsbCxcbiAgICAgICAgY29weVRpbWVyOiAwLFxuICAgICAgICBzcHJpdGUsXG4gICAgICAgIGJhZGdlLFxuICAgICAgICBjdXJyZW50QW5pbTogJ2NvcHlpc3RfaWRsZScsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkUGxheWVyKCk6IHZvaWQge1xuICAgIGNvbnN0IHRleEtleSA9IHRoaXMuYW5pbXMuZXhpc3RzKCdhcmNoaXZpc3RfaWRsZScpID8gJ2FyY2hpdmlzdF9pZGxlX19mMDAwJyA6ICdzcHJpdGVfYXJjaGl2aXN0X3N0YXRpYyc7XG4gICAgdGhpcy5wbGF5ZXJTcHJpdGUgPSB0aGlzLmFkZC5zcHJpdGUoUk9UVU5EQV9YLCBST1RVTkRBX1ksIHRleEtleSk7XG4gICAgdGhpcy5wbGF5ZXJTcHJpdGUuc2V0RGVwdGgoUk9UVU5EQV9ZKTtcbiAgICB0aGlzLnBsYXlFbnRpdHlBbmltKHRoaXMucGxheWVyU3ByaXRlLCAnYXJjaGl2aXN0X2lkbGUnLCAnc3ByaXRlX2FyY2hpdmlzdF9zdGF0aWMnKTtcblxuICAgIHRoaXMucGxheWVyQ2FycmllZEJhZGdlID0gdGhpcy5hZGQuY29udGFpbmVyKFJPVFVOREFfWCwgUk9UVU5EQV9ZIC0gOTYpLnNldERlcHRoKDkwMCkuc2V0VmlzaWJsZShmYWxzZSk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hQbGF5ZXJCYWRnZSgpOiB2b2lkIHtcbiAgICB0aGlzLnBsYXllckNhcnJpZWRCYWRnZS5yZW1vdmVBbGwodHJ1ZSk7XG4gICAgaWYgKCF0aGlzLnBsYXllckNhcnJpZWRTY3JvbGwpIHtcbiAgICAgIHRoaXMucGxheWVyQ2FycmllZEJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzID0gdGhpcy5wbGF5ZXJDYXJyaWVkU2Nyb2xsO1xuICAgIGNvbnN0IHJlZyA9IFJFR0lPTlNbcy5yZWdpb25dO1xuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBiZy5maWxsU3R5bGUocy5pc0ZvcmdlcnkgPyAweDZiMWQxZCA6IDB4MTYyNDNiLCAwLjk0KTtcbiAgICBiZy5maWxsUm91bmRlZFJlY3QoLTY0LCAtMjIsIDEyOCwgMzYsIDgpO1xuICAgIGJnLmxpbmVTdHlsZSgyLCBzLmlzRm9yZ2VyeSA/IDB4ZTg0YzNkIDogcmVnLmNvbG9yLCAxKTtcbiAgICBiZy5zdHJva2VSb3VuZGVkUmVjdCgtNjQsIC0yMiwgMTI4LCAzNiwgOCk7XG5cbiAgICBjb25zdCBpY29uID0gdGhpcy5hZGQuaW1hZ2UoLTQyLCAtNCwgJ3Nwcml0ZV9zY3JvbGwnKS5zZXRTY2FsZSgwLjE2KTtcbiAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoOCwgLTQsIGAke3JlZy5zaG9ydE5hbWV9XFxuJHtnZXRXaW5nRGVmKHMuc3ViamVjdCkuc2hvcnROYW1lfWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTFweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmOGYxZGYnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIGxpbmVTcGFjaW5nOiAtMixcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLnBsYXllckNhcnJpZWRCYWRnZS5hZGQoW2JnLCBpY29uLCB0eHRdKTtcbiAgICB0aGlzLnBsYXllckNhcnJpZWRCYWRnZS5zZXRWaXNpYmxlKHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzZXR1cElucHV0KCk6IHZvaWQge1xuICAgIGNvbnN0IGtiID0gdGhpcy5pbnB1dC5rZXlib2FyZDtcbiAgICBpZiAoa2IpIHtcbiAgICAgIHRoaXMuY3Vyc29ycyA9IGtiLmNyZWF0ZUN1cnNvcktleXMoKTtcbiAgICAgIHRoaXMua2V5VyA9IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVyk7XG4gICAgICB0aGlzLmtleUEgPSBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkEpO1xuICAgICAgdGhpcy5rZXlTID0ga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5TKTtcbiAgICAgIHRoaXMua2V5RCA9IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRCk7XG4gICAgICB0aGlzLmtleUUgPSBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkUpO1xuICAgICAgdGhpcy5rZXlTcGFjZSA9IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU1BBQ0UpO1xuICAgICAgdGhpcy5rZXlMID0ga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5MKTtcblxuICAgICAgdGhpcy5rZXlMLm9uKCdkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5tb2RhbFBhdXNlZCkge1xuICAgICAgICAgIHRoaXMuaG9zdFB1YmxpY0xlY3R1cmUoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG5cbiAgICAgIGNvbnN0IGhhbmRsZUludGVyYWN0ID0gKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5tb2RhbFBhdXNlZCkge1xuICAgICAgICAgIHRoaXMuaW50ZXJhY3ROZWFyYnkoKTtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHRoaXMua2V5RS5vbignZG93bicsIGhhbmRsZUludGVyYWN0KTtcbiAgICAgIHRoaXMua2V5U3BhY2Uub24oJ2Rvd24nLCBoYW5kbGVJbnRlcmFjdCk7XG4gICAgfVxuXG4gICAgLy8gRmxvb3IgY2xpY2stdG8tbW92ZVxuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyLCBjdXJyZW50bHlPdmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuR2FtZU9iamVjdFtdKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW4gIT09ICdwbGF5aW5nJyB8fCB0aGlzLm1vZGFsUGF1c2VkKSByZXR1cm47XG4gICAgICB0aGlzLmNhbGxiYWNrcy5hdWRpby51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgaWYgKGN1cnJlbnRseU92ZXIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIGNvbnN0IHd4ID0gUGhhc2VyLk1hdGguQ2xhbXAocG9pbnRlci53b3JsZFgsIDExMCwgV09STERfV0lEVEggLSAxMTApO1xuICAgICAgICBjb25zdCB3eSA9IFBoYXNlci5NYXRoLkNsYW1wKHBvaW50ZXIud29ybGRZLCAxMjAsIDYxMCk7XG4gICAgICAgIHRoaXMucGxheWVyTW92ZVRhcmdldCA9IHsgeDogd3gsIHk6IHd5IH07XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICAvLyBHbG9iYWwgZHJhZyB0cmFja2luZyBmb3Igc2Nyb2xsc1xuICAgIHRoaXMuaW5wdXQub24oJ3BvaW50ZXJtb3ZlJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAodGhpcy5kcmFnZ2luZ1Njcm9sbCAmJiB0aGlzLmRyYWdHaG9zdCkge1xuICAgICAgICB0aGlzLmRyYWdHaG9zdC5zZXRQb3NpdGlvbihwb2ludGVyLndvcmxkWCwgcG9pbnRlci53b3JsZFkpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgdGhpcy5pbnB1dC5vbigncG9pbnRlcnVwJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuZHJhZ2dpbmdTY3JvbGwpIHJldHVybjtcbiAgICAgIGNvbnN0IHsgc2Nyb2xsLCBmcm9tV2luZyB9ID0gdGhpcy5kcmFnZ2luZ1Njcm9sbDtcbiAgICAgIHRoaXMuZHJhZ2dpbmdTY3JvbGwgPSBudWxsO1xuICAgICAgaWYgKHRoaXMuZHJhZ0dob3N0KSB7XG4gICAgICAgIHRoaXMuZHJhZ0dob3N0LmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5kcmFnR2hvc3QgPSBudWxsO1xuICAgICAgfVxuXG4gICAgICAvLyBDaGVjayBkcm9wIG9uIEJyYXppZXJcbiAgICAgIGlmIChQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHBvaW50ZXIud29ybGRYLCBwb2ludGVyLndvcmxkWSwgQlJBWklFUl9YLCBCUkFaSUVSX1kpIDwgNjIpIHtcbiAgICAgICAgdGhpcy5yZW1vdmVTY3JvbGxGcm9tT3JpZ2luKHNjcm9sbCwgZnJvbVdpbmcpO1xuICAgICAgICB0aGlzLmRpc2NhcmRTY3JvbGwoc2Nyb2xsKTtcbiAgICAgICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cblxuICAgICAgLy8gQ2hlY2sgZHJvcCBvbiBhbnkgU3ViamVjdCBXaW5nXG4gICAgICBmb3IgKGNvbnN0IHdpbmcgb2YgdGhpcy53aW5ncy52YWx1ZXMoKSkge1xuICAgICAgICBpZiAoXG4gICAgICAgICAgTWF0aC5hYnMocG9pbnRlci53b3JsZFggLSB3aW5nLmRlZi54KSA8IDExOCAmJlxuICAgICAgICAgIE1hdGguYWJzKHBvaW50ZXIud29ybGRZIC0gd2luZy5kZWYueSkgPCA5MlxuICAgICAgICApIHtcbiAgICAgICAgICBpZiAoZnJvbVdpbmcgIT09IHdpbmcuZGVmLmlkKSB7XG4gICAgICAgICAgICB0aGlzLnJlbW92ZVNjcm9sbEZyb21PcmlnaW4oc2Nyb2xsLCBmcm9tV2luZyk7XG4gICAgICAgICAgICB0aGlzLmZpbGVTY3JvbGxJbldpbmcoc2Nyb2xsLCB3aW5nLmRlZi5pZCk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuXG4gICAgICAvLyBPdGhlcndpc2UgdHJlYXQgYXMgY2xpY2stdG8tcGlja3VwIG9udG8gQXJjaGl2aXN0XG4gICAgICBpZiAoIWZyb21XaW5nICYmICF0aGlzLnBsYXllckNhcnJpZWRTY3JvbGwpIHtcbiAgICAgICAgdGhpcy5yZW1vdmVTY3JvbGxGcm9tT3JpZ2luKHNjcm9sbCwgdW5kZWZpbmVkKTtcbiAgICAgICAgdGhpcy5wbGF5ZXJDYXJyaWVkU2Nyb2xsID0gc2Nyb2xsO1xuICAgICAgICBzY3JvbGwubG9jYXRpb24gPSAncGxheWVyJztcbiAgICAgICAgdGhpcy5jYWxsYmFja3MuYXVkaW8ucGxheSgnc2Nyb2xsJywgMC42NSk7XG4gICAgICAgIHRoaXMucmVmcmVzaFBsYXllckJhZGdlKCk7XG4gICAgICAgIHRoaXMuaGludFRleHQgPSBgQ2FycnlpbmcgJHtSRUdJT05TW3Njcm9sbC5yZWdpb25dLnNob3J0TmFtZX0gKCR7Z2V0V2luZ0RlZihzY3JvbGwuc3ViamVjdCkuc2hvcnROYW1lfSkuIENsaWNrIGEgU3ViamVjdCBXaW5nIG9yIEJ1cm4gRmFrZSFgO1xuICAgICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVtb3ZlU2Nyb2xsRnJvbU9yaWdpbihzY3JvbGw6IFNjcm9sbEluc3RhbmNlLCBmcm9tV2luZz86IFN1YmplY3RJZCk6IHZvaWQge1xuICAgIGlmIChmcm9tV2luZykge1xuICAgICAgY29uc3QgdyA9IHRoaXMud2luZ3MuZ2V0KGZyb21XaW5nKTtcbiAgICAgIGlmICh3KSB7XG4gICAgICAgIHcuc2Nyb2xscyA9IHcuc2Nyb2xscy5maWx0ZXIoKHMpID0+IHMuaWQgIT09IHNjcm9sbC5pZCk7XG4gICAgICAgIHRoaXMucmVmcmVzaFdpbmdTbG90cyhmcm9tV2luZyk7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZGVza1Njcm9sbHMgPSB0aGlzLmRlc2tTY3JvbGxzLmZpbHRlcigocykgPT4gcy5pZCAhPT0gc2Nyb2xsLmlkKTtcbiAgICAgIHRoaXMucmVmcmVzaERlc2tTY3JvbGxzKCk7XG4gICAgfVxuICB9XG5cbiAgLy8gUHVibGljIGxpZmVjeWNsZSBBUElcbiAgc3RhcnROZXdHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgdGhpcy5jYWxsYmFja3MuYXVkaW8ucGxheSgnY2xpY2snLCAwLjcpO1xuICAgIGlmICghdGhpcy5zY2VuZVJlYWR5KSB7XG4gICAgICB0aGlzLnBlbmRpbmdTdGFydCA9IHRydWU7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0aGlzLnNjcmVlbiA9PT0gJ2dhbWVvdmVyJykge1xuICAgICAgdGhpcy5wZW5kaW5nU3RhcnQgPSB0cnVlO1xuICAgICAgdGhpcy5zY2VuZS5yZXN0YXJ0KCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMuYmVnaW5QbGF5KCk7XG4gIH1cblxuICBwcml2YXRlIGJlZ2luUGxheSgpOiB2b2lkIHtcbiAgICB0aGlzLnNjcmVlbiA9ICdwbGF5aW5nJztcbiAgICB0aGlzLm1vZGFsUGF1c2VkID0gZmFsc2U7XG4gICAgdGhpcy5wYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnByZXNzdXJlID0gMTA7XG4gICAgdGhpcy5wcmVzdGlnZSA9IDA7XG4gICAgdGhpcy5icmVha3Rocm91Z2hzVW5sb2NrZWQgPSBbXTtcbiAgICB0aGlzLndpbGRjYXJkc1VubG9ja2VkID0gMDtcbiAgICB0aGlzLmZvcmdlcmllc0RlYnVua2VkID0gMDtcbiAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICB0aGlzLmVuZGxlc3NNb2RlID0gZmFsc2U7XG4gICAgdGhpcy5sZWN0dXJlQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuc2hpcFNwYXduVGltZXIgPSAyLjU7XG4gICAgdGhpcy5oaW50VGV4dCA9ICdDbGljayBhIGRvY2tlZCBzaGlwIHRvIHNlbmQgYSBjb3B5aXN0LCB0aGVuIGNhcnJ5IG9yIGRyYWcgc2Nyb2xscyB0byB0aGUgU3ViamVjdCBXaW5ncyEnO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgY29udGludWVFbmRsZXNzKCk6IHZvaWQge1xuICAgIHRoaXMuZW5kbGVzc01vZGUgPSB0cnVlO1xuICAgIHRoaXMuc2NyZWVuID0gJ3BsYXlpbmcnO1xuICAgIHRoaXMubW9kYWxQYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnByZXNzdXJlID0gTWF0aC5taW4odGhpcy5wcmVzc3VyZSwgMzApO1xuICAgIHRoaXMuaGludFRleHQgPSAnRW5kbGVzcyBDdXJhdGlvbiBNb2RlISBDaGFzZSBXaWxkY2FyZCBCcmVha3Rocm91Z2hzIGFuZCBuZXcgUHJlc3RpZ2UgcmVjb3JkcyEnO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgc2V0TW9kYWxQYXVzZWQob3BlbjogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMubW9kYWxQYXVzZWQgPSBvcGVuO1xuICB9XG5cbiAgc2V0UGF1c2VkKHA6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBhdXNlZCA9IHA7XG4gIH1cblxuICAvLyBEZXRlcm1pbmlzdGljIHN0ZXAgZm9yIGJvdGggUGhhc2VyIHVwZGF0ZSBhbmQgd2luZG93LmdhbWUuc2ltKHNlY29uZHMpXG4gIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZHQgPSBNYXRoLm1pbihkZWx0YSAvIDEwMDAsIDAuMDUpO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgc2ltKHNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHN0ZXAgPSAxIC8gNjA7XG4gICAgbGV0IHJlbSA9IE1hdGgubWF4KDAsIHNlY29uZHMpO1xuICAgIHdoaWxlIChyZW0gPiAwLjAwMDEpIHtcbiAgICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oc3RlcCwgcmVtKTtcbiAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgICAgcmVtIC09IGR0O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RlcFNpbXVsYXRpb24oZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZFRpbWUgKz0gZHQ7XG4gICAgdGhpcy5yZW5kZXJBbWJpZW50RWZmZWN0cyhkdCk7XG4gICAgdGhpcy5yZW5kZXJCZWFtcyhkdCk7XG5cbiAgICBpZiAodGhpcy5wYXVzZWQgfHwgdGhpcy5tb2RhbFBhdXNlZCkgcmV0dXJuO1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICAvLyBHZW50bHkgYW5pbWF0ZSBkb2NrZWQgc2hpcHMgb24gdGl0bGUgc2NyZWVuXG4gICAgICB0aGlzLnVwZGF0ZVNoaXBzKGR0LCBmYWxzZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQ29vbGRvd25zXG4gICAgaWYgKHRoaXMubGVjdHVyZUNvb2xkb3duID4gMCkge1xuICAgICAgdGhpcy5sZWN0dXJlQ29vbGRvd24gPSBNYXRoLm1heCgwLCB0aGlzLmxlY3R1cmVDb29sZG93biAtIGR0KTtcbiAgICB9XG5cbiAgICAvLyBQbGF5ZXIgbW92ZW1lbnRcbiAgICB0aGlzLnVwZGF0ZVBsYXllcihkdCk7XG5cbiAgICAvLyBDb3B5aXN0c1xuICAgIHRoaXMudXBkYXRlQ29weWlzdHMoZHQpO1xuXG4gICAgLy8gTWVyY2hhbnQgc2hpcHNcbiAgICB0aGlzLnVwZGF0ZVNoaXBzKGR0LCB0cnVlKTtcblxuICAgIC8vIFNoaXAgc3Bhd25pbmdcbiAgICB0aGlzLnNoaXBTcGF3blRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLnNoaXBTcGF3blRpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMuc3Bhd25TbWFydFNoaXAoKTtcbiAgICAgIHRoaXMuc2hpcFNwYXduVGltZXIgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oNS4yLCA3LjYpO1xuICAgIH1cblxuICAgIC8vIEZvcmdlZCB0ZXh0cyBpbiBsaWJyYXJ5IHNsb3dseSByYWlzZSBwb2xpdGljYWwgcHJlc3N1cmVcbiAgICBjb25zdCBmb3JnZXJpZXMgPSB0aGlzLmNvdW50Rm9yZ2VyaWVzSW5MaWJyYXJ5KCk7XG4gICAgaWYgKGZvcmdlcmllcyA+IDApIHtcbiAgICAgIHRoaXMuYWRkUHJlc3N1cmUoZm9yZ2VyaWVzICogMS40NSAqIGR0KTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZGVza1Njcm9sbHMubGVuZ3RoID49IDUpIHtcbiAgICAgIC8vIERlc2sgb3ZlcmZsb3dpbmcgc2xvd2x5IGFkZHMgbWlsZCBwcmVzc3VyZVxuICAgICAgdGhpcy5hZGRQcmVzc3VyZSgwLjkgKiBkdCk7XG4gICAgfVxuXG4gICAgLy8gUGVyaW9kaWMgSFVEIHJlZnJlc2hcbiAgICB0aGlzLmh1ZFN5bmNUaW1lciArPSBkdDtcbiAgICBpZiAodGhpcy5odWRTeW5jVGltZXIgPj0gMC4xNSkge1xuICAgICAgdGhpcy5odWRTeW5jVGltZXIgPSAwO1xuICAgICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVQbGF5ZXIoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICh0aGlzLnBsYXllckFjdGlvblRpbWVyID4gMCkge1xuICAgICAgdGhpcy5wbGF5ZXJBY3Rpb25UaW1lciA9IE1hdGgubWF4KDAsIHRoaXMucGxheWVyQWN0aW9uVGltZXIgLSBkdCk7XG4gICAgICBpZiAodGhpcy5wbGF5ZXJBY3Rpb25UaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMucGxheUVudGl0eUFuaW0odGhpcy5wbGF5ZXJTcHJpdGUsICdhcmNoaXZpc3RfaWRsZScsICdzcHJpdGVfYXJjaGl2aXN0X3N0YXRpYycpO1xuICAgICAgfVxuICAgICAgdGhpcy5wbGF5ZXJDYXJyaWVkQmFkZ2Uuc2V0UG9zaXRpb24odGhpcy5wbGF5ZXJTcHJpdGUueCwgdGhpcy5wbGF5ZXJTcHJpdGUueSAtIDk2KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBsZXQgdnggPSAwO1xuICAgIGxldCB2eSA9IDA7XG5cbiAgICBpZiAodGhpcy5jdXJzb3JzPy5sZWZ0LmlzRG93biB8fCB0aGlzLmtleUE/LmlzRG93bikgdnggLT0gMTtcbiAgICBpZiAodGhpcy5jdXJzb3JzPy5yaWdodC5pc0Rvd24gfHwgdGhpcy5rZXlEPy5pc0Rvd24pIHZ4ICs9IDE7XG4gICAgaWYgKHRoaXMuY3Vyc29ycz8udXAuaXNEb3duIHx8IHRoaXMua2V5Vz8uaXNEb3duKSB2eSAtPSAxO1xuICAgIGlmICh0aGlzLmN1cnNvcnM/LmRvd24uaXNEb3duIHx8IHRoaXMua2V5Uz8uaXNEb3duKSB2eSArPSAxO1xuXG4gICAgLy8gSGFyZHdhcmUgZ2FtZXBhZCBzdXBwb3J0XG4gICAgY29uc3QgcGFkcyA9IG5hdmlnYXRvci5nZXRHYW1lcGFkcz8uKCk7XG4gICAgaWYgKHBhZHMgJiYgcGFkc1swXSkge1xuICAgICAgY29uc3QgZ3ggPSBwYWRzWzBdLmF4ZXNbMF0gfHwgMDtcbiAgICAgIGNvbnN0IGd5ID0gcGFkc1swXS5heGVzWzFdIHx8IDA7XG4gICAgICBpZiAoTWF0aC5hYnMoZ3gpID4gMC4yKSB2eCArPSBneDtcbiAgICAgIGlmIChNYXRoLmFicyhneSkgPiAwLjIpIHZ5ICs9IGd5O1xuICAgIH1cblxuICAgIGlmIChNYXRoLmFicyh2eCkgPiAwLjA1IHx8IE1hdGguYWJzKHZ5KSA+IDAuMDUpIHtcbiAgICAgIHRoaXMucGxheWVyTW92ZVRhcmdldCA9IG51bGw7XG4gICAgICBjb25zdCBsZW4gPSBNYXRoLmh5cG90KHZ4LCB2eSk7XG4gICAgICB2eCA9ICh2eCAvIGxlbikgKiBBUkNISVZJU1RfU1BFRUQ7XG4gICAgICB2eSA9ICh2eSAvIGxlbikgKiBBUkNISVZJU1RfU1BFRUQ7XG4gICAgfSBlbHNlIGlmICh0aGlzLnBsYXllck1vdmVUYXJnZXQpIHtcbiAgICAgIGNvbnN0IGR4ID0gdGhpcy5wbGF5ZXJNb3ZlVGFyZ2V0LnggLSB0aGlzLnBsYXllclNwcml0ZS54O1xuICAgICAgY29uc3QgZHkgPSB0aGlzLnBsYXllck1vdmVUYXJnZXQueSAtIHRoaXMucGxheWVyU3ByaXRlLnk7XG4gICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgaWYgKGRpc3QgPiAxMCkge1xuICAgICAgICB2eCA9IChkeCAvIGRpc3QpICogQVJDSElWSVNUX1NQRUVEO1xuICAgICAgICB2eSA9IChkeSAvIGRpc3QpICogQVJDSElWSVNUX1NQRUVEO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5wbGF5ZXJNb3ZlVGFyZ2V0ID0gbnVsbDtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCBzcGVlZCA9IE1hdGguaHlwb3QodngsIHZ5KTtcbiAgICBpZiAoc3BlZWQgPiA4KSB7XG4gICAgICB0aGlzLnBsYXllclNwcml0ZS54ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wbGF5ZXJTcHJpdGUueCArIHZ4ICogZHQsIDkwLCBXT1JMRF9XSURUSCAtIDkwKTtcbiAgICAgIHRoaXMucGxheWVyU3ByaXRlLnkgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnBsYXllclNwcml0ZS55ICsgdnkgKiBkdCwgMTE1LCA2MTUpO1xuICAgICAgdGhpcy5wbGF5ZXJTcHJpdGUuc2V0RGVwdGgoTWF0aC5mbG9vcih0aGlzLnBsYXllclNwcml0ZS55KSk7XG4gICAgICBpZiAodnggPCAtMTApIHRoaXMucGxheWVyRmFjaW5nTGVmdCA9IHRydWU7XG4gICAgICBlbHNlIGlmICh2eCA+IDEwKSB0aGlzLnBsYXllckZhY2luZ0xlZnQgPSBmYWxzZTtcbiAgICAgIHRoaXMucGxheWVyU3ByaXRlLnNldEZsaXBYKHRoaXMucGxheWVyRmFjaW5nTGVmdCk7XG4gICAgICB0aGlzLnBsYXlFbnRpdHlBbmltKHRoaXMucGxheWVyU3ByaXRlLCAnYXJjaGl2aXN0X3dhbGsnLCAnc3ByaXRlX2FyY2hpdmlzdF9zdGF0aWMnLCBzcGVlZCwgOTYpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnBsYXlFbnRpdHlBbmltKHRoaXMucGxheWVyU3ByaXRlLCAnYXJjaGl2aXN0X2lkbGUnLCAnc3ByaXRlX2FyY2hpdmlzdF9zdGF0aWMnKTtcbiAgICB9XG5cbiAgICB0aGlzLnBsYXllckNhcnJpZWRCYWRnZS5zZXRQb3NpdGlvbih0aGlzLnBsYXllclNwcml0ZS54LCB0aGlzLnBsYXllclNwcml0ZS55IC0gOTYpO1xuICB9XG5cbiAgcHJpdmF0ZSBpbnRlcmFjdE5lYXJieSgpOiB2b2lkIHtcbiAgICBjb25zdCBweCA9IHRoaXMucGxheWVyU3ByaXRlLng7XG4gICAgY29uc3QgcHkgPSB0aGlzLnBsYXllclNwcml0ZS55O1xuXG4gICAgLy8gMS4gSWYgY2Fycnlpbmcgc2Nyb2xsIGFuZCBuZWFyIGEgd2luZywgZmlsZSBpdFxuICAgIGlmICh0aGlzLnBsYXllckNhcnJpZWRTY3JvbGwpIHtcbiAgICAgIGZvciAoY29uc3Qgd2luZyBvZiB0aGlzLndpbmdzLnZhbHVlcygpKSB7XG4gICAgICAgIGlmIChQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHB4LCBweSwgd2luZy5kZWYueCwgd2luZy5kZWYueSkgPCAxNjUpIHtcbiAgICAgICAgICBjb25zdCBzID0gdGhpcy5wbGF5ZXJDYXJyaWVkU2Nyb2xsO1xuICAgICAgICAgIHRoaXMucGxheWVyQ2FycmllZFNjcm9sbCA9IG51bGw7XG4gICAgICAgICAgdGhpcy5yZWZyZXNoUGxheWVyQmFkZ2UoKTtcbiAgICAgICAgICB0aGlzLmZpbGVTY3JvbGxJbldpbmcocywgd2luZy5kZWYuaWQpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgaWYgKFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4ocHgsIHB5LCBCUkFaSUVSX1gsIEJSQVpJRVJfWSkgPCAxMTApIHtcbiAgICAgICAgY29uc3QgcyA9IHRoaXMucGxheWVyQ2FycmllZFNjcm9sbDtcbiAgICAgICAgdGhpcy5wbGF5ZXJDYXJyaWVkU2Nyb2xsID0gbnVsbDtcbiAgICAgICAgdGhpcy5yZWZyZXNoUGxheWVyQmFkZ2UoKTtcbiAgICAgICAgdGhpcy5kaXNjYXJkU2Nyb2xsKHMpO1xuICAgICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyAyLiBJZiBuZWFyIHJlY2VpdmluZyBkZXNrIGFuZCBkZXNrIGhhcyBzY3JvbGxzLCBwaWNrIHVwIGZpcnN0XG4gICAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2VlbihweCwgcHksIERFU0tfWCwgREVTS19ZKSA8IDE1MCAmJiB0aGlzLmRlc2tTY3JvbGxzLmxlbmd0aCA+IDApIHtcbiAgICAgICAgY29uc3QgcyA9IHRoaXMuZGVza1Njcm9sbHMuc2hpZnQoKSE7XG4gICAgICAgIHRoaXMucGxheWVyQ2FycmllZFNjcm9sbCA9IHM7XG4gICAgICAgIHMubG9jYXRpb24gPSAncGxheWVyJztcbiAgICAgICAgdGhpcy5jYWxsYmFja3MuYXVkaW8ucGxheSgnc2Nyb2xsJywgMC42NSk7XG4gICAgICAgIHRoaXMucmVmcmVzaERlc2tTY3JvbGxzKCk7XG4gICAgICAgIHRoaXMucmVmcmVzaFBsYXllckJhZGdlKCk7XG4gICAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gMy4gT3RoZXJ3aXNlIGRpc3BhdGNoIGNvcHlpc3QgdG8gbmVhcmVzdCBkb2NrZWQgc2hpcFxuICAgIGNvbnN0IGRvY2tlZCA9IHRoaXMuc2hpcHMuZmluZCgoc2gpID0+IHNoLnN0YXRlID09PSAnZG9ja2VkJyk7XG4gICAgaWYgKGRvY2tlZCkge1xuICAgICAgdGhpcy5kaXNwYXRjaENvcHlpc3RUb1NoaXAoZG9ja2VkKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduU21hcnRTaGlwKCk6IHZvaWQge1xuICAgIGNvbnN0IG9jY3VwaWVkID0gbmV3IFNldCh0aGlzLnNoaXBzLm1hcCgocykgPT4gcy5iZXJ0aEluZGV4KSk7XG4gICAgY29uc3QgZnJlZUJlcnRocyA9IEJFUlRIUy5maWx0ZXIoKGIpID0+ICFvY2N1cGllZC5oYXMoYi5pbmRleCkpO1xuICAgIGlmIChmcmVlQmVydGhzLmxlbmd0aCA9PT0gMCkgcmV0dXJuO1xuXG4gICAgY29uc3QgYmVydGggPSBQaGFzZXIuVXRpbHMuQXJyYXkuR2V0UmFuZG9tKGZyZWVCZXJ0aHMpO1xuXG4gICAgLy8gQ2hvb3NlIHNjcm9sbCBpbnRlbGxpZ2VudGx5OiB+MjAlIGZvcmdlcnkgKG9uY2UgcHJlc3RpZ2UgPj0gNDApLCBlbHNlIHByaW9yaXRpemUgcmVnaW9ucyBuZWVkZWQgZm9yIHJlbWFpbmluZyBicmVha3Rocm91Z2hzXG4gICAgbGV0IHRlbXBsYXRlOiBTY3JvbGxUZW1wbGF0ZTtcbiAgICBpZiAodGhpcy5wcmVzdGlnZSA+PSA0MCAmJiBNYXRoLnJhbmRvbSgpIDwgMC4yMiAmJiB0aGlzLmNvdW50Rm9yZ2VyaWVzSW5MaWJyYXJ5KCkgPCAyKSB7XG4gICAgICB0ZW1wbGF0ZSA9IFBoYXNlci5VdGlscy5BcnJheS5HZXRSYW5kb20oRk9SR0VEX1NDUk9MTFMpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjb25zdCByZW1haW5pbmcgPSBCUkVBS1RIUk9VR0hTLmZpbHRlcigoYikgPT4gIXRoaXMuYnJlYWt0aHJvdWdoc1VubG9ja2VkLmluY2x1ZGVzKGIuaWQpKTtcbiAgICAgIGlmIChyZW1haW5pbmcubGVuZ3RoID4gMCAmJiBNYXRoLnJhbmRvbSgpIDwgMC43Mikge1xuICAgICAgICBjb25zdCB0YXJnZXRCdCA9IFBoYXNlci5VdGlscy5BcnJheS5HZXRSYW5kb20ocmVtYWluaW5nKTtcbiAgICAgICAgY29uc3Qgd2luZyA9IHRoaXMud2luZ3MuZ2V0KHRhcmdldEJ0LndpbmdJZCk7XG4gICAgICAgIGNvbnN0IGV4aXN0aW5nUmVnaW9ucyA9IG5ldyBTZXQoXG4gICAgICAgICAgKHdpbmc/LnNjcm9sbHMgfHwgW10pLmZpbHRlcigocykgPT4gIXMuaXNGb3JnZXJ5KS5tYXAoKHMpID0+IHMucmVnaW9uKVxuICAgICAgICApO1xuICAgICAgICBjb25zdCBtaXNzaW5nUmVnaW9ucyA9IHRhcmdldEJ0LnJlZ2lvbnMuZmlsdGVyKChyKSA9PiAhZXhpc3RpbmdSZWdpb25zLmhhcyhyKSk7XG4gICAgICAgIGNvbnN0IGRlc2lyZWRSZWdpb24gPVxuICAgICAgICAgIG1pc3NpbmdSZWdpb25zLmxlbmd0aCA+IDBcbiAgICAgICAgICAgID8gUGhhc2VyLlV0aWxzLkFycmF5LkdldFJhbmRvbShtaXNzaW5nUmVnaW9ucylcbiAgICAgICAgICAgIDogUGhhc2VyLlV0aWxzLkFycmF5LkdldFJhbmRvbSh0YXJnZXRCdC5yZWdpb25zKTtcblxuICAgICAgICBjb25zdCBjYW5kaWRhdGVzID0gQVVUSEVOVElDX1NDUk9MTFMuZmlsdGVyKFxuICAgICAgICAgICh0KSA9PiB0LnN1YmplY3QgPT09IHRhcmdldEJ0LndpbmdJZCAmJiB0LnJlZ2lvbiA9PT0gZGVzaXJlZFJlZ2lvblxuICAgICAgICApO1xuICAgICAgICB0ZW1wbGF0ZSA9XG4gICAgICAgICAgY2FuZGlkYXRlcy5sZW5ndGggPiAwXG4gICAgICAgICAgICA/IFBoYXNlci5VdGlscy5BcnJheS5HZXRSYW5kb20oY2FuZGlkYXRlcylcbiAgICAgICAgICAgIDogUGhhc2VyLlV0aWxzLkFycmF5LkdldFJhbmRvbShBVVRIRU5USUNfU0NST0xMUyk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0ZW1wbGF0ZSA9IFBoYXNlci5VdGlscy5BcnJheS5HZXRSYW5kb20oQVVUSEVOVElDX1NDUk9MTFMpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3Bhd25TaGlwKGJlcnRoLmluZGV4LCB0ZW1wbGF0ZSk7XG4gICAgaWYgKHRoaXMuc2NyZWVuID09PSAncGxheWluZycpIHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnBsYXkoJ3NoaXAnLCAwLjQ1KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduU2hpcChiZXJ0aEluZGV4OiBudW1iZXIsIHRlbXBsYXRlOiBTY3JvbGxUZW1wbGF0ZSk6IHZvaWQge1xuICAgIGNvbnN0IGJlcnRoID0gQkVSVEhTW2JlcnRoSW5kZXhdO1xuICAgIGNvbnN0IHNjcm9sbElkID0gYHNjcm9sbF8keysrdGhpcy5zY3JvbGxDb3VudGVyfWA7XG4gICAgY29uc3Qgc2Nyb2xsOiBTY3JvbGxJbnN0YW5jZSA9IHtcbiAgICAgIGlkOiBzY3JvbGxJZCxcbiAgICAgIHRlbXBsYXRlSWQ6IHRlbXBsYXRlLnRlbXBsYXRlSWQsXG4gICAgICB0aXRsZTogdGVtcGxhdGUudGl0bGUsXG4gICAgICBzY2hvbGFyOiB0ZW1wbGF0ZS5zY2hvbGFyLFxuICAgICAgcmVnaW9uOiB0ZW1wbGF0ZS5yZWdpb24sXG4gICAgICBzdWJqZWN0OiB0ZW1wbGF0ZS5zdWJqZWN0LFxuICAgICAgZmFjdDogdGVtcGxhdGUuZmFjdCxcbiAgICAgIGlzRm9yZ2VyeTogdGVtcGxhdGUuaXNGb3JnZXJ5LFxuICAgICAgY2x1ZTogdGVtcGxhdGUuY2x1ZSxcbiAgICAgIGxvY2F0aW9uOiAnc2hpcCcsXG4gICAgfTtcblxuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcihiZXJ0aC54LCBiZXJ0aC53YXRlclkpLnNldERlcHRoKDc1MCk7XG4gICAgY29uc3Qgc2hpcFNwcml0ZSA9IHRoaXMuYWRkLmltYWdlKDAsIDAsICdzcHJpdGVfc2hpcCcpLnNldFNjYWxlKDAuNTUpO1xuICAgIHNoaXBTcHJpdGUuc2V0VGludChSRUdJT05TW3Njcm9sbC5yZWdpb25dLnNhaWxUaW50KTtcblxuICAgIC8vIFJlZ2lvbiAmIHN1YmplY3QgYmFubmVyXG4gICAgY29uc3QgcmVnID0gUkVHSU9OU1tzY3JvbGwucmVnaW9uXTtcbiAgICBjb25zdCBiYW5uZXIgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGJhbm5lci5maWxsU3R5bGUoMHgxMzIwMzYsIDAuOTIpO1xuICAgIGJhbm5lci5maWxsUm91bmRlZFJlY3QoLTY0LCAtNzQsIDEyOCwgMzYsIDgpO1xuICAgIGJhbm5lci5saW5lU3R5bGUoMiwgcmVnLmNvbG9yLCAxKTtcbiAgICBiYW5uZXIuc3Ryb2tlUm91bmRlZFJlY3QoLTY0LCAtNzQsIDEyOCwgMzYsIDgpO1xuXG4gICAgY29uc3QgbGJsID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC01NiwgYCR7cmVnLnNob3J0TmFtZX1cXG4ke2dldFdpbmdEZWYoc2Nyb2xsLnN1YmplY3QpLnNob3J0TmFtZX1gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExLjVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmOGYxZGYnLFxuICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIGxpbmVTcGFjaW5nOiAtMixcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBwYXRpZW5jZUFyYyA9IHRoaXMuYWRkLmdyYXBoaWNzKCk7XG5cbiAgICBjb25zdCBoaXQgPSB0aGlzLmFkZC56b25lKDAsIC0xMCwgMTQ1LCAxMzApLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjb250YWluZXIuYWRkKFtzaGlwU3ByaXRlLCBiYW5uZXIsIGxibCwgcGF0aWVuY2VBcmMsIGhpdF0pO1xuXG4gICAgY29uc3QgZW50aXR5OiBTaGlwRW50aXR5ID0ge1xuICAgICAgaWQ6IGBzaGlwXyR7dGhpcy5zY3JvbGxDb3VudGVyfWAsXG4gICAgICBiZXJ0aEluZGV4LFxuICAgICAgc2Nyb2xsLFxuICAgICAgc3RhdGU6ICdhcnJpdmluZycsXG4gICAgICBwYXRpZW5jZTogMjYsXG4gICAgICBtYXhQYXRpZW5jZTogMjYsXG4gICAgICBjb250YWluZXIsXG4gICAgICBzaGlwU3ByaXRlLFxuICAgICAgcGF0aWVuY2VBcmMsXG4gICAgICBib2JQaGFzZTogTWF0aC5yYW5kb20oKSAqIE1hdGguUEkgKiAyLFxuICAgIH07XG5cbiAgICBoaXQub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgc2hpcFNwcml0ZS5zZXRTY2FsZSgwLjU5KTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uVG9vbHRpcCh7XG4gICAgICAgIHRpdGxlOiBgTWVyY2hhbnQgU2hpcCBmcm9tICR7cmVnLm9yaWdpblBvcnR9YCxcbiAgICAgICAgcmVnaW9uOiBzY3JvbGwucmVnaW9uLFxuICAgICAgICBib2R5OiBgQ2FyZ286IFwiJHtzY3JvbGwudGl0bGV9XCIgKCR7Z2V0V2luZ0RlZihzY3JvbGwuc3ViamVjdCkubmFtZX0pLiBDbGljayB0byBkaXNwYXRjaCBhIGNvcHlpc3QhYCxcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgaGl0Lm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgc2hpcFNwcml0ZS5zZXRTY2FsZSgwLjU1KTtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLm9uVG9vbHRpcChudWxsKTtcbiAgICB9KTtcblxuICAgIGhpdC5vbigncG9pbnRlcmRvd24nLCAocG9pbnRlcjogUGhhc2VyLklucHV0LlBvaW50ZXIpID0+IHtcbiAgICAgIHBvaW50ZXIuZXZlbnQ/LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgICAgaWYgKHRoaXMuc2NyZWVuICE9PSAncGxheWluZycgfHwgdGhpcy5tb2RhbFBhdXNlZCkgcmV0dXJuO1xuICAgICAgdGhpcy5jYWxsYmFja3MuYXVkaW8udW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIHRoaXMuZGlzcGF0Y2hDb3B5aXN0VG9TaGlwKGVudGl0eSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnNoaXBzLnB1c2goZW50aXR5KTtcbiAgfVxuXG4gIHByaXZhdGUgZGlzcGF0Y2hDb3B5aXN0VG9TaGlwKHNoaXA6IFNoaXBFbnRpdHkpOiB2b2lkIHtcbiAgICBpZiAoc2hpcC5zdGF0ZSAhPT0gJ2RvY2tlZCcpIHJldHVybjtcbiAgICBpZiAodGhpcy5kZXNrU2Nyb2xscy5sZW5ndGggPj0gNikge1xuICAgICAgdGhpcy5jYWxsYmFja3MuYXVkaW8ucGxheSgnd2FybmluZycsIDAuNik7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KERFU0tfWCwgREVTS19ZIC0gNTAsICdSZWNlaXZpbmcgRGVzayBGdWxsIScsICcjZmY3NjU5Jyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgZnJlZSA9IHRoaXMuY29weWlzdHMuZmluZCgoYykgPT4gYy5zdGF0ZSA9PT0gJ2lkbGUnKTtcbiAgICBpZiAoIWZyZWUpIHtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnBsYXkoJ3dhcm5pbmcnLCAwLjU1KTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoc2hpcC5jb250YWluZXIueCwgc2hpcC5jb250YWluZXIueSAtIDYwLCAnQWxsIENvcHlpc3RzIEJ1c3khJywgJyNmZmQwNmInKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBzaGlwLnN0YXRlID0gJ2luc3BlY3RpbmcnO1xuICAgIGZyZWUuc3RhdGUgPSAndG9fc2hpcCc7XG4gICAgZnJlZS50YXJnZXRTaGlwSWQgPSBzaGlwLmlkO1xuICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnBsYXkoJ2Rpc3BhdGNoJywgMC42OCk7XG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChmcmVlLnNwcml0ZS54LCBmcmVlLnNwcml0ZS55IC0gNzUsICdEaXNwYXRjaGluZyEnLCAnI2Y3ZDI3MycpO1xuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTaGlwcyhkdDogbnVtYmVyLCB0aWNrUGF0aWVuY2U6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gdGhpcy5zaGlwcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3Qgc2ggPSB0aGlzLnNoaXBzW2ldO1xuICAgICAgY29uc3QgYmVydGggPSBCRVJUSFNbc2guYmVydGhJbmRleF07XG4gICAgICBzaC5ib2JQaGFzZSArPSBkdCAqIDIuNDtcblxuICAgICAgaWYgKHNoLnN0YXRlID09PSAnYXJyaXZpbmcnKSB7XG4gICAgICAgIHNoLmNvbnRhaW5lci55ID0gUGhhc2VyLk1hdGguTGluZWFyKHNoLmNvbnRhaW5lci55LCBiZXJ0aC5kb2NrWSwgTWF0aC5taW4oMSwgZHQgKiAzLjIpKTtcbiAgICAgICAgaWYgKE1hdGguYWJzKHNoLmNvbnRhaW5lci55IC0gYmVydGguZG9ja1kpIDwgMykge1xuICAgICAgICAgIHNoLmNvbnRhaW5lci55ID0gYmVydGguZG9ja1k7XG4gICAgICAgICAgc2guc3RhdGUgPSAnZG9ja2VkJztcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChzaC5zdGF0ZSA9PT0gJ2RvY2tlZCcgfHwgc2guc3RhdGUgPT09ICdpbnNwZWN0aW5nJykge1xuICAgICAgICBzaC5jb250YWluZXIueSA9IGJlcnRoLmRvY2tZICsgTWF0aC5zaW4oc2guYm9iUGhhc2UpICogMy41O1xuICAgICAgICBpZiAodGlja1BhdGllbmNlICYmIHNoLnN0YXRlID09PSAnZG9ja2VkJykge1xuICAgICAgICAgIHNoLnBhdGllbmNlIC09IGR0O1xuICAgICAgICAgIGlmIChzaC5wYXRpZW5jZSA8PSAwKSB7XG4gICAgICAgICAgICBzaC5zdGF0ZSA9ICdkZXBhcnRpbmcnO1xuICAgICAgICAgICAgdGhpcy5hZGRQcmVzc3VyZSgxMSk7XG4gICAgICAgICAgICB0aGlzLmNhbGxiYWNrcy5hdWRpby5wbGF5KCd3YXJuaW5nJywgMC42NSk7XG4gICAgICAgICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KGJlcnRoLngsIGJlcnRoLmRvY2tZIC0gNzAsICdTaGlwIExlZnQhICsxMSUgUHJlc3N1cmUnLCAnI2ZmNmU1NycpO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIGlmIChzaC5zdGF0ZSA9PT0gJ2RlcGFydGluZycpIHtcbiAgICAgICAgc2guY29udGFpbmVyLnkgKz0gMTQwICogZHQ7XG4gICAgICAgIHNoLmNvbnRhaW5lci5hbHBoYSA9IE1hdGgubWF4KDAsIHNoLmNvbnRhaW5lci5hbHBoYSAtIGR0ICogMC45KTtcbiAgICAgICAgaWYgKHNoLmNvbnRhaW5lci55ID4gYmVydGgud2F0ZXJZICsgNDApIHtcbiAgICAgICAgICBzaC5jb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgICAgIHRoaXMuc2hpcHMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIC8vIERyYXcgcGF0aWVuY2UgcmluZ1xuICAgICAgc2gucGF0aWVuY2VBcmMuY2xlYXIoKTtcbiAgICAgIGlmIChzaC5zdGF0ZSA9PT0gJ2RvY2tlZCcpIHtcbiAgICAgICAgY29uc3QgZnJhYyA9IFBoYXNlci5NYXRoLkNsYW1wKHNoLnBhdGllbmNlIC8gc2gubWF4UGF0aWVuY2UsIDAsIDEpO1xuICAgICAgICBjb25zdCBjb2wgPSBmcmFjID4gMC40NSA/IDB4NGJlMzhhIDogZnJhYyA+IDAuMjIgPyAweGY1YzU0MiA6IDB4ZmY0OTM2O1xuICAgICAgICBzaC5wYXRpZW5jZUFyYy5saW5lU3R5bGUoNCwgMHgwZjFhMmIsIDAuNyk7XG4gICAgICAgIHNoLnBhdGllbmNlQXJjLnN0cm9rZUNpcmNsZSg1MCwgLTU2LCAxMik7XG4gICAgICAgIHNoLnBhdGllbmNlQXJjLmxpbmVTdHlsZSg0LCBjb2wsIDEpO1xuICAgICAgICBzaC5wYXRpZW5jZUFyYy5iZWdpblBhdGgoKTtcbiAgICAgICAgc2gucGF0aWVuY2VBcmMuYXJjKDUwLCAtNTYsIDEyLCAtTWF0aC5QSSAvIDIsIC1NYXRoLlBJIC8gMiArIE1hdGguUEkgKiAyICogZnJhYywgZmFsc2UpO1xuICAgICAgICBzaC5wYXRpZW5jZUFyYy5zdHJva2VQYXRoKCk7XG4gICAgICB9IGVsc2UgaWYgKHNoLnN0YXRlID09PSAnaW5zcGVjdGluZycpIHtcbiAgICAgICAgc2gucGF0aWVuY2VBcmMuZmlsbFN0eWxlKDB4ZjdkMjczLCAwLjk1KTtcbiAgICAgICAgc2gucGF0aWVuY2VBcmMuZmlsbENpcmNsZSg1MCwgLTU2LCA3KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUNvcHlpc3RzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5jb3B5aXN0cykge1xuICAgICAgaWYgKGMuc3RhdGUgPT09ICdpZGxlJykge1xuICAgICAgICBjb25zdCBkeCA9IGMuaG9tZVggLSBjLnNwcml0ZS54O1xuICAgICAgICBjb25zdCBkeSA9IGMuaG9tZVkgLSBjLnNwcml0ZS55O1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgICBpZiAoZGlzdCA+IDYpIHtcbiAgICAgICAgICBjLnNwcml0ZS54ICs9IChkeCAvIGRpc3QpICogQ09QWUlTVF9TUEVFRCAqIGR0O1xuICAgICAgICAgIGMuc3ByaXRlLnkgKz0gKGR5IC8gZGlzdCkgKiBDT1BZSVNUX1NQRUVEICogZHQ7XG4gICAgICAgICAgYy5zcHJpdGUuc2V0RmxpcFgoZHggPCAtNSk7XG4gICAgICAgICAgYy5zcHJpdGUuc2V0RGVwdGgoTWF0aC5mbG9vcihjLnNwcml0ZS55KSk7XG4gICAgICAgICAgdGhpcy5wbGF5RW50aXR5QW5pbShjLnNwcml0ZSwgJ2NvcHlpc3Rfd2FsaycsICdzcHJpdGVfY29weWlzdF9zdGF0aWMnLCBDT1BZSVNUX1NQRUVELCA4MCk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5wbGF5RW50aXR5QW5pbShjLnNwcml0ZSwgJ2NvcHlpc3RfaWRsZScsICdzcHJpdGVfY29weWlzdF9zdGF0aWMnKTtcbiAgICAgICAgfVxuICAgICAgICBjLmJhZGdlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgaWYgKGMuc3RhdGUgPT09ICd0b19zaGlwJykge1xuICAgICAgICBjb25zdCBzaGlwID0gdGhpcy5zaGlwcy5maW5kKChzKSA9PiBzLmlkID09PSBjLnRhcmdldFNoaXBJZCk7XG4gICAgICAgIGlmICghc2hpcCB8fCBzaGlwLnN0YXRlID09PSAnZGVwYXJ0aW5nJykge1xuICAgICAgICAgIGMuc3RhdGUgPSAnaWRsZSc7XG4gICAgICAgICAgYy50YXJnZXRTaGlwSWQgPSBudWxsO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IGJlcnRoID0gQkVSVEhTW3NoaXAuYmVydGhJbmRleF07XG4gICAgICAgIGNvbnN0IGR4ID0gYmVydGgucGllclggLSBjLnNwcml0ZS54O1xuICAgICAgICBjb25zdCBkeSA9IGJlcnRoLnBpZXJUb3BZIC0gYy5zcHJpdGUueTtcbiAgICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KTtcbiAgICAgICAgaWYgKGRpc3QgPiAxMCkge1xuICAgICAgICAgIGMuc3ByaXRlLnggKz0gKGR4IC8gZGlzdCkgKiBDT1BZSVNUX1NQRUVEICogZHQ7XG4gICAgICAgICAgYy5zcHJpdGUueSArPSAoZHkgLyBkaXN0KSAqIENPUFlJU1RfU1BFRUQgKiBkdDtcbiAgICAgICAgICBjLnNwcml0ZS5zZXRGbGlwWChkeCA8IC01KTtcbiAgICAgICAgICBjLnNwcml0ZS5zZXREZXB0aChNYXRoLmZsb29yKGMuc3ByaXRlLnkpKTtcbiAgICAgICAgICB0aGlzLnBsYXlFbnRpdHlBbmltKGMuc3ByaXRlLCAnY29weWlzdF93YWxrJywgJ3Nwcml0ZV9jb3B5aXN0X3N0YXRpYycsIENPUFlJU1RfU1BFRUQsIDgwKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBjLnN0YXRlID0gJ2NvcHlpbmcnO1xuICAgICAgICAgIGMuY29weVRpbWVyID0gMC44NTtcbiAgICAgICAgICB0aGlzLnBsYXlFbnRpdHlBbmltKGMuc3ByaXRlLCAnY29weWlzdF9pZGxlJywgJ3Nwcml0ZV9jb3B5aXN0X3N0YXRpYycpO1xuICAgICAgICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnBsYXkoJ3Njcm9sbCcsIDAuNTUpO1xuICAgICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ1RleHQoYy5zcHJpdGUueCwgYy5zcHJpdGUueSAtIDY4LCAnQ29weWluZyBTY3JvbGwuLi4nLCAnI2ZmZTU5NicpO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGMuc3RhdGUgPT09ICdjb3B5aW5nJykge1xuICAgICAgICBjLmNvcHlUaW1lciAtPSBkdDtcbiAgICAgICAgaWYgKGMuY29weVRpbWVyIDw9IDApIHtcbiAgICAgICAgICBjb25zdCBzaGlwID0gdGhpcy5zaGlwcy5maW5kKChzKSA9PiBzLmlkID09PSBjLnRhcmdldFNoaXBJZCk7XG4gICAgICAgICAgaWYgKHNoaXApIHtcbiAgICAgICAgICAgIGMuY2FycnlpbmcgPSBzaGlwLnNjcm9sbDtcbiAgICAgICAgICAgIGMuY2FycnlpbmcubG9jYXRpb24gPSAnY29weWlzdCc7XG4gICAgICAgICAgICBzaGlwLnN0YXRlID0gJ2RlcGFydGluZyc7XG4gICAgICAgICAgfVxuICAgICAgICAgIGMudGFyZ2V0U2hpcElkID0gbnVsbDtcbiAgICAgICAgICBjLnN0YXRlID0gJ3RvX2Rlc2snO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKGMuc3RhdGUgPT09ICd0b19kZXNrJykge1xuICAgICAgICBjb25zdCB0eCA9IERFU0tfWCArIChjLmlkIC0gMSkgKiA0MDtcbiAgICAgICAgY29uc3QgdHkgPSBERVNLX1kgKyA2MDtcbiAgICAgICAgY29uc3QgZHggPSB0eCAtIGMuc3ByaXRlLng7XG4gICAgICAgIGNvbnN0IGR5ID0gdHkgLSBjLnNwcml0ZS55O1xuICAgICAgICBjb25zdCBkaXN0ID0gTWF0aC5oeXBvdChkeCwgZHkpO1xuICAgICAgICBpZiAoZGlzdCA+IDEwKSB7XG4gICAgICAgICAgYy5zcHJpdGUueCArPSAoZHggLyBkaXN0KSAqIENPUFlJU1RfU1BFRUQgKiBkdDtcbiAgICAgICAgICBjLnNwcml0ZS55ICs9IChkeSAvIGRpc3QpICogQ09QWUlTVF9TUEVFRCAqIGR0O1xuICAgICAgICAgIGMuc3ByaXRlLnNldEZsaXBYKGR4IDwgLTUpO1xuICAgICAgICAgIGMuc3ByaXRlLnNldERlcHRoKE1hdGguZmxvb3IoYy5zcHJpdGUueSkpO1xuICAgICAgICAgIHRoaXMucGxheUVudGl0eUFuaW0oYy5zcHJpdGUsICdjb3B5aXN0X3dhbGsnLCAnc3ByaXRlX2NvcHlpc3Rfc3RhdGljJywgQ09QWUlTVF9TUEVFRCwgODApO1xuICAgICAgICAgIGMuYmFkZ2Uuc2V0UG9zaXRpb24oYy5zcHJpdGUueCwgYy5zcHJpdGUueSAtIDc4KS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGlmIChjLmNhcnJ5aW5nKSB7XG4gICAgICAgICAgICB0aGlzLmRlbGl2ZXJTY3JvbGxUb0Rlc2soYy5jYXJyeWluZyk7XG4gICAgICAgICAgICBjLmNhcnJ5aW5nID0gbnVsbDtcbiAgICAgICAgICB9XG4gICAgICAgICAgYy5iYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgICAgICBjLnN0YXRlID0gJ2lkbGUnO1xuICAgICAgICAgIHRoaXMuZW1pdEh1ZCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBkZWxpdmVyU2Nyb2xsVG9EZXNrKHNjcm9sbDogU2Nyb2xsSW5zdGFuY2UpOiB2b2lkIHtcbiAgICBzY3JvbGwubG9jYXRpb24gPSAnZGVzayc7XG4gICAgdGhpcy5kZXNrU2Nyb2xscy5wdXNoKHNjcm9sbCk7XG4gICAgdGhpcy5jYWxsYmFja3MuYXVkaW8ucGxheSgnY2F0YWxvZycsIDAuNTUpO1xuICAgIHRoaXMucmVmcmVzaERlc2tTY3JvbGxzKCk7XG5cbiAgICBpZiAoc2Nyb2xsLmlzRm9yZ2VyeSkge1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChERVNLX1gsIERFU0tfWSAtIDU4LCAnU3VzcGljaW91cyBTY3JvbGwgQXJyaXZlZCEnLCAnI2ZmOTY3MScpO1xuICAgICAgdGhpcy5oaW50VGV4dCA9ICdJbnNwZWN0IHNjcm9sbHMgY2FyZWZ1bGx5ISBCdXJuIHN1c3BlY3RlZCBmYWtlcyBhdCB0aGUgQnJhemllciBvciBob3N0IGEgUHVibGljIExlY3R1cmUuJztcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChERVNLX1gsIERFU0tfWSAtIDU4LCBgJHtSRUdJT05TW3Njcm9sbC5yZWdpb25dLnNob3J0TmFtZX0gU2Nyb2xsIFJlYWR5IWAsICcjOWVmNWM3Jyk7XG4gICAgICB0aGlzLmhpbnRUZXh0ID0gJ0NsaWNrIG9yIGRyYWcgc2Nyb2xscyBmcm9tIHRoZSBSZWNlaXZpbmcgRGVzayBpbnRvIGEgU3ViamVjdCBXaW5nISc7XG4gICAgfVxuICAgIHRoaXMuZW1pdEh1ZCgpO1xuICB9XG5cbiAgcHJpdmF0ZSByZWZyZXNoRGVza1Njcm9sbHMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBub2RlIG9mIHRoaXMuZGVza1Njcm9sbE5vZGVzKSB7XG4gICAgICBub2RlLmRlc3Ryb3koKTtcbiAgICB9XG4gICAgdGhpcy5kZXNrU2Nyb2xsTm9kZXMgPSBbXTtcblxuICAgIGNvbnN0IGNvdW50ID0gdGhpcy5kZXNrU2Nyb2xscy5sZW5ndGg7XG4gICAgY29uc3Qgc3BhY2luZyA9IDc0O1xuICAgIGNvbnN0IHN0YXJ0WCA9IERFU0tfWCAtICgoY291bnQgLSAxKSAqIHNwYWNpbmcpIC8gMjtcblxuICAgIHRoaXMuZGVza1Njcm9sbHMuZm9yRWFjaCgoc2Nyb2xsLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IHN4ID0gc3RhcnRYICsgaWR4ICogc3BhY2luZztcbiAgICAgIGNvbnN0IHN5ID0gREVTS19ZIC0gMzg7XG4gICAgICBjb25zdCBub2RlID0gdGhpcy5jcmVhdGVTY3JvbGxDaGlwKHNjcm9sbCwgc3gsIHN5LCB1bmRlZmluZWQpO1xuICAgICAgdGhpcy5kZXNrU2Nyb2xsTm9kZXMucHVzaChub2RlKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlU2Nyb2xsQ2hpcChcbiAgICBzY3JvbGw6IFNjcm9sbEluc3RhbmNlLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgZnJvbVdpbmc/OiBTdWJqZWN0SWRcbiAgKTogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB7XG4gICAgY29uc3QgcmVnID0gUkVHSU9OU1tzY3JvbGwucmVnaW9uXTtcbiAgICBjb25zdCBub2RlID0gdGhpcy5hZGQuY29udGFpbmVyKHgsIHkpLnNldERlcHRoKDcwMCk7XG5cbiAgICBjb25zdCBjYXJkID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICBjb25zdCBib3JkZXJDb2wgPSBzY3JvbGwuaXNGb3JnZXJ5ID8gMHhjNzU0MzYgOiByZWcuY29sb3I7XG4gICAgY2FyZC5maWxsU3R5bGUoc2Nyb2xsLmlzRm9yZ2VyeSA/IDB4ZjZkZmQ0IDogMHhmYmYyZGMsIDAuOTYpO1xuICAgIGNhcmQuZmlsbFJvdW5kZWRSZWN0KC0zMiwgLTI2LCA2NCwgNTIsIDkpO1xuICAgIGNhcmQubGluZVN0eWxlKDIuNSwgYm9yZGVyQ29sLCAxKTtcbiAgICBjYXJkLnN0cm9rZVJvdW5kZWRSZWN0KC0zMiwgLTI2LCA2NCwgNTIsIDkpO1xuXG4gICAgY29uc3QgaWNvbiA9IHRoaXMuYWRkLmltYWdlKDAsIC04LCAnc3ByaXRlX3Njcm9sbCcpLnNldFNjYWxlKDAuMTgpO1xuICAgIGlmIChzY3JvbGwuaXNGb3JnZXJ5KSB7XG4gICAgICBpY29uLnNldFRpbnQoMHhmZmNhYjgpO1xuICAgIH1cblxuICAgIGNvbnN0IHRhZyA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAxNCwgYCR7cmVnLnNob3J0TmFtZS5zbGljZSgwLCAzKS50b1VwcGVyQ2FzZSgpfVx1MDBCNyR7Z2V0V2luZ0RlZihzY3JvbGwuc3ViamVjdCkuc2hvcnROYW1lLnNsaWNlKDAsIDMpLnRvVXBwZXJDYXNlKCl9YCwge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxMHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnIzFiMjYzYicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgaGl0ID0gdGhpcy5hZGQuem9uZSgwLCAwLCA2OCwgNTYpLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBub2RlLmFkZChbY2FyZCwgaWNvbiwgdGFnLCBoaXRdKTtcblxuICAgIGhpdC5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICBub2RlLnNldFNjYWxlKDEuMDgpO1xuICAgICAgY29uc3QgY2x1ZVRleHQgPSBzY3JvbGwuaXNGb3JnZXJ5ICYmIHNjcm9sbC5jbHVlID8gYCBcdTI2QTAgJHtzY3JvbGwuY2x1ZX1gIDogJyc7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblRvb2x0aXAoe1xuICAgICAgICB0aXRsZTogYCR7c2Nyb2xsLnRpdGxlfSBcdTIwMTQgJHtzY3JvbGwuc2Nob2xhcn1gLFxuICAgICAgICByZWdpb246IHNjcm9sbC5yZWdpb24sXG4gICAgICAgIGJvZHk6IGBbJHtnZXRXaW5nRGVmKHNjcm9sbC5zdWJqZWN0KS5uYW1lfV0gJHtzY3JvbGwuZmFjdH0ke2NsdWVUZXh0fWAsXG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGhpdC5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIG5vZGUuc2V0U2NhbGUoMSk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblRvb2x0aXAobnVsbCk7XG4gICAgfSk7XG5cbiAgICBoaXQub24oJ3BvaW50ZXJkb3duJywgKHBvaW50ZXI6IFBoYXNlci5JbnB1dC5Qb2ludGVyKSA9PiB7XG4gICAgICBwb2ludGVyLmV2ZW50Py5zdG9wUHJvcGFnYXRpb24oKTtcbiAgICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMubW9kYWxQYXVzZWQpIHJldHVybjtcbiAgICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICB0aGlzLnN0YXJ0U2Nyb2xsRHJhZyhzY3JvbGwsIHBvaW50ZXIud29ybGRYLCBwb2ludGVyLndvcmxkWSwgZnJvbVdpbmcpO1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIG5vZGU7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0U2Nyb2xsRHJhZyhcbiAgICBzY3JvbGw6IFNjcm9sbEluc3RhbmNlLFxuICAgIHd4OiBudW1iZXIsXG4gICAgd3k6IG51bWJlcixcbiAgICBmcm9tV2luZz86IFN1YmplY3RJZFxuICApOiB2b2lkIHtcbiAgICB0aGlzLmRyYWdnaW5nU2Nyb2xsID0geyBzY3JvbGwsIGZyb21XaW5nIH07XG4gICAgY29uc3QgZ2hvc3QgPSB0aGlzLmFkZC5jb250YWluZXIod3gsIHd5KS5zZXREZXB0aCg5ODApO1xuICAgIGNvbnN0IHJlZyA9IFJFR0lPTlNbc2Nyb2xsLnJlZ2lvbl07XG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5ncmFwaGljcygpO1xuICAgIGJnLmZpbGxTdHlsZSgweDE2MjQzYiwgMC45Mik7XG4gICAgYmcuZmlsbFJvdW5kZWRSZWN0KC00NCwgLTIyLCA4OCwgNDQsIDkpO1xuICAgIGJnLmxpbmVTdHlsZSgyLCByZWcuY29sb3IsIDEpO1xuICAgIGJnLnN0cm9rZVJvdW5kZWRSZWN0KC00NCwgLTIyLCA4OCwgNDQsIDkpO1xuICAgIGNvbnN0IGljb24gPSB0aGlzLmFkZC5pbWFnZSgtMjQsIDAsICdzcHJpdGVfc2Nyb2xsJykuc2V0U2NhbGUoMC4xNik7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDEyLCAwLCByZWcuc2hvcnROYW1lLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzExcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZjhmMWRmJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgZ2hvc3QuYWRkKFtiZywgaWNvbiwgdHh0XSk7XG4gICAgdGhpcy5kcmFnR2hvc3QgPSBnaG9zdDtcbiAgICB0aGlzLmNhbGxiYWNrcy5hdWRpby5wbGF5KCdzY3JvbGwnLCAwLjUpO1xuICB9XG5cbiAgcHJpdmF0ZSBmaWxlU2Nyb2xsSW5XaW5nKHNjcm9sbDogU2Nyb2xsSW5zdGFuY2UsIHdpbmdJZDogU3ViamVjdElkKTogdm9pZCB7XG4gICAgY29uc3Qgd2luZyA9IHRoaXMud2luZ3MuZ2V0KHdpbmdJZCk7XG4gICAgaWYgKCF3aW5nKSByZXR1cm47XG5cbiAgICAvLyBLZWVwIG1heCAzIGN1YmJpZXMgcGVyIHdpbmcgKHJvdGF0ZSBvbGRlc3Qgb3V0IGlmIGZ1bGwpXG4gICAgaWYgKHdpbmcuc2Nyb2xscy5sZW5ndGggPj0gMykge1xuICAgICAgd2luZy5zY3JvbGxzLnNoaWZ0KCk7XG4gICAgfVxuXG4gICAgc2Nyb2xsLmxvY2F0aW9uID0gJ3dpbmcnO1xuICAgIHNjcm9sbC53aW5nSWQgPSB3aW5nSWQ7XG4gICAgd2luZy5zY3JvbGxzLnB1c2goc2Nyb2xsKTtcbiAgICB0aGlzLnJlZnJlc2hXaW5nU2xvdHMod2luZ0lkKTtcblxuICAgIGlmIChzY3JvbGwuaXNGb3JnZXJ5KSB7XG4gICAgICB0aGlzLmFkZFByZXNzdXJlKDgpO1xuICAgICAgdGhpcy5jYWxsYmFja3MuYXVkaW8ucGxheSgnd2FybmluZycsIDAuNjUpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh3aW5nLmRlZi54LCB3aW5nLmRlZi55IC0gNjUsICdGb3JnZWQgVGV4dCBTaGVsdmVkISArOCUgUHJlc3N1cmUnLCAnI2ZmNjQ0ZScpO1xuICAgICAgdGhpcy5oaW50VGV4dCA9ICdBIEZvcmdlZCBUZXh0IGlzIHBvbGx1dGluZyBhIHdpbmchIEhvc3QgYSBQdWJsaWMgTGVjdHVyZSBbTF0gb3IgZHJhZyBpdCB0byB0aGUgQnJhemllciEnO1xuICAgICAgdGhpcy5lbWl0SHVkKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gQXV0aGVudGljIHNjcm9sbCBmaWxlZCFcbiAgICBjb25zdCBtYXRjaGVzU3ViamVjdCA9IHNjcm9sbC5zdWJqZWN0ID09PSB3aW5nSWQ7XG4gICAgdGhpcy5hZGRQcmVzdGlnZShtYXRjaGVzU3ViamVjdCA/IDQ1IDogMzApO1xuICAgIHRoaXMuYWRkUHJlc3N1cmUoLTMpO1xuICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnBsYXkoJ2NhdGFsb2cnLCAwLjcyKTtcbiAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KFxuICAgICAgd2luZy5kZWYueCxcbiAgICAgIHdpbmcuZGVmLnkgLSA2OCxcbiAgICAgIG1hdGNoZXNTdWJqZWN0ID8gJys0NSBQcmVzdGlnZSEnIDogJyszMCBXaWxkY2FyZCBNaXghJyxcbiAgICAgICcjOGZmNWMxJ1xuICAgICk7XG5cbiAgICAvLyBDaGVjayBmb3IgQnJlYWt0aHJvdWdoIG9yIFdpbGRjYXJkIVxuICAgIHRoaXMuY2hlY2tXaW5nU3ludGhlc2lzKHdpbmdJZCk7XG4gICAgdGhpcy5lbWl0SHVkKCk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hXaW5nU2xvdHMod2luZ0lkOiBTdWJqZWN0SWQpOiB2b2lkIHtcbiAgICBjb25zdCB3aW5nID0gdGhpcy53aW5ncy5nZXQod2luZ0lkKTtcbiAgICBpZiAoIXdpbmcpIHJldHVybjtcblxuICAgIGZvciAoY29uc3QgbiBvZiB3aW5nLnNsb3ROb2Rlcykge1xuICAgICAgbi5kZXN0cm95KCk7XG4gICAgfVxuICAgIHdpbmcuc2xvdE5vZGVzID0gW107XG5cbiAgICBjb25zdCBvZmZzZXRzID0gWy02OCwgMCwgNjhdO1xuICAgIHdpbmcuc2Nyb2xscy5mb3JFYWNoKChzY3JvbGwsIGkpID0+IHtcbiAgICAgIGNvbnN0IHN4ID0gd2luZy5kZWYueCArIG9mZnNldHNbaV07XG4gICAgICBjb25zdCBzeSA9IHdpbmcuZGVmLnkgKyAzNDtcbiAgICAgIGNvbnN0IGNoaXAgPSB0aGlzLmNyZWF0ZVNjcm9sbENoaXAoc2Nyb2xsLCBzeCwgc3ksIHdpbmdJZCk7XG4gICAgICB3aW5nLnNsb3ROb2Rlcy5wdXNoKGNoaXApO1xuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBjaGVja1dpbmdTeW50aGVzaXMod2luZ0lkOiBTdWJqZWN0SWQpOiB2b2lkIHtcbiAgICBjb25zdCB3aW5nID0gdGhpcy53aW5ncy5nZXQod2luZ0lkKTtcbiAgICBpZiAoIXdpbmcpIHJldHVybjtcblxuICAgIC8vIEZvcmdlZCB0ZXh0cyBibG9jayBzeW50aGVzaXMgaW4gdGhpcyB3aW5nXG4gICAgaWYgKHdpbmcuc2Nyb2xscy5zb21lKChzKSA9PiBzLmlzRm9yZ2VyeSkpIHtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBjb25zdCBhdXRoZW50aWMgPSB3aW5nLnNjcm9sbHMuZmlsdGVyKChzKSA9PiAhcy5pc0ZvcmdlcnkpO1xuICAgIGNvbnN0IGJ0ID0gZ2V0QnJlYWt0aHJvdWdoRm9yV2luZyh3aW5nSWQpO1xuXG4gICAgLy8gMS4gQ2hlY2sgTWFqb3IgSGVsbGVuaXN0aWMgQnJlYWt0aHJvdWdoXG4gICAgaWYgKGJ0ICYmICF3aW5nLmJyZWFrdGhyb3VnaERvbmUpIHtcbiAgICAgIGNvbnN0IFtyZXFBLCByZXFCXSA9IGJ0LnJlZ2lvbnM7XG4gICAgICBjb25zdCBoYXNBID0gYXV0aGVudGljLnNvbWUoKHMpID0+IHMucmVnaW9uID09PSByZXFBKTtcbiAgICAgIGNvbnN0IGhhc0IgPSBhdXRoZW50aWMuc29tZSgocykgPT4gcy5yZWdpb24gPT09IHJlcUIpO1xuICAgICAgaWYgKGhhc0EgJiYgaGFzQikge1xuICAgICAgICB3aW5nLmJyZWFrdGhyb3VnaERvbmUgPSB0cnVlO1xuICAgICAgICB0aGlzLmJyZWFrdGhyb3VnaHNVbmxvY2tlZC5wdXNoKGJ0LmlkKTtcbiAgICAgICAgdGhpcy5hZGRQcmVzdGlnZShidC5wcmVzdGlnZUJvbnVzKTtcbiAgICAgICAgdGhpcy5hZGRQcmVzc3VyZSgtMTYpO1xuXG4gICAgICAgIC8vIENsZWFyIHRoZSBjb25zdW1lZCBzY3JvbGxzIGZyb20gd2luZ1xuICAgICAgICB3aW5nLnNjcm9sbHMgPSBbXTtcbiAgICAgICAgdGhpcy5yZWZyZXNoV2luZ1Nsb3RzKHdpbmdJZCk7XG4gICAgICAgIHdpbmcuc3RhdHVzVGV4dC5zZXRUZXh0KCdcdTI3MTMgQlJFQUtUSFJPVUdIIFVOTE9DS0VEJyk7XG4gICAgICAgIHdpbmcuc3RhdHVzVGV4dC5zZXRDb2xvcignIzdlZmZiNicpO1xuICAgICAgICB0aGlzLmRyYXdXaW5nSGlnaGxpZ2h0KHdpbmdJZCwgZmFsc2UpO1xuXG4gICAgICAgIC8vIEFkZCBwZXJtYW5lbnQgZ2xvd2luZyBzY2hvbGFyLWNvbm5lY3Rpb24gYmVhbSB0byBDZW50cmFsIFJvdHVuZGEhXG4gICAgICAgIHRoaXMuYmVhbXMucHVzaCh7XG4gICAgICAgICAgZnJvbVg6IHdpbmcuZGVmLngsXG4gICAgICAgICAgZnJvbVk6IHdpbmcuZGVmLnksXG4gICAgICAgICAgdG9YOiBST1RVTkRBX1gsXG4gICAgICAgICAgdG9ZOiBST1RVTkRBX1ksXG4gICAgICAgICAgY29sb3I6IDB4ZjdkMjczLFxuICAgICAgICAgIGxpZmU6IDk5OTksXG4gICAgICAgICAgbWF4TGlmZTogOTk5OSxcbiAgICAgICAgICBwZXJtYW5lbnQ6IHRydWUsXG4gICAgICAgIH0pO1xuXG4gICAgICAgIC8vIEFyY2hpdmlzdCBjZWxlYnJhdG9yeSBnZXN0dXJlXG4gICAgICAgIHRoaXMudHJpZ2dlckFyY2hpdmlzdExlY3R1cmVQb3NlKCk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnBsYXkoJ2JyZWFrdGhyb3VnaCcsIDAuODUpO1xuICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5mbGFzaCgzNjAsIDI1NSwgMjM4LCAxNzUsIGZhbHNlKTtcblxuICAgICAgICB0aGlzLmNhbGxiYWNrcy5vbkRpc2NvdmVyeSh7XG4gICAgICAgICAgdGl0bGU6IGJ0LnRpdGxlLFxuICAgICAgICAgIGtpY2tlcjogYEhlbGxlbmlzdGljIEJyZWFrdGhyb3VnaCAoJHt0aGlzLmJyZWFrdGhyb3VnaHNVbmxvY2tlZC5sZW5ndGh9IC8gJHtCUkVBS1RIUk9VR0hTLmxlbmd0aH0pYCxcbiAgICAgICAgICByZWdpb25zOiBidC5yZWdpb25zLFxuICAgICAgICAgIGZhY3Q6IGJ0LmZhY3QsXG4gICAgICAgICAgcHJlc3RpZ2VCb251czogYnQucHJlc3RpZ2VCb251cyxcbiAgICAgICAgICBpc1dpbGRjYXJkOiBmYWxzZSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgaWYgKHRoaXMuYnJlYWt0aHJvdWdoc1VubG9ja2VkLmxlbmd0aCA+PSBCUkVBS1RIUk9VR0hTLmxlbmd0aCAmJiAhdGhpcy5lbmRsZXNzTW9kZSkge1xuICAgICAgICAgIHRoaXMudmljdG9yeSA9IHRydWU7XG4gICAgICAgICAgdGhpcy5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgICAgICAgIHRoaXMuc2F2ZUJlc3RQcmVzdGlnZSgpO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyAyLiBDaGVjayBPcHRpb25hbCBXaWxkY2FyZCBCcmVha3Rocm91Z2ggKDIgYXV0aGVudGljIHNjcm9sbHMgb2YgZGlmZmVyZW50IHJlZ2lvbnMgd2l0aCBhdCBsZWFzdCBvbmUgbWlzbWF0Y2hlZCBzdWJqZWN0ISlcbiAgICBpZiAoYXV0aGVudGljLmxlbmd0aCA+PSAyKSB7XG4gICAgICBjb25zdCBtaXNtYXRjaGVkID0gYXV0aGVudGljLnNvbWUoKHMpID0+IHMuc3ViamVjdCAhPT0gd2luZ0lkKTtcbiAgICAgIGNvbnN0IHVuaXF1ZVJlZ2lvbnMgPSBBcnJheS5mcm9tKG5ldyBTZXQoYXV0aGVudGljLm1hcCgocykgPT4gcy5yZWdpb24pKSk7XG4gICAgICBpZiAobWlzbWF0Y2hlZCAmJiB1bmlxdWVSZWdpb25zLmxlbmd0aCA+PSAyKSB7XG4gICAgICAgIGNvbnN0IHdjID0gV0lMRENBUkRTW3RoaXMud2lsZGNhcmRzVW5sb2NrZWQgJSBXSUxEQ0FSRFMubGVuZ3RoXTtcbiAgICAgICAgdGhpcy53aWxkY2FyZHNVbmxvY2tlZCArPSAxO1xuICAgICAgICB0aGlzLmFkZFByZXN0aWdlKHdjLnByZXN0aWdlQm9udXMpO1xuICAgICAgICB0aGlzLmFkZFByZXNzdXJlKC0xMCk7XG5cbiAgICAgICAgd2luZy5zY3JvbGxzID0gW107XG4gICAgICAgIHRoaXMucmVmcmVzaFdpbmdTbG90cyh3aW5nSWQpO1xuXG4gICAgICAgIHRoaXMuYmVhbXMucHVzaCh7XG4gICAgICAgICAgZnJvbVg6IHdpbmcuZGVmLngsXG4gICAgICAgICAgZnJvbVk6IHdpbmcuZGVmLnksXG4gICAgICAgICAgdG9YOiBST1RVTkRBX1gsXG4gICAgICAgICAgdG9ZOiBST1RVTkRBX1ksXG4gICAgICAgICAgY29sb3I6IDB4NGRlOGU4LFxuICAgICAgICAgIGxpZmU6IDQuNSxcbiAgICAgICAgICBtYXhMaWZlOiA0LjUsXG4gICAgICAgICAgcGVybWFuZW50OiBmYWxzZSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgdGhpcy50cmlnZ2VyQXJjaGl2aXN0TGVjdHVyZVBvc2UoKTtcbiAgICAgICAgdGhpcy5jYWxsYmFja3MuYXVkaW8ucGxheSgnd2lsZGNhcmQnLCAwLjgpO1xuXG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uRGlzY292ZXJ5KHtcbiAgICAgICAgICB0aXRsZTogd2MudGl0bGUsXG4gICAgICAgICAga2lja2VyOiAnV2lsZGNhcmQgQ3Jvc3MtV2luZyBCcmVha3Rocm91Z2ghJyxcbiAgICAgICAgICByZWdpb25zOiB1bmlxdWVSZWdpb25zLnNsaWNlKDAsIDIpIGFzIFJlZ2lvbklkW10sXG4gICAgICAgICAgZmFjdDogd2MuZmFjdCxcbiAgICAgICAgICBwcmVzdGlnZUJvbnVzOiB3Yy5wcmVzdGlnZUJvbnVzLFxuICAgICAgICAgIGlzV2lsZGNhcmQ6IHRydWUsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZGlzY2FyZFNjcm9sbChzY3JvbGw6IFNjcm9sbEluc3RhbmNlKTogdm9pZCB7XG4gICAgaWYgKHNjcm9sbC5pc0ZvcmdlcnkpIHtcbiAgICAgIHRoaXMuZm9yZ2VyaWVzRGVidW5rZWQgKz0gMTtcbiAgICAgIHRoaXMuYWRkUHJlc3RpZ2UoNjApO1xuICAgICAgdGhpcy5hZGRQcmVzc3VyZSgtOCk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5hdWRpby5wbGF5KCdmb3JnZXJ5JywgMC43OCk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdUZXh0KEJSQVpJRVJfWCwgQlJBWklFUl9ZIC0gNDUsICdGb3JnZXJ5IEJ1cm5lZCEgKzYwIFByZXN0aWdlJywgJyM3ZWZmYjYnKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5hZGRQcmVzdGlnZSgtMTApO1xuICAgICAgdGhpcy5jYWxsYmFja3MuYXVkaW8ucGxheSgnd2FybmluZycsIDAuNTUpO1xuICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChCUkFaSUVSX1gsIEJSQVpJRVJfWSAtIDQ1LCAnQXV0aGVudGljIFNjcm9sbCBMb3N0ISAtMTAnLCAnI2ZmOWQ3NicpO1xuICAgIH1cbiAgfVxuXG4gIGhvc3RQdWJsaWNMZWN0dXJlKCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnNjcmVlbiAhPT0gJ3BsYXlpbmcnIHx8IHRoaXMubW9kYWxQYXVzZWQgfHwgdGhpcy5sZWN0dXJlQ29vbGRvd24gPiAwLjEpIHtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLmxlY3R1cmVDb29sZG93biA9IExFQ1RVUkVfQ09PTERPV047XG4gICAgdGhpcy50cmlnZ2VyQXJjaGl2aXN0TGVjdHVyZVBvc2UoKTtcbiAgICB0aGlzLmNhbGxiYWNrcy5hdWRpby5wbGF5KCdsZWN0dXJlJywgMC44NSk7XG5cbiAgICAvLyBFeHBhbmRpbmcgZ29sZGVuIHNob2Nrd2F2ZVxuICAgIHRoaXMubGVjdHVyZVB1bHNlUmFkaXVzID0gMzA7XG4gICAgdGhpcy5sZWN0dXJlUHVsc2VBbHBoYSA9IDE7XG5cbiAgICBsZXQgcHVyZ2VkID0gMDtcblxuICAgIC8vIFB1cmdlIGZvcmdlZCBzY3JvbGxzIGZyb20gUmVjZWl2aW5nIERlc2tcbiAgICBjb25zdCBrZXB0RGVzazogU2Nyb2xsSW5zdGFuY2VbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgcyBvZiB0aGlzLmRlc2tTY3JvbGxzKSB7XG4gICAgICBpZiAocy5pc0ZvcmdlcnkpIHtcbiAgICAgICAgcHVyZ2VkICs9IDE7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBrZXB0RGVzay5wdXNoKHMpO1xuICAgICAgfVxuICAgIH1cbiAgICB0aGlzLmRlc2tTY3JvbGxzID0ga2VwdERlc2s7XG4gICAgdGhpcy5yZWZyZXNoRGVza1Njcm9sbHMoKTtcblxuICAgIC8vIFB1cmdlIGZvcmdlZCBzY3JvbGwgaWYgY2FycmllZFxuICAgIGlmICh0aGlzLnBsYXllckNhcnJpZWRTY3JvbGw/LmlzRm9yZ2VyeSkge1xuICAgICAgcHVyZ2VkICs9IDE7XG4gICAgICB0aGlzLnBsYXllckNhcnJpZWRTY3JvbGwgPSBudWxsO1xuICAgICAgdGhpcy5yZWZyZXNoUGxheWVyQmFkZ2UoKTtcbiAgICB9XG5cbiAgICAvLyBQdXJnZSBmb3JnZWQgc2Nyb2xscyBmcm9tIGFsbCB3aW5nc1xuICAgIGZvciAoY29uc3QgW2lkLCB3XSBvZiB0aGlzLndpbmdzLmVudHJpZXMoKSkge1xuICAgICAgY29uc3QgYmVmb3JlID0gdy5zY3JvbGxzLmxlbmd0aDtcbiAgICAgIHcuc2Nyb2xscyA9IHcuc2Nyb2xscy5maWx0ZXIoKHMpID0+ICFzLmlzRm9yZ2VyeSk7XG4gICAgICBjb25zdCByZW1vdmVkID0gYmVmb3JlIC0gdy5zY3JvbGxzLmxlbmd0aDtcbiAgICAgIGlmIChyZW1vdmVkID4gMCkge1xuICAgICAgICBwdXJnZWQgKz0gcmVtb3ZlZDtcbiAgICAgICAgdGhpcy5yZWZyZXNoV2luZ1Nsb3RzKGlkKTtcbiAgICAgICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dCh3LmRlZi54LCB3LmRlZi55IC0gNTAsIGBEZWJ1bmtlZCAke3JlbW92ZWR9IEZvcmdlcnkhYCwgJyNmZmQ3NmInKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmZvcmdlcmllc0RlYnVua2VkICs9IHB1cmdlZDtcbiAgICBjb25zdCBib251cyA9IDM1ICsgcHVyZ2VkICogNzU7XG4gICAgdGhpcy5hZGRQcmVzdGlnZShib251cyk7XG4gICAgdGhpcy5hZGRQcmVzc3VyZSgtKDIwICsgcHVyZ2VkICogNikpO1xuXG4gICAgdGhpcy5zcGF3bkZsb2F0aW5nVGV4dChcbiAgICAgIFJPVFVOREFfWCxcbiAgICAgIFJPVFVOREFfWSAtIDcwLFxuICAgICAgcHVyZ2VkID4gMCA/IGBQdWJsaWMgTGVjdHVyZSEgJHtwdXJnZWR9IEZha2UocykgRGVidW5rZWQgKCske2JvbnVzfSlgIDogYFB1YmxpYyBMZWN0dXJlISBQYXRyb25hZ2UgUmVzdG9yZWQgKCske2JvbnVzfSlgLFxuICAgICAgJyNmZmU1ODAnXG4gICAgKTtcbiAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICByZXR1cm4gdHJ1ZTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckFyY2hpdmlzdExlY3R1cmVQb3NlKCk6IHZvaWQge1xuICAgIHRoaXMucGxheWVyQWN0aW9uVGltZXIgPSAwLjg1O1xuICAgIHRoaXMucGxheUVudGl0eUFuaW0odGhpcy5wbGF5ZXJTcHJpdGUsICdhcmNoaXZpc3RfbGVjdHVyZScsICdzcHJpdGVfYXJjaGl2aXN0X3N0YXRpYycpO1xuICB9XG5cbiAgcHJpdmF0ZSBjb3VudEZvcmdlcmllc0luTGlicmFyeSgpOiBudW1iZXIge1xuICAgIGxldCBjb3VudCA9IHRoaXMuZGVza1Njcm9sbHMuZmlsdGVyKChzKSA9PiBzLmlzRm9yZ2VyeSkubGVuZ3RoO1xuICAgIGlmICh0aGlzLnBsYXllckNhcnJpZWRTY3JvbGw/LmlzRm9yZ2VyeSkgY291bnQgKz0gMTtcbiAgICBmb3IgKGNvbnN0IHcgb2YgdGhpcy53aW5ncy52YWx1ZXMoKSkge1xuICAgICAgY291bnQgKz0gdy5zY3JvbGxzLmZpbHRlcigocykgPT4gcy5pc0ZvcmdlcnkpLmxlbmd0aDtcbiAgICB9XG4gICAgcmV0dXJuIGNvdW50O1xuICB9XG5cbiAgcHJpdmF0ZSBhZGRQcmVzdGlnZShkZWx0YTogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5wcmVzdGlnZSA9IE1hdGgubWF4KDAsIHRoaXMucHJlc3RpZ2UgKyBkZWx0YSk7XG4gICAgaWYgKHRoaXMucHJlc3RpZ2UgPiB0aGlzLmJlc3RQcmVzdGlnZSkge1xuICAgICAgdGhpcy5iZXN0UHJlc3RpZ2UgPSB0aGlzLnByZXN0aWdlO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2F2ZUJlc3RQcmVzdGlnZSgpOiB2b2lkIHtcbiAgICBzYXZlU3RhdGUoJ3Njcm9sbHNfb2ZfYWxleGFuZHJpYV9zdGF0cycsIHsgYmVzdFByZXN0aWdlOiB0aGlzLmJlc3RQcmVzdGlnZSB9KS5jYXRjaCgoKSA9PiB7fSk7XG4gIH1cblxuICBwcml2YXRlIGFkZFByZXNzdXJlKGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnByZXNzdXJlID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wcmVzc3VyZSArIGRlbHRhLCAwLCAxMDApO1xuICAgIGlmICh0aGlzLnByZXNzdXJlID49IDEwMCAmJiB0aGlzLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnZpY3RvcnkgPSBmYWxzZTtcbiAgICAgIHRoaXMuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgIHRoaXMuY2FsbGJhY2tzLmF1ZGlvLnBsYXkoJ3dhcm5pbmcnLCAwLjkpO1xuICAgICAgdGhpcy5zYXZlQmVzdFByZXN0aWdlKCk7XG4gICAgICB0aGlzLmVtaXRIdWQoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlbmRlckFtYmllbnRFZmZlY3RzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBHZW50bGUgTWVkaXRlcnJhbmVhbiB3YXRlciBzaGltbWVyXG4gICAgY29uc3Qgd2cgPSB0aGlzLndhdmVHcmFwaGljcztcbiAgICB3Zy5jbGVhcigpO1xuICAgIHdnLmxpbmVTdHlsZSgyLCAweGNkZjZmZiwgMC4zNCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCAxMjsgaSsrKSB7XG4gICAgICBjb25zdCB5ID0gNjk1ICsgKGkgJSA0KSAqIDQyO1xuICAgICAgY29uc3QgeCA9ICgoaSAqIDE1NSArIHRoaXMuZWxhcHNlZFRpbWUgKiAxOCkgJSAoV09STERfV0lEVEggKyAxMjApKSAtIDYwO1xuICAgICAgY29uc3QgbGVuID0gMzQgKyBNYXRoLnNpbih0aGlzLmVsYXBzZWRUaW1lICogMiArIGkpICogMTI7XG4gICAgICB3Zy5saW5lQmV0d2Vlbih4LCB5LCB4ICsgbGVuLCB5KTtcbiAgICB9XG5cbiAgICAvLyBTdW5saXQgZ29sZGVuIGR1c3QgbW90ZXMgZHJpZnRpbmcgZGlhZ29uYWxseVxuICAgIGNvbnN0IG1nID0gdGhpcy5tb3RlR3JhcGhpY3M7XG4gICAgbWcuY2xlYXIoKTtcbiAgICBmb3IgKGNvbnN0IG0gb2YgdGhpcy5kdXN0TW90ZXMpIHtcbiAgICAgIG0ueCArPSBtLnZ4ICogZHQ7XG4gICAgICBtLnkgKz0gbS52eSAqIGR0O1xuICAgICAgaWYgKG0ueCA+IFdPUkxEX1dJRFRIKSBtLnggPSAwO1xuICAgICAgaWYgKG0ueSA+IDYyMCkgbS55ID0gMTA7XG4gICAgICBjb25zdCBwdWxzZSA9IG0uYSAqICgwLjY1ICsgMC4zNSAqIE1hdGguc2luKHRoaXMuZWxhcHNlZFRpbWUgKiAyLjIgKyBtLnggKiAwLjAyKSk7XG4gICAgICBtZy5maWxsU3R5bGUoMHhmZmU5YTMsIHB1bHNlKTtcbiAgICAgIG1nLmZpbGxDaXJjbGUobS54LCBtLnksIG0ucik7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXJCZWFtcyhkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZyA9IHRoaXMuYmVhbUdyYXBoaWNzO1xuICAgIGcuY2xlYXIoKTtcblxuICAgIC8vIEV4cGFuZGluZyBQdWJsaWMgTGVjdHVyZSBzaG9ja3dhdmVcbiAgICBpZiAodGhpcy5sZWN0dXJlUHVsc2VBbHBoYSA+IDAuMDEpIHtcbiAgICAgIHRoaXMubGVjdHVyZVB1bHNlUmFkaXVzICs9IDcyMCAqIGR0O1xuICAgICAgdGhpcy5sZWN0dXJlUHVsc2VBbHBoYSA9IE1hdGgubWF4KDAsIHRoaXMubGVjdHVyZVB1bHNlQWxwaGEgLSBkdCAqIDEuMTUpO1xuICAgICAgZy5saW5lU3R5bGUoNiwgMHhmZmRmNzgsIHRoaXMubGVjdHVyZVB1bHNlQWxwaGEpO1xuICAgICAgZy5zdHJva2VDaXJjbGUoUk9UVU5EQV9YLCBST1RVTkRBX1ksIHRoaXMubGVjdHVyZVB1bHNlUmFkaXVzKTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4ZmZmZmZmLCB0aGlzLmxlY3R1cmVQdWxzZUFscGhhICogMC43KTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKFJPVFVOREFfWCwgUk9UVU5EQV9ZLCB0aGlzLmxlY3R1cmVQdWxzZVJhZGl1cyAqIDAuOTIpO1xuICAgIH1cblxuICAgIC8vIEdsb3dpbmcgc2Nob2xhci1jb25uZWN0aW9uIGxpbmVzXG4gICAgZm9yIChsZXQgaSA9IHRoaXMuYmVhbXMubGVuZ3RoIC0gMTsgaSA+PSAwOyBpLS0pIHtcbiAgICAgIGNvbnN0IGIgPSB0aGlzLmJlYW1zW2ldO1xuICAgICAgaWYgKCFiLnBlcm1hbmVudCkge1xuICAgICAgICBiLmxpZmUgLT0gZHQ7XG4gICAgICAgIGlmIChiLmxpZmUgPD0gMCkge1xuICAgICAgICAgIHRoaXMuYmVhbXMuc3BsaWNlKGksIDEpO1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBjb25zdCBhbHBoYSA9IGIucGVybWFuZW50ID8gMC42NSArIDAuMiAqIE1hdGguc2luKHRoaXMuZWxhcHNlZFRpbWUgKiAzLjUpIDogTWF0aC5taW4oMSwgYi5saWZlIC8gMS41KTtcbiAgICAgIGcubGluZVN0eWxlKDgsIGIuY29sb3IsIGFscGhhICogMC4yOCk7XG4gICAgICBnLmxpbmVCZXR3ZWVuKGIuZnJvbVgsIGIuZnJvbVksIGIudG9YLCBiLnRvWSk7XG4gICAgICBnLmxpbmVTdHlsZSgzLCBiLmNvbG9yLCBhbHBoYSAqIDAuOSk7XG4gICAgICBnLmxpbmVCZXR3ZWVuKGIuZnJvbVgsIGIuZnJvbVksIGIudG9YLCBiLnRvWSk7XG5cbiAgICAgIC8vIFRyYXZlbGxpbmcgbHVtaW5vdXMgc3BhcmsgYWxvbmcgYmVhbVxuICAgICAgY29uc3QgdCA9ICh0aGlzLmVsYXBzZWRUaW1lICogMC41NSArIGkgKiAwLjMzKSAlIDE7XG4gICAgICBjb25zdCBzeCA9IFBoYXNlci5NYXRoLkxpbmVhcihiLmZyb21YLCBiLnRvWCwgdCk7XG4gICAgICBjb25zdCBzeSA9IFBoYXNlci5NYXRoLkxpbmVhcihiLmZyb21ZLCBiLnRvWSwgdCk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgYWxwaGEpO1xuICAgICAgZy5maWxsQ2lyY2xlKHN4LCBzeSwgNSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nVGV4dCh4OiBudW1iZXIsIHk6IG51bWJlciwgbWVzc2FnZTogc3RyaW5nLCBjb2xvcjogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHgsIHksIG1lc3NhZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzE0MWMyYicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg5NTApO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHR4dCxcbiAgICAgIHk6IHkgLSA0NCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDEzNTAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB0eHQuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0SHVkKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5jYWxsYmFja3MpIHJldHVybjtcbiAgICB0aGlzLmNhbGxiYWNrcy5vbkh1ZFVwZGF0ZSh7XG4gICAgICBzY3JlZW46IHRoaXMuc2NyZWVuLFxuICAgICAgcHJlc3N1cmU6IHRoaXMucHJlc3N1cmUsXG4gICAgICBwcmVzdGlnZTogdGhpcy5wcmVzdGlnZSxcbiAgICAgIGJlc3RQcmVzdGlnZTogdGhpcy5iZXN0UHJlc3RpZ2UsXG4gICAgICBicmVha3Rocm91Z2hzVW5sb2NrZWQ6IFsuLi50aGlzLmJyZWFrdGhyb3VnaHNVbmxvY2tlZF0sXG4gICAgICB3aWxkY2FyZHNVbmxvY2tlZDogdGhpcy53aWxkY2FyZHNVbmxvY2tlZCxcbiAgICAgIGZvcmdlcmllc0RlYnVua2VkOiB0aGlzLmZvcmdlcmllc0RlYnVua2VkLFxuICAgICAgZm9yZ2VyaWVzSW5MaWJyYXJ5OiB0aGlzLmNvdW50Rm9yZ2VyaWVzSW5MaWJyYXJ5KCksXG4gICAgICBjb3B5aXN0c0F2YWlsYWJsZTogdGhpcy5jb3B5aXN0cy5maWx0ZXIoKGMpID0+IGMuc3RhdGUgPT09ICdpZGxlJykubGVuZ3RoLFxuICAgICAgY29weWlzdHNUb3RhbDogdGhpcy5jb3B5aXN0cy5sZW5ndGgsXG4gICAgICBsZWN0dXJlQ29vbGRvd246IHRoaXMubGVjdHVyZUNvb2xkb3duLFxuICAgICAgbGVjdHVyZU1heENvb2xkb3duOiBMRUNUVVJFX0NPT0xET1dOLFxuICAgICAgY2FycmllZFNjcm9sbDogdGhpcy5wbGF5ZXJDYXJyaWVkU2Nyb2xsLFxuICAgICAgdmljdG9yeTogdGhpcy52aWN0b3J5LFxuICAgICAgZW5kbGVzc01vZGU6IHRoaXMuZW5kbGVzc01vZGUsXG4gICAgICBoaW50OiB0aGlzLmhpbnRUZXh0LFxuICAgIH0pO1xuICB9XG5cbiAgZ2V0RGVidWdTdGF0ZSgpOiBHYW1lU3RhdGVEZWJ1ZyB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogdGhpcy5zY3JlZW4sXG4gICAgICBzY29yZTogdGhpcy5wcmVzdGlnZSxcbiAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCBNYXRoLmNlaWwoKDEwMCAtIHRoaXMucHJlc3N1cmUpIC8gMjUpKSxcbiAgICAgIHByZXNzdXJlOiBNYXRoLnJvdW5kKHRoaXMucHJlc3N1cmUpLFxuICAgICAgYnJlYWt0aHJvdWdoczogdGhpcy5icmVha3Rocm91Z2hzVW5sb2NrZWQubGVuZ3RoLFxuICAgICAgd2lsZGNhcmRzOiB0aGlzLndpbGRjYXJkc1VubG9ja2VkLFxuICAgICAgZm9yZ2VyaWVzRGVidW5rZWQ6IHRoaXMuZm9yZ2VyaWVzRGVidW5rZWQsXG4gICAgICBjb3B5aXN0c0F2YWlsYWJsZTogdGhpcy5jb3B5aXN0cy5maWx0ZXIoKGMpID0+IGMuc3RhdGUgPT09ICdpZGxlJykubGVuZ3RoLFxuICAgICAgc2hpcHNEb2NrZWQ6IHRoaXMuc2hpcHMuZmlsdGVyKChzKSA9PiBzLnN0YXRlID09PSAnZG9ja2VkJykubGVuZ3RoLFxuICAgICAgZGVza1Njcm9sbHM6IHRoaXMuZGVza1Njcm9sbHMubGVuZ3RoLFxuICAgICAgcGxheWVyOiB7XG4gICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5wbGF5ZXJTcHJpdGU/LnggPz8gUk9UVU5EQV9YKSxcbiAgICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLnBsYXllclNwcml0ZT8ueSA/PyBST1RVTkRBX1kpLFxuICAgICAgICBjYXJyeWluZzogdGhpcy5wbGF5ZXJDYXJyaWVkU2Nyb2xsPy50aXRsZSA/PyBudWxsLFxuICAgICAgfSxcbiAgICAgIHZpY3Rvcnk6IHRoaXMudmljdG9yeSxcbiAgICB9O1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiaW1wb3J0IHtcbiAgQnJlYWt0aHJvdWdoRGVmLFxuICBSZWdpb25JZCxcbiAgUmVnaW9uTWV0YSxcbiAgU2Nyb2xsVGVtcGxhdGUsXG4gIFN1YmplY3RJZCxcbiAgU3ViamVjdFdpbmdEZWYsXG4gIFdpbGRjYXJkRGVmLFxufSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBXT1JMRF9XSURUSCA9IDE0NDA7XG5leHBvcnQgY29uc3QgV09STERfSEVJR0hUID0gODYwO1xuXG5leHBvcnQgY29uc3QgUkVHSU9OUzogUmVjb3JkPFJlZ2lvbklkLCBSZWdpb25NZXRhPiA9IHtcbiAgZ3JlZWNlOiB7XG4gICAgaWQ6ICdncmVlY2UnLFxuICAgIG5hbWU6ICdHcmVlY2UgJiBNZWRpdGVycmFuZWFuJyxcbiAgICBzaG9ydE5hbWU6ICdHcmVlY2UnLFxuICAgIGNvbG9yOiAweDI2NjJiOCxcbiAgICBoZXg6ICcjMjY2MmI4JyxcbiAgICBzYWlsVGludDogMHhkYmU5ZmYsXG4gICAgb3JpZ2luUG9ydDogJ0F0aGVucyAmIFJob2RlcycsXG4gIH0sXG4gIGVneXB0OiB7XG4gICAgaWQ6ICdlZ3lwdCcsXG4gICAgbmFtZTogJ1B0b2xlbWFpYyBFZ3lwdCcsXG4gICAgc2hvcnROYW1lOiAnRWd5cHQnLFxuICAgIGNvbG9yOiAweGQxOTQyNixcbiAgICBoZXg6ICcjYzI4MzFhJyxcbiAgICBzYWlsVGludDogMHhmZmVlYzIsXG4gICAgb3JpZ2luUG9ydDogJ01lbXBoaXMgJiBTeWVuZScsXG4gIH0sXG4gIHBlcnNpYToge1xuICAgIGlkOiAncGVyc2lhJyxcbiAgICBuYW1lOiAnQmFieWxvbiAmIFBlcnNpYScsXG4gICAgc2hvcnROYW1lOiAnUGVyc2lhJyxcbiAgICBjb2xvcjogMHg5YzNkNzIsXG4gICAgaGV4OiAnIzljM2Q3MicsXG4gICAgc2FpbFRpbnQ6IDB4ZjdkOWVhLFxuICAgIG9yaWdpblBvcnQ6ICdCYWJ5bG9uICYgU3VzYScsXG4gIH0sXG4gIGluZGlhOiB7XG4gICAgaWQ6ICdpbmRpYScsXG4gICAgbmFtZTogJ01hdXJ5YW4gSW5kaWEnLFxuICAgIHNob3J0TmFtZTogJ0luZGlhJyxcbiAgICBjb2xvcjogMHgyYTg1NTksXG4gICAgaGV4OiAnIzJhODU1OScsXG4gICAgc2FpbFRpbnQ6IDB4ZDVmNWU0LFxuICAgIG9yaWdpblBvcnQ6ICdQYXRhbGlwdXRyYSAmIEJhcnlnYXphJyxcbiAgfSxcbn07XG5cbmV4cG9ydCBjb25zdCBTVUJKRUNUX1dJTkdTOiBTdWJqZWN0V2luZ0RlZltdID0gW1xuICB7XG4gICAgaWQ6ICdnZW9tZXRyeScsXG4gICAgbmFtZTogJ0dlb21ldHJ5ICYgTWF0aCcsXG4gICAgc2hvcnROYW1lOiAnR2VvbWV0cnknLFxuICAgIHg6IDI0NSxcbiAgICB5OiAxOTUsXG4gICAgYWNjZW50Q29sb3I6IDB4MmE2NmM0LFxuICAgIGFjY2VudEhleDogJyMyYTY2YzQnLFxuICAgIHJlcXVpcmVkUmVnaW9uczogWydncmVlY2UnLCAnZWd5cHQnXSxcbiAgICBicmVha3Rocm91Z2hJZDogJ2VhcnRoc19jaXJjdW1mZXJlbmNlJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnYXN0cm9ub215JyxcbiAgICBuYW1lOiAnQXN0cm9ub215ICYgU3RhcnMnLFxuICAgIHNob3J0TmFtZTogJ0FzdHJvbm9teScsXG4gICAgeDogMTE5NSxcbiAgICB5OiAxOTUsXG4gICAgYWNjZW50Q29sb3I6IDB4N2IzZmExLFxuICAgIGFjY2VudEhleDogJyM3YjNmYTEnLFxuICAgIHJlcXVpcmVkUmVnaW9uczogWydncmVlY2UnLCAncGVyc2lhJ10sXG4gICAgYnJlYWt0aHJvdWdoSWQ6ICdwbGFuZXRhcnlfbW9kZWxzJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWVkaWNpbmUnLFxuICAgIG5hbWU6ICdNZWRpY2luZSAmIEFuYXRvbXknLFxuICAgIHNob3J0TmFtZTogJ01lZGljaW5lJyxcbiAgICB4OiAyNDUsXG4gICAgeTogNDQwLFxuICAgIGFjY2VudENvbG9yOiAweDJhODU1OSxcbiAgICBhY2NlbnRIZXg6ICcjMmE4NTU5JyxcbiAgICByZXF1aXJlZFJlZ2lvbnM6IFsnZWd5cHQnLCAnaW5kaWEnXSxcbiAgICBicmVha3Rocm91Z2hJZDogJ2hlbGxlbmlzdGljX21lZGljaW5lJyxcbiAgfSxcbiAge1xuICAgIGlkOiAnZ2VvZ3JhcGh5JyxcbiAgICBuYW1lOiAnRW5naW5lZXJpbmcgJiBNYXBzJyxcbiAgICBzaG9ydE5hbWU6ICdFbmdpbmVlcmluZycsXG4gICAgeDogMTE5NSxcbiAgICB5OiA0NDAsXG4gICAgYWNjZW50Q29sb3I6IDB4YzI1ZDJiLFxuICAgIGFjY2VudEhleDogJyNjMjVkMmInLFxuICAgIHJlcXVpcmVkUmVnaW9uczogWydncmVlY2UnLCAncGVyc2lhJ10sXG4gICAgYnJlYWt0aHJvdWdoSWQ6ICdoeWRyYXVsaWNfZW5naW5lZXJpbmcnLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEJSRUFLVEhST1VHSFM6IEJyZWFrdGhyb3VnaERlZltdID0gW1xuICB7XG4gICAgaWQ6ICdlYXJ0aHNfY2lyY3VtZmVyZW5jZScsXG4gICAgdGl0bGU6IFwiRWFydGgncyBDaXJjdW1mZXJlbmNlXCIsXG4gICAgd2luZ0lkOiAnZ2VvbWV0cnknLFxuICAgIHJlZ2lvbnM6IFsnZ3JlZWNlJywgJ2VneXB0J10sXG4gICAgc3VtbWFyeTogJ0dyZWVjZSArIEVneXB0IGluIEdlb21ldHJ5ICYgTWF0aCcsXG4gICAgZmFjdDogJ0J5IGNvbXBhcmluZyBub29uIHNoYWRvdyBhbmdsZXMgaW4gQWxleGFuZHJpYSAoR3JlZWsgZ2VvbWV0cnkpIHdpdGggRWd5cHRpYW4gcm95YWwgcGFjZS1zdXJ2ZXlvcnMgbWVhc3VyaW5nIHRoZSByb2FkIHRvIFN5ZW5lLCBFcmF0b3N0aGVuZXMgY2FsY3VsYXRlZCBFYXJ0aFx1MjAxOXMgY2lyY3VtZmVyZW5jZSB3aXRoaW4gMiUgb2YgaXRzIHRydWUgc2l6ZSEnLFxuICAgIHByZXN0aWdlQm9udXM6IDMwMCxcbiAgfSxcbiAge1xuICAgIGlkOiAncGxhbmV0YXJ5X21vZGVscycsXG4gICAgdGl0bGU6ICdIZWxpb2NlbnRyaWMgJiBQbGFuZXRhcnkgTW9kZWxzJyxcbiAgICB3aW5nSWQ6ICdhc3Ryb25vbXknLFxuICAgIHJlZ2lvbnM6IFsnZ3JlZWNlJywgJ3BlcnNpYSddLFxuICAgIHN1bW1hcnk6ICdHcmVlY2UgKyBQZXJzaWEgaW4gQXN0cm9ub215ICYgU3RhcnMnLFxuICAgIGZhY3Q6ICdBbGV4YW5kcmlhbiBzY2hvbGFycyBjb21iaW5lZCBHcmVlayBnZW9tZXRyaWMgbW9kZWxzIChsaWtlIEFyaXN0YXJjaHVzXHUyMDE5cyBzdW4tY2VudGVyZWQgaHlwb3RoZXNpcykgd2l0aCBjZW50dXJpZXMgb2YgQmFieWxvbmlhbiBlY2xpcHNlIGFuZCBwbGFuZXRhcnkgY2xheSB0YWJsZXRzIHRvIGNoYXJ0IHRoZSBoZWF2ZW5zLicsXG4gICAgcHJlc3RpZ2VCb251czogMzAwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdoZWxsZW5pc3RpY19tZWRpY2luZScsXG4gICAgdGl0bGU6ICdIZWxsZW5pc3RpYyBBbmF0b215ICYgTWVkaWNpbmUnLFxuICAgIHdpbmdJZDogJ21lZGljaW5lJyxcbiAgICByZWdpb25zOiBbJ2VneXB0JywgJ2luZGlhJ10sXG4gICAgc3VtbWFyeTogJ0VneXB0ICsgSW5kaWEgaW4gTWVkaWNpbmUgJiBBbmF0b215JyxcbiAgICBmYWN0OiAnSW4gQWxleGFuZHJpYSwgcGh5c2ljaWFucyBsaWtlIEhlcm9waGlsdXMgYmxlbmRlZCBFZ3lwdGlhbiBzdXJnaWNhbCBwYXB5cmkgYW5kIGFuYXRvbWljYWwga25vd2xlZGdlIHdpdGggSW5kaWFuIGJvdGFuaWNhbCByZW1lZGllcyBhbmQgR3JlZWsgY2xpbmljYWwgb2JzZXJ2YXRpb24sIG1hcHBpbmcgdGhlIGh1bWFuIHB1bHNlIGFuZCBuZXJ2b3VzIHN5c3RlbS4nLFxuICAgIHByZXN0aWdlQm9udXM6IDMwMCxcbiAgfSxcbiAge1xuICAgIGlkOiAnaHlkcmF1bGljX2VuZ2luZWVyaW5nJyxcbiAgICB0aXRsZTogJ0h5ZHJhdWxpYyAmIE1lY2hhbmljYWwgRW5naW5lZXJpbmcnLFxuICAgIHdpbmdJZDogJ2dlb2dyYXBoeScsXG4gICAgcmVnaW9uczogWydncmVlY2UnLCAncGVyc2lhJ10sXG4gICAgc3VtbWFyeTogJ0dyZWVjZSArIFBlcnNpYSBpbiBFbmdpbmVlcmluZyAmIE1hcHMnLFxuICAgIGZhY3Q6ICdDb21iaW5pbmcgR3JlZWsgZ2VhciBhbmQgbGV2ZXIgdGhlb3J5IChBcmNoaW1lZGVzICYgQ3Rlc2liaXVzKSB3aXRoIFBlcnNpYW4gdW5kZXJncm91bmQgcWFuYXQgYXF1ZWR1Y3RzIGFuZCBFZ3lwdGlhbiBOaWxlIHdhdGVyLWxpZnRlcnMgYmlydGhlZCB3YXRlciBjbG9ja3MsIGZvcmNlIHB1bXBzLCBhbmQgaXJyaWdhdGlvbiBzY3Jld3MhJyxcbiAgICBwcmVzdGlnZUJvbnVzOiAzMDAsXG4gIH0sXG5dO1xuXG5leHBvcnQgY29uc3QgV0lMRENBUkRTOiBXaWxkY2FyZERlZltdID0gW1xuICB7XG4gICAgaWQ6ICd3YXRlcl9vcmdhbicsXG4gICAgdGl0bGU6ICdIeWRyYXVsaXMgV2F0ZXIgT3JnYW4nLFxuICAgIGZhY3Q6ICdVbmV4cGVjdGVkIGNyb3NzLXdpbmcgc3luZXJneSEgQmxlbmRpbmcgbXVzaWMgdGhlb3J5IHdpdGggaHlkcmF1bGljIHByZXNzdXJlIGluc3BpcmVkIEN0ZXNpYml1c1x1MjAxOXMgd2F0ZXItcG93ZXJlZCBwaXBlIG9yZ2FuXHUyMDE0YW4gYW5jaWVudCBBbGV4YW5kcmlhbiBtYXJ2ZWwuJyxcbiAgICBwcmVzdGlnZUJvbnVzOiAxODAsXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RlbXBsZV9kb29ycycsXG4gICAgdGl0bGU6ICdTdGVhbS1Qb3dlcmVkIFRlbXBsZSBEb29ycycsXG4gICAgZmFjdDogJ01peGluZyBtZWNoYW5pY2FsIGdlb21ldHJ5IHdpdGggcml0dWFsIGFyY2hpdGVjdHVyZSBzcGFya2VkIEhlcm8gb2YgQWxleGFuZHJpYVx1MjAxOXMgZmFtb3VzIGF1dG9tYXRpYyB0ZW1wbGUgZG9vcnMgcG93ZXJlZCBieSBoZWF0ZWQgYWlyIGFuZCBjb3VudGVyd2VpZ2h0cyEnLFxuICAgIHByZXN0aWdlQm9udXM6IDE4MCxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3Rhcl9zcGljZV9jaGFydCcsXG4gICAgdGl0bGU6ICdNb25zb29uIFN0YXItTmF2aWdhdGlvbiBDaGFydCcsXG4gICAgZmFjdDogJ1BhaXJpbmcgSW5kaWFuIE9jZWFuIHdpbmQgbG9ncyB3aXRoIE1lZGl0ZXJyYW5lYW4gYXN0cm9ub215IGhlbHBlZCBIZWxsZW5pc3RpYyBzYWlsb3JzIGNyb3NzIHRoZSBvcGVuIHNlYSBkaXJlY3RseSB0byBJbmRpYSB1c2luZyBzZWFzb25hbCBtb25zb29uIHdpbmRzLicsXG4gICAgcHJlc3RpZ2VCb251czogMTgwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdoYXJtb25pY19wdWxzZScsXG4gICAgdGl0bGU6ICdNdXNpY2FsIFB1bHNlLVJhdGlvIFRyZWF0aXNlJyxcbiAgICBmYWN0OiAnQmxlbmRpbmcgbWF0aGVtYXRpY2FsIHJhdGlvcyB3aXRoIG1lZGljYWwgb2JzZXJ2YXRpb24gbGVkIEFsZXhhbmRyaWFuIGRvY3RvcnMgdG8gbWVhc3VyZSBodW1hbiBoZWFydGJlYXRzIHVzaW5nIG11c2ljYWwgcmh5dGhtIHBhdHRlcm5zIScsXG4gICAgcHJlc3RpZ2VCb251czogMTgwLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwaGFyb3NfbWlycm9yJyxcbiAgICB0aXRsZTogJ1BoYXJvcyBMaWdodGhvdXNlIE1pcnJvciBPcHRpY3MnLFxuICAgIGZhY3Q6ICdDcm9zcy1wb2xsaW5hdGluZyBicm9uemUgbWV0YWxsdXJneSB3aXRoIEdyZWVrIGdlb21ldHJ5IHJlZmluZWQgdGhlIGdyZWF0IGN1cnZlZCBtaXJyb3JzIGF0b3AgdGhlIExpZ2h0aG91c2Ugb2YgQWxleGFuZHJpYSwgdmlzaWJsZSBtaWxlcyBvdXQgdG8gc2VhLicsXG4gICAgcHJlc3RpZ2VCb251czogMTgwLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEFVVEhFTlRJQ19TQ1JPTExTOiBTY3JvbGxUZW1wbGF0ZVtdID0gW1xuICAvLyBHZW9tZXRyeSAmIE1hdGhcbiAge1xuICAgIHRlbXBsYXRlSWQ6ICdncl9zaGFkb3cnLFxuICAgIHRpdGxlOiAnU2hhZG93LUFuZ2xlIEdlb21ldHJ5JyxcbiAgICBzY2hvbGFyOiAnRXJhdG9zdGhlbmVzJyxcbiAgICByZWdpb246ICdncmVlY2UnLFxuICAgIHN1YmplY3Q6ICdnZW9tZXRyeScsXG4gICAgZmFjdDogJ01lYXN1cmVzIHRoZSA3LjJcdTAwQjAgbm9vbiBzdW4gYW5nbGUgaW4gQWxleGFuZHJpYSBkdXJpbmcgdGhlIHN1bW1lciBzb2xzdGljZS4nLFxuICAgIGlzRm9yZ2VyeTogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICB0ZW1wbGF0ZUlkOiAnZWdfc3VydmV5JyxcbiAgICB0aXRsZTogJ1N5ZW5lIFJveWFsIFBhY2UgUmVjb3JkcycsXG4gICAgc2Nob2xhcjogJ0VneXB0aWFuIEJlbWF0aXN0cycsXG4gICAgcmVnaW9uOiAnZWd5cHQnLFxuICAgIHN1YmplY3Q6ICdnZW9tZXRyeScsXG4gICAgZmFjdDogJ1ByZWNpc2UgTmlsZS12YWxsZXkgc3VydmV5aW5nIHJlY29yZHMgbWVhc3VyaW5nIDUsMDAwIHN0YWRpYSBmcm9tIFN5ZW5lIHRvIEFsZXhhbmRyaWEuJyxcbiAgICBpc0Zvcmdlcnk6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgdGVtcGxhdGVJZDogJ2dyX2VsZW1lbnRzJyxcbiAgICB0aXRsZTogJ0VsZW1lbnRzIG9mIEdlb21ldHJ5JyxcbiAgICBzY2hvbGFyOiAnRXVjbGlkIG9mIEFsZXhhbmRyaWEnLFxuICAgIHJlZ2lvbjogJ2dyZWVjZScsXG4gICAgc3ViamVjdDogJ2dlb21ldHJ5JyxcbiAgICBmYWN0OiAnQXhpb21zIGFuZCBwcm9vZnMgb2YgcGxhbmUgYW5kIHNvbGlkIGdlb21ldHJ5IHRhdWdodCBmb3Igb3ZlciB0d28gbWlsbGVubmlhLicsXG4gICAgaXNGb3JnZXJ5OiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIHRlbXBsYXRlSWQ6ICdpbl9udW1lcmFscycsXG4gICAgdGl0bGU6ICdTYW5za3JpdCBDYWxjdWxhdGlvbiBTdXRyYXMnLFxuICAgIHNjaG9sYXI6ICdJbmRpYW4gTWF0aGVtYXRpY2lhbnMnLFxuICAgIHJlZ2lvbjogJ2luZGlhJyxcbiAgICBzdWJqZWN0OiAnZ2VvbWV0cnknLFxuICAgIGZhY3Q6ICdDbGV2ZXIgZ2VvbWV0cmljIGNob3JkIG1ldGhvZHMgYW5kIHBvc2l0aW9uYWwgYXJpdGhtZXRpYyB0cmFkZWQgdmlhIFJlZCBTZWEgcG9ydHMuJyxcbiAgICBpc0Zvcmdlcnk6IGZhbHNlLFxuICB9LFxuXG4gIC8vIEFzdHJvbm9teSAmIFN0YXJzXG4gIHtcbiAgICB0ZW1wbGF0ZUlkOiAnZ3JfaGVsaW9jZW50cmljJyxcbiAgICB0aXRsZTogJ09uIHRoZSBTaXplcyBvZiBTdW4gJiBNb29uJyxcbiAgICBzY2hvbGFyOiAnQXJpc3RhcmNodXMgb2YgU2Ftb3MnLFxuICAgIHJlZ2lvbjogJ2dyZWVjZScsXG4gICAgc3ViamVjdDogJ2FzdHJvbm9teScsXG4gICAgZmFjdDogJ1Byb3Bvc2VzIGEgYm9sZCBnZW9tZXRyaWMgbW9kZWwgcGxhY2luZyB0aGUgU3VuIGF0IHRoZSBjZW50ZXIgb2YgdGhlIHBsYW5ldGFyeSBzeXN0ZW0uJyxcbiAgICBpc0Zvcmdlcnk6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgdGVtcGxhdGVJZDogJ3BlX2VjbGlwc2VzJyxcbiAgICB0aXRsZTogJ0JhYnlsb25pYW4gRWNsaXBzZSBUYWJsZXMnLFxuICAgIHNjaG9sYXI6ICdDaGFsZGVhbiBBc3Ryb25vbWVycycsXG4gICAgcmVnaW9uOiAncGVyc2lhJyxcbiAgICBzdWJqZWN0OiAnYXN0cm9ub215JyxcbiAgICBmYWN0OiAnU2l4IGNlbnR1cmllcyBvZiBtZXRpY3Vsb3VzIGx1bmFyIGFuZCBwbGFuZXRhcnkgY3ljbGUgb2JzZXJ2YXRpb25zIGZyb20gQmFieWxvbi4nLFxuICAgIGlzRm9yZ2VyeTogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICB0ZW1wbGF0ZUlkOiAncGVfem9kaWFjJyxcbiAgICB0aXRsZTogJzM2MC1EZWdyZWUgU2t5IENvb3JkaW5hdGVzJyxcbiAgICBzY2hvbGFyOiAnU2VsZXVjaWQgU2NyaWJlcycsXG4gICAgcmVnaW9uOiAncGVyc2lhJyxcbiAgICBzdWJqZWN0OiAnYXN0cm9ub215JyxcbiAgICBmYWN0OiAnQmFzZS02MCBhbmd1bGFyIG1lYXN1cmVtZW50cyBkaXZpZGluZyB0aGUgc2t5IGNpcmNsZSBpbnRvIDM2MCBkZWdyZWVzLicsXG4gICAgaXNGb3JnZXJ5OiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIHRlbXBsYXRlSWQ6ICdlZ19kZWNhbnMnLFxuICAgIHRpdGxlOiAnTmlsZSBTdGFyLUNsb2NrIERlY2FucycsXG4gICAgc2Nob2xhcjogJ1RlbXBsZSBvZiBIZWxpb3BvbGlzJyxcbiAgICByZWdpb246ICdlZ3lwdCcsXG4gICAgc3ViamVjdDogJ2FzdHJvbm9teScsXG4gICAgZmFjdDogJ1RyYWNrcyBTaXJpdXNcdTIwMTlzIGhlbGlhY2FsIHJpc2luZyB0byBwcmVkaWN0IHRoZSBhbm51YWwgTmlsZSBmbG9vZC4nLFxuICAgIGlzRm9yZ2VyeTogZmFsc2UsXG4gIH0sXG5cbiAgLy8gTWVkaWNpbmUgJiBBbmF0b215XG4gIHtcbiAgICB0ZW1wbGF0ZUlkOiAnZWdfcGFweXJpJyxcbiAgICB0aXRsZTogJ1N1cmdpY2FsICYgQW5hdG9teSBQYXB5cmknLFxuICAgIHNjaG9sYXI6ICdNZW1waGlzIFBoeXNpY2lhbnMnLFxuICAgIHJlZ2lvbjogJ2VneXB0JyxcbiAgICBzdWJqZWN0OiAnbWVkaWNpbmUnLFxuICAgIGZhY3Q6ICdDZW50dXJpZXMgb2YgRWd5cHRpYW4gd291bmQgY2FyZSwgc3BsaW50aW5nLCBhbmQgZGV0YWlsZWQgYW5hdG9taWNhbCBzdHVkeS4nLFxuICAgIGlzRm9yZ2VyeTogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICB0ZW1wbGF0ZUlkOiAnaW5faGVyYmFsaXNtJyxcbiAgICB0aXRsZTogJ0F5dXJ2ZWRpYyBCb3RhbmljYWwgQ29kZXgnLFxuICAgIHNjaG9sYXI6ICdNYXVyeWFuIEhlcmJhbGlzdHMnLFxuICAgIHJlZ2lvbjogJ2luZGlhJyxcbiAgICBzdWJqZWN0OiAnbWVkaWNpbmUnLFxuICAgIGZhY3Q6ICdDYXRhbG9ncyBodW5kcmVkcyBvZiBtZWRpY2luYWwgc3BpY2VzLCByb290cywgYW5kIHN1cmdpY2FsIGhlcmJzIGZyb20gSW5kaWEuJyxcbiAgICBpc0Zvcmdlcnk6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgdGVtcGxhdGVJZDogJ2dyX3B1bHNlJyxcbiAgICB0aXRsZTogJ1RyZWF0aXNlIG9uIHRoZSBIdW1hbiBQdWxzZScsXG4gICAgc2Nob2xhcjogJ0hlcm9waGlsdXMnLFxuICAgIHJlZ2lvbjogJ2dyZWVjZScsXG4gICAgc3ViamVjdDogJ21lZGljaW5lJyxcbiAgICBmYWN0OiAnRGlzdGluZ3Vpc2hlcyBhcnRlcmllcyBmcm9tIHZlaW5zIGFuZCBjb25uZWN0cyBuZXJ2ZXMgZGlyZWN0bHkgdG8gdGhlIGJyYWluLicsXG4gICAgaXNGb3JnZXJ5OiBmYWxzZSxcbiAgfSxcblxuICAvLyBFbmdpbmVlcmluZyAmIE1hcHNcbiAge1xuICAgIHRlbXBsYXRlSWQ6ICdncl9zY3JldycsXG4gICAgdGl0bGU6ICdTcGlyYWwgV2F0ZXItU2NyZXcgUGxhbnMnLFxuICAgIHNjaG9sYXI6ICdBcmNoaW1lZGVzICYgQ3Rlc2liaXVzJyxcbiAgICByZWdpb246ICdncmVlY2UnLFxuICAgIHN1YmplY3Q6ICdnZW9ncmFwaHknLFxuICAgIGZhY3Q6ICdNZWNoYW5pY2FsIGdlYXJzLCBicm9uemUgcGlzdG9ucywgYW5kIHNwaXJhbCBzY3Jld3MgdGhhdCBsaWZ0IHdhdGVyIGVmZm9ydGxlc3NseS4nLFxuICAgIGlzRm9yZ2VyeTogZmFsc2UsXG4gIH0sXG4gIHtcbiAgICB0ZW1wbGF0ZUlkOiAncGVfcWFuYXQnLFxuICAgIHRpdGxlOiAnUGVyc2lhbiBRYW5hdCBBcXVlZHVjdHMnLFxuICAgIHNjaG9sYXI6ICdTdXNhIENhbmFsIEVuZ2luZWVycycsXG4gICAgcmVnaW9uOiAncGVyc2lhJyxcbiAgICBzdWJqZWN0OiAnZ2VvZ3JhcGh5JyxcbiAgICBmYWN0OiAnR2VudGx5IHNsb3BlZCB1bmRlcmdyb3VuZCBjaGFubmVscyB0cmFuc3BvcnRpbmcgbW91bnRhaW4gd2F0ZXIgYWNyb3NzIGFyaWQgcGxhaW5zLicsXG4gICAgaXNGb3JnZXJ5OiBmYWxzZSxcbiAgfSxcbiAge1xuICAgIHRlbXBsYXRlSWQ6ICdlZ19uaWxvbWV0ZXInLFxuICAgIHRpdGxlOiAnTmlsb21ldGVyICYgSXJyaWdhdGlvbiBNYXBzJyxcbiAgICBzY2hvbGFyOiAnUHRvbGVtYWljIEh5ZHJvbG9naXN0cycsXG4gICAgcmVnaW9uOiAnZWd5cHQnLFxuICAgIHN1YmplY3Q6ICdnZW9ncmFwaHknLFxuICAgIGZhY3Q6ICdTdG9uZSBnYXVnZXMgYW5kIGJhc2luIGNhbmFscyBiYWxhbmNpbmcgTmlsZSBmbG9vZHdhdGVycyBmb3IgRWd5cHRpYW4gaGFydmVzdHMuJyxcbiAgICBpc0Zvcmdlcnk6IGZhbHNlLFxuICB9LFxuICB7XG4gICAgdGVtcGxhdGVJZDogJ2luX21vbnNvb24nLFxuICAgIHRpdGxlOiAnRXJ5dGhyYWVhbiBTZWEgVHJhZGUgTG9nJyxcbiAgICBzY2hvbGFyOiAnSW5kaWFuIE9jZWFuIE5hdmlnYXRvcnMnLFxuICAgIHJlZ2lvbjogJ2luZGlhJyxcbiAgICBzdWJqZWN0OiAnZ2VvZ3JhcGh5JyxcbiAgICBmYWN0OiAnTWFwcyBoYXJib3JzIGFuZCBzZWFzb25hbCB3aW5kcyBsaW5raW5nIEFsZXhhbmRyaWFcdTIwMTlzIFJlZCBTZWEgcG9ydHMgdG8gSW5kaWEuJyxcbiAgICBpc0Zvcmdlcnk6IGZhbHNlLFxuICB9LFxuXTtcblxuZXhwb3J0IGNvbnN0IEZPUkdFRF9TQ1JPTExTOiBTY3JvbGxUZW1wbGF0ZVtdID0gW1xuICB7XG4gICAgdGVtcGxhdGVJZDogJ2Zha2VfZmxhdCcsXG4gICAgdGl0bGU6ICdUcmVhdGlzZSBvbiB0aGUgQ3ViZSBFYXJ0aCcsXG4gICAgc2Nob2xhcjogJ1x1MjAxQ0RlZmluaXRlbHkgQXJpc3RvdGxlXHUyMDFEJyxcbiAgICByZWdpb246ICdncmVlY2UnLFxuICAgIHN1YmplY3Q6ICdnZW9tZXRyeScsXG4gICAgZmFjdDogJ0NsYWltcyB0aGUgTWVkaXRlcnJhbmVhbiBpcyBhIGdpYW50IG1hcmJsZSBiYXRodHViIGhlbGQgdXAgYnkgZG9scGhpbnMuJyxcbiAgICBpc0Zvcmdlcnk6IHRydWUsXG4gICAgY2x1ZTogJ1N1c3BpY2lvdXMgc2VhbCEgU2lnbmVkIFx1MjAxQ0RlZmluaXRlbHkgQXJpc3RvdGxlXHUyMDFEIGluIGZyZXNoIHdldCBpbmsuJyxcbiAgfSxcbiAge1xuICAgIHRlbXBsYXRlSWQ6ICdmYWtlX3N0YXJzJyxcbiAgICB0aXRsZTogJ0NoZWVzZS1Nb29uIFN0YXIgQ2hhcnRzJyxcbiAgICBzY2hvbGFyOiAnVW5rbm93biBEb2NrIFBlZGRsZXInLFxuICAgIHJlZ2lvbjogJ3BlcnNpYScsXG4gICAgc3ViamVjdDogJ2FzdHJvbm9teScsXG4gICAgZmFjdDogJ0luc2lzdHMgZWNsaXBzZXMgaGFwcGVuIHdoZW4gZ2lhbnQgc2t5LWdvYXRzIG5pYmJsZSBvbiB0aGUgTW9vbi4nLFxuICAgIGlzRm9yZ2VyeTogdHJ1ZSxcbiAgICBjbHVlOiAnQ3JhY2tlZCB3YXggc2VhbCAmIHNtdWRnZWQgZm9yZ2VkIGN1bmVpZm9ybSEnLFxuICB9LFxuICB7XG4gICAgdGVtcGxhdGVJZDogJ2Zha2VfZWxpeGlyJyxcbiAgICB0aXRsZTogJ0dvbGQtRHVzdCBTbmFpbCBFbGl4aXInLFxuICAgIHNjaG9sYXI6ICdTZWxmLVByb2NsYWltZWQgT3JhY2xlJyxcbiAgICByZWdpb246ICdlZ3lwdCcsXG4gICAgc3ViamVjdDogJ21lZGljaW5lJyxcbiAgICBmYWN0OiAnUHJvbWlzZXMgaW5zdGFudCBpbnZpc2liaWxpdHkgaWYgeW91IHN3YWxsb3cgdGhyZWUgYnJvbnplIGNvaW5zIGF0IG5vb24uJyxcbiAgICBpc0Zvcmdlcnk6IHRydWUsXG4gICAgY2x1ZTogJ0NvdW50ZXJmZWl0IHBhcHlydXMhIENvbnRhaW5zIG9idmlvdXMgY2hhcmxhdGFuIG5vbnNlbnNlLicsXG4gIH0sXG4gIHtcbiAgICB0ZW1wbGF0ZUlkOiAnZmFrZV9yaXZlcicsXG4gICAgdGl0bGU6ICdNYXAgb2YgdGhlIFVwaGlsbCBOaWxlJyxcbiAgICBzY2hvbGFyOiAnU2hhZHkgTWVyY2hhbnQnLFxuICAgIHJlZ2lvbjogJ2luZGlhJyxcbiAgICBzdWJqZWN0OiAnZ2VvZ3JhcGh5JyxcbiAgICBmYWN0OiAnRHJhd3MgQWxleGFuZHJpYSB1cHNpZGUgZG93biBhbmQgY2xhaW1zIHJpdmVycyBmbG93IHVwaGlsbCBvbiBUdWVzZGF5cy4nLFxuICAgIGlzRm9yZ2VyeTogdHJ1ZSxcbiAgICBjbHVlOiAnRm9yZ2VyeSBhbGVydCEgU2xvcHB5IGNvdW50ZXJmZWl0IGluayBhbmQgYWJzdXJkIGdlb2dyYXBoeS4nLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldFdpbmdEZWYoaWQ6IFN1YmplY3RJZCk6IFN1YmplY3RXaW5nRGVmIHtcbiAgcmV0dXJuIFNVQkpFQ1RfV0lOR1MuZmluZCgodykgPT4gdy5pZCA9PT0gaWQpIHx8IFNVQkpFQ1RfV0lOR1NbMF07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRCcmVha3Rocm91Z2hGb3JXaW5nKGlkOiBTdWJqZWN0SWQpOiBCcmVha3Rocm91Z2hEZWYgfCB1bmRlZmluZWQge1xuICByZXR1cm4gQlJFQUtUSFJPVUdIUy5maW5kKChiKSA9PiBiLndpbmdJZCA9PT0gaWQpO1xufVxuIiwgIi8qKlxuICogQGZpbGVvdmVydmlldyBFbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIHBsdW1iaW5nIGZvciBQaWxsb3dmb3J0IFdlYiBnYW1lcy5cbiAqXG4gKiBIYW5kbGVzIGZpcnN0LWdlc3R1cmUgQXVkaW9Db250ZXh0IHVubG9jaywgaWZyYW1lLXNhZmUgYGZldGNoKHN0cmluZylgIGF1ZGlvXG4gKiBsb2FkaW5nLCBsb29waW5nIEJHTSB3aXRoIGNyb3NzZmFkZS9zdG9wLCByYXRlLWxpbWl0ZWQgb25lLXNob3QgU0ZYLCB2b2x1bWVcbiAqIGJ1c2VzLCBhbmQgb3B0aW9uYWwgbXV0ZSBwZXJzaXN0ZW5jZS4gQ29udGFpbnMgbm8gcHJlc2V0IHNvdW5kczsgZXhwb3Nlc1xuICogYGNvbnRleHRgIGFuZCBgc2Z4R2FpbmAvYGJnbUdhaW5gIHNvIGdhbWVzIHdpdGggY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMgY2FuXG4gKiBjb25uZWN0IGludG8gdGhlIHNhbWUgdW5sb2NrZWQsIG11dGUtYXdhcmUgYnVzLlxuICovXG5cbmltcG9ydCB7bG9hZFN0YXRlLCBzYXZlU3RhdGV9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0nO1xuXG4vKiogT3B0aW9ucyBmb3IgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9PcHRpb25zIHtcbiAgLyoqIEluaXRpYWwgQkdNIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjUuICovXG4gIGJnbVZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgU0ZYIGJ1cyBnYWluIGluIFswLCAxXS4gRGVmYXVsdCAwLjguICovXG4gIHNmeFZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEluaXRpYWwgbXV0ZSBzdGF0ZSAob3ZlcnJpZGRlbiBpZiBgbXV0ZVN0b3JhZ2VLZXlgIGhhcyBhIHNhdmVkIHZhbHVlKS4gKi9cbiAgbXV0ZWQ/OiBib29sZWFuO1xuICAvKiogV2hlbiBzZXQsIGxvYWRzIGFuZCBwZXJzaXN0cyB0aGUgbXV0ZSBib29sZWFuIHVuZGVyIHRoaXMgc3RvcmFnZSBrZXkuICovXG4gIG11dGVTdG9yYWdlS2V5Pzogc3RyaW5nO1xuICAvKiogRGVmYXVsdCBtaW5pbXVtIG1zIGJldHdlZW4gaWRlbnRpY2FsIFNGWCBwbGF5cy4gRGVmYXVsdCA0MC4gKi9cbiAgZGVmYXVsdFNmeE1pbkdhcE1zPzogbnVtYmVyO1xuICAvKiogVGVzdCBob29rIGZvciBzdXBwbHlpbmcgYSBmYWtlIEF1ZGlvQ29udGV4dC4gKi9cbiAgY3JlYXRlQ29udGV4dD86ICgpID0+IEF1ZGlvQ29udGV4dDtcbiAgLyoqIFRlc3QgaG9vayBmb3IgdGhlIG1vbm90b25pYyBjbG9jayAobXMpLiBEZWZhdWx0cyB0byBgcGVyZm9ybWFuY2Uubm93YC4gKi9cbiAgbm93PzogKCkgPT4gbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheUJnbSgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBCZ21QbGF5T3B0aW9ucyB7XG4gIGxvb3A/OiBib29sZWFuO1xuICAvKiogUGVyLXRyYWNrIGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogT3B0aW9uYWwgZmFkZS1pbi9vdXQgZHVyYXRpb24gaW4gbXMuIERlZmF1bHQgMC4gKi9cbiAgZmFkZU1zPzogbnVtYmVyO1xufVxuXG4vKiogT3B0aW9ucyBmb3IgcGxheVNmeCgpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBTZnhQbGF5T3B0aW9ucyB7XG4gIC8qKiBQZXItcGxheSBnYWluIG11bHRpcGxpZXIgaW4gWzAsIDFdLiBEZWZhdWx0IDEuICovXG4gIHZvbHVtZT86IG51bWJlcjtcbiAgLyoqIEJhc2UgcGxheWJhY2sgcmF0ZS4gRGVmYXVsdCAxLiAqL1xuICByYXRlPzogbnVtYmVyO1xuICAvKiogUmFuZG9tIFx1MDBCMSBwbGF5YmFjayByYXRlIHNwcmVhZCAoZS5nLiAwLjA4IFx1MjE5MiBbcmF0ZS0wLjA4LCByYXRlKzAuMDhdKS4gKi9cbiAgaml0dGVyPzogbnVtYmVyO1xuICAvKiogTWluaW11bSBtcyBiZXR3ZWVuIHBsYXlzIG9mIHRoZSBzYW1lIGtleS4gRGVmYXVsdHMgdG8gYGRlZmF1bHRTZnhNaW5HYXBNc2AuICovXG4gIG1pbkdhcE1zPzogbnVtYmVyO1xufVxuXG4vKiogSGFuZGxlIHJldHVybmVkIGJ5IGNyZWF0ZUF1ZGlvKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1ZGlvTWFuYWdlciB7XG4gIC8qKiBVbmxvY2tlZCBBdWRpb0NvbnRleHQgKG51bGwgYmVmb3JlIGZpcnN0IHVubG9jayBvciB3aGVuIHVuc3VwcG9ydGVkKS4gKi9cbiAgcmVhZG9ubHkgY29udGV4dDogQXVkaW9Db250ZXh0IHwgbnVsbDtcbiAgLyoqIEJHTSBnYWluIGJ1cyBmb3IgY3VzdG9tIHJvdXRpbmcuICovXG4gIHJlYWRvbmx5IGJnbUdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIFNGWCBnYWluIGJ1cyBmb3IgY3VzdG9tIFdlYiBBdWRpbyBzeW50aHMuICovXG4gIHJlYWRvbmx5IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbDtcbiAgLyoqIExhemlseSBjcmVhdGVzIGFuZCByZXN1bWVzIHRoZSBBdWRpb0NvbnRleHQ7IHNhZmUgdG8gY2FsbCByZXBlYXRlZGx5LiAqL1xuICB1bmxvY2soKTogUHJvbWlzZTx2b2lkPjtcbiAgLyoqIFByZWxvYWRzIG5hbWVkIGF1ZGlvIFVSTHMgaW4gcGFyYWxsZWw7IG5ldmVyIHJlamVjdHMgb24gbWlzc2luZyBmaWxlcy4gKi9cbiAgbG9hZChcbiAgICB0cmFja3M6IFJlY29yZDxzdHJpbmcsIHN0cmluZyB8IFVSTD4sXG4gICk6IFByb21pc2U8e2xvYWRlZDogc3RyaW5nW107IGZhaWxlZDogc3RyaW5nW119PjtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgbG9vcGluZyBCR00uICovXG4gIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IEJnbVBsYXlPcHRpb25zKTogdm9pZDtcbiAgLyoqIFN0b3BzIGFjdGl2ZSBCR00gKHdpdGggb3B0aW9uYWwgZmFkZS1vdXQgaW4gbXMpLiAqL1xuICBzdG9wQmdtKGZhZGVNcz86IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBQbGF5cyBhIHByZWxvYWRlZCBrZXkgb3IgVVJMIGFzIGEgb25lLXNob3QgU0ZYLiAqL1xuICBwbGF5U2Z4KGtleU9yVXJsOiBzdHJpbmcsIG9wdGlvbnM/OiBTZnhQbGF5T3B0aW9ucyk6IHZvaWQ7XG4gIHNldE11dGVkKG11dGVkOiBib29sZWFuKTogdm9pZDtcbiAgdG9nZ2xlTXV0ZSgpOiBib29sZWFuO1xuICBpc011dGVkKCk6IGJvb2xlYW47XG4gIHNldEJnbVZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIHNldFNmeFZvbHVtZSh2b2x1bWU6IG51bWJlcik6IHZvaWQ7XG4gIC8qKiBTdG9wcyBhdWRpbywgcmVtb3ZlcyBnZXN0dXJlIGxpc3RlbmVycywgYW5kIGNsb3NlcyB0aGUgQXVkaW9Db250ZXh0LiAqL1xuICBkaXNwb3NlKCk6IHZvaWQ7XG59XG5cbmZ1bmN0aW9uIGNsYW1wMDEodjogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIE51bWJlci5pc0Zpbml0ZSh2KSA/IE1hdGgubWluKDEsIE1hdGgubWF4KDAsIHYpKSA6IDA7XG59XG5cbmFzeW5jIGZ1bmN0aW9uIHJlYWRTYXZlZE11dGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPGJvb2xlYW4gfCBudWxsPiB7XG4gIGNvbnN0IHZhbCA9IGF3YWl0IGxvYWRTdGF0ZTxib29sZWFuIHwgbnVsbD4oa2V5LCBudWxsKTtcbiAgcmV0dXJuIHR5cGVvZiB2YWwgPT09ICdib29sZWFuJyA/IHZhbCA6IG51bGw7XG59XG5cbmZ1bmN0aW9uIHdyaXRlU2F2ZWRNdXRlKGtleTogc3RyaW5nLCBtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICB2b2lkIHNhdmVTdGF0ZShrZXksIG11dGVkKTtcbn1cblxuLyoqIENyZWF0ZXMgYW4gZW5naW5lLWFnbm9zdGljIFdlYiBBdWRpbyBtYW5hZ2VyIHdpdGggYXV0b21hdGljIGdlc3R1cmUgdW5sb2NrLiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZUF1ZGlvKG9wdGlvbnM6IEF1ZGlvT3B0aW9ucyA9IHt9KTogQXVkaW9NYW5hZ2VyIHtcbiAgbGV0IGJnbVZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5iZ21Wb2x1bWUgPz8gMC41KTtcbiAgbGV0IHNmeFZvbHVtZSA9IGNsYW1wMDEob3B0aW9ucy5zZnhWb2x1bWUgPz8gMC44KTtcbiAgbGV0IG11dGVkID0gQm9vbGVhbihvcHRpb25zLm11dGVkID8/IGZhbHNlKTtcbiAgY29uc3QgbXV0ZVN0b3JhZ2VLZXkgPSBvcHRpb25zLm11dGVTdG9yYWdlS2V5O1xuICBjb25zdCBkZWZhdWx0U2Z4TWluR2FwTXMgPSBNYXRoLm1heCgwLCBvcHRpb25zLmRlZmF1bHRTZnhNaW5HYXBNcyA/PyA0MCk7XG4gIGNvbnN0IG5vdyA9IG9wdGlvbnMubm93ID8/ICgoKSA9PiBwZXJmb3JtYW5jZS5ub3coKSk7XG5cbiAgbGV0IGN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIGxldCBtYXN0ZXJHYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IHNmeEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBkaXNwb3NlZCA9IGZhbHNlO1xuICBsZXQgbXV0ZUV4cGxpY2l0bHlTZXQgPSBmYWxzZTtcblxuICBjb25zdCByYXdCeXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBBcnJheUJ1ZmZlcj4oKTtcbiAgY29uc3QgZGVjb2RlZCA9IG5ldyBNYXA8c3RyaW5nLCBBdWRpb0J1ZmZlcj4oKTtcbiAgY29uc3QgcGVuZGluZ0xvYWRzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8dm9pZD4+KCk7XG4gIGNvbnN0IHJlZ2lzdGVyZWRLZXlzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGNvbnN0IHBlbmRpbmdEZWNvZGVzID0gbmV3IE1hcDxzdHJpbmcsIFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPj4oKTtcbiAgY29uc3QgbGFzdFNmeEF0ID0gbmV3IE1hcDxzdHJpbmcsIG51bWJlcj4oKTtcblxuICBsZXQgY3VycmVudEJnbToge1xuICAgIGtleTogc3RyaW5nO1xuICAgIHNvdXJjZTogQXVkaW9CdWZmZXJTb3VyY2VOb2RlO1xuICAgIGdhaW46IEdhaW5Ob2RlO1xuICB9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBwZW5kaW5nQmdtOiB7a2V5OiBzdHJpbmc7IG9wdHM6IEJnbVBsYXlPcHRpb25zfSB8IG51bGwgPSBudWxsO1xuICBsZXQgbG9hZGluZ0JnbUtleTogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HZW5lcmF0aW9uID0gMDtcblxuICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHtcbiAgICB2b2lkIHJlYWRTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXkpLnRoZW4oKHNhdmVkKSA9PiB7XG4gICAgICBpZiAoIWRpc3Bvc2VkICYmICFtdXRlRXhwbGljaXRseVNldCAmJiBzYXZlZCAhPT0gbnVsbCkge1xuICAgICAgICBtdXRlZCA9IHNhdmVkO1xuICAgICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHN5bmNHYWlucygpOiB2b2lkIHtcbiAgICBpZiAobWFzdGVyR2FpbikgbWFzdGVyR2Fpbi5nYWluLnZhbHVlID0gbXV0ZWQgPyAwIDogMTtcbiAgICBpZiAoYmdtR2FpbikgYmdtR2Fpbi5nYWluLnZhbHVlID0gYmdtVm9sdW1lO1xuICAgIGlmIChzZnhHYWluKSBzZnhHYWluLmdhaW4udmFsdWUgPSBzZnhWb2x1bWU7XG4gIH1cblxuICBmdW5jdGlvbiBlbnN1cmVDb250ZXh0KCk6IEF1ZGlvQ29udGV4dCB8IG51bGwge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgaWYgKGN0eCkgcmV0dXJuIGN0eDtcbiAgICBjb25zdCBjdG9yID1cbiAgICAgIG9wdGlvbnMuY3JlYXRlQ29udGV4dCA/P1xuICAgICAgKCgpID0+IHtcbiAgICAgICAgY29uc3QgQXVkaW9DdHggPVxuICAgICAgICAgIGdsb2JhbFRoaXMuQXVkaW9Db250ZXh0ID8/XG4gICAgICAgICAgKGdsb2JhbFRoaXMgYXMge3dlYmtpdEF1ZGlvQ29udGV4dD86IHR5cGVvZiBBdWRpb0NvbnRleHR9KVxuICAgICAgICAgICAgLndlYmtpdEF1ZGlvQ29udGV4dDtcbiAgICAgICAgaWYgKCFBdWRpb0N0eCkgdGhyb3cgbmV3IEVycm9yKCdBdWRpb0NvbnRleHQgdW5hdmFpbGFibGUnKTtcbiAgICAgICAgcmV0dXJuIG5ldyBBdWRpb0N0eCgpO1xuICAgICAgfSk7XG4gICAgdHJ5IHtcbiAgICAgIGN0eCA9IGN0b3IoKTtcbiAgICAgIG1hc3RlckdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBzZnhHYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGJnbUdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIHNmeEdhaW4uY29ubmVjdChtYXN0ZXJHYWluKTtcbiAgICAgIG1hc3RlckdhaW4uY29ubmVjdChjdHguZGVzdGluYXRpb24pO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICByZXR1cm4gY3R4O1xuICAgIH0gY2F0Y2gge1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIGZldGNoQnl0ZXModXJsOiBzdHJpbmcgfCBVUkwpOiBQcm9taXNlPEFycmF5QnVmZmVyIHwgbnVsbD4ge1xuICAgIHRyeSB7XG4gICAgICAvLyBQbGFpbiBzdHJpbmcgZmV0Y2goKSB3b3JrcyBpbnNpZGUgdGhlIGJsb2I6IHByZXZpZXcgaWZyYW1lIGJyaWRnZS5cbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKFN0cmluZyh1cmwpKTtcbiAgICAgIGlmICghcmVzLm9rKSByZXR1cm4gbnVsbDtcbiAgICAgIHJldHVybiBhd2FpdCByZXMuYXJyYXlCdWZmZXIoKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHJlc29sdmVCdWZmZXIoa2V5T3JVcmw6IHN0cmluZyk6IFByb21pc2U8QXVkaW9CdWZmZXIgfCBudWxsPiB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBjb25zdCBjYWNoZWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgaWYgKGNhY2hlZCkgcmV0dXJuIGNhY2hlZDtcbiAgICBjb25zdCBpbmZsaWdodCA9IHBlbmRpbmdEZWNvZGVzLmdldChrZXlPclVybCk7XG4gICAgaWYgKGluZmxpZ2h0KSByZXR1cm4gaW5mbGlnaHQ7XG5cbiAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IHBlbmRpbmdMb2FkID0gcGVuZGluZ0xvYWRzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmIChwZW5kaW5nTG9hZCkge1xuICAgICAgICAgIGF3YWl0IHBlbmRpbmdMb2FkO1xuICAgICAgICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgYWZ0ZXJMb2FkID0gZGVjb2RlZC5nZXQoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmIChhZnRlckxvYWQpIHJldHVybiBhZnRlckxvYWQ7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgICAgIGlmICghYXVkaW9DdHgpIHJldHVybiBudWxsO1xuICAgICAgICBsZXQgYnl0ZXMgPSByYXdCeXRlcy5nZXQoa2V5T3JVcmwpO1xuICAgICAgICBpZiAoIWJ5dGVzKSB7XG4gICAgICAgICAgaWYgKHJlZ2lzdGVyZWRLZXlzLmhhcyhrZXlPclVybCkpIHJldHVybiBudWxsO1xuICAgICAgICAgIGNvbnN0IGZldGNoZWQgPSBhd2FpdCBmZXRjaEJ5dGVzKGtleU9yVXJsKTtcbiAgICAgICAgICBpZiAoIWZldGNoZWQgfHwgZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICAgIGJ5dGVzID0gZmV0Y2hlZDtcbiAgICAgICAgfVxuICAgICAgICAvLyBTbGljZSBzbyBkZWNvZGVBdWRpb0RhdGEgZGV0YWNoaW5nIHRoZSBidWZmZXIgZG9lcyBub3QgY29ycnVwdCBjYWNoZS5cbiAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgYXVkaW9DdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgZGVjb2RlZC5zZXQoa2V5T3JVcmwsIGJ1Zik7XG4gICAgICAgIHJldHVybiBidWY7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmF3Qnl0ZXMuZGVsZXRlKGtleU9yVXJsKTtcbiAgICAgICAgcmV0dXJuIG51bGw7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICBwZW5kaW5nRGVjb2Rlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgfVxuICAgIH0pKCk7XG4gICAgcGVuZGluZ0RlY29kZXMuc2V0KGtleU9yVXJsLCB0YXNrKTtcbiAgICByZXR1cm4gdGFzaztcbiAgfVxuXG4gIGZ1bmN0aW9uIHN0b3BCZ20oZmFkZU1zID0gMCk6IHZvaWQge1xuICAgIGJnbUdlbmVyYXRpb24rKztcbiAgICBwZW5kaW5nQmdtID0gbnVsbDtcbiAgICBsb2FkaW5nQmdtS2V5ID0gbnVsbDtcbiAgICBpZiAoIWN1cnJlbnRCZ20pIHJldHVybjtcbiAgICBjb25zdCBhY3RpdmUgPSBjdXJyZW50QmdtO1xuICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgIHRyeSB7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBjdHggJiYgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLmNhbmNlbFNjaGVkdWxlZFZhbHVlcz8uKHQpO1xuICAgICAgICBhY3RpdmUuZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oYWN0aXZlLmdhaW4uZ2Fpbi52YWx1ZSwgdCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUoMCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AodCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgYWN0aXZlLnNvdXJjZS5zdG9wKCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBTb3VyY2UgbWF5IGFscmVhZHkgaGF2ZSBlbmRlZC5cbiAgICB9XG4gIH1cblxuICBmdW5jdGlvbiBzdGFydEJnbU5vdyhrZXk6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMsIGdlbjogbnVtYmVyKTogdm9pZCB7XG4gICAgbG9hZGluZ0JnbUtleSA9IGtleTtcbiAgICB2b2lkIHJlc29sdmVCdWZmZXIoa2V5KS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgIGlmIChnZW4gPT09IGJnbUdlbmVyYXRpb24gJiYgbG9hZGluZ0JnbUtleSA9PT0ga2V5KSB7XG4gICAgICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKGRpc3Bvc2VkIHx8IGdlbiAhPT0gYmdtR2VuZXJhdGlvbiB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIWJnbUdhaW4pIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgaWYgKGN0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgICAgcGVuZGluZ0JnbSA9IHtrZXksIG9wdHN9O1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGNvbnN0IHRhcmdldFZvbCA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgc291cmNlLmxvb3AgPSBvcHRzLmxvb3AgPz8gdHJ1ZTtcbiAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgZ2Fpbi5jb25uZWN0KGJnbUdhaW4pO1xuICAgICAgY29uc3QgZmFkZU1zID0gTWF0aC5tYXgoMCwgb3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgICBpZiAoZmFkZU1zID4gMCAmJiBnYWluLmdhaW4ubGluZWFyUmFtcFRvVmFsdWVBdFRpbWUpIHtcbiAgICAgICAgY29uc3QgdCA9IGN0eC5jdXJyZW50VGltZTtcbiAgICAgICAgZ2Fpbi5nYWluLnNldFZhbHVlQXRUaW1lPy4oMCwgdCk7XG4gICAgICAgIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSh0YXJnZXRWb2wsIHQgKyBmYWRlTXMgLyAxMDAwKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRhcmdldFZvbDtcbiAgICAgIH1cbiAgICAgIHNvdXJjZS5vbmVuZGVkID0gKCkgPT4ge1xuICAgICAgICBpZiAoY3VycmVudEJnbT8uc291cmNlID09PSBzb3VyY2UpIHtcbiAgICAgICAgICBjdXJyZW50QmdtID0gbnVsbDtcbiAgICAgICAgfVxuICAgICAgfTtcbiAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgY3VycmVudEJnbSA9IHtrZXksIHNvdXJjZSwgZ2Fpbn07XG4gICAgfSk7XG4gIH1cblxuICBmdW5jdGlvbiBwbGF5QmdtKGtleU9yVXJsOiBzdHJpbmcsIG9wdHM6IEJnbVBsYXlPcHRpb25zID0ge30pOiB2b2lkIHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBpZiAoY3VycmVudEJnbT8ua2V5ID09PSBrZXlPclVybCB8fCBsb2FkaW5nQmdtS2V5ID09PSBrZXlPclVybCkgcmV0dXJuO1xuICAgIHN0b3BCZ20ob3B0cy5mYWRlTXMgPz8gMCk7XG4gICAgY29uc3QgZ2VuID0gKytiZ21HZW5lcmF0aW9uO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICBwZW5kaW5nQmdtID0ge2tleToga2V5T3JVcmwsIG9wdHN9O1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBzdGFydEJnbU5vdyhrZXlPclVybCwgb3B0cywgZ2VuKTtcbiAgfVxuXG4gIGFzeW5jIGZ1bmN0aW9uIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybjtcbiAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICBpZiAoIWF1ZGlvQ3R4KSByZXR1cm47XG4gICAgaWYgKGF1ZGlvQ3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgYXdhaXQgYXVkaW9DdHgucmVzdW1lKCk7XG4gICAgICB9IGNhdGNoIHtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdydW5uaW5nJykge1xuICAgICAgYWJvcnQuYWJvcnQoKTtcbiAgICAgIGlmIChwZW5kaW5nQmdtICYmICFkaXNwb3NlZCkge1xuICAgICAgICBjb25zdCB7a2V5LCBvcHRzfSA9IHBlbmRpbmdCZ207XG4gICAgICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgICAgICBzdGFydEJnbU5vdyhrZXksIG9wdHMsIGJnbUdlbmVyYXRpb24pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBpZiAod2luPy5hZGRFdmVudExpc3RlbmVyKSB7XG4gICAgY29uc3Qgb25HZXN0dXJlID0gKCkgPT4ge1xuICAgICAgdm9pZCB1bmxvY2soKTtcbiAgICB9O1xuICAgIHdpbi5hZGRFdmVudExpc3RlbmVyKCdwb2ludGVyZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCBvbkdlc3R1cmUsIHtzaWduYWw6IGFib3J0LnNpZ25hbH0pO1xuICB9XG5cbiAgcmV0dXJuIHtcbiAgICBnZXQgY29udGV4dCgpIHtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSxcbiAgICBnZXQgYmdtR2FpbigpIHtcbiAgICAgIHJldHVybiBiZ21HYWluO1xuICAgIH0sXG4gICAgZ2V0IHNmeEdhaW4oKSB7XG4gICAgICByZXR1cm4gc2Z4R2FpbjtcbiAgICB9LFxuICAgIHVubG9jayxcbiAgICBhc3luYyBsb2FkKHRyYWNrcykge1xuICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4ge2xvYWRlZDogW10sIGZhaWxlZDogT2JqZWN0LmtleXModHJhY2tzKX07XG4gICAgICBjb25zdCBsb2FkZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBjb25zdCBmYWlsZWQ6IHN0cmluZ1tdID0gW107XG4gICAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgICAgT2JqZWN0LmVudHJpZXModHJhY2tzKS5tYXAoKFtrZXksIHVybF0pID0+IHtcbiAgICAgICAgICByZWdpc3RlcmVkS2V5cy5hZGQoa2V5KTtcbiAgICAgICAgICBjb25zdCB0YXNrID0gKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGJ5dGVzID0gYXdhaXQgZmV0Y2hCeXRlcyh1cmwpO1xuICAgICAgICAgICAgaWYgKCFieXRlcyB8fCBkaXNwb3NlZCkge1xuICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoY3R4KSB7XG4gICAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgY29uc3QgYnVmID0gYXdhaXQgY3R4LmRlY29kZUF1ZGlvRGF0YShieXRlcy5zbGljZSgwKSk7XG4gICAgICAgICAgICAgICAgaWYgKGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgICAgICBmYWlsZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBkZWNvZGVkLnNldChrZXksIGJ1Zik7XG4gICAgICAgICAgICAgICAgbG9hZGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH0gY2F0Y2gge1xuICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICByYXdCeXRlcy5zZXQoa2V5LCBieXRlcyk7XG4gICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgIH0pKCk7XG4gICAgICAgICAgY29uc3QgdHJhY2tlZCA9IHRhc2suZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBpZiAocGVuZGluZ0xvYWRzLmdldChrZXkpID09PSB0cmFja2VkKSB7XG4gICAgICAgICAgICAgIHBlbmRpbmdMb2Fkcy5kZWxldGUoa2V5KTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9KTtcbiAgICAgICAgICBwZW5kaW5nTG9hZHMuc2V0KGtleSwgdHJhY2tlZCk7XG4gICAgICAgICAgcmV0dXJuIHRyYWNrZWQ7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICAgIHJldHVybiB7bG9hZGVkLCBmYWlsZWR9O1xuICAgIH0sXG4gICAgcGxheUJnbSxcbiAgICBzdG9wQmdtLFxuICAgIHBsYXlTZngoa2V5T3JVcmwsIG9wdHMgPSB7fSkge1xuICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkKSByZXR1cm47XG4gICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgIGlmICghYXVkaW9DdHggfHwgYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnIHx8ICFzZnhHYWluKSByZXR1cm47XG4gICAgICBjb25zdCBtaW5HYXAgPSBvcHRzLm1pbkdhcE1zID8/IGRlZmF1bHRTZnhNaW5HYXBNcztcbiAgICAgIGNvbnN0IHQgPSBub3coKTtcbiAgICAgIGNvbnN0IHByZXYgPSBsYXN0U2Z4QXQuZ2V0KGtleU9yVXJsKTtcbiAgICAgIGlmIChtaW5HYXAgPiAwICYmIHByZXYgIT09IHVuZGVmaW5lZCAmJiB0IC0gcHJldiA8IG1pbkdhcCkgcmV0dXJuO1xuICAgICAgbGFzdFNmeEF0LnNldChrZXlPclVybCwgdCk7XG5cbiAgICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXlPclVybCkudGhlbigoYnVmZmVyKSA9PiB7XG4gICAgICAgIGlmIChkaXNwb3NlZCB8fCBtdXRlZCB8fCAhYnVmZmVyIHx8ICFjdHggfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgICAgY29uc3Qgc291cmNlID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgICAgc291cmNlLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgICAgY29uc3QgYmFzZVJhdGUgPSBvcHRzLnJhdGUgPz8gMTtcbiAgICAgICAgY29uc3Qgaml0dGVyID0gb3B0cy5qaXR0ZXIgPz8gMDtcbiAgICAgICAgaWYgKHNvdXJjZS5wbGF5YmFja1JhdGUpIHtcbiAgICAgICAgICBzb3VyY2UucGxheWJhY2tSYXRlLnZhbHVlID1cbiAgICAgICAgICAgIGppdHRlciA+IDBcbiAgICAgICAgICAgICAgPyBNYXRoLm1heCgwLjI1LCBiYXNlUmF0ZSArIChNYXRoLnJhbmRvbSgpICogMiAtIDEpICogaml0dGVyKVxuICAgICAgICAgICAgICA6IGJhc2VSYXRlO1xuICAgICAgICB9XG4gICAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IGNsYW1wMDEob3B0cy52b2x1bWUgPz8gMSk7XG4gICAgICAgIHNvdXJjZS5jb25uZWN0KGdhaW4pO1xuICAgICAgICBnYWluLmNvbm5lY3Qoc2Z4R2Fpbik7XG4gICAgICAgIHNvdXJjZS5zdGFydCgpO1xuICAgICAgfSk7XG4gICAgfSxcbiAgICBzZXRNdXRlZChuZXh0KSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9IEJvb2xlYW4obmV4dCk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIGlmIChtdXRlU3RvcmFnZUtleSkgd3JpdGVTYXZlZE11dGUobXV0ZVN0b3JhZ2VLZXksIG11dGVkKTtcbiAgICB9LFxuICAgIHRvZ2dsZU11dGUoKSB7XG4gICAgICBtdXRlRXhwbGljaXRseVNldCA9IHRydWU7XG4gICAgICBtdXRlZCA9ICFtdXRlZDtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgICAgcmV0dXJuIG11dGVkO1xuICAgIH0sXG4gICAgaXNNdXRlZDogKCkgPT4gbXV0ZWQsXG4gICAgc2V0QmdtVm9sdW1lKHZvbHVtZSkge1xuICAgICAgYmdtVm9sdW1lID0gY2xhbXAwMSh2b2x1bWUpO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgfSxcbiAgICBzZXRTZnhWb2x1bWUodm9sdW1lKSB7XG4gICAgICBzZnhWb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIGRpc3Bvc2UoKSB7XG4gICAgICBkaXNwb3NlZCA9IHRydWU7XG4gICAgICBzdG9wQmdtKCk7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgY29uc3QgdG9DbG9zZSA9IGN0eDtcbiAgICAgIGN0eCA9IG51bGw7XG4gICAgICBtYXN0ZXJHYWluID0gbnVsbDtcbiAgICAgIGJnbUdhaW4gPSBudWxsO1xuICAgICAgc2Z4R2FpbiA9IG51bGw7XG4gICAgICB2b2lkIHRvQ2xvc2U/LmNsb3NlPy4oKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgeyBjcmVhdGVBdWRpbywgdHlwZSBBdWRpb01hbmFnZXIgfSBmcm9tICdAcGlsbG93Zm9ydC93ZWIta2l0L2F1ZGlvJztcblxuY29uc3QgU0ZYX1RSQUNLUzogUmVjb3JkPHN0cmluZywgc3RyaW5nPiA9IHtcbiAgYmdtOiAnYXNzZXRzL2F1ZGlvL2FsZXhhbmRyaWFfdGhlbWUubXAzJyxcbiAgc2Nyb2xsOiAnYXNzZXRzL2F1ZGlvL3NmeF9zY3JvbGwud2F2JyxcbiAgZGlzcGF0Y2g6ICdhc3NldHMvYXVkaW8vc2Z4X2Rpc3BhdGNoLndhdicsXG4gIGNhdGFsb2c6ICdhc3NldHMvYXVkaW8vc2Z4X2NhdGFsb2cud2F2JyxcbiAgYnJlYWt0aHJvdWdoOiAnYXNzZXRzL2F1ZGlvL3NmeF9icmVha3Rocm91Z2gud2F2JyxcbiAgd2lsZGNhcmQ6ICdhc3NldHMvYXVkaW8vc2Z4X3dpbGRjYXJkLndhdicsXG4gIGxlY3R1cmU6ICdhc3NldHMvYXVkaW8vc2Z4X2xlY3R1cmUud2F2JyxcbiAgc2hpcDogJ2Fzc2V0cy9hdWRpby9zZnhfc2hpcC53YXYnLFxuICBmb3JnZXJ5OiAnYXNzZXRzL2F1ZGlvL3NmeF9mb3JnZXJ5LndhdicsXG4gIHdhcm5pbmc6ICdhc3NldHMvYXVkaW8vc2Z4X3dhcm5pbmcud2F2JyxcbiAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG59O1xuXG5leHBvcnQgY2xhc3MgQXVkaW9TeXN0ZW0ge1xuICBwcml2YXRlIG1hbmFnZXI6IEF1ZGlvTWFuYWdlcjtcbiAgcHJpdmF0ZSBsb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBiZ21TdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoKSB7XG4gICAgdGhpcy5tYW5hZ2VyID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjY1LFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICdzY3JvbGxzX29mX2FsZXhhbmRyaWFfbXV0ZWQnLFxuICAgICAgZGVmYXVsdFNmeE1pbkdhcE1zOiA2NSxcbiAgICB9KTtcbiAgfVxuXG4gIGFzeW5jIGluaXQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLm1hbmFnZXIubG9hZChTRlhfVFJBQ0tTKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIE5vbi1mYXRhbCBpbiBoZWFkbGVzcyBlbnZpcm9ubWVudHMgd2l0aG91dCBhdWRpbyBkZXZpY2VcbiAgICB9XG4gIH1cblxuICB1bmxvY2tBbmRTdGFydEJnbSgpOiB2b2lkIHtcbiAgICB0aGlzLm1hbmFnZXIudW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLm1hbmFnZXIucGxheUJnbSgnYmdtJywgeyBsb29wOiB0cnVlLCB2b2x1bWU6IDAuMzQsIGZhZGVNczogNjAwIH0pO1xuICAgIH1cbiAgfVxuXG4gIHBsYXkoa2V5OiBrZXlvZiB0eXBlb2YgU0ZYX1RSQUNLUywgdm9sdW1lID0gMC43LCBqaXR0ZXIgPSAwLjA0KTogdm9pZCB7XG4gICAgaWYgKGtleSA9PT0gJ2JnbScpIHJldHVybjtcbiAgICB0aGlzLm1hbmFnZXIucGxheVNmeChrZXksIHsgdm9sdW1lLCBqaXR0ZXIgfSk7XG4gIH1cblxuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLm1hbmFnZXIudG9nZ2xlTXV0ZSgpO1xuICB9XG5cbiAgaXNNdXRlZCgpOiBib29sZWFuIHtcbiAgICByZXR1cm4gdGhpcy5tYW5hZ2VyLmlzTXV0ZWQoKTtcbiAgfVxufVxuIiwgImltcG9ydCB7IEJSRUFLVEhST1VHSFMsIFJFR0lPTlMgfSBmcm9tICcuLi9kYXRhL2tub3dsZWRnZSc7XG5pbXBvcnQgeyBEaXNjb3ZlcnlFdmVudCwgSHVkU25hcHNob3QsIFRvb2x0aXBJbmZvIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZENhbGxiYWNrcyB7XG4gIG9uU3RhcnRHYW1lOiAoKSA9PiB2b2lkO1xuICBvblJlcGxheTogKCkgPT4gdm9pZDtcbiAgb25Db250aW51ZUVuZGxlc3M6ICgpID0+IHZvaWQ7XG4gIG9uSG9zdExlY3R1cmU6ICgpID0+IHZvaWQ7XG4gIG9uVG9nZ2xlTXV0ZTogKCkgPT4gYm9vbGVhbjtcbiAgb25Nb2RhbFRvZ2dsZTogKG9wZW46IGJvb2xlYW4pID0+IHZvaWQ7XG59XG5cbmV4cG9ydCBjbGFzcyBIdWRDb250cm9sbGVyIHtcbiAgcHJpdmF0ZSBjYjogSHVkQ2FsbGJhY2tzO1xuXG4gIHByaXZhdGUgaHVkVG9wOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBodWRCb3R0b206IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHByZXNzdXJlUGN0OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBwcmVzc3VyZUZpbGw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJyZWFrdGhyb3VnaHNWYWw6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHByZXN0aWdlVmFsOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjb3B5aXN0c1ZhbDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTGVjdHVyZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTGVjdHVyZVRleHQ6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGZvcmdlcnlCYWRnZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgYnRuTXV0ZTogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgdG9vbHRpcENhcmQ6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHRvb2x0aXBUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgdG9vbHRpcEJvZHk6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGhpbnRCYW5uZXI6IEhUTUxFbGVtZW50O1xuXG4gIHByaXZhdGUgdGl0bGVPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBidG5TdGFydDogSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gIHByaXZhdGUgZGlzY292ZXJ5T3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGlzY292ZXJ5S2lja2VyOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBkaXNjb3ZlcnlUaXRsZTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGlzY292ZXJ5UmVnaW9uczogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZGlzY292ZXJ5RmFjdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgY29kZXhPdmVybGF5OiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBjb2RleExpc3Q6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyT3ZlcmxheTogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgZ2FtZW92ZXJLaWNrZXI6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyVGl0bGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGdhbWVvdmVyU3VidGl0bGU6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXRCcmVha3Rocm91Z2hzOiBIVE1MRWxlbWVudDtcbiAgcHJpdmF0ZSBzdGF0UHJlc3RpZ2U6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIHN0YXRGb3JnZXJpZXM6IEhUTUxFbGVtZW50O1xuICBwcml2YXRlIGJ0bkVuZGxlc3M6IEhUTUxCdXR0b25FbGVtZW50O1xuXG4gIHByaXZhdGUgbGFzdFVubG9ja2VkOiBzdHJpbmdbXSA9IFtdO1xuICBwcml2YXRlIGlzVG91Y2ggPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihjYjogSHVkQ2FsbGJhY2tzKSB7XG4gICAgdGhpcy5jYiA9IGNiO1xuICAgIHRoaXMuaXNUb3VjaCA9IHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnICYmIHdpbmRvdy5tYXRjaE1lZGlhPy4oJyhwb2ludGVyOiBjb2Fyc2UpJykubWF0Y2hlcztcblxuICAgIHRoaXMuaHVkVG9wID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC10b3AnKSE7XG4gICAgdGhpcy5odWRCb3R0b20gPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWJvdHRvbScpITtcbiAgICB0aGlzLnByZXNzdXJlUGN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1wcmVzc3VyZS1wY3QnKSE7XG4gICAgdGhpcy5wcmVzc3VyZUZpbGwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXByZXNzdXJlLWZpbGwnKSE7XG4gICAgdGhpcy5icmVha3Rocm91Z2hzVmFsID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2h1ZC1icmVha3Rocm91Z2hzJykhO1xuICAgIHRoaXMucHJlc3RpZ2VWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLXByZXN0aWdlJykhO1xuICAgIHRoaXMuY29weWlzdHNWYWwgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaHVkLWNvcHlpc3RzJykhO1xuICAgIHRoaXMuYnRuTGVjdHVyZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tbGVjdHVyZScpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuICAgIHRoaXMuYnRuTGVjdHVyZVRleHQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWxlY3R1cmUtdGV4dCcpITtcbiAgICB0aGlzLmZvcmdlcnlCYWRnZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdsZWN0dXJlLWZvcmdlcnktYmFkZ2UnKSE7XG4gICAgdGhpcy5idG5NdXRlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1tdXRlJykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy50b29sdGlwQ2FyZCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0b29sdGlwLWNhcmQnKSE7XG4gICAgdGhpcy50b29sdGlwVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgndG9vbHRpcC10aXRsZScpITtcbiAgICB0aGlzLnRvb2x0aXBCb2R5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3Rvb2x0aXAtYm9keScpITtcbiAgICB0aGlzLmhpbnRCYW5uZXIgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnaGludC1iYW5uZXInKSE7XG5cbiAgICB0aGlzLnRpdGxlT3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCd0aXRsZS1vdmVybGF5JykhO1xuICAgIHRoaXMuYnRuU3RhcnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLXN0YXJ0JykgYXMgSFRNTEJ1dHRvbkVsZW1lbnQ7XG4gICAgdGhpcy5idG5TdGFydC5kaXNhYmxlZCA9IHRydWU7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdQcmVwYXJpbmcgTGlicmFyeS4uLic7XG4gICAgdGhpcy5kaXNjb3ZlcnlPdmVybGF5ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc2NvdmVyeS1vdmVybGF5JykhO1xuICAgIHRoaXMuZGlzY292ZXJ5S2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc2NvdmVyeS1raWNrZXInKSE7XG4gICAgdGhpcy5kaXNjb3ZlcnlUaXRsZSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNjb3ZlcnktdGl0bGUnKSE7XG4gICAgdGhpcy5kaXNjb3ZlcnlSZWdpb25zID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2Rpc2NvdmVyeS1yZWdpb25zJykhO1xuICAgIHRoaXMuZGlzY292ZXJ5RmFjdCA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdkaXNjb3ZlcnktZmFjdCcpITtcbiAgICB0aGlzLmNvZGV4T3ZlcmxheSA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdjb2RleC1vdmVybGF5JykhO1xuICAgIHRoaXMuY29kZXhMaXN0ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2NvZGV4LWxpc3QnKSE7XG4gICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItb3ZlcmxheScpITtcbiAgICB0aGlzLmdhbWVvdmVyS2lja2VyID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLWtpY2tlcicpITtcbiAgICB0aGlzLmdhbWVvdmVyVGl0bGUgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnZ2FtZW92ZXItdGl0bGUnKSE7XG4gICAgdGhpcy5nYW1lb3ZlclN1YnRpdGxlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2dhbWVvdmVyLXN1YnRpdGxlJykhO1xuICAgIHRoaXMuc3RhdEJyZWFrdGhyb3VnaHMgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnc3RhdC1icmVha3Rocm91Z2hzJykhO1xuICAgIHRoaXMuc3RhdFByZXN0aWdlID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtcHJlc3RpZ2UnKSE7XG4gICAgdGhpcy5zdGF0Rm9yZ2VyaWVzID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3N0YXQtZm9yZ2VyaWVzJykhO1xuICAgIHRoaXMuYnRuRW5kbGVzcyA9IGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tZW5kbGVzcycpIGFzIEhUTUxCdXR0b25FbGVtZW50O1xuXG4gICAgdGhpcy5iaW5kRXZlbnRzKCk7XG4gIH1cblxuICBzZXRSZWFkeSgpOiB2b2lkIHtcbiAgICB0aGlzLmJ0blN0YXJ0LmRpc2FibGVkID0gZmFsc2U7XG4gICAgdGhpcy5idG5TdGFydC50ZXh0Q29udGVudCA9ICdFbnRlciB0aGUgR3JlYXQgTGlicmFyeSc7XG4gIH1cblxuICBwcml2YXRlIGJpbmRFdmVudHMoKTogdm9pZCB7XG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1zdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuY2Iub25TdGFydEdhbWUoKTtcbiAgICB9KTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tcmVwbGF5Jyk/LmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5jYi5vblJlcGxheSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5FbmRsZXNzLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5nYW1lb3Zlck92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuICAgICAgdGhpcy5jYi5vbkNvbnRpbnVlRW5kbGVzcygpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5idG5MZWN0dXJlLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgdGhpcy5jYi5vbkhvc3RMZWN0dXJlKCk7XG4gICAgfSk7XG5cbiAgICBkb2N1bWVudC5nZXRFbGVtZW50QnlJZCgnYnRuLWRpc2NvdmVyeS1jb250aW51ZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuZGlzY292ZXJ5T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmNiLm9uTW9kYWxUb2dnbGUoZmFsc2UpO1xuICAgIH0pO1xuXG4gICAgY29uc3Qgb3BlbkNvZGV4ID0gKCkgPT4ge1xuICAgICAgdGhpcy5yZW5kZXJDb2RleCh0aGlzLmxhc3RVbmxvY2tlZCk7XG4gICAgICB0aGlzLmNvZGV4T3ZlcmxheS5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmNiLm9uTW9kYWxUb2dnbGUodHJ1ZSk7XG4gICAgfTtcblxuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdidG4tY29kZXgnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvcGVuQ29kZXgpO1xuICAgIGRvY3VtZW50LmdldEVsZW1lbnRCeUlkKCdicmVha3Rocm91Z2hzLXBpbGwnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCBvcGVuQ29kZXgpO1xuXG4gICAgZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ2J0bi1jb2RleC1jbG9zZScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuY29kZXhPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuY2Iub25Nb2RhbFRvZ2dsZShmYWxzZSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmJ0bk11dGUuYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBjb25zdCBtdXRlZCA9IHRoaXMuY2Iub25Ub2dnbGVNdXRlKCk7XG4gICAgICB0aGlzLnNldE11dGVkTGFiZWwobXV0ZWQpO1xuICAgIH0pO1xuICB9XG5cbiAgc2V0TXV0ZWRMYWJlbChtdXRlZDogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuYnRuTXV0ZS50ZXh0Q29udGVudCA9IG11dGVkID8gJ011dGVkJyA6ICdTb3VuZCc7XG4gIH1cblxuICB1cGRhdGUoc25hcDogSHVkU25hcHNob3QpOiB2b2lkIHtcbiAgICB0aGlzLmxhc3RVbmxvY2tlZCA9IHNuYXAuYnJlYWt0aHJvdWdoc1VubG9ja2VkO1xuICAgIGNvbnN0IHBsYXlpbmcgPSBzbmFwLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuICAgIHRoaXMuaHVkVG9wLmNsYXNzTGlzdC50b2dnbGUoJ3Zpc2libGUnLCBwbGF5aW5nKTtcbiAgICB0aGlzLmh1ZEJvdHRvbS5jbGFzc0xpc3QudG9nZ2xlKCd2aXNpYmxlJywgcGxheWluZyk7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMudGl0bGVPdmVybGF5LmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuZ2FtZW92ZXJPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICAgIHRoaXMuZGlzY292ZXJ5T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICB0aGlzLmNvZGV4T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy50aXRsZU92ZXJsYXkuY2xhc3NMaXN0LnJlbW92ZSgndmlzaWJsZScpO1xuXG4gICAgY29uc3QgcGN0ID0gTWF0aC5tYXgoMCwgTWF0aC5taW4oMTAwLCBNYXRoLnJvdW5kKHNuYXAucHJlc3N1cmUpKSk7XG4gICAgdGhpcy5wcmVzc3VyZVBjdC50ZXh0Q29udGVudCA9IGAke3BjdH0lYDtcbiAgICB0aGlzLnByZXNzdXJlRmlsbC5zdHlsZS53aWR0aCA9IGAke3BjdH0lYDtcbiAgICB0aGlzLnByZXNzdXJlRmlsbC5jbGFzc0xpc3QudG9nZ2xlKCdkYW5nZXInLCBwY3QgPj0gNzIpO1xuXG4gICAgdGhpcy5icmVha3Rocm91Z2hzVmFsLnRleHRDb250ZW50ID0gYCR7c25hcC5icmVha3Rocm91Z2hzVW5sb2NrZWQubGVuZ3RofSAvICR7QlJFQUtUSFJPVUdIUy5sZW5ndGh9YDtcbiAgICB0aGlzLnByZXN0aWdlVmFsLnRleHRDb250ZW50ID0gYCR7c25hcC5wcmVzdGlnZX1gO1xuICAgIHRoaXMuY29weWlzdHNWYWwudGV4dENvbnRlbnQgPSBgJHtzbmFwLmNvcHlpc3RzQXZhaWxhYmxlfSAvICR7c25hcC5jb3B5aXN0c1RvdGFsfWA7XG5cbiAgICBpZiAoc25hcC5sZWN0dXJlQ29vbGRvd24gPiAwLjEpIHtcbiAgICAgIHRoaXMuYnRuTGVjdHVyZS5kaXNhYmxlZCA9IHRydWU7XG4gICAgICB0aGlzLmJ0bkxlY3R1cmVUZXh0LnRleHRDb250ZW50ID0gYExlY3R1cmUgKCR7TWF0aC5jZWlsKHNuYXAubGVjdHVyZUNvb2xkb3duKX1zKWA7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYnRuTGVjdHVyZS5kaXNhYmxlZCA9IGZhbHNlO1xuICAgICAgdGhpcy5idG5MZWN0dXJlVGV4dC50ZXh0Q29udGVudCA9IHRoaXMuaXNUb3VjaCA/ICdMZWN0dXJlJyA6ICdQdWJsaWMgTGVjdHVyZSBbTF0nO1xuICAgIH1cblxuICAgIGlmIChzbmFwLmZvcmdlcmllc0luTGlicmFyeSA+IDApIHtcbiAgICAgIHRoaXMuZm9yZ2VyeUJhZGdlLnN0eWxlLmRpc3BsYXkgPSAnaW5saW5lLWJsb2NrJztcbiAgICAgIHRoaXMuZm9yZ2VyeUJhZGdlLnRleHRDb250ZW50ID0gYCR7c25hcC5mb3JnZXJpZXNJbkxpYnJhcnl9YDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5mb3JnZXJ5QmFkZ2Uuc3R5bGUuZGlzcGxheSA9ICdub25lJztcbiAgICB9XG5cbiAgICB0aGlzLmhpbnRCYW5uZXIudGV4dENvbnRlbnQgPSBzbmFwLmhpbnQ7XG5cbiAgICBpZiAoc25hcC5zY3JlZW4gPT09ICdnYW1lb3ZlcicpIHtcbiAgICAgIHRoaXMuc2hvd0dhbWVPdmVyKHNuYXApO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgfVxuICB9XG5cbiAgc2hvd0Rpc2NvdmVyeShldjogRGlzY292ZXJ5RXZlbnQpOiB2b2lkIHtcbiAgICB0aGlzLmRpc2NvdmVyeUtpY2tlci50ZXh0Q29udGVudCA9IGV2LmtpY2tlcjtcbiAgICB0aGlzLmRpc2NvdmVyeVRpdGxlLnRleHRDb250ZW50ID0gZXYudGl0bGU7XG4gICAgdGhpcy5kaXNjb3ZlcnlSZWdpb25zLmlubmVySFRNTCA9ICcnO1xuICAgIGZvciAoY29uc3QgciBvZiBldi5yZWdpb25zKSB7XG4gICAgICBjb25zdCBtZXRhID0gUkVHSU9OU1tyXTtcbiAgICAgIGNvbnN0IHRhZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIHRhZy5jbGFzc05hbWUgPSAncmVnaW9uLXRhZyc7XG4gICAgICB0YWcuc3R5bGUuYmFja2dyb3VuZCA9IG1ldGEuaGV4O1xuICAgICAgdGFnLnRleHRDb250ZW50ID0gbWV0YS5uYW1lO1xuICAgICAgdGhpcy5kaXNjb3ZlcnlSZWdpb25zLmFwcGVuZENoaWxkKHRhZyk7XG4gICAgfVxuICAgIGNvbnN0IGJvbnVzID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgIGJvbnVzLmNsYXNzTmFtZSA9ICdyZWdpb24tdGFnJztcbiAgICBib251cy5zdHlsZS5iYWNrZ3JvdW5kID0gJyNiODgzMjknO1xuICAgIGJvbnVzLnRleHRDb250ZW50ID0gYCske2V2LnByZXN0aWdlQm9udXN9IFByZXN0aWdlYDtcbiAgICB0aGlzLmRpc2NvdmVyeVJlZ2lvbnMuYXBwZW5kQ2hpbGQoYm9udXMpO1xuXG4gICAgdGhpcy5kaXNjb3ZlcnlGYWN0LnRleHRDb250ZW50ID0gZXYuZmFjdDtcbiAgICB0aGlzLmRpc2NvdmVyeU92ZXJsYXkuY2xhc3NMaXN0LmFkZCgndmlzaWJsZScpO1xuICAgIHRoaXMuY2Iub25Nb2RhbFRvZ2dsZSh0cnVlKTtcbiAgfVxuXG4gIHNob3dUb29sdGlwKGluZm86IFRvb2x0aXBJbmZvIHwgbnVsbCk6IHZvaWQge1xuICAgIGlmICghaW5mbykge1xuICAgICAgdGhpcy50b29sdGlwQ2FyZC5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHRoaXMudG9vbHRpcFRpdGxlLmlubmVySFRNTCA9ICcnO1xuICAgIGlmIChpbmZvLnJlZ2lvbikge1xuICAgICAgY29uc3QgbWV0YSA9IFJFR0lPTlNbaW5mby5yZWdpb25dO1xuICAgICAgY29uc3QgdGFnID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnc3BhbicpO1xuICAgICAgdGFnLmNsYXNzTmFtZSA9ICdyZWdpb24tdGFnJztcbiAgICAgIHRhZy5zdHlsZS5iYWNrZ3JvdW5kID0gbWV0YS5oZXg7XG4gICAgICB0YWcudGV4dENvbnRlbnQgPSBtZXRhLnNob3J0TmFtZTtcbiAgICAgIHRoaXMudG9vbHRpcFRpdGxlLmFwcGVuZENoaWxkKHRhZyk7XG4gICAgfVxuICAgIGNvbnN0IHNwYW4gPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzcGFuJyk7XG4gICAgc3Bhbi50ZXh0Q29udGVudCA9IGluZm8udGl0bGU7XG4gICAgdGhpcy50b29sdGlwVGl0bGUuYXBwZW5kQ2hpbGQoc3Bhbik7XG4gICAgdGhpcy50b29sdGlwQm9keS50ZXh0Q29udGVudCA9IGluZm8uYm9keTtcbiAgICB0aGlzLnRvb2x0aXBDYXJkLmNsYXNzTGlzdC5hZGQoJ3Zpc2libGUnKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyQ29kZXgodW5sb2NrZWRJZHM6IHN0cmluZ1tdKTogdm9pZCB7XG4gICAgdGhpcy5jb2RleExpc3QuaW5uZXJIVE1MID0gJyc7XG4gICAgZm9yIChjb25zdCBiIG9mIEJSRUFLVEhST1VHSFMpIHtcbiAgICAgIGNvbnN0IGRvbmUgPSB1bmxvY2tlZElkcy5pbmNsdWRlcyhiLmlkKTtcbiAgICAgIGNvbnN0IHJvdyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ2RpdicpO1xuICAgICAgcm93LmNsYXNzTmFtZSA9IGBjb2RleC1yb3cke2RvbmUgPyAnIHVubG9ja2VkJyA6ICcnfWA7XG5cbiAgICAgIGNvbnN0IGxlZnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdkaXYnKTtcbiAgICAgIGNvbnN0IHQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KCdzdHJvbmcnKTtcbiAgICAgIHQuc3R5bGUuZGlzcGxheSA9ICdibG9jayc7XG4gICAgICB0LnN0eWxlLmNvbG9yID0gJyMxMzJjNTQnO1xuICAgICAgdC50ZXh0Q29udGVudCA9IGAke2RvbmUgPyAnXHUyNzEzICcgOiAnJ30ke2IudGl0bGV9YDtcbiAgICAgIGNvbnN0IHN1YiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgIHN1Yi5zdHlsZS5mb250U2l6ZSA9ICcxM3B4JztcbiAgICAgIHN1Yi5zdHlsZS5jb2xvciA9ICcjNWM0NjMyJztcbiAgICAgIHN1Yi50ZXh0Q29udGVudCA9IGIuc3VtbWFyeTtcbiAgICAgIGxlZnQuYXBwZW5kQ2hpbGQodCk7XG4gICAgICBsZWZ0LmFwcGVuZENoaWxkKHN1Yik7XG5cbiAgICAgIGNvbnN0IHJpZ2h0ID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCgnZGl2Jyk7XG4gICAgICByaWdodC5zdHlsZS5kaXNwbGF5ID0gJ2ZsZXgnO1xuICAgICAgcmlnaHQuc3R5bGUuZ2FwID0gJzRweCc7XG4gICAgICBmb3IgKGNvbnN0IHIgb2YgYi5yZWdpb25zKSB7XG4gICAgICAgIGNvbnN0IHRhZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoJ3NwYW4nKTtcbiAgICAgICAgdGFnLmNsYXNzTmFtZSA9ICdyZWdpb24tdGFnJztcbiAgICAgICAgdGFnLnN0eWxlLmJhY2tncm91bmQgPSBSRUdJT05TW3JdLmhleDtcbiAgICAgICAgdGFnLnRleHRDb250ZW50ID0gUkVHSU9OU1tyXS5zaG9ydE5hbWU7XG4gICAgICAgIHJpZ2h0LmFwcGVuZENoaWxkKHRhZyk7XG4gICAgICB9XG5cbiAgICAgIHJvdy5hcHBlbmRDaGlsZChsZWZ0KTtcbiAgICAgIHJvdy5hcHBlbmRDaGlsZChyaWdodCk7XG4gICAgICB0aGlzLmNvZGV4TGlzdC5hcHBlbmRDaGlsZChyb3cpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc2hvd0dhbWVPdmVyKHNuYXA6IEh1ZFNuYXBzaG90KTogdm9pZCB7XG4gICAgdGhpcy5kaXNjb3ZlcnlPdmVybGF5LmNsYXNzTGlzdC5yZW1vdmUoJ3Zpc2libGUnKTtcbiAgICB0aGlzLmNvZGV4T3ZlcmxheS5jbGFzc0xpc3QucmVtb3ZlKCd2aXNpYmxlJyk7XG5cbiAgICBpZiAoc25hcC52aWN0b3J5KSB7XG4gICAgICB0aGlzLmdhbWVvdmVyS2lja2VyLnRleHRDb250ZW50ID0gJ0dvbGRlbiBBZ2Ugb2YgQWxleGFuZHJpYSc7XG4gICAgICB0aGlzLmdhbWVvdmVyVGl0bGUudGV4dENvbnRlbnQgPSAnSGVsbGVuaXN0aWMgVHJpdW1waCEnO1xuICAgICAgdGhpcy5nYW1lb3ZlclN1YnRpdGxlLnRleHRDb250ZW50ID1cbiAgICAgICAgYFlvdSB1bml0ZWQgR3JlZWssIEVneXB0aWFuLCBQZXJzaWFuLCBhbmQgSW5kaWFuIHNjaG9sYXJzaGlwIHRvIHVubG9jayBhbGwgNCBlcG9jaC1tYWtpbmcgSGVsbGVuaXN0aWMgYnJlYWt0aHJvdWdocyEgQmVzdCBQcmVzdGlnZTogJHtzbmFwLmJlc3RQcmVzdGlnZX0uYDtcbiAgICAgIHRoaXMuYnRuRW5kbGVzcy5zdHlsZS5kaXNwbGF5ID0gc25hcC5lbmRsZXNzTW9kZSA/ICdub25lJyA6ICdpbmxpbmUtZmxleCc7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZ2FtZW92ZXJLaWNrZXIudGV4dENvbnRlbnQgPSAnUm95YWwgUGF0cm9uYWdlIExvc3QnO1xuICAgICAgdGhpcy5nYW1lb3ZlclRpdGxlLnRleHRDb250ZW50ID0gJ1BvbGl0aWNhbCBQcmVzc3VyZSBPdmVyd2hlbG1lZCc7XG4gICAgICB0aGlzLmdhbWVvdmVyU3VidGl0bGUudGV4dENvbnRlbnQgPVxuICAgICAgICBgRm9yZ2VyaWVzIGFuZCBoYXJib3IgZGVsYXlzIGNvc3QgdGhlIExpYnJhcnkgdGhlIHJveWFsIGNvdXJ0XHUyMDE5cyBmYXZvci4gSG9zdCBQdWJsaWMgTGVjdHVyZXMgdG8gZGVidW5rIGZha2VzIGFuZCBrZWVwIGNvcHlpc3RzIG1vdmluZyEgQmVzdCBQcmVzdGlnZTogJHtzbmFwLmJlc3RQcmVzdGlnZX0uYDtcbiAgICAgIHRoaXMuYnRuRW5kbGVzcy5zdHlsZS5kaXNwbGF5ID0gJ25vbmUnO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdEJyZWFrdGhyb3VnaHMudGV4dENvbnRlbnQgPSBgJHtzbmFwLmJyZWFrdGhyb3VnaHNVbmxvY2tlZC5sZW5ndGh9IC8gJHtCUkVBS1RIUk9VR0hTLmxlbmd0aH1gO1xuICAgIHRoaXMuc3RhdFByZXN0aWdlLnRleHRDb250ZW50ID0gYCR7c25hcC5wcmVzdGlnZX1gO1xuICAgIHRoaXMuc3RhdEZvcmdlcmllcy50ZXh0Q29udGVudCA9IGAke3NuYXAuZm9yZ2VyaWVzRGVidW5rZWR9YDtcbiAgICB0aGlzLmdhbWVvdmVyT3ZlcmxheS5jbGFzc0xpc3QuYWRkKCd2aXNpYmxlJyk7XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDQW5CLHNCQUFtQjs7O0FDNERuQixNQUFNLDBCQUEwQjtBQUdoQyxNQUFNLG1CQUFtQixvQkFBSSxRQUEyQjtBQUV4RCxXQUFTLGdCQUE4QztBQUNyRCxXQUFRLFdBQStDO0FBQUEsRUFDekQ7QUFFQSxXQUFTLGdCQUNQLFNBQ0EsSUFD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QUFBQSxNQUM1QjtBQUFBLE1BQ0EsVUFBVSxNQUFNO0FBQ2QscUJBQWEsYUFBYTtBQUFBLE1BQzVCO0FBQUEsTUFDQSxtQkFBbUIsTUFBTTtBQUN2QixxQkFBYSxnQkFBZ0I7QUFBQSxNQUMvQjtBQUFBLE1BQ0EsZUFBZSxNQUFNO0FBQ25CLHFCQUFhLGtCQUFrQjtBQUFBLE1BQ2pDO0FBQUEsTUFDQSxjQUFjLE1BQU0sTUFBTSxXQUFXO0FBQUEsTUFDckMsZUFBZSxDQUFDLFNBQWtCO0FBQ2hDLHFCQUFhLGVBQWUsSUFBSTtBQUFBLE1BQ2xDO0FBQUEsSUFDRixDQUFDO0FBRUQsUUFBSSxjQUFjLE1BQU0sUUFBUSxDQUFDO0FBRWpDLGlCQUFhLGFBQWE7QUFBQSxNQUN4QjtBQUFBLE1BQ0EsU0FBUyxNQUFNLElBQUksU0FBUztBQUFBLE1BQzVCLGFBQWEsQ0FBQyxTQUFTLElBQUksT0FBTyxJQUFJO0FBQUEsTUFDdEMsYUFBYSxDQUFDLE9BQU8sSUFBSSxjQUFjLEVBQUU7QUFBQSxNQUN6QyxXQUFXLENBQUMsU0FBUyxJQUFJLFlBQVksSUFBSTtBQUFBLElBQzNDLENBQUM7QUFFRCxVQUFNLFNBQXVDO0FBQUEsTUFDM0MsTUFBTSxlQUFBQyxRQUFPO0FBQUEsTUFDYixRQUFRO0FBQUEsTUFDUixPQUFPLE9BQU87QUFBQSxNQUNkLFFBQVEsT0FBTztBQUFBLE1BQ2YsaUJBQWlCO0FBQUEsTUFDakIsUUFBUTtBQUFBLFFBQ04sV0FBVztBQUFBLFFBQ1gsY0FBYztBQUFBLE1BQ2hCO0FBQUEsTUFDQSxPQUFPO0FBQUEsUUFDTCxNQUFNLGVBQUFBLFFBQU8sTUFBTTtBQUFBLFFBQ25CLFlBQVksZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDM0I7QUFBQSxNQUNBLE9BQU8sQ0FBQyxZQUFZO0FBQUEsSUFDdEI7QUFFQSxVQUFNLE9BQU8sSUFBSSxlQUFBQSxRQUFPLEtBQUssTUFBTTtBQUduQyxTQUFLLFFBQVEsaUJBQWlCLG9CQUFvQixDQUFDLE1BQU07QUFDdkQsUUFBRSxlQUFlO0FBQUEsSUFDbkIsQ0FBQztBQUVELFVBQU0sU0FBcUI7QUFBQSxNQUN6QixJQUFJLFFBQVE7QUFDVixlQUFPLGFBQWEsY0FBYztBQUFBLE1BQ3BDO0FBQUEsTUFDQSxJQUFJLFNBQWlCO0FBQ25CLHFCQUFhLElBQUksT0FBTztBQUFBLE1BQzFCO0FBQUEsTUFDQSxRQUFRO0FBQ04scUJBQWEsVUFBVSxJQUFJO0FBQUEsTUFDN0I7QUFBQSxNQUNBLFNBQVM7QUFDUCxxQkFBYSxVQUFVLEtBQUs7QUFBQSxNQUM5QjtBQUFBLE1BQ0EsZUFBZTtBQUNiLHFCQUFhLGFBQWE7QUFBQSxNQUM1QjtBQUFBLE1BQ0EsY0FBYztBQUNaLGVBQU8sYUFBYSxrQkFBa0I7QUFBQSxNQUN4QztBQUFBLElBQ0Y7QUFFQSxXQUFPLE9BQU87QUFBQSxFQUNoQjtBQUVBLFlBQVU7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
