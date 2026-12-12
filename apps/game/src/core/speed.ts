import { MONSTER_SLOW_TICK_MS, MONSTER_TICK_MS, PACMAN_TICK_MS } from './constants';

/** Movement rate of the original timers: 1 px per 10 ms tick. */
export const DEFAULT_SPEED = 1000 / PACMAN_TICK_MS;

/** Game speed presets: pacman and monster movement in px per second. */
export const SPEED_PRESETS: readonly { pxPerSecond: number; label: string }[] = [
  { pxPerSecond: 50, label: 'Very slow - 50 px/s' },
  { pxPerSecond: 64, label: 'Windows XP original - 64 px/s' },
  { pxPerSecond: 80, label: 'Slow - 80 px/s' },
  { pxPerSecond: DEFAULT_SPEED, label: 'Normal - 100 px/s (default)' },
  { pxPerSecond: 125, label: 'Fast - 125 px/s' },
  { pxPerSecond: 150, label: 'Very fast - 150 px/s' },
];

export function isSpeedPreset(value: unknown): value is number {
  return SPEED_PRESETS.some((p) => p.pxPerSecond === value);
}

export interface MovementTicks {
  pacmanMs: number;
  monsterMs: number;
  /** Monster tick while the slow-down bonus is active (the original 10:15 ratio). */
  monsterSlowMs: number;
}

/**
 * Tick intervals for a movement speed. Only the movement ticks change; the clock, bonus timers, effect durations,
 * immunity and the animation keep their original real-time intervals.
 */
export function movementTicks(pxPerSecond: number): MovementTicks {
  const pacmanMs = 1000 / pxPerSecond;
  const scale = pacmanMs / PACMAN_TICK_MS;
  return { pacmanMs, monsterMs: MONSTER_TICK_MS * scale, monsterSlowMs: MONSTER_SLOW_TICK_MS * scale };
}
