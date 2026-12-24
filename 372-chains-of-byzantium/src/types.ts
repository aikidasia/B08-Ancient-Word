export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';

export type TariffLevel = 'low' | 'balanced' | 'high';

export type GuildType = 'venetian' | 'blacksea';

export type DecreeId = 'granary' | 'cistern' | 'code' | 'dromon';

export interface Vec2 {
  x: number;
  y: number;
}

export interface ShipSummary {
  id: number;
  guild: GuildType;
  name: string;
  isRefuser: boolean;
  isTrapped: boolean;
  screenX: number;
  screenY: number;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  bestScore: number;
  gold: number;
  walls: number;
  morale: number;
  frustration: number;
  day: number;
  maxDays: number;
  dayProgress: number; // 0..1
  tariff: TariffLevel;
  chainRaised: boolean;
  boycottTimer: number;
  raidActive: boolean;
  raidersRemaining: number;
  raidersSunk: number;
  shipsCollected: number;
  granaryLevel: number;
  cisternLevel: number;
  codeLevel: number;
  activeDromons: number;
  bannedGuild: GuildType | null;
  banTimer: number;
  lives: number;
  player: {
    x: number;
    y: number;
    chainRaised: boolean;
    tariff: TariffLevel;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  setTariff(level: TariffLevel): void;
  toggleChain(): void;
  triggerDecree(id: DecreeId): boolean;
  fireBoulderAt(worldX: number, worldY: number): boolean;
  spawnTestRaid(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
