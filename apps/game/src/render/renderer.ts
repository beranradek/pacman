import {
  MONSTER_FRAMES,
  MOUTH_FRAMES,
  PLAYER_COLORS,
  PacmanLook,
  monsterSprite,
  pacmanColor,
  pacmanSprite,
  toCanvas,
} from '@pacman/gdi-sprites';
import { Cell, Dir, MAX_PLAYERS, TILE, type Direction } from '../core/constants';
import type { Game } from '../core/game';
import type { Monster } from '../core/monster';
import { interpolatedPosition } from '../core/movement';
import { isAlive, isImmune, type Pacman } from '../core/pacman';
import { formatClock } from '../shared/format';
import { SCREEN_HEIGHT, SCREEN_WIDTH, computeLayout, type ScreenLayout } from './layout';

export const BACKGROUND = '#463600';
/** MS Sans Serif 10 pt bold (see tools/build-bitmap-fonts.py); 13 px from the cell top to the baseline. */
export const GAME_FONT = 'bold 16px PacSans10, sans-serif';
const GAME_FONT_ASCENT = 13;
/** Life icons of a player panel start this far right of the name (original position). */
const LIVES_OFFSET = 120;
/** Smallest space between a cut text and the next text or icon. */
const TEXT_GAP = 4;
const DIRECTIONS: readonly Direction[] = [Dir.Stop, Dir.Up, Dir.Down, Dir.Left, Dir.Right];

/** Original bitmaps of the static cells and HUD. */
export interface GameImages {
  walls: CanvasImageSource[];
  ball: CanvasImageSource;
  bonuses: CanvasImageSource[];
  lives: CanvasImageSource[];
}

/** A sprite at a fractional position of the 1:1 screen (between two simulation ticks). */
export interface SpriteDraw {
  image: HTMLCanvasElement;
  x: number;
  y: number;
}

/**
 * One frame in layers, so the presenter can place sprites on display pixels: the static scene (1:1), the moving
 * sprites, and the overlay (1:1, transparent, drawn over everything) or null.
 */
export interface Frame {
  scene: HTMLCanvasElement;
  sprites: SpriteDraw[];
  overlay: HTMLCanvasElement | null;
}

export interface RenderView {
  game: Game;
  /** Message drawn in a box over the field (e.g. "Press any key to start"), or null. */
  overlay: string | null;
}

function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is not available.');
  ctx.imageSmoothingEnabled = false;
  return [canvas, ctx];
}


function pacmanLook(p: Pacman, nowMs: number): PacmanLook {
  if (p.eatSeconds > 0) return PacmanLook.Eating;
  if (p.invisibleSeconds > 0) return PacmanLook.Invisible;
  if (isImmune(p, nowMs)) return PacmanLook.Immune;
  return PacmanLook.Normal;
}

/**
 * Draws the original main screen (KresliMapu + Prekresli) at 1:1 into offscreen canvases of the original
 * paint box size. Pacman and monster sprites are rasterized once at start-up.
 */
export class Renderer {
  private readonly scene: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly overlay: HTMLCanvasElement;
  private readonly overlayCtx: CanvasRenderingContext2D;
  private readonly flat: HTMLCanvasElement;
  private readonly flatCtx: CanvasRenderingContext2D;
  private readonly images: GameImages;
  /** [player][look][frame - 1][direction] */
  private readonly pacmanSprites: HTMLCanvasElement[][][][];
  /** [frame - 1][direction] */
  private readonly monsterSprites: HTMLCanvasElement[][];

  constructor(images: GameImages) {
    this.images = images;
    [this.scene, this.ctx] = createCanvas(SCREEN_WIDTH, SCREEN_HEIGHT);
    [this.overlay, this.overlayCtx] = createCanvas(SCREEN_WIDTH, SCREEN_HEIGHT);
    [this.flat, this.flatCtx] = createCanvas(SCREEN_WIDTH, SCREEN_HEIGHT);
    const looks = Object.values(PacmanLook);
    this.pacmanSprites = Array.from({ length: MAX_PLAYERS }, (_, player) =>
      looks.map((look) =>
        Array.from({ length: MOUTH_FRAMES }, (_, f) =>
          DIRECTIONS.map((d) => toCanvas(pacmanSprite(pacmanColor(player, look), f + 1, d))),
        ),
      ),
    );
    this.monsterSprites = Array.from({ length: MONSTER_FRAMES }, (_, f) =>
      DIRECTIONS.map((d) => toCanvas(monsterSprite(f + 1, d))),
    );
  }

  render({ game, overlay }: RenderView): Frame {
    const ctx = this.ctx;
    ctx.fillStyle = BACKGROUND;
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    if (game.level === null) return { scene: this.scene, sprites: [], overlay: null };
    const layout = computeLayout(game.field.rows, game.field.cols);
    this.drawHeader(game, layout);
    game.pacmen.forEach((p) => this.drawPanel(p, layout));
    this.drawCells(game, layout);
    const progress = game.tickProgress();
    const sprites = [
      ...game.pacmen.filter(isAlive).map((p) => this.pacmanSprite(p, game.timeMs, progress.pacman, layout)),
      ...game.monsters.map((m) => this.monsterSprite(m, progress.monster, layout)),
    ];
    return { scene: this.scene, sprites, overlay: overlay === null ? null : this.drawOverlay(overlay, layout) };
  }

