/** Font of dialog texts (the same as --ui-font in styles.css). */
const FONT = '13px PacSans8, sans-serif';

export type MeasureText = (text: string) => number;

let measureContext: CanvasRenderingContext2D | null = null;

/** Width of a dialog text in px (canvas measure; an estimate when there is no canvas). */
export function dialogTextWidth(text: string): number {
  measureContext ??= document.createElement('canvas').getContext('2d');
  if (!measureContext) return text.length * 6;
  measureContext.font = FONT;
  return Math.ceil(measureContext.measureText(text).width);
}

/** Splits the text into lines of at most `maxWidth` px (at spaces; '\n' starts a new line). */
export function wrapText(text: string, maxWidth: number, measure: MeasureText = dialogTextWidth): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split('\n')) {
    let line = '';
    for (const word of paragraph.split(' ')) {
      const candidate = line ? `${line} ${word}` : word;
      if (line && measure(candidate) > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    lines.push(line);
  }
  return lines;
}
