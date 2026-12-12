# Pacman Editor 1.0 (PEditor.exe, 2003, Delphi 7) - behaviour specification

Source of truth: `original/PEditor.exe` (SHA-256 `96e212696264f03cb11acb16f8952ef01e2f2a7ca75e7d8d5c9eabebb0ce7f5b`).
Addresses are virtual addresses in that file. Raw listings: `re-notes/`. Assets: `extracted/ASSETS.md`.
Screenshots (Wine, no window manager): `captures/`.

Tags: **[C]** confirmed in machine code, **[O]** observed in Wine, **[I]** inferred.

## 1. Program structure

| Item | Value |
|---|---|
| Forms | `TEditor` (VMT 0x4657d8, main window) and `TDAbout` (about box). No other dialogs [C] |
| Application.Title | `Pacman Editor` (0x468af8) [C] |
| Grid | `Pole[1..15][1..30]` of byte at 0x46bc44, row-major, stride 30 - always the full 15 x 30 [C] |
| Editor cell codes | `0` empty, `1` wall, `2` pellet, `3..6` pacman 1..4 start, `7` enemy start [C] |
| Current tool | byte 0x46bc40 (ids below) [C] |
| Wall type | byte 0x46be06 (`0` = none chosen yet, `1..6`) - one wall type for the whole level [C] |
| File name | AnsiString 0x46be4c (`Nový level` for a new level, else full path from the dialog) [C] |
| `hasFile` | byte 0x46be50 (1 after successful Save As / Open) [C] |
| `dirty` | byte 0x46be51 [C] |
| rows / cols | bytes 0x46be4b / 0x46be4a (only used to read `p` lines and for the redraw after Open) [C] |
| Other globals | name shortstring[50] 0x46be10, signature 0x46be0c, aggression 0x46be49, bonus flags 0x46be44..48 [C] |
| Unused | "pacman placed" flags 0x46be08..0b - written, never read [C] |

Note: the editor codes `3..7` differ from the game (`3..7` = bonuses in the game). Bonuses cannot be placed in the editor.

Event handlers (method table of TEditor) [C]:

| Address | Handler | Bound to |
|---|---|---|
| 0x4669fc | FormCreate | calls `ResetLevel` 0x466094 |
| 0x467b84 | FormClose | unsaved-changes prompt |
| 0x4679f4 | Nastlevel1Click | menu Nový, ToolButton2 |
| 0x468334 | OtevritClick | menu Otevřít, ToolButton3 |
| 0x46789c | Uloit2Click | menu Uložit |
| 0x467948 | ToolButton4Click | toolbar Save (same code as Uloit2Click) |
| 0x46773c | Uloitjako1Click | menu Uložit jako |
| 0x4669ec / 0x4669f4 | Konec1Click / ToolButton1Click | `Close` (0x45d500) |
| 0x468554 | Oprogramu1Click | `DAbout.ShowModal` |
| 0x468690 / 0x468574 | EdMouseDown / EdMouseMove | paint box |
| 0x4687c0 | EdPaint | `RedrawAll(15, 30)` |
| 0x466a04.. 0x4687f4 | ToolButton6..23 Click | select tool, see 3.1 |

Helpers [C]: `DrawGrid` 0x465fcc, `ResetLevel` 0x466094, `DrawTile(x, y)` 0x466300, `RedrawAll(rows, cols)` 0x466500,
`ReskinWalls` 0x466678, `HidePacman` 0x466708, `ApplyToolToCell(row, col)` 0x4667cc, `WriteLevel(): bool` 0x466bd0,
`ReadLevel(): bool` 0x467cec.

## 2. Window layout and look

### 2.1 Main form (DFM `TEDITOR`) [C]

- Caption `Pacman Editor - Nový level` (later `Pacman Editor - <file name>`), Width 789, Height 622 (outer), position
  204,75; `BorderIcons = [biSystemMenu, biMinimize]` (no maximize box), BorderStyle default (sizeable, but no control
  is anchored - nothing moves on resize) [C]. Client area in Wine: 781 x 588 incl. menu bar [O].
- Form colour `$00D8D1D3` = RGB(211, 209, 216) (light grey-violet). Font `MS Sans Serif`, Height -11 (8 pt).
- Menu bar, then toolbar (top 0, height 25), then property controls, then paint box `Ed` at (0, 128), 780 x 390,
  then two note labels.

