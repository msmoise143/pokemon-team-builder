import { Box, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { useState } from 'react';
import { checkerboard, colors } from '../../theme/theme.js';
import Panel from '../layout/Panel.jsx';

// "Official artwork" on the checkered background (detail-desktop.png, without the pedestal),
// with the design's Normal / Shiny buttons underneath (S2).
// If a Pokémon has no artwork, or it fails to load, its sprite is shown instead (at 2×, with
// square pixels); if that's missing or fails too, a "No image" placeholder. The sprite has the
// normal colours, so a shiny picture that fails shows the placeholder instead.
export default function ArtworkPanel({ pokemon }) {
  const [style, setStyle] = useState('normal'); // 'normal' or 'shiny'
  const [failed, setFailed] = useState([]); // picture addresses that didn't load
  const { normal, shiny } = pokemon.artwork;
  // Only offered when both pictures exist (a few Pokémon have no shiny artwork).
  const canToggle = Boolean(normal && shiny);
  const showShiny = canToggle && style === 'shiny';

  const artwork = showShiny ? shiny : normal;
  // The first picture that exists and hasn't failed: the artwork, else (for Normal) the sprite.
  const choices = showShiny ? [shiny] : [normal, pokemon.sprite];
  const src = choices.find((url) => url && !failed.includes(url));
  const isArtwork = Boolean(src) && src === artwork;
  // The alt text says which picture it is, so it changes with the buttons.
  const alt = isArtwork
    ? `${showShiny ? 'Shiny official artwork' : 'Official artwork'} of ${pokemon.displayName}`
    : `Sprite of ${pokemon.displayName}`;

  return (
    <Panel title="Official artwork">
      <Box
        sx={{
          ...checkerboard,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: { xs: 260, sm: 360 },
          p: { xs: 3, sm: 4.5 },
        }}
      >
        {src ? (
          <Box
            component="img"
            src={src}
            alt={alt}
            onError={() => setFailed((list) => [...list, src])} // try the next picture
            width={isArtwork ? 475 : 192} // reserves the space while the image loads
            height={isArtwork ? 475 : 192}
            sx={{
              display: 'block',
              width: '100%',
              maxWidth: isArtwork ? 280 : 192,
              height: 'auto',
              ...(!isArtwork && { imageRendering: 'pixelated' }),
            }}
          />
        ) : (
          <Box
            role="img"
            aria-label="No image available"
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 200,
              height: 200,
              border: `2px dashed ${colors.dashedEdge}`,
              color: colors.textMuted,
              fontWeight: 700,
            }}
          >
            NO IMAGE
          </Box>
        )}
      </Box>

      {canToggle && (
        <Box sx={{ borderTop: `3px solid ${colors.ink}`, px: 2.25, py: 2 }}>
          {/* A named group of two toggle buttons: each has aria-pressed, so screen readers
              hear "Artwork style, group · Normal, toggle button, pressed". */}
          <ToggleButtonGroup
            exclusive
            value={style}
            // Clicking the chosen button again gives null: ignore it, one style is always shown.
            onChange={(event, newStyle) => newStyle && setStyle(newStyle)}
            aria-label="Artwork style"
            fullWidth
            sx={{ gap: 1.75 }}
          >
            <ToggleButton value="normal">Normal</ToggleButton>
            <ToggleButton value="shiny">Shiny</ToggleButton>
          </ToggleButtonGroup>
        </Box>
      )}
    </Panel>
  );
}
