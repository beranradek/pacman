import { describe, expect, it } from 'vitest';
import type { LevelData } from '@pacman/level-format';
import { findChaseTarget } from '../../src/core/ai';
import { Dir } from '../../src/core/constants';
import { Field } from '../../src/core/field';
import { createMonster, moveMonster, type Monster, type MonsterContext } from '../../src/core/monster';
import { createPacman, type Pacman } from '../../src/core/pacman';
import type { Rng } from '../../src/core/rng';
import { ScriptedRng, levelFromMap } from '../helpers';

function setup(map: string[], players: number, rng: Rng, aggression = 5): { ctx: MonsterContext; m: Monster } {
  const level: LevelData = levelFromMap(map, { aggression });
  const pacmen: Pacman[] = Array.from({ length: players }, (_, i) => createPacman(i, `P${i + 1}`, level.playerStarts[i]));
  return {
    ctx: { field: Field.fromLevel(level), pacmen, rng, nowMs: 0 },
    m: createMonster(level.monsterStarts[0], aggression),
  };
}

function markersFor(field: Field, pacmen: readonly Pacman[]): Int8Array {
  const markers = new Int8Array(field.rows * field.cols).fill(-1);
  for (const p of pacmen) markers[p.row * field.cols + p.col] = p.index;
  return markers;
}

describe('monster BFS', () => {
  it('targets the nearest pacman by path length and returns the first step', () => {
    const { ctx, m } = setup(['#########', '#1   M 2#', '#########'], 2, new ScriptedRng());
    const target = findChaseTarget(ctx.field, markersFor(ctx.field, ctx.pacmen), m);
    expect(target).toEqual({ pacmanIndex: 1, firstStep: { row: 1, col: 6 } });
  });

  it('breaks ties by the neighbour order row+1, row-1, col+1, col-1', () => {
    const { ctx, m } = setup(['###', '#1#', '#M#', '#2#', '###'], 2, new ScriptedRng());
    const target = findChaseTarget(ctx.field, markersFor(ctx.field, ctx.pacmen), m);
    expect(target?.pacmanIndex).toBe(1);
  });

  it('follows walls and wrap-around paths', () => {
    const { ctx, m } = setup(['#####', ' M#1 ', '#####'], 1, new ScriptedRng());
    const target = findChaseTarget(ctx.field, markersFor(ctx.field, ctx.pacmen), m);
    expect(target).toEqual({ pacmanIndex: 0, firstStep: { row: 1, col: 0 } });
  });

  it('returns null when no pacman is reachable', () => {
    const { ctx, m } = setup(['#####', '#1#M#', '#####'], 1, new ScriptedRng());
    expect(findChaseTarget(ctx.field, markersFor(ctx.field, ctx.pacmen), m)).toBeNull();
  });
});

describe('monster decisions', () => {
  const corridor = ['#########', '#1   M  #', '#########'];

  it('chases from standstill regardless of the random roll', () => {
    const { ctx, m } = setup(corridor, 1, new ScriptedRng([0]), 1);
    moveMonster(ctx, m);
    expect([m.smer, m.x, m.korist]).toEqual([Dir.Left, 5 * 26 - 1, 0]);
  });

  it('moves randomly when Random(aggression) < 2, chases otherwise', () => {
    const random = setup(corridor, 1, new ScriptedRng([1]), 5);
    random.m.smer = Dir.Right;
    moveMonster(random.ctx, random.m);
    expect(random.m.smer).toBe(Dir.Right);

    const chase = setup(corridor, 1, new ScriptedRng([2]), 5);
    chase.m.smer = Dir.Right;
    moveMonster(chase.ctx, chase.m);
    expect(chase.m.smer).toBe(Dir.Left);
  });

  it('with aggression 2 always wanders while moving', () => {
    const { ctx, m } = setup(corridor, 1, new ScriptedRng([4]), 2);
    m.smer = Dir.Right;
    moveMonster(ctx, m);
    expect(m.smer).toBe(Dir.Right);
  });

  it('ignores invisible and immune pacmen and starts a forced random walk', () => {
    const { ctx, m } = setup(corridor, 2, new ScriptedRng([2]), 5);
    ctx.pacmen[0].invisibleSeconds = 5;
    ctx.pacmen[1].deathTimeMs = 0;
    moveMonster(ctx, m);
    expect(m.korist).toBe(-1);
    expect(m.randomTicks).toBe(99);
  });

  it('marks a touched pacman as caught', () => {
    const { ctx, m } = setup(corridor, 1, new ScriptedRng([2]), 5);
    ctx.pacmen[0].x = m.x - 9;
    ctx.pacmen[0].col = 4;
    ctx.pacmen[0].t2Col = 5;
    moveMonster(ctx, m);
    expect(m.sezrano).toBe(0);
  });

  it('chases directly by pixels when sharing a tile without touching', () => {
    const { ctx, m } = setup(corridor, 1, new ScriptedRng([2]), 5);
    Object.assign(ctx.pacmen[0], { x: m.x - 20, col: 4, t2Col: 5 });
    expect(moveMonster(ctx, m)).toBe(false);
    expect([m.korist, m.smer, m.x]).toEqual([0, Dir.Left, 5 * 26 - 1]);
  });
});
