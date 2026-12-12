import type { LevelData, TilePos } from '@pacman/level-format';
import { Cell, TILE } from './constants';

/** The playing field: a toroidal grid of cell codes. Pixel coordinates are relative to the field's top-left corner. */
export class Field {
  readonly rows: number;
  readonly cols: number;
  readonly cells: Uint8Array;

  constructor(rows: number, cols: number, cells: ArrayLike<number>) {
    this.rows = rows;
    this.cols = cols;
    this.cells = Uint8Array.from(cells);
  }

  static fromLevel(level: LevelData): Field {
    return new Field(level.rows, level.cols, level.cells);
  }

  get(row: number, col: number): number {
    return this.cells[row * this.cols + col];
  }

  set(row: number, col: number, code: number): void {
    this.cells[row * this.cols + col] = code;
  }

  isWall(row: number, col: number): boolean {
    return this.get(row, col) === Cell.Wall;
  }

  wrapRow(row: number): number {
    return row < 0 ? this.rows - 1 : row >= this.rows ? 0 : row;
  }

  wrapCol(col: number): number {
    return col < 0 ? this.cols - 1 : col >= this.cols ? 0 : col;
  }

  /** Largest top-left x / y of a sprite box (the last column / row). */
  get maxX(): number {
    return (this.cols - 1) * TILE;
  }

  get maxY(): number {
    return (this.rows - 1) * TILE;
  }

  count(code: number): number {
    return this.cells.reduce((n, c) => (c === code ? n + 1 : n), 0);
  }

  /** First cell with the given code in row-major order. */
  find(code: number): TilePos | null {
    const index = this.cells.indexOf(code);
    return index < 0 ? null : { row: Math.floor(index / this.cols), col: index % this.cols };
  }
}
