import { h } from './dom';
import { dialogTextWidth, wrapText } from './textWrap';

/** Window event an app sends after the UI scale (--ui-zoom) or the main area position changed; dialogs re-centre. */
export const LAYOUT_EVENT = 'classic:layout';
export interface DialogDefaults {
  /** Icon of the title bars (the program icon of the app). */
  icon: string;
  /** Title of message boxes. */
  title: string;
  /** Area the dialogs are centred over (the whole window when null). */
  area: HTMLElement | null;
  /** Bar at the top of the window (the menu bar) that dialogs must not cover. */
  topBar: HTMLElement | null;
}

const defaults: DialogDefaults = { icon: '', title: '', area: null, topBar: null };

/** Free space kept between a dialog and the top bar or the window bottom, in CSS pixels. */
const WINDOW_MARGIN = 8;

/** Vertical window range a dialog may use: below the top bar, with a margin; the whole window if that is too small. */
function verticalRange(minHeight: number): { top: number; bottom: number } {
  const top = (defaults.topBar?.getBoundingClientRect().bottom ?? 0) + WINDOW_MARGIN;
  const bottom = window.innerHeight - WINDOW_MARGIN;
  return bottom - top >= minHeight ? { top, bottom } : { top: 0, bottom: window.innerHeight };
}

/** App-wide dialog settings; call once at start-up. */
export function configureDialogs(options: Partial<DialogDefaults>): void {
  Object.assign(defaults, options);
}

const openDialogs: Dialog<unknown>[] = [];

/**
 * Esc / Enter / F-keys go to the top-most dialog from one document listener, so they work even when a click on a
 * label moved the focus out of the dialog. Edits that capture keys (key redefinition, list box) stop propagation.
 */
let keyRouterInstalled = false;

function installKeyRouter(): void {
  if (keyRouterInstalled) return;
  keyRouterInstalled = true;
  document.addEventListener('keydown', (e) => openDialogs.at(-1)?.handleKey(e));
}

/** True while any modal dialog is shown (the game is paused and ignores keys). */
export function isModalOpen(): boolean {
  return openDialogs.length > 0;
}

export interface DialogOptions<T> {
  title: string;
  /** Client area size from the original form (DFM Width - 8, Height - 34). */
  width: number;
  height: number;
  /** Result when closed by Esc or the title bar close button. */
  cancelResult: T;
  /**
   * Lets the content follow a lower client height when the dialog is taller than the window (e.g. a shorter text
   * box), down to `minHeight`. Below that, or without it, the client area scrolls.
   */
  shrink?: { minHeight: number; apply: (height: number) => void };
}

/** Modal dialog in the classic Windows look. Content is placed into `client` in original form coordinates. */
export class Dialog<T> {
  readonly client: HTMLDivElement;
  /** Button activated by Enter. */
  defaultButton: HTMLButtonElement | null = null;
  private readonly backdrop: HTMLDivElement;
  private readonly frame: HTMLDivElement;
  /** Unzoomed holder of the zoomed frame, so the position stays on whole pixels. */
  private readonly holder: HTMLDivElement;
  private readonly options: DialogOptions<T>;
  private readonly onResize = (): void => this.layout();
  private clientHeight: number;
  private resolve: ((value: T) => void) | null = null;

