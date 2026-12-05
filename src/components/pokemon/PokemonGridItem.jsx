import ErrorState from '../feedback/ErrorState.jsx';
import { usePokemon } from '../../hooks/usePokemon.js';
import { formatDexNumber } from '../../utils/format.js';
import PokemonCard from './PokemonCard.jsx';
import PokemonCardSkeleton from './PokemonCardSkeleton.jsx';

// One grid cell. It loads its own Pokémon, so each card appears as soon as ITS data arrives,
// and a failure only affects this card (with its own Retry), not the whole page.
export default function PokemonGridItem({ name, id, onTeamChange }) {
  const { pokemon, status, retry } = usePokemon(name);

  if (status === 'error') {
    const number = formatDexNumber(id);
    return (
      <ErrorState
        compact
        message={`Couldn't load ${number}`}
        retryLabel={`Retry loading ${number}`}
        onRetry={retry}
      />
    );
  }

  if (status === 'success') {
    return <PokemonCard pokemon={pokemon} onTeamChange={onTeamChange} />;
  }

  return <PokemonCardSkeleton />;
}
