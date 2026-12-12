import type { EditorImages } from '../assets';
import { EditorCell, GRID_COLS, GRID_ROWS } from '../model/cells';
import type { EditorState } from '../model/state';

/** Cell pitch of the map: 25 px interior plus the 1 px white grid line. */
export const CELL = 26;
/** Original paint box Ed: 780 x 390. */
export const MAP_WIDTH = GRID_COLS * CELL;
export const MAP_HEIGHT = GRID_ROWS * CELL;

/**
 * Draws the map like the original paint box at 1:1: DrawGrid (black, white lines between the cells), then opaque
 * tiles at (col*26+1, row*26+1). Single cells are drawn over the existing picture (original DrawTile), so the
 * 27 x 27 pacman pictures keep covering one pixel of the next cell until that cell is drawn again.
 */
export class MapPainter {
  readonly canvas = document.createElement('canvas');
  private readonly ctx: CanvasRenderingContext2D;
  private readonly images: EditorImages;

  constructor(images: EditorImages) {
    this.images = images;
    this.canvas.width = MAP_WIDTH;
    this.canvas.height = MAP_HEIGHT;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context is not available.');
    this.ctx = ctx;
  }

  /** Whole map from the data (original RedrawAll(15, 30)). */
  redrawAll(state: EditorState): void {
    this.drawGrid();
    state.cells.forEach((_, i) => this.drawCell(state, i));
  }

  drawCells(state: EditorState, indices: readonly number[]): void {
    for (const i of indices) this.drawCell(state, i);
  }

  private drawGrid(): void {
    const ctx = this.ctx;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, MAP_WIDTH, MAP_HEIGHT);
    ctx.fillStyle = '#fff';
    for (let col = 1; col < GRID_COLS; col++) ctx.fillRect(col * CELL, 0, 1, MAP_HEIGHT);
    for (let row = 1; row < GRID_ROWS; row++) ctx.fillRect(0, row * CELL, MAP_WIDTH, 1);
  }

  private drawCell(state: EditorState, index: number): void {
    const x = (index % GRID_COLS) * CELL + 1;
    const y = Math.floor(index / GRID_COLS) * CELL + 1;
    this.ctx.drawImage(this.tile(state, state.cells[index]), x, y);
  }

  private tile(state: EditorState, code: number): HTMLImageElement {
    const { walls, ball, pacmen, enemy, background } = this.images;
    if (code === EditorCell.Wall) return walls[Math.max(1, state.wallType) - 1];
    if (code === EditorCell.Pellet) return ball;
    if (code >= EditorCell.Pacman1 && code <= EditorCell.Pacman4) return pacmen[code - EditorCell.Pacman1];
    if (code === EditorCell.Enemy) return enemy;
    return background;
  }
}
