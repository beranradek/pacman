import type { LevelData, TilePos } from '@pacman/level-format';
import { BonusType, bonusSecondTick, createBonuses, removeBonus, type BonusState } from './bonuses';
import {
  ANIM_TICK_MS,
  BONUS_POINTS,
  Cell,
  EAT_SECONDS,
  INVISIBLE_SECONDS,
  MAX_SCORE,
  MAX_SPARE_LIVES,
  MONSTER_POINTS,
  PELLET_POINTS,
  PICKUP_DISTANCE,
  SECOND_TICK_MS,
  SLOW_SECONDS,
  TILE,
  isPickable,
  type Direction,
} from './constants';
import { Field } from './field';
import { rememberPosition } from './movement';
import { animateMonster, createMonster, moveMonster, resetMonster, type Monster } from './monster';
import {
  animateMouth,
  createPacman,
  isAlive,
  killPacman,
  movePacman,
  placePacmanAtStart,
  type Pacman,
} from './pacman';
import { Rng } from './rng';
import { DEFAULT_SPEED, movementTicks, type MovementTicks } from './speed';

/** Sound of the original (the files are in @pacman/assets). */
export type SoundId = 'pick' | 'bonus' | 'killed' | 'levelComplete' | 'gameOver';

export type GameEvent =
  | { type: 'sound'; sound: SoundId }
  | { type: 'levelComplete' }
  | { type: 'gameOver' };

/**
 * ready: level shown, waiting for the first key; running; paused;
 * levelComplete: all pellets eaten; gameOver: no pacman alive or the game was ended.
 */
export type GameStatus = 'ready' | 'running' | 'paused' | 'levelComplete' | 'gameOver';

type TimerId = 'pacman' | 'monster' | 'anim' | 'second';
const TIMER_ORDER: readonly TimerId[] = ['pacman', 'monster', 'anim', 'second'];

export interface PlayerResult {
  index: number;
  name: string;
  score: number;
  bonusesCollected: number;
  timeSurvivedMs: number;
}

/** Tolerance for comparing fractional timer times. */
const TIME_EPSILON_MS = 1e-6;

/**
 * One game: 1..4 pacmen playing through levels. Pure simulation, no DOM. Time only advances through `advance`,
 * which fires the four original timers (pacman 10 ms, monster 10/15 ms, animation 50 ms, second 1000 ms)
 * in game time; ties fire in a fixed order, so a run is deterministic for a given seed and input.
 */
export class Game {
  readonly pacmen: Pacman[];
  readonly rng: Rng;
  monsters: Monster[] = [];
  field: Field = new Field(1, 1, [0]);
  level: LevelData | null = null;
  /** Standard level number 1..n, 0 for a custom map. */
  levelNumber = 0;
  bonuses: BonusState[] = [];
  pellets = 0;
  slowSeconds = 0;
  status: GameStatus = 'ready';
  /** Running game time over all levels in ms. */
  timeMs = 0;
  levelStartMs = 0;
  godMode = false;
  private ticks: MovementTicks = movementTicks(DEFAULT_SPEED);
  private monsterIntervalMs = this.ticks.monsterMs;
  private readonly nextFire: Record<TimerId, number> = { pacman: 0, monster: 0, anim: 0, second: 0 };
  private events: GameEvent[] = [];

  constructor(names: readonly string[], rng: Rng) {
    this.rng = rng;
    this.pacmen = names.map((name, i) => createPacman(i, name, { row: 0, col: 0 }));
  }

  /** Loads a level (original StartLevel). Lives and scores carry over; effects are reset. */
  startLevel(level: LevelData, levelNumber: number, status: 'ready' | 'running' = 'running'): void {
    this.level = level;
    this.levelNumber = levelNumber;
    this.field = Field.fromLevel(level);
    this.pacmen.forEach((p, i) => {
      const start = level.playerStarts[i];
      this.field.set(start.row, start.col, Cell.Empty);
      placePacmanAtStart(p, start);
      p.smer = 0;
      p.eatSeconds = 0;
      p.invisibleSeconds = 0;
      p.deathTimeMs = null;
    });
    for (const s of level.monsterStarts) {
      if (this.field.isWall(s.row, s.col)) this.field.set(s.row, s.col, Cell.Empty);
    }
    this.monsters = level.monsterStarts.map((s) => createMonster(s, level.aggression));
    this.pellets = this.field.count(Cell.Pellet);
    this.bonuses = createBonuses(level.bonusEnabled, this.rng);
    this.slowSeconds = 0;
    this.monsterIntervalMs = this.ticks.monsterMs;
    this.levelStartMs = this.timeMs;
    this.nextFire.pacman = this.timeMs + this.ticks.pacmanMs;
    this.nextFire.monster = this.timeMs + this.ticks.monsterMs;
    this.nextFire.anim = this.timeMs + ANIM_TICK_MS;
    this.nextFire.second = this.timeMs + SECOND_TICK_MS;
    this.status = status;
  }

