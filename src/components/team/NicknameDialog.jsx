import { Box, Button, Dialog, DialogTitle, TextField } from '@mui/material';
import { useRef, useState } from 'react';
import { dialogTitle } from '../../theme/theme.js';
import { validateNickname } from '../../utils/validation.js';

// "Nickname for Charizard" (states.png). The page decides what saving does:
// onSave(member, nickname). `member` is the team member being renamed.
//
// MUI's Dialog takes care of the hard parts: it moves focus inside when it opens, keeps
// Tab inside while open (a "focus trap"), closes on Escape, and puts focus back on the
// Nickname button when it closes.
export default function NicknameDialog({ open, member, onSave, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      {/* The form only exists while the dialog is open (MUI removes a closed dialog's
          content), so its field starts again from the saved nickname every time. */}
      {member && <NicknameForm key={member.id} member={member} onSave={onSave} onClose={onClose} />}
    </Dialog>
  );
}

function NicknameForm({ member, onSave, onClose }) {
  const [value, setValue] = useState(member.nickname);
  const [touched, setTouched] = useState(false); // as in TeamNameForm: errors after blur or Save
  const inputRef = useRef(null);
  const error = touched ? validateNickname(value) : '';

  function handleSubmit(event) {
    event.preventDefault();
    setTouched(true);
    if (validateNickname(value) !== '') {
      inputRef.current?.focus();
      return;
    }
    onSave(member, value.trim());
  }

  return (
    <Box component="form" noValidate onSubmit={handleSubmit}>
      {/* DialogTitle gets the id that the dialog's aria-labelledby points to. */}
      <DialogTitle sx={dialogTitle()}>Nickname for {member.displayName}</DialogTitle>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, px: 2.25, pt: 2.5, pb: 2.25 }}>
        <TextField
          autoFocus // the dialog opens with the cursor in the field
          label="Nickname (optional)"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          onBlur={() => setTouched(true)}
          inputRef={inputRef}
          error={error !== ''}
          helperText={error || `Up to 12 characters. Leave empty to use ${member.displayName}.`}
          autoComplete="off"
          fullWidth
          slotProps={{ htmlInput: { spellCheck: false } }}
        />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', flexWrap: 'wrap', gap: 1.5 }}>
          <Button variant="outlined" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Save
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
