import { IconButton, InputAdornment, TextField } from '@mui/material';
import { useRef } from 'react';
import { MAX_SEARCH_LENGTH, searchError } from '../../utils/search.js';
import { PixelCloseIcon, PixelSearchIcon } from '../icons/PixelIcons.jsx';

// The Pokédex search box. Controlled: the parent owns `value` and gets every change
// through onChange. It only shows the state; the parent decides when to search.
// Optional: onClear (what the ✕ button does; by default it empties the box) and
// inputRef (so the parent can also move focus into the box).
export default function SearchBar({ value, onChange, onClear, inputRef }) {
  const ownRef = useRef(null);
  const ref = inputRef ?? ownRef;
  const error = searchError(value); // '' when the text is fine

  function clear() {
    if (onClear) onClear();
    else onChange('');
    // The Clear button disappears once the box is empty, so put focus back in the box
    // (otherwise keyboard users would be dropped at the top of the page).
    ref.current?.focus();
  }

  return (
    <TextField
      label="Search by name or number"
      type="search"
      placeholder="e.g. char or 25"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      inputRef={ref}
      error={Boolean(error)}
      // MUI links this text to the field (aria-describedby) and marks the field aria-invalid.
      helperText={error || undefined}
      autoComplete="off"
      fullWidth
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <PixelSearchIcon sx={{ color: 'text.primary' }} />
            </InputAdornment>
          ),
          endAdornment: value && (
            <InputAdornment position="end">
              {/* 44 × 44: a comfortable target for a finger (it fits inside the 48 px field). */}
              <IconButton aria-label="Clear search" onClick={clear} edge="end" disableRipple sx={{ borderRadius: 0, width: 44, height: 44 }}>
                <PixelCloseIcon sx={{ fontSize: 18, color: 'text.primary' }} />
              </IconButton>
            </InputAdornment>
          ),
        },
        htmlInput: { maxLength: MAX_SEARCH_LENGTH, spellCheck: false },
      }}
    />
  );
}
