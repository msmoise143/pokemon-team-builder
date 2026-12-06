import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from './theme/theme.js';
import TeamProvider from './context/TeamProvider.jsx';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* noSsr: read the saved day/night choice on the very first render (this app only runs in
        the browser), so the page never flashes in the wrong colours. */}
    <ThemeProvider theme={theme} noSsr disableTransitionOnChange>
      <CssBaseline />
      {/* useTransitions={false}: apply each URL change straight away. By default React Router 8
          applies it as a low-priority "transition" that typing can interrupt: the Pokédex could
          then render the new ?q= next to newer text in the box, and the URL → box sync wiped
          the last letter typed. Straight away, the "Loading page…" fallback also shows while a
          page's file downloads, and each URL update starts from the current URL. */}
      <BrowserRouter useTransitions={false}>
        {/* The team is available on every page (header, cards, detail page, team page). */}
        <TeamProvider>
          <App />
        </TeamProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);
