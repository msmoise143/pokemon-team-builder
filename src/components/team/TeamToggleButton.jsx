import { Button } from '@mui/material';
import { MAX_TEAM_SIZE } from '../../context/teamReducer.js';
import { useTeam } from '../../hooks/useTeam.js';

// Add / Remove / Team full for one Pokémon (the Buttons column in states.png).
// - In the team:  cream "Remove"
// - Team is full: disabled "Team full"
// - Otherwise:    red "Add to team"
// onChange(message) is called after a change, e.g. "Charizard added to your team (3/6)".
// `short` uses one-word labels for the narrow phone cards ("Add", "Remove", "Full").
// Other props (sx, fullWidth…) go to the Button.
//
// Accessible names start with the visible words (WCAG 2.5.3 "Label in Name"), so voice
// control users can say what they see: "Add to team: Charizard", "Remove Charizard from team".
export default function TeamToggleButton({ pokemon, onChange, short = false, ...buttonProps }) {
  const { team, isFull, isInTeam, addMember, removeMember } = useTeam();
  const name = pokemon.displayName;
  const count = team.members.length;

  if (isInTeam(pokemon.id)) {
    return (
      <Button
        variant="outlined"
        aria-label={`Remove ${name} from team`}
        onClick={() => {
          removeMember(pokemon.id);
          onChange?.(`${name} removed from your team (${count - 1}/${MAX_TEAM_SIZE})`);
        }}
        {...buttonProps}
      >
        Remove
      </Button>
    );
  }

  if (isFull) {
    return (
      <Button variant="contained" disabled aria-label={`Team full, can't add ${name}`} {...buttonProps}>
        {short ? 'Full' : 'Team full'}
      </Button>
    );
  }

  return (
    <Button
      variant="contained"
      aria-label={`${short ? 'Add' : 'Add to team'}: ${name}`}
      onClick={() => {
        addMember(pokemon);
        onChange?.(`${name} added to your team (${count + 1}/${MAX_TEAM_SIZE})`);
      }}
      {...buttonProps}
    >
      {short ? 'Add' : 'Add to team'}
    </Button>
  );
}
