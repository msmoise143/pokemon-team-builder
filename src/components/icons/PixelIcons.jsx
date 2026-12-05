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
