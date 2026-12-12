/** An integer scale is used when it keeps at least this share of the best fitting size. */
const INTEGER_SCALE_MIN_SHARE = 0.85;

/**
 * Device pixels per original pixel for content of the given original size in an area of the given device-pixel
 * size: an integer scale (crisp pixels) when it is not much smaller than the best fit, otherwise the best fit.
 */
export function fitScale(availableWidth: number, availableHeight: number, contentWidth: number, contentHeight: number): number {
  const fit = Math.min(availableWidth / contentWidth, availableHeight / contentHeight);
  if (fit < 1) return fit;
  const integer = Math.floor(fit);
  return integer / fit >= INTEGER_SCALE_MIN_SHARE ? integer : fit;
}

/** Rounds a CSS pixel position to whole device pixels (a half-pixel position blurs pixel art and pixel fonts). */
export function snapToDevicePixels(cssPx: number, dpr = window.devicePixelRatio || 1): number {
  return Math.round(cssPx * dpr) / dpr;
}
