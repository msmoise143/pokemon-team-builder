import { checkerboard, colors } from '../../theme/theme.js';

// Measurements shared by PokemonCard and PokemonCardSkeleton, so the skeleton is exactly
// the size of the card it stands in for (no jump when the data arrives).
// Values in { xs, sm } form are smaller on phones, as in pokedex-mobile.png.

export const titleBarSx = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 1.25,
  height: { xs: 36, sm: 40 },
  px: { xs: 1.25, sm: 1.75 },
  borderBottom: `3px solid ${colors.ink}`,
};

// Sprites are 96 × 96 pixel art. Pixel art only stays sharp at whole-number scales,
// so it's shown at 2× (192 px) from 600 px up. Phones get 144 px (1.5×), which fits
// a 2-column card and is a whole-number 3× on their usual 2× screens.
export const spriteSize = { xs: 144, sm: 192 };

export const spriteAreaSx = {
  ...checkerboard,
  position: 'relative', // the "On team" badge (Day 3) is placed in its corner
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: { xs: 152, sm: 200 },
  borderBottom: `3px solid ${colors.ink}`,
};

export const cardBodySx = {
  px: { xs: 1.25, sm: 1.75 },
  pt: 1.75,
  pb: 1.5,
};

export const totalRowSx = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'baseline',
  mt: 1,
  pt: 1,
  borderTop: `3px dotted ${colors.line}`,
  fontWeight: 700,
};

export const cardActionsSx = {
  px: { xs: 1.25, sm: 1.75 },
  pt: 0.5,
  pb: 2,
};
