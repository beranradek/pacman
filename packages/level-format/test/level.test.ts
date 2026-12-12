import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { LevelParseError, decodeLevelBytes, parseLevel, parseLevelIndex } from '../src';

/** The shipped level files live in the assets package. */
const LEVEL_DIR = join(__dirname, '../../assets/files/level');
const readLevel = (file: string): string => decodeLevelBytes(readFileSync(join(LEVEL_DIR, file)));

describe('level parser', () => {
  const files = readdirSync(LEVEL_DIR).filter((f) => f.endsWith('.lvl'));

  it('ships 41 level files listed in plevel.ini order', () => {
    expect(files).toHaveLength(41);
    const index = parseLevelIndex(readFileSync(join(LEVEL_DIR, 'plevel.ini'), 'latin1'));
    expect(index).toHaveLength(40);
    expect(index[0]).toBe('Level1.lvl');
    expect(index[39]).toBe('Level40.lvl');
  });

  it.each(files)('parses %s', (file) => {
    const level = parseLevel(readLevel(file));
    expect(level.cells).toHaveLength(level.rows * level.cols);
    expect(level.rows).toBeLessThanOrEqual(15);
    expect(level.cols).toBeLessThanOrEqual(30);
    expect(level.playerStarts).toHaveLength(4);
    expect(level.bonusEnabled).toHaveLength(5);
    expect(level.cells.filter((c) => c === 2).length).toBeGreaterThan(0);
    expect(level.wallType).toBeGreaterThanOrEqual(1);
  });

  it('reads level 1 exactly, keeping the leading space of the name and cp1250 letters', () => {
    const level = parseLevel(readLevel('Level1.lvl'));
    expect(level).toMatchObject({ signature: 1, name: ' Medvědí doupě', rows: 12, cols: 18, aggression: 2, wallType: 3 });
    expect(level.playerStarts[0]).toEqual({ row: 1, col: 1 });
    expect(level.monsterStarts).toEqual([
      { row: 6, col: 12 },
      { row: 10, col: 4 },
      { row: 10, col: 15 },
    ]);
    expect(level.bonusEnabled).toEqual([false, true, false, false, true]);
    expect(level.cells.slice(0, 18)).toEqual([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1]);
  });

  it('marks the sample map Hurikán as a custom map (signature 0)', () => {
    const level = parseLevel(readLevel('Hurikán.lvl'));
    expect(level.signature).toBe(0);
    expect(level.name).toBe(' Hurikán');
  });

  const valid = ['s 0', 'j x', 'r 1 3', 'p 2 0 2', 'h 1 2', 'h 1 2', 'h 1 2', 'h 1 2', 'n 0', 'a 1', 'z 1', 'b 0 0 0 0 0'];

  it('accepts a minimal map with comments and no monsters', () => {
    const level = parseLevel(['{comment}', ...valid].join('\r\n'));
    expect(level.monsterStarts).toEqual([]);
    expect(level.cells).toEqual([2, 0, 2]);
  });

  it.each([
    ['missing dimensions', valid.filter((l) => !l.startsWith('r'))],
    ['wrong plan row length', valid.map((l) => (l.startsWith('p') ? 'p 1 1' : l))],
    ['monster count mismatch', valid.map((l) => (l === 'n 0' ? 'n 2' : l))],
    ['player outside the field', valid.map((l, i) => (i === 4 ? 'h 5 5' : l))],
    ['too few player starts', valid.filter((_, i) => i !== 4)],
    ['field too big', valid.map((l) => (l.startsWith('r') ? 'r 16 3' : l))],
    ['a second size line after the plan (field larger than its cells)', [...valid, 'r 1 4']],
    ['a second size line before the plan', ['r 1 2', ...valid]],
    ['a plan row before the size line', ['p 2 0 2', ...valid]],
  ])('rejects %s', (_, lines) => {
    expect(() => parseLevel(lines.join('\n'))).toThrow(LevelParseError);
  });
});
