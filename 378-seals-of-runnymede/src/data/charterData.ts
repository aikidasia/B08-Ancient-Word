import { CrisisEvent, EpilogueReport, FactionKey, GameState, NegotiationRound } from '../types';

export const NEGOTIATION_ROUNDS: NegotiationRound[] = [
  {
    roundNumber: 1,
    articleNumeral: 'I',
    title: 'Article I: Scutage & Consent for Taxation',
    prompt: 'Rebellious barons refuse arbitrary war taxes, while the Crown warns that border garrisons need silver.',
    options: [
      {
        id: 'tax_common_counsel',
        title: 'Consent by Common Counsel',
        stance: 'barons',
        stanceLabel: 'Barons Charter',
        description: 'No extraordinary scutage or aid may be levied without the Common Counsel of the realm.',
        effects: { barons: 18, merchants: 8, authority: -16, defense: -14 },
        cloutGain: 0,
        tag: 'tax_consent',
      },
      {
        id: 'tax_capped_levy',
        title: 'Capped Scutage & Three Aids',
        stance: 'compromise',
        stanceLabel: 'Compromise',
        description: 'Allow three customary royal aids at fixed rates; all further taxes require baronial consent.',
        effects: { barons: 10, merchants: 5, authority: -10, defense: -4 },
        cloutGain: 1,
        tag: 'tax_compromise',
      },
      {
        id: 'tax_royal_writ',
        title: 'Emergency Crown Levies',
        stance: 'crown',
        stanceLabel: 'Crown Writ',
        description: 'Preserve unilateral royal war levies whenever castles face threat, funding strong garrisons.',
        effects: { barons: -18, merchants: -8, authority: 14, defense: 16 },
        cloutGain: 0,
        tag: 'tax_crown',
      },
    ],
  },
  {
    roundNumber: 2,
    articleNumeral: 'II',
    title: 'Article II: Due Process & Trial by Peers',
    prompt: 'Nobles and townsfolk alike demand an end to secret arrests and seized estates without lawful trial.',
    options: [
      {
        id: 'justice_peers',
        title: 'Lawful Judgment of Equals',
        stance: 'barons',
        stanceLabel: 'Rule of Law',
        description: 'No free person shall be imprisoned or dispossessed except by judgment of peers and the law of the land.',
        effects: { barons: 16, merchants: 12, church: 8, authority: -18, defense: -8 },
        cloutGain: 0,
        tag: 'trial_peers',
      },
      {
        id: 'justice_circuit',
        title: 'Fixed Westminster Assizes',
        stance: 'compromise',
        stanceLabel: 'Compromise',
        description: 'Hold regular public courts at fixed places with royal judges overseen by local knights.',
        effects: { barons: 8, merchants: 10, church: 6, authority: -10, defense: -2 },
        cloutGain: 1,
        tag: 'fixed_courts',
      },
      {
        id: 'justice_fines',
        title: 'Crown Bench & Royal Fines',
        stance: 'crown',
        stanceLabel: 'Crown Writ',
        description: 'Keep swift royal justices answering solely to the monarch, replenishing the royal exchequer.',
        effects: { barons: -14, merchants: -12, church: -6, authority: 14, defense: 14 },
        cloutGain: 0,
        tag: 'crown_courts',
      },
    ],
  },
  {
    roundNumber: 3,
    articleNumeral: 'III',
    title: 'Article III: Trade, Tolls & Uniform Measures',
    prompt: 'London merchants protest erratic river tolls and inconsistent weights that choke commerce.',
    options: [
      {
        id: 'trade_measures',
        title: 'Uniform Weights & Safe Passage',
        stance: 'compromise',
        stanceLabel: 'Compromise',
        description: 'Establish one measure of wine, ale, and grain across England and guarantee safe passage for traders.',
        effects: { merchants: 18, barons: 4, authority: -8, defense: 4 },
        cloutGain: 1,
        tag: 'uniform_weights',
      },
      {
        id: 'trade_london_free',
        title: 'Abolish All River Tolls',
        stance: 'barons',
        stanceLabel: 'Guild Charter',
        description: 'Confirm London’s ancient liberties and dismantle all royal river weirs and customs duties.',
        effects: { merchants: 22, barons: 6, authority: -12, defense: -16 },
        cloutGain: 0,
        tag: 'free_trade',
      },
      {
        id: 'trade_crown_customs',
        title: 'Royal Port Tariffs',
        stance: 'crown',
        stanceLabel: 'Crown Writ',
        description: 'Standardize weights but collect a fixed royal tariff at every port to pay the realm’s archers.',
        effects: { merchants: -16, barons: -4, authority: 10, defense: 18 },
        cloutGain: 0,
        tag: 'royal_tariffs',
      },
    ],
  },
  {
    roundNumber: 4,
    articleNumeral: 'IV',
    title: 'Article IV: Liberties of the English Church',
    prompt: 'The Archbishop of Canterbury insists the Church remain free from royal meddling in its elections.',
    options: [
      {
        id: 'church_free',
        title: 'Freedom of Canonical Elections',
        stance: 'church',
        stanceLabel: 'Church Charter',
        description: 'Declare the English Church free, with inviolable rights and independent election of bishops.',
        effects: { church: 20, barons: 6, authority: -14, defense: -10 },
        cloutGain: 0,
        tag: 'church_free',
      },
      {
        id: 'church_concordat',
        title: 'Concordat of Canterbury',
        stance: 'compromise',
        stanceLabel: 'Compromise',
        description: 'Guarantee free church elections while retaining customary feudal homage for church estates.',
        effects: { church: 12, barons: 4, merchants: 4, authority: -8, defense: -2 },
        cloutGain: 1,
        tag: 'church_concordat',
      },
      {
        id: 'church_revenues',
        title: 'Crown Custody of Vacant Sees',
        stance: 'crown',
        stanceLabel: 'Crown Writ',
        description: 'Allow the Crown to collect revenues from vacant bishoprics to bolster frontier castles.',
        effects: { church: -20, barons: -4, authority: 12, defense: 16 },
        cloutGain: 0,
        tag: 'church_crown',
      },
    ],
  },
  {
    roundNumber: 5,
    articleNumeral: 'V',
    title: 'Article V: Royal Forests & Sheriffs’ Conduct',
    prompt: 'County sheriffs seize livestock and timber under harsh Forest Laws, sparking unrest in the shires.',
    options: [
      {
        id: 'forest_disafforest',
        title: 'Disafforest New Royal Lands',
        stance: 'barons',
        stanceLabel: 'Shire Charter',
        description: 'Return all lands newly enclosed as royal forest and strip sheriffs of arbitrary seizure powers.',
        effects: { barons: 16, merchants: 10, church: 4, authority: -12, defense: -12 },
        cloutGain: 0,
        tag: 'forest_reform',
      },
      {
        id: 'forest_inquest',
        title: 'Twelve-Knight Shire Inquest',
        stance: 'compromise',
        stanceLabel: 'Compromise',
        description: 'Swear twelve elected knights per county to audit corrupt bailiffs while preserving lawful royal dues.',
        effects: { barons: 10, merchants: 8, church: 4, authority: -8, defense: -2 },
        cloutGain: 1,
        tag: 'shire_inquest',
      },
      {
        id: 'forest_crown',
        title: 'Uphold Royal Forest Fines',
        stance: 'crown',
        stanceLabel: 'Crown Writ',
        description: 'Maintain royal forest courts and timber rights to finance ships and border forts.',
        effects: { barons: -14, merchants: -10, church: -6, authority: 12, defense: 15 },
        cloutGain: 0,
        tag: 'forest_crown',
      },
    ],
  },
  {
    roundNumber: 6,
    articleNumeral: 'VI',
    title: 'Article VI: Feudal Reliefs, Wards & Widows',
    prompt: 'Heirs and widows face ruinous inheritance fees when estates pass under royal wardship.',
    options: [
      {
        id: 'wards_cap',
        title: 'Fixed Reliefs & Widows’ Dower',
        stance: 'barons',
        stanceLabel: 'Family Rights',
        description: 'Cap inheritance fees at ancient custom and forbid forcing any widow to remarry against her will.',
        effects: { barons: 14, church: 12, merchants: 6, authority: -12, defense: -12 },
        cloutGain: 0,
        tag: 'widows_rights',
      },
      {
        id: 'wards_stewards',
        title: 'Accountable Estate Stewards',
        stance: 'compromise',
        stanceLabel: 'Compromise',
        description: 'Keep moderate inheritance dues but require sworn stewards to maintain wards’ lands without waste.',
        effects: { barons: 8, church: 8, merchants: 6, authority: -6, defense: 2 },
        cloutGain: 1,
        tag: 'steward_reform',
      },
      {
        id: 'wards_auction',
        title: 'Royal Wardship Charters',
        stance: 'crown',
        stanceLabel: 'Crown Writ',
        description: 'Permit the Crown to sell lucrative wardships to fund loyal knights and coastal defenses.',
        effects: { barons: -16, church: -10, authority: 12, defense: 16 },
        cloutGain: 0,
        tag: 'wardship_crown',
      },
    ],
  },
  {
    roundNumber: 7,
    articleNumeral: 'VII',
    title: 'Article VII: The Security Clause & Enforcement',
    prompt: 'The final hurdle: how shall the realm guarantee that even the monarch obeys the sealed Charter?',
    options: [
      {
        id: 'security_council_25',
        title: 'Council of 25 Barons',
        stance: 'barons',
        stanceLabel: 'Enforcement',
        description: 'Empower 25 elected barons to petition the Crown and seize royal castles if the Charter is breached.',
        effects: { barons: 22, merchants: 8, church: 6, authority: -22, defense: -14 },
        cloutGain: 0,
        tag: 'council_25',
      },
      {
        id: 'security_joint_court',
        title: 'Charter Council & Oath of Peace',
        stance: 'compromise',
        stanceLabel: 'Compromise',
        description: 'Form a mixed council of barons, London elders, and prelates to enforce violations before any seizure.',
        effects: { barons: 12, merchants: 12, church: 10, authority: -14, defense: -4 },
        cloutGain: 1,
        tag: 'joint_council',
      },
      {
        id: 'security_royal_oath',
        title: 'Monarch’s Sole Oath',
        stance: 'crown',
        stanceLabel: 'Crown Writ',
        description: 'Rely solely on the royal oath without an enforcement council, preserving swift command of the army.',
        effects: { barons: -22, merchants: -10, church: -8, authority: 18, defense: 14 },
        cloutGain: 0,
        tag: 'sole_oath',
      },
    ],
  },
];

