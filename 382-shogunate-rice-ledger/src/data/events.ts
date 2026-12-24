import { DomainEvent, DomainState } from '../types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export const TOKUGAWA_GLOSSARY: GlossaryEntry[] = [
  {
    term: 'Koku (石)',
    definition:
      'The traditional Japanese measure of rice volume—roughly 180 liters—considered enough to feed one person for a year. Tokugawa domains were taxed and ranked by their annual koku output.',
  },
  {
    term: 'Sankin-Kotai (参勤交代)',
    definition:
      'The Shogunate’s "alternate attendance" system requiring daimyo lords to travel in costly processions to Edo every other year while leaving their families in Edo as political guarantees of loyalty.',
  },
  {
    term: 'Jokamachi (城下町)',
    definition:
      'A castle-town built around a daimyo’s fortress. Artisans and merchants gathered here to supply samurai households, turning sleepy domains into thriving hubs of craft and trade.',
  },
  {
    term: 'Samurai Stipends (俸禄)',
    definition:
      'During the Tokugawa Peace, samurai served as salaried administrators rather than battlefield warriors, paid annual rice stipends from the domain granaries.',
  },
  {
    term: 'Merchant Debt & Fudasashi',
    definition:
      'Because samurai stipends and Edo processions required silver coin, domains relied on Osaka and Edo rice brokers (fudasashi). Overspending trapped many domains in compounding merchant debt.',
  },
  {
    term: 'Soroban (算盤)',
    definition:
      'The Japanese wooden bead abacus used by domain stewards and castle-town merchants to tally harvests, canal repairs, and tax ledgers.',
  },
];

