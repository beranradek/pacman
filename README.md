# Pacman 1.0 - renewed edition

Browser re-implementation of **Pacman 1.0** (Radek Beran, 2003, Delphi 7, school project) in TypeScript,
with the original rules, levels, graphics, sounds and screen layout. The repository is an npm workspaces monorepo:
the game, the level editor (re-implementation of the original `PEditor.exe`) and the shared packages they both use.

![Level 1 "Medvědí doupě" in the original Pacman 1.0 (2003)](docs/pacman.png)

*Level 1 "Medvědí doupě" in the original Pacman 1.0 (2003, Czech UI: "Body" = points).*

The original behaviour is specified in `reference/ORIGINAL_BEHAVIOR.md` (reverse engineered from `Pacman.exe`) and
`reference/editor/EDITOR_BEHAVIOR.md` (from `PEditor.exe`);
`reference/` also holds the original install, the extracted resources and screenshots of the original.

## Structure

```
apps/
  game/                 @pacman/game - the game (Vite app; README.md: controls, deviations from the original)
  editor/               @pacman/editor - level editor (Vite app; README.md: usage, deviations from the original)
packages/
  level-format/         @pacman/level-format - .lvl parser, serializer (original layout, CRLF; editor writer mode
                        with the exact PEditor.exe output), validation, Windows-1250 encode/decode (pure TS)
  assets/               @pacman/assets - the original files (sprites, sounds, levels, dialog pictures, icon) and the
                        MS Sans Serif pixel fonts, with typed paths, URL lookup and loaders
  gdi-sprites/          @pacman/gdi-sprites - GDI Pie/Ellipse/Rectangle/Polygon rasterizer and the pacman and
                        monster sprites exactly as the original drew them
  ui-classic/           @pacman/ui-classic - classic Windows look: menu bar, modal dialogs, message boxes with
                        icons, list box, check box and up-down styles, window scale fitting
tools/                  build helpers: one-file build (single-file.ts), site assembly (build-site.mjs)
.github/workflows/      GitHub Pages deployment (pages.yml)
reference/              sources of truth about the original
docs/DECISIONS.md       key technical decisions
```

Dependencies point inward: apps -> packages; `ui-classic`, `gdi-sprites`, `level-format` and `assets` do not
depend on each other. The game's simulation (`apps/game/src/core`) stays in the game; the editor's model
(`apps/editor/src/model`) stays in the editor. The editor does not use `gdi-sprites`: the original editor drew
bitmaps only.

## Play

No installation is needed. Use one of these ways in Chrome (or another current browser):

- **Online:** https://beranradek.github.io/pacman/ - the level editor is at https://beranradek.github.io/pacman/editor/
- **One file, offline:** download [pacman.html](https://beranradek.github.io/pacman/pacman.html) (in Chrome: right
  click > Save link as), save it anywhere and open it with a double click. The level editor is
  [pacman-editor.html](https://beranradek.github.io/pacman/pacman-editor.html).

Settings, highscores and unlocked levels are saved in the browser, separately for each address or file location.

If some keys do nothing (for example D, or J, K, L), a browser extension with one-key shortcuts takes them before the
game: for example Vimium (D scrolls the page). Turn the extension off for the game's site, in Vimium: Options >
Excluded URLs and keys > `https://beranradek.github.io/*`.

## Develop

Requirements: Node.js 20.19+ (or 22.12+) and npm. All commands run from the repository root.

```bash
npm install
npm run dev:game      # game development server, open the printed URL in Chrome
npm run dev:editor    # editor development server
npm test              # unit tests of all workspaces (Vitest)
npm run typecheck     # TypeScript strict check of all workspaces
npm run build         # type check + builds of every app (see below)
npm run build:site    # npm run build + site/ for static hosting
npm run preview:site  # serve site/ at http://localhost:4173/
```

Commands of one workspace: `npm run <script> --workspace @pacman/game` (for example `preview`).

## Distribute

`npm run build` makes two builds of each app:

- **Static folder** - `apps/game/dist/` and `apps/editor/dist/` (about 1.6 MB each): for any static web server or
  hosting. Paths are relative, so it works under any sub-path. It does not open from disk: browsers block its scripts
  on `file://`.
- **One file** - `apps/game/dist-single/pacman.html` and `apps/editor/dist-single/pacman-editor.html` (about 1.7 MB
  each): copy it to any computer, USB stick or e-mail and open it with a double click. All assets are inline
  (`tools/single-file.ts`).

`npm run build:site` puts both together into `site/` (`tools/build-site.mjs`): the game at `/`, the editor at `/editor/`
and the one-file downloads `pacman.html` and `pacman-editor.html`. Copy `site/` to any static hosting.

### Publish on GitHub Pages

The workflow `.github/workflows/pages.yml` tests, builds and publishes `site/` on every push to `main`.

It is set up for https://github.com/beranradek/pacman (Settings > Pages > Source: **GitHub Actions**). GitHub Pages and
Actions are free for public repositories. The repository uses SHA-256 object ids, so the workflow checks out with plain
`git` commands: `actions/checkout` does not support SHA-256 repositories.

## How the shared packages are consumed

Packages are plain workspace dependencies (`"@pacman/level-format": "*"`) that export their TypeScript sources
(`"exports": { ".": "./src/index.ts" }`). There is no package build step: Vite compiles them as part of each app,
`tsc` checks them with the app, and Vitest runs their tests in place. `@pacman/assets` lists its files with
`import.meta.glob`, so every app that uses a file gets it as a hashed build asset; CSS is imported as
`@pacman/assets/fonts.css` and `@pacman/ui-classic/styles.css`.

## Credits and licences

Game, level editor, levels, graphics and sounds: Radek Beran, 2003. Pixel fonts generated from the Wine project's MS Sans Serif
bitmap fonts (LGPL 2.1+, see `packages/assets/files/fonts/README.txt`).