  /**
   * Movement speed in px per second (Settings, game speed). The running pacman and monster ticks get the new
   * interval; a tick that is already overdue under the new speed fires now (never in the past, which would move
   * the game time backwards).
   */
  setSpeed(pxPerSecond: number): void {
    const old = this.ticks;
    this.ticks = movementTicks(pxPerSecond);
    this.nextFire.pacman = Math.max(this.timeMs, this.nextFire.pacman + this.ticks.pacmanMs - old.pacmanMs);
    const monsterMs = this.slowSeconds > 0 ? this.ticks.monsterSlowMs : this.ticks.monsterMs;
    this.nextFire.monster = Math.max(this.timeMs, this.nextFire.monster + monsterMs - this.monsterIntervalMs);
    this.monsterIntervalMs = monsterMs;
  }

  get speedTicks(): MovementTicks {
    return this.ticks;
  }

  /** Starts a level shown in the ready state. */
  begin(): void {
    if (this.status === 'ready') this.status = 'running';
  }

  togglePause(): void {
    if (this.status === 'running') this.status = 'paused';
    else if (this.status === 'paused') this.status = 'running';
  }

  /** Ends the game at once (Esc). */
  end(): void {
    this.status = 'gameOver';
  }

  get levelTimeMs(): number {
    return this.timeMs - this.levelStartMs;
  }

  /** Key press: sets the desired direction of a living pacman. */
  steer(playerIndex: number, dir: Direction): void {
    const p = this.pacmen[playerIndex];
    if (p && isAlive(p) && this.status === 'running') p.dsmer = dir;
  }

  drainEvents(): GameEvent[] {
    const events = this.events;
    this.events = [];
    return events;
  }

  /** Advances the simulation by `ms` of game time. Does nothing unless running. */
  advance(ms: number): void {
    if (this.status !== 'running') return;
    const target = this.timeMs + ms;
    for (;;) {
      const timer = this.dueTimer(target);
      if (timer === null) break;
      this.timeMs = this.nextFire[timer];
      this.fire(timer);
      if (this.status !== 'running') return;
    }
    this.timeMs = target;
  }

  results(): PlayerResult[] {
    return this.pacmen.map((p) => ({
      index: p.index,
      name: p.name,
      score: p.score,
      bonusesCollected: p.bonusesCollected,
      timeSurvivedMs: p.eliminatedAtMs ?? this.timeMs,
    }));
  }

  private dueTimer(target: number): TimerId | null {
    let best: TimerId | null = null;
    for (const id of TIMER_ORDER) {
      const t = this.nextFire[id];
      // Fractional movement ticks (e.g. 1000 / 150 ms) add up with rounding errors; they must not skip a tick.
      if (t <= target + TIME_EPSILON_MS && (best === null || t < this.nextFire[best])) best = id;
    }
    return best;
  }

  private fire(timer: TimerId): void {
    switch (timer) {
      case 'pacman':
        this.nextFire.pacman += this.ticks.pacmanMs;
        this.pacmansTick();
        this.checkGameState();
        break;
      case 'monster':
        // Changing a TTimer interval restarts it, so the new interval counts from now.
        this.monsterIntervalMs = this.slowSeconds > 0 ? this.ticks.monsterSlowMs : this.ticks.monsterMs;
        this.nextFire.monster = this.timeMs + this.monsterIntervalMs;
        this.monstersTick();
        break;
      case 'anim':
        this.nextFire.anim += ANIM_TICK_MS;
        this.pacmen.filter(isAlive).forEach(animateMouth);
        this.monsters.forEach(animateMonster);
        break;
      case 'second':
        this.nextFire.second += SECOND_TICK_MS;
        this.secondTick();
        break;
    }
  }

