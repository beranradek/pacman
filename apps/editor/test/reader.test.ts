import { describe, expect, it } from 'vitest';
import { EditorCell } from '../src/model/cells';
import { LevelReadError, readEditorLevel } from '../src/model/reader';
import { cellIndex, newLevelState } from '../src/model/state';
import { levelText } from './helpers';

const file = (...lines: string[]): string => lines.join('\r\n');

describe('readEditorLevel', () => {
  it('reads Level1.lvl into the grid and the properties', () => {
    const state = readEditorLevel(levelText('Level1.lvl'));
    expect(state).toMatchObject({ name: 'Medvědí doupě', aggression: '2', levelNumber: '1', kind: 'standard', wallType: 3 });
    expect(state.bonuses).toEqual([false, true, false, false, true]);
    expect(state.cells.filter((c) => c >= EditorCell.Pacman1 && c <= EditorCell.Pacman4).sort()).toEqual([3, 4, 5, 6]);
    expect(state.cells.filter((c) => c === EditorCell.Enemy)).toHaveLength(3);
  });

  it('reads a custom map, skips comments and keeps new-level values for missing lines (LF line ends too)', () => {
    const state = readEditorLevel(['{x}', 's 0', 'j  two spaces', 'r 1 2', 'p 2 1', 'h 1 1', 'n 1', 'n 1 2'].join('\n'));
    expect(state).toMatchObject({ kind: 'map', levelNumber: '21', name: ' two spaces', aggression: '1', wallType: 0 });
    expect(state.cells.slice(0, 2)).toEqual([EditorCell.Pacman1, EditorCell.Enemy]);
    expect(state.bonuses).toEqual(newLevelState().bonuses);
  });

  it('truncates the name to 50 characters', () => {
    expect(readEditorLevel(`j ${'x'.repeat(60)}`).name).toHaveLength(50);
  });

  it.each([
    ['coordinates outside the grid', file('r 1 1', 'p 2', 'h 16 1')],
    ['a plan row before the size line', file('p 0 0')],
    ['a plan row with too few numbers', file('r 1 3', 'p 0 0')],
    ['a plan value other than 0..2', file('r 1 2', 'p 0 5')],
    ['more than 15 plan rows', file('r 15 1', ...new Array<string>(16).fill('p 0'))],
    ['a wall type above 6', file('z 7')],
    ['a value that is not a number', file('a x')],
  ])('rejects %s', (_, text) => {
    expect(() => readEditorLevel(text)).toThrow(LevelReadError);
  });

  it('places the enemies and pacmen of later lines over plan cells', () => {
    const state = readEditorLevel(file('r 1 2', 'p 2 2', 'h 1 2', 'n 1', 'n 1 1'));
    expect([state.cells[cellIndex(0, 0)], state.cells[cellIndex(0, 1)]]).toEqual([EditorCell.Enemy, EditorCell.Pacman1]);
  });
});
