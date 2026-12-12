import '@pacman/assets/fonts.css';
import '@pacman/ui-classic/styles.css';
import { IMAGES, assetUrl, setFavicon } from '@pacman/assets';
import { MenuBar, configureDialogs } from '@pacman/ui-classic';
import './styles.css';
import { EditorController, type EditorAction } from './app/controller';
import { installDebugApi } from './app/debug';
import { loadEditorImages } from './assets';
import { buildForm } from './ui/form';
import { MapPainter } from './ui/mapPainter';
import { Presenter } from './ui/presenter';

const UI_FONTS = ['13px PacSans8', 'bold 13px PacSans8', 'bold 16px PacSans10'];

function element<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Element #${id} is missing.`);
  return el as T;
}

function createMenu(run: (action: EditorAction) => void): MenuBar {
  const item = (caption: string, action: EditorAction, shortcut?: string) => ({ caption, shortcut, action: () => run(action) });
  return new MenuBar(element('menubar'), [
    {
      caption: '&File',
      items: [
        item('&New', 'new', 'Alt+N'),
        item('&Open ...', 'open', 'Ctrl+O'),
        item('Open &bundled level ...', 'openBundled'),
        null,
        item('&Save', 'save', 'Ctrl+S'),
        item('Save &as ...', 'saveAs', 'Ctrl+Shift+S'),
        null,
        item('E&xit', 'exit', 'Alt+K'),
      ],
    },
    { caption: '&Edit', items: [item('&Undo', 'undo', 'Ctrl+Z'), item('&Redo', 'redo', 'Ctrl+Y')] },
    { caption: '&About', items: [item('&About ...', 'about')] },
  ]);
}

async function main(): Promise<void> {
  setFavicon();
  configureDialogs({ icon: assetUrl(IMAGES.icon), title: 'Pacman Editor', area: element('stage'), topBar: element('menubar') });
  const [images] = await Promise.all([loadEditorImages(), ...UI_FONTS.map((font) => document.fonts.load(font))]);
  const painter = new MapPainter(images);
  let controller: EditorController | null = null;
  const run = (action: EditorAction): void => void controller?.run(action);
  const form = buildForm({ onTool: (tool) => controller?.selectTool(tool), onAction: run });
  element('form-holder').append(form.root);
  const map = element<HTMLCanvasElement>('map');
  const presenter = new Presenter({ stage: element('stage'), holder: element('form-holder'), map }, painter.canvas);
  controller = new EditorController(form, painter, presenter, map);
  createMenu(run);
  if (new URLSearchParams(window.location.search).get('debug') === '1') installDebugApi(controller, painter);
}

main().catch((error: unknown) => {
  console.error(error);
  document.body.textContent = `The editor could not be started: ${String(error)}`;
});
