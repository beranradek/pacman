import { describe, expect, it } from 'vitest';
import type { LevelData } from '@pacman/level-format';
import { Dir } from '../../src/core/constants';
import { Game } from '../../src/core/game';
import { killPacman, createPacman, isImmune } from '../../src/core/pacman';
import { Rng } from '../../src/core/rng';
import { levelFromMap } from '../helpers';

function startGame(level: LevelData, players = 1): Game {
  const game = new Game(
    Array.from({ length: players }, (_, i) => `P${i + 1}`),
    new Rng(42),
  );
  game.startLevel(level, 1);
  return game;
}

const sounds = (game: Game): string[] =>
  game.drainEvents().flatMap((e) => (e.type === 'sound' ? [e.sound] : []));

describe('pickup and scoring', () => {
  const map = ['#####', '#1..#', '#####'];

  it('eats a pellet when the centres are closer than 16 px', () => {
    const game = startGame(levelFromMap(map));
    expect(game.pellets).toBe(2);
    game.steer(0, Dir.Right);
    game.advance(100);
    expect(game.pacmen[0].x).toBe(36);
    expect(game.pacmen[0].score).toBe(0);
    game.advance(10);
    expect(game.pacmen[0].score).toBe(10);
    expect(game.pellets).toBe(1);
    expect(game.field.get(1, 2)).toBe(0);
    expect(sounds(game)).toEqual(['pick']);
  });

  it('completes the level when the last pellet is eaten', () => {
    const game = startGame(levelFromMap(map));
    game.steer(0, Dir.Right);
    game.advance(2000);
    expect(game.status).toBe('levelComplete');
    expect(game.pacmen[0].score).toBe(20);
    expect(game.drainEvents()).toContainEqual({ type: 'levelComplete' });
  });

  it('clears pellets under active player starts only', () => {
    const level = levelFromMap(['#####', '#1..#', '#####'], { playerStarts: [1, 2, 3, 3].map((c) => ({ row: 1, col: c })) });
    expect(startGame(level, 2).pellets).toBe(1);
  });

  it('does not advance while ready or paused', () => {
    const game = new Game(['P1'], new Rng(1));
    game.startLevel(levelFromMap(map), 1, 'ready');
    game.steer(0, Dir.Right);
    game.advance(500);
    expect(game.timeMs).toBe(0);
    game.begin();
    game.steer(0, Dir.Right);
    game.togglePause();
    game.advance(500);
    expect(game.pacmen[0].x).toBe(26);
    game.togglePause();
    game.advance(50);
    expect(game.pacmen[0].x).toBe(31);
  });
});

describe('death and immunity', () => {
  it('costs a life and 30 points (not below 0), respawns and makes immune for 5 s', () => {
    const p = createPacman(0, 'P', { row: 2, col: 3 });
    p.x = 100;
    p.score = 20;
    expect(killPacman(p, 1000)).toBe(true);
    expect([p.lives, p.score, p.x, p.y, p.dsmer]).toEqual([4, 0, 78, 52, Dir.Stop]);
    expect(isImmune(p, 6000)).toBe(true);
    expect(killPacman(p, 6000)).toBe(false);
    expect(killPacman(p, 6001)).toBe(true);
    expect(p.lives).toBe(3);
  });

  it('eliminates a pacman after the 6th death and ends the game when nobody is alive', () => {
    const game = startGame(levelFromMap(['#######', '#1 . M#', '#######'], { aggression: 1 }));
    const p = game.pacmen[0];
    p.lives = 0;
    game.advance(3000);
    expect(p.lives).toBe(-1);
    expect(game.status).toBe('gameOver');
    expect(sounds(game)).toEqual(['killed', 'gameOver']);
    expect(game.results()[0].timeSurvivedMs).toBe(p.eliminatedAtMs);
  });

  it('does not reset monsters when a pacman dies', () => {
    const game = startGame(levelFromMap(['#######', '#1 . M#', '#######']));
    game.advance(3000);
    expect(game.pacmen[0].lives).toBe(4);
    expect(game.monsters[0].x).not.toBe(5 * 26);
  });

  it('sends a monster home and gives 5 points while the pacman eats monsters', () => {
    const game = startGame(levelFromMap(['#######', '#1 . M#', '#######']));
    const p = game.pacmen[0];
    p.eatSeconds = 15;
    game.advance(1000);
    expect(p.lives).toBe(5);
    expect(p.score).toBe(5);
  });

  it('god mode keeps pacmen alive', () => {
    const game = startGame(levelFromMap(['#######', '#1 . M#', '#######']));
    game.godMode = true;
    game.advance(3000);
    expect(game.pacmen[0].lives).toBe(5);
  });
});

describe('timers and effects', () => {
  it('counts effects down once per second and slows monsters to 15 ms ticks', () => {
    const game = startGame(levelFromMap(['#########', '#1  .  M#', '#########'], { aggression: 1 }));
    game.slowSeconds = 2;
    game.pacmen[0].eatSeconds = 3;
    game.advance(150);
    // Slowed monster: first tick at 10 ms, then every 15 ms -> 10 moves in 150 ms.
    expect(game.monsters[0].x).toBe(7 * 26 - 10);
    game.advance(850);
    expect(game.slowSeconds).toBe(1);
    expect(game.pacmen[0].eatSeconds).toBe(2);
    expect(game.levelTimeMs).toBe(1000);
  });

  it('runs the same way for the same seed', () => {
    const run = (): number[] => {
      const game = startGame(levelFromMap(['#########', '#1  .  M#', '#  ###  #', '#.  M  .#', '#########']));
      game.steer(0, Dir.Right);
      game.advance(5000);
      return game.monsters.flatMap((m) => [m.x, m.y]);
    };
    expect(run()).toEqual(run());
  });
});
