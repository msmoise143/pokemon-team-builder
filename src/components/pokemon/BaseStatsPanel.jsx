import { Box } from '@mui/material';
import { STATS } from '../../utils/stats.js';
import Panel from '../layout/Panel.jsx';
import { totalRowSx } from './cardStyles.js';
import StatBar from './StatBar.jsx';

// "Base stats": the six stats as large HP-style bars, then the total.
export default function BaseStatsPanel({ pokemon }) {
  return (
    <Panel title="Base stats">
      <Box sx={{ px: 2.5, pt: 1.75, pb: 2.25 }}>
        {STATS.map((stat) => (
          <StatBar
            key={stat.key}
            size="large"
            shortLabel={stat.shortLabel}
            label={stat.label}
            value={pokemon.stats[stat.key]}
          />
        ))}
        <Box sx={{ ...totalRowSx, alignItems: 'center', mt: 1.25, pt: 1.5 }}>
          <Box component="span" sx={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
            Total
          </Box>
          <Box component="span" sx={{ fontSize: '2rem', lineHeight: 1.125 }}>
            {pokemon.baseStatTotal}
          </Box>
        </Box>
      </Box>
    </Panel>
  );
}
