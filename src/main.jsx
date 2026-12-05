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
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        {/* The team is available on every page (header, cards, detail page, team page). */}
        <TeamProvider>
          <App />
        </TeamProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);
