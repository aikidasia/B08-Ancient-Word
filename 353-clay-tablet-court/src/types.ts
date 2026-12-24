export type SocialClass = 'Awilu' | 'Mushkenu' | 'Wardu';

export type LawCategory = 'Property' | 'Agriculture' | 'Commerce' | 'Injury';

export type SpriteRole = 'noble_awilu' | 'commoner_mushkenu' | 'merchant' | 'enslaved_wardu';

export type RulingOutcomeType = 'exact' | 'wrong_class' | 'wrong_prop' | 'arbitrary';

export interface SteleLaw {
  id: string;
  code: string;
  title: string;
  category: LawCategory;
  text: string;
  principle: string;
}

export interface Litigant {
  name: string;
  occupation: string;
  socialClass: SocialClass;
  spriteKey: SpriteRole;
  testimony: string;
}

export interface RulingOption {
  id: string;
  text: string;
  outcomeType: RulingOutcomeType;
  deltaStability: number;
  deltaMerchant: number;
  deltaConsistency: number;
  headline: string;
  feedback: string;
}

export interface CourtCase {
  id: string;
  title: string;
  category: LawCategory;
  summary: string;
  relevantLawCode: string;
  relevantLawExcerpt: string;
  plaintiff: Litigant;
  defendant: Litigant;
  options: RulingOption[];
}

export interface GameMeters {
  stability: number;
  merchantTrust: number;
  consistency: number;
}

export interface GameStateSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  score: number;
  lives: number;
  caseIndex: number;
  totalCases: number;
  exactRulings: number;
  arbitraryRulings: number;
  awaitingNext: boolean;
  meters: GameMeters;
  player: {
    role: string;
    activeCategory: LawCategory;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCourt(): void;
  selectRuling(optionIndex: number): void;
  nextCase(): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
