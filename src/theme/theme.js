import { createTheme } from '@mui/material/styles';
import pixelOperator from '../assets/fonts/PixelOperator.woff2';
import pixelOperatorBold from '../assets/fonts/PixelOperator-Bold.woff2';
import forest from '../assets/backgrounds/forest.png';
import grass from '../assets/backgrounds/grass.png';

// Design tokens, taken from the Claude Design mockups (docs/design/).
export const colors = {
  ink: '#1E2347', // main text and pixel outlines
  inkDark: '#0E1230', // edges of the ink header and footer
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
  highlight: '#FFF1BD', // pale yellow: the team-full notice, the selected menu option
  grass: '#7DAC72', // page background
};

// Pixel Operator is drawn on a 16 px grid, so only 16, 32, 48 … px stay sharp.
// rem units keep text resizable when the user changes the browser's font size.
const small = { fontSize: '1rem', lineHeight: 1.25 }; // 16 px on 20 px lines
const large = { fontSize: '2rem', lineHeight: 1.125 }; // 32 px on 36 px lines
// The one exception: the mockups show card names and panel titles at 24 px.
const medium = { fontSize: '1.5rem', lineHeight: 1.1667 }; // 24 px on 28 px lines
// Headings are uppercase through CSS only: the text stays in normal case,
// so screen readers don't spell "POKÉDEX" out letter by letter.
const heading = { fontWeight: 700, textTransform: 'uppercase' };

// Outlines and focus rings read their colour from CSS variables, with ink as the fallback.
// CSS variables are inherited, so one line on a section recolours everything inside it:
// the ink header sets --pixel-outline and --focus-ring (see AppHeader).

// The design's "pixel" outline: four shadows offset up, down, left and right.
// The corners stay open, which gives the notched pixel-art corners.
export const pixelOutline = (color = `var(--pixel-outline, ${colors.ink})`, width = 3) =>
  [
    `0 -${width}px 0 0 ${color}`,
    `0 ${width}px 0 0 ${color}`,
    `-${width}px 0 0 0 ${color}`,
    `${width}px 0 0 0 ${color}`,
  ].join(', ');

// Faint horizontal scanlines (a 2 px light line every 4 px), drawn over the header and title strips.
export const scanlines = (opacity = 0.07) =>
  `repeating-linear-gradient(180deg, rgba(255,255,255,${opacity}) 0 2px, transparent 2px 4px)`;

// Hides text visually but keeps it for screen readers (e.g. a heading while a page loads).
export const visuallyHidden = {
  position: 'absolute',
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

// The coloured title strip at the top of every panel (cobalt), and of error boxes (red).
export const titleStrip = (background = colors.cobalt, color = colors.cream) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 2,
  minHeight: 48,
  px: 2.25,
  bgcolor: background,
  backgroundImage: scanlines(),
  color,
  borderBottom: `3px solid ${colors.ink}`,
});

// A dialog's title strip (states.png): a Panel strip with a 24 px title in normal case.
// The shadow is a darker shade of the strip (navy for cobalt, dark red for the red strip).
export const dialogTitle = (background = colors.cobalt, shadow = colors.navy) => ({
  ...titleStrip(background),
  py: 1,
  fontSize: '1.5rem',
  lineHeight: 1.1667,
  fontWeight: 700,
  textTransform: 'none',
  letterSpacing: '1px',
  textShadow: `1px 1px 0 ${shadow}`,
});

// The checkered background behind sprites and artwork (two offset diagonal patterns).
export const checkerboard = {
  backgroundColor: colors.checker,
  backgroundImage: [
    'linear-gradient(45deg, #D5E1F6 25%, transparent 25%, transparent 75%, #D5E1F6 75%)',
    'linear-gradient(45deg, #D5E1F6 25%, transparent 25%, transparent 75%, #D5E1F6 75%)',
  ].join(', '),
  backgroundSize: '16px 16px',
  backgroundPosition: '0 0, 8px 8px',
};

// A pixel button face: a light top edge (4 px), the flat face, then a dark bottom edge (6 px).
export const buttonFace = ({ face, top, bottom, text, textShadow }) => ({
  color: text,
  textShadow: `2px 2px 0 ${textShadow}`,
  background: `linear-gradient(180deg, ${top} 0 4px, ${face} 4px calc(100% - 6px), ${bottom} calc(100% - 6px))`,
});

// Pass 1: the tokens (palette, typography, shape, focus ring).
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
    h3: { ...medium, ...heading, letterSpacing: '1px' }, // card names, panel titles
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
  // One keyboard focus ring for every clickable MUI component (buttons, links, chips, menu items…).
  focusVisible: { outlineColor: `var(--focus-ring, ${colors.ink})`, outlineWidth: 3, outlineOffset: 4 },
});

