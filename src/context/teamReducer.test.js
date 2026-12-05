import { describe, expect, it } from 'vitest';
import {
  ADD_MEMBER,
  CLEAR_TEAM,
  MAX_TEAM_SIZE,
  REMOVE_MEMBER,
  RENAME_TEAM,
  SET_NICKNAME,
  initialTeam,
  teamReducer,
  toTeamMember,
} from './teamReducer.js';

// A small team member for the tests (only the fields the reducer cares about matter).
const member = (id, name = `pokemon-${id}`) => ({
  id,
  name,
  displayName: name,
  nickname: '',
  types: ['normal'],
  sprite: null,
  stats: { hp: 50, attack: 50, defense: 50, specialAttack: 50, specialDefense: 50, speed: 50 },
});

const teamOf = (...ids) => ({ name: 'Test Team', members: ids.map((id) => member(id)) });

// Makes an object and everything inside it read-only. Our files are ES modules, which run in
// strict mode, so ANY attempt to change a frozen object throws an error.
function deepFreeze(value) {
  Object.values(value).forEach((inner) => {
    if (inner && typeof inner === 'object') deepFreeze(inner);
  });
  return Object.freeze(value);
}

describe('ADD_MEMBER', () => {
  it('adds a member to the end of the team', () => {
    const next = teamReducer(teamOf(1), { type: ADD_MEMBER, member: member(2) });
    expect(next.members.map((m) => m.id)).toEqual([1, 2]);
  });

  it('ignores a Pokémon that is already in the team', () => {
    const state = teamOf(1, 2);
    expect(teamReducer(state, { type: ADD_MEMBER, member: member(2) })).toBe(state);
  });

  it(`ignores a 7th member (the limit is ${MAX_TEAM_SIZE})`, () => {
    const full = teamOf(1, 2, 3, 4, 5, 6);
    const next = teamReducer(full, { type: ADD_MEMBER, member: member(7) });
    expect(next).toBe(full);
    expect(next.members).toHaveLength(6);
  });
});

describe('REMOVE_MEMBER', () => {
  it('removes the member with that id and keeps the order of the rest', () => {
    const next = teamReducer(teamOf(1, 2, 3), { type: REMOVE_MEMBER, id: 2 });
    expect(next.members.map((m) => m.id)).toEqual([1, 3]);
  });
});

describe('SET_NICKNAME', () => {
  it('sets a trimmed nickname on that member only', () => {
    const state = teamOf(1, 2);
    const next = teamReducer(state, { type: SET_NICKNAME, id: 1, nickname: '  Blaze  ' });
    expect(next.members[0].nickname).toBe('Blaze');
    expect(next.members[1]).toBe(state.members[1]); // untouched members are reused as they are
  });

  it('accepts an empty nickname (the species name is shown instead)', () => {
    const state = teamReducer(teamOf(1), { type: SET_NICKNAME, id: 1, nickname: 'Blaze' });
    const next = teamReducer(state, { type: SET_NICKNAME, id: 1, nickname: '   ' });
    expect(next.members[0].nickname).toBe('');
  });
});

describe('RENAME_TEAM', () => {
  it('sets a trimmed team name and keeps the members', () => {
    const state = teamOf(1);
    const next = teamReducer(state, { type: RENAME_TEAM, name: '  Kanto Classics ' });
    expect(next.name).toBe('Kanto Classics');
    expect(next.members).toBe(state.members);
  });
});

describe('CLEAR_TEAM', () => {
  it('removes every member but keeps the team name', () => {
    const next = teamReducer(teamOf(1, 2, 3), { type: CLEAR_TEAM });
    expect(next).toEqual({ name: 'Test Team', members: [] });
  });
});

describe('unknown actions', () => {
  it('return the same state', () => {
    const state = teamOf(1);
    expect(teamReducer(state, { type: 'NOT_AN_ACTION' })).toBe(state);
  });
});

describe('immutability', () => {
  // Every action that changes something, run on a frozen team.
  const changes = [
    ['ADD_MEMBER', { type: ADD_MEMBER, member: member(9) }],
    ['REMOVE_MEMBER', { type: REMOVE_MEMBER, id: 1 }],
    ['SET_NICKNAME', { type: SET_NICKNAME, id: 1, nickname: 'Blaze' }],
    ['RENAME_TEAM', { type: RENAME_TEAM, name: 'Kanto Classics' }],
    ['CLEAR_TEAM', { type: CLEAR_TEAM }],
  ];

  it.each(changes)('%s never changes the old state and returns a new object', (_, action) => {
    const state = deepFreeze(teamOf(1, 2));
    const snapshot = JSON.stringify(state);

    const next = teamReducer(state, action); // would throw if it tried to mutate

    expect(next).not.toBe(state);
    expect(JSON.stringify(state)).toBe(snapshot);
  });

  it('starts from an empty team called "My Team"', () => {
    expect(initialTeam).toEqual({ name: 'My Team', members: [] });
  });
});

describe('toTeamMember', () => {
  const charizard = {
    id: 6,
    name: 'charizard',
    displayName: 'Charizard',
    types: ['fire', 'flying'],
    sprite: 'https://example.com/6.png',
    artwork: { normal: 'a.png', shiny: 'b.png' },
    abilities: [],
    heightM: 1.7,
    weightKg: 90.5,
    stats: { hp: 78, attack: 84, defense: 78, specialAttack: 109, specialDefense: 85, speed: 100 },
    baseStatTotal: 534,
  };

  it('keeps only the snapshot fields from plan.md §5, with an empty nickname', () => {
    expect(toTeamMember(charizard)).toEqual({
      id: 6,
      name: 'charizard',
      displayName: 'Charizard',
      nickname: '',
      types: ['fire', 'flying'],
      sprite: 'https://example.com/6.png',
      stats: { hp: 78, attack: 84, defense: 78, specialAttack: 109, specialDefense: 85, speed: 100 },
    });
  });

  it('copies the arrays and objects instead of sharing them', () => {
    const snapshot = toTeamMember(charizard);
    expect(snapshot.types).not.toBe(charizard.types);
    expect(snapshot.stats).not.toBe(charizard.stats);
  });
});
