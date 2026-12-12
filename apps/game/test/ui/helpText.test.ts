import { describe, expect, it } from 'vitest';
import { HELP_TEXT } from '../../src/ui/dialogs/helpText';

describe('help text', () => {
  it('contains all sections of the original help, including the map format', () => {
    for (const heading of ['RULES OF THE GAME', 'CONTROLS', 'MENU', 'CREATING YOUR OWN MAP', 'ABOUT']) {
      expect(HELP_TEXT).toContain(heading);
    }
  });

  it('joins wrapped source lines into whole paragraphs', () => {
    expect(HELP_TEXT).not.toContain('\\');
    expect(HELP_TEXT).toContain('puts you back to your start position.');
  });
});
