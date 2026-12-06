import { describe, expect, it } from 'vitest';
import { SEARCH_ERROR, isValidSearch, matchesQuery, normalizeQuery, paginate, searchError } from './search.js';

describe('isValidSearch', () => {
  it.each(['pikachu', '  MR. MIME ', "Farfetch'd", 'Farfetch’d', '#025', 'ho-oh', 'Flabébé', ''])('accepts %j', (text) => {
    expect(isValidSearch(text)).toBe(true);
  });

  it.each(['pika$', 'char<script>', 'mew!', 'a/b'])('rejects %j', (text) => {
    expect(isValidSearch(text)).toBe(false);
  });

  it('rejects more than 30 characters', () => {
    expect(isValidSearch('a'.repeat(30))).toBe(true);
    expect(isValidSearch('a'.repeat(31))).toBe(false);
  });
});

describe('searchError', () => {
  it('names the rule that failed', () => {
    expect(searchError('pikachu')).toBe('');
    expect(searchError('pika$')).toBe(SEARCH_ERROR);
    expect(searchError('a'.repeat(31))).toBe('Search can be at most 30 characters.');
  });
});

describe('normalizeQuery', () => {
  it('trims, lower-cases and turns spaces into hyphens', () => {
    expect(normalizeQuery('  Mr. Mime ')).toBe('mr-mime');
  });

  it('removes dots and apostrophes (straight and curly)', () => {
    expect(normalizeQuery("Farfetch'd")).toBe('farfetchd');
    expect(normalizeQuery('Farfetch’d')).toBe('farfetchd');
    expect(normalizeQuery('Mime Jr.')).toBe('mime-jr');
  });

  it('turns several spaces into one hyphen', () => {
    expect(normalizeQuery('tapu   koko')).toBe('tapu-koko');
  });

  it('strips a leading #', () => {
    expect(normalizeQuery('#025')).toBe('025');
  });

  it('removes accents', () => {
    expect(normalizeQuery('Flabébé')).toBe('flabebe');
  });

  it('returns an empty string for blank input', () => {
    expect(normalizeQuery('   ')).toBe('');
  });
});

describe('matchesQuery', () => {
  const pikachu = { id: 25, name: 'pikachu' };
  const charmander = { id: 4, name: 'charmander' };
  const charizard = { id: 6, name: 'charizard' };
  const hoOh = { id: 250, name: 'ho-oh' };

  it('matches part of a name', () => {
    expect(matchesQuery(charmander, 'char')).toBe(true);
    expect(matchesQuery(charizard, 'char')).toBe(true);
    expect(matchesQuery(pikachu, 'char')).toBe(false);
  });

  it('matches a number exactly, not as part of a longer number', () => {
    expect(matchesQuery(pikachu, '25')).toBe(true);
    expect(matchesQuery(hoOh, '25')).toBe(false);
    expect(matchesQuery(pikachu, '2')).toBe(false);
  });

  it('ignores leading zeros and a leading # in numbers', () => {
    expect(matchesQuery(pikachu, normalizeQuery('#025'))).toBe(true);
  });

  it('matches names with hyphens once the query is normalized', () => {
    expect(matchesQuery(hoOh, normalizeQuery('Ho Oh'))).toBe(true);
  });

  it('matches everything when the query is empty', () => {
    expect(matchesQuery(pikachu, '')).toBe(true);
  });
});

describe('paginate', () => {
  const items = Array.from({ length: 30 }, (_, index) => index + 1); // [1, 2, …, 30]
  const range = (from, to) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

  it('returns the requested page and its position', () => {
    expect(paginate(items, 2, 12)).toEqual({
      pageItems: range(13, 24),
      page: 2,
      pageCount: 3,
      start: 13,
      end: 24,
    });
  });

  it('returns a shorter last page', () => {
    const result = paginate(items, 3, 12);
    expect(result.pageItems).toEqual(range(25, 30));
    expect([result.start, result.end]).toEqual([25, 30]);
  });

  it('clamps a page number that is too high to the last page', () => {
    expect(paginate(items, 99, 12).page).toBe(3);
  });

  it.each([0, -2, NaN, 2.5])('treats %s as page 1', (page) => {
    expect(paginate(items, page, 12).page).toBe(1);
  });

  it('handles an empty list (one empty page)', () => {
    expect(paginate([], 1, 12)).toEqual({ pageItems: [], page: 1, pageCount: 1, start: 0, end: 0 });
  });
});
