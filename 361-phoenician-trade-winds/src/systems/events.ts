import EventEmitter from 'eventemitter3';
import { GoodId, HudSnapshot } from '../types';

export interface GameEvents {
  'scene-ready': () => void;
  'hud-update': (snapshot: HudSnapshot) => void;
  'port-opened': (portId: string) => void;
  'port-closed': () => void;
  'route-banner': (payload: { title: string; subtitle: string }) => void;
  'game-ended': (payload: { victory: boolean; snapshot: HudSnapshot }) => void;

  // UI -> Scene commands
  'ui-start-game': () => void;
  'ui-restart-game': () => void;
  'ui-keep-sailing': () => void;
  'ui-open-dock': () => void;
  'ui-close-port': () => void;
  'ui-trade': (payload: { portId: string; goodId: GoodId; action: 'buy' | 'sell' }) => void;
  'ui-adopt-alphabet': (portId: string) => void;
  'ui-repair-hull': () => void;
  'ui-deliver-contract': () => void;
  'ui-upgrade-carthage': () => void;
}

export const gameBus = new EventEmitter<GameEvents>();
