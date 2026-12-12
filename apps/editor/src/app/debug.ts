import { GRID_COLS, GRID_ROWS, TOOL_COUNT, toolName } from '../model/cells';
import { levelFileBytes, saveProblems } from '../model/writer';
import type { MapPainter } from '../ui/mapPainter';
import type { EditorController } from './controller';

function snapshot(controller: EditorController): unknown {
  const { session } = controller;
  const { state } = session;
  return {
    tool: session.tool,
    toolName: toolName(session.tool),
    fileName: session.fileName,
    dirty: session.dirty,
    canUndo: session.history.canUndo,
    canRedo: session.history.canRedo,
    name: state.name,
    aggression: state.aggression,
    levelNumber: state.levelNumber,
    kind: state.kind,
    bonuses: [...state.bonuses],
    wallType: state.wallType,
    grid: Array.from({ length: GRID_ROWS }, (_, r) => state.cells.slice(r * GRID_COLS, (r + 1) * GRID_COLS).join('')),
    saveProblems: saveProblems(state),
  };
}

/** Bytes as a string with one character per byte (Latin-1) and as base64. */
function encodeBytes(bytes: Uint8Array): { binary: string; base64: string } {
  const binary = Array.from(bytes, (b) => String.fromCharCode(b)).join('');
  return { binary, base64: btoa(binary) };
}

/**
 * Test hooks, installed only with ?debug=1: window.__editor.getState(), setTool(id), paint(row, col, button)
 * with 1-based row and column like the file (button 0 paints, 2 erases), undo(), redo(), serialize() (the file
 * bytes, or the save problems), loadText(text, fileName), mapImage() (the map at 1:1 as a PNG data URL).
 */
export function installDebugApi(controller: EditorController, painter: MapPainter): void {
  const api = {
    getState: () => snapshot(controller),
    setTool: (tool: number) => {
      if (!Number.isInteger(tool) || tool < 0 || tool >= TOOL_COUNT) {
        throw new RangeError(`Tool id must be a whole number 0..${TOOL_COUNT - 1}.`);
      }
      controller.selectTool(tool);
      return snapshot(controller);
    },
    paint: (row: number, col: number, button = 0) => {
      controller.paintCell(row - 1, col - 1, button === 2);
      return snapshot(controller);
    },
    undo: () => {
      controller.undoRedo('undo');
      return snapshot(controller);
    },
    redo: () => {
      controller.undoRedo('redo');
      return snapshot(controller);
    },
    serialize: () => {
      const problems = saveProblems(controller.session.state);
      return problems.length > 0 ? { problems } : encodeBytes(levelFileBytes(controller.session.state));
    },
    loadText: (text: string, fileName = 'debug.lvl') => controller.loadText(text, fileName),
    mapImage: () => painter.canvas.toDataURL('image/png'),
  };
  (window as unknown as { __editor: typeof api }).__editor = api;
}
