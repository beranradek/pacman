import { LevelParseError, decodeLevelBytes, parseLevel, type LevelData } from '@pacman/level-format';
import { isModalOpen, showConfirm, showMessage, type MenuBar } from '@pacman/ui-classic';
import { SoundPlayer } from '../audio/sound';
import { Game, type GameEvent } from '../core/game';
import { isAlive } from '../core/pacman';
import { addResultsToHighscores, nextPlayableLevel, unlockAfter } from '../core/progress';
import { Rng } from '../core/rng';
import { findPlayerDirection } from '../input/keys';
import type { Frame, Renderer } from '../render/renderer';
import { loadData, saveData, type KeyValueStore, type LastPlayed, type SavedData } from '../storage/storage';
import { showScoreboardDialog } from '../ui/dialogs/gameEnd';
import { showAboutDialog, showHelpDialog, showHighscoreDialog } from '../ui/dialogs/info';
import { showLoadMapDialog } from '../ui/dialogs/loadMap';
import { showNewGameDialog } from '../ui/dialogs/newGame';
import { showSettingsDialog } from '../ui/dialogs/settings';
import type { LevelEntry } from '../shared/levels';

export const START_MESSAGE = 'Press any key to start';

const errorText = (error: unknown): string => {
  const text = error instanceof Error ? error.message : String(error);
  return /[.!?]$/.test(text) ? text : `${text}.`;
};

/** A level to play: a standard level by number, or a custom map (played as level 0). */
type LevelRef = { kind: 'standard'; number: number } | { kind: 'custom'; name: string; text: string; level: LevelData };
type StartStatus = 'ready' | 'running';
interface PlayableLevel {
  level: LevelData;
  number: number;
  lastPlayed: LastPlayed;
}

/** Keyboard shortcuts of the original menu (Alt shortcuts by KeyboardEvent.code). */
type ShortcutAction = 'help' | 'newGame' | 'loadMap' | 'previousLevel' | 'highestLevel' | 'highscore' | 'exit' | 'settings' | 'about';
const FUNCTION_KEYS: Record<string, ShortcutAction> = {
  F1: 'help',
  F2: 'newGame',
  F3: 'loadMap',
  F5: 'previousLevel',
  F6: 'highestLevel',
};
const ALT_KEYS: Record<string, ShortcutAction> = {
  KeyH: 'highscore',
  KeyK: 'exit',
  KeyS: 'settings',
  KeyO: 'about',
};

/**
 * Connects the pure game with storage, sound, dialogs and input; owns the level flow of the original
 * (level complete -> next level, game over -> highscore -> last played level).
 */
export class Controller {
  game: Game;
  readonly rng = new Rng(Date.now());
  readonly sound = new SoundPlayer();
  private data: SavedData;
  private readonly standard: LevelEntry[];
  private readonly samples: LevelEntry[];
  private readonly storage: KeyValueStore;
  private menu: MenuBar | null = null;
  /** True while an end-of-level or end-of-game sequence runs. */
  private busy = false;
  /** Debug API: when true the loop does not advance the game (it is stepped manually). */
  manualStepping = false;

  constructor(levels: { standard: LevelEntry[]; samples: LevelEntry[] }, storage: KeyValueStore) {
    this.standard = levels.standard;
    this.samples = levels.samples;
    this.storage = storage;
    this.data = loadData(storage, this.standard.length);
    this.sound.enabled = this.data.settings.soundOn;
    this.game = new Game([], this.rng);
    this.restartLastPlayed('ready');
  }

  attachMenu(menu: MenuBar): void {
    this.menu = menu;
  }

  get overlay(): string | null {
    return this.game.status === 'ready' && !isModalOpen() ? START_MESSAGE : null;
  }

  render(renderer: Renderer): Frame {
    return renderer.render({ game: this.game, overlay: this.overlay });
  }

  /** Called every animation frame with the elapsed real time. */
  update(dtMs: number): void {
    if (this.manualStepping || isModalOpen() || this.menu?.isOpen || this.busy) return;
    this.advance(dtMs);
  }

  advance(ms: number): void {
    this.game.advance(ms);
    this.handleEvents(this.game.drainEvents());
  }

  /** Starts a new game (all pacmen with 6 lives and 0 points) at the given standard level. */
  startStandardLevel(number: number, status: StartStatus = 'running'): void {
    this.newGame({ kind: 'standard', number }, status);
  }

  // ---- input ----

