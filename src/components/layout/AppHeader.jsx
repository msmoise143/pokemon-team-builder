import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import { Link as RouterLink, NavLink, useMatch } from 'react-router';
import { buttonFace, buttonFaces, colors, scanlines } from '../../theme/theme.js';

// Nav buttons: cream, and yellow for the section you're in (the "active" class).
const navButtonSx = {
  px: { xs: 1.25, sm: 2 },
  textTransform: 'uppercase', // as in the design; the text itself stays "Pokédex" for screen readers
  '&.active': buttonFace(buttonFaces.yellow),
};

export default function AppHeader() {
  // The detail page belongs to the Pokédex section, so its button stays highlighted there too.
  // aria-current="page" is still only set by NavLink on the exact page you're on.
  const onDetailPage = useMatch('/pokemon/:name') !== null;

  return (
    <AppBar
      position="sticky"
      color="transparent"
      sx={{
        bgcolor: colors.ink,
        color: colors.cream,
        backgroundImage: scanlines(0.05),
        borderBottom: `4px solid ${colors.inkDark}`,
        boxShadow: 'none', // no pixel outline around the bar itself
        // On ink, an ink outline or focus ring would be invisible: recolour them for everything inside.
        '--pixel-outline': colors.inkDark,
        '--focus-ring': colors.cream,
      }}
    >
      <Toolbar
        disableGutters
        sx={{ minHeight: { xs: 64, sm: 68 }, px: { xs: 1.25, sm: 3 }, gap: 2, justifyContent: 'space-between' }}
      >
        {/* variant decides how it looks (h1 style), component decides what it is (a link, not a heading). */}
        <Typography
          variant="h1"
          component={RouterLink}
          to="/"
          sx={{
            // Measured on the design: brand (342 px) + full nav with team count and dark-mode
            // button (372 px) + padding ≈ 780 px, so the brand shows from 800 px.
            // (The tablet design at 820 px has it; phones and small tablets don't.)
            display: 'none',
            '@media (min-width: 800px)': { display: 'block' },
            color: 'inherit',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            textShadow: `2px 2px 0 ${colors.navy}`,
          }}
        >
          Pokémon Team Builder
        </Typography>

        <Box
          component="nav"
          aria-label="Main"
          sx={{ display: 'flex', gap: { xs: 1.25, sm: 1.5 } }}
        >
          <Button
            variant="outlined"
            component={NavLink}
            to="/"
            end
            className={onDetailPage ? 'active' : undefined}
            sx={navButtonSx}
          >
            Pokédex
          </Button>
          <Button variant="outlined" component={NavLink} to="/team" sx={navButtonSx}>
            Team
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
