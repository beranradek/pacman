import { describe, expect, it } from 'vitest';
import { wrapText } from '../src/textWrap';

const measure = (text: string): number => text.length * 6;

describe('wrapText', () => {
  it('keeps a short text on one line', () => {
    expect(wrapText('Level 1 completed ...', 420, measure)).toEqual(['Level 1 completed ...']);
  });

  it('wraps a long map error at spaces so no line is wider than the limit (regression: cut messages)', () => {
    const text = `The map could not be loaded: ${'"n" gives 3 monsters, but there are 2 monster lines. '.repeat(2)}`.trim();
    const lines = wrapText(text, 420, measure);
    expect(lines.length).toBeGreaterThan(1);
    expect(lines.every((line) => measure(line) <= 420)).toBe(true);
    expect(lines.join(' ')).toBe(text);
  });

  it('starts a new line at a line break and keeps a too long word whole', () => {
    expect(wrapText('a\nb', 420, measure)).toEqual(['a', 'b']);
    expect(wrapText('x'.repeat(100), 420, measure)).toEqual(['x'.repeat(100)]);
  });
});
