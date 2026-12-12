import { LEVEL_INDEX, SAMPLE_MAPS, SPRITES, fetchAsset, levelPath, loadImage } from '@pacman/assets';
import { LevelParseError, decodeLevelBytes, parseLevel, parseLevelIndex } from '@pacman/level-format';
import type { GameImages } from '../render/renderer';
import type { LevelEntry } from '../shared/levels';

export async function loadGameImages(): Promise<GameImages> {
  const all = (paths: readonly string[]): Promise<HTMLImageElement[]> => Promise.all(paths.map(loadImage));
  const [walls, ball, bonuses, lives] = await Promise.all([
    all(SPRITES.walls),
    loadImage(SPRITES.ball),
    all(SPRITES.bonuses),
    all(SPRITES.lives),
  ]);
  return { walls, ball, bonuses, lives };
}

async function loadLevelEntry(path: string): Promise<LevelEntry> {
  const fileName = path.slice(path.lastIndexOf('/') + 1);
  try {
    const text = decodeLevelBytes(await fetchAsset(path));
    return { fileName, level: parseLevel(text), text, error: null };
  } catch (error) {
    const message = error instanceof LevelParseError ? error.message : 'Level not found!';
    console.warn(`Level ${fileName}: ${String(error)}`);
    return { fileName, level: null, text: null, error: message };
  }
}

/** Standard levels in plevel.ini order, plus the sample custom maps. */
export async function loadLevelCatalog(): Promise<{ standard: LevelEntry[]; samples: LevelEntry[] }> {
  const names = parseLevelIndex(new TextDecoder('windows-1250').decode(await fetchAsset(LEVEL_INDEX)));
  const [standard, samples] = await Promise.all([
    Promise.all(names.map((name) => loadLevelEntry(levelPath(name)))),
    Promise.all(SAMPLE_MAPS.map(loadLevelEntry)),
  ]);
  return { standard, samples };
}
