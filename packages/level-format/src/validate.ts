import { BONUS_TYPES, Cell, MAX_AGGRESSION, MAX_COLS, MAX_ROWS, PLAYER_STARTS, WALL_TYPES } from './constants';
import { unencodableCharacters } from './encoding';
import type { LevelData, TilePos } from './level';

const inField = (t: TilePos, level: LevelData): boolean =>
  Number.isInteger(t.row) && Number.isInteger(t.col) && t.row >= 0 && t.row < level.rows && t.col >= 0 && t.col < level.cols;

/**
 * Problems that make a level unusable or unsavable (empty when it is valid). Covers the rules of the parser plus
 * checks an editor needs: start tiles on walls, no pellets, characters that Windows-1250 cannot store.
 */
export function validateLevel(level: LevelData): string[] {
  const problems: string[] = [];
  const { rows, cols } = level;
  if (!(rows >= 1 && rows <= MAX_ROWS && cols >= 1 && cols <= MAX_COLS)) {
    problems.push(`Field size must be 1..${MAX_ROWS} x 1..${MAX_COLS}.`);
  }
  if (level.cells.length !== rows * cols) problems.push(`The plan must have ${rows * cols} cells.`);
  if (level.cells.some((c) => c !== Cell.Empty && c !== Cell.Wall && c !== Cell.Pellet)) {
    problems.push('Plan cells must be 0 (empty), 1 (wall) or 2 (pellet).');
  }
  if (!level.cells.includes(Cell.Pellet)) problems.push('The level needs at least one pellet.');
  if (level.playerStarts.length !== PLAYER_STARTS) problems.push(`Start tiles of all ${PLAYER_STARTS} players are required.`);
  const starts = [
    ...level.playerStarts.map((t, i) => ({ t, what: `Player ${i + 1}` })),
    ...level.monsterStarts.map((t, i) => ({ t, what: `Monster ${i + 1}` })),
  ];
  for (const { t, what } of starts) {
    if (!inField(t, level)) problems.push(`${what} starts outside the field.`);
    else if (level.cells[t.row * cols + t.col] === Cell.Wall) problems.push(`${what} starts on a wall.`);
  }
  if (!Number.isInteger(level.aggression) || level.aggression < 1 || level.aggression > MAX_AGGRESSION) {
    problems.push(`Aggression must be 1..${MAX_AGGRESSION}.`);
  }
  // 0 is what the original editor writes before any wall tool was used; the game reads it as wall type 1.
  if (!Number.isInteger(level.wallType) || level.wallType < 0 || level.wallType > WALL_TYPES) {
    problems.push(`Wall type must be 0..${WALL_TYPES}.`);
  }
  if (level.bonusEnabled.length !== BONUS_TYPES) problems.push(`${BONUS_TYPES} bonus flags are required.`);
  if (!Number.isInteger(level.signature) || level.signature < 0) problems.push('Signature must be 0 (custom map) or a level number.');
  const bad = unencodableCharacters(level.name);
  if (bad.length > 0) problems.push(`The name contains characters that cannot be saved: ${bad.join(' ')}`);
  if (/[\r\n]/.test(level.name)) problems.push('The name must be on one line.');
  return problems;
}
