import { Box, Button, Pagination, Stack, Typography, useMediaQuery } from '@mui/material';
import { useEffect, useEffectEvent, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import EmptyState from '../components/feedback/EmptyState.jsx';
import ErrorState from '../components/feedback/ErrorState.jsx';
import FeedbackSnackbar from '../components/feedback/FeedbackSnackbar.jsx';
import { PixelSearchIcon } from '../components/icons/PixelIcons.jsx';
import Panel from '../components/layout/Panel.jsx';
import PokemonGrid from '../components/pokemon/PokemonGrid.jsx';
import SearchBar from '../components/pokemon/SearchBar.jsx';
import TeamFullNotice from '../components/team/TeamFullNotice.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { useFeedback } from '../hooks/useFeedback.js';
import { usePokemonIndex } from '../hooks/usePokemon.js';
import { useTeam } from '../hooks/useTeam.js';
import { formatNumber } from '../utils/format.js';
import { isValidSearch, matchesQuery, normalizeQuery, paginate } from '../utils/search.js';

// Cards per page: 12 fills 4 rows of 3 on desktop and 6 rows of 2 on phones (plan.md §11).
const PAGE_SIZE = 12;

export default function PokedexPage() {
  const { entries, status, retry } = usePokemonIndex();
  const { isFull } = useTeam();
  const [feedback, showFeedback] = useFeedback(); // "Charizard added to your team (3/6)"
  const [searchParams, setSearchParams] = useSearchParams();
  const compact = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  // ---- Search ------------------------------------------------------------
  // The URL's ?q= decides what the grid shows (shareable, survives Back).
  // The box keeps its own text while you type; it reaches ?q= after a 300 ms pause.
  //
  // Each edit is stored as a NEW object ({ text }), and the object is what gets debounced.
  // React compares objects by identity, so every edit counts as a change, even when the text
  // ends up the same as before (e.g. clearing, then quickly typing the same search again).
  const urlQuery = searchParams.get('q') ?? '';
  const [searchEdit, setSearchEdit] = useState(() => ({ text: urlQuery }));
  const searchText = searchEdit.text;
  const setSearchText = (text) => setSearchEdit({ text });
  const debouncedEdit = useDebounce(searchEdit, 300);

  // URL → box: if ?q= changes from OUTSIDE (the "Pokédex" nav link, Back), show it in the box.
  // Adjusting state while rendering, when a value changes, is React's recommended
  // alternative to an effect for this (react.dev: "Adjusting some state when a prop changes").
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);
  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery);
    if (urlQuery !== searchText.trim()) setSearchText(urlQuery);
  }

  // Box → URL: after a pause in typing, put valid text into ?q= and go back to page 1.
  // { replace: true } replaces the history entry, so typing doesn't fill up the Back button.
  // Invalid text (e.g. "pika$") never reaches the URL, so the grid isn't filtered by it.
  //
  // useEffectEvent: the effect below must run ONLY when the debounced edit changes. This
  // "effect event" reads the latest URL without being a dependency. (As a dependency,
  // every URL change, such as clicking the Pokédex link, re-ran the effect with the old
  // text and put the old search straight back.)
  const pushSearchToUrl = useEffectEvent((text) => {
    if (!isValidSearch(text)) return;
    const q = text.trim();
    if (q === urlQuery) return; // already in the URL (and ?page= is kept)
    setSearchParams(
      (params) => {
        const next = new URLSearchParams(params);
        if (q) next.set('q', q);
        else next.delete('q');
        next.delete('page');
        return next;
      },
      { replace: true },
    );
  });
  useEffect(() => {
    pushSearchToUrl(debouncedEdit.text);
  }, [debouncedEdit]);

  // Clear the search right away (no 300 ms wait) and put focus in the box. Used by the ✕ in
  // the box and the "Clear search" button, which disappears once the results are back.
  const searchInputRef = useRef(null);
  function clearSearch() {
    setSearchText('');
    setSearchParams(
      (params) => {
        const next = new URLSearchParams(params);
        next.delete('q');
        next.delete('page');
        return next;
      },
      { replace: true },
    );
    searchInputRef.current?.focus();
  }

  // Filter the 1,025 names by ?q= (only recalculated when the list or the query changes).
  const query = normalizeQuery(urlQuery);
  const results = useMemo(() => entries.filter((entry) => matchesQuery(entry, query)), [entries, query]);

  // ---- Pagination ----------------------------------------------------------
  // ?page= can be anything someone typed, so paginate() corrects it.
  const { pageItems, page, pageCount, start, end } = paginate(
    results,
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
    // Change only "page" and keep every other parameter (such as ?q=).
    setSearchParams((params) => {
      const next = new URLSearchParams(params);
      next.set('page', String(newPage));
      return next;
    });
  }

  const noResults = status === 'success' && results.length === 0;
  const resultsText = noResults
    ? `No results for "${urlQuery}"` // short: the empty-state panel below has the full message
    : `Showing ${formatNumber(start)}–${formatNumber(end)} of ${formatNumber(results.length)} Pokémon`;

  return (
    <>
      <title>Pokédex · Pokémon Team Builder</title>
      <Stack spacing={3}>
        <Panel
          title="Pokédex"
          titleComponent="h1"
          aside={
            // The tagline is hidden on phones, as in pokedex-mobile.png.
            <Typography sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
              Find Pokémon and add them to your team.
            </Typography>
          }
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2.5 }}>
            {/* The type filter (S1, Day 4) goes beside the search box. */}
            <SearchBar value={searchText} onChange={setSearchText} onClear={clearSearch} inputRef={searchInputRef} />

            {status === 'success' ? (
              <Typography
                ref={headingRef}
                tabIndex={-1} // focusable by code (after a page change), not by Tab
                component="h2"
                variant="body2"
                aria-live="polite" // screen readers announce new results as they change
                sx={{ color: 'text.secondary' }}
              >
                {resultsText}
              </Typography>
            ) : (
              <Typography sx={{ color: 'text.secondary' }}>
                {status === 'error' ? 'The Pokédex is unavailable right now.' : 'Loading the Pokédex…'}
              </Typography>
            )}
          </Box>
        </Panel>

        {/* Explains why every Add button is disabled (testing.md E8). */}
        {isFull && <TeamFullNotice />}

        {status === 'loading' && <PokemonGrid loadingCount={PAGE_SIZE} />}
        {status === 'error' && (
          <ErrorState
            message="We couldn't load the Pokédex. Check your connection and try again."
            onRetry={retry}
          />
        )}
        {noResults && (
          <EmptyState
            icon={<PixelSearchIcon sx={{ fontSize: 42 }} />}
            title={`No Pokémon match "${urlQuery}"`}
            titleComponent="h3" // it takes the grid's place, under the results heading (h2)
            message='Try part of a name, such as "char", or a number from 1 to 1,025.'
            action={
              <Button variant="outlined" onClick={clearSearch}>
                Clear search
              </Button>
            }
          />
        )}
        {status === 'success' && !noResults && <PokemonGrid entries={pageItems} onTeamChange={showFeedback} />}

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
      <FeedbackSnackbar {...feedback} />
    </>
  );
}
