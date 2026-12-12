/**
 * Minimal emulation of the GDI primitives the original used for pacmen and monsters (pen colour = brush colour,
 * pen width 1, no anti-aliasing). Shapes cover the half-open box [l, r) x [t, b) like GDI.
 * Checked against the original screenshot: monsters match pixel for pixel, the pacman pie within 4 pixels.
 */

import type { Rgb } from './colors';

export class PixelImage {
  readonly width: number;
  readonly height: number;
  /** RGBA, fully transparent where nothing was drawn. */
  readonly data: Uint8ClampedArray;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
    this.data = new Uint8ClampedArray(width * height * 4);
  }

  setPixel(x: number, y: number, [r, g, b]: Rgb): void {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
    const i = (y * this.width + x) * 4;
    this.data[i] = r;
    this.data[i + 1] = g;
    this.data[i + 2] = b;
    this.data[i + 3] = 255;
  }

  /** RGB hex of a pixel or null when transparent (for tests). */
  pixel(x: number, y: number): string | null {
    const i = (y * this.width + x) * 4;
    if (this.data[i + 3] === 0) return null;
    return [0, 1, 2].map((k) => this.data[i + k].toString(16).padStart(2, '0')).join('');
  }

  rectangle(l: number, t: number, r: number, b: number, color: Rgb): void {
    for (let y = t; y < b; y++) for (let x = l; x < r; x++) this.setPixel(x, y, color);
  }

  ellipse(l: number, t: number, r: number, b: number, color: Rgb): void {
    this.forEllipsePixels(l, t, r, b, (x, y) => this.setPixel(x, y, color));
  }

  /** Pie wedge: the part of the ellipse from radial (x3, y3) counter-clockwise to radial (x4, y4). */
  pie(l: number, t: number, r: number, b: number, x3: number, y3: number, x4: number, y4: number, color: Rgb): void {
    const cx = (l + r) / 2;
    const cy = (t + b) / 2;
    const start = screenAngle(x3 - cx, y3 - cy);
    const span = normalizeAngle(screenAngle(x4 - cx, y4 - cy) - start);
    this.forEllipsePixels(l, t, r, b, (x, y) => {
      if (normalizeAngle(screenAngle(x + 0.5 - cx, y + 0.5 - cy) - start) <= span) this.setPixel(x, y, color);
    });
  }

  /** Filled polygon with its outline (pixel centres inside, edges drawn with truncated coordinates). */
  polygon(points: readonly (readonly [number, number])[], color: Rgb): void {
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    for (let y = Math.min(...ys); y <= Math.max(...ys); y++) {
      for (let x = Math.min(...xs); x <= Math.max(...xs); x++) {
        if (insidePolygon(points, x + 0.5, y + 0.5)) this.setPixel(x, y, color);
      }
    }
    points.forEach((a, i) => {
      const b = points[(i + 1) % points.length];
      this.line(a[0], a[1], b[0], b[1], color);
    });
  }

  private line(x0: number, y0: number, x1: number, y1: number, color: Rgb): void {
    const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
    for (let i = 0; i <= steps; i++) {
      const k = steps === 0 ? 0 : i / steps;
      this.setPixel(Math.floor(x0 + (x1 - x0) * k), Math.floor(y0 + (y1 - y0) * k), color);
    }
  }

  private forEllipsePixels(l: number, t: number, r: number, b: number, visit: (x: number, y: number) => void): void {
    const cx = (l + r) / 2;
    const cy = (t + b) / 2;
    const rx = (r - l) / 2;
    const ry = (b - t) / 2;
    for (let y = t; y < b; y++) {
      for (let x = l; x < r; x++) {
        const dx = (x + 0.5 - cx) / rx;
        const dy = (y + 0.5 - cy) / ry;
        if (dx * dx + dy * dy <= 1) visit(x, y);
      }
    }
  }
}

/** Angle of a screen vector (y grows down) measured counter-clockwise as seen on screen. */
function screenAngle(dx: number, dy: number): number {
  return normalizeAngle(Math.atan2(-dy, dx));
}

function normalizeAngle(a: number): number {
  const full = 2 * Math.PI;
  return ((a % full) + full) % full;
}

function insidePolygon(points: readonly (readonly [number, number])[], x: number, y: number): boolean {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const [xi, yi] = points[i];
    const [xj, yj] = points[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}

/** Copies a pixel image into a canvas (for drawing with drawImage). */
export function toCanvas(img: PixelImage): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is not available.');
  ctx.putImageData(new ImageData(new Uint8ClampedArray(img.data), img.width, img.height), 0, 0);
  return canvas;
}
