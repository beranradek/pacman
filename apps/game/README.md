# Pacman 1.0 - the game (`@pacman/game`)

Browser re-implementation of **Pacman 1.0** (Radek Beran, 2003, Delphi 7, MatFyz school project) in TypeScript.
It keeps the original rules, levels, graphics, sounds and screen layout, and adds the renewed requirements
(1-4 players with names and redefinable keys, any start level, final scoreboard, persistent settings).

The original behaviour is specified in `../../reference/ORIGINAL_BEHAVIOR.md` (reverse engineered from `Pacman.exe`).

## Run

From the repository root:

```bash
npm run dev:game                                 # development server
npm run build                                    # all apps; the game goes to apps/game/dist/
npm run preview --workspace @pacman/game         # serve apps/game/dist/
```

`dist/` uses relative paths, so it works from any static web server and from any sub-path.
Add `?debug=1` to the URL to get the test API `window.__game` (see "Testing").

## Controls

The first key or click starts the game ("Press any key to start"); it also enables sound in the browser.

| Player | Up, down, left, right |
|---|---|
| Player 1 | W, S, A, D |
| Player 2 | cursor keys |
| Player 3 | I, K, J, L |
| Player 4 | 5, 2, 1, 3 (numeric keypad or digit keys) |

| Key | Action |
|---|---|
| P, Pause | pause / resume ("Pause" is shown in the header) |
| Esc | end the current game after a Yes / No question (then scoreboard, highscore); closes a dialog |
| F1 | Help |
| F2 | New game (any of the 40 levels, player names) |
| F3 | Load map (bundled level, sample map or your own `.lvl` file) |
| F5 | Previous level: new game from the last played level |
| F6 | Highest level: new game from the highest unlocked level |
| Alt+H | Highscore |
| Alt+S | Settings (players 1-4, sounds, key redefinition) |
| Alt+O | About |
| Alt+K | Exit |

Game speed (Settings): Very slow 50, Windows XP original 64, Slow 80, Normal 100 (default), Fast 125 or
Very fast 150 px/s. It changes only how fast pacmen and monsters move (the monster slow-down keeps its 10:15
ratio); the clock, bonus timers, effects, immunity and animations keep their original timing.

Key redefinition (Settings): click a player's box, then press the keys for up, down, left and right. Keys with a
fixed meaning (Shift, Ctrl, Alt, F-keys, P, Pause, Esc, Tab, Enter) are not accepted; the box waits for another key.
A key shared by two players steers the first living player that owns it.

## Structure

```
index.html              page: menu bar, game canvas, modal root
src/core/               pure simulation, no DOM (unit tested)
  constants.ts          tile size, timers, scoring, lives, effects
  speed.ts              game speed presets and movement tick intervals
  rng.ts                seedable RNG (Delphi Random(n) semantics)
  field.ts              toroidal grid of cell codes
  movement.ts           pixel stepping, alignment rule, wrap-around, frame interpolation helpers
  pacman.ts             pacman state, movement, death/immunity, mouth animation
  monster.ts, ai.ts     monster AI: random walk, direct chase, BFS chase, wall corner check
  bonuses.ts            bonus table, spawn/lifetime timers
  game.ts               one game over several levels: the four original timers, pickup, catches, events
  progress.ts           highscore insert, winners, next playable level, unlocking
src/render/             layout.ts (original form positions), renderer.ts (1:1 scene, sprites, overlay layers)
src/ui/dialogs/         game dialogs (New game, Load map, Settings, Highscore, Help, About, scoreboard)
src/audio/sound.ts      Web Audio player for the 5 original wav files
src/input/keys.ts       key routing to players
src/storage/storage.ts  versioned JSON in localStorage (settings, progress, highscores) with migration
src/shared/             key bindings, settings type, level entry, clock format (used by several game layers)
src/app/                controller (level flow, input, dialogs), loop, screen (scaling), asset loading, debug API
test/                   Vitest tests mirroring src/
```

The level parser, the original assets, the sprite rasterizer and the classic window chrome come from the
workspace packages in `../../packages` (see the root README).

## Testing

- `npm test`: movement, pickup and scoring, death and immunity, monster AI
  (BFS target and tie order, aggression probabilities, invisible/immune pacmen), bonus timers and effects, level
  completion, game over, determinism, game speed, highscore, persistence and migration, key mapping, layout.
  The level format and the sprite rasterizer are tested in their packages.
- `?debug=1` exposes `window.__game`: `getState()`, `setSeed(n)`, `pause()` (manual stepping), `resume()`,
  `step(ms)`, `loadLevel(n)`, `godMode(on)`, `steer(player, dir)`, `setCell(row, col, code)`,
  `clearPellets(keep)`, `screenImage()` (PNG data URL of the 1:1 game image).

## Deviations from the original

Rules, constants and drawing follow `../../reference/ORIGINAL_BEHAVIOR.md`. Differences:

1. Original: Four Windows timers; on XP the 10 ms timers really ran at about 64 Hz. Here: Fixed-step game time: by default
   pacman and monsters move exactly 1 px per 10 ms (100 px/s), 15 ms while slowed; Settings - Game speed offers 50-150 px/s,
   including "Windows XP original - 64 px/s". Reason: Deterministic, testable, the nominal values from the EXE.
2. Original: 5 s immunity measured with the wall clock (pause did not stop it). Here: Measured in game time; reset at level start.
   Reason: Pause must not use up immunity.
3. Original: Esc not handled (help text claims it ends the game). Here: Esc asks "End the current game?" and ends it on
   Yes. Reason: Known bug; the help text describes it.