| Control | Pos (L, T) | Size | Content |
|---|---|---|---|
| NameText (TLabel) | 8, 40 | | `Název levelu:` (Level name) |
| JmLevelu (TEdit) | 104, 40 | 161 x 21 | default `noname`, MaxLength 50 |
| Label2 | 8, 72 | | `Agresivita nepřátel:` (Enemy aggression) |
| Agrese (TMaskEdit, no mask) + UpDown1 | 169, 68 / 249, 68 | 80 x 21 / 16 x 21 | default `1`, up-down Min 1 Max 5 |
| Label9 | 8, 104 | | `Číslo standardního levelu:` (Standard level number) |
| CisLevelu (TMaskEdit) + UpDown2 | 169, 100 / 249, 100 | 80 x 21 / 16 x 21 | DFM `21`, up-down Min 1 Max 50 Position 21 |
| TypLevelu (TRadioGroup) | 280, 32 | 121 x 73 | caption `Typ levelu` (Level type), items `standardní level` (standard level), `mapa` (custom map); index 0 |
| Label3 | 416, 45 | | `Bonusy v levelu:` (Bonuses in level) |
| b1, b2, b3 (TCheckBox 17 x 17) | 512, 40 / 64 / 88 | | labels at 536: `"Požírání" nepřátel` (eat enemies), `Zpomalení nepřátel` (slow enemies), `Neviditelnost` (invisibility) |
| b4, b5 | 648, 40 / 64 | | labels at 672: `Životy` (lives), `Body` (points) |
| Ed (TPaintBox) | 0, 128 | 780 x 390 | the map, 30 x 15 cells of 26 px |
| Label10 | 16, 528 | | `Pozn.: Levely ukládejte do adresáře "level".` (Note: save levels to the "level" folder) - font colour clWindow (white) |
| Label11 | 48, 544 | | ` Pro přidání standardního levelu do hry zvyšte počet levelů v 1. řádku souboru "pconfig.ini" a jméno souboru s levelem připište do "plevel.ini"` (To add a standard level to the game, increase the level count in line 1 of "pconfig.ini" and append the level file name to "plevel.ini") - white |
| Label1 | 377, 2 | | duplicate `Agresivita nepřátel:` - hidden behind the toolbar (windowed control on top) [I], not visible [O] |

The white note text on the light form colour has low contrast - this is the original look [O] (`captures/01-*`).
The check boxes have no own visible caption (width 17); the labels next to them are plain TLabels (no FocusControl),
so a click on the label text does not toggle the box [I].

### 2.2 Toolbar (TToolBar, `Images = Icons`, `Customizable = True`, not Flat) [C]

Buttons 23 x 22 at top 2, separators 8 px. Left to right (DFM Left, image index, action):

| Left | Img | Action | `info` text |
|---|---|---|---|
| 0 | 0 | New (= menu Nový) | |
| 23 | 1 | Open | |
| 46 | 2 | Save | |
| 69 | - | separator | |
| 77, 100, 123, 146 | 9, 10, 11, 12 | tool Zeď 1..4 (tool id 1..4) | `Zeď 1`..`Zeď 4` (Wall n) |
| 169 | 16 | tool Zeď 5 (id 5) | `Zeď 5` |
| 192 | 15 | tool Zeď 6 (id 6) | `Zeď 6` |
| 215 | 8 | tool Kulička (id 7) | `Kulička` (Pellet) |
| 238 | - | separator | |
| 246 | 3 | tool Pacman 1 (id 8) | `Pacman 1` |
| 269 | 5 | tool Pacman 2 (id 9) | `Pacman 2` |
| 292 | 4 | tool Pacman 3 (id 10) | `Pacman 3` |
| 315 | 6 | tool Pacman 4 (id 11) | `Pacman 4` |
| 338 | 13 | tool Nepřítel (id 12) | `Nepřítel` (Enemy) |
| 361 | 14 | tool Guma (id 0) | `Guma` (Eraser) |
| 384 | - | separator | |
| 392 | 7 | Exit (= Konec) | |
| 415 / 423 | - | separators 8 / 178 px | |
| 601 | - | label `InfoText` = `Aktivní výběr:` (Active selection) | |
| 666 / 673 | - | separator 7 px, label `info` = current tool name | |

Buttons are plain `tbsButton` (no Grouped/Down): the selected tool is shown only by the `info` label text [C][O].
No hints (tooltips) [C]. `Customizable = True`: double-click on the toolbar opens the Windows "Customize Toolbar"
dialog [I] - not needed in a re-implementation.

### 2.3 Map drawing [C]

