import { Box, Paper, Typography } from '@mui/material';
import { useId } from 'react';
import { colors, titleStrip } from '../../theme/theme.js';

// The design's "window": a cream panel (MUI Paper, styled in the theme) with a title strip.
// Used on every page.
// - titleComponent: the heading level, 'h1' for a page title (large text), 'h2'/'h3' for a section
// - aside: optional content on the right of the strip (the caller decides when it shows)
// - stripColor / stripTextColor: a different strip colour (the detail page uses the type colour)
// Any other props (such as sx) go to the Paper.
export default function Panel({
  title,
  titleComponent = 'h2',
  aside,
  stripColor,
  stripTextColor,
  children,
  ...paperProps
}) {
  // useId makes an id that's unique on the page, so the section can be named by its heading.
  const titleId = useId();
  const isPageTitle = titleComponent === 'h1';
  const isCobalt = !stripColor; // the navy text shadow only suits the default cobalt strip

  return (
    <Paper component="section" aria-labelledby={titleId} {...paperProps}>
      <Box sx={titleStrip(stripColor, stripTextColor)}>
        <Typography
          id={titleId}
          component={titleComponent}
          variant={isPageTitle ? 'h1' : 'h3'}
          sx={{
            py: 1,
            letterSpacing: '2px',
            overflowWrap: 'anywhere', // very long names wrap instead of widening the page
            ...(isCobalt && {
              textShadow: isPageTitle ? `2px 2px 0 ${colors.navy}` : `1px 1px 0 ${colors.navy}`,
            }),
          }}
        >
          {title}
        </Typography>
        {aside}
      </Box>
      {children}
    </Paper>
  );
}
