import { AppBar, Box, Button, Toolbar, Typography } from '@mui/material';
import { Link as RouterLink, NavLink, useMatch } from 'react-router';
import { MAX_TEAM_SIZE } from '../../context/teamReducer.js';
import { useTeam } from '../../hooks/useTeam.js';
import ColorModeButton from './ColorModeButton.jsx';
import { buttonFace, buttonFaces, colors, scanlines, visuallyHidden } from '../../theme/theme.js';

// Below 360 px (small phones, or 400 % zoom) the three header buttons only fit with 24 px text.
const tiny = '@media (max-width: 359.95px)';

// Nav buttons: cream, and yellow for the section you're in (the "active" class).
const navButtonSx = {
  px: { xs: 1.25, sm: 2 },
  textTransform: 'uppercase', // as in the design; the text itself stays "Pokédex" for screen readers
  '&.active': buttonFace(buttonFaces.yellow),
  [tiny]: { px: 1, fontSize: '1.5rem', lineHeight: 1.1667 },
};

// The "2/6" box inside the Team button: ink with cream text on both the cream and the
// yellow (active) button. A 2 px square is cut from each corner, as in the design.
// (Only straight edges in the clip path: a diagonal one would be blurred by antialiasing.)
const c = 'calc(100% - 2px)';
const countSx = {
  px: 1.25,
  height: 24,
  lineHeight: '24px',
  fontSize: '1rem',
  fontWeight: 700,
  bgcolor: colors.ink,
  color: colors.cream,
  textShadow: 'none',
  clipPath: `polygon(2px 0, ${c} 0, ${c} 2px, 100% 2px, 100% ${c}, ${c} ${c}, ${c} 100%, 2px 100%, 2px ${c}, 0 ${c}, 0 2px, 2px 2px)`,
};

export default function AppHeader() {
  // The detail page belongs to the Pokédex section, so its button stays highlighted there too.
  // aria-current="page" is still only set by NavLink on the exact page you're on.
  const onDetailPage = useMatch('/pokemon/:name') !== null;
  // The header reads the same team as every page, so the count updates the moment
  // a member is added or removed anywhere (testing.md E16).
  const { team } = useTeam();
  const count = team.members.length;

  return (
    <AppBar
      position="sticky"
      color="transparent"
      sx={{
        bgcolor: colors.bar,
        color: colors.cream,
        backgroundImage: scanlines(0.05),
        borderBottom: `4px solid ${colors.barEdge}`,
        boxShadow: 'none', // no pixel outline around the bar itself
        // On ink, an ink outline or focus ring would be invisible: recolour them for everything inside.
        '--pixel-outline': colors.barEdge,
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
            '@media (min-width: 800px)': { display: 'flex' },
            alignItems: 'center',
            minHeight: 52, // as tall as the buttons beside it: a comfortable target to tap
            color: 'inherit',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
            textShadow: `2px 2px 0 ${colors.navy}`,
          }}
        >
          Pokémon Team Builder
        </Typography>

        {/* Below 800 px (no brand): nav on the left, the day/night button on the far right.
            From 800 px: both together on the right, after the brand (as in the design). */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: { xs: 1.25, sm: 1.5 },
            '@media (min-width: 800px)': { flex: 'none' },
            [tiny]: { gap: 1 },
          }}
        >
          <Box
            component="nav"
            aria-label="Main"
            sx={{ display: 'flex', gap: { xs: 1.25, sm: 1.5 }, [tiny]: { gap: 1 } }}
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
            <Button
              variant="outlined"
              component={NavLink}
              to="/team"
              sx={navButtonSx}
            >
              Team
              {/* Seen as "TEAM 2/6", heard as "Team, 2 of 6 members". The name is built from the
                  text (no aria-label), so it contains the visible word "Team" (WCAG 2.5.3). */}
              <Box component="span" aria-hidden="true" sx={countSx}>
                {count}/{MAX_TEAM_SIZE}
              </Box>
              <Box component="span" sx={visuallyHidden}>
                , {count} of {MAX_TEAM_SIZE} members
              </Box>
            </Button>
          </Box>
          {/* Not a link, so outside the navigation landmark. */}
          <ColorModeButton />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
