import type { CourtCase } from '../types';

export const COURT_CASES: CourtCase[] = [
  {
    id: 'case_1_collapsed_storehouse',
    title: 'The Collapsed Mud-Brick Storehouse',
    category: 'Property',
    summary:
      'A newly built grain storehouse wall collapsed during the night, crushing 12 sacks of barley. Fortunately, no one was inside or injured.',
    relevantLawCode: '§ 232',
    relevantLawExcerpt:
      '§ 232: When a poorly built structure collapses and destroys goods (with no loss of life), the builder must replace all ruined goods and rebuild the fallen wall at his own expense.',
    plaintiff: {
      name: 'Enlil-Bani',
      occupation: 'Estate Owner',
      socialClass: 'Awilu',
      spriteKey: 'noble_awilu',
      testimony:
        '“Builder Rim-Sin used damp mud bricks! The wall caved in and ruined twelve sacks of my finest barley.”',
    },
    defendant: {
      name: 'Rim-Sin',
      occupation: 'Master Builder',
      socialClass: 'Mushkenu',
      spriteKey: 'commoner_mushkenu',
      testimony:
        '“I admit my mortar was hasty, Magistrate—yet no one was hurt! Surely I should not lose my life over grain.”',
    },
    options: [
      {
        id: 'c1_prop_harsh',
        text: 'Apply § 229: Sentence the builder to death for constructing a collapsing wall.',
        outcomeType: 'wrong_prop',
        deltaStability: -10,
        deltaMerchant: -8,
        deltaConsistency: -10,
        headline: 'Disproportionate Ruling',
        feedback:
          'Too harsh! § 229 applies only when a collapse kills the homeowner. Because only barley and a wall were damaged, § 232 requires material restitution, not execution.',
      },
      {
        id: 'c1_exact',
        text: 'Apply § 232: Order Rim-Sin to replace all 12 barley sacks and rebuild the wall at his own cost.',
        outcomeType: 'exact',
        deltaStability: 6,
        deltaMerchant: 6,
        deltaConsistency: 12,
        headline: 'Statutory Ruling Upheld',
        feedback:
          'Exact match! Under § 232, when negligence damages only goods and walls, proportionality means full material replacement and rebuilding—no more, no less.',
      },
      {
        id: 'c1_wrong_class',
        text: 'Order the noble homeowner to pay half the repair cost since he hired a Mushkenu builder.',
        outcomeType: 'wrong_class',
        deltaStability: -8,
        deltaMerchant: -6,
        deltaConsistency: -9,
        headline: 'Misapplied Responsibility',
        feedback:
          'The Code holds builders strictly responsible for faulty construction regardless of the client’s wealth. Check § 232 on the Property stele.',
      },
      {
        id: 'c1_arbitrary',
        text: 'Ignore the stele and order both men to split the ruined barley in silence.',
        outcomeType: 'arbitrary',
        deltaStability: -24,
        deltaMerchant: -16,
        deltaConsistency: -20,
        headline: 'Public Unrest — Arbitrary Ruling!',
        feedback:
          'Citizens protest outside the gate! Ignoring the public basalt stele destroys trust in written law, which was carved specifically so judges could not invent rules on a whim.',
      },
    ],
  },
  {
    id: 'case_2_flooded_barley',
    title: 'The Breached Euphrates Canal Dike',
    category: 'Agriculture',
    summary:
      'Spring snowmelt swelled the canal. Farmer Nur-Adad failed to repair cracks in his section of the dike, and floodwaters washed away his neighbor’s barley field.',
    relevantLawCode: '§ 53',
    relevantLawExcerpt:
      '§ 53: If a farmer fails to strengthen his irrigation dike and the breach floods his neighbor’s field, he must replace the ruined grain in full.',
    plaintiff: {
      name: 'Warad-Sin',
      occupation: 'Barley Farmer',
      socialClass: 'Mushkenu',
      spriteKey: 'commoner_mushkenu',
      testimony:
        '“I warned Nur-Adad twice about his crumbling earthen bank! Now my entire spring barley crop is drowned.”',
    },
    defendant: {
      name: 'Nur-Adad',
      occupation: 'Canal Landholder',
      socialClass: 'Awilu',
      spriteKey: 'noble_awilu',
      testimony:
        '“The Euphrates rises every spring! Why should an Awilu pay full grain to a commoner over river mud?”',
    },
    options: [
      {
        id: 'c2_exact',
        text: 'Apply § 53: Order Nur-Adad to repay the full harvest of ruined barley to Warad-Sin.',
        outcomeType: 'exact',
        deltaStability: 7,
        deltaMerchant: 5,
        deltaConsistency: 12,
        headline: 'Statutory Ruling Upheld',
        feedback:
          'Well judged! Babylon’s survival depended on shared irrigation canals. § 53 requires full grain restitution from any negligent dike owner.',
      },
      {
        id: 'c2_wrong_class',
        text: 'Excuse Nur-Adad from paying grain because he is an Awilu and Warad-Sin is only a Mushkenu.',
        outcomeType: 'wrong_class',
        deltaStability: -12,
        deltaMerchant: -6,
        deltaConsistency: -10,
        headline: 'Misapplied Social Class',
        feedback:
          'While social class mattered in injury cases, § 53 does not excuse nobles from maintaining irrigation dikes. Unchecked floods threaten the whole city.',
      },
      {
        id: 'c2_wrong_prop',
        text: 'Fine Nur-Adad just 2 shekels of silver as a symbolic warning.',
        outcomeType: 'wrong_prop',
        deltaStability: -9,
        deltaMerchant: -5,
        deltaConsistency: -9,
        headline: 'Disproportionate Ruling',
        feedback:
          'Too lenient! A tiny token fine leaves Warad-Sin unable to feed his family. § 53 requires replacing the entire lost barley harvest.',
      },
      {
        id: 'c2_arbitrary',
        text: 'Blame the river spirits and seize both farms for the royal treasury.',
        outcomeType: 'arbitrary',
        deltaStability: -26,
        deltaMerchant: -14,
        deltaConsistency: -20,
        headline: 'Public Unrest — Arbitrary Ruling!',
        feedback:
          'Outrage erupts in the courtyard! Seizing farms without a written statute violates the core purpose of Hammurabi’s public code: predictable, written justice.',
      },
    ],
  },
  {
    id: 'case_3_unsealed_receipt',
    title: 'The Unsealed Silver Caravan',
    category: 'Commerce',
    summary:
      'Caravan merchant Shamash-Hazir entrusted 15 shekels of wool to trading agent Iddin-Dagan. Iddin-Dagan claims he already repaid the silver, but he holds no sealed clay receipt.',
    relevantLawCode: '§ 104',
    relevantLawExcerpt:
      '§ 104: A trading agent must obtain a sealed clay receipt when repaying a merchant. Without a sealed receipt, unrecorded repayments cannot be claimed in court.',
    plaintiff: {
      name: 'Shamash-Hazir',
      occupation: 'Caravan Merchant',
      socialClass: 'Awilu',
      spriteKey: 'merchant',
      testimony:
        '“Here is our original contract tablet for 15 shekels of wool. Iddin-Dagan has brought me neither silver nor a sealed receipt!”',
    },
    defendant: {
      name: 'Iddin-Dagan',
      occupation: 'Trading Agent',
      socialClass: 'Mushkenu',
      spriteKey: 'commoner_mushkenu',
      testimony:
        '“I handed him the silver at the city gate last month! We were in a rush, so I did not ask for a sealed clay receipt.”',
    },
    options: [
      {
        id: 'c3_wrong_prop',
        text: 'Apply § 107: Force the merchant to pay the agent 6 times the silver for denying payment.',
        outcomeType: 'wrong_prop',
        deltaStability: -8,
        deltaMerchant: -16,
        deltaConsistency: -10,
        headline: 'Misapplied Commerce Statute',
        feedback:
          'Merchants are alarmed! § 107 only applies when the agent proves repayment with witnesses or a seal. Without a sealed receipt, § 104 governs the dispute.',
      },
      {
        id: 'c3_arbitrary',
        text: 'Flip a bronze scale weight to decide who is telling the truth.',
        outcomeType: 'arbitrary',
        deltaStability: -24,
        deltaMerchant: -20,
        deltaConsistency: -20,
        headline: 'Public Unrest — Arbitrary Ruling!',
        feedback:
          'Caravan guilds protest! Deciding commercial contracts by chance undermines written record-keeping and drives trade away from Babylon.',
      },
      {
        id: 'c3_exact',
        text: 'Apply § 104: Rule for the merchant because unsealed repayments cannot be claimed in court.',
        outcomeType: 'exact',
        deltaStability: 5,
        deltaMerchant: 10,
        deltaConsistency: 12,
        headline: 'Statutory Ruling Upheld',
        feedback:
          'Consistent with § 104! Requiring sealed clay receipts made long-distance Mesopotamian trade verifiable and prevented endless word-against-word disputes.',
      },
      {
        id: 'c3_wrong_class',
        text: 'Cancel the debt because commoner agents should not have to keep clay receipts.',
        outcomeType: 'wrong_class',
        deltaStability: -8,
        deltaMerchant: -14,
        deltaConsistency: -10,
        headline: 'Misapplied Commercial Rule',
        feedback:
          'Contract rules applied strictly to all trading agents under § 104 so merchants could trust caravan agreements.',
      },
    ],
  },
  {
    id: 'case_4_market_scuffle',
    title: 'The Market Square Bone-Break',
    category: 'Injury',
    summary:
      'During a heated argument over a pottery stall, noble Bel-Marduk struck potter Sin-Iqisha with a bronze staff, breaking the potter’s arm.',
    relevantLawCode: '§ 198',
    relevantLawExcerpt:
      '§ 198: If an Awilu (noble) breaks the bone or puts out the eye of a Mushkenu (commoner), he pays 1 mina (60 shekels) of silver instead of physical retaliation.',
    plaintiff: {
      name: 'Sin-Iqisha',
      occupation: 'Market Potter',
      socialClass: 'Mushkenu',
      spriteKey: 'commoner_mushkenu',
      testimony:
        '“Noble Bel-Marduk shattered my arm when I asked him to step back from my kiln! I cannot shape clay for months.”',
    },
    defendant: {
      name: 'Bel-Marduk',
      occupation: 'Noble Landowner',
      socialClass: 'Awilu',
      spriteKey: 'noble_awilu',
      testimony:
        '“I lost my temper, Magistrate. I will obey what is carved on the basalt stele—check my rank and his carefully!”',
    },
    options: [
      {
        id: 'c4_wrong_class',
        text: 'Apply § 196: Break Bel-Marduk’s own arm ("a bone for a bone") for equal retaliation.',
        outcomeType: 'wrong_class',
        deltaStability: -10,
        deltaMerchant: -4,
        deltaConsistency: -10,
        headline: 'Wrong Social Class Tier!',
        feedback:
          'Careful! § 196 ("eye for an eye / bone for a bone") applied ONLY when an Awilu injured another Awilu. Because Sin-Iqisha is a Mushkenu, § 198 sets a 1-mina silver fine.',
      },
      {
        id: 'c4_exact',
        text: 'Apply § 198: Order Bel-Marduk to pay 1 mina (60 shekels) of silver to Sin-Iqisha.',
        outcomeType: 'exact',
        deltaStability: 6,
        deltaMerchant: 5,
        deltaConsistency: 12,
        headline: 'Statutory Ruling Upheld',
        feedback:
          'Accurate reading of the stele! The Code of Hammurabi was NOT equal for all classes: physical retaliation (§ 196) applied between nobles, while injuring a Mushkenu carried a 1-mina silver fine (§ 198).',
      },
      {
        id: 'c4_wrong_prop',
        text: 'Apply § 199: Order Bel-Marduk to pay half an enslaved worker’s value in silver.',
        outcomeType: 'wrong_prop',
        deltaStability: -8,
        deltaMerchant: -4,
        deltaConsistency: -10,
        headline: 'Wrong Social Class Tier!',
        feedback:
          'Sin-Iqisha is a free Mushkenu (commoner), not a Wardu (enslaved person). Check § 198 on the Injury stele for injuries against a Mushkenu.',
      },
      {
        id: 'c4_arbitrary',
        text: 'Dismiss the case completely and tell the potter to apologize to the noble.',
        outcomeType: 'arbitrary',
        deltaStability: -25,
        deltaMerchant: -12,
        deltaConsistency: -20,
        headline: 'Public Unrest — Arbitrary Ruling!',
        feedback:
          'Artisans march in protest! Even though Babylon’s code was unequal across classes, it still guaranteed a clear, enforceable silver penalty when a noble harmed a commoner.',
      },
    ],
  },
  {
    id: 'case_5_stolen_temple_ox',
    title: 'The Stolen Temple Ox',
    category: 'Property',
    summary:
      'Cart driver Kubu was caught leading away a prized plowing ox branded with the emblem of the Great Temple of Babylon.',
    relevantLawCode: '§ 8',
    relevantLawExcerpt:
      '§ 8: Theft of an ox, sheep, donkey, or boat from the Temple or Palace requires 30× restitution; theft from a Mushkenu requires 10× restitution.',
    plaintiff: {
      name: 'Nergal-Usur',
      occupation: 'Temple Steward',
      socialClass: 'Awilu',
      spriteKey: 'noble_awilu',
      testimony:
        '“Kubu stole this branded ox straight from the Great Temple’s courtyard! The stele sets a strict penalty for Temple property.”',
    },
    defendant: {
      name: 'Kubu',
      occupation: 'Cart Driver',
      socialClass: 'Mushkenu',
      spriteKey: 'commoner_mushkenu',
      testimony:
        '“I took the ox, Magistrate, and I am ready to pay restitution—just treat it like any commoner’s ox, please!”',
    },
    options: [
      {
        id: 'c5_wrong_class',
        text: 'Order Kubu to repay 10 times the ox’s value, the same as stealing from a Mushkenu.',
        outcomeType: 'wrong_class',
        deltaStability: -10,
        deltaMerchant: -6,
        deltaConsistency: -10,
        headline: 'Wrong Ownership Tier!',
        feedback:
          'Look closely at § 8: 10× repayment applies to a Mushkenu’s livestock. Because this ox belonged to the Temple, the Code mandates 30× repayment.',
      },
      {
        id: 'c5_wrong_prop',
        text: 'Apply § 245: Order Kubu simply to return the ox (1 for 1) with no extra fine.',
        outcomeType: 'wrong_prop',
        deltaStability: -10,
        deltaMerchant: -10,
        deltaConsistency: -10,
        headline: 'Disproportionate Ruling',
        feedback:
          '§ 245 is for accidental neglect of a rented ox, not deliberate theft! § 8 requires heavy 30× restitution for stealing Temple property.',
      },
      {
        id: 'c5_arbitrary',
        text: 'Keep the ox for your own magistrate’s estate and banish Kubu without consulting the stele.',
        outcomeType: 'arbitrary',
        deltaStability: -26,
        deltaMerchant: -15,
        deltaConsistency: -20,
        headline: 'Public Unrest — Arbitrary Ruling!',
        feedback:
          'Citizens accuse the court of corruption! A magistrate must enforce the carved law—not invent personal rewards outside the Code.',
      },
      {
        id: 'c5_exact',
        text: 'Apply § 8 (Temple Tier): Order Kubu to repay 30 times the ox’s value to the Great Temple.',
        outcomeType: 'exact',
        deltaStability: 7,
        deltaMerchant: 6,
        deltaConsistency: 12,
        headline: 'Statutory Ruling Upheld',
        feedback:
          'Exact statute applied! § 8 shows how early Babylonian law protected state and temple institutions with triple the fine (30×) compared to commoner property (10×).',
      },
    ],
  },
  {
    id: 'case_6_injured_wardu',
    title: 'The Chariot & the Weaver’s Laborer',
    category: 'Injury',
    summary:
      'Noble chariot owner Nabu-Apla sped through the weavers’ alley and struck a Wardu (enslaved worker) belonging to merchant Damqatum, breaking the worker’s leg.',
    relevantLawCode: '§ 199',
    relevantLawExcerpt:
      '§ 199: If an Awilu puts out the eye or breaks the bone of another household’s Wardu (enslaved person), he must pay half the enslaved person’s value in silver to the owner.',
    plaintiff: {
      name: 'Damqatum',
      occupation: 'Textile Merchant (Owner)',
      socialClass: 'Awilu',
      spriteKey: 'merchant',
      testimony:
        '“Nabu-Apla’s reckless chariot broke the leg of my skilled Wardu weaver! He cannot work the loom for the season.”',
    },
    defendant: {
      name: 'Nabu-Apla',
      occupation: 'Noble Charioteer',
      socialClass: 'Awilu',
      spriteKey: 'noble_awilu',
      testimony:
        '“It was an accident in a narrow lane! I know I owe silver under the Code—tell me the exact amount for a Wardu.”',
    },
    options: [
      {
        id: 'c6_wrong_class',
        text: 'Apply § 196: Break Nabu-Apla’s own leg because both household owners are Awilu.',
        outcomeType: 'wrong_class',
        deltaStability: -10,
        deltaMerchant: -5,
        deltaConsistency: -10,
        headline: 'Wrong Social Class Tier!',
        feedback:
          'The injured person is a Wardu, not an Awilu. Under Hammurabi’s hierarchy, § 199 sets silver compensation (half the Wardu’s value) paid to the owner.',
      },
      {
        id: 'c6_exact',
        text: 'Apply § 199: Order Nabu-Apla to pay half the Wardu’s value in silver to Damqatum.',
        outcomeType: 'exact',
        deltaStability: 6,
        deltaMerchant: 7,
        deltaConsistency: 12,
        headline: 'Statutory Ruling Upheld',
        feedback:
          'Historically accurate to § 199! Notice how the Code treated Wardu legally as household property—compensated with silver to the owner rather than equal retaliation.',
      },
      {
        id: 'c6_wrong_prop',
        text: 'Apply § 198: Order Nabu-Apla to pay 1 full mina (60 shekels) of silver directly to the Wardu.',
        outcomeType: 'wrong_prop',
        deltaStability: -8,
        deltaMerchant: -5,
        deltaConsistency: -9,
        headline: 'Misapplied Injury Statute',
        feedback:
          '§ 198 (1 mina of silver) applies to a free Mushkenu. For a Wardu, § 199 specifies half the enslaved worker’s value paid to the owner.',
      },
      {
        id: 'c6_arbitrary',
        text: 'Confiscate Nabu-Apla’s chariot and auction it to the crowd.',
        outcomeType: 'arbitrary',
        deltaStability: -24,
        deltaMerchant: -14,
        deltaConsistency: -20,
        headline: 'Public Unrest — Arbitrary Ruling!',
        feedback:
          'Nobles and merchants alike protest! Inventing punishments not carved on the stele erodes confidence in Babylon’s written legal system.',
      },
    ],
  },
  {
    id: 'case_7_drought_loan',
    title: 'The Drought-Stricken Harvest Loan',
    category: 'Commerce',
    summary:
      'A blistering summer drought withered every barley stalk in the southern valley. Money-lender Taribatum still demands full silver interest from farmer Gimil-Gula.',
    relevantLawCode: '§ 48',
    relevantLawExcerpt:
      '§ 48: If a storm or drought destroys a debtor’s entire crop, the farmer owes no grain or interest for that year, and the clay debt tablet is paused.',
    plaintiff: {
      name: 'Taribatum',
      occupation: 'Silver Lender',
      socialClass: 'Awilu',
      spriteKey: 'merchant',
      testimony:
        '“A contract is a contract! Gimil-Gula borrowed silver for seed, and I want my full interest paid this harvest.”',
    },
    defendant: {
      name: 'Gimil-Gula',
      occupation: 'Valley Farmer',
      socialClass: 'Mushkenu',
      spriteKey: 'commoner_mushkenu',
      testimony:
        '“Every canal ran dry and my entire crop burned in the sun! Does the basalt stele not protect farmers in a drought year?”',
    },
    options: [
      {
        id: 'c7_wrong_prop',
        text: 'Order Gimil-Gula to pay half the interest now so the lender gets something.',
        outcomeType: 'wrong_prop',
        deltaStability: -9,
        deltaMerchant: -6,
        deltaConsistency: -10,
        headline: 'Incomplete Statutory Protection',
        feedback:
          '§ 48 does not split the interest—it cancels interest completely for a drought year so ruined farmers are not forced into permanent debt.',
      },
      {
        id: 'c7_wrong_class',
        text: 'Force Gimil-Gula into debt-servitude because an Awilu lender outranks a Mushkenu farmer.',
        outcomeType: 'wrong_class',
        deltaStability: -14,
        deltaMerchant: -5,
        deltaConsistency: -12,
        headline: 'Ignored Written Protection!',
        feedback:
          'Even though Taribatum is an Awilu, § 48 explicitly protects commoner farmers from interest payments when drought or flood destroys the harvest.',
      },
      {
        id: 'c7_exact',
        text: 'Apply § 48: Waive all interest for this drought year and pause the clay debt tablet.',
        outcomeType: 'exact',
        deltaStability: 8,
        deltaMerchant: 5,
        deltaConsistency: 12,
        headline: 'Statutory Ruling Upheld',
        feedback:
          'Well ruled! § 48 shows that Hammurabi’s Code also contained consumer and farmer protections to prevent crop failures from collapsing the economy.',
      },
      {
        id: 'c7_arbitrary',
        text: 'Smash the clay loan tablet permanently and fine Taribatum 30 shekels for asking.',
        outcomeType: 'arbitrary',
        deltaStability: -22,
        deltaMerchant: -22,
        deltaConsistency: -20,
        headline: 'Public Unrest — Arbitrary Ruling!',
        feedback:
          'Merchants refuse to lend seed silver! § 48 pauses interest for one bad year—it does not erase the original loan or punish lenders arbitrarily.',
      },
    ],
  },
];
