import { Box, Card, Skeleton } from '@mui/material';
import { STATS } from '../../utils/stats.js';
import { cardActionsSx, cardBodySx, spriteAreaSx, titleBarSx, totalRowSx } from './cardStyles.js';

// A placeholder with the same size and layout as PokemonCard ("Card · loading" in states.png),
// shown while that Pokémon's data loads. Shared measurements from cardStyles.js keep them equal.
export default function PokemonCardSkeleton() {
  return (
    <Card
      role="status"
      aria-label="Loading Pokémon"
      sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      <Skeleton sx={titleBarSx} />
      <Box sx={spriteAreaSx}>
        {/* About the size of the Pokémon itself inside its (mostly transparent) sprite. */}
        <Skeleton sx={{ width: { xs: 96, sm: 128 }, height: { xs: 96, sm: 128 } }} />
      </Box>
      <Box sx={{ ...cardBodySx, flex: 1 }}>
        <Box sx={{ display: 'flex', gap: 1.25, mb: 1.5 }}>
          <Skeleton width={64} height={20} />
          <Skeleton width={64} height={20} />
        </Box>
        {STATS.map((stat) => (
          <Box
            key={stat.key}
            sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 30px', alignItems: 'center', gap: 1, height: 22 }}
          >
            <Skeleton height={14} />
            <Skeleton width={22} height={12} sx={{ justifySelf: 'end' }} />
          </Box>
        ))}
        <Box sx={{ ...totalRowSx, height: 31 }} />
      </Box>
      <Box sx={cardActionsSx}>
        <Skeleton height={52} />
      </Box>
    </Card>
  );
}
