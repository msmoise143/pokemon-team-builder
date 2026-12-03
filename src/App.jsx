import { Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PokedexPage from './pages/PokedexPage.jsx';
import PokemonDetailPage from './pages/PokemonDetailPage.jsx';
import TeamPage from './pages/TeamPage.jsx';

// The route table. The outer <Route> has no path: it's a layout route,
// so every page below renders inside AppLayout's <Outlet />.
export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<PokedexPage />} />
        <Route path="pokemon/:name" element={<PokemonDetailPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
