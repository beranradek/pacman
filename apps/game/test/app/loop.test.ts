import { afterEach, describe, expect, it, vi } from 'vitest';
import { GameLoop } from '../../src/app/loop';

describe('GameLoop', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('keeps running after an error in a frame and reports only the first error (regression: frozen game)', () => {
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal('document', { hidden: false, addEventListener: () => undefined });
    vi.stubGlobal('requestAnimationFrame', (cb: FrameRequestCallback) => frames.push(cb));
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const reported: unknown[] = [];
    let draws = 0;
    const loop = new GameLoop(
      () => undefined,
      () => {
        draws++;
        if (draws <= 2) throw new Error('broken frame');
      },
      (error) => reported.push(error),
    );
    loop.start();
    for (let i = 0; i < 3; i++) frames[i](i * 16);
    expect(draws).toBe(3);
    expect(frames).toHaveLength(4);
    expect(reported).toHaveLength(1);
  });
});
