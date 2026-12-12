import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodeLevelBytes } from '@pacman/level-format';

export const LEVEL_DIR = join(__dirname, '../../../packages/assets/files/level');

export const levelBytes = (file: string): Uint8Array => new Uint8Array(readFileSync(join(LEVEL_DIR, file)));

export const levelText = (file: string): string => decodeLevelBytes(levelBytes(file));
