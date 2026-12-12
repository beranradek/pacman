import type { TilePos } from '@pacman/level-format';
import { findChaseTarget } from './ai';
import {
  CATCH_DISTANCE,
  DIRECT_CHASE_WRAP_PX,
  Dir,
  RANDOM_TICKS_BLOCKED,
  RANDOM_TICKS_LUCKY,
  RANDOM_TICKS_UNREACHABLE,
  TILE,
  TILE_CHASE_WRAP_TILES,
  type Direction,
} from './constants';
import type { Field } from './field';
import { createBody, isAlignedFor, placeAt, resetToTile, stepTarget, tilesOverlap, type Body } from './movement';
import { isAlive, isImmune, type Pacman } from './pacman';
import type { Rng } from './rng';

export interface Monster extends Body {
  readonly start: TilePos;
  readonly aggression: number;
  /** Forced random-walk ticks left. */
  randomTicks: number;
  /** Pacman chased in this tick (index 0..3) or -1. */
  korist: number;
  /** Pacman touched before moving in this tick (index 0..3) or -1. */
  sezrano: number;
  /** Animation frame 1..25 (scrolls the skirt teeth). */
  frame: number;
}

export interface MonsterContext {
  field: Field;
  pacmen: readonly Pacman[];
  rng: Rng;
  nowMs: number;
}

export function createMonster(start: TilePos, aggression: number): Monster {
  return { ...createBody(start), start, aggression, randomTicks: 0, korist: -1, sezrano: -1, frame: 1 };
}

/** An eaten monster jumps back to its start tile and stops. */
export function resetMonster(m: Monster): void {
  resetToTile(m, m.start);
}

export function animateMonster(m: Monster): void {
  m.frame = m.frame >= 25 ? 1 : m.frame + 1;
}

/** Visible pacmen are the only ones monsters see, chase and catch. */
function isVisibleToMonsters(p: Pacman, nowMs: number): boolean {
  return isAlive(p) && p.invisibleSeconds === 0 && !isImmune(p, nowMs);
}

function isTouching(m: Monster, p: Pacman): boolean {
  return Math.abs(m.x - p.x) < CATCH_DISTANCE && Math.abs(m.y - p.y) < CATCH_DISTANCE;
}

function canGo(field: Field, m: Monster, d: Direction): boolean {
  if (d === Dir.Stop || !isAlignedFor(m, d) || field.isWall(m.row, m.col)) return false;
  const n = stepTarget(field, m, d);
  return !field.isWall(n.row, n.col);
}

/** Tries order[0], order[1], then the remaining directions cyclically after order[1]. */
function tryDirections(field: Field, m: Monster, first: Direction, second: Direction): Direction | null {
  if (canGo(field, m, first)) return first;
  if (canGo(field, m, second)) return second;
  for (let d = (second + 1) % 5; d !== second; d = (d + 1) % 5) {
    if (canGo(field, m, d as Direction)) return d as Direction;
  }
  return null;
}

/** Original NahodnyTah. Returns the chosen direction, Stop for a stopped monster, null if nothing works. */
function randomMove(ctx: MonsterContext, m: Monster): Direction | null {
  const { field, rng } = ctx;
  if (m.randomTicks > 0) m.randomTicks--;
  if (rng.int(100) === 13) m.randomTicks = RANDOM_TICKS_LUCKY;
  let tries = rng.int(3);
  let d: Direction = m.smer;
  do {
    if (canGo(field, m, d)) return d;
    const r2 = rng.int(3);
    if (d === Dir.Stop) return Dir.Stop;
    if (d === Dir.Up || d === Dir.Down) d = r2 === 1 ? Dir.Left : Dir.Right;
    else d = r2 === 1 ? Dir.Up : Dir.Down;
    tries++;
  } while (tries <= 4);
  return null;
}