- `DrawGrid` (0x465fcc): brush and pen black, `Rectangle(0, 0, Ed.Width, Ed.Height)`; pen white `$FFFFFF`;
  vertical lines `MoveTo(i*26, 0) LineTo(i*26, Ed.Height)` for i = 1..29; horizontal `MoveTo(0, i*26)
  LineTo(Ed.Width, i*26)` for i = 1..14. So: 1 px white lines, no line on the outer left/top edge, cell interior 25 x 25.
- `DrawTile` (0x466300): `Canvas.Draw((col-1)*26 + 1, (row-1)*26 + 1, image[tool])` - opaque bitmap, offset +1:
  tool 0 -> `background`, 1..4 -> `wall1..4`, 5 -> `wall5`, 6 -> `wall6`, 7 -> `ball`, 8..11 -> `pac1..4`, 12 -> `enemy`.
- Effect [O]: 26 x 26 tiles cover the cell interior plus its right and bottom grid line (walls form a solid block);
  `background` re-draws those two lines in white; the 27 x 27 pacman pictures also cover 1 px of the next column/row.
  Pacmen in row 15 are clipped at the paint box bottom (`captures/15-*`, `19-*`).
- `RedrawAll(rows, cols)` (0x466500): `DrawGrid`, then for every cell r = 1..rows, c = 1..cols draw by code:
  0 -> tool 0, 1 -> tool = current wall type (wall type 0 draws the empty `background` - walls invisible), 2 -> 7,
  3..6 -> code + 5, >= 7 -> 12.
- `EdPaint` (OnPaint) = `RedrawAll(15, 30)` - whole grid from data. After Open: `RedrawAll(rows, cols)` of the file.

### 2.4 About box (DFM `TDABOUT`) [C][O]

401 x 196, caption `O programu` (About), colour clBtnFace. `Pacman Editor` (bold, Height -13) at 8,8; `Verze: 1.0`
(Version) 8,40; `Autor: Radek Beran` 8,56; `berad@quick.cz` 40,72; `http://www.beranr.webzdarma.cz` 40,88;
`Copyright 2003` 8,104; `Tento program je FREEWARE, lze ho bez omezení šířit.` (This program is FREEWARE, it may be
distributed without restriction) 8,128; button `OK` 304,128, 81 x 25, ModalResult mrOK. Modal (`captures/04-about.png`).

## 3. Editing model

### 3.1 Tools [C]

| Id | Tool (`info` text) | Effect of `ApplyToolToCell(r, c)` (0x4667cc) |
|---|---|---|
| 0 | `Guma` (eraser, default after New) | cell = 0 |
| 1..6 | `Zeď n` (wall type n) | if `wallType != 0` and `wallType != n`: `ReskinWalls` - all wall cells are redrawn with the new picture. Then `wallType = n`, cell = 1 |
| 7 | `Kulička` (pellet) | cell = 2 |
| 8..11 | `Pacman 1..4` | `HidePacman`: every cell whose code is `tool-5` is **redrawn as empty, but its code is not cleared** (see 3.3). Then cell = `tool-5` (3..6) |
| 12 | `Nepřítel` (enemy) | cell = 7 |

Any tool overwrites whatever is in the cell (no stacking). Enemy count is unlimited [C] (writer byte counter
overflows above 255 -> error path, not reachable in practice).

### 3.2 Mouse [C][O]

- `EdMouseDown` (0x468690): **always sets `dirty = 1` first** (any button, any position). Then, if Shift contains
  ssLeft or ssRight and `0 < X < 781` and `0 < Y < 390`: if right button, the tool is temporarily 0 (eraser);
  `col = (X-1) div 26 + 1`, `row = (Y-1) div 26 + 1`; `ApplyToolToCell(row, col)`; `DrawTile` of the active tool;
  restore the tool. Middle button: only marks dirty.
- `EdMouseMove` (0x468574): same as MouseDown while the left or right button is held - drag-paint (left) and
  drag-erase (right) over every cell the pointer passes [O `captures/12-*`]. MouseMove does **not** set dirty.
- No keyboard editing, no cursor change, no hover highlight.

### 3.3 Pacman placement quirk (original bug) [C][O]

