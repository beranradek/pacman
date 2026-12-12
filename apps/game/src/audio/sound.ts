import { SOUNDS, fetchAsset, type SoundId } from '@pacman/assets';

/**
 * Web Audio player: each sound is decoded once; every play starts a new source, so different sounds overlap
 * like the original's separate MCI devices. The context starts suspended until the first user gesture.
 */
export class SoundPlayer {
  private readonly context: AudioContext | null;
  private readonly buffers = new Map<SoundId, AudioBuffer>();
  enabled = true;

  constructor() {
    this.context = typeof AudioContext === 'undefined' ? null : new AudioContext();
  }

  async load(): Promise<void> {
    const context = this.context;
    if (!context) return;
    await Promise.all(
      (Object.keys(SOUNDS) as SoundId[]).map(async (id) => {
        try {
          this.buffers.set(id, await context.decodeAudioData(await fetchAsset(SOUNDS[id])));
        } catch (error) {
          // The original disabled sounds when a file was missing; here only that sound stays silent.
          console.warn(`Sound ${SOUNDS[id]} could not be loaded`, error);
        }
      }),
    );
  }

  /** Must be called from a user gesture (key press or click) to allow audio output. */
  unlock(): void {
    if (this.context?.state === 'suspended') void this.context.resume();
  }

  play(id: SoundId): void {
    const buffer = this.buffers.get(id);
    if (!this.enabled || !this.context || !buffer) return;
    const source = this.context.createBufferSource();
    source.buffer = buffer;
    source.connect(this.context.destination);
    source.start();
  }
}
