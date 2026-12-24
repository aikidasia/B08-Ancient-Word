import {
  BreakthroughDef,
  CourtyardExperiment,
  DebatePrompt,
  Tradition,
  VisitingQuestion,
} from './types';

export interface TraditionMeta {
  id: Tradition;
  label: string;
  deskName: string;
  scholarTitle: string;
  specialty: string;
  spriteKey: string;
  colorHex: string;
  colorInt: number;
  accentInt: number;
  scrollTitles: Array<{ title: string; topic: string }>;
}

export const TRADITIONS: Tradition[] = ['greek', 'indian', 'persian', 'arab'];

export const TRADITION_META: Record<Tradition, TraditionMeta> = {
  greek: {
    id: 'greek',
    label: 'Greek',
    deskName: 'Greek Arch',
    scholarTitle: 'Optics & Geometry Scholar',
    specialty: 'Optics & Geometry',
    spriteKey: 'scholar_greek',
    colorHex: '#2f6fc4',
    colorInt: 0x2f6fc4,
    accentInt: 0x7cb9ff,
    scrollTitles: [
      { title: 'Treatise on Light Rays', topic: 'Optics' },
      { title: 'Elements of Geometry', topic: 'Geometry' },
      { title: 'Mirrors & Refraction', topic: 'Optics' },
      { title: 'Spherical Harmonies', topic: 'Astronomy' },
    ],
  },
  indian: {
    id: 'indian',
    label: 'Indian',
    deskName: 'Indian Arch',
    scholarTitle: 'Numerals & Calculation Scholar',
    specialty: 'Hindu-Arabic Numerals',
    spriteKey: 'scholar_indian',
    colorHex: '#d49626',
    colorInt: 0xd49626,
    accentInt: 0xffe08a,
    scrollTitles: [
      { title: 'Scroll of Positional Zero', topic: 'Numerals' },
      { title: 'Decimal Place-Value', topic: 'Arithmetic' },
      { title: 'Astronomical Sine Tables', topic: 'Trigonometry' },
      { title: 'Herbal Compounding', topic: 'Botany' },
    ],
  },
  persian: {
    id: 'persian',
    label: 'Persian',
    deskName: 'Persian Arch',
    scholarTitle: 'Astronomy & Medicine Scholar',
    specialty: 'Astronomy & Medicine',
    spriteKey: 'scholar_persian',
    colorHex: '#1f8a70',
    colorInt: 0x1f8a70,
    accentInt: 0x70f0ce,
    scrollTitles: [
      { title: 'Royal Star Catalog', topic: 'Astronomy' },
      { title: 'Clinical Remedies', topic: 'Medicine' },
      { title: 'Distillation & Elixirs', topic: 'Pharmacy' },
      { title: 'Planetary Orbits', topic: 'Astronomy' },
    ],
  },
  arab: {
    id: 'arab',
    label: 'Arab',
    deskName: 'Arab Arch',
    scholarTitle: 'Algebra & Synthesis Scholar',
    specialty: 'Algebra & Synthesis',
    spriteKey: 'scholar_arab',
    colorHex: '#b83a44',
    colorInt: 0xb83a44,
    accentInt: 0xff949d,
    scrollTitles: [
      { title: 'Balancing Equations', topic: 'Algebra' },
      { title: 'Experimental Optics', topic: 'Method' },
      { title: 'Bimaristan Ward Guide', topic: 'Hospitals' },
      { title: 'Geographic Atlas', topic: 'Synthesis' },
    ],
  },
};

