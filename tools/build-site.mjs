// Puts the built apps together into site/ for static hosting (GitHub Pages):
//   site/                     the game (apps/game/dist)
//   site/editor/              the level editor (apps/editor/dist)
//   site/pacman.html          one-file game for download (apps/game/dist-single)
//   site/pacman-editor.html   one-file editor for download (apps/editor/dist-single)
// Run "npm run build" first.
import { cpSync, existsSync, rmSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const path = (relative) => new URL(relative, root);
const parts = [
  ['apps/game/dist', 'site'],
  ['apps/editor/dist', 'site/editor'],
  ['apps/game/dist-single/pacman.html', 'site/pacman.html'],
  ['apps/editor/dist-single/pacman-editor.html', 'site/pacman-editor.html'],
];

for (const [source] of parts) {
  if (!existsSync(path(source))) throw new Error(`${source} is missing: run "npm run build" first`);
}
rmSync(path('site'), { recursive: true, force: true });
for (const [source, target] of parts) cpSync(path(source), path(target), { recursive: true });
console.log('site/ is ready');
