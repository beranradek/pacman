import { describe, expect, it } from 'vitest';
import { Dir } from '../../src/core/constants';
import { Game } from '../../src/core/game';
import { interpolatedPosition } from '../../src/core/movement';
import { Rng } from '../../src/core/rng';
import { levelFromMap } from '../helpers';

function startGame(map: string[]): Game {
  const game = new Game(['P1'], new Rng(1));
  game.startLevel(levelFromMap(map), 1);
  return game;
}

describe('frame interpolation', () => {
  it('reports the progress between pacman ticks', () => {
    const game = startGame(['#####', '#1..#', '#####']);
    expect(game.tickProgress().pacman).toBe(0);
    game.advance(4);
    expect(game.tickProgress().pacman).toBeCloseTo(0.4);
    game.advance(6);
    expect(game.tickProgress().pacman).toBe(0);
  });

  it('draws a moving pacman between its previous and current pixel', () => {
    const game = startGame(['#####', '#1..#', '#####']);
    game.steer(0, Dir.Right);
    game.advance(23);
    const p = game.pacmen[0];
    expect(p.x).toBe(28);
    const { x, y } = interpolatedPosition(p, game.tickProgress().pacman);
    expect(x).toBeCloseTo(27.3);
    expect(y).toBe(26);
  });

  it('keeps a standing pacman in place', () => {
    const game = startGame(['#####', '#1..#', '#####']);
    game.advance(15);
    expect(interpolatedPosition(game.pacmen[0], 0.5)).toEqual({ x: 26, y: 26 });
  });

  it('snaps on a wrap-around jump', () => {
    const game = startGame(['#####', '1....', '#####']);
    game.steer(0, Dir.Left);
    game.advance(10);
    const p = game.pacmen[0];
    expect(p.x).toBe(104);
    expect(interpolatedPosition(p, 0.5)).toEqual({ x: 104, y: 26 });
  });

  it('pauses the progress with the game', () => {
    const game = startGame(['#####', '#1..#', '#####']);
    game.advance(5);
    game.togglePause();
    game.advance(50);
    expect(game.tickProgress().pacman).toBeCloseTo(0.5);
  });
});
