import { afterEach, describe, expect, it, vi } from 'vitest';
import { HttpError, fetchJson } from './fetchJson.js';

// A fake fetch that gives these answers in turn: an object is a JSON body, a number is an
// error status, and an Error is a network failure.
function stubFetch(...answers) {
  const fetch = vi.fn(async () => {
    const answer = answers.shift();
    if (answer instanceof Error) throw answer;
    if (typeof answer === 'number') return { ok: false, status: answer };
    return { ok: true, status: 200, json: async () => answer };
  });
  vi.stubGlobal('fetch', fetch);
  return fetch;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

// The cache lasts for the whole test file, so every test uses its own URL.
describe('fetchJson', () => {
  it('fetches a URL once and caches only the transformed data', async () => {
    const fetch = stubFetch({ id: 25, moves: ['a lot of data'] });
    const transform = vi.fn((json) => ({ id: json.id }));

    expect(await fetchJson('/pokemon/pikachu', transform)).toEqual({ id: 25 });
    expect(await fetchJson('/pokemon/pikachu', transform)).toEqual({ id: 25 });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(transform).toHaveBeenCalledTimes(1);
  });

  it('shares one request between callers asking at the same time', async () => {
    const fetch = stubFetch({ id: 1 });
    const [first, second] = await Promise.all([fetchJson('/pokemon/bulbasaur'), fetchJson('/pokemon/bulbasaur')]);
    expect(first).toBe(second);
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('does not cache a network failure, so Retry really tries again', async () => {
    const fetch = stubFetch(new TypeError('Failed to fetch'), { id: 4 });
    await expect(fetchJson('/pokemon/charmander')).rejects.toThrow('Failed to fetch');
    expect(await fetchJson('/pokemon/charmander')).toEqual({ id: 4 });
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it('turns an error status into an HttpError, also not cached', async () => {
    const fetch = stubFetch(404, { id: 7 });
    const error = await fetchJson('/pokemon/squirtle').catch((caught) => caught);
    expect(error).toBeInstanceOf(HttpError);
    expect(error.status).toBe(404);
    expect(await fetchJson('/pokemon/squirtle')).toEqual({ id: 7 });
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
