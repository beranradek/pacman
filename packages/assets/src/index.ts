/**
 * The original Pacman 1.0 files (unchanged) with URLs that Vite resolves for every app that imports this package.
 * Paths are relative to the files/ folder, e.g. "sprites/wall1.png", "sounds/pick.wav", "level/Level1.lvl".
 */
const URLS = import.meta.glob<string>('../files/{sprites,images,sounds,level,icons}/*', {
  query: '?url',
  import: 'default',
  eager: true,
});

const PREFIX = '../files/';

/** Paths of all bundled files, e.g. for listing levels. */
export const ASSET_PATHS: readonly string[] = Object.keys(URLS).map((key) => key.slice(PREFIX.length));

export function assetUrl(path: string): string {
  const url = URLS[PREFIX + path];
  if (url === undefined) throw new Error(`Asset ${path} is not bundled.`);
  return url;
}

export const SPRITES = {
  /** Wall bitmaps of wall types 1..6. */
  walls: [1, 2, 3, 4, 5, 6].map((n) => `sprites/wall${n}.png`),
  ball: 'sprites/ball.png',
  /** Bonus bitmaps of bonus types 1..5 (eat monsters, slow down, invisibility, extra life, points). */
  bonuses: [1, 2, 3, 4, 5].map((n) => `sprites/bon${n}.png`),
  /** Life icons of players 1..4. */
  lives: [1, 2, 3, 4].map((n) => `sprites/pacz${n}.png`),
} as const;

export const IMAGES = {
  /** 27 x 27 player icons of the dialogs. */
  players: [1, 2, 3, 4].map((n) => `images/player${n}.png`),
  cup: 'images/cup.png',
  aboutLogo: 'images/about-logo.png',
  /** 32 x 32 program icon (dialog title bars). */
  icon: 'images/icon32.png',
  favicon: 'icons/favicon.ico',
} as const;

export type SoundId = 'pick' | 'bonus' | 'killed' | 'levelComplete' | 'gameOver';

export const SOUNDS: Readonly<Record<SoundId, string>> = {
  pick: 'sounds/pick.wav',
  bonus: 'sounds/bonus.wav',
  killed: 'sounds/killed.wav',
  levelComplete: 'sounds/KLevelu.wav',
  gameOver: 'sounds/GOver.wav',
};

/** plevel.ini: the order of the 40 standard levels. */
export const LEVEL_INDEX = 'level/plevel.ini';
/** Sample custom maps shipped with the original (the help text refers to Hurikán.lvl). */
export const SAMPLE_MAPS: readonly string[] = ['level/Hurikán.lvl'];

export function levelPath(fileName: string): string {
  return `level/${fileName}`;
}

export function loadImage(path: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Image ${path} could not be loaded.`));
    img.src = assetUrl(path);
  });
}

export async function fetchAsset(path: string): Promise<ArrayBuffer> {
  const response = await fetch(assetUrl(path));
  if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
  return response.arrayBuffer();
}

/** Uses the original program icon as the page icon. */
export function setFavicon(): void {
  const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]') ?? document.head.appendChild(document.createElement('link'));
  link.rel = 'icon';
  link.href = assetUrl(IMAGES.favicon);
}
