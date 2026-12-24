export type ScreenMode = 'title' | 'playing' | 'gameover';

export type PlayPhase = 'briefing' | 'outcome' | 'alarm';

export type DefconLevel = 1 | 2 | 3 | 4 | 5;

export type HotspotId =
  | 'berlin'
  | 'cuba'
  | 'cape_canaveral'
  | 'baikonur'
  | 'geneva'
  | 'moscow';

export interface HotspotDef {
  id: HotspotId;
  name: string;
  coordsLabel: string;
  /** Normalized map X in [0, 1] matching assets/backgrounds/world_telemetry_map.png */
  u: number;
  /** Normalized map Y in [0, 1] matching assets/backgrounds/world_telemetry_map.png */
  v: number;
  summary: string;
}

export type OptionCategory = 'LOGISTICS' | 'DIPLOMACY' | 'SCIENCE' | 'DETERRENCE' | 'ESCALATION';

export interface CrisisOption {
  id: string;
  category: OptionCategory;
  title: string;
  description: string;
  /** Positive shifts DEFCON toward 5 (safer); negative spikes toward 1 (brink) */
  defconDelta: number;
  scienceDelta: number;
  trustDelta: number;
  scoreDelta: number;
  outcomeHeadline: string;
  outcomeText: string;
  milestoneUnlocked?: string;
  /** Visual arc to highlight on the map during outcome */
  arcTarget?: HotspotId;
}

export interface CrisisScenario {
  id: string;
  year: number;
  eraLabel: string;
  title: string;
  hotspot: HotspotId;
  secondaryHotspot?: HotspotId;
  briefing: string;
  redLineClue: string;
  options: CrisisOption[];
}

export interface FalseAlarmEvent {
  id: string;
  station: string;
  hotspot: HotspotId;
  clue: string;
  durationSec: number;
  verifiedReport: string;
}

export interface OutcomeRecord {
  headline: string;
  text: string;
  defconDelta: number;
  scienceDelta: number;
  trustDelta: number;
  milestoneUnlocked?: string;
  isAlarmResult?: boolean;
}

export interface GameState {
  screen: ScreenMode;
  phase: PlayPhase;
  crisisIndex: number;
  totalCrises: number;
  year: number;
  defcon: DefconLevel;
  science: number;
  trust: number;
  score: number;
  lives: number;
  milestones: string[];
  activeHotspot: HotspotId;
  alarmActive: boolean;
  alarmRemainingSec: number;
  alarmTotalSec: number;
  currentAlarm: FalseAlarmEvent | null;
  lastOutcome: OutcomeRecord | null;
  victory: boolean;
  rankTitle: string;
  alarmsResolved: number;
  player: {
    role: string;
    activeHotspot: HotspotId;
  };
}

export interface LifetimeSave {
  bestScore: number;
  bestRank: string;
  runsCompleted: number;
}

export interface GameHandle {
  state: GameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  chooseOption(index: number): void;
  continueNext(): void;
  resolveAlarm(holdFire: boolean): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
