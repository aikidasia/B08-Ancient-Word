export type RegionId = 'greece' | 'egypt' | 'persia' | 'india';
export type SubjectId = 'geometry' | 'astronomy' | 'medicine' | 'geography';
export type ScreenState = 'title' | 'playing' | 'gameover';

export interface RegionMeta {
  id: RegionId;
  name: string;
  shortName: string;
  color: number;
  hex: string;
  sailTint: number;
  originPort: string;
}

export interface SubjectWingDef {
  id: SubjectId;
  name: string;
  shortName: string;
  x: number;
  y: number;
  accentColor: number;
  accentHex: string;
  requiredRegions: [RegionId, RegionId];
  breakthroughId: string;
}

export interface ScrollTemplate {
  templateId: string;
  title: string;
  scholar: string;
  region: RegionId;
  subject: SubjectId;
  fact: string;
  isForgery: boolean;
  clue?: string;
}

export interface ScrollInstance {
  id: string;
  templateId: string;
  title: string;
  scholar: string;
  region: RegionId;
  subject: SubjectId;
  fact: string;
  isForgery: boolean;
  clue?: string;
  location: 'ship' | 'copyist' | 'desk' | 'player' | 'wing';
  wingId?: SubjectId;
  slotIndex?: number;
}

export interface BreakthroughDef {
  id: string;
  title: string;
  wingId: SubjectId;
  regions: [RegionId, RegionId];
  summary: string;
  fact: string;
  prestigeBonus: number;
}

export interface WildcardDef {
  id: string;
  title: string;
  fact: string;
  prestigeBonus: number;
}

export interface HudSnapshot {
  screen: ScreenState;
  pressure: number;
  prestige: number;
  bestPrestige: number;
  breakthroughsUnlocked: string[];
  wildcardsUnlocked: number;
  forgeriesDebunked: number;
  forgeriesInLibrary: number;
  copyistsAvailable: number;
  copyistsTotal: number;
  lectureCooldown: number;
  lectureMaxCooldown: number;
  carriedScroll: ScrollInstance | null;
  victory: boolean;
  endlessMode: boolean;
  hint: string;
}

export interface DiscoveryEvent {
  title: string;
  kicker: string;
  regions: RegionId[];
  fact: string;
  prestigeBonus: number;
  isWildcard: boolean;
}

export interface TooltipInfo {
  title: string;
  region?: RegionId;
  body: string;
}

export interface GameStateDebug {
  screen: ScreenState;
  score: number;
  lives: number;
  pressure: number;
  breakthroughs: number;
  wildcards: number;
  forgeriesDebunked: number;
  copyistsAvailable: number;
  shipsDocked: number;
  deskScrolls: number;
  player: { x: number; y: number; carrying: string | null };
  victory: boolean;
}

export interface GameHandle {
  state: GameStateDebug;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(): void;
  hostLecture(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
