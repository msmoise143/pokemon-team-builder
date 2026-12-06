import { lazy, useEffect } from 'react';
import { Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout.jsx';

// Each page is its own JavaScript file, downloaded the first time it's needed ("code
// splitting"). The shared part (React, MUI, the layout) still loads first; measured on a
// slow phone this saved 50–90 ms of blocked main thread and removed Vite's 500 kB warning
// (plan.md §11, 6 Dec). While a page's file downloads, AppLayout's <Suspense> shows a fallback.
const loadPokedexPage = () => import('./pages/PokedexPage.jsx');
const loadPokemonDetailPage = () => import('./pages/PokemonDetailPage.jsx');
const loadTeamPage = () => import('./pages/TeamPage.jsx');
const loadNotFoundPage = () => import('./pages/NotFoundPage.jsx');
const PokedexPage = lazy(loadPokedexPage);
const PokemonDetailPage = lazy(loadPokemonDetailPage);
const TeamPage = lazy(loadTeamPage);
const NotFoundPage = lazy(loadNotFoundPage);
const allPages = [loadPokedexPage, loadPokemonDetailPage, loadTeamPage, loadNotFoundPage];

// The route table. The outer <Route> has no path: it's a layout route,
// so every page below renders inside AppLayout's <Outlet />.
export default function App() {
  // Two seconds after the first page appears, download the other pages' files in the
  // background (the browser keeps a module once it's loaded, so lazy() then finds it ready).
  // Moving to another page is then instant, and still works if the connection drops later:
  // a saved team still shows offline. A failure here is ignored; the page loads when opened.
  useEffect(() => {
    const timer = setTimeout(() => {
      for (const load of allPages) load().catch(() => {});
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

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