export function buildDomainEvents(): DomainEvent[] {
  return [
    {
      id: 'autumn_typhoon',
      title: 'Fierce Autumn Typhoon',
      tag: 'Typhoon Warning',
      isTyphoon: true,
      description:
        'Gale winds and torrential rain sweep across the valley, overflowing the indigo river and threatening the earthen dikes of your terraced rice paddies.',
      historyNote:
        '<strong>Historical Note:</strong> Late-summer typhoons frequently ruined Tokugawa rice harvests. Domains with strong river embankments and reserve granaries avoided famine and peasant uprisings.',
      choices: [
        {
          id: 'emergency_dikes',
          label: 'Mobilize Emergency Dike Repair (−120 koku)',
          effectText: 'Protects terraced paddies (−8% paddy health instead of −24%), +6 Peasant Morale.',
          apply: (s: DomainState) => {
            if (s.kokuReserve >= 120) {
              s.kokuReserve -= 120;
            } else {
              const shortfall = 120 - s.kokuReserve;
              s.kokuReserve = 0;
              s.merchantDebt += shortfall;
            }
            s.paddyHealth = clamp(s.paddyHealth - 8, 15, 100);
            s.peasantMorale = clamp(s.peasantMorale + 6, 0, 100);
            return 'Workers reinforced the dikes before the storm crested!';
          },
        },
        {
          id: 'weather_storm',
          label: 'Shelter Granaries & Endure the Storm (0 koku)',
          effectText: 'Saves rice reserve, but floods damage paddies (−24% paddy health, −6 Morale).',
          apply: (s: DomainState) => {
            s.paddyHealth = clamp(s.paddyHealth - 24, 15, 100);
            s.peasantMorale = clamp(s.peasantMorale - 6, 0, 100);
            return 'Floodwaters breached the lower terraces. Extra irrigation funds will be needed.';
          },
        },
      ],
    },
    {
      id: 'artisan_silk_boom',
      title: 'Jokamachi Artisan Guild Boom',
      tag: 'Castle-Town Commerce',
      isFestival: true,
      description:
        'Master indigo dyers and lacquerware artisans seek a charter to open new workshops along the riverfront market street.',
      historyNote:
        '<strong>Historical Note:</strong> Under the Tokugawa Peace, castle-towns (jokamachi) flourished as specialty crafts—pottery, silk, lacquer, and sake—generated vital silver tax revenue.',
      choices: [
        {
          id: 'grant_charter',
          label: 'Grant Tax-Light Guild Charter (−60 koku)',
          effectText: '+14 Town Commerce, +100 koku commerce bonus next year, +5 Peasant Morale.',
          apply: (s: DomainState) => {
            if (s.kokuReserve >= 60) {
              s.kokuReserve -= 60;
            } else {
              s.merchantDebt += 60 - s.kokuReserve;
              s.kokuReserve = 0;
            }
            s.commerceLevel = clamp(s.commerceLevel + 14, 0, 100);
            s.peasantMorale = clamp(s.peasantMorale + 5, 0, 100);
            return 'New indigo-dyer storefronts line the jokamachi riverfront!';
          },
        },
        {
          id: 'levy_license',
          label: 'Levy Immediate Merchant License Fee (+110 koku)',
          effectText: '+110 koku now, +4 Town Commerce, −4 Peasant Morale.',
          apply: (s: DomainState) => {
            s.kokuReserve += 110;
            s.commerceLevel = clamp(s.commerceLevel + 4, 0, 100);
            s.peasantMorale = clamp(s.peasantMorale - 4, 0, 100);
            return 'Merchant fees swell the granary treasury immediately.';
          },
        },
      ],
    },
    {
      id: 'shogunate_inspector',
      title: 'Shogunate Inspector Arrives',
      tag: 'Edo Mandate',
      description:
        'An official inspector (junkenshi) from Edo rides through the highway barrier gate to review your domain roads, castle walls, and tax ledgers.',
      historyNote:
        '<strong>Historical Note:</strong> The Tokugawa Shogunate dispatched traveling inspectors to monitor every daimyo’s loyalty, castle upkeep, and governance.',
      choices: [
        {
          id: 'lavish_banquet',
          label: 'Host Formal Tea & Castle Inspection (−90 koku)',
          effectText: '+12 Shogunate Favor, +4 Samurai Loyalty.',
          apply: (s: DomainState) => {
            if (s.kokuReserve >= 90) {
              s.kokuReserve -= 90;
            } else {
              s.merchantDebt += 90 - s.kokuReserve;
              s.kokuReserve = 0;
            }
            s.shogunateFavor = clamp(s.shogunateFavor + 12, 0, 100);
            s.samuraiLoyalty = clamp(s.samuraiLoyalty + 4, 0, 100);
            return 'The Edo inspector praises your orderly castle and ledger!';
          },
        },
        {
          id: 'modest_review',
          label: 'Present Frugality & Honest Ledgers (0 koku)',
          effectText: 'No cost; +4 Shogunate Favor if debt is under 200, else −6 Favor.',
          apply: (s: DomainState) => {
            if (s.merchantDebt < 200) {
              s.shogunateFavor = clamp(s.shogunateFavor + 4, 0, 100);
              return 'The inspector commends your frugal, debt-free stewardship.';
            } else {
              s.shogunateFavor = clamp(s.shogunateFavor - 6, 0, 100);
              return 'The inspector frowns upon your mounting merchant debts.';
            }
          },
        },
      ],
    },
    {
      id: 'peasant_petition',
      title: 'Village Headmen Tax Petition',
      tag: 'Rural Unrest',
      description:
        'Elders from the upper terraced villages gather peacefully at the river bridge, requesting a modest rice rebate after a taxing planting season.',
      historyNote:
        '<strong>Historical Note:</strong> Peasants formed the backbone of Tokugawa rice production. Ignoring village petitions risked hyakusho ikki (peasant uprisings), which also damaged a lord’s standing in Edo.',
      choices: [
        {
          id: 'grant_rebate',
          label: 'Grant Granary Rice Rebate (−80 koku)',
          effectText: '+12 Peasant Morale, +5% Paddy Health as farmers tend terraces eagerly.',
          apply: (s: DomainState) => {
            if (s.kokuReserve >= 80) {
              s.kokuReserve -= 80;
            } else {
              s.merchantDebt += 80 - s.kokuReserve;
              s.kokuReserve = 0;
            }
            s.peasantMorale = clamp(s.peasantMorale + 12, 0, 100);
            s.paddyHealth = clamp(s.paddyHealth + 5, 0, 100);
            return 'Grateful villagers return to strengthen the upper rice terraces.';
          },
        },
        {
          id: 'refuse_petition',
          label: 'Uphold Full Rice Tax Collection (+50 koku)',
          effectText: '+50 koku now, −12 Peasant Morale, +4 Samurai Loyalty.',
          apply: (s: DomainState) => {
            s.kokuReserve += 50;
            s.peasantMorale = clamp(s.peasantMorale - 12, 0, 100);
            s.samuraiLoyalty = clamp(s.samuraiLoyalty + 4, 0, 100);
            return 'Full quotas are collected, but murmurs of discontent spread.';
          },
        },
      ],
    },
    {
      id: 'autumn_festival',
      title: 'Harvest Lantern Festival',
      tag: 'Seasonal Festival',
      isFestival: true,
      description:
        'Town merchants and village shrines propose an autumn lantern festival along the riverfront to celebrate the Tokugawa peace and draw travelers from the Edo road.',
      historyNote:
        '<strong>Historical Note:</strong> Seasonal matsuri festivals unified samurai, artisans, and farmers while boosting inn and market trade along the highway.',
      choices: [
        {
          id: 'sponsor_festival',
          label: 'Sponsor Grand River Lanterns (−70 koku)',
          effectText: '+10 Peasant Morale, +8 Town Commerce, +5 Samurai Loyalty.',
          apply: (s: DomainState) => {
            if (s.kokuReserve >= 70) {
              s.kokuReserve -= 70;
            } else {
              s.merchantDebt += 70 - s.kokuReserve;
              s.kokuReserve = 0;
            }
            s.peasantMorale = clamp(s.peasantMorale + 10, 0, 100);
            s.commerceLevel = clamp(s.commerceLevel + 8, 0, 100);
            s.samuraiLoyalty = clamp(s.samuraiLoyalty + 5, 0, 100);
            return 'Vermilion lanterns illuminate the riverfront in joyful celebration!';
          },
        },
        {
          id: 'quiet_observance',
          label: 'Hold Modest Shrine Observance (0 koku)',
          effectText: 'Saves rice reserve; +3 Peasant Morale.',
          apply: (s: DomainState) => {
            s.peasantMorale = clamp(s.peasantMorale + 3, 0, 100);
            return 'A quiet, dignified harvest prayer keeps the ledger steady.';
          },
        },
      ],
    },
    {
      id: 'osaka_rice_surge',
      title: 'Osaka Rice Exchange Surge',
      tag: 'Merchant Market',
      description:
        'Rice prices at the Osaka Dojima Exchange have spiked! Brokers offer generous silver coin for surplus domain rice—or favorable terms to clear existing debt.',
      historyNote:
        '<strong>Historical Note:</strong> Osaka’s Dojima Rice Exchange became one of the world’s earliest futures markets, where domains converted rice taxes into silver currency.',
      choices: [
        {
          id: 'sell_surplus',
          label: 'Export Rice to Osaka Exchange (+140 koku value)',
          effectText: '+140 koku treasury value, +5 Town Commerce, −4 Peasant Morale.',
          apply: (s: DomainState) => {
            s.kokuReserve += 140;
            s.commerceLevel = clamp(s.commerceLevel + 5, 0, 100);
            s.peasantMorale = clamp(s.peasantMorale - 4, 0, 100);
            return 'Osaka brokers pay top silver for your domain’s prime harvest!';
          },
        },
        {
          id: 'renegotiate_debt',
          label: 'Renegotiate Merchant Debt Terms',
          effectText: 'Cancels up to 180 koku of Merchant Debt (or +60 koku if debt-free).',
          apply: (s: DomainState) => {
            if (s.merchantDebt > 0) {
              const cleared = Math.min(180, s.merchantDebt);
              s.merchantDebt -= cleared;
              return `Clever negotiation erased ${cleared} koku of merchant debt!`;
            } else {
              s.kokuReserve += 60;
              return 'With clean books, brokers pay a 60 koku trade dividend!';
            }
          },
        },
      ],
    },
    {
      id: 'summer_drought',
      title: 'Dry Summer Winds',
      tag: 'Weather Hazard',
      description:
        'Unusually sparse summer rains lower the valley river. Upper rice terraces risk cracking unless sluice gates are carefully managed.',
      historyNote:
        '<strong>Historical Note:</strong> Tokugawa domains invested heavily in mountain reservoirs and terraced sluice canals to double Japan’s cultivated rice acreage over two centuries.',
      choices: [
        {
          id: 'dredge_canals',
          label: 'Dredge Mountain Sluices (−80 koku)',
          effectText: '+6% Paddy Health, prevents drought damage.',
          apply: (s: DomainState) => {
            if (s.kokuReserve >= 80) {
              s.kokuReserve -= 80;
            } else {
              s.merchantDebt += 80 - s.kokuReserve;
              s.kokuReserve = 0;
            }
            s.paddyHealth = clamp(s.paddyHealth + 6, 0, 100);
            return 'Mountain spring water flows cleanly through the upper terraces.';
          },
        },
        {
          id: 'ration_water',
          label: 'Ration Water Strictly (0 koku)',
          effectText: '−10% Paddy Health, −4 Peasant Morale, preserves granary.',
          apply: (s: DomainState) => {
            s.paddyHealth = clamp(s.paddyHealth - 10, 15, 100);
            s.peasantMorale = clamp(s.peasantMorale - 4, 0, 100);
            return 'Water rationing saved the core crop, though upper plots parched.';
          },
        },
      ],
    },
    {
      id: 'samurai_academy',
      title: 'Castle Retainer Academy',
      tag: 'Samurai Quarters',
      description:
        'Senior retainers propose expanding the castle school to train younger samurai in calligraphy, accounting, and domain law during peacetime.',
      historyNote:
        '<strong>Historical Note:</strong> During 250 years of Tokugawa Peace, samurai transformed from warriors into educated bureaucrats, scholars, and domain administrators.',
      choices: [
        {
          id: 'fund_academy',
          label: 'Endow the Retainer School (−70 koku)',
          effectText: '+12 Samurai Loyalty, +6 Shogunate Favor.',
          apply: (s: DomainState) => {
            if (s.kokuReserve >= 70) {
              s.kokuReserve -= 70;
            } else {
              s.merchantDebt += 70 - s.kokuReserve;
              s.kokuReserve = 0;
            }
            s.samuraiLoyalty = clamp(s.samuraiLoyalty + 12, 0, 100);
            s.shogunateFavor = clamp(s.shogunateFavor + 6, 0, 100);
            return 'Scholarly retainers sharpen both brush and ledger in the keep!';
          },
        },
        {
          id: 'defer_academy',
          label: 'Defer Construction Until Harvests Grow (0 koku)',
          effectText: 'No cost; −3 Samurai Loyalty.',
          apply: (s: DomainState) => {
            s.samuraiLoyalty = clamp(s.samuraiLoyalty - 3, 0, 100);
            return 'Retainers accept the delay, though morale cools slightly.';
          },
        },
      ],
    },
  ];
}
