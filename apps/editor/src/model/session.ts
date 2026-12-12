import { Tool } from './cells';
import { History } from './history';
import { cloneState, newLevelState, stateKey, type EditorState } from './state';
import { applyTool } from './tools';

/** File name shown for a level that was not saved yet (original "Nový level"). */
export const NEW_LEVEL_NAME = 'New level';

/**
 * The edited level with its file name, active tool, undo history and changed flag. The level counts as changed
 * when it differs from the last opened or saved state, so an undo back to that state clears the flag.
 */
export class EditorSession {
  state: EditorState = newLevelState();
  tool: number = Tool.Eraser;
  fileName = NEW_LEVEL_NAME;
  readonly history = new History<EditorState>();
  private savedKey = stateKey(this.state);
  private strokeBefore: EditorState | null = null;

  get dirty(): boolean {
    return stateKey(this.state) !== this.savedKey;
  }

  /** New level (original ResetLevel): empty grid, default properties, eraser tool. */
  reset(): void {
    this.load(newLevelState(), NEW_LEVEL_NAME);
    this.tool = Tool.Eraser;
  }

  load(state: EditorState, fileName: string): void {
    this.state = state;
    this.fileName = fileName;
    this.strokeBefore = null;
    this.history.clear();
    this.savedKey = stateKey(state);
  }

  /** Remembers `saved` (the state that was written; the level may have changed while the file was written). */
  markSaved(fileName: string, saved: EditorState = this.state): void {
    this.fileName = fileName;
    this.savedKey = stateKey(saved);
  }

  /** Starts a mouse stroke: everything painted until endStroke is one undo step. */
  beginStroke(): void {
    this.strokeBefore ??= cloneState(this.state);
  }

  endStroke(): void {
    const before = this.strokeBefore;
    this.strokeBefore = null;
    if (before && stateKey(before) !== stateKey(this.state)) this.history.record(before);
  }

  /** Applies the active tool (or the eraser for the right button) to 0-based (row, col); returns cells to draw. */
  paint(row: number, col: number, erase = false): number[] {
    const single = this.strokeBefore === null;
    if (single) this.beginStroke();
    const redraw = applyTool(this.state, row, col, erase ? Tool.Eraser : this.tool);
    if (single) this.endStroke();
    return redraw;
  }

  /** Changes a property; changes with the same merge key in a row (typing) are one undo step. */
  edit(change: (state: EditorState) => void, mergeKey: string | null = null): void {
    const before = cloneState(this.state);
    change(this.state);
    if (stateKey(before) !== stateKey(this.state)) this.history.record(before, mergeKey);
  }

  undo(): boolean {
    return this.restore(this.history.undo(this.state));
  }

  redo(): boolean {
    return this.restore(this.history.redo(this.state));
  }

  private restore(state: EditorState | null): boolean {
    if (!state) return false;
    this.strokeBefore = null;
    this.state = state;
    return true;
  }
}
