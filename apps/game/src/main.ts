import '@pacman/assets/fonts.css';
import '@pacman/ui-classic/styles.css';
import { IMAGES, assetUrl, setFavicon } from '@pacman/assets';
import { MenuBar, configureDialogs } from '@pacman/ui-classic';
import './styles.css';
import { loadGameImages, loadLevelCatalog } from './app/assets';
import { Controller } from './app/controller';
import { installDebugApi } from './app/debug';
import { GameLoop } from './app/loop';
import { ScreenPresenter } from './app/screen';
import { GAME_FONT, Renderer } from './render/renderer';
import { openBrowserStore } from './storage/storage';

const UI_FONTS = [GAME_FONT, '13px PacSans8', 'bold 13px PacSans8', 'bold 16px PacSans10', '20px PacSans12'];

function element<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Element #${id} is missing.`);
  return el as T;
}

function createMenu(controller: Controller): MenuBar {
  const run = (action: Parameters<Controller['run']>[0]) => () => void controller.run(action);
  return new MenuBar(element('menubar'), [
    {
      caption: '&Game',
      items: [
        { caption: '&New game ...', shortcut: 'F2', action: run('newGame') },
        { caption: 'Load &map ...', shortcut: 'F3', action: run('loadMap') },
        null,
        { caption: '&Previous level', shortcut: 'F5', action: run('previousLevel') },
        { caption: 'Hi&ghest level', shortcut: 'F6', action: run('highestLevel') },
        null,
        { caption: '&Highscore ...', shortcut: 'Alt+H', action: run('highscore') },
        null,
        { caption: 'E&xit', shortcut: 'Alt+K', action: run('exit') },
      ],
    },
    { caption: '&Settings', items: [{ caption: '&Settings ...', shortcut: 'Alt+S', action: run('settings') }] },
    {
      caption: '&Help',
      items: [
        { caption: '&Help', shortcut: 'F1', action: run('help') },
        { caption: '&About', shortcut: 'Alt+O', action: run('about') },
      ],
    },
  ]);
}

async function main(): Promise<void> {
  setFavicon();
  configureDialogs({ icon: assetUrl(IMAGES.icon), title: 'Pacman 1.0', area: element('screen'), topBar: element('menubar') });
  const [images, levels] = await Promise.all([
    loadGameImages(),
    loadLevelCatalog(),
    ...UI_FONTS.map((font) => document.fonts.load(font)),
  ]);
  const controller = new Controller(levels, openBrowserStore());
  await controller.sound.load();
  controller.attachMenu(createMenu(controller));
  const renderer = new Renderer(images);
  const screen = new ScreenPresenter(element('screen'), element('stage'));
  element('screen').addEventListener('mousedown', () => controller.onScreenClick());
  window.addEventListener('keydown', (e) => controller.onKeyDown(e));
  if (new URLSearchParams(window.location.search).get('debug') === '1') installDebugApi(controller, renderer);
  new GameLoop(
    (dt) => controller.update(dt),
    () => screen.present(controller.render(renderer)),
    (error) => controller.recoverFromError(error),
  ).start();
}

main().catch((error: unknown) => {
  console.error(error);
  document.body.textContent = `The game could not be started: ${String(error)}`;
});
