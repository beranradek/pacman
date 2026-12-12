import { HIGHSCORE_SIZE } from './constants';
import type { PlayerResult } from './game';

export interface HighscoreEntry {
  name: string;
  score: number;
}

export function emptyHighscores(): HighscoreEntry[] {
  return Array.from({ length: HIGHSCORE_SIZE }, () => ({ name: '---', score: 0 }));
}

/**
 * Original UpdateHighscore: a score enters only if it beats the last entry; it is placed after all entries
 * with an equal or higher score. Returns a new table.
 */
export function insertHighscore(table: readonly HighscoreEntry[], entry: HighscoreEntry): HighscoreEntry[] {
  const result = table.slice(0, HIGHSCORE_SIZE);
  if (entry.score <= result[HIGHSCORE_SIZE - 1].score) return result;
  let position = HIGHSCORE_SIZE - 1;
  while (position > 0 && entry.score > result[position - 1].score) position--;
  result.splice(position, 0, { ...entry });
  return result.slice(0, HIGHSCORE_SIZE);
}

/** Players are processed in order 1..N like the original. */
export function addResultsToHighscores(table: readonly HighscoreEntry[], results: readonly PlayerResult[]): HighscoreEntry[] {
  return results.reduce((t, r) => insertHighscore(t, { name: r.name, score: r.score }), table.slice());
}

/** Winner = highest score; ties are all winners. Empty when nobody scored. */
export function winners(results: readonly PlayerResult[]): PlayerResult[] {
  const best = Math.max(0, ...results.map((r) => r.score));
  return best === 0 ? [] : results.filter((r) => r.score === best);
}

/**
 * Level that follows a completed one: a custom map (0) continues with level 1; levels that cannot be played
 * (missing or broken file) are skipped; null after the last level.
 */
export function nextPlayableLevel(completed: number, totalLevels: number, isPlayable: (n: number) => boolean): number | null {
  for (let next = completed + 1; next <= totalLevels; next++) if (isPlayable(next)) return next;
  return null;
}

/** Reaching a level beyond the highest unlocked one unlocks it (original plevel.ini rewrite). */
export function unlockAfter(unlocked: number, reached: number, totalLevels: number): number {
  return Math.min(totalLevels, Math.max(unlocked, reached));
}
