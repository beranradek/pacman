import { BONUS_TYPES, MAX_COLS, MAX_ROWS } from '@pacman/level-format';

/** The editor grid is always the largest field: 15 rows x 30 columns. */
export const GRID_ROWS = MAX_ROWS;
export const GRID_COLS = MAX_COLS;
export { BONUS_TYPES };

/** Editor cell codes (original Pole[][]): they differ from the game codes, where 3..7 are bonuses. */
export const EditorCell = {
  Empty: 0,
  Wall: 1,
  Pellet: 2,
  /** Start of pacman n (1..4) has code n + 2. */
  Pacman1: 3,
  Pacman4: 6,
  Enemy: 7,
} as const;

/** Code of the start cell of pacman `player` (1..4). */
export const pacmanCell = (player: number): number => EditorCell.Pacman1 + player - 1;

export const isPacmanCell = (code: number): boolean => code >= EditorCell.Pacman1 && code <= EditorCell.Pacman4;

/** Tool ids of the original editor: 0 eraser, 1..6 wall types, 7 pellet, 8..11 pacman 1..4, 12 enemy. */
export const Tool = {
  Eraser: 0,
  Wall1: 1,
  Wall6: 6,
  Pellet: 7,
  Pacman1: 8,
  Pacman4: 11,
  Enemy: 12,
} as const;

export const TOOL_COUNT = 13;

export const isWallTool = (tool: number): boolean => tool >= Tool.Wall1 && tool <= Tool.Wall6;

/** Text of the "Active tool:" label (original `info` label). */
export function toolName(tool: number): string {
  if (isWallTool(tool)) return `Wall ${tool}`;
  if (tool >= Tool.Pacman1 && tool <= Tool.Pacman4) return `Pacman ${tool - Tool.Pacman1 + 1}`;
  if (tool === Tool.Pellet) return 'Pellet';
  if (tool === Tool.Enemy) return 'Enemy';
  return 'Eraser';
}

/** Cell code that a tool writes. */
export function toolCell(tool: number): number {
  if (isWallTool(tool)) return EditorCell.Wall;
  if (tool === Tool.Pellet) return EditorCell.Pellet;
  if (tool >= Tool.Pacman1 && tool <= Tool.Pacman4) return tool - 5;
  if (tool === Tool.Enemy) return EditorCell.Enemy;
  return EditorCell.Empty;
}
