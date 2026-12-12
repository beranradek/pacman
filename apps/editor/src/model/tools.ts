import { EditorCell, GRID_COLS, GRID_ROWS, isPacmanCell, isWallTool, toolCell } from './cells';
import { cellIndex, type EditorState } from './state';

/**
 * Applies a tool to the cell at 0-based (row, col) like the original ApplyToolToCell, with one fix: placing a
 * pacman start clears its previous cell (the original only hid it on screen and kept its code).
 * Returns the cells to draw again in the original drawing order; the painted cell is always drawn (last).
 */
export function applyTool(state: EditorState, row: number, col: number, tool: number): number[] {
  if (row < 0 || row >= GRID_ROWS || col < 0 || col >= GRID_COLS) return [];
  const index = cellIndex(row, col);
  const code = toolCell(tool);
  const redraw: number[] = [];
  if (isPacmanCell(code)) {
    const old = state.cells.indexOf(code);
    if (old >= 0 && old !== index) {
      state.cells[old] = EditorCell.Empty;
      redraw.push(old);
    }
  }
  if (isWallTool(tool) && state.wallType !== tool) {
    // One wall type per level: a different wall tool re-skins every wall (original ReskinWalls).
    state.cells.forEach((c, i) => c === EditorCell.Wall && i !== index && redraw.push(i));
    state.wallType = tool;
  }
  state.cells[index] = code;
  redraw.push(index);
  return redraw;
}
