import { LEVEL_INDEX, SAMPLE_MAPS, fetchAsset, levelPath } from '@pacman/assets';
import { decodeLevelBytes, parseLevelIndex } from '@pacman/level-format';
import { isModalOpen } from '@pacman/ui-classic';
import { Tool, toolName } from '../model/cells';
import { readEditorLevel } from '../model/reader';
import { EditorSession } from '../model/session';
import { cloneState, type EditorState } from '../model/state';
import { levelFileBytes, saveProblems } from '../model/writer';
import { askSaveChanges, showAboutDialog, showBundledLevelsDialog, showError, showWarning, type BundledLevel } from '../ui/dialogs';
import { canSaveToFiles, downloadFile, pickLevelFile, pickSaveFile, writeFile } from '../ui/files';
import type { EditorForm, SpinEdit } from '../ui/form';
import { CELL, MAP_HEIGHT, MAP_WIDTH, type MapPainter } from '../ui/mapPainter';
import type { Presenter } from '../ui/presenter';
import { CommandRunner } from './commands';

export type EditorAction = 'new' | 'open' | 'openBundled' | 'save' | 'saveAs' | 'exit' | 'undo' | 'redo' | 'about';

const LOAD_ERROR = 'Error while loading the file!';
const SAVE_ERROR = 'Error while saving the file!';

/** Save as suggestion: the current file name, with the .lvl extension the original dialog added. */
function suggestedFileName(fileName: string): string {
  return /\.lvl$/i.test(fileName) ? fileName : `${fileName}.lvl`;
}

const errorText = (error: unknown): string => (error instanceof Error ? error.message : String(error));

/** Connects the editing session with the form, the map and the file operations (original TEditor handlers). */
export class EditorController {
  readonly session = new EditorSession();
  private readonly form: EditorForm;
  private readonly painter: MapPainter;
  private readonly presenter: Presenter;
  /** File the level was opened from or saved to (File System Access API), for Save. */
  private handle: FileSystemFileHandle | null = null;
  private readonly commands = new CommandRunner<EditorAction>(['undo', 'redo'], (action) =>
    action === 'undo' || action === 'redo' ? void this.undoRedo(action) : this.perform(action),
  );
  private strokeErases: boolean | null = null;
  private bundled: BundledLevel[] | null = null;

  constructor(form: EditorForm, painter: MapPainter, presenter: Presenter, map: HTMLCanvasElement) {
    this.form = form;
    this.painter = painter;
    this.presenter = presenter;
    this.bindMap(map);
    this.bindProperties();
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('beforeunload', (e) => {
      if (this.session.dirty) e.preventDefault();
    });
    this.selectTool(Tool.Eraser);
    this.showLevel();
  }

  selectTool(tool: number): void {
    this.session.tool = tool;
    this.form.info.textContent = toolName(tool);
  }

  /** Runs a menu, toolbar or shortcut command (see CommandRunner). */
  run(action: EditorAction): Promise<void> {
    return this.commands.run(action);
  }

  /** Applies the active tool (or the eraser) to a 0-based cell and draws the changed cells. */
  paintCell(row: number, col: number, erase: boolean): void {
    this.painter.drawCells(this.session.state, this.session.paint(row, col, erase));
    this.presenter.invalidate();
    this.updateTitle();
  }

  /** Opens level file text (debug API) as if it was read from a file; returns the read error or null. */
  loadText(text: string, fileName: string): string | null {
    return this.loadLevel(text, fileName, null);
  }

  private async perform(action: Exclude<EditorAction, 'undo' | 'redo'>): Promise<void> {
    switch (action) {
      case 'new':
      case 'exit':
        // In the browser Exit closes the level: the window cannot close itself.
        if (await this.confirmDiscard()) this.newLevel();
        break;
      case 'open':
        if (await this.confirmDiscard()) await this.openFile();
        break;
      case 'openBundled':
        if (await this.confirmDiscard()) await this.openBundled();
        break;
      case 'save':
        await this.save();
        break;
      case 'saveAs':
        await this.saveAs();
        break;
      case 'about':
        await showAboutDialog();
        break;
    }
  }

  /** Undo or redo; ignored during a mouse stroke (the stroke is one step that is not recorded yet). */
  undoRedo(action: 'undo' | 'redo'): boolean {
    if (this.strokeErases !== null) return false;
    const done = action === 'undo' ? this.session.undo() : this.session.redo();
    if (done) this.showLevel();
    return done;
  }

  private newLevel(): void {
    this.session.reset();
    this.handle = null;
    this.selectTool(Tool.Eraser);
    this.showLevel();
  }

