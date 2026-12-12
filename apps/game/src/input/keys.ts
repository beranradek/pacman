import type { Direction } from '../core/constants';
import { DIRECTION_ORDER, type PlayerKeys } from '../shared/keyBindings';

/**
 * Player and direction for a key: the first player (in order) that owns the key and can steer (is alive), like
 * the original FormKeyDown.
 */
export function findPlayerDirection(
  keys: readonly PlayerKeys[],
  playerCount: number,
  code: string,
  canSteer: (player: number) => boolean = () => true,
): { player: number; dir: Direction } | null {
  for (let player = 0; player < playerCount; player++) {
    const d = keys[player].findIndex((codes) => codes.includes(code));
    if (d >= 0 && canSteer(player)) return { player, dir: DIRECTION_ORDER[d] };
  }
  return null;
}