  constructor(options: DialogOptions<T>) {
    this.options = options;
    this.clientHeight = options.height;
    this.client = h('div', { className: 'dialog-client' });
    this.client.style.width = `${options.width}px`;
    this.client.style.height = `${options.height}px`;
    const close = h('button', { className: 'button dialog-close', text: 'x', attrs: { type: 'button', 'aria-label': 'Close' } });
    close.addEventListener('click', () => this.close(options.cancelResult));
    const title = h('div', { className: 'dialog-title' }, [
      h('span', { className: 'dialog-title-text' }, [
        h('img', { attrs: { src: defaults.icon, alt: '' } }),
        h('span', { text: options.title }),
      ]),
      close,
    ]);
    this.frame = h('div', { className: 'dialog', attrs: { role: 'dialog', 'aria-label': options.title } }, [
      title,
      this.client,
    ]);
    this.holder = h('div', { className: 'dialog-holder' }, [this.frame]);
    this.backdrop = h('div', { className: 'modal-backdrop' }, [this.holder]);
    // Keep the focus inside the dialog when a non-focusable part (label, background) is clicked.
    this.frame.tabIndex = -1;
    this.backdrop.addEventListener('mousedown', (e) => {
      if (!(e.target instanceof Element) || !e.target.closest('button, input, select, label, .memo, [tabindex="0"]')) {
        e.preventDefault();
        if (!this.frame.contains(document.activeElement)) this.frame.focus();
      }
    });
  }

  /** Adds a button that closes the dialog with `result`; or runs `action` (which may close it) when given. */
  addButton(btn: HTMLButtonElement, result: T | { action: () => void }, isDefault = false): HTMLButtonElement {
    btn.addEventListener('click', () => {
      if (typeof result === 'object' && result !== null && 'action' in result) result.action();
      else this.close(result as T);
    });
    if (isDefault) {
      btn.classList.add('default');
      this.defaultButton = btn;
    }
    this.client.append(btn);
    return btn;
  }

  open(focus?: HTMLElement): Promise<T> {
    installKeyRouter();
    (document.getElementById('modal-root') ?? document.body).append(this.backdrop);
    openDialogs.push(this as Dialog<unknown>);
    this.layout();
    window.addEventListener(LAYOUT_EVENT, this.onResize);
    (focus ?? this.defaultButton ?? this.client.querySelector<HTMLElement>('button, input, select'))?.focus();
    return new Promise<T>((resolve) => {
      this.resolve = resolve;
    });
  }

  close(result: T): void {
    if (!this.resolve) return;
    this.backdrop.remove();
    window.removeEventListener(LAYOUT_EVENT, this.onResize);
    openDialogs.splice(openDialogs.indexOf(this as Dialog<unknown>), 1);
    const resolve = this.resolve;
    this.resolve = null;
    resolve(result);
  }

  private layout(): void {
    this.fitHeight();
    this.centre();
  }

  /**
   * Makes the dialog no taller than the free window range (see verticalRange): the content shrinks (see
   * DialogOptions.shrink) or scrolls.
   */
  private fitHeight(): void {
    const { height, shrink } = this.options;
    const zoom = Number(getComputedStyle(this.frame).zoom) || 1;
    const chromeHeight = this.frame.getBoundingClientRect().height / zoom - this.clientHeight;
    const range = verticalRange((chromeHeight + (shrink?.minHeight ?? height)) * zoom);
    const available = Math.floor((range.bottom - range.top) / zoom - chromeHeight);
    // Height the content is laid out for, and the visible client height (lower when even that does not fit).
    const contentHeight = Math.min(height, Math.max(shrink?.minHeight ?? height, available));
    this.clientHeight = available > 0 ? Math.min(contentHeight, available) : contentHeight;
    shrink?.apply(contentHeight);
    this.client.style.height = `${this.clientHeight}px`;
    this.client.style.overflowY = this.clientHeight < contentHeight ? 'auto' : '';
  }

  /** Centres over the game area on whole device pixels (a half-pixel position blurs the pixel font). */
  private centre(): void {
    const area = defaults.area?.getBoundingClientRect() ?? new DOMRect(0, 0, innerWidth, innerHeight);
    const size = this.frame.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const range = verticalRange(size.height);
    // Rounded to device pixels, but never so far that the dialog leaves its range.
    const place = (centred: number, min: number, max: number) =>
      Math.max(Math.ceil(min * dpr), Math.min(Math.round(centred * dpr), Math.floor(max * dpr))) / dpr;
    const left = place(area.left + (area.width - size.width) / 2, 0, window.innerWidth - size.width);
    const top = place(area.top + (area.height - size.height) / 2, range.top, range.bottom - size.height);
    this.holder.style.left = `${left}px`;
    this.holder.style.top = `${top}px`;
  }

