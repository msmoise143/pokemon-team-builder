import { Box, Button, Dialog, DialogTitle, Typography } from '@mui/material';
import { useId } from 'react';
import { buttonFaces, colors, dialogTitle } from '../../theme/theme.js';

// "Are you sure?" before something that can't be undone ("Dialog · clear team" in
// states.png): a red title strip, a message, the safe choice, then the red one.
// - title, message: what will happen
// - cancelLabel / confirmLabel: name the choices by what they do ("Keep team" / "Clear team")
// - onConfirm: do it; onClose: don't (also Escape and a click outside)
export default function ConfirmDialog({ open, title, message, cancelLabel = 'Cancel', confirmLabel, onConfirm, onClose }) {
  const messageId = useId();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      // "alertdialog": a dialog that interrupts to ask for an answer. Screen readers read
      // the message (aria-describedby) as well as the title when it opens.
      role="alertdialog"
      aria-describedby={messageId}
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle sx={dialogTitle(colors.red, buttonFaces.red.textShadow)}>{title}</DialogTitle>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, px: 2.25, pt: 2.5, pb: 2.25 }}>
        <Typography id={messageId}>{message}</Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {/* Focus starts on the safe choice, so pressing Enter straight away loses nothing. */}
          <Button variant="outlined" autoFocus onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button variant="contained" onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </Box>
      </Box>
    </Dialog>
  );
}
