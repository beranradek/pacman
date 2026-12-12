# Raw RE notes - Pacman.exe (Delphi 7, 2003)

Files `*.asm.txt` are objdump (Intel syntax) listings of the important routines. Addresses are virtual addresses
(image base 0x400000, CODE file offset 0x400 -> VA 0x401000). Linear disassembly: jump tables and float/string
literals that sit between functions decode as garbage instructions; the decoded values are listed below.

Tools: REA/Hopper (function naming), objdump, own Python helpers (VMT/DFM parser) in the session scratchpad.

## Class / RTTI facts

- VMT TMPacman 0x464d54, instance size 0x3cc, published methods (vmtMethodTable = VMT-0x34):
  Pacman101Click 0x46b92c, KonecClick 0x4673c8, Npovda1Click 0x4673d0, NovaClick 0x46a640, CasovacTimer 0x46acf4,
  CNepratelTimer 0x46aebc, FormKeyDown 0x46af1c, CPacOpenTimer 0x46b0c8, FormDestroy 0x46b150, MinLevelClick 0x46b160,
  NejLevelClick 0x46b19c, SetupClick 0x46b1c4, CPacmanuTimer 0x46b35c, NacistMapuClick 0x46b370,
  Highscore1Click 0x46b580, FormCreate 0x46b5b4, FormResize 0x46b8dc, HPlochaPaint 0x46b924.
- TDSetup 0x463f04: FormCreate 0x4641ac, Player1..4Enter 0x4641ec/0x464210/0x464234/0x464258,
  Player1..4KeyDown 0x46427c/0x46443c/0x4645fc/0x4647bc. TDNewGame 0x463c54: dlevelyKeyDown 0x463e44.
  TDAbout 0x4639a4: BitBtn1Click 0x463b8c. TDHScore 0x464a00, TDLoadMap, TDHelp have no game logic.
- TMPacman published fields (offset in form object): wall1 0x33c, wall2 0x340, wall3 0x344, wall4 0x348,
  wall5 0x3a0, wall6 0x3a4, pacz1..4 0x350..0x35c, ball 0x360, bon1..5 0x364..0x374, HPlocha 0x39c,
  Casovac 0x318, CNepratel 0x330, CPacOpen 0x338, CPacmanu 0x378, SoundPick 0x334, SoundBonus 0x388,
  SoundKL 0x38c, SoundGO 0x390, SoundKilled 0x394, OpenMap 0x398.
- TMPacman private fields: 0x3a8 = player count (byte), 0x3a9 = sound (byte, 1 = on, 2 = off),
  keys word at form+0x3a0+player*8+dir*2 (player 1..4, dir 1..4 = up, down, left, right; player 1 up = 0x3aa).

## RTL identified

0x402fe8 Random(n), 0x4029d0 Randomize, 0x402a1c Trunc, 0x402a10 Round, 0x40a0f8 Now, 0x40871c IntToStr,
0x40ad30 TimeToStr-like (DateTimeToString with LongTimeFormat), 0x4296d4 ShowMessage, 0x4295dc MessageDlg,
0x462a08 TMediaPlayer.Play, 0x4626cc TMediaPlayer.Open, 0x41e08c TCanvas.Draw, 0x41e138 Ellipse,
0x41e284 Pie, 0x41e2dc Polygon, 0x41e314 Rectangle, 0x41e3c4 TextOut, 0x41dad4 TBrush.SetColor,
0x41dbf0 TBrush.SetStyle, 0x41d7f4 TPen.SetColor, 0x41d308 TFont.SetColor, 0x41d5a8 TFont.SetSize,
0x41d5d4 TFont.SetStyle, 0x42b494 TTimer.SetInterval, 0x402884 IOResult check, 0x402d24 Assign,
0x402ab4 Reset, 0x402ac0 Rewrite, 0x402dec Close, 0x403040 Read(char), 0x4030ac Read(integer),
0x403184 Read(shortstring), 0x403190 ReadLn, 0x402f90 Eof, 0x4034a4 Write(int), 0x403428 Write(char),
0x4034ac Write(shortstring), 0x4034e0 WriteLn, 0x408c04 FileExists.

## Decoded literals

- 0x465a08 / 0x46618c / 0x467370: float 26.0; following float 1.0 (tile = Trunc(px/26 + 1)).
- 0x465a64 -1.0, 0x465a68 24.0, 0x465a6c 3600.0, 0x465a70 5.0 (immunity 5 s).
- 0x468da4 float 13.0, 0x468da8 extended 108.0 (sqrt(108) used in Pie for up/down).
- Bonus table init 0x46753c (see ORIGINAL_BEHAVIOR.md).
- Pacman colours 0x46cfac: $00FFFF, $C0DCC0, $F0CAA6, $1C8DFF; immune colours 0x46cfbc: $B1CFCE, $BBC6C2,
  $C8C8B9, $BABAC7.

## Globals (BSS)

| Address | Meaning |
|---|---|
| 0x46ec3c | MPacman form pointer |
| 0x46ec44 | monster list head (linked by +0x24) |
| 0x46ec48 | PocLevelu (pconfig `l`) |
| 0x46ec49 | CisLevelu (current level, 0 = custom map) |
| 0x46ec4a | dostupne (unlocked levels, plevel.ini line 1) |
| 0x46ec4b | level `s` signature |
| 0x46ec4c | monster count |
| 0x46ec4d | PocKulicek (pellets left, byte) |
| 0x46ec4e / 0x46ec4f | rows / cols |
| 0x46ec50 + 51*(i-1) | slevel[i] string[50] |
| 0x47003c | HPole[1..15][1..30] byte, row stride 30 |
| 0x470200 | level name string[50] |
| 0x470234 | custom map file name (AnsiString) |
| 0x470238 | running flag |
| 0x470239 | level-ended flag |
| 0x47023a | "no game" flag (also blocks keys) |
| 0x47023b | paused flag |
| 0x47023c + 14*(k-1) | highscore k: name string[10] (+0), score word (+12) |
| 0x470494 | char buffer for file parsing |
| 0x470498 | level start time (TDateTime) |
| 0x4704a0 | pause start time |
| 0x4704a8 / 0x4704aa | field left / top pixel (word) |
| 0x4704ac | wall type (`z`) |
| 0x4704b0 | last played file string[50] (pconfig `m`) |
| 0x4704e3 | last played level number (pconfig `m`) |
| 0x4704dd + 7*i | bonus record i (1..5), 7 bytes |
| 0x470507 | slow-monsters seconds left |
| 0x470508 | PPole (BFS grid) same layout as HPole |
| 0x4706cc + 4*(i-1) | Pac[i] pointer |
| 0x4706db + i | score dirty flag i |
| 0x4706df + i | lives dirty flag i |
| 0x4706e4 | sounds loaded OK flag |
| 0x4706e8 + 11*(i-1) | player name i string[10] |
