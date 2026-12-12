/** Limits and codes of the original level format (see the Help "Creating your own map" section). */
export const MAX_ROWS = 15;
export const MAX_COLS = 30;
/** Every level defines the start tiles of all 4 possible players. */
export const PLAYER_STARTS = 4;
export const BONUS_TYPES = 5;
export const MAX_AGGRESSION = 5;
export const WALL_TYPES = 6;

/** Plan cell codes. In the game, bonus i (1..5) uses code i + 2 on the same grid. */
export const Cell = { Empty: 0, Wall: 1, Pellet: 2 } as const;
