import { BONUS_TYPES, PLAYER_STARTS, WALL_TYPES } from '@pacman/level-format';
import { EditorCell, GRID_COLS, GRID_ROWS, pacmanCell } from './cells';
import { MAX_NAME_LENGTH, cellIndex, newLevelState, type EditorState } from './state';

export class LevelReadError extends Error {
  constructor(lineNo: number, message: string) {
    super(`Line ${lineNo}: ${message}`);
    this.name = 'LevelReadError';
  }
}

function integers(rest: string, count: number, lineNo: number): number[] {
  const parts = rest.trim().split(/\s+/).filter((p) => p.length > 0);
  if (parts.length < count) throw new LevelReadError(lineNo, `${count} numbers expected.`);
  return parts.slice(0, count).map((p) => {
    if (!/^-?\d+$/.test(p)) throw new LevelReadError(lineNo, `"${p}" is not a number.`);
    return Number(p);
  });
}

function gridCell(values: number[], lineNo: number): number {
  const [row, col] = values;
  if (row < 1 || row > GRID_ROWS || col < 1 || col > GRID_COLS) throw new LevelReadError(lineNo, 'coordinates out of the grid.');
  return cellIndex(row - 1, col - 1);
}

/**
 * Reads a level file into the editor like the original ReadLevel: lines are dispatched by their first (lower-case)
 * letter, other lines are skipped, missing lines keep the new-level values. Pacman starts become codes 3..6 and
 * enemies code 7 in the grid. Unlike the original, a broken file changes nothing (the caller keeps its level):
 * coordinates outside the grid, plan rows before the size line or with too few numbers, plan values other than
 * 0..2 and a wall type outside 0..6 throw LevelReadError.
 */
export function readEditorLevel(text: string): EditorState {
  const state = newLevelState();
  let cols = 0;
  let planRow = 0;
  let players = 0;
  let enemyCountRead = false;
  text.split(/\r\n|\r|\n/).forEach((line, index) => {
    const lineNo = index + 1;
    const rest = line.slice(1);
    switch (line.charAt(0)) {
      case 's': {
        const [signature] = integers(rest, 1, lineNo);
        state.kind = signature === 0 ? 'map' : 'standard';
        if (signature !== 0) state.levelNumber = String(signature);
        break;
      }
      case 'j':
        state.name = line.slice(2, 2 + MAX_NAME_LENGTH);
        break;
      case 'r': {
        const [rows, c] = integers(rest, 2, lineNo);
        if (rows < 1 || rows > GRID_ROWS || c < 1 || c > GRID_COLS) throw new LevelReadError(lineNo, 'field size out of range.');
        cols = c;
        break;
      }
      case 'p': {
        if (cols === 0) throw new LevelReadError(lineNo, 'plan row before the size line.');
        if (planRow >= GRID_ROWS) throw new LevelReadError(lineNo, 'too many plan rows.');
        const values = integers(rest, cols, lineNo);
        if (values.some((v) => v < EditorCell.Empty || v > EditorCell.Pellet)) {
          throw new LevelReadError(lineNo, 'plan values must be 0, 1 or 2.');
        }
        values.forEach((v, col) => (state.cells[cellIndex(planRow, col)] = v));
        planRow++;
        break;
      }
      case 'h':
        players++;
        if (players <= PLAYER_STARTS) state.cells[gridCell(integers(rest, 2, lineNo), lineNo)] = pacmanCell(players);
        break;
      case 'n':
        if (!enemyCountRead) {
          integers(rest, 1, lineNo);
          enemyCountRead = true;
        } else {
          state.cells[gridCell(integers(rest, 2, lineNo), lineNo)] = EditorCell.Enemy;
        }
        break;
      case 'a':
        state.aggression = String(integers(rest, 1, lineNo)[0]);
        break;
      case 'z': {
        const [wallType] = integers(rest, 1, lineNo);
        if (wallType < 0 || wallType > WALL_TYPES) throw new LevelReadError(lineNo, `wall type must be 0..${WALL_TYPES}.`);
        state.wallType = wallType;
        break;
      }
      case 'b':
        state.bonuses = integers(rest, BONUS_TYPES, lineNo).map((v) => v !== 0);
        break;
      default:
        break;
    }
  });
  return state;
}
