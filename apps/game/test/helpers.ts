import type { LevelData, TilePos } from '@pacman/level-format';
import { Rng } from '../src/core/rng';

/**
 * Builds a level from an ASCII map: '#' wall, '.' pellet, ' ' empty, '1'..'4' player starts (empty cells),
 * 'M' monster start. Missing player starts reuse player 1's start.
 */
export function levelFromMap(map: string[], options: Partial<LevelData> = {}): LevelData {
  const rows = map.length;
  const cols = map[0].length;
  const cells: number[] = [];
  const players: (TilePos | undefined)[] = [];
  const monsters: TilePos[] = [];
  map.forEach((line, row) => {
    [...line].forEach((ch, col) => {
      if (ch >= '1' && ch <= '4') players[Number(ch) - 1] = { row, col };
      if (ch === 'M') monsters.push({ row, col });
      cells.push(ch === '#' ? 1 : ch === '.' ? 2 : 0);
    });
  });
  const first = players[0] ?? { row: 0, col: 0 };
  return {
    signature: 1,
    name: ' Test',
    rows,
    cols,
    cells,
    playerStarts: [0, 1, 2, 3].map((i) => players[i] ?? first),
    monsterStarts: monsters,
    aggression: 5,
    wallType: 1,
    bonusEnabled: [false, false, false, false, false],
    ...options,
  };
}

/** Rng returning scripted values for `int` (then 0), to force AI branches in tests. */
export class ScriptedRng extends Rng {
  private readonly values: number[];

  constructor(values: number[] = []) {
    super(1);
    this.values = [...values];
  }

  override int(n: number): number {
    const v = this.values.shift() ?? 0;
    return n <= 0 ? 0 : Math.min(v, n - 1);
  }
}
