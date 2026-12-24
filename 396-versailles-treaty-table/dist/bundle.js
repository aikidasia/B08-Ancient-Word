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

  // ../tmp/pf-build-phaser-shim-2IT0DT/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-2IT0DT/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/data/treatyData.ts
  var CATEGORY_META = {
    territorial: { label: "Territorial Borders", shortLabel: "Borders", roman: "I" },
    reparations: { label: "Economic Reparations", shortLabel: "Reparations", roman: "II" },
    security: { label: "Collective Security", shortLabel: "Security", roman: "III" },
    colonial: { label: "Colonial Mandates", shortLabel: "Mandates", roman: "IV" }
  };
  var CATEGORY_ORDER = ["territorial", "reparations", "security", "colonial"];
  var DELEGATIONS = [
    {
      id: "us",
      name: "United States",
      shortName: "U.S.",
      priority: "Fourteen Points & League",
      colorHex: "#254a7c",
      initialApproval: 58,
      backroomDeal: {
        id: "deal_us",
        title: "Senate Covenant Protocol",
        description: "Offer trans-Atlantic credit guarantees to reassure U.S. delegates.",
        capitalCost: 20,
        effects: {
          delegations: { us: 16, france: -3 },
          democratic: 4
        }
      }
    },
    {
      id: "france",
      name: "France",
      shortName: "France",
      priority: "Security & Reparations",
      colorHex: "#8b2635",
      initialApproval: 56,
      backroomDeal: {
        id: "deal_france",
        title: "Anglo-American Guarantee Pact",
        description: "Pledge defensive solidarity along the Rhine in exchange for restraint.",
        capitalCost: 20,
        effects: {
          delegations: { france: 17, colonial: -3 },
          resentment: 3
        }
      }
    },
    {
      id: "britain",
      name: "Britain",
      shortName: "Britain",
      priority: "Maritime & Trade Balance",
      colorHex: "#a37b2c",
      initialApproval: 60,
      backroomDeal: {
        id: "deal_britain",
        title: "Maritime Shipping Accord",
        description: "Confirm Commonwealth trade routes and North Sea naval balance.",
        capitalCost: 20,
        effects: {
          delegations: { britain: 16, us: -2 },
          economic: 4
        }
      }
    },
    {
      id: "colonial",
      name: "Colonial Delegates",
      shortName: "Colonies",
      priority: "Mandate & Rights Reform",
      colorHex: "#2f6b4f",
      initialApproval: 52,
      backroomDeal: {
        id: "deal_colonial",
        title: "Geneva Petition Charter",
        description: "Grant colonized peoples formal hearing rights before the League.",
        capitalCost: 20,
        effects: {
          delegations: { colonial: 18, britain: -4, france: -3 },
          democratic: 5
        }
      }
    }
  ];
  var CLAUSES = [
    // I. TERRITORIAL BORDERS
    {
      id: "rhineland",
      category: "territorial",
      title: "Rhineland & Alsace-Lorraine",
      regionName: "Rhineland",
      mapX: 0.375,
      mapY: 0.43,
      context: "France demands a permanent buffer on the Rhine after two devastating invasions.",
      choices: [
        {
          id: "rhine_annex",
          label: "Permanent Allied Buffer State",
          stance: "harsh",
          summary: "Return Alsace-Lorraine and detach the Rhineland under indefinite occupation.",
          historicalNote: "Maximizes immediate French security but fuels intense German nationalism.",
          effects: {
            delegations: { france: 18, us: -14, britain: -8, colonial: -2 },
            economic: -7,
            democratic: -8,
            resentment: 19
          }
        },
        {
          id: "rhine_demil",
          label: "15-Year Demilitarized Zone",
          stance: "moderate",
          summary: "Return Alsace-Lorraine; demilitarize the Rhineland with temporary Allied oversight.",
          historicalNote: "Close to the historical 1919 compromise balancing security and sovereignty.",
          effects: {
            delegations: { france: 8, us: 4, britain: 8, colonial: 0 },
            economic: 3,
            democratic: 2,
            resentment: 6
          }
        },
        {
          id: "rhine_plebiscite",
          label: "Supervised Plebiscites & Open Border",
          stance: "idealist",
          summary: "Return Alsace-Lorraine; guarantee mutual border arbitration via the League.",
          historicalNote: "Aligns with self-determination principles but alarms French defense planners.",
          effects: {
            delegations: { france: -13, us: 14, britain: 4, colonial: 6 },
            economic: 7,
            democratic: 9,
            resentment: -7
          }
        }
      ]
    },
    {
      id: "eastern_borders",
      category: "territorial",
      title: "Polish Corridor & Central Europe",
      regionName: "Danzig & Danube",
      mapX: 0.59,
      mapY: 0.365,
      context: "New states rise from fallen empires, creating tangled ethnic frontiers across Eastern Europe.",
      choices: [
        {
          id: "east_corridor",
          label: "Strict Corridor & Hard Frontiers",
          stance: "harsh",
          summary: "Assign Danzig and Upper Silesia outright without local referendums.",
          historicalNote: "Strengthens Poland strategically but creates enduring minority flashpoints.",
          effects: {
            delegations: { france: 11, us: -8, britain: -6, colonial: -3 },
            economic: -5,
            democratic: -6,
            resentment: 15
          }
        },
        {
          id: "east_free_city",
          label: "Free City of Danzig & Plebiscites",
          stance: "moderate",
          summary: "Place Danzig under League administration and hold border votes in Silesia.",
          historicalNote: "Attempts to reconcile Polish sea access with local self-determination.",
          effects: {
            delegations: { france: 4, us: 7, britain: 7, colonial: 3 },
            economic: 3,
            democratic: 6,
            resentment: 4
          }
        },
        {
          id: "east_customs",
          label: "Danubian Customs Union & Minority Charter",
          stance: "idealist",
          summary: "Pair self-determination plebiscites with enforceable minority rights and free rail transit.",
          historicalNote: "Prevents economic fragmentation across former imperial markets.",
          effects: {
            delegations: { france: -7, us: 13, britain: 6, colonial: 9 },
            economic: 9,
            democratic: 11,
            resentment: -6
          }
        }
      ]
    },
    // II. ECONOMIC REPARATIONS
    {
      id: "reparations_bill",
      category: "reparations",
      title: "War Guilt & Reparations Bill",
      regionName: "Berlin & Paris",
      mapX: 0.505,
      mapY: 0.285,
      context: "Northern France lies in ruins; delegates clash over whether Germany should pay total war costs.",
      choices: [
        {
          id: "rep_blank_check",
          label: "Article 231 & Maximum Reparations",
          stance: "harsh",
          summary: "Assign sole war guilt and demand 132 billion gold marks over decades.",
          historicalNote: "Triggers hyperinflation risks and deep resentment against the young republic.",
          effects: {
            delegations: { france: 17, britain: 4, us: -12, colonial: -3 },
            economic: -15,
            democratic: -10,
            resentment: 20
          }
        },
        {
          id: "rep_capped",
          label: "Capped Reconstruction Fund",
          stance: "moderate",
          summary: "Limit payments strictly to civilian reconstruction, indexed to export capacity.",
          historicalNote: "Provides French recovery funds without collapsing Central European credit.",
          effects: {
            delegations: { france: 5, britain: 9, us: 8, colonial: 2 },
            economic: 9,
            democratic: 7,
            resentment: 2
          }
        },
        {
          id: "rep_mutual",
          label: "Allied Debt Relief & Mutual Rebuild",
          stance: "idealist",
          summary: "Pool international reconstruction loans and cancel punitive war-guilt penalties.",
          historicalNote: "Stabilizes Europe rapidly but faces fierce domestic backlash in Paris.",
          effects: {
            delegations: { france: -15, britain: 6, us: 10, colonial: 6 },
            economic: 14,
            democratic: 10,
            resentment: -9
          }
        }
      ]
    },
    {
      id: "trade_ruhr",
      category: "reparations",
      title: "Industrial Coal & Trade Tariffs",
      regionName: "Saar & Ruhr",
      mapX: 0.465,
      mapY: 0.375,
      context: "Coal, steel, and shipping lanes will decide whether postwar Europe recovers or stagnates.",
      choices: [
        {
          id: "trade_seize",
          label: "Saar Seizure & Punitive Tariffs",
          stance: "harsh",
          summary: "Transfer Saar coal mines and restrict German merchant shipping indefinitely.",
          historicalNote: "Protects Allied industry short-term while choking continental trade.",
          effects: {
            delegations: { france: 13, britain: 5, us: -10, colonial: -4 },
            economic: -10,
            democratic: -5,
            resentment: 13
          }
        },
        {
          id: "trade_commission",
          label: "15-Year Coal Accord & Open Ports",
          stance: "moderate",
          summary: "Share Saar output for reconstruction while restoring normal maritime trade.",
          historicalNote: "Balances French industrial needs with British commercial priorities.",
          effects: {
            delegations: { france: 6, britain: 10, us: 5, colonial: 2 },
            economic: 7,
            democratic: 4,
            resentment: 3
          }
        },
        {
          id: "trade_european",
          label: "Joint Coal-Steel Authority",
          stance: "idealist",
          summary: "Place Rhine-Ruhr coal and steel under shared European economic supervision.",
          historicalNote: "Early vision of economic interdependence that binds former rivals together.",
          effects: {
            delegations: { france: -5, britain: 4, us: 12, colonial: 5 },
            economic: 12,
            democratic: 8,
            resentment: -7
          }
        }
      ]
    },
    // III. COLLECTIVE SECURITY
    {
      id: "league_covenant",
      category: "security",
      title: "League of Nations Covenant",
      regionName: "Geneva",
      mapX: 0.475,
      mapY: 0.485,
      context: "Can a permanent international assembly replace secret alliances and prevent future wars?",
      choices: [
        {
          id: "league_victors",
          label: "Victors-Only League & Unanimous Veto",
          stance: "harsh",
          summary: "Exclude defeated nations indefinitely and require unanimous votes for sanctions.",
          historicalNote: "Leaves the League paralyzed when revisionist powers challenge the order.",
          effects: {
            delegations: { france: 8, britain: 6, us: -10, colonial: -8 },
            economic: -2,
            democratic: -9,
            resentment: 11
          }
        },
        {
          id: "league_inclusive",
          label: "Inclusive League with Binding Arbitration",
          stance: "moderate",
          summary: "Admit democratic republics promptly and empower economic sanctions by majority vote.",
          historicalNote: "Gives collective security real teeth while keeping Great Powers engaged.",
          effects: {
            delegations: { us: 12, britain: 7, france: 6, colonial: 7 },
            economic: 5,
            democratic: 12,
            resentment: -5
          }
        },
        {
          id: "league_force",
          label: "League Peacekeeping Corps & Equal Seat",
          stance: "idealist",
          summary: "Establish an international rapid-response force and racial-equality clause.",
          historicalNote: "Bold collective security, though imperial powers resist yielding sovereignty.",
          effects: {
            delegations: { us: 8, france: 10, britain: -11, colonial: 15 },
            economic: 2,
            democratic: 14,
            resentment: -6
          }
        }
      ]
    },
    {
      id: "disarmament",
      category: "security",
      title: "Disarmament & Naval Limits",
      regionName: "North Sea",
      mapX: 0.38,
      mapY: 0.275,
      context: "Allies debate whether to disarm only the defeated powers or pursue mutual arms reductions.",
      choices: [
        {
          id: "arms_unilateral",
          label: "Unilateral German Disarmament",
          stance: "harsh",
          summary: "Cap German forces at 100,000, ban aircraft/submarines; Allies keep full fleets.",
          historicalNote: "Preserves British naval supremacy and French edge, but breeds grievance.",
          effects: {
            delegations: { france: 12, britain: 12, us: -9, colonial: -4 },
            economic: -2,
            democratic: -5,
            resentment: 12
          }
        },
        {
          id: "arms_phased",
          label: "Phased Mutual Reductions & Inspections",
          stance: "moderate",
          summary: "Disarm defeated armies now and bind all League members to staged arms caps.",
          historicalNote: "Reduces military spending while maintaining credible deterrence.",
          effects: {
            delegations: { france: 5, britain: 5, us: 10, colonial: 5 },
            economic: 7,
            democratic: 8,
            resentment: -4
          }
        },
        {
          id: "arms_freedom",
          label: "Freedom of the Seas & Deep Arms Cuts",
          stance: "idealist",
          summary: "Enact broad naval parity and rapid continental demobilization.",
          historicalNote: "Satisfies Point Two of the Fourteen Points but alarms London and Paris.",
          effects: {
            delegations: { france: -11, britain: -13, us: 16, colonial: 8 },
            economic: 9,
            democratic: 9,
            resentment: -6
          }
        }
      ]
    },
    // IV. COLONIAL MANDATES & PETITIONS
    {
      id: "ottoman_mandates",
      category: "colonial",
      title: "Levant & Former Imperial Territories",
      regionName: "Levant & Mandates",
      mapX: 0.655,
      mapY: 0.495,
      context: "Arab, Asian, and African delegates petition for the self-determination promised during the war.",
      choices: [
        {
          id: "col_annex",
          label: "Secret Partition & Direct Mandates",
          stance: "harsh",
          summary: "Divide former Ottoman and German territories into British and French spheres.",
          historicalNote: "Fulfills wartime imperial bargains but ignites anti-colonial uprisings.",
          effects: {
            delegations: { britain: 13, france: 12, us: -10, colonial: -18 },
            economic: 2,
            democratic: -10,
            resentment: 12
          }
        },
        {
          id: "col_timed",
          label: "Time-Bound League Trusteeships",
          stance: "moderate",
          summary: "Establish 10-year League mandates with binding milestones toward self-rule.",
          historicalNote: "Balances imperial transition concerns with enforceable accountability.",
          effects: {
            delegations: { britain: 4, france: 3, us: 9, colonial: 10 },
            economic: 4,
            democratic: 8,
            resentment: -2
          }
        },
        {
          id: "col_sovereign",
          label: "Immediate Regional Self-Government",
          stance: "idealist",
          summary: "Recognize local assemblies across the Levant and Pacific without imperial tutelage.",
          historicalNote: "Honors self-determination petitions directly, straining London and Paris.",
          effects: {
            delegations: { britain: -12, france: -11, us: 11, colonial: 20 },
            economic: 3,
            democratic: 12,
            resentment: -6
          }
        }
      ]
    },
    {
      id: "colonial_petitions",
      category: "colonial",
      title: "Independence Petitions & Shantung",
      regionName: "Colonial Petitions",
      mapX: 0.305,
      mapY: 0.495,
      context: "Delegates from colonized regions request civil equality, trade autonomy, and end to concessions.",
      choices: [
        {
          id: "pet_dismiss",
          label: "Defer Petitions to Imperial Capitals",
          stance: "harsh",
          summary: "Rule colonial governance an internal imperial affair outside conference scope.",
          historicalNote: "Triggers global disillusionment among colonized peoples and reformers.",
          effects: {
            delegations: { britain: 11, france: 9, us: -7, colonial: -17 },
            economic: 1,
            democratic: -9,
            resentment: 10
          }
        },
        {
          id: "pet_commission",
          label: "Permanent Mandate Oversight & Civil Rights",
          stance: "moderate",
          summary: "Create an independent League rights commission and return disputed Asian ports.",
          historicalNote: "Establishes an international legal path for colonial reform.",
          effects: {
            delegations: { britain: 2, france: 2, us: 8, colonial: 12 },
            economic: 4,
            democratic: 9,
            resentment: -3
          }
        },
        {
          id: "pet_charter",
          label: "Universal Self-Determination Charter",
          stance: "idealist",
          summary: "Commit all signatories to phased decolonization and equal League representation.",
          historicalNote: "Transforms the 1919 settlement into a truly global compact.",
          effects: {
            delegations: { britain: -11, france: -10, us: 10, colonial: 19 },
            economic: 5,
            democratic: 13,
            resentment: -7
          }
        }
      ]
    }
  ];
  var CRISES = [
    {
      id: "crisis_silesia",
      triggerAfterSealed: 2,
      title: "Silesian Border Uprising",
      regionName: "Upper Silesia",
      mapX: 0.545,
      mapY: 0.455,
      description: "Armed militias clash across Upper Silesia over contested coal towns before treaty lines are finalized.",
      options: [
        {
          id: "silesia_plebiscite",
          label: "Deploy League Observers & Plebiscite",
          description: "Spend 15 Political Capital to supervise a peaceful regional vote.",
          capitalCost: 15,
          effects: {
            delegations: { us: 8, britain: 6, colonial: 4 },
            democratic: 7,
            resentment: -6
          }
        },
        {
          id: "silesia_garrison",
          label: "Authorize Allied Border Garrison",
          description: "Back French-led security patrols to halt fighting immediately.",
          capitalCost: 5,
          effects: {
            delegations: { france: 10, us: -5 },
            resentment: 7,
            economic: -3
          }
        },
        {
          id: "silesia_trade",
          label: "Guarantee Shared Coal Corridor",
          description: "Broker a cross-border rail and customs pact for local miners.",
          capitalCost: 10,
          effects: {
            delegations: { britain: 8, us: 4, france: -3 },
            economic: 6,
            resentment: -3
          }
        }
      ]
    },
    {
      id: "crisis_levant",
      triggerAfterSealed: 4,
      title: "Damascus & Cairo Independence Protests",
      regionName: "Eastern Mediterranean",
      mapX: 0.675,
      mapY: 0.755,
      description: "General strikes erupt across Cairo and Damascus demanding immediate recognition of wartime independence pledges.",
      options: [
        {
          id: "levant_inquiry",
          label: "Dispatch Self-Determination Inquiry",
          description: "Spend 15 Political Capital to send an international fact-finding mission.",
          capitalCost: 15,
          effects: {
            delegations: { colonial: 13, us: 8, britain: -5, france: -5 },
            democratic: 8,
            resentment: -5
          }
        },
        {
          id: "levant_autonomy",
          label: "Negotiate Municipal Autonomy Accord",
          description: "Grant local parliaments fiscal control while retaining trade treaties.",
          capitalCost: 10,
          effects: {
            delegations: { colonial: 8, britain: 4, france: 2 },
            economic: 4,
            democratic: 5,
            resentment: -2
          }
        },
        {
          id: "levant_order",
          label: "Uphold Mandate Martial Order",
          description: "Support imperial garrisons to restore port security rapidly.",
          capitalCost: 0,
          effects: {
            delegations: { britain: 8, france: 7, colonial: -12, us: -6 },
            democratic: -6,
            resentment: 8
          }
        }
      ]
    },
    {
      id: "crisis_ruhr",
      triggerAfterSealed: 6,
      title: "Rhine Industrial Strike & Unrest",
      regionName: "Lower Rhine",
      mapX: 0.43,
      mapY: 0.42,
      description: "Economic panic sparks factory strikes and radical marches along the Rhine as delegates near final signing.",
      options: [
        {
          id: "ruhr_credit",
          label: "Emergency Stabilization Credits",
          description: "Spend 15 Political Capital to back food imports and wage stability.",
          capitalCost: 15,
          effects: {
            delegations: { us: 7, britain: 7, france: 3 },
            economic: 9,
            democratic: 6,
            resentment: -7
          }
        },
        {
          id: "ruhr_mediate",
          label: "Convene Tripartite Labor Mediation",
          description: "Bring Allied and local civic representatives to the map table.",
          capitalCost: 10,
          effects: {
            delegations: { us: 6, colonial: 5, france: -3 },
            democratic: 7,
            resentment: -4
          }
        },
        {
          id: "ruhr_blockade",
          label: "Maintain Naval Blockade Pressure",
          description: "Keep blockade leverage in place until the final treaty is signed.",
          capitalCost: 0,
          effects: {
            delegations: { france: 8, britain: 4, us: -8, colonial: -4 },
            economic: -8,
            democratic: -5,
            resentment: 10
          }
        }
      ]
    }
  ];

  // src/simulation/engine.ts
  var clamp = (v, min = 0, max = 100) => Math.max(min, Math.min(max, Math.round(v)));
  var TreatySimulation = class {
    state;
    listeners = [];
    constructor() {
      this.state = this.createInitialState();
    }
    createInitialState() {
      const delegations = {
        us: 58,
        france: 56,
        britain: 60,
        colonial: 52
      };
      for (const d of DELEGATIONS) {
        delegations[d.id] = d.initialApproval;
      }
      return {
        screen: "title",
        politicalCapital: 85,
        delegations,
        economicStability: 52,
        democraticResilience: 50,
        revisionistResentment: 34,
        sealedClauses: {},
        activeCategory: "territorial",
        selectedClauseId: CLAUSES[0].id,
        hoveredChoiceId: null,
        activeCrisisId: null,
        resolvedCrisisIds: [],
        dealsUsed: { us: 0, france: 0, britain: 0, colonial: 0 },
        turnCount: 0,
        verdict: null,
        lastEventMessage: "Select a treaty clause on the parchment desk to begin drafting."
      };
    }
    getState() {
      return this.state;
    }
    subscribe(listener) {
      this.listeners.push(listener);
      return () => {
        this.listeners = this.listeners.filter((l) => l !== listener);
      };
    }
    emit() {
      for (const l of this.listeners) {
        l(this.state);
      }
    }
    startGame() {
      this.state = {
        ...this.createInitialState(),
        screen: "playing",
        lastEventMessage: "Delegates are seated. Draft and seal all 8 treaty clauses."
      };
      this.emit();
    }
    restart() {
      this.startGame();
    }
    setCategory(cat) {
      const firstInCat = CLAUSES.find((c) => c.category === cat);
      this.state.activeCategory = cat;
      if (firstInCat) {
        this.state.selectedClauseId = firstInCat.id;
      }
      this.state.hoveredChoiceId = null;
      this.emit();
    }
    selectClause(clauseId) {
      const clause = CLAUSES.find((c) => c.id === clauseId);
      if (!clause) return;
      this.state.activeCategory = clause.category;
      this.state.selectedClauseId = clause.id;
      this.state.hoveredChoiceId = null;
      this.emit();
    }
    setHoveredChoice(choiceId) {
      if (this.state.hoveredChoiceId === choiceId) return;
      this.state.hoveredChoiceId = choiceId;
      this.emit();
    }
    getClause(clauseId) {
      return CLAUSES.find((c) => c.id === clauseId);
    }
    getActiveCrisis() {
      if (!this.state.activeCrisisId) return null;
      return CRISES.find((c) => c.id === this.state.activeCrisisId) ?? null;
    }
    getSealedCount() {
      return Object.keys(this.state.sealedClauses).length;
    }
    canRatify() {
      return this.state.screen === "playing" && this.getSealedCount() === CLAUSES.length && this.state.activeCrisisId === null;
    }
    /**
     * Computes a preview of metrics if the player applies a given MetricDelta.
     */
    previewEffects(delta) {
      const s = this.state;
      const base = {
        economicStability: s.economicStability,
        democraticResilience: s.democraticResilience,
        revisionistResentment: s.revisionistResentment,
        delegations: { ...s.delegations }
      };
      if (!delta) return base;
      base.economicStability = clamp(base.economicStability + (delta.economic ?? 0));
      base.democraticResilience = clamp(base.democraticResilience + (delta.democratic ?? 0));
      base.revisionistResentment = clamp(base.revisionistResentment + (delta.resentment ?? 0));
      if (delta.delegations) {
        for (const id of Object.keys(delta.delegations)) {
          base.delegations[id] = clamp(base.delegations[id] + (delta.delegations[id] ?? 0));
        }
      }
      return base;
    }
    applyDelta(delta) {
      this.state.economicStability = clamp(this.state.economicStability + (delta.economic ?? 0));
      this.state.democraticResilience = clamp(this.state.democraticResilience + (delta.democratic ?? 0));
      this.state.revisionistResentment = clamp(this.state.revisionistResentment + (delta.resentment ?? 0));
      if (delta.capital) {
        this.state.politicalCapital = Math.max(0, this.state.politicalCapital + delta.capital);
      }
      if (delta.delegations) {
        for (const id of Object.keys(delta.delegations)) {
          this.state.delegations[id] = clamp(this.state.delegations[id] + (delta.delegations[id] ?? 0));
        }
      }
    }
    subtractDelta(delta) {
      this.state.economicStability = clamp(this.state.economicStability - (delta.economic ?? 0));
      this.state.democraticResilience = clamp(this.state.democraticResilience - (delta.democratic ?? 0));
      this.state.revisionistResentment = clamp(this.state.revisionistResentment - (delta.resentment ?? 0));
      if (delta.delegations) {
        for (const id of Object.keys(delta.delegations)) {
          this.state.delegations[id] = clamp(this.state.delegations[id] - (delta.delegations[id] ?? 0));
        }
      }
    }
    checkDelegationCollapse() {
      for (const d of DELEGATIONS) {
        if (this.state.delegations[d.id] <= 0) {
          this.state.screen = "gameover";
          this.state.verdict = this.buildCollapseVerdict(d.id);
          this.state.lastEventMessage = `${d.name} delegation walked out! The Paris Conference has collapsed.`;
          return true;
        }
      }
      return false;
    }
    sealClause(clauseId, choiceId) {
      if (this.state.screen !== "playing") {
        return { ok: false, amended: false, crisisTriggered: null };
      }
      if (this.state.activeCrisisId) {
        this.state.lastEventMessage = "Resolve the active regional uprising before sealing new clauses.";
        this.emit();
        return { ok: false, amended: false, crisisTriggered: null };
      }
      const clause = CLAUSES.find((c) => c.id === clauseId);
      if (!clause) return { ok: false, amended: false, crisisTriggered: null };
      const choice = clause.choices.find((ch) => ch.id === choiceId);
      if (!choice) return { ok: false, amended: false, crisisTriggered: null };
      const existingChoiceId = this.state.sealedClauses[clauseId];
      let amended = false;
      if (existingChoiceId) {
        if (existingChoiceId === choiceId) {
          return { ok: false, amended: false, crisisTriggered: null };
        }
        const amendCost = 15;
        if (this.state.politicalCapital < amendCost) {
          this.state.lastEventMessage = `Need ${amendCost} Political Capital to amend a sealed clause.`;
          this.emit();
          return { ok: false, amended: false, crisisTriggered: null };
        }
        const oldChoice = clause.choices.find((ch) => ch.id === existingChoiceId);
        if (oldChoice) {
          this.subtractDelta(oldChoice.effects);
        }
        this.state.politicalCapital -= amendCost;
        amended = true;
      }
      this.state.sealedClauses[clauseId] = choiceId;
      this.applyDelta(choice.effects);
      this.state.turnCount += 1;
      this.state.hoveredChoiceId = null;
      this.state.lastEventMessage = amended ? `Amended "${clause.title}" to: ${choice.label}.` : `Sealed "${clause.title}": ${choice.label}.`;
      if (this.checkDelegationCollapse()) {
        this.emit();
        return { ok: true, amended, crisisTriggered: null };
      }
      let crisisTriggered = null;
      const sealedCount = this.getSealedCount();
      if (!amended) {
        const nextCrisis = CRISES.find(
          (cr) => cr.triggerAfterSealed === sealedCount && !this.state.resolvedCrisisIds.includes(cr.id)
        );
        if (nextCrisis) {
          this.state.activeCrisisId = nextCrisis.id;
          this.state.lastEventMessage = `FLASHPOINT: ${nextCrisis.title} erupted in ${nextCrisis.regionName}!`;
          crisisTriggered = nextCrisis;
        } else {
          const nextUnsealed = CLAUSES.find((c) => !this.state.sealedClauses[c.id]);
          if (nextUnsealed) {
            this.state.selectedClauseId = nextUnsealed.id;
            this.state.activeCategory = nextUnsealed.category;
          }
        }
      }
      this.emit();
      return { ok: true, amended, crisisTriggered };
    }
    executeBackroomDeal(delegationId) {
      if (this.state.screen !== "playing") return false;
      const def = DELEGATIONS.find((d) => d.id === delegationId);
      if (!def) return false;
      const deal = def.backroomDeal;
      if (this.state.politicalCapital < deal.capitalCost) {
        this.state.lastEventMessage = `Insufficient Political Capital (${deal.capitalCost} required) for ${deal.title}.`;
        this.emit();
        return false;
      }
      this.state.politicalCapital -= deal.capitalCost;
      this.state.dealsUsed[delegationId] = (this.state.dealsUsed[delegationId] ?? 0) + 1;
      this.applyDelta(deal.effects);
      this.state.lastEventMessage = `Backroom Deal struck: ${deal.title} (${def.shortName} reassured).`;
      this.checkDelegationCollapse();
      this.emit();
      return true;
    }
    resolveCrisis(optionId) {
      if (this.state.screen !== "playing" || !this.state.activeCrisisId) return false;
      const crisis = this.getActiveCrisis();
      if (!crisis) return false;
      const opt = crisis.options.find((o) => o.id === optionId);
      if (!opt) return false;
      if (this.state.politicalCapital < opt.capitalCost) {
        this.state.lastEventMessage = `Need ${opt.capitalCost} Political Capital for "${opt.label}".`;
        this.emit();
        return false;
      }
      this.state.politicalCapital -= opt.capitalCost;
      this.applyDelta(opt.effects);
      this.state.resolvedCrisisIds.push(crisis.id);
      this.state.activeCrisisId = null;
      this.state.lastEventMessage = `Stabilized ${crisis.regionName}: ${opt.label}.`;
      if (!this.checkDelegationCollapse()) {
        const nextUnsealed = CLAUSES.find((c) => !this.state.sealedClauses[c.id]);
        if (nextUnsealed) {
          this.state.selectedClauseId = nextUnsealed.id;
          this.state.activeCategory = nextUnsealed.category;
        }
      }
      this.emit();
      return true;
    }
    /**
     * 1919–1939 Forward Projection Engine:
     * Simulates how current treaty terms compound over 20 years (1919, 1924, 1929, 1934, 1939),
     * including nonlinear compounding when low economic stability meets high revisionist resentment.
     */
    computeProjectionSeries(override) {
      const econ0 = override ? override.economicStability : this.state.economicStability;
      const dem0 = override ? override.democraticResilience : this.state.democraticResilience;
      const res0 = override ? override.revisionistResentment : this.state.revisionistResentment;
      const years = [1919, 1924, 1929, 1934, 1939];
      const points = [];
      let econ = econ0;
      let dem = dem0;
      let res = res0;
      for (let i = 0; i < years.length; i++) {
        points.push({
          year: years[i],
          economic: clamp(econ),
          democratic: clamp(dem),
          resentment: clamp(res)
        });
        const shock = years[i] === 1924 ? -6 : years[i] === 1929 ? -4 : 0;
        const econDrift = (econ - 50) * 0.14 - (res > 55 ? (res - 55) * 0.18 : 0) + shock * (econ < 50 ? 1.3 : 0.45);
        const demDrift = (econ - 48) * 0.14 - (res - 42) * 0.18 + (dem - 50) * 0.08;
        const resDrift = (res - 45) * 0.16 + (econ < 45 ? (45 - econ) * 0.22 : -2) - (dem > 60 ? (dem - 60) * 0.14 : 0);
        econ = clamp(econ + econDrift);
        dem = clamp(dem + demDrift);
        res = clamp(res + resDrift);
      }
      return points;
    }
    getOutlookHeadline() {
      const series = this.computeProjectionSeries();
      const end = series[series.length - 1];
      if (end.resentment >= 70) return "1939 Warning: Severe Revisionist Crisis";
      if (end.resentment >= 54) return "1939 Outlook: Fragile Armistice & Rising Strain";
      if (end.economic >= 62 && end.democratic >= 62 && end.resentment <= 38) {
        return "1939 Outlook: Durable Collective Peace";
      }
      if (end.democratic >= 54 && end.economic >= 52) {
        return "1939 Outlook: Stable Postwar Order";
      }
      return "1939 Outlook: Tense Diplomatic Balance";
    }
    computeLiveScore() {
      const series = this.computeProjectionSeries();
      const end = series[series.length - 1];
      const minDel = Math.min(...Object.values(this.state.delegations));
      const avgDel = Object.values(this.state.delegations).reduce((a, b) => a + b, 0) / 4;
      const raw = end.economic * 0.3 + end.democratic * 0.3 + (100 - end.resentment) * 0.28 + avgDel * 0.12 - (minDel < 25 ? (25 - minDel) * 0.5 : 0);
      return Math.max(0, Math.round(raw * 10));
    }
    ratifyTreaty() {
      if (!this.canRatify()) return false;
      this.state.screen = "gameover";
      this.state.verdict = this.buildRatificationVerdict();
      this.state.lastEventMessage = "Treaty of Versailles 1919 ratified! Reviewing 1919\u20131939 projection.";
      this.emit();
      return true;
    }
    buildCollapseVerdict(delegationId) {
      const def = DELEGATIONS.find((d) => d.id === delegationId);
      return {
        grade: "F",
        title: "Conference Collapsed",
        summary: `The ${def.name} delegation withdrew from Paris after their core priorities were repeatedly sidelined. Without consensus, Europe fractured into rival bilateral pacts.`,
        collapsedBy: delegationId,
        finalScore: Math.round(this.computeLiveScore() * 0.35),
        milestones: [
          {
            year: 1920,
            headline: "Fragmented Armistice",
            detail: "Without a unified treaty, regional militias and unilateral occupations spread across borderlands.",
            tone: "negative"
          },
          {
            year: 1929,
            headline: "Unchecked Economic Contagion",
            detail: "Disjointed tariffs and unresolved war debts deepen the global downturn.",
            tone: "negative"
          },
          {
            year: 1939,
            headline: "Return to Great Power Rivalry",
            detail: "Competing alliances remilitarize with no functioning League assembly to mediate crises.",
            tone: "negative"
          }
        ],
        historicalComparison: "In 1919, keeping all major delegations at the table required painful compromises\u2014often at the expense of colonial petitions and long-term economic stability."
      };
    }
    buildRatificationVerdict() {
      const series = this.computeProjectionSeries();
      const y1924 = series[1];
      const y1929 = series[2];
      const y1934 = series[3];
      const y1939 = series[4];
      const score = this.computeLiveScore();
      let grade = "C";
      let title = "Fragile Interwar Armistice";
      let summary = "Your treaty held the Paris delegations together, but lingering economic and border grievances leave Europe vulnerable by the late 1930s.";
      if (score >= 760 && y1939.resentment <= 38) {
        grade = "S";
        title = "Durable Concert of Nations";
        summary = "A landmark diplomatic achievement: balanced reconstruction, credible collective security, and meaningful mandate reforms keep Europe and colonized regions on a peaceful trajectory through 1939.";
      } else if (score >= 660 && y1939.resentment <= 48) {
        grade = "A";
        title = "Resilient Postwar Order";
        summary = "Pragmatic compromises preserve economic recovery and democratic institutions. While regional tensions surface in the 1930s, the League mediates them without continental war.";
      } else if (score >= 560) {
        grade = "B";
        title = "Uneasy Twenty-Year Truce";
        summary = "The conference avoided collapse and stabilized the 1920s, yet unresolved grievances test the League of Nations severely as the 1930s unfold.";
      } else if (score >= 450) {
        grade = "C";
        title = "Fragile Interwar Armistice";
        summary = "Harsh trade-offs placated immediate demands in 1919, but economic strain and rising revisionism erode democratic resilience by 1934.";
      } else {
        grade = "D";
        title = "The Road to 1939";
        summary = "Punitive terms and unaddressed petitions fuel severe revisionist resentment. Just as critics warned in 1919, this settlement proves to be a twenty-year armistice rather than a lasting peace.";
      }
      const milestones = [
        {
          year: 1924,
          headline: y1924.economic >= 55 ? "Postwar Credit Stabilizes" : "Currency & Debt Strain",
          detail: y1924.economic >= 55 ? "Calibrated reconstruction terms allow European trade and industry to recover steadily." : "Heavy reparation schedules and trade barriers trigger inflation and political polarization.",
          tone: y1924.economic >= 55 ? "positive" : "negative"
        },
        {
          year: 1929,
          headline: y1929.democratic >= 56 ? "League Weathers Global Slump" : "Depression Tests Fragile Republics",
          detail: y1929.democratic >= 56 ? "Cross-border trade compacts and democratic safeguards blunt the shock of 1929." : "Global financial contraction undermines centrist coalitions and empowers nationalist movements.",
          tone: y1929.democratic >= 56 ? "positive" : y1929.democratic >= 44 ? "mixed" : "negative"
        },
        {
          year: 1934,
          headline: y1934.resentment <= 45 ? "Collective Security Holds" : "Revisionist Rearmament",
          detail: y1934.resentment <= 45 ? "Binding arbitration and mandate oversight keep border disputes at the negotiating table." : "Revisionist factions exploit border and reparation grievances to challenge the 1919 settlement.",
          tone: y1934.resentment <= 45 ? "positive" : "negative"
        },
        {
          year: 1939,
          headline: y1939.resentment <= 42 ? "Peace Preserved at Twenty Years" : "Twenty-Year Reckoning",
          detail: y1939.resentment <= 42 ? `Economic Stability (${y1939.economic}%), Democratic Resilience (${y1939.democratic}%), and contained Resentment (${y1939.resentment}%) avert continental war.` : `High Revisionist Resentment (${y1939.resentment}%) collides with strained institutions (${y1939.democratic}%), bringing Europe to the brink.`,
          tone: y1939.resentment <= 42 ? "positive" : y1939.resentment <= 58 ? "mixed" : "negative"
        }
      ];
      const historicalComparison = "Historically, the 1919 Treaty of Versailles imposed Article 231 war guilt, heavy reparations, Rhineland demilitarization, and imperial mandates while excluding defeated powers from the early League\u2014contributing to severe interwar instability.";
      return {
        grade,
        title,
        summary,
        finalScore: score,
        milestones,
        historicalComparison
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
        bgmVolume: 0.34,
        sfxVolume: 0.72,
        muteStorageKey: "versailles1919_muted",
        defaultSfxMinGapMs: 45
      });
    }
    async preload() {
      if (this.loaded) return;
      this.loaded = true;
      try {
        await this.audio.load({
          bgm: "assets/audio/bgm_versailles.mp3",
          wax_stamp: "assets/audio/sfx_wax_stamp.wav",
          parchment: "assets/audio/sfx_parchment.wav",
          quill: "assets/audio/sfx_quill.wav",
          deal: "assets/audio/sfx_deal.wav",
          crisis: "assets/audio/sfx_crisis.wav",
          ratify: "assets/audio/sfx_ratify.wav",
          click: "assets/audio/sfx_click.wav"
        });
      } catch {
      }
    }
    unlockAndStartBgm() {
      this.audio.unlock();
      if (!this.bgmStarted) {
        this.bgmStarted = true;
        this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 900 });
      }
    }
    playSfx(name, volume = 0.78) {
      this.audio.unlock();
      this.audio.playSfx(name, { volume, jitter: 0.04 });
    }
    toggleMute() {
      this.audio.toggleMute();
      return this.audio.isMuted();
    }
    isMuted() {
      return this.audio.isMuted();
    }
    setBgmVolume(vol) {
      this.audio.setBgmVolume(vol);
    }
  };

  // src/scenes/TableScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var TableScene = class extends import_phaser.default.Scene {
    sim;
    callbacks;
    bgImage;
    quillProp;
    compassProp;
    centerpieceSeal;
    scorchGraphics;
    emberGraphics;
    pulseGraphics;
    embers = [];
    pins = /* @__PURE__ */ new Map();
    crisisContainer = null;
    crisisSprite = null;
    crisisRing = null;
    crisisLabel = null;
    mapRect = { x: 0, y: 0, w: 1280, h: 720 };
    elapsedSec = 0;
    currentResentment = 34;
    unsubSim = null;
    resizeHandler = null;
    constructor() {
      super({ key: "TableScene" });
    }
    bind(sim, callbacks) {
      this.sim = sim;
      this.callbacks = callbacks;
    }
    preload() {
      this.load.image("treaty_table_bg", "assets/backgrounds/treaty_table_bg.png");
      this.load.image("wax_seal_stamp", "assets/sprites/wax_seal_stamp.png");
      this.load.image("quill_inkwell", "assets/sprites/quill_inkwell.png");
      this.load.image("brass_compass", "assets/sprites/brass_compass.png");
      this.load.image("crisis_marker", "assets/sprites/crisis_marker.png");
    }
    create() {
      this.elapsedSec = 0;
      this.pins.clear();
      this.embers = [];
      this.bgImage = this.add.image(0, 0, "treaty_table_bg").setOrigin(0.5, 0.5).setDepth(0);
      this.scorchGraphics = this.add.graphics().setDepth(5);
      this.pulseGraphics = this.add.graphics().setDepth(6);
      this.emberGraphics = this.add.graphics().setDepth(18);
      this.quillProp = this.add.image(0, 0, "quill_inkwell").setOrigin(0.5, 0.5).setDepth(8).setAlpha(0.96);
      this.compassProp = this.add.image(0, 0, "brass_compass").setOrigin(0.5, 0.5).setDepth(8).setAlpha(0.96);
      for (const clause of CLAUSES) {
        const container = this.add.container(0, 0).setDepth(10);
        const ring = this.add.circle(0, 0, 18, 13148746, 0.22);
        ring.setStrokeStyle(2, 12094254, 0.92);
        const dot = this.add.circle(0, 0, 7, 1914199, 1);
        dot.setStrokeStyle(2, 16050382, 1);
        const sealSprite = this.add.image(0, 0, "wax_seal_stamp").setOrigin(0.5, 0.5).setScale(0.16).setVisible(false);
        const label = this.add.text(0, 22, clause.regionName, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: "12px",
          fontStyle: "bold",
          color: "#f7edd8",
          backgroundColor: "rgba(24, 34, 52, 0.82)",
          padding: { x: 6, y: 2 }
        }).setOrigin(0.5, 0);
        container.add([ring, dot, sealSprite, label]);
        container.setInteractive(
          new import_phaser.default.Geom.Circle(0, 0, 26),
          import_phaser.default.Geom.Circle.Contains
        );
        if (container.input) {
          container.input.cursor = "pointer";
        }
        container.on("pointerdown", () => {
          this.callbacks?.onSelectClause(clause.id);
        });
        this.pins.set(clause.id, {
          clauseId: clause.id,
          mapX: clause.mapX,
          mapY: clause.mapY,
          container,
          ring,
          dot,
          sealSprite,
          label
        });
      }
      this.crisisContainer = this.add.container(0, 0).setDepth(15).setVisible(false);
      this.crisisRing = this.add.circle(0, 0, 28, 11871278, 0.24);
      this.crisisRing.setStrokeStyle(3, 15087942, 0.95);
      this.crisisSprite = this.add.image(0, 0, "crisis_marker").setOrigin(0.5, 0.5).setScale(0.22);
      this.crisisLabel = this.add.text(0, 28, "UPRISING!", {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: "12px",
        fontStyle: "bold",
        color: "#fff6e6",
        backgroundColor: "rgba(139, 24, 34, 0.94)",
        padding: { x: 7, y: 2 }
      }).setOrigin(0.5, 0);
      this.crisisContainer.add([this.crisisRing, this.crisisSprite, this.crisisLabel]);
      this.crisisContainer.setInteractive(
        new import_phaser.default.Geom.Circle(0, 0, 32),
        import_phaser.default.Geom.Circle.Contains
      );
      if (this.crisisContainer.input) {
        this.crisisContainer.input.cursor = "pointer";
      }
      this.crisisContainer.on("pointerdown", () => {
        const activeId = this.sim?.getState().activeCrisisId;
        if (activeId) {
          this.callbacks?.onClickCrisis(activeId);
        }
      });
      this.centerpieceSeal = this.add.image(0, 0, "wax_seal_stamp").setOrigin(0.5, 0.5).setDepth(20).setVisible(false);
      this.layout(this.scale.width, this.scale.height);
      this.resizeHandler = (gameSize) => {
        this.layout(gameSize.width, gameSize.height);
      };
      this.scale.on("resize", this.resizeHandler);
      if (this.sim) {
        this.unsubSim = this.sim.subscribe((state) => this.syncFromState(state));
        this.syncFromState(this.sim.getState());
      }
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
          this.resizeHandler = null;
        }
        if (this.unsubSim) {
          this.unsubSim();
          this.unsubSim = null;
        }
      });
      this.callbacks?.onReady();
    }
    layout(width, height) {
      const cx = width * 0.5;
      const cy = height * 0.5;
      const imgW = 2048;
      const imgH = 1024;
      const yOffset = width < 920 ? -height * 0.04 : -height * 0.03;
      const scaleCover = Math.max(width / imgW, (height + Math.abs(yOffset) * 2) / imgH);
      const displayW = imgW * scaleCover;
      const displayH = imgH * scaleCover;
      this.bgImage.setPosition(cx, cy + yOffset).setDisplaySize(displayW, displayH);
      this.mapRect = {
        x: cx - displayW * 0.5,
        y: cy + yOffset - displayH * 0.5,
        w: displayW,
        h: displayH
      };
      const propScale = import_phaser.default.Math.Clamp(scaleCover * 0.54, 0.24, 0.44);
      this.quillProp.setPosition(this.mapRect.x + this.mapRect.w * 0.22, this.mapRect.y + this.mapRect.h * 0.66).setScale(propScale).setRotation(-0.18);
      this.compassProp.setPosition(this.mapRect.x + this.mapRect.w * 0.78, this.mapRect.y + this.mapRect.h * 0.34).setScale(propScale * 0.92).setRotation(0.14);
      this.centerpieceSeal.setPosition(cx, cy + yOffset);
      for (const pin of this.pins.values()) {
        const px = this.mapRect.x + this.mapRect.w * pin.mapX;
        const py = this.mapRect.y + this.mapRect.h * pin.mapY;
        pin.container.setPosition(px, py);
      }
      const activeCrisis = this.sim?.getActiveCrisis();
      if (activeCrisis && this.crisisContainer) {
        this.crisisContainer.setPosition(
          this.mapRect.x + this.mapRect.w * activeCrisis.mapX,
          this.mapRect.y + this.mapRect.h * activeCrisis.mapY
        );
      }
      this.redrawScorchOverlay();
    }
    syncFromState(state) {
      this.currentResentment = state.revisionistResentment;
      const showPins = state.screen !== "title";
      for (const [clauseId, pin] of this.pins.entries()) {
        pin.container.setVisible(showPins);
        const isSealed = Boolean(state.sealedClauses[clauseId]);
        const isSelected = state.selectedClauseId === clauseId && state.screen === "playing";
        pin.sealSprite.setVisible(isSealed);
        pin.dot.setVisible(!isSealed);
        if (isSelected) {
          pin.ring.setFillStyle(14264385, 0.36);
          pin.ring.setStrokeStyle(3, 15911244, 1);
          pin.label.setStyle({
            backgroundColor: "rgba(139, 38, 53, 0.95)",
            color: "#fff9eb"
          });
        } else if (isSealed) {
          pin.ring.setFillStyle(9119285, 0.14);
          pin.ring.setStrokeStyle(2, 13146940, 0.7);
          pin.label.setStyle({
            backgroundColor: "rgba(28, 39, 58, 0.78)",
            color: "#e8dcc4"
          });
        } else {
          pin.ring.setFillStyle(13148746, 0.18);
          pin.ring.setStrokeStyle(2, 12094254, 0.85);
          pin.label.setStyle({
            backgroundColor: "rgba(24, 34, 52, 0.84)",
            color: "#f7edd8"
          });
        }
      }
      const activeCrisis = this.sim.getActiveCrisis();
      if (activeCrisis && this.crisisContainer && this.crisisLabel && state.screen === "playing") {
        this.crisisContainer.setVisible(true);
        this.crisisContainer.setPosition(
          this.mapRect.x + this.mapRect.w * activeCrisis.mapX,
          this.mapRect.y + this.mapRect.h * activeCrisis.mapY
        );
        this.crisisLabel.setText(`! ${activeCrisis.regionName}`);
      } else if (this.crisisContainer) {
        this.crisisContainer.setVisible(false);
      }
      if (state.screen === "playing") {
        this.centerpieceSeal.setVisible(false);
      }
      this.redrawScorchOverlay();
    }
    /**
     * Tactile wax seal plunge animation right on the map table at the clause's coordinates.
     */
    animateWaxSealStamp(clauseId) {
      const pin = this.pins.get(clauseId);
      if (!pin) return;
      pin.sealSprite.setVisible(true);
      pin.sealSprite.setScale(0.46);
      pin.sealSprite.setAlpha(0.2);
      this.tweens.killTweensOf(pin.sealSprite);
      this.tweens.add({
        targets: pin.sealSprite,
        scale: 0.175,
        alpha: 1,
        duration: 210,
        ease: "Back.easeOut",
        onComplete: () => {
          this.cameras.main.shake(120, 28e-4);
          this.spawnSealBurst(pin.container.x, pin.container.y);
        }
      });
    }
    animateGrandRatification() {
      const cx = this.scale.width * 0.5;
      const cy = this.scale.height * 0.46;
      this.centerpieceSeal.setPosition(cx, cy).setVisible(true).setScale(0.95).setAlpha(0.2);
      this.tweens.killTweensOf(this.centerpieceSeal);
      this.tweens.add({
        targets: this.centerpieceSeal,
        scale: 0.42,
        alpha: 0.96,
        duration: 320,
        ease: "Back.easeOut",
        onComplete: () => {
          this.cameras.main.shake(180, 45e-4);
          this.spawnSealBurst(cx, cy, 1.8);
        }
      });
    }
    spawnSealBurst(x, y, mult = 1) {
      const ring = this.add.circle(x, y, 12 * mult, 9119285, 0.35).setDepth(19);
      ring.setStrokeStyle(3, 14198856, 0.95);
      this.tweens.add({
        targets: ring,
        scale: 2.8,
        alpha: 0,
        duration: 420,
        ease: "Cubic.easeOut",
        onComplete: () => ring.destroy()
      });
    }
    redrawScorchOverlay() {
      if (!this.scorchGraphics) return;
      this.scorchGraphics.clear();
      const w = this.scale.width;
      const h = this.scale.height;
      const intensity = import_phaser.default.Math.Clamp((this.currentResentment - 42) / 52, 0, 1);
      if (intensity <= 0.01) return;
      const bands = 6;
      for (let i = 0; i < bands; i++) {
        const frac = 1 - i / bands;
        const pad = i * 18;
        const alpha = intensity * 0.085 * frac;
        this.scorchGraphics.lineStyle(22, i < 2 ? 2822922 : 8138002, alpha);
        this.scorchGraphics.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
      }
      if (intensity > 0.42) {
        this.scorchGraphics.fillStyle(7216913, (intensity - 0.42) * 0.18);
        this.scorchGraphics.fillRect(0, 0, w, h);
      }
    }
    stepSimulation(dtSeconds) {
      this.elapsedSec += dtSeconds;
      this.pulseGraphics.clear();
      const state = this.sim?.getState();
      if (state && state.screen === "playing") {
        const selectedPin = this.pins.get(state.selectedClauseId);
        if (selectedPin && selectedPin.container.visible) {
          const p = (Math.sin(this.elapsedSec * 4.2) + 1) * 0.5;
          this.pulseGraphics.lineStyle(2.5, 15911244, 0.25 + p * 0.55);
          this.pulseGraphics.strokeCircle(
            selectedPin.container.x,
            selectedPin.container.y,
            20 + p * 9
          );
        }
        if (this.crisisContainer && this.crisisContainer.visible) {
          const p = (Math.sin(this.elapsedSec * 6.5) + 1) * 0.5;
          this.crisisRing?.setScale(1 + p * 0.28);
          this.crisisSprite?.setScale(0.21 + p * 0.03);
        }
      }
      const scorchLevel = import_phaser.default.Math.Clamp((this.currentResentment - 48) / 48, 0, 1);
      if (scorchLevel > 0.05 && this.embers.length < Math.floor(scorchLevel * 28)) {
        if (Math.random() < scorchLevel * 0.45) {
          this.embers.push({
            x: Math.random() * this.scale.width,
            y: this.scale.height * (0.65 + Math.random() * 0.35),
            vx: (Math.random() - 0.5) * 26,
            vy: -(18 + Math.random() * 34),
            life: 0,
            maxLife: 1.8 + Math.random() * 2.2,
            size: 1.8 + Math.random() * 2.4
          });
        }
      }
      this.emberGraphics.clear();
      for (let i = this.embers.length - 1; i >= 0; i--) {
        const e = this.embers[i];
        e.life += dtSeconds;
        if (e.life >= e.maxLife) {
          this.embers.splice(i, 1);
          continue;
        }
        e.x += e.vx * dtSeconds + Math.sin(this.elapsedSec * 3 + i) * 8 * dtSeconds;
        e.y += e.vy * dtSeconds;
        const alpha = Math.sin(e.life / e.maxLife * Math.PI) * 0.72 * scorchLevel;
        this.emberGraphics.fillStyle(i % 2 === 0 ? 15228194 : 16032353, alpha);
        this.emberGraphics.fillCircle(e.x, e.y, e.size);
      }
    }
    update(_time, delta) {
      const dt = Math.min(delta / 1e3, 0.1);
      this.stepSimulation(dt);
    }
  };

  // src/ui/hudController.ts
  var HudController = class {
    root;
    sim;
    sound;
    callbacks;
    sceneReady = false;
    crisisModalOpen = false;
    lastOpenedCrisisId = null;
    keydownHandler;
    constructor(root, sim, sound, callbacks) {
      this.root = root;
      this.sim = sim;
      this.sound = sound;
      this.callbacks = callbacks;
      this.keydownHandler = (e) => this.handleKeydown(e);
      window.addEventListener("keydown", this.keydownHandler);
      this.sim.subscribe((state) => {
        if (state.activeCrisisId && state.activeCrisisId !== this.lastOpenedCrisisId) {
          this.lastOpenedCrisisId = state.activeCrisisId;
          this.crisisModalOpen = true;
        }
        if (!state.activeCrisisId) {
          this.crisisModalOpen = false;
        }
        this.render(state);
      });
      this.render(this.sim.getState());
    }
    setSceneReady(ready) {
      this.sceneReady = ready;
      this.render(this.sim.getState());
    }
    openCrisisModal() {
      if (this.sim.getState().activeCrisisId) {
        this.crisisModalOpen = true;
        this.sound.playSfx("parchment", 0.6);
        this.render(this.sim.getState());
      }
    }
    dispose() {
      window.removeEventListener("keydown", this.keydownHandler);
    }
    handleKeydown(e) {
      const state = this.sim.getState();
      if (e.key === "m" || e.key === "M") {
        this.sound.toggleMute();
        this.render(state);
        return;
      }
      if (state.screen === "title" && (e.key === "Enter" || e.key === " ")) {
        if (this.sceneReady) {
          e.preventDefault();
          this.callbacks.onStartGame();
        }
        return;
      }
      if (state.screen === "playing" && !this.crisisModalOpen) {
        if (e.key >= "1" && e.key <= "4") {
          const idx = Number(e.key) - 1;
          this.sound.playSfx("parchment", 0.5);
          this.sim.setCategory(CATEGORY_ORDER[idx]);
        }
      }
    }
    formatDeltaChip(label, val, invertGood = false) {
      if (!val) return "";
      const isGood = invertGood ? val < 0 : val > 0;
      const sign = val > 0 ? "+" : "";
      const cls = isGood ? "chip-pos" : "chip-neg";
      return `<span class="impact-chip ${cls}">${label} ${sign}${val}</span>`;
    }
    renderProjectionSvg(series) {
      const W = 216;
      const H = 68;
      const padX = 10;
      const padY = 8;
      const plotW = W - padX * 2;
      const plotH = H - padY * 2;
      const toPath = (key) => series.map((pt, i) => {
        const x = padX + i / (series.length - 1) * plotW;
        const y = padY + (1 - pt[key] / 100) * plotH;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      }).join(" ");
      return `
      <svg class="proj-svg" viewBox="0 0 ${W} ${H}" aria-label="1919 to 1939 projection chart">
        <line x1="${padX}" y1="${padY + plotH * 0.5}" x2="${W - padX}" y2="${padY + plotH * 0.5}" stroke="rgba(90,72,46,0.28)" stroke-dasharray="3,3" stroke-width="1"/>
        <path d="${toPath("economic")}" fill="none" stroke="#2d7a53" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${toPath("democratic")}" fill="none" stroke="#254a7c" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${toPath("resentment")}" fill="none" stroke="#a62639" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div class="proj-years">
        <span>1919</span><span>1924</span><span>1929</span><span>1934</span><span>1939</span>
      </div>
    `;
    }
    render(state) {
      if (state.screen === "title") {
        this.renderTitleScreen();
        return;
      }
      if (state.screen === "gameover" && state.verdict) {
        this.renderVerdictScreen(state);
        return;
      }
      this.renderPlayingHud(state);
    }
    renderTitleScreen() {
      const disabledAttr = this.sceneReady ? "" : "disabled";
      const btnLabel = this.sceneReady ? "OPEN CONFERENCE" : "PREPARING TABLE...";
      this.root.innerHTML = `
      <div class="title-backdrop">
        <div class="title-dossier">
          <div class="title-seal-badge">
            <img src="assets/sprites/wax_seal_stamp.png" alt="Versailles Wax Seal" />
          </div>
          <div class="title-kicker">PARIS PEACE CONFERENCE \xB7 1919</div>
          <h1 class="title-heading">Versailles Treaty Table 1919</h1>
          <p class="title-subtitle">
            Draft territorial borders, reparations, collective security, and colonial mandates while keeping competing delegations at the table\u2014and project Europe's fate from 1919 to 1939.
          </p>
          <div class="title-pillars">
            <div class="pillar-pill"><strong>4 Delegations</strong><span>Prevent walkouts via diplomacy &amp; backroom deals</span></div>
            <div class="pillar-pill"><strong>8 Treaty Clauses</strong><span>Stamp wax seals on binding historical trade-offs</span></div>
            <div class="pillar-pill"><strong>1919\u20131939 Engine</strong><span>Simulate stability, democracy &amp; resentment</span></div>
          </div>
          <div class="title-actions">
            <button id="btn-start-game" class="btn-wax-primary" ${disabledAttr}>${btnLabel}</button>
          </div>
        </div>
      </div>
    `;
      const startBtn = this.root.querySelector("#btn-start-game");
      startBtn?.addEventListener("click", () => {
        if (!this.sceneReady) return;
        this.callbacks.onStartGame();
      });
    }
    renderPlayingHud(state) {
      const selectedClause = this.sim.getClause(state.selectedClauseId) ?? CLAUSES[0];
      const sealedCount = this.sim.getSealedCount();
      const canRatify = this.sim.canRatify();
      const activeCrisis = this.sim.getActiveCrisis();
      let previewDelta = null;
      if (state.hoveredChoiceId) {
        const hoveredChoice = selectedClause.choices.find((c) => c.id === state.hoveredChoiceId);
        if (hoveredChoice && state.sealedClauses[selectedClause.id] !== hoveredChoice.id) {
          previewDelta = hoveredChoice.effects;
        }
      }
      const preview = this.sim.previewEffects(previewDelta);
      const projSeries = this.sim.computeProjectionSeries({
        economicStability: preview.economicStability,
        democraticResilience: preview.democraticResilience,
        revisionistResentment: preview.revisionistResentment
      });
      const isMuted = this.sound.isMuted();
      const highTension = state.revisionistResentment >= 56;
      const delegationsHtml = DELEGATIONS.map((d) => {
        const val = state.delegations[d.id];
        const nextVal = preview.delegations[d.id];
        const diff = nextVal - val;
        const warn = val < 28;
        const canDeal = state.politicalCapital >= d.backroomDeal.capitalCost && !activeCrisis;
        const diffBadge = diff !== 0 ? `<span class="meter-delta ${diff > 0 ? "pos" : "neg"}">${diff > 0 ? "+" : ""}${diff}</span>` : "";
        return `
        <div class="delegation-row ${warn ? "walkout-warn" : ""}">
          <div class="del-head">
            <span class="del-name"><span class="del-dot" style="background:${d.colorHex}"></span>${d.name}</span>
            <span class="del-val">${val}% ${diffBadge}</span>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width:${val}%; background:${warn ? "#c1292e" : d.colorHex}"></div>
          </div>
          <div class="del-foot">
            <span class="del-priority">${warn ? "Walkout risk!" : d.priority}</span>
            <button
              class="btn-deal"
              data-deal="${d.id}"
              title="${d.backroomDeal.title}: ${d.backroomDeal.description} (Cost: ${d.backroomDeal.capitalCost} Cap)"
              ${canDeal ? "" : "disabled"}
            >Deal (-${d.backroomDeal.capitalCost})</button>
          </div>
        </div>
      `;
      }).join("");
      const renderProjMeter = (label, cur, nxt, color, invertGood = false) => {
        const diff = nxt - cur;
        const isGood = invertGood ? diff < 0 : diff > 0;
        const diffSpan = diff !== 0 ? `<span class="meter-delta ${isGood ? "pos" : "neg"}">${diff > 0 ? "+" : ""}${diff}</span>` : "";
        return `
        <div class="proj-meter">
          <div class="proj-meter-head">
            <span>${label}</span>
            <strong>${cur}% ${diffSpan}</strong>
          </div>
          <div class="meter-track">
            <div class="meter-fill" style="width:${cur}%; background:${color}"></div>
          </div>
        </div>
      `;
      };
      const tabsHtml = CATEGORY_ORDER.map((catId, idx) => {
        const meta = CATEGORY_META[catId];
        const catClauses = CLAUSES.filter((c) => c.category === catId);
        const catSealed = catClauses.filter((c) => Boolean(state.sealedClauses[c.id])).length;
        const isActive = state.activeCategory === catId;
        return `
        <button class="cat-tab ${isActive ? "active" : ""}" data-cat="${catId}">
          <span class="cat-roman">${meta.roman}.</span> ${meta.shortLabel}
          <span class="cat-count ${catSealed === catClauses.length ? "done" : ""}">${catSealed}/${catClauses.length}</span>
          <span class="sr-only">Key ${idx + 1}</span>
        </button>
      `;
      }).join("");
      const activeCatClauses = CLAUSES.filter((c) => c.category === state.activeCategory);
      const clausePillsHtml = activeCatClauses.map((c) => {
        const isSelected = c.id === selectedClause.id;
        const isSealed = Boolean(state.sealedClauses[c.id]);
        return `
          <button class="clause-pill ${isSelected ? "active" : ""} ${isSealed ? "sealed" : ""}" data-clause="${c.id}">
            ${isSealed ? '<span class="wax-mini">\u25CF</span> ' : ""}${c.title}
          </button>
        `;
      }).join("");
      const currentSealedChoiceId = state.sealedClauses[selectedClause.id];
      const choicesHtml = selectedClause.choices.map((ch) => {
        const isSealedChoice = currentSealedChoiceId === ch.id;
        const isAmending = Boolean(currentSealedChoiceId) && !isSealedChoice;
        const stanceLabel = ch.stance === "harsh" ? "Hardline" : ch.stance === "moderate" ? "Compromise" : "Fourteen Points";
        const chips = [
          this.formatDeltaChip("Econ", ch.effects.economic),
          this.formatDeltaChip("Dem", ch.effects.democratic),
          this.formatDeltaChip("Resent", ch.effects.resentment, true),
          ch.effects.delegations?.us ? this.formatDeltaChip("US", ch.effects.delegations.us) : "",
          ch.effects.delegations?.france ? this.formatDeltaChip("FR", ch.effects.delegations.france) : "",
          ch.effects.delegations?.britain ? this.formatDeltaChip("UK", ch.effects.delegations.britain) : "",
          ch.effects.delegations?.colonial ? this.formatDeltaChip("COL", ch.effects.delegations.colonial) : ""
        ].filter(Boolean).join("");
        const btnText = isSealedChoice ? "Sealed \u2713" : isAmending ? "Amend (-15 Cap)" : "Stamp & Seal";
        const disabled = isSealedChoice || Boolean(activeCrisis) || isAmending && state.politicalCapital < 15;
        return `
          <div class="policy-card stance-${ch.stance} ${isSealedChoice ? "is-sealed" : ""}" data-hover-choice="${ch.id}">
            <div class="policy-head">
              <span class="stance-tag stance-${ch.stance}">${stanceLabel}</span>
              <strong class="policy-title">${ch.label}</strong>
            </div>
            <p class="policy-summary">${ch.summary}</p>
            <div class="policy-chips">${chips}</div>
            <button
              class="btn-seal ${isSealedChoice ? "sealed-btn" : ""}"
              data-seal-clause="${selectedClause.id}"
              data-seal-choice="${ch.id}"
              ${disabled ? "disabled" : ""}
            >${btnText}</button>
          </div>
        `;
      }).join("");
      const crisisModalHtml = activeCrisis && this.crisisModalOpen ? `
      <div class="modal-backdrop">
        <div class="crisis-modal">
          <div class="crisis-header">
            <img src="assets/sprites/crisis_marker.png" alt="Crisis" class="crisis-icon" />
            <div>
              <div class="crisis-kicker">REGIONAL BORDER FLASHPOINT \xB7 ${activeCrisis.regionName.toUpperCase()}</div>
              <h2 class="crisis-title">${activeCrisis.title}</h2>
            </div>
          </div>
          <p class="crisis-desc">${activeCrisis.description}</p>
          <div class="crisis-options">
            ${activeCrisis.options.map((opt) => {
        const canAfford = state.politicalCapital >= opt.capitalCost;
        const chips = [
          this.formatDeltaChip("Econ", opt.effects.economic),
          this.formatDeltaChip("Dem", opt.effects.democratic),
          this.formatDeltaChip("Resent", opt.effects.resentment, true),
          opt.effects.delegations?.us ? this.formatDeltaChip("US", opt.effects.delegations.us) : "",
          opt.effects.delegations?.france ? this.formatDeltaChip("FR", opt.effects.delegations.france) : "",
          opt.effects.delegations?.britain ? this.formatDeltaChip("UK", opt.effects.delegations.britain) : "",
          opt.effects.delegations?.colonial ? this.formatDeltaChip("COL", opt.effects.delegations.colonial) : ""
        ].filter(Boolean).join("");
        return `
                  <button class="crisis-opt-btn" data-crisis-opt="${opt.id}" ${canAfford ? "" : "disabled"}>
                    <div class="crisis-opt-top">
                      <strong>${opt.label}</strong>
                      <span class="cap-cost">${opt.capitalCost > 0 ? `-${opt.capitalCost} Cap` : "No Cap Cost"}</span>
                    </div>
                    <div class="crisis-opt-desc">${opt.description}</div>
                    <div class="policy-chips">${chips}</div>
                  </button>
                `;
      }).join("")}
          </div>
        </div>
      </div>
    ` : "";
      this.root.innerHTML = `
      <div class="hud-shell ${highTension ? "tension-high" : ""}">
        <!-- TOP DIPLOMATIC BAR -->
        <header class="hud-topbar">
          <div class="top-left">
            <span class="top-crest">VERSAILLES 1919</span>
            <span class="top-progress">Clauses Sealed: <strong>${sealedCount} / ${CLAUSES.length}</strong></span>
          </div>
          <div class="top-center">
            ${activeCrisis ? `<button id="btn-open-crisis" class="btn-crisis-alert">! FLASHPOINT: ${activeCrisis.title} \u2014 Respond</button>` : `<span class="dispatch-ticker">${state.lastEventMessage}</span>`}
          </div>
          <div class="top-right">
            <span class="capital-pill" title="Political Capital used for Backroom Deals, Crisis Responses & Amendments">
              Capital: <strong>${state.politicalCapital}</strong>
            </span>
            <button id="btn-mute" class="btn-icon" title="Toggle Audio (M)">${isMuted ? "Audio: Off" : "Audio: On"}</button>
            <button id="btn-restart" class="btn-icon" title="Restart Conference">Reset</button>
          </div>
        </header>

        <!-- MIDDLE WORKSPACE: LEFT DELEGATIONS + RIGHT PROJECTION -->
        <div class="hud-middle">
          <aside class="panel panel-left">
            <div class="panel-title">Delegations &amp; Deals</div>
            <div class="delegation-list">${delegationsHtml}</div>
          </aside>

          <aside class="panel panel-right ${highTension ? "panel-scorch" : ""}">
            <div class="panel-title">1919\u20131939 Projection</div>
            <div class="proj-meters">
              ${renderProjMeter("Economic Stability", state.economicStability, preview.economicStability, "#2d7a53")}
              ${renderProjMeter("Democratic Resilience", state.democraticResilience, preview.democraticResilience, "#254a7c")}
              ${renderProjMeter("Revisionist Resentment", state.revisionistResentment, preview.revisionistResentment, "#a62639", true)}
            </div>
            <div class="proj-chart-wrap">
              ${this.renderProjectionSvg(projSeries)}
            </div>
            <div class="outlook-banner ${highTension ? "danger" : ""}">${this.sim.getOutlookHeadline()}</div>
            <button id="btn-ratify" class="btn-ratify ${canRatify ? "ready" : ""}" ${canRatify ? "" : "disabled"}>
              ${canRatify ? "RATIFY TREATY (1919\u20131939)" : `Seal ${CLAUSES.length - sealedCount} More Clause${CLAUSES.length - sealedCount === 1 ? "" : "s"}`}
            </button>
          </aside>
        </div>

        <!-- BOTTOM DRAFTING DESK -->
        <section class="panel panel-bottom">
          <div class="desk-nav">
            <div class="cat-tabs">${tabsHtml}</div>
            <div class="clause-pills">${clausePillsHtml}</div>
          </div>
          <div class="clause-header">
            <div class="clause-title-group">
              <span class="clause-region">${selectedClause.regionName}</span>
              <h2 class="clause-title">${selectedClause.title}</h2>
            </div>
            <p class="clause-context">${selectedClause.context}</p>
          </div>
          <div class="policy-grid">${choicesHtml}</div>
        </section>
      </div>
      ${crisisModalHtml}
    `;
      this.bindPlayingEvents();
    }
    bindPlayingEvents() {
      this.root.querySelector("#btn-mute")?.addEventListener("click", () => {
        this.sound.toggleMute();
        this.render(this.sim.getState());
      });
      this.root.querySelector("#btn-restart")?.addEventListener("click", () => {
        this.sound.playSfx("click", 0.6);
        this.callbacks.onRestart();
      });
      this.root.querySelector("#btn-open-crisis")?.addEventListener("click", () => {
        this.openCrisisModal();
      });
      this.root.querySelector("#btn-ratify")?.addEventListener("click", () => {
        this.callbacks.onRatifyTreaty();
      });
      this.root.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cat = btn.dataset.cat;
          this.sound.playSfx("parchment", 0.55);
          this.sim.setCategory(cat);
        });
      });
      this.root.querySelectorAll("[data-clause]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cid = btn.dataset.clause;
          this.sound.playSfx("quill", 0.5);
          this.sim.selectClause(cid);
        });
      });
      this.root.querySelectorAll("[data-deal]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const delId = btn.dataset.deal;
          this.callbacks.onBackroomDeal(delId);
        });
      });
      this.root.querySelectorAll("[data-seal-clause]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const clauseId = btn.dataset.sealClause;
          const choiceId = btn.dataset.sealChoice;
          this.callbacks.onSealClause(clauseId, choiceId);
        });
      });
      this.root.querySelectorAll("[data-hover-choice]").forEach((card) => {
        const choiceId = card.dataset.hoverChoice;
        card.addEventListener("mouseenter", () => this.sim.setHoveredChoice(choiceId));
        card.addEventListener("mouseleave", () => this.sim.setHoveredChoice(null));
      });
      this.root.querySelectorAll("[data-crisis-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const optId = btn.dataset.crisisOpt;
          this.callbacks.onResolveCrisis(optId);
        });
      });
    }
    renderVerdictScreen(state) {
      const v = state.verdict;
      const series = this.sim.computeProjectionSeries();
      const end = series[series.length - 1];
      const milestonesHtml = v.milestones.map(
        (m) => `
      <div class="milestone-card tone-${m.tone}">
        <div class="milestone-year">${m.year}</div>
        <div class="milestone-body">
          <strong>${m.headline}</strong>
          <p>${m.detail}</p>
        </div>
      </div>
    `
      ).join("");
      this.root.innerHTML = `
      <div class="modal-backdrop verdict-backdrop">
        <div class="verdict-ledger">
          <div class="verdict-top">
            <div class="grade-seal grade-${v.grade}">
              <span class="grade-letter">${v.grade}</span>
              <span class="grade-sub">VERDICT</span>
            </div>
            <div class="verdict-head-text">
              <div class="crisis-kicker">1919\u20131939 HISTORICAL PROJECTION LEDGER</div>
              <h1 class="verdict-title">${v.title}</h1>
              <p class="verdict-summary">${v.summary}</p>
            </div>
            <div class="verdict-score-box">
              <span>Peace Index</span>
              <strong>${v.finalScore}</strong>
            </div>
          </div>

          <div class="verdict-stats-row">
            <div class="v-stat"><span>1939 Economic Stability</span><strong class="pos">${end.economic}%</strong></div>
            <div class="v-stat"><span>1939 Democratic Resilience</span><strong class="pos">${end.democratic}%</strong></div>
            <div class="v-stat"><span>1939 Revisionist Resentment</span><strong class="${end.resentment > 50 ? "neg" : "pos"}">${end.resentment}%</strong></div>
          </div>

          <div class="milestone-grid">${milestonesHtml}</div>

          <div class="historical-note-box">
            <strong>Historical Comparison (1919):</strong> ${v.historicalComparison}
          </div>

          <div class="verdict-actions">
            <button id="btn-replay" class="btn-wax-primary">DRAFT NEW TREATY</button>
          </div>
        </div>
      </div>
    `;
      this.root.querySelector("#btn-replay")?.addEventListener("click", () => {
        this.sound.playSfx("parchment", 0.65);
        this.callbacks.onRestart();
      });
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
    const sim = new TreatySimulation();
    const sound = new SoundManager();
    void sound.preload();
    const tableScene = new TableScene();
    const uiRoot = document.getElementById("ui-root");
    if (!uiRoot) {
      throw new Error("Missing #ui-root container");
    }
    let paused = false;
    const hud = new HudController(uiRoot, sim, sound, {
      onStartGame: () => {
        sound.unlockAndStartBgm();
        sound.playSfx("wax_stamp", 0.72);
        sim.startGame();
      },
      onSealClause: (clauseId, choiceId) => {
        sound.unlockAndStartBgm();
        const res = sim.sealClause(clauseId, choiceId);
        if (res.ok) {
          sound.playSfx("wax_stamp", 0.85);
          tableScene.animateWaxSealStamp(clauseId);
          if (res.crisisTriggered) {
            window.setTimeout(() => {
              sound.playSfx("crisis", 0.78);
            }, 260);
          }
        } else {
          sound.playSfx("click", 0.5);
        }
      },
      onBackroomDeal: (delegationId) => {
        sound.unlockAndStartBgm();
        const ok = sim.executeBackroomDeal(delegationId);
        sound.playSfx(ok ? "deal" : "click", ok ? 0.75 : 0.45);
      },
      onResolveCrisis: (optionId) => {
        sound.unlockAndStartBgm();
        const ok = sim.resolveCrisis(optionId);
        sound.playSfx(ok ? "deal" : "click", ok ? 0.8 : 0.45);
      },
      onRatifyTreaty: () => {
        sound.unlockAndStartBgm();
        if (sim.ratifyTreaty()) {
          sound.playSfx("ratify", 0.88);
          tableScene.animateGrandRatification();
        }
      },
      onRestart: () => {
        sound.unlockAndStartBgm();
        sim.restart();
      }
    });
    tableScene.bind(sim, {
      onSelectClause: (clauseId) => {
        sound.unlockAndStartBgm();
        sound.playSfx("quill", 0.55);
        sim.selectClause(clauseId);
      },
      onClickCrisis: () => {
        sound.unlockAndStartBgm();
        hud.openCrisisModal();
      },
      onReady: () => {
        hud.setSceneReady(true);
      }
    });
    const config = {
      type: import_phaser2.default.AUTO,
      parent: "game-container",
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: "#261a12",
      scale: {
        mode: import_phaser2.default.Scale.RESIZE,
        autoCenter: import_phaser2.default.Scale.NO_CENTER
      },
      render: {
        antialias: true,
        mipmapFilter: "LINEAR_MIPMAP_LINEAR",
        powerPreference: "high-performance"
      },
      scene: [tableScene]
    };
    const game = new import_phaser2.default.Game(config);
    game.canvas?.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
    });
    const handle = {
      get state() {
        const s = sim.getState();
        const activeClause = sim.getClause(s.selectedClauseId) ?? CLAUSES[0];
        return {
          screen: s.screen,
          score: sim.computeLiveScore(),
          lives: Math.min(...Object.values(s.delegations)),
          sealedCount: sim.getSealedCount(),
          totalClauses: CLAUSES.length,
          politicalCapital: s.politicalCapital,
          economicStability: s.economicStability,
          democraticResilience: s.democraticResilience,
          revisionistResentment: s.revisionistResentment,
          delegations: { ...s.delegations },
          activeCrisisId: s.activeCrisisId,
          player: {
            x: Math.round(activeClause.mapX * 1e3),
            y: Math.round(activeClause.mapY * 1e3)
          }
        };
      },
      sim(seconds) {
        if (paused) return;
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          tableScene.stepSimulation(dt);
        }
      },
      pause() {
        paused = true;
        game.scene.pause("TableScene");
      },
      resume() {
        paused = false;
        game.scene.resume("TableScene");
      },
      startGame() {
        sim.startGame();
      },
      selectClause(clauseId) {
        sim.selectClause(clauseId);
      },
      sealClause(clauseId, choiceId) {
        const res = sim.sealClause(clauseId, choiceId);
        if (res.ok) {
          tableScene.animateWaxSealStamp(clauseId);
        }
        return res.ok;
      },
      resolveCrisis(optionId) {
        return sim.resolveCrisis(optionId);
      },
      ratifyTreaty() {
        const ok = sim.ratifyTreaty();
        if (ok) {
          tableScene.animateGrandRatification();
        }
        return ok;
      },
      restart() {
        sim.restart();
      }
    };
    window.game = handle;
  }
  void bootstrap();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLTJJVDBEVC9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9kYXRhL3RyZWF0eURhdGEudHMiLCAiLi4vc3JjL3NpbXVsYXRpb24vZW5naW5lLnRzIiwgIi4uLy4uL29wdC9waWxsb3dmb3J0L3dlYi1raXQvcGxhdGZvcm0udHMiLCAiLi4vLi4vb3B0L3BpbGxvd2ZvcnQvd2ViLWtpdC9hdWRpby50cyIsICIuLi9zcmMvYXVkaW8vc291bmRNYW5hZ2VyLnRzIiwgIi4uL3NyYy9zY2VuZXMvVGFibGVTY2VuZS50cyIsICIuLi9zcmMvdWkvaHVkQ29udHJvbGxlci50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBDTEFVU0VTIH0gZnJvbSAnLi9kYXRhL3RyZWF0eURhdGEnO1xuaW1wb3J0IHsgVHJlYXR5U2ltdWxhdGlvbiB9IGZyb20gJy4vc2ltdWxhdGlvbi9lbmdpbmUnO1xuaW1wb3J0IHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi9hdWRpby9zb3VuZE1hbmFnZXInO1xuaW1wb3J0IHsgVGFibGVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1RhYmxlU2NlbmUnO1xuaW1wb3J0IHsgSHVkQ29udHJvbGxlciB9IGZyb20gJy4vdWkvaHVkQ29udHJvbGxlcic7XG5pbXBvcnQgeyBEZWxlZ2F0aW9uSWQsIEdhbWVIYW5kbGUgfSBmcm9tICcuL3R5cGVzJztcblxuYXN5bmMgZnVuY3Rpb24gYm9vdHN0cmFwKCk6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZG9jdW1lbnQuZm9udHMgJiYgZG9jdW1lbnQuZm9udHMucmVhZHkpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgZG9jdW1lbnQuZm9udHMucmVhZHk7XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBDb250aW51ZSB3aXRoIGZhbGxiYWNrIHNlcmlmIGlmIGZvbnQgbG9hZGluZyBmYWlsc1xuICAgIH1cbiAgfVxuXG4gIGNvbnN0IHNpbSA9IG5ldyBUcmVhdHlTaW11bGF0aW9uKCk7XG4gIGNvbnN0IHNvdW5kID0gbmV3IFNvdW5kTWFuYWdlcigpO1xuICB2b2lkIHNvdW5kLnByZWxvYWQoKTtcblxuICBjb25zdCB0YWJsZVNjZW5lID0gbmV3IFRhYmxlU2NlbmUoKTtcbiAgY29uc3QgdWlSb290ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoJ3VpLXJvb3QnKTtcbiAgaWYgKCF1aVJvb3QpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IoJ01pc3NpbmcgI3VpLXJvb3QgY29udGFpbmVyJyk7XG4gIH1cblxuICBsZXQgcGF1c2VkID0gZmFsc2U7XG5cbiAgY29uc3QgaHVkID0gbmV3IEh1ZENvbnRyb2xsZXIodWlSb290LCBzaW0sIHNvdW5kLCB7XG4gICAgb25TdGFydEdhbWU6ICgpID0+IHtcbiAgICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzb3VuZC5wbGF5U2Z4KCd3YXhfc3RhbXAnLCAwLjcyKTtcbiAgICAgIHNpbS5zdGFydEdhbWUoKTtcbiAgICB9LFxuICAgIG9uU2VhbENsYXVzZTogKGNsYXVzZUlkOiBzdHJpbmcsIGNob2ljZUlkOiBzdHJpbmcpID0+IHtcbiAgICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBjb25zdCByZXMgPSBzaW0uc2VhbENsYXVzZShjbGF1c2VJZCwgY2hvaWNlSWQpO1xuICAgICAgaWYgKHJlcy5vaykge1xuICAgICAgICBzb3VuZC5wbGF5U2Z4KCd3YXhfc3RhbXAnLCAwLjg1KTtcbiAgICAgICAgdGFibGVTY2VuZS5hbmltYXRlV2F4U2VhbFN0YW1wKGNsYXVzZUlkKTtcbiAgICAgICAgaWYgKHJlcy5jcmlzaXNUcmlnZ2VyZWQpIHtcbiAgICAgICAgICB3aW5kb3cuc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgICAgICBzb3VuZC5wbGF5U2Z4KCdjcmlzaXMnLCAwLjc4KTtcbiAgICAgICAgICB9LCAyNjApO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBzb3VuZC5wbGF5U2Z4KCdjbGljaycsIDAuNSk7XG4gICAgICB9XG4gICAgfSxcbiAgICBvbkJhY2tyb29tRGVhbDogKGRlbGVnYXRpb25JZDogRGVsZWdhdGlvbklkKSA9PiB7XG4gICAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgY29uc3Qgb2sgPSBzaW0uZXhlY3V0ZUJhY2tyb29tRGVhbChkZWxlZ2F0aW9uSWQpO1xuICAgICAgc291bmQucGxheVNmeChvayA/ICdkZWFsJyA6ICdjbGljaycsIG9rID8gMC43NSA6IDAuNDUpO1xuICAgIH0sXG4gICAgb25SZXNvbHZlQ3Jpc2lzOiAob3B0aW9uSWQ6IHN0cmluZykgPT4ge1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGNvbnN0IG9rID0gc2ltLnJlc29sdmVDcmlzaXMob3B0aW9uSWQpO1xuICAgICAgc291bmQucGxheVNmeChvayA/ICdkZWFsJyA6ICdjbGljaycsIG9rID8gMC44IDogMC40NSk7XG4gICAgfSxcbiAgICBvblJhdGlmeVRyZWF0eTogKCkgPT4ge1xuICAgICAgc291bmQudW5sb2NrQW5kU3RhcnRCZ20oKTtcbiAgICAgIGlmIChzaW0ucmF0aWZ5VHJlYXR5KCkpIHtcbiAgICAgICAgc291bmQucGxheVNmeCgncmF0aWZ5JywgMC44OCk7XG4gICAgICAgIHRhYmxlU2NlbmUuYW5pbWF0ZUdyYW5kUmF0aWZpY2F0aW9uKCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBvblJlc3RhcnQ6ICgpID0+IHtcbiAgICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzaW0ucmVzdGFydCgpO1xuICAgIH0sXG4gIH0pO1xuXG4gIHRhYmxlU2NlbmUuYmluZChzaW0sIHtcbiAgICBvblNlbGVjdENsYXVzZTogKGNsYXVzZUlkOiBzdHJpbmcpID0+IHtcbiAgICAgIHNvdW5kLnVubG9ja0FuZFN0YXJ0QmdtKCk7XG4gICAgICBzb3VuZC5wbGF5U2Z4KCdxdWlsbCcsIDAuNTUpO1xuICAgICAgc2ltLnNlbGVjdENsYXVzZShjbGF1c2VJZCk7XG4gICAgfSxcbiAgICBvbkNsaWNrQ3Jpc2lzOiAoKSA9PiB7XG4gICAgICBzb3VuZC51bmxvY2tBbmRTdGFydEJnbSgpO1xuICAgICAgaHVkLm9wZW5DcmlzaXNNb2RhbCgpO1xuICAgIH0sXG4gICAgb25SZWFkeTogKCkgPT4ge1xuICAgICAgaHVkLnNldFNjZW5lUmVhZHkodHJ1ZSk7XG4gICAgfSxcbiAgfSk7XG5cbiAgY29uc3QgY29uZmlnOiBQaGFzZXIuVHlwZXMuQ29yZS5HYW1lQ29uZmlnID0ge1xuICAgIHR5cGU6IFBoYXNlci5BVVRPLFxuICAgIHBhcmVudDogJ2dhbWUtY29udGFpbmVyJyxcbiAgICB3aWR0aDogd2luZG93LmlubmVyV2lkdGgsXG4gICAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gICAgYmFja2dyb3VuZENvbG9yOiAnIzI2MWExMicsXG4gICAgc2NhbGU6IHtcbiAgICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuTk9fQ0VOVEVSLFxuICAgIH0sXG4gICAgcmVuZGVyOiB7XG4gICAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gICAgICBwb3dlclByZWZlcmVuY2U6ICdoaWdoLXBlcmZvcm1hbmNlJyxcbiAgICB9LFxuICAgIHNjZW5lOiBbdGFibGVTY2VuZV0sXG4gIH07XG5cbiAgY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG4gIC8vIEhhbmRsZSBXZWJHTCBjb250ZXh0IGxvc3MgZ3JhY2VmdWxseVxuICBnYW1lLmNhbnZhcz8uYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChlKSA9PiB7XG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICB9KTtcblxuICAvLyBFeHBvc2UgZGV0ZXJtaW5pc3RpYyB3aW5kb3cuZ2FtZSBoYW5kbGUgZm9yIHBsYXl0ZXN0aW5nIGFuZCBpbnNwZWN0aW9uXG4gIGNvbnN0IGhhbmRsZTogR2FtZUhhbmRsZSA9IHtcbiAgICBnZXQgc3RhdGUoKSB7XG4gICAgICBjb25zdCBzID0gc2ltLmdldFN0YXRlKCk7XG4gICAgICBjb25zdCBhY3RpdmVDbGF1c2UgPSBzaW0uZ2V0Q2xhdXNlKHMuc2VsZWN0ZWRDbGF1c2VJZCkgPz8gQ0xBVVNFU1swXTtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHNjcmVlbjogcy5zY3JlZW4sXG4gICAgICAgIHNjb3JlOiBzaW0uY29tcHV0ZUxpdmVTY29yZSgpLFxuICAgICAgICBsaXZlczogTWF0aC5taW4oLi4uT2JqZWN0LnZhbHVlcyhzLmRlbGVnYXRpb25zKSksXG4gICAgICAgIHNlYWxlZENvdW50OiBzaW0uZ2V0U2VhbGVkQ291bnQoKSxcbiAgICAgICAgdG90YWxDbGF1c2VzOiBDTEFVU0VTLmxlbmd0aCxcbiAgICAgICAgcG9saXRpY2FsQ2FwaXRhbDogcy5wb2xpdGljYWxDYXBpdGFsLFxuICAgICAgICBlY29ub21pY1N0YWJpbGl0eTogcy5lY29ub21pY1N0YWJpbGl0eSxcbiAgICAgICAgZGVtb2NyYXRpY1Jlc2lsaWVuY2U6IHMuZGVtb2NyYXRpY1Jlc2lsaWVuY2UsXG4gICAgICAgIHJldmlzaW9uaXN0UmVzZW50bWVudDogcy5yZXZpc2lvbmlzdFJlc2VudG1lbnQsXG4gICAgICAgIGRlbGVnYXRpb25zOiB7IC4uLnMuZGVsZWdhdGlvbnMgfSxcbiAgICAgICAgYWN0aXZlQ3Jpc2lzSWQ6IHMuYWN0aXZlQ3Jpc2lzSWQsXG4gICAgICAgIHBsYXllcjoge1xuICAgICAgICAgIHg6IE1hdGgucm91bmQoYWN0aXZlQ2xhdXNlLm1hcFggKiAxMDAwKSxcbiAgICAgICAgICB5OiBNYXRoLnJvdW5kKGFjdGl2ZUNsYXVzZS5tYXBZICogMTAwMCksXG4gICAgICAgIH0sXG4gICAgICB9O1xuICAgIH0sXG4gICAgc2ltKHNlY29uZHM6IG51bWJlcikge1xuICAgICAgaWYgKHBhdXNlZCkgcmV0dXJuO1xuICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgKiA2MCkpO1xuICAgICAgY29uc3QgZHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgdGFibGVTY2VuZS5zdGVwU2ltdWxhdGlvbihkdCk7XG4gICAgICB9XG4gICAgfSxcbiAgICBwYXVzZSgpIHtcbiAgICAgIHBhdXNlZCA9IHRydWU7XG4gICAgICBnYW1lLnNjZW5lLnBhdXNlKCdUYWJsZVNjZW5lJyk7XG4gICAgfSxcbiAgICByZXN1bWUoKSB7XG4gICAgICBwYXVzZWQgPSBmYWxzZTtcbiAgICAgIGdhbWUuc2NlbmUucmVzdW1lKCdUYWJsZVNjZW5lJyk7XG4gICAgfSxcbiAgICBzdGFydEdhbWUoKSB7XG4gICAgICBzaW0uc3RhcnRHYW1lKCk7XG4gICAgfSxcbiAgICBzZWxlY3RDbGF1c2UoY2xhdXNlSWQ6IHN0cmluZykge1xuICAgICAgc2ltLnNlbGVjdENsYXVzZShjbGF1c2VJZCk7XG4gICAgfSxcbiAgICBzZWFsQ2xhdXNlKGNsYXVzZUlkOiBzdHJpbmcsIGNob2ljZUlkOiBzdHJpbmcpIHtcbiAgICAgIGNvbnN0IHJlcyA9IHNpbS5zZWFsQ2xhdXNlKGNsYXVzZUlkLCBjaG9pY2VJZCk7XG4gICAgICBpZiAocmVzLm9rKSB7XG4gICAgICAgIHRhYmxlU2NlbmUuYW5pbWF0ZVdheFNlYWxTdGFtcChjbGF1c2VJZCk7XG4gICAgICB9XG4gICAgICByZXR1cm4gcmVzLm9rO1xuICAgIH0sXG4gICAgcmVzb2x2ZUNyaXNpcyhvcHRpb25JZDogc3RyaW5nKSB7XG4gICAgICByZXR1cm4gc2ltLnJlc29sdmVDcmlzaXMob3B0aW9uSWQpO1xuICAgIH0sXG4gICAgcmF0aWZ5VHJlYXR5KCkge1xuICAgICAgY29uc3Qgb2sgPSBzaW0ucmF0aWZ5VHJlYXR5KCk7XG4gICAgICBpZiAob2spIHtcbiAgICAgICAgdGFibGVTY2VuZS5hbmltYXRlR3JhbmRSYXRpZmljYXRpb24oKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBvaztcbiAgICB9LFxuICAgIHJlc3RhcnQoKSB7XG4gICAgICBzaW0ucmVzdGFydCgpO1xuICAgIH0sXG4gIH07XG5cbiAgd2luZG93LmdhbWUgPSBoYW5kbGU7XG59XG5cbnZvaWQgYm9vdHN0cmFwKCk7XG4iLCAiaW1wb3J0IHsgQ2F0ZWdvcnlJZCwgQ2xhdXNlRGVmLCBDcmlzaXNEZWYsIERlbGVnYXRpb25EZWYgfSBmcm9tICcuLi90eXBlcyc7XG5cbmV4cG9ydCBjb25zdCBDQVRFR09SWV9NRVRBOiBSZWNvcmQ8Q2F0ZWdvcnlJZCwgeyBsYWJlbDogc3RyaW5nOyBzaG9ydExhYmVsOiBzdHJpbmc7IHJvbWFuOiBzdHJpbmcgfT4gPSB7XG4gIHRlcnJpdG9yaWFsOiB7IGxhYmVsOiAnVGVycml0b3JpYWwgQm9yZGVycycsIHNob3J0TGFiZWw6ICdCb3JkZXJzJywgcm9tYW46ICdJJyB9LFxuICByZXBhcmF0aW9uczogeyBsYWJlbDogJ0Vjb25vbWljIFJlcGFyYXRpb25zJywgc2hvcnRMYWJlbDogJ1JlcGFyYXRpb25zJywgcm9tYW46ICdJSScgfSxcbiAgc2VjdXJpdHk6IHsgbGFiZWw6ICdDb2xsZWN0aXZlIFNlY3VyaXR5Jywgc2hvcnRMYWJlbDogJ1NlY3VyaXR5Jywgcm9tYW46ICdJSUknIH0sXG4gIGNvbG9uaWFsOiB7IGxhYmVsOiAnQ29sb25pYWwgTWFuZGF0ZXMnLCBzaG9ydExhYmVsOiAnTWFuZGF0ZXMnLCByb21hbjogJ0lWJyB9LFxufTtcblxuZXhwb3J0IGNvbnN0IENBVEVHT1JZX09SREVSOiBDYXRlZ29yeUlkW10gPSBbJ3RlcnJpdG9yaWFsJywgJ3JlcGFyYXRpb25zJywgJ3NlY3VyaXR5JywgJ2NvbG9uaWFsJ107XG5cbmV4cG9ydCBjb25zdCBERUxFR0FUSU9OUzogRGVsZWdhdGlvbkRlZltdID0gW1xuICB7XG4gICAgaWQ6ICd1cycsXG4gICAgbmFtZTogJ1VuaXRlZCBTdGF0ZXMnLFxuICAgIHNob3J0TmFtZTogJ1UuUy4nLFxuICAgIHByaW9yaXR5OiAnRm91cnRlZW4gUG9pbnRzICYgTGVhZ3VlJyxcbiAgICBjb2xvckhleDogJyMyNTRhN2MnLFxuICAgIGluaXRpYWxBcHByb3ZhbDogNTgsXG4gICAgYmFja3Jvb21EZWFsOiB7XG4gICAgICBpZDogJ2RlYWxfdXMnLFxuICAgICAgdGl0bGU6ICdTZW5hdGUgQ292ZW5hbnQgUHJvdG9jb2wnLFxuICAgICAgZGVzY3JpcHRpb246ICdPZmZlciB0cmFucy1BdGxhbnRpYyBjcmVkaXQgZ3VhcmFudGVlcyB0byByZWFzc3VyZSBVLlMuIGRlbGVnYXRlcy4nLFxuICAgICAgY2FwaXRhbENvc3Q6IDIwLFxuICAgICAgZWZmZWN0czoge1xuICAgICAgICBkZWxlZ2F0aW9uczogeyB1czogMTYsIGZyYW5jZTogLTMgfSxcbiAgICAgICAgZGVtb2NyYXRpYzogNCxcbiAgICAgIH0sXG4gICAgfSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZnJhbmNlJyxcbiAgICBuYW1lOiAnRnJhbmNlJyxcbiAgICBzaG9ydE5hbWU6ICdGcmFuY2UnLFxuICAgIHByaW9yaXR5OiAnU2VjdXJpdHkgJiBSZXBhcmF0aW9ucycsXG4gICAgY29sb3JIZXg6ICcjOGIyNjM1JyxcbiAgICBpbml0aWFsQXBwcm92YWw6IDU2LFxuICAgIGJhY2tyb29tRGVhbDoge1xuICAgICAgaWQ6ICdkZWFsX2ZyYW5jZScsXG4gICAgICB0aXRsZTogJ0FuZ2xvLUFtZXJpY2FuIEd1YXJhbnRlZSBQYWN0JyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnUGxlZGdlIGRlZmVuc2l2ZSBzb2xpZGFyaXR5IGFsb25nIHRoZSBSaGluZSBpbiBleGNoYW5nZSBmb3IgcmVzdHJhaW50LicsXG4gICAgICBjYXBpdGFsQ29zdDogMjAsXG4gICAgICBlZmZlY3RzOiB7XG4gICAgICAgIGRlbGVnYXRpb25zOiB7IGZyYW5jZTogMTcsIGNvbG9uaWFsOiAtMyB9LFxuICAgICAgICByZXNlbnRtZW50OiAzLFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdicml0YWluJyxcbiAgICBuYW1lOiAnQnJpdGFpbicsXG4gICAgc2hvcnROYW1lOiAnQnJpdGFpbicsXG4gICAgcHJpb3JpdHk6ICdNYXJpdGltZSAmIFRyYWRlIEJhbGFuY2UnLFxuICAgIGNvbG9ySGV4OiAnI2EzN2IyYycsXG4gICAgaW5pdGlhbEFwcHJvdmFsOiA2MCxcbiAgICBiYWNrcm9vbURlYWw6IHtcbiAgICAgIGlkOiAnZGVhbF9icml0YWluJyxcbiAgICAgIHRpdGxlOiAnTWFyaXRpbWUgU2hpcHBpbmcgQWNjb3JkJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnQ29uZmlybSBDb21tb253ZWFsdGggdHJhZGUgcm91dGVzIGFuZCBOb3J0aCBTZWEgbmF2YWwgYmFsYW5jZS4nLFxuICAgICAgY2FwaXRhbENvc3Q6IDIwLFxuICAgICAgZWZmZWN0czoge1xuICAgICAgICBkZWxlZ2F0aW9uczogeyBicml0YWluOiAxNiwgdXM6IC0yIH0sXG4gICAgICAgIGVjb25vbWljOiA0LFxuICAgICAgfSxcbiAgICB9LFxuICB9LFxuICB7XG4gICAgaWQ6ICdjb2xvbmlhbCcsXG4gICAgbmFtZTogJ0NvbG9uaWFsIERlbGVnYXRlcycsXG4gICAgc2hvcnROYW1lOiAnQ29sb25pZXMnLFxuICAgIHByaW9yaXR5OiAnTWFuZGF0ZSAmIFJpZ2h0cyBSZWZvcm0nLFxuICAgIGNvbG9ySGV4OiAnIzJmNmI0ZicsXG4gICAgaW5pdGlhbEFwcHJvdmFsOiA1MixcbiAgICBiYWNrcm9vbURlYWw6IHtcbiAgICAgIGlkOiAnZGVhbF9jb2xvbmlhbCcsXG4gICAgICB0aXRsZTogJ0dlbmV2YSBQZXRpdGlvbiBDaGFydGVyJyxcbiAgICAgIGRlc2NyaXB0aW9uOiAnR3JhbnQgY29sb25pemVkIHBlb3BsZXMgZm9ybWFsIGhlYXJpbmcgcmlnaHRzIGJlZm9yZSB0aGUgTGVhZ3VlLicsXG4gICAgICBjYXBpdGFsQ29zdDogMjAsXG4gICAgICBlZmZlY3RzOiB7XG4gICAgICAgIGRlbGVnYXRpb25zOiB7IGNvbG9uaWFsOiAxOCwgYnJpdGFpbjogLTQsIGZyYW5jZTogLTMgfSxcbiAgICAgICAgZGVtb2NyYXRpYzogNSxcbiAgICAgIH0sXG4gICAgfSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDTEFVU0VTOiBDbGF1c2VEZWZbXSA9IFtcbiAgLy8gSS4gVEVSUklUT1JJQUwgQk9SREVSU1xuICB7XG4gICAgaWQ6ICdyaGluZWxhbmQnLFxuICAgIGNhdGVnb3J5OiAndGVycml0b3JpYWwnLFxuICAgIHRpdGxlOiAnUmhpbmVsYW5kICYgQWxzYWNlLUxvcnJhaW5lJyxcbiAgICByZWdpb25OYW1lOiAnUmhpbmVsYW5kJyxcbiAgICBtYXBYOiAwLjM3NSxcbiAgICBtYXBZOiAwLjQzLFxuICAgIGNvbnRleHQ6ICdGcmFuY2UgZGVtYW5kcyBhIHBlcm1hbmVudCBidWZmZXIgb24gdGhlIFJoaW5lIGFmdGVyIHR3byBkZXZhc3RhdGluZyBpbnZhc2lvbnMuJyxcbiAgICBjaG9pY2VzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncmhpbmVfYW5uZXgnLFxuICAgICAgICBsYWJlbDogJ1Blcm1hbmVudCBBbGxpZWQgQnVmZmVyIFN0YXRlJyxcbiAgICAgICAgc3RhbmNlOiAnaGFyc2gnLFxuICAgICAgICBzdW1tYXJ5OiAnUmV0dXJuIEFsc2FjZS1Mb3JyYWluZSBhbmQgZGV0YWNoIHRoZSBSaGluZWxhbmQgdW5kZXIgaW5kZWZpbml0ZSBvY2N1cGF0aW9uLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnTWF4aW1pemVzIGltbWVkaWF0ZSBGcmVuY2ggc2VjdXJpdHkgYnV0IGZ1ZWxzIGludGVuc2UgR2VybWFuIG5hdGlvbmFsaXNtLicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyBmcmFuY2U6IDE4LCB1czogLTE0LCBicml0YWluOiAtOCwgY29sb25pYWw6IC0yIH0sXG4gICAgICAgICAgZWNvbm9taWM6IC03LFxuICAgICAgICAgIGRlbW9jcmF0aWM6IC04LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IDE5LFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyaGluZV9kZW1pbCcsXG4gICAgICAgIGxhYmVsOiAnMTUtWWVhciBEZW1pbGl0YXJpemVkIFpvbmUnLFxuICAgICAgICBzdGFuY2U6ICdtb2RlcmF0ZScsXG4gICAgICAgIHN1bW1hcnk6ICdSZXR1cm4gQWxzYWNlLUxvcnJhaW5lOyBkZW1pbGl0YXJpemUgdGhlIFJoaW5lbGFuZCB3aXRoIHRlbXBvcmFyeSBBbGxpZWQgb3ZlcnNpZ2h0LicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnQ2xvc2UgdG8gdGhlIGhpc3RvcmljYWwgMTkxOSBjb21wcm9taXNlIGJhbGFuY2luZyBzZWN1cml0eSBhbmQgc292ZXJlaWdudHkuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGZyYW5jZTogOCwgdXM6IDQsIGJyaXRhaW46IDgsIGNvbG9uaWFsOiAwIH0sXG4gICAgICAgICAgZWNvbm9taWM6IDMsXG4gICAgICAgICAgZGVtb2NyYXRpYzogMixcbiAgICAgICAgICByZXNlbnRtZW50OiA2LFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyaGluZV9wbGViaXNjaXRlJyxcbiAgICAgICAgbGFiZWw6ICdTdXBlcnZpc2VkIFBsZWJpc2NpdGVzICYgT3BlbiBCb3JkZXInLFxuICAgICAgICBzdGFuY2U6ICdpZGVhbGlzdCcsXG4gICAgICAgIHN1bW1hcnk6ICdSZXR1cm4gQWxzYWNlLUxvcnJhaW5lOyBndWFyYW50ZWUgbXV0dWFsIGJvcmRlciBhcmJpdHJhdGlvbiB2aWEgdGhlIExlYWd1ZS4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTogJ0FsaWducyB3aXRoIHNlbGYtZGV0ZXJtaW5hdGlvbiBwcmluY2lwbGVzIGJ1dCBhbGFybXMgRnJlbmNoIGRlZmVuc2UgcGxhbm5lcnMuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGZyYW5jZTogLTEzLCB1czogMTQsIGJyaXRhaW46IDQsIGNvbG9uaWFsOiA2IH0sXG4gICAgICAgICAgZWNvbm9taWM6IDcsXG4gICAgICAgICAgZGVtb2NyYXRpYzogOSxcbiAgICAgICAgICByZXNlbnRtZW50OiAtNyxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZWFzdGVybl9ib3JkZXJzJyxcbiAgICBjYXRlZ29yeTogJ3RlcnJpdG9yaWFsJyxcbiAgICB0aXRsZTogJ1BvbGlzaCBDb3JyaWRvciAmIENlbnRyYWwgRXVyb3BlJyxcbiAgICByZWdpb25OYW1lOiAnRGFuemlnICYgRGFudWJlJyxcbiAgICBtYXBYOiAwLjU5LFxuICAgIG1hcFk6IDAuMzY1LFxuICAgIGNvbnRleHQ6ICdOZXcgc3RhdGVzIHJpc2UgZnJvbSBmYWxsZW4gZW1waXJlcywgY3JlYXRpbmcgdGFuZ2xlZCBldGhuaWMgZnJvbnRpZXJzIGFjcm9zcyBFYXN0ZXJuIEV1cm9wZS4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdlYXN0X2NvcnJpZG9yJyxcbiAgICAgICAgbGFiZWw6ICdTdHJpY3QgQ29ycmlkb3IgJiBIYXJkIEZyb250aWVycycsXG4gICAgICAgIHN0YW5jZTogJ2hhcnNoJyxcbiAgICAgICAgc3VtbWFyeTogJ0Fzc2lnbiBEYW56aWcgYW5kIFVwcGVyIFNpbGVzaWEgb3V0cmlnaHQgd2l0aG91dCBsb2NhbCByZWZlcmVuZHVtcy4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTogJ1N0cmVuZ3RoZW5zIFBvbGFuZCBzdHJhdGVnaWNhbGx5IGJ1dCBjcmVhdGVzIGVuZHVyaW5nIG1pbm9yaXR5IGZsYXNocG9pbnRzLicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyBmcmFuY2U6IDExLCB1czogLTgsIGJyaXRhaW46IC02LCBjb2xvbmlhbDogLTMgfSxcbiAgICAgICAgICBlY29ub21pYzogLTUsXG4gICAgICAgICAgZGVtb2NyYXRpYzogLTYsXG4gICAgICAgICAgcmVzZW50bWVudDogMTUsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2Vhc3RfZnJlZV9jaXR5JyxcbiAgICAgICAgbGFiZWw6ICdGcmVlIENpdHkgb2YgRGFuemlnICYgUGxlYmlzY2l0ZXMnLFxuICAgICAgICBzdGFuY2U6ICdtb2RlcmF0ZScsXG4gICAgICAgIHN1bW1hcnk6ICdQbGFjZSBEYW56aWcgdW5kZXIgTGVhZ3VlIGFkbWluaXN0cmF0aW9uIGFuZCBob2xkIGJvcmRlciB2b3RlcyBpbiBTaWxlc2lhLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnQXR0ZW1wdHMgdG8gcmVjb25jaWxlIFBvbGlzaCBzZWEgYWNjZXNzIHdpdGggbG9jYWwgc2VsZi1kZXRlcm1pbmF0aW9uLicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyBmcmFuY2U6IDQsIHVzOiA3LCBicml0YWluOiA3LCBjb2xvbmlhbDogMyB9LFxuICAgICAgICAgIGVjb25vbWljOiAzLFxuICAgICAgICAgIGRlbW9jcmF0aWM6IDYsXG4gICAgICAgICAgcmVzZW50bWVudDogNCxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnZWFzdF9jdXN0b21zJyxcbiAgICAgICAgbGFiZWw6ICdEYW51YmlhbiBDdXN0b21zIFVuaW9uICYgTWlub3JpdHkgQ2hhcnRlcicsXG4gICAgICAgIHN0YW5jZTogJ2lkZWFsaXN0JyxcbiAgICAgICAgc3VtbWFyeTogJ1BhaXIgc2VsZi1kZXRlcm1pbmF0aW9uIHBsZWJpc2NpdGVzIHdpdGggZW5mb3JjZWFibGUgbWlub3JpdHkgcmlnaHRzIGFuZCBmcmVlIHJhaWwgdHJhbnNpdC4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTogJ1ByZXZlbnRzIGVjb25vbWljIGZyYWdtZW50YXRpb24gYWNyb3NzIGZvcm1lciBpbXBlcmlhbCBtYXJrZXRzLicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyBmcmFuY2U6IC03LCB1czogMTMsIGJyaXRhaW46IDYsIGNvbG9uaWFsOiA5IH0sXG4gICAgICAgICAgZWNvbm9taWM6IDksXG4gICAgICAgICAgZGVtb2NyYXRpYzogMTEsXG4gICAgICAgICAgcmVzZW50bWVudDogLTYsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgLy8gSUkuIEVDT05PTUlDIFJFUEFSQVRJT05TXG4gIHtcbiAgICBpZDogJ3JlcGFyYXRpb25zX2JpbGwnLFxuICAgIGNhdGVnb3J5OiAncmVwYXJhdGlvbnMnLFxuICAgIHRpdGxlOiAnV2FyIEd1aWx0ICYgUmVwYXJhdGlvbnMgQmlsbCcsXG4gICAgcmVnaW9uTmFtZTogJ0JlcmxpbiAmIFBhcmlzJyxcbiAgICBtYXBYOiAwLjUwNSxcbiAgICBtYXBZOiAwLjI4NSxcbiAgICBjb250ZXh0OiAnTm9ydGhlcm4gRnJhbmNlIGxpZXMgaW4gcnVpbnM7IGRlbGVnYXRlcyBjbGFzaCBvdmVyIHdoZXRoZXIgR2VybWFueSBzaG91bGQgcGF5IHRvdGFsIHdhciBjb3N0cy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyZXBfYmxhbmtfY2hlY2snLFxuICAgICAgICBsYWJlbDogJ0FydGljbGUgMjMxICYgTWF4aW11bSBSZXBhcmF0aW9ucycsXG4gICAgICAgIHN0YW5jZTogJ2hhcnNoJyxcbiAgICAgICAgc3VtbWFyeTogJ0Fzc2lnbiBzb2xlIHdhciBndWlsdCBhbmQgZGVtYW5kIDEzMiBiaWxsaW9uIGdvbGQgbWFya3Mgb3ZlciBkZWNhZGVzLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnVHJpZ2dlcnMgaHlwZXJpbmZsYXRpb24gcmlza3MgYW5kIGRlZXAgcmVzZW50bWVudCBhZ2FpbnN0IHRoZSB5b3VuZyByZXB1YmxpYy4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgZnJhbmNlOiAxNywgYnJpdGFpbjogNCwgdXM6IC0xMiwgY29sb25pYWw6IC0zIH0sXG4gICAgICAgICAgZWNvbm9taWM6IC0xNSxcbiAgICAgICAgICBkZW1vY3JhdGljOiAtMTAsXG4gICAgICAgICAgcmVzZW50bWVudDogMjAsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3JlcF9jYXBwZWQnLFxuICAgICAgICBsYWJlbDogJ0NhcHBlZCBSZWNvbnN0cnVjdGlvbiBGdW5kJyxcbiAgICAgICAgc3RhbmNlOiAnbW9kZXJhdGUnLFxuICAgICAgICBzdW1tYXJ5OiAnTGltaXQgcGF5bWVudHMgc3RyaWN0bHkgdG8gY2l2aWxpYW4gcmVjb25zdHJ1Y3Rpb24sIGluZGV4ZWQgdG8gZXhwb3J0IGNhcGFjaXR5LicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnUHJvdmlkZXMgRnJlbmNoIHJlY292ZXJ5IGZ1bmRzIHdpdGhvdXQgY29sbGFwc2luZyBDZW50cmFsIEV1cm9wZWFuIGNyZWRpdC4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgZnJhbmNlOiA1LCBicml0YWluOiA5LCB1czogOCwgY29sb25pYWw6IDIgfSxcbiAgICAgICAgICBlY29ub21pYzogOSxcbiAgICAgICAgICBkZW1vY3JhdGljOiA3LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IDIsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3JlcF9tdXR1YWwnLFxuICAgICAgICBsYWJlbDogJ0FsbGllZCBEZWJ0IFJlbGllZiAmIE11dHVhbCBSZWJ1aWxkJyxcbiAgICAgICAgc3RhbmNlOiAnaWRlYWxpc3QnLFxuICAgICAgICBzdW1tYXJ5OiAnUG9vbCBpbnRlcm5hdGlvbmFsIHJlY29uc3RydWN0aW9uIGxvYW5zIGFuZCBjYW5jZWwgcHVuaXRpdmUgd2FyLWd1aWx0IHBlbmFsdGllcy4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTogJ1N0YWJpbGl6ZXMgRXVyb3BlIHJhcGlkbHkgYnV0IGZhY2VzIGZpZXJjZSBkb21lc3RpYyBiYWNrbGFzaCBpbiBQYXJpcy4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgZnJhbmNlOiAtMTUsIGJyaXRhaW46IDYsIHVzOiAxMCwgY29sb25pYWw6IDYgfSxcbiAgICAgICAgICBlY29ub21pYzogMTQsXG4gICAgICAgICAgZGVtb2NyYXRpYzogMTAsXG4gICAgICAgICAgcmVzZW50bWVudDogLTksXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ3RyYWRlX3J1aHInLFxuICAgIGNhdGVnb3J5OiAncmVwYXJhdGlvbnMnLFxuICAgIHRpdGxlOiAnSW5kdXN0cmlhbCBDb2FsICYgVHJhZGUgVGFyaWZmcycsXG4gICAgcmVnaW9uTmFtZTogJ1NhYXIgJiBSdWhyJyxcbiAgICBtYXBYOiAwLjQ2NSxcbiAgICBtYXBZOiAwLjM3NSxcbiAgICBjb250ZXh0OiAnQ29hbCwgc3RlZWwsIGFuZCBzaGlwcGluZyBsYW5lcyB3aWxsIGRlY2lkZSB3aGV0aGVyIHBvc3R3YXIgRXVyb3BlIHJlY292ZXJzIG9yIHN0YWduYXRlcy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0cmFkZV9zZWl6ZScsXG4gICAgICAgIGxhYmVsOiAnU2FhciBTZWl6dXJlICYgUHVuaXRpdmUgVGFyaWZmcycsXG4gICAgICAgIHN0YW5jZTogJ2hhcnNoJyxcbiAgICAgICAgc3VtbWFyeTogJ1RyYW5zZmVyIFNhYXIgY29hbCBtaW5lcyBhbmQgcmVzdHJpY3QgR2VybWFuIG1lcmNoYW50IHNoaXBwaW5nIGluZGVmaW5pdGVseS4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTogJ1Byb3RlY3RzIEFsbGllZCBpbmR1c3RyeSBzaG9ydC10ZXJtIHdoaWxlIGNob2tpbmcgY29udGluZW50YWwgdHJhZGUuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGZyYW5jZTogMTMsIGJyaXRhaW46IDUsIHVzOiAtMTAsIGNvbG9uaWFsOiAtNCB9LFxuICAgICAgICAgIGVjb25vbWljOiAtMTAsXG4gICAgICAgICAgZGVtb2NyYXRpYzogLTUsXG4gICAgICAgICAgcmVzZW50bWVudDogMTMsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3RyYWRlX2NvbW1pc3Npb24nLFxuICAgICAgICBsYWJlbDogJzE1LVllYXIgQ29hbCBBY2NvcmQgJiBPcGVuIFBvcnRzJyxcbiAgICAgICAgc3RhbmNlOiAnbW9kZXJhdGUnLFxuICAgICAgICBzdW1tYXJ5OiAnU2hhcmUgU2FhciBvdXRwdXQgZm9yIHJlY29uc3RydWN0aW9uIHdoaWxlIHJlc3RvcmluZyBub3JtYWwgbWFyaXRpbWUgdHJhZGUuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6ICdCYWxhbmNlcyBGcmVuY2ggaW5kdXN0cmlhbCBuZWVkcyB3aXRoIEJyaXRpc2ggY29tbWVyY2lhbCBwcmlvcml0aWVzLicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyBmcmFuY2U6IDYsIGJyaXRhaW46IDEwLCB1czogNSwgY29sb25pYWw6IDIgfSxcbiAgICAgICAgICBlY29ub21pYzogNyxcbiAgICAgICAgICBkZW1vY3JhdGljOiA0LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IDMsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3RyYWRlX2V1cm9wZWFuJyxcbiAgICAgICAgbGFiZWw6ICdKb2ludCBDb2FsLVN0ZWVsIEF1dGhvcml0eScsXG4gICAgICAgIHN0YW5jZTogJ2lkZWFsaXN0JyxcbiAgICAgICAgc3VtbWFyeTogJ1BsYWNlIFJoaW5lLVJ1aHIgY29hbCBhbmQgc3RlZWwgdW5kZXIgc2hhcmVkIEV1cm9wZWFuIGVjb25vbWljIHN1cGVydmlzaW9uLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnRWFybHkgdmlzaW9uIG9mIGVjb25vbWljIGludGVyZGVwZW5kZW5jZSB0aGF0IGJpbmRzIGZvcm1lciByaXZhbHMgdG9nZXRoZXIuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGZyYW5jZTogLTUsIGJyaXRhaW46IDQsIHVzOiAxMiwgY29sb25pYWw6IDUgfSxcbiAgICAgICAgICBlY29ub21pYzogMTIsXG4gICAgICAgICAgZGVtb2NyYXRpYzogOCxcbiAgICAgICAgICByZXNlbnRtZW50OiAtNyxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAvLyBJSUkuIENPTExFQ1RJVkUgU0VDVVJJVFlcbiAge1xuICAgIGlkOiAnbGVhZ3VlX2NvdmVuYW50JyxcbiAgICBjYXRlZ29yeTogJ3NlY3VyaXR5JyxcbiAgICB0aXRsZTogJ0xlYWd1ZSBvZiBOYXRpb25zIENvdmVuYW50JyxcbiAgICByZWdpb25OYW1lOiAnR2VuZXZhJyxcbiAgICBtYXBYOiAwLjQ3NSxcbiAgICBtYXBZOiAwLjQ4NSxcbiAgICBjb250ZXh0OiAnQ2FuIGEgcGVybWFuZW50IGludGVybmF0aW9uYWwgYXNzZW1ibHkgcmVwbGFjZSBzZWNyZXQgYWxsaWFuY2VzIGFuZCBwcmV2ZW50IGZ1dHVyZSB3YXJzPycsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2xlYWd1ZV92aWN0b3JzJyxcbiAgICAgICAgbGFiZWw6ICdWaWN0b3JzLU9ubHkgTGVhZ3VlICYgVW5hbmltb3VzIFZldG8nLFxuICAgICAgICBzdGFuY2U6ICdoYXJzaCcsXG4gICAgICAgIHN1bW1hcnk6ICdFeGNsdWRlIGRlZmVhdGVkIG5hdGlvbnMgaW5kZWZpbml0ZWx5IGFuZCByZXF1aXJlIHVuYW5pbW91cyB2b3RlcyBmb3Igc2FuY3Rpb25zLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnTGVhdmVzIHRoZSBMZWFndWUgcGFyYWx5emVkIHdoZW4gcmV2aXNpb25pc3QgcG93ZXJzIGNoYWxsZW5nZSB0aGUgb3JkZXIuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGZyYW5jZTogOCwgYnJpdGFpbjogNiwgdXM6IC0xMCwgY29sb25pYWw6IC04IH0sXG4gICAgICAgICAgZWNvbm9taWM6IC0yLFxuICAgICAgICAgIGRlbW9jcmF0aWM6IC05LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IDExLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsZWFndWVfaW5jbHVzaXZlJyxcbiAgICAgICAgbGFiZWw6ICdJbmNsdXNpdmUgTGVhZ3VlIHdpdGggQmluZGluZyBBcmJpdHJhdGlvbicsXG4gICAgICAgIHN0YW5jZTogJ21vZGVyYXRlJyxcbiAgICAgICAgc3VtbWFyeTogJ0FkbWl0IGRlbW9jcmF0aWMgcmVwdWJsaWNzIHByb21wdGx5IGFuZCBlbXBvd2VyIGVjb25vbWljIHNhbmN0aW9ucyBieSBtYWpvcml0eSB2b3RlLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnR2l2ZXMgY29sbGVjdGl2ZSBzZWN1cml0eSByZWFsIHRlZXRoIHdoaWxlIGtlZXBpbmcgR3JlYXQgUG93ZXJzIGVuZ2FnZWQuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IHVzOiAxMiwgYnJpdGFpbjogNywgZnJhbmNlOiA2LCBjb2xvbmlhbDogNyB9LFxuICAgICAgICAgIGVjb25vbWljOiA1LFxuICAgICAgICAgIGRlbW9jcmF0aWM6IDEyLFxuICAgICAgICAgIHJlc2VudG1lbnQ6IC01LFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsZWFndWVfZm9yY2UnLFxuICAgICAgICBsYWJlbDogJ0xlYWd1ZSBQZWFjZWtlZXBpbmcgQ29ycHMgJiBFcXVhbCBTZWF0JyxcbiAgICAgICAgc3RhbmNlOiAnaWRlYWxpc3QnLFxuICAgICAgICBzdW1tYXJ5OiAnRXN0YWJsaXNoIGFuIGludGVybmF0aW9uYWwgcmFwaWQtcmVzcG9uc2UgZm9yY2UgYW5kIHJhY2lhbC1lcXVhbGl0eSBjbGF1c2UuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6ICdCb2xkIGNvbGxlY3RpdmUgc2VjdXJpdHksIHRob3VnaCBpbXBlcmlhbCBwb3dlcnMgcmVzaXN0IHlpZWxkaW5nIHNvdmVyZWlnbnR5LicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyB1czogOCwgZnJhbmNlOiAxMCwgYnJpdGFpbjogLTExLCBjb2xvbmlhbDogMTUgfSxcbiAgICAgICAgICBlY29ub21pYzogMixcbiAgICAgICAgICBkZW1vY3JhdGljOiAxNCxcbiAgICAgICAgICByZXNlbnRtZW50OiAtNixcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnZGlzYXJtYW1lbnQnLFxuICAgIGNhdGVnb3J5OiAnc2VjdXJpdHknLFxuICAgIHRpdGxlOiAnRGlzYXJtYW1lbnQgJiBOYXZhbCBMaW1pdHMnLFxuICAgIHJlZ2lvbk5hbWU6ICdOb3J0aCBTZWEnLFxuICAgIG1hcFg6IDAuMzgsXG4gICAgbWFwWTogMC4yNzUsXG4gICAgY29udGV4dDogJ0FsbGllcyBkZWJhdGUgd2hldGhlciB0byBkaXNhcm0gb25seSB0aGUgZGVmZWF0ZWQgcG93ZXJzIG9yIHB1cnN1ZSBtdXR1YWwgYXJtcyByZWR1Y3Rpb25zLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2FybXNfdW5pbGF0ZXJhbCcsXG4gICAgICAgIGxhYmVsOiAnVW5pbGF0ZXJhbCBHZXJtYW4gRGlzYXJtYW1lbnQnLFxuICAgICAgICBzdGFuY2U6ICdoYXJzaCcsXG4gICAgICAgIHN1bW1hcnk6ICdDYXAgR2VybWFuIGZvcmNlcyBhdCAxMDAsMDAwLCBiYW4gYWlyY3JhZnQvc3VibWFyaW5lczsgQWxsaWVzIGtlZXAgZnVsbCBmbGVldHMuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6ICdQcmVzZXJ2ZXMgQnJpdGlzaCBuYXZhbCBzdXByZW1hY3kgYW5kIEZyZW5jaCBlZGdlLCBidXQgYnJlZWRzIGdyaWV2YW5jZS4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgZnJhbmNlOiAxMiwgYnJpdGFpbjogMTIsIHVzOiAtOSwgY29sb25pYWw6IC00IH0sXG4gICAgICAgICAgZWNvbm9taWM6IC0yLFxuICAgICAgICAgIGRlbW9jcmF0aWM6IC01LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IDEyLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdhcm1zX3BoYXNlZCcsXG4gICAgICAgIGxhYmVsOiAnUGhhc2VkIE11dHVhbCBSZWR1Y3Rpb25zICYgSW5zcGVjdGlvbnMnLFxuICAgICAgICBzdGFuY2U6ICdtb2RlcmF0ZScsXG4gICAgICAgIHN1bW1hcnk6ICdEaXNhcm0gZGVmZWF0ZWQgYXJtaWVzIG5vdyBhbmQgYmluZCBhbGwgTGVhZ3VlIG1lbWJlcnMgdG8gc3RhZ2VkIGFybXMgY2Fwcy4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTogJ1JlZHVjZXMgbWlsaXRhcnkgc3BlbmRpbmcgd2hpbGUgbWFpbnRhaW5pbmcgY3JlZGlibGUgZGV0ZXJyZW5jZS4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgZnJhbmNlOiA1LCBicml0YWluOiA1LCB1czogMTAsIGNvbG9uaWFsOiA1IH0sXG4gICAgICAgICAgZWNvbm9taWM6IDcsXG4gICAgICAgICAgZGVtb2NyYXRpYzogOCxcbiAgICAgICAgICByZXNlbnRtZW50OiAtNCxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnYXJtc19mcmVlZG9tJyxcbiAgICAgICAgbGFiZWw6ICdGcmVlZG9tIG9mIHRoZSBTZWFzICYgRGVlcCBBcm1zIEN1dHMnLFxuICAgICAgICBzdGFuY2U6ICdpZGVhbGlzdCcsXG4gICAgICAgIHN1bW1hcnk6ICdFbmFjdCBicm9hZCBuYXZhbCBwYXJpdHkgYW5kIHJhcGlkIGNvbnRpbmVudGFsIGRlbW9iaWxpemF0aW9uLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnU2F0aXNmaWVzIFBvaW50IFR3byBvZiB0aGUgRm91cnRlZW4gUG9pbnRzIGJ1dCBhbGFybXMgTG9uZG9uIGFuZCBQYXJpcy4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgZnJhbmNlOiAtMTEsIGJyaXRhaW46IC0xMywgdXM6IDE2LCBjb2xvbmlhbDogOCB9LFxuICAgICAgICAgIGVjb25vbWljOiA5LFxuICAgICAgICAgIGRlbW9jcmF0aWM6IDksXG4gICAgICAgICAgcmVzZW50bWVudDogLTYsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgLy8gSVYuIENPTE9OSUFMIE1BTkRBVEVTICYgUEVUSVRJT05TXG4gIHtcbiAgICBpZDogJ290dG9tYW5fbWFuZGF0ZXMnLFxuICAgIGNhdGVnb3J5OiAnY29sb25pYWwnLFxuICAgIHRpdGxlOiAnTGV2YW50ICYgRm9ybWVyIEltcGVyaWFsIFRlcnJpdG9yaWVzJyxcbiAgICByZWdpb25OYW1lOiAnTGV2YW50ICYgTWFuZGF0ZXMnLFxuICAgIG1hcFg6IDAuNjU1LFxuICAgIG1hcFk6IDAuNDk1LFxuICAgIGNvbnRleHQ6ICdBcmFiLCBBc2lhbiwgYW5kIEFmcmljYW4gZGVsZWdhdGVzIHBldGl0aW9uIGZvciB0aGUgc2VsZi1kZXRlcm1pbmF0aW9uIHByb21pc2VkIGR1cmluZyB0aGUgd2FyLicsXG4gICAgY2hvaWNlczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2NvbF9hbm5leCcsXG4gICAgICAgIGxhYmVsOiAnU2VjcmV0IFBhcnRpdGlvbiAmIERpcmVjdCBNYW5kYXRlcycsXG4gICAgICAgIHN0YW5jZTogJ2hhcnNoJyxcbiAgICAgICAgc3VtbWFyeTogJ0RpdmlkZSBmb3JtZXIgT3R0b21hbiBhbmQgR2VybWFuIHRlcnJpdG9yaWVzIGludG8gQnJpdGlzaCBhbmQgRnJlbmNoIHNwaGVyZXMuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6ICdGdWxmaWxscyB3YXJ0aW1lIGltcGVyaWFsIGJhcmdhaW5zIGJ1dCBpZ25pdGVzIGFudGktY29sb25pYWwgdXByaXNpbmdzLicsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyBicml0YWluOiAxMywgZnJhbmNlOiAxMiwgdXM6IC0xMCwgY29sb25pYWw6IC0xOCB9LFxuICAgICAgICAgIGVjb25vbWljOiAyLFxuICAgICAgICAgIGRlbW9jcmF0aWM6IC0xMCxcbiAgICAgICAgICByZXNlbnRtZW50OiAxMixcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29sX3RpbWVkJyxcbiAgICAgICAgbGFiZWw6ICdUaW1lLUJvdW5kIExlYWd1ZSBUcnVzdGVlc2hpcHMnLFxuICAgICAgICBzdGFuY2U6ICdtb2RlcmF0ZScsXG4gICAgICAgIHN1bW1hcnk6ICdFc3RhYmxpc2ggMTAteWVhciBMZWFndWUgbWFuZGF0ZXMgd2l0aCBiaW5kaW5nIG1pbGVzdG9uZXMgdG93YXJkIHNlbGYtcnVsZS4nLFxuICAgICAgICBoaXN0b3JpY2FsTm90ZTogJ0JhbGFuY2VzIGltcGVyaWFsIHRyYW5zaXRpb24gY29uY2VybnMgd2l0aCBlbmZvcmNlYWJsZSBhY2NvdW50YWJpbGl0eS4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgYnJpdGFpbjogNCwgZnJhbmNlOiAzLCB1czogOSwgY29sb25pYWw6IDEwIH0sXG4gICAgICAgICAgZWNvbm9taWM6IDQsXG4gICAgICAgICAgZGVtb2NyYXRpYzogOCxcbiAgICAgICAgICByZXNlbnRtZW50OiAtMixcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAnY29sX3NvdmVyZWlnbicsXG4gICAgICAgIGxhYmVsOiAnSW1tZWRpYXRlIFJlZ2lvbmFsIFNlbGYtR292ZXJubWVudCcsXG4gICAgICAgIHN0YW5jZTogJ2lkZWFsaXN0JyxcbiAgICAgICAgc3VtbWFyeTogJ1JlY29nbml6ZSBsb2NhbCBhc3NlbWJsaWVzIGFjcm9zcyB0aGUgTGV2YW50IGFuZCBQYWNpZmljIHdpdGhvdXQgaW1wZXJpYWwgdHV0ZWxhZ2UuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6ICdIb25vcnMgc2VsZi1kZXRlcm1pbmF0aW9uIHBldGl0aW9ucyBkaXJlY3RseSwgc3RyYWluaW5nIExvbmRvbiBhbmQgUGFyaXMuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGJyaXRhaW46IC0xMiwgZnJhbmNlOiAtMTEsIHVzOiAxMSwgY29sb25pYWw6IDIwIH0sXG4gICAgICAgICAgZWNvbm9taWM6IDMsXG4gICAgICAgICAgZGVtb2NyYXRpYzogMTIsXG4gICAgICAgICAgcmVzZW50bWVudDogLTYsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NvbG9uaWFsX3BldGl0aW9ucycsXG4gICAgY2F0ZWdvcnk6ICdjb2xvbmlhbCcsXG4gICAgdGl0bGU6ICdJbmRlcGVuZGVuY2UgUGV0aXRpb25zICYgU2hhbnR1bmcnLFxuICAgIHJlZ2lvbk5hbWU6ICdDb2xvbmlhbCBQZXRpdGlvbnMnLFxuICAgIG1hcFg6IDAuMzA1LFxuICAgIG1hcFk6IDAuNDk1LFxuICAgIGNvbnRleHQ6ICdEZWxlZ2F0ZXMgZnJvbSBjb2xvbml6ZWQgcmVnaW9ucyByZXF1ZXN0IGNpdmlsIGVxdWFsaXR5LCB0cmFkZSBhdXRvbm9teSwgYW5kIGVuZCB0byBjb25jZXNzaW9ucy4nLFxuICAgIGNob2ljZXM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwZXRfZGlzbWlzcycsXG4gICAgICAgIGxhYmVsOiAnRGVmZXIgUGV0aXRpb25zIHRvIEltcGVyaWFsIENhcGl0YWxzJyxcbiAgICAgICAgc3RhbmNlOiAnaGFyc2gnLFxuICAgICAgICBzdW1tYXJ5OiAnUnVsZSBjb2xvbmlhbCBnb3Zlcm5hbmNlIGFuIGludGVybmFsIGltcGVyaWFsIGFmZmFpciBvdXRzaWRlIGNvbmZlcmVuY2Ugc2NvcGUuJyxcbiAgICAgICAgaGlzdG9yaWNhbE5vdGU6ICdUcmlnZ2VycyBnbG9iYWwgZGlzaWxsdXNpb25tZW50IGFtb25nIGNvbG9uaXplZCBwZW9wbGVzIGFuZCByZWZvcm1lcnMuJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGJyaXRhaW46IDExLCBmcmFuY2U6IDksIHVzOiAtNywgY29sb25pYWw6IC0xNyB9LFxuICAgICAgICAgIGVjb25vbWljOiAxLFxuICAgICAgICAgIGRlbW9jcmF0aWM6IC05LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IDEwLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdwZXRfY29tbWlzc2lvbicsXG4gICAgICAgIGxhYmVsOiAnUGVybWFuZW50IE1hbmRhdGUgT3ZlcnNpZ2h0ICYgQ2l2aWwgUmlnaHRzJyxcbiAgICAgICAgc3RhbmNlOiAnbW9kZXJhdGUnLFxuICAgICAgICBzdW1tYXJ5OiAnQ3JlYXRlIGFuIGluZGVwZW5kZW50IExlYWd1ZSByaWdodHMgY29tbWlzc2lvbiBhbmQgcmV0dXJuIGRpc3B1dGVkIEFzaWFuIHBvcnRzLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnRXN0YWJsaXNoZXMgYW4gaW50ZXJuYXRpb25hbCBsZWdhbCBwYXRoIGZvciBjb2xvbmlhbCByZWZvcm0uJyxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGJyaXRhaW46IDIsIGZyYW5jZTogMiwgdXM6IDgsIGNvbG9uaWFsOiAxMiB9LFxuICAgICAgICAgIGVjb25vbWljOiA0LFxuICAgICAgICAgIGRlbW9jcmF0aWM6IDksXG4gICAgICAgICAgcmVzZW50bWVudDogLTMsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3BldF9jaGFydGVyJyxcbiAgICAgICAgbGFiZWw6ICdVbml2ZXJzYWwgU2VsZi1EZXRlcm1pbmF0aW9uIENoYXJ0ZXInLFxuICAgICAgICBzdGFuY2U6ICdpZGVhbGlzdCcsXG4gICAgICAgIHN1bW1hcnk6ICdDb21taXQgYWxsIHNpZ25hdG9yaWVzIHRvIHBoYXNlZCBkZWNvbG9uaXphdGlvbiBhbmQgZXF1YWwgTGVhZ3VlIHJlcHJlc2VudGF0aW9uLicsXG4gICAgICAgIGhpc3RvcmljYWxOb3RlOiAnVHJhbnNmb3JtcyB0aGUgMTkxOSBzZXR0bGVtZW50IGludG8gYSB0cnVseSBnbG9iYWwgY29tcGFjdC4nLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgYnJpdGFpbjogLTExLCBmcmFuY2U6IC0xMCwgdXM6IDEwLCBjb2xvbmlhbDogMTkgfSxcbiAgICAgICAgICBlY29ub21pYzogNSxcbiAgICAgICAgICBkZW1vY3JhdGljOiAxMyxcbiAgICAgICAgICByZXNlbnRtZW50OiAtNyxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG5cbmV4cG9ydCBjb25zdCBDUklTRVM6IENyaXNpc0RlZltdID0gW1xuICB7XG4gICAgaWQ6ICdjcmlzaXNfc2lsZXNpYScsXG4gICAgdHJpZ2dlckFmdGVyU2VhbGVkOiAyLFxuICAgIHRpdGxlOiAnU2lsZXNpYW4gQm9yZGVyIFVwcmlzaW5nJyxcbiAgICByZWdpb25OYW1lOiAnVXBwZXIgU2lsZXNpYScsXG4gICAgbWFwWDogMC41NDUsXG4gICAgbWFwWTogMC40NTUsXG4gICAgZGVzY3JpcHRpb246ICdBcm1lZCBtaWxpdGlhcyBjbGFzaCBhY3Jvc3MgVXBwZXIgU2lsZXNpYSBvdmVyIGNvbnRlc3RlZCBjb2FsIHRvd25zIGJlZm9yZSB0cmVhdHkgbGluZXMgYXJlIGZpbmFsaXplZC4nLFxuICAgIG9wdGlvbnM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzaWxlc2lhX3BsZWJpc2NpdGUnLFxuICAgICAgICBsYWJlbDogJ0RlcGxveSBMZWFndWUgT2JzZXJ2ZXJzICYgUGxlYmlzY2l0ZScsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3BlbmQgMTUgUG9saXRpY2FsIENhcGl0YWwgdG8gc3VwZXJ2aXNlIGEgcGVhY2VmdWwgcmVnaW9uYWwgdm90ZS4nLFxuICAgICAgICBjYXBpdGFsQ29zdDogMTUsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyB1czogOCwgYnJpdGFpbjogNiwgY29sb25pYWw6IDQgfSxcbiAgICAgICAgICBkZW1vY3JhdGljOiA3LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IC02LFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzaWxlc2lhX2dhcnJpc29uJyxcbiAgICAgICAgbGFiZWw6ICdBdXRob3JpemUgQWxsaWVkIEJvcmRlciBHYXJyaXNvbicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQmFjayBGcmVuY2gtbGVkIHNlY3VyaXR5IHBhdHJvbHMgdG8gaGFsdCBmaWdodGluZyBpbW1lZGlhdGVseS4nLFxuICAgICAgICBjYXBpdGFsQ29zdDogNSxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IGZyYW5jZTogMTAsIHVzOiAtNSB9LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IDcsXG4gICAgICAgICAgZWNvbm9taWM6IC0zLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzaWxlc2lhX3RyYWRlJyxcbiAgICAgICAgbGFiZWw6ICdHdWFyYW50ZWUgU2hhcmVkIENvYWwgQ29ycmlkb3InLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0Jyb2tlciBhIGNyb3NzLWJvcmRlciByYWlsIGFuZCBjdXN0b21zIHBhY3QgZm9yIGxvY2FsIG1pbmVycy4nLFxuICAgICAgICBjYXBpdGFsQ29zdDogMTAsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyBicml0YWluOiA4LCB1czogNCwgZnJhbmNlOiAtMyB9LFxuICAgICAgICAgIGVjb25vbWljOiA2LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IC0zLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdjcmlzaXNfbGV2YW50JyxcbiAgICB0cmlnZ2VyQWZ0ZXJTZWFsZWQ6IDQsXG4gICAgdGl0bGU6ICdEYW1hc2N1cyAmIENhaXJvIEluZGVwZW5kZW5jZSBQcm90ZXN0cycsXG4gICAgcmVnaW9uTmFtZTogJ0Vhc3Rlcm4gTWVkaXRlcnJhbmVhbicsXG4gICAgbWFwWDogMC42NzUsXG4gICAgbWFwWTogMC43NTUsXG4gICAgZGVzY3JpcHRpb246ICdHZW5lcmFsIHN0cmlrZXMgZXJ1cHQgYWNyb3NzIENhaXJvIGFuZCBEYW1hc2N1cyBkZW1hbmRpbmcgaW1tZWRpYXRlIHJlY29nbml0aW9uIG9mIHdhcnRpbWUgaW5kZXBlbmRlbmNlIHBsZWRnZXMuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnbGV2YW50X2lucXVpcnknLFxuICAgICAgICBsYWJlbDogJ0Rpc3BhdGNoIFNlbGYtRGV0ZXJtaW5hdGlvbiBJbnF1aXJ5JyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdTcGVuZCAxNSBQb2xpdGljYWwgQ2FwaXRhbCB0byBzZW5kIGFuIGludGVybmF0aW9uYWwgZmFjdC1maW5kaW5nIG1pc3Npb24uJyxcbiAgICAgICAgY2FwaXRhbENvc3Q6IDE1LFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgY29sb25pYWw6IDEzLCB1czogOCwgYnJpdGFpbjogLTUsIGZyYW5jZTogLTUgfSxcbiAgICAgICAgICBkZW1vY3JhdGljOiA4LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IC01LFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdsZXZhbnRfYXV0b25vbXknLFxuICAgICAgICBsYWJlbDogJ05lZ290aWF0ZSBNdW5pY2lwYWwgQXV0b25vbXkgQWNjb3JkJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdHcmFudCBsb2NhbCBwYXJsaWFtZW50cyBmaXNjYWwgY29udHJvbCB3aGlsZSByZXRhaW5pbmcgdHJhZGUgdHJlYXRpZXMuJyxcbiAgICAgICAgY2FwaXRhbENvc3Q6IDEwLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgY29sb25pYWw6IDgsIGJyaXRhaW46IDQsIGZyYW5jZTogMiB9LFxuICAgICAgICAgIGVjb25vbWljOiA0LFxuICAgICAgICAgIGRlbW9jcmF0aWM6IDUsXG4gICAgICAgICAgcmVzZW50bWVudDogLTIsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2xldmFudF9vcmRlcicsXG4gICAgICAgIGxhYmVsOiAnVXBob2xkIE1hbmRhdGUgTWFydGlhbCBPcmRlcicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3VwcG9ydCBpbXBlcmlhbCBnYXJyaXNvbnMgdG8gcmVzdG9yZSBwb3J0IHNlY3VyaXR5IHJhcGlkbHkuJyxcbiAgICAgICAgY2FwaXRhbENvc3Q6IDAsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyBicml0YWluOiA4LCBmcmFuY2U6IDcsIGNvbG9uaWFsOiAtMTIsIHVzOiAtNiB9LFxuICAgICAgICAgIGRlbW9jcmF0aWM6IC02LFxuICAgICAgICAgIHJlc2VudG1lbnQ6IDgsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG4gIHtcbiAgICBpZDogJ2NyaXNpc19ydWhyJyxcbiAgICB0cmlnZ2VyQWZ0ZXJTZWFsZWQ6IDYsXG4gICAgdGl0bGU6ICdSaGluZSBJbmR1c3RyaWFsIFN0cmlrZSAmIFVucmVzdCcsXG4gICAgcmVnaW9uTmFtZTogJ0xvd2VyIFJoaW5lJyxcbiAgICBtYXBYOiAwLjQzLFxuICAgIG1hcFk6IDAuNDIsXG4gICAgZGVzY3JpcHRpb246ICdFY29ub21pYyBwYW5pYyBzcGFya3MgZmFjdG9yeSBzdHJpa2VzIGFuZCByYWRpY2FsIG1hcmNoZXMgYWxvbmcgdGhlIFJoaW5lIGFzIGRlbGVnYXRlcyBuZWFyIGZpbmFsIHNpZ25pbmcuJyxcbiAgICBvcHRpb25zOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAncnVocl9jcmVkaXQnLFxuICAgICAgICBsYWJlbDogJ0VtZXJnZW5jeSBTdGFiaWxpemF0aW9uIENyZWRpdHMnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1NwZW5kIDE1IFBvbGl0aWNhbCBDYXBpdGFsIHRvIGJhY2sgZm9vZCBpbXBvcnRzIGFuZCB3YWdlIHN0YWJpbGl0eS4nLFxuICAgICAgICBjYXBpdGFsQ29zdDogMTUsXG4gICAgICAgIGVmZmVjdHM6IHtcbiAgICAgICAgICBkZWxlZ2F0aW9uczogeyB1czogNywgYnJpdGFpbjogNywgZnJhbmNlOiAzIH0sXG4gICAgICAgICAgZWNvbm9taWM6IDksXG4gICAgICAgICAgZGVtb2NyYXRpYzogNixcbiAgICAgICAgICByZXNlbnRtZW50OiAtNyxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAncnVocl9tZWRpYXRlJyxcbiAgICAgICAgbGFiZWw6ICdDb252ZW5lIFRyaXBhcnRpdGUgTGFib3IgTWVkaWF0aW9uJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdCcmluZyBBbGxpZWQgYW5kIGxvY2FsIGNpdmljIHJlcHJlc2VudGF0aXZlcyB0byB0aGUgbWFwIHRhYmxlLicsXG4gICAgICAgIGNhcGl0YWxDb3N0OiAxMCxcbiAgICAgICAgZWZmZWN0czoge1xuICAgICAgICAgIGRlbGVnYXRpb25zOiB7IHVzOiA2LCBjb2xvbmlhbDogNSwgZnJhbmNlOiAtMyB9LFxuICAgICAgICAgIGRlbW9jcmF0aWM6IDcsXG4gICAgICAgICAgcmVzZW50bWVudDogLTQsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3J1aHJfYmxvY2thZGUnLFxuICAgICAgICBsYWJlbDogJ01haW50YWluIE5hdmFsIEJsb2NrYWRlIFByZXNzdXJlJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdLZWVwIGJsb2NrYWRlIGxldmVyYWdlIGluIHBsYWNlIHVudGlsIHRoZSBmaW5hbCB0cmVhdHkgaXMgc2lnbmVkLicsXG4gICAgICAgIGNhcGl0YWxDb3N0OiAwLFxuICAgICAgICBlZmZlY3RzOiB7XG4gICAgICAgICAgZGVsZWdhdGlvbnM6IHsgZnJhbmNlOiA4LCBicml0YWluOiA0LCB1czogLTgsIGNvbG9uaWFsOiAtNCB9LFxuICAgICAgICAgIGVjb25vbWljOiAtOCxcbiAgICAgICAgICBkZW1vY3JhdGljOiAtNSxcbiAgICAgICAgICByZXNlbnRtZW50OiAxMCxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbl07XG4iLCAiaW1wb3J0IHtcbiAgQ2F0ZWdvcnlJZCxcbiAgQ2xhdXNlRGVmLFxuICBDcmlzaXNEZWYsXG4gIERlbGVnYXRpb25JZCxcbiAgTWV0cmljRGVsdGEsXG4gIFBvbGljeUNob2ljZSxcbiAgUHJvamVjdGlvblBvaW50LFxuICBSYXRpZmljYXRpb25WZXJkaWN0LFxuICBTaW11bGF0aW9uU3RhdGUsXG4gIFRpbWVsaW5lTWlsZXN0b25lLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQgeyBDTEFVU0VTLCBDUklTRVMsIERFTEVHQVRJT05TIH0gZnJvbSAnLi4vZGF0YS90cmVhdHlEYXRhJztcblxuY29uc3QgY2xhbXAgPSAodjogbnVtYmVyLCBtaW4gPSAwLCBtYXggPSAxMDApOiBudW1iZXIgPT4gTWF0aC5tYXgobWluLCBNYXRoLm1pbihtYXgsIE1hdGgucm91bmQodikpKTtcblxuZXhwb3J0IGNsYXNzIFRyZWF0eVNpbXVsYXRpb24ge1xuICBwcml2YXRlIHN0YXRlOiBTaW11bGF0aW9uU3RhdGU7XG4gIHByaXZhdGUgbGlzdGVuZXJzOiBBcnJheTwoczogU2ltdWxhdGlvblN0YXRlKSA9PiB2b2lkPiA9IFtdO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgpO1xuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVJbml0aWFsU3RhdGUoKTogU2ltdWxhdGlvblN0YXRlIHtcbiAgICBjb25zdCBkZWxlZ2F0aW9uczogUmVjb3JkPERlbGVnYXRpb25JZCwgbnVtYmVyPiA9IHtcbiAgICAgIHVzOiA1OCxcbiAgICAgIGZyYW5jZTogNTYsXG4gICAgICBicml0YWluOiA2MCxcbiAgICAgIGNvbG9uaWFsOiA1MixcbiAgICB9O1xuICAgIGZvciAoY29uc3QgZCBvZiBERUxFR0FUSU9OUykge1xuICAgICAgZGVsZWdhdGlvbnNbZC5pZF0gPSBkLmluaXRpYWxBcHByb3ZhbDtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgIHNjcmVlbjogJ3RpdGxlJyxcbiAgICAgIHBvbGl0aWNhbENhcGl0YWw6IDg1LFxuICAgICAgZGVsZWdhdGlvbnMsXG4gICAgICBlY29ub21pY1N0YWJpbGl0eTogNTIsXG4gICAgICBkZW1vY3JhdGljUmVzaWxpZW5jZTogNTAsXG4gICAgICByZXZpc2lvbmlzdFJlc2VudG1lbnQ6IDM0LFxuICAgICAgc2VhbGVkQ2xhdXNlczoge30sXG4gICAgICBhY3RpdmVDYXRlZ29yeTogJ3RlcnJpdG9yaWFsJyxcbiAgICAgIHNlbGVjdGVkQ2xhdXNlSWQ6IENMQVVTRVNbMF0uaWQsXG4gICAgICBob3ZlcmVkQ2hvaWNlSWQ6IG51bGwsXG4gICAgICBhY3RpdmVDcmlzaXNJZDogbnVsbCxcbiAgICAgIHJlc29sdmVkQ3Jpc2lzSWRzOiBbXSxcbiAgICAgIGRlYWxzVXNlZDogeyB1czogMCwgZnJhbmNlOiAwLCBicml0YWluOiAwLCBjb2xvbmlhbDogMCB9LFxuICAgICAgdHVybkNvdW50OiAwLFxuICAgICAgdmVyZGljdDogbnVsbCxcbiAgICAgIGxhc3RFdmVudE1lc3NhZ2U6ICdTZWxlY3QgYSB0cmVhdHkgY2xhdXNlIG9uIHRoZSBwYXJjaG1lbnQgZGVzayB0byBiZWdpbiBkcmFmdGluZy4nLFxuICAgIH07XG4gIH1cblxuICBwdWJsaWMgZ2V0U3RhdGUoKTogU2ltdWxhdGlvblN0YXRlIHtcbiAgICByZXR1cm4gdGhpcy5zdGF0ZTtcbiAgfVxuXG4gIHB1YmxpYyBzdWJzY3JpYmUobGlzdGVuZXI6IChzOiBTaW11bGF0aW9uU3RhdGUpID0+IHZvaWQpOiAoKSA9PiB2b2lkIHtcbiAgICB0aGlzLmxpc3RlbmVycy5wdXNoKGxpc3RlbmVyKTtcbiAgICByZXR1cm4gKCkgPT4ge1xuICAgICAgdGhpcy5saXN0ZW5lcnMgPSB0aGlzLmxpc3RlbmVycy5maWx0ZXIoKGwpID0+IGwgIT09IGxpc3RlbmVyKTtcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBlbWl0KCk6IHZvaWQge1xuICAgIGZvciAoY29uc3QgbCBvZiB0aGlzLmxpc3RlbmVycykge1xuICAgICAgbCh0aGlzLnN0YXRlKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgc3RhcnRHYW1lKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSB7XG4gICAgICAuLi50aGlzLmNyZWF0ZUluaXRpYWxTdGF0ZSgpLFxuICAgICAgc2NyZWVuOiAncGxheWluZycsXG4gICAgICBsYXN0RXZlbnRNZXNzYWdlOiAnRGVsZWdhdGVzIGFyZSBzZWF0ZWQuIERyYWZ0IGFuZCBzZWFsIGFsbCA4IHRyZWF0eSBjbGF1c2VzLicsXG4gICAgfTtcbiAgICB0aGlzLmVtaXQoKTtcbiAgfVxuXG4gIHB1YmxpYyByZXN0YXJ0KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhcnRHYW1lKCk7XG4gIH1cblxuICBwdWJsaWMgc2V0Q2F0ZWdvcnkoY2F0OiBDYXRlZ29yeUlkKTogdm9pZCB7XG4gICAgY29uc3QgZmlyc3RJbkNhdCA9IENMQVVTRVMuZmluZCgoYykgPT4gYy5jYXRlZ29yeSA9PT0gY2F0KTtcbiAgICB0aGlzLnN0YXRlLmFjdGl2ZUNhdGVnb3J5ID0gY2F0O1xuICAgIGlmIChmaXJzdEluQ2F0KSB7XG4gICAgICB0aGlzLnN0YXRlLnNlbGVjdGVkQ2xhdXNlSWQgPSBmaXJzdEluQ2F0LmlkO1xuICAgIH1cbiAgICB0aGlzLnN0YXRlLmhvdmVyZWRDaG9pY2VJZCA9IG51bGw7XG4gICAgdGhpcy5lbWl0KCk7XG4gIH1cblxuICBwdWJsaWMgc2VsZWN0Q2xhdXNlKGNsYXVzZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBjb25zdCBjbGF1c2UgPSBDTEFVU0VTLmZpbmQoKGMpID0+IGMuaWQgPT09IGNsYXVzZUlkKTtcbiAgICBpZiAoIWNsYXVzZSkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuYWN0aXZlQ2F0ZWdvcnkgPSBjbGF1c2UuY2F0ZWdvcnk7XG4gICAgdGhpcy5zdGF0ZS5zZWxlY3RlZENsYXVzZUlkID0gY2xhdXNlLmlkO1xuICAgIHRoaXMuc3RhdGUuaG92ZXJlZENob2ljZUlkID0gbnVsbDtcbiAgICB0aGlzLmVtaXQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRIb3ZlcmVkQ2hvaWNlKGNob2ljZUlkOiBzdHJpbmcgfCBudWxsKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc3RhdGUuaG92ZXJlZENob2ljZUlkID09PSBjaG9pY2VJZCkgcmV0dXJuO1xuICAgIHRoaXMuc3RhdGUuaG92ZXJlZENob2ljZUlkID0gY2hvaWNlSWQ7XG4gICAgdGhpcy5lbWl0KCk7XG4gIH1cblxuICBwdWJsaWMgZ2V0Q2xhdXNlKGNsYXVzZUlkOiBzdHJpbmcpOiBDbGF1c2VEZWYgfCB1bmRlZmluZWQge1xuICAgIHJldHVybiBDTEFVU0VTLmZpbmQoKGMpID0+IGMuaWQgPT09IGNsYXVzZUlkKTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRBY3RpdmVDcmlzaXMoKTogQ3Jpc2lzRGVmIHwgbnVsbCB7XG4gICAgaWYgKCF0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpc0lkKSByZXR1cm4gbnVsbDtcbiAgICByZXR1cm4gQ1JJU0VTLmZpbmQoKGMpID0+IGMuaWQgPT09IHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzSWQpID8/IG51bGw7XG4gIH1cblxuICBwdWJsaWMgZ2V0U2VhbGVkQ291bnQoKTogbnVtYmVyIHtcbiAgICByZXR1cm4gT2JqZWN0LmtleXModGhpcy5zdGF0ZS5zZWFsZWRDbGF1c2VzKS5sZW5ndGg7XG4gIH1cblxuICBwdWJsaWMgY2FuUmF0aWZ5KCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiAoXG4gICAgICB0aGlzLnN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnICYmXG4gICAgICB0aGlzLmdldFNlYWxlZENvdW50KCkgPT09IENMQVVTRVMubGVuZ3RoICYmXG4gICAgICB0aGlzLnN0YXRlLmFjdGl2ZUNyaXNpc0lkID09PSBudWxsXG4gICAgKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBDb21wdXRlcyBhIHByZXZpZXcgb2YgbWV0cmljcyBpZiB0aGUgcGxheWVyIGFwcGxpZXMgYSBnaXZlbiBNZXRyaWNEZWx0YS5cbiAgICovXG4gIHB1YmxpYyBwcmV2aWV3RWZmZWN0cyhkZWx0YTogTWV0cmljRGVsdGEgfCBudWxsKToge1xuICAgIGVjb25vbWljU3RhYmlsaXR5OiBudW1iZXI7XG4gICAgZGVtb2NyYXRpY1Jlc2lsaWVuY2U6IG51bWJlcjtcbiAgICByZXZpc2lvbmlzdFJlc2VudG1lbnQ6IG51bWJlcjtcbiAgICBkZWxlZ2F0aW9uczogUmVjb3JkPERlbGVnYXRpb25JZCwgbnVtYmVyPjtcbiAgfSB7XG4gICAgY29uc3QgcyA9IHRoaXMuc3RhdGU7XG4gICAgY29uc3QgYmFzZSA9IHtcbiAgICAgIGVjb25vbWljU3RhYmlsaXR5OiBzLmVjb25vbWljU3RhYmlsaXR5LFxuICAgICAgZGVtb2NyYXRpY1Jlc2lsaWVuY2U6IHMuZGVtb2NyYXRpY1Jlc2lsaWVuY2UsXG4gICAgICByZXZpc2lvbmlzdFJlc2VudG1lbnQ6IHMucmV2aXNpb25pc3RSZXNlbnRtZW50LFxuICAgICAgZGVsZWdhdGlvbnM6IHsgLi4ucy5kZWxlZ2F0aW9ucyB9LFxuICAgIH07XG4gICAgaWYgKCFkZWx0YSkgcmV0dXJuIGJhc2U7XG4gICAgYmFzZS5lY29ub21pY1N0YWJpbGl0eSA9IGNsYW1wKGJhc2UuZWNvbm9taWNTdGFiaWxpdHkgKyAoZGVsdGEuZWNvbm9taWMgPz8gMCkpO1xuICAgIGJhc2UuZGVtb2NyYXRpY1Jlc2lsaWVuY2UgPSBjbGFtcChiYXNlLmRlbW9jcmF0aWNSZXNpbGllbmNlICsgKGRlbHRhLmRlbW9jcmF0aWMgPz8gMCkpO1xuICAgIGJhc2UucmV2aXNpb25pc3RSZXNlbnRtZW50ID0gY2xhbXAoYmFzZS5yZXZpc2lvbmlzdFJlc2VudG1lbnQgKyAoZGVsdGEucmVzZW50bWVudCA/PyAwKSk7XG4gICAgaWYgKGRlbHRhLmRlbGVnYXRpb25zKSB7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIE9iamVjdC5rZXlzKGRlbHRhLmRlbGVnYXRpb25zKSBhcyBEZWxlZ2F0aW9uSWRbXSkge1xuICAgICAgICBiYXNlLmRlbGVnYXRpb25zW2lkXSA9IGNsYW1wKGJhc2UuZGVsZWdhdGlvbnNbaWRdICsgKGRlbHRhLmRlbGVnYXRpb25zW2lkXSA/PyAwKSk7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBiYXNlO1xuICB9XG5cbiAgcHJpdmF0ZSBhcHBseURlbHRhKGRlbHRhOiBNZXRyaWNEZWx0YSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuZWNvbm9taWNTdGFiaWxpdHkgPSBjbGFtcCh0aGlzLnN0YXRlLmVjb25vbWljU3RhYmlsaXR5ICsgKGRlbHRhLmVjb25vbWljID8/IDApKTtcbiAgICB0aGlzLnN0YXRlLmRlbW9jcmF0aWNSZXNpbGllbmNlID0gY2xhbXAodGhpcy5zdGF0ZS5kZW1vY3JhdGljUmVzaWxpZW5jZSArIChkZWx0YS5kZW1vY3JhdGljID8/IDApKTtcbiAgICB0aGlzLnN0YXRlLnJldmlzaW9uaXN0UmVzZW50bWVudCA9IGNsYW1wKHRoaXMuc3RhdGUucmV2aXNpb25pc3RSZXNlbnRtZW50ICsgKGRlbHRhLnJlc2VudG1lbnQgPz8gMCkpO1xuICAgIGlmIChkZWx0YS5jYXBpdGFsKSB7XG4gICAgICB0aGlzLnN0YXRlLnBvbGl0aWNhbENhcGl0YWwgPSBNYXRoLm1heCgwLCB0aGlzLnN0YXRlLnBvbGl0aWNhbENhcGl0YWwgKyBkZWx0YS5jYXBpdGFsKTtcbiAgICB9XG4gICAgaWYgKGRlbHRhLmRlbGVnYXRpb25zKSB7XG4gICAgICBmb3IgKGNvbnN0IGlkIG9mIE9iamVjdC5rZXlzKGRlbHRhLmRlbGVnYXRpb25zKSBhcyBEZWxlZ2F0aW9uSWRbXSkge1xuICAgICAgICB0aGlzLnN0YXRlLmRlbGVnYXRpb25zW2lkXSA9IGNsYW1wKHRoaXMuc3RhdGUuZGVsZWdhdGlvbnNbaWRdICsgKGRlbHRhLmRlbGVnYXRpb25zW2lkXSA/PyAwKSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBzdWJ0cmFjdERlbHRhKGRlbHRhOiBNZXRyaWNEZWx0YSk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUuZWNvbm9taWNTdGFiaWxpdHkgPSBjbGFtcCh0aGlzLnN0YXRlLmVjb25vbWljU3RhYmlsaXR5IC0gKGRlbHRhLmVjb25vbWljID8/IDApKTtcbiAgICB0aGlzLnN0YXRlLmRlbW9jcmF0aWNSZXNpbGllbmNlID0gY2xhbXAodGhpcy5zdGF0ZS5kZW1vY3JhdGljUmVzaWxpZW5jZSAtIChkZWx0YS5kZW1vY3JhdGljID8/IDApKTtcbiAgICB0aGlzLnN0YXRlLnJldmlzaW9uaXN0UmVzZW50bWVudCA9IGNsYW1wKHRoaXMuc3RhdGUucmV2aXNpb25pc3RSZXNlbnRtZW50IC0gKGRlbHRhLnJlc2VudG1lbnQgPz8gMCkpO1xuICAgIGlmIChkZWx0YS5kZWxlZ2F0aW9ucykge1xuICAgICAgZm9yIChjb25zdCBpZCBvZiBPYmplY3Qua2V5cyhkZWx0YS5kZWxlZ2F0aW9ucykgYXMgRGVsZWdhdGlvbklkW10pIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5kZWxlZ2F0aW9uc1tpZF0gPSBjbGFtcCh0aGlzLnN0YXRlLmRlbGVnYXRpb25zW2lkXSAtIChkZWx0YS5kZWxlZ2F0aW9uc1tpZF0gPz8gMCkpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgY2hlY2tEZWxlZ2F0aW9uQ29sbGFwc2UoKTogYm9vbGVhbiB7XG4gICAgZm9yIChjb25zdCBkIG9mIERFTEVHQVRJT05TKSB7XG4gICAgICBpZiAodGhpcy5zdGF0ZS5kZWxlZ2F0aW9uc1tkLmlkXSA8PSAwKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuc2NyZWVuID0gJ2dhbWVvdmVyJztcbiAgICAgICAgdGhpcy5zdGF0ZS52ZXJkaWN0ID0gdGhpcy5idWlsZENvbGxhcHNlVmVyZGljdChkLmlkKTtcbiAgICAgICAgdGhpcy5zdGF0ZS5sYXN0RXZlbnRNZXNzYWdlID0gYCR7ZC5uYW1lfSBkZWxlZ2F0aW9uIHdhbGtlZCBvdXQhIFRoZSBQYXJpcyBDb25mZXJlbmNlIGhhcyBjb2xsYXBzZWQuYDtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfVxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHB1YmxpYyBzZWFsQ2xhdXNlKGNsYXVzZUlkOiBzdHJpbmcsIGNob2ljZUlkOiBzdHJpbmcpOiB7IG9rOiBib29sZWFuOyBhbWVuZGVkOiBib29sZWFuOyBjcmlzaXNUcmlnZ2VyZWQ6IENyaXNpc0RlZiB8IG51bGwgfSB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycpIHtcbiAgICAgIHJldHVybiB7IG9rOiBmYWxzZSwgYW1lbmRlZDogZmFsc2UsIGNyaXNpc1RyaWdnZXJlZDogbnVsbCB9O1xuICAgIH1cbiAgICBpZiAodGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXNJZCkge1xuICAgICAgdGhpcy5zdGF0ZS5sYXN0RXZlbnRNZXNzYWdlID0gJ1Jlc29sdmUgdGhlIGFjdGl2ZSByZWdpb25hbCB1cHJpc2luZyBiZWZvcmUgc2VhbGluZyBuZXcgY2xhdXNlcy4nO1xuICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICByZXR1cm4geyBvazogZmFsc2UsIGFtZW5kZWQ6IGZhbHNlLCBjcmlzaXNUcmlnZ2VyZWQ6IG51bGwgfTtcbiAgICB9XG5cbiAgICBjb25zdCBjbGF1c2UgPSBDTEFVU0VTLmZpbmQoKGMpID0+IGMuaWQgPT09IGNsYXVzZUlkKTtcbiAgICBpZiAoIWNsYXVzZSkgcmV0dXJuIHsgb2s6IGZhbHNlLCBhbWVuZGVkOiBmYWxzZSwgY3Jpc2lzVHJpZ2dlcmVkOiBudWxsIH07XG4gICAgY29uc3QgY2hvaWNlOiBQb2xpY3lDaG9pY2UgfCB1bmRlZmluZWQgPSBjbGF1c2UuY2hvaWNlcy5maW5kKChjaCkgPT4gY2guaWQgPT09IGNob2ljZUlkKTtcbiAgICBpZiAoIWNob2ljZSkgcmV0dXJuIHsgb2s6IGZhbHNlLCBhbWVuZGVkOiBmYWxzZSwgY3Jpc2lzVHJpZ2dlcmVkOiBudWxsIH07XG5cbiAgICBjb25zdCBleGlzdGluZ0Nob2ljZUlkID0gdGhpcy5zdGF0ZS5zZWFsZWRDbGF1c2VzW2NsYXVzZUlkXTtcbiAgICBsZXQgYW1lbmRlZCA9IGZhbHNlO1xuICAgIGlmIChleGlzdGluZ0Nob2ljZUlkKSB7XG4gICAgICBpZiAoZXhpc3RpbmdDaG9pY2VJZCA9PT0gY2hvaWNlSWQpIHtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBhbWVuZGVkOiBmYWxzZSwgY3Jpc2lzVHJpZ2dlcmVkOiBudWxsIH07XG4gICAgICB9XG4gICAgICBjb25zdCBhbWVuZENvc3QgPSAxNTtcbiAgICAgIGlmICh0aGlzLnN0YXRlLnBvbGl0aWNhbENhcGl0YWwgPCBhbWVuZENvc3QpIHtcbiAgICAgICAgdGhpcy5zdGF0ZS5sYXN0RXZlbnRNZXNzYWdlID0gYE5lZWQgJHthbWVuZENvc3R9IFBvbGl0aWNhbCBDYXBpdGFsIHRvIGFtZW5kIGEgc2VhbGVkIGNsYXVzZS5gO1xuICAgICAgICB0aGlzLmVtaXQoKTtcbiAgICAgICAgcmV0dXJuIHsgb2s6IGZhbHNlLCBhbWVuZGVkOiBmYWxzZSwgY3Jpc2lzVHJpZ2dlcmVkOiBudWxsIH07XG4gICAgICB9XG4gICAgICBjb25zdCBvbGRDaG9pY2UgPSBjbGF1c2UuY2hvaWNlcy5maW5kKChjaCkgPT4gY2guaWQgPT09IGV4aXN0aW5nQ2hvaWNlSWQpO1xuICAgICAgaWYgKG9sZENob2ljZSkge1xuICAgICAgICB0aGlzLnN1YnRyYWN0RGVsdGEob2xkQ2hvaWNlLmVmZmVjdHMpO1xuICAgICAgfVxuICAgICAgdGhpcy5zdGF0ZS5wb2xpdGljYWxDYXBpdGFsIC09IGFtZW5kQ29zdDtcbiAgICAgIGFtZW5kZWQgPSB0cnVlO1xuICAgIH1cblxuICAgIHRoaXMuc3RhdGUuc2VhbGVkQ2xhdXNlc1tjbGF1c2VJZF0gPSBjaG9pY2VJZDtcbiAgICB0aGlzLmFwcGx5RGVsdGEoY2hvaWNlLmVmZmVjdHMpO1xuICAgIHRoaXMuc3RhdGUudHVybkNvdW50ICs9IDE7XG4gICAgdGhpcy5zdGF0ZS5ob3ZlcmVkQ2hvaWNlSWQgPSBudWxsO1xuICAgIHRoaXMuc3RhdGUubGFzdEV2ZW50TWVzc2FnZSA9IGFtZW5kZWRcbiAgICAgID8gYEFtZW5kZWQgXCIke2NsYXVzZS50aXRsZX1cIiB0bzogJHtjaG9pY2UubGFiZWx9LmBcbiAgICAgIDogYFNlYWxlZCBcIiR7Y2xhdXNlLnRpdGxlfVwiOiAke2Nob2ljZS5sYWJlbH0uYDtcblxuICAgIGlmICh0aGlzLmNoZWNrRGVsZWdhdGlvbkNvbGxhcHNlKCkpIHtcbiAgICAgIHRoaXMuZW1pdCgpO1xuICAgICAgcmV0dXJuIHsgb2s6IHRydWUsIGFtZW5kZWQsIGNyaXNpc1RyaWdnZXJlZDogbnVsbCB9O1xuICAgIH1cblxuICAgIC8vIENoZWNrIGlmIGEgcmVnaW9uYWwgYm9yZGVyIHVwcmlzaW5nIHRyaWdnZXJzIG5vd1xuICAgIGxldCBjcmlzaXNUcmlnZ2VyZWQ6IENyaXNpc0RlZiB8IG51bGwgPSBudWxsO1xuICAgIGNvbnN0IHNlYWxlZENvdW50ID0gdGhpcy5nZXRTZWFsZWRDb3VudCgpO1xuICAgIGlmICghYW1lbmRlZCkge1xuICAgICAgY29uc3QgbmV4dENyaXNpcyA9IENSSVNFUy5maW5kKFxuICAgICAgICAoY3IpID0+XG4gICAgICAgICAgY3IudHJpZ2dlckFmdGVyU2VhbGVkID09PSBzZWFsZWRDb3VudCAmJlxuICAgICAgICAgICF0aGlzLnN0YXRlLnJlc29sdmVkQ3Jpc2lzSWRzLmluY2x1ZGVzKGNyLmlkKVxuICAgICAgKTtcbiAgICAgIGlmIChuZXh0Q3Jpc2lzKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzSWQgPSBuZXh0Q3Jpc2lzLmlkO1xuICAgICAgICB0aGlzLnN0YXRlLmxhc3RFdmVudE1lc3NhZ2UgPSBgRkxBU0hQT0lOVDogJHtuZXh0Q3Jpc2lzLnRpdGxlfSBlcnVwdGVkIGluICR7bmV4dENyaXNpcy5yZWdpb25OYW1lfSFgO1xuICAgICAgICBjcmlzaXNUcmlnZ2VyZWQgPSBuZXh0Q3Jpc2lzO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgLy8gQXV0by1hZHZhbmNlIHNlbGVjdGlvbiB0byBuZXh0IHVuc2VhbGVkIGNsYXVzZSBmb3Igc21vb3RoIHBhY2luZ1xuICAgICAgICBjb25zdCBuZXh0VW5zZWFsZWQgPSBDTEFVU0VTLmZpbmQoKGMpID0+ICF0aGlzLnN0YXRlLnNlYWxlZENsYXVzZXNbYy5pZF0pO1xuICAgICAgICBpZiAobmV4dFVuc2VhbGVkKSB7XG4gICAgICAgICAgdGhpcy5zdGF0ZS5zZWxlY3RlZENsYXVzZUlkID0gbmV4dFVuc2VhbGVkLmlkO1xuICAgICAgICAgIHRoaXMuc3RhdGUuYWN0aXZlQ2F0ZWdvcnkgPSBuZXh0VW5zZWFsZWQuY2F0ZWdvcnk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLmVtaXQoKTtcbiAgICByZXR1cm4geyBvazogdHJ1ZSwgYW1lbmRlZCwgY3Jpc2lzVHJpZ2dlcmVkIH07XG4gIH1cblxuICBwdWJsaWMgZXhlY3V0ZUJhY2tyb29tRGVhbChkZWxlZ2F0aW9uSWQ6IERlbGVnYXRpb25JZCk6IGJvb2xlYW4ge1xuICAgIGlmICh0aGlzLnN0YXRlLnNjcmVlbiAhPT0gJ3BsYXlpbmcnKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3QgZGVmID0gREVMRUdBVElPTlMuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGVsZWdhdGlvbklkKTtcbiAgICBpZiAoIWRlZikgcmV0dXJuIGZhbHNlO1xuICAgIGNvbnN0IGRlYWwgPSBkZWYuYmFja3Jvb21EZWFsO1xuICAgIGlmICh0aGlzLnN0YXRlLnBvbGl0aWNhbENhcGl0YWwgPCBkZWFsLmNhcGl0YWxDb3N0KSB7XG4gICAgICB0aGlzLnN0YXRlLmxhc3RFdmVudE1lc3NhZ2UgPSBgSW5zdWZmaWNpZW50IFBvbGl0aWNhbCBDYXBpdGFsICgke2RlYWwuY2FwaXRhbENvc3R9IHJlcXVpcmVkKSBmb3IgJHtkZWFsLnRpdGxlfS5gO1xuICAgICAgdGhpcy5lbWl0KCk7XG4gICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRoaXMuc3RhdGUucG9saXRpY2FsQ2FwaXRhbCAtPSBkZWFsLmNhcGl0YWxDb3N0O1xuICAgIHRoaXMuc3RhdGUuZGVhbHNVc2VkW2RlbGVnYXRpb25JZF0gPSAodGhpcy5zdGF0ZS5kZWFsc1VzZWRbZGVsZWdhdGlvbklkXSA/PyAwKSArIDE7XG4gICAgdGhpcy5hcHBseURlbHRhKGRlYWwuZWZmZWN0cyk7XG4gICAgdGhpcy5zdGF0ZS5sYXN0RXZlbnRNZXNzYWdlID0gYEJhY2tyb29tIERlYWwgc3RydWNrOiAke2RlYWwudGl0bGV9ICgke2RlZi5zaG9ydE5hbWV9IHJlYXNzdXJlZCkuYDtcbiAgICB0aGlzLmNoZWNrRGVsZWdhdGlvbkNvbGxhcHNlKCk7XG4gICAgdGhpcy5lbWl0KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwdWJsaWMgcmVzb2x2ZUNyaXNpcyhvcHRpb25JZDogc3RyaW5nKTogYm9vbGVhbiB7XG4gICAgaWYgKHRoaXMuc3RhdGUuc2NyZWVuICE9PSAncGxheWluZycgfHwgIXRoaXMuc3RhdGUuYWN0aXZlQ3Jpc2lzSWQpIHJldHVybiBmYWxzZTtcbiAgICBjb25zdCBjcmlzaXMgPSB0aGlzLmdldEFjdGl2ZUNyaXNpcygpO1xuICAgIGlmICghY3Jpc2lzKSByZXR1cm4gZmFsc2U7XG4gICAgY29uc3Qgb3B0ID0gY3Jpc2lzLm9wdGlvbnMuZmluZCgobykgPT4gby5pZCA9PT0gb3B0aW9uSWQpO1xuICAgIGlmICghb3B0KSByZXR1cm4gZmFsc2U7XG4gICAgaWYgKHRoaXMuc3RhdGUucG9saXRpY2FsQ2FwaXRhbCA8IG9wdC5jYXBpdGFsQ29zdCkge1xuICAgICAgdGhpcy5zdGF0ZS5sYXN0RXZlbnRNZXNzYWdlID0gYE5lZWQgJHtvcHQuY2FwaXRhbENvc3R9IFBvbGl0aWNhbCBDYXBpdGFsIGZvciBcIiR7b3B0LmxhYmVsfVwiLmA7XG4gICAgICB0aGlzLmVtaXQoKTtcbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICB0aGlzLnN0YXRlLnBvbGl0aWNhbENhcGl0YWwgLT0gb3B0LmNhcGl0YWxDb3N0O1xuICAgIHRoaXMuYXBwbHlEZWx0YShvcHQuZWZmZWN0cyk7XG4gICAgdGhpcy5zdGF0ZS5yZXNvbHZlZENyaXNpc0lkcy5wdXNoKGNyaXNpcy5pZCk7XG4gICAgdGhpcy5zdGF0ZS5hY3RpdmVDcmlzaXNJZCA9IG51bGw7XG4gICAgdGhpcy5zdGF0ZS5sYXN0RXZlbnRNZXNzYWdlID0gYFN0YWJpbGl6ZWQgJHtjcmlzaXMucmVnaW9uTmFtZX06ICR7b3B0LmxhYmVsfS5gO1xuXG4gICAgaWYgKCF0aGlzLmNoZWNrRGVsZWdhdGlvbkNvbGxhcHNlKCkpIHtcbiAgICAgIGNvbnN0IG5leHRVbnNlYWxlZCA9IENMQVVTRVMuZmluZCgoYykgPT4gIXRoaXMuc3RhdGUuc2VhbGVkQ2xhdXNlc1tjLmlkXSk7XG4gICAgICBpZiAobmV4dFVuc2VhbGVkKSB7XG4gICAgICAgIHRoaXMuc3RhdGUuc2VsZWN0ZWRDbGF1c2VJZCA9IG5leHRVbnNlYWxlZC5pZDtcbiAgICAgICAgdGhpcy5zdGF0ZS5hY3RpdmVDYXRlZ29yeSA9IG5leHRVbnNlYWxlZC5jYXRlZ29yeTtcbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5lbWl0KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICAvKipcbiAgICogMTkxOVx1MjAxMzE5MzkgRm9yd2FyZCBQcm9qZWN0aW9uIEVuZ2luZTpcbiAgICogU2ltdWxhdGVzIGhvdyBjdXJyZW50IHRyZWF0eSB0ZXJtcyBjb21wb3VuZCBvdmVyIDIwIHllYXJzICgxOTE5LCAxOTI0LCAxOTI5LCAxOTM0LCAxOTM5KSxcbiAgICogaW5jbHVkaW5nIG5vbmxpbmVhciBjb21wb3VuZGluZyB3aGVuIGxvdyBlY29ub21pYyBzdGFiaWxpdHkgbWVldHMgaGlnaCByZXZpc2lvbmlzdCByZXNlbnRtZW50LlxuICAgKi9cbiAgcHVibGljIGNvbXB1dGVQcm9qZWN0aW9uU2VyaWVzKG92ZXJyaWRlPzoge1xuICAgIGVjb25vbWljU3RhYmlsaXR5OiBudW1iZXI7XG4gICAgZGVtb2NyYXRpY1Jlc2lsaWVuY2U6IG51bWJlcjtcbiAgICByZXZpc2lvbmlzdFJlc2VudG1lbnQ6IG51bWJlcjtcbiAgfSk6IFByb2plY3Rpb25Qb2ludFtdIHtcbiAgICBjb25zdCBlY29uMCA9IG92ZXJyaWRlID8gb3ZlcnJpZGUuZWNvbm9taWNTdGFiaWxpdHkgOiB0aGlzLnN0YXRlLmVjb25vbWljU3RhYmlsaXR5O1xuICAgIGNvbnN0IGRlbTAgPSBvdmVycmlkZSA/IG92ZXJyaWRlLmRlbW9jcmF0aWNSZXNpbGllbmNlIDogdGhpcy5zdGF0ZS5kZW1vY3JhdGljUmVzaWxpZW5jZTtcbiAgICBjb25zdCByZXMwID0gb3ZlcnJpZGUgPyBvdmVycmlkZS5yZXZpc2lvbmlzdFJlc2VudG1lbnQgOiB0aGlzLnN0YXRlLnJldmlzaW9uaXN0UmVzZW50bWVudDtcblxuICAgIGNvbnN0IHllYXJzID0gWzE5MTksIDE5MjQsIDE5MjksIDE5MzQsIDE5MzldO1xuICAgIGNvbnN0IHBvaW50czogUHJvamVjdGlvblBvaW50W10gPSBbXTtcblxuICAgIGxldCBlY29uID0gZWNvbjA7XG4gICAgbGV0IGRlbSA9IGRlbTA7XG4gICAgbGV0IHJlcyA9IHJlczA7XG5cbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHllYXJzLmxlbmd0aDsgaSsrKSB7XG4gICAgICBwb2ludHMucHVzaCh7XG4gICAgICAgIHllYXI6IHllYXJzW2ldLFxuICAgICAgICBlY29ub21pYzogY2xhbXAoZWNvbiksXG4gICAgICAgIGRlbW9jcmF0aWM6IGNsYW1wKGRlbSksXG4gICAgICAgIHJlc2VudG1lbnQ6IGNsYW1wKHJlcyksXG4gICAgICB9KTtcblxuICAgICAgLy8gU3RlcCBmb3J3YXJkIDUgeWVhcnNcbiAgICAgIC8vIDE5MjkgbWFya2V0IHNob2NrIHRlc3RzIGVjb25vbWljIHN0YWJpbGl0eSBtb3JlIHNoYXJwbHkgaWYgZnJhZ2lsZVxuICAgICAgY29uc3Qgc2hvY2sgPSB5ZWFyc1tpXSA9PT0gMTkyNCA/IC02IDogeWVhcnNbaV0gPT09IDE5MjkgPyAtNCA6IDA7XG4gICAgICBjb25zdCBlY29uRHJpZnQgPSAoZWNvbiAtIDUwKSAqIDAuMTQgLSAocmVzID4gNTUgPyAocmVzIC0gNTUpICogMC4xOCA6IDApICsgc2hvY2sgKiAoZWNvbiA8IDUwID8gMS4zIDogMC40NSk7XG4gICAgICBjb25zdCBkZW1EcmlmdCA9IChlY29uIC0gNDgpICogMC4xNCAtIChyZXMgLSA0MikgKiAwLjE4ICsgKGRlbSAtIDUwKSAqIDAuMDg7XG4gICAgICBjb25zdCByZXNEcmlmdCA9IChyZXMgLSA0NSkgKiAwLjE2ICsgKGVjb24gPCA0NSA/ICg0NSAtIGVjb24pICogMC4yMiA6IC0yKSAtIChkZW0gPiA2MCA/IChkZW0gLSA2MCkgKiAwLjE0IDogMCk7XG5cbiAgICAgIGVjb24gPSBjbGFtcChlY29uICsgZWNvbkRyaWZ0KTtcbiAgICAgIGRlbSA9IGNsYW1wKGRlbSArIGRlbURyaWZ0KTtcbiAgICAgIHJlcyA9IGNsYW1wKHJlcyArIHJlc0RyaWZ0KTtcbiAgICB9XG5cbiAgICByZXR1cm4gcG9pbnRzO1xuICB9XG5cbiAgcHVibGljIGdldE91dGxvb2tIZWFkbGluZSgpOiBzdHJpbmcge1xuICAgIGNvbnN0IHNlcmllcyA9IHRoaXMuY29tcHV0ZVByb2plY3Rpb25TZXJpZXMoKTtcbiAgICBjb25zdCBlbmQgPSBzZXJpZXNbc2VyaWVzLmxlbmd0aCAtIDFdO1xuICAgIGlmIChlbmQucmVzZW50bWVudCA+PSA3MCkgcmV0dXJuICcxOTM5IFdhcm5pbmc6IFNldmVyZSBSZXZpc2lvbmlzdCBDcmlzaXMnO1xuICAgIGlmIChlbmQucmVzZW50bWVudCA+PSA1NCkgcmV0dXJuICcxOTM5IE91dGxvb2s6IEZyYWdpbGUgQXJtaXN0aWNlICYgUmlzaW5nIFN0cmFpbic7XG4gICAgaWYgKGVuZC5lY29ub21pYyA+PSA2MiAmJiBlbmQuZGVtb2NyYXRpYyA+PSA2MiAmJiBlbmQucmVzZW50bWVudCA8PSAzOCkge1xuICAgICAgcmV0dXJuICcxOTM5IE91dGxvb2s6IER1cmFibGUgQ29sbGVjdGl2ZSBQZWFjZSc7XG4gICAgfVxuICAgIGlmIChlbmQuZGVtb2NyYXRpYyA+PSA1NCAmJiBlbmQuZWNvbm9taWMgPj0gNTIpIHtcbiAgICAgIHJldHVybiAnMTkzOSBPdXRsb29rOiBTdGFibGUgUG9zdHdhciBPcmRlcic7XG4gICAgfVxuICAgIHJldHVybiAnMTkzOSBPdXRsb29rOiBUZW5zZSBEaXBsb21hdGljIEJhbGFuY2UnO1xuICB9XG5cbiAgcHVibGljIGNvbXB1dGVMaXZlU2NvcmUoKTogbnVtYmVyIHtcbiAgICBjb25zdCBzZXJpZXMgPSB0aGlzLmNvbXB1dGVQcm9qZWN0aW9uU2VyaWVzKCk7XG4gICAgY29uc3QgZW5kID0gc2VyaWVzW3Nlcmllcy5sZW5ndGggLSAxXTtcbiAgICBjb25zdCBtaW5EZWwgPSBNYXRoLm1pbiguLi5PYmplY3QudmFsdWVzKHRoaXMuc3RhdGUuZGVsZWdhdGlvbnMpKTtcbiAgICBjb25zdCBhdmdEZWwgPSBPYmplY3QudmFsdWVzKHRoaXMuc3RhdGUuZGVsZWdhdGlvbnMpLnJlZHVjZSgoYSwgYikgPT4gYSArIGIsIDApIC8gNDtcbiAgICBjb25zdCByYXcgPVxuICAgICAgZW5kLmVjb25vbWljICogMC4zMCArXG4gICAgICBlbmQuZGVtb2NyYXRpYyAqIDAuMzAgK1xuICAgICAgKDEwMCAtIGVuZC5yZXNlbnRtZW50KSAqIDAuMjggK1xuICAgICAgYXZnRGVsICogMC4xMiAtXG4gICAgICAobWluRGVsIDwgMjUgPyAoMjUgLSBtaW5EZWwpICogMC41IDogMCk7XG4gICAgcmV0dXJuIE1hdGgubWF4KDAsIE1hdGgucm91bmQocmF3ICogMTApKTtcbiAgfVxuXG4gIHB1YmxpYyByYXRpZnlUcmVhdHkoKTogYm9vbGVhbiB7XG4gICAgaWYgKCF0aGlzLmNhblJhdGlmeSgpKSByZXR1cm4gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZS5zY3JlZW4gPSAnZ2FtZW92ZXInO1xuICAgIHRoaXMuc3RhdGUudmVyZGljdCA9IHRoaXMuYnVpbGRSYXRpZmljYXRpb25WZXJkaWN0KCk7XG4gICAgdGhpcy5zdGF0ZS5sYXN0RXZlbnRNZXNzYWdlID0gJ1RyZWF0eSBvZiBWZXJzYWlsbGVzIDE5MTkgcmF0aWZpZWQhIFJldmlld2luZyAxOTE5XHUyMDEzMTkzOSBwcm9qZWN0aW9uLic7XG4gICAgdGhpcy5lbWl0KCk7XG4gICAgcmV0dXJuIHRydWU7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkQ29sbGFwc2VWZXJkaWN0KGRlbGVnYXRpb25JZDogRGVsZWdhdGlvbklkKTogUmF0aWZpY2F0aW9uVmVyZGljdCB7XG4gICAgY29uc3QgZGVmID0gREVMRUdBVElPTlMuZmluZCgoZCkgPT4gZC5pZCA9PT0gZGVsZWdhdGlvbklkKSE7XG4gICAgcmV0dXJuIHtcbiAgICAgIGdyYWRlOiAnRicsXG4gICAgICB0aXRsZTogJ0NvbmZlcmVuY2UgQ29sbGFwc2VkJyxcbiAgICAgIHN1bW1hcnk6IGBUaGUgJHtkZWYubmFtZX0gZGVsZWdhdGlvbiB3aXRoZHJldyBmcm9tIFBhcmlzIGFmdGVyIHRoZWlyIGNvcmUgcHJpb3JpdGllcyB3ZXJlIHJlcGVhdGVkbHkgc2lkZWxpbmVkLiBXaXRob3V0IGNvbnNlbnN1cywgRXVyb3BlIGZyYWN0dXJlZCBpbnRvIHJpdmFsIGJpbGF0ZXJhbCBwYWN0cy5gLFxuICAgICAgY29sbGFwc2VkQnk6IGRlbGVnYXRpb25JZCxcbiAgICAgIGZpbmFsU2NvcmU6IE1hdGgucm91bmQodGhpcy5jb21wdXRlTGl2ZVNjb3JlKCkgKiAwLjM1KSxcbiAgICAgIG1pbGVzdG9uZXM6IFtcbiAgICAgICAge1xuICAgICAgICAgIHllYXI6IDE5MjAsXG4gICAgICAgICAgaGVhZGxpbmU6ICdGcmFnbWVudGVkIEFybWlzdGljZScsXG4gICAgICAgICAgZGV0YWlsOiAnV2l0aG91dCBhIHVuaWZpZWQgdHJlYXR5LCByZWdpb25hbCBtaWxpdGlhcyBhbmQgdW5pbGF0ZXJhbCBvY2N1cGF0aW9ucyBzcHJlYWQgYWNyb3NzIGJvcmRlcmxhbmRzLicsXG4gICAgICAgICAgdG9uZTogJ25lZ2F0aXZlJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHllYXI6IDE5MjksXG4gICAgICAgICAgaGVhZGxpbmU6ICdVbmNoZWNrZWQgRWNvbm9taWMgQ29udGFnaW9uJyxcbiAgICAgICAgICBkZXRhaWw6ICdEaXNqb2ludGVkIHRhcmlmZnMgYW5kIHVucmVzb2x2ZWQgd2FyIGRlYnRzIGRlZXBlbiB0aGUgZ2xvYmFsIGRvd250dXJuLicsXG4gICAgICAgICAgdG9uZTogJ25lZ2F0aXZlJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHllYXI6IDE5MzksXG4gICAgICAgICAgaGVhZGxpbmU6ICdSZXR1cm4gdG8gR3JlYXQgUG93ZXIgUml2YWxyeScsXG4gICAgICAgICAgZGV0YWlsOiAnQ29tcGV0aW5nIGFsbGlhbmNlcyByZW1pbGl0YXJpemUgd2l0aCBubyBmdW5jdGlvbmluZyBMZWFndWUgYXNzZW1ibHkgdG8gbWVkaWF0ZSBjcmlzZXMuJyxcbiAgICAgICAgICB0b25lOiAnbmVnYXRpdmUnLFxuICAgICAgICB9LFxuICAgICAgXSxcbiAgICAgIGhpc3RvcmljYWxDb21wYXJpc29uOlxuICAgICAgICAnSW4gMTkxOSwga2VlcGluZyBhbGwgbWFqb3IgZGVsZWdhdGlvbnMgYXQgdGhlIHRhYmxlIHJlcXVpcmVkIHBhaW5mdWwgY29tcHJvbWlzZXNcdTIwMTRvZnRlbiBhdCB0aGUgZXhwZW5zZSBvZiBjb2xvbmlhbCBwZXRpdGlvbnMgYW5kIGxvbmctdGVybSBlY29ub21pYyBzdGFiaWxpdHkuJyxcbiAgICB9O1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFJhdGlmaWNhdGlvblZlcmRpY3QoKTogUmF0aWZpY2F0aW9uVmVyZGljdCB7XG4gICAgY29uc3Qgc2VyaWVzID0gdGhpcy5jb21wdXRlUHJvamVjdGlvblNlcmllcygpO1xuICAgIGNvbnN0IHkxOTI0ID0gc2VyaWVzWzFdO1xuICAgIGNvbnN0IHkxOTI5ID0gc2VyaWVzWzJdO1xuICAgIGNvbnN0IHkxOTM0ID0gc2VyaWVzWzNdO1xuICAgIGNvbnN0IHkxOTM5ID0gc2VyaWVzWzRdO1xuICAgIGNvbnN0IHNjb3JlID0gdGhpcy5jb21wdXRlTGl2ZVNjb3JlKCk7XG5cbiAgICBsZXQgZ3JhZGU6IFJhdGlmaWNhdGlvblZlcmRpY3RbJ2dyYWRlJ10gPSAnQyc7XG4gICAgbGV0IHRpdGxlID0gJ0ZyYWdpbGUgSW50ZXJ3YXIgQXJtaXN0aWNlJztcbiAgICBsZXQgc3VtbWFyeSA9XG4gICAgICAnWW91ciB0cmVhdHkgaGVsZCB0aGUgUGFyaXMgZGVsZWdhdGlvbnMgdG9nZXRoZXIsIGJ1dCBsaW5nZXJpbmcgZWNvbm9taWMgYW5kIGJvcmRlciBncmlldmFuY2VzIGxlYXZlIEV1cm9wZSB2dWxuZXJhYmxlIGJ5IHRoZSBsYXRlIDE5MzBzLic7XG5cbiAgICBpZiAoc2NvcmUgPj0gNzYwICYmIHkxOTM5LnJlc2VudG1lbnQgPD0gMzgpIHtcbiAgICAgIGdyYWRlID0gJ1MnO1xuICAgICAgdGl0bGUgPSAnRHVyYWJsZSBDb25jZXJ0IG9mIE5hdGlvbnMnO1xuICAgICAgc3VtbWFyeSA9XG4gICAgICAgICdBIGxhbmRtYXJrIGRpcGxvbWF0aWMgYWNoaWV2ZW1lbnQ6IGJhbGFuY2VkIHJlY29uc3RydWN0aW9uLCBjcmVkaWJsZSBjb2xsZWN0aXZlIHNlY3VyaXR5LCBhbmQgbWVhbmluZ2Z1bCBtYW5kYXRlIHJlZm9ybXMga2VlcCBFdXJvcGUgYW5kIGNvbG9uaXplZCByZWdpb25zIG9uIGEgcGVhY2VmdWwgdHJhamVjdG9yeSB0aHJvdWdoIDE5MzkuJztcbiAgICB9IGVsc2UgaWYgKHNjb3JlID49IDY2MCAmJiB5MTkzOS5yZXNlbnRtZW50IDw9IDQ4KSB7XG4gICAgICBncmFkZSA9ICdBJztcbiAgICAgIHRpdGxlID0gJ1Jlc2lsaWVudCBQb3N0d2FyIE9yZGVyJztcbiAgICAgIHN1bW1hcnkgPVxuICAgICAgICAnUHJhZ21hdGljIGNvbXByb21pc2VzIHByZXNlcnZlIGVjb25vbWljIHJlY292ZXJ5IGFuZCBkZW1vY3JhdGljIGluc3RpdHV0aW9ucy4gV2hpbGUgcmVnaW9uYWwgdGVuc2lvbnMgc3VyZmFjZSBpbiB0aGUgMTkzMHMsIHRoZSBMZWFndWUgbWVkaWF0ZXMgdGhlbSB3aXRob3V0IGNvbnRpbmVudGFsIHdhci4nO1xuICAgIH0gZWxzZSBpZiAoc2NvcmUgPj0gNTYwKSB7XG4gICAgICBncmFkZSA9ICdCJztcbiAgICAgIHRpdGxlID0gJ1VuZWFzeSBUd2VudHktWWVhciBUcnVjZSc7XG4gICAgICBzdW1tYXJ5ID1cbiAgICAgICAgJ1RoZSBjb25mZXJlbmNlIGF2b2lkZWQgY29sbGFwc2UgYW5kIHN0YWJpbGl6ZWQgdGhlIDE5MjBzLCB5ZXQgdW5yZXNvbHZlZCBncmlldmFuY2VzIHRlc3QgdGhlIExlYWd1ZSBvZiBOYXRpb25zIHNldmVyZWx5IGFzIHRoZSAxOTMwcyB1bmZvbGQuJztcbiAgICB9IGVsc2UgaWYgKHNjb3JlID49IDQ1MCkge1xuICAgICAgZ3JhZGUgPSAnQyc7XG4gICAgICB0aXRsZSA9ICdGcmFnaWxlIEludGVyd2FyIEFybWlzdGljZSc7XG4gICAgICBzdW1tYXJ5ID1cbiAgICAgICAgJ0hhcnNoIHRyYWRlLW9mZnMgcGxhY2F0ZWQgaW1tZWRpYXRlIGRlbWFuZHMgaW4gMTkxOSwgYnV0IGVjb25vbWljIHN0cmFpbiBhbmQgcmlzaW5nIHJldmlzaW9uaXNtIGVyb2RlIGRlbW9jcmF0aWMgcmVzaWxpZW5jZSBieSAxOTM0Lic7XG4gICAgfSBlbHNlIHtcbiAgICAgIGdyYWRlID0gJ0QnO1xuICAgICAgdGl0bGUgPSAnVGhlIFJvYWQgdG8gMTkzOSc7XG4gICAgICBzdW1tYXJ5ID1cbiAgICAgICAgJ1B1bml0aXZlIHRlcm1zIGFuZCB1bmFkZHJlc3NlZCBwZXRpdGlvbnMgZnVlbCBzZXZlcmUgcmV2aXNpb25pc3QgcmVzZW50bWVudC4gSnVzdCBhcyBjcml0aWNzIHdhcm5lZCBpbiAxOTE5LCB0aGlzIHNldHRsZW1lbnQgcHJvdmVzIHRvIGJlIGEgdHdlbnR5LXllYXIgYXJtaXN0aWNlIHJhdGhlciB0aGFuIGEgbGFzdGluZyBwZWFjZS4nO1xuICAgIH1cblxuICAgIGNvbnN0IG1pbGVzdG9uZXM6IFRpbWVsaW5lTWlsZXN0b25lW10gPSBbXG4gICAgICB7XG4gICAgICAgIHllYXI6IDE5MjQsXG4gICAgICAgIGhlYWRsaW5lOiB5MTkyNC5lY29ub21pYyA+PSA1NSA/ICdQb3N0d2FyIENyZWRpdCBTdGFiaWxpemVzJyA6ICdDdXJyZW5jeSAmIERlYnQgU3RyYWluJyxcbiAgICAgICAgZGV0YWlsOlxuICAgICAgICAgIHkxOTI0LmVjb25vbWljID49IDU1XG4gICAgICAgICAgICA/ICdDYWxpYnJhdGVkIHJlY29uc3RydWN0aW9uIHRlcm1zIGFsbG93IEV1cm9wZWFuIHRyYWRlIGFuZCBpbmR1c3RyeSB0byByZWNvdmVyIHN0ZWFkaWx5LidcbiAgICAgICAgICAgIDogJ0hlYXZ5IHJlcGFyYXRpb24gc2NoZWR1bGVzIGFuZCB0cmFkZSBiYXJyaWVycyB0cmlnZ2VyIGluZmxhdGlvbiBhbmQgcG9saXRpY2FsIHBvbGFyaXphdGlvbi4nLFxuICAgICAgICB0b25lOiB5MTkyNC5lY29ub21pYyA+PSA1NSA/ICdwb3NpdGl2ZScgOiAnbmVnYXRpdmUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgeWVhcjogMTkyOSxcbiAgICAgICAgaGVhZGxpbmU6IHkxOTI5LmRlbW9jcmF0aWMgPj0gNTYgPyAnTGVhZ3VlIFdlYXRoZXJzIEdsb2JhbCBTbHVtcCcgOiAnRGVwcmVzc2lvbiBUZXN0cyBGcmFnaWxlIFJlcHVibGljcycsXG4gICAgICAgIGRldGFpbDpcbiAgICAgICAgICB5MTkyOS5kZW1vY3JhdGljID49IDU2XG4gICAgICAgICAgICA/ICdDcm9zcy1ib3JkZXIgdHJhZGUgY29tcGFjdHMgYW5kIGRlbW9jcmF0aWMgc2FmZWd1YXJkcyBibHVudCB0aGUgc2hvY2sgb2YgMTkyOS4nXG4gICAgICAgICAgICA6ICdHbG9iYWwgZmluYW5jaWFsIGNvbnRyYWN0aW9uIHVuZGVybWluZXMgY2VudHJpc3QgY29hbGl0aW9ucyBhbmQgZW1wb3dlcnMgbmF0aW9uYWxpc3QgbW92ZW1lbnRzLicsXG4gICAgICAgIHRvbmU6IHkxOTI5LmRlbW9jcmF0aWMgPj0gNTYgPyAncG9zaXRpdmUnIDogeTE5MjkuZGVtb2NyYXRpYyA+PSA0NCA/ICdtaXhlZCcgOiAnbmVnYXRpdmUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgeWVhcjogMTkzNCxcbiAgICAgICAgaGVhZGxpbmU6IHkxOTM0LnJlc2VudG1lbnQgPD0gNDUgPyAnQ29sbGVjdGl2ZSBTZWN1cml0eSBIb2xkcycgOiAnUmV2aXNpb25pc3QgUmVhcm1hbWVudCcsXG4gICAgICAgIGRldGFpbDpcbiAgICAgICAgICB5MTkzNC5yZXNlbnRtZW50IDw9IDQ1XG4gICAgICAgICAgICA/ICdCaW5kaW5nIGFyYml0cmF0aW9uIGFuZCBtYW5kYXRlIG92ZXJzaWdodCBrZWVwIGJvcmRlciBkaXNwdXRlcyBhdCB0aGUgbmVnb3RpYXRpbmcgdGFibGUuJ1xuICAgICAgICAgICAgOiAnUmV2aXNpb25pc3QgZmFjdGlvbnMgZXhwbG9pdCBib3JkZXIgYW5kIHJlcGFyYXRpb24gZ3JpZXZhbmNlcyB0byBjaGFsbGVuZ2UgdGhlIDE5MTkgc2V0dGxlbWVudC4nLFxuICAgICAgICB0b25lOiB5MTkzNC5yZXNlbnRtZW50IDw9IDQ1ID8gJ3Bvc2l0aXZlJyA6ICduZWdhdGl2ZScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB5ZWFyOiAxOTM5LFxuICAgICAgICBoZWFkbGluZTogeTE5MzkucmVzZW50bWVudCA8PSA0MiA/ICdQZWFjZSBQcmVzZXJ2ZWQgYXQgVHdlbnR5IFllYXJzJyA6ICdUd2VudHktWWVhciBSZWNrb25pbmcnLFxuICAgICAgICBkZXRhaWw6XG4gICAgICAgICAgeTE5MzkucmVzZW50bWVudCA8PSA0MlxuICAgICAgICAgICAgPyBgRWNvbm9taWMgU3RhYmlsaXR5ICgke3kxOTM5LmVjb25vbWljfSUpLCBEZW1vY3JhdGljIFJlc2lsaWVuY2UgKCR7eTE5MzkuZGVtb2NyYXRpY30lKSwgYW5kIGNvbnRhaW5lZCBSZXNlbnRtZW50ICgke3kxOTM5LnJlc2VudG1lbnR9JSkgYXZlcnQgY29udGluZW50YWwgd2FyLmBcbiAgICAgICAgICAgIDogYEhpZ2ggUmV2aXNpb25pc3QgUmVzZW50bWVudCAoJHt5MTkzOS5yZXNlbnRtZW50fSUpIGNvbGxpZGVzIHdpdGggc3RyYWluZWQgaW5zdGl0dXRpb25zICgke3kxOTM5LmRlbW9jcmF0aWN9JSksIGJyaW5naW5nIEV1cm9wZSB0byB0aGUgYnJpbmsuYCxcbiAgICAgICAgdG9uZTogeTE5MzkucmVzZW50bWVudCA8PSA0MiA/ICdwb3NpdGl2ZScgOiB5MTkzOS5yZXNlbnRtZW50IDw9IDU4ID8gJ21peGVkJyA6ICduZWdhdGl2ZScsXG4gICAgICB9LFxuICAgIF07XG5cbiAgICBjb25zdCBoaXN0b3JpY2FsQ29tcGFyaXNvbiA9XG4gICAgICAnSGlzdG9yaWNhbGx5LCB0aGUgMTkxOSBUcmVhdHkgb2YgVmVyc2FpbGxlcyBpbXBvc2VkIEFydGljbGUgMjMxIHdhciBndWlsdCwgaGVhdnkgcmVwYXJhdGlvbnMsIFJoaW5lbGFuZCBkZW1pbGl0YXJpemF0aW9uLCBhbmQgaW1wZXJpYWwgbWFuZGF0ZXMgd2hpbGUgZXhjbHVkaW5nIGRlZmVhdGVkIHBvd2VycyBmcm9tIHRoZSBlYXJseSBMZWFndWVcdTIwMTRjb250cmlidXRpbmcgdG8gc2V2ZXJlIGludGVyd2FyIGluc3RhYmlsaXR5Lic7XG5cbiAgICByZXR1cm4ge1xuICAgICAgZ3JhZGUsXG4gICAgICB0aXRsZSxcbiAgICAgIHN1bW1hcnksXG4gICAgICBmaW5hbFNjb3JlOiBzY29yZSxcbiAgICAgIG1pbGVzdG9uZXMsXG4gICAgICBoaXN0b3JpY2FsQ29tcGFyaXNvbixcbiAgICB9O1xuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IFBsYXRmb3JtIHN0b3JhZ2UsIGF1dG8tc2F2ZSwgYW5kIHRvdWNoLWdhbWVwYWQgaGVscGVycyBmb3JcbiAqIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIFdyYXBzIGB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZWAgKHdpdGggYSBzYWZlIGBsb2NhbFN0b3JhZ2VgIGZhbGxiYWNrIGZvclxuICogbG9jYWwgcGxheXRlc3RzIGFuZCBzdGFuZGFsb25lIHByZXZpZXdzKSBhbmQgYHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkYFxuICogc28gZ2FtZXMgZG8gbm90IG5lZWQgdG8gcmUtaW1wbGVtZW50IHBlcnNpc3RlbmNlIHBsdW1iaW5nIG9yIHJlYWQgU0RLIGAuZC50c2BcbiAqIGZpbGVzIG9uIGV2ZXJ5IGJ1aWxkLlxuICovXG5cbi8qKiBBIHRvdWNoLWdhbWVwYWQgYnV0dG9uIHNwZWMgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCB0eXBlIEdhbWVwYWRCdXR0b24gPSB0cnVlIHwgc3RyaW5nIHwge2xhYmVsOiBzdHJpbmc7IGtleTogc3RyaW5nfTtcblxuLyoqIFRvdWNoLWdhbWVwYWQgY29udHJvbCBsYXlvdXQgbWF0Y2hpbmcgYHBpbGxvd2ZvcnQvZ2FtZXBhZC5kLnRzYC4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgR2FtZXBhZENvbnRyb2xzIHtcbiAgZHBhZD86IHRydWUgfCAnYXJyb3dzJyB8ICd3YXNkJztcbiAgYT86IEdhbWVwYWRCdXR0b247XG4gIGI/OiBHYW1lcGFkQnV0dG9uO1xuICB4PzogR2FtZXBhZEJ1dHRvbjtcbiAgeT86IEdhbWVwYWRCdXR0b247XG4gIGxvb2s/OiAoZHg6IG51bWJlciwgZHk6IG51bWJlcikgPT4gdm9pZDtcbiAgem9vbT86IHRydWU7XG59XG5cbi8qKiBPcHRpb25zIGZvciByZWdpc3RlckF1dG9TYXZlKCksIG1hdGNoaW5nIGBwaWxsb3dmb3J0L3N0b3JhZ2UuZC50c2AuICovXG5leHBvcnQgaW50ZXJmYWNlIEF1dG9TYXZlT3B0aW9ucyB7XG4gIC8qKiBQZXJpb2RpYyBzYXZlIGludGVydmFsIGluIG1zIChkZWZhdWx0IDEwMDAwLCBtaW4gMTAwMDsgMCBkaXNhYmxlcykuICovXG4gIGludGVydmFsTXM/OiBudW1iZXI7XG4gIC8qKiBXaGVuIHNldCwgcGVyc2lzdHMgdGhlIGNhbGxiYWNrJ3MgcmV0dXJuIHZhbHVlIHVuZGVyIHRoaXMgc2luZ2xlIGtleS4gKi9cbiAga2V5Pzogc3RyaW5nO1xufVxuXG4vKiogQ2FsbGJhY2sgcGFzc2VkIHRvIHJlZ2lzdGVyQXV0b1NhdmUoKS4gKi9cbmV4cG9ydCB0eXBlIEF1dG9TYXZlQ2FsbGJhY2sgPSAoXG4gIHJlYXNvbjogc3RyaW5nLFxuKSA9PlxuICB8IFJlY29yZDxzdHJpbmcsIHVua25vd24+XG4gIHwgdW5rbm93blxuICB8IHZvaWRcbiAgfCBQcm9taXNlPFJlY29yZDxzdHJpbmcsIHVua25vd24+IHwgdW5rbm93biB8IHZvaWQ+O1xuXG5pbnRlcmZhY2UgUGlsbG93Zm9ydFN0b3JhZ2Uge1xuICBnZXQ8VCA9IHVua25vd24+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU/OiBUKTogUHJvbWlzZTxUIHwgbnVsbD47XG4gIHNldDxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+O1xuICBkZWxldGUoa2V5OiBzdHJpbmcpOiBQcm9taXNlPHZvaWQ+O1xuICBvbkF1dG9TYXZlKGNhbGxiYWNrOiBBdXRvU2F2ZUNhbGxiYWNrLCBvcHRpb25zPzogQXV0b1NhdmVPcHRpb25zKTogKCkgPT4gdm9pZDtcbn1cblxuaW50ZXJmYWNlIFBpbGxvd2ZvcnRHbG9iYWwge1xuICBzdG9yYWdlPzogUGlsbG93Zm9ydFN0b3JhZ2U7XG4gIGdhbWVwYWQ/OiB7XG4gICAgc2V0Q29udHJvbHMoY29udHJvbHM6IEdhbWVwYWRDb250cm9scyB8IG51bGwpOiB2b2lkO1xuICB9O1xufVxuXG4vKipcbiAqIE1heCB0aW1lIChtcykgdG8gd2FpdCBmb3IgdGhlIHBhcmVudC1mcmFtZSBzdG9yYWdlIGJyaWRnZSBiZWZvcmUgZmFsbGluZyBiYWNrXG4gKiB0byBgbG9jYWxTdG9yYWdlYC4gUHJldmVudHMgMTVzIGZyZWV6ZXMgd2hlbiBhIGdhbWUgaXMgZW1iZWRkZWQgaW4gYW4gaWZyYW1lXG4gKiB3aXRob3V0IFBpbGxvd2ZvcnQncyBzdG9yYWdlIGhvc3QgKGUuZy4gWmlwbGluZSBTeFMgb3IgQ3Jvd2RQaXgpLlxuICovXG5jb25zdCBIT1NUX1NUT1JBR0VfVElNRU9VVF9NUyA9IDIwMDA7XG5cbi8qKiBTdG9yYWdlIGluc3RhbmNlcyB0aGF0IHRpbWVkIG91dCB3aXRoIG5vIGhvc3QgcmVzcG9uZGVyIChjaXJjdWl0IGJyZWFrZXIpLiAqL1xuY29uc3QgdGltZWRPdXRTdG9yYWdlcyA9IG5ldyBXZWFrU2V0PFBpbGxvd2ZvcnRTdG9yYWdlPigpO1xuXG5mdW5jdGlvbiBnZXRQaWxsb3dmb3J0KCk6IFBpbGxvd2ZvcnRHbG9iYWwgfCB1bmRlZmluZWQge1xuICByZXR1cm4gKGdsb2JhbFRoaXMgYXMge3BpbGxvd2ZvcnQ/OiBQaWxsb3dmb3J0R2xvYmFsfSkucGlsbG93Zm9ydDtcbn1cblxuZnVuY3Rpb24gY2FsbEhvc3RTdG9yYWdlPFQ+KFxuICBzdG9yYWdlOiBQaWxsb3dmb3J0U3RvcmFnZSxcbiAgZm46ICgpID0+IFByb21pc2U8VD4sXG4pOiBQcm9taXNlPFQ+IHtcbiAgaWYgKHRpbWVkT3V0U3RvcmFnZXMuaGFzKHN0b3JhZ2UpKSB7XG4gICAgcmV0dXJuIFByb21pc2UucmVqZWN0KG5ldyBFcnJvcignSG9zdCBzdG9yYWdlIHRpbWVkIG91dCcpKTtcbiAgfVxuICByZXR1cm4gbmV3IFByb21pc2U8VD4oKHJlc29sdmUsIHJlamVjdCkgPT4ge1xuICAgIGxldCBzZXR0bGVkID0gZmFsc2U7XG4gICAgY29uc3QgdGltZXIgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgIGlmIChzZXR0bGVkKSByZXR1cm47XG4gICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgIHRpbWVkT3V0U3RvcmFnZXMuYWRkKHN0b3JhZ2UpO1xuICAgICAgY29uc29sZS53YXJuKFxuICAgICAgICAnW3dlYi1raXRdIGhvc3Qgc3RvcmFnZSB0aW1lZCBvdXQ7IGZhbGxpbmcgYmFjayB0byBsb2NhbFN0b3JhZ2UgZm9yIHRoaXMgc2Vzc2lvbi4nLFxuICAgICAgKTtcbiAgICAgIHJlamVjdChuZXcgRXJyb3IoJ0hvc3Qgc3RvcmFnZSB0aW1lZCBvdXQnKSk7XG4gICAgfSwgSE9TVF9TVE9SQUdFX1RJTUVPVVRfTVMpO1xuXG4gICAgUHJvbWlzZS5yZXNvbHZlKClcbiAgICAgIC50aGVuKGZuKVxuICAgICAgLnRoZW4oXG4gICAgICAgICh2YWx1ZSkgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlc29sdmUodmFsdWUpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICAgKGVycikgPT4ge1xuICAgICAgICAgIGNsZWFyVGltZW91dCh0aW1lcik7XG4gICAgICAgICAgaWYgKCFzZXR0bGVkKSB7XG4gICAgICAgICAgICBzZXR0bGVkID0gdHJ1ZTtcbiAgICAgICAgICAgIHJlamVjdChlcnIpO1xuICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICAgICk7XG4gIH0pO1xufVxuXG5mdW5jdGlvbiByZWFkTG9jYWxTdG9yYWdlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBUIHtcbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8uZ2V0SXRlbShrZXkpO1xuICAgIGlmIChyYXcgPT09IG51bGwgfHwgcmF3ID09PSB1bmRlZmluZWQpIHJldHVybiBkZWZhdWx0VmFsdWU7XG4gICAgcmV0dXJuIEpTT04ucGFyc2UocmF3KSBhcyBUO1xuICB9IGNhdGNoIHtcbiAgICByZXR1cm4gZGVmYXVsdFZhbHVlO1xuICB9XG59XG5cbmZ1bmN0aW9uIHdyaXRlTG9jYWxTdG9yYWdlKGtleTogc3RyaW5nLCB2YWx1ZTogdW5rbm93bik6IHZvaWQge1xuICB0cnkge1xuICAgIGlmICh2YWx1ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCBzZXJpYWxpemVkID0gSlNPTi5zdHJpbmdpZnkodmFsdWUpO1xuICAgIGlmIChzZXJpYWxpemVkICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGdsb2JhbFRoaXMubG9jYWxTdG9yYWdlPy5zZXRJdGVtKGtleSwgc2VyaWFsaXplZCk7XG4gICAgfVxuICB9IGNhdGNoIHtcbiAgICAvLyBPcGFxdWUgYmxvYjogaWZyYW1lcyBhbmQgcXVvdGEgZXJyb3JzIHRocm93OyBpZ25vcmUgc2FmZWx5LlxuICB9XG59XG5cbi8qKlxuICogUmVhZHMgcGVyc2lzdGVkIEpTT04gZm9yIGBrZXlgLCBmYWxsaW5nIGJhY2sgdG8gYGxvY2FsU3RvcmFnZWAgYW5kIHRoZW5cbiAqIGBkZWZhdWx0VmFsdWVgIHdoZW4gbWlzc2luZyBvciB1bnJlYWRhYmxlLlxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFN0YXRlPFQ+KGtleTogc3RyaW5nLCBkZWZhdWx0VmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LmdldCkge1xuICAgIHRyeSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IGF3YWl0IGNhbGxIb3N0U3RvcmFnZShzdG9yYWdlLCAoKSA9PlxuICAgICAgICBzdG9yYWdlLmdldDxUPihrZXksIGRlZmF1bHRWYWx1ZSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHZhbHVlID09PSBudWxsIHx8IHZhbHVlID09PSB1bmRlZmluZWQgPyBkZWZhdWx0VmFsdWUgOiB2YWx1ZTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHJldHVybiByZWFkTG9jYWxTdG9yYWdlKGtleSwgZGVmYXVsdFZhbHVlKTtcbn1cblxuLyoqXG4gKiBQZXJzaXN0cyBKU09OLXNlcmlhbGl6YWJsZSBgdmFsdWVgIHVuZGVyIGBrZXlgIHZpYSBwbGF0Zm9ybSBzdG9yYWdlLCBmYWxsaW5nXG4gKiBiYWNrIHRvIGBsb2NhbFN0b3JhZ2VgLiBOZXZlciB0aHJvd3Mgb24gc3RvcmFnZSB1bmF2YWlsYWJpbGl0eS5cbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHNhdmVTdGF0ZTxUPihrZXk6IHN0cmluZywgdmFsdWU6IFQpOiBQcm9taXNlPFQ+IHtcbiAgY29uc3Qgc3RvcmFnZSA9IGdldFBpbGxvd2ZvcnQoKT8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/LnNldCkge1xuICAgIHRyeSB7XG4gICAgICByZXR1cm4gYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2Uuc2V0KGtleSwgdmFsdWUpKTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEZhbGwgdGhyb3VnaCB0byBsb2NhbFN0b3JhZ2UgZmFsbGJhY2suXG4gICAgfVxuICB9XG4gIHdyaXRlTG9jYWxTdG9yYWdlKGtleSwgdmFsdWUpO1xuICByZXR1cm4gdmFsdWU7XG59XG5cbi8qKiBEZWxldGVzIGBrZXlgIGZyb20gcGxhdGZvcm0gc3RvcmFnZSAob3IgYGxvY2FsU3RvcmFnZWAgZmFsbGJhY2spLiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGRlbGV0ZVN0YXRlKGtleTogc3RyaW5nKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5kZWxldGUpIHtcbiAgICB0cnkge1xuICAgICAgYXdhaXQgY2FsbEhvc3RTdG9yYWdlKHN0b3JhZ2UsICgpID0+IHN0b3JhZ2UuZGVsZXRlKGtleSkpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoIHRvIGxvY2FsU3RvcmFnZSBmYWxsYmFjay5cbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBnbG9iYWxUaGlzLmxvY2FsU3RvcmFnZT8ucmVtb3ZlSXRlbShrZXkpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gb3BhcXVlIGlmcmFtZXMuXG4gIH1cbn1cblxuZnVuY3Rpb24gbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShcbiAgZGF0YTogdW5rbm93bixcbiAgb3B0aW9uczogQXV0b1NhdmVPcHRpb25zLFxuKTogdm9pZCB7XG4gIGlmIChkYXRhID09PSB1bmRlZmluZWQgfHwgZGF0YSA9PT0gbnVsbCkgcmV0dXJuO1xuICBpZiAob3B0aW9ucy5rZXkpIHtcbiAgICB3cml0ZUxvY2FsU3RvcmFnZShvcHRpb25zLmtleSwgZGF0YSk7XG4gIH0gZWxzZSBpZiAodHlwZW9mIGRhdGEgPT09ICdvYmplY3QnICYmICFBcnJheS5pc0FycmF5KGRhdGEpKSB7XG4gICAgZm9yIChjb25zdCBbaywgdl0gb2YgT2JqZWN0LmVudHJpZXMoZGF0YSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPikpIHtcbiAgICAgIGlmICh2ICE9PSB1bmRlZmluZWQpIHdyaXRlTG9jYWxTdG9yYWdlKGssIHYpO1xuICAgIH1cbiAgfVxufVxuXG5hc3luYyBmdW5jdGlvbiBwZXJzaXN0QXV0b1NhdmVSZXN1bHQoXG4gIGRhdGE6IHVua25vd24sXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyxcbik6IFByb21pc2U8dm9pZD4ge1xuICBpZiAoZGF0YSA9PT0gdW5kZWZpbmVkIHx8IGRhdGEgPT09IG51bGwpIHJldHVybjtcbiAgaWYgKG9wdGlvbnMua2V5KSB7XG4gICAgYXdhaXQgc2F2ZVN0YXRlKG9wdGlvbnMua2V5LCBkYXRhKTtcbiAgfSBlbHNlIGlmICh0eXBlb2YgZGF0YSA9PT0gJ29iamVjdCcgJiYgIUFycmF5LmlzQXJyYXkoZGF0YSkpIHtcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIE9iamVjdC5lbnRyaWVzKGRhdGEgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj4pXG4gICAgICAgIC5maWx0ZXIoKFssIHZdKSA9PiB2ICE9PSB1bmRlZmluZWQpXG4gICAgICAgIC5tYXAoKFtrLCB2XSkgPT4gc2F2ZVN0YXRlKGssIHYpKSxcbiAgICApO1xuICB9XG59XG5cbi8qKlxuICogUmVnaXN0ZXJzIGFuIGF1dG8tc2F2ZSBjYWxsYmFjayB1c2luZyBgcGlsbG93Zm9ydC5zdG9yYWdlLm9uQXV0b1NhdmVgIHdoZW5cbiAqIGF2YWlsYWJsZSwgb3IgZmFsbHMgYmFjayB0byBgdmlzaWJpbGl0eWNoYW5nZWAsIGBwYWdlaGlkZWAsIGFuZCBhIHBlcmlvZGljXG4gKiB0aW1lciB3cml0aW5nIHRocm91Z2ggYHNhdmVTdGF0ZWAuIFJldHVybnMgYHVuc3Vic2NyaWJlKClgLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0ZXJBdXRvU2F2ZShcbiAgY2FsbGJhY2s6IEF1dG9TYXZlQ2FsbGJhY2ssXG4gIG9wdGlvbnM6IEF1dG9TYXZlT3B0aW9ucyA9IHt9LFxuKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSBnZXRQaWxsb3dmb3J0KCk/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlPy5vbkF1dG9TYXZlICYmICF0aW1lZE91dFN0b3JhZ2VzLmhhcyhzdG9yYWdlKSkge1xuICAgIHJldHVybiBzdG9yYWdlLm9uQXV0b1NhdmUoYXN5bmMgKHJlYXNvbikgPT4ge1xuICAgICAgY29uc3QgZGF0YSA9IGF3YWl0IGNhbGxiYWNrKHJlYXNvbik7XG4gICAgICBpZiAodGltZWRPdXRTdG9yYWdlcy5oYXMoc3RvcmFnZSkpIHtcbiAgICAgICAgYXdhaXQgcGVyc2lzdEF1dG9TYXZlUmVzdWx0KGRhdGEsIG9wdGlvbnMpO1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgICAgfVxuICAgICAgLy8gTWlycm9yIHRvIGxvY2FsU3RvcmFnZSAoY2F1Z2h0IG5vLW9wIGluIHJlYWwgUGlsbG93Zm9ydCBnYW1lIGlmcmFtZXMpXG4gICAgICAvLyBzbyBob3N0bGVzcyBpZnJhbWVzIHN0aWxsIHBlcnNpc3QgaWYgbm8gZWFybGllciByZWFkIHRpbWVkIG91dCwgd2hpbGVcbiAgICAgIC8vIHJldHVybmluZyBgZGF0YWAgcHJlc2VydmVzIHN0b3JhZ2UuanMncyBzZXRCYXRjaCArIGZsdXNoSW1tZWRpYXRlLlxuICAgICAgbWlycm9yQXV0b1NhdmVUb0xvY2FsU3RvcmFnZShkYXRhLCBvcHRpb25zKTtcbiAgICAgIHJldHVybiBkYXRhO1xuICAgIH0sIG9wdGlvbnMpO1xuICB9XG5cbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGNvbnN0IHJ1biA9IGFzeW5jIChyZWFzb246IHN0cmluZykgPT4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBjb25zdCBkYXRhID0gYXdhaXQgY2FsbGJhY2socmVhc29uKTtcbiAgICAgIGF3YWl0IHBlcnNpc3RBdXRvU2F2ZVJlc3VsdChkYXRhLCBvcHRpb25zKTtcbiAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgY29uc29sZS5lcnJvcignW3dlYi1raXRdIGF1dG8tc2F2ZTonLCBlcnJvcik7XG4gICAgfVxuICB9O1xuXG4gIGNvbnN0IGFib3J0ID0gbmV3IEFib3J0Q29udHJvbGxlcigpO1xuICBjb25zdCBsaXN0ZW5lck9wdHMgPSB7c2lnbmFsOiBhYm9ydC5zaWduYWx9O1xuICBjb25zdCBkb2MgPSAoZ2xvYmFsVGhpcyBhcyB7ZG9jdW1lbnQ/OiBEb2N1bWVudH0pLmRvY3VtZW50O1xuICBjb25zdCB3aW4gPSAoZ2xvYmFsVGhpcyBhcyB7d2luZG93PzogV2luZG93fSkud2luZG93O1xuICBkb2M/LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgJ3Zpc2liaWxpdHljaGFuZ2UnLFxuICAgICgpID0+IHtcbiAgICAgIGlmIChkb2M/LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ2hpZGRlbicpIHZvaWQgcnVuKCd2aXNpYmlsaXR5Y2hhbmdlJyk7XG4gICAgfSxcbiAgICBsaXN0ZW5lck9wdHMsXG4gICk7XG4gIHdpbj8uYWRkRXZlbnRMaXN0ZW5lcigncGFnZWhpZGUnLCAoKSA9PiB2b2lkIHJ1bigncGFnZWhpZGUnKSwgbGlzdGVuZXJPcHRzKTtcblxuICBjb25zdCByYXdJbnRlcnZhbCA9IG9wdGlvbnMuaW50ZXJ2YWxNcyA/PyAxMDAwMDtcbiAgbGV0IHRpbWVyOiBSZXR1cm5UeXBlPHR5cGVvZiBzZXRJbnRlcnZhbD4gfCBudWxsID0gbnVsbDtcbiAgaWYgKE51bWJlci5pc0Zpbml0ZShyYXdJbnRlcnZhbCkgJiYgcmF3SW50ZXJ2YWwgPiAwKSB7XG4gICAgY29uc3QgY2xhbXBlZE1zID0gTWF0aC5tYXgoMTAwMCwgcmF3SW50ZXJ2YWwpO1xuICAgIHRpbWVyID0gc2V0SW50ZXJ2YWwoKCkgPT4gdm9pZCBydW4oJ2ludGVydmFsJyksIGNsYW1wZWRNcyk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICBhYm9ydC5hYm9ydCgpO1xuICAgIGlmICh0aW1lciAhPT0gbnVsbCkgY2xlYXJJbnRlcnZhbCh0aW1lcik7XG4gIH07XG59XG5cbi8qKlxuICogU2hvd3Mgb3IgdXBkYXRlcyB0b3VjaCBjb250cm9scyBvbiBwaG9uZXMsIG9yIGhpZGVzIHRoZW0gd2hlbiBgbnVsbGAuXG4gKiBTYWZlIG5vLW9wIHdoZW4gdGhlIHRvdWNoLWdhbWVwYWQgc2NyaXB0IGlzIG5vdCBsb2FkZWQuXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBzZXRUb3VjaENvbnRyb2xzKGNvbnRyb2xzOiBHYW1lcGFkQ29udHJvbHMgfCBudWxsKTogdm9pZCB7XG4gIHRyeSB7XG4gICAgKFxuICAgICAgZ2xvYmFsVGhpcyBhcyB7cGlsbG93Zm9ydD86IFBpbGxvd2ZvcnRHbG9iYWx9XG4gICAgKS5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBpZiB0b3VjaC1nYW1lcGFkIGhvc3Qgc2NyaXB0IGlzIHVuYXZhaWxhYmxlLlxuICB9XG59XG4iLCAiLyoqXG4gKiBAZmlsZW92ZXJ2aWV3IEVuZ2luZS1hZ25vc3RpYyBXZWIgQXVkaW8gcGx1bWJpbmcgZm9yIFBpbGxvd2ZvcnQgV2ViIGdhbWVzLlxuICpcbiAqIEhhbmRsZXMgZmlyc3QtZ2VzdHVyZSBBdWRpb0NvbnRleHQgdW5sb2NrLCBpZnJhbWUtc2FmZSBgZmV0Y2goc3RyaW5nKWAgYXVkaW9cbiAqIGxvYWRpbmcsIGxvb3BpbmcgQkdNIHdpdGggY3Jvc3NmYWRlL3N0b3AsIHJhdGUtbGltaXRlZCBvbmUtc2hvdCBTRlgsIHZvbHVtZVxuICogYnVzZXMsIGFuZCBvcHRpb25hbCBtdXRlIHBlcnNpc3RlbmNlLiBDb250YWlucyBubyBwcmVzZXQgc291bmRzOyBleHBvc2VzXG4gKiBgY29udGV4dGAgYW5kIGBzZnhHYWluYC9gYmdtR2FpbmAgc28gZ2FtZXMgd2l0aCBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocyBjYW5cbiAqIGNvbm5lY3QgaW50byB0aGUgc2FtZSB1bmxvY2tlZCwgbXV0ZS1hd2FyZSBidXMuXG4gKi9cblxuaW1wb3J0IHtsb2FkU3RhdGUsIHNhdmVTdGF0ZX0gZnJvbSAnQHBpbGxvd2ZvcnQvd2ViLWtpdC9wbGF0Zm9ybSc7XG5cbi8qKiBPcHRpb25zIGZvciBjcmVhdGVBdWRpbygpLiAqL1xuZXhwb3J0IGludGVyZmFjZSBBdWRpb09wdGlvbnMge1xuICAvKiogSW5pdGlhbCBCR00gYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuNS4gKi9cbiAgYmdtVm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBTRlggYnVzIGdhaW4gaW4gWzAsIDFdLiBEZWZhdWx0IDAuOC4gKi9cbiAgc2Z4Vm9sdW1lPzogbnVtYmVyO1xuICAvKiogSW5pdGlhbCBtdXRlIHN0YXRlIChvdmVycmlkZGVuIGlmIGBtdXRlU3RvcmFnZUtleWAgaGFzIGEgc2F2ZWQgdmFsdWUpLiAqL1xuICBtdXRlZD86IGJvb2xlYW47XG4gIC8qKiBXaGVuIHNldCwgbG9hZHMgYW5kIHBlcnNpc3RzIHRoZSBtdXRlIGJvb2xlYW4gdW5kZXIgdGhpcyBzdG9yYWdlIGtleS4gKi9cbiAgbXV0ZVN0b3JhZ2VLZXk/OiBzdHJpbmc7XG4gIC8qKiBEZWZhdWx0IG1pbmltdW0gbXMgYmV0d2VlbiBpZGVudGljYWwgU0ZYIHBsYXlzLiBEZWZhdWx0IDQwLiAqL1xuICBkZWZhdWx0U2Z4TWluR2FwTXM/OiBudW1iZXI7XG4gIC8qKiBUZXN0IGhvb2sgZm9yIHN1cHBseWluZyBhIGZha2UgQXVkaW9Db250ZXh0LiAqL1xuICBjcmVhdGVDb250ZXh0PzogKCkgPT4gQXVkaW9Db250ZXh0O1xuICAvKiogVGVzdCBob29rIGZvciB0aGUgbW9ub3RvbmljIGNsb2NrIChtcykuIERlZmF1bHRzIHRvIGBwZXJmb3JtYW5jZS5ub3dgLiAqL1xuICBub3c/OiAoKSA9PiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5QmdtKCkuICovXG5leHBvcnQgaW50ZXJmYWNlIEJnbVBsYXlPcHRpb25zIHtcbiAgbG9vcD86IGJvb2xlYW47XG4gIC8qKiBQZXItdHJhY2sgZ2FpbiBtdWx0aXBsaWVyIGluIFswLCAxXS4gRGVmYXVsdCAxLiAqL1xuICB2b2x1bWU/OiBudW1iZXI7XG4gIC8qKiBPcHRpb25hbCBmYWRlLWluL291dCBkdXJhdGlvbiBpbiBtcy4gRGVmYXVsdCAwLiAqL1xuICBmYWRlTXM/OiBudW1iZXI7XG59XG5cbi8qKiBPcHRpb25zIGZvciBwbGF5U2Z4KCkuICovXG5leHBvcnQgaW50ZXJmYWNlIFNmeFBsYXlPcHRpb25zIHtcbiAgLyoqIFBlci1wbGF5IGdhaW4gbXVsdGlwbGllciBpbiBbMCwgMV0uIERlZmF1bHQgMS4gKi9cbiAgdm9sdW1lPzogbnVtYmVyO1xuICAvKiogQmFzZSBwbGF5YmFjayByYXRlLiBEZWZhdWx0IDEuICovXG4gIHJhdGU/OiBudW1iZXI7XG4gIC8qKiBSYW5kb20gXHUwMEIxIHBsYXliYWNrIHJhdGUgc3ByZWFkIChlLmcuIDAuMDggXHUyMTkyIFtyYXRlLTAuMDgsIHJhdGUrMC4wOF0pLiAqL1xuICBqaXR0ZXI/OiBudW1iZXI7XG4gIC8qKiBNaW5pbXVtIG1zIGJldHdlZW4gcGxheXMgb2YgdGhlIHNhbWUga2V5LiBEZWZhdWx0cyB0byBgZGVmYXVsdFNmeE1pbkdhcE1zYC4gKi9cbiAgbWluR2FwTXM/OiBudW1iZXI7XG59XG5cbi8qKiBIYW5kbGUgcmV0dXJuZWQgYnkgY3JlYXRlQXVkaW8oKS4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgQXVkaW9NYW5hZ2VyIHtcbiAgLyoqIFVubG9ja2VkIEF1ZGlvQ29udGV4dCAobnVsbCBiZWZvcmUgZmlyc3QgdW5sb2NrIG9yIHdoZW4gdW5zdXBwb3J0ZWQpLiAqL1xuICByZWFkb25seSBjb250ZXh0OiBBdWRpb0NvbnRleHQgfCBudWxsO1xuICAvKiogQkdNIGdhaW4gYnVzIGZvciBjdXN0b20gcm91dGluZy4gKi9cbiAgcmVhZG9ubHkgYmdtR2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogU0ZYIGdhaW4gYnVzIGZvciBjdXN0b20gV2ViIEF1ZGlvIHN5bnRocy4gKi9cbiAgcmVhZG9ubHkgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsO1xuICAvKiogTGF6aWx5IGNyZWF0ZXMgYW5kIHJlc3VtZXMgdGhlIEF1ZGlvQ29udGV4dDsgc2FmZSB0byBjYWxsIHJlcGVhdGVkbHkuICovXG4gIHVubG9jaygpOiBQcm9taXNlPHZvaWQ+O1xuICAvKiogUHJlbG9hZHMgbmFtZWQgYXVkaW8gVVJMcyBpbiBwYXJhbGxlbDsgbmV2ZXIgcmVqZWN0cyBvbiBtaXNzaW5nIGZpbGVzLiAqL1xuICBsb2FkKFxuICAgIHRyYWNrczogUmVjb3JkPHN0cmluZywgc3RyaW5nIHwgVVJMPixcbiAgKTogUHJvbWlzZTx7bG9hZGVkOiBzdHJpbmdbXTsgZmFpbGVkOiBzdHJpbmdbXX0+O1xuICAvKiogUGxheXMgYSBwcmVsb2FkZWQga2V5IG9yIFVSTCBhcyBsb29waW5nIEJHTS4gKi9cbiAgcGxheUJnbShrZXlPclVybDogc3RyaW5nLCBvcHRpb25zPzogQmdtUGxheU9wdGlvbnMpOiB2b2lkO1xuICAvKiogU3RvcHMgYWN0aXZlIEJHTSAod2l0aCBvcHRpb25hbCBmYWRlLW91dCBpbiBtcykuICovXG4gIHN0b3BCZ20oZmFkZU1zPzogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFBsYXlzIGEgcHJlbG9hZGVkIGtleSBvciBVUkwgYXMgYSBvbmUtc2hvdCBTRlguICovXG4gIHBsYXlTZngoa2V5T3JVcmw6IHN0cmluZywgb3B0aW9ucz86IFNmeFBsYXlPcHRpb25zKTogdm9pZDtcbiAgc2V0TXV0ZWQobXV0ZWQ6IGJvb2xlYW4pOiB2b2lkO1xuICB0b2dnbGVNdXRlKCk6IGJvb2xlYW47XG4gIGlzTXV0ZWQoKTogYm9vbGVhbjtcbiAgc2V0QmdtVm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgc2V0U2Z4Vm9sdW1lKHZvbHVtZTogbnVtYmVyKTogdm9pZDtcbiAgLyoqIFN0b3BzIGF1ZGlvLCByZW1vdmVzIGdlc3R1cmUgbGlzdGVuZXJzLCBhbmQgY2xvc2VzIHRoZSBBdWRpb0NvbnRleHQuICovXG4gIGRpc3Bvc2UoKTogdm9pZDtcbn1cblxuZnVuY3Rpb24gY2xhbXAwMSh2OiBudW1iZXIpOiBudW1iZXIge1xuICByZXR1cm4gTnVtYmVyLmlzRmluaXRlKHYpID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgdikpIDogMDtcbn1cblxuYXN5bmMgZnVuY3Rpb24gcmVhZFNhdmVkTXV0ZShrZXk6IHN0cmluZyk6IFByb21pc2U8Ym9vbGVhbiB8IG51bGw+IHtcbiAgY29uc3QgdmFsID0gYXdhaXQgbG9hZFN0YXRlPGJvb2xlYW4gfCBudWxsPihrZXksIG51bGwpO1xuICByZXR1cm4gdHlwZW9mIHZhbCA9PT0gJ2Jvb2xlYW4nID8gdmFsIDogbnVsbDtcbn1cblxuZnVuY3Rpb24gd3JpdGVTYXZlZE11dGUoa2V5OiBzdHJpbmcsIG11dGVkOiBib29sZWFuKTogdm9pZCB7XG4gIHZvaWQgc2F2ZVN0YXRlKGtleSwgbXV0ZWQpO1xufVxuXG4vKiogQ3JlYXRlcyBhbiBlbmdpbmUtYWdub3N0aWMgV2ViIEF1ZGlvIG1hbmFnZXIgd2l0aCBhdXRvbWF0aWMgZ2VzdHVyZSB1bmxvY2suICovXG5leHBvcnQgZnVuY3Rpb24gY3JlYXRlQXVkaW8ob3B0aW9uczogQXVkaW9PcHRpb25zID0ge30pOiBBdWRpb01hbmFnZXIge1xuICBsZXQgYmdtVm9sdW1lID0gY2xhbXAwMShvcHRpb25zLmJnbVZvbHVtZSA/PyAwLjUpO1xuICBsZXQgc2Z4Vm9sdW1lID0gY2xhbXAwMShvcHRpb25zLnNmeFZvbHVtZSA/PyAwLjgpO1xuICBsZXQgbXV0ZWQgPSBCb29sZWFuKG9wdGlvbnMubXV0ZWQgPz8gZmFsc2UpO1xuICBjb25zdCBtdXRlU3RvcmFnZUtleSA9IG9wdGlvbnMubXV0ZVN0b3JhZ2VLZXk7XG4gIGNvbnN0IGRlZmF1bHRTZnhNaW5HYXBNcyA9IE1hdGgubWF4KDAsIG9wdGlvbnMuZGVmYXVsdFNmeE1pbkdhcE1zID8/IDQwKTtcbiAgY29uc3Qgbm93ID0gb3B0aW9ucy5ub3cgPz8gKCgpID0+IHBlcmZvcm1hbmNlLm5vdygpKTtcblxuICBsZXQgY3R4OiBBdWRpb0NvbnRleHQgfCBudWxsID0gbnVsbDtcbiAgbGV0IG1hc3RlckdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIGxldCBiZ21HYWluOiBHYWluTm9kZSB8IG51bGwgPSBudWxsO1xuICBsZXQgc2Z4R2FpbjogR2Fpbk5vZGUgfCBudWxsID0gbnVsbDtcbiAgbGV0IGRpc3Bvc2VkID0gZmFsc2U7XG4gIGxldCBtdXRlRXhwbGljaXRseVNldCA9IGZhbHNlO1xuXG4gIGNvbnN0IHJhd0J5dGVzID0gbmV3IE1hcDxzdHJpbmcsIEFycmF5QnVmZmVyPigpO1xuICBjb25zdCBkZWNvZGVkID0gbmV3IE1hcDxzdHJpbmcsIEF1ZGlvQnVmZmVyPigpO1xuICBjb25zdCBwZW5kaW5nTG9hZHMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTx2b2lkPj4oKTtcbiAgY29uc3QgcmVnaXN0ZXJlZEtleXMgPSBuZXcgU2V0PHN0cmluZz4oKTtcbiAgY29uc3QgcGVuZGluZ0RlY29kZXMgPSBuZXcgTWFwPHN0cmluZywgUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+PigpO1xuICBjb25zdCBsYXN0U2Z4QXQgPSBuZXcgTWFwPHN0cmluZywgbnVtYmVyPigpO1xuXG4gIGxldCBjdXJyZW50QmdtOiB7XG4gICAga2V5OiBzdHJpbmc7XG4gICAgc291cmNlOiBBdWRpb0J1ZmZlclNvdXJjZU5vZGU7XG4gICAgZ2FpbjogR2Fpbk5vZGU7XG4gIH0gfCBudWxsID0gbnVsbDtcbiAgbGV0IHBlbmRpbmdCZ206IHtrZXk6IHN0cmluZzsgb3B0czogQmdtUGxheU9wdGlvbnN9IHwgbnVsbCA9IG51bGw7XG4gIGxldCBsb2FkaW5nQmdtS2V5OiBzdHJpbmcgfCBudWxsID0gbnVsbDtcbiAgbGV0IGJnbUdlbmVyYXRpb24gPSAwO1xuXG4gIGlmIChtdXRlU3RvcmFnZUtleSkge1xuICAgIHZvaWQgcmVhZFNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSkudGhlbigoc2F2ZWQpID0+IHtcbiAgICAgIGlmICghZGlzcG9zZWQgJiYgIW11dGVFeHBsaWNpdGx5U2V0ICYmIHNhdmVkICE9PSBudWxsKSB7XG4gICAgICAgIG11dGVkID0gc2F2ZWQ7XG4gICAgICAgIHN5bmNHYWlucygpO1xuICAgICAgfVxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gc3luY0dhaW5zKCk6IHZvaWQge1xuICAgIGlmIChtYXN0ZXJHYWluKSBtYXN0ZXJHYWluLmdhaW4udmFsdWUgPSBtdXRlZCA/IDAgOiAxO1xuICAgIGlmIChiZ21HYWluKSBiZ21HYWluLmdhaW4udmFsdWUgPSBiZ21Wb2x1bWU7XG4gICAgaWYgKHNmeEdhaW4pIHNmeEdhaW4uZ2Fpbi52YWx1ZSA9IHNmeFZvbHVtZTtcbiAgfVxuXG4gIGZ1bmN0aW9uIGVuc3VyZUNvbnRleHQoKTogQXVkaW9Db250ZXh0IHwgbnVsbCB7XG4gICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICBpZiAoY3R4KSByZXR1cm4gY3R4O1xuICAgIGNvbnN0IGN0b3IgPVxuICAgICAgb3B0aW9ucy5jcmVhdGVDb250ZXh0ID8/XG4gICAgICAoKCkgPT4ge1xuICAgICAgICBjb25zdCBBdWRpb0N0eCA9XG4gICAgICAgICAgZ2xvYmFsVGhpcy5BdWRpb0NvbnRleHQgPz9cbiAgICAgICAgICAoZ2xvYmFsVGhpcyBhcyB7d2Via2l0QXVkaW9Db250ZXh0PzogdHlwZW9mIEF1ZGlvQ29udGV4dH0pXG4gICAgICAgICAgICAud2Via2l0QXVkaW9Db250ZXh0O1xuICAgICAgICBpZiAoIUF1ZGlvQ3R4KSB0aHJvdyBuZXcgRXJyb3IoJ0F1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZScpO1xuICAgICAgICByZXR1cm4gbmV3IEF1ZGlvQ3R4KCk7XG4gICAgICB9KTtcbiAgICB0cnkge1xuICAgICAgY3R4ID0gY3RvcigpO1xuICAgICAgbWFzdGVyR2FpbiA9IGN0eC5jcmVhdGVHYWluKCk7XG4gICAgICBiZ21HYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIHNmeEdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgYmdtR2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgc2Z4R2Fpbi5jb25uZWN0KG1hc3RlckdhaW4pO1xuICAgICAgbWFzdGVyR2Fpbi5jb25uZWN0KGN0eC5kZXN0aW5hdGlvbik7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICAgIHJldHVybiBjdHg7XG4gICAgfSBjYXRjaCB7XG4gICAgICBjdHggPSBudWxsO1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gZmV0Y2hCeXRlcyh1cmw6IHN0cmluZyB8IFVSTCk6IFByb21pc2U8QXJyYXlCdWZmZXIgfCBudWxsPiB7XG4gICAgdHJ5IHtcbiAgICAgIC8vIFBsYWluIHN0cmluZyBmZXRjaCgpIHdvcmtzIGluc2lkZSB0aGUgYmxvYjogcHJldmlldyBpZnJhbWUgYnJpZGdlLlxuICAgICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goU3RyaW5nKHVybCkpO1xuICAgICAgaWYgKCFyZXMub2spIHJldHVybiBudWxsO1xuICAgICAgcmV0dXJuIGF3YWl0IHJlcy5hcnJheUJ1ZmZlcigpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgcmV0dXJuIG51bGw7XG4gICAgfVxuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gcmVzb2x2ZUJ1ZmZlcihrZXlPclVybDogc3RyaW5nKTogUHJvbWlzZTxBdWRpb0J1ZmZlciB8IG51bGw+IHtcbiAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgIGNvbnN0IGNhY2hlZCA9IGRlY29kZWQuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoY2FjaGVkKSByZXR1cm4gY2FjaGVkO1xuICAgIGNvbnN0IGluZmxpZ2h0ID0gcGVuZGluZ0RlY29kZXMuZ2V0KGtleU9yVXJsKTtcbiAgICBpZiAoaW5mbGlnaHQpIHJldHVybiBpbmZsaWdodDtcblxuICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgcGVuZGluZ0xvYWQgPSBwZW5kaW5nTG9hZHMuZ2V0KGtleU9yVXJsKTtcbiAgICAgICAgaWYgKHBlbmRpbmdMb2FkKSB7XG4gICAgICAgICAgYXdhaXQgcGVuZGluZ0xvYWQ7XG4gICAgICAgICAgaWYgKGRpc3Bvc2VkKSByZXR1cm4gbnVsbDtcbiAgICAgICAgICBjb25zdCBhZnRlckxvYWQgPSBkZWNvZGVkLmdldChrZXlPclVybCk7XG4gICAgICAgICAgaWYgKGFmdGVyTG9hZCkgcmV0dXJuIGFmdGVyTG9hZDtcbiAgICAgICAgfVxuICAgICAgICBjb25zdCBhdWRpb0N0eCA9IGVuc3VyZUNvbnRleHQoKTtcbiAgICAgICAgaWYgKCFhdWRpb0N0eCkgcmV0dXJuIG51bGw7XG4gICAgICAgIGxldCBieXRlcyA9IHJhd0J5dGVzLmdldChrZXlPclVybCk7XG4gICAgICAgIGlmICghYnl0ZXMpIHtcbiAgICAgICAgICBpZiAocmVnaXN0ZXJlZEtleXMuaGFzKGtleU9yVXJsKSkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgY29uc3QgZmV0Y2hlZCA9IGF3YWl0IGZldGNoQnl0ZXMoa2V5T3JVcmwpO1xuICAgICAgICAgIGlmICghZmV0Y2hlZCB8fCBkaXNwb3NlZCkgcmV0dXJuIG51bGw7XG4gICAgICAgICAgYnl0ZXMgPSBmZXRjaGVkO1xuICAgICAgICB9XG4gICAgICAgIC8vIFNsaWNlIHNvIGRlY29kZUF1ZGlvRGF0YSBkZXRhY2hpbmcgdGhlIGJ1ZmZlciBkb2VzIG5vdCBjb3JydXB0IGNhY2hlLlxuICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBhdWRpb0N0eC5kZWNvZGVBdWRpb0RhdGEoYnl0ZXMuc2xpY2UoMCkpO1xuICAgICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiBudWxsO1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICBkZWNvZGVkLnNldChrZXlPclVybCwgYnVmKTtcbiAgICAgICAgcmV0dXJuIGJ1ZjtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByYXdCeXRlcy5kZWxldGUoa2V5T3JVcmwpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIHBlbmRpbmdEZWNvZGVzLmRlbGV0ZShrZXlPclVybCk7XG4gICAgICB9XG4gICAgfSkoKTtcbiAgICBwZW5kaW5nRGVjb2Rlcy5zZXQoa2V5T3JVcmwsIHRhc2spO1xuICAgIHJldHVybiB0YXNrO1xuICB9XG5cbiAgZnVuY3Rpb24gc3RvcEJnbShmYWRlTXMgPSAwKTogdm9pZCB7XG4gICAgYmdtR2VuZXJhdGlvbisrO1xuICAgIHBlbmRpbmdCZ20gPSBudWxsO1xuICAgIGxvYWRpbmdCZ21LZXkgPSBudWxsO1xuICAgIGlmICghY3VycmVudEJnbSkgcmV0dXJuO1xuICAgIGNvbnN0IGFjdGl2ZSA9IGN1cnJlbnRCZ207XG4gICAgY3VycmVudEJnbSA9IG51bGw7XG4gICAgdHJ5IHtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGN0eCAmJiBhY3RpdmUuZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKSB7XG4gICAgICAgIGNvbnN0IHQgPSBjdHguY3VycmVudFRpbWU7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uY2FuY2VsU2NoZWR1bGVkVmFsdWVzPy4odCk7XG4gICAgICAgIGFjdGl2ZS5nYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LihhY3RpdmUuZ2Fpbi5nYWluLnZhbHVlLCB0KTtcbiAgICAgICAgYWN0aXZlLmdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSgwLCB0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICAgIGFjdGl2ZS5zb3VyY2Uuc3RvcCh0ICsgZmFkZU1zIC8gMTAwMCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhY3RpdmUuc291cmNlLnN0b3AoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIFNvdXJjZSBtYXkgYWxyZWFkeSBoYXZlIGVuZGVkLlxuICAgIH1cbiAgfVxuXG4gIGZ1bmN0aW9uIHN0YXJ0QmdtTm93KGtleTogc3RyaW5nLCBvcHRzOiBCZ21QbGF5T3B0aW9ucywgZ2VuOiBudW1iZXIpOiB2b2lkIHtcbiAgICBsb2FkaW5nQmdtS2V5ID0ga2V5O1xuICAgIHZvaWQgcmVzb2x2ZUJ1ZmZlcihrZXkpLnRoZW4oKGJ1ZmZlcikgPT4ge1xuICAgICAgaWYgKGdlbiA9PT0gYmdtR2VuZXJhdGlvbiAmJiBsb2FkaW5nQmdtS2V5ID09PSBrZXkpIHtcbiAgICAgICAgbG9hZGluZ0JnbUtleSA9IG51bGw7XG4gICAgICB9XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgZ2VuICE9PSBiZ21HZW5lcmF0aW9uIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhYmdtR2Fpbikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgICBpZiAoY3R4LnN0YXRlID09PSAnc3VzcGVuZGVkJykge1xuICAgICAgICBwZW5kaW5nQmdtID0ge2tleSwgb3B0c307XG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNvbnN0IHNvdXJjZSA9IGN0eC5jcmVhdGVCdWZmZXJTb3VyY2UoKTtcbiAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgY29uc3QgdGFyZ2V0Vm9sID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgIHNvdXJjZS5idWZmZXIgPSBidWZmZXI7XG4gICAgICBzb3VyY2UubG9vcCA9IG9wdHMubG9vcCA/PyB0cnVlO1xuICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoYmdtR2Fpbik7XG4gICAgICBjb25zdCBmYWRlTXMgPSBNYXRoLm1heCgwLCBvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICAgIGlmIChmYWRlTXMgPiAwICYmIGdhaW4uZ2Fpbi5saW5lYXJSYW1wVG9WYWx1ZUF0VGltZSkge1xuICAgICAgICBjb25zdCB0ID0gY3R4LmN1cnJlbnRUaW1lO1xuICAgICAgICBnYWluLmdhaW4uc2V0VmFsdWVBdFRpbWU/LigwLCB0KTtcbiAgICAgICAgZ2Fpbi5nYWluLmxpbmVhclJhbXBUb1ZhbHVlQXRUaW1lKHRhcmdldFZvbCwgdCArIGZhZGVNcyAvIDEwMDApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gdGFyZ2V0Vm9sO1xuICAgICAgfVxuICAgICAgc291cmNlLm9uZW5kZWQgPSAoKSA9PiB7XG4gICAgICAgIGlmIChjdXJyZW50QmdtPy5zb3VyY2UgPT09IHNvdXJjZSkge1xuICAgICAgICAgIGN1cnJlbnRCZ20gPSBudWxsO1xuICAgICAgICB9XG4gICAgICB9O1xuICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICBjdXJyZW50QmdtID0ge2tleSwgc291cmNlLCBnYWlufTtcbiAgICB9KTtcbiAgfVxuXG4gIGZ1bmN0aW9uIHBsYXlCZ20oa2V5T3JVcmw6IHN0cmluZywgb3B0czogQmdtUGxheU9wdGlvbnMgPSB7fSk6IHZvaWQge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGlmIChjdXJyZW50QmdtPy5rZXkgPT09IGtleU9yVXJsIHx8IGxvYWRpbmdCZ21LZXkgPT09IGtleU9yVXJsKSByZXR1cm47XG4gICAgc3RvcEJnbShvcHRzLmZhZGVNcyA/PyAwKTtcbiAgICBjb25zdCBnZW4gPSArK2JnbUdlbmVyYXRpb247XG4gICAgY29uc3QgYXVkaW9DdHggPSBlbnN1cmVDb250ZXh0KCk7XG4gICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcpIHtcbiAgICAgIHBlbmRpbmdCZ20gPSB7a2V5OiBrZXlPclVybCwgb3B0c307XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIHN0YXJ0QmdtTm93KGtleU9yVXJsLCBvcHRzLCBnZW4pO1xuICB9XG5cbiAgYXN5bmMgZnVuY3Rpb24gdW5sb2NrKCk6IFByb21pc2U8dm9pZD4ge1xuICAgIGlmIChkaXNwb3NlZCkgcmV0dXJuO1xuICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgIGlmICghYXVkaW9DdHgpIHJldHVybjtcbiAgICBpZiAoYXVkaW9DdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICB0cnkge1xuICAgICAgICBhd2FpdCBhdWRpb0N0eC5yZXN1bWUoKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG4gICAgfVxuICAgIGlmIChhdWRpb0N0eC5zdGF0ZSA9PT0gJ3J1bm5pbmcnKSB7XG4gICAgICBhYm9ydC5hYm9ydCgpO1xuICAgICAgaWYgKHBlbmRpbmdCZ20gJiYgIWRpc3Bvc2VkKSB7XG4gICAgICAgIGNvbnN0IHtrZXksIG9wdHN9ID0gcGVuZGluZ0JnbTtcbiAgICAgICAgcGVuZGluZ0JnbSA9IG51bGw7XG4gICAgICAgIHN0YXJ0QmdtTm93KGtleSwgb3B0cywgYmdtR2VuZXJhdGlvbik7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgY29uc3QgYWJvcnQgPSBuZXcgQWJvcnRDb250cm9sbGVyKCk7XG4gIGNvbnN0IHdpbiA9IChnbG9iYWxUaGlzIGFzIHt3aW5kb3c/OiBXaW5kb3d9KS53aW5kb3c7XG4gIGlmICh3aW4/LmFkZEV2ZW50TGlzdGVuZXIpIHtcbiAgICBjb25zdCBvbkdlc3R1cmUgPSAoKSA9PiB7XG4gICAgICB2b2lkIHVubG9jaygpO1xuICAgIH07XG4gICAgd2luLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJkb3duJywgb25HZXN0dXJlLCB7c2lnbmFsOiBhYm9ydC5zaWduYWx9KTtcbiAgICB3aW4uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicsIG9uR2VzdHVyZSwge3NpZ25hbDogYWJvcnQuc2lnbmFsfSk7XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGdldCBjb250ZXh0KCkge1xuICAgICAgcmV0dXJuIGN0eDtcbiAgICB9LFxuICAgIGdldCBiZ21HYWluKCkge1xuICAgICAgcmV0dXJuIGJnbUdhaW47XG4gICAgfSxcbiAgICBnZXQgc2Z4R2FpbigpIHtcbiAgICAgIHJldHVybiBzZnhHYWluO1xuICAgIH0sXG4gICAgdW5sb2NrLFxuICAgIGFzeW5jIGxvYWQodHJhY2tzKSB7XG4gICAgICBpZiAoZGlzcG9zZWQpIHJldHVybiB7bG9hZGVkOiBbXSwgZmFpbGVkOiBPYmplY3Qua2V5cyh0cmFja3MpfTtcbiAgICAgIGNvbnN0IGxvYWRlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGNvbnN0IGZhaWxlZDogc3RyaW5nW10gPSBbXTtcbiAgICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgICBPYmplY3QuZW50cmllcyh0cmFja3MpLm1hcCgoW2tleSwgdXJsXSkgPT4ge1xuICAgICAgICAgIHJlZ2lzdGVyZWRLZXlzLmFkZChrZXkpO1xuICAgICAgICAgIGNvbnN0IHRhc2sgPSAoYXN5bmMgKCkgPT4ge1xuICAgICAgICAgICAgY29uc3QgYnl0ZXMgPSBhd2FpdCBmZXRjaEJ5dGVzKHVybCk7XG4gICAgICAgICAgICBpZiAoIWJ5dGVzIHx8IGRpc3Bvc2VkKSB7XG4gICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGlmIChjdHgpIHtcbiAgICAgICAgICAgICAgdHJ5IHtcbiAgICAgICAgICAgICAgICBjb25zdCBidWYgPSBhd2FpdCBjdHguZGVjb2RlQXVkaW9EYXRhKGJ5dGVzLnNsaWNlKDApKTtcbiAgICAgICAgICAgICAgICBpZiAoZGlzcG9zZWQpIHtcbiAgICAgICAgICAgICAgICAgIGZhaWxlZC5wdXNoKGtleSk7XG4gICAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgICAgfVxuICAgICAgICAgICAgICAgIGRlY29kZWQuc2V0KGtleSwgYnVmKTtcbiAgICAgICAgICAgICAgICBsb2FkZWQucHVzaChrZXkpO1xuICAgICAgICAgICAgICAgIHJldHVybjtcbiAgICAgICAgICAgICAgfSBjYXRjaCB7XG4gICAgICAgICAgICAgICAgZmFpbGVkLnB1c2goa2V5KTtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJhd0J5dGVzLnNldChrZXksIGJ5dGVzKTtcbiAgICAgICAgICAgIGxvYWRlZC5wdXNoKGtleSk7XG4gICAgICAgICAgfSkoKTtcbiAgICAgICAgICBjb25zdCB0cmFja2VkID0gdGFzay5maW5hbGx5KCgpID0+IHtcbiAgICAgICAgICAgIGlmIChwZW5kaW5nTG9hZHMuZ2V0KGtleSkgPT09IHRyYWNrZWQpIHtcbiAgICAgICAgICAgICAgcGVuZGluZ0xvYWRzLmRlbGV0ZShrZXkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0pO1xuICAgICAgICAgIHBlbmRpbmdMb2Fkcy5zZXQoa2V5LCB0cmFja2VkKTtcbiAgICAgICAgICByZXR1cm4gdHJhY2tlZDtcbiAgICAgICAgfSksXG4gICAgICApO1xuICAgICAgcmV0dXJuIHtsb2FkZWQsIGZhaWxlZH07XG4gICAgfSxcbiAgICBwbGF5QmdtLFxuICAgIHN0b3BCZ20sXG4gICAgcGxheVNmeChrZXlPclVybCwgb3B0cyA9IHt9KSB7XG4gICAgICBpZiAoZGlzcG9zZWQgfHwgbXV0ZWQpIHJldHVybjtcbiAgICAgIGNvbnN0IGF1ZGlvQ3R4ID0gZW5zdXJlQ29udGV4dCgpO1xuICAgICAgaWYgKCFhdWRpb0N0eCB8fCBhdWRpb0N0eC5zdGF0ZSA9PT0gJ3N1c3BlbmRlZCcgfHwgIXNmeEdhaW4pIHJldHVybjtcbiAgICAgIGNvbnN0IG1pbkdhcCA9IG9wdHMubWluR2FwTXMgPz8gZGVmYXVsdFNmeE1pbkdhcE1zO1xuICAgICAgY29uc3QgdCA9IG5vdygpO1xuICAgICAgY29uc3QgcHJldiA9IGxhc3RTZnhBdC5nZXQoa2V5T3JVcmwpO1xuICAgICAgaWYgKG1pbkdhcCA+IDAgJiYgcHJldiAhPT0gdW5kZWZpbmVkICYmIHQgLSBwcmV2IDwgbWluR2FwKSByZXR1cm47XG4gICAgICBsYXN0U2Z4QXQuc2V0KGtleU9yVXJsLCB0KTtcblxuICAgICAgdm9pZCByZXNvbHZlQnVmZmVyKGtleU9yVXJsKS50aGVuKChidWZmZXIpID0+IHtcbiAgICAgICAgaWYgKGRpc3Bvc2VkIHx8IG11dGVkIHx8ICFidWZmZXIgfHwgIWN0eCB8fCAhc2Z4R2FpbikgcmV0dXJuO1xuICAgICAgICBjb25zdCBzb3VyY2UgPSBjdHguY3JlYXRlQnVmZmVyU291cmNlKCk7XG4gICAgICAgIGNvbnN0IGdhaW4gPSBjdHguY3JlYXRlR2FpbigpO1xuICAgICAgICBzb3VyY2UuYnVmZmVyID0gYnVmZmVyO1xuICAgICAgICBjb25zdCBiYXNlUmF0ZSA9IG9wdHMucmF0ZSA/PyAxO1xuICAgICAgICBjb25zdCBqaXR0ZXIgPSBvcHRzLmppdHRlciA/PyAwO1xuICAgICAgICBpZiAoc291cmNlLnBsYXliYWNrUmF0ZSkge1xuICAgICAgICAgIHNvdXJjZS5wbGF5YmFja1JhdGUudmFsdWUgPVxuICAgICAgICAgICAgaml0dGVyID4gMFxuICAgICAgICAgICAgICA/IE1hdGgubWF4KDAuMjUsIGJhc2VSYXRlICsgKE1hdGgucmFuZG9tKCkgKiAyIC0gMSkgKiBqaXR0ZXIpXG4gICAgICAgICAgICAgIDogYmFzZVJhdGU7XG4gICAgICAgIH1cbiAgICAgICAgZ2Fpbi5nYWluLnZhbHVlID0gY2xhbXAwMShvcHRzLnZvbHVtZSA/PyAxKTtcbiAgICAgICAgc291cmNlLmNvbm5lY3QoZ2Fpbik7XG4gICAgICAgIGdhaW4uY29ubmVjdChzZnhHYWluKTtcbiAgICAgICAgc291cmNlLnN0YXJ0KCk7XG4gICAgICB9KTtcbiAgICB9LFxuICAgIHNldE11dGVkKG5leHQpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gQm9vbGVhbihuZXh0KTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgICAgaWYgKG11dGVTdG9yYWdlS2V5KSB3cml0ZVNhdmVkTXV0ZShtdXRlU3RvcmFnZUtleSwgbXV0ZWQpO1xuICAgIH0sXG4gICAgdG9nZ2xlTXV0ZSgpIHtcbiAgICAgIG11dGVFeHBsaWNpdGx5U2V0ID0gdHJ1ZTtcbiAgICAgIG11dGVkID0gIW11dGVkO1xuICAgICAgc3luY0dhaW5zKCk7XG4gICAgICBpZiAobXV0ZVN0b3JhZ2VLZXkpIHdyaXRlU2F2ZWRNdXRlKG11dGVTdG9yYWdlS2V5LCBtdXRlZCk7XG4gICAgICByZXR1cm4gbXV0ZWQ7XG4gICAgfSxcbiAgICBpc011dGVkOiAoKSA9PiBtdXRlZCxcbiAgICBzZXRCZ21Wb2x1bWUodm9sdW1lKSB7XG4gICAgICBiZ21Wb2x1bWUgPSBjbGFtcDAxKHZvbHVtZSk7XG4gICAgICBzeW5jR2FpbnMoKTtcbiAgICB9LFxuICAgIHNldFNmeFZvbHVtZSh2b2x1bWUpIHtcbiAgICAgIHNmeFZvbHVtZSA9IGNsYW1wMDEodm9sdW1lKTtcbiAgICAgIHN5bmNHYWlucygpO1xuICAgIH0sXG4gICAgZGlzcG9zZSgpIHtcbiAgICAgIGRpc3Bvc2VkID0gdHJ1ZTtcbiAgICAgIHN0b3BCZ20oKTtcbiAgICAgIGFib3J0LmFib3J0KCk7XG4gICAgICBjb25zdCB0b0Nsb3NlID0gY3R4O1xuICAgICAgY3R4ID0gbnVsbDtcbiAgICAgIG1hc3RlckdhaW4gPSBudWxsO1xuICAgICAgYmdtR2FpbiA9IG51bGw7XG4gICAgICBzZnhHYWluID0gbnVsbDtcbiAgICAgIHZvaWQgdG9DbG9zZT8uY2xvc2U/LigpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB9LFxuICB9O1xufVxuIiwgImltcG9ydCB7IGNyZWF0ZUF1ZGlvLCB0eXBlIEF1ZGlvTWFuYWdlciB9IGZyb20gJ0BwaWxsb3dmb3J0L3dlYi1raXQvYXVkaW8nO1xuXG5leHBvcnQgdHlwZSBTZnhOYW1lID1cbiAgfCAnd2F4X3N0YW1wJ1xuICB8ICdwYXJjaG1lbnQnXG4gIHwgJ3F1aWxsJ1xuICB8ICdkZWFsJ1xuICB8ICdjcmlzaXMnXG4gIHwgJ3JhdGlmeSdcbiAgfCAnY2xpY2snO1xuXG5leHBvcnQgY2xhc3MgU291bmRNYW5hZ2VyIHtcbiAgcHJpdmF0ZSBhdWRpbzogQXVkaW9NYW5hZ2VyO1xuICBwcml2YXRlIGxvYWRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGJnbVN0YXJ0ZWQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICB0aGlzLmF1ZGlvID0gY3JlYXRlQXVkaW8oe1xuICAgICAgYmdtVm9sdW1lOiAwLjM0LFxuICAgICAgc2Z4Vm9sdW1lOiAwLjcyLFxuICAgICAgbXV0ZVN0b3JhZ2VLZXk6ICd2ZXJzYWlsbGVzMTkxOV9tdXRlZCcsXG4gICAgICBkZWZhdWx0U2Z4TWluR2FwTXM6IDQ1LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFzeW5jIHByZWxvYWQoKTogUHJvbWlzZTx2b2lkPiB7XG4gICAgaWYgKHRoaXMubG9hZGVkKSByZXR1cm47XG4gICAgdGhpcy5sb2FkZWQgPSB0cnVlO1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCB0aGlzLmF1ZGlvLmxvYWQoe1xuICAgICAgICBiZ206ICdhc3NldHMvYXVkaW8vYmdtX3ZlcnNhaWxsZXMubXAzJyxcbiAgICAgICAgd2F4X3N0YW1wOiAnYXNzZXRzL2F1ZGlvL3NmeF93YXhfc3RhbXAud2F2JyxcbiAgICAgICAgcGFyY2htZW50OiAnYXNzZXRzL2F1ZGlvL3NmeF9wYXJjaG1lbnQud2F2JyxcbiAgICAgICAgcXVpbGw6ICdhc3NldHMvYXVkaW8vc2Z4X3F1aWxsLndhdicsXG4gICAgICAgIGRlYWw6ICdhc3NldHMvYXVkaW8vc2Z4X2RlYWwud2F2JyxcbiAgICAgICAgY3Jpc2lzOiAnYXNzZXRzL2F1ZGlvL3NmeF9jcmlzaXMud2F2JyxcbiAgICAgICAgcmF0aWZ5OiAnYXNzZXRzL2F1ZGlvL3NmeF9yYXRpZnkud2F2JyxcbiAgICAgICAgY2xpY2s6ICdhc3NldHMvYXVkaW8vc2Z4X2NsaWNrLndhdicsXG4gICAgICB9KTtcbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIElnbm9yZSBsb2FkIGVycm9ycyBpbiBoZWFkbGVzcyBvciBvZmZsaW5lIGNvbnRleHRzXG4gICAgfVxuICB9XG5cbiAgcHVibGljIHVubG9ja0FuZFN0YXJ0QmdtKCk6IHZvaWQge1xuICAgIHRoaXMuYXVkaW8udW5sb2NrKCk7XG4gICAgaWYgKCF0aGlzLmJnbVN0YXJ0ZWQpIHtcbiAgICAgIHRoaXMuYmdtU3RhcnRlZCA9IHRydWU7XG4gICAgICB0aGlzLmF1ZGlvLnBsYXlCZ20oJ2JnbScsIHsgbG9vcDogdHJ1ZSwgdm9sdW1lOiAwLjM0LCBmYWRlTXM6IDkwMCB9KTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcGxheVNmeChuYW1lOiBTZnhOYW1lLCB2b2x1bWUgPSAwLjc4KTogdm9pZCB7XG4gICAgdGhpcy5hdWRpby51bmxvY2soKTtcbiAgICB0aGlzLmF1ZGlvLnBsYXlTZngobmFtZSwgeyB2b2x1bWUsIGppdHRlcjogMC4wNCB9KTtcbiAgfVxuXG4gIHB1YmxpYyB0b2dnbGVNdXRlKCk6IGJvb2xlYW4ge1xuICAgIHRoaXMuYXVkaW8udG9nZ2xlTXV0ZSgpO1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc011dGVkKCk6IGJvb2xlYW4ge1xuICAgIHJldHVybiB0aGlzLmF1ZGlvLmlzTXV0ZWQoKTtcbiAgfVxuXG4gIHB1YmxpYyBzZXRCZ21Wb2x1bWUodm9sOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLmF1ZGlvLnNldEJnbVZvbHVtZSh2b2wpO1xuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQ0xBVVNFUywgQ1JJU0VTIH0gZnJvbSAnLi4vZGF0YS90cmVhdHlEYXRhJztcbmltcG9ydCB7IFRyZWF0eVNpbXVsYXRpb24gfSBmcm9tICcuLi9zaW11bGF0aW9uL2VuZ2luZSc7XG5pbXBvcnQgeyBTaW11bGF0aW9uU3RhdGUgfSBmcm9tICcuLi90eXBlcyc7XG5cbmludGVyZmFjZSBDbGF1c2VQaW5WaXN1YWwge1xuICBjbGF1c2VJZDogc3RyaW5nO1xuICBtYXBYOiBudW1iZXI7XG4gIG1hcFk6IG51bWJlcjtcbiAgY29udGFpbmVyOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICByaW5nOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjO1xuICBkb3Q6IFBoYXNlci5HYW1lT2JqZWN0cy5BcmM7XG4gIHNlYWxTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgbGFiZWw6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xufVxuXG5pbnRlcmZhY2UgRW1iZXJQYXJ0aWNsZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBsaWZlOiBudW1iZXI7XG4gIG1heExpZmU6IG51bWJlcjtcbiAgc2l6ZTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFRhYmxlU2NlbmVDYWxsYmFja3Mge1xuICBvblNlbGVjdENsYXVzZTogKGNsYXVzZUlkOiBzdHJpbmcpID0+IHZvaWQ7XG4gIG9uQ2xpY2tDcmlzaXM6IChjcmlzaXNJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvblJlYWR5OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgVGFibGVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgc2ltITogVHJlYXR5U2ltdWxhdGlvbjtcbiAgcHJpdmF0ZSBjYWxsYmFja3MhOiBUYWJsZVNjZW5lQ2FsbGJhY2tzO1xuXG4gIHByaXZhdGUgYmdJbWFnZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBxdWlsbFByb3AhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY29tcGFzc1Byb3AhOiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHByaXZhdGUgY2VudGVycGllY2VTZWFsITogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuXG4gIHByaXZhdGUgc2NvcmNoR3JhcGhpY3MhOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG4gIHByaXZhdGUgZW1iZXJHcmFwaGljcyE6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSBwdWxzZUdyYXBoaWNzITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICBwcml2YXRlIGVtYmVyczogRW1iZXJQYXJ0aWNsZVtdID0gW107XG5cbiAgcHJpdmF0ZSBwaW5zOiBNYXA8c3RyaW5nLCBDbGF1c2VQaW5WaXN1YWw+ID0gbmV3IE1hcCgpO1xuICBwcml2YXRlIGNyaXNpc0NvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGNyaXNpc1Nwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY3Jpc2lzUmluZzogUGhhc2VyLkdhbWVPYmplY3RzLkFyYyB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGNyaXNpc0xhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dCB8IG51bGwgPSBudWxsO1xuXG4gIHByaXZhdGUgbWFwUmVjdCA9IHsgeDogMCwgeTogMCwgdzogMTI4MCwgaDogNzIwIH07XG4gIHByaXZhdGUgZWxhcHNlZFNlYyA9IDA7XG4gIHByaXZhdGUgY3VycmVudFJlc2VudG1lbnQgPSAzNDtcbiAgcHJpdmF0ZSB1bnN1YlNpbTogKCgpID0+IHZvaWQpIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgcmVzaXplSGFuZGxlcjogKChnYW1lU2l6ZTogUGhhc2VyLlN0cnVjdHMuU2l6ZSkgPT4gdm9pZCkgfCBudWxsID0gbnVsbDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1RhYmxlU2NlbmUnIH0pO1xuICB9XG5cbiAgcHVibGljIGJpbmQoc2ltOiBUcmVhdHlTaW11bGF0aW9uLCBjYWxsYmFja3M6IFRhYmxlU2NlbmVDYWxsYmFja3MpOiB2b2lkIHtcbiAgICB0aGlzLnNpbSA9IHNpbTtcbiAgICB0aGlzLmNhbGxiYWNrcyA9IGNhbGxiYWNrcztcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHRoaXMubG9hZC5pbWFnZSgndHJlYXR5X3RhYmxlX2JnJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy90cmVhdHlfdGFibGVfYmcucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd3YXhfc2VhbF9zdGFtcCcsICdhc3NldHMvc3ByaXRlcy93YXhfc2VhbF9zdGFtcC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3F1aWxsX2lua3dlbGwnLCAnYXNzZXRzL3Nwcml0ZXMvcXVpbGxfaW5rd2VsbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2JyYXNzX2NvbXBhc3MnLCAnYXNzZXRzL3Nwcml0ZXMvYnJhc3NfY29tcGFzcy5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2NyaXNpc19tYXJrZXInLCAnYXNzZXRzL3Nwcml0ZXMvY3Jpc2lzX21hcmtlci5wbmcnKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkU2VjID0gMDtcbiAgICB0aGlzLnBpbnMuY2xlYXIoKTtcbiAgICB0aGlzLmVtYmVycyA9IFtdO1xuXG4gICAgLy8gMS4gQmFja2dyb3VuZCBHcmFuZCBUcmVhdHkgVGFibGVcbiAgICB0aGlzLmJnSW1hZ2UgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAndHJlYXR5X3RhYmxlX2JnJykuc2V0T3JpZ2luKDAuNSwgMC41KS5zZXREZXB0aCgwKTtcblxuICAgIC8vIDIuIEFtYmllbnQgcHVsc2UgJiBwYXJjaG1lbnQgc2NvcmNoIGxheWVyc1xuICAgIHRoaXMuc2NvcmNoR3JhcGhpY3MgPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDUpO1xuICAgIHRoaXMucHVsc2VHcmFwaGljcyA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoNik7XG4gICAgdGhpcy5lbWJlckdyYXBoaWNzID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxOCk7XG5cbiAgICAvLyAzLiBUYWJsZXRvcCBwcm9wcyBwb3NpdGlvbmVkIG9uIHRoZSBtYWhvZ2FueS9uYXZ5IHRhYmxlIGZyYW1lXG4gICAgdGhpcy5xdWlsbFByb3AgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdxdWlsbF9pbmt3ZWxsJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoOClcbiAgICAgIC5zZXRBbHBoYSgwLjk2KTtcblxuICAgIHRoaXMuY29tcGFzc1Byb3AgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICdicmFzc19jb21wYXNzJylcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwLjUpXG4gICAgICAuc2V0RGVwdGgoOClcbiAgICAgIC5zZXRBbHBoYSgwLjk2KTtcblxuICAgIC8vIDQuIEdlb2dyYXBoaWMgQ2xhdXNlIFBpbnMgb24gdGhlIFBhcmNobWVudCBNYXBcbiAgICBmb3IgKGNvbnN0IGNsYXVzZSBvZiBDTEFVU0VTKSB7XG4gICAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTApO1xuXG4gICAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDE4LCAweGM4YTI0YSwgMC4yMik7XG4gICAgICByaW5nLnNldFN0cm9rZVN0eWxlKDIsIDB4Yjg4YjJlLCAwLjkyKTtcblxuICAgICAgY29uc3QgZG90ID0gdGhpcy5hZGQuY2lyY2xlKDAsIDAsIDcsIDB4MWQzNTU3LCAxKTtcbiAgICAgIGRvdC5zZXRTdHJva2VTdHlsZSgyLCAweGY0ZThjZSwgMSk7XG5cbiAgICAgIGNvbnN0IHNlYWxTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoMCwgMCwgJ3dheF9zZWFsX3N0YW1wJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDAuNSlcbiAgICAgICAgLnNldFNjYWxlKDAuMTYpXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCAyMiwgY2xhdXNlLnJlZ2lvbk5hbWUsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnXCJTcGVjdHJhbFwiLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxMnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmN2VkZDgnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJ3JnYmEoMjQsIDM0LCA1MiwgMC44MiknLFxuICAgICAgICAgIHBhZGRpbmc6IHsgeDogNiwgeTogMiB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMCk7XG5cbiAgICAgIGNvbnRhaW5lci5hZGQoW3JpbmcsIGRvdCwgc2VhbFNwcml0ZSwgbGFiZWxdKTtcbiAgICAgIGNvbnRhaW5lci5zZXRJbnRlcmFjdGl2ZShcbiAgICAgICAgbmV3IFBoYXNlci5HZW9tLkNpcmNsZSgwLCAwLCAyNiksXG4gICAgICAgIFBoYXNlci5HZW9tLkNpcmNsZS5Db250YWluc1xuICAgICAgKTtcbiAgICAgIGlmIChjb250YWluZXIuaW5wdXQpIHtcbiAgICAgICAgY29udGFpbmVyLmlucHV0LmN1cnNvciA9ICdwb2ludGVyJztcbiAgICAgIH1cblxuICAgICAgY29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgdGhpcy5jYWxsYmFja3M/Lm9uU2VsZWN0Q2xhdXNlKGNsYXVzZS5pZCk7XG4gICAgICB9KTtcblxuICAgICAgdGhpcy5waW5zLnNldChjbGF1c2UuaWQsIHtcbiAgICAgICAgY2xhdXNlSWQ6IGNsYXVzZS5pZCxcbiAgICAgICAgbWFwWDogY2xhdXNlLm1hcFgsXG4gICAgICAgIG1hcFk6IGNsYXVzZS5tYXBZLFxuICAgICAgICBjb250YWluZXIsXG4gICAgICAgIHJpbmcsXG4gICAgICAgIGRvdCxcbiAgICAgICAgc2VhbFNwcml0ZSxcbiAgICAgICAgbGFiZWwsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyA1LiBDcmlzaXMgRmxhc2hwb2ludCBNYXJrZXIgKGhpZGRlbiB1bnRpbCBhY3RpdmUpXG4gICAgdGhpcy5jcmlzaXNDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTUpLnNldFZpc2libGUoZmFsc2UpO1xuICAgIHRoaXMuY3Jpc2lzUmluZyA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyOCwgMHhiNTI0MmUsIDAuMjQpO1xuICAgIHRoaXMuY3Jpc2lzUmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGU2Mzk0NiwgMC45NSk7XG4gICAgdGhpcy5jcmlzaXNTcHJpdGUgPSB0aGlzLmFkZC5pbWFnZSgwLCAwLCAnY3Jpc2lzX21hcmtlcicpLnNldE9yaWdpbigwLjUsIDAuNSkuc2V0U2NhbGUoMC4yMik7XG4gICAgdGhpcy5jcmlzaXNMYWJlbCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAyOCwgJ1VQUklTSU5HIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1wiU3BlY3RyYWxcIiwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmZmNmU2JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxMzksIDI0LCAzNCwgMC45NCknLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDcsIHk6IDIgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMCk7XG4gICAgdGhpcy5jcmlzaXNDb250YWluZXIuYWRkKFt0aGlzLmNyaXNpc1JpbmcsIHRoaXMuY3Jpc2lzU3ByaXRlLCB0aGlzLmNyaXNpc0xhYmVsXSk7XG4gICAgdGhpcy5jcmlzaXNDb250YWluZXIuc2V0SW50ZXJhY3RpdmUoXG4gICAgICBuZXcgUGhhc2VyLkdlb20uQ2lyY2xlKDAsIDAsIDMyKSxcbiAgICAgIFBoYXNlci5HZW9tLkNpcmNsZS5Db250YWluc1xuICAgICk7XG4gICAgaWYgKHRoaXMuY3Jpc2lzQ29udGFpbmVyLmlucHV0KSB7XG4gICAgICB0aGlzLmNyaXNpc0NvbnRhaW5lci5pbnB1dC5jdXJzb3IgPSAncG9pbnRlcic7XG4gICAgfVxuICAgIHRoaXMuY3Jpc2lzQ29udGFpbmVyLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGNvbnN0IGFjdGl2ZUlkID0gdGhpcy5zaW0/LmdldFN0YXRlKCkuYWN0aXZlQ3Jpc2lzSWQ7XG4gICAgICBpZiAoYWN0aXZlSWQpIHtcbiAgICAgICAgdGhpcy5jYWxsYmFja3M/Lm9uQ2xpY2tDcmlzaXMoYWN0aXZlSWQpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgLy8gNi4gR3JhbmQgQ2VudGVycGllY2UgUmF0aWZpY2F0aW9uIFNlYWwgKGhpZGRlbiB1bnRpbCBmaW5hbCByYXRpZmljYXRpb24pXG4gICAgdGhpcy5jZW50ZXJwaWVjZVNlYWwgPSB0aGlzLmFkZFxuICAgICAgLmltYWdlKDAsIDAsICd3YXhfc2VhbF9zdGFtcCcpXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMC41KVxuICAgICAgLnNldERlcHRoKDIwKVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gNy4gSW5pdGlhbCBsYXlvdXQgKyByZXNpemUgbGlzdGVuZXJcbiAgICB0aGlzLmxheW91dCh0aGlzLnNjYWxlLndpZHRoLCB0aGlzLnNjYWxlLmhlaWdodCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKGdhbWVTaXplOiBQaGFzZXIuU3RydWN0cy5TaXplKSA9PiB7XG4gICAgICB0aGlzLmxheW91dChnYW1lU2l6ZS53aWR0aCwgZ2FtZVNpemUuaGVpZ2h0KTtcbiAgICB9O1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG5cbiAgICAvLyA4LiBTdWJzY3JpYmUgdG8gc2ltdWxhdGlvbiB1cGRhdGVzXG4gICAgaWYgKHRoaXMuc2ltKSB7XG4gICAgICB0aGlzLnVuc3ViU2ltID0gdGhpcy5zaW0uc3Vic2NyaWJlKChzdGF0ZSkgPT4gdGhpcy5zeW5jRnJvbVN0YXRlKHN0YXRlKSk7XG4gICAgICB0aGlzLnN5bmNGcm9tU3RhdGUodGhpcy5zaW0uZ2V0U3RhdGUoKSk7XG4gICAgfVxuXG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgICB0aGlzLnJlc2l6ZUhhbmRsZXIgPSBudWxsO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMudW5zdWJTaW0pIHtcbiAgICAgICAgdGhpcy51bnN1YlNpbSgpO1xuICAgICAgICB0aGlzLnVuc3ViU2ltID0gbnVsbDtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIHRoaXMuY2FsbGJhY2tzPy5vblJlYWR5KCk7XG4gIH1cblxuICBwcml2YXRlIGxheW91dCh3aWR0aDogbnVtYmVyLCBoZWlnaHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGN4ID0gd2lkdGggKiAwLjU7XG4gICAgY29uc3QgY3kgPSBoZWlnaHQgKiAwLjU7XG5cbiAgICAvLyBDb3ZlciB2aWV3cG9ydCBjbGVhbmx5IHdoaWxlIHByZXNlcnZpbmcgbWFwIGFzcGVjdCByYXRpbyAoMjA0OHgxMDI0ID0gMjoxKVxuICAgIGNvbnN0IGltZ1cgPSAyMDQ4O1xuICAgIGNvbnN0IGltZ0ggPSAxMDI0O1xuICAgIGNvbnN0IHlPZmZzZXQgPSB3aWR0aCA8IDkyMCA/IC1oZWlnaHQgKiAwLjA0IDogLWhlaWdodCAqIDAuMDM7XG4gICAgY29uc3Qgc2NhbGVDb3ZlciA9IE1hdGgubWF4KHdpZHRoIC8gaW1nVywgKGhlaWdodCArIE1hdGguYWJzKHlPZmZzZXQpICogMikgLyBpbWdIKTtcbiAgICBjb25zdCBkaXNwbGF5VyA9IGltZ1cgKiBzY2FsZUNvdmVyO1xuICAgIGNvbnN0IGRpc3BsYXlIID0gaW1nSCAqIHNjYWxlQ292ZXI7XG5cbiAgICB0aGlzLmJnSW1hZ2Uuc2V0UG9zaXRpb24oY3gsIGN5ICsgeU9mZnNldCkuc2V0RGlzcGxheVNpemUoZGlzcGxheVcsIGRpc3BsYXlIKTtcblxuICAgIHRoaXMubWFwUmVjdCA9IHtcbiAgICAgIHg6IGN4IC0gZGlzcGxheVcgKiAwLjUsXG4gICAgICB5OiBjeSArIHlPZmZzZXQgLSBkaXNwbGF5SCAqIDAuNSxcbiAgICAgIHc6IGRpc3BsYXlXLFxuICAgICAgaDogZGlzcGxheUgsXG4gICAgfTtcblxuICAgIC8vIFBsYWNlIGRlY29yYXRpdmUgcHJvcHMgY2xlYW5seSBhbG9uZyB0aGUgbWFwIHRhYmxlIGNvcm5lcnNcbiAgICBjb25zdCBwcm9wU2NhbGUgPSBQaGFzZXIuTWF0aC5DbGFtcChzY2FsZUNvdmVyICogMC41NCwgMC4yNCwgMC40NCk7XG4gICAgdGhpcy5xdWlsbFByb3BcbiAgICAgIC5zZXRQb3NpdGlvbih0aGlzLm1hcFJlY3QueCArIHRoaXMubWFwUmVjdC53ICogMC4yMiwgdGhpcy5tYXBSZWN0LnkgKyB0aGlzLm1hcFJlY3QuaCAqIDAuNjYpXG4gICAgICAuc2V0U2NhbGUocHJvcFNjYWxlKVxuICAgICAgLnNldFJvdGF0aW9uKC0wLjE4KTtcblxuICAgIHRoaXMuY29tcGFzc1Byb3BcbiAgICAgIC5zZXRQb3NpdGlvbih0aGlzLm1hcFJlY3QueCArIHRoaXMubWFwUmVjdC53ICogMC43OCwgdGhpcy5tYXBSZWN0LnkgKyB0aGlzLm1hcFJlY3QuaCAqIDAuMzQpXG4gICAgICAuc2V0U2NhbGUocHJvcFNjYWxlICogMC45MilcbiAgICAgIC5zZXRSb3RhdGlvbigwLjE0KTtcblxuICAgIHRoaXMuY2VudGVycGllY2VTZWFsLnNldFBvc2l0aW9uKGN4LCBjeSArIHlPZmZzZXQpO1xuXG4gICAgLy8gUmVwb3NpdGlvbiBhbGwgY2xhdXNlIHBpbnNcbiAgICBmb3IgKGNvbnN0IHBpbiBvZiB0aGlzLnBpbnMudmFsdWVzKCkpIHtcbiAgICAgIGNvbnN0IHB4ID0gdGhpcy5tYXBSZWN0LnggKyB0aGlzLm1hcFJlY3QudyAqIHBpbi5tYXBYO1xuICAgICAgY29uc3QgcHkgPSB0aGlzLm1hcFJlY3QueSArIHRoaXMubWFwUmVjdC5oICogcGluLm1hcFk7XG4gICAgICBwaW4uY29udGFpbmVyLnNldFBvc2l0aW9uKHB4LCBweSk7XG4gICAgfVxuXG4gICAgLy8gUmVwb3NpdGlvbiBjcmlzaXMgbWFya2VyIGlmIGFjdGl2ZVxuICAgIGNvbnN0IGFjdGl2ZUNyaXNpcyA9IHRoaXMuc2ltPy5nZXRBY3RpdmVDcmlzaXMoKTtcbiAgICBpZiAoYWN0aXZlQ3Jpc2lzICYmIHRoaXMuY3Jpc2lzQ29udGFpbmVyKSB7XG4gICAgICB0aGlzLmNyaXNpc0NvbnRhaW5lci5zZXRQb3NpdGlvbihcbiAgICAgICAgdGhpcy5tYXBSZWN0LnggKyB0aGlzLm1hcFJlY3QudyAqIGFjdGl2ZUNyaXNpcy5tYXBYLFxuICAgICAgICB0aGlzLm1hcFJlY3QueSArIHRoaXMubWFwUmVjdC5oICogYWN0aXZlQ3Jpc2lzLm1hcFlcbiAgICAgICk7XG4gICAgfVxuXG4gICAgdGhpcy5yZWRyYXdTY29yY2hPdmVybGF5KCk7XG4gIH1cblxuICBwdWJsaWMgc3luY0Zyb21TdGF0ZShzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgdGhpcy5jdXJyZW50UmVzZW50bWVudCA9IHN0YXRlLnJldmlzaW9uaXN0UmVzZW50bWVudDtcbiAgICBjb25zdCBzaG93UGlucyA9IHN0YXRlLnNjcmVlbiAhPT0gJ3RpdGxlJztcblxuICAgIGZvciAoY29uc3QgW2NsYXVzZUlkLCBwaW5dIG9mIHRoaXMucGlucy5lbnRyaWVzKCkpIHtcbiAgICAgIHBpbi5jb250YWluZXIuc2V0VmlzaWJsZShzaG93UGlucyk7XG4gICAgICBjb25zdCBpc1NlYWxlZCA9IEJvb2xlYW4oc3RhdGUuc2VhbGVkQ2xhdXNlc1tjbGF1c2VJZF0pO1xuICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IHN0YXRlLnNlbGVjdGVkQ2xhdXNlSWQgPT09IGNsYXVzZUlkICYmIHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnO1xuXG4gICAgICBwaW4uc2VhbFNwcml0ZS5zZXRWaXNpYmxlKGlzU2VhbGVkKTtcbiAgICAgIHBpbi5kb3Quc2V0VmlzaWJsZSghaXNTZWFsZWQpO1xuXG4gICAgICBpZiAoaXNTZWxlY3RlZCkge1xuICAgICAgICBwaW4ucmluZy5zZXRGaWxsU3R5bGUoMHhkOWE4NDEsIDAuMzYpO1xuICAgICAgICBwaW4ucmluZy5zZXRTdHJva2VTdHlsZSgzLCAweGYyYzk0YywgMSk7XG4gICAgICAgIHBpbi5sYWJlbC5zZXRTdHlsZSh7XG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAncmdiYSgxMzksIDM4LCA1MywgMC45NSknLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZjllYicsXG4gICAgICAgIH0pO1xuICAgICAgfSBlbHNlIGlmIChpc1NlYWxlZCkge1xuICAgICAgICBwaW4ucmluZy5zZXRGaWxsU3R5bGUoMHg4YjI2MzUsIDAuMTQpO1xuICAgICAgICBwaW4ucmluZy5zZXRTdHJva2VTdHlsZSgyLCAweGM4OWIzYywgMC43KTtcbiAgICAgICAgcGluLmxhYmVsLnNldFN0eWxlKHtcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI4LCAzOSwgNTgsIDAuNzgpJyxcbiAgICAgICAgICBjb2xvcjogJyNlOGRjYzQnLFxuICAgICAgICB9KTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHBpbi5yaW5nLnNldEZpbGxTdHlsZSgweGM4YTI0YSwgMC4xOCk7XG4gICAgICAgIHBpbi5yaW5nLnNldFN0cm9rZVN0eWxlKDIsIDB4Yjg4YjJlLCAwLjg1KTtcbiAgICAgICAgcGluLmxhYmVsLnNldFN0eWxlKHtcbiAgICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICdyZ2JhKDI0LCAzNCwgNTIsIDAuODQpJyxcbiAgICAgICAgICBjb2xvcjogJyNmN2VkZDgnLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBBY3RpdmUgY3Jpc2lzIGZsYXNocG9pbnQgcGluXG4gICAgY29uc3QgYWN0aXZlQ3Jpc2lzID0gdGhpcy5zaW0uZ2V0QWN0aXZlQ3Jpc2lzKCk7XG4gICAgaWYgKGFjdGl2ZUNyaXNpcyAmJiB0aGlzLmNyaXNpc0NvbnRhaW5lciAmJiB0aGlzLmNyaXNpc0xhYmVsICYmIHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmNyaXNpc0NvbnRhaW5lci5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgdGhpcy5jcmlzaXNDb250YWluZXIuc2V0UG9zaXRpb24oXG4gICAgICAgIHRoaXMubWFwUmVjdC54ICsgdGhpcy5tYXBSZWN0LncgKiBhY3RpdmVDcmlzaXMubWFwWCxcbiAgICAgICAgdGhpcy5tYXBSZWN0LnkgKyB0aGlzLm1hcFJlY3QuaCAqIGFjdGl2ZUNyaXNpcy5tYXBZXG4gICAgICApO1xuICAgICAgdGhpcy5jcmlzaXNMYWJlbC5zZXRUZXh0KGAhICR7YWN0aXZlQ3Jpc2lzLnJlZ2lvbk5hbWV9YCk7XG4gICAgfSBlbHNlIGlmICh0aGlzLmNyaXNpc0NvbnRhaW5lcikge1xuICAgICAgdGhpcy5jcmlzaXNDb250YWluZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuXG4gICAgaWYgKHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLmNlbnRlcnBpZWNlU2VhbC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICB0aGlzLnJlZHJhd1Njb3JjaE92ZXJsYXkoKTtcbiAgfVxuXG4gIC8qKlxuICAgKiBUYWN0aWxlIHdheCBzZWFsIHBsdW5nZSBhbmltYXRpb24gcmlnaHQgb24gdGhlIG1hcCB0YWJsZSBhdCB0aGUgY2xhdXNlJ3MgY29vcmRpbmF0ZXMuXG4gICAqL1xuICBwdWJsaWMgYW5pbWF0ZVdheFNlYWxTdGFtcChjbGF1c2VJZDogc3RyaW5nKTogdm9pZCB7XG4gICAgY29uc3QgcGluID0gdGhpcy5waW5zLmdldChjbGF1c2VJZCk7XG4gICAgaWYgKCFwaW4pIHJldHVybjtcblxuICAgIHBpbi5zZWFsU3ByaXRlLnNldFZpc2libGUodHJ1ZSk7XG4gICAgcGluLnNlYWxTcHJpdGUuc2V0U2NhbGUoMC40Nik7XG4gICAgcGluLnNlYWxTcHJpdGUuc2V0QWxwaGEoMC4yKTtcblxuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZihwaW4uc2VhbFNwcml0ZSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHBpbi5zZWFsU3ByaXRlLFxuICAgICAgc2NhbGU6IDAuMTc1LFxuICAgICAgYWxwaGE6IDEsXG4gICAgICBkdXJhdGlvbjogMjEwLFxuICAgICAgZWFzZTogJ0JhY2suZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDEyMCwgMC4wMDI4KTtcbiAgICAgICAgdGhpcy5zcGF3blNlYWxCdXJzdChwaW4uY29udGFpbmVyLngsIHBpbi5jb250YWluZXIueSk7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgcHVibGljIGFuaW1hdGVHcmFuZFJhdGlmaWNhdGlvbigpOiB2b2lkIHtcbiAgICBjb25zdCBjeCA9IHRoaXMuc2NhbGUud2lkdGggKiAwLjU7XG4gICAgY29uc3QgY3kgPSB0aGlzLnNjYWxlLmhlaWdodCAqIDAuNDY7XG4gICAgdGhpcy5jZW50ZXJwaWVjZVNlYWxcbiAgICAgIC5zZXRQb3NpdGlvbihjeCwgY3kpXG4gICAgICAuc2V0VmlzaWJsZSh0cnVlKVxuICAgICAgLnNldFNjYWxlKDAuOTUpXG4gICAgICAuc2V0QWxwaGEoMC4yKTtcblxuICAgIHRoaXMudHdlZW5zLmtpbGxUd2VlbnNPZih0aGlzLmNlbnRlcnBpZWNlU2VhbCk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuY2VudGVycGllY2VTZWFsLFxuICAgICAgc2NhbGU6IDAuNDIsXG4gICAgICBhbHBoYTogMC45NixcbiAgICAgIGR1cmF0aW9uOiAzMjAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTgwLCAwLjAwNDUpO1xuICAgICAgICB0aGlzLnNwYXduU2VhbEJ1cnN0KGN4LCBjeSwgMS44KTtcbiAgICAgIH0sXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduU2VhbEJ1cnN0KHg6IG51bWJlciwgeTogbnVtYmVyLCBtdWx0ID0gMSk6IHZvaWQge1xuICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoeCwgeSwgMTIgKiBtdWx0LCAweDhiMjYzNSwgMC4zNSkuc2V0RGVwdGgoMTkpO1xuICAgIHJpbmcuc2V0U3Ryb2tlU3R5bGUoMywgMHhkOGE4NDgsIDAuOTUpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiByaW5nLFxuICAgICAgc2NhbGU6IDIuOCxcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDQyMCxcbiAgICAgIGVhc2U6ICdDdWJpYy5lYXNlT3V0JyxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHJpbmcuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSByZWRyYXdTY29yY2hPdmVybGF5KCk6IHZvaWQge1xuICAgIGlmICghdGhpcy5zY29yY2hHcmFwaGljcykgcmV0dXJuO1xuICAgIHRoaXMuc2NvcmNoR3JhcGhpY3MuY2xlYXIoKTtcblxuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IGggPSB0aGlzLnNjYWxlLmhlaWdodDtcbiAgICAvLyBTdWJ0bGUgcGFyY2htZW50IGJ1cm4vc2NvcmNoIHRpbnRpbmcga2lja3MgaW4gYWJvdmUgNDUlIFJldmlzaW9uaXN0IFJlc2VudG1lbnRcbiAgICBjb25zdCBpbnRlbnNpdHkgPSBQaGFzZXIuTWF0aC5DbGFtcCgodGhpcy5jdXJyZW50UmVzZW50bWVudCAtIDQyKSAvIDUyLCAwLCAxKTtcbiAgICBpZiAoaW50ZW5zaXR5IDw9IDAuMDEpIHJldHVybjtcblxuICAgIC8vIFdhcm0gZGFyay1hbWJlciAmIGNoYXJjb2FsIHNjb3JjaGVkIGJvcmRlciBiYW5kcyBhcm91bmQgdGhlIHZpZXdwb3J0IGVkZ2VzXG4gICAgY29uc3QgYmFuZHMgPSA2O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYmFuZHM7IGkrKykge1xuICAgICAgY29uc3QgZnJhYyA9IDEgLSBpIC8gYmFuZHM7XG4gICAgICBjb25zdCBwYWQgPSBpICogMTg7XG4gICAgICBjb25zdCBhbHBoYSA9IGludGVuc2l0eSAqIDAuMDg1ICogZnJhYztcbiAgICAgIHRoaXMuc2NvcmNoR3JhcGhpY3MubGluZVN0eWxlKDIyLCBpIDwgMiA/IDB4MmIxMzBhIDogMHg3YzJkMTIsIGFscGhhKTtcbiAgICAgIHRoaXMuc2NvcmNoR3JhcGhpY3Muc3Ryb2tlUmVjdChwYWQsIHBhZCwgdyAtIHBhZCAqIDIsIGggLSBwYWQgKiAyKTtcbiAgICB9XG5cbiAgICAvLyBTdWJ0bGUgd2FybSBjcmltc29uLXNlcGlhIGhlYXQgdGludCBhY3Jvc3MgdGhlIG1hcCB3aGVuIHRlbnNpb24gaXMgc2V2ZXJlICg+NjUlKVxuICAgIGlmIChpbnRlbnNpdHkgPiAwLjQyKSB7XG4gICAgICB0aGlzLnNjb3JjaEdyYXBoaWNzLmZpbGxTdHlsZSgweDZlMWYxMSwgKGludGVuc2l0eSAtIDAuNDIpICogMC4xOCk7XG4gICAgICB0aGlzLnNjb3JjaEdyYXBoaWNzLmZpbGxSZWN0KDAsIDAsIHcsIGgpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzdGVwU2ltdWxhdGlvbihkdFNlY29uZHM6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMuZWxhcHNlZFNlYyArPSBkdFNlY29uZHM7XG5cbiAgICAvLyBQdWxzZSBzZWxlY3RlZCBjbGF1c2UgcGluICYgY3Jpc2lzIG1hcmtlclxuICAgIHRoaXMucHVsc2VHcmFwaGljcy5jbGVhcigpO1xuICAgIGNvbnN0IHN0YXRlID0gdGhpcy5zaW0/LmdldFN0YXRlKCk7XG4gICAgaWYgKHN0YXRlICYmIHN0YXRlLnNjcmVlbiA9PT0gJ3BsYXlpbmcnKSB7XG4gICAgICBjb25zdCBzZWxlY3RlZFBpbiA9IHRoaXMucGlucy5nZXQoc3RhdGUuc2VsZWN0ZWRDbGF1c2VJZCk7XG4gICAgICBpZiAoc2VsZWN0ZWRQaW4gJiYgc2VsZWN0ZWRQaW4uY29udGFpbmVyLnZpc2libGUpIHtcbiAgICAgICAgY29uc3QgcCA9IChNYXRoLnNpbih0aGlzLmVsYXBzZWRTZWMgKiA0LjIpICsgMSkgKiAwLjU7XG4gICAgICAgIHRoaXMucHVsc2VHcmFwaGljcy5saW5lU3R5bGUoMi41LCAweGYyYzk0YywgMC4yNSArIHAgKiAwLjU1KTtcbiAgICAgICAgdGhpcy5wdWxzZUdyYXBoaWNzLnN0cm9rZUNpcmNsZShcbiAgICAgICAgICBzZWxlY3RlZFBpbi5jb250YWluZXIueCxcbiAgICAgICAgICBzZWxlY3RlZFBpbi5jb250YWluZXIueSxcbiAgICAgICAgICAyMCArIHAgKiA5XG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLmNyaXNpc0NvbnRhaW5lciAmJiB0aGlzLmNyaXNpc0NvbnRhaW5lci52aXNpYmxlKSB7XG4gICAgICAgIGNvbnN0IHAgPSAoTWF0aC5zaW4odGhpcy5lbGFwc2VkU2VjICogNi41KSArIDEpICogMC41O1xuICAgICAgICB0aGlzLmNyaXNpc1Jpbmc/LnNldFNjYWxlKDEgKyBwICogMC4yOCk7XG4gICAgICAgIHRoaXMuY3Jpc2lzU3ByaXRlPy5zZXRTY2FsZSgwLjIxICsgcCAqIDAuMDMpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFJpc2luZyBlbWJlci9hc2ggbW90ZXMgd2hlbiBSZXZpc2lvbmlzdCBSZXNlbnRtZW50IGlzIGVsZXZhdGVkICg+IDUwKVxuICAgIGNvbnN0IHNjb3JjaExldmVsID0gUGhhc2VyLk1hdGguQ2xhbXAoKHRoaXMuY3VycmVudFJlc2VudG1lbnQgLSA0OCkgLyA0OCwgMCwgMSk7XG4gICAgaWYgKHNjb3JjaExldmVsID4gMC4wNSAmJiB0aGlzLmVtYmVycy5sZW5ndGggPCBNYXRoLmZsb29yKHNjb3JjaExldmVsICogMjgpKSB7XG4gICAgICBpZiAoTWF0aC5yYW5kb20oKSA8IHNjb3JjaExldmVsICogMC40NSkge1xuICAgICAgICB0aGlzLmVtYmVycy5wdXNoKHtcbiAgICAgICAgICB4OiBNYXRoLnJhbmRvbSgpICogdGhpcy5zY2FsZS53aWR0aCxcbiAgICAgICAgICB5OiB0aGlzLnNjYWxlLmhlaWdodCAqICgwLjY1ICsgTWF0aC5yYW5kb20oKSAqIDAuMzUpLFxuICAgICAgICAgIHZ4OiAoTWF0aC5yYW5kb20oKSAtIDAuNSkgKiAyNixcbiAgICAgICAgICB2eTogLSgxOCArIE1hdGgucmFuZG9tKCkgKiAzNCksXG4gICAgICAgICAgbGlmZTogMCxcbiAgICAgICAgICBtYXhMaWZlOiAxLjggKyBNYXRoLnJhbmRvbSgpICogMi4yLFxuICAgICAgICAgIHNpemU6IDEuOCArIE1hdGgucmFuZG9tKCkgKiAyLjQsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuZW1iZXJHcmFwaGljcy5jbGVhcigpO1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmVtYmVycy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3QgZSA9IHRoaXMuZW1iZXJzW2ldO1xuICAgICAgZS5saWZlICs9IGR0U2Vjb25kcztcbiAgICAgIGlmIChlLmxpZmUgPj0gZS5tYXhMaWZlKSB7XG4gICAgICAgIHRoaXMuZW1iZXJzLnNwbGljZShpLCAxKTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG4gICAgICBlLnggKz0gZS52eCAqIGR0U2Vjb25kcyArIE1hdGguc2luKHRoaXMuZWxhcHNlZFNlYyAqIDMgKyBpKSAqIDggKiBkdFNlY29uZHM7XG4gICAgICBlLnkgKz0gZS52eSAqIGR0U2Vjb25kcztcbiAgICAgIGNvbnN0IGFscGhhID0gTWF0aC5zaW4oKGUubGlmZSAvIGUubWF4TGlmZSkgKiBNYXRoLlBJKSAqIDAuNzIgKiBzY29yY2hMZXZlbDtcbiAgICAgIHRoaXMuZW1iZXJHcmFwaGljcy5maWxsU3R5bGUoaSAlIDIgPT09IDAgPyAweGU4NWQyMiA6IDB4ZjRhMjYxLCBhbHBoYSk7XG4gICAgICB0aGlzLmVtYmVyR3JhcGhpY3MuZmlsbENpcmNsZShlLngsIGUueSwgZS5zaXplKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhIC8gMTAwMCwgMC4xKTtcbiAgICB0aGlzLnN0ZXBTaW11bGF0aW9uKGR0KTtcbiAgfVxufVxuIiwgImltcG9ydCB7IENBVEVHT1JZX01FVEEsIENBVEVHT1JZX09SREVSLCBDTEFVU0VTLCBERUxFR0FUSU9OUyB9IGZyb20gJy4uL2RhdGEvdHJlYXR5RGF0YSc7XG5pbXBvcnQgeyBUcmVhdHlTaW11bGF0aW9uIH0gZnJvbSAnLi4vc2ltdWxhdGlvbi9lbmdpbmUnO1xuaW1wb3J0IHsgU291bmRNYW5hZ2VyIH0gZnJvbSAnLi4vYXVkaW8vc291bmRNYW5hZ2VyJztcbmltcG9ydCB7IENhdGVnb3J5SWQsIERlbGVnYXRpb25JZCwgTWV0cmljRGVsdGEsIFBvbGljeUNob2ljZSwgU2ltdWxhdGlvblN0YXRlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEh1ZENhbGxiYWNrcyB7XG4gIG9uU3RhcnRHYW1lOiAoKSA9PiB2b2lkO1xuICBvblNlYWxDbGF1c2U6IChjbGF1c2VJZDogc3RyaW5nLCBjaG9pY2VJZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvbkJhY2tyb29tRGVhbDogKGRlbGVnYXRpb25JZDogRGVsZWdhdGlvbklkKSA9PiB2b2lkO1xuICBvblJlc29sdmVDcmlzaXM6IChvcHRpb25JZDogc3RyaW5nKSA9PiB2b2lkO1xuICBvblJhdGlmeVRyZWF0eTogKCkgPT4gdm9pZDtcbiAgb25SZXN0YXJ0OiAoKSA9PiB2b2lkO1xufVxuXG5leHBvcnQgY2xhc3MgSHVkQ29udHJvbGxlciB7XG4gIHByaXZhdGUgcm9vdDogSFRNTEVsZW1lbnQ7XG4gIHByaXZhdGUgc2ltOiBUcmVhdHlTaW11bGF0aW9uO1xuICBwcml2YXRlIHNvdW5kOiBTb3VuZE1hbmFnZXI7XG4gIHByaXZhdGUgY2FsbGJhY2tzOiBIdWRDYWxsYmFja3M7XG4gIHByaXZhdGUgc2NlbmVSZWFkeSA9IGZhbHNlO1xuICBwcml2YXRlIGNyaXNpc01vZGFsT3BlbiA9IGZhbHNlO1xuICBwcml2YXRlIGxhc3RPcGVuZWRDcmlzaXNJZDogc3RyaW5nIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUga2V5ZG93bkhhbmRsZXI6IChlOiBLZXlib2FyZEV2ZW50KSA9PiB2b2lkO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIHJvb3Q6IEhUTUxFbGVtZW50LFxuICAgIHNpbTogVHJlYXR5U2ltdWxhdGlvbixcbiAgICBzb3VuZDogU291bmRNYW5hZ2VyLFxuICAgIGNhbGxiYWNrczogSHVkQ2FsbGJhY2tzXG4gICkge1xuICAgIHRoaXMucm9vdCA9IHJvb3Q7XG4gICAgdGhpcy5zaW0gPSBzaW07XG4gICAgdGhpcy5zb3VuZCA9IHNvdW5kO1xuICAgIHRoaXMuY2FsbGJhY2tzID0gY2FsbGJhY2tzO1xuXG4gICAgdGhpcy5rZXlkb3duSGFuZGxlciA9IChlOiBLZXlib2FyZEV2ZW50KSA9PiB0aGlzLmhhbmRsZUtleWRvd24oZSk7XG4gICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB0aGlzLmtleWRvd25IYW5kbGVyKTtcblxuICAgIHRoaXMuc2ltLnN1YnNjcmliZSgoc3RhdGUpID0+IHtcbiAgICAgIGlmIChzdGF0ZS5hY3RpdmVDcmlzaXNJZCAmJiBzdGF0ZS5hY3RpdmVDcmlzaXNJZCAhPT0gdGhpcy5sYXN0T3BlbmVkQ3Jpc2lzSWQpIHtcbiAgICAgICAgdGhpcy5sYXN0T3BlbmVkQ3Jpc2lzSWQgPSBzdGF0ZS5hY3RpdmVDcmlzaXNJZDtcbiAgICAgICAgdGhpcy5jcmlzaXNNb2RhbE9wZW4gPSB0cnVlO1xuICAgICAgfVxuICAgICAgaWYgKCFzdGF0ZS5hY3RpdmVDcmlzaXNJZCkge1xuICAgICAgICB0aGlzLmNyaXNpc01vZGFsT3BlbiA9IGZhbHNlO1xuICAgICAgfVxuICAgICAgdGhpcy5yZW5kZXIoc3RhdGUpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U3RhdGUoKSk7XG4gIH1cblxuICBwdWJsaWMgc2V0U2NlbmVSZWFkeShyZWFkeTogYm9vbGVhbik6IHZvaWQge1xuICAgIHRoaXMuc2NlbmVSZWFkeSA9IHJlYWR5O1xuICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFN0YXRlKCkpO1xuICB9XG5cbiAgcHVibGljIG9wZW5DcmlzaXNNb2RhbCgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zaW0uZ2V0U3RhdGUoKS5hY3RpdmVDcmlzaXNJZCkge1xuICAgICAgdGhpcy5jcmlzaXNNb2RhbE9wZW4gPSB0cnVlO1xuICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdwYXJjaG1lbnQnLCAwLjYpO1xuICAgICAgdGhpcy5yZW5kZXIodGhpcy5zaW0uZ2V0U3RhdGUoKSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIGRpc3Bvc2UoKTogdm9pZCB7XG4gICAgd2luZG93LnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2tleWRvd24nLCB0aGlzLmtleWRvd25IYW5kbGVyKTtcbiAgfVxuXG4gIHByaXZhdGUgaGFuZGxlS2V5ZG93bihlOiBLZXlib2FyZEV2ZW50KTogdm9pZCB7XG4gICAgY29uc3Qgc3RhdGUgPSB0aGlzLnNpbS5nZXRTdGF0ZSgpO1xuICAgIGlmIChlLmtleSA9PT0gJ20nIHx8IGUua2V5ID09PSAnTScpIHtcbiAgICAgIHRoaXMuc291bmQudG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5yZW5kZXIoc3RhdGUpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAndGl0bGUnICYmIChlLmtleSA9PT0gJ0VudGVyJyB8fCBlLmtleSA9PT0gJyAnKSkge1xuICAgICAgaWYgKHRoaXMuc2NlbmVSZWFkeSkge1xuICAgICAgICBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uU3RhcnRHYW1lKCk7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICdwbGF5aW5nJyAmJiAhdGhpcy5jcmlzaXNNb2RhbE9wZW4pIHtcbiAgICAgIGlmIChlLmtleSA+PSAnMScgJiYgZS5rZXkgPD0gJzQnKSB7XG4gICAgICAgIGNvbnN0IGlkeCA9IE51bWJlcihlLmtleSkgLSAxO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNSk7XG4gICAgICAgIHRoaXMuc2ltLnNldENhdGVnb3J5KENBVEVHT1JZX09SREVSW2lkeF0pO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZm9ybWF0RGVsdGFDaGlwKGxhYmVsOiBzdHJpbmcsIHZhbDogbnVtYmVyIHwgdW5kZWZpbmVkLCBpbnZlcnRHb29kID0gZmFsc2UpOiBzdHJpbmcge1xuICAgIGlmICghdmFsKSByZXR1cm4gJyc7XG4gICAgY29uc3QgaXNHb29kID0gaW52ZXJ0R29vZCA/IHZhbCA8IDAgOiB2YWwgPiAwO1xuICAgIGNvbnN0IHNpZ24gPSB2YWwgPiAwID8gJysnIDogJyc7XG4gICAgY29uc3QgY2xzID0gaXNHb29kID8gJ2NoaXAtcG9zJyA6ICdjaGlwLW5lZyc7XG4gICAgcmV0dXJuIGA8c3BhbiBjbGFzcz1cImltcGFjdC1jaGlwICR7Y2xzfVwiPiR7bGFiZWx9ICR7c2lnbn0ke3ZhbH08L3NwYW4+YDtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUHJvamVjdGlvblN2ZyhcbiAgICBzZXJpZXM6IEFycmF5PHsgeWVhcjogbnVtYmVyOyBlY29ub21pYzogbnVtYmVyOyBkZW1vY3JhdGljOiBudW1iZXI7IHJlc2VudG1lbnQ6IG51bWJlciB9PlxuICApOiBzdHJpbmcge1xuICAgIGNvbnN0IFcgPSAyMTY7XG4gICAgY29uc3QgSCA9IDY4O1xuICAgIGNvbnN0IHBhZFggPSAxMDtcbiAgICBjb25zdCBwYWRZID0gODtcbiAgICBjb25zdCBwbG90VyA9IFcgLSBwYWRYICogMjtcbiAgICBjb25zdCBwbG90SCA9IEggLSBwYWRZICogMjtcblxuICAgIGNvbnN0IHRvUGF0aCA9IChrZXk6ICdlY29ub21pYycgfCAnZGVtb2NyYXRpYycgfCAncmVzZW50bWVudCcpOiBzdHJpbmcgPT5cbiAgICAgIHNlcmllc1xuICAgICAgICAubWFwKChwdCwgaSkgPT4ge1xuICAgICAgICAgIGNvbnN0IHggPSBwYWRYICsgKGkgLyAoc2VyaWVzLmxlbmd0aCAtIDEpKSAqIHBsb3RXO1xuICAgICAgICAgIGNvbnN0IHkgPSBwYWRZICsgKDEgLSBwdFtrZXldIC8gMTAwKSAqIHBsb3RIO1xuICAgICAgICAgIHJldHVybiBgJHtpID09PSAwID8gJ00nIDogJ0wnfSR7eC50b0ZpeGVkKDEpfSwke3kudG9GaXhlZCgxKX1gO1xuICAgICAgICB9KVxuICAgICAgICAuam9pbignICcpO1xuXG4gICAgcmV0dXJuIGBcbiAgICAgIDxzdmcgY2xhc3M9XCJwcm9qLXN2Z1wiIHZpZXdCb3g9XCIwIDAgJHtXfSAke0h9XCIgYXJpYS1sYWJlbD1cIjE5MTkgdG8gMTkzOSBwcm9qZWN0aW9uIGNoYXJ0XCI+XG4gICAgICAgIDxsaW5lIHgxPVwiJHtwYWRYfVwiIHkxPVwiJHtwYWRZICsgcGxvdEggKiAwLjV9XCIgeDI9XCIke1cgLSBwYWRYfVwiIHkyPVwiJHtwYWRZICsgcGxvdEggKiAwLjV9XCIgc3Ryb2tlPVwicmdiYSg5MCw3Miw0NiwwLjI4KVwiIHN0cm9rZS1kYXNoYXJyYXk9XCIzLDNcIiBzdHJva2Utd2lkdGg9XCIxXCIvPlxuICAgICAgICA8cGF0aCBkPVwiJHt0b1BhdGgoJ2Vjb25vbWljJyl9XCIgZmlsbD1cIm5vbmVcIiBzdHJva2U9XCIjMmQ3YTUzXCIgc3Ryb2tlLXdpZHRoPVwiMi4yXCIgc3Ryb2tlLWxpbmVjYXA9XCJyb3VuZFwiIHN0cm9rZS1saW5lam9pbj1cInJvdW5kXCIvPlxuICAgICAgICA8cGF0aCBkPVwiJHt0b1BhdGgoJ2RlbW9jcmF0aWMnKX1cIiBmaWxsPVwibm9uZVwiIHN0cm9rZT1cIiMyNTRhN2NcIiBzdHJva2Utd2lkdGg9XCIyLjJcIiBzdHJva2UtbGluZWNhcD1cInJvdW5kXCIgc3Ryb2tlLWxpbmVqb2luPVwicm91bmRcIi8+XG4gICAgICAgIDxwYXRoIGQ9XCIke3RvUGF0aCgncmVzZW50bWVudCcpfVwiIGZpbGw9XCJub25lXCIgc3Ryb2tlPVwiI2E2MjYzOVwiIHN0cm9rZS13aWR0aD1cIjIuNFwiIHN0cm9rZS1saW5lY2FwPVwicm91bmRcIiBzdHJva2UtbGluZWpvaW49XCJyb3VuZFwiLz5cbiAgICAgIDwvc3ZnPlxuICAgICAgPGRpdiBjbGFzcz1cInByb2oteWVhcnNcIj5cbiAgICAgICAgPHNwYW4+MTkxOTwvc3Bhbj48c3Bhbj4xOTI0PC9zcGFuPjxzcGFuPjE5Mjk8L3NwYW4+PHNwYW4+MTkzNDwvc3Bhbj48c3Bhbj4xOTM5PC9zcGFuPlxuICAgICAgPC9kaXY+XG4gICAgYDtcbiAgfVxuXG4gIHB1YmxpYyByZW5kZXIoc3RhdGU6IFNpbXVsYXRpb25TdGF0ZSk6IHZvaWQge1xuICAgIGlmIChzdGF0ZS5zY3JlZW4gPT09ICd0aXRsZScpIHtcbiAgICAgIHRoaXMucmVuZGVyVGl0bGVTY3JlZW4oKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAoc3RhdGUuc2NyZWVuID09PSAnZ2FtZW92ZXInICYmIHN0YXRlLnZlcmRpY3QpIHtcbiAgICAgIHRoaXMucmVuZGVyVmVyZGljdFNjcmVlbihzdGF0ZSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXJQbGF5aW5nSHVkKHN0YXRlKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVGl0bGVTY3JlZW4oKTogdm9pZCB7XG4gICAgY29uc3QgZGlzYWJsZWRBdHRyID0gdGhpcy5zY2VuZVJlYWR5ID8gJycgOiAnZGlzYWJsZWQnO1xuICAgIGNvbnN0IGJ0bkxhYmVsID0gdGhpcy5zY2VuZVJlYWR5ID8gJ09QRU4gQ09ORkVSRU5DRScgOiAnUFJFUEFSSU5HIFRBQkxFLi4uJztcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWRvc3NpZXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUtc2VhbC1iYWRnZVwiPlxuICAgICAgICAgICAgPGltZyBzcmM9XCJhc3NldHMvc3ByaXRlcy93YXhfc2VhbF9zdGFtcC5wbmdcIiBhbHQ9XCJWZXJzYWlsbGVzIFdheCBTZWFsXCIgLz5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidGl0bGUta2lja2VyXCI+UEFSSVMgUEVBQ0UgQ09ORkVSRU5DRSBcdTAwQjcgMTkxOTwvZGl2PlxuICAgICAgICAgIDxoMSBjbGFzcz1cInRpdGxlLWhlYWRpbmdcIj5WZXJzYWlsbGVzIFRyZWF0eSBUYWJsZSAxOTE5PC9oMT5cbiAgICAgICAgICA8cCBjbGFzcz1cInRpdGxlLXN1YnRpdGxlXCI+XG4gICAgICAgICAgICBEcmFmdCB0ZXJyaXRvcmlhbCBib3JkZXJzLCByZXBhcmF0aW9ucywgY29sbGVjdGl2ZSBzZWN1cml0eSwgYW5kIGNvbG9uaWFsIG1hbmRhdGVzIHdoaWxlIGtlZXBpbmcgY29tcGV0aW5nIGRlbGVnYXRpb25zIGF0IHRoZSB0YWJsZVx1MjAxNGFuZCBwcm9qZWN0IEV1cm9wZSdzIGZhdGUgZnJvbSAxOTE5IHRvIDE5MzkuXG4gICAgICAgICAgPC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0aXRsZS1waWxsYXJzXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLXBpbGxcIj48c3Ryb25nPjQgRGVsZWdhdGlvbnM8L3N0cm9uZz48c3Bhbj5QcmV2ZW50IHdhbGtvdXRzIHZpYSBkaXBsb21hY3kgJmFtcDsgYmFja3Jvb20gZGVhbHM8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLXBpbGxcIj48c3Ryb25nPjggVHJlYXR5IENsYXVzZXM8L3N0cm9uZz48c3Bhbj5TdGFtcCB3YXggc2VhbHMgb24gYmluZGluZyBoaXN0b3JpY2FsIHRyYWRlLW9mZnM8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGlsbGFyLXBpbGxcIj48c3Ryb25nPjE5MTlcdTIwMTMxOTM5IEVuZ2luZTwvc3Ryb25nPjxzcGFuPlNpbXVsYXRlIHN0YWJpbGl0eSwgZGVtb2NyYWN5ICZhbXA7IHJlc2VudG1lbnQ8L3NwYW4+PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInRpdGxlLWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tc3RhcnQtZ2FtZVwiIGNsYXNzPVwiYnRuLXdheC1wcmltYXJ5XCIgJHtkaXNhYmxlZEF0dHJ9PiR7YnRuTGFiZWx9PC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIGNvbnN0IHN0YXJ0QnRuID0gdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tc3RhcnQtZ2FtZScpIGFzIEhUTUxCdXR0b25FbGVtZW50IHwgbnVsbDtcbiAgICBzdGFydEJ0bj8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuc2NlbmVSZWFkeSkgcmV0dXJuO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25TdGFydEdhbWUoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyUGxheWluZ0h1ZChzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgY29uc3Qgc2VsZWN0ZWRDbGF1c2UgPSB0aGlzLnNpbS5nZXRDbGF1c2Uoc3RhdGUuc2VsZWN0ZWRDbGF1c2VJZCkgPz8gQ0xBVVNFU1swXTtcbiAgICBjb25zdCBzZWFsZWRDb3VudCA9IHRoaXMuc2ltLmdldFNlYWxlZENvdW50KCk7XG4gICAgY29uc3QgY2FuUmF0aWZ5ID0gdGhpcy5zaW0uY2FuUmF0aWZ5KCk7XG4gICAgY29uc3QgYWN0aXZlQ3Jpc2lzID0gdGhpcy5zaW0uZ2V0QWN0aXZlQ3Jpc2lzKCk7XG5cbiAgICAvLyBEZXRlcm1pbmUgaG92ZXJlZCBjaG9pY2UgcHJldmlldyBkZWx0YVxuICAgIGxldCBwcmV2aWV3RGVsdGE6IE1ldHJpY0RlbHRhIHwgbnVsbCA9IG51bGw7XG4gICAgaWYgKHN0YXRlLmhvdmVyZWRDaG9pY2VJZCkge1xuICAgICAgY29uc3QgaG92ZXJlZENob2ljZSA9IHNlbGVjdGVkQ2xhdXNlLmNob2ljZXMuZmluZCgoYykgPT4gYy5pZCA9PT0gc3RhdGUuaG92ZXJlZENob2ljZUlkKTtcbiAgICAgIGlmIChob3ZlcmVkQ2hvaWNlICYmIHN0YXRlLnNlYWxlZENsYXVzZXNbc2VsZWN0ZWRDbGF1c2UuaWRdICE9PSBob3ZlcmVkQ2hvaWNlLmlkKSB7XG4gICAgICAgIHByZXZpZXdEZWx0YSA9IGhvdmVyZWRDaG9pY2UuZWZmZWN0cztcbiAgICAgIH1cbiAgICB9XG4gICAgY29uc3QgcHJldmlldyA9IHRoaXMuc2ltLnByZXZpZXdFZmZlY3RzKHByZXZpZXdEZWx0YSk7XG4gICAgY29uc3QgcHJvalNlcmllcyA9IHRoaXMuc2ltLmNvbXB1dGVQcm9qZWN0aW9uU2VyaWVzKHtcbiAgICAgIGVjb25vbWljU3RhYmlsaXR5OiBwcmV2aWV3LmVjb25vbWljU3RhYmlsaXR5LFxuICAgICAgZGVtb2NyYXRpY1Jlc2lsaWVuY2U6IHByZXZpZXcuZGVtb2NyYXRpY1Jlc2lsaWVuY2UsXG4gICAgICByZXZpc2lvbmlzdFJlc2VudG1lbnQ6IHByZXZpZXcucmV2aXNpb25pc3RSZXNlbnRtZW50LFxuICAgIH0pO1xuXG4gICAgY29uc3QgaXNNdXRlZCA9IHRoaXMuc291bmQuaXNNdXRlZCgpO1xuICAgIGNvbnN0IGhpZ2hUZW5zaW9uID0gc3RhdGUucmV2aXNpb25pc3RSZXNlbnRtZW50ID49IDU2O1xuXG4gICAgLy8gRGVsZWdhdGlvbnMgSFRNTFxuICAgIGNvbnN0IGRlbGVnYXRpb25zSHRtbCA9IERFTEVHQVRJT05TLm1hcCgoZCkgPT4ge1xuICAgICAgY29uc3QgdmFsID0gc3RhdGUuZGVsZWdhdGlvbnNbZC5pZF07XG4gICAgICBjb25zdCBuZXh0VmFsID0gcHJldmlldy5kZWxlZ2F0aW9uc1tkLmlkXTtcbiAgICAgIGNvbnN0IGRpZmYgPSBuZXh0VmFsIC0gdmFsO1xuICAgICAgY29uc3Qgd2FybiA9IHZhbCA8IDI4O1xuICAgICAgY29uc3QgY2FuRGVhbCA9IHN0YXRlLnBvbGl0aWNhbENhcGl0YWwgPj0gZC5iYWNrcm9vbURlYWwuY2FwaXRhbENvc3QgJiYgIWFjdGl2ZUNyaXNpcztcbiAgICAgIGNvbnN0IGRpZmZCYWRnZSA9XG4gICAgICAgIGRpZmYgIT09IDBcbiAgICAgICAgICA/IGA8c3BhbiBjbGFzcz1cIm1ldGVyLWRlbHRhICR7ZGlmZiA+IDAgPyAncG9zJyA6ICduZWcnfVwiPiR7ZGlmZiA+IDAgPyAnKycgOiAnJ30ke2RpZmZ9PC9zcGFuPmBcbiAgICAgICAgICA6ICcnO1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cImRlbGVnYXRpb24tcm93ICR7d2FybiA/ICd3YWxrb3V0LXdhcm4nIDogJyd9XCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImRlbC1oZWFkXCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImRlbC1uYW1lXCI+PHNwYW4gY2xhc3M9XCJkZWwtZG90XCIgc3R5bGU9XCJiYWNrZ3JvdW5kOiR7ZC5jb2xvckhleH1cIj48L3NwYW4+JHtkLm5hbWV9PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJkZWwtdmFsXCI+JHt2YWx9JSAke2RpZmZCYWRnZX08L3NwYW4+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLXRyYWNrXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwibWV0ZXItZmlsbFwiIHN0eWxlPVwid2lkdGg6JHt2YWx9JTsgYmFja2dyb3VuZDoke3dhcm4gPyAnI2MxMjkyZScgOiBkLmNvbG9ySGV4fVwiPjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJkZWwtZm9vdFwiPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJkZWwtcHJpb3JpdHlcIj4ke3dhcm4gPyAnV2Fsa291dCByaXNrIScgOiBkLnByaW9yaXR5fTwvc3Bhbj5cbiAgICAgICAgICAgIDxidXR0b25cbiAgICAgICAgICAgICAgY2xhc3M9XCJidG4tZGVhbFwiXG4gICAgICAgICAgICAgIGRhdGEtZGVhbD1cIiR7ZC5pZH1cIlxuICAgICAgICAgICAgICB0aXRsZT1cIiR7ZC5iYWNrcm9vbURlYWwudGl0bGV9OiAke2QuYmFja3Jvb21EZWFsLmRlc2NyaXB0aW9ufSAoQ29zdDogJHtkLmJhY2tyb29tRGVhbC5jYXBpdGFsQ29zdH0gQ2FwKVwiXG4gICAgICAgICAgICAgICR7Y2FuRGVhbCA/ICcnIDogJ2Rpc2FibGVkJ31cbiAgICAgICAgICAgID5EZWFsICgtJHtkLmJhY2tyb29tRGVhbC5jYXBpdGFsQ29zdH0pPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgYDtcbiAgICB9KS5qb2luKCcnKTtcblxuICAgIC8vIFByb2plY3Rpb24gbWV0ZXJzIEhUTUxcbiAgICBjb25zdCByZW5kZXJQcm9qTWV0ZXIgPSAoXG4gICAgICBsYWJlbDogc3RyaW5nLFxuICAgICAgY3VyOiBudW1iZXIsXG4gICAgICBueHQ6IG51bWJlcixcbiAgICAgIGNvbG9yOiBzdHJpbmcsXG4gICAgICBpbnZlcnRHb29kID0gZmFsc2VcbiAgICApID0+IHtcbiAgICAgIGNvbnN0IGRpZmYgPSBueHQgLSBjdXI7XG4gICAgICBjb25zdCBpc0dvb2QgPSBpbnZlcnRHb29kID8gZGlmZiA8IDAgOiBkaWZmID4gMDtcbiAgICAgIGNvbnN0IGRpZmZTcGFuID1cbiAgICAgICAgZGlmZiAhPT0gMFxuICAgICAgICAgID8gYDxzcGFuIGNsYXNzPVwibWV0ZXItZGVsdGEgJHtpc0dvb2QgPyAncG9zJyA6ICduZWcnfVwiPiR7ZGlmZiA+IDAgPyAnKycgOiAnJ30ke2RpZmZ9PC9zcGFuPmBcbiAgICAgICAgICA6ICcnO1xuICAgICAgcmV0dXJuIGBcbiAgICAgICAgPGRpdiBjbGFzcz1cInByb2otbWV0ZXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvai1tZXRlci1oZWFkXCI+XG4gICAgICAgICAgICA8c3Bhbj4ke2xhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgIDxzdHJvbmc+JHtjdXJ9JSAke2RpZmZTcGFufTwvc3Ryb25nPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJtZXRlci10cmFja1wiPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cIm1ldGVyLWZpbGxcIiBzdHlsZT1cIndpZHRoOiR7Y3VyfSU7IGJhY2tncm91bmQ6JHtjb2xvcn1cIj48L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9kaXY+XG4gICAgICBgO1xuICAgIH07XG5cbiAgICAvLyBDYXRlZ29yeSB0YWJzIEhUTUxcbiAgICBjb25zdCB0YWJzSHRtbCA9IENBVEVHT1JZX09SREVSLm1hcCgoY2F0SWQ6IENhdGVnb3J5SWQsIGlkeDogbnVtYmVyKSA9PiB7XG4gICAgICBjb25zdCBtZXRhID0gQ0FURUdPUllfTUVUQVtjYXRJZF07XG4gICAgICBjb25zdCBjYXRDbGF1c2VzID0gQ0xBVVNFUy5maWx0ZXIoKGMpID0+IGMuY2F0ZWdvcnkgPT09IGNhdElkKTtcbiAgICAgIGNvbnN0IGNhdFNlYWxlZCA9IGNhdENsYXVzZXMuZmlsdGVyKChjKSA9PiBCb29sZWFuKHN0YXRlLnNlYWxlZENsYXVzZXNbYy5pZF0pKS5sZW5ndGg7XG4gICAgICBjb25zdCBpc0FjdGl2ZSA9IHN0YXRlLmFjdGl2ZUNhdGVnb3J5ID09PSBjYXRJZDtcbiAgICAgIHJldHVybiBgXG4gICAgICAgIDxidXR0b24gY2xhc3M9XCJjYXQtdGFiICR7aXNBY3RpdmUgPyAnYWN0aXZlJyA6ICcnfVwiIGRhdGEtY2F0PVwiJHtjYXRJZH1cIj5cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhdC1yb21hblwiPiR7bWV0YS5yb21hbn0uPC9zcGFuPiAke21ldGEuc2hvcnRMYWJlbH1cbiAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhdC1jb3VudCAke2NhdFNlYWxlZCA9PT0gY2F0Q2xhdXNlcy5sZW5ndGggPyAnZG9uZScgOiAnJ31cIj4ke2NhdFNlYWxlZH0vJHtjYXRDbGF1c2VzLmxlbmd0aH08L3NwYW4+XG4gICAgICAgICAgPHNwYW4gY2xhc3M9XCJzci1vbmx5XCI+S2V5ICR7aWR4ICsgMX08L3NwYW4+XG4gICAgICAgIDwvYnV0dG9uPlxuICAgICAgYDtcbiAgICB9KS5qb2luKCcnKTtcblxuICAgIC8vIENsYXVzZXMgaW5zaWRlIGFjdGl2ZSBjYXRlZ29yeVxuICAgIGNvbnN0IGFjdGl2ZUNhdENsYXVzZXMgPSBDTEFVU0VTLmZpbHRlcigoYykgPT4gYy5jYXRlZ29yeSA9PT0gc3RhdGUuYWN0aXZlQ2F0ZWdvcnkpO1xuICAgIGNvbnN0IGNsYXVzZVBpbGxzSHRtbCA9IGFjdGl2ZUNhdENsYXVzZXNcbiAgICAgIC5tYXAoKGMpID0+IHtcbiAgICAgICAgY29uc3QgaXNTZWxlY3RlZCA9IGMuaWQgPT09IHNlbGVjdGVkQ2xhdXNlLmlkO1xuICAgICAgICBjb25zdCBpc1NlYWxlZCA9IEJvb2xlYW4oc3RhdGUuc2VhbGVkQ2xhdXNlc1tjLmlkXSk7XG4gICAgICAgIHJldHVybiBgXG4gICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNsYXVzZS1waWxsICR7aXNTZWxlY3RlZCA/ICdhY3RpdmUnIDogJyd9ICR7aXNTZWFsZWQgPyAnc2VhbGVkJyA6ICcnfVwiIGRhdGEtY2xhdXNlPVwiJHtjLmlkfVwiPlxuICAgICAgICAgICAgJHtpc1NlYWxlZCA/ICc8c3BhbiBjbGFzcz1cIndheC1taW5pXCI+XHUyNUNGPC9zcGFuPiAnIDogJyd9JHtjLnRpdGxlfVxuICAgICAgICAgIDwvYnV0dG9uPlxuICAgICAgICBgO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIC8vIFBvbGljeSBjaG9pY2VzIEhUTUxcbiAgICBjb25zdCBjdXJyZW50U2VhbGVkQ2hvaWNlSWQgPSBzdGF0ZS5zZWFsZWRDbGF1c2VzW3NlbGVjdGVkQ2xhdXNlLmlkXTtcbiAgICBjb25zdCBjaG9pY2VzSHRtbCA9IHNlbGVjdGVkQ2xhdXNlLmNob2ljZXNcbiAgICAgIC5tYXAoKGNoOiBQb2xpY3lDaG9pY2UpID0+IHtcbiAgICAgICAgY29uc3QgaXNTZWFsZWRDaG9pY2UgPSBjdXJyZW50U2VhbGVkQ2hvaWNlSWQgPT09IGNoLmlkO1xuICAgICAgICBjb25zdCBpc0FtZW5kaW5nID0gQm9vbGVhbihjdXJyZW50U2VhbGVkQ2hvaWNlSWQpICYmICFpc1NlYWxlZENob2ljZTtcbiAgICAgICAgY29uc3Qgc3RhbmNlTGFiZWwgPVxuICAgICAgICAgIGNoLnN0YW5jZSA9PT0gJ2hhcnNoJ1xuICAgICAgICAgICAgPyAnSGFyZGxpbmUnXG4gICAgICAgICAgICA6IGNoLnN0YW5jZSA9PT0gJ21vZGVyYXRlJ1xuICAgICAgICAgICAgICA/ICdDb21wcm9taXNlJ1xuICAgICAgICAgICAgICA6ICdGb3VydGVlbiBQb2ludHMnO1xuXG4gICAgICAgIGNvbnN0IGNoaXBzID0gW1xuICAgICAgICAgIHRoaXMuZm9ybWF0RGVsdGFDaGlwKCdFY29uJywgY2guZWZmZWN0cy5lY29ub21pYyksXG4gICAgICAgICAgdGhpcy5mb3JtYXREZWx0YUNoaXAoJ0RlbScsIGNoLmVmZmVjdHMuZGVtb2NyYXRpYyksXG4gICAgICAgICAgdGhpcy5mb3JtYXREZWx0YUNoaXAoJ1Jlc2VudCcsIGNoLmVmZmVjdHMucmVzZW50bWVudCwgdHJ1ZSksXG4gICAgICAgICAgY2guZWZmZWN0cy5kZWxlZ2F0aW9ucz8udXMgPyB0aGlzLmZvcm1hdERlbHRhQ2hpcCgnVVMnLCBjaC5lZmZlY3RzLmRlbGVnYXRpb25zLnVzKSA6ICcnLFxuICAgICAgICAgIGNoLmVmZmVjdHMuZGVsZWdhdGlvbnM/LmZyYW5jZSA/IHRoaXMuZm9ybWF0RGVsdGFDaGlwKCdGUicsIGNoLmVmZmVjdHMuZGVsZWdhdGlvbnMuZnJhbmNlKSA6ICcnLFxuICAgICAgICAgIGNoLmVmZmVjdHMuZGVsZWdhdGlvbnM/LmJyaXRhaW4gPyB0aGlzLmZvcm1hdERlbHRhQ2hpcCgnVUsnLCBjaC5lZmZlY3RzLmRlbGVnYXRpb25zLmJyaXRhaW4pIDogJycsXG4gICAgICAgICAgY2guZWZmZWN0cy5kZWxlZ2F0aW9ucz8uY29sb25pYWwgPyB0aGlzLmZvcm1hdERlbHRhQ2hpcCgnQ09MJywgY2guZWZmZWN0cy5kZWxlZ2F0aW9ucy5jb2xvbmlhbCkgOiAnJyxcbiAgICAgICAgXVxuICAgICAgICAgIC5maWx0ZXIoQm9vbGVhbilcbiAgICAgICAgICAuam9pbignJyk7XG5cbiAgICAgICAgY29uc3QgYnRuVGV4dCA9IGlzU2VhbGVkQ2hvaWNlXG4gICAgICAgICAgPyAnU2VhbGVkIFx1MjcxMydcbiAgICAgICAgICA6IGlzQW1lbmRpbmdcbiAgICAgICAgICAgID8gJ0FtZW5kICgtMTUgQ2FwKSdcbiAgICAgICAgICAgIDogJ1N0YW1wICYgU2VhbCc7XG4gICAgICAgIGNvbnN0IGRpc2FibGVkID1cbiAgICAgICAgICBpc1NlYWxlZENob2ljZSB8fFxuICAgICAgICAgIEJvb2xlYW4oYWN0aXZlQ3Jpc2lzKSB8fFxuICAgICAgICAgIChpc0FtZW5kaW5nICYmIHN0YXRlLnBvbGl0aWNhbENhcGl0YWwgPCAxNSk7XG5cbiAgICAgICAgcmV0dXJuIGBcbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9saWN5LWNhcmQgc3RhbmNlLSR7Y2guc3RhbmNlfSAke2lzU2VhbGVkQ2hvaWNlID8gJ2lzLXNlYWxlZCcgOiAnJ31cIiBkYXRhLWhvdmVyLWNob2ljZT1cIiR7Y2guaWR9XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9saWN5LWhlYWRcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJzdGFuY2UtdGFnIHN0YW5jZS0ke2NoLnN0YW5jZX1cIj4ke3N0YW5jZUxhYmVsfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHN0cm9uZyBjbGFzcz1cInBvbGljeS10aXRsZVwiPiR7Y2gubGFiZWx9PC9zdHJvbmc+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxwIGNsYXNzPVwicG9saWN5LXN1bW1hcnlcIj4ke2NoLnN1bW1hcnl9PC9wPlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cInBvbGljeS1jaGlwc1wiPiR7Y2hpcHN9PC9kaXY+XG4gICAgICAgICAgICA8YnV0dG9uXG4gICAgICAgICAgICAgIGNsYXNzPVwiYnRuLXNlYWwgJHtpc1NlYWxlZENob2ljZSA/ICdzZWFsZWQtYnRuJyA6ICcnfVwiXG4gICAgICAgICAgICAgIGRhdGEtc2VhbC1jbGF1c2U9XCIke3NlbGVjdGVkQ2xhdXNlLmlkfVwiXG4gICAgICAgICAgICAgIGRhdGEtc2VhbC1jaG9pY2U9XCIke2NoLmlkfVwiXG4gICAgICAgICAgICAgICR7ZGlzYWJsZWQgPyAnZGlzYWJsZWQnIDogJyd9XG4gICAgICAgICAgICA+JHtidG5UZXh0fTwvYnV0dG9uPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICBgO1xuICAgICAgfSlcbiAgICAgIC5qb2luKCcnKTtcblxuICAgIC8vIEFjdGl2ZSBjcmlzaXMgbW9kYWwgSFRNTFxuICAgIGNvbnN0IGNyaXNpc01vZGFsSHRtbCA9XG4gICAgICBhY3RpdmVDcmlzaXMgJiYgdGhpcy5jcmlzaXNNb2RhbE9wZW5cbiAgICAgICAgPyBgXG4gICAgICA8ZGl2IGNsYXNzPVwibW9kYWwtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy1tb2RhbFwiPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtaGVhZGVyXCI+XG4gICAgICAgICAgICA8aW1nIHNyYz1cImFzc2V0cy9zcHJpdGVzL2NyaXNpc19tYXJrZXIucG5nXCIgYWx0PVwiQ3Jpc2lzXCIgY2xhc3M9XCJjcmlzaXMtaWNvblwiIC8+XG4gICAgICAgICAgICA8ZGl2PlxuICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY3Jpc2lzLWtpY2tlclwiPlJFR0lPTkFMIEJPUkRFUiBGTEFTSFBPSU5UIFx1MDBCNyAke2FjdGl2ZUNyaXNpcy5yZWdpb25OYW1lLnRvVXBwZXJDYXNlKCl9PC9kaXY+XG4gICAgICAgICAgICAgIDxoMiBjbGFzcz1cImNyaXNpcy10aXRsZVwiPiR7YWN0aXZlQ3Jpc2lzLnRpdGxlfTwvaDI+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8cCBjbGFzcz1cImNyaXNpcy1kZXNjXCI+JHthY3RpdmVDcmlzaXMuZGVzY3JpcHRpb259PC9wPlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJjcmlzaXMtb3B0aW9uc1wiPlxuICAgICAgICAgICAgJHthY3RpdmVDcmlzaXMub3B0aW9uc1xuICAgICAgICAgICAgICAubWFwKChvcHQpID0+IHtcbiAgICAgICAgICAgICAgICBjb25zdCBjYW5BZmZvcmQgPSBzdGF0ZS5wb2xpdGljYWxDYXBpdGFsID49IG9wdC5jYXBpdGFsQ29zdDtcbiAgICAgICAgICAgICAgICBjb25zdCBjaGlwcyA9IFtcbiAgICAgICAgICAgICAgICAgIHRoaXMuZm9ybWF0RGVsdGFDaGlwKCdFY29uJywgb3B0LmVmZmVjdHMuZWNvbm9taWMpLFxuICAgICAgICAgICAgICAgICAgdGhpcy5mb3JtYXREZWx0YUNoaXAoJ0RlbScsIG9wdC5lZmZlY3RzLmRlbW9jcmF0aWMpLFxuICAgICAgICAgICAgICAgICAgdGhpcy5mb3JtYXREZWx0YUNoaXAoJ1Jlc2VudCcsIG9wdC5lZmZlY3RzLnJlc2VudG1lbnQsIHRydWUpLFxuICAgICAgICAgICAgICAgICAgb3B0LmVmZmVjdHMuZGVsZWdhdGlvbnM/LnVzID8gdGhpcy5mb3JtYXREZWx0YUNoaXAoJ1VTJywgb3B0LmVmZmVjdHMuZGVsZWdhdGlvbnMudXMpIDogJycsXG4gICAgICAgICAgICAgICAgICBvcHQuZWZmZWN0cy5kZWxlZ2F0aW9ucz8uZnJhbmNlID8gdGhpcy5mb3JtYXREZWx0YUNoaXAoJ0ZSJywgb3B0LmVmZmVjdHMuZGVsZWdhdGlvbnMuZnJhbmNlKSA6ICcnLFxuICAgICAgICAgICAgICAgICAgb3B0LmVmZmVjdHMuZGVsZWdhdGlvbnM/LmJyaXRhaW4gPyB0aGlzLmZvcm1hdERlbHRhQ2hpcCgnVUsnLCBvcHQuZWZmZWN0cy5kZWxlZ2F0aW9ucy5icml0YWluKSA6ICcnLFxuICAgICAgICAgICAgICAgICAgb3B0LmVmZmVjdHMuZGVsZWdhdGlvbnM/LmNvbG9uaWFsID8gdGhpcy5mb3JtYXREZWx0YUNoaXAoJ0NPTCcsIG9wdC5lZmZlY3RzLmRlbGVnYXRpb25zLmNvbG9uaWFsKSA6ICcnLFxuICAgICAgICAgICAgICAgIF1cbiAgICAgICAgICAgICAgICAgIC5maWx0ZXIoQm9vbGVhbilcbiAgICAgICAgICAgICAgICAgIC5qb2luKCcnKTtcbiAgICAgICAgICAgICAgICByZXR1cm4gYFxuICAgICAgICAgICAgICAgICAgPGJ1dHRvbiBjbGFzcz1cImNyaXNpcy1vcHQtYnRuXCIgZGF0YS1jcmlzaXMtb3B0PVwiJHtvcHQuaWR9XCIgJHtjYW5BZmZvcmQgPyAnJyA6ICdkaXNhYmxlZCd9PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY3Jpc2lzLW9wdC10b3BcIj5cbiAgICAgICAgICAgICAgICAgICAgICA8c3Ryb25nPiR7b3B0LmxhYmVsfTwvc3Ryb25nPlxuICAgICAgICAgICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiY2FwLWNvc3RcIj4ke29wdC5jYXBpdGFsQ29zdCA+IDAgPyBgLSR7b3B0LmNhcGl0YWxDb3N0fSBDYXBgIDogJ05vIENhcCBDb3N0J308L3NwYW4+XG4gICAgICAgICAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY3Jpc2lzLW9wdC1kZXNjXCI+JHtvcHQuZGVzY3JpcHRpb259PC9kaXY+XG4gICAgICAgICAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwb2xpY3ktY2hpcHNcIj4ke2NoaXBzfTwvZGl2PlxuICAgICAgICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgICAgICAgYDtcbiAgICAgICAgICAgICAgfSlcbiAgICAgICAgICAgICAgLmpvaW4oJycpfVxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICA8L2Rpdj5cbiAgICAgIDwvZGl2PlxuICAgIGBcbiAgICAgICAgOiAnJztcblxuICAgIHRoaXMucm9vdC5pbm5lckhUTUwgPSBgXG4gICAgICA8ZGl2IGNsYXNzPVwiaHVkLXNoZWxsICR7aGlnaFRlbnNpb24gPyAndGVuc2lvbi1oaWdoJyA6ICcnfVwiPlxuICAgICAgICA8IS0tIFRPUCBESVBMT01BVElDIEJBUiAtLT5cbiAgICAgICAgPGhlYWRlciBjbGFzcz1cImh1ZC10b3BiYXJcIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidG9wLWxlZnRcIj5cbiAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwidG9wLWNyZXN0XCI+VkVSU0FJTExFUyAxOTE5PC9zcGFuPlxuICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJ0b3AtcHJvZ3Jlc3NcIj5DbGF1c2VzIFNlYWxlZDogPHN0cm9uZz4ke3NlYWxlZENvdW50fSAvICR7Q0xBVVNFUy5sZW5ndGh9PC9zdHJvbmc+PC9zcGFuPlxuICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ0b3AtY2VudGVyXCI+XG4gICAgICAgICAgICAke1xuICAgICAgICAgICAgICBhY3RpdmVDcmlzaXNcbiAgICAgICAgICAgICAgICA/IGA8YnV0dG9uIGlkPVwiYnRuLW9wZW4tY3Jpc2lzXCIgY2xhc3M9XCJidG4tY3Jpc2lzLWFsZXJ0XCI+ISBGTEFTSFBPSU5UOiAke2FjdGl2ZUNyaXNpcy50aXRsZX0gXHUyMDE0IFJlc3BvbmQ8L2J1dHRvbj5gXG4gICAgICAgICAgICAgICAgOiBgPHNwYW4gY2xhc3M9XCJkaXNwYXRjaC10aWNrZXJcIj4ke3N0YXRlLmxhc3RFdmVudE1lc3NhZ2V9PC9zcGFuPmBcbiAgICAgICAgICAgIH1cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwidG9wLXJpZ2h0XCI+XG4gICAgICAgICAgICA8c3BhbiBjbGFzcz1cImNhcGl0YWwtcGlsbFwiIHRpdGxlPVwiUG9saXRpY2FsIENhcGl0YWwgdXNlZCBmb3IgQmFja3Jvb20gRGVhbHMsIENyaXNpcyBSZXNwb25zZXMgJiBBbWVuZG1lbnRzXCI+XG4gICAgICAgICAgICAgIENhcGl0YWw6IDxzdHJvbmc+JHtzdGF0ZS5wb2xpdGljYWxDYXBpdGFsfTwvc3Ryb25nPlxuICAgICAgICAgICAgPC9zcGFuPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1tdXRlXCIgY2xhc3M9XCJidG4taWNvblwiIHRpdGxlPVwiVG9nZ2xlIEF1ZGlvIChNKVwiPiR7aXNNdXRlZCA/ICdBdWRpbzogT2ZmJyA6ICdBdWRpbzogT24nfTwvYnV0dG9uPlxuICAgICAgICAgICAgPGJ1dHRvbiBpZD1cImJ0bi1yZXN0YXJ0XCIgY2xhc3M9XCJidG4taWNvblwiIHRpdGxlPVwiUmVzdGFydCBDb25mZXJlbmNlXCI+UmVzZXQ8L2J1dHRvbj5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgPC9oZWFkZXI+XG5cbiAgICAgICAgPCEtLSBNSURETEUgV09SS1NQQUNFOiBMRUZUIERFTEVHQVRJT05TICsgUklHSFQgUFJPSkVDVElPTiAtLT5cbiAgICAgICAgPGRpdiBjbGFzcz1cImh1ZC1taWRkbGVcIj5cbiAgICAgICAgICA8YXNpZGUgY2xhc3M9XCJwYW5lbCBwYW5lbC1sZWZ0XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicGFuZWwtdGl0bGVcIj5EZWxlZ2F0aW9ucyAmYW1wOyBEZWFsczwvZGl2PlxuICAgICAgICAgICAgPGRpdiBjbGFzcz1cImRlbGVnYXRpb24tbGlzdFwiPiR7ZGVsZWdhdGlvbnNIdG1sfTwvZGl2PlxuICAgICAgICAgIDwvYXNpZGU+XG5cbiAgICAgICAgICA8YXNpZGUgY2xhc3M9XCJwYW5lbCBwYW5lbC1yaWdodCAke2hpZ2hUZW5zaW9uID8gJ3BhbmVsLXNjb3JjaCcgOiAnJ31cIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwYW5lbC10aXRsZVwiPjE5MTlcdTIwMTMxOTM5IFByb2plY3Rpb248L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJwcm9qLW1ldGVyc1wiPlxuICAgICAgICAgICAgICAke3JlbmRlclByb2pNZXRlcignRWNvbm9taWMgU3RhYmlsaXR5Jywgc3RhdGUuZWNvbm9taWNTdGFiaWxpdHksIHByZXZpZXcuZWNvbm9taWNTdGFiaWxpdHksICcjMmQ3YTUzJyl9XG4gICAgICAgICAgICAgICR7cmVuZGVyUHJvak1ldGVyKCdEZW1vY3JhdGljIFJlc2lsaWVuY2UnLCBzdGF0ZS5kZW1vY3JhdGljUmVzaWxpZW5jZSwgcHJldmlldy5kZW1vY3JhdGljUmVzaWxpZW5jZSwgJyMyNTRhN2MnKX1cbiAgICAgICAgICAgICAgJHtyZW5kZXJQcm9qTWV0ZXIoJ1JldmlzaW9uaXN0IFJlc2VudG1lbnQnLCBzdGF0ZS5yZXZpc2lvbmlzdFJlc2VudG1lbnQsIHByZXZpZXcucmV2aXNpb25pc3RSZXNlbnRtZW50LCAnI2E2MjYzOScsIHRydWUpfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwicHJvai1jaGFydC13cmFwXCI+XG4gICAgICAgICAgICAgICR7dGhpcy5yZW5kZXJQcm9qZWN0aW9uU3ZnKHByb2pTZXJpZXMpfVxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwib3V0bG9vay1iYW5uZXIgJHtoaWdoVGVuc2lvbiA/ICdkYW5nZXInIDogJyd9XCI+JHt0aGlzLnNpbS5nZXRPdXRsb29rSGVhZGxpbmUoKX08L2Rpdj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcmF0aWZ5XCIgY2xhc3M9XCJidG4tcmF0aWZ5ICR7Y2FuUmF0aWZ5ID8gJ3JlYWR5JyA6ICcnfVwiICR7Y2FuUmF0aWZ5ID8gJycgOiAnZGlzYWJsZWQnfT5cbiAgICAgICAgICAgICAgJHtjYW5SYXRpZnkgPyAnUkFUSUZZIFRSRUFUWSAoMTkxOVx1MjAxMzE5MzkpJyA6IGBTZWFsICR7Q0xBVVNFUy5sZW5ndGggLSBzZWFsZWRDb3VudH0gTW9yZSBDbGF1c2Uke0NMQVVTRVMubGVuZ3RoIC0gc2VhbGVkQ291bnQgPT09IDEgPyAnJyA6ICdzJ31gfVxuICAgICAgICAgICAgPC9idXR0b24+XG4gICAgICAgICAgPC9hc2lkZT5cbiAgICAgICAgPC9kaXY+XG5cbiAgICAgICAgPCEtLSBCT1RUT00gRFJBRlRJTkcgREVTSyAtLT5cbiAgICAgICAgPHNlY3Rpb24gY2xhc3M9XCJwYW5lbCBwYW5lbC1ib3R0b21cIj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwiZGVzay1uYXZcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjYXQtdGFic1wiPiR7dGFic0h0bWx9PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiY2xhdXNlLXBpbGxzXCI+JHtjbGF1c2VQaWxsc0h0bWx9PC9kaXY+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cImNsYXVzZS1oZWFkZXJcIj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJjbGF1c2UtdGl0bGUtZ3JvdXBcIj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJjbGF1c2UtcmVnaW9uXCI+JHtzZWxlY3RlZENsYXVzZS5yZWdpb25OYW1lfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPGgyIGNsYXNzPVwiY2xhdXNlLXRpdGxlXCI+JHtzZWxlY3RlZENsYXVzZS50aXRsZX08L2gyPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8cCBjbGFzcz1cImNsYXVzZS1jb250ZXh0XCI+JHtzZWxlY3RlZENsYXVzZS5jb250ZXh0fTwvcD5cbiAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICA8ZGl2IGNsYXNzPVwicG9saWN5LWdyaWRcIj4ke2Nob2ljZXNIdG1sfTwvZGl2PlxuICAgICAgICA8L3NlY3Rpb24+XG4gICAgICA8L2Rpdj5cbiAgICAgICR7Y3Jpc2lzTW9kYWxIdG1sfVxuICAgIGA7XG5cbiAgICB0aGlzLmJpbmRQbGF5aW5nRXZlbnRzKCk7XG4gIH1cblxuICBwcml2YXRlIGJpbmRQbGF5aW5nRXZlbnRzKCk6IHZvaWQge1xuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLW11dGUnKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLnNvdW5kLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMucmVuZGVyKHRoaXMuc2ltLmdldFN0YXRlKCkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3IoJyNidG4tcmVzdGFydCcpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgnY2xpY2snLCAwLjYpO1xuICAgICAgdGhpcy5jYWxsYmFja3Mub25SZXN0YXJ0KCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1vcGVuLWNyaXNpcycpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMub3BlbkNyaXNpc01vZGFsKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvcignI2J0bi1yYXRpZnknKT8uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblJhdGlmeVRyZWF0eSgpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1jYXRdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGNhdCA9IGJ0bi5kYXRhc2V0LmNhdCBhcyBDYXRlZ29yeUlkO1xuICAgICAgICB0aGlzLnNvdW5kLnBsYXlTZngoJ3BhcmNobWVudCcsIDAuNTUpO1xuICAgICAgICB0aGlzLnNpbS5zZXRDYXRlZ29yeShjYXQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWNsYXVzZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgY2lkID0gYnRuLmRhdGFzZXQuY2xhdXNlITtcbiAgICAgICAgdGhpcy5zb3VuZC5wbGF5U2Z4KCdxdWlsbCcsIDAuNSk7XG4gICAgICAgIHRoaXMuc2ltLnNlbGVjdENsYXVzZShjaWQpO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnJvb3QucXVlcnlTZWxlY3RvckFsbDxIVE1MQnV0dG9uRWxlbWVudD4oJ1tkYXRhLWRlYWxdJykuZm9yRWFjaCgoYnRuKSA9PiB7XG4gICAgICBidG4uYWRkRXZlbnRMaXN0ZW5lcignY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGNvbnN0IGRlbElkID0gYnRuLmRhdGFzZXQuZGVhbCBhcyBEZWxlZ2F0aW9uSWQ7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uQmFja3Jvb21EZWFsKGRlbElkKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1zZWFsLWNsYXVzZV0nKS5mb3JFYWNoKChidG4pID0+IHtcbiAgICAgIGJ0bi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgICAgY29uc3QgY2xhdXNlSWQgPSBidG4uZGF0YXNldC5zZWFsQ2xhdXNlITtcbiAgICAgICAgY29uc3QgY2hvaWNlSWQgPSBidG4uZGF0YXNldC5zZWFsQ2hvaWNlITtcbiAgICAgICAgdGhpcy5jYWxsYmFja3Mub25TZWFsQ2xhdXNlKGNsYXVzZUlkLCBjaG9pY2VJZCk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yQWxsPEhUTUxFbGVtZW50PignW2RhdGEtaG92ZXItY2hvaWNlXScpLmZvckVhY2goKGNhcmQpID0+IHtcbiAgICAgIGNvbnN0IGNob2ljZUlkID0gY2FyZC5kYXRhc2V0LmhvdmVyQ2hvaWNlITtcbiAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignbW91c2VlbnRlcicsICgpID0+IHRoaXMuc2ltLnNldEhvdmVyZWRDaG9pY2UoY2hvaWNlSWQpKTtcbiAgICAgIGNhcmQuYWRkRXZlbnRMaXN0ZW5lcignbW91c2VsZWF2ZScsICgpID0+IHRoaXMuc2ltLnNldEhvdmVyZWRDaG9pY2UobnVsbCkpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5yb290LnF1ZXJ5U2VsZWN0b3JBbGw8SFRNTEJ1dHRvbkVsZW1lbnQ+KCdbZGF0YS1jcmlzaXMtb3B0XScpLmZvckVhY2goKGJ0bikgPT4ge1xuICAgICAgYnRuLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJywgKCkgPT4ge1xuICAgICAgICBjb25zdCBvcHRJZCA9IGJ0bi5kYXRhc2V0LmNyaXNpc09wdCE7XG4gICAgICAgIHRoaXMuY2FsbGJhY2tzLm9uUmVzb2x2ZUNyaXNpcyhvcHRJZCk7XG4gICAgICB9KTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgcmVuZGVyVmVyZGljdFNjcmVlbihzdGF0ZTogU2ltdWxhdGlvblN0YXRlKTogdm9pZCB7XG4gICAgY29uc3QgdiA9IHN0YXRlLnZlcmRpY3QhO1xuICAgIGNvbnN0IHNlcmllcyA9IHRoaXMuc2ltLmNvbXB1dGVQcm9qZWN0aW9uU2VyaWVzKCk7XG4gICAgY29uc3QgZW5kID0gc2VyaWVzW3Nlcmllcy5sZW5ndGggLSAxXTtcblxuICAgIGNvbnN0IG1pbGVzdG9uZXNIdG1sID0gdi5taWxlc3RvbmVzXG4gICAgICAubWFwKFxuICAgICAgICAobSkgPT4gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1pbGVzdG9uZS1jYXJkIHRvbmUtJHttLnRvbmV9XCI+XG4gICAgICAgIDxkaXYgY2xhc3M9XCJtaWxlc3RvbmUteWVhclwiPiR7bS55ZWFyfTwvZGl2PlxuICAgICAgICA8ZGl2IGNsYXNzPVwibWlsZXN0b25lLWJvZHlcIj5cbiAgICAgICAgICA8c3Ryb25nPiR7bS5oZWFkbGluZX08L3N0cm9uZz5cbiAgICAgICAgICA8cD4ke20uZGV0YWlsfTwvcD5cbiAgICAgICAgPC9kaXY+XG4gICAgICA8L2Rpdj5cbiAgICBgXG4gICAgICApXG4gICAgICAuam9pbignJyk7XG5cbiAgICB0aGlzLnJvb3QuaW5uZXJIVE1MID0gYFxuICAgICAgPGRpdiBjbGFzcz1cIm1vZGFsLWJhY2tkcm9wIHZlcmRpY3QtYmFja2Ryb3BcIj5cbiAgICAgICAgPGRpdiBjbGFzcz1cInZlcmRpY3QtbGVkZ2VyXCI+XG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZlcmRpY3QtdG9wXCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwiZ3JhZGUtc2VhbCBncmFkZS0ke3YuZ3JhZGV9XCI+XG4gICAgICAgICAgICAgIDxzcGFuIGNsYXNzPVwiZ3JhZGUtbGV0dGVyXCI+JHt2LmdyYWRlfTwvc3Bhbj5cbiAgICAgICAgICAgICAgPHNwYW4gY2xhc3M9XCJncmFkZS1zdWJcIj5WRVJESUNUPC9zcGFuPlxuICAgICAgICAgICAgPC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidmVyZGljdC1oZWFkLXRleHRcIj5cbiAgICAgICAgICAgICAgPGRpdiBjbGFzcz1cImNyaXNpcy1raWNrZXJcIj4xOTE5XHUyMDEzMTkzOSBISVNUT1JJQ0FMIFBST0pFQ1RJT04gTEVER0VSPC9kaXY+XG4gICAgICAgICAgICAgIDxoMSBjbGFzcz1cInZlcmRpY3QtdGl0bGVcIj4ke3YudGl0bGV9PC9oMT5cbiAgICAgICAgICAgICAgPHAgY2xhc3M9XCJ2ZXJkaWN0LXN1bW1hcnlcIj4ke3Yuc3VtbWFyeX08L3A+XG4gICAgICAgICAgICA8L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2ZXJkaWN0LXNjb3JlLWJveFwiPlxuICAgICAgICAgICAgICA8c3Bhbj5QZWFjZSBJbmRleDwvc3Bhbj5cbiAgICAgICAgICAgICAgPHN0cm9uZz4ke3YuZmluYWxTY29yZX08L3N0cm9uZz5cbiAgICAgICAgICAgIDwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cInZlcmRpY3Qtc3RhdHMtcm93XCI+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidi1zdGF0XCI+PHNwYW4+MTkzOSBFY29ub21pYyBTdGFiaWxpdHk8L3NwYW4+PHN0cm9uZyBjbGFzcz1cInBvc1wiPiR7ZW5kLmVjb25vbWljfSU8L3N0cm9uZz48L2Rpdj5cbiAgICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2LXN0YXRcIj48c3Bhbj4xOTM5IERlbW9jcmF0aWMgUmVzaWxpZW5jZTwvc3Bhbj48c3Ryb25nIGNsYXNzPVwicG9zXCI+JHtlbmQuZGVtb2NyYXRpY30lPC9zdHJvbmc+PC9kaXY+XG4gICAgICAgICAgICA8ZGl2IGNsYXNzPVwidi1zdGF0XCI+PHNwYW4+MTkzOSBSZXZpc2lvbmlzdCBSZXNlbnRtZW50PC9zcGFuPjxzdHJvbmcgY2xhc3M9XCIke2VuZC5yZXNlbnRtZW50ID4gNTAgPyAnbmVnJyA6ICdwb3MnfVwiPiR7ZW5kLnJlc2VudG1lbnR9JTwvc3Ryb25nPjwvZGl2PlxuICAgICAgICAgIDwvZGl2PlxuXG4gICAgICAgICAgPGRpdiBjbGFzcz1cIm1pbGVzdG9uZS1ncmlkXCI+JHttaWxlc3RvbmVzSHRtbH08L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJoaXN0b3JpY2FsLW5vdGUtYm94XCI+XG4gICAgICAgICAgICA8c3Ryb25nPkhpc3RvcmljYWwgQ29tcGFyaXNvbiAoMTkxOSk6PC9zdHJvbmc+ICR7di5oaXN0b3JpY2FsQ29tcGFyaXNvbn1cbiAgICAgICAgICA8L2Rpdj5cblxuICAgICAgICAgIDxkaXYgY2xhc3M9XCJ2ZXJkaWN0LWFjdGlvbnNcIj5cbiAgICAgICAgICAgIDxidXR0b24gaWQ9XCJidG4tcmVwbGF5XCIgY2xhc3M9XCJidG4td2F4LXByaW1hcnlcIj5EUkFGVCBORVcgVFJFQVRZPC9idXR0b24+XG4gICAgICAgICAgPC9kaXY+XG4gICAgICAgIDwvZGl2PlxuICAgICAgPC9kaXY+XG4gICAgYDtcblxuICAgIHRoaXMucm9vdC5xdWVyeVNlbGVjdG9yKCcjYnRuLXJlcGxheScpPy5hZGRFdmVudExpc3RlbmVyKCdjbGljaycsICgpID0+IHtcbiAgICAgIHRoaXMuc291bmQucGxheVNmeCgncGFyY2htZW50JywgMC42NSk7XG4gICAgICB0aGlzLmNhbGxiYWNrcy5vblJlc3RhcnQoKTtcbiAgICB9KTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjogIjs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsYUFBTyxVQUFVLFdBQVc7QUFBQTtBQUFBOzs7QUNBNUIsTUFBQUEsaUJBQW1COzs7QUNFWixNQUFNLGdCQUEwRjtBQUFBLElBQ3JHLGFBQWEsRUFBRSxPQUFPLHVCQUF1QixZQUFZLFdBQVcsT0FBTyxJQUFJO0FBQUEsSUFDL0UsYUFBYSxFQUFFLE9BQU8sd0JBQXdCLFlBQVksZUFBZSxPQUFPLEtBQUs7QUFBQSxJQUNyRixVQUFVLEVBQUUsT0FBTyx1QkFBdUIsWUFBWSxZQUFZLE9BQU8sTUFBTTtBQUFBLElBQy9FLFVBQVUsRUFBRSxPQUFPLHFCQUFxQixZQUFZLFlBQVksT0FBTyxLQUFLO0FBQUEsRUFDOUU7QUFFTyxNQUFNLGlCQUErQixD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RyxPQUFPLE9BQU8sRUFBRSxXQUFXLENBQUM7QUFBQSxVQUMvQyxhQUFhLElBQUksZUFBZTtBQUFBLFVBQ2hDLGNBQWMsUUFBUTtBQUFBLFVBQ3RCLGtCQUFrQixFQUFFO0FBQUEsVUFDcEIsbUJBQW1CLEVBQUU7QUFBQSxVQUNyQixzQkFBc0IsRUFBRTtBQUFBLFVBQ3hCLHVCQUF1QixFQUFFO0FBQUEsVUFDekIsYUFBYSxFQUFFLEdBQUcsRUFBRSxZQUFZO0FBQUEsVUFDaEMsZ0JBQWdCLEVBQUU7QUFBQSxVQUNsQixRQUFRO0FBQUEsWUFDTixHQUFHLEtBQUssTUFBTSxhQUFhLE9BQU8sR0FBSTtBQUFBLFlBQ3RDLEdBQUcsS0FBSyxNQUFNLGFBQWEsT0FBTyxHQUFJO0FBQUEsVUFDeEM7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BQ0EsSUFBSSxTQUFpQjtBQUNuQixZQUFJLE9BQVE7QUFDWixjQUFNLFFBQVEsS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLFVBQVUsRUFBRSxDQUFDO0FBQ2xELGNBQU0sS0FBSyxVQUFVO0FBQ3JCLGlCQUFTLElBQUksR0FBRyxJQUFJLE9BQU8sS0FBSztBQUM5QixxQkFBVyxlQUFlLEVBQUU7QUFBQSxRQUM5QjtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFFBQVE7QUFDTixpQkFBUztBQUNULGFBQUssTUFBTSxNQUFNLFlBQVk7QUFBQSxNQUMvQjtBQUFBLE1BQ0EsU0FBUztBQUNQLGlCQUFTO0FBQ1QsYUFBSyxNQUFNLE9BQU8sWUFBWTtBQUFBLE1BQ2hDO0FBQUEsTUFDQSxZQUFZO0FBQ1YsWUFBSSxVQUFVO0FBQUEsTUFDaEI7QUFBQSxNQUNBLGFBQWEsVUFBa0I7QUFDN0IsWUFBSSxhQUFhLFFBQVE7QUFBQSxNQUMzQjtBQUFBLE1BQ0EsV0FBVyxVQUFrQixVQUFrQjtBQUM3QyxjQUFNLE1BQU0sSUFBSSxXQUFXLFVBQVUsUUFBUTtBQUM3QyxZQUFJLElBQUksSUFBSTtBQUNWLHFCQUFXLG9CQUFvQixRQUFRO0FBQUEsUUFDekM7QUFDQSxlQUFPLElBQUk7QUFBQSxNQUNiO0FBQUEsTUFDQSxjQUFjLFVBQWtCO0FBQzlCLGVBQU8sSUFBSSxjQUFjLFFBQVE7QUFBQSxNQUNuQztBQUFBLE1BQ0EsZUFBZTtBQUNiLGNBQU0sS0FBSyxJQUFJLGFBQWE7QUFDNUIsWUFBSSxJQUFJO0FBQ04scUJBQVcseUJBQXlCO0FBQUEsUUFDdEM7QUFDQSxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BQ0EsVUFBVTtBQUNSLFlBQUksUUFBUTtBQUFBLE1BQ2Q7QUFBQSxJQUNGO0FBRUEsV0FBTyxPQUFPO0FBQUEsRUFDaEI7QUFFQSxPQUFLLFVBQVU7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
