import {
  LevelParseError,
  MAX_AGGRESSION,
  encodeLevelText,
  parseLevel,
  serializeEditorLevel,
  unencodableCharacters,
  validateLevel,
  type LevelData,
  type TilePos,
} from '@pacman/level-format';
import { EditorCell, GRID_COLS, isPacmanCell, pacmanCell } from './cells';
import type { EditorState } from './state';

/** Highest standard level number the original writer accepted. */
export const MAX_LEVEL_NUMBER = 100;

/** Original save warning (translated). */
export const CANNOT_SAVE_MESSAGE =
  'The file cannot be saved: there is no pellet in the level, or the positions of all four pacmen are not set!';

/** Size on save: the last row and column with any used cell (the box always starts at row 1, column 1). */
export function boundingBox(cells: readonly number[]): { rows: number; cols: number } {
  let rows = 0;
  let cols = 0;
  cells.forEach((code, i) => {
    if (code === EditorCell.Empty) return;
    rows = Math.max(rows, Math.floor(i / GRID_COLS) + 1);
    cols = Math.max(cols, (i % GRID_COLS) + 1);
  });
  return { rows, cols };
}

const whole = (text: string): number | null => (/^\d+$/.test(text.trim()) ? Number(text.trim()) : null);

const tileOf = (index: number): TilePos => ({ row: Math.floor(index / GRID_COLS), col: index % GRID_COLS });

/** The level as the game data (call only when saveProblems is empty). */
export function toLevelData(state: EditorState): LevelData {
  const { rows, cols } = boundingBox(state.cells);
  const cells: number[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const code = state.cells[r * GRID_COLS + c];
      // Start cells of pacmen and enemies are written as empty.
      cells.push(code <= EditorCell.Pellet ? code : EditorCell.Empty);
    }
  }
  const monsterStarts: TilePos[] = [];
  state.cells.forEach((code, i) => code === EditorCell.Enemy && monsterStarts.push(tileOf(i)));
  return {
    signature: state.kind === 'map' ? 0 : (whole(state.levelNumber) ?? 0),
    name: ` ${state.name}`,
    rows,
    cols,
    cells,
    playerStarts: [1, 2, 3, 4].map((player) => tileOf(state.cells.indexOf(pacmanCell(player)))),
    monsterStarts,
    aggression: whole(state.aggression) ?? 0,
    wallType: state.wallType,
    bonusEnabled: [...state.bonuses],
  };
}

/** The file text exactly as the original editor wrote it. */
export function levelFileText(state: EditorState): string {
  return serializeEditorLevel(toLevelData(state));
}

/**
 * Reasons why the level cannot be saved (empty when it can). The original checks (all four pacmen, at least one
 * pellet) come first; then the checks the original skipped or "fixed" silently while writing (aggression,
 * standard level number, name characters); then a load test with the game's own parser, so every saved file
 * opens in the game.
 */
export function saveProblems(state: EditorState): string[] {
  const pacmen = state.cells.filter(isPacmanCell).length;
  const problems: string[] = [];
  if (pacmen < 4 || !state.cells.includes(EditorCell.Pellet)) problems.push(CANNOT_SAVE_MESSAGE);
  const aggression = whole(state.aggression);
  if (aggression === null || aggression < 1 || aggression > MAX_AGGRESSION) {
    problems.push(`Enemy aggression must be a whole number from 1 to ${MAX_AGGRESSION}.`);
  }
  const number = whole(state.levelNumber);
  if (state.kind === 'standard' && (number === null || number < 1 || number > MAX_LEVEL_NUMBER)) {
    problems.push(`Standard level number must be a whole number from 1 to ${MAX_LEVEL_NUMBER}.`);
  }
  const bad = unencodableCharacters(state.name);
  if (bad.length > 0) problems.push(`The level name contains characters that cannot be saved: ${bad.join(' ')}`);
  if (problems.length > 0) return problems;
  return gameLoadProblems(state);
}

function gameLoadProblems(state: EditorState): string[] {
  const level = toLevelData(state);
  const problems = validateLevel(level);
  try {
    parseLevel(levelFileText(state));
  } catch (error) {
    problems.push(error instanceof LevelParseError ? error.message : String(error));
  }
  return problems;
}

/** File bytes (Windows-1250) of a level without save problems. */
export function levelFileBytes(state: EditorState): Uint8Array {
  return encodeLevelText(levelFileText(state));
}
