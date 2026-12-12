# Pacman 1.0 (2003, Delphi 7) - original behaviour specification

Source of truth: `original-install/Pacman.exe` (SHA-256 e447b10e...c5), reverse engineered statically.
Addresses are virtual addresses in that file. Raw listings and the global-variable map: `re-notes/`.
Confidence tags: **[C]** confirmed in machine code, **[I]** inferred (strong), **[G]** guess.
The older console version `PACMAN.PAS` was used only for names; the Delphi code differs in many places.

## 1. Program structure

| Unit / form | Class (VMT) | Role |
|---|---|---|
| main | `TMPacman` (0x464d54) | whole game: timers, field, drawing, menu |
| setup | `TDSetup` (0x463f04) | player count, sound on/off, key redefinition |
| new game | `TDNewGame` (0x463c54) | level list, player names |
| highscore | `TDHScore` (0x464a00) | 10 best scores |
| about | `TDAbout` (0x4639a4) | about box |
| help, load map | `TDHelp`, `TDLoadMap` | in the EXE, **unused by game code** [I] (F1: `pacman.hlp`, F3: `TOpenDialog`) |

Game objects are Turbo-Pascal-style records allocated with `GetMem` (pacman 0x35 bytes, monster 0x28 bytes).
Directions everywhere: `0 = stop, 1 = up, 2 = down, 3 = left, 4 = right` [C].

### 1.1 Field

- `HPole[1..15][1..30]` of byte at 0x47003c, row-major, stride 30 [C]. Max map 15 rows x 30 cols.
- Cell codes [C]: `0` empty, `1` wall, `2` pellet, `3..7` bonus 1..5 (`code = bonusType + 2`).
- `PPole` (same shape, 0x470508) is the scratch grid of the monster AI: `0xFF` wall, `0xFE` free, `201..204` pacman i,
  other values = BFS wave distance.
- Tile size 26 px [C] (`imul ..,0x1a` everywhere). Pixel of tile (r,c): `x = left + (c-1)*26`, `y = top + (r-1)*26`.
- Field origin (NactiLevel 0x467cd0) [C]: `left = |HPlocha.Width - cols*26| div 2`,
  `top = |HPlocha.Height - rows*26| div 2 + 10`. HPlocha (paint box) is 782 x 516 px (DFM), centred in the
  maximized form: `HPlocha.Left = (Form.Width - 782) div 2 - 2`, `HPlocha.Top = (Form.Height - 516) div 2 - 28`.

### 1.2 Pacman record (0x35 bytes) [C]

| Off | Type | Meaning |
|---|---|---|
| 0x00/0x01 | byte | start row / col |
| 0x02/0x03 | byte | row / col of the tile that holds the top-left pixel ("main tile") |
| 0x04/0x05 | byte | previous main tile |
| 0x06/0x08 | word | start pixel x / y |
| 0x0a/0x0c | word | pixel x / y (top-left of the 26x26 sprite box) |
| 0x0e/0x10 | word | previous pixel x / y |
| 0x12/0x13 | byte | previous second tile |
| 0x14/0x15 | byte | second tile (tile also overlapped when between tiles; = main tile when aligned) |
| 0x16 | byte | `smer` current direction |
| 0x18 | TColor | normal colour |
| 0x1c | word | score `body` (0..65535) |
| 0x1e | shortint | lives left; alive while `>= 0` |
| 0x1f / 0x20 | byte | mouth frame (1..5) / opening flag |
| 0x21 | byte | "eat monsters" seconds left |
| 0x22 | byte | "invisible" seconds left |
| 0x28 | double | time of last death (TDateTime), `-1` = not immune |
| 0x30 | TColor | colour while immune |
| 0x34 | byte | `dsmer` desired (pre-selected) direction |

Init (0x465c90): `smer = dsmer = 0, score = 0, eat = invis = 0, lives = 5, immune = -1, frame = 1, opening = 1`.
`lives = 5` with "alive while >= 0" gives **6 lives** in total (Readme: "šest životů").

### 1.3 Monster record (0x28 bytes) [C]

Same layout for 0x00..0x16 as the pacman. Then: 0x18 colour (always `$FF8080`), 0x1c `randomTicks` (forced random-walk
counter), 0x1d `korist` (target pacman 1..4, 0 = none), 0x1e `sezrano` (caught pacman), 0x1f animation frame 1..25,
0x20 aggression 1..5, 0x24 next monster (linked list, head 0x46ec44). Init 0x4673a4: frame 1, all counters 0, colour
`$FF8080`.

### 1.4 Bonus records 1..5 (7 bytes each, record i at 0x4704dd + 7*i) [C]

`[0] period s`, `[1] countdown s`, `[2] lifetime s`, `[3] lifeLeft s`, `[4] active`, `[5] enabled (level b flag)`,
`[6] spawnsLeft`.

