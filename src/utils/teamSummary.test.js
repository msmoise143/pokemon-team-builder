import { describe, expect, it } from 'vitest';
import {
  buildTeamSummary,
  getCoverage,
  getDefensiveMultiplier,
  getSharedTypes,
  getTypeCounts,
  getWeaknesses,
} from './teamSummary.js';

const charizard = {
  id: 6,
  name: 'charizard',
  displayName: 'Charizard',
  nickname: 'Blaze',
  types: ['fire', 'flying'],
  sprite: null,
  stats: { hp: 78, attack: 84, defense: 78, specialAttack: 109, specialDefense: 85, speed: 100 },
};

const gyarados = {
  id: 130,
  name: 'gyarados',
  displayName: 'Gyarados',
  nickname: '',
  types: ['water', 'flying'],
  sprite: null,
  stats: { hp: 95, attack: 125, defense: 79, specialAttack: 60, specialDefense: 100, speed: 81 },
};

// A member that only matters for its types.
let nextId = 1000;
const withTypes = (...types) => ({
  ...charizard,
  id: nextId++,
  types,
  stats: { hp: 1, attack: 1, defense: 1, specialAttack: 1, specialDefense: 1, speed: 1 },
});

describe('buildTeamSummary', () => {
  it('gives exactly the plan.md §5 example for Charizard + Gyarados', () => {
    expect(buildTeamSummary([charizard, gyarados])).toEqual({
      memberCount: 2,
      typeCounts: { fire: 1, flying: 2, water: 1 },
      sharedTypes: ['flying'],
      statTotals: { hp: 173, attack: 209, defense: 157, specialAttack: 169, specialDefense: 185, speed: 181 },
      baseStatTotal: 1074,
      weaknesses: [
        { type: 'electric', weakCount: 2, resistCount: 0 },
        { type: 'rock', weakCount: 2, resistCount: 0 },
      ],
      coverage: ['bug', 'fighting', 'fire', 'grass', 'ground', 'ice', 'rock', 'steel'],
    });
  });

  it('gives an empty summary for an empty team', () => {
    expect(buildTeamSummary([])).toEqual({
      memberCount: 0,
      typeCounts: {},
      sharedTypes: [],
      statTotals: { hp: 0, attack: 0, defense: 0, specialAttack: 0, specialDefense: 0, speed: 0 },
      baseStatTotal: 0,
      weaknesses: [],
      coverage: [],
    });
  });
});

describe('getDefensiveMultiplier', () => {
  it.each([
    ['rock', ['fire', 'flying'], 4, 'both types are weak to it'],
    ['normal', ['ghost', 'poison'], 0, 'Gengar: Ghost is immune'],
    ['ground', ['fire', 'flying'], 0, 'an immunity wins over a weakness'],
    ['water', ['fire', 'flying'], 2, '2 × 1'],
    ['ice', ['water', 'flying'], 1, 'a weakness and a resistance cancel out'],
    ['grass', ['fire', 'flying'], 0.25, 'both types resist it'],
    ['normal', ['normal'], 1, 'a single type, normal damage'],
  ])('%s → %j is %s× (%s)', (attack, defender, expected) => {
    expect(getDefensiveMultiplier(attack, defender)).toBe(expected);
  });
});

describe('getTypeCounts and getSharedTypes', () => {
  it('counts each type once per member', () => {
    expect(getTypeCounts([charizard, gyarados, withTypes('fire')])).toEqual({ fire: 2, flying: 2, water: 1 });
  });

  it('shares only types that two or more members have, A–Z', () => {
    expect(getSharedTypes([charizard, gyarados, withTypes('fire')])).toEqual(['fire', 'flying']);
    expect(getSharedTypes([charizard])).toEqual([]);
  });
});

describe('getWeaknesses', () => {
  it('sorts by how many members are weak, then A–Z', () => {
    // Fire hits all three; Bug, Flying, Ice and Poison hit the two Grass members.
    const team = [withTypes('grass'), withTypes('grass'), withTypes('ice')];
    expect(getWeaknesses(team).map(({ type }) => type)).toEqual(['fire', 'bug', 'flying', 'ice', 'poison']);
  });

  it('leaves out types that as many members resist as are weak to', () => {
    // Grass, Electric, Fire and Ice each hit one pair 2× but the other pair resists them.
    const team = [withTypes('water'), withTypes('water'), withTypes('grass'), withTypes('grass')];
    expect(getWeaknesses(team).map(({ type }) => type)).toEqual(['bug', 'flying', 'poison']);
  });

  it('counts an immunity as a resistance', () => {
    // Ground: 2× against both Electric members, 0× against the Flying one.
    const team = [withTypes('electric'), withTypes('electric'), withTypes('flying')];
    expect(getWeaknesses(team).find(({ type }) => type === 'ground')).toEqual({
      type: 'ground',
      weakCount: 2,
      resistCount: 1,
    });
  });

  it('needs at least two weak members', () => {
    expect(getWeaknesses([charizard])).toEqual([]);
  });
});

describe('getCoverage', () => {
  it('lists every type that one of the team types hits for 2×, A–Z, without repeats', () => {
    // Fire and Flying both hit Grass and Bug: each is listed once.
    expect(getCoverage([charizard])).toEqual(['bug', 'fighting', 'grass', 'ice', 'steel']);
  });

  it('is empty for a Normal-only team (Normal hits nothing for 2×)', () => {
    expect(getCoverage([withTypes('normal')])).toEqual([]);
  });
});