/** Chase a pacman sharing a tile: compare pixels, horizontal first; a gap over 52 px means wrap-around. */
function directChase(ctx: MonsterContext, m: Monster, p: Pacman): Direction | null {
  const dx = Math.abs(p.x - m.x);
  const dy = Math.abs(p.y - m.y);
  const wrapX = dx > DIRECT_CHASE_WRAP_PX;
  const wrapY = dy > DIRECT_CHASE_WRAP_PX;
  const h = m.x < p.x ? (wrapX ? Dir.Left : Dir.Right) : m.x > p.x ? (wrapX ? Dir.Right : Dir.Left) : Dir.Stop;
  const v = m.y < p.y ? (wrapY ? Dir.Up : Dir.Down) : m.y > p.y ? (wrapY ? Dir.Down : Dir.Up) : Dir.Stop;
  return tryDirections(ctx.field, m, h, v);
}

/** Chase along the BFS path: compare the main tile with the first-step tile, vertical first. */
function tileChase(ctx: MonsterContext, m: Monster, t: TilePos): Direction | null {
  const wrapR = Math.abs(t.row - m.row) > TILE_CHASE_WRAP_TILES;
  const wrapC = Math.abs(t.col - m.col) > TILE_CHASE_WRAP_TILES;
  const v = m.row < t.row ? (wrapR ? Dir.Up : Dir.Down) : m.row > t.row ? (wrapR ? Dir.Down : Dir.Up) : Dir.Stop;
  const h = m.col < t.col ? (wrapC ? Dir.Left : Dir.Right) : m.col > t.col ? (wrapC ? Dir.Right : Dir.Left) : Dir.Stop;
  return tryDirections(ctx.field, m, v, h);
}

/** Moves one pixel unless a corner of the new box touches a wall; then picks a random direction and wanders. */
function commitMove(ctx: MonsterContext, m: Monster, d: Direction): void {
  const { field } = ctx;
  m.smer = d;
  const n = d === Dir.Stop ? { x: m.x, y: m.y } : stepTarget(field, m, d);
  const corners = [
    [n.x, n.y],
    [n.x + TILE - 1, n.y],
    [n.x, n.y + TILE - 1],
    [n.x + TILE - 1, n.y + TILE - 1],
  ];
  if (corners.some(([x, y]) => field.isWall(Math.trunc(y / TILE), Math.trunc(x / TILE)))) {
    m.smer = (ctx.rng.int(4) + 1) as Direction;
    m.randomTicks = RANDOM_TICKS_BLOCKED;
    return;
  }
  placeAt(field, m, n.x, n.y);
}

/** Pacman markers for the BFS; later players overwrite earlier ones on shared tiles. */
function buildMarkers(ctx: MonsterContext): Int8Array {
  const { field, pacmen, nowMs } = ctx;
  const markers = new Int8Array(field.rows * field.cols).fill(-1);
  for (const p of pacmen) {
    if (!isVisibleToMonsters(p, nowMs)) continue;
    markers[p.row * field.cols + p.col] = p.index;
    markers[p.t2Row * field.cols + p.t2Col] = p.index;
  }
  return markers;
}

/**
 * One monster tick (original TNepritel.Pohyb). Sets `sezrano` when a visible pacman is touched before moving.
 * Returns true when the chased pacman (`korist`) is caught after moving.
 */
export function moveMonster(ctx: MonsterContext, m: Monster): boolean {
  const { field, pacmen, rng, nowMs } = ctx;
  m.korist = -1;
  for (const p of pacmen) {
    if (!isVisibleToMonsters(p, nowMs) || !tilesOverlap(m, p)) continue;
    if (isTouching(m, p)) m.sezrano = p.index;
    else m.korist = p.index;
  }

  let move: Direction | null;
  const roll = rng.int(m.aggression);
  if ((roll < 2 && m.smer !== Dir.Stop) || m.randomTicks > 0) {
    move = randomMove(ctx, m);
  } else if (m.korist >= 0) {
    move = directChase(ctx, m, pacmen[m.korist]);
  } else {
    const target = findChaseTarget(field, buildMarkers(ctx), { row: m.row, col: m.col });
    if (target === null) {
      m.randomTicks = RANDOM_TICKS_UNREACHABLE;
      move = randomMove(ctx, m);
    } else {
      m.korist = target.pacmanIndex;
      move = tileChase(ctx, m, target.firstStep);
    }
  }
  if (move !== null) commitMove(ctx, m, move);

  if (m.korist < 0) return false;
  const prey = pacmen[m.korist];
  return tilesOverlap(m, prey) && isTouching(m, prey);
}
