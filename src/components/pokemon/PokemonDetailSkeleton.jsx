import { Box, Paper, Skeleton, Stack } from '@mui/material';
import { STATS } from '../../utils/stats.js';

// The detail page's shape while its data loads: the header panel, then the artwork panel
// and the stats panel (side by side from 900 px, like the real page).
export default function PokemonDetailSkeleton() {
  return (
    <Stack spacing={3} role="status" aria-label="Loading Pokémon">
      <Paper>
        <Skeleton sx={{ height: 48 }} />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2, px: 2.5, py: 2.25 }}>
          <Skeleton sx={{ width: 240, height: 52 }} />
          <Skeleton sx={{ width: 150, height: 20 }} />
        </Box>
      </Paper>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '5fr 7fr' }, gap: 3 }}>
        <Paper>
          <Skeleton sx={{ height: 48 }} />
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
            <Skeleton sx={{ width: '100%', maxWidth: 280, aspectRatio: '1' }} />
          </Box>
        </Paper>
        <Paper>
          <Skeleton sx={{ height: 48 }} />
          <Stack spacing={2.5} sx={{ p: 2.5 }}>
            {STATS.map((stat) => (
              <Skeleton key={stat.key} sx={{ height: 20 }} />
            ))}
          </Stack>
        </Paper>
      </Box>
    </Stack>
  );
}