Placing Pacman n on a new cell only hides the old one on screen; the old cell keeps code `n+2`. A repaint (OnPaint,
e.g. after a dialog covered the map) shows both (`captures/06-after-repaint-pacman-moved.png`). The file writer takes
the **first cell in row-major order** with that code, so the saved `h` line may be the old position [O: moved
Pacman 1 from (3,2) to (5,6), file has `h 3 2`]. Dragging with a pacman tool leaves a trail of such hidden codes [I].
The hidden codes also count in validation and in `r` (bounding box). A re-implementation should keep one position per
pacman (fix), unless strict bug-compatibility is wanted.

### 3.4 Property fields [C]

- None of the fields (name, aggression, level number, type, bonuses) sets `dirty`; only a mouse-down on the map does
  [C][O: edit name, then New -> no prompt].
- `TypLevelu` has no OnClick: `CisLevelu` stays enabled in "mapa" mode; its value is just ignored when saving.
- Up-down ranges: aggression 1..5, level number 1..50; both edits accept any typed text (validated at save, 5).

### 3.5 Dimensions [C]

There is no dimension setting. The canvas is always 15 rows x 30 cols (game maximum). On save, `rows` = last row and
`cols` = last column that contains any non-zero cell (bounding box anchored at row 1, col 1). Empty rows/cols at the
right/bottom are cut off; empty rows/cols at the top/left are kept. A level with a trailing empty row/column cannot be
produced (shipped `Level4.lvl` has one - hand made).

### 3.6 Not present [C]

No undo/redo, no copy/paste, no test/preview of the level, no zoom, no grid toggle, no fill tool, no bonus
placement, no status bar, no help, no keyboard shortcuts except the menu ones, no recent files, no command line file.

## 4. Menu and shortcuts (DFM) [C]

| Menu | Item | Shortcut | Action |
|---|---|---|---|
| `&Soubor` (File) | `&Nový` (New) | Ctrl+N | 6.1 |
| | `&Otevřít ...` (Open) | Ctrl+O | 6.2 |
| | `-` | | |
| | `&Uložit` (Save) | Ctrl+S | 6.3 |
| | `Uložit j&ako ...` (Save as) | none | 6.4 |
| | `-` | | |
| | `&Konec` (Exit) | Alt+K | `Close` -> 6.5 |
| `&O programu` (About) | `&O programu ...` | none | About box |

Screenshots: `captures/02-menu-soubor.png`, `03-menu-o-programu.png`.

## 5. Validation and messages

`WriteLevel` (0x466bd0) returns false without writing when [C]:
- fewer than 4 cells have codes 3..6 (counts cells, not distinct pacmen - see 3.3), or
- no cell has code 2 (pellet).

Then the caller shows the warning. Message texts (VCL MessageDlg; caption from VCL resources, English) [C][O]:

| Text | English | Type / buttons | Where |
|---|---|---|---|
| `Soubor nelze uložit, v levelu není ani jedna kulička, nebo nejsou zadány pozice pro všechny čtyři pacmany!` | File cannot be saved, there is no pellet in the level, or positions for all four pacmen are not set! | mtWarning ("Warning"), [OK] | after a failed WriteLevel in Save, Save as, New/Open/Close prompts |
| `Chyba při ukládání souboru!` | Error while saving the file! | mtError ("Error"), [OK] | exception inside WriteLevel (0x4674aa); WriteLevel then returns false, so the warning above follows [O] |
| `Chyba při načítání souboru!` | Error while loading the file! | mtError, [OK] | exception inside ReadLevel (0x4682a5) |
| `Chcete uložit změny v souboru <name>?` | Do you want to save the changes in file <name>? | mtConfirmation ("Confirm"), [Yes, No] | New, Open, Close when dirty; `<name>` = `Nový level` or the full path |

No enclosure check, no check of enemy count, of the wall type, or of the name.
Screenshots: `captures/08-*`, `09-*`, `10-*`, `16-*`, `17-*`.

## 6. File operations

### 6.1 New (0x4679f4) [C][O]

If dirty: confirm. Yes: if `hasFile` -> WriteLevel; on failure warning and **stop** (no reset); if no file -> Save as
dialog, then reset **even if the dialog was cancelled or validation failed** (changes lost). No: reset. Other result:
nothing. Not dirty: reset.

`ResetLevel` (0x466094, also FormCreate): grid = 0; tool = 0 and `info` = `Guma`; wall type = 0; DrawGrid;
name `noname`; `Agrese` = `1`; `CisLevelu` = `21`; TypLevelu = standard; b1..b5 unchecked; file name `Nový level`;
caption `Pacman Editor - Nový level`; rows 15, cols 30; `hasFile = 0`; `dirty = 0`.

### 6.2 Open (0x468334) [C][O]

