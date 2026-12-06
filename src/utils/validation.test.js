import { describe, expect, it } from 'vitest';
import { initialTeam } from '../context/teamReducer.js';
import { isValidTeam, validateNickname, validateTeamName } from './validation.js';

const CHARACTERS = "Only letters, numbers, spaces, - and ' are allowed.";

describe('validateTeamName', () => {
  it.each([
    ['', 'Give your team a name.'],
    ['   ', 'Give your team a name.'],
    ['ab', 'Use 3–24 characters.'],
    ['a'.repeat(25), 'Use 3–24 characters.'],
    ['Team<script>', CHARACTERS],
    ['Kanto Classics!', CHARACTERS],
  ])('rejects %j with "%s"', (value, message) => {
    expect(validateTeamName(value)).toBe(message);
  });

  it.each(['Kanto Classics', 'abc', 'a'.repeat(24), "Ash's Team", 'Ash’s Team', 'Équipe Été', 'Team-7', '  Kanto  '])(
    'accepts %j',
    (value) => {
      expect(validateTeamName(value)).toBe('');
    },
  );

  it('counts characters after trimming', () => {
    expect(validateTeamName('  ab  ')).toBe('Use 3–24 characters.');
  });
});

describe('validateNickname', () => {
  it.each(['', '   ', 'Blaze', 'a'.repeat(12), 'Flabébé', 'Mr-Bubbles'])('accepts %j', (value) => {
    expect(validateNickname(value)).toBe('');
  });

  it('rejects 13 characters', () => {
    expect(validateNickname('a'.repeat(13))).toBe('Nicknames can be at most 12 characters.');
  });

  it('rejects other characters', () => {
    expect(validateNickname('Blaze!')).toBe(CHARACTERS);
  });
});

describe('isValidTeam', () => {
  const member = (id) => ({
    id,
    name: `pokemon-${id}`,
    displayName: `Pokemon ${id}`,
    nickname: '',
    types: ['fire'],
    sprite: null,
    stats: { hp: 1, attack: 2, defense: 3, specialAttack: 4, specialDefense: 5, speed: 6 },
  });
  const team = (...members) => ({ name: 'Kanto Classics', members });

  it('accepts the initial team and a normal team', () => {
    expect(isValidTeam(initialTeam)).toBe(true);
    expect(isValidTeam(team(member(6), member(130)))).toBe(true);
  });

  it.each([
    ['null', null],
    ['a string', '{oops'],
    ['an array', []],
    ['no name', { members: [] }],
    ['a name that is not a string', { name: 7, members: [] }],
    ['members that are not an array', { name: 'x', members: {} }],
  ])('rejects %s', (_, value) => {
    expect(isValidTeam(value)).toBe(false);
  });

  it('rejects more than 6 members', () => {
    expect(isValidTeam(team(...[1, 2, 3, 4, 5, 6, 7].map(member)))).toBe(false);
  });

  // The team summary looks every type up in the type chart, so an unknown type crashed it.
  it.each([
    ['a type that does not exist', ['shadow']],
    ['a built-in object key as a type', ['constructor']],
    ['a type that is not a string', [7]],
  ])('rejects a member with %s', (_, types) => {
    expect(isValidTeam(team({ ...member(6), types }))).toBe(false);
  });

  it('rejects the same Pokémon twice', () => {
    expect(isValidTeam(team(member(6), member(6)))).toBe(false);
  });

  it.each([
    ['a missing id', { id: undefined }],
    ['a text id', { id: '6' }],
    ['no types', { types: [] }],
    ['three types', { types: ['a', 'b', 'c'] }],
    ['a missing stat', { stats: { hp: 1 } }],
    ['a missing nickname', { nickname: undefined }],
  ])('rejects a member with %s', (_, broken) => {
    expect(isValidTeam(team({ ...member(6), ...broken }))).toBe(false);
  });
});
