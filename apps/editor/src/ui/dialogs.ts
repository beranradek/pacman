import { Dialog, ListBox, button, label, showMessageBox } from '@pacman/ui-classic';

/** Original MessageDlg(mtWarning, [mbOK]). */
export async function showWarning(text: string): Promise<void> {
  await showMessageBox({ text, title: 'Warning', icon: 'warning', buttons: [{ result: 'ok', caption: 'OK' }], cancelResult: 'ok' });
}

/** Original MessageDlg(mtError, [mbOK]). */
export async function showError(text: string): Promise<void> {
  await showMessageBox({ text, title: 'Error', icon: 'error', buttons: [{ result: 'ok', caption: 'OK' }], cancelResult: 'ok' });
}

export type SaveChangesAnswer = 'yes' | 'no' | 'cancel';

/** Unsaved changes prompt. The original offered only Yes / No; Cancel (also Esc) keeps the level open. */
export function askSaveChanges(fileName: string): Promise<SaveChangesAnswer> {
  return showMessageBox<SaveChangesAnswer>({
    text: `Do you want to save the changes in file ${fileName}?`,
    title: 'Confirm',
    icon: 'question',
    buttons: [
      { result: 'yes', caption: 'Yes' },
      { result: 'no', caption: 'No' },
      { result: 'cancel', caption: 'Cancel' },
    ],
    cancelResult: 'cancel',
  });
}

/** About (original TDAbout, 401 x 196). The defunct e-mail and web address are left out, as in the game. */
export function showAboutDialog(): Promise<void> {
  const dialog = new Dialog<void>({ title: 'About', width: 393, height: 162, cancelResult: undefined });
  const title = label('Pacman Editor', 8, 8);
  title.classList.add('large');
  dialog.client.append(
    title,
    label('Version: 1.0', 8, 40),
    label('Author: Radek Beran', 8, 56),
    label('Copyright © 2003', 8, 88),
    label(`Renewed edition © ${new Date().getFullYear()}`, 8, 104),
    label('This program is FREEWARE, it may be freely distributed.', 8, 128),
  );
  dialog.addButton(button('OK', 304, 128), undefined, true);
  return dialog.open();
}

export interface BundledLevel {
  fileName: string;
  /** List text, e.g. "1. Medvědí doupě" or "Map: Hurikán". */
  caption: string;
}

/** Browser addition: picks one of the levels shipped with the game (like the game's Load map list). */
export function showBundledLevelsDialog(levels: readonly BundledLevel[]): Promise<BundledLevel | null> {
  const dialog = new Dialog<BundledLevel | null>({ title: 'Open bundled level', width: 300, height: 330, cancelResult: null });
  const caption = label('Bundled levels:', 8, 8);
  const list = new ListBox(
    levels.map((l) => l.caption),
    caption,
    8,
    28,
    284,
    252,
  );
  const confirm = (): void => {
    if (list.selectedIndex >= 0) dialog.close(levels[list.selectedIndex]);
  };
  list.onActivate = confirm;
  dialog.client.append(caption, list.element);
  dialog.addButton(button('OK', 115, 294), { action: confirm }, true);
  dialog.addButton(button('Cancel', 211, 294), null);
  const promise = dialog.open(list.element);
  list.select(0);
  return promise;
}
