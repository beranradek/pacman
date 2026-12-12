import { Dialog } from './dialog';
import { h, place } from './dom';
import { dialogTextWidth as textWidth, wrapText } from './textWrap';

export type MessageIcon = 'warning' | 'error' | 'question';

const SVG_START = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">';
const svg = (body: string): string => `data:image/svg+xml,${encodeURIComponent(`${SVG_START}${body}</svg>`)}`;

/** Classic system icons of message boxes (drawn here; the original used the Windows ones). */
const ICONS: Record<MessageIcon, string> = {
  warning: svg(
    '<path d="M16 2.5L30.5 28.5H1.5Z" fill="#ffd800" stroke="#000" stroke-linejoin="round"/>' +
      '<path d="M14.5 10h3l-.5 10h-2z" fill="#000"/><rect x="14.5" y="22" width="3" height="3" fill="#000"/>',
  ),
  error: svg(
    '<circle cx="16" cy="16" r="14.5" fill="#e00000" stroke="#800000"/>' +
      '<path d="M10 10L22 22M22 10L10 22" stroke="#fff" stroke-width="3.5"/>',
  ),
  question: svg(
    '<circle cx="16" cy="16" r="14.5" fill="#fff" stroke="#000"/>' +
      '<path d="M11.5 12.5a4.5 4.5 0 1 1 6.5 4c-1.5 1-2 1.5-2 3.5" fill="none" stroke="#0000c0" stroke-width="3"/>' +
      '<rect x="14.5" y="22" width="3" height="3" fill="#0000c0"/>',
  ),
};

export interface MessageButton<T extends string> {
  result: T;
  caption: string;
}

export interface MessageBoxOptions<T extends string> {
  text: string;
  title: string;
  icon: MessageIcon;
  buttons: readonly MessageButton<T>[];
  /** Result of Esc and the close button. */
  cancelResult: T;
}

const LINE_HEIGHT = 13;
const MAX_TEXT_WIDTH = 420;
const TEXT_LEFT = 56;
const BUTTON_WIDTH = 75;
const BUTTON_GAP = 6;

/** Message box with an icon and any buttons (Delphi MessageDlg); the first button is the default one. */
export function showMessageBox<T extends string>(options: MessageBoxOptions<T>): Promise<T> {
  const lines = wrapText(options.text, MAX_TEXT_WIDTH);
  const textW = Math.max(...lines.map(textWidth));
  const buttonsW = options.buttons.length * (BUTTON_WIDTH + BUTTON_GAP) - BUTTON_GAP;
  const width = Math.max(TEXT_LEFT + textW + 16, buttonsW + 32);
  const textTop = lines.length === 1 ? 20 : 14;
  const buttonTop = Math.max(46, textTop + lines.length * LINE_HEIGHT) + 14;
  const dialog = new Dialog<T>({ title: options.title, width, height: buttonTop + 25 + 12, cancelResult: options.cancelResult });
  const icon = place(h('img', { attrs: { src: ICONS[options.icon], alt: '', width: '32', height: '32' } }), 14, 12);
  const message = place(h('div', { className: 'message-text', text: lines.join('\n') }), TEXT_LEFT, textTop);
  dialog.client.append(icon, message);
  const left = Math.round((width - buttonsW) / 2);
  options.buttons.forEach((b, i) => {
    const btn = h('button', { className: 'button', text: b.caption, attrs: { type: 'button' } });
    place(btn, left + i * (BUTTON_WIDTH + BUTTON_GAP), buttonTop, BUTTON_WIDTH, 25);
    dialog.addButton(btn, b.result, i === 0);
  });
  return dialog.open();
}
