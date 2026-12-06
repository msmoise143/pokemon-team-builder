import { Box, Button, Card, CardActions, Link, Typography, useMediaQuery } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { colors, scanlines } from '../../theme/theme.js';
import { typeColor, typeTextColor } from '../../theme/typeColors.js';
import { formatMemberName } from '../../utils/format.js';
import { CardSprite, CardStats } from '../pokemon/CardParts.jsx';
import { cardActionsSx, cardLinkSx, cardSx, titleBarSx } from '../pokemon/cardStyles.js';

// One team member (team-desktop.png): the Pokédex card's layout, titled with the
// nickname ("Blaze (Charizard)"), and Nickname / Remove buttons instead of Add.
// The page decides what the buttons do: onRemove(member), onEditNickname(member).
// Without onEditNickname, the Nickname button isn't shown.
export default function TeamMemberCard({ member, onRemove, onEditNickname }) {
  const compact = useMediaQuery((theme) => theme.breakpoints.down('sm'));
  const mainType = member.types[0];
  const name = formatMemberName(member);

  return (
    <Card sx={cardSx}>
      <Box
        className="card-title"
        sx={{ ...titleBarSx, bgcolor: typeColor(mainType), color: typeTextColor(mainType), backgroundImage: scanlines() }}
      >
        {/* 16 px (the h4 style), as in the design: names with a nickname are long. */}
        <Typography component="h3" variant="h4" noWrap>
          {/* The name is the link, stretched over the whole card (see cardSx). */}
          <Link component={RouterLink} to={`/pokemon/${member.name}`} className="card-link" sx={cardLinkSx}>
            {name}
          </Link>
        </Typography>
      </Box>
      <CardSprite sprite={member.sprite} />
      <CardStats types={member.types} stats={member.stats} compact={compact} />

      <CardActions disableSpacing sx={{ ...cardActionsSx, flexDirection: 'column', alignItems: 'stretch', gap: 1.25 }}>
        {onEditNickname && (
          <Button
            variant="outlined"
            aria-label={`Edit nickname for ${member.displayName}`}
            onClick={() => onEditNickname(member)}
          >
            Nickname
          </Button>
        )}
        <Button
          variant="outlined"
          aria-label={`Remove ${name} from team`}
          onClick={() => onRemove(member)}
          sx={{ color: colors.warn }} // red text: this one takes something away (lighter red at night)
        >
          Remove
        </Button>
      </CardActions>
    </Card>
  );
}
