/** Clock text like Delphi TimeToStr with the "h:mm:ss" long time format, e.g. 0:00:04. */
export function formatClock(ms: number): string {
  const total = Math.floor(ms / 1000);
  const two = (n: number): string => String(n).padStart(2, '0');
  return `${Math.floor(total / 3600)}:${two(Math.floor(total / 60) % 60)}:${two(total % 60)}`;
}
