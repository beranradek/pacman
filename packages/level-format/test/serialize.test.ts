import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  STANDARD_COMMENTS,
  decodeLevelBytes,
  encodeLevelText,
  parseLevel,
  readComments,
  serializeEditorLevel,
  serializeLevel,
  unencodableCharacters,
  validateLevel,
} from '../src';

const LEVEL_DIR = join(__dirname, '../../assets/files/level');
const files = readdirSync(LEVEL_DIR).filter((f) => f.endsWith('.lvl'));
const bytesOf = (file: string): Uint8Array => new Uint8Array(readFileSync(join(LEVEL_DIR, file)));

/** The only shipped data line that the serializer cannot reproduce: a trailing space in Level2.lvl. */
const KNOWN_DIFFERENCES: Record<string, [string, string]> = { 'Level2.lvl': ['n 14 13 \r\n', 'n 14 13\r\n'] };

describe('level serializer', () => {
  it.each(files)('round-trips %s byte for byte (with the file comments)', (file) => {
    const original = bytesOf(file);
    const text = decodeLevelBytes(original);
    const written = encodeLevelText(serializeLevel(parseLevel(text), readComments(text)));
    const known = KNOWN_DIFFERENCES[file];
    const expected = known ? encodeLevelText(text.replace(known[0], known[1])) : original;
    expect(Buffer.from(written).equals(Buffer.from(expected))).toBe(true);
  });

  it('writes the standard comments, CRLF line ends and no line end at the end', () => {
    const text = decodeLevelBytes(bytesOf('Level1.lvl'));
    const written = serializeLevel(parseLevel(text));
    expect(written).toBe(text);
    expect(written.startsWith(`${STANDARD_COMMENTS.signature}\r\ns 1\r\n`)).toBe(true);
    expect(written.endsWith('\r\n')).toBe(false);
    expect(written.split('\r\n').every((line) => !line.includes('\n'))).toBe(true);
  });

  it('writes a level without monsters with a zero count line', () => {
    const lines0 = ['s 0', 'j x', 'r 1 3', 'p 2 0 2', 'h 1 2', 'h 1 2', 'h 1 2', 'h 1 2', 'n 0', 'a 1', 'z 1', 'b 0 0 0 0 0'];
    const level = parseLevel(lines0.join('\r\n'));
    const lines = serializeLevel(level).split('\r\n');
    expect(lines.filter((l) => l.startsWith('n'))).toEqual(['n 0']);
    expect(parseLevel(serializeLevel(level))).toEqual(level);
  });
});

describe('editor writer mode', () => {
  it('writes Level1.lvl byte-identical to the shipped file (saved by PEditor.exe)', () => {
    const original = bytesOf('Level1.lvl');
    const written = encodeLevelText(serializeEditorLevel(parseLevel(decodeLevelBytes(original))));
    expect(Buffer.from(written).equals(Buffer.from(original))).toBe(true);
  });

  it('writes monsters in row-major order and keeps wall type 0', () => {
    const lines0 = ['s 0', 'j m', 'r 2 2', 'p 2 0', 'p 0 0', 'h 1 1', 'h 1 1', 'h 1 1', 'h 1 1', 'n 2', 'n 2 2', 'n 1 2'];
    const level = parseLevel(lines0.join('\r\n'));
    const lines = serializeEditorLevel({ ...level, wallType: 0 }).split('\r\n');
    expect(lines.filter((l) => l.startsWith('n'))).toEqual(['n 2', 'n 1 2', 'n 2 2']);
    expect(lines).toContain('z 0');
  });
});

describe('Windows-1250 helpers', () => {
  it('encodes Czech letters to the original bytes', () => {
    expect([...encodeLevelText('ěščřžýáíéůú')]).toEqual([0xec, 0x9a, 0xe8, 0xf8, 0x9e, 0xfd, 0xe1, 0xed, 0xe9, 0xf9, 0xfa]);
    expect(decodeLevelBytes(encodeLevelText(' Medvědí doupě'))).toBe(' Medvědí doupě');
  });

  it('reports and rejects characters the code page cannot store', () => {
    expect(unencodableCharacters('Hra ★ €')).toEqual(['★']);
    expect(() => encodeLevelText('★')).toThrow(RangeError);
  });
});

describe('level validation', () => {
  it.each(files)('accepts the shipped level %s', (file) => {
    expect(validateLevel(parseLevel(decodeLevelBytes(bytesOf(file))))).toEqual([]);
  });

  it('reports editor problems', () => {
    const level = parseLevel(decodeLevelBytes(bytesOf('Level1.lvl')));
    const broken = {
      ...level,
      name: ' Hvězda ★',
      aggression: 7,
      cells: level.cells.map((c) => (c === 2 ? 0 : c)),
      playerStarts: [{ row: 0, col: 0 }, ...level.playerStarts.slice(1)],
    };
    const problems = validateLevel(broken);
    expect(problems).toContain('The level needs at least one pellet.');
    expect(problems).toContain('Player 1 starts on a wall.');
    expect(problems).toContain('Aggression must be 1..5.');
    expect(problems.some((p) => p.includes('★'))).toBe(true);
  });
});