export function createFactionCrisis(faction: FactionKey): CrisisEvent {
  if (faction === 'barons') {
    return {
      id: 'crisis_barons',
      kicker: 'Faction Walkout • Crisis Summit',
      title: 'Armed Barons Surround the Pavilion!',
      description: 'Baronial approval has collapsed! Steel-clad lords are mounting their warhorses outside Runnymede. De-escalate the standoff before civil war erupts.',
      triggerFaction: 'barons',
      choices: [
        {
          id: 'barons_clout',
          title: 'Invoke Past Compromises',
          description: 'Spend 2 Political Clout to remind the barons of sealed guarantees and restore trust cleanly.',
          cloutCost: 2,
          effects: { barons: 28, authority: -8 },
        },
        {
          id: 'barons_gold',
          title: 'Remit Unpaid Scutage',
          description: 'Forgive back-taxes from the royal treasury to bring the barons back to the table.',
          cloutCost: 0,
          effects: { barons: 24, defense: -16 },
        },
        {
          id: 'barons_force',
          title: 'Summon Royal Mercenaries',
          description: 'Hold the pavilion by force of arms—keeping silver intact, but inflaming royal tyranny.',
          cloutCost: 0,
          effects: { barons: 14, authority: 15, defense: 4 },
        },
      ],
    };
  }

  if (faction === 'merchants') {
    return {
      id: 'crisis_merchants',
      kicker: 'Faction Walkout • Crisis Summit',
      title: 'London Closes Its Gates!',
      description: 'Merchant approval has hit zero! Guildmasters threaten to cut off supplies and silver loans to Runnymede unless their grievances are answered immediately.',
      triggerFaction: 'merchants',
      choices: [
        {
          id: 'merchants_clout',
          title: 'Broker Guild Mediation',
          description: 'Spend 2 Political Clout to bring London elders back under sworn safe-conduct.',
          cloutCost: 2,
          effects: { merchants: 28, authority: -6 },
        },
        {
          id: 'merchants_rebate',
          title: 'Issue Treasury Rebates',
          description: 'Refund disputed port tolls directly from the defense chest.',
          cloutCost: 0,
          effects: { merchants: 24, defense: -15 },
        },
        {
          id: 'merchants_seize',
          title: 'Commandeer Supply Barges',
          description: 'Assert royal prerogative over Thames trade, escalating Crown authority.',
          cloutCost: 0,
          effects: { merchants: 14, authority: 14, defense: 5 },
        },
      ],
    };
  }

  return {
    id: 'crisis_church',
    kicker: 'Faction Walkout • Crisis Summit',
    title: 'Archbishop Threatens Interdict!',
    description: 'Church approval has fallen to zero! Prelates prepare to withdraw their blessing from the Charter, which would shatter the legitimacy of the talks.',
    triggerFaction: 'church',
    choices: [
      {
        id: 'church_clout',
        title: 'Appeal to Canon Mediation',
        description: 'Spend 2 Political Clout to reconcile Canterbury and the Crown peacefully.',
        cloutCost: 2,
        effects: { church: 28, authority: -6 },
      },
      {
        id: 'church_almonry',
        title: 'Restore Abbey Revenues',
        description: 'Pay restitution to Canterbury from the royal treasury.',
        cloutCost: 0,
        effects: { church: 24, defense: -15 },
      },
      {
        id: 'church_decree',
        title: 'Invoke Royal Supremacy',
        description: 'Pressure the clergy to stay through royal decree, raising Crown power dangerously.',
        cloutCost: 0,
        effects: { church: 14, authority: 15, defense: 4 },
      },
    ],
  };
}

