import type {
  CrisisEvent,
  FiscalPolicy,
  MonetaryPolicy,
  NationId,
  NationState,
  SimulationState,
  TariffPolicy,
  TradeLink,
} from './types';

export const NATION_ORDER: NationId[] = ['USA', 'DEU', 'GBR', 'FRA', 'LAT'];

export const MONTH_NAMES = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC',
];

export const TARIFF_HINTS: Record<TariffPolicy, string> = {
  open: '+Global trade & partner exports',
  moderate: 'Balanced revenue tariff',
  wall: 'Slashes trade arcs; triggers retaliation',
};

export const MONETARY_HINTS: Record<MonetaryPolicy, string> = {
  gold: 'Deflationary peg; high bank stress',
  managed: 'Moderate credit accommodation',
  devalue: 'Cuts unemployment; boosts exports',
};

export const FISCAL_HINTS: Record<FiscalPolicy, string> = {
  austerity: 'Cuts deficit; deepens joblessness',
  neutral: 'Baseline public spending',
  works: 'Strong jobs & stability stimulus',
};

export function createInitialNations(): Record<NationId, NationState> {
  return {
    USA: {
      id: 'USA',
      name: 'United States',
      shortName: 'USA',
      role: 'Wall Street Creditor & Industrial Core',
      mapX: 0.22,
      mapY: 0.37,
      unemployment: 5.2,
      stability: 84,
      tradeOutput: 100,
      debtStress: 28,
      policy: { tariff: 'moderate', monetary: 'gold', fiscal: 'austerity' },
      collapsed: false,
      collapseLockMonths: 0,
      brief: 'Wall Street crash recalls short-term credit from Europe and weakens global import demand.',
    },
    DEU: {
      id: 'DEU',
      name: 'Germany',
      shortName: 'DEU',
      role: 'War-Debt Borrower & Industrial Hub',
      mapX: 0.86,
      mapY: 0.27,
      unemployment: 9.4,
      stability: 64,
      tradeOutput: 96,
      debtStress: 58,
      policy: { tariff: 'moderate', monetary: 'gold', fiscal: 'austerity' },
      collapsed: false,
      collapseLockMonths: 0,
      brief: 'Reliant on US short-term Dawes/Young loans; banking freezes rapidly fuel political extremism.',
    },
    GBR: {
      id: 'GBR',
      name: 'Great Britain',
      shortName: 'GBR',
      role: 'Sterling Finance & Imperial Trade Hub',
      mapX: 0.66,
      mapY: 0.16,
      unemployment: 8.6,
      stability: 80,
      tradeOutput: 98,
      debtStress: 34,
      policy: { tariff: 'open', monetary: 'gold', fiscal: 'austerity' },
      collapsed: false,
      collapseLockMonths: 0,
      brief: 'Overvalued Gold Standard parity squeezes British exports and exposes London gold reserves.',
    },
    FRA: {
      id: 'FRA',
      name: 'France',
      shortName: 'FRA',
      role: 'Gold Bloc Anchor & Continental Power',
      mapX: 0.72,
      mapY: 0.50,
      unemployment: 4.5,
      stability: 78,
      tradeOutput: 98,
      debtStress: 22,
      policy: { tariff: 'moderate', monetary: 'gold', fiscal: 'neutral' },
      collapsed: false,
      collapseLockMonths: 0,
      brief: 'Massive gold reserves cushion early shocks, but clinging to gold hurts if rivals devalue.',
    },
    LAT: {
      id: 'LAT',
      name: 'Latin America',
      shortName: 'LAT',
      role: 'Commodity Exporters (Coffee, Wheat, Tin)',
      mapX: 0.43,
      mapY: 0.75,
      unemployment: 7.0,
      stability: 70,
      tradeOutput: 100,
      debtStress: 48,
      policy: { tariff: 'open', monetary: 'gold', fiscal: 'neutral' },
      collapsed: false,
      collapseLockMonths: 0,
      brief: 'Heavily exposed to collapsing raw-material prices, foreign tariffs, and dollar debt service.',
    },
  };
}

