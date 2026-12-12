import type { LevelData, TilePos } from './level';

/** Comment line written before each section, exactly as in the shipped files (Czech, without diacritics). */
export interface LevelComments {
  signature: string;
  name: string;
  size: string;
  plan: string;
  players: string;
  monsters: string;
  aggression: string;
  wallType: string;
  bonuses: string;
}

/** The comments of most shipped levels. */
export const STANDARD_COMMENTS: Readonly<LevelComments> = {
  signature: '{signatura: cislo standardniho levelu (u mapy 0) }',
  name: '{jmeno levelu}',
  size: '{rozmery herniho pole}',
  plan: '{herni plan, 0-prazdne pole; 1-zed; 2-kulicka;}',
  players: '{souradnice pro 4 mozne hrace}',
  monsters: '{pocet nepratel a jejich souradnice}',
  aggression: '{agresivita nepratel (1-5), nejvyssi agresivita je 5}',
  wallType: '{typ zdi}',
  bonuses: '{vyskyt bonusu: pozirani nepr., zpomaleni, neviditelnost, +zivot, +body}',
};

/** Section of each data line key, for reading the comment that precedes it. */
const SECTION_BY_KEY: Record<string, keyof LevelComments> = {
  s: 'signature',
  j: 'name',
  r: 'size',
  p: 'plan',
  h: 'players',
  n: 'monsters',
  a: 'aggression',
  z: 'wallType',
  b: 'bonuses',
};

/**
 * Comments of an existing file (the comment line just before the first line of each section), so a level can be
 * saved again with its own comments. Missing comments fall back to the standard ones.
 */
export function readComments(text: string): LevelComments {
  const comments: LevelComments = { ...STANDARD_COMMENTS };
  const seen = new Set<string>();
  let lastComment: string | null = null;
  for (const line of text.split(/\r\n|\r|\n/)) {
    const section = SECTION_BY_KEY[line.charAt(0)];
    if (line.startsWith('{')) {
      lastComment = line;
    } else if (section && !seen.has(section)) {
      seen.add(section);
      if (lastComment !== null) comments[section] = lastComment;
      lastComment = null;
    }
  }
  return comments;
}

const coords = (t: TilePos): string => `${t.row + 1} ${t.col + 1}`;

/**
 * Writes a level in the original file format: a comment line before each section, sections in the original order
 * (s, j, r, p..., h x4, n count + n coordinates, a, z, b), CRLF line ends and no line end after the last line.
 * Encode the result with encodeLevelText to get the file bytes.
 */
export function serializeLevel(level: LevelData, comments: Readonly<LevelComments> = STANDARD_COMMENTS): string {
  const plan = Array.from({ length: level.rows }, (_, r) => `p ${level.cells.slice(r * level.cols, (r + 1) * level.cols).join(' ')}`);
  const lines = [
    comments.signature,
    `s ${level.signature}`,
    comments.name,
    `j${level.name}`,
    comments.size,
    `r ${level.rows} ${level.cols}`,
    comments.plan,
    ...plan,
    comments.players,
    ...level.playerStarts.map((t) => `h ${coords(t)}`),
    comments.monsters,
    `n ${level.monsterStarts.length}`,
    ...level.monsterStarts.map((t) => `n ${coords(t)}`),
    comments.aggression,
    `a ${level.aggression}`,
    comments.wallType,
    `z ${level.wallType}`,
    comments.bonuses,
    `b ${level.bonusEnabled.map((on) => (on ? 1 : 0)).join(' ')}`,
  ];
  return lines.join('\r\n');
}

const rowMajor = (a: TilePos, b: TilePos): number => a.row - b.row || a.col - b.col;

/**
 * Writes a level exactly like the original level editor PEditor.exe 1.0: the standard comments and the monsters in
 * row-major order (the editor scans its grid). Its wall type 0 ("no wall tool used yet") is kept as written.
 */
export function serializeEditorLevel(level: LevelData): string {
  return serializeLevel({ ...level, monsterStarts: [...level.monsterStarts].sort(rowMajor) }, STANDARD_COMMENTS);
}
