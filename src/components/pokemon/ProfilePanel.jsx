import { Box, Chip, Typography } from '@mui/material';
import { colors } from '../../theme/theme.js';
import { formatHeight, formatWeight } from '../../utils/format.js';
import Panel from '../layout/Panel.jsx';

// Labels on the left, values on the right (the design's muted uppercase labels).
const termSx = { fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'text.secondary' };
const valueSx = { m: 0, fontWeight: 700 };

// "Profile": height, weight and abilities, as a description list (<dl>) so screen readers
// read each label with its value ("Height, 1.7 m").
export default function ProfilePanel({ pokemon }) {
  return (
    <Panel title="Profile">
      <Box
        component="dl"
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '100px minmax(0, 1fr)', sm: '130px minmax(0, 1fr)' },
          columnGap: 2,
          rowGap: 1.75,
          alignItems: 'center',
          m: 0,
          p: 2.5,
        }}
      >
        <Typography component="dt" sx={termSx}>
          Height
        </Typography>
        <Typography component="dd" sx={valueSx}>
          {formatHeight(pokemon.heightM)}
        </Typography>

        <Typography component="dt" sx={termSx}>
          Weight
        </Typography>
        <Typography component="dd" sx={valueSx}>
          {formatWeight(pokemon.weightKg)}
        </Typography>

        <Typography component="dt" sx={{ ...termSx, alignSelf: 'start' }}>
          Abilities
        </Typography>
        <Box component="dd" sx={{ m: 0 }}>
          <Box component="ul" sx={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 1.5, m: 0, p: 0 }}>
            {pokemon.abilities.map((ability, index) => (
              <Box
                component="li"
                key={`${ability.name}-${index}`}
                sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, fontWeight: 700 }}
              >
                {ability.displayName}
                {ability.isHidden && <Chip label="Hidden" sx={{ bgcolor: colors.ink, color: colors.cream }} />}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Panel>
  );
}
