import { Chip } from '@mui/material';
import { typeColor, typeTextColor } from '../../theme/typeColors.js';
import { formatName } from '../../utils/format.js';

// A coloured type label, e.g. FIRE. The shape comes from the MuiChip theme override;
// this component adds the type's colour and readable text on top.
// The label is "Fire" (shown uppercase by CSS), so screen readers say "Fire", not "F-I-R-E".
export default function TypeChip({ type, size = 'medium' }) {
  return (
    <Chip
      label={formatName(type)}
      size={size}
      sx={{ bgcolor: typeColor(type), color: typeTextColor(type) }}
    />
  );
}
