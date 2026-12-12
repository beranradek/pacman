import { describe, expect, it } from 'vitest';
import { Dir } from '../../src/core/constants';
import { Field } from '../../src/core/field';
import { createPacman, movePacman, type Pacman } from '../../src/core/pacman';
import { levelFromMap } from '../helpers';

function setup(map: string[]): { field: Field; p: Pacman } {
  const level = levelFromMap(map);
  return { field: Field.fromLevel(level), p: createPacman(0, 'P', level.playerStarts[0]) };
}

const moveTimes = (field: Field, p: Pacman, n: number): void => {
  for (let i = 0; i < n; i++) movePacman(field, p);
};

describe('pacman movement', () => {
  const corridor = ['#####', '#1  #', '## ##', '#####'];

  it('stands still with no direction and moves 1 px per tick', () => {
    const { field, p } = setup(corridor);
    expect(movePacman(field, p)).toBe(false);
    p.dsmer = Dir.Right;
    expect(movePacman(field, p)).toBe(true);
    expect([p.x, p.y]).toEqual([27, 26]);
    expect([p.row, p.col, p.t2Row, p.t2Col]).toEqual([1, 1, 1, 2]);
  });

  it('keeps a perpendicular desired direction until exactly aligned, then turns', () => {
    const { field, p } = setup(corridor);
    p.dsmer = Dir.Right;
    movePacman(field, p);
    p.dsmer = Dir.Down;
    moveTimes(field, p, 25);
    expect([p.x, p.y, p.smer]).toEqual([52, 26, Dir.Right]);
    movePacman(field, p);
    expect([p.x, p.y, p.smer]).toEqual([52, 27, Dir.Down]);
  });

  it('reverses at any pixel', () => {
    const { field, p } = setup(corridor);
    p.dsmer = Dir.Right;
    moveTimes(field, p, 4);
    p.dsmer = Dir.Left;
    movePacman(field, p);
    expect([p.x, p.smer]).toEqual([29, Dir.Left]);
  });

  it('stops in front of a wall without entering it', () => {
    const { field, p } = setup(corridor);
    p.dsmer = Dir.Right;
    moveTimes(field, p, 200);
    expect(p.x).toBe(78);
    expect(movePacman(field, p)).toBe(false);
    p.dsmer = Dir.Up;
    expect(movePacman(field, p)).toBe(false);
    expect([p.x, p.y]).toEqual([78, 26]);
  });

  it('wraps around the field edge with an instant jump', () => {
    const { field, p } = setup(['####', '1   ', '####']);
    p.dsmer = Dir.Left;
    movePacman(field, p);
    expect([p.x, p.col]).toEqual([78, 3]);
    p.dsmer = Dir.Right;
    movePacman(field, p);
    expect([p.x, p.col]).toEqual([0, 0]);
  });

  it('does not wrap into a wall on the other side', () => {
    const { field, p } = setup(['####', '1  #', '####']);
    p.dsmer = Dir.Left;
    expect(movePacman(field, p)).toBe(false);
    expect(p.x).toBe(0);
  });
});