4. Original: Highscore loaded into wrong slots (pconfig.ini bug). Here: Versioned JSON in localStorage. Reason: Known bug; browser
   storage.
5. Original: Removed bonus resets the countdown of record "row of the cell". Here: Resets its own countdown. Reason: Known bug (memory
   corruption).
6. Original: Picking a bonus could also silently remove a pellet in the second tile (no points). Here: Only the picked cell is cleared.
   Reason: Lost points bug.
7. Original: Redefined keys applied at once, even on Cancel. Here: Applied on OK. Reason: Cancel must cancel.
8. Original: BFS distances in a byte grid (long paths could collide with markers). Here: Separate distance array. Reason: Robustness;
   same results on shipped levels.
9. Original: Level without `b` line keeps the previous level's bonus state. Here: All bonuses off. Reason: State cleared between levels
   (no shipped level is affected).
10. Original: "Killed" sound also on an ignored second catch of an immune pacman. Here: Only when a life is lost. Reason: No sound
    without death.
11. Original: Game starts at once on program start; after game over the last level restarts at once. Here: Level shown with "Press any
    key to start" at start and after a game end. Reason: Browsers need a user gesture for audio; time to get ready.
12. Original: Game over: message, highscore. Here: Final scoreboard (names, points, bonuses, time survived, winner), then highscore.
    Reason: Renewed requirement.
13. Original: New game lists only unlocked levels. Here: All 40 levels, all selectable; the highest reached level is
    shown. Reason: Renewed requirement.
14. Original: Load map: own maps only (`s 0`), file dialog. Here: Bundled levels, sample map Hurikán, or a file from disk; files play as
    custom map (level 0, then level 1). Reason: Renewed requirement.
15. Original: Help: WinHelp file. Here: Built-in Help dialog (layout of the unused TDHelp form), translated, with the map format.
    Reason: No WinHelp in browsers.
16. Original: Exit closes the program. Here: Ends the game and tries `window.close()`. Reason: Browsers only close windows opened by
    script.
17. Original: Czech texts ("Body:", "Pauza", ...). Here: English ("Points:", "Pause", ...); level names unchanged. Reason: Renewed
    requirement.
18. Original: About: e-mail and web address. Here: Removed (defunct); "Renewed edition (c) current year" added. Reason: Owner's request.
19. Original: Settings key boxes show "Klávesy N. hráče". Here: Show the current keys, e.g. "Player 1: W, S, A, D". Reason: Usability.
20. Original: Player 4 numpad 5/2/1/3 only. Here: Numpad or digit keys. Reason: Renewed requirement (keyboards without numpad).
21. Original: Maximized window at 1:1, sprites jump 1 px per timer tick. Here: The whole window (menu bar, game, dialogs) is scaled
    to the browser window with a 12 px margin (integer scale, else sharp bilinear), and sprites are drawn with frame
    interpolation on display pixels. Reason: Modern screens and refresh rates; ANALYSIS.md asks for interpolation.
22. Original: Dialog title bars from Windows. Here: Classic blue title bar drawn in HTML. Reason: The reference screenshots have no
    window manager.

23. Original: A missing level file shows a message and leaves an empty game. Here: Missing or broken levels are skipped
    when a level is completed; choosing one shows a message and keeps the current game; a missing last played level
    starts level 1. Reason: Robustness.
24. Original: Settings in pconfig.ini. Here: When the browser blocks site data, the game runs with in-memory settings.
    Reason: Robustness.
25. Original: The header bar and the player panels are as wide as the field, so on maps narrower than 18 columns
    the panels overlap. Here: They are at least 18 columns (468 px) wide and the field is centred under them.
    Maps of 18 and more columns keep the original positions. Reason: The level editor makes narrow maps easy.
26. Original: Map files are read without checks of the size line, an inconsistent map can crash the game. Here: A
    repeated or late `r` line and a plan with a wrong number of cells are rejected with a message; when the stored
    last played map cannot be started, a message is shown and level 1 starts; an unexpected error in a frame is
    reported once and the game goes on with level 1. Reason: Robustness (a bad map froze the game on every reload).
27. Original: Level files are Windows-1250 only. Here: Files with a UTF-8 BOM, or valid UTF-8 with non-ASCII letters,
    are read as UTF-8 (game and editor). Reason: Today's text editors save UTF-8.
28. Original: Long player names run under the life icons, long level names under "Pause". Here: They are cut with
    "..." before the icons and before "Pause". Reason: Readability on narrow maps and with wide letters.
29. Original: Dialogs have a fixed size. Here: A dialog taller than the window gets a shorter text box (Help) or a
    scrolled client area; long messages wrap. Reason: The window is scaled, so low windows must still show the
    OK button.

Known gaps and notes:

- The pacman Pie is rasterized by our own GDI emulation; it differs by up to 4 pixels from the Wine screenshot
  (monsters, texts, walls and HUD match pixel for pixel).
- Sound playback was checked for loading and decoding only (no audio output in the test browser).
- Original quirks that are kept: monsters standing still at level start stay still while all pacmen are invisible;
  the up/down mouth is asymmetric (fixed `sqrt(108)`); custom maps show "Level 0".
- The menu bar is mouse- and shortcut-driven; Windows-style keyboard navigation of the menu (Alt, arrows) is not
  implemented.

## Credits and licences

Game, levels, graphics and sounds: Radek Beran, 2003. Pixel fonts generated from the Wine project's MS Sans Serif
bitmap fonts (LGPL 2.1+, see `packages/assets/files/fonts/README.txt`).
