import { describe, expect, it } from 'vitest';
import { EditorCell, Tool, toolName } from '../src/model/cells';
import { cellIndex, newLevelState } from '../src/model/state';
import { applyTool } from '../src/model/tools';

describe('applyTool', () => {
  it('paints walls, pellets and enemies and erases any cell', () => {
    const state = newLevelState();
    expect(applyTool(state, 0, 0, Tool.Wall1 + 2)).toEqual([0]);
    expect(applyTool(state, 0, 1, Tool.Pellet)).toEqual([1]);
    expect(applyTool(state, 0, 2, Tool.Enemy)).toEqual([2]);
    expect(applyTool(state, 0, 3, Tool.Enemy)).toEqual([3]);
    expect(state.cells.slice(0, 4)).toEqual([EditorCell.Wall, EditorCell.Pellet, EditorCell.Enemy, EditorCell.Enemy]);
    expect(state.wallType).toBe(3);
    expect(applyTool(state, 0, 2, Tool.Eraser)).toEqual([2]);
    expect(state.cells[2]).toBe(EditorCell.Empty);
  });

  it('always draws the painted cell again, like the original DrawTile after each click', () => {
    const state = newLevelState();
    applyTool(state, 1, 1, Tool.Pellet);
    expect(applyTool(state, 1, 1, Tool.Pellet)).toEqual([cellIndex(1, 1)]);
  });

  it('switches the wall type of the whole level and re-draws every wall', () => {
    const state = newLevelState();
    applyTool(state, 0, 0, Tool.Wall1);
    applyTool(state, 2, 5, Tool.Wall1);
    expect(applyTool(state, 1, 1, Tool.Wall6)).toEqual([cellIndex(0, 0), cellIndex(2, 5), cellIndex(1, 1)]);
    expect(state.wallType).toBe(6);
    expect(applyTool(state, 0, 0, Tool.Wall1 + 1)).toEqual([cellIndex(1, 1), cellIndex(2, 5), cellIndex(0, 0)]);
  });

  it('keeps one start per pacman: placing it again clears the old cell (fix of the original)', () => {
    const state = newLevelState();
    applyTool(state, 2, 1, Tool.Pacman1);
    const redraw = applyTool(state, 4, 5, Tool.Pacman1);
    expect(redraw).toEqual([cellIndex(2, 1), cellIndex(4, 5)]);
    expect(state.cells[cellIndex(2, 1)]).toBe(EditorCell.Empty);
    expect(state.cells.filter((c) => c === EditorCell.Pacman1)).toHaveLength(1);
    applyTool(state, 4, 6, Tool.Pacman4);
    expect(state.cells[cellIndex(4, 6)]).toBe(EditorCell.Pacman4);
  });

  it('overwrites a pacman start with another tool', () => {
    const state = newLevelState();
    applyTool(state, 0, 0, Tool.Pacman1 + 1);
    applyTool(state, 0, 0, Tool.Enemy);
    expect(state.cells[0]).toBe(EditorCell.Enemy);
  });

  it('ignores cells outside the 15 x 30 grid', () => {
    const state = newLevelState();
    expect(applyTool(state, 15, 0, Tool.Pellet)).toEqual([]);
    expect(applyTool(state, 0, 30, Tool.Pellet)).toEqual([]);
    expect(applyTool(state, -1, 0, Tool.Pellet)).toEqual([]);
  });

  it('names the tools like the "Active tool" label', () => {
    expect([Tool.Eraser, Tool.Wall1, Tool.Pellet, Tool.Pacman4, Tool.Enemy].map(toolName)).toEqual([
      'Eraser',
      'Wall 1',
      'Pellet',
      'Pacman 4',
      'Enemy',
    ]);
  });
});
