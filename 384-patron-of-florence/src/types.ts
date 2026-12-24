export type WorkshopId = 'architecture' | 'anatomy' | 'translation' | 'sculpture';

export type PuzzleKind = 'perspective' | 'dome';

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface Scholar {
  id: string;
  name: string;
  origin: string;
  specialty: WorkshopId;
  stipend: number;
  bonusProgress: number;
  bonusScholarship: number;
  bonusPrestige: number;
}

export interface WorkshopState {
  id: WorkshopId;
  name: string;
  italianName: string;
  level: number;
  funded: boolean;
  poachedQuarters: number;
  baseCost: number;
  upgradeCosts: [number, number];
  scholar: Scholar;
  description: string;
}

export interface CommissionDef {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  primaryWorkshops: WorkshopId[];
  requiredScholarship: number;
  puzzleKind: PuzzleKind;
  puzzleVariant: number;
  rewardFlorins: number;
  rewardPrestige: number;
  rewardScholarship: number;
  attractedScholarId: string;
  plinthStage: number;
}

export interface CommissionState {
  id: string;
  progress: number; // 0..100
  completed: boolean;
}

export interface LoanState {
  active: boolean;
  principal: number;
  repaymentAmount: number;
  quartersLeft: number;
}

export interface RivalBidEvent {
  type: 'rival_bid';
  workshopId: WorkshopId;
  counterCost: number;
  prestigeCost: number;
}

export interface WageDemandEvent {
  type: 'wage_demand';
  workshopId: WorkshopId;
  scholarName: string;
  raiseAmount: number;
}

export type PendingEvent = RivalBidEvent | WageDemandEvent | null;

export interface GameState {
  screen: ScreenMode;
  outcome: 'none' | 'victory' | 'bankruptcy' | 'foreclosure' | 'expired';
  quarter: number;
  maxQuarters: number;
  florins: number;
  prestige: number;
  targetPrestige: number;
  scholarship: number;
  selectedWorkshop: WorkshopId | null;
  activeCommissionId: string;
  workshops: Record<WorkshopId, WorkshopState>;
  commissions: Record<string, CommissionState>;
  loan: LoanState;
  pendingEvent: PendingEvent;
  scholarsAttracted: string[];
  wageMilestonesTriggered: number[];
  plinthStage: number; // 0, 1, 2
  score: number;
  lives: number;
  player: { x: number; y: number };
}

export interface GameHandle {
  state: GameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  advanceQuarter(): void;
  openPuzzle(commissionId: string): void;
  completeActivePuzzle(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
