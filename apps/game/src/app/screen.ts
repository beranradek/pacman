import { LAYOUT_EVENT, fitScale } from '@pacman/ui-classic';
import type { Frame } from '../render/renderer';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../render/layout';
import { TILE } from '../core/constants';

/** Free space around the game area, in original pixels. */
export const WINDOW_MARGIN = 12;
/** Height of the menu bar in original pixels. */
export const MENU_BAR_HEIGHT = 19;
/** The whole original window content: menu bar, paint box and margins. */
const WINDOW_WIDTH = SCREEN_WIDTH + 2 * WINDOW_MARGIN;
const WINDOW_HEIGHT = MENU_BAR_HEIGHT + SCREEN_HEIGHT + 2 * WINDOW_MARGIN;

/** Device pixels per original pixel for a browser window of the given device-pixel size. */
export function chooseScale(availableWidth: number, availableHeight: number): number {
  return fitScale(availableWidth, availableHeight, WINDOW_WIDTH, WINDOW_HEIGHT);
}

function context2d(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is not available.');
  return ctx;
}

/**
 * Shows a frame on the visible canvas, centred on whole device pixels, and scales the menu bar and dialogs
 * (CSS variable --ui-zoom) by the same factor.
 * The frame is composed at an integer working scale (the display scale rounded up) with nearest neighbour:
 * scene, then sprites at their fractional positions rounded to working pixels, then the overlay. A fractional
 * display scale then gets a smooth downscale ("sharp bilinear"), so game pixels keep the same size and sprites
 * move evenly at any refresh rate.
 */
export class ScreenPresenter {
  private readonly canvas: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly stage: HTMLElement;
  private readonly work = document.createElement('canvas');
  private readonly workCtx = context2d(this.work);
  private scale = 1;
  private workScale = 1;
  private dpr = 0;

  constructor(canvas: HTMLCanvasElement, stage: HTMLElement) {
    this.canvas = canvas;
    this.stage = stage;
    this.ctx = context2d(canvas);
    window.addEventListener('resize', () => this.resize());
    new ResizeObserver(() => this.resize()).observe(stage);
    this.resize();
  }

  present(frame: Frame): void {
    // Moving the window to another screen or zooming the page changes devicePixelRatio without any resize event.
    if ((window.devicePixelRatio || 1) !== this.dpr) this.resize();
    const direct = this.workScale === this.scale;
    const ctx = direct ? this.ctx : this.workCtx;
    const k = this.workScale;
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(frame.scene, 0, 0, SCREEN_WIDTH * k, SCREEN_HEIGHT * k);
    for (const s of frame.sprites) ctx.drawImage(s.image, Math.round(s.x * k), Math.round(s.y * k), TILE * k, TILE * k);
    if (frame.overlay) ctx.drawImage(frame.overlay, 0, 0, SCREEN_WIDTH * k, SCREEN_HEIGHT * k);
    if (direct) return;
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
    this.ctx.drawImage(this.work, 0, 0, this.canvas.width, this.canvas.height);
  }

  private resize(): void {
    const dpr = window.devicePixelRatio || 1;
    this.dpr = dpr;
    const scale = chooseScale(window.innerWidth * dpr, window.innerHeight * dpr);
    this.scale = scale;
    document.documentElement.style.setProperty('--ui-zoom', String(scale / dpr));
    this.workScale = Number.isInteger(scale) ? scale : Math.max(1, Math.ceil(scale));
    if (this.work.width !== SCREEN_WIDTH * this.workScale) {
      this.work.width = SCREEN_WIDTH * this.workScale;
      this.work.height = SCREEN_HEIGHT * this.workScale;
    }
    this.canvas.width = Math.max(1, Math.round(SCREEN_WIDTH * scale));
    this.canvas.height = Math.max(1, Math.round(SCREEN_HEIGHT * scale));
    const cssWidth = this.canvas.width / dpr;
    const cssHeight = this.canvas.height / dpr;
    this.canvas.style.width = `${cssWidth}px`;
    this.canvas.style.height = `${cssHeight}px`;
    // Whole device pixels of the page (the zoomed menu bar may end between pixels), otherwise the browser
    // resamples the image once more.
    const stage = this.stage.getBoundingClientRect();
    const snap = (start: number, free: number) => Math.round((start + free / 2) * dpr) / dpr - start;
    this.canvas.style.left = `${snap(stage.left, stage.width - cssWidth)}px`;
    this.canvas.style.top = `${snap(stage.top, stage.height - cssHeight)}px`;
    window.dispatchEvent(new Event(LAYOUT_EVENT));
  }
}
