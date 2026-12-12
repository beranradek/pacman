/** English translation of the original help file PACMAN.HLP, updated for the renewed edition. */
export const HELP_TEXT = `RULES OF THE GAME

At the start of the game every pacman has six lives. The goal is to collect all pellets in the level. The \
monsters will often make your task harder: every clash with a monster costs you one life and puts you back to \
your start position. When all pellets are eaten, the game continues with the next level. When no pacman is \
left, the game ends; the player with the most points wins and the ten best results are written into the \
highscore.

Unlocking levels
Level 1 is unlocked at the beginning, the next level is unlocked whenever you finish the highest unlocked \
level. In the renewed edition you can also start from any level in the New game dialog.

Bonuses appear on random free places and help you a lot:
- Gold ball - eating monsters (15 s). You get extra points and the caught monster reappears at its start position.
- Apple - monsters slow down (10 s).
- Cherries - invisibility (15 s). The monsters lose interest in you and cannot harm you while you are invisible.
- Heart - an extra life, if you do not have the maximum (6) lives.
- Coin - extra points.

CONTROLS

Moving the players (up, down, left, right):
Player 1: W, S, A, D
Player 2: cursor keys
Player 3: I, K, J, L
Player 4: 5, 2, 1, 3 (numeric keypad or digit keys)
These keys can be redefined in the settings. There you can also set the number of players, the game speed and \
turn the sounds on or off.

Game speed (Settings) sets how fast the pacmen and the monsters move: Very slow 50, Windows XP original 64 \
(the speed the original really had on Windows XP), Slow 80, Normal 100 (default, the nominal speed of the \
original), Fast 125 and Very fast 150 pixels per second. The clock, the bonuses and their effects keep their \
normal timing.

Keyboard shortcuts:
P, Pause\tPause
Esc\tEnd the current game
F1\tHelp
F2\tNew game
F3\tLoad map
F5\tStart the last played level
F6\tStart the highest unlocked level
Alt+H\tShow the highscore
Alt+S\tSettings
Alt+O\tAbout the program
Alt+K\tExit

MENU

Game:
New game... [F2] - opens the new game dialog: choose the level and enter the player names.
Load map... [F3] - load one of the bundled maps or your own level file (see Creating your own map).
Previous level [F5] - starts a new game from the last played level with the current player names.
Highest level [F6] - starts a new game from the highest unlocked level with the current player names.
Highscore... [Alt+H] - shows the ten best results.
Exit [Alt+K] - ends the game.

Settings:
Settings... [Alt+S] - number of players, game speed, sounds on/off. The controls of every player can be redefined: \
click the player's box and press the keys for up, down, left and right.

Help:
Help [F1] - shows this help.
About [Alt+O] - short information about the program.

CREATING YOUR OWN MAP

The sample map "Hurikán.lvl" is bundled with the game. A level is a plain text file (Windows-1250 encoding) \
with the extension .lvl. Every line starts with a letter:
s - signature: number of a standard level, 0 for your own map
j - name of the level
r - dimensions: rows and columns, at most 15 x 30 (height x width)
p - one row of the game plan: 0 empty field, 1 wall, 2 pellet
h - row and column of a player start; the starts of all 4 possible players must be given
n - number of monsters, then one "n row column" line per monster; the number of monsters can be any (also 0), \
but it must match the number of the coordinates that follow
a - aggression of the monsters, 1 to 5 (5 is the highest)
z - type of the wall, 1 to 6: concrete, carpet, ice, lawn, brick, water
b - five flags 0/1 for the bonuses: eating monsters, slowing monsters, invisibility, extra life, extra points
Lines in braces {like this} are comments. Coordinates start at 1.

Example:
s 0
j My map
r 3 5
p 1 1 1 1 1
p 0 2 2 2 0
p 1 1 1 1 1
h 2 1
h 2 1
h 2 1
h 2 1
n 1
n 2 5
a 3
z 5
b 1 1 0 1 1

Bonuses are placed automatically on a random free place, the map only says whether they appear (0/1). Load the\
 file with "Load map..." in the main menu. After the map is finished, the game continues with level 1.

ABOUT

Pacman 1.0, author Radek Beran, Copyright © 2003.
The program is freeware. It was created in Delphi 7.0 and renewed for web browsers.`;
