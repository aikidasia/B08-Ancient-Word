import {
  BreakthroughDef,
  RegionId,
  RegionMeta,
  ScrollTemplate,
  SubjectId,
  SubjectWingDef,
  WildcardDef,
} from '../types';

export const WORLD_WIDTH = 1440;
export const WORLD_HEIGHT = 860;

export const REGIONS: Record<RegionId, RegionMeta> = {
  greece: {
    id: 'greece',
    name: 'Greece & Mediterranean',
    shortName: 'Greece',
    color: 0x2662b8,
    hex: '#2662b8',
    sailTint: 0xdbe9ff,
    originPort: 'Athens & Rhodes',
  },
  egypt: {
    id: 'egypt',
    name: 'Ptolemaic Egypt',
    shortName: 'Egypt',
    color: 0xd19426,
    hex: '#c2831a',
    sailTint: 0xffeec2,
    originPort: 'Memphis & Syene',
  },
  persia: {
    id: 'persia',
    name: 'Babylon & Persia',
    shortName: 'Persia',
    color: 0x9c3d72,
    hex: '#9c3d72',
    sailTint: 0xf7d9ea,
    originPort: 'Babylon & Susa',
  },
  india: {
    id: 'india',
    name: 'Mauryan India',
    shortName: 'India',
    color: 0x2a8559,
    hex: '#2a8559',
    sailTint: 0xd5f5e4,
    originPort: 'Pataliputra & Barygaza',
  },
};

export const SUBJECT_WINGS: SubjectWingDef[] = [
  {
    id: 'geometry',
    name: 'Geometry & Math',
    shortName: 'Geometry',
    x: 245,
    y: 195,
    accentColor: 0x2a66c4,
    accentHex: '#2a66c4',
    requiredRegions: ['greece', 'egypt'],
    breakthroughId: 'earths_circumference',
  },
  {
    id: 'astronomy',
    name: 'Astronomy & Stars',
    shortName: 'Astronomy',
    x: 1195,
    y: 195,
    accentColor: 0x7b3fa1,
    accentHex: '#7b3fa1',
    requiredRegions: ['greece', 'persia'],
    breakthroughId: 'planetary_models',
  },
  {
    id: 'medicine',
    name: 'Medicine & Anatomy',
    shortName: 'Medicine',
    x: 245,
    y: 440,
    accentColor: 0x2a8559,
    accentHex: '#2a8559',
    requiredRegions: ['egypt', 'india'],
    breakthroughId: 'hellenistic_medicine',
  },
  {
    id: 'geography',
    name: 'Engineering & Maps',
    shortName: 'Engineering',
    x: 1195,
    y: 440,
    accentColor: 0xc25d2b,
    accentHex: '#c25d2b',
    requiredRegions: ['greece', 'persia'],
    breakthroughId: 'hydraulic_engineering',
  },
];

export const BREAKTHROUGHS: BreakthroughDef[] = [
  {
    id: 'earths_circumference',
    title: "Earth's Circumference",
    wingId: 'geometry',
    regions: ['greece', 'egypt'],
    summary: 'Greece + Egypt in Geometry & Math',
    fact: 'By comparing noon shadow angles in Alexandria (Greek geometry) with Egyptian royal pace-surveyors measuring the road to Syene, Eratosthenes calculated Earth’s circumference within 2% of its true size!',
    prestigeBonus: 300,
  },
  {
    id: 'planetary_models',
    title: 'Heliocentric & Planetary Models',
    wingId: 'astronomy',
    regions: ['greece', 'persia'],
    summary: 'Greece + Persia in Astronomy & Stars',
    fact: 'Alexandrian scholars combined Greek geometric models (like Aristarchus’s sun-centered hypothesis) with centuries of Babylonian eclipse and planetary clay tablets to chart the heavens.',
    prestigeBonus: 300,
  },
  {
    id: 'hellenistic_medicine',
    title: 'Hellenistic Anatomy & Medicine',
    wingId: 'medicine',
    regions: ['egypt', 'india'],
    summary: 'Egypt + India in Medicine & Anatomy',
    fact: 'In Alexandria, physicians like Herophilus blended Egyptian surgical papyri and anatomical knowledge with Indian botanical remedies and Greek clinical observation, mapping the human pulse and nervous system.',
    prestigeBonus: 300,
  },
  {
    id: 'hydraulic_engineering',
    title: 'Hydraulic & Mechanical Engineering',
    wingId: 'geography',
    regions: ['greece', 'persia'],
    summary: 'Greece + Persia in Engineering & Maps',
    fact: 'Combining Greek gear and lever theory (Archimedes & Ctesibius) with Persian underground qanat aqueducts and Egyptian Nile water-lifters birthed water clocks, force pumps, and irrigation screws!',
    prestigeBonus: 300,
  },
];

