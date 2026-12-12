import { SPRITES, loadImage } from '@pacman/assets';

/** Editor-only bitmaps of PEditor.exe: 27 x 27 pacman starts, enemy, empty cell, toolbar glyphs (16 x 16). */
const URLS = import.meta.glob<string>('./assets/*/*.png', { query: '?url', import: 'default', eager: true });

function editorAssetUrl(path: string): string {
  const url = URLS[`./assets/${path}`];
  if (url === undefined) throw new Error(`Editor asset ${path} is missing.`);
  return url;
}

/** Toolbar glyph of the original image list, e.g. "wall1", "pacman2", "eraser". */
export const toolbarIconUrl = (name: string): string => editorAssetUrl(`toolbar/${name}.png`);

export interface EditorImages {
  /** Wall types 1..6 (the same bitmaps as in the game). */
  walls: HTMLImageElement[];
  ball: HTMLImageElement;
  /** Pacman 1..4 start pictures, 27 x 27 (one pixel larger than a cell, as in the original). */
  pacmen: HTMLImageElement[];
  enemy: HTMLImageElement;
  /** Empty cell: black with the white right and bottom grid line. */
  background: HTMLImageElement;
}

function loadUrl(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Image ${url} could not be loaded.`));
    img.src = url;
  });
}

export async function loadEditorImages(): Promise<EditorImages> {
  const tile = (name: string) => loadUrl(editorAssetUrl(`tiles/${name}.png`));
  const [walls, ball, pacmen, enemy, background] = await Promise.all([
    Promise.all(SPRITES.walls.map(loadImage)),
    loadImage(SPRITES.ball),
    Promise.all(['pac1', 'pac2', 'pac3', 'pac4'].map(tile)),
    tile('enemy'),
    tile('background'),
  ]);
  return { walls, ball, pacmen, enemy, background };
}
