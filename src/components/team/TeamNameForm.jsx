import { Box, Button, TextField } from '@mui/material';
import { useRef, useState } from 'react';
import { validateTeamName } from '../../utils/validation.js';

const HINT = "3–24 characters. Letters, numbers, spaces, - and ' only.";

// Where the buttons line up with the input in the row layout: the label above the input
// is 28 px tall (20 px text + 8 px gap), and the 52 px buttons are centred on the 48 px input.
const BUTTON_OFFSET = '26px';

// The team name field and Save button (team-desktop.png; the error in states.png).
// The page decides what saving does: onSave(trimmedName).
// `children`: more buttons after Save name, in the same row (the page's Clear team).
// The field is "controlled": React state holds its text, and the field shows that state.
export default function TeamNameForm({ initialName, onSave, children }) {
  const [value, setValue] = useState(initialName);
  // No error is shown while someone is still typing their first attempt. Once they leave
  // the field (blur) or press Save, it's "touched", and errors then update as they type.
  const [touched, setTouched] = useState(false);
  const inputRef = useRef(null);

  // When the saved name changes, start again from it. This "adjusts state while rendering"
  // (as the Pokédex search box does) instead of the usual key={team.name} on the form:
  // a new key makes React throw the form away and build a new one, and the Save button
  // that a keyboard user just pressed would disappear with it, dropping their focus.
  const [lastInitialName, setLastInitialName] = useState(initialName);
  if (initialName !== lastInitialName) {
    setLastInitialName(initialName);
    setValue(initialName);
    setTouched(false);
  }

  const error = touched ? validateTeamName(value) : '';

  function handleSubmit(event) {
    event.preventDefault(); // handle it here instead of reloading the page
    setTouched(true);
    if (validateTeamName(value) !== '') {
      // Back to the field: screen readers then read its label, "invalid" and the error.
      inputRef.current?.focus();
      return;
    }
    const name = value.trim();
    setValue(name);
    onSave(name);
  }

  return (
    <Box
      component="form"
      noValidate // our own messages instead of the browser's pop-ups
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'stretch', md: 'flex-start' },
        gap: { xs: 2, md: 2.5 },
      }}
    >
      <TextField
        label="Team name"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onBlur={() => setTouched(true)}
        inputRef={inputRef}
        error={error !== ''} // also sets aria-invalid="true" on the input
        helperText={error || HINT} // linked to the input with aria-describedby
        autoComplete="off"
        slotProps={{ htmlInput: { spellCheck: false } }}
        sx={{ flex: 1, minWidth: 0 }}
      />
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          gap: { xs: 2, md: 2.5 },
          mt: { md: BUTTON_OFFSET },
        }}
      >
        <Button type="submit" variant="contained" color="accent">
          Save name
        </Button>
        {children}
      </Box>
    </Box>
  );
}
