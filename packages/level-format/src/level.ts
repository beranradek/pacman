import { BONUS_TYPES, Cell, MAX_AGGRESSION, MAX_COLS, MAX_ROWS, PLAYER_STARTS, WALL_TYPES } from './constants';

export interface TilePos {
  row: number;
  col: number;
}

/** Parsed level file. Rows and columns are 0-based here (the file uses 1-based coordinates). */
export interface LevelData {
  /** `s` line: number of a standard level, 0 for a custom map. */
  signature: number;
  /** `j` line: name exactly as written after the letter, including the leading space. */
  name: string;
  rows: number;
  cols: number;
  /** Row-major cell codes (0 empty, 1 wall, 2 pellet). */
  cells: number[];
  playerStarts: TilePos[];
  monsterStarts: TilePos[];
  aggression: number;
  wallType: number;
  bonusEnabled: boolean[];
}

export class LevelParseError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'LevelParseError';
  }
}

function parseInts(rest: string, lineNo: number): number[] {
  const parts = rest.trim().split(/\s+/).filter((p) => p.length > 0);
  return parts.map((p) => {
    if (!/^-?\d+$/.test(p)) {
      throw new LevelParseError(`Line ${lineNo}: "${p}" is not a number.`);
    }
    return Number(p);
  });
}

function toTile(values: number[], rows: number, cols: number, lineNo: number): TilePos {
  const [r, c] = values;
  if (values.length < 2 || r < 1 || r > rows || c < 1 || c > cols) {
    throw new LevelParseError(`Line ${lineNo}: coordinates out of the field.`);
  }
  return { row: r - 1, col: c - 1 };
}

/**
 * Parses a level file. Lines are dispatched by their first character like the original loader;
 * unknown lines (comments in braces, empty lines) are skipped.
 */
export function parseLevel(text: string): LevelData {
  const lines = text.split(/\r\n|\r|\n/);
  let signature: number | null = null;
  let name = '';
  let rows = 0;
  let cols = 0;
  const planRows: number[][] = [];
  const playerStarts: TilePos[] = [];
  const monsterStarts: TilePos[] = [];
  let monsterCount: number | null = null;
  let aggression = 1;
  let wallType = 1;
  let bonusEnabled: boolean[] = new Array<boolean>(BONUS_TYPES).fill(false);

  lines.forEach((line, index) => {
    const lineNo = index + 1;
    const key = line.charAt(0);
    const rest = line.slice(1);
    switch (key) {
      case 's':
        signature = parseInts(rest, lineNo)[0] ?? 0;
        break;
      case 'j':
        name = rest;
        break;
      case 'r': {
        // A second size line would make the field larger than its plan rows.
        if (rows !== 0) throw new LevelParseError(`Line ${lineNo}: the size ("r") is given twice.`);
        [rows, cols] = parseInts(rest, lineNo);
        if (!(rows >= 1 && rows <= MAX_ROWS && cols >= 1 && cols <= MAX_COLS)) {
          throw new LevelParseError(`Line ${lineNo}: field size must be 1..${MAX_ROWS} x 1..${MAX_COLS}.`);
        }
        break;
      }
      case 'p': {
        const values = parseInts(rest, lineNo);
        if (rows === 0 || values.length !== cols) {
          throw new LevelParseError(`Line ${lineNo}: plan row must have ${cols} values after the "r" line.`);
        }
        if (values.some((v) => v !== Cell.Empty && v !== Cell.Wall && v !== Cell.Pellet)) {
          throw new LevelParseError(`Line ${lineNo}: plan values must be 0, 1 or 2.`);
        }
        planRows.push(values);
        break;
      }
      case 'h':
        playerStarts.push(toTile(parseInts(rest, lineNo), rows, cols, lineNo));
        break;
      case 'n': {
        const values = parseInts(rest, lineNo);
        if (values.length === 1 && monsterCount === null) {
          monsterCount = values[0];
        } else {
          monsterStarts.push(toTile(values, rows, cols, lineNo));
        }
        break;
      }
      case 'a':
        aggression = parseInts(rest, lineNo)[0] ?? 1;
        break;
      case 'z':
        wallType = parseInts(rest, lineNo)[0] ?? 1;
        break;
      case 'b': {
        const flags = parseInts(rest, lineNo);
        bonusEnabled = Array.from({ length: BONUS_TYPES }, (_, i) => flags[i] === 1);
        break;
      }
      default:
        break;
    }
  });

  if (signature === null) throw new LevelParseError('Missing "s" (signature) line.');
  if (rows === 0) throw new LevelParseError('Missing "r" (dimensions) line.');
  if (planRows.length !== rows) throw new LevelParseError(`Expected ${rows} "p" lines, found ${planRows.length}.`);
  const cells = planRows.flat();
  if (cells.length !== rows * cols) throw new LevelParseError(`The plan must have ${rows * cols} cells.`);
  if (playerStarts.length < PLAYER_STARTS) throw new LevelParseError('Start positions of all 4 players are required.');
  if ((monsterCount ?? 0) !== monsterStarts.length) {
    throw new LevelParseError('Number of monsters does not match the number of monster coordinates.');
  }
  if (aggression < 1 || aggression > MAX_AGGRESSION) throw new LevelParseError(`Aggression must be 1..${MAX_AGGRESSION}.`);
  if (wallType < 0 || wallType > WALL_TYPES) throw new LevelParseError(`Wall type must be 0..${WALL_TYPES}.`);

  return {
    signature,
    name,
    rows,
    cols,
    cells,
    playerStarts: playerStarts.slice(0, PLAYER_STARTS),
    monsterStarts,
    aggression,
    wallType: wallType === 0 ? 1 : wallType,
    bonusEnabled,
  };
}

/** Parses plevel.ini: line 1 = unlocked count (ignored, progress is stored elsewhere), then level file names. */
export function parseLevelIndex(text: string): string[] {
  return text
    .split(/\r\n|\r|\n/)
    .slice(1)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);
}
