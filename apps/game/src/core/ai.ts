import type { TilePos } from '@pacman/level-format';
import { Cell } from './constants';
import type { Field } from './field';

/** Result of the monster's breadth-first search: the nearest visible pacman and the first tile of the path. */
export interface ChaseTarget {
  pacmanIndex: number;
  firstStep: TilePos;
}

/** Neighbours in the original order: row+1, row-1, col+1, col-1 (with wrap-around). */
function neighbours(field: Field, index: number): number[] {
  const row = Math.floor(index / field.cols);
  const col = index % field.cols;
  return [
    field.wrapRow(row + 1) * field.cols + col,
    field.wrapRow(row - 1) * field.cols + col,
    row * field.cols + field.wrapCol(col + 1),
    row * field.cols + field.wrapCol(col - 1),
  ];
}

function toTile(field: Field, index: number): TilePos {
  return { row: Math.floor(index / field.cols), col: index % field.cols };
}

/**
 * Wave search from the monster's main tile (original 0x4668d3). Each wave processes the cells of the previous
 * wave in row-major order, neighbours in the original order; the first pacman marker found ends the search.
 * `markers[cell]` holds the index of a visible pacman occupying the cell, or -1.
 * Distances are kept in a separate array, so long paths cannot collide with marker values as in the original
 * byte grid.
 */
export function findChaseTarget(field: Field, markers: Int8Array, start: TilePos): ChaseTarget | null {
  const dist = new Int16Array(field.rows * field.cols).fill(-1);
  const startIndex = start.row * field.cols + start.col;
  dist[startIndex] = 0;
  let frontier = [startIndex];
  for (let wave = 1; frontier.length > 0; wave++) {
    const next: number[] = [];
    for (const cell of frontier) {
      for (const nb of neighbours(field, cell)) {
        if (markers[nb] >= 0) {
          return { pacmanIndex: markers[nb], firstStep: toTile(field, backtrack(field, dist, nb, wave)) };
        }
        if (dist[nb] === -1 && field.cells[nb] !== Cell.Wall) {
          dist[nb] = wave;
          next.push(nb);
        }
      }
    }
    frontier = next.sort((a, b) => a - b);
  }
  return null;
}

/** Walks back from the target (found in `wave`) to the cell with distance 1, which is the first step. */
function backtrack(field: Field, dist: Int16Array, target: number, wave: number): number {
  let cell = target;
  for (let need = wave - 1; need >= 1; need--) {
    const prev = neighbours(field, cell).find((nb) => dist[nb] === need);
    if (prev === undefined) break;
    cell = prev;
  }
  return cell;
}
