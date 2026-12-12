/** Browser file access: the File System Access API in Chrome and Edge, a file input and a download elsewhere. */

const LEVEL_TYPES = [{ description: 'Pacman level', accept: { 'application/octet-stream': ['.lvl'] } }];

interface FilePickerOptions {
  types?: typeof LEVEL_TYPES;
  suggestedName?: string;
  excludeAcceptAllOption?: boolean;
}

interface FileSystemAccessWindow {
  showOpenFilePicker?: (options?: FilePickerOptions) => Promise<FileSystemFileHandle[]>;
  showSaveFilePicker?: (options?: FilePickerOptions) => Promise<FileSystemFileHandle>;
}

const fsWindow = window as unknown as FileSystemAccessWindow;

export interface OpenedFile {
  name: string;
  bytes: ArrayBuffer;
  /** Handle for saving back to the same file (null without the File System Access API). */
  handle: FileSystemFileHandle | null;
}

const isAbort = (error: unknown): boolean => error instanceof DOMException && error.name === 'AbortError';

/** Lets the user choose a .lvl file; null when cancelled. */
export async function pickLevelFile(): Promise<OpenedFile | null> {
  if (fsWindow.showOpenFilePicker) {
    try {
      const [handle] = await fsWindow.showOpenFilePicker({ types: LEVEL_TYPES });
      const file = await handle.getFile();
      return { name: file.name, bytes: await file.arrayBuffer(), handle };
    } catch (error) {
      if (isAbort(error)) return null;
      throw error;
    }
  }
  return pickWithInput();
}

function pickWithInput(): Promise<OpenedFile | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.lvl';
    input.addEventListener('cancel', () => resolve(null));
    input.addEventListener('change', () => {
      const file = input.files?.[0];
      if (!file) resolve(null);
      else file.arrayBuffer().then((bytes) => resolve({ name: file.name, bytes, handle: null }), reject);
    });
    input.click();
  });
}

export const canSaveToFiles = (): boolean => fsWindow.showSaveFilePicker !== undefined;

/** Save as dialog with a .lvl filter; null when cancelled. */
export async function pickSaveFile(suggestedName: string): Promise<FileSystemFileHandle | null> {
  if (!fsWindow.showSaveFilePicker) return null;
  try {
    return await fsWindow.showSaveFilePicker({ suggestedName, types: LEVEL_TYPES, excludeAcceptAllOption: false });
  } catch (error) {
    if (isAbort(error)) return null;
    throw error;
  }
}

/**
 * Writes the bytes to the file. The browser writes into a temporary file and replaces the target only when the
 * stream is closed, so a failed save leaves the old file as it was.
 */
export async function writeFile(handle: FileSystemFileHandle, bytes: Uint8Array): Promise<void> {
  const stream = await handle.createWritable();
  try {
    await stream.write(new Blob([bytes as BlobPart]));
    await stream.close();
  } catch (error) {
    await stream.abort();
    throw error;
  }
}

/** Fallback without the File System Access API: the browser downloads the file. */
export function downloadFile(name: string, bytes: Uint8Array): void {
  const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: 'application/octet-stream' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
