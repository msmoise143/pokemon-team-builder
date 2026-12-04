import { Box, Pagination, Stack, Typography, useMediaQuery } from '@mui/material';
import { useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import ErrorState from '../components/feedback/ErrorState.jsx';
import Panel from '../components/layout/Panel.jsx';
import PokemonGrid from '../components/pokemon/PokemonGrid.jsx';
import { usePokemonIndex } from '../hooks/usePokemon.js';
import { formatNumber } from '../utils/format.js';
import { paginate } from '../utils/search.js';

// Cards per page: 12 fills 4 rows of 3 on desktop and 6 rows of 2 on phones (plan.md §11).
const PAGE_SIZE = 12;

export default function PokedexPage() {
  const { entries, status, retry } = usePokemonIndex();
  const [searchParams, setSearchParams] = useSearchParams();
  const compact = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  // The page number lives in the URL (?page=3), so Back/Forward and bookmarks work.
  // It can be anything someone typed, so paginate() corrects it.
  const { pageItems, page, pageCount, start, end } = paginate(
    entries,
    Number(searchParams.get('page') ?? 1),
    PAGE_SIZE,
  );

  // After the user picks a page: scroll up and move keyboard focus to the results heading,
  // so they aren't left at the bottom of the page. Only for picks, not for the first load.
  const headingRef = useRef(null);
  const focusAfterPageChange = useRef(false);
  useEffect(() => {
    if (focusAfterPageChange.current) {
      focusAfterPageChange.current = false;
      window.scrollTo({ top: 0 });
      headingRef.current?.focus({ preventScroll: true });
    }
  }, [page]);

  function handlePageChange(event, newPage) {
    if (newPage === page) return;
    focusAfterPageChange.current = true;
    // Change only "page" and keep every other parameter (the search adds ?q= in step 2.6).
    setSearchParams((params) => {
      const next = new URLSearchParams(params);
      next.set('page', String(newPage));
      return next;
    });
  }

  return (
    <>
      <title>Pokédex · Pokémon Team Builder</title>
      <Stack spacing={3}>
        <Panel title="Pokédex" titleComponent="h1" aside="Find Pokémon and add them to your team.">
          {/* The search box goes above this line in step 2.6. */}
          <Box sx={{ p: 2.5 }}>
            {status === 'success' ? (
              <Typography
                ref={headingRef}
                tabIndex={-1} // focusable by code (after a page change), not by Tab
                component="h2"
                variant="body2"
                aria-live="polite" // screen readers announce the new range when it changes
                sx={{ color: 'text.secondary' }}
              >
                Showing {formatNumber(start)}–{formatNumber(end)} of {formatNumber(entries.length)} Pokémon
              </Typography>
            ) : (
              <Typography sx={{ color: 'text.secondary' }}>
                {status === 'error' ? 'The Pokédex is unavailable right now.' : 'Loading the Pokédex…'}
              </Typography>
            )}
          </Box>
        </Panel>

        {status === 'loading' && <PokemonGrid loadingCount={PAGE_SIZE} />}
        {status === 'error' && (
          <ErrorState
            message="We couldn't load the Pokédex. Check your connection and try again."
            onRetry={retry}
          />
        )}
        {status === 'success' && <PokemonGrid entries={pageItems} />}

        {status === 'success' && pageCount > 1 && (
          <Pagination
            count={pageCount}
            page={page}
            onChange={handlePageChange}
            siblingCount={compact ? 0 : 1} // fewer page buttons on phones, so one row fits
            sx={{ '& .MuiPagination-ul': { justifyContent: 'center', gap: { xs: 0.5, sm: 1.5 } } }}
          />
        )}
      </Stack>
    </>
  );
}