  /** Tab and Shift+Tab cycle through the dialog's controls only. */
  private trapFocus(e: KeyboardEvent): void {
    const controls = [...this.frame.querySelectorAll<HTMLElement>('button, input, select, [tabindex="0"]')].filter(
      (el) => !el.hasAttribute('disabled') && el.offsetParent !== null && !el.classList.contains('dialog-close'),
    );
    if (controls.length === 0) return;
    const index = controls.indexOf(document.activeElement as HTMLElement);
    const next = e.shiftKey ? (index <= 0 ? controls.length - 1 : index - 1) : (index + 1) % controls.length;
    e.preventDefault();
    controls[next].focus();
  }

  /** Key handling of the top-most dialog (see the document listener above). */
  handleKey(e: KeyboardEvent): void {
    e.stopPropagation();
    if (e.key === 'Escape') {
      e.preventDefault();
      this.close(this.options.cancelResult);
    } else if (e.key === 'Tab') {
      this.trapFocus(e);
    } else if (e.key === 'Enter' && !(e.target instanceof HTMLButtonElement) && this.defaultButton) {
      e.preventDefault();
      this.defaultButton.click();
    } else if ((e.key.startsWith('F') && e.key.length > 1) || (e.altKey && /^Key[A-Z]$/.test(e.code))) {
      // Keep browser function keys (F1 help, F5 reload ...) and the apps' Alt shortcuts from acting while a
      // dialog is open.
      e.preventDefault();
    }
  }
}

/** Simple message box (Delphi ShowMessage). */
export function showMessage(text: string, title = defaults.title): Promise<void> {
  const { width, height, lines } = messageSize(text, 180);
  const dialog = new Dialog<void>({ title, width, height, cancelResult: undefined });
  dialog.client.append(messageText(lines));
  dialog.addButton(dialogButton('OK', Math.round((width - 75) / 2), height - 34), undefined, true);
  return dialog.open();
}

const MESSAGE_MAX_TEXT_WIDTH = 420;
const MESSAGE_LINE_HEIGHT = 13;

/** Size of a message box: long texts wrap, so the box grows in height instead of cutting the text. */
function messageSize(text: string, minWidth: number): { width: number; height: number; lines: string[] } {
  const lines = wrapText(text, MESSAGE_MAX_TEXT_WIDTH);
  const textWidth = Math.max(...lines.map((line) => dialogTextWidth(line)));
  return { width: Math.max(minWidth, textWidth + 40), height: 76 + (lines.length - 1) * MESSAGE_LINE_HEIGHT, lines };
}

function messageText(lines: readonly string[]): HTMLDivElement {
  const message = h('div', { className: 'abs message-text', text: lines.join('\n') });
  Object.assign(message.style, { left: '0', right: '0', top: '14px', textAlign: 'center' });
  return message;
}

function dialogButton(text: string, left: number, top: number): HTMLButtonElement {
  const btn = h('button', { className: 'button abs', text, attrs: { type: 'button' } });
  Object.assign(btn.style, { left: `${left}px`, top: `${top}px`, width: '75px', height: '23px' });
  return btn;
}

/** Yes / No message box; Enter = Yes, Esc = No. */
export function showConfirm(text: string, title = defaults.title): Promise<boolean> {
  const { width, height, lines } = messageSize(text, 200);
  const dialog = new Dialog<boolean>({ title, width, height, cancelResult: false });
  dialog.client.append(messageText(lines));
  const left = Math.round(width / 2 - 75 - 4);
  dialog.addButton(dialogButton('Yes', left, height - 34), true, true);
  dialog.addButton(dialogButton('No', left + 83, height - 34), false);
  return dialog.open();
}
