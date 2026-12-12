import { Cell, type Direction } from '../core/constants';
import { isImmune } from '../core/pacman';
import type { Renderer } from '../render/renderer';
import type { Controller } from './controller';

/** Snapshot of the game for automated checks. */
function snapshot(controller: Controller): unknown {
  const game = controller.game;
  const field = game.field;
  return {
    status: game.status,
    levelNumber: game.levelNumber,
    levelName: game.level?.name ?? null,
    timeMs: game.timeMs,
    levelTimeMs: game.levelTimeMs,
    pellets: game.pellets,
    slowSeconds: game.slowSeconds,
    godMode: game.godMode,
    pacmen: game.pacmen.map((p) => ({
      name: p.name,
      x: p.x,
      y: p.y,
      row: p.row,
      col: p.col,
      smer: p.smer,
      dsmer: p.dsmer,
      score: p.score,
      lives: p.lives,
      eatSeconds: p.eatSeconds,
      invisibleSeconds: p.invisibleSeconds,
      immune: isImmune(p, game.timeMs),
      bonusesCollected: p.bonusesCollected,
    })),
    monsters: game.monsters.map((m) => ({ x: m.x, y: m.y, row: m.row, col: m.col, smer: m.smer, randomTicks: m.randomTicks })),
    bonuses: game.bonuses.map((b) => ({ ...b })),
    field: Array.from({ length: field.rows }, (_, r) => Array.from({ length: field.cols }, (_, c) => field.get(r, c)).join('')),
  };
}

/**
 * Test hooks, installed only with ?debug=1: window.__game.getState(), setSeed(n), pause(), resume(), step(ms),
 * loadLevel(n), godMode(on), steer(player, dir), setCell(row, col, code), clearPellets(keep), screenImage().
 */
export function installDebugApi(controller: Controller, renderer: Renderer): void {
  const api = {
    getState: () => snapshot(controller),
    /** The game image at the original 1:1 size as a PNG data URL. */
    screenImage: () => renderer.flatten(controller.render(renderer)).toDataURL('image/png'),
    setSeed: (seed: number) => controller.rng.setSeed(seed),
    pause: () => {
      controller.manualStepping = true;
    },
    resume: () => {
      controller.manualStepping = false;
    },
    step: (ms: number) => {
      controller.advance(ms);
      return snapshot(controller);
    },
    loadLevel: (number: number) => controller.startStandardLevel(number),
    godMode: (on = true) => {
      controller.game.godMode = on;
    },
    steer: (player: number, dir: Direction) => controller.game.steer(player, dir),
    setCell: (row: number, col: number, code: number) => controller.game.field.set(row, col, code),
    /** Removes pellets in row-major order, keeping the last `keep` ones. */
    clearPellets: (keep = 0) => {
      const { field } = controller.game;
      let toClear = controller.game.pellets - keep;
      for (let i = 0; i < field.cells.length && toClear > 0; i++) {
        if (field.cells[i] === Cell.Pellet) {
          field.cells[i] = Cell.Empty;
          controller.game.pellets--;
          toClear--;
        }
      }
    },
  };
  (window as unknown as { __game: typeof api }).__game = api;
}