1. If dirty: confirm. Yes: no file -> Save as dialog, then continue; file -> WriteLevel, on failure warning and stop.
   No: continue (changes dropped later). Other: stop.
2. `TOpenDialog`: filter `Pacman levely|*.lvl`, DefaultExt `lvl`, no InitialDir (current/last folder) [C].
   Wine shows it in Czech: title area `Náhled`, buttons `Otevřít`/`Storno` (`captures/13-open-dialog.png`) [O].
3. On OK: file name := dialog path, caption := `Pacman Editor - <path>` (before reading), ReadLevel; on success
   `RedrawAll(rows, cols)`, `hasFile = 1`, `dirty = 0`.
4. On read error: message; grid is already cleared and partly filled, the map is not redrawn (stale picture until
   the next repaint), caption/file name already changed, `hasFile`/`dirty` unchanged [C][O] - a following Save can
   overwrite that file with the partial data if `hasFile` was 1.

### 6.3 Save (0x46789c, toolbar 0x467948) [C]

`hasFile = 0` -> Save as. Else WriteLevel to the current file (no overwrite prompt, no backup); failure -> warning.
Save is possible when not dirty. `dirty` is cleared by a successful write (0x467494).

### 6.4 Save as (0x46773c) [C][O]

`TSaveDialog`: FileName := current file name (`Nový level` for new levels - the DFM default `*.lvl` is overwritten),
filter `Pacman level|*.lvl`, DefaultExt `lvl`, Options `[ofOverwritePrompt, ofHideReadOnly, ofEnableSizing]`, no
InitialDir. On OK: file name and caption are set **before** writing (also when the write then fails); WriteLevel;
success -> `hasFile = 1`; failure -> warning (`hasFile` stays 0, so the next Save opens the dialog again).
Cancel -> nothing. (`captures/07-saveas-dialog.png`.)

### 6.5 Close (FormClose 0x467b84) [C][O]

If dirty: confirm. Yes -> Save (Save as when no file; cancel or failure -> warning only). The window always closes
(Action is not changed) - there is no way to cancel closing. Exit button, `Konec`, Alt+K and the system close all
go through this.

## 7. File writer (WriteLevel 0x466bd0) [C]

Delphi `TextFile`: `AssignFile` + `Rewrite`, `Write`/`WriteLn` (CRLF), integers without padding, `CloseFile`.
Bytes: the name is written as ANSI bytes of the system code page - cp1250 on Czech Windows [O: `Ž` -> 0x8E].
All other text is ASCII. The last line has **no line end**. Exact template (`␍␊` = CR LF):

```
{signatura: cislo standardniho levelu (u mapy 0) }␍␊
s <sig>␍␊
{jmeno levelu}␍␊
j <name>␍␊
{rozmery herniho pole}␍␊
r <rows> <cols>␍␊
{herni plan, 0-prazdne pole; 1-zed; 2-kulicka;}␍␊
p<for c in 1..cols: " " + (cell <= 2 ? cell : 0)>␍␊        <- one line per row 1..rows
{souradnice pro 4 mozne hrace}␍␊
h <r> <c>␍␊                                                 <- for pacman 1..4
{pocet nepratel a jejich souradnice}␍␊
n <count>␍␊
n <r> <c>␍␊                                                 <- every enemy, row-major order
{agresivita nepratel (1-5), nejvyssi agresivita je 5}␍␊
a <aggr>␍␊
{typ zdi}␍␊
z <wallType>␍␊
{vyskyt bonusu: pozirani nepr., zpomaleni, neviditelnost, +zivot, +body}␍␊
b <b1> <b2> <b3> <b4> <b5>
```

Values:
- `sig`: TypLevelu = `mapa` -> `0`. Else `v = StrToInt(CisLevelu.Text)`: `v <= 0` -> `21`; `1..100` -> `v`;
  `> 100` -> range-check exception (error path). Non-numeric text -> EConvertError (error path).
- `name`: `JmLevelu.Text` truncated to 50 chars (shortstring[50]); written after `j ` (so the file has one space
  between `j` and the name; the game keeps that space as part of the name).
- `rows`, `cols`: bounding box of non-zero cells (3.5).
- `p` cells: codes 3..7 (pacmen, enemies) are written as `0` - a start cell never holds a pellet or wall.
- `h`: for pacman i, `Write('h')`, then the first cell in row-major order with code `i+2` -> `WriteLn(' r c')`.
  If that pacman is missing (possible only with hidden codes, 3.3), no ` r c␍␊` is written and the `h` is glued to
  the next line (malformed file) [C].
