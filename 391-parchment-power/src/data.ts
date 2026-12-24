import { AmendmentDef, ConduitDef, CrisisDef, ModuleDef, SlotDef } from './types';

export const MODULES: ModuleDef[] = [
  {
    id: 'rights',
    name: 'Natural Rights Charter',
    shortName: 'Natural Rights',
    philosopher: 'John Locke',
    domain: 'civic',
    preferredSlots: ['civic_left', 'core', 'contract'],
    spriteKey: 'mod_rights',
    spritePath: 'assets/sprites/mod_rights.png',
    color: 0x236b4e,
    hexColor: '#236b4e',
    tooltip: 'Protects citizen life, liberty & property; resists Unfair Arrest and anchors civic consent.',
    roleSummary: '+Liberty, checks Executive overreach'
  },
  {
    id: 'separation',
    name: 'Three-Branch Separation',
    shortName: '3-Branch Split',
    philosopher: 'Montesquieu',
    domain: 'keystone',
    preferredSlots: ['core'],
    spriteKey: 'mod_separation',
    spritePath: 'assets/sprites/mod_separation.png',
    color: 0xc59638,
    hexColor: '#c59638',
    tooltip: 'Divides state authority across branches; caps runaway power and counters Emergency Decrees.',
    roleSummary: 'Balances all 3 branches, caps Tyranny'
  },
  {
    id: 'courts',
    name: 'Independent Courts',
    shortName: 'Indep. Courts',
    philosopher: 'Judicial Check',
    domain: 'judicial',
    preferredSlots: ['jud', 'core'],
    spriteKey: 'mod_courts',
    spritePath: 'assets/sprites/mod_courts.png',
    color: 0x2a5a96,
    hexColor: '#2a5a96',
    tooltip: 'Adjudicates disputes and checks Executive Veto; essential against Corrupt Ministers & Unfair Arrest.',
    roleSummary: '+Judiciary, checks Executive & Veto'
  },
  {
    id: 'legislature',
    name: 'Elected Legislature',
    shortName: 'Legislature',
    philosopher: 'Representative',
    domain: 'legislative',
    preferredSlots: ['leg'],
    spriteKey: 'mod_legislature',
    spritePath: 'assets/sprites/mod_legislature.png',
    color: 0x2b647d,
    hexColor: '#2b647d',
    tooltip: 'Balances taxation and lawmaking; checks Executive Veto and resolves Tax Shocks.',
    roleSummary: '+Legislature, checks Executive & Tax'
  },
  {
    id: 'veto',
    name: 'Executive Veto',
    shortName: 'Exec. Veto',
    philosopher: 'Executive Check',
    domain: 'executive',
    preferredSlots: ['exec'],
    spriteKey: 'mod_veto',
    spritePath: 'assets/sprites/mod_veto.png',
    color: 0xa82c24,
    hexColor: '#a82c24',
    tooltip: 'Checks hasty bills—but if unchecked by Courts & Legislature, fuels Absolute Tyranny!',
    roleSummary: '+Executive (Tyranny risk if unchecked!)'
  },
  {
    id: 'press',
    name: 'Free Press',
    shortName: 'Free Press',
    philosopher: 'Voltaire',
    domain: 'civic',
    preferredSlots: ['civic_right'],
    spriteKey: 'mod_press',
    spritePath: 'assets/sprites/mod_press.png',
    color: 0xb87324,
    hexColor: '#b87324',
    tooltip: 'Exposes ministerial corruption and strengthens public accountability across every branch.',
    roleSummary: '+Liberty, exposes Corrupt Ministers'
  },
  {
    id: 'general_will',
    name: 'General Will Assembly',
    shortName: 'General Will',
    philosopher: 'J.-J. Rousseau',
    domain: 'civic',
    preferredSlots: ['contract', 'civic_left', 'leg'],
    spriteKey: 'mod_general_will',
    spritePath: 'assets/sprites/mod_general_will.png',
    color: 0x2c7a6b,
    hexColor: '#2c7a6b',
    tooltip: 'Aligns laws with civic consent; boosts Stability when paired with Natural Rights & resolves Tax Shocks.',
    roleSummary: '+Liberty & Leg., synergy with Rights'
  }
];

export const MODULE_BY_ID: Record<string, ModuleDef> = Object.fromEntries(
  MODULES.map((m) => [m.id, m])
);

export const SLOTS: SlotDef[] = [
  { id: 'exec', label: 'Executive Seat', domain: 'executive', nx: 0.5, ny: 0.14, accentColor: 0xa82c24 },
  { id: 'leg', label: 'Legislative Hall', domain: 'legislative', nx: 0.22, ny: 0.40, accentColor: 0x234f82 },
  { id: 'core', label: 'Constitutional Keystone', domain: 'keystone', nx: 0.5, ny: 0.44, accentColor: 0xc59638 },
  { id: 'jud', label: 'Judicial Bench', domain: 'judicial', nx: 0.78, ny: 0.40, accentColor: 0x2a5a96 },
  { id: 'civic_left', label: 'Charter of Rights', domain: 'civic', nx: 0.25, ny: 0.74, accentColor: 0x236b4e },
  { id: 'contract', label: 'Social Contract', domain: 'civic', nx: 0.5, ny: 0.78, accentColor: 0x2c7a6b },
  { id: 'civic_right', label: 'Public Forum', domain: 'civic', nx: 0.75, ny: 0.74, accentColor: 0xb87324 }
];

export const SLOT_BY_ID: Record<string, SlotDef> = Object.fromEntries(
  SLOTS.map((s) => [s.id, s])
);

