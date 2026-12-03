import { createTheme } from '@mui/material/styles';
import pixelOperator from '../assets/fonts/PixelOperator.woff2';
import pixelOperatorBold from '../assets/fonts/PixelOperator-Bold.woff2';
import forest from '../assets/backgrounds/forest.png';
import grass from '../assets/backgrounds/grass.png';

// Design tokens, taken from the Claude Design mockups (docs/design/).
export const colors = {
  ink: '#1E2347', // main text and pixel outlines
  inkMuted: '#4A5280', // secondary text
  cream: '#F8F4E6', // panels and cards
  checker: '#E7EEFA', // checkered background behind sprites
  line: '#C3D2F0', // dotted dividers
  column: '#DDE7F8', // content column behind the panels
  cobalt: '#2A55C2', // title strips
  navy: '#1B3A8C', // shadow under text on the strips
  red: '#C41212', // main actions ("Add to team")
  yellow: '#E8B800', // active and selected ("Save name", current page)
  badge: '#FFD23F', // "On team" badge
  grass: '#7DAC72', // page background
};

// Pixel Operator is drawn on a 16 px grid, so only 16, 32, 48 … px stay sharp.
// rem units keep text resizable when the user changes the browser's font size.
const small = { fontSize: '1rem', lineHeight: 1.25 }; // 16 px on 20 px lines
const large = { fontSize: '2rem', lineHeight: 1.125 }; // 32 px on 36 px lines
// Headings are uppercase through CSS only: the text stays in normal case,
// so screen readers don't spell "POKÉDEX" out letter by letter.
const heading = { fontWeight: 700, textTransform: 'uppercase' };

// Pass 1: the tokens (palette, typography, shape).
let theme = createTheme({
  palette: {
    // getContrastText() picks a text colour with at least 4.5 : 1 contrast (WCAG AA).
    contrastThreshold: 4.5,
    primary: { main: colors.red, light: '#E5483E', dark: '#8A0C0C', contrastText: '#FFF8EC' },
    secondary: { main: colors.cobalt, dark: colors.navy, contrastText: colors.cream },
    // A custom colour, used as <Button color="accent">.
    accent: { main: colors.yellow, light: '#FFE06A', dark: '#A88400', contrastText: colors.ink },
    error: { main: colors.red, contrastText: '#FFF8EC' },
    text: { primary: colors.ink, secondary: colors.inkMuted },
    background: { default: colors.grass, paper: colors.cream },
    divider: colors.line,
  },
  typography: {
    fontFamily: "'Pixel Operator', 'Courier New', monospace",
    // The font only comes in regular (400) and bold (700), so "medium" text uses bold.
    fontWeightMedium: 700,
    h1: { ...large, ...heading, letterSpacing: '2px' },
    h2: { ...large, ...heading, letterSpacing: '1px' },
    h3: { ...small, ...heading, letterSpacing: '1px' },
    h4: { ...small, ...heading, letterSpacing: '1px' },
    h5: { ...small, ...heading, letterSpacing: '1px' },
    h6: { ...small, ...heading, letterSpacing: '1px' },
    subtitle1: { ...small, fontWeight: 700 },
    subtitle2: { ...small, fontWeight: 700 },
    body1: small,
    body2: small,
    button: { ...large, fontWeight: 700, textTransform: 'none' },
    caption: small,
    overline: { ...small, fontWeight: 700, letterSpacing: '1px' },
  },
  // Square corners everywhere: the pixel look uses outlines, not rounding.
  shape: { borderRadius: 0 },
});

// Pass 2: global CSS that needs values from pass 1 (here, the breakpoints).
theme = createTheme(theme, {
  components: {
    MuiCssBaseline: {
      // Plain CSS. Vite turns the imported files above into URLs.
      styleOverrides: `
        @font-face {
          font-family: 'Pixel Operator';
          font-weight: 400;
          font-style: normal;
          font-display: swap;
          src: url(${pixelOperator}) format('woff2');
        }
        @font-face {
          font-family: 'Pixel Operator';
          font-weight: 700;
          font-style: normal;
          font-display: swap;
          src: url(${pixelOperatorBold}) format('woff2');
        }

        body {
          /* Phones: the grass field only (pokedex-mobile.png). */
          background: url(${grass}) 0 0 / 256px 256px repeat, ${colors.grass};
          /* Keep the pixel font's hard edges, and never fake bold or italic. */
          -webkit-font-smoothing: none;
          font-synthesis: none;
        }
        ${theme.breakpoints.up('sm')} {
          body {
            /* 600 px and up: the forest scene, over the grass (pokedex-desktop.png). */
            background:
              url(${forest}) 50% 0 / 800px 680px repeat-x,
              url(${grass}) 0 0 / 256px 256px repeat,
              ${colors.grass};
          }
        }

        /* A thick, always-visible keyboard focus ring. */
        :focus-visible {
          outline: 3px solid ${colors.ink};
          outline-offset: 4px;
        }
      `,
    },
  },
});

export default theme;
