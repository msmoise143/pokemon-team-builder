import { Box, LinearProgress, Typography } from '@mui/material';
import { colors, pixelOutline } from '../../theme/theme.js';
import { MAX_BASE_STAT, statTier } from '../../utils/stats.js';

// The design's stat bar, styled like the HP bar in the handheld games: a dark pill with a
// short yellow label, a white-rimmed track, and a two-tone fill coloured by value.
const PILL = colors.pill; // dark grey by day, darker navy at night
const TRACK = '#5D6274';
const FILL = {
  high: { highlight: '#70F8A8', main: '#48C878' }, // green, 90+
  mid: { highlight: '#F8E038', main: '#D0A808' }, // yellow, 60–89
  low: { highlight: '#F87858', main: '#D03830' }, // red, under 60
};

// small: phone cards · medium: cards · large: the detail page
const SIZES = {
  small: { labelWidth: 30, valueWidth: 26, gap: 0.75, rowHeight: 22, pill: 14, track: 8, shine: 3, large: false },
  medium: { labelWidth: 34, valueWidth: 30, gap: 1, rowHeight: 22, pill: 14, track: 8, shine: 3, large: false },
  large: { labelWidth: 40, valueWidth: 56, gap: 1.75, rowHeight: 40, pill: 20, track: 12, shine: 4, large: true },
};

export default function StatBar({ shortLabel, label, value, max = MAX_BASE_STAT, size = 'medium' }) {
  const s = SIZES[size];
  const fill = FILL[statTier(value)];

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: `minmax(0, 1fr) ${s.valueWidth}px`,
        alignItems: 'center',
        gap: s.gap,
        height: s.rowHeight,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          minWidth: 0,
          height: s.pill,
          mx: '2px',
          bgcolor: PILL,
          boxShadow: pixelOutline(PILL, 2),
        }}
      >
        {/* The short label is for the eye; screen readers get the full name from the bar. */}
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            flex: 'none',
            width: s.labelWidth,
            pl: '2px',
            fontWeight: 700,
            lineHeight: `${s.pill}px`,
            color: '#F8B830',
            textShadow: '1px 1px 0 #8A520A',
          }}
        >
          {shortLabel}
        </Box>
        {/* A real progress bar: screen readers announce e.g. "Attack, 84 out of 255". */}
        <LinearProgress
          variant="determinate"
          value={Math.min(100, (value / max) * 100)}
          aria-label={label}
          aria-valuetext={`${value} out of ${max}`}
          sx={{
            flex: 1,
            height: s.track,
            ml: '2px',
            mr: '4px',
            bgcolor: TRACK,
            boxShadow: pixelOutline('#F2F2F2', 2),
            '& .MuiLinearProgress-bar': {
              // Two-tone fill: a lighter "shine" band on top, then the main colour.
              background: `linear-gradient(180deg, ${fill.highlight} 0 ${s.shine}px, ${fill.main} ${s.shine}px)`,
            },
          }}
        />
      </Box>
      <Typography
        component="span"
        aria-hidden="true" // already announced by the bar's aria-valuetext
        sx={{
          fontWeight: 700,
          textAlign: 'right',
          ...(s.large && { fontSize: '2rem', lineHeight: 1.125 }),
        }}
      >
        {value}
      </Typography>
    </Box>
  );
}
