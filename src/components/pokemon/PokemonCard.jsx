import { Box, Card, CardActions, Chip, Link, Typography, useMediaQuery } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { useTeam } from '../../hooks/useTeam.js';
import TeamToggleButton from '../team/TeamToggleButton.jsx';
import { colors, scanlines } from '../../theme/theme.js';
import { typeColor, typeTextColor } from '../../theme/typeColors.js';
import { formatDexNumber } from '../../utils/format.js';
import { CardSprite, CardStats } from './CardParts.jsx';
import { cardActionsSx, cardLinkSx, cardSx, titleBarSx } from './cardStyles.js';

// One Pokémon in the grid (see pokedex-desktop.png). The data comes in through props;
// whether it's in the team comes from useTeam().
// The name is the link to the detail page, stretched over the whole card (see cardSx). The team
// button is NOT inside the link (a button inside a link is invalid HTML): it sits above it.
// onTeamChange(message) is called when the button adds or removes this Pokémon.
export default function PokemonCard({ pokemon, onTeamChange }) {
  // Phones get the tighter chips, stat labels and button text from pokedex-mobile.png.
  const compact = useMediaQuery((theme) => theme.breakpoints.down('sm'));
  const { isInTeam } = useTeam();
  const inTeam = isInTeam(pokemon.id);
  const mainType = pokemon.types[0];

  return (
    <Card sx={cardSx}>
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
          component="h3"
          variant="h3"
          noWrap // long names end in "…" instead of wrapping
          sx={{ letterSpacing: { xs: 0, sm: '1px' } }}
        >
          <Link
            component={RouterLink}
            to={`/pokemon/${pokemon.name}`}
            // Tells the detail page we came from the Pokédex, so its "Back to Pokédex" button can
            // simply go back in history and land on the same search and page.
            state={{ fromPokedex: true }}
            className="card-link"
            sx={cardLinkSx}
          >
            {pokemon.displayName}
          </Link>
        </Typography>
        <Typography component="span" sx={{ flex: 'none', fontWeight: 700 }}>
          {formatDexNumber(pokemon.id)}
        </Typography>
      </Box>

      <CardSprite sprite={pokemon.sprite}>
        {inTeam && (
          <Chip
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
      </CardSprite>

      <CardStats types={pokemon.types} stats={pokemon.stats} compact={compact} />

      <CardActions sx={cardActionsSx}>
        <TeamToggleButton pokemon={pokemon} onChange={onTeamChange} short={compact} fullWidth />
      </CardActions>
    </Card>
  );
}
