import { describe, expect, it } from 'vitest';
import { MemoryKeyValueStore, STORAGE_KEY, defaultData, loadData, saveData, type KeyValueStore } from '../../src/storage/storage';

class MemoryStore implements KeyValueStore {
  readonly items = new Map<string, string>();
  getItem(key: string): string | null {
    return this.items.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.items.set(key, value);
  }
}

describe('persistence', () => {
  it('returns defaults when nothing is stored', () => {
    const data = loadData(new MemoryStore(), 40);
    expect(data).toEqual(defaultData());
    expect(data.settings.names).toEqual(['Player 1', 'Player 2', 'Player 3', 'Player 4']);
  });

  it('round-trips settings, progress and highscores', () => {
    const store = new MemoryStore();
    const data = defaultData();
    data.settings.playerCount = 3;
    data.settings.soundOn = false;
    data.settings.keys[0][0] = ['KeyQ'];
    data.unlocked = 12;
    data.lastPlayed = { kind: 'custom', name: 'Mine.lvl', text: 's 0' };
    data.highscores[0] = { name: 'Radek', score: 1230 };
    saveData(store, data);
    expect(loadData(store, 40)).toEqual(data);
  });

  it('falls back to defaults for corrupted JSON, other versions and invalid values', () => {
    const store = new MemoryStore();
    store.setItem(STORAGE_KEY, '{not json');
    expect(loadData(store, 40)).toEqual(defaultData());
    store.setItem(STORAGE_KEY, JSON.stringify({ ...defaultData(), version: 99, unlocked: 5 }));
    expect(loadData(store, 40).unlocked).toBe(1);
    store.setItem(STORAGE_KEY, JSON.stringify({ ...defaultData(), unlocked: 77, settings: { playerCount: 9, keys: 'x' } }));
    const data = loadData(store, 40);
    expect(data.unlocked).toBe(1);
    expect(data.settings.playerCount).toBe(2);
    expect(data.settings.keys).toEqual(defaultData().settings.keys);
  });

  it('sorts loaded highscores, caps names and drops invalid entries', () => {
    const store = new MemoryStore();
    const highscores = [
      { name: 'Low', score: 10 },
      { name: 'A very long player name', score: 500 },
      { name: 'Bad', score: -5 },
      { name: 'Float', score: 1.5 },
      { name: 'Mid', score: 200 },
    ];
    store.setItem(STORAGE_KEY, JSON.stringify({ ...defaultData(), highscores }));
    const table = loadData(store, 40).highscores;
    expect(table).toHaveLength(10);
    expect(table.slice(0, 3)).toEqual([
      { name: 'A very lon', score: 500 },
      { name: 'Mid', score: 200 },
      { name: 'Low', score: 10 },
    ]);
    expect(table.slice(3).every((e) => e.score === 0)).toBe(true);
  });

  it('stores the game speed and rejects speeds that are not presets', () => {
    const store = new MemoryStore();
    saveData(store, { ...defaultData(), settings: { ...defaultData().settings, speed: 64 } });
    expect(loadData(store, 40).settings.speed).toBe(64);
    store.setItem(STORAGE_KEY, JSON.stringify({ ...defaultData(), settings: { ...defaultData().settings, speed: 99 } }));
    expect(loadData(store, 40).settings.speed).toBe(100);
  });

  it('migrates version 1 data (no game speed) and keeps everything else', () => {
    const store = new MemoryStore();
    const v1 = {
      version: 1,
      settings: { playerCount: 3, soundOn: false, keys: defaultData().settings.keys, names: ['Radek', 'Petra', 'C', 'D'] },
      unlocked: 7,
      lastPlayed: { kind: 'standard', level: 5 },
      highscores: [{ name: 'Radek', score: 990 }],
    };
    store.setItem(STORAGE_KEY, JSON.stringify(v1));
    const data = loadData(store, 40);
    expect(data.version).toBe(2);
    expect(data.settings).toMatchObject({ playerCount: 3, soundOn: false, speed: 100, names: ['Radek', 'Petra', 'C', 'D'] });
    expect(data.unlocked).toBe(7);
    expect(data.lastPlayed).toEqual({ kind: 'standard', level: 5 });
    expect(data.highscores[0]).toEqual({ name: 'Radek', score: 990 });
  });

  it('works without browser storage (in-memory fallback)', () => {
    const store = new MemoryKeyValueStore();
    saveData(store, { ...defaultData(), unlocked: 4 });
    expect(loadData(store, 40).unlocked).toBe(4);
  });
});
