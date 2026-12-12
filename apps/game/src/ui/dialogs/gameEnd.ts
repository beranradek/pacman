import { PLAYER_COLORS } from '@pacman/gdi-sprites';
import { Dialog, button, h, label, place } from '@pacman/ui-classic';
import type { PlayerResult } from '../../core/game';
import { winners } from '../../core/progress';
import { formatClock } from '../../shared/format';

/** Final scoreboard shown when a game ends (renewed requirement): scores, bonuses, time survived, winner. */
export function showScoreboardDialog(heading: string, results: readonly PlayerResult[]): Promise<void> {
  // Wide enough for 4 columns with 10-letter names, so the table stays inside its sunken box.
  const width = 420;
  const tableHeight = 22 + 18 * results.length;
  const height = 120 + tableHeight;
  const dialog = new Dialog<void>({ title: 'Game Over', width, height, cancelResult: undefined });
  const best = new Set(winners(results).map((r) => r.index));

  const rows = results.map((r) => {
    const [red, green, blue] = PLAYER_COLORS[r.index];
    const swatch = h('span', { className: 'swatch' });
    swatch.style.background = `rgb(${red}, ${green}, ${blue})`;
    return h('tr', { className: best.has(r.index) ? 'winner' : '' }, [
      h('td', {}, [swatch, r.name]),
      h('td', { className: 'num', text: String(r.score) }),
      h('td', { className: 'num', text: String(r.bonusesCollected) }),
      h('td', { className: 'num', text: formatClock(r.timeSurvivedMs) }),
    ]);
  });
  const table = h('table', { className: 'table' }, [
    h('thead', {}, [
      h('tr', {}, [
        h('th', { text: 'Player' }),
        h('th', { className: 'num', text: 'Points' }),
        h('th', { className: 'num', text: 'Bonuses' }),
        h('th', { className: 'num', text: 'Time survived' }),
      ]),
    ]),
    h('tbody', {}, rows),
  ]);
  const names = results.filter((r) => best.has(r.index)).map((r) => r.name);
  const winnerText = names.length === 0 ? 'No winner' : `${names.length > 1 ? 'Winners' : 'Winner'}: ${names.join(', ')}`;

  dialog.client.append(
    label(heading, 16, 12, true),
    place(h('div', { className: 'sunken' }, [table]), 16, 36, width - 32, tableHeight),
    label(results.length > 1 ? winnerText : `Final score: ${results[0].score}`, 16, 46 + tableHeight, true),
  );
  dialog.addButton(button('OK', width - 97, height - 33), undefined, true);
  return dialog.open();
}
