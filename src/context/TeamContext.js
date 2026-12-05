import { createContext } from 'react';

// The "channel" the team travels through. TeamProvider puts the team in;
// useTeam() takes it out. null means "no TeamProvider above this component".
// (In its own file so the provider's file only exports a component, for fast refresh.)
export const TeamContext = createContext(null);