## 2. Constants

| Name | Value | Evidence |
|---|---|---|
| Tile size | 26 px | 0x465530, float 26.0 at 0x465a08 |
| Max field | 15 rows x 30 cols | HPole 0x47003c..0x470200 (452 bytes), stride 30 |
| Pacman step | 1 px per CPacmanu tick | 0x465605.. (`inc/dec` of x/y) |
| Monster step | 1 px per CNepratel tick | 0x4666d8.. |
| CPacmanu interval | 10 ms | DFM |
| CNepratel interval | 10 ms, 15 ms while slowed | DFM, 0x46aedd/0x46af02 |
| Casovac (clock, bonus timers) | 1000 ms (TTimer default, no Interval in DFM, never changed) | DFM |
| CPacOpen (animation) | 50 ms | DFM |
| Lives at game start | 5 + current = 6 | 0x465ca6 |
| Max lives (bonus) | +1 only while lives < 5 | 0x46a0e7 |
| Immunity after death | 5.0 s (wall clock) | 0x465a1c, floats at 0x465a64.. |
| Death penalty | -30 points, floored at 0 | 0x465a8b |
| Pellet | +10 | 0x46a0bc |
| Bonus 5 "+points" | +150 | 0x46a0f9 |
| Monster eaten | +5 | 0x46a296 / 0x46a315 |
| Level completion bonus | none | 0x46a33c |
| Eat-monsters effect | 15 s (per pacman) | 0x46a0cc |
| Slow-monsters effect | 10 s (global) | 0x46a0d2 |
| Invisibility effect | 15 s (per pacman) | 0x46a0e1 |
| Pickup distance | centre distance < 16 px on both axes | 0x46a066/0x46a081 |
| Catch distance | |dx| < 10 and |dy| < 10 px plus shared tile | 0x46643e, 0x467326 |
| Monster wrap threshold | 52 px (adjacent chase), 2 tiles (BFS chase) | 0x46650d, 0x466bdd |
| Highscore size | 10 | 0x4699bc |
| Player name length | 10 chars | string[10], `MaxLength = 10` in DNewGame |
| Pellet counter | byte (max 255 pellets per level) | 0x46ec4d |

Bonus table (BonusInit 0x46753c, called when the level `b` line is parsed) [C]:

| # | Effect | Sprite | Period | Lifetime | Spawns / level | Cell code |
|---|---|---|---|---|---|---|
| 1 | eat monsters | `bon1` | 20 s | 10 s | 2 | 3 |
| 2 | slow monsters | `bon2` | 15 s | 15 s | 7 | 4 |
| 3 | invisibility | `bon3` | 20 s | 15 s | 4 | 5 |
| 4 | +1 life | `bon4` | 25 s | 40 s | 1 | 6 |
| 5 | +150 points | `bon5` | 20 s | 25 s | 3 | 7 |

Initial `countdown = Random(15)` (0..14 s), `lifeLeft = lifetime`, `active = 0`.

## 3. Timing model and tick

There is no single game loop. Four `TTimer`s fire independently (Windows message order, not fixed) [C]:

```ts
// CPacmanuTimer 0x46b35c, every 10 ms
onPacmanTimer() { if (!running) return; pacmansTick(); checkGameState(); }

// CNepratelTimer 0x46aebc, every 10 ms (15 ms while slowed)
onMonsterTimer() {
  if (!running) return;
  if (slowSeconds > 0 && monsterTimer.interval <= 10) monsterTimer.interval = 15;
  if (slowSeconds == 0 && monsterTimer.interval > 10) monsterTimer.interval = 10;
  monstersTick();               // moves + collisions, no drawing
}

// CPacOpenTimer 0x46b0c8, every 50 ms
onAnimTimer() {
  if (!running) return;
  for (p of pacmen) if (p && alive(p)) {
    if (p.opening) { p.frame++; if (p.frame > 5) { p.frame = 4; p.opening = false; } }
    else           { p.frame--; if (p.frame < 1) { p.frame = 2; p.opening = true; } }
  }                             // frames 1,2,3,4,5,4,3,2,1,2,... (8 steps = 400 ms per cycle)
  for (m of monsters) { m.frame++; if (m.frame > 25) m.frame = 1; }   // 25 steps = 1.25 s
}

// CasovacTimer 0x46acf4, every 1000 ms
onSecondTimer() {
  if (!running || paused) return;
  drawClock();                  // TimeToStr(Now - levelStart)
  bonusSecondTick();            // section 6
  for (p of pacmen) { if (p.eat > 0) p.eat--; if (p.invis > 0) p.invis--; }   // 0x465c7c
  if (slowSeconds > 0) slowSeconds--;
}
```