export const BREAKTHROUGHS: BreakthroughDef[] = [
  {
    id: 'decimal_system',
    title: 'Hindu-Arabic Decimal System',
    traditions: ['indian', 'arab'],
    eraNote: 'Fusing Indian zero & place-value numerals with Arabic mathematical treatises.',
    networkImpact: 'Spread across Abbasid trade routes to Córdoba and Mediterranean Europe.',
    bonusLabel: '+20% Knowledge from every translation',
    bonusType: 'knowledge',
  },
  {
    id: 'algebra_foundations',
    title: 'Al-Jabr (Foundations of Algebra)',
    traditions: ['arab', 'greek'],
    eraNote: 'Uniting geometric proofs with systematic equation balancing.',
    networkImpact: 'Established algebra as an independent branch of mathematics.',
    bonusLabel: '+20% faster translation speed at all desks',
    bonusType: 'speed',
  },
  {
    id: 'camera_obscura',
    title: 'Camera Obscura & Optics',
    traditions: ['greek', 'arab'],
    eraNote: 'Testing Greek light-ray theories through darkened-chamber experiments.',
    networkImpact: 'Proved vision occurs when light enters the eye, pioneering scientific testing.',
    bonusLabel: 'Scholars tire 22% more slowly',
    bonusType: 'stamina',
  },
  {
    id: 'clinical_medicine',
    title: 'Clinical Hospital Medicine',
    traditions: ['persian', 'arab'],
    eraNote: 'Combining Persian medical lore with organized Baghdad teaching hospitals.',
    networkImpact: 'Standardized clinical diagnosis, quarantine, and medical encyclopedias.',
    bonusLabel: 'Resolving debates grants double stamina',
    bonusType: 'debate',
  },
  {
    id: 'planispheric_astrolabe',
    title: 'Planispheric Astrolabe',
    traditions: ['greek', 'persian'],
    eraNote: 'Merging spherical geometry with Persian star catalogs in engraved brass.',
    networkImpact: 'Guided navigators and astronomers from Baghdad to Al-Andalus.',
    bonusLabel: 'Paper Mill yields +2 extra sheets per press',
    bonusType: 'paper',
  },
  {
    id: 'botanical_pharmacopoeia',
    title: 'Botanical Pharmacopoeia',
    traditions: ['indian', 'persian'],
    eraNote: 'Cataloging medicinal herbs and distillation methods across Asia.',
    networkImpact: 'Created the first licensed pharmacies and standardized drug dosages.',
    bonusLabel: 'Gathering cotton rags yields +1 extra rag',
    bonusType: 'rag',
  },
];

export const DEBATE_PROMPTS: DebatePrompt[] = [
  {
    id: 'deb_zero',
    tradition: 'indian',
    question: 'Scholars debate how to render the Sanskrit symbol for emptiness ("shunya"):',
    options: [
      'Translate as "sifr" (zero) to preserve positional place-value',
      'Omit the symbol and leave a blank space in tables',
    ],
    bestIndex: 0,
    explanation: 'Naming zero "sifr" preserved exact place-value arithmetic across Baghdad and Europe.',
  },
  {
    id: 'deb_optics',
    tradition: 'greek',
    question: 'Translators argue over how light travels in a Greek optics scroll:',
    options: [
      'Test with a pinhole beam to verify straight-line light rays',
      'Copy the older theory that eyes shoot out invisible rays',
    ],
    bestIndex: 0,
    explanation: 'Baghdad scholars tested Greek texts experimentally instead of copying errors blindly.',
  },
  {
    id: 'deb_algebra',
    tradition: 'arab',
    question: 'How should we title the method of restoring negative terms across an equation?',
    options: [
      'Use "al-jabr" (restoration) paired with "al-muqabala" (balancing)',
      'List every arithmetic example separately without general rules',
    ],
    bestIndex: 0,
    explanation: 'General rules for balancing equations gave the world the word "algebra".',
  },
  {
    id: 'deb_medicine',
    tradition: 'persian',
    question: 'Physicians debate organizing a Persian clinical compendium:',
    options: [
      'Group symptoms, remedies, and clinical observations systematically',
      'Keep remedies unindexed as oral notes for senior healers',
    ],
    bestIndex: 0,
    explanation: 'Systematic medical encyclopedias became standard textbooks for centuries.',
  },
  {
    id: 'deb_stars',
    tradition: 'persian',
    question: 'Astronomers notice a slight shift in older Persian star tables:',
    options: [
      'Re-measure star altitudes from the Baghdad observatory courtyard',
      'Keep the outdated coordinates unchanged to finish faster',
    ],
    bestIndex: 0,
    explanation: 'Fresh observations refined planetary tables and navigation across the Islamic world.',
  },
  {
    id: 'deb_geometry',
    tradition: 'greek',
    question: 'Two scribes disagree on a Greek term for curved mirror focus:',
    options: [
      'Add a labeled geometric diagram alongside the Arabic definition',
      'Leave the Greek word untranslated in the margin',
    ],
    bestIndex: 0,
    explanation: 'Clear diagrams and precise Arabic terminology made texts accessible to new students.',
  },
];

