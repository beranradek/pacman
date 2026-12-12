import type { TilePos } from '@pacman/level-format';
import { Dir, TILE, type Direction } from './constants';
import type { Field } from './field';

/**
 * Position state shared by pacmen and monsters. (x, y) is the top-left pixel of the 26x26 sprite box,
 * (row, col) the "main tile" holding that pixel, (t2Row, t2Col) the second tile the box overlaps
 * (equal to the main tile when aligned). (prevX, prevY) is the position before the last tick, used only for
 * drawing between ticks.
 */
export interface Body {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  row: number;
  col: number;
  t2Row: number;
  t2Col: number;
  smer: Direction;
}

export interface StepTarget {
  x: number;
  y: number;
  row: number;
  col: number;
}

export function createBody(start: TilePos): Body {
  return {
    x: start.col * TILE,
    y: start.row * TILE,
    prevX: start.col * TILE,
    prevY: start.row * TILE,
    row: start.row,
    col: start.col,
    t2Row: start.row,
    t2Col: start.col,
    smer: Dir.Stop,
  };
}

/**
 * Next pixel and the tile to test for a wall when moving one pixel in direction d (original `step`).
 * Down/right test the tile ahead of the main tile, up/left the tile of the new top-left pixel.
 * Leaving the field is an instant jump to the opposite edge.
 */
export function stepTarget(field: Field, body: Body, d: Direction): StepTarget {
  let { x, y, row, col } = body;
  if (d === Dir.Up) {
    y--;
    row--;
  } else if (d === Dir.Down) {
    y++;
    row++;
  } else if (d === Dir.Left) {
    x--;
    col--;
  } else if (d === Dir.Right) {
    x++;
    col++;
  }
  if (x < 0) x = field.maxX;
  else if (x > field.maxX) x = 0;
  if (y < 0) y = field.maxY;
  else if (y > field.maxY) y = 0;
  row = field.wrapRow(row);
  col = field.wrapCol(col);
  if (d === Dir.Up || d === Dir.Left) {
    row = Math.trunc(y / TILE);
    col = Math.trunc(x / TILE);
  }
  return { x, y, row, col };
}

/** Perpendicular turns need exact alignment on the cross axis; moves along the current axis are always allowed. */
export function isAlignedFor(body: Body, d: Direction): boolean {
  const offX = body.x - body.col * TILE;
  const offY = body.y - body.row * TILE;
  const vertical = d === Dir.Up || d === Dir.Down;
  const horizontal = d === Dir.Left || d === Dir.Right;
  return !((offX !== 0 && vertical) || (offY !== 0 && horizontal));
}

/** Moves the body to a pixel position and recomputes its main and second tile. */
export function placeAt(field: Field, body: Body, x: number, y: number): void {
  body.x = x;
  body.y = y;
  body.row = field.wrapRow(Math.trunc(y / TILE));
  body.col = field.wrapCol(Math.trunc(x / TILE));
  body.t2Row = body.row;
  body.t2Col = body.col;
  if (x - body.col * TILE > 0) body.t2Col = field.wrapCol(body.col + 1);
  else if (y - body.row * TILE > 0) body.t2Row = field.wrapRow(body.row + 1);
}

export function resetToTile(body: Body, start: TilePos): void {
  Object.assign(body, createBody(start));
}

/** True if any of the main/second tiles of a and b are the same tile. */
export function tilesOverlap(a: Body, b: Body): boolean {
  const aTiles = [
    [a.row, a.col],
    [a.t2Row, a.t2Col],
  ];
  const bTiles = [
    [b.row, b.col],
    [b.t2Row, b.t2Col],
  ];
  return aTiles.some(([r, c]) => bTiles.some(([r2, c2]) => r === r2 && c === c2));
}

/** Remembers the position before a movement tick (for frame interpolation). */
export function rememberPosition(body: Body): void {
  body.prevX = body.x;
  body.prevY = body.y;
}

/**
 * Drawing position at `alpha` (0..1) of the way from the previous to the current tick position. Only a 1 px step
 * is interpolated; jumps (wrap-around, respawn) snap to the current position.
 */
export function interpolatedPosition(body: Body, alpha: number): { x: number; y: number } {
  const dx = body.x - body.prevX;
  const dy = body.y - body.prevY;
  if (Math.abs(dx) + Math.abs(dy) !== 1) return { x: body.x, y: body.y };
  return { x: body.prevX + alpha * dx, y: body.prevY + alpha * dy };
}
