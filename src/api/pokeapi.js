import { formatName } from '../utils/format.js';

// ---- URLs ---------------------------------------------------------------

export const BASE_URL = 'https://pokeapi.co/api/v2';

// Every Pokémon's name and URL in one small response (checked: the large limit isn't capped).
export const INDEX_URL = `${BASE_URL}/pokemon?limit=100000`;

// Lower-cased so "Pikachu" and "pikachu" share one cache entry, and encoded so
// odd input from the address bar (spaces, slashes) can't break the URL.
export const pokemonUrl = (name) => `${BASE_URL}/pokemon/${encodeURIComponent(name.toLowerCase())}`;

export const typeUrl = (type) => `${BASE_URL}/type/${encodeURIComponent(type)}`;

// "https://pokeapi.co/api/v2/pokemon/25/" → 25 (null if the URL has no id at the end)
export function parseIdFromUrl(url) {
  const match = url.match(/\/(\d+)\/?$/);
  return match ? Number(match[1]) : null;
}

// ---- Transforms: raw PokéAPI JSON → the shapes in plan.md §5 -------------

// Default forms have ids 1–1025; alternate forms (Megas, regional forms…) start at 10001.
const FIRST_ALTERNATE_FORM_ID = 10000;

// The index response → [{ id, name }], default forms only.
export function toIndexEntries(json) {
  return json.results
    .map(({ name, url }) => ({ id: parseIdFromUrl(url), name }))
    .filter(({ id }) => id !== null && id < FIRST_ALTERNATE_FORM_ID);
}

// A /type/{name} response → the names of its Pokémon, default forms only (as in the index).
// e.g. /type/fire lists 109 Pokémon, 81 of them default forms.
export function toTypeMemberNames(json) {
  return json.pokemon
    .map(({ pokemon }) => ({ id: parseIdFromUrl(pokemon.url), name: pokemon.name }))
    .filter(({ id }) => id !== null && id < FIRST_ALTERNATE_FORM_ID)
    .map(({ name }) => name);
}

// PokéAPI's stat names → our camelCase keys.
const STAT_KEYS = {
  hp: 'hp',
  attack: 'attack',
  defense: 'defense',
  'special-attack': 'specialAttack',
  'special-defense': 'specialDefense',
  speed: 'speed',
};

// Sorts by the API's "slot" number. Copies first: the JSON lives in the shared cache,
// so changing it in place would change it for every other component too.
const bySlot = (items) => [...items].sort((a, b) => a.slot - b.slot);

// One /pokemon/{name} response → a PokemonDetail.
export function toPokemonDetail(json) {
  const artwork = json.sprites.other?.['official-artwork'] ?? {};

  const stats = {};
  for (const { stat, base_stat: value } of json.stats) {
    const key = STAT_KEYS[stat.name];
    if (key) {
      stats[key] = value;
    }
  }

  return {
    id: json.id,
    name: json.name,
    displayName: formatName(json.name),
    types: bySlot(json.types).map(({ type }) => type.name),
    // The small sprite, or the artwork if there's none, or null (the UI shows a placeholder).
    sprite: json.sprites.front_default ?? artwork.front_default ?? null,
    artwork: {
      normal: artwork.front_default ?? null,
      shiny: artwork.front_shiny ?? null,
    },
    abilities: bySlot(json.abilities).map(({ ability, is_hidden: isHidden }) => ({
      name: ability.name,
      displayName: formatName(ability.name),
      isHidden,
    })),
    heightM: json.height / 10, // decimetres → metres
    weightKg: json.weight / 10, // hectograms → kilograms
    stats,
    baseStatTotal: Object.values(stats).reduce((sum, value) => sum + value, 0),
  };
}
