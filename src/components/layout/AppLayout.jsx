import { Box, Button, Container } from '@mui/material';
import { useEffect, useEffectEvent } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import { colors, pixelOutline } from '../../theme/theme.js';
import AppFooter from './AppFooter.jsx';
import AppHeader from './AppHeader.jsx';

// The frame shared by every page. <Outlet /> is where the current page renders.
export default function AppLayout() {
  // Opening a new page starts at the top (a single-page app would otherwise keep the old
  // scroll position). Not on Back/Forward ("POP"), where the browser restores the position.
  // Only the path counts: changing ?q= or ?page= on the same page doesn't scroll.
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  // An effect event reads the latest navigation type without re-running the effect
  // when only the type changes (it does, e.g., while typing a search).
  const scrollToTopIfNew = useEffectEvent(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0 });
  });
  useEffect(() => {
    scrollToTopIfNew();
  }, [pathname]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* The first thing Tab reaches: hidden above the screen until it has focus. */}
      <Button
        variant="outlined"
        href="#main-content"
        sx={{
          position: 'absolute',
          top: 8,
          left: 8,
          zIndex: 'tooltip', // above the sticky header
          transform: 'translateY(-200%)',
          '&:focus': { transform: 'none' },
        }}
      >
        Skip to main content
      </Button>

      <AppHeader />

      {/* The padding around the column is where the forest and grass show through. */}
      <Box sx={{ flex: 1, px: { xs: 1.25, sm: 3 }, pt: { xs: 2, sm: 5 }, pb: { xs: 2.5, sm: 6 } }}>
        <Container
          component="main"
          id="main-content"
          tabIndex={-1} // lets the skip link move focus here
          maxWidth={false}
          disableGutters
          sx={{
            maxWidth: 960,
            p: { xs: 1.5, sm: 3 },
            bgcolor: colors.column,
            // A 4 px ink outline outside, and a 4 px cream border inside.
            boxShadow: `${pixelOutline(colors.ink, 4)}, inset 0 0 0 4px ${colors.columnInner}`,
            scrollMarginTop: 96, // don't scroll in under the sticky header
            '&:focus': { outline: 'none' }, // <main> isn't interactive, so no focus ring
          }}
        >
          <Outlet />
        </Container>
      </Box>

      <AppFooter />
    </Box>
  );
}
