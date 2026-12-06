import { Box } from '@mui/material';
import { useState } from 'react';
import { colors } from '../../theme/theme.js';
import { STATS } from '../../utils/stats.js';
import { cardBodySx, spriteAreaSx, spriteSize, totalRowSx } from './cardStyles.js';
import StatBar from './StatBar.jsx';
import TypeChip from './TypeChip.jsx';

// The parts that the Pokédex card (PokemonCard) and the team card (TeamMemberCard) share.

// The sprite on the checkered background, or a "NO IMAGE" box when there is none, or when it
// fails to load (offline, blocked, a broken URL: testing.md E15).
// `children` go on top, in the corner (the "On team" badge).
export function CardSprite({ sprite, children }) {
  // Remember WHICH address failed, not just "it failed": if the card is given another
  // sprite, that one gets its own chance to load.
  const [failedSrc, setFailedSrc] = useState(null);
  const showSprite = sprite && sprite !== failedSrc;

  return (
    <Box sx={spriteAreaSx}>
      {children}
      {showSprite ? (
        <Box
          component="img"
          src={sprite}
          onError={() => setFailedSrc(sprite)}
          alt="" // the card's link already says the name, so the image isn't read twice
          width={192} // reserves the space before the image loads (no layout jump)
          height={192}
          loading="lazy"
          // "pixelated" scales with hard square pixels instead of blurring them.
          sx={{ width: spriteSize, height: spriteSize, imageRendering: 'pixelated' }}
        />
      ) : (
        <Box
          role="img"
          aria-label="No image available"
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: { xs: 96, sm: 128 },
            height: { xs: 96, sm: 128 },
            border: `2px dashed ${colors.dashedEdge}`,
            color: colors.textMuted,
            fontWeight: 700,
            textAlign: 'center',
          }}
        >
          NO IMAGE
        </Box>
      )}
    </Box>
  );
}

// Type chips, the six stat bars and the total. `compact`: the smaller phone sizes.
export function CardStats({ types, stats, compact = false }) {
  const total = STATS.reduce((sum, { key }) => sum + stats[key], 0);
  return (
    <Box sx={cardBodySx}>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, mb: 1.5 }}>
        {types.map((type) => (
          <TypeChip key={type} type={type} size={compact ? 'small' : 'medium'} />
        ))}
      </Box>
      {STATS.map((stat) => (
        <StatBar
          key={stat.key}
          shortLabel={stat.shortLabel}
          label={stat.label}
          value={stats[stat.key]}
          size={compact ? 'small' : 'medium'}
        />
      ))}
      <Box sx={totalRowSx}>
        <Box component="span" sx={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
          Total
        </Box>
        <span>{total}</span>
      </Box>
    </Box>
  );
}
