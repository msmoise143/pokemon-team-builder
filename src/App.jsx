import { lazy } from 'react';
import { Route, Routes } from 'react-router';
import AppLayout from './components/layout/AppLayout.jsx';

// Each page is its own JavaScript file, downloaded the first time it's needed ("code
// splitting"). The shared part (React, MUI, the layout) still loads first; measured on a
// slow phone this saved 50–90 ms of blocked main thread and removed Vite's 500 kB warning
// (plan.md §11, 6 Dec). While a page's file downloads, AppLayout's <Suspense> shows a fallback.
const PokedexPage = lazy(() => import('./pages/PokedexPage.jsx'));
const PokemonDetailPage = lazy(() => import('./pages/PokemonDetailPage.jsx'));
const TeamPage = lazy(() => import('./pages/TeamPage.jsx'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'));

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
