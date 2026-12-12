import { mergeConfig } from 'vite';
import { defineConfig } from 'vitest/config';
import { SINGLE_FILE_MODE, singleFileBuild } from '../../tools/single-file.ts';

// Relative base so the built dist/ works from any static server path.
// "vite build --mode single" makes the one-file build dist-single/pacman-editor.html (see tools/single-file.ts).
export default defineConfig(({ mode }) => {
  const config = {
    base: './',
    build: { target: 'es2022', assetsInlineLimit: 0 },
    test: { include: ['test/**/*.test.ts'], environment: 'node' as const },
  };
  return mode === SINGLE_FILE_MODE ? mergeConfig(config, singleFileBuild('pacman-editor.html')) : config;
});
