import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { decodeLevelBytes, encodeLevelText, parseLevel } from '../src';

const LEVEL_1 = readFileSync(join(__dirname, '../../assets/files/level/Level1.lvl'));
const utf8 = (text: string): Uint8Array => new TextEncoder().encode(text);

describe('decodeLevelBytes', () => {
  const text = decodeLevelBytes(LEVEL_1);

  it('reads the original Windows-1250 files', () => {
    expect(text).toContain('Medvědí doupě');
  });

  it('reads a UTF-8 file with BOM (regression: "Missing s line")', () => {
    const bytes = Uint8Array.from([0xef, 0xbb, 0xbf, ...utf8(text)]);
    expect(decodeLevelBytes(bytes)).toBe(text);
    expect(parseLevel(decodeLevelBytes(bytes)).name).toBe(parseLevel(text).name);
  });

  it('reads a UTF-8 file without BOM when it has non-ASCII letters', () => {
    expect(decodeLevelBytes(utf8(text))).toBe(text);
  });

  it('keeps Windows-1250 for bytes that are not valid UTF-8', () => {
    expect(decodeLevelBytes(encodeLevelText('j Žluťoučký kůň'))).toBe('j Žluťoučký kůň');
  });
});