  /** Unsaved changes prompt of New, Open and Exit; false = keep the current level. */
  private async confirmDiscard(): Promise<boolean> {
    if (!this.session.dirty) return true;
    const answer = await askSaveChanges(this.session.fileName);
    if (answer === 'yes') return this.save();
    return answer === 'no';
  }

  private async openFile(): Promise<void> {
    try {
      const file = await pickLevelFile();
      const failure = file && this.loadLevel(decodeLevelBytes(file.bytes), file.name, file.handle);
      if (failure) await showError(`${LOAD_ERROR}\n${failure}`);
    } catch (error) {
      console.error(error);
      await showError(`${LOAD_ERROR}\n${errorText(error)}`);
    }
  }

  private async openBundled(): Promise<void> {
    try {
      const choice = await showBundledLevelsDialog(await this.bundledLevels());
      const failure = choice && this.loadLevel(decodeLevelBytes(await fetchAsset(levelPath(choice.fileName))), choice.fileName, null);
      if (failure) await showError(`${LOAD_ERROR}\n${failure}`);
    } catch (error) {
      console.error(error);
      await showError(`${LOAD_ERROR}\n${errorText(error)}`);
    }
  }

  /** Standard levels in plevel.ini order and the sample maps, with their names. */
  private async bundledLevels(): Promise<BundledLevel[]> {
    if (this.bundled) return this.bundled;
    const index = parseLevelIndex(decodeLevelBytes(await fetchAsset(LEVEL_INDEX)));
    const samples = SAMPLE_MAPS.map((path) => path.slice(path.lastIndexOf('/') + 1));
    const names = await Promise.all(
      [...index, ...samples].map(async (fileName) => {
        try {
          return readEditorLevel(decodeLevelBytes(await fetchAsset(levelPath(fileName)))).name;
        } catch (error) {
          return `${fileName} - ${errorText(error)}`;
        }
      }),
    );
    this.bundled = [
      ...index.map((fileName, i) => ({ fileName, caption: `${i + 1}. ${names[i]}` })),
      ...samples.map((fileName, i) => ({ fileName, caption: `Map: ${names[index.length + i]}` })),
    ];
    return this.bundled;
  }

  /** Original ReadLevel; a broken file changes nothing and its error text is returned. */
  private loadLevel(text: string, fileName: string, handle: FileSystemFileHandle | null): string | null {
    let state: EditorState;
    try {
      state = readEditorLevel(text);
    } catch (error) {
      return errorText(error);
    }
    this.session.load(state, fileName);
    this.handle = handle;
    this.showLevel();
    return null;
  }

  private async save(): Promise<boolean> {
    if (!this.handle) return this.saveAs();
    if (!(await this.checkSavable())) return false;
    return this.writeTo(this.handle);
  }

  private async saveAs(): Promise<boolean> {
    if (!(await this.checkSavable())) return false;
    const name = suggestedFileName(this.session.fileName);
    if (!canSaveToFiles()) {
      const saved = cloneState(this.session.state);
      downloadFile(name, levelFileBytes(saved));
      this.session.markSaved(name, saved);
      this.updateTitle();
      return true;
    }
    let handle: FileSystemFileHandle | null;
    try {
      handle = await pickSaveFile(name);
    } catch (error) {
      console.error(error);
      await showError(SAVE_ERROR);
      return false;
    }
    if (!handle || !(await this.writeTo(handle))) return false;
    this.handle = handle;
    return true;
  }

  /** Save validation: the original checks plus everything the game needs to load the file. */
  private async checkSavable(): Promise<boolean> {
    const problems = saveProblems(this.session.state);
    if (problems.length === 0) return true;
    await showWarning(problems.join('\n'));
    return false;
  }

  private async writeTo(handle: FileSystemFileHandle): Promise<boolean> {
    const saved = cloneState(this.session.state);
    try {
      await writeFile(handle, levelFileBytes(saved));
    } catch (error) {
      console.error(error);
      await showError(`${SAVE_ERROR}\n${errorText(error)}`);
      return false;
    }
    this.session.markSaved(handle.name, saved);
    this.updateTitle();
    return true;
  }

  /** Shows the whole level: properties, map (original RedrawAll) and window title. */
  private showLevel(): void {
    const { state } = this.session;
    const { form } = this;
    form.name.value = state.name;
    form.aggression.edit.value = state.aggression;
    form.levelNumber.edit.value = state.levelNumber;
    form.kindStandard.checked = state.kind === 'standard';
    form.kindMap.checked = state.kind === 'map';
    form.bonuses.forEach((box, i) => (box.checked = state.bonuses[i]));
    this.painter.redrawAll(state);
    this.presenter.invalidate();
    this.updateTitle();
  }

  private updateTitle(): void {
    document.title = `Pacman Editor - ${this.session.fileName}${this.session.dirty ? ' *' : ''}`;
  }