Real speed note [I]: Windows `TTimer` resolution is about 15.6 ms on NT/XP (10 ms on Win9x), so 10 ms timers ran at
about 64 Hz (64 px/s) on XP, and 10 ms vs 15 ms (slow bonus) gave almost the same rate there. Nominal rates: pacman
100 px/s (3.85 tiles/s), monster 100 px/s, slowed monster 66.7 px/s. Monster speed does not depend on aggression.

```ts
// PacmansTick 0x469eec
function pacmansTick() {
  for (const [i, p] of pacmen) {
    if (!alive(p) || !pacmanMove(p)) continue;                 // pacmanMove = 0x465518, section 4
    let cell = isPickable(HPole[p.row][p.col]) ? [p.row, p.col]  // codes 2..7
             : isPickable(HPole[p.t2row][p.t2col]) ? [p.t2row, p.t2col] : null;
    if (!cell) continue;
    const cx = left + (cell.c - 1) * 26 + 13, cy = top + (cell.r - 1) * 26 + 13;
    if (abs(cx - (p.x + 13)) >= 16 || abs(cy - (p.y + 13)) >= 16) continue;
    const code = HPole[cell.r][cell.c];
    switch (code) {
      case 2: p.score += 10; scoreDirty[i] = true; break;
      case 3: if (p.invis == 0) p.eat = 15; break;              // ignored while invisible
      case 4: slowSeconds = 10; break;
      case 5: if (p.eat == 0) p.invis = 15; break;              // ignored while eating
      case 6: if (p.lives < 5) { p.lives++; livesDirty[i] = true; } break;
      case 7: p.score += 150; scoreDirty[i] = true; break;
    }
    if (code >= 3) { play(SoundBonus); removeBonus(code - 2); } // bonus is consumed even if ignored
    else play(SoundPick);
    if (HPole[p.row][p.col] == 2) { HPole[p.row][p.col] = 0; pellets--; }
    else if (HPole[p.t2row][p.t2col] == 2) { HPole[p.t2row][p.t2col] = 0; pellets--; }
  }
}

// CheckGameState 0x46a33c
function checkGameState() {
  playerInfo();                 // redraw dirty score/lives panels, then prekresli() (sprites)
  if (!pacmen.some(alive)) { gameOver(); return; }
  if (pellets == 0) levelComplete();
}

// MonstersTick 0x46a200
function monstersTick() {
  for (const m of monsters) {
    if (monsterMove(m)) {                                    // returns true: caught m.korist after moving
      const p = pac[m.korist];
      if (p.eat == 0) { die(p); scoreDirty[m.korist] = livesDirty[m.korist] = true; play(SoundKilled); }
      else { resetMonsterToStart(m); p.score += 5; scoreDirty[m.korist] = true; }
    }
    if (m.sezrano in 1..4) {                                   // caught before moving (pre-scan)
      same handling with pac[m.sezrano]; m.sezrano = 0;
    }
  }
}

// Oziv 0x465a74 (death)
function die(p) {
  if (isImmune(p)) return;      // (Now - p.deathTime)*86400 <= 5.0 ; else deathTime = -1
  p.lives--; p.score = p.score >= 30 ? p.score - 30 : 0;
  if (p.lives >= 0) {
    restore cells under p (main and second tile) from HPole;
    p.row,p.col = start; p.x,p.y = start pixel; p.dsmer = p.smer = 0; p.deathTime = Now();
  }                             // lives < 0: pacman stays where it is, is no longer moved/drawn/targeted
}
```

Monsters are **not** reset when a pacman dies [C]. Immune pacmen (5 s) are invisible to the AI and cannot be caught.
Eaten monsters (`resetMonsterToStart` 0x467378) jump to their start tile with `smer = 0`; no delay, no "eyes".

## 4. Pacman movement (TPacman.Pohyb 0x465518) [C]

