import { INDEX_URL, pokemonUrl, toIndexEntries, toPokemonDetail, toTypeMemberNames, typeUrl } from '../api/pokeapi.js';
import { useFetch } from './useFetch.js';

// Each hook gives useFetch a transform that keeps only what the app uses from PokéAPI's
// answer. It runs once per URL, and only its result is cached (see fetchJson.js).

const NO_ENTRIES = []; // the same empty list on every render while the index loads

// The name index: [{ id, name }] for all 1,025 Pokémon. One request for the whole session.
export function usePokemonIndex() {
  const { data, status, error, retry } = useFetch(INDEX_URL, toIndexEntries);
  return { entries: data ?? NO_ENTRIES, status, error, retry };
}

// One Pokémon's details by name (or id). Pass null to load nothing.
export function usePokemon(name) {
  const { data, status, error, retry } = useFetch(name ? pokemonUrl(name) : null, toPokemonDetail);
  return { pokemon: data, status, error, retry };
}

// The names as a Set: instant lookups while filtering the 1,025 entries.
const toTypeMemberSet = (json) => new Set(toTypeMemberNames(json));

// The names of every Pokémon of one type. Pass '' or null for no type: then `names` is null
// and nothing is loaded.
export function usePokemonNamesOfType(type) {
  const { data, status, error, retry } = useFetch(type ? typeUrl(type) : null, toTypeMemberSet);
  return { names: data, status, error, retry };
}