export const WILDCARDS: WildcardDef[] = [
  {
    id: 'water_organ',
    title: 'Hydraulis Water Organ',
    fact: 'Unexpected cross-wing synergy! Blending music theory with hydraulic pressure inspired Ctesibius’s water-powered pipe organ—an ancient Alexandrian marvel.',
    prestigeBonus: 180,
  },
  {
    id: 'temple_doors',
    title: 'Steam-Powered Temple Doors',
    fact: 'Mixing mechanical geometry with ritual architecture sparked Hero of Alexandria’s famous automatic temple doors powered by heated air and counterweights!',
    prestigeBonus: 180,
  },
  {
    id: 'star_spice_chart',
    title: 'Monsoon Star-Navigation Chart',
    fact: 'Pairing Indian Ocean wind logs with Mediterranean astronomy helped Hellenistic sailors cross the open sea directly to India using seasonal monsoon winds.',
    prestigeBonus: 180,
  },
  {
    id: 'harmonic_pulse',
    title: 'Musical Pulse-Ratio Treatise',
    fact: 'Blending mathematical ratios with medical observation led Alexandrian doctors to measure human heartbeats using musical rhythm patterns!',
    prestigeBonus: 180,
  },
  {
    id: 'pharos_mirror',
    title: 'Pharos Lighthouse Mirror Optics',
    fact: 'Cross-pollinating bronze metallurgy with Greek geometry refined the great curved mirrors atop the Lighthouse of Alexandria, visible miles out to sea.',
    prestigeBonus: 180,
  },
];

export const AUTHENTIC_SCROLLS: ScrollTemplate[] = [
  // Geometry & Math
  {
    templateId: 'gr_shadow',
    title: 'Shadow-Angle Geometry',
    scholar: 'Eratosthenes',
    region: 'greece',
    subject: 'geometry',
    fact: 'Measures the 7.2° noon sun angle in Alexandria during the summer solstice.',
    isForgery: false,
  },
  {
    templateId: 'eg_survey',
    title: 'Syene Royal Pace Records',
    scholar: 'Egyptian Bematists',
    region: 'egypt',
    subject: 'geometry',
    fact: 'Precise Nile-valley surveying records measuring 5,000 stadia from Syene to Alexandria.',
    isForgery: false,
  },
  {
    templateId: 'gr_elements',
    title: 'Elements of Geometry',
    scholar: 'Euclid of Alexandria',
    region: 'greece',
    subject: 'geometry',
    fact: 'Axioms and proofs of plane and solid geometry taught for over two millennia.',
    isForgery: false,
  },
  {
    templateId: 'in_numerals',
    title: 'Sanskrit Calculation Sutras',
    scholar: 'Indian Mathematicians',
    region: 'india',
    subject: 'geometry',
    fact: 'Clever geometric chord methods and positional arithmetic traded via Red Sea ports.',
    isForgery: false,
  },

  // Astronomy & Stars
  {
    templateId: 'gr_heliocentric',
    title: 'On the Sizes of Sun & Moon',
    scholar: 'Aristarchus of Samos',
    region: 'greece',
    subject: 'astronomy',
    fact: 'Proposes a bold geometric model placing the Sun at the center of the planetary system.',
    isForgery: false,
  },
  {
    templateId: 'pe_eclipses',
    title: 'Babylonian Eclipse Tables',
    scholar: 'Chaldean Astronomers',
    region: 'persia',
    subject: 'astronomy',
    fact: 'Six centuries of meticulous lunar and planetary cycle observations from Babylon.',
    isForgery: false,
  },
  {
    templateId: 'pe_zodiac',
    title: '360-Degree Sky Coordinates',
    scholar: 'Seleucid Scribes',
    region: 'persia',
    subject: 'astronomy',
    fact: 'Base-60 angular measurements dividing the sky circle into 360 degrees.',
    isForgery: false,
  },
  {
    templateId: 'eg_decans',
    title: 'Nile Star-Clock Decans',
    scholar: 'Temple of Heliopolis',
    region: 'egypt',
    subject: 'astronomy',
    fact: 'Tracks Sirius’s heliacal rising to predict the annual Nile flood.',
    isForgery: false,
  },

  // Medicine & Anatomy
  {
    templateId: 'eg_papyri',
    title: 'Surgical & Anatomy Papyri',
    scholar: 'Memphis Physicians',
    region: 'egypt',
    subject: 'medicine',
    fact: 'Centuries of Egyptian wound care, splinting, and detailed anatomical study.',
    isForgery: false,
  },
  {
    templateId: 'in_herbalism',
    title: 'Ayurvedic Botanical Codex',
    scholar: 'Mauryan Herbalists',
    region: 'india',
    subject: 'medicine',
    fact: 'Catalogs hundreds of medicinal spices, roots, and surgical herbs from India.',
    isForgery: false,
  },
  {
    templateId: 'gr_pulse',
    title: 'Treatise on the Human Pulse',
    scholar: 'Herophilus',
    region: 'greece',
    subject: 'medicine',
    fact: 'Distinguishes arteries from veins and connects nerves directly to the brain.',
    isForgery: false,
  },

  // Engineering & Maps
  {
    templateId: 'gr_screw',
    title: 'Spiral Water-Screw Plans',
    scholar: 'Archimedes & Ctesibius',
    region: 'greece',
    subject: 'geography',
    fact: 'Mechanical gears, bronze pistons, and spiral screws that lift water effortlessly.',
    isForgery: false,
  },
  {
    templateId: 'pe_qanat',
    title: 'Persian Qanat Aqueducts',
    scholar: 'Susa Canal Engineers',
    region: 'persia',
    subject: 'geography',
    fact: 'Gently sloped underground channels transporting mountain water across arid plains.',
    isForgery: false,
  },
  {
    templateId: 'eg_nilometer',
    title: 'Nilometer & Irrigation Maps',
    scholar: 'Ptolemaic Hydrologists',
    region: 'egypt',
    subject: 'geography',
    fact: 'Stone gauges and basin canals balancing Nile floodwaters for Egyptian harvests.',
    isForgery: false,
  },
  {
    templateId: 'in_monsoon',
    title: 'Erythraean Sea Trade Log',
    scholar: 'Indian Ocean Navigators',
    region: 'india',
    subject: 'geography',
    fact: 'Maps harbors and seasonal winds linking Alexandria’s Red Sea ports to India.',
    isForgery: false,
  },
];

