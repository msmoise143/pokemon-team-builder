// The highest possible base stat, used as 100% for the stat bars.
export const MAX_BASE_STAT = 255;

// The six base stats in display order: the key in PokemonDetail.stats,
// the short label shown on the bar, and the full name for screen readers and tables.
export const STATS = [
  { key: 'hp', shortLabel: 'HP', label: 'HP' },
  { key: 'attack', shortLabel: 'ATK', label: 'Attack' },
  { key: 'defense', shortLabel: 'DEF', label: 'Defense' },
  { key: 'specialAttack', shortLabel: 'SPA', label: 'Special Attack' },
  { key: 'specialDefense', shortLabel: 'SPD', label: 'Special Defense' },
  { key: 'speed', shortLabel: 'SPE', label: 'Speed' },
];

// The design's colour bands for a stat bar: 90+ is high, 60–89 mid, under 60 low.
export function statTier(value) {
  if (value >= 90) return 'high';
  if (value >= 60) return 'mid';
  return 'low';
}
