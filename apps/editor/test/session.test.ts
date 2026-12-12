import { describe, expect, it } from 'vitest';
import { EditorCell, Tool } from '../src/model/cells';
import { NEW_LEVEL_NAME, EditorSession } from '../src/model/session';
import { cellIndex } from '../src/model/state';

describe('EditorSession', () => {
  it('drags a stroke as one undo step and erases with the right button', () => {
    const session = new EditorSession();
    session.tool = Tool.Pellet;
    session.beginStroke();
    for (let col = 0; col < 5; col++) session.paint(3, col);
    session.endStroke();
    expect(session.state.cells.filter((c) => c === EditorCell.Pellet)).toHaveLength(5);
    session.beginStroke();
    session.paint(3, 1, true);
    session.paint(3, 2, true);
    session.endStroke();
    expect(session.state.cells.filter((c) => c === EditorCell.Pellet)).toHaveLength(3);
    expect(session.undo()).toBe(true);
    expect(session.state.cells.filter((c) => c === EditorCell.Pellet)).toHaveLength(5);
    expect(session.undo()).toBe(true);
    expect(session.state.cells.every((c) => c === EditorCell.Empty)).toBe(true);
    expect(session.undo()).toBe(false);
    expect(session.redo()).toBe(true);
    expect(session.redo()).toBe(true);
    expect(session.state.cells.filter((c) => c === EditorCell.Pellet)).toHaveLength(3);
    expect(session.redo()).toBe(false);
  });

  it('records no undo step for a stroke that changes nothing', () => {
    const session = new EditorSession();
    session.beginStroke();
    session.paint(0, 0, true);
    session.endStroke();
    expect(session.history.canUndo).toBe(false);
    expect(session.dirty).toBe(false);
  });

  it('marks property edits as changes (fix of the original) and merges typing into one undo step', () => {
    const session = new EditorSession();
    for (const name of ['n', 'ne', 'new']) session.edit((s) => (s.name = name), 'name');
    session.edit((s) => (s.bonuses[2] = true));
    expect(session.dirty).toBe(true);
    session.undo();
    expect(session.state.bonuses[2]).toBe(false);
    expect(session.state.name).toBe('new');
    session.undo();
    expect(session.state.name).toBe('noname');
    expect(session.dirty).toBe(false);
  });

  it('a redo is dropped by a new change', () => {
    const session = new EditorSession();
    session.paint(0, 0);
    session.tool = Tool.Pellet;
    session.paint(0, 1);
    session.undo();
    session.paint(0, 2);
    expect(session.redo()).toBe(false);
    expect(session.state.cells[cellIndex(0, 2)]).toBe(EditorCell.Pellet);
  });

  it('is unchanged after a save and after an undo back to the saved state', () => {
    const session = new EditorSession();
    session.tool = Tool.Enemy;
    session.paint(1, 1);
    session.markSaved('my.lvl');
    expect(session.dirty).toBe(false);
    session.paint(1, 2);
    expect(session.dirty).toBe(true);
    session.undo();
    expect(session.dirty).toBe(false);
    expect(session.fileName).toBe('my.lvl');
  });

  it('resets to a new level with the eraser and an empty history', () => {
    const session = new EditorSession();
    session.tool = Tool.Wall1;
    session.paint(0, 0);
    session.reset();
    expect(session.tool).toBe(Tool.Eraser);
    expect(session.fileName).toBe(NEW_LEVEL_NAME);
    expect(session.state.wallType).toBe(0);
    expect(session.history.canUndo).toBe(false);
    expect(session.dirty).toBe(false);
  });

  it('undoes and redoes a wall-type-changing paint (regression)', () => {
    const session = new EditorSession();
    session.tool = Tool.Wall1;
    session.paint(0, 0);
    session.paint(0, 1);
    session.tool = Tool.Wall1 + 3;
    session.paint(9, 19);
    const painted = JSON.stringify(session.state);
    for (let i = 0; i < 2; i++) {
      expect(session.undo()).toBe(true);
      expect(session.state.wallType).toBe(1);
      expect(session.state.cells[cellIndex(9, 19)]).toBe(EditorCell.Empty);
      expect(session.history.canRedo).toBe(true);
      expect(session.redo()).toBe(true);
      expect(JSON.stringify(session.state)).toBe(painted);
      expect(session.history.canRedo).toBe(false);
    }
  });
});
