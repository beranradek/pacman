import { describe, expect, it } from 'vitest';
import { fitScale, snapToDevicePixels } from '../src/scale';

describe('fitScale', () => {
  it('uses an integer scale when it keeps most of the best fit', () => {
    expect(fitScale(1600, 1000, 800, 500)).toBe(2);
    expect(fitScale(1700, 1100, 800, 500)).toBe(2);
  });

  it('uses the best fit when an integer scale would waste too much space or the content does not fit', () => {
    expect(fitScale(1500, 1000, 800, 500)).toBeCloseTo(1500 / 800);
    expect(fitScale(400, 400, 800, 500)).toBeCloseTo(0.5);
  });
});

describe('snapToDevicePixels', () => {
  it('rounds CSS pixels to whole device pixels', () => {
    expect(snapToDevicePixels(10.3, 2)).toBe(10.5);
    expect(snapToDevicePixels(10.2, 1)).toBe(10);
  });
});
