/** Longest game time simulated for one animation frame; longer gaps (stalls) are dropped. */
export const MAX_FRAME_MS = 250;

/**
 * requestAnimationFrame loop. `update` receives the real time since the previous frame (clamped); the game
 * converts it into its fixed timer ticks. Time while the tab is hidden is not counted.
 */
export class GameLoop {
  private last: number | null = null;
  private readonly update: (dtMs: number) => void;
  private readonly draw: () => void;
  private readonly onError: (error: unknown) => void;
  private errorReported = false;

  /** `onError` is called for the first unexpected error only; the loop keeps running. */
  constructor(update: (dtMs: number) => void, draw: () => void, onError: (error: unknown) => void) {
    this.update = update;
    this.draw = draw;
    this.onError = onError;
    document.addEventListener('visibilitychange', () => {
      this.last = null;
    });
  }

  start(): void {
    requestAnimationFrame((t) => this.frame(t));
  }

  private frame(t: number): void {
    try {
      const dt = this.last === null ? 0 : Math.min(MAX_FRAME_MS, Math.max(0, t - this.last));
      this.last = t;
      if (!document.hidden) this.update(dt);
      this.draw();
    } catch (error) {
      console.error(error);
      if (!this.errorReported) {
        this.errorReported = true;
        this.onError(error);
      }
    } finally {
      // An error in one frame must not stop the loop (the page would freeze).
      requestAnimationFrame((next) => this.frame(next));
    }
  }
}
