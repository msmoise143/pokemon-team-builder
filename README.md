# Pokémon Team Builder

A responsive React app, with a retro pixel-art look, for browsing the Pokédex and planning a team of up to six Pokémon. A live summary shows the team's types, shared weaknesses, offensive coverage and total stats.

<!-- TODO (Day 4): add a screenshot once docs/screenshots/ exists:
![Team page with summary on desktop](docs/screenshots/team-desktop.png)
-->

## Purpose

Planning a team usually means opening six wiki tabs and working out type matchups by hand. This app puts the lookup and the maths in one place. Search any Pokémon, add up to six to a team, and see at a glance which attacking types the team is weak to and what it can hit super-effectively.

## Main features

<!-- TODO (Day 4): tick only what is really finished; move unfinished items to "Known limitations". -->

- **Pokédex:** browse every Pokémon species (default forms) as cards, 12 per page, with the page number kept in the URL.
- **Search** by name (partial, case-insensitive) or Pokédex number, debounced and kept in the URL.
- **Detail page** with artwork, types, abilities (hidden ability marked), height, weight and base stats.
- **Team builder:** add or remove Pokémon from cards or detail pages, with a six-member limit and no duplicates.
- **Team page:** team name and member nicknames (validated forms), plus clearing the team with confirmation.
- **Team summary:** types and shared types, weaknesses, super-effective coverage, and stat totals.
- **Saved automatically:** the team is stored in `localStorage` and survives reloads.
- **Clear states** for loading (skeletons), empty results, success (snackbars) and errors (with Retry).
- **Accessible and responsive:** keyboard-friendly, labelled controls, from 360 px phones to desktops.
- *(if finished)* Type filter · shiny artwork toggle · dark mode.

## Tech stack

| | |
|---|---|
| UI | React 19, Material UI 9 (custom pixel-art theme), Pixel Operator font (bundled) |
| Routing | React Router 8 (declarative mode) |
| Build | Vite 8, with the React Compiler (automatic memoisation) |
| Tests | Vitest |
| Language | JavaScript (ES modules) |

## Getting started

### Prerequisites

- **Node.js 22.22 or newer** (Node 24 LTS recommended). React Router 8 requires it.
- npm (comes with Node)

### Install and run

```bash
git clone https://github.com/<your-username>/pokemon-team-builder.git
cd pokemon-team-builder
npm install
npm run dev
```

Then open the URL that Vite prints (usually <http://localhost:5173>).

No environment variables are needed, because PokéAPI requires no API key. That's why there is no `.env` or `.env.example` file.

## Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server with hot reload |
| `npm run build` | Creates a production build in `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |
| `npm test` | Runs Vitest in watch mode |
| `npm run test:run` | Runs all tests once |

## Data source

- **[PokéAPI](https://pokeapi.co/)** (the only external API):
  - `GET /pokemon?limit=100000`: the name index, loaded once and filtered to default forms
  - `GET /pokemon/{name}`: details, loaded only for the cards on screen and for the detail page
  - <!-- TODO: keep if S1 is done --> `GET /type/{type}`: Pokémon of one type, for the type filter
  - Responses are cached in memory for the session, so pages you've already visited don't trigger new requests.
- **Bundled JSON:** `src/data/typeChart.json` holds the 18 × 18 type-effectiveness chart (read-only reference data).
- **`localStorage`:** the key `pokemon-team-builder:team` stores the team name, members and nicknames. Invalid or corrupted data is ignored, and the app starts with an empty team.

## Project structure

```text
src/
├── api/          PokéAPI URLs, fetch wrapper with cache, data transforms
├── assets/       Bundled font files and background images
├── components/   Reusable UI (feedback/, layout/, pokemon/, team/)
├── context/      Team context, provider and reducer
├── data/         Bundled type chart JSON
├── hooks/        useFetch, usePokemon, useDebounce, useFeedback, useLocalStorageReducer, useTeam
├── pages/        Route-level screens (Pokédex, detail, team, 404)
├── theme/        MUI theme and type colours
└── utils/        Pure helpers (search, validation, storage, team summary) + tests
docs/             Plan, roadmap, test run sheet, wireframes, design mockups, screenshots
```

Routes: `/` (Pokédex) · `/pokemon/:name` (detail) · `/team` (team) · `*` (not found).

## Accessibility

<!-- TODO (Day 4): confirm and add Lighthouse scores from docs/testing.md -->

- Semantic landmarks, one `h1` per page and a "Skip to main content" link
- Fully usable with the keyboard, with visible focus
- Labelled inputs and icon buttons; validation messages connected to their fields
- Text contrast of at least 4.5 : 1, including on type labels; types are never shown by colour alone
- Search results count announced to screen readers

## Testing

- **Automated:** `npm run test:run` runs Vitest unit tests for the team reducer, search helpers, formatting, validation, safe storage, the bundled type chart and the team summary maths.
- **Manual:** user journeys and edge cases are recorded in [`docs/testing.md`](docs/testing.md).

## Known limitations

<!-- TODO (Day 4): review, then add anything you found while testing. -->

- Needs an internet connection to load Pokémon data. A saved team still displays without it, but its images may not.
- Only default forms are listed. Mega Evolutions and regional forms aren't separate entries.
- Some names are formatted automatically from API names (for example `mr-mime` becomes "Mr Mime"), so punctuation can differ from the official spelling.
- The type chart reflects current-generation matchups. Older-generation differences aren't modelled.
- One team per browser. Teams aren't synced between devices or browsers.
- No battle simulation, moves, ability effects, held items or EVs/IVs (out of scope). "Hits super-effectively" is worked out from the members' own types, not from their moves.

## Planning documents

- [`docs/plan.md`](docs/plan.md): original plan, decisions, changes during development and completion evidence
- [`docs/roadmap.md`](docs/roadmap.md): day-by-day build steps
- [`docs/testing.md`](docs/testing.md): test run sheet and results
- [`docs/wireframes/`](docs/wireframes/) and [`docs/design/`](docs/design/): first wireframes and the final design mockups

## Credits

Data and images come from [PokéAPI](https://pokeapi.co/). The Pixel Operator font is by Jayvee Enaguas, released under CC0 1.0. Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc. This is a non-commercial student project.