```ts
function pacmanMove(p): boolean {                 // true = pixel position changed
  const rightX = left + (cols - 1) * 26, bottomY = top + (rows - 1) * 26;
  save prev tile, prev pixel, prev second tile;
  const offX = p.x - (left + (p.col - 1) * 26), offY = p.y - (top + (p.row - 1) * 26);
  let ok = false, n;
  // 1) desired direction: only if aligned on the cross axis
  if (!((offX != 0 && p.dsmer in [UP, DOWN]) || (offY != 0 && p.dsmer in [LEFT, RIGHT]))) {
    n = step(p, p.dsmer);
    if (HPole[n.r][n.c] != WALL) { p.smer = p.dsmer; ok = true; }
  }
  // 2) else keep the current direction (no alignment test)
  if (!ok) { n = step(p, p.smer); ok = HPole[n.r][n.c] != WALL; }
  if (!ok) return false;
  const changed = n.x != p.x || n.y != p.y;
  p.x = n.x; p.y = n.y;
  p.row = wrapRow(trunc((p.y - top) / 26) + 1); p.col = wrapCol(trunc((p.x - left) / 26) + 1);
  p.t2 = { r: p.row, c: p.col };
  if (p.x - colX(p.col) > 0) p.t2.c = wrapCol(p.col + 1);
  else if (p.y - rowY(p.row) > 0) p.t2.r = wrapRow(p.row + 1);
  return changed;
}

function step(p, d) {        // pixel + tile to test
  let x = p.x, y = p.y, r = p.row, c = p.col;
  if (d == UP) { y--; r--; } else if (d == DOWN) { y++; r++; }
  else if (d == LEFT) { x--; c--; } else if (d == RIGHT) { x++; c++; }
  if (x < left) x = rightX; else if (x > rightX) x = left;     // edge wrap is an instant jump
  if (y < top) y = bottomY; else if (y > bottomY) y = top;
  r = r < 1 ? rows : r > rows ? 1 : r;  c = c < 1 ? cols : c > cols ? 1 : c;
  if (d == UP || d == LEFT) { r = trunc((y - top) / 26) + 1; c = trunc((x - left) / 26) + 1; }
  return { x, y, r, c };     // DOWN/RIGHT test tile ahead of the main tile, UP/LEFT test tile of new top-left pixel
}
```

- Turning: `dsmer` is kept until it can be applied; perpendicular turns need exact tile alignment; reversing is
  allowed at any pixel. `dsmer = 0` (start/after death) means stand still.
- Key handling (FormKeyDown 0x46af1c): for players 1..N in order, the first player that owns the key and is alive
  gets `dsmer = dir`. Keys are Windows virtual-key codes. Keys are ignored when no game runs.

## 5. Monster AI (TNepritel.Pohyb 0x466194, NahodnyTah 0x465d6c) [C]

```ts
function monsterMove(m): boolean {
  m.korist = 0;
  build PPole: WALL(0xFF) where HPole==1, else FREE(0xFE);
  save prev tile/pixel/second tile; offX/offY as for pacman; cand = current pixel/tile; found = false;
  for (i = 1..4) {
    const p = pac[i];
    if (!p || !alive(p) || p.invis > 0 || isImmune(p)) continue;   // invisible/immune = ignored
    PPole[p.main] = PPole[p.t2] = 200 + i;
    if (PPole[m.main] == 200 + i || PPole[m.t2] == 200 + i) {       // share a tile
      if (abs(m.x - p.x) < 10 && abs(m.y - p.y) < 10) m.sezrano = i; // touching: caught
      else m.korist = i;                                            // same tile: direct chase
    }
  }
  const r = Random(m.aggression);                                   // 0..a-1
  if ((r < 2 && m.smer != 0) || m.randomTicks > 0) randomMove(m);
  else if (m.korist != 0) directChase(m, pac[m.korist]);
  else {
    bfsFromMonsterMainTile();                                       // sets m.korist, target cell
    if (m.korist == 0) { m.randomTicks = 100; randomMove(m); }      // no reachable pacman
    else { backtrackToFirstStep(); tileChase(m, firstStepTile); }
  }
  if (found) commitMove(m);
  return m.korist != 0 && tilesOverlap(m, pac[m.korist]) && abs(dx) < 10 && abs(dy) < 10;
}
```

Probability of a random move per tick (when `smer != 0`, `randomTicks == 0`) [C]:

| Aggression | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| P(random move) | 1 | 1 | 2/3 | 1/2 | 2/5 |

Shipped levels: `a 1` x9, `a 2` x17, `a 3` x9, `a 4` x2, `a 5` x4. Aggression 1 and 2 behave the same:
monsters only chase when stopped (`smer == 0`), i.e. at level start, after
being eaten or when a random step failed; the next tick they wander again. Every tick re-decides (no commitment).

**BFS** (wave, 0x4668d3): `PPole[m.main] = 0`; wave `w = 1, 2, ...`; each pass scans rows 1..R, cols 1..C; from every
cell with value `w-1` it tests neighbours in order `row+1, row-1, col+1, col-1` (with edge wrap). A pacman marker
(201..204) stops the search immediately (target = first found in this scan order, ties by scan order); a FREE cell
gets value `w`. Stops when nothing new is marked. Backtracking from the target to the cell with value 1 uses the same
neighbour order. Target selection among players = nearest by BFS path from the monster's main tile.

**Chase direction** (both chase kinds) [C]:

```ts
// tileChase (BFS): compare monster main tile with first-step tile
v = m.row < t.r ? (abs(diff) > 2 ? UP : DOWN) : m.row > t.r ? (abs(diff) > 2 ? DOWN : UP) : 0;   // >2 = wrap
h = m.col < t.c ? (abs(diff) > 2 ? LEFT : RIGHT) : m.col > t.c ? (abs(diff) > 2 ? RIGHT : LEFT) : 0;
order = [v, h];               // vertical first
// directChase (same tile): compare pixels, threshold 52 px
h = m.x < p.x ? (abs(dx) > 52 ? LEFT : RIGHT) : m.x > p.x ? (abs(dx) > 52 ? RIGHT : LEFT) : 0;
v = m.y < p.y ? (abs(dy) > 52 ? UP : DOWN) : m.y > p.y ? (abs(dy) > 52 ? DOWN : UP) : 0;
order = [h, v];               // horizontal first
// try order[0], then order[1], then cycle d = order[1]+1, ..., 4, 0, 1, ... until back at order[1]
// a direction d "works" if alignment rule holds (same as pacman), d != 0,
// PPole[next tile] != WALL and PPole[m.main] != WALL  -> m.smer = d, found = true
```

(`Random(1)` is called before each choice but always returns 0, so the order is deterministic.)

**randomMove / NahodnyTah** (0x465d6c):

```ts
if (m.randomTicks > 0) m.randomTicks--;
if (Random(100) == 13) m.randomTicks = 30;          // 1 % chance: 30 ticks of forced wandering
let tries = Random(3), d = m.smer;                  // the "else" branch (other dir) is dead code
do {
  if (d works (as above)) { m.smer = d; found = true; break; }
  const r2 = Random(3);
  if (d == 0) { found = true; break; }              // stopped monster stays stopped this tick
  if (d == UP || d == DOWN) d = r2 == 1 ? LEFT : RIGHT;   // right 2/3, left 1/3
  else d = r2 == 1 ? UP : DOWN;                            // up 1/3, down 2/3
  tries++;
} while (tries <= 4);
```

**commitMove** (0x466f54): the 4 corner tiles of the new 26x26 box `(x, y)` and `(x+25, y+25)` are checked in HPole; if
any is a wall: `m.smer = Random(4)+1`, `m.randomTicks = 60`, no movement. Else set pixel, main tile, second tile like
the pacman.

Monsters ignore eat-mode: a pacman with `eat > 0` is still chased; contact then sends the monster home (+5 points).
Monsters never flee, never change colour. `Randomize` is called before every `Random` (seed from the performance
counter) - a re-implementation can use any normal RNG.

## 6. Bonuses (CasovacTimer 0x46ad24.., SpawnBonus 0x46ab80, RemoveBonus 0x469680) [C]

```ts
function bonusSecondTick() {
  for (i = 1..5) {
    const b = bonus[i];
    if (b.enabled == 1 && !b.active && b.spawnsLeft > 0) {
      if (b.countdown > 0) b.countdown--;
      if (b.countdown == 0) {
        if (spawnBonus(i)) { b.active = true; b.lifeLeft = b.lifetime; }
        b.countdown = b.period;
      }
    }
    if (b.enabled == 1 && b.active) {               // runs in the same second as the spawn
      if (b.lifeLeft > 0) b.lifeLeft--;
      if (b.lifeLeft == 0) removeBonus(i);          // disappears silently, no warning/blink
    }
  }
}
function spawnBonus(i): boolean {
  const n = count of HPole cells == 0;              // includes cells under pacmen/monsters, start cells
  if (n == 0) return false;
  const k = Random(n - 1) + 1;                      // k in 1..n-1 (last empty cell never chosen, n==1 -> 1)
  walk cells row-major, k-th empty cell: if (bonus[i].spawnsLeft > 0) { spawnsLeft--; HPole = i + 2; draw bon<i>; return true; }
  return false;
}
function removeBonus(i) {                           // first cell with code i+2 in row-major order
  HPole[cell] = 0; clearCell(cell); bonus[i].active = false;
  bonus[row].countdown = bonus[row].period;          // BUG: index = row number of the cell, not i (row 6..15
}                                                   // writes into slowSeconds/PPole). Harmless to copy or fix.
```

- Level `b a b c d e`: value `1` enables that bonus type (compared `== 1`) [C]. Several types can be on the field at
  the same time, at most one of each type. A bonus effectively stays `lifetime - 1` seconds (first decrement happens
  in the spawn second) [C].
- If a level has no `b` line, BonusInit is not called and the previous level's bonus state remains [C] (all 41
  shipped level files have exactly one `b` line - checked).
- No warning or blinking before an effect ends [C]. Effects are reset at every level start (eat, invis, slow = 0).

## 7. Level flow

- **Program start** (FormCreate 0x46b5b4): loads the 5 wav files, then `RestartLastPlayed` (0x46a5ec) - the game starts
  **immediately** with level `m` from pconfig.ini (last played), no menu, no "get ready" [C].
- **StartLevel** (0x469abc): if `CisLevelu > l` (all levels done) -> play KLevelu, message
  "Gratuluji, dokončili jste poslední level hry!", highscore update, restart last played. Else load level file;
  standard level -> pconfig `m` = this level, save config; `running = true`; reset effects, slow, monster timer = 10 ms;
  pacmen `smer = dsmer = 0`; full redraw; `levelStart = Now`. Lives and score carry over; positions come from the file.
