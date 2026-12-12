import { PLAYER_COLORS, tcolor, type Rgb } from './colors';
import { PixelImage } from './gdi';

/** Sprite box size: one 26 px tile of the original. */
export const SPRITE_SIZE = 26;

/** Facing directions with the original numbers (0 = standing, 1 up, 2 down, 3 left, 4 right). */
export const Dir = { Stop: 0, Up: 1, Down: 2, Left: 3, Right: 4 } as const;
export type Direction = (typeof Dir)[keyof typeof Dir];

/** Mouth animation frames 1..5 and monster animation frames 1..25. */
export const MOUTH_FRAMES = 5;
export const MONSTER_FRAMES = 25;

/** Player colours while immune, as Delphi TColor values. */
export const PLAYER_IMMUNE_COLORS: readonly Rgb[] = [0xb1cfce, 0xbbc6c2, 0xc8c8b9, 0xbabac7].map(tcolor);
export const EAT_COLOR = tcolor(0x0000ff);
export const INVISIBLE_COLOR = tcolor(0x77686c);
const EYE_COLOR = tcolor(0xff8000);
const MONSTER_COLOR = tcolor(0xff8080);
const MONSTER_PUPIL_COLOR = tcolor(0x04c60e);
const BLACK: Rgb = [0, 0, 0];

/** Colour states of a pacman, in the original priority order. */
export const PacmanLook = { Normal: 0, Immune: 1, Eating: 2, Invisible: 3 } as const;
export type PacmanLook = (typeof PacmanLook)[keyof typeof PacmanLook];

export function pacmanColor(player: number, look: PacmanLook): Rgb {
  switch (look) {
    case PacmanLook.Eating:
      return EAT_COLOR;
    case PacmanLook.Invisible:
      return INVISIBLE_COLOR;
    case PacmanLook.Immune:
      return PLAYER_IMMUNE_COLORS[player];
    default:
      return PLAYER_COLORS[player];
  }
}

const SQRT_108 = Math.sqrt(108);

/** Pacman (original Prekresli): Pie with the mouth by direction and frame, plus the eye. */
export function drawPacman(img: PixelImage, x: number, y: number, color: Rgb, frame: number, dir: Direction): void {
  const f = frame;
  const s = Math.sqrt(144 - f * f);
  const r = Math.round;
  let points: [number, number, number, number];
  let eye: [number, number, number, number];
  switch (dir) {
    case Dir.Up:
      points = [x + 12 - f, y + 13 - s, x + 13 + f, y + 13 - SQRT_108];
      eye = [x + 5, y + 9, x + 9, y + 13];
      break;
    case Dir.Down:
      points = [x + 13 + f, y + 13 + s, x + 12 - f, y + 13 + SQRT_108];
      eye = [x + 17, y + 13, x + 21, y + 17];
      break;
    case Dir.Left:
      points = [x + 13 - s, y + 13 + f, x + 13 - s, y + 12 - f];
      eye = [x + 9, y + 5, x + 13, y + 9];
      break;
    default:
      points = [x + 13 + s, y + 12 - f, x + 13 + s, y + 13 + f];
      eye = [x + 13, y + 5, x + 17, y + 9];
      break;
  }
  const [x3, y3, x4, y4] = points.map(r);
  img.pie(x + 1, y + 1, x + 25, y + 25, x3, y3, x4, y4, color);
  img.ellipse(...eye, EYE_COLOR);
}

const PUPILS: Record<Direction, [number, number, number, number][]> = {
  [Dir.Stop]: [
    [7, 6, 11, 10],
    [15, 6, 19, 10],
  ],
  [Dir.Up]: [
    [7, 5, 11, 9],
    [15, 5, 19, 9],
  ],
  [Dir.Down]: [
    [7, 9, 11, 13],
    [15, 9, 19, 13],
  ],
  [Dir.Left]: [
    [6, 8, 10, 12],
    [14, 8, 18, 12],
  ],
  [Dir.Right]: [
    [8, 8, 12, 12],
    [16, 8, 20, 12],
  ],
};

/** Monster: body, black eyes, 4 scrolling skirt teeth, green pupils looking in the moving direction. */
export function drawMonster(img: PixelImage, x: number, y: number, frame: number, dir: Direction): void {
  img.ellipse(x + 1, y + 1, x + 25, y + 25, MONSTER_COLOR);
  img.rectangle(x + 1, y + 16, x + 25, y + 25, MONSTER_COLOR);
  img.ellipse(x + 6, y + 4, x + 12, y + 14, BLACK);
  img.ellipse(x + 14, y + 4, x + 20, y + 14, BLACK);
  for (let k = 0; k < 4; k++) {
    const o = (6 * k + frame) % 20;
    img.polygon(
      [
        [x + 1 + o, y + 25],
        [x + 3 + o, y + 21],
        [x + 5 + o, y + 25],
      ],
      BLACK,
    );
  }
  for (const [l, t, r, b] of PUPILS[dir]) img.ellipse(x + l, y + t, x + r, y + b, MONSTER_PUPIL_COLOR);
}

export function pacmanSprite(color: Rgb, frame: number, dir: Direction): PixelImage {
  const img = new PixelImage(SPRITE_SIZE, SPRITE_SIZE);
  drawPacman(img, 0, 0, color, frame, dir);
  return img;
}

export function monsterSprite(frame: number, dir: Direction): PixelImage {
  const img = new PixelImage(SPRITE_SIZE, SPRITE_SIZE);
  drawMonster(img, 0, 0, frame, dir);
  return img;
}