export function createMidpointCrisis(roundNumber: number): CrisisEvent {
  if (roundNumber === 3) {
    return {
      id: 'crisis_runnymede_rumor',
      kicker: 'Sudden Crisis Summit • Runnymede Meadow',
      title: 'Rumor of Royal Mercenaries at Dover!',
      description: 'Word sweeps the meadow that foreign soldiers are landing at Dover. Barons and merchants shout betrayal inside the pavilion!',
      choices: [
        {
          id: 'mid1_clout',
          title: 'Deploy Diplomatic Clout',
          description: 'Spend 1 Political Clout to read sworn dispatches and calm every delegation.',
          cloutCost: 1,
          effects: { barons: 12, merchants: 10, authority: -8 },
        },
        {
          id: 'mid1_disband',
          title: 'Dismiss Border Levies',
          description: 'Order the Dover garrison home immediately to prove good faith, weakening defense.',
          cloutCost: 0,
          effects: { barons: 14, authority: -10, defense: -14 },
        },
        {
          id: 'mid1_defy',
          title: 'Defend the Royal Garrison',
          description: 'Insist the monarch needs loyal troops, angering the barons and raising Crown power.',
          cloutCost: 0,
          effects: { barons: -10, authority: 10, defense: 10 },
        },
      ],
    };
  }

  return {
    id: 'crisis_papal_envoy',
    kicker: 'Sudden Crisis Summit • Runnymede Meadow',
    title: 'Envoy Arrives With Urgent Letters!',
    description: 'An envoy warns that Rome questions the barons’ demands while the treasury runs low. Tensions threaten to derail the final articles.',
    choices: [
      {
        id: 'mid2_clout',
        title: 'Rally the Mediators',
        description: 'Spend 2 Political Clout to draft a joint pledge of lawful peace backed by all sides.',
        cloutCost: 2,
        effects: { barons: 10, merchants: 10, church: 12, authority: -8 },
      },
      {
        id: 'mid2_tribute',
        title: 'Pay Diplomatic Tribute',
        description: 'Fund an embassy to Rome from the royal coffers to buy time for the Charter.',
        cloutCost: 0,
        effects: { church: 14, barons: 6, defense: -14 },
      },
      {
        id: 'mid2_assert',
        title: 'Declare Royal Prerogative',
        description: 'Back the Crown’s objection to baronial oversight, strengthening authority.',
        cloutCost: 0,
        effects: { barons: -12, church: 6, authority: 12, defense: 8 },
      },
    ],
  };
}