- **Level complete** (pellets == 0, 0x46a3f6): stop; free monsters; if `CisLevelu < l`: play KLevelu and show
  `" Level <n> dokončen ... "` (standard) or `" Level dokončen. "` (custom map, map name is then cleared). Then
  `CisLevelu++`; if it exceeds unlocked count and `<= l`, rewrite plevel.ini (count + file list) and reload; StartLevel.
  After the last level the message is skipped and the "Gratuluji" path runs. After a custom map the counter becomes
  `0 + 1 = 1`, so play continues with standard level 1 [C, odd but real].
- **Game over** (no pacman alive): stop, play GOver, `ShowMessage('Game Over')`, highscore update + dialog, free
  pacmen, then `RestartLastPlayed` - a new game starts at once at the last played level [C].
- **Unlocking**: plevel.ini line 1 = number of unlocked levels. Unlocked by finishing the highest unlocked level.
- **Clock**: `TimeToStr(Now - levelStart)` (Windows long time format, e.g. `0:00:04`), refreshed each second; pause
  time is added to `levelStart` on resume [C].
- **Pause** (`P` = VK 0x50 or `Pause` = VK 0x13, FormKeyDown): first press: `paused = true, running = false`, draw
  white bold "Pauza" at `(left + cols*26 - 120, top - 70)`; second press resumes and does a full redraw [C].
- **Esc**: not handled anywhere in the EXE (help text claims "okamžité ukončení hry") [C - no 0x1B compare found].

## 8. Highscore (UpdateHighscore 0x4699bc)

- Table of 10 `{name: string[10], score: word}`. At game over / all levels done, players are processed in order 1..N.
  A player enters only if `score > table[10].score` (strict). Position = smallest k such that `score > table[j]` for
  all j = k..10 (scan from 10 upwards, stop at the first entry with `score <=` it); entries k..9 move down one place;
  so a tie is placed after the existing equal score. Name = player name; no name entry dialog. Then the DHScore
  dialog is shown modally and the config is saved [C].
- Dialog caption "Highscore", label "10 nejlepších podle počtu bodů:" (10 best by points), rows "1." .. "10.".

## 9. UI

### 9.1 Main menu (DFM) [C]

| Menu | Item | Shortcut | Action |
|---|---|---|---|
| &Hra (Game) | &Nová hra ... (New game) | F2 | DNewGame dialog |
| | Načíst &mapu ... (Load map) | F3 | TOpenDialog, title "Otevřít mapu", filter "Pacman level\|*.lvl", dir `level` |
| | &Minulý level (Last level) | F5 | start last played level (`m`) |
| | Nej&vyšší level (Highest level) | F6 | start highest unlocked level |
| | &Highscore ... | Alt+H | DHScore dialog |
| | &Konec (Exit) | Alt+K | close |
| Na&stavení (Settings) | Na&stavení ... | Alt+S | DSetup dialog |
| &Nápověda (Help) | &Nápověda | F1 | WinHelp `pacman.hlp` (HELP_FINDER) |
| | &O programu (About) | Alt+O | DAbout |

Every new game (F2/F5/F6/F3) re-creates pacmen (score 0, 6 lives).

### 9.2 Dialogs

- **Nová hra** (New game): list "Dostupné levely:" with items `"<i>.<name from j line>"` (name keeps its leading
  space, e.g. `1. Medvědí doupě`); unreadable file -> `"Chyba: Level nenalezen!"`. "Jména hráčů:" edits Jm1..Jm4
  (only for configured player count, max 10 chars), pacman icons N1..N4. OK starts level `ItemIndex+1`; Enter in the
  list = OK. Empty name keeps the stored name.
- **Nastavení** (Settings): "Počet hráčů:" combo 1..4; radio "Zvuky:" zapnuto/vypnuto (on/off; stored 1/2);
  "Předefinování kláves:" 4 read-only edits "Klávesy N. hráče". Entering an edit shows "nahoru" (up); each key press
  stores the VK code and advances "nahoru" -> "dolů" -> "doleva" -> "doprava" -> "OK" (then focus moves on); a key
  in state "OK" restarts at "nahoru". Keys are written to memory at once (even on Cancel); OK saves pconfig.ini.
  Changing the player count restarts the last played level.
- **Načíst mapu**: file must contain `s 0`; otherwise (or no `s` line) message
  "Soubor je originální level hry! Ten je možné hrát pouze po zpřístupnění ve standardní hře."
  (The file is an original game level! It can only be played after it is unlocked in the standard game.)
- **About**: "Pacman", "Autor: Radek Beran", "berad@quick.cz", "Copyright © 2003", "Verze: 1.0",
  "Tento program je freeware. Lze ho libovolně šířit, / modifikace bez souhlasu autora není povolena.",
  "http://www.beranr.webzdarma.cz".

