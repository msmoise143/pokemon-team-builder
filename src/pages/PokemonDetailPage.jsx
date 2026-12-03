import { Typography } from '@mui/material';
import { useParams } from 'react-router';

export default function PokemonDetailPage() {
  // The ":name" part of the route "pokemon/:name", e.g. "pikachu".
  const { name } = useParams();

  return (
    <>
      {/* <title> must get ONE string, so the parts are joined in a template literal. */}
      <title>{`${name} · Pokémon Team Builder`}</title>
      <Typography variant="h1">{name}</Typography>
    </>
  );
}
