import { h, place, uniqueId } from './dom';

/** Single-selection list box (Delphi TListBox) with keyboard navigation; the selected row is the active descendant. */
export class ListBox {
  readonly element: HTMLDivElement;
  private readonly rows: HTMLDivElement[];
  private selected = -1;
  /** Called on double click or Enter. */
  onActivate: () => void = () => undefined;

  constructor(items: readonly string[], labelledBy: HTMLElement, left: number, top: number, width: number, height: number) {
    labelledBy.id ||= uniqueId('label');
    const attrs = { tabindex: '0', role: 'listbox', 'aria-labelledby': labelledBy.id };
    this.element = place(h('div', { className: 'listbox', attrs }), left, top, width, height);
    this.rows = items.map((text, i) => {
      const row = h('div', { className: 'list-item', text, attrs: { role: 'option', id: uniqueId('option'), 'aria-selected': 'false' } });
      row.addEventListener('mousedown', () => this.select(i));
      row.addEventListener('dblclick', () => this.onActivate());
      return row;
    });
    this.element.append(...this.rows);
    this.element.addEventListener('keydown', (e) => this.onKeyDown(e));
  }

  get selectedIndex(): number {
    return this.selected;
  }

  select(index: number): void {
    if (index < 0 || index >= this.rows.length) return;
    const previous = this.rows[this.selected];
    previous?.classList.remove('selected');
    previous?.setAttribute('aria-selected', 'false');
    this.selected = index;
    const row = this.rows[index];
    row.classList.add('selected');
    row.setAttribute('aria-selected', 'true');
    this.element.setAttribute('aria-activedescendant', row.id);
    const top = row.offsetTop - this.element.clientTop;
    if (top < this.element.scrollTop) this.element.scrollTop = top;
    else if (top + row.offsetHeight > this.element.scrollTop + this.element.clientHeight) {
      this.element.scrollTop = top + row.offsetHeight - this.element.clientHeight;
    }
  }

  private onKeyDown(e: KeyboardEvent): void {
    const page = Math.max(1, Math.floor(this.element.clientHeight / 13) - 1);
    const moves: Record<string, number> = {
      ArrowUp: this.selected - 1,
      ArrowDown: this.selected + 1,
      PageUp: this.selected - page,
      PageDown: this.selected + page,
      Home: 0,
      End: this.rows.length - 1,
    };
    if (e.key in moves) {
      e.preventDefault();
      this.select(Math.max(0, Math.min(this.rows.length - 1, moves[e.key])));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      this.onActivate();
    }
  }
}
