import { Dialog, ListBox, button, h, label, uniqueId } from '@pacman/ui-classic';
import type { LevelEntry } from '../../shared/levels';
import { levelListText } from './levelList';

export type MapChoice =
  | { kind: 'standard'; level: number }
  | { kind: 'sample'; entry: LevelEntry }
  | { kind: 'file'; name: string; bytes: ArrayBuffer };

/**
 * Load map (F3). The original opened a file dialog for custom maps only; the renewed edition also lists the
 * bundled levels (play continues with the next level) and the sample map, and opens .lvl files from disk.
 */
export function showLoadMapDialog(standard: readonly LevelEntry[], samples: readonly LevelEntry[]): Promise<MapChoice | null> {
  const dialog = new Dialog<MapChoice | null>({ title: 'Load map', width: 300, height: 330, cancelResult: null });
  const items = [
    ...standard.map((entry, i) => levelListText(entry, i + 1)),
    ...samples.map((entry) => `Map:${entry.level?.name ?? ` ${entry.fileName} - ${entry.error ?? ''}`}`),
  ];
  const caption = label('Bundled maps:', 8, 8);
  const list = new ListBox(items, caption, 8, 28, 284, 252);
  const fileInput = h('input', { attrs: { type: 'file', accept: '.lvl', id: uniqueId('map-file'), name: 'map-file' } });
  fileInput.style.display = 'none';
  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) void file.arrayBuffer().then((bytes) => dialog.close({ kind: 'file', name: file.name, bytes }));
  });

  const confirm = (): void => {
    const i = list.selectedIndex;
    if (i < 0) return;
    if (i < standard.length) {
      if (standard[i].level) dialog.close({ kind: 'standard', level: i + 1 });
    } else if (samples[i - standard.length].level) {
      dialog.close({ kind: 'sample', entry: samples[i - standard.length] });
    }
  };
  list.onActivate = confirm;
  dialog.client.append(caption, list.element, fileInput);
  dialog.addButton(button('Open file...', 8, 294, 95), { action: () => fileInput.click() });
  dialog.addButton(button('OK', 115, 294), { action: confirm }, true);
  dialog.addButton(button('Cancel', 211, 294), null);
  const promise = dialog.open(list.element);
  list.select(standard.length);
  return promise;
}
