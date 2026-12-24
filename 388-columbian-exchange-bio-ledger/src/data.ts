import { CargoConfig, CargoId, Milestone, RegionConfig, RegionId } from './types';

export const START_YEAR = 1492;
export const END_YEAR = 1700;

export const REGIONS: Record<RegionId, RegionConfig> = {
  plains: {
    id: 'plains',
    name: 'North American Plains',
    shortName: 'N.A. Plains',
    hemisphere: 'western',
    color: '#8b5e34',
    colorHex: 0x8b5e34,
    pin: { u: 0.155, v: 0.345 },
    port: { u: 0.228, v: 0.395 },
    initialPopulationM: 7.5,
    initialCalories: 62,
    initialEcoHealth: 92,
    initialMobility: 38,
    nativeCargoes: ['maize'],
    description: 'Vast grasslands of Indigenous hunting and farming nations.'
  },
  meso_andes: {
    id: 'meso_andes',
    name: 'Mesoamerica & Andes',
    shortName: 'Mesoamerica & Andes',
    hemisphere: 'western',
    color: '#4a6b4e',
    colorHex: 0x4a6b4e,
    pin: { u: 0.178, v: 0.545 },
    port: { u: 0.232, v: 0.535 },
    initialPopulationM: 34.0,
    initialCalories: 78,
    initialEcoHealth: 88,
    initialMobility: 46,
    nativeCargoes: ['potato', 'maize', 'cacao'],
    description: 'Highland terraces and fertile valleys home to potatoes, maize, and cacao.'
  },
  carib_brazil: {
    id: 'carib_brazil',
    name: 'Caribbean & Brazil',
    shortName: 'Caribbean & Brazil',
    hemisphere: 'western',
    color: '#b87630',
    colorHex: 0xb87630,
    pin: { u: 0.332, v: 0.725 },
    port: { u: 0.388, v: 0.710 },
    initialPopulationM: 12.5,
    initialCalories: 68,
    initialEcoHealth: 90,
    initialMobility: 42,
    nativeCargoes: ['maize', 'cacao'],
    description: 'Tropical islands and Atlantic coasts suited to warm-climate crops.'
  },
  europe: {
    id: 'europe',
    name: 'Europe',
    shortName: 'Europe',
    hemisphere: 'eastern',
    color: '#2e4b66',
    colorHex: 0x2e4b66,
    pin: { u: 0.562, v: 0.335 },
    port: { u: 0.500, v: 0.385 },
    initialPopulationM: 78.0,
    initialCalories: 58,
    initialEcoHealth: 72,
    initialMobility: 68,
    nativeCargoes: ['wheat', 'horse', 'cattle', 'pig', 'sugarcane', 'pathogen'],
    description: 'Maritime kingdoms facing periodic grain famines and seeking Atlantic trade.'
  },
  africa: {
    id: 'africa',
    name: 'West & Central Africa',
    shortName: 'W. & C. Africa',
    hemisphere: 'eastern',
    color: '#9c4e2e',
    colorHex: 0x9c4e2e,
    pin: { u: 0.558, v: 0.595 },
    port: { u: 0.488, v: 0.580 },
    initialPopulationM: 48.0,
    initialCalories: 64,
    initialEcoHealth: 82,
    initialMobility: 56,
    nativeCargoes: ['sugarcane', 'cattle', 'pathogen'],
    description: 'Rich agricultural kingdoms linked to Saharan and Atlantic trade.'
  },
  asia: {
    id: 'asia',
    name: 'East & South Asia',
    shortName: 'East & South Asia',
    hemisphere: 'eastern',
    color: '#6b4c7a',
    colorHex: 0x6b4c7a,
    pin: { u: 0.875, v: 0.515 },
    port: { u: 0.840, v: 0.585 },
    initialPopulationM: 235.0,
    initialCalories: 66,
    initialEcoHealth: 76,
    initialMobility: 64,
    nativeCargoes: ['sugarcane', 'wheat', 'pig'],
    description: 'Populous empires where hardy New World crops could unlock hillside farming.'
  }
};

export const REGION_ORDER: RegionId[] = [
  'plains',
  'meso_andes',
  'carib_brazil',
  'europe',
  'africa',
  'asia'
];

