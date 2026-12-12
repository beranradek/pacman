# Pacman 1.0 (2003, Delphi 7) - extracted assets

Source: `../original-install/Pacman.exe` and `../original-install/PACMAN.HLP` (read-only).
Extractor scripts (not part of this folder): `/tmp/claude-1000/s/965412890421/scratchpad/asset-scripts/`
(`extract.py`, `sheet.py`, `strs.py`, `interest.py`, `hlp.py`).

Overview image: `contact-sheet.png` (all images, 2x nearest-neighbour, grey background).

## Key finding

The game sprites are **not** RT_BITMAP resources. They are hidden `TImage` components (`Visible = False`) on the main form
`TMPACMAN`, stored as `Picture.Data` inside the DFM. All 38 RT_BITMAP resources are Delphi VCL stock glyphs (TBitBtn,
TMediaPlayer), not game art.

There are **no bitmaps for ghosts (enemies) or for the moving pacmen**. They are most likely drawn in code on the `HPlocha`
TPaintBox canvas (shapes such as Pie/Ellipse). The timer `CPacOpen` (50 ms) likely drives the mouth open/close animation.
The only reference for the ghost look is the in-game screenshot `forms/images/TDABOUT.PacLogo.Picture.png`
(downscaled - not pixel exact): blue-violet ghosts with light eyes, yellow and pale-green pacmen, small yellow pellets,
wall type 3 (ice), olive-brown HUD bar with player names, `Body:` (points) and life icons.

No TImageList exists in any form, so no ImageList strips had to be decoded. No animation frame sets exist as bitmaps.

## Game sprites (main form TMPACMAN) - `forms/images/`

All are 24-bit BMP (also saved as `.bmp` original next to `.png`). No `Transparent = True` property is set on the TImages,
so the game most likely draws them opaque (`Canvas.Draw`) onto a black playfield. Map cell size = 26x26 px.
Playfield max 15 rows x 30 cols (from the help) -> 780x390 px; TPaintBox `HPlocha` is 782x516 (with HUD).

| File (`TMPACMAN.<name>.Picture.png`) | Size | Background / transparent guess | Content |
|---|---|---|---|
| ball | 26x26 | black #000000 | pellet ("kulička"), small yellow dot - map code `2` |
| bon1 | 26x26 | black | bonus 1: big gold ball = power pellet, "eat enemies" (help: Požírání nepřátel) |
| bon2 | 26x26 | black | bonus 2: red apple = slow down enemies (Zpomalení nepřátel) |
| bon3 | 26x26 | dark grey #1D1D1D (not pure black!) | bonus 3: cherries = invisibility (Neviditelnost) |
| bon4 | 26x26 | black | bonus 4: pink heart = extra life (max 6) |
| bon5 | 26x26 | black | bonus 5: silver/gold coin = extra points (Body navíc) |
| wall1 | 26x26 | opaque tile | wall type 1: light grey metal panel with red corner rivets |
| wall2 | 26x26 | opaque tile | wall type 2: dark red / olive-green ornamental (carpet) pattern |
| wall3 | 26x26 | opaque tile | wall type 3: ice - white with light-blue cracks, navy border |
| wall4 | 26x26 | opaque tile | wall type 4: green marble / bevelled green pattern |
| wall5 | 26x26 | opaque tile | wall type 5: red brick |
| wall6 | 26x26 | opaque tile | wall type 6: blue with white bubbles (water) |
| pacz1 | 18x18 | HUD olive #463600 | life icon player 1: yellow pacman facing right |
| pacz2 | 18x18 | HUD olive #463600 | life icon player 2: pale green pacman |
| pacz3 | 18x18 | HUD olive #463600 | life icon player 3: light blue pacman |
| pacz4 | 18x18 | HUD olive #463600 | life icon player 4: orange pacman |

Notes:
- Bonus order bon1..bon5 = order of the level file line `b` (bonus enabled flags: eat, slow, invisible, +life, +points).
- Wall order wall1..wall6 = level file `z <1-6>` (wall type). Confirmed by the help file, which shows the same pictures
  (`help/images/bm0..bm4` = bon1..bon5, `bm5..bm10` = wall1..wall6, pixel identical).
- `pacz*` background is the HUD colour #463600 (RGB 70,54,0); use it as the HUD panel colour.
- Player colours: P1 yellow #FFFF00, P2 pale green, P3 light blue, P4 orange.

## Dialog pictures - `forms/images/`

| File | Size | Content |
|---|---|---|
| TDABOUT.PacLogo.Picture.png | 171x139, 24-bit | downscaled in-game screenshot (level 1 "První lekce", 2 players), used as About logo |
| TDHSCORE.cup.Picture.png | 63x83, 24-bit | golden trophy cup on light grey, Highscore dialog |
| TDNEWGAME.N1..N4.Picture.png | 27x27, 24-bit | player 1-4 pacman icons (yellow, pale green, light blue, orange) on #E0DFE3 |
| TDSETUP.Image1..4.Picture.png | 27x27, 24-bit | identical to TDNEWGAME.N1..N4 |
| *.Icon.ico / *_32x32_24bit.png | 32x32 | form icons; pacman face on blue gradient; same look as MAINICON (2 byte-variants) |

`forms/images/INDEX.txt` lists every binary property: form, property, byte size, decoded type, output files.

## Help file pictures - `help/images/`