export const FORGED_SCROLLS: ScrollTemplate[] = [
  {
    templateId: 'fake_flat',
    title: 'Treatise on the Cube Earth',
    scholar: '“Definitely Aristotle”',
    region: 'greece',
    subject: 'geometry',
    fact: 'Claims the Mediterranean is a giant marble bathtub held up by dolphins.',
    isForgery: true,
    clue: 'Suspicious seal! Signed “Definitely Aristotle” in fresh wet ink.',
  },
  {
    templateId: 'fake_stars',
    title: 'Cheese-Moon Star Charts',
    scholar: 'Unknown Dock Peddler',
    region: 'persia',
    subject: 'astronomy',
    fact: 'Insists eclipses happen when giant sky-goats nibble on the Moon.',
    isForgery: true,
    clue: 'Cracked wax seal & smudged forged cuneiform!',
  },
  {
    templateId: 'fake_elixir',
    title: 'Gold-Dust Snail Elixir',
    scholar: 'Self-Proclaimed Oracle',
    region: 'egypt',
    subject: 'medicine',
    fact: 'Promises instant invisibility if you swallow three bronze coins at noon.',
    isForgery: true,
    clue: 'Counterfeit papyrus! Contains obvious charlatan nonsense.',
  },
  {
    templateId: 'fake_river',
    title: 'Map of the Uphill Nile',
    scholar: 'Shady Merchant',
    region: 'india',
    subject: 'geography',
    fact: 'Draws Alexandria upside down and claims rivers flow uphill on Tuesdays.',
    isForgery: true,
    clue: 'Forgery alert! Sloppy counterfeit ink and absurd geography.',
  },
];

export function getWingDef(id: SubjectId): SubjectWingDef {
  return SUBJECT_WINGS.find((w) => w.id === id) || SUBJECT_WINGS[0];
}

export function getBreakthroughForWing(id: SubjectId): BreakthroughDef | undefined {
  return BREAKTHROUGHS.find((b) => b.wingId === id);
}