  onKeyDown(e: KeyboardEvent): void {
    if (isModalOpen()) {
      if (e.key.startsWith('F') && e.key.length > 1) e.preventDefault();
      return;
    }
    const shortcut = e.altKey ? ALT_KEYS[e.code] : FUNCTION_KEYS[e.key];
    if (shortcut) {
      e.preventDefault();
      // A held key must not open the same dialog again and again.
      if (e.repeat) return;
      this.menu?.close();
      void this.run(shortcut);
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey || ['Alt', 'Control', 'Shift', 'Meta'].includes(e.key)) return;
    this.sound.unlock();
    // An open menu drop-down takes the keys: Esc closes it, other keys do not reach the game.
    if (this.menu?.isOpen) {
      if (e.key === 'Escape') {
        e.preventDefault();
        this.menu.close();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      if (!e.repeat) void this.confirmEndGame();
      return;
    }
    const starting = this.game.status === 'ready';
    // A held key (e.g. Enter that closed the highscore) must not start the next game by auto-repeat.
    if (starting && e.repeat) return;
    if (starting) this.game.begin();
    const pacmen = this.game.pacmen;
    const steer = findPlayerDirection(this.data.settings.keys, pacmen.length, e.code, (p) => isAlive(pacmen[p]));
    if (steer) {
      e.preventDefault();
      this.game.steer(steer.player, steer.dir);
    } else if (e.code === 'KeyP' || e.key === 'Pause') {
      e.preventDefault();
      // Auto-repeat of a held key would toggle the pause on and off.
      if (!starting && !e.repeat) this.game.togglePause();
    }
  }

  onScreenClick(): void {
    this.sound.unlock();
    if (!isModalOpen() && this.game.status === 'ready') this.game.begin();
  }

  // ---- menu actions ----

  async run(action: ShortcutAction): Promise<void> {
    if (this.busy) return;
    switch (action) {
      case 'help':
        return showHelpDialog();
      case 'about':
        return showAboutDialog();
      case 'highscore':
        return showHighscoreDialog(this.data.highscores);
      case 'newGame':
        return this.chooseNewGame();
      case 'loadMap':
        return this.chooseMap();
      case 'previousLevel':
        return this.restartLastPlayed('running');
      case 'highestLevel':
        return this.startStandardLevel(this.data.unlocked);
      case 'settings':
        return this.changeSettings();
      case 'exit':
        return this.exit();
    }
  }

  private async chooseNewGame(): Promise<void> {
    const { settings, lastPlayed, unlocked } = this.data;
    const preselect = lastPlayed.kind === 'standard' ? lastPlayed.level : unlocked;
    const choice = await showNewGameDialog(this.standard, unlocked, preselect, settings.names, settings.playerCount);
    if (!choice) return;
    settings.names = choice.names;
    this.save();
    this.startStandardLevel(choice.level);
  }

  private async chooseMap(): Promise<void> {
    const choice = await showLoadMapDialog(this.standard, this.samples);
    if (!choice) return;
    if (choice.kind === 'standard') {
      this.startStandardLevel(choice.level);
    } else if (choice.kind === 'sample' && choice.entry.level && choice.entry.text !== null) {
      this.newGame({ kind: 'custom', name: choice.entry.fileName, text: choice.entry.text, level: choice.entry.level }, 'running');
    } else if (choice.kind === 'file') {
      const text = decodeLevelBytes(choice.bytes);
      try {
        this.newGame({ kind: 'custom', name: choice.name, text, level: parseLevel(text) }, 'running');
      } catch (error) {
        const reason = error instanceof LevelParseError ? error.message : String(error);
        await showMessage(`The map "${choice.name}" cannot be loaded: ${reason}`);
      }
    }
  }

  private async changeSettings(): Promise<void> {
    const result = await showSettingsDialog(this.data.settings);
    if (!result) return;
    const countChanged = result.playerCount !== this.data.settings.playerCount;
    this.data.settings = result;
    this.sound.enabled = result.soundOn;
    this.game.setSpeed(result.speed);
    this.save();
    // Like the original, a changed player count restarts the last played level.
    if (countChanged) this.restartLastPlayed(this.game.status === 'ready' ? 'ready' : 'running');
  }

  /** Browsers only let scripts close windows they opened; otherwise the game is ended. */
  private async exit(): Promise<void> {
    await this.endGameByUser();
    window.close();
  }

  // ---- level flow ----

  /** Level data of a reference, or null when a standard level file is missing or broken. */
  private resolve(ref: LevelRef): PlayableLevel | null {
    if (ref.kind === 'custom') {
      return { level: ref.level, number: 0, lastPlayed: { kind: 'custom', name: ref.name, text: ref.text } };
    }
    const level = this.standard[ref.number - 1]?.level;
    return level ? { level, number: ref.number, lastPlayed: { kind: 'standard', level: ref.number } } : null;
  }

  private isPlayable = (number: number): boolean => this.standard[number - 1]?.level != null;

  /**
   * Starts a new game (all pacmen with full lives, 0 points). The level is resolved first: a missing level keeps
   * the current game and shows a message. Returns false then.
   */
  private newGame(ref: LevelRef, status: StartStatus): boolean {
    const playable = this.resolve(ref);
    if (!playable) {
      void showMessage(`Level ${ref.kind === 'standard' ? ref.number : ''} could not be loaded, choose another level.`);
      return false;
    }
    const { names, playerCount } = this.data.settings;
    this.game = new Game(names.slice(0, playerCount), this.rng);
    this.game.setSpeed(this.data.settings.speed);
    this.play(playable, status);
    return true;
  }

  private play({ level, number, lastPlayed }: PlayableLevel, status: StartStatus): void {
    this.game.startLevel(level, number, status);
    this.data.lastPlayed = lastPlayed;
    this.save();
  }

  /** Reference of the stored last played level (a stored custom map is parsed again: it may be broken). */
  private lastPlayedRef(lastPlayed: LastPlayed): LevelRef {
    if (lastPlayed.kind === 'standard') return { kind: 'standard', number: lastPlayed.level };
    return { kind: 'custom', name: lastPlayed.name, text: lastPlayed.text, level: parseLevel(lastPlayed.text) };
  }

  /**
   * Starts the last played level. If it cannot be loaded or started (e.g. a stored map that is broken), a message
   * says so and the first playable level starts instead, so a bad level cannot block every start of the game.
   */
  private restartLastPlayed(status: StartStatus): void {
    let failure: string;
    try {
      const ref = this.lastPlayedRef(this.data.lastPlayed);
      if (this.resolve(ref)) {
        this.newGame(ref, status);
        return;
      }
      failure = 'the level file is missing or broken';
    } catch (error) {
      console.error(error);
      failure = errorText(error);
    }
    void showMessage(`The last played level could not be started: ${failure} Level 1 starts instead.`);
    this.startFirstLevel(status);
  }

  private startFirstLevel(status: StartStatus): void {
    const first = nextPlayableLevel(0, this.standard.length, this.isPlayable);
    if (first !== null) this.newGame({ kind: 'standard', number: first }, status);
  }

  /** Unexpected error in a frame (reported once by the loop): the game goes on with level 1. */
  recoverFromError(error: unknown): void {
    this.busy = false;
    void showMessage(`An unexpected error stopped the level: ${errorText(error)} Level 1 starts instead.`);
    this.startFirstLevel('ready');
  }

  private handleEvents(events: GameEvent[]): void {
    for (const event of events) {
      if (event.type === 'sound') this.sound.play(event.sound);
      else if (event.type === 'levelComplete') void this.withBusy(() => this.onLevelComplete());
      else void this.withBusy(() => this.finishGame('Game Over'));
    }
  }

  private async withBusy(task: () => Promise<void>): Promise<void> {
    this.busy = true;
    try {
      await task();
    } finally {
      this.busy = false;
    }
  }

  private async onLevelComplete(): Promise<void> {
    const total = this.standard.length;
    const completed = this.game.levelNumber;
    // Missing or broken level files are skipped.
    const next = nextPlayableLevel(completed, total, this.isPlayable);
    const playable = next === null ? null : this.resolve({ kind: 'standard', number: next });
    if (next === null || playable === null) {
      await showMessage('Congratulations, you have finished the last level of the game!');
      await this.finishGame('All levels completed!');
      return;
    }
    await showMessage(completed === 0 ? 'Level completed.' : `Level ${completed} completed ...`);
    this.data.unlocked = unlockAfter(this.data.unlocked, next, total);
    this.play(playable, 'running');
  }

  private get gameInProgress(): boolean {
    return !this.busy && (this.game.status === 'running' || this.game.status === 'paused');
  }

  /** Esc: asks first, so a stray key press does not lose the game (the game is paused while asking). */
  private async confirmEndGame(): Promise<void> {
    if (this.gameInProgress && (await showConfirm('End the current game?'))) await this.endGameByUser();
  }

  /** Ends the current game and shows the results. */
  private async endGameByUser(): Promise<void> {
    if (!this.gameInProgress) return;
    this.game.end();
    await this.withBusy(() => this.finishGame('Game ended'));
  }

  /** Final scoreboard, highscore update, then the last played level waits for a key. */
  private async finishGame(heading: string): Promise<void> {
    const results = this.game.results();
    await showScoreboardDialog(heading, results);
    this.data.highscores = addResultsToHighscores(this.data.highscores, results);
    this.save();
    await showHighscoreDialog(this.data.highscores);
    this.restartLastPlayed('ready');
  }

  private save(): void {
    saveData(this.storage, this.data);
  }
}