`bm0..bm10.png` (26x26, 24-bit, WinHelp SHG/MRB, RLE) - copies of bon1..bon5 and wall1..wall6 (see above).

## RT_BITMAP resources - `bitmaps/` (Delphi VCL stock, not game art)

All 4-bit (16 colours). Transparent colour = bottom-left pixel #808000 (clOlive), standard VCL glyph convention.
`.bmp` = original with BITMAPFILEHEADER added; `.png` = lossless palette copy.

| Name | Size | bpp | Bottom-left | Content |
|---|---|---|---|---|
| BBABORT, BBCANCEL | 36x18 | 4 | #808000 | TBitBtn glyph: red X (normal + disabled frame) |
| BBALL | 36x19 | 4 | #808000 | TBitBtn: double green check |
| BBCLOSE | 36x18 | 4 | #808000 | TBitBtn: door exit |
| BBHELP | 36x18 | 4 | #808000 | TBitBtn: question mark |
| BBIGNORE | 36x18 | 4 | #808000 | TBitBtn: running man |
| BBNO | 36x18 | 4 | #808000 | TBitBtn: red no-entry sign |
| BBOK, BBYES | 36x18 | 4 | #808000 | TBitBtn: green check |
| BBRETRY | 36x18 | 4 | #808000 | TBitBtn: green refresh arrows |
| CL_/DI_/EN_MP* (27) | 12-21 x 13-16 | 4 | #808000 (DI_MPPREV: #C0C0C0) | TMediaPlayer buttons: colored / disabled / enabled |
| PREVIEWGLYPH | 16x16 | 4 | #808000 | VCL print-preview glyph |

Each TBitBtn glyph is a 2-frame strip (2 x 18 px): frame 0 normal, frame 1 disabled.

## Cursors and icons

- `cursors/32761..32767.png` + `.cur` - VCL stock cursors, 32x32 1-bit: 32761 hand point (crHandPoint), 32762 SQL hourglass,
  32763 multi-drag, 32764 vertical split, 32765 horizontal split, 32766 drag, 32767 no-drop.
  In the PNGs, screen-inverting pixels (AND=1, XOR=1) are shown as semi-transparent magenta.
- `icons/MAINICON.ico` (as-is, rebuilt from RT_GROUP_ICON) and `MAINICON_32x32_24bit.png`: yellow pacman face, blue background.

## Forms - `forms/*.dfm.txt` (decoded from binary TPF0; `.dfm.bin` = raw)

Text is UTF-8. Delphi 7 stored WideString captions as vaUTF8String. `ShortCut` and numeric `Color` values have an added
`// ...` comment (not valid Delphi syntax; remove the comment to load in Delphi). Binary blobs show first 128 bytes as hex.

| Form | Purpose | Key UI elements |
|---|---|---|
| TMPACMAN (MPacman) | main window, "Pacman 1.0", 808x587, maximized | TPaintBox `HPlocha` 782x516 (playfield + HUD); hidden sprite TImages; 5 hidden TMediaPlayers (SoundPick, SoundBonus, SoundKL, SoundGO, SoundKilled); timers `Casovac` (1000 ms, game clock), `CNepratel` (10 ms, enemies), `CPacmanu` (10 ms, pacmen), `CPacOpen` (50 ms, mouth); TOpenDialog `*.lvl` in `level`; main menu (below) |
| TDNEWGAME | "Nová hra" - new game | ListBox `dlevely` (available levels), 4 name edits `Jm1..Jm4` (MaxLength 10) with player icons, OK/Cancel |
| TDSETUP | "Nastavení" - settings | ComboBox number of players 1-4 (default 2), RadioGroup "Zvuky" on/off, 4 key-capture edits "Klávesy N. hráče" |
| TDHSCORE | "Highscore" | trophy picture, "10 nejlepších podle počtu bodů:", ranks 1.-10. with name and points labels |
| TDLOADMAP | "Načíst mapu ..." | "Zadejte název mapy v adresáři level (bez přípony):", edit, OK/Cancel |
| TDABOUT | "Pacman 1.0" about box | PacLogo screenshot, author, e-mail, web, version 1.0, Copyright © 2003, freeware text |
| TDHELP | "Nápověda" - built-in help | TMemo with rules and controls (alternative to PACMAN.HLP) |

Main menu (TMPACMAN): Hra -> Nová hra ... (F2), Načíst mapu ... (F3), Minulý level (F5), Nejvyšší level (F6),
Highscore ... (Alt+H), Konec (Alt+K); Nastavení -> Nastavení ... (Alt+S); Nápověda -> Nápověda (F1), O programu (Alt+O).

## Strings - `strings/`

- `rt_string.txt` - 261 RT_STRING entries: all Delphi RTL/VCL resourcestrings (colour names, error texts), no game text.
- `strings-of-interest.txt` - Delphi string literals from the game units with file offsets (messages such as
  "Game Over", "Level dokončen.", "Gratuluji, dokončili jste poslední level hry!", "Pauza", "Body: ", sound paths
  `sound/*.wav`, `pconfig.ini`, `plevel.ini`, `pacman.hlp`, key names nahoru/dolů/doleva/doprava), then RTTI/shortstring runs.
- `DLGTEMPLATE.txt` - VCL stock dialog template (not game UI). `version.txt` - version info.

## Help - `help/PACMAN.md`

Full text of the 5 WinHelp topics (rules, controls, menu, custom map format, about), with picture links.
The "Tvorba vlastní mapy" topic documents the `.lvl` format.
