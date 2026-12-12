interface ElementProps {
  className?: string;
  text?: string;
  attrs?: Record<string, string>;
}

/** Creates an element with optional class, text, attributes and children. */
export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: ElementProps = {},
  children: (Node | string)[] = [],
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (props.className) el.className = props.className;
  if (props.text !== undefined) el.textContent = props.text;
  for (const [name, value] of Object.entries(props.attrs ?? {})) el.setAttribute(name, value);
  el.append(...children);
  return el;
}

let lastId = 0;

/** Unique element id (form fields need one, and labels refer to it). */
export function uniqueId(prefix: string): string {
  lastId++;
  return `${prefix}-${lastId}`;
}

/** Absolute position inside a dialog client area, in the original form coordinates. */
export function place<T extends HTMLElement>(el: T, left: number, top: number, width?: number, height?: number): T {
  el.classList.add('abs');
  el.style.left = `${left}px`;
  el.style.top = `${top}px`;
  if (width !== undefined) el.style.width = `${width}px`;
  if (height !== undefined) el.style.height = `${height}px`;
  return el;
}

export function label(text: string, left: number, top: number, bold = false): HTMLDivElement {
  return place(h('div', { className: bold ? 'label bold' : 'label', text }), left, top);
}

export function button(text: string, left: number, top: number, width = 81, height = 25): HTMLButtonElement {
  return place(h('button', { className: 'button', text, attrs: { type: 'button' } }), left, top, width, height);
}

export function picture(src: string, left: number, top: number, width: number, height: number): HTMLImageElement {
  return place(h('img', { className: 'picture', attrs: { src, alt: '', draggable: 'false' } }), left, top, width, height);
}

/** Text with an underlined access key marked by '&', like Delphi captions ("&Game"). */
export function accessText(caption: string): HTMLSpanElement {
  const span = h('span');
  const index = caption.indexOf('&');
  if (index < 0) {
    span.textContent = caption;
    return span;
  }
  span.append(caption.slice(0, index), h('u', { className: 'access', text: caption.charAt(index + 1) }), caption.slice(index + 2));
  return span;
}
