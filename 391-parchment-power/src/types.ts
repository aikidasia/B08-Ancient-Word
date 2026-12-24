export type ModuleId =
  | 'rights'
  | 'separation'
  | 'courts'
  | 'legislature'
  | 'veto'
  | 'press'
  | 'general_will';

export type SlotId =
  | 'exec'
  | 'leg'
  | 'jud'
  | 'core'
  | 'civic_left'
  | 'civic_right'
  | 'contract';

export type BranchDomain = 'executive' | 'legislative' | 'judicial' | 'civic' | 'keystone';

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface Gauges {
  executive: number;
  legislature: number;
  judiciary: number;
  liberty: number;
}

export interface ModuleDef {
  id: ModuleId;
  name: string;
  shortName: string;
  philosopher: string;
  domain: BranchDomain;
  preferredSlots: SlotId[];
  spriteKey: string;
  spritePath: string;
  color: number;
  hexColor: string;
  tooltip: string;
  roleSummary: string;
}

export interface SlotDef {
  id: SlotId;
  label: string;
  domain: BranchDomain;
  /** Normalized coordinates (0..1) inside the blueprint playfield */
  nx: number;
  ny: number;
  accentColor: number;
}

export interface ConduitDef {
  from: SlotId;
  to: SlotId;
  kind: 'executive' | 'check' | 'civic' | 'keystone';
}

export interface CrisisDef {
  id: string;
  title: string;
  summary: string;
  requiredModules: ModuleId[];
  /** Applied when both required modules are wired */
  passHeadline: string;
  passDesc: string;
  /** Applied when one or both checks are missing */
  failHeadline: string;
  failDesc: string;
  failDelta: Gauges;
  passDelta: Gauges;
  sourceSlot: SlotId;
  targetSlots: SlotId[];
}

export type AmendmentId = 'debate' | 'decree' | 'accords';

export interface AmendmentDef {
  id: AmendmentId;
  title: string;
  tactic: string;
  description: string;
  effectText: string;
  delta: Gauges;
}

export interface CrisisLogEntry {
  crisisId: string;
  title: string;
  held: boolean;
  principlesTested: string;
}

export interface SimSnapshot {
  screen: ScreenMode;
  slots: Record<SlotId, ModuleId | null>;
  gauges: Gauges;
  targetGauges: Gauges;
  crisisIndex: number;
  crisisActive: boolean;
  needsAmendment: boolean;
  quillsRemaining: number;
  score: number;
  outcome: 'none' | 'ratified' | 'tyranny' | 'collapse';
  outcomeReason: string;
  crisisLog: CrisisLogEntry[];
  uncheckedTyranny: boolean;
  activeCrisisId: string | null;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    crisisIndex: number;
    gauges: Gauges;
    placedCount: number;
    outcome: string;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  placeModule(slotId: SlotId, moduleId: ModuleId | null): void;
  runCrisis(): void;
  applyAmendment(id: AmendmentId): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
