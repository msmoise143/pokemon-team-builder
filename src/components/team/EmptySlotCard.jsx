import { Box, Button, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { colors } from '../../theme/theme.js';
import { PixelPlusIcon } from '../icons/PixelIcons.jsx';

// A free place in the team (team-desktop.png): a dashed box with "Slot 3 · empty" and a
// Browse link to the Pokédex. It stretches to the height of the member cards in its row.
export default function EmptySlotCard({ slot }) {
  return (
    <Box
      sx={{
        height: '100%',
        minHeight: { xs: 180, sm: 228 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 1.75,
        p: 2,
        bgcolor: colors.slot,
        border: `3px dashed ${colors.slotEdge}`,
        color: colors.textMuted,
        textAlign: 'center',
      }}
    >
      <PixelPlusIcon aria-hidden="true" sx={{ fontSize: 26 }} />
      <Typography sx={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>
        Slot {slot} · empty
      </Typography>
      {/* "Browse" four times would be ambiguous out of context (e.g. in a list of links). */}
      <Button variant="outlined" component={RouterLink} to="/" aria-label={`Browse the Pokédex for slot ${slot}`}>
        Browse
      </Button>
    </Box>
  );
}
