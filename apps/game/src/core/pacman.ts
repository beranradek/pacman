import type { TilePos } from '@pacman/level-format';
import {
  DEATH_PENALTY,
  Dir,
  IMMUNITY_MS,
  START_LIVES,
  type Direction,
} from './constants';
import type { Field } from './field';
import { createBody, isAlignedFor, placeAt, resetToTile, stepTarget, type Body } from './movement';

export interface Pacman extends Body {
  /** Player index 0..3. */
  readonly index: number;
  name: string;
  start: TilePos;
  /** Desired (pre-selected) direction, applied as soon as possible. */
  dsmer: Direction;
  score: number;
  /** Spare lives; the pacman is alive while lives >= 0. */
  lives: number;
  /** Mouth frame 1..5 and whether the mouth is opening. */
  frame: number;
  opening: boolean;
  /** Seconds left of the "eat monsters" and "invisible" effects. */
  eatSeconds: number;
  invisibleSeconds: number;
  /** Game time of the last death, null when not immune. */
  deathTimeMs: number | null;
  bonusesCollected: number;
  /** Game time when the pacman lost its last life, null while in game. */
  eliminatedAtMs: number | null;
}

export function createPacman(index: number, name: string, start: TilePos): Pacman {
  return {
    ...createBody(start),
    index,
    name,
    start,
    dsmer: Dir.Stop,
    score: 0,
    lives: START_LIVES,
    frame: 1,
    opening: true,
    eatSeconds: 0,
    invisibleSeconds: 0,
    deathTimeMs: null,
    bonusesCollected: 0,
    eliminatedAtMs: null,
  };
}

export const isAlive = (p: Pacman): boolean => p.lives >= 0;

export function isImmune(p: Pacman, nowMs: number): boolean {
  return p.deathTimeMs !== null && nowMs - p.deathTimeMs <= IMMUNITY_MS;
}

/** Places the pacman on a (new) start tile, standing still. Used at level start. */
export function placePacmanAtStart(p: Pacman, start: TilePos): void {
  p.start = start;
  resetToTile(p, start);
  p.dsmer = Dir.Stop;
}

/**
 * One pixel of movement (original TPacman.Pohyb). The desired direction is taken when the cross axis is aligned
 * and the next tile is not a wall, otherwise the current direction is kept. Returns true if the pixel changed.
 */
export function movePacman(field: Field, p: Pacman): boolean {
  let target = null;
  if (isAlignedFor(p, p.dsmer)) {
    const n = stepTarget(field, p, p.dsmer);
    if (!field.isWall(n.row, n.col)) {
      p.smer = p.dsmer;
      target = n;
    }
  }
  if (target === null) {
    const n = stepTarget(field, p, p.smer);
    if (field.isWall(n.row, n.col)) return false;
    target = n;
  }
  const changed = target.x !== p.x || target.y !== p.y;
  placeAt(field, p, target.x, target.y);
  return changed;
}

/** Death (original Oziv). Returns false when the pacman is immune and nothing happened. */
export function killPacman(p: Pacman, nowMs: number): boolean {
  if (isImmune(p, nowMs)) return false;
  p.lives--;
  p.score = Math.max(0, p.score - DEATH_PENALTY);
  if (isAlive(p)) {
    placePacmanAtStart(p, p.start);
    p.smer = Dir.Stop;
    p.deathTimeMs = nowMs;
  } else {
    p.eliminatedAtMs = nowMs;
  }
  return true;
}

/** Mouth animation 1,2,3,4,5,4,3,2,1,2,... */
export function animateMouth(p: Pacman): void {
  if (p.opening) {
    p.frame++;
    if (p.frame > 5) {
      p.frame = 4;
      p.opening = false;
    }
  } else {
    p.frame--;
    if (p.frame < 1) {
      p.frame = 2;
      p.opening = true;
    }
  }
}