export const CONDUITS: ConduitDef[] = [
  // Executive flows outward (can become tyranny if unchecked)
  { from: 'exec', to: 'leg', kind: 'executive' },
  { from: 'exec', to: 'jud', kind: 'executive' },
  { from: 'exec', to: 'core', kind: 'keystone' },
  // Branch checks back to Executive & across the Keystone
  { from: 'leg', to: 'core', kind: 'check' },
  { from: 'jud', to: 'core', kind: 'check' },
  { from: 'leg', to: 'jud', kind: 'check' },
  // Civic foundation & Press accountability
  { from: 'civic_left', to: 'leg', kind: 'civic' },
  { from: 'civic_left', to: 'contract', kind: 'civic' },
  { from: 'contract', to: 'core', kind: 'keystone' },
  { from: 'civic_right', to: 'jud', kind: 'civic' },
  { from: 'civic_right', to: 'contract', kind: 'civic' }
];

export const CRISES: CrisisDef[] = [
  {
    id: 'corrupt_minister',
    title: 'Crisis I: The Corrupt Minister',
    summary: 'A treasury minister siphons royal funds and intimidates auditors.',
    requiredModules: ['press', 'courts'],
    passHeadline: 'Corruption Exposed & Tried!',
    passDesc: 'Voltaire’s Free Press published the secret ledgers and Independent Courts indicted the minister.',
    failHeadline: 'Scandal Unchecked!',
    failDesc: 'Without both Free Press and Independent Courts, ministerial corruption fuels Executive overreach.',
    failDelta: { executive: 22, legislature: -8, judiciary: -10, liberty: -22 },
    passDelta: { executive: -4, legislature: 4, judiciary: 6, liberty: 8 },
    sourceSlot: 'exec',
    targetSlots: ['civic_right', 'jud', 'core']
  },
  {
    id: 'unfair_arrest',
    title: 'Crisis II: Unfair Arrest',
    summary: 'Salon writers are seized at midnight by sealed warrant without trial.',
    requiredModules: ['rights', 'courts'],
    passHeadline: 'Natural Rights Upheld!',
    passDesc: 'Locke’s Natural Rights Charter and Independent Courts voided the arbitrary detention.',
    failHeadline: 'Arbitrary Detention!',
    failDesc: 'Without Natural Rights and Independent Courts, citizens lose legal protection against the crown.',
    failDelta: { executive: 24, legislature: -6, judiciary: -12, liberty: -26 },
    passDelta: { executive: -4, legislature: 3, judiciary: 6, liberty: 10 },
    sourceSlot: 'exec',
    targetSlots: ['civic_left', 'jud', 'contract']
  },
  {
    id: 'tax_shock',
    title: 'Crisis III: The Tax Shock',
    summary: 'An emergency levy without consent sparks bread riots across the provinces.',
    requiredModules: ['legislature', 'general_will'],
    passHeadline: 'Fiscal Accord Reached!',
    passDesc: 'The Elected Legislature and Rousseau’s General Will Assembly negotiated fair public taxation.',
    failHeadline: 'Tax Revolt!',
    failDesc: 'Without an Elected Legislature and General Will consent, public stability fractures.',
    failDelta: { executive: 16, legislature: -14, judiciary: -4, liberty: -26 },
    passDelta: { executive: -2, legislature: 8, judiciary: 2, liberty: 10 },
    sourceSlot: 'leg',
    targetSlots: ['contract', 'civic_left', 'core']
  },
  {
    id: 'emergency_decree',
    title: 'Crisis IV: Emergency Decree',
    summary: 'During a succession crisis, a regent moves to dissolve parliament and rule alone.',
    requiredModules: ['separation', 'veto'],
    passHeadline: 'Constitutional Balance Holds!',
    passDesc: 'Montesquieu’s Three-Branch Separation contained the Executive Veto and blocked absolute rule.',
    failHeadline: 'Executive Seizure!',
    failDesc: 'Without Three-Branch Separation checking Executive authority, the state lurches toward Tyranny!',
    failDelta: { executive: 30, legislature: -14, judiciary: -12, liberty: -20 },
    passDelta: { executive: -6, legislature: 6, judiciary: 6, liberty: 10 },
    sourceSlot: 'exec',
    targetSlots: ['core', 'leg', 'jud']
  }
];

export const AMENDMENTS: AmendmentDef[] = [
  {
    id: 'debate',
    title: 'Debate Clauses',
    tactic: 'Legislative Bargaining',
    description: 'Convene floor debates to codify statutory checks on executive authority and restore parliamentary voice.',
    effectText: 'Exec -18  |  Leg +12  |  Liberty +10',
    delta: { executive: -18, legislature: 12, judiciary: 4, liberty: 10 }
  },
  {
    id: 'decree',
    title: 'Issue Decree',
    tactic: 'Executive Override',
    description: 'Impose emergency order from the throne—stabilizes unrest swiftly, but concentrates Executive power.',
    effectText: 'Exec +14  |  Leg -10  |  Liberty +14',
    delta: { executive: 14, legislature: -10, judiciary: -4, liberty: 14 }
  },
  {
    id: 'accords',
    title: 'Form Accords',
    tactic: 'Public Campaign',
    description: 'Publish a civic manifesto uniting salons, jurists, and citizens around shared constitutional liberties.',
    effectText: 'Exec -12  |  Jud +8  |  Liberty +20',
    delta: { executive: -12, legislature: 4, judiciary: 8, liberty: 20 }
  }
];
