import { IMAGES, assetUrl } from '@pacman/assets';
import { Dialog, button, h, label, picture, place, uniqueId } from '@pacman/ui-classic';
import { MAX_PLAYERS } from '../../core/constants';
import { SPEED_PRESETS } from '../../core/speed';
import { cloneKeys, isReservedKey, playerKeysLabel, type PlayerKeys } from '../../shared/keyBindings';
import type { Settings } from '../../shared/settings';

const STEPS = ['up', 'down', 'left', 'right', 'OK'];
/** Keys that keep their usual meaning in the dialog (focus, cancel, OK) instead of being captured. */
const DIALOG_KEYS = new Set(['Tab', 'Escape', 'Enter', 'NumpadEnter']);

function keysCaption(player: number, keys: PlayerKeys): string {
  return `Player ${player + 1}: ${playerKeysLabel(keys)}`;
}

/**
 * Key redefinition edit (original Player1..4 edits): entering shows "up"; every key press stores the key and
 * advances up -> down -> left -> right -> OK, then the focus moves on; a key in state OK starts again.
 */
function keyEdit(player: number, keys: PlayerKeys[], onDone: () => void): HTMLInputElement {
  const attrs = {
    type: 'text',
    readonly: 'true',
    id: uniqueId('player-keys'),
    name: `player${player + 1}-keys`,
    'aria-label': `Keys of player ${player + 1}: click, then press up, down, left and right`,
  };
  const edit = place(h('input', { className: 'edit', attrs }), 56, 184 + 32 * player, 225, 21);
  let step = 0;
  edit.value = keysCaption(player, keys[player]);
  edit.addEventListener('focus', () => {
    step = 0;
    edit.value = STEPS[0];
  });
  edit.addEventListener('blur', () => {
    edit.value = keysCaption(player, keys[player]);
  });
  edit.addEventListener('keydown', (e) => {
    if (DIALOG_KEYS.has(e.code)) return;
    e.preventDefault();
    e.stopPropagation();
    // Reserved keys (modifiers, F-keys, P, Pause) cannot steer; the edit keeps waiting for a valid key.
    if (isReservedKey(e.code)) return;
    if (step < 4) {
      keys[player][step] = [e.code];
      step++;
    } else {
      step = 0;
    }
    edit.value = STEPS[step];
    if (step === 4) onDone();
  });
  return edit;
}

/**
 * Settings (original TDSetup, 303 x 360): player count, game speed (renewed edition), sounds, key redefinition.
 * Unlike the original, redefined keys are applied only on OK (the original kept them even on Cancel).
 */
export function showSettingsDialog(settings: Settings): Promise<Settings | null> {
  const dialog = new Dialog<Settings | null>({ title: 'Settings', width: 295, height: 358, cancelResult: null });
  const keys = cloneKeys(settings.keys);

  const countLabel = label('Number of players:', 16, 11);
  countLabel.id = uniqueId('label');
  const countAttrs = { id: uniqueId('player-count'), name: 'player-count', 'aria-labelledby': countLabel.id };
  const count = place(h('select', { className: 'select', attrs: countAttrs }), 112, 8, 129, 21);
  for (let n = 1; n <= MAX_PLAYERS; n++) count.append(h('option', { text: String(n), attrs: { value: String(n) } }));
  count.value = String(settings.playerCount);

  // Renewed edition: game speed (row added below the player count; the rest moved down by 32 px).
  const speedLabel = label('Game speed:', 16, 43);
  speedLabel.id = uniqueId('label');
  const speedAttrs = { id: uniqueId('game-speed'), name: 'game-speed', 'aria-labelledby': speedLabel.id };
  const speed = place(h('select', { className: 'select', attrs: speedAttrs }), 112, 40, 169, 21);
  for (const preset of SPEED_PRESETS) {
    speed.append(h('option', { text: preset.label, attrs: { value: String(preset.pxPerSecond) } }));
  }
  speed.value = String(settings.speed);

  const group = place(h('div', { className: 'groupbox' }), 16, 72, 225, 73);
  const radio = (text: string, top: number, checked: boolean): HTMLInputElement => {
    const input = h('input', { attrs: { type: 'radio', name: 'sounds', id: uniqueId('sounds'), value: text } });
    input.checked = checked;
    group.append(place(h('label', { className: 'radio' }, [input, text]), 8, top));
    return input;
  };
  group.append(h('span', { className: 'groupbox-caption', text: ' Sounds: ' }));
  const soundOn = radio('on', 16, settings.soundOn);
  radio('off', 44, !settings.soundOn);

  const edits: HTMLInputElement[] = [];
  for (let p = 0; p < MAX_PLAYERS; p++) {
    edits.push(keyEdit(p, keys, () => (edits[p + 1] ?? okButton).focus()));
  }
  const icons = edits.map((_, i) => picture(assetUrl(IMAGES.players[i]), 16, 184 + 32 * i, 27, 27));
  dialog.client.append(countLabel, count, speedLabel, speed, group, label('Redefine keys:', 16, 160), ...icons, ...edits);

  const okButton = dialog.addButton(button('OK', 104, 320), {
    action: () =>
      dialog.close({
        ...settings,
        playerCount: Number(count.value),
        speed: Number(speed.value),
        soundOn: soundOn.checked,
        keys,
      }),
  }, true);
  dialog.addButton(button('Cancel', 200, 320), null);
  return dialog.open(count);
}
