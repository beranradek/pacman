import { describe, expect, it } from 'vitest';
import { Dir } from '../../src/core/constants';
import { Game } from '../../src/core/game';
import { Rng } from '../../src/core/rng';
import { DEFAULT_SPEED, SPEED_PRESETS, isSpeedPreset, movementTicks } from '../../src/core/speed';
import { levelFromMap } from '../helpers';

describe('game speed presets', () => {
  it.each([
    [50, 20, 30],
    [64, 15.625, 23.4375],
    [80, 12.5, 18.75],
    [100, 10, 15],
    [125, 8, 12],
    [150, 1000 / 150, 10],
  ])('%i px/s moves pacmen every %f ms and slowed monsters every %f ms', (speed, tickMs, slowMs) => {
    const ticks = movementTicks(speed);
    expect(ticks.pacmanMs).toBeCloseTo(tickMs, 10);
    expect(ticks.monsterMs).toBeCloseTo(tickMs, 10);
    expect(ticks.monsterSlowMs).toBeCloseTo(slowMs, 10);
    expect(ticks.monsterSlowMs / ticks.monsterMs).toBeCloseTo(1.5, 10);
  });

  it('offers the six presets with Normal 100 px/s as the default', () => {
    expect(SPEED_PRESETS.map((p) => p.pxPerSecond)).toEqual([50, 64, 80, 100, 125, 150]);
    expect(DEFAULT_SPEED).toBe(100);
    expect(isSpeedPreset(64)).toBe(true);
    expect(isSpeedPreset(99)).toBe(false);
  });
});

describe('game speed in the simulation', () => {
  const corridor = ['##########################', '#1.......................#', '##########################'];

  function distanceAfter(speed: number, ms: number): { moved: number; clockMs: number } {
    const game = new Game(['P1'], new Rng(1));
    game.setSpeed(speed);
    game.startLevel(levelFromMap(corridor), 1);
    game.steer(0, Dir.Right);
    game.advance(ms);
    return { moved: game.pacmen[0].x - 26, clockMs: game.levelTimeMs };
  }

  it.each([50, 64, 100, 150])('moves a pacman %i px per second', (speed) => {
    expect(distanceAfter(speed, 2000).moved).toBe(Math.round(speed * 2));
  });

  it('keeps the clock in real time', () => {
    expect(distanceAfter(50, 3000).clockMs).toBe(3000);
    expect(distanceAfter(150, 3000).clockMs).toBe(3000);
  });

  it('keeps effect durations in seconds', () => {
    const game = new Game(['P1'], new Rng(1));
    game.setSpeed(150);
    game.startLevel(levelFromMap(corridor), 1);
    game.slowSeconds = 10;
    game.advance(9_999);
    expect(game.slowSeconds).toBe(1);
    game.advance(1);
    expect(game.slowSeconds).toBe(0);
  });

  it('never moves time backwards when the speed rises mid-tick (regression: 50 -> 150 px/s at 19 ms)', () => {
    const game = new Game(['P1'], new Rng(1));
    game.setSpeed(50);
    game.startLevel(levelFromMap(corridor), 1);
    game.steer(0, Dir.Right);
    game.advance(19);
    const x = game.pacmen[0].x;
    game.setSpeed(150);
    const times: number[] = [];
    for (let i = 0; i < 10; i++) {
      game.advance(1);
      times.push(game.timeMs);
    }
    expect(times.every((t, i) => i === 0 || t > times[i - 1])).toBe(true);
    // 19 ms at 50 px/s moved nothing; then 150 px/s: one step at once, then every 6.67 ms.
    expect(game.pacmen[0].x - x).toBe(2);
  });
});

