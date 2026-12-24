import { PortId, PortNode, QuarantinePolicy, LaborPolicy, Waypoint } from '../types';

export const TOTAL_MONTHS = 51; // Oct 1347 (0) -> Jan 1352 (51)
export const SECONDS_PER_MONTH = 3.4; // At 1x speed, full 4-year campaign ~2.9 min
export const EMERGENCY_GRAIN_COST = 120;
export const EMERGENCY_GRAIN_YIELD = 2.6;

export const INITIAL_POPULATION = 100000;
export const INITIAL_TREASURY = 480;
export const INITIAL_GRAIN = 6.0;

export const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export function formatSimDate(monthIndex: number): string {
  const baseMonths = 1347 * 12 + 9; // Oct 1347
  const total = baseMonths + Math.floor(monthIndex);
  const year = Math.floor(total / 12);
  const month = total % 12;
  return `${MONTH_NAMES[month]} ${year}`;
}

export const VENICE_POS: Waypoint = { nx: 0.215, ny: 0.085 };

export const SMUGGLER_WAYPOINTS: Waypoint[] = [
  { nx: 0.395, ny: 0.340 },
  { nx: 0.348, ny: 0.228 },
  { nx: 0.292, ny: 0.145 },
  { nx: 0.246, ny: 0.098 },
  { nx: 0.215, ny: 0.085 },
];

export function createInitialPorts(): Record<PortId, PortNode> {
  return {
    venice: {
      id: 'venice',
      name: 'Venice',
      region: 'Adriatic Lagoon',
      nx: 0.215,
      ny: 0.085,
      routeType: 'grain',
      plagueOnsetMonth: 99,
      plaguePeakMonth: 99,
      plagueIntensity: 0,
      waypoints: [{ nx: 0.215, ny: 0.085 }],
    },
    caffa: {
      id: 'caffa',
      name: 'Caffa',
      region: 'Black Sea',
      nx: 0.845,
      ny: 0.082,
      routeType: 'grain',
      plagueOnsetMonth: 0,
      plaguePeakMonth: 4,
      plagueIntensity: 0.65,
      waypoints: [
        { nx: 0.845, ny: 0.082 },
        { nx: 0.735, ny: 0.205 },
        { nx: 0.675, ny: 0.305 },
        { nx: 0.585, ny: 0.425 },
        { nx: 0.535, ny: 0.565 },
        { nx: 0.445, ny: 0.545 },
        { nx: 0.385, ny: 0.365 },
        { nx: 0.315, ny: 0.225 },
        { nx: 0.215, ny: 0.085 },
      ],
    },
    constantinople: {
      id: 'constantinople',
      name: 'Constantinople',
      region: 'Bosporus',
      nx: 0.675,
      ny: 0.305,
      routeType: 'silk',
      plagueOnsetMonth: 2,
      plaguePeakMonth: 8,
      plagueIntensity: 0.18,
      waypoints: [
        { nx: 0.675, ny: 0.305 },
        { nx: 0.585, ny: 0.425 },
        { nx: 0.535, ny: 0.565 },
        { nx: 0.445, ny: 0.545 },
        { nx: 0.385, ny: 0.365 },
        { nx: 0.315, ny: 0.225 },
        { nx: 0.215, ny: 0.085 },
      ],
    },
    alexandria: {
      id: 'alexandria',
      name: 'Alexandria',
      region: 'Nile Delta',
      nx: 0.735,
      ny: 0.895,
      routeType: 'silk',
      plagueOnsetMonth: 5,
      plaguePeakMonth: 13,
      plagueIntensity: 0.0,
      waypoints: [
        { nx: 0.735, ny: 0.895 },
        { nx: 0.640, ny: 0.725 },
        { nx: 0.525, ny: 0.680 },
        { nx: 0.435, ny: 0.585 },
        { nx: 0.385, ny: 0.365 },
        { nx: 0.315, ny: 0.225 },
        { nx: 0.215, ny: 0.085 },
      ],
    },
    ragusa: {
      id: 'ragusa',
      name: 'Ragusa',
      region: 'Dalmatia',
      nx: 0.365,
      ny: 0.255,
      routeType: 'grain',
      plagueOnsetMonth: 8,
      plaguePeakMonth: 16,
      plagueIntensity: 0.0,
      waypoints: [
        { nx: 0.365, ny: 0.255 },
        { nx: 0.305, ny: 0.195 },
        { nx: 0.215, ny: 0.085 },
      ],
    },
    genoa: {
      id: 'genoa',
      name: 'Genoa',
      region: 'Ligurian Sea',
      nx: 0.115,
      ny: 0.145,
      routeType: 'silk',
      plagueOnsetMonth: 4,
      plaguePeakMonth: 11,
      plagueIntensity: 0.05,
      waypoints: [
        { nx: 0.115, ny: 0.145 },
        { nx: 0.155, ny: 0.340 },
        { nx: 0.225, ny: 0.460 },
        { nx: 0.335, ny: 0.520 },
        { nx: 0.385, ny: 0.380 },
        { nx: 0.315, ny: 0.225 },
        { nx: 0.215, ny: 0.085 },
      ],
    },
  };
}

