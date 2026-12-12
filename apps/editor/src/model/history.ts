/** Most undo steps kept. */
export const HISTORY_LIMIT = 500;

/**
 * Undo / redo stacks of whole states. Steps recorded with the same merge key one after another (typing in one
 * field) form one undo step.
 */
export class History<T> {
  private undoStack: T[] = [];
  private redoStack: T[] = [];
  private lastMergeKey: string | null = null;

  get canUndo(): boolean {
    return this.undoStack.length > 0;
  }

  get canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  /** Records the state before a change. */
  record(before: T, mergeKey: string | null = null): void {
    this.redoStack = [];
    if (mergeKey !== null && mergeKey === this.lastMergeKey) return;
    this.lastMergeKey = mergeKey;
    this.undoStack.push(before);
    if (this.undoStack.length > HISTORY_LIMIT) this.undoStack.shift();
  }

  /** Ends a run of merged steps (e.g. the edit lost the focus). */
  breakMerge(): void {
    this.lastMergeKey = null;
  }

  undo(current: T): T | null {
    const previous = this.undoStack.pop();
    if (previous === undefined) return null;
    this.redoStack.push(current);
    this.lastMergeKey = null;
    return previous;
  }

  redo(current: T): T | null {
    const next = this.redoStack.pop();
    if (next === undefined) return null;
    this.undoStack.push(current);
    this.lastMergeKey = null;
    return next;
  }

  clear(): void {
    this.undoStack = [];
    this.redoStack = [];
    this.lastMergeKey = null;
  }
}
