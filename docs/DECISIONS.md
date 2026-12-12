# Key technical decisions

## Stack

Vite + TypeScript (strict) + Vitest, no UI framework. HTML/CSS for the window chrome (menu bar, dialogs), one
`<canvas>` for the game. Reason: small, fast, no runtime dependencies; the game area is pixel art that a canvas
handles best, the dialogs are forms that HTML handles best.

## Monorepo

npm workspaces without an extra monorepo tool: `apps/game`, `apps/editor`, `packages/*`. Reason: the level editor
needs the level format, the original assets, the sprite drawing and the classic look of the game; npm alone
links the workspaces, and one lock file keeps the versions in step.

- Packages export TypeScript sources (`exports` -> `./src/index.ts`); there is no build step or project references.
  Vite compiles linked workspace packages like app code, `tsc --noEmit` checks them with each app (same base
  `tsconfig.base.json`), Vitest runs each workspace's tests. Fewer moving parts than built `.d.ts` packages.
- Root scripts run the workspace scripts: `npm run build|test|typecheck --workspaces --if-present`.
- What is shared: the file format (`level-format`), files (`assets`), sprite rendering (`gdi-sprites`) and the
  window chrome (`ui-classic`). The simulation stays in the game: the editor does not play.
- `@pacman/assets` resolves its files with `import.meta.glob(..., { query: '?url', eager: true })`, so paths are
  checked (unknown paths throw) and each app's build gets hashed copies. Fonts come as `fonts.css` with relative
  `url()`s, so CSS and canvas text share the same font files.
- `ui-classic` has no app knowledge: apps call `configureDialogs({ icon, title, area })`, set `--ui-zoom`, and send
  `LAYOUT_EVENT` when the layout changes.

## Level file serializer

`serializeLevel` writes the shipped layout: a comment line before each section, sections in the original order,
`n <count>` before the monster coordinates, CRLF line ends, no line end after the last line; `encodeLevelText`
makes Windows-1250 bytes (table built from the platform decoder, so encode and decode match). `readComments`
keeps the comments of an existing file (two comment variants exist among the shipped files). Result: 40 of 41
shipped files round-trip byte for byte; `Level2.lvl` has one data line with a trailing space (`n 14 13 `) that is
written without it. `validateLevel` adds editor checks (starts on walls, no pellets, unencodable name).

`serializeEditorLevel` is the writer mode of the original editor: the standard comments, monsters in row-major
order and wall type 0 kept. `Level1.lvl` parsed and written in this mode is byte-identical to the shipped file.

## Level editor

- The model (`apps/editor/src/model`) is pure TS: the 15 x 30 grid with the original editor codes (3..6 pacman
  starts, 7 enemies), the property texts as typed (checked only at save, like the original), `applyTool`
  (original ApplyToolToCell, with the pacman fix), its own reader (original ReadLevel dispatch, but all or
  nothing) and the writer (bounding box size, start cells as 0, `serializeEditorLevel`). 30 shipped files that
  the original editor writes back unchanged also round-trip byte for byte here (tested).
- Save validation runs the original checks, the checks the original skipped, and then the game's own parser on
  the produced text, so a saved file always loads in the game.
- Undo / redo keep whole state snapshots (450 cells and a few fields; at most 500 steps). The changed flag
  compares the state with the last opened or saved state, so it is correct after any undo or redo.
- The map is drawn like the original: DrawGrid, then opaque bitmaps at `(col*26+1, row*26+1)` on a 780 x 390
  canvas. Single cells are drawn over the existing picture in the original order, so the 27 x 27 pacman
  pictures overlap the next cell exactly as in the original until that cell is drawn again (reference capture of
  Level1: 0 differing map pixels).
- The form is HTML in the original DFM coordinates, scaled with the same `--ui-zoom` as the menu bar. The map is
  a separate canvas outside the zoomed form, placed on whole device pixels and scaled like the game's screen
  (nearest neighbour at integer scales, sharp bilinear otherwise). `fitScale` moved into `ui-classic` for both
  apps.