export const QUARANTINE_CONFIG: Record<
  QuarantinePolicy,
  {
    label: string;
    holdDays: number;
    tariffMult: number;
    transmissionMult: number;
    smugglerPressure: number;
  }
> = {
  open: {
    label: 'Open Port',
    holdDays: 0,
    tariffMult: 1.0,
    transmissionMult: 1.0,
    smugglerPressure: 0.12,
  },
  inspect14: {
    label: '14-Day Inspection',
    holdDays: 14,
    tariffMult: 0.72,
    transmissionMult: 0.42,
    smugglerPressure: 0.34,
  },
  quarantina40: {
    label: '40-Day Quarantina',
    holdDays: 40,
    tariffMult: 0.38,
    transmissionMult: 0.1,
    smugglerPressure: 0.65,
  },
};

export const LABOR_CONFIG: Record<
  LaborPolicy,
  {
    label: string;
    cashCostFactor: number;
    harvestRetention: number;
  }
> = {
  feudal: {
    label: 'Feudal Dues',
    cashCostFactor: 0.35,
    harvestRetention: 0.45,
  },
  mixed: {
    label: 'Mixed Charter',
    cashCostFactor: 0.75,
    harvestRetention: 0.78,
  },
  wages: {
    label: 'Cash Wages',
    cashCostFactor: 1.18,
    harvestRetention: 1.05,
  },
};

export const SHIP_NAMES = [
  'San Marco',
  'Santa Maria',
  'Leone d’Oro',
  'Stella Maris',
  'La Contarina',
  'San Giorgio',
  'La Dandola',
  'San Nicolo',
  'Il Doge',
  'La Morosina',
  'Santa Chiara',
  'San Pietro',
];

export const SMUGGLER_NAMES = [
  'Unmarked Fusta',
  'Night Lateen',
  'Istrian Contraband',
  'Dark Skiff',
  'Black-Sail Galley',
];

export const CLEAN_RUMORS = [
  'Crew appears vigorous; dry grain hold and clean bill of health.',
  'Harbor notary stamped healthy departure; no fever logged aboard.',
  'Sailed with fair wind; merchants report calm markets at origin.',
  'Oarsmen accounted for on muster roll; no sickness observed.',
];

export const INFECTED_RUMORS = [
  'Two sailors taken with dark swellings off the Peloponnese.',
  'Rats spotted swarming the grain sacks during the night watch.',
  'Captain insists the fever was mere sea-ague, yet three berths lie empty.',
  'Harbor pilots report bodies cast overboard outside the Bosporus.',
  'Cargo smells of vinegar smoke; crew avoids inspection rail.',
];

export const HISTORICAL_DISPATCHES: Array<{
  month: number;
  text: string;
  severity: 'info' | 'plague' | 'economic';
}> = [
  {
    month: 0,
    text: 'Ships from Caffa bring dark rumors of pestilence across the Black Sea.',
    severity: 'plague',
  },
  {
    month: 4,
    text: 'Pestilence reaches Genoa and Constantinople; Venetian Council weighs port closures.',
    severity: 'plague',
  },
  {
    month: 9,
    text: 'Alexandria and Ragusa report steep mortality. Smugglers prowl the Dalmatian islands.',
    severity: 'plague',
  },
  {
    month: 16,
    text: 'Labor Shortage — Surviving farmhands refuse unpaid feudal dues and demand silver wages.',
    severity: 'economic',
  },
  {
    month: 26,
    text: 'Artisans and vineyard laborers bargain across estate borders as wages surge.',
    severity: 'economic',
  },
  {
    month: 38,
    text: 'The great wave recedes in the eastern sea, leaving a transformed wage economy.',
    severity: 'info',
  },
];
