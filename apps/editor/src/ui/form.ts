import { h, label, place, uniqueId } from '@pacman/ui-classic';
import { toolbarIconUrl } from '../assets';
import { Tool, toolName } from '../model/cells';
import { MAX_NAME_LENGTH } from '../model/state';

/** Original main form TEditor below the menu bar (client 781 x 588 minus the 19 px menu bar). */
export const FORM_WIDTH = 781;
export const FORM_HEIGHT = 569;
/** Paint box Ed position. */
export const MAP_LEFT = 0;
export const MAP_TOP = 128;
/** The toolbar draws its etched top line 2 px above its client area. */
const TOOLBAR_CLIENT_TOP = 2;

export type FileAction = 'new' | 'open' | 'save' | 'exit';

interface ToolbarButtonDef {
  left: number;
  icon: string;
  title: string;
  command: { tool: number } | { action: FileAction };
}

const wall = (n: number, left: number): ToolbarButtonDef => ({ left, icon: `wall${n}`, title: toolName(n), command: { tool: n } });
const pacman = (n: number, left: number): ToolbarButtonDef => ({
  left,
  icon: `pacman${n}`,
  title: toolName(Tool.Pacman1 + n - 1),
  command: { tool: Tool.Pacman1 + n - 1 },
});

/** DFM ToolBar1: buttons 23 x 22 (Left, image), separators drawn as a 1 px line. */
const TOOLBAR_BUTTONS: ToolbarButtonDef[] = [
  { left: 0, icon: 'new', title: 'New (Alt+N)', command: { action: 'new' } },
  { left: 23, icon: 'open', title: 'Open (Ctrl+O)', command: { action: 'open' } },
  { left: 46, icon: 'save', title: 'Save (Ctrl+S)', command: { action: 'save' } },
  ...[1, 2, 3, 4, 5, 6].map((n) => wall(n, 77 + 23 * (n - 1))),
  { left: 215, icon: 'pellet', title: toolName(Tool.Pellet), command: { tool: Tool.Pellet } },
  ...[1, 2, 3, 4].map((n) => pacman(n, 246 + 23 * (n - 1))),
  { left: 338, icon: 'enemy', title: toolName(Tool.Enemy), command: { tool: Tool.Enemy } },
  { left: 361, icon: 'eraser', title: toolName(Tool.Eraser), command: { tool: Tool.Eraser } },
  { left: 392, icon: 'exit', title: 'Exit (Alt+K)', command: { action: 'exit' } },
];
/** x of the separator lines as rendered (ToolButton5, 11, 12, 19, 21, 20). */
const SEPARATORS = [71, 240, 386, 417, 425, 669];

export interface SpinEdit {
  edit: HTMLInputElement;
  up: HTMLButtonElement;
  down: HTMLButtonElement;
  min: number;
  max: number;
}

export interface EditorForm {
  root: HTMLDivElement;
  /** Text of the "Active tool:" label (original `info`). */
  info: HTMLDivElement;
  name: HTMLInputElement;
  aggression: SpinEdit;
  levelNumber: SpinEdit;
  kindStandard: HTMLInputElement;
  kindMap: HTMLInputElement;
  bonuses: HTMLInputElement[];
}

export interface FormHandlers {
  onTool: (tool: number) => void;
  onAction: (action: FileAction) => void;
}

function toolbar(handlers: FormHandlers, info: HTMLDivElement): HTMLDivElement {
  const bar = place(h('div', { className: 'toolbar', attrs: { role: 'toolbar', 'aria-label': 'Tools' } }), 0, 0, FORM_WIDTH, 25);
  for (const def of TOOLBAR_BUTTONS) {
    const btn = place(
      h('button', { className: 'tool-button', attrs: { type: 'button', title: def.title, 'aria-label': def.title } }, [
        h('img', { attrs: { src: toolbarIconUrl(def.icon), alt: '', width: '16', height: '16', draggable: 'false' } }),
      ]),
      def.left,
      TOOLBAR_CLIENT_TOP + 2,
      23,
      22,
    );
    const command = def.command;
    btn.addEventListener('click', () => ('tool' in command ? handlers.onTool(command.tool) : handlers.onAction(command.action)));
    bar.append(btn);
  }
  for (const x of SEPARATORS) bar.append(place(h('div', { className: 'tool-separator' }), x, 6, 1, 18));
  // Labels InfoText (right-aligned to the separator, the English caption is shorter) and info.
  const caption = place(h('div', { className: 'label', text: 'Active tool:' }), 0, TOOLBAR_CLIENT_TOP + 1);
  caption.style.left = '';
  caption.style.right = `${FORM_WIDTH - 667}px`;
  bar.append(caption, place(info, 673, TOOLBAR_CLIENT_TOP + 1));
  return bar;
}

