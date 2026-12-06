import { Box, Button, Typography } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router';
import Panel from '../components/layout/Panel.jsx';
import { colors } from '../theme/theme.js';

export default function NotFoundPage() {
  // The address the user tried to open, e.g. "/pokemn".
  const { pathname } = useLocation();

  return (
    <>
      <title>Page not found · Pokémon Team Builder</title>
      <Panel title="Page not found" titleComponent="h1">
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            px: { xs: 2, sm: 3.5 },
            pt: 5,
            pb: 5.5,
            textAlign: 'center',
          }}
        >
          {/* Decoration only: the h1 already says it, so screen readers skip this. */}
          <Typography
            aria-hidden="true"
            sx={{ fontSize: '8rem', lineHeight: 1, fontWeight: 700, letterSpacing: '8px', textShadow: `8px 8px 0 ${colors.line}` }}
          >
            404
          </Typography>

          <Typography sx={{ fontSize: '2rem', lineHeight: 1.125, maxWidth: 640, overflowWrap: 'anywhere' }}>
            {`A wild 404 appeared! There is no page at "${pathname}".`}
          </Typography>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 2.5, pt: 1 }}>
            <Button variant="contained" component={RouterLink} to="/">
              Go to Pokédex
            </Button>
            <Button variant="outlined" component={RouterLink} to="/team">
              View team
            </Button>
          </Box>
        </Box>
      </Panel>
    </>
  );
}
