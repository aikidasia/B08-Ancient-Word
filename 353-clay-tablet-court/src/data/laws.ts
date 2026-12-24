import type { LawCategory, SteleLaw } from '../types';

export const STELE_LAWS: SteleLaw[] = [
  // PROPERTY
  {
    id: 'law_229',
    code: '§ 229',
    title: 'Collapsed House — Homeowner Killed',
    category: 'Property',
    text: 'If a builder constructs a house poorly and it collapses, causing the death of the homeowner, that builder shall face the same fatal penalty.',
    principle: 'Strict proportionality (lex talionis) for fatal negligence.',
  },
  {
    id: 'law_232',
    code: '§ 232',
    title: 'Collapsed House — Goods & Walls Damaged',
    category: 'Property',
    text: 'If a poorly built house collapses and destroys property or grain—with no loss of life—the builder must replace all ruined goods and rebuild the fallen wall at his own expense.',
    principle: 'Exact material restitution when only property is damaged.',
  },
  {
    id: 'law_8',
    code: '§ 8',
    title: 'Theft of Temple, Palace, or Commoner Goods',
    category: 'Property',
    text: 'If a person steals an ox, sheep, donkey, or boat belonging to the Temple or Palace, they must repay 30 times its value. If it belongs to a Mushkenu (commoner), they must repay 10 times its value.',
    principle: 'Penalties scale sharply by the social status of the owner.',
  },

  // AGRICULTURE
  {
    id: 'law_53',
    code: '§ 53',
    title: 'Neglected Canal Dike & Flooded Field',
    category: 'Agriculture',
    text: 'If a farmer neglects to maintain his irrigation dike and a breach floods his neighbor’s barley field, he must replace the entire lost harvest in grain.',
    principle: 'Proportional restitution protects shared Mesopotamian irrigation.',
  },
  {
    id: 'law_55',
    code: '§ 55',
    title: 'Careless Irrigation Watering',
    category: 'Agriculture',
    text: 'If a farmer opens his canal ditch carelessly and floods a neighbor’s planted land, he must measure out grain equal to the neighbor’s ruined crop.',
    principle: 'Hold negligent farmers accountable for measurable crop loss.',
  },
  {
    id: 'law_245',
    code: '§ 245',
    title: 'Neglected Hired Ox',
    category: 'Agriculture',
    text: 'If a person rents an ox and causes its death through mistreatment or neglect, they must replace it ox for ox to the owner.',
    principle: 'Equal replacement for lost working livestock.',
  },

  // COMMERCE
  {
    id: 'law_104',
    code: '§ 104',
    title: 'Merchant & Trading Agent Sealed Receipt',
    category: 'Commerce',
    text: 'When a merchant entrusts grain, wool, or silver to an agent to trade, the agent must obtain a sealed clay receipt upon repayment. Unsealed payments cannot be claimed in court.',
    principle: 'Written clay receipts protect reliable trade contracts.',
  },
  {
    id: 'law_107',
    code: '§ 107',
    title: 'Merchant Denying Verified Repayment',
    category: 'Commerce',
    text: 'If an agent returns all silver with witnesses or a seal and the merchant falsely denies receiving it, the dishonest merchant must repay the agent 6 times the disputed amount.',
    principle: 'Severe fines deter contract fraud by wealthy merchants.',
  },
  {
    id: 'law_48',
    code: '§ 48',
    title: 'Storm or Drought Debt Relief',
    category: 'Commerce',
    text: 'If a farmer owes silver on a harvest loan and a flood or severe drought destroys the crop, the farmer owes no grain or interest that year; the clay debt tablet is paused.',
    principle: 'Written protection prevents natural disasters from ruining farmers.',
  },

  // INJURY
  {
    id: 'law_196',
    code: '§ 196',
    title: 'Serious Injury — Awilu to Awilu',
    category: 'Injury',
    text: 'If an Awilu (noble) puts out the eye or breaks the bone of another Awilu, his own eye or bone shall suffer the same injury ("an eye for an eye").',
    principle: 'Physical proportionality applies between equal nobles (Awilu).',
  },
  {
    id: 'law_198',
    code: '§ 198',
    title: 'Serious Injury — Awilu to Mushkenu',
    category: 'Injury',
    text: 'If an Awilu (noble) puts out the eye or breaks the bone of a Mushkenu (commoner), he does not face physical retaliation; instead, he must pay 1 mina (60 shekels) of silver.',
    principle: 'Social class changes physical retaliation into a silver fine.',
  },
  {
    id: 'law_199',
    code: '§ 199',
    title: 'Serious Injury — Awilu to Wardu',
    category: 'Injury',
    text: 'If an Awilu (noble) puts out the eye or breaks the bone of another household’s Wardu (enslaved person), he must pay half the enslaved person’s value in silver to the owner.',
    principle: 'Wardu were legally classed as household property under the Code.',
  },
];

export function getLawsByCategory(category: LawCategory): SteleLaw[] {
  return STELE_LAWS.filter((law) => law.category === category);
}