  /** The frame composed at 1:1, sprites on whole pixels (debug screen image). */
  flatten(frame: Frame): HTMLCanvasElement {
    const ctx = this.flatCtx;
    ctx.drawImage(frame.scene, 0, 0);
    for (const s of frame.sprites) ctx.drawImage(s.image, Math.round(s.x), Math.round(s.y));
    if (frame.overlay) ctx.drawImage(frame.overlay, 0, 0);
    return this.flat;
  }

  private text(text: string, x: number, y: number, color: string, ctx = this.ctx): void {
    ctx.font = GAME_FONT;
    ctx.fillStyle = color;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(text, x, y + GAME_FONT_ASCENT);
  }

  /** The text, cut with "..." so it is at most `maxWidth` px wide (long names must not run into other texts). */
  private fitText(text: string, maxWidth: number): string {
    const ctx = this.ctx;
    ctx.font = GAME_FONT;
    if (ctx.measureText(text).width <= maxWidth) return text;
    let end = text.length;
    while (end > 0 && ctx.measureText(`${text.slice(0, end).trimEnd()}...`).width > maxWidth) end--;
    return `${text.slice(0, end).trimEnd()}...`;
  }

  private drawHeader(game: Game, layout: ScreenLayout): void {
    const { header, title, clockBox, clock, pause } = layout;
    const ctx = this.ctx;
    ctx.fillStyle = '#000000';
    ctx.fillRect(header.left, header.top, header.right - header.left, header.bottom - header.top);
    const titleText = this.fitText(`Level ${game.levelNumber}: ${game.level?.name ?? ''}`, pause.x - TEXT_GAP - title.x);
    this.text(titleText, title.x, title.y, '#ffffff');
    ctx.fillStyle = '#000000';
    ctx.fillRect(clockBox.left, clockBox.top, clockBox.right - clockBox.left, clockBox.bottom - clockBox.top);
    this.text(formatClock(game.levelTimeMs), clock.x, clock.y, '#ffffff');
    if (game.status === 'paused') this.text('Pause', pause.x, pause.y, '#ffffff');
  }

  private drawPanel(p: Pacman, layout: ScreenLayout): void {
    const { x, y } = layout.panels[p.index];
    const [r, g, b] = PLAYER_COLORS[p.index];
    const color = `rgb(${r}, ${g}, ${b})`;
    this.text(this.fitText(p.name, LIVES_OFFSET - TEXT_GAP), x, y, color);
    this.text(`Points: ${p.score}`, x, y + 20, color);
    for (let k = 0; k < p.lives; k++) this.ctx.drawImage(this.images.lives[p.index], x + LIVES_OFFSET + 20 * k, y);
  }

  private drawCells(game: Game, layout: ScreenLayout): void {
    const { field } = game;
    const ctx = this.ctx;
    const wall = this.images.walls[(game.level?.wallType ?? 1) - 1];
    for (let row = 0; row < field.rows; row++) {
      for (let col = 0; col < field.cols; col++) {
        const x = layout.field.x + col * TILE;
        const y = layout.field.y + row * TILE;
        const code = field.get(row, col);
        if (code === Cell.Empty) {
          ctx.fillStyle = '#000000';
          ctx.fillRect(x, y, TILE, TILE);
        } else if (code === Cell.Wall) {
          ctx.drawImage(wall, x, y);
        } else if (code === Cell.Pellet) {
          ctx.drawImage(this.images.ball, x, y);
        } else {
          ctx.drawImage(this.images.bonuses[code - 3], x, y);
        }
      }
    }
  }

  private pacmanSprite(p: Pacman, nowMs: number, alpha: number, layout: ScreenLayout): SpriteDraw {
    const { x, y } = interpolatedPosition(p, alpha);
    const image = this.pacmanSprites[p.index][pacmanLook(p, nowMs)][p.frame - 1][p.smer];
    return { image, x: layout.field.x + x, y: layout.field.y + y };
  }

  private monsterSprite(m: Monster, alpha: number, layout: ScreenLayout): SpriteDraw {
    const { x, y } = interpolatedPosition(m, alpha);
    return { image: this.monsterSprites[m.frame - 1][m.smer], x: layout.field.x + x, y: layout.field.y + y };
  }

  private drawOverlay(message: string, layout: ScreenLayout): HTMLCanvasElement {
    const ctx = this.overlayCtx;
    ctx.clearRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    ctx.font = GAME_FONT;
    const width = Math.ceil(ctx.measureText(message).width) + 24;
    const height = 26;
    const x = Math.round(layout.field.x + (layout.fieldWidth - width) / 2);
    const y = Math.round(layout.field.y + (layout.fieldHeight - height) / 2);
    ctx.fillStyle = '#000000';
    ctx.fillRect(x, y, width, height);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(x, y, width, 1);
    ctx.fillRect(x, y + height - 1, width, 1);
    ctx.fillRect(x, y, 1, height);
    ctx.fillRect(x + width - 1, y, 1, height);
    this.text(message, x + 12, y + 6, '#ffffff', ctx);
    return this.overlay;
  }
}
