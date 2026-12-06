import { Alert, Snackbar } from '@mui/material';
import { colors } from '../../theme/theme.js';
import { PixelCheckIcon, PixelCloseIcon } from '../icons/PixelIcons.jsx';

// A short success message at the bottom of the screen ("Snackbar · added to team" in
// states.png). It hides itself after 3 seconds, or when ✕ is pressed.
// Props come from useFeedback(): open, message, id, onClose.
export default function FeedbackSnackbar({ open, message, id, onClose }) {
  function handleClose(event, reason) {
    // A click elsewhere on the page shouldn't hide the message before it's been read.
    if (reason === 'clickaway') return;
    onClose();
  }

  return (
    <Snackbar
      key={id} // a new message starts a new snackbar (and a new 3-second timer)
      open={open}
      autoHideDuration={3000}
      onClose={handleClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
    >
      <Alert
        role="status" // polite: announced after the screen reader finishes what it's saying
        icon={<PixelCheckIcon sx={{ fontSize: 16, color: colors.badge }} />}
        onClose={onClose}
        closeText="Dismiss message" // the ✕ button's accessible name
        slots={{ closeIcon: PixelCloseIcon }}
        sx={{
          alignItems: 'center',
          bgcolor: colors.bar,
          color: colors.cream,
          fontWeight: 700,
          // On ink, use the darker outline and a cream focus ring (like the header).
          '--pixel-outline': colors.barEdge,
          '--focus-ring': colors.cream,
          '& .MuiAlert-icon': { opacity: 1, py: 0 },
          '& .MuiAlert-action .MuiIconButton-root': { width: 44, height: 44, borderRadius: 0, color: colors.cream },
          '& .MuiAlert-action .MuiSvgIcon-root': { fontSize: 14 },
        }}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}
