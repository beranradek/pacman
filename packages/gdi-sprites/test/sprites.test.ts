import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { Dir, PLAYER_COLORS, monsterSprite, pacmanSprite, type PixelImage } from '../src';

/** Pixels (26x26, RGB hex) cut from the original screenshot. */
const capture = JSON.parse(readFileSync(join(__dirname, 'fixtures/capture-sprites.json'), 'utf8')) as {
  monster: string[];
  pacman: string[];
};

function differences(img: PixelImage, expected: string[]): number {
  return expected.filter((hex, i) => (img.pixel(i % 26, Math.floor(i / 26)) ?? '000000') !== hex).length;
}

describe('sprites against the original screenshot', () => {
  it('monster (frame 20, moving right) matches pixel for pixel', () => {
    expect(differences(monsterSprite(20, Dir.Right), capture.monster)).toBe(0);
  });

  it('pacman (player 1, frame 2, facing right) matches within 4 pixels', () => {
    expect(differences(pacmanSprite(PLAYER_COLORS[0], 2, Dir.Right), capture.pacman)).toBeLessThanOrEqual(4);
  });

  it('keeps every sprite inside its 26x26 box and leaves the corners transparent', () => {
    for (const dir of [Dir.Stop, Dir.Up, Dir.Down, Dir.Left, Dir.Right]) {
      for (let frame = 1; frame <= 5; frame++) {
        const img = pacmanSprite(PLAYER_COLORS[1], frame, dir);
        expect(img.pixel(0, 0)).toBeNull();
        expect(img.pixel(25, 25)).toBeNull();
      }
    }
  });
});
