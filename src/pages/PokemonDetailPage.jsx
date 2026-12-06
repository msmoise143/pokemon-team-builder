import { Box, Button, Grid, Stack, Typography } from '@mui/material';
import { Link as RouterLink, useLocation, useNavigate, useParams } from 'react-router';
import EmptyState from '../components/feedback/EmptyState.jsx';
import ErrorState from '../components/feedback/ErrorState.jsx';
import FeedbackSnackbar from '../components/feedback/FeedbackSnackbar.jsx';
import Panel from '../components/layout/Panel.jsx';
import ArtworkPanel from '../components/pokemon/ArtworkPanel.jsx';
import BaseStatsPanel from '../components/pokemon/BaseStatsPanel.jsx';
import PokemonDetailSkeleton from '../components/pokemon/PokemonDetailSkeleton.jsx';
import ProfilePanel from '../components/pokemon/ProfilePanel.jsx';
import TypeChip from '../components/pokemon/TypeChip.jsx';
import TeamFullNotice from '../components/team/TeamFullNotice.jsx';
import TeamToggleButton from '../components/team/TeamToggleButton.jsx';
import { useFeedback } from '../hooks/useFeedback.js';
import { usePokemon } from '../hooks/usePokemon.js';
import { useTeam } from '../hooks/useTeam.js';
import { colors, pixelOutline, visuallyHidden } from '../theme/theme.js';
import { typeColor, typeTextColor } from '../theme/typeColors.js';
import { formatDexNumber, formatName } from '../utils/format.js';

export default function PokemonDetailPage() {
  // The ":name" part of /pokemon/:name. pokemonUrl() lower-cases it, so /pokemon/Pikachu works too.
  const { name } = useParams();
  const { pokemon, status, error, retry } = usePokemon(name);
  // Hooks must run on every render, so these sit above the early returns below.
  const [feedback, showFeedback] = useFeedback();
  const { isFull, isInTeam } = useTeam();

  if (status === 'error' && error.status === 404) {
    // No such Pokémon: retrying won't help, so offer the way back instead (testing.md E5).
    return (
      <>
        <title>Pokémon not found · Pokémon Team Builder</title>
        <EmptyState
          icon={<QuestionMark />}
          title={`We couldn't find a Pokémon called "${name}".`}
          titleComponent="h1"
          titleSize="small"
          action={
            <Button variant="contained" component={RouterLink} to="/">
              Back to Pokédex
            </Button>
          }
        />
      </>
    );
  }

  if (status === 'error') {
    // Anything else (offline, server error) may work on a second try.
    return (
      <>
        <title>Couldn&apos;t load Pokémon · Pokémon Team Builder</title>
        <ErrorState
          titleComponent="h1"
          message="We couldn't load this Pokémon. Check your connection and try again."
          onRetry={retry}
        />
      </>
    );
  }

  if (status !== 'success') {
    return (
      <>
        <title>{`${formatName(name)} · Pokémon Team Builder`}</title>
        {/* Every page has an h1: while loading, this one is for screen readers only. */}
        <Typography component="h1" sx={visuallyHidden}>
          Loading Pokémon…
        </Typography>
        <PokemonDetailSkeleton />
      </>
    );
  }

  const mainType = pokemon.types[0];

  return (
    <>
      <title>{`${pokemon.displayName} · Pokémon Team Builder`}</title>
      <Stack spacing={3}>
        {/* The header panel from detail-desktop.png: the strip takes the main type's colour. */}
        <Panel
          title={pokemon.displayName}
          titleComponent="h1"
          stripColor={typeColor(mainType)}
          stripTextColor={typeTextColor(mainType)}
          aside={
            <Typography
              component="span"
              sx={{ flex: 'none', fontWeight: 700, fontSize: { xs: '1rem', sm: '2rem' }, lineHeight: 1.125 }}
            >
              {formatDexNumber(pokemon.id)}
            </Typography>
          }
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: { xs: 'flex-start', sm: 'center' },
              justifyContent: 'space-between',
              gap: 2,
              px: 2.5,
              py: 2.25,
            }}
          >
            <BackToPokedexButton />
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              {pokemon.types.map((type) => (
                <TypeChip key={type} type={type} />
              ))}
            </Box>
            <TeamToggleButton
              pokemon={pokemon}
              onChange={showFeedback}
              sx={{ width: { xs: '100%', sm: 'auto' } }} // full width when stacked on phones
            />
          </Box>
        </Panel>

        {/* Explains the disabled "Team full" button (testing.md E8). */}
        {isFull && !isInTeam(pokemon.id) && <TeamFullNotice />}

        {/* Two columns from 900 px (artwork 5/12, details 7/12), stacked on phones. */}
        <Grid container spacing={3} sx={{ alignItems: 'flex-start' }}>
          <Grid size={{ xs: 12, md: 5 }}>
            {/* key: a different Pokémon starts again with its normal artwork. */}
            <ArtworkPanel key={pokemon.id} pokemon={pokemon} />
          </Grid>
          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={3}>
              <ProfilePanel pokemon={pokemon} />
              <BaseStatsPanel pokemon={pokemon} />
            </Stack>
          </Grid>
        </Grid>
      </Stack>
      <FeedbackSnackbar {...feedback} />
    </>
  );
}

// "Back to Pokédex". If we came from the Pokédex grid (its cards mark their links), going
// back in history returns to the exact search and page. Otherwise (a bookmark, a link
// from elsewhere) it opens the Pokédex. It's a real link either way, so it also works
// with middle-click / "open in new tab".
function BackToPokedexButton() {
  const location = useLocation();
  const navigate = useNavigate();
  const cameFromPokedex = location.state?.fromPokedex === true;

  function handleClick(event) {
    if (cameFromPokedex) {
      event.preventDefault();
      navigate(-1);
    }
  }

  return (
    <Button variant="outlined" component={RouterLink} to="/" onClick={handleClick}>
      Back to Pokédex
    </Button>
  );
}

// The yellow "?" square from "Detail · unknown Pokémon" in states.png.
function QuestionMark() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 44,
        height: 44,
        bgcolor: colors.badge,
        color: colors.ink,
        fontSize: '2rem',
        fontWeight: 700,
        boxShadow: pixelOutline(undefined, 2),
      }}
    >
      ?
    </Box>
  );
}
