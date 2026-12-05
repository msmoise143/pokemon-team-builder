import { afterEach, describe, expect, it, vi } from 'vitest';
import { readJSON, writeJSON } from './storage.js';

// Tests run in Node, which has no browser localStorage, so a small fake stands in for it.
function fakeStorage(saved = {}) {
  const data = new Map(Object.entries(saved));
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem: (key, value) => data.set(key, String(value)),
    data,
  };
}

// Storage the browser refuses to let us use (blocked, or full when saving).
const brokenStorage = {
  getItem: () => {
    throw new Error('SecurityError: storage is blocked');
  },
  setItem: () => {
    throw new Error('QuotaExceededError: storage is full');
  },
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('readJSON', () => {
  const FALLBACK = { name: 'My Team', members: [] };

  it('returns the saved value', () => {
    vi.stubGlobal('localStorage', fakeStorage({ team: '{"name":"Kanto","members":[]}' }));
    expect(readJSON('team', FALLBACK)).toEqual({ name: 'Kanto', members: [] });
  });

  it('returns the fallback when nothing is saved', () => {
    vi.stubGlobal('localStorage', fakeStorage());
    expect(readJSON('team', FALLBACK)).toBe(FALLBACK);
  });

  it('returns the fallback for broken JSON (testing.md E13)', () => {
    vi.stubGlobal('localStorage', fakeStorage({ team: '{oops' }));
    expect(readJSON('team', FALLBACK)).toBe(FALLBACK);
  });

  it('returns the fallback when validate rejects the value', () => {
    vi.stubGlobal('localStorage', fakeStorage({ team: '[1, 2, 3]' }));
    expect(readJSON('team', FALLBACK, (value) => !Array.isArray(value))).toBe(FALLBACK);
  });

  it('returns the fallback instead of throwing when storage is blocked', () => {
    vi.stubGlobal('localStorage', brokenStorage);
    expect(readJSON('team', FALLBACK)).toBe(FALLBACK);
  });
});

describe('writeJSON', () => {
  it('saves the value as JSON and reports success', () => {
    const storage = fakeStorage();
    vi.stubGlobal('localStorage', storage);
    expect(writeJSON('team', { name: 'Kanto', members: [] })).toBe(true);
    expect(storage.data.get('team')).toBe('{"name":"Kanto","members":[]}');
  });

  it('reports failure instead of throwing when storage is full or blocked', () => {
    vi.stubGlobal('localStorage', brokenStorage);
    expect(writeJSON('team', { name: 'Kanto', members: [] })).toBe(false);
  });
});