export const VISITING_QUESTIONS: VisitingQuestion[] = [
  {
    id: 'vis_paper',
    visitorOrigin: 'Visiting Envoy from Samarkand',
    question: 'Why did Samarkand rag-paper revolutionize scholarship at the House of Wisdom?',
    choices: [
      'It was far more affordable and abundant than parchment or papyrus, scaling book copying.',
      'It could only be written on with gold leaf during winter.',
      'It replaced the need for translators altogether.',
    ],
    correctIndex: 0,
    insight: 'Rag-paper mills turned Baghdad and Córdoba into booming centers of libraries and books.',
  },
  {
    id: 'vis_numerals',
    visitorOrigin: 'Visiting Mathematician from Córdoba',
    question: 'What key advantage did Hindu-Arabic numerals bring to Abbasid merchants and scientists?',
    choices: [
      'Place-value notation with zero made complex calculations much faster and clearer.',
      'They used only symbols for tens and hundreds without smaller digits.',
      'They were carved exclusively into heavy marble tablets.',
    ],
    correctIndex: 0,
    insight: 'Positional notation with zero transformed accounting, astronomy, and algebra.',
  },
  {
    id: 'vis_optics',
    visitorOrigin: 'Visiting Scholar from Cairo',
    question: 'How did Golden Age optics scholars advance beyond earlier Greek light theories?',
    choices: [
      'They ran controlled experiments with darkened chambers and lenses to test hypotheses.',
      'They relied purely on poetry to describe sunlight.',
      'They banned the use of glass lenses in courtyards.',
    ],
    correctIndex: 0,
    insight: 'Controlled observation and repeatable experiments helped lay foundations for the scientific method.',
  },
  {
    id: 'vis_hospitals',
    visitorOrigin: 'Visiting Physician from Damascus',
    question: 'What made medieval Baghdad’s bimaristans (hospitals) remarkable for their era?',
    choices: [
      'They offered specialized wards, medical training, pharmacies, and care for all citizens.',
      'They admitted only royal astronomers.',
      'They avoided recording patient case histories.',
    ],
    correctIndex: 0,
    insight: 'Bimaristans combined compassionate clinical care with formal medical education and licensing.',
  },
  {
    id: 'vis_exchange',
    visitorOrigin: 'Visiting Librarian from Al-Andalus',
    question: 'How did the House of Wisdom foster breakthroughs across cultures?',
    choices: [
      'By translating Greek, Indian, and Persian works into Arabic and synthesizing new ideas.',
      'By isolating each region’s manuscripts in locked vaults.',
      'By discarding foreign texts after reading them once.',
    ],
    correctIndex: 0,
    insight: 'Cross-cultural exchange preserved ancient wisdom and sparked original medieval science.',
  },
];

export const COURTYARD_EXPERIMENTS: CourtyardExperiment[] = [
  {
    id: 'exp_optics',
    title: 'Camera Obscura Pinhole Test',
    discipline: 'Courtyard Optics Workshop',
    instruction: 'Stop the moving beam inside the golden lens aperture to verify straight-line light refraction.',
    rewardText: '+45 Knowledge & 20s Inspired Speed Boost!',
  },
  {
    id: 'exp_astrolabe',
    title: 'Brass Astrolabe Sighting',
    discipline: 'Courtyard Observatory',
    instruction: 'Align the moving alidade pointer inside the golden meridian arc to calibrate star tables.',
    rewardText: '+45 Knowledge & 20s Inspired Speed Boost!',
  },
  {
    id: 'exp_distill',
    title: 'Alembic Herbal Distillation',
    discipline: 'Courtyard Apothecary',
    instruction: 'Stabilize the heat gauge inside the golden boiling band to verify a clinical tincture.',
    rewardText: '+45 Knowledge & 20s Inspired Speed Boost!',
  },
];

export const PACT_COSTS = [60, 120, 200];
export const PAPER_PER_TRANSLATION = 2;
export const RAGS_PER_PRESS = 2;
export const BASE_PAPER_PER_PRESS = 6;
