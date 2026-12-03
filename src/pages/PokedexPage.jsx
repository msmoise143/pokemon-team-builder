import { Button, Stack, Typography } from '@mui/material';
import { usePokemonIndex } from '../hooks/usePokemon.js';

export default function PokedexPage() {
  const { entries, status, error, retry } = usePokemonIndex();

  return (
    <>
      <title>Pokédex · Pokémon Team Builder</title>
      <Stack spacing={3} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h1">Pokédex</Typography>

        {/* TEMPORARY (step 1.11): proves the data layer works. Replaced by the card grid in 2.3. */}
        {status === 'loading' && <Typography>Loading the Pokédex…</Typography>}
        {status === 'success' && <Typography>Loaded {entries.length} Pokémon</Typography>}
        {status === 'error' && (
          <>
            <Typography>Couldn't load the Pokédex: {error.message}</Typography>
            <Button variant="contained" onClick={retry}>
              Retry
            </Button>
          </>
        )}
      </Stack>
    </>
  );
}
