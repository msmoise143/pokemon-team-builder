import { Button } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';
import { PixelMoonIcon, PixelSunIcon } from '../icons/PixelIcons.jsx';

// The header's day / night switch (S3), as in the design: a square pixel button with a moon
// by day and a sun at night.
// MUI's useColorScheme() does the work: setMode() puts "light" or "dark" on <html>, which
// switches every colour variable in the theme, and saves the choice in localStorage.
// Until the user chooses, mode is 'system': the app follows the device's dark-mode setting.
export default function ColorModeButton({ sx }) {
  const { mode, systemMode, setMode } = useColorScheme();
  if (!mode) return null; // not known yet (only possible before the theme is ready)

  const isNight = (mode === 'system' ? systemMode : mode) === 'dark';
  const Icon = isNight ? PixelSunIcon : PixelMoonIcon;

  return (
    <Button
      variant="outlined"
      // The name says what pressing it will do (the design's wording).
      aria-label={isNight ? 'Switch to day mode' : 'Switch to night mode'}
      onClick={() => setMode(isNight ? 'light' : 'dark')}
      sx={{ minWidth: 52, width: 52, px: 0, ...sx }}
    >
      <Icon sx={{ fontSize: 24 }} />
    </Button>
  );
}
