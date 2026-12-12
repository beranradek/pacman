/**
 * Runs commands so that slow ones (dialogs, files) do not overlap: a slow command that comes while another one
 * runs is dropped. Immediate commands (undo, redo) are synchronous and always run at once; behind the guard
 * they were lost when they came before the previous command's promise had settled.
 */
export class CommandRunner<A extends string> {
  private busy = false;
  private readonly immediate: ReadonlySet<A>;
  private readonly execute: (action: A) => void | Promise<void>;

  constructor(immediate: readonly A[], execute: (action: A) => void | Promise<void>) {
    this.immediate = new Set(immediate);
    this.execute = execute;
  }

  async run(action: A): Promise<void> {
    if (this.immediate.has(action)) {
      void this.execute(action);
      return;
    }
    if (this.busy) return;
    this.busy = true;
    try {
      await this.execute(action);
    } finally {
      this.busy = false;
    }
  }
}
