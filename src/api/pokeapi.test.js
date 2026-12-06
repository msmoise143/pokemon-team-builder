import { describe, expect, it } from 'vitest';
import { parseIdFromUrl, toTypeMemberNames } from './pokeapi.js';

describe('parseIdFromUrl', () => {
  it('reads the id at the end of a PokéAPI URL, with or without the last slash', () => {
    expect(parseIdFromUrl('https://pokeapi.co/api/v2/pokemon/25/')).toBe(25);
    expect(parseIdFromUrl('https://pokeapi.co/api/v2/pokemon/10034')).toBe(10034);
    expect(parseIdFromUrl('https://pokeapi.co/api/v2/pokemon/')).toBeNull();
  });
});

describe('toTypeMemberNames', () => {
  // The shape of a /type/{name} response (only the part we read).
  const fireType = {
    name: 'fire',
    pokemon: [
      { slot: 1, pokemon: { name: 'charmander', url: 'https://pokeapi.co/api/v2/pokemon/4/' } },
      { slot: 1, pokemon: { name: 'charizard', url: 'https://pokeapi.co/api/v2/pokemon/6/' } },
      { slot: 1, pokemon: { name: 'charizard-mega-x', url: 'https://pokeapi.co/api/v2/pokemon/10034/' } },
      { slot: 2, pokemon: { name: 'rotom-heat', url: 'https://pokeapi.co/api/v2/pokemon/10008/' } },
    ],
  };

  it('keeps the default forms only (ids under 10000), as the Pokédex index does', () => {
    expect(toTypeMemberNames(fireType)).toEqual(['charmander', 'charizard']);
  });

  it('gives an empty list for a type with no Pokémon', () => {
    expect(toTypeMemberNames({ name: 'stellar', pokemon: [] })).toEqual([]);
  });
});
