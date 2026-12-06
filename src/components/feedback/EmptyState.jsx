import { Box, Paper, Typography } from '@mui/material';
import { colors } from '../../theme/theme.js';

// "Nothing here" panels from states.png: an icon, a title, an optional message and an
// optional action (usually a button). Used for searches with no results, unknown Pokémon
// and the empty team.
// titleComponent: the heading level that fits the page. titleSize: 'large' (32 px) or 'small' (16 px).
export default function EmptyState({ icon, title, message, action, titleComponent = 'h2', titleSize = 'large' }) {
  return (
    <Paper
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2.25,
        px: 3,
        py: 4,
        textAlign: 'center',
      }}
    >
      {icon && (
        // Decoration: the title says what happened.
        <Box aria-hidden="true" sx={{ display: 'flex', color: colors.textMuted }}>
          {icon}
        </Box>
      )}
      <Typography
        component={titleComponent}
        sx={{
          fontWeight: 700,
          overflowWrap: 'anywhere', // a long search term wraps instead of widening the page
          ...(titleSize === 'large' ? { fontSize: '2rem', lineHeight: 1.125 } : { fontSize: '1rem', lineHeight: 1.25 }),
        }}
      >
        {title}
      </Typography>
      {message && <Typography sx={{ maxWidth: 480 }}>{message}</Typography>}
      {action}
    </Paper>
  );
}
