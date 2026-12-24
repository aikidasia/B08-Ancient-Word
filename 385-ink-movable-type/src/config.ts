import { CityNode, StationConfig, WorkshopState } from './types';

export const WORLD_WIDTH = 2160;
export const WORLD_HEIGHT = 720;
export const FLOOR_Y = 530;
export const DOOR_X = 110;

export const STATIONS: StationConfig[] = [
  {
    id: 'foundry',
    name: 'Type Foundry',
    shortName: 'Foundry',
    desc: 'Pour molten lead-tin-antimony alloy into brass hand-molds to cast reusable letter sorts.',
    worldX: 390,
    spriteKey: 'foundry_furnace',
    displayHeight: 205,
  },
  {
    id: 'composing',
    name: 'Composing Desk',
    shortName: 'Composing',
    desc: 'Arrange letter sorts in reverse and lock the wooden chase for Latin or Vernacular runs.',
    worldX: 785,
    spriteKey: 'composing_desk',
    displayHeight: 205,
  },
  {
    id: 'press',
    name: 'Oak Screw Press',
    shortName: 'Screw Press',
    desc: 'Ink the type frame with leather daubers and pull the wooden bar to stamp crisp parchment sheets.',
    worldX: 1185,
    spriteKey: 'screw_press',
    displayHeight: 258,
  },
  {
    id: 'supplies',
    name: 'Apprentice Trade Bench',
    shortName: 'Trade Bench',
    desc: 'Dispatch your apprentice to Mainz merchants for lead ingots, rag paper, and linseed oil ink.',
    worldX: 1580,
    spriteKey: 'supply_chest',
    displayHeight: 165,
  },
  {
    id: 'hiding',
    name: 'Bookbinding & Secret Drawer',
    shortName: 'Book Stacks',
    desc: 'Conceal vernacular pamphlets inside bound Latin liturgy folios or lock suspect type blocks away.',
    worldX: 1930,
    spriteKey: 'book_stack_hide',
    displayHeight: 210,
  },
];

export const INITIAL_CITIES: CityNode[] = [
  { id: 'mainz', name: 'Mainz', nx: 0.49, ny: 0.44, literacy: 14, isOrigin: true, neighbors: ['strasbourg', 'nuremberg', 'antwerp'] },
  { id: 'strasbourg', name: 'Strasbourg', nx: 0.44, ny: 0.56, literacy: 10, neighbors: ['paris', 'venice'] },
  { id: 'nuremberg', name: 'Nuremberg', nx: 0.62, ny: 0.49, literacy: 10, neighbors: ['venice'] },
  { id: 'antwerp', name: 'Antwerp', nx: 0.36, ny: 0.31, literacy: 11, neighbors: ['london', 'paris'] },
  { id: 'paris', name: 'Paris', nx: 0.27, ny: 0.53, literacy: 9, neighbors: ['london'] },
  { id: 'venice', name: 'Venice', nx: 0.65, ny: 0.76, literacy: 11, neighbors: [] },
  { id: 'london', name: 'London', nx: 0.16, ny: 0.26, literacy: 7, neighbors: [] },
];

export const SUPPLY_OFFERS = {
  metal: { label: 'Metal Ingots', cost: 18, amount: 26 },
  paper: { label: 'Rag Paper', cost: 16, amount: 30 },
  ink:   { label: 'Oil-Based Ink', cost: 14, amount: 26 },
} as const;

export const UPGRADE_COSTS = {
  castingMold: [45, 95, 165],
  oilInk:      [55, 110, 185],
  oakScrew:    [70, 135, 220],
} as const;

export function createInitialState(): WorkshopState {
  const cities = INITIAL_CITIES.map((c) => ({ ...c, neighbors: [...c.neighbors] }));
  const avgLit = Math.round(cities.reduce((s, c) => s + c.literacy, 0) / cities.length);
  return {
    screen: 'title',
    week: 1,
    weekTimer: 0,
    florins: 60,
    metal: 32,
    paper: 36,
    ink: 32,
    sorts: 12,
    lockedFrame: null,
    frameDurability: 0,
    selectedEdition: 'vernacular',
    booksPrinted: 0,
    latinPrinted: 0,
    vernacularPrinted: 0,
    efficiency: 1.0,
    bookCost: 120,
    costHistory: [120],
    suspicion: 0,
    hiddenBlocks: false,
    europeLiteracy: avgLit,
    score: 0,
    tutorialStep: 0,
    victoryShown: false,
    mapOpen: false,
    player: {
      x: STATIONS[0].worldX + 60,
      targetX: null,
      facing: 1,
      moving: false,
      workTimer: 0,
      activeStation: 'foundry',
    },
    apprentice: {
      status: 'idle',
      x: STATIONS[3].worldX - 75,
      facing: 1,
      order: null,
      timer: 0,
      duration: 6.5,
    },
    inspector: {
      active: false,
      phase: 'absent',
      x: DOOR_X - 40,
      facing: 1,
      timer: 0,
      cooldown: 34,
      fineApplied: false,
    },
    upgrades: {
      castingMold: 0,
      oilInk: 0,
      oakScrew: 0,
    },
    pressPull: {
      holding: false,
      charge: 0,
      lastQuality: 'none',
      cooldown: 0,
    },
    cities,
    waves: [],
  };
}
