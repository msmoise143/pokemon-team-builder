import { Alert, Box } from '@mui/material';
import { colors, pixelOutline } from '../../theme/theme.js';
import { MAX_TEAM_SIZE } from '../../context/teamReducer.js';

// "Pokédex · team is full" in states.png: explains why every Add button is disabled.
// role="status": announced politely when it appears (when the 6th Pokémon is added).
export default function TeamFullNotice() {
  return (
    <Alert
      severity="info"
      role="status"
      icon={
        <Box
          component="span"
          aria-hidden="true" // decoration: the text says it all
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 28,
            height: 28,
            bgcolor: colors.cobalt,
            color: colors.cream,
            fontWeight: 700,
            boxShadow: pixelOutline(undefined, 2),
          }}
        >
          i
        </Box>
      }
      sx={{
        alignItems: 'center',
        gap: 1.75,
        px: 2.25,
        bgcolor: colors.highlight,
        color: 'text.primary',
        '& .MuiAlert-icon': { m: 0, p: 0, opacity: 1 },
      }}
    >
      {`Your team is full (${MAX_TEAM_SIZE}/${MAX_TEAM_SIZE}). Remove a member to add another.`}
    </Alert>
  );
}
