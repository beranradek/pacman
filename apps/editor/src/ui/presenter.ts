import { LAYOUT_EVENT, fitScale } from '@pacman/ui-classic';
import { FORM_HEIGHT, FORM_WIDTH, MAP_LEFT, MAP_TOP } from './form';
import { MAP_HEIGHT, MAP_WIDTH } from './mapPainter';

/** Free space left, right and below the form, in original pixels (as in the game). */
export const WINDOW_MARGIN = 12;
const MENU_BAR_HEIGHT = 19;
const WINDOW_WIDTH = FORM_WIDTH + 2 * WINDOW_MARGIN;
const WINDOW_HEIGHT = MENU_BAR_HEIGHT + FORM_HEIGHT + WINDOW_MARGIN;

/** Device pixels per original pixel for a browser window of the given device-pixel size. */
export function chooseEditorScale(availableWidth: number, availableHeight: number): number {
  return fitScale(availableWidth, availableHeight, WINDOW_WIDTH, WINDOW_HEIGHT);
}

export interface PresenterElements {
  stage: HTMLElement;
  holder: HTMLElement;
  /** Visible map canvas; it is not zoomed with the form, so its pixels stay on whole device pixels. */
  map: HTMLCanvasElement;
}

/**
 * Scales the editor window to the browser window like the game: the menu bar and the form get the CSS zoom
 * --ui-zoom, the form is centred at the top of the stage on whole device pixels, and the map is shown on its own
 * canvas over the form's paint box area (nearest neighbour at integer scales, "sharp bilinear" otherwise).
 */
export class Presenter {
  private readonly el: PresenterElements;
  private readonly source: HTMLCanvasElement;
  private readonly ctx: CanvasRenderingContext2D;
  private readonly work = document.createElement('canvas');
  private scale = 1;
  private dpr = 0;
  private frameRequested = false;

  constructor(elements: PresenterElements, source: HTMLCanvasElement) {
    this.el = elements;
    this.source = source;
    const ctx = elements.map.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context is not available.');
    this.ctx = ctx;
    window.addEventListener('resize', () => this.resize());
    new ResizeObserver(() => this.resize()).observe(elements.stage);
    // Moving the window to another screen or zooming the page changes devicePixelRatio without a resize event.
    const watchDpr = (): void => {
      if ((window.devicePixelRatio || 1) !== this.dpr) this.resize();
      requestAnimationFrame(watchDpr);
    };
    requestAnimationFrame(watchDpr);
    this.resize();
  }

  /** Converts a pointer position to map pixel coordinates (0..779, 0..389). */
  mapPoint(clientX: number, clientY: number): { x: number; y: number } {
    const rect = this.el.map.getBoundingClientRect();
    return {
      x: Math.floor(((clientX - rect.left) * MAP_WIDTH) / rect.width),
      y: Math.floor(((clientY - rect.top) * MAP_HEIGHT) / rect.height),
    };
  }

  /** Shows the map picture again on the next animation frame. */
  invalidate(): void {
    if (this.frameRequested) return;
    this.frameRequested = true;
    requestAnimationFrame(() => {
      this.frameRequested = false;
      this.present();
    });
  }

  private present(): void {
    const canvas = this.el.map;
    if (Number.isInteger(this.scale)) {
      this.ctx.imageSmoothingEnabled = false;
      this.ctx.drawImage(this.source, 0, 0, canvas.width, canvas.height);
      return;
    }
    const k = Math.max(1, Math.ceil(this.scale));
    const workCtx = this.work.getContext('2d');
    if (!workCtx) return;
    if (this.work.width !== MAP_WIDTH * k) {
      this.work.width = MAP_WIDTH * k;
      this.work.height = MAP_HEIGHT * k;
    }
    workCtx.imageSmoothingEnabled = false;
    workCtx.drawImage(this.source, 0, 0, this.work.width, this.work.height);
    this.ctx.imageSmoothingEnabled = true;
    this.ctx.imageSmoothingQuality = 'high';
    this.ctx.drawImage(this.work, 0, 0, canvas.width, canvas.height);
  }

  private resize(): void {
    const dpr = window.devicePixelRatio || 1;
    this.dpr = dpr;
    this.scale = chooseEditorScale(window.innerWidth * dpr, window.innerHeight * dpr);
    const zoom = this.scale / dpr;
    document.documentElement.style.setProperty('--ui-zoom', String(zoom));
    const { stage, holder, map } = this.el;
    const stageRect = stage.getBoundingClientRect();
    // Positions relative to the stage, rounded so that they fall on whole device pixels of the page.
    const snap = (pageStart: number, offset: number) => Math.round((pageStart + offset) * dpr) / dpr - pageStart;
    const left = snap(stageRect.left, (stageRect.width - FORM_WIDTH * zoom) / 2);
    holder.style.left = `${left}px`;
    holder.style.top = '0px';
    map.width = Math.max(1, Math.round(MAP_WIDTH * this.scale));
    map.height = Math.max(1, Math.round(MAP_HEIGHT * this.scale));
    map.style.width = `${map.width / dpr}px`;
    map.style.height = `${map.height / dpr}px`;
    map.style.left = `${snap(stageRect.left, left + MAP_LEFT * zoom)}px`;
    map.style.top = `${snap(stageRect.top, MAP_TOP * zoom)}px`;
    this.present();
    window.dispatchEvent(new Event(LAYOUT_EVENT));
  }
}
