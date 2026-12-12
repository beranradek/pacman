/** Game rules and constants of the original Pacman 1.0 (see reference/ORIGINAL_BEHAVIOR.md, section 2). */

export const TILE = 26;
export { BONUS_TYPES, MAX_COLS, MAX_ROWS } from '@pacman/level-format';
export const MAX_PLAYERS = 4;

/** Directions as in the original: 0 = stop, 1 = up, 2 = down, 3 = left, 4 = right. */
export const Dir = { Stop: 0, Up: 1, Down: 2, Left: 3, Right: 4 } as const;
export type Direction = (typeof Dir)[keyof typeof Dir];

/** Cell codes of the playing field. Bonus i (1..5) has code i + 2. */
export { Cell } from '@pacman/level-format';
export const bonusCode = (bonusType: number): number => bonusType + 2;
export const isPickable = (code: number): boolean => code >= 2 && code <= 7;

/** Timer intervals in milliseconds of game time. */
export const PACMAN_TICK_MS = 10;
export const MONSTER_TICK_MS = 10;
export const MONSTER_SLOW_TICK_MS = 15;
export const ANIM_TICK_MS = 50;
export const SECOND_TICK_MS = 1000;

/** Scoring. */
export const PELLET_POINTS = 10;
export const BONUS_POINTS = 150;
export const MONSTER_POINTS = 5;
export const DEATH_PENALTY = 30;

/** Lives: a pacman starts with 5 spare lives plus the current one (6 in total) and is alive while lives >= 0. */
export const START_LIVES = 5;
export const MAX_SPARE_LIVES = 5;
export const IMMUNITY_MS = 5000;

/** Effect durations in seconds. */
export const EAT_SECONDS = 15;
export const SLOW_SECONDS = 10;
export const INVISIBLE_SECONDS = 15;

/** Distances in pixels. */
export const PICKUP_DISTANCE = 16;
export const CATCH_DISTANCE = 10;
export const DIRECT_CHASE_WRAP_PX = 52;
export const TILE_CHASE_WRAP_TILES = 2;

/** Monster forced random walk lengths in monster ticks. */
export const RANDOM_TICKS_UNREACHABLE = 100;
export const RANDOM_TICKS_LUCKY = 30;
export const RANDOM_TICKS_BLOCKED = 60;

export const MAX_NAME_LENGTH = 10;
export const HIGHSCORE_SIZE = 10;
export const MAX_SCORE = 65535;