function textEdit(left: number, top: number, width: number, labelEl: HTMLElement, maxLength: number): HTMLInputElement {
  const id = uniqueId('edit');
  const attrs = { type: 'text', id, name: id, maxlength: String(maxLength), spellcheck: 'false', autocomplete: 'off' };
  const edit = place(h('input', { className: 'edit', attrs }), left, top, width, 21);
  labelEl.replaceWith(labelFor(labelEl, id));
  return edit;
}

/** A label element bound to a control (clicking it focuses or toggles the control). */
function labelFor(labelEl: HTMLElement, id: string): HTMLLabelElement {
  const el = h('label', { className: labelEl.className, text: labelEl.textContent ?? '', attrs: { for: id } });
  el.style.cssText = labelEl.style.cssText;
  return el;
}

function spinEdit(root: HTMLElement, caption: string, captionTop: number, top: number, min: number, max: number): SpinEdit {
  const captionEl = label(caption, 8, captionTop);
  root.append(captionEl);
  const edit = textEdit(169, top, 80, captionEl, 3);
  edit.inputMode = 'numeric';
  const holder = place(h('div', { className: 'updown' }), 249, top, 16, 21);
  const name = caption.replace(/:$/, '');
  const up = h('button', { className: 'updown-button up', attrs: { type: 'button', tabindex: '-1', 'aria-label': `${name} up` } });
  const down = h('button', { className: 'updown-button down', attrs: { type: 'button', tabindex: '-1', 'aria-label': `${name} down` } });
  holder.append(up, down);
  root.append(edit, holder);
  return { edit, up, down, min, max };
}

function levelTypeGroup(root: HTMLElement): { standard: HTMLInputElement; map: HTMLInputElement } {
  const group = place(h('div', { className: 'groupbox', attrs: { role: 'radiogroup', 'aria-label': 'Level type' } }), 280, 32, 121, 73);
  group.append(h('span', { className: 'groupbox-caption', text: 'Level type' }));
  const radio = (text: string, top: number): HTMLInputElement => {
    const input = h('input', { attrs: { type: 'radio', name: 'level-type', id: uniqueId('level-type'), value: text } });
    group.append(place(h('label', { className: 'radio' }, [input, text]), 8, top));
    return input;
  };
  const standard = radio('standard level', 15);
  const map = radio('map', 42);
  root.append(group);
  return { standard, map };
}

const BONUS_LABELS: [string, number, number][] = [
  ['"Eating" enemies', 512, 40],
  ['Slowing enemies', 512, 64],
  ['Invisibility', 512, 88],
  ['Lives', 648, 40],
  ['Points', 648, 64],
];

function bonusBoxes(root: HTMLElement): HTMLInputElement[] {
  root.append(label('Bonuses in level:', 416, 45));
  return BONUS_LABELS.map(([text, left, top]) => {
    const id = uniqueId('bonus');
    const box = place(h('input', { className: 'checkbox', attrs: { type: 'checkbox', id, name: id } }), left, top + 1);
    root.append(box, labelFor(label(text, left + 24, top), id));
    return box;
  });
}

/** Builds the main form in the original coordinates (toolbar, property controls, note lines). */
export function buildForm(handlers: FormHandlers): EditorForm {
  const root = h('div', { className: 'form' });
  const info = h('div', { className: 'label', attrs: { 'aria-live': 'polite' } });
  root.append(toolbar(handlers, info));
  const nameLabel = label('Level name:', 8, 40);
  root.append(nameLabel);
  const name = textEdit(104, 40, 161, nameLabel, MAX_NAME_LENGTH);
  root.append(name);
  const aggression = spinEdit(root, 'Enemy aggression:', 72, 68, 1, 5);
  const levelNumber = spinEdit(root, 'Standard level number:', 104, 100, 1, 50);
  const { standard, map } = levelTypeGroup(root);
  const bonuses = bonusBoxes(root);
  const note = (text: string, left: number, top: number) => {
    const el = label(text, left, top);
    el.classList.add('note');
    return el;
  };
  root.append(
    note('Note: Save levels as .lvl files.', 16, 528),
    note(' Load a custom level in the game with Game > Load map (F3).', 48, 544),
  );
  return { root, info, name, aggression, levelNumber, kindStandard: standard, kindMap: map, bonuses };
}
