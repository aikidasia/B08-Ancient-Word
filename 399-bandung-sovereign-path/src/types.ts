export type ScreenMode = 'title' | 'playing' | 'gameover';

export type PillarKey = 'schools' | 'clinics' | 'industry';

export type EventKind = 'crisis' | 'superpower' | 'summit';

export interface NationPartner {
  id: string;
  name: string;
  region: string;
  spriteKey: string;
  /** Normalized coordinates on the 2048x1024 bandung_hall.png map */
  nx: number;
  ny: number;
  specialty: string;
  flavor: string;
  /** 0 = Observing, 1 = Trade Accord, 2 = Bandung Solidarity Pact */
  tier: 0 | 1 | 2;
  tier1Cost: number;
  tier2Cost: number;
}

export interface StatDelta {
  sovereignty?: number;
  civicTrust?: number;
  treasury?: number;
  tradeResilience?: number;
  schools?: number;
  clinics?: number;
  industry?: number;
  nonAlignedPoints?: number;
}

export interface EventChoice {
  id: string;
  label: string;
  detail: string;
  costTreasury?: number;
  minPacts?: number;
  /** Optional pillar that reduces cost or boosts trust */
  synergyPillar?: PillarKey;
  delta: StatDelta;
  sfx: 'stamp' | 'seal' | 'pact' | 'decline' | 'build';
}

export interface HistoricalEvent {
  id: string;
  year: number;
  kind: EventKind;
  kicker: string;
  title: string;
  description: string;
  choices: EventChoice[];
}

export interface GameState {
  screen: ScreenMode;
  year: number;
  startYear: number;
  targetYear: number;
  sovereignty: number;
  civicTrust: number;
  treasury: number;
  tradeResilience: number;
  schools: number;
  clinics: number;
  industry: number;
  actionsLeft: number;
  maxActions: number;
  nonAlignedPoints: number;
  offersDeclined: number;
  offersAccepted: number;
  crisesResolved: number;
  partners: NationPartner[];
  selectedPartnerId: string | null;
  activeEvent: HistoricalEvent | null;
  victory: boolean;
  endReason: string;
  lastTicker: string;
  score: number;
}

export interface MapEffectPayload {
  kind: 'pact' | 'build' | 'seal' | 'crisis' | 'year';
  partnerId?: string;
  label?: string;
  color?: string;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    player: { x: number; y: number };
    year: number;
    sovereignty: number;
    civicTrust: number;
    treasury: number;
    tradeResilience: number;
    actionsLeft: number;
    pactsForged: number;
    modalOpen: boolean;
    victory: boolean;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  advanceYear(): void;
  investPillar(pillar: PillarKey): boolean;
  forgePact(partnerId: string): boolean;
  resolveEventChoice(choiceId: string): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
