# PEditor.exe (Pacman Editor 1.0, 2003, Delphi 7) - extracted assets

Source: `../original/PEditor.exe` (SHA-256 `96e21269...ce7f5b`, read-only). Extractor scripts (not part of this folder):
`/tmp/claude-1000/s/965412890421/scratchpad/editor-scripts/` (`extract.py` with an ImageList fix, `sheet.py`, `list.py`).
Overview image: `contact-sheet.png` (all images, 3x nearest-neighbour, grey background).

The EXE has only 2 forms: `TEDITOR` (main window) and `TDABOUT` (about box). No other dialog exists: there is no
"new level / dimensions" dialog and no properties dialog (all properties are controls on the main form).

## Editor tiles - `forms/images/TEDITOR.<name>.Picture.png` (+ original `.bmp`)

Hidden `TImage`s on the main form. The editor draws them opaque with `Canvas.Draw` on the paint box `Ed`
at `((col-1)*26+1, (row-1)*26+1)`. All 24-bit BMP.

| Name | Size | Content | Same as game (`../../extracted/forms/images/`) |
|---|---|---|---|
| wall1..wall6 | 26x26 | wall types 1..6 | **pixel-identical** to `TMPACMAN.wall1..wall6` |
| ball | 26x26 | pellet on black | **pixel-identical** to `TMPACMAN.ball` |
| pac1..pac4 | 27x27 | player 1-4 start (yellow, pale green, light blue, orange) on **black** | same pixels as `TDNEWGAME.N1..N4` except the background: black #000000 here, #E0DFE3 in the game |
| enemy | 26x26 | blue-violet ghost #8080FF with green eyes, on black | no bitmap in the game (the game draws monsters in code) |
| background | 26x26 | empty cell: black, white (#FFFFFF) right column x=25 and bottom row y=25 (grid lines) | editor only |

No bonus bitmaps (bon1..bon5) are in the editor: bonuses cannot be placed, only enabled by check boxes.

## Toolbar ImageList `TEDITOR.Icons` - `forms/images/TEDITOR.Icons.Bitmap.NN.png`

17 images, 16x16, 32-bit colour + 1-bit mask (`.strip.png` 64x80 = 4 per row, `.mask.png`), background CLR_NONE.
Transparent PNGs (alpha from the mask).

| Index | Picture | Used by toolbar button |
|---|---|---|
| 00 | white page (new) | ToolButton2 - New |
| 01 | open folder | ToolButton3 - Open |
| 02 | floppy disk | ToolButton4 - Save |
| 03 | yellow pacman | ToolButton10 - Pacman 1 |
| 04 | light-blue pacman | ToolButton14 - Pacman 3 |
| 05 | pale-green pacman | ToolButton13 - Pacman 2 |
| 06 | orange pacman | ToolButton15 - Pacman 4 |
| 07 | black X | ToolButton1 - Exit |
| 08 | pellet | ToolButton16 - Kulička |
| 09..12 | wall1..wall4 (scaled) | ToolButton6..9 - Zeď 1..4 |
| 13 | ghost | ToolButton17 - Nepřítel |
| 14 | eraser (red/white) | ToolButton18 - Guma |
| 15 | wall6 water (scaled) | ToolButton23 - Zeď 6 |
| 16 | wall5 brick (scaled) | ToolButton22 - Zeď 5 |

## Icons, cursors, RT_BITMAP

- `icons/MAINICON.ico` + `MAINICON_32x32_24bit.png`: byte-identical to the game MAINICON. Form icons
  `TEDITOR.Editor.Icon` and `TDABOUT.DAbout.Icon` are pixel-identical to it (yellow pacman on blue gradient).
- `cursors/32761..32767`: VCL stock cursors, byte-identical to the game's (`.cur` files).
- `bitmaps/`: 11 VCL stock glyphs (BBABORT, BBALL, BBCANCEL, BBCLOSE, BBHELP, BBIGNORE, BBNO, BBOK, BBRETRY, BBYES,
  PREVIEWGLYPH), 4-bit, transparent colour clOlive #808000; byte-identical to the game's. Not used by the editor UI
  (no TBitBtn). No TMediaPlayer glyphs (no sound in the editor).

## Forms - `forms/*.dfm.txt` (decoded TPF0, UTF-8; `.dfm.bin` = raw)

| Form | Purpose |
|---|---|
| TEDITOR (`Editor`) | main window 789x622, caption `Pacman Editor - Nový level`, colour $00D8D1D3; toolbar, property controls, paint box `Ed` 780x390 at (0,128), two note labels, menu, TOpenDialog, TSaveDialog, ImageList |
| TDABOUT (`DAbout`) | "O programu" 401x196: `Pacman Editor` (bold 13 px), `Verze: 1.0`, `Autor: Radek Beran`, e-mail, web, `Copyright 2003`, freeware text, OK button |

`forms/images/INDEX.txt` lists every binary property with size and output files.

## Strings - `strings/`

- `strings-of-interest.txt` - all string literals of the editor unit with addresses (tool names, file comment lines,
  messages), plus the form texts.
- `rt_string.txt` - VCL RT_STRING resourcestrings (English: MessageDlg captions `Warning`/`Error`/`Confirm`,
  buttons `&Yes`/`&No`). `version.txt` - version info. `DLGTEMPLATE.txt` - VCL stock dialog template.
