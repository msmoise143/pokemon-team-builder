import { useContext } from 'react';
import { TeamContext } from '../context/TeamContext.js';

// The team and its actions, from the nearest TeamProvider:
// const { team, isFull, isInTeam, addMember, removeMember, setNickname, renameTeam, clearTeam } = useTeam();
export function useTeam() {
  const context = useContext(TeamContext);
  if (context === null) {
    // A clear message instead of "cannot read properties of null" somewhere later.
    throw new Error('useTeam() must be used inside <TeamProvider>.');
  }
  return context;
}
