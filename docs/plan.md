# Pokémon Team Builder — Project Plan

> **Status:** Initial plan, written on 2 December 2026 before any code existed.
> Sections 1–10 record the original thinking and are **not rewritten** later.
> Changes made during development are **appended** to [§11 Changes during development](#11-changes-during-development),
> and the finished app is compared with this plan in [§12 Completion evidence](#12-completion-evidence).

| | |
|---|---|
| **Project** | Pokémon Team Builder (project option 11) |
| **Stack** | React 19 · Vite 8 · React Router 8 (declarative mode) · Material UI 9 · JavaScript |
| **Data** | PokéAPI (the only public API) · bundled JSON (type chart) · `localStorage` (the user's team) |
| **Backend** | None |
| **Time budget** | ~24 hours over 4 days (Thu 3 – Sun 6 Dec 2026), submission on Monday 7 Dec (morning) |
| **Detailed schedule** | [`docs/roadmap.md`](roadmap.md) (day-by-day steps and commit messages) |
| **Test run sheet** | [`docs/testing.md`](testing.md) |

---

## Contents

1. [Initial idea](#1-initial-idea)
2. [Scope](#2-scope)
3. [User journey](#3-user-journey)
4. [Application structure](#4-application-structure)
5. [Data model](#5-data-model)
6. [Data source](#6-data-source)
7. [Interface plan](#7-interface-plan)
8. [Accessibility plan](#8-accessibility-plan)
9. [Testing plan](#9-testing-plan)
10. [Task breakdown](#10-task-breakdown)
11. [Changes during development](#11-changes-during-development)
12. [Completion evidence](#12-completion-evidence)

---

## 1. Initial idea

### The problem

Before a playthrough, players like to plan a team of six Pokémon and ask questions like *"Are half of my team weak to Electric?"* or *"Does anything on my team hit Water types super-effectively?"*. The information exists on fan wikis, but it is spread across many pages. Checking one team means opening six tabs and doing the type maths by hand.

### Intended users

- **Casual players** planning a team for a playthrough. They are the main users.
- **Fans** who want to look up a Pokémon's types, abilities and stats quickly.
- Both groups use phones as much as laptops, so the mobile layout matters as much as the desktop one.

### Project goals

1. Find any Pokémon quickly by name or by Pokédex number.
2. See the important facts on one screen: sprite, types, abilities and base stats.
3. Build a team of up to six, name it, nickname its members, and find it still there after closing the browser.
4. Understand the team at a glance: which types it has, which attacking types it is weak to, what it can hit super-effectively, and its total stats.

### Why I picked this idea

- I know and like the subject, so its easy for me to figure out if everything is working or not.

### Technical decisions considered

| Decision | Options considered | Chosen | Reason |
|---|---|---|---|
| Styling | MUI only · MUI + Tailwind · Tailwind only | **MUI only** | The brief requires a Material UI interface with a theme (15% of the grade). One styling system is simpler to explain, and Tailwind's CSS reset would need extra CSS-layer setup to coexist with MUI's `CssBaseline`. |
| Language | JavaScript · TypeScript | **JavaScript** | Matches the tutorials and saves setup time in a 24-hour project. |
| Router mode | Declarative (`BrowserRouter`) · Data mode (`createBrowserRouter` + loaders) | **Declarative** | Matches the tutorials. Data is loaded through custom hooks, so loaders aren't needed. |
| Loading the Pokédex list | (a) load the full name index once, then search and paginate in the browser · (b) PokéAPI `limit`/`offset` pages plus a separate search mode · (c) exact-name search only | **(a)** | One request (about 1,300 small `{ name, url }` items) makes instant partial search possible ("char" finds Charmander, Charmeleon and Charizard), with numbered pages and a single code path. Details are still fetched **per visible card**, so only what the screen needs is loaded. |
| Pokédex coverage | All species · Generation 1 only | **All species (~1,025, default forms)** | Pagination handles the size, and it is a more realistic data set. |
| Team features | Name only · name + nicknames · multiple saved teams | **One team with a name and member nicknames** | Gives two controlled forms with validation. Multiple teams would double the state for little benefit. |
| Shared state | Context + `useReducer` · prop drilling · external store | **Context + `useReducer`** | The team is used by four or more components across routes, and the reducer keeps the six-member rule in one place. |
| Type matchups | Fetch 18 `/type` endpoints · bundled JSON | **Bundled JSON** | Read-only reference data that never changes during use. The brief recommends bundled JSON for read-only starter content. |
| Testing | Manual only · Vitest for logic + manual · Vitest + React Testing Library | **Vitest for pure logic + a manual checklist** | Most of the risk is in the reducer, search and type maths. Pure functions are quick to test and need no DOM setup. |
| Git workflow | Commit to `main` · branch + pull request per day | **Small commits straight to `main`** | Solo project, 4 days. Many small, descriptive commits show progress clearly. |

---

## 2. Scope

### Must have (the main user journey)

| ID | Feature |
|---|---|
| M1 | **Browse** the Pokédex as a grid of cards (sprite, number, name, types), 24 per page, with numbered pagination stored in the URL (`?page=2`). |
| M2 | **Search** by name (partial and case-insensitive) or by number, debounced and stored in the URL (`?q=char`). |
| M3 | **Detail page** `/pokemon/:name`: artwork, types, abilities (hidden ability marked), height, weight, and the six base stats with bars and a total. |
| M4 | **Add and remove** team members from the cards and from the detail page. Maximum of six, no duplicates, clear feedback (a snackbar and a "Team full" state). |
| M5 | **Team page**: six slots, remove a member, edit a nickname (validated dialog), name the team (validated form), and clear the team (with a confirmation dialog). |
| M6 | **Team summary**: types in the team and shared types, stat totals per stat and overall, weaknesses (attacking types that two or more members are weak to), and offensive coverage. |
| M7 | **Persistence**: the team (name, members, nicknames) is saved in `localStorage` and restored on reload. |
| M8 | **Not-found handling**: a useful 404 page for unknown routes, plus a "Pokémon not found" state for unknown names. |
| M9 | **States**: loading (skeletons), empty, success and error (with Retry) wherever data is involved. |
| M10 | **Quality**: responsive from 360 px to desktop, a custom MUI theme, accessible labels, and full keyboard use. |

### Should have (only if time allows; Day 4 morning, timeboxed, in this order)

| ID | Feature | Extra cost |
|---|---|---|
| S1 | **Type filter** dropdown on the Pokédex (`?type=fire`) | One `/type/{name}` request per selected type |
| S2 | **Shiny artwork toggle** on the detail page | No extra request (the URL is already in the response) |
| S3 | **Dark mode toggle**, remembered between visits | Theme colour schemes |

### Deliberately left out

| Left out | Why |
|---|---|
| Battle simulation | The brief explicitly says not to simulate battles. |
| Moves, EVs/IVs, natures, held items | Lots of extra data and requests, and not needed for a type and stat summary. |
| Multiple saved teams, import/export | Would double the state and the UI for little benefit within 24 hours. |
| Evolution chains, Pokédex flavour text | An extra endpoint per Pokémon. |
| Alternate forms (Megas, regional forms) as separate entries | Only default forms, so there is one entry per species. |
| Drag-and-drop reordering | Hard to make accessible, and not needed. |
| Authentication, backend, online sharing | Not allowed by the brief. |
| Deployment | Not required. The README explains how to run the app locally. |
| TypeScript, Tailwind | See the technical decisions above. |

---

## 3. User journey

### Main journey: "Build and check a team"

1. The user opens the app at `/`. The Pokédex shows the first 24 Pokémon.
2. They type `char` in the search box. The grid narrows to the matching Pokémon, and the URL becomes `/?q=char`.
3. They select the **Charizard** card and go to `/pokemon/charizard` to see its types, abilities and stats.
4. They press **Add to team**. A snackbar says *"Charizard added to your team (1/6)"*, and the header shows **Team 1/6**.
5. They go back to the Pokédex (the search is kept) and add more Pokémon straight from the cards. At six members, every add button shows **Team full**.
6. They open **Team**. The six members are shown, and the summary lists types, shared types, weaknesses, coverage and stat totals.
7. They name the team *"Kanto Classics"*. The name is validated, then saved with a confirmation.
8. They give Charizard the nickname *"Blaze"* through the nickname dialog.
9. They remove one member. The slot becomes empty and the summary updates immediately.
10. They close the tab and come back later. The team, its name and the nicknames are still there.

### Secondary journeys

- **Look up by number:** searching `25` finds Pikachu.
- **Wrong address:** `/pokemn` shows the 404 page, which links back to the Pokédex.
- **Network problem:** an error message with a **Retry** button appears, and Retry works once the connection is back.
- **Start over:** **Clear team** opens a confirmation dialog, then shows the empty-team state with a link to the Pokédex.

---

## 4. Application structure

### Routes (4)

| Path | Page component | Responsibility |
|---|---|---|
| `/` | `PokedexPage` | Search, type filter (S1), paginated card grid. Reads and writes `?q=`, `?page=` and `?type=`. |
| `/pokemon/:name` | `PokemonDetailPage` | Fetches one Pokémon by name or id, shows its profile, add/remove button. |
| `/team` | `TeamPage` | Team slots, team-name form, nickname dialog, summary, clear team. |
| `*` | `NotFoundPage` | Friendly 404 with links to the Pokédex and the team. |

All four routes sit inside a layout route, `AppLayout` (header, `<main>`, footer and `<Outlet />`).

### Component tree

```text
main.jsx
└─ ThemeProvider + CssBaseline
   └─ BrowserRouter
      └─ TeamProvider                (Context + useReducer + localStorage)
         └─ App                      (Routes)
            └─ AppLayout
               ├─ AppHeader          (logo, NavLinks, team count, dark-mode toggle S3)
               ├─ <main>  →  Outlet
               │  ├─ PokedexPage
               │  │  ├─ SearchBar
               │  │  ├─ TypeFilter                (S1)
               │  │  ├─ PokemonGrid
               │  │  │  └─ PokemonGridItem         (loads one Pokémon)
               │  │  │     ├─ PokemonCardSkeleton  (loading)
               │  │  │     ├─ ErrorState (compact) (error)
               │  │  │     └─ PokemonCard          (success)
               │  │  │        ├─ TypeChip
               │  │  │        └─ TeamToggleButton
               │  │  ├─ EmptyState / ErrorState
               │  │  └─ Pagination (MUI)
               │  ├─ PokemonDetailPage
               │  │  ├─ TypeChip, StatBar, TeamToggleButton
               │  │  └─ ErrorState / EmptyState
               │  ├─ TeamPage
               │  │  ├─ TeamNameForm
               │  │  ├─ TeamMemberCard ×n  →  TypeChip
               │  │  ├─ EmptySlotCard ×(6 − n)
               │  │  ├─ NicknameDialog
               │  │  ├─ ConfirmDialog
               │  │  └─ TeamSummary  →  TypeChip
               │  └─ NotFoundPage
               └─ AppFooter          (PokéAPI credit)
```

Each page that changes the team (Pokédex, detail, team) renders its own `FeedbackSnackbar` for success messages.

### Reusable components

| Component | Responsibility | Main props |
|---|---|---|
| `TypeChip` | Coloured type label with contrast-safe text | `type`, `size` |
| `PokemonCard` | **Presentational** card: links to the detail page and holds the team button | `pokemon`, `onTeamChange` |
| `PokemonCardSkeleton` | Loading placeholder the same size as a card | none |
| `PokemonGridItem` | Loads one Pokémon with `usePokemon`, then picks the skeleton, card or error | `name`, `onTeamChange` |
| `PokemonGrid` | Responsive list layout (`<ul>`/`<li>`) | `entries`, `onTeamChange` |
| `SearchBar` | Controlled search field with a clear button and validation | `value`, `onChange` |
| `TypeFilter` (S1) | Labelled type select | `value`, `onChange` |
| `StatBar` | One stat: label, number and bar | `label`, `value`, `max` |
| `TeamToggleButton` | Add / Remove / "Team full" button that uses `useTeam()` | `pokemon`, `onChange(message)` |
| `TeamMemberCard` | One member on the team page, with nickname and actions | `member`, `onEditNickname`, `onRemove` |
| `EmptySlotCard` | Empty slot that links to the Pokédex | `slotNumber` |
| `TeamNameForm` | Controlled form with validation | `initialName`, `onSave` |
| `NicknameDialog` | Controlled dialog form with validation | `open`, `member`, `onSave`, `onClose` |
| `ConfirmDialog` | Generic yes/no dialog | `open`, `title`, `message`, `confirmLabel`, `onConfirm`, `onClose` |
| `TeamSummary` | Derived team statistics (types, weaknesses, coverage, totals) | `members` |
| `EmptyState` | Icon, title, message and an optional action button | `title`, `message`, `action` |
| `ErrorState` | Alert with a Retry button | `message`, `onRetry`, `compact` |
| `FeedbackSnackbar` | Short success or info messages | `message`, `open`, `onClose`, `severity` |

### Where state lives

| State | Where | Why |
|---|---|---|
| **Team** (name and members) | `TeamContext` + `useReducer`, persisted to `localStorage` | The only truly global state. Used by the header, cards, detail page and team page. |
| Search query, page, type filter | URL search params (`useSearchParams`) | Shareable and bookmarkable, and the Back button works. |
| Form fields, dialog open/closed, snackbar, shiny toggle | Local `useState` in the component | Only one component needs them. |
| API responses | Module-level `Map` cache in `src/api/fetchJson.js` | Avoids refetching pages and details you have already seen. It is not React state. |

**Team context API** (returned by `useTeam()`):

```js
const { team, isFull, isInTeam, addMember, removeMember, setNickname, renameTeam, clearTeam } = useTeam();
```

**Reducer actions:** `ADD_MEMBER`, `REMOVE_MEMBER`, `SET_NICKNAME`, `RENAME_TEAM`, `CLEAR_TEAM`.
The reducer itself enforces the rules: it ignores a 7th member and ignores duplicates, and it always returns new objects and arrays rather than mutating the old ones.

### Custom hooks

| Hook | Purpose |
|---|---|
| `useFetch(url)` | Generic data hook. Returns `{ data, status, error, retry }`, uses the cached `fetchJson`, ignores stale responses, and skips the request when `url` is `null`. |
| `usePokemonIndex()` | `useFetch` on the index URL, then transforms the result into `[{ id, name }]` (memoised). |
| `usePokemon(name)` | `useFetch` on `/pokemon/{name}`, then transforms the result into a `PokemonDetail`. |
| `useLocalStorageReducer(key, reducer, initialState, validate)` | `useReducer` whose state is loaded from `localStorage` (and validated) on start and saved after every change. |
| `useDebounce(value, delay)` | Delays the search value (300 ms) so filtering doesn't run on every keystroke. |
| `useTeam()` | Reads `TeamContext`, and throws a clear error if used outside `TeamProvider`. |

### Repository structure

```text
pokemon-team-builder/
├── docs/
│   ├── plan.md                  ← this file
│   ├── roadmap.md               ← day-by-day steps and commit messages
│   ├── testing.md               ← manual test run sheet and results
│   ├── wireframes/              ← photos of paper sketches (small JPG/PNG)
│   └── screenshots/             ← completion evidence (desktop + mobile)
├── public/
│   └── favicon.svg              ← only static file (index.html links to it)
├── src/
│   ├── api/
│   │   ├── fetchJson.js         ← fetch wrapper: cache, HttpError with status
│   │   └── pokeapi.js           ← endpoint URLs + transform functions
│   ├── components/
│   │   ├── feedback/            ← EmptyState, ErrorState, ConfirmDialog, FeedbackSnackbar
│   │   ├── layout/              ← AppLayout, AppHeader, AppFooter
│   │   ├── pokemon/             ← PokemonCard, PokemonCardSkeleton, PokemonGrid,
│   │   │                          PokemonGridItem, SearchBar, StatBar, TypeChip, TypeFilter
│   │   └── team/                ← TeamToggleButton, TeamMemberCard, EmptySlotCard,
│   │                              TeamNameForm, NicknameDialog, TeamSummary
│   ├── context/
│   │   ├── TeamContext.js       ← createContext only
│   │   ├── TeamProvider.jsx     ← provider component
│   │   ├── teamReducer.js       ← pure reducer, action types, initial state
│   │   └── teamReducer.test.js
│   ├── data/
│   │   └── typeChart.json       ← bundled read-only type matchups
│   ├── hooks/
│   │   ├── useDebounce.js
│   │   ├── useFetch.js
│   │   ├── useLocalStorageReducer.js
│   │   ├── usePokemon.js        ← usePokemonIndex + usePokemon
│   │   └── useTeam.js
│   ├── pages/
│   │   ├── NotFoundPage.jsx
│   │   ├── PokedexPage.jsx
│   │   ├── PokemonDetailPage.jsx
│   │   └── TeamPage.jsx
│   ├── theme/
│   │   ├── theme.js             ← createTheme: palette, typography, shape, components
│   │   └── typeColors.js        ← colour for each of the 18 types
│   ├── utils/
│   │   ├── format.js            ← formatName, formatDexNumber, units
│   │   ├── search.js (+ .test)  ← normalizeQuery, matchesQuery, paginate
│   │   ├── storage.js           ← safe readJSON / writeJSON
│   │   ├── teamSummary.js (+ .test) ← type counts, totals, weaknesses, coverage
│   │   └── validation.js (+ .test)  ← validateTeamName, validateNickname, isValidTeam
│   ├── App.jsx                  ← route table
│   └── main.jsx                 ← providers + global CSS/fonts
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```

Why the files are split this way:

- **Pages** (route-level screens) are kept separate from **components** (reusable UI).
- API and storage code live in `api/` and `utils/`, not inside components.
- `TeamContext.js`, `TeamProvider.jsx` and `useTeam.js` are separate files, so the React Refresh ESLint rule (*"only export components"*) stays happy.
- Tests sit next to the logic they test (`*.test.js`).

---

## 5. Data model

### Main objects

**`PokemonIndexEntry`**: one item of the name index (from the list endpoint).

| Field | Type | Example | Notes |
|---|---|---|---|
| `id` | number | `6` | Parsed from the URL `…/pokemon/6/` |
| `name` | string | `"charizard"` | API name, used in URLs |

**`PokemonDetail`**: transformed from `/pokemon/{name}`, and used by both the cards and the detail page.

```json
{
  "id": 6,
  "name": "charizard",
  "displayName": "Charizard",
  "types": ["fire", "flying"],
  "sprite": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png",
  "artwork": {
    "normal": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/6.png",
    "shiny": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/shiny/6.png"
  },
  "abilities": [
    { "name": "blaze", "displayName": "Blaze", "isHidden": false },
    { "name": "solar-power", "displayName": "Solar Power", "isHidden": true }
  ],
  "heightM": 1.7,
  "weightKg": 90.5,
  "stats": { "hp": 78, "attack": 84, "defense": 78, "specialAttack": 109, "specialDefense": 85, "speed": 100 },
  "baseStatTotal": 534
}
```

**`TeamMember`**: a small snapshot of a `PokemonDetail`, plus a nickname. It is stored, so the team page and its summary work without refetching six Pokémon.

| Field | Type | Example |
|---|---|---|
| `id` | number | `6` |
| `name` | string | `"charizard"` |
| `displayName` | string | `"Charizard"` |
| `nickname` | string (may be empty) | `"Blaze"` |
| `types` | string[] (1–2) | `["fire", "flying"]` |
| `sprite` | string or `null` | URL |
| `stats` | object (6 numbers) | as above |

**`Team`**: what is saved in `localStorage` under the key `pokemon-team-builder:team`.

```json
{
  "name": "Kanto Classics",
  "members": [
    {
      "id": 6, "name": "charizard", "displayName": "Charizard", "nickname": "Blaze",
      "types": ["fire", "flying"], "sprite": "https://…/6.png",
      "stats": { "hp": 78, "attack": 84, "defense": 78, "specialAttack": 109, "specialDefense": 85, "speed": 100 }
    },
    {
      "id": 130, "name": "gyarados", "displayName": "Gyarados", "nickname": "",
      "types": ["water", "flying"], "sprite": "https://…/130.png",
      "stats": { "hp": 95, "attack": 125, "defense": 79, "specialAttack": 60, "specialDefense": 100, "speed": 81 }
    }
  ]
}
```

Initial state: `{ "name": "My Team", "members": [] }`.

**`TypeChart`**: bundled in `src/data/typeChart.json`. It maps attacking type → defending type → multiplier, and lists only values that aren't 1.

```json
{
  "normal": { "rock": 0.5, "steel": 0.5, "ghost": 0 },
  "fire":   { "grass": 2, "ice": 2, "bug": 2, "steel": 2, "fire": 0.5, "water": 0.5, "rock": 0.5, "dragon": 0.5 }
}
```

The multiplier against a dual-type Pokémon is the product of both values, so Rock against Charizard is 2 × 2 = **4×**.

**`TeamSummary`**: derived from `team.members` + `TypeChart`, recalculated on every render and **never stored**. Example for Charizard + Gyarados:

```json
{
  "memberCount": 2,
  "typeCounts": { "fire": 1, "flying": 2, "water": 1 },
  "sharedTypes": ["flying"],
  "statTotals": { "hp": 173, "attack": 209, "defense": 157, "specialAttack": 169, "specialDefense": 185, "speed": 181 },
  "baseStatTotal": 1074,
  "weaknesses": [
    { "type": "electric", "weakCount": 2, "resistCount": 0 },
    { "type": "rock", "weakCount": 2, "resistCount": 0 }
  ],
  "coverage": ["bug", "fighting", "fire", "grass", "ground", "ice", "rock", "steel"]
}
```

### Relationships

```text
Team 1 ──── 0..6 TeamMember            (array, max 6, unique by id)
TeamMember  ──── snapshot of ──── PokemonDetail (same id)
PokemonIndexEntry 1 ──── 1 PokemonDetail      (looked up by name)
TeamSummary ──── derived from ──── Team.members + TypeChart
```

### Validation rules

| Field / input | Rule | Message shown |
|---|---|---|
| Team name | Required. 3–24 characters after trimming. Letters, numbers, spaces, `-` and `'` only. | "Give your team a name." / "Use 3–24 characters." / "Only letters, numbers, spaces, - and ' are allowed." |
| Nickname | Optional; empty means the species name is used. At most 12 characters after trimming (the same limit as the games). Same characters as above. | "Nicknames can be at most 12 characters." / "Only letters, numbers, spaces, - and ' are allowed." |
| Search query | Trimmed, at most 30 characters. Letters, numbers, spaces and `- . ' #`. Normalised to lower case, with spaces turned into `-` and `.`/`'` removed, so "Mr. Mime" matches `mr-mime`. | "Search can only use letters, numbers, spaces and - . ' #" |
| Team members | At most 6, no duplicate `id` | No message: the button shows "Team full" or "Remove", and the reducer ignores invalid adds. |
| `?page=` | Whole number from 1 to the page count, otherwise treated as 1 | No message: corrected silently. |
| `:name` route param | Lower-cased before the request. An API 404 shows the not-found state. | "We couldn't find a Pokémon called "xyz"." |
| Saved team in `localStorage` | Must be an object with a string `name` and an array `members` (≤ 6, each with `id`, `name`, `types`, `stats`). Anything else, including broken JSON, falls back to the initial team. | None. The app starts with an empty team instead of crashing. |

---

## 6. Data source

### PokéAPI v2

- Base URL: `https://pokeapi.co/api/v2`
- Free, with no key and no authentication, so **no environment variables** (no `.env` / `.env.example` needed).
- Fair use: the PokéAPI docs ask apps to cache resources locally. Every response is cached in memory, keyed by URL.
- Sprite and artwork URLs come inside PokéAPI responses (PokéAPI's own sprite repository), so this is still **one** API.

| Endpoint | Used for | When it is requested | Cached |
|---|---|---|---|
| `GET /pokemon?limit=100000` | Name index (`name` + `url`). Filtered to `id < 10000`, which gives default forms only (~1,025). | Once, on the first Pokédex visit | Yes, for the session |
| `GET /pokemon/{name}` | Card data and the detail page (types, sprites, abilities, stats, height, weight) | Per visible card (≤ 24 per page) and on the detail page | Yes, so the detail page reuses the card's data |
| `GET /type/{type}` (S1) | Names of all Pokémon of one type, for the filter | When a type is selected | Yes |

**Other data sources**

| Source | Data | Why |
|---|---|---|
| Bundled `src/data/typeChart.json` | 18 × 18 type matchups | Read-only reference data. Avoids 18 extra requests and works offline. |
| `localStorage` key `pokemon-team-builder:team` | The user's team (name, members, nicknames) | Data the user creates and edits. |

### Request flow for the Pokédex

```text
usePokemonIndex()  ── 1 request ──▶  ~1,300 { name, url }
        │                             └─ keep id < 10000  →  ~1,025 entries { id, name }
        ▼
filter by search query (+ type, S1)  →  paginate (24 per page)  →  visible slice
        │
        ▼
each PokemonGridItem  ──▶  usePokemon(name)  ──▶  cached GET /pokemon/{name}
```

### Transformations (`src/api/pokeapi.js`)

- `parseIdFromUrl("https://pokeapi.co/api/v2/pokemon/25/")` → `25`
- `toIndexEntries(json)` → `[{ id, name }]`, default forms only
- `toPokemonDetail(json)` → the `PokemonDetail` shape above:
  - Stats array → object with camelCase keys, plus `baseStatTotal`
  - Height (decimetres) → metres, weight (hectograms) → kg
  - Sprite fallback: `front_default` → official artwork → `null` (the UI then shows a placeholder)
- `formatName("solar-power")` → `"Solar Power"` (hyphens become spaces, each word capitalised)

### Loading, empty, success and error states

| Situation | State | What the user sees |
|---|---|---|
| Index loading | loading | 24 `PokemonCardSkeleton`s |
| Index failed | error | `ErrorState`: "We couldn't load the Pokédex. Check your connection and try again." + **Retry** |
| One card loading | loading | A skeleton for that card only |
| One card failed | error | A compact card: "Couldn't load #0025" + a Retry icon button |
| Search has no matches | empty | `EmptyState`: "No Pokémon match "xyz"" + **Clear search** |
| Detail page loading | loading | Skeleton layout (artwork box, chips, stat bars) |
| Detail page 404 | not found | "We couldn't find a Pokémon called "xyz"." + **Back to Pokédex** |
| Detail page network error | error | `ErrorState` + **Retry** |
| Team is empty | empty | `EmptyState`: "Your team is empty" + **Browse the Pokédex**. The summary is hidden. |
| Team is full | constraint | Add buttons read "Team full" (disabled), and an info `Alert` on the Pokédex says the team is full |
| Added / removed / name saved / nickname saved | success | `Snackbar` (auto-hides after 3 s) |
| Saved team corrupted | recovered | The app starts with an empty team, with no crash and no console error |

---

## 7. Interface plan

### Wireframes

The first sketches are drawn here in text. On Day 1 they are redrawn on paper, and photos go into `docs/wireframes/`.

**Pokédex, desktop (≥ 1200 px, 6 columns)**

```text
+------------------------------------------------------------------------+
| (o) Pokémon Team Builder                [Pokédex] [Team 2/6]  [moon]   |
+------------------------------------------------------------------------+
|  Pokédex                                                       <h1>    |
|  Find Pokémon and add them to your team.                               |
|                                                                        |
|  +-----------------------------------------+  +--------------------+   |
|  | Search by name or number           [x]  |  | Type: All        v |   |
|  +-----------------------------------------+  +--------------------+   |
|  Showing 1–24 of 1,025 Pokémon                          (aria-live)    |
|                                                                        |
|  +---------+ +---------+ +---------+ +---------+ +---------+ +-------+ |
|  |  [img]  | |  [img]  | |  [img]  | |  [img]  | |  [img]  | | [img] | |
|  | #0001   | | #0002   | | #0003   | | #0004   | | #0005   | | #0006 | |
|  |Bulbasaur| | Ivysaur | |Venusaur | |Charmand.| |Charmel. | |Chariz.| |
|  |[Grass]  | |[Grass]  | |[Grass]  | |[Fire]   | |[Fire]   | |[Fire] | |
|  |[Poison] | |[Poison] | |[Poison] | |         | |         | |[Flyi.]| |
|  |[+ Add]  | |[+ Add]  | |[+ Add]  | |[+ Add]  | |[+ Add]  | |[-Rem.]| |
|  +---------+ +---------+ +---------+ +---------+ +---------+ +-------+ |
|  ... 4 rows of 6 = 24 cards ...                                        |
|                                                                        |
|                     <  1  2  3  ...  43  >                             |
+------------------------------------------------------------------------+
|  Data from PokéAPI · Pokémon © Nintendo / Creatures / GAME FREAK       |
+------------------------------------------------------------------------+
```

**Pokédex, mobile (360 px, 2 columns)**

```text
+--------------------------------+
| (o)    [Pokédex] [Team 2/6] [m]|
+--------------------------------+
| Pokédex                  <h1>  |
| +----------------------------+ |
| | Search name or number  [x] | |
| +----------------------------+ |
| +----------------------------+ |
| | Type: All                v | |
| +----------------------------+ |
| Showing 1–24 of 1,025          |
| +-------------+ +-------------+|
| |    [img]    | |    [img]    ||
| | #0001       | | #0002       ||
| | Bulbasaur   | | Ivysaur     ||
| | [Grass]     | | [Grass]     ||
| | [Poison]    | | [Poison]    ||
| | [+ Add]     | | [+ Add]     ||
| +-------------+ +-------------+|
|  ... 2 columns ...             |
|      <  1  2  ...  43  >       |
+--------------------------------+
```

**Detail page, desktop (2 columns)**

```text
+------------------------------------------------------------------------+
| header                                                                 |
+------------------------------------------------------------------------+
|  < Back to Pokédex                                                     |
|                                                                        |
|  +---------------------------+    Charizard   #0006            <h1>    |
|  |                           |    [Fire] [Flying]                      |
|  |     official artwork      |                                         |
|  |                           |    [ + Add to team ]                    |
|  |                           |                                         |
|  +---------------------------+    Profile                      <h2>    |
|  ( Normal | Shiny )    (S2)       Height 1.7 m · Weight 90.5 kg        |
|                                   Abilities: Blaze,                    |
|                                   Solar Power (hidden)                 |
|                                                                        |
|  Base stats                                                    <h2>    |
|  HP           78   [#########...........................]              |
|  Attack       84   [##########..........................]              |
|  Defense      78   [#########...........................]              |
|  Sp. Atk     109   [#############.......................]              |
|  Sp. Def      85   [##########..........................]              |
|  Speed       100   [############........................]              |
|  Total       534                                                       |
+------------------------------------------------------------------------+
```

**Detail page, mobile (stacked):** back link → name + number + types → artwork (max 280 px) → shiny toggle → full-width **Add to team** button → profile → base stats.

**Team page, desktop (members on the left, summary on the right)**

```text
+------------------------------------------------------------------------+
| header                                                                 |
+------------------------------------------------------------------------+
|  My team                                            [Clear team]  <h1> |
|  +--------------------------------------------------+                  |
|  | Team name [Kanto Classics______________]  [Save] |                  |
|  +--------------------------------------------------+                  |
|                                                                        |
|  Members (2/6)                  <h2> | Team summary              <h2>  |
|  +----------+ +----------+ +--------+| Types:  [Fire]1 [Flying]2       |
|  |  [img]   | |  [img]   | |        ||         [Water]1                |
|  | "Blaze"  | | Gyarados | | Empty  || Shared types: [Flying]          |
|  |Charizard | | [Water]  | | slot 3 ||                                 |
|  | [Fire]   | | [Flying] | |        || Weak to: [Electric] x2          |
|  | [Flying] | |          | |Browse >||          [Rock] x2              |
|  |[Edit][X] | |[Edit][X] | |        || Hits super-effectively:         |
|  +----------+ +----------+ +--------+| [Bug][Fighting][Fire][Grass]... |
|  +----------+ +----------+ +--------+|                                 |
|  |  Empty   | |  Empty   | | Empty  || Stat totals (table)             |
|  |  slot 4  | |  slot 5  | | slot 6 || HP 173 · Atk 209 · Def 157 ...  |
|  | Browse > | | Browse > | |Browse >|| Total 1,074 · Average 537       |
|  +----------+ +----------+ +--------+|                                 |
+------------------------------------------------------------------------+
```

**Team page, mobile (stacked):** heading → name form → members as compact horizontal cards in one column → summary → **Clear team** at the bottom.

**404 page**

```text
+--------------------------------+
|  Page not found          <h1>  |
|  A wild 404 appeared! There is |
|  no page at "/pokemn".         |
|                                |
|  [Go to Pokédex] [View team]   |
+--------------------------------+
```

### Responsive layout decisions

| MUI breakpoint | Pokédex grid | Detail page | Team page |
|---|---|---|---|
| `xs` (< 600 px) | 2 columns | Single stacked column | Members in 1 column (compact cards), summary below |
| `sm` (600–899 px) | 3 columns | Stacked, artwork max 280 px | Members in 2 columns, summary below |
| `md` (900–1199 px) | 4 columns | 2 columns (artwork, info) | Members (7/12) and summary (5/12) side by side |
| `lg` (≥ 1200 px) | 6 columns | 2 columns | Members in 3 columns + summary |

- Content width is capped with `Container maxWidth="lg"`.
- Touch targets are at least 44 × 44 px.
- On `xs` the header shows only the logo icon (the app name is hidden) so the two nav links and the dark-mode toggle fit.
- 24 cards per page divides evenly into 2, 3, 4 and 6 columns.

### Planned Material UI components

| Area | Components |
|---|---|
| Layout | `Container`, `Box`, `Stack`, `Grid` (v2 API with `size`), `Divider` |
| Navigation | `AppBar`, `Toolbar`, `Button` + `NavLink`, `Badge`, `Link` + `RouterLink`, `Pagination` |
| Cards | `Card`, `CardActionArea`, `CardMedia`, `CardContent`, `CardActions`, `Chip` |
| Forms | `TextField` (with `slotProps`), `InputAdornment`, `IconButton`, `TextField select` + `MenuItem` (S1), `ToggleButtonGroup` (S2) |
| Feedback | `Skeleton`, `Alert` + `AlertTitle`, `Snackbar`, `Dialog` (+ Title, Content, Actions), `LinearProgress` (stat bars), `Tooltip` (icon buttons) |
| Data | `Table` (stat totals, with a caption) |
| Icons | `CatchingPokemon` (logo), `Search`, `Clear`, `Add`, `Remove`, `Edit`, `Delete`, `ArrowBack`, `DarkMode`/`LightMode` |

### Theme

| Token | Value | Notes |
|---|---|---|
| `primary.main` | `#CC0000` (Pokédex red) | White text contrast ≈ 5.9 : 1 ✔ |
| `secondary.main` | `#1D5FA8` (deep blue) | White text contrast ≈ 6 : 1 ✔ |
| Accent | `#FFCB05` (yellow) | Decoration only, never text on white |
| `background.default` / `paper` | `#F5F6FA` / `#FFFFFF` | Dark mode (S3): `#121418` / `#1C1F26` |
| `contrastThreshold` | `4.5` | Makes `getContrastText()` choose AA-compliant text colours (used by `TypeChip`) |
| Typography | Roboto (`@fontsource/roboto`, weights 400/500/700). Headings weight 700; `h1` = 2 rem (1.75 rem on `xs`) | Loaded locally, no Google Fonts request |
| `shape.borderRadius` | 12 | Rounded, friendly cards |
| Component defaults | `MuiButton`: `textTransform: none`, no elevation. `MuiCard`: `variant="outlined"` with a hover shadow | One consistent look |

Type colours (`src/theme/typeColors.js`), with text colour chosen by `theme.palette.getContrastText()`:

| Type | Colour | Type | Colour | Type | Colour |
|---|---|---|---|---|---|
| normal | `#A8A77A` | fire | `#EE8130` | water | `#6390F0` |
| electric | `#F7D02C` | grass | `#7AC74C` | ice | `#96D9D6` |
| fighting | `#C22E28` | poison | `#A33EA1` | ground | `#E2BF65` |
| flying | `#A98FF3` | psychic | `#F95587` | bug | `#A6B91A` |
| rock | `#B6A136` | ghost | `#735797` | dragon | `#6F35FC` |
| dark | `#705746` | steel | `#B7B7CE` | fairy | `#D685AD` |

---

## 8. Accessibility plan

| Area | Plan |
|---|---|
| **Structure** | `<html lang="en">`. Landmarks: `header`, `nav`, `main` (`id="main-content"`), `footer`. **One `h1` per page**, `h2` for sections, no skipped levels. The card grid is a real list (`<ul>`/`<li>`), so screen readers announce "list, 24 items". |
| **Page titles** | Each page sets its own `<title>` (React 19 moves it into `<head>`), for example "Charizard · Pokémon Team Builder". |
| **Keyboard** | Everything is reachable with Tab, in a logical order. A **"Skip to main content"** link is visible on focus. Focus rings are always visible. Dialogs trap focus, close with Esc and return focus to the button that opened them (MUI does this). Enter submits forms. On pagination, the page scrolls to the top and focus moves to the results heading. |
| **No nested controls** | On cards, the link to the detail page (`CardActionArea`) and the **Add** button are siblings, never nested. |
| **Labels** | Every input has a visible `label` (never placeholder-only). Icon-only buttons have an `aria-label`: "Clear search", "Edit nickname for Charizard", "Remove Charizard from team", "Switch to dark mode". Add buttons show the text "Add" with `aria-label="Add Bulbasaur to team"`. |
| **Images** | Card sprites use `alt=""` because the name is already in the link text, so it isn't read twice. Detail artwork: `alt="Official artwork of Charizard"` ("Shiny official artwork…" when the toggle is on). Placeholder: `alt="No image available"`. |
| **Colour and contrast** | Text contrast is at least 4.5 : 1 (checked with the WebAIM contrast checker). Type chips get their text colour from `getContrastText` with `contrastThreshold: 4.5`. Types always carry a **text label** (never colour alone). Stat bars always show the number. Errors use text and an icon, not just red. |
| **Validation feedback** | Errors appear under the field through `helperText` (MUI connects it with `aria-describedby`), and `error` sets `aria-invalid`. Fields are validated on blur and on submit. On a failed submit, focus moves to the first invalid field. Success is confirmed with a snackbar. |
| **Live updates** | The results count ("Showing 1–24 of 37 Pokémon") is in an `aria-live="polite"` region, so search results are announced. Snackbars use MUI's built-in alert role. |
| **Stat bars** | `LinearProgress` gets `aria-label="HP"` and `aria-valuetext="78 out of 255"`. |
| **Touch and zoom** | Targets are at least 44 × 44 px. The layout works at 200 % zoom and at 360 px wide with no horizontal scrolling. |
| **Checks** | A keyboard-only run of the main journey, a Lighthouse accessibility audit on every page (target ≥ 95), and optionally the axe DevTools browser extension. |

---

## 9. Testing plan

### Automated tests (Vitest, pure functions, no DOM)

| File | What must be checked |
|---|---|
| `src/context/teamReducer.test.js` | Add; duplicate ignored; 7th member ignored; remove; nickname set and trimmed; rename; clear; unknown action returns the same state; **the original state is never mutated** (tested with `Object.freeze`). |
| `src/utils/teamSummary.test.js` | Type counts and shared types; stat totals and base stat total; weaknesses including **4×** (Rock vs Charizard) and **immunities** (Ground vs Flying types); coverage list; an empty team gives an empty summary. |
| `src/utils/search.test.js` | `normalizeQuery("  Mr. Mime ")` → `"mr-mime"`; partial name match; number match (`"25"`, `"#025"`); `paginate` returns the right slice; page clamping. |
| `src/utils/validation.test.js` | Team name: empty, too short, too long, invalid characters, valid. Nickname: empty is OK, 12 OK, 13 too long. `isValidTeam` rejects broken shapes. |

Commands: `npm test` (watch mode while coding) and `npm run test:run` (single run before pushing).

### Manual tests

The full run sheet with steps, expected results and a results column is in [`docs/testing.md`](testing.md). It covers:

- **Journeys:** J1 build a team end to end · J2 find by number · J3 keyboard only · J4 mobile 360 px.
- **Edge cases:** no search results · odd input (`"  MR MIME "`, `"pika$"`) · invalid `?page=` · unknown Pokémon · unknown route · offline + Retry · 7th member · duplicate · form validation · nickname length · reload persistence · corrupted `localStorage` · clear-team cancel/confirm · missing sprite · no console errors · header count updates immediately.

### Final repository checks

`npm run lint`, `npm run test:run` and `npm run build` all pass. A **fresh clone** in a temporary folder runs with `npm install` followed by `npm run dev`.

---

## 10. Task breakdown

Realistic order of work for the available time. Each day is a chapter in [`docs/roadmap.md`](roadmap.md), broken into 30–45-minute steps with one commit each.

| Day | Date | Chapter | Main output | Est. hours |
|---|---|---|---|---|
| 1 | Thu 3 Dec | **Foundations** | Plan committed first, design session + wireframes, Vite scaffold, cleanup, MUI theme, routes, layout, 404, API layer, `useFetch` | 5.5 |
| 2 | Fri 4 Dec | **Pokédex & details** | Type chips, cards, grid, index + pagination in the URL, search with validation, empty/error states, Vitest + search tests, detail page with stats | 6 |
| 3 | Sat 5 Dec | **Team** | Reducer + tests, `localStorage` persistence, Context, add/remove buttons, header count, team page, name form, nickname dialog, clear team, type chart, summary + tests | 7 |
| 4 | Sun 6 Dec | **Extras, quality & docs** | S1–S3 (timeboxed to 2 h), accessibility + responsive pass, edge cases, manual test run, README, screenshots, plan updates, final repo checks | 6.5 |
| — | Mon 7 Dec (morning) | **Submit** | Submission only. No new features. | 0.5 |

**Order of priority if time runs short:** cut S3, then S2, then S1 → simplify the coverage section → use page-level retry instead of per-card retry.
**Never cut:** error/empty states, accessibility labels, README, plan updates, screenshots, build check.

### Risks and mitigations

| Risk | Mitigation |
|---|---|
| PokéAPI is slow or down | Caching, skeletons, error states with Retry, and a team that works from the stored snapshot. |
| Tutorials use older library versions | Check the gotcha list in `roadmap.md` (React Router 8 imports, MUI 9 `slotProps` / no system props). |
| Running out of time | Must-haves first; extras are timeboxed; follow the cut order above. |
| Duplicate requests in development (React StrictMode runs effects twice) | The URL-keyed cache in `fetchJson` returns the same data. |
| Some Pokémon have no sprite | Fallback chain, then a placeholder image with alt text. |

---

## 11. Changes during development

*Append a row whenever the build differs from §1–10. Don't edit earlier sections; record the decision and the reason here instead.*

| Date | What changed | Why | Sections affected |
|---|---|---|---|
| 3 Dec | **Wireframes made digitally, followed by a full mockup.** Instead of photographing paper sketches, I drew six digital wireframes (`docs/wireframes/`, desktop and mobile for each page), then built a high-fidelity design in Claude Design: 9 screens (Pokédex desktop/tablet/mobile, detail desktop/mobile, team desktop/mobile, 404, and a board of loading, error, empty and dialog states). PNG exports are in `docs/design/`. | Quicker to iterate on than paper, and the mockups work as a visual spec for every component and state. | §7 Wireframes |
| 3 Dec | **New visual theme: a retro pixel-art style** instead of the original red and blue Material look. Palette: ink `#1E2347` (text), cream `#F8F4E6` (panels), red `#C41212` (primary actions), cobalt `#2A55C2` (title strips), yellow `#E8B800` (active and selected), and a pixel forest and grass background. Square corners with 3 px "pixel" outlines instead of `borderRadius: 12`. The 18 type colours are unchanged; type chip text is ink or cream, whichever contrasts more. It is still **MUI only**: the whole look is done through the theme (`palette`, `typography`, `components` overrides). | Fits the subject (classic handheld games) and gives the app a distinctive custom MUI theme. Contrast re-checked, all ≥ 4.5 : 1: button text on red 5.8 : 1, cream on cobalt 6.0 : 1, ink on cream 13.8 : 1, ink on yellow 8.1 : 1, muted text on cream 6.8 : 1. | §7 Theme, §8 Colour and contrast |
| 3 Dec | **Font: Pixel Operator replaces Roboto.** `@fontsource/roboto` is removed. The two Pixel Operator files (regular and bold, CC0 licence) are bundled in `src/assets/fonts/` and loaded with `@font-face` in the theme. Text sizes stay on the font's 16 px grid (16, 32, 48 px) so it renders sharply. | Part of the pixel-art look. Still loaded locally, so there is no Google Fonts request. | §4 Repository structure, §7 Theme |
| 3 Dec | **Cards show base stats.** Pokédex and team cards add the six stat bars, the base stat total and an "On team" badge. The grid has 2 columns on `xs`/`sm` and 3 from `md`, inside a 960 px content column, instead of 2/3/4/6 columns. | Users can compare Pokémon without opening each one. The stats are already in the `/pokemon/{name}` response each card loads, so there are no extra requests. 24 per page still divides evenly into 2 and 3 columns. | §2 M1, §7 Wireframes and Responsive layout |
| 3 Dec | **Stat bars look like in-game HP bars**, coloured by value: green ≥ 90, yellow 60–89, red < 60. Bar length is out of 255, and the number is always shown beside the bar. | Quick to scan, and colour is never the only signal. | §7, §8 Stat bars |
| 3 Dec | **Team page layout:** the summary sits **below** the members at full width (two columns inside on desktop) instead of beside them. Member cards use the same layout as Pokédex cards, with **Nickname** and **Remove** text buttons, and the title reads "Blaze (Charizard)" when there's a nickname. **Clear team** sits in the team-name panel, and its dialog reads "Clear your team?" with **Keep team** / **Clear team**. | A full-width summary fits the stat-totals table without squeezing it, and text buttons are clearer than icons alone. | §7 Team page wireframe |
| 3 Dec | **Header:** a text logo only (no Poké Ball icon), shown from 800 px; on narrower screens only the nav buttons show. The nav labels are uppercase, and the Pokédex button stays highlighted on detail pages (without `aria-current`, which stays on the exact page). The favicon is a pixel Poké Ball. | Matches the design. The design hides the logo below 600 px, but measured, the logo plus the full nav (with the team count and dark-mode button) needs about 780 px, so it would overflow between 600 and 800 px. | §7 Responsive layout decisions |
| 3 Dec | **New reusable `Panel` component** (`src/components/layout/Panel.jsx`): the design's cream "window" with a cobalt title strip. It renders a `<section>` named by its own heading (`aria-labelledby` with an id from `useId`), and its `titleComponent` prop sets the heading level. Used by the 404 page now, and from Day 2 by the search panel, the detail sections, the team panel and the summary. | Every screen in the design uses this panel, so one component keeps them consistent and keeps the heading structure correct. | §4 Reusable components |
| 3 Dec | **React Compiler enabled.** The Vite template set up `babel-plugin-react-compiler` in `vite.config.js`. It memoises components and hooks automatically at build time. The config also includes the Vite DevTools plugin (dev server only). | Kept: it needs no code changes and avoids unnecessary re-renders. `useMemo` is still used where this plan says, to make the intent explicit; with the compiler it is harmless. | §1 Technical decisions, §4 |
| 4 Dec | **12 Pokémon per page** instead of 24. | Cards with stat bars are about 470 px tall, so 24 meant 12 rows of scrolling on a phone and 24 requests per page. 12 still fills whole rows (4 × 3 on desktop, 6 × 2 on phones). | §2 M1, §7 Wireframes |
| 4 Dec | **Card names and panel titles are 24 px**, the one exception to the font's 16 px grid. | The mockups show them at 24 px (the design's headings used the browser's default size), and they still render crisply. | §7 Theme |
| 4 Dec | **Bigger sprites, no pedestal.** Card sprites are shown at 2× (192 px) from 600 px and at 144 px on phones, with square pixels (`image-rendering: pixelated`). The mockups' pixel "platform" under the sprite and the artwork is left out. | Bigger sprites are easier to recognise, and whole-number scaling keeps pixel art sharp. The platform looked out of place. | §7 Wireframes |
| 4 Dec | **Card link names.** The whole top of a card is one link (as in the design), named by the card's name and number with `aria-labelledby`, so screen readers hear "Charizard #0006, link" rather than every chip and stat inside it. | With the stats inside the link, its name would otherwise be very long. The stats are still on the detail page, where each bar is announced as "Attack, 84 out of 255". | §8 Images, No nested controls |
| 4 Dec | **Search field wording from the design:** the label "Search by name or number", the placeholder "e.g. char or 25", and helper text only for errors (with a red "!" marker). Accents are ignored, so "Flabébé" finds `flabebe`. | Matches the mockup, and the label already says what to type. | §5 Validation rules, §8 Labels |
| 4 Dec | **Back to Pokédex** goes back in history only when the user came from the Pokédex grid (the card's link carries `state={{ fromPokedex: true }}`); otherwise it opens `/`. New pages start at the top, and Back/Forward keep the browser's scroll position. | It restores the exact search, page and scroll position, and a bookmarked detail page never sends the user out of the app. The roadmap's `location.key` check can't tell where the user came from. | §3 Main journey (step 5) |
| 4 Dec | **Extra files:** `utils/stats.js` (the six stats), `components/pokemon/cardStyles.js` (sizes shared by the card and its skeleton), `ArtworkPanel`, `ProfilePanel`, `BaseStatsPanel`, `PokemonDetailSkeleton`, `components/icons/PixelIcons.jsx` (the design's pixel icons), and the tests `utils/format.test.js` plus search-validation tests. | Small, single-purpose files are easier to explain; the extra tests cover formatting and search validation. | §4 Repository structure, §9 Testing plan |
| 5 Dec | **Accessible names start with the visible words:** "Add to team: Charizard" (not "Add Charizard to team"), "Remove Charizard from team" ("Remove Blaze (Charizard) from team" with a nickname), "Team full, can't add Squirtle", "Browse the Pokédex for slot 3" on empty slots, and "Team, 2 of 6 members" on the header link. Phones show the mobile design's short labels ("Add", "Full"). | WCAG 2.5.3 *Label in Name*: voice-control users say what they see. Four identical "Browse" links would be ambiguous out of context. | §8 Accessibility plan |
| 5 Dec | **The team-full notice also shows on the detail page** (when that Pokémon isn't in the team), not only on the Pokédex. | testing.md E8 checks the detail page too, and a disabled button with no explanation is a dead end. | §6 Loading, empty, success and error states |
| 5 Dec | **Focus is moved on purpose when content disappears.** Removing a member moves focus to the "Members" heading; removing the last one or clearing the team moves it to "Browse the Pokédex". The team name form resets by adjusting state while rendering instead of `key={team.name}`. | A removed card takes its focused button with it, and a new `key` rebuilds the form and its Save button: either way keyboard focus would drop to the top of the page. | §8 Accessibility plan |
| 5 Dec | **Dialogs.** The nickname field lives in a form *inside* the dialog, so it starts fresh from the saved nickname each time the dialog opens. The Clear team confirmation is a generic `ConfirmDialog` with `role="alertdialog"`, focus starting on **Keep team**, and a message that names the member when there's only one ("This removes Charizard from…"). | MUI removes a closed dialog's content, so no reset code is needed. The safe choice should be the default one. | §4 Reusable components, §8 Accessibility plan |
| 5 Dec | **Stat totals on phones are a stacked table** ("Stat \| Team total", one stat per row, as in `team-mobile.png`) instead of the desktop row scrolling sideways. The panel also shows the **average** base stat total per member, worked out in the component (`baseStatTotal / memberCount`). | Nothing has to scroll on a 360 px screen. The average is in the design and doesn't need storing. | §5 TeamSummary, §7 Responsive layout decisions |
| 5 Dec | **The curly apostrophe (’) is accepted** in search, team names and nicknames, as well as the straight one. **`isValidTeam` is slightly stricter** than §5: each saved member also needs `displayName`, `nickname` and `sprite` (a string or `null`). | Phone keyboards type ’ by default. The team page reads those fields, so a hand-edited save without them would break it. | §5 Validation rules |
| 5 Dec | **Extra files:** `hooks/useFeedback.js` (a page's snackbar state), `components/team/TeamFullNotice.jsx` and `EmptySlotCard.jsx`, `components/pokemon/CardParts.jsx` (the sprite area and stats shared by Pokédex and team cards), `components/feedback/ConfirmDialog.jsx`, and the tests `utils/storage.test.js` and `data/typeChart.test.js`. `typeChart.json` was generated once from PokéAPI's `/type/{name}` `damage_relations`; its test checks the official totals (51 × 2, 61 × ½, 8 × 0). | Shared card parts keep both cards identical. The chart test catches a typo in the data, which would otherwise only show up as a wrong summary. | §4 Repository structure, §9 Testing plan |
| 6 Dec | **Type filter (S1):** the 18 types listed A–Z; `?type=` is read in any case and an unknown value is ignored (like a bad `?page=`); choosing a type adds a history entry (Back returns to the previous type) and resets the page; the empty state offers **Show all types**. New files: `data/types.js` (the type list, shared with the summary) and `api/pokeapi.test.js`. | Matches the design's TYPE select; the URL is user input, so it's checked like everything else. | §4 Routes, §5 Validation rules |
| 6 Dec | **Night mode (S3) follows the design's night palette** (navy panels, starry background, the design's "night mode" / "day mode" button wording) instead of the plan's `#121418` / `#1C1F26`. The theme became one `createTheme` call with CSS variables and two colour schemes; it follows the device's dark-mode setting until the user chooses. Red text on buttons uses the design's lighter night red. | The design was extended with a night version on Day 4. CSS variables switch every colour at once. The darker red failed contrast (2.27 : 1) on the night buttons. | §7 Theme |
| 6 Dec | **Accessibility fixes from the axe/Lighthouse pass:** cards became **stretched links** (only the name is the link, covering the card), replacing the 4 Dec "whole card is one link"; the header's Team link is named from its text; after a page change, focus moves to `<main>`. | The card link's name didn't contain its visible text (WCAG 2.5.3), and screen readers couldn't read the stats; focus fell back to `<body>` after navigating. | §8 Accessibility plan |
| 6 Dec | **Responsive fixes:** below 360 px the header buttons use 24 px text; the skip link wraps; the brand link and the ✕ Clear search button are at least 44 px; the tagline shows inside the panel on phones (as in `pokedex-mobile.png`); `visuallyHidden` uses `'1px'` sizes. | Found at 320 px (400 % zoom) and in the 360 px test run. In MUI's `sx`, `width: 1` means 100 %. | §7 Responsive layout decisions |
| 6 Dec | **Pictures that fail to load** show the "No image available" placeholder (the artwork falls back to the sprite first); an invalid `?q=` in the URL is ignored like one typed in the box; `public/robots.txt` was added. | Offline or blocked images left empty boxes; consistency between the URL and the search box; SEO 92 → 100. | §6 Loading, empty, success and error states |
| 6 Dec | **How the app was tested:** the manual run sheet was executed by scripts driving Firefox over WebDriver BiDi (each check printing Pass/Fail), Lighthouse ran in Chrome for Testing, and the few things a headless browser can't show (focus ring, Enter/Space, focus returning after dialogs) were confirmed by hand. | Repeatable checks with recorded evidence, run against the production build. | §9 Testing plan |
| 6 Dec | **One JavaScript file per page (code splitting).** Pages load with `React.lazy` inside one `<Suspense>` boundary (a visually hidden "Loading page…" status while a page's file downloads). The unused `@mui/icons-material` package was removed (all icons are the design's pixel icons). | The single 663 kB file triggered Vite's 500 kB warning. Measured with Lighthouse on a slow phone (two runs each): `/` 86 → 88, `/pokemon/charizard` 80 → 82, 50–90 ms less blocking; the shared React + MUI part (443 kB, 151 kB compressed) stays. | §4 Repository structure, §10 Risks |
| 6 Dec | **Fixes from a code review of `src/`** (after the test run): an error boundary around the pages (new `PageErrorBoundary.jsx`) and the other pages' files downloaded in the background; `<BrowserRouter useTransitions={false}>`; the team follows changes from other tabs (`storage` event); saved types must be one of the 18; only transformed PokéAPI data is cached (new `fetchJson.test.js`); the skip link moves focus without changing the URL; a failed shiny picture shows the placeholder; a too-long `?q=` gets its own message. Two findings were left on purpose: a double-click on Add adds then removes (the same button turning into Remove is also what keeps keyboard focus on it), and the nickname dialog can briefly show cancelled text if reopened within 0.2 s. | Code splitting had made a failed download blank the whole app; the other findings were real but rare bugs (details in `testing.md` §6, edge cases E21–E26). | §6 States, §9 Testing plan |

---

## 12. Completion evidence

*Filled in on Day 4 (Sun 6 Dec).*

### Screenshots

Images are stored in `docs/screenshots/` (PNG/WebP, about 1280 px wide for desktop and 390 px for mobile, under ~300 KB each).

Taken on 6 Dec from the production build (Firefox, 1280 px and 390 px wide), with a saved team of four.

| Page | Desktop | Mobile |
|---|---|---|
| Pokédex | ![Pokédex on desktop: search, type filter and the card grid](screenshots/pokedex-desktop.png) | ![Pokédex on a phone](screenshots/pokedex-mobile.png) |
| Search with no results | ![Search for "zzzz" with no results](screenshots/search-empty-desktop.png) | — |
| Detail | ![Charizard's detail page on desktop](screenshots/detail-desktop.png) | ![Charizard's detail page on a phone](screenshots/detail-mobile.png) |
| Team + summary | ![Team page with four members and the summary on desktop](screenshots/team-desktop.png) | ![Team page and summary on a phone](screenshots/team-mobile.png) |
| Form validation | ![Team name "ab" with the error "Use 3–24 characters."](screenshots/team-name-error-desktop.png) | — |
| 404 | ![The 404 page on desktop](screenshots/not-found-desktop.png) | ![The 404 page on a phone](screenshots/not-found-mobile.png) |
| Night mode (S3) | ![Night mode: the Pokédex filtered to Fire types](screenshots/night-pokedex-desktop.png) | ![Night mode: the team page on a phone](screenshots/night-team-mobile.png) |

### Plan vs final result

| ID | Planned | Status (Done / Partly / Not done) | Notes |
|---|---|---|---|
| M1 | Browse with URL pagination | Done | 12 cards per page instead of 24 (§11, 4 Dec); `?page=` is clamped. |
| M2 | Search by name or number | Done | Also `#025`, accents ignored, and a message for invalid characters. |
| M3 | Detail page | Done | Plus the Normal / Shiny switch (S2). |
| M4 | Add/remove, six-member limit | Done | From cards and the detail page; the header shows the team size; a notice explains "Team full". |
| M5 | Team page: name, nicknames, clear | Done | Validated forms; Clear team asks for confirmation (focus starts on **Keep team**). |
| M6 | Team summary | Done | Placed below the members (§11, 3 Dec), with the average; a stacked table on phones. |
| M7 | `localStorage` persistence | Done | Saved data is validated when loaded; broken data gives an empty team. |
| M8 | 404 + Pokémon not found | Done |  |
| M9 | Loading/empty/success/error states | Done | Plus placeholders for pictures that fail to load. |
| M10 | Responsive, themed, accessible | Done | The pixel-art design instead of the original Material look (§11, 3 Dec). Lighthouse accessibility 100 on all four pages; 320 px to desktop. |
| S1 | Type filter | Done | Combined with search, kept in the URL. |
| S2 | Shiny toggle | Done | Hidden when a Pokémon has no shiny artwork. |
| S3 | Dark mode | Done | The design's night palette; follows the device setting until chosen. |

**Summary:** Every must-have (M1–M10) and all three should-haves (type filter, shiny toggle, night mode) were finished and tested: 132 unit tests, 4 user journeys and 20 edge cases pass on the production build, and Lighthouse scores accessibility 100 on every page. The biggest change was the look: instead of the planned Material theme, I built the pixel-art design from my Claude Design mockups (including its night palette), which also led to smaller changes such as 12 cards per page and the team summary below the members. Testing on Day 4 found real problems, such as card link names, focus after changing pages, a too-wide header at 320 px and pictures that failed to load, which were fixed and are listed in `testing.md`, as are eight more bugs a final code review found (such as two open tabs overwriting each other's team). Next, I would make the detail page's artwork load faster on slow phones (it's the largest download there, at 3.5 s in Lighthouse's mobile test), and add a way to suggest Pokémon that cover the team's weaknesses.
