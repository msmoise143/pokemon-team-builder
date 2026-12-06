import { createTheme } from '@mui/material/styles';
import pixelOperator from '../assets/fonts/PixelOperator.woff2';
import pixelOperatorBold from '../assets/fonts/PixelOperator-Bold.woff2';
import forest from '../assets/backgrounds/forest.png';
import forestNight from '../assets/backgrounds/forest-night.png';
import grass from '../assets/backgrounds/grass.png';
import grassNight from '../assets/backgrounds/grass-night.png';

// ---- Colours ---------------------------------------------------------------------
// Design tokens from the Claude Design mockups (docs/design/ and the design's stylesheet).
//
// Day and night (dark mode, S3): most colours have a day value and a night value. They are
// listed in the two colour schemes below, and MUI turns each one into a CSS variable such as
// --mui-palette-pixel-panel. Switching mode only changes a class on <html> ("light"/"dark"),
// and every variable, so every component, updates at once without React re-rendering.

// The design's day (":root") and night (".night") values of the colours that change.
const day = {
  ink: '#1E2347', // pixel outlines; dark text on yellow
  bar: '#1E2347', // header and footer
  barEdge: '#0E1230', // their edges, and the outlines inside them
  column: '#DDE7F8', // the content column behind the panels
  columnInner: '#F8F4E6', // its inner border
  line: '#C3D2F0', // dotted dividers
  checker: '#E7EEFA', // checkered background behind sprites…
  checker2: '#D5E1F6', // …and its second square
  strip: '#2A55C2', // panel title strips
  field: '#FFFFFF', // inside text fields
  dashedEdge: '#7380B0', // "NO IMAGE" placeholders
  slot: '#F0F0EB', // empty team slots…
  slotEdge: '#4F5C8C', // …and their dashed border
  highlight: '#FFF1BD', // the team-full notice, the chosen menu option
  warn: '#C41212', // error text
  skeleton: '#C3D0EC', // loading placeholders
  pill: '#3F4456', // the dark capsule of a stat bar
  backdrop: 'rgba(30, 35, 71, 0.72)', // behind dialogs
  // Cream ("outlined") buttons and disabled buttons.
  button: { face: '#F8F4E6', top: '#FFFFFF', bottom: '#CFC6AA', text: '#1E2347', shadow: '#D6CEB4' },
  disabled: { face: '#C9CDE0', top: '#E6E8F1', bottom: '#A3A9C4', text: '#3F466E', shadow: '#E2E4EE' },
};
const night = {
  ink: '#0A0C1C',
  bar: '#141830',
  barEdge: '#080A18',
  column: '#141830',
  columnInner: '#2F365A',
  line: '#434C7C',
  checker: '#2C3354',
  checker2: '#252B4A',
  strip: '#2346A6',
  field: '#12162B',
  dashedEdge: '#7D88C0',
  slot: 'rgba(38, 43, 71, 0.78)',
  slotEdge: '#8A94C8',
  highlight: '#3B3519',
  warn: '#FF8A7A',
  skeleton: '#39406A',
  pill: '#151830',
  backdrop: 'rgba(4, 6, 16, 0.62)',
  button: { face: '#3B4374', top: '#56609A', bottom: '#232845', text: '#F2F0FA', shadow: '#151832' },
  disabled: { face: '#30344E', top: '#3B4060', bottom: '#22253A', text: '#9AA0C4', shadow: '#1A1D30' },
};

// How to use a colour in components: the variable, which holds the day or night value.
const pixelVar = (name) => `var(--mui-palette-pixel-${name})`;

export const colors = {
  // The same by day and by night.
  cream: '#F8F4E6', // light text on the strips, the header and red buttons
  cobalt: '#2A55C2', // the "i" of the team-full notice
  navy: '#1B3A8C', // shadow under text on the cobalt strips
  red: '#C41212', // main actions ("Add to team")
  yellow: '#E8B800', // active and selected ("Save name", current page)
  badge: '#FFD23F', // "On team" badge, the team total
  // Day or night.
  text: 'var(--mui-palette-text-primary)', // ink by day, near-white at night
  textMuted: 'var(--mui-palette-text-secondary)', // secondary text
  panel: 'var(--mui-palette-background-paper)', // panels and cards: cream by day, navy at night
  ...Object.fromEntries(Object.keys(day).map((name) => [name, pixelVar(name)])),
};

