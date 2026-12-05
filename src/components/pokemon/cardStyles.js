import { checkerboard, colors } from '../../theme/theme.js';

// Measurements shared by PokemonCard, TeamMemberCard and PokemonCardSkeleton, so the
// skeleton is exactly the size of the card it stands in for (no jump when the data arrives).
// Values in { xs, sm } form are smaller on phones, as in pokedex-mobile.png.

// The card grid (a <ul>) of the Pokédex and the team page: 2 columns, then 3 from 900 px.
// minmax(0, 1fr), not plain 1fr: a long name that won't wrap can then never
// force its column wider than the others (it gets "…" instead).
export const cardGridSx = {
  display: 'grid',
  gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(3, minmax(0, 1fr))' },
  gap: { xs: 1.5, sm: 3 },
  listStyle: 'none',
  p: 0,
  m: 0,
};

// The card's link (CardActionArea): it fills the card above the buttons. The title bar and
// name inside it need className="card-title" and "card-name" for the design's hover effect.
export const cardLinkSx = {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  justifyContent: 'flex-start',
  '& .MuiCardActionArea-focusHighlight': { display: 'none' }, // no Material grey tint
  // The design's hover: a brighter title bar and an underlined name.
  '&:hover .card-title': { filter: 'brightness(1.08)' },
  '&:hover .card-name': { textDecoration: 'underline', textDecorationThickness: '2px' },
};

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
  position: 'relative', // the "On team" badge is placed in its corner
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
