import { Dir, type Direction } from '../core/constants';

/** Key bindings per player: for each direction (up, down, left, right) a list of KeyboardEvent.code values. */
export type PlayerKeys = [string[], string[], string[], string[]];

export const DIRECTION_ORDER: readonly Direction[] = [Dir.Up, Dir.Down, Dir.Left, Dir.Right];

export const DEFAULT_KEYS: readonly PlayerKeys[] = [
  [['KeyW'], ['KeyS'], ['KeyA'], ['KeyD']],
  [['ArrowUp'], ['ArrowDown'], ['ArrowLeft'], ['ArrowRight']],
  [['KeyI'], ['KeyK'], ['KeyJ'], ['KeyL']],
  [
    ['Numpad5', 'Digit5'],
    ['Numpad2', 'Digit2'],
    ['Numpad1', 'Digit1'],
    ['Numpad3', 'Digit3'],
  ],
];

/** Keys with a fixed meaning (pause, end game, dialogs, browser) that cannot steer a pacman. */
const RESERVED_CODES = new Set(['KeyP', 'Pause', 'Escape', 'Tab', 'Enter', 'NumpadEnter', 'CapsLock', 'NumLock', 'ContextMenu']);
const MODIFIER_PREFIXES = ['Shift', 'Control', 'Alt', 'Meta', 'OS'];

/** True for keys that cannot be used as direction keys: modifiers, function keys and the game's own keys. */
export function isReservedKey(code: string): boolean {
  return (
    code === '' ||
    RESERVED_CODES.has(code) ||
    /^F\d+$/.test(code) ||
    MODIFIER_PREFIXES.some((prefix) => code.startsWith(prefix))
  );
}

export function cloneKeys(keys: readonly PlayerKeys[]): PlayerKeys[] {
  return keys.map((k) => k.map((codes) => [...codes]) as PlayerKeys);
}

/** Short readable key name, e.g. "W", "Up", "Num5". */
export function keyLabel(code: string): string {
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return `Num${code.slice(6)}`;
  if (code.startsWith('Arrow')) return code.slice(5);
  return code;
}

export function playerKeysLabel(keys: PlayerKeys): string {
  return keys.map((codes) => keyLabel(codes[0] ?? '?')).join(', ');
}
