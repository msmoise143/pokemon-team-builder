import typeChart from './typeChart.json';

// The 18 battle types, in the games' order (the order of the bundled chart).
// Used by the type filter (to list and check ?type=) and by the team summary.
export const TYPES = Object.keys(typeChart);

// true for "fire", false for anything else someone could type into ?type=.
export const isType = (value) => TYPES.includes(value);
