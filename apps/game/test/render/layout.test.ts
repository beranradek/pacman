import { describe, expect, it } from 'vitest';
import { chooseScale } from '../../src/app/screen';
import { computeLayout } from '../../src/render/layout';
import { formatClock } from '../../src/shared/format';

describe('screen layout', () => {
  it('places a 12 x 18 field like the original form (level 1 screenshot)', () => {
    const layout = computeLayout(12, 18);
    expect(layout.field).toEqual({ x: 157, y: 112 });
    expect(layout.header).toEqual({ left: 157, top: 40, right: 625, bottom: 62 });
    expect(layout.title).toEqual({ x: 161, y: 42 });
    expect(layout.panels[1]).toEqual({ x: 391, y: 66 });
    expect(layout.panels[3]).toEqual({ x: 391, y: 429 });
  });

  it('keeps the original positions for fields of 18 and more columns', () => {
    for (const cols of [18, 19, 30]) {
      const layout = computeLayout(10, cols);
      const left = Math.trunc((782 - cols * 26) / 2);
      expect(layout.field.x).toBe(left);
      expect([layout.header.left, layout.header.right]).toEqual([left, left + cols * 26]);
      expect(layout.panels[1].x).toBe(left + cols * 26 - 234);
    }
  });

  it('widens the header and panel area of a narrow map and centres the field under it', () => {
    const layout = computeLayout(8, 10);
    expect([layout.header.left, layout.header.right]).toEqual([157, 625]);
    expect(layout.field).toEqual({ x: 261, y: 164 });
    expect(layout.panels[0].x + 234).toBeLessThanOrEqual(layout.panels[1].x);
    expect(layout.panels[2].x + 234).toBeLessThanOrEqual(layout.panels[3].x);
    expect(layout.clockBox.left).toBeGreaterThan(layout.title.x + 300);
  });

  it('fits the largest field (15 x 30) with all four panels inside the 782 x 516 paint box', () => {
    const layout = computeLayout(15, 30);
    expect(layout.header.top).toBeGreaterThanOrEqual(0);
    expect(layout.panels[2].y + 42).toBeLessThanOrEqual(516);
  });

  it('formats the clock like TimeToStr', () => {
    expect(formatClock(4999)).toBe('0:00:04');
    expect(formatClock(3_725_000)).toBe('1:02:05');
  });

  it('fits menu bar, paint box and a 12 px margin; prefers integer scales', () => {
    // Window content: 782 + 2 * 12 = 806 wide, 19 + 516 + 2 * 12 = 559 high.
    expect(chooseScale(1612, 1118)).toBe(2);
    expect(chooseScale(1700, 1118)).toBe(2);
    expect(chooseScale(1280, 900)).toBeCloseTo(1280 / 806);
    expect(chooseScale(400, 400)).toBeCloseTo(400 / 806);
  });
});
