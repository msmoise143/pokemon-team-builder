import typeChart from '../data/typeChart.json';
import { STATS } from './stats.js';

// The team summary's numbers, worked out from the members and the bundled type chart.
// Pure functions: the same members always give the same result, nothing is fetched or
// stored, so the summary is simply recalculated whenever the team changes (plan.md §5).

// The 18 battle types, in the chart's (the games') order.
export const TYPES = Object.keys(typeChart);

// How many members have each type: { fire: 1, flying: 2, water: 1 } (keys in A–Z order).
export function getTypeCounts(members) {
  const counts = {};
  for (const member of members) {
    for (const type of member.types) {
      counts[type] = (counts[type] ?? 0) + 1;
    }
  }
  return Object.fromEntries(Object.entries(counts).sort(([a], [b]) => a.localeCompare(b)));
}

// Types that two or more members have, A–Z.
export function getSharedTypes(members) {
  return Object.entries(getTypeCounts(members))
    .filter(([, count]) => count >= 2)
    .map(([type]) => type);
}

// Each base stat added up across the team: { hp: 173, attack: 209, ... }.
export function getStatTotals(members) {
  return Object.fromEntries(
    STATS.map(({ key }) => [key, members.reduce((sum, member) => sum + member.stats[key], 0)]),
  );
}

// How much damage an attack of one type does to a Pokémon with these types. With two
// types the values MULTIPLY: Rock → Fire/Flying is 2 × 2 = 4, Ground → Fire/Flying is 2 × 0 = 0.
// The chart leaves out 1×, so a missing value means 1.
export function getDefensiveMultiplier(attackType, defenderTypes) {
  return defenderTypes.reduce((product, defenderType) => product * (typeChart[attackType][defenderType] ?? 1), 1);
}

// Attacking types the team should worry about: the ones that hit at least two members
// super-effectively (more than 1×) AND more members than resist them (less than 1×,
// immunities included). Most-dangerous first, then A–Z.
export function getWeaknesses(members) {
  return TYPES.map((type) => {
    const multipliers = members.map((member) => getDefensiveMultiplier(type, member.types));
    return {
      type,
      weakCount: multipliers.filter((multiplier) => multiplier > 1).length,
      resistCount: multipliers.filter((multiplier) => multiplier < 1).length,
    };
  })
    .filter(({ weakCount, resistCount }) => weakCount >= 2 && weakCount > resistCount)
    .sort((a, b) => b.weakCount - a.weakCount || a.type.localeCompare(b.type));
}

// Defending types the team can hit super-effectively: every type that at least one of the
// members' own types does 2× damage to. (A simple guide: real movesets can differ.) A–Z.
export function getCoverage(members) {
  const ownTypes = new Set(members.flatMap((member) => member.types));
  return TYPES.filter((defender) => [...ownTypes].some((attacker) => typeChart[attacker][defender] === 2)).sort();
}

// Everything the TeamSummary panel shows, in one object (the shape in plan.md §5).
export function buildTeamSummary(members) {
  const statTotals = getStatTotals(members);
  return {
    memberCount: members.length,
    typeCounts: getTypeCounts(members),
    sharedTypes: getSharedTypes(members),
    statTotals,
    baseStatTotal: Object.values(statTotals).reduce((sum, value) => sum + value, 0),
    weaknesses: getWeaknesses(members),
    coverage: getCoverage(members),
  };
}
