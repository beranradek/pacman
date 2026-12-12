import { describe, expect, it } from 'vitest';
import type { PlayerResult } from '../../src/core/game';
import {
  addResultsToHighscores,
  emptyHighscores,
  insertHighscore,
  nextPlayableLevel,
  unlockAfter,
  winners,
} from '../../src/core/progress';

const result = (index: number, score: number): PlayerResult => ({
  index,
  name: `P${index + 1}`,
  score,
  bonusesCollected: 0,
  timeSurvivedMs: 0,
});

describe('highscore', () => {
  it('inserts a better score and places ties after existing equal scores', () => {
    let table = insertHighscore(emptyHighscores(), { name: 'A', score: 100 });
    table = insertHighscore(table, { name: 'B', score: 100 });
    table = insertHighscore(table, { name: 'C', score: 200 });
    expect(table.slice(0, 4).map((e) => e.name)).toEqual(['C', 'A', 'B', '---']);
    expect(table).toHaveLength(10);
  });

  it('ignores a score that does not beat the last entry', () => {
    const full = Array.from({ length: 10 }, (_, i) => ({ name: `X${i}`, score: 100 - i }));
    expect(insertHighscore(full, { name: 'Z', score: 91 })).toEqual(full);
    expect(insertHighscore(full, { name: 'Z', score: 92 })[9].name).toBe('Z');
    expect(insertHighscore(emptyHighscores(), { name: 'Z', score: 0 })).toEqual(emptyHighscores());
  });

  it('adds players in order 1..N', () => {
    const table = addResultsToHighscores(emptyHighscores(), [result(0, 50), result(1, 50)]);
    expect(table.slice(0, 2).map((e) => e.name)).toEqual(['P1', 'P2']);
  });

  it('finds the winner by highest score, ties share the win', () => {
    expect(winners([result(0, 10), result(1, 30)]).map((r) => r.index)).toEqual([1]);
    expect(winners([result(0, 30), result(1, 30)])).toHaveLength(2);
  });

  it('has no winner when nobody scored', () => {
    expect(winners([result(0, 0), result(1, 0)])).toEqual([]);
  });
});

describe('level progression', () => {
  it('continues with the next level, a custom map with level 1, ends after the last', () => {
    const all = (): boolean => true;
    expect(nextPlayableLevel(3, 40, all)).toBe(4);
    expect(nextPlayableLevel(0, 40, all)).toBe(1);
    expect(nextPlayableLevel(40, 40, all)).toBeNull();
  });

  it('skips levels that cannot be played', () => {
    const playable = (n: number): boolean => n !== 2 && n !== 3;
    expect(nextPlayableLevel(1, 40, playable)).toBe(4);
    expect(nextPlayableLevel(1, 3, playable)).toBeNull();
  });

  it('unlocks a reached level beyond the highest one', () => {
    expect(unlockAfter(3, 4, 40)).toBe(4);
    expect(unlockAfter(10, 4, 40)).toBe(10);
    expect(unlockAfter(40, 41, 40)).toBe(40);
  });
});