- Files: File System Access API (save back to the opened file; the browser writes a temporary file and replaces
  the target only on close, so a failed write keeps the old file), with a file input and a download as fallback.

## Game speed

Settings offer 50, 64 (the real speed on Windows XP), 80, 100 (default, the nominal 10 ms timer), 125 and 150 px/s.
Only the movement ticks change: `movementTicks(v)` gives the pacman and monster tick `1000 / v` ms and the
slowed monster tick 1.5 times that (the original 10:15 ratio). The clock, bonus timers, effect durations, immunity
and the 50 ms animation keep real-time intervals. Fractional tick times are compared with a 1e-6 ms tolerance,
so no tick is lost to rounding.

## Pure, deterministic simulation (`apps/game/src/core`)

- The simulation has no DOM access and no `Math.random`; all randomness goes through a seedable `Rng` with Delphi
  `Random(n)` semantics. A run is reproducible from a seed and the input sequence.
- Time only advances through `Game.advance(ms)`. The four original timers (pacman 10 ms, monster 10/15 ms,
  animation 50 ms, second 1000 ms) are kept as independent "next fire" times in game time; `advance` fires them
  in time order, ties in a fixed order (pacman, monster, animation, second). Changing the monster interval
  restarts its timer like `TTimer.Interval` does.
- The browser loop (`src/app/loop.ts`) passes real frame time, clamped to 250 ms, and passes nothing while the tab
  is hidden, a dialog is open, or the game is paused/ready.
- The simulation emits events (sounds, level complete, game over); the controller turns them into audio and
  dialogs. This keeps flow logic testable and the core free of UI.
- Field coordinates are 0-based and relative to the field origin; the original 1-based tiles and screen offsets
  are converted at the edges (parser, renderer). All formulas (step target, alignment rule, second tile, pickup
  and catch distances, BFS neighbour order, chase thresholds) follow `reference/ORIGINAL_BEHAVIOR.md` literally.
- BFS processes each wave in row-major order using a sorted frontier instead of the original full-grid scans.
  The result is identical (same tie order), the cost is O(cells) per search.

## Rendering at original size

- `Renderer` draws the whole original paint box (782 x 516 px) at 1:1 into an offscreen canvas every frame:
  background, header, clock, panels, cells (original bitmaps), pacmen, monsters. A full redraw is cheap and avoids
  the original's dirty-rectangle bookkeeping.
- Pacmen and monsters are not bitmaps in the original; they were drawn with GDI `Pie`, `Ellipse`, `Rectangle`
  and `Polygon`. `packages/gdi-sprites` emulates these on a pixel buffer (pixel-centre inclusion, half-open boxes,
  truncated polygon edges). Monster output matches the screenshot pixel for pixel; the pacman pie is within
  4 pixels. All variants (4 players x 4 colour states x 5 mouth frames x 5 directions, monsters 25 frames x
  5 directions) are rasterized once at start-up.
- The renderer returns layers: the static scene (1:1), the sprites at fractional positions, and the overlay
  (drawn over everything). Sprites use frame interpolation: the simulation keeps the position before the last
  tick, and the drawing position is `prev + alpha * (current - prev)` with `alpha` = progress to the next tick.
  Only 1 px steps are interpolated; wrap-around jumps and respawns snap. Both ends are valid positions, so a
  sprite never enters a wall. The simulation itself is unchanged (1 px per tick).
- `ScreenPresenter` composes the layers at an integer working scale (display scale rounded up): scene with
  nearest neighbour, sprites at their positions rounded to working pixels, overlay. A fractional display scale
  then gets a smooth downscale ("sharp bilinear"). So game pixels keep one size and motion is even at any refresh
  rate. The canvas has the device-pixel size (devicePixelRatio) and sits on whole device pixels.
