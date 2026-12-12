export type Rgb = readonly [number, number, number];

/** Delphi TColor ($00BBGGRR) to RGB. */
export function tcolor(value: number): Rgb {
  return [value & 0xff, (value >> 8) & 0xff, (value >> 16) & 0xff];
}

/** Player colours of the original (TColors), used by the sprites and the scoreboard. */
export const PLAYER_COLORS: readonly Rgb[] = [0x00ffff, 0xc0dcc0, 0xf0caa6, 0x1c8dff].map(tcolor);
