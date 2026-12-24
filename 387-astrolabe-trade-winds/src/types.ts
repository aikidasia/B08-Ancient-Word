export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';

export interface Vec2 {
  x: number;
  y: number;
}

export interface WindSample {
  /** Wind direction vector in radians (direction the wind blows TOWARD) */
  angle: number;
  /** Wind speed in knots-equivalent [0.15 .. 1.6] */
  strength: number;
  /** Human-readable Atlantic wind belt name */
  zoneName: string;
  /** True when inside the calm Equatorial Doldrums */
  isDoldrums: boolean;
  /** True when inside the African coastal headwind zone */
  isHeadwindBelt: boolean;
}

export interface PortDef {
  id: string;
  name: string;
  region: string;
  x: number;
  y: number;
  radius: number;
  desc: string;
}

export interface ReefDef {
  id: string;
  x: number;
  y: number;
  radius: number;
}

export interface LandPolygon {
  name: string;
  labelX?: number;
  labelY?: number;
  points: Vec2[];
}

export type SailEfficiencyLabel = 'Optimal' | 'Tacking' | 'Luffing' | 'Doldrums';

export interface HudSnapshot {
  screen: GameScreen;
  water: number;
  citrus: number;
  morale: number;
  hull: number;
  gold: number;
  day: number;
  speedKnots: number;
  sailEfficiency: SailEfficiencyLabel;
  latitudeDeg: number;
  latitudeLocked: boolean;
  latitudeLockTimer: number;
  zoneName: string;
  nearbyPort: PortDef | null;
  score: number;
  sightingsCount: number;
  endReason: string;
  bestScore: number;
  bestDays: number | null;
}

export interface SaveRecord {
  schemaVersion: number;
  bestScore: number;
  bestDays: number | null;
  victories: number;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    player: {
      x: number;
      y: number;
      heading: number;
      sailAngle: number;
      speedKnots: number;
      water: number;
      citrus: number;
      morale: number;
      hull: number;
      gold: number;
      day: number;
      latitudeDeg: number;
      latitudeLocked: boolean;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startVoyage(): void;
  restartVoyage(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