  /**
   * How far (0..1) the game time is between the last and the next pacman / monster tick. The renderer uses it
   * to draw sprites between their previous and current positions.
   */
  tickProgress(): { pacman: number; monster: number } {
    const progress = (next: number, interval: number) => Math.min(1, Math.max(0, 1 - (next - this.timeMs) / interval));
    return {
      pacman: progress(this.nextFire.pacman, this.ticks.pacmanMs),
      monster: progress(this.nextFire.monster, this.monsterIntervalMs),
    };
  }

  private pacmansTick(): void {
    this.pacmen.forEach(rememberPosition);
    for (const p of this.pacmen) {
      if (isAlive(p) && movePacman(this.field, p)) this.pickUp(p);
    }
  }

  private pickableCell(p: Pacman): TilePos | null {
    if (isPickable(this.field.get(p.row, p.col))) return { row: p.row, col: p.col };
    if (isPickable(this.field.get(p.t2Row, p.t2Col))) return { row: p.t2Row, col: p.t2Col };
    return null;
  }

  private pickUp(p: Pacman): void {
    const cell = this.pickableCell(p);
    if (cell === null) return;
    const centreX = cell.col * TILE + TILE / 2;
    const centreY = cell.row * TILE + TILE / 2;
    const half = TILE / 2;
    if (Math.abs(centreX - (p.x + half)) >= PICKUP_DISTANCE || Math.abs(centreY - (p.y + half)) >= PICKUP_DISTANCE) {
      return;
    }
    const code = this.field.get(cell.row, cell.col);
    if (code === Cell.Pellet) {
      this.addScore(p, PELLET_POINTS);
      this.field.set(cell.row, cell.col, Cell.Empty);
      this.pellets--;
      this.emitSound('pick');
      return;
    }
    this.applyBonus(p, code - 2);
    p.bonusesCollected++;
    removeBonus(this.field, this.bonuses, code - 2);
    this.emitSound('bonus');
  }

  /** Bonus effects. Eat and invisibility exclude each other; the bonus is consumed even when ignored. */
  private applyBonus(p: Pacman, type: number): void {
    switch (type) {
      case BonusType.EatMonsters:
        if (p.invisibleSeconds === 0) p.eatSeconds = EAT_SECONDS;
        break;
      case BonusType.SlowMonsters:
        this.slowSeconds = SLOW_SECONDS;
        break;
      case BonusType.Invisibility:
        if (p.eatSeconds === 0) p.invisibleSeconds = INVISIBLE_SECONDS;
        break;
      case BonusType.ExtraLife:
        if (p.lives < MAX_SPARE_LIVES) p.lives++;
        break;
      case BonusType.ExtraPoints:
        this.addScore(p, BONUS_POINTS);
        break;
    }
  }

  private addScore(p: Pacman, points: number): void {
    p.score = Math.min(MAX_SCORE, p.score + points);
  }

  private checkGameState(): void {
    if (!this.pacmen.some(isAlive)) {
      this.status = 'gameOver';
      this.emitSound('gameOver');
      this.events.push({ type: 'gameOver' });
    } else if (this.pellets === 0) {
      this.status = 'levelComplete';
      this.emitSound('levelComplete');
      this.events.push({ type: 'levelComplete' });
    }
  }

  private monstersTick(): void {
    const ctx = { field: this.field, pacmen: this.pacmen, rng: this.rng, nowMs: this.timeMs };
    this.monsters.forEach(rememberPosition);
    for (const m of this.monsters) {
      if (moveMonster(ctx, m)) this.resolveCatch(m, m.korist);
      if (m.sezrano >= 0) {
        this.resolveCatch(m, m.sezrano);
        m.sezrano = -1;
      }
    }
  }

  /** A monster touched a pacman: in eat mode the monster goes home (+5), otherwise the pacman dies. */
  private resolveCatch(m: Monster, playerIndex: number): void {
    const p = this.pacmen[playerIndex];
    if (p.eatSeconds > 0) {
      resetMonster(m);
      this.addScore(p, MONSTER_POINTS);
    } else if (!this.godMode && killPacman(p, this.timeMs)) {
      this.emitSound('killed');
    }
  }

  private secondTick(): void {
    bonusSecondTick(this.field, this.bonuses, this.rng);
    for (const p of this.pacmen) {
      if (p.eatSeconds > 0) p.eatSeconds--;
      if (p.invisibleSeconds > 0) p.invisibleSeconds--;
    }
    if (this.slowSeconds > 0) this.slowSeconds--;
  }

  private emitSound(sound: SoundId): void {
    this.events.push({ type: 'sound', sound });
  }
}
