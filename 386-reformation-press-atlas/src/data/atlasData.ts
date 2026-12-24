import { CityId, CityState, HistoricalEvent, RouteState, ToolDefinition } from '../types';

export const MAP_WIDTH = 2048;
export const MAP_HEIGHT = 1024;
export const START_YEAR = 1517;
export const END_YEAR = 1555;
export const TARGET_TREATIES = 5;
export const TARGET_PRESSES = 4;

export const TOOLS: ToolDefinition[] = [
  {
    id: 'select',
    name: 'Inspect',
    shortName: 'Inspect',
    cost: { ink: 0, ducats: 0, influence: 0 },
    hint: 'Click or tap any city to inspect its confessional balance, literacy, and structures.',
  },
  {
    id: 'press',
    name: 'Printing Press',
    shortName: 'Press',
    cost: { ink: 12, ducats: 25, influence: 0 },
    hint: 'Build a Printing Press (25 Ducats, 12 Ink) to radiate pamphlets along connected routes and generate Ink.',
  },
  {
    id: 'translation',
    name: 'Translation',
    shortName: 'Translate',
    cost: { ink: 18, ducats: 20, influence: 0 },
    hint: 'Fund Vernacular Translation (20 Ducats, 18 Ink) to boost literacy and speed up regional pamphlet spread.',
  },
  {
    id: 'disputation',
    name: 'Disputation',
    shortName: 'Debate',
    cost: { ink: 10, ducats: 15, influence: 0 },
    hint: 'Host a University Disputation (15 Ducats, 10 Ink) to sway scholars, raise literacy, and gain +22 Influence.',
  },
  {
    id: 'underground',
    name: 'Underground',
    shortName: 'Covert',
    cost: { ink: 14, ducats: 28, influence: 0 },
    hint: 'Establish an Underground Press (28 Ducats, 14 Ink) to break Royal Embargoes and mobilize townspeople.',
  },
  {
    id: 'college',
    name: 'College / Edict',
    shortName: 'College',
    cost: { ink: 0, ducats: 22, influence: 14 },
    hint: 'Build a Counter-Reformation College & Edict (22 Ducats, 14 Influence) to restore Catholic stability (+14% Stability).',
  },
  {
    id: 'treaty',
    name: 'Peace Treaty',
    shortName: 'Treaty',
    cost: { ink: 0, ducats: 20, influence: 24 },
    hint: 'Negotiate Peace of Augsburg (20 Ducats, 24 Influence) to lock regional borders and restore +18% Stability.',
  },
];

export function createInitialCities(): Record<CityId, CityState> {
  return {
    wittenberg: {
      id: 'wittenberg',
      name: 'Wittenberg',
      region: 'Electoral Saxony',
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
      disputationCooldown: 0,
    },
    mainz: {
      id: 'mainz',
      name: 'Mainz',
      region: 'Rhineland Electorate',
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
      disputationCooldown: 0,
    },
    cologne: {
      id: 'cologne',
      name: 'Cologne',
      region: 'Lower Rhine',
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
      disputationCooldown: 0,
    },
    nuremberg: {
      id: 'nuremberg',
      name: 'Nuremberg',
      region: 'Imperial Free City',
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
      disputationCooldown: 0,
    },
    augsburg: {
      id: 'augsburg',
      name: 'Augsburg',
      region: 'Swabian Diet Hub',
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
      disputationCooldown: 0,
    },
    strasbourg: {
      id: 'strasbourg',
      name: 'Strasbourg',
      region: 'Upper Rhine',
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
      disputationCooldown: 0,
    },
    basel: {
      id: 'basel',
      name: 'Basel',
      region: 'Swiss Confederacy',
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
      disputationCooldown: 0,
    },
    geneva: {
      id: 'geneva',
      name: 'Geneva',
      region: 'Alpine Crossroads',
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
      disputationCooldown: 0,
    },
    prague: {
      id: 'prague',
      name: 'Prague',
      region: 'Kingdom of Bohemia',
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
      disputationCooldown: 0,
    },
    vienna: {
      id: 'vienna',
      name: 'Vienna',
      region: 'Habsburg Archduchy',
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
      disputationCooldown: 0,
    },
  };
}

