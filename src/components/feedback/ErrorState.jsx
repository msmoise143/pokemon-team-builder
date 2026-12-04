import { Alert, AlertTitle, Box, Button, Typography } from '@mui/material';
import { colors, pixelOutline, titleStrip } from '../../theme/theme.js';

// An error with a Retry button, in the two styles from states.png:
// - full: a red "Connection problem" strip, the message, and a red Retry button
// - compact (for one card): "! Couldn't load #0025" and a cream Retry button
// MUI's Alert gives it role="alert", so screen readers announce it as soon as it appears.
export default function ErrorState({
  message,
  onRetry,
  title = 'Connection problem',
  titleComponent = 'h2', // 'h1' when the error is all the page shows
  compact = false,
  retryLabel, // a fuller name for the button, e.g. "Retry loading #0025"
}) {
  const panelColors = { bgcolor: 'background.paper', color: 'text.primary' };

  if (compact) {
    return (
      <Alert
        severity="error"
        icon={
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              bgcolor: colors.badge,
              color: colors.ink,
              fontWeight: 700,
              boxShadow: pixelOutline(undefined, 2),
            }}
          >
            !
          </Box>
        }
        action={
          <Button variant="outlined" onClick={onRetry} aria-label={retryLabel} sx={{ px: 1.75 }}>
            Retry
          </Button>
        }
        sx={{
          ...panelColors,
          alignItems: 'center',
          flexWrap: 'wrap', // on a narrow phone card the button drops below the text
          gap: 1.5,
          p: 2,
          '& .MuiAlert-icon': { m: 0, p: 0, opacity: 1 },
          '& .MuiAlert-message': { flex: 1, minWidth: 90, p: 0, fontWeight: 700 },
          '& .MuiAlert-action': { m: 0, p: 0 },
        }}
      >
        {message}
      </Alert>
    );
  }

  return (
    <Alert
      severity="error"
      icon={false}
      sx={{ ...panelColors, display: 'block', p: 0, '& .MuiAlert-message': { p: 0, overflow: 'visible' } }}
    >
      <AlertTitle
        component={titleComponent}
        variant="h3"
        sx={{
          ...titleStrip(colors.red),
          justifyContent: 'flex-start',
          gap: 1.25,
          m: 0,
          letterSpacing: '2px',
          textShadow: '1px 1px 0 #6E0808',
        }}
      >
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: 'none',
            width: 20,
            height: 20,
            bgcolor: colors.cream,
            color: colors.red,
            fontSize: '1rem',
            textShadow: 'none',
          }}
        >
          !
        </Box>
        {title}
      </AlertTitle>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 2.25, px: 2.25, pt: 2.5, pb: 2.75 }}>
        <Typography>{message}</Typography>
        <Button variant="contained" onClick={onRetry}>
          Retry
        </Button>
      </Box>
    </Alert>
  );
}