export const CARGOES: Record<CargoId, CargoConfig> = {
  potato: {
    id: 'potato',
    name: 'Potatoes',
    category: 'crop',
    textureKey: 'medallion_potato',
    imagePath: 'assets/sprites/medallion_potato.png',
    cost: 15,
    originHemisphere: 'western',
    shortEffect: '++Calories, famine buffer',
    historicalNote: 'High-calorie Andean tubers thrive in cool European and Asian soils, stabilizing harvests.'
  },
  maize: {
    id: 'maize',
    name: 'Maize',
    category: 'crop',
    textureKey: 'medallion_maize',
    imagePath: 'assets/sprites/medallion_maize.png',
    cost: 15,
    originHemisphere: 'western',
    shortEffect: '++Calories, drought hardy',
    historicalNote: 'Versatile Mesoamerican corn expands caloric output across Europe, Africa, and Asia.'
  },
  sugarcane: {
    id: 'sugarcane',
    name: 'Sugarcane',
    category: 'crop',
    textureKey: 'medallion_sugarcane',
    imagePath: 'assets/sprites/medallion_sugarcane.png',
    cost: 20,
    originHemisphere: 'eastern',
    shortEffect: '++Trade, plantation shift',
    historicalNote: 'Tropical cash crop booming in Caribbean & Brazil, driving forced-labor plantation systems.'
  },
  wheat: {
    id: 'wheat',
    name: 'Wheat',
    category: 'crop',
    textureKey: 'medallion_wheat',
    imagePath: 'assets/sprites/medallion_wheat.png',
    cost: 12,
    originHemisphere: 'eastern',
    shortEffect: '+Calories, temperate grain',
    historicalNote: 'Old World staple grain establishing new breadbasket regions in the Americas.'
  },
  cacao: {
    id: 'cacao',
    name: 'Cacao',
    category: 'crop',
    textureKey: 'medallion_cacao',
    imagePath: 'assets/sprites/medallion_cacao.png',
    cost: 18,
    originHemisphere: 'western',
    shortEffect: '++Trade coins & demand',
    historicalNote: 'Prized Mesoamerican beans spark a booming luxury trade across European courts.'
  },
  horse: {
    id: 'horse',
    name: 'Horses',
    category: 'livestock',
    textureKey: 'medallion_horse',
    imagePath: 'assets/sprites/medallion_horse.png',
    cost: 22,
    originHemisphere: 'eastern',
    shortEffect: '++Mobility & Plains trade',
    historicalNote: 'Reintroduced to the Americas, horses transform Plains hunting, travel, and diplomacy.'
  },
  cattle: {
    id: 'cattle',
    name: 'Cattle',
    category: 'livestock',
    textureKey: 'medallion_cattle',
    imagePath: 'assets/sprites/medallion_cattle.png',
    cost: 18,
    originHemisphere: 'eastern',
    shortEffect: '+Calories, -Eco grazing',
    historicalNote: 'Provides meat, hides, and draft labor across the Americas while reshaping grasslands.'
  },
  pig: {
    id: 'pig',
    name: 'Pigs',
    category: 'livestock',
    textureKey: 'medallion_pig',
    imagePath: 'assets/sprites/medallion_pig.png',
    cost: 14,
    originHemisphere: 'eastern',
    shortEffect: '+Calories, rapid spread',
    historicalNote: 'Fast-reproducing Old World livestock quickly multiply in New World forests and farms.'
  },
  pathogen: {
    id: 'pathogen',
    name: 'Smallpox',
    category: 'pathogen',
    textureKey: 'medallion_pathogen',
    imagePath: 'assets/sprites/medallion_pathogen.png',
    cost: 0,
    originHemisphere: 'eastern',
    shortEffect: 'Models epidemic collapse',
    historicalNote: 'Old World diseases devastated immunologically isolated Indigenous societies across the Americas.'
  }
};

export function createInitialMilestones(): Milestone[] {
  return [
    {
      id: 'caloric_rev',
      title: 'Caloric Revolution',
      description: 'Route Potatoes or Maize from the Americas to Europe or Asia.',
      completed: false
    },
    {
      id: 'mounted_plains',
      title: 'Mounted Plains Mobility',
      description: 'Introduce Horses from Europe to the North American Plains.',
      completed: false
    },
    {
      id: 'epidemic_record',
      title: 'Document Pathogen Impact',
      description: 'Observe Old World pathogen exposure in the Americas (via unquarantined ship or Smallpox study).',
      completed: false
    },
    {
      id: 'plantation_loop',
      title: 'Plantation Feedback Loop',
      description: 'Route Sugarcane to Caribbean & Brazil and observe its labor & trade shift.',
      completed: false
    },
    {
      id: 'global_web',
      title: 'Hemispheric Food Web',
      description: 'Complete at least 6 biological transfers linking both hemispheres.',
      completed: false
    }
  ];
}