export function createInitialRoutes(): RouteState[] {
  return [
    { id: 'r1', from: 'cologne', to: 'mainz', name: 'Lower Rhine River', embargoed: false, embargoTimer: 0 },
    { id: 'r2', from: 'mainz', to: 'strasbourg', name: 'Upper Rhine Waterway', embargoed: false, embargoTimer: 0 },
    { id: 'r3', from: 'strasbourg', to: 'basel', name: 'Alsace Print Road', embargoed: false, embargoTimer: 0 },
    { id: 'r4', from: 'basel', to: 'geneva', name: 'Swiss Alpine Trail', embargoed: false, embargoTimer: 0 },
    { id: 'r5', from: 'mainz', to: 'nuremberg', name: 'Franconian Tradeway', embargoed: false, embargoTimer: 0 },
    { id: 'r6', from: 'wittenberg', to: 'nuremberg', name: 'Saxony-Franconia Road', embargoed: false, embargoTimer: 0 },
    { id: 'r7', from: 'wittenberg', to: 'prague', name: 'Elbe River Corridor', embargoed: false, embargoTimer: 0 },
    { id: 'r8', from: 'nuremberg', to: 'augsburg', name: 'Imperial Diet Highway', embargoed: false, embargoTimer: 0 },
    { id: 'r9', from: 'nuremberg', to: 'prague', name: 'Bohemian Forest Pass', embargoed: false, embargoTimer: 0 },
    { id: 'r10', from: 'strasbourg', to: 'augsburg', name: 'Swabian Post Route', embargoed: false, embargoTimer: 0 },
    { id: 'r11', from: 'basel', to: 'augsburg', name: 'Lake Constance Track', embargoed: false, embargoTimer: 0 },
    { id: 'r12', from: 'augsburg', to: 'vienna', name: 'Danube Imperial Route', embargoed: false, embargoTimer: 0 },
    { id: 'r13', from: 'prague', to: 'vienna', name: 'Moravian Courier Road', embargoed: false, embargoTimer: 0 },
    { id: 'r14', from: 'cologne', to: 'wittenberg', name: 'Northern Hanseatic Road', embargoed: false, embargoTimer: 0 },
  ];
}

