import { IMAGES, assetUrl } from '@pacman/assets';
import { Dialog, ListBox, button, h, label, picture, place, uniqueId } from '@pacman/ui-classic';
import { MAX_NAME_LENGTH } from '../../core/constants';
import type { LevelEntry } from '../../shared/levels';
import { levelListText } from './levelList';

export interface NewGameChoice {
  /** Level number 1..n. */
  level: number;
  names: string[];
}

/**
 * New game (original TDNewGame, 439 x 452): any of the levels can be chosen (renewed requirement); the highest
 * reached level is shown below the names. Empty names keep the stored names.
 */
export function showNewGameDialog(
  levels: readonly LevelEntry[],
  unlocked: number,
  preselect: number,
  names: readonly string[],
  playerCount: number,
): Promise<NewGameChoice | null> {
  const dialog = new Dialog<NewGameChoice | null>({ title: 'New game', width: 431, height: 418, cancelResult: null });
  const available = label('Available levels:', 48, 16);
  available.classList.add('large');
  const list = new ListBox(
    levels.map((entry, i) => levelListText(entry, i + 1)),
    available,
    8,
    48,
    209,
    361,
  );
  const edits = Array.from({ length: playerCount }, (_, i) => {
    const attrs = {
      type: 'text',
      id: uniqueId('player-name'),
      name: `player${i + 1}-name`,
      'aria-label': `Name of player ${i + 1}`,
      maxlength: String(MAX_NAME_LENGTH),
      spellcheck: 'false',
    };
    const edit = place(
      h('input', { className: 'edit', attrs }),
      280,
      88 + 32 * i,
      129,
      21,
    );
    edit.value = names[i];
    return edit;
  });
  const icons = edits.map((_, i) => picture(assetUrl(IMAGES.players[i]), 232, 88 + 32 * i, 27, 27));
  dialog.client.append(
    available,
    list.element,
    label('Player names:', 232, 56, true),
    ...icons,
    ...edits,
    label(`Highest level reached: ${unlocked}`, 232, 344),
  );

  const confirm = (): void => {
    const index = list.selectedIndex;
    if (index < 0 || !levels[index]?.level) return;
    const chosen = names.map((name, i) => (edits[i]?.value.trim() ? edits[i].value.trim() : name));
    dialog.close({ level: index + 1, names: chosen });
  };
  list.onActivate = confirm;
  dialog.addButton(button('OK', 232, 376), { action: confirm }, true);
  dialog.addButton(button('Cancel', 328, 376), null);
  const promise = dialog.open(list.element);
  list.select(Math.max(0, preselect - 1));
  return promise;
}
