// The team's rules, in one pure function: (current team, action) → new team.
// No React, no storage: that makes it easy to test (teamReducer.test.js).
// It NEVER changes the old team. It always returns new objects and arrays, because
// React compares references to decide what to re-render.

export const MAX_TEAM_SIZE = 6;
export const TEAM_STORAGE_KEY = 'pokemon-team-builder:team';
export const initialTeam = { name: 'My Team', members: [] };

// Action types, as constants so a typo is an error instead of a silently ignored action.
export const ADD_MEMBER = 'ADD_MEMBER'; //       { type, member }
export const REMOVE_MEMBER = 'REMOVE_MEMBER'; // { type, id }
export const SET_NICKNAME = 'SET_NICKNAME'; //   { type, id, nickname }
export const RENAME_TEAM = 'RENAME_TEAM'; //     { type, name }
export const CLEAR_TEAM = 'CLEAR_TEAM'; //       { type }

// A team member is a small snapshot of a PokemonDetail (plan.md §5), plus a nickname.
// It's stored, so the team page and its summary work without fetching six Pokémon again.
// Arrays and objects are copied, so the member never shares data with the fetched Pokémon.
export function toTeamMember(pokemon) {
  return {
    id: pokemon.id,
    name: pokemon.name,
    displayName: pokemon.displayName,
    nickname: '',
    types: [...pokemon.types],
    sprite: pokemon.sprite,
    stats: { ...pokemon.stats },
  };
}

export function teamReducer(state, action) {
  switch (action.type) {
    case ADD_MEMBER: {
      // The two team rules are enforced HERE, so no button or page can break them.
      const alreadyInTeam = state.members.some((member) => member.id === action.member.id);
      if (alreadyInTeam || state.members.length >= MAX_TEAM_SIZE) {
        return state; // nothing changes: the same object tells React not to re-render
      }
      return { ...state, members: [...state.members, action.member] };
    }

    case REMOVE_MEMBER:
      return { ...state, members: state.members.filter((member) => member.id !== action.id) };

    case SET_NICKNAME:
      return {
        ...state,
        members: state.members.map((member) =>
          member.id === action.id ? { ...member, nickname: action.nickname.trim() } : member,
        ),
      };

    case RENAME_TEAM:
      return { ...state, name: action.name.trim() };

    case CLEAR_TEAM:
      return { ...state, members: [] }; // the team keeps its name

    default:
      return state; // unknown actions change nothing
  }
}
