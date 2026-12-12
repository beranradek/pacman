import { describe, expect, it } from 'vitest';
import { uniqueId } from '../src/dom';

describe('uniqueId', () => {
  it('returns a new id with the prefix on every call', () => {
    const ids = Array.from({ length: 5 }, () => uniqueId('field'));
    expect(new Set(ids).size).toBe(5);
    expect(ids.every((id) => /^field-\d+$/.test(id))).toBe(true);
  });
});
