import { useMemo } from 'react';
import { useLocalStorageReducer } from '../hooks/useLocalStorageReducer.js';
import { isValidTeam } from '../utils/validation.js';
import { TeamContext } from './TeamContext.js';
import {
  ADD_MEMBER,
  CLEAR_TEAM,
  MAX_TEAM_SIZE,
  REMOVE_MEMBER,
  RENAME_TEAM,
  SET_NICKNAME,
  TEAM_STORAGE_KEY,
  initialTeam,
  teamReducer,
  toTeamMember,
} from './teamReducer.js';

// Holds the one team for the whole app (saved in localStorage) and offers it, plus
// one function per action, to every component inside it. Read it with useTeam().
export default function TeamProvider({ children }) {
  const [team, dispatch] = useLocalStorageReducer(TEAM_STORAGE_KEY, teamReducer, initialTeam, isValidTeam);

  // useMemo: the value object is only rebuilt when the team changes. Every component that
  // uses the context re-renders when this object changes, so it shouldn't change needlessly.
  const value = useMemo(
    () => ({
      team,
      isFull: team.members.length >= MAX_TEAM_SIZE,
      isInTeam: (id) => team.members.some((member) => member.id === id),
      addMember: (pokemon) => dispatch({ type: ADD_MEMBER, member: toTeamMember(pokemon) }),
      removeMember: (id) => dispatch({ type: REMOVE_MEMBER, id }),
      setNickname: (id, nickname) => dispatch({ type: SET_NICKNAME, id, nickname }),
      renameTeam: (name) => dispatch({ type: RENAME_TEAM, name }),
      clearTeam: () => dispatch({ type: CLEAR_TEAM }),
    }),
    [team, dispatch],
  );

  // React 19: a context object can be used directly as its provider.
  return <TeamContext value={value}>{children}</TeamContext>;
}
