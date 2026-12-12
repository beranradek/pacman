import { IMAGES, assetUrl } from '@pacman/assets';
import { Dialog, button, h, label, picture, place } from '@pacman/ui-classic';
import type { HighscoreEntry } from '../../core/progress';
import { HELP_TEXT } from './helpText';

/** Highscore (original TDHScore, 349 x 441). */
export function showHighscoreDialog(table: readonly HighscoreEntry[]): Promise<void> {
  const dialog = new Dialog<void>({ title: 'Highscore', width: 341, height: 407, cancelResult: undefined });
  dialog.client.append(label('10 best by points:', 16, 8, true));
  table.forEach((entry, i) => {
    const top = 40 + 32 * i;
    dialog.client.append(label(`${i + 1}.`, 16, top), label(String(entry.score), 39, top), label(entry.name, 143, top));
  });
  dialog.client.append(picture(assetUrl(IMAGES.cup), 264, 32, 63, 83));
  dialog.addButton(button('OK', 248, 368), undefined, true);
  return dialog.open();
}

/** About (original TDAbout, 437 x 242). The defunct e-mail and web address are left out. */
export function showAboutDialog(): Promise<void> {
  const dialog = new Dialog<void>({ title: 'Pacman 1.0', width: 429, height: 208, cancelResult: undefined });
  const title = label('Pacman', 8, 8);
  title.classList.add('title');
  dialog.client.append(
    title,
    label('Version:', 16, 40),
    label('1.0', 64, 40),
    label('Author:', 16, 56),
    label('Radek Beran', 64, 56),
    label('Copyright © 2003', 16, 120),
    label(`Renewed edition © ${new Date().getFullYear()}`, 16, 136),
    label('This program is freeware. It may be freely distributed,', 16, 168),
    label('modification without the author’s consent is not allowed.', 16, 184),
    picture(assetUrl(IMAGES.aboutLogo), 240, 16, 171, 139),
  );
  dialog.addButton(button('OK', 328, 168), undefined, true);
  return dialog.open();
}

/** Help (layout of the original built-in TDHelp form, 507 x 613) with the translated PACMAN.HLP text. */
export function showHelpDialog(): Promise<void> {
  const height = 579;
  const memo = place(h('div', { className: 'memo', text: HELP_TEXT }), 16, 80, 467, 449);
  const ok = button('OK', 408, 544);
  // In a low window the text box gets shorter (it scrolls), so the dialog still fits.
  const shrink = {
    minHeight: height - 449 + 100,
    apply: (fitted: number) => {
      memo.style.height = `${449 + fitted - height}px`;
      ok.style.top = `${544 + fitted - height}px`;
    },
  };
  const dialog = new Dialog<void>({ title: 'Help', width: 499, height, cancelResult: undefined, shrink });
  dialog.client.style.background = '#ffffe4';
  const banner = place(h('div', { className: 'sunken label large', text: 'Pacman 1.0' }), 0, 0, 499, 57);
  Object.assign(banner.style, { background: '#ffffc0', padding: '18px 0 0 20px' });
  memo.setAttribute('tabindex', '0');
  dialog.client.append(banner, memo);
  dialog.addButton(ok, undefined, true);
  return dialog.open();
}
