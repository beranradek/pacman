import { readdirSync } from 'node:fs';
import { parseLevel } from '@pacman/level-format';
import { describe, expect, it } from 'vitest';
import { Tool } from '../src/model/cells';
import { readEditorLevel } from '../src/model/reader';
import { EditorSession } from '../src/model/session';
import { CANNOT_SAVE_MESSAGE, boundingBox, levelFileBytes, levelFileText, saveProblems } from '../src/model/writer';
import { LEVEL_DIR, levelBytes, levelText } from './helpers';

/** Shipped files that the original editor writes back unchanged (reference/editor/re-notes/roundtrip-...txt). */
const EDITOR_IDENTICAL = [1, 3, 6, 7, 8, 10, 12, 13, ...Array.from({ length: 22 }, (_, i) => 19 + i)].map((n) => `Level${n}.lvl`);

function smallLevel(): EditorSession {
  const session = new EditorSession();
  const put = (tool: number, cells: [number, number][]) => {
    session.tool = tool;
    for (const [r, c] of cells) session.paint(r, c);
  };
  put(Tool.Wall1 + 1, [[0, 0], [0, 1], [0, 2], [0, 3]]);
  [0, 1, 2, 3].forEach((i) => put(Tool.Pacman1 + i, [[1, i]]));
  put(Tool.Pellet, [[2, 1]]);
  put(Tool.Enemy, [[2, 3]]);
  session.edit((s) => Object.assign(s, { name: 'Test ž', aggression: '3', levelNumber: '7', bonuses: [true, false, true, false, true] }));
  return session;
}

describe('level writer', () => {
  it('writes the exact original editor output: bounding box size, starts as 0, CRLF, no final line end', () => {
    const text = levelFileText(smallLevel().state);
    expect(text).toBe(
      [
        '{signatura: cislo standardniho levelu (u mapy 0) }',
        's 7',
        '{jmeno levelu}',
        'j Test ž',
        '{rozmery herniho pole}',
        'r 3 4',
        '{herni plan, 0-prazdne pole; 1-zed; 2-kulicka;}',
        'p 1 1 1 1',
        'p 0 0 0 0',
        'p 0 2 0 0',
        '{souradnice pro 4 mozne hrace}',
        'h 2 1',
        'h 2 2',
        'h 2 3',
        'h 2 4',
        '{pocet nepratel a jejich souradnice}',
        'n 1',
        'n 3 4',
        '{agresivita nepratel (1-5), nejvyssi agresivita je 5}',
        'a 3',
        '{typ zdi}',
        'z 2',
        '{vyskyt bonusu: pozirani nepr., zpomaleni, neviditelnost, +zivot, +body}',
        'b 1 0 1 0 1',
      ].join('\r\n'),
    );
    const bytes = levelFileBytes(smallLevel().state);
    expect(bytes[bytes.length - 1]).toBe('1'.charCodeAt(0));
    expect([...bytes]).toContain(0x9e);
  });

  it('writes 0 as the signature of a custom map', () => {
    const session = smallLevel();
    session.edit((s) => (s.kind = 'map'));
    expect(levelFileText(session.state).split('\r\n')[1]).toBe('s 0');
  });

  it('cuts empty rows and columns at the right and bottom only', () => {
    const cells = new Array<number>(450).fill(0);
    cells[2 * 30 + 4] = 2;
    expect(boundingBox(cells)).toEqual({ rows: 3, cols: 5 });
    cells[14 * 30 + 29] = 7;
    expect(boundingBox(cells)).toEqual({ rows: 15, cols: 30 });
  });

  it('saves Level1.lvl opened in the editor byte-identical to the original file', () => {
    expect(Buffer.from(levelFileBytes(readEditorLevel(levelText('Level1.lvl')))).equals(Buffer.from(levelBytes('Level1.lvl')))).toBe(true);
  });

  it.each(EDITOR_IDENTICAL)('round-trips %s byte for byte (open -> save)', (file) => {
    expect(Buffer.from(levelFileBytes(readEditorLevel(levelText(file)))).equals(Buffer.from(levelBytes(file)))).toBe(true);
  });

  it.each(readdirSync(LEVEL_DIR).filter((f) => f.endsWith('.lvl')))('saves %s so that the game loads it', (file) => {
    const state = readEditorLevel(levelText(file));
    expect(saveProblems(state)).toEqual([]);
    expect(() => parseLevel(levelFileText(state))).not.toThrow();
  });
});

describe('save validation', () => {
  it('rejects a level without pellets or without all four pacmen with the original message', () => {
    const session = new EditorSession();
    expect(saveProblems(session.state)).toEqual([CANNOT_SAVE_MESSAGE]);
    const level = smallLevel();
    level.paint(1, 3, true);
    expect(saveProblems(level.state)).toEqual([CANNOT_SAVE_MESSAGE]);
    level.undo();
    level.paint(2, 1, true);
    expect(saveProblems(level.state)).toEqual([CANNOT_SAVE_MESSAGE]);
  });

  it('rejects aggression and level numbers that the original silently changed', () => {
    const session = smallLevel();
    session.edit((s) => Object.assign(s, { aggression: '9', levelNumber: '0' }));
    expect(saveProblems(session.state)).toEqual([
      'Enemy aggression must be a whole number from 1 to 5.',
      'Standard level number must be a whole number from 1 to 100.',
    ]);
    session.edit((s) => Object.assign(s, { aggression: '', levelNumber: '101' }));
    expect(saveProblems(session.state)).toHaveLength(2);
    session.edit((s) => Object.assign(s, { aggression: '5', levelNumber: 'x', kind: 'map' }));
    expect(saveProblems(session.state)).toEqual([]);
  });

  it('rejects name characters that Windows-1250 cannot store', () => {
    const session = smallLevel();
    session.edit((s) => (s.name = 'Star ★'));
    expect(saveProblems(session.state)).toEqual(['The level name contains characters that cannot be saved: ★']);
  });
});
