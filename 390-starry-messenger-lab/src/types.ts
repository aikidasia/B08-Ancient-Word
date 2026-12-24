export type ScreenState = 'title' | 'playing' | 'gameover';
export type StageId = 'lens' | 'observe' | 'models' | 'defense';
export type SkyTarget = 'jupiter' | 'venus';
export type VenusPhaseId = 'crescent' | 'quarter' | 'gibbous' | 'full';
export type ModelType = 'ptolemaic' | 'copernican';

export interface JupiterNightData {
  id: number;
  label: string;
  date: string;
  /** Moon horizontal offsets in normalized eyepiece units (-1.0 West to +1.0 East) */
  moons: number[];
  note: string;
}

export interface VenusPhaseData {
  id: VenusPhaseId;
  label: string;
  date: string;
  /** Illuminated fraction from 0 (new) to 1 (full) */
  illumination: number;
  /** Apparent angular radius in pixels inside eyepiece (crescent is much closer & larger!) */
  apparentRadius: number;
  hint: string;
}

export interface DefenseQuestion {
  id: string;
  objection: string;
  options: {
    id: string;
    label: string;
    correct: boolean;
    feedback: string;
  }[];
}

export interface LabState {
  screen: ScreenState;
  stage: StageId;
  score: number;
  /** Stage 1: Lens grinding */
  lensClarity: number; // 0..100
  lensComplete: boolean;
  /** Stage 2: Night observations */
  skyTarget: SkyTarget;
  jupiterNightIndex: number; // 0..3
  /** For each night (0..3), array of 4 booleans marking whether moon i was sketched */
  jupiterSketched: boolean[][];
  jupiterComplete: boolean;
  venusCycleIndex: number; // 0..3
  venusRecorded: Record<VenusPhaseId, boolean>;
  venusComplete: boolean;
  /** Atmospheric seeing: 0 = crisp clear air, 1 = dense canal fog */
  fogDensity: number;
  isCrispAir: boolean;
  /** Stage 3: Orbital Models */
  activeModel: ModelType;
  modelPlaying: boolean;
  orbitAngle: number; // radians 0..2*PI
  ptolemaicObservedPhases: VenusPhaseId[];
  copernicanObservedPhases: VenusPhaseId[];
  proofJupiter: boolean;
  proofPtolemaicFails: boolean;
  proofCopernicanMatches: boolean;
  /** Stage 4: Thesis Defense */
  defenseStep: number; // 0, 1, 2 (2 = victory!)
  defenseFeedback: string;
  victory: boolean;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    stage: StageId;
    score: number;
    lives: number;
    lensClarity: number;
    proofsCount: number;
    victory: boolean;
    player: { stage: StageId; skyTarget: SkyTarget; activeModel: ModelType };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  setStage(stage: StageId): void;
  completeLens(): void;
  completeObservations(): void;
  completeModels(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