export function createInitialLinks(): TradeLink[] {
  return [
    { id: 'usa-deu', from: 'USA', to: 'DEU', label: 'War-Debt Credit & Machinery', baseWeight: 1.15, volume: 96, blocked: false, arcCurve: -0.14 },
    { id: 'usa-gbr', from: 'USA', to: 'GBR', label: 'Transatlantic Capital & Goods', baseWeight: 1.2, volume: 100, blocked: false, arcCurve: -0.18 },
    { id: 'usa-lat', from: 'USA', to: 'LAT', label: 'Commodities & Dollar Loans', baseWeight: 1.1, volume: 100, blocked: false, arcCurve: -0.15 },
    { id: 'gbr-deu', from: 'GBR', to: 'DEU', label: 'European Banking & Steel', baseWeight: 1.0, volume: 96, blocked: false, arcCurve: -0.10 },
    { id: 'gbr-fra', from: 'GBR', to: 'FRA', label: 'Channel Trade & Gold Flows', baseWeight: 0.95, volume: 98, blocked: false, arcCurve: 0.14 },
    { id: 'deu-fra', from: 'DEU', to: 'FRA', label: 'Reparations & Coal/Steel', baseWeight: 0.95, volume: 95, blocked: false, arcCurve: 0.12 },
    { id: 'gbr-lat', from: 'GBR', to: 'LAT', label: 'Sterling Commodities & Shipping', baseWeight: 1.0, volume: 98, blocked: false, arcCurve: 0.16 },
  ];
}

export function formatDate(year: number, month: number): string {
  return `${MONTH_NAMES[(month - 1) % 12]} ${year}`;
}

