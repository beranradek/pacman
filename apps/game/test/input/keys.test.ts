import { describe, expect, it } from 'vitest';
import { Dir } from '../../src/core/constants';
import { findPlayerDirection } from '../../src/input/keys';
import { DEFAULT_KEYS, cloneKeys, isReservedKey } from '../../src/shared/keyBindings';

describe('key mapping', () => {
  const keys = cloneKeys(DEFAULT_KEYS);

  it('maps default keys to players and accepts digits for player 4', () => {
    expect(findPlayerDirection(keys, 4, 'KeyW')).toEqual({ player: 0, dir: Dir.Up });
    expect(findPlayerDirection(keys, 4, 'ArrowLeft')).toEqual({ player: 1, dir: Dir.Left });
    expect(findPlayerDirection(keys, 4, 'Digit3')).toEqual({ player: 3, dir: Dir.Right });
    expect(findPlayerDirection(keys, 4, 'Numpad2')).toEqual({ player: 3, dir: Dir.Down });
  });

  it('ignores keys of players that are not playing', () => {
    expect(findPlayerDirection(keys, 2, 'KeyI')).toBeNull();
  });

  it('gives a shared key to the first player that owns it and is alive', () => {
    const shared = cloneKeys(DEFAULT_KEYS);
    shared[1][0] = ['KeyW'];
    expect(findPlayerDirection(shared, 2, 'KeyW')).toEqual({ player: 0, dir: Dir.Up });
    expect(findPlayerDirection(shared, 2, 'KeyW', (p) => p !== 0)).toEqual({ player: 1, dir: Dir.Up });
    expect(findPlayerDirection(shared, 2, 'KeyW', () => false)).toBeNull();
  });
});

describe('reserved keys', () => {
  it('rejects modifiers, function keys and the game keys as direction keys', () => {
    for (const code of ['ShiftLeft', 'ControlRight', 'AltLeft', 'MetaLeft', 'F1', 'F5', 'F12', 'KeyP', 'Pause', 'Escape', 'Tab']) {
      expect(isReservedKey(code), code).toBe(true);
    }
  });

  it('accepts letters, digits, arrows and the numeric keypad', () => {
    for (const code of ['KeyW', 'KeyF', 'Digit5', 'ArrowUp', 'Numpad5', 'Space']) expect(isReservedKey(code), code).toBe(false);
  });
});
