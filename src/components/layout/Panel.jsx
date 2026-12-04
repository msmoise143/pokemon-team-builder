import { Box, Paper, Typography } from '@mui/material';
import { useId } from 'react';
import { colors, titleStrip } from '../../theme/theme.js';

// The design's "window": a cream panel (MUI Paper, styled in the theme) with a cobalt title strip.
// Used on every page. titleComponent is the heading level: 'h1' for a page title (large text),
// 'h2' or 'h3' for a section. `aside` is optional short text on the right of the strip
// (hidden on phones, as in the mobile mockups). Any other props (such as sx) go to the Paper.
export default function Panel({ title, titleComponent = 'h2', aside, children, ...paperProps }) {
  // useId makes an id that's unique on the page, so the section can be named by its heading.
  const titleId = useId();
  const isPageTitle = titleComponent === 'h1';

  return (
    <Paper component="section" aria-labelledby={titleId} {...paperProps}>
      <Box sx={titleStrip()}>
        <Typography
          id={titleId}
          component={titleComponent}
          variant={isPageTitle ? 'h1' : 'h3'}
          sx={{
            letterSpacing: '2px',
            textShadow: isPageTitle ? `2px 2px 0 ${colors.navy}` : `1px 1px 0 ${colors.navy}`,
          }}
        >
          {title}
        </Typography>
        {aside && (
          <Typography sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'right' }}>{aside}</Typography>
        )}
      </Box>
      {children}
    </Paper>
  );
}
