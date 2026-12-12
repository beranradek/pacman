import { HIGHSCORE_SIZE, MAX_NAME_LENGTH, MAX_PLAYERS, MAX_SCORE } from '../core/constants';
import { emptyHighscores, type HighscoreEntry } from '../core/progress';
import { DEFAULT_SPEED, isSpeedPreset } from '../core/speed';
import { DEFAULT_KEYS, cloneKeys, type PlayerKeys } from '../shared/keyBindings';
import type { Settings } from '../shared/settings';

export const STORAGE_KEY = 'pacman-renewed';
/** Version 2 added settings.speed; version 1 data is migrated (see migrate). */
export const STORAGE_VERSION = 2;

/** Last played level: a standard level by number, or a custom map with its file text. */
export type LastPlayed = { kind: 'standard'; level: number } | { kind: 'custom'; name: string; text: string };

/** Everything the original kept in pconfig.ini and plevel.ini. */
export interface SavedData {
  version: number;
  settings: Settings;
  /** Highest reached (unlocked) standard level. */
  unlocked: number;
  lastPlayed: LastPlayed;
  highscores: HighscoreEntry[];
}

export function defaultData(): SavedData {
  return {
    version: STORAGE_VERSION,
    settings: {
      playerCount: 2,
      speed: DEFAULT_SPEED,
      soundOn: true,
      keys: cloneKeys(DEFAULT_KEYS),
      names: Array.from({ length: MAX_PLAYERS }, (_, i) => `Player ${i + 1}`),
    },
    unlocked: 1,
    lastPlayed: { kind: 'standard', level: 1 },
    highscores: emptyHighscores(),
  };
}

/** Minimal key-value store interface (window.localStorage in the browser). */
export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Store kept only in memory: used when the browser blocks site data. */
export class MemoryKeyValueStore implements KeyValueStore {
  private readonly items = new Map<string, string>();

  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.items.set(key, value);
  }
}

/** window.localStorage, or an in-memory store when site data is blocked (reading localStorage then throws). */
export function openBrowserStore(): KeyValueStore {
  try {
    const store = window.localStorage;
    store.getItem(STORAGE_KEY);
    return store;
  } catch (error) {
    console.warn('Browser storage is not available; settings and highscores are kept only until the page closes.', error);
    return new MemoryKeyValueStore();
  }
}

const isInt = (v: unknown, min: number, max: number): v is number =>
  typeof v === 'number' && Number.isInteger(v) && v >= min && v <= max;

function sanitizeKeys(value: unknown): PlayerKeys[] {
  const defaults = cloneKeys(DEFAULT_KEYS);
  if (!Array.isArray(value)) return defaults;
  return defaults.map((def, p) => {
    const player: unknown = value[p];
    if (!Array.isArray(player) || player.length !== 4) return def;
    const valid = player.every((codes) => Array.isArray(codes) && codes.length > 0 && codes.every((c) => typeof c === 'string'));
    return valid ? (player as PlayerKeys) : def;
  });
}

function sanitizeNames(value: unknown, defaults: string[]): string[] {
  if (!Array.isArray(value)) return defaults;
  return defaults.map((def, i) => (typeof value[i] === 'string' && value[i] !== '' ? String(value[i]).slice(0, MAX_NAME_LENGTH) : def));
}

/** Valid entries only, names capped, sorted by score (best first) and filled up with empty entries. */
function sanitizeHighscores(value: unknown): HighscoreEntry[] {
  const valid = (Array.isArray(value) ? value : [])
    .map((e) => e as Partial<HighscoreEntry> | null)
    .filter((e): e is HighscoreEntry => typeof e?.name === 'string' && isInt(e.score, 0, MAX_SCORE))
    .map((e) => ({ name: e.name.slice(0, MAX_NAME_LENGTH), score: e.score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, HIGHSCORE_SIZE);
  return [...valid, ...emptyHighscores().slice(valid.length)];
}

function sanitizeLastPlayed(value: unknown, totalLevels: number): LastPlayed {
  const v = value as Partial<{ kind: string; level: unknown; name: unknown; text: unknown }> | undefined;
  if (v?.kind === 'standard' && isInt(v.level, 1, totalLevels)) return { kind: 'standard', level: v.level };
  if (v?.kind === 'custom' && typeof v.name === 'string' && typeof v.text === 'string') {
    return { kind: 'custom', name: v.name, text: v.text };
  }
  return { kind: 'standard', level: 1 };
}

/**
 * Brings stored data of an older version to the current shape, or returns null for unknown data.
 * Version 1 -> 2: settings.speed added (the default speed, as version 1 always played at 100 px/s).
 */
function migrate(raw: unknown): Partial<SavedData> | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const saved = raw as Partial<SavedData>;
  if (saved.version === 1) {
    return { ...saved, version: STORAGE_VERSION, settings: { ...(saved.settings as Settings), speed: DEFAULT_SPEED } };
  }
  return saved.version === STORAGE_VERSION ? saved : null;
}

/**
 * Loads saved data; anything missing or invalid falls back to the defaults, so a damaged or older entry
 * never breaks the game.
 */
export function loadData(store: KeyValueStore, totalLevels: number): SavedData {
  const data = defaultData();
  let raw: unknown;
  try {
    raw = JSON.parse(store.getItem(STORAGE_KEY) ?? 'null');
  } catch {
    return data;
  }
  const saved = migrate(raw);
  if (saved === null) return data;
  const s = (saved.settings ?? {}) as Partial<Settings>;
  return {
    version: STORAGE_VERSION,
    settings: {
      playerCount: isInt(s.playerCount, 1, MAX_PLAYERS) ? s.playerCount : data.settings.playerCount,
      speed: isSpeedPreset(s.speed) ? s.speed : DEFAULT_SPEED,
      soundOn: typeof s.soundOn === 'boolean' ? s.soundOn : true,
      keys: sanitizeKeys(s.keys),
      names: sanitizeNames(s.names, data.settings.names),
    },
    unlocked: isInt(saved.unlocked, 1, totalLevels) ? saved.unlocked : 1,
    lastPlayed: sanitizeLastPlayed(saved.lastPlayed, totalLevels),
    highscores: sanitizeHighscores(saved.highscores),
  };
}

export function saveData(store: KeyValueStore, data: SavedData): void {
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    // Storage can be full or disabled (private mode); the game keeps working without persistence.
    console.warn('Saving game data failed', error);
  }
}
