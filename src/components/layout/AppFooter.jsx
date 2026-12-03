import { Box, Link, Typography } from '@mui/material';
import { colors } from '../../theme/theme.js';

export default function AppFooter() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: colors.ink,
        color: colors.cream,
        borderTop: `4px solid ${colors.inkDark}`,
        px: 3,
        py: 2.25,
        textAlign: 'center',
        '--focus-ring': colors.cream, // keep the focus ring visible on ink
      }}
    >
      <Typography>
        Data from{' '}
        <Link href="https://pokeapi.co/" color="inherit">
          PokéAPI
        </Link>{' '}
        · Pokémon © Nintendo / Creatures / GAME FREAK
      </Typography>
    </Box>
  );
}
