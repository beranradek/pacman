import { describe, expect, it } from 'vitest';
import { CommandRunner } from '../src/app/commands';

type Action = 'save' | 'undo' | 'redo';

describe('CommandRunner', () => {
  it('runs undo and redo at once, also right after another command in the same task (regression)', () => {
    const done: Action[] = [];
    const runner = new CommandRunner<Action>(['undo', 'redo'], (a) => void done.push(a));
    void runner.run('undo');
    void runner.run('redo');
    void runner.run('undo');
    expect(done).toEqual(['undo', 'redo', 'undo']);
  });

  it('drops a slow command while another one runs, but not undo / redo', async () => {
    const done: Action[] = [];
    let finish = (): void => undefined;
    const runner = new CommandRunner<Action>(['undo', 'redo'], (a) => {
      done.push(a);
      return a === 'save' ? new Promise<void>((resolve) => (finish = resolve)) : undefined;
    });
    const first = runner.run('save');
    void runner.run('save');
    void runner.run('redo');
    finish();
    await first;
    void runner.run('save');
    expect(done).toEqual(['save', 'redo', 'save']);
  });
});
