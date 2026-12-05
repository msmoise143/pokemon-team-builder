import { Box } from '@mui/material';
import PokemonCardSkeleton from './PokemonCardSkeleton.jsx';
import PokemonGridItem from './PokemonGridItem.jsx';

const listSx = {
  display: 'grid',
  // minmax(0, 1fr), not plain 1fr: a long name that won't wrap can then never
  // force its column wider than the others (it gets "…" instead).
  gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' },
  gap: { xs: 1.5, sm: 3 },
  listStyle: 'none',
  p: 0,
  m: 0,
};

// The Pokédex grid. A real list (<ul>/<li>), so screen readers announce "list, 12 items".
// Pass `entries` ([{ id, name }]) to show cards, or `loadingCount` to show that many
// skeletons while the name index itself is still loading.
export default function PokemonGrid({ entries = [], loadingCount = 0, onTeamChange }) {
  if (loadingCount > 0) {
    return (
      <Box component="ul" sx={listSx}>
        {Array.from({ length: loadingCount }, (_, index) => (
          <Box component="li" key={index} sx={{ minWidth: 0 }}>
            <PokemonCardSkeleton />
          </Box>
        ))}
      </Box>
    );
  }

  return (
    <Box component="ul" sx={listSx}>
      {entries.map((entry) => (
        <Box component="li" key={entry.name} sx={{ minWidth: 0 }}>
          <PokemonGridItem name={entry.name} id={entry.id} onTeamChange={onTeamChange} />
        </Box>
      ))}
    </Box>
  );
}
