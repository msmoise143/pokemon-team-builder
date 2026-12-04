import { Box } from '@mui/material';
import { checkerboard, colors } from '../../theme/theme.js';
import Panel from '../layout/Panel.jsx';

// "Official artwork" on the checkered background (detail-desktop.png, without the pedestal).
// If a Pokémon has no artwork, its sprite is shown instead (at 2×, with square pixels);
// if it has neither, a "No image" placeholder.
export default function ArtworkPanel({ pokemon }) {
  const artwork = pokemon.artwork.normal;
  const src = artwork ?? pokemon.sprite;
  const alt = `${artwork ? 'Official artwork' : 'Sprite'} of ${pokemon.displayName}`;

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
            width={artwork ? 475 : 192} // reserves the space while the image loads
            height={artwork ? 475 : 192}
            sx={{
              display: 'block',
              width: '100%',
              maxWidth: artwork ? 280 : 192,
              height: 'auto',
              ...(!artwork && { imageRendering: 'pixelated' }),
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
              border: '2px dashed #7380B0',
              color: colors.inkMuted,
              fontWeight: 700,
            }}
          >
            NO IMAGE
          </Box>
        )}
      </Box>
      {/* Day 4 (S2): the Normal / Shiny toggle goes here, as in the design. */}
    </Panel>
  );
}