- `n`: count of cells with code 7 (within rows x cols - always all of them), then one line per enemy.
- `aggr`: `v = StrToInt(Agrese.Text)`; `1..5` -> `v`, else `1`; non-numeric -> error path. [O: `9` -> `a 1`]
- `wallType`: global 0x46be06 - `0` if no wall tool was used since New (the game treats 0 as wall 1).
- `b1..b5`: check boxes b1..b5 as `1`/`0`.

Error path [C][O]: an exception after `Rewrite` (bad number, range) leaves the file truncated (0 bytes in Wine) and
the handle open; in Wine every later save to the same file in that session failed with the same error [O].

Comparison with the shipped levels (model `re-notes/writer_model_roundtrip.py`, result
`re-notes/roundtrip-vs-shipped-levels.txt`): read + re-write gives **byte-identical** output for 30 of 41 files
(Level1, 3, 6-8, 10, 12, 13, 19-40). The others were edited by hand: `{rozmery herniho pole} ` with a trailing space,
pellets under start positions, a trailing empty row (Level4), extra spaces, other enemy order. Wine check [O]:
Level1.lvl opened and saved unchanged is byte-identical to the original.

## 8. File reader (ReadLevel 0x467cec) [C]

Clears the whole grid, then reads the file with Delphi `Read` (integers skip spaces and line ends) until EOF.
Each step reads one char and dispatches (case-sensitive, lower-case only):

| Char | Action |
|---|---|
| `s` | read int: `0` -> TypLevelu = mapa (CisLevelu text unchanged); else TypLevelu = standard, CisLevelu = value |
| `j` | skip one char (the space), read the rest of the line into name (max 50 chars), set JmLevelu |
| `r` | read rows, cols |
| `p` | next row counter (1, 2, ...), read `cols` ints into that row (raw codes), then skip the rest of the line |
| `h` | counter++; only first 4: read r, c; cell = counter + 2; rest of line skipped |
| `n` | first `n` line: count read and ignored; each later `n` line: read r, c, cell = 7 |
| `a` | read int into Agrese text (not clamped) |
| `z` | read int into wall type (not checked) |
| `b` | read 5 ints, each non-zero -> 1, set check boxes |
| other (incl. `{`, blank, CR) | skip the rest of the line |

Tolerance: LF-only files load fine [O]; `p` lines with more numbers are fine; fewer numbers make `Read` consume the
next line (usually an error) [I]; coordinates outside 1..15 / 1..30, more than 15 `p` lines or non-numeric values
raise an exception -> `Chyba při načítání souboru!` [C][O]. Fields whose line is missing keep their previous values
(name, type, number, aggression, wall type, bonuses) [C][O]. `p` values 3..7 would show as pacman/enemy; >7 as enemy.

## 9. Uncertain items

| Item | Status |
|---|---|
| Real Windows look (window frame, XP/98 theme, MS Sans Serif rendering, dialog captions) | Wine without WM shows no title bars; captions `Warning`/`Error`/`Confirm` are from the VCL string table [C], not seen [O] |
| Toolbar button style (raised vs flat) on real Windows | DFM has no `Flat` -> standard raised buttons [I]; Wine draws them flat [O] |
| Esc / close box on the confirm dialog (Yes/No only) | [I] no effect or mrCancel -> New: no action; Open: abort; Close: window closes |
| Value stored for a non-numeric `p` entry before the error | [O] garbage (shown as enemy) - irrelevant, load fails |
| File handle leak after a failed save on real Windows | [I] same sharing-violation behaviour as in Wine |
| Trail of hidden pacman codes while dragging a pacman tool | [I] from code, not tested |
| "Customize Toolbar" dialog on double-click | [I] from `Customizable = True` |

## 10. Captures (`captures/`)

`01` new level (full screen + client crop), `02`/`03` menus, `04` about, `05` every tool placed, `06` repaint after
moving pacman 1 (ghost), `07` Save as dialog, `08` save error, `09` validation warning, `10` unsaved-changes prompt,
`11` wall re-skin, `12` drag paint / right-drag erase, `13` open dialog, `14` Level1, `15` Hurikán (30 x 15),
`16` load error (stale map), `17` close prompt, `18` toolbar 2x, `19` tiles 4x. All in Wine: Czech common dialogs,
Tahoma-like font instead of MS Sans Serif, no title bars; stale pixels of closed dialogs can remain until a repaint.
