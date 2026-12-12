import { TILE } from '../core/constants';

/** Original paint box HPlocha: 782 x 516 px. Everything is drawn into it at 1:1 and scaled afterwards. */
export const SCREEN_WIDTH = 782;
export const SCREEN_HEIGHT = 516;

export interface Point {
  x: number;
  y: number;
}

export interface Rect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface ScreenLayout {
  /** Top-left pixel of the field. */
  field: Point;
  fieldWidth: number;
  fieldHeight: number;
  header: Rect;
  title: Point;
  clockBox: Rect;
  clock: Point;
  pause: Point;
  /** Player panels 1..4: name at (x, y), points at (x, y + 20), lives from (x + 120, y). */
  panels: Point[];
}

/** Width of one player panel (name and points, then the life icons from x + 120). */
export const PANEL_WIDTH = 234;
/** Header and panel area at least as wide as two panels side by side (18 columns). */
export const MIN_FRAME_WIDTH = 2 * PANEL_WIDTH;

/**
 * Positions from the original KresliMapu / NactiLevel (reference/ORIGINAL_BEHAVIOR.md, 1.1 and 10.1). The
 * original used the field width for the header and the panels, so maps narrower than 18 columns drew the panels
 * over each other; here the header and panels keep at least MIN_FRAME_WIDTH and the field is centred under them.
 */
export function computeLayout(rows: number, cols: number): ScreenLayout {
  const fieldWidth = cols * TILE;
  const fieldHeight = rows * TILE;
  const frameWidth = Math.max(fieldWidth, MIN_FRAME_WIDTH);
  const left = Math.trunc(Math.abs(SCREEN_WIDTH - frameWidth) / 2);
  const top = Math.trunc(Math.abs(SCREEN_HEIGHT - fieldHeight) / 2) + 10;
  const right = left + frameWidth;
  const fieldLeft = left + Math.trunc((frameWidth - fieldWidth) / 2);
  const clockX = right - 53;
  const clockY = top - 66;
  return {
    field: { x: fieldLeft, y: top },
    fieldWidth,
    fieldHeight,
    header: { left, top: top - 72, right, bottom: top - 50 },
    title: { x: left + 4, y: top - 70 },
    clockBox: { left: clockX - 5, top: clockY - 5, right: clockX + 53, bottom: clockY + 16 },
    clock: { x: clockX, y: clockY - 4 },
    pause: { x: right - 120, y: top - 70 },
    panels: [
      { x: left, y: top - 46 },
      { x: right - PANEL_WIDTH, y: top - 46 },
      { x: left, y: top + fieldHeight + 5 },
      { x: right - PANEL_WIDTH, y: top + fieldHeight + 5 },
    ],
  };
}

