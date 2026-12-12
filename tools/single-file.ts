import type { Plugin, UserConfig } from 'vite';

/**
 * Build mode that makes one self-contained HTML file (`vite build --mode single`): every asset (sprites, sounds,
 * levels, fonts) becomes a data URL and the script and the style sheet are put inline. The file opens from disk
 * (file://) by a double click, with no server, because nothing is loaded from other files.
 */
export const SINGLE_FILE_MODE = 'single';

/** Build options for the single file mode: output `<outDir>/<fileName>`. */
export function singleFileBuild(fileName: string): UserConfig {
  return {
    build: {
      outDir: 'dist-single',
      assetsInlineLimit: () => true,
      cssCodeSplit: false,
    },
    plugins: [inlineBundle(fileName)],
  };
}

/** Moves the JS and CSS chunks into index.html, renames it to fileName and leaves no other output file. */
function inlineBundle(fileName: string): Plugin {
  return {
    name: 'pacman-single-file',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const html = bundle['index.html'];
      if (!html || html.type !== 'asset') this.error('index.html is missing in the bundle');
      let source = String(html.source);
      for (const [name, item] of Object.entries(bundle)) {
        if (name === 'index.html') continue;
        if (item.type === 'chunk') {
          const tag = new RegExp(`<script type="module" crossorigin src="[^"]*${escapeRegExp(name)}"></script>`);
          if (!tag.test(source)) this.error(`no script tag for ${name}`);
          // "</script" inside the code would end the inline element early.
          const code = item.code.replace(/<\/script/gi, '<\\/script');
          source = source.replace(tag, () => `<script type="module">${code}</script>`);
        } else if (name.endsWith('.css')) {
          const tag = new RegExp(`<link rel="stylesheet" crossorigin href="[^"]*${escapeRegExp(name)}">`);
          if (!tag.test(source)) this.error(`no style sheet link for ${name}`);
          const css = String(item.source).replace(/<\/style/gi, '<\\/style');
          source = source.replace(tag, () => `<style>${css}</style>`);
        } else {
          this.error(`asset ${name} was not inlined`);
        }
        delete bundle[name];
      }
      delete bundle['index.html'];
      this.emitFile({ type: 'asset', fileName, source });
    },
  };
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
