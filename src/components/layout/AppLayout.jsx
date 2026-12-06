import { Box, Button, Container, Typography } from '@mui/material';
import { Suspense, useEffect, useEffectEvent, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router';
import { colors, pixelOutline, visuallyHidden } from '../../theme/theme.js';
import AppFooter from './AppFooter.jsx';
import AppHeader from './AppHeader.jsx';
import PageErrorBoundary from './PageErrorBoundary.jsx';

// The frame shared by every page. <Outlet /> is where the current page renders.
export default function AppLayout() {
  // When a new page opens (only the path counts: ?q= or ?page= on the same page doesn't):
  // - Scroll to the top (a single-page app would otherwise keep the old scroll position).
  //   Not on Back/Forward ("POP"), where the browser restores the position.
  // - Move keyboard focus to <main>. The link that was just clicked disappears with the old
  //   page, so focus would otherwise fall back to <body>, and the next Tab would start from
  //   wherever the browser decides. Now Tab continues into the new page's content, and screen
  //   readers start reading there, as they would after a normal page load.
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const mainRef = useRef(null);
  const lastPathname = useRef(pathname); // not on the first page load: nothing has moved yet
  // An effect event reads the latest navigation type without re-running the effect
  // when only the type changes (it does, e.g., while typing a search).
  const onNewPage = useEffectEvent(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  });
  useEffect(() => {
    if (pathname === lastPathname.current) return;
    lastPathname.current = pathname;
    onNewPage();
  }, [pathname]);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* The first thing Tab reaches: hidden above the screen until it has focus. */}
      <Button
        variant="outlined"
        href="#main-content"
        // Move focus without changing the URL: following "#main-content" adds a history entry
        // that loses the page's navigation state, so "Back to Pokédex" forgot the search.
        onClick={(event) => {
          event.preventDefault();
          mainRef.current?.focus();
        }}
        sx={{
          position: 'absolute',
          top: 8,
          left: 8,
          zIndex: 'tooltip', // above the sticky header
          // Never wider than the screen, even while hidden above it (it would make the page
          // scroll sideways on a 320 px screen): long enough text wraps instead.
          maxWidth: 'calc(100vw - 16px)',
          whiteSpace: 'normal',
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
          ref={mainRef}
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
          {/* Pages are loaded on demand (App.jsx). Until a page's file arrives (usually a
              moment), screen readers hear "Loading page…"; the header and footer stay. If the
              file can't be loaded, PageErrorBoundary shows an error with Retry instead. */}
          <PageErrorBoundary pathname={pathname}>
            <Suspense
              fallback={
                <Typography role="status" sx={visuallyHidden}>
                  Loading page…
                </Typography>
              }
            >
              <Outlet />
            </Suspense>
          </PageErrorBoundary>
        </Container>
      </Box>

      <AppFooter />
    </Box>
  );
}