// Button faces from the design (the Buttons column in docs/design/states.png).
// Red and yellow come from the palette above, so the theme stays the single source of colours.
export const buttonFaces = {
  red: {
    face: theme.palette.primary.main,
    top: theme.palette.primary.light,
    bottom: theme.palette.primary.dark,
    text: theme.palette.primary.contrastText,
    textShadow: '#6E0808',
  },
  yellow: {
    face: theme.palette.accent.main,
    top: theme.palette.accent.light,
    bottom: theme.palette.accent.dark,
    text: theme.palette.accent.contrastText,
    textShadow: '#F8E8A0',
  },
  cream: { face: colors.cream, top: '#FFFFFF', bottom: '#CFC6AA', text: colors.ink, textShadow: '#D6CEB4' },
  disabled: { face: '#C9CDE0', top: '#E6E8F1', bottom: '#A3A9C4', text: '#3F466E', textShadow: '#E2E4EE' },
};

// Everything a contained or outlined button shares, given its face colours.
const pixelButton = (face) => ({
  ...buttonFace(face),
  border: 0,
  // MUI changes the shadow on hover, focus and press, so the outline is repeated for every state.
  '&, &:hover, &:active, &.Mui-focusVisible, &.Mui-disabled': { boxShadow: pixelOutline() },
  '&:hover': { filter: 'brightness(1.06)' },
  '&:active': { transform: 'translateY(2px)' }, // pressed: the button sinks 2 px
  '&.Mui-disabled': { ...buttonFace(buttonFaces.disabled), border: 0, filter: 'none', transform: 'none' },
});

// The faint inner shadow along the top of text fields.
const inputInset = 'inset 0 3px 0 0 rgba(30, 35, 71, 0.14)';

