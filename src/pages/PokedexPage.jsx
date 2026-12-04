import { Stack } from '@mui/material';
import ErrorState from '../components/feedback/ErrorState.jsx';
import Panel from '../components/layout/Panel.jsx';
import PokemonGrid from '../components/pokemon/PokemonGrid.jsx';
import { usePokemonIndex } from '../hooks/usePokemon.js';

// Cards per page: 12 fills 4 rows of 3 on desktop and 6 rows of 2 on phones (plan.md §11).
const PAGE_SIZE = 12;

export default function PokedexPage() {
  const { entries, status, retry } = usePokemonIndex();

  // For now, always the first page. Step 2.4 adds real pagination.
  const pageEntries = entries.slice(0, PAGE_SIZE);

  return (
    <>
      <title>Pokédex · Pokémon Team Builder</title>
      <Stack spacing={3}>
        {/* The search box goes in this panel in step 2.6. */}
        <Panel title="Pokédex" titleComponent="h1" aside="Find Pokémon and add them to your team." />

        {status === 'loading' && <PokemonGrid loadingCount={PAGE_SIZE} />}
        {status === 'error' && (
          <ErrorState
            message="We couldn't load the Pokédex. Check your connection and try again."
            onRetry={retry}
          />
        )}
        {status === 'success' && <PokemonGrid entries={pageEntries} />}
      </Stack>
    </>
  );
}
