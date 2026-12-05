import { Box, Card, CardActionArea, CardActions, Chip, Typography, useMediaQuery } from '@mui/material';
import { useId } from 'react';
import { Link as RouterLink } from 'react-router';
import { useTeam } from '../../hooks/useTeam.js';
import TeamToggleButton from '../team/TeamToggleButton.jsx';
import { colors, scanlines } from '../../theme/theme.js';
import { typeColor, typeTextColor } from '../../theme/typeColors.js';
import { formatDexNumber } from '../../utils/format.js';
import { STATS } from '../../utils/stats.js';
import {
  cardActionsSx,
  cardBodySx,
  spriteAreaSx,
  spriteSize,
  titleBarSx,
  totalRowSx,
} from './cardStyles.js';
import StatBar from './StatBar.jsx';
import TypeChip from './TypeChip.jsx';

// One Pokémon in the grid (see pokedex-desktop.png). The data comes in through props;
// whether it's in the team comes from useTeam().
// The top part is ONE link to the detail page. The team button goes in CardActions,
// BELOW the link and never inside it: a button inside a link is invalid HTML.
// onTeamChange(message) is called when the button adds or removes this Pokémon.
export default function PokemonCard({ pokemon, onTeamChange }) {
  const nameId = useId();
  const numberId = useId();
  const badgeId = useId();
  // Phones get the tighter chips, stat labels and button text from pokedex-mobile.png.
  const compact = useMediaQuery((theme) => theme.breakpoints.down('sm'));
  const { isInTeam } = useTeam();
  const inTeam = isInTeam(pokemon.id);
  const mainType = pokemon.types[0];

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardActionArea
        component={RouterLink}
        to={`/pokemon/${pokemon.name}`}
        // Tells the detail page we came from the Pokédex, so its "Back to Pokédex" button can
        // simply go back in history and land on the same search and page.
        state={{ fromPokedex: true }}
        // Name the link "Charizard #0006" (+ "On team") only, instead of every chip and stat inside it.
        aria-labelledby={inTeam ? `${nameId} ${numberId} ${badgeId}` : `${nameId} ${numberId}`}
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          justifyContent: 'flex-start',
          '& .MuiCardActionArea-focusHighlight': { display: 'none' }, // no Material grey tint
          // The design's hover: a brighter title bar and an underlined name.
          '&:hover .card-title': { filter: 'brightness(1.08)' },
          '&:hover .card-name': { textDecoration: 'underline', textDecorationThickness: '2px' },
        }}
      >
        <Box
          className="card-title"
          sx={{
            ...titleBarSx,
            bgcolor: typeColor(mainType),
            color: typeTextColor(mainType),
            backgroundImage: scanlines(),
          }}
        >
          <Typography
            id={nameId}
            className="card-name"
            component="h3"
            variant="h3"
            noWrap // long names end in "…" instead of wrapping
            sx={{ letterSpacing: { xs: 0, sm: '1px' } }}
          >
            {pokemon.displayName}
          </Typography>
          <Typography id={numberId} component="span" sx={{ flex: 'none', fontWeight: 700 }}>
            {formatDexNumber(pokemon.id)}
          </Typography>
        </Box>

        <Box sx={spriteAreaSx}>
          {inTeam && (
            <Chip
              id={badgeId}
              label="On team"
              size={compact ? 'small' : 'medium'}
              sx={{
                position: 'absolute',
                top: { xs: 8, sm: 14 },
                right: { xs: 8, sm: 16 },
                bgcolor: colors.badge,
                color: colors.ink,
              }}
            />
          )}
          {pokemon.sprite ? (
            <Box
              component="img"
              src={pokemon.sprite}
              alt="" // the link already says the name, so the image isn't read twice
              width={192} // reserves the space before the image loads (no layout jump)
              height={192}
              loading="lazy"
              // "pixelated" scales with hard square pixels instead of blurring them.
              sx={{ width: spriteSize, height: spriteSize, imageRendering: 'pixelated' }}
            />
          ) : (
            <Box
              role="img"
              aria-label="No image available"
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: { xs: 96, sm: 128 },
                height: { xs: 96, sm: 128 },
                border: '2px dashed #7380B0',
                color: colors.inkMuted,
                fontWeight: 700,
                textAlign: 'center',
              }}
            >
              NO IMAGE
            </Box>
          )}
        </Box>

        <Box sx={cardBodySx}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, mb: 1.5 }}>
            {pokemon.types.map((type) => (
              <TypeChip key={type} type={type} size={compact ? 'small' : 'medium'} />
            ))}
          </Box>
          {STATS.map((stat) => (
            <StatBar
              key={stat.key}
              shortLabel={stat.shortLabel}
              label={stat.label}
              value={pokemon.stats[stat.key]}
              size={compact ? 'small' : 'medium'}
            />
          ))}
          <Box sx={totalRowSx}>
            <Box component="span" sx={{ textTransform: 'uppercase', letterSpacing: '1px' }}>
              Total
            </Box>
            <span>{pokemon.baseStatTotal}</span>
          </Box>
        </Box>
      </CardActionArea>

      <CardActions sx={cardActionsSx}>
        <TeamToggleButton pokemon={pokemon} onChange={onTeamChange} short={compact} fullWidth />
      </CardActions>
    </Card>
  );
}
