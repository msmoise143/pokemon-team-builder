import { MenuItem, TextField } from '@mui/material';
import { TYPES } from '../../data/types.js';
import { formatName } from '../../utils/format.js';
import { PixelArrowDownIcon } from '../icons/PixelIcons.jsx';

// A–Z, so a type is easy to find in the list.
const OPTIONS = [...TYPES].sort();

// The Pokédex's TYPE select (pokedex-desktop.png). Controlled: `value` is a type name or
// '' for "All types"; onChange(newValue) gets the user's choice.
// MUI's select is keyboard friendly: Enter/Space or the arrow keys open it, the arrows
// move through the types, typing a letter jumps to it, and Escape closes it.
export default function TypeFilter({ value, onChange }) {
  return (
    <TextField
      select
      label="Type"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      slotProps={{
        select: {
          displayEmpty: true, // show "All types" for the empty value instead of a blank box
          IconComponent: PixelArrowDownIcon,
          MenuProps: { slotProps: { paper: { sx: { mt: 1, maxHeight: 360 } } } },
        },
      }}
      sx={{
        width: { xs: '100%', sm: 245 },
        flex: 'none',
        // The pixel ▼: 14 × 8, ink, 14 px from the right edge (it turns over while open).
        '& .MuiSelect-icon': { width: 14, height: 8, right: 14, top: 'calc(50% - 4px)', color: 'text.primary' },
      }}
    >
      <MenuItem value="">All types</MenuItem>
      {OPTIONS.map((type) => (
        <MenuItem key={type} value={type}>
          {formatName(type)}
        </MenuItem>
      ))}
    </TextField>
  );
}