### 9.3 Messages (exact Czech, English)

| Text | English | Where |
|---|---|---|
| `Game Over` | Game over | 0x46a588 |
| ` Level <n> dokončen ... ` | Level n completed ... | 0x46a59c/0x46a5ac |
| ` Level dokončen. ` | Level completed. (custom map) | 0x46a5c4 |
| `Gratuluji, dokončili jste poslední level hry!` | Congratulations, you finished the last level! | 0x469c5c |
| `Soubor levelu <f> nebyl nalezen, vyberte jeden z dostupných levelů!` | Level file f not found, choose an available level! | 0x46812c |
| `Chyba, soubor levelu nebyl nalezen!` | Error, level file not found! | 0x468184 |
| `Soubor "<f>" neexistuje!` | File "f" does not exist! (missing wav; sounds then disabled) | 0x46b8bc |
| `Pauza` | Pause | 0x46b0c0 |
| `Level <n>: <name>` | header | 0x4692b8 |
| `Body: <score>` | Points: | 0x4692d4 |

## 10. Rendering

All drawing goes to `HPlocha.Canvas` (TPaintBox). Static sprites are form `TImage` bitmaps drawn with
`TCanvas.Draw(x, y, Picture.Graphic)` - opaque, no transparency [C]. Pacmen and monsters are drawn with canvas
primitives [C]. TColor values below are Delphi `$00BBGGRR`.

### 10.1 Full redraw KresliMapu (0x468db4) - on level start, resume, OnPaint

1. `Form.Color = $003646` (dark brown/olive, RGB 70,54,0); fill whole paint box with `$003646`.
2. Header bar: black `Rectangle(left, top-72, left+cols*26, top-50)`; text white, size 10, bold, transparent brush,
   `TextOut(left+4, top-70, 'Level ' + n + ': ' + name)` (name includes the leading space from the file).
3. Player panels: P1 `(left, top-46)`, P2 `(left+cols*26-234, top-46)`, P3 `(left, top+rows*26+5)`,
   P4 `(left+cols*26-234, top+rows*26+5)`. Name at `(x, y)`, `"Body: " + score` at `(x, y+20)`, font size 10 bold in
   the player colour; lives icons `pacz<i>` (18x18) at `(x+120+20*k, y)` for `k = 0..lives-1` (5 icons max).
4. Cells: code 0 -> black `Rectangle(x, y, x+26, y+26)` (pen+brush black); 1 -> `wall<z>` (z = level wall type 1..6,
   0 -> wall1); 2 -> `ball`; 3..7 -> `bon1..bon5`.
5. Prekresli (sprites).

Clock (each second): black `Rectangle(cx-5, cy-5, cx+53, cy+16)` with `cx = left+cols*26-53`, `cy = top-66`; white
bold size 10 text at `(cx, cy-4)`. Panel update (PlayerInfo 0x4692dc, only dirty parts): score area cleared with
`$003646` `Rectangle(x, y+20, x+100, y+42)`; lives area `Rectangle(x+120, y, x+222, y+22)`.

### 10.2 Sprites Prekresli (0x4681a8) - after every pacman tick

Order: restore cells at previous main + previous second tile of every pacman, then of every monster (from HPole);
draw every alive pacman; draw every monster (monsters on top). `(X, Y)` = sprite top-left pixel.

**Pacman** - brush and pen colour: `$0000FF` (red) if `eat > 0`, else `$77686C` (grey) if `invis > 0`, else immune
colour if immune, else normal colour. `f` = mouth frame 1..5, `s = sqrt(144 - f*f)`, `s6 = sqrt(108)` (= 10.39).
`Pie(X+1, Y+1, X+25, Y+25, X3, Y3, X4, Y4)`, all values `Round`ed:

| smer | X3, Y3 | X4, Y4 |
|---|---|---|
| 0 or 4 (right) | X+13+s, Y+12-f | X+13+s, Y+13+f |
| 1 (up) | X+12-f, Y+13-s | X+13+f, Y+13-s6 |
| 2 (down) | X+13+f, Y+13+s | X+12-f, Y+13+s6 |
| 3 (left) | X+13-s, Y+13+f | X+13-s, Y+12-f |

(The up/down end point uses the fixed `sqrt(108)` instead of `s` - original quirk, mouth slightly asymmetric.)
Eye: brush + pen `$FF8000` (RGB 0,128,255): right/stop `Ellipse(X+13, Y+5, X+17, Y+9)`; up `(X+5, Y+9, X+9, Y+13)`;
down `(X+17, Y+13, X+21, Y+17)`; left `(X+9, Y+5, X+13, Y+9)`.