export function getScheduledCrisis(state: SimulationState): CrisisEvent | null {
  const { year, month, triggeredEvents } = state;
  const dateLabel = formatDate(year, month);

  // 1. Jun 1930: Smoot-Hawley Tariff Act
  if (year === 1930 && month === 6 && !triggeredEvents.includes('smoot_hawley')) {
    return {
      id: 'smoot_hawley',
      title: 'Smoot-Hawley Tariff Bill Reaches Desk',
      dateLabel,
      body: 'Amid falling US farm prices, Congress passes sweeping tariff hikes on 20,000 imported goods. Over 1,000 economists warn of a retaliatory trade war that will shatter global commerce.',
      choices: [
        {
          id: 'sign_wall',
          label: 'Enact Smoot-Hawley Tariff Wall',
          effectSummary: 'USA -> Tariff Wall | Global Trade -12 | Sparks European retaliation',
          apply: (s) => {
            s.nations.USA.policy.tariff = 'wall';
            s.nations.USA.unemployment = Math.max(2, s.nations.USA.unemployment - 0.8);
            s.nations.LAT.tradeOutput = Math.max(20, s.nations.LAT.tradeOutput - 14);
            s.nations.DEU.tradeOutput = Math.max(20, s.nations.DEU.tradeOutput - 10);
            s.commodityIndex = Math.max(25, s.commodityIndex - 12);
            return 'SMOOT-HAWLEY SIGNED: US ERECTS TARIFF WALL — TRADING PARTNERS THREATEN RETALIATION';
          },
        },
        {
          id: 'veto_open',
          label: 'Veto Bill & Convene Geneva Tariff Truce',
          effectSummary: 'USA -> Open Trade | Influence -15 | Global Trade +6',
          apply: (s) => {
            s.nations.USA.policy.tariff = 'open';
            s.influence = Math.max(0, s.influence - 15);
            s.nations.LAT.tradeOutput = Math.min(120, s.nations.LAT.tradeOutput + 6);
            s.nations.USA.stability = Math.max(10, s.nations.USA.stability - 4);
            return 'GENEVA TARIFF TRUCE: US VETOES SMOOT-HAWLEY — ATLANTIC TRADE LANES REMAIN OPEN';
          },
        },
      ],
    };
  }

  // 2. May 1931: Central European Banking Panic (Creditanstalt / Danatbank)
  if (year === 1931 && month === 5 && !triggeredEvents.includes('creditanstalt')) {
    return {
      id: 'creditanstalt',
      title: 'Central European Banking Panic',
      dateLabel,
      body: 'Vienna’s Creditanstalt collapses, triggering a ferocious bank run across Germany. Short-term Wall Street loans are being pulled overnight, threatening German solvency and democratic order.',
      choices: [
        {
          id: 'moratorium',
          label: 'Declare War-Debt Moratorium & Liquidity Bridge',
          effectSummary: 'DEU Debt Stress -20, Stability +10 | Influence -20',
          apply: (s) => {
            s.influence = Math.max(0, s.influence - 20);
            s.nations.DEU.debtStress = Math.max(10, s.nations.DEU.debtStress - 20);
            s.nations.DEU.stability = Math.min(100, s.nations.DEU.stability + 10);
            s.nations.DEU.unemployment = Math.max(3, s.nations.DEU.unemployment - 2.2);
            return 'HOOVER-STYLE MORATORIUM: EMERGENCY CREDIT BRIDGE HALTS GERMAN BANK RUN';
          },
        },
        {
          id: 'austerity_freeze',
          label: 'Enforce Gold Parity & Emergency Austerity',
          effectSummary: 'DEU -> Rigid Gold + Austerity | DEU Unemp +5%, Stability -14',
          apply: (s) => {
            s.nations.DEU.policy.monetary = 'gold';
            s.nations.DEU.policy.fiscal = 'austerity';
            s.nations.DEU.unemployment = Math.min(45, s.nations.DEU.unemployment + 5.0);
            s.nations.DEU.stability = Math.max(0, s.nations.DEU.stability - 14);
            s.nations.GBR.debtStress = Math.min(100, s.nations.GBR.debtStress + 10);
            return 'DANATBANK CLOSES: GERMAN CREDIT FREEZE SENDS UNEMPLOYMENT SURGING';
          },
        },
      ],
    };
  }

  // 3. Sep 1931: Sterling Gold Standard Crisis
  if (year === 1931 && month === 9 && !triggeredEvents.includes('sterling_crisis')) {
    return {
      id: 'sterling_crisis',
      title: 'Run on the Bank of England',
      dateLabel,
      body: 'Gold drains rapidly from London vaults as European banks scramble for bullion. Britain faces a historic choice: abandon the Gold Standard or slash wages and public budgets to defend sterling.',
      choices: [
        {
          id: 'leave_gold',
          label: 'Suspend Gold Standard & Float Sterling',
          effectSummary: 'GBR -> Off Gold | GBR Unemp -3%, Exports +8 | FRA Gold Bloc pressure',
          apply: (s) => {
            s.nations.GBR.policy.monetary = 'devalue';
            s.nations.GBR.unemployment = Math.max(2, s.nations.GBR.unemployment - 3.0);
            s.nations.GBR.tradeOutput = Math.min(120, s.nations.GBR.tradeOutput + 8);
            s.nations.GBR.stability = Math.min(100, s.nations.GBR.stability + 6);
            if (s.nations.FRA.policy.monetary === 'gold') {
              s.nations.FRA.tradeOutput = Math.max(20, s.nations.FRA.tradeOutput - 6);
            }
            return 'BRITAIN EXITS GOLD STANDARD: STERLING DEVALUATION SPARKS EXPORT RELIEF';
          },
        },
        {
          id: 'defend_gold',
          label: 'Defend Gold Parity with Steep Rate Hikes',
          effectSummary: 'GBR -> Rigid Gold + Austerity | GBR Unemp +4%, Stability -10',
          apply: (s) => {
            s.nations.GBR.policy.monetary = 'gold';
            s.nations.GBR.policy.fiscal = 'austerity';
            s.nations.GBR.unemployment = Math.min(45, s.nations.GBR.unemployment + 4.0);
            s.nations.GBR.stability = Math.max(0, s.nations.GBR.stability - 10);
            return 'BANK OF ENGLAND HIKES RATES: BRUTAL DEFLATION SQUEEZES BRITISH INDUSTRY';
          },
        },
      ],
    };
  }

  // 4. Jul 1932: Global Commodity Price Crash
  if (year === 1932 && month === 7 && !triggeredEvents.includes('commodity_crash')) {
    return {
      id: 'commodity_crash',
      title: 'Global Commodity Price Collapse',
      dateLabel,
      body: 'Coffee, wheat, tin, and nitrate prices plunge to half their 1929 value. Latin American exporters face sovereign default unless creditor nations lower barriers or restructure debts.',
      choices: [
        {
          id: 'stabilize_commodities',
          label: 'Coordinate Commodity Credit & Open Markets',
          effectSummary: 'LAT -> Off Gold + Public Works | Commodity Index +14 | Influence -15',
          apply: (s) => {
            s.influence = Math.max(0, s.influence - 15);
            s.commodityIndex = Math.min(115, s.commodityIndex + 14);
            s.nations.LAT.policy.monetary = 'devalue';
            s.nations.LAT.policy.fiscal = 'works';
            s.nations.LAT.stability = Math.min(100, s.nations.LAT.stability + 10);
            s.nations.LAT.unemployment = Math.max(3, s.nations.LAT.unemployment - 2.5);
            return 'COMMODITY ACCORD SIGNED: DEBT RELIEF STABILIZES LATIN AMERICAN EXPORTERS';
          },
        },
        {
          id: 'default_wave',
          label: 'Leave Exporters to Market Deflation',
          effectSummary: 'Commodity Index -15 | LAT Stability -15, Trade -14',
          apply: (s) => {
            s.commodityIndex = Math.max(20, s.commodityIndex - 15);
            s.nations.LAT.stability = Math.max(0, s.nations.LAT.stability - 15);
            s.nations.LAT.tradeOutput = Math.max(15, s.nations.LAT.tradeOutput - 14);
            s.nations.LAT.unemployment = Math.min(45, s.nations.LAT.unemployment + 4.5);
            return 'COMMODITY CRASH: COFFEE & WHEAT PLUNGE — SOVEREIGN DEFAULTS SPREAD';
          },
        },
      ],
    };
  }

  // 5. Jun 1933: London World Economic Conference
  if (year === 1933 && month === 6 && !triggeredEvents.includes('london_conference')) {
    return {
      id: 'london_conference',
      title: 'London World Economic Conference',
      dateLabel,
      body: 'Delegates from 66 nations gather to end beggar-thy-neighbor policies. Will the great powers coordinate counter-cyclical recovery and currency reflation, or splinter into rival blocs?',
      choices: [
        {
          id: 'coordinated_reflation',
          label: 'Launch Coordinated Reflation & Public Works',
          effectSummary: 'USA & FRA -> Public Works | All Nations Stability +6 | Influence -20',
          apply: (s) => {
            s.influence = Math.max(0, s.influence - 20);
            s.nations.USA.policy.monetary = 'devalue';
            s.nations.USA.policy.fiscal = 'works';
            if (!s.nations.FRA.collapsed) {
              s.nations.FRA.policy.fiscal = 'works';
            }
            for (const id of NATION_ORDER) {
              if (!s.nations[id].collapsed) {
                s.nations[id].stability = Math.min(100, s.nations[id].stability + 6);
                s.nations[id].tradeOutput = Math.min(125, s.nations[id].tradeOutput + 5);
              }
            }
            return 'LONDON RECOVERY PACT: COORDINATED PUBLIC WORKS LIFT GLOBAL DEMAND';
          },
        },
        {
          id: 'rival_blocs',
          label: 'Conference Collapses into Rival Currency Blocs',
          effectSummary: 'FRA -> Tariff Wall | Global Trade -8 | Influence +15',
          apply: (s) => {
            s.influence = Math.min(100, s.influence + 15);
            s.nations.FRA.policy.tariff = 'wall';
            s.nations.USA.tradeOutput = Math.max(20, s.nations.USA.tradeOutput - 6);
            s.nations.GBR.tradeOutput = Math.max(20, s.nations.GBR.tradeOutput - 6);
            return 'LONDON CONFERENCE FAILS: NATIONS RETREAT INTO PROTECTIONIST BLOCS';
          },
        },
      ],
    };
  }

  // Dynamic Systemic Event: Retaliatory Tariff Spiral
  const wallCount = NATION_ORDER.filter((id) => state.nations[id].policy.tariff === 'wall').length;
  if (wallCount >= 2 && !triggeredEvents.includes('tariff_spiral') && state.monthsElapsed >= 12) {
    return {
      id: 'tariff_spiral',
      title: 'Retaliatory Tariff Spiral!',
      dateLabel,
      body: 'Beggar-thy-neighbor tariff walls have provoked tit-for-tat import quotas across the Atlantic. Merchant shipping sits idle in harbor as bilateral trade arcs fracture.',
      choices: [
        {
          id: 'rollback_tariffs',
          label: 'Broker Reciprocal Tariff Reductions',
          effectSummary: 'Shifts Tariff Walls to Moderate | Influence -20 | Trade recovers',
          apply: (s) => {
            s.influence = Math.max(0, s.influence - 20);
            for (const id of NATION_ORDER) {
              if (!s.nations[id].collapsed && s.nations[id].policy.tariff === 'wall') {
                s.nations[id].policy.tariff = 'moderate';
              }
            }
            return 'RECIPROCAL TRADE ACCORD: RETALIATORY TARIFF WALLS ROLLED BACK';
          },
        },
        {
          id: 'endure_spiral',
          label: 'Accept Protectionist Retaliation',
          effectSummary: 'All nations Trade Output -8 | Commodity Index -10',
          apply: (s) => {
            s.commodityIndex = Math.max(15, s.commodityIndex - 10);
            for (const id of NATION_ORDER) {
              s.nations[id].tradeOutput = Math.max(15, s.nations[id].tradeOutput - 8);
            }
            return 'GLOBAL TRADE SPIRAL: RETALIATORY QUOTAS STRANGLE WORLD SHIPPING';
          },
        },
      ],
    };
  }

  return null;
}
