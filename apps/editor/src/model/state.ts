import { BONUS_TYPES, GRID_COLS, GRID_ROWS } from './cells';

export type LevelKind = 'standard' | 'map';

/** Everything the editor edits: the grid and the property controls (texts as typed, checked at save). */
export interface EditorState {
  /** Row-major GRID_ROWS x GRID_COLS editor cell codes. */
  cells: number[];
  /** 0 = no wall tool used yet (written as `z 0`, the game reads it as wall type 1), else 1..6. */
  wallType: number;
  /** Level name without the space that the file has after `j`. */
  name: string;
  aggression: string;
  levelNumber: string;
  kind: LevelKind;
  bonuses: boolean[];
}

/** Longest level name (original shortstring[50] and edit MaxLength). */
export const MAX_NAME_LENGTH = 50;

/** A new level (original ResetLevel). */
export function newLevelState(): EditorState {
  return {
    cells: new Array<number>(GRID_ROWS * GRID_COLS).fill(0),
    wallType: 0,
    name: 'noname',
    aggression: '1',
    levelNumber: '21',
    kind: 'standard',
    bonuses: new Array<boolean>(BONUS_TYPES).fill(false),
  };
}

export function cloneState(state: EditorState): EditorState {
  return { ...state, cells: [...state.cells], bonuses: [...state.bonuses] };
}

/** Compact value that is equal for equal states (for the changed flag). */
export function stateKey(state: EditorState): string {
  return JSON.stringify(state);
}

export const cellIndex = (row: number, col: number): number => row * GRID_COLS + col;
