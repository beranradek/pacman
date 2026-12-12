import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ASSET_PATHS, IMAGES, LEVEL_INDEX, SAMPLE_MAPS, SOUNDS, SPRITES, assetUrl, levelPath } from '../src';

const FILES = join(__dirname, '../files');

describe('bundled assets', () => {
  const named = [...SPRITES.walls, SPRITES.ball, ...SPRITES.bonuses, ...SPRITES.lives, ...IMAGES.players, IMAGES.cup,
    IMAGES.aboutLogo, IMAGES.icon, IMAGES.favicon, ...Object.values(SOUNDS), LEVEL_INDEX, ...SAMPLE_MAPS];

  it.each(named)('has %s on disk and as a bundled URL', (path) => {
    expect(existsSync(join(FILES, path))).toBe(true);
    expect(ASSET_PATHS).toContain(path);
    expect(assetUrl(path)).toBeTruthy();
  });

  it('bundles every level listed in plevel.ini', () => {
    const names = readFileSync(join(FILES, LEVEL_INDEX), 'latin1').split(/\r\n/).slice(1).filter(Boolean);
    expect(names).toHaveLength(40);
    for (const name of names) expect(ASSET_PATHS).toContain(levelPath(name));
  });

  it('rejects files that are not bundled', () => {
    expect(() => assetUrl('sprites/missing.png')).toThrow();
  });
});
