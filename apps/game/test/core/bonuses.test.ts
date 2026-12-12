import { describe, expect, it } from 'vitest';
import { BONUS_SPECS, bonusSecondTick, createBonuses, removeBonus, type BonusState } from '../../src/core/bonuses';
import { Dir } from '../../src/core/constants';
import { Field } from '../../src/core/field';
import { Game } from '../../src/core/game';
import { Rng } from '../../src/core/rng';
import { ScriptedRng, levelFromMap } from '../helpers';

const ALL = [true, true, true, true, true];

function tick(field: Field, bonuses: BonusState[], seconds: number, rng = new ScriptedRng()): void {
  for (let i = 0; i < seconds; i++) bonusSecondTick(field, bonuses, rng);
}

describe('bonus timers', () => {
  it('starts with countdown Random(15) and the original table', () => {
    const bonuses = createBonuses(ALL, new ScriptedRng([3, 0, 14, 7, 1]));
    expect(bonuses.map((b) => b.countdownS)).toEqual([3, 0, 14, 7, 1]);
    expect(BONUS_SPECS.map((s) => [s.periodS, s.lifetimeS, s.spawnsPerLevel])).toEqual([
      [20, 10, 2],
      [15, 15, 7],
      [20, 15, 4],
      [25, 40, 1],
      [20, 25, 3],
    ]);
  });

  it('spawns on the k-th empty cell when the countdown ends and expires after the lifetime', () => {
    const field = new Field(1, 4, [0, 2, 0, 0]);
    const bonuses = createBonuses([false, false, false, false, true], new ScriptedRng([2, 2, 2, 2, 2]));
    tick(field, bonuses, 1, new ScriptedRng([1]));
    expect(field.cells[2]).toBe(0);
    tick(field, bonuses, 1, new ScriptedRng([1]));
    // Random(3 - 1) + 1 = 2 -> the 2nd empty cell (index 2).
    expect(Array.from(field.cells)).toEqual([0, 2, 7, 0]);
    expect(bonuses[4]).toMatchObject({ active: true, spawnsLeft: 2, lifeLeftS: 24, countdownS: 20 });
    tick(field, bonuses, 24);
    expect(Array.from(field.cells)).toEqual([0, 2, 0, 0]);
    expect(bonuses[4].active).toBe(false);
  });

  it('never spawns a disabled bonus or more than spawnsPerLevel times', () => {
    const field = new Field(1, 3, [0, 0, 0]);
    const bonuses = createBonuses([false, false, false, true, false], new ScriptedRng());
    for (let i = 0; i < 400; i++) {
      bonusSecondTick(field, bonuses, new Rng(i));
      const cell = field.find(6);
      if (cell) removeBonus(field, bonuses, 4);
    }
    expect(bonuses[3].spawnsLeft).toBe(0);
    expect(bonuses.filter((b) => b.type !== 4).every((b) => b.spawnsLeft === BONUS_SPECS[b.type - 1].spawnsPerLevel)).toBe(true);
  });

  it('restarts the period of the removed bonus type', () => {
    const field = new Field(1, 2, [5, 0]);
    const bonuses = createBonuses(ALL, new ScriptedRng());
    bonuses[2].active = true;
    bonuses[2].countdownS = 0;
    removeBonus(field, bonuses, 3);
    expect(bonuses[2]).toMatchObject({ active: false, countdownS: 20 });
    expect(field.cells[0]).toBe(0);
  });
});

describe('bonus effects', () => {
  function gameWithBonus(code: number): Game {
    const game = new Game(['P1'], new Rng(7));
    game.startLevel(levelFromMap(['#####', '#1 .#', '#####']), 1);
    game.field.set(1, 2, code);
    game.bonuses[code - 3].active = true;
    game.steer(0, Dir.Right);
    game.advance(200);
    return game;
  }

  it('eat monsters: 15 s, ignored while invisible', () => {
    expect(gameWithBonus(3).pacmen[0].eatSeconds).toBe(15);
    const game = new Game(['P1'], new Rng(7));
    game.startLevel(levelFromMap(['#####', '#1 .#', '#####']), 1);
    game.field.set(1, 2, 3);
    game.pacmen[0].invisibleSeconds = 5;
    game.steer(0, Dir.Right);
    game.advance(200);
    expect(game.pacmen[0].eatSeconds).toBe(0);
    expect(game.field.get(1, 2)).toBe(0);
  });

  it('slow monsters, invisibility, +150 points and bonus sound', () => {
    expect(gameWithBonus(4).slowSeconds).toBe(10);
    expect(gameWithBonus(5).pacmen[0].invisibleSeconds).toBe(15);
    const points = gameWithBonus(7);
    expect(points.pacmen[0].score).toBe(150);
    expect(points.pacmen[0].bonusesCollected).toBe(1);
    expect(points.drainEvents()).toContainEqual({ type: 'sound', sound: 'bonus' });
    expect(points.bonuses[4].active).toBe(false);
  });

  it('+1 life only below the maximum of 6 lives', () => {
    expect(gameWithBonus(6).pacmen[0].lives).toBe(5);
    const game = new Game(['P1'], new Rng(7));
    game.startLevel(levelFromMap(['#####', '#1 .#', '#####']), 1);
    game.pacmen[0].lives = 3;
    game.field.set(1, 2, 6);
    game.steer(0, Dir.Right);
    game.advance(200);
    expect(game.pacmen[0].lives).toBe(4);
  });
});
