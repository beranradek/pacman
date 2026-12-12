import type { LevelData } from '@pacman/level-format';

/** A bundled level file with its parse result. */
export interface LevelEntry {
  fileName: string;
  level: LevelData | null;
  /** Decoded file text (kept to remember a custom map as the last played level). */
  text: string | null;
  /** Load or parse error, shown instead of the level name. */
  error: string | null;
}