- The scale fits the whole original window: menu bar + 782 x 516 paint box + 12 px margin. The menu bar and
  dialogs get the same factor through CSS `zoom` (`--ui-zoom`), so the page looks like an enlarged original
  window. Dialogs are centred over the game area; their unzoomed holder sits on whole device pixels.

## Fonts

The reference screenshots show 2-colour bitmap text (MS Sans Serif `.fon` under Wine). Browsers cannot use `.fon`
files, and anti-aliased TrueType fonts look different. `packages/assets/tools/build-bitmap-fonts.py` converts the Wine bitmap
glyphs into TrueType outlines made of pixel squares (with GDI-style simulated bold). Used at their cell size
(13/16/20 px) and on whole pixels, they render the exact pixels of the original (verified: header text 0
differing pixels). They are used both in the canvas and in the HTML dialogs.

Chrome draws HTML text with LCD (sub-pixel) anti-aliasing, which adds coloured fringes even to the pixel-square
glyphs. The menu bar, the dialogs and the editor form are therefore on their own compositing layer
(`will-change: transform`); Chrome then uses grey-scale anti-aliasing and the text pixels are exact.

## UI

- Dialogs are positioned like the Delphi forms: each dialog's client area has the DFM size (Width - 8,
  Height - 34) and controls use the DFM Left/Top values, so the layout matches the screenshots. Dialogs are
  centred on whole pixels to keep the pixel font sharp.
- One modal stack (`isModalOpen`) and an open menu drop-down pause the game; dialogs keep keys away from it.
  Esc asks "End the current game?" (Yes / No) before it ends a game. Handled browser keys (F1-F6,
  Alt+letter, arrows) use `preventDefault`.
- Keys are stored as `KeyboardEvent.code` values (layout independent), a list per direction (player 4 accepts
  numpad and digit keys).

## Module boundaries

Across the repository: apps -> packages. Inside the game: `app` (controller, loop, screen, assets) -> `ui`,
`render`, `audio`, `input`, `storage` -> `core` and `shared`. `core` is the pure simulation; `shared` holds small
neutral game pieces that several layers need (key bindings, settings type, level entry, clock format).
`ui` and `storage` never import `app` or `input`. Inside the editor: `app` -> `ui` -> `model`; `model` has no DOM.

## Keyboard

- Dialog keys (Esc, Enter, Tab, F-keys) are routed from one document listener to the top-most dialog, so they
  work even after a click moved the focus; clicks on labels keep the focus in the dialog, and Tab cycles inside it.
- Key redefinition rejects keys with a fixed meaning (modifiers, F-keys, P, Pause, Esc, Tab, Enter) instead of
  giving steering priority over shortcuts: a shortcut then always works, and a binding can never be unusable.
- Auto-repeat (`e.repeat`) is ignored for pause and shortcuts; steering keys repeat harmlessly.
- A key shared by several players goes to the first living player that owns it.

## Persistence

`localStorage` key `pacman-renewed`, JSON with `version: 2`: settings (player count, game speed, sound, keys, names),
highest unlocked level, last played level (a custom map is stored with its text), highscores. Loading validates
every field and falls back to defaults, so damaged or old data never breaks the game; the highscore table is
re-sorted and names are capped. When the browser blocks site data, an in-memory store is used. Version 1 data
(before the game speed) is migrated: everything is kept and the speed is set to the default 100 px/s.

## Level flow

The controller owns the flow of the original: level complete -> message -> next level (lives and scores carry
over, unlocking when a level beyond the highest one is reached); after the last level a congratulation; game
over or Esc -> final scoreboard -> highscore update and dialog -> last played level waiting for a key.

## Assets

Original files are copied unchanged into `packages/assets/files` (PNG sprites extracted from the EXE, wav sounds,
cp1250 level files decoded with `TextDecoder('windows-1250')`, `plevel.ini` for the level order, the icon). No new art or sounds
were made for things the original has.