// The red "!" square shown before error messages, as a tiny inline SVG.
const errorMarker =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 10 10' shape-rendering='crispEdges'%3E" +
  "%3Crect width='10' height='10' fill='%23C41212'/%3E%3Cpath d='M4 2h2v4H4zM4 7h2v1H4z' fill='%23F8F4E6'/%3E%3C/svg%3E";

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

        /* The same focus ring for plain elements (links, the skip link).
           MUI components get theirs from the focusVisible option above. */
        :focus-visible {
          outline: 3px solid var(--focus-ring, ${colors.ink});
          outline-offset: 4px;
        }
      `,
    },

    MuiButton: {
      defaultProps: {
        disableElevation: true,
        // No Material ripple: the pixel look presses down instead,
        // and keyboard focus stays visible through the focus ring.
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          minHeight: 52,
          padding: '0 20px',
          gap: 10,
          whiteSpace: 'nowrap',
          transition: 'none', // pixel art changes state instantly
          variants: [
            // variant="contained" → red (primary) or yellow (color="accent"): the main action.
            { props: { variant: 'contained', color: 'primary' }, style: pixelButton(buttonFaces.red) },
            { props: { variant: 'contained', color: 'accent' }, style: pixelButton(buttonFaces.yellow) },
            // variant="outlined" → cream: secondary actions ("Remove", "Cancel", nav links).
            { props: { variant: 'outlined' }, style: pixelButton(buttonFaces.cream) },
            // size="small" keeps the font on its 16 px grid (MUI's default would be 13 px).
            { props: { size: 'small' }, style: { ...small, minHeight: 36, padding: '0 12px' } },
          ],
        },
      },
    },

    // Text fields, as in the mockups: the label sits ABOVE a square white box (it doesn't float
    // inside the border), the box has the pixel outline plus a faint inner shadow, and errors
    // turn the outline red. Used by search now, and the team-name and nickname forms on Day 3.
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: {
          position: 'static',
          transform: 'none',
          marginBottom: 8,
          ...small,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          color: colors.ink,
          '&.Mui-focused, &.Mui-error': { color: colors.ink },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          borderRadius: 0,
          // MUI changes the shadow when the field has focus, so the outline is repeated for it.
          '&, &.Mui-focused': { boxShadow: `${pixelOutline()}, ${inputInset}` },
          '&.Mui-error': { boxShadow: `${pixelOutline(colors.red)}, ${inputInset}` },
        },
        // MUI's own border (with a gap cut out for a floating label) isn't used.
        notchedOutline: { display: 'none' },
        input: {
          height: 48,
          boxSizing: 'border-box',
          padding: '0 14px',
          ...small,
          '&::placeholder': { color: colors.inkMuted, opacity: 1 },
          // type="search" fields get a built-in ✕ in Chrome/Safari; we have our own Clear button.
          '&::-webkit-search-cancel-button': { display: 'none' },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          display: 'flex',
          alignItems: 'flex-start',
          gap: 8,
          margin: '12px 0 0',
          ...small,
          // The design's red "!" before an error. It's a background image, not text,
          // so screen readers only read the message itself.
          '&.Mui-error': {
            fontWeight: 700,
            color: colors.red,
            '&::before': {
              content: '""',
              flex: 'none',
              width: 20,
              height: 20,
              background: `url("${errorMarker}") center / 20px 20px no-repeat`,
            },
          },
        },
      },
    },

    // Page buttons: the same pixel buttons, the current page in yellow (as in the mockups).
    // Phones get 44 px buttons (still a comfortable touch target) so a row of 7 fits 360 px.
    MuiPaginationItem: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          height: 52,
          minWidth: 52,
          margin: 0,
          padding: '0 10px',
          borderRadius: 0,
          ...large,
          fontWeight: 700,
          transition: 'none',
          '&.Mui-disabled': { opacity: 1 },
          '& .MuiPaginationItem-icon': { fontSize: '1.75rem' },
          '&.MuiPaginationItem-page, &.MuiPaginationItem-previousNext': pixelButton(buttonFaces.cream),
          '&.Mui-selected': buttonFace(buttonFaces.yellow),
          '&.MuiPaginationItem-ellipsis': { minWidth: 20, padding: 0 },
          [theme.breakpoints.down('sm')]: { height: 44, minWidth: 44, padding: '0 6px', ...medium },
        },
      },
    },

    // Toggle buttons (the detail page's Normal / Shiny): cream pixel buttons, and the
    // chosen one turns yellow, like the current page in the pagination.
    MuiToggleButton: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          minHeight: 52,
          padding: '0 20px',
          borderRadius: 0,
          color: colors.ink,
          transition: 'none',
          ...pixelButton(buttonFaces.cream),
          '&.Mui-selected, &.Mui-selected:hover': buttonFace(buttonFaces.yellow),
        },
      },
    },
    MuiToggleButtonGroup: {
      styleOverrides: {
        // MUI joins grouped buttons into one bar (shared borders, no gaps); ours stay separate.
        grouped: { '&&': { margin: 0, border: 0, borderRadius: 0 } },
      },
    },

    // Every surface (cards, dialogs, menus, alerts, snackbars) is a cream panel with the pixel outline.
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none', // no Material elevation tint
          border: 0,
          boxShadow: pixelOutline(),
        },
      },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
    },

    // Loading placeholders: the design's pale blue blocks, square, and still for users
    // who ask their system for less motion.
    // Selects (the Pokédex's TYPE filter): as tall as a text field. MUI sets the select's
    // height with a more specific selector, so this uses the same one to win.
    MuiSelect: {
      styleOverrides: {
        select: {
          '&.MuiSelect-select': { height: 48, minHeight: 0, display: 'flex', alignItems: 'center', paddingTop: 0, paddingBottom: 0 },
        },
      },
    },
    // Options in a select's menu: the chosen one in pale yellow (instead of a tint of red).
    MuiMenuItem: {
      styleOverrides: {
        root: {
          '&.Mui-selected, &.Mui-selected:hover, &.Mui-selected.Mui-focusVisible': { backgroundColor: colors.highlight },
        },
      },
    },

    // Dialogs (states.png): the page dims behind ink at 72 % (measured on the design),
    // and the window is a square pixel panel, like every Paper.
    MuiDialog: {
      styleOverrides: {
        backdrop: { backgroundColor: 'rgba(30, 35, 71, 0.72)' },
        paper: { margin: 16, width: 'calc(100% - 32px)' },
      },
    },

    MuiSkeleton: {
      defaultProps: { variant: 'rectangular' },
      styleOverrides: {
        root: {
          backgroundColor: '#C3D0EC',
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        },
      },
    },

    // This app only runs in the browser, so useMediaQuery can read the screen size on the
    // very first render (no "phone layout, then desktop layout" flicker).
    MuiUseMediaQuery: {
      defaultProps: { noSsr: true },
    },

    // Chips (type labels, "On team", "Hidden", the team count): square, bold, uppercase,
    // 20 px tall, with a 2 px pixel outline. size="small" is the tighter version for phone cards.
    MuiChip: {
      styleOverrides: {
        root: {
          height: 20,
          borderRadius: 0,
          fontSize: '1rem',
          lineHeight: 1,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '1px',
          boxShadow: pixelOutline(undefined, 2),
          variants: [{ props: { size: 'small' }, style: { letterSpacing: 0 } }],
        },
        label: {
          padding: '0 8px',
          variants: [{ props: { size: 'small' }, style: { padding: '0 5px' } }],
        },
      },
    },
  },
});

export default theme;
