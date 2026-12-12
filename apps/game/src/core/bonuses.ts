import { Cell, bonusCode } from './constants';
import type { Field } from './field';
import type { Rng } from './rng';

/** Bonus types 1..5 in the order of the level `b` line. */
export const BonusType = { EatMonsters: 1, SlowMonsters: 2, Invisibility: 3, ExtraLife: 4, ExtraPoints: 5 } as const;

interface BonusSpec {
  periodS: number;
  lifetimeS: number;
  spawnsPerLevel: number;
}

/** Original BonusInit table (index 0 = bonus type 1). */
export const BONUS_SPECS: readonly BonusSpec[] = [
  { periodS: 20, lifetimeS: 10, spawnsPerLevel: 2 },
  { periodS: 15, lifetimeS: 15, spawnsPerLevel: 7 },
  { periodS: 20, lifetimeS: 15, spawnsPerLevel: 4 },
  { periodS: 25, lifetimeS: 40, spawnsPerLevel: 1 },
  { periodS: 20, lifetimeS: 25, spawnsPerLevel: 3 },
];

export interface BonusState {
  readonly type: number;
  readonly enabled: boolean;
  countdownS: number;
  lifeLeftS: number;
  active: boolean;
  spawnsLeft: number;
}

/** Called at level start. The first spawn happens after Random(15) seconds. */
export function createBonuses(enabled: readonly boolean[], rng: Rng): BonusState[] {
  return BONUS_SPECS.map((spec, i) => ({
    type: i + 1,
    enabled: enabled[i] ?? false,
    countdownS: rng.int(15),
    lifeLeftS: spec.lifetimeS,
    active: false,
    spawnsLeft: spec.spawnsPerLevel,
  }));
}

/**
 * Places the bonus on the k-th empty cell (row-major), k = Random(n - 1) + 1. Empty cells under pacmen and
 * monsters count, the last empty cell is never chosen (original quirk).
 */
function spawnBonus(field: Field, bonus: BonusState, rng: Rng): boolean {
  const empty = field.count(Cell.Empty);
  if (empty === 0 || bonus.spawnsLeft <= 0) return false;
  const k = rng.int(empty - 1) + 1;
  let seen = 0;
  for (let i = 0; i < field.cells.length; i++) {
    if (field.cells[i] !== Cell.Empty) continue;
    seen++;
    if (seen === k) {
      bonus.spawnsLeft--;
      field.cells[i] = bonusCode(bonus.type);
      return true;
    }
  }
  return false;
}

/**
 * Removes a bonus of the given type from the field (picked up or expired) and restarts its period.
 * The original reset the countdown of a wrong record (indexed by the cell's row); fixed here.
 */
export function removeBonus(field: Field, bonuses: BonusState[], type: number): void {
  const cell = field.find(bonusCode(type));
  if (cell !== null) field.set(cell.row, cell.col, Cell.Empty);
  const bonus = bonuses[type - 1];
  bonus.active = false;
  bonus.countdownS = BONUS_SPECS[type - 1].periodS;
}

/** Once per second: count down spawns and lifetimes (original CasovacTimer bonus part). */
export function bonusSecondTick(field: Field, bonuses: BonusState[], rng: Rng): void {
  for (const b of bonuses) {
    if (!b.enabled) continue;
    const spec = BONUS_SPECS[b.type - 1];
    if (!b.active && b.spawnsLeft > 0) {
      if (b.countdownS > 0) b.countdownS--;
      if (b.countdownS === 0) {
        if (spawnBonus(field, b, rng)) {
          b.active = true;
          b.lifeLeftS = spec.lifetimeS;
        }
        b.countdownS = spec.periodS;
      }
    }
    if (b.active) {
      if (b.lifeLeftS > 0) b.lifeLeftS--;
      if (b.lifeLeftS === 0) removeBonus(field, bonuses, b.type);
    }
  }
}
