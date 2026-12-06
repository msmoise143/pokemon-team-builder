# Pokémon Team Builder

A responsive React app, with a retro pixel-art look, for browsing the Pokédex and planning a team of up to six Pokémon. A live summary shows the team's types, shared weaknesses, offensive coverage and total stats.

![The team page on desktop: four members, two empty slots and the team summary](docs/screenshots/team-desktop.png)

More screenshots (phone, detail page, night mode, errors) are in [`docs/plan.md` §12](docs/plan.md#12-completion-evidence).

## Purpose

Planning a team usually means opening six wiki tabs and working out type matchups by hand. This app puts the lookup and the maths in one place. Search any Pokémon, add up to six to a team, and see at a glance which attacking types the team is weak to and what it can hit super-effectively.

## Main features

- **Pokédex:** browse all 1,025 Pokémon species (default forms) as cards with their types and base stats, 12 per page, with the page number kept in the URL.
- **Search** by name (partial, case-insensitive, accents ignored) or Pokédex number (`25` or `#025`), debounced and kept in the URL. Invalid characters get a clear message instead of an empty list.
- **Type filter:** show only one of the 18 types, combined with the search, kept in the URL (`?type=fire`).
- **Detail page** with the official artwork (with a **Normal / Shiny** switch), types, abilities (hidden ability marked), height, weight and base stats.
- **Team builder:** add or remove Pokémon from cards or detail pages, with a six-member limit and no duplicates. The header shows the team size ("TEAM 2/6").
- **Team page:** team name and member nicknames (validated forms), empty slots that link to the Pokédex, and clearing the team with confirmation.
- **Team summary:** types and shared types, weaknesses, super-effective coverage, and stat totals with the average.
- **Saved automatically:** the team is stored in `localStorage`, survives reloads, and stays the same in every open tab.
- **Night mode:** a day and a night palette from the design (with a starry background). It follows the device's dark-mode setting until you press the moon/sun button, and remembers your choice.
- **Clear states** for loading (skeletons), empty results, success (snackbars), errors (with Retry) and pictures that fail to load (a placeholder).
- **Accessible and responsive:** usable with the keyboard alone, labelled controls, Lighthouse accessibility score 100, from 320 px phones to desktops and at 200–400 % zoom.

## Tech stack

| | |
|---|---|
| UI | React 19, Material UI 9 (custom pixel-art theme), Pixel Operator font (bundled) |
| Routing | React Router 8 (declarative mode) |
| Build | Vite 8, with the React Compiler (automatic memoisation); each page is its own file, loaded when first needed |
| Tests | Vitest (140 unit tests) |
| Language | JavaScript (ES modules) |

## Getting started

### Prerequisites

- **Node.js 22.22 or newer** (Node 24 LTS recommended). React Router 8 requires it.
- npm (comes with Node)

### Install and run

```bash
git clone https://github.com/msmoise143/pokemon-team-builder.git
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
  - `GET /type/{type}`: the Pokémon of one type, for the type filter (loaded when a type is chosen)
  - The parts of each response the app uses are cached in memory for the session, so pages you've already visited don't trigger new requests.
- **Bundled JSON:** `src/data/typeChart.json` holds the 18 × 18 type-effectiveness chart (read-only reference data, generated once from PokéAPI's `/type` data).
- **`localStorage`:** the key `pokemon-team-builder:team` stores the team name, members and nicknames. Invalid or corrupted data is ignored, and the app starts with an empty team.

## Project structure

```text
src/
├── api/          PokéAPI URLs, fetch wrapper with cache, data transforms + tests
├── assets/       Bundled font files and the day and night background images
├── components/   Reusable UI (feedback/, layout/, pokemon/, team/)
├── context/      Team context, provider and reducer
├── data/         Bundled type chart JSON and the list of the 18 types + tests
├── hooks/        useFetch, usePokemon, useDebounce, useFeedback, useLocalStorageReducer, useTeam
├── pages/        Route-level screens (Pokédex, detail, team, 404)
├── theme/        MUI theme (day and night colour schemes) and type colours
└── utils/        Pure helpers (search, formatting, validation, storage, team summary) + tests
public/           Favicon and robots.txt
docs/             Plan, roadmap, test run sheet, wireframes, design mockups, screenshots
```

Routes: `/` (Pokédex) · `/pokemon/:name` (detail) · `/team` (team) · `*` (not found).

## Accessibility

**Lighthouse (mobile, production build):** Accessibility **100** and Best Practices **100** on `/`, `/pokemon/charizard`, `/team` and the 404 page; SEO 100. axe-core finds no violations on 10 page states, by day and by night. Details in [`docs/testing.md`](docs/testing.md).

- Semantic landmarks, one `h1` per page and a "Skip to main content" link
- Fully usable with the keyboard, with a visible focus ring. Focus moves on purpose: to the new page after a link, to the results after a page change, and back to the right button when a dialog closes.
- Labelled inputs and icon buttons; validation messages connected to their fields (`aria-describedby`, `aria-invalid`)
- Text contrast of at least 4.5 : 1 in both day and night mode, including on type labels; types are never shown by colour alone
- Cards are read as their name (one link per card) with the stats as normal text; search results and changes to the team are announced to screen readers
- Respects "reduce motion" (no skeleton animation) and works at 320 px wide (400 % zoom) without scrolling sideways

## Testing

- **Automated:** `npm run test:run` runs 140 Vitest unit tests in 9 files: the team reducer (including immutability), search and pagination, formatting, validation, safe storage, the fetch cache, the PokéAPI transforms, the bundled type chart and the team summary maths.
- **Manual:** 4 user journeys and 26 edge cases, run on the production build on 6 Dec, all passing. Results, Lighthouse scores and the bugs found and fixed are in [`docs/testing.md`](docs/testing.md).

## Known limitations

- Needs an internet connection to load Pokémon data. A saved team still displays without it, with placeholders instead of its pictures.
- Only default forms are listed. Mega Evolutions and regional forms aren't separate entries.
- Names are formatted automatically from PokéAPI's names (for example `mr-mime` becomes "Mr Mime"), so punctuation can differ from the official spelling. About 36 Pokémon also keep the form in their name, such as "Deoxys Normal", "Giratina Altered" or "Maushold Family Of Four", because that's how PokéAPI names their default form.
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
