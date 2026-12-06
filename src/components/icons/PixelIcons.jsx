import { SvgIcon } from '@mui/material';

// Small pixel-art icons that match the design (Material icons are smooth and round).
// Drawn on a tiny grid; shapeRendering="crispEdges" keeps every pixel square when scaled.
// They're decoration: the button or field around them carries the accessible name.

// The magnifier from the design's search field.
export function PixelSearchIcon(props) {
  return (
    <SvgIcon viewBox="0 0 14 14" shapeRendering="crispEdges" fillRule="evenodd" {...props}>
      <path d="M4 1h5v1h1v1h1v5h-1v1H9v1H4V9H3V8H2V3h1V2h1z M5 3v1H4v3h1v1h3V7h1V4H8V3z M9 9h2v1h1v1h1v2h-2v-1h-1v-1H9z" />
    </SvgIcon>
  );
}

// A pixel ✓ for success messages (the snackbar in states.png).
export function PixelCheckIcon(props) {
  return (
    <SvgIcon viewBox="0 0 12 12" shapeRendering="crispEdges" {...props}>
      <path d="M9 2h2v2H9z M8 4h2v1H8z M7 5h2v1H7z M1 6h2v1H1z M6 6h2v1H6z M2 7h2v1H2z M5 7h2v1H5z M3 8h3v1H3z M4 9h1v1H4z" />
    </SvgIcon>
  );
}

// A pixel ✕ for "clear" and "close" buttons.
export function PixelCloseIcon(props) {
  return (
    <SvgIcon viewBox="0 0 12 12" shapeRendering="crispEdges" {...props}>
      <path d="M1 1h2v1H1z M9 1h2v1H9z M2 2h2v1H2z M8 2h2v1H8z M3 3h2v1H3z M7 3h2v1H7z M4 4h4v1H4z M5 5h2v2H5z M4 7h4v1H4z M3 8h2v1H3z M7 8h2v1H7z M2 9h2v1H2z M8 9h2v1H8z M1 10h2v1H1z M9 10h2v1H9z" />
    </SvgIcon>
  );
}

// A pixel + for the empty team slots (team-desktop.png): 26 × 26 with 6 px arms.
export function PixelPlusIcon(props) {
  return (
    <SvgIcon viewBox="0 0 26 26" shapeRendering="crispEdges" {...props}>
      <path d="M10 0h6v10h10v6H16v10h-6V16H0v-6h10z" />
    </SvgIcon>
  );
}

// Six dashed "slots" (3 × 2), each drawn as four corner brackets: the empty-team icon
// in states.png. Squares are 22 px with 8 px gaps; each bracket is 7 px long and 3 px thick.
const SLOT_CORNERS = [0, 30, 60]
  .flatMap((x) => [0, 30].map((y) => [x, y]))
  .map(
    ([x, y]) =>
      `M${x} ${y}h7v3h-4v4h-3z` + // top left
      `M${x + 15} ${y}h7v7h-3v-4h-4z` + // top right
      `M${x} ${y + 15}h3v4h4v3h-7z` + // bottom left
      `M${x + 19} ${y + 15}h3v7h-7v-3h4z`, // bottom right
  )
  .join('');

export function PixelEmptyTeamIcon(props) {
  return (
    <SvgIcon viewBox="0 0 82 52" shapeRendering="crispEdges" {...props}>
      <path d={SLOT_CORNERS} />
    </SvgIcon>
  );
}

// A stepped pixel ▼ for the type select (pokedex-desktop.png): 14 × 8.
export function PixelArrowDownIcon(props) {
  return (
    <SvgIcon viewBox="0 0 14 8" shapeRendering="crispEdges" {...props}>
      <path d="M0 0h14v2h-2v2h-2v2h-2v2H6V6H4V4H2V2H0z" />
    </SvgIcon>
  );
}

// The header's night-mode button (from the design): a pixel moon by day…
export function PixelMoonIcon(props) {
  return (
    <SvgIcon viewBox="0 0 12 12" shapeRendering="crispEdges" {...props}>
      <path d="M4 1h6v1H4zM3 2h5v1H3zM2 3h5v1H2zM2 4h4v1H2zM1 5h5v2H1zM2 7h4v1H2zM2 8h5v1H2zM3 9h5v1H3zM4 10h6v1H4z" />
    </SvgIcon>
  );
}

// …and a pixel sun at night.
export function PixelSunIcon(props) {
  return (
    <SvgIcon viewBox="0 0 12 12" shapeRendering="crispEdges" {...props}>
      <path d="M5 0h2v2H5zM5 10h2v2H5zM0 5h2v2H0zM10 5h2v2h-2zM1 1h2v2H1zM9 1h2v2H9zM1 9h2v2H1zM9 9h2v2H9zM4 3h4v1H4zM3 4h6v4H3zM4 8h4v1H4z" />
    </SvgIcon>
  );
}
