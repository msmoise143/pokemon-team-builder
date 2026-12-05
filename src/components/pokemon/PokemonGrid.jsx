import { Box } from '@mui/material';
import { cardGridSx } from './cardStyles.js';
import PokemonCardSkeleton from './PokemonCardSkeleton.jsx';
import PokemonGridItem from './PokemonGridItem.jsx';

// The Pokédex grid. A real list (<ul>/<li>), so screen readers announce "list, 12 items".
// Pass `entries` ([{ id, name }]) to show cards, or `loadingCount` to show that many
// skeletons while the name index itself is still loading.
export default function PokemonGrid({ entries = [], loadingCount = 0, onTeamChange }) {
  if (loadingCount > 0) {
    return (
      <Box component="ul" sx={cardGridSx}>
        {Array.from({ length: loadingCount }, (_, index) => (
          <Box component="li" key={index} sx={{ minWidth: 0 }}>
            <PokemonCardSkeleton />
          </Box>
        ))}
      </Box>
    );
  }

  return (
    <Box component="ul" sx={cardGridSx}>
      {entries.map((entry) => (
        <Box component="li" key={entry.name} sx={{ minWidth: 0 }}>
          <PokemonGridItem name={entry.name} id={entry.id} onTeamChange={onTeamChange} />
        </Box>
      ))}
    </Box>
  );
}