  private bindMap(map: HTMLCanvasElement): void {
    map.addEventListener('contextmenu', (e) => e.preventDefault());
    map.addEventListener('pointerdown', (e) => {
      if ((e.button !== 0 && e.button !== 2) || this.strokeErases !== null || isModalOpen()) return;
      e.preventDefault();
      (document.activeElement as HTMLElement | null)?.blur();
      try {
        // Drag painting goes on outside the map. Capture fails for a pointer that is already gone.
        map.setPointerCapture(e.pointerId);
      } catch {
        // Painting still works while the pointer is over the map.
      }
      this.strokeErases = e.button === 2;
      this.session.beginStroke();
      this.paintAt(e);
    });
    map.addEventListener('pointermove', (e) => {
      if (this.strokeErases === null) return;
      const coalesced = e.getCoalescedEvents?.() ?? [];
      for (const event of coalesced.length > 0 ? coalesced : [e]) this.paintAt(event);
    });
    const end = (e: PointerEvent): void => {
      if (this.strokeErases === null || (e.type === 'pointerup' && e.button !== (this.strokeErases ? 2 : 0))) return;
      this.strokeErases = null;
      this.session.endStroke();
      this.updateTitle();
    };
    map.addEventListener('pointerup', end);
    map.addEventListener('pointercancel', end);
  }

  /** Original EdMouseDown / EdMouseMove: map pixels 1..779 x 1..389, cell = (pixel - 1) div 26. */
  private paintAt(e: PointerEvent): void {
    const { x, y } = this.presenter.mapPoint(e.clientX, e.clientY);
    if (x <= 0 || x >= MAP_WIDTH || y <= 0 || y >= MAP_HEIGHT) return;
    this.paintCell(Math.floor((y - 1) / CELL), Math.floor((x - 1) / CELL), this.strokeErases === true);
  }

  private editProperty(change: (state: EditorState) => void, mergeKey: string | null = null): void {
    this.session.edit(change, mergeKey);
    this.updateTitle();
  }

  private bindProperties(): void {
    const { form } = this;
    form.name.addEventListener('input', () => this.editProperty((s) => (s.name = form.name.value), 'name'));
    this.bindSpin(form.aggression, (s, v) => (s.aggression = v), 'aggression');
    this.bindSpin(form.levelNumber, (s, v) => (s.levelNumber = v), 'levelNumber');
    form.kindStandard.addEventListener('change', () => this.editProperty((s) => (s.kind = 'standard')));
    form.kindMap.addEventListener('change', () => this.editProperty((s) => (s.kind = 'map')));
    form.bonuses.forEach((box, i) => box.addEventListener('change', () => this.editProperty((s) => (s.bonuses[i] = box.checked))));
    for (const edit of [form.name, form.aggression.edit, form.levelNumber.edit]) {
      edit.addEventListener('blur', () => this.session.history.breakMerge());
    }
  }

  /** Edit with up-down buttons (TMaskEdit + TUpDown): digits only, the buttons and arrow keys step in min..max. */
  private bindSpin(spin: SpinEdit, set: (state: EditorState, value: string) => void, key: string): void {
    const { edit } = spin;
    const commit = (): void => this.editProperty((s) => set(s, edit.value), key);
    const step = (delta: number): void => {
      const value = Number.parseInt(edit.value, 10);
      edit.value = String(Number.isNaN(value) ? spin.min : Math.min(spin.max, Math.max(spin.min, value + delta)));
      commit();
    };
    edit.addEventListener('input', () => {
      const digits = edit.value.replace(/\D/g, '');
      if (digits !== edit.value) edit.value = digits;
      commit();
    });
    edit.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      step(e.key === 'ArrowUp' ? 1 : -1);
    });
    spin.up.addEventListener('click', () => step(1));
    spin.down.addEventListener('click', () => step(-1));
  }

  /** Menu shortcuts. Chrome keeps Ctrl+N for itself, so New also has Alt+N. */
  private onKeyDown(e: KeyboardEvent): void {
    if (isModalOpen()) return;
    const ctrl = e.ctrlKey || e.metaKey;
    const key = e.key.toLowerCase();
    let action: EditorAction | null = null;
    if (ctrl && !e.altKey) {
      const ctrlActions: Record<string, EditorAction> = {
        n: 'new',
        o: 'open',
        s: e.shiftKey ? 'saveAs' : 'save',
        z: e.shiftKey ? 'redo' : 'undo',
        y: 'redo',
      };
      action = ctrlActions[key] ?? null;
    } else if (e.altKey && !ctrl) {
      action = e.code === 'KeyN' ? 'new' : e.code === 'KeyK' ? 'exit' : null;
    }
    if (!action) return;
    e.preventDefault();
    void this.run(action);
  }
}
