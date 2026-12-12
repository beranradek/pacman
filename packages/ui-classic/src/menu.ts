import { accessText, h } from './dom';

export interface MenuItemDef {
  caption: string;
  shortcut?: string;
  action: () => void;
}

export interface MenuDef {
  caption: string;
  /** null = separator */
  items: (MenuItemDef | null)[];
}

/** Main menu bar like the original TMainMenu: click opens a menu, hovering switches between open menus. */
export class MenuBar {
  private readonly bar: HTMLElement;
  private readonly titles: HTMLDivElement[] = [];
  private popup: HTMLDivElement | null = null;
  private openIndex = -1;

  constructor(bar: HTMLElement, menus: MenuDef[]) {
    this.bar = bar;
    menus.forEach((menu, i) => {
      const title = h('div', { className: 'menu-title', attrs: { role: 'menuitem' } }, [accessText(menu.caption)]);
      title.addEventListener('mousedown', (e) => {
        e.preventDefault();
        if (this.openIndex === i) this.close();
        else this.open(i, menu);
      });
      title.addEventListener('mouseenter', () => {
        if (this.openIndex >= 0 && this.openIndex !== i) this.open(i, menu);
      });
      this.titles.push(title);
      bar.append(title);
    });
    document.addEventListener('mousedown', (e) => {
      if (this.popup && !this.bar.contains(e.target as Node)) this.close();
    });
  }

  get isOpen(): boolean {
    return this.openIndex >= 0;
  }

  close(): void {
    this.popup?.remove();
    this.popup = null;
    this.titles[this.openIndex]?.classList.remove('open');
    this.openIndex = -1;
  }

  private open(index: number, menu: MenuDef): void {
    this.close();
    this.openIndex = index;
    const title = this.titles[index];
    title.classList.add('open');
    const popup = h('div', { className: 'menu-popup', attrs: { role: 'menu' } });
    popup.style.left = `${title.offsetLeft}px`;
    for (const item of menu.items) {
      if (item === null) {
        popup.append(h('div', { className: 'menu-separator' }));
        continue;
      }
      const row = h('div', { className: 'menu-item', attrs: { role: 'menuitem' } }, [
        accessText(item.caption),
        h('span', { className: 'menu-shortcut', text: item.shortcut ?? '' }),
      ]);
      row.addEventListener('mousedown', (e) => e.preventDefault());
      row.addEventListener('click', () => {
        this.close();
        item.action();
      });
      popup.append(row);
    }
    this.popup = popup;
    this.bar.append(popup);
  }
}
