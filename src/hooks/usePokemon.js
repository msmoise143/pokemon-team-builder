import { useMemo } from 'react';
import { INDEX_URL, pokemonUrl, toIndexEntries, toPokemonDetail, toTypeMemberNames, typeUrl } from '../api/pokeapi.js';
import { useFetch } from './useFetch.js';

// The name index: [{ id, name }] for all 1,025 Pokémon. One request for the whole session.
export function usePokemonIndex() {
  const { data, status, error, retry } = useFetch(INDEX_URL);
  // Transform once per response, not on every render (filtering 1,351 entries each time adds up).
  const entries = useMemo(() => (data ? toIndexEntries(data) : []), [data]);
  return { entries, status, error, retry };
}

// One Pokémon's details by name (or id). Pass null to load nothing.
export function usePokemon(name) {
  const { data, status, error, retry } = useFetch(name ? pokemonUrl(name) : null);
  const pokemon = useMemo(() => (data ? toPokemonDetail(data) : null), [data]);
  return { pokemon, status, error, retry };
}

// The names of every Pokémon of one type, as a Set (instant lookups while filtering the
// 1,025 entries). Pass '' or null for no type: then `names` is null and nothing is loaded.
export function usePokemonNamesOfType(type) {
  const { data, status, error, retry } = useFetch(type ? typeUrl(type) : null);
  const names = useMemo(() => (data ? new Set(toTypeMemberNames(data)) : null), [data]);
  return { names, status, error, retry };
}
