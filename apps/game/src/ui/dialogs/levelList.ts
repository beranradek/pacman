import type { LevelEntry } from '../../shared/levels';

/** List box text of a bundled level, e.g. "1. Medvědí doupě" (the name keeps its leading space). */
export function levelListText(entry: LevelEntry, number: number): string {
  return entry.level ? `${number}.${entry.level.name}` : `${number}. Error: ${entry.error ?? 'Level not found!'}`;
}
