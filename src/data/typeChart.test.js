import { describe, expect, it } from 'vitest';
import { typeColors } from '../theme/typeColors.js';
import typeChart from './typeChart.json';

// The 18 battle types (the same list the type colours use).
const TYPES = Object.keys(typeColors);

// typeChart[attacker][defender], where a missing entry means 1× (normal damage).
const multiplier = (attacker, defender) => typeChart[attacker][defender] ?? 1;

describe('typeChart.json', () => {
  it('has a row for each of the 18 attacking types', () => {
    expect(Object.keys(typeChart).sort()).toEqual([...TYPES].sort());
  });

  it('only names real defending types', () => {
    for (const row of Object.values(typeChart)) {
      for (const defender of Object.keys(row)) {
        expect(TYPES).toContain(defender);
      }
    }
  });

  it('only stores 2, 0.5 and 0 (1× is left out)', () => {
    const values = Object.values(typeChart).flatMap((row) => Object.values(row));
    expect(new Set(values)).toEqual(new Set([2, 0.5, 0]));
  });

  it('has the official numbers of matchups (since Gen 6): 51 × 2, 61 × ½ and 8 × 0', () => {
    const values = Object.values(typeChart).flatMap((row) => Object.values(row));
    expect(values.filter((value) => value === 2)).toHaveLength(51);
    expect(values.filter((value) => value === 0.5)).toHaveLength(61);
    expect(values.filter((value) => value === 0)).toHaveLength(8);
  });

  // The spot checks from roadmap step 3.11.
  it.each([
    ['electric', 'ground', 0],
    ['fire', 'grass', 2],
    ['water', 'fire', 2],
    ['normal', 'ghost', 0],
    ['dragon', 'fairy', 0],
    ['fighting', 'ghost', 0],
    ['fire', 'water', 0.5],
    ['normal', 'normal', 1],
  ])('%s → %s is %s×', (attacker, defender, expected) => {
    expect(multiplier(attacker, defender)).toBe(expected);
  });
});