// ---- Typography ------------------------------------------------------------------
// Pixel Operator is drawn on a 16 px grid, so only 16, 32, 48 … px stay sharp.
// rem units keep text resizable when the user changes the browser's font size.
const small = { fontSize: '1rem', lineHeight: 1.25 }; // 16 px on 20 px lines
const large = { fontSize: '2rem', lineHeight: 1.125 }; // 32 px on 36 px lines
// The one exception: the mockups show card names and panel titles at 24 px.
const medium = { fontSize: '1.5rem', lineHeight: 1.1667 }; // 24 px on 28 px lines
// Headings are uppercase through CSS only: the text stays in normal case,
// so screen readers don't spell "POKÉDEX" out letter by letter.
const heading = { fontWeight: 700, textTransform: 'uppercase' };

// MUI's "sm" breakpoint: phones below it, everything else from it.
const fromSm = '@media (min-width: 600px)';
const belowSm = '@media (max-width: 599.95px)';

// ---- Helpers shared with components ------------------------------------------------
// Outlines and focus rings read their colour from CSS variables, with ink / the text colour
// as the fallback. CSS variables are inherited, so one line on a section recolours everything
// inside it: the ink header sets --pixel-outline and --focus-ring (see AppHeader).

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
// Sizes are strings on purpose: in MUI's sx, width: 1 would mean 100% and margin: -1 one
// spacing unit (-8 px).
export const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