export function buildEpilogueReport(state: GameState): EpilogueReport {
  const { meters, outcome, sealedArticles } = state;

  if (outcome === 'civil_war') {
    return {
      kicker: 'Negotiations Failed • 1215',
      title: 'Civil War Ignites Across England',
      subtitle: 'Unchecked Crown Power drove the barons from Runnymede to open rebellion.',
      entries: [
        {
          faction: 'The Barons',
          icon: 'assets/sprites/emblem_barons.png',
          text: 'Convinced the monarch would never honor unwritten promises, the barons raised their banners and marched on royal castles.',
        },
        {
          faction: 'Merchants & Townsfolk',
          icon: 'assets/sprites/emblem_merchants.png',
          text: 'London’s guilds barricaded the city gates as trade along the Thames ground to a halt amid the First Barons’ War.',
        },
        {
          faction: 'The Church',
          icon: 'assets/sprites/emblem_church.png',
          text: 'Archbishop Stephen Langton mourned the collapse of peace, urging both sides back to the rule of law.',
        },
        {
          faction: 'The English Crown',
          icon: 'assets/sprites/emblem_crown.png',
          text: 'By clinging to unchecked authority, the monarch sparked a bitter civil war that devastated the shires.',
        },
      ],
      historyNote: 'Historical Lesson: Without enforceable limits on royal power, distrust between crown and subjects erupted into civil war in 1215.',
    };
  }

  if (outcome === 'defense_collapse') {
    return {
      kicker: 'Negotiations Failed • 1215',
      title: 'Realm Defense Collapses',
      subtitle: 'With the royal treasury stripped bare, England’s castles and coast stood undefended.',
      entries: [
        {
          faction: 'The Barons',
          icon: 'assets/sprites/emblem_barons.png',
          text: 'Though the barons won sweeping concessions, rival lords soon quarreled over undefended borderlands.',
        },
        {
          faction: 'Merchants & Townsfolk',
          icon: 'assets/sprites/emblem_merchants.png',
          text: 'Without royal patrols on the roads and seas, bandits and raiders disrupted fairs across the kingdom.',
        },
        {
          faction: 'The Church',
          icon: 'assets/sprites/emblem_church.png',
          text: 'Monasteries sheltered displaced villagers as the Crown lacked the funds to uphold order.',
        },
        {
          faction: 'The English Crown',
          icon: 'assets/sprites/emblem_crown.png',
          text: 'Stripped of all lawful revenue, the monarchy could neither pay garrisons nor enforce the very Charter it signed.',
        },
      ],
      historyNote: 'Historical Lesson: Constitutional government requires balance—limiting arbitrary taxation while preserving lawful revenue to defend the realm.',
    };
  }

  // Victory Epilogue!
  const avgApproval = Math.round((meters.barons + meters.merchants + meters.church) / 3);
  const hasCouncil = sealedArticles.some(a => a.tag === 'council_25' || a.tag === 'joint_council');
  const hasTrial = sealedArticles.some(a => a.tag === 'trial_peers' || a.tag === 'fixed_courts');
  const hasTaxConsent = sealedArticles.some(a => a.tag === 'tax_consent' || a.tag === 'tax_compromise');

  let title = 'The Enduring Great Charter';
  let subtitle = 'All seven articles are sealed in crimson wax. The Rule of Law takes root at Runnymede.';
  if (avgApproval < 45 || meters.authority > 78) {
    title = 'A Fragile Peace at Runnymede';
    subtitle = 'The Charter is sealed, though lingering tensions will test the realm in the years ahead.';
  } else if (avgApproval >= 62 && meters.authority <= 55 && meters.defense >= 40) {
    title = 'Triumph of the Rule of Law';
    subtitle = 'A masterwork of medieval diplomacy—balancing liberty, justice, and a resilient realm!';
  }

  const baronsText = meters.barons >= 60
    ? `Triumphant and reassured${hasCouncil ? ' by the Enforcement Council' : ''}, the barons sheathed their swords and swore renewed fealty under the law.`
    : meters.barons >= 35
    ? 'The barons accepted the sealed parchment with watchful eyes, ready to hold royal sheriffs to every written promise.'
    : 'Grumbling over lingering royal privileges, the barons returned to their estates—bound to peace for now, yet restless.';

  const merchantsText = meters.merchants >= 60
    ? 'London’s guilds flourished under fair weights, safe river passage, and predictable tolls, bringing prosperity to the towns.'
    : meters.merchants >= 35
    ? 'Townsfolk welcomed calmer markets and clearer rules, gradually rebuilding trade along the Thames.'
    : 'Merchants chafed under remaining tariffs, petitioning future councils for broader commercial freedoms.';

  const churchText = meters.church >= 60
    ? 'Cathedrals rang their bells across England as the Church preserved its liberties and championed copies of the Charter in every shire.'
    : meters.church >= 35
    ? 'The Archbishop of Canterbury endorsed the settlement, safeguarding sacred customs and mediating local disputes.'
    : 'Clergy remained wary of Crown influence over church estates, yet honored the peace forged on the meadow.';

  const crownText = meters.defense >= 45 && meters.authority <= 65
    ? 'Though bound beneath the law for the first time, the Crown retained steady lawful revenue to guard castles and keep the King’s Peace.'
    : meters.defense < 30
    ? 'The monarch’s authority was firmly checked, though tight royal coffers forced careful budgeting across frontier garrisons.'
    : 'The Crown preserved formidable executive power, but the sealed articles set a lasting precedent that even a king is not above the law.';

  const pillars: string[] = [];
  if (hasTaxConsent) pillars.push('taxation by consent');
  if (hasTrial) pillars.push('due process and trial by peers');
  if (hasCouncil) pillars.push('enforceable accountability');
  const pillarStr = pillars.length > 0 ? pillars.join(', ') : 'written legal limits';

  return {
    kicker: 'Great Charter Sealed • June 15, 1215',
    title,
    subtitle,
    entries: [
      { faction: 'The Barons', icon: 'assets/sprites/emblem_barons.png', text: baronsText },
      { faction: 'Merchants & Townsfolk', icon: 'assets/sprites/emblem_merchants.png', text: merchantsText },
      { faction: 'The Church', icon: 'assets/sprites/emblem_church.png', text: churchText },
      { faction: 'Crown & Realm', icon: 'assets/sprites/emblem_crown.png', text: crownText },
    ],
    historyNote: `Historical Legacy (Magna Carta, 1215): Your sealed charter established ${pillarStr}—foundational principles of the Rule of Law and constitutional limits on government power.`,
  };
}
