# Pacman 1.0 - level editor

Browser re-implementation of the original level editor **PEditor.exe 1.0** (Radek Beran, 2003). It has the
original main window (menu bar, toolbar with the original glyphs, property controls, black 30 x 15 map with a white
grid, note lines), the original editing rules and the original file output. The behaviour is specified in
`reference/editor/EDITOR_BEHAVIOR.md`; deviations are listed below.

```bash
npm run dev:editor                          # from the repository root
npm run build --workspace @pacman/editor    # static build into apps/editor/dist/
```

## Usage

- Choose a tool in the toolbar (Wall 1-6, Pellet, Pacman 1-4, Enemy, Eraser). "Active tool:" shows the tool.
- Left button click or drag paints with the tool, right button click or drag erases.
- A level has one wall type: painting with another wall tool changes all walls.
- Each pacman has one start cell: placing it again moves it.
- Properties: level name (max 50 characters), enemy aggression 1-5, standard level number, level type (standard
  level or map; a map is saved with number 0), the 5 bonuses that can appear in the level.
- Save writes the smallest field that holds all used cells (from row 1, column 1). A level needs the starts of
  all 4 pacmen and at least one pellet.
- Load a saved level in the game with Game > Load map (F3) > Open file.

| Menu | Item | Shortcut |
|---|---|---|
| File | New | Alt+N (also Ctrl+N where the browser allows it) |
| | Open ... (a .lvl file from disk) | Ctrl+O |
| | Open bundled level ... (the 40 standard levels and the sample map) | |
| | Save | Ctrl+S |
| | Save as ... | Ctrl+Shift+S |
| | Exit (closes the level) | Alt+K |
| Edit | Undo / Redo | Ctrl+Z / Ctrl+Y, Ctrl+Shift+Z |
| About | About ... | |

In Chrome and Edge, Open and Save use the File System Access API: Save writes back to the opened file, Save as
shows a save dialog with a .lvl filter. Other browsers open with a file input and save as a download.

## Structure

```
src/
  model/      pure TS, unit tested: cell codes and tools, state, applyTool, reader (original ReadLevel),
              writer (bounding box, save validation, file text), undo history, session (file name, changed flag)
  ui/         form (main window controls in the original coordinates), map painter (original DrawGrid / DrawTile
              at 1:1), presenter (scale to the window, crisp map canvas), dialogs, browser file access
  app/        controller (mouse, properties, shortcuts, file commands), debug API
  assets/     editor-only bitmaps of PEditor.exe: 27 x 27 pacman starts, enemy, empty cell, toolbar glyphs
test/         Vitest tests of the model (inline fixtures and the shipped levels)
```

## Testing hooks

With `?debug=1` the page has `window.__editor`: `getState()`, `setTool(id)` (0 eraser, 1-6 walls, 7 pellet,
8-11 pacmen, 12 enemy), `paint(row, col, button)` (1-based like the file; button 2 erases), `undo()`, `redo()`,
`serialize()` (`{ binary, base64 }` file bytes, or `{ problems }`), `loadText(text, fileName)`, `mapImage()`.

## Deviations from the original

Fixed bugs:

1. Placing a pacman start clears its previous cell. The original only hid it on screen and kept its code, so the
   file could get the old position and the hidden cells counted in the size and in the validation.
2. Changes of the properties (name, aggression, number, type, bonuses) mark the level as changed. In the original
   only a mouse click on the map did. A click that changes nothing does not mark it; an undo back to the saved
   state clears the mark.
3. The unsaved-changes prompt has Yes / No / Cancel, and Cancel (or Esc) keeps the level. In the original New
   lost the changes after a cancelled Save as, and Exit always closed.
4. A failed save never damages the file: the level is checked before writing, and the browser replaces the file
   only after a complete write. The original truncated the file on an error.
5. Aggression must be 1-5 and the standard level number 1-100 (whole numbers; the edits accept digits only).
   The original silently wrote aggression 1 for wrong values and number 21 for 0, and failed on other text.
   A map is still written with number 0.
6. Save also checks what the game needs to load the file: name characters that Windows-1250 cannot store, and a
   load test with the game's parser. Every saved file opens in the game.
7. A broken file is not loaded at all and the open level stays. The original showed the error with a half-loaded
   grid and a changed file name. Plan values other than 0-2 and wall types above 6 count as errors.
8. Lines missing in a file get the new-level values, not the values of the previous level.
9. Walls of a file with wall type 0 are drawn as wall 1 (as the game shows them), not invisible.

Browser additions:

10. Open bundled level: a list of the levels shipped with the game.
11. Open and Save with the File System Access API, or a file input and a download.
12. Undo / Redo (Edit menu, Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z). A drag is one step; typing in one field is one step.
13. The browser warns before the page is closed or reloaded with unsaved changes. The page title shows `*` then.
14. Ctrl+Shift+S for Save as. New also has Alt+N because Chrome keeps Ctrl+N.
15. Exit closes the level (with the unsaved-changes prompt) and shows a new level: a page cannot close itself.
16. The note lines tell how to use a level in the browser game.
17. Toolbar buttons have tooltips. Labels of the check boxes and edits toggle or focus their control.
18. The editor is scaled to the browser window like the game. The message boxes and dialogs have a drawn title
    bar. The About box leaves out the defunct e-mail and web address and adds "Renewed edition".
19. English texts. Level names are data and stay as written.