// The coloured title strip at the top of every panel (cobalt), and of error boxes (red).
export const titleStrip = (background = colors.strip, color = colors.cream) => ({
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
export const dialogTitle = (background = colors.strip, shadow = colors.navy) => ({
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
const checkerSquares = `linear-gradient(45deg, ${colors.checker2} 25%, transparent 25%, transparent 75%, ${colors.checker2} 75%)`;
export const checkerboard = {
  backgroundColor: colors.checker,
  backgroundImage: `${checkerSquares}, ${checkerSquares}`,
  backgroundSize: '16px 16px',
  backgroundPosition: '0 0, 8px 8px',
};

// A pixel button face: a light top edge (4 px), the flat face, then a dark bottom edge (6 px).
export const buttonFace = ({ face, top, bottom, text, textShadow }) => ({
  color: text,
  textShadow: `2px 2px 0 ${textShadow}`,
  background: `linear-gradient(180deg, ${top} 0 4px, ${face} 4px calc(100% - 6px), ${bottom} calc(100% - 6px))`,
});

// Button faces from the design (the Buttons column in docs/design/states.png).
// Red and yellow are the same at night; cream and disabled have night versions.
const buttonVars = (name) => ({
  face: pixelVar(`${name}-face`),
  top: pixelVar(`${name}-top`),
  bottom: pixelVar(`${name}-bottom`),
  text: pixelVar(`${name}-text`),
  textShadow: pixelVar(`${name}-shadow`),
});
export const buttonFaces = {
  red: { face: colors.red, top: '#E5483E', bottom: '#8A0C0C', text: '#FFF8EC', textShadow: '#6E0808' },
  yellow: { face: colors.yellow, top: '#FFE06A', bottom: '#A88400', text: '#1E2347', textShadow: '#F8E8A0' },
  cream: buttonVars('button'),
  disabled: buttonVars('disabled'),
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

// The palette colours that are the same in both schemes.
const sharedPalette = {
  // getContrastText() picks a text colour with at least 4.5 : 1 contrast (WCAG AA).
  contrastThreshold: 4.5,
  primary: { main: colors.red, light: '#E5483E', dark: '#8A0C0C', contrastText: '#FFF8EC' },
  secondary: { main: colors.cobalt, dark: colors.navy, contrastText: colors.cream },
  // A custom colour, used as <Button color="accent">.
  accent: { main: colors.yellow, light: '#FFE06A', dark: '#A88400', contrastText: '#1E2347' },
  error: { main: colors.red, contrastText: '#FFF8EC' },
};

// ---- The theme ---------------------------------------------------------------------
const theme = createTheme({
  // CSS variables for every palette colour, switched by a class on <html>: "light" or "dark".
  cssVariables: { colorSchemeSelector: 'class' },
  colorSchemes: {
    light: {
      palette: {
        ...sharedPalette,
        text: { primary: day.ink, secondary: '#4A5280' },
        background: { default: '#7DAC72', paper: '#F8F4E6' }, // grass, cream
        divider: day.line,
        pixel: day,
      },
    },
    dark: {
      palette: {
        ...sharedPalette,
        text: { primary: '#ECEAF6', secondary: '#AEB6DC' },
        background: { default: '#24452F', paper: '#262B47' }, // night grass, navy panels
        divider: night.line,
        pixel: night,
      },
    },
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
  // By default it's the text colour: ink by day, near-white at night.
  focusVisible: { outlineColor: `var(--focus-ring, ${colors.text})`, outlineWidth: 3, outlineOffset: 4 },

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
          background: url(${grass}) 0 0 / 256px 256px repeat, #7DAC72;
          /* Keep the pixel font's hard edges, and never fake bold or italic. */
          -webkit-font-smoothing: none;
          font-synthesis: none;
        }
        .dark body {
          /* Night: the darker grass. */
          background: url(${grassNight}) 0 0 / 256px 256px repeat, #24452F;
        }
        ${fromSm} {
          body {
            /* 600 px and up: the forest scene, over the grass (pokedex-desktop.png). */
            background:
              url(${forest}) 50% 0 / 800px 680px repeat-x,
              url(${grass}) 0 0 / 256px 256px repeat,
              #7DAC72;
          }
          .dark body {
            /* Night: the same forest under a starry sky. */
            background:
              url(${forestNight}) 50% 0 / 800px 680px repeat-x,
              url(${grassNight}) 0 0 / 256px 256px repeat,
              #24452F;
          }
        }

        /* The same focus ring for plain elements (links, the skip link).
           MUI components get theirs from the focusVisible option above. */
        :focus-visible {
          outline: 3px solid var(--focus-ring, ${colors.text});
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
            // variant="outlined" → cream (navy at night): secondary actions ("Remove", "Cancel", nav links).
            { props: { variant: 'outlined' }, style: pixelButton(buttonFaces.cream) },
            // size="small" keeps the font on its 16 px grid (MUI's default would be 13 px).
            { props: { size: 'small' }, style: { ...small, minHeight: 36, padding: '0 12px' } },
          ],
        },
      },
    },

    // Text fields, as in the mockups: the label sits ABOVE a square white box (it doesn't float
    // inside the border), the box has the pixel outline plus a faint inner shadow, and errors
    // turn the outline red.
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
          color: colors.text,
          '&.Mui-focused, &.Mui-error': { color: colors.text },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: colors.field,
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
          '&::placeholder': { color: colors.textMuted, opacity: 1 },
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
            color: colors.warn, // red by day, a lighter red at night (readable on navy)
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
          [belowSm]: { height: 44, minWidth: 44, padding: '0 6px', ...medium },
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

    // Every surface (cards, dialogs, menus, alerts, snackbars) is a panel with the pixel outline:
    // cream by day, navy at night (the palette's background.paper).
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

    // Dialogs (states.png): the page dims behind ink at 72 % (measured on the design),
    // and the window is a square pixel panel, like every Paper.
    MuiDialog: {
      styleOverrides: {
        backdrop: { backgroundColor: colors.backdrop },
        paper: { margin: 16, width: 'calc(100% - 32px)' },
      },
    },

    // Loading placeholders: the design's pale blue blocks, square, and still for users
    // who ask their system for less motion.
    MuiSkeleton: {
      defaultProps: { variant: 'rectangular' },
      styleOverrides: {
        root: {
          backgroundColor: colors.skeleton,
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
