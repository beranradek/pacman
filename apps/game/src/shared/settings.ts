import type { PlayerKeys } from './keyBindings';

/** User settings (original pconfig.ini plus player names). */
export interface Settings {
  playerCount: number;
  /** Movement speed in px per second, one of SPEED_PRESETS (renewed edition). */
  speed: number;
  soundOn: boolean;
  keys: PlayerKeys[];
  names: string[];
}