Player colours (normal / immune): P1 `$00FFFF` yellow / `$B1CFCE`; P2 `$C0DCC0` money green / `$BBC6C2`;
P3 `$F0CAA6` sky blue / `$C8C8B9`; P4 `$1C8DFF` orange (RGB 255,141,28) / `$BABAC7`.

**Monster** (no state-dependent colour; always the same):
1. brush + pen `$FF8080` (RGB 128,128,255): `Ellipse(X+1, Y+1, X+25, Y+25)`, `Rectangle(X+1, Y+16, X+25, Y+25)`.
2. brush + pen black: eyes `Ellipse(X+6, Y+4, X+12, Y+14)`, `Ellipse(X+14, Y+4, X+20, Y+14)`; 4 skirt teeth
   `Polygon([(X+1+o, Y+25), (X+3+o, Y+21), (X+5+o, Y+25)])` with `o = (6*k + frame) mod 20`, `k = 0..3`
   (teeth scroll right with the 25-step frame counter).
3. brush + pen `$04C60E` (green, RGB 14,198,4): pupils by smer -
   0: `(X+7,Y+6,X+11,Y+10)` and `(X+15,Y+6,X+19,Y+10)`; 1 up: `(X+7,Y+5,X+11,Y+9)`, `(X+15,Y+5,X+19,Y+9)`;
   2 down: `(X+7,Y+9,X+11,Y+13)`, `(X+15,Y+9,X+19,Y+13)`; 3 left: `(X+6,Y+8,X+10,Y+12)`, `(X+14,Y+8,X+18,Y+12)`;
   4 right: `(X+8,Y+8,X+12,Y+12)`, `(X+16,Y+8,X+20,Y+12)`.

No blinking, no "frightened" look, no flashing on immunity end (only the colour switch).

## 11. Sound

Five hidden `TMediaPlayer` (MCI) controls, one per file, opened at start; `Play` is called if sound = 1 and all files
loaded [C]:

| Event | File | Player |
|---|---|---|
| pellet picked | `sound/pick.wav` | SoundPick |
| bonus picked | `sound/bonus.wav` | SoundBonus |
| pacman killed | `sound/killed.wav` | SoundKilled |
| level completed / all levels done | `sound/KLevelu.wav` | SoundKL |
| game over | `sound/GOver.wav` | SoundGO |

Different sounds overlap (separate MCI devices). Re-triggering the same sound while it plays: behaviour of
`TMediaPlayer.Play` (see uncertain items).

## 12. Config files

**pconfig.ini** (read 0x4675ac, written 0x467900; text, first char of a line is the key, Pascal `Read`):

```
l <levels in game>            e.g. l 40
p <player count 1..4>
z <sound 1=on 2=off>
k <up> <down> <left> <right>  4 lines, players 1..4, VK codes (defaults 87 83 65 68 / 38 40 37 39 / 73 75 74 76 /
                              101 98 97 99 = W S A D / arrows / I K J L / numpad 5 2 1 3)
m <last level no> <file>      last played level (0 = custom map, then <file> is the map path)
j <name>                      4 lines, player names (string[10])
h <score> <name>              10 lines, highscore (last line written without CRLF)
```

Load bug [C]: the `h` score is stored into the slot indexed by the `j` line counter (normally 4), not by the `h`
counter, so after restart all highscore scores read as 0 except slot 4, which gets the last line's score. Names load
correctly. Save writes the correct table. A faithful port may keep or fix this - recommend fixing (document it).

**plevel.ini**: line 1 = number of unlocked levels; then one level file name per line (`slevel[1..]`).

**Level file**: see ANALYSIS.md format; parser 0x467b48 dispatches on the first char of each line: `s` signature,
`j` name (rest of line, with leading space), `r rows cols`, `p` row of cols ints, `h r c` (only first N players;
the start cell is cleared to 0), `n` count then `n r c` lines (wall at start cell cleared), `a` aggression for all
monsters, `z` wall type, `b` five flags; any other line skipped. Pellets = cells with code 2 after loading.

## 13. Uncertain items

| Item | Status | What resolves it |
|---|---|---|
| Real timer rate (10 ms vs OS granularity 15.6 ms) | [I] effective 64 Hz on XP | run in Wine/Win XP VM and measure px/s |
| `TMediaPlayer.Play` on a sound already playing (pick.wav spam) | [G] continues, no restart | runtime test / VCL source |
| Exact clock string format | [I] Windows LongTimeFormat, `H:mm:ss` gives `0:00:04` | screenshot matches; confirm 0x40ad30 |
| Dead pacman (lives < 0) leaves stale sprite on field | [G] | runtime test |
| Default selection in New game list when nothing is selected | [G] ItemIndex -1 -> level 0 path | runtime test |
| Level-file-not-found path calls RestartLastPlayed before the message (possible recursion) | [I] | runtime test |
| DHelp / DLoadMap forms unused | [I] no references found from game code | xrefs to their globals |
