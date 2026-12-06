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
import TypeFilter from '../components/pokemon/TypeFilter.jsx';
import TeamFullNotice from '../components/team/TeamFullNotice.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { useFeedback } from '../hooks/useFeedback.js';
import { isType } from '../data/types.js';
import { usePokemonIndex, usePokemonNamesOfType } from '../hooks/usePokemon.js';
import { useTeam } from '../hooks/useTeam.js';
import { formatName, formatNumber } from '../utils/format.js';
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

  // ---- Type filter (S1) ----------------------------------------------------
  // ?type= picks one of the 18 types, in any case (?type=Fire works too). Anything else
  // (e.g. ?type=banana) is ignored, the same way a bad ?page= is corrected.
  const rawType = (searchParams.get('type') ?? '').toLowerCase();
  const type = isType(rawType) ? rawType : '';
  const typeLabel = type ? `${formatName(type)}-type ` : ''; // "Fire-type "
  // The names of that type's Pokémon, as a Set: one /type/{name} request, cached.
  const typeList = usePokemonNamesOfType(type);

  // A new type starts again at page 1 and keeps the search. Unlike typing, picking a type
  // is a deliberate choice, so it gets its own history entry: Back returns to the last type.
  function handleTypeChange(newType) {
    setSearchParams((params) => {
      const next = new URLSearchParams(params);
      if (newType) next.set('type', newType);
      else next.delete('type');
      next.delete('page');
      return next;
    });
  }

  // The grid needs the name index AND, when a type is chosen, that type's list.
  const listStatus = status !== 'success' ? status : type && typeList.status !== 'success' ? typeList.status : 'success';

  // Filter the 1,025 names by ?q= and ?type= (only recalculated when one of them changes).
  // An invalid ?q= typed into the address bar (e.g. ?q=pika$) is ignored, the same as when
  // it's typed into the box: the box shows the error, and the list isn't filtered by it.
  const query = isValidSearch(urlQuery) ? normalizeQuery(urlQuery) : '';
  const typeNames = typeList.names;
  const results = useMemo(
    () => entries.filter((entry) => matchesQuery(entry, query) && (typeNames === null || typeNames.has(entry.name))),
    [entries, query, typeNames],
  );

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

  const noResults = listStatus === 'success' && results.length === 0;
  const resultsText = noResults
    ? `No ${typeLabel}results for "${urlQuery}"` // short: the empty-state panel below has the full message
    : `Showing ${formatNumber(start)}–${formatNumber(end)} of ${formatNumber(results.length)} ${typeLabel}Pokémon`;

  // What the heading area says while a list is loading or has failed.
  const indexFailed = status === 'error';
  const statusText =
    listStatus === 'error'
      ? indexFailed
        ? 'The Pokédex is unavailable right now.'
        : `The ${typeLabel}list is unavailable right now.`
      : status !== 'success'
        ? 'Loading the Pokédex…'
        : `Loading ${typeLabel}Pokémon…`;

  return (
    <>
      <title>Pokédex · Pokémon Team Builder</title>
      <Stack spacing={3}>
        <Panel
          title="Pokédex"
          titleComponent="h1"
          aside={
            // In the strip from 600 px; phones show it in the panel instead (below).
            <Typography sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>
              Find Pokémon and add them to your team.
            </Typography>
          }
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2.5 }}>
            {/* Phones: the tagline goes here, at the top of the panel (pokedex-mobile.png).
                Only one of the two is ever displayed, so screen readers hear it once. */}
            <Typography sx={{ display: { xs: 'block', sm: 'none' }, color: 'text.secondary' }}>
              Find Pokémon and add them to your team.
            </Typography>
            {/* Search and type side by side from 600 px, stacked on phones (as in the design). */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { sm: 'flex-start' },
                gap: { xs: 2, sm: 2.5 },
              }}
            >
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <SearchBar value={searchText} onChange={setSearchText} onClear={clearSearch} inputRef={searchInputRef} />
              </Box>
              <TypeFilter value={type} onChange={handleTypeChange} />
            </Box>

            {listStatus === 'success' ? (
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
              <Typography sx={{ color: 'text.secondary' }}>{statusText}</Typography>
            )}
          </Box>
        </Panel>

        {/* Explains why every Add button is disabled (testing.md E8). */}
        {isFull && <TeamFullNotice />}

        {listStatus === 'loading' && <PokemonGrid loadingCount={PAGE_SIZE} />}
        {listStatus === 'error' && (
          <ErrorState
            message={
              indexFailed
                ? "We couldn't load the Pokédex. Check your connection and try again."
                : `We couldn't load the list of ${typeLabel}Pokémon. Check your connection and try again.`
            }
            onRetry={indexFailed ? retry : typeList.retry}
          />
        )}
        {noResults && (
          <EmptyState
            icon={<PixelSearchIcon sx={{ fontSize: 42 }} />}
            title={`No ${typeLabel}Pokémon match "${urlQuery}"`}
            titleComponent="h3" // it takes the grid's place, under the results heading (h2)
            message={
              type
                ? 'Try another search, or look in all types.'
                : 'Try part of a name, such as "char", or a number from 1 to 1,025.'
            }
            action={
              <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 1.5 }}>
                <Button variant="outlined" onClick={clearSearch}>
                  Clear search
                </Button>
                {type && (
                  <Button variant="outlined" onClick={() => handleTypeChange('')}>
                    Show all types
                  </Button>
                )}
              </Box>
            }
          />
        )}
        {listStatus === 'success' && !noResults && <PokemonGrid entries={pageItems} onTeamChange={showFeedback} />}

        {listStatus === 'success' && pageCount > 1 && (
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
