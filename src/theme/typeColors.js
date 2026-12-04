import { getContrastRatio } from '@mui/material/styles';
import { colors } from './theme.js';

// Background colour for each of the 18 Pokémon types (plan.md §7).
// The text colour on top of them is worked out from contrast (typeTextColor below), not stored.
export const typeColors = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#F7D02C',
  grass: '#7AC74C',
  ice: '#96D9D6',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#E2BF65',
  flying: '#A98FF3',
  psychic: '#F95587',
  bug: '#A6B91A',
  rock: '#B6A136',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#B7B7CE',
  fairy: '#D685AD',
};

// A type's background colour, with a neutral fallback for a type we don't know.
export const typeColor = (type) => typeColors[type] ?? colors.inkMuted;

// Ink or cream text, whichever contrasts more with the type's colour (the design's rule).
// Checked for all 18 types: the lowest is psychic at 4.8 : 1, so every type passes WCAG AA (4.5 : 1).
export function typeTextColor(type) {
  const background = typeColor(type);
  return getContrastRatio(background, colors.ink) >= getContrastRatio(background, colors.cream)
    ? colors.ink
    : colors.cream;
}