export function createHistoricalEvents(): HistoricalEvent[] {
  return [
    {
      id: 'wittenberg_spark',
      year: 1519,
      title: 'The Wittenberg Pamphlet Surge',
      description:
        'Short vernacular broadsheets printed in Wittenberg are being reprinted in free cities within weeks, sparking debates in taverns and town halls.',
      choices: [
        {
          label: 'Subsidize Vernacular Print Runs',
          effectText: '+24 Ink, +12% Literacy in Wittenberg & Nuremberg, slight stability dip (-4%)',
          apply: (ctx) => {
            ctx.ink += 24;
            ctx.cities.wittenberg.literacy = Math.min(100, ctx.cities.wittenberg.literacy + 12);
            ctx.cities.nuremberg.literacy = Math.min(100, ctx.cities.nuremberg.literacy + 12);
            ctx.cities.nuremberg.reformedPct = Math.min(95, ctx.cities.nuremberg.reformedPct + 10);
            ctx.cities.nuremberg.stability = Math.max(20, ctx.cities.nuremberg.stability - 4);
            ctx.addLog('Vernacular broadsheets surge across Saxony and Franconia.', 'info');
          },
        },
        {
          label: 'Petition Electoral Mediators',
          effectText: '+18 Influence, +8% Stability in Mainz & Augsburg',
          apply: (ctx) => {
            ctx.influence += 18;
            ctx.cities.mainz.stability = Math.min(100, ctx.cities.mainz.stability + 8);
            ctx.cities.augsburg.stability = Math.min(100, ctx.cities.augsburg.stability + 8);
            ctx.addLog('Electoral envoys urge measured scholarly debate.', 'treaty');
          },
        },
      ],
    },
    {
      id: 'diet_of_worms',
      year: 1521,
      title: 'Imperial Edict at the Diet of Worms',
      description:
        'An Imperial assembly declares reformist broadsheets banned across royal roads, authorizing magistrates to seize presses along the Rhine.',
      choices: [
        {
          label: 'Comply with Imperial Censorship',
          effectText: '+30 Ducats, +10% Stability, but a Royal Embargo strikes Mainz',
          apply: (ctx) => {
            ctx.ducats += 30;
            Object.values(ctx.cities).forEach((c) => {
              c.stability = Math.min(100, c.stability + 6);
            });
            ctx.imposeEmbargo('mainz');
            ctx.addLog('Diet of Worms edict enforced; imperial embargo hits the Rhine.', 'alert');
          },
        },
        {
          label: 'Shield Independent Print Guilds',
          effectText: '+22 Ink, +15 Influence, but -8% Stability in Imperial cities',
          apply: (ctx) => {
            ctx.ink += 22;
            ctx.influence += 15;
            ctx.cities.mainz.stability = Math.max(15, ctx.cities.mainz.stability - 8);
            ctx.cities.augsburg.stability = Math.max(15, ctx.cities.augsburg.stability - 8);
            ctx.addLog('Princes shelter independent print shops despite imperial decrees.', 'info');
          },
        },
      ],
    },
    {
      id: 'peasants_war',
      year: 1525,
      title: 'Peasants’ War Unrest',
      description:
        'Rural uprisings sweep Swabia and the Upper Rhine as pamphlets on civic rights fuel demands for tax relief and local reform.',
      choices: [
        {
          label: 'Issue Civic Peace Broadsheets',
          effectText: '-15 Ink, +12% Stability across Swabia & Rhine cities',
          apply: (ctx) => {
            ctx.ink = Math.max(0, ctx.ink - 15);
            (['augsburg', 'strasbourg', 'basel', 'nuremberg'] as CityId[]).forEach((id) => {
              ctx.cities[id].stability = Math.min(100, ctx.cities[id].stability + 12);
            });
            ctx.addLog('Civic peace pamphlets calm unrest across Swabia and the Rhine.', 'treaty');
          },
        },
        {
          label: 'Fund Town Councils to Mediate',
          effectText: '-20 Ducats, +20 Influence, +8% Stability everywhere',
          apply: (ctx) => {
            ctx.ducats = Math.max(0, ctx.ducats - 20);
            ctx.influence += 20;
            Object.values(ctx.cities).forEach((c) => {
              c.stability = Math.min(100, c.stability + 8);
            });
            ctx.addLog('Town councils broker local truces during the 1525 unrest.', 'treaty');
          },
        },
      ],
    },
    {
      id: 'augsburg_confession',
      year: 1530,
      title: 'The Augsburg Confession',
      description:
        'Reformed princes present a formal summary of beliefs at Augsburg, seeking legal recognition alongside Catholic territories within the Empire.',
      choices: [
        {
          label: 'Distribute Multilingual Copies',
          effectText: '+24 Influence, +10% Literacy in Augsburg, Strasbourg & Prague',
          apply: (ctx) => {
            ctx.influence += 24;
            (['augsburg', 'strasbourg', 'prague'] as CityId[]).forEach((id) => {
              ctx.cities[id].literacy = Math.min(100, ctx.cities[id].literacy + 10);
            });
            ctx.addLog('Printed summaries of the Augsburg Confession circulate widely.', 'info');
          },
        },
        {
          label: 'Draft Early Regional Compromises',
          effectText: '+25 Ducats, +10% Stability, Peace Treaties cost 6 less Influence',
          apply: (ctx) => {
            ctx.ducats += 25;
            ctx.setTreatyDiscount(6);
            Object.values(ctx.cities).forEach((c) => {
              c.stability = Math.min(100, c.stability + 6);
            });
            ctx.addLog('Imperial jurists draft early frameworks for regional peace treaties.', 'treaty');
          },
        },
      ],
    },
    {
      id: 'council_of_trent',
      year: 1545,
      title: 'The Council of Trent Convenes',
      description:
        'Catholic reformers launch the Counter-Reformation, establishing scholarly colleges, clarifying doctrine, and curbing clerical abuses.',
      choices: [
        {
          label: 'Charter Counter-Reformation Colleges',
          effectText: 'Free College in Cologne & Prague, +12% Stability in Catholic cities',
          apply: (ctx) => {
            ctx.cities.cologne.hasCollege = true;
            ctx.cities.prague.hasCollege = true;
            (['cologne', 'prague', 'vienna', 'mainz'] as CityId[]).forEach((id) => {
              ctx.cities[id].stability = Math.min(100, ctx.cities[id].stability + 12);
              if (!ctx.cities[id].treatySigned) {
                ctx.cities[id].reformedPct = Math.max(5, ctx.cities[id].reformedPct - 10);
              }
            });
            ctx.addLog('Council of Trent charters new colleges in Cologne and Prague.', 'treaty');
          },
        },
        {
          label: 'Focus on Diplomatic Envoys',
          effectText: '+30 Influence, +20 Ducats, clears active embargoes',
          apply: (ctx) => {
            ctx.influence += 30;
            ctx.ducats += 20;
            ctx.clearAllEmbargoes();
            ctx.addLog('Envoys lift trade blockades to prepare for a continental settlement.', 'treaty');
          },
        },
      ],
    },
    {
      id: 'princes_embargo',
      year: 1551,
      title: 'Rival Princes Blockade Trade',
      description:
        'Rival coalitions tighten trade embargoes along Central European roads as diplomats race to finalize the Peace of Augsburg.',
      choices: [
        {
          label: 'Sponsor Clandestine Couriers',
          effectText: '-20 Ducats, clears all active Embargoes, +20 Ink',
          apply: (ctx) => {
            ctx.ducats = Math.max(0, ctx.ducats - 20);
            ctx.ink += 20;
            ctx.clearAllEmbargoes();
            ctx.addLog('Underground couriers reopen print corridors across Central Europe.', 'info');
          },
        },
        {
          label: 'Summon the Peace of Augsburg Diet',
          effectText: '+28 Influence, +10% Stability, Peace Treaties cost 8 less Influence',
          apply: (ctx) => {
            ctx.influence += 28;
            ctx.setTreatyDiscount(8);
            Object.values(ctx.cities).forEach((c) => {
              c.stability = Math.min(100, c.stability + 10);
            });
            ctx.addLog('Delegates gather in Augsburg to seal regional confessional borders.', 'treaty');
          },
        },
      ],
    },
  ];
}
