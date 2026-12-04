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

export const spriteAreaSx = {
  ...checkerboard,
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
  height: { xs: 136, sm: 160 },
  pt: { xs: 2, sm: 3 },
  borderBottom: `3px solid ${colors.ink}`,
};

// The pixel "platform" the sprite stands on (decoration).
export const platformSx = {
  position: 'absolute',
  left: '50%',
  bottom: { xs: 10, sm: 14 },
  width: 128,
  height: 16,
  ml: '-64px',
  background: [
    'linear-gradient(#A9BBE3, #A9BBE3) 16px 0 / 96px 8px no-repeat',
    'linear-gradient(#A9BBE3, #A9BBE3) 0 8px / 128px 8px no-repeat',
  ].join(', '),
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
